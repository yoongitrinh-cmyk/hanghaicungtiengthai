/* Nội dung Luyện nghe và Luyện đọc.
   Câu Thái ghi bằng các từ cách nhau dấu /, dấu _ là chỗ người Thái để khoảng trắng.
   Từ nào có trong data.js thì lấy phiên âm và nghĩa ở đó; từ khác khai ở MORE. Viết từ{nghĩa} để đổi nghĩa trong ngữ cảnh.
   Câu hỏi: câu hỏi | đáp án đúng | sai | sai | (sai) # giải thích */

/* từ ngoài giáo trình: chữ | phiên âm | nghĩa */
const MORE = rows(`
ตก|tồk|rơi, (mưa) rơi
ล่ะ|lạ|thì sao (cuối câu hỏi lại)
มี|mii|có
นี้|níi|này
นัม|nam|Nam (tên người)
พลอย|phlooi|Ploy (tên người)
มาย|maai|Mai (tên người)
รับ|ráp|nhận, dùng (món)
อ๋อ|ỏo|à, ra vậy
เบอร์|bơơ|số (phòng, điện thoại)
นะ|ná|nhé
น้อย|nóoi|ít
โอเค|ôô-khêê|được, ô kê
กัน|kan|cùng nhau, nhau
ห้าสิบ|hạa-sìp|50
หกสิบ|hồk-sìp|60
แปดสิบ|pèet-sìp|80
สี่สิบ|sìi-sìp|40
คู่|khụu|đôi
ละ|lá|mỗi
กิโล|kì-lôô|ký, cân
ทั้งหมด|tháng-mồt|tất cả
จัง|chang|quá, ghê
ว่าง|wạang|rảnh
หนัง|nảng|phim
โรงหนัง|rôông-nảng|rạp chiếu phim
โมง|môông|giờ (ban ngày)
ภาษาเวียดนาม|phaa-sảa-wịat-naam|tiếng Việt
ขึ้น|khựn|lên, bắt (xe)
ลืม|lưưm|quên
ภูเก็ต|phuu-kềt|Phuket
ตั้งแต่|tạng-tèe|từ khi, kể từ
ครั้ง|khráng|lần
เยอะๆ|yớ-yớ|thật nhiều
นิดหน่อย|nít-nòi|một chút xíu
แต่|tèe|nhưng
ระวัง|rá-wang|cẩn thận
ถึง|thửng|đến
เปิด|pờơt|mở cửa
ปิด|pìt|đóng cửa
หา|hảa|tìm, gặp
ว่า|wạa|rằng
ใต้|tạai|bên dưới
ต้นไม้|tộn-máai|cái cây
ช้าๆ|chháa-chháa|chầm chậm
ตื่น|từưn|tỉnh dậy
ชนะ|chhá-ná|thắng
เลย|lơơi|nên, vì vậy
จาก|chàak|từ (nơi nào đó)
ทางออก|thaang-òok|lối ra
ทางเข้า|thaang-khạu|lối vào
เม็ด|mết|viên (thuốc)
เช้า|chháao|buổi sáng
นั้น|nán|đó, kia
เริ่ม|rợơm|bắt đầu
แค่|khẹe|chỉ
ทาง|thaang|phía, đường
กรุณา|kà-rú-naa|vui lòng, xin
ทุกคน|thúk-khôn|mọi người
เกิน|kơơn|quá, vượt
เปลี่ยน|plìan|đổi, thay
ใจดี|chay-đii|tốt bụng
`).map(r => ({th: r[0], pa: r[1], vi: r[2]}));

/* ───────── TẬP TAI: phân biệt các âm người Việt hay nghe nhầm. Từ nào cũng phải có âm mẫu đã kiểm ─────────
   nhóm: tên | cách nhận ra | các từ;  cặp: hai từ nghe liền nhau */
const TAI = [
  {t: 'k và kh', sub: 'ไก่ hay ไข่?', pic: 'rooster', intro: [
    'Tiếng Thái có hai âm mà tai người Việt hay gộp làm một. <b>k</b> (chữ ก) giống “c” trong “ca”, không có hơi. <b>kh</b> (chữ ข ค) cũng là “c” nhưng <b>bật mạnh hơi</b>, gần giống “k” trong tiếng Anh “key”.',
    'Âm kh của Thái <b>không</b> khàn trong cổ như “khá” tiếng Việt. Thử đặt lòng bàn tay trước miệng: đọc ไก่ tay không thấy gì, đọc ไข่ tay thấy một luồng hơi.'],
    pairs: 'ไก่/ไข่ กา/ขา เก่า/เขา', groups: [['k', 'gọn, không có hơi', 'กา ไก่ กิน แก้ว เก่า กี่ กุ้ง เกาะ'], ['kh', 'có luồng hơi mạnh', 'ขา ไข่ คน ขาย เขา คิด ของ ค่า']], ask: 'Âm đầu là k hay kh?'},
  {t: 'đ, t và th', sub: 'ดี ตี ที่', pic: 'eye', intro: [
    'Ba âm này xếp theo độ mạnh của hơi. <b>đ</b> (ด) và <b>t</b> (ต) giống hệt “đ” và “t” tiếng Việt. <b>th</b> (ท ถ ธ) là “t” bật hơi, giống “th” trong “thỏ” của mình.',
    'Dễ nhầm nhất là đ với t khi nghe nhanh. Âm đ rung trong cổ ngay từ đầu, âm t thì không.'],
    pairs: 'ดำ/ทำ ตา/ดาว ต้น/ทุ่ม', groups: [['đ', 'rung ngay từ đầu', 'ดี ดาว ดู ดำ เดิน ด้วย ได้'], ['t', 'gọn, không rung, không hơi', 'ตา โต ตี ต้น เต่า ตัว เตะ'], ['th', 'có luồng hơi', 'ทำ ที่ ถ้า ทอง เท้า ไทย ถุง']], ask: 'Âm đầu là đ, t hay th?'},
  {t: 'b, p và ph', sub: 'ป้า hay ผ้า?', pic: 'duck', intro: [
    'Tiếng Việt ít có “p” đứng đầu nên người mình hay nghe ป thành “b”. <b>b</b> (บ) rung trong cổ. <b>p</b> (ป) mím môi rồi mở gọn, không rung, không hơi, như “p” trong “pin”.',
    '<b>ph</b> (ผ พ ภ) là “p” bật hơi mạnh, <b>không phải</b> “ph” trong “phở”.'],
    pairs: 'ป้า/ผ้า ปี/ผี เป็ด/เผ็ด', groups: [['b', 'rung trong cổ', 'บัว ใบ บ้าน เบื่อ บาท เบียร์'], ['p', 'mở môi gọn', 'ปู ป้า ไป ปี เป็ด ปาก ปวด'], ['ph', 'bật hơi mạnh', 'ผี ผ้า พ่อ พูด แพง เผ็ด พัด']], ask: 'Âm đầu là b, p hay ph?'},
  {t: 'ch và chh', sub: 'จ๋า hay ชา?', pic: 'teacup-without-handle', intro: [
    '<b>ch</b> (จ) giống “ch” trong “chó”, gọn và không hơi. <b>chh</b> (ช ฉ) là “ch” bật hơi, gần giống “ch” trong tiếng Anh “cheese”.'],
    pairs: 'จ๋า/ชา ใจ/ใช่ จอด/ชอบ', groups: [['ch', 'gọn, không hơi', 'จาน เจอ จะ ใจ จอด จริง เจ็ด'], ['chh', 'bật hơi, nghe xì', 'ฉัน ชื่อ ช้าง ชา ช้า ชอบ ช่วย']], ask: 'Âm đầu là ch hay chh?'},
  {t: 'Dài và ngắn', sub: 'ขาว hay เขา?', pic: 'straight-ruler', intro: [
    'Tiếng Thái phân biệt rất rõ nguyên âm <b>dài</b> và <b>ngắn</b>. Đọc sai độ dài là thành từ khác: ขาว (khảao) là “trắng”, còn เขา (khảu) là “anh ấy, cô ấy”.',
    'Mẹo: tiếng dài kéo gấp khoảng đôi tiếng ngắn. Nghe xem người nói có <b>ngân</b> ra không, hay dứt ngay.'],
    pairs: 'ขาว/เขา มาก/รัก แดด/เป็ด', groups: [['Dài', 'có ngân ra', 'ขาว ข้าว มาก บ้าน ร้าน พูด แดด ยาว'], ['Ngắn', 'dứt nhanh', 'เขา รัก วัน คิด นก เป็ด ฟัน เรา']], ask: 'Nguyên âm dài hay ngắn?'},
  {t: 'Âm cuối n, ng, m', sub: 'ฟัน hay ฟัง?', pic: 'headphone', intro: [
    'Ba âm mũi ở cuối tiếng giống hệt tiếng Việt: <b>n</b> như “lan”, <b>ng</b> như “lang”, <b>m</b> như “lam”. Bạn đã có sẵn lợi thế ở đây.',
    'Nghe nhanh thì nhìn khẩu hình: m khép môi, n chạm lưỡi lên răng, ng mở miệng.'],
    pairs: 'ฟัน/ฟัง นอน/ลอง วัน/ยัง', groups: [['n', 'lưỡi chạm răng', 'กิน ฟัน วัน เรียน นอน บ้าน'], ['ng', 'miệng mở, vang mũi', 'ลิง ฟัง ยัง เที่ยง สอง ช้าง'], ['m', 'môi khép', 'สาม นม ทำ อิ่ม ผม ส้ม']], ask: 'Âm cuối là n, ng hay m?'},
  {t: 'Âm cuối k, p, t', sub: 'นก สิบ มด', pic: 'bird', intro: [
    'Ở cuối tiếng, k, p, t của Thái <b>không bật ra</b>, chỉ chặn hơi lại, giống “các, cáp, cát” của mình.',
    'Nghe phần đuôi rất ngắn: k chặn ở cổ, p khép môi, t chạm lưỡi. Chữ viết có thể là บ ด ส ร… nhưng cuối tiếng chỉ còn ba âm này.'],
    pairs: 'นก/มด หลับ/รัก ชอบ/จอด', groups: [['k', 'chặn ở cổ', 'มาก รัก นก ปาก หก เล็ก'], ['p', 'khép môi', 'สิบ ชอบ กลับ หลับ ครับ กับ'], ['t', 'lưỡi chạm răng', 'บาท รถ มด เป็ด คิด วัด']], ask: 'Âm cuối là k, p hay t?'},
  {t: 'Thanh thấp và rơi', sub: 'ข่าว hay ข้าว?', pic: 'cooked-rice', tone: 1, intro: [
    'Hai thanh này hay bị nhầm vì cùng kết thúc ở dưới thấp. Thanh <b>thấp</b> bắt đầu đã thấp rồi nằm yên, giống dấu huyền.',
    'Thanh <b>rơi</b> bắt đầu <b>cao</b> rồi thả dài xuống, như nói “ạ…” nũng nịu. Hãy để ý <b>điểm bắt đầu</b>: cao là rơi, thấp là thấp.'],
    pairs: 'ข่าว/ข้าว ใหม่/ไม่ ป่า/ป้า เก่า/เก้า', groups: [['thấp', 'bắt đầu thấp, đi ngang', 'ข่าว ไข่ ไก่ สี่ ป่า เก่า ใหม่'], ['rơi', 'bắt đầu cao, thả xuống', 'ข้าว ห้า ไม่ แม่ ป้า เก้า ใช่']], ask: 'Thanh thấp hay thanh rơi?'},
  {t: 'Thanh cao và lên', sub: 'ม้า hay หมา?', pic: 'horse', tone: 1, intro: [
    'Cả hai cùng kết thúc ở trên cao. Thanh <b>cao</b> bắt đầu đã cao, nhích thêm một chút, giống dấu sắc.',
    'Thanh <b>lên</b> hạ xuống thấp trước rồi mới vút lên, giống dấu hỏi. Nghe có “cái võng” ở giữa là thanh lên.'],
    pairs: 'ม้า/หมา ช้า/ขา ฟ้า/หู', groups: [['cao', 'cao ngay từ đầu', 'ม้า ช้า น้ำ ซื้อ ร้อน ฟ้า ช้าง'], ['lên', 'võng xuống rồi vút lên', 'หมา ขา สาม สี หมู หนาว ถุง']], ask: 'Thanh cao hay thanh lên?'},
  {t: 'Cả năm thanh', sub: 'มา ข่าว ข้าว ม้า หมา', pic: 'musical-notes', tone: 1, intro: [
    'Giờ gộp cả năm. Hỏi mình hai câu: <b>bắt đầu ở đâu</b> (thấp, giữa, cao) và <b>đi về đâu</b> (xuống, ngang, lên).',
    'Giữa rồi đi ngang là <b>ngang</b>. Thấp nằm yên là <b>thấp</b>. Cao thả xuống là <b>rơi</b>. Cao nhích lên là <b>cao</b>. Võng rồi vút lên là <b>lên</b>.'],
    pairs: 'มา/ม้า ข่าว/ขาว ไม่/ไหม', groups: [['ngang', 'giữa, đi thẳng', 'มา ปี ไป กา ดี'], ['thấp', 'thấp, nằm yên', 'ข่าว ไข่ สี่ ป่า ใหม่'], ['rơi', 'cao, thả xuống', 'ข้าว ห้า ไม่ แม่ ใช่'], ['cao', 'cao, nhích lên', 'ม้า ช้า น้ำ ซื้อ ฟ้า'], ['lên', 'võng rồi vút lên', 'หมา ขา สาม สี หมู']], ask: 'Từ này mang thanh gì?'},
];

