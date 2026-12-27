/* Hình vẽ tự làm: Voi Con, cảnh trang chủ, biểu tượng menu */
const pic = (n, cls = '') => {
  if (!n) return '';
  if (n === 'voi') return voi('happy');
  if (n.startsWith('c:')) return `<span class="sw ${cls}" style="background:${n.slice(2)}"></span>`;
  if (n.startsWith('t:')) return `<span class="tx ${cls}" lang="th" style="--n:${n.length - 2}">${n.slice(2)}</span>`;
  return PICS[n] ? `<img class="${cls}" alt="" src="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${PICS[n]}</svg>`)}">` : '';
};

/* mood: hi, happy, sad, think, cheer */
const voi = (mood = 'hi') => {
  const joy = mood === 'happy' || mood === 'cheer';
  const eyes = joy ? '<path d="M80 104q9-12 18 0M142 104q9-12 18 0" fill="none" stroke="#4B2B47" stroke-width="5" stroke-linecap="round"/>'
    : `<g fill="#4B2B47"><ellipse cx="89" cy="${mood === 'think' ? 98 : 102}" rx="7.5" ry="9"/><ellipse cx="151" cy="${mood === 'think' ? 98 : 102}" rx="7.5" ry="9"/></g><g fill="#fff"><circle cx="92" cy="98" r="3"/><circle cx="154" cy="98" r="3"/></g>`
      + (mood === 'sad' ? '<path d="M76 88l18-6M164 88l-18-6" stroke="#4B2B47" stroke-width="4" stroke-linecap="round"/><path d="M80 114q-7 11 0 14q7-3 0-14" fill="#7FC4F0"/>' : '');
  const trunk = mood === 'sad' ? 'M120 122C120 150 119 164 108 178' : mood === 'think' ? 'M120 122C120 154 130 168 146 166C156 164 158 154 152 148' : 'M120 122C118 164 158 184 190 164C208 151 211 128 200 110';
  return `<svg class="voi ${mood}" viewBox="0 0 240 240" aria-hidden="true">
  <ellipse cx="120" cy="228" rx="74" ry="9" fill="#4B2B47" opacity=".13"/>
  <path d="M66 172c0-30 24-46 54-46s54 16 54 46v34c0 12-8 20-20 20H86c-12 0-20-8-20-20z" fill="#A5CBEA"/>
  <path d="M174 172v34c0 12-8 20-20 20h-26c26-4 38-28 38-66 5 4 8 8 8 12z" fill="#8AB5DB"/>
  <ellipse cx="120" cy="196" rx="30" ry="24" fill="#DCEEFB"/>
  <g fill="#A5CBEA"><rect x="66" y="196" width="36" height="32" rx="15"/><rect x="138" y="196" width="36" height="32" rx="15"/></g>
  <g fill="#FFF3F6"><circle cx="75" cy="221" r="4"/><circle cx="84" cy="223" r="4"/><circle cx="93" cy="221" r="4"/><circle cx="147" cy="221" r="4"/><circle cx="156" cy="223" r="4"/><circle cx="165" cy="221" r="4"/></g>
  <g class="earL"><path d="M66 60C34 40 6 60 8 96c2 32 30 50 56 40z" fill="#A5CBEA"/><path d="M62 70C40 58 20 70 22 96c2 22 20 34 40 28z" fill="#FFC1D3"/></g>
  <g class="earR"><path d="M174 60c32-20 60 0 58 36-2 32-30 50-56 40z" fill="#8AB5DB"/><path d="M178 70c22-12 42 0 40 26-2 22-20 34-40 28z" fill="#FFB0C7"/></g>
  <path d="M120 38c36 0 62 24 62 60s-26 56-62 56-62-20-62-56 26-60 62-60z" fill="#B4D5F0"/>
  <path d="M150 46c20 10 32 28 32 52 0 36-26 56-62 56-8 0-15-1-22-3 44-2 66-26 66-58 0-18-5-34-14-47z" fill="#9CC4E6"/>
  <path d="${trunk}" fill="none" stroke="#9CC4E6" stroke-width="30" stroke-linecap="round"/><path d="${trunk}" fill="none" stroke="#B4D5F0" stroke-width="22" stroke-linecap="round" transform="translate(-2 -2)"/>
  ${eyes}
  <g fill="#FF9DB8" opacity=".75"><ellipse cx="72" cy="120" rx="10" ry="6.5"/><ellipse cx="${mood === 'sad' ? 168 : 165}" cy="${mood === 'sad' ? 120 : 116}" rx="8" ry="6"/></g>
  <path d="${mood === 'sad' ? 'M88 140q8-8 16 0' : 'M84 134q9 10 20 5'}" fill="none" stroke="#4B2B47" stroke-width="4" stroke-linecap="round"/>
  <g><path d="M76 50Q120 22 164 50" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 12"/>
  <g transform="translate(120 34)"><g fill="#FF8FB1"><ellipse rx="7" ry="13" transform="rotate(-60) translate(0 -9)"/><ellipse rx="7" ry="13" transform="rotate(60) translate(0 -9)"/><ellipse rx="7" ry="13" transform="rotate(120) translate(0 -9)"/><ellipse rx="7" ry="13" transform="rotate(-120) translate(0 -9)"/></g><ellipse rx="7" ry="13" cy="-9" fill="#FFB3C9"/><circle r="6.5" fill="#FFD75E"/></g></g>
  ${mood === 'cheer' ? '<g fill="#FFD75E"><path id="s" d="M30 30l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/><path d="M212 20l4 8 9 1-6 7 1 9-8-4-8 4 1-9-6-7 9-1z"/></g>' : ''}</svg>`;
};

