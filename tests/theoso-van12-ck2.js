// Kiểm tra hai đề Ngữ văn 12 cuối năm soạn theo khung đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/12-van.js, van12-ck2-hn2026,
// van12-ck2-hcm2026; Phiên N12-dc2-van). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo khung đề chung cho cuối năm”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó (cùng DE_TAI, KHOA).
// Kiểm tra từng đề bằng các bước dùng chung ở tests/doc-van.js: danh mục, hai phần, sáu câu tự luận, chủ đề (đúng chữ ma trận van12-ck2-ngau-nhien; đề
// Hà Nội nhiều nhất một câu của Bài 9), mức, điểm từng câu, thang bài viết như hai đề dc1 cùng nơi (Hà Nội 0,25 – 0,5 – 4,25 – 0,5 – 0,5; TP.HCM 0,25 –
// 0,25 – 1,5 – 1,5 – 0,5 – 0,5 – 0,5), lời dặn, Quiz.grade.
// Tính lại từ chữ của văn bản: đoạn kí (các đoạn, mốc thời gian, chi tiết nêu ở gợi ý có câu văn làm căn cứ, câu nói của người bố ở cuối đoạn (5)); bảng số
// liệu của văn bản thông tin (đọc từng dòng, tính lại tổng số người, thời gian trung bình, số người chưa sang hết, tốc độ, tỉ lệ) và mọi con số nhắc lại ở
// lời văn, đề bài, gợi ý; số liệu của nghiên cứu ở nước Anh; hai đoạn thơ đúng bản đã đối chiếu (TRICH), số tiếng từng dòng, số câu hỏi, điệp ngữ; mức trần
// của bài so sánh; mọi chữ trong «» của đề bài, thang chấm, gợi ý có trong văn bản của câu đó (chữ không lấy từ văn bản ghi ở NGOAI).
// Rồi: không lặp đề tài của đề thật, của hai đề dc1 (DE_TAI), vấn đề nghị luận, cặp thơ chưa kho nào hỏi (VAN_DE); dò lộ (mọi câu cùng hiện): ý chính của câu
// này (KHOA) không có ở lời dặn, tên văn bản, đề bài câu khác, lời giải và thang chấm câu đứng trước; DO_LO=1 in thêm chuỗi 3 từ để xem tay. Đề bài không
// chuỗi 6 từ nào trùng đề bài câu khác của 12-van.js; không chuỗi 8 từ nào trùng câu, đoạn đọc của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của Ngữ văn
// 6–12, Tiếng Việt 4–5 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ); đoạn đọc không dùng lại câu văn, dòng thơ của kho nào; văn bản, dòng thơ
// không có trong sách Ngữ văn 6–12. Tự thử với khung, thang chấm, số liệu, câu thơ, câu trích, chỗ lộ cố ý viết sai.
// Chạy: node tests/theoso-van12-ck2.js → in VAN12 DC2 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatTenSo, docLich } = require("./de-chung.js");
const V = require("./doc-van.js"), { deBai, tenVB, chu, soChu, gon, trongNgoac, boChuThich, khoTho, cacDoan, coDu, baiMau, tieng, sum, gan } = V;
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "van12-ck2", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");

/* ---------- khung ----------
   Hai Sở chưa công bố cấu trúc cuối kì II: số câu, điểm từng câu, thang bài viết như đề chung cuối kì I năm 2026 (KHUNG của tests/theoso-van12-ck1.js), kiến
   thức đổi sang Bài 7 (kí; kiểu bài Viết về cách ứng xử trong quan hệ gia đình, xã hội), Bài 8 (văn bản thông tin), Bài 9 (một câu của đề Hà Nội, đứng riêng
   để dễ thay khi lớp chưa học tới). Độ dài văn bản: Hà Nội không quá 1 000 chữ, TP.HCM không quá 700 chữ. Cách ghi: tests/doc-van.js. */
