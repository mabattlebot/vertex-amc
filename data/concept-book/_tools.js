// Helpers shared by the concept files: raw strings for TeX, small math functions for the answer checks, and figure drawing.
const R = String.raw;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a / gcd(a, b) * b;
const fact = n => n < 2 ? 1 : n * fact(n - 1), choose = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r) };
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const cnt = (a, b, f) => range(a, b).filter(f).length, sum = (a, b, f) => range(a, b).reduce((s, i) => s + f(i), 0);
const first = (a, f) => { for (let i = a; i < 1e7; i++) if (f(i)) return i; return NaN };
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i == 0) return false; return true };
const divs = n => range(1, n).filter(d => n % d == 0), digits = n => String(n).split('').map(Number), dsum = n => digits(n).reduce((a, b) => a + b, 0);
const modpow = (b, e, m) => { let r = 1n; b = BigInt(b) % BigInt(m); e = BigInt(e); while (e > 0n) { if (e & 1n) r = r * b % BigInt(m); b = b * b % BigInt(m); e >>= 1n } return Number(r) };
const solve = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fa < 0) == (fm < 0)) { a = m; fa = fm } else b = m } return (a + b) / 2 }; // bisection on [a,b]
const maxOf = (f, a, b, n = 200000) => { let best = -Infinity; for (let i = 0; i <= n; i++) { const v = f(a + (b - a) * i / n); if (v > best) best = v } return best }, minOf = (f, a, b, n) => -maxOf(x => -f(x), a, b, n);
const tuples = (n, vals) => n ? tuples(n - 1, vals).flatMap(t => vals.map(v => [...t, v])) : [[]];
const perms = a => a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])) : [[]];
const subsets = (a, k) => k == null ? a.reduce((s, x) => s.concat(s.map(t => [...t, x])), [[]]) : k == 0 ? [[]] : a.flatMap((x, i) => subsets(a.slice(i + 1), k - 1).map(t => [x, ...t]));
const rad = d => d * Math.PI / 180, dist = (p, q) => Math.hypot(...p.map((x, i) => x - q[i]));
const heron = (a, b, c) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)) };
const poly = P => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0)) / 2; // polygon area
const cross = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
/* Figures: fig(width, height, label, ...parts). Classes: '' line, h highlighted, d dashed, f lightly filled. */
const L = (x1, y1, x2, y2, k = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${k}"/>`;
const P = (pts, k = '') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" class="${k}"/>`;
const O = (x, y, r, k = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>`;
const W = (d, k = '') => `<path d="${d}" class="${k}"/>`;
const D = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" class="dot"/>`;
const X = (x, y, s, k = '') => `<text x="${x}" y="${y}" class="${k}">${s}</text>`;
const fig = (w, h, label, ...parts) => `<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${label}">${parts.join('')}</svg>`;
module.exports = { R, gcd, lcm, fact, choose, range, cnt, sum, first, isPrime, divs, digits, dsum, modpow, solve, maxOf, minOf, tuples, perms, subsets, rad, dist, heron, poly, cross, L, P, O, W, D, X, fig };
