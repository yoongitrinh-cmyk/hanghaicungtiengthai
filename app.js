{
/* ═════════ TIỆN ÍCH ═════════ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), ov = $('#ov');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const les = id => LESSONS[id - 1], week = n => WEEKS[n - 1];
const col = w => `--c:${week(w).col};--d:${week(w).deep}`;
const KIND = {chu: 'Chữ và âm', tu: 'Từ vựng', cau: 'Giao tiếp'};
const SKILL = {nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết'};

/* ═════════ THANH ĐIỆU ═════════ */
const TONE = [
  {n: 'ngang', c: '#6E9FC4', d: 'M2 9L18 10', big: 'M10 34C40 34 70 36 110 38', eg: 'คา', pa: 'khaa', vi: 'mắc kẹt'},
  {n: 'thấp', c: '#8E7CC3', d: 'M2 9Q9 13 18 14', big: 'M10 40C36 48 70 54 110 56', eg: 'ข่า', pa: 'khàa', vi: 'riềng'},
  {n: 'rơi', c: '#E0726F', d: 'M2 5Q8 0 11 5T18 14', big: 'M10 20C34 2 54 6 70 26S96 52 110 57', eg: 'ค่า', pa: 'khạa', vi: 'giá trị'},
  {n: 'cao', c: '#E2953B', d: 'M2 8Q10 8 18 2', big: 'M10 28C50 28 80 20 110 6', eg: 'ค้า', pa: 'kháa', vi: 'buôn bán'},
  {n: 'lên', c: '#3F9F7F', d: 'M2 10Q8 17 12 11T18 2', big: 'M10 42C34 62 58 58 74 38S98 12 110 7', eg: 'ขา', pa: 'khảa', vi: 'cái chân'}];
const MARK = ['', '\u0300', '\u0323', '\u0301', '\u0309'];
const toneOf = s => { const n = s.normalize('NFD'); const i = MARK.findIndex((m, k) => k && n.includes(m)); return i < 0 ? 0 : i; };
const retone = (s, t) => { let n = s.normalize('NFD').replace(/[\u0300\u0301\u0309\u0323]/g, '').normalize('NFC'); const i = n.search(/[aăâeêioôơuư]/i); return i < 0 ? s : (n.slice(0, i) + (n[i].normalize('NFD') + MARK[t]).normalize('NFC') + n.slice(i + 1)); };
/* phiên âm kèm nét cao độ ngay dưới từng tiếng: dấu chỉ là gợi ý, nét mới là đường giọng thật */
const paT = pa => pa.replace(/[^-\s,.!?;:…"“”()/·]+/g, x => { const t = TONE[toneOf(x)]; return `<span class="sy">${x}<svg viewBox="0 0 20 16" preserveAspectRatio="none" aria-hidden="true"><path d="${t.d}" fill="none" stroke="${t.c}" stroke-width="3" stroke-linecap="round"/></svg></span>`; });
const paH = (pa, c = '') => `<span class="pa ${c}">${paT(pa)}</span>`;
/* chữ Thái nằm lẫn trong lời giảng: phóng to và giãn dòng để dấu trên, dấu dưới không bị khuất */
const thx = h => h.replace(/(<[^>]*>)|[◌\u0E00-\u0E7F]+(?:[ ][◌\u0E00-\u0E7F]+)*/g, (m, t) => t ? t : `<span lang="th" class="ti">${m}</span>`);

/* ═════════ TỪ ĐIỂN ═════════ */
const WORDS = [], WMAP = {};
LESSONS.forEach(l => l.items.forEach(i => {
  if (WMAP[i.th]) { const w = WMAP[i.th]; w.les.includes(l.id) || w.les.push(l.id); w.pic ||= i.pic; if (!w.vi.includes(i.vi) && !i.vi.includes(w.vi.split(/[;(]/)[0].trim())) w.all += '; ' + i.vi; return; }
  WORDS.push(WMAP[i.th] = {...i, all: i.vi, les: [l.id]});
}));

/* ═════════ LƯU TIẾN ĐỘ ═════════ */
const KEY = 'tiengthai.voicon.v1', EXKEY = 'tiengthai.voicon.dethi';
const blank = () => ({v: 1, ep: 0, les: {}, ex: [], days: {}, wr: {}, fav: {}, sp: {}, vt: {}, ng: {}, dc: {}, set: {}}); /* ng, dc: bài nghe, bài đọc -> [% cao nhất, lúc làm, số lần]; vt: chữ -> [điểm tô, điểm tự viết, lúc viết, số lần]; sp: câu -> [điểm nói cao nhất, lúc đọc, số lần] */
const num = (x, a, b) => Math.min(b, Math.max(a, +x || 0));
const clean = o => { /* chỉ nhận đúng kiểu dữ liệu */
  const s = blank(); if (!o || typeof o !== 'object') return s; s.ep = +o.ep || 0;
  for (const k in o.les || {}) if (les(+k)) s.les[+k] = {s: num(o.les[k].s, 0, 3), b: num(o.les[k].b, 0, 100), n: num(o.les[k].n, 0, 1e5)};
  s.ex = (Array.isArray(o.ex) ? o.ex : []).filter(e => e && +e.t && (e.k === 'all' || week(+e.k))).map(e => ({t: +e.t, k: e.k === 'all' ? 'all' : +e.k, ok: num(e.ok, 0, 99), n: num(e.n, 1, 99), p: num(e.p, 0, 100), d: num(e.d, 0, 1e6), ...(e.sk && typeof e.sk === 'object' ? {sk: Object.fromEntries(Object.keys(SKILL).filter(k => Array.isArray(e.sk[k])).map(k => [k, [num(e.sk[k][0], 0, 99), num(e.sk[k][1], 1, 99)]]))} : {})})).sort((a, b) => a.t - b.t).slice(-200);
  for (const k in o.days || {}) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.days[k] = num(o.days[k], 0, 1e5);
  for (const f of ['wr', 'fav']) for (const k in o[f] || {}) if (WMAP[k] && Array.isArray(o[f][k])) s[f][k] = [num(o[f][k][0], 0, 99), +o[f][k][1] || 0];
  for (const k in o.sp || {}) if (AUDIO_INDEX[k] !== undefined && Array.isArray(o.sp[k])) s.sp[k] = [num(o.sp[k][0], 0, 100), +o.sp[k][1] || 0, num(o.sp[k][2], 0, 1e4)];
  for (const k in o.vt || {}) if ((VNET[k] || VTU[k]) && Array.isArray(o.vt[k])) s.vt[k] = [num(o.vt[k][0], 0, 100), num(o.vt[k][1], 0, 100), +o.vt[k][2] || 0, num(o.vt[k][3], 0, 1e4)];
  for (const f of ['ng', 'dc']) for (const k in o[f] || {}) if (ND_OK(k, f) && Array.isArray(o[f][k])) s[f][k] = [num(o[f][k][0], 0, 100), +o[f][k][1] || 0, num(o[f][k][2], 0, 1e4)];
  if (o.set) { s.set = {...(o.set.goi === undefined ? {} : {goi: !!o.set.goi}), mute: !!o.set.mute, voice: o.set.voice === 'tb' ? 'tb' : 'san'}; if (o.set.f0 > 5.8 && o.set.f0 < 9) s.set.f0 = +o.set.f0; }
  return s; };
const merge = (a, b) => { a = clean(a); b = clean(b); if (a.ep !== b.ep) return a.ep > b.ep ? a : b;
  const s = clean(a);
  for (const k in b.les) { const x = s.les[k], y = b.les[k]; s.les[k] = x ? {s: Math.max(x.s, y.s), b: Math.max(x.b, y.b), n: Math.max(x.n, y.n)} : y; }
  const seen = new Set(s.ex.map(e => e.t)); s.ex = [...s.ex, ...b.ex.filter(e => !seen.has(e.t))].sort((p, q) => p.t - q.t).slice(-200);
  for (const k in b.days) s.days[k] = Math.max(s.days[k] || 0, b.days[k]);
  for (const f of ['wr', 'fav']) for (const k in b[f]) if (!s[f][k] || b[f][k][1] > s[f][k][1]) s[f][k] = b[f][k];
  for (const f of ['sp', 'vt', 'ng', 'dc']) for (const k in b[f]) { const x = s[f][k], y = b[f][k]; s[f][k] = x ? x.map((v, i) => Math.max(v, y[i])) : y; }
  return s; };
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
let S = blank(), cloud = 'may'; /* may: máy này, mây: đã đồng bộ */
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch {}
let ref = null, remote = null, busy = false;
const sync = async () => {
  if (!ref || remote === null || busy) return;
  const {set, ...mine} = merge(S, remote), {set: _, ...theirs} = clean(remote);
  if (canon(mine) === canon(theirs)) { cloud = 'mây'; return; }
  busy = true; const out = JSON.parse(JSON.stringify(merge(S, remote)));
  try { await ref.set(out); remote = out; cloud = 'mây'; } catch { cloud = 'may'; busy = false; return; }
  busy = false; sync();
};
let st; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} chips(); clearTimeout(st); st = setTimeout(sync, 900); };
(async () => { try {
  const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user'); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  const r = db.doc(`data/users/${id}/progress`);
  r.onSnapshot(s => { if (s.metadata?.fromCache && remote === null && !s.exists) return; if (!s.metadata?.fromCache || remote !== null) ref = r;
    if (s.metadata?.fromCache) return; remote = s.exists ? s.data() : {};
    const before = canon(S), keep = S.set; S = merge(S, remote); S.set = keep; if (canon(S) !== before) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} chips(); if (ov.hidden) route(true); } sync(); }, () => { cloud = 'may'; });
} catch {} })();

const bestEx = k => S.ex.filter(e => e.k === k).reduce((m, e) => Math.max(m, e.p), -1);
const starsOf = p => p >= 80 ? 3 : p >= 60 ? 2 : p >= 40 ? 1 : 0;
const EXAMS = [...WEEKS.map(w => w.n), 'all'];
const MAXSTAR = LESSONS.length * 3 + EXAMS.length * 3;
const total = () => Object.values(S.les).reduce((a, l) => a + l.s, 0) + EXAMS.reduce((a, k) => a + starsOf(bestEx(k)), 0);
const streak = () => { let n = 0, d = new Date(); if (!S.days[day(d)]) d.setDate(d.getDate() - 1); while (S.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const nextLes = () => LESSONS.find(l => !S.les[l.id]?.n) || LESSONS.find(l => S.les[l.id].s < 3) || LESSONS[0];
const wrong = () => Object.keys(S.wr).filter(k => S.wr[k][0] > 0);
const mark = (th, bad) => { if (!WMAP[th]) return; const c = S.wr[th]?.[0] || 0; if (bad) S.wr[th] = [Math.min(9, c + 1), Date.now()]; else if (c) S.wr[th] = [c - 1, Date.now()]; };
const earn = n => { const k = day(); S.days[k] = (S.days[k] || 0) + Math.max(1, n); };

/* ═════════ ÂM THANH ═════════ */
let ac; const tone = (f, t = 0, d = .14, type = 'sine', v = .16, to) => { if (S.set.mute) return; try {
  ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.state === 'suspended' && ac.resume();
  const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); to && o.frequency.exponentialRampToValueAtTime(to, n + d);
  g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .02); } catch {} };
const sfx = {
  tap: () => tone(620, 0, .07, 'triangle', .1, 820), pop: () => tone(420, 0, .1, 'sine', .22, 1300),
  ok: () => { tone(784, 0, .12, 'triangle'); tone(1175, .09, .22, 'triangle'); }, no: () => { tone(300, 0, .16, 'triangle', .13, 220); tone(220, .13, .22, 'triangle', .12, 165); },
  star: i => { const f = [784, 988, 1319][i]; tone(f, 0, .4, 'triangle', .2); tone(f * 2, .04, .35, 'sine', .1); tone(f * 3, .09, .3, 'sine', .05); },
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone(f, i * .11, .28, 'triangle', .15); tone(f / 2, i * .11, .24, 'sine', .09); }),
  aww: () => [440, 392, 349].forEach((f, i) => tone(f, i * .18, .3, 'triangle', .12)) };
/* Giọng Thái: mặc định dùng giọng kèm theo trang (đã kiểm từng từ), ai thích thì đổi sang giọng cài sẵn trong máy */
let voice = null; const findVoice = () => { try { voice = speechSynthesis.getVoices().filter(v => /^th/i.test(v.lang)).sort((a, b) => /natural|online|premium|enhanced|google/i.test(b.name) - /natural|online|premium|enhanced|google/i.test(a.name))[0] || null; } catch {} };
findVoice(); try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch {}
const packs = {}, clips = {}; window.AUDIO_PACK = (n, o) => Object.assign(clips, o);
const loadPack = n => packs[n] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `audio/p${n}.js`; s.onload = ok; s.onerror = () => { delete packs[n]; no(); }; document.head.append(s); });
let cur = null, turn = 0;
const hush = () => { turn++; cur?.pause(); cur = null; try { speechSynthesis.cancel(); } catch {} $$('.dang').forEach(e => e.classList.remove('dang')); };
const clip = async (th, slow, my) => { const n = AUDIO_INDEX[th]; if (n === undefined) return; await loadPack(n); if (my !== turn || !clips[th]) return;
  const b = Uint8Array.from(atob(clips[th]), c => c.charCodeAt(0)), u = URL.createObjectURL(new Blob([b], {type: 'audio/mpeg'}));
  await new Promise(r => { const a = cur = new Audio(u); a.playbackRate = slow ? .68 : 1; a.onended = a.onerror = a.onpause = () => { URL.revokeObjectURL(u); r(); }; a.play().catch(r); }); };
const say = async (th, slow = false, btn, g) => { hush(); const my = turn; btn?.classList.add('dang');
  try { if (voice && (S.set.voice === 'tb' || AUDIO_INDEX[th] === undefined)) await new Promise((ok, no) => {
      const u = new SpeechSynthesisUtterance(th.replace(/ๆ/g, 'ๆ ')); u.voice = voice; u.lang = 'th-TH'; u.rate = slow ? .5 : .85; if (g === 'm') u.pitch = .7; let on = false;
      u.onstart = () => on = true; u.onend = ok; u.onerror = e => /interrupt|cancel/.test(e.error) ? ok() : no(); speechSynthesis.speak(u); setTimeout(() => { if (!on) { my === turn && speechSynthesis.cancel(); no(); } }, 1600); });
    else await clip(th, slow, my);
  } catch { if (my === turn) await clip(th, slow, my).catch(() => {}); }
  btn?.classList.remove('dang'); };
const playUrl = u => { hush(); const a = cur = new Audio(u); a.play().catch(() => {}); };
const that = th => AUDIO_THAT.has(th); /* từ do người Thái thật thu âm */
const loa = (th, cls = '') => `<button class="ico loa ${that(th) ? 'that' : ''} ${cls}" data-say="${esc(th)}" aria-label="Nghe${that(th) ? ', người Thái đọc' : ''}">${ICON.loa}</button>`;
const cham = th => `<button class="ico loa cham" data-say="${esc(th)}" data-slow="1" aria-label="Nghe chậm">${ICON.cham}</button>`;

