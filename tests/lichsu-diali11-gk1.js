// Kiểm tra ngân hàng Lịch sử 11 và Địa lí 11 giữa học kì I của Phiên N11-gk1-lichsu-diali (data/banks/11-lichsu.js, data/banks/11-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali10-gk1.js (bảng TRA, kho
// không có câu riêng, so với kho cuối kì I, dò lộ) và tests/lichsu-diali11-ck1.js (hai cuốn lớp 11, lược đồ lưới). Số đề, số câu lấy từ danh mục.
// Mọi câu đều có kiểm tra: câu hỏi điều sách nêu thì tra bảng TRA (đoạn chữ của câu, đáp án, cụm chữ của sách in năm 2026 làm căn cứ); câu có phép
// tính, có hình, câu trả lời ngắn, đúng/sai 4 ý, nối cột, tự luận thì ở CHECKS: số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code
// (so với ans, o[0], r của câu nối cột hoặc 4 ý; câu tự luận so với thang chấm và bài gợi ý).
// Lịch sử (Bài 1–3): năm mở đầu, kết thúc của các cuộc cách mạng tư sản (thanh thời kì, nước xác lập chủ nghĩa tư bản sớm nhất), năm giành độc lập của
// các nước Mỹ La-tinh theo lược đồ của sách, chủ trương của ba nhà Triết học Ánh sáng, nhóm tiền đề của mỗi chi tiết. Hình đọc lại bằng code: bốn
// thanh trên trục năm, biểu đồ cột số nước giành độc lập, biểu đồ cột ba nguồn năng lượng ở hai năm.
// Địa lí (Bài 1–7 trừ bài thực hành): GNI/người và GNI cần tăng, cán cân xuất nhập khẩu, tăng trưởng hai năm liền, tỉ lệ rừng mất, tỉ lệ số dân, ngưỡng
// HDI; số liệu thật so với bảng của sách (GNI/người, GDP, số dân, cơ cấu GDP, cơ cấu tuổi, tuổi thọ, số năm đi học). Hình đọc lại: biểu đồ cột xuất
// nhập khẩu, bảng GDP bốn nước, hai đường tốc độ tăng trưởng, lược đồ lưới kinh vĩ tuyến có bốn điểm, biểu đồ cột cơ cấu GDP, cơ cấu tuổi.
// Câu nhận xét biểu đồ: tính đúng hay sai của cả bốn lựa chọn, phải có đúng một lựa chọn đúng.
// Rồi: phép tính viết trong lời giải, mọi số khác trong lời giải (năm, số liệu) phải có ở bảng SO_KT; chữ (số, năm, thế kỉ, dấu thanh kiểu sách, tên
// gọi như sách của từng môn, không cấp huyện, tỉnh đã nhập); lời dặn (X86), môn, lịch thi và phạm vi của gk1-l11; ma trận 10 – 8 – 7, chủ đề đúng chữ
// các chủ đề đầu của kho cuối kì I và đúng mục lục, mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong kho; dạng câu theo khung Công văn 7991, kiểu
// Đ/S không lặp, hai câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử; câu cùng chủ đề không trùng đáp án câu của kho cuối kì I,
// đề bài không có chuỗi 6 từ trùng kho đó, không gần trùng câu của 7-lsdl.js, 8-lsdl.js, hai môn lớp 10, 12 và mọi kho lớp 11; dò lộ đáp án giữa mọi
// cặp câu rút được cùng lúc (DA_XEM) và giữa câu cùng chủ đề của kho này với kho cuối kì I (DA_XEM_CHU_DE); không chuỗi 8 từ nào trùng chữ OCR của
// sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/lichsu-diali11-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, mục của mục lục (README của cuốn ở OnUp-Book) mà chủ đề ghi lại; KHONG: bài thực hành trong
   phạm vi (và bài liền sau phạm vi thuộc cùng mục), không có chủ đề riêng; NUM: số câu trả lời ngắn ít nhất của mỗi đề; DANG: các dạng câu; NHAC: các ý
   lời dặn phải có. */
