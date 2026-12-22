// Kiểm tra ngân hàng Sinh học 10 và GDKT&PL 10 cuối học kì I của Phiên N10-ck1-sinhhoc-ktpl (data/banks/10-sinhhoc.js, data/banks/10-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/sinhhoc-ktpl11-ck2.js (phần chung,
// dò lộ, so sách, so kho khác) và tests/vatli-hoahoc10-ck1.js (tính lại phép tính trong lời giải). Số đề, số câu lấy từ danh mục.
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề hoặc từ hình, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so
// với thang chấm và bài gợi ý).
// Sinh học (Bài 1–14, trọng tâm Bài 10–14): số liên kết hydrogen, số phân tử nước khi tạo liên kết peptide, tỉ lệ S/V, kích thước thật qua
// thước tỉ lệ, số ATP, chu trình Calvin; đường đôi, thành tế bào, bào quan, kiểu truyền tin, cấp độ tổ chức sống, nơi diễn ra hô hấp theo
// bảng. Hình đọc lại bằng code: vi khuẩn, đường đi của protein tiết, ba cách qua màng, đồ thị bão hoà, đồ thị enzyme theo nhiệt độ, bảng bốn
// mẫu tế bào, co nguyên sinh, lát khoai tây trong dung dịch sucrose, chuỗi chuyển hoá có ức chế ngược.
// GDKT&PL (Bài 1–10, trọng tâm Bài 6–10): thuế giá trị gia tăng, thuế thu nhập hai bậc, trả góp, lãi nhập gốc, tổng chi phí của các khoản vay, lãi theo
// ngày đổi ra năm, kế hoạch để dành; thuế trực thu và gián thu, mô hình sản xuất kinh doanh, hình thức tín dụng, thời hạn kế hoạch theo bảng.
// Hình đọc lại: sơ đồ chủ thể, biểu đồ thu chi ngân sách, bảng khoản vay, bảng thu chi. Có OnUp-Book thì các cụm của bảng phải có trong chữ
// của sách in năm 2026.
// Rồi: phép tính viết trong lời giải, chữ (số, dấu thanh kiểu sách, thuật ngữ; GDKT&PL: thuế suất tự soạn phải ghi là giả sử, không tên luật,
// số điều, mức phạt, tên cơ quan cũ; câu tình huống từ một nửa kho), lời dặn (X86), môn, lịch thi và phạm vi của ck1-l10, mức độ và ma trận
// 10 – 8 – 7 (chủ đề theo tên bài, tên chương, Chủ đề của sách), mỗi chủ đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu
// theo khung Công văn 7991, kiểu Đ/S không lặp, độ dài đáp án đúng, rút thử, đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng
// lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của các kho cùng nội dung và mọi kho lớp 10, không chuỗi 8 từ nào trùng chữ OCR của
// sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/sinhhoc-ktpl10-ck1.js → in MATH OK.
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
   BAI: chủ đề, các bài của chủ đề, tên chương (Sinh học) hay Chủ đề (GDKT&PL) trong mục lục mà chủ đề lấy tên; RUT_GON: tên rút gọn cho vừa
   mã đề “Ôn chủ đề” (tối đa 80 kí tự), mọi chữ có trong tên các bài; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; TRONG_TAM:
   các chủ đề của phần trọng tâm ghi ở lịch thi; RIENG: số câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải có. */
const CHU_SH = ["Sinh học và phương pháp nghiên cứu. Các cấp độ tổ chức sống", "Thành phần hoá học của tế bào", "Cấu trúc tế bào", "Trao đổi chất qua màng và truyền tin tế bào",
  "Chuyển hoá năng lượng trong tế bào"];
const CHU_KT = ["Nền kinh tế và các chủ thể của nền kinh tế", "Thị trường và cơ chế thị trường", "Ngân sách nhà nước và thuế", "Sản xuất kinh doanh và các mô hình sản xuất kinh doanh",
  "Tín dụng và cách sử dụng các dịch vụ tín dụng trong đời sống", "Lập kế hoạch tài chính cá nhân"];
