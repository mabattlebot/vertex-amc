/* Builds the Concepts tab's content: data/concept-book/*.js -> public/concepts/book.json
   Run: node scripts/build-concepts.js

   Each concept is written by hand in data/concept-book. The lessons follow the topics of The Art of Problem Solving,
   Volume 1 and the Volume 2 Solutions Manual, in original words with original examples and problems.
   Every practice problem carries a check: a small program that works the answer out a second way (usually by brute
   force or numerically). The build stops if any check disagrees with the written answer.

   Concept: { id, n: name, c: category, lv: 1-3, src: where the topic is covered in the books,
     amc: concept codes in data/concepts.json (used to pick real AMC problems), need: ids to know first,
     why, ideas: [[title, text]], key: [facts], ex: {q, steps: [[do, why]]}, watch: [common mistakes],
     fig: svg (optional), pr: [[question, answer, hint, solution, check]] } */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const A = require('../public/mc-answer.js');
Object.assign(global, require('../data/concept-book/_tools.js'));
const dir = path.join(ROOT, 'data', 'concept-book');
const CATS = require('../data/concept-book/_categories.js');
const codes = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'concepts.json'), 'utf8')).map((c, i) => [c.code, [c, i]]));
const list = fs.readdirSync(dir).filter(f => /^\d.*\.js$/.test(f)).sort().flatMap(f => require(path.join(dir, f)).map(c => ({ ...c, file: f })));
const errs = [], bad = (c, m) => errs.push(`${c.file} ${c.id}: ${m}`), ids = new Set();
let checks = 0;
// "3/4" -> \frac{3}{4}, "2sqrt(3)" -> 2\sqrt{3}, "12pi" -> 12\pi, for showing the answer
const texAns = a => a.replace(/\(([^()]+)\)\/(\d+)/g, '\\frac{$1}{$2}').replace(/(\d+(?:sqrt\(\d+\)|pi)?|pi|sqrt\(\d+\))\/(\d+)/g, '\\frac{$1}{$2}').replace(/sqrt\(([^()]+)\)/g, '\\sqrt{$1}').replace(/pi/g, '\\pi').replace(/\*/g, '\\cdot ').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1{,}');
const math = (c, s, where) => { // every $ must close, and braces inside math must balance
  const t = String(s).replace(/\\\$/g, ''); if ((t.match(/\$/g) || []).length % 2) bad(c, `unbalanced $ in ${where}`);
  for (const m of t.match(/\$\$[^$]+\$\$|\$[^$]+\$/g) || []) { let d = 0; for (const ch of m.replace(/\\[{}]/g, '')) { d += ch == '{' ? 1 : ch == '}' ? -1 : 0; if (d < 0) break } if (d) bad(c, `unbalanced braces in ${where}: ${m}`); if (/[^\x00-\x7f]/.test(m)) bad(c, `non-ASCII character in math in ${where}: ${m}`) }
  if (/\bNaN\b|\$\{/.test(t)) bad(c, `placeholder text in ${where}`);
};
for (const c of list) {
  if (ids.has(c.id)) bad(c, 'duplicate id'); ids.add(c.id);
  if (!/^[a-z0-9-]+$/.test(c.id)) bad(c, 'bad id');
  for (const k of ['n', 'c', 'lv', 'src', 'why', 'ideas', 'key', 'ex', 'watch', 'pr']) if (!c[k] || (Array.isArray(c[k]) && !c[k].length)) bad(c, `missing ${k}`);
  if (!CATS.some(x => x.n == c.c)) bad(c, `unknown category ${c.c}`);
  for (const k of c.amc || []) if (!codes.has(k)) bad(c, `unknown AMC concept code ${k}`);
  math(c, c.why, 'why'); c.ideas.forEach(([t, h], i) => { if (!h) bad(c, `idea ${i + 1} has no text`); math(c, t, 'idea title'); math(c, h, `idea ${i + 1}`) });
  c.key.forEach(k => math(c, k, 'key')); c.watch.forEach(k => math(c, k, 'watch')); math(c, c.ex.q, 'example'); c.ex.steps.forEach(([d, w], i) => { if (!w) bad(c, `example step ${i + 1} has no reason`); math(c, d, 'example step'); math(c, w, 'example reason') });
  c.pr.forEach(([q, a, hint, sol, chk], i) => {
    const at = `problem ${i + 1}`; if (!q || !a || !hint || !sol || typeof chk != 'function') return bad(c, `${at} is incomplete`);
    math(c, q, at); math(c, hint, at + ' hint'); math(c, sol, at + ' solution');
    const v = A.num(A.prep(a)); if (!isFinite(v)) return bad(c, `${at}: answer "${a}" is not a number`);
    let r; try { r = chk() } catch (e) { return bad(c, `${at}: check failed to run: ${e.message}`) }
    checks++; if (typeof r != 'number' || !isFinite(r) || Math.abs(r - v) > 1e-6 * Math.max(1, Math.abs(v))) bad(c, `${at}: written answer ${a} = ${v}, check gives ${r}`);
  });
}
if (!process.argv.includes('--partial')) for (const c of list) for (const k of c.need || []) if (!ids.has(k) || k == c.id) bad(c, `unknown prerequisite ${k}`);
if (errs.length) { console.error(errs.join('\n')); console.error(`\n${errs.length} problems found; nothing written.`); process.exit(1) }
const order = CATS.map(x => x.n);
list.sort((a, b) => order.indexOf(a.c) - order.indexOf(b.c)); // stable: keeps the written order inside a category
const out = { cats: CATS, concepts: list.map(({ file, amc, pr, ...c }) => ({ ...c, c: order.indexOf(c.c), need: c.need || [], amc: (amc || []).map(k => codes.get(k)[1]), pr: pr.map(([q, a, hint, sol]) => ({ q, a, t: texAns(a), hint, sol })) })) };
fs.mkdirSync(path.join(ROOT, 'public', 'concepts'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'public', 'concepts', 'book.json'), JSON.stringify(out));
console.log(`${out.concepts.length} concepts in ${CATS.length} categories, ${checks} practice problems, every answer confirmed by its check.`);
for (const x of CATS) console.log(`  ${out.concepts.filter(c => CATS[c.c] == x).length}  ${x.n}`);
