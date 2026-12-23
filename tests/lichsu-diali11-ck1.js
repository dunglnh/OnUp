// Kiểm tra ngân hàng Lịch sử 11 và Địa lí 11 cuối học kì I của Phiên N11-ck1-lichsu-diali (data/banks/11-lichsu.js, data/banks/11-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/lichsu-diali10-ck1.js (phần chung,
// phép tính trong lời giải, đề bài gần trùng, dò lộ) và tests/lichsu-diali11-ck2.js (biểu đồ tròn, biểu đồ đường, trục thời gian ngang). Số đề,
// số câu lấy từ danh mục.
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu
// đọc từ chữ của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp hoặc các ý tính được của câu đúng/sai 4 ý; câu tự
// luận so với thang chấm và bài gợi ý). Câu hỏi tên người, địa danh, năm, tên tổ chức, nguyên nhân: tra bảng TRA (đáp án, cụm chữ của sách in năm
// 2026 làm căn cứ; có OnUp-Book thì cụm đó phải có trong chữ của cuốn).
// Lịch sử (Bài 1–4, trọng tâm Bài 3–4): bảng sự kiện (câu sắp xếp), ba giai đoạn của chủ nghĩa tư bản, ba giai đoạn của chủ nghĩa xã hội, tỉ lệ của
// các nước xã hội chủ nghĩa trong thế giới, thuộc địa của Anh, GDP của Trung Quốc. Hình đọc lại bằng code: hai trục thời gian, biểu đồ cột hai dãy.
// Địa lí (Bài 1–13, trọng tâm Bài 9–13): GNI/người và nhóm nước, siêu đô thị, cơ cấu tuổi, chỉ số của EU, số thành viên của EU, dân số Đông Nam Á,
// xuất nhập khẩu, toạ độ thủ đô; lượng khí nhà kính, năng suất lúa, bình quân lúa, chi tiêu của khách du lịch. Hình đọc lại: biểu đồ đường, biểu
// đồ tròn, biểu đồ cột một dãy, lược đồ lưới có vĩ độ Nam, bảng bốn nơi.
// Rồi: phép tính viết trong lời giải, chữ (số, năm, thế kỉ, dấu thanh kiểu sách, không cấp huyện), lời dặn (X86), môn, lịch thi và phạm vi của
// ck1-l11, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài, tên phần, tên khu vực của sách, tách được ở Bài 2/3 của Lịch sử, Bài 7/9 của Địa lí
// cho kho giữa kì I), mỗi chủ đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, độ
// dài đáp án đúng, rút thử, đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu
// của các kho cùng nội dung và mọi kho lớp 11, không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1
// in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/lichsu-diali11-ck1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề, các bài của chủ đề, mục của mục lục (README của cuốn ở OnUp-Book) mà chủ đề ghi lại; tên chủ đề là tên mục đó hoặc tên rút gọn (mọi từ
   của chủ đề có trong tên mục, theo đúng thứ tự); KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; TRONG_TAM: các chủ đề của phần trọng
   tâm ghi ở lịch thi; RIENG: số câu riêng của đề ngẫu nhiên; TACH: hai bài kề chỗ tách cho kho giữa kì I; NHAC: các ý lời dặn phải có. */
const CHU_LS = ["Một số vấn đề chung về cách mạng tư sản", "Sự xác lập và phát triển của chủ nghĩa tư bản", "Sự hình thành Liên bang Cộng hoà xã hội chủ nghĩa Xô viết",
  "Chủ nghĩa xã hội từ sau Chiến tranh thế giới thứ hai đến nay"];
const CHU_DL = ["Một số vấn đề về kinh tế – xã hội thế giới", "Khu vực Mỹ La tinh", "Liên minh châu Âu (EU)", "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Đông Nam Á",
  "Kinh tế khu vực Đông Nam Á", "Hiệp hội các quốc gia Đông Nam Á (ASEAN)"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-11", ki: "ls", PHAM_VI: "Lịch sử: Bài 1–4, trọng tâm Bài 3–4.", RIENG: 13, TRONG_TAM: [2, 3],
    BAI: [[CHU_LS[0], [1], "Bài 1. " + CHU_LS[0]], [CHU_LS[1], [2], "Bài 2. " + CHU_LS[1]], [CHU_LS[2], [3], "Bài 3. " + CHU_LS[2]],
      [CHU_LS[3], [4], "Bài 4. Sự phát triển của chủ nghĩa xã hội từ sau Chiến tranh thế giới thứ hai đến nay"]],
    KHONG: {}, TACH: [2, 3], NHAC: ["Lịch sử 11, Bài 1–4", "(Bài 3–4)", "Đông Nam Á, Bài 5–6", "đề giữa kì II"] },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-11", ki: "dl", PHAM_VI: "Địa lí: Bài 1–13, trọng tâm Bài 9–13.", RIENG: 15, TRONG_TAM: [2, 3, 4, 5],
    BAI: [[CHU_DL[0], [1, 2, 4], "PHẦN MỘT. MỘT SỐ VẤN ĐỀ VỀ KINH TẾ – XÃ HỘI THẾ GIỚI"], [CHU_DL[1], [6, 7], CHU_DL[1]], [CHU_DL[2], [9], CHU_DL[2]],
      [CHU_DL[3], [11], "Bài 11. Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á"], [CHU_DL[4], [12], "Bài 12. " + CHU_DL[4]], [CHU_DL[5], [13], "Bài 13. " + CHU_DL[5]]],
    KHONG: { 3: /^Thực hành/, 5: /^Thực hành/, 8: /^Thực hành/, 10: /^Thực hành/ }, TACH: [7, 9],
    NHAC: ["Địa lí 11, Bài 1–13:", "(Bài 9–13)", "không có câu của các bài thực hành", "Một số câu cần máy tính cầm tay.", "Tây Nam Á (Bài 15–16)", "đề giữa kì II"] }
];
const CUOI = "xem đề cương của trường.";
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 11 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối học kì I lớp 11, phạm vi của kì thi ghi đúng số bài, bài trọng tâm; phần
// trọng tâm chiếm quá nửa số câu mỗi đề
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l11 ghi “" + m.PHAM_VI + "”");
    const [, tu, den, tu2, den2] = /Bài (\d+)–(\d+), trọng tâm Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]), tt = m.TRONG_TAM.flatMap((k) => m.BAI[k][1]);
    // các bài có chủ đề cùng các bài thực hành là đúng các bài của phạm vi
    assert.deepEqual(bai.concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b), Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở ck1-l11");
    assert.ok(tt.every((b) => b >= +tu2 && b <= +den2) && bai.filter((b) => b >= +tu2).every((b) => tt.includes(b)), m.ma + ": các bài trọng tâm thuộc chủ đề trọng tâm");
    assert.ok(sum(m.TRONG_TAM.map((k) => sum(m.M[m.BAI[k][0]]))) * 2 > m.pool.n, m.ma + ": phần trọng tâm quá nửa số câu mỗi đề");
    // kho giữa kì I (Lịch sử Bài 1–2, Địa lí Bài 1–7) dùng lại chữ chủ đề: không chủ đề nào có bài ở cả hai bên chỗ tách
    assert.ok(m.BAI.every((b) => b[1].every((k) => k <= m.TACH[0]) || b[1].every((k) => k >= m.TACH[1])), m.ma + ": chủ đề tách được giữa Bài " + m.TACH.join(" và Bài "));
  });
}
/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
// năm (viết liền, không ngăn hàng nghìn): soNam(s, "từ năm # đến") → [năm]
const soNam = (s, mau) => { const m = new RegExp(mau.split("#").map(escRe).join("(\\d{4})"), "u").exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(Number); };

/* ---------- bảng theo sách ----------
   TRA: mỗi dòng là [đề (ls1, ls2, lsr, dl1, dl2, dlr), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ (bỏ dấu, như chữ OCR)]. Lịch sử:
   SU_KIEN các sự kiện của câu sắp xếp [chữ nhận ra, năm, cách ghi trong lời giải]; GD_TBCN, GD_XHCN nét tiêu biểu của ba giai đoạn (Bài 2, 4);
   TI_LE_XHCN tỉ lệ (%) của các nước xã hội chủ nghĩa trong thế giới trước, sau Chiến tranh thế giới thứ hai (Bài 4, tr. 24). Địa lí: TUOI_MLT cơ cấu
   tuổi của Mỹ La tinh năm 2020 (Bảng 6.1); SIEU_DT siêu đô thị (triệu người, Bài 6); KT_2021 ba chỉ số của các trung tâm kinh tế (Bảng 9.2, tỉ
   USD); EU_NAM số thành viên (Bảng 9.1); DNA_2020 dân số Đông Nam Á (Bảng 11.1); XNK_2020 (Bảng 12.3, tỉ USD); TANG_GDP tốc độ tăng GDP của Đông Nam Á, thế giới (Bảng 12.1, %); THU_DO toạ độ thủ đô (độ; bắc, đông
   dương). Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ của cuốn. */
