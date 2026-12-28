// Kiểm tra ngân hàng Sinh học 11 và GDKT&PL 11 cuối học kì I của Phiên N11-ck1-sinhhoc-ktpl (data/banks/11-sinhhoc.js, data/banks/11-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/sinhhoc-ktpl10-ck1.js (phần chung,
// dò lộ, so sách, so kho khác) và tests/sinhhoc-ktpl11-gk2.js. Số đề, số câu lấy từ danh mục.
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề hoặc từ hình, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so
// với thang chấm và bài gợi ý).
// Sinh học (Bài 1–13, trọng tâm Bài 8–13): lượng nước thoát qua khí khổng, glucose tích luỹ một ngày đêm, hệ số hô hấp, năng lượng khẩu phần,
// lượng khí tới phế nang, lưu lượng tim (theo chu kì tim, theo lượng O₂), phần dịch lọc trở lại máu, hiệu quả vaccine; phương thức trao đổi chất,
// nguyên tố khoáng, enzyme khử nitrate, van tim, hệ dẫn truyền tim, cơ quan bài tiết theo bảng. Hình đọc lại bằng code: khí khổng, đồ thị hút
// và thoát hơi nước, bảng ion, đồ thị quang hợp theo ánh sáng, sơ đồ hai pha, phiến mang, hai hệ tuần hoàn, chu kì tim, bảng ba phần hệ mạch,
// đồ thị kháng thể, đồ thị glucose trong máu.
// GDKT&PL (Bài 1–8, trọng tâm Bài 5–8): cân bằng cung – cầu, sức mua của tiền gửi, tỉ lệ lạm phát, tỉ lệ thất nghiệp, mức lương để đủ người,
// điểm hoà vốn, giá mỗi năm sử dụng; ba mức lạm phát, các loại thất nghiệp, nguyên nhân thất nghiệp, bốn tiêu chí đánh giá ý tưởng, phẩm chất
// đạo đức kinh doanh theo bảng. Hình đọc lại: bảng cung cầu, đồ thị cung cầu, đường CPI, biểu đồ bốn nghề, đường số suất cơm. Có OnUp-Book thì
// các cụm của bảng phải có trong chữ của sách in năm 2026.
// Rồi: phép tính viết trong lời giải, chữ (số, dấu thanh kiểu sách, thuật ngữ; GDKT&PL: không tên luật, số điều, mức phạt, đơn vị hành chính
// cũ; câu tình huống từ một nửa kho), lời dặn (X86), môn, lịch thi và phạm vi của ck1-l11, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài,
// Chủ đề của sách), mỗi chủ đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, độ
// dài đáp án đúng, rút thử, đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng
// câu của các kho cùng nội dung và mọi kho lớp 11, không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác
// (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/sinhhoc-ktpl11-ck1.js → in MATH OK.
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
   BAI: chủ đề, các bài của chủ đề, Chủ đề (GDKT&PL) trong mục lục mà chủ đề lấy tên; RUT_GON: tên rút gọn cho vừa mã đề “Ôn chủ đề” (tối đa
   80 kí tự), mọi chữ có trong tên các bài; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; TRONG_TAM: các chủ đề của phần trọng tâm
   ghi ở lịch thi; RIENG: số câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải có. */
const CHU_SH = ["Khái quát về trao đổi chất. Trao đổi nước và khoáng ở thực vật", "Quang hợp ở thực vật. Hô hấp ở thực vật", "Dinh dưỡng và tiêu hoá ở động vật. Hô hấp ở động vật",
  "Tuần hoàn ở động vật", "Miễn dịch ở người và động vật", "Bài tiết và cân bằng nội môi"];
const CHU_KT = ["Cạnh tranh, cung – cầu trong nền kinh tế thị trường", "Lạm phát, thất nghiệp", "Thị trường lao động và việc làm", "Ý tưởng, cơ hội kinh doanh và năng lực của người kinh doanh",
  "Đạo đức kinh doanh", "Văn hoá tiêu dùng"];
const TEN_BAI_SH = ["Khái quát về trao đổi chất và chuyển hoá năng lượng", "Trao đổi nước và khoáng ở thực vật"];
const TEN_BAI_6 = "Ý tưởng, cơ hội kinh doanh và các năng lực cần thiết của người kinh doanh";
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-11", ki: "sh", PHAM_VI: "Sinh học: Bài 1–13, trọng tâm Bài 8–13.", RIENG: 15, TRONG_TAM: [2, 3, 4, 5],
    BAI: [[CHU_SH[0], [1, 2]], [CHU_SH[1], [4, 6]], [CHU_SH[2], [8, 9]], [CHU_SH[3], [10]], [CHU_SH[4], [12]], [CHU_SH[5], [13]]],
    RUT_GON: { [CHU_SH[0]]: TEN_BAI_SH.join(". ") }, KHONG: { 3: /^Thực hành/, 5: /^Thực hành/, 7: /^Thực hành/, 11: /^Thực hành/ },
    NHAC: ["Sinh học 11, Bài 1–13", "trừ bài thực hành", "phần Cảm ứng (Bài 14–15)"] },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-11", ki: "kt", PHAM_VI: "GDKT&PL: Bài 1–8, trọng tâm Bài 5–8.", RIENG: 11, TRONG_TAM: [2, 3, 4, 5],
    BAI: [[CHU_KT[0], [1, 2], "Chủ đề 1: " + CHU_KT[0]], [CHU_KT[1], [3, 4], "Chủ đề 2: " + CHU_KT[1]], [CHU_KT[2], [5], "Chủ đề 3: " + CHU_KT[2]], [CHU_KT[3], [6], "Chủ đề 4: " + TEN_BAI_6],
      [CHU_KT[4], [7], "Chủ đề 5: " + CHU_KT[4]], [CHU_KT[5], [8], "Chủ đề 6: " + CHU_KT[5]]],
    RUT_GON: { [CHU_KT[3]]: TEN_BAI_6 }, KHONG: {}, NHAC: ["Giáo dục kinh tế và pháp luật 11, Bài 1–8", "là số giả định", "chưa kiểm tra đến Bài 8"] }
];
const CUOI = "thì xem đề cương của trường.";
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
const [SH, KT] = MON;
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
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở ck1-l11");
    assert.ok(Math.max(...tt) === +den2 && bai.filter((b) => b >= +tu2 && b <= +den2).every((b) => tt.includes(b)), m.ma + ": các bài trọng tâm thuộc chủ đề trọng tâm");
    assert.ok(sum(m.TRONG_TAM.map((k) => sum(m.M[m.BAI[k][0]]))) * 2 > m.pool.n, m.ma + ": phần trọng tâm quá nửa số câu mỗi đề");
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
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const thuong = (s) => String(s).toLowerCase();

/* ---------- bảng theo sách ----------
   Sinh học: PHUONG_THUC (Bài 1); KHOANG vai trò của nguyên tố, NITRATE hai bước khử nitrate (Bài 2); NHOM_CAY số carbon của chất đầu tiên khi cố
   định CO₂ (Bài 4); ATP_THANG số ATP tạo trực tiếp ở đường phân, chu trình Krebs (Bài 6); KIEU_AN, NANG_LUONG số kcal của 1 g chất (Bài 8);
   TRAO_KHI nơi trao đổi khí (Bài 9); DAN_TRUYEN thứ tự hệ dẫn truyền tim, VAN các van mở khi tâm thất co, VAN_GIUA mỗi van nằm giữa hai phần nào
   (Bài 10); HANG_RAO, MIEN_DICH dấu hiệu của enzyme, tế bào, bệnh (Bài 12); BAI_TIET chất thải của mỗi cơ quan, GLUCOSE mức bình thường trong
   máu (Bài 13). GDKT&PL: LAM_PHAT ngưỡng của ba mức (Bài 3, % mỗi năm); THAT_NGHIEP dấu hiệu của các loại, LI_DO nguyên nhân thất nghiệp (Bài 4);
   VIEC_CAM việc pháp luật cấm (Bài 5); TIEU_CHI bốn tiêu chí đánh giá ý tưởng, NANG_LUC bốn năng lực của người kinh doanh (Bài 6); PHAM_CHAT biểu hiện của đạo đức kinh doanh (Bài 7).
   Có OnUp-Book thì các cụm ở SACH_CO phải có trong chữ của cuốn. */