/* ───────── NGHE HIỂU: mỗi tuần 2 đoạn ───────── who: tên vai -> [tên hiện ra, m nam | f nữ] */
const N = (w, t, pic, sub, who, lines, qs) => ({w, t, pic, sub, who, lines: rows(lines).map(r => ({who: r[0], tk: r[1], vi: r[2]})), qs: rows(qs)});
const NGHE = [
  N(1, 'Gặp nhau buổi sáng', 'waving-hand', 'Ton gặp Ploy trước cổng trường.', {A: ['Ton', 'm'], B: ['Ploy', 'f']}, `
A|สวัสดี/ครับ|Chào bạn.
B|สวัสดี/ค่ะ/_/สบายดี/ไหม/คะ|Chào bạn. Bạn khỏe không?
A|สบายดี/ครับ/_/แล้ว{thế còn}/คุณ/ล่ะ/ครับ|Mình khỏe. Còn bạn thì sao?
B|สบายดี/ค่ะ/_/ขอบคุณ/ค่ะ|Mình khỏe, cảm ơn bạn.
A|แล้วเจอกัน/ครับ|Hẹn gặp lại nhé.
B|แล้วเจอกัน/ค่ะ|Hẹn gặp lại.`, `
Hai người đang làm gì?|Chào hỏi rồi hẹn gặp lại|Gọi món trong quán|Hỏi đường về nhà|Mua bán ở chợ#Mở đầu bằng สวัสดี, kết thúc bằng แล้วเจอกัน.
Ploy hỏi Ton điều gì?|Ton có khỏe không|Ton tên là gì|Ton đi đâu|Ton là người nước nào#สบายดีไหมคะ nghĩa là “bạn khỏe không?”.
Ton trả lời thế nào?|Mình khỏe|Mình không khỏe|Mình không biết|Mình xin lỗi#สบายดีครับ là “mình khỏe”.
Câu cuối cùng nghĩa là gì?|Hẹn gặp lại|Chúc may mắn|Xin lỗi|Không sao đâu#แล้วเจอกัน là “hẹn gặp lại”.`),
  N(1, 'Bạn tên là gì?', 'handshake', 'Hai người gặp nhau lần đầu.', {A: ['Ploy', 'f'], B: ['Nam', 'm']}, `
A|สวัสดี/ค่ะ/_/คุณ/ชื่อ/อะไร/คะ|Xin chào, bạn tên là gì?
B|ผม/ชื่อ/นัม/ครับ/_/แล้ว{thế còn}/คุณ/ล่ะ/ครับ|Mình tên Nam. Còn bạn?
A|ฉัน/ชื่อ/พลอย/ค่ะ/_/คุณ/เป็น/คน/ประเทศ/อะไร/คะ|Mình tên Ploy. Bạn là người nước nào?
B|ผม/เป็น/คน/เวียดนาม/ครับ|Mình là người Việt Nam.
A|ยินดีที่ได้รู้จัก/ค่ะ|Rất vui được làm quen.
B|ยินดีที่ได้รู้จัก/ครับ|Rất vui được làm quen.`, `
Hai người này quen nhau chưa?|Chưa, họ mới gặp lần đầu|Rồi, họ là bạn cũ|Rồi, họ là chị em|Rồi, họ là vợ chồng#Họ hỏi tên nhau và nói ยินดีที่ได้รู้จัก, “rất vui được làm quen”.
Bạn nam tên là gì?|Nam|Ton|Ploy|Mai#ผมชื่อนัม.
Bạn nam là người nước nào?|Việt Nam|Thái Lan|Nhật Bản|Trung Quốc#ผมเป็นคนเวียดนาม.
Bạn nữ hỏi mấy câu về bạn nam?|2 câu: tên và nước|1 câu: tên|3 câu: tên, nước, tuổi|Không hỏi câu nào#คุณชื่ออะไร (tên gì) và คุณเป็นคนประเทศอะไร (người nước nào).`),
  N(2, 'Tấm ảnh gia đình', 'house-with-garden', 'Ton cho Ploy xem ảnh.', {A: ['Ton', 'm'], B: ['Ploy', 'f']}, `
A|นี่/คือ/ครอบครัว/ของ/ผม/ครับ|Đây là gia đình mình.
B|ครอบครัว/ของ/คุณ/มี/กี่/คน/คะ|Nhà bạn có mấy người?
A|มี/ห้า/คน/ครับ/_/พ่อ/_/แม่/_/พี่สาว/_/น้องชาย/_/และ/ผม/ครับ|Có năm người: bố, mẹ, chị gái, em trai và mình.
B|พี่สาว/เป็น/ครู/ใช่ไหม/คะ|Chị gái là giáo viên phải không?
A|ไม่ใช่/ครับ/_/พี่สาว/เป็น/หมอ/ครับ|Không phải, chị mình là bác sĩ.
B|น้องชาย/อายุ/เท่าไหร่/คะ|Em trai bao nhiêu tuổi?
A|สิบ/ปี/ครับ|Mười tuổi.`, `
Hai người đang nói về chuyện gì?|Gia đình của Ton|Gia đình của Ploy|Trường học của Ton|Công việc của Ploy#นี่คือครอบครัวของผม: “đây là gia đình mình”.
Nhà Ton có mấy người?|5|4|6|3#มีห้าคน.
Chị gái của Ton làm nghề gì?|Bác sĩ|Giáo viên|Sinh viên|Học sinh#Ploy đoán là ครู (giáo viên) nhưng Ton nói ไม่ใช่, เป็นหมอ.
Em trai của Ton mấy tuổi?|10|5|8|9#สิบปี là mười tuổi.`),
  N(2, 'Số phòng bao nhiêu?', 'door', 'Ở quầy lễ tân, nghe kĩ các con số.', {A: ['Lễ tân', 'f'], B: ['Khách', 'm']}, `
A|คุณ/อยู่/ห้อง/เบอร์/อะไร/คะ|Anh ở phòng số mấy ạ?
B|ห้อง/สาม/เก้า/แปด/ครับ|Phòng ba chín tám.
A|สาม/เจ็ด/แปด/ใช่ไหม/คะ|Ba bảy tám phải không ạ?
B|ไม่ใช่/ครับ/_/สาม/เก้า/แปด/ครับ|Không phải, ba chín tám.
A|อ๋อ/_/ขอโทษ/ค่ะ|À, xin lỗi anh.
B|ไม่เป็นไร/ครับ|Không sao đâu.`, `
Lễ tân hỏi khách điều gì?|Số phòng|Tên|Tuổi|Số người#ห้องเบอร์อะไร là “phòng số mấy”.
Số phòng đúng là số nào?|398|378|389|498#Khách nói hai lần: สาม เก้า แปด.
Lễ tân nghe nhầm số nào?|Số ở giữa|Số đầu|Số cuối|Cả ba số#Cô ấy nói เจ็ด (7) thay vì เก้า (9).
Cuối cùng khách nói gì?|Không sao đâu|Cảm ơn|Tạm biệt|Xin lỗi#ไม่เป็นไรครับ.`),
  N(3, 'Gọi món buổi trưa', 'fork-and-knife-with-plate', 'Ton vào quán cơm.', {A: ['Quán', 'f'], B: ['Ton', 'm']}, `
A|สวัสดี/ค่ะ/_/รับ/อะไร/ดี/คะ|Xin chào, anh dùng gì ạ?
B|ขอ/ข้าวผัด/ไก่/หนึ่ง/จาน/ครับ|Cho tôi một đĩa cơm chiên gà.
A|ใส่/ไข่/ไหม/คะ|Có cho trứng không ạ?
B|ใส่/ครับ/_/ไม่/เผ็ด/นะ/ครับ|Có. Đừng cay nhé.
A|ดื่ม/อะไร/ดี/คะ|Anh uống gì ạ?
B|ชาเย็น/หนึ่ง/แก้ว/ครับ/_/หวาน/น้อย/ครับ|Một ly trà sữa Thái, ít ngọt thôi.
A|ได้/ค่ะ|Được ạ.`, `
Cuộc nói chuyện diễn ra ở đâu?|Trong quán ăn|Trong lớp học|Ở nhà ga|Ở bệnh viện#Có รับอะไรดีคะ, câu nhân viên quán hay hỏi khách.
Ton gọi món gì?|Cơm chiên gà|Mì xào Pad Thai|Gỏi đu đủ|Canh tôm chua cay#ข้าวผัดไก่: cơm chiên + gà.
Ton muốn món ăn thế nào?|Có trứng, không cay|Không trứng, không cay|Có trứng, thật cay|Không trứng, thật cay#ใส่ไข่ (cho trứng) và ไม่เผ็ด (không cay).
Ton uống gì?|Trà sữa Thái ít ngọt|Trà sữa Thái thật ngọt|Cà phê đá|Nước lọc#ชาเย็น หวานน้อย: trà sữa Thái, ít ngọt.`),
  N(3, 'Hôm nay ăn gì?', 'hot-pepper', 'Hai người bạn rủ nhau đi ăn.', {A: ['Ton', 'm'], B: ['Ploy', 'f']}, `
A|หิว/ไหม/ครับ|Bạn đói không?
B|หิว/มาก/ค่ะ|Đói lắm.
A|ไป/กิน/ก๋วยเตี๋ยว/กัน/ไหม/ครับ|Đi ăn hủ tiếu không?
B|ฉัน/อยาก/กิน/ส้มตำ/ค่ะ|Mình muốn ăn gỏi đu đủ.
A|ส้มตำ/เผ็ด/มาก/นะ/ครับ|Gỏi đu đủ cay lắm đó.
B|ไม่เป็นไร/ค่ะ/_/ฉัน/ชอบ/กิน/เผ็ด|Không sao, mình thích ăn cay.
A|โอเค/ครับ/_/ไป/กิน/ส้มตำ/กัน|Được, đi ăn gỏi đu đủ nào.`, `
Hai người định làm gì?|Đi ăn cùng nhau|Đi chợ mua đồ|Nấu ăn ở nhà|Đi học#ไปกิน…กัน là rủ “cùng đi ăn”.
Lúc đầu Ton rủ ăn món gì?|Hủ tiếu|Gỏi đu đủ|Cơm chiên|Cà ri xanh#ก๋วยเตี๋ยว.
Vì sao Ploy không ngại món cay?|Cô ấy thích ăn cay|Cô ấy quá đói|Quán làm không cay|Cô ấy chưa ăn bao giờ#ฉันชอบกินเผ็ด: “mình thích ăn cay”.
Cuối cùng họ đi ăn gì?|Gỏi đu đủ|Hủ tiếu|Cả hai món|Không đi nữa#ไปกินส้มตำกัน.`),
  N(4, 'Mua áo ở chợ', 't-shirt', 'Mai trả giá một cái áo.', {A: ['Mai', 'f'], B: ['Người bán', 'm']}, `
A|เสื้อ/ตัว/นี้/เท่าไหร่/คะ|Cái áo này bao nhiêu ạ?
B|สอง/ร้อย/ห้าสิบ/บาท/ครับ|250 baht.
A|แพง/ไป/หน่อย/ค่ะ/_/ลด/ได้ไหม/คะ|Hơi đắt ạ. Giảm được không?
B|สอง/ร้อย/บาท/ครับ|200 baht.
A|มี/สีฟ้า/ไหม/คะ|Có màu xanh da trời không ạ?
B|ไม่/มี/ครับ/_/มี/สีแดง/และ/สีขาว/ครับ|Không có. Có màu đỏ và màu trắng.
A|เอา/สีขาว/ค่ะ|Lấy cái màu trắng ạ.`, `
Mai đang làm gì?|Mua áo|Bán áo|Mua giày|Trả lại áo#เสื้อตัวนี้เท่าไหร่: “cái áo này bao nhiêu?”.
Giá sau khi giảm là bao nhiêu?|200 baht|250 baht|150 baht|100 baht#Lúc đầu สองร้อยห้าสิบ (250), sau còn สองร้อย (200).
Quán không có áo màu gì?|Xanh da trời|Đỏ|Trắng|Đen#Mai hỏi สีฟ้า, người bán nói ไม่มี.
Mai lấy áo màu gì?|Trắng|Đỏ|Xanh da trời|Vàng#เอาสีขาวค่ะ.`),
  N(4, 'Hôm nay giảm giá!', 'shopping-bags', 'Cô bán hàng rao ở chợ. Nghe giá từng món.', {A: ['Người bán', 'f']}, `
A|สวัสดี/ค่ะ/_/วันนี้/ลด/ราคา/ค่ะ|Xin chào, hôm nay giảm giá ạ.
A|กระเป๋า/ใบ/ละ/หนึ่ง/ร้อย/บาท/ค่ะ|Túi 100 baht một cái.
A|หมวก/ใบ/ละ/แปดสิบ/บาท/ค่ะ|Mũ 80 baht một cái.
A|รองเท้า/คู่/ละ/สาม/ร้อย/บาท/ค่ะ|Giày 300 baht một đôi.
A|ถูก/มาก/_/สวย/มาก/ค่ะ|Rẻ lắm, đẹp lắm ạ.`, `
Cô bán hàng nói gì về hôm nay?|Hôm nay giảm giá|Hôm nay đóng cửa|Hôm nay hết hàng|Hôm nay trời mưa#วันนี้ลดราคา.
Một cái túi giá bao nhiêu?|100 baht|80 baht|300 baht|200 baht#กระเป๋าใบละหนึ่งร้อยบาท.
Món nào giá 80 baht?|Mũ|Túi|Giày|Áo#หมวกใบละแปดสิบบาท.
Một đôi giày giá bao nhiêu?|300 baht|100 baht|80 baht|800 baht#รองเท้าคู่ละสามร้อยบาท.`),
  N(5, 'Mua trái cây', 'mango', 'Ton mua trái cây ở chợ nổi.', {A: ['Ton', 'm'], B: ['Người bán', 'f']}, `
A|มะม่วง/หวาน/ไหม/ครับ|Xoài ngọt không ạ?
B|หวาน/มาก/ค่ะ/_/กิโล/ละ/หกสิบ/บาท|Ngọt lắm. 60 baht một ký.
A|เอา/สอง/กิโล/ครับ|Lấy hai ký.
B|เอา/ทุเรียน/ด้วย/ไหม/คะ|Lấy thêm sầu riêng không ạ?
A|ไม่/เอา/ครับ/_/ผม/ไม่/ชอบ/ทุเรียน|Không ạ, tôi không thích sầu riêng.
A|แตงโม/ลูก/นี้/เท่าไหร่/ครับ|Quả dưa hấu này bao nhiêu ạ?
B|สี่สิบ/บาท/ค่ะ|40 baht ạ.
A|เอา/หนึ่ง/ลูก/ครับ/_/ทั้งหมด/เท่าไหร่/ครับ|Lấy một quả. Tất cả bao nhiêu ạ?
B|หนึ่ง/ร้อย/หกสิบ/บาท/ค่ะ|160 baht ạ.`, `
Ton mua những gì?|Xoài và dưa hấu|Xoài và sầu riêng|Dưa hấu và sầu riêng|Chỉ mua xoài#Ton lấy 2 ký xoài và 1 quả dưa hấu.
Ton mua mấy ký xoài?|2 ký|1 ký|3 ký|6 ký#เอาสองกิโล.
Vì sao Ton không mua sầu riêng?|Không thích|Quá đắt|Đã hết|Không ngọt#ผมไม่ชอบทุเรียน.
Tất cả hết bao nhiêu?|160 baht|100 baht|140 baht|120 baht#Xoài 60 × 2 = 120, dưa hấu 40, cộng lại 160: หนึ่งร้อยหกสิบ.`),
  N(5, 'Mèo của Ploy', 'cat-face', 'Hai người bạn kể về thú cưng.', {A: ['Ton', 'm'], B: ['Ploy', 'f']}, `
A|คุณ/มี/แมว/กี่/ตัว/ครับ|Bạn có mấy con mèo?
B|มี/สอง/ตัว/ค่ะ/_/ตัว/หนึ่ง/สีขาว/_/ตัว/หนึ่ง/สีดำ|Có hai con, một con trắng, một con đen.
A|แมว/ชอบ/กิน/อะไร/ครับ|Mèo thích ăn gì?
B|ชอบ/กิน/ปลา/ค่ะ/_/คุณ/มี/แมว/ไหม/คะ|Thích ăn cá. Bạn có mèo không?
A|ไม่/มี/ครับ/_/ผม/มี/หมา/หนึ่ง/ตัว/_/อ้วน/มาก/ครับ|Không có. Mình có một con chó, béo lắm.
B|น่ารัก/จัง/ค่ะ|Dễ thương quá.`, `
Hai người nói về chuyện gì?|Thú cưng ở nhà|Món ăn yêu thích|Đi sở thú|Mua quần áo#แมว (mèo) và หมา (chó).
Ploy có mấy con mèo?|2 con|1 con|3 con|4 con#มีสองตัว.
Mèo của Ploy màu gì?|Một trắng, một đen|Cả hai màu trắng|Cả hai màu đen|Một vàng, một đen#ตัวหนึ่งสีขาว ตัวหนึ่งสีดำ.
Con chó của Ton thế nào?|Béo|Gầy|Nhỏ|Già#อ้วนมาก là “béo lắm”.`),
  N(6, 'Hẹn đi xem phim', 'admission-tickets', 'Nghe kĩ ngày, giờ và chỗ hẹn.', {A: ['Ploy', 'f'], B: ['Ton', 'm']}, `
A|วันเสาร์/คุณ/ว่าง/ไหม/คะ|Thứ Bảy bạn rảnh không?
B|วันเสาร์/ผม/ทำงาน/ครับ/_/วันอาทิตย์/ว่าง/ครับ|Thứ Bảy mình đi làm. Chủ nhật thì rảnh.
A|ไป/ดู/หนัง/กัน/ไหม/คะ|Đi xem phim không?
B|ไป/ครับ/_/กี่โมง/ดี/ครับ|Đi chứ. Mấy giờ được?
A|บ่าย/สอง/โมง/ค่ะ|Hai giờ chiều.
B|เจอ/กัน/ที่ไหน/ครับ|Gặp nhau ở đâu?
A|หน้า{phía trước}/โรงหนัง/ค่ะ|Trước rạp chiếu phim.`, `
Hai người hẹn nhau làm gì?|Xem phim|Ăn trưa|Đi chợ|Học bài#ไปดูหนังกันไหม: “đi xem phim không?”.
Họ hẹn vào ngày nào?|Chủ nhật|Thứ Bảy|Thứ Sáu|Thứ Hai#Thứ Bảy Ton đi làm, วันอาทิตย์ (Chủ nhật) mới rảnh.
Mấy giờ họ gặp nhau?|2 giờ chiều|2 giờ sáng|1 giờ chiều|3 giờ chiều#บ่ายสองโมง.
Họ gặp nhau ở đâu?|Trước rạp chiếu phim|Trong quán cà phê|Ở nhà Ploy|Trước trường học#หน้าโรงหนัง.`),
  N(6, 'Một ngày của Ton', 'alarm-clock', 'Ton kể mình làm gì lúc mấy giờ.', {A: ['Ton', 'm']}, `
A|ทุกวัน/ผม/ตื่นนอน/หก/โมงเช้า/ครับ|Mỗi ngày mình thức dậy lúc 6 giờ sáng.
A|ผม/อาบน้ำ/แล้ว/กิน/ข้าว|Mình tắm rồi ăn sáng.
A|แปด/โมงเช้า/ผม/ไป/ทำงาน|8 giờ sáng mình đi làm.
A|ตอนเย็น/ผม/เรียน/ภาษาเวียดนาม|Buổi chiều tối mình học tiếng Việt.
A|สี่/ทุ่ม/ผม/นอน/ครับ|10 giờ tối mình đi ngủ.`, `
Ton đang kể về điều gì?|Việc làm mỗi ngày|Chuyến đi hôm qua|Kế hoạch năm sau|Bộ phim mới xem#Mở đầu bằng ทุกวัน, “mỗi ngày”.
Ton dậy lúc mấy giờ?|6 giờ sáng|8 giờ sáng|7 giờ sáng|5 giờ sáng#ตื่นนอนหกโมงเช้า.
Buổi chiều tối Ton học gì?|Tiếng Việt|Tiếng Thái|Tiếng Anh|Lái xe#เรียนภาษาเวียดนาม.
Ton ngủ lúc mấy giờ?|10 giờ tối|4 giờ sáng|9 giờ tối|11 giờ tối#สี่ทุ่ม: giờ ทุ่ม đếm từ 7 giờ tối (หนึ่งทุ่ม), nên สี่ทุ่ม là 10 giờ tối.`),
  N(7, 'Bệnh viện ở đâu?', 'hospital', 'Mai hỏi đường một người đi bộ.', {A: ['Mai', 'f'], B: ['Người đi đường', 'm']}, `
A|ขอโทษ/ค่ะ/_/โรงพยาบาล/อยู่/ที่ไหน/คะ|Xin lỗi, bệnh viện ở đâu ạ?
B|ตรงไป/แล้ว/เลี้ยว/ขวา/ครับ|Đi thẳng rồi rẽ phải.
A|ไกล/ไหม/คะ|Có xa không ạ?
B|ไกล/ครับ/_/นั่ง/แท็กซี่/ดี/กว่า/ครับ|Xa đó. Đi taxi thì hơn.
A|ขึ้น/แท็กซี่/ที่ไหน/คะ|Bắt taxi ở đâu ạ?
B|หน้า{phía trước}/โรงแรม/ครับ|Trước khách sạn.
A|ขอบคุณ/มาก/ค่ะ|Cảm ơn nhiều ạ.`, `
Mai muốn đi đâu?|Bệnh viện|Khách sạn|Nhà ga|Sân bay#โรงพยาบาลอยู่ที่ไหน.
Đường đi thế nào?|Đi thẳng rồi rẽ phải|Đi thẳng rồi rẽ trái|Rẽ phải rồi rẽ trái|Quay lại phía sau#ตรงไปแล้วเลี้ยวขวา.
Người đi đường khuyên Mai đi bằng gì?|Taxi|Đi bộ|Tàu điện|Xe máy#นั่งแท็กซี่ดีกว่า: “đi taxi thì hơn”.
Bắt xe ở đâu?|Trước khách sạn|Trước bệnh viện|Sau khách sạn|Trong nhà ga#หน้าโรงแรม.`),
  N(7, 'Dự báo thời tiết', 'sun-behind-rain-cloud', 'Bản tin trên radio, nói hơi nhanh hơn chút.', {A: ['Phát thanh viên', 'f']}, `
A|สวัสดี/ค่ะ/_/วันนี้/อากาศ/ที่/กรุงเทพ/ร้อน/มาก|Xin chào, hôm nay thời tiết ở Bangkok rất nóng.
A|ตอนเย็น/ฝน/จะ/ตก{rơi}|Chiều tối sẽ có mưa.
A|อย่า/ลืม/ร่ม/นะ/คะ|Đừng quên mang ô nhé.
A|ที่/เชียงใหม่/อากาศ/เย็น/_/ไม่/มี/ฝน|Ở Chiang Mai trời mát, không mưa.
A|พรุ่งนี้/ที่/ภูเก็ต/จะ/มี/พายุ/ค่ะ|Ngày mai ở Phuket sẽ có bão.`, `
Đây là bản tin về gì?|Thời tiết|Giao thông|Bóng đá|Giá vàng#อากาศ là “thời tiết”.
Bangkok hôm nay thế nào?|Nóng, chiều tối có mưa|Lạnh, cả ngày mưa|Mát, không mưa|Có bão#ร้อนมาก và ตอนเย็นฝนจะตก.
Cô ấy nhắc mang theo gì?|Cái ô|Cái mũ|Áo ấm|Nước uống#อย่าลืมร่ม: “đừng quên ô”.
Ngày mai nơi nào có bão?|Phuket|Chiang Mai|Bangkok|Ayutthaya#พรุ่งนี้ที่ภูเก็ตจะมีพายุ.`),
  N(8, 'Đi khám bệnh', 'health-worker', 'Nam kể bệnh với bác sĩ.', {A: ['Bác sĩ', 'f'], B: ['Nam', 'm']}, `
A|เป็น/อะไร/มา/คะ|Anh bị sao vậy ạ?
B|ผม/ปวด/หัว/_/และ/ปวด/ท้อง/ครับ|Tôi đau đầu và đau bụng.
A|ปวด/ตั้งแต่/เมื่อไหร่/คะ|Đau từ khi nào ạ?
B|ตั้งแต่/เมื่อวาน/ครับ|Từ hôm qua.
A|กิน/ยา/นี้/หลัง/อาหาร/นะ/คะ|Uống thuốc này sau bữa ăn nhé.
B|วัน/ละ/กี่/ครั้ง/ครับ|Mỗi ngày mấy lần ạ?
A|วัน/ละ/สาม/ครั้ง/ค่ะ/_/แล้ว/ต้อง/นอน/เยอะๆ/นะ/คะ|Mỗi ngày ba lần. Rồi phải ngủ thật nhiều nhé.`, `
Nam bị đau ở đâu?|Đầu và bụng|Đầu và chân|Bụng và lưng|Chỉ đau đầu#ปวดหัว và ปวดท้อง.
Nam đau từ khi nào?|Từ hôm qua|Từ sáng nay|Từ tuần trước|Từ hôm nay#ตั้งแต่เมื่อวาน.
Uống thuốc lúc nào?|Sau bữa ăn|Trước bữa ăn|Trước khi ngủ|Lúc thức dậy#หลังอาหาร: “sau bữa ăn”.
Mỗi ngày uống mấy lần?|3 lần|2 lần|1 lần|4 lần#วันละสามครั้ง.`),
  N(8, 'Sang năm đi Thái', 'airplane-departure', 'Ton hỏi Mai về chuyến đi.', {A: ['Ton', 'm'], B: ['Mai', 'f']}, `
A|ปีหน้า/คุณ/จะ/ไป/เที่ยว/ที่ไหน/ครับ|Sang năm bạn sẽ đi chơi ở đâu?
B|ฉัน/จะ/ไป/เมืองไทย/ค่ะ/_/ตื่นเต้น/มาก|Mình sẽ đi Thái Lan. Háo hức lắm.
A|ไป/กับ/ใคร/ครับ|Đi với ai?
B|ไป/กับ/ครอบครัว/ค่ะ/_/เรา/อยาก/ไป/เชียงใหม่|Đi với gia đình. Bọn mình muốn đi Chiang Mai.
A|ทำไม/อยาก/ไป/เชียงใหม่/ครับ|Sao lại muốn đi Chiang Mai?
B|เพราะ/อยาก/ดู/ลอยกระทง/ค่ะ|Vì muốn xem lễ thả hoa đăng.
A|คุณ/พูด/ภาษาไทย/ได้ไหม/ครับ|Bạn nói được tiếng Thái không?
B|พูด/ได้/นิดหน่อย/ค่ะ|Nói được chút xíu.`, `
Khi nào Mai đi Thái?|Sang năm|Tháng sau|Tuần sau|Ngày mai#ปีหน้า là “năm sau”.
Mai đi với ai?|Gia đình|Bạn bè|Một mình|Người yêu#ไปกับครอบครัว.
Vì sao Mai muốn đi Chiang Mai?|Xem lễ thả hoa đăng|Tắm biển|Ăn sầu riêng|Mua quần áo#เพราะอยากดูลอยกระทง.
Mai nói tiếng Thái thế nào?|Nói được chút xíu|Nói rất giỏi|Không nói được|Chỉ biết đọc#พูดได้นิดหน่อย.`),
  N(9, 'Đăng ký lớp tiếng Thái', 'memo', 'Nam đến trung tâm đăng ký học. Nghe kĩ các con số.', {A: ['Nhân viên', 'f'], B: ['Nam', 'm']}, `
A|คุณ/ชื่อ/อะไร/คะ|Anh tên gì ạ?
B|ผม/ชื่อ/นัม/ครับ/_/เป็น/คน/เวียดนาม|Tôi tên Nam, người Việt Nam.
A|อายุ/เท่าไหร่/คะ|Anh bao nhiêu tuổi ạ?
B|ยี่สิบ/ห้า/ปี/ครับ|25 tuổi ạ.
A|ทำงาน/อะไร/คะ|Anh làm nghề gì ạ?
B|เป็น/วิศวกร/ครับ|Tôi là kỹ sư ạ.
A|ขอ/เบอร์โทร/ด้วย{luôn, nữa}/ค่ะ|Cho em xin số điện thoại luôn ạ.
B|ศูนย์/แปด/เก้า/_/สอง/สี่/หก/_/หนึ่ง/สาม/ห้า/เจ็ด/ครับ|089 246 1357 ạ.
A|เริ่ม/เรียน/วันที่/หนึ่ง/มิถุนายน/นะ/คะ|Ngày 1 tháng 6 bắt đầu học nhé anh.`, `
Nam bao nhiêu tuổi?|25|15|35|20#ยี่สิบห้า là 25.
Nam làm nghề gì?|Kỹ sư|Bác sĩ|Giáo viên|Tài xế#เป็นวิศวกรครับ.
Ba số đầu của số điện thoại là gì?|089|081|098|086#ศูนย์ แปด เก้า.
Ngày nào bắt đầu học?|Ngày 1 tháng 6|Ngày 1 tháng 5|Ngày 6 tháng 1|Ngày 2 tháng 6#วันที่หนึ่งมิถุนายน.`),
  N(9, 'Sinh nhật của Ploy', 'birthday-cake', 'Ton và Mai bàn chuyện quà sinh nhật.', {A: ['Ton', 'm'], B: ['Mai', 'f']}, `
A|เดือนนี้/มี/วันเกิด/ของ/พลอย/ใช่ไหม/ครับ|Tháng này có sinh nhật Ploy đúng không?
B|ใช่/ค่ะ/_/วันที่/สิบ/แปด|Đúng rồi, ngày 18.
A|วัน/อะไร/ครับ|Thứ mấy vậy?
B|วันเสาร์/ค่ะ/_/เรา/จะ/ฉลอง/ที่/บ้าน/พลอย|Thứ Bảy. Bọn mình sẽ ăn mừng ở nhà Ploy.
A|พลอย/อายุ/เท่าไหร่/ครับ|Ploy bao nhiêu tuổi?
B|ยี่สิบ/สาม/ปี/ค่ะ|23 tuổi.
A|ผม/ยัง/ไม่/มี/ของขวัญ/ครับ|Mình chưa có quà.
B|พลอย/ชอบ/อ่านหนังสือ/ค่ะ|Ploy thích đọc sách.
A|ผม/จะ/ซื้อ/หนังสือ/ครับ|Vậy mình sẽ mua sách.`, `
Sinh nhật Ploy là ngày mấy?|Ngày 18|Ngày 8|Ngày 28|Ngày 13#วันที่สิบแปด.
Hôm đó là thứ mấy?|Thứ Bảy|Thứ Sáu|Chủ nhật|Thứ Năm#วันเสาร์ค่ะ.
Ploy bao nhiêu tuổi?|23|13|22|33#ยี่สิบสามปี.
Ton sẽ mua quà gì?|Sách|Bánh kem|Hoa|Áo#Vì Ploy thích đọc sách.`),
  N(10, 'Mua đôi giày mới', 'running-shoe', 'Mai thử giày ở trung tâm thương mại.', {A: ['Mai', 'f'], B: ['Người bán', 'm']}, `
A|ขอ/ดู/รองเท้า/คู่/นั้น/หน่อย/ได้ไหม/คะ|Cho mình xem đôi giày kia được không ạ?
B|ได้/ครับ/_/ใส่/เบอร์/อะไร/ครับ|Được ạ. Bạn đi cỡ mấy?
A|เบอร์/สามสิบ/เจ็ด/ค่ะ|Cỡ 37 ạ.
B|นี่/ครับ/_/ลอง/ได้/เลย{luôn, ngay}/ครับ|Đây ạ. Bạn thử đi.
A|คับ/ไป/หน่อย/ค่ะ/_/มี/เบอร์/สามสิบ/แปด/ไหม/คะ|Hơi chật ạ. Có cỡ 38 không?
B|มี/ครับ/_/แต่/มี/แค่/สีดำ|Có ạ, nhưng chỉ có màu đen.
A|พอดี/ค่ะ/_/เท่าไหร่/คะ|Vừa rồi ạ. Bao nhiêu tiền?
B|สี่/ร้อย/ห้าสิบ/บาท/ครับ|450 baht ạ.
A|เอา/คู่/นี้/ค่ะ|Mình lấy đôi này.`, `
Lúc đầu Mai hỏi cỡ mấy?|37|38|27|47#เบอร์สามสิบเจ็ด.
Đôi đầu tiên thế nào?|Hơi chật|Hơi rộng|Vừa vặn|Quá đắt#คับไปหน่อย.
Đôi Mai mua màu gì?|Đen|Trắng|Đỏ|Nâu#มีแค่สีดำ: chỉ có màu đen.
Đôi giày giá bao nhiêu?|450 baht|540 baht|415 baht|350 baht#สี่ร้อยห้าสิบบาท.`),
  N(10, 'Cuối tuần đi đâu?', 'national-park', 'Ton rủ Ploy đi chơi Chủ nhật.', {A: ['Ton', 'm'], B: ['Ploy', 'f']}, `
A|วันอาทิตย์/นี้/ว่าง/ไหม/ครับ|Chủ nhật này bạn rảnh không?
B|ตอนเช้า/ไม่ว่าง/ค่ะ/_/ตอนเย็น/ว่าง|Buổi sáng mình bận, chiều tối thì rảnh.
A|ไป/ว่ายน้ำ/กันไหม/ครับ|Đi bơi không?
B|ฉัน/ว่ายน้ำ/ไม่/เป็น{biết làm}/ค่ะ|Mình không biết bơi.
A|ไป/ดูหนัง/ดี/ไหม/ครับ|Đi xem phim được không?
B|ดี/ค่ะ/_/เจอกัน/ที่ไหน/ดี/คะ|Hay đó. Gặp nhau ở đâu nhỉ?
A|หน้า{trước}/ห้าง/_/ห้า/โมง/เย็น/ครับ|Trước trung tâm thương mại, 5 giờ chiều.
B|โอเค/ค่ะ/_/แล้วเจอกัน/ค่ะ|OK, hẹn gặp bạn.`, `
Chủ nhật Ploy rảnh lúc nào?|Chiều tối|Buổi sáng|Buổi trưa|Cả ngày#ตอนเช้าไม่ว่าง ตอนเย็นว่าง.
Vì sao Ploy không đi bơi?|Không biết bơi|Trời mưa|Bị ốm|Sợ lạnh#ฉันว่ายน้ำไม่เป็น.
Cuối cùng hai người làm gì?|Đi xem phim|Đi bơi|Đi ăn tối|Đi công viên#ไปดูหนังดีไหม. ดีค่ะ.
Hẹn gặp ở đâu, lúc nào?|Trước trung tâm thương mại, 5 giờ chiều|Trong rạp phim, 5 giờ chiều|Trước trung tâm thương mại, 3 giờ chiều|Trước nhà Ploy, 5 giờ sáng#หน้าห้าง ห้าโมงเย็น.`),
].map((x, i) => ({...x, id: i + 1}));