const TRA = [
  // ---- Lịch sử, Đề 1 ----
  ["ls1", "bốn phần năm sản lượng của cả châu Âu", "Khai thác than", ["san luong khai thac than o anh chiem 4 5 tong san luong than o chau au"]],
  ["ls1", "giai cấp tư sản ở Hà Lan và Anh dựa vào điều gì", "Tôn giáo cải cách", ["ngon co ton giao cai cach de tap hop quan chung", "dao tin lanh o ha lan thanh giao o anh"]],
  ["ls1", "vua nước Phổ lên ngôi Hoàng đế", "Cung điện Véc-xai ở Pháp", ["le dang quang hoang de nuoc duc thong nhat 1 1871 tai cung dien vec xai phap"]],
  ["ls1", "liên kết với nhau thành tổ chức độc quyền kiểu nào", "Tơ-rớt", ["cac ten xanh di ca o duc va phap to rot o my"]],
  ["ls1", "Nét mới nổi bật của chủ nghĩa tư bản hiện đại", "Tập đoàn tư nhân gắn chặt với nhà nước tư sản", ["su ket hop giua suc manh kinh te cua cac to chuc doc quyen tu nhan voi suc manh chinh tri cua nha nuoc tu san"]],
  ["ls1", "Quốc huy đầu tiên của Liên Xô", "Búa liềm trên quả địa cầu", ["hinh anh bua liem tren qua dia cau"]],
  ["ls1", "Khi mới thành lập, Liên Xô có bao nhiêu nước cộng hoà", "4 nước", ["khi moi thanh lap lien xo gom 4 nuoc cong hoa xo viet"]],
  ["ls1", "ra đời muộn nhất, vào năm 1949", "Cộng hoà Dân chủ Đức", ["cong hoa dan chu duc 1949"]],
  ["ls1", "phải đối mặt với chính sách nào của Mỹ", "Cấm vận kéo dài", ["chinh sach cam van cua my"]],
  ["ls1", "Hệ thống định vị vệ tinh", "Bắc Đẩu", ["he thong dinh vi ve tinh bac dau"]],
  ["ls1", "cũng bắt đầu đổi mới toàn diện từ năm 1986", "Lào", ["tu nam 1986 lao thuc hien duong loi doi moi toan dien"]],
  // ---- Lịch sử, Đề 2 ----
  ["ls2", "Nhà nước tư sản đầu tiên không nằm ở châu Âu", "Chiến tranh giành độc lập ở Bắc Mỹ", ["nha nuoc tu san dau tien o ngoai chau au"]],
  ["ls2", "đứng vững trên phạm vi thế giới từ khoảng thời gian nào", "Đầu những năm 70 của thế kỉ XIX", ["dau thap ki 70 cua the ki xix chu nghia tu ban duoc xac lap tren pham vi the gioi"]],
  ["ls2", "thành viên của nhóm G7", "Ca-na-đa", ["la my ca na da anh"]],
  ["ls2", "từng là thuộc địa của Bồ Đào Nha", "Bra-xin", []],
  ["ls2", "chạy đua chiếm thuộc địa vì lí do chính nào", "Cần thêm nguyên liệu, nhân công và nơi đầu tư", ["nhu cau ngay cang cao ve nguyen lieu va nhan cong", "thi truong thu loi nhuan va dau tu tu ban o nuoc ngoai"]],
  ["ls2", "sau khi Lê-nin qua đời", "Xta-lin", ["xta lin tiep tuc lanh dao cong cuoc xay dung va bao ve dat nuoc lien xo"]],
  ["ls2", "những nước cộng hoà đầu tiên hợp thành Liên Xô", "Bê-lô-rút-xi-a", ["nga u crai na be lo rut xi a va ngoai cap ca do"]],
  ["ls2", "Bức tường Béc-lin bị phá bỏ cuối năm 1989", "Nước Đức thống nhất trở lại", ["sap nhap cong hoa dan chu duc vao"]],
  ["ls2", "từ một làng chài nghèo", "Thâm Quyến", ["mot goc thanh pho tham quyen"]],
  ["ls2", "Miền Bắc Việt Nam đi lên chủ nghĩa xã hội", "Kháng chiến chống thực dân Pháp", ["dan phap thang loi nam 1954"]],
  ["ls2", "đóng góp ngày càng nhiều cho kinh tế Cu-ba", "Công nghệ sinh học", ["cong nghe sinh hoc khai thac dau khi"]],
  ["ls2", "vẫn giữ điều gì để thể hiện nét tốt đẹp", "Khám bệnh và đi học không mất tiền", ["he thong giao duc y te mien phi luon la uu tien hang dau cua chinh phu cu ba"]],
  // ---- Lịch sử, câu riêng ----
  ["lsr", "nguyên liệu chính mà 13 thuộc địa Bắc Mỹ cung cấp", "Bông và thuốc lá", ["la nguon cung cap nguyen lieu bong thuoc la"]],
  ["lsr", "Cuộc khủng hoảng nào nổ ra năm 1973", "Khủng hoảng dầu mỏ", ["tu cuoc khung hoang dau mo nam 1973 den nay"]],
  ["lsr", "đọc tuyên bố thành lập nước Cộng hoà Nhân dân Trung Hoa", "Mao Trạch Đông", ["mao trach dong tuyen bo thanh lap nuoc"]],
  ["lsr", "trở thành nhà nước dân chủ nhân dân ở Đông Âu", "Bun-ga-ri", ["cong hoa bun ga ri 1946"]],
  ["lsr", "quyền dân tộc tự quyết", "được tự chọn con đường phát triển của mình", ["su binh dang ve moi mat quyen dan toc tu quyet"]],
  // ---- Địa lí, Đề 1 ----
  ["dl1", "không trả nổi nợ nước ngoài", "Quỹ Tiền tệ Quốc tế (IMF)", ["ho tro tai chinh tam thoi cho cac nuoc thanh vien khi cac nuoc nay gap kho khan"]],
  ["dl1", "thuộc về an ninh truyền thống", "Xung đột vũ trang ở biên giới", ["an ninh chinh tri va quan su nhu chien tranh xung dot vu trang"]],
  ["dl1", "Một mẫu điện thoại được thiết kế ở Hoa Kỳ", "Các công ty đa quốc gia chia khâu sản xuất cho nhiều nước", ["cac cong ty da quoc gia co vai tro quan trong"]],
  ["dl1", "Kênh đào Pa-na-ma", "Thái Bình Dương và Đại Tây Dương", ["ngan nhat noi thai binh duong va dai tay duong"]],
  ["dl1", "Ngày 1 – 11 – 1993, hiệp ước nào có hiệu lực", "Hiệp ước Ma-xtrích", ["hiep uoc ma xtrich co hieu luc"]],
  ["dl1", "gồm những người đứng đầu nhà nước, chính phủ", "Hội đồng châu Âu", ["hoi dong chau au la co quan quyen luc cao nhat cua eu gom 27 nguyen thu cac nuoc thanh vien"]],
  ["dl1", "Hồ nước ngọt rộng nhất Đông Nam Á", "Cam-pu-chia", ["ho ton le sap cam pu chia la ho nuoc ngot lon nhat khu vuc"]],
  ["dl1", "trên các đảo và quần đảo của Đông Nam Á", "Người Mã Lai", ["nguoi ma lai la nhom dan toc lon nhat o khu vuc dong nam a hai dao"]],
  ["dl1", "bán nhiều gạo ra thị trường thế giới nhất", "Thái Lan và Việt Nam", ["thai lan va viet nam la hai nuoc xuat khau gao hang dau the gioi"]],
  ["dl1", "Vì sao ngành điện tử – tin học lớn nhanh", "Có lao động trẻ, lành nghề và vốn nước ngoài", ["nguon lao dong tre co trinh do ki thuat va thu hut dau tu nuoc ngoai"]],
  ["dl1", "Trụ sở của ASEAN", "Gia-các-ta", ["tru so cua asean tai gia cac ta"]],
  ["dl1", "Trên lá cờ ASEAN", "Hoà bình và ổn định", ["trung cho hoa binh va su on dinh"]],
  ["dl1", "ASEAN ra quyết định bằng đồng thuận", "Việc chỉ được thông qua khi không nước nào phản đối", ["tham van va ra quyet dinh bang dong thuan"]],
  // ---- Địa lí, Đề 2 ----
  ["dl2", "MERCOSUR là khối liên kết kinh tế", "Nam Mỹ", ["thi truong chung nam my mercosur"]],
  ["dl2", "Chỉ số phát triển con người (HDI)", "Sức khoẻ, học vấn, thu nhập", ["tren cac phuong dien suc khoe hoc van va thu nhap"]],
  ["dl2", "Chi-lê nổi tiếng thế giới", "Quặng đồng", ["dong chi le"]],
  ["dl2", "Vì sao GDP của nhiều nước Mỹ La tinh", "Kinh tế lệ thuộc nhiều vào vốn, thị trường bên ngoài", ["phu thuoc nhieu vao nuoc ngoai cung voi cac bat on ve chinh tri"]],
  ["dl2", "Vì sao văn hoá Mỹ La tinh đa dạng", "Văn hoá bản địa hoà trộn với văn hoá của người nhập cư", ["van hoa cua cac chung toc di dan toi my la tinh"]],
  ["dl2", "Tháng 1 – 2020, nước nào", "Vương quốc Anh", ["khoi eu vao thang 1 2020"]],
  ["dl2", "nằm ở Tây Nam Á mà vẫn là thành viên", "Cộng hoà Síp", ["vuc tay nam a nhung da gia nhap eu"]],
  ["dl2", "Nhiều hãng thời trang ở Tây Âu", "Tiền công rẻ, hàng qua lại không chịu thuế nhập khẩu", ["cac nuoc dong au to chuc san xuat det may"]],
  ["dl2", "muốn in thêm tiền để trả nợ", "Quyền phát hành tiền thuộc về ngân hàng chung của khối", ["ngan hang chung dong tien chung"]],
  ["dl2", "Kim loại nào dùng để hàn mạch điện", "Thiếc", ["thiec dung dau the gioi"]],
  ["dl2", "là siêu đô thị của Đông Nam Á", "Ma-ni-la", ["cac sieu do thi cua khu vuc bao gom ma ni la"]],
  ["dl2", "chiếm nhiều đất trồng nhất ở Ma-lai-xi-a", "Cọ dầu", ["co dau duoc trong nhieu o in do ne xi a va ma lai xi a"]],
  ["dl2", "trồng được nhiều cao su, cà phê, hồ tiêu", "Khí hậu nóng ẩm, đất feralit rộng", ["dat chu yeu la dat feralit o mien doi nui"]],
  ["dl2", "Các nước ASEAN lập ra AFTA", "Giảm thuế để hàng hoá dễ bán sang nhau", ["bo cac hang rao thue quan"]],
  ["dl2", "quyết định những vấn đề quan trọng nhất của cả khối", "Hội nghị Cấp cao", ["co quan hoach dinh chinh sach cao nhat cua asean"]],
  // ---- Địa lí, câu riêng ----
  ["dlr", "tiêu chuẩn Global GAP", "Cách sản xuất nông sản an toàn", ["thuc hanh san xuat nong nghiep tot global gap"]],
  ["dlr", "cả khối EU còn là thành viên của nhóm nào", "G20", ["la thanh vien va co dong gop quan trong trong wto asem"]],
  ["dlr", "nhiều người sống nhất trên mỗi ki-lô-mét vuông", "Xin-ga-po", ["xin ga po la nuoc co mat do dan so cao nhat 8 019"]],
  ["dlr", "Vì sao sông ở phần hải đảo", "Đảo hẹp, núi nằm gần biển", ["song thuong ngan va co"]],
  ["dlr", "Hành lang kinh tế Đông – Tây", "Lào, Thái Lan, Mi-an-ma", ["ket noi viet nam lao thai lan mi an ma"]],
  ["dlr", "chuyển mạnh sang nuôi tôm, nuôi cá", "Cá ngoài biển ít dần mà nhu cầu lại tăng", ["suy giam nguon tai nguyen thuy san la thach thuc lon"]],
  ["dlr", "thành viên thứ 11 của ASEAN", "Đông Ti-mo", ["nap dong ti mo vao"]],
  ["dlr", "tranh cãi về việc sửa luật bầu cử", "Không can thiệp việc nội bộ của nhau", ["khong can thiep vao cong viec noi bo"]]
];
const SU_KIEN = [
  ["Đại hội Xô viết toàn Nga lập ra chính quyền", 1917.8, "tháng 11 – 1917"], ["Quân đội nước ngoài can thiệp vào Nga bị đánh bại", 1921, "năm 1921"], ["thông qua Hiệp ước Liên bang", 1922.9, "cuối năm 1922"], ["bản Hiến pháp đầu tiên", 1924, "tháng 1 – 1924"],
  ["Cách mạng công nghiệp bắt đầu", 1760, "những năm 60 của thế kỉ XVIII"], ["Mỹ La-tinh giành độc lập", 1825, "nửa đầu thế kỉ XIX"], ["Nhóm G7 được thành lập", 1976, "năm 1976"], ["Chiếm lấy phố Uôn", 2011, "năm 2011"]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const GD_TBCN = { "(1)": [/xưởng dệt nhỏ ganh đua/], "(2)": [/hãng dầu mua lại gần hết các hãng khác/], "(3)": [/rô-bốt/, /trí tuệ nhân tạo/] };
const GD_XHCN = { "(1)": [/Liên Xô là nước duy nhất/], "(2)": [/Đông Âu vừa lập ra chính quyền dân chủ nhân dân/, /Cách mạng Cu-ba vừa thành công/], "(3)": [/Một số nước kiên trì con đường này và tiến hành đổi mới/] };
const TI_LE_XHCN = { "Diện tích": { Trước: 17, Sau: 25 }, "Dân số": { Trước: 9, Sau: 35 }, "Công nghiệp": { Trước: 7, Sau: 30 } };
const TUOI_MLT = { "Dưới 15": 23.9, "15 – 64": 67.2, "Từ 65": 8.9 };
const SIEU_DT = { "Xao Pao-lô": 22, "Mê-hi-cô Xi-ti": 21.8, "Bu-ê-nốt Ai-rét": 15.2, "Ri-ô đê Gia-nê-rô": 13.5, "Bô-gô-ta": 11, "Li-ma": 10.7 };
const KT_2021 = { EU: { gdp: 17177.4, dauTu: 687.1, xk: 8670.6 }, "Hoa Kỳ": { gdp: 23315.1, dauTu: 421.8, xk: 2539.6 }, "Trung Quốc": { gdp: 17734.1, dauTu: 128, xk: 3553.5 }, "Nhật Bản": { gdp: 4940.9, dauTu: 149.9, xk: 910.5 } }, THE_GIOI_2021 = { gdp: 96513.1, dauTu: 2120.2, xk: 27876.8 };
const EU_NAM = { 1957: 6, 1995: 15, 2004: 25, 2013: 28, 2021: 27 };
const DNA_2020 = { dan: 668.4, tang: 1.1 }, XNK_2020 = { xk: 1676.3, nk: 1526.6 }, TANG_GDP = { 2000: [7, 4.5], 2010: [7.8, 4.5], 2019: [4.5, 2.6], 2020: [-1.1, -3.3] };
const THU_DO = { "Hà Nội": [21, 105.8], "Băng Cốc": [13.8, 100.5], "Gia-các-ta": [-6.2, 106.8], "Ma-ni-la": [14.6, 121] };
const SACH_CO = {
  lichsu: ["gap 12 lan thuoc dia cua duc va 3 lan thuoc dia cua phap", "chiem khoang 17 dien tich 9 dan so va 7 san", "35 dan so va 30 gia tri", "da tang tu 367 9 ti nhan dan te", "len hon 114 nghin ti nhan dan te 2021", "nhom g7 duoc sang lap nam 1976",
    "thang 1 1924 ban hien phap dau tien cua lien xo duoc thong qua", "chong thu trong giac ngoai 1918 1921", "phong trao chiem lay pho uon 2011"],
  diali: ["xao pao lo 22 0 trieu me hi co xi ti 21 8 trieu bu e not ai ret", "khoang 25 tong tri gia xuat nhap khau cua toan khu vuc", "thu hut khoang 10 tong luong khach du lich toan cau", "500 ti usd len 630 ti usd",
    "hau het cac quoc gia trong khu vuc deu co tri gia xuat khau lon hon tri gia nhap khau xuat sieu"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  const bo = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), t = " " + bo(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  SACH_CO[m.ma].concat(TRA.filter((r) => r[0].startsWith(m.ki)).flatMap((r) => r[3])).forEach((c) => { assert.equal(c, bo(c), "cụm của sách viết không dấu: " + c); assert.ok(t.includes(" " + c + " "), m.sach + ": chữ của sách không có “" + c + "”"); });
});

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { t: m[2], x: +a.x, y: +a.y, b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const doan = (svg, loc = () => true) => tags(svg, "line").filter(loc).map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2, stroke: l.stroke, dash: l["stroke-dasharray"] || "" }));
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const kcDoan = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return kc(p, [a[0] + t * dx, a[1] + t * dy]); };
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const xong = (svg, at, v) => { chuHinh(svg, at); daDoc.add(svg); return v; };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
// thang đo thẳng đều từ các cặp [vị trí, giá trị]: hàm đổi vị trí ra giá trị; mọi nhãn phải đặt đúng vạch (lệch dưới 0,1 đơn vị vẽ)
const thang = (P, viec) => { const s = [...P].sort((a, b) => a[1] - b[1]), a = s[0], b = s[s.length - 1], k = (b[1] - a[1]) / (b[0] - a[0]);
  assert.ok(s.length >= 3 && Number.isFinite(k) && k !== 0, viec + ": có từ ba nhãn"); s.forEach((p) => assert.ok(Math.abs(p[0] - (a[0] + (p[1] - a[1]) / k)) < 0.11, viec + ": nhãn " + p[1] + " không đặt đúng vạch"));
  const f = (x) => a[1] + (x - a[0]) * k; f.moi = Math.abs(k); return f; };

