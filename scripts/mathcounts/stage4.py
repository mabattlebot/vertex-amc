# Read the Sprint and Target answers out of each competition's answer key.
import sys, re, json, os
from common import *
from stage3 import SYM
from PIL import Image
ANS=os.path.join(OUT,'ans'); os.makedirs(ANS,exist_ok=True)
SEC=re.compile(r'^(Sprint|Target|Team|Countdown|Tiebreaker|Tie-?Breaker|SPRINT|TARGET|TEAM)')
UNITW=set('''cm cm2 cm3 m m2 m3 in in2 in3 inches feet foot ft ft2 units units2 units3 sq square cubic degrees degree percent % cents dollars
 hours hour minutes minutes seconds days years miles mph ways words people pounds ounces grams kg kilograms liters gallons cups
 integers numbers values points terms trips rooms factors students pages cookies triangles squares rectangles digits outcomes
 arrangements combinations sequences pairs paths routes handshakes games teams marbles balls coins tiles cubes boxes'''.split())

def ans_for(ws,m,right_limit,gap,booklet=False):
  my=(m['y0']+m['y1'])/2; h=max(18,m['y1']-m['y0'])
  reach=min(1.9*h,0.48*gap)
  box=[w for w in ws if w is not m and m['x1']-2<=w['x0']<right_limit and abs((w['y0']+w['y1'])/2-my)<reach]
  main=[w for w in box if abs((w['y0']+w['y1'])/2-my)<0.55*h]
  if booklet:
    # the answer is typed into the blank; problem text further right is not part of it
    box=[w for w in box if w in main or re.fullmatch(r'[-−\d.,π√/_]+',w['t'])]
  # stacked fraction parts sit over or under the answer written on the line
  core=[w for w in main if re.search(r'[0-9π]',w['t'])]
  if core:
    lo=min(w['x0'] for w in core)-45; hi=max(w['x1'] for w in core)+45
    box=[w for w in box if w in main or lo<=(w['x0']+w['x1'])/2<=hi]
  above=[w for w in box if (w['y0']+w['y1'])/2<my-0.55*h and not re.fullmatch(r'\d{1,2}\.',w['t'])]
  below=[w for w in box if (w['y0']+w['y1'])/2>my+0.55*h and not re.fullmatch(r'\d{1,2}\.',w['t'])]
  clean=lambda ws:' '.join(re.sub(r'_+','',w['t']) for w in sorted(ws,key=lambda w:w['x0'])).strip()
  def strip_units(s):
    toks=s.split()
    while toks and (toks[-1].lower().strip('.') in UNITW or re.fullmatch(r'[a-z]{4,}',toks[-1])): toks.pop()
    return ' '.join(toks)
  mathy=lambda ws:[w for w in ws if re.fullmatch(r'[-−‒\d.,π√/+()]+',re.sub(r'_+','',w['t']) or 'x')]
  a=strip_units(clean(main)); up=strip_units(clean(mathy(above))); dn=strip_units(clean(mathy(below)))
  # keep only the stacked parts that sit over the answer itself
  return a,up,dn

def section_of(heads,w):
  above=[h for h in heads if h['y0']<w['y0']+5]
  if not above: return None
  ymax=max(h['y0'] for h in above)
  row=[h for h in above if h['y0']>ymax-260]
  left=[h for h in row if h['x0']<=w['x0']+40]
  pick=max(left,key=lambda h:(h['y0']>ymax-40,h['x0'])) if left else max(row,key=lambda h:h['y0'])
  return pick['t'][:3].lower()

import numpy as np
def trim(im):
  a=np.asarray(im)<150
  if not a.any(): return im
  cols=a.mean(0); ink=np.where(a.sum(0)>0)[0]
  # stop at the first ruled vertical line (column divider) after the answer starts
  for x in range(ink[0]+40,a.shape[1]):
    if cols[x]>0.5: a=a[:,:x]; break
  a2=a.copy(); a2[a.mean(1)>0.6,:]=False
  ys=np.where(a2.sum(1)>0)[0]; xs=np.where(a2.sum(0)>0)[0]
  if not len(ys): return im
  return im.crop((max(0,xs[0]-10),max(0,ys[0]-10),min(im.width,xs[-1]+12),min(im.height,ys[-1]+12)))

