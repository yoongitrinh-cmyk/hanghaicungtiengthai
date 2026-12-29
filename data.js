/* Giáo trình: 10 tuần, 50 bài.
   Từ vựng:  chữ Thái | phiên âm | nghĩa | hình   (hình: tên tranh, "c:#mã màu", hoặc "t:chữ")
   Câu:      các/từ/tách/bằng/gạch chéo | phiên âm | nghĩa   (~ ngăn cách thứ tự từ khác cũng đúng)
   Hội thoại: vai | câu Thái | phiên âm | nghĩa
   Trắc nghiệm riêng: câu hỏi | đáp án đúng | sai | sai | (sai) # giải thích */
const rows = s => (s || '').trim().split('\n').filter(Boolean).map(l => l.split('|').map(x => x.trim()));

/* 44 phụ âm: chữ | từ gọi tên | phiên âm tên | nghĩa | lớp (m trung, h cao, l thấp) | âm đầu | âm cuối | hình */
const LETTERS = rows(`
ก|ไก่|koo kày|con gà|m|k|k|rooster
ข|ไข่|khỏo khày|quả trứng|h|kh|k|egg
ฃ|ขวด|khỏo khùat|cái chai|h|kh|k|bottle-with-popping-cork
ค|ควาย|khoo khwaai|con trâu|l|kh|k|water-buffalo
ฅ|คน|khoo khôn|con người|l|kh|k|person
ฆ|ระฆัง|khoo rá-khang|cái chuông|l|kh|k|bell
ง|งู|ngoo nguu|con rắn|l|ng|ng|snake
จ|จาน|choo chaan|cái đĩa|m|ch|t|fork-and-knife-with-plate
ฉ|ฉิ่ง|chhỏo chhìng|chũm chọe|h|chh||
ช|ช้าง|chhoo chháang|con voi|l|chh|t|elephant
ซ|โซ่|soo sộô|dây xích|l|s|t|chains
ฌ|เฌอ|chhoo chhơơ|cái cây|l|chh||deciduous-tree
ญ|หญิง|yoo yỉng|người phụ nữ|l|y|n|woman
ฎ|ชฎา|đoo chhá-đaa|mũ múa cổ truyền|m|đ|t|crown
ฏ|ปฏัก|too pà-tàk|cây giáo|m|t|t|
ฐ|ฐาน|thỏo thảan|cái bệ|h|th|t|
ฑ|มณโฑ|thoo môn-thôô|nàng Montho|l|th|t|princess
ฒ|ผู้เฒ่า|thoo phụu-thạu|cụ già|l|th|t|old-man
ณ|เณร|noo nêên|chú tiểu|l|n|n|
ด|เด็ก|đoo đềk|em bé|m|đ|t|child
ต|เต่า|too tàu|con rùa|m|t|t|turtle
ถ|ถุง|thỏo thủng|cái túi|h|th|t|shopping-bags
ท|ทหาร|thoo thá-hảan|người lính|l|th|t|guard
ธ|ธง|thoo thông|lá cờ|l|th|t|triangular-flag
น|หนู|noo nủu|con chuột|l|n|n|mouse-face
บ|ใบไม้|boo bay-máai|chiếc lá|m|b|p|leaf-fluttering-in-wind
ป|ปลา|poo plaa|con cá|m|p|p|fish
ผ|ผึ้ง|phỏo phựng|con ong|h|ph||honeybee
ฝ|ฝา|fỏo fảa|cái nắp|h|f||
พ|พาน|phoo phaan|mâm có chân|l|ph|p|
ฟ|ฟัน|foo fan|cái răng|l|f|p|tooth
ภ|สำเภา|phoo sảm-phau|thuyền buồm|l|ph|p|sailboat
ม|ม้า|moo máa|con ngựa|l|m|m|horse
ย|ยักษ์|yoo yák|người khổng lồ|l|y|i|ogre
ร|เรือ|roo rưa|con thuyền|l|r|n|canoe
ล|ลิง|loo ling|con khỉ|l|l|n|monkey
ว|แหวน|woo wẻen|chiếc nhẫn|l|w|o|ring
ศ|ศาลา|sỏo sảa-laa|chòi nghỉ|h|s|t|
ษ|ฤๅษี|sỏo rưư-sỉi|ông ẩn sĩ|h|s|t|
ส|เสือ|sỏo sửa|con hổ|h|s|t|tiger-face
ห|หีบ|hỏo hìip|cái hòm|h|h||
ฬ|จุฬา|loo chù-laa|con diều|l|l|n|kite
อ|อ่าง|oo àang|cái chậu|m|không có âm đầu||bathtub
ฮ|นกฮูก|hoo nốk-hụuk|con cú|l|h||owl
`).map(r => ({ch: r[0], name: r[1], pa: r[2], vi: r[3], cls: r[4], ini: r[5], fin: r[6], pic: r[7], say: r[0].replace('ฃ', 'ข').replace('ฅ', 'ค') + 'อ ' + r[1]}));

/* Nguyên âm: cách viết | đọc mẫu với อ | phiên âm | nhóm (d dài, n ngắn, g ghép) | mẹo | từ ví dụ | phiên âm | nghĩa */
const VOWELS = rows(`
◌า|อา|aa|d|a kéo dài|ตา|taa|mắt
◌ี|อี|ii|d|i kéo dài|ปี|pii|năm
◌ือ|อือ|ưư|d|ư kéo dài; có phụ âm cuối thì bỏ อ|มือ|mưư|bàn tay
◌ู|อู|uu|d|u kéo dài, viết dưới phụ âm|ปู|puu|con cua
เ◌|เอ|êê|d|ê kéo dài, viết trước phụ âm|เท|thêê|đổ, rót
แ◌|แอ|ee|d|e kéo dài, viết trước phụ âm|แม่|mẹe|mẹ
โ◌|โอ|ôô|d|ô kéo dài, viết trước phụ âm|โต|tôô|to lớn
◌อ|ออ|oo|d|o kéo dài (o trong "to")|พอ|phoo|đủ
เ◌อ|เออ|ơơ|d|ơ kéo dài, ôm hai bên phụ âm|เจอ|chơơ|gặp
◌ะ|อะ|à|n|a ngắn, dứt nhanh|จะ|chà|sẽ
◌ิ|อิ|ì|n|i ngắn|คิด|khít|nghĩ
◌ึ|อึ|ừ|n|ư ngắn|ลึก|lứk|sâu
◌ุ|อุ|ù|n|u ngắn, viết dưới phụ âm|ดุ|đù|dữ
เ◌ะ|เอะ|ề|n|ê ngắn|เตะ|tề|đá chân
แ◌ะ|แอะ|è|n|e ngắn|แกะ|kè|con cừu
โ◌ะ|โอะ|ồ|n|ô ngắn; có phụ âm cuối thì biến mất|โต๊ะ|tố|cái bàn
เ◌าะ|เอาะ|ò|n|o ngắn|เกาะ|kò|hòn đảo
เ◌อะ|เออะ|ờ|n|ơ ngắn|เยอะ|yớ|nhiều
เ◌ีย|เอีย|ia|g|giống "ia" trong "bia"|เมีย|mia|vợ
เ◌ือ|เอือ|ưa|g|giống "ưa" trong "mưa"|เสือ|sửa|con hổ
◌ัว|อัว|ua|g|giống "ua" trong "mua"|บัว|bua|hoa sen
ไ◌|ไอ|ay|g|giống "ay" trong "tay"|ไฟ|fay|lửa
ใ◌|ใอ|ay|g|đọc y hệt ไ, chỉ dùng trong 20 từ (xem bài 16)|ใจ|chay|trái tim
เ◌า|เอา|au|g|giống "au" trong "rau"|เรา|rau|chúng ta
◌ำ|อำ|am|g|giống "am" ngắn|ดำ|đam|màu đen
`).map(r => ({f: r[0], say: r[1], pa: r[2], g: r[3], tip: r[4], ex: r[5], exPa: r[6], exVi: r[7]}));

const WEEKS = [
  {n: 1, name: 'Chào Bangkok', sub: 'Thanh điệu, chào hỏi, chữ cái đầu tiên', art: 'auto-rickshaw', col: '#FFD3DF', deep: '#F4A3BB'},
  {n: 2, name: 'Lên núi Chiang Mai', sub: 'Số đếm, gia đình, phụ âm cao', art: 'red-paper-lantern', col: '#FFE7B0', deep: '#F2C35E'},
  {n: 3, name: 'Ăn sập Ayutthaya', sub: 'Phụ âm thấp, món ăn, gọi món', art: 'steaming-bowl', col: '#CDEFE0', deep: '#86CFB0'},
  {n: 4, name: 'Ra biển Phuket', sub: 'Âm cuối, màu sắc, mua sắm', art: 'desert-island', col: '#CBE6FA', deep: '#8CC1E8'},
  {n: 5, name: 'Dạo chợ nổi', sub: 'Quy tắc thanh, trái cây, loại từ', art: 'mango', col: '#FFDCC2', deep: '#F5AF80'},
  {n: 6, name: 'Rừng Khao Yai', sub: 'Ngày giờ, động từ, câu hỏi', art: 'monkey', col: '#DDEFC3', deep: '#A9CF78'},
  {n: 7, name: 'Té nước Songkran', sub: 'Đi lại, hỏi đường, thời tiết', art: 'water-pistol', col: '#C5EDF0', deep: '#7CC8CF'},
  {n: 8, name: 'Hoa đăng Loy Krathong', sub: 'Cơ thể, cảm xúc, đọc đoạn văn', art: 'lotus', col: '#E6D9F7', deep: '#B99FE0'},
  {n: 9, name: 'Ở nhà dân Sukhothai', sub: 'Nghề nghiệp, ngày tháng, nhà ở', art: 'house-with-garden', col: '#F8D8EE', deep: '#DE9CCB'},
  {n: 10, name: 'Dạo phố Siam', sub: 'Quần áo, sở thích, nhờ giúp, rủ rê', art: 'shopping-bags', col: '#D6DDF9', deep: '#98A8E6'},
];

/* k: chu (chữ viết) | tu (từ vựng) | cau (giao tiếp, ngữ pháp) */
/* bảng dùng lại ở bài 16, 17, 22 và trang Chữ cái. Từ có data-say bấm vào là nghe */
const AI20 = `<h3>20 từ viết bằng ใ</h3><p class="mut">Mười hai từ đầu gặp hằng ngày, học trước. Tám từ sau chỉ cần biết mặt. Bấm vào từ để nghe.</p><div class="ai20"><button data-say="ใน"><b lang="th">ใน</b><span class="pa">nay</span><small>trong</small></button><button data-say="ใจ"><b lang="th">ใจ</b><span class="pa">chay</span><small>trái tim, lòng</small></button><button data-say="ให้"><b lang="th">ให้</b><span class="pa">hạy</span><small>cho</small></button><button data-say="ใช้"><b lang="th">ใช้</b><span class="pa">chháy</span><small>dùng</small></button><button data-say="ใช่"><b lang="th">ใช่</b><span class="pa">chhạy</span><small>đúng, phải</small></button><button data-say="ใคร"><b lang="th">ใคร</b><span class="pa">khray</span><small>ai</small></button><button data-say="ใหม่"><b lang="th">ใหม่</b><span class="pa">mày</span><small>mới</small></button><button data-say="ใหญ่"><b lang="th">ใหญ่</b><span class="pa">yày</span><small>to</small></button><button data-say="ใกล้"><b lang="th">ใกล้</b><span class="pa">klạy</span><small>gần</small></button><button data-say="ใต้"><b lang="th">ใต้</b><span class="pa">tạai</span><small>dưới; phía nam</small></button><button data-say="ใบ"><b lang="th">ใบ</b><span class="pa">bay</span><small>chiếc lá; tờ</small></button><button data-say="ใส่"><b lang="th">ใส่</b><span class="pa">sày</span><small>mặc, bỏ vào</small></button><button data-say="ใส"><b lang="th">ใส</b><span class="pa">sảy</span><small>trong veo</small></button><button data-say="ใด"><b lang="th">ใด</b><span class="pa">đay</span><small>nào (văn viết)</small></button><button data-say="ใฝ่"><b lang="th">ใฝ่</b><span class="pa">fày</span><small>khao khát</small></button><button data-say="ใคร่"><b lang="th">ใคร่</b><span class="pa">khrạy</span><small>muốn (văn viết)</small></button><button data-say="ใย"><b lang="th">ใย</b><span class="pa">yay</span><small>tơ, sợi</small></button><button data-say="ใบ้"><b lang="th">ใบ้</b><span class="pa">bạy</span><small>câm</small></button><button data-say="หลงใหล"><b lang="th">หลงใหล</b><span class="pa">lổng-lảy</span><small>say mê</small></button><button data-say="สะใภ้"><b lang="th">สะใภ้</b><span class="pa">sà-pháy</span><small>con dâu, chị em dâu</small></button></div>`;
const DOIDANG = `<h3>Nguyên âm đổi dạng khi có âm cuối</h3><table class="stack"><thead><tr><th>Đứng một mình</th><th>Có âm cuối</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td lang="th">◌ะ</td><td><span lang="th">◌ั◌</span></td><td><span lang="th" data-say="รัก">รัก</span> rák, yêu</td></tr>
<tr><td lang="th">เ◌ะ</td><td><span lang="th">เ◌็◌</span></td><td><span lang="th" data-say="เล็ก">เล็ก</span> lếk, nhỏ</td></tr>
<tr><td lang="th">แ◌ะ</td><td><span lang="th">แ◌็◌</span></td><td><span lang="th" data-say="แข็ง">แข็ง</span> khẻng, cứng</td></tr>
<tr><td lang="th">โ◌ะ</td><td>không viết gì</td><td><span lang="th" data-say="นก">นก</span> nốk, con chim</td></tr>
<tr><td lang="th">◌ือ</td><td><span lang="th">◌ื◌</span> (bỏ <span lang="th">อ</span>)</td><td><span lang="th" data-say="มืด">มืด</span> mựưt, tối</td></tr>
<tr><td lang="th">เ◌อ</td><td><span lang="th">เ◌ิ◌</span></td><td><span lang="th" data-say="เดิน">เดิน</span> đơơn, đi bộ</td></tr>
<tr><td><span lang="th">เ◌อ</span> gặp <span lang="th">ย</span></td><td><span lang="th">เ◌ย</span> (bỏ <span lang="th">อ</span>)</td><td><span lang="th" data-say="เคย">เคย</span> khơơi, đã từng</td></tr>
<tr><td lang="th">◌ัว</td><td><span lang="th">◌ว◌</span> (bỏ <span lang="th">◌ั</span>)</td><td><span lang="th" data-say="สวย">สวย</span> sủai, đẹp</td></tr></tbody></table>`;
const LUAT = `<table class="stack luat"><thead><tr><th>Lớp</th><th>Sống, không dấu</th><th>Chết, nguyên âm ngắn</th><th>Chết, nguyên âm dài</th><th><span class="dau" lang="th">◌่</span>máai ềêk</th><th><span class="dau" lang="th">◌้</span>máai thôô</th><th><span class="dau" lang="th">◌๊</span>máai trii</th><th><span class="dau" lang="th">◌๋</span>máai chàt-tà-waa</th></tr></thead><tbody>
<tr><td><b>Trung</b></td><td>ngang <span lang="th" data-say="ปา">ปา</span></td><td>thấp <span lang="th" data-say="กับ">กับ</span></td><td>thấp <span lang="th" data-say="บาท">บาท</span></td><td>thấp <span lang="th" data-say="ป่า">ป่า</span></td><td>rơi <span lang="th" data-say="ป้า">ป้า</span></td><td>cao <span lang="th" data-say="โต๊ะ">โต๊ะ</span></td><td>lên <span lang="th" data-say="จ๋า">จ๋า</span></td></tr>
<tr><td><b>Cao</b></td><td><b>lên</b> <span lang="th" data-say="ขา">ขา</span></td><td>thấp <span lang="th" data-say="ผัก">ผัก</span></td><td>thấp <span lang="th" data-say="ขวด">ขวด</span></td><td>thấp <span lang="th" data-say="ข่าว">ข่าว</span></td><td>rơi <span lang="th" data-say="ข้าว">ข้าว</span></td><td>–</td><td>–</td></tr>
<tr><td><b>Thấp</b></td><td>ngang <span lang="th" data-say="มา">มา</span></td><td><b>cao</b> <span lang="th" data-say="รัก">รัก</span></td><td><b>rơi</b> <span lang="th" data-say="มาก">มาก</span></td><td><b>rơi</b> <span lang="th" data-say="แม่">แม่</span></td><td><b>cao</b> <span lang="th" data-say="ม้า">ม้า</span></td><td>–</td><td>–</td></tr></tbody></table>`;
const LESSONS = [];
const L = (w, k, t, th, goal, o) => LESSONS.push({id: LESSONS.length + 1, w, k, t, th, goal, intro: o.intro || [], letters: o.letters || '', vowels: o.vowels || '',
  items: rows(o.items).map(r => ({th: r[0], pa: r[1], vi: r[2], pic: r[3] || ''})),
  sents: rows(o.sents).map(r => ({alts: r[0].split('~').map(a => a.split('/')), pa: r[1], vi: r[2]})),
  dialog: rows(o.dialog).map(r => ({who: r[0], th: r[1], pa: r[2], vi: r[3]})),
  qs: (o.qs || '').trim().split('\n').filter(Boolean).map(l => { const [a, ex] = l.split('#'); const p = a.split('|').map(x => x.trim()); return {q: p[0], a: p.slice(1), ex: (ex || '').trim()}; }),
  tip: o.tip || '', table: o.table || ''});

/* ───────── TUẦN 1 ───────── */
L(1, 'chu', 'Năm thanh điệu', 'เสียงวรรณยุกต์', 'Nghe ra 5 giọng của tiếng Thái và hiểu cách đọc phiên âm trong trang này', {
  intro: [
    'Tiếng Thái giống tiếng Việt ở điểm tuyệt vời nhất: <b>có thanh điệu</b>. Cùng một âm “khaa” mà đổi giọng là đổi nghĩa: <b>คา</b> mắc kẹt, <b>ข่า</b> củ riềng, <b>ค่า</b> giá trị, <b>ค้า</b> buôn bán, <b>ขา</b> cái chân. Bạn đã quen với 6 thanh rồi nên 5 thanh này học rất nhanh.',
    'Phiên âm ở đây mượn dấu tiếng Việt: <b>không dấu</b> = ngang, <b>huyền</b> = thấp, <b>nặng</b> = rơi, <b>sắc</b> = cao, <b>hỏi</b> = lên. Dấu chỉ là gợi ý gần đúng. <b>Nét màu nằm dưới mỗi tiếng</b> mới là đường giọng thật: nhìn nét lên xuống, bấm loa rồi bắt chước.',
    'Thanh <b>rơi</b> là thanh lạ nhất, tiếng Việt không có dấu nào giống hẳn nên đành mượn dấu nặng. <b>Đừng đọc như dấu nặng!</b> Dấu nặng thì thấp, ngắn và nghẹn cổ. Thanh rơi bắt đầu <b>cao</b> rồi thả dài xuống, không nghẹn. Cứ thấy nét <b>đỏ</b> là thả giọng từ trên cao xuống.',
    'Chữ viết đôi (<b>aa, ii, oo</b>) là đọc dài, viết đơn là đọc ngắn. Chữ <b>h</b> đi kèm (<b>kh, ph, th, chh</b>) là bật hơi mạnh. Riêng <b>ph</b> là “p” bật hơi, không phải “f”.',
    'Chưa biết mặt chữ Thái cũng không sao: hai bài đầu bạn chỉ cần <b>nghe và nhìn phiên âm</b>, bài 3 mới học chữ. Biết trước hai điều cho đỡ lạ: câu Thái viết <b>liền, không cách từng từ</b>; và chữ <b>ห</b> đứng trước một số chữ như ม thì <b>câm</b>, nên หมา đọc “mảa”, ใหม่ đọc “mày”. Còn trong ห้า thì ห vẫn đọc là “h”.'],
  items: `
มา|maa|đến, lại đây|
ข่า|khàa|củ riềng|
ห้า|hạa|số năm|t:5
ม้า|máa|con ngựa|horse
หมา|mảa|con chó|dog-face
ขาว|khảao|màu trắng|c:#FFFFFF
ข่าว|khàao|tin tức|newspaper
ข้าว|khạao|cơm, gạo|cooked-rice
ใหม่|mày|mới|sparkles
ไม่|mạy|không|cross-mark
ไหม|mảy|…không? (từ để hỏi)|red-question-mark
ไป|pay|đi|person-walking`,
  qs: `
Tiếng Thái có mấy thanh điệu?|5|4|6|8#Ngang, thấp, rơi, cao, lên: tất cả là 5 thanh.
Trong phiên âm của trang này, “mảa” (dấu hỏi) là thanh gì?|Thanh lên|Thanh thấp|Thanh rơi|Thanh cao#Dấu hỏi dùng để ghi thanh lên, như หมา (con chó).
Âm “ph” trong phiên âm đọc thế nào?|“p” bật hơi mạnh|giống “ph” trong “phở”|giống “b”|không đọc#ph là p có bật hơi. Âm giống “ph” tiếng Việt được ghi là f.
“maa” khác “ma” ở chỗ nào?|“maa” đọc dài hơn|“maa” đọc cao hơn|“maa” đọc hai lần|Không khác gì#Nguyên âm viết đôi là đọc dài.`,
  tip: 'Câu líu lưỡi vui: “ไม้ใหม่ไม่ไหม้ไหม” nghĩa là “Gỗ mới không cháy, đúng không?”. Cả năm chữ đều nghe na ná “mai”, phải bắt đúng giọng mới hiểu: “máai mày mạy mạy mảy”.'});