/* Trục thời gian nằm ngang (mũi tên ở đầu phải): mỗi mốc một vạch dọc cắt trục, chữ của mốc ngay dưới vạch; giữa hai vạch kề nhau (và từ đầu trục đến
   vạch thứ nhất) có một nhãn “(k)”. Trả về các giai đoạn theo thứ tự thời gian: [{ k: "(k)", tu, den }] (tu là null ở giai đoạn đầu). */
const docTruc = (svg, at) => {
  const T = texts(svg), L = doan(svg), tr = mot(L.filter((l) => l.y1 === l.y2), at + ": trục ngang"), mui = diem(mot(tags(svg, "polygon"), at + ": mũi tên của trục").points);
  assert.ok(Math.max(...mui.map((p) => p[0])) > tr.x2 && mui.some((p) => p[1] === tr.y1), at + ": mũi tên ở đầu phải của trục");
  const moc = L.filter((l) => l.x1 === l.x2).sort((a, b) => a.x1 - b.x1).map((l) => { assert.ok(l.y1 < tr.y1 && l.y2 > tr.y1 && l.x1 > tr.x1 && l.x1 < tr.x2, at + ": vạch cắt trục");
    return { x: l.x1, nhan: mot(T.filter((t) => t.anchor !== "start" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2), at + ": chữ dưới mỗi vạch").t }; });
  const X = [tr.x1, ...moc.map((m) => m.x)], ra = X.slice(1).map((x, i) => ({ k: mot(T.filter((t) => /^\(\d\)$/.test(t.t) && t.y < tr.y1 && Math.abs(t.x - (X[i] + x) / 2) < 0.11), at + ": nhãn ở giữa hai mốc").t, tu: i ? moc[i - 1].nhan : null, den: moc[i].nhan }));
  assert.equal(T.length, 2 * ra.length, at + ": mọi chữ là nhãn của mốc hay của giai đoạn"); return xong(svg, at, ra);
};
// trục số của biểu đồ cột, biểu đồ đường: số ở đầu trái mỗi đường lưới, số 0 ở đường đáy, đơn vị ở trên cùng; trả về { T, day, f }
const trucSo = (svg, donVi, at) => {
  const T = texts(svg), lu = doan(svg, (l) => l.stroke === "line"), day = Math.max(...lu.map((l) => l.y1)), x0 = Math.min(...lu.map((l) => l.x1));
  const f = thang(lu.map((l) => [l.y1, val(mot(T.filter((t) => t.anchor === "end" && t.x < x0 && Math.abs(t.y - 5 - l.y1) < 0.11), at + ": số của đường lưới").t)]), at + ": trục số");
  assert.ok(Math.abs(f(day)) < 1e-9 && T.some((t) => t.t === donVi && t.y < Math.min(...lu.map((l) => l.y1))), at + ": số 0 ở đường đáy, trục ghi đơn vị"); return { T, day, f };
};
/* Biểu đồ cột một hay hai dãy: mỗi cột một số ở trong cột, ngay dưới đỉnh; tên nhóm (năm hoặc tên) ở dưới nhóm cột; hai dãy thì ô chú giải ở dưới cùng
   màu cột, tên bên phải. Trả về { tên nhóm: giá trị } hay { tên nhóm: { tên dãy: giá trị } }. */
