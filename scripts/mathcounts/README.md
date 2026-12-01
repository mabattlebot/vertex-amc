# Building the MathCounts problem database

These scripts turn the MATHCOUNTS booklets (`<year>/<State|National>/PDFs/Sprint.pdf`, `Target.pdf`) and answer
keys (`Answers/Competition_Answers.pdf`) into what the app's MathCounts section reads:

- `public/mathcounts/problems.json`: one entry per problem (id, year, competition, round, number, topic, difficulty,
  text, unit, official answers `ans`, and `auto: 1` when the answer was read cleanly enough to grade automatically)
- `public/mathcounts/img/<id>.png`: each problem cut from its page, figures included
- `public/mathcounts/ans/<id>.png`: that problem's entry in the official answer key

Ids look like `2024SS07` (2024 State Sprint #7); `N` = National, `P` = the 2022–23 Practice Competition (the files
in the `2023/National` folder), `T` = Target round. Nothing here touches the AMC data.

Needs Python 3 with PyMuPDF, Pillow and NumPy, and Windows (its built-in OCR reads the scanned booklets).
All work files go to `scripts/mathcounts/out/` (not committed).

```powershell
python scripts/mathcounts/stage1.py <folder holding the year folders> scripts/mathcounts/out    # render pages, text layer, list scans
powershell -File scripts/mathcounts/ocr.ps1 -List scripts/mathcounts/out/need_ocr.txt -Out scripts/mathcounts/out/ocr.json
```

`common.py` also loads `ocr2.json` (OCR of the pages that have a text layer, used to fill gaps) and `ocr_enh.json`
(faint scans OCR'd again after a contrast boost); make them the same way with `ocr.ps1`, or empty `{}` files.

```powershell
python scripts/mathcounts/stage2.py      # find every problem number; prints any round that does not come out 1..30 / 1..8
python scripts/mathcounts/stage3.py      # crop problems, collect text and units
python scripts/mathcounts/stage4.py      # read the answer keys, crop each official answer
python scripts/mathcounts/stage5.py public/mathcounts   # topics, difficulty, answers -> the app's files
```

Difficulty (1–5) comes from the problem's position in its round, one step harder at Nationals. Topics come from
keywords in the text. Answers that could not be read cleanly have no `auto` flag: the app then shows the official
answer image and lets the student mark their own answer.