const KI_ = "Sự thật trong tác phẩm kí", DL = "Dữ liệu trong văn bản thông tin", DOI = "Văn học và cuộc đời", VIET = "Viết";
const DAN = ["Đề soạn mới cho học kì II, ", "Cuối học kì II Sở có thể ra đề khác"];
const KHUNG = {
  "van12-ck2-hn2026": { noi: "Hà Nội", ma: "ck2-hn26",
    doc: { p: "ck2-hn26-dau-day", loai: "kí", chu: [450, 1000], cau: [[KI_, 1, 0.5], [KI_, 1, 0.5], [KI_, 2, 1], [KI_, 2, 1], [DOI, 3, 1]] },
    viet: { p: "", pt: 6, khoi: [0.25, 0.5, 4.25, 0.5, 0.5], de: ["Có ý kiến cho rằng: ", "khoảng 600 chữ"], y: ["Mở bài", "Giải thích", "Bàn luận", "Ý kiến trái chiều", "Cách ứng xử", "Ý nghĩa", "Kết bài"] },
    dan: DAN.concat("đọc hiểu một đoạn kí (4 điểm)", "bài văn nghị luận về cách ứng xử của người trẻ, khoảng 600 chữ (6 điểm)") },
  "van12-ck2-hcm2026": { noi: "TP.HCM", ma: "ck2-hcm26",
    doc: { p: "ck2-hcm26-sang-duong", loai: "văn bản thông tin", chu: [350, 700], cau: [[DL, 1, 0.5], [DL, 1, 0.5], [DL, 2, 1], [DL, 2, 1], [DL, 3, 2]] },
    viet: { p: "ck2-hcm26-tien-dua", ten: "«Tống biệt hành» (Thâm Tâm) và «Cuộc chia ly màu đỏ» (Nguyễn Mỹ)", pt: 5, khoi: [0.25, 0.25, 1.5, 1.5, 0.5, 0.5, 0.5], de: ["khoảng 600 chữ", "so sánh", "đánh giá"], y: ["Mở bài", "Điểm giống nhau", "Điểm khác nhau", "Lí giải", "Đánh giá", "Kết bài"] },
    dan: DAN.concat("đọc hiểu một văn bản thông tin (5 điểm)", "bài văn so sánh, đánh giá hai đoạn thơ (5 điểm)") }
};
// đề tài không lặp lại (văn bản, đề bài): của đề thật cuối kì I năm 2026 (như tests/theoso-van12-ck1.js), rồi của đề dc1 cùng nơi
const DE_TAI = {
  "van12-ck2-hn2026": [/liệt sĩ|vô danh|hi sinh|người lính|chiến tranh|hoà bình|hòa bình/i, /ánh sáng|toả sáng|tỏa sáng/i, /Văn Hiền|Nguyễn Khoa Điềm/, /hốc đá|sườn núi đá|gùi đất|cây ngô/i, /đủ đầy/i],
  "van12-ck2-hcm2026": [/kí ức|ký ức|lãng quên|quá khứ/i, /dòng sông|con sông|gọi đò|thuỷ lợi|thủy lợi/i, /Tế Xương|Yến Lan/, /nhìn lâu|bức tranh|bảo tàng/i, /hoa cúc|Huyền Quang|Hàn Mặc Tử/i]
};
// điều hỏi ở câu viết: từ khoá có ở đề bài của đề, không có ở đề bài câu tự luận nào của các kho khác
const VAN_DE = { "van12-ck2-hn2026": [/giấu chuyện buồn/i, /người thân khỏi lo/i], "van12-ck2-hcm2026": [/Thâm Tâm/, /Nguyễn Mỹ/] };
const DE = BANKS.filter((b) => b.file === "12-van.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ten = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
const ALL = DE.flatMap((b) => b.questions);
const { soatKhung, soatDeTai, soatTrich, doLo, xemLo } = V.choKi({ Quiz, BANKS, EVENTS, KHUNG, POOL, khoi: 12, suKien: "ck2-l12", tenKi: "Cuối năm", nam: 2026, dot: "cuối học kì I năm 2026" });
DE.forEach(soatKhung);
assert.ok(DE.every((b) => b.questions.filter((q) => q.topic === DOI).length <= 1), "Bài 9 (cuối sách) nhiều nhất một câu mỗi đề");

/* ---------- đề tài: không lặp đề thật, đề dc1; điều hỏi ở câu viết chưa kho nào hỏi ---------- */
const deTai = (b) => soatDeTai(b, DE_TAI[b.id]);
DE.forEach(deTai);
Object.entries(VAN_DE).forEach(([id, ds]) => ds.forEach((re) => {
  assert.ok(DE.find((b) => b.id === id).questions.some((q) => q.topic === VIET && re.test(q.q)), `${id}: đề bài câu viết nói tới ${re}`);
  BANKS.filter((b) => b.id !== id).forEach((b) => b.questions.forEach((q, i) => assert.ok(q.type !== "essay" || !re.test(q.q), `${id}: ${re} đã có ở ${b.id}#${i + 1}`)));
}));

/* ---------- câu trích ----------
   TRICH: chữ theo bản mà ít nhất hai nguồn cùng ghi, so ngày 29/12/2026. Tác giả đều mất trên 50 năm (năm mất ghi ở chú thích của đoạn đọc, đọc lại bên dưới).
   «Tống biệt hành» (khoảng năm 1940), mười dòng đầu: Thâm Tâm (Nguyễn Tuấn Trình, 1917 – 1950); Wikisource (theo «Thi nhân Việt Nam»), Thi Viện. «Cuộc chia ly
   màu đỏ» (9/1964), dòng 5–17: Nguyễn Mỹ (1935 – 1971); Thi Viện, toplist.vn. «Nạn hữu chi thê thám giam» (Hồ Chí Minh, «Nhật kí trong tù»): Thi Viện và một
   bản chữ Hán ghi giống nhau: “Quân tại thiết song lí, thiếp tại thiết song tiền. Tương cận tại chỉ xích, tương cách tự thiên uyên. Khẩu bất năng thuyết đích,
   chỉ lại nhãn truyền ngôn. Vị ngôn lệ dĩ mãn, tình cảnh chân khả liên”; đề in phần dịch nghĩa do người soạn dịch (DICH).
   NGOAI: chữ trong «» không lấy từ văn bản: tên bài thơ, cách nói khác của câu trả lời, bài mẫu, nút «Một phần» của màn tự chấm. */
const TRICH = {
  "Tống biệt hành": ["Đưa người, ta không đưa qua sông,", "Sao có tiếng sóng ở trong lòng?", "Bóng chiều không thắm, không vàng vọt,", "Sao đầy hoàng hôn trong mắt trong?", "Đưa người, ta chỉ đưa người ấy", "Một giã gia đình, một dửng dưng...", "– Ly khách! Ly khách! Con đường nhỏ,", "Chí nhớn chưa về bàn tay không,", "Thì không bao giờ nói trở lại!", "Ba năm, mẹ già cũng đừng mong."],
  "Cuộc chia ly màu đỏ": ["Tôi nhìn thấy một cô áo đỏ", "Tiễn đưa chồng trong nắng vườn hoa", "Chồng của cô sắp sửa đi xa", "Cùng đi với nhiều đồng chí nữa", "Chiếc áo đỏ rực như than lửa", "Cháy không nguôi trước cảnh chia ly", "Vườn cây xanh và chiếc nón trắng kia", "Không giấu nổi tình yêu cô rực cháy.", "Không che được nước mắt cô đã chảy", "Những giọt long lanh nóng bỏng, sáng ngời", "Chảy trên bình minh đang hé giữa làn môi", "Và rạng đông đang bừng trên nét mặt", "– Một rạng đông với màu hồng ngọc –"]
};
const DICH = ["Anh ở bên trong song sắt,", "Em ở phía ngoài song sắt.", "Gần nhau chỉ trong gang tấc,", "Mà cách nhau như trời với vực.", "Điều miệng không nói ra được,", "Chỉ còn nhờ đôi mắt truyền lời.", "Chưa nói, lệ đã đầy,", "Tình cảnh thật đáng thương!"];
const NGOAI = { "ck2-hn26#5": [/^Vợ người bạn tù đến nhà lao thăm chồng$/, /^Nhật kí trong tù$/], "ck2-hn26#6": [/^Bếp lửa$/, /^Một phần$/], "ck2-hcm26#1": [/^đèn xanh không đủ lâu cho mọi người$/, /^cần thêm giờ đèn xanh để người đi chậm sang kịp$/, /^chuyện sang đường$/], "ck2-hcm26#5": [/^Ở trường tôi, /], "ck2-hcm26#6": [/^Một phần$/] };
// chữ của câu 5, câu 6 đề Hà Nội còn được lấy từ bài thơ in ở đề bài, từ đoạn kí (câu viết nối với phần đọc hiểu)
const trich = (b) => soatTrich(b, NGOAI, b.id === "van12-ck2-hn2026" ? { "ck2-hn26#5": DICH.join(" "), "ck2-hn26#6": b.passages["ck2-hn26-dau-day"].text } : {}), soTrich = sum(DE.map(trich));

/* ---------- tính lại từ chữ của văn bản ---------- */
const SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"], boDau = (s) => s.replace(/[.,:;]$/, ""), cauVan = (d) => d.replace(/^\(\d\) /, "").split(/(?<=[.!?»]) (?=\p{Lu}|«)/u);
const so1 = (x) => String(Math.round(x * 100) / 100).replace(".", ","); // 1.2 → “1,2”
const khopDong = (o, s, ds) => assert.deepEqual(s.split("\n"), ds, o + ": chép đúng từng dòng");
const doanSo = (T, n, o) => { const D = T.split(/\n(?=\(\d\) )/); assert.ok(D.length === n && D.every((d, i) => d.startsWith(`(${i + 1}) `)), `${o}: ${SO[n]} đoạn đánh số`); return D; };
// dòng của bảng: “– <nhóm>: <n> người; trung bình <t> giây; <c> người không kịp” → { nhom, n, t, c }
const docBang = (d, o) => d.split("\n").filter((l) => l.startsWith("– ")).map((l) => { const m = /^– (.+): (\d+) người; trung bình (\d+) giây; (\d+) người không kịp$/.exec(l); assert.ok(m, `${o}: không đọc được dòng bảng “${l}”`); return { nhom: m[1], n: +m[2], t: +m[3], c: +m[4] }; });
const RIENG = {
  "van12-ck2-hn2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, P = b.passages["ck2-hn26-dau-day"].text, D = doanSo(boChuThich(P), 6, "ck2-hn26");
    /* mốc thời gian: “mới mở năm trước” của mùa thu 1999 là 1998, năm điểm bưu điện văn hoá xã bắt đầu mở (Quyết định 267 của Tổng công ti Bưu chính Viễn thông; Nghệ An mở 68 điểm
       ngay năm 1998: báo Nghệ An); Chủ nhật đầu tháng Mười hai năm 1999 là ngày 5, nên bố ngã “cuối tháng Mười một” là trước buổi gọi ấy; Tết năm 2000 là ngày 5/2, khoảng mười tuần sau, bột đã
       tháo */
    const nam = +/^\(1\) Mùa thu năm (\d{4}), /.exec(D[0])[1], mo = +/bắt đầu mở ở các xã từ năm (\d{4})/.exec(P)[1]; assert.ok(nam - 1 === mo && D[0].includes("mới mở năm trước") && D[5].includes(`Ba phút của năm ${nam} `), "ck2-hn26: năm mở điểm bưu điện văn hoá xã, năm của câu chuyện");
    const cn = [1, 2, 3, 4, 5, 6, 7].find((k) => new Date(Date.UTC(nam, 11, k)).getUTCDay() === 0); assert.ok(cn === 5 && D[0].includes("Chủ nhật đầu tháng") && /^\(3\) .*Đầu tháng Mười hai năm ấy/.test(D[2]) && D[3].includes("Tờ của tháng Mười hai") && D[3].includes("Cuối tháng Mười một, bố trượt ngã"), "ck2-hn26: thứ tự các việc của tháng Mười một, Mười hai");
    assert.ok(D[1].includes("vừa đủ ba phút") && D[1].includes("sắp sang phút thứ tư là bố cúp máy") && D[4].includes("«Có ba phút.") && D[0].includes("sáu cây số") && D[3].includes("sáu cây số"), "ck2-hn26: ba phút, sáu cây số nhất quán");
    /* Câu 1: hồi kí; chữ làm dấu hiệu nằm đúng đoạn; tên thể loại không có ở lời dặn, tên văn bản, đề bài câu khác */
    assert.ok(/phóng sự hay hồi kí\?/.test(q1.q) && q1.rubric[0].c.endsWith(": hồi kí") && q1.x.startsWith("Văn bản viết theo lối hồi kí.\n") && /phóng sự cũng có thể xưng «tôi»/.test(q1.x) && !/xưng «tôi»/.test(q1.rubric[1].c), "ck2-hn26#1: tên thể loại");
    [["«Mùa thu năm 1999»", 0], ["«Giờ ghi lại chuyện cũ»", 2], ["«Hơn hai mươi năm sau»", 3]].forEach(([s, i]) => assert.ok(q1.x.includes(s) && D[i].includes(s.slice(1, -1)), `ck2-hn26#1: ${s} ở đoạn (${i + 1})`)); assert.ok(D.every((d) => /(^|[^\p{L}])tôi(?![\p{L}])/iu.test(d.replace(/«[^»]*»/g, ""))), "ck2-hn26#1: đoạn nào người kể cũng xưng «tôi»");
    assert.ok(![b.note, ...Object.values(b.passages).flatMap((p) => [p.title, p.text]), ...b.questions.slice(1).map((q) => q.q)].some((s) => /hồi kí|phóng sự/i.test(s)), "ck2-hn26#1: tên thể loại không có ở lời dặn, văn bản, đề bài câu khác");
    /* Câu 2: chi tiết ở gợi ý → câu văn làm căn cứ */
    const COI = { "đạp xe sáu cây số tới bưu điện xã": [0, "bố đạp xe sáu cây số tới bưu điện xã, ngồi chờ từ trước"], "viết sẵn ra giấy những điều định nói, đánh số từng dòng": [3, "Chữ bố to, nắn nót, đánh số từng dòng"], "chân bó bột, đường dốc, mưa phùn": [3, "chú tôi đèo bố ra bưu điện; đường dốc, mưa phùn"], "cất giữ những tờ giấy ấy hơn hai mươi năm": [3, "Hơn hai mươi năm sau, dọn lại chiếc tủ gỗ cho bố, tôi gặp một xấp giấy học trò"] };
    const y2 = q2.x.split("\n").filter((l) => l.startsWith("– ")); assert.ok(y2.length === Object.keys(COI).length && q2.x.startsWith(`Chọn hai trong ${SO[y2.length]} chi tiết:`) && /Tìm hai chi tiết/.test(q2.q) && q2.rubric.length === 2, "ck2-hn26#2: hai chi tiết trong số nêu ở gợi ý");
    y2.forEach((l) => { const k = Object.keys(COI).find((s) => l.includes(s)); assert.ok(k && D[COI[k][0]].includes(COI[k][1]), "ck2-hn26#2: không thấy câu văn của chi tiết “" + l + "”"); });
    /* Câu 3: chi tiết tỉ mỉ, ba lời đáp đều ở đoạn (2), đúng thứ tự */
    assert.ok(/^Ở đoạn \(2\), /.test(deBai(q3)) && /hiệu quả gì cho lời kể/.test(q3.q) && /điều gì ở hai bố con/.test(q3.q) && /những hiệu quả/.test(q3.q) && /Dẫn ít nhất hai chi tiết/.test(q3.q) && /^Dẫn được từ hai chi tiết/.test(q3.rubric[0].c), "ck2-hn26#3: đề bài hỏi đủ điều thang chấm cho điểm");
    ["ốp gỗ", "mờ hơi thở của người gọi trước", "nhảy từng giây một", "Dạ, khoẻ", "Dạ, được", "Dạ, đủ"].reduce((truoc, s) => { const i = D[1].indexOf(s); assert.ok(q3.x.includes(`«${s}»`) && i > truoc, `ck2-hn26#3: «${s}» ở đoạn (2), đúng thứ tự`); return i; }, -1);
    /* Câu 4: câu nói của bố ở cuối đoạn (5); câu “bố không biết gì” ở cuối đoạn (3) */
    const noi = trongNgoac(q4.q)[0]; assert.ok(D[4].endsWith(`«${noi}»`) && /ở cuối đoạn \(5\)/.test(q4.q) && /những nét đẹp nào/.test(q4.q) && q4.rubric.filter((r) => /nét/.test(r.c)).length === 2, "ck2-hn26#4: câu nói ở cuối đoạn (5), hai nét đẹp"); assert.ok(D[2].endsWith("thế là bố không biết gì.") && /«thế là bố không biết gì» ở đoạn \(3\)/.test(q4.x), "ck2-hn26#4: câu đối lại ở cuối đoạn (3)");
    /* Câu 5: bài thơ in đủ tám dòng dịch nghĩa, ghi nguồn; gợi ý trích cả hai tác phẩm */
    khopDong("ck2-hn26#5, bài thơ", trongNgoac(q5.q)[0], DICH); assert.ok(q5.q.endsWith("\n(Hồ Chí Minh, «Vợ người bạn tù đến nhà lao thăm chồng», rút từ «Nhật kí trong tù»; thơ chữ Hán, người soạn dịch nghĩa)") && /những điểm nào/.test(q5.q) && /của cả hai/.test(q5.q), "ck2-hn26#5: ghi nguồn bài thơ; đề bài hỏi đủ điều thang chấm");
    const A = gon(boChuThich(P)), B = gon(DICH.join(" ")), tr5 = trongNgoac(q5.x).map(gon); assert.ok(tr5.some((s) => A.includes(s) && !B.includes(s)) && tr5.filter((s) => B.includes(s)).length >= 2, "ck2-hn26#5: gợi ý trích cả đoạn kí, bài thơ");
    /* Câu 6: kiểu bài của Bài 7 (Viết, tr. 52–56): quan điểm, lí lẽ, bằng chứng, ý kiến trái chiều, đề xuất cách ứng xử, ý nghĩa; dữ kiện có nguồn (tra ngày 29/12/2026): thông cáo của UNICEF Việt Nam
       ngày 19/11/2023 dẫn Điều tra quốc gia về sức khoẻ tâm thần vị thành niên (một trong năm em có vấn đề, 5,1% cha mẹ nhận ra con cần giúp đỡ); bà dặn cháu ở «Bếp lửa» (Ngữ văn 8 tập hai) */
    const yk = /Có ý kiến cho rằng: ([^\n]+)\n/.exec(q6.q)[1]; assert.ok(/cách ứng xử ấy/.test(q6.q) && /lựa chọn của mình và cách bạn sẽ ứng xử/.test(q6.q) && gon(yk).includes(" giấu chuyện buồn để người thân khỏi lo ") && ["trái với mình", "bằng chứng", "cách ứng xử cụ thể", "Lí lẽ thứ hai"].every((s) => q6.rubric.some((r) => r.c.includes(s))), "ck2-hn26#6: thang chấm theo yêu cầu của kiểu bài");
    coDu("ck2-hn26#6, dẫn chứng", q6.x, ["«Bếp lửa» (Bằng Việt)", "UNICEF dẫn lại năm 2023", "cứ năm bạn tuổi vị thành niên thì một bạn", "chỉ 5,1% cha mẹ", "Tổng đài 111"]); ["cái chân", "bó bột"].forEach((s) => assert.ok(D[3].includes(s) && q6.x.includes(s), `ck2-hn26#6: dàn ý nhắc «${s}» của đoạn kí`));
    const ux = q6.x.slice(q6.x.indexOf("\n– Cách ứng xử"), q6.x.indexOf("\n– Ý nghĩa")).split("\n").filter((l) => l.startsWith("+ ")); assert.ok(ux.length >= 3 && /hai đầu dây/.test(q6.q) && gon(D[5]).includes(gon(tenVB(b.passages["ck2-hn26-dau-day"]))), "ck2-hn26#6: từ ba cách ứng xử; đề bài nối với đoạn kí, nhan đề có ở đoạn cuối");
  },
  "van12-ck2-hcm2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, P = b.passages["ck2-hcm26-sang-duong"].text, D = doanSo(boChuThich(P), 5, "ck2-hcm26"), W = b.passages["ck2-hcm26-tien-dua"].text, o = "ck2-hcm26, bảng";
    /* bảng ở đoạn (2): ba nhóm rồi dòng tính chung; tính lại tổng, trung bình, số người chưa sang hết */
    const B = docBang(D[1], o), N = B.slice(0, -1), C = B[B.length - 1], gia = N[N.length - 1]; assert.ok(B.length === 4 && C.nhom === "Tính chung" && /^Từ 60 tuổi trở lên$/.test(gia.nhom) && N.slice(0, 2).every((x) => x.nhom.startsWith("Dưới 60 tuổi, ")), o + ": ba nhóm và dòng tính chung");
    assert.ok(sum(N.map((x) => x.n)) === C.n && sum(N.map((x) => x.c)) === C.c && gan(sum(N.map((x) => x.n * x.t)) / C.n, C.t), `${o}: tính lại ${sum(N.map((x) => x.n))} người, trung bình ${sum(N.map((x) => x.n * x.t)) / C.n} giây, ${sum(N.map((x) => x.c))} người không kịp`); assert.ok(D[1].includes(`bấm giờ cho ${C.n} người`) && D[1].includes(`\nBảng. Thời gian sang đường của ${C.n} người («không kịp»: chưa tới vỉa hè bên kia khi đèn đổi)\n`), o + ": số người đo");
    /* đường rộng 18 m, đèn 15 giây → 1,2 m/s; trung bình chung đúng bằng thời gian đèn; người từ 60 tuổi: hơn tám trong mười; đèn 30 giây thì người chậm nhất cũng kịp */
    const rong = +/Lòng đường rộng (\d+) mét/.exec(D[0])[1], den = +/sáng đúng (\d+) giây/.exec(D[0])[1], can = rong / den; assert.ok(D[0].includes(`mỗi giây phải bước được ${so1(can)} mét`) && D[3].includes(`không đi nổi ${so1(can)} mét mỗi giây`), `ck2-hcm26: ${rong} m trong ${den} giây là ${so1(can)} m mỗi giây`);
    assert.ok(C.t === den && D[2].includes(`con số trung bình ở dòng cuối, ai cũng dễ yên tâm: ${C.t} giây, vừa khít thời gian đèn xanh`), "ck2-hcm26: thời gian trung bình chung bằng thời gian đèn xanh"); const muoi = 10 * gia.c / gia.n; assert.ok(D[2].includes(`cứ mười người từ 60 tuổi trở lên thì hơn ${SO[Math.floor(muoi)]} người`) && muoi > Math.floor(muoi), "ck2-hcm26: hơn mấy trong mười người từ 60 tuổi trở lên");
    const [, moi, cham] = /kéo dài đèn xanh thành (\d+) giây vào giờ họp chợ, vì người chậm nhất mà nhóm đo được mất (\d+) giây;/.exec(D[4]).map(Number); assert.ok(moi >= cham && cham > gia.t && N.every((x) => (x.t > den) === (x.c > x.n / 2)) && rong / gia.t * den > rong / 2, "ck2-hcm26: thời gian đèn xin kéo dài đủ cho người chậm nhất; nhóm mất hơn thời gian đèn thì quá nửa không kịp; bà cụ đi được hơn nửa đường");
    /* nghiên cứu có thật (tra ngày 29/12/2026): Asher L., Aresu M., Falaschetti E., Mindell J., “Most older pedestrians are unable to cross the road in time: a cross-sectional study”, Age and Ageing
       2012: Health Survey for England 2005, 3 145 người từ 65 tuổi, 84% nam và 93% nữ đi chậm hơn 1,2 m/s hoặc không đi nổi bài đo; 1,2 m/s là tốc độ đèn cho người đi bộ ở Anh giả định */
    coDu("ck2-hcm26: số liệu của đoạn (4)", D[3], ["nước Anh, công bố năm 2012 trên tạp chí «Age and Ageing»", "khảo sát sức khoẻ năm 2005", "3 145 người từ 65 tuổi trở lên", "84% nam giới và 93% nữ giới"]);
    /* Câu 1, 2: đề tài; cách đo ở đoạn (2) */
    assert.ok(/đèn xanh dành cho người đi bộ/.test(D[0]) && /thời gian đèn xanh dành cho người đi bộ/.test(q1.rubric[0].c) && /quá ngắn với những người đi chậm/.test(q1.rubric[1].c) && /vấn đề gì/.test(q1.q) && /thông tin chính/.test(q1.q), "ck2-hcm26#1: vấn đề, thông tin chính"); assert.ok(/^Theo đoạn \(2\), /.test(deBai(q2)) && /Nêu cụ thể\./.test(q2.q) && ["sáu buổi sáng", "hai đầu vạch", "khi đèn vừa xanh"].every((s) => D[1].includes(s) && q2.x.includes(s)) && q2.x.includes(`đo ${C.n} người`), "ck2-hcm26#2: cách thu thập dữ liệu ở đoạn (2)");
    /* Câu 3: số liệu nhắc lại ở đề bài, gợi ý đúng bảng */
    assert.ok(q3.q.includes(`tính chung ${C.n} người, thời gian trung bình là ${C.t} giây, đúng bằng thời gian đèn xanh`) && /tách riêng từng nhóm/.test(q3.q) && /Dẫn một số liệu/.test(q3.q) && /những tác dụng gì/.test(q3.q), "ck2-hcm26#3: số liệu ở đề bài, đề bài hỏi đủ điều thang chấm"); assert.ok(q3.x.includes(`(${N[0].n} trong ${C.n} người)`) && q3.x.includes(`trung bình ${gia.t} giây, ${gia.c} trong ${gia.n} người không kịp`) && N[0].n > C.n / 2 && N[0].t < C.t, "ck2-hcm26#3: số liệu ở gợi ý");
    /* Câu 4: dữ liệu thứ cấp; số người, tốc độ, năm khảo sát, khoảng cách tới lúc viết */
    const viet = +/^\(2\) Tháng 10 năm (\d{4}), /.exec(D[1])[1], ks = +/khảo sát sức khoẻ năm (\d{4})/.exec(D[3])[1]; assert.ok(q4.rubric[0].c.endsWith(": dữ liệu thứ cấp") && /sơ cấp hay thứ cấp/.test(q4.q) && /hai điều cần lưu ý/.test(q4.q) && viet - ks > 20 && viet - ks < 30 && q4.x.includes(`từ năm ${ks}, tới nay đã hơn hai mươi năm`) && ["3 145 người", "1,2 mét mỗi giây", "từ 65 tuổi trở lên"].every((s) => D[3].includes(s) && q4.x.includes(s)), "ck2-hcm26#4: loại dữ liệu, số liệu, tính cập nhật");
    assert.ok(!/(sơ|thứ) cấp/.test([P, b.note, ...b.questions.filter((q) => q !== q4).flatMap(chu)].join(" ")), "ck2-hcm26#4: tên loại dữ liệu không có ở chỗ khác");
    /* Câu 5: khoảng 100 chữ */
    assert.ok(/khoảng 100 chữ/.test(q5.q) && q5.rubric.some((r) => /chừng 100 chữ/.test(r.c)) && /khó khăn gì/.test(q5.q) && /đề xuất thay đổi/.test(q5.q), "ck2-hcm26#5: khoảng 100 chữ, đề bài hỏi đủ điều thang chấm"); baiMau("ck2-hcm26#5", q5.x, 90, 115);
    /* Câu 6: hai đoạn thơ đúng bản đã đối chiếu; câu bảy chữ, thơ tự do, hai câu hỏi, điệp ngữ; thời khắc trong ngày; năm viết, năm mất */
    const bai = (dau, k) => { const w = W.split("\n"), i = w.indexOf(dau); assert.ok(i >= 0, `ck2-hcm26#6: không thấy dòng “${dau}”`); return w.slice(i + 1, i + 1 + k); }, TT = bai("Đoạn (1): «Tống biệt hành» (trích)", 10), NM = bai("Đoạn (2): «Cuộc chia ly màu đỏ» (trích)", 13);
    khopDong("ck2-hcm26#6, «Tống biệt hành»", TT.join("\n"), TRICH["Tống biệt hành"]); khopDong("ck2-hcm26#6, «Cuộc chia ly màu đỏ»", NM.join("\n"), TRICH["Cuộc chia ly màu đỏ"]); assert.equal(khoTho({ text: W }).flat().length, TT.length + NM.length + 2, "ck2-hcm26#6: chỉ có hai đoạn thơ, mỗi đoạn một dòng tên");
    assert.ok(TT.every((l) => tieng(l).length === 7) && q6.x.includes("Thâm Tâm dùng câu bảy chữ") && new Set(NM.map((l) => tieng(l).length)).size >= 3 && q6.x.includes("Nguyễn Mỹ viết thơ tự do"), "ck2-hcm26#6: câu bảy chữ, thơ tự do"); assert.ok(TT.filter((l) => l.endsWith("?")).length === 2 && q6.x.includes("hai câu hỏi «Sao có», «Sao đầy»") && TT[1].startsWith("Sao có ") && TT[3].startsWith("Sao đầy ") && TT.filter((l) => l.startsWith("Đưa người, ")).length === 2 && q6.x.includes("điệp «Đưa người»"), "ck2-hcm26#6: hai câu hỏi, điệp ngữ");
    assert.ok(/hoàng hôn/.test(TT[3]) && !/bình minh|rạng đông/.test(TT.join(" ")) && /bình minh/.test(NM[10]) && /rạng đông/.test(NM[11]) && !/hoàng hôn/.test(NM.join(" ")), "ck2-hcm26#6: hoàng hôn ở đoạn (1), bình minh, rạng đông ở đoạn (2)");
    /* “Không giấu nổi”, “Không che được” nói về vườn cây, chiếc nón, không phải về cô gái; cả bài mở bằng “Trưa một ngày sắp ngả sang đông”, nên «bình minh», «rạng đông» là ánh sáng trên gương mặt */
    assert.ok(/^Vườn cây xanh và chiếc nón trắng/.test(NM[6]) && /^Không giấu nổi/.test(NM[7]) && /^Không che được/.test(NM[8]) && /vườn cây xanh, chiếc nón trắng cũng «Không giấu nổi/.test(q6.x) && /vườn cây, chiếc nón «Không che được»/.test(q6.x) && /diễn ra vào buổi trưa/.test(q6.x) && /diễn ra vào một buổi trưa nắng/.test(W), "ck2-hcm26#6: chủ ngữ của «Không giấu nổi», «Không che được»; thời điểm của cuộc tiễn đưa");
    [["Thâm Tâm", /«Tống biệt hành» viết khoảng năm (\d{4})/, "(khoảng năm 1940)"], ["Nguyễn Mỹ", /«Cuộc chia ly màu đỏ» viết tháng 9\/(\d{4})/, "(1964)"]].forEach(([tg, re, s]) => { const m = new RegExp(tg + ", (\\d{4}) – (\\d{4}):").exec(W), v = +re.exec(W)[1]; assert.ok(m && +m[1] < v && v < +m[2] && 2026 - m[2] > 50 && q6.x.includes(tg + " " + s) && s.includes(String(v)), `ck2-hcm26#6: năm sinh, năm mất, năm viết của ${tg}`); });
    /* mức trần của hướng dẫn chấm cuối kì I: chỉ phân tích riêng từng đoạn thì phần 4 điểm được nhiều nhất 2,5 = các ý so sánh chọn «Một phần» (nửa điểm) + lí giải + đánh giá */
    const giua = q6.rubric.slice(2, 10), ss = giua.filter((r) => /^(Giống|Khác) nhau về /.test(r.c)), con = giua.filter((r) => !ss.includes(r)); assert.ok(gan(sum(giua.map((r) => r.p)), 4) && ["Giống", "Khác"].every((s) => ss.filter((r) => r.c.startsWith(s)).length === 3) && ss.every((r) => r.c.endsWith("; có dẫn thơ")), "ck2-hcm26#6: phần giữa của thang 4 điểm, ba ý giống nhau, ba ý khác nhau, ý nào cũng cần dẫn thơ"); assert.ok(/vì sao lại có chỗ giống, chỗ khác ấy/.test(q6.q), "ck2-hcm26#6: đề bài hỏi đủ điều thang chấm");
    assert.ok(ss.every((r) => r.p === 0.5) && gan(sum(ss.map((r) => r.p / 2)) + sum(con.map((r) => r.p)), 2.5) && q6.x.endsWith(`không so sánh, thì ${SO[ss.length]} ý giống nhau, khác nhau chỉ chọn «Một phần».`), "ck2-hcm26#6: chỉ phân tích từng đoạn thì phần giữa được nhiều nhất 2,5 điểm");
  }
};
const tinhLai = (b) => { trich(b); RIENG[b.id](b); };
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG"); DE.forEach(tinhLai);