/* ═════════ HIỆU ỨNG HẠT ═════════ */
const fx = $('#fx'), cx = fx.getContext('2d'); let bits = [], run = false;
const PAL = ['#FF9DBB', '#FFD75E', '#9BDCBF', '#9CCBF0', '#CBB4EC', '#FFB98A'];
const draw = () => { const w = fx.width = innerWidth, h = fx.height = innerHeight; bits = bits.filter(b => b.y < h + 30 && b.l > 0);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += b.g; b.vx *= .985; b.r += b.vr; b.l -= b.f; cx.save(); cx.globalAlpha = Math.min(1, b.l * 3); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.beginPath();
    if (b.k === 0) cx.rect(-b.s / 2, -b.s / 3, b.s, b.s * .66); else if (b.k === 1) cx.arc(0, 0, b.s / 2, 0, 7); else if (b.k === 2) for (let i = 0; i < 10; i++) { const q = i % 2 ? b.s * .3 : b.s * .7, a = i * Math.PI / 5; cx.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } else { const s = b.s * .6; cx.moveTo(0, s); cx.bezierCurveTo(-s * 1.6, -s * .2, -s * .7, -s * 1.3, 0, -s * .4); cx.bezierCurveTo(s * .7, -s * 1.3, s * 1.6, -s * .2, 0, s); }
    cx.fill(); cx.restore(); }
  if (bits.length) requestAnimationFrame(draw); else { run = false; cx.clearRect(0, 0, w, h); } };
const burst = (x, y, n = 10, v = 5, g = .18, f = .022) => { if (calm) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = v * (.4 + Math.random()); bits.push({x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - v * .4, g, r: a, vr: (Math.random() - .5) * .3, s: 8 + Math.random() * 9, c: PAL[Math.random() * 6 | 0], k: Math.random() * 4 | 0, l: 1, f}); } if (!run) { run = true; requestAnimationFrame(draw); } };
const fade = () => bits.forEach(b => { b.l = Math.min(b.l, .3); b.f = .03; });
const rain = () => { for (let i = 0; i < 7; i++) setTimeout(() => { if (ov.hidden) return; burst(innerWidth * Math.random(), innerHeight * .15, 26, 9, .13, .007); }, i * 260); };

/* ═════════ KHUNG TRANG ═════════ */
const NAV = [['nha', '<i>Trang chủ</i><i>Nhà</i>', 'nha'], ['bai-hoc', '<i>Bài học</i><i>Bài</i>', 'bai'], ['chu-cai', '<i>Chữ cái</i><i>Chữ</i>', 'chu'], ['tu-vung', '<i>Từ vựng</i><i>Từ</i>', 'tu'], ['luyen-nghe', '<i>Luyện nghe</i><i>Nghe</i>', 'nghe'], ['luyen-noi', '<i>Luyện nói</i><i>Nói</i>', 'noi'], ['luyen-doc', '<i>Luyện đọc</i><i>Đọc</i>', 'doc'], ['tap-viet', '<i>Tập viết</i><i>Viết</i>', 'but'], ['luyen-tap', '<i>Trò chơi</i><i>Chơi</i>', 'choi'], ['de-thi', '<i>Thi tuần</i><i>Thi</i>', 'thi'], ['thanh-tich', 'Thành tích', 'cup']];
$('#logo').innerHTML = voi('happy');
$('#nav').innerHTML = NAV.map(([h, t, i]) => `<a href="#${h}">${ICON[i]}<span>${t}</span></a>`).join('');
$('#foot').innerHTML = `<p><b lang="th">สู้ๆ</b> (sụu-sụu) nghĩa là “cố lên!”. Mỗi ngày một bài, Voi Con luôn ở đây chờ bạn.</p><p>Tranh minh họa: Fluent Emoji của Microsoft (MIT). Giọng mẫu: ${AUDIO_THAT.size} từ do người Thái thu âm trong bộ Common Voice (CC0), còn lại là giọng máy VachanaTTS (MIT) và OmniVoice (k2-fsa), đã kiểm bằng hai bộ nghe riêng. Nét chữ mẫu: tự dựng từ phông Noto Sans Thai Looped (OFL). Bộ chấm phát âm: tự huấn luyện từ bộ TSync-2 của NECTEC (CC BY-NC-SA 3.0 TH) và bộ FLEURS tiếng Thái của Google (CC BY 4.0). Chỉ dùng để học, không dùng để bán.</p>`;
const chips = () => { $('#streak').innerHTML = pic('fire') + streak(); $('#stars').innerHTML = star(true) + total(); $('#mute').innerHTML = S.set.mute ? ICON.off : ICON.on; };