/* ───────── ĐÁNH VẦN: 10 bài ghép chữ thành tiếng ─────────
   từ: chữ | phụ âm đầu | nguyên âm (khóa ở VF) | âm cuối | dấu thanh */
/* nguyên âm: khóa -> [cách viết, phiên âm, dài hay không, ghi chú] */
const VF = {'า': ['◌า', 'aa', 1], 'ี': ['◌ี', 'ii', 1], 'ือ': ['◌ือ', 'ưư', 1], 'ู': ['◌ู', 'uu', 1], 'เ': ['เ◌', 'êê', 1], 'แ': ['แ◌', 'ee', 1], 'โ': ['โ◌', 'ôô', 1], 'อ': ['◌อ', 'oo', 1], 'เอ': ['เ◌อ', 'ơơ', 1], 'เิ': ['เ◌ิ◌', 'ơơ', 1, 'เ◌อ có âm cuối thì viết thành เ◌ิ◌'],
  'ะ': ['◌ะ', 'a', 0], 'ั': ['◌ั◌', 'a', 0, '◌ะ có âm cuối thì viết thành ◌ั◌'], 'ิ': ['◌ิ', 'i', 0], 'ุ': ['◌ุ', 'u', 0], 'เะ': ['เ◌ะ', 'ê', 0], 'เ็': ['เ◌็◌', 'ê', 0, 'เ◌ะ có âm cuối thì viết thành เ◌็◌'], 'แะ': ['แ◌ะ', 'e', 0], 'โะ': ['โ◌ะ', 'ô', 0], '': ['không viết ra', 'ô', 0, 'hai phụ âm đứng cạnh nhau, ở giữa có “ô” ngắn ẩn'], 'เาะ': ['เ◌าะ', 'o', 0], 'เอะ': ['เ◌อะ', 'ơ', 0],
  'เีย': ['เ◌ีย', 'ia', 1], 'เือ': ['เ◌ือ', 'ưa', 1], 'ัว': ['◌ัว', 'ua', 1], 'ไ': ['ไ◌', 'ay', 0], 'ใ': ['ใ◌', 'ay', 0], 'เา': ['เ◌า', 'au', 0], 'ำ': ['◌ำ', 'am', 0]};