/* Cảnh sông với chùa, dừa, thuyền: lớp xa nhạt dần về màu trời */
const scene = () => {
  const cloud = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="#fff"><circle cx="0" cy="0" r="26"/><circle cx="30" cy="-14" r="32"/><circle cx="66" cy="-4" r="26"/><rect x="-26" y="0" width="118" height="26" rx="13"/></g>`;
  const chedi = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-210c3 26 6 44 10 58l8 26 10 34 22 34v30h-100v-30l22-34 10-34 8-26c4-14 7-32 10-58z" fill="${a}"/><path d="M0-210c3 26 6 44 10 58l8 26 10 34 22 34v30H14c8-60 0-120-14-240z" fill="${b}"/><g fill="${c}"><rect x="-58" y="-30" width="116" height="14" rx="5"/><rect x="-70" y="-16" width="140" height="18" rx="6"/><rect x="-34" y="-96" width="68" height="8" rx="4"/><rect x="-22" y="-128" width="44" height="7" rx="3.5"/></g></g>`;
  const palm = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-6 0C-2-60 8-110 28-150l9 4C20-104 12-56 10 0z" fill="#D9A883"/><g fill="#8FD0AE"><path d="M32-148c-30-30-66-26-84-2 30-10 56-8 84 2z"/><path d="M32-148c-22 6-44 26-46 56 16-26 30-42 46-56z"/><path d="M32-148c2-34 34-52 62-40-26 4-46 18-62 40z"/></g><g fill="#74BD98"><path d="M32-148c30-16 62-4 70 26-22-20-44-26-70-26z"/><path d="M32-148c18 14 30 36 24 62-6-26-14-44-24-62z"/></g><g fill="#C98F6B"><circle cx="28" cy="-140" r="7"/><circle cx="40" cy="-138" r="7"/></g></g>`;
  const sen = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="12" rx="44" ry="9" fill="#8FD0AE"/><path d="M0-34c14 14 16 32 0 44-16-12-14-30 0-44z" fill="#FFB3C9"/><path d="M-24-20C-8-14 0 0 0 10-18 10-28-4-24-20zM24-20C8-14 0 0 0 10 18 10 28-4 24-20z" fill="#FF9DBB"/><path d="M-38-4C-22-8-6 0 0 10-16 16-32 10-38-4zM38-4C22-8 6 0 0 10 16 16 32 10 38-4z" fill="#FFC9D9"/></g>`;
  return `<svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#FFD98A"/></linearGradient><linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDEBE6"/><stop offset="1" stop-color="#94D8D6"/></linearGradient></defs>
  <circle cx="850" cy="110" r="70" fill="url(#gs)"/>
  ${cloud(560, 90, .8, .8)}${cloud(980, 60, 1, .9)}${cloud(150, 150, .7, .6)}
  <path d="M0 290c90-70 170-80 270-30 80-80 190-90 290-10 90-70 200-80 300-10 110-60 220-60 340 10v170H0z" fill="#FBC4D4"/>
  ${chedi(640, 312, .62, '#FFE3B5', '#FBCF98', '#F7BE86')}${chedi(560, 318, .42, '#FFE9C6', '#FCDAAC', '#F8CB98')}
  <path d="M0 330c140-50 280-40 420-14 140-34 260-30 400 0 140-34 260-30 380-4v110H0z" fill="#B9E6CD"/>
  ${chedi(980, 338, .95, '#FFD98A', '#F7BF66', '#EFA957')}
  ${palm(1120, 350, .95)}${palm(790, 344, .7, -1)}${palm(400, 344, .6)}${palm(60, 350, .85)}
  <path d="M0 340h1200v80H0z" fill="url(#gw)"/><path d="M0 340q20 10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v-8H0z" fill="#B9E6CD"/>
  <g class="boat"><path d="M560 366h150c14 0 26-10 34-24 4 26-12 48-40 48H590c-18 0-28-10-30-24z" fill="#F59BB4"/><path d="M560 366h150c14 0 26-10 34-24 1 8 0 15-3 21-10 8-20 12-34 12H563z" fill="#FFC2D2"/><path d="M596 366v-34h70v34" fill="none" stroke="#C98F6B" stroke-width="5"/><path d="M584 334q47-28 94 0z" fill="#FFE08A"/><path d="M631 320q26 2 47 14h-47z" fill="#F7C95F"/></g>
  <g stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"><path d="M120 378h60M300 400h90M480 384h40M820 398h70M1010 380h50"/></g>
  ${sen(230, 384, .8)}${sen(930, 392, .9)}${sen(1140, 384, .7)}${sen(30, 398, .9)}</svg>`;
};

const star = (on, cls = '') => `<svg class="st ${on ? 'on' : ''} ${cls}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4.500l5.900 12.300 13.500 1.800-9.900 9.300 2.500 13.400L24 34.700l-12 6.600 2.500-13.400-9.900-9.300 13.500-1.800z" stroke-width="4" stroke-linejoin="round"/>${on ? '<path d="M14.500 20.500l6-1 3-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' : ''}</svg>`;
const stars3 = n => `<span class="s3" role="img" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;

const svg = (d, x = '') => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const ICON = {
  nha: svg('<path d="M5 15L16 5l11 10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#FFD3DF"/><path d="M16 24c-4-2.500-5-4.500-4-6.500s3.500-1.500 4 .5c.5-2 3-2.500 4-.5s0 4-4 6.500z" fill="#FF8FB1" stroke-width="2"/>'),
  bai: svg('<path d="M16 9c-3-2.500-7-3-11-2.500v18c4-.5 8 0 11 2.500 3-2.500 7-3 11-2.500v-18C23 6 19 6.500 16 9z" fill="#FFE7B0"/><path d="M16 9v18"/>'),
  chu: svg('<rect x="4" y="4" width="24" height="24" rx="8" fill="#CDEFE0"/><path d="M11 23V14c0-3 2-5 5-5s5 2 5 5v9M11 14l3 2"/>'),
  tu: svg('<path d="M6 7a3 3 0 0 1 3-3h17v20H9a3 3 0 0 0-3 3z" fill="#CBE6FA"/><path d="M26 24v4H9a3 3 0 0 1-3-3M12 11h8M12 16h5"/>'),
  choi: svg('<rect x="3" y="9" width="26" height="15" rx="7.500" fill="#E6D9F7"/><path d="M10 14v5M7.500 16.500h5"/><circle cx="20" cy="18" r=".8"/><circle cx="24" cy="15" r=".8"/>'),
  thi: svg('<path d="M8 4h13l5 5v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#FFDCC2"/><path d="M11 17l3.500 3.500L21 13"/>'),
  cup: svg('<path d="M10 5h12v8a6 6 0 0 1-12 0z" fill="#FFE59A"/><path d="M10 7H5c0 5 2 7 5 7M22 7h5c0 5-2 7-5 7M16 19v5M11 27h10"/>'),
  noi: svg('<path d="M5 8a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-9l-6 5v-5H8a3 3 0 0 1-3-3z" fill="#FFD3DF"/><path d="M11 12v4M16 10v8M21 12v4"/>'),
  nghe: svg('<path d="M6 19v-3a10 10 0 0 1 20 0v3"/><rect x="4" y="17" width="7" height="10" rx="3.500" fill="#CBE6FA"/><rect x="21" y="17" width="7" height="10" rx="3.500" fill="#CBE6FA"/>'),
  doc: svg('<path d="M16 11c-3-2-6.500-2.500-10-2v16c3.500-.5 7 0 10 2 3-2 6.500-2.500 10-2V9c-3.500-.5-7 0-10 2z" fill="#E6D9F7"/><path d="M16 11v16M9.500 14l3 .6M9.500 18l3 .6M22.500 14l-3 .6M22.500 18l-3 .6"/>'),
  mic: svg('<rect x="11.500" y="4" width="9" height="15" rx="4.500" fill="#FFE59A"/><path d="M7 15a9 9 0 0 0 18 0M16 24v4M11.500 28h9"/>'),
  loa: svg('<path d="M5 12v8h5l7 6V6l-7 6z" fill="currentColor"/><path d="M21 12c2 2 2 6 0 8M25 8c4 4 4 12 0 16"/>'),
  cham: svg('<path d="M5 20c0-7 4-11 9-11s8 3 8 7-3 6-6 6-4-2-4-4 1.500-3 3-3"/><path d="M3 25h23c2 0 3-1.500 3-4v-5M26 16l3 0M29 16v-4"/>'),
  tim: svg('<path d="M16 27C8 21 4 17 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 5-4 9-12 15z"/>'),
  x: svg('<path d="M8 8l16 16M24 8L8 24"/>'), trai: svg('<path d="M20 6L10 16l10 10"/>'), phai: svg('<path d="M12 6l10 10-10 10"/>'),
  on: svg('<path d="M12 23V8l14-3v15"/><circle cx="8.500" cy="23" r="3.500" fill="#FFB3C9"/><circle cx="22.500" cy="20" r="3.500" fill="#FFB3C9"/>'),
  off: svg('<path d="M12 23V8l14-3v15M4 4l24 24"/><circle cx="8.500" cy="23" r="3.500"/><circle cx="22.500" cy="20" r="3.500"/>'),
  but: svg('<path d="M6 26l2-7L21 6l5 5-13 13z" fill="#FFE59A"/><path d="M18 9l5 5"/>'),
};