const docCot = (svg, donVi, at) => {
  const { T, day, f } = trucSo(svg, donVi, at), hcn = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill })), cot = hcn.filter((r) => r.y <= day);
  const cg = hcn.filter((r) => r.y > day).map((r) => ({ fill: r.fill, ten: mot(T.filter((t) => t.anchor === "start" && t.x > r.x + r.w && t.x < r.x + r.w + 12 && t.y > r.y && t.y <= r.y + r.h), at + ": tên ở chú giải").t }));
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, at + ": mỗi dãy một màu"); const nhom = T.filter((t) => t.anchor === "middle" && t.y > day), ra = {};
  cot.forEach((r) => { const cx = r.x + r.w / 2, t = mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - cx) < 0.11 && Math.abs(t.y - (r.y + 17)) < 0.11), at + ": số ở đầu cột"), v = val(t.t), h = hopChu(t);
    assert.ok(Math.abs(r.y + r.h - day) < 0.11 && Math.abs(f(r.y) - v) <= 0.06 * f.moi, at + ": số " + v + " khớp bề cao cột"); assert.ok(h[0] >= r.x && h[2] <= r.x + r.w && h[3] <= r.y + r.h, at + ": số " + v + " nằm trong cột");
    const n = [...nhom].sort((a, b) => Math.abs(a.x - cx) - Math.abs(b.x - cx))[0].t;
    if (!cg.length) { assert.ok(!(n in ra), at + ": mỗi nhóm một cột"); ra[n] = v; return; }
    const d = mot(cg.filter((c) => c.fill === r.fill), at + ": màu cột có trong chú giải").ten; ra[n] = ra[n] || {}; assert.ok(!(d in ra[n]), at + ": mỗi nhóm một cột của mỗi dãy"); ra[n][d] = v; });
  assert.equal(Object.keys(ra).length, nhom.length, at + ": tên nhóm nào cũng có cột"); if (cg.length) Object.values(ra).forEach((g) => assert.deepEqual(Object.keys(g).sort(), cg.map((c) => c.ten).sort(), at + ": nhóm nào cũng đủ các dãy"));
  return xong(svg, at, ra);
};
/* Biểu đồ đường một dãy: năm ở dưới, cách đều; mỗi năm một chấm nằm trên đường gấp khúc, số ghi cạnh chấm, không bị đường cắt qua. Trả về { năm: giá trị }. */
const docDuong = (svg, donVi, at) => {
  const { T, day, f } = trucSo(svg, donVi, at), X = thang(T.filter((t) => /^\d{4}$/.test(t.t) && t.y > day).map((t) => [t.x, +t.t]), at + ": trục năm"), P = diem(mot(tags(svg, "polyline"), at + ": một đường").points), ra = {};
  assert.deepEqual(tags(svg, "circle").map((c) => [+c.cx, +c.cy]), P, at + ": chấm ở mỗi điểm của đường"); const S = T.filter((t) => t.anchor === "middle" && t.y <= day);
  assert.equal(S.length, P.length, at + ": mỗi chấm một số");
  P.forEach((p) => { const t = [...S].sort((a, b) => kc([a.x, a.y - 5], p) - kc([b.x, b.y - 5], p))[0], v = val(t.t), n = X(p[0]), h = hopChu(t);
    assert.ok(Number.isInteger(Math.round(n * 1000) / 1000) && kc([t.x, t.y - 5], p) < 24 && Math.abs(f(p[1]) - v) <= 0.06 * f.moi, at + ": số " + v + " khớp vị trí của chấm"); ra[Math.round(n)] = v;
    P.slice(1).forEach((q, i) => { for (let k = 0; k <= 60; k++) { const x = P[i][0] + ((q[0] - P[i][0]) * k) / 60, y = P[i][1] + ((q[1] - P[i][1]) * k) / 60; assert.ok(x < h[0] + 1 || x > h[2] - 1 || y < h[1] + 1 || y > h[3] - 1, at + ": đường cắt qua số " + v); } }); });
  assert.equal(Object.keys(ra).length, P.length, at + ": mỗi năm một chấm"); return xong(svg, at, ra);
};
/* Biểu đồ tròn: mỗi phần là một hình quạt có số phần trăm ở trong, màu có trong chú giải; dưới mỗi hình tròn ghi “Năm …”. Trả về { năm: { tên: % } }. */
const docTron = (svg, at) => {
  const T = texts(svg), cg = tags(svg, "rect").map((r) => ({ fill: r.fill, ten: mot(T.filter((t) => t.anchor === "start" && t.x > +r.x + +r.width && t.x < +r.x + +r.width + 12 && Math.abs(t.y - (+r.y + 13)) < 0.11), at + ": tên ở chú giải").t })), hinh = {}, ra = {};
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, at + ": mỗi ô chú giải một màu"); const goc = (c, p) => (Math.atan2(p[1] - c[1], p[0] - c[0]) * 180) / Math.PI, vong = (a) => ((a % 360) + 360) % 360;
  tags(svg, "path").forEach((p) => { const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(p.d); assert.ok(m, at + ": phần của biểu đồ là một hình quạt: " + p.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number), c = [cx, cy], a0 = goc(c, [x0, y0]), d = vong(goc(c, [x1, y1]) - a0); assert.ok(r === r2 && Math.abs(kc(c, [x0, y0]) - r) < 0.15 && Math.abs(kc(c, [x1, y1]) - r) < 0.15 && lon === (d > 180 ? 1 : 0), at + ": hai đầu cung nằm trên đường tròn");
    const ten_ = mot(cg.filter((g) => g.fill === p.fill), at + ": màu của phần có trong chú giải").ten, v = val(mot(T.filter((t) => /^\d+(?:,\d+)?%$/.test(t.t) && kc([t.x, t.y - 5], c) < r && vong(goc(c, [t.x, t.y - 5]) - a0) < d), at + ": một số phần trăm ở trong phần " + ten_).t.slice(0, -1));
    assert.ok(Math.abs(d / 3.6 - v) < 0.3, at + ": góc của phần “" + ten_ + "” khớp " + v + "%"); const k = cx + "," + cy; (hinh[k] = hinh[k] || { c, r, phan: [] }).phan.push({ ten: ten_, v, a0, d }); });
  Object.values(hinh).forEach((h) => { assert.ok(gan(sum(h.phan.map((p) => p.v)), 100) && h.phan.every((p, i) => { const s = h.phan[(i + 1) % h.phan.length]; return Math.abs(((s.a0 - p.a0 - p.d) % 360 + 540) % 360 - 180) < 0.5; }), at + ": các phần nối nhau, đủ 100%");
    ra[mot(T.filter((t) => /^Năm \d{4}$/.test(t.t) && Math.abs(t.x - h.c[0]) < 0.11 && t.y > h.c[1] + h.r), at + ": năm ở dưới hình tròn").t.slice(4)] = Object.fromEntries(h.phan.map((p) => [p.ten, p.v])); assert.deepEqual(h.phan.map((p) => p.ten).sort(), cg.map((c) => c.ten).sort(), at + ": hình nào cũng đủ các phần"); });
  return xong(svg, at, ra);
};
/* Lược đồ lưới: kinh tuyến (nét đứt dọc màu muted, “k°Đ” ở dưới), vĩ tuyến (nét đứt ngang, “k°B”, “0°”, “k°N” bên trái), mỗi nơi một chấm có nhãn “(k)” ngay
   bên cạnh hay ngay trên, không đường lưới nào cắt qua nhãn. Trả về { "(k)": [vĩ độ, kinh độ] } (bắc, đông dương). */
