# Find each problem's number marker in every Sprint/Target round.
import sys, re, json
from common import *
from collections import Counter
N={'S':30,'T':8}
SHORT=re.compile(r'^\S{1,3}[.,]$')
# Markers the OCR could not read at all (page index, y in 200-dpi pixels), read off the page images.
MANUAL={('2013-N-T',7):(4,140),('2013-N-T',8):(4,1076)}
LABEL=re.compile(r'^(Sprint|Target)$')

def cands_of(pages,v,n):
  out=[]
  for i,(pg,ws) in enumerate(zip(v['pages'],pages)):
    for w in ws:
      if w['x0']>=0.42*pg['w']: continue
      if SHORT.match(w['t']): out.append(dict(i=i,w=w,v=marker_num(w['t'])))
      elif LABEL.match(w['t']):  # "Sprint 12" style (practice competition booklets)
        nx=[o for o in ws if o is not w and abs(o['y0']-w['y0'])<10 and 0<o['x0']-w['x1']<60]
        if nx and re.fullmatch(r'\d{1,2}',nx[0]['t']): out.append(dict(i=i,w=w,v=int(nx[0]['t']),label=True))
  return out

def column(cands,n):
  xs=Counter()
  for c in cands:
    if c['v'] is not None and 1<=c['v']<=n: xs[round(c['w']['x0']/10)]+=1
  if not xs: return None
  return max(xs,key=lambda c:sum(xs.get(c+d,0) for d in range(-4,5)))*10

def first_on_line(ws,w):
  cy=(w['y0']+w['y1'])/2
  return not any(o is not w and abs((o['y0']+o['y1'])/2-cy)<10 and o['x1']<=w['x0']+1 and o['x1']>w['x0']-400 for o in ws)

def pick(cands,col,pages,n):
  # Scanned pages can sit at different offsets, so each page with enough numbers gets its own column.
  pc={}
  for i in set(x['i'] for x in cands):
    ci=column([x for x in cands if x['i']==i],n)
    good=[x for x in cands if x['i']==i and x['v'] is not None and ci is not None and abs(x['w']['x0']-ci)<=45]
    pc[i]=ci if len(good)>=2 else col
  c=[x for x in cands if abs(x['w']['x0']-pc[x['i']])<=45 and first_on_line(pages[x['i']],x['w'])]
  c.sort(key=lambda x:(x['i'],x['w']['y0']))
  # Longest run of readable numbers that increases down the pages (misread numbers drop out).
  xs=[x for x in c if x['v'] is not None and 1<=x['v']<=n]
  best=[[x] for x in xs]
  for j in range(len(xs)):
    for i in range(j):
      if xs[i]['v']<xs[j]['v'] and len(best[i])+1>len(best[j]): best[j]=best[i]+[xs[j]]
  run=max(best,key=len,default=[])
  got={x['v']:x for x in run}
  return got,c

def order(x): return (x['i'],x['w']['y0'])

def markers(key):
  v=INFO[key]; n=N[key[-1]]
  pages=[page_words(pg) for pg in v['pages']]
  cands=cands_of(pages,v,n); col=column(cands,n)
  if col is None: return None,{}
  got,c=pick(cands,col,pages,n)
  for (k2,k),(i,y) in MANUAL.items():
    if k2==key and k not in got: got[k]=dict(i=i,w=dict(x0=col,x1=col+30,y0=y,y1=y+30,t=str(k)+'.'),v=k,filled=True)
  # Fill gaps from the OCR of the same pages (the text layer sometimes lacks a number), then from unreadable tokens.
  oc_pages=[ocr_words(pg) for pg in v['pages']]
  oc=[x for x in cands_of(oc_pages,v,n) if abs(x['w']['x0']-col)<=55 and first_on_line(oc_pages[x['i']],x['w'])]
  for k in range(1,n+1):
    if k in got: continue
    lo=max([order(got[j]) for j in got if j<k],default=(-1,0)); hi=min([order(got[j]) for j in got if j>k],default=(99,0))
    far=lambda x,o:abs(order(x)[1]-o[1])+(order(x)[0]!=o[0])*999>25
    pool=[x for x in oc+c if lo<order(x)<hi and far(x,lo) and far(x,hi)]
    # loose tokens too: "17.\"An", a bare "11", digits split as "1" "1" "."
    for src in (pages,oc_pages):
      for i,ws in enumerate(src):
        for w in ws:
          m=re.match(r'^([0-9lI]{1,2})(\.|$)',w['t'])
          x=dict(i=i,w=w,v=int(m.group(1).translate(FIX))) if m and m.group(1).translate(FIX).isdigit() else None
          if x and abs(w['x0']-col)<=55 and lo<order(x)<hi and far(x,lo) and far(x,hi) and first_on_line(ws,w): pool.append(x)
    uniq={}
    for x in pool: uniq.setdefault((x['i'],round(x['w']['y0']/15)),x)
    pool=list(uniq.values())
    exact=[x for x in pool if x['v']==k]
    # an unreadable or misread token is used only when the gap is exactly one problem and it is the only candidate
    gap_one=(k-1 in got or k==1) and (k+1 in got or k==n)
    pk=exact[0] if exact else None
    if not pk:
      # Older booklets repeat the number beside the answer blank on the right: use that line's height.
      for src in (pages,oc_pages):
        for i,ws in enumerate(src):
          for w in ws:
            if w['x0']>0.5*v['pages'][i]['w'] and marker_num(w['t'])==k:
              x=dict(i=i,w=dict(w,x0=col,x1=col+30),v=k,right=True)
              if lo<order(x)<hi and far(x,lo) and far(x,hi) and not pk: pk=x
    if not pk and gap_one and len(pool)==1: pk=pool[0]
    if pk: got[k]=dict(pk,filled=True)
  return col,got

if __name__=='__main__':
  bad=0
  for key in INFO:
    if key.endswith('K'): continue
    col,got=markers(key); n=N[key[-1]]
    miss=[k for k in range(1,n+1) if k not in got]
    mono=all(order(got[a])<order(got[b]) for a,b in zip(sorted(got),sorted(got)[1:]))
    fill=[k for k in got if got[k].get('filled')]
    if miss or not mono: bad+=1
    print('OK ' if not miss and mono else 'BAD',key,col,'missing',miss,'' if mono else 'ORDER','filled',fill)
  print('bad',bad)