const PHUONG_THUC = (nangLuong, carbon) => (/ánh sáng/.test(nangLuong) ? "quang" : "hoá") + (carbon === "CO₂" ? " tự dưỡng" : " dị dưỡng");
const KHOANG = { Magnesium: /trong phân tử diệp lục/, Calcium: /trong thành tế bào/, Potassium: /đóng mở khí khổng/ };
const NITRATE = { "nitrate reductase": ["NO₃⁻", "NO₂⁻"], "nitrite reductase": ["NO₂⁻", "NH₄⁺"] };
const NHOM_CAY = { 3: "C₃", 4: "C₄" };
const ATP_THANG = { "Đường phân": 2, "Chu trình Krebs": 2 };
const KIEU_AN = { "ăn lọc": /ép nước chảy ra qua các phiến mỏng .* giữ lại/, "ăn hút": /(?:hút|chích).* dịch/, "ăn thức ăn rắn": /xé|nhai|nuốt chửng/ };
const NANG_LUONG = { carbohydrate: 4.1, protein: 4.1, lipid: 9.3 };
const TRAO_KHI = { Da: /ếch vùi mình/, "Ống khí tận": /con dế/, Mang: /cá xương|tôm/ };
const DAN_TRUYEN = ["Nút xoang nhĩ", "Nút nhĩ thất", "Bó His", "Mạng lưới Purkinje"];
const VAN = { mo: ["van động mạch chủ", "van động mạch phổi"], dong: ["van hai lá", "van ba lá"] };
const VAN_GIUA = { "van hai lá": ["tâm nhĩ trái", "tâm thất trái"], "van ba lá": ["tâm nhĩ phải", "tâm thất phải"], "van động mạch chủ": ["tâm thất trái", "động mạch chủ"] };
const HANG_RAO = { Lysozyme: /nước mắt/, Pepsin: /dịch dạ dày/ };
const MIEN_DICH = { "Tương bào": /sản xuất kháng thể rồi đưa vào máu/, "Tế bào T độc đã hoạt hoá": /loại bỏ những tế bào đã nhiễm/, "dị nguyên": /hắt hơi, sổ mũi.* không ai bị/, "Bệnh tự miễn": /tấn công chính màng khớp của người đó/ };
const BAI_TIET = { Phổi: /CO₂ trong máu/, Thận: /urea/, Da: /mồ hôi/, "Hệ tiêu hoá": /bilirubin/ };
const GLUCOSE = [3.9, 6.4];
const LAM_PHAT = { "Lạm phát vừa phải": [0, 10], "Lạm phát phi mã": [10, 1000.01], "Siêu lạm phát": [1000.01, Infinity] };
const mucLamPhat = (p) => Object.keys(LAM_PHAT).find((k) => p >= LAM_PHAT[k][0] && p < LAM_PHAT[k][1]);
const THAT_NGHIEP = { "Thất nghiệp tạm thời": /Vừa tốt nghiệp .* mới có chỗ làm/, "Thất nghiệp chu kì": /suy thoái.*phục hồi/, "Thất nghiệp cơ cấu": /công nghệ .* thay|chuyển sang ngành khác/ };
const LI_DO = { "khách quan": /phá sản|đóng cửa/, "chủ quan": /tự xin nghỉ|bỏ ca|không chịu học/ };
const VIEC_CAM = /ghi số đề|đánh bạc|buôn lậu/;
const TIEU_CHI = { "trong, lợi": "điểm mạnh", "trong, bất lợi": "điểm yếu", "ngoài, lợi": "cơ hội", "ngoài, bất lợi": "thách thức" };
const NANG_LUC = { "Năng lực quản lí": /xếp việc hợp lí .* quan hệ tốt với nhà cung cấp/, "Năng lực học tập": /nhờ cháu chỉ cách quay video, tập đi tập lại/, "Năng lực lãnh đạo": /định hướng|chiến lược/, "Năng lực chuyên môn": /công thức làm bánh|tay nghề làm nón/ };
const PHAM_CHAT = { "Trách nhiệm": /xử lí nước thải/, "Trung thực": /ghi “100% cotton”/, "Nguyên tắc": /chưa có phiếu xuất kho/, "Tôn trọng con người": /nghỉ để đi khám thai/, "Gắn kết các lợi ích": /cam kết mua hết cà phê/ };
const SACH_CO = {
  "sinh-hoc-11": ["Hoá tự dưỡng là phương thức sinh vật sử dụng nguồn carbon", "Giai đoạn huy động năng lượng", "enzyme nitrate reductase và nitrite", "phân tử diệp lục a ở trung tâm phản ứng", "ăn lọc, ăn hút và ăn thức ăn rắn",
    "1 g protein cung cấp 4,1 kcal, 1 g lipid cung cấp 9,3 kcal", "nhỏ nhất là ống khí tận", "không có khí cặn", "xoang cơ thể", "nút xoang nhĩ", "bó His", "enzyme pepsin", "Các tương bào sản sinh ra các", "tế bào nhớ", "là dị nguyên", "Bệnh tự miễn", "bilirubin",
    "3,9-6,4mmol/L", "đai Caspary", "abscisic acid", "điểm bù ánh sáng", "điểm bão hoà ánh sáng", "lọc ở cầu thận, tái hấp thụ và tiết chất ở ống thận", "thụ thể áp lực"],
  "giao-duc-kinh-te-va-phap-luat-11": ["Lạm phát vừa phải", "Lạm phát phi mã", "Siêu lạm phát", "Thất nghiệp tạm thời", "Thất nghiệp cơ cấu", "Thất nghiệp chu kì", "Thất nghiệp tự nguyện", "Nguyên nhân chủ quan", "Nguyên nhân khách quan",
    "điểm mạnh, điểm yếu, cơ hội", "Lợi thế nội tại", "Cơ hội bên ngoài", "tính bền vững", "Gắn kết các lợi ích", "giá cả sức lao động", "lao động giản đơn", "Người Việt Nam ưu tiên dùng hàng Việt Nam", "trân trọng kế thừa nét đẹp truyền", "Tiêu dùng xanh, tiêu dùng sạch", "Năng lực lãnh đạo", "Năng lực quản lí", "Năng lực chuyên môn", "Năng lực học tập", "Thị trường việc làm là nơi", "các phiên giao dịch việc làm", "hoạt động lao động tạo ra thu nhập"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu: “thắt nghiệp”, “cơ cầu”)
  const g = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
  const s = " " + g(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  SACH_CO[m.sach].forEach((c) => assert.ok(s.includes(" " + g(c) + " "), "“" + c + "” không có trong chữ của sách " + m.sach));
});

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
// khoảng cách từ một điểm tới khung chữ (0 khi điểm nằm trong khung)
const kcChu = (h, p) => Math.hypot(Math.max(h[0] - p[0], 0, p[0] - h[2]), Math.max(h[1] - p[1], 0, p[1] - h[3]));
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
// điểm trên đường <path> chỉ có lệnh hoa M, L, C, S, Q, Z (mỗi đoạn cong lấy 40 điểm)
const mauDuong = (d) => {
  const t = d.match(/[MLCSQZ]|-?\d+(?:\.\d+)?/g), P = []; let i = 0, p = [0, 0], c2 = null, goc = null, lenh = "";
  const doc = () => [+t[i++], +t[i++]], cong = (a, b, c, e) => { for (let k = 1; k <= 40; k++) { const u = k / 40, v = 1 - u; P.push([0, 1].map((z) => v ** 3 * a[z] + 3 * v * v * u * b[z] + 3 * v * u * u * c[z] + u ** 3 * e[z])); } };
  while (i < t.length) {
    if (/[MLCSQZ]/.test(t[i])) lenh = t[i++];
    if (lenh === "M") { p = goc = doc(); P.push(p); c2 = null; lenh = "L"; }
    else if (lenh === "L") { const e = doc(); for (let k = 1; k <= 20; k++) P.push([p[0] + (e[0] - p[0]) * k / 20, p[1] + (e[1] - p[1]) * k / 20]); p = e; c2 = null; }
    else if (lenh === "Q") { const q = doc(), e = doc(); cong(p, [0, 1].map((z) => p[z] + 2 * (q[z] - p[z]) / 3), [0, 1].map((z) => e[z] + 2 * (q[z] - e[z]) / 3), e); p = e; c2 = null; }
    else if (lenh === "C" || lenh === "S") { const b = lenh === "C" ? doc() : c2 ? [2 * p[0] - c2[0], 2 * p[1] - c2[1]] : p, c = doc(), e = doc(); cong(p, b, c, e); c2 = c; p = e; }
    else if (lenh === "Z") { P.push(goc); p = goc; }
  }
  return P;
};
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), kcDuong = (p, P) => Math.min(...P.map((q) => kc(p, q)));
const kcHop = (p, r) => { const x = +r.x, y = +r.y, X = x + +r.width, Y = y + +r.height; return p[0] >= x && p[0] <= X && p[1] >= y && p[1] <= Y ? Math.min(p[0] - x, X - p[0], p[1] - y, Y - p[1]) : Math.hypot(Math.max(x - p[0], 0, p[0] - X), Math.max(y - p[1], 0, p[1] - Y)); };
const xong = (svg, at, v) => { chuHinh(svg, at); daDoc.add(svg); return v; };
// mũi tên: đa giác tam giác (hai điểm đáy trước, đỉnh sau) nằm ở đầu một đoạn thẳng: [gốc, đỉnh]
const muiTen = (svg) => { const L = tags(svg, "line").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  return tags(svg, "polygon").map((g) => { const P = diem(g.points), day = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], l = L.map((d) => (kc(d[0], day) < kc(d[1], day) ? [d[1], d[0]] : d)).sort((a, b) => kc(a[1], day) - kc(b[1], day))[0]; assert.ok(l && kc(l[1], day) < 3, "đầu mũi tên nằm ở đầu một đoạn thẳng"); return [l[0], P[2]]; }); };
// trục số: các nhãn số cùng hàng (ngang) hay cùng cột (đứng) → hàm đổi toạ độ thành số
const soNhan = (t) => (/^[+−]?\d+(?:,\d+)?$/.test(t) ? +t.replace("+", "").replace("−", "-").replace(",", ".") : null);
const truc = (T, k, at) => { const P = T.map((t) => [t.at[k], soNhan(t.t)]).filter((p) => p[1] !== null).sort((a, b) => a[1] - b[1]), [a, b] = [P[0], P[P.length - 1]], f = (x) => a[1] + (x - a[0]) * (b[1] - a[1]) / (b[0] - a[0]);
  P.forEach((p) => assert.ok(Math.abs(f(p[0]) - p[1]) < 0.02 * Math.abs(b[1] - a[1]), at + ": các nhãn trên trục cách đều")); return f; };
// bảng kẻ ô: khung ngoài và các đường ngang, đường dọc; trả các hàng, mỗi ô nối các dòng chữ bằng khoảng trắng
const docLuoi = (svg, at) => {
  const [k] = tags(svg, "rect"), L = tags(svg, "line"), [x0, y0, x1, y1] = [+k.x, +k.y, +k.x + +k.width, +k.y + +k.height];
  const Y = [y0, ...L.filter((l) => l.y1 === l.y2).map((l) => +l.y1).sort((a, b) => a - b), y1], X = [x0, ...L.filter((l) => l.x1 === l.x2).map((l) => +l.x1).sort((a, b) => a - b), x1], T = texts(svg);
  const o = (i, j) => T.filter((t) => t.at[1] > Y[i] && t.at[1] < Y[i + 1] && t.at[0] >= X[j] && t.at[0] < X[j + 1]).sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0]);
  const B = Y.slice(1).map((_, i) => X.slice(1).map((__, j) => o(i, j)));
  B.flat(2).forEach((t) => { const h = hopChu(t), j = X.findIndex((x, i) => t.at[0] >= x && t.at[0] < X[i + 1]); assert.ok(h[0] >= X[j] - 1 && h[2] <= X[j + 1] + 1, at + ": chữ “" + t.t + "” nằm trong ô"); });
  return xong(svg, at, B.map((r) => r.map((c) => c.map((t) => t.t))));
};
/* Đồ thị có trục số: nhãn trục ngang là các số căn giữa ở hàng thấp nhất, nhãn trục đứng là các số căn phải (chân chữ thấp hơn vạch 5), không đậm.
   Trả { fx, fy } đổi toạ độ thành số; khongDung: trục đứng không ghi số, fy là độ cao so với trục ngang. */
