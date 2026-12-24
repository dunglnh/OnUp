// Kiểm tra ngân hàng Sinh học 10 và GDKT&PL 10 giữa kì I của Phiên N10-gk1-sinhhoc-ktpl (data/banks/10-sinhhoc.js, data/banks/10-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl10-ck1.js (phần chung,
// đọc hình, dò lộ, so sách, so kho khác) và tests/vatli-hoahoc10-gk1.js (so với kho cuối kì I cùng môn). Số đề, số câu lấy từ danh mục.
// Câu có phép tính, có hình, câu trả lời ngắn, câu đúng/sai 4 ý, câu tự luận và câu cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng
// một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề hoặc từ hình, đáp án tính bằng code (so với ans, o[0] hoặc 4 ý; câu tự
// luận so với thang chấm và bài gợi ý).
// Sinh học (Bài 1–8 trừ bài thực hành 6): số nucleotide loại A của cả đoạn DNA, phần trăm G, số cặp G–C từ số liên kết hydrogen, số amino acid
// từ khối lượng, năng lượng của mỡ và carbohydrate, bề rộng tế bào trong vùng nhìn thấy của kính, số phân tử protein các ribosome tạo ra,
// tỉ lệ thể tích tế bào và nhân, số hạt cần gieo; nguyên tố đa lượng, vi lượng, chức năng của bào quan, thứ tự cấp độ tổ chức, màu khi nhuộm
// Gram, vitamin tan trong dầu mỡ, cặp amino acid bù nhau, mẫu DNA một mạch theo bảng. Hình đọc lại bằng code: hai phân tử nước, bảng, tế bào
// lá, biểu đồ cột, đoạn DNA năm cặp base, ti thể và lục lạp.
// GDKT&PL (Bài 1–6): chia kết quả sản xuất, giá làm cung bằng cầu khi cầu tăng, tiền bán hàng khi giá tăng mà lượng giảm, phần trăm chi vượt
// thu, giá đã có thuế nhập khẩu và thuế giá trị gia tăng; các loại thuế, loại thị trường, hai bộ phận của ngân sách theo bảng. Hình đọc lại:
// bảng cung – cầu, hai cột thu chi, sơ đồ ba chủ thể, biểu đồ đường giá bơ. Có OnUp-Book thì các cụm của bảng phải có trong chữ của sách.
// Rồi: phép tính viết trong lời giải; chữ (số, dấu thanh kiểu sách, thuật ngữ; GDKT&PL: thuế suất tự soạn phải ghi là giả sử, không trùng
// thuế suất thật, không tên luật, số điều, mức phạt, tên cơ quan cũ; câu tình huống từ một nửa kho); lời dặn (X86), môn, lịch thi và phạm vi
// của gk1-l10; ma trận 10 – 8 – 7, chủ đề đúng chữ ba chủ đề đầu của kho cuối kì I, mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong kho;
// dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, hai câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử; câu cùng chủ
// đề không trùng đáp án câu của kho cuối kì I, đề bài không có chuỗi 6 từ trùng kho đó, không gần trùng câu của 9-khtn.js, 9-gdcd.js, hai môn
// lớp 11, 12 và mọi kho lớp 10; dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (DA_XEM) và giữa câu cùng chủ đề của kho này với kho cuối
// kì I (DA_XEM_CHU_DE); không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ);
// DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/sinhhoc-ktpl10-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, tên chương (Sinh học) hay Chủ đề (GDKT&PL) trong mục lục mà chủ đề lấy tên;
   RUT_GON: tên rút gọn cho vừa mã đề “Ôn chủ đề” (tối đa 80 kí tự), mọi chữ có trong tên các bài; KHONG: bài thực hành trong phạm vi, không có
   chủ đề riêng; NHAC: các ý lời dặn phải có. */
const CHU_SH = ["Sinh học và phương pháp nghiên cứu. Các cấp độ tổ chức sống", "Thành phần hoá học của tế bào", "Cấu trúc tế bào"];
const CHU_KT = ["Nền kinh tế và các chủ thể của nền kinh tế", "Thị trường và cơ chế thị trường", "Ngân sách nhà nước và thuế"];
const TEN_BAI_SH = ["Giới thiệu khái quát môn Sinh học", "Phương pháp nghiên cứu và học tập môn Sinh học", "Các cấp độ tổ chức của thế giới sống"];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-10", ki: "sh", PHAM_VI: "Sinh học: Bài 1–8.",
    BAI: [[CHU_SH[0], [1, 2, 3]], [CHU_SH[1], [4, 5], "**Chương 1. Thành phần hoá học của tế bào**"], [CHU_SH[2], [7, 8], "**Chương 2. Cấu trúc tế bào**"]],
    RUT_GON: { [CHU_SH[0]]: TEN_BAI_SH.join(". ") }, KHONG: { 6: /^Thực hành/ },
    NHAC: ["Sinh học 10, Bài 1–8", "trừ bài thực hành", "chỉ kiểm tra đến Bài 5 thì bỏ qua các câu thuộc chủ đề “" + CHU_SH[2] + "”", "kiểm tra cả Bài 10", "ôn thêm đề cuối kì I", "máy tính cầm tay"] },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-10", ki: "kt", PHAM_VI: "GDKT&PL: Bài 1–6.",
    BAI: [[CHU_KT[0], [1, 2], "Chủ đề 1: " + CHU_KT[0]], [CHU_KT[1], [3, 4], "Chủ đề 2: " + CHU_KT[1]], [CHU_KT[2], [5, 6], "Chủ đề 3: " + CHU_KT[2]]],
    RUT_GON: {}, KHONG: {}, NHAC: ["Giáo dục kinh tế và pháp luật 10, Bài 1–6", "là số giả định", "chỉ kiểm tra đến Bài 4 thì bỏ qua các câu thuộc chủ đề “" + CHU_KT[2] + "”", "trường kiểm tra khác thì xem đề cương"] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.CHU_DE = m.BAI.map((b) => b[0]);
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi gk1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l10 ghi “" + m.PHAM_VI + "”");
    const [, tu, den] = /Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở gk1-l10");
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
   Sinh học: DA_LUONG nguyên tố đa lượng ở Hình 4.1 (tr. 24); LK số liên kết hydrogen của cặp A–T, G–C (Bài 5); CAP các cấp độ tổ chức từ thấp
   lên cao, kể cả cấp trung gian (Bài 3); GRAM màu khi nhuộm và độ dày thành tế bào (Bài 7); BAO_QUAN dấu hiệu chức năng của bộ phận tế bào
   (Bài 7, 8); PROTEIN loại protein và việc nó làm (Bài 5); TAN_TRONG_DAU
   vitamin tan trong dầu, mỡ (Bài 5). GDKT&PL: THUE trực thu, gián thu và thuế
   khác (Bài 6); THI_TRUONG loại thị trường theo hàng hoá mua bán (Bài 3); NGAN_SACH hai bộ phận của ngân sách (Bài 5). THUE_SUAT_THAT: thuế
   suất đang áp dụng nêu trong sách hay thường gặp (5%, 8%, 10%, 20%), câu có số giả định không dùng các mức này. Có OnUp-Book thì các cụm
   ở SACH_CO phải có trong chữ của cuốn. */