L(1, 'cau', 'Chào hỏi lịch sự', 'การทักทาย', 'Chào, cảm ơn, xin lỗi đúng phép lịch sự của người Thái', {
  intro: [
    'Người Thái luôn thêm một từ lịch sự ở cuối câu, giống chữ “ạ”. <b>Nam nói ครับ</b> (khráp). <b>Nữ nói ค่ะ</b> (khạ) khi kể, trả lời và <b>คะ</b> (khá) khi hỏi.',
    'สวัสดี dùng cho cả “xin chào” và “tạm biệt”, vào mọi giờ trong ngày. Khi chào, chắp hai tay trước ngực và hơi cúi đầu. Cử chỉ này gọi là <b>wai</b> (ไหว้).',
    'Hai chỗ nghe sẽ khác phiên âm khi nói nhanh: <b>ไหม</b> hay thành thanh cao, nghe như “mái”, và <b>ครับ</b> hay rụng chữ r, nghe như “kháp”. Bạn đọc rõ theo phiên âm vẫn đúng.'],
  items: `
สวัสดี|sà-wàt-đii|xin chào|waving-hand
ครับ|khráp|ạ (nam nói)|man
ค่ะ|khạ|ạ (nữ nói, khi trả lời)|woman
คะ|khá|ạ? (nữ nói, khi hỏi)|person-raising-hand
ขอบคุณ|khòop-khun|cảm ơn|folded-hands
ขอโทษ|khỏo-thộôt|xin lỗi|pleading-face
ไม่เป็นไร|mạy pên ray|không sao đâu|ok-hand
สบายดี|sà-baai-đii|khỏe|flexed-biceps
แล้วเจอกัน|léeo chơơ kan|hẹn gặp lại|handshake
ลาก่อน|laa kòon|tạm biệt (khi xa lâu)|airplane-departure
โชคดี|chhộôk-đii|chúc may mắn|four-leaf-clover`,
  sents: `
คุณ/สบายดี/ไหม/ครับ|khun sà-baai-đii mảy khráp|Bạn khỏe không ạ? (nam nói)
ขอบคุณ/มาก/ค่ะ|khòop-khun mạak khạ|Cảm ơn nhiều ạ. (nữ nói)`,
  dialog: `
A|สวัสดีครับ สบายดีไหมครับ|sà-wàt-đii khráp, sà-baai-đii mảy khráp|Xin chào, bạn khỏe không?
B|สบายดีค่ะ แล้วคุณล่ะคะ|sà-baai-đii khạ, léeo khun lạ khá|Mình khỏe, còn bạn thì sao?
A|สบายดีครับ ขอบคุณครับ|sà-baai-đii khráp, khòop-khun khráp|Mình khỏe, cảm ơn bạn.
B|แล้วเจอกันค่ะ|léeo chơơ kan khạ|Hẹn gặp lại nhé.`,
  qs: `
Bạn nữ muốn hỏi một câu lịch sự thì kết thúc bằng từ nào?|คะ (khá)|ค่ะ (khạ)|ครับ (khráp)|ไหม (mảy)#Nữ dùng คะ cho câu hỏi, ค่ะ cho câu trả lời.
Ai đó nói ขอโทษ với bạn. Bạn đáp lại thế nào?|ไม่เป็นไร|สวัสดี|โชคดี|ลาก่อน#ไม่เป็นไร nghĩa là “không sao đâu”.
Cử chỉ chắp tay chào của người Thái gọi là gì?|wai (ไหว้)|tuk-tuk|songkran|sabai#Wai là chắp tay trước ngực và hơi cúi đầu.`,
  tip: '“Mạy pên ray” là câu cửa miệng của người Thái, vừa là “không có gì”, vừa là “kệ đi, đừng lo”.'});

L(1, 'chu', '9 phụ âm trung', 'อักษรกลาง', 'Nhận mặt và gọi tên 9 chữ đầu tiên', {
  intro: [
    'Tiếng Thái có <b>44 phụ âm</b>, chia thành 3 lớp: <b>trung, cao, thấp</b>. Lớp quyết định cách đọc thanh, nên hãy nhớ chữ kèm lớp. Mình bắt đầu bằng lớp trung vì ít chữ và dễ nhất.',
    'Mỗi chữ có một tên gọi kèm con vật, đồ vật, kiểu “A con gà”. Ví dụ ก gọi là <b>koo kày</b> (ก gà). Khi đọc trong từ, ก chỉ là âm “k”.',
    '<b>ก จ ต ป</b> đọc <b>không bật hơi</b>. Để tay trước miệng, gần như không thấy gió: ก như “c” trong “cá”, จ như “ch” trong “cha”, ต như “t” trong “ta”. Chữ <b>ป</b> hay sai nhất: đặt môi như sắp nói “b” nhưng cổ họng không rung, cũng không phả hơi. Còn ด và บ y hệt “đ” và “b” tiếng Việt.',
    'Chữ <b>อ</b> đặc biệt: đứng đầu từ thì câm, chỉ để “đỡ” nguyên âm. ฎ ฏ đọc giống hệt ด ต nhưng rất ít gặp, chỉ cần nhận mặt.'],
  letters: 'กจฎฏดตบปอ',
  items: `
กา|kaa|con quạ|
ตา|taa|mắt|eye
ปา|paa|ném|
อา|aa|cô, chú (em của bố)|
จาน|chaan|cái đĩa|fork-and-knife-with-plate
ดาว|đaao|ngôi sao|star
บาท|bàat|đồng baht|coin`,
  qs: `
Có bao nhiêu phụ âm trung?|9|11|24|44#9 trung + 11 cao + 24 thấp = 44 phụ âm.
Chữ nào câm khi đứng đầu từ?|อ|ก|ด|บ#อ chỉ đỡ nguyên âm, như trong อา (aa).
Âm “ch” không bật hơi (giống “cha” tiếng Việt) là chữ nào?|จ|ช|ฉ|ซ#จ đọc nhẹ như “ch” tiếng Việt. ช và ฉ bật hơi, ghi là chh.`,
  tip: 'Mẹo nhớ hình: ด quay vòng tròn vào trong, ต y hệt nhưng đầu có vết lõm. บ và ป chỉ khác nhau ở cái đuôi cao.'});

L(1, 'chu', '9 nguyên âm dài', 'สระเสียงยาว', 'Ghép phụ âm với nguyên âm dài để đọc từ thật', {
  intro: [
    'Nguyên âm Thái có thể đứng <b>sau, trước, trên, dưới</b> hoặc ôm quanh phụ âm. Vòng tròn ◌ bên dưới là chỗ đặt phụ âm.',
    'Dù viết ở đâu, bạn luôn đọc <b>phụ âm trước, nguyên âm sau</b>. Ví dụ โ + ต = โต, đọc “tôô”, không phải “ôt”.'],
  vowels: 'd',
  items: `
ปู|puu|con cua|crab
ดี|đii|tốt|thumbs-up
มือ|mưư|bàn tay|raised-hand
งู|nguu|con rắn|snake
เท|thêê|đổ, rót|
แม่|mẹe|mẹ|woman
โต|tôô|to lớn, lớn lên|
พอ|phoo|đủ|
เธอ|thơơ|cậu, cô ấy|
ปี|pii|năm (12 tháng)|calendar
เจอ|chơơ|gặp|`,
  qs: `
Từ โต đọc là gì?|tôô|ôt|too|tuu#โ viết trước nhưng đọc sau: t + ôô.
Nguyên âm nào viết ở dưới phụ âm?|◌ู|◌ี|เ◌|◌า#◌ู (uu) nằm dưới, như ปู (con cua).
Ghép ด + ◌ี được từ gì?|ดี (đii), tốt|ดา (đaa)|ตี (tii)|ดู (đuu)#ด là đ, ◌ี là ii.`,
  tip: 'Kéo dài thật sự nhé! Người Thái phân biệt dài ngắn rất rõ, đọc ngắn đi là thành từ khác.'});

L(1, 'cau', 'Giới thiệu bản thân', 'แนะนำตัว', 'Nói tên, quốc tịch và làm quen với người mới', {
  intro: [
    'Khung câu đầu tiên của bạn: <b>[Tôi] + ชื่อ + [tên]</b> = “Tôi tên là…”. Không cần thêm chữ “là”.',
    'Nam tự xưng <b>ผม</b>, nữ tự xưng <b>ฉัน</b> hoặc trang trọng hơn là <b>ดิฉัน</b>. Gọi người đối diện là <b>คุณ</b>.',
    '<b>ฉัน</b> viết ra là thanh lên, “chhản”. Nhưng khi nói chuyện, người Thái thường đọc thành <b>thanh cao</b>: “chhán”, và ดิฉัน thành “đì-chhán”. Nghe hai kiểu đều là một từ, bạn đọc theo phiên âm vẫn đúng.',
    '<b>เป็น</b> nghĩa là “là”, dùng cho nghề nghiệp, quốc tịch: ฉันเป็นคนเวียดนาม.',
    '“Cũng” là <b>ก็</b> (kọo), đứng sau chủ ngữ, trước động từ: ฉันก็เป็นคนเวียดนาม = tôi cũng là người Việt Nam.'],
  items: `
ผม|phổm|tôi (nam nói)|man
ฉัน|chhản|tôi (nữ nói)|woman
ดิฉัน|đì-chhản|tôi (nữ, trang trọng)|woman-office-worker
คุณ|khun|bạn, anh, chị|index-pointing-at-the-viewer
ชื่อ|chhựư|tên, tên là|label
อะไร|à-ray|cái gì|red-question-mark
เป็น|pên|là|
คน|khôn|người|person
เวียดนาม|wịat-naam|Việt Nam|
ไทย|thay|Thái|
ประเทศ|prà-thệêt|đất nước|globe-showing-asia-australia
ยินดีที่ได้รู้จัก|yin-đii thịi đạai rúu-chàk|rất vui được làm quen|smiling-face-with-smiling-eyes`,
  sents: `
ผม/ชื่อ/นัม/ครับ|phổm chhựư nam khráp|Tôi tên là Nam ạ.
ฉัน/เป็น/คน/เวียดนาม/ค่ะ|chhản pên khôn wịat-naam khạ|Tôi là người Việt Nam ạ. (nữ nói)
คุณ/ชื่อ/อะไร/คะ|khun chhựư à-ray khá|Bạn tên là gì ạ? (nữ hỏi)`,
  dialog: `
A|สวัสดีค่ะ คุณชื่ออะไรคะ|sà-wàt-đii khạ, khun chhựư à-ray khá|Xin chào, bạn tên là gì?
B|ผมชื่อต้นครับ แล้วคุณล่ะครับ|phổm chhựư Tộn khráp, léeo khun lạ khráp|Mình tên Ton, còn bạn?
A|ฉันชื่อมายค่ะ ฉันเป็นคนเวียดนามค่ะ|chhản chhựư Maai khạ, chhản pên khôn wịat-naam khạ|Mình tên My, mình là người Việt Nam.
B|ยินดีที่ได้รู้จักครับ|yin-đii thịi đạai rúu-chàk khráp|Rất vui được làm quen.`,
  qs: `
Bạn nam tự xưng là gì?|ผม|ฉัน|ดิฉัน|คุณ#ผม (phổm) là “tôi” cho nam. Từ này cũng có nghĩa là “tóc”.
“Tôi tên là Mai” nói thế nào (nữ)?|ฉันชื่อมาย|ฉันเป็นมาย|มายชื่อฉัน|ชื่อฉันเป็น#Khung câu: tôi + ชื่อ + tên.`,
  tip: 'Người Thái nào cũng có biệt danh ngắn (ชื่อเล่น) như Ton, Ploy, Bank, Mai. Hãy chọn cho mình một biệt danh Thái đi!'});

/* ───────── TUẦN 2 ───────── */
L(2, 'tu', 'Số từ 0 đến 10', 'ตัวเลข ๐–๑๐', 'Đếm đến 10 và nhận mặt chữ số Thái', {
  intro: [
    'Thái có bộ chữ số riêng: <b>๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙</b>. Ngoài đời dùng số thường là chính, nhưng bạn sẽ gặp số Thái trên bảng giá vé, chùa, tiền giấy.',
    'Để ý สาม (sảam), สี่ (sìi) và สิบ (sìp): nghe hơi giống “tam, tứ, thập” đó.',
    'Trên chữ ย của ศูนย์ có dấu <b>◌์</b>. Chữ nào mang dấu này thì <b>câm</b>, nên ศูนย์ chỉ đọc “sủun”.'],
  items: `
ศูนย์|sủun|số 0|t:๐
หนึ่ง|nừng|số 1|t:๑
สอง|sỏong|số 2|t:๒
สาม|sảam|số 3|t:๓
สี่|sìi|số 4|t:๔
ห้า|hạa|số 5|t:๕
หก|hồk|số 6|t:๖
เจ็ด|chềt|số 7|t:๗
แปด|pèet|số 8|t:๘
เก้า|kạao|số 9|t:๙
สิบ|sìp|số 10|t:๑๐
อายุ|aa-yú|tuổi|birthday-cake`,
  sents: `
น้อง/อายุ/ห้า/ปี|nóong aa-yú hạa pii|Em ấy 5 tuổi.
ฉัน/มี/เพื่อน/สาม/คน|chhản mii phựan sảam khôn|Tôi có ba người bạn.`,
  qs: `
Người Thái nhắn tin “555” nghĩa là gì?|hahaha (đang cười)|gọi cảnh sát|chúc ngủ ngon|hết tiền#5 đọc là “hạa”, nên 555 = ha ha ha.
Chữ số Thái ๔ là số mấy?|4|5|6|8#๔ là 4 (สี่), dễ nhầm với ๕ là 5 (ห้า).
Chữ số Thái ๙ là số mấy?|9|6|7|1#๙ là 9 (เก้า), con số may mắn của người Thái.`,
  tip: 'Số 9 là số may mắn vì เก้า nghe giống ก้าว, nghĩa là “tiến bước”.'});

L(2, 'chu', '11 phụ âm cao', 'อักษรสูง', 'Nhận mặt 11 chữ lớp cao', {
  intro: [
    'Lớp cao gồm 11 chữ. Khi không có dấu thanh, <b>âm tiết sống</b> (kết thúc bằng nguyên âm dài hoặc âm vang m, n, ng…) đọc <b>thanh lên</b>: ขา “khảa”, ฝน “fổn”. Vì vậy tên chữ cũng lên giọng: ข là “khỏo khày”.',
    'Còn <b>âm tiết chết</b> (kết thúc bằng k, t, p hoặc nguyên âm ngắn) thì lớp cao đọc <b>thanh thấp</b>: ขวด “khùat”, หก “hồk”. Bài 17 và 22 sẽ học kĩ phần sống chết này.',
    'ข ฉ ฐ ถ ผ là âm <b>bật hơi</b>: để tay trước miệng phải thấy gió phả ra. ถ giống “th” trong “thỏ”. ข là “c” bật hơi, <b>không khàn trong cổ</b> như “kh” trong “khá”. ผ là “p” bật hơi, không phải “ph” trong “phở”.',
    '<b>ฃ</b> là chữ cổ, ngày nay không còn từ nào dùng, chỉ cần nhận mặt. ศ ษ ส đều đọc là “s”, trong đó <b>ส</b> gặp nhiều nhất.'],
  letters: 'ขฃฉฐถผฝศษสห',
  items: `
ขา|khảa|chân|leg
ผี|phỉi|con ma|ghost
ถุง|thủng|cái túi|shopping-bags
ฝน|fổn|mưa|cloud-with-rain
สี|sỉi|màu sắc|artist-palette
หู|hủu|tai|ear
หัว|hủa|đầu|
ผึ้ง|phựng|con ong|honeybee
เสือ|sửa|con hổ|tiger-face
ฉลาม|chhà-lảam|cá mập|shark`,
  qs: `
Phụ âm cao không có dấu thanh, âm tiết sống, đọc thanh gì?|Thanh lên|Thanh ngang|Thanh cao|Thanh rơi#Ví dụ ขา đọc “khảa”, หู đọc “hủu”.
Nhóm nào toàn chữ đọc là “s”?|ศ ษ ส|ข ฃ ค|ถ ฐ ท|ผ ฝ พ#Ba chữ này đều là âm s, đều thuộc lớp cao.
ผ và ฝ khác nhau thế nào?|ผ là ph, ฝ (đuôi dài) là f|ผ là f, ฝ là ph|ผ là b, ฝ là p|Không khác#Đuôi kéo cao lên là f, giống cặp พ (ph) và ฟ (f).`,
  tip: 'Câu nhớ lớp cao của học sinh Thái: “ผี ฝาก ถุง ข้าว สาร ให้ ฉัน”, nghĩa là “Con ma gửi túi gạo cho tôi”.'});

L(2, 'chu', '9 nguyên âm ngắn', 'สระเสียงสั้น', 'Phân biệt cặp dài và ngắn', {
  intro: [
    'Mỗi nguyên âm dài có một người em sinh đôi đọc <b>ngắn, dứt khoát</b>. Nhiều âm ngắn được viết thêm <b>ะ</b> ở cuối: เ◌ dài, เ◌ะ ngắn.',
    'Bí mật nhỏ: khi hai phụ âm đứng cạnh nhau mà không có nguyên âm, hãy tự thêm <b>“ô” ngắn</b>. Vì vậy นก đọc là “nốk”, คน đọc là “khôn”.',
    'Tiếng chỉ có nguyên âm ngắn mà không có âm cuối thì dứt rất nhanh và thanh cũng đổi: จะ “chà”, และ “lé”. Đó là <b>âm tiết chết</b>, bài 17 sẽ giải thích.'],
  vowels: 'n',
  items: `
จะ|chà|sẽ|
คิด|khít|nghĩ|thinking-face
ลึก|lứk|sâu|
ดุ|đù|dữ|angry-face
เตะ|tề|đá (bằng chân)|soccer-ball
และ|lé|và|plus
แกะ|kè|con cừu|ewe
โต๊ะ|tố|cái bàn|
เกาะ|kò|hòn đảo|desert-island
เยอะ|yớ|nhiều|
นก|nốk|con chim|bird
ผัก|phàk|rau|leafy-green`,
  qs: `
Từ นก không viết nguyên âm. Âm ẩn bên trong là gì?|ô ngắn|a ngắn|i ngắn|u ngắn#น + (ô) + ก = nốk, con chim.
Dấu hiệu nào thường cho biết nguyên âm ngắn?|Có ะ ở cuối|Có า ở cuối|Có โ ở đầu|Có อ ở cuối#Ví dụ แกะ (kè) ngắn, แก (kee) dài.
Cặp nào là “dài – ngắn” của cùng một âm?|◌ี – ◌ิ|◌ี – ◌ู|◌า – ◌ิ|เ◌ – โ◌ะ#ii dài và i ngắn.`,
  tip: 'Mẹo nhìn: ◌ิ có thêm một nét đứng thành ◌ี. Thêm nét là thêm hơi, đọc dài hơn.'});

L(2, 'tu', 'Gia đình', 'ครอบครัว', 'Gọi tên người thân trong nhà', {
  intro: [
    'Giống tiếng Việt, người Thái phân biệt bên nội và bên ngoại: <b>ปู่ ย่า</b> là ông bà nội, <b>ตา ยาย</b> là ông bà ngoại.',
    '<b>พี่</b> là anh hoặc chị, <b>น้อง</b> là em. Thêm <b>ชาย</b> (nam) hoặc <b>สาว</b> (nữ) để nói rõ. Gọi người bán hàng lớn hơn mình là “พี่” rất thân thiện.'],
  items: `
ครอบครัว|khrọop-khrua|gia đình|house-with-garden
พ่อ|phọo|bố|man
แม่|mẹe|mẹ|woman
พี่ชาย|phịi-chhaai|anh trai|
พี่สาว|phịi-sảao|chị gái|
น้องชาย|nóong-chhaai|em trai|boy
น้องสาว|nóong-sảao|em gái|girl
ปู่|pùu|ông nội|old-man
ย่า|yạa|bà nội|old-woman
ตา|taa|ông ngoại|
ยาย|yaai|bà ngoại|
ลูก|lụuk|con (cái)|baby
แฟน|feen|người yêu|two-hearts`,
  sents: `
นี่/คือ/แม่/ของ/ผม|nịi khưư mẹe khỏong phổm|Đây là mẹ của tôi. (nam nói)
ฉัน/มี/พี่ชาย/หนึ่ง/คน|chhản mii phịi-chhaai nừng khôn|Tôi có một anh trai.
ครอบครัว/ของ/ฉัน/มี/สี่/คน|khrọop-khrua khỏong chhản mii sìi khôn|Gia đình tôi có bốn người.`,
  qs: `
Mẹ của mẹ bạn, tiếng Thái gọi là gì?|ยาย|ย่า|ป้า|แม่#ยาย là bà ngoại, ย่า là bà nội.
พี่ dùng để gọi ai?|Người lớn tuổi hơn mình một chút|Em bé|Ông bà|Con vật#พี่ là anh hoặc chị, น้อง là em.`,
  tip: 'ตา vừa là “mắt”, vừa là “ông ngoại”. Nghe cả câu là hiểu ngay.'});

L(2, 'cau', 'Câu với “là” và “không phải”', 'เป็น / ไม่ใช่', 'Đặt câu khẳng định, phủ định, xác nhận', {
  intro: [
    'Trật tự câu Thái y như tiếng Việt: <b>Chủ ngữ + động từ + tân ngữ</b>. Không chia động từ, không đổi theo số nhiều.',
    '<b>เป็น</b>: là (nghề, quốc tịch). <b>คือ</b>: chính là (giới thiệu, định nghĩa). Phủ định của cả hai là <b>ไม่ใช่</b>.',
    'Thêm <b>ใช่ไหม</b> vào cuối câu để hỏi “…phải không?”. “Của” là <b>ของ</b>, cũng đứng y như tiếng Việt: เพื่อนของฉัน = bạn của tôi.',
    '<b>นี่</b> (nịi, đây) và <b>นั่น</b> (nạn, đó) đứng một mình, thanh rơi. Muốn nói “cái <b>này</b>, cái <b>kia</b>” thì đổi sang thanh cao: <b>นี้</b> (níi), <b>นั้น</b> (nán), như อันนี้ = cái này.'],
  items: `
ใช่|chhạy|đúng, phải|check-mark-button
ไม่ใช่|mạy chhạy|không phải|cross-mark
ใช่ไหม|chhạy mảy|phải không?|red-question-mark
คือ|khưư|chính là|
นี่|nịi|đây, này|backhand-index-pointing-down
นั่น|nạn|đó, kia|backhand-index-pointing-up
เขา|khảu|anh ấy, cô ấy|person
ของ|khỏong|của|
นักเรียน|nák-rian|học sinh|student
นักศึกษา|nák-sừk-sảa|sinh viên|graduation-cap
ครู|khruu|thầy cô giáo|teacher
หมอ|mỏo|bác sĩ|health-worker
เพื่อน|phựan|bạn bè|people-hugging`,
  sents: `
ฉัน/เป็น/นักศึกษา|chhản pên nák-sừk-sảa|Tôi là sinh viên.
เขา/ไม่ใช่/หมอ|khảu mạy chhạy mỏo|Anh ấy không phải là bác sĩ.
นี่/คือ/เพื่อน/ของ/ฉัน|nịi khưư phựan khỏong chhản|Đây là bạn của tôi.
คุณ/เป็น/ครู/ใช่ไหม|khun pên khruu chhạy mảy|Bạn là giáo viên phải không?`,
  qs: `
Trật tự câu cơ bản của tiếng Thái là gì?|Chủ ngữ + động từ + tân ngữ|Chủ ngữ + tân ngữ + động từ|Động từ + chủ ngữ + tân ngữ|Tân ngữ + động từ + chủ ngữ#Giống hệt tiếng Việt.
Phủ định của “เขาเป็นครู” là gì?|เขาไม่ใช่ครู|เขาไม่เป็นไรครู|เขาไหมครู|ไม่เขาครู#Dùng ไม่ใช่ thay cho เป็น.`,
  tip: 'เขา theo chữ viết là “khảu”, nhưng khi nói nhanh người Thái thường đọc thành “kháu”.'});

