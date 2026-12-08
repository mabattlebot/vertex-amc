/* MathCounts trainer: a separate section of Vertex for MATHCOUNTS State, National and practice competitions.
   Loaded after index.html's app script and cloud.js, so it uses the app's shared pieces (math rendering M, the AI
   connection AI, the tutor panel CO/coachHTML/ask, timers, styles) but keeps everything of its own apart:
   - problems:  mathcounts/problems.json, images mathcounts/img/<id>.png, official answers mathcounts/ans/<id>.png
                (built from the MATHCOUNTS booklets and answer keys; ids look like 2024SS07 = 2024 State Sprint #7,
                N = National, P = 2022-23 Practice Competition, T = Target round)
   - progress:  MCS, saved in this browser per account ('vertex-mc1:<user id>') and in the mc_progress table.
   Nothing here reads or writes the AMC problems, answer keys, progress (S) or lessons.
   The section needs a signed-in account. */
(function () {
const MCKEY = uid => 'vertex-mc1:' + uid;
let MCDB = null, MCBY = {}, MCCAT = {}, MCLOAD = null, MCUID = null;
const mcBlank = () => ({ v: 1, rec: {}, seen: {}, ad: 2, adAt: 0, hist: [], live: null, resetAt: 0 });
let MCS = mcBlank();
// UI state. q = the trainer's problem; L = an open lesson.
const MC = { tab: 'overview', f: { comp: '', y: '', r: '', t: '', d: 'adaptive' }, q: null, lib: { comp: '', y: '', r: '', t: '', d: '', s: '', n: 12 },
  rv: 'missed', L: null, sync: '', help: {} };

/* ---------- styles for this section ---------- */
const css = document.createElement('style');
css.textContent = `.mc-img{display:block;max-width:100%;height:auto;background:#fff;border-radius:10px;padding:8px;margin-top:12px}
.mc-ak{display:block;max-width:min(100%,420px);height:auto;background:#fff;border-radius:8px;padding:6px;margin-top:8px}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .mc-img,:root:not([data-theme="light"]) .mc-ak{filter:invert(.9) hue-rotate(180deg);background:#fff}}
:root[data-theme="dark"] .mc-img,:root[data-theme="dark"] .mc-ak{filter:invert(.9) hue-rotate(180deg)}
.mc-ans{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:16px}.mc-ans input{max-width:240px;font-size:17px}.mc-ans .u{color:var(--t2);font-weight:500}
.mc-hint{background:var(--wns);color:var(--wnt);border-radius:12px;padding:10px 14px;margin-top:10px}
.mc-tabs{margin-top:14px}.mc-list .card{margin-top:10px}.mc-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.mc-hist{width:100%;border-collapse:collapse;font-size:14px}.mc-hist td,.mc-hist th{padding:6px 8px;border-bottom:1px solid var(--bd);text-align:left}
.mc-weeks{display:flex;gap:6px;align-items:flex-end;height:90px;margin-top:10px}.mc-weeks div{flex:1;background:var(--br);border-radius:6px 6px 0 0;min-height:3px;position:relative}
.mc-weeks div span{position:absolute;bottom:-20px;left:0;right:0;text-align:center;font:11px var(--mono);color:var(--t3)}
.mc-help{border-left:3px solid var(--br);padding:8px 12px;margin-top:8px;background:var(--brs);border-radius:0 10px 10px 0}
.side a.mc-nav{margin-top:6px}
@media (max-width:600px){.mc-ans input{max-width:none;flex:1 1 140px}}`;
document.head.appendChild(css);

/* ---------- small helpers ---------- */
const now = () => Date.now();
const mcYear = p => p.comp == 'Practice' ? '2022–23' : String(p.year);
const mcComp = p => p.comp == 'Practice' ? 'Practice Competition' : p.comp;
const mcCite = p => `${mcYear(p)} ${mcComp(p)} · ${p.round} #${p.number}`;
const unitLabel = u => String(u || '').replace(/^\$$/, '').replace(/([a-z])2$/i, '$1²').replace(/([a-z])3$/i, '$1³');
const mcImg = p => `<img class="mc-img" src="mathcounts/img/${p.id}.png" width="${p.w}" height="${p.h}" loading="lazy" alt="${esc(mcCite(p))}: ${esc(p.text.slice(0, 300))}">`;
const mcAK = p => p.ak ? `<img class="mc-ak" src="mathcounts/ans/${p.id}.png" alt="Official answer key entry for ${esc(mcCite(p))}">` : '';
const hasKey = p => !!(p.ans || p.ak);
const mcAI = (input, id) => AI(input, id ? { mc: id } : undefined);
const mcStr = v => typeof v == 'string' ? v.trim() : '';

/* ---------- answers: MATHCOUNTS answers are exact values typed by the student ----------
   Checked by mc-answer.js, which the server uses too, so students, lessons and the AI's own solutions are all compared
   with the official answer the same way (12, 3/4, 2 1/2, 39π, 2√13, \frac{1}{25}, times, ordered pairs, words). */
const { num: mcNum, prep: mcPrep, same: mcSame, match: mcMatch } = window.MCAnswer;
// MATHCOUNTS wants simplest form: a decimal for a "common fraction" answer is the right value but would not be accepted.
function formNote(p, given) {
  const g = mcPrep(given), off = (p.ans || [])[0] || '';
  if (/common fraction/i.test(p.text) && /\./.test(g)) return 'Right value. On the real test write it as a common fraction: ' + off + '.';
  if (/radical form/i.test(p.text) && !/√/.test(g)) return 'Right value. On the real test write it in simplest radical form: ' + off + '.';
  if (/terms of π|terms of pi/i.test(p.text) && !/π/.test(g)) return 'Right value. On the real test write it in terms of π: ' + off + '.';
  return '';
}

/* ---------- progress ---------- */
function mcLoadLocal(uid) { try { const r = localStorage.getItem(MCKEY(uid)); return r ? Object.assign(mcBlank(), JSON.parse(r)) : mcBlank() } catch (e) { return mcBlank() } }
function mcFix(s) { s = Object.assign(mcBlank(), s && typeof s == 'object' ? s : {}); for (const k of ['rec', 'seen']) if (!s[k] || typeof s[k] != 'object' || Array.isArray(s[k])) s[k] = {};
  if (!Array.isArray(s.hist)) s.hist = []; if (!(s.ad >= 1 && s.ad <= 5)) s.ad = 2; return s }
// Two copies (this browser's and the account's): each problem keeps its first answer, history is combined, newer position wins.
function mcMerge(a, b) {
  a = mcFix(JSON.parse(JSON.stringify(a || {}))); b = mcFix(JSON.parse(JSON.stringify(b || {})));
  for (const [id, r] of Object.entries(b.rec)) { const x = a.rec[id]; if (Array.isArray(r) && (!Array.isArray(x) || (+r[3] || 0) < (+x[3] || 0))) a.rec[id] = r }
  const rk = v => v === 1 ? 3 : v === 2 ? 2 : v === 3 ? 1 : 0; for (const [id, v] of Object.entries(b.seen)) if (rk(v) > rk(a.seen[id])) a.seen[id] = v;
  const seen = new Set(a.hist.map(h => h.id + '@' + h.t)); for (const h of b.hist) if (h && !seen.has(h.id + '@' + h.t)) a.hist.push(h);
  a.hist.sort((x, y) => x.t - y.t); if (a.hist.length > 600) a.hist = a.hist.slice(-600);
  if ((+b.adAt || 0) > (+a.adAt || 0)) { a.ad = b.ad; a.adAt = b.adAt }
  if (((b.live && +b.live.at) || 0) > ((a.live && +a.live.at) || 0)) a.live = b.live;
  // A reset on any device wins over older answers from every copy.
  a.resetAt = Math.max(+a.resetAt || 0, +b.resetAt || 0);
  if (a.resetAt) {
    for (const [id, r] of Object.entries(a.rec)) if (!Array.isArray(r) || (+r[3] || 0) < a.resetAt) delete a.rec[id];
    a.hist = a.hist.filter(h => h && (+h.t || 0) >= a.resetAt);
    const after = new Set(a.hist.map(h => h.id)); for (const id of Object.keys(a.seen)) if (!after.has(id)) delete a.seen[id];
    if ((+a.adAt || 0) < a.resetAt) { a.ad = 2; a.adAt = a.resetAt }
  }
  return a;
}
/* ---------- syncing with the account (table mc_progress, one row per user) ----------
   Rules that keep work from being lost:
   - Every change is written to this browser first, and marked "not yet in the account" (a flag that survives reloads).
   - A sync reads the account's copy, merges it in (answers and history are only ever added), and, if this browser has
     anything the account lacks, writes the merged copy back ONLY IF nobody else wrote in between (the row's updated_at
     must still be the one just read). If another tab or device did write, it reads again and merges again, so two places
     saving at once can never erase each other's answers.
   - A failed load or save is retried (after 5 s, then 10, 20, 40, 60 s ...), and again when the connection comes back or
     the page is shown again, until it succeeds. An expired sign-in is refreshed and the request repeated.
   - Until the account's copy has been read, the page says so: progress that has not loaded is never shown as "no progress".
   - When the page is hidden or closed with unsaved work, one last conditional write is sent; if it cannot be sent, the
     work stays in this browser and is merged in on the next visit. */
const UNSYNCED = uid => 'vertex-mc1-unsynced:' + uid;
const SYNC = { loaded: false, state: 'idle', err: '', dirty: false, gen: 0, ver: null, tries: 0, retry: null, timer: null, token: null, busy: null, at: 0 };
function mcLocalSave() {
  if (!MCUID) return;
  try { localStorage.setItem(MCKEY(MCUID), JSON.stringify(MCS)); MC.noLocal = false } catch (e) { MC.noLocal = true }
}
function mcSave() {
  if (!MCUID) return; MCS.live = mcLive(); mcLocalSave();
  SYNC.dirty = true; SYNC.gen++; try { localStorage.setItem(UNSYNCED(MCUID), String(now())) } catch (e) {}
  clearTimeout(SYNC.timer); SYNC.timer = setTimeout(mcSync, 1500);
}
const authFailed = e => e && (e.code == 'PGRST301' || e.code == 'PGRST303' || /jwt|expired|401|unauthor/i.test((e.code || '') + ' ' + (e.message || '')));
// Run one query; if the sign-in has expired, refresh it once and run the query again.
async function q(fn) {
  let r = await fn();
  if (r.error && authFailed(r.error)) { try { await window.vertexSupabase.auth.refreshSession() } catch (e) {} r = await fn() }
  return r;
}
// Does this copy hold answers the account's copy lacks? (Covers work saved before the "unsynced" flag existed.)
const hasMore = (mine, theirs) => { theirs = mcFix(theirs); return Object.keys(mine.rec).some(id => !theirs.rec[id]) || mine.hist.length > theirs.hist.length || (+mine.resetAt || 0) > (+theirs.resetAt || 0) };
async function syncOnce() {
  const sb = window.vertexSupabase, uid = MCUID; if (!sb || !uid) return;
  for (let round = 0; round < 5; round++) {
    const gen = SYNC.gen;
    const rd = await q(() => sb.from('mc_progress').select('state, updated_at').eq('user_id', uid).maybeSingle());
    if (rd.error) throw rd.error;
    if (MCUID !== uid) return;
    const theirs = rd.data && rd.data.state;
    if (theirs) { const before = JSON.stringify(MCS); MCS = mcMerge(MCS, theirs); if (JSON.stringify(MCS) !== before) SYNC.changed = true }
    SYNC.loaded = true; SYNC.ver = rd.data ? rd.data.updated_at : null; mcLocalSave();
    if (!SYNC.dirty && theirs && !hasMore(MCS, theirs)) return; // the account already has everything
    const body = { state: MCS, updated_at: new Date().toISOString() };
    const wr = rd.data
      ? await q(() => sb.from('mc_progress').update(body).eq('user_id', uid).eq('updated_at', rd.data.updated_at).select('updated_at'))
      : await q(() => sb.from('mc_progress').insert(Object.assign({ user_id: uid }, body)).select('updated_at'));
    if (wr.error) { if (wr.error.code == '23505') continue; throw wr.error } // another device created the row first: read again
    if (!wr.data || !wr.data.length) continue;                               // another device wrote in between: read again, merge again
    SYNC.ver = wr.data[0].updated_at;
    if (SYNC.gen === gen) { SYNC.dirty = false; try { localStorage.removeItem(UNSYNCED(uid)) } catch (e) {} }
    else continue;                                                           // more answers came in meanwhile: save those too
    return;
  }
  throw new Error('your progress kept changing on another device while saving');
}
// One sync at a time; a request made while one runs is folded into a follow-up run.
function mcSync() {
  if (!MCUID || !window.vertexSupabase) return Promise.resolve();
  if (SYNC.busy) { SYNC.again = true; return SYNC.busy }
  clearTimeout(SYNC.timer); clearTimeout(SYNC.retry);
  const uid = MCUID; SYNC.state = SYNC.loaded ? 'saving' : 'loading'; SYNC.changed = false;
  SYNC.busy = syncOnce().then(() => {
    SYNC.state = 'ok'; SYNC.err = ''; SYNC.tries = 0; SYNC.at = now();
    if (window.vertexToken) vertexToken().then(t => { SYNC.token = t }).catch(() => {});
  }, e => {
    SYNC.state = 'error'; SYNC.tries++;
    const m = (e && e.message) || String(e);
    SYNC.err = /mc_progress/.test(m) && /exist|schema|relation/.test(m) ? 'the database is missing the mc_progress table (run supabase/schema.sql)' : authFailed(e) ? 'your sign-in needs to be refreshed' : /fetch|network|load failed/i.test(m) ? 'no connection to the server' : m;
    console.warn('MathCounts sync failed (will retry):', e);
    const wait = [5, 10, 20, 40, 60][Math.min(SYNC.tries - 1, 4)] * 1000;
    SYNC.retry = setTimeout(mcSync, wait); SYNC.retryAt = now() + wait;
  }).then(() => {
    const again = SYNC.again; SYNC.busy = null; SYNC.again = false;
    if (MCUID !== uid) return;
    if (SYNC.changed || SYNC.state == 'error' || !MC.synced) { MC.synced = true; mcRestore(); }
    mcRerender();
    if (again || (SYNC.dirty && SYNC.state == 'ok')) mcSync();
  });
  mcRerender();
  return SYNC.busy;
}
// What the student sees about saving: shown at the top of the section whenever something is not right yet.
function syncBanner() {
  if (!MCUID || (SYNC.loaded && SYNC.state != 'error')) return '';
  if (SYNC.state != 'error') return `<div class="ban note mt2"><span class="mono">Loading your saved progress…</span></div>`;
  const secs = Math.max(1, Math.round((SYNC.retryAt - now()) / 1000));
  return `<div class="ban bad mt2"><b>${SYNC.loaded ? 'Your latest answers are not in your account yet.' : 'Your saved progress has not loaded yet.'}</b>
    <p>The server could not be reached (${esc(SYNC.err)}). ${SYNC.loaded ? '' : 'What you see may be missing earlier work; nothing has been lost. '}${MC.noLocal ? '<b>This browser is not letting the site save on this device</b> (this can happen inside an embedded page), so keep this tab open until it reconnects. ' : 'Your answers are kept on this device and will be added to your account automatically. '}Trying again in about ${secs} s.</p>
    <button class="btn sm" onclick="mcSyncNow()">Try again now</button></div>`;
}
const syncLine = () => SYNC.state == 'error' ? 'Not saved to your account yet: retrying.' : SYNC.state == 'loading' ? 'Loading your saved progress…' : SYNC.state == 'saving' ? 'Saving…' : SYNC.dirty ? 'Saving…' : SYNC.at ? 'Saved to your account' : '';
function mcSyncNow() { SYNC.tries = 0; mcSync() }
// Called by cloud.js whenever the signed-in user is known or changes.
window.onMcAuth = function () {
  const uid = window.vertexUser ? window.vertexUser.id : null;
  if (uid !== MCUID) {
    if (MCUID && SYNC.dirty) finalSave(); // leaving an account with unsaved work: try once more (it also stays on this device)
    MCUID = uid; MC.q = null; MC.L = null; MC.touched = false; MC.restored = null; MC.synced = false;
    Object.assign(SYNC, { loaded: false, state: 'idle', err: '', dirty: false, ver: null, tries: 0, at: 0 }); clearTimeout(SYNC.retry); clearTimeout(SYNC.timer);
    MCS = uid ? mcFix(mcLoadLocal(uid)) : mcBlank();
    if (uid) { try { SYNC.dirty = !!localStorage.getItem(UNSYNCED(uid)) } catch (e) {} }
    // Resume where the student left off (this browser's copy, then the account's), unless they have already started clicking.
    if (uid) mcData().then(() => { mcRestore(); mcSync() });
  } else if (uid && SYNC.state == 'error') mcSync(); // signed in again or the sign-in was refreshed: retry now
  mcRerender();
};
// Coming back to the page or reconnecting: sync (at most every 20 s unless something is waiting). Never changes the tab or problem.
const kick = force => { if (MCUID && (force || SYNC.dirty || SYNC.state == 'error' || now() - SYNC.at > 20000)) mcSync() };
addEventListener('focus', () => kick(false));
addEventListener('online', () => kick(true));
document.addEventListener('visibilitychange', () => { if (document.visibilityState == 'visible') kick(false); else if (SYNC.dirty) finalSave() });
// Any click or key press in the section means the student has taken over: the saved position is not applied after that.
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, e => { if (route == 'mathcounts' && e.target.closest && e.target.closest('#main')) MC.touched = true }, true));
// Last chance when the page goes away: save on this device, and send one conditional write that the browser completes
// even after the page has closed. If someone else wrote meanwhile it changes nothing, and the work is merged next visit.
function finalSave() {
  if (!MCUID) return; MCS.live = mcLive(); mcLocalSave();
  const C = window.VERTEX_SUPABASE || {}; if (!SYNC.dirty || !SYNC.ver || !SYNC.token || !C.url) return;
  const body = JSON.stringify({ state: MCS, updated_at: new Date().toISOString() }); if (body.length > 60000) return; // over the browser's limit for this kind of request
  try { fetch(`${C.url}/rest/v1/mc_progress?user_id=eq.${encodeURIComponent(MCUID)}&updated_at=eq.${encodeURIComponent(SYNC.ver)}`, { method: 'PATCH', keepalive: true,
    headers: { apikey: C.key, Authorization: 'Bearer ' + SYNC.token, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body }).catch(() => {}) } catch (e) {}
}
addEventListener('pagehide', finalSave);
function mcRerender() { if (route != 'mathcounts') return; const ae = document.activeElement; if (ae && /TEXTAREA|INPUT/.test(ae.tagName) && ae.id != 'askq') return; render() }

function mcStats() {
  const t = {}, cx = {}, rd = { Sprint: { n: 0, c: 0 }, Target: { n: 0, c: 0 } }; let n = 0, c = 0, f = 0, tm = 0, tn = 0;
  for (const [id, r] of Object.entries(MCS.rec)) { if (!Array.isArray(r)) continue; n++; c += r[0] ? 1 : 0; if (+r[1] > 0) { tm += +r[1]; tn++ } f += r[2] ? 1 : 0;
    const p = MCBY[id]; if (p) { const x = t[p.cat] || (t[p.cat] = { n: 0, c: 0 }); x.n++; if (r[0]) x.c++; const y = cx[p.topic] || (cx[p.topic] = { n: 0, c: 0 }); y.n++; if (r[0]) y.c++; rd[p.round].n++; if (r[0]) rd[p.round].c++ } }
  return { n, c, f, tm, tn, topics: t, cx, rounds: rd };
}
/* Target times: Sprint is 30 problems in 40 minutes, Target is 2 problems per 6 minutes. Fast correct answers tighten them. */
const MCBASE = { Sprint: { 1: 50, 2: 65, 3: 80, 4: 100, 5: 130 }, Target: { 1: 150, 2: 150, 3: 180, 4: 220, 5: 260 } };
const mcTarget = p => Math.round(MCBASE[p.round][p.d] * Math.max(.6, 1 - .02 * mcStats().f) / 5) * 5;
const mcCounted = id => !!MCS.rec[id];
function mcRecord(p, ok, el, given, how) {
  const first = !mcCounted(p.id), fast = ok && el > 0 && el <= mcTarget(p); // practice-set answers are untimed (el 0)
  if (first) { MCS.rec[p.id] = [ok ? 1 : 0, Math.round(el), fast ? 1 : 0, now(), String(given).slice(0, 60)]; MCS.ad = Math.max(1, Math.min(5, MCS.ad + (fast ? 1 : ok ? 0 : -1))); MCS.adAt = now() }
  MCS.seen[p.id] = ok ? 1 : 2;
  MCS.hist.push({ id: p.id, ok: ok ? 1 : 0, s: Math.round(el), t: now(), g: String(given).slice(0, 60), h: how || '', r: first ? 0 : 1 });
  if (MCS.hist.length > 600) MCS.hist = MCS.hist.slice(-600);
  mcSave(); return { fast: first && fast, counted: first };
}

/* ---------- data ---------- */
function mcData() {
  return MCLOAD || (MCLOAD = fetch('mathcounts/problems.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
    .then(d => { const co = { National: 0, State: 1, Practice: 2 };
      d.sort((a, b) => b.year - a.year || co[a.comp] - co[b.comp] || a.round.localeCompare(b.round) || a.number - b.number); // newest first
      MCDB = d; MCBY = {}; d.forEach(p => MCBY[p.id] = p); MCCAT = {}; TOP.topics.forEach(t => MCCAT[t.n] = t.c); mcRerender() })
    .catch(e => { MCLOAD = null; MC.dataErr = e.message || String(e); mcRerender() }));
}
const mcUniq = k => [...new Set(MCDB.map(p => p[k]))].sort();

/* ---------- live position (restored after a refresh or on another device) ---------- */
function mcLive() {
  const q = MC.q; return { at: now(), tab: MC.tab, f: MC.f,
    q: q ? { id: q.p.id, val: q.val || '', phase: q.phase, t: Math.round(clkEl(q.clk)), ok: q.ok, given: q.given, self: q.self, hi: q.hi || 0, retry: !!q.retry, paused: !!q.paused, note: q.note || '' } : null };
}
function mcRestore() {
  const L = MCS.live; if (!L || !MCDB || MC.touched || MC.restored === L.at) return; MC.restored = L.at;
  if (['overview', 'trainer', 'review', 'library'].includes(L.tab)) MC.tab = L.tab;
  if (L.f && typeof L.f == 'object') { MC.f = Object.assign(MC.f, L.f); MC.f.t = mcTopicKey(MC.f.t) }
  const o = L.q, p = o && MCBY[o.id];
  if (p) { MC.q = { p, val: o.val || '', phase: o.phase == 'done' ? 'done' : 'solve', clk: { acc: +o.t || 0, run: null }, tt: mcTarget(p), ok: o.ok, given: o.given, self: o.self, hi: o.hi || 0, retry: o.retry, paused: o.paused, note: o.note || '' };
    if (MC.q.phase == 'done') MC.q.el = +o.t || 0 }
}

// The precise concepts with the lowest accuracy (at least 2 tries, under 70%)
function mcWeak(s) {
  const w = Object.entries(s.cx || {}).filter(([k, t]) => t.n >= 2 && t.c / t.n < .7).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n || b[1].n - a[1].n).slice(0, 5);
  return w.length ? '<h3 class="mt">Concepts to work on</h3>' + w.map(([k, t]) => `<div class="row mt2"><span>${esc(k)}</span><span class="sp"></span><span class="mono">${Math.round(100 * t.c / t.n)}% of ${t.n}</span><button class="btn sm" onclick="mcPracticeTopic(${esc(JSON.stringify(k))})">Practice</button></div>`).join('') : '';
}
// Start the trainer on one concept
function mcPracticeTopic(t) { MC.f.t = t; MC.L = null; MC.tab = 'trainer'; mcPick(); render(); scrollTo(0, 0) }

/* ---------- picking problems ---------- */
// Same categories and concepts as the AMC topic table (TOP in index.html)
const MC_CATS = TOP.cats;
const mcTopicOk = (t, p) => !t || (t.startsWith('cat:') ? p.cat == t.slice(4) : (p.tags || []).includes(t));
// Topic filters saved before precise topics used broad names; map them to the matching category
const MC_OLD_TOPICS = { 'Number Theory': 'cat:Number Theory', Geometry: 'cat:Geometry', Algebra: 'cat:Algebra', 'Statistics & Data': 'cat:Probability & Statistics', 'Rates, Ratios & Percents': 'cat:Arithmetic', 'Arithmetic & Number Sense': 'cat:Arithmetic', 'Counting & Probability': '' };
const mcTopicKey = t => t in MC_OLD_TOPICS ? MC_OLD_TOPICS[t] : (t || '');
const mcFilter = (f, p) => (!f.comp || p.comp == f.comp) && (!f.y || String(p.year) == String(f.y)) && (!f.r || p.round == f.r) && mcTopicOk(f.t, p);
function mcPick(p, retry) {
  if (!p) {
    const f = MC.f, want = f.d == 'adaptive' ? MCS.ad : +f.d;
    let P = MCDB.filter(x => mcFilter(f, x) && (f.d == 'adaptive' || x.d == +f.d) && hasKey(x));
    if (!P.length) { MC.empty = true; MC.q = null; return }
    const cur = MC.q && MC.q.p;
    const rank = x => (MCS.seen[x.id] == 1 ? 10 : 0) + (MCS.rec[x.id] ? 4 : 0) + (x.auto ? 0 : .6) + Math.abs(x.d - want) + Math.random() * .9;
    p = P.filter(x => x !== cur).sort((a, b) => rank(a) - rank(b))[0] || P[0];
  }
  MC.empty = false;
  MC.q = { p, val: '', phase: 'solve', clk: clkNew(), tt: mcTarget(p), hi: 0, retry: !!retry || mcCounted(p.id) };
  mcCoach(true); mcSave();
}
// The only way the section's tab changes: the student picks it. The choice is saved so a refresh comes back to it.
function mcTab(k) { if (MC.tab == k && !MC.L) return; MC.L = null; MC.tab = k; MC.touched = true; if (k == 'trainer' && !MC.q) mcPick(); mcSave(); render(); scrollTo(0, 0) }
function mcStart(id, retry) { MC.L = null; MC.tab = 'trainer'; mcPick(MCBY[id], retry); if (route == 'mathcounts') { render(); scrollTo(0, 0) } else location.hash = 'mathcounts' }

/* ---------- AI helpers for MATHCOUNTS ---------- */
const mcFacts = p => `MATHCOUNTS problem (${mcCite(p)}). Answers are exact values written in a blank (no answer choices); ${p.round == 'Sprint' ? 'no calculator in the Sprint round' : 'calculators are allowed in the Target round'}.
Problem text (taken from the competition booklet${p.ocr ? ' by OCR, so some symbols may be garbled' : ''}; when an image of the original is attached, trust the image): ${p.text}${p.unit ? `\nThe answer blank's unit: ${p.unit}` : ''}`;
const mcOff = p => p.ans ? `Official answer: ${p.ans.join(' or ')}${p.unit && p.unit != '$' ? ' ' + p.unit : ''}` : 'No official answer is on file: work it out carefully yourself.';
const MCSTYLE = STYLE + ' Write MATHCOUNTS-style exact answers: common fractions, simplest radical form and answers in terms of $\\pi$ when the problem asks for them.';
function mcSys() {
  return `You are Vertex's math tutor for middle-school students preparing for MATHCOUNTS (Sprint and Target rounds, free-response answers). Teach, do not just hand out answers: explain the idea in plain words a 12-year-old can follow, show one short worked step or example, then ask ONE quick question to check understanding and wait. If the student is wrong, name the specific misconception and correct it. Keep each reply under 130 words. ${MCSTYLE}\n${CO.ctx}\n${CO.hintsOnly ? 'The student has NOT answered yet: give hints and guiding questions only. Never state the final answer.' : ''}`;
}
// Gives the tutor panel the item on screen. force: a new problem, so start a new conversation.
function mcCoach(force) {
  const key = mcCoachKey();
  if (!force && CO.mode && /^mc/.test(CO.mode) && CO.mcKey === key) { mcCoachCtx(); return }
  setCoach('mc'); CO.mcKey = key;
}
function mcCoachKey() { const L = MC.L, q = MC.q; if (L) { const it = L.prac && L.prac.items && L.prac.items[L.prac.i]; return 'L:' + L.p.id + (it ? ':' + L.prac.kind + L.prac.i : '') } return q ? 'Q:' + q.p.id + ':' + (q.retry ? 'r' : '') : '' }
window.mcCoachCtx = function () {
  CO.sys = mcSys; const L = MC.L, q = MC.q;
  if (L && L.phase == 'practice' && L.prac && L.prac.items && L.prac.items[L.prac.i]) {
    const pr = L.prac, it = pr.items[pr.i], done = pr.ph == 'feedback';
    CO.mc = it.ai ? L.p.id : it.p.id;
    CO.ctx = `The student just learned how to solve this problem: ${mcFacts(L.p)}\n${mcOff(L.p)}\n${mcMethod(L.p)}\nNow they are practising the SAME method on ${it.ai ? 'a new variation (the attached image is the ORIGINAL problem, not this one)' : 'a past MATHCOUNTS problem solved the same way (the attached image is this problem)'}:\n${it.ai ? 'Problem: ' + it.text : mcFacts(it.p)}\n` +
      (done ? `${it.ai ? 'Answer: ' + it.answer + (it.solution.length ? '\nSolution: ' + it.solution.join(' ') : '') : mcOff(it.p)}\nThe student answered: ${pr.val}.` : '');
    CO.hintsOnly = !done;
    CO.quick = done ? ['Explain the solution step by step', 'Why is my answer wrong?', 'How is this the same as the lesson problem?'] : ['Give me a hint', 'How is this the same as the lesson problem?', 'Check my first step'];
  } else if (L) {
    CO.mc = L.p.id; CO.hintsOnly = false;
    CO.ctx = `Teaching this specific problem: ${mcFacts(L.p)}\n${L.L && L.L.check ? 'Verified answer: ' + L.L.answer : mcOff(L.p)}${L.L ? '\nVerified solution (follow it; do not contradict it): ' + L.L.solution.join(' ') : ''}`;
    CO.quick = ['Explain that step again differently', 'Why does this method work?', 'Show me a simpler example of this idea'];
  } else if (q) {
    CO.mc = q.p.id; const rev = q.phase == 'done'; CO.hintsOnly = !rev;
    const V = mcCachedLesson(q.p.id);
    CO.ctx = mcFacts(q.p) + (rev ? `\n${V ? 'Verified answer: ' + V.answer : mcOff(q.p)}${V ? '\nVerified solution (follow it; do not contradict it): ' + V.solution.join(' ') : ''}\nThe student answered: ${q.given || '(nothing)'}${q.ok != null ? ', which was ' + (q.ok ? 'correct' : 'wrong') : ''}.` : '');
    CO.quick = rev ? ['Explain the solution step by step', 'Why is my answer wrong?', 'Teach me the idea behind this'] : ['Give me a hint', 'What kind of problem is this?', 'Check my first step'];
  } else { CO.mc = null; CO.hintsOnly = false; CO.ctx = 'The student is practising for MATHCOUNTS.'; CO.quick = ['How should I pace myself in the Sprint round?', 'What topics come up most in MATHCOUNTS?'] }
};

/* ---------- hints: three steps, from a nudge to the method (never the answer) ---------- */
const hintKey = id => 'vertex-mc-hints1:' + id;
async function mcHint() {
  const q = MC.q; if (!q || q.phase != 'solve' || q.hbusy) return;
  if (q.hints && q.hi < q.hints.length) { q.hi++; mcSave(); return render() }
  if (!AI) return;
  const c = lsGet(hintKey(q.p.id)); if (c && Array.isArray(c) && c.length) { q.hints = c; q.hi = 1; mcSave(); return render() }
  q.hbusy = true; q.herr = ''; render();
  try {
    const V = mcCachedLesson(q.p.id);
    const r = await mcAI(`You are a MATHCOUNTS coach. Write three hints for this problem, each more helpful than the one before, for a student who is stuck. Never give the final answer or the last computation.
${mcFacts(q.p)}
${V ? 'Verified answer: ' + V.answer + '\nVerified solution (base every hint on it, so the hints lead the right way):\n' + V.solution.map((x, i) => (i + 1) + '. ' + x).join('\n') : mcOff(q.p)}
Hint 1: a gentle nudge: what to notice or what the question is really asking.
Hint 2: the key idea, formula or strategy to use.
Hint 3: the first steps of the method applied to this problem, stopping well before the answer.
Reply with ONE JSON object and nothing else: {"hints":["...","...","..."]}
${MCSTYLE} Because this is JSON, double every backslash.`, q.p.id);
    const j = aiJSON(r.text, 'hints'), off = (V ? [V.answer] : []).concat(q.p.ans || []).filter(a => mcPrep(a).replace(/[^0-9a-zπ√]/g, '').length >= 2 && !(' ' + mcPrep(q.p.text) + ' ').includes(' ' + mcPrep(a) + ' ')); // numbers given in the problem itself are fine
    // a hint that states the answer is no hint: drop it (and every hint after it)
    const gives = t => off.some(a => { const x = mcPrep(a); return x && (mcPrep(t).split(/[\s=,;:!?]+/).map(w => w.replace(/^[(]+|[.)]+$/g, '')).some(w => w && mcSame(w, a)) || mcPrep(t).includes('= ' + x)) });
    const h = []; for (const t of (Array.isArray(j.hints) ? j.hints : []).map(mcStr).filter(Boolean).slice(0, 3)) { if (gives(t)) break; h.push(t) }
    if (!h.length) throw new Error('no hints');
    q.hints = h; q.hi = 1; lsSet(hintKey(q.p.id), h);
  } catch (e) { q.herr = e && e.code ? aiErr(e) : 'Hints could not be written just now. Try again, or ask the tutor.' }
  q.hbusy = false; if (MC.q === q) { mcSave(); render() }
}
const hintsHTML = q => (q.hints || []).slice(0, q.hi || 0).map((h, i) => `<div class="mc-hint"><b>Hint ${i + 1} of ${q.hints.length}:</b> ${M(h)}</div>`).join('');
function hintBtn(q) {
  if (!AI) return aiNeedsSignIn() ? '' : '';
  const more = !q.hints || q.hi < q.hints.length;
  return more ? `<button class="btn" onclick="mcHint()" ${q.hbusy ? 'disabled' : ''}>${q.hbusy ? 'Writing a hint…' : q.hi ? 'Another hint' : '💡 Hint'}</button>` : '';
}

/* ---------- trainer ---------- */
function mcSubmit() {
  const q = MC.q; if (!q || q.phase != 'solve' || q.paused) return;
  const inp = $('#mcans'); const v = String(inp ? inp.value : q.val || '').trim(); if (!v) { if (inp) inp.focus(); return }
  clkSet(q.clk, false); q.el = clkEl(q.clk); q.given = v; q.phase = 'done'; q.val = v;
  const p = q.p;
  if (p.auto && p.ans) { q.ok = mcMatch(v, p.ans); q.note = q.ok ? formNote(p, v) : ''; const r = mcRecord(p, q.ok, q.el, v, q.hi ? 'hint' + q.hi : ''); q.fast = r.fast; q.rep = !r.counted }
  if (window.vertexTrack) vertexTrack({ attempt: 1, solved: q.ok ? 1 : 0 }); // usage analytics (analytics.js); a self-checked answer reports "solved" in mcSelf
  else q.self = 'ask'; // the key could not be read reliably: the student compares with the official answer
  mcCoach(); mcCoachCtx(); render();
}
function mcSelf(ok) { const q = MC.q; if (!q || q.self != 'ask') return; q.self = 'done'; q.ok = ok; if (ok) if (window.vertexTrack) vertexTrack({ solved: 1 }); const r = mcRecord(q.p, ok, q.el, q.given, 'self'); q.fast = r.fast; q.rep = !r.counted; mcCoachCtx(); render() }
// The automatic check compares values; if the student's answer really matches the printed key, they can say so.
function mcOverride() { const q = MC.q; if (!q || q.ok !== false || q.over) return; q.over = true; q.ok = true; if (window.vertexTrack) vertexTrack({ solved: 1 }); q.note = 'Marked correct by you after comparing with the official answer.';
  if (!q.rep) { const r = MCS.rec[q.p.id]; if (r) { r[0] = 1 } MCS.seen[q.p.id] = 1; const h = MCS.hist[MCS.hist.length - 1]; if (h && h.id == q.p.id) { h.ok = 1; h.h = 'override' } mcSave() } render() }
/* "Show the full solution": the verified lesson's worked solution, shortcut and traps, shown under the result. */
const SOL = {};
function mcSolution(id) {
  const p = MCBY[id]; if (!p) return; const s = SOL[id] = SOL[id] && SOL[id].L ? SOL[id] : { open: true };
  s.open = true; if (s.L || s.busy) return render();
  const c = mcCachedLesson(id); if (c) { s.L = c; return render() }
  if (!AI) { s.err = aiNeedsSignIn() ? 'signin' : 'The AI tutor is not connected here, so a solution cannot be written.'; return render() }
  s.busy = true; s.err = ''; render();
  mcLesson(p, n => { s.wait = n; render() }).then(L => { s.L = L }, e => { s.err = e && e.code ? aiErr(e) : (e && e.message) || String(e) }).then(() => { s.busy = false; mcCoachCtx(); render() });
}
function solutionHTML(p) {
  const s = SOL[p.id];
  if (!s || !s.open) return `<button class="btn" onclick="mcSolution('${p.id}')">📝 Show the full solution</button>`;
  if (s.busy) return `<div class="ban note mt2"><div class="dots-pulse"><i></i></div><p class="mono mt2">${s.wait ? 'Writing the solution and checking every step against the official answer. The first time a problem is opened this takes up to a couple of minutes; after that it opens at once for everyone.' : 'Loading the solution…'}</p></div>`;
  if (s.err) return `<div class="ban bad mt2">${s.err == 'signin' ? aiGate(true) : `<b>${esc(s.err)}</b>`}<p class="mt2"><button class="btn sm" onclick="SOL_['${p.id}']={};mcSolution('${p.id}')">Try again</button></p></div>`;
  const X = s.L;
  return `<div class="ban note mt2"><div class="row"><div class="ov">Full solution</div><span class="sp"></span>${verifiedBadge(X)}</div><ol class="pl-sol">${X.solution.map(x => `<li>${M(x)}</li>`).join('')}</ol>
    ${X.shortcut ? `<p class="mt2"><b>Faster route:</b> ${M(X.shortcut)}</p>` : ''}${X.traps.length ? `<p class="mt2"><b>Watch out for:</b></p><ul>${X.traps.map(x => `<li>${M(x)}</li>`).join('')}</ul>` : ''}
    <p class="mt2 t2" style="font-size:14px">Stuck on a step? Ask the tutor, or open the lesson for a step-by-step walkthrough.</p></div>`;
}
function resultHTML(q) {
  const p = q.p, off = p.ans ? p.ans.join(' or ') : '';
  const time = `<div class="mono">Your time ${mmss(q.el)} · target ${mmss(q.tt)}${q.rep ? ' · answered before, so not counted again' : q.fast ? ' · fast and correct, so your targets just tightened' : ''}</div>`;
  if (q.self == 'ask') return `<div class="ban note"><b>Your answer: ${esc(q.given)}</b>${p.ak ? '<p>Compare it with the official answer:</p>' + mcAK(p) : `<p>${off ? 'Official answer: <b>' + M(off) + '</b>' : 'There is no official answer on file for this problem.'}</p>`}
    <div class="row mt2"><button class="btn pri" onclick="mcSelf(true)">I got it right</button><button class="btn" onclick="mcSelf(false)">I got it wrong</button></div></div>${SOL[p.id] && SOL[p.id].open ? solutionHTML(p) : `<p class="mt2">${solutionHTML(p)}</p>`}`;
  return `<div class="ban ${q.ok ? 'ok' : 'bad'}"><b>${q.ok ? 'Correct.' : 'Not quite.'}</b> You wrote <b>${esc(q.given)}</b>${q.ok ? '' : `; the answer is <b>${M(off)}</b>`}${p.unit && p.unit != '$' ? ' ' + esc(unitLabel(p.unit)) : ''}.${q.note ? `<p class="mt2">${esc(q.note)}</p>` : ''}${time}
    ${p.ak ? `<details class="sw mt2"${q.ok ? '' : ' open'}><summary>Official answer key</summary>${mcAK(p)}</details>` : ''}
    ${q.ok === false && !q.over && p.ak ? `<p class="mt2 t2" style="font-size:14px">Does your answer match the official key exactly? <button class="btn sm gh" onclick="mcOverride()">Mark mine correct</button></p>` : ''}</div>`;
}
function answerRow(id, val, onEnter, disabled, unit) {
  const u = String(unit || '');
  return `<div class="mc-ans">${u == '$' ? '<span class="u">$</span>' : ''}<input type="text" id="${id}" value="${esc(val || '')}" ${disabled ? 'disabled' : ''} autocomplete="off" spellcheck="false" placeholder="Your answer" aria-label="Your answer"
    onkeydown="if(event.key=='Enter'){event.preventDefault();${onEnter}}" oninput="${id == 'mcans' ? 'if(MC_.q)MC_.q.val=this.value' : ''}">${u && u != '$' ? `<span class="u">${esc(unitLabel(u))}</span>` : ''}</div>
    <p class="t3 mt2" style="font-size:13px">Type an exact value: 12, 3/4, 2 1/2, 4.35, 39π (or 39pi), 2√13 (or 2sqrt13).</p>`;
}
const sel = (path, label, opts, fn) => { const [o, k] = path.split('.'); const cur = String(MC[o][k] ?? '');
  return `<select aria-label="${label}" style="width:auto" onchange="MC_.${o}.${k}=this.value;${fn}">${opts.map(([v, n]) => `<option value="${v}" ${cur == String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select>` };
function mcTopicSel(o, fn) {
  const cur = String(MC[o].t || ''), opt = (v, n) => `<option value="${esc(v)}" ${cur == v ? 'selected' : ''}>${esc(n)}</option>`;
  return `<select aria-label="Topic" style="width:auto;max-width:280px" onchange="MC_.${o}.t=this.value;${fn}">${opt('', 'All topics')}${MC_CATS.map(c => `<optgroup label="${esc(c)}">${opt('cat:' + c, 'All of ' + c)}${[...new Set(MCDB.flatMap(p => (p.tags || []).filter(t => MCCAT[t] == c)))].sort().map(t => opt(t, t)).join('')}</optgroup>`).join('')}</select>`;
}
function filtersHTML(o, fn, adaptive) {
  return `<div class="row mt">${sel(o + '.comp', 'Competition', [['', 'All competitions'], ['State', 'State'], ['National', 'National'], ['Practice', 'Practice']], fn)}
  ${sel(o + '.y', 'Year', [['', 'All years'], ...mcUniq('year').reverse().map(v => [v, v == 2023 ? '2023 (and 2022–23 practice)' : v])], fn)}
  ${sel(o + '.r', 'Round', [['', 'Sprint and Target'], ['Sprint', 'Sprint'], ['Target', 'Target']], fn)}
  ${mcTopicSel(o, fn)}
  ${sel(o + '.d', 'Difficulty', adaptive ? [['adaptive', 'Adaptive difficulty'], ...[1, 2, 3, 4, 5].map(v => [v, 'Difficulty ' + v])] : [['', 'Any difficulty'], ...[1, 2, 3, 4, 5].map(v => [v, 'Difficulty ' + v])], fn)}</div>`;
}
function trainerHTML() {
  const q = MC.q;
  let h = `<p class="t2">Real MATHCOUNTS problems, ${MCDB.length} of them from State and National competitions. Adaptive difficulty follows your results. Target times: Sprint about 40 minutes for 30 problems, Target about 3 minutes each.</p>
   <div class="row">${filtersHTML('f', 'mcPick();render()', true).replace(/^<div class="row mt">|<\/div>$/g, '')}<span class="sp"></span>${q ? (q.phase == 'solve' ? tmLive(q) : tmDone(q.el, q.tt)) : ''}</div>`;
  if (!q) return h + `<div class="card mt"><p>${MC.empty ? 'No problems match these filters.' : 'Pick filters to begin.'}</p></div>`;
  const p = q.p, done = q.phase == 'done';
  let card = `<div class="cite"><b>${esc(mcCite(p))}</b><span class="chip">${esc(p.topic)}</span><span class="chip w">Difficulty ${p.d} of 5</span>${q.retry ? '<span class="chip">Review: not counted again</span>' : ''}${p.round == 'Target' ? '<span class="chip b">Calculator allowed</span>' : ''}</div>${mcImg(p)}`;
  card += answerRow('mcans', q.val, 'mcSubmit()', done, p.unit);
  if (!done) card += `${hintsHTML(q)}${q.herr ? `<p class="mono mt2">${esc(q.herr)}</p>` : ''}<div class="row mt"><button class="btn pri" onclick="mcSubmit()">Submit answer</button>${hintBtn(q)}<button class="btn gh" onclick="mcPick();render()">Skip</button></div>${!AI && aiNeedsSignIn() ? aiGate(true) : ''}`;
  else card += resultHTML(q) + (q.self == 'ask' ? '' : `<div class="row mt2">${SOL[p.id] && SOL[p.id].open ? '' : solutionHTML(p)}<button class="btn" onclick="mcOpenLesson('${p.id}')">📖 Teach me how to solve this problem</button></div>${SOL[p.id] && SOL[p.id].open ? solutionHTML(p) : ''}
    <p class="mt"><button class="btn pri" onclick="mcPick();render();scrollTo(0,0)">Next problem</button></p>`);
  return h + pz(!done && q.paused, `<div class="g g2 mt"><div class="card">${card}</div><div class="card" id="coach">${coachHTML()}</div></div>`);
}

/* ---------- overview, review, library ---------- */
function weeksHTML() {
  const wk = 7 * 864e5, end = now(), bars = [];
  for (let i = 7; i >= 0; i--) { const a = end - (i + 1) * wk, b = end - i * wk, hs = MCS.hist.filter(h => h.t > a && h.t <= b && !h.r); bars.push({ n: hs.length, c: hs.filter(h => h.ok).length, lab: i ? i + 'w' : 'now' }) }
  if (!bars.some(b => b.n)) return '<p class="t3">Answer a few problems to see your weekly accuracy.</p>';
  return `<div class="mc-weeks" role="img" aria-label="Accuracy for each of the last 8 weeks">${bars.map(b => `<div style="height:${b.n ? Math.max(4, Math.round(100 * b.c / b.n)) : 2}%;${b.n ? '' : 'background:var(--sub)'}" title="${b.n ? Math.round(100 * b.c / b.n) + '% of ' + b.n : 'no problems'}"><span>${b.lab}</span></div>`).join('')}</div><p class="t3 mt" style="font-size:13px">Accuracy each week (first attempts), oldest on the left.</p>`;
}
function overviewHTML() {
  const s = mcStats(), acc = s.n ? Math.round(100 * s.c / s.n) : 0, recent = MCS.hist.slice(-12).reverse();
  const bar = (k, t) => `<div class="mt2"><div class="row"><span>${esc(k)}</span><span class="sp"></span><span class="mono">${Math.round(100 * t.c / t.n)}% of ${t.n}</span></div><div class="bar ${t.c / t.n >= .7 ? 'ok' : ''}"><i style="width:${100 * t.c / t.n}%"></i></div></div>`;
  return `<div class="g g4 mt"><div class="card"><div class="ov">Problems solved</div><div class="big">${s.n}</div></div><div class="card"><div class="ov">Accuracy</div><div class="big">${acc}%</div></div><div class="card"><div class="ov">Average time</div><div class="big">${s.tn ? mmss(s.tm / s.tn) : '–'}</div></div><div class="card"><div class="ov">Fast and correct</div><div class="big">${s.f}</div></div></div>
  <div class="g g2 mt"><div class="card"><h2>Keep training</h2><p class="t2">Your adaptive level is <b>${MCS.ad} of 5</b>. It goes up after fast correct answers and down after misses.</p>
   <div class="row mt"><button class="btn pri" onclick="mcTab('trainer')">${MC.q ? 'Continue training' : 'Start training'}</button>${Object.values(MCS.rec).some(r => !r[0]) ? `<button class="btn" onclick="mcTab('review')">Review my mistakes</button>` : ''}</div>
   <h3 class="mt">Weekly accuracy</h3>${weeksHTML()}
   <h3 class="mt">Recent answers</h3>${recent.length ? `<table class="mc-hist"><tr><th>Problem</th><th>Result</th><th>Time</th><th></th></tr>${recent.map(h => { const p = MCBY[h.id]; return p ? `<tr><td>${esc(mcCite(p))}</td><td>${h.ok ? '<span class="chip o">Right</span>' : '<span class="chip r">Missed</span>'}${h.r ? ' <span class="t3">review</span>' : ''}</td><td class="mono">${mmss(h.s)}</td><td><button class="btn sm gh" onclick="mcStart('${p.id}',true)">Revisit</button></td></tr>` : '' }).join('')}</table>` : '<p class="t3">Nothing yet.</p>'}</div>
  <div class="card"><h3>Target times</h3><p class="t2" style="font-size:14px">They shrink 2% each time you answer correctly under target.</p>${[['Sprint, easy', 'Sprint', 1], ['Sprint, hard', 'Sprint', 5], ['Target, hard', 'Target', 5]].map(([n, r, d]) => `<div class="row mt2"><span style="width:110px">${n}</span><span class="sp"></span><span class="mono">${mmss(mcTarget({ round: r, d }))}</span></div>`).join('')}
   <h3 class="mt">Accuracy by round</h3>${['Sprint', 'Target'].map(r => s.rounds[r].n ? bar(r, s.rounds[r]) : `<p class="t3 mt2">${r}: no problems yet</p>`).join('')}
   <h3 class="mt">Accuracy by topic</h3>${Object.keys(s.topics).length ? Object.entries(s.topics).sort((a, b) => (MC_CATS.indexOf(a[0]) + 99) % 99 - (MC_CATS.indexOf(b[0]) + 99) % 99).map(([k, t]) => bar(k, t)).join('') + mcWeak(s) : '<p class="t3">Solve a few problems to see strengths and weak spots.</p>'}
   <p class="mono mt">${esc(syncLine())}</p></div></div>
  <p class="mt"><button class="btn gh" onclick="mcReset(this)">Reset MathCounts progress</button></p>`;
}
function mcReset(b) { if (!b.dataset.s) { b.dataset.s = 1; b.textContent = 'Click again to reset MathCounts progress (AMC progress is not touched)'; return }
  MCS = Object.assign(mcBlank(), { resetAt: now(), adAt: now() }); MC.q = null; MC.L = null; mcSave(); render() }
function reviewHTML() {
  const all = Object.entries(MCS.rec).filter(([id]) => MCBY[id]).sort((a, b) => b[1][3] - a[1][3]);
  const list = MC.rv == 'missed' ? all.filter(([id, r]) => !r[0] && MCS.seen[id] != 1) : MC.rv == 'fixed' ? all.filter(([id, r]) => !r[0] && MCS.seen[id] == 1) : all;
  return `<p class="t2">Every problem keeps your first answer for your stats. Try a missed problem again: if you get it, it moves to "Fixed".</p>
   <div class="tabs mt">${[['missed', 'Still missed'], ['fixed', 'Fixed on review'], ['all', 'Everything answered']].map(([k, n]) => `<button class="${MC.rv == k ? 'on' : ''}" onclick="MC_.rv='${k}';render()">${n}</button>`).join('')}</div>
   <div class="mc-list">${list.length ? list.slice(0, 40).map(([id, r]) => { const p = MCBY[id]; return `<div class="card"><div class="cite"><b>${esc(mcCite(p))}</b><span class="chip">${esc(p.topic)}</span><span class="chip ${r[0] ? 'o' : 'r'}">${r[0] ? 'Right first time' : 'Missed'}</span>${MCS.seen[id] == 1 && !r[0] ? '<span class="chip o">Fixed</span>' : ''}<span class="sp"></span><span class="mono">You wrote ${esc(r[4] || '?')} · ${mmss(r[1])}</span></div>${mcImg(p)}
     <div class="row mt2"><button class="btn pri" onclick="mcStart('${id}',true)">Try again</button><button class="btn" onclick="mcOpenLesson('${id}')">📖 Teach me</button>${SOL[id] && SOL[id].open ? '' : solutionHTML(p)}</div>${SOL[id] && SOL[id].open ? solutionHTML(p) : ''}</div>` }).join('') : `<div class="card"><p class="t3">${MC.rv == 'missed' ? 'No missed problems right now. 🎉' : 'Nothing here yet.'}</p></div>`}</div>`;
}
function libraryHTML() {
  const f = MC.lib, s = f.s.toLowerCase(), r = MCDB.filter(p => mcFilter(f, p) && (!f.d || p.d == +f.d) && (!s || (p.text + ' ' + p.topic + ' ' + mcCite(p)).toLowerCase().includes(s)));
  return `<p class="t2">All ${MCDB.length} problems: ${MCDB.filter(p => p.comp == 'State').length} State, ${MCDB.filter(p => p.comp == 'National').length} National and ${MCDB.filter(p => p.comp == 'Practice').length} from the 2022–23 practice competition. ${MCDB.filter(hasKey).length} have the official answer.</p>
   ${filtersHTML('lib', 'MC_.lib.n=12;mcLibUp()', false).replace('</div>', `<input type="text" placeholder="Search problem text…" style="max-width:240px" value="${esc(f.s)}" oninput="MC_.lib.s=this.value;MC_.lib.n=12;mcLibUp()" aria-label="Search problems"></div>`)}
   <div id="mclib">${libRows(r)}</div>`;
}
function libRows(r) {
  if (!r) { const f = MC.lib, s = f.s.toLowerCase(); r = MCDB.filter(p => mcFilter(f, p) && (!f.d || p.d == +f.d) && (!s || (p.text + ' ' + p.topic + ' ' + mcCite(p)).toLowerCase().includes(s))) }
  return `<p class="mono mt">${r.length} of ${MCDB.length} problems</p><div class="mc-list">` + r.slice(0, MC.lib.n).map(p => `<div class="card"><div class="cite"><b>${esc(mcCite(p))}</b><span class="chip">${esc(p.topic)}</span><span class="chip w">Difficulty ${p.d}</span>${hasKey(p) ? '' : '<span class="chip">No answer key</span>'}${MCS.seen[p.id] == 1 || MCS.seen[p.id] == 2 ? `<span class="chip ${MCS.seen[p.id] == 1 ? 'o' : 'r'}">${MCS.seen[p.id] == 1 ? 'Solved' : 'Missed'}</span>` : ''}<span class="sp"></span><button class="btn sm" onclick="mcStart('${p.id}')">Practice this</button></div>${mcImg(p)}</div>`).join('') + '</div>' +
    (r.length > MC.lib.n ? `<p class="mt"><button class="btn" onclick="MC_.lib.n+=12;mcLibUp()">Show more</button></p>` : '');
}
function mcLibUp() { const e = $('#mclib'); if (e) e.innerHTML = libRows() }

/* ---------- lessons: "Teach me how to solve this problem" ---------- */
const lessonKey = id => 'vertex-mc-lesson2:' + id; // v2: lessons verified on the server (older unverified copies are not used)
function lessonPrompt(p, extra) {
  const off = p.ans ? p.ans.join(' or ') : '';
  return `You are an expert MATHCOUNTS coach writing a lesson that teaches a middle-school student how to THINK through one specific competition problem: why each idea works and how to recognize problems like it next time, not just the steps to the answer. Use words a 12-year-old understands.

${mcFacts(p)}
${off ? 'OFFICIAL ANSWER: ' + off : 'No official answer is on file: solve it very carefully yourself.'}

Reply with ONE JSON object and nothing else (no code fences). Fields:
{
 "goal": "2-4 sentences restating what is really being asked in plain words, and what makes it tricky.",
 "tools": [{"name": "name of a formula, fact or technique", "fact": "its exact statement in LaTeX", "why": "1-3 sentences on why it is true or why it applies here"}],
 "approach": "How a strong student finds a way in: first observations, what to try, what NOT to do and why. 3-6 sentences.",
 "steps": [{"title": "short step name", "explain": "4-8 sentences teaching this step on THIS problem, saying why each move is valid",
            "check": {"q": "a short question testing this step", "opts": ["", "", "", ""], "ans": 0, "why": "1-2 sentences"}}],
 "bridge": "1-2 sentences said right before the student solves the problem alone. Do not state the final answer.",
 "solution": ["the complete solution as a list of steps, each a sentence or two with the reason for it, ending with the answer"],
 "shortcut": "a faster route or contest shortcut if there is one (Sprint round has no calculator), else an empty string",
 "traps": ["common mistakes on this problem and how to avoid them (2-4 items)"],
 "recognize": "2-3 sentences: which features of a problem signal that these ideas apply, so the student spots it next time.",
 "answer": "the final answer exactly as it goes in the blank, in the form the problem asks for${off ? ' (it must equal ' + off + ')' : ''}"
}
Rules: 2-6 tools covering EVERY formula or fact the solution uses. 3-5 steps; every check has exactly 4 options, "ans" is the 0-based index of the correct option, and checks use different numbers from the real problem. The solution must be complete and correct. Write all math in LaTeX ($...$ inline). Because this is JSON, every backslash must be doubled: write \\\\frac, \\\\sqrt, \\\\pi. Currency as \\\\$5. Keep every string on one line.${extra ? '\n\nYOUR PREVIOUS REPLY WAS REJECTED: ' + extra + ' Fix it.' : ''}`;
}
function lessonCheck(L, p) {
  const s = v => typeof v == 'string' && v.trim();
  if (!L || typeof L != 'object') return 'not an object';
  if (p.ans && !mcMatch(String(L.answer || '').replace(/\$/g, ''), p.ans)) return `"answer" must equal the official answer ${p.ans[0]}`;
  if (!s(L.goal) || !s(L.approach) || !s(L.recognize)) return 'goal, approach and recognize must be non-empty';
  if (!Array.isArray(L.tools) || !L.tools.length || !L.tools.every(t => t && s(t.name) && s(t.fact))) return 'tools must list each formula with name and fact';
  if (!Array.isArray(L.steps) || L.steps.length < 2 || !L.steps.every(st => st && s(st.title) && s(st.explain))) return 'need 2-6 steps with title and explain';
  if (!Array.isArray(L.solution) || L.solution.length < 2 || !L.solution.every(s)) return 'solution must be a list of steps';
  return '';
}
function lessonClean(L) {
  return { v: 1, goal: mcStr(L.goal), approach: mcStr(L.approach), bridge: mcStr(L.bridge), shortcut: mcStr(L.shortcut), recognize: mcStr(L.recognize), answer: mcStr(String(L.answer || '')),
    tools: L.tools.slice(0, 8).map(t => ({ name: mcStr(t.name), fact: mcStr(t.fact), why: mcStr(t.why) })),
    steps: L.steps.slice(0, 6).map(st => { const c = st.check, ok = c && mcStr(c.q) && Array.isArray(c.opts) && c.opts.length == 4 && c.opts.every(o => String(o).trim()) && c.ans >= 0 && c.ans <= 3;
      return Object.assign({ title: mcStr(st.title), explain: mcStr(st.explain) }, ok ? { check: { q: mcStr(c.q), opts: c.opts.map(o => String(o).trim()), ans: +c.ans, why: mcStr(c.why) } } : {}) }),
    solution: L.solution.map(mcStr), traps: (Array.isArray(L.traps) ? L.traps : []).map(mcStr).filter(Boolean) };
}
/* The lesson for a problem, with its full solution. On the site it comes from the server, which writes it once, verifies it
   (answer settled against the official key or two independent solutions, every step reviewed) and shares it with every
   student; while that runs the server answers {status:'working'} and the app asks again. */
const mcCachedLesson = id => { const c = lsGet(lessonKey(id)); return c && c.v == 1 && c.check && Array.isArray(c.solution) ? c : null };
async function mcLesson(p, onWait) {
  const c = mcCachedLesson(p.id); if (c) return c;
  if (AISRV && AISRV.ai) {
    if (aiNeedsSignIn()) throw { code: 'signin' };
    for (let k = 0; k < 16; k++) {
      const t = window.vertexToken ? await vertexToken() : null; if (!t && AISRV.auth) throw { code: 'signin' };
      let r; try { r = await fetch(API + '/api/mc-lesson', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}), body: JSON.stringify({ id: p.id }) }) }
      catch (e) { throw { code: 'error', message: 'network: the connection to the AI server dropped' } }
      const j = await r.json().catch(() => null) || {};
      if (r.status == 401) throw { code: 'signin' };
      if (r.status == 429) throw { code: 'rate_limited' };
      if (r.status == 422) throw new Error(j.error);
      if (!r.ok) throw { code: 'error', status: r.status, message: j.error || (r.status >= 502 ? 'the AI server timed out or is restarting (HTTP ' + r.status + ')' : 'HTTP ' + r.status) };
      if (j.status == 'ready' && j.lesson) { lsSet(lessonKey(p.id), j.lesson); return j.lesson }
      if (onWait) onWait(k + 1);
      await new Promise(res => setTimeout(res, 2000));
    }
    throw new Error('Writing and checking this solution is taking unusually long. Try again in a minute.');
  }
  // Elsewhere (inside claude.ai) the viewer's own AI writes it here, checked against the official answer.
  let why = '';
  for (let k = 0; k < 2; k++) {
    let L; try { L = aiJSON((await mcAI(lessonPrompt(p, why), p.id)).text) } catch (e) { if (e && e.code) throw e; why = 'it was not valid JSON.'; continue }
    why = lessonCheck(L, p); if (!why) return Object.assign(lessonClean(L), { local: true });
  }
  throw new Error('The AI did not write a usable lesson (' + why + '). Try again.');
}
function mcOpenLesson(id) {
  const p = MCBY[id]; if (!p) return;
  const L = MC.L = { p, phase: 'loading', si: 0, sel: null, checked: false, tries: 0, gaveUp: false, val: '' };
  mcCoach(true); render(); scrollTo(0, 0);
  if (!AI) { L.phase = 'concept'; L.err = aiNeedsSignIn() ? 'signin' : 'The AI tutor is not connected here, so a lesson cannot be written. You can still try the problem below.'; return render() }
  mcLesson(p, n => { if (MC.L === L) { L.wait = n; render() } }).then(x => { if (MC.L !== L) return; L.L = x; L.phase = 'concept'; render() },
    e => { if (MC.L !== L) return; L.phase = 'concept'; L.err = e && e.code ? aiErr(e) : (e && e.message) || String(e); render() });
}
function mcCloseLesson() { MC.L = null; mcCoach(true); render(); scrollTo(0, 0) }
function mcLStart() { const L = MC.L; L.phase = L.L && L.L.steps.length ? 'steps' : 'solve'; L.si = 0; L.sel = null; L.checked = false; L.tries = 0; L.gaveUp = false; render(); scrollTo(0, 0) }
function mcLPick(i) { const L = MC.L; if (L.checked) return; L.sel = i; render() }
function mcLCheck() { const L = MC.L; if (L.sel == null) return; L.checked = true; render() }
function mcLRetry() { const L = MC.L; L.tries++; L.sel = null; L.checked = false; render() }
function mcLReveal() { MC.L.gaveUp = true; render() }
function mcLNext() { const L = MC.L; L.si++; L.sel = null; L.checked = false; L.tries = 0; L.gaveUp = false; if (L.si >= L.L.steps.length) L.phase = 'solve'; render(); scrollTo(0, 0) }
function mcLSubmit() {
  const L = MC.L, v = String(($('#mclans') || {}).value || '').trim(); if (!v) return; L.val = v;
  const p = L.p, X = L.L; L.ok = p.auto && p.ans ? mcMatch(v, p.ans) : X && X.check ? mcSame(v, X.answer) : null; if (window.vertexTrack) vertexTrack({ attempt: 1, solved: L.ok ? 1 : 0 }); L.phase = 'result'; render(); scrollTo(0, 0);
}
/* "Help me understand": a second, simpler explanation of one part of the lesson, written when the student asks. */
const HELP = {};
async function mcHelp(key) {
  const L = MC.L, what = HELP[key]; if (!L || !AI || !what || MC.help[key] && MC.help[key].busy) return;
  const h = MC.help[key] = { busy: true }; render();
  try { const r = await mcAI(`A middle-school student studying this MATHCOUNTS problem is confused by one part of the lesson.
${mcFacts(L.p)}
${mcOff(L.p)}
The part they do not understand: """${what}"""
Explain that part again in a different, simpler way: plain words first, then a tiny concrete example with small numbers, then how it applies to this problem. Under 150 words. ${MCSTYLE}`, L.p.id); h.text = r.text }
  catch (e) { h.text = aiErr(e) }
  h.busy = false; if (MC.L === L) render();
}
const helpBtn = (key, what) => { if (!AI) return ''; HELP[key] = what; return `${MC.help[key] && MC.help[key].text ? `<div class="mc-help">${M(MC.help[key].text)}</div>` : ''}<p class="mt2"><button class="btn sm gh" data-k="${esc(key)}" onclick="mcHelp(this.dataset.k)" ${MC.help[key] && MC.help[key].busy ? 'disabled' : ''}>${MC.help[key] && MC.help[key].busy ? 'Explaining…' : MC.help[key] && MC.help[key].text ? 'Explain it another way' : '🤔 Help me understand this'}</button></p>` };
// What was checked before this lesson was shown.
function verifiedBadge(X) {
  const c = X && X.check;
  if (!c) return '<span class="chip w">Written here by your AI and checked against the official answer only</span>';
  const ans = c.answer == 'official' ? 'matches the official answer' : c.answer == 'official-confirmed' ? 'matches the official answer, confirmed by an independent solution' : 'two independent solutions agree (no readable answer key)';
  return `<span class="chip o" title="Before it was shown: the final answer ${ans}; ${c.independent ? 'an AI that never saw the answer solved it the same way; ' : ''}a separate review redid every step and computation.">✓ Verified solution: ${ans}; every step reviewed</span>`;
}
function lessonEnd(L) {
  return `<h2 class="mt">The full solution, and why it works</h2><ol class="pl-sol">${L.solution.map(x => `<li>${M(x)}</li>`).join('')}</ol>${helpBtn('sol:' + MC.L.p.id, L.solution.join(' '))}
   ${L.shortcut ? `<div class="ban info mt2"><div class="ov">Faster route</div><p class="ptext mt2">${M(L.shortcut)}</p></div>` : ''}
   ${L.traps.length ? `<div class="ban bad mt2"><div class="ov">Common traps</div><ul>${L.traps.map(x => `<li>${M(x)}</li>`).join('')}</ul></div>` : ''}
   <div class="ban ok mt2"><div class="ov">Recognize it next time</div><p class="ptext mt2">${M(L.recognize)}</p></div>`;
}
function lessonHTML() {
  const L = MC.L, p = L.p, X = L.L;
  let left = '';
  const back = `<button class="btn gh" onclick="mcCloseLesson()">Back</button>`;
  if (L.phase == 'loading') left = `<div class="tutor-thinking"><div class="dots-pulse"><i></i></div><p class="mono mt2">${L.wait ? 'Writing the lesson, then checking it: the answer is confirmed against the official key, an independent solution, and a review of every step. The first time a problem is opened this takes up to a couple of minutes; after that it opens at once for everyone.' : 'Loading the lesson for this problem…'}</p></div>`;
  else if (L.phase == 'concept') {
    const prob = `<div class="ban note mt2"><div class="ov">The problem</div>${mcImg(p)}</div>`;
    if (L.err) left = `<div class="pl-stage"><h2>${L.err == 'signin' ? 'Sign in for the lesson' : 'No lesson right now'}</h2>${L.err == 'signin' ? aiGate() : `<p class="t2">${esc(L.err)}</p><button class="btn" onclick="mcOpenLesson('${p.id}')">Try again</button>`}</div>${prob}<div class="row mt"><button class="btn pri" onclick="mcLStart()">Try the problem</button>${back}</div>`;
    else left = `<div class="pl-stage">${verifiedBadge(X)}<h2 class="mt2">What the problem is really asking</h2><div class="ptext mt2">${M(X.goal)}</div>${helpBtn('goal:' + p.id, X.goal)}</div>${prob}
      <h2 class="mt">Your toolkit</h2><p class="t2">Everything this problem uses, and why each one works.</p>
      <div class="pl-tools">${X.tools.map(t => `<div class="pl-tool"><b>${MX(t.name)}</b><div class="ptext">${MX(t.fact)}</div>${t.why ? `<p class="t2">${M(t.why)}</p>` : ''}</div>`).join('')}</div>
      <h2 class="mt">How to find a way in</h2><div class="ptext mt2">${M(X.approach)}</div>
      <p class="t2 mt2">Next: ${X.steps.length} steps. Each one teaches a piece of the solution${X.steps.some(s => s.check) ? ', with a quick check' : ''}. Then you solve the problem yourself.</p>
      <div class="row mt"><button class="btn pri" onclick="mcLStart()">Start the lesson</button>${back}</div>`;
  } else if (L.phase == 'steps') {
    const st = X.steps[L.si], n = X.steps.length, c = st.check, last = L.si >= n - 1, next = `<button class="btn pri" onclick="mcLNext()">${last ? 'Continue to the problem' : 'Continue to step ' + (L.si + 2)}</button>`;
    left = `<div class="pl-progress">${X.steps.map((_, i) => `<div class="pl-dot ${i < L.si ? 'done' : i == L.si ? 'active' : ''}"></div>`).join('')}</div><span class="chip b">Step ${L.si + 1} of ${n}</span><h2 class="mt2">${M(st.title)}</h2><div class="ptext mt2">${M(st.explain)}</div>${helpBtn('step:' + p.id + ':' + L.si, st.title + ': ' + st.explain)}`;
    if (!c) left += `<p class="mt2">${next}</p>`;
    else {
      left += `<div class="ban info mt2"><div class="ov">Check your understanding</div><p class="ptext mt2">${M(c.q)}</p><div class="chs two" role="group">${c.opts.map((o, i) => { const show = L.checked && (L.sel === c.ans || L.gaveUp);
        return `<button class="ch ${L.checked ? (show && i === c.ans ? 'ok' : i === L.sel ? (i === c.ans ? 'ok' : 'bad') : '') : (i === L.sel ? 'sel' : '')}" ${L.checked ? 'disabled' : ''} onclick="mcLPick(${i})"><b>${i + 1}</b><span>${MX(o)}</span></button>` }).join('')}</div>`;
      if (!L.checked) left += `<p class="mt2"><button class="btn pri" ${L.sel == null ? 'disabled' : ''} onclick="mcLCheck()">Check my answer</button></p>`;
      else if (L.sel === c.ans) left += `<div class="ban ok mt2"><b>That's it.</b> ${M(c.why)}</div><p class="mt2">${next}</p>`;
      else if (L.gaveUp) left += `<div class="ban note mt2"><b>Here's why:</b> ${M(c.why)}</div><p class="mt2">${next}</p>`;
      else left += `<div class="ban bad mt2"><b>Not quite.</b> Look again at the idea above and try once more.</div><div class="row mt2"><button class="btn pri" onclick="mcLRetry()">Try again</button>${L.tries >= 1 ? '<button class="btn gh" onclick="mcLReveal()">Show me why</button>' : ''}</div>`;
      left += '</div>';
    }
  } else if (L.phase == 'solve') {
    left = `<div class="pl-stage">${X && X.bridge ? `<div class="ban info"><div class="ov">Putting it together</div><p class="ptext mt2">${M(X.bridge)}</p></div>` : ''}<h2 class="mt2">Now solve it yourself</h2></div>${mcImg(p)}${answerRow('mclans', L.val, 'mcLSubmit()', false, p.unit)}
      <div class="row mt"><button class="btn pri" onclick="mcLSubmit()">Submit</button>${back}</div>`;
  } else if (L.phase == 'result') {
    const off = p.ans ? p.ans.join(' or ') : '';
    left = `<div class="ban ${L.ok ? 'ok' : L.ok == null ? 'note' : 'bad'}"><b>${L.ok ? 'Correct: you solved it yourself.' : L.ok == null ? 'Recorded.' : 'Not quite.'}</b> You wrote <b>${esc(L.val)}</b>.${off ? ` The official answer is <b>${M(off)}</b>.` : ''}${p.ak ? `<details class="sw mt2"><summary>Official answer key</summary>${mcAK(p)}</details>` : ''}</div>
      ${X ? lessonEnd(X) : ''}${pracChooser()}<div class="row mt"><button class="btn gh" onclick="mcCloseLesson()">Back to problems</button></div>`;
  } else if (L.phase == 'practice' && L.prac) left = pracHTML();
  return `<div class="ov">MathCounts · Problem lesson</div><h1>${esc(mcCite(p))}</h1><div class="cite mt"><span class="chip">${esc(p.topic)}</span><span class="chip w">Difficulty ${p.d} of 5</span></div>
   <div class="g g2 mt2"><div class="card">${left}</div><div class="card" id="coach">${coachHTML()}</div></div>`;
}
function mcMethod(p) { const L = MC.L && MC.L.p === p && MC.L.L;
  return L ? `Key idea: ${L.recognize}\nTools used: ${L.tools.map(t => t.name).join('; ')}\nSolution steps:\n${L.solution.map((s, i) => (i + 1) + '. ' + s).join('\n')}` : 'No written solution is on file: work out the intended solution yourself first.' }