const DA_LUONG = ["C", "H", "O", "N", "Ca", "P", "K", "S", "Na", "Mg", "Cl"];
const LK = { AT: 2, GC: 3 };
const CAP = ["nguyên tử", "phân tử", "bào quan", "tế bào", "mô", "cơ quan", "hệ cơ quan", "cơ thể", "quần thể", "quần xã", "hệ sinh thái"];
const GRAM = { tím: "dày", đỏ: "mỏng" };
const BAO_QUAN = { "Không bào co bóp": /nước ngấm vào liên tục mà tế bào không bị phồng vỡ/, "Bộ khung xương tế bào": /đổi hình dạng liên tục để bò tới/, Lông: /bám chắc vào thành bàng quang/, "chất nền ngoại bào": /sợi collagen do các tế bào sụn tiết ra, bao quanh chúng/ };
const PROTEIN = { "Kháng thể": /bám được vào virus cúm và làm virus mất khả năng gây bệnh/ };
const TAN_TRONG_DAU = ["A", "D", "E", "K"];
const THUE = { "trực thu": ["thuế thu nhập doanh nghiệp", "thuế thu nhập cá nhân", "thuế sử dụng đất phi nông nghiệp"], "gián thu": ["thuế giá trị gia tăng", "thuế tiêu thụ đặc biệt", "thuế bảo vệ môi trường"], khác: ["thuế nhập khẩu", "thuế tài nguyên"] };
const THUE_CUA = { "thuế sử dụng đất phi nông nghiệp": /mảnh đất \d+ m² ở phố, xây nhà để ở/, "thuế tài nguyên": /khai thác đá vôi ở một ngọn núi/ };
const THI_TRUONG = { "thị trường tư liệu sản xuất": /máy gặt, máy cày, phân bón và hạt giống/, "thị trường chứng khoán": /mua bán cổ phiếu/ };
const NGAN_SACH = { "Ngân sách trung ương": /ngân sách của Trung ương/, "Ngân sách địa phương": /ngân sách tỉnh/ };
const THUE_SUAT_THAT = [5, 8, 10, 15, 17, 20, 75];
const SACH_CO = {
  "sinh-hoc-10": ["4 nguyên tố đa lượng là C", "bằng 2 liên kết hydrogen", "bằng 3 liên kết hydrogen", "dầu và mỡ còn là dung môi hoà tan nhiều loại vitamin", "Dự đoán được diễn đạt dưới dạng", "có thành dày bắt màu tím khi nhuộm Gram", "có thành mỏng bắt màu đỏ khi nhuộm Gram",
    "không bào co bóp", "bơm nước ra khỏi tế bào", "duy trì hình dạng tế bào", "Lông là bộ phận giúp các tế bào vi khuẩn bám dính", "chất nền ngoại bào", "sợi collagen", "Các kháng thể có bản chất là protein", "mô hình khảm lỏng", "tách enzyme, gene, các chất có hoạt tính sinh học",
    "protein bị biến tính", "đạo đức sinh học", "Lipid là một nhóm chất", "khung xương ngoài của nhiều loài như tôm, cua", "màng thylakoid chứa chất diệp lục", "không bào trung tâm", "đặc điểm nhận diện", "mạng vi sợi, sợi trung gian và vi ống", "Các cấp tổ chức sống đều là những hệ thống mở"],
  "giao-duc-kinh-te-va-phap-luat-10": ["thuế thu nhập doanh nghiệp, thuế thu nhập cá nhân, thuế sử dụng đất", "thuế tiêu thụ đặc biệt, thuế giá trị gia tăng, thuế bảo vệ môi trường", "Thuế đánh vào tài nguyên (thuế tài nguyên)", "bao gồm ngân sách trung ương và ngân sách địa phương",
    "thị trường tư liệu sản xuất", "thị trường chứng khoán", "thị trường bất động sản", "chủ thể trung gian", "sản xuất là gốc", "giá bán thực tế của hàng hoá", "Không tự khắc phục được hiện tượng phân hoá", "Kích thích tính năng động, sáng tạo", "Là công cụ để Nhà nước thực hiện quản lí",
    "tham gia giám sát cộng đồng về tài chính", "ngày 01 tháng 01", "lệ phí", "bàn tay vô hình", "xây dựng kết cấu hạ tầng", "Tiềm ẩn rủi ro"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-10", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu: “vồn”, “cỗ phần”)
  const g = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
  const s = " " + g(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ", thieu = SACH_CO[m.sach].filter((c) => !s.includes(" " + g(c) + " "));
  assert.deepEqual(thieu, [], "cụm không có trong chữ của sách " + m.sach);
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
// đường dẫn (nét muted) của các nhãn “(n)”: mỗi nhãn một đoạn thẳng có một đầu sát nhãn, trả đầu kia
const dauDan = (svg, at) => {
  const L = tags(svg, "line").filter((l) => l.stroke === "muted").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]), ra = {};
  texts(svg).filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => { const h = hopChu(t), g = L.map((l) => [l, Math.min(kcChu(h, l[0]), kcChu(h, l[1]))]).sort((a, b) => a[1] - b[1]); assert.ok(g[0][1] < 8 && (!g[1] || g[1][1] > g[0][1] + 4), at + ": nhãn " + t.t + " có đúng một đường dẫn");
    const l = g[0][0]; ra[t.t] = kcChu(h, l[0]) > kcChu(h, l[1]) ? l[0] : l[1]; });
  return ra;
};
const trongElip = (p, e, k = 1) => ((p[0] - e.cx) / e.rx) ** 2 + ((p[1] - e.cy) / e.ry) ** 2 <= k;
/* Hai phân tử nước: hai vòng tròn lớn (O), bốn vòng nhỏ (H), nét liền từ tâm O tới tâm H, mỗi O nối hai H; một nét đứt từ H của phân tử này tới
   O của phân tử kia. Trả nhãn → bộ phận. */
const docNuoc = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], r: +c.r })), to = Math.max(...C.map((c) => c.r)), O = C.filter((c) => c.r === to), H = C.filter((c) => c.r < to), L = tags(svg, "line"), nhan = {};
  assert.ok(O.length === 2 && H.length === 4, at + ": hai oxygen, bốn hydrogen");
  const lien = L.filter((l) => l.stroke === "ink" && !l["stroke-dasharray"]).map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]), dut = L.filter((l) => l["stroke-dasharray"]).map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  assert.ok(lien.length === 4 && O.every((o) => lien.filter((l) => kc(l[0], o.p) < 1 && H.some((h) => kc(l[1], h.p) < 1)).length === 2), at + ": mỗi oxygen nối với hai hydrogen bằng nét liền");
  assert.equal(dut.length, 1); const [a, b] = dut[0], h = H.find((x) => kc(x.p, a) < x.r + 6), o = O.find((x) => kc(x.p, b) < x.r + 6); assert.ok(h && o && !lien.some((l) => kc(l[0], o.p) < 1 && kc(l[1], h.p) < 1), at + ": nét đứt từ hydrogen của phân tử này tới oxygen của phân tử kia");
  Object.entries(dauDan(svg, at)).forEach(([t, p]) => { const kq = [["O", Math.min(...O.map((x) => Math.abs(kc(x.p, p) - x.r)))], ["H", Math.min(...H.map((x) => Math.abs(kc(x.p, p) - x.r)))], ["nét đứt", Math.max(Math.abs(p[1] - a[1]) - 2, a[0] - p[0], p[0] - b[0], 0)]].sort((x, y) => x[1] - y[1]);
    assert.ok(kq[0][1] < 6 && kq[1][1] > kq[0][1] + 3, at + ": đường dẫn của " + t + " tới đúng một chi tiết"); nhan[t] = kq[0][0]; });
  return xong(svg, at, nhan);
};
/* Tế bào lá: khung ngoài nét 6 là thành, khung nét mảnh bên trong là màng, hình bầu dục acc là không bào trung tâm, vòng tròn sun-soft có chấm
   đen là nhân, các hình bầu dục ok là lục lạp. Trả nhãn → bộ phận. */
