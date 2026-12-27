/* Phiên âm của trang -> chuỗi đơn vị âm của mô hình. Thứ tự các bảng phải khớp với congcu/noi/units.py */
(root => {
const ON = ['p', 'ph', 't', 'th', 'k', 'kh', 'ch', 'chh', 'b', 'đ', 'm', 'n', 'ng', 'f', 's', 'h', 'l', 'r', 'w', 'y'];
const CO = ['p', 't', 'k', 'm', 'n', 'ng', 'i', 'o'];
const VO = ['a', 'aa', 'i', 'ii', 'ư', 'ưư', 'u', 'uu', 'ê', 'êê', 'e', 'ee', 'ô', 'ôô', 'o', 'oo', 'ơ', 'ơơ', 'ia', 'ưa', 'ua'];
const NB = 1 + ON.length + CO.length, MARK = ['', '\u0300', '\u0323', '\u0301', '\u0309'];
/* "khày" -> {pa, ini:'kh', glide:'', v:'a', fin:'i', tone:1} */
const syl = s => { const d = s.toLowerCase().normalize('NFD'), k = MARK.findIndex((m, i) => i && d.includes(m)), b = d.replace(/[\u0300\u0301\u0309\u0323]/g, '').normalize('NFC');
  const m = b.match(/^(chh|ch|kh|ph|th|ng|[bđfhklmnprstwy])?([rlw])?(aa|ii|ưư|uu|êê|ee|ôô|oo|ơơ|ia|ưa|ua|[aiưuêeôoơ])(ng|[mnkptiyou])?$/); if (!m) return null;
  let [, ini = '', glide = '', v, fin = ''] = m; if (fin === 'y') fin = 'i'; if (fin === 'u') fin = 'o'; return {pa: s, ini, glide, v, fin, tone: k < 0 ? 0 : k}; };
const split = pa => pa.split(/[-\s,.!?;:…"“”()/]+/).filter(Boolean);
const parse = pa => { const a = split(pa).map(syl); return a.every(Boolean) && a.length ? a : null; };
/* đơn vị của một âm tiết: [mã, vai, tên] */
const units = s => { const o = []; if (s.ini) o.push([1 + ON.indexOf(s.ini), 'ini']); if (s.glide) o.push([1 + ON.indexOf(s.glide), 'gl']); o.push([NB + VO.indexOf(s.v) * 5 + s.tone, 'v']); if (s.fin) o.push([1 + ON.length + CO.indexOf(s.fin), 'fin']); return o; };
const api = {ON, CO, VO, NB, syl, split, parse, units};
if (typeof module !== 'undefined') module.exports = api; else root.NoiAm = api;
})(typeof self !== 'undefined' ? self : globalThis);