const TEN_BAI_SH = ["Giới thiệu khái quát môn Sinh học", "Phương pháp nghiên cứu và học tập môn Sinh học", "Các cấp độ tổ chức của thế giới sống"];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-10", ki: "sh", PHAM_VI: "Sinh học: Bài 1–14, trọng tâm Bài 10–14.", RIENG: 13, TRONG_TAM: [3, 4],
    BAI: [[CHU_SH[0], [1, 2, 3]], [CHU_SH[1], [4, 5], "**Chương 1. Thành phần hoá học của tế bào**"], [CHU_SH[2], [7, 8], "**Chương 2. Cấu trúc tế bào**"],
      [CHU_SH[3], [10, 12], "**Chương 3. Trao đổi chất qua màng và truyền tin tế bào**"], [CHU_SH[4], [13, 14], "**Chương 4. Chuyển hoá năng lượng trong tế bào**"]],
    RUT_GON: { [CHU_SH[0]]: TEN_BAI_SH.join(". ") }, KHONG: { 6: /^Thực hành/, 9: /^Thực hành/, 11: /^Thực hành/ },
    NHAC: ["Sinh học 10, Bài 1–14", "bài thực hành", "chỉ kiểm tra đến Bài 12 hoặc Bài 13"] },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-10", ki: "kt", PHAM_VI: "GDKT&PL: Bài 1–10, trọng tâm Bài 6–10.", RIENG: 13, TRONG_TAM: [2, 3, 4, 5],
    BAI: [[CHU_KT[0], [1, 2], "Chủ đề 1: " + CHU_KT[0]], [CHU_KT[1], [3, 4], "Chủ đề 2: " + CHU_KT[1]], [CHU_KT[2], [5, 6], "Chủ đề 3: " + CHU_KT[2]], [CHU_KT[3], [7], "Chủ đề 4: " + CHU_KT[3]],
      [CHU_KT[4], [8, 9], "Chủ đề 5: " + CHU_KT[4]], [CHU_KT[5], [10], "Chủ đề 6: " + CHU_KT[5]]],
    RUT_GON: {}, KHONG: {}, NHAC: ["Giáo dục kinh tế và pháp luật 10, Bài 1–10", "là số giả định", "cả phần pháp luật (Bài 11–13)"] }
];
const CUOI = "thì xem đề cương của trường.";
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 10 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối học kì I lớp 10, phạm vi của kì thi ghi đúng số bài, bài trọng tâm; phần
// trọng tâm chiếm quá nửa số câu mỗi đề
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l10 ghi “" + m.PHAM_VI + "”");
    const [, tu, den, tu2, den2] = /Bài (\d+)–(\d+), trọng tâm Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]), tt = m.TRONG_TAM.flatMap((k) => m.BAI[k][1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở ck1-l10");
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
   Sinh học: LK số liên kết hydrogen của cặp A–T, G–C (Bài 5); DUONG_DOI hai đường đơn của mỗi đường đôi; THANH chất làm nên thành tế bào
   (Bài 7, 8); BAO_QUAN dấu hiệu chức năng của bào quan; MAU ba dấu hiệu (thành tế bào, màng nhân, lục lạp) của bốn loại tế bào; TRUYEN_TIN
   bốn kiểu truyền tin giữa các tế bào và dấu hiệu nhận ra trong đề (Bài 12); CAP các cấp độ tổ chức sống cơ bản theo thứ tự (Bài 3); NOI
   nơi diễn ra các giai đoạn hô hấp, TONG_HOP dấu hiệu của ba kiểu tổng hợp chất hữu cơ từ CO₂ (Bài 14). GDKT&PL: THUE trực thu, gián thu (Bài 6); MO_HINH các mô hình sản xuất kinh doanh (Bài 7: số
   thành viên, trách nhiệm, được bán cổ phiếu hay không; caNhan: chủ phải là một cá nhân); HAN thời hạn của ba loại kế hoạch tài chính (Bài 10, tháng); TIN_DUNG dấu hiệu của
   các hình thức tín dụng (Bài 9); BUOC bốn bước lập kế hoạch; CHUC_NANG của thị trường, của giá cả thị trường (Bài 3, 4). Có OnUp-Book thì
   các cụm ở SACH_CO phải có trong chữ của cuốn. */
const LK = { AT: 2, GC: 3 };
const DUONG_DOI = { lactose: ["glucose", "galactose"], sucrose: ["glucose", "fructose"], maltose: ["glucose", "glucose"] };
const THANH = { "vi khuẩn": "Peptidoglycan", nấm: "Chitin", "thực vật": "Cellulose" };
const BAO_QUAN = { Lysosome: /Enzyme phân giải các tế bào/, Peroxysome: /H₂O₂/, "Lưới nội chất trơn": /tạo ra rất nhiều chất béo/, "Hạch nhân": /tạo rất nhiều ribosome/, "Cầu sinh chất": /mô thực vật/ };
const MAU = { "vi khuẩn": "+−−", "nấm men": "++−", "lá rong": "+++", "niêm mạc miệng": "−+−" };
const TRUYEN_TIN = { "qua synapse": /tế bào thần kinh/, "nội tiết": /hormone.*(?:vào )?máu/, "cận tiết": /tế bào (?:ở )?(?:gần|liền kề)/, "trực tiếp": /mối nối hở/ };
const CAP = ["tế bào", "cơ thể", "quần thể", "quần xã", "hệ sinh thái"];
const NOI = { "đường phân": "Tế bào chất", "chu trình Krebs": "Chất nền ti thể", "chuỗi truyền electron": "Màng trong ti thể" };
const TONG_HOP = { "hoá tổng hợp": /oxy hoá một hợp chất.*không cần ánh sáng/, "quang hợp": /ánh sáng.*nước.*O₂/, "quang khử": /ánh sáng.*H₂S/ };
const THUE = { "trực thu": ["thuế thu nhập doanh nghiệp", "thuế thu nhập cá nhân", "thuế sử dụng đất phi nông nghiệp"], "gián thu": ["thuế giá trị gia tăng", "thuế tiêu thụ đặc biệt", "thuế bảo vệ môi trường"] };
const TN = "trách nhiệm hữu hạn";
const MO_HINH = { "Doanh nghiệp tư nhân": { tv: [1, 1], voHan: true, coPhieu: false, caNhan: true }, ["Công ty " + TN + " một thành viên"]: { tv: [1, 1], voHan: false, coPhieu: false },
  ["Công ty " + TN + " hai thành viên trở lên"]: { tv: [2, 50], voHan: false, coPhieu: false }, "Công ty hợp danh": { tv: [2, Infinity], voHan: true, coPhieu: false },
  "Công ty cổ phần": { tv: [3, Infinity], voHan: false, coPhieu: true } };
const TOI_THIEU = { "hợp tác xã": 5, "liên hiệp hợp tác xã": 3 };
const HAN = { "ngắn hạn": [0, 3], "trung hạn": [3, 6.01], "dài hạn": [6, Infinity] };
const TIN_DUNG = { "cho vay tín chấp": /không giữ giấy tờ nhà, đất/, "Tín dụng thương mại": /Công ty bán lẻ Q; hai bên thoả thuận 60 ngày sau/, "ngân hàng chính sách xã hội": /hộ nghèo.*lãi suất ưu đãi/ };
const BUOC = ["Xác định mục tiêu tài chính và thời hạn thực hiện", "Theo dõi và kiểm soát thu chi cá nhân", "Thiết lập quy tắc thu chi cá nhân", "Tuân thủ kế hoạch tài chính cá nhân"];
const CHUC_NANG = { "thị trường": ["thừa nhận", "thông tin", "điều tiết, kích thích hoặc hạn chế"], "giá cả thị trường": ["Cung cấp thông tin", "Phân bổ nguồn lực", "Là công cụ để Nhà nước"] };
const SACH_CO = {
  "sinh-hoc-10": ["bằng 2 liên kết hydrogen", "bằng 3 liên kết hydrogen", "một phân tử glucose và một phân tử fructose", "một phân tử galactose thành đường lactose", "được cấu tạo bởi peptidoglycan", "được cấu tạo từ chitin",
    "Lưới nội chất trơn chứa các enzyme", "nhân con", "cầu sinh chất", "Đường phân xảy ra trong tế bào chất", "ở màng trong ti thể", "protein mang khi liên kết với chất cần vận chuyển", "màng thylakoid", "ức chế ngược", "LDL",
    "Quần xã".toLowerCase(), "trung gian như nguyên tử, phân tử, bào quan, mô, cơ quan, hệ cơ quan", "được cấu tạo từ các vi ống", "vi sợi và sợi trung gian", "hiện tượng này là bão hoà kênh", "Trung tâm hoạt động", "gọi là tính đặc hiệu", "gọi là hoá tổng hợp", "xuất bào", "2 phân tử ATP, ít hơn rất nhiều"],
  "giao-duc-kinh-te-va-phap-luat-10": ["thuế thu nhập doanh nghiệp, thuế thu nhập cá nhân, thuế sử dụng đất", "thuế tiêu thụ đặc biệt, thuế giá trị gia tăng, thuế bảo vệ môi trường", "nhất 5 thành viên chính thức", "ít nhất 3 hợp tác xã", "không vượt quá 50",
    "nắm giữ trên 50% vốn điều lệ", "không được quyền phát hành cổ phần", "Hộ sản xuất kinh doanh", "chịu trách nhiệm vô hạn", "do một cá nhân làm chủ", "quyền biểu quyết ngang nhau", "dưới 3 tháng", "từ 3 đến 6 tháng", "từ 6 tháng trở lên", "Cho vay tín chấp", "Tín dụng thương mại", "Ngân hàng chính sách xã hội",
    "Quốc hội quyết định dự toán ngân sách nhà nước và phê chuẩn quyết toán", "không hoàn trả trực tiếp", "thị trường lao động", "thị trường quốc tế", "chủ thể trung gian", "Thẻ tín dụng"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-10", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu: “vồn”, “cỗ phần”)
  const g = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
  const s = " " + g(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  SACH_CO[m.sach].forEach((c) => assert.ok(s.includes(" " + g(c) + " "), "“" + c + "” không có trong chữ của sách " + m.sach));
  Object.values(m === KT ? CHUC_NANG : {}).flat().concat(m === KT ? BUOC : []).forEach((c) => assert.ok(s.includes(g(c)), "“" + c + "” không có trong chữ của sách " + m.sach));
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
/* Vi khuẩn: hai khung bo tròn (thành ở ngoài, màng ở trong), một đường kín màu acc (DNA vùng nhân), các vòng tròn acc (plasmid), một đường
   lượn đi ra ngoài (roi); mỗi nhãn (n) có một đường dẫn đi tới đúng một bộ phận. */
const docViKhuan = (svg, at) => {
  const [thanh, mang] = tags(svg, "rect").sort((a, b) => b.width - a.width), D_ = tags(svg, "path"), nhan = {};
  const roi = mauDuong(D_.find((p) => p.stroke === "ink").d), dna = mauDuong(D_.find((p) => p.stroke === "acc").d), pl = tags(svg, "circle").filter((c) => c.stroke === "acc"), gan_ = tags(svg, "line").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  assert.ok(kcHop([+mang.x, +mang.y], thanh) > 3 && roi.every((p) => p[0] <= +thanh.x + 1) && dna.concat(pl.map((c) => [+c.cx, +c.cy])).every((p) => p[0] > +mang.x && p[0] < +mang.x + +mang.width && p[1] > +mang.y && p[1] < +mang.y + +mang.height), at + ": roi ở ngoài; DNA, plasmid ở trong màng");
  texts(svg).forEach((t) => {
    const h = hopChu(t), d = gan_.map((l) => [l, Math.min(kcChu(h, l[0]), kcChu(h, l[1]))]).sort((a, b) => a[1] - b[1])[0]; assert.ok(d[1] < 6, at + ": nhãn " + t.t + " có đường dẫn");
    const e = kcChu(h, d[0][0]) > kcChu(h, d[0][1]) ? d[0][0] : d[0][1];
    const ung = { "thành tế bào": kcHop(e, thanh), "vùng nhân": kcDuong(e, dna), plasmid: Math.min(...pl.map((c) => Math.abs(kc(e, [+c.cx, +c.cy]) - c.r))), roi: kcDuong(e, roi) }, [a, b] = Object.entries(ung).sort((x, y) => x[1] - y[1]);
    assert.ok(a[1] < 8 && b[1] > a[1] + 2, at + ": đường dẫn của " + t.t + " tới đúng một bộ phận"); nhan[t.t] = a[0];
  });
  return xong(svg, at, nhan);
};
/* Đường đi của protein tiết: từ trái sang phải là hai túi dẹp có hạt ribosome hai bên (lưới nội chất hạt), bốn đường cong xếp song song (bộ
   máy Golgi), túi tròn chứa hạt (túi tiết), đường đậm (màng sinh chất); nhãn đứng ngay trên (màng: bên trái) bộ phận; mũi tên đi sang phải. */
const docTiet = (svg, at) => {
  const Rr = tags(svg, "rect"), hat = tags(svg, "circle"), nhan = {}, tui = hat.find((c) => +c.r > 8 && +c.r < 20), cong = tags(svg, "path").filter((p) => p.stroke === "acc"), mang = tags(svg, "line").find((l) => +l["stroke-width"] >= 5);
  const x0 = +Rr[0].x, x1 = +Rr[1].x + +Rr[1].width; assert.equal(Rr.length, 2); assert.ok(cong.length === 4 && hat.filter((c) => c.fill === "ink" && +c.cx > x0 - 6 && +c.cx < x1 + 6).length >= 12, at + ": lưới nội chất có hạt ribosome, bộ máy Golgi gồm nhiều túi dẹp");
  const g = cong.flatMap((p) => mauDuong(p.d).map((q) => q[0])), vt = { "lưới nội chất hạt": (x0 + x1) / 2, "bộ máy Golgi": (Math.min(...g) + Math.max(...g)) / 2, "túi tiết": +tui.cx, "màng sinh chất": +mang.x1 };
  texts(svg).filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => { const [a] = Object.entries(vt).sort((p, q) => Math.abs(p[1] - t.at[0]) - Math.abs(q[1] - t.at[0])); nhan[t.t] = a[0]; });
  assert.ok(muiTen(svg).length === 3 && muiTen(svg).every(([a, b]) => b[0] > a[0]), at + ": mũi tên đi từ lưới nội chất ra màng");
  return xong(svg, at, nhan);
};
/* Ba cách qua màng: mỗi nhãn (n) ứng với một mũi tên thẳng đứng; đếm chấm (phân tử) hai phía, có hai mảnh protein kẹp hai bên hay không, có ATP
   nối vào hay không. */
const docQuaMang = (svg, at) => {
  const dau = tags(svg, "circle").filter((c) => c.fill === "acc-soft").map((c) => +c.cy), tren = Math.min(...dau), duoi = Math.max(...dau), ra = {}, M_ = muiTen(svg);
  const cham_ = tags(svg, "circle").filter((c) => c.fill === "ink").map((c) => [+c.cx, +c.cy]), pro = tags(svg, "rect").filter((r) => r.fill === "sun-soft"), atp = texts(svg).find((t) => t.t === "ATP");
  texts(svg).filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => {
    const x = t.at[0], m = M_.filter(([a, b]) => a[0] === b[0] && Math.abs(a[0] - x) < 2); assert.equal(m.length, 1, at + ": một mũi tên cho " + t.t);
    const o = cham_.filter((c) => Math.abs(c[0] - x) < 36), len = o.filter((c) => c[1] < tren).length, xuong = o.filter((c) => c[1] > duoi).length, vao = m[0][1][1] > m[0][0][1];
    const kep = pro.filter((r) => Math.abs(+r.x + +r.width / 2 - x) < 24); assert.ok(kep.length === 0 || kep.length === 2, at + ": protein kẹp hai bên lối đi");
    ra[t.t] = { protein: kep.length === 2, xuoi: vao ? len > xuong : xuong > len, atp: M_.some(([a, b]) => a[0] !== b[0] && kep.some((r) => kcHop(b, r) < 14) && kcChu(hopChu(atp), a) < 16) };
  });
  return xong(svg, at, ra);
};
// đồ thị tốc độ: A là đoạn thẳng đi lên, B là đường cong; trả độ dốc đầu, cuối của B
const docBaoHoa = (svg, at) => {
  const T = texts(svg), A = tags(svg, "line").find((l) => +l["stroke-width"] === 2.5), B = mauDuong(tags(svg, "path")[0].d), nhan = (s) => T.find((t) => t.t === s).at;
  assert.ok(kc(nhan("A"), [+A.x2, +A.y2]) < 12 && kc(nhan("B"), B[B.length - 1]) < 12, at + ": nhãn A, B ở cuối mỗi đường");
  const doc_ = (i, j) => (B[i][1] - B[j][1]) / (B[j][0] - B[i][0]);
  return xong(svg, at, { aThang: +A.y1 > +A.y2, dau: doc_(0, 10), cuoi: doc_(B.length - 15, B.length - 1) });
};
// đồ thị hoạt tính enzyme theo nhiệt độ: nhiệt độ ở đỉnh của mỗi đường (nhãn A, B đứng trên đỉnh)
const docEnzyme = (svg, at) => {
  const T = texts(svg), f = truc(T, 0, at), ra = {};
  tags(svg, "path").forEach((p) => { const P = mauDuong(p.d), dinh = P.reduce((a, b) => (b[1] < a[1] ? b : a)), n_ = T.filter((t) => /^[AB]$/.test(t.t)).sort((a, b) => kc(a.at, dinh) - kc(b.at, dinh))[0]; assert.ok(kc(n_.at, dinh) < 14, at + ": nhãn trên đỉnh"); ra[n_.t] = f(dinh[0]); });
  return xong(svg, at, ra);
};
// bảng kẻ ô: khung ngoài và các đường ngang, đường dọc; trả các hàng, mỗi ô nối các dòng chữ bằng khoảng trắng
const docLuoi = (svg, at) => {
  const [k] = tags(svg, "rect"), L = tags(svg, "line"), [x0, y0, x1, y1] = [+k.x, +k.y, +k.x + +k.width, +k.y + +k.height];
  const Y = [y0, ...L.filter((l) => l.y1 === l.y2).map((l) => +l.y1).sort((a, b) => a - b), y1], X = [x0, ...L.filter((l) => l.x1 === l.x2).map((l) => +l.x1).sort((a, b) => a - b), x1], T = texts(svg);
  const o = (i, j) => T.filter((t) => t.at[1] > Y[i] && t.at[1] < Y[i + 1] && t.at[0] >= X[j] && t.at[0] < X[j + 1]).sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0]);
  const B = Y.slice(1).map((_, i) => X.slice(1).map((__, j) => o(i, j)));
  B.flat(2).forEach((t) => { const h = hopChu(t), j = X.findIndex((x, i) => t.at[0] >= x && t.at[0] < X[i + 1]); assert.ok(h[0] >= X[j] - 1 && h[2] <= X[j + 1] + 1, at + ": chữ “" + t.t + "” nằm trong ô"); });
  return xong(svg, at, B.map((r) => r.map((c) => c.map((t) => t.t))));
};
// tế bào thực vật trước, sau: khung thành (viền 5) và phần bên trong; tỉ lệ bề rộng phần trong so với khung
const docCo = (svg, at) => {
  const Rr = tags(svg, "rect"), kh = Rr.filter((r) => +r["stroke-width"] === 5), trong_ = Rr.find((r) => r.fill === "acc-soft"), D_ = mauDuong(tags(svg, "path")[0].d), xs = D_.map((p) => p[0]);
  assert.ok(kh.length === 2 && kh[0].width === kh[1].width && kh[0].height === kh[1].height, at + ": thành tế bào ở hai hình như nhau");
  const [[a, b]] = muiTen(svg); assert.ok(a[0] > +kh[0].x + +kh[0].width && b[0] < +kh[1].x, at + ": mũi tên từ hình A sang hình B");
  ["A", "B"].forEach((s, i) => assert.ok(Math.abs(texts(svg).find((t) => t.t === s).at[0] - (+kh[i].x + kh[i].width / 2)) < 2, at + ": nhãn " + s));
  return xong(svg, at, { A: trong_.width / kh[0].width, B: (Math.max(...xs) - Math.min(...xs)) / kh[1].width });
};
// đồ thị khối lượng lát khoai: nồng độ ở chỗ đường nối các điểm cắt mức 0%
const docKhoai = (svg, at) => {
  const T = texts(svg), fx = truc(T.filter((t) => t.anchor === "middle"), 0, at), fy = truc(T.filter((t) => t.anchor === "end" && soNhan(t.t) !== null).map((t) => Object.assign({}, t, { at: [t.at[0], t.at[1] - 5] })), 1, at); // chữ căn giữa vạch: chân chữ thấp hơn vạch 5
  const P = tags(svg, "circle").map((c) => [fx(+c.cx), fy(+c.cy)]).sort((a, b) => a[0] - b[0]), l = tags(svg, "line").find((x) => x.stroke === "acc");
  P.forEach((p, i) => assert.ok(i === 0 || p[1] < P[i - 1][1], at + ": khối lượng giảm dần khi nồng độ tăng")); assert.ok(l && Math.abs(fx(+l.x1) - P[0][0]) < 0.005 && Math.abs(fx(+l.x2) - P[P.length - 1][0]) < 0.005, at + ": đường nối các điểm");
  const i = P.findIndex((p) => p[1] <= 0.05), [a, b] = [P[i - 1], P[i]]; return xong(svg, at, Math.round((a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1])) * 100) / 100);
};
// chuỗi chuyển hoá: các chất (vòng tròn có chữ) theo mũi tên, tên enzyme dưới mỗi mũi tên, đường nét đứt từ một chất về một mũi tên (vạch chặn)
const docChuoi = (svg, at) => {
  const T = texts(svg), chat = tags(svg, "circle").map((c) => ({ x: +c.cx, t: T.find((t) => kc(t.at, [+c.cx, +c.cy + 5]) < 2).t })).sort((a, b) => a.x - b.x), M_ = muiTen(svg).sort((a, b) => a[0][0] - b[0][0]), ra = [];
  M_.forEach(([a, b], i) => { assert.ok(a[0] > chat[i].x && b[0] < chat[i + 1].x, at + ": mũi tên nối hai chất liền nhau"); const e = T.find((t) => /^Enzyme \d$/.test(t.t) && t.at[0] > a[0] && t.at[0] < b[0]); ra.push([chat[i].t, chat[i + 1].t, e.t]); });
  const dut = mauDuong(tags(svg, "path").find((p) => p["stroke-dasharray"]).d), tu = chat.find((c) => Math.abs(c.x - dut[0][0]) < 2), den = dut[dut.length - 1][0], k = M_.findIndex(([a, b]) => den > a[0] && den < b[0]);
  assert.ok(tu && k >= 0 && tags(svg, "line").some((l) => l.stroke === "bad" && l.y1 === l.y2 && +l.x1 < den && +l.x2 > den), at + ": đường ức chế từ một chất tới một phản ứng, có vạch chặn"); assert.ok(T.some((t) => t.t === "ức chế"));
  return xong(svg, at, { buoc: ra, uc: [tu.t, ra[k][2]] });
};
// sơ đồ chủ thể: tên trong ô (nhiều dòng nối lại), ô (?) nét đứt, mũi tên giữa các ô
const docChuThe = (svg, at) => {
  const Rr = tags(svg, "rect"), T = texts(svg), o = Rr.map((r) => ({ r, t: T.filter((t) => kcHop(t.at, r) >= 0 && t.at[0] > +r.x && t.at[0] < +r.x + +r.width && t.at[1] > +r.y && t.at[1] < +r.y + +r.height).sort((a, b) => a.at[1] - b.at[1]).map((t) => t.t).join(" ") }));
  o.forEach((x) => assert.equal(Boolean(x.r["stroke-dasharray"]), x.t === "(?)", at + ": chỉ ô (?) có viền nét đứt"));
  const cua = (p) => o.slice().sort((a, b) => kcHop(p, a.r) - kcHop(p, b.r))[0], canh = muiTen(svg).map(([a, b]) => { const [u, v] = [cua(a), cua(b)]; assert.ok(kcHop(a, u.r) < 3 && kcHop(b, v.r) < 4 && u !== v, at + ": mũi tên nối hai ô"); return u.t + "→" + v.t; });
  return xong(svg, at, canh.sort());
};
// biểu đồ cột ngang hai nhóm Thu, Chi: số ghi cuối cột đúng tỉ lệ độ dài cột
const docThuChi = (svg, at) => {
  const T = texts(svg), ra = {}; let nh = ""; const tl = [];
  T.filter((t) => t.b).forEach((t) => (ra[t.t] = {}));
  tags(svg, "rect").sort((a, b) => a.y - b.y).forEach((r) => { const y = +r.y + +r.height / 2, hang = T.filter((t) => !t.b && Math.abs(t.at[1] - 5 - y) < 4), ten_ = hang.find((t) => t.anchor === "end"), v = val(hang.find((t) => t.anchor === "start").t);
    nh = T.filter((t) => t.b && t.at[1] < y).sort((a, b) => b.at[1] - a.at[1])[0].t; ra[nh][ten_.t] = v; tl.push(r.width / v); });
  tl.forEach((x) => assert.ok(Math.abs(x - tl[0]) < 0.02 * tl[0], at + ": độ dài cột đúng tỉ lệ số ghi")); return xong(svg, at, ra);
};
// bảng thu chi: hàng chữ đậm là tên nhóm, mỗi hàng sau có tên khoản và số tiền
const docBangThuChi = (svg, at) => {
  const [k] = tags(svg, "rect"), Y = [+k.y, ...tags(svg, "line").map((l) => +l.y1).sort((a, b) => a - b), +k.y + +k.height], T = texts(svg), ra = {}; let nh = "";
  assert.ok(T.some((t) => t.t === "Đơn vị: nghìn đồng"));
  Y.slice(1).forEach((y, i) => { const h = T.filter((t) => t.at[1] > Y[i] && t.at[1] < y).sort((a, b) => a.at[0] - b.at[0]); if (h[0].b) { nh = h[0].t; ra[nh] = {}; assert.equal(h.length, 1); } else { assert.equal(h.length, 2, at + ": mỗi hàng một khoản, một số"); ra[nh][h[0].t] = val(h[1].t); } });
  return xong(svg, at, ra);
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2, shr (Sinh học Đề 1, Đề 2, câu riêng), kt1, kt2, ktr (GDKT&PL); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính
   được (số, lựa chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const tuBang = (bang, s) => { const k = Object.keys(bang).filter((x) => bang[x].test(s)); assert.equal(k.length, 1, "đề ứng với đúng một mục của bảng: " + k); return k[0]; };
const luaChon = (q, chu_) => { const k = q.o.filter((o) => thuong(o) === thuong(chu_)); assert.equal(k.length, 1, "có đúng một lựa chọn “" + chu_ + "”"); return k[0]; };
const phu = (f) => (f < 0 ? "−" : "") + vn(Math.abs(f));
// thời hạn viết trong câu → số tháng
const SO_CHU = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6 };
const soThang = (s) => { const m = /(?:trong|sau) (\d+|một|hai|ba|bốn|năm|sáu) (tuần|tháng|năm)/.exec(s); assert.ok(m, "có thời hạn trong: " + s); return (+m[1] || SO_CHU[m[1]]) * { tuần: 7 / 30, tháng: 1, năm: 12 }[m[2]]; };
const loaiHan = (t) => (t < HAN["trung hạn"][0] ? "ngắn hạn" : t < HAN["dài hạn"][0] ? "trung hạn" : "dài hạn");
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "tách được một đoạn DNA mạch kép dài 272 nm", right: (q) => { const [l] = so(q.q, "DNA mạch kép dài # nm"), [a] = so(q.q, "A chiếm #% số nucleotide"), [d] = so(q.q, "mỗi cặp nucleotide chiếm # nm chiều dài"), cap = Math.round(l / d), A = 2 * cap * a / 100;
    coX(q, vn(l) + " : " + vn(d) + " = " + vn(cap), "G = C = " + vn(cap) + " − " + vn(A) + " = " + vn(cap - A)); return LK.AT * A + LK.GC * (cap - A); } },
  { id: "sh1", has: "Bốn bộ phận của một vi khuẩn", right: (q) => { const n_ = docViKhuan(q.svg, "vi khuẩn"); assert.ok(/kháng thuốc kháng sinh/.test(q.q)); coX(q, "(1) là thành tế bào", "(2) là DNA ở vùng nhân", "(4) là roi");
    assert.deepEqual([n_["(1)"], n_["(2)"], n_["(4)"]], ["thành tế bào", "vùng nhân", "roi"]); return "Bộ phận " + Object.keys(n_).find((k) => n_[k] === "plasmid"); } },
  { id: "sh1", has: "Khi nòng nọc lớn thành ếch", right: (q) => tuBang(BAO_QUAN, q.q) },
  { id: "sh1", has: "tiết enzyme tiêu hoá theo đường đi", right: (q) => { const n_ = docTiet(q.svg, "protein tiết"); assert.ok(/ribosome/.test(q.o[0]) && /đóng gói/.test(q.o[1]) && /ti thể/.test(q.o[2]) && /protein kênh ở \(4\)/.test(q.o[3])); coX(q, "(1) là " + n_["(1)"], "(2) là " + n_["(2)"], "(3) là " + n_["(3)"], n_["(4)"] + " (4)");
    return [n_["(1)"] === "lưới nội chất hạt", n_["(2)"] === "bộ máy Golgi", n_["(3)"] === "ti thể", false]; } },
  { id: "sh1", has: "Coi tế bào là hình lập phương", right: (q) => { const [a] = so(q.q, "vi khuẩn có cạnh # µm"), [b] = so(q.q, "động vật có cạnh # µm"), sv = (x) => 6 * x * x / x ** 3; coX(q, "6 : " + a + " = " + vn(sv(a)), "6 : " + b + " = " + vn(sv(b))); return sv(a) / sv(b); } },
  { id: "sh1", has: "thả chất acetylcholine vào một khe rất hẹp", right: (q) => luaChon(q, tuBang(TRUYEN_TIN, q.q)) },
  { id: "sh1", has: "Hình bên vẽ ba cách đưa chất", right: (q) => { const r = docQuaMang(q.svg, "ba cách qua màng"); assert.deepEqual(r, { "(1)": { protein: false, xuoi: true, atp: false }, "(2)": { protein: true, xuoi: true, atp: false }, "(3)": { protein: true, xuoi: false, atp: true } });
    assert.ok(/Na⁺, K⁺/.test(q.o[0]) && /không làm tế bào tốn ATP/.test(q.o[1]) && /từ nơi nồng độ thấp tới nơi nồng độ cao/.test(q.o[2]) && /ngừng tạo ATP/.test(q.o[3])); return [r["(1)"].protein, !r["(2)"].atp, !r["(3)"].xuoi, !r["(3)"].atp]; } },
  { id: "sh1", has: "Gói oresol được hướng dẫn pha", essay: (q) => { const [d] = so(q.q, "pha cả gói với # mL nước; khi pha đúng"), [s] = so(q.q, "mẹ pha cả gói với # mL"), k = vn(d) + " : " + vn(s) + " = " + vn(d / s); coX(q, k, "nồng độ gấp " + vn(d / s) + " lần", "ưu trương", "từ trong tế bào niêm mạc ruột ra lòng ruột", "đúng " + vn(d) + " mL nước");
    coThang(q, k, "ưu trương", "ra lòng ruột", vn(d) + " mL"); } },
  { id: "sh1", has: "giai đoạn đường phân của quá trình hô hấp", right: () => NOI["đường phân"] },
  { id: "sh1", has: "đồ thị hoạt tính của hai enzyme A và B", right: (q) => { const t = docEnzyme(q.svg, "hai enzyme"), [n_] = so(q.q, "suối nước nóng khoảng # °C"); assert.ok(Math.abs(t.A - 37) < 1.5, "đỉnh của A ở khoảng 37 °C: " + t.A);
    const vk = Object.keys(t).filter((k) => Math.abs(t[k] - n_) < 3); assert.equal(vk.length, 1); return q.o.find((o) => o.startsWith(vk[0] + " là enzyme của vi khuẩn")); } },
  { id: "sh1", has: "Coi mỗi phân tử glucose khi hô hấp hiếu khí", right: (q) => { const [h, l] = so(q.q, "cho # ATP, khi lên men cho # ATP"), [t] = so(q.q, "Để có # ATP"); assert.ok(h >= 30 && h <= 32 && l === 2, "số ATP như sách (30–32; 2)"); return t / l - t / h; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "bạn Khôi xếp từ thấp lên cao", right: (q) => { const co = ["tế bào", /một con cá chép/.test(q.q) && "cơ thể", /toàn bộ cá chép/.test(q.q) && "quần thể", /mọi sinh vật sống ở đó cùng nước/.test(q.q) && "hệ sinh thái"].filter(Boolean), th = CAP.filter((c) => !co.includes(c)); assert.equal(th.length, 1); return hoa(th[0]); } },
  { id: "sh2", has: "Ảnh chụp một tế bào qua kính hiển vi", right: (q) => { const [mm, um] = so(q.q, "dài # mm trên ảnh ứng với # µm"), [d] = so(q.q, "tế bào dài # mm"); return d * um / mm; } },
  { id: "sh2", has: "gồm hai chuỗi polypeptide có 118 và 96", right: (q) => { const [a, b] = so(q.q, "có # và # amino acid"); return a - 1 + (b - 1); } },
  { id: "sh2", has: "Khung cứng bao quanh tế bào", right: () => THANH["vi khuẩn"] },
  { id: "sh2", has: "Tế bào tuyến bã nhờn ở da", right: (q) => tuBang(BAO_QUAN, q.q) },
  { id: "sh2", has: "Ở mô thực vật, cấu trúc nào có vai trò tương tự", right: (q) => tuBang(BAO_QUAN, q.q) },
  { id: "sh2", has: "quan sát bốn mẫu tế bào", right: (q) => { const B = docLuoi(q.svg, "bốn mẫu tế bào").map((r) => r.map((c) => c.join(" "))); assert.deepEqual(B.map((r) => r[0]), ["Mẫu", "Thành tế bào", "Màng nhân", "Lục lạp"]);
    const loai = Object.fromEntries(B[0].slice(1).map((m, j) => [m, Object.keys(MAU).find((k) => MAU[k] === B.slice(1).map((r) => r[j + 1]).join(""))])); assert.deepEqual(Object.values(loai).sort(), Object.keys(MAU).sort()); Object.keys(MAU).forEach((k) => assert.ok(q.q.includes(k)));
    return "Mẫu " + Object.keys(loai).find((k) => loai[k] === "nấm men"); } },
  { id: "sh2", has: "Tuyến yên tiết hormone tăng trưởng vào máu", right: (q) => luaChon(q, "truyền tin " + tuBang(TRUYEN_TIN, q.q)) },
  { id: "sh2", has: "cùng một tế bào thực vật trước (A) và sau (B)", right: (q) => { const c = docCo(q.svg, "co nguyên sinh"); assert.ok(c.A > 0.85 && c.B < 0.75, "phần bên trong co lại ở hình B"); return [c.B > c.A, c.B < c.A, true, true]; } },
  { id: "sh2", has: "Ngâm các lát khoai tây", right: (q) => docKhoai(q.svg, "khoai tây") },
  { id: "sh2", has: "tốc độ đi vào tế bào của chất A và chất B", right: (q) => { const d = docBaoHoa(q.svg, "tốc độ qua màng"); assert.ok(d.aThang && d.dau > 1 && Math.abs(d.cuoi) < 0.05 * d.dau, "A tăng đều, B tăng nhanh rồi gần như không đổi"); return q.o.find((o) => /^B đi qua các protein/.test(o)); } },
  { id: "sh2", has: "một chuỗi chuyển hoá trong tế bào", right: (q) => { const c = docChuoi(q.svg, "chuỗi chuyển hoá"); assert.deepEqual(c, { buoc: [["A", "B", "Enzyme 1"], ["B", "C", "Enzyme 2"], ["C", "D", "Enzyme 3"]], uc: ["D", "Enzyme 1"] });
    const tich = (e) => c.buoc.find((b) => b[2] === e)[0]; assert.ok(/tốc độ tạo ra B giảm/.test(q.o[0]) && /ngừng hoạt động hẳn/.test(q.o[1]) && /enzyme 3 bị hỏng, chất C/.test(q.o[2])); return [c.uc[1] === c.buoc.find((b) => b[1] === "B")[2], false, tich("Enzyme 3") === "C", true]; } },
  { id: "sh2", has: "Trong chu trình Calvin", right: (q) => { const [c, g] = so(q.q, "cứ # phân tử CO₂ đi vào thì tạo được # phân tử"), [h] = so(q.q, "# phân tử G3P ghép thành"), [t] = so(q.q, "dùng # phân tử CO₂; "), [p] = so(q.q, "#% số G3P"); assert.ok(c === 3 && g === 1 && h === 2, "như sách"); return t / c * (1 - p / 100) / h; } },
  { id: "sh2", has: "Táo cùng giống, hái cùng ngày", right: (q) => { const k = [1, 2, 3].map((i) => so(q.q, "kho " + i + " (# °C, không khí có #% O₂)")); assert.ok(k[0][0] === k[1][0] && k[1][0] < k[2][0] && k[0][1] < k[1][1] && k[1][1] === k[2][1], "mỗi cặp kho chỉ khác một điều kiện"); return q.o.find((o) => /Nhiệt độ thấp và ít O₂ đều làm hô hấp .* chậm lại/.test(o)); } },
  // ---- Sinh học, câu riêng ----
  { id: "shr", has: "Màng sinh chất dày khoảng 8 nm", right: (q) => { const [d] = so(q.q, "dày khoảng # nm"), [p] = so(q.q, "từ khoảng # nm trở lên"); assert.ok(d < p); return q.o.find((o) => /^Kính hiển vi điện tử/.test(o)); } },
  { id: "shr", has: "Người thiếu enzyme lactase", right: (q) => { const c = (d) => (d[0] === d[1] ? "hai phân tử " + d[0] : d.join(" và ")); q.o.slice(1, 3).forEach((o, i) => assert.equal(thuong(o), c(DUONG_DOI[["sucrose", "maltose"][i]]))); return hoa(c(DUONG_DOI.lactose)); } },
  { id: "shr", has: "Bốn người cùng đi xét nghiệm máu", right: (q) => { const B = [...q.q.matchAll(new RegExp("((?:anh|chị|ông|bà) \\p{Lu}\\p{L}*) (" + NUM + ") và (" + NUM + ")", "gu"))].map((m) => [m[1], val(m[2]), val(m[3])]); assert.equal(B.length, 4);
    const cao = B.reduce((a, b) => (b[1] > a[1] ? b : a)), thap = B.reduce((a, b) => (b[2] < a[2] ? b : a)); assert.equal(cao, thap, "người có LDL cao nhất cũng có HDL thấp nhất");
    const tong = B.map((b) => [b[0], Math.round((b[1] + b[2]) * 10) / 10]), bang_ = tong.filter((t) => t[1] === tong.find((x) => x[0] === cao[0])[1]).map((t) => t[0]), it = tong.reduce((a, b) => (b[1] < a[1] ? b : a))[0], hdl = B.reduce((a, b) => (b[2] > a[2] ? b : a))[0]; // lựa chọn sai dựa trên số thật
    assert.ok(bang_.length === 2 && q.o[2].startsWith(hoa(bang_[0]) + " và " + bang_[1] + " như nhau") && q.o[3].startsWith(hoa(it) + ", vì tổng") && q.o[1].startsWith(hoa(hdl) + ", vì HDL cao nhất")); return hoa(cao[0]) + ", vì LDL cao nhất mà HDL thấp nhất"; } },
  { id: "shr", has: "đang tạo rất nhiều ribosome", right: (q) => tuBang(BAO_QUAN, q.q) },
  { id: "shr", has: "vi khuẩn nitrate hoá lấy năng lượng", right: (q) => luaChon(q, tuBang(TONG_HOP, q.q)) },
  { id: "shr", has: "Thêm enzyme sucrase vào dung dịch", right: (q) => { const c = Object.keys(DUONG_DOI).filter((d) => thuong(q.q).includes(d)); assert.deepEqual(c, ["lactose", "sucrose"], "hai loại đường trong đề đều là đường đôi"); return q.o.find((o) => /^Trung tâm hoạt động .* chỉ khớp với sucrose/.test(o)); } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "những bên tham gia nền kinh tế", right: (q) => { const c = docChuThe(q.svg, "chủ thể"); assert.deepEqual(c, ["(?)→Người sản xuất", "(?)→Người tiêu dùng", "Nhà nước→(?)", "Nhà nước→Người sản xuất", "Nhà nước→Người tiêu dùng", "Người sản xuất→(?)", "Người tiêu dùng→(?)"].sort()); coX(q, "Ô (?) là chủ thể trung gian"); return q.o.find((o) => /^Đại lí nhận trứng .* bán lại/.test(o)); } },
  { id: "kt1", has: "Công ty bán hoa khô của chị Mai", right: (q) => { assert.ok(/có lãi/.test(q.q)); return THUE["trực thu"].find((t) => /doanh nghiệp$/.test(t) && !/đất/.test(t)); } },
  { id: "kt1", has: "một chiếc máy lọc không khí", right: (q) => { const [s] = so(q.q, "thuế suất thuế giá trị gia tăng là #%"), [g] = so(q.q, "giá chưa có thuế là # đồng"), t = g * s / 100; assert.ok(THUE["gián thu"].includes("thuế giá trị gia tăng")); const [tr] = so(q.o[0], "phải trả # đồng"), [gi] = so(q.o[2], "giảm đi # đồng"), [s2, it] = so(q.o[3], "giảm còn #% thì khách trả ít đi # đồng"), t2 = g * s2 / 100; assert.equal(gi, t); coX(q, vn(g) + " · " + s + "% = " + vn(t), vn(g) + " · " + s2 + "% = " + vn(g + t2), "= " + vn(t - t2)); return [tr === g + t, true, false, t - t2 === it]; } },
  { id: "kt1", has: "thuế thu nhập cá nhân tính theo hai bậc", right: (q) => { const [m, a] = so(q.q, "đến # triệu đồng mỗi tháng chịu thuế suất #%"), [m2, b] = so(q.q, "phần vượt # triệu đồng chịu thuế suất #%"), [tn] = so(q.q, "được trả # triệu đồng"), [tr] = so(q.q, "trong đó # triệu đồng được trừ"); assert.equal(m, m2); const t = tn - tr; return Math.round((Math.min(t, m) * a + Math.max(0, t - m) * b)) / 100; } },
  { id: "kt1", has: "người trồng chè muốn cùng lập một hợp tác xã", right: (q) => { const co = SO_CHU[thuong(/^(\p{L}+) người/u.exec(q.q)[1])]; coX(q, TOI_THIEU["hợp tác xã"] + " − " + co + " = " + (TOI_THIEU["hợp tác xã"] - co)); return TOI_THIEU["hợp tác xã"] - co + " thành viên"; } },
  { id: "kt1", has: "một công ty hợp danh chuyên tư vấn kế toán", right: (q) => { const [no, ts] = so(q.o[3], "nợ # triệu đồng mà tài sản chỉ còn # triệu đồng"); assert.ok(/Chị Hà và anh Nam là thành viên hợp danh, cô Tư là thành viên góp vốn/.test(q.q) && /cô Tư được thay mặt/.test(q.o[1]) && /cô Tư không được chia lợi nhuận/.test(q.o[2]) && /anh Nam phải đem cả tài sản riêng/.test(q.o[3])); coX(q, vn(no) + " − " + vn(ts) + " = " + vn(no - ts)); return [false, false, false, no > ts && MO_HINH["Công ty hợp danh"].voHan]; } },
  { id: "kt1", has: "Công ty làm giày của chị Vân", right: (q) => { q.o.forEach((o) => assert.ok(MO_HINH[o], "loại hình có trong MO_HINH: " + o)); assert.ok(/không giới hạn số người/.test(q.q)); const d = q.o.filter((o) => MO_HINH[o].tv[1] === Infinity && !MO_HINH[o].voHan && MO_HINH[o].coPhieu); assert.equal(d.length, 1); return d[0]; } },
  { id: "kt1", has: "Hợp tác xã trồng dứa có 9 thành viên", right: (q) => { const [n_] = so(q.q, "có # thành viên chính thức"), p = [...q.q.matchAll(new RegExp("(\\p{L}+) người góp tổng cộng (" + NUM + ") triệu đồng muốn bán cho ([^;.]+)", "giu"))].map((m) => ({ phieu: SO_CHU[thuong(m[1])], von: val(m[2]), noi: m[3] })).sort((a, b) => b.phieu - a.phieu);
    assert.ok(p.length === 2 && p[0].phieu + p[1].phieu === n_ && p[0].phieu > p[1].phieu && p[0].von < p[1].von, "nhóm đông phiếu hơn lại góp ít vốn hơn"); return "Bán cho " + p[0].noi + ", vì được " + p[0].phieu + " phiếu so với " + p[1].phieu + " phiếu"; } },
  { id: "kt1", has: "chị Hạnh vay ngân hàng ba lần", right: (q) => luaChon(q, tuBang(TIN_DUNG, q.q)) },
  { id: "kt1", has: "Công ty nước mắm T giao", right: (q) => luaChon(q, tuBang(TIN_DUNG, q.q)) },
  { id: "kt1", has: "Chị Duyên vay ngân hàng 60 triệu đồng", right: (q) => { const [v, n_] = so(q.q, "vay ngân hàng # triệu đồng, trả góp trong # tháng"), [g] = so(q.q, "Mỗi tháng chị trả # triệu đồng tiền gốc"), [l] = so(q.q, "bằng #% số tiền gốc còn nợ"); assert.ok(g * n_ === v && /Tháng thứ ba/.test(q.q)); return g + (v - 2 * g) * l / 100; } },
  { id: "kt1", has: "Anh Đức cần vay 20 triệu đồng", right: (q) => { const [v, th] = so(q.q, "cần vay # triệu đồng trong # tháng"), B = docLuoi(q.svg, "ba nơi cho vay").map((r) => r.map((c) => c.join(" "))); assert.deepEqual(B.map((r) => r[0]), ["", "Lãi suất", "Phí hồ sơ", "Phí dịch vụ mỗi tháng"]);
    const tien = (s) => { const m = /^(\d+)(?: (nghìn|triệu))?$/.exec(s); assert.ok(m); return m[1] * (m[2] === "nghìn" ? 0.001 : 1); }, phi = {};
    B[0].slice(1).forEach((o, j) => { const m = /^(\d+)%(?: \/(năm|tháng))?$/.exec(B[1][j + 1]); phi[o] = v * m[1] / 100 * (m[2] === "tháng" ? th : th / 12) + tien(B[2][j + 1]) + tien(B[3][j + 1]) * th; });
    const re = Object.keys(phi).sort((a, b) => phi[a] - phi[b])[0]; Object.values(phi).forEach((p) => coX(q, "= " + vn(p))); return re + ", vì tổng tiền lãi và phí chỉ là " + vn(phi[re]) + " triệu đồng"; } },
  { id: "kt1", has: "Bạn Ngọc (lớp 10) lên kế hoạch", right: (q) => { q.o.slice(0, 3).forEach((o) => assert.ok(HAN[o])); return loaiHan(soThang(q.q)); } },
  { id: "kt1", has: "Bạn Sơn muốn lập kế hoạch", right: (q) => { assert.ok(/^Xác định mục tiêu tài chính và thời hạn/.test(BUOC[0])); return q.o.find((o) => /^Xác định mục tiêu và thời hạn/.test(o)); } },
  { id: "kt1", has: "các khoản thu chi tháng 10 của bạn Trang", right: (q) => { const B = docBangThuChi(q.svg, "thu chi tháng 10"), thu = sum(Object.values(B.Thu)), chi = sum(Object.values(B.Chi)), [v] = so(q.o[0], "nhiều hơn thu # đồng"), ty = ["Ăn uống", "Tiền trọ", "Đi lại", "Sách vở, học tập"], tt = sum(ty.map((k) => B.Chi[k])), [m, d] = so(q.o[2], "chỉ còn # đồng, các khoản khác giữ nguyên thì tháng đó Trang dư # đồng");
    assert.deepEqual(Object.keys(B.Chi).filter((k) => !ty.includes(k)), ["Trà sữa, trò chơi"]); return [chi - thu === v / 1000, tt * 2 > chi, thu - tt - m / 1000 === d / 1000, false]; } },
  { id: "kt1", has: "Đầu tháng 1, bạn Khải (lớp 10)", essay: (q) => { const [co, can] = so(q.q, "có # đồng tiền để dành từ năm trước và lên kế hoạch có đủ # đồng"), [thu] = so(q.q, "cho Khải # đồng tiêu vặt"), [lay] = so(q.q, "lấy thêm # đồng"), thieu = can - (co - lay), mt = thieu / 4; assert.ok(/Từ tháng 2 đến hết tháng 5/.test(q.q) && mt < thu);
    coX(q, "= " + vn(co - lay), "= " + vn(thieu), vn(thieu) + " : 4 = " + vn(mt), vn(thu) + " − " + vn(mt) + " = " + vn(thu - mt)); coThang(q, "= " + vn(thieu), ": 4 = " + vn(mt), vn(thu - mt) + " đồng tiêu vặt"); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "được xếp vào nhóm thuế trực thu", right: (q) => { const [, t] = /^(Thuế [^.]+?) được xếp/.exec(q.q); assert.ok(THUE["trực thu"].includes(thuong(t))); return q.o.find((o) => /Người nộp thuế cũng là người chịu thuế/.test(o)); } },
  { id: "kt2", has: "các khoản thu, chi ngân sách nhà nước một năm", right: (q) => { const B = docThuChi(q.svg, "thu chi ngân sách"), thu = sum(Object.values(B.Thu)), chi = sum(Object.values(B.Chi)), [p] = so(q.o[0], "chiếm #%"), [d] = so(q.o[3], "ít hơn khoản chi thường xuyên # nghìn tỉ đồng"); coX(q, "= " + vn(thu), vn(B.Thu["Thuế"]) + " : " + vn(thu) + " = " + vn(p) + "%");
    return [B.Thu["Thuế"] / thu * 100 === p, chi > thu, false, B.Chi["Thường xuyên"] - B.Chi["Đầu tư phát triển"] === d]; } },
  { id: "kt2", has: "được coi là doanh nghiệp nhà nước khi", right: () => "Trên 50%" },
  { id: "kt2", has: "Bà Liên góp 200 triệu đồng", right: (q) => { assert.ok(/thành viên góp vốn/.test(q.q)); return q.o.find((o) => /Trong phạm vi số vốn đã cam kết góp/.test(o)); } },
  { id: "kt2", has: "Bạn Tâm đoán loại hình", right: (q) => { const [tv] = so(q.o[1], "có # thành viên góp vốn"), th = "Công ty " + TN + " hai thành viên trở lên", ht = /Do (\p{L}+) hợp tác xã/u.exec(q.o[3]); assert.ok(q.o.every((o) => o.includes("”: đây có thể là ")) && /Công ty M .* chủ sở hữu duy nhất”.*doanh nghiệp tư nhân/.test(q.o[0]) && /một mình anh Tú làm chủ.*công ty hợp danh/.test(q.o[2]) && /không được phát hành cổ phần/.test(q.o[1]));
    return [!MO_HINH["Doanh nghiệp tư nhân"].caNhan, tv >= MO_HINH[th].tv[0] && tv <= MO_HINH[th].tv[1] && !MO_HINH[th].coPhieu, 1 >= MO_HINH["Công ty hợp danh"].tv[0], SO_CHU[ht[1]] >= TOI_THIEU["liên hiệp hợp tác xã"]]; } },
  { id: "kt2", has: "Hai chị em Thảo và Vy cùng góp", right: (q) => { q.o.forEach((o) => assert.ok(MO_HINH[o], o)); assert.ok(/Hai người muốn cùng làm chủ/.test(q.q) && /nhà riêng của mỗi người không bị ảnh hưởng/.test(q.q)); const d = q.o.filter((o) => MO_HINH[o].tv[0] <= 2 && MO_HINH[o].tv[1] >= 2 && !MO_HINH[o].voHan); assert.equal(d.length, 1); return d[0]; } },
  { id: "kt2", has: "Gia đình anh Lực thuộc diện hộ nghèo", right: (q) => luaChon(q, tuBang(TIN_DUNG, q.q)) },
  { id: "kt2", has: "Thẻ tín dụng của anh Vinh", right: (q) => { const [h] = so(q.q, "hạn mức # triệu đồng"), [t] = so(q.q, "đã quẹt thẻ # triệu đồng"); assert.ok(q.o[0].startsWith(t + " triệu") && q.o[1].startsWith(h - t + " triệu")); return [false, false, true, true]; } },
  { id: "kt2", has: "Một chiếc xe đạp điện có giá", right: (q) => { const [g] = so(q.q, "có giá # triệu đồng"), [p] = so(q.q, "trả trước #%"), [n_, m] = so(q.q, "trả trong # tháng, mỗi tháng # đồng"); return (g * 1e6 * p / 100 + n_ * m - g * 1e6) / 1000; } },
  { id: "kt2", has: "Quang, 19 tuổi, cần 8 triệu đồng", right: (q) => { const [v] = so(q.q, "cần # triệu đồng"), [l] = so(q.q, "chỉ # đồng cho mỗi triệu đồng mỗi ngày"), nam = l / 1e6 * 365 * 100; assert.ok(q.o[1].includes(vn(v * l) + " đồng")); return q.o.find((o) => o.startsWith("Không vay: lãi khoảng " + vn(Math.round(nam)) + "% một năm")); } },
  { id: "kt2", has: "Tháng đầu đi làm, chị Hân", essay: (q) => { const [thu] = so(q.q, "lĩnh # đồng"), k = [...q.q.matchAll(new RegExp("(?:ăn uống|thuê phòng|đi lại|biếu bố mẹ|quần áo và mĩ phẩm) (" + NUM + ") đồng", "g"))].map((m) => val(m[1])), [th, can] = so(q.q, "sau # tháng nữa có # đồng"); assert.equal(k.length, 5);
    const chi = sum(k), khac = sum(k.slice(0, 4)), mt = can / th, con = thu - mt - khac; coX(q, "= " + vn(chi), "= " + vn(chi - thu), vn(can) + " : " + th + " = " + vn(mt), "= " + vn(khac), "= " + vn(con)); coThang(q, "= " + vn(chi), "= " + vn(chi - thu), "= " + vn(mt), "= " + vn(con)); const [sua] = so(q.q, "phải sửa hết # đồng"); coX(q, "bù đủ " + vn(sua)); } },
  // ---- GDKT&PL, câu riêng ----
  { id: "ktr", has: "kế hoạch tài chính cá nhân nào sau đây là kế hoạch ngắn hạn", right: (q) => { const d = q.o.filter((o) => loaiHan(soThang(o)) === "ngắn hạn"); assert.equal(d.length, 1); return d[0]; } },
  { id: "ktr", has: "Cô Nhung gửi ngân hàng 50 triệu đồng", right: (q) => { const [g] = so(q.q, "gửi ngân hàng # triệu đồng"), [l] = so(q.q, "mỗi năm được trả lãi #%"); assert.ok(/cộng vào tiền gốc để tính lãi cho năm sau\. Sau hai năm/.test(q.q)); let t = g; for (let k = 0; k < 2; k++) t += t * l / 100; return Math.round(t * 100) / 100; } },
  { id: "ktr", has: "Mỗi tháng Bảo có 400 000 đồng", right: (q) => { const [m] = so(q.q, "có # đồng tiêu vặt"), [c] = so(q.q, "hai tháng nữa có # đồng"); assert.ok(2 * m < c); coX(q, "2 · " + vn(m) + " = " + vn(2 * m)); return q.o.find((o) => /vượt quá khả năng tài chính/.test(o)); } },
  { id: "ktr", has: "Mỗi tháng anh Toàn có thu nhập", right: (q) => { const [t, p] = so(q.q, "thu nhập # triệu đồng, tiết kiệm #%"), [l] = so(q.q, "phải rút # triệu đồng"), [c] = so(q.q, "có đủ # triệu đồng"), m = t * p / 100; let co = 0, k = 0; while (co < c - 1e-9) { k++; co += m; if (k === 4) { assert.ok(co >= l); co -= l; } } return k; } },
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
  const vk = hinh("Bốn bộ phận của một vi khuẩn"), qm = hinh("ba cách đưa chất"), bm = hinh("bốn mẫu tế bào"), kt = hinh("lát khoai tây"), ch = hinh("chuỗi chuyển hoá"), ez = hinh("hai enzyme A và B"), tp = hinh("tiết enzyme tiêu hoá"), bh = hinh("tốc độ đi vào tế bào của chất A");
  const doiNhan = (s, a, b) => s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  assert.equal(docViKhuan(doiNhan(vk, "(2)", "(3)"), "thử")["(2)"], "plasmid"); assert.equal(docTiet(doiNhan(tp, "(1)", "(2)"), "thử")["(2)"], "lưới nội chất hạt");
  assert.equal(docQuaMang(doiNhan(qm, "(1)", "(3)"), "thử")["(1)"].atp, true); assert.equal(docLuoi(doiNhan(bm, "X", "Y"), "thử")[0][1].join(), "Y");
  assert.throws(() => docKhoai(doi(kt, ">0,4<", ">0,5<"), "thử"), /cách đều/); assert.throws(() => docChuoi(doi(ch, ">ức chế<", ">kích thích<"), "thử")); assert.equal(docEnzyme(doiNhan(ez, "A", "B"), "thử").A > 60, true);
  assert.throws(() => docBaoHoa(doiNhan(bh, "A", "B"), "thử"), /ở cuối mỗi đường/);
  const ct = hinh("những bên tham gia nền kinh tế"), tc = hinh("thu, chi ngân sách nhà nước một năm"), kv = hinh("ba nơi cho vay"), t10 = hinh("thu chi tháng 10");
  assert.throws(() => docChuThe(doi(ct, ' stroke-dasharray="5 4"', ""), "thử"), /nét đứt/); assert.throws(() => docThuChi(doi(tc, ">640<", ">740<"), "thử"), /đúng tỉ lệ/); assert.equal(docLuoi(doi(kv, ">0%<", ">1%<"), "thử")[1][3].join(), "1%");
  assert.equal(docBangThuChi(doi(t10, ">450<", ">350<"), "thử").Chi["Trà sữa, trò chơi"], 350); assert.throws(() => chuHinh(doi(t10, ">Trà sữa, trò chơi<", ">Trà sữa, trò chơi, đồ ăn vặt và nhiều khoản khác nữa<"), "thử"), /tràn|đè/);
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
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s.replace(/ (?:\((?:đồng|triệu đồng|nghìn đồng|nghìn tỉ đồng|µm|lần|tháng)\)|đồng|lần|phân tử)(?=[ ,.;)]|$)/g, ""), ten.get(q)); })));
assert.ok(soPhep >= 45, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["2 · 240 + 3 · 560 = 2 260", "9 · 15% = 1,45", "640 : 800 = 70%"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // công thức viết bằng chữ số dưới dòng (CO₂, H₂O₂), điện tích ở trên (Na⁺)
    assert.ok(!/(?<![\p{L}\d])(?:CO|H|O|C)2|Na\+|K\+|Mg2|Fe2/u.test(s), at + ": công thức cần chữ số dưới dòng, điện tích ở trên: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (DNA, enzyme, amino acid, lysosome…; không dùng cách viết cũ)
SH.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/(?<![\p{L}])(?:ADN|ARN|axit|a-xít|enzim|en-zim|glucôzơ|glucozơ|đường glucoza|prôtêin|prô-tê-in|lizôxôm|lizoxom|ribôxôm|riboxom|gôngi|gen|cacbohiđrat|cacbon|hiđrô|ôxi|oxi|nuclêôtit|pôlipeptit|xenlulôzơ|xenlulozơ|kitin|glicôgen|glicogen|phôtpholipit|photpholipit|colesterol|xináp|hoocmôn|hoóc môn|quang phân li nước|lưới nội chất nhẵn|tế bào nhân chuẩn|sinh vật nhân chuẩn|axêtincôlin|NADP)(?![\p{L}\d⁺])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s)));
/* GDKT&PL: không ghi số điều luật, mức phạt, tên luật; không cấp huyện, quận, tên cơ quan cũ; thuế suất, biểu thuế ghi bằng số thì đề phải nói
   rõ là giả sử (không viện dẫn mức thuế hiện hành); lãi suất là của khoản vay nêu trong đề */