const docTeBaoLa = (svg, at) => {
  const Rr = tags(svg, "rect"), thanh = Rr.find((r) => +r["stroke-width"] === 6), mang = Rr.find((r) => r.stroke === "muted"), E = tags(svg, "ellipse"), kb = E.find((e) => e.stroke === "acc"), ll = E.filter((e) => e.stroke === "ok"), nh = tags(svg, "circle").find((c) => c.fill === "sun-soft"), nhan = {};
  assert.ok(thanh && mang && kb && nh && ll.length >= 4 && kcHop([+mang.x, +mang.y], thanh) > 3 && ll.every((e) => !trongElip([+e.cx, +e.cy], kb)), at + ": đủ thành, màng, không bào, nhân, lục lạp");
  Object.entries(dauDan(svg, at)).forEach(([t, p]) => { const co = ["lục lạp", "không bào trung tâm", "nhân", "thành tế bào"].filter((_, i) => [ll.some((e) => trongElip(p, e, 1.3)), trongElip(p, kb, 0.8), kc(p, [+nh.cx, +nh.cy]) < nh.r, Math.abs(p[0] - (+thanh.x + +thanh.width)) < 4 && p[1] > +thanh.y && p[1] < +thanh.y + +thanh.height][i]);
    assert.equal(co.length, 1, at + ": đường dẫn của " + t + " tới đúng một bộ phận: " + co); nhan[t] = co[0]; });
  return xong(svg, at, nhan);
};
// biểu đồ cột đứng: chiều cao cột đúng tỉ lệ số ghi trên cột, tên dưới trục; trả [[tên, số]]
const docCot = (svg, at) => {
  const T = texts(svg), C = tags(svg, "rect").sort((a, b) => a.x - b.x), D = C.map((r) => { const x = +r.x + +r.width / 2, cot = T.filter((t) => t.anchor === "middle" && Math.abs(t.at[0] - x) < 2).sort((a, b) => a.at[1] - b.at[1]); assert.ok(cot.length === 2 && cot[0].at[1] < +r.y && cot[1].at[1] > +r.y + +r.height, at + ": số trên cột, tên dưới cột"); return [cot[1].t, val(cot[0].t), +r.height]; });
  D.forEach((d) => assert.ok(Math.abs(d[2] / d[1] - D[0][2] / D[0][1]) < 0.02 * D[0][2] / D[0][1], at + ": chiều cao cột đúng tỉ lệ số ghi"));
  return xong(svg, at, D.map((d) => d.slice(0, 2)));
};
// đoạn DNA: mỗi hàng một ô base ở mạch trái, một ô ở mạch phải, các vạch acc ở giữa; trả [[trái, phải, số vạch]]
const docDNA = (svg, at) => {
  const T = texts(svg), o = tags(svg, "rect").filter((r) => +r.height < 40).map((r) => ({ r, y: +r.y + +r.height / 2, t: T.find((t) => t.at[0] > +r.x && t.at[0] < +r.x + +r.width && t.at[1] > +r.y && t.at[1] < +r.y + +r.height).t })), V = tags(svg, "line").filter((l) => l.stroke === "acc");
  const trai = o.filter((x) => +x.r.x < 160).sort((a, b) => a.y - b.y), hang = trai.map((a) => { const b = o.find((x) => x !== a && Math.abs(x.y - a.y) < 1), v = V.filter((l) => Math.abs(+l.y1 - a.y) < 10); assert.ok(b && v.every((l) => +l.x1 > +a.r.x + +a.r.width && +l.x2 < +b.r.x), at + ": vạch nối nằm giữa hai ô"); assert.equal(Boolean(b.r["stroke-dasharray"]), /^\(\d\)$/.test(b.t), at + ": chỉ ô bị che có viền nét đứt"); return [a.t, b.t, v.length]; });
  assert.equal(sum(hang.map((h) => h[2])), V.length); return xong(svg, at, hang);
};
/* Ti thể: màng ngoài bầu dục, màng trong là đường gấp nếp (nhiều đoạn cong Q); lục lạp: hai màng bầu dục lồng nhau, bên trong có các chồng túi dẹp
   (rect tô ok xếp thẳng cột). Trả { A, B } theo chữ dưới hình. */
