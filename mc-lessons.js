// MathCounts "Teach me how to solve this problem" lessons and full solutions: written once per problem, verified, then
// reused by every student. Separate from the AMC lessons (lessons.js): its own problems, answers and storage table.
//
// How a lesson is verified before anyone sees it:
//  1. An AI solves the problem from scratch WITHOUT seeing any answer (with the problem's original image).
//  2. The answer the lesson must reach is fixed:
//     - the official answer, when the key was read cleanly (most problems);
//     - otherwise (a key image that could not be read reliably, or no key at all) only when two independent solutions
//       agree with each other (and with the official answer, if one was read).
//  3. The lesson is written toward that answer; its own final answer must equal it (compared by value).
//  4. A separate AI review checks every solution step and computation against the problem; any error found sends the
//     lesson back to be rewritten once with the reviewer's notes. A lesson that still has errors is not used.
// Saved in Supabase (mc_lessons) when SUPABASE_SECRET_KEY is set, else kept in this server's memory.
const fs = require('fs'), path = require('path');
const A = require('./public/mc-answer.js');
const VERSION = 1;

module.exports = function mcLessons({ askAI, pubDir, sbUrl, sbSecret, modelName }) {
  const problems = new Map(JSON.parse(fs.readFileSync(path.join(pubDir, 'mathcounts', 'problems.json'), 'utf8')).map(p => [p.id, p]));
  const image = id => { try { return fs.readFileSync(path.join(pubDir, 'mathcounts', 'img', id + '.png')) } catch (e) { return null } };
  const mem = new Map(), jobs = new Map();
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const cite = p => `${p.comp == 'Practice' ? '2022-23 Practice Competition' : p.year + ' ' + p.comp} ${p.round} round, problem ${p.number}`;
  const facts = p => `MATHCOUNTS problem (${cite(p)}). Answers are exact values written in a blank (no answer choices); ${p.round == 'Sprint' ? 'no calculator in the Sprint round' : 'calculators are allowed in the Target round'}.
The attached image is the original problem: trust it over the text. Problem text (taken from the booklet${p.ocr ? ' by OCR, so symbols may be garbled' : ''}): ${p.text}${p.unit ? `\nThe answer blank's unit: ${p.unit}` : ''}`;
  const STYLE = 'Write every piece of math in LaTeX: $...$ inline. Write MATHCOUNTS-style exact answers: common fractions, simplest radical form and answers in terms of $\\pi$ when the problem asks for them. Because this is JSON, every backslash must be doubled: write \\\\frac, \\\\sqrt, \\\\pi. Currency as \\\\$5. Keep every string on one line.';

  // Parse the model's JSON. A LaTeX command written with a single backslash would silently become a control character,
  // so a lone backslash before a 2+ letter command or a non-JSON escape is doubled first. With key: the last object
  // that starts with that key (the reply may show its work first).
  function parse(text, key) {
    let t = String(text || '').replace(/```(?:json)?/gi, ''), a = -1;
    if (key) { const re = new RegExp('\\{\\s*"' + key + '"', 'g'); let m; while ((m = re.exec(t))) a = m.index } else a = t.indexOf('{');
    const b = t.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('no JSON object found');
    return JSON.parse(t.slice(a, b + 1).replace(/(?<!\\)\\(?=[a-zA-Z]{2,}|[^"\\/bfnrtu])/g, '\\\\'));
  }
  const str = v => (typeof v == 'string' ? v.trim() : typeof v == 'number' ? String(v) : '');

  // 1. Solve from scratch, never shown an answer.
  async function solve(p) {
    const r = await askAI(`Solve this competition problem carefully. Work it out step by step, check each computation, then give the final answer.
${facts(p)}
Finish with ONE JSON object on its own line: {"answer":"the exact final answer, in the form the problem asks for, with no units"}`, image(p.id));
    return str(parse(r, 'answer').answer);
  }

  function lessonPrompt(p, ans, notes) {
    return `You are an expert MATHCOUNTS coach writing a lesson that teaches a middle-school student how to THINK through one specific competition problem: why each idea works and how to recognize problems like it next time, not just the steps to the answer. Use words a 12-year-old understands.

${facts(p)}
CORRECT ANSWER (verified): ${ans}

Reply with ONE JSON object and nothing else (no code fences). Fields:
{
 "goal": "2-4 sentences restating what is really being asked in plain words, and what makes it tricky.",
 "tools": [{"name": "name of a formula, fact or technique", "fact": "its exact statement in LaTeX", "why": "1-3 sentences on why it is true or why it applies here"}],
 "approach": "How a strong student finds a way in: first observations, what to try, what NOT to do and why. 3-6 sentences.",
 "steps": [{"title": "short step name", "explain": "4-8 sentences teaching this step on THIS problem, saying why each move is valid",
            "check": {"q": "a short question testing this step", "opts": ["", "", "", ""], "ans": 0, "why": "1-2 sentences"}}],
 "bridge": "1-2 sentences said right before the student solves the problem alone. Do not state the final answer.",
 "solution": ["the complete solution as a list of steps, each a sentence or two with the reason for it and every computation shown, ending with the answer"],
 "shortcut": "a faster route or contest shortcut if there is one (the Sprint round has no calculator), else an empty string",
 "traps": ["common mistakes on this problem and how to avoid them (2-4 items)"],
 "recognize": "2-3 sentences: which features of a problem signal that these ideas apply, so the student spots it next time.",
 "answer": "the final answer exactly as it goes in the blank, in the form the problem asks for; it must equal ${ans}"
}
Rules: 2-6 tools covering EVERY formula or fact the solution uses. 3-5 steps; every check has exactly 4 options, "ans" is the 0-based index of the correct option, and checks use different numbers from the real problem. Every number in the solution must come from the problem or from a computation shown before it, and every computation must be correct. ${STYLE}${notes ? '\n\nYOUR PREVIOUS LESSON WAS REJECTED: ' + notes + '\nFix every one of these problems.' : ''}`;
  }
  function shapeIssue(L, ans) {
    const s = v => typeof v == 'string' && v.trim();
    if (!L || typeof L != 'object') return 'the reply was not a JSON object';
    if (!A.same(str(L.answer), ans)) return `its final "answer" (${str(L.answer) || 'missing'}) is not ${ans}`;
    if (!s(L.goal) || !s(L.approach) || !s(L.recognize)) return 'goal, approach and recognize must be non-empty';
    if (!Array.isArray(L.tools) || !L.tools.length || !L.tools.every(t => t && s(t.name) && s(t.fact))) return 'tools must list each formula with name and fact';
    if (!Array.isArray(L.steps) || L.steps.length < 2 || !L.steps.every(st => st && s(st.title) && s(st.explain))) return 'it needs 2-6 steps, each with a title and an explanation';
    if (!Array.isArray(L.solution) || L.solution.length < 2 || !L.solution.every(s)) return 'the solution must be a list of steps';
    return '';
  }
  // 4. An independent review of the full solution.
  async function review(p, ans, L) {
    const r = await askAI(`You are checking a worked solution before it is shown to students. Be strict: a single wrong number, an unjustified step, or a solution that does not fit the problem must be reported.
${facts(p)}
VERIFIED ANSWER: ${ans}

SOLUTION TO CHECK:
${L.solution.map((s, i) => (i + 1) + '. ' + s).join('\n')}
${L.shortcut ? 'SHORTCUT CLAIMED: ' + L.shortcut + '\n' : ''}
Redo every computation yourself. Check that the solution answers the question actually asked (including the form and units), uses only facts given in the problem, and reaches ${ans}. Also check each "check" question below has the correct option marked:
${L.steps.filter(s => s.check).map((s, i) => `Check ${i + 1}: ${s.check.q} Options: ${s.check.opts.map((o, k) => '(' + (k + 1) + ') ' + o).join(' ')} Marked correct: (${+s.check.ans + 1})`).join('\n') || '(none)'}
Finish with ONE JSON object on its own line: {"correct":true or false,"errors":["each error found, saying which step and what is wrong"]}`, image(p.id));
    let j; try { j = parse(r, 'correct') } catch (e) { return { ok: false, errs: ['the review could not be read, so the solution is not treated as checked'] } }
    const errs = (Array.isArray(j.errors) ? j.errors : []).map(str).filter(Boolean);
    return { ok: j.correct === true || String(j.correct).toLowerCase() == 'true', errs };
  }
  function clean(L, p, ans, check) {
    return { v: VERSION, id: p.id, answer: ans, goal: str(L.goal), approach: str(L.approach), bridge: str(L.bridge), shortcut: str(L.shortcut), recognize: str(L.recognize),
      tools: L.tools.slice(0, 8).map(t => ({ name: str(t.name), fact: str(t.fact), why: str(t.why) })),
      steps: L.steps.slice(0, 6).map(st => { const c = st.check, ok = c && str(c.q) && Array.isArray(c.opts) && c.opts.length == 4 && c.opts.every(o => str(o)) && c.ans >= 0 && c.ans <= 3;
        return Object.assign({ title: str(st.title), explain: str(st.explain) }, ok ? { check: { q: str(c.q), opts: c.opts.map(str), ans: +c.ans, why: str(c.why) } } : {}) }),
      solution: L.solution.map(str), traps: (Array.isArray(L.traps) ? L.traps : []).map(str).filter(Boolean),
      check: Object.assign({ steps: 'reviewed', at: new Date().toISOString(), model: modelName() }, check) };
  }

  async function build(p) {
    // 1-2. Settle the answer the lesson must reach.
    const off = Array.isArray(p.ans) && p.ans.length ? p.ans : null;
    const first = await solve(p).catch(() => '');
    let ans, source, independent;
    if (off && p.auto) { ans = off[0]; source = 'official'; independent = A.match(first, off) }
    else {
      const second = await solve(p).catch(() => '');
      const agree = first && second && A.same(first, second);
      if (off && (A.match(first, off) || A.match(second, off))) { ans = off[0]; source = 'official-confirmed'; independent = true }
      else if (agree) { ans = first; source = off ? 'independent-disagrees-with-key' : 'independent'; independent = true }
      else { const e = new Error('This problem\'s answer could not be confirmed (the answer key could not be read and two independent solutions did not agree), so no solution is shown rather than a possibly wrong one.'); e.status = 422; throw e }
      if (source == 'independent-disagrees-with-key') { const e = new Error('Two independent solutions agree with each other but not with the answer key as it was read, so no solution is shown rather than a possibly wrong one. Compare with the official answer image.'); e.status = 422; throw e }
    }
    // 3-4. Write, check the shape and the answer, review every step; rewrite once with the reviewer's notes.
    let notes = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      const reply = await askAI(lessonPrompt(p, ans, notes), image(p.id)); // an AI failure ends the attempt with its own error
      let L; try { L = parse(reply) } catch (e) { notes = 'it was not valid JSON (' + e.message + ').'; continue }
      const bad = shapeIssue(L, ans); if (bad) { notes = bad + '.'; continue }
      L = clean(L, p, ans, {});
      const rv = await review(p, ans, L);
      if (rv.ok && !rv.errs.length) return clean(L, p, ans, { answer: source, independent: !!independent });
      notes = 'a reviewer found these errors: ' + (rv.errs.join(' | ') || 'the solution is not correct') ;
    }
    console.warn('MathCounts lesson for', p.id, 'not verified:', notes);
    const e = new Error('A solution that passed every check could not be written for this problem just now, so none is shown rather than a possibly wrong one. Try again later.'); e.status = 422; throw e;
  }

  const headers = () => { const h = { apikey: sbSecret, 'Content-Type': 'application/json' }; if (sbSecret.startsWith('eyJ')) h.Authorization = 'Bearer ' + sbSecret; return h };
  async function loadSaved(id) {
    if (!sbSecret || !sbUrl) return null;
    const r = await fetch(`${sbUrl}/rest/v1/mc_lessons?problem_id=eq.${encodeURIComponent(id)}&select=lesson`, { headers: headers() });
    if (!r.ok) { console.warn('MathCounts lessons: load failed', r.status, (await r.text()).slice(0, 200)); return null }
    const rows = await r.json(); return rows[0] ? rows[0].lesson : null;
  }
  async function save(id, L) {
    if (!sbSecret || !sbUrl) return;
    const r = await fetch(`${sbUrl}/rest/v1/mc_lessons?on_conflict=problem_id`, { method: 'POST', headers: { ...headers(), Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ problem_id: id, lesson: L, answer: L.answer, version: VERSION, model: L.check.model }) });
    if (!r.ok) console.warn('MathCounts lessons: save failed', r.status, (await r.text()).slice(0, 200));
  }
  const fresh = (L, p) => L && L.v === VERSION && Array.isArray(L.solution) && (!p.auto || A.match(L.answer, p.ans));

  /* Returns {status:'ready', lesson} or {status:'working'} (still being written and checked: ask again), or throws.
     A request waits up to `wait` ms, so quick cases return at once and the host's 100 s request limit is never reached.
     isNew is told whether this request starts the work (so only those count against the rate limit). */
  async function get(id, wait, isNew) {
    const p = problems.get(id);
    if (!p) { const e = new Error('Unknown problem'); e.status = 404; throw e }
    if (fresh(mem.get(id), p)) return { status: 'ready', lesson: mem.get(id) };
    let job = jobs.get(id);
    if (!job) {
      if (isNew && !isNew()) { const e = new Error('Too many requests'); e.status = 429; throw e }
      job = { done: false };
      job.promise = (async () => {
        const saved = await loadSaved(id).catch(() => null);
        if (fresh(saved, p)) return saved;
        const L = await build(p); await save(id, L).catch(e => console.warn('MathCounts lessons: save failed', e.message)); return L;
      })().then(L => { mem.set(id, L); job.done = true }, e => { job.err = e; job.done = true; console.error('MathCounts lesson failed:', id, e.message) });
      jobs.set(id, job);
    }
    await Promise.race([job.promise, sleep(wait)]);
    if (mem.has(id) && fresh(mem.get(id), p)) { jobs.delete(id); return { status: 'ready', lesson: mem.get(id) } }
    if (job.done && job.err) { jobs.delete(id); throw job.err }
    return { status: 'working' };
  }

  if (!sbSecret) console.warn('MathCounts lessons: SUPABASE_SECRET_KEY is not set, so checked lessons are kept in memory only (lost on restart).');
  return { get, _test: { parse, shapeIssue, build } };
};
