# Render every page of every MathCounts PDF (rounds + answer keys) and record its text-layer words.
# Pages with almost no text are scans: they are listed for OCR.
import sys, os, json, glob, pymupdf
ROOT=sys.argv[1]; OUT=sys.argv[2]; os.makedirs(OUT+'/pages',exist_ok=True)
Z=200/72
pdfs=sorted(glob.glob(ROOT+'/*/*/PDFs/*.pdf')+glob.glob(ROOT+'/*/*/Answers/*.pdf'))
info={}; need=[]
for f in pdfs:
  rel=os.path.relpath(f,ROOT).replace(os.sep,'/')
  y,comp,kind,name=rel.split('/')
  key=f"{y}-{comp[0]}-{'K' if kind=='Answers' else name[0]}"
  d=pymupdf.open(f); pages=[]
  for i,p in enumerate(d):
    w=p.get_text('words'); png=f"{OUT}/pages/{key}-{i+1:02d}.png"
    if not os.path.exists(png): p.get_pixmap(matrix=pymupdf.Matrix(Z,Z),colorspace=pymupdf.csGRAY).save(png)
    words=[[round(a*Z,1),round(b*Z,1),round(c*Z,1),round(e*Z,1),t,bl,ln] for a,b,c,e,t,bl,ln,_ in w]
    scan=len(w)<15
    if scan: need.append(png)
    pages.append({'png':os.path.basename(png),'w':round(p.rect.width*Z),'h':round(p.rect.height*Z),'scan':scan,'words':[] if scan else words})
  info[key]={'pdf':rel,'pages':pages}
json.dump(info,open(OUT+'/words.json','w'))
open(OUT+'/need_ocr.txt','w').write('\n'.join(os.path.abspath(x) for x in need))
print(len(info),'pdfs',sum(len(v['pages']) for v in info.values()),'pages',len(need),'need OCR')