/* ---------- practice after a lesson ----------
   'ai':   five new problems made from this one (same structure and method, new numbers or wording). A separate AI call
           solves each one without seeing the intended answer; only problems where both answers agree are kept.
   'real': five real MATHCOUNTS problems from the database, ranked by shared topic and wording and closeness in
           difficulty, then (with the AI) re-read so only problems solved by the same method are kept. */
const varKey = id => 'vertex-mc-var1:' + id, simKey = id => 'vertex-mc-sim1:' + id;
let SIMX = null;
const SW = new Set('the and for that with this what are from have has its was were will which their there than then into each when your answer express value many much how one two three four five six seven eight nine ten number numbers shown below above find given total sum product what'.split(' '));
const words = s => (String(s).toLowerCase().match(/[a-z]{3,}/g) || []).filter(w => !SW.has(w)).map(w => w.length > 4 ? w.replace(/(es|s)$/, '') : w);
function simIndex() {
  if (SIMX) return SIMX; const df = Object.create(null), docs = {};
  for (const p of MCDB) { const tf = Object.create(null); for (const w of words(p.text)) tf[w] = (tf[w] || 0) + 1; docs[p.id] = tf; for (const w in tf) df[w] = (df[w] || 0) + 1 }
  const N = MCDB.length, v = {};
  for (const p of MCDB) { const tf = docs[p.id], x = Object.create(null); let n = 0; for (const w in tf) { const val = (1 + Math.log(tf[w])) * Math.log(N / df[w]); x[w] = val; n += val * val } v[p.id] = { x, n: Math.sqrt(n) || 1 } }
  return SIMX = v;
}
function rankReal(p, n) {
  const V = simIndex(), a = V[p.id];
  const score = x => { const b = V[x.id]; let s = 0; for (const k in a.x) if (k in b.x) s += a.x[k] * b.x[k]; s /= a.n * b.n;
    if (x.topic == p.topic) s += .08; s += .03 * (x.tags || []).filter(t => (p.tags || []).includes(t)).length; if (MCS.rec[x.id]) s *= .9; return s * Math.max(.2, 1 - .2 * Math.abs(x.d - p.d)) };
  return MCDB.filter(x => x.id != p.id && hasKey(x)).map(x => [x, score(x)]).sort((a, b) => b[1] - a[1]).slice(0, n).map(a => a[0]);
}
async function findReal(p) {
  const cand = rankReal(p, 24), plain = () => ({ items: cand.slice(0, 5).map(x => ({ p: x })), src: 'match' });
  if (!AI) return plain();
  const c = lsGet(simKey(p.id));
  if (c && Array.isArray(c.picks)) { const items = c.picks.map(k => ({ p: MCBY[k.id], why: k.why })).filter(x => x.p); if (items.length) return fill({ items, method: c.method, src: 'ai' }, cand) }
  let j; try { j = aiJSON((await mcAI(`You are an expert MATHCOUNTS coach. A student just learned how to solve the ORIGINAL problem below. Choose practice problems from the CANDIDATES (real past MATHCOUNTS problems) that make the student use the SAME method again, so they master it by repetition.

ORIGINAL
${mcFacts(p)}
${mcOff(p)}
${mcMethod(p)}

CANDIDATES (number · difficulty out of 5 · problem text, read from the booklets so symbols may be garbled)
${cand.map((x, i) => `[${i + 1}] d${x.d} · ${x.text.replace(/\s+/g, ' ').slice(0, 600)}`).join('\n')}

First name the core method of the original in one sentence a student would understand. Then choose up to 5 candidates whose MAIN solving step is that same method: the same kind of setup, the same key idea and a similar sequence of steps. Reject candidates that only share the topic, need a different main idea, or are much harder or easier. Fewer than 5 is fine. Order the picks from closest match to least close.
Reply with ONE JSON object and nothing else:
{"method":"one sentence","picks":[{"n":1,"why":"one short sentence on how this problem uses the same method"}]}
Write math in LaTeX ($...$ inline). Because this is JSON, double every backslash.`, p.id)).text) }
  catch (e) { return Object.assign(plain(), { note: e && e.code ? aiErr(e) : 'The AI could not check these just now, so they are matched by topic and wording only.' }) }
  const seen = new Set(), picks = [];
  for (const k of Array.isArray(j.picks) ? j.picks : []) { const x = cand[(+k.n) - 1]; if (x && !seen.has(x.id) && picks.length < 5) { seen.add(x.id); picks.push({ id: x.id, why: mcStr(k.why) }) } }
  const method = mcStr(j.method); lsSet(simKey(p.id), { method, picks, at: now() });
  return fill({ items: picks.map(k => ({ p: MCBY[k.id], why: k.why })), method, src: 'ai' }, cand);
}
function fill(r, cand) { const have = new Set(r.items.map(x => x.p.id)); for (const x of cand) { if (r.items.length >= 5) break; if (!have.has(x.id)) { have.add(x.id); r.items.push({ p: x, related: true }) } } return r }
function varPrompt(p, made) {
  return `You are an expert MATHCOUNTS problem writer. A middle-school student just learned how to solve the ORIGINAL problem below. Write 6 new practice problems that drill EXACTLY the same method, so the student repeats the steps they just learned until they own them.

ORIGINAL (${mcCite(p)}, difficulty ${p.d} of 5)
${mcFacts(p)}
${mcOff(p)}
HOW IT IS SOLVED (these are the steps every new problem must use):
${mcMethod(p)}

Rules for every new problem:
- Same structure and the same solving steps, in the same order, as the original. A student who understood the original solution must be able to solve it with no new idea, trick or formula.
- Change only small things: the numbers, the names, objects or setting, or the wording. Do not add or remove conditions, do not change what kind of quantity is asked for, and keep the difficulty the same.
- Choose numbers so every step works out as cleanly as in the original. Check each computation.
- Self-contained in words: the student sees no diagram, so describe any figure fully.
- Free response like MATHCOUNTS: no answer choices. Ask for the answer in the same form as the original (common fraction, simplest radical form, in terms of $\\pi$, nearest tenth, and so on) and give the unit if there is one.
- The 6 problems must differ from each other and from the original.
- "answer": the exact final answer only, written plainly (for example 12, 3/4, 7π/3, 2√13, 4.35), with no units.
- "solution": the original's solution steps redone with the new numbers, one short step per item, ending with the answer.${made.length ? `\nThese problems are already written, so do not repeat them:\n${made.map(x => '- ' + x.text.slice(0, 200)).join('\n')}` : ''}

Reply with ONE JSON object and nothing else (no code fences):
{"method":"one sentence naming the method being practised","problems":[{"text":"...","answer":"...","solution":["step","step"]}]}
Write math in the problem text and solution in LaTeX ($...$ inline). Because this is JSON, double every backslash: \\\\frac, \\\\sqrt. Currency as \\\\$5. Keep every string on one line.`;
}
function cleanVar(v) {
  if (!v || typeof v.text != 'string' || !v.text.trim()) return null;
  const a = String(v.answer == null ? '' : v.answer).replace(/^\$+|\$+$/g, '').trim(); if (!a || a.length > 40) return null;
  const sol = (Array.isArray(v.solution) ? v.solution : [v.solution]).map(s => String(s || '').trim()).filter(Boolean);
  return { ai: true, text: v.text.trim(), answer: a, solution: sol };
}
async function checkVars(list) {
  const r = await AI(`Solve each problem below carefully and independently. Work each one out step by step before answering; do not guess.

${list.map((x, i) => `PROBLEM ${i + 1}: ${x.text}`).join('\n\n')}

After your work, finish with ONE JSON object on its own line, one entry per problem in order, each answer an exact value written plainly (12, 3/4, 7π/3, 2√13), with no units:
{"answers":[{"n":1,"answer":"..."}]}`);
  const j = aiJSON(r.text, 'answers'), got = {};
  (Array.isArray(j.answers) ? j.answers : []).forEach(a => { got[+a.n] = String(a.answer == null ? '' : a.answer) });
  return list.map((x, i) => got[i + 1] != null && mcSame(got[i + 1], x.answer));
}
async function makeVars(p, fresh) {
  if (!fresh) { const c = lsGet(varKey(p.id)); if (c && Array.isArray(c.items) && c.items.length) return { items: c.items, method: c.method, src: 'ai' } }
  const kept = [], seen = new Set(); let method = '', tried = 0;
  for (let round = 0; round < 2 && kept.length < 5; round++) {
    let j; try { j = aiJSON((await mcAI(varPrompt(p, kept), p.id)).text) } catch (e) { if (e && e.code) throw e; continue }
    method = method || mcStr(j.method);
    const cand = (Array.isArray(j.problems) ? j.problems : []).map(cleanVar).filter(x => x && !seen.has(x.text)); if (!cand.length) continue;
    tried += cand.length; const ok = await checkVars(cand);
    cand.forEach((x, i) => { if (seen.has(x.text)) return; seen.add(x.text); if (ok[i] && kept.length < 5) kept.push(x) }); // a problem that failed the check never comes back
  }
  if (!kept.length) throw new Error(tried ? 'None of the new problems passed the answer check. Try again for a fresh set.' : 'The AI could not write practice problems just now. Try again.');
  lsSet(varKey(p.id), { items: kept, method, at: now() });
  return { items: kept, method, src: 'ai' };
}
function pracChooser() {
  const sign = aiNeedsSignIn();
  return `<div class="pr-pick mt"><h2>Practice what you just learned</h2><p class="t2">Five more problems that need this same method, so it sticks.</p>
   <div class="pr-opts">
    <button class="pr-opt" ${AI ? '' : 'disabled'} onclick="mcPractice('ai')"><b>Generate 5 similar problems</b><span>AI-made variations of this problem: the same steps, with new numbers and details. Every answer is double-checked.</span>${AI ? '' : `<em>${sign ? 'Sign in to use this.' : 'Needs the AI tutor, which is not connected here.'}</em>`}</button>
    <button class="pr-opt" onclick="mcPractice('real')"><b>Find 5 real MathCounts problems</b><span>Actual past competition problems from the database that test the same idea and are solved a similar way.</span></button>
   </div></div>`;
}
function mcPractice(kind, fresh) {
  const L = MC.L, p = L && L.p; if (!p || (kind == 'ai' && !AI)) return;
  const pr = { kind, busy: true, items: [], i: 0, ph: 'solve', right: 0, val: '' }; L.prac = pr; L.phase = 'practice';
  mcCoach(true); render(); scrollTo(0, 0);
  (kind == 'ai' ? makeVars(p, fresh) : findReal(p)).then(r => Object.assign(pr, r), e => { pr.err = e && e.code ? aiErr(e) : (e && e.message) || String(e) })
    .then(() => { pr.busy = false; if (MC.L === L && L.prac === pr && route == 'mathcounts') { mcCoach(true); render() } });
}
function pracHTML() {
  const L = MC.L, pr = L.prac, ai = pr.kind == 'ai', other = ai ? 'real' : 'ai';
  const sw = `<button class="btn sm gh" onclick="mcPractice('${other}')" ${other == 'ai' && !AI ? 'disabled' : ''}>${ai ? 'Real MathCounts problems instead' : 'AI variations instead'}</button>`;
  if (pr.busy) return `<div class="tutor-thinking"><div class="dots-pulse"><i></i></div><p class="mono mt2">${ai ? 'Writing 5 problems from this one and checking every answer. This takes about half a minute…' : 'Finding past MathCounts problems solved the same way…'}</p></div>`;
  if (pr.err || !pr.items.length) return `<div class="ban bad"><b>${esc(pr.err || 'No practice problems were found for this one.')}</b></div><div class="row mt"><button class="btn pri" onclick="mcPractice('${pr.kind}',true)">Try again</button>${sw}<button class="btn gh" onclick="mcCloseLesson()">Back to problems</button></div>`;
  const n = pr.items.length, it = pr.items[pr.i];
  let h = `<div class="row"><span class="chip ${ai ? 'b' : 'o'}">${ai ? 'AI-generated problem: not from a real competition' : 'Real MathCounts problem'}${it ? ` · ${pr.i + 1} of ${n}` : ''}</span><span class="sp"></span>${sw}</div>`;
  if (pr.method) h += `<div class="ban info mt2"><div class="ov">The method you are practising</div><p class="ptext mt2">${M(pr.method)}</p></div>`;
  if (pr.note) h += `<p class="mono mt2">${esc(pr.note)}</p>`;
  if (!it) {
    const all = pr.right == n;
    return h + `<div class="ban ok mt2"><h3>Practice set done 🎉</h3><p>You got ${pr.right} of ${n} right. ${all ? 'Same method, ' + n + ' times in a row: that is how it sticks.' : 'Look back at the steps of the ones you missed, then try another set to lock the method in.'}</p></div>
     <div class="row mt">${ai ? `<button class="btn pri" onclick="mcPractice('ai',true)">5 new variations</button>` : ''}<button class="btn${ai ? '' : ' pri'}" onclick="mcPractice('${other}')" ${other == 'ai' && !AI ? 'disabled' : ''}>${ai ? 'Find 5 real MathCounts problems' : 'Generate 5 similar problems'}</button><button class="btn gh" onclick="mcCloseLesson()">Back to problems</button></div>`;
  }
  const done = pr.ph == 'feedback';
  if (ai) h += `<div class="cite mt2"><span class="chip">Based on ${esc(mcCite(L.p))}</span><span class="chip w">Difficulty ${L.p.d}</span></div><div class="ptext mt2">${M(it.text)}</div>`;
  else { const q = it.p; h += `<div class="cite mt2"><b>${esc(mcCite(q))}</b><span class="chip">${esc(q.topic)}</span><span class="chip w">Difficulty ${q.d}</span></div>${it.why ? `<p class="t2 mt2"><b>Same method:</b> ${M(it.why)}</p>` : it.related ? '<p class="t2 mt2">A looser match: same topic and similar wording, but the main step may differ.</p>' : ''}${mcImg(q)}` }
  h += answerRow('mcpans', pr.val, 'mcPSubmit()', done, ai ? '' : it.p.unit);
  if (!done) return h + `<div class="row mt"><button class="btn pri" onclick="mcPSubmit()">Submit</button></div>`;
  if (pr.self == 'ask') return h + `<div class="ban note mt2"><b>Your answer: ${esc(pr.val)}</b><p>Compare it with the official answer:</p>${mcAK(it.p)}<div class="row mt2"><button class="btn pri" onclick="mcPSelf(true)">I got it right</button><button class="btn" onclick="mcPSelf(false)">I got it wrong</button></div></div>`;
  const ans = ai ? it.answer : (it.p.ans || []).join(' or ');
  h += `<div class="ban ${pr.ok ? 'ok' : 'bad'} mt2"><b>${pr.ok ? 'Correct! 🎯' : 'Not quite.'}</b>${pr.ok ? '' : ` The answer is <b>${M(ans)}</b>.`}${!ai && it.p.ak ? `<details class="sw mt2"><summary>Official answer key</summary>${mcAK(it.p)}</details>` : ''}</div>`;
  if (ai && it.solution.length) h += `<div class="ban note mt2"><div class="ov">Solution: the same steps as the lesson</div><ol class="pl-sol">${it.solution.map(s => `<li>${M(s)}</li>`).join('')}</ol></div>`;
  else if (!ai) h += `<p class="t2 mt2">${AI ? 'Ask your tutor to walk through the solution, or ' : ''}<button class="btn sm gh" onclick="mcOpenLesson('${it.p.id}')">open a lesson for this problem</button></p>`;
  return h + `<div class="row mt"><button class="btn pri" onclick="mcPNext()">${pr.i < n - 1 ? 'Next problem →' : 'Finish'}</button></div>`;
}
function mcPSubmit() {
  const L = MC.L, pr = L && L.prac, it = pr && pr.items[pr.i]; if (!it || pr.ph != 'solve') return;
  const v = String(($('#mcpans') || {}).value || '').trim(); if (!v) return; pr.val = v; pr.ph = 'feedback';
  const track = solved => { if (window.vertexTrack) vertexTrack({ attempt: 1, solved: solved ? 1 : 0 }) };
  if (it.ai) pr.ok = mcSame(v, it.answer);
  else if (it.p.auto && it.p.ans) pr.ok = mcMatch(v, it.p.ans);
  else { pr.self = 'ask'; track(false); return render() }
  track(pr.ok);
  if (pr.ok) pr.right++;
  if (!it.ai) mcRecord(it.p, pr.ok, 0, v, 'practice');
  mcCoachCtx(); render();
}
function mcPSelf(ok) { const pr = MC.L.prac, it = pr.items[pr.i]; pr.self = null; pr.ok = ok; if (ok) { pr.right++; if (window.vertexTrack) vertexTrack({ solved: 1 }) } mcRecord(it.p, ok, 0, pr.val, 'practice'); mcCoachCtx(); render() }
function mcPNext() { const pr = MC.L.prac; pr.i++; pr.val = ''; pr.ok = null; pr.self = null; pr.ph = 'solve'; mcCoach(true); render(); scrollTo(0, 0) }