const docLuocDo = (svg, at) => {
  const T = texts(svg), L = doan(svg, (l) => l.stroke === "muted" && l["stroke-dasharray"]), doc = L.filter((l) => l.x1 === l.x2), ngang = L.filter((l) => l.y1 === l.y2), ra = {}, vi = (s) => (s === "0°" ? 0 : parseInt(s, 10) * (s.endsWith("N") ? -1 : 1));
  const X = thang(doc.map((l) => [l.x1, parseInt(mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2 && /^\d+°Đ$/.test(t.t)), at + ": số độ của kinh tuyến").t, 10)]), at + ": kinh tuyến");
  const Y = thang(ngang.map((l) => [l.y1, vi(mot(T.filter((t) => t.anchor === "end" && Math.abs(t.y - 5 - l.y1) < 0.11 && t.x < l.x1 && /^(?:\d+°[BN]|0°)$/.test(t.t)), at + ": số độ của vĩ tuyến").t)]), at + ": vĩ tuyến");
  assert.ok(X(doc[1].x1) > X(doc[0].x1) && Y(10) > Y(100), at + ": kinh độ tăng sang phải, vĩ độ tăng lên trên");
  tags(svg, "circle").forEach((c) => { const t = mot(T.filter((t) => /^\(\d\)$/.test(t.t) && (t.anchor === "middle" ? Math.abs(t.x - +c.cx) < 0.11 && Math.abs(t.y + 10 - +c.cy) < 0.11 : Math.abs(+c.cx + (t.anchor === "end" ? -8 : 8) - t.x) < 0.11 && Math.abs(t.y - 5 - +c.cy) < 0.11)), at + ": nhãn của mỗi chấm"), h = hopChu(t);
    assert.ok(doc.every((l) => l.x1 < h[0] || l.x1 > h[2]) && ngang.every((l) => l.y1 < h[1] || l.y1 > h[3]), at + ": đường lưới cắt qua nhãn " + t.t); ra[t.t] = [Y(+c.cy), X(+c.cx)]; });
  return xong(svg, at, ra);
};
/* Bảng: khung là hình chữ nhật, đường kẻ dọc và ngang chia ô; mỗi ô có chữ nằm trọn trong ô. Trả về mảng các hàng, mỗi ô ghép các dòng chữ. */
const docBang = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung bảng"), L = doan(svg), Y = [+k.y, ...L.filter((l) => l.y1 === l.y2).map((l) => l.y1), +k.y + +k.height].sort((a, b) => a - b), X = [+k.x, ...L.filter((l) => l.x1 === l.x2).map((l) => l.x1), +k.x + +k.width].sort((a, b) => a - b), T = texts(svg);
  const o = (t) => { const h = hopChu(t), i = Y.findIndex((y) => y > t.y) - 1, j = X.findIndex((x) => x > t.x) - 1; assert.ok(h[0] >= X[j] - 0.5 && h[2] <= X[j + 1] + 0.5, at + ": chữ “" + t.t + "” nằm trong ô"); return [i, j]; };
  const ra = Y.slice(1).map(() => X.slice(1).map(() => [])); T.forEach((t) => { const [i, j] = o(t); ra[i][j].push(t); });
  assert.ok(ra.every((h) => h.every((c) => c.length)), at + ": ô nào cũng có chữ"); return xong(svg, at, ra.map((h) => h.map((c) => c.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "))));
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: ls1, ls2, lsr (Lịch sử Đề 1, Đề 2, câu riêng), dl1, dl2, dlr (Địa lí); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => o.toLowerCase() === String(chu_).toLowerCase()), "lựa chọn “" + chu_ + "”");
// xét từng lựa chọn bằng số đọc được: luat là các cặp [mẫu chữ, hàm trả đúng hay sai]; mỗi lựa chọn hợp đúng một mẫu, đúng một lựa chọn đúng
const xet = (q, luat) => mot(q.o.filter((o) => { const [r, f] = mot(luat.filter(([r]) => r.test(o)), "mẫu xét “" + o + "”"); return f(r.exec(o)); }), "lựa chọn đúng");
const theoThoiGian = (q) => { q.o.forEach((o) => coX(q, suKien(o)[2])); assert.equal(new Set(q.o.map((o) => suKien(o)[1])).size, q.o.length, "mỗi sự kiện một thời điểm"); return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]); };
// câu hỏi giai đoạn (k) trên trục thời gian: mỗi lựa chọn là nét của đúng một giai đoạn ở bảng
const theoGiaiDoan = (q, B) => { const k = /giai đoạn (\(\d\))\?$/.exec(q.q)[1], cua_ = (o) => mot(Object.keys(B).filter((g) => B[g].some((r) => r.test(o))), "giai đoạn của “" + o + "”"); return mot(q.o.filter((o) => cua_(o) === k), "nét của giai đoạn " + k); };
const lonNhat = (h) => Object.keys(h).sort((a, b) => h[b] - h[a])[0];
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => luaChon(q, dung) })).concat([
  // ---- Lịch sử, Đề 1 ----
  { id: "ls1", has: "Năm 1914, thuộc địa của Anh rộng", right: (q) => { const [a, p, d] = so(q.q, "rộng # triệu km², gấp # lần thuộc địa của Pháp và gấp # lần thuộc địa của Đức"); assert.deepEqual([a, p, d], [33, 3, 12], "số liệu theo sách, Bài 2"); return a / p - a / d; } },
  { id: "ls1", has: "Trục thời gian chia lịch sử chủ nghĩa tư bản", right: (q) => { assert.deepEqual(docTruc(q.svg, "trục chủ nghĩa tư bản").map((g) => [g.k, g.tu, g.den]), [["(1)", null, "Cuối thế kỉ XIX"], ["(2)", "Cuối thế kỉ XIX", "1945"], ["(3)", "1945", "Nay"]]); return theoGiaiDoan(q, GD_TBCN); } },
  { id: "ls1", has: "Hãy xếp bốn sự kiện trên con đường ra đời của Liên Xô", right: theoThoiGian },
  { id: "ls1", has: "Lớp bạn làm dự án “Đất nước đổi mới", essay: (q) => { const [, a] = /a\) (.*?) b\) /.exec(q.x); assert.equal(a.split("?").length - 1, 3, "ba câu hỏi phỏng vấn"); assert.ok(/Viết ba câu hỏi/.test(q.q) && a.includes("năm 1986") && /đổi mới/.test(a)); coThang(q, "mỗi câu 0,25 điểm", "mỗi loại 0,25 điểm"); assert.equal(q.rubric[0].p, 0.75); assert.equal(q.rubric[1].p, 0.5); } },
  // ---- Lịch sử, Đề 2 ----
  { id: "ls2", has: "Biểu đồ cho biết tỉ lệ của các nước xã hội chủ nghĩa", right: (q) => { const h = docCot(q.svg, "%", "biểu đồ tỉ lệ"); assert.deepEqual(h, TI_LE_XHCN); const lan = Object.fromEntries(Object.entries(h).map(([k, v]) => [k, v.Sau / v.Trước])); coX(q, ...Object.values(lan).map((x) => "khoảng " + vn(x, 1) + " lần"), ...Object.values(h).map((v) => `từ ${v.Trước}% lên ${v.Sau}%`));
    return xet(q, [[/^Sản lượng công nghiệp là chỉ số tăng gấp nhiều lần nhất$/, () => lonNhat(lan) === "Công nghiệp"], [/^Diện tích là chỉ số tăng gấp nhiều lần nhất/, () => lonNhat(lan) === "Diện tích"], [/dân số chiếm chưa tới một phần tư$/, () => h["Dân số"].Sau < 25], [/^Cả ba chỉ số đều tăng đúng gấp đôi$/, () => Object.values(lan).every((x) => gan(x, 2))]]); } },
  { id: "ls2", has: "chỉ chiếm khoảng 1% số xí nghiệp", right: (q) => { coX(q, "99% còn lại", "chưa đến một phần tư"); return luaChon(q, "Sản xuất dồn về tay một số ít hãng lớn"); } },
  { id: "ls2", has: "Liên Xô, Trung Quốc và Việt Nam đều gặp khó khăn về kinh tế", essay: (q) => { coThang(q, "Liên Xô tan rã", "mỗi ý 0,25 điểm"); coX(q, "cuối năm 1991", "Đảng vẫn lãnh đạo"); } },
  // ---- Lịch sử, câu riêng ----
  { id: "lsr", has: "Hãy xếp bốn sự kiện sau từ sớm nhất đến muộn nhất", right: theoThoiGian },
  { id: "lsr", has: "Trục thời gian từ năm 1917 chia lịch sử", right: (q) => { assert.deepEqual(docTruc(q.svg, "trục chủ nghĩa xã hội").map((g) => [g.k, g.tu, g.den]), [["(1)", null, "1945"], ["(2)", "1945", "1991"], ["(3)", "1991", "Nay"]]); return theoGiaiDoan(q, GD_XHCN); } },
  { id: "lsr", has: "GDP của Trung Quốc năm 1978", right: (q) => { const [a, b] = so(q.q, "là # tỉ nhân dân tệ, năm 2021 là khoảng # nghìn tỉ nhân dân tệ"); assert.deepEqual([a, b], [367.9, 114], "số liệu theo sách, Bài 4"); assert.ok(/đến hàng chục/.test(q.q)); return Math.round((b * 1000) / a / 10) * 10; } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "GNI/người của nước P hiện là", right: (q) => { const [p, n_, r] = so(q.q, "hiện là # USD, cứ # năm lại tăng gấp đôi; của nước R hiện là # USD"), k = Math.log2(r / p); assert.ok(Number.isInteger(k) && k > 1, "đủ số lần gấp đôi"); return n_ * k; } },
  { id: "dl1", has: "nói về dân cư và đô thị ở Mỹ La tinh", right: (q) => { assert.ok(gan(sum(Object.values(TUOI_MLT)), 100)); coX(q, `khoảng ${Math.round(TUOI_MLT["Dưới 15"])}%`, `khoảng ${Math.round(TUOI_MLT["Từ 65"])}%`, "hai phần ba số dân"); assert.ok(Math.abs(TUOI_MLT["15 – 64"] - 200 / 3) < 1); return [null, TUOI_MLT["Từ 65"] > TUOI_MLT["Dưới 15"], null, TUOI_MLT["15 – 64"] > 60]; } },
  { id: "dl1", has: "tốc độ tăng GDP của nước K ở Nam Mỹ", right: (q) => { const h = docDuong(q.svg, "%", "tốc độ tăng GDP"), nam = Object.keys(h).map(Number), G = {}; let g = 100; nam.forEach((n_) => { g *= 1 + h[n_] / 100; G[n_] = g; }); assert.equal(nam.length, 5); coX(q, `Năm 2014, tốc độ tăng là ${vn(h[2014])}%`);
    return xet(q, [[/^GDP năm (\d{4}) vẫn lớn hơn GDP năm (\d{4})$/, (m) => G[m[1]] > G[m[2]]], [/^GDP giảm liên tục từ năm (\d{4}) đến năm (\d{4})$/, (m) => nam.filter((n_) => n_ > +m[1] && n_ <= +m[2]).every((n_) => G[n_] < G[n_ - 1])], [/^GDP năm (\d{4}) nhỏ nhất trong cả năm năm$/, (m) => nam.every((n_) => G[n_] >= G[m[1]])],
      [/^Đến năm (\d{4}), GDP mới bắt đầu tăng trở lại$/, (m) => nam.some((n_) => n_ < +m[1] && h[n_] <= 0)]]); } },
  { id: "dl1", has: "vị thế của EU trong kinh tế thế giới năm 2021", right: (q) => { const thu = (k) => Object.keys(KT_2021).sort((a, b) => KT_2021[b][k] - KT_2021[a][k]); coX(q, `khoảng ${Math.round((KT_2021.EU.xk / THE_GIOI_2021.xk) * 100)}%`, "EU đứng thứ ba"); assert.equal(thu("gdp").indexOf("EU"), 2, "GDP của EU đứng thứ ba"); assert.equal(thu("dauTu")[0], "EU", "EU đầu tư ra nước ngoài nhiều nhất");
    return [thu("xk")[0] === "EU", thu("gdp")[0] === "EU", thu("dauTu")[0] !== "EU", null]; } },
  { id: "dl1", has: "Thoả thuận Xanh đặt mục tiêu", right: (q) => { const [g] = so(q.q, "giảm ít nhất #%"), [t] = so(q.q, "các nước này thải # tỉ tấn"); assert.equal(g, 55, "mục tiêu theo sách, Bài 9"); return (t * (100 - g)) / 100; } },
  { id: "dl1", has: "tỉ lệ tăng tự nhiên là 1,1%", right: (q) => { const [d, t] = so(q.q, "có # triệu người, tỉ lệ tăng tự nhiên là #%"); assert.deepEqual([d, t], [DNA_2020.dan, DNA_2020.tang]); assert.ok(/đến một chữ số thập phân/.test(q.q)); return Math.round(((d * t) / 100) * 10) / 10; } },
  { id: "dl1", has: "Biểu đồ cho biết cơ cấu GDP của một nước Đông Nam Á", right: (q) => { const h = docTron(q.svg, "cơ cấu GDP"), [d, c] = Object.keys(h).sort(), A = h[d], B = h[c], nn = "Nông, lâm, thuỷ sản"; coX(q, `từ ${A["Dịch vụ"]}% lên ${B["Dịch vụ"]}%`, `từ ${A[nn]}% xuống ${B[nn]}%`);
    // biểu đồ chỉ có tỉ trọng, không có giá trị: không rút ra được ngành nào làm ra nhiều hay ít của cải hơn trước
    return xet(q, [[/^Dịch vụ đã đóng góp hơn một nửa GDP$/, () => B["Dịch vụ"] > 50], [/^Nông nghiệp làm ra ít của cải hơn trước$/, () => false], [/^Công nghiệp luôn chiếm tỉ trọng lớn nhất$/, () => [A, B].every((x) => lonNhat(x) === "Công nghiệp, xây dựng")], [/^Ba ngành có tỉ trọng gần bằng nhau$/, () => [A, B].some((x) => Math.max(...Object.values(x)) - Math.min(...Object.values(x)) < 8)]]); } },
  { id: "dl1", has: "năm 2015 đón 8 triệu lượt khách quốc tế", essay: (q) => { const [k1, t1] = so(q.q, "năm 2015 đón # triệu lượt khách quốc tế, thu được # tỉ USD"), [k2, t2] = so(q.q, "năm 2019 đón # triệu lượt, thu được # tỉ USD"), c1 = (t1 * 1000) / k1, c2 = (t2 * 1000) / k2; coThang(q, vn(c1) + " USD (năm 2015)", vn(c2) + " USD (năm 2019)", `tăng ${vn(k2 / k1)} lần`, `tăng ${vn(t2 / t1)} lần`, `${vn((k2 / k1 - 1) * 100)}% và ${vn((t2 / t1 - 1) * 100)}%`, "doanh thu tăng nhanh hơn");
    assert.ok(t2 / t1 > k2 / k1 && c2 > c1); coX(q, `${vn(t1 * 1000)} : ${k1} = ${vn(c1)}`, `${vn(t2 * 1000)} : ${k2} = ${vn(c2)}`, `${k2} : ${k1} = ${vn(k2 / k1)}`, `${vn(t2)} : ${vn(t1)} = ${vn(t2 / t1)}`, "Doanh thu tăng nhanh hơn"); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "Năm 2021, nước M có GNI", right: (q) => { const [g, d] = so(q.q, "có GNI # tỉ USD và # triệu dân"), N = so(q.q, "đến # USD là thấp, trên # đến # USD là trung bình thấp, trên # đến # USD là trung bình cao, trên # USD là cao"), x = (g * 1000) / d; assert.deepEqual(N, [1085, 1085, 4255, 4255, 13205, 13205], "ngưỡng theo sách, Bài 1"); coX(q, `${vn(g * 1000)} : ${d} = ${vn(x)}`);
    return luaChon(q, "Thu nhập " + (x <= N[0] ? "thấp" : x <= N[2] ? "trung bình thấp" : x <= N[4] ? "trung bình cao" : "cao")); } },
  { id: "dl2", has: "Sáu siêu đô thị của khu vực", right: (q) => { const [d, t] = so(q.q, "có # triệu người, khoảng #% sống ở đô thị"), [s] = so(q.q, "có tất cả # triệu người"); assert.ok(gan(sum(Object.values(SIEU_DT)), s) && Object.keys(SIEU_DT).length === 6, "tổng sáu siêu đô thị theo sách"); assert.ok(/đến hàng đơn vị/.test(q.q)); return Math.round((s / ((d * t) / 100)) * 100); } },
  { id: "dl2", has: "Biểu đồ cho biết số nước thành viên của EU", right: (q) => { const h = docCot(q.svg, "Số nước", "số thành viên EU"); assert.deepEqual(h, EU_NAM); const nam = Object.keys(h).map(Number), gd = Object.fromEntries(nam.slice(1).map((n_, i) => [`${nam[i]} – ${n_}`, h[n_] - h[nam[i]]])); assert.deepEqual([...q.o].sort(), Object.keys(gd).sort(), "mỗi lựa chọn là một giai đoạn của biểu đồ");
    nam.slice(1).forEach((n_, i) => { if (h[n_] > h[nam[i]]) coX(q, `${h[n_]} − ${h[nam[i]]} = ${h[n_] - h[nam[i]]}`); }); return luaChon(q, lonNhat(gd)); } },
  { id: "dl2", has: "Một cơn bão từ Thái Bình Dương đi thẳng sang phía tây", right: (q) => { const h = docLuocDo(q.svg, "lược đồ thủ đô"), [v] = so(q.q, "vĩ tuyến #°B"), tenCua = (k) => mot(Object.keys(THU_DO).filter((t) => kc(THU_DO[t], h[k]) < 0.05), "thủ đô ở điểm " + k); assert.equal(new Set(Object.keys(h).map(tenCua)).size, 4, "mỗi điểm một thủ đô");
    // bão đi từ đông sang tây: trong các điểm cách vĩ tuyến đó dưới 2 độ, gặp trước điểm có kinh độ lớn nhất
    const gan_ = Object.keys(h).filter((k) => Math.abs(h[k][0] - v) < 2).sort((a, b) => h[b][1] - h[a][1]); assert.ok(gan_.length === 2 && h[gan_[0]][1] - h[gan_[1]][1] > 10 && Object.values(h).every((p) => p[1] <= h[gan_[0]][1])); coX(q, `Điểm ${gan_[0]}`, tenCua(gan_[0]), `khoảng ${Math.round(h[gan_[0]][1])}°Đ`, `Điểm ${gan_[1]}, ${tenCua(gan_[1])}`); return luaChon(q, "Điểm " + gan_[0]); } },
  { id: "dl2", has: "Mỗi ý sau về dịch vụ của Đông Nam Á", right: (q) => { coX(q, "hầu hết các nước xuất siêu", "khoảng một phần tư", "cứ mười khách quốc tế thì khoảng một người"); return [XNK_2020.xk > XNK_2020.nk, null, 25 > 50, 10 > 40]; } },
  { id: "dl2", has: "nói về thành tựu và thách thức của ASEAN", right: (q) => { const [a, b] = TANG_GDP[2019]; coX(q, `năm 2019 là ${vn(a)}% so với ${vn(b)}%`); return [null, Object.values(TANG_GDP).some(([x, y]) => x < y), null, null]; } },
  { id: "dl2", has: "nước M ở Đông Nam Á thu hoạch 54 triệu tấn lúa", essay: (q) => { const [a, b, c, d] = so(q.q, "thu hoạch # triệu tấn lúa, có # triệu dân; nước N thu hoạch # triệu tấn lúa, có # triệu dân"), m = (a * 1000) / b, n_ = Math.round((c * 1000) / d); assert.ok(a > c && m < n_ && /đến hàng đơn vị/.test(q.q)); coThang(q, vn(m) + " kg (nước M)", vn(n_) + " kg (nước N)", "mỗi số 0,25 điểm", "mỗi cách 0,25 điểm");
    coX(q, `${vn(a * 1000)} : ${b} = ${vn(m)}`, `${vn(c * 1000)} : ${d} ≈ ${vn(n_)}`, "gần gấp ba"); assert.ok(b / d > 2.6 && b / d < 3); } },
  { id: "dl2", has: "Buôn bán giữa các nước ASEAN với nhau", right: (q) => { const [a, b] = so(q.q, "năm 2010 trị giá # tỉ USD, năm 2020 trị giá # tỉ USD"); assert.deepEqual([a, b], [500, 630], "số liệu theo sách, Bài 12"); return ((b - a) / a) * 100; } },
  // ---- Địa lí, câu riêng ----
  { id: "dlr", has: "đô thị nào đông dân nhất Mỹ La tinh", right: (q) => { assert.ok(q.o.every((o) => SIEU_DT[o]), "lựa chọn nào cũng là siêu đô thị ở bảng"); coX(q, `khoảng ${SIEU_DT["Xao Pao-lô"]} triệu người`); return [...q.o].sort((a, b) => SIEU_DT[b] - SIEU_DT[a])[0]; } },
  { id: "dlr", has: "một nước Đông Nam Á gieo 7,5 triệu ha lúa", right: (q) => { const [s, n_] = so(q.q, "gieo # triệu ha lúa, năng suất # tấn/ha"), [s2] = so(q.q, "chỉ còn # triệu ha"); assert.ok(s2 < s); return Math.round(((s * n_) / s2) * 1e6) / 1e6; } },
  { id: "dlr", has: "so sánh bốn nơi ở một nước Đông Nam Á", right: (q) => { const B = docBang(q.svg, "bảng bốn nơi"); assert.deepEqual(B[0], ["Nơi", "Cá tươi", "Lao động", "Cách cảng"]); assert.equal(B.length, 5);
    const tot = B.slice(1).filter((r) => r[1] === "nhiều" && r[2] === "đông" && val(r[3].replace(/ km$/, "")) <= 50); coX(q, "Nơi " + B.slice(1).find((r) => r[1] === "ít")[0] + " thiếu nguyên liệu", "nơi " + B.slice(1).find((r) => /thiếu/.test(r[2]))[0] + " thiếu người làm", "nơi Q cách cảng tới 500 km"); return luaChon(q, "Nơi " + mot(tot, "nơi đủ ba điều kiện")[0]); } }
]);

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(q.x.startsWith("Bài gợi ý: a) ") && y.length >= 3 && y.every((k) => q.x.includes(k + ") ") && q.rubric.some((r) => r.c.startsWith(k + ") "))), "bài gợi ý, thang chấm đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 4).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const tr = hinh("Trục thời gian chia lịch sử chủ nghĩa tư bản"), ct = hinh("tỉ lệ của các nước xã hội chủ nghĩa"), dg = hinh("tốc độ tăng GDP của nước K"), tn = hinh("cơ cấu GDP của một nước Đông Nam Á"), eu = hinh("số nước thành viên của EU"), ld = hinh("Một cơn bão từ Thái Bình Dương"), bn = hinh("so sánh bốn nơi ở một nước Đông Nam Á");
  assert.equal(docTruc(doiNhan(tr, "(1)", "(3)"), "thử")[0].k, "(3)"); assert.throws(() => docTruc(tr.replace(/x="[\d.]+"( y="34" text-anchor="middle" font-size="15" font-weight="700">\(2\))/, 'x="200"$1'), "thử"), /nhãn ở giữa hai mốc/);
  assert.throws(() => docCot(doi(ct, ">35<", ">33<"), "%", "thử"), /khớp bề cao/); assert.equal(docCot(doiNhan(ct, "Trước", "Sau"), "%", "thử")["Dân số"].Trước, 35); assert.throws(() => docCot(doi(eu, ">20<", ">25<"), "Số nước", "thử"), /không đặt đúng vạch|đúng một/);
  assert.throws(() => docDuong(doi(dg, ">0,8<", ">1,8<"), "%", "thử"), /khớp vị trí/); assert.throws(() => docDuong(dg.replace(/(<text x=")[\d.]+(" y="[\d.]+" text-anchor="middle" font-size="15">2,1<)/, "$1118$2"), "%", "thử"), /cắt qua|khớp vị trí/);
  assert.throws(() => docTron(doi(tn, ">24%<", ">26%<"), "thử"), /khớp 26%/); assert.equal(docTron(doiNhan(tn, "Năm 2005", "Năm 2023"), "thử")["2005"]["Dịch vụ"], 52);
  assert.ok(docLuocDo(doiNhan(ld, "(1)", "(4)"), "thử")["(1)"][1] > 120); assert.throws(() => docLuocDo(doi(ld, ">10°N<", ">10°B<"), "thử"), /không đặt đúng vạch/); assert.equal(docBang(doi(bn, ">20 km<", ">200 km<"), "thử")[3][3], "200 km");
  assert.throws(() => chuHinh(doi(bn, ">Nơi<", ">Nơi đặt nhà máy đang xét<"), "thử"), /tràn|đè/);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − × : / ( ) % thì tính lại: “=” phải đúng, “≈” đúng đến chữ số cuối đã
   viết. Vế chỉ đổi đơn vị (114 nghìn tỉ là 114 000 tỉ) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[()%+−×÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (t[i] === "%") { i++; v = v / 100; }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["×", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "×" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s()%+−×÷/,])([\d ,()%+−×÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^[\d(]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[×+−÷/]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
const boDonVi = (s) => s.replace(/ \((?:%|lần|năm|triệu km²|triệu người|triệu tấn|tấn\/ha|tỉ tấn|tỉ USD|USD|USD\/người|kg|kg\/người)\)/g, "");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 25, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1764, 1946)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình Dương/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ VII, 22 – 6): " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
}));
// số liệu người soạn đặt ra thì đề ghi rõ; đoạn thư, lời kể, đoạn báo do người soạn viết cũng ghi rõ
MON.forEach((m) => m.kho.forEach((q) => { if (/(?:N|n)ước [KMNPQR](?![\p{L}])|một nước Đông Nam Á gieo|Một nước ở Đông Nam Á năm|của một nước Đông Nam Á|ở một nước Đông Nam Á|Nếu năm 1990 các nước này/u.test(q.q)) assert.ok(/số liệu tự đặt/.test(q.q), ten.get(q) + ": ghi “số liệu tự đặt”");
  if (/^Đọc /.test(q.q)) assert.ok(/\(người soạn viết\): “/.test(q.q), ten.get(q) + ": ghi “người soạn viết”"); }));

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề”)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi (như của hai đề cố định); câu riêng chỉ ở ô có rút, không là tự luận
  assert.equal(bank(m.pool.id).note, bank(m.DE[0]).note, m.pool.id + ": lời dặn của đề ngẫu nhiên");
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  // chủ đề là tên bài, tên phần, tên khu vực của mục lục (README của cuốn ở OnUp-Book) hay tên rút gọn; các bài của chủ đề đúng là các bài thuộc mục đó
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Bài \d+|PHẦN \p{L}+)\. /u, "").toLowerCase(), tuTen = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  m.BAI.forEach(([t, , muc]) => { const a = tuTen(t), b = tuTen(boSo(muc)); let k = 0; b.forEach((w) => { if (w === a[k]) k++; }); assert.equal(k, a.length, m.ma + ": chủ đề lấy chữ của mục trong mục lục, theo thứ tự: " + t); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else muc = s; }); });
    m.BAI.forEach(([t, bai, x]) => { const thuoc = Object.keys(BL).map(Number).filter((k) => (BL[k].muc === x || "Bài " + k + ". " + BL[k].ten === x) && !m.KHONG[k]); assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục"); });
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; thêm câu sắp xếp
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "order", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === DL) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn có đáp án là số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1 && qs.some((q) => q.svg), id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận, có câu có hình"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở một ô Vận dụng, ô đó còn câu dạng khác; ô rút nhiều câu thì chỉ có một câu tự luận: mỗi lần rút nhiều nhất 1 câu tự luận
  const TL = m.kho.filter((q) => q.type === "essay");
  assert.ok(TL.every((q) => q.topic === TL[0].topic && q.lv === 3) && (TL.length === 1 || M[TL[0].topic][2] === 1) && m.kho.some((q) => q.topic === TL[0].topic && q.lv === 3 && q.type !== "essay"), m.ma + ": chỗ của câu tự luận");
  TL.forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận gọi người học là bạn: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length && le.length * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
  m.le = le.length + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 1);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = file.map((q) => ({ q, k: goc(q.q) }));
  m.kho.forEach((q) => { const cung = deBai.filter((e) => e.k === goc(q.q)); assert.equal(cung.length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)); });
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 7-lsdl.js,
   8-lsdl.js, 9-lsdl.js, 10-lichsu.js, 10-diali.js, 12-lichsu.js, 12-diali.js (cả câu “Lớp 11 · …” của đề thi thử) hay của mọi kho lớp 11 khác, và số cặp chung
   từ một nửa số cặp của câu ít cặp hơn thì báo. Tên phiên âm có gạch nối (In-đô-nê-xi-a) tính là một âm tiết. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3%
   số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["ý nào đúng, ý nào sai", "mỗi ý sau đúng hay sai", "nhận xét nào đúng", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "các ý sau nói về"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/\p{L}+(?:-\p{L}+)+/gu, (x) => x.replace(/-/g, "")).replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["7-lsdl.js", "8-lsdl.js", "9-lsdl.js", "10-lichsu.js", "10-diali.js", "12-lichsu.js", "12-diali.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["lập nhà nước", "nhà nước của", "nhà nước tư", "nước tư sản", "chọn con đường", "con đường phát", "đường phát triển", "phát triển của", "một số nước", "vào sản xuất", "giành độc lập", "thế kỉ xix", "những năm 70", "cho nhân dân", "lời kể của",
  "con đường này", "đổi chế độ", "làm kinh tế", "ở bắc mỹ", "hơn một nửa", "cho nhiều nước", "không nước nào", "thái bình dương", "mi an ma"]);