/* ═════════ TRANG CHỦ ═════════ */
const wStars = n => LESSONS.filter(l => l.w === n).reduce((a, l) => a + (S.les[l.id]?.s || 0), 0) + starsOf(bestEx(n));
const home = () => { const n = nextLes(), fresh = !Object.keys(S.les).length, d0 = new Date(); d0.setDate(d0.getDate() - (d0.getDay() + 6) % 7);
  return `<section class="hero"><div class="wrap"><h1>Học tiếng Thái cùng Voi Con</h1><p>Từ con số 0, đủ bốn kĩ năng nghe, nói, đọc, viết: ${LESSONS.length} bài ngắn trong ${WEEKS.length} tuần, luyện tập có chấm điểm và đề thi ba sao mỗi tuần.</p>
  <a class="btn" href="#bai-${n.id}">${fresh ? 'Bắt đầu bài đầu tiên' : 'Học tiếp bài ' + n.id}</a></div>${scene()}
  <button id="chao" aria-label="Voi Con nói xin chào"><span class="noi" lang="th">สวัสดี!<small>bấm vào mình đi</small></span>${voi('hi')}</button></section>
  <div class="wrap"><section class="today">
    <div class="card"><h2>${fresh ? 'Bài đầu tiên của bạn' : 'Bài hôm nay'}</h2><p><b>Bài ${n.id}. ${n.t}</b><br>${n.goal}.</p><a class="btn w" href="#bai-${n.id}">Vào học</a></div>
    <div class="card"><h2>${streak() ? streak() + ' ngày liên tiếp' : 'Chuỗi ngày học'}</h2><div class="days">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t, i) => { const d = new Date(d0); d.setDate(d.getDate() + i); const k = day(d); return `<span class="${k === day() ? 'now' : ''}"><i>${S.days[k] ? pic('cherry-blossom') : ''}</i>${t}</span>`; }).join('')}</div><p class="mut">Làm xong một lượt luyện tập là hoa nở.</p></div>
    <div class="card"><h2>Đề thi tuần ${n.w}</h2><p>${exLen(n.w)} câu, đủ nghe nói đọc viết, trộn từ tất cả bài đã học. Đúng từ 80% là đủ 3 sao!</p>${stars3(starsOf(bestEx(n.w)))}<button class="btn m" data-exam="${n.w}">Làm đề thi</button></div></section>
  <section class="sec"><h2>Luyện bốn kĩ năng</h2><div class="kn4b">${(([a, b, c, d]) => [['luyen-nghe', 'headphone', 'Nghe', 'Tập tai với giọng Thái rồi nghe hiểu 20 đoạn nói chuyện.', `${a}/${b} bài đạt`, '#CBE6FA', '#8CC1E8'], ['luyen-noi', 'speaking-head', 'Nói', 'Đọc to, Voi Con chấm từng âm từng thanh.', `${SP.count()[0]} câu đạt`, '#FFD3DF', '#F4A3BB'], ['luyen-doc', 'open-book', 'Đọc', 'Tập đánh vần rồi đọc biển báo, thực đơn, truyện ngắn.', `${c}/${d} bài đạt`, '#E6D9F7', '#B99FE0'], ['tap-viet', 'writing-hand', 'Viết', 'Cầm bút viết theo nét mẫu, viết tay mới nhớ chữ.', `${VT.count()[0]}/44 phụ âm`, '#CDEFE0', '#8FD0AE']])(ND.count()).map(([h, i, t, p, n, c, d]) => `<a href="#${h}" style="--c:${c};--d:${d}">${pic(i)}<h3>${t}</h3><p>${p}</p><b>${n}</b></a>`).join('')}</div>
  <div class="row" style="margin-top:20px"><a class="pill" href="#tu-vung">Từ vựng cả khóa</a><a class="pill" href="#luyen-tap">Trò chơi ôn từ</a><button class="pill" data-paq>Phiên âm đọc sao?</button></div></section>
  <section class="sec"><div class="row sp"><h2>${WEEKS.length} tuần vòng quanh nước Thái</h2><a class="pill" href="#bai-hoc">Xem cả bản đồ</a></div>
  <div class="weeks">${WEEKS.map(w => `<a class="week" href="#tuan-${w.n}" style="${col(w.n)}"><small>Tuần ${w.n}</small><h3>${w.name}</h3><p>${w.sub}</p><span class="s">${star(true)}${wStars(w.n)}/18</span>${pic(w.art)}</a>`).join('')}</div></section>
  <section class="sec"><h2>Học thế nào cho nhớ lâu?</h2><div class="how">
   ${[['headphone', 'Nghe trước', 'Bấm loa, nhại theo thật to. Nút hình ốc sên là đọc chậm.'], ['books', 'Đọc bài', 'Mỗi bài chừng 10 phút: giải thích, từ vựng, mẫu câu.'], ['speaking-head', 'Đọc to lên', 'Bấm micro cạnh từ bất kỳ, xem mình đọc đúng bao nhiêu phần trăm.'], ['trophy', 'Thi cuối tuần', 'Làm đề tuần, xem lại câu sai, gom đủ sao mở sticker.']].map(([i, h, p]) => `<div>${pic(i)}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section></div>`; };

/* ═════════ BẢN ĐỒ BÀI HỌC ═════════ */
let kind = '';
const nodeArt = l => l.letters ? `<span class="g" lang="th">${[...l.letters][l.id === 12 ? 6 : 0]}</span>` : pic({1: 'musical-notes', 2: 'folded-hands', 4: 'crab', 5: 'waving-hand', 6: 't:๑๒๓', 8: 'bird', 9: 'house-with-garden', 10: 'teacher', 13: 'steaming-bowl', 14: 'bubble-tea', 15: 'clipboard', 16: 'lotus', 17: 'cat-face', 18: 'artist-palette', 19: 'coin', 20: 'handbag', 21: 't:◌้', 22: 't:◌่', 23: 'pineapple', 24: 'elephant', 25: 'books', 26: 'spiral-calendar', 27: 'alarm-clock', 28: 'sunrise', 29: 'person-walking', 30: 'thinking-face', 31: 'auto-rickshaw', 32: 'world-map', 33: 'umbrella-with-rain-drops', 34: 'giraffe', 35: 't:หม', 36: 'ear', 37: 'smiling-face-with-hearts', 38: 'star-struck', 39: 'sos-button', 40: 'open-book', 41: 'health-worker', 42: 'telephone-receiver', 43: 'spiral-calendar', 44: 'birthday-cake', 45: 'house', 46: 'package', 47: 't-shirt', 48: 'headphone', 49: 'handshake', 50: 'party-popper'}[l.id]);
const map = () => { const nx = nextLes().id;
  return `<div class="wrap band"><h1>Bản đồ bài học</h1><p style="margin-top:8px">Đi lần lượt từ tuần 1. Mỗi chặng có 5 bài và một đề thi. Bài nào cũng mở sẵn, bạn muốn nhảy cóc cũng được.</p>
  <div class="tools">${[['', 'Tất cả'], ...Object.entries(KIND)].map(([k, t]) => `<button class="pill" data-kind="${k}" aria-pressed="${kind === k}">${t}</button>`).join('')}</div></div>
  ${WEEKS.map(w => { const L = LESSONS.filter(l => l.w === w.n && (!kind || l.k === kind)); return !L.length ? '' : `<section class="tuan" id="t${w.n}" style="${col(w.n)};--p:${w.n > 1 ? week(w.n - 1).col : 'transparent'}"><div class="wrap"><div class="hd">${pic(w.art)}<div><b>Tuần ${w.n}</b><h2>${w.name}</h2><p>${w.sub}</p></div></div>
  <div class="path">${L.map(l => { const s = S.les[l.id]; return `<a class="node ${s?.n ? 'done' : ''} ${l.id === nx ? 'next' : ''}" href="#bai-${l.id}">${l.id === nx ? '<em>Học ở đây</em>' : ''}<span class="o">${nodeArt(l)}</span>${stars3(s?.s || 0)}<span><small>Bài ${l.id}</small>${l.t}</span></a>`; }).join('')}
  ${kind ? '' : `<a class="node thi" href="#de-thi" data-exam="${w.n}"><span class="o">${pic('memo')}</span>${stars3(starsOf(bestEx(w.n)))}<span>Đề thi tuần ${w.n}</span></a>`}</div></div></section>`; }).join('')}`; };

/* ═════════ TRANG BÀI HỌC ═════════ */
const micBtn = th => { const b = S.sp[th]?.[0]; return `<button class="ico mi ${b >= 80 ? 'g' : b ? 'y' : ''}" data-noi="s:${esc(th)}" aria-label="Luyện nói${b ? ', cao nhất ' + b + '%' : ''}">${ICON.mic}${b ? `<small>${b}</small>` : ''}</button>`; };
const wordCard = w => `<div class="word" role="button" tabindex="0" data-say="${esc(w.th)}"><span class="p ${that(w.th) ? 'that' : ''}">${pic(w.pic) || `<span class="g" lang="th">${w.th.replace(/^[เแโไใ]/, '')[0]}</span>`}</span><span><b lang="th">${w.th}</b>${paH(w.pa)}<span class="v">${w.all || w.vi}</span></span><button class="ico tim" data-fav="${esc(w.th)}" aria-pressed="${!!S.fav[w.th]?.[0]}" aria-label="Lưu từ này">${ICON.tim}</button><span class="wb">${loa(w.th)}${cham(w.th)}${micBtn(w.th)}</span></div>`;
const CO = {ฃ: 'ฃ là chữ cổ: tiếng Thái ngày nay không còn từ nào dùng. Từ ขวด (cái chai) giờ viết bằng ข.', ฅ: 'ฅ là chữ cổ: tiếng Thái ngày nay không còn từ nào dùng. Từ คน (người) giờ viết bằng ค.'};
const letCard = l => `<button class="let c${l.cls} ${CO[l.ch] ? 'cu' : ''}" data-let="${l.ch}"><b lang="th">${l.ch}</b><span>${l.pa}</span><small>${l.vi}</small>${CO[l.ch] ? '<em>chữ cổ, không dùng nữa</em>' : ''}</button>`;
const vowCard = v => `<button class="let c${v.g}" data-vow="${VOWELS.indexOf(v)}"><b lang="th">${v.f}</b><span>${v.pa}</span><small lang="vi">${v.exPa}: ${v.exVi}</small></button>`;
const line = (th, pa, vi, who, r) => `<div class="ln ${r ? 'r' : ''}">${loa(th)}<div>${who ? `<span class="w">${who}</span>` : ''}<b lang="th">${th}</b>${paH(pa)}<br><span class="v">${vi}</span></div>${micBtn(th)}</div>`;
const toneRow = () => `<div class="tones">${TONE.map(t => `<button class="tone" data-say="${t.eg}"><svg viewBox="0 0 120 64" fill="none"><path d="M6 34H114" stroke="#F3DCE4" stroke-width="2" stroke-dasharray="3 6"/><path d="${t.big}" stroke="${t.c}" stroke-width="8" stroke-linecap="round"/></svg><b lang="th">${t.eg}</b><span class="pa">${t.pa}</span><span>thanh <b style="font:700 16px var(--fun)">${t.n}</b><br>${t.vi}</span></button>`).join('')}</div>`;
const CHE = () => [['pa', 'Che phiên âm'], ['vi', 'Che nghĩa']].map(([k, t]) => `<button class="pill" data-hide="${k}" aria-pressed="${app.classList.contains('hide-' + k)}">${t}</button>`).join('');
const lesson = id => { const l = les(id), w = week(l.w), s = S.les[id], pv = les(id - 1), nx = les(id + 1); let spk = [];
  return `<article style="${col(l.w)}"><header class="lh"><div class="wrap in"><div><a class="crumb" href="#tuan-${l.w}">Tuần ${l.w}: ${w.name}</a><h1>Bài ${id}. ${l.t}</h1><div class="t" lang="th">${l.th}</div><p>${l.goal}.</p><div class="row"><button class="btn w" data-quiz="${id}">${s?.n ? 'Luyện tập lại' : 'Luyện tập'}</button><span class="bon"><button class="btn y" data-nbai="${id}">${ICON.nghe}Nghe</button><button class="btn y" data-noi="l:${id}">${ICON.mic}Nói</button><button class="btn y" data-dbai="${id}">${ICON.doc}Đọc</button><button class="btn y" data-vbai="${id}">${ICON.but}Viết</button></span>${s?.n ? stars3(s.s) + `<b>cao nhất ${s.b}%</b>` : ''}</div>${(([a, b]) => a ? `<p style="margin:12px 0 0">Đã nói đạt <b>${a}/${b}</b> câu${VT.prog(l)[0] ? `, viết đạt <b>${VT.prog(l).join('/')}</b> chữ và từ` : ''} của bài.</p>` : VT.prog(l)[0] ? `<p style="margin:12px 0 0">Đã viết đạt <b>${VT.prog(l).join('/')}</b> chữ và từ của bài.</p>` : '')(SP.prog(l))}</div><div class="art">${nodeArt(l)}</div></div></header>
  <div class="wrap"><section class="sec say">${voi('happy')}<div class="bub">${l.intro.map(p => `<p>${thx(p)}</p>`).join('')}</div></section>
  ${id === 1 ? `<section class="sec"><h2>Bấm để nghe 5 thanh</h2><p style="margin:6px 0 16px">Cùng một âm “khaa”, chỉ khác giọng lên xuống.</p>${toneRow()}</section>` : ''}
  ${l.letters ? `<section class="sec"><div class="row sp"><h2>${[...l.letters].length} chữ của bài</h2><button class="pill" data-viet="${[...l.letters].join('|')}">${ICON.but.replace('<svg', '<svg width="22"')}Tập viết</button></div><div class="abc">${[...l.letters].map(c => letCard(LETTERS.find(x => x.ch === c))).join('')}</div></section>` : ''}
  ${l.vowels ? `<section class="sec"><div class="row sp"><h2>Nguyên âm của bài</h2><button class="pill" data-viet="${VT.five(VOWELS.filter(v => v.g === l.vowels).map(v => v.say), 9).join('|')}">${ICON.but.replace('<svg', '<svg width="22"')}Tập viết</button></div><div class="abc" style="margin-top:14px">${VOWELS.filter(v => v.g === l.vowels).map(vowCard).join('')}</div></section>` : ''}
  ${l.table ? `<section class="sec">${l.id === 16 ? '' : '<h2>Bảng tóm tắt</h2>'}<div class="scroll" style="margin-top:14px"><div style="min-width:min(100%,680px);width:100%">${l.table.replace(/<span class="pa">([^<]+)<\/span>/g, (m, x) => paH(x))}</div></div></section>` : ''}
  <section class="sec"><div class="row sp"><h2>${l.items.length} từ trong bài</h2><div class="row"><button class="pill" data-paq>Phiên âm đọc sao?</button>${CHE()}</div></div><div class="words">${l.items.map(i => wordCard({...i})).join('')}</div></section>
  ${l.sents.length ? `<section class="sec"><div class="row sp"><h2>Mẫu câu</h2><div class="row">${CHE()}</div></div><div class="lines two" style="margin-top:14px">${l.sents.map(x => line(x.alts[0].join(''), x.pa, x.vi)).join('')}</div></section>` : ''}
  ${l.dialog.length ? `<section class="sec"><div class="row sp"><h2>${id === 40 ? 'Đoạn văn' : 'Hội thoại'}</h2><div class="row">${CHE()}<button class="pill" data-all="${id}">Nghe cả đoạn</button></div></div><div class="lines ${id === 40 ? '' : 'chat'}">${l.dialog.map(d => { spk.includes(d.who) || spk.push(d.who); return line(d.th, d.pa, d.vi, id === 40 ? '' : d.who, id !== 40 && spk.indexOf(d.who) % 2); }).join('')}</div></section>` : ''}
  <section class="sec tip">${pic('light-bulb')}<p><b>Bí kíp:</b> ${thx(l.tip)}</p></section>
  <section class="go" style="margin-top:96px">${voi('cheer')}<h2>Sẵn sàng kiếm sao chưa?</h2><p>10 câu nhanh. Đúng từ 8 câu trở lên là đủ 3 sao. Rồi đọc to các từ của bài để luyện miệng nữa nhé.</p><div class="row" style="justify-content:center"><button class="btn" data-quiz="${id}">Luyện tập ngay</button><button class="btn y" data-noi="l:${id}">${ICON.mic}Luyện nói</button></div></section>
  <nav class="row sp" style="margin-top:28px" aria-label="Bài trước, bài sau">${pv ? `<a class="pill" href="#bai-${id - 1}">Bài ${id - 1}. ${pv.t}</a>` : '<span></span>'}${nx ? `<a class="pill" href="#bai-${id + 1}">Bài ${id + 1}. ${nx.t}</a>` : ''}</nav></div></article>`; };

/* ═════════ CHỮ CÁI ═════════ */
let tab = 'm h l', CN = {m: 'trung', h: 'cao', l: 'thấp'};
const HIEM = (R => `<section class="sec"><h2>Nguyên âm hiếm gặp</h2><p style="margin:6px 0 14px">Sách Thái đếm đủ 32 nguyên âm: 25 cách viết ở trên cộng 7 cách dưới đây. Chỉ cần nhận mặt, riêng <span lang="th" class="ti">ฤ</span> thì nên nhớ vì có trong vài từ quen.</p><table class="stack"><thead><tr><th>Cách viết</th><th>Đọc</th><th>Ví dụ</th><th>Ghi chú</th></tr></thead><tbody>${R.map(([f, d, e, g]) => `<tr><td lang="th" class="dau">${f}</td><td>${d}</td><td>${e.map(([t, p, v]) => `<span lang="th" ${AUDIO_INDEX[t] === undefined ? '' : `data-say="${t}"`}>${t}</span> ${p}, ${v}`).join('<br>')}</td><td>${g}</td></tr>`).join('')}</tbody></table></section>`)([
  ['เ◌ียะ', '“ia” ngắn', [['เกี๊ยะ', 'kía', 'guốc gỗ']], 'Rất hiếm, đa số là từ mượn tiếng Hoa.'],
  ['◌ัวะ', '“ua” ngắn', [['ผัวะ', 'phùa', 'tiếng “bốp”']], 'Rất hiếm, chủ yếu là từ tượng thanh.'],
  ['เ◌ือะ', '“ưa” ngắn', [], 'Có trong bảng cho đủ cặp, hầu như không có từ nào dùng.'],
  ['ฤ', '“rư”, “ri” hoặc “rơơ”, tùy từ', [['ฤดู', 'rứ-đuu', 'mùa'], ['อังกฤษ', 'ang-krìt', 'nước Anh'], ['ฤกษ์', 'rợơk', 'giờ lành']], 'Chữ gốc Phạn. Phải nhớ theo từng từ.'],
  ['ฤๅ', '“rưư” dài', [['ฤๅษี', 'rưư-sỉi', 'ông ẩn sĩ']], 'Hiếm, gặp trong tên chữ ษ.'],
  ['ฦ ฦๅ', '“lư”, “lưư”', [], 'Chữ cổ, ngày nay không dùng nữa.']]);
const abc = () => { const V = [['m h l', '44 phụ âm'], ['v', 'Nguyên âm'], ['t', '5 thanh và chữ số']], G = {d: 'Dài', n: 'Ngắn', g: 'Ghép'}, HD = {m: 'Không dấu: tiếng <b>sống</b> đọc <b>ngang</b> (ปา), tiếng <b>chết</b> đọc <b>thấp</b> (บาท). Lớp duy nhất dùng được cả 4 dấu thanh.', h: 'Không dấu: tiếng <b>sống</b> đọc <b>lên</b> (ขา), tiếng <b>chết</b> đọc <b>thấp</b> (ขวด).', l: 'Không dấu: tiếng <b>sống</b> đọc <b>ngang</b> (มา). Tiếng <b>chết</b> thì xem nguyên âm: ngắn đọc <b>cao</b> (นก), dài đọc <b>rơi</b> (มาก).'},
  SC = `<p class="luu"><b>Sống hay chết?</b> Tiếng <b>sống</b> kết thúc bằng nguyên âm dài hoặc âm vang m, n, ng, i, o, kể cả ◌ำ ไ ใ เ◌า. Tiếng <b>chết</b> kết thúc bằng k, t, p, hoặc chỉ có nguyên âm ngắn. Học kĩ ở <a href="#bai-17">bài 17</a> và <a href="#bai-22">bài 22</a>.</p>`;
  return `<div class="wrap band"><h1>Bảng chữ cái Thái</h1><p style="margin-top:8px">Bấm vào chữ để nghe, xem chi tiết và tập viết. Màu nền cho biết lớp của chữ.</p>
  <div class="tools" role="tablist">${V.map(([k, t]) => `<button class="pill" role="tab" data-tab="${k}" aria-selected="${tab === k}">${t}</button>`).join('')}</div>
  ${tab === 'm h l' ? thx(SC) + [...'mhl'].map(c => { const a = LETTERS.filter(l => l.cls === c); return `<section style="margin-top:30px"><div class="row sp" style="margin-bottom:14px"><div><h2>Lớp ${CN[c]}: ${a.length} chữ</h2><p>${thx(HD[c])}</p></div><button class="pill" data-viet="${VT.five(a.map(l => l.ch)).join('|')}">Tập viết 5 chữ</button></div><div class="abc">${a.map(letCard).join('')}</div></section>`; }).join('')
  : tab === 'v' ? [...'dng'].map(g => `<section style="margin-top:30px"><h2 style="margin-bottom:14px">${G[g]}</h2><div class="abc">${VOWELS.filter(v => v.g === g).map(vowCard).join('')}</div></section>`).join('') + HIEM
  : `<section style="margin-top:26px">${toneRow()}</section><section class="sec" style="--c:#FFE7B0"><div class="row sp"><h2>4 dấu thanh</h2><button class="pill" data-viet="อ่|อ้|อ๊|อ๋">Tập viết 4 dấu</button></div><p style="margin:6px 0 14px">Dấu thanh viết trên phụ âm. Bấm để nghe tên dấu.</p><div class="mais">${[['่', 'ไม้เอก', 'máai ềêk', 'dấu số 1'], ['้', 'ไม้โท', 'máai thôô', 'dấu số 2'], ['๊', 'ไม้ตรี', 'máai trii', 'dấu số 3, chỉ đi với lớp trung'], ['๋', 'ไม้จัตวา', 'máai chàt-tà-waa', 'dấu số 4, chỉ đi với lớp trung']].map(([m, t, p, v]) => `<button data-say="${t}"><b lang="th">◌${m}</b><span><i lang="th">${t}</i>${paH(p)}<small>${v}</small></span></button>`).join('')}</div></section><section class="sec" style="--c:#FFE7B0"><h2>Quy tắc thanh</h2><p style="margin:6px 0 14px">Tên dấu không phải là tên thanh: cùng một dấu, khác lớp phụ âm là ra thanh khác. Bấm vào từ để nghe.</p>${les(22).table}</section>${thx(SC)}<section class="sec"><h2 style="margin-bottom:14px">Chữ số Thái</h2><div class="abc">${les(6).items.slice(0, 11).map((i, n) => `<button class="let cd" data-say="${i.th}"><b lang="th">${i.pic.slice(2)}</b><span>${i.pa}</span><small>số ${n}</small></button>`).join('')}</div></section>`}</div>`; };
const letBox = ch => { const l = LETTERS.find(x => x.ch === ch), ex = WORDS.filter(w => w.th.replace(/^[เแโไใ]/, '')[0] === ch).slice(0, 3), i = LETTERS.indexOf(l);
  box(`<div class="gl c${l.cls}" lang="th">${l.ch}</div><h2>${paT(l.pa)}</h2><p><span lang="th" style="font-size:22px">${l.say}</span> · ${l.vi}</p>${pic(l.pic)}<div class="row">${loa(l.say)}${cham(l.say)}<button class="btn y" data-viet="${ch}">Tập viết${VT.ok(ch) ? ' lại' : ''}</button></div>
  <dl class="kv"><dt>Lớp</dt><dd>${CN[l.cls]}</dd><dt>Đầu từ đọc</dt><dd>${l.ini}</dd><dt>Cuối từ đọc</dt><dd>${l.fin || 'không đứng cuối từ'}</dd>${CO[ch] ? `<dt>Lưu ý</dt><dd>${thx(CO[ch])}</dd>` : ''}${ex.length ? `<dt>Gặp trong</dt><dd>${ex.map(w => `<span lang="th">${w.th}</span> ${w.vi.split(/[,;(]/)[0]}`).join('<br>')}</dd>` : ''}</dl>
  <div class="row sp" style="width:100%"><button class="pill" data-let="${LETTERS[(i + 43) % 44].ch}">Chữ trước</button><button class="pill" data-let="${LETTERS[(i + 1) % 44].ch}">Chữ sau</button></div>`); say(l.say); };
const vowBox = i => { const v = VOWELS[i]; box(`<div class="gl c${v.g}" lang="th">${v.f}</div><h2>${v.pa}</h2><p>${v.tip}.</p><div class="row">${loa(v.say)}${cham(v.say)}<button class="btn y" data-viet="${v.say}">Tập viết</button></div><p>Ví dụ:</p><div class="ln" style="width:100%;text-align:left">${loa(v.ex)}<div><b lang="th">${v.ex}</b>${paH(v.exPa)} · ${v.exVi}</div></div><div class="row sp" style="width:100%"><button class="pill" data-vow="${(i + 24) % 25}">Âm trước</button><button class="pill" data-vow="${(i + 1) % 25}">Âm sau</button></div>`); say(v.say); };

/* ═════════ TỪ VỰNG ═════════ */
let vq = '', vt = '', vn = 48;
const match = (w, q) => { const n = norm(q); return w.th.includes(q) || norm(w.pa).includes(n) || norm(w.pa).replace(/[-\s]/g, '').includes(n.replace(/\s/g, '')) || norm(w.all).includes(n); };
const vlist = () => { const a = WORDS.filter(w => (!vq || match(w, vq)) && (!vt || (vt === 'tim' ? S.fav[w.th]?.[0] : w.les.includes(+vt)))); return `<p class="mut" style="margin-bottom:14px" role="status">${a.length} từ</p>${a.length ? `<div class="words">${a.slice(0, vn).map(wordCard).join('')}</div>` : `<div class="go">${voi('think')}<h2>${vt === 'tim' && !vq ? 'Chưa có từ nào được lưu' : 'Không tìm thấy từ này'}</h2><p>${vt === 'tim' && !vq ? 'Bấm trái tim ở góc mỗi từ để gom vào đây.' : 'Thử gõ ngắn hơn, không dấu cũng được.'}</p></div>`}${a.length > vn ? `<div class="row" style="justify-content:center;margin-top:24px"><button class="btn w" data-more>Xem thêm ${Math.min(48, a.length - vn)} từ</button></div>` : ''}`; };
const vocab = () => `<div class="wrap band" style="--c:#FFE7EE"><h1>Từ vựng</h1><p style="margin-top:8px">${WORDS.length} từ của cả khóa. Gõ tiếng Việt, tiếng Thái hay phiên âm đều tìm được, không cần dấu. Từ có <span class="cx that" aria-hidden="true"></span> chấm xanh lá là giọng người Thái thật thu âm, còn lại là giọng máy đã kiểm.</p>
  <div class="tools"><input id="vq" type="search" placeholder="Ví dụ: xoài, mamuang, ช้าง" value="${esc(vq)}" aria-label="Tìm từ vựng"><select id="vt" aria-label="Lọc theo bài"><option value="">Tất cả bài</option><option value="tim" ${vt === 'tim' ? 'selected' : ''}>Từ đã lưu</option>${WEEKS.map(w => `<optgroup label="Tuần ${w.n}">${LESSONS.filter(l => l.w === w.n).map(l => `<option value="${l.id}" ${vt == l.id ? 'selected' : ''}>${l.id}. ${l.t}</option>`).join('')}</optgroup>`).join('')}</select></div><div id="vl">${vlist()}</div></div>`;

/* ═════════ TRÒ CHƠI ═════════ */
let scope = '';
const daHoc = () => LESSONS.some(l => S.les[l.id]?.n);
const scopeLes = () => scope === 'hoc' ? LESSONS.filter(l => S.les[l.id]?.n) : scope === 'all' ? LESSONS : LESSONS.filter(l => l.w === +scope);
const scopeWords = () => WORDS.filter(w => w.les.some(i => scopeLes().some(l => l.id === i)));
const GAMES = [['bong', 'Bóng bay', 'Nghe hoặc đọc nghĩa, chọc đúng quả bóng.', 'balloon', '#CBE6FA', '#86BCE4'], ['the', 'Lật thẻ', 'Đoán nghĩa rồi lật. Chưa nhớ thì gặp lại.', 'joker', '#FFE7B0', '#F2C35E'], ['ghep', 'Ghép đôi', 'Nối chữ Thái với nghĩa, càng nhanh càng tốt.', 'puzzle-piece', '#CDEFE0', '#86CFB0'], ['nghe', 'Tai thính', '10 câu chỉ nghe, không nhìn chữ.', 'headphone', '#E6D9F7', '#B99FE0'], ['thanh', 'Bắt thanh điệu', 'Nghe và đoán: ngang, thấp, rơi, cao hay lên?', 'musical-notes', '#FFD3DF', '#F4A3BB'], ['viet', 'Nghe rồi viết', 'Nghe 5 từ, viết ra bằng tay, Voi Con chấm.', 'writing-hand', '#FFDCC2', '#F5AF80']];
const play = () => { if (!scope || scope === 'hoc' && !daHoc()) scope = daHoc() ? 'hoc' : '1'; return `<div class="wrap band"><h1>Trò chơi luyện tập</h1><p style="margin-top:8px">Chọn phạm vi từ vựng rồi chọn trò chơi.</p>
  <div class="tools">${[...(daHoc() ? [['hoc', 'Bài đã học']] : []), ...WEEKS.map(w => [String(w.n), 'Tuần ' + w.n]), ['all', 'Cả khóa']].map(([k, t]) => `<button class="pill" data-scope="${k}" aria-pressed="${scope === k}">${t}</button>`).join('')}</div>${daHoc() ? '' : '<p class="mut">Bạn chưa làm bài luyện tập nào nên trang chọn sẵn từ của tuần 1. Làm xong một bài sẽ có thêm mục “Bài đã học”.</p>'}
  <div class="games">${GAMES.map(([k, t, p, i, c, d]) => `<button class="game" data-game="${k}" style="--c:${c};--d:${d}"><h2>${t}</h2><p>${p}</p>${pic(i)}</button>`).join('')}</div>
  <section class="final" style="background:var(--lilac);box-shadow:0 7px 0 #C6B0E6">${pic('flexed-biceps')}<div><h2>Ôn từ hay sai</h2><p>${wrong().length ? `Voi Con nhớ giúp bạn ${wrong().length} từ từng trả lời sai. Làm đúng là từ đó biến mất khỏi danh sách.` : 'Chưa có từ nào. Từ bạn làm sai sẽ tự động gom vào đây.'}</p></div><button class="btn" data-game="sai" ${wrong().length ? '' : 'disabled'}>Ôn ngay</button></section></div>`; };

/* ═════════ THI TUẦN ═════════ */
const pend = () => { try { const z = JSON.parse(localStorage.getItem(EXKEY)); return z?.qs?.length ? z : null; } catch { return null; } };
const exName = k => k === 'all' ? 'Đề tổng ôn' : 'Tuần ' + k;
const bar = p => `--v:${p}%;--q:${p >= 80 ? '#7CC9A6' : p >= 60 ? '#F2C35E' : '#F5A0A0'}`;
/* điểm 4 kĩ năng gộp từ 5 lần thi gần nhất */
const skills = () => { const E = S.ex.filter(e => e.sk).slice(-5); if (!E.length) return ''; const A = Object.keys(SKILL).map(k => [k, ...E.reduce((a, e) => e.sk[k] ? [a[0] + e.sk[k][0], a[1] + e.sk[k][1]] : a, [0, 0])]).filter(x => x[2]), lo = [...A].sort((a, b) => a[1] / a[2] - b[1] / b[2])[0];
  return `<section class="sec"><h2>Bốn kĩ năng của bạn</h2><p style="margin-top:6px">Gộp từ ${E.length} lần thi gần nhất. ${lo[1] / lo[2] < .8 ? `Nên luyện thêm phần <b>${SKILL[lo[0]].toLowerCase()}</b>.` : 'Phần nào cũng từ 80% trở lên, giỏi quá!'}</p><div class="hist">${A.map(([k, a, b]) => { const p = Math.round(a / b * 100); return `<div><b>${SKILL[k]}</b><i style="${bar(p)}"></i><span><b>${p}%</b> (${a}/${b})</span></div>`; }).join('')}</div></section>`; };
const exams = () => { const z = pend(); return `<div class="wrap band"><h1>Đề thi hàng tuần</h1><p style="margin-top:8px">Đề tuần nào cũng gồm <b>tất cả các bài từ tuần 1 đến tuần đó</b>, đủ 4 kĩ năng: <b>nghe, nói, đọc, viết</b>. Đề nào cũng có một đoạn nghe và một bài đọc. Mỗi lần mở là một đề mới. Đúng từ 80% được 3 sao, 60% được 2 sao, 40% được 1 sao.</p>
  ${z ? `<section class="final" style="background:var(--sky);box-shadow:0 7px 0 var(--sky-d)">${pic('writing-hand')}<div><h2>Bạn đang làm dở đề ${exName(z.ex)}</h2><p>Đã trả lời ${z.ans.filter(a => a !== null && a?.length !== 0).length}/${z.qs.length} câu.</p></div><button class="btn w" data-resume>Làm tiếp</button></section>` : ''}
  <div class="ex">${WEEKS.map(w => { const b = bestEx(w.n); return `<button class="de" data-exam="${w.n}" style="${col(w.n)}"><span class="hd">${pic(w.art)}</span><h3>Đề tuần ${w.n}</h3>${stars3(starsOf(b))}<small>${b < 0 ? 'Bài 1 đến bài ' + w.n * 5 + '<br>' + exLen(w.n) + ' câu' : 'Cao nhất ' + b + '%'}</small></button>`; }).join('')}</div>
  <section class="final">${pic('trophy')}<div><h2>Đề tổng ôn</h2><p>${exLen('all')} câu: mỗi bài trong khóa một câu, thêm một đoạn nghe và một bài đọc. Học hết ${WEEKS.length} tuần thì mỗi tuần làm một đề để giữ phong độ.</p>${stars3(starsOf(bestEx('all')))}</div><button class="btn" data-exam="all">Thi thử</button></section>
  ${skills()}<section class="sec"><h2>Các lần thi gần đây</h2>${S.ex.length ? `<div class="hist">${S.ex.slice(-12).reverse().map(e => `<div><b>${exName(e.k)}</b><i style="${bar(e.p)}"></i><span><b>${e.p}%</b> (${e.ok}/${e.n})</span></div>`).join('')}</div>` : '<p style="margin-top:8px">Chưa có lần nào. Học xong 5 bài của tuần 1 rồi thử đề đầu tiên nhé!</p>'}</section></div>`; };

/* ═════════ THÀNH TÍCH ═════════ */
const STK = [['voi', 'Voi Con', 1], ['mango', 'Xoài chín', 4], ['auto-rickshaw', 'Tuk-tuk', 8], ['bubble-tea', 'Trà sữa', 13], ['lotus', 'Sen hồng', 18], ['coconut', 'Dừa mát', 24], ['monkey-face', 'Khỉ con', 30], ['hibiscus', 'Dâm bụt', 36], ['steaming-bowl', 'Tô hủ tiếu', 42], ['tropical-fish', 'Cá biển', 49], ['hindu-temple', 'Ngôi đền', 56], ['banana', 'Chuối', 63], ['butterfly', 'Bướm', 70], ['turtle', 'Rùa biển', 77], ['pineapple', 'Dứa thơm', 84], ['kite', 'Diều chula', 91], ['shrimp', 'Tôm tom yum', 98], ['spiral-shell', 'Vỏ ốc', 105], ['tiger-face', 'Hổ nhỏ', 112], ['red-paper-lantern', 'Đèn lồng', 119], ['rainbow', 'Cầu vồng', 126], ['ringed-planet', 'Hành tinh', 133], ['crown', 'Vương miện', 140], ['trophy', 'Cúp vô địch', 147], ['parrot', 'Vẹt biết nói', 156], ['sailboat', 'Thuyền Siam', 165], ['sparkler', 'Pháo bông', 174], ['gem-stone', 'Ngọc quý', MAXSTAR]];
const RANK = [[0, 'Voi sơ sinh'], [10, 'Voi tập đi'], [35, 'Voi học trò'], [70, 'Voi thông thái'], [110, 'Voi du ký'], [140, 'Voi hoàng gia'], [170, 'Voi huyền thoại']];
const award = () => { const t = total(), r = [...RANK].reverse().find(x => t >= x[0])[1], done = LESSONS.filter(l => S.les[l.id]?.n).length, nx = STK.find(s => t < s[2]);
  return `<div class="wrap band"><h1>Thành tích của bạn</h1><p style="margin-top:8px">Cấp hiện tại: <b>${r}</b>. ${nx ? `Còn ${nx[2] - t} sao nữa là mở sticker “${nx[1]}”.` : 'Bạn đã mở hết sticker!'}</p>
  <div class="nums">${[[t + '/' + MAXSTAR, 'sao'], [streak(), 'ngày liên tiếp'], [done + '/' + LESSONS.length, 'bài đã học'], [ND.count()[0] + '/' + ND.count()[1], 'bài nghe đã đạt'], [SP.count()[0], 'câu đã nói đạt'], [ND.count()[2] + '/' + ND.count()[3], 'bài đọc đã đạt'], [VT.count()[0] + '/44', 'chữ đã viết thuộc'], [S.ex.length, 'lần thi']].map(([a, b]) => `<div class="card"><b>${a}</b>${b}</div>`).join('')}</div>
  ${skills()}<section class="sec"><h2>Album sticker</h2><div class="album">${STK.map(([i, n, k]) => `<div class="stk ${t >= k ? '' : 'no'}">${pic(i)}<span>${t >= k ? n : k + ' sao'}</span></div>`).join('')}</div></section>
  <section class="sec card"><h2>Tùy chỉnh</h2><div class="tools"><button class="pill" data-set="mute" aria-pressed="${!S.set.mute}">Hiệu ứng âm thanh: ${S.set.mute ? 'tắt' : 'bật'}</button><button class="pill" data-set="voice">Giọng đọc: ${voice && S.set.voice === 'tb' ? 'giọng Thái trong máy' : 'giọng kèm theo trang'}</button><button class="pill" data-set="test">Nghe thử</button></div>
  <p>Giọng kèm theo trang: ${AUDIO_THAT.size} từ do người Thái thật thu âm (chấm xanh lá), còn lại là giọng máy. Từng bản đã được kiểm xem có khớp chữ và thanh không.${voice ? ' Máy bạn cũng có giọng tiếng Thái cài sẵn, bấm nút giọng đọc để đổi và so sánh.' : ''}</p>
  <p class="mut" style="margin-top:8px">${cloud === 'mây' ? 'Tiến độ đã lưu vào tài khoản Claude của bạn, mở trên máy khác vẫn còn.' : 'Tiến độ đang lưu trên trình duyệt này.'}</p><div class="tools"><button class="pill" data-set="reset">Xóa hết để học lại từ đầu</button></div></section>
  <section class="sec card"><h2>Sao lưu tiến độ</h2><p style="margin-top:6px">Lưu lại sao, điểm và lịch sử thi để mang sang máy khác, tài khoản khác hoặc địa chỉ mới của trang. Khi khôi phục, bản đã lưu được gộp vào tiến độ đang có, không làm mất gì.</p>
  <div class="tools"><button class="pill" data-bk="tep">Tải tiến độ về máy</button><button class="pill" data-bk="ma">Sao chép mã tiến độ</button><button class="pill" data-bk="khoi">Khôi phục tiến độ</button></div><p id="bkm" role="status" style="margin-top:8px"></p></section></div>`; };

/* ═════════ SAO LƯU TIẾN ĐỘ ═════════ */
/* tệp là JSON; mã là chính JSON đó ở dạng base64 để gửi qua tin nhắn không bị đổi dấu */
const BK = {
  json: () => JSON.stringify({voicon: 1, at: Date.now(), S}),
  code: () => { let b = ''; for (const c of new TextEncoder().encode(BK.json())) b += String.fromCharCode(c); return 'VOICON1.' + btoa(b); },
  read: t => { t = String(t).trim(); const m = t.replace(/\s+/g, '').match(/VOICON1\.([A-Za-z0-9+/=]+)/); if (m) t = new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)));
    const o = JSON.parse(t); if (o?.voicon !== 1 || !o.S || typeof o.S !== 'object') throw 0; return clean(o.S); },
  /* ep phải bằng nhau thì merge mới gộp; khác nhau nó chỉ giữ một bên */
  put: o => { const f0 = o.set.f0; S = merge(S, {...o, ep: S.ep}); if (!S.set.f0 && f0) S.set.f0 = f0; save(); },
  say: t => { const e = $('#bkm'); if (e) e.textContent = t; },
  tep: async () => { const d = new Date(), name = `voi-con-tien-do-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`, data = BK.json();
    try { if (window.claude?.use) { const dl = await window.claude.use('downloads'); if (!dl) throw 0; await dl.save({filename: name, data}); }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], {type: 'application/json'})); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); }
      BK.say('Đã tạo tệp ' + name + '. Hãy cất vào Google Drive hoặc email cá nhân.'); } catch { BK.say('Chưa tải được tệp. Bạn dùng nút “Sao chép mã tiến độ” nhé.'); } },
  ma: async () => { const c = BK.code(); try { await navigator.clipboard.writeText(c); BK.say('Đã sao chép. Dán mã vào Ghi chú hoặc email cá nhân để cất.'); } catch { BK.box('Mã tiến độ', 'Trình duyệt không cho tự sao chép. Bạn chạm vào ô, chọn tất cả rồi sao chép nhé.', c); } },
  khoi: () => BK.box('Khôi phục tiến độ', 'Chọn tệp đã tải về, hoặc dán mã tiến độ vào ô.'),
  box: (title, text, code) => { const d = document.createElement('div'); d.className = 'bk';
    d.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2><p>${text}</p>${code ? '' : '<label class="pill">Chọn tệp<input type="file" id="bkf" accept=".json,.txt,application/json,text/plain"></label>'}<textarea id="bkt" rows="4" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Mã tiến độ" ${code ? 'readonly' : 'placeholder="VOICON1…"'}></textarea><p id="bke" role="alert"></p><div class="row" style="justify-content:center"><button class="btn w" data-n>Đóng</button>${code ? '' : '<button class="btn" data-y>Khôi phục</button>'}</div></div>`;
    document.body.append(d); const T = $('#bkt', d), was = document.activeElement, off = () => { d.remove(); was?.focus?.(); };
    const go = t => { let o; try { o = BK.read(t); } catch { return $('#bke', d).textContent = 'Tệp hoặc mã này không phải bản sao tiến độ của Voi Con, hoặc bị thiếu một đoạn.'; }
      BK.put(o); off(); route(true); sfx.ok(); BK.say(`Đã khôi phục. Bạn đang có ${total()} sao, ${S.ex.length} lần thi, ${SP.count()[0]} câu nói đạt và ${VT.count()[0]} chữ viết thuộc.`); };
    if (code) { T.value = code; T.onfocus = () => T.select(); }
    d.onclick = e => { e.stopPropagation(); if (e.target === d || e.target.closest('[data-n]')) off(); if (e.target.closest('[data-y]')) T.value.trim() ? go(T.value) : $('#bke', d).textContent = 'Bạn chưa chọn tệp hoặc dán mã.'; };
    d.onkeydown = e => { e.stopPropagation(); e.key === 'Escape' && off(); }; const f = $('#bkf', d); if (f) f.onchange = async () => { if (f.files[0]) go(await f.files[0].text()); }; T.focus(); }
};