/* ───────── TUẦN 3 ───────── */
L(3, 'chu', 'Phụ âm thấp: nhóm bật hơi', 'อักษรต่ำคู่', '14 chữ thấp có “anh em” bên lớp cao', {
  intro: [
    'Lớp thấp có 24 chữ, mình chia làm hai bài. 14 chữ này có âm <b>giống các chữ lớp cao</b> (ค giống ข, ท giống ถ…) nhưng thanh khác. Âm tiết sống không dấu đọc <b>ngang</b>: คา “khaa”, còn ขา “khảa”.',
    'Âm tiết chết không dấu thì tùy nguyên âm: <b>ngắn</b> đọc <b>cao</b> (พัด “phát”), <b>dài</b> đọc <b>rơi</b> (ชอบ “chhọop”).',
    'ค ช ท พ cũng <b>bật hơi mạnh</b> như ข ฉ ถ ผ. Đừng lẫn với bốn chữ không bật hơi ở bài 3: ก–ค, จ–ช, ต–ท, ป–พ. Để tay trước miệng: có gió là ค ช ท พ, không gió là ก จ ต ป.',
    'Hãy ưu tiên nhớ 6 chữ hay gặp: <b>ค ช ซ ท พ ฟ</b>. Các chữ ฆ ฌ ฑ ฒ ธ ภ chủ yếu nằm trong từ gốc Phạn, còn <b>ฅ</b> là chữ cổ, nay không từ nào dùng nữa.'],
  letters: 'คฅฆชซฌฑฒทธพฟภฮ',
  items: `
ควาย|khwaai|con trâu|water-buffalo
ช้าง|chháang|con voi|elephant
ซื้อ|sứư|mua|shopping-cart
ทะเล|thá-lêê|biển|water-wave
พัด|phát|cái quạt|folding-hand-fan
ฟัน|fan|răng|tooth
ชา|chhaa|trà|teacup-without-handle
ธง|thông|lá cờ|triangular-flag
ทอง|thoong|vàng (kim loại)|1st-place-medal
ภูเขา|phuu-khảu|núi|mountain
โทรศัพท์|thôô-rá-sàp|điện thoại|mobile-phone`,
  qs: `
ขา đọc “khảa”. Vậy คา đọc thanh gì?|Thanh ngang: khaa|Thanh lên: khảa|Thanh thấp: khàa|Thanh rơi: khạa#ค là lớp thấp, âm tiết sống không dấu thì đọc ngang.
Có tất cả bao nhiêu phụ âm thấp?|24|14|11|9#14 chữ bài này và 10 chữ bài sau.
Chữ nào đọc là “f”?|ฟ|พ|ภ|ท#ฟ có đuôi kéo cao, là âm f.`,
  tip: 'พ ฟ chỉ khác ผ ฝ ở chiều xoay của vòng tròn đầu chữ. Ở cả hai cặp, chữ đuôi dài luôn là f.'});

L(3, 'chu', 'Phụ âm thấp: nhóm vang', 'อักษรต่ำเดี่ยว', '10 chữ cuối cùng, hoàn thành bảng 44 chữ', {
  intro: [
    'Mười chữ này là các âm mũi và âm vang: <b>ng, y, n, m, r, l, w</b>. Lớp cao không có âm tương ứng.',
    'ญ và ย cùng đọc “y”. ณ và น cùng đọc “n”. ล và ฬ cùng đọc “l”. Khi nói nhanh, nhiều người Thái đọc ร thành “l” luôn.'],
  letters: 'งญณนมยรลวฬ',
  items: `
งู|nguu|con rắn|snake
นอน|noon|ngủ|sleeping-face
มด|mốt|con kiến|ant
ยา|yaa|thuốc|pill
เรือ|rưa|thuyền|canoe
ลิง|ling|con khỉ|monkey
วัว|wua|con bò|ox
รถ|rốt|xe|automobile
ยุง|yung|con muỗi|mosquito
ลม|lôm|gió|wind-face
นาฬิกา|naa-lí-kaa|đồng hồ|alarm-clock
ญี่ปุ่น|yịi-pùn|Nhật Bản|map-of-japan`,
  qs: `
Hai chữ nào cùng đọc là “y”?|ญ และ ย|ณ และ น|ร และ ล|ง และ ว#ญ gặp trong ญี่ปุ่น (Nhật Bản), ย gặp trong ยา (thuốc).
Chữ ง đọc là gì?|ng|n|w|y#Người Việt có lợi thế: ng đứng đầu từ như งู quá quen thuộc.
น và ม khác nhau chỗ nào?|น là n, ม là m|น là m, ม là n|Cùng là n|Cùng là m#น có vòng ở chân phải, ม có vòng ở chân trái.`,
  tip: 'Chúc mừng! Học xong bài này là bạn đã gặp đủ 44 phụ âm. Vào mục Chữ cái để ôn cả bảng.'});

L(3, 'tu', 'Món ăn Thái', 'อาหารไทย', 'Đọc được thực đơn quán Thái', {
  intro: [
    'Tên món Thái thường ghép theo công thức: <b>cách nấu + nguyên liệu</b>. ข้าว (cơm) + ผัด (xào) = ข้าวผัด, cơm chiên. Thêm กุ้ง là cơm chiên tôm.',
    'Từ khóa hay gặp: <b>ต้ม</b> nấu nước, <b>ผัด</b> xào, <b>ทอด</b> chiên, <b>แกง</b> cà ri, <b>ยำ</b> trộn gỏi.'],
  items: `
ข้าว|khạao|cơm, gạo|cooked-rice
ข้าวผัด|khạao-phàt|cơm chiên|curry-rice
ก๋วยเตี๋ยว|kủai-tỉao|hủ tiếu, mì nước|steaming-bowl
ผัดไทย|phàt-thay|mì xào Pad Thai|spaghetti
ต้มยำกุ้ง|tộm-yam-kụng|canh tôm chua cay|pot-of-food
ส้มตำ|sộm-tam|gỏi đu đủ|green-salad
แกงเขียวหวาน|keeng-khỉao-wảan|cà ri xanh|
ข้าวเหนียวมะม่วง|khạao-nỉao má-mụang|xôi xoài|mango
ไข่|khày|trứng|egg
ไก่|kày|gà|chicken
หมู|mủu|heo, thịt heo|pig-face
เนื้อ|nứa|thịt bò|cut-of-meat
ปลา|plaa|cá|fish
กุ้ง|kụng|tôm|shrimp`,
  sents: `
ผม/ชอบ/กิน/ผัดไทย|phổm chhọop kin phàt-thay|Tôi thích ăn Pad Thai. (nam nói)
ฉัน/ไม่/กิน/หมู|chhản mạy kin mủu|Tôi không ăn thịt heo.
ข้าวเหนียวมะม่วง/อร่อย/มาก|khạao-nỉao má-mụang à-ròi mạak|Xôi xoài ngon lắm.`,
  qs: `
ข้าวผัดกุ้ง là món gì?|Cơm chiên tôm|Cơm chiên gà|Canh tôm|Tôm nướng#ข้าว cơm + ผัด xào, chiên + กุ้ง tôm.
Từ nào nghĩa là “xào”?|ผัด|ต้ม|แกง|ยำ#Như trong ผัดไทย, ข้าวผัด.`,
  tip: 'Người Thái ăn cơm bằng thìa và nĩa: nĩa đẩy thức ăn, thìa đưa vào miệng. Đũa chỉ dùng cho món nước.'});

L(3, 'tu', 'Đồ uống và vị', 'เครื่องดื่มและรสชาติ', 'Gọi trà sữa Thái và tả mùi vị', {
  intro: [
    'Tính từ đứng <b>sau</b> danh từ như tiếng Việt: ชา (trà) + เย็น (lạnh) = ชาเย็น, trà sữa Thái.',
    'Muốn nói “rất”, thêm <b>มาก</b> ra sau: อร่อยมาก = ngon lắm. “Không cay” là ไม่เผ็ด, nhưng ở Thái “không cay” vẫn có thể… hơi cay!',
    'Nối hai ý trái nhau bằng <b>แต่</b> (tèe, nhưng): อร่อยแต่เผ็ด = ngon nhưng cay.'],
  items: `
น้ำ|náam|nước|droplet
น้ำเปล่า|náam-plàao|nước lọc|cup-with-straw
น้ำแข็ง|nám-khẻng|nước đá|ice
ชาเย็น|chhaa-yên|trà sữa Thái|bubble-tea
กาแฟ|kaa-fee|cà phê|hot-beverage
นม|nôm|sữa|glass-of-milk
เบียร์|bia|bia|beer-mug
เผ็ด|phềt|cay|hot-pepper
หวาน|wảan|ngọt|lollipop
เปรี้ยว|prịao|chua|lemon
เค็ม|khêm|mặn|salt
ขม|khổm|đắng|nauseated-face
อร่อย|à-ròi|ngon|face-savoring-food`,
  sents: `
ชาเย็น/อร่อย/มาก|chhaa-yên à-ròi mạak|Trà sữa Thái ngon lắm.
ส้มตำ/เผ็ด/ไหม|sộm-tam phềt mảy|Gỏi đu đủ có cay không?
กาแฟ/นี้/ไม่/หวาน|kaa-fee níi mạy wảan|Cà phê này không ngọt.`,
  qs: `
“Ngon lắm” nói thế nào?|อร่อยมาก|มากอร่อย|อร่อยไหม|ไม่อร่อย#มาก (rất, lắm) đứng sau tính từ.
Bạn không ăn được cay. Bạn nói gì?|ไม่เผ็ด|เผ็ดมาก|ไม่หวาน|เปรี้ยว#ไม่เผ็ด nghĩa là không cay.`,
  tip: 'Muốn ít ngọt, nói “หวานน้อย” (wảan nóoi). Câu này cứu bạn khỏi những ly trà sữa ngọt lịm.'});

L(3, 'cau', 'Gọi món ở quán', 'สั่งอาหาร', 'Tự tin gọi món từ lúc ngồi xuống đến lúc tính tiền', {
  intro: [
    'Khung câu vàng: <b>ขอ + món + số lượng + đơn vị</b>. Ví dụ ขอผัดไทยหนึ่งจาน = cho tôi một đĩa Pad Thai. Để ý số và đơn vị đứng <b>sau</b> tên món.',
    'Có thể dùng <b>เอา</b> (lấy) cho thân mật. Thêm <b>หน่อย</b> hoặc <b>ด้วย</b> để câu mềm hơn.'],
  items: `
ขอ|khỏo|cho tôi xin|palms-up-together
เอา|au|lấy, muốn lấy|
กิน|kin|ăn|fork-and-knife
ดื่ม|đừưm|uống|cup-with-straw
ใส่|sày|cho vào, bỏ vào|
หิว|hỉu|đói|drooling-face
อิ่ม|ìm|no|relieved-face
เมนู|mêê-nuu|thực đơn|clipboard
เช็คบิล|chhếk-bin|tính tiền|receipt
แก้ว|kẹeo|cái ly, một ly|cup-with-straw
จาน|chaan|cái đĩa, một đĩa|fork-and-knife-with-plate
หน่อย|nòi|một chút (cho câu mềm)|pinching-hand`,
  sents: `
ขอ/ชาเย็น/หนึ่ง/แก้ว/ครับ|khỏo chhaa-yên nừng kẹeo khráp|Cho tôi một ly trà sữa Thái ạ. (nam nói)
ไม่/ใส่/น้ำแข็ง/ค่ะ|mạy sày nám-khẻng khạ|Không bỏ đá ạ. (nữ nói)
ขอ/เมนู/หน่อย/ครับ|khỏo mêê-nuu nòi khráp|Cho tôi xin thực đơn ạ. (nam nói)`,
  dialog: `
Quán|สวัสดีค่ะ รับอะไรดีคะ|sà-wàt-đii khạ, ráp à-ray đii khá|Xin chào, bạn dùng gì ạ?
Bạn|ขอผัดไทยหนึ่งจานครับ|khỏo phàt-thay nừng chaan khráp|Cho tôi một đĩa Pad Thai.
Quán|เอาเผ็ดไหมคะ|au phềt mảy khá|Bạn ăn cay không ạ?
Bạn|ไม่เผ็ดครับ ขอชาเย็นหนึ่งแก้วด้วยครับ|mạy phềt khráp, khỏo chhaa-yên nừng kẹeo đụai khráp|Không cay ạ. Cho tôi thêm một ly trà sữa Thái.
Quán|ได้ค่ะ|đạai khạ|Được ạ.
Bạn|อร่อยมากครับ เช็คบิลด้วยครับ|à-ròi mạak khráp, chhếk-bin đụai khráp|Ngon lắm ạ. Tính tiền giúp tôi.`,
  qs: `
Ăn xong, bạn nói gì để trả tiền?|เช็คบิลด้วยครับ/ค่ะ|ขอเมนูหน่อยครับ/ค่ะ|หิวมากครับ/ค่ะ|ไม่เป็นไรครับ/ค่ะ#เช็คบิล là tính tiền.
“Một ly cà phê” nói theo thứ tự nào?|กาแฟหนึ่งแก้ว|หนึ่งแก้วกาแฟ|หนึ่งกาแฟแก้ว|แก้วหนึ่งกาแฟ#Danh từ + số + đơn vị.`,
  tip: 'Ở quán bình dân, bạn có thể nói “เก็บเงินด้วย” (kềp-ngơn đụai) thay cho “check bill”.'});

/* ───────── TUẦN 4 ───────── */
L(4, 'chu', 'Nguyên âm ghép', 'สระประสม', 'ia, ưa, ua, ay, au, am', {
  intro: [
    'Tin vui: những vần này <b>gần như có sẵn trong tiếng Việt</b>. เ◌ีย như “bia”, เ◌ือ như “mưa”, ◌ัว như “mua”.',
    'ไ và ใ đọc giống nhau, đều là “ay”. Tiếng Thái chỉ có đúng <b>20 từ</b> gốc viết bằng ใ (bảng bên dưới), còn lại dùng ไ. Hay nhầm nhất là <b>ได้</b> (được): viết bằng ไ, không phải ใ.',
    '<b>ไ ใ เ◌า ◌ำ</b> đọc ngắn nhưng vẫn là <b>âm tiết sống</b>, vì bên trong có sẵn âm vang i, o, m ở cuối. Vì vậy ไฟ, เรา, ดำ đều đọc thanh ngang.'],
  table: AI20,
  vowels: 'g',
  items: `
เมีย|mia|vợ (thân mật)|
เสีย|sỉa|hỏng, mất|broken-heart
เดือน|đưan|tháng|crescent-moon
บัว|bua|hoa sen|lotus
ตัว|tua|thân mình; con (loại từ)|
ใจ|chay|trái tim, tấm lòng|red-heart
ไฟ|fay|lửa, đèn|fire
เมา|mau|say (rượu)|woozy-face
เรา|rau|chúng ta|people-hugging
เตา|tau|bếp lò|
ดำ|đam|đen|c:#4A4048
ทำ|tham|làm|hammer-and-wrench`,
  qs: `
ใ và ไ khác nhau thế nào về cách đọc?|Đọc giống nhau, đều là “ay”|ใ dài, ไ ngắn|ใ là “au”, ไ là “ay”|ใ là “am”#Chỉ khác cách viết. 20 từ dùng ใ phải học thuộc.
Từ nào viết bằng ไ chứ không phải ใ?|ได้ (được)|ใหม่ (mới)|ใจ (trái tim)|ใคร (ai)#ได้ không nằm trong 20 từ dùng ใ.
ใจดี ghép từ “lòng” và “tốt”. Nghĩa là gì?|Tốt bụng|Đau tim|Yêu đời|Khỏe mạnh#ใจ (tấm lòng) + ดี (tốt) = tốt bụng.
Từ บัว đọc là gì?|bua|boo|bau|bia#◌ัว là “ua”.`,
  tip: 'Rất nhiều từ cảm xúc có chữ ใจ: ดีใจ vui, เสียใจ buồn, ตกใจ giật mình. Học một được ba.'});

L(4, 'chu', 'Âm cuối: sống và chết', 'ตัวสะกด', '44 chữ nhưng chỉ có 8 âm cuối', {
  intro: [
    'Đứng cuối âm tiết, các phụ âm “rút gọn” lại còn <b>8 âm</b>: k, t, p (tắc) và ng, n, m, i, o (vang).',
    'Ví dụ ส đầu từ đọc “s”, nhưng cuối từ đọc “t”: รส = “rốt”. ร và ล cuối từ đều đọc “n”: อาหาร = “aa-hảan”.',
    '<b>Âm tiết chết</b>: kết thúc bằng k, t, p, hoặc chỉ có <b>nguyên âm ngắn</b> mà không có âm cuối (จะ, และ). <b>Âm tiết sống</b>: kết thúc bằng âm vang hoặc nguyên âm dài.',
    'Nhớ kĩ: <b>◌ำ ไ ใ เ◌า</b> đọc ngắn nhưng là <b>sống</b>, vì có sẵn âm vang m, i, o ở cuối: ทำ, ไป, ใจ, เรา. Tuần sau bạn sẽ dùng điều này để đoán thanh.',
    'Nhắc lại <b>nguyên âm ẩn</b> ở bài 8: hai phụ âm đứng cạnh nhau mà không có nguyên âm thì thêm “ô” ngắn: รถ “rốt”, ลม “lôm”. Ba phụ âm như ถนน thì chữ đầu thêm “a” ngắn: “thà-nổn”. Vài nguyên âm khác thì <b>đổi dạng</b> khi có âm cuối, xem bảng thứ hai.',
    'Gặp dấu <b>◌์</b> thì bỏ hẳn chữ bên dưới, đừng đọc thành âm cuối: เบียร์ “bia”, รถเมล์ “rốt-mêê”. Dấu này tên là ทัณฑฆาต (than-thá-khạat), hay có trong từ mượn tiếng Phạn và tiếng Anh.'],
  table: `<table class="stack"><thead><tr><th>Âm cuối</th><th>Các chữ</th><th>Ví dụ</th><th>Loại</th></tr></thead><tbody>
<tr><td>k</td><td lang="th">ก ข ค ฆ</td><td><span lang="th">มาก</span> mạak</td><td>chết</td></tr>
<tr><td>t</td><td lang="th">ด ต จ ช ซ ฎ ฏ ฐ ฑ ฒ ถ ท ธ ศ ษ ส</td><td><span lang="th">รถ</span> rốt</td><td>chết</td></tr>
<tr><td>p</td><td lang="th">บ ป พ ฟ ภ</td><td><span lang="th">กลับ</span> klàp</td><td>chết</td></tr>
<tr><td>ng</td><td lang="th">ง</td><td><span lang="th">ยุง</span> yung</td><td>sống</td></tr>
<tr><td>n</td><td lang="th">น ณ ญ ร ล ฬ</td><td><span lang="th">อาหาร</span> aa-hảan</td><td>sống</td></tr>
<tr><td>m</td><td lang="th">ม</td><td><span lang="th">ลม</span> lôm</td><td>sống</td></tr>
<tr><td>i</td><td lang="th">ย</td><td><span lang="th">สวย</span> sủai</td><td>sống</td></tr>
<tr><td>o</td><td lang="th">ว</td><td><span lang="th">แมว</span> meeo</td><td>sống</td></tr></tbody></table>` + DOIDANG,
  items: `
มาก|mạak|nhiều, rất|
รัก|rák|yêu|two-hearts
วัด|wát|chùa|hindu-temple
ตลาด|tà-làat|chợ|department-store
กลับ|klàp|trở về|house
หยุด|yùt|dừng lại|stop-sign
โรงเรียน|rôông-rian|trường học|school
อาหาร|aa-hảan|món ăn|pot-of-food
ร้อน|róon|nóng|hot-face
ถนน|thà-nổn|con đường|motorway
สวย|sủai|đẹp|cherry-blossom
แมว|meeo|con mèo|cat-face`,
  qs: `
Chữ ส đứng cuối từ đọc thành âm gì?|t|s|n|k#Ví dụ รส (vị) đọc “rốt”.
Chữ ร đứng cuối từ อาหาร đọc thành âm gì?|n|r|l|t#ร và ล cuối từ đều đọc n.
Âm tiết nào là “âm tiết chết”?|รัก|มา|ลม|แมว#Kết thúc bằng k, t, p hoặc nguyên âm ngắn là chết.
Nhóm nào là âm tiết sống dù đọc ngắn?|ทำ, ไป, เรา|จะ, และ, เตะ|รัก, นก, รถ|วัด, กลับ, หยุด#◌ำ ไ ใ เ◌า có sẵn âm vang m, i, o ở cuối nên tính là sống.
สวย đọc “sủai”. Nguyên âm trong từ này là gì?|◌ัว đã đổi dạng, chỉ còn ว|ว đọc là “w”|เ◌อ|◌า#◌ัว (ua) có âm cuối thì bỏ ◌ั, chỉ viết ว: สวย, ขวด.`,
  tip: 'Âm cuối k, t, p của Thái không bật ra, khép miệng lại như “các”, “mát”, “đẹp” trong tiếng Việt. Người Việt đọc chuẩn sẵn!'});

L(4, 'tu', 'Màu sắc', 'สี', 'Gọi tên 12 màu', {
  intro: ['Màu nào cũng bắt đầu bằng <b>สี</b> (màu). Đứng sau danh từ: รถสีแดง = xe màu đỏ. Muốn hỏi màu gì, nói <b>สีอะไร</b>.'],
  items: `
สีแดง|sỉi-đeeng|màu đỏ|c:#F0616D
สีชมพู|sỉi-chhôm-phuu|màu hồng|c:#FFA6C1
สีส้ม|sỉi-sộm|màu cam|c:#FFAB5E
สีเหลือง|sỉi-lửang|màu vàng|c:#FFDE59
สีเขียว|sỉi-khỉao|màu xanh lá|c:#7CC96F
สีฟ้า|sỉi-fáa|màu xanh da trời|c:#8FD3F5
สีน้ำเงิน|sỉi-nám-ngơn|màu xanh nước biển đậm|c:#3F63B5
สีม่วง|sỉi-mụang|màu tím|c:#B08BDB
สีขาว|sỉi-khảao|màu trắng|c:#FFFFFF
สีดำ|sỉi-đam|màu đen|c:#3A3238
สีน้ำตาล|sỉi-nám-taan|màu nâu|c:#A4754F
สีเทา|sỉi-thau|màu xám|c:#B4B1B8`,
  sents: `
ฉัน/ชอบ/สีชมพู|chhản chhọop sỉi-chhôm-phuu|Tôi thích màu hồng.
รถ/สีแดง/สวย/มาก|rốt sỉi-đeeng sủai mạak|Xe màu đỏ đẹp lắm.
คุณ/ชอบ/สี/อะไร|khun chhọop sỉi à-ray|Bạn thích màu gì?`,
  qs: `
“Con mèo đen” nói thế nào?|แมวสีดำ|สีดำแมว|แมวสีขาว|ดำสีแมว#Danh từ + สี + màu.
สีฟ้า là màu gì? (ฟ้า nghĩa là bầu trời)|Xanh da trời|Xanh lá|Tím|Xám#ฟ้า là trời nên สีฟ้า là xanh da trời.`,
  tip: 'สีน้ำตาล nghĩa đen là “màu đường”: น้ำตาล là đường (thốt nốt) có màu nâu.'});