const docTruc = (svg, at, khongDung) => {
  const T = texts(svg).filter((t) => !t.b && soNhan(t.t) !== null), giua = T.filter((t) => t.anchor === "middle"), day = Math.max(...giua.map((t) => t.at[1])), fx = truc(giua.filter((t) => t.at[1] === day), 0, at);
  const L = tags(svg, "line").filter((l) => l.stroke === "ink" && l.y1 === l.y2), y0 = Math.max(...L.map((l) => +l.y1));
  return { fx, fy: khongDung ? (v) => y0 - v : truc(T.filter((t) => t.anchor === "end").map((t) => Object.assign({}, t, { at: [t.at[0], t.at[1] - 5] })), 1, at) };
};
// giá trị của đường (các điểm [x, y] xếp theo x) tại x
const tai = (D, x) => { const i = D.findIndex((p) => p[0] >= x - 1e-9); assert.ok(i >= 0, "đường tới được x = " + x); if (i === 0 || Math.abs(D[i][0] - x) < 1e-9) return D[i][1]; const [a, b] = [D[i - 1], D[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
/* Các đường cong (path) của đồ thị: mỗi nhãn chữ cùng màu với đường của nó (fill của chữ, không ghi là ink) và nằm gần đường đó hơn đường kia. */
const docDuong = (svg, at, nhan, khongDung) => {
  const { fx, fy } = docTruc(svg, at, khongDung), P = tags(svg, "path").map((p) => ({ mau: p.stroke, D: mauDuong(p.d) })), ra = {};
  assert.equal(P.length, nhan.length, at + ": mỗi nhãn một đường");
  nhan.forEach((s) => { const t = texts(svg).find((x) => x.t === s); assert.ok(t, at + ": có nhãn " + s); const h = hopChu(t), xa = (p) => Math.min(...p.D.map((q) => kcChu(h, q))), [a, b] = P.slice().sort((p, q) => xa(p) - xa(q));
    assert.ok(a.mau === (t.fill || "ink") && xa(a) < xa(b) - 3, at + ": nhãn " + s + " cùng màu, ở gần đường của nó"); ra[s] = a.D.map((q) => [fx(q[0]), fy(q[1])]); });
  return xong(svg, at, ra);
};
/* Khí khổng ở hai thời điểm (nhãn A, B ở dưới): mỗi thời điểm có hai tế bào, mỗi tế bào có thành phía ngoài và thành phía khe (nét vẽ khác nhau);
   khe, rong: khoảng cách giữa hai thành phía khe, giữa hai thành phía ngoài đo ở giữa chiều cao; day: thành phía khe dày hơn. */
const docKhiKhong = (svg, at) => {
  const giua = (p) => { const D_ = mauDuong(p.d), ys = D_.map((q) => q[1]), y = (Math.min(...ys) + Math.max(...ys)) / 2; return D_.reduce((a, b) => (Math.abs(b[1] - y) < Math.abs(a[1] - y) ? b : a))[0]; };
  const V = tags(svg, "path").filter((p) => p.stroke === "ink").map((p) => ({ x: giua(p), w: +p["stroke-width"] })), ra = {};
  texts(svg).filter((t) => /^[AB]$/.test(t.t)).forEach((t) => { const c = V.filter((v) => Math.abs(v.x - t.at[0]) < 78).sort((a, b) => a.x - b.x); assert.equal(c.length, 4, at + ": hai tế bào, mỗi tế bào hai thành");
    ra[t.t] = { rong: c[3].x - c[0].x, khe: c[2].x - c[1].x, day: Math.min(c[1].w, c[2].w) > Math.max(c[0].w, c[3].w) }; });
  assert.deepEqual(Object.keys(ra).sort(), ["A", "B"]); return xong(svg, at, ra);
};
/* Hai pha của quang hợp: hai ô có nền mang tên pha; mỗi mũi tên đi từ một ô (hay từ ngoài) tới một ô (hay ra ngoài), ghi chất ở nhãn gần đầu
   ngoài của mũi tên dọc, gần giữa mũi tên ngang nhất. */
const docHaiPha = (svg, at) => {
  const T = texts(svg), o = tags(svg, "rect").filter((r) => r.fill !== "none").map((r) => ({ r, t: T.find((t) => t.b && t.at[0] > +r.x && t.at[0] < +r.x + +r.width && t.at[1] > +r.y && t.at[1] < +r.y + +r.height).t })), ra = {};
  const cua = (p) => o.find((x) => kcHop(p, x.r) < 3);
  muiTen(svg).forEach(([a, b]) => { const u = cua(a), v = cua(b); assert.ok((u || v) && u !== v, at + ": mũi tên vào hay ra một pha"); const p = u && v ? [(a[0] + b[0]) / 2, a[1]] : u ? b : a, n_ = T.filter((t) => !t.b).sort((x, y) => kcChu(hopChu(x), p) - kcChu(hopChu(y), p))[0];
    assert.ok(kcChu(hopChu(n_), p) < 12 && !ra[n_.t], at + ": mỗi mũi tên một nhãn"); ra[n_.t] = [u ? u.t : "ngoài", v ? v.t : "ngoài"]; });
  return xong(svg, at, ra);
};
// phiến mang: mỗi dải (nước, máu) có các số phần trăm xếp từ trái sang phải và các mũi tên cùng một chiều (phai: sang phải)
const docMang = (svg, at) => {
  const T = texts(svg), ra = {};
  tags(svg, "rect").forEach((r) => { const trong_ = (p) => p[0] > +r.x && p[0] < +r.x + +r.width && p[1] > +r.y && p[1] < +r.y + +r.height, ten_ = T.filter((t) => !t.b).sort((a, b) => kcHop(a.at, r) - kcHop(b.at, r))[0].t.split(" ")[0];
    const S = T.filter((t) => t.b && trong_(t.at)).sort((a, b) => a.at[0] - b.at[0]), M_ = muiTen(svg).filter(([a, b]) => trong_(a) && trong_(b)), phai = M_.map(([a, b]) => b[0] > a[0]);
    assert.ok(S.length >= 3 && M_.length === S.length - 1 && new Set(phai).size === 1, at + ": các mũi tên của dải " + ten_ + " cùng một chiều"); ra[ten_] = { so: S.map((t) => val(t.t.replace("%", ""))), phai: phai[0] }; });
  assert.deepEqual(Object.keys(ra), ["Nước", "Máu"]); return xong(svg, at, ra);
};
// hai hệ tuần hoàn hai bên vạch giữa: các mũi tên nối hai ô, ghi “Tim→Mang”
const docVong = (svg, at) => {
  const T = texts(svg), giua = +tags(svg, "line").find((l) => l.stroke === "line").x1, ra = {}, o = tags(svg, "rect").map((r) => ({ r, t: T.find((t) => t.at[0] > +r.x && t.at[0] < +r.x + +r.width && t.at[1] > +r.y && t.at[1] < +r.y + +r.height).t }));
  const ben = (x) => T.find((t) => /^[XY]$/.test(t.t) && (t.at[0] < giua) === (x < giua)).t, cua = (p) => o.slice().sort((u, v) => kcHop(p, u.r) - kcHop(p, v.r))[0];
  muiTen(svg).forEach(([a, b]) => { const u = cua(a), v = cua(b); assert.ok(u !== v && kcHop(a, u.r) < 3 && kcHop(b, v.r) < 3, at + ": mũi tên nối hai ô"); (ra[ben(a[0])] = ra[ben(a[0])] || []).push(u.t + "→" + v.t); });
  Object.values(ra).forEach((c) => c.sort()); return xong(svg, at, ra);
};
// chu kì tim: hai hàng (khung có viền) tên ở bên trái; mỗi đoạn tô là một lần co: [lúc bắt đầu, lúc kết thúc] theo trục giây
const docChuKi = (svg, at) => {
  const T = texts(svg), { fx } = docTruc(svg, at, true), O = tags(svg, "rect"), ra = {}, s = (x) => Math.round(fx(x) * 100) / 100;
  T.filter((t) => /^Tâm/.test(t.t)).forEach((t) => { const k = O.find((r) => r.fill === "none" && t.at[1] - 5 > +r.y && t.at[1] - 5 < +r.y + +r.height); ra[t.t] = O.filter((r) => r.fill === "acc" && r.y === k.y).map((r) => [s(+r.x), s(+r.x + +r.width)]).sort((a, b) => a[0] - b[0]); });
  return xong(svg, at, ra);
};
// bảng: các hàng, mỗi ô một chuỗi
const docBang = (svg, at) => docLuoi(svg, at).map((r) => r.map((c) => c.join(" ")));
// đồ thị cung, cầu: hai đoạn thẳng (nét từ 2) cùng màu với nhãn Cung, Cầu; trả chỗ hai đường cắt nhau
const docCungCau = (svg, at) => {
  const { fx, fy } = docTruc(svg, at), T = texts(svg), D_ = {};
  tags(svg, "line").filter((l) => +l["stroke-width"] >= 2).forEach((l) => { const t = T.find((x) => /^(Cung|Cầu)$/.test(x.t) && (x.fill || "ink") === l.stroke), [x1, y1, x2, y2] = [fx(+l.x1), fy(+l.y1), fx(+l.x2), fy(+l.y2)], k = (y2 - y1) / (x2 - x1); D_[t.t] = { k, b: y1 - k * x1 }; });
  assert.ok(D_.Cung.k > 0 && D_["Cầu"].k < 0, at + ": đường cung đi lên, đường cầu đi xuống"); const Q = (D_["Cầu"].b - D_.Cung.b) / (D_.Cung.k - D_["Cầu"].k); return xong(svg, at, { luong: Math.round(Q * 10) / 10, gia: Math.round((D_.Cung.k * Q + D_.Cung.b) * 10) / 10 });
};
// đường gấp khúc có số ghi ở từng điểm: mỗi màu một dãy điểm, số ghi (chữ gần điểm nhất, cùng màu hay đậm) đúng bằng độ cao của điểm
const docDay = (svg, at, mau) => {
  const { fx, fy } = docTruc(svg, at), T = texts(svg), day = Math.max(...T.filter((t) => t.anchor === "middle" && soNhan(t.t) !== null).map((t) => t.at[1])), ra = {};
  const D_ = tags(svg, "circle").filter((c) => c.fill === mau).map((c) => [+c.cx, +c.cy]).sort((a, b) => a[0] - b[0]), noi = tags(svg, "line").filter((l) => l.stroke === mau && +l["stroke-width"] >= 2);
  D_.forEach((p, i) => { assert.ok(i === 0 || noi.some((l) => kc([+l.x1, +l.y1], D_[i - 1]) < 0.3 && kc([+l.x2, +l.y2], p) < 0.3), at + ": đoạn nối hai điểm liền nhau");
    const t = T.filter((x) => soNhan(x.t) !== null && (x.b || (x.anchor === "middle" && x.at[1] < day && (x.fill || "ink") === mau))).sort((a, b) => kcChu(hopChu(a), p) - kcChu(hopChu(b), p))[0]; assert.ok(Math.abs(soNhan(t.t) - fy(p[1])) < 1, at + ": số ghi " + t.t + " khác độ cao " + fy(p[1])); ra[Math.round(fx(p[0]))] = soNhan(t.t); });
  return ra;
};
const docQuan = (svg, at) => { const ra = {}; ["Quán A", "Quán B"].forEach((s) => { const t = texts(svg).find((x) => x.t === s), l = tags(svg, "line").filter((x) => x.y1 === x.y2 && +x["stroke-width"] >= 2).sort((a, b) => kc([+a.x2, +a.y2], t.at) - kc([+b.x2, +b.y2], t.at))[0]; ra[s] = Object.values(docDay(svg, at, l.stroke)); }); return xong(svg, at, ra); };
// biểu đồ cột ngang: ô mẫu màu ở trên, mỗi nghề (chữ đậm) có hai cột; số ghi cuối cột đúng tỉ lệ độ dài cột
const docNghe = (svg, at) => {
  const T = texts(svg), O = tags(svg, "rect"), mau = O.filter((r) => r.width === r.height).map((r) => [r.fill, T.filter((t) => t.at[0] > +r.x).sort((a, b) => kcChu(hopChu(a), [+r.x + 14, +r.y + 7]) - kcChu(hopChu(b), [+r.x + 14, +r.y + 7]))[0].t]), ra = {}, tl = [];
  O.filter((r) => r.width !== r.height).forEach((r) => { const y = +r.y + +r.height / 2, v = val(T.filter((t) => !t.b && Math.abs(t.at[1] - 4.5 - y) < 4)[0].t), n_ = T.filter((t) => t.b && t.at[1] < y).sort((a, b) => b.at[1] - a.at[1])[0].t; (ra[n_] = ra[n_] || {})[mau.find((m) => m[0] === r.fill)[1]] = v; tl.push(r.width / v); });
  tl.forEach((x) => assert.ok(Math.abs(x - tl[0]) < 0.01 * tl[0], at + ": độ dài cột đúng tỉ lệ số ghi")); return xong(svg, at, ra);
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2, shr (Sinh học Đề 1, Đề 2, câu riêng), kt1, kt2, ktr (GDKT&PL); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính
   được (số, lựa chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const tuBang = (bang, s) => { const k = Object.keys(bang).filter((x) => bang[x].test(s)); assert.equal(k.length, 1, "đề ứng với đúng một mục của bảng: " + k); return k[0]; };
const luaChon = (q, re) => { const k = q.o.filter((o) => re.test(o)); assert.equal(k.length, 1, "có đúng một lựa chọn " + re); return k[0]; };
const cong4 = (q, ...re) => re.forEach((r, i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đã đổi: " + q.o[i]));
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "Quanh các khe phun nước nóng", right: (q) => { const m = /lấy năng lượng từ (\S+) để tạo chất hữu cơ từ (\S+)\./.exec(q.q); return PHUONG_THUC(m[1], m[2]); } },
  { id: "sh1", has: "cùng một khí khổng của lá cây", right: (q) => { const k = docKhiKhong(q.svg, "khí khổng"), mo = k.A.khe > 4 * k.B.khe && k.A.rong > k.B.rong; assert.ok(mo, "A mở, B khép"); cong4(q, /^Ở thời điểm A, .*no nước/, /phía khe mỏng hơn/, /abscisic acid tăng .* từ A sang B/, /^Ở thời điểm B, CO₂ .* nhiều hơn/);
    return [mo, !(k.A.day && k.B.day), mo, k.B.khe > k.A.khe]; } },
  { id: "sh1", has: "Một cây ngô đang trổ cờ", right: (q) => { const [g] = so(q.q, "hút # g nước"), [h] = so(q.q, "Khoảng #% lượng nước"), [c] = so(q.q, "#% đi qua lớp cutin"); return g * h * (100 - c) / 1e4; } },
  { id: "sh1", has: "Ở lá mía, chất đầu tiên tạo thành", right: (q) => { const m = /có (\d) carbon; ở lá lúa, chất đầu tiên là 3-PGA, có (\d) carbon/.exec(q.q); return NHOM_CAY[m[1]] + " và " + NHOM_CAY[m[2]]; } },
  { id: "sh1", has: "lượng CO₂ mà lá của hai loài cây A và B", right: (q) => { const d = docDuong(q.svg, "cường độ ánh sáng", ["Cây A", "Cây B"]), A = d["Cây A"], B = d["Cây B"], bu = (D) => { let x = 0; while (tai(D, x) < 0) x += 0.1; return x; }, [l] = so(q.o[1], "cường độ # nghìn lux"), [b] = so(q.o[2], "Từ # nghìn lux trở lên");
    cong4(q, /A có điểm bù ánh sáng cao hơn cây B/, /thải ra nhiều CO₂ hơn hấp thụ/, /không giúp cây A quang hợp mạnh hơn/, /ít nắng, cây B sẽ lớn nhanh hơn cây A/); return [bu(A) > bu(B), tai(B, l) < 0, Math.abs(tai(A, 50) - tai(A, b)) < 0.2, tai(B, 4) > tai(A, 4)]; } },
  { id: "sh1", has: "Đặt một chậu cây trong hộp kín", right: (q) => { const [a] = so(q.q, "trong hộp giảm # mg"), [b] = so(q.q, "lượng CO₂ tăng # mg"), [s, t] = so(q.q, "chiếu sáng # giờ rồi để tối # giờ"), [c, g] = so(q.q, "Cứ # mg CO₂ cây giữ lại ứng với # mg glucose"); assert.ok(s + t === 24 && gan(c / g, 6 * 44 / 180), "một ngày đêm; 6 CO₂ ứng với 1 glucose"); return (a * s - b * t) / c * g; } },
  { id: "sh1", has: "Chim hồng hạc cắm mỏ", right: (q) => { q.o.slice(1, 3).forEach((o) => assert.ok(KIEU_AN[o])); return tuBang(KIEU_AN, q.q); } },
  { id: "sh1", has: "Mùa đông, ếch vùi mình", right: (q) => tuBang(TRAO_KHI, q.q) },
  { id: "sh1", has: "một đoạn phiến mang của cá xương", right: (q) => { const m = docMang(q.svg, "phiến mang"), [n_, u] = [m["Nước"], m["Máu"]]; assert.ok(n_.phai !== u.phai, "nước và máu chảy ngược chiều"); assert.ok(n_.so.every((v, i) => v > u.so[i]) && Math.max(...u.so) >= 0.85 * Math.max(...n_.so), "chỗ nào nước cũng nhiều O₂ hơn, máu rời mang gần bằng nước mới vào");
    assert.ok(n_.so.every((v, i) => i === 0 || (v < n_.so[i - 1]) === n_.phai) && u.so.every((v, i) => i === 0 || (v > u.so[i - 1]) === u.phai), "nước đi thì mất dần O₂, máu đi thì thêm O₂"); return luaChon(q, /^Ở mọi chỗ, nước đều nhiều O₂ hơn máu/); } },
  { id: "sh1", has: "Nam cần khoảng 2 700 kcal", right: (q) => { const [can] = so(q.q, "cần khoảng # kcal"), [c, p, l] = so(q.q, "có # g carbohydrate, # g protein và # g lipid"), [n1, n2] = so(q.q, "1 g protein cho # kcal, 1 g lipid cho # kcal"); assert.ok(n1 === NANG_LUONG.carbohydrate && n1 === NANG_LUONG.protein && n2 === NANG_LUONG.lipid); return Math.round((can - (c + p) * n1 - l * n2) * 100) / 100; } },
  { id: "sh1", has: "Mỗi nhịp tim bắt đầu từ một xung điện", right: (q) => { assert.deepEqual(q.o, DAN_TRUYEN); return DAN_TRUYEN[0]; } },
  { id: "sh1", has: "hệ tuần hoàn của hai động vật X và Y", right: (q) => { const v = docVong(q.svg, "hai hệ tuần hoàn"), ve = (c) => c.filter((e) => e.endsWith("→Tim")).length; assert.deepEqual(v, { X: ["Cơ quan→Tim", "Mang→Cơ quan", "Tim→Mang"], Y: ["Cơ quan→Tim", "Phổi→Tim", "Tim→Cơ quan", "Tim→Phổi"] });
    cong4(q, /X có thể là sơ đồ của chim/, /Ở Y, máu trở về tim hai lần/, /Ở X, máu tới các cơ quan có áp lực cao hơn/, /Ở X, máu rời tim là máu nghèo O₂/); return [v.X.some((e) => /Phổi/.test(e)), ve(v.Y) === 2, v.X.includes("Tim→Cơ quan"), v.X.includes("Cơ quan→Tim") && v.X.includes("Tim→Mang")]; } },
  { id: "sh1", has: "Đúng lúc hai tâm thất đang co", right: () => hoa(VAN.mo.join(" và ")) },
  { id: "sh1", has: "thời gian co (phần tô màu)", right: (q) => { const c = docChuKi(q.svg, "chu kì tim"), nhi = c["Tâm nhĩ"], that = c["Tâm thất"], T0 = Math.round((nhi[1][0] - nhi[0][0]) * 100) / 100, [v] = so(q.q, "đẩy đi # mL máu"); assert.ok(gan(that[1][0] - that[0][0], T0, 0.01) && that.every((t, i) => gan(t[0], nhi[i][1], 0.05) && gan(t[1] - t[0], 0.3, 0.05)) && nhi.every((t) => gan(t[1] - t[0], 0.1, 0.05)), "tâm thất co ngay sau tâm nhĩ; co 0,1 giây và 0,3 giây như sách");
    coX(q, "60 : " + vn(T0) + " = " + vn(60 / T0)); return Math.round(60 / T0) * v / 1000; } },
  { id: "sh2", has: "van hai lá của ông Tám", right: (q) => { coX(q, VAN_GIUA["van hai lá"].join(" và ")); return luaChon(q, new RegExp("dội ngược lên " + VAN_GIUA["van hai lá"][0] + "$")); } },
  { id: "sh1", has: "Bụi bay vào mắt", right: (q) => tuBang(HANG_RAO, q.q) },
  { id: "sh1", has: "Cứ đến mùa hoa bưởi", right: (q) => tuBang(MIEN_DICH, q.q) },
  { id: "sh1", has: "Khi virus đã chui vào trong tế bào phổi", right: (q) => tuBang(MIEN_DICH, q.q) },
  { id: "sh1", has: "Một con thỏ được tiêm kháng nguyên M", right: (q) => { const d = docDuong(q.svg, "hai loại kháng thể", ["X", "Y"], true), dinh = (D) => D.reduce((a, b) => (b[1] > a[1] ? b : a)), x = dinh(d.X), y = dinh(d.Y), cu = /tiêm kháng nguyên (\p{Lu}) ở ngày 0/u.exec(q.q)[1], moi = /một kháng nguyên mới là (\p{Lu})/u.exec(q.q)[1];
    assert.ok(cu !== moi && x[1] > 2 * y[1] && x[0] < y[0] - 2, "X nhiều hơn hẳn và sớm hơn Y"); coX(q, "đó là đường X", "ít hơn: đường Y"); return luaChon(q, new RegExp("^Y chống " + moi + ",")); } },
  { id: "sh1", has: "Khi hồng cầu già bị phá huỷ", right: (q) => { assert.deepEqual(q.o.slice().sort(), Object.keys(BAI_TIET).sort()); return tuBang(BAI_TIET, q.q); } },
  { id: "sh1", has: "Sau hai giờ đá bóng dưới nắng", right: (q) => { cong4(q, /Áp suất thẩm thấu của máu tăng/, /tiết nhiều hormone ADH hơn/, /lấy lại ít nước hơn/, /uống đủ nước, lượng ADH tiết ra càng tăng/); const mat = /ra nhiều mồ hôi mà chưa uống nước/.test(q.q); return [mat, mat, !mat, !mat]; } },
  { id: "sh1", has: "hai quả thận của một người lọc ra", right: (q) => { const [d] = so(q.q, "lọc ra # mL dịch lọc"), [u] = so(q.q, "chỉ thải ra # L nước tiểu"), t = d * 60 * 24 / 1000; coX(q, vn(d * 1440), vn(t) + " L dịch lọc"); return Math.round((t - u) / t * 1e4) / 100; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "Một chậu cà chua có lá già vàng", right: (q) => tuBang(KHOANG, q.q) },
  { id: "sh2", has: "không tạo được enzyme nitrite reductase", right: (q) => { const b = NITRATE[/không tạo được enzyme (nitr\w+ reductase)/.exec(q.q)[1]]; coX(q, NITRATE["nitrate reductase"].join(" thành "), b.join(" thành ")); return b[0]; } },
  { id: "sh2", has: "tốc độ hút nước của rễ và tốc độ thoát hơi nước", right: (q) => { const d = docDuong(q.svg, "hút và thoát hơi nước", ["Thoát hơi nước", "Hút nước"]), them = (t) => tai(d["Hút nước"], t) - tai(d["Thoát hơi nước"], t), khoang = (a, b, f) => { for (let t = a; t <= b + 1e-9; t += 0.25) if (!f(t)) return false; return true; };
    let nuoc = 0, it = [0, 6]; for (let t = 6; t < 19.96; t += 0.05) { nuoc += them(t + 0.025) * 0.05; if (nuoc < it[0]) it = [nuoc, t + 0.05]; }
    const [a, b] = so(q.o[0], "Từ # giờ đến # giờ"), [m] = so(q.o[1], "vào lúc # giờ"), [r] = so(q.o[2], "lúc # giờ"), [c, e] = so(q.o[3], "Từ # giờ đến # giờ"); assert.ok(Math.abs(it[1] - 16) < 0.3 && Math.abs(them(16)) < 1, "cây ít nước nhất lúc hai đường cắt nhau: " + it[1]); coX(q, "lúc 16 giờ cây mới chứa ít nước nhất");
    return [khoang(a, b, (t) => them(t) < 0), Math.abs(it[1] - m) < 0.5, tai(d["Hút nước"], r) < 1, khoang(c, e, (t) => them(t) > 0)]; } },
  { id: "sh2", has: "hô hấp hiếu khí tạo ra khoảng 30 đến 32 ATP", right: (q) => { const [a] = so(q.q, "khoảng # đến 32 ATP"), t = sum(Object.values(ATP_THANG)); assert.ok(a - t > a / 2); q.o.slice(1, 3).forEach((o) => assert.equal(ATP_THANG[o], 2)); coX(q, "mỗi giai đoạn chỉ tạo trực tiếp 2 ATP"); return luaChon(q, /^Chuỗi truyền electron$/); } },
  { id: "sh2", has: "Hệ số hô hấp (RQ)", right: (q) => { const [o2, co2] = so(q.q, "mỗi giờ hút # mL O₂ và thải # mL CO₂"); return Math.round(co2 / o2 * 1e4) / 1e4; } },
  { id: "sh2", has: "Ở con dế, máu không làm nhiệm vụ", right: (q) => tuBang(TRAO_KHI, q.q) },
  { id: "sh2", has: "150 mL không khí nằm lại ở đường dẫn khí", right: (q) => { const [v] = so(q.q, "hít vào, # mL không khí"), [a, x, b, y] = so(q.q, "Mai thở # nhịp/phút, mỗi nhịp # mL; lúc hồi hộp, Mai thở nông # nhịp/phút, mỗi nhịp # mL"); assert.equal(a * x, b * y, "tổng lượng khí mỗi phút như nhau"); coX(q, "đều hít " + vn(a * x) + " mL"); return a * (x - v) - b * (y - v); } },
  { id: "sh2", has: "Kết quả đo huyết áp của cô Thanh", right: (q) => { const [, a, b, c] = /(\d+)\/(\d+) mmHg\. Số (\d+)/.exec(q.q); return +c === Math.max(+a, +b) ? "Tâm thất co" : "Tâm thất dãn"; } },
  { id: "sh2", has: "P, Q, R trong bảng bên", right: (q) => { const B = docBang(q.svg, "ba phần hệ mạch"); assert.deepEqual(B[0], ["Phần", "Huyết áp (mmHg)", "Vận tốc máu (cm/s)", "Tổng tiết diện (cm²)"]); const D_ = B.slice(1).map((r) => ({ t: r[0], ha: val(r[1]), v: val(r[2]), s: val(r[3]) })), lon = (k) => Math.max(...D_.map((x) => x[k]));
    assert.deepEqual(D_.map((d) => d.t), ["P", "Q", "R"]); D_.forEach((d) => assert.ok(gan(d.v * d.s, D_[0].v * D_[0].s, 0.02), "vận tốc nhân tổng tiết diện như nhau ở mọi phần")); return hoa(D_.map((d) => (d.s === lon("s") ? "mao mạch" : d.ha === lon("ha") ? "động mạch chủ" : "tĩnh mạch chủ")).join(", ")); } },
  { id: "sh2", has: "cơ thể anh Quân dùng 260 mL O₂", right: (q) => { const [a, b] = so(q.q, "chở # mL O₂; lúc về lại tim, mỗi lít chỉ còn # mL O₂"), [d] = so(q.q, "dùng # mL O₂ mỗi phút"); return Math.round(d / (a - b) * 1e4) / 1e4; } },
  { id: "sh1", has: "một lỗ thông ở vách ngăn", right: (q) => { assert.ok(/tâm thất trái cao hơn hẳn tâm thất phải/.test(q.q)); return luaChon(q, /^Máu giàu O₂ lọt sang tâm thất phải/); } },
  { id: "sh2", has: "loại tế bào nào làm nhiệm vụ sản xuất kháng thể", right: (q) => tuBang(MIEN_DICH, q.q) },
  { id: "sh2", has: "Ở người bị viêm khớp dạng thấp", right: (q) => tuBang(MIEN_DICH, q.q) },
  { id: "sh2", has: "Trong một vùng có dịch", right: (q) => { const [n1, a, n2, b] = so(q.q, "cứ # người chưa tiêm vaccine thì # người mắc bệnh, còn # người đã tiêm thì # người mắc"); assert.equal(n1, n2); return (a - b) / a * 100; } },
  { id: "sh2", has: "mỗi người uống một cốc nước chứa 75 g glucose", essay: (q) => { const d = docDuong(q.svg, "glucose trong máu", ["Người A", "Người B"]), a = tai(d["Người A"], 120), b = tai(d["Người B"], 120), [thap, cao] = GLUCOSE; assert.ok(q.q.includes("mức bình thường: " + vn(thap) + "–" + vn(cao) + " mmol/L"));
    assert.ok(Math.abs(a - 5) < 0.2 && Math.abs(b - 13) < 0.2 && a >= thap && a <= cao && b > 2 * cao, "sau 2 giờ: A " + a + ", B " + b); assert.ok(tags(q.svg, "circle").length === 14); coX(q, "A có khoảng 5 mmol/L", "B có khoảng 13 mmol/L, cao gấp đôi", "insulin", "glycogen", "đái tháo đường"); assert.ok(tai(d["Người B"], 0) > cao, "B cao cả lúc đói"); coThang(q, "5", "13", "insulin", "glycogen", "đái tháo đường"); } },
  // ---- Sinh học, câu riêng ----
  { id: "shr", has: "nồng độ ba ion trong dung dịch đất", right: (q) => { const B = docBang(q.svg, "ba ion"), I = Object.fromEntries(B.slice(1).map((r) => [r[0], [val(r[1]), val(r[2])]])), xuoi = (k) => I[k][0] > I[k][1]; assert.deepEqual(B[0], ["Ion", "Dung dịch đất (mmol/L)", "Lông hút (mmol/L)"]); cong4(q, /^K⁺ đi vào lông hút theo cơ chế thụ động/, /^Ca²⁺ có thể tự khuếch tán từ đất/, /thêm NO₃⁻, .* phải dùng năng lượng/, /^Thiếu O₂, rễ tạo ra ít ATP/);
    return [xuoi("K⁺"), xuoi("Ca²⁺"), !xuoi("NO₃⁻"), !xuoi("K⁺")]; } },
  { id: "shr", has: "tóm tắt quang hợp trong lục lạp", right: (q) => { const s = docHaiPha(q.svg, "hai pha"), [S, T_] = ["Pha sáng", "Pha tối"]; assert.deepEqual(s, { "Ánh sáng": ["ngoài", S], "(1)": ["ngoài", S], "(2)": [S, "ngoài"], "ATP, (3)": [S, T_], "ADP, NADP⁺": [T_, S], "CO₂": ["ngoài", T_], "C₆H₁₂O₆": [T_, "ngoài"] }); cong4(q, /^\(1\) là nước/, /^\(2\) là CO₂/, /^\(3\) là NADPH/, /Thiếu hẳn CO₂/); coX(q, "(2) là O₂");
    return [s["(1)"][1] === S, s["(2)"][0] !== S, s["ATP, (3)"][0] === S, s["CO₂"][1] === T_ && s["ADP, NADP⁺"][1] === S]; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "lượng cung và lượng cầu về cam", right: (q) => { const B = docBang(q.svg, "cung cầu về cam"), D_ = B.slice(1).map((r) => r.map(val)), h = (g) => D_.find((d) => d[0] === g); assert.deepEqual(B[0], ["Giá (nghìn đồng/kg)", "Lượng cung (tấn)", "Lượng cầu (tấn)"]); const [a] = so(q.o[0], "mức giá # nghìn đồng"), [b, t] = so(q.o[1], "giá là # nghìn đồng, chợ sẽ thừa # tấn"), [c] = so(q.o[2], "mức giá # nghìn đồng");
    cong4(q, /vừa đủ nhu cầu/, /thừa/, /xu hướng phải hạ giá/, /càng cao thì người mua càng muốn mua nhiều/); coX(q, vn(h(b)[2]) + " − " + vn(h(b)[1]) + " = " + vn(h(b)[2] - h(b)[1])); return [h(a)[1] === h(a)[2], h(b)[1] - h(b)[2] === t, h(c)[1] > h(c)[2], D_.every((d, i) => i === 0 || d[2] > D_[i - 1][2])]; } },
  { id: "kt1", has: "Ở một nước sau chiến tranh", right: (q) => { coX(q, "trên 1 000% một năm"); return mucLamPhat(so(q.q, "giá cả tăng tới #% trong một năm")[0]); } },
  { id: "kt1", has: "chị Linh mất hai tháng nộp hồ sơ", right: (q) => tuBang(THAT_NGHIEP, q.q) },
  { id: "kt1", has: "Bác Tân gửi 100 triệu đồng tiết kiệm", right: (q) => { const [g, l] = so(q.q, "gửi # triệu đồng tiết kiệm, lãi suất #% một năm"), [p] = so(q.q, "giá cả nói chung tăng #%"), co = g * (1 + l / 100), can = g * (1 + p / 100); coX(q, vn(co) + " triệu đồng", vn(can) + " triệu đồng"); return (co > g ? "Nhiều đồng hơn" : "Ít đồng hơn") + (co < can ? " nhưng mua được ít hàng hơn" : " và mua được nhiều hàng hơn"); } },
  { id: "kt1", has: "chỉ số giá tiêu dùng (CPI) của nước A", right: (q) => { const c = docDay(q.svg, "CPI", "acc"), lp = (n_) => (c[n_] - c[n_ - 1]) / c[n_ - 1] * 100; xong(q.svg, "CPI"); assert.ok(c[2021] === 100 && Object.keys(c).length === 5); const nam = (t) => [...t.matchAll(/năm (\d{4})/g)].map((x) => +x[1]), [a, b] = nam(q.o[0]), [y1, y2] = nam(q.o[2]), [z1, z2] = nam(q.o[3]);
    cong4(q, /thấp hơn/, /^Năm 2023, nước A có lạm phát phi mã/, /năm 2021 có sức mua lớn hơn năm 2025/, /năm 2025 cao hơn của năm 2022/); coX(q, "= " + vn(lp(2023)) + "%", "từ " + LAM_PHAT["Lạm phát phi mã"][0] + "% đến 1 000%", "≈ " + vn(lp(2025), 1) + "%", "= " + vn(lp(2022)) + "%"); return [c[a] < c[b], mucLamPhat(lp(2023)) === "Lạm phát phi mã", c[y1] < c[y2], lp(z1) > lp(z2)]; } },
  { id: "kt1", has: "Dựa vào quy định của pháp luật về việc làm", right: (q) => { cong4(q, /trông trẻ/, /ghi số đề/, /đi bộ/, /dạy kèm/); return q.o.map((o) => /thu \d|được trả|có trả công/.test(o) && !VIEC_CAM.test(o)); } },
  { id: "kt1", has: "số người tìm việc và số chỗ cần tuyển ở bốn nghề", right: (q) => { const b = docNghe(q.svg, "bốn nghề"), [T_, C_] = ["Số người tìm việc", "Số chỗ cần tuyển"], k = Object.keys(b).sort((x, y) => b[y][C_] - b[y][T_] - b[x][C_] + b[x][T_])[0]; assert.deepEqual(Object.keys(b).sort(), q.o.slice().sort()); coX(q, vn(b[k][C_]) + " − " + vn(b[k][T_]) + " = " + vn(b[k][C_] - b[k][T_])); assert.ok(b["Kế toán"][T_] === 3 * b["Kế toán"][C_], "gấp ba lần"); return k; } },
  { id: "kt1", has: "Chị My định mở xưởng nến thơm", right: (q) => { cong4(q, /^Chị chưa từng quản lí/, /^Giá sáp nhập khẩu có thể tăng/, /^Chị đã tự làm nến ba năm/, /^Nhiều người thích quà tặng thủ công hơn trước/); return ["trong, bất lợi", "ngoài, bất lợi", "trong, lợi", "ngoài, lợi"].map((k, i) => q.o[i].endsWith("đây là " + TIEU_CHI[k] + ".")); } },
  { id: "kt1", has: "Chị Loan, chủ tiệm bánh", right: (q) => { assert.deepEqual(q.o.slice().sort(), Object.keys(NANG_LUC).sort()); return tuBang(NANG_LUC, q.q); } },
  { id: "kt1", has: "Nhóm bạn của Tuấn định bán trà chanh", right: (q) => { const [t] = so(q.q, "trang trí là # nghìn đồng"), [n_, b] = so(q.q, "mỗi cốc tốn # nghìn đồng nguyên liệu và bán # nghìn đồng"); return Math.ceil(t / (b - n_)); } },
  { id: "kt1", has: "Xưởng nhuộm của ông Hai", right: (q) => tuBang(PHAM_CHAT, q.q) },
  { id: "kt1", has: "Công ty cà phê S cam kết", right: (q) => { assert.equal(tuBang(PHAM_CHAT, q.q), "Gắn kết các lợi ích"); return luaChon(q, /^Gắn lợi ích của mình với lợi ích của các bên/); } },
  { id: "kt1", has: "Công ty may Q không cho", right: (q) => { assert.equal(tuBang(PHAM_CHAT, q.q), "Tôn trọng con người"); return luaChon(q, /quyền lợi, sức khoẻ của nhân viên/); } },
  { id: "kt1", has: "Hai quán cơm A và B", right: (q) => { const s = docQuan(q.svg, "hai quán cơm"), A = s["Quán A"], B = s["Quán B"], [t] = so(q.o[0], "Từ tháng #,"); cong4(q, /B bán được nhiều suất hơn quán A/, /bị ngộ độc/, /Gian dối giúp quán A có lợi lâu dài/, /nên im lặng/); assert.ok(A.length === 6 && B.length === 6 && A[1] > A[0] && A.slice(2).every((v, i) => v < A[i + 1]) && B.every((v, i) => i === 0 || v > B[i - 1]), "A đông thêm một tháng rồi giảm, B tăng dần");
    coX(q, "quán B bán " + B[t - 1] + " suất, quán A chỉ còn " + A[t - 1] + " suất", "từ " + A[1] + " xuống còn " + A[5] + " suất"); return [B.slice(t - 1).every((v, i) => v > A[t - 1 + i]), true, A[5] > A[0], false]; } },
  { id: "kt1", has: "Chị của An lương 8 triệu đồng", right: (q) => { const [l, v] = so(q.q, "lương # triệu đồng mỗi tháng, định vay # triệu đồng"); coX(q, v + " : " + l + " = " + v / l); assert.ok(v / l > 3, "khoản vay quá sức"); return luaChon(q, /^Chọn túi vừa với thu nhập/); } },
  { id: "kt1", has: "Nồi cơm điện loại A giá", right: (q) => { const [a, x, b, y] = so(q.q, "loại A giá # nghìn đồng, dùng được # năm; loại B giá # nghìn đồng, dùng được # năm"); assert.equal(y / x, 3, "sáu năm dùng ba nồi loại A hay một nồi loại B: bớt hai nồi bỏ đi"); return a / x - b / y; } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "cung và cầu về gạo nếp ở một chợ", right: (q) => { const c = docCungCau(q.svg, "gạo nếp"); coX(q, vn(c.luong) + " tấn và " + vn(c.gia) + " nghìn đồng"); return c.gia; } },
  { id: "kt2", has: "thất nghiệp do nguyên nhân khách quan", right: (q) => { const k = q.o.map((o) => tuBang(LI_DO, o)); assert.equal(k.filter((x) => x === "khách quan").length, 1); return q.o[k.indexOf("khách quan")]; } },
  { id: "kt2", has: "Kinh tế thế giới suy thoái", right: (q) => tuBang(THAT_NGHIEP, q.q) },
  { id: "kt2", has: "Xã Y có 6 000 người", right: (q) => { const [t, c, k] = so(q.q, "Xã Y có # người từ 15 tuổi trở lên: # người đang có việc làm, # người chưa có việc và đang tìm việc"); assert.ok(c + k < t); return k / (c + k) * 100; } },
  { id: "kt2", has: "tin tuyển dụng ở tỉnh Q", right: (q) => { const [a1, a2] = so(q.q, "kĩ năng số tăng từ #% lên #%"), [b1, b2] = so(q.q, "ngoại ngữ tăng từ #% lên #%"), [p1, p2] = so(q.q, "phổ thông giảm từ #% xuống #%"); cong4(q, /^Kĩ năng số chỉ cần cho/, /không có tay nghề sẽ khó tìm việc hơn/, /đúng gấp đôi/, /nên theo dõi xu hướng/); assert.ok(a2 > a1 && a2 === 75 && p2 * 2 < p1, "ba phần tư; giảm hơn một nửa"); return [a2 < 50, p2 < p1, b2 === 2 * b1, true]; } },
  { id: "kt2", has: "Công ty N cần 120 công nhân", right: (q) => { const [c] = so(q.q, "cần # công nhân"), [l, n_] = so(q.q, "mức lương # triệu đồng mỗi tháng, chỉ có # người nộp đơn"), [t, m] = so(q.q, "tăng lương thêm # triệu đồng thì có thêm # người"), [d] = so(q.q, "có đúng # người nộp đơn"); assert.equal(c, d); return l + (c - n_) / m * t; } },
  { id: "kt2", has: "Thủ kho của Công ty B", right: (q) => { assert.equal(tuBang(PHAM_CHAT, q.q), "Nguyên tắc"); return luaChon(q, /đúng nguyên tắc$/); } },
  { id: "kt2", has: "Cửa hàng của ông Nghĩa còn 500 tấm tôn", essay: (q) => { coX(q, "lợi dụng khó khăn của người khác để trục lợi", "lãi ít hơn và thu vốn chậm", "bán cho mỗi nhà đúng số tấm cần", "Nên ủng hộ cách của ông Nghĩa"); coThang(q, "thiếu tôn trọng khách hàng", "một điều thiệt trước mắt", "một cách bán công bằng", "Chọn giữ giá"); } },
  // ---- GDKT&PL, câu riêng ----
  { id: "ktr", has: "Tỉnh N đóng cửa mỏ đá", right: (q) => { const [a] = so(q.q, "môi trường, # thợ mỏ mất việc"), [b] = so(q.q, "trong tỉnh thiếu # công nhân"); assert.ok(b >= a, "số chỗ làm đủ cho thợ mỏ"); return luaChon(q, /^Mở lớp dạy lắp ráp điện tử/); } },
  { id: "ktr", has: "Đã 60 tuổi, bà Hiền", right: (q) => { assert.deepEqual(q.o.slice().sort(), Object.keys(NANG_LUC).sort()); return tuBang(NANG_LUC, q.q); } },
  { id: "ktr", has: "Chị Ngân bán quần áo qua mạng", right: (q) => { assert.equal(tuBang(PHAM_CHAT, q.q), "Trung thực"); return luaChon(q, /^Báo cho người mua, nhận đổi trả/); } },
];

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
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(q.x.startsWith("Bài gợi ý: a) ") && y.every((k) => q.x.includes(k + ") ")), "bài gợi ý đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const kh = docKhiKhong(doiNhan(hinh("cùng một khí khổng của lá cây"), "A", "B"), "thử"); assert.ok(kh.A.khe < kh.B.khe);
  assert.throws(() => docDuong(doi(hinh("tốc độ hút nước của rễ"), ' fill="acc">Thoát', ">Thoát"), "thử", ["Thoát hơi nước", "Hút nước"]), /cùng màu/);
  assert.ok(tai(docDuong(doiNhan(hinh("hai loài cây A và B"), "Cây A", "Cây B"), "thử", ["Cây A", "Cây B"])["Cây A"], 5) < 0);
  assert.equal(docBang(doiNhan(hinh("nồng độ ba ion"), "K⁺", "NO₃⁻"), "thử")[1][0], "NO₃⁻"); assert.deepEqual(docHaiPha(doiNhan(hinh("quang hợp trong lục lạp"), "(1)", "(2)"), "thử")["(1)"], ["Pha sáng", "ngoài"]);
  assert.equal(docMang(doiNhan(hinh("phiến mang của cá xương"), "100%", "90%"), "thử")["Máu"].so[0], 100); assert.ok(docVong(doiNhan(hinh("hai động vật X và Y"), "X", "Y"), "thử").X.includes("Tim→Phổi"));
  assert.throws(() => docChuKi(doi(hinh("phần tô màu"), ">1,2<", ">1,4<"), "thử"), /cách đều/); assert.equal(docBang(doiNhan(hinh("P, Q, R trong bảng bên"), "95", "25"), "thử")[1][1], "95");
  const kt = docDuong(doiNhan(hinh("tiêm kháng nguyên M"), "X", "Y"), "thử", ["X", "Y"], true), cao = (D) => Math.max(...D.map((p) => p[1])); assert.ok(cao(kt.X) < cao(kt.Y));
  assert.throws(() => docDuong(doi(hinh("75 g glucose"), ">120<", ">100<"), "thử", ["Người A", "Người B"]), /cách đều/);
  assert.equal(docBang(doi(hinh("lượng cầu về cam"), ">12<", ">13<"), "thử")[2][0], "13"); assert.throws(() => docCungCau(doiNhan(hinh("gạo nếp ở một chợ"), "Cung", "Cầu"), "thử"), /đi lên/);
  assert.throws(() => docDay(doi(hinh("(CPI) của nước A"), ">117<", ">112<"), "thử", "acc"), /số ghi/); assert.throws(() => docNghe(doi(hinh("tuyển ở bốn nghề"), ">480<", ">300<"), "thử"), /đúng tỉ lệ/);
  assert.throws(() => docQuan(doi(hinh("Hai quán cơm A và B"), ">105<", ">95<"), "thử"), /số ghi/); assert.throws(() => chuHinh(doi(hinh("tuyển ở bốn nghề"), ">Kế toán<", ">Kế toán, kiểm toán, thuế và nhiều việc văn phòng khác<"), "thử"), /tràn|đè/);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − · : / ( ) √ ½ ² ³ % thì tính lại: “=” phải đúng, “≈” đúng
   đến chữ số cuối đã viết. Vế có chữ (tên đại lượng, sin 30°) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[½√()²³%+−·÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "√") { v = nhan(); return v === null || v < 0 ? null : (phep++, Math.sqrt(v)); }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (k === "½") v = 0.5; else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (["²", "³", "%"].includes(t[i])) { const m = t[i++]; if (m !== "%") phep++; v = m === "%" ? v / 100 : v ** (m === "²" ? 2 : 3); }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["·", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "·" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s½√()²³%+−·÷/,])([\d ,½√()²³%+−·÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^[\d(√½]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[·+−÷/²³]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s.replace(/ \((?:\p{L}|\/| )+[²³]?\)(?=[ ,.;)]|$)/gu, ""), ten.get(q)); })));
assert.ok(soPhep >= 40, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["40 · 15 = 610", "31,5 : 45 = 0,75", "(121 − 119) : 119 ≈ 1,9%"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; bốn chữ số liền nhau chỉ ở số năm
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/[Nn]ăm 20\d\d/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // công thức viết bằng chữ số dưới dòng (CO₂, C₄), điện tích ở trên (K⁺, NO₃⁻)
    assert.ok(!/(?<![\p{L}\d])(?:CO|H|O|C|NO|NH|N)[2346](?!\d)|Na\+|K\+|H\+|Mg2|Fe2|Ca2/u.test(s), at + ": công thức cần chữ số dưới dòng, điện tích ở trên: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 10, at + ": đơn vị ngắn"); // “triệu đồng”, “nghìn đồng”: ghi đủ (L73)
}));
// Sinh học: thuật ngữ như sách in năm 2026 (glucose, enzyme, hormone, vaccine, magnesium…; không dùng cách viết cũ; “kali”, “lân”, “đạm” chỉ ở tên phân bón)
SH.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/(?<![\p{L}])(?:ADN|ARN|axit|a-xít|enzim|en-zim|glucôzơ|glucozơ|glicôgen|glicogen|prôtêin|prô-tê-in|hêmôglôbin|hoocmôn|hoocmon|hoóc môn|vắc-xin|vắc xin|vacxin|nơron|nơ-ron|xináp|ôxi|ôxy|oxi|cacbonic|cacbon|hiđrô|nitơ|magiê|magie|canxi|(?<!phân )kali|photpho|phốt pho|lizôzim|lizozim|amilaza|lipaza|nitrat|nitrit|urê|carôten|caroten|xantôphin|khí khẩu|lục diệp|máu đen|hồng huyết cầu|bạch huyết cầu|bệnh tiểu đường|tháo đường type|NADP)(?![\p{L}\d⁺])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s)));
/* GDKT&PL: không ghi số điều luật, mức phạt, tên luật; không cấp huyện, quận, tên cơ quan cũ; không viện dẫn mức lương, thuế, tỉ lệ thật (số trong
   câu hỏi là số giả định, lời dặn đã ghi) */
KT.kho.forEach((q) => {
  const at = ten.get(q) + ": ";
  chu(q).forEach((s) => {
    assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|tù (?:từ )?\d|(?<![\p{L}])(?:Bộ luật|Luật|Nghị định|Thông tư) \p{Lu}/u.test(s), at + "không ghi số điều luật, mức phạt, tên luật: " + s);
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|UBND|HĐND|Ủy ban/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
    assert.ok(!/hiện hành|lương tối thiểu|theo Luật|năm 20\d\d của Việt Nam/iu.test(s), at + "không viện dẫn quy định, số liệu thật: " + s);
  });
  [...chu(q).join(" | ").matchAll(/(?<![\p{L}])(?:[Ll]ạm phát|[Tt]hất nghiệp) (vừa phải|phi mã|tạm thời|cơ cấu|chu kì|tự nguyện|tự nhiên|dự kiến|theo mùa)/gu)].forEach((m) => assert.ok(/tự nguyện/.test(m[1]) || LAM_PHAT[hoa(m[0])] || THAT_NGHIEP[hoa(m[0])], at + "loại không có trong bảng của sách: " + m[0]));
});
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người, gia đình, cơ sở, công ty, xã, tỉnh, làng cụ thể
const TINH_HUONG = [/(?:^|[\s(“])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ác|[Bb]ạn|[Cc]ô) \p{Lu}/u, /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Ll]àng|[Tt]hành phố|quán cơm|cửa hàng|nước|phố)(?: \p{Ll}+){0,3} \p{Lu}/u, /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”: câu của các đề cố định, câu riêng của đề ngẫu nhiên)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi (như của hai đề cố định); câu riêng chỉ ở ô có rút, không là tự luận
  assert.equal(bank(m.pool.id).note, bank(m.DE[0]).note, m.pool.id + ": lời dặn của đề ngẫu nhiên");
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ” (Sinh học), tên chủ đề
  // của sách (GDKT&PL), hay tên rút gọn (RUT_GON) mà mọi chữ đều có trong tên các bài
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên các bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, chuong]) => {
      if (chuong) {
        const v = md.indexOf(chuong); assert.ok(v >= 0, m.ma + ": “" + chuong + "” có trong mục lục");
        assert.ok(chuong.replace(/\*/g, "").toLowerCase().endsWith((m.RUT_GON[t] || t).toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách");
        // tìm tên bài từ chỗ tên chương, chủ đề trở đi (bảng cập nhật đầu README cũng nhắc số bài)
        b.forEach((k) => { const i = v + md.slice(v).search(new RegExp("Bài " + k + "[.:] ")); assert.ok(i > v && !/\*\*Chương \d+\.|Chủ đề \d+:/.test(md.slice(v + chuong.length, i)), m.ma + ": Bài " + k + " thuộc " + chuong); });
      } else assert.equal(m.RUT_GON[t] || t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === SH) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở một ô Vận dụng, ô đó còn câu dạng khác; ô rút nhiều câu thì chỉ có một câu tự luận: mỗi lần rút nhiều nhất 1 câu tự luận
  const TL = m.kho.filter((q) => q.type === "essay");
  assert.ok(TL.every((q) => q.topic === TL[0].topic && q.lv === 3) && (TL.length === 1 || M[TL[0].topic][2] === 1) && m.kho.some((q) => q.topic === TL[0].topic && q.lv === 3 && q.type !== "essay"), m.ma + ": chỗ của câu tự luận");
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(m === SH ? /^(?:Trình bày lời giải|Trả lời ngắn gọn)\./.test(q.q) : /^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 7-khtn.js,
   8-khtn.js, 8-gdcd.js, 9-gdcd.js, 10-sinhhoc.js, 10-ktpl.js, 12-sinhhoc.js, 12-ktpl.js (cả câu “Lớp 11 · …” của đề thi thử) hay của mọi kho lớp 11 khác, và số cặp
   chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có
   ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "bao nhiêu", "sau đây", "tế bào", "triệu đồng", "nghìn đồng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["7-khtn.js", "8-khtn.js", "8-gdcd.js", "9-gdcd.js", "10-sinhhoc.js", "10-ktpl.js", "12-sinhhoc.js", "12-ktpl.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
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

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra
   N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
// unit ghi đủ “triệu đồng” (L73), chữ của câu kia bắt được “triệu”: coi là cùng đơn vị
const DON_VI = "(?:lần|mg|g|kcal|mL|L|mm/s|cm/s|cốc|người|triệu|nghìn|đồng|tháng|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["động mạch chủ", "động mạch phổi", "mạch chủ và", "tâm thất co", "chất hữu cơ", "của cơ thể", "trong máu", "tiêu dùng số", "ý tưởng kinh", "tưởng kinh doanh", "có ý tưởng"]);
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u || d.u.startsWith(yy.u + " ")))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// Đã xem tay (Phiên N11-ck1-sinhhoc-ktpl): cụm chung ở lời giải, ý đúng/sai hay đáp án của câu khác chỉ dùng cùng chữ, không cho biết đáp án: “nhiều
// nước hơn” (ống thận lấy lại nước; thận cần nước để thải muối), “da” (hàng rào, nơi toả nhiệt, tuyến mồ hôi; nơi ếch lấy O₂), “nhiều O₂ hơn” (hạt
// có dầu hô hấp; nước cạnh phiến mang), “tế bào T độc” (khi thiếu tế bào T hỗ trợ; tế bào diệt tế bào nhiễm virus), “tâm thất co” (van mở, máu qua
// lỗ thông, van hở; số huyết áp lớn), “trách nhiệm”, “lợi ích của” (bán tôn sau bão; xử lí nước thải, công ty cà phê).
const DA_XEM = ["sh1#24 → shr#15: nhiều nước hơn", "shr#10 → sh1#9: da", "shr#13 → sh1#9: da", "sh1#23 → sh1#9: da", "sh2#23 → sh1#9: da", "sh2#6 → sh1#11: nhiều o₂ hơn", "shr#10 → sh1#21: tế bào t", "shr#10 → sh1#21: bào t độc", "sh1#16 → sh2#13: tâm thất co",
  "sh1#18 → sh2#13: tâm thất co", "sh2#18 → sh2#13: tâm thất co", "kt2#20 → kt1#17: trách nhiệm", "kt2#20 → kt1#18: lợi ích của"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 1 764 g”, “là 90 cốc”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Ở lá mía, chất đầu tiên"), khacK = tim("Mê chụp ảnh từ nhỏ");
  assert.deepEqual(thuLo([tim("Một cây ngô đang trổ cờ"), gia(khac, "Lượng nước là 1 764 g.")]), ["1 764 g"]);
  assert.deepEqual(thuLo([tim("Hệ số hô hấp (RQ)"), gia(khac, "Tỉ số = 0,7.")]), ["0,7 "]);
  assert.deepEqual(thuLo([tim("định bán trà chanh"), gia(khacK, "Cả nhóm có 90 người.")]), []);
  assert.deepEqual(thuLo([tim("định bán trà chanh"), gia(khacK, "Hoà vốn là 90 cốc.")]), ["90 cốc"]);
  assert.deepEqual(thuLo([tim("Khi virus đã chui vào"), gia(khac, "Khi độc đã hoạt hoá thì khác.")]), ["độc đã hoạt", "đã hoạt hoá"]);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, tên văn bản, thuật ngữ, cách nói chuẩn của đề) thay bằng dấu ngăn trước khi so; chuỗi so phải
   có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/sinhhoc-ktpl12-gk2.js): băm mọi chuỗi k từ một lần, chỉ so thật khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), Hh = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } Hh[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return Hh;
  };
  const co = (Hh, h) => { let l = 0, r = Hh.length - 1; while (l <= r) { const m = (l + r) >> 1; if (Hh[m] === h) return true; if (Hh[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const Hh = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(Hh, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...CHU_SH, ...CHU_KT, ...TEN_BAI_SH, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi",
  // Sinh học: tên bài, thuật ngữ như sách in năm 2026
  "Sinh học 11", "chuỗi truyền electron", "chu trình Krebs", "hô hấp hiếu khí", "vành đai Caspary", "nitrate reductase", "nitrite reductase", "nút xoang nhĩ", "nút nhĩ thất", "mạng lưới Purkinje", "điểm bù ánh sáng", "điểm bão hoà ánh sáng",
  "áp suất thẩm thấu", "tế bào T hỗ trợ", "tế bào T độc", "bệnh đái tháo đường", "trung khu điều hoà thân nhiệt", "hệ số hô hấp",
  // GDKT&PL: tên bài, thuật ngữ như sách in năm 2026; tên cuộc vận động
  "Giáo dục kinh tế và pháp luật 11", "chỉ số giá tiêu dùng (CPI)", "thị trường lao động", "giá cả sức lao động", "lao động phi chính thức", "Người Việt Nam ưu tiên dùng hàng Việt Nam"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
const chuMoi = (q) => chu(q).concat([bank(q.src).note].filter((nt) => nt));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 11 cuối học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 11: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