/* ---------- the page ---------- */
function mcView() {
  const head = `<div class="ov">MathCounts</div>`;
  if (!window.vertexAuthKnown) return head + `<h1>MathCounts Trainer</h1><div class="card mt"><p class="t2">Checking your sign-in…</p></div>`;
  if (window.vertexNoAccounts) return head + `<h1>MathCounts Trainer</h1><div class="card mt"><p class="t2">The MathCounts trainer needs an account, and accounts are not available on this copy of Vertex.</p></div>`;
  if (!window.vertexSignedIn) return head + `<h1>MathCounts Trainer</h1><div class="card mt"><h2>Sign in to use the MathCounts trainer</h2>
    <p class="t2 mt2">Over 1,700 real MATHCOUNTS State and National problems from 2000 to 2025, with adaptive difficulty, official answers, an AI tutor, step-by-step lessons and practice sets. It keeps its own progress, separate from your AMC work.</p>
    <div class="row mt"><button class="btn pri" onclick="aiSignIn('signin')">Sign in</button><button class="btn" onclick="aiSignIn('signup')">Create a free account</button></div></div>`;
  if (!MCDB) { mcData(); return head + `<h1>MathCounts Trainer</h1><div class="card mt">${MC.dataErr ? `<p>The MathCounts problems could not be loaded (${esc(MC.dataErr)}).</p><button class="btn" onclick="MC_.dataErr='';render()">Try again</button>` : '<div class="tutor-thinking"><div class="dots-pulse"><i></i></div><p class="mono mt2">Loading the MathCounts problems…</p></div>'}</div>` }
  if (MC.L) { mcCoach(); return syncBanner() + lessonHTML() }
  if (MC.tab == 'trainer' && !MC.q && !MC.empty) mcPick();
  if (MC.tab == 'trainer') mcCoach();
  const tabs = `<div class="tabs mc-tabs" role="tablist">${[['overview', 'Overview'], ['trainer', 'Trainer'], ['review', 'Review mistakes'], ['library', 'All problems']].map(([k, n]) => `<button role="tab" aria-selected="${MC.tab == k}" class="${MC.tab == k ? 'on' : ''}" onclick="mcTab('${k}')">${n}</button>`).join('')}</div>`;
  const body = MC.tab == 'trainer' ? trainerHTML() : MC.tab == 'review' ? reviewHTML() : MC.tab == 'library' ? libraryHTML() : overviewHTML();
  return head + `<h1>MathCounts Trainer</h1>${syncBanner()}${tabs}<div class="mt">${body}</div>`;
}
window.mcClock = () => route == 'mathcounts' && !MC.L && MC.tab == 'trainer' && MC.q && MC.q.phase == 'solve' ? MC.q : null;
window.mcClocks = () => MC.q ? [MC.q] : [];
views.mathcounts = mcView;
// Handlers used from the page's markup.
Object.assign(window, { MC_: MC, mcSyncNow, mcPracticeTopic, SOL_: SOL, mcSolution, mcTab, mcPick, mcStart, mcSubmit, mcSelf, mcOverride, mcHint, mcReset, mcLibUp, mcOpenLesson, mcCloseLesson, mcLStart, mcLPick, mcLCheck, mcLRetry, mcLReveal, mcLNext, mcLSubmit, mcHelp, mcPractice, mcPSubmit, mcPSelf, mcPNext,
  _mcTest: { mcSame, mcMatch, mcNum, mcPrep },
  // for checking saving and syncing (scripts and the console); they change nothing on their own except _mcReset
  _mcState: () => MCS, _mcSyncState: () => SYNC, _mcBanner: () => syncBanner(), _mcReset: () => mcReset({ dataset: { s: 1 } }) });
if (location.hash == '#mathcounts') go();
})();