L(4, 'tu', 'Số lớn và tiền', 'ตัวเลขและเงิน', 'Đếm đến triệu và đọc giá tiền baht', {
  intro: [
    'Ghép số như tiếng Việt: สาม + สิบ = 30. Có hai ngoại lệ: <b>20 là ยี่สิบ</b> (không phải สองสิบ), và số 1 ở cuối đọc là <b>เอ็ด</b>, giống “mốt” của mình: 21 = ยี่สิบเอ็ด.',
    'Khác tiếng Việt: Thái có từ riêng cho <b>chục nghìn (หมื่น)</b> và <b>trăm nghìn (แสน)</b>.'],
  items: `
สิบเอ็ด|sìp-ềt|11|t:11
สิบสอง|sìp-sỏong|12|t:12
ยี่สิบ|yịi-sìp|20|t:20
ยี่สิบเอ็ด|yịi-sìp-ềt|21|t:21
สามสิบ|sảam-sìp|30|t:30
ร้อย|róoi|trăm|t:100
พัน|phan|nghìn|t:1.000
หมื่น|mừưn|chục nghìn|t:10.000
แสน|sẻen|trăm nghìn|t:100.000
ล้าน|láan|triệu|t:1 triệu
บาท|bàat|đồng baht|coin
เงิน|ngơn|tiền; bạc|money-bag`,
  sents: `
อัน/นี้/ห้าสิบ/บาท|an níi hạa-sìp bàat|Cái này 50 baht.
ฉัน/มี/เงิน/หนึ่งร้อย/บาท|chhản mii ngơn nừng-róoi bàat|Tôi có 100 baht.`,
  qs: `
25 đọc thế nào?|ยี่สิบห้า|สองสิบห้า|ห้าสิบสอง|สิบยี่ห้า#20 là ยี่สิบ, thêm ห้า.
31 đọc thế nào?|สามสิบเอ็ด|สามสิบหนึ่ง|หนึ่งสิบสาม|สามเอ็ดสิบ#Số 1 ở cuối đọc là เอ็ด.
หนึ่งหมื่น là bao nhiêu?|10.000|1.000|100.000|1.000.000#หมื่น là chục nghìn.`,
  tip: 'Tiền giấy Thái: 20 xanh lá, 50 xanh dương, 100 đỏ, 500 tím, 1.000 nâu xám.'});

L(4, 'cau', 'Mua sắm và trả giá', 'ซื้อของ', 'Hỏi giá, xin giảm giá, chốt đơn', {
  intro: [
    'Câu hỏi giá quan trọng nhất: <b>อันนี้เท่าไหร่</b> = Cái này bao nhiêu?',
    'Mẫu xin phép: <b>động từ + ได้ไหม</b> = …được không? ลดได้ไหม = giảm được không? Cười tươi khi nói câu này, hiệu quả tăng gấp đôi.',
    'Cẩn thận: <b>ถูก</b> vừa là “rẻ”, vừa là “đúng”.'],
  items: `
เท่าไหร่|thạu-rày|bao nhiêu?|money-with-wings
ราคา|raa-khaa|giá|label
แพง|pheeng|đắt|gem-stone
ถูก|thùuk|rẻ; đúng|thumbs-up
ลด|lốt|giảm|chart-decreasing
ได้ไหม|đạai mảy|được không?|
ขาย|khảai|bán|
อันนี้|an-níi|cái này|backhand-index-pointing-down
อันนั้น|an-nán|cái kia|backhand-index-pointing-up
เสื้อ|sựa|áo|t-shirt
กางเกง|kaang-kêêng|quần|jeans
รองเท้า|roong-tháao|giày dép|running-shoe
กระเป๋า|krà-pảu|túi, cặp|handbag
หมวก|mùak|mũ|womans-hat`,
  sents: `
อันนี้/เท่าไหร่/คะ|an-níi thạu-rày khá|Cái này bao nhiêu ạ? (nữ hỏi)
ลด/หน่อย/ได้ไหม/ครับ|lốt nòi đạai mảy khráp|Giảm một chút được không ạ? (nam nói)
ฉัน/อยาก/ซื้อ/กระเป๋า|chhản yàak sứư krà-pảu|Tôi muốn mua túi.`,
  dialog: `
Bạn|อันนี้เท่าไหร่ครับ|an-níi thạu-rày khráp|Cái này bao nhiêu ạ?
Người bán|สองร้อยบาทค่ะ|sỏong-róoi bàat khạ|200 baht ạ.
Bạn|แพงไปหน่อย ลดได้ไหมครับ|pheeng pay nòi, lốt đạai mảy khráp|Hơi đắt, giảm được không ạ?
Người bán|ร้อยแปดสิบบาทค่ะ|róoi-pèet-sìp bàat khạ|180 baht nhé.
Bạn|โอเคครับ เอาอันนี้ครับ|ôô-khêê khráp, au an-níi khráp|OK ạ, tôi lấy cái này.`,
  qs: `
Muốn xin giảm giá, bạn nói gì?|ลดได้ไหม|แพงมาก|ซื้อไหม|ถูกมาก#ลด (giảm) + ได้ไหม (được không).
Trái nghĩa của แพง là gì?|ถูก|ลด|ขาย|ใหม่#แพง đắt, ถูก rẻ.`,
  tip: 'Trả giá thoải mái ở chợ đêm và chợ trời, nhưng đừng trả giá trong trung tâm thương mại hay cửa hàng tiện lợi.'});

/* ───────── TUẦN 5 ───────── */
L(5, 'chu', '4 dấu thanh với phụ âm trung', 'วรรณยุกต์ (๑)', 'Đọc đúng thanh khi thấy ่ ้ ๊ ๋', {
  intro: [
    'Tiếng Thái có 4 dấu thanh, viết trên phụ âm: <b>◌่ ◌้ ◌๊ ◌๋</b>. Phụ âm trung dễ nhất vì dùng được cả bốn và đọc đúng thứ tự.',
    'Âm tiết <b>chết</b> không dấu của phụ âm trung luôn đọc <b>thấp</b>: จะ “chà”, บาท “bàat”.',
    'Chỗ đặt dấu: trên phụ âm đầu (ป่า). Có hai phụ âm đầu thì đặt trên <b>chữ thứ hai</b> (ใกล้, กว้าง). Đã có nguyên âm ở trên đầu thì đặt <b>trên nguyên âm</b> (ที่, ซื้อ).'],
  table: `<table class="stack"><thead><tr><th>Dấu</th><th>Tên dấu</th><th>Phụ âm trung đọc</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>không dấu, sống</td><td></td><td>ngang</td><td><span lang="th">ปา</span> paa, ném</td></tr>
<tr><td>không dấu, chết</td><td></td><td>thấp</td><td><span lang="th">บาท</span> bàat, đồng baht</td></tr>
<tr><td lang="th" class="dau">◌่</td><td><span lang="th">ไม้เอก</span> máai ềêk</td><td>thấp</td><td><span lang="th">ป่า</span> pàa, rừng</td></tr>
<tr><td lang="th" class="dau">◌้</td><td><span lang="th">ไม้โท</span> máai thôô</td><td>rơi</td><td><span lang="th">ป้า</span> pạa, bác gái</td></tr>
<tr><td lang="th" class="dau">◌๊</td><td><span lang="th">ไม้ตรี</span> máai trii</td><td>cao</td><td><span lang="th">โต๊ะ</span> tố, cái bàn</td></tr>
<tr><td lang="th" class="dau">◌๋</td><td><span lang="th">ไม้จัตวา</span> máai chàt-tà-waa</td><td>lên</td><td><span lang="th">จ๋า</span> chảa, dạ ơi</td></tr></tbody></table>`,
  items: `
ปา|paa|ném|
ป่า|pàa|rừng|deciduous-tree
ป้า|pạa|bác gái|old-woman
เก่า|kàu|cũ|
เก้าอี้|kạu-ịi|cái ghế|chair
ต้น|tộn|cây (loại từ, gốc cây)|evergreen-tree
อ้วน|ụan|béo|
ด้วย|đụai|cũng, cùng, với|
โต๊ะ|tố|cái bàn|
โจ๊ก|chốôk|cháo|bowl-with-spoon
ตุ๊กตา|túk-kà-taa|búp bê, thú bông|teddy-bear
เดี๋ยว|đỉao|lát nữa, chờ chút|hourglass-not-done
จ๋า|chảa|dạ ơi (ngọt ngào)|smiling-face-with-hearts`,
  qs: `
ป่า có dấu ◌่ trên phụ âm trung. Đọc thanh gì?|Thanh thấp|Thanh ngang|Thanh cao|Thanh lên#ไม้เอก trên phụ âm trung là thanh thấp: pàa, rừng.
Dấu nào làm phụ âm trung đọc thanh lên?|◌๋|◌่|◌้|◌๊#◌๋ (ไม้จัตวา), như จ๋า.
Dấu ◌๊ và ◌๋ chỉ đi với lớp nào?|Phụ âm trung|Phụ âm cao|Phụ âm thấp|Tất cả các lớp#Hai dấu này chỉ dùng với phụ âm trung.`,
  tip: 'Thứ tự dễ nhớ của phụ âm trung: ngang, thấp, rơi, cao, lên. Hát thử “ปา ป่า ป้า ป๊า ป๋า” nhé.'});

L(5, 'chu', 'Quy tắc thanh: cao và thấp', 'วรรณยุกต์ (๒)', 'Bảng quy tắc đầy đủ để đoán thanh của mọi từ', {
  intro: [
    'Cùng một dấu nhưng lớp phụ âm khác nhau sẽ ra thanh khác nhau. Lớp cao và lớp thấp chỉ dùng hai dấu ◌่ và ◌้.',
    'Đọc bảng theo thứ tự này: <b>có dấu thanh</b> thì xem lớp và dấu, khỏi xét sống chết. <b>Không có dấu</b> thì xem lớp rồi xét sống hay chết. Nhớ là ◌ำ ไ ใ เ◌า tính là sống.',
    'Điểm dễ nhầm nhất nằm ở lớp thấp: <b>◌่ đọc rơi, ◌้ đọc cao</b>. Ví dụ ไม่ “mạy”, ม้า “máa”.'],
  table: LUAT,
  items: `
ข้าง|khạang|bên cạnh|
ถ้า|thạa|nếu|
ผ้า|phạa|vải|thread
ห้อง|họng|căn phòng|door
สั่ง|sàng|gọi món, ra lệnh|
สี่|sìi|số 4|t:4
ค่า|khạa|phí, giá trị|
ช้า|chháa|chậm|snail
ที่|thịi|ở, tại|round-pushpin
นั่ง|nạng|ngồi|seat
ฟ้า|fáa|bầu trời|cloud
ร้าน|ráan|cửa hàng|convenience-store
น้อง|nóong|em|`,
  qs: `
ไม่ có ◌่ trên phụ âm thấp ม. Đọc thanh gì?|Thanh rơi|Thanh thấp|Thanh cao|Thanh lên#Lớp thấp + ◌่ = rơi: mạy, không.
ม้า có ◌้ trên phụ âm thấp ม. Đọc thanh gì?|Thanh cao|Thanh rơi|Thanh lên|Thanh thấp#Lớp thấp + ◌้ = cao: máa, con ngựa.
ห้า có ◌้ trên phụ âm cao ห. Đọc thanh gì?|Thanh rơi|Thanh cao|Thanh lên|Thanh ngang#Lớp cao + ◌้ = rơi: hạa, số 5.
รัก là âm tiết chết, ngắn, lớp thấp. Đọc thanh gì?|Thanh cao|Thanh rơi|Thanh thấp|Thanh ngang#Lớp thấp, chết, ngắn = cao: rák.`,
  tip: 'Đừng cố thuộc cả bảng trong một ngày. Nhớ một từ mẫu cho mỗi ô (ไม่, ม้า, ห้า, รัก…) rồi suy ra từ khác.'});

L(5, 'tu', 'Trái cây', 'ผลไม้', 'Đi chợ nổi mua trái cây', {
  intro: ['Nhiều loại trái cây bắt đầu bằng <b>มะ-</b> (má): มะม่วง xoài, มะพร้าว dừa, มะนาว chanh, มะละกอ đu đủ. Thấy มะ là biết ngay cây trái.'],
  items: `
ผลไม้|phổn-lá-máai|trái cây|red-apple
มะม่วง|má-mụang|xoài|mango
ทุเรียน|thú-rian|sầu riêng|
มังคุด|mang-khút|măng cụt|
กล้วย|klụai|chuối|banana
ส้ม|sộm|cam|tangerine
แตงโม|teeng-môô|dưa hấu|watermelon
มะพร้าว|má-phráao|dừa|coconut
สับปะรด|sàp-pà-rốt|dứa (thơm)|pineapple
มะละกอ|má-lá-koo|đu đủ|
ฝรั่ง|fà-ràng|ổi; người phương Tây|
องุ่น|à-ngùn|nho|grapes
มะนาว|má-naao|chanh|lemon`,
  sents: `
มะม่วง/หวาน/มาก|má-mụang wảan mạak|Xoài ngọt lắm.
ฉัน/ไม่/ชอบ/ทุเรียน|chhản mạy chhọop thú-rian|Tôi không thích sầu riêng.
แตงโม/ลูก/นี้/เท่าไหร่|teeng-môô lụuk níi thạu-rày|Quả dưa hấu này bao nhiêu?`,
  qs: `
Tiền tố nào hay gặp trong tên trái cây?|มะ-|สี-|วัน-|นัก-#มะม่วง, มะพร้าว, มะนาว, มะละกอ.
ฝรั่ง ngoài nghĩa “quả ổi” còn chỉ ai?|Người phương Tây|Em bé|Người bán hàng|Nhà sư#Người Thái gọi khách Tây là ฝรั่ง (fà-ràng).`,
  tip: 'Nhiều khách sạn và tàu điện ở Thái dán biển cấm mang sầu riêng vì mùi. Nhớ nhìn biển nhé!'});

L(5, 'tu', 'Động vật', 'สัตว์', '14 con vật đáng yêu', {
  intro: ['Đếm con vật dùng loại từ <b>ตัว</b>, đứng sau số: แมวสองตัว = hai con mèo. Khen dễ thương thì nói <b>น่ารัก</b> (nạa-rák), nghĩa đen là “đáng yêu”.'],
  items: `
หมา|mảa|con chó|dog-face
แมว|meeo|con mèo|cat-face
ช้าง|chháang|con voi|elephant
นก|nốk|con chim|bird
ปลา|plaa|con cá|tropical-fish
หมู|mủu|con heo|pig-face
ไก่|kày|con gà|rooster
เป็ด|pềt|con vịt|duck
วัว|wua|con bò|cow-face
ลิง|ling|con khỉ|monkey-face
เสือ|sửa|con hổ|tiger-face
กระต่าย|krà-tàai|con thỏ|rabbit-face
เต่า|tàu|con rùa|turtle
ผีเสื้อ|phỉi-sựa|con bướm|butterfly`,
  sents: `
ฉัน/มี/แมว/สอง/ตัว|chhản mii meeo sỏong tua|Tôi có hai con mèo.
หมา/ตัว/นี้/น่ารัก/มาก|mảa tua níi nạa-rák mạak|Con chó này dễ thương lắm.`,
  qs: `
Con vật biểu tượng của Thái Lan là gì?|ช้าง|เสือ|ลิง|เป็ด#Voi (ช้าง) là con vật quốc gia của Thái Lan.
“Ba con chim” nói thế nào?|นกสามตัว|สามนกตัว|สามตัวนก|ตัวนกสาม#Danh từ + số + loại từ.`,
  tip: 'ผีเสื้อ là con bướm. Nhìn mặt chữ thấy ผี (ma) và เสื้อ (áo), bạn cứ nhớ vui là “con ma mặc áo”. Đây chỉ là mẹo nhớ, không phải gốc của từ.'});

L(5, 'cau', 'Loại từ và đếm đồ vật', 'ลักษณนาม', 'Đếm người, ly, chai, quyển đúng kiểu Thái', {
  intro: [
    'Công thức: <b>danh từ + số + loại từ</b>. Tiếng Việt nói “ba quyển sách”, tiếng Thái nói “sách ba quyển”: หนังสือสามเล่ม.',
    'Hỏi số lượng: <b>danh từ + กี่ + loại từ</b>. มีกี่คน = có mấy người? Quên loại từ thì dùng <b>อัน</b> cho đồ vật nhỏ.',
    'Nói “này, kia” cũng cần loại từ: <b>danh từ + loại từ + นี้ / นั้น</b>. แมวตัวนี้ = con mèo này. Có số thì số đứng trước loại từ: แมวสองตัวนี้ = hai con mèo này.'],
  items: `
คน|khôn|loại từ cho người|person
ตัว|tua|loại từ cho con vật, quần áo|paw-prints
อัน|an|loại từ cho đồ vật nhỏ|puzzle-piece
ใบ|bay|loại từ cho túi, vé, lá|admission-tickets
ลูก|lụuk|loại từ cho trái cây, quả bóng|red-apple
เล่ม|lệm|loại từ cho sách|books
คัน|khan|loại từ cho xe, ô dù|automobile
ขวด|khùat|chai|bottle-with-popping-cork
แก้ว|kẹeo|ly|cup-with-straw
จาน|chaan|đĩa|fork-and-knife-with-plate
ชาม|chhaam|bát, tô|bowl-with-spoon
กี่|kìi|mấy|input-numbers
หนังสือ|nảng-sửư|sách|open-book`,
  sents: `
ขอ/น้ำ/สอง/ขวด|khỏo náam sỏong khùat|Cho tôi hai chai nước.
มี/นักเรียน/กี่/คน|mii nák-rian kìi khôn|Có mấy học sinh?
ผม/มี/หนังสือ/สาม/เล่ม|phổm mii nảng-sửư sảam lệm|Tôi có ba quyển sách. (nam nói)
เอา/ข้าวผัด/หนึ่ง/จาน|au khạao-phàt nừng chaan|Lấy một đĩa cơm chiên.`,
  qs: `
Đếm sách dùng loại từ nào?|เล่ม|คัน|ตัว|ใบ#หนังสือสองเล่ม = hai quyển sách.
Đếm xe dùng loại từ nào?|คัน|เล่ม|ลูก|จาน#รถหนึ่งคัน = một chiếc xe.
“Có mấy con mèo?” là câu nào?|มีแมวกี่ตัว|มีกี่ตัวแมว|กี่แมวมีตัว|มีตัวกี่แมว#Danh từ + กี่ + loại từ.`,
  tip: 'Khi gọi món, dùng ngay vật đựng làm loại từ: จาน đĩa, แก้ว ly, ขวด chai, ชาม tô.'});

/* ───────── TUẦN 6 ───────── */
L(6, 'tu', 'Các ngày trong tuần', 'วันในสัปดาห์', 'Nói thứ mấy và màu may mắn của ngày', {
  intro: [
    'Ngày nào cũng bắt đầu bằng <b>วัน</b> (wan), rồi đến tên một vì sao: mặt trăng, sao Hỏa…',
    'Người Thái gán cho mỗi ngày một <b>màu may mắn</b>. Các ô màu bên dưới chính là màu của ngày đó, mượn luôn để nhớ bài nhé!',
    'Tên ngày có nhiều dấu câm <b>◌์</b>: จันทร์ “chan”, ศุกร์ “sùk”, เสาร์ “sảu”, อาทิตย์ “aa-thít”. Ở จันทร์, cả chữ ท đứng trước cũng câm theo.'],
  items: `
วันจันทร์|wan-chan|thứ Hai|c:#FFE27A
วันอังคาร|wan-ang-khaan|thứ Ba|c:#FFA9C6
วันพุธ|wan-phút|thứ Tư|c:#8FD694
วันพฤหัสบดี|wan-phá-rứ-hàt-sà-boo-đii|thứ Năm|c:#FFB366
วันศุกร์|wan-sùk|thứ Sáu|c:#9AD5F5
วันเสาร์|wan-sảu|thứ Bảy|c:#BFA0E6
วันอาทิตย์|wan-aa-thít|Chủ nhật|c:#F27C7C
วัน|wan|ngày|sun
สัปดาห์|sàp-đaa|tuần|spiral-calendar
เดือน|đưan|tháng|crescent-moon
วันหยุด|wan-yùt|ngày nghỉ|beach-with-umbrella`,
  sents: `
วันนี้/วันจันทร์|wan-níi wan-chan|Hôm nay là thứ Hai.
วันเสาร์/ฉัน/หยุด~ฉัน/หยุด/วันเสาร์|wan-sảu chhản yùt|Thứ Bảy tôi nghỉ.`,
  qs: `
Màu may mắn của thứ Hai ở Thái là gì?|Vàng|Đỏ|Tím|Xanh lá#Thứ Hai là màu vàng, thứ Ba hồng, thứ Tư xanh lá.
วันหยุด ghép từ “ngày” và “dừng”. Nghĩa là gì?|Ngày nghỉ|Ngày mai|Ngày sinh nhật|Hôm qua#หยุด là dừng, nghỉ.`,
  tip: 'Thứ Năm viết đầy đủ rất dài, khi nói chỉ cần “wan phá-rứ-hàt” (วันพฤหัส).'});

L(6, 'tu', 'Giờ giấc', 'เวลา', 'Xem giờ theo kiểu Thái', {
  intro: [
    'Người Thái chia ngày thành nhiều khung và mỗi khung có <b>từ chỉ giờ riêng</b>. Nghe lạ, nhưng nhìn bảng một lúc là quen.',
    'Mốc hay nhầm: 7 giờ tối là <b>หนึ่งทุ่ม</b>, nghĩa là “1 giờ tối”, đếm lại từ 1.',
    'Lịch tàu xe, tin tức thì dùng giờ 24: <b>số + นาฬิกา</b> (naa-lí-kaa). 14:00 = สิบสี่นาฬิกา.'],
  table: `<table class="stack"><thead><tr><th>Khung giờ</th><th>Cách nói</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>1–5 giờ sáng</td><td><span lang="th">ตี</span> + số</td><td>3:00 <span lang="th">ตีสาม</span> tii sảam</td></tr>
<tr><td>6–11 giờ sáng</td><td>số + <span lang="th">โมงเช้า</span></td><td>8:00 <span lang="th">แปดโมงเช้า</span> pèet môông chháao</td></tr>
<tr><td>12 giờ trưa</td><td lang="th">เที่ยง</td><td>12:00 <span lang="th">เที่ยง</span> thịang</td></tr>
<tr><td>1–3 giờ chiều</td><td><span lang="th">บ่าย</span> + số + <span lang="th">โมง</span>, riêng 1 giờ thường bỏ số</td><td>13:00 <span lang="th">บ่ายโมง</span> bàai môông<br>14:00 <span lang="th">บ่ายสองโมง</span> bàai sỏong môông</td></tr>
<tr><td>4–6 giờ chiều</td><td>số + <span lang="th">โมงเย็น</span></td><td>17:00 <span lang="th">ห้าโมงเย็น</span> hạa môông yên</td></tr>
<tr><td>7–11 giờ tối</td><td>số (đếm từ 1) + <span lang="th">ทุ่ม</span></td><td>20:00 <span lang="th">สองทุ่ม</span> sỏong thụm</td></tr>
<tr><td>12 giờ đêm</td><td lang="th">เที่ยงคืน</td><td>0:00 <span lang="th">เที่ยงคืน</span> thịang-khưưn</td></tr></tbody></table>`,
  items: `
เวลา|wêê-laa|thời gian|alarm-clock
กี่โมง|kìi môông|mấy giờ?|red-question-mark
ตอนนี้|toon-níi|bây giờ|
โมงเช้า|môông chháao|giờ sáng (6–11 giờ)|sunrise
เที่ยง|thịang|12 giờ trưa|sun
บ่าย|bàai|buổi chiều (1–3 giờ)|sun-behind-cloud
เย็น|yên|chiều tối; mát|sunset
ทุ่ม|thụm|giờ tối (7–11 giờ)|night-with-stars
เที่ยงคืน|thịang-khưưn|nửa đêm|full-moon
ตี|tii|giờ khuya (1–5 giờ sáng)|crescent-moon
ครึ่ง|khrựng|rưỡi, một nửa|
นาที|naa-thii|phút|stopwatch
ชั่วโมง|chhụa-môông|tiếng đồng hồ|hourglass-done`,
  sents: `
ตอนนี้/กี่โมง/ครับ|toon-níi kìi môông khráp|Bây giờ mấy giờ ạ? (nam hỏi)
ตอนนี้/สอง/ทุ่ม/ครึ่ง|toon-níi sỏong thụm khrựng|Bây giờ là 8 giờ rưỡi tối.`,
  qs: `
สามทุ่ม là mấy giờ?|21:00|15:00|3:00|19:00#ทุ่ม đếm từ 7 giờ tối: 1 ทุ่ม = 19:00, 3 ทุ่ม = 21:00.
บ่ายโมง là mấy giờ?|13:00|12:00|15:00|19:00#1 giờ chiều thường bỏ số 1, chỉ nói บ่ายโมง.
ตีสอง là mấy giờ?|2:00 sáng|14:00|20:00|12:00#ตี dùng cho 1 đến 5 giờ sáng.
9 giờ sáng nói thế nào?|เก้าโมงเช้า|เก้าทุ่ม|ตีเก้า|เก้าโมงเย็น#6 đến 11 giờ sáng: số + โมงเช้า.`,
  tip: 'ทุ่ม là tiếng trống, โมง là tiếng chiêng: ngày xưa người ta đánh trống ban đêm, đánh chiêng ban ngày để báo giờ.'});