const CHU_LS = ["Một số vấn đề chung về cách mạng tư sản", "Sự xác lập và phát triển của chủ nghĩa tư bản", "Sự hình thành Liên bang Cộng hoà xã hội chủ nghĩa Xô viết"];
const CHU_DL = ["Một số vấn đề về kinh tế – xã hội thế giới", "Khu vực Mỹ La tinh"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-11", ki: "ls", NUM: 0, DANG: ["mc", "tf4", "match", "essay"],
    PHAM_VI: "Lịch sử: Bài 1–3 (trường chỉ kiểm tra đến Bài 2 hay kiểm tra cả Bài 4 thì xem đề cương của trường).",
    BAI: CHU_LS.map((t, k) => [t, [k + 1], "Bài " + (k + 1) + ". " + t]), KHONG: {},
    NHAC: ["Lịch sử 11, Bài 1–3:", "Trường chỉ kiểm tra đến Bài 2 thì bỏ qua các câu thuộc chủ đề “" + CHU_LS[2] + "”", "trường kiểm tra cả Bài 4 thì ôn thêm đề cuối kì I", "trường kiểm tra khác thì xem đề cương"] },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-11", ki: "dl", NUM: 3, DANG: ["mc", "tf4", "num", "essay"],
    PHAM_VI: "Địa lí: Bài 1–7.",
    BAI: [[CHU_DL[0], [1, 2, 4], "PHẦN MỘT. MỘT SỐ VẤN ĐỀ VỀ KINH TẾ – XÃ HỘI THẾ GIỚI"], [CHU_DL[1], [6, 7], CHU_DL[1]]], KHONG: { 3: /^Thực hành/, 5: /^Thực hành/, 8: /^Thực hành/ },
    NHAC: ["Địa lí 11, Bài 1–7 (trừ bài thực hành):", "Trường kiểm tra cả Liên minh châu Âu (Bài 9) thì ôn thêm đề cuối kì I", "trường kiểm tra khác thì xem đề cương", "Một số câu cần máy tính cầm tay."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.CHU_DE = m.BAI.map((b) => b[0]);
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi gk1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l11 ghi “" + m.PHAM_VI + "”");
    // các bài có chủ đề cùng các bài thực hành là đúng các bài của phạm vi
    const [, tu, den] = /Bài (\d+)–(\d+)/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number).filter((k) => k <= +den)).sort((a, b) => a - b);
    assert.deepEqual(bai, Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở gk1-l11");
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
const soCoX = new Map(); // câu → các cụm của lời giải đã so ở CHECKS (số trong đó coi như có nguồn)
const coX = (q, ...cum) => cum.forEach((c) => { assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"); soCoX.set(q, (soCoX.get(q) || []).concat(c)); });
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
const thuong = (s) => String(s).normalize("NFC").toLowerCase();

/* ---------- bảng theo sách ----------
   TRA: mỗi dòng là [đề (ls1, ls2, dl1, dl2), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ]. CACH_MANG: năm mở đầu, năm kết thúc các
   cuộc cách mạng tư sản nhắc ở Bài 1, 2 (Nga: cải cách năm 1861); DOC_LAP: năm giành độc lập ghi ở Hình 4 (Bài 2, tr. 14; Cu-ba không ghi năm trên hình);
   CHU_TRUONG: chủ trương của các nhà Triết học Ánh sáng về ngôi vua (Bài 1). Địa lí, số liệu năm 2020 của sách: GNI_NGUOI (Bảng 1.1), DI_HOC (Bảng 1.3),
   GDP (Bảng 7.1: [GDP 2000, GDP 2020, GDP/người 2020]), CO_CAU (Hình 7.1), TUOI (Bảng 6.1), TUOI_THO (Bảng 6.2, Ác-hen-ti-na), MLT các số chung của Mỹ La
   tinh; NOI toạ độ (bắc, đông dương) của các nơi trên lược đồ. Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ OCR của cuốn đó. */
const CACH_MANG = { "Hà Lan": [1566, 1648], "Anh": [1642, 1688], "Bắc Mỹ": [1775, 1783], "Pháp": [1789, 1799], "I-ta-li-a": [1859, 1870], "Đức": [1864, 1871], "Nhật Bản": [1868, 1889], "Trung Quốc": [1911, 1912], "Nga": [1861, 1861] };
const DOC_LAP = { "Hai-ti": 1804, "Pa-ra-goay": 1811, "Vê-nê-xu-ê-la": 1811, "Ác-hen-ti-na": 1816, "Chi-lê": 1818, "Cô-lôm-bi-a": 1819, "Mê-hi-cô": 1821, "Goa-tê-ma-la": 1821, "Hôn-đu-rát": 1821, "En Xan-va-đo": 1821, "Ni-ca-ra-goa": 1821, "Cô-xta Ri-ca": 1821,
  "Pa-na-ma": 1821, "Pê-ru": 1821, "Bra-xin": 1822, "Bô-li-vi-a": 1825, "U-ru-goay": 1828, "Ê-cu-a-đo": 1830, "Đô-mi-ni-ca": 1844 };
const CHU_TRUONG = { "G. G. Rút-xô": "bỏ ngôi vua", "S. Mông-te-xki-ơ": "hạn chế quyền của vua", "Vôn-te": "nhà vua sáng suốt", "Vua Lu-i XVI": "nhà vua nắm mọi quyền" };
const GNI_NGUOI = { "Đức": 47520, "Việt Nam": 3390 }, DI_HOC = { "Đức": 14.1, "Việt Nam": 8.4 };
const GDP = { "Ác-hen-ti-na": [284.2, 385.5, 8496], "Bra-xin": [655.5, 1448.6, 6795], "Mê-hi-cô": [707.9, 1090.5, 8655], "Chi-lê": [78.3, 252.7, 13095] };
const CO_CAU = { "Nông nghiệp": { 1990: 8.2, 2020: 6.5 }, "Công nghiệp": { 1990: 32.4, 2020: 28.3 }, "Dịch vụ": { 1990: 54.8, 2020: 60.3 } };
const TUOI = { "Dưới 15 tuổi": { 2000: 32.2, 2020: 23.9 }, "15 – 64 tuổi": { 2000: 62.1, 2020: 67.2 }, "Từ 65 tuổi": { 2000: 5.7, 2020: 8.9 } };
const TUOI_THO = { tho: [74.2, 76.9], hoc: [8.9, 11.1] };
const MLT = { dienTich: 20, dan: 652.3, braxin: 211.8, mehico: 127.8, xuat: 1189.1, nhap: 1146.5, tangGDP: -6.6, tangDan: [1.56, 0.94] }, VN = { dienTich: 331, dan: 97.6 };
const NOI = { "kênh đào Pa-na-ma": [9.1, -79.7], "mũi đất cực nam": [-56, -67], "cảng ở Pê-ru": [-12, -77.1], "cửa sông A-ma-dôn": [1, -48.5], "bờ tây Mê-hi-cô": [22, -110], "Tây Âu": [51.9, 4] };
const TRA = [
  // ---- Lịch sử, Đề 1 ----
  ["ls1", "ai là người đứng đầu Giáo hội Anh", "Vua nước Anh", ["Vua đứng đầu Giáo hội Anh (Anh giáo)"]],
  ["ls1", "Ngày Quốc khánh của nước Pháp", "Người dân Pa-ri phá ngục Ba-xti", ["sau này được chọn là ngày Quốc khánh của nước Pháp"]],
  ["ls1", "Theo Vôn-te", "Quyền tư hữu", ["khẳng định quyền tư hữu, là điều kiện cần thiết"]],
  ["ls1", "Lê-nin gọi cuộc cách mạng tư sản nào là vĩ đại", "Cuộc cách mạng ở Pháp", ["đã trôi qua dưới dấu hiệu"]],
  ["ls1", "Ví dụ nào là của nhiệm vụ dân chủ", "Buộc nhà vua chia bớt quyền cho Quốc hội", ["Nhiệm vụ dân chủ nhằm xoá bỏ chế độ phong kiến", "xoá bỏ tình trạng phong kiến cát cứ"]],
  ["ls1", "Ph. Ăng-ghen coi các nhà Triết học Ánh sáng", "Sách của họ làm thay đổi cách nghĩ của mọi người", ["nhà cách mạng phi thường"]],
  ["ls1", "Khi viết Tuyên ngôn Độc lập năm 1945", "Những quyền con người nêu ở đó có giá trị lâu dài", []],
  ["ls1", "ráo riết đi chiếm thuộc địa", "đế quốc chủ nghĩa", ["các nước tư bản chuyển sang giai đoạn đế quốc chủ nghĩa"]],
  ["ls1", "Tổ chức độc quyền là gì?", "Liên minh của những hãng lớn để khống chế thị trường", ["liên minh giữa các nhà tư bản"]],
  ["ls1", "Vì sao cách mạng công nghiệp khẳng định thắng lợi", "Sản xuất bằng máy vượt xa lối làm ăn phong kiến", ["khẳng định sự thắng lợi của chủ nghĩa tư bản"]],
  ["ls1", "Mặt Trời không bao giờ lặn trên các vùng đất", "Khi nơi này là đêm thì thuộc địa khác đang là ngày", ["đế quốc mà Mặt Trời không bao"]],
  ["ls1", "với người đi xe đạp", "Các nước châu Âu đua nhau chia phần đất đai ở châu Phi", ["nếu không thường xuyên mở rộng phạm vi thống trị của nó"]],
  ["ls1", "Bản Hiến pháp được thông qua tháng 1 – 1924", "Hoàn tất quá trình lập ra Liên Xô", ["trình thành lập Nhà nước Liên bang Cộng hoà xã hội chủ nghĩa đầu tiên"]],
  ["ls1", "Quốc huy năm 1923 của Liên Xô", "Giai cấp vô sản thế giới", ["vô sản thế giới đoàn kết lại"]],
  ["ls1", "mãi đến cuối năm 1922 Liên Xô mới ra đời", "Mấy năm đầu phải lo chiến đấu giữ chính quyền", ["chống thù trong, giặc ngoài"]],
  ["ls1", "ý nghĩa quốc tế của sự ra đời Liên Xô", "Cổ vũ người dân thuộc địa đấu tranh giành độc lập", ["cuốn mạnh mẽ phong trào giải phóng dân tộc"]],
  ["ls1", "ép các nước nhỏ hơn nhập vào Liên Xô", "Văn bản thành lập ghi rõ các nước tự nguyện tham gia", ["ghi nhận việc hợp tác trên cơ sở tự nguyện"]],
  // ---- Lịch sử, Đề 2 ----
  ["ls2", "S. Mông-te-xki-ơ chủ trương điều gì", "Giảm quyền hành của vua, giữ tự do cho dân", ["chủ trương hạn chế quyền của vua"]],
  ["ls2", "từ năm 1770 người dân 13 thuộc địa", "Tẩy chay, không mua bán với Anh", ["dân Mỹ tức mình “tẩy chay” Anh"]],
  ["ls2", "phần lớn sống chen chúc ở đâu", "Vùng ngoại ô", ["chen chúc nhau trong những vùng"]],
  ["ls2", "“Quý tộc mới” ở Anh khác với quý tộc phong kiến", "Làm giàu bằng kinh doanh như các chủ xưởng", ["tư sản hoá"]],
  ["ls2", "chế độ nô lệ còn kéo dài gần chín mươi năm nữa", "Thắng lợi ở Bắc Mỹ còn có mặt hạn chế", []],
  ["ls2", "Con số 1% chỉ ai", "Nhóm người giàu có nhất nước Mỹ", ["1% dân số Mỹ giàu có"]],
  ["ls2", "Cuối thế kỉ XIX, kinh tế các nước tư bản tăng trưởng mạnh", "Điện, dầu mỏ và nhiều phát minh kĩ thuật", ["lượng mới cùng nhiều thành tựu khoa học"]],
  ["ls2", "cách mạng công nghiệp lan sớm sang những nước nào", "Pháp và Đức", ["đó lan ra các nước Pháp, Đức"]],
  ["ls2", "Cách mạng Tân Hợi (1911) ở Trung Quốc", "chưa đụng đến ruộng đất của giai cấp địa chủ", ["không thực sự thủ tiêu giai cấp địa chủ"]],
  ["ls2", "Năm 2008, một ngân hàng lớn ở Mỹ phá sản", "Khủng hoảng kinh tế dễ lan ra toàn cầu", ["cuộc khủng hoảng kinh tế, tài chính mang tính toàn cầu"]],
  ["ls2", "cần kiểu người thợ khác với thời máy hơi nước", "Máy móc hiện đại đòi hỏi người thợ hiểu biết kĩ thuật", ["lao động đáp ứng sự phát triển nhảy vọt của nền sản xuất"]],
  ["ls2", "tách thành hơn 30 công ty riêng", "Hãng quá lớn, lấn át đối thủ nên nhà nước phải can thiệp", ["tư bản độc quyền đã chi phối sự"]],
  ["ls2", "Đại hội nào họp cuối năm 1922", "Đại hội lần thứ nhất các Xô viết toàn Liên bang", ["thứ nhất các Xô viết toàn Liên bang"]],
  ["ls2", "Hiến pháp năm 1924 của Liên Xô giải quyết", "Bình đẳng và hữu nghị", ["nguyên tắc bình đẳng và tình hữu nghị giữa các dân tộc"]],
  ["ls2", "một nam công nhân cầm búa và một nữ nông dân cầm liềm", "dựa vào khối liên minh của hai lực lượng này", ["Tượng Liên minh công nông"]],
  ["ls2", "cầm chổi quét vua chúa, giáo sĩ", "Cách mạng xoá bỏ ách thống trị của kẻ bóc lột", []],
  // ---- Địa lí, Đề 1 ----
  ["dl1", "Ba chỉ tiêu nào thường được dùng", "GNI/người, cơ cấu kinh tế, HDI", ["(GNI/người), cơ cấu kinh tế và chỉ số phát triển"]],
  ["dl1", "liên kết thành một khối kinh tế khu vực", "Gần gũi về địa lí, văn hoá, cùng lợi ích", ["trên cơ sở tương đồng về địa lí, văn hoá, xã hội"]],
  ["dl1", "Tổ chức nào ra đời năm 1989", "APEC", ["APEC được thành lập năm 1989"]],
  ["dl1", "768 triệu người thiếu dinh dưỡng", "Hơn một nửa là người châu Á", ["hơn 50% sống ở", "châu Á và hơn 1/3 sống ở châu Phi"]],
  ["dl1", "OPEC, một tổ chức có ảnh hưởng lớn", "Các nước xuất khẩu dầu mỏ", ["Tổ chức các nước xuất khẩu dầu"]],
  ["dl1", "vẫn đánh thuế hàng từ ngoài khối", "Hàng của họ khó cạnh tranh hơn trong khối", ["các rào cản thương mại (thuế, tiêu chuẩn chất lượng"]],
  ["dl1", "mắc cạn gần một tuần ở kênh đào Xuy-ê", "Các nước phụ thuộc lẫn nhau về kinh tế", ["Gia tăng sự phụ thuộc lẫn nhau về kinh tế"]],
  ["dl1", "chiến tranh ở một nước bán nhiều lúa mì", "Nguồn cung lương thực bị gián đoạn, giá tăng cao", ["và cung ứng lương thực, thực phẩm"]],
  ["dl1", "Hồ nào rộng nhất Nam Mỹ", "Hồ Ti-ti-ca-ca", ["nằm ở độ cao 3 800 m"]],
  ["dl1", "Hai loại cây lương thực chính của Mỹ La tinh", "ngô và lúa mì", ["cây lương thực chính là ngô, lúa mì"]],
  ["dl1", "Ba đối tác buôn bán lớn nhất của Mỹ La tinh", "Hoa Kỳ, EU, Trung Quốc", ["đối tác thương mại chính của"]],
  ["dl1", "nổi bật về khai thác dầu mỏ ở Nam Mỹ", "Vê-nê-xu-ê-la", ["bật là các nước: Vê-nê-xu-ê-la"]],
  ["dl1", "Khí hậu đa dạng như vậy chủ yếu do đâu", "Lãnh thổ trải qua nhiều vĩ độ, địa hình phức tạp", ["thổ trải dài trên nhiều vĩ độ và đặc điểm của địa hình"]],
  ["dl1", "Nằm sát khu vực Bắc Mỹ", "Gần thị trường lớn và nơi có nhiều vốn", ["rộng lớn và nơi cung cấp nguồn đầu tư quan trọng"]],
  // ---- Địa lí, Đề 2 ----
  ["dl2", "kết quả của khu vực hoá, không phải tổ chức kinh tế toàn cầu", "ASEAN", ["liên kết khu vực đã hình thành như"]],
  ["dl2", "trở thành thành viên thứ 150", "Tổ chức Thương mại Thế giới (WTO)", ["là thành viên thứ 150 của tổ chức này từ năm 2007"]],
  ["dl2", "gần hai phần ba mức tiêu thụ của cả thế giới", "Năng lượng hoá thạch", ["năng lượng hoá thạch chiếm 64,8%"]],
  ["dl2", "Việt Nam đã cử nhiều sĩ quan, bác sĩ quân y", "Gìn giữ hoà bình ở nơi có xung đột", ["gìn giữ hoà bình của Việt Nam"]],
  ["dl2", "Các nước phát triển hiện nay tập trung làm ra", "Sản phẩm có hàm lượng công nghệ cao", ["các sản phẩm có hàm lượng khoa học"]],
  ["dl2", "Khu vực hoá và toàn cầu hoá kinh tế có quan hệ", "Bổ sung cho nhau, cùng làm các nước gắn kết hơn", ["Khu vực hoá kinh tế bổ sung cho toàn cầu hoá kinh tế"]],
  ["dl2", "làm vấn đề môi trường thêm nặng nề", "Sản xuất, vận chuyển và rác thải đều tăng", ["phát thải khí nhà kính", "rác thải nhựa"]],
  ["dl2", "toàn bộ khí đốt của nước K", "Mua từ nhiều nguồn, tự làm thêm điện tái tạo", []],
  ["dl2", "Con vật nào sau đây có nguồn gốc ở Mỹ La tinh", "Lạc đà La-ma", ["lạc đà Nam Mỹ (La-ma)"]],
  ["dl2", "Loại đất đỏ sinh ra từ dung nham núi lửa", "Sơn nguyên Bra-xin và Guy-a-na", ["phủ đất feralit hình thành từ dung"]],
  ["dl2", "Nghề khai thác thuỷ sản của Mỹ La tinh", "Vùng biển Thái Bình Dương", ["nhất là ở vùng biển Thái Bình"]],
  ["dl2", "Hai nhóm vật nuôi chủ yếu", "bò và gia cầm", ["là bò, gia cầm"]],
  ["dl2", "một nửa lượng kim loại nào", "Bạc", ["50% lượng bạc"]],
  ["dl2", "nhiều nước quanh năm", "Chảy qua vùng nóng ẩm, mưa nhiều", ["sông nhiều nước quanh năm như A-ma-dôn, Ô-ri-nô-cô"]],
  ["dl2", "GDP của Mỹ La tinh giảm tới 6,6%", "Dịch bệnh làm sản xuất, du lịch đình trệ", ["ảnh hưởng của thiên tai, dịch bệnh"]],
  ["dl2", "bán nhiều nho, anh đào tươi của Chi-lê", "Ở bán cầu Nam nên mùa quả trái với Hoa Kỳ", []]
];
// cụm chữ của sách làm căn cứ cho các câu ở CHECKS và cho lời giải
const SACH_CO = {
  "lich-su-11": ["từ giữa thế kỉ XVI đến đầu thế", "giải phóng dân tộc, lập nên quốc gia mới", "tình trạng phân tán về chính trị", "nông dân, công nhân, nô lệ ở 13 thuộc địa là lực lượng chính", "càng triệt để", "phải xoá bỏ triệt để nền quân chủ", "1/4 diện tích và 1/4 dân số thế giới",
    "Sơ đồ sự xác lập của chủ nghĩa tư bản ở châu Âu và Bắc Mỹ", "năm các thuộc địa giành được độc lập", "cuộc đấu tranh thống nhất I-ta-li-a"],
  "dia-li-11": ["diện tích khoảng 20 triệu km", "rất cao (từ 0,800 trở lên), cao (từ 0,700 đến dưới 0,800)", "có số dân 652,3 triệu người", "(211,8 triệu người), Mê-hi-cô (127,8 triệu người)", "tỉ lệ tăng dân số của khu vực năm 2020 là 0,94%", "cơ cấu dân số già dẫn đến thiếu hụt lao động",
    "tiến hành công nghiệp hoá từ sớm", "Tốc độ đô thị hoá diễn ra nhanh, song tỉ lệ dân thành thị chưa cao", "đô thị với số dân trên 1 triệu người", "chênh lệch giàu nghèo", "trong thời kì dân số vàng", "tăng tỉ trọng ngành dịch vụ"]
};
const gop1 = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu)
  const s = " " + gop1(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  const thieu = SACH_CO[m.sach].concat(TRA.filter((r) => r[0].startsWith(m.ki)).flatMap((r) => r[3])).filter((c) => !s.includes(" " + gop1(c) + " "));
  assert.deepEqual(thieu, [], "cụm không có trong chữ của sách " + m.sach);
});

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { t: m[2], x: +a.x, y: +a.y, b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const doan = (svg, loc = () => true) => tags(svg, "line").filter(loc).map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2, stroke: l.stroke, dash: l["stroke-dasharray"] || "" }));
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const xong = (svg, at, v) => { chuHinh(svg, at); daDoc.add(svg); return v; };
// thang đo thẳng đều từ các cặp [vị trí, giá trị]: hàm đổi vị trí ra giá trị; mọi nhãn phải đặt đúng vạch (lệch dưới 0,11 đơn vị vẽ)
const thang = (P, viec) => { const s = [...P].sort((a, b) => a[1] - b[1]), a = s[0], b = s[s.length - 1], k = (b[1] - a[1]) / (b[0] - a[0]);
  assert.ok(s.length >= 3 && Number.isFinite(k) && k !== 0, viec + ": có từ ba nhãn"); s.forEach((p) => assert.ok(Math.abs(p[0] - (a[0] + (p[1] - a[1]) / k)) < 0.11, viec + ": nhãn " + p[1] + " không đặt đúng vạch"));
  return (x) => a[1] + (x - a[0]) * k; };