/* ═════════ SINH CÂU HỎI ═════════ */
const parts = s => s.split(/[,;()…?]/).map(x => norm(x.trim()) === x.trim() ? x.trim() : x.trim()).filter(Boolean);
const clash = (a, b) => a.th === b.th || parts(a.vi).some(x => parts(b.vi).some(y => x === y || x.startsWith(y + ' ') || y.startsWith(x + ' ')));
const others = (w, near, n = 3, need = () => true) => { const out = []; for (const x of [...shuf(near), ...shuf(WORDS)]) { if (out.length === n) break; if (need(x) && !clash(x, w) && !out.some(o => clash(o, x))) out.push(x); } return out; };
const mk = (q, right, wrongs) => { const o = shuf([right, ...wrongs]); return {...q, o, a: o.indexOf(right)}; };
const TW = {'2vi': 'tu', '2th': 'tu', 'pic': 'tu', 'n2vi': 'nghe', 'n2th': 'nghe', 'pa': 'chu'};
/* phiên âm gợi ý: bật sẵn tới khi học hết bảng chữ (bài 12), sau đó tắt; người học bấm nút thì theo ý người học */
const goi = () => S.set.goi ?? !S.les[12]?.n, goiH = th => WMAP[th] && !Z?.qs?.[Z.i]?.kg ? paH(WMAP[th].pa, 'gy') : ''; /* kg: câu hỏi chính cách đọc thì không gợi ý */
const goiBtn = () => `<button class="pill gyb" data-goi aria-pressed="${goi()}">Gợi ý phiên âm: ${goi() ? 'bật' : 'tắt'}</button>`;
const wq = (w, l, type, showPa) => { const near = (l?.items || []).filter(i => i.th !== w.th), b = {sec: TW[type], key: w.th, ex: `<b lang="th">${w.th}</b> (${w.pa}): ${w.vi}`}, T = x => ({th: x.th, pa: showPa ? x.pa : ''});
  if (type === 'pa') { if (/[-\s]/.test(w.pa)) return null; const t = toneOf(w.pa); return mk({...b, p: 'Từ này đọc thế nào?', big: w.th}, {tx: w.pa, am: 1}, shuf([0, 1, 2, 3, 4].filter(i => i !== t)).slice(0, 3).map(i => ({tx: retone(w.pa, i), am: 1}))); }
  const D = others(w, near, 3, type === 'pic' ? x => x.pic !== w.pic : undefined);
  if (type === '2vi') return mk({...b, p: 'Từ này nghĩa là gì?', big: w.th, pa: showPa ? w.pa : '', say: w.th}, {tx: w.vi}, D.map(x => ({tx: x.vi})));
  if (type === '2th') return mk({...b, p: 'Chọn từ tiếng Thái', vi: w.vi}, T(w), D.map(T));
  if (type === 'pic') return mk({...b, p: 'Hình này là từ nào?', pic: w.pic}, T(w), D.map(T));
  if (type === 'n2vi') return mk({...b, p: 'Nghe và chọn nghĩa', au: w.th}, {tx: w.vi}, D.map(x => ({tx: x.vi})));
  return mk({...b, p: 'Nghe và chọn chữ đúng', au: w.th}, {th: w.th}, D.map(x => ({th: x.th}))); };