L(6, 'cau', 'Hôm qua, hôm nay, ngày mai', 'เมื่อวาน วันนี้ พรุ่งนี้', 'Nói quá khứ, hiện tại, tương lai mà không cần chia động từ', {
  intro: [
    'Động từ Thái <b>không bao giờ biến đổi</b>. Chỉ cần thêm từ nhỏ, y như “đã, đang, sẽ” của mình.',
    '<b>กำลัง + động từ</b> = đang. <b>จะ + động từ</b> = sẽ. <b>động từ + แล้ว</b> = rồi (đứng cuối). <b>เคย + động từ</b> = đã từng. <b>ยังไม่ + động từ</b> = chưa.',
    '“Đã không làm” là <b>ไม่ได้ + động từ</b>: เมื่อวานฉันไม่ได้ไป = hôm qua tôi không đi. Đừng lẫn với ไปไม่ได้ = không đi được.'],
  items: `
วันนี้|wan-níi|hôm nay|calendar
เมื่อวาน|mựa-waan|hôm qua|last-quarter-moon-face
พรุ่งนี้|phrụng-níi|ngày mai|sunrise
จะ|chà|sẽ|
กำลัง|kam-lang|đang|hourglass-not-done
แล้ว|léeo|rồi|check-mark-button
เคย|khơơi|đã từng|
ยัง|yang|vẫn, còn; chưa|
ก่อน|kòon|trước|
หลัง|lảng|sau; cái lưng|
ตอนเช้า|toon-chháao|buổi sáng|sunrise-over-mountains
ตอนเย็น|toon-yên|buổi chiều tối|sunset
เมืองไทย|mưang-thay|nước Thái|hindu-temple`,
  sents: `
พรุ่งนี้/ฉัน/จะ/ไป/ทะเล~ฉัน/จะ/ไป/ทะเล/พรุ่งนี้|phrụng-níi chhản chà pay thá-lêê|Ngày mai tôi sẽ đi biển.
ผม/กำลัง/กิน/ข้าว|phổm kam-lang kin khạao|Tôi đang ăn cơm. (nam nói)
เขา/กลับ/บ้าน/แล้ว|khảu klàp bạan léeo|Anh ấy về nhà rồi.
คุณ/เคย/ไป/เมืองไทย/ไหม|khun khơơi pay mưang-thay mảy|Bạn từng đi Thái Lan chưa?`,
  qs: `
“Tôi đang học” là câu nào?|ฉันกำลังเรียน|ฉันจะเรียน|ฉันเรียนแล้ว|ฉันเคยเรียน#กำลัง + động từ = đang.
แล้ว đứng ở đâu trong câu?|Sau động từ, cuối câu|Trước động từ|Đầu câu|Trước chủ ngữ#Giống chữ “rồi”: กินแล้ว = ăn rồi.
“Chưa” trong tiếng Thái nói thế nào?|ยังไม่|ไม่ใช่|จะไม่|ไม่เคย#ยังไม่ + động từ, ví dụ ยังไม่กิน = chưa ăn.`,
  tip: '“กินข้าวหรือยัง” (Ăn cơm chưa?) là câu hỏi thăm thân mật, y hệt người Việt mình.'});

L(6, 'tu', 'Động từ hằng ngày', 'กิจวัตรประจำวัน', 'Kể một ngày của bạn', {
  intro: ['Học các động từ này là bạn kể được cả ngày của mình. Ghép thêm tần suất: <b>ทุกวัน</b> (thúk wan) = mỗi ngày, đặt cuối câu.'],
  items: `
ตื่นนอน|từưn-noon|thức dậy|alarm-clock
อาบน้ำ|àap-náam|tắm|shower
ไป|pay|đi|person-walking
มา|maa|đến|
ทำงาน|tham-ngaan|làm việc|laptop
เรียน|rian|học|graduation-cap
อ่าน|àan|đọc|open-book
เขียน|khỉan|viết|writing-hand
ฟัง|fang|nghe|headphone
พูด|phụut|nói|speaking-head
ดู|đuu|xem, nhìn|eyes
เดิน|đơơn|đi bộ|footprints
เล่น|lện|chơi|video-game
ช่วย|chhụai|giúp|handshake
นอน|noon|ngủ|sleeping-face
ภาษาไทย|phaa-sảa-thay|tiếng Thái|speech-balloon`,
  sents: `
ฉัน/เรียน/ภาษาไทย/ทุกวัน~ทุกวัน/ฉัน/เรียน/ภาษาไทย|chhản rian phaa-sảa-thay thúk-wan|Tôi học tiếng Thái mỗi ngày.
ผม/ตื่นนอน/หก/โมงเช้า|phổm từưn-noon hồk môông chháao|Tôi thức dậy lúc 6 giờ sáng. (nam nói)
เขา/ชอบ/ดู/หนัง|khảu chhọop đuu nảng|Cô ấy thích xem phim.`,
  qs: `
ฟังเพลง: ฟัง là nghe. Vậy cụm này nghĩa là gì?|Nghe nhạc|Xem phim|Đọc sách|Hát karaoke#เพลง là bài hát.
“Tôi không làm việc” là câu nào?|ฉันไม่ทำงาน|ฉันทำงานไม่|ไม่ฉันทำงาน|ฉันทำไม่งาน#ไม่ đứng ngay trước động từ.`,
  tip: 'Trước khi ngủ, thử nhẩm lại một ngày của bạn bằng 5 động từ hôm nay. Não nhớ rất lâu.'});

L(6, 'cau', 'Các từ để hỏi', 'คำถาม', 'Ai, gì, đâu, khi nào, tại sao, thế nào', {
  intro: [
    'Từ để hỏi nằm <b>đúng chỗ của câu trả lời</b>, không đảo lên đầu: คุณไปไหน = bạn đi đâu. Giống hệt tiếng Việt!',
    'Câu hỏi có/không: thêm <b>ไหม</b> cuối câu. Trả lời “có” bằng cách lặp lại động từ: ชอบไหม? – ชอบ. “Không” thì ไม่ชอบ.',
    '<b>ไหม</b> chỉ đi sau động từ hoặc tính từ: ชอบไหม, แพงไหม. Muốn xác nhận “là … phải không” thì dùng <b>ใช่ไหม</b> ở bài 10: คุณเป็นคนไทยใช่ไหม.'],
  items: `
ใคร|khray|ai|bust-in-silhouette
อะไร|à-ray|gì, cái gì|red-question-mark
ที่ไหน|thịi-nảy|ở đâu|round-pushpin
เมื่อไหร่|mựa-rày|khi nào|calendar
ทำไม|tham-may|tại sao|thinking-face
ยังไง|yang-ngay|thế nào (khi nói)|
อย่างไร|yàang-ray|như thế nào (trang trọng)|
เท่าไหร่|thạu-rày|bao nhiêu|money-with-wings
กี่|kìi|mấy|input-numbers
ไหม|mảy|…không?|red-question-mark
หรือ|rửư|hay, hoặc|balance-scale
เพราะ|phró|bởi vì|light-bulb`,
  sents: `
ห้องน้ำ/อยู่/ที่ไหน/ครับ|họng-náam yùu thịi-nảy khráp|Nhà vệ sinh ở đâu ạ? (nam hỏi)
ทำไม/คุณ/เรียน/ภาษาไทย~คุณ/เรียน/ภาษาไทย/ทำไม|tham-may khun rian phaa-sảa-thay|Tại sao bạn học tiếng Thái?
เขา/เป็น/ใคร|khảu pên khray|Anh ấy là ai?
คุณ/จะ/ไป/เมื่อไหร่|khun chà pay mựa-rày|Khi nào bạn sẽ đi?`,
  dialog: `
A|คุณเรียนภาษาไทยทำไมคะ|khun rian phaa-sảa-thay tham-may khá|Vì sao bạn học tiếng Thái?
B|เพราะผมชอบเมืองไทยครับ|phró phổm chhọop mưang-thay khráp|Vì mình thích nước Thái.
A|จะไปเมื่อไหร่คะ|chà pay mựa-rày khá|Khi nào bạn sẽ đi?
B|เดือนหน้าครับ|đưan nạa khráp|Tháng sau.
A|ไปกับใครคะ|pay kàp khray khá|Bạn đi với ai?
B|ไปกับเพื่อนครับ|pay kàp phựan khráp|Mình đi với bạn bè.`,
  qs: `
Ai đó hỏi “ชอบไหม”. Bạn thích, bạn trả lời thế nào?|ชอบ|ไหม|ใช่ไหม|ทำไม#Trả lời “có” bằng cách nhắc lại động từ.
Trả lời câu hỏi ทำไม bằng từ nào?|เพราะ|หรือ|กี่|ที่ไหน#ทำไม (tại sao), เพราะ (bởi vì).`,
  tip: 'Câu cứu nguy số một khi du lịch: “ห้องน้ำอยู่ที่ไหน”. Hãy thuộc lòng câu này đầu tiên!'});

/* ───────── TUẦN 7 ───────── */
L(7, 'tu', 'Phương tiện và địa điểm', 'การเดินทาง', 'Biết mình đi bằng gì và đi đâu', {
  intro: [
    '<b>รถ</b> là xe nói chung: รถไฟ (xe lửa), รถเมล์ (xe buýt), รถไฟฟ้า (tàu điện). <b>โรง</b> là nhà lớn: โรงเรียน trường, โรงแรม khách sạn, โรงพยาบาล bệnh viện.',
    'Nói “đi bằng” theo thứ tự: <b>นั่ง</b> (ngồi) hoặc <b>ขึ้น</b> (lên) <b>+ phương tiện + ไป + nơi</b>. ฉันนั่งรถไฟฟ้าไปตลาด = tôi đi tàu điện đến chợ. Hỏi cách đi: ไปตลาดยังไง.'],
  items: `
รถเมล์|rốt-mêê|xe buýt|bus
รถไฟ|rốt-fay|tàu hỏa|locomotive
รถไฟฟ้า|rốt-fay-fáa|tàu điện|metro
แท็กซี่|thék-sịi|taxi|taxi
ตุ๊กตุ๊ก|túk-túk|xe tuk-tuk|auto-rickshaw
มอเตอร์ไซค์|moo-tơơ-say|xe máy|motor-scooter
เครื่องบิน|khrựang-bin|máy bay|airplane
สนามบิน|sà-nảam-bin|sân bay|airplane-arrival
โรงแรม|rôông-reem|khách sạn|hotel
โรงพยาบาล|rôông-phá-yaa-baan|bệnh viện|hospital
ร้านอาหาร|ráan-aa-hảan|nhà hàng|fork-and-knife-with-plate
ห้องน้ำ|họng-náam|nhà vệ sinh|toilet
ธนาคาร|thá-naa-khaan|ngân hàng|bank
ตลาด|tà-làat|chợ|department-store
บ้าน|bạan|nhà|house-with-garden`,
  sents: `
ฉัน/จะ/ไป/สนามบิน|chhản chà pay sà-nảam-bin|Tôi sẽ đi sân bay.
เรา/นั่ง/รถไฟฟ้า/ไป/ตลาด|rau nạng rốt-fay-fáa pay tà-làat|Chúng tôi đi tàu điện đến chợ.
โรงแรม/อยู่/ที่ไหน/คะ|rôông-reem yùu thịi-nảy khá|Khách sạn ở đâu ạ? (nữ hỏi)`,
  qs: `
รถไฟ ghép từ “xe” và “lửa”. Là gì?|Tàu hỏa|Xe cứu hỏa|Tàu điện|Xe máy#Y như “xe lửa” của tiếng Việt.
Từ nào KHÔNG phải phương tiện?|โรงแรม|รถเมล์|แท็กซี่|เรือ#โรงแรม là khách sạn.`,
  tip: 'Đi taxi ở Bangkok, hãy nói “เปิดมิเตอร์ด้วย” (pờơt mí-tợơ đụai): bật đồng hồ tính tiền giúp.'});

L(7, 'cau', 'Hỏi đường', 'ถามทาง', 'Hỏi và hiểu chỉ đường', {
  intro: [
    'Mẫu hỏi: <b>[nơi] + อยู่ที่ไหน</b> = … ở đâu? Mẫu nhờ tài xế: <b>จอดที่นี่</b> = dừng ở đây.',
    'Bẫy lớn: <b>ใกล้</b> (klạy) là <b>gần</b>, <b>ไกล</b> (klay) là <b>xa</b>! Chỉ khác nhau mỗi thanh. Mẹo: “gần” có dấu trên đầu, đứng gần bạn hơn.'],
  items: `
ซ้าย|sáai|bên trái|left-arrow
ขวา|khwảa|bên phải|right-arrow
ตรงไป|trông-pay|đi thẳng|up-arrow
เลี้ยว|líao|rẽ, quẹo|right-arrow-curving-left
ใกล้|klạy|gần|
ไกล|klay|xa|
อยู่|yùu|ở, đang ở|round-pushpin
ที่นี่|thịi-nịi|ở đây|backhand-index-pointing-down
ข้างหน้า|khạang-nạa|phía trước|
ข้างหลัง|khạang-lảng|phía sau|
แผนที่|phẻen-thịi|bản đồ|world-map
จอด|chòot|đỗ, dừng xe|p-button
สถานี|sà-thảa-nii|nhà ga|station`,
  sents: `
เลี้ยว/ซ้าย/ข้างหน้า|líao sáai khạang-nạa|Rẽ trái ở phía trước.
จอด/ที่นี่/ครับ|chòot thịi-nịi khráp|Dừng ở đây ạ. (nam nói)
ตลาด/อยู่/ใกล้/โรงแรม|tà-làat yùu klạy rôông-reem|Chợ ở gần khách sạn.`,
  dialog: `
Bạn|ขอโทษครับ สถานีรถไฟฟ้าอยู่ที่ไหนครับ|khỏo-thộôt khráp, sà-thảa-nii rốt-fay-fáa yùu thịi-nảy khráp|Xin lỗi, ga tàu điện ở đâu ạ?
Người qua đường|ตรงไปแล้วเลี้ยวซ้ายค่ะ|trông-pay léeo líao sáai khạ|Đi thẳng rồi rẽ trái ạ.
Bạn|ไกลไหมครับ|klay mảy khráp|Có xa không ạ?
Người qua đường|ไม่ไกลค่ะ เดินห้านาที|mạy klay khạ, đơơn hạa naa-thii|Không xa, đi bộ 5 phút.
Bạn|ขอบคุณมากครับ|khòop-khun mạak khráp|Cảm ơn nhiều ạ.`,
  qs: `
ใกล้ (klạy, thanh rơi) nghĩa là gì?|Gần|Xa|Thẳng|Trái#ใกล้ gần, ไกล xa.
“Rẽ phải” nói thế nào?|เลี้ยวขวา|เลี้ยวซ้าย|ตรงไป|ขวาเลี้ยว#เลี้ยว (rẽ) + ขวา (phải).`,
  tip: '“ขอโทษครับ/ค่ะ” không chỉ là xin lỗi mà còn để gọi ai đó một cách lịch sự, như “cho tôi hỏi”.'});

L(7, 'tu', 'Thời tiết', 'อากาศ', 'Nắng, mưa và ba mùa ở Thái', {
  intro: ['Thái Lan có <b>3 mùa</b>: nóng, mưa, lạnh. Nói thân mật dùng <b>หน้า</b> + tính chất: หน้าร้อน, หน้าฝน, หน้าหนาว.', 'Tính từ tự làm vị ngữ, không cần “là”: อากาศร้อน = thời tiết nóng.'],
  items: `
อากาศ|aa-kàat|thời tiết; không khí|sun-behind-rain-cloud
ร้อน|róon|nóng|hot-face
หนาว|nảao|lạnh|cold-face
เย็น|yên|mát|leaf-fluttering-in-wind
ฝนตก|fổn-tồk|trời mưa|cloud-with-rain
แดด|đèet|nắng|sun
ลม|lôm|gió|wind-face
เมฆ|mệêk|mây|cloud
พายุ|phaa-yú|bão|tornado
ร่ม|rộm|ô, dù|umbrella-with-rain-drops
หน้าร้อน|nạa-róon|mùa nóng|sun-with-face
หน้าฝน|nạa-fổn|mùa mưa|cloud-with-lightning-and-rain
หน้าหนาว|nạa-nảao|mùa lạnh|snowflake`,
  sents: `
วันนี้/อากาศ/ร้อน/มาก~อากาศ/วันนี้/ร้อน/มาก|wan-níi aa-kàat róon mạak|Hôm nay thời tiết nóng lắm.
พรุ่งนี้/ฝน/จะ/ตก~ฝน/จะ/ตก/พรุ่งนี้|phrụng-níi fổn chà tồk|Ngày mai trời sẽ mưa.
ฉัน/ไม่/มี/ร่ม|chhản mạy mii rộm|Tôi không có ô.`,
  qs: `
Thái Lan có mấy mùa chính?|3|2|4|6#Mùa nóng, mùa mưa, mùa lạnh.
Trời đang mưa, bạn cần gì?|ร่ม|แดด|เมฆ|หมวก#ร่ม là ô, dù.`,
  tip: 'Songkran, tết té nước, rơi vào 13–15 tháng 4, đúng lúc nóng nhất năm.'});

L(7, 'cau', 'Tính từ và so sánh', 'การเปรียบเทียบ', 'To hơn, đẹp nhất, dễ thương quá', {
  intro: [
    'So sánh hơn: <b>A + tính từ + กว่า + B</b>. ช้างใหญ่กว่าหมา = voi to hơn chó.',
    'So sánh nhất: <b>tính từ + ที่สุด</b>. สวยที่สุด = đẹp nhất. Cả hai đều đứng y như tiếng Việt.'],
  items: `
ใหญ่|yày|to|elephant
เล็ก|lếk|nhỏ|ant
สูง|sủung|cao|giraffe
เตี้ย|tịa|thấp, lùn|
ยาว|yaao|dài|straight-ruler
สั้น|sạn|ngắn|
ใหม่|mày|mới|sparkles
เก่า|kàu|cũ|
หล่อ|lòo|đẹp trai|smiling-face-with-sunglasses
น่ารัก|nạa-rák|dễ thương|smiling-face-with-hearts
เร็ว|rêo|nhanh|rabbit
ช้า|chháa|chậm|snail
ยาก|yạak|khó|exploding-head
ง่าย|ngạai|dễ|ok-hand
กว่า|kwàa|hơn|
ที่สุด|thịi-sùt|nhất|1st-place-medal`,
  sents: `
ช้าง/ใหญ่/กว่า/หมา|chháang yày kwàa mảa|Voi to hơn chó.
ภาษาไทย/ไม่/ยาก|phaa-sảa-thay mạy yạak|Tiếng Thái không khó.
แมว/ตัว/นี้/น่ารัก/ที่สุด|meeo tua níi nạa-rák thịi-sùt|Con mèo này dễ thương nhất.`,
  qs: `
“Máy bay nhanh hơn tàu hỏa” là câu nào?|เครื่องบินเร็วกว่ารถไฟ|เครื่องบินกว่าเร็วรถไฟ|รถไฟเร็วกว่าเครื่องบิน|เครื่องบินเร็วที่สุดรถไฟ#A + tính từ + กว่า + B.
อร่อยที่สุด nghĩa là gì?|Ngon nhất|Ngon hơn|Rất ngon|Không ngon#ที่สุด = nhất.`,
  tip: 'น่า + động từ = “đáng…”: น่ารัก đáng yêu, น่ากิน trông ngon, น่ากลัว đáng sợ.'});