const V = (t, sub, intro, ws, o) => ({t, sub, intro, ws: rows(ws).map(r => ({th: r[0], on: r[1], v: r[2], fi: r[3] || '', mk: r[4] || ''})), ...o});
const VAN = [
  V('Ghép chữ đầu tiên', 'ก + า = กา', ['Chữ Thái ghép giống tiếng Việt: <b>phụ âm + nguyên âm</b>. Chữ ก đọc là “k”, thêm ◌า đọc là “aa”, thành กา “kaa”.', 'Bài này chỉ dùng phụ âm <b>lớp trung</b> (ก จ ด ต บ ป อ) với nguyên âm <b>dài</b>. Kết quả luôn là <b>thanh ngang</b>, khỏi nghĩ về thanh.'], `
กา|ก|า
ตา|ต|า
ปา|ป|า
ดี|ด|ี
ปี|ป|ี
ปู|ป|ู
อา|อ|า`),
  V('Nguyên âm đi lung tung', 'เ แ โ ไ ใ đứng trước', ['Điều lạ nhất của chữ Thái: có nguyên âm viết <b>trước</b> phụ âm nhưng vẫn đọc <b>sau</b>. Năm chữ <b>เ แ โ ไ ใ</b> luôn đứng đầu tiếng: โต viết ôô rồi t, nhưng đọc “tôô”.', 'Có nguyên âm ôm hai bên: เ◌า (au), เ◌อ (ơơ). Mẹo: thấy เ แ โ ไ ใ thì <b>nhảy qua</b> nó, đọc phụ âm trước rồi quay lại.'], `
โต|ต|โ
ไป|ป|ไ
ใจ|จ|ใ
เตา|ต|เา
เอา|อ|เา
ดำ|ด|ำ
เจอ|จ|เอ
ตัว|ต|ัว
บัว|บ|ัว`),
  V('Phụ âm lớp thấp', 'มา งู ชา', ['24 phụ âm <b>lớp thấp</b> (ค ง ช น ม ย ร ล ว…) khi ghép với nguyên âm dài hoặc ay, au, am cũng ra <b>thanh ngang</b>, y như lớp trung. Ba vần ay, au, am tuy ngắn nhưng vẫn tính là <b>tiếng sống</b>.', 'Vậy tới giờ bạn chỉ cần nhận mặt chữ và ghép. Thanh sẽ tự đúng.'], `
มา|ม|า
งู|ง|ู
ยา|ย|า
ชา|ช|า
ไฟ|ฟ|ไ
มือ|ม|ือ
คือ|ค|ือ
เธอ|ธ|เอ
เรา|ร|เา
เมีย|ม|เีย
เรือ|ร|เือ
พอ|พ|อ`),
  V('Phụ âm lớp cao', 'ขา đọc vút lên', ['11 phụ âm <b>lớp cao</b> (ข ฉ ฐ ถ ผ ฝ ศ ษ ส ห ฃ) là nhóm đặc biệt: không có dấu gì mà vẫn đọc <b>thanh lên</b>. (Luật này cho tiếng kết thúc bằng nguyên âm dài, ay, au, am hoặc âm mềm. Tiếng kết thúc tắc thì khác, bài 6 sẽ học.)', 'So sánh: คา (lớp thấp) đọc “khaa”, còn ขา (lớp cao) đọc “khảa”. Cùng âm “kh” mà khác lớp là khác thanh. Đó là lí do tiếng Thái có nhiều chữ cùng một âm.'], `
ขา|ข|า
ผี|ผ|ี
หู|ห|ู
สี|ส|ี
หัว|ห|ัว
เสือ|ส|เือ
เขา|ข|เา
ขอ|ข|อ
เสีย|ส|เีย`),
  V('Âm cuối mềm', 'น ง ม ย ว', ['Thêm phụ âm vào cuối là có vần. Nhóm <b>mềm</b> gồm n, ng, m, i, o, kéo dài được. Tiếng kết thúc mềm gọi là <b>tiếng sống</b>, thanh vẫn như các bài trước: lớp trung và thấp là ngang, lớp cao là lên.', '<b>Nguyên âm ẩn:</b> hai phụ âm đứng cạnh nhau mà không thấy nguyên âm thì đọc thêm “ô” ngắn ở giữa: คน là kh + (ô) + n = “khôn”.', '◌ะ (a ngắn) gặp âm cuối thì đổi áo thành ◌ั: ฟัน là f + a + n = “fan”.'], `
จาน|จ|า|น
ดาว|ด|า|ว
นอน|น|อ|น
ลิง|ล|ิ|ง
ฟัน|ฟ|ั|น
คน|ค||น
ฝน|ฝ||น
ผม|ผ||ม
สาม|ส|า|ม
สอง|ส|อ|ง
ถุง|ถ|ุ|ง
กิน|ก|ิ|น
เดิน|ด|เิ|น
เรียน|ร|เีย|น
แพง|พ|แ|ง
ขาย|ข|า|ย`),
  V('Âm cuối tắc', 'ก บ ด: tiếng chết', ['Nhóm <b>tắc</b> chỉ còn ba âm k, p, t, chặn hơi lại. Tiếng kết thúc tắc gọi là <b>tiếng chết</b> và thanh đổi khác:', '• Lớp <b>trung</b> hoặc <b>cao</b> → thanh <b>thấp</b>: ปาก “pàak”, หก “hồk”.<br>• Lớp <b>thấp</b>, nguyên âm <b>dài</b> → thanh <b>rơi</b>: มาก “mạak”.<br>• Lớp <b>thấp</b>, nguyên âm <b>ngắn</b> → thanh <b>cao</b>: รัก “rák”.'], `
ปาก|ป|า|ก
บาท|บ|า|ท
จอด|จ|อ|ด
สิบ|ส|ิ|บ
หก|ห||ก
เป็ด|ป|เ็|ด
มาก|ม|า|ก
ชอบ|ช|อ|บ
พูด|พ|ู|ด
ลูก|ล|ู|ก
รัก|ร|ั|ก
นก|น||ก
รถ|ร||ถ
คิด|ค|ิ|ด
เล็ก|ล|เ็|ก`),
  V('Nguyên âm ngắn đứng cuối', 'จะ และ: cũng là tiếng chết', ['Tiếng chỉ có nguyên âm <b>ngắn</b> mà không có âm cuối cũng dứt nhanh, nên cũng tính là <b>tiếng chết</b>. Dùng lại đúng luật bài 6.', '• Lớp trung, cao → thanh <b>thấp</b>: จะ “chà”.<br>• Lớp thấp → thanh <b>cao</b>: และ “lé”.', 'Chữ <b>ะ</b> ở cuối là dấu hiệu dễ nhận nhất: thấy ะ là ngắn, là chết, và là <b>hết tiếng</b>.'], `
จะ|จ|ะ
ดุ|ด|ุ
เตะ|ต|เะ
แกะ|ก|แะ
เกาะ|ก|เาะ
และ|ล|แะ
เยอะ|ย|เอะ`),
  V('Bốn dấu thanh', '◌่ ◌้ ◌๊ ◌๋', ['Có dấu thanh thì <b>bỏ qua luật sống chết</b>, chỉ nhìn dấu và lớp phụ âm.', '• <b>◌่</b>: lớp trung, cao → <b>thấp</b>; lớp thấp → <b>rơi</b>.<br>• <b>◌้</b>: lớp trung, cao → <b>rơi</b>; lớp thấp → <b>cao</b>.<br>• <b>◌๊</b> → <b>cao</b>, <b>◌๋</b> → <b>lên</b>, chỉ đi với lớp trung.', 'Mẹo: với cùng một dấu, lớp thấp luôn nhảy sang thanh kế tiếp theo thứ tự thấp, rơi, cao.'], `
ป่า|ป|า||่
ป้า|ป|า||้
เก่า|ก|เา||่
บ้าน|บ|า|น|้
โต๊ะ|ต|โะ||๊
จ๋า|จ|า||๋
ข่าว|ข|า|ว|่
ข้าว|ข|า|ว|้
ห้า|ห|า||้
ถ้า|ถ|า||้
แม่|ม|แ||่
พ่อ|พ|อ||่
ไม่|ม|ไ||่
ม้า|ม|า||้
ช้า|ช|า||้
ร้อน|ร|อ|น|้`),
  V('Hai phụ âm dính nhau', 'ปลา หมา อยู่', ['<b>Phụ âm kép thật:</b> ก ข ค ต ป ผ พ đi với ร ล ว thì đọc liền: ปลา “plaa”, ครู “khruu”. Lớp tính theo <b>chữ đứng trước</b>.', '<b>ห dẫn:</b> ห đứng trước ง น ม ย ร ล ว thì ห <b>câm</b>, chỉ cho mượn lớp cao. มา đọc “maa”, thêm ห thành หมา đọc “mảa”.', '<b>อ dẫn:</b> chỉ có 4 từ: อย่า อยู่ อย่าง อยาก. Chữ อ câm, tính theo lớp trung.'], `
ปลา|ปล|า
ครู|คร|ู
ไกล|กล|ไ
ใกล้|กล|ใ||้
กลับ|กล|ั|บ
ขวา|ขว|า
กว่า|กว|า||่
หมา|หม|า
หมู|หม|ู
หนู|หน|ู
ใหม่|หม|ใ||่
หน้า|หน|า||้
หลับ|หล|ั|บ
อยู่|อย|ู||่
อยาก|อย|า|ก`),
  V('Tách từ trong câu', 'Câu Thái không có dấu cách', ['Câu tiếng Thái viết <b>liền một mạch</b>, chỉ cách ra ở chỗ nghỉ hơi. Muốn đọc phải tự tìm ranh giới. Có vài dấu hiệu rất chắc:', '• <b>เ แ โ ไ ใ</b> luôn <b>mở đầu</b> một tiếng: thấy nó là tiếng mới bắt đầu.<br>• <b>ะ</b> và <b>ำ</b> luôn <b>kết thúc</b> tiếng.<br>• <b>Dấu thanh</b> và nguyên âm trên, dưới nằm ở phụ âm <b>đầu</b> tiếng.', 'Sau cùng là <b>vốn từ</b>: càng quen nhiều từ, mắt càng tự nhảy theo từng từ, y như bạn đọc tiếng Việt.'], '', {cut: rows(`
หมา/กิน/ข้าว|Con chó ăn cơm.
ฉัน/รัก/แม่|Mình yêu mẹ.
เขา/เป็น/หมอ|Anh ấy là bác sĩ.
เรา/ไป/ทะเล|Chúng mình đi biển.
พ่อ/ดื่ม/กาแฟ|Bố uống cà phê.
แม่/ซื้อ/มะม่วง|Mẹ mua xoài.
ผม/ชอบ/กิน/ปลา|Tôi thích ăn cá.
ฉัน/ไป/ตลาด|Mình đi chợ.
แมว/นอน/ใต้/โต๊ะ|Con mèo ngủ dưới bàn.
ครู/มี/หนังสือ/เยอะ|Thầy giáo có nhiều sách.
ฉัน/ดู/หนัง/กับ/เพื่อน|Mình xem phim với bạn.
ผม/อยาก/ไป/เชียงใหม่|Tôi muốn đi Chiang Mai.`).map(r => ({tk: r[0].split('/'), vi: r[1]}))}),
].map((x, i) => ({...x, id: i + 1}));

