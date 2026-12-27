/* Rút đặc trưng âm thanh: 40 dải mel + cao độ. Dùng chung cho trang web và cho lúc huấn luyện (congcu/noi). */
(root => {
const SR = 16000, HOP = 160, NM = 40;
/* FFT phức cơ số 2, tại chỗ */
const mkfft = n => { const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2), rev = new Uint32Array(n), b = Math.log2(n);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = -Math.sin(2 * Math.PI * i / n); }
  for (let i = 0; i < n; i++) { let r = 0; for (let k = 0; k < b; k++) r |= (i >> k & 1) << (b - 1 - k); rev[i] = r; }
  return (re, im) => { for (let i = 0; i < n; i++) { const j = rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let s = 2; s <= n; s <<= 1) { const h = s >> 1, st = n / s; for (let i = 0; i < n; i += s) for (let k = 0, w = 0; k < h; k++, w += st) { const a = i + k, c = a + h, x = re[c] * cos[w] - im[c] * sin[w], y = re[c] * sin[w] + im[c] * cos[w]; re[c] = re[a] - x; im[c] = im[a] - y; re[a] += x; im[a] += y; } } }; };
const F5 = mkfft(512), F10 = mkfft(1024);
const hann = n => Float64Array.from({length: n}, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / n));
const W = hann(400), PW = hann(400), H2M = f => 1127 * Math.log(1 + f / 700), M2H = m => 700 * (Math.exp(m / 1127) - 1);
const BANK = (() => { const lo = H2M(60), hi = H2M(7600), p = Array.from({length: NM + 2}, (_, i) => M2H(lo + (hi - lo) * i / (NM + 1)) * 512 / SR);
  return Array.from({length: NM}, (_, m) => { const o = []; for (let k = Math.ceil(p[m]); k < p[m + 2]; k++) { const w = k < p[m + 1] ? (k - p[m]) / (p[m + 1] - p[m]) : (p[m + 2] - k) / (p[m + 2] - p[m + 1]); if (w > 0) o.push([k, w]); } return o; }); })();
/* tự tương quan của cửa sổ, để bù như Boersma */
const RW = (() => { const re = new Float64Array(1024), im = new Float64Array(1024); re.set(PW); F10(re, im); for (let i = 0; i < 1024; i++) { re[i] = re[i] * re[i] + im[i] * im[i]; im[i] = 0; } F10(re, im); const z = re[0]; return re.map(x => x / z); })();
const FMIN = 65, FMAX = 480, L0 = Math.floor(8000 / FMAX), L1 = Math.ceil(8000 / FMIN);

/* trả về {n, mel: Float32Array(n*40) log năng lượng, f0: Hz đã làm mượt (0 = vô thanh), v: độ hữu thanh 0..1, e: dB} */
const analyse = x => {
  const n = Math.max(1, Math.floor(x.length / HOP)), mel = new Float32Array(n * NM), e = new Float32Array(n), re = new Float64Array(512), im = new Float64Array(512), at = i => i < 0 || i >= x.length ? 0 : x[i];
  for (let t = 0; t < n; t++) { const s = t * HOP + HOP / 2 - 200; let q = 0; re.fill(0); im.fill(0); for (let i = 0; i < 400; i++) { const v = at(s + i); q += v * v; re[i] = (v - .97 * at(s + i - 1)) * W[i]; } e[t] = 10 * Math.log10(q / 400 + 1e-10); F5(re, im);
    for (let m = 0; m < NM; m++) { let a = 0; for (const [k, w] of BANK[m]) a += w * (re[k] * re[k] + im[k] * im[k]); mel[t * NM + m] = Math.log(a + 1e-7); } }
  /* cao độ: giảm mẫu 8 kHz, tự tương quan chuẩn hóa, rồi Viterbi */
  const y = new Float32Array(x.length >> 1); for (let i = 0; i < y.length; i++) { const k = 2 * i; y[i] = .5 * at(k) + .25 * (at(k - 1) + at(k + 1)); }
  const pr = new Float64Array(1024), pi = new Float64Array(1024), C = []; let gmax = 0; for (const v of y) gmax = Math.max(gmax, Math.abs(v));
  for (let t = 0; t < n; t++) { const s = t * 80 + 40 - 200; pr.fill(0); pi.fill(0); let mean = 0, pk = 0; for (let i = 0; i < 400; i++) mean += y[s + i] || 0; mean /= 400; for (let i = 0; i < 400; i++) { const v = (y[s + i] || 0) - mean; pk = Math.max(pk, Math.abs(v)); pr[i] = v * PW[i]; }
    F10(pr, pi); for (let i = 0; i < 1024; i++) { const k = i > 512 ? 1024 - i : i; const p = pr[i] * pr[i] + pi[i] * pi[i]; pr[i] = k > 115 ? 0 : p; pi[i] = 0; } F10(pr, pi);
    const z = pr[0] + 1e-9, r = l => pr[l] / z / RW[l], c = []; for (let l = L0; l <= L1; l++) { const a = r(l - 1), b = r(l), d = r(l + 1); if (b > .25 && b >= a && b > d) { const k = (a - d) / (2 * (a - 2 * b + d) || 1e-9), f = 8000 / (l + k); c.push([f, Math.min(1, b - .25 * (a - d) * k)]); } }
    c.sort((a, b) => (b[1] + .015 * Math.log2(b[0] / 100)) - (a[1] + .015 * Math.log2(a[0] / 100))); c.length = Math.min(c.length, 6); C.push([[0, .46 + Math.max(0, .3 - pk / (gmax * .06 + 1e-6) * .3)], ...c]); }
  let D = C[0].map(c => -c[1]), B = []; for (let t = 1; t < n; t++) { const p = C[t - 1], b = [], d = C[t].map(([f, s]) => { let m = 1e9, k = 0; for (let j = 0; j < p.length; j++) { const g = p[j][0], cst = D[j] + (!f !== !g ? .14 : f ? .9 * Math.abs(Math.log2(f / g)) : 0); if (cst < m) { m = cst; k = j; } } b.push(k); return m - s - (f ? .015 * Math.log2(f / 100) : 0); }); D = d; B.push(b); }
  const f0 = new Float32Array(n), v = new Float32Array(n); let k = D.indexOf(Math.min(...D)); for (let t = n - 1; t >= 0; t--) { f0[t] = C[t][k][0]; v[t] = Math.max(0, ...C[t].slice(1).map(c => c[1])); if (t) k = B[t - 1][k]; }
  return {n, mel, f0, v, e}; };