L(7, 'chu', 'Phụ âm kép và ห dẫn', 'คำควบกล้ำและ ห นำ', 'Đọc được những từ trông “khó nhằn”', {
  intro: [
    '<b>Phụ âm kép</b>: hai phụ âm đọc liền, chữ thứ hai là ร, ล hoặc ว. ปลา “plaa”, กลับ “klàp”, ขวา “khwảa”.',
    '<b>ห dẫn</b>: ห đứng trước chữ lớp thấp thì câm, nhưng biến cả từ thành <b>lớp cao</b>. หมา đọc “mảa” chứ không phải “hama”. Tương tự, อ dẫn ย trong đúng 4 từ: <b>อย่า อยู่ อย่าง อยาก</b>.',
    'Hai phụ âm đầu không ghép được thì chèn “a” ngắn: ตลาด “tà-làat”, ขนม “khà-nổm”. Tiếng “a” này đọc nhẹ. Nói nhanh thì nghe gần như thanh ngang.',
    'Vì sao ขนม lên giọng dù น là chữ lớp thấp? Vì khi chữ đầu thuộc <b>lớp cao hoặc trung</b>, còn chữ sau là <b>ง น ม ย ร ล ว</b>, tiếng sau thường <b>mượn lớp của chữ đầu</b>: ขนม theo ข lớp cao nên “nổm”, ตลาด theo ต lớp trung nên “làat”.',
    'Riêng ทร trong nhiều từ đọc là “s”: ทราย “saai”, và ร trong จริง thì câm: “ching”. Tên Bangkok hay viết กรุงเทพฯ: dấu <b>ฯ</b> báo rằng tên đã viết gọn, khi đọc thì bỏ qua.'],
  items: `
กรุงเทพ|krung-thệêp|Bangkok|cityscape
เพลง|phlêêng|bài hát|musical-notes
กว้าง|kwạang|rộng|
หนู|nủu|con chuột|mouse-face
หญิง|yỉng|phụ nữ, nữ|woman
หลับ|làp|ngủ say|zzz
อยู่|yùu|ở|round-pushpin
อย่า|yàa|đừng|no-entry
อยาก|yàak|muốn|star-struck
อย่าง|yàang|kiểu, loại|
ตลก|tà-lồk|buồn cười|face-with-tears-of-joy
ขนม|khà-nổm|bánh kẹo|cupcake
จริง|ching|thật|hundred-points
ทราย|saai|cát|beach-with-umbrella`,
  qs: `
Trong từ หมา, chữ ห có tác dụng gì?|Câm, đổi từ sang lớp cao|Đọc là “h”|Làm từ dài ra|Đọc là “ha”#ห dẫn khiến ม đọc theo luật lớp cao, nên là “mảa”.
ทราย đọc là gì?|saai|thraai|tà-raai|naai#Trong nhiều từ, ทร đọc là s.
Vì sao ขนม đọc “khà-nổm”, tiếng sau lên giọng?|น mượn lớp cao của ข|น là chữ lớp cao|Có dấu thanh ẩn|Vì từ này mượn tiếng Anh#Chữ đầu lớp cao hoặc trung thường cho chữ vang đứng sau mượn lớp.
Có mấy từ dùng อ dẫn ย?|4|2|10|20#อย่า, อยู่, อย่าง, อยาก.`,
  tip: 'Câu nhớ 4 từ อ dẫn: “อย่าอยู่อย่างอยาก”, nghĩa là “Đừng sống kiểu ham muốn”.'});

/* ───────── TUẦN 8 ───────── */
L(8, 'tu', 'Cơ thể và sức khỏe', 'ร่างกายและสุขภาพ', 'Nói mình đau ở đâu, cần gì', {
  intro: ['Mẫu câu: <b>ปวด + bộ phận</b> = đau…: ปวดหัว đau đầu, ปวดท้อง đau bụng, ปวดฟัน đau răng. Nói chung là không khỏe: <b>ไม่สบาย</b>.'],
  items: `
หัว|hủa|đầu|
ผม|phổm|tóc|
หน้า|nạa|mặt|slightly-smiling-face
ตา|taa|mắt|eye
หู|hủu|tai|ear
จมูก|chà-mùuk|mũi|nose
ปาก|pàak|miệng|mouth
ฟัน|fan|răng|tooth
มือ|mưư|bàn tay|raised-hand
แขน|khẻen|cánh tay|flexed-biceps
ขา|khảa|chân|leg
เท้า|tháao|bàn chân|foot
ท้อง|thóong|bụng|
ปวด|pùat|đau nhức|face-with-head-bandage
ไม่สบาย|mạy sà-baai|không khỏe, ốm|face-with-thermometer
ยา|yaa|thuốc|pill`,
  sents: `
ฉัน/ปวด/หัว|chhản pùat hủa|Tôi đau đầu.
คุณ/ต้อง/ไป/หา/หมอ|khun tọng pay hảa mỏo|Bạn phải đi khám bác sĩ.
วันนี้/เขา/ไม่สบาย~เขา/ไม่สบาย/วันนี้|wan-níi khảu mạy sà-baai|Hôm nay cô ấy không khỏe.`,
  qs: `
ปวดท้อง nghĩa là gì?|Đau bụng|Đau đầu|Đau răng|Đói bụng#ท้อง là bụng.
Phần nào của cơ thể được người Thái coi là thiêng liêng, không nên chạm?|Đầu (หัว)|Tay (มือ)|Vai|Tai (หู)#Tránh xoa đầu người khác và tránh chĩa bàn chân về phía ai.`,
  tip: 'Ở Thái, đầu là phần cao quý nhất và bàn chân là phần thấp nhất. Đừng xoa đầu người lạ, đừng gác chân về phía tượng Phật.'});

L(8, 'tu', 'Cảm xúc', 'ความรู้สึก', 'Vui, buồn, mệt, nhớ nhung', {
  intro: ['Rất nhiều cảm xúc ghép với <b>ใจ</b> (tấm lòng): ดีใจ lòng tốt = vui, เสียใจ lòng hỏng = buồn, ตกใจ lòng rơi = giật mình.', 'Tính từ cảm xúc đứng thẳng sau chủ ngữ: ฉันเหนื่อย = tôi mệt.'],
  items: `
ดีใจ|đii-chay|vui mừng|grinning-face-with-smiling-eyes
เสียใจ|sỉa-chay|buồn, tiếc|crying-face
มีความสุข|mii khwaam-sùk|hạnh phúc|smiling-face-with-hearts
โกรธ|krồôt|giận|face-with-steam-from-nose
กลัว|klua|sợ|fearful-face
เหนื่อย|nừai|mệt|weary-face
ง่วง|ngụang|buồn ngủ|sleepy-face
สนุก|sà-nùk|vui, thú vị|partying-face
เบื่อ|bừa|chán|unamused-face
ตื่นเต้น|từưn-tện|hồi hộp, hào hứng|star-struck
ตกใจ|tồk-chay|giật mình|face-screaming-in-fear
ชอบ|chhọop|thích|thumbs-up
รัก|rák|yêu|red-heart
คิดถึง|khít-thửng|nhớ (ai đó)|love-letter`,
  sents: `
ผม/คิดถึง/คุณ|phổm khít-thửng khun|Anh nhớ em. (nam nói)
ฉัน/รัก/เมืองไทย|chhản rák mưang-thay|Tôi yêu Thái Lan.
วันนี้/สนุก/มาก|wan-níi sà-nùk mạak|Hôm nay vui lắm.`,
  qs: `
ตกใจ ghép từ “rơi” và “lòng”. Nghĩa là gì?|Giật mình|Vui mừng|Yêu thương|Buồn ngủ#ตก là rơi, ใจ là lòng.
คิดถึงคุณ nghĩa là gì?|Nhớ bạn|Ghét bạn|Sợ bạn|Chờ bạn#คิดถึง: nhớ nhung ai đó.`,
  tip: '“สนุก” là triết lý sống của người Thái: việc gì cũng nên có chút vui. Học tiếng Thái cũng vậy!'});

L(8, 'cau', 'Muốn, phải, được, nên', 'อยาก ต้อง ได้ ควร', 'Nói mong muốn, khả năng và lời khuyên', {
  intro: [
    'Các từ này đứng <b>trước động từ</b>: อยาก muốn, ต้อง phải, ควร nên, อย่า đừng, ห้าม cấm.',
    'Riêng <b>ได้</b> (có thể) đứng <b>cuối</b>: ฉันพูดภาษาไทยได้ = tôi nói được tiếng Thái. Phủ định: พูดไม่ได้ = không nói được.',
    '<b>หรือเปล่า</b> và <b>หรือยัง</b> khi nói thì หรือ đọc ngắn, thanh cao: “rứ-plàao”, “rứ-yang”. Phiên âm của trang ghi theo cách đọc rõ từng chữ.'],
  items: `
อยาก|yàak|muốn|star-struck
ต้องการ|tọng-kaan|cần, muốn có|
ต้อง|tọng|phải|warning
ได้|đạai|được, có thể|check-mark-button
ควร|khuan|nên|light-bulb
อย่า|yàa|đừng|no-entry
ห้าม|hạam|cấm|prohibited
ลอง|loong|thử|test-tube
พยายาม|phá-yaa-yaam|cố gắng|person-climbing
อาจจะ|àat-chà|có lẽ|thinking-face
หรือเปล่า|rửư-plàao|hay không?|red-question-mark
ถ่ายรูป|thàai-rụup|chụp ảnh|camera-with-flash`,
  sents: `
ฉัน/อยาก/ไป/เชียงใหม่|chhản yàak pay chhiang-mày|Tôi muốn đi Chiang Mai.
ผม/พูด/ภาษาไทย/ได้|phổm phụut phaa-sảa-thay đạai|Tôi nói được tiếng Thái. (nam nói)
คุณ/ต้อง/กิน/ยา|khun tọng kin yaa|Bạn phải uống thuốc.
ห้าม/ถ่ายรูป/ที่นี่|hạam thàai-rụup thịi-nịi|Cấm chụp ảnh ở đây.`,
  qs: `
ได้ với nghĩa “có thể” đứng ở đâu?|Sau động từ, cuối cụm|Trước động từ|Đầu câu|Trước chủ ngữ#พูดได้ = nói được, giống “được” tiếng Việt.
Biển báo có chữ ห้าม nghĩa là gì?|Cấm|Mời vào|Giảm giá|Cẩn thận#Ví dụ ห้ามเข้า = cấm vào, ห้ามจอด = cấm đỗ.`,
  tip: 'Trong tiếng Thái, “uống thuốc” nói là “กินยา”, nghĩa đen là “ăn thuốc”.'});

L(8, 'cau', 'Câu cứu nguy', 'ฉุกเฉิน', 'Khi không hiểu, khi lạc đường, khi cần giúp', {
  intro: [
    'Không hiểu cũng không sao! Thuộc 3 câu: <b>ไม่เข้าใจ</b> (không hiểu), <b>พูดช้าๆ หน่อย</b> (nói chậm chút), <b>แปลว่าอะไร</b> (nghĩa là gì).',
    'Ký hiệu <b>ๆ</b> nghĩa là đọc lặp lại từ đứng trước: ช้าๆ = chháa-chháa.'],
  items: `
ช่วยด้วย|chhụai đụai|cứu với!|sos-button
หลงทาง|lổng-thaang|lạc đường|compass
ตำรวจ|tam-rùat|cảnh sát|police-officer
เข้าใจ|khạu-chay|hiểu|light-bulb
ไม่เข้าใจ|mạy khạu-chay|không hiểu|confused-face
พูดช้าๆ หน่อย|phụut chháa-chháa nòi|nói chậm một chút|snail
พูดอีกที|phụut ìik thii|nói lại lần nữa|repeat-button
แปลว่าอะไร|plee wạa à-ray|nghĩa là gì?|red-question-mark
ภาษาอังกฤษ|phaa-sảa ang-krìt|tiếng Anh|speech-balloon
พาสปอร์ต|pháat-sà-pòot|hộ chiếu|passport-control
หาย|hảai|mất, biến mất|dashing-away
อันตราย|an-tà-raai|nguy hiểm|warning
โทร|thôô|gọi điện|telephone-receiver`,
  sents: `
ฉัน/ไม่/เข้าใจ/ค่ะ|chhản mạy khạu-chay khạ|Tôi không hiểu ạ. (nữ nói)
กระเป๋า/ของ/ผม/หาย|krà-pảu khỏong phổm hảai|Túi của tôi bị mất. (nam nói)
คำ/นี้/แปลว่า/อะไร|kham níi plee-wạa à-ray|Từ này nghĩa là gì?`,
  qs: `
Số điện thoại cảnh sát du lịch Thái Lan là gì?|1155|191|1669|115#1155 cảnh sát du lịch, 191 cảnh sát, 1669 cấp cứu.
Ký hiệu ๆ có nghĩa gì?|Lặp lại từ trước|Dấu chấm hết|Dấu hỏi|Viết hoa#มากๆ = rất rất nhiều.`,
  tip: 'Lưu vào máy trước chuyến đi: 1155 (cảnh sát du lịch), 191 (cảnh sát), 1669 (cấp cứu y tế).'});

L(8, 'cau', 'Đọc đoạn văn đầu tiên', 'อ่านเรื่องสั้น', 'Đọc trọn một đoạn văn bằng tất cả những gì đã học', {
  intro: [
    'Tiếng Thái viết liền, <b>không cách giữa các từ</b>. Khoảng trắng chỉ dùng để ngắt ý, như dấu phẩy, dấu chấm. Mắt bạn sẽ tự tách từ khi vốn từ đủ nhiều.',
    'Đọc từng câu bên dưới, bấm loa nghe, rồi bấm <b>Che nghĩa</b> và thử tự dịch nhé.'],
  items: `
เที่ยว|thịao|đi chơi, du lịch|luggage
กับ|kàp|với, cùng|
ทุกวัน|thúk-wan|mỗi ngày|calendar
โดยเฉพาะ|đôôi-chhà-phó|đặc biệt là|glowing-star
ปีหน้า|pii-nạa|năm sau|spiral-calendar
เชียงใหม่|chhiang-mày|Chiang Mai|mountain
กรุงเทพ|krung-thệêp|Bangkok|cityscape
ลอยกระทง|looi-krà-thông|lễ thả hoa đăng|lotus
สงกรานต์|sổng-kraan|tết té nước|water-pistol
แน่นอน|nẹe-noon|chắc chắn|check-mark-button
สู้ๆ|sụu-sụu|cố lên!|flexed-biceps`,
  sents: `
ปีหน้า/ฉัน/อยาก/ไป/เที่ยว/เมืองไทย~ฉัน/อยาก/ไป/เที่ยว/เมืองไทย/ปีหน้า|pii-nạa chhản yàak pay thịao mưang-thay|Năm sau tôi muốn đi du lịch Thái Lan.
ฉัน/ไป/เที่ยว/กับ/เพื่อน|chhản pay thịao kàp phựan|Tôi đi chơi với bạn.`,
  dialog: `
1|สวัสดีค่ะ ฉันชื่อมาย ฉันเป็นคนเวียดนาม|sà-wàt-đii khạ, chhản chhựư Maai, chhản pên khôn wịat-naam|Xin chào, tôi tên là My, tôi là người Việt Nam.
2|ฉันเรียนภาษาไทยทุกวัน|chhản rian phaa-sảa-thay thúk-wan|Tôi học tiếng Thái mỗi ngày.
3|ฉันชอบอาหารไทยมาก โดยเฉพาะส้มตำและข้าวเหนียวมะม่วง|chhản chhọop aa-hảan-thay mạak, đôôi-chhà-phó sộm-tam lé khạao-nỉao má-mụang|Tôi rất thích món Thái, đặc biệt là gỏi đu đủ và xôi xoài.
4|ปีหน้าฉันจะไปเที่ยวเมืองไทยกับเพื่อน|pii-nạa chhản chà pay thịao mưang-thay kàp phựan|Năm sau tôi sẽ đi du lịch Thái Lan với bạn.
5|เราจะไปกรุงเทพและเชียงใหม่|rau chà pay krung-thệêp lé chhiang-mày|Chúng tôi sẽ đi Bangkok và Chiang Mai.
6|ฉันดีใจมาก|chhản đii-chay mạak|Tôi vui lắm.`,
  qs: `
Trong đoạn văn, My đặc biệt thích món gì?|ส้มตำ และ ข้าวเหนียวมะม่วง|ผัดไทย และ ชาเย็น|ต้มยำกุ้ง|ก๋วยเตี๋ยว#Câu 3: โดยเฉพาะส้มตำและข้าวเหนียวมะม่วง.
My sẽ đi Thái với ai?|Bạn (เพื่อน)|Gia đình (ครอบครัว)|Một mình|Mẹ (แม่)#Câu 4: กับเพื่อน.
Khoảng trắng trong câu tiếng Thái dùng để làm gì?|Ngắt ý, như dấu phẩy|Tách từng từ|Tách từng chữ|Không có ý nghĩa gì#Chữ Thái viết liền, chỉ cách khi ngắt ý.`,
  tip: 'Bạn vừa đọc được cả một đoạn văn tiếng Thái! Bắt đầu từ con số 0 đấy. เก่งมาก (kềng mạak), giỏi lắm!'});

/* ───────── TUẦN 9: phần mở rộng, theo chủ đề của giáo trình Chulalongkorn và Thammasat ───────── */
L(9, 'tu', 'Nghề nghiệp và nơi làm', 'อาชีพและที่ทำงาน', 'Hỏi và nói mình làm nghề gì, làm ở đâu', {
  intro: [
    'Hỏi nghề: <b>คุณทำงานอะไร</b> = bạn làm nghề gì? Trả lời: <b>เป็น + nghề</b>. ผมเป็นวิศวกร = tôi là kỹ sư. Giống tiếng Việt, không cần thêm “một”.',
    'Hỏi chỗ làm: <b>คุณทำงานที่ไหน</b>. Trả lời: <b>ทำงานที่ + nơi</b>. ทำงานที่โรงพยาบาล = làm ở bệnh viện.',
    'Mẹo đoán nghĩa: <b>นัก</b> là người chuyên làm việc gì (นักเรียน học sinh, นักร้อง ca sĩ). <b>พ่อ</b> và <b>แม่</b> đứng đầu tên nghề cho biết nam hay nữ: พ่อค้า, แม่ค้า đều là người bán hàng.'],
  items: `
อาชีพ|aa-chhịip|nghề nghiệp|briefcase
พยาบาล|phá-yaa-baan|y tá|health-worker
วิศวกร|wít-sà-wá-koon|kỹ sư|construction-worker
ทหาร|thá-hảan|bộ đội, lính|military-helmet
นักธุรกิจ|nák-thú-rá-kìt|doanh nhân|office-worker
พนักงาน|phá-nák-ngaan|nhân viên|identification-card
พ่อค้า|phọo-kháa|người bán hàng (nam)|
แม่ค้า|mẹe-kháa|người bán hàng (nữ)|
แม่บ้าน|mẹe-bạan|người nội trợ, cô dọn nhà|broom
พ่อครัว|phọo-khrua|đầu bếp (nam)|cook
ชาวนา|chhaao-naa|nông dân trồng lúa|farmer
คนขับรถ|khôn-khàp-rốt|tài xế|oncoming-taxi
นักร้อง|nák-róong|ca sĩ|singer
บริษัท|boo-rí-sàt|công ty|office-building
มหาวิทยาลัย|má-hảa-wít-thá-yaa-lay|trường đại học|graduation-cap
ที่ทำงาน|thịi-tham-ngaan|chỗ làm|`,
  sents: `
คุณ/ทำงาน/อะไร/คะ|khun tham-ngaan à-ray khá|Bạn làm nghề gì ạ? (nữ nói)
พี่สาว/ของ/ฉัน/เป็น/พยาบาล|phịi-sảao khỏong chhản pên phá-yaa-baan|Chị gái tôi là y tá.
ผม/ทำงาน/ที่/บริษัท/ญี่ปุ่น|phổm tham-ngaan thịi boo-rí-sàt yịi-pùn|Tôi làm ở một công ty Nhật. (nam nói)
น้องชาย/อยาก/เป็น/นักร้อง|nóong-chhaai yàak pên nák-róong|Em trai muốn làm ca sĩ.`,
  dialog: `
A|คุณทำงานอะไรครับ|khun tham-ngaan à-ray khráp|Bạn làm nghề gì?
B|ฉันเป็นพยาบาลค่ะ แล้วคุณล่ะคะ|chhản pên phá-yaa-baan khạ, léeo khun lạ khá|Mình là y tá. Còn bạn?
A|ผมเป็นวิศวกรครับ|phổm pên wít-sà-wá-koon khráp|Mình là kỹ sư.
B|ทำงานที่ไหนคะ|tham-ngaan thịi-nảy khá|Bạn làm ở đâu?
A|ทำงานที่บริษัทญี่ปุ่นครับ|tham-ngaan thịi boo-rí-sàt yịi-pùn khráp|Mình làm ở một công ty Nhật.`,
  qs: `
Hỏi “bạn làm nghề gì?” là câu nào?|คุณทำงานอะไร|คุณชื่ออะไร|คุณทำงานที่ไหน|คุณอยู่ที่ไหน#ทำงานอะไร hỏi nghề, ทำงานที่ไหน hỏi chỗ làm.
พ่อค้า khác แม่ค้า ở điểm nào?|Người bán là nam hay nữ|Bán sỉ hay bán lẻ|Bán đồ ăn hay quần áo|Già hay trẻ#พ่อ là cha, แม่ là mẹ, đứng đầu tên nghề để chỉ nam hoặc nữ.
Chữ นัก trong นักเรียน, นักร้อง, นักธุรกิจ cho biết điều gì?|Người chuyên làm việc đó|Nơi làm việc|Người lớn tuổi|Việc đã làm xong#นักเรียน người học, นักร้อง người hát.`,
  tip: 'Muốn gọi lịch sự, đặt <b>คุณ</b> trước tên nghề: คุณหมอ (bác sĩ ơi), คุณครู (thầy cô ơi). Với tài xế hay người bán hàng, gọi <b>พี่</b> là thân thiện nhất.'});

L(9, 'cau', 'Hỏi tuổi, xin số điện thoại', 'อายุและเบอร์โทร', 'Nói tuổi, đọc và nghe số điện thoại', {
  intro: [
    'Hỏi tuổi: <b>คุณอายุเท่าไหร่</b>. Trả lời: <b>อายุ + số + ปี</b>. ฉันอายุยี่สิบปี = tôi 20 tuổi. Với trẻ nhỏ thì dùng <b>ขวบ</b> thay cho ปี: สามขวบ = 3 tuổi.',
    'Số hàng chục: từ 30 trở đi chỉ cần <b>số + สิบ</b>: สี่สิบ 40, ห้าสิบ 50. Số 1 ở cuối đọc là <b>เอ็ด</b>: สี่สิบเอ็ด = 41.',
    'Số điện thoại đọc <b>từng số một</b>: 081 là ศูนย์ แปด หนึ่ง. Khi đọc qua điện thoại, số 2 hay được nói là <b>โท</b> (thôô) để khỏi nghe nhầm với สาม.',
    'Hỏi số: <b>เบอร์โทรของคุณเบอร์อะไร</b>. Xin số: <b>ขอเบอร์โทรหน่อยได้ไหม</b>.'],
  items: `
เบอร์โทร|bơơ-thôô|số điện thoại|telephone-receiver
มือถือ|mưư-thửư|điện thoại di động|mobile-phone
ตัวเลข|tua-lệêk|con số|input-numbers
มี|mii|có|
ไลน์|laai|LINE (ứng dụng nhắn tin)|speech-balloon
ขวบ|khùap|tuổi (dùng cho trẻ em)|
เด็ก|đềk|trẻ em|child
วัยรุ่น|way-rụn|thanh thiếu niên|
ผู้ใหญ่|phụu-yày|người lớn|
พี่|phịi|anh, chị (người lớn tuổi hơn)|
สี่สิบ|sìi-sìp|40|t:๔๐
ห้าสิบ|hạa-sìp|50|t:๕๐
หกสิบ|hồk-sìp|60|t:๖๐
เจ็ดสิบ|chềt-sìp|70|t:๗๐
แปดสิบ|pèet-sìp|80|t:๘๐
เก้าสิบ|kạao-sìp|90|t:๙๐`,
  sents: `
คุณ/อายุ/เท่าไหร่/ครับ|khun aa-yú thạu-rày khráp|Bạn bao nhiêu tuổi ạ? (nam nói)
ฉัน/อายุ/ยี่สิบ/ปี/ค่ะ|chhản aa-yú yịi-sìp pii khạ|Tôi 20 tuổi ạ. (nữ nói)
ลูก/ของ/เขา/อายุ/สาม/ขวบ|lụuk khỏong khảu aa-yú sảam khùap|Con của anh ấy 3 tuổi.
เบอร์โทร/ของ/คุณ/เบอร์/อะไร/ครับ|bơơ-thôô khỏong khun bơơ à-ray khráp|Số điện thoại của bạn là số nào ạ? (nam nói)
คุณ/มี/ไลน์/ไหม/คะ|khun mii laai mảy khá|Bạn có dùng LINE không ạ? (nữ nói)`,
  dialog: `
A|ขอเบอร์โทรหน่อยได้ไหมครับ|khỏo bơơ-thôô nòi đạai mảy khráp|Cho mình xin số điện thoại được không?
B|ได้ค่ะ ศูนย์แปดเก้า หนึ่งสองสาม สี่ห้าหกเจ็ด|đạai khạ, sủun pèet kạao, nừng sỏong sảam, sìi hạa hồk chềt|Được. 089 123 4567.
A|คุณมีไลน์ไหมครับ|khun mii laai mảy khráp|Bạn có dùng LINE không?
B|มีค่ะ ชื่อพลอยค่ะ|mii khạ, chhựư phlooi khạ|Có, tên là Ploy.
A|ขอบคุณครับ แล้วจะโทรหานะครับ|khòop-khun khráp, léeo chà thôô hảa ná khráp|Cảm ơn bạn. Mình sẽ gọi cho bạn nhé.`,
  qs: `
Từ nào chỉ dùng để nói tuổi của trẻ em?|ขวบ|ปี|เบอร์|คน#สามขวบ = 3 tuổi. Người lớn thì dùng ปี.
ศูนย์ แปด หนึ่ง là số nào?|081|018|810|801#Số điện thoại đọc từng số một.
Khi đọc số điện thoại, โท là số mấy?|2|3|5|10#Nói โท để số 2 không bị nghe nhầm thành สาม.
สี่สิบเอ็ด là số mấy?|41|14|40|401#Số 1 đứng cuối đọc là เอ็ด.`,
  tip: 'Người Thái hỏi tuổi khá tự nhiên, thường chỉ để biết nên gọi bạn là <b>พี่</b> (anh, chị) hay <b>น้อง</b> (em). Số di động ở Thái có 10 chữ số, bắt đầu bằng 06, 08 hoặc 09.'});

