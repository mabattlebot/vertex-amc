/* MATHCOUNTS answer checking, shared by the browser (mathcounts.js) and the server (server.js), so a student's answer,
   an AI lesson's answer and an independent AI solution are all compared with the official answer the same way.
   Answers are exact values: 12, -3.5, $4.35, 2,450, 3/4, 2 1/2, 39π (39pi), 7π/3, 2√13 (2sqrt13), (√3-1)/2, 2^5,
   LaTeX such as \frac{1}{25} or 2\sqrt{13}, times (11:00 p.m.), ordered pairs and words (Tuesday). */
(function (root) {
  // The value of an arithmetic expression written as above; NaN when it is not one.
  function num(s) {
    s = String(s).replace(/^(-?\d+)\s+(\d+)\/(\d+)$/, (m, a, b, c) => `(${a}${a[0] == '-' ? '-' : '+'}${b}/${c})`).replace(/\s+/g, '').replace(/[×·*]/g, '*').replace(/÷/g, '/');
    let i = 0; const pk = () => s[i];
    function expr() { let v = term(); while (pk() == '+' || pk() == '-') { const o = s[i++], r = term(); v = o == '+' ? v + r : v - r } return v }
    function term() { let v = unary(); for (;;) { const c = pk(); if (c == '*' || c == '/') { i++; const r = unary(); v = c == '*' ? v * r : v / r } else if (c && /[\d.(π√]/.test(c)) v *= power(); else break } return v }
    function unary() { if (pk() == '-') { i++; return -unary() } if (pk() == '+') { i++; return unary() } return power() }
    function power() { const b = atom(); if (pk() == '^') { i++; return Math.pow(b, unary()) } return b }
    function atom() { const c = pk(); if (c == '(') { i++; const v = expr(); if (s[i++] != ')') throw 0; return v } if (c == 'π') { i++; return Math.PI }
      if (c == '√') { i++; return Math.sqrt(power()) } const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]) }
    try { const v = expr(); return i === s.length ? v : NaN } catch (e) { return NaN }
  }
  // Plain form of an answer: LaTeX turned into the notation above, currency, percent signs, thousands commas and a
  // trailing unit (12 cm, 39π units², 45 degrees) removed.
  function prep(s) {
    s = String(s == null ? '' : s).trim().replace(/^\$+|\$+$/g, m => m.length > 1 ? '' : m).replace(/\\\(|\\\)|\\\[|\\\]/g, '');
    s = s.replace(/\\text\s*\{([^{}]*)\}|\\mathrm\s*\{([^{}]*)\}/g, (m, a, b) => ' ' + (a || b) + ' ').replace(/\\left|\\right|\\[,;!: ]/g, '').replace(/\^\s*\{?\\circ\}?|°/g, '');
    // fractions and roots first, while their braces still say where each part ends (\frac{1}{25} is 1/25, not 12/5)
    for (let k = 0; k < 4; k++) s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)').replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)');
    s = s.toLowerCase().replace(/[−–‒—]/g, '-').replace(/\\pi|pi(?![a-z])/g, 'π').replace(/\\sqrt|sqrt/g, '√').replace(/[{}]/g, '')
      .replace(/\\(?:d|t)?frac\s*(\d)\s*(\d)/g, '($1)/($2)').replace(/\\cdot|\\times/g, '*').replace(/\$|\\\$/g, '').replace(/\\%|%/g, '');
    while (/(\d),(\d{3})(?!\d)/.test(s)) s = s.replace(/(\d),(\d{3})(?!\d)/, '$1$2');
    s = s.replace(/^([-+*/^().\sπ√]*\d(?:[-+*/^().\d\sπ√]*[\d)π])?)\s*(?:[a-z°²³][a-z°²³.\s/^\d]*)$/, '$1').trim();
    return s;
  }
  const time = s => String(s).toLowerCase().replace(/[\s.]/g, '').replace(/:00(?=[ap]m|$)/, '');
  function pair(s) { const m = /^\((.+),(.+)\)$/.exec(s.replace(/\s/g, '')); return m ? [num(m[1]), num(m[2])] : null }
  // Is `given` the same answer as `off` (an official answer)?
  function same(given, off) {
    const raw = String(off).toLowerCase(); if (!String(given == null ? '' : given).trim()) return false;
    if (/\d:\d\d|\d\s*[ap]\.?m\.?$/.test(raw)) return time(given) == time(raw);
    const a = prep(given), b = prep(off); if (!a) return false;
    const pa = pair(a), pb = pair(b);
    if (pb) return !!pa && pa.every((x, i) => Math.abs(x - pb[i]) < 1e-9 * Math.max(1, Math.abs(pb[i])));
    const x = num(a), y = num(b);
    if (isFinite(x) && isFinite(y)) return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y));
    return a.replace(/[^a-z0-9π√/.-]/g, '') == b.replace(/[^a-z0-9π√/.-]/g, '');
  }
  const match = (given, alts) => (alts || []).some(a => same(given, a));
  const api = { num, prep, same, match };
  if (typeof module == 'object' && module.exports) module.exports = api; else root.MCAnswer = api;
})(typeof window != 'undefined' ? window : globalThis);