// đã xem (Phiên N11-ck1-lichsu-diali): câu kia chỉ nhắc cùng tên, không cho biết đáp án: Xin-ga-po (thu nhập cao; mật độ dân số), Gia-các-ta (siêu đô thị; nơi
// đặt trụ sở ASEAN), Nam Mỹ (kênh đào, dãy núi, nước K; khối MERCOSUR), Ma-ni-la (điểm (4) trên lược đồ; siêu đô thị).
const DA_XEM = ["dl2#24 → dlr#6: xin ga po", "dl2#15 → dl1#22: gia các ta", "dl1#5 → dl2#1: nam mỹ", "dl1#6 → dl2#1: nam mỹ", "dl1#8 → dl2#1: nam mỹ", "dl2#17 → dl2#15: ma ni la"];
// tên riêng nhiều chữ (người, nơi chốn, tổ chức, tác phẩm): mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = [
  // Lịch sử
  "Triết học Ánh sáng", "Duy tân Minh Trị", "Cách mạng Tân Hợi", "Cách mạng tháng Mười", "Trung Quốc", "Nhật Bản", "Việt Nam", "Liên Xô", "Lê-nin", "Xta-lin", "Khơ-rút-xốp", "Goóc-ba-chốp", "Mát-xcơ-va", "Cu-ba", "Đông Âu", "Tây Âu", "Bắc Mỹ",
  "Mỹ La-tinh", "Cộng hoà Dân chủ Đức", "Cộng hoà Liên bang Đức", "Cộng hoà Nhân dân Trung Hoa", "Cộng hoà Nhân dân Ba Lan", "Bê-lô-rút-xi-a", "U-crai-na", "Cáp-ca-dơ", "Bun-ga-ri", "Ru-ma-ni", "Hung-ga-ri", "Tiệp Khắc", "Hà Lan", "Bồ Đào Nha", "Tây Ban Nha",
  "Chiếm lấy phố Uôn", "Mười ngày rung chuyển thế giới", "Giôn Rít", "Mao Trạch Đông", "Tôn Trung Sơn", "Tưởng Giới Thạch", "Đặng Tiểu Bình", "Thâm Quyến", "Hồng Kông", "Béc-lin", "Véc-xai", "Lu-i XVI", "Điện Biên Phủ", "Ca-na-đa", "I-ta-li-a",
  // Địa lí
  "Mỹ La tinh", "Đông Nam Á", "Đông Nam Á lục địa", "Đông Nam Á hải đảo", "Tây Nam Á", "Nam Mỹ", "Trung Mỹ", "Hoa Kỳ", "Hàn Quốc", "Thái Lan", "Thái Bình Dương", "Đại Tây Dương", "Ấn Độ Dương", "Bắc Băng Dương", "Địa Trung Hải", "Biển Đông", "Thổ Nhĩ Kỳ",
  "Vương quốc Anh", "Các Tiểu vương quốc A-rập Thống nhất", "Cộng hoà Síp", "Cộng hoà Séc", "In-đô-nê-xi-a", "Ma-lai-xi-a", "Phi-líp-pin", "Xin-ga-po", "Mi-an-ma", "Cam-pu-chia", "Bru-nây", "Đông Ti-mo", "Pa-pua Niu Ghi-nê", "Bra-xin", "Ác-hen-ti-na", "Mê-hi-cô", "Mê-hi-cô Xi-ti", "Bu-ê-nốt Ai-rét",
  "Ri-ô đê Gia-nê-rô", "Xao Pao-lô", "Gia-các-ta", "Ma-ni-la", "Băng Cốc", "Cu-a-la Lăm-pơ", "Am-xtéc-đam", "Phrăng-phuốc", "Cô-pen-ha-ghen", "Ma-xtrích", "Li-xbon", "A-ma-dôn", "An-đét", "Pa-na-ma", "Ma-lắc-ca", "Tôn-lê Sáp", "Mê Công", "I-ra-oa-đi",
  "Ngân hàng Thế giới", "Ngân hàng Trung ương châu Âu", "Thoả thuận Xanh", "Tổ chức Thương mại Thế giới", "Tổ chức Y tế Thế giới", "Quỹ Tiền tệ Quốc tế", "Quỹ Nhi đồng Liên hợp quốc", "Hội nghị Cấp cao", "Hội đồng Điều phối", "Hồi giáo"
];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_LS, ...CHU_DL, "mỗi ý sau đúng hay sai", "ý nào đúng ý nào sai", "số liệu tự đặt", "một số câu cần máy tính cầm tay", CUOI,
  // Lịch sử
  "Chiến tranh thế giới thứ hai", "Chiến tranh thế giới thứ nhất", "chủ nghĩa tư bản hiện đại", "Đảng Cộng sản", "trí tuệ nhân tạo", "dân chủ nhân dân", "tự do cạnh tranh", "quyền dân tộc tự quyết", "cách mạng tư sản", "chủ nghĩa xã hội",
  // Địa lí
  "nhóm nước đang phát triển", "nhóm nước phát triển", "các nước thành viên", "tốc độ tăng GDP", "tỉ lệ tăng tự nhiên", "khu vực Đông Nam Á", "khu vực thương mại tự do", "mật độ dân số"];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG; đáp án chỉ có số hay “(k)” thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Câu sắp xếp: hai ô liền nhau đúng thứ tự ở câu
   sắp xếp kia, hay năm của sự kiện (cách ghi trong SU_KIEN) có ở câu kia. */