L(9, 'tu', 'Mười hai tháng', 'สิบสองเดือน', 'Gọi tên 12 tháng và nhớ tháng nào có bao nhiêu ngày', {
  intro: [
    'Tên tháng nào cũng có đuôi, và đuôi cho biết số ngày. Đuôi <b>คม</b> (khôm) là tháng <b>31 ngày</b>. Đuôi <b>ยน</b> (yôn) là tháng <b>30 ngày</b>. Riêng tháng Hai có đuôi <b>พันธ์</b> (phan).',
    'Khi nói chuyện, người Thái hay bỏ đuôi: มกรา, กุมภา, เมษา. Khi muốn rõ thì thêm <b>เดือน</b> (tháng) ở trước: เดือนเมษายน.',
    'Đừng học cả 12 tháng một lúc. Học tháng này, tháng sau, tháng sinh của bạn trước, rồi mỗi ngày thêm hai tháng.'],
  table: `<table class="stack"><thead><tr><th>Tháng</th><th>Tên đầy đủ</th><th>Nói tắt</th><th>Số ngày</th></tr></thead><tbody>
${[['มกราคม', 'má-kà-raa-khôm', 'มกรา', 31], ['กุมภาพันธ์', 'kum-phaa-phan', 'กุมภา', '28 hoặc 29'], ['มีนาคม', 'mii-naa-khôm', 'มีนา', 31], ['เมษายน', 'mêê-sảa-yôn', 'เมษา', 30], ['พฤษภาคม', 'phrứt-sà-phaa-khôm', 'พฤษภา', 31], ['มิถุนายน', 'mí-thù-naa-yôn', 'มิถุนา', 30], ['กรกฎาคม', 'kà-rá-kà-đaa-khôm', 'กรกฎา', 31], ['สิงหาคม', 'sỉng-hảa-khôm', 'สิงหา', 31], ['กันยายน', 'kan-yaa-yôn', 'กันยา', 30], ['ตุลาคม', 'tù-laa-khôm', 'ตุลา', 31], ['พฤศจิกายน', 'phrứt-sà-chì-kaa-yôn', 'พฤศจิกา', 30], ['ธันวาคม', 'than-waa-khôm', 'ธันวา', 31]].map(([a, b, c, d], i) => `<tr><td>Tháng ${i + 1}</td><td><span lang="th" data-say="${a}">${a}</span> <span class="pa">${b}</span></td><td lang="th">${c}</td><td>${d}</td></tr>`).join('\n')}</tbody></table>`,
  items: `
มกราคม|má-kà-raa-khôm|tháng Một|t:๑
กุมภาพันธ์|kum-phaa-phan|tháng Hai|t:๒
มีนาคม|mii-naa-khôm|tháng Ba|t:๓
เมษายน|mêê-sảa-yôn|tháng Tư|t:๔
พฤษภาคม|phrứt-sà-phaa-khôm|tháng Năm|t:๕
มิถุนายน|mí-thù-naa-yôn|tháng Sáu|t:๖
กรกฎาคม|kà-rá-kà-đaa-khôm|tháng Bảy|t:๗
สิงหาคม|sỉng-hảa-khôm|tháng Tám|t:๘
กันยายน|kan-yaa-yôn|tháng Chín|t:๙
ตุลาคม|tù-laa-khôm|tháng Mười|t:๑๐
พฤศจิกายน|phrứt-sà-chì-kaa-yôn|tháng Mười Một|t:๑๑
ธันวาคม|than-waa-khôm|tháng Mười Hai|t:๑๒
เดือนหน้า|đưan-nạa|tháng sau|
เดือนที่แล้ว|đưan-thịi-léeo|tháng trước|
ปีใหม่|pii-mày|năm mới|fireworks`,
  sents: `
ฉัน/จะ/ไป/เมืองไทย/เดือนหน้า~เดือนหน้า/ฉัน/จะ/ไป/เมืองไทย|chhản chà pay mưang-thay đưan-nạa|Tháng sau tôi sẽ đi Thái Lan.
สงกรานต์/อยู่/ใน/เดือน/เมษายน|sổng-kraan yùu nay đưan mêê-sảa-yôn|Lễ Songkran nằm trong tháng Tư.
เดือน/ธันวาคม/อากาศ/เย็น|đưan than-waa-khôm aa-kàat yên|Tháng Mười Hai trời mát.`,
  dialog: `
A|คุณชอบเดือนไหนคะ|khun chhọop đưan nảy khá|Bạn thích tháng nào?
B|ผมชอบเดือนพฤศจิกายนครับ|phổm chhọop đưan phrứt-sà-chì-kaa-yôn khráp|Mình thích tháng Mười Một.
A|ทำไมคะ|tham-may khá|Vì sao vậy?
B|เพราะมีลอยกระทงครับ|phró mii looi-krà-thông khráp|Vì có lễ thả hoa đăng.`,
  qs: `
Tháng có đuôi คม thì có bao nhiêu ngày?|31|30|28|29#คม 31 ngày, ยน 30 ngày, พันธ์ là tháng Hai.
Lễ Songkran rơi vào tháng nào?|เมษายน|ธันวาคม|สิงหาคม|ตุลาคม#Songkran là 13 đến 15 tháng Tư.
Tháng Hai tiếng Thái là gì?|กุมภาพันธ์|มีนาคม|มกราคม|เมษายน#Tháng Hai là tháng duy nhất có đuôi พันธ์.
Tháng nào chỉ có 30 ngày?|กันยายน|มกราคม|สิงหาคม|ธันวาคม#Nhìn đuôi ยน.`,
  tip: 'Mốc dễ nhớ ở Thái: <b>เมษายน</b> có Songkran, <b>สิงหาคม</b> có Ngày của Mẹ (12/8), <b>พฤศจิกายน</b> thường có Loy Krathong, <b>ธันวาคม</b> có Ngày của Cha (5/12).'});

L(9, 'cau', 'Ngày tháng năm, sinh nhật', 'วันเดือนปีและวันเกิด', 'Nói ngày tháng, đổi năm Phật lịch, chúc mừng sinh nhật', {
  intro: [
    'Thứ tự giống hệt tiếng Việt: <b>วันที่ + số + tháng + năm</b>. วันที่สิบสามเมษายน = ngày 13 tháng 4.',
    'Đừng lẫn hai câu hỏi: <b>วันนี้วันอะไร</b> hỏi <b>thứ mấy</b>, <b>วันนี้วันที่เท่าไหร่</b> hỏi <b>ngày bao nhiêu</b>.',
    'Người Thái dùng <b>Phật lịch</b>, viết tắt <b>พ.ศ.</b> Lấy năm dương lịch <b>cộng 543</b>: năm 2027 là พ.ศ. 2570. Năm dương lịch viết tắt là <b>ค.ศ.</b>',
    'Nói sinh nhật: <b>ฉันเกิดวันที่ห้ามีนาคม</b> = tôi sinh ngày 5 tháng 3.'],
  table: `<table class="stack"><thead><tr><th>Muốn nói</th><th>Cách nói</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>Thứ mấy</td><td><span lang="th">วัน</span> + tên thứ</td><td><span lang="th">วันจันทร์</span> thứ Hai</td></tr>
<tr><td>Ngày mấy</td><td><span lang="th">วันที่</span> + số</td><td><span lang="th">วันที่สิบสอง</span> ngày 12</td></tr>
<tr><td>Ngày và tháng</td><td><span lang="th">วันที่</span> + số + tháng</td><td><span lang="th">วันที่สิบสองตุลาคม</span> ngày 12 tháng 10</td></tr>
<tr><td>Đủ thứ, ngày, tháng</td><td><span lang="th">วัน…ที่</span> + số + tháng</td><td><span lang="th">วันจันทร์ที่สิบสองตุลาคม</span> thứ Hai ngày 12 tháng 10</td></tr>
<tr><td>Năm</td><td>dương lịch + 543</td><td>2000 → <span lang="th">พ.ศ.</span> 2543<br>2026 → <span lang="th">พ.ศ.</span> 2569</td></tr></tbody></table>`,
  items: `
วันที่|wan-thịi|ngày (trong tháng)|spiral-calendar
เกิด|kờơt|sinh ra|baby
วันเกิด|wan-kờơt|ngày sinh, sinh nhật|birthday-cake
เดือนนี้|đưan-níi|tháng này|
ปีนี้|pii-níi|năm nay|
ปีที่แล้ว|pii-thịi-léeo|năm ngoái|
อาทิตย์หน้า|aa-thít-nạa|tuần sau|
มะรืนนี้|má-rưưn-níi|ngày kia (ngày mốt)|
พ.ศ.|phoo-sỏo|Phật lịch|
ค.ศ.|khoo-sỏo|dương lịch|
ของขวัญ|khỏong-khwản|quà tặng|wrapped-gift
ฉลอง|chhà-lỏong|ăn mừng|clinking-glasses
ปาร์ตี้|paa-tịi|bữa tiệc|party-popper
สุขสันต์วันเกิด|sùk-sản-wan-kờơt|chúc mừng sinh nhật|`,
  sents: `
วันนี้/วันที่/เท่าไหร่/ครับ|wan-níi wan-thịi thạu-rày khráp|Hôm nay ngày bao nhiêu ạ? (nam nói)
วันเกิด/ของ/ฉัน/คือ/วันที่/ห้า/มีนาคม|wan-kờơt khỏong chhản khưư wan-thịi hạa mii-naa-khôm|Sinh nhật của tôi là ngày 5 tháng 3.
ผม/เกิด/เดือน/สิงหาคม|phổm kờơt đưan sỉng-hảa-khôm|Tôi sinh tháng Tám. (nam nói)
เขา/เกิด/ที่/เวียดนาม|khảu kờơt thịi wịat-naam|Cô ấy sinh ra ở Việt Nam.`,
  dialog: `
A|วันเกิดของคุณวันที่เท่าไหร่คะ|wan-kờơt khỏong khun wan-thịi thạu-rày khá|Sinh nhật bạn ngày mấy?
B|วันที่สิบสองตุลาคมครับ|wan-thịi sìp-sỏong tù-laa-khôm khráp|Ngày 12 tháng 10.
A|พรุ่งนี้ใช่ไหมคะ|phrụng-níi chhạy mảy khá|Ngày mai đúng không?
B|ใช่ครับ ผมจะฉลองกับเพื่อนครับ|chhạy khráp, phổm chà chhà-lỏong kàp phựan khráp|Đúng rồi. Mình sẽ ăn mừng với bạn bè.
A|สุขสันต์วันเกิดนะคะ|sùk-sản-wan-kờơt ná khá|Chúc mừng sinh nhật nhé!`,
  qs: `
พ.ศ. 2570 là năm dương lịch nào?|2027|2113|2024|2037#Lấy năm Phật lịch trừ 543.
วันนี้วันที่เท่าไหร่ hỏi điều gì?|Ngày bao nhiêu|Thứ mấy|Mấy giờ|Tháng mấy#วันอะไร mới là hỏi thứ mấy.
Ngày 1 tháng 1 nói thế nào?|วันที่หนึ่งมกราคม|มกราคมวันที่หนึ่ง|หนึ่งวันมกราคม|วันมกราคมที่หนึ่ง#วันที่ + số + tháng.
Chúc mừng sinh nhật là câu nào?|สุขสันต์วันเกิด|สวัสดีปีใหม่|ขอบคุณมาก|โชคดี#สวัสดีปีใหม่ là chúc mừng năm mới.`,
  tip: 'Hạn dùng trên hộp sữa ở Thái có khi ghi năm Phật lịch. Thấy “2570” thì đừng hoảng: đó là năm 2027, không phải để được thêm 500 năm!'});

L(9, 'tu', 'Nhà ở, phòng và tầng', 'บ้านและห้อง', 'Nói mình ở đâu, thuê phòng, hỏi trong phòng có gì', {
  intro: [
    'Hỏi chỗ ở: <b>คุณพักอยู่ที่ไหน</b>. Trả lời: <b>พักอยู่ที่ + nơi</b>. พัก là ở, nghỉ. Nói gọn thì chỉ cần อยู่.',
    'Tầng và phòng: danh từ đứng trước số, giống tiếng Việt. <b>ชั้นสาม</b> = tầng 3, <b>ห้องสองศูนย์ห้า</b> = phòng 205, đọc từng số. Đảo lại thành <b>สามชั้น</b> thì nghĩa là “ba tầng”.',
    'Có đồ gì: <b>มี + đồ + số + loại từ</b>. Máy móc như tivi, máy lạnh, điện thoại đếm bằng <b>เครื่อง</b>: มีแอร์หนึ่งเครื่อง = có một máy lạnh. Phòng đếm bằng <b>ห้อง</b>: ห้องนอนสองห้อง = hai phòng ngủ.',
    'Hỏi có những gì: thêm <b>บ้าง</b> (bạang) sau อะไร. ในห้องมี<b>อะไรบ้าง</b> = trong phòng có những gì?'],
  items: `
พัก|phák|ở, nghỉ|
ชั้น|chhán|tầng|
คอนโด|khoon-đôô|căn hộ chung cư|cityscape
ห้องเช่า|họng-chhạu|phòng trọ, phòng cho thuê|
ห้องนอน|họng-noon|phòng ngủ|person-in-bed
ห้องครัว|họng-khrua|phòng bếp|
ห้องนั่งเล่น|họng-nạng-lện|phòng khách|couch-and-lamp
ประตู|prà-tuu|cửa ra vào|door
หน้าต่าง|nạa-tàang|cửa sổ|window
เตียง|tiang|giường|bed
แอร์|ee|máy lạnh|snowflake
ทีวี|thii-wii|tivi|television
ตู้เย็น|tụu-yên|tủ lạnh|
ลิฟต์|líp|thang máy|elevator
กุญแจ|kun-chee|chìa khóa|key
เครื่อง|khrựang|cái (loại từ cho máy móc)|
สะอาด|sà-àat|sạch sẽ|soap
เงียบ|ngịap|yên tĩnh|shushing-face`,
  sents: `
คุณ/พัก/อยู่/ที่ไหน/คะ|khun phák yùu thịi-nảy khá|Bạn đang ở đâu ạ? (nữ nói)
ผม/อยู่/ชั้น/ห้า/ครับ|phổm yùu chhán hạa khráp|Tôi ở tầng 5. (nam nói)
ห้อง/นี้/มี/แอร์/ไหม/ครับ|họng níi mii ee mảy khráp|Phòng này có máy lạnh không ạ? (nam nói)
บ้าน/ของ/ฉัน/มี/ห้องนอน/สอง/ห้อง|bạan khỏong chhản mii họng-noon sỏong họng|Nhà tôi có hai phòng ngủ.`,
  dialog: `
A|ห้องเช่าอยู่ชั้นไหนครับ|họng-chhạu yùu chhán nảy khráp|Phòng cho thuê ở tầng mấy ạ?
B|อยู่ชั้นสี่ค่ะ มีลิฟต์ค่ะ|yùu chhán sìi khạ, mii líp khạ|Ở tầng 4, có thang máy ạ.
A|ในห้องมีอะไรบ้างครับ|nay họng mii à-ray bạang khráp|Trong phòng có những gì ạ?
B|มีเตียงกับตู้เย็นค่ะ แล้วก็มีแอร์หนึ่งเครื่องค่ะ|mii tiang kàp tụu-yên khạ, léeo kọo mii ee nừng khrựang khạ|Có giường với tủ lạnh ạ, rồi có thêm một máy lạnh ạ.
A|เดือนละเท่าไหร่ครับ|đưan lá thạu-rày khráp|Mỗi tháng bao nhiêu ạ?
B|เดือนละหกพันบาทค่ะ|đưan lá hồk phan bàat khạ|Mỗi tháng 6.000 baht ạ.`,
  qs: `
Đếm tivi, máy lạnh, điện thoại dùng loại từ nào?|เครื่อง|ตัว|คัน|เล่ม#Máy móc dùng เครื่อง. คัน là cho xe và ô.
“Tầng 3” là gì?|ชั้นสาม|สามชั้น|ห้องสาม|สามห้อง#ชั้นสาม là tầng 3, สามชั้น là ba tầng.
ห้องนี้เงียบมาก nghĩa là gì?|Phòng này rất yên tĩnh|Phòng này rất sạch|Phòng này rất rộng|Phòng này rất đắt#เงียบ là yên tĩnh.
เดือนละหกพันบาท nghĩa là gì?|Mỗi tháng 6.000 baht|6.000 baht cho sáu tháng|Giảm 6.000 baht|Mỗi ngày 6.000 baht#ละ là “mỗi”.`,
  tip: 'Vào nhà người Thái nhớ cởi giày ngoài cửa. Ngôi miếu nhỏ trên cột trước nhà là <b>ศาลพระภูมิ</b> (sảan-phrá-phuum), nơi thờ thần đất, đừng chạm vào nhé.'});

/* ───────── TUẦN 10 ───────── */
L(10, 'cau', 'Trên, dưới, trong, ngoài', 'บน ใต้ ใน นอก', 'Chỉ chỗ của đồ vật và tòa nhà', {
  intro: [
    'Mẫu câu: <b>đồ vật + อยู่ + vị trí + chỗ</b>. แมวอยู่ใต้โต๊ะ = mèo ở dưới bàn. Thứ tự y hệt tiếng Việt!',
    'Không nói rõ chỗ nào thì thêm <b>ข้าง</b> (phía): ข้างบน phía trên, ข้างล่าง phía dưới, ข้างใน bên trong, ข้างนอก bên ngoài. แมวอยู่ข้างนอก = mèo ở bên ngoài.',
    'Có hai cách nói “dưới”: <b>ใต้ + đồ vật</b> là ngay bên dưới vật đó (ใต้โต๊ะ dưới gầm bàn). <b>ข้างล่าง</b> là phía dưới, tầng dưới.',
    'Ở giữa hai thứ: <b>ระหว่าง A กับ B</b>. ระหว่างธนาคารกับโรงแรม = giữa ngân hàng và khách sạn.'],
  items: `
บน|bôn|trên|
ใต้|tạai|dưới, bên dưới|
ใน|nay|trong|
นอก|nọok|ngoài|
ข้างบน|khạang-bôn|phía trên, tầng trên|
ข้างล่าง|khạang-lạang|phía dưới, tầng dưới|
ข้างใน|khạang-nay|bên trong|
ข้างนอก|khạang-nọok|bên ngoài|
ข้างๆ|khạang-khạang|bên cạnh|
ระหว่าง|rá-wàang|ở giữa (hai thứ)|
ตรงข้าม|trông-khạam|đối diện|
กล่อง|klòng|cái hộp|package
ตู้|tụu|cái tủ|file-cabinet
วาง|waang|đặt, để xuống|
เห็น|hển|thấy, nhìn thấy|eyes`,
  sents: `
แมว/อยู่/ใต้/โต๊ะ|meeo yùu tạai tố|Con mèo ở dưới bàn.
กุญแจ/อยู่/บน/โต๊ะ|kun-chee yùu bôn tố|Chìa khóa ở trên bàn.
โทรศัพท์/อยู่/ใน/กระเป๋า|thôô-rá-sàp yùu nay krà-pảu|Điện thoại ở trong túi.
หมา/นอน/อยู่/ข้างนอก|mảa noon yùu khạang-nọok|Con chó nằm ở bên ngoài.
ธนาคาร/อยู่/ตรงข้าม/โรงแรม|thá-naa-khaan yùu trông-khạam rôông-reem|Ngân hàng ở đối diện khách sạn.`,
  dialog: `
A|เห็นกุญแจของผมไหมครับ|hển kun-chee khỏong phổm mảy khráp|Bạn có thấy chìa khóa của mình không?
B|อยู่บนโต๊ะหรือเปล่าคะ|yùu bôn tố rửư-plàao khá|Có ở trên bàn không?
A|ไม่มีครับ ในกระเป๋าก็ไม่มี|mạy mii khráp, nay krà-pảu kọo mạy mii|Không có. Trong túi cũng không có.
B|นี่ค่ะ อยู่ใต้เก้าอี้|nịi khạ, yùu tạai kạu-ịi|Đây nè, ở dưới ghế.
A|ขอบคุณมากครับ|khòop-khun mạak khráp|Cảm ơn bạn nhiều.`,
  qs: `
กุญแจอยู่ใต้หนังสือ. Chìa khóa ở đâu?|Dưới quyển sách|Trên quyển sách|Trong quyển sách|Cạnh quyển sách#ใต้ là “dưới”.
Bạn ở tầng 3, bạn mình ở tầng 1. Nói bạn mình ở “tầng dưới” bằng từ nào?|ข้างล่าง|ใต้|ข้างใน|ข้างนอก#ใต้ phải có đồ vật đi sau. Phía dưới, tầng dưới thì dùng ข้างล่าง.
ระหว่างธนาคารกับโรงแรม nghĩa là gì?|Giữa ngân hàng và khách sạn|Đối diện ngân hàng và khách sạn|Từ ngân hàng tới khách sạn|Trong ngân hàng và khách sạn#ระหว่าง A กับ B: ở giữa A và B.
Câu nào đúng thứ tự?|แมวอยู่ในกล่อง|แมวในกล่องอยู่|อยู่แมวในกล่อง|ในแมวอยู่กล่อง#Đồ vật + อยู่ + vị trí + chỗ.`,
  tip: 'Chữ <b>ใต้</b> còn có nghĩa là “phía nam”: <b>ภาคใต้</b> (phạak-tạai) là miền Nam Thái Lan. Tàu điện ngầm là <b>รถไฟใต้ดิน</b> (rốt-fay-tạai-đin), nghĩa đen là “xe lửa dưới đất”.'});