def parse_list(key):
  # "Sprint 12   3/2   Target 4  2 ..." (practice competition key): one table of labelled answers.
  v=INFO[key]; out={'spr':{},'tar':{}}
  for pg in v['pages']:
    ws=page_words(pg,True)
    labs=[w for w in ws if w['t'] in ('Sprint','Target','Team')]
    for L in labs:
      row=sorted([w for w in ws if abs(w['y0']-L['y0'])<10 and w['x0']>L['x1']],key=lambda w:w['x0'])
      if not row or not re.fullmatch(r'\d{1,2}',row[0]['t']): continue
      k=int(row[0]['t']); toks=[]
      for w in row[1:]:
        if w['t'] in ('Sprint','Target','Team'): break
        toks.append(w['t'])
      sec={'Sprint':'spr','Target':'tar'}.get(L['t'])
      if sec:
        a=' '.join(toks)
        while a.split() and (a.split()[-1].lower() in UNITW or re.fullmatch(r'[a-z]{4,}',a.split()[-1])) and len(a.split())>1: a=' '.join(a.split()[:-1])
        out[sec][k]=(a,'','',(pg['png'],int(L['x0']-8),int(L['y0']-14),int((row[len(toks)]['x0'] if len(toks)<len(row)-1 else row[-1]['x1']+20)),int(L['y1']+14)))
  return out

def parse(key):
  if key=='2023-N-K': return parse_list(key)
  v=INFO[key]; out={'spr':{},'tar':{}}; cur=None
  booklet=key=='2021-N-K'
  for pg in v['pages']:
    ws=page_words(pg,True)
    heads=[w for w in ws if SEC.match(w['t'])]
    if booklet:
      # problem booklets with the answers written in the blanks: the round is named on its cover page
      tx=' '.join(w['t'] for w in ws)
      if 'Sprint Round' in tx: cur='spr'
      elif 'Target Round' in tx: cur='tar'
      elif 'Team Round' in tx: cur='tea'
      heads=[]
    marks=[w for w in ws if re.fullmatch(r'\d{1,2}\.',w['t']) or (w['src']=='ocr' and marker_num(w['t']) is not None)]
    for m in marks:
      k=int(re.sub(r'\D','',m['t'])) if re.fullmatch(r'\d{1,2}\.',m['t']) else marker_num(m['t'])
      sec=cur if booklet else section_of(heads,m)
      if booklet and m['x0']>400: continue
      if sec not in ('spr','tar'): continue
      if sec=='tar' and k>8: continue
      # the answer ends where the next marker on this row begins
      nxt=[o['x0'] for o in marks if o is not m and o['x0']>m['x1']+40 and abs(o['y0']-m['y0'])<2.2*max(18,m['y1']-m['y0'])]
      lim=min(nxt+[m['x1']+700])-4
      if booklet:
        starts=[]
        for o in marks:
          xs=[w['x0'] for w in ws if abs(w['y0']-o['y0'])<12 and w['x0']>o['x1']+150 and re.search(r'[A-Za-z]{2,}',w['t'])]
          if xs: starts.append(min(xs))
        if starts: lim=sorted(starts)[len(starts)//2]-6
      col=[o['y0'] for o in marks if o is not m and abs(o['x0']-m['x0'])<40]
      gap=min([abs(y-m['y0']) for y in col if abs(y-m['y0'])>5]+[400])
      a,up,dn=ans_for(ws,m,lim,gap,booklet)
      if k not in out[sec]:
        h=max(18,m['y1']-m['y0']); reach=min(1.9*h,0.48*gap)
        out[sec][k]=(a,up,dn,(pg['png'],int(m['x0']-8),int(m['y0']+h/2-reach-4),int(lim),int(m['y0']+h/2+reach+4)))
  return out

def combine(a,up,dn):
  a=a.translate(SYM).replace('−','-').replace('–','-').replace('—','-')
  up=up.translate(SYM).replace('−','-'); dn=dn.translate(SYM).replace('−','-')
  if up and dn: return f"{a} {up}/{dn}".strip()
  if up and re.fullmatch(r'-?[\d√π]+',a): return f"{up}/{a}"
  if dn and re.fullmatch(r'-?\$?[\d√π]+',a): return f"{a}/{dn}"
  return a

if __name__=='__main__':
  res={}
  for key in INFO:
    if not key.endswith('K'): continue
    o=parse(key); y,c,_=key.split('-')
    pre=f"{y}{'P' if (y=='2023' and c=='N') else c}"
    for sec,r in (('S',o['spr']),('T',o['tar'])):
      for k,(a,up,dn,box) in r.items():
        pid=f"{pre}{sec}{k:02d}"; res[pid]={'a':combine(a,up,dn),'raw':[a,up,dn]}
        png,x0,y0,x1,y1=box
        im=Image.open(os.path.join(OUT,'pages',png)).convert('L').crop((max(0,x0),max(0,y0),x1,y1))
        im=trim(im)
        im.quantize(16).save(os.path.join(ANS,pid+'.png'),optimize=True)
    print(key,'sprint',len(o['spr']),'target',len(o['tar']))
  json.dump(res,open(os.path.join(OUT,'answers_raw.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