const trongDaGiac = (p, P) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < ((P[j][0] - P[i][0]) * (p[1] - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };

/* Các thanh thời kì trên trục năm (mũi tên ở đầu phải): mỗi năm ghi dưới một vạch nét đứt; mỗi thanh có nhãn “(k)” ở chính giữa. Trả về
   { "(k)": [năm đầu, năm cuối] }. */
const docThanhNam = (svg, at) => {
  const T = texts(svg), L = doan(svg), tr = mot(L.filter((l) => l.y1 === l.y2), at + ": trục ngang"), mui = diem(mot(tags(svg, "polygon"), at + ": mũi tên của trục").points), ra = {};
  assert.ok(Math.max(...mui.map((p) => p[0])) > tr.x2 && mui.some((p) => p[1] === tr.y1), at + ": mũi tên ở đầu phải của trục");
  const f = thang(T.filter((t) => /^\d{4}$/.test(t.t)).map((t) => { assert.ok(t.y > tr.y1 && L.some((l) => l.x1 === l.x2 && l.dash && Math.abs(l.x1 - t.x) < 0.11 && l.y2 > tr.y1), at + ": năm " + t.t + " ở dưới một vạch"); return [t.x, +t.t]; }), at + ": trục năm");
  tags(svg, "rect").forEach((r) => { const x = +r.x, y = +r.y, w = +r.width, h = +r.height, t = mot(T.filter((t) => /^\(\d\)$/.test(t.t) && t.anchor === "middle" && Math.abs(t.x - (x + w / 2)) < 0.11 && t.y > y && t.y < y + h), at + ": nhãn ở giữa mỗi thanh");
    assert.ok(y + h < tr.y1, at + ": thanh nằm trên trục"); ra[t.t] = [f(x), f(x + w)].map((n) => { assert.ok(Math.abs(n - Math.round(n)) < 0.2, at + ": đầu thanh ở năm nguyên"); return Math.round(n); }); });
  assert.equal(T.length, Object.keys(ra).length + T.filter((t) => /^\d{4}$/.test(t.t)).length, at + ": mọi chữ là năm hay nhãn của thanh"); return xong(svg, at, ra);
};
// trục số của biểu đồ cột, biểu đồ đường: số ở đầu trái mỗi đường lưới, đơn vị ở trên cùng; trả về { T, day, f } (f đổi vị trí ra giá trị, f.moi là số
// đơn vị trên một đơn vị vẽ)
const trucSo = (svg, donVi, at) => {
  const T = texts(svg), lu = doan(svg, (l) => l.stroke === "line"), day = Math.max(...lu.map((l) => l.y1)), x0 = Math.min(...lu.map((l) => l.x1));
  const P = lu.map((l) => [l.y1, val(mot(T.filter((t) => t.anchor === "end" && t.x < x0 && Math.abs(t.y - 5 - l.y1) < 0.11), at + ": số của đường lưới").t)]), g = thang(P, at + ": trục số"), f = (y) => g(y);
  f.moi = Math.abs(g(1) - g(0)); assert.ok(T.some((t) => t.t === donVi && t.y < Math.min(...lu.map((l) => l.y1))), at + ": trục ghi đơn vị");
  // số ghi ở cột, ở chấm không bị đường lưới nào cắt ngang (chữ số cao khoảng 0,72 cỡ chữ, chân ở đường gốc)
  T.filter((t) => t.anchor === "middle" && t.y <= day && /\d/.test(t.t)).forEach((t) => lu.forEach((l) => assert.ok(l.y1 < t.y - 0.72 * t.fs || l.y1 > t.y + 0.5, at + ": đường lưới cắt qua số " + t.t)));
  return { T, day, f };
};
// tên trong chú giải: ô màu (hay đoạn đường) ở dưới biểu đồ, tên ngay bên phải
const tenChuGiai = (T, x, y, at) => mot(T.filter((t) => t.anchor === "start" && t.x > x && t.x < x + 12 && Math.abs(t.y - y) < 14), at + ": tên ở chú giải").t;
/* Biểu đồ cột một hay hai, ba dãy: số ghi ngay trên đỉnh mỗi cột (cột bằng 0 thì chỉ có số ở sát đường đáy); tên nhóm (một hay hai dòng) ở dưới nhóm;
   từ hai dãy thì có chú giải ở dưới cùng. Trả về { tên nhóm: giá trị } hay { tên nhóm: { tên dãy: giá trị } }. */
const docCotTren = (svg, donVi, at) => {
  const { T, day, f } = trucSo(svg, donVi, at), hcn = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill })), cot = hcn.filter((r) => r.y <= day), cgO = hcn.filter((r) => r.y > day);
  assert.ok(Math.abs(f(day)) < 1e-9, at + ": số 0 ở đường đáy");
  const cg = cgO.map((r) => ({ fill: r.fill, ten: tenChuGiai(T, r.x + r.w, r.y + r.h, at) })), duoi = T.filter((t) => t.anchor === "middle" && t.y > day), X = [...new Set(duoi.map((t) => t.x))].sort((a, b) => a - b);
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, at + ": mỗi dãy một màu"); const nhom = X.map((x) => ({ x, ten: duoi.filter((t) => t.x === x).sort((a, b) => a.y - b.y).map((t) => t.t).join(" ") })), ra = {};
  const gan_ = (x) => [...nhom].sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0].ten, S = T.filter((t) => t.anchor === "middle" && t.y <= day), dung = new Set();
  const ghi = (n, d, v) => { if (!cg.length) { assert.ok(!(n in ra), at + ": mỗi nhóm một cột"); ra[n] = v; return; } ra[n] = ra[n] || {}; assert.ok(!(d in ra[n]), at + ": mỗi nhóm một cột của mỗi dãy"); ra[n][d] = v; };
  cot.forEach((r) => { const cx = r.x + r.w / 2, t = mot(S.filter((t) => Math.abs(t.x - cx) < 0.11 && Math.abs(t.y - (r.y - 5)) < 0.11), at + ": số trên đỉnh cột"), v = val(t.t); dung.add(t);
    assert.ok(Math.abs(r.y + r.h - day) < 0.16 && Math.abs(f(r.y) - v) <= 0.06 * f.moi + 1e-9, at + ": số " + t.t + " khớp bề cao cột"); ghi(gan_(cx), cg.length ? mot(cg.filter((c) => c.fill === r.fill), at + ": màu cột có trong chú giải").ten : "", v); });
  // số còn lại: cột bằng 0 của biểu đồ một dãy
  S.filter((t) => !dung.has(t)).forEach((t) => { assert.ok(!cg.length && t.t === "0" && Math.abs(t.y - (day - 5)) < 0.11, at + ": chữ “" + t.t + "” không ứng với cột nào"); ghi(gan_(t.x), "", 0); });
  assert.equal(Object.keys(ra).length, nhom.length, at + ": tên nhóm nào cũng có cột"); if (cg.length) Object.values(ra).forEach((g) => assert.deepEqual(Object.keys(g).sort(), cg.map((c) => c.ten).sort(), at + ": nhóm nào cũng đủ các dãy"));
  return xong(svg, at, ra);
};
/* Biểu đồ hai đường: năm ở dưới, cách đều; mỗi đường một màu, một kiểu nét, tên ở chú giải; mỗi chấm một số ở ngay trên hay ngay dưới, không bị đường
   nào cắt qua; điểm đầu chung của hai đường chỉ ghi số một lần. Trả về { tên: { năm: giá trị } }. */
const docHaiDuong = (svg, donVi, at) => {
  const { T, day, f } = trucSo(svg, donVi, at), nam = thang(T.filter((t) => /^\d{4}$/.test(t.t) && t.y > day).map((t) => [t.x, +t.t]), at + ": trục năm"), duong = tags(svg, "polyline").map((p) => ({ P: diem(p.points), stroke: p.stroke, dash: p["stroke-dasharray"] || "" })), ra = {};
  const cg = doan(svg, (l) => +l.y1 > day && l.stroke !== "line").map((l) => ({ stroke: l.stroke, dash: l.dash, ten: tenChuGiai(T, l.x2, l.y1 + 5, at) })), S = T.filter((t) => t.anchor === "middle" && t.y <= day), cham = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], fill: c.fill }));
  assert.ok(duong.length === 2 && duong[0].stroke !== duong[1].stroke && duong[0].dash !== duong[1].dash, at + ": hai đường khác màu, khác kiểu nét"); let soCham = 0;
  duong.forEach((d) => { const ten_ = mot(cg.filter((c) => c.stroke === d.stroke && c.dash === d.dash), at + ": đường có trong chú giải").ten; ra[ten_] = {};
    d.P.forEach((p, i) => { const v = Math.round(f(p[1])), n = nam(p[0]); assert.ok(Math.abs(f(p[1]) - v) < 0.06 * f.moi && Math.abs(n - Math.round(n)) < 0.01, at + ": điểm ở năm nguyên, giá trị nguyên"); ra[ten_][Math.round(n)] = v;
      const co = cham.some((c) => c.fill === d.stroke && kc(c.p, p) < 0.11), chung = duong.some((e) => e !== d && kc(e.P[i], p) < 0.11); assert.ok(co || chung, at + ": chấm ở mỗi điểm của đường"); if (!co) return; soCham++;
      const t = mot(S.filter((t) => Math.abs(t.x - p[0]) < 0.11 && Math.abs(t.y - 5 - p[1]) < 19 && val(t.t) === v), at + ": số cạnh chấm khớp vị trí"), h = hopChu(t);
      duong.forEach((e) => e.P.slice(1).forEach((q, j) => { for (let k = 0; k <= 60; k++) { const x = e.P[j][0] + ((q[0] - e.P[j][0]) * k) / 60, y = e.P[j][1] + ((q[1] - e.P[j][1]) * k) / 60; assert.ok(x < h[0] || x > h[2] || y < h[1] - 1 || y > t.y + 1.5, at + ": đường cắt qua số " + t.t); } })); }); });
  assert.ok(soCham === cham.length && soCham === S.length, at + ": mỗi chấm một số"); return xong(svg, at, ra);
};
/* Lược đồ lưới của châu Mỹ: kinh tuyến (nét đứt dọc màu muted, “k°T” ở dưới), vĩ tuyến (nét đứt ngang, “k°B”, “0°”, “k°N” bên trái), đường bờ là một đa giác,
   mỗi nơi một chấm có nhãn “(k)” gần nhất ở bên cạnh, không đường lưới nào cắt qua nhãn. Trả về { diem: { "(k)": [vĩ độ, kinh độ] }, bo } (bắc, đông dương). */