L(10, 'tu', 'Quần áo và cỡ', 'เสื้อผ้าและไซส์', 'Hỏi cỡ, xin thử, nói chật hay rộng', {
  intro: [
    'Áo, quần, váy đếm bằng <b>ตัว</b>. Đồ đi theo đôi như giày, tất đếm bằng <b>คู่</b>. Nguyên một bộ đếm bằng <b>ชุด</b>. Vì vậy “cái áo này” là เสื้อ<b>ตัว</b>นี้, “đôi giày này” là รองเท้า<b>คู่</b>นี้.',
    'Hỏi cỡ: <b>มีไซส์เอ็มไหม</b> = có cỡ M không? Cỡ giày dùng <b>เบอร์</b>: เบอร์สามสิบเจ็ด = cỡ 37. ไซส์ là từ mượn tiếng Anh, người Thái đọc <b>giọng cao</b> (sáy) dù chữ không có dấu.',
    'Xin thử: <b>ขอลองได้ไหม</b>. Hơi chật, hơi rộng thì thêm <b>ไปหน่อย</b> sau tính từ: คับไปหน่อย hơi chật, หลวมไปหน่อย hơi rộng.'],
  items: `
เสื้อผ้า|sựa-phạa|quần áo|
เสื้อยืด|sựa-yựưt|áo thun|t-shirt
เสื้อเชิ้ต|sựa-chhớơt|áo sơ mi|necktie
เสื้อกันหนาว|sựa-kan-nảao|áo ấm|coat
กระโปรง|krà-prôông|váy|dress
ถุงเท้า|thủng-tháao|tất, vớ|socks
รองเท้าแตะ|roong-tháao-tè|dép|thong-sandal
แว่นตา|wẹn-taa|kính mắt|glasses
ชุด|chhút|bộ (quần áo)|
คู่|khụu|đôi|
ไซส์|sáy|cỡ (quần áo)|
เบอร์|bơơ|số, cỡ (giày)|running-shoe
ห้องลอง|họng-loong|phòng thử đồ|
คับ|kháp|chật|
หลวม|lủam|rộng, lỏng|
พอดี|phoo-đii|vừa vặn|ok-hand
อื่น|ừưn|khác|`,
  sents: `
ขอ/ลอง/เสื้อ/ตัว/นี้/ได้ไหม/คะ|khỏo loong sựa tua níi đạai mảy khá|Cho tôi thử cái áo này được không ạ? (nữ nói)
คุณ/ใส่/ไซส์/อะไร/ครับ|khun sày sáy à-ray khráp|Bạn mặc cỡ gì ạ? (nam nói)
กางเกง/ตัว/นี้/คับ/ไป/หน่อย|kaang-kêêng tua níi kháp pay nòi|Cái quần này hơi chật.
มี/สี/อื่น/ไหม/คะ|mii sỉi ừưn mảy khá|Có màu khác không ạ? (nữ nói)
ฉัน/อยาก/ซื้อ/รองเท้า/หนึ่ง/คู่|chhản yàak sứư roong-tháao nừng khụu|Tôi muốn mua một đôi giày.`,
  dialog: `
A|เสื้อตัวนี้มีไซส์เอ็มไหมคะ|sựa tua níi mii sáy em mảy khá|Áo này có cỡ M không ạ?
B|มีครับ ห้องลองอยู่ข้างในครับ|mii khráp, họng-loong yùu khạang-nay khráp|Có ạ. Phòng thử đồ ở bên trong ạ.
A|หลวมไปหน่อยค่ะ มีไซส์เล็กกว่านี้ไหมคะ|lủam pay nòi khạ, mii sáy lếk kwàa níi mảy khá|Hơi rộng ạ. Có cỡ nhỏ hơn không?
B|มีครับ ตัวนี้พอดีแน่นอนครับ|mii khráp, tua níi phoo-đii nẹe-noon khráp|Có ạ. Cái này chắc chắn vừa.
A|ขอบคุณค่ะ เอาตัวนี้ค่ะ|khòop-khun khạ, au tua níi khạ|Cảm ơn bạn. Mình lấy cái này.`,
  qs: `
“Đôi giày này” nói thế nào?|รองเท้าคู่นี้|รองเท้าตัวนี้|รองเท้าใบนี้|รองเท้าคันนี้#Giày đi theo đôi nên dùng คู่.
คับไปหน่อย nghĩa là gì?|Hơi chật|Hơi rộng|Vừa vặn|Hơi dài#Tính từ + ไปหน่อย: hơi quá một chút.
Mặc vừa khít thì nói gì?|พอดี|คับ|หลวม|สั้น#พอดี là vừa vặn.
เบอร์สามสิบแปด ở tiệm giày là gì?|Cỡ 38|Giá 38 baht|Đôi thứ 38|Giảm 38%#Cỡ giày dùng เบอร์.`,
  tip: 'Vào Hoàng cung hay chùa lớn, bạn cần áo che vai và quần dài hoặc váy dài. Nhiều nơi có cho thuê hoặc mượn đồ ở cổng.'});

L(10, 'tu', 'Sở thích và lúc rảnh', 'งานอดิเรก', 'Kể mình thích làm gì, giỏi gì, bao lâu một lần', {
  intro: [
    'Nói sở thích: <b>ชอบ + động từ</b>. ฉันชอบฟังเพลง = tôi thích nghe nhạc. Hỏi: <b>เวลาว่างคุณชอบทำอะไร</b> = lúc rảnh bạn thích làm gì?',
    'Kĩ năng đã học được thì dùng <b>เป็น</b> sau động từ: ว่ายน้ำ<b>เป็น</b> = biết bơi, ว่ายน้ำ<b>ไม่เป็น</b> = không biết bơi. Khác với <b>ได้</b> (bài 38) là có thể làm, được phép làm.',
    'Bao lâu một lần: <b>ทุกวัน</b> (mỗi ngày) và <b>บ่อย</b> (thường xuyên) đứng cuối câu, <b>บางครั้ง</b> (thỉnh thoảng) hay đứng đầu câu.',
    'Từ <b>งานอดิเรก</b> đọc hơi lạ: chữ เรก ở cuối đọc <b>giọng thấp</b> (rềêk), như viết là “เหรก”, chứ không theo quy tắc phụ âm thấp.'],
  items: `
งานอดิเรก|ngaan-à-đì-rềêk|sở thích, thú vui|
เวลาว่าง|wêê-laa-wạang|lúc rảnh|
ฟังเพลง|fang-phlêêng|nghe nhạc|headphone
ร้องเพลง|róong-phlêêng|hát|microphone
ดูหนัง|đuu-nảng|xem phim|popcorn
อ่านหนังสือ|àan-nảng-sửư|đọc sách|open-book
วาดรูป|wạat-rụup|vẽ tranh|artist-palette
ทำอาหาร|tham-aa-hảan|nấu ăn|cooking
ว่ายน้ำ|wạai-náam|bơi|person-swimming
เต้น|tện|nhảy, múa|woman-dancing
เล่นฟุตบอล|lện-fút-boon|đá bóng|soccer-ball
เล่นเกม|lện-kêêm|chơi game|video-game
ออกกำลังกาย|òok-kam-lang-kaai|tập thể dục|person-lifting-weights
ปลูกต้นไม้|plùuk-tộn-máai|trồng cây|potted-plant
เก่ง|kềng|giỏi|
บ่อย|bòi|thường xuyên|
บางครั้ง|baang-khráng|thỉnh thoảng|`,
  sents: `
งานอดิเรก/ของ/คุณ/คือ/อะไร/คะ|ngaan-à-đì-rềêk khỏong khun khưư à-ray khá|Sở thích của bạn là gì ạ? (nữ nói)
เวลาว่าง/ฉัน/ชอบ/ฟังเพลง~ฉัน/ชอบ/ฟังเพลง/เวลาว่าง|wêê-laa-wạang chhản chhọop fang-phlêêng|Lúc rảnh tôi thích nghe nhạc.
ผม/ว่ายน้ำ/ไม่/เป็น|phổm wạai-náam mạy pên|Tôi không biết bơi. (nam nói)
พ่อ/ออกกำลังกาย/ทุกวัน~ทุกวัน/พ่อ/ออกกำลังกาย|phọo òok-kam-lang-kaai thúk-wan|Bố tập thể dục mỗi ngày.`,
  dialog: `
A|เวลาว่างคุณชอบทำอะไรครับ|wêê-laa-wạang khun chhọop tham à-ray khráp|Lúc rảnh bạn thích làm gì?
B|ฉันชอบทำอาหารค่ะ แล้วคุณล่ะคะ|chhản chhọop tham-aa-hảan khạ, léeo khun lạ khá|Mình thích nấu ăn. Còn bạn?
A|ผมชอบร้องเพลง แต่ร้องไม่เก่งครับ|phổm chhọop róong-phlêêng, tèe róong mạy kềng khráp|Mình thích hát nhưng hát không giỏi.
B|ฉันก็ร้องไม่เก่งค่ะ|chhản kọo róong mạy kềng khạ|Mình cũng hát không giỏi.`,
  qs: `
ทำอาหารไม่เป็น nghĩa là gì?|Không biết nấu ăn|Không thích nấu ăn|Không được phép nấu ăn|Chưa nấu xong#Động từ + ไม่เป็น: chưa học được kĩ năng đó.
Từ nào nghĩa là “thường xuyên”?|บ่อย|บางครั้ง|เดี๋ยว|ก่อน#บางครั้ง là thỉnh thoảng.
Hỏi “lúc rảnh bạn thích làm gì?” là câu nào?|เวลาว่างคุณชอบทำอะไร|คุณทำงานอะไร|ตอนนี้กี่โมง|คุณว่างเมื่อไหร่#เวลาว่าง là lúc rảnh.`,
  tip: 'Muốn làm quen thật nhanh, hỏi người Thái về <b>ตะกร้อ</b> (tà-krọo, cầu mây) hoặc <b>มวยไทย</b> (muai-thay, quyền Thái). Khen ai giỏi thì nói <b>เก่งมาก</b>!'});

L(10, 'cau', 'Nhờ giúp và xin phép', 'ขอความช่วยเหลือ', 'Nhờ người khác thật lịch sự, xin phép, từ chối nhẹ nhàng', {
  intro: [
    'Nhờ người khác làm giúp: <b>ช่วย + việc + ให้หน่อยได้ไหม</b>. ช่วยเปิดประตูให้หน่อยได้ไหม = mở cửa giúp tôi được không?',
    'Xin để chính mình làm: <b>ขอ + việc + หน่อยได้ไหม</b>. ขอใช้ห้องน้ำหน่อยได้ไหม = cho tôi dùng nhà vệ sinh được không?',
    'Mẹo phân biệt: <b>ช่วย</b> thì <b>người kia</b> làm, <b>ขอ</b> thì <b>mình</b> làm.',
    'Đồng ý: <b>ได้ครับ</b>, <b>ได้ค่ะ</b>. Từ chối nhẹ nhàng: <b>ขอโทษครับ ไม่สะดวกครับ</b> = xin lỗi, tôi không tiện.'],
  table: `<table class="stack"><thead><tr><th>Mẫu</th><th>Ai làm?</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td><span lang="th">ช่วย…ให้หน่อยได้ไหม</span></td><td>Người kia làm giúp mình</td><td><span lang="th">ช่วยปิดไฟให้หน่อยได้ไหม</span><br>Tắt đèn giúp mình được không?</td></tr>
<tr><td><span lang="th">ขอ…หน่อยได้ไหม</span></td><td>Mình làm, xin phép trước</td><td><span lang="th">ขอปิดไฟหน่อยได้ไหม</span><br>Mình tắt đèn được không?</td></tr>
<tr><td><span lang="th">ขอ</span> + đồ vật + <span lang="th">หน่อย</span></td><td>Xin một thứ</td><td><span lang="th">ขอน้ำหน่อย</span><br>Cho mình xin nước.</td></tr></tbody></table>`,
  items: `
ให้|hạy|cho; làm giúp|
เปิด|pờơt|mở, bật|
ปิด|pìt|đóng, tắt|
ถือ|thửư|cầm, xách|
หยิบ|yìp|lấy (bằng tay)|
ใช้|chháy|dùng|
ยืม|yưưm|mượn|
บอก|bòok|nói cho biết|
สอน|sỏon|dạy|teacher
ถาม|thảam|hỏi|person-raising-hand
รอ|roo|chờ, đợi|hourglass-not-done
ยืน|yưưn|đứng|person-standing
เข้า|khạu|vào|
สะดวก|sà-đùak|thuận tiện|
ปากกา|pàak-kaa|cây bút|pen
ไวไฟ|way-fay|wifi|
รหัส|rá-hàt|mật khẩu, mã số|locked-with-key
อีกครั้ง|ìik-khráng|thêm một lần nữa|repeat-button`,
  sents: `
ช่วย/เปิด/ประตู/ให้/หน่อย/ได้ไหม/ครับ|chhụai pờơt prà-tuu hạy nòi đạai mảy khráp|Mở cửa giúp tôi được không ạ? (nam nói)
ช่วย/ถ่ายรูป/ให้/หน่อย/ได้ไหม/คะ|chhụai thàai-rụup hạy nòi đạai mảy khá|Chụp ảnh giúp tôi được không ạ? (nữ nói)
ขอ/ใช้/ห้องน้ำ/หน่อย/ได้ไหม/คะ|khỏo chháy họng-náam nòi đạai mảy khá|Cho tôi dùng nhà vệ sinh được không ạ? (nữ nói)
ขอ/ถาม/หน่อย/ได้ไหม/ครับ|khỏo thảam nòi đạai mảy khráp|Cho tôi hỏi một chút được không ạ? (nam nói)
ขอ/ยืม/ปากกา/หน่อย/ค่ะ|khỏo yưưm pàak-kaa nòi khạ|Cho tôi mượn cây bút ạ. (nữ nói)`,
  dialog: `
A|ขอโทษนะคะ ช่วยถ่ายรูปให้หน่อยได้ไหมคะ|khỏo-thộôt ná khá, chhụai thàai-rụup hạy nòi đạai mảy khá|Xin lỗi, bạn chụp ảnh giúp mình được không?
B|ได้ครับ ยืนตรงนี้นะครับ|đạai khráp, yưưn trông-níi ná khráp|Được ạ. Bạn đứng chỗ này nhé.
A|ขออีกครั้งได้ไหมคะ|khỏo ìik-khráng đạai mảy khá|Cho mình thêm một lần nữa được không?
B|ได้เลยครับ|đạai lơơi khráp|Được chứ ạ.
A|ขอบคุณมากค่ะ|khòop-khun mạak khạ|Cảm ơn bạn nhiều ạ.`,
  qs: `
Bạn muốn tự mình dùng điện thoại của người ta. Câu nào đúng?|ขอใช้โทรศัพท์หน่อยได้ไหม|ช่วยใช้โทรศัพท์ให้หน่อยได้ไหม|ห้ามใช้โทรศัพท์|อย่าใช้โทรศัพท์#Mình làm thì dùng ขอ. ช่วย là nhờ người kia làm.
ช่วยปิดไฟให้หน่อยได้ไหม nghĩa là gì?|Tắt đèn giúp tôi được không?|Bật đèn giúp tôi được không?|Tôi tắt đèn được không?|Đừng tắt đèn nhé#ช่วย: người kia làm giúp. ปิด là tắt.
ขอโทษค่ะ ไม่สะดวกค่ะ dùng khi nào?|Từ chối nhẹ nhàng|Đồng ý ngay|Cảm ơn|Chào tạm biệt#ไม่สะดวก là không tiện.
Muốn hỏi mật khẩu wifi, câu nào hợp nhất?|ขอรหัสไวไฟหน่อยได้ไหม|ขอเบอร์โทรหน่อยได้ไหม|ขอเมนูหน่อย|ขอโทษครับ#รหัส là mật khẩu.`,
  tip: 'Chữ <b>หน่อย</b> (một chút) làm câu nhờ mềm hẳn đi. Bỏ หน่อย và ได้ไหม thì ช่วยเปิดประตู nghe như ra lệnh.'});

L(10, 'cau', 'Rủ nhau đi chơi', 'ไปไหนกันดี', 'Rủ bạn, hỏi ý kiến, trả lời “gì cũng được”', {
  intro: [
    'Hỏi ý kiến: đặt <b>ดี</b> sau từ để hỏi. กินอะไร<b>ดี</b> = ăn gì bây giờ nhỉ? ไปไหน<b>ดี</b> = đi đâu bây giờ nhỉ?',
    'Dễ tính thì trả lời: từ để hỏi + <b>ก็ได้</b>. อะไร<b>ก็ได้</b> = gì cũng được, ที่ไหน<b>ก็ได้</b> = đâu cũng được.',
    'Rủ rê: câu + <b>กันไหม</b> (cùng làm không?) hoặc <b>กันเถอะ</b> (làm thôi nào!). ไปดูหนังกันไหม = đi xem phim không? ไปกันเถอะ = đi thôi!',
    'Chốt lại: … <b>ดีไหม</b> = … được không? Đồng ý thì đáp <b>ดีครับ</b>, <b>ดีค่ะ</b>.'],
  table: `<table class="stack"><thead><tr><th>Từ để hỏi</th><th>Hỏi ý kiến: + <span lang="th">ดี</span></th><th>Dễ tính: + <span lang="th">ก็ได้</span></th></tr></thead><tbody>
<tr><td><span lang="th">อะไร</span> gì</td><td><span lang="th">กินอะไรดี</span> ăn gì nhỉ?</td><td><span lang="th">อะไรก็ได้</span> gì cũng được</td></tr>
<tr><td><span lang="th">ที่ไหน</span> ở đâu</td><td><span lang="th">เจอกันที่ไหนดี</span> gặp ở đâu nhỉ?</td><td><span lang="th">ที่ไหนก็ได้</span> đâu cũng được</td></tr>
<tr><td><span lang="th">กี่โมง</span> mấy giờ</td><td><span lang="th">ไปกี่โมงดี</span> mấy giờ đi nhỉ?</td><td><span lang="th">กี่โมงก็ได้</span> mấy giờ cũng được</td></tr>
<tr><td><span lang="th">เมื่อไหร่</span> khi nào</td><td><span lang="th">เริ่มเมื่อไหร่ดี</span> khi nào bắt đầu nhỉ?</td><td><span lang="th">เมื่อไหร่ก็ได้</span> lúc nào cũng được</td></tr></tbody></table>`,
  items: `
ชวน|chhuan|rủ, mời|
กันไหม|kan-mảy|… cùng không? (rủ)|
กันเถอะ|kan-thờ|… thôi nào! (rủ)|
อะไรก็ได้|à-ray-kọo-đạai|gì cũng được|
ที่ไหนก็ได้|thịi-nảy-kọo-đạai|đâu cũng được|
เมื่อไหร่ก็ได้|mựa-rày-kọo-đạai|lúc nào cũng được|
ว่าง|wạang|rảnh|
ไม่ว่าง|mạy-wạang|bận, không rảnh|
ยุ่ง|yụng|bận rộn|
นัด|nát|hẹn, cuộc hẹn|
เจอกัน|chơơ-kan|gặp nhau|handshake
พร้อม|phróom|sẵn sàng|
เห็นด้วย|hển-đụai|đồng ý (với ý kiến)|thumbs-up
ห้าง|hạang|trung tâm thương mại|department-store
คาเฟ่|khaa-fệê|quán cà phê kiểu mới|hot-beverage
สวนสาธารณะ|sủan-sảa-thaa-rá-ná|công viên|national-park`,
  sents: `
เย็น/นี้/กิน/อะไร/ดี/คะ|yên níi kin à-ray đii khá|Chiều nay ăn gì bây giờ nhỉ? (nữ nói)
ไป/ดูหนัง/กันไหม/ครับ|pay đuu-nảng kan-mảy khráp|Đi xem phim không bạn? (nam nói)
วันเสาร์/นี้/คุณ/ว่าง/ไหม/คะ|wan-sảu níi khun wạang mảy khá|Thứ Bảy này bạn rảnh không ạ? (nữ nói)
เจอกัน/ที่/ห้าง/ดี/ไหม/ครับ|chơơ-kan thịi hạang đii mảy khráp|Gặp nhau ở trung tâm thương mại được không? (nam nói)`,
  dialog: `
A|วันเสาร์นี้ว่างไหมครับ|wan-sảu níi wạang mảy khráp|Thứ Bảy này bạn rảnh không?
B|ว่างค่ะ ทำไมคะ|wạang khạ, tham-may khá|Mình rảnh. Sao vậy?
A|ไปเที่ยวกันไหมครับ|pay thịao kan-mảy khráp|Đi chơi với mình không?
B|ไปค่ะ ไปที่ไหนดีคะ|pay khạ, pay thịi-nảy đii khá|Đi chứ. Đi đâu bây giờ nhỉ?
A|ที่ไหนก็ได้ครับ|thịi-nảy-kọo-đạai khráp|Đâu cũng được.
B|ไปสวนสาธารณะกันเถอะค่ะ|pay sủan-sảa-thaa-rá-ná kan-thờ khạ|Mình đi công viên đi!
A|ดีครับ เจอกันสิบโมงนะครับ|đii khráp, chơơ-kan sìp môông ná khráp|Hay đó. Gặp nhau lúc 10 giờ nhé.`,
  qs: `
Bạn hỏi ăn gì, mình ăn gì cũng được. Trả lời sao?|อะไรก็ได้|อะไรดี|ไม่เอา|ใครก็ได้#Từ để hỏi + ก็ได้: … cũng được.
ไปไหนดี nghĩa là gì?|Đi đâu bây giờ nhỉ?|Đi đâu cũng được|Chỗ nào đẹp nhất?|Đừng đi đâu cả#Từ để hỏi + ดี: hỏi ý kiến.
ไปกันเถอะ dùng để làm gì?|Rủ đi thôi nào|Hỏi đường|Từ chối|Chào tạm biệt#กันเถอะ là lời rủ cùng làm ngay.
Bạn bận, không đi được. Nói gì?|ขอโทษค่ะ ไม่ว่างค่ะ|ว่างค่ะ|เห็นด้วยค่ะ|พร้อมค่ะ#ไม่ว่าง là không rảnh.`,
  tip: 'Bạn đã đi hết 50 bài! Giờ thử nói 5 câu về mình: tên, tuổi, nghề, chỗ ở, sở thích. Nói trôi chảy được rồi thì tìm một người Thái mà nói chuyện. <b>เก่งมาก</b>!'});

if (typeof module !== 'undefined') module.exports = {LETTERS, VOWELS, WEEKS, LESSONS};