const picky = w => w.pic && !/^t:/.test(w.pic) && !['red-question-mark', 'person', 'sparkles'].includes(w.pic);
const wAny = (w, l, sp) => { const t = shuf(['2vi', '2vi', '2th', 'n2vi', 'n2vi', 'n2th', ...(picky(w) ? ['pic', 'pic'] : []), ...(l?.k === 'chu' ? ['pa', 'pa'] : [])]); for (const x of t) { const q = wq(w, l, x, sp); if (q) return q; } };
const tq = w => { const t = toneOf(w.pa); return {sec: 'nghe', key: w.th, p: 'Nghe xem đây là thanh gì?', au: w.th, o: TONE.map((_, i) => ({tone: i})), a: t, ex: `<b lang="th">${w.th}</b> (${w.pa}) là thanh ${TONE[t].n}: ${w.vi}`}; };
const LOOK = ['กถภฎฏ', 'คฅดตศ', 'ผฝพฟฬ', 'บปษ', 'ขฃชซ', 'นมฉ', 'งวอฮ', 'ทฑธร', 'ณญฌฒ', 'ลสส', 'จฐยหฆ'];
const lq = (c, pool, type) => { const l = LETTERS.find(x => x.ch === c), look = LOOK.filter(s => s.includes(c)).join(''), D = shuf([...new Set([...shuf([...look]), ...shuf([...pool]), ...shuf(LETTERS.map(x => x.ch))])].filter(x => x !== c).slice(0, 3)).map(x => LETTERS.find(y => y.ch === x)), ex = `<b lang="th">${c}</b> là ${l.pa} (${l.vi}), lớp ${CN[l.cls]}`;
  if (type === 0) return mk({sec: 'chu', p: 'Chữ này tên là gì?', big: c, ex}, {tx: `${l.pa} (${l.vi})`}, D.map(x => ({tx: `${x.pa} (${x.vi})`})));
  if (type === 1) return mk({sec: 'nghe', p: 'Nghe tên và chọn chữ', au: l.say, ex}, {th: c}, D.map(x => ({th: x.ch})));
  if (type === 2) return {sec: 'chu', p: 'Chữ này thuộc lớp nào?', big: c, ex, o: ['trung', 'cao', 'thấp'].map(x => ({tx: 'Lớp ' + x})), a: 'mhl'.indexOf(l.cls)};
  return mk({sec: 'chu', p: `Chữ nào là “${l.pa}” (${l.vi})?`, ex}, {th: c}, D.map(x => ({th: x.ch}))); };
const vq1 = (v, type) => { const D = []; for (const x of [...shuf(VOWELS.filter(y => y.g === v.g)), ...shuf(VOWELS)]) if (D.length < 3 && x.pa !== v.pa && !D.some(d => d.pa === x.pa)) D.push(x); const ex = `<b lang="th">${v.f}</b> đọc là “${v.pa}”: ${v.tip}`;
  return type === 0 ? mk({sec: 'chu', p: 'Nguyên âm này đọc thế nào?', big: v.f, ex}, {tx: v.pa}, D.map(x => ({tx: x.pa}))) : type === 1 ? mk({sec: 'nghe', p: 'Nghe và chọn nguyên âm', au: v.say, ex}, {th: v.f}, D.map(x => ({th: x.f}))) : mk({sec: 'chu', p: `Nguyên âm nào đọc là “${v.pa}”?`, ex}, {th: v.f}, D.map(x => ({th: x.f}))); };
const sq = (s, l, type) => { const T = s.alts[0], ex = `<b lang="th">${T.join('')}</b> (${s.pa}): ${s.vi}`;
  if (type === 0 && T.length > 2) { let k; do k = shuf(T.map((_, i) => i)); while (k.map(i => T[i]).join('/') === T.join('/')); return {t: 'sx', sec: 'cau', p: 'Xếp các từ thành câu', vi: s.vi, toks: k.map(i => T[i]), alts: s.alts, ex}; }
  if (type === 1) { const pool = LESSONS.filter(x => x.w <= l.w).flatMap(x => x.sents).filter(x => x.vi !== s.vi); return mk({sec: 'cau', p: 'Câu này nghĩa là gì?', big: T.join(''), sm: 1, spa: s.pa, say: T.join(''), ex}, {tx: s.vi}, shuf(pool).slice(0, 3).map(x => ({tx: x.vi}))); }
  if (type === 2) { const pool = LESSONS.filter(x => x.w <= l.w).flatMap(x => x.sents).filter(x => x.vi !== s.vi); return mk({sec: 'nghe', p: 'Nghe câu và chọn nghĩa', au: T.join(''), ex}, {tx: s.vi}, shuf(pool).slice(0, 3).map(x => ({tx: x.vi}))); }
  const c = shuf(T.map((x, i) => i).filter(i => WMAP[T[i]] && !['ครับ', 'ค่ะ', 'คะ'].includes(T[i])))[0]; if (c === undefined) return null; const w = WMAP[T[c]];
  return mk({sec: 'cau', p: 'Điền từ còn thiếu', sent: T, hole: c, vi: s.vi, key: w.th, ex}, {th: w.th, pa: w.pa}, others(w, l.items, 3).map(x => ({th: x.th, pa: x.pa}))); };
const cq = (q, l) => mk({sec: l.k === 'chu' ? 'chu' : 'cau', p: q.q, ex: q.ex}, {tx: q.a[0]}, q.a.slice(1, 4).map(x => ({tx: x})));
/* Lấy n câu từ một bài, đủ loại, không trùng */
const gen = (l, n, sp = true) => { const c = shuf(l.qs).map(q => () => cq(q, l)), s = shuf(l.sents).map((x, i) => () => sq(x, l, [0, 3, 1, 0, 2][i % 5]) || sq(x, l, 1)), w = shuf(l.items).map(x => () => wAny(x, l, sp)),
  y = [...shuf([...l.letters]).map((x, i) => () => lq(x, l.letters, [0, 1, 2, 3][i % 4])), ...shuf(VOWELS.filter(v => v.g === l.vowels)).map((v, i) => () => vq1(v, i % 3))], t = [1, 21, 22].includes(l.id) ? shuf(l.items.filter(x => !/[-\s]/.test(x.pa))).map(x => () => tq(x)) : [];
  const mix = {chu: [y, w, c, y, t, w], tu: [w, w, s, w, c], cau: [s, w, c, s, w]}[l.k].filter(a => a.length), out = [], used = new Set(); let i = Math.random() * mix.length | 0, guard = 0;
  while (out.length < n && guard++ < 200) { const a = mix[i++ % mix.length]; const f = a.shift(); if (!f) continue; const q = f(); if (!q) continue; const id = q.ex || q.p; if (used.has(id)) continue; used.add(id); q.l = l.id; out.push(q); } return out; };
const SEC = {nghe: 'Phần nghe', noi: 'Phần nói', chu: 'Phần đọc: chữ và âm', tu: 'Phần đọc: từ vựng', cau: 'Phần đọc: câu', viet: 'Phần viết'};
const skillOf = q => q.sec === 'nghe' || q.sec === 'noi' || q.sec === 'viet' ? q.sec : 'doc';
/* Đề tuần k: mọi bài từ tuần 1 đến tuần k đều có câu hỏi, bài của tuần này nhiều câu hơn */
const PER = k => k === 'all' ? [1, 1] : k === 1 ? [5, 0] : k === 2 ? [3, 2] : k < 5 ? [3, 1] : [2, 1];
const exLen = k => exBase(k) + 4; /* 2 câu nghe đoạn, 2 câu đọc đoạn */
const exBase = k => k === 'all' ? LESSONS.length : LESSONS.reduce((n, l) => n + (l.w === k ? PER(k)[0] : l.w < k ? PER(k)[1] : 0), 0);
/* chia kĩ năng: khoảng 1/5 nói, 1/6 viết, ít nhất 1/4 nghe, còn lại là đọc. Không có micro thì bỏ phần nói, thay bằng câu khác của chính bài đó */
const MIX = n => ({noi: Math.round(n * .2), viet: Math.round(n * .17), nghe: Math.round(n * .25)});
let uid = 0;
const spkQ = (l, k) => { const a = shuf(l.items.map(SP.asWord)), b = shuf([...l.sents.map(SP.asSent), ...l.dialog.map(SP.asLine)].filter(x => x.pa.split(/[-\s]+/).length <= (k < 3 ? 6 : 9))), w = b.length && Math.random() < .35 ? b[0] : a[0], hid = Math.random() < .35;
  return {t: 'noi', sec: 'noi', l: l.id, w: {...w, hid, show: k < 3, uid: Date.now() + '-' + uid++}, p: hid ? 'Nghe rồi nhắc lại thật giống' : w.k === 'cau' ? 'Đọc to câu này' : 'Đọc to từ này', ex: `<b lang="th">${w.th}</b> (${w.pa}): ${w.vi}`}; };
/* chính tả: nghe rồi ghép chữ cái thành từ, có vài chữ thừa để đánh lạc hướng */
const TWIN = ['กถภ', 'ขชซ', 'คดต', 'งวอ', 'จฐ', 'นมฉ', 'บปษ', 'ผฝพฟ', 'ทธฑ', 'รธ', 'ลส', 'หท', 'ยอ', 'สศษ', 'เแโ', 'ใไ', 'าะ', 'ิีึื', 'ุู', '่้๊๋', 'ั็'];
const canonT = x => x.replace(/[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]+/g, m => [...m].sort().join(''));
const ctQ = l => { const w = shuf(l.items).find(i => !/[\sๆ.]/.test(i.th) && i.th.length > 1 && i.th.length < 8); if (!w) return null; const C = [...w.th], D = []; for (const c of shuf(C)) for (const x of shuf([...(TWIN.find(t => t.includes(c)) || '')])) if (D.length < (C.length > 5 ? 2 : 3) && !C.includes(x) && !D.includes(x)) { D.push(x); break; }
  return {t: 'sx', ct: 1, sec: 'viet', l: l.id, key: w.th, p: 'Nghe rồi ghép chữ cái thành từ', au: w.th, vi: w.vi, toks: shuf([...C, ...D]), alts: [C], ex: `<b lang="th">${w.th}</b> (${w.pa}): ${w.vi}`}; };