const docHaiBaoQuan = (svg, at) => {
  const E = tags(svg, "ellipse"), P = tags(svg, "path"), ra = {}; assert.equal(P.length, 1); const goc = mauDuong(P[0].d), x = goc.map((p) => p[0]), tam = (Math.min(...x) + Math.max(...x)) / 2;
  texts(svg).forEach((t) => {
    const e = E.filter((k) => Math.abs(+k.cx - t.at[0]) < 3), gap = Math.abs(tam - t.at[0]) < 6 && (P[0].d.match(/Q/g) || []).length >= 5 && goc.every((p) => trongElip(p, e[0])), tui = {};
    tags(svg, "rect").filter((r) => r.fill === "ok" && Math.abs(+r.x + +r.width / 2 - t.at[0]) < 60).forEach((r) => (tui[r.x] = (tui[r.x] || 0) + 1)); const chong = Object.values(tui).filter((k) => k >= 4).length;
    ra[t.t] = gap && e.length === 1 && !chong ? "ti thể" : e.length === 2 && chong >= 3 && !gap ? "lục lạp" : "?";
  });
  return xong(svg, at, ra);
};
// hai cột chồng Thu, Chi: mỗi khoản chi có đường dẫn tới nhãn “Tên: số”; chiều cao các phần cùng một tỉ lệ; trả { thu, chi }
const docHaiCot = (svg, at) => {
  const T = texts(svg), Rr = tags(svg, "rect"), cua = (n_) => { const x = T.find((t) => t.t === n_ && t.b).at[0]; return Rr.filter((r) => Math.abs(+r.x + +r.width / 2 - x) < 2); }, [thu] = cua("Thu"), chi = cua("Chi"), ra = { chi: {} }, L = tags(svg, "line").filter((l) => l.stroke === "muted");
  assert.ok(chi.length + 1 === Rr.length && T.some((t) => /số liệu giả định/.test(t.t)));
  ra.thu = val(T.find((t) => t.at[0] > +thu.x && t.at[0] < +thu.x + +thu.width && t.at[1] > +thu.y && t.at[1] < +thu.y + +thu.height).t); const tl = thu.height / ra.thu;
  chi.forEach((r) => { const y = +r.y + +r.height / 2, l = L.find((k) => Math.abs(+k.y1 - y) < 2), n_ = T.find((t) => l && Math.abs(t.at[1] - 5 - l.y2) < 2 && t.at[0] > +l.x2 && t.at[0] < +l.x2 + 10), m = /^(.+): ([\d ]+)$/.exec(n_.t); ra.chi[m[1]] = val(m[2]); assert.ok(Math.abs(r.height / val(m[2]) - tl) < 0.02 * tl, at + ": chiều cao phần “" + m[1] + "” đúng tỉ lệ"); });
  return xong(svg, at, ra);
};
// sơ đồ có ô chữ và mũi tên có tên: trả ["ô → ô: tên mũi tên"]; mỗi mũi tên có đúng một tên ở gần nó nhất
const docSoDo = (svg, at) => {
  const T = texts(svg), o = tags(svg, "rect").map((r) => ({ r, t: T.filter((t) => t.at[0] > +r.x && t.at[0] < +r.x + +r.width && t.at[1] > +r.y && t.at[1] < +r.y + +r.height).sort((a, b) => a.at[1] - b.at[1]) })), trong_ = o.flatMap((x) => x.t), M_ = muiTen(svg).map(([a, b]) => { const g = (p) => o.slice().sort((x, y) => kcHop(p, x.r) - kcHop(p, y.r))[0]; assert.ok(kcHop(a, g(a).r) < 4 && kcHop(b, g(b).r) < 4 && g(a) !== g(b), at + ": mũi tên nối hai ô"); return { a, b, tu: g(a), den: g(b), ten: [] }; });
  T.filter((t) => !trong_.includes(t)).forEach((t) => { const h = hopChu(t), k = (m) => Math.min(...[...Array(41)].map((_, i) => kcChu(h, [0, 1].map((z) => m.a[z] + (m.b[z] - m.a[z]) * i / 40)))); const s = M_.slice().sort((x, y) => k(x) - k(y)); assert.ok(k(s[0]) < 22 && k(s[1]) > k(s[0]) + 3, at + ": tên “" + t.t + "” ở sát đúng một mũi tên"); s[0].ten.push(t.t); });
  const ten_ = (x) => x.t.map((t) => t.t).join(" "); M_.forEach((m) => assert.equal(m.ten.length, 1, at + ": mỗi mũi tên một tên")); return xong(svg, at, M_.map((m) => ten_(m.tu) + " → " + ten_(m.den) + ": " + m.ten[0]).sort());
};
// biểu đồ đường: trục số bên trái, tên dưới trục, các chấm nối liền nhau; trả [[tên, số]]
const docDuong = (svg, at) => {
  const T = texts(svg), fy = truc(T.filter((t) => t.anchor === "end").map((t) => Object.assign({}, t, { at: [t.at[0], t.at[1] - 5] })), 1, at), C = tags(svg, "circle").map((c) => [+c.cx, +c.cy]).sort((a, b) => a[0] - b[0]), L = tags(svg, "line").filter((l) => l.stroke === "acc").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  C.slice(1).forEach((c, i) => assert.ok(L.some((l) => kc(l[0], C[i]) < 1 && kc(l[1], c) < 1), at + ": hai chấm liền nhau được nối")); assert.equal(L.length, C.length - 1);
  return xong(svg, at, C.map((c) => [T.find((t) => t.anchor === "middle" && /^\d+$/.test(t.t) && Math.abs(t.at[0] - c[0]) < 2).t, Math.round(fy(c[1]) * 10) / 10]));
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   has: đoạn chữ chỉ có ở câu đó; id: đề có câu (sh1 là Đề 1 Sinh học, kt2 là Đề 2 GDKT&PL). right(q) trả giá trị tính được (số, lựa chọn đúng,
   hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai; essay(q) kiểm tra câu
   tự luận. */
const tuBang = (bang, s) => { const k = Object.keys(bang).filter((x) => bang[x].test(s)); assert.equal(k.length, 1, "đề ứng với đúng một mục của bảng: " + k); return k[0]; };
const luaChon = (q, chu_) => { const k = q.o.filter((o) => thuong(o) === thuong(chu_)); assert.equal(k.length, 1, "có đúng một lựa chọn “" + chu_ + "”"); return k[0]; };
const y4 = (q, ...Y) => { Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
const motLuaChon = (q, f) => { const k = q.o.filter(f); assert.equal(k.length, 1, "đúng một lựa chọn thoả: " + k); return k[0]; };
const BU = { A: "T", T: "A", C: "G", G: "C" }, SO_CHU = { hai: 2, ba: 3, bốn: 4, năm: 5 };
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "xếp đúng từ cấp độ thấp lên cấp độ cao", right: (q) => motLuaChon(q, (o) => { const k = o.split(" → ").map((x) => CAP.indexOf(thuong(x))); assert.ok(k.every((x) => x >= 0), "cấp độ có trong CAP: " + o); return k.every((x, i) => !i || x > k[i - 1]); }) },
  { id: "sh1", has: "Ao sen ở trường của Vy", right: (q) => y4(q, [/chỉ chịu tác động của nước và ánh sáng chứ không làm môi trường ao thay đổi/, false], [/ao vẫn là một hệ mở/, true], [/năng lượng.*bắt nguồn từ Mặt Trời/, true], [/cá ăn ốc chết hết thì số ốc trong ao vẫn như cũ/, false]) },
  { id: "sh1", has: "Quân soi vảy hành qua kính hiển vi", right: (q) => { const [d] = so(q.q, "đường kính # mm"), [n_] = so(q.q, "vừa đủ # tế bào"); coX(q, vn(d) + " mm = " + vn(d * 1000) + " µm", vn(d * 1000) + " : " + n_); return d * 1000 / n_; } },
  { id: "sh1", has: "Cô Hạnh cắm hoa cúc", essay: (q) => { coThang(q, "Nếu thêm đường vào nước cắm thì hoa cúc tươi lâu hơn", "Lô đối chứng cắm trong nước không có đường", "ba điều kiện giống nhau", "bác bỏ khi"); coX(q, "Giả thuyết: ", "Dự đoán: nếu", "Lô đối chứng: bình chỉ có nước", "cùng lượng nước", "ủng hộ giả thuyết"); } },
  { id: "sh1", has: "chỉ cần một lượng rất nhỏ, nhưng thiếu thì sinh bệnh", right: (q) => motLuaChon(q, (o) => !DA_LUONG.includes(/\((\w+)\)$/.exec(o)[1])) },
  { id: "sh1", has: "Vài tuần sau khi tiêm vaccine cúm", right: (q) => tuBang(PROTEIN, q.q) },
  { id: "sh1", has: "Hình bên vẽ hai phân tử nước", right: (q) => { const h = docNuoc(q.svg, "hai phân tử nước"); assert.deepEqual(h, { "(1)": "O", "(2)": "H", "(3)": "nét đứt" }); return y4(q, [/Quả cầu lớn \(1\) là nguyên tử oxygen/, h["(1)"] === "O"], [/ion Na⁺ ở gần, các quả cầu nhỏ \(2\) quay về phía ion này/, h["(2)"] !== "H"], [/Nét đứt \(3\) bền hơn nét liền/, false], [/hai đầu tích điện trái dấu, nước hoà tan được muối ăn/, true]); } },
  { id: "sh1", has: "Trên một mạch của một đoạn DNA mạch kép có", right: (q) => { const [a, t, g, c] = so(q.q, "có # A, # T, # G và # C"); assert.ok(g + c !== a + t, "số G + C khác số A + T, chia đều bốn loại thì ra số khác"); coX(q, "mạch kia có " + t + " A", a + " + " + t + " = " + (a + t)); return a + t; } },
  { id: "sh1", has: "một con chim tích được", right: (q) => { const [m] = so(q.q, "tích được # g mỡ"); assert.equal(so(q.q, "nặng hơn # g mỡ")[0], m); const [k, c] = so(q.q, "1 g mỡ cho # kcal, 1 g carbohydrate cho # kcal"); coX(q, "Năng lượng của " + m + " g mỡ: " + m + " · " + k + " = " + m * k, m * k + " : " + c + " = " + m * k / c); return m * k / c - m; } },
  { id: "sh1", has: "bốn loại hạt có đủ (+) hay thiếu (−)", right: (q) => { const B = docLuoi(q.svg, "bốn amino acid").map((r) => r.map((c) => c.join(" "))), cot = (h) => B[0].indexOf(h); assert.equal(B.length, 5);
    const du = (o) => { const [a, b] = o.replace("hạt", "Hạt").split(" và ").map((x) => cot(hoa(x))); assert.ok(a > 0 && b > 0, "cột của " + o); return B.slice(1).every((r) => r[a] === "+" || r[b] === "+"); }; return motLuaChon(q, du); } },
  { id: "sh1", has: "Đun nóng một đoạn DNA dài", right: (q) => { const [c, h] = [so(q.q, "dài # cặp nucleotide")[0], so(q.q, "phá vỡ hết # liên kết hydrogen")[0]]; assert.equal(so(q.q, "Trong # cặp đó")[0], c); coX(q, "Nếu cả " + vn(c) + " cặp đều là A–T", vn(c) + " · 2 = " + vn(2 * c)); return (h - LK.AT * c) / (LK.GC - LK.AT); } },
  { id: "sh1", has: "Nhuộm Gram một mẫu bệnh phẩm", right: (q) => motLuaChon(q, (o) => new RegExp("Có thành tế bào.* " + GRAM[/bắt màu (tím|đỏ)/.exec(q.q)[1]] + "$").test(o)) },
  { id: "sh1", has: "Sụn ở đầu gối dai và đàn hồi", right: (q) => luaChon(q, tuBang(BAO_QUAN, q.q)) },
  { id: "sh1", has: "Sơ đồ bên là một tế bào ở lá cây", right: (q) => { const h = docTeBaoLa(q.svg, "tế bào lá"); assert.deepEqual(h, { "(1)": "lục lạp", "(2)": "không bào trung tâm", "(3)": "nhân", "(4)": "thành tế bào" }); coX(q, "(1) là lục lạp", "(2) là không bào trung tâm", "(3) là nhân", "(4) là thành tế bào");
    return y4(q, [/^\(1\) làm nhiệm vụ quang hợp/, h["(1)"] === "lục lạp"], [/^\(2\) chứa nhiều nước/, h["(2)"] === "không bào trung tâm"], [/^\(3\) là nơi tạo ra nhiều ATP nhất/, h["(3)"] === "ti thể"], [/^\(4\) chọn lọc các chất/, h["(4)"] === "màng sinh chất"]); } },
  { id: "sh1", has: "20 000 ribosome cùng làm việc", right: (q) => { const [r] = so(q.q, "có # ribosome"), [v] = so(q.q, "nối được # amino acid"), [p] = so(q.q, "Trong # phút"), [d] = so(q.q, "protein gồm # amino acid"); coX(q, d + " : " + v + " = " + d / v, "Trong " + p + " phút, tức " + p * 60 + " giây"); return r * Math.floor(p * 60 / (d / v)); } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "Trùng roi xanh là sinh vật đơn bào", right: (q) => y4(q, [/mỗi tế bào của voi to hơn nhiều/, false], [/vừa thuộc cấp độ tế bào, vừa thuộc cấp độ cơ thể/, true], [/Trái tim con voi là một cấp độ tổ chức có đầy đủ/, false], [/cùng loài sống trong một khu rừng, vào cùng một thời gian, là một quần thể/, true]) },
  { id: "sh2", has: "Nhóm của Yến gieo hạt cải", right: (q) => { const D = docCot(q.svg, "nảy mầm"), [m] = so(q.q, "mỗi mức # hạt"), [c] = so(q.q, "cần # cây"), [t, v] = D.reduce((a, b) => (b[1] > a[1] ? b : a)); assert.ok(D.length === 5 && D.every((d) => d[1] <= m)); coX(q, "ở " + t + " °C", v + " : " + m + " = " + vn(100 * v / m) + "%"); return c * m / v; } },
  { id: "sh2", has: "Hình bên vẽ một đoạn DNA ngắn", right: (q) => { const D = docDNA(q.svg, "đoạn DNA"), che = {}; D.forEach(([a, b, k]) => { assert.equal(k, "AT".includes(a) ? LK.AT : LK.GC, "số vạch của cặp có " + a); if (/^\(/.test(b)) che[b] = [BU[a], k]; else assert.equal(b, BU[a], "cặp base bổ sung"); }); const m = /^Ô \(1\) là base (\w), ô \(2\) là base (\w)\.$/.exec(q.o[0]), dem = (b) => D.flatMap(([x]) => [x, BU[x]]).filter((x) => x === b).length; coX(q, "có " + dem("A") + " base A mà có " + dem("G") + " base G");
    return y4(q, [/^Ô \(1\) là base/, m[1] === che["(1)"][0] && m[2] === che["(2)"][0]], [/cặp có ô \(1\) dễ tách ra hơn cặp có ô \(2\)/, che["(1)"][1] < che["(2)"][1]], [/^Cả đoạn có số base loại A bằng số base loại G/, dem("A") === dem("G")], [/các base của mạch trái thì suy ra được mạch phải/, true]); } },
  { id: "sh2", has: "Phân tích DNA mạch kép của một loài cá", right: (q) => { const [a] = so(q.q, "A chiếm #% số base"); coX(q, "cùng chiếm " + a + "%", "100% − 2 · " + a + "% = " + (100 - 2 * a) + "%"); return (100 - 2 * a) / 2; } },
  { id: "sh2", has: "hấp thụ chất béo rất kém", right: (q) => motLuaChon(q, (o) => o.split(", ").every((v) => TAN_TRONG_DAU.includes(v))) },
  { id: "sh2", has: "tỉ lệ các base (%) trong nucleic acid của bốn mẫu", right: (q) => { const B = docLuoi(q.svg, "tỉ lệ base").map((r) => r.map((c) => c.join(" "))), v = (b, j) => val(B.find((r) => r[0] === b)[j]); const loai = B[0].slice(1).map((m, i) => { const j = i + 1; assert.equal(sum(["A", "T", "U", "G", "C"].map((b) => v(b, j))), 100, m + ": tổng 100%"); return [m, v("U", j) > 0 ? "RNA" : v("A", j) === v("T", j) && v("G", j) === v("C", j) ? "DNA hai mạch" : "DNA một mạch"]; });
    const k = loai.filter((x) => x[1] === "DNA một mạch"); assert.equal(k.length, 1); return k[0][0]; } },
  { id: "sh2", has: "cả phân tử nặng", right: (q) => { const [M] = so(q.q, "cả phân tử nặng # amu"), [a] = so(q.q, "nặng trung bình # amu"), c = SO_CHU[/gồm (\p{L}+) chuỗi/u.exec(q.q)[1]]; coX(q, vn(M) + " : " + a + " = " + vn(M / a)); return M / a / c; } },
  { id: "sh2", has: "Hân cất rau xà lách vào ngăn đá", essay: (q) => { coThang(q, "nằm xa nhau hơn, nên nước đóng băng thì nở ra", "làm rách màng, vỡ tế bào", "chảy ra", "Cất ở ngăn mát"); coX(q, "thể tích tăng lên", "vỡ tế bào", "ngăn mát"); } },
  { id: "sh2", has: "Vi khuẩn gây viêm bàng quang", right: (q) => luaChon(q, tuBang(BAO_QUAN, q.q)) },
  { id: "sh2", has: "Bạch cầu đổi hình dạng liên tục", right: (q) => luaChon(q, tuBang(BAO_QUAN, q.q)) },
  { id: "sh2", has: "Trùng amip sống trong ao", right: (q) => luaChon(q, tuBang(BAO_QUAN, q.q)) },
  { id: "sh2", has: "hai bào quan A và B cắt dọc", right: (q) => { const h = docHaiBaoQuan(q.svg, "hai bào quan"); assert.deepEqual(h, { A: "ti thể", B: "lục lạp" }); coX(q, "A là " + h.A, "B là " + h.B); return y4(q, [/^A là nơi tạo ra nhiều ATP/, h.A === "ti thể"], [/^Tế bào rễ cây lúa cũng chứa nhiều bào quan B/, h.B !== "lục lạp"], [/^Cả A và B đều được bao bọc bởi hai lớp màng/, true], [/^Chất diệp lục nằm trên các túi dẹp xếp chồng bên trong B/, h.B === "lục lạp"]); } },
  { id: "sh2", has: "là hai hình cầu có đường kính", right: (q) => { const [a, b] = so(q.q, "lần lượt là # µm và # µm"), k = a / b; coX(q, vn(a) + " : " + vn(b) + " = " + vn(k), "gấp " + vn(k) + " lần thì thể tích"); return k ** 3; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "Công ty N thu mua vỏ chai nhựa", right: (q) => y4(q, [/công ty N là chủ thể sản xuất/, true], [/mua gạch về lát sân, nhà trường là chủ thể trung gian/, false], [/được xả nước rửa chai ra mương/, false], [/^Để riêng vỏ chai cho công ty N là thể hiện trách nhiệm của người tiêu dùng/, true]) },
  { id: "kt1", has: "một đôi dép ghi giá", right: (q) => { const [ghi, tra, chot, nhap] = [so(q.q, "ghi giá # đồng")[0], so(q.q, "trả # đồng")[0], so(q.q, "hai bên thống nhất # đồng")[0], so(q.q, "nhập đôi dép này hết # đồng")[0]]; coX(q, vn(ghi) + " đồng mới là giá người bán đưa ra", vn(tra) + " đồng là giá cô Xuân muốn trả", vn(nhap) + " đồng là chi phí nhập hàng"); return luaChon(q, vn(chot) + " đồng"); } },
  { id: "kt1", has: "Hội chợ nông nghiệp ở xã P", right: (q) => luaChon(q, tuBang(THI_TRUONG, q.q)) },
  { id: "kt1", has: "Ở chợ xã T, hoa hồng ngày thường", right: (q) => { const [a, b, c] = [so(q.q, "ngày thường bán # đồng")[0], so(q.q, "ngày 19/11 lên # đồng")[0], so(q.q, "chiều 20/11 chỉ còn # đồng")[0]]; assert.ok(b > a && c < a && so(q.o[2], "khó lên tới # đồng")[0] === b); return y4(q, [/giá tăng vì nhiều người cùng cần mua hoa/, true], [/giá giảm chủ yếu vì chi phí trồng hoa đã giảm/, false], [/thêm nhiều xe hoa về chợ thì giá khó lên tới/, true], [/^Giá ngày 19\/11 cao là do người bán tự đặt, không liên quan tới số người mua/, false]); } },
  { id: "kt1", has: "Vào tuần có lễ hội, ở mỗi mức giá người mua đều cần thêm", right: (q) => { const B = docLuoi(q.svg, "cung cầu").slice(1).map((r) => r.map((c) => val(c.join(" ")))), [t] = so(q.q, "cần thêm # quả"), bang_ = (d) => B.filter((r) => r[1] === r[2] + d); assert.ok(B.every((r, i) => !i || (r[1] > B[i - 1][1] && r[2] < B[i - 1][2])), "giá tăng thì cung tăng, cầu giảm"); assert.ok(bang_(0).length === 1 && bang_(t).length === 1);
    coX(q, "ở giá " + bang_(0)[0][0] + " nghìn đồng (cùng " + bang_(0)[0][1] + " quả)", B.map((r) => r[2] + t).join(", "), "khi giá là " + bang_(t)[0][0] + " nghìn đồng, cùng " + bang_(t)[0][1] + " quả"); return bang_(t)[0][0]; } },
  { id: "kt1", has: "Xưởng bánh đa của nhà bạn Sơn", essay: (q) => { coThang(q, "có cạnh tranh", "cạnh tranh không lành mạnh, trái pháp luật", "mất uy tín", "hai việc hợp lí"); coX(q, "cạnh tranh không lành mạnh", "mất uy tín", "hỏi ý kiến khách"); } },
  { id: "kt1", has: "Ngân sách tỉnh thuộc bộ phận nào", right: (q) => luaChon(q, tuBang(NGAN_SACH, q.q)) },
  { id: "kt1", has: "Giá một vé xem phim đã gồm sẵn", right: (q) => { const t = /gồm sẵn (thuế [\p{L} ]+)\./u.exec(q.q)[1], nhom = Object.keys(THUE).filter((k) => THUE[k].includes(t)); assert.equal(nhom.length, 1); return luaChon(q, "Thuế " + nhom[0]); } },
  { id: "kt1", has: "mảnh đất 90 m² ở phố", right: (q) => luaChon(q, tuBang(THUE_CUA, q.q)) },
  { id: "kt1", has: "Xã N được ngân sách cấp 3 tỉ đồng", right: (q) => y4(q, [/Mua xe bằng khoản tiền đó thì được/, false], [/dùng đúng việc làm cầu, tiết kiệm và hiệu quả/, true], [/thừa tiền thì phải trả lại ngân sách/, true], [/phải có chứng từ để quyết toán/, true]) },
  { id: "kt1", has: "Phần chi vượt thu bằng bao nhiêu phần trăm", right: (q) => { const { thu, chi } = docHaiCot(q.svg, "thu chi"), c = Object.values(chi), t = sum(c); assert.ok(c.length === 4 && t > thu); coX(q, c.map((x) => vn(x)).join(" + ") + " = " + vn(t), vn(t) + " − " + vn(thu) + " = " + vn(t - thu)); return (t - thu) / thu * 100; } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "Sơ đồ bên vẽ một số quan hệ giữa Nhà nước", right: (q) => { const S = docSoDo(q.svg, "sơ đồ ba chủ thể"); assert.deepEqual(S.filter((x) => / \(\?\)$/.test(x)).map((x) => x.split(" → ")[0]), ["Nhà nước", "Nhà nước"]); assert.deepEqual(S, ["Người sản xuất → Người tiêu dùng: Hàng hoá", "Người sản xuất → Nhà nước: Thuế", "Người tiêu dùng → Người sản xuất: Tiền mua hàng", "Người tiêu dùng → Nhà nước: Thuế", "Nhà nước → Người sản xuất: (?)", "Nhà nước → Người tiêu dùng: (?)"].sort());
    return motLuaChon(q, (o) => /An ninh, trường học/.test(o)); } },
  { id: "kt2", has: "Bếp ăn của trường K đặt rau", right: (q) => y4(q, [/^Chỉ Nhà nước mới phải lo/, false], [/^Hợp tác xã Y phải bảo đảm rau đạt chất lượng/, true], [/^Phụ huynh có quyền hỏi nhà trường xem rau lấy từ đâu/, true], [/Công ty Z không phải chịu trách nhiệm/, false]) },
  { id: "kt2", has: "tổ dệt chiếu của cô Nhung", right: (q) => { const [b] = so(q.q, "bán được # triệu đồng"), [p] = so(q.q, "Nguyên liệu hết #%"), [c] = so(q.q, "tiền công và thuế hết # triệu đồng"), [n_] = so(q.q, "chia đều cho # gia đình"); coX(q, b + " · " + p + "% = " + vn(b * p / 100)); return (b - b * p / 100 - c) / n_; } },
  { id: "kt2", has: "Anh Kiên mở tài khoản để mua bán cổ phiếu", right: (q) => luaChon(q, tuBang(THI_TRUONG, q.q)) },
  { id: "kt2", has: "Biểu đồ bên ghi giá bơ bán tại vườn", right: (q) => { const D = docDuong(q.svg, "giá bơ"), cao = D.reduce((a, b) => (b[1] > a[1] ? b : a))[0], thap = D.reduce((a, b) => (b[1] < a[1] ? b : a))[0], gia = Object.fromEntries(D); coX(q, "tăng từ " + gia[7] + " nghìn đồng lên " + gia[9] + " nghìn đồng", "gấp " + vn(gia[9] / gia[7]) + " lần"); assert.ok(D.length === 6 && cao === "9" && thap === "7" && /tháng 7 là lúc bơ chín rộ/.test(q.q));
    return y4(q, [/^Từ tháng 7 đến tháng 9, giá bơ tăng lên gấp hơn hai lần/, gia[9] > 2 * gia[7]], [/^Tháng 9 giá cao nhất nên chắc chắn là tháng nhà vườn thu được nhiều tiền nhất/, false], [/^Tháng 7 bơ nhiều hơn hẳn các tháng khác nên giá xuống thấp nhất/, true], [/^Thấy giá tháng 9 cao, nhà vườn có thể trồng thêm giống bơ chín muộn/, true]); } },
  { id: "kt2", has: "anh Quyết bán", right: (q) => { const [m, g] = so(q.q, "bán # kg dưa lưới, giá # nghìn đồng"), [t] = so(q.q, "giá tăng #%"), [k] = so(q.q, "bán được giảm #%"), g2 = g * (100 + t) / 100, m2 = m * (100 - k) / 100; coX(q, m + " · " + g + " = " + vn(m * g) + " (nghìn đồng), tức " + vn(m * g / 1000) + " triệu đồng", vn(m2) + " · " + vn(g2) + " = " + vn(m2 * g2) + " (nghìn đồng), tức " + vn(m2 * g2 / 1000) + " triệu đồng"); return (m * g - m2 * g2) / 1000; } },
  { id: "kt2", has: "được tính vào năm ngân sách", right: (q) => { const y = /năm ngân sách (\d{4})/.exec(q.q)[1]; return luaChon(q, `Từ 01/01/${y} đến 31/12/${y}`); } },
  { id: "kt2", has: "được phép khai thác đá vôi", right: (q) => luaChon(q, tuBang(THUE_CUA, q.q)) },
  { id: "kt2", has: "Trường của bạn Linh vừa có phòng thí nghiệm", right: (q) => y4(q, [/có phần thuế mà người dân đã nộp/, true], [/góp phần dùng ngân sách tiết kiệm/, true], [/Linh được mang dụng cụ về nhà dùng riêng/, false], [/không được hưởng lợi từ ngân sách/, false]) },
  { id: "kt2", has: "Giả sử thuế nhập khẩu là", right: (q) => { const [a] = so(q.q, "thuế nhập khẩu là #%"), [b] = so(q.q, "thuế giá trị gia tăng là #%"), [g] = so(q.q, "có giá chưa tính thuế là # triệu đồng"), g1 = g * (100 + a) / 100; assert.ok(![a, b].some((x) => THUE_SUAT_THAT.includes(x)), "thuế suất giả định không trùng thuế suất thật"); coX(q, vn(g1) + " · " + b + "% = " + vn(g1 * b / 100)); return g1 * (100 + b) / 100; } },
  { id: "kt2", has: "Anh Vinh đưa ô tô đến sửa ở một ga-ra lớn", essay: (q) => { coThang(q, "giấu doanh thu để trốn thuế", "ngân sách mất khoản thu", "khó đòi bảo hành", "Vẫn yêu cầu hoá đơn"); coX(q, "khỏi nộp thuế", "trường học, bệnh viện, đường sá", "khó đòi bảo hành", "vẫn yêu cầu hoá đơn"); } },
];
/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(y.length >= 2 && q.x.startsWith("Bài gợi ý: a) ") && y.every((k) => q.x.includes(k + ") ")), "bài gợi ý đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận, câu đúng/sai 4 ý nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type !== "mc").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const nu = hinh("hai phân tử nước"), la = hinh("một tế bào ở lá cây"), nm = hinh("gieo hạt cải"), dn = hinh("đoạn DNA ngắn"), bq = hinh("hai bào quan A và B"), tc = hinh("Phần chi vượt thu"), sd = hinh("một số quan hệ giữa Nhà nước"), gb = hinh("giá bơ bán tại vườn");
  assert.equal(docNuoc(doiNhan(nu, "(1)", "(2)"), "thử")["(1)"], "H"); assert.throws(() => docNuoc(nu.replace(/ stroke-dasharray="[^"]*"/, ""), "thử")); assert.equal(docTeBaoLa(doiNhan(la, "(1)", "(4)"), "thử")["(1)"], "thành tế bào");
  assert.throws(() => docCot(doi(nm, ">46<", ">64<"), "thử"), /đúng tỉ lệ/); assert.equal(docDNA(doi(dn, ">T<", ">G<"), "thử")[3][1], "G");
  assert.deepEqual(docHaiBaoQuan(doiNhan(bq, "A", "B"), "thử"), { A: "lục lạp", B: "ti thể" }); assert.throws(() => docHaiCot(doi(tc, "Trả nợ lãi: 130", "Trả nợ lãi: 310"), "thử"), /đúng tỉ lệ/);
  assert.ok(docSoDo(doi(sd, ">Hàng hoá<", ">Tiền công<"), "thử").includes("Người sản xuất → Người tiêu dùng: Tiền công")); assert.throws(() => docDuong(doi(gb, ">40<", ">45<"), "thử"), /cách đều/);
  assert.throws(() => chuHinh(doi(tc, "Đầu tư phát triển: 620", "Đầu tư phát triển kinh tế, xã hội: 620"), "thử"), /tràn/);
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
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s.replace(/ (?:\((?:triệu đồng|nghìn đồng|nghìn tỉ đồng|µm|lần|%|hạt|quả)\)|triệu đồng|nghìn đồng|nghìn tỉ đồng|tế bào|liên kết|kcal|µm|mm|lần|hạt|quả|giây|g|A|T|G|C)(?=[ ,.;)]|$)/gu, ""), ten.get(q)); })));
assert.ok(soPhep >= 30, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["324 : 4 = 80", "8 · 25% = 1,5", "33 000 : 110 ≈ 310"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm 2026, 2027, ngày 01/01/2027 viết liền)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/(?<=năm |ngân sách |\d\/)20\d\d(?!\d)/gu, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|(?<!q)[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // công thức viết bằng chữ số dưới dòng (CO₂, H₂O), điện tích ở trên (Na⁺)
    assert.ok(!/(?<![\p{L}\d])(?:CO|H|O|C)2|Na\+|K\+|Mg2|Fe2/u.test(s), at + ": công thức cần chữ số dưới dòng, điện tích ở trên: " + s);
  });
  if (q.type === "num") assert.ok(!q.unit || q.unit.length <= 16, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (DNA, enzyme, amino acid, lysosome…; không dùng cách viết cũ)
SH.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/(?<![\p{L}])(?:ADN|ARN|axit|a-xít|enzim|en-zim|glucôzơ|glucozơ|đường glucoza|prôtêin|prô-tê-in|lizôxôm|lizoxom|ribôxôm|riboxom|gôngi|gen|cacbohiđrat|cacbon|hiđrô|ôxi|oxi|nuclêôtit|pôlipeptit|xenlulôzơ|xenlulozơ|kitin|glicôgen|glicogen|phôtpholipit|photpholipit|colesterol|hoocmôn|hoóc môn|vắc-xin|vắc xin|lưới nội chất nhẵn|tế bào nhân chuẩn|sinh vật nhân chuẩn)(?![\p{L}\d⁺])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s)));
/* GDKT&PL: không ghi số điều luật, mức phạt, tên luật; không cấp huyện, quận, tên cơ quan cũ; thuế suất, số liệu ngân sách tự soạn thì đề phải
   nói rõ là giả sử, giả định (không viện dẫn mức thuế hiện hành) */
