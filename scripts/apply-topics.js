// Usage: node scripts/apply-topics.js
// Applies data/classification.txt (one line per problem: id, primary concept, secondary concepts) to
// data/problems.json, the copy embedded in public/index.html (const ALL / const TOP) and public/mathcounts/problems.json.
// Each problem gets: topic = its primary concept's name, cat = that concept's category, tags = all of its concepts
// (topic indices for AMC, concept names for MathCounts). Safe to run again; it only rewrites what it derives.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), at = (...p) => path.join(root, ...p);
const concepts = JSON.parse(fs.readFileSync(at('data', 'concepts.json'), 'utf8'));
const idx = Object.fromEntries(concepts.map((c, i) => [c.code, i]));
const CATS = ['Arithmetic', 'Algebra', 'Number Theory', 'Geometry', 'Combinatorics', 'Probability & Statistics', 'Logic & Problem Solving'];

const cls = {}, errors = [];
fs.readFileSync(at('data', 'classification.txt'), 'utf8').split(/\r?\n/).forEach((l, n) => {
  l = l.trim(); if (!l || l[0] == '#') return;
  const [id, ...cs] = l.split(/\s+/);
  if (!cs.length) return errors.push(`line ${n + 1}: ${id} has no concept`);
  const bad = cs.filter(c => !(c in idx)); if (bad.length) return errors.push(`line ${n + 1}: ${id} unknown concept ${bad.join(', ')}`);
  if (cls[id]) errors.push(`line ${n + 1}: ${id} is listed twice`);
  cls[id] = [...new Set(cs.map(c => idx[c]))];
});
const SEQ = new Set(['aseq', 'gseq', 'rec', 'tele']);
const SKILL = { Geometry: 'geo', 'Number Theory': 'nt', Combinatorics: 'cnt', 'Probability & Statistics': 'prob', Algebra: 'alg' };
// skill (used by lesson practice pools) follows the first concept outside Arithmetic and Logic
function skillOf(tags) {
  for (const i of tags) { const c = concepts[i]; if (SKILL[c.c]) return c.c == 'Algebra' && SEQ.has(c.code) ? 'seq' : SKILL[c.c]; }
  return 'alg';
}
const label = (p, t) => { p.topic = concepts[t[0]].n; p.cat = concepts[t[0]].c; };

// AMC
const amcFile = at('data', 'problems.json'), html = at('public', 'index.html');
const amc = JSON.parse(fs.readFileSync(amcFile, 'utf8'));
const missing = [];
for (const p of amc) {
  const t = cls[p.id]; if (!t) { missing.push(p.id); continue; }
  label(p, t); p.tags = t; p.skill = skillOf(t);
}
// MathCounts
const mcFile = at('public', 'mathcounts', 'problems.json');
const mc = JSON.parse(fs.readFileSync(mcFile, 'utf8'));
for (const p of mc) {
  const t = cls[p.id]; if (!t) { missing.push(p.id); continue; }
  label(p, t); p.tags = t.map(i => concepts[i].n);
}
const known = new Set([...amc, ...mc].map(p => p.id));
Object.keys(cls).filter(id => !known.has(id)).forEach(id => errors.push(`${id} is not a known problem`));
if (missing.length) errors.push(`${missing.length} problems have no classification: ${missing.slice(0, 20).join(' ')}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

// Topic table: names, levels and tips; k counts the AMC problems that use each concept
const lines = fs.readFileSync(html, 'utf8').split('\n');
const iA = lines.findIndex(l => l.startsWith('const ALL=')), iT = lines.findIndex(l => l.startsWith('const TOP='));
if (iA < 0 || iT < 0) { console.error('const ALL= / const TOP= lines not found in public/index.html'); process.exit(1); }
const old = JSON.parse(lines[iT].slice(lines[iT].indexOf('{'), lines[iT].lastIndexOf('}') + 1));
const k = concepts.map(() => 0); amc.forEach(p => p.tags.forEach(i => k[i]++));
const TOP = {
  cats: CATS, topics: concepts.map((c, i) => {
    if (!CATS.includes(c.c)) { console.error(`${c.code}: unknown category ${c.c}`); process.exit(1); }
    const tip = c.tip || (old.topics[i] && old.topics[i].tip); if (!tip) { console.error(`${c.code}: no tip`); process.exit(1); }
    return { c: c.c, n: c.n, l: c.l, tip, k: k[i] };
  })
};
lines[iA] = 'const ALL=' + JSON.stringify(amc) + ';';
lines[iT] = 'const TOP=' + JSON.stringify(TOP) + ';';
fs.writeFileSync(amcFile, JSON.stringify(amc));
fs.writeFileSync(html, lines.join('\n'));
fs.writeFileSync(mcFile, JSON.stringify(mc));

const count = (P) => { const o = {}; P.forEach(p => o[p.cat] = (o[p.cat] || 0) + 1); return o; };
console.log(`AMC: ${amc.length} problems`, count(amc));
console.log(`MathCounts: ${mc.length} problems`, count(mc));
console.log(`${concepts.length} concepts, ${concepts.filter((c, i) => !k[i]).length} unused on the AMC`);
