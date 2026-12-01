# Cut every problem out of its page as an image, and collect its text and answer unit.
import sys, re, json, os
import numpy as np
from PIL import Image
from stage2 import markers, N, INFO, page_words, order
from common import marker_num
def first_on_line_right(ws,w):
  cy=(w['y0']+w['y1'])/2
  return not any(o is not w and abs((o['y0']+o['y1'])/2-cy)<10 and w['x0']-60<o['x1']<=w['x0']+1 for o in ws)
IMG=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out','img'); os.makedirs(IMG,exist_ok=True)
PAGES=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out','pages')
# Symbol-font glyphs come through as private-use characters.
SYM={0xF000+k:v for k,v in {0xB0:'°',0xB4:'×',0xB8:'÷',0xD6:'√',0x70:'π',0xBB:'≈',0xB9:'≠',0xA3:'≤',0xB3:'≥',0xD0:'∠',0x2D:'−',0xBA:'≡',0xA5:'∞',0xB1:'±',0x5E:'⊥',0xD7:'·',0x44:'Δ',0x71:'θ',0xA2:'′',0xB2:'″',0x2B:'+',0x3D:'=',0x28:'(',0x29:')',0xBE:'—',0x7C:'|',0xDE:'⇒',0xAE:'→',0x61:'α',0x62:'β',0x5B:'[',0x5D:']'}.items()}
DEBUG=0
UNDER=re.compile(r'_{3,}')

def ink(r):
  r=r<150
  if not r.size: return 0
  r=r.copy(); r[:,r.mean(0)>0.5]=False  # page rules
  return int(r.sum())

def content_box(a,x0,x1,y0,y1):
  """Bounding box of ink in a[y0:y1,x0:x1], ignoring long ruled lines and page frames."""
  sub=a[y0:y1,x0:x1]<150
  if sub.size==0: return None
  h,w=sub.shape
  rows=sub.mean(1); cols=sub.mean(0)
  sub=sub.copy()
  sub[rows>0.55,:]=False            # horizontal rules / frame edges
  sub[:,cols>0.8]=False             # vertical frame lines
  edge=np.zeros(w,bool); edge[:int(w*.1)]=True; edge[-int(w*.14):]=True
  sub[:,edge&(cols>0.3)]=False      # frame lines near the page edges, even when they cover only part of the band
  # A thin tall stroke standing apart at either side is a page frame line: drop it.
  for _ in range(2):
    xs=np.where(sub.sum(0)>=2)[0]
    if len(xs)<2: break
    for side in (1,-1):
      xs=np.where(sub.sum(0)>=2)[0]
      if len(xs)<2: break
      ed=xs[-1] if side==1 else xs[0]
      grp=[x for x in xs if abs(x-ed)<=8]
      rest=[x for x in xs if abs(x-ed)>8]
      if rest and len(grp)<=8 and min(abs(r-ed) for r in rest)>=20 and sub[:,grp].any(1).mean()>0.35: sub[:,grp]=False
  ys=np.where(sub.sum(1)>=2)[0]; xs=np.where(sub.sum(0)>=2)[0]
  if not len(ys) or not len(xs): return None
  return x0+xs[0],y0+ys[0],x0+xs[-1]+1,y0+ys[-1]+1

def lines_of(ws):
  ws=sorted(ws,key=lambda w:(w['y0']+w['y1'])/2)
  out=[]
  for w in ws:
    cy=(w['y0']+w['y1'])/2
    if out and abs(out[-1]['cy']-cy)<14: out[-1]['w'].append(w)
    else: out.append({'cy':cy,'w':[w]})
  return [sorted(l['w'],key=lambda w:w['x0']) for l in out]