/* ---------- dò lộ đáp án trong một đề (mọi câu cùng hiện) ----------
   KHOA: ý chính của từng câu đọc hiểu; không có ở lời dặn, tên văn bản, đề bài của câu khác, ở thang chấm, gợi ý của câu đứng trước (khi ôn luyện, gợi ý
   hiện ngay sau mỗi câu). Văn bản không tính: đọc văn bản để tìm ra các ý ấy chính là việc của câu hỏi. */
const KHOA = {
  "van12-ck2-hn2026": [[/hồi kí/i, /chính đời mình/i], [/sáu cây số/i, /đánh số từng dòng/i, /bó bột/i, /cất giữ/i], [/chân thực/i, /gấp gáp/i, /kín đáo/i, /chắt chiu/i], [/giọng nói/i, /tế nhị/i, /bao dung/i, /hiểu con/i], [/không được nói ra/i, /ngăn cách/i, /lối hẹp/i]],
  "van12-ck2-hcm2026": [[/đi chậm/i, /quá ngắn/i], [/bấm giờ/i, /sáu buổi/i], [/đánh lừa|dễ khiến/i, /21 giây/i, /thuyết phục/i], [/thứ cấp/i, /đã cũ|cập nhật/i, /nước Anh/i], [/bị quên/i]]
};
const loCua = (b) => doLo(b, KHOA[b.id]), lo = DE.flatMap((b) => loCua(b).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Chuỗi 3 từ của thang chấm có ở lời dặn, đề bài câu khác (xem tay):\n" + xemLo(DE).join("\n"));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const nho = new Map();
const khongDau = (s) => { if (!nho.has(s)) nho.set(s, String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); return nho.get(s); };
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
// trường chữ của các đề: [mã câu, chữ]; văn bản là một trường riêng (dòng thơ trích ở TRICH bỏ ra: đề khác có thể cùng trích)
const boThoTrich = (s) => Object.values(TRICH).flat().reduce((t, x) => t.split(boDau(x)).join(" | "), s);
const truong = (chiDe) => DE.flatMap((b) => (chiDe ? [] : Object.entries(b.passages).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, boThoTrich(p.text)])).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), boThoTrich(s)]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
const tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter((s) => s !== undefined);
const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id);
{
  const KHAC = BANKS.filter((b) => !DE.includes(b));
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 12-van.js (cả hai đề dc1)
  const van12 = KHAC.filter((b) => b.file === "12-van.js"), cu12 = new Set(van12.flatMap((b) => b.questions.map((q) => goc(q.q))));
  ALL.forEach((q) => assert.ok(!cu12.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  assert.deepEqual(tim(truong(true), van12.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 12-van.js");
  // câu, đoạn đọc của mọi kho khác, cả kho cuối năm (tests/van12-ck2.js bỏ qua mọi mã van12-ck2-…)
  const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(nguon.length > 20000 && nguon.some((x) => x.id.startsWith(POOL.id + "#")) && ["van12-ck2-de1", "van12-ck1-hn2026", "van12-ck1-hcm2026"].every((id) => nguon.some((x) => x.id.startsWith(id + "#"))), "so với mọi kho, cả kho cuối năm, hai đề dc1");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong(), nguon, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([o]) => o.startsWith(KHUNG[d.id].ma));
    assert.deepEqual(tim(cua(b), cua(c).map(([o, s]) => ({ id: o, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
{
  // từng câu văn, dòng thơ của đoạn đọc, cả câu ngắn dưới 8 từ
  const khac = BANKS.filter((b) => !/^van12-ck2-(hn|hcm)\d{4}$/.test(b.id)).flatMap((b) => [{ id: b.id, psg: b.passages || {} }]), PSG = Object.assign({}, ...DE.map((b) => b.passages));
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn, dòng thơ của kho khác: ${s}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).filter((c) => /^(ngu-van|tieng-viet)-/.test(c)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), cuon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  assert.ok([10, 11, 12].every((k) => [1, 2].every((t) => cuon.some((x) => x.id === `ngu-van-${k}-tap-${t}`))), "OnUp-Book có Ngữ văn 10–12");
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), cuon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), cuon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  // ngữ liệu ngoài sách giáo khoa: tên văn bản người soạn viết, từng dòng thơ trích, tên ba bài thơ không có trong sách Ngữ văn 6–12
  const nv = cuon.filter((x) => /^ngu-van-/.test(x.id)).map((x) => " " + x.w.join(" ") + " "), coSach = (s) => nv.some((t) => t.includes(" " + khongDau(s).join(" ") + " "));
  assert.ok(coSach("Tây Tiến đoàn binh không mọc tóc") && coSach("Trong làn nắng ửng khói mơ tan"), "bước tìm trong sách nhận ra câu thơ có trong Ngữ văn 12, Ngữ văn 10");
  DE.forEach((b) => assert.ok(!coSach(tenVB(b.passages[KHUNG[b.id].doc.p])), `${b.id}: tên văn bản đọc hiểu có trong sách Ngữ văn`));
  Object.values(TRICH).flat().concat("Tống biệt hành", "Cuộc chia ly màu đỏ", "Nạn hữu chi thê thám giam", "Vợ người bạn tù").forEach((s) => assert.ok(!coSach(s), `câu thơ, bài thơ «${s}» có trong sách Ngữ văn`));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Ngữ văn, Tiếng Việt (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
let soThu = 0;
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); };
  const hong = (ham, b, re, f) => { const c = chep(b, f); assert.throws(() => ham(c), re, "tự thử phải báo " + re); soThu++; };
  const ki = (c) => c.passages["ck2-hn26-dau-day"], tt = (c) => c.passages["ck2-hcm26-sang-duong"], th = (c) => c.passages["ck2-hcm26-tien-dua"];
  // khung, thang chấm, lời dặn, độ dài, đề tài
  hong(soatKhung, hn, /điểm của câu/, (c) => { c.questions[2].pt = 0.5; }); hong(soatKhung, hn, /chủ đề/, (c) => { c.questions[4].topic = KI_; }); hong(soatKhung, hcm, /tổng bằng điểm/, (c) => { c.questions[3].rubric[0].p = 0.5; }); hong(soatKhung, hcm, /90 phút/, (c) => { c.minutes = 120; });
  hong(soatKhung, hcm, /không có mốc/, (c) => { const r = c.questions[5].rubric; r[0].p = 0.5; r[10].p = 0.25; }); hong(soatKhung, hn, /lời dặn thiếu/, (c) => { thay(c, "note", "Cuối học kì II Sở", "Năm sau Sở"); }); hong(soatKhung, hcm, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); }); hong(soatKhung, hn, /dàn ý có các phần/, (c) => { thay(c.questions[5], "x", "\n– Ý kiến trái chiều:", "\n– Mặt khác:"); });
  hong(soatKhung, hcm, /chữ, cần/, (c) => { tt(c).text += " " + tt(c).text; }); hong(soatKhung, hcm, /tên văn bản/, (c) => { thay(th(c), "title", " (Thâm Tâm)", ""); }); hong(deTai, hn, /lặp đề tài/, (c) => { ki(c).text += " Hãy là ánh sáng."; }); hong(deTai, hcm, /lặp đề tài/, (c) => { thay(tt(c), "text", "cổng chợ", "cổng bảo tàng"); });
  // đoạn kí: năm, thứ tự việc, dấu hiệu thể loại, chi tiết, câu nói, bài thơ, dẫn chứng
  hong(tinhLai, hn, /năm mở điểm bưu điện/, (c) => { thay(ki(c), "text", "từ năm 1998", "từ năm 1999"); }); hong(tinhLai, hn, /thứ tự các việc/, (c) => { thay(ki(c), "text", "Cuối tháng Mười một, bố", "Cuối tháng Mười hai, bố"); }); hong(tinhLai, hn, /ba phút, sáu cây số/, (c) => { thay(ki(c), "text", "mưa phùn, sáu cây số", "mưa phùn, tám cây số"); }); hong(tinhLai, hn, /sáu đoạn đánh số/, (c) => { thay(ki(c), "text", "\n(4) ", " "); });
  hong(tinhLai, hn, /tên thể loại/, (c) => { thay(c.questions[0].rubric[0], "c", "hồi kí", "phóng sự"); }); hong(tinhLai, hn, /tên thể loại không có ở lời dặn/, (c) => { thay(c, "note", "một đoạn kí", "một đoạn hồi kí"); }); hong(tinhLai, hn, /không có trong văn bản|ở đoạn \(3\)/, (c) => { thay(ki(c), "text", "Giờ ghi lại chuyện cũ", "Nay ghi lại chuyện cũ"); }); hong(tinhLai, hn, /không thấy câu văn của chi tiết/, (c) => { thay(ki(c), "text", "nắn nót, đánh số từng dòng", "nắn nót"); });
  hong(tinhLai, hn, /đúng thứ tự|không có trong văn bản/, (c) => { thay(ki(c), "text", "«Dạ, được.» – «Đủ tiền ăn không?» – «Dạ, đủ.»", "«Dạ, đủ.» – «Đủ tiền ăn không?» – «Dạ, được.»"); }); hong(tinhLai, hn, /đề bài hỏi đủ điều thang chấm/, (c) => { thay(c.questions[2], "q", ", và cho bạn thấy điều gì ở hai bố con", ""); }); hong(tinhLai, hn, /câu nói ở cuối đoạn \(5\)|không có trong văn bản/, (c) => { thay(c.questions[3], "q", "Nghe tiếng dạ", "Nghe giọng nói"); });
  hong(tinhLai, hn, /chép đúng từng dòng|không có trong văn bản/, (c) => { thay(c.questions[4], "q", "Chưa nói, lệ đã đầy", "Chưa nói, lệ đã rơi"); }); hong(tinhLai, hn, /không có trong văn bản/, (c) => { thay(c.questions[4], "x", "«Điều miệng không nói ra được»", "«Điều miệng không dám nói»"); }); hong(tinhLai, hn, /thiếu “chỉ 5,1% cha mẹ”/, (c) => { thay(c.questions[5], "x", "chỉ 5,1% cha mẹ", "chỉ 15% cha mẹ"); }); hong(tinhLai, hn, /từ ba cách ứng xử/, (c) => { thay(c.questions[5], "x", "\n+ Tập lắng nghe", " Tập lắng nghe"); });
  // bảng số liệu: từng dòng, tổng, trung bình, tốc độ, tỉ lệ, số nhắc lại ở lời văn, đề bài, gợi ý
  hong(tinhLai, hcm, /tính lại 201 người/, (c) => { thay(tt(c), "text", "140 người; trung bình", "141 người; trung bình"); }); hong(tinhLai, hcm, /tính lại 200 người, trung bình 15\.2 giây/, (c) => { thay(tt(c), "text", "trung bình 21 giây", "trung bình 22 giây"); }); hong(tinhLai, hcm, /không đọc được dòng bảng/, (c) => { thay(tt(c), "text", "20 người; trung bình 17 giây", "20 người, trung bình 17 giây"); }); hong(tinhLai, hcm, /là 1 m mỗi giây/, (c) => { thay(tt(c), "text", "rộng 18 mét", "rộng 15 mét"); });
  hong(tinhLai, hcm, /hơn mấy trong mười/, (c) => { thay(tt(c), "text", "hơn tám người", "hơn chín người"); }); hong(tinhLai, hcm, /đủ cho người chậm nhất/, (c) => { thay(tt(c), "text", "thành 30 giây", "thành 23 giây"); }); hong(tinhLai, hcm, /thiếu “3 145 người/, (c) => { thay(tt(c), "text", "3 145 người", "3 415 người"); }); hong(tinhLai, hcm, /số liệu ở đề bài/, (c) => { thay(c.questions[2], "q", "trung bình là 15 giây", "trung bình là 13 giây"); }); hong(tinhLai, hcm, /số liệu ở gợi ý/, (c) => { thay(c.questions[2], "x", "34 trong 40", "35 trong 40"); });
  hong(tinhLai, hcm, /tính cập nhật/, (c) => { thay(c.questions[3], "x", "đã hơn hai mươi năm", "đã hơn mười năm"); }); hong(tinhLai, hcm, /tên loại dữ liệu/, (c) => { c.questions[1].x += " Đó là dữ liệu sơ cấp."; }); hong(tinhLai, hcm, /bài mẫu/, (c) => { thay(c.questions[4], "x", "Với cả nghìn bạn, thế là đủ. ", "Với cả nghìn bạn, thế là đủ. ".repeat(5)); });
  // hai đoạn thơ, mức trần
  hong(tinhLai, hcm, /chép đúng từng dòng/, (c) => { thay(th(c), "text", "Chí nhớn chưa về", "Chí lớn chưa về"); }); hong(tinhLai, hcm, /năm sinh, năm mất/, (c) => { thay(th(c), "text", "1935 – 1971", "1935 – 1981"); }); hong(tinhLai, hcm, /không có trong văn bản/, (c) => { thay(c.questions[5], "x", "«trong mắt trong»", "«trong đôi mắt»"); });
  hong(tinhLai, hcm, /chủ ngữ của «Không giấu nổi»/, (c) => { thay(c.questions[5], "x", "còn nước mắt người vợ, vườn cây, chiếc nón «Không che được»", "còn người vợ «Không che được» nước mắt"); }); hong(tinhLai, hcm, /ý nào cũng cần dẫn thơ/, (c) => { thay(c.questions[5].rubric[4], "c", "; có dẫn thơ", ""); });
  hong(tinhLai, hcm, /nhiều nhất 2,5 điểm/, (c) => { thay(c.questions[5], "x", "thì sáu ý giống nhau", "thì ba ý giống nhau"); }); hong(tinhLai, hcm, /nhiều nhất 2,5 điểm/, (c) => { const r = c.questions[5].rubric; r[7].p = 0.25; r[8].p = 0.75; });
  // dò lộ: ý chính ở lời dặn, ở đề bài câu khác, ở gợi ý câu đứng trước
  const lo2 = (b, f) => { soThu++; return doLo(chep(b, f), KHOA[b.id]); };
  assert.deepEqual(lo2(hn, (c) => { thay(c, "note", "một đoạn kí", "một đoạn hồi kí"); }), ["lời dặn → #1: hồi kí"]); assert.deepEqual(lo2(hn, (c) => { c.questions[2].q += " Vì sao bố đi sáu cây số?"; }), ["#3 → #2: sáu cây số"]); assert.deepEqual(lo2(hn, (c) => { c.questions[2].x += " Bố nghe được cả giọng nói của con."; }), ["#3 → #4: giọng nói"]);
  assert.deepEqual(lo2(hcm, (c) => { c.questions[4].q += " Hãy nghĩ tới người đi chậm."; }), ["#5 → #1: đi chậm"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[2].x += " Số liệu ở nước Anh cũng vậy."; }), ["#3 → #4: nước Anh"]);
}
console.log(`${DE.length} đề, ${ALL.length} câu tự luận; đoạn kí ${soChu(boChuThich(DE[0].passages["ck2-hn26-dau-day"].text))} chữ, bảng số liệu tính lại khớp, hai đoạn thơ ${Object.values(TRICH).flat().length} dòng đúng bản đối chiếu, ${soTrich} chữ trích đối chiếu văn bản, ${soThu} lỗi tự thử đều bị bắt.`);
console.log("VAN12 DC2 OK");