const DON_VI = "(?:triệu km²|triệu người|triệu tấn|triệu ha|tỉ tấn|tỉ USD|tấn\\/ha|kg\\/người|USD|nước|lần|năm|kg|km|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const cungLuc_ = (M, chap) => (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g) + "(?![\\dIVXL])").test(s);
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = cungLuc_(M, chap);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /\p{L}{2}/u.test(q.o[0])) { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") {
        if (p.type === "order") q.o.slice(1).forEach((o, i) => { const j = p.o.indexOf(q.o[i]); if (j >= 0 && p.o[j + 1] === o) lo.push(at + q.o[i] + " → " + o); });
        q.o.flatMap((o) => SU_KIEN.filter(([k]) => o.includes(k)).map((s) => s[2])).filter((g) => /\d/.test(g) && chu(p).some((s) => coNgay(s, g))).forEach((g) => lo.push(at + g));
      }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ, năm của sự kiện trong câu sắp xếp, hai ô liền nhau ở câu
// sắp xếp kia; khác đơn vị thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const ls = tim("Quốc huy đầu tiên của Liên Xô"), dl = tim("Trụ sở của ASEAN"), xep = tim("Hãy xếp bốn sự kiện trên con đường ra đời của Liên Xô");
  assert.deepEqual(thuLo([tim("Năm 1914, thuộc địa của Anh rộng"), gia(ls, "Phần chênh lệch là 8,25 triệu km².")]), ["8,25 triệu km²"]);
  assert.deepEqual(thuLo([tim("Thoả thuận Xanh đặt mục tiêu"), gia(dl, "Lượng thải là 2,16 tỉ tấn.")]), ["2,16 tỉ tấn"]);
  assert.deepEqual(thuLo([tim("Thoả thuận Xanh đặt mục tiêu"), gia(dl, "Số dân là 2,16 triệu người.")]), []);
  assert.deepEqual(thuLo([tim("Hệ thống định vị vệ tinh"), gia(ls, "Tàu tìm đường nhờ hệ thống Bắc Đẩu.")]), ["bắc đẩu"]);
  assert.deepEqual(thuLo([xep, gia(ls, "Hiệp ước ra đời cuối năm 1922.")]), ["cuối năm 1922"]);
  assert.deepEqual(thuLo([xep, Object.assign({}, xep, { q: "Bản thử. " + xep.q, x: "", o: [xep.o[1], xep.o[2], xep.o[0], xep.o[3]] })]).slice(0, 1), [xep.o[1] + " → " + xep.o[2]]);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn. Chuỗi so phải có ít nhất 5 từ có chữ. */
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const GOP_ = [...new Set(GOP.map(boDau))].sort((a, b) => b.length - a.length), TU_CHUNG_ = [...new Set(TU_CHUNG.map((p) => " " + boDau(p) + " "))].sort((a, b) => b.length - a.length);
const nho = new Map();
const khongDau = (s) => { const k = String(s); let v = nho.get(k); if (v !== undefined) return v; let t = " " + boDau(k) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  v = t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim(); nho.set(k, v); return v; };
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho), CO = process.env.DO_SACH || process.env.DO_KHO ? [8, 6] : [8];
// mọi chuỗi k từ của hai kho (cả lời dặn, mỗi lời dặn một lần) → các chỗ có chuỗi đó
const cua = new Map(); CO.forEach((k) => { const m = new Map(); tatCa.forEach((q) => chu(q).forEach((s) => chuoi(s, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add(ten.get(q)))))); MON.forEach((x) => chuoi(x.pool.note, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add("lời dặn " + x.ma)))); cua.set(k, m); });
const trung = (chuKhac, k) => { const w = chuKhac.split(" "), m = cua.get(k), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (m.has(c)) ra.push(...[...m.get(c)].map((t) => t + ": " + c)); } return ra; };
// tự thử: chính đề bài của một câu, viết không dấu và sai dấu thanh, vẫn bị bắt
{ const q = tatCa.find((x) => chuoi(x.q, 8).length), kd = q.q.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); assert.ok(trung(khongDau("Trang này chép: " + kd), 8).some((c) => c.startsWith(ten.get(q) + ": "))); }
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-11", m.sach))), "OnUp-Book có " + m.sach));
  const r = Object.fromEntries(CO.map((k) => [k, []])); SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); CO.forEach((k) => r[k].push(...trung(t, k).map((c) => c + " (" + path.basename(path.dirname(f)) + ")"))); });
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(r[6])].join("\n"));
  assert.deepEqual([...new Set(r[8])], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const r = Object.fromEntries(CO.map((k) => [k, []]));
  BANKS.filter(ngoai).forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q) => chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).forEach((s) => { const t = khongDau(s); CO.forEach((k) => r[k].push(...trung(t, k).map((c) => c + " (" + b.id + ")"))); })));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(r[6])].join("\n"));
  assert.deepEqual([...new Set(r[8])], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 11 cuối học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ` +
  `${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