/* ───────── ĐỌC HIỂU: mỗi tuần 2 bài ───────── kiểu: tn tin nhắn | bien biển báo | menu bảng giá | thu đoạn văn, thư */
const D = (w, kind, t, pic, sub, lines, qs, o) => ({w, kind, t, pic, sub, lines: rows(lines).map(r => ({who: r[0], tk: r[1], vi: r[2], x: r[3] || ''})), qs: rows(qs), ...o});
const DOC = [
  D(1, 'thu', 'Lời chào của Ton', 'waving-hand', 'Ton tự giới thiệu trong nhóm học tiếng.', `
|สวัสดี/ครับ|Xin chào.
|ผม/ชื่อ/ต้น{Ton (tên người)}|Mình tên Ton.
|ผม/เป็น/คน/ไทย|Mình là người Thái.
|ยินดีที่ได้รู้จัก/ครับ|Rất vui được làm quen.`, `
Người viết tên là gì?|Ton|Nam|Ploy|Mai#ผมชื่อต้น.
Người viết là người nước nào?|Thái Lan|Việt Nam|Nhật Bản|Không nói#ผมเป็นคนไทย.
Người viết là nam hay nữ?|Nam, vì xưng ผม và dùng ครับ|Nữ, vì xưng ฉัน|Nữ, vì dùng ค่ะ|Không biết được#ผม và ครับ là từ của nam.
Câu cuối nghĩa là gì?|Rất vui được làm quen|Hẹn gặp lại|Cảm ơn nhiều|Chúc may mắn#ยินดีที่ได้รู้จัก.`),
  D(1, 'tn', 'Tin nhắn đầu tiên', 'speech-balloon', 'Mai nhắn cho Ton.', `
Mai|สวัสดี/ค่ะ|Chào bạn.
Mai|ขอโทษ/ค่ะ/_/วันนี้/ฉัน/ไม่/ไป|Xin lỗi, hôm nay mình không đi.
Ton|ไม่เป็นไร/ครับ/_/สบายดี/ไหม/ครับ|Không sao đâu. Bạn khỏe không?
Mai|สบายดี/ค่ะ/_/ขอบคุณ/ค่ะ|Mình khỏe, cảm ơn bạn.
Ton|แล้วเจอกัน/ครับ/_/โชคดี/ครับ|Hẹn gặp lại. Chúc may mắn nhé.`, `
Vì sao Mai xin lỗi?|Hôm nay Mai không đi|Mai đến trễ|Mai quên tên Ton|Mai bị ốm#วันนี้ฉันไม่ไป: “hôm nay mình không đi”.
Ton trả lời thế nào?|Không sao đâu|Giận rồi|Hẹn hôm qua|Không biết#ไม่เป็นไรครับ.
Mai có khỏe không?|Khỏe|Không khỏe|Hơi mệt|Không nói#สบายดีค่ะ.
Ton chúc Mai điều gì?|Chúc may mắn|Chúc ngủ ngon|Chúc mừng năm mới|Chúc ngon miệng#โชคดี.`),
  D(2, 'thu', 'Gia đình của Ploy', 'house-with-garden', 'Bài tập làm văn của Ploy.', `
|ฉัน/ชื่อ/พลอย/_/เป็น/นักเรียน|Mình tên Ploy, là học sinh.
|ครอบครัว/ของ/ฉัน/มี/สี่/คน|Nhà mình có bốn người.
|พ่อ/เป็น/หมอ/_/แม่/เป็น/ครู|Bố là bác sĩ, mẹ là giáo viên.
|พี่ชาย/อายุ/ยี่สิบ/ปี/_/เป็น/นักศึกษา|Anh trai 20 tuổi, là sinh viên.
|ฉัน/รัก/ครอบครัว/ของ/ฉัน|Mình yêu gia đình mình.`, `
Nhà Ploy có mấy người?|4|3|5|6#มีสี่คน.
Mẹ Ploy làm nghề gì?|Giáo viên|Bác sĩ|Sinh viên|Học sinh#แม่เป็นครู.
Anh trai bao nhiêu tuổi?|20|10|12|21#อายุยี่สิบปี.
Ai là sinh viên?|Anh trai|Ploy|Bố|Mẹ#พี่ชาย…เป็นนักศึกษา. Còn Ploy là นักเรียน (học sinh).`),
  D(2, 'bien', 'Biển trên đường', 'warning', 'Bốn tấm biển ngắn, đọc từng tấm một.', `
|ระวัง/หมา/ดุ|Coi chừng chó dữ|1
|ห้อง/หก|Phòng 6|2
|เกาะ/ช้าง|Đảo Voi (Koh Chang)|3
|ผัก/_/สิบ/บาท|Rau, 10 baht|4`, `
Tấm nào cảnh báo nguy hiểm?|Tấm 1|Tấm 2|Tấm 3|Tấm 4#ระวังหมาดุ: “coi chừng chó dữ”.
Tấm nào là giá bán?|Tấm 4|Tấm 1|Tấm 2|Tấm 3#ผัก สิบบาท: rau 10 baht.
Tấm 3 là tên gì?|Tên một hòn đảo|Tên một con đường|Tên một món ăn|Tên một căn phòng#เกาะ là “đảo”, ช้าง là “voi”.
Tấm 2 ghi số mấy?|6|7|9|3#หก là 6.`),
  D(3, 'menu', 'Thực đơn quán nhỏ', 'fork-and-knife-with-plate', 'Đọc thực đơn rồi chọn món.', `
|ข้าวผัด/กุ้ง|Cơm chiên tôm|60
|ผัดไทย|Mì xào Pad Thai|50
|ต้มยำกุ้ง|Canh tôm chua cay|120
|ส้มตำ|Gỏi đu đủ|40
|ชาเย็น|Trà sữa Thái|25
|น้ำเปล่า|Nước lọc|10`, `
Món nào đắt nhất?|ต้มยำกุ้ง|ผัดไทย|ข้าวผัดกุ้ง|ส้มตำ#ต้มยำกุ้ง giá 120 baht.
Gỏi đu đủ giá bao nhiêu?|40 baht|50 baht|60 baht|25 baht#ส้มตำ 40.
Bạn có đúng 75 baht. Gọi được bộ nào vừa đủ?|ผัดไทย và ชาเย็น|ข้าวผัดกุ้ง và ชาเย็น|ส้มตำ và ผัดไทย|ต้มยำกุ้ง và น้ำเปล่า#50 + 25 = 75.
Món nào có tôm?|ข้าวผัดกุ้ง และ ต้มยำกุ้ง|ผัดไทย และ ส้มตำ|ส้มตำ และ ชาเย็น|Không món nào#กุ้ง là “tôm”, nhìn thấy trong tên hai món đó.`),
  D(3, 'thu', 'Nhận xét quán ăn', 'face-savoring-food', 'Một khách viết đánh giá trên mạng.', `
|ร้าน/นี้/อร่อย/มาก|Quán này ngon lắm.
|ผม/ชอบ/ผัดไทย/และ/ต้มยำกุ้ง|Tôi thích Pad Thai và canh tôm chua cay.
|ส้มตำ/เผ็ด/มาก|Gỏi đu đủ cay lắm.
|ชาเย็น/หวาน/แต่/อร่อย|Trà sữa ngọt nhưng ngon.
|กาแฟ/ไม่/อร่อย|Cà phê không ngon.`, `
Khách có thích quán này không?|Có, khen rất ngon|Không, chê dở|Chưa ăn thử|Không nói rõ#ร้านนี้อร่อยมาก.
Khách chê món gì?|Cà phê|Trà sữa|Pad Thai|Canh tôm#กาแฟไม่อร่อย.
Gỏi đu đủ thế nào?|Rất cay|Rất ngọt|Rất mặn|Không cay#ส้มตำเผ็ดมาก.
Từ แต่ trong “หวานแต่อร่อย” nghĩa là gì?|nhưng|và|hoặc|vì#Ngọt nhưng ngon.`),
  D(4, 'thu', 'Tin bán xe', 'automobile', 'Một mẩu tin rao vặt.', `
|ขาย/รถ/สีแดง|Bán xe màu đỏ.
|รถ/สวย/_/ไม่/เก่า|Xe đẹp, không cũ.
|ราคา/สอง/แสน/บาท|Giá 200.000 baht.
|ลด/ได้/นิดหน่อย|Giảm được chút xíu.
|โทร/หา/คุณ/ต้น{Ton (tên người)}|Gọi cho anh Ton.`, `
Người này muốn làm gì?|Bán xe|Mua xe|Thuê xe|Sửa xe#ขาย là “bán”.
Xe màu gì?|Đỏ|Trắng|Đen|Xanh#รถสีแดง.
Giá bao nhiêu?|200.000 baht|20.000 baht|2.000 baht|2.000.000 baht#แสน là trăm nghìn, สองแสน là 200.000.
Có trả giá được không?|Được, giảm chút xíu|Không được|Được giảm một nửa|Không nói#ลดได้นิดหน่อย.`),
  D(4, 'thu', 'Mai đi chợ', 'shopping-cart', 'Mai kể chuyện mua sắm.', `
|วันนี้/ฉัน/ไป/ตลาด|Hôm nay mình đi chợ.
|ฉัน/ซื้อ/รองเท้า/สีดำ/_/สอง/ร้อย/บาท|Mình mua đôi giày đen, 200 baht.
|กางเกง/สีเขียว/สวย/_/แต่/แพง/มาก|Cái quần xanh lá đẹp nhưng đắt quá.
|ฉัน/เลย/ไม่/ซื้อ|Nên mình không mua.
|อาหาร/ที่/ตลาด/อร่อย/และ/ถูก|Đồ ăn ở chợ ngon và rẻ.`, `
Mai mua gì?|Giày đen|Quần xanh lá|Cả giày và quần|Không mua gì#ฉันซื้อรองเท้าสีดำ.
Vì sao Mai không mua quần?|Đắt quá|Không đẹp|Hết hàng|Quá rộng#กางเกง…สวย แต่แพงมาก.
Đồ ăn ở chợ thế nào?|Ngon và rẻ|Ngon nhưng đắt|Rẻ nhưng dở|Cay quá#อร่อยและถูก.
Giày giá bao nhiêu?|200 baht|100 baht|300 baht|20 baht#สองร้อยบาท.`),
  D(5, 'menu', 'Bảng giá trái cây', 'watermelon', 'Sạp trái cây. กิโลละ: mỗi ký, ลูกละ: mỗi quả.', `
|มะม่วง/_/กิโล/ละ|Xoài, mỗi ký|60
|ส้ม/_/กิโล/ละ|Cam, mỗi ký|40
|มังคุด/_/กิโล/ละ|Măng cụt, mỗi ký|80
|แตงโม/_/ลูก/ละ|Dưa hấu, mỗi quả|35
|มะพร้าว/_/ลูก/ละ|Dừa, mỗi quả|25
|วันนี้/ไม่/มี/ทุเรียน|Hôm nay không có sầu riêng`, `
Loại nào bán theo quả?|แตงโม và มะพร้าว|มะม่วง và ส้ม|มังคุด và แตงโม|ส้ม và มะพร้าว#ลูกละ là “mỗi quả”.
Hai ký cam hết bao nhiêu?|80 baht|40 baht|120 baht|60 baht#40 × 2 = 80.
Loại nào đắt nhất tính theo ký?|มังคุด|มะม่วง|ส้ม|แตงโม#Măng cụt 80 baht một ký.
Hôm nay quầy không bán gì?|Sầu riêng|Xoài|Dừa|Cam#วันนี้ไม่มีทุเรียน.`),
  D(5, 'thu', 'Thỏ và rùa', 'turtle', 'Truyện ngụ ngôn quen thuộc, kể bằng tiếng Thái đơn giản.', `
|กระต่าย/เร็ว/มาก/_/เต่า/ช้า/มาก|Thỏ rất nhanh, rùa rất chậm.
|กระต่าย/คิด/ว่า/_/เต่า/ช้า/_/ฉัน/นอน/ก่อน|Thỏ nghĩ: rùa chậm, mình ngủ trước đã.
|กระต่าย/นอน/ใต้/ต้นไม้|Thỏ ngủ dưới gốc cây.
|เต่า/เดิน/ช้าๆ/_/แต่/ไม่/หยุด|Rùa đi chầm chậm nhưng không dừng.
|กระต่าย/ตื่น/_/เต่า/ชนะ/แล้ว|Thỏ tỉnh dậy, rùa đã thắng rồi.`, `
Thỏ ngủ ở đâu?|Dưới gốc cây|Trong nhà|Bên bờ sông|Trên núi#นอนใต้ต้นไม้.
Vì sao thỏ dám ngủ?|Nghĩ rùa chậm|Vì quá mệt|Vì trời tối|Vì bị ốm#กระต่ายคิดว่า เต่าช้า.
Rùa đi thế nào?|Chậm nhưng không dừng|Nhanh rồi nghỉ|Chậm và hay nghỉ|Chạy rất nhanh#เดินช้าๆ แต่ไม่หยุด.
Cuối cùng ai thắng?|Rùa|Thỏ|Hòa nhau|Không ai#เต่าชนะแล้ว.`),
  D(6, 'bien', 'Giờ mở cửa', 'convenience-store', 'Tấm biển treo trước quán cà phê.', `
|ร้าน/กาแฟ|Quán cà phê|☕
|วันจันทร์/ถึง/วันศุกร์|Thứ Hai đến thứ Sáu|7:00 – 18:00
|วันเสาร์|Thứ Bảy|9:00 – 15:00
|วันอาทิตย์/_/ปิด|Chủ nhật đóng cửa|✕`, `
Đây là chỗ nào?|Quán cà phê|Ngân hàng|Bệnh viện|Trường học#ร้านกาแฟ.
Chủ nhật quán thế nào?|Đóng cửa|Mở đến 15 giờ|Mở cả ngày|Mở lúc 9 giờ#วันอาทิตย์ ปิด.
Thứ Tư lúc 17 giờ có vào được không?|Được, quán mở đến 18 giờ|Không, quán đã đóng|Không, thứ Tư nghỉ|Chỉ mở buổi sáng#วันจันทร์ถึงวันศุกร์ gồm cả thứ Tư.
Từ ถึง ở đây nghĩa là gì?|đến|và|hoặc|trước#Từ thứ Hai đến thứ Sáu.`),
  D(6, 'thu', 'Nhật ký ngày nghỉ', 'memo', 'Ton viết về hôm qua.', `
|เมื่อวาน/เป็น/วันหยุด|Hôm qua là ngày nghỉ.
|ตอนเช้า/ผม/ตื่นนอน/เก้า/โมงเช้า|Buổi sáng mình dậy lúc 9 giờ.
|ผม/อ่าน/หนังสือ/และ/ฟัง/เพลง|Mình đọc sách và nghe nhạc.
|ตอนเย็น/ผม/ไป/กิน/ข้าว/กับ/เพื่อน|Chiều tối mình đi ăn với bạn.
|พรุ่งนี้/ผม/ต้อง/ไป/ทำงาน|Ngày mai mình phải đi làm.`, `
Hôm qua Ton có đi làm không?|Không, là ngày nghỉ|Có, cả ngày|Có, buổi sáng|Không nói#เมื่อวานเป็นวันหยุด.
Ton dậy lúc mấy giờ?|9 giờ sáng|6 giờ sáng|8 giờ sáng|10 giờ sáng#ตื่นนอนเก้าโมงเช้า.
Ở nhà Ton làm gì?|Đọc sách và nghe nhạc|Xem phim và nấu ăn|Học tiếng Việt|Ngủ cả ngày#อ่านหนังสือและฟังเพลง.
Chiều tối Ton đi ăn với ai?|Bạn|Gia đình|Người yêu|Một mình#กับเพื่อน.`),
  D(7, 'bien', 'Biển ở nhà ga', 'station', 'Bạn vừa xuống tàu ở Bangkok.', `
|ทางออก|Lối ra|→
|ทางเข้า|Lối vào|←
|ห้องน้ำ|Nhà vệ sinh|↑
|ห้าม/ถ่ายรูป|Cấm chụp ảnh|✕
|ห้าม/จอด/รถ|Cấm đỗ xe|✕`, `
Muốn ra khỏi ga, bạn đi theo biển nào?|ทางออก|ทางเข้า|ห้องน้ำ|ห้ามจอดรถ#ออก là “ra”.
Biển nào chỉ nhà vệ sinh?|ห้องน้ำ|ทางออก|ห้ามถ่ายรูป|ทางเข้า#ห้อง (phòng) + น้ำ (nước).
ห้ามถ่ายรูป nghĩa là gì?|Cấm chụp ảnh|Cấm hút thuốc|Cấm đỗ xe|Cấm vào#ถ่ายรูป là “chụp ảnh”.
Hai biển có chữ ห้าม giống nhau ở điểm nào?|Đều là lệnh cấm|Đều chỉ đường|Đều là tên chỗ|Đều là lời mời#ห้าม là “cấm”.`),
  D(7, 'thu', 'Mùa lạnh ở Chiang Mai', 'mountain', 'Một bài viết du lịch ngắn.', `
|หน้าหนาว/ที่/เชียงใหม่/อากาศ/เย็น/มาก|Mùa lạnh ở Chiang Mai trời mát lắm.
|เรา/นั่ง/รถไฟ/จาก/กรุงเทพ/ไป/เชียงใหม่|Chúng tôi đi tàu hỏa từ Bangkok tới Chiang Mai.
|โรงแรม/อยู่/ใกล้/ตลาด|Khách sạn ở gần chợ.
|อาหาร/ถูก/กว่า/กรุงเทพ|Đồ ăn rẻ hơn ở Bangkok.
|ภูเขา/สูง/และ/สวย/ที่สุด|Núi cao và đẹp nhất.`, `
Họ đi Chiang Mai bằng gì?|Tàu hỏa|Máy bay|Xe buýt|Ô tô#นั่งรถไฟ.
Khách sạn nằm ở đâu?|Gần chợ|Gần nhà ga|Trên núi|Xa chợ#โรงแรมอยู่ใกล้ตลาด. ใกล้ là gần, ไกล là xa.
Đồ ăn ở Chiang Mai so với Bangkok?|Rẻ hơn|Đắt hơn|Cay hơn|Như nhau#ถูกกว่ากรุงเทพ.
Bài viết nói về mùa nào?|Mùa lạnh|Mùa mưa|Mùa nóng|Không nói#หน้าหนาว.`),
  D(8, 'thu', 'Nhãn thuốc', 'pill', 'Đọc kĩ cách dùng trước khi uống.', `
|กิน/ยา/นี้/วัน/ละ/สอง/ครั้ง|Uống thuốc này mỗi ngày hai lần.
|ครั้ง/ละ/หนึ่ง/เม็ด|Mỗi lần một viên.
|หลัง/อาหาร/เช้า/และ/เย็น|Sau bữa sáng và bữa tối.
|ห้าม/ดื่ม/เบียร์|Cấm uống bia.
|ถ้า/ไม่/หาย{khỏi (bệnh)}/_/ต้อง/ไป/หา/หมอ|Nếu không khỏi thì phải đi khám bác sĩ.`, `
Một ngày uống tất cả mấy viên?|2 viên|1 viên|3 viên|4 viên#Ngày 2 lần, mỗi lần 1 viên.
Uống lúc nào?|Sau bữa sáng và bữa tối|Trước bữa sáng|Trước khi ngủ|Lúc đói#หลังอาหารเช้าและเย็น.
Trong lúc dùng thuốc không được làm gì?|Uống bia|Uống cà phê|Ăn cay|Lái xe#ห้ามดื่มเบียร์.
Nếu uống mà không khỏi thì sao?|Đi khám bác sĩ|Uống gấp đôi|Mua thuốc khác|Ngủ nhiều hơn#ถ้าไม่หาย ต้องไปหาหมอ.`),
  D(8, 'thu', 'Bưu thiếp từ Chiang Mai', 'lotus', 'Mai gửi cho Ploy trong dịp Loy Krathong.', `
|คิดถึง/พลอย/มาก|Nhớ Ploy nhiều.
|ตอนนี้/ฉัน/อยู่/ที่/เชียงใหม่|Bây giờ mình đang ở Chiang Mai.
|เมื่อวาน/ฉัน/ไป/ลอยกระทง/กับ/เพื่อน|Hôm qua mình đi thả hoa đăng với bạn.
|สนุก/มาก/_/แต่/เหนื่อย/นิดหน่อย|Vui lắm nhưng hơi mệt một chút.
|ฉัน/ถ่ายรูป/เยอะ/มาก|Mình chụp nhiều ảnh lắm.
|ปีหน้า/มา/เที่ยว/กับ/ฉัน/นะ|Sang năm đi chơi với mình nhé.`, `
Bây giờ Mai ở đâu?|Chiang Mai|Bangkok|Việt Nam|Phuket#ตอนนี้ฉันอยู่ที่เชียงใหม่.
Hôm qua Mai làm gì?|Đi thả hoa đăng|Đi leo núi|Đi học|Ở khách sạn#ไปลอยกระทงกับเพื่อน.
Mai cảm thấy thế nào?|Vui nhưng hơi mệt|Buồn và mệt|Chán|Sợ#สนุกมาก แต่เหนื่อยนิดหน่อย.
Mai rủ Ploy điều gì?|Sang năm đi chơi cùng|Ngày mai gọi điện|Gửi ảnh cho mình|Học tiếng Thái#ปีหน้ามาเที่ยวกับฉันนะ.`),
  D(9, 'bien', 'Biển trong chung cư', 'elevator', 'Bạn vừa bước vào một tòa nhà.', `
|ลิฟต์/อยู่/ทาง/ขวา|Thang máy ở bên phải|1
|มี/ห้องเช่า/_/เดือน/ละ/สี่/พัน/บาท|Có phòng cho thuê, 4.000 baht mỗi tháng|2
|กรุณา/ปิด/ประตู|Vui lòng đóng cửa|3
|คาเฟ่/_/อยู่/ชั้น/หนึ่ง|Quán cà phê ở tầng 1|4`, `
Muốn thuê phòng thì xem tấm nào?|Tấm 2|Tấm 1|Tấm 3|Tấm 4#มีห้องเช่า: có phòng cho thuê.
Thang máy ở đâu?|Bên phải|Bên trái|Đối diện|Tầng 1#อยู่ทางขวา.
Tấm 3 nhắc điều gì?|Đóng cửa|Mở cửa|Cởi giày|Giữ yên lặng#กรุณา là “vui lòng”, ปิด là “đóng”.
Quán cà phê ở tầng mấy?|Tầng 1|Tầng 2|Tầng 3|Tầng 4#อยู่ชั้นหนึ่ง.`),
  D(9, 'tn', 'Lời mời sinh nhật', 'wrapped-gift', 'Ploy nhắn vào nhóm bạn.', `
Ploy|สวัสดี/ค่ะ/ทุกคน|Chào mọi người.
Ploy|วันเสาร์/นี้/เป็น/วันเกิด/ของ/ฉัน|Thứ Bảy này là sinh nhật mình.
Ploy|มา/ฉลอง/ที่/บ้าน/ฉัน/นะ/คะ/_/หก/โมง/เย็น|Đến nhà mình ăn mừng nhé, 6 giờ chiều.
Ton|ไป/ครับ/_/บ้าน/อยู่/ที่ไหน/ครับ|Mình đi! Nhà bạn ở đâu?
Ploy|คอนโด/ใกล้/สวนสาธารณะ/_/ชั้น/เจ็ด/ค่ะ|Chung cư gần công viên, tầng 7.
Mai|สุขสันต์วันเกิด/นะ/คะ/_/ฉัน/จะ/เอา/ขนม/ไป/ค่ะ|Chúc mừng sinh nhật nhé! Mình sẽ mang bánh tới.`, `
Tiệc bắt đầu lúc nào?|Thứ Bảy, 6 giờ chiều|Chủ nhật, 6 giờ chiều|Thứ Bảy, 7 giờ tối|Thứ Bảy, 6 giờ sáng#วันเสาร์นี้ หกโมงเย็น.
Nhà Ploy ở tầng mấy?|Tầng 7|Tầng 6|Tầng 1|Tầng 9#ชั้นเจ็ด.
Nhà Ploy gần chỗ nào?|Công viên|Trường học|Chợ|Ga tàu#ใกล้สวนสาธารณะ.
Mai sẽ mang gì tới?|Bánh|Hoa|Trái cây|Nước uống#ฉันจะเอาขนมไปค่ะ.`),
  D(10, 'bien', 'Bảng ở tiệm quần áo', 't-shirt', 'Năm tấm bảng trong một cửa tiệm.', `
|เสื้อยืด/_/สอง/ตัว/สาม/ร้อย/บาท|Áo thun, 2 cái 300 baht|1
|ห้องลอง/อยู่/ข้างใน|Phòng thử đồ ở bên trong|2
|ลอง/ได้/ไม่/เกิน/สาม/ตัว|Được thử không quá 3 món|3
|ซื้อ/แล้ว/เปลี่ยน/ไม่/ได้|Mua rồi không đổi được|4
|เปิด/ทุกวัน/_/สิบ/โมง/ถึง/สาม/ทุ่ม|Mở cửa mỗi ngày, 10 giờ sáng đến 9 giờ tối|5`, `
Mua bốn áo thun hết bao nhiêu?|600 baht|300 baht|1.200 baht|900 baht#Hai cái 300 baht, bốn cái 600 baht.
Mỗi lần được thử nhiều nhất mấy món?|3|2|4|5#ไม่เกินสามตัว: không quá 3 cái.
Mua về mới thấy chật thì sao?|Không đổi được|Đổi trong 7 ngày|Được trả lại tiền|Đổi sang cỡ khác#ซื้อแล้วเปลี่ยนไม่ได้.
Tiệm đóng cửa lúc mấy giờ?|9 giờ tối|10 giờ sáng|8 giờ tối|3 giờ chiều#สามทุ่ม là 9 giờ tối.`),
  D(10, 'thu', 'Nam kể về mình', 'person', 'Bài đọc tổng kết: dùng lại mọi thứ của tuần 9 và 10.', `
|ผม/ชื่อ/นัม/_/อายุ/ยี่สิบ/ห้า/ปี|Mình tên Nam, 25 tuổi.
|ผม/เป็น/วิศวกร/_/ทำงาน/ที่/บริษัท/ใน/กรุงเทพ|Mình là kỹ sư, làm ở một công ty tại Bangkok.
|ผม/พัก/อยู่/ที่/คอนโด/_/ชั้น/เก้า|Mình ở chung cư, tầng 9.
|เวลาว่าง/ผม/ชอบ/ออกกำลังกาย/และ/ฟังเพลง|Lúc rảnh mình thích tập thể dục và nghe nhạc.
|บางครั้ง/เพื่อน/ชวน/ไป/ดูหนัง|Thỉnh thoảng bạn bè rủ đi xem phim.
|ผม/ชอบ/คน/ไทย/มาก/_/เพราะ/ใจดี|Mình rất thích người Thái vì họ tốt bụng.
|เดือน/ธันวาคม/พ่อ/กับ/แม่/จะ/มา/เที่ยว|Tháng Mười Hai ba mẹ sẽ sang chơi.`, `
Nam làm việc ở đâu?|Một công ty ở Bangkok|Một công ty ở Chiang Mai|Trường đại học|Bệnh viện#ทำงานที่บริษัทในกรุงเทพ.
Nam ở tầng mấy?|Tầng 9|Tầng 5|Tầng 6|Tầng 7#ชั้นเก้า.
Lúc rảnh Nam thích làm gì?|Tập thể dục và nghe nhạc|Nấu ăn và đọc sách|Chơi game|Đá bóng#ชอบออกกำลังกายและฟังเพลง.
Khi nào ba mẹ Nam sang chơi?|Tháng Mười Hai|Tháng Mười Một|Tháng Mười|Tháng Hai#เดือนธันวาคม.`),
].map((x, i) => ({...x, id: i + 1}));
