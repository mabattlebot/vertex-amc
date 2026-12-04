/* Usage analytics: how long and how much each signed-in student practises, on every device, and the Activity page.
   Loaded after cloud.js (Supabase sign-in) and the app script (route, render, views, esc, mmss).

   What is recorded (table usage_sessions, one row per session on one device; see supabase/schema.sql):
   - active time: seconds the page was visible AND the student used it (click, key, scroll, touch) in the last 2 minutes,
     so a tab left open is not counted; split into AMC and MathCounts by the section on screen;
   - problems attempted (an answer submitted) and completed (answered correctly), reported by the app through
     vertexTrack();
   - when the session started and when the student was last active in it.
   A session ends after 30 minutes away, when the local date changes (so each session belongs to one day), or when the
   student signs out. Rows are sent every minute and when the page is hidden or closed; anything not yet sent is kept in
   this browser and sent on the next visit. Nothing is recorded without a signed-in account. */
(function () {
  const CFG = window.VERTEX_SUPABASE || {};
  const IDLE_MS = 120000, AWAY_MS = 30 * 60000, TICK_MS = 15000, FLUSH_MS = 60000;
  const PENDING = uid => 'vertex-usage-pending:' + uid, CURRENT = 'vertex-usage-current';
  const uidNow = () => (window.vertexUser && window.vertexUser.id) || null;
  const pad = n => String(n).padStart(2, '0');
  const dayOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // local date
  const newId = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c == 'x' ? r : (r & 3 | 8)).toString(16) }));
  function device() {
    const u = navigator.userAgent;
    const os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /CrOS/.test(u) ? 'Chromebook' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /Linux/.test(u) ? 'Linux' : 'Other';
    const br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : 'browser';
    return os + ' · ' + br;
  }

  /* ---------- the tracker ---------- */
  let cur = null;          // {id, uid, started, last, day, active, amc, mc, att, done}
  let lastInput = Date.now(), lastTick = Date.now(), visible = document.visibilityState == 'visible';
  let token = null, lastFlush = 0, dirty = false, flushing = null, flushSoon = null;
  const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } };
  const keepTab = () => { try { sessionStorage.setItem(CURRENT, JSON.stringify(cur)) } catch (e) {} }; // a reload in this tab continues the session

  const row = s => ({ id: s.id, started_at: new Date(s.started).toISOString(), last_seen_at: new Date(Math.max(s.last, s.started)).toISOString(), day: s.day,
    active_seconds: Math.min(86400, Math.round(s.active)), amc_seconds: Math.min(86400, Math.round(s.amc)), mc_seconds: Math.min(86400, Math.round(s.mc)),
    problems_attempted: Math.min(5000, s.att), problems_completed: Math.min(s.att, s.done, 5000), device: device() });
  // Credit active time up to now: only while visible, and only up to 2 minutes after the last input.
  function credit(now) {
    if (cur && visible && uidNow() === cur.uid) {
      const until = Math.min(now, lastInput + IDLE_MS), sec = Math.max(0, until - Math.max(lastTick, cur.started)) / 1000;
      if (sec > 0) { cur.active += sec; if (typeof route != 'undefined' && route == 'mathcounts') cur.mc += sec; else cur.amc += sec; cur.last = until; dirty = true }
    }
    lastTick = now;
  }
  // The session the next activity belongs to: a new one after 30 minutes away, on a new day, or for another account.
  function session(now) {
    const uid = uidNow(); if (!uid) return null;
    if (cur && (cur.uid !== uid || cur.day !== dayOf(new Date(now)) || now - cur.last > AWAY_MS)) { pend(); flush(); cur = null }
    if (!cur) { cur = { id: newId(), uid, started: now, last: now, day: dayOf(new Date(now)), active: 0, amc: 0, mc: 0, att: 0, done: 0 }; dirty = true }
    return cur;
  }
  // Rows not yet confirmed by the database, kept in this browser (per account) until they are.
  function pend() { if (!cur || !dirty) return; const p = load(PENDING(cur.uid)) || {}; p[cur.id] = row(cur); store(PENDING(cur.uid), p); keepTab() }
  async function refreshToken() { try { token = window.vertexToken ? await vertexToken() : null } catch (e) { token = null } }
  function flush(final) {
    const uid = cur ? cur.uid : uidNow(); if (!uid || !CFG.url || !CFG.key) return Promise.resolve();
    pend(); const p = load(PENDING(uid)) || {}, rows = Object.values(p); if (!rows.length || !token) return Promise.resolve();
    dirty = false; lastFlush = Date.now();
    const sent = JSON.stringify(rows);
    const job = fetch(`${CFG.url}/rest/v1/usage_sessions?on_conflict=id`, { method: 'POST', keepalive: !!final,
      headers: { apikey: CFG.key, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: sent })
      .then(async r => {
        if (r.ok) { const now = load(PENDING(uid)) || {}; for (const x of rows) if (now[x.id] && JSON.stringify(now[x.id]) === JSON.stringify(x)) delete now[x.id]; store(PENDING(uid), Object.keys(now).length ? now : null); A.err = '' }
        else { const t = await r.text().catch(() => ''); A.err = /usage_sessions/.test(t) ? 'missing-table' : 'Activity could not be saved just now (' + r.status + ').'; dirty = true }
      }).catch(() => { dirty = true });
    return flushing = job;
  }
  function tick() {
    const now = Date.now(); credit(now);
    if (uidNow() && visible && now - lastInput < IDLE_MS) session(now);
    if (cur && dirty) { pend(); if (now - lastFlush >= FLUSH_MS) refreshToken().then(() => flush()) }
  }
  function input() {
    const now = Date.now(), was = lastInput; credit(now); lastInput = now;
    if (now - was > IDLE_MS) lastTick = now; // coming back from idle: the idle gap is not counted
    if (uidNow()) session(now);
  }
  let moveAt = 0;
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, input, { passive: true, capture: true }));
  addEventListener('pointermove', () => { const n = Date.now(); if (n - moveAt > 5000) { moveAt = n; input() } }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    const now = Date.now();
    if (document.visibilityState == 'hidden') { credit(now); visible = false; pend(); flush(true) }
    else { visible = true; lastTick = now; lastInput = now; if (uidNow()) session(now); refreshToken() }
  });
  addEventListener('pagehide', () => { credit(Date.now()); pend(); flush(true) });
  setInterval(tick, TICK_MS);

  /* The app reports answers here: {attempt: 1, solved: 0|1}, or {solved: 1} when a self-checked answer is marked right. */
  window.vertexTrack = function (e) {
    const now = Date.now(); input(); const s = session(now); if (!s) return;
    s.att += e && e.attempt ? 1 : 0; s.done += e && e.solved ? 1 : 0; dirty = true; pend();
    clearTimeout(flushSoon); flushSoon = setTimeout(() => refreshToken().then(() => flush()), 3000);
  };
  // Called by cloud.js when the signed-in user changes: close the old account's session, send what is waiting.
  window.onUsageAuth = function () {
    const uid = uidNow();
    if (cur && cur.uid !== uid) { pend(); flush(true); cur = null }
    if (uid && !cur) { try { const t = JSON.parse(sessionStorage.getItem(CURRENT) || 'null'); if (t && t.uid === uid && t.day === dayOf(new Date()) && Date.now() - t.last < AWAY_MS) cur = t } catch (e) {} }
    if (uid) refreshToken().then(() => flush());
    A.data = null; if (route == 'activity') { render(); loadData() }
  };

  /* ---------- the Activity page ---------- */
  const A = { range: 'day', metric: 'time', data: null, busy: false, err: '', at: 0 };
  const sb = () => window.vertexSupabase;
  const dur = s => { s = Math.round(s || 0); if (s < 60) return s ? s + ' s' : '0 min'; const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? `${h} h ${pad(m)} min` : `${m} min` };
  const fmtTime = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const fmtDay = d => d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  const parseDay = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) };
  async function loadData() {
    if (!uidNow() || !sb() || A.busy) return;
    A.busy = true; if (route == 'activity') render();
    try {
      credit(Date.now()); pend(); await refreshToken(); await flush(); if (flushing) await flushing; // include this device's latest
      const [days, sess] = await Promise.all([sb().rpc('usage_by_day', { since: null }),
        sb().from('usage_sessions').select('id,started_at,last_seen_at,day,active_seconds,amc_seconds,mc_seconds,problems_attempted,problems_completed,device').order('started_at', { ascending: false }).limit(40)]);
      if (days.error || sess.error) { const m = (days.error || sess.error).message || ''; A.err = /usage_sessions|usage_by_day|schema cache|does not exist/.test(m) ? 'missing-table' : 'Your activity could not be loaded (' + m + ').' }
      else { A.data = { days: days.data || [], sessions: sess.data || [] }; A.err = ''; A.at = Date.now() }
    } catch (e) { A.err = 'Your activity could not be loaded (' + (e.message || e) + ').' }
    A.busy = false; if (route == 'activity') render();
  }
  addEventListener('focus', () => { if (route == 'activity' && Date.now() - A.at > 60000) loadData() });

  // Periods for the chart: the last 14 days, 12 weeks (Monday to Sunday) or 12 months, oldest first.
  function periods(days) {
    const by = {}; for (const d of days) by[d.day] = d;
    const sum = (from, to) => { const o = { sec: 0, amc: 0, mc: 0, att: 0, done: 0, ses: 0 };
      for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) { const x = by[dayOf(d)]; if (x) { o.sec += +x.active_seconds; o.amc += +x.amc_seconds; o.mc += +x.mc_seconds; o.att += +x.problems_attempted; o.done += +x.problems_completed; o.ses += +x.sessions } } return o };
    const today = new Date(); today.setHours(0, 0, 0, 0); const out = [];
    if (A.range == 'day') for (let i = 13; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); out.push(Object.assign(sum(d, d), { label: i == 0 ? 'Today' : d.toLocaleDateString([], { weekday: 'narrow' }), sub: d.getDate(), name: i == 0 ? 'Today, ' + fmtDay(d) : fmtDay(d) })) }
    else if (A.range == 'week') { const mon = new Date(today); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
      for (let i = 11; i >= 0; i--) { const a = new Date(mon); a.setDate(a.getDate() - 7 * i); const b = new Date(a); b.setDate(b.getDate() + 6);
        out.push(Object.assign(sum(a, b < today ? b : today), { label: i == 0 ? 'This wk' : a.toLocaleDateString([], { month: 'numeric', day: 'numeric' }), sub: '', name: (i == 0 ? 'This week: ' : 'Week of ') + a.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' – ' + b.toLocaleDateString([], { month: 'short', day: 'numeric' }) })) } }
    else for (let i = 11; i >= 0; i--) { const a = new Date(today.getFullYear(), today.getMonth() - i, 1), b = new Date(a.getFullYear(), a.getMonth() + 1, 0);
      out.push(Object.assign(sum(a, b < today ? b : today), { label: a.toLocaleDateString([], { month: 'short' }), sub: '', name: a.toLocaleDateString([], { month: 'long', year: 'numeric' }) })) }
    return out;
  }
  function chart(ps) {
    const val = p => A.metric == 'time' ? p.sec / 60 : p.done, max = Math.max(...ps.map(val), A.metric == 'time' ? 10 : 4);
    const top = A.metric == 'time' ? (max > 120 ? Math.ceil(max / 60) * 60 : Math.ceil(max / 10) * 10) : Math.ceil(max / 5) * 5;
    const tip = p => `${p.name}: ${dur(p.sec)} active; ${p.done} of ${p.att} problems answered correctly; ${p.ses} session${p.ses == 1 ? '' : 's'}`;
    return `<div class="an-chart" role="img" aria-label="${A.metric == 'time' ? 'Minutes of practice' : 'Problems completed'} per ${A.range}; the table below lists the same numbers">
      <div class="an-y"><span>${A.metric == 'time' ? (top >= 120 ? top / 60 + ' h' : top + ' min') : top}</span><span>0</span></div>
      <div class="an-plot">${ps.map((p, i) => `<div class="an-col" tabindex="0" data-tip="${esc(tip(p))}" aria-label="${esc(tip(p))}"><div class="an-bar${val(p) ? '' : ' zero'}" style="height:${val(p) ? Math.max(2, 100 * val(p) / top) : 0}%"></div></div>`).join('')}</div>
      <div class="an-x">${ps.map(p => `<span>${esc(p.label)}${p.sub !== '' ? `<i>${p.sub}</i>` : ''}</span>`).join('')}</div>
      <div class="an-tip" id="antip" hidden></div></div>`;
  }
  function streak(days) {
    const set = new Set(days.filter(d => +d.active_seconds > 0 || +d.problems_attempted > 0).map(d => d.day)); const d = new Date(); d.setHours(0, 0, 0, 0);
    if (!set.has(dayOf(d))) d.setDate(d.getDate() - 1); let n = 0; while (set.has(dayOf(d))) { n++; d.setDate(d.getDate() - 1) } return n;
  }
  function view() {
    const head = `<div class="ov">Activity</div><h1>Your practice activity</h1>`;
    if (!window.vertexAuthKnown) return head + `<div class="card mt"><p class="t2">Checking your sign-in…</p></div>`;
    if (window.vertexNoAccounts) return head + `<div class="card mt"><p class="t2">Activity tracking needs accounts, which are not available on this copy of Vertex.</p></div>`;
    if (!uidNow()) return head + `<div class="card mt"><h2>Sign in to see your activity</h2><p class="t2 mt2">With an account, Vertex records how long you practise and how many problems you solve, on every device, and shows it here. Nothing is recorded while you are signed out.</p>
      <div class="row mt"><button class="btn pri" onclick="aiSignIn('signin')">Sign in</button><button class="btn" onclick="aiSignIn('signup')">Create a free account</button></div></div>`;
    if (A.err == 'missing-table') return head + `<div class="card mt"><h2>Activity tracking is not set up yet</h2><p class="t2 mt2">The site's database needs the <code>usage_sessions</code> table and the <code>usage_by_day</code> function. Run the updated <code>supabase/schema.sql</code> in Supabase (SQL Editor), then reload this page.</p></div>`;
    if (!A.data) { if (!A.busy) setTimeout(loadData, 0); return head + `<div class="card mt">${A.err ? `<p>${esc(A.err)}</p><button class="btn mt2" onclick="ANL.reload()">Try again</button>` : '<div class="dots-pulse"><i></i></div><p class="mono mt2">Loading your activity…</p>'}</div>` }
    if (!A.busy && Date.now() - A.at > 60000) setTimeout(loadData, 0); // shown again after a while: refresh in the background
    const D = A.data.days, S = A.data.sessions;
    const tot = D.reduce((o, d) => { o.sec += +d.active_seconds; o.amc += +d.amc_seconds; o.mc += +d.mc_seconds; o.att += +d.problems_attempted; o.done += +d.problems_completed; o.ses += +d.sessions; return o }, { sec: 0, amc: 0, mc: 0, att: 0, done: 0, ses: 0 });
    const lastSeen = D.reduce((m, d) => d.last_seen_at && (!m || d.last_seen_at > m) ? d.last_seen_at : m, null);
    const todayRow = D.find(d => d.day === dayOf(new Date())) || {};
    const ps = periods(D), sumP = ps.reduce((o, p) => { o.sec += p.sec; o.done += p.done; o.att += p.att; return o }, { sec: 0, done: 0, att: 0 });
    const rangeName = { day: 'last 14 days', week: 'last 12 weeks', month: 'last 12 months' }[A.range];
    const tile = (k, v, sub) => `<div class="card"><div class="ov">${k}</div><div class="big">${v}</div>${sub ? `<p class="t3" style="font-size:13px;margin:4px 0 0">${sub}</p>` : ''}</div>`;
    const share = (k, s) => `<div class="mt2"><div class="row"><span>${k}</span><span class="sp"></span><span class="mono">${dur(s)}</span></div><div class="bar"><i style="width:${tot.sec ? Math.round(100 * s / tot.sec) : 0}%"></i></div></div>`;
    return head + `<p class="t2">Time counts only while Vertex is on screen and you are using it. Problems count when you submit an answer (AMC and MathCounts problems, lessons and practice sets); completed means answered correctly. All your devices are included.</p>
     <div class="g g4 mt">${tile('Last active', lastSeen ? ago(lastSeen) : 'not yet', lastSeen ? new Date(lastSeen).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : '')}
      ${tile('Total time', dur(tot.sec), `Today ${dur(+todayRow.active_seconds || 0)}`)}
      ${tile('Problems completed', tot.done, `of ${tot.att} attempted${tot.att ? ' · ' + Math.round(100 * tot.done / tot.att) + '% correct' : ''}`)}
      ${tile('Sessions', tot.ses, tot.ses ? `average ${dur(tot.sec / tot.ses)} · ${streak(D)}-day streak` : '')}</div>
     <div class="g g2 mt"><div class="card"><div class="row"><h2>${A.metric == 'time' ? 'Time practised' : 'Problems completed'}</h2><span class="sp"></span>
       <div class="tabs" role="group" aria-label="Measure">${[['time', 'Time'], ['problems', 'Problems']].map(([k, n]) => `<button class="${A.metric == k ? 'on' : ''}" aria-pressed="${A.metric == k}" onclick="ANL.set('metric','${k}')">${n}</button>`).join('')}</div></div>
       <div class="tabs mt2" role="group" aria-label="Period">${[['day', 'Daily'], ['week', 'Weekly'], ['month', 'Monthly']].map(([k, n]) => `<button class="${A.range == k ? 'on' : ''}" aria-pressed="${A.range == k}" onclick="ANL.set('range','${k}')">${n}</button>`).join('')}</div>
       <p class="t3 mt2" style="font-size:13px">${rangeName}: ${dur(sumP.sec)} · ${sumP.done} of ${sumP.att} problems completed</p>
       ${chart(ps)}
       <details class="sw mt2"><summary>Show as a table</summary><table class="mc-hist"><tr><th>${{ day: 'Day', week: 'Week', month: 'Month' }[A.range]}</th><th>Time</th><th>Completed</th><th>Attempted</th><th>Sessions</th></tr>
        ${ps.slice().reverse().map(p => `<tr><td>${esc(p.name)}</td><td class="mono">${dur(p.sec)}</td><td>${p.done}</td><td>${p.att}</td><td>${p.ses}</td></tr>`).join('')}</table></details></div>
      <div class="card"><h3>Where your time goes</h3>${share('AMC 10/12', tot.amc)}${share('MathCounts', tot.mc)}
       <h3 class="mt">Days active</h3><p class="big" style="margin:4px 0">${D.filter(d => +d.active_seconds > 0 || +d.problems_attempted > 0).length}</p><p class="t3" style="font-size:13px">since ${D.length ? parseDay(D[0].day).toLocaleDateString([], { dateStyle: 'medium' }) : 'today'}</p>
       <p class="mt"><button class="btn sm gh" onclick="ANL.reload()" ${A.busy ? 'disabled' : ''}>${A.busy ? 'Refreshing…' : 'Refresh'}</button> <span class="mono">${A.at ? 'Updated ' + fmtTime(new Date(A.at)) : ''}</span></p></div></div>
     <div class="card mt"><h2>Usage history</h2><p class="t2">Your most recent sessions on every device.</p>
      ${S.length ? `<div style="overflow-x:auto"><table class="mc-hist"><tr><th>Day</th><th>Time of day</th><th>Active</th><th>Problems</th><th>Section</th><th>Device</th></tr>${S.map(s => { const a = new Date(s.started_at), b = new Date(s.last_seen_at);
        return `<tr><td>${esc(fmtDay(parseDay(s.day)))}</td><td class="mono">${fmtTime(a)}–${fmtTime(b)}</td><td class="mono">${dur(s.active_seconds)}</td><td>${s.problems_completed} of ${s.problems_attempted}</td><td>${s.mc_seconds > s.amc_seconds ? 'MathCounts' : s.active_seconds ? 'AMC' : '–'}</td><td class="t3">${esc(s.device || '')}</td></tr>` }).join('')}</table></div>` : '<p class="t3">No sessions yet. Practise a little and come back.</p>'}</div>
     ${A.err ? `<p class="mono mt">${esc(A.err)}</p>` : ''}`;
  }
  function ago(iso) { const s = (Date.now() - new Date(iso)) / 1000; if (s < 120) return 'Just now'; if (s < 3600) return Math.round(s / 60) + ' min ago'; if (s < 86400) return Math.round(s / 3600) + ' h ago'; const d = Math.round(s / 86400); return d == 1 ? 'Yesterday' : d + ' days ago' }

  // Hover and keyboard tooltips for the chart's bars.
  function showTip(col) { const t = document.getElementById('antip'); if (!t || !col) return; t.textContent = col.dataset.tip; t.hidden = false;
    const c = col.closest('.an-chart').getBoundingClientRect(), r = col.getBoundingClientRect(); t.style.left = Math.max(0, Math.min(c.width - t.offsetWidth, r.left - c.left + r.width / 2 - t.offsetWidth / 2)) + 'px' }
  const hideTip = () => { const t = document.getElementById('antip'); if (t) t.hidden = true };
  document.addEventListener('mouseover', e => { const c = e.target.closest && e.target.closest('.an-col'); if (c) showTip(c); else if (e.target.closest && !e.target.closest('.an-chart')) hideTip() });
  document.addEventListener('focusin', e => { const c = e.target.closest && e.target.closest('.an-col'); if (c) showTip(c) });
  document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('.an-col')) hideTip() });

  const css = document.createElement('style');
  css.textContent = `.an-chart{position:relative;display:grid;grid-template-columns:auto 1fr;grid-template-rows:180px auto;column-gap:8px;margin-top:14px}
  .an-y{display:flex;flex-direction:column;justify-content:space-between;font:11px var(--mono);color:var(--t3);text-align:right}
  .an-plot{display:flex;align-items:flex-end;gap:2px;border-bottom:1px solid var(--bd);background:linear-gradient(var(--bd),var(--bd)) top/100% 1px no-repeat}
  .an-col{flex:1;height:100%;display:flex;align-items:flex-end;justify-content:center;cursor:default;border-radius:6px;outline:none}
  .an-col:hover,.an-col:focus-visible{background:var(--sub)}.an-col:focus-visible{box-shadow:0 0 0 2px var(--br)}
  .an-bar{width:min(70%,34px);background:var(--br);border-radius:4px 4px 0 0}
  .an-x{grid-column:2;display:flex;gap:2px;margin-top:4px}.an-x span{flex:1;text-align:center;font:11px var(--mono);color:var(--t3);overflow:hidden;white-space:nowrap}.an-x i{display:block;font-style:normal}
  .an-tip{position:absolute;top:-6px;z-index:3;max-width:260px;padding:8px 10px;border-radius:10px;background:var(--ink);color:var(--bg);font-size:13px;line-height:1.4;pointer-events:none;transform:translateY(-100%)}
  @media (max-width:600px){.an-chart{grid-template-rows:150px auto}.an-x span{font-size:10px}}`;
  document.head.appendChild(css);

  window.ANL = { set(k, v) { A[k] = v; render() }, reload() { A.at = 0; loadData() } };
  views.activity = view;
  if (window.vertexAuthKnown) onUsageAuth();
  if (location.hash == '#activity') go();
})();