KT.kho.forEach((q) => {
  const at = ten.get(q) + ": ";
  chu(q).forEach((s) => {
    assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|tù (?:từ )?\d|(?<![\p{L}])(?:Bộ luật|Luật|Nghị định|Thông tư) \p{Lu}/u.test(s), at + "không ghi số điều luật, mức phạt, tên luật: " + s);
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch|UBND|HĐND|Ủy ban|chứng minh nhân dân/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
    assert.ok(!/hiện hành|hiện nay thuế|theo Luật/iu.test(s), at + "không viện dẫn quy định thuế hiện hành: " + s);
  });
  if (/thuế suất|số liệu giả định/.test(q.q) && /\d+(?:,\d+)?%/.test(chu(q).join(" "))) assert.ok(/^Giả sử|số liệu giả định/.test(q.q), at + "thuế suất, số liệu tự soạn phải ghi là giả sử");
  [...chu(q).join(" | ").matchAll(/(?<![\p{L}])[Tt]huế (thu nhập \p{L}+ \p{L}+|giá trị gia tăng|tiêu thụ đặc biệt|bảo vệ môi trường|sử dụng đất phi nông nghiệp|nhập khẩu)/gu)].forEach((m) => assert.ok(/nhập khẩu/.test(m[0]) || Object.values(THUE).flat().some((t) => m[0].toLowerCase().startsWith(t)), at + "loại thuế không có trong THUE: " + m[0]));
  [...chu(q).join(" | ").matchAll(/[Cc]ông ty (cổ phần|hợp danh|trách nhiệm hữu hạn(?: một thành viên| hai thành viên trở lên)?)/g)].forEach((m) => assert.ok(MO_HINH["Công ty " + m[1]] , at + "loại hình công ty viết đủ như sách: " + m[0]));
});
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người, gia đình, cơ sở, công ty, xã, tỉnh, làng cụ thể
const TINH_HUONG = [/(?:^|[\s(“])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ô) \p{Lu}/u, /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Ll]àng) \p{Lu}/u, /^(?:Mỗi tháng )?\p{Lu}\p{Ll}+(?:, \d+ tuổi,| để dành| có \d)/u, /^Bạn hãy đọc tình huống/];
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
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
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
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ”, tên chương (Sinh học, Chương 3) hay chủ đề
  // của sách (GDKT&PL, Chủ đề 9), hay tên rút gọn (RUT_GON) mà mọi chữ đều có trong tên các bài
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên các bài"));
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, chuong]) => {
      if (chuong) {
        const v = md.indexOf(chuong); assert.ok(v >= 0, m.ma + ": “" + chuong + "” có trong mục lục");
        assert.ok(chuong.replace(/\*/g, "").toLowerCase().endsWith(t.toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách");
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 9-khtn.js,
   9-gdcd.js, 11-sinhhoc.js, 11-ktpl.js, 12-sinhhoc.js, 12-ktpl.js (cả câu “Lớp 10 · …” của đề thi thử) hay của mọi kho lớp 10 khác, và số cặp
   chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có
   ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "bao nhiêu", "sau đây", "tế bào", "triệu đồng", "nghìn đồng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["9-khtn.js", "9-gdcd.js", "11-sinhhoc.js", "11-ktpl.js", "12-sinhhoc.js", "12-ktpl.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^10-/.test(f)));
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
const DON_VI = "(?:lần|µm|mol/L|triệu|nghìn|đồng|tháng|phân tử|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["các tế bào", "của tế bào", "trong tế bào", "tế bào chất", "màng tế bào", "màng sinh chất", "lớp kép phospholipid", "qua lớp kép", "lưới nội chất", "các amino acid", "hoạt động mạnh",
  "cao hơn có", "nhận được tín", "được tín hiệu", "của nhà nước", "các khoản chi", "của mình", "nhà nước", "hợp tác xã", "để dành", "công ty cổ", "trách nhiệm hữu", "nhiệm hữu hạn", "thuế thu nhập", "thành viên hợp", "có quyền biểu", "quyền biểu quyết", "huy động vốn", "4 triệu đồng", "chưa hợp lí", "đi thẳng qua", "thẳng qua lớp"]);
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
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// Đã xem tay (Phiên N10-ck1-sinhhoc-ktpl): cụm chung ở lời giải, ý đúng/sai hay đáp án của câu khác chỉ dùng cùng chữ, không cho biết đáp án: “liên
// kết hydrogen” (giữa hai mạch DNA; giữa các phân tử nước), “tế bào chất”, “tế bào không”, “tế bào mất”, “cholesterol” (LDL chở cholesterol trong
// máu; chất có trong màng, tạo hormone), “người mua và”, “cả tài sản” (thành viên hợp danh; hộ sản xuất kinh doanh), “người chịu thuế” (thuế giá
// trị gia tăng; thuế thu nhập cá nhân), “công ty trách nhiệm hữu hạn hai thành viên trở lên” (ý về số thành viên, cổ phần; câu về trách nhiệm trả nợ).
const DA_XEM = ["sh1#7 → sh1#5: liên kết hydrogen", "sh2#21 → sh1#16: tế bào không", "shr#9 → sh1#20: tế bào chất", "sh2#10 → sh1#20: tế bào chất", "shr#8 → sh2#4: cholesterol", "sh1#16 → sh2#22: tế bào mất", "kt2#2 → ktr#5: người mua và", "kt2#6 → ktr#5: người mua và", "kt1#14 → kt1#12: cả tài sản", "kt2#16 → kt1#12: cả tài sản", "kt1#9 → kt2#8: là người chịu", "kt1#9 → kt2#8: người chịu thuế", "kt2#15 → kt2#16: công ty trách", "kt2#15 → kt2#16: ty trách nhiệm", "kt2#15 → kt2#16: hữu hạn hai", "kt2#15 → kt2#16: hạn hai thành", "kt2#15 → kt2#16: hai thành viên", "kt2#15 → kt2#16: thành viên trở", "kt2#15 → kt2#16: viên trở lên"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 450 phân tử”, “là 700 nghìn”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("tách riêng ti thể khỏi"), khacK = tim("Dự toán thu, chi ngân sách nhà nước");
  assert.deepEqual(thuLo([tim("Để có 960 ATP"), gia(khac, "Hiệu là = 450 phân tử.")]), ["450 "]);
  assert.deepEqual(thuLo([tim("Ảnh chụp một tế bào qua"), gia(khac, "Tế bào dài là 90 µm.")]), ["90 µm"]);
  assert.deepEqual(thuLo([tim("Ảnh chụp một tế bào qua"), gia(khac, "Có 90 lần.")]), []);
  assert.deepEqual(thuLo([tim("Một chiếc xe đạp điện có giá"), gia(khacK, "Chênh lệch là 700 nghìn đồng.")]), ["700 nghìn"]);
  assert.deepEqual(thuLo([tim("Ở phổi, khí O₂ đi từ phế nang"), gia(khac, "Khí khuếch tán qua lớp mỏng.")]), ["khuếch tán qua", "tán qua lớp"]);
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
  "Sinh học 10", "lớp kép phospholipid", "màng sinh chất", "lưới nội chất hạt", "lưới nội chất trơn", "bộ máy Golgi", "không bào trung tâm", "chuỗi truyền electron", "chu trình Calvin", "chu trình Krebs",
  "hô hấp hiếu khí", "vận chuyển chủ động", "khuếch tán đơn giản", "khuếch tán tăng cường", "kính hiển vi quang học", "kính hiển vi điện tử", "đường 3 carbon (G3P)", "liên kết hydrogen", "liên kết peptide",
  // GDKT&PL: tên bài, thuật ngữ như sách in năm 2026
  "Giáo dục kinh tế và pháp luật 10", "ngân sách nhà nước", "thuế thu nhập doanh nghiệp", "thuế thu nhập cá nhân", "thuế giá trị gia tăng", "thuế tiêu thụ đặc biệt", "thuế bảo vệ môi trường",
  "thuế sử dụng đất phi nông nghiệp", "công ty trách nhiệm hữu hạn một thành viên", "công ty trách nhiệm hữu hạn hai thành viên trở lên", "doanh nghiệp tư nhân", "liên hiệp hợp tác xã", "chịu trách nhiệm bằng toàn bộ tài sản của mình",
  "trong phạm vi số vốn đã cam kết góp", "tổng số cổ phần có quyền biểu quyết", "ngân hàng chính sách xã hội", "kế hoạch tài chính cá nhân", "xác định mục tiêu và thời hạn"]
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
MON.forEach((m) => console.log(`${m.ten} 10 cuối học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 10: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
