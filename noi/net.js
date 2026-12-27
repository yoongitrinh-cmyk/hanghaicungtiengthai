/* Chạy mô hình nhận âm tiếng Thái ngay trong trình duyệt (không gửi tiếng nói đi đâu).
   Trọng số nằm ở w.js: số nguyên 8 bit, mỗi hàng một hệ số. Kiến trúc: congcu/noi/net.py */
(root => {
const NB = 29, NV = 21, NT = 5;
let M = null;
const load = (meta, b64) => { const s = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('latin1'), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); const dv = new DataView(u.buffer); let o = 0; const T = {};
  for (const [name, rows, cols, q] of meta.t) { const a = new Float32Array(rows * cols); if (q) for (let r = 0; r < rows; r++) { const k = dv.getFloat32(o, true); o += 4; for (let c = 0; c < cols; c++) a[r * cols + c] = dv.getInt8(o++) * k; } else for (let i = 0; i < a.length; i++, o += 4) a[i] = dv.getFloat32(o, true); T[name] = a; } M = {...meta, T}; };
/* y[r] = W[r]·x + b[r], cho n khung; x: n*ci, y: n*co */
const lin = (x, n, ci, W, b, co) => { const y = new Float32Array(n * co), e = ci & ~3; for (let t = 0; t < n; t++) { const p = t * ci; for (let r = 0; r < co; r++) { const w = r * ci; let a = b[r], a1 = 0, a2 = 0, a3 = 0, i = 0; for (; i < e; i += 4) { a += W[w + i] * x[p + i]; a1 += W[w + i + 1] * x[p + i + 1]; a2 += W[w + i + 2] * x[p + i + 2]; a3 += W[w + i + 3] * x[p + i + 3]; } for (; i < ci; i++) a += W[w + i] * x[p + i]; y[t * co + r] = a + a1 + a2 + a3; } } return y; };
const relu = a => { for (let i = 0; i < a.length; i++) if (a[i] < 0) a[i] = 0; return a; };
/* tích chập: trải cửa sổ k khung thành một hàng rồi nhân ma trận */
const conv = (x, n, ci, W, b, co, k, st) => { const h = k >> 1, m = Math.floor((n + 2 * h - k) / st) + 1, u = new Float32Array(m * ci * k); for (let t = 0; t < m; t++) for (let j = 0; j < k; j++) { const s = t * st - h + j; if (s >= 0 && s < n) u.set(x.subarray(s * ci, s * ci + ci), (t * k + j) * ci); } return [lin(u, m, ci * k, W, b, co), m]; };
const ln = (x, n, d, g, b) => { for (let t = 0; t < n; t++) { const p = t * d; let m = 0, v = 0; for (let i = 0; i < d; i++) m += x[p + i]; m /= d; for (let i = 0; i < d; i++) v += (x[p + i] - m) ** 2; v = 1 / Math.sqrt(v / d + 1e-5); for (let i = 0; i < d; i++) x[p + i] = (x[p + i] - m) * v * g[i] + b[i]; } return x; };
const dw = (x, n, d, W, b, k) => { const y = new Float32Array(n * d), h = k >> 1; for (let t = 0; t < n; t++) { const q = t * d; for (let i = 0; i < d; i++) y[q + i] = b[i]; for (let j = 0; j < k; j++) { const s = t - h + j; if (s < 0 || s >= n) continue; const p = s * d, w = j * d; for (let i = 0; i < d; i++) y[q + i] += W[w + i] * x[p + i]; } } return y; };
const breathe = () => new Promise(r => setTimeout(r));
/* x: n khung * 43 -> {n, lp: log xác suất, n*(29+105)} ; nghỉ giữa các tầng để giao diện không đứng hình */
const run = async (x, n) => { const {T, d, n: N, k, x: ex, inp} = M; let [h, m] = conv(x, n, inp, T['c1.w'], T['c1.b'], d, 5, 1); relu(h); [h, m] = conv(h, m, d, T['c2.w'], T['c2.b'], d, 5, 3); relu(h);
  for (let i = 0; i < N; i++) { await breathe(); const p = 'b' + i + '.'; let y = ln(dw(h, m, d, T[p + 'dw'], T[p + 'db'], k), m, d, T[p + 'lg'], T[p + 'lb']); y = lin(relu(lin(y, m, d, T[p + 'aw'], T[p + 'ab'], d * ex)), m, d * ex, T[p + 'bw'], T[p + 'bb'], d); for (let j = 0; j < h.length; j++) h[j] += y[j]; }
  const z = lin(ln(h, m, d, T.lg, T.lb), m, d, T.ow, T.ob, NB + NV + NT), C = NB + NV * NT, lp = new Float32Array(m * C);
  for (let t = 0; t < m; t++) { const p = t * (NB + NV + NT), q = t * C; let mx = -1e9; for (let i = 0; i < NB; i++) lp[q + i] = z[p + i]; for (let v = 0; v < NV; v++) for (let s = 0; s < NT; s++) lp[q + NB + v * NT + s] = z[p + NB + v] + z[p + NB + NV + s]; for (let i = 0; i < C; i++) mx = Math.max(mx, lp[q + i]); let u = 0; for (let i = 0; i < C; i++) u += Math.exp(lp[q + i] - mx); u = mx + Math.log(u); for (let i = 0; i < C; i++) lp[q + i] -= u; }
  return {n: m, C, lp}; };
const api = {load, run, ready: () => !!M};
if (typeof module !== 'undefined') module.exports = api; else root.NoiNet = api;
})(typeof self !== 'undefined' ? self : globalThis);