def build(key):
  year,comp,rnd=key.split('-'); n=N[rnd]
  practice=(year=='2023' and comp=='N')
  col,got=markers(key); v=INFO[key]; res=[]
  # Where problem text starts: the most common line start to the right of the number column.
  from collections import Counter
  starts=Counter()
  for k in range(1,n+1):
    m=got[k]; ws=page_words(v['pages'][m['i']])
    for ln in lines_of([w for w in ws if m['w']['y0']-5<=w['y0']<=m['w']['y0']+400 and not UNDER.search(w['t'])]):
      xs=[w['x0'] for w in ln if w['x0']>col+60]
      if xs: starts[round(min(xs)/10)]+=1
  text_x=starts.most_common(1)[0][0]*10 if starts else col
  for k in range(1,n+1):
    m=got[k]; i=m['i']; pg=v['pages'][i]; W,H=pg['w'],pg['h']
    ws=page_words(pg)
    nxt=[got[j] for j in range(k+1,n+1) if got[j]['i']==i]
    foot=[w['y0'] for w in ws if w['y0']>0.82*H and re.match(r'(Copyright|©|MATHCOUNTS|\d{4}\s*(State|National))',w['t'])]
    ytop=max(0,int(m['w']['y0'])-22)
    ybot=int(nxt[0]['w']['y0'])-22 if nxt else int(min(foot+[H-50]))-12
    a=np.asarray(Image.open(os.path.join(PAGES,pg['png'])).convert('L'))
    xl=max(0,int(min(m['w']['x0'],col))-60); xr=W-40
    # Leave out the answer-blank column (the app has its own answer box and shows the unit), so the text displays larger.
    if text_x>col+150:
      # ...but only when nothing else (a figure) sits in that column below the blank's own line
      y1=int(m['w']['y0'])+95; cut=int(text_x)-30
      if y1>=ybot or ink(a[y1:ybot,xl:cut])<40: xl=max(xl,cut)
    rc0=[w['x0'] for w in ws if w['x0']>0.55*W and marker_num(w['t']) is not None and first_on_line_right(ws,w)]
    if len(rc0)>=2:
      cut=int(sorted(rc0)[len(rc0)//2])-25; y1=int(m['w']['y0'])+95
      if y1>=ybot or ink(a[y1:ybot,cut:W-40])<40: xr=cut
    box=content_box(a,xl,xr,ytop,ybot)
    if not box: print('EMPTY',key,k); continue
    bx0,by0,bx1,by1=box; bx0=max(0,bx0-14); by0=max(0,by0-14); bx1=min(W,bx1+14); by1=min(H,by1+14)
    im=Image.fromarray(a[by0:by1,bx0:bx1])
    if im.width>1500: im=im.resize((1500,round(im.height*1500/im.width)),Image.LANCZOS)
    pid=f"{year}{'P' if practice else comp}{rnd}{k:02d}"
    im.quantize(16).save(os.path.join(IMG,pid+'.png'),optimize=True)
    # Text: words in the band, minus the number marker and the answer blank; the blank's letters are the unit.
    band=[w for w in ws if ytop-4<=(w['y0']+w['y1'])/2<=ybot and w is not m['w']]
    # Older booklets put the answer blank, its number and the unit in a column on the right.
    rc=[w['x0'] for w in ws if w['x0']>0.55*W and marker_num(w['t']) is not None and first_on_line_right(ws,w)]
    unit=''; text=[]
    if len(rc)>=2:
      rx=sorted(rc)[len(rc)//2]-12
      right=[w for w in band if w['x0']>=rx]
      band=[w for w in band if w['x0']<rx]
      u=[re.sub(r'_+','',w['t']) for w in right if marker_num(w['t']) is None]
      unit=' '.join(x for x in u if x)[:24]
    for ln in lines_of(band):
      for w in ln:
        t=w['t']
        if w['y0']==m['w']['y0'] and w['x0']==m['w']['x0']: continue
        if abs(w['x0']-m['w']['x0'])<12 and abs(w['y0']-m['w']['y0'])<12 and re.fullmatch(r'\S{1,3}[.,]|Sprint|Target|\d{1,2}',t): continue
        if text_x>col+150 and w['x1']<=text_x-4 and w['x0']>col+20 and len(t)<=12:
          if not UNDER.search(t): unit=(unit+' '+t).strip() if len(unit)<16 else unit
          else:
            u=re.sub(r'_+','',t)
            if u: unit=(unit+' '+u).strip()
          continue
        if UNDER.search(t) or set(t)<=set('_'):
          u=re.sub(r'_+','',t)
          if u and not unit: unit=u
          continue
        text.append(t)
      text.append('\n')
    txt=re.sub(r'[ \t]*\n[ \t]*',' ',' '.join(text)).strip()
    txt=re.sub(r'\s+',' ',txt).translate(SYM)
    if practice: txt=re.sub(r'^\d{1,2}\s+','',txt)
    if unit==str(k): unit=''
    res.append(dict(id=pid,year=int(year),comp='Practice' if practice else ('National' if comp=='N' else 'State'),
      round='Sprint' if rnd=='S' else 'Target',number=k,text=txt,unit=unit,w=im.width,h=im.height,
      ocr=pg['scan'] or page_words(pg) is None or (ws and ws[0].get('src')=='ocr')))
  return res

if __name__=='__main__':
  only=sys.argv[1:]
  allp=[]
  for key in INFO:
    if key.endswith('K') or (only and key not in only): continue
    r=build(key); allp+=r; print(key,len(r))
  json.dump(allp,open(os.path.join(os.path.dirname(IMG),'problems_raw.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
  print('total',len(allp))
