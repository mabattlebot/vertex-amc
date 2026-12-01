import json, re, os
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(HERE,'out')
INFO=json.load(open(os.path.join(OUT,'words.json')))
OCR=json.load(open(os.path.join(OUT,'ocr.json'),encoding='utf-8-sig'))
OCR.update(json.load(open(os.path.join(OUT,'ocr2.json'),encoding='utf-8-sig')))
# Faint scans OCR'd again after a contrast boost.
OCR.update(json.load(open(os.path.join(OUT,'ocr_enh.json'),encoding='utf-8-sig')))

def ocr_words(pg):
  return [dict(x0=w[0],y0=w[1],x1=w[2],y1=w[3],t=w[4],ln=('o',w[5]),src='ocr') for w in (OCR.get(pg['png']) or [])]
def text_words(pg):
  return [dict(x0=w[0],y0=w[1],x1=w[2],y1=w[3],t=w[4],ln=(w[5],w[6]),src='txt') for w in pg['words']]

COMMON={'the','of','is','what','a','and','in','to','how','many','if','are','for','that','your','answer','express'}
def garbled(pg,key=False):
  ws=[w[4].lower().strip('.,?') for w in pg['words']]
  if len(ws)<15: return True
  hit=sum(1 for w in ws if w in COMMON) if not key else len(ws)
  odd=sum(1 for w in ws if re.search(r'[^\x00-\x7f–—‘’“”π√°×÷≤≥≠·•−½¼¾¢′″®™©]',w))
  return hit<0.04*len(ws) or odd>0.15*len(ws)

def page_words(pg,key=False):
  """Words of one page as dicts (x0,y0,x1,y1 in 200-dpi pixels, t, ln line id): the text layer when it is usable, else OCR."""
  if pg['scan'] or garbled(pg,key): return ocr_words(pg)
  return text_words(pg)

# OCR often reads digits as look-alike letters.
FIX=str.maketrans({'l':'1','I':'1','i':'1','|':'1','!':'1','O':'0','o':'0','D':'3','S':'5','s':'5','B':'8','Z':'2','z':'2','g':'9','q':'9','G':'6','b':'6','T':'7'})
def marker_num(t):
  m=re.fullmatch(r'([0-9lIi|!OoDSsBZzgqGbT]{1,2})[.,]',t)
  if not m: return None
  s=m.group(1).translate(FIX)
  return int(s) if s.isdigit() else None
