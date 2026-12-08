# Assemble the MathCounts database for the site: problems + official answers + topic + difficulty.
import sys, re, json, os, shutil
from common import OUT
DEST=sys.argv[1]
P=json.load(open(os.path.join(OUT,'problems_raw.json'),encoding='utf-8'))
A=json.load(open(os.path.join(OUT,'answers_raw.json'),encoding='utf-8'))
os.makedirs(os.path.join(DEST,'img'),exist_ok=True); os.makedirs(os.path.join(DEST,'ans'),exist_ok=True)

TOPICS=[
 ('Counting & Probability',r'probabilit|how many (different )?(ways|arrangements|orders|outcomes|combinations|paths|routes|committees|groups|license|codes|passwords|handshakes|games)|arrange|chosen at random|randomly|choose|selected|dice|die is|coin|outcomes|permutation|combination|at random|distinct (orders|arrangements)'),
 ('Geometry',r'triangle|circle|square (units|inches|feet|centimeters|meters|cm|yards)|rectangle|rectangular|angle|perimeter|polygon|radius|diameter|circumference|cube|volume|sphere|cylinder|cone|prism|pyramid|hexagon|pentagon|octagon|trapezoid|parallelogram|rhombus|quadrilateral|segment|vertex|vertices|diagonal|tangent|inscribed|area of|shaded|hypotenuse|isosceles|equilateral|coordinate plane|figure shown|degrees? in|m∠|∠'),
 ('Number Theory',r'prime|divisib|divisor|factor|multiple of|remainder|units digit|ones digit|digits|gcf|lcm|greatest common|least common|base \d|base-|palindrom|perfect square|perfect cube|odd|even integers|consecutive integers|integer values|relatively prime|modulo'),
 ('Statistics & Data',r'\bmean\b|median|mode|average|range of|graph|data|table|stem|histogram|survey|scores?\b'),
 ('Rates, Ratios & Percents',r'percent|%|ratio|\brate\b|speed|mph|miles per|per hour|per minute|proportion|cost|price|discount|interest|\$|cents|dollars|sale|tax|profit|wage|earn'),
 ('Algebra',r'equation|solve|\bx\b|\by\b|variable|function|f\s*\(|sequence|slope|linear|system|expression|inequalit|quadratic|polynomial|exponent|sum of the solutions|value of [a-z]\b|operation|define'),
]
# Reviewed topics live in data/classification.txt (concept codes from data/concepts.json); the keyword
# rules below are only a fallback for problems that have not been classified yet.
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
CON={c['code']:c for c in json.load(open(os.path.join(ROOT,'data','concepts.json'),encoding='utf-8'))}
CLS={}
for line in open(os.path.join(ROOT,'data','classification.txt'),encoding='utf-8'):
  line=line.strip()
  if line and not line.startswith('#'): w=line.split(); CLS[w[0]]=list(dict.fromkeys(w[1:]))
UNCLASSIFIED=[]

def topic_of(t):
  sc={}
  for name,rx in TOPICS: sc[name]=len(re.findall(rx,t,re.I))
  best=max(sc,key=sc.get)
  return (best if sc[best] else 'Arithmetic & Number Sense'),[n for n in sc if sc[n]]

def difficulty(p):
  n=p['number']
  base=min(5,1+(n-1)//6) if p['round']=='Sprint' else [2,2,3,3,4,4,5,5][n-1]
  if p['comp']=='National': base=min(5,base+1)
  return base

CLEAN=[r'-?\$?\d{1,3}(,\d{3})*(\.\d+)?%?',r'-?\$?\d+(\.\d+)?%?',r'-?\d+/\d+',r'-?\d+ \d+/\d+',r'-?\d*π',r'-?\d*π/\d+',r'-?\d*√\d+',r'-?\d*√\d+/\d+',
       r'\d{1,2}:\d\d( ?[ap]\.?m\.?)?',r'\(-?\d+(\.\d+)?, ?-?\d+(\.\d+)?\)']
def norm_answer(a,text,ocr):
  s=re.sub(r'[−–‒—]','-',a).strip()
  s=re.sub(r'\(\$\)','',s); s=re.sub(r'\([^)0-9]*\)?$','',s).strip(); s=re.sub(r'\([^)0-9]*\)','',s).strip()
  s=re.sub(r'\s*[˚°]\s*[FC]?$','',s)
  s=re.sub(r'(\s+[A-Za-z]{1,6}\d?)+$','',s) if re.match(r'^-?\$?[\d.,/π√]+\s',s) else s
  s=re.sub(r'\((units|degrees|percent|square|inches|cm|feet|minutes|hours|students|numbers|gallons|miles|pots|row|pm|am)[^)]*\)?','',s,flags=re.I)
  s=re.sub(r'\bor equivalent\b','',s,flags=re.I).strip(' ,;')
  alts=[x.strip(' ,;') for x in re.split(r'\s+or\s+',s) if x.strip(' ,;')]
  out=[]
  for x in alts:
    x=re.sub(r'\$\s+','$',x); x=re.sub(r'(\d)\s+π','\\1π',x); x=re.sub(r'\s*/\s*','/',x)
    if re.fullmatch(r'\d+ \d+',x) and re.search(r'radical',text,re.I): x=x.replace(' ','√')
    x=x.replace(' π','π')
    out.append(x)
  ok=bool(out) and all(any(re.fullmatch(r,x) for r in CLEAN) for x in out)
  # word answers (Tuesday) are trusted only from a real text layer
  if not ok and out and not ocr and all(re.fullmatch(r'[A-Z][a-z]{2,}( [A-Z][a-z]+)?',x) for x in out): ok=True
  return out,ok

res=[]; n_ans=n_ok=0
for p in P:
  a=A.get(p['id'])
  if p['id'] in CLS:
    cs=CLS[p['id']]; t=CON[cs[0]]['n']; cat=CON[cs[0]]['c']; tags=[CON[c]['n'] for c in cs]
  else:
    t,tags=topic_of(p['text']); cat=t; UNCLASSIFIED.append(p['id'])
  q=dict(id=p['id'],year=p['year'],comp=p['comp'],round=p['round'],number=p['number'],d=difficulty(p),topic=t,cat=cat,tags=tags,
         text=p['text'],unit=p['unit'],w=p['w'],h=p['h'])
  if p['ocr']: q['ocr']=1
  if a:
    alts,ok=norm_answer(a['a'],p['text'],p['ocr'])
    if alts: q['ans']=alts; n_ans+=1
    if ok: q['auto']=1; n_ok+=1
    src=os.path.join(OUT,'ans',p['id']+'.png')
    if os.path.exists(src): shutil.copyfile(src,os.path.join(DEST,'ans',p['id']+'.png')); q['ak']=1
  shutil.copyfile(os.path.join(OUT,'img',p['id']+'.png'),os.path.join(DEST,'img',p['id']+'.png'))
  res.append(q)
json.dump(res,open(os.path.join(DEST,'problems.json'),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
from collections import Counter
print(len(res),'problems',n_ans,'with answers',n_ok,'auto-graded',sum(1 for q in res if q.get('ak')),'answer images')
if UNCLASSIFIED: print(len(UNCLASSIFIED),'problems are not in data/classification.txt yet:',' '.join(UNCLASSIFIED[:30]))
print(Counter(q['cat'] for q in res)); print(Counter(q['d'] for q in res)); print(Counter((q['year'],q['comp']) for q in res if not q.get('ak')))