/* viết tay: nghe tên chữ hoặc nghe từ rồi viết, chấm từ 80% là đúng */
const vtQ = l => { const a = shuf([...l.letters]), b = shuf(l.items.map(i => i.th).filter(t => VT.can(t) && t.length < 7)), k = a.length && (Math.random() < .6 || !b.length) ? a[0] : b[0]; return k ? VT.examQ(k, l.id) : null; };
const wrtQ = (l, hand) => { if (hand && Math.random() < .7) { const q = vtQ(l); if (q) return q; } if (!l.sents.length || Math.random() < .5) { const q = ctQ(l); if (q) return q; } const q = shuf(l.sents).map(x => sq(x, l, 0)).find(x => x?.t === 'sx'); return q ? {...q, sec: 'viet', l: l.id} : ctQ(l); };
const genExam = (k, mic = true, hand = false) => { const slots = shuf(LESSONS.flatMap(l => Array(k === 'all' ? 1 : l.w > k ? 0 : PER(k)[l.w === k ? 0 : 1]).fill(l))), n = slots.length, M = MIX(n), kk = k === 'all' ? WEEKS.length + 1 : k, out = [], seen = new Set(); if (!mic) M.noi = 0;
  const put = q => { const id = q && (q.w?.th || q.ex || q.p); if (!q || seen.has(id)) return false; seen.add(id); out.push(q); return true; }, count = f => out.filter(q => q.sec === f).length;
  const rest = []; for (const l of slots.sort((a, b) => !!(b.letters || b.sents.length) - !!(a.letters || a.sents.length))) { let q = null; if (count('viet') < M.viet && (q = wrtQ(l, hand)) && put(q)) continue; rest.push(l); }
  const left = []; for (const l of shuf(rest)) { let t = 0, done = false; while (count('noi') < M.noi && !done && t++ < 6) done = put(spkQ(l, kk)); if (!done) left.push(l); }
  /* phần nghe và đọc: mỗi bài lấy vài câu rồi chọn theo kĩ năng đang thiếu */
  for (const l of left) { const c = gen(l, 9, kk < 3).filter(q => q.t !== 'sx'), want = count('nghe') < M.nghe ? [...c.filter(q => q.sec === 'nghe'), ...c.filter(q => q.sec !== 'nghe')] : [...c.filter(q => q.sec !== 'nghe'), ...c]; want.some(put) || put({...cq(shuf(l.qs)[0], l), l: l.id}) || gen(l, 9, true).some(put); }
  const o = Object.keys(SEC), pg = ND.examQ(k); return [...shuf(out).sort((a, b) => o.indexOf(a.sec) - o.indexOf(b.sec)), ...pg].map((q, i) => [q, i]).sort(([a, i], [b, j]) => o.indexOf(a.sec) - o.indexOf(b.sec) || i - j).map(x => x[0]); };

/* ═════════ LỚP PHỦ ═════════ */
let back = null, Z = null, tick = null, G = null;
const open = (html, small) => { if (ov.hidden) back = document.activeElement; fade(); ov.className = (small ? 'nho' : '') + (goi() ? '' : ' kgoi'); ov.innerHTML = html; ov.hidden = false; document.body.style.overflow = 'hidden'; };
const close = () => { hush(); SP.halt(); VT.halt(); fade(); clearInterval(tick); clearTimeout(G?.to); G = null; Z = null; ov.hidden = true; ov.innerHTML = ''; document.body.style.overflow = ''; back?.isConnected && back.focus?.({preventScroll: true}); };
const box = html => { open(`<div class="box"><button class="ico" data-x aria-label="Đóng">${ICON.x}</button>${html}</div>`, true); $('[data-x]', ov).focus(); };
const ask = (title, text, yes, fn, no = 'Thôi') => { const keep = [...ov.childNodes], cls = ov.className, was = !ov.hidden; const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:70;background:#4b2b4766;display:grid;place-items:center;padding:16px';
  d.innerHTML = `<div class="box" role="alertdialog" aria-label="${esc(title)}"><div style="width:120px">${voi('think')}</div><h2>${title}</h2><p>${text}</p><div class="row" style="justify-content:center"><button class="btn w" data-n>${no}</button><button class="btn" data-y>${yes}</button></div></div>`;
  document.body.append(d); $('[data-n]', d).focus(); d.onclick = e => { e.stopPropagation(); if (e.target.closest('[data-n]') || e.target === d) d.remove(); if (e.target.closest('[data-y]')) { d.remove(); fn(); } }; d.onkeydown = e => { e.stopPropagation(); e.key === 'Escape' && d.remove(); }; };