const docLuocDo = (svg, at) => {
  const T = texts(svg), L = doan(svg, (l) => l.stroke === "muted" && l["stroke-dasharray"]), doc = L.filter((l) => l.x1 === l.x2), ngang = L.filter((l) => l.y1 === l.y2), ra = {}, vi = (s) => (s === "0°" ? 0 : parseInt(s, 10) * (s.endsWith("N") ? -1 : 1));
  const X = thang(doc.map((l) => [l.x1, -parseInt(mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2 && /^\d+°T$/.test(t.t)), at + ": số độ của kinh tuyến").t, 10)]), at + ": kinh tuyến");
  const Y = thang(ngang.map((l) => [l.y1, vi(mot(T.filter((t) => t.anchor === "end" && Math.abs(t.y - 5 - l.y1) < 0.11 && t.x < l.x1 && /^(?:\d+°[BN]|0°)$/.test(t.t)), at + ": số độ của vĩ tuyến").t)]), at + ": vĩ tuyến");
  assert.ok(X(200) > X(100) && Y(10) > Y(100), at + ": kinh độ tăng sang phải, vĩ độ tăng lên trên"); const N = T.filter((t) => /^\(\d\)$/.test(t.t)), C = tags(svg, "circle").map((c) => [+c.cx, +c.cy]);
  const giua = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; }; assert.equal(N.length, C.length, at + ": mỗi chấm một nhãn");
  C.forEach((c) => { const t = [...N].sort((a, b) => kc(giua(a), c) - kc(giua(b), c))[0], h = hopChu(t); assert.ok(kc(giua(t), c) < 28 && !(t.t in ra) && [...C].sort((a, b) => kc(a, giua(t)) - kc(b, giua(t)))[0] === c, at + ": nhãn " + t.t + " ở cạnh đúng một chấm");
    assert.ok(doc.every((l) => l.x1 < h[0] || l.x1 > h[2]) && ngang.every((l) => l.y1 < h[1] || l.y1 > h[3]), at + ": đường lưới cắt qua nhãn " + t.t); ra[t.t] = [Y(c[1]), X(c[0])]; });
  const bo = diem(mot(tags(svg, "polygon"), at + ": đường bờ").points).map((p) => [Y(p[1]), X(p[0])]); return xong(svg, at, { diem: ra, bo });
};
/* Bảng: khung là hình chữ nhật, đường kẻ dọc và ngang chia ô; mỗi ô có chữ nằm trọn trong ô. Trả về mảng các hàng, mỗi ô ghép các dòng chữ. */
const docBang = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung bảng"), L = doan(svg), Y = [+k.y, ...L.filter((l) => l.y1 === l.y2).map((l) => l.y1), +k.y + +k.height].sort((a, b) => a - b), X = [+k.x, ...L.filter((l) => l.x1 === l.x2).map((l) => l.x1), +k.x + +k.width].sort((a, b) => a - b), T = texts(svg);
  const o = (t) => { const h = hopChu(t), i = Y.findIndex((y) => y > t.y) - 1, j = X.findIndex((x) => x > t.x) - 1; assert.ok(h[0] >= X[j] - 0.5 && h[2] <= X[j + 1] + 0.5, at + ": chữ “" + t.t + "” nằm trong ô"); return [i, j]; };
  const ra = Y.slice(1).map(() => X.slice(1).map(() => [])); T.forEach((t) => { const [i, j] = o(t); ra[i][j].push(t); });
  assert.ok(ra.every((h) => h.every((c) => c.length)), at + ": ô nào cũng có chữ"); return xong(svg, at, ra.map((h) => h.map((c) => c.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "))));
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: ls1, ls2 (Lịch sử Đề 1, Đề 2), dl1, dl2 (Địa lí); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa chọn đúng, mảng các ô
   phải của câu nối cột, hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai (tính
   được thì tính); chonDung: từng lựa chọn của câu nhận xét biểu đồ kèm nhận định tính được, phải có đúng một lựa chọn đúng; essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => thuong(o) === thuong(chu_)), "lựa chọn “" + chu_ + "”");
const motLuaChon = (q, f) => mot(q.o.filter(f), "lựa chọn thoả điều kiện");
const y4 = (q, ...Y) => { Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
const chonDung = (q, ...D) => { assert.equal(D.length, q.o.length); const L = D.map(([r, d]) => [mot(q.o.filter((o) => r.test(o)), "lựa chọn khớp " + r), d]); assert.equal(new Set(L.map((x) => x[0])).size, q.o.length, "mỗi lựa chọn một nhận định"); return mot(L.filter((x) => x[1]), "lựa chọn đúng")[0]; };
const tron = (x, d = 0) => Math.round(x * 10 ** d + 1e-9) / 10 ** d;
const namTrong = (n, [a, b]) => n >= a && n <= b;
// tên nước, tên nơi ở lựa chọn “A và B” → các năm kết thúc cách mạng
const namXacLap = (o) => o.split(" và ").map((x) => (assert.ok((x === "Mỹ" ? "Bắc Mỹ" : x) in CACH_MANG, "có năm của " + x), CACH_MANG[x === "Mỹ" ? "Bắc Mỹ" : x][1]));
// số nước giành độc lập từ năm a đến năm b theo bảng DOC_LAP
const demNuoc = (a, b) => Object.values(DOC_LAP).filter((n) => namTrong(n, [a, b])).length;
const TIEN_DE = { "kinh tế": /thuê thợ, làm hàng đem bán/, "chính trị": /Nhà vua lập toà án riêng/, "tư tưởng": /quán cà phê thành nơi người dân bàn chuyện tự do, bình đẳng/, "xã hội": /bị quý tộc coi thường, hai bên ngày càng mâu thuẫn/ };
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => luaChon(q, dung) })).concat([
  // ---- Lịch sử, Đề 1 ----
  { id: "ls1", has: "bốn nhóm tiền đề của cách mạng tư sản", right: (q) => q.o.map((o) => { const n = /: tiền đề (.+)\.$/.exec(o)[1]; return mot(Object.keys(TIEN_DE).filter((k) => TIEN_DE[k].test(o)), "chi tiết thuộc một nhóm") === n; }) },
  { id: "ls1", has: "các nhà buôn ở Bô-xtơn năm 1765", right: (q) => { assert.ok(/cấm dựng thêm lò/.test(q.q) && /tàu nước khác không được vào cảng/.test(q.q) && /Một chủ đồn điền từ miền Nam ra mua hàng cũng bực bội/.test(q.q));
    return y4(q, [/^Nghề rèn ở thuộc địa đã khá phát triển/, /không thua gì hàng Luân Đôn/.test(q.q)], [/để thuộc địa tự do buôn bán với các nước khác/, false], [/^Chủ đồn điền ở miền Nam hài lòng với luật của nước Anh/, false], [/phải thoát khỏi sự trói buộc của chính quốc/, true]); } },
  { id: "ls1", has: "ghi nỗi bất bình và mong muốn vào những cuốn sổ", essay: (q) => { assert.ok(/đóng vai một nông dân Pháp/.test(q.q) && /^Bài gợi ý: a\) Nhà tôi /.test(q.x)); coThang(q, "nhiều thứ tô, thuế cho lãnh chúa", "làm việc không công cho lãnh chúa, đóng góp cho nhà thờ", "bình đẳng trước pháp luật", "Quốc hội do dân bầu"); coX(q, "cho lãnh chúa", "cho nhà thờ", "làm không công cho lãnh chúa", "Quốc hội do dân bầu ra"); } },
  { id: "ls1", has: "Đến nửa sau thế kỉ XVII, chủ nghĩa tư bản đã được xác lập", right: (q) => motLuaChon(q, (o) => namXacLap(o).every((n) => n <= 1700)) },
  { id: "ls1", has: "giành được độc lập sớm nhất, vào năm 1804", right: (q) => { const nam = (o) => (o === "Cu-ba" ? 1898 : DOC_LAP[o]); assert.ok(q.o.every(nam)); coX(q, "Mê-hi-cô, Pê-ru giành độc lập năm " + DOC_LAP["Mê-hi-cô"]); assert.equal(DOC_LAP["Mê-hi-cô"], DOC_LAP["Pê-ru"]); assert.equal(Math.min(...Object.values(DOC_LAP)), 1804);
    return motLuaChon(q, (o) => nam(o) === Math.min(...q.o.map(nam))); } },
  { id: "ls1", has: "sáu hãng đèn lớn họp kín", right: (q) => { assert.ok(/Nhà máy của ai người nấy giữ/.test(q.q) && /không bán dưới một mức giá/.test(q.q) && /doạ các cửa hiệu không được lấy hàng của tôi/.test(q.q));
    return y4(q, [/^Sáu hãng đèn đã gộp lại thành một công ty/, false], [/nhằm giữ giá bán ở mức cao/, true], [/^Pháp luật buộc các hãng/, false], [/^Xưởng nhỏ gặp khó vì bị các hãng lớn chèn ép/, true]); } },
  { id: "ls1", has: "số nước Mỹ La-tinh giành được độc lập trong từng khoảng mười năm", right: (q) => { const d = docCotTren(q.svg, "Số nước", "số nước giành độc lập"), K = [1801, 1811, 1821, 1831, 1841], s = K.map((a) => { const n = a + " – " + (a + 9); assert.equal(d[n], demNuoc(a, a + 9), "số nước trong " + n + " theo lược đồ của sách"); return d[n]; }), tong = sum(s);
    assert.ok(tong === Object.keys(DOC_LAP).length && Object.keys(d).length === K.length); coX(q, s.join(" + ") + " = " + tong + " (nước)", "có " + s[2] + " nước", "có " + (s[0] + s[1]) + " nước");
    return chonDung(q, [/^Hơn nửa số nước giành độc lập trong những năm 1821 – 1830$/, s[2] > tong / 2], [/tăng đều qua từng khoảng/, s.every((v, i) => !i || v > s[i - 1])], [/^Từ năm 1831 trở đi, không còn nước nào/, s[3] + s[4] === 0], [/^Phần lớn các nước đã giành độc lập trước năm 1821$/, s[0] + s[1] > tong / 2]); } },
  { id: "ls1", has: "hãng công nghệ Q báo lãi kỉ lục", right: (q) => { const [k] = so(q.q, "tiền thuê nhà tăng #% trong ba năm"); assert.ok(k > 0 && /thu nhập gần như đứng yên/.test(q.q) && /nâng mức lương tối thiểu và cho xây thêm nhà giá rẻ/.test(q.q));
    return y4(q, [/^Trình độ khoa học, công nghệ cao là một thế mạnh/, true], [/đời sống của người giao hàng cũng khá lên/, false], [/^Nhà nước tìm cách điều chỉnh để làm dịu mâu thuẫn/, true], [/khoảng cách giàu nghèo ở đây đã được xoá bỏ/, false]); } },
  // ---- Lịch sử, Đề 2 ----
  { id: "ls2", has: "Bốn thanh (1), (2), (3), (4)", right: (q) => { const d = docThanhNam(q.svg, "thanh thời kì"), CM = ["Hà Lan", "Anh", "Bắc Mỹ", "Pháp", "I-ta-li-a", "Đức", "Nhật Bản", "Trung Quốc"], dau = Math.min(...CM.map((k) => CACH_MANG[k][0])), cuoi = Math.max(...CM.map((k) => CACH_MANG[k][0]));
    assert.ok(Object.keys(d).length === 4 && dau === 1566 && cuoi === 1911); const k = mot(Object.keys(d).filter((k) => d[k][0] <= dau && d[k][1] >= cuoi), "thanh chứa mọi cuộc cách mạng"); coX(q, "khoảng những năm 1560", "khoảng năm 1910", "Chỉ thanh " + k + " trải đủ"); return "Thanh " + k; } },
  { id: "ls2", has: "Nối mỗi cuộc đấu tranh với mục tiêu riêng", right: (q) => { const M = [[/^Cách mạng Pháp/, /^Lật đổ ông vua chuyên chế trong nước$/], [/13 thuộc địa ở Bắc Mỹ/, /^Thoát khỏi chính quốc, lập quốc gia mới$/], [/ở Đức, I-ta-li-a/, /^Chấm dứt cảnh lãnh thổ bị chia cắt$/]];
    assert.ok(q.r.some((r) => r === "Đưa nhà vua trở lại ngôi báu")); return q.l.map((l) => mot(q.r.filter((r) => mot(M.filter((m) => m[0].test(l)), "dòng của bảng")[1].test(r)), "ô phải của “" + l + "”")); } },
  { id: "ls2", has: "những người lãnh đạo và tham gia cách mạng tư sản", right: (q) => y4(q, [/^Ở Anh, người đứng đầu cuộc cách mạng là nông dân và thợ thủ công/, false], [/càng đông, càng bền bỉ thì cách mạng càng triệt để/, true], [/^Ở Bắc Mỹ, nhiều nô lệ và công nhân cũng góp sức/, true], [/^Ở Pháp, giai cấp tư sản cùng quý tộc phong kiến lãnh đạo cách mạng/, false]) },
  { id: "ls2", has: "Nước Pháp không cần vua nữa", right: (q) => motLuaChon(q, (o) => CHU_TRUONG[o] === "bỏ ngôi vua") },
  { id: "ls2", has: "nhật kí của một thợ mộc ở Pa-ri", right: (q) => { assert.ok(/mở thêm xưởng phải xin phép, chở hàng sang tỉnh bên phải nộp thuế ở từng trạm/.test(q.q) && /nhà vua cầm quyền là do dân giao cho/.test(q.q) && /thợ thuyền, người bán rau và cả các ông chủ cùng xuống đường/.test(q.q));
    return y4(q, [/^Lời than của ông chủ cho thấy chế độ cũ kìm hãm kinh tế tư bản/, true], [/^Cuốn sách được đọc tối qua chịu ảnh hưởng của Triết học Ánh sáng/, true], [/^Người thợ mộc và ông chủ đứng về hai phía đối lập/, false], [/^Những người xuống đường có của cải, địa vị khác nhau/, true]); } },
  { id: "ls2", has: "Năm 1914, thuộc địa của nước Anh chiếm", right: (q) => { coX(q, "cứ bốn người"); return "Khoảng " + (1 / 4) * 100 + "%"; } },
  { id: "ls2", has: "tỉ trọng các nguồn năng lượng mà một nước tư bản", right: (q) => { const d = docCotTren(q.svg, "%", "nguồn năng lượng"), a = d[1973], b = d[2023], D = "Dầu mỏ", K = "Than, khí", T = "Tái tạo"; [a, b].forEach((x) => assert.equal(x[D] + x[K] + x[T], 100, "ba nguồn cộng lại 100%"));
    coX(q, `tăng từ ${a[T]}% lên ${b[T]}%`, `dầu mỏ giảm từ ${a[D]}% xuống ${b[D]}%`, `than và khí đốt giảm từ ${a[K]}% xuống ${b[K]}%`); const hang = (k) => Object.values(b).filter((v) => v > b[k]).length + 1;
    return chonDung(q, [/^Nước này vẫn dựa nhiều nhất vào dầu mỏ$/, hang(D) === 1 && a[D] > a[K]], [/^Giá dầu không còn ảnh hưởng đến nước này$/, b[D] === 0], [/^Than, khí đốt chiếm tỉ trọng ngày càng lớn$/, b[K] > a[K]], [/^Nguồn tái tạo đã vượt than và khí đốt$/, b[T] > b[K]]); } },
  { id: "ls2", has: "Trong buổi thuyết trình về châu Á, Bách nói", essay: (q) => { const nam = CACH_MANG["Nhật Bản"][0]; coX(q, "Duy tân Minh Trị, bắt đầu từ năm " + nam, "giữ được độc lập", "chiếm Triều Tiên"); coThang(q, "Duy tân Minh Trị", "giữ được độc lập", "chiếm thuộc địa ở Đông Bắc Á", "mỗi lĩnh vực 0,25 điểm"); } },
  { id: "ls2", has: "Các ý sau nói về sự ra đời của Liên Xô", right: (q) => { coX(q, "đến tận năm 1933 mới đặt quan hệ ngoại giao"); const RA_DOI = 1922;
    return y4(q, [/^Khi Liên Xô mới ra đời, các nước tư bản lớn đều ủng hộ/, 1933 <= RA_DOI], [/^Những nước đầu tiên vào Liên Xô đều đã có chính quyền Xô viết/, true], [/đã gồm cả Hung-ga-ri và Tiệp Khắc/, false], [/các nước cộng hoà phải giải tán chính quyền riêng/, false]); } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "so sánh nhóm nước phát triển với nhóm nước đang phát triển", right: (q) => { coX(q, `ở Đức đã học trung bình ${vn(DI_HOC["Đức"])} năm, ở Việt Nam là ${vn(DI_HOC["Việt Nam"])} năm`);
    return y4(q, [/bắt tay vào công nghiệp hoá sớm hơn/, true], [/dễ rơi vào cảnh thiếu lao động hơn/, true], [/đô thị hoá diễn ra chậm/, false], [/^Người dân nhóm nước phát triển có số năm đi học trung bình thấp hơn/, DI_HOC["Đức"] < DI_HOC["Việt Nam"]]); } },
  { id: "dl1", has: "GNI của nước H phải tăng thêm bao nhiêu", right: (q) => { const [dan, gni] = so(q.q, "có # triệu dân, GNI là # tỉ USD"), [muc] = so(q.q, "mức thu nhập cao là # USD/người"); assert.equal(q.unit, "tỉ USD");
    coX(q, `${vn(muc)} × ${dan} = ${vn(muc * dan)} (triệu USD), tức là ${vn((muc * dan) / 1000)} tỉ USD`, `${vn((muc * dan) / 1000)} − ${gni} = ${vn((muc * dan) / 1000 - gni)}`, `${vn(gni * 1000)} : ${dan} = ${vn((gni * 1000) / dan)} (USD)`); return (muc * dan) / 1000 - gni; } },
  { id: "dl1", has: "nước V thu được từ xuất khẩu", right: (q) => { const d = docCotTren(q.svg, "Tỉ USD", "xuất nhập khẩu"), N = Object.keys(d), X = N.map((n) => d[n]["Xuất khẩu"]), K = N.map((n) => d[n]["Nhập khẩu"]), C = X.map((x, i) => x - K[i]); assert.deepEqual(N, ["2014", "2017", "2020", "2023"]);
    assert.deepEqual(C.map((c) => c > 0), [false, false, true, true]); coX(q, `${X[3]} − ${K[3]} = ${C[3]} (tỉ USD)`, "năm 2014, 2017 nhập khẩu cao hơn; năm 2020, 2023 xuất khẩu cao hơn");
    return chonDung(q, [/^Nước V bán ra nhiều hơn mua vào trong năm 2020$/, C[2] > 0], [/^Năm 2014 là năm nước V xuất siêu nhiều nhất$/, C[0] === Math.max(...C)], [/^Số tiền nhập khẩu giảm dần qua các năm$/, K.every((v, i) => !i || v < K[i - 1])], [/^Năm 2023, nước V nhập siêu 20 tỉ USD$/, -C[3] === 20]); } },
  { id: "dl1", has: "Xã của bạn Ngân trồng nhiều xoài", essay: (q) => { coThang(q, "có thêm nơi bán", "giá cao hơn; học được kĩ thuật mới", "dựa quá nhiều vào một nước mua", "tìm thêm nơi mua"); coX(q, "hiệp định thương mại", "một nơi mua", "tìm thêm khách"); } },
  { id: "dl1", has: "Khu vực Mỹ La tinh rộng khoảng bao nhiêu", right: (q) => { assert.ok((MLT.dienTich * 1000) / VN.dienTich > 60 && tron(MLT.dan / VN.dan) === 7); coX(q, "gấp hơn 60 lần nước ta", "khoảng 7 lần", "42 triệu km² là diện tích của cả châu Mỹ"); return "Khoảng " + MLT.dienTich + " triệu km²"; } },
  { id: "dl1", has: "thiên nhiên Mỹ La tinh và ảnh hưởng của nó", right: (q) => y4(q, [/^Vùng núi phía tây dễ gặp động đất, núi lửa/, true], [/^Vùng Ca-ri-bê thuận lợi cho du lịch biển nhưng hay gặp bão/, true], [/^Phía đông Nam Mỹ phần lớn là núi cao trên 5 000 m/, false], [/^Đồng bằng La Pla-ta có đất phù sa/, true]) },
  { id: "dl1", has: "Khu vực này xuất siêu bao nhiêu", right: (q) => { const [x, n] = so(q.q, "trị giá # tỉ USD, mua vào # tỉ USD"); assert.deepEqual([x, n, q.unit], [MLT.xuat, MLT.nhap, "tỉ USD"]); const c = tron(x - n, 1); coX(q, `${vn(x)} − ${vn(n)} = ${vn(c)} (tỉ USD)`); return c; } },
  { id: "dl1", has: "GDP (tỉ USD) và GDP/người (USD) của bốn nước", right: (q) => { const [dau, ...h] = docBang(q.svg, "GDP bốn nước"), G = Object.fromEntries(h.map((d) => [d[0], d.slice(1).map(val)])); assert.deepEqual(dau, ["Nước", "GDP 2000", "GDP 2020", "GDP/người 2020"]); assert.deepEqual(G, GDP, "số liệu như Bảng 7.1 của sách");
    const N = Object.keys(G), lon = (k) => N.reduce((a, b) => (G[b][k] > G[a][k] ? b : a)), be = (k) => N.reduce((a, b) => (G[b][k] < G[a][k] ? b : a)), lan = (n) => G[n][1] / G[n][0]; const [, m, c, b] = ["", "Mê-hi-cô", "Chi-lê", "Bra-xin"];
    coX(q, `${vn(G[m][1])} : ${vn(G[m][0])} ≈ ${vn(tron(lan(m), 1))} (lần)`, `${vn(G[c][1])} : ${vn(G[c][0])} ≈ ${vn(tron(lan(c), 1))} (lần)`, `Bra-xin tăng khoảng ${vn(tron(lan(b), 1))} lần`, `GDP/người chỉ ${vn(G[b][2])} USD`); assert.ok(lan(m) < 2 && lan("Ác-hen-ti-na") < 2, "hai nước kia chưa tới 2 lần");
    return y4(q, [/^Năm 2020, nước có GDP lớn nhất lại có GDP\/người thấp nhất trong bốn nước/, lon(1) === be(2)], [/GDP của Mê-hi-cô tăng hơn gấp đôi/, lan(m) > 2], [/^Tính theo số lần, GDP của Chi-lê tăng nhanh nhất từ năm 2000 đến năm 2020/, N.every((n) => n === c || lan(n) < lan(c))], [/^Năm 2020, GDP của Bra-xin lớn hơn tổng GDP của Ác-hen-ti-na và Mê-hi-cô/, G[b][1] > G["Ác-hen-ti-na"][1] + G[m][1]]); } },
  { id: "dl1", has: "Hai nước gộp lại có số dân bằng bao nhiêu phần trăm", right: (q) => { const [b, m, k] = so(q.q, "Bra-xin có # triệu người, Mê-hi-cô có # triệu người, cả khu vực Mỹ La tinh có # triệu người"); assert.deepEqual([b, m, k, q.unit], [MLT.braxin, MLT.mehico, MLT.dan, "%"]); const r = tron(((b + m) / k) * 100);
    coX(q, `${vn(b)} + ${vn(m)} = ${vn(tron(b + m, 1))} (triệu người)`, `${vn(tron(b + m, 1))} : ${vn(k)} × 100 ≈ ${r} (%)`); return r; } },
  { id: "dl1", has: "tốc độ tăng trưởng sản lượng cà phê và đậu tương", right: (q) => { const d = docHaiDuong(q.svg, "%", "hai đường"), c = d["Cà phê"], t = d["Đậu tương"], N = Object.keys(c); assert.ok(c[2008] === 100 && t[2008] === 100 && N.length === 4); coX(q, `đậu tương tăng lên ${t[2020]}%, cà phê chỉ lên ${c[2020]}%`);
    // biểu đồ tốc độ tăng trưởng không cho biết số tấn: không kết luận được hai loại cây bằng nhau hay gấp nhau mấy lần; 2,1 lần là so với năm 2008
    assert.ok(gan(t[2020] / t[2008], 2.1) && !gan(t[2020] / c[2020], 2.1));
    return chonDung(q, [/^Sản lượng đậu tương tăng nhanh hơn cà phê$/, N.slice(1).every((n, i) => t[n] > c[n] && t[n] - t[N[i]] > c[n] - c[N[i]])], [/^Năm 2020, sản lượng của hai loại cây bằng nhau$/, false], [/^Sản lượng cà phê giảm từ năm 2012 đến năm 2016$/, c[2016] < c[2012]], [/^Năm 2020, sản lượng đậu tương gấp 2,1 lần cà phê$/, false]); } },
  { id: "dl1", has: "đánh dấu bốn nơi trên đường hàng hải", right: (q) => { const { diem: D, bo } = docLuocDo(q.svg, "lược đồ Mỹ La tinh"), noi = (k) => { const n = Object.keys(NOI).filter((x) => Math.hypot(NOI[x][0] - D[k][0], NOI[x][1] - D[k][1]) < 1.5); return mot(n, "điểm " + k + " là một nơi đã ghi"); }, ten_ = Object.fromEntries(Object.keys(D).map((k) => [noi(k), k]));
    assert.deepEqual(Object.keys(ten_).sort(), ["bờ tây Mê-hi-cô", "cửa sông A-ma-dôn", "kênh đào Pa-na-ma", "mũi đất cực nam"]); assert.ok(!trongDaGiac(NOI["bờ tây Mê-hi-cô"], bo) && trongDaGiac([-10, -55], bo) && trongDaGiac([23, -102], bo) && !trongDaGiac([0, -30], bo), "đường bờ bao đúng phần đất");
    // đường biển qua kênh đào ngắn hơn đường vòng qua mũi cực nam hàng nghìn ki-lô-mét (tính theo cung tròn lớn từng chặng)
    const km = (a, b) => { const r = Math.PI / 180, h = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(h)); }, qua = (k) => km(NOI["cảng ở Pê-ru"], NOI[k]) + km(NOI[k], NOI["Tây Âu"]);
    assert.ok(qua("mũi đất cực nam") - qua("kênh đào Pa-na-ma") > 5000); const k = ten_["kênh đào Pa-na-ma"]; coX(q, "Điểm " + k + " nằm ở chỗ hẹp nhất của Trung Mỹ, có kênh đào Pa-na-ma", "Đi qua điểm " + ten_["mũi đất cực nam"] + " ở mũi tận cùng phía nam"); return "Điểm " + k; } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "Các ý sau nói về một số tổ chức quốc tế", right: (q) => { coX(q, "ra đời năm 1945, sau Chiến tranh thế giới thứ hai", "lập ra năm 1995", "(WFP)"); return y4(q, [/^Liên hợp quốc ra đời khi Chiến tranh thế giới thứ nhất vừa kết thúc/, false], [/^WTO mong muốn việc buôn bán giữa các nước tự do, minh bạch hơn/, true], [/^IMF là tổ chức chuyên cứu trợ lương thực/, false], [/^Nhóm Ngân hàng Thế giới cũng góp sức/, true]); } },
  { id: "dl2", has: "GNI/người của Đức gấp bao nhiêu lần của Việt Nam", right: (q) => { const [v, d] = so(q.q, "GNI/người của Việt Nam là # USD, của Đức là # USD"); assert.deepEqual([v, d, q.unit], [GNI_NGUOI["Việt Nam"], GNI_NGUOI["Đức"], "lần"]); coX(q, `${vn(d)} : ${vn(v)} ≈ ${tron(d / v)} (lần)`); return tron(d / v); } },
  { id: "dl2", has: "GDP của nước Q năm 2021", right: (q) => { const [q0, a, b] = so(q.q, "GDP của nước Q năm 2021 là # tỉ USD; năm 2022 tăng #%, năm 2023 tăng #%"), n1 = q0 * (1 + a / 100), n2 = n1 * (1 + b / 100); coX(q, `${q0} × ${vn(1 + a / 100)} = ${vn(n1)} (tỉ USD)`, `${vn(n1)} × ${vn(1 + b / 100)} = ${vn(n2)} (tỉ USD)`); coX(q, "mức tăng của năm 2023 tính trên con số của năm 2022"); assert.equal(q.unit, "tỉ USD"); assert.ok(/GDP của nước Q năm 2023 là bao nhiêu tỉ USD\?$/.test(q.q) && !gan(q0 * (1 + (a + b) / 100), n2)); return n2; } },
  { id: "dl2", has: "Số liệu năm 2023 của hai nước", right: (q) => { const [hM, dv, gM] = so(q.q, "Nước M: HDI #; dịch vụ đóng góp #% GDP; cứ 100 người dân có # người từ 65 tuổi"), [hN, dk, gN] = so(q.q, "Nước N: HDI #; dầu khí đóng góp #% GDP; cứ 100 người dân có # người từ 65 tuổi"); coX(q, "từ 0,800 trở lên mới là mức rất cao; 0,752 thuộc mức cao"); assert.ok(hN >= 0.7 && gM > 20);
    return y4(q, [/^HDI của cả hai nước đều ở mức rất cao/, hM >= 0.8 && hN >= 0.8], [/^Nước M có nhiều nét của nhóm nước phát triển/, hM >= 0.8 && dv > 60 && gM >= 14 && gM > gN], [/^Kinh tế nước N dễ lao đao khi giá dầu giảm/, dk > 50], [/^Nước M có cơ cấu dân số trẻ/, gM < 7]); } },
  { id: "dl2", has: "tỉ trọng ba khu vực kinh tế trong GDP của Mỹ La tinh", right: (q) => { const d = docCotTren(q.svg, "%", "cơ cấu GDP"); assert.deepEqual(d, CO_CAU, "số liệu như Hình 7.1 của sách"); const [n, c, v] = ["Nông nghiệp", "Công nghiệp", "Dịch vụ"].map((k) => [d[k][1990], d[k][2020]]), tang = (x) => x[1] > x[0]; [0, 1].forEach((k) => assert.ok(n[k] + c[k] + v[k] < 100 && n[k] + c[k] + v[k] > 95));
    coX(q, `dịch vụ tăng từ ${vn(v[0])}% lên ${vn(v[1])}%`, `công nghiệp giảm từ ${vn(c[0])}% xuống ${vn(c[1])}%`, `nông nghiệp giảm từ ${vn(n[0])}% xuống ${vn(n[1])}%`);
    return chonDung(q, [/^Dịch vụ tăng, hai khu vực kia giảm$/, tang(v) && !tang(c) && !tang(n)], [/^Công nghiệp tăng, hai khu vực kia giảm$/, tang(c) && !tang(v) && !tang(n)], [/^Nông nghiệp đóng góp nhiều nhất$/, [0, 1].some((k) => n[k] > c[k] && n[k] > v[k])], [/^Cả ba khu vực đều tăng tỉ trọng$/, tang(n) && tang(c) && tang(v)]); } },
  { id: "dl2", has: "con người và xã hội Mỹ La tinh", right: (q) => { coX(q, `tuổi thọ trung bình tăng từ ${vn(TUOI_THO.tho[0])} năm lên ${vn(TUOI_THO.tho[1])} năm`, `số năm đi học trung bình tăng từ ${vn(TUOI_THO.hoc[0])} năm lên ${vn(TUOI_THO.hoc[1])} năm`, `giảm từ ${vn(MLT.tangDan[0])}% (năm 2000) xuống ${vn(MLT.tangDan[1])}% (năm 2020)`);
    return y4(q, [/^So với năm 2000, năm 2020 người dân sống lâu hơn và đi học nhiều năm hơn/, TUOI_THO.tho[1] > TUOI_THO.tho[0] && TUOI_THO.hoc[1] > TUOI_THO.hoc[0]], [/^Dân số tăng ngày càng nhanh/, MLT.tangDan[1] > MLT.tangDan[0]], [/^Khoảng cách giàu nghèo ở nhiều nước vẫn còn lớn/, true], [/^Dân cư gồm nhiều chủng tộc và người lai/, true]); } },
  { id: "dl2", has: "Giả sử rừng A-ma-dôn rộng", right: (q) => { const [r, m] = so(q.q, "rộng # triệu km² và mỗi năm mất # nghìn km²"), [n] = so(q.q, "Sau # năm"); assert.equal(q.unit, "%"); coX(q, `${m} × ${n} = ${m * n} (nghìn km²)`, `${vn(r)} triệu km² = ${vn(r * 1000)} nghìn km²`, `${m * n} : ${vn(r * 1000)} × 100 = ${vn((m * n) / (r * 10))} (%)`); assert.ok(Math.abs(m * n - VN.dienTich) < 5, "gần bằng cả nước ta"); return (m * n) / (r * 10); } },
  { id: "dl2", has: "tỉ lệ của ba nhóm tuổi trong số dân Mỹ La tinh", right: (q) => { const d = docCotTren(q.svg, "%", "cơ cấu tuổi"); assert.deepEqual(d, TUOI, "số liệu như Bảng 6.1 của sách"); const [t, l, g] = ["Dưới 15 tuổi", "15 – 64 tuổi", "Từ 65 tuổi"].map((k) => [d[k][2000], d[k][2020]]); [0, 1].forEach((k) => assert.ok(gan(t[k] + l[k] + g[k], 100)));
    coX(q, `Nhóm 15 – 64 tuổi tăng từ ${vn(l[0])}% lên ${vn(l[1])}%`, `dưới 15 tuổi giảm từ ${vn(t[0])}% xuống ${vn(t[1])}%`, `từ 65 tuổi tăng từ ${vn(g[0])}% lên ${vn(g[1])}%`);
    return chonDung(q, [/^Lao động dồi dào nhưng dân số đang già đi$/, l[1] > 65 && g[1] > g[0] && t[1] < t[0]], [/^Dân số trẻ lại vì trẻ em ngày càng nhiều$/, t[1] > t[0]], [/^Số người ở tuổi lao động giảm rất nhanh$/, l[1] < l[0]], [/^Người cao tuổi đã nhiều hơn trẻ em$/, g[1] > t[1]]); } },
  { id: "dl2", has: "Một thành phố ở Mỹ La tinh có", essay: (q) => { const [a, b] = so(q.q, "có # triệu dân năm 1980 và # triệu dân năm 2020"), c = `${b} : ${a} = ${b / a} (lần)`; assert.ok(Number.isInteger(b / a)); coThang(q, "Tính đúng: " + c, "một lí do, ví dụ: ở quê thiếu ruộng, thiếu việc làm", "thất nghiệp, ô nhiễm, kẹt xe", "tạo việc làm ở nông thôn", "mỗi vấn đề 0,25 điểm"); coX(q, c, "không có ruộng", "ô nhiễm sông, hồ", "chế biến nông sản"); } }
]);

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src); assert.ok(!daKiem.has(q), "mỗi câu một mục kiểm tra");
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(y.length >= 2 && q.x.startsWith("Bài gợi ý: a) ") && y.every((k) => q.x.includes(k + ") ") && q.rubric.some((r) => r.c.startsWith(k + ") "))), "thang chấm, bài gợi ý đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "match") {
        assert.deepEqual(q.r.slice(0, q.l.length), want, "ô phải nối đúng theo thứ tự ô trái"); assert.ok(new Set(q.r).size === q.r.length && q.r.length >= q.l.length, "ô phải không trùng nhau");
      } else {
        assert.equal(q.type, "mc"); assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
MON.forEach((m) => m.kho.forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg) && !Quiz.svg(q.svg).problems.length, "hình chưa được đọc lại, hay app bỏ bớt chi tiết: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const tn = hinh("Bốn thanh (1), (2), (3), (4)"), dl = hinh("số nước Mỹ La-tinh giành được độc lập trong từng"), nl = hinh("tỉ trọng các nguồn năng lượng"), xn = hinh("nước V thu được từ xuất khẩu"), bg = hinh("GDP (tỉ USD) và GDP/người (USD)"), hd = hinh("tốc độ tăng trưởng sản lượng cà phê"), ld = hinh("đánh dấu bốn nơi"), cc = hinh("tỉ trọng ba khu vực kinh tế"), tu = hinh("tỉ lệ của ba nhóm tuổi");
  assert.throws(() => docThanhNam(doi(tn, ">1600<", ">1650<"), "thử"), /không đặt đúng vạch/); assert.deepEqual(docThanhNam(doiNhan(tn, "(1)", "(3)"), "thử")["(1)"], [1550, 1911]); assert.throws(() => docThanhNam(doi(tn, 'y1="10" x2="83.3"', 'y1="10" x2="93.3"'), "thử"), /ở dưới một vạch|trục ngang/);
  assert.throws(() => docCotTren(doi(dl, ">5<", ">6<"), "Số nước", "thử"), /không đặt đúng vạch/); assert.throws(() => docCotTren(doi(dl, ">12<", ">13<"), "Số nước", "thử"), /khớp bề cao cột/); assert.throws(() => docCotTren(doi(dl, 'y="185" text-anchor="middle" font-size="14">0<', 'y="185" text-anchor="middle" font-size="14">2<'), "Số nước", "thử"), /không ứng với cột nào/);
  assert.equal(docCotTren(doiNhan(nl, "Dầu mỏ", "Tái tạo"), "%", "thử")[2023]["Dầu mỏ"], 27); assert.throws(() => docCotTren(doi(nl, ">27<", ">28<"), "%", "thử"), /khớp bề cao cột/); assert.throws(() => docCotTren(doi(nl, ">%<", ">Tỉ đồng<"), "%", "thử"), /trục ghi đơn vị/); assert.throws(() => docCotTren(nl.replace(/<line x1="46" y1="90" x2="308" y2="90"/, '<line x1="46" y1="99" x2="308" y2="99"').replace('y="95" text-anchor="end"', 'y="104" text-anchor="end"'), "%", "thử"), /không đặt đúng vạch|đường lưới cắt/);
  assert.equal(docCotTren(doiNhan(xn, "Xuất khẩu", "Nhập khẩu"), "Tỉ USD", "thử")[2020]["Xuất khẩu"], 195); assert.throws(() => docCotTren(doi(xn, ">165<", ">156<"), "Tỉ USD", "thử"), /khớp bề cao cột/);
  assert.equal(docBang(doiNhan(bg, "655,5", "707,9"), "thử")[2][1], "707,9"); assert.throws(() => docBang(doi(bg, ">Nước<", ">Nước ở Mỹ La tinh<"), "thử"), /nằm trong ô/);
  assert.equal(docHaiDuong(doiNhan(hd, "Cà phê", "Đậu tương"), "%", "thử")["Cà phê"][2020], 210); assert.throws(() => docHaiDuong(doi(hd, ">138<", ">136<"), "%", "thử"), /số cạnh chấm khớp vị trí/); assert.throws(() => docHaiDuong(doi(hd, ">200<", ">190<"), "%", "thử"), /không đặt đúng vạch/);
  assert.throws(() => docLuocDo(doi(ld, ">60°T<", ">70°T<"), "thử"), /không đặt đúng vạch/); assert.throws(() => docLuocDo(doi(ld, ">30°N<", ">30°B<"), "thử"), /không đặt đúng vạch/); assert.ok(docLuocDo(doiNhan(ld, "(2)", "(4)"), "thử").diem["(2)"][0] < -50);
  assert.equal(docCotTren(doiNhan(cc, "1990", "2020"), "%", "thử")["Công nghiệp"][1990], 28.3); assert.throws(() => docCotTren(doi(tu, ">23,9<", ">29,3<"), "%", "thử"), /khớp bề cao cột/); assert.throws(() => chuHinh(doi(tu, ">Dưới 15<", ">Dưới mười lăm và<"), "thử"), /tràn|đè/);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − × : / ( ) % thì tính lại: “=” phải đúng, “≈” đúng đến chữ số cuối đã
   viết. Vế chỉ đổi đơn vị (350 000 cm = 3,5 km) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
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
const boDonVi = (s) => s.replace(/ \((?:cm|km|m|mm|m³|km²|km\/h|giờ|ngày|năm|độ|°C|%)\)/g, "");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 15, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* Mọi số khác trong lời giải phải có nguồn: có trong đề bài, lựa chọn, đáp số, số ghi ở hình, là kết quả viết sau dấu “=”, “≈” (đã tính lại ở trên), có
   trong cụm CHECKS đã so với bảng của sách (coX), hay là số của kiến thức ghi ở SO_KT (người rà đã đối chiếu với sách, tài liệu chính thức). */
const SO_KT = {
  // Lịch sử: vua Lu-i XVI bị xử tử năm 1793; châu Phi bị chia hết khoảng 1880 – 1914; chiến tranh chống thù trong, giặc ngoài 1918 – 1921; Liên hợp quốc 1945
  "ls1#2": [1793], "ls1#7": [1789], "ls1#19": [1880, 1914], "ls1#23": [1918, 1921, 1945], "ls2#7": [1789], "ls2#21": [1917], "ls2#23": [1917],
  // Địa lí: APEC 21 thành viên, Việt Nam vào năm 1998; ASEAN 1967, MERCOSUR 1991, EU 1993; hồ Ti-ti-ca-ca rộng khoảng 8 300 km²; lãnh thổ từ 33°B đến gần
  // 54°N; Việt Nam vào Ngân hàng Thế giới năm 1976; năng lượng hoá thạch 64,8% (sách tr. 17); COVID-19
  "dl1#3": [21, 1998, 1967, 1991, 1993], "dl1#6": [2020, 25], "dl1#14": [8300], "dl1#18": [33, 54], "dl1#22": [2], "dl2#2": [1976], "dl2#3": [64.8], "dl2#20": [19]
};
{
  const soCua = (s) => [...String(s).matchAll(new RegExp("(?<![\\d,])(?:\\d{4}(?!\\d)|" + NUM.replace("[−-]?", "") + "(?!\\d))", "gu"))].map((x) => (/^\d{4}$/.test(x[0]) ? +x[0] : val(x[0]))), thieu = [], thua = [];
  MON.forEach((m) => m.kho.filter((q) => q.type !== "essay").forEach((q) => {
    const co = new Set([q.q].concat(q.o || [], soCoX.get(q) || [], q.svg ? texts(q.svg).map((t) => t.t) : []).flatMap(soCua).concat(q.type === "num" ? [q.ans] : [], [...q.x.matchAll(new RegExp("[=≈] (" + NUM + ")", "gu"))].map((x) => val(x[1])))), kt = SO_KT[ten.get(q)] || [], x = new Set(soCua(q.x));
    [...x].filter((v) => !co.has(v) && !kt.includes(v)).forEach((v) => thieu.push(ten.get(q) + ": " + v)); kt.filter((v) => !x.has(v) || co.has(v)).forEach((v) => thua.push(ten.get(q) + ": " + v));
  }));
  assert.deepEqual(thieu, [], "số trong lời giải không rõ nguồn"); assert.deepEqual(thua, [], "số ghi ở SO_KT mà lời giải không có, hay đã có nguồn khác");
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1688, 1973)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s.replace(/[Qq]u[yýỳỷỹỵ]/gu, "")), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình Dương/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ XI, 14 – 7): " + s);
    // chính tả như sách in năm 2026: Mỹ, Hoa Kỳ, thế kỉ, kĩ thuật, quản lí, địa lí, Xô viết
    assert.ok(!/(?<![\p{L}])(?:Mĩ|Hoa Kì|Kỹ|Kỷ|Lý do|Quản lý|Xử lý|Hợp lý|Địa lý|Xô-viết|Sô-viết|I-ta-lia|Vê-nê-du-ê-la|bắc bán cầu|nam bán cầu)(?![\p{L}])|Xô Viết/iu.test(s.replace(/Xô viết/g, "")), at + ": tên gọi, chính tả khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
  // số liệu, tư liệu người soạn đặt ra thì đề ghi rõ; biểu đồ có số liệu thật thì nêu nguồn hay đã so với bảng của sách ở CHECKS
  if (/Biểu đồ|Bảng ghi/.test(q.q)) assert.ok(/số liệu tự đặt|theo lược đồ của sách giáo khoa|của Mỹ La tinh \(phần còn lại|\(theo Liên hợp quốc\)|của bốn nước Mỹ La tinh/.test(q.q), at + ": ghi “số liệu tự đặt” hay nguồn");
  if (/(?<![\p{L}])(?:nước|hãng công nghệ) [MNQTV](?![\p{L}])/u.test(q.q) && /\d/.test(q.q) && !/^Đọc /.test(q.q)) assert.ok(/số liệu tự đặt/.test(q.q), at + ": nước giả định, ghi “số liệu tự đặt”");
  if (/^Đọc /.test(q.q)) assert.ok(/\(người soạn viết\)/.test(q.q), at + ": ghi “người soạn viết”");
  if (/Lược đồ/.test(q.q)) assert.ok(/người soạn vẽ/.test(q.q), at + ": ghi “người soạn vẽ”");
}));
// tên khu vực viết như sách của từng môn: Lịch sử “Mỹ La-tinh”, “nước Mỹ”; Địa lí “Mỹ La tinh”, “Hoa Kỳ”
LS.kho.concat(bank(LS.DE[0])).forEach((q) => chu({ q: q.note || q.q, x: q.x || "", o: q.o, rubric: q.rubric }).forEach((s) => assert.ok(!/Mỹ La tinh|Hoa Kỳ/.test(s), "Lịch sử viết “Mỹ La-tinh”, “nước Mỹ”: " + s)));
DL.kho.concat(bank(DL.DE[0])).forEach((q) => chu({ q: q.note || q.q, x: q.x || "", o: q.o, rubric: q.rubric }).forEach((s) => assert.ok(!/Mỹ La-tinh|(?:nước|ở|của) Mỹ(?! La)/.test(s), "Địa lí viết “Mỹ La tinh”, “Hoa Kỳ”: " + s)));

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE;
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  // đúng chữ các chủ đề đầu của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  assert.deepEqual(Object.keys(m.ck1M).slice(0, CHU_DE.length), CHU_DE, m.ma + ": chữ chủ đề như kho cuối kì I");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề” rút 10 câu)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.split(/(?<=\.) /).length <= 3 && note.length <= 400, id + ": lời dặn một đến ba câu");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  assert.ok(!m.pool.note, m.ma + ": đề ngẫu nhiên không có câu riêng thì không ghi lời dặn vào file");
  // chủ đề là tên bài, tên phần, tên khu vực của mục lục (README của cuốn ở OnUp-Book); các bài của chủ đề đúng là các bài thuộc mục đó
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Bài \d+|PHẦN \p{L}+)\. /u, "").toLowerCase();
  m.BAI.forEach(([t, , muc]) => assert.equal(boSo(muc), t.toLowerCase(), m.ma + ": chủ đề đúng chữ của mục trong mục lục: " + t));
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else muc = s; }); });
    m.BAI.forEach(([t, bai, x]) => { const thuoc = Object.keys(BL).map(Number).filter((k) => (BL[k].muc === x || "Bài " + k + ". " + BL[k].ten === x) && !m.KHONG[k]); assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục"); });
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Lịch sử thêm câu nối cột, không có câu trả lời bằng số
  assert.ok(m.kho.every((q) => m.DANG.includes(q.type)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id), d = (t) => qs.filter((q) => q.type === t).length; assert.ok(d("tf4") >= 3 && d("num") >= m.NUM && d("essay") === 1 && qs.some((q) => q.svg), id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận, có câu có hình"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // hai câu tự luận ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận (như tests/toan10-gk1.js)
  const TL = m.kho.filter((q) => q.type === "essay"), oTL = [...new Set(TL.map((q) => q.topic))];
  assert.ok(TL.length === 2 && oTL.length === 2 && TL.every((q) => q.lv === 3 && m.kho.some((p) => p.topic === q.topic && p.lv === 3 && p.type !== "essay")), m.ma + ": câu tự luận ở hai ô Vận dụng khác nhau: " + oTL);
  TL.forEach((q) => assert.ok(/^Bạn hãy đọc tình huống và trả lời câu hỏi\. /.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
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
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= oTL.length);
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl11-gk1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 7-lsdl.js,
   8-lsdl.js, 10-lichsu.js, 10-diali.js, 12-lichsu.js, 12-diali.js (cả câu “Lớp 11 · …” của đề thi thử) hay của mọi kho lớp 11 khác, và số cặp chung từ
   một nửa số cặp của câu ít cặp hơn thì báo. Tên phiên âm có gạch nối tính là một âm tiết. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["ý nào đúng, ý nào sai", "mỗi ý sau đúng hay sai", "nhận xét nào đúng", "bao nhiêu", "sau đây", "số liệu tự đặt", "người soạn viết", "các ý sau nói về", "bạn hãy đọc tình huống và trả lời câu hỏi"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/\p{L}+(?:-\p{L}+)+/gu, (x) => x.replace(/-/g, "")).replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["7-lsdl.js", "8-lsdl.js", "10-lichsu.js", "10-diali.js", "12-lichsu.js", "12-diali.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  // đã xem (Phiên N11-gk1-lichsu-diali): chỉ chung chữ (GDP của nước, tỉ USD, so với năm), câu kia hỏi điều khác
  const GAN_DA_XEM = ["dl2#10 ~ lichsu12-tn-de4", "dl2#10 ~ diali10-ck2-de1"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["giành độc lập", "ở bắc mỹ", "hơn một nửa", "thế kỉ xix", "thái bình dương", "liên minh của", "độc lập trong", "của giai cấp", "nước xuất khẩu"]);
// đã xem tay (Phiên N11-gk1-lichsu-diali): câu về APEC chỉ nêu năm ra đời của ASEAN, không nói đây là tổ chức khu vực
const DA_XEM = ["dl1#3 → dl2#1: asean"];
// với kho cuối kì I: chỉ chung tên gọi (Xô viết toàn Nga, Xô viết toàn Liên bang; WTO là lựa chọn sai của câu kia nên không tính)
const DA_XEM_CHU_DE = ["ck1-ls1#16 → ls2#21: xô viết toàn"];
// tên riêng nhiều chữ (người, nơi chốn, tổ chức, sự kiện): mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = [
  // Lịch sử
  "Triết học Ánh sáng", "Duy tân Minh Trị", "Cách mạng Tân Hợi", "Mãn Thanh", "Trung Quốc", "Nhật Bản", "Việt Nam", "Liên Xô", "Lê-nin", "Nga hoàng", "Mát-xcơ-va", "Đông Bắc Á", "Tây Ban Nha", "Hy Lạp", "Thổ Nhĩ Kỳ", "Ấn Độ", "Hung-ga-ri", "Tiệp Khắc",
  "Mỹ La-tinh", "Bắc Mỹ", "Hà Lan", "I-ta-li-a", "Pa-ri", "Ba-xti", "Lu-i XVI", "Vôn-te", "G. G. Rút-xô", "S. Mông-te-xki-ơ", "Ph. Ăng-ghen", "Bô-xtơn", "Luân Đôn", "Va-ti-can", "Anh giáo", "Thanh giáo", "Chính Thống", "Hai-ti", "Mê-hi-cô", "Pê-ru", "Cu-ba", "Triều Tiên",
  "Nguyễn Ái Quốc", "Đường Kách mệnh", "Bác Hồ", "Mặt Trời", "Trái Đất", "Xích đạo", "châu Đại Dương", "Quốc tế Cộng sản", "Đảng Cộng sản Liên Xô", "Đại hội Xô viết toàn Nga lần thứ hai", "Đại hội lần thứ nhất các Xô viết toàn Liên bang", "Tuyên ngôn Nhân quyền và Dân quyền", "Chiếm lấy phố Uôn", "Niu Oóc",
  // Địa lí
  "Mỹ La tinh", "Nam Mỹ", "Trung Mỹ", "Đông Nam Á", "Hoa Kỳ", "Hàn Quốc", "Nam Phi", "Ca-na-đa", "Ô-xtrây-li-a", "Thuỵ Sỹ", "Thái Bình Dương", "Nam Cực", "Ca-ri-bê", "A-ma-dôn", "Ô-ri-nô-cô", "La Pla-ta", "An-đét", "A-ta-ca-ma", "Đất Lửa", "Pa-na-ma", "Xuy-ê",
  "Bra-xin", "Ác-hen-ti-na", "Chi-lê", "Vê-nê-xu-ê-la", "U-ru-goay", "Pa-ra-goay", "Bô-li-vi-a", "Guy-a-na", "Ti-ti-ca-ca", "Ni-ca-ra-goa", "Vích-to-ri-a", "Bai-can", "In-ca", "La-ma", "Ngân hàng Thế giới", "Quỹ Tiền tệ Quốc tế", "Tổ chức Thương mại Thế giới",
  "Tổ chức Hợp tác và Phát triển Kinh tế", "Hiệp hội các quốc gia Đông Nam Á", "Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương", "Tổ chức Lương thực và Nông nghiệp Liên hợp quốc", "Chương trình Lương thực Thế giới", "Liên minh châu Âu", "Liên hợp quốc", "COVID-19"
];
// cụm từ chung của môn: tên chủ đề, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_LS, ...CHU_DL, "mỗi ý sau đúng hay sai", "ý nào đúng ý nào sai", "bạn hãy đọc tình huống và trả lời câu hỏi", "số liệu tự đặt", "người soạn viết", "người soạn vẽ", "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương",
  // Lịch sử
  "Chiến tranh thế giới thứ hai", "Chiến tranh thế giới thứ nhất", "Tuyên ngôn Độc lập", "cách mạng tư sản", "chủ nghĩa tư bản", "chủ nghĩa xã hội", "cách mạng công nghiệp",
  // Địa lí
  "nhóm nước đang phát triển", "nhóm nước phát triển", "các nước đang phát triển", "các nước phát triển", "toàn cầu hoá kinh tế", "khu vực hoá kinh tế", "thuế sản phẩm trừ trợ cấp sản phẩm"];

// chuẩn hoá chữ để so: bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu); tên riêng nhiều chữ (GOP) tính là một từ; cụm chung (TU_CHUNG) thay bằng dấu ngăn.
// Chuỗi so phải có ít nhất 5 từ có chữ
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = [...new Set(GOP.map(boDau))].sort((a, b) => b.length - a.length), TU_CHUNG_ = [...new Set(TU_CHUNG.map((p) => " " + boDau(p) + " "))].sort((a, b) => b.length - a.length);
const nho = new Map();
const khongDau = (s) => { const k = String(s); let v = nho.get(k); if (v !== undefined) return v; let t = " " + boDau(k) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  v = t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim(); nho.set(k, v); return v; };
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- so với kho cuối kì I cùng môn ----------
   Câu cùng chủ đề không trùng đề bài, không trùng đáp án (kể cả đáp án số cùng đơn vị); đề bài không có chuỗi 6 từ nào trùng đề bài của kho
   cuối kì I (Rút ra N9-gk1-toan). */
{
  const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), trung_ = [];
  MON.forEach((m) => m.kho.forEach((q) => {
    m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung_.push(at + "đề bài trùng");
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung_.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trung_.push(at + "đáp án số trùng");
    });
    m.ck1.forEach((p) => { const s = " " + khongDau(p.q) + " ", c6 = chuoi(q.q, 6).filter((c) => s.includes(" " + c + " ")); if (c6.length) trung_.push(ten.get(q) + " ~ " + ten.get(p) + ": chuỗi 6 từ của đề bài: " + c6.join(" | ")); });
  }));
  assert.deepEqual(trung_, [], "câu trùng câu của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có câu
   tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đề “Ôn chủ đề” rút chung câu cùng chủ đề của kho này và kho
   cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở
   vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án
   bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và
   chuỗi chung của môn CUM_CHUNG; đáp án chỉ có số thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:triệu km²|nghìn km²|triệu người|triệu USD|tỉ USD|USD|nước|lần|năm|km²|km|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const NOTES = MON.map((m) => { const o = { q: m.ki + "-note", x: bank(m.DE[0]).note, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; });
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /\p{L}{2}/u.test(q.o[0])) { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], p.l || [], p.r || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = new Set(m.kho), on = m.kho.concat(m.ck1.filter((q) => m.CHU_DE.includes(q.topic))).filter((q) => q.type !== "essay");
  const r2 = doLo(on, Object.assign({}, m.ck1M, m.M), (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay.has(p) !== cuaKhoNay.has(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLoCD.join("\n") + "\nĐáp án bằng số:\n" + lo.concat(loCD).join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const ls = tim("sáu hãng đèn lớn họp kín"), dl = tim("Hồ nào rộng nhất Nam Mỹ"), so1 = tim("GNI của nước H phải tăng thêm");
  assert.deepEqual(thuLo([so1, gia(dl, "Số tiền còn thiếu là 252 tỉ USD.")]), ["252 tỉ USD"]);
  assert.deepEqual(thuLo([so1, gia(dl, "Giá mỗi chuyến là 252 USD.")]), []);
  assert.deepEqual(thuLo([tim("Theo Vôn-te"), gia(ls, "Ai cũng có quyền tư hữu.")]), ["quyền tư hữu"]);
  assert.ok(thuLo([tim("Quốc huy năm 1923 của Liên Xô"), gia(ls, "Dòng chữ gọi giai cấp vô sản thế giới đoàn kết lại.")]).includes("vô sản thế"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn, nếu có OnUp-Book ---------- */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho), CO = process.env.DO_SACH || process.env.DO_KHO ? [8, 6] : [8];
// mọi chuỗi k từ của hai kho (cả lời dặn, mỗi lời dặn một lần) → các chỗ có chuỗi đó
const cua = new Map(); CO.forEach((k) => { const m = new Map(); tatCa.concat(NOTES).forEach((q) => chu(q).forEach((s) => chuoi(s, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add(ten.get(q)))))); cua.set(k, m); });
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "match").length} câu nối cột, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; ` +
  `đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
