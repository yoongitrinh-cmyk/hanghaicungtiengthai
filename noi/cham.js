/* Chấm phát âm. Với từng âm của từ mẫu, thay thử bằng mọi âm khác rồi so xem tiếng nói khớp với âm nào nhất
   (điểm "goodness of pronunciation" tính bằng CTC tiến và lùi). */
(root => {
const A = typeof module !== 'undefined' ? require('./am.js') : root.NoiAm, {ON, CO, VO, NB} = A, NON = ON.length, NCO = CO.length, NV = VO.length;
const gop = (R, S) => { const {n: T, C, lp} = R, tok = [], own = [], role = []; S.forEach((s, k) => A.units(s).forEach(([u, r]) => { tok.push(u); own.push(k); role.push(r); }));
  const L = tok.length, N = 2 * L + 1, P = new Float64Array(T * C); for (let i = 0; i < P.length; i++) P[i] = Math.exp(lp[i]) + 1e-7;
  const st = s => s % 2 ? tok[s >> 1] : 0, a = Array.from({length: T}, () => new Float64Array(N + 2)), b = Array.from({length: T + 1}, () => new Float64Array(N + 3)), c = new Float64Array(T); let ll = 0;
  for (let t = 0; t < T; t++) { let z = 0; for (let s = 0; s < N; s++) { let v = t ? a[t - 1][s] + (s ? a[t - 1][s - 1] : 0) + (s % 2 && s > 1 && tok[s >> 1] !== tok[(s >> 1) - 1] ? a[t - 1][s - 2] : 0) : s < 2 ? 1 : 0; v *= P[t * C + st(s)]; a[t][s] = v; z += v; } z = z || 1e-300; c[t] = z; ll += Math.log(z); for (let s = 0; s < N; s++) a[t][s] /= z; }
  for (let t = T - 1; t >= 0; t--) for (let s = 0; s < N; s++) { const v = t === T - 1 ? +(s >= N - 2) : b[t + 1][s] + b[t + 1][s + 1] + (s % 2 && s + 2 < N && tok[s >> 1] !== tok[(s >> 1) + 1] ? b[t + 1][s + 2] : 0); b[t][s] = v * P[t * C + st(s)] / c[t]; }
  const Z = a[T - 1][N - 1] + a[T - 1][N - 2]; ll += Math.log(Z + 1e-300);
  let free = 0; const dec = []; let pv = 0; for (let t = 0; t < T; t++) { let m = -1e9, k = 0; for (let q = 0; q < C; q++) if (lp[t * C + q] > m) { m = lp[t * C + q]; k = q; } free += m; if (k && k !== pv) dec.push(k); pv = k; }
  const sub = (i, q) => { const s = 2 * i + 1, l = i && tok[i - 1] !== q, r = i < L - 1 && tok[i + 1] !== q; let g = 0, z = 0; for (let t = 0; t < T; t++) { g = (g + (t ? a[t - 1][s - 1] + (l ? a[t - 1][s - 2] : 0) : i ? 0 : 1)) * P[t * C + q] / c[t]; z += g * (t < T - 1 ? b[t + 1][s + 1] + (r ? b[t + 1][s + 2] : 0) : +(i === L - 1)); } return z; };
  const del = i => { const s = 2 * i + 1, x = i && i < L - 1 && tok[i - 1] !== tok[i + 1]; if (i === L - 1) return a[T - 1][s - 1] + (i ? a[T - 1][s - 2] : 0); let z = i ? 0 : b[0][s + 2]; for (let t = 0; t < T - 1; t++) z += (a[t][s - 1] + (x ? a[t][s - 2] : 0)) * b[t + 1][s + 2]; return z; };
  const out = S.map(s => ({...s, p: {}, as: {}}));
  tok.forEach((u, i) => { const o = out[own[i]], r = role[i], pick = (E, me) => { let z = 0, k = -1, m = -1; E.forEach(([n, v]) => { z += v; if (v > m) { m = v; k = n; } }); return [(E.find(e => e[0] === me)?.[1] || 0) / (z || 1), k, m / (z || 1)]; };
    if (r === 'v') { const tn = [0, 0, 0, 0, 0], vw = new Float64Array(NV); for (let v = 0; v < NV; v++) for (let k = 0; k < 5; k++) { const z = sub(i, NB + v * 5 + k); tn[k] += z; vw[v] += z; } const zt = tn.reduce((x, y) => x + y) || 1, me = VO.indexOf(o.v), sib = me < 18 ? me ^ 1 : -1; o.tn = tn.map(x => x / zt); o.p.tone = o.tn[o.tone]; o.as.tone = o.tn.indexOf(Math.max(...o.tn)); o.p.v = vw[me] / zt; o.p.vq = (vw[me] + (sib >= 0 ? vw[sib] : 0)) / zt; o.as.v = VO[vw.indexOf(Math.max(...vw))]; }
    else if (r === 'fin') { const [p, k] = pick([...CO.map((n, j) => [n, sub(i, 1 + NON + j)]), ['', del(i)]], o.fin); o.p.fin = p; o.as.fin = k; }
    else { const [p, k] = pick([...ON.map((n, j) => [n, sub(i, 1 + j)]), ['', del(i)]], r === 'ini' ? o.ini : o.glide); o.p[r] = p; o.as[r] = k; } });
  /* vị trí từng âm tiết theo thời gian (Viterbi trên hậu nghiệm) */
  let D = new Float64Array(N).fill(-1e9), B = []; D[0] = Math.log(P[0]); D[1] = Math.log(P[tok[0]]); for (let t = 1; t < T; t++) { const d = new Float64Array(N), k = new Uint8Array(N); for (let s = 0; s < N; s++) { let m = D[s], j = 0; if (s && D[s - 1] > m) { m = D[s - 1]; j = 1; } if (s % 2 && s > 1 && tok[s >> 1] !== tok[(s >> 1) - 1] && D[s - 2] > m) { m = D[s - 2]; j = 2; } d[s] = m + Math.log(P[t * C + st(s)]); k[s] = j; } D = d; B.push(k); }
  let s = D[N - 1] > D[N - 2] ? N - 1 : N - 2; const w = S.map(() => [1e9, -1]); for (let t = T - 1; t >= 0; t--) { if (s % 2) { const k = own[s >> 1]; w[k][0] = Math.min(w[k][0], t); w[k][1] = Math.max(w[k][1], t); } if (t) s -= B[t - 1][s]; }
  w.forEach((x, k) => { const lo = k ? (w[k - 1][1] + x[0] + 1) / 2 : 0, hi = k < w.length - 1 ? (x[1] + w[k + 1][0] + 1) / 2 : T; out[k].t0 = Math.max(lo, x[0] - 3) * 3; out[k].t1 = Math.min(hi, x[1] + 5) * 3; });
  return {syl: out, gap: (free - ll) / L, ll, free, dec, T, L}; };
/* ───── quy ra phần trăm ─────
   Các mốc [xác suất, điểm] được chỉnh trên giọng người Thái thật (xem congcu/noi/hieuchinh.js): người bản ngữ phải được điểm cao,
   đọc sai một âm hay một thanh phải tụt dưới 80. */
const CAL = {"tone":[[0,5],[0.0073,28],[0.0362,62],[0.0604,80],[0.2295,90],[0.5772,97],[1,100]],"ini":[[0,5],[0.0001,28],[0.0044,62],[0.0074,80],[0.1861,90],[0.5533,97],[1,100]],"v":[[0,5],[0.0003,28],[0.0157,62],[0.0261,80],[0.2014,90],[0.5617,97],[1,100]],"fin":[[0,5],[0.0006,28],[0.0048,62],[0.008,80],[0.1866,90],[0.5536,97],[1,100]],"gap":[4.6,7.41]};
const map = (p, T) => { for (let i = 1; i < T.length; i++) if (p <= T[i][0]) { const [a, x] = T[i - 1], [b, y] = T[i]; return x + (y - x) * (p - a) / (b - a); } return 100; };
const W = {tone: .34, v: .26, ini: .25, fin: .15}, OFF = [0, -.05, .22, .05, -.14];
/* E: mức nới theo giọng mẫu, {'k.âm': hệ số, g: phần bù gap}. Âm nào chính giọng mẫu cũng bị mô hình nghe nhầm thì nới cho người học (sinh bằng congcu/noi/moc.js) */
const mark = (g, S, C = CAL, E = {}) => { const syl = g.syl.map((s0, k) => { const f = n => Math.min(1, s0.p[n] * (E[k + '.' + n] || 1)), s = {...s0, p: {...s0.p, tone: f('tone'), ini: f('ini'), gl: f('gl'), vq: f('vq'), fin: f('fin')}}, parts = [], add = (k, n, p, as, x) => parts.push({k, n, pct: Math.round(p), as, ...x});
      if (s.ini) add('ini', s.ini, map(s.p.ini, C.ini), s.as.ini); if (s.glide) add('gl', s.glide, 60 + .4 * map(s.p.gl, C.ini), s.as.gl);
      /* sai độ dài nhẹ tội hơn sai hẳn nguyên âm */
      const vq = map(s.p.vq, C.v), i = VO.indexOf(s.v), len = i < 18 && !E[k + '.len'] && s0.p.v < .25 * s0.p.vq ? (i % 2 ? 'd' : 'n') : ''; add('v', s.v, len ? Math.min(vq, 68) : vq, s.as.v, {len: len && vq >= 70 ? len : ''});
      if (s.fin) add('fin', s.fin, map(s.p.fin, C.fin), s.as.fin); const tp = map(s.p.tone, C.tone); add('tone', s.tone, /* từ một tiếng: nghe giống thanh khác hơn thì chưa đạt, trừ từ mà chính giọng mẫu cũng bị nhầm ('0.as') */ g.syl.length === 1 && s.as.tone !== s.tone && !E['0.as'] ? Math.min(tp, 60) : tp, s.as.tone);
      let z = 0, w = 0, lo = 100; for (const p of parts) if (W[p.k]) { z += W[p.k] * p.pct; w += W[p.k]; lo = Math.min(lo, p.pct); } else if (p.k === 'gl') { z += .05 * p.pct; w += .05; } const m = z / w; return {pa: s.pa, tone: s.tone, t0: s.t0, t1: s.t1, parts, pct: Math.round(lo < 78 ? Math.min(m, 44 + lo * .45) : m) /* một âm chưa đạt thì cả âm tiết chưa đạt */}; });
  const n = syl.length, mean = syl.reduce((a, s) => a + s.pct, 0) / n, low = Math.min(...syl.map(s => s.pct)), k = n < 3 ? .5 : n < 5 ? .3 : .15; let pct = mean * (1 - k) + low * k; const far = Math.max(0, Math.min(1, (g.gap - (E.g || 0) - C.gap[0]) / (C.gap[1] - C.gap[0]))); pct *= 1 - .75 * far; if (far) syl.forEach(s => { s.pct = Math.round(s.pct * (1 - .75 * far)); s.parts.forEach(p => p.pct = Math.round(p.pct * (1 - .75 * far))); });
  const nd = g.dec.filter(u => u >= NB).length; return {pct: Math.round(pct), syl, other: far > .5, extra: far > 0 && nd !== n ? nd - n : 0}; };
/* tiếng thu 16 kHz + phiên âm đúng -> điểm và nhận xét. ref: cao độ nền đã biết của người nói (log2 Hz) */
const grade = async (pcm, pa, ref, E) => { const F = root.NoiFeat, S = A.parse(pa); let mx = 0, cl = 0; for (const v of pcm) { const q = Math.abs(v); if (q > mx) mx = q; if (q > .985) cl++; } if (cl > pcm.length * .02) return {why: 'ngat'}; if (mx < .004) return {why: 'im'};
  const q = F.analyse(pcm), seg = F.speech(q); if (!seg) return {why: 'im'}; if (seg.b - seg.a < 9 + S.length * 5) return {why: 'ngan'}; const lf = []; for (let t = seg.a; t < seg.b; t++) if (q.f0[t]) lf.push(Math.log2(q.f0[t])); const med = F.median(lf), est = med - S.reduce((a, s) => a + OFF[s.tone], 0) / S.length, base = ref && Math.abs(ref - est) < .5 ? ref : est;
  const f = F.feats(q, seg, base), r = await root.NoiNet.run(f.x, f.n), g = gop(r, S), o = mark(g, S, CAL, E);
  o.syl.forEach(s => { const a = f.a + Math.round(s.t0), b = Math.min(f.b, f.a + Math.round(s.t1)), P = []; for (let t = a; t < b; t++) if (q.f0[t]) P.push([t, (Math.log2(q.f0[t]) - base) * 12]); if (P.length > 3) { const x0 = P[0][0], w = Math.max(1, P.at(-1)[0] - x0), sm = P.map((p, i) => { const u = P.slice(Math.max(0, i - 2), i + 3); return [(p[0] - x0) / w, F.median(u.map(v => v[1]))]; }), st = Math.max(1, sm.length / 24); s.curve = []; for (let i = 0; i < sm.length; i += st) s.curve.push(sm[Math.floor(i)]); } });
  return {...o, ref: est, gap: g.gap, raw: g}; };
const api = {gop, mark, grade, CAL};
if (typeof module !== 'undefined') module.exports = api; else root.NoiCham = api;
})(typeof self !== 'undefined' ? self : globalThis);