/* vùng có tiếng nói: [đầu, cuối) theo khung 10 ms, hoặc null */
const speech = ({n, e, v, f0}) => { const s = [...e].sort((a, b) => a - b), pk = s[Math.floor(n * .98)] ?? s[n - 1], fl = s[Math.floor(n * .1)], th = Math.max(pk - 34, Math.min(fl + 9, pk - 14)); let a = -1, b = -1, run = 0, vo = 0;
  for (let t = 0; t < n; t++) { if (e[t] > th) { run++; if (run >= 4) { if (a < 0) a = t - run + 1; b = t + 1; } } else run = 0; }
  for (let t = Math.max(0, a); t < b; t++) if (f0[t]) vo++; return a < 0 || b - a < 8 || vo < 6 || pk < -52 ? null : {a, b, pk, fl, voiced: vo, th}; };

/* đặc trưng cho mô hình: 40 mel chuẩn hóa + 3 số cao độ. ref = log2 cao độ nền của người nói (bỏ trống thì lấy trung vị) */
const PAD = 18;
const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const feats = (A, seg, ref) => { const a = seg ? Math.max(0, seg.a - PAD) : 0, b = seg ? Math.min(A.n, seg.b + PAD) : A.n, n = b - a, O = new Float32Array(n * (NM + 3)), mu = new Float64Array(NM), sd = new Float64Array(NM), th = seg ? seg.th : -99; let c = 0;
  for (let t = a; t < b; t++) if (A.e[t] > th) { c++; for (let m = 0; m < NM; m++) mu[m] += A.mel[t * NM + m]; } for (let m = 0; m < NM; m++) mu[m] /= c || 1;
  let q = 0; for (let t = a; t < b; t++) if (A.e[t] > th) for (let m = 0; m < NM; m++) q += (A.mel[t * NM + m] - mu[m]) ** 2; q = Math.sqrt(q / ((c || 1) * NM)) || 1;
  const lf = []; for (let t = a; t < b; t++) if (A.f0[t]) lf.push(Math.log2(A.f0[t])); const r = ref ?? median(lf), g = new Float32Array(n); let last = -1;
  for (let i = 0; i < n; i++) { const f = A.f0[a + i]; if (f) { const v = Math.log2(f) - r; if (last < 0) g.fill(v, 0, i); else for (let j = last + 1; j < i; j++) g[j] = g[last] + (v - g[last]) * (j - last) / (i - last); g[i] = v; last = i; } } if (last >= 0) g.fill(g[last], last + 1);
  for (let i = 0; i < n; i++) { const o = i * (NM + 3); for (let m = 0; m < NM; m++) O[o + m] = Math.max(-4, (A.mel[(a + i) * NM + m] - mu[m]) / q); O[o + NM] = Math.max(-2.5, Math.min(2.5, g[i] * 3)); O[o + NM + 1] = Math.max(-2, Math.min(2, (g[Math.min(n - 1, i + 2)] - g[Math.max(0, i - 2)]) * 12)); O[o + NM + 2] = A.f0[a + i] ? 1 : 0; }
  return {n, x: O, ref: r, g, a, b}; };
const api = {SR, HOP, NM, DIM: NM + 3, PAD, analyse, speech, feats, median};
if (typeof module !== 'undefined') module.exports = api; else root.NoiFeat = api;
})(typeof self !== 'undefined' ? self : globalThis);