KT.kho.forEach((q) => {
  const at = ten.get(q) + ": ", hinh = q.svg ? texts(q.svg).map((t) => t.t).join(" | ") : "";
  chu(q).concat(hinh).forEach((s) => {
    assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|tù (?:từ )?\d|(?<![\p{L}])(?:Bộ luật|Luật|Nghị định|Thông tư) \p{Lu}/u.test(s), at + "không ghi số điều luật, mức phạt, tên luật: " + s);
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch|UBND|HĐND|Ủy ban|chứng minh nhân dân/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
    assert.ok(!/hiện hành|hiện nay thuế|theo Luật/iu.test(s), at + "không viện dẫn quy định thuế hiện hành: " + s);
  });
  if (/thuế[^.?]*là \d+(?:,\d+)?%|thuế suất/iu.test(q.q)) assert.ok(/^Giả sử /.test(q.q), at + "thuế suất tự soạn phải ghi là giả sử");
  if (/nghìn tỉ đồng/.test(chu(q).join(" ") + hinh)) assert.ok(/số liệu giả định|số giả định/.test(q.q + hinh), at + "số liệu ngân sách tự soạn phải ghi là giả định");
  [...chu(q).join(" | ").matchAll(/(?<![\p{L}])[Tt]huế (thu nhập \p{L}+ \p{L}+|giá trị gia tăng|tiêu thụ đặc biệt|bảo vệ môi trường|sử dụng đất phi nông nghiệp|nhập khẩu|tài nguyên)/gu)].forEach((m) => assert.ok(Object.values(THUE).flat().some((t) => m[0].toLowerCase().startsWith(t)), at + "loại thuế không có trong THUE: " + m[0]));
});
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người, gia đình, cơ sở, công ty, xã, tỉnh, trường, xưởng cụ thể
const TINH_HUONG = [/(?:^|[\s(“])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ô) \p{Lu}/u, /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Ll]àng|[Tt]rường|[Xx]ưởng|[Hh]ợp tác xã) \p{Lu}/u, /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE;
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  // đúng chữ ba chủ đề đầu của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  assert.deepEqual(Object.keys(m.ck1M).slice(0, CHU_DE.length), CHU_DE, m.ma + ": chữ chủ đề như kho cuối kì I");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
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
  // chủ đề đúng mục lục (README của cuốn ở OnUp-Book): tên chương (Sinh học), chủ đề của sách (GDKT&PL), hay tên rút gọn (RUT_GON) mà mọi chữ đều
  // có trong tên các bài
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
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id), d = (t) => qs.filter((q) => q.type === t).length; assert.ok(d("tf4") >= 3 && d("num") >= (m === SH ? 4 : 2) && d("essay") === 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // hai câu tự luận ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận (như tests/toan10-gk1.js)
  const TL = m.kho.filter((q) => q.type === "essay"), oTL = [...new Set(TL.map((q) => q.topic))];
  assert.ok(TL.length === 2 && oTL.length === 2 && TL.every((q) => q.lv === 3 && m.kho.some((p) => p.topic === q.topic && p.lv === 3 && p.type !== "essay")), m.ma + ": câu tự luận ở hai ô Vận dụng khác nhau: " + oTL);
  TL.forEach((q) => assert.ok(m === SH ? /^(?:Trình bày lời giải|Trả lời ngắn gọn)\./.test(q.q) : /^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 9-khtn.js,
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

// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
// cụm từ chung của môn (tên chủ đề, tên bài, thuật ngữ, cách nói chuẩn của đề) thay bằng dấu ngăn trước khi so chuỗi k từ
const TU_CHUNG = [...CHU_SH, ...CHU_KT, ...TEN_BAI_SH, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi",
  "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương",
  // Sinh học: thuật ngữ như sách in năm 2026
  "Sinh học 10", "tế bào nhân sơ và nhân thực", "các cấp độ tổ chức sống", "màng sinh chất", "lưới nội chất hạt", "lưới nội chất trơn", "bộ máy Golgi", "không bào trung tâm", "liên kết hydrogen", "liên kết peptide", "bộ khung xương tế bào", "chất nền ngoại bào",
  // GDKT&PL: thuật ngữ như sách in năm 2026
  "Giáo dục kinh tế và pháp luật 10", "ngân sách nhà nước", "ngân sách trung ương", "ngân sách địa phương", "thuế thu nhập doanh nghiệp", "thuế thu nhập cá nhân", "thuế giá trị gia tăng", "thuế tiêu thụ đặc biệt", "thuế bảo vệ môi trường",
  "thuế sử dụng đất phi nông nghiệp", "thuế nhập khẩu", "thuế tài nguyên", "thị trường tư liệu sản xuất", "thị trường chứng khoán", "thị trường lao động", "cạnh tranh không lành mạnh"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- so với kho cuối kì I cùng môn ----------
   Câu cùng chủ đề không trùng đề bài, không trùng đáp án (kể cả đáp án số cùng đơn vị); đề bài không có chuỗi 6 từ nào trùng đề bài của kho
   cuối kì I (Rút ra N9-gk1-toan). */
{
  const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), trung = [];
  MON.forEach((m) => m.kho.forEach((q) => {
    m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung.push(at + "đề bài trùng");
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    });
    m.ck1.forEach((p) => { const s = " " + khongDau(p.q) + " ", c6 = chuoi(q.q, 6).filter((c) => s.includes(" " + c + " ")); if (c6.length) trung.push(ten.get(q) + " ~ " + ten.get(p) + ": chuỗi 6 từ của đề bài: " + c6.join(" | ")); });
  }));
  assert.deepEqual(trung, [], "câu trùng câu của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có câu
   tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đề “Ôn chủ đề” rút chung câu cùng chủ đề của kho này và kho
   cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở
   vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án
   bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và
   chuỗi chung của môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia
   thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:lần|µm|mm|amu|kcal|g|kg|triệu đồng|triệu|nghìn đồng|nghìn|đồng|hạt|quả|cặp|phân tử|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["các tế bào", "của tế bào", "trong tế bào", "tế bào chất", "màng tế bào", "tế bào và", "tế bào có", "tế bào rất", "vi sinh vật", "lưới nội chất", "các amino acid", "của nhà nước", "các khoản chi",
  "nhà nước", "nền kinh tế", "người sản xuất", "người tiêu dùng", "nhu cầu của", "sản xuất kinh", "xuất kinh doanh", "thuế thu nhập"]);
const NOTES = MON.map((m) => { const o = { q: m.ki + "-note", x: bank(m.DE[0]).note, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; });
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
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
// Đã xem tay (Phiên N10-gk1-sinhhoc-ktpl): cụm chung ở lời giải, thang chấm của câu khác chỉ dùng cùng chữ, không cho biết đáp án: “mỗi tế bào chỉ có một
// hay vài chiếc” (roi của vi khuẩn), “cả xã hội bị thiệt”, “nói rõ lí do” (câu tự luận về hoá đơn), “bảo vệ hàng trong nước” (vai trò của thuế nhập khẩu;
// câu kia hỏi lí do chọn mua quà).
const DA_XEM = ["sh2#19 → sh1#12: tế bào chỉ", "kt2#25 → kt1#3: cả xã hội", "kt2#25 → kt1#7: nói rõ lí", "kt2#25 → kt1#7: rõ lí do", "kt1#25 → kt1#8: hàng trong nước"];
// Đã xem tay với kho cuối kì I: tên chất, tên cấu trúc chỉ được nhắc ở câu kia (chitin nâng đỡ, bảo vệ; lông rung ở đường hô hấp; liên kết hydrogen
// giữa hai mạch DNA; câu kia hỏi đường đa ở vỏ tôm, chỗ bám của vi khuẩn, sức căng mặt nước); lương “cho người thợ” là ví dụ về phân phối; “an toàn cho người tiêu dùng”; tên các loại thị
// trường; thuế sử dụng đất phi nông nghiệp được nêu là thuế trực thu, không nói nộp cho mảnh đất nào; “xử lí nước thải” của công ty tái chế
// nhựa; thuế thu nhập doanh nghiệp chỉ được nói là không tính theo mảnh đất.
const DA_XEM_CHU_DE = ["ck1-sh1#4 → sh2#10: chitin", "ck1-shr#11 → sh2#19: lông", "sh1#18 → ck1-sh1#5: liên kết hydrogen", "sh2#13 → ck1-sh1#5: liên kết hydrogen", "ck1-ktr#2 → kt1#2: cho người thợ", "ck1-kt2#3 → kt1#2: an toàn cho", "ck1-kt2#3 → kt1#2: toàn cho người",
  "ck1-kt1#4 → kt1#10: thị trường tư", "ck1-kt1#4 → kt1#10: trường tư liệu", "ck1-kt2#8 → kt1#21: thuế sử dụng", "ck1-kt2#8 → kt1#21: sử dụng đất", "ck1-kt2#8 → kt1#21: dụng đất phi", "ck1-kt2#8 → kt1#21: đất phi nông", "ck1-kt2#8 → kt1#21: phi nông nghiệp", "kt1#5 → ck1-ktr#4: xử lí nước", "kt1#21 → ck1-kt1#8: thu nhập doanh", "kt1#21 → ck1-kt1#8: nhập doanh nghiệp"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 400”, “là 60 µm”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Câu lạc bộ Sinh học của trường"), khacK = tim("Ngân sách tỉnh thuộc bộ phận nào");
  assert.deepEqual(thuLo([tim("Quân soi vảy hành"), gia(khac, "Tế bào lá rộng là 60 µm.")]), ["60 µm"]);
  assert.deepEqual(thuLo([tim("Quân soi vảy hành"), gia(khac, "Phóng to được 60 lần.")]), []);
  assert.deepEqual(thuLo([tim("được phép khai thác đá vôi"), gia(khacK, "Người khai thác nộp thuế tài nguyên.")]), ["thuế tài nguyên"]);
  assert.ok(thuLo([khac, gia(tim("Bạch cầu đổi hình dạng"), "Cá hồi tìm đường về nhờ mùi của dòng sông.")]).includes("cá hồi tìm"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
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
const tatCa = MON.flatMap((m) => m.kho);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => tatCa.flatMap((q) => chu(q).concat(bank(q.src).note).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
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
MON.forEach((m) => console.log(`${m.ten} 10 giữa học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("Câu chấm tự động ở từng chủ đề: " + MON.map((m) => m.ten + " " + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")).join("; ") + ".");
console.log("GDKT&PL 10: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