/* ═════════ LÀM BÀI ═════════ */
const start = z => { hush(); clearInterval(tick); Z = {i: 0, ans: z.qs.map(() => null), used: 0, combo: 0, ...z, at: Date.now()}; back ||= document.activeElement; showQ(); if (Z.mode === 'exam') { keepEx(); tick = setInterval(clock, 1000); } };
const spent = () => Z.used + (Date.now() - Z.at) / 1000 | 0;
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const LIMIT = () => Z.qs.length * 45;
const clock = () => { const e = $('#dh'); if (!Z || Z.mode !== 'exam') return clearInterval(tick); const left = LIMIT() - spent(); if (e) e.textContent = Z.timed ? 'còn ' + mmss(Math.max(0, left)) : mmss(spent()); if (Z.timed && left <= 0 && !Z.end) { const z = Z; z.end = true; VT.settle(); SP.settle().then(() => Z === z && finish()); } };
const keepEx = () => { try { localStorage.setItem(EXKEY, JSON.stringify({mode: 'exam', ex: Z.ex, title: Z.title, qs: Z.qs, ans: Z.ans, i: Z.i, used: spent(), timed: Z.timed})); } catch {} };
const right = (q, a) => a === null || a === undefined ? false : q.t === 'noi' || q.t === 'vt' ? a.p >= 80 : q.ct ? canonT(a.map(i => q.toks[i]).join('')) === canonT(q.alts[0].join('')) : q.t === 'sx' ? q.alts.some(x => x.join('') === a.map(i => q.toks[i]).join('') && x.length === a.length) : a === q.a;
const optH = o => o.tone !== undefined ? `<svg viewBox="0 0 120 64" fill="none"><path d="${TONE[o.tone].big}" stroke="${TONE[o.tone].c}" stroke-width="9" stroke-linecap="round"/></svg>${TONE[o.tone].n}` : o.th ? `<b lang="th">${o.th}</b>${Z.mode === 'exam' ? o.pa ? paH(o.pa) : '' : goiH(o.th)}` : o.am ? paH(o.tx) : `<span>${o.tx}</span>`;
const showQ = (shown = false) => { const q = Z.qs[Z.i], ex = Z.mode === 'exam', p = (ex ? Z.ans.filter(a => a !== null && a.length !== 0).length : Z.i + (shown ? 1 : 0)) / Z.qs.length * 100;
  const pick = q.t === 'sx' ? (Z.ans[Z.i] ||= []) : null, ok = shown && right(q, Z.ans[Z.i]);
  const stim = q.bn || q.bd ? ND.stim(q, shown) : q.au ? `<div class="stim ${q.t === 'vt' ? 'gon' : ''}"><div class="row">${loa(q.au)}${cham(q.au)}</div>${q.sent ? `<div class="big l" lang="th">${q.sent.map((x, i) => i === q.hole ? `<span class="hole">${shown ? x : '&nbsp;'}</span>` : x).join(' ')}</div>${shown ? `<p>${q.vi}</p>` : ''}` : ''}${q.ct || q.t === 'vt' ? `<p>${q.vi}</p>` : ''}</div>` : q.sent ? `<div class="stim"><div class="big l" lang="th">${q.sent.map((x, i) => i === q.hole ? `<span class="hole">${shown ? x : '&nbsp;'}</span>` : x).join(' ')}</div><p>${q.vi}</p></div>` : q.pic ? `<div class="stim">${pic(q.pic)}</div>` : q.big ? `<div class="stim"><div class="big ${q.sm ? 'l' : ''}" lang="th">${q.big}</div>${ex ? q.pa ? paH(q.pa) : '' : q.o?.[0].am || q.o?.[0].tone !== undefined ? '' : q.spa ? paH(q.spa, 'gy') : goiH(q.big)}${q.say && !ex ? loa(q.say, 'sm').replace('ico loa sm', 'ico loa cham') : ''}</div>` : q.vi ? `<div class="stim"><h2>${q.vi}</h2></div>` : '';
  const body = q.t === 'noi' ? SP.examBody(q.w, Z.ans[Z.i]) : q.t === 'vt' ? VT.examBody() : q.ct ? `<div class="slot ct1" aria-label="Từ của bạn" lang="th">${pick.length ? `<b>${pick.map(k => q.toks[k]).join('')}</b>${shown ? '' : `<button class="ico" data-un="${pick.length - 1}" aria-label="Xóa chữ cuối">${ICON.trai}</button>`}` : '<span class="mut" lang="vi">Bấm từng chữ theo thứ tự viết</span>'}</div><div class="toks">${shown ? '' : q.toks.map((t, k) => `<button class="tok" data-tok="${k}" lang="th" ${pick.includes(k) ? 'disabled' : ''}>${/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(t) ? '◌' + t : t}</button>`).join('')}</div>` : q.t === 'sx' ? `<div class="slot" aria-label="Câu của bạn">${pick.length ? pick.map((k, n) => `<button class="tok" data-un="${n}" lang="th" ${shown ? 'disabled style="opacity:1"' : ''}>${q.toks[k]}${ex ? '' : goiH(q.toks[k])}</button>`).join('') : '<span class="mut">Bấm các từ theo thứ tự</span>'}</div><div class="toks">${shown ? '' : q.toks.map((t, k) => `<button class="tok" data-tok="${k}" lang="th" ${pick.includes(k) ? 'disabled' : ''}>${t}${ex ? '' : goiH(t)}</button>`).join('')}</div>`
    : `<div class="opts">${q.o.map((o, i) => `<button class="opt ${shown ? (i === q.a ? 'ok' : i === Z.ans[Z.i] ? 'no' : '') : ex && Z.ans[Z.i] === i ? 'sel' : ''}" data-opt="${i}" ${shown ? 'disabled' : ''}>${optH(o)}</button>`).join('')}</div>`;
  const foot = ex ? `<div class="of"><button class="btn w" data-go="-1" ${Z.i ? '' : 'disabled'}>Câu trước</button>${Z.i < Z.qs.length - 1 ? '<button class="btn" data-go="1">Câu sau</button>' : '<button class="btn m" data-nop>Nộp bài</button>'}</div>`
    : shown ? `<div class="of ${ok ? 'ok' : 'no'}" role="status"><div class="m">${voi(ok ? 'happy' : 'sad')}<p><b>${ok ? ['Giỏi quá!', 'Chuẩn luôn!', 'Tuyệt vời!', 'เก่งมาก!'][Math.random() * 4 | 0] : 'Suýt đúng rồi!'}</b><br>${q.ex}</p></div><button class="btn ${ok ? 'm' : ''}" data-tiep>${Z.i < Z.qs.length - 1 ? 'Tiếp tục' : 'Xem kết quả'}</button></div>`
    : `<div class="of"><button class="btn w" data-bo>Chưa biết</button>${q.t === 'sx' ? `<button class="btn" data-check ${pick.length === q.toks.length ? '' : 'disabled'}>Kiểm tra</button>` : ''}</div>`;
  const top = $('.ob', ov)?.scrollTop && shown ? $('.ob', ov).scrollTop : 0;
  open(`<div class="oh"><button class="ico" data-thoat aria-label="Thoát">${ICON.x}</button><div class="prog"><i style="width:${p}%"></i><span>${voi('happy').replace('class="voi', `style="left:${Math.max(4, p)}%" class="voi`)}</span></div><span class="n">${Z.i + 1}/${Z.qs.length}</span>${ex ? '<span class="n" id="dh"></span>' : ''}</div>
  <div class="ob"><div>${ex ? `<b class="mut">${Z.title} · ${SEC[q.sec]}</b>` : ''}<h2>${q.p}</h2></div>${!ex && /"pa gy"/.test(stim + body) ? goiBtn() : ''}${stim}${q.t === 'sx' && q.vi ? '' : ''}${body}${ex ? `<div class="pal" aria-label="Danh sách câu hỏi">${Z.qs.map((_, i) => `<button data-to="${i}" class="${Z.ans[i] !== null && Z.ans[i].length !== 0 ? 'a' : ''}" ${i === Z.i ? 'aria-current="true"' : ''} aria-label="Câu ${i + 1}">${i + 1}</button>`).join('')}</div><button class="btn m" data-nop style="justify-self:center">Nộp bài</button>` : ''}</div>${foot}`);
  const at = Z.i, z0 = Z; if (q.t === 'noi') SP.examBind(q.w, () => z0.ans[at], a => { z0.ans[at] = a; if (Z === z0) { keepEx(); Z.i === at && showQ(); } }, 'e:' + Z.ex);
  if (q.t === 'vt') VT.examBind(q, () => z0.ans[at], a => { z0.ans[at] = a; if (Z === z0) { keepEx(); $(`[data-to="${at}"]`, ov)?.classList.toggle('a', a !== null); } });
  if (top) $('.ob', ov).scrollTop = top; if (ex) clock(); if (shown) $('[data-tiep]', ov).focus({preventScroll: true}); };
const hear = () => { const q = Z?.qs[Z.i]; if (q?.bn) { Z.bn === q.bn || ND.hearPart(q); Z.bn = q.bn; return; } const au = q?.au || q?.t === 'noi' && q.w.hid && q.w.th; if (au) say(au, false, $('.stim .loa', ov), q.g); };
const answer = a => { const q = Z.qs[Z.i]; Z.ans[Z.i] = a; const ok = right(q, a); q.key && mark(q.key, !ok); Z.combo = ok ? Z.combo + 1 : 0; showQ(true); (ok ? sfx.ok : sfx.no)();
  if (ok) { const r = ($('.opt.ok', ov) || $('.slot', ov)).getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 16, 6); if (Z.combo > 2) { const c = document.createElement('div'); c.className = 'combo'; c.textContent = `Combo ×${Z.combo}!`; ov.append(c); } }
  const th = q.key || (q.t === 'sx' ? q.alts[0].join('') : q.au || ''); if (th && (AUDIO_INDEX[th] !== undefined || voice)) setTimeout(() => Z?.qs[Z.i] === q && say(th), 420); };
const step = () => { ND.stopRun(); hush(); if (++Z.i >= Z.qs.length) return finish(); showQ(); hear(); };

/* ═════════ KẾT QUẢ: ĐẾM CÂU ĐÚNG, THANH %, 3 NGÔI SAO ═════════ */
const big3 = s => `<div class="big3" role="img" aria-label="${s} trên 3 sao">${[0, 1, 2].map(i => `<span>${star(false)}${i < s ? star(true).replace('<svg', `<svg style="--w:${1.5 + i * .55}s"`) : ''}</span>`).join('')}</div>`;
const pctBar = (s, p, lab, tx) => { const Q = s === 3 ? ['#8FD9B6', '#A9E6C8'] : s === 2 ? ['#FFD76B', '#FFE59A'] : ['#FF9DBB', '#FFB9CD']; return `<div class="pct"><span class="m">80% = 3 sao</span><div class="t" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${lab}"><i style="--q1:${Q[0]};--q2:${Q[1]}"></i></div><div class="r"><span>${tx} <span id="pt">${calm ? p : 0}</span>%</span><span>100%</span></div></div>`; };
/* cho số chạy, thanh % đầy lên, từng ngôi sao bay vào, rồi pháo giấy */
const show3 = (s, p, ok) => { const bn = $('.pct i', ov); requestAnimationFrame(() => requestAnimationFrame(() => bn.style.width = p + '%'));
  if (!calm) { const T = performance.now(), f = x => { const k = Math.min(1, (x - T) / 1300), d = $('#dem'); if (!d) return; d.textContent = Math.round(ok * k); $('#pt').textContent = Math.round(p * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  const sp = $$('.big3 span', ov); for (let i = 0; i < s; i++) setTimeout(() => { if (!sp[i].isConnected) return; sfx.star(i); const r = sp[i].getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 18, 7); }, calm ? 0 : 1500 + i * 550 + 430);
  setTimeout(() => { if (!sp[0].isConnected) return; if (s === 3) { sfx.win(); rain(); } else if (!s) sfx.aww(); }, calm ? 0 : 3500); };
const result = o => { open(`<div class="kq"><div class="in">${big3(o.s)}<h1>${o.msg[0]}</h1><p>${o.msg[1]}</p>${voi(o.s === 3 ? 'cheer' : o.s ? 'happy' : 'sad')}<div class="diem"><span id="dem">${calm ? o.ok : 0}</span><small>/${o.n} ${o.unit}</small></div>${pctBar(o.s, o.p, o.label, o.label)}
  <div class="row" style="justify-content:center"><button class="btn w" data-again>${o.againTx}</button>${o.next && o.s ? `<a class="btn m" href="${o.next[0]}" data-dong>${o.next[1]}</a>` : ''}<button class="btn" data-dong>Xong</button></div>${o.body}</div></div>`); $('[data-again]', ov).onclick = o.again; show3(o.s, o.p, o.ok); };
const finish = () => { clearInterval(tick); hush(); const z = Z, n = z.qs.length, oks = z.qs.map((q, i) => right(q, z.ans[i])), ok = oks.filter(Boolean).length, p = Math.round(ok / n * 100), s = starsOf(p), t0 = total();
  const sk = {}; z.qs.forEach((q, i) => { const k = skillOf(q); sk[k] ||= [0, 0]; sk[k][1]++; oks[i] && sk[k][0]++; });
  earn(ok); if (z.mode === 'exam') { z.qs.forEach((q, i) => { q.key && mark(q.key, !oks[i]); if (q.t === 'vt' && oks[i]) { const o = S.vt[q.vt] || [0, 0, 0, 0]; S.vt[q.vt] = [o[0], Math.max(o[1], z.ans[i].p), Date.now(), o[3] + 1]; } }); S.ex.push({t: Date.now(), k: z.ex, ok, n, p, d: spent(), sk}); try { localStorage.removeItem(EXKEY); } catch {} }
  if (z.les) { const o = S.les[z.les] || {s: 0, b: 0, n: 0}; S.les[z.les] = {s: Math.max(o.s, s), b: Math.max(o.b, p), n: o.n + 1}; }
  if (z.skill) { const {f, id} = z.skill, o = S[f][id] || [0, 0, 0]; S[f][id] = [Math.max(o[0], p), Date.now(), o[2] + 1]; }
  save(); const t1 = total(), got = STK.filter(x => x[2] > t0 && x[2] <= t1), nx = z.les && les(z.les + 1), again = z.again;
  const msg = p === 100 ? ['Hoàn hảo tuyệt đối!', 'Không sai một câu nào. Voi Con phục bạn luôn!'] : s === 3 ? ['Xuất sắc! Đủ 3 sao!', 'Cứ đà này là đi Thái không cần phiên dịch đâu.'] : s === 2 ? ['Giỏi lắm, gần chạm rồi!', `Chỉ cần thêm ${Math.ceil(n * .8) - ok} câu đúng nữa là đủ 3 sao.`] : s === 1 ? ['Có tiến bộ rồi đó!', 'Xem lại các câu sai bên dưới rồi thử lại một lượt nhé.'] : ['Không sao đâu, mạy pên ray!', 'Ai cũng bắt đầu từ con số 0. Ôn lại bài rồi mình làm lại nhé.'];
  const sec = Object.keys(SKILL).filter(k => sk[k]).map(k => [SKILL[k], ...sk[k]]);
  const bad = z.qs.map((q, i) => ({q, a: z.ans[i], i})).filter(x => !oks[x.i]), show = (q, a) => q.t === 'noi' ? SP.review(a) : q.t === 'vt' ? VT.review(q, a) : a === null || a?.length === 0 ? 'bỏ trống' : q.t === 'sx' ? `<span lang="th">${a.map(k => q.toks[k]).join(q.ct ? '' : ' ')}</span>` : (o => o.tone !== undefined ? 'thanh ' + TONE[o.tone].n : o.th ? `<span lang="th">${o.th}</span>` : o.tx)(q.o[a]);
  VT.halt(); open(`<div class="kq"><div class="in">${big3(s)}
  <h1>${msg[0]}</h1><p>${msg[1]}</p>${voi(s === 3 ? 'cheer' : s ? 'happy' : 'sad')}
  <div class="diem"><span id="dem">${calm ? ok : 0}</span><small>/${n} câu đúng</small></div>
  ${pctBar(s, p, 'Tỉ lệ làm đúng', 'Tỉ lệ đúng')}
  ${got.map(g => `<div class="moi">${pic(g[0])}Mở được sticker mới: ${g[1]}!</div>`).join('')}
  <div class="row" style="justify-content:center"><button class="btn w" data-again>${z.mode === 'exam' ? 'Thi đề mới' : 'Làm lại'}</button>${nx && s ? `<a class="btn m" href="#bai-${nx.id}" data-dong>Bài tiếp theo</a>` : ''}${z.next && s === 3 ? `<a class="btn m" href="${z.next[0]}" data-dong>${z.next[1]}</a>` : ''}<button class="btn" data-dong>${z.skill ? (z.skill.id[0] === 'n' ? 'Xem lời thoại' : z.skill.id[0] === 'd' ? 'Xem bản dịch' : 'Xong') : 'Xong'}</button></div>
  ${z.mode === 'exam' ? `<div class="parts">${sec.map(([t, a, b]) => `<div><span>${t}</span><i style="--v:${a / b * 100}%"></i><b>${a}/${b}</b></div>`).join('')}<p class="mut">Thời gian làm bài: ${mmss(spent())}</p></div>` : ''}
  ${bad.length ? `<h2 style="margin-top:14px">Xem lại ${bad.length} câu sai</h2><div class="rev">${bad.map(({q, a, i}) => `<div><b>Câu ${i + 1}. ${q.p}</b> ${q.big ? `<span lang="th">${q.big}</span>` : q.t === 'vt' ? '' : q.t === 'sx' || q.sent ? q.vi : q.vi || ''}${q.t === 'noi' || q.t === 'vt' ? `${show(q, a)}${a?.k?.length ? `<br>${a.k.join('<br>')}` : ''}<br>` : `<br>Bạn chọn: <s>${show(q, a)}</s><br>Đáp án: <em>${q.t === 'sx' ? `<span lang="th">${q.alts[0].join(q.ct ? '' : ' ')}</span>` : show(q, q.a)}</em><br>`}${q.t === 'noi' ? micBtn(q.w.th).replace('ico mi', 'ico mi in') : q.t === 'vt' ? `<button class="pill" data-viet="${esc(q.vt)}">Tập viết lại</button> ` : ''}${q.ex} <span class="mut">${(x => x ? `(${x})` : '')(ND.src(q) || (q.l || WMAP[q.key]?.les[0] ? 'bài ' + (q.l || WMAP[q.key].les[0]) : ''))}</span></div>`).join('')}</div>` : ''}</div></div>`);
  Z = null; SP.clear(); $('[data-again]', ov).onclick = again; show3(s, p, ok); };
const quiz = id => { const l = les(id); start({mode: 'les', les: id, title: l.t, qs: gen(l, 10), again: () => quiz(id)}); hear(); };
const doExam = (k, timed, mic, hand) => start({mode: 'exam', ex: k, timed, title: k === 'all' ? 'Đề tổng ôn' : 'Đề tuần ' + k, qs: genExam(k, mic, hand), again: () => exIntro(k)});
const exIntro = k => { const n = exLen(k), all = k === 'all' ? LESSONS.length : k * 5, M = MIX(n - 4); M.nghe += 2; const mic = NoiThu.usable(); if (mic) SP.need().catch(() => {});
  box(`<div style="width:120px">${voi('hi')}</div><h2>${k === 'all' ? 'Đề tổng ôn' : 'Đề thi tuần ' + k}</h2><p>${n} câu lấy từ bài 1 đến bài ${all}. Bạn được quay lại sửa đáp án, nộp bài xong mới biết đúng sai, như thi thật.</p>
  <div class="kn4">${[['nghe', M.nghe, 'headphone'], ['noi', M.noi, 'speaking-head'], ['doc', n - M.nghe - M.noi - M.viet, 'open-book'], ['viet', M.viet, 'writing-hand']].map(([a, b, c]) => `<div>${pic(c)}<b>${SKILL[a]}</b><span>${b} câu</span></div>`).join('')}</div>
  <p>${stars3(3)}<br>Đúng ${Math.ceil(n * .8)} câu trở lên là đủ 3 sao. Câu nói và câu viết tay phải đạt từ 80% mới tính là đúng.</p>
  <div class="row" style="justify-content:center"><label class="pill"><input type="checkbox" id="gio" style="width:20px;height:20px"> Bấm giờ ${n * 45 / 60 | 0} phút</label><label class="pill"><input type="checkbox" id="mic" style="width:20px;height:20px" ${mic ? 'checked' : 'disabled'}> Thi cả phần nói</label><label class="pill"><input type="checkbox" id="tay" style="width:20px;height:20px" ${VT.touchy() ? 'checked' : ''}> Viết tay (bút, ngón tay)</label></div><div id="km" role="status"></div><button class="btn" data-thi="${k}">Bắt đầu thi</button>`); };
/* có phần nói thì thử micro trước khi phát đề, để không kẹt giữa bài */
const goExam = async (k, timed, mic, b, hand) => { if (mic) { b.disabled = true; b.textContent = 'Đang thử micro…'; try { sessionStorage.setItem('voicon.noi', JSON.stringify({t: Date.now(), tag: 'e:' + k})); } catch {} const r = await NoiThu.test(); if (!b.isConnected) return; if (r !== 'ok') { b.disabled = false; b.textContent = 'Thử lại'; $('#mic').checked = false; $('#km').innerHTML = `<div class="bub2">${SP.guide(r)}<p>Chưa có micro thì bấm <b>Thi không có phần nói</b>: các câu nói sẽ được thay bằng câu nghe và đọc.</p></div>`; $('#km').scrollIntoView({block: 'end'}); b.textContent = 'Thi không có phần nói'; $('#mic').onchange = e => b.textContent = e.target.checked ? 'Bắt đầu thi' : 'Thi không có phần nói'; return; } try { sessionStorage.removeItem('voicon.noi'); } catch {} } doExam(k, timed, mic, hand); hear(); };

/* ═════════ TRÒ CHƠI ═════════ */
const gHead = (t, r = '') => `<div class="oh"><button class="ico" data-thoat aria-label="Thoát">${ICON.x}</button><h2 style="flex:1">${t}</h2><span class="n" id="gd">${r}</span></div>`;
const gEnd = (title, text, again, n = 1) => { earn(n); save(); sfx.win(); rain(); open(`<div class="kq"><div class="in">${voi('cheer')}<h1>${title}</h1><p>${text}</p><div class="row" style="justify-content:center"><button class="btn w" data-again>Chơi lại</button><button class="btn" data-dong>Xong</button></div></div></div>`); $('[data-again]', ov).onclick = again; };
const game = k => { hush(); const W = scopeWords(), free = (qs, again) => { start({mode: 'free', qs, again}); hear(); };
  if (k === 'nghe') { const a = shuf(W).slice(0, 10); return free(a.map(w => wq(w, les(w.les[0]), Math.random() < .5 ? 'n2vi' : 'n2th')), () => game(k)); }
  if (k === 'thanh') { const a = W.filter(w => !/[-\s]/.test(w.pa)), b = a.length >= 10 ? a : WORDS.filter(w => !/[-\s]/.test(w.pa) && w.les[0] < 9), by = [0, 1, 2, 3, 4].map(t => shuf(b.filter(w => toneOf(w.pa) === t))), p = []; while (p.length < 10 && by.some(x => x.length)) by.forEach(x => x.length && p.length < 10 && p.push(x.pop())); return free(shuf(p).map(tq), () => game(k)); }
  if (k === 'sai') { const a = shuf(wrong()).slice(0, 10).map(t => WMAP[t]); if (!a.length) { close(); return route(); } return free(a.map(w => wAny(w, les(w.les[0]), false)), () => game(k)); }
  if (k === 'the') return cards(W); if (k === 'ghep') return pairs(W); if (k === 'bong') return balloons(W); if (k === 'viet') { const a = W.map(w => w.th).filter(t => VT.can(t) && t.length < 6); return VT.play(shuf(a.length > 4 ? a : WORDS.map(w => w.th).filter(VT.can)).slice(0, 5), {dict: 1}); } };
const cards = W => { let q = shuf(W).slice(0, 12), n = q.length, done = 0; const show = () => { if (!q.length) return gEnd('Lật hết bộ thẻ!', `Bạn đã nhớ ${n} từ.`, () => cards(W), n); const w = q[0];
    open(`${gHead('Lật thẻ', `${done}/${n}`)}<div class="ob"><button class="flip" id="fl" aria-label="Lật thẻ"><span><span class="f"><b lang="th">${w.th}</b><span class="mut">Nghĩa là gì nhỉ? Bấm để lật</span></span><span class="f">${pic(w.pic)}<span class="v">${w.vi}</span>${paH(w.pa)}</span></span></button><div class="row" style="justify-content:center">${loa(w.th)}${cham(w.th)}</div></div><div class="of"><button class="btn w" data-c="0">Chưa nhớ</button><button class="btn m" data-c="1">Nhớ rồi</button></div>`);
    $('#fl').onclick = e => { e.currentTarget.classList.toggle('on'); sfx.tap(); say(w.th); }; $$('[data-c]', ov).forEach(b => b.onclick = e => { q.shift(); if (b.dataset.c === '1') { done++; mark(w.th, false); sfx.ok(); burst(e.clientX || innerWidth / 2, e.clientY || innerHeight - 60, 10); } else { mark(w.th, true); q.splice(Math.min(3, q.length), 0, w); sfx.tap(); } show(); }); }; show(); };
const pairs = W => { const p = []; for (const w of shuf(W)) if (p.length < 6 && !p.some(x => clash(x, w))) p.push(w); const T = shuf([...p.map((w, i) => ({i, h: `<b lang="th">${w.th}</b>${goiH(w.th)}`, th: 1})), ...p.map((w, i) => ({i, h: w.vi}))]), t0 = Date.now(); let sel = null, left = p.length, miss = 0;
  open(`${gHead('Ghép đôi', '0:00')}<div class="ob"><div class="row sp"><p>Bấm một chữ Thái và nghĩa của nó.</p>${goiBtn()}</div><div class="pairs">${T.map((t, k) => `<button class="opt" data-k="${k}">${t.h}</button>`).join('')}</div></div>`); clearInterval(tick); tick = setInterval(() => { const e = $('#gd'); e ? e.textContent = mmss((Date.now() - t0) / 1000 | 0) : clearInterval(tick); }, 1000);
  $$('[data-k]', ov).forEach(b => b.onclick = () => { const t = T[b.dataset.k]; if (sel?.b === b) { b.classList.remove('sel'); sel = null; return; } t.th && say(p[t.i].th); if (!sel || !!sel.t.th === !!t.th) { sel?.b.classList.remove('sel'); sel = {b, t}; b.classList.add('sel'); sfx.tap(); return; }
    if (sel.t.i === t.i) { for (const x of [b, sel.b]) { const r = x.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 9); x.classList.add('gone'); } sfx.ok(); mark(p[t.i].th, false); if (!--left) { clearInterval(tick); const s = (Date.now() - t0) / 1000 | 0; setTimeout(() => gEnd('Ghép xong hết!', `6 cặp trong ${s} giây, nhầm ${miss} lần.`, () => pairs(W), 6), 500); } }
    else { miss++; sfx.no(); for (const x of [b, sel.b]) { x.classList.add('no'); setTimeout(() => x.classList.remove('no', 'sel'), 380); } mark(p[t.i].th, true); } sel = null; }); };
const balloons = W => { const N = 10, L = shuf(W).slice(0, N); let i = 0, hit = 0; G = {}; const C = ['#FFB3C9', '#FFE08A', '#A9E3C8', '#C9B5EE'];
  const round = () => { clearTimeout(G?.to); if (i >= L.length) return gEnd(hit >= 8 ? 'Tay nhanh mắt lẹ!' : 'Chơi vui quá!', `Bạn chọc trúng ${hit}/${L.length} quả bóng.`, () => { close(); balloons(W); }, hit); const w = L[i], ear = i % 2, o = shuf([w, ...others(w, W, 3)]); let end = false; const my = G;
    open(`${gHead('Bóng bay', `trúng ${hit}, còn ${L.length - i}`)}<div class="ob"><div class="row" style="justify-content:center;min-height:52px">${ear ? loa(w.th) + cham(w.th) + '<h2>Nghe rồi chọc bóng</h2>' : `<h2>${w.vi}</h2>`}</div><div class="sky">${o.map((x, k) => `<button class="bb" data-b="${k}" lang="th" style="--x:${1 + k * 25}%;--b:${C[k]};--s:${10 + (k * 7 % 4) * .7}s;--w:${(k * 3 % 4) * .35}s"><span>${x.th}${goiH(x.th)}</span></button>`).join('')}</div><div class="row" style="justify-content:center">${goiBtn()}</div></div>`); if (ear) say(w.th);
    const next = d => { end = true; i++; clearTimeout(my.to); my.to = setTimeout(() => G === my && round(), d); };
    $$('.bb', ov).forEach(b => b.onclick = () => { if (end || b.classList.contains('sai')) return; if (o[b.dataset.b] === w) { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 24, 8); b.classList.add('pop'); sfx.pop(); hit++; mark(w.th, false); say(w.th); next(950); } else { b.classList.add('sai'); sfx.no(); mark(w.th, true); } });
    if (!calm) my.to = setTimeout(() => { if (!end && G === my) { mark(w.th, true); next(100); } }, 11500); }; round(); };
/* ═════════ LUYỆN NÓI (giao diện ở noi/man.js) ═════════ */
const SP = NoiUI({$, $$, esc, ov, pic, voi, star, stars3, starsOf, ICON, TONE, paT, paH, thx, toneOf, shuf, WORDS, WMAP, LESSONS, WEEKS, week, les, col, say, hush, playUrl, loa, cham, sfx, burst, open, close, box, calm, save, earn, result, route: k => route(k), exIntro: k => exIntro(k), S: () => S});

/* ═════════ TẬP VIẾT (giao diện ở viet/man.js) ═════════ */
const VT = VietUI({$, $$, esc, ov, pic, voi, star, stars3, starsOf, ICON, shuf, WORDS, WMAP, LESSONS, LETTERS, VOWELS, les, col, say, hush, loa, cham, sfx, burst, rain, open, close, calm, save, earn, mark, result, route: k => route(k), S: () => S});

const ND = NgheDocUI({$, $$, esc, ov, pic, hasPic: k => typeof PICS === 'object' && k in PICS, voi, star, stars3, starsOf, ICON, shuf, WMAP, LESSONS, LETTERS, VOWELS, WEEKS, TONE, toneOf, retone, paH, paT, thx, loa, cham, say, hush, box, start, hear, wq, sq, tq, lq, vq1, mk, week, col, turn: () => turn, next: nextLes, S: () => S});

/* ═════════ TÌM KIẾM NHANH ═════════ */
const fi = $('#find'), fo = $('#found');
const find = () => { const q = fi.value.trim(); if (!q) { fo.hidden = true; return; } const n = norm(q), L = LESSONS.filter(l => norm(l.t + ' ' + l.goal).includes(n) || norm('bai ' + l.id) === n || norm('tuan ' + l.w) === n).slice(0, 5), C = LETTERS.filter(l => l.ch === q || norm(l.pa) === n || norm(l.vi).includes(n)).slice(0, 3), W = WORDS.filter(w => match(w, q)).sort((a, b) => (norm(b.vi) === n) - (norm(a.vi) === n)).slice(0, 8);
  fo.innerHTML = [...L.map(l => `<a href="#bai-${l.id}"><b>Bài ${l.id}</b><span>${l.t}<br><small>Tuần ${l.w}, ${KIND[l.k].toLowerCase()}</small></span></a>`), ...C.map(l => `<button data-let="${l.ch}"><b lang="th">${l.ch}</b><span>${l.pa}<br><small>${l.vi}</small></span></button>`), ...W.map(w => `<button data-say="${esc(w.th)}"><b lang="th">${w.th}</b><span>${w.vi}<br><small>${w.pa}</small></span></button>`), W.length > 7 ? '<a href="#tu-vung" data-allq>Xem tất cả kết quả</a>' : ''].join('') || '<p style="padding:14px">Chưa có kết quả. Thử từ khác, không cần gõ dấu.</p>'; fo.hidden = false; };
fi.oninput = find; fi.onfocus = find; fi.onkeydown = e => { if (e.key === 'Escape') { fo.hidden = true; } if (e.key === 'Enter' && fi.value.trim()) goVocab(); };
const goVocab = () => { vq = fi.value.trim(); vt = ''; vn = 48; fo.hidden = true; if (location.hash === '#tu-vung') route(); else location.hash = 'tu-vung'; };

/* ═════════ ĐIỀU HƯỚNG VÀ SỰ KIỆN ═════════ */
const route = keep => { const h = decodeURIComponent(location.hash.slice(1)) || 'nha', y = scrollY; let m, html, on = h, to = null;
  if ((m = h.match(/^bai-(\d+)$/)) && les(+m[1])) { html = lesson(+m[1]); on = 'bai-hoc'; } else if ((m = h.match(/^tuan-(\d)$/)) && week(+m[1])) { kind = ''; html = map(); on = 'bai-hoc'; to = 't' + m[1]; } else if (m = ND.sub(h)) [html, on] = m;
  else html = ({'bai-hoc': map, 'chu-cai': abc, 'tu-vung': vocab, 'luyen-noi': SP.page, 'luyen-nghe': ND.nghePage, 'luyen-doc': ND.docPage, 'tap-viet': VT.page, 'luyen-tap': play, 'de-thi': exams, 'thanh-tich': award}[h] || (on = 'nha', home))();
  app.innerHTML = html; $$('.stack td').forEach(c => c.dataset.l = c.closest('table').rows[0].cells[c.cellIndex]?.innerText.replace(/\s+/g, ' ').trim() || ''); $$('#nav a').forEach(a => a.getAttribute('href') === '#' + on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (keep === true) scrollTo(0, y); else if (to) $('#' + to).scrollIntoView(); else scrollTo(0, 0); chips(); };
addEventListener('hashchange', () => { ND.stopRun(); hush(); fo.hidden = true; if (!ov.hidden && !Z) close(); route(); });

document.addEventListener('click', async e => { const t = e.target, q = s => t.closest(s); let b;
  if (!q('.find')) fo.hidden = true;
  if (q('.btn,.pill,.node,.week,.de,.game,.let,#nav a') && !q('[data-say]') && !q('.lnoi,.mic')) { sfx.tap(); burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 6, 3.5); }
  if (b = q('[data-fav]')) { const k = b.dataset.fav, v = S.fav[k]?.[0] ? 0 : 1; S.fav[k] = [v, Date.now()]; b.setAttribute('aria-pressed', !!v); v && burst(e.clientX, e.clientY, 10); sfx.pop(); return save(); }
  if (b = q('[data-noi]')) { const go = () => SP.act(b.dataset.noi); if (!ov.hidden) close(); return go(); } if (b = q('[data-nscope]')) { SP.scope = b.dataset.nscope; return route(true); }
  if (b = q('[data-say]')) return say(b.dataset.say, !!b.dataset.slow, b, b.dataset.g);
  if (b = q('[data-exam]')) { e.preventDefault(); return exIntro(b.dataset.exam === 'all' ? 'all' : +b.dataset.exam); }
  if (b = q('[data-thi]')) { const k = b.dataset.thi === 'all' ? 'all' : +b.dataset.thi, tm = $('#gio').checked; return goExam(k, tm, $('#mic').checked, b, $('#tay').checked); }
  if (q('[data-resume]')) { const z = pend(); return z && start({...z, again: () => exIntro(z.ex)}); }
  if (b = q('[data-quiz]')) return quiz(+b.dataset.quiz); if (b = q('[data-game]')) return game(b.dataset.game); if (b = q('[data-viet]')) { const k = b.dataset.viet.split('|'); if (!ov.hidden) close(); return VT.play(k); }
  if (b = q('[data-vbai]')) { const l = les(+b.dataset.vbai); return VT.play(l.letters ? VT.five([...l.letters]) : VT.five(l.items.map(i => i.th).filter(VT.can)), {next: ['#tap-viet', 'Viết thêm']}); }
  if (b = q('[data-let]')) { fo.hidden = true; return letBox(b.dataset.let); } if (b = q('[data-vow]')) return vowBox(+b.dataset.vow);
  if (b = q('[data-kind]')) { kind = b.dataset.kind; return route(true); } if (b = q('[data-scope]')) { scope = b.dataset.scope; return route(true); } if (b = q('[data-tab]')) { tab = b.dataset.tab; return route(true); }
  if (b = q('[data-hide]')) { const on = app.classList.toggle('hide-' + b.dataset.hide); return $$(`[data-hide="${b.dataset.hide}"]`).forEach(x => x.setAttribute('aria-pressed', on)); }
  if (b = q('[data-all]')) { const D = les(+b.dataset.all).dialog; for (const [i, d] of D.entries()) { const x = $$('.chat .ln .loa, .lines .ln .loa').slice(-D.length)[i]; if (!x) return; const p = say(d.th, false, x), my = turn; await p; if (my !== turn) return; await new Promise(r => setTimeout(r, 350)); if (my !== turn) return; } return; }
  if (q('[data-more]')) { vn += 48; return $('#vl').innerHTML = vlist(); } if (q('[data-allq]')) { e.preventDefault(); return goVocab(); }
  if (q('#chao')) { sfx.pop(); const r = $('#chao').getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 26, 8); const v = $('#chao .voi'); v.outerHTML = voi('cheer'); setTimeout(() => { const x = $('#chao .voi'); if (x) x.outerHTML = voi('hi'); }, 1800); return say('สวัสดี'); }
  if (q('#mute') || q('[data-set=mute]')) { S.set.mute = !S.set.mute; save(); sfx.ok(); if (location.hash === '#thanh-tich') route(true); return; }
  if (q('[data-set=voice]')) { S.set.voice = S.set.voice === 'tb' ? 'san' : 'tb'; save(); route(true); return say('สวัสดี'); } if (q('[data-set=test]')) return say('ยินดีที่ได้รู้จัก');
  if (b = q('[data-goi]')) { S.set.goi = !goi(); save(); ov.classList.toggle('kgoi', !goi()); return b.outerHTML = goiBtn(); }
  if (b = q('[data-bk]')) return BK[b.dataset.bk]();
  if (q('[data-set=reset]')) return ask('Xóa toàn bộ tiến độ?', 'Sao, sticker, lịch sử thi và từ đã lưu sẽ mất hết, không lấy lại được.', 'Xóa hết', () => { const set = S.set; S = blank(); S.ep = Date.now(); S.set = set; try { localStorage.removeItem(EXKEY); } catch {} save(); route(); });
  /* trong lớp phủ */
  if (q('[data-x]') || t === ov && ov.classList.contains('nho')) return close();
  if (q('[data-dong]')) { const a = q('a'); close(); return a ? undefined : route(true); }
  if (q('[data-thoat]')) { if (!Z) { close(); return route(true); } if (Z.mode === 'exam') return ask('Tạm dừng bài thi?', 'Bài đang làm sẽ được giữ lại trên máy này, vào mục Thi tuần để làm tiếp.', 'Tạm dừng', () => { VT.settle(); keepEx(); close(); route(true); }, 'Làm tiếp'); if (!Z.i && Z.ans[0] === null) return close(); return ask('Dừng lượt này?', 'Kết quả của lượt đang làm sẽ không được tính.', 'Dừng', () => { save(); close(); route(true); }, 'Làm tiếp'); }
  if (!Z) return;
  if (b = q('[data-opt]')) { const v = +b.dataset.opt; if (Z.mode !== 'exam') return answer(v); Z.ans[Z.i] = v; sfx.tap(); keepEx(); return showQ(); }
  if (b = q('[data-tok]')) { (Z.ans[Z.i] ||= []).push(+b.dataset.tok); sfx.tap(); Z.mode === 'exam' && keepEx(); return showQ(); } if (b = q('[data-un]')) { Z.ans[Z.i].splice(+b.dataset.un, 1); sfx.tap(); Z.mode === 'exam' && keepEx(); return showQ(); }
  if (q('[data-check]')) return answer(Z.ans[Z.i]); if (q('[data-bo]')) return answer(Z.qs[Z.i].t === 'sx' ? [] : null); if (q('[data-tiep]')) return step();
  const jump = i => { hush(); SP.halt(); VT.settle(); Z.i = i; keepEx(); showQ(); $('.ob', ov).scrollTop = 0; hear(); }; if (b = q('[data-go]')) return jump(Z.i + +b.dataset.go); if (b = q('[data-to]')) return jump(+b.dataset.to);
  if (q('[data-nop]')) { VT.settle(); const m = Z.ans.filter(a => a === null || a.length === 0).length; return ask(m ? `Còn ${m} câu chưa làm` : 'Nộp bài nhé?', m ? 'Câu bỏ trống sẽ tính là sai. Bạn vẫn muốn nộp?' : 'Bạn đã trả lời đủ mọi câu.', 'Nộp bài', async () => { const z = Z; await SP.settle(); if (Z === z) finish(); }, 'Xem lại'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) return ($('[data-x]', ov) || $('[data-thoat]', ov) || $('[data-dong]:not(a)', ov))?.click(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.word')) { e.preventDefault(); return e.target.click(); }
  if (e.key === 'Tab' && !ov.hidden) { const f = $$('button:not(:disabled),a,input,[tabindex="0"]', ov).filter(x => x.offsetParent); if (f.length) { if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1) || !ov.contains(document.activeElement)) { e.preventDefault(); f[0].focus(); } } }
  if (Z && /^[1-5]$/.test(e.key)) $(`[data-opt="${e.key - 1}"]:not(:disabled)`, ov)?.click(); });
app.addEventListener('input', e => { if (e.target.id === 'vq') { vq = e.target.value.trim(); vn = 48; $('#vl').innerHTML = vlist(); } if (e.target.id === 'vt') { vt = e.target.value; vn = 48; $('#vl').innerHTML = vlist(); } });
addEventListener('pagehide', () => { SP.halt(); VT.settle(); Z?.mode === 'exam' && keepEx(); });
route(); SP.resume();
}
