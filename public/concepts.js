/* Concepts: short lessons on 112 concepts, each with a worked example, practice and matching AMC problems.
   Loaded after index.html's app script and mc-answer.js; it uses the app's shared pieces (M, render, save, S, views,
   the tutor panel CO/coachHTML, practiceSet).
   - content:  concepts/book.json, written in data/concept-book and built by scripts/build-concepts.js
   - address:  #book is the list, #book/<concept id> is one concept, so Back and links work
   - progress: S.cb = { cur: last concept, at, c: { <id>: { s: open part 0-3, x: example steps shown, i: practice
               problem, p: { <n>: [state, tries, hint shown, last answer] }, at } } }. state: 0 open, 1 solved, 2 solution shown.
               It is saved and synced with the rest of S (blankState, fixState and mergeState in index.html). */
(function () {
const BK = { data: null, by: {}, err: '', load: null, id: '', q: '', cat: '', draft: {}, redo: {}, msg: '' }; // redo: solved problems being tried again (they stay solved)
const PARTS = ['Learn', 'Worked example', 'Practice', 'Contest problems'], LEVEL = ['', 'Foundation', 'Core', 'Advanced'];
const SET = 'Concept: '; // name of a set of AMC problems started from here (the Trainer links back by it)

const css = document.createElement('style');
css.textContent = `.cb-home{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:16px;align-items:start;margin-top:16px}
.cb-cat h2{font-size:19px}.cb-list{list-style:none;margin:12px -8px 0;padding:0}.cb-list li{margin:0}
.cb-list a{display:flex;gap:10px;align-items:center;padding:8px;border-radius:9px;color:var(--ink);text-decoration:none;font-size:15px;line-height:1.35}.cb-list a:hover{background:var(--brs)}.cb-list a>span:nth-child(2){flex:1;min-width:0}
.cb-dot{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;border:2px solid var(--bd);font-size:11px;font-weight:700}.cb-dot.go{border-color:var(--br);background:linear-gradient(90deg,var(--br) 50%,transparent 50%)}.cb-dot.ok{border-color:var(--ok);background:var(--ok);color:#fff}
.cb-find{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:18px}.cb-find input{max-width:340px}.cb-find select{width:auto;max-width:100%}
.cb-parts{display:flex;gap:6px;flex-wrap:wrap;margin:16px 0}.cb-parts button{display:flex;gap:8px;align-items:center;font:500 14px var(--body);padding:8px 14px;border-radius:99px;border:1px solid var(--bd);background:var(--sf);color:var(--t2);cursor:pointer}.cb-parts button b{font:500 12px var(--mono);color:var(--t3)}.cb-parts button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}.cb-parts button.on b{color:inherit}
.cb-lead{font-size:18px;line-height:1.6;color:var(--t2);margin:0}
.cb-idea{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;margin-top:22px}.cb-idea>i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--brs);color:var(--brt);font:600 15px var(--body)}.cb-idea h3{font-size:17px;padding-top:4px}.cb-idea p{margin:.35em 0 0;font-size:16.5px;line-height:1.75}
.cb-key{background:var(--brs);border-radius:12px;padding:16px 18px;margin-top:24px}.cb-key ul,.cb-watch ul{margin:8px 0 0}.cb-key li{margin:.55em 0}.cb-watch{background:var(--wns);color:var(--wnt);border-radius:12px;padding:16px 18px;margin-top:14px}.cb-watch .ov{color:inherit}
.cb-fig{margin:20px auto 4px;display:flex;justify-content:center}.cb-fig svg{width:100%;height:auto;overflow:visible}.cb-fig :is(line,polygon,path,circle){fill:none;stroke:var(--t2);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}.cb-fig .h{stroke:var(--br);stroke-width:2.6}.cb-fig .d{stroke:var(--t3);stroke-width:1.4;stroke-dasharray:4 5}.cb-fig .f{fill:var(--brs);stroke:none}.cb-fig .bg{fill:var(--sf);stroke:none}.cb-fig .dot{fill:var(--ink);stroke:none}.cb-fig text{fill:var(--ink);font:500 14px var(--body)}
.cb-ans{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.cb-ans input{max-width:260px;font-size:17px}
.cb-nums{display:flex;gap:6px;flex-wrap:wrap}.cb-nums button{width:36px;height:36px;border-radius:10px;border:1px solid var(--bd);background:var(--sf);color:var(--t2);font:600 14px var(--body);cursor:pointer}.cb-nums button.ok{background:var(--oks);color:var(--okt);border-color:var(--ok)}.cb-nums button.on{box-shadow:0 0 0 2px var(--br)}
.cb-links{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}.cb-links a{font-size:13.5px;padding:5px 12px;border-radius:99px;border:1px solid var(--bd);text-decoration:none;background:var(--sf)}.cb-links a:hover{background:var(--brs)}
.cb-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:16px}
.cb-two{display:grid;gap:16px;grid-template-columns:minmax(0,1fr) 310px;align-items:start}.cb-two #coach:not(:has(.chat)){height:auto}.cb-conn>div:first-child{margin-top:0}
/* a formula wider than a phone scrolls inside its own block */
.cb-two .steps{grid-template-columns:minmax(0,1fr)}.cb-two :is(.step,.ptext,.cb-idea p,.cb-idea h3,.cb-key li,.cb-watch li,.cb-lead,.ban){overflow-x:auto;overflow-y:hidden}.cb-key ul,.cb-watch ul{list-style:none;padding:0}.cb-key li,.cb-watch li{padding-left:18px;position:relative}.cb-key li::before,.cb-watch li::before{content:'•';position:absolute;left:3px}
@media (max-width:1120px){.cb-two{grid-template-columns:minmax(0,1fr)}.cb-two #coach{position:static;height:auto}.cb-two #coach>.chat{flex:none;height:clamp(280px,52vh,480px)}}
@media (max-width:600px){.cb-find input{max-width:none}.cb-ans input{max-width:none;flex:1 1 150px}.cb-parts button{padding:7px 11px;font-size:13.5px}.cb-idea{grid-template-columns:minmax(0,1fr);gap:6px}.cb-lead{font-size:17px}}`;
document.head.appendChild(css);

/* ---------- progress ---------- */
const st = () => S.cb && S.cb.c ? S.cb : (S.cb = { cur: '', at: 0, c: {} });
const rec = id => st().c[id];
const own = id => st().c[id] || (st().c[id] = { s: 0, x: 0, i: 0, p: {}, at: Date.now() });
const touch = id => { const r = own(id), t = Date.now(); r.at = t; const s = st(); s.cur = id; s.at = t; save(); return r };
const solved = c => { const r = rec(c.id); return r ? c.pr.filter((_, i) => r.p[i] && r.p[i][0] == 1).length : 0 };
const status = c => solved(c) == c.pr.length ? 2 : rec(c.id) ? 1 : 0;

/* ---------- content ---------- */
function loadBook() {
  if (BK.data || BK.load) return;
  BK.load = fetch('concepts/book.json').then(r => { if (!r.ok) throw new Error('error ' + r.status); return r.json() }).then(d => {
    const by = {}; d.concepts.forEach(c => { by[c.id] = c; c.next = [] }); d.concepts.forEach(c => c.need.forEach(k => by[k] && by[k].next.push(c.id)));
    BK.by = by; BK.data = d; BK.err = '';
  }).catch(e => { BK.err = e.message || 'no connection' }).then(() => { BK.load = null; if (route == 'book') { place(); render() } });
}
// Real AMC 10 problems on the same ideas: those whose main idea matches come first; the set itself runs easy to hard.
const AMC = {};
function amcFor(c) {
  if (AMC[c.id]) return AMC[c.id];
  const rank = p => { const m = c.amc.indexOf(p.tags[0]); return m >= 0 ? m : c.amc.some(k => p.tags.includes(k)) ? 10 : 99 };
  return AMC[c.id] = ALL.filter(p => ansOf(p) != null && rank(p) < 99).sort((a, b) => rank(a) - rank(b) || a.d - b.d || b.year - a.year || a.number - b.number).slice(0, 12).sort((a, b) => a.d - b.d);
}

/* ---------- opening a concept ---------- */
// Called by go() with the id in the address ('' for the list).
window.cbOpen = id => { const was = BK.id; BK.id = id || ''; BK.msg = ''; place(); if (was !== BK.id || route != 'book') setTimeout(() => scrollTo(0, 0), 0) };
function place() { const c = BK.by[BK.id]; if (c && st().cur !== c.id) touch(c.id) }
function part(n) { touch(BK.id).s = n; BK.msg = ''; save(); render(); const e = document.querySelector('.cb-parts'); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView() }
function step(all) { const c = BK.by[BK.id], r = touch(c.id); r.x = all ? c.ex.steps.length : Math.min(c.ex.steps.length, (r.x || 0) + 1); save(); render() }
function again() { touch(BK.id).x = 0; save(); render() }

/* ---------- practice ---------- */
const cell = (r, i) => r.p[i] || (r.p[i] = [0, 0, 0, '']);
const focusAns = () => { const e = $('#cbans'); if (e) e.focus({ preventScroll: true }) };
function prob(i) { touch(BK.id).i = i; BK.msg = ''; save(); render(); focusAns() }
function check() {
  const c = BK.by[BK.id], r = own(c.id), i = r.i || 0, v = String(($('#cbans') || {}).value || '').trim(); if (!v) return focusAns();
  if (!isFinite(MCAnswer.num(MCAnswer.prep(v)))) { BK.msg = 'form'; render(); return focusAns() }
  const x = cell(r, i), ok = MCAnswer.same(v, c.pr[i].a); x[1]++; x[3] = v; if (ok) { x[0] = 1; delete BK.redo[c.id + i] }
  if (window.vertexTrack) vertexTrack({ attempt: x[1] == 1 ? 1 : 0, solved: ok ? 1 : 0 });
  BK.msg = ok ? '' : 'no'; touch(c.id); render(); if (!ok) { const e = $('#cbans'); if (e) { e.focus({ preventScroll: true }); e.select() } }
}
function hint() { const r = touch(BK.id); cell(r, r.i || 0)[2] = 1; save(); render(); focusAns() }
function show() { const r = touch(BK.id), x = cell(r, r.i || 0); if (x[0] != 1) x[0] = 2; delete BK.redo[BK.id + (r.i || 0)]; BK.msg = ''; save(); render() }
function retry() { const r = touch(BK.id), k = BK.id + (r.i || 0); BK.redo[k] = 1; BK.draft[k] = ''; BK.msg = ''; render(); focusAns() }
function draft(v) { BK.draft[BK.id + (own(BK.id).i || 0)] = v }
function contest() { const c = BK.by[BK.id]; touch(c.id); practiceSet(SET + c.n, amcFor(c).map(p => p.id)) }
// The Trainer shows this link while a set started here is open (or was just finished).
window.cbBackLink = name => { if (!String(name || '').startsWith(SET)) return ''; const n = name.slice(SET.length), id = BK.data ? (BK.data.concepts.find(c => c.n == n) || {}).id : st().cur; return id ? `<a class="btn sm" href="#book/${id}">← Back to the lesson</a>` : '' };

/* ---------- tutor ---------- */
window.cbCoachCtx = () => {
  const c = BK.by[BK.id]; if (!c) { CO.ctx = ''; CO.quick = []; return }
  const r = rec(c.id) || { s: 0, p: {} }, i = r.i || 0, q = c.pr[i], x = r.p[i] || [0], open = r.s == 2 && (!x[0] || BK.redo[c.id + i]);
  CO.ctx = `The student is studying the concept "${c.n}". Key ideas: ${c.ideas.map(t => t.join(': ')).join(' | ')}\nKey facts: ${c.key.join('; ')}\n` +
    (r.s == 1 ? `They are on this worked example: ${c.ex.q}\nIts verified solution: ${c.ex.steps.map(s => s.join(' ')).join(' ')}` :
      r.s == 2 ? `They are on this practice problem: ${q.q}\n` + (open ? 'The student has NOT solved it yet: give hints and guiding questions only. Never state the final answer.' : `Verified answer: ${q.a}. Verified solution (do not contradict it): ${q.sol}`) : '');
  CO.quick = r.s == 1 ? ['Explain this step another way', 'Why does this method work?', 'Show me a similar example'] : open ? ['Give me a hint', 'Which idea do I need here?', 'Check my first step'] : r.s == 2 ? ['Explain the solution step by step', 'Give me a similar problem'] : ['Explain this another way', 'Show me a simple example', 'Ask me a quick check question'];
};
function coach() { if (CO.mode != 'book' || CO.bk !== BK.id) { setCoach('book'); CO.bk = BK.id } cbCoachCtx() }

/* ---------- pages ---------- */
const dot = c => { const s = status(c); return `<span class="cb-dot ${s == 2 ? 'ok' : s ? 'go' : ''}" role="img" aria-label="${['Not started', 'Started', 'Practice finished'][s]}">${s == 2 ? '✓' : ''}</span>` };
const link = c => `<a href="#book/${c.id}">${esc(c.n)}</a>`;
function listHTML() {
  const q = BK.q.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean), D = BK.data;
  const hit = c => { if (!words.length) return true; const t = (c.n + ' ' + D.cats[c.c].n + ' ' + c.ideas.map(x => x[0]).join(' ') + ' ' + c.key.join(' ') + ' ' + c.amc.map(k => TOP.topics[k].n).join(' ')).toLowerCase(); return words.every(w => t.includes(w)) };
  const rows = D.cats.map((g, k) => [g, D.concepts.filter(c => c.c == k && (BK.cat === '' || +BK.cat == k) && hit(c)), k]).filter(x => x[1].length);
  if (!rows.length) return `<div class="card mt"><p>No concept matches “${esc(BK.q)}”. Try a shorter word, such as “circle” or “prime”.</p></div>`;
  return `<div class="cb-home">${rows.map(([g, cs]) => { const all = D.concepts.filter(c => D.cats[c.c] == g), done = all.filter(c => status(c) == 2).length;
    return `<section class="card cb-cat"><div class="row" style="flex-wrap:nowrap;align-items:baseline"><h2 class="sp">${esc(g.n)}</h2><span class="mono" style="flex:none" title="Concepts with all practice solved">${done} of ${all.length}</span></div><p class="t2" style="font-size:14.5px">${esc(g.d)}</p>
     <ul class="cb-list">${cs.map(c => `<li><a href="#book/${c.id}">${dot(c)}<span>${esc(c.n)}</span><span class="mono">${LEVEL[c.lv]}</span></a></li>`).join('')}</ul></section>` }).join('')}</div>`;
}
function homeHTML() {
  const D = BK.data, cur = BK.by[st().cur], done = D.concepts.filter(c => status(c) == 2).length, started = D.concepts.filter(c => status(c) == 1).length;
  const r = cur && rec(cur.id);
  return `<div class="ov">Concepts</div><h1>Learn one concept at a time</h1>
   <p class="t2">${D.concepts.length} short lessons, each with a worked example, practice and real contest problems. Start anywhere and switch whenever you like. Your place is saved.</p>
   ${cur ? `<div class="card mt"><div class="row"><div style="min-width:0"><div class="ov">Continue where you left off</div><h2 class="mt2">${esc(cur.n)}</h2><p class="mono">${PARTS[r.s || 0]} · ${solved(cur)} of ${cur.pr.length} practice problems solved</p></div><span class="sp"></span><a class="btn pri" href="#book/${cur.id}">Continue</a></div></div>` : ''}
   <div class="cb-find"><input type="text" id="cbq" placeholder="Search concepts…" aria-label="Search concepts" value="${esc(BK.q)}" oninput="cbFind(this.value)">
    <select aria-label="Category" onchange="cbCat(this.value)"><option value="">All categories</option>${D.cats.map((g, k) => `<option value="${k}" ${String(BK.cat) === String(k) ? 'selected' : ''}>${esc(g.n)}</option>`).join('')}</select>
    <span class="mono">${done} finished · ${started} started</span></div>
   <div id="cblist">${listHTML()}</div>
   <p class="t3 mt" style="font-size:13.5px">The topics follow The Art of Problem Solving, Volumes 1 and 2. The explanations, examples and practice problems here were written for Vertex; contest problems are real AMC 10 problems.</p>`;
}
function learnHTML(c) {
  return `<p class="cb-lead">${M(c.why)}</p>${c.fig ? `<div class="cb-fig">${c.fig}</div>` : ''}
   ${c.ideas.map(([t, x], i) => `<div class="cb-idea"><i>${i + 1}</i><div><h3>${M(t)}</h3><p>${M(x)}</p></div></div>`).join('')}
   <div class="cb-key"><div class="ov">Remember</div><ul>${c.key.map(k => `<li>${M(k)}</li>`).join('')}</ul></div>
   <div class="cb-watch"><div class="ov">Common mistakes</div><ul>${c.watch.map(k => `<li>${M(k)}</li>`).join('')}</ul></div>`;
}
function exampleHTML(c, r) {
  const n = Math.min(r.x || 0, c.ex.steps.length), all = n == c.ex.steps.length;
  return `<div class="ov">Worked example</div><div class="ptext">${M(c.ex.q)}</div>
   ${n ? `<div class="steps">${c.ex.steps.slice(0, n).map(([d, w], i) => `<div class="step"><div class="ov">Step ${i + 1}</div><div>${M(d)}</div><div class="why">${M(w)}</div></div>`).join('')}</div>` : '<p class="t2 mt">Think about how you would start, then open the first step.</p>'}
   <div class="row mt">${all ? `<button class="btn" onclick="cbAgain()">Hide the steps</button>` : `<button class="btn pri" onclick="cbStep()">${n ? 'Next step' : 'Show the first step'}</button><button class="btn gh" onclick="cbStep(1)">Show all steps</button>`}</div>`;
}
function practiceHTML(c, r) {
  const i = Math.min(r.i || 0, c.pr.length - 1), q = c.pr[i], x = r.p[i] || [0, 0, 0, ''], done = x[0] > 0 && !BK.redo[c.id + i], d = BK.draft[c.id + i];
  const nextOpen = c.pr.findIndex((_, k) => k > i && !(r.p[k] && r.p[k][0] == 1)), left = nextOpen >= 0 ? nextOpen : c.pr.findIndex((_, k) => k != i && !(r.p[k] && r.p[k][0] == 1));
  return `<div class="row"><div class="ov">Practice problem ${i + 1} of ${c.pr.length}</div><span class="sp"></span><div class="cb-nums" role="group" aria-label="Practice problems">${c.pr.map((_, k) => { const s = r.p[k] && r.p[k][0] == 1; return `<button class="${s ? 'ok' : ''} ${k == i ? 'on' : ''}" ${k == i ? 'aria-current="true"' : ''} aria-label="Problem ${k + 1}${s ? ', solved' : ''}" onclick="cbProb(${k})">${s ? '✓' : k + 1}</button>` }).join('')}</div></div>
   <div class="ptext">${M(q.q)}</div>
   ${done ? '' : `<div class="cb-ans"><input type="text" id="cbans" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer" value="${esc(d ?? x[3] ?? '')}" oninput="cbDraft(this.value)" onkeydown="if(event.key=='Enter')cbCheck()"><button class="btn pri" onclick="cbCheck()">Check</button></div>
   <p class="mono mt2">Give an exact answer. Type fractions as 3/4, roots as 2sqrt(3) and π as pi.</p>`}
   <div role="status">${done || !BK.msg ? '' : BK.msg == 'form' ? '<div class="ban note">That could not be read as a number. Try a form such as 12, -3/4, 2sqrt(3) or 12pi.</div>' : `<div class="ban bad"><b>Not quite.</b> ${x[1] > 1 ? 'Open the solution if you are stuck, or ask the tutor.' : x[2] ? 'Check your work and try again.' : 'Check your work and try again, or open the hint.'}</div>`}
   ${!done ? '' : x[0] == 1 ? `<div class="ban ok"><b>Correct.</b> The answer is ${M('$' + q.t + '$')}.</div>` : `<div class="ban note"><b>The answer is ${M('$' + q.t + '$')}.</b></div>`}</div>
   ${x[2] && !done ? `<div class="ban info"><div class="ov">Hint</div>${M(q.hint)}</div>` : ''}
   ${done ? `<div class="ban note"><div class="ov">Solution</div>${M(q.sol)}</div>` : ''}
   <div class="row mt">${done ? `${left >= 0 ? `<button class="btn pri" onclick="cbProb(${left})">Next problem</button>` : ''}<button class="btn${left >= 0 ? ' gh' : ''}" onclick="cbRetry()">Try this one again</button>` : `${x[2] ? '' : '<button class="btn" onclick="cbHint()">Show a hint</button>'}<button class="btn gh" onclick="cbShow()">Show the solution</button>`}</div>`;
}
function contestHTML(c) {
  const ps = amcFor(c), names = c.amc.map(k => TOP.topics[k].n).join(', ');
  if (!ps.length) return `<div class="ov">Contest problems</div><h2 class="mt2">No AMC 10 problems match this concept</h2><p class="t2">None of the AMC 10 problems in Vertex use it directly, because it belongs to more advanced contests. The practice problems are the place to work on it.</p><p class="mt"><button class="btn pri" onclick="cbPart(2)">Go to practice</button></p>`;
  return `<div class="ov">Contest problems</div><h2 class="mt2">Real AMC 10 problems</h2><p class="t2">${ps.length} problem${ps.length == 1 ? '' : 's'} on related topics (${esc(names)}), easy to hard. They open in the Trainer, and count toward your AMC progress. You can come back here at any point.</p>
   <p class="mt"><button class="btn pri" onclick="cbContest()">Start these problems</button></p>
   <ul class="cb-list" style="margin-left:0;margin-right:0">${ps.map(p => { const s = S.seen[p.id]; return `<li class="row" style="padding:7px 0;border-top:1px solid var(--bd)"><span>${cite(p)}</span>${p.topic == names ? '' : `<span class="t3" style="font-size:14px">${esc(p.topic)}</span>`}<span class="sp"></span>${s == 1 || s == 2 ? `<span class="chip ${s == 1 ? 'o' : 'r'}">${s == 1 ? 'Solved' : 'Missed'}</span>` : ''}<span class="mono">Difficulty ${p.d}</span></li>` }).join('')}</ul>`;
}
function conceptHTML(c) {
  const r = rec(c.id) || own(c.id), s = r.s || 0, D = BK.data, k = D.concepts.indexOf(c), prev = D.concepts[k - 1], next = D.concepts[k + 1], g = D.cats[c.c];
  coach();
  const body = [learnHTML, exampleHTML, practiceHTML, contestHTML][s](c, r);
  const links = (t, ids) => ids.length ? `<div class="mt2"><span class="ov">${t}</span><div class="cb-links">${ids.map(id => link(BK.by[id])).join('')}</div></div>` : '';
  return `<p style="margin-top:0"><a href="#book">← All concepts</a></p>
   <div class="ov">${esc(g.n)}</div><h1>${esc(c.n)}</h1>
   <div class="row mt2"><span class="chip b">${LEVEL[c.lv]}</span>${status(c) == 2 ? '<span class="chip o">Practice finished</span>' : ''}<span class="mono">Follows The Art of Problem Solving, ${esc(c.src)}</span></div>
   <div class="cb-parts" role="group" aria-label="Parts of this lesson">${PARTS.map((n, i) => `<button class="${i == s ? 'on' : ''}" ${i == s ? 'aria-current="true"' : ''} onclick="cbPart(${i})">${n}${i == 2 ? `<b>${solved(c)}/${c.pr.length}</b>` : ''}</button>`).join('')}</div>
   <div class="cb-two"><div><div class="card">${body}${s < 3 ? `<div class="cb-foot" style="border-top:1px solid var(--bd);padding-top:16px;margin-top:22px"><span></span><button class="btn" onclick="cbPart(${s + 1})">Go to ${PARTS[s + 1].toLowerCase()} →</button></div>` : ''}</div>
    <div class="card mt cb-conn">${links('Builds on', c.need)}${links('Leads to', c.next)}
     <div class="cb-foot">${prev ? `<a class="btn sm" href="#book/${prev.id}">← ${esc(prev.n)}</a>` : '<span></span>'}${next ? `<a class="btn sm" href="#book/${next.id}">${esc(next.n)} →</a>` : ''}</div></div></div>
    <div class="card" id="coach">${coachHTML()}</div></div>`;
}
views.book = () => {
  if (!BK.data) { if (!BK.err) loadBook(); return `<div class="ov">Concepts</div><h1>Learn one concept at a time</h1><div class="card mt">${BK.err ? `<p>The lessons could not be loaded (${esc(BK.err)}).</p><button class="btn" onclick="cbReload()">Try again</button>` : '<p class="t2">Loading the lessons…</p>'}</div>` }
  if (BK.id && !BK.by[BK.id]) return `<div class="ov">Concepts</div><h1>That concept was not found</h1><p class="mt"><a class="btn pri" href="#book">See all concepts</a></p>`;
  return BK.id ? conceptHTML(BK.by[BK.id]) : homeHTML();
};
const relist = () => { const e = $('#cblist'); if (e) e.innerHTML = listHTML() };
Object.assign(window, { cbFind: v => { BK.q = v; relist() }, cbCat: v => { BK.cat = v; relist() }, cbPart: part, cbStep: step, cbAgain: again, cbProb: prob, cbCheck: check, cbHint: hint, cbShow: show, cbRetry: retry, cbDraft: draft, cbContest: contest,
  cbReload: () => { BK.err = ''; render() } });
if (/^#book(\/|$)/.test(location.hash)) go();
})();
