// Kiểm tra ngân hàng Sinh học 11 và GDKT&PL 11 giữa kì I của Phiên N11-gk1-sinhhoc-ktpl (data/banks/11-sinhhoc.js, data/banks/11-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl11-ck1.js (bảng theo
// sách, đọc hình), tests/sinhhoc-ktpl10-gk1.js (so với kho cuối kì I, dò lộ) và tests/vatli-hoahoc11-gk1.js (bảng câu khái niệm có căn cứ
// trong sách). Số đề, số câu lấy từ danh mục.
// Câu có phép tính, có hình, câu trả lời ngắn, câu đúng/sai 4 ý, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho,
// đúng đề ghi ở id); số liệu đọc từ chữ của đề hoặc từ hình, đáp án tính bằng code (so với ans, o[0] hoặc 4 ý; câu tự luận so với thang chấm
// và bài gợi ý).
// Sinh học (Bài 1–9 trừ bài thực hành 3, 5, 7): lượng nước thoát trên 1 dm² lá mỗi giờ, lượng nước tưới theo nhu cầu nước của cây, nhiệt mà nước
// lấy đi khi bay hơi, chất hữu cơ quang hợp tạo ra (thí nghiệm nửa lá), phần CO₂ do lên men, chất hữu cơ tích luỹ, diện tích bề mặt trên một
// đơn vị thể tích, lượng nước chảy qua mang. Hình đọc lại bằng code: bảng khí khổng, lượng CO₂ lá lấy vào trong ngày, quang hợp và hô hấp theo
// nhiệt độ, hoạt tính enzyme theo pH, sơ đồ trao đổi nước ở cây, năng suất theo lượng đạm, quang hợp theo nồng độ CO₂, thể tích khí trong phổi.
// GDKT&PL (Bài 1–6): lượng cung, lượng hàng thiếu khi cầu tăng mà giá giữ nguyên, tỉ lệ tăng giá của một giỏ hàng, tiền lương còn lại, thời
// gian hoàn vốn, tiền lãi khi hạ giá, việc làm cần thêm để giảm tỉ lệ thất nghiệp, số người cần tuyển. Hình đọc lại: đồ thị một đường cung,
// hai đường cầu, ba bảng, đường biểu diễn lạm phát của hai nước, cột lao động ở ba khu vực.
// Câu nhiều lựa chọn không có phép tính đối chiếu với bảng KHAI_NIEM: đáp án và cụm chữ của sách in năm 2026 làm căn cứ.
// Rồi: phép tính viết trong lời giải; chữ (số, dấu thanh kiểu sách, thuật ngữ; GDKT&PL: không tên luật, số điều, mức phạt, không cấp huyện, tên
// cơ quan cũ; câu tình huống từ một nửa kho); lời dặn (X86), môn, lịch thi và phạm vi của gk1-l11; ma trận 10 – 8 – 7, chủ đề đúng chữ các chủ đề
// đầu của kho cuối kì I, mỗi chủ đề ít nhất 10 câu chấm tự động khi tính cả kho đó; dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, hai
// câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử; câu cùng chủ đề không trùng đáp án câu của kho cuối kì I, đề bài không
// có chuỗi 6 từ trùng kho đó, không gần trùng câu của 7-khtn.js, 8-khtn.js, hai môn lớp 10, 12 và mọi kho lớp 11; dò lộ đáp án giữa mọi cặp
// câu rút được cùng lúc (DA_XEM) và giữa câu cùng chủ đề của kho này với kho cuối kì I (DA_XEM_CHU_DE); không chuỗi 8 từ nào trùng chữ OCR của
// sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/sinhhoc-ktpl11-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, Chủ đề (GDKT&PL) trong mục lục mà chủ đề lấy tên; RUT_GON: tên rút gọn cho vừa mã đề
   “Ôn chủ đề” (tối đa 80 kí tự), mọi chữ có trong tên các bài; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; NHAC: các ý lời dặn
   phải có. */
const CHU_SH = ["Khái quát về trao đổi chất. Trao đổi nước và khoáng ở thực vật", "Quang hợp ở thực vật. Hô hấp ở thực vật", "Dinh dưỡng và tiêu hoá ở động vật. Hô hấp ở động vật"];
const CHU_KT = ["Cạnh tranh, cung – cầu trong nền kinh tế thị trường", "Lạm phát, thất nghiệp", "Thị trường lao động và việc làm", "Ý tưởng, cơ hội kinh doanh và năng lực của người kinh doanh"];
const TEN_BAI_SH = ["Khái quát về trao đổi chất và chuyển hoá năng lượng", "Trao đổi nước và khoáng ở thực vật"];
const TEN_BAI_6 = "Ý tưởng, cơ hội kinh doanh và các năng lực cần thiết của người kinh doanh";
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-11", ki: "sh", PHAM_VI: "Sinh học: Bài 1–9 (trường chỉ kiểm tra đến Bài 6 thì xem đề cương của trường).",
    BAI: [[CHU_SH[0], [1, 2]], [CHU_SH[1], [4, 6]], [CHU_SH[2], [8, 9]]],
    RUT_GON: { [CHU_SH[0]]: TEN_BAI_SH.join(". ") }, KHONG: { 3: /^Thực hành/, 5: /^Thực hành/, 7: /^Thực hành/ },
    NHAC: ["Sinh học 11, Bài 1–9", "trừ bài thực hành", "chỉ kiểm tra đến Bài 6 thì bỏ qua các câu thuộc chủ đề “" + CHU_SH[2] + "”", "trường kiểm tra khác thì xem đề cương", "máy tính cầm tay"] },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-11", ki: "kt", PHAM_VI: "GDKT&PL: Bài 1–6 (trường chỉ kiểm tra đến Bài 5 thì xem đề cương của trường).",
    BAI: [[CHU_KT[0], [1, 2], "Chủ đề 1: " + CHU_KT[0]], [CHU_KT[1], [3, 4], "Chủ đề 2: " + CHU_KT[1]], [CHU_KT[2], [5], "Chủ đề 3: " + CHU_KT[2]], [CHU_KT[3], [6], "Chủ đề 4: " + TEN_BAI_6]],
    RUT_GON: { [CHU_KT[3]]: TEN_BAI_6 }, KHONG: {}, NHAC: ["Giáo dục kinh tế và pháp luật 11, Bài 1–6", "là số giả định", "chỉ kiểm tra đến Bài 5 thì bỏ qua các câu thuộc chủ đề “" + CHU_KT[3] + "”", "trường kiểm tra khác thì xem đề cương"] }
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
const [SH, KT] = MON;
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
    // bài đầu, bài cuối của phạm vi; trường chỉ kiểm tra đến bài trước chủ đề cuối
    const [, tu, den, som] = /: Bài (\d+)–(\d+) \(trường chỉ kiểm tra đến Bài (\d+) /.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở gk1-l11");
    assert.equal(Math.max(...m.BAI.slice(0, -1).flatMap((b) => b[1])), +som, m.ma + ": bỏ chủ đề cuối thì còn đúng các bài đến Bài " + som);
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
let thuSoKhac = false; // bật khi thử đề có số liệu khác (chỉ xem đáp án tính được, không so lời giải)
const soCoX = new Map(); // câu → các cụm của lời giải đã so ở CHECKS (số trong đó coi như có nguồn)
const coX = (q, ...cum) => thuSoKhac || cum.forEach((c) => { assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"); soCoX.set(q, (soCoX.get(q) || []).concat(c)); });
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const thuong = (s) => String(s).toLowerCase();

/* ---------- bảng theo sách ----------
   LAM_PHAT ngưỡng của ba mức lạm phát (Bài 3 GDKT&PL 11, % mỗi năm). KHAI_NIEM (ở dưới) giữ đáp án và căn cứ của các câu nhiều lựa chọn không
   có phép tính; SACH_CO là cụm chữ làm căn cứ cho các ý đúng/sai, câu tự luận: có OnUp-Book thì mọi cụm phải có trong chữ của đúng cuốn. */
const LAM_PHAT = { "vừa phải": [0, 10], "phi mã": [10, 1000.01], "siêu lạm phát": [1000.01, Infinity] };
const mucLamPhat = (p) => Object.keys(LAM_PHAT).find((k) => p >= LAM_PHAT[k][0] && p < LAM_PHAT[k][1]);
const SACH_CO = {
  "sinh-hoc-11": ["thoát hơi nước qua khí khổng là chủ yếu", "mở vào ban đêm để CO, khuếch tán vào bên trong tế bào thịt lá", "enzyme pepsin", "trypsin", "cơ chế thẩm thấu", "chỉ khoảng 2%", "từ cơ quan dự trữ (củ) lên cơ quan sử dụng (lá non, chồi non)",
    "Điểm bão hoà CO. là điểm mà ở đó nếu nồng độ", "nồng độ CO, tăng quá cao (khoảng 0,2%) có thể làm cây chết vì ngộ độc", "ánh sáng thấp hơn cây ưa sáng", "Khi rễ cây bị ngập úng trong thời gian dài", "Luyện tập thể dục, thể thao thường xuyên giúp hệ hô hấp khoẻ mạnh", "Trao đổi khí qua bề mặt cơ thể"],
  "giao-duc-kinh-te-va-phap-luat-11": ["mức độ tăng của giá cả ở một con số hằng năm", "gây bất ổn nghiêm trọng trong nền kinh", "người dân tránh giữ tiền mặt", "nhiều doanh nghiệp phải thu hẹp sản xuất hoặc đóng cửa", "Thất nghiệp cơ cấu: thất nghiệp gắn liền với sự biến động cơ cấu kinh tế",
    "Cung là số lượng hàng hoá, dịch vụ mà nhà cung cấp sẵn sàng đáp ứng cho nhu", "cung bằng cầu thì giá ổn định", "khi cung nhỏ hơn cầu sẽ dẫn đến giá tăng", "cạnh tranh về giá cả và chất lượng sản phẩm", "đến trạng thái cân bằng cung - cầu lao động", "giá cả những hàng hoá, dịch vụ"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu: “thắt nghiệp”, “cơ cầu”)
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
  P.forEach((p) => assert.ok(Math.abs(f(p[0]) - p[1]) < 0.01 * Math.abs(b[1] - a[1]), at + ": các nhãn trên trục cách đều")); return f; };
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
// bảng: các hàng, mỗi ô một chuỗi
const docBang = (svg, at) => docLuoi(svg, at).map((r) => r.map((c) => c.join(" ")));
// đường gấp khúc có số ghi ở từng điểm: mỗi màu một dãy điểm, số ghi (chữ gần điểm nhất, cùng màu hay đậm) đúng bằng độ cao của điểm
const docDay = (svg, at, mau) => {
  const { fx, fy } = docTruc(svg, at), T = texts(svg), day = Math.max(...T.filter((t) => t.anchor === "middle" && soNhan(t.t) !== null).map((t) => t.at[1])), ra = {};
  const D_ = tags(svg, "circle").filter((c) => c.fill === mau).map((c) => [+c.cx, +c.cy]).sort((a, b) => a[0] - b[0]), noi = tags(svg, "line").filter((l) => l.stroke === mau && +l["stroke-width"] >= 2);
  D_.forEach((p, i) => { assert.ok(i === 0 || noi.some((l) => kc([+l.x1, +l.y1], D_[i - 1]) < 0.3 && kc([+l.x2, +l.y2], p) < 0.3), at + ": đoạn nối hai điểm liền nhau");
    const t = T.filter((x) => soNhan(x.t) !== null && (x.b || (x.anchor === "middle" && x.at[1] < day && (x.fill || "ink") === mau))).sort((a, b) => kcChu(hopChu(a), p) - kcChu(hopChu(b), p))[0]; assert.ok(Math.abs(soNhan(t.t) - fy(p[1])) < 0.3, at + ": số ghi " + t.t + " khác độ cao " + fy(p[1])); ra[Math.round(fx(p[0]))] = soNhan(t.t); });
  return ra;
};
// biểu đồ cột đứng: chiều cao cột đúng tỉ lệ số ghi trên cột, tên dưới trục; trả [[tên, số]]
const docCot = (svg, at) => {
  const T = texts(svg), C = tags(svg, "rect").sort((a, b) => a.x - b.x), D = C.map((r) => { const x = +r.x + +r.width / 2, cot = T.filter((t) => t.anchor === "middle" && Math.abs(t.at[0] - x) < 2).sort((a, b) => a.at[1] - b.at[1]); assert.ok(cot.length === 2 && cot[0].at[1] < +r.y && cot[1].at[1] > +r.y + +r.height, at + ": số trên cột, tên dưới cột"); return [cot[1].t, val(cot[0].t), +r.height]; });
  D.forEach((d) => assert.ok(Math.abs(d[2] / d[1] - D[0][2] / D[0][1]) < 0.02 * D[0][2] / D[0][1], at + ": chiều cao cột đúng tỉ lệ số ghi"));
  return xong(svg, at, D.map((d) => d.slice(0, 2)));
};
// biểu đồ cột ngang: ô mẫu màu ở trên, mỗi nghề (chữ đậm) có hai cột; số ghi cuối cột đúng tỉ lệ độ dài cột
const docNghe = (svg, at) => {
  const T = texts(svg), O = tags(svg, "rect"), mau = O.filter((r) => r.width === r.height).map((r) => [r.fill, T.filter((t) => t.at[0] > +r.x).sort((a, b) => kcChu(hopChu(a), [+r.x + 14, +r.y + 7]) - kcChu(hopChu(b), [+r.x + 14, +r.y + 7]))[0].t]), ra = {}, tl = [];
  O.filter((r) => r.width !== r.height).forEach((r) => { const y = +r.y + +r.height / 2, v = val(T.filter((t) => !t.b && Math.abs(t.at[1] - 4.5 - y) < 4)[0].t), n_ = T.filter((t) => t.b && t.at[1] < y).sort((a, b) => b.at[1] - a.at[1])[0].t; (ra[n_] = ra[n_] || {})[mau.find((m) => m[0] === r.fill)[1]] = v; tl.push(r.width / v); });
  tl.forEach((x) => assert.ok(Math.abs(x - tl[0]) < 0.01 * tl[0], at + ": độ dài cột đúng tỉ lệ số ghi")); return xong(svg, at, ra);
};
/* Sơ đồ dòng nước, dòng đường ở cây: ô nền là đất (cạnh trên là mặt đất), hai lá là đường khép kín tô ok, củ là hình bầu dục. Bốn mũi tên mang nhãn “(n)”
   gần nhất (thân mũi tên có thể gấp khúc); mỗi đầu mũi tên thuộc: củ, lá (sát phiến lá), rễ (sát rễ), đất (dưới mặt đất) hay không khí. Trả nhãn → “từ → tới”. */
const docCay = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]), M_ = muiTen(svg).map(([a, b]) => { const D = [a, b]; for (let l; (l = L.find((x) => kc(x[1], D[0]) < 0.5)); ) D.unshift(l[0]); return D; }), dat = tags(svg, "rect").find((r) => r.fill === "sun-soft"), than = tags(svg, "rect").find((r) => r.fill === "ok"), [cu] = tags(svg, "ellipse"), la = tags(svg, "path").map((p) => mauDuong(p.d));
  // rễ: các nét mảnh nằm dưới mặt đất, trừ thân mũi tên và cuống củ (nét 3)
  const re = tags(svg, "line").filter((l) => +l.y1 > +dat.y && +l.y2 > +dat.y && +l["stroke-width"] < 3 && !M_.some((m) => m.some((p) => kc(p, [+l.x1, +l.y1]) < 0.5))).map((l) => [...Array(21)].map((_, i) => [+l.x1 + (l.x2 - l.x1) * i / 20, +l.y1 + (l.y2 - l.y1) * i / 20]));
  assert.ok(dat && than && cu && la.length === 2 && re.length >= 3 && +cu.cy > +dat.y, at + ": đủ đất, thân, củ, hai lá, rễ");
  const cho = (p) => (((p[0] - cu.cx) / (+cu.rx + 8)) ** 2 + ((p[1] - cu.cy) / (+cu.ry + 8)) ** 2 <= 1 ? "củ" : Math.min(...la.map((d) => kcDuong(p, d))) < 18 ? "lá" : Math.min(...re.map((d) => kcDuong(p, d))) < 18 ? "rễ" : p[1] > +dat.y ? "đất" : "không khí");
  const ra = {}, S = T.filter((t) => /^\(\d\)$/.test(t.t));
  M_.forEach((D) => { const [a, b] = [D[0], D[D.length - 1]], g = D.slice(1).flatMap((p, i) => [0, 0.25, 0.5, 0.75, 1].map((k) => [0, 1].map((z) => D[i][z] + (p[z] - D[i][z]) * k))), d = (t) => Math.min(...g.map((p) => kcChu(hopChu(t), p))), [t, u] = S.slice().sort((x, y) => d(x) - d(y)); assert.ok(d(t) < 14 && d(u) > d(t) + 3 && !ra[t.t], at + ": mỗi mũi tên có đúng một nhãn"); ra[t.t] = cho(a) + " → " + cho(b); });
  assert.equal(Object.keys(ra).length, S.length, at + ": mỗi nhãn một mũi tên"); return xong(svg, at, ra);
};
/* Hai đồ thị thể tích khí trong phổi, chung trục thời gian (nhãn căn giữa ở hàng thấp nhất): mỗi đồ thị có tên (chữ đậm) ở trên, trục đứng riêng
   (nhãn căn phải). Trả tên → { nhip: số đỉnh, giay: khoảng thời gian, thap, cao }. */
const docPhoi = (svg, at) => {
  const T = texts(svg), so_ = T.filter((t) => !t.b && soNhan(t.t) !== null), giua = so_.filter((t) => t.anchor === "middle"), fx = truc(giua, 0, at), ra = {}, D_ = tags(svg, "path").map((p) => mauDuong(p.d)), T_ = T.filter((t) => t.b).sort((a, b) => a.at[1] - b.at[1]);
  assert.ok(D_.length === 2 && T_.length === 2, at + ": hai đồ thị, hai tên");
  D_.forEach((P) => { const lo = Math.max(...P.map((p) => p[1])), hi = Math.min(...P.map((p) => p[1])), t = T_.filter((x) => x.at[1] < hi + 6).pop(), fy = truc(so_.filter((x) => x.anchor === "end" && x.at[1] - 5 > t.at[1] && x.at[1] - 5 < lo + 6).map((x) => Object.assign({}, x, { at: [x.at[0], x.at[1] - 5] })), 1, at);
    const g = P.filter((p, i) => i === 0 || Math.abs(p[1] - P[i - 1][1]) > 1e-9), dinh = g.filter((p, i) => i > 0 && i < g.length - 1 && p[1] < g[i - 1][1] && p[1] < g[i + 1][1]), r = (x) => Math.round(x * 100) / 100;
    assert.ok(dinh.every((p) => Math.abs(p[1] - hi) < 0.5), at + ": các nhịp sâu như nhau"); ra[t.t] = { nhip: dinh.length, giay: r(fx(P[P.length - 1][0]) - fx(P[0][0])), thap: r(fy(lo)), cao: r(fy(hi)) }; });
  return xong(svg, at, ra);
};
/* Đồ thị một đường cung, nhiều đường cầu: mỗi đường là đoạn thẳng nét từ 2, cùng màu với nhãn và ở gần nhãn đó nhất. Trả nhãn → { k, b } của
   giá = k · lượng + b. */
const docThiTruong = (svg, at, nhan) => {
  const { fx, fy } = docTruc(svg, at), D_ = tags(svg, "line").filter((l) => +l["stroke-width"] >= 2), ra = {};
  assert.equal(D_.length, nhan.length, at + ": mỗi nhãn một đường");
  nhan.forEach((s) => { const t = texts(svg).find((x) => x.t === s), h = hopChu(t), xa = (l) => Math.min(...[...Array(41)].map((_, i) => kcChu(h, [+l.x1 + (l.x2 - l.x1) * i / 40, +l.y1 + (l.y2 - l.y1) * i / 40]))), [a, b] = D_.slice().sort((p, q) => xa(p) - xa(q));
    assert.ok(a.stroke === (t.fill || "ink") && xa(a) < xa(b) - 3, at + ": nhãn " + s + " cùng màu, ở gần đường của nó"); const [x1, y1, x2, y2] = [fx(+a.x1), fy(+a.y1), fx(+a.x2), fy(+a.y2)], k = (y2 - y1) / (x2 - x1); ra[s] = { k, b: y1 - k * x1 }; });
  return xong(svg, at, ra);
};
const giaBang = (S, D) => { const q = (D.b - S.b) / (S.k - D.k); return S.k * q + S.b; }, luongO = (d, gia) => (gia - d.b) / d.k, tron = (x) => { const r = Math.round(x * 10) / 10; assert.ok(Math.abs(r - x) < 0.35, "số đọc từ hình tròn: " + x); return Math.round(x); };

/* ---------- các câu cần tính, cần đối chiếu ----------
   has: đoạn chữ chỉ có ở câu đó; id: đề có câu (sh1 là Đề 1 Sinh học, kt2 là Đề 2 GDKT&PL). right(q) trả giá trị tính được (số, lựa chọn đúng,
   hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai (tính từ số liệu khi ý nói
   về số liệu); essay(q) kiểm tra câu tự luận. */
const y4 = (q, ...Y) => { Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
const motLuaChon = (q, f) => { const k = q.o.filter(f); assert.equal(k.length, 1, "đúng một lựa chọn thoả: " + k); return k[0]; };
const lonNhat = (ds, f) => { const v = ds.map(f), m = Math.max(...v); assert.equal(v.filter((x) => x === m).length, 1, "chỉ một mục lớn nhất"); return ds[v.indexOf(m)]; };
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "số khí khổng trên 1 mm² ở hai mặt lá của ba loài", right: (q) => { const B = docBang(q.svg, "khí khổng"), L = Object.fromEntries(B.slice(1).map((r) => [r[0], { tren: val(r[1]), duoi: val(r[2]) }])), ca = (k) => L[k].tren + L[k].duoi;
    assert.deepEqual([B[0], Object.keys(L)], [["Loài cây", "Mặt trên lá", "Mặt dưới lá"], ["K", "L", "M"]]); coX(q, L.M.tren + " + " + L.M.duoi + " = " + ca("M"), "K (" + ca("K") + ") và L (" + ca("L") + ")");
    return y4(q, [/^Loài L có thể là cây có lá nổi trên mặt nước/, L.L.duoi === 0 && L.L.tren > 0], [/^Bôi sáp kín mặt trên lá thì loài K gần như ngừng thoát hơi nước/, L.K.duoi === 0], [/loài M có ít khí khổng nhất trên mỗi mm² lá/, ca("M") < Math.min(ca("K"), ca("L"))], [/lá loài K đỡ mất nước khi nắng gắt chiếu từ trên xuống/, L.K.tren === 0]); } },
  { id: "sh1", has: "Mặt đất của một chậu cây được bọc kín", right: (q) => { const [h1, m1] = so(q.q, "Lúc # giờ, chậu cây nặng # g"), [w] = so(q.q, "tưới thêm # g"), [h2, m2] = so(q.q, "Lúc # giờ, chậu nặng # g"), [A] = so(q.q, "tổng diện tích lá là # dm²"), mat = m1 + w - m2, kq = mat / (A * (h2 - h1)); coX(q, vn(m1) + " + " + vn(w) + " − " + vn(m2) + " = " + vn(mat), vn(mat) + " : (" + A + " · " + (h2 - h1) + ") = " + vn(kq)); return kq; } },
  { id: "sh1", has: "một chậu xương rồng, một chậu dương xỉ", essay: (q) => { coThang(q, "tưới hằng ngày làm đất luôn sũng, rễ thiếu O₂", "mất nước nhanh hơn rễ hút kịp", "chờ đất khô hẳn mới tưới", "chuyển vào chỗ râm, giữ đất và không khí quanh cây ẩm đều"); coX(q, "rễ thiếu O₂ để hô hấp", "mất nước nhanh hơn rễ hút kịp", "chỉ tưới khi đất đã khô hẳn", "chuyển vào chỗ râm"); } },
  { id: "sh1", has: "theo dõi hai cây P và Q suốt một ngày đêm", right: (q) => { const d = docDuong(q.svg, "CO₂ trong ngày", ["Cây P", "Cây Q"]), P = d["Cây P"], Q = d["Cây Q"], dem = [0, 2, 4, 21, 24], trua = [10, 12, 14], demQ = dem.every((h) => tai(Q, h) > 5), demP = dem.every((h) => tai(P, h) > 0), nghi = trua.every((h) => Math.abs(tai(Q, h)) < 0.3); assert.ok(nghi && trua.every((h) => tai(P, h) > 10), "ban ngày P lấy CO₂, Q thì không");
    return y4(q, [/^Cây Q mở khí khổng chủ yếu vào ban đêm/, demQ && nghi], [/^Từ 10 giờ đến 14 giờ, cây Q ngừng quang hợp vì không lấy CO₂ vào/, false], [/^Cây P có thể là xương rồng/, demP], [/cách lấy CO₂ của Q giúp cây giữ nước tốt hơn của P/, demQ && !demP]); } },
  { id: "sh1", has: "bọc giấy đen một nửa lá", right: (q) => { const [m0] = so(q.q, "cắt một mảnh 100 cm², sấy khô được # mg"), [toi, sang] = so(q.q, "từ nửa bọc kín nặng # mg, từ nửa ngoài nắng nặng # mg"); assert.ok(toi < m0 && sang > m0 && ["cm²", "giờ"].every((d) => new Set(q.q.match(new RegExp("\\d+(?= " + d + ")", "g"))).size === 1), "các mảnh lá cùng diện tích, cùng thời gian"); coX(q, m0 + " − " + toi + " = " + (m0 - toi), sang + " − " + m0 + " = " + (sang - m0), sang - m0 + " + " + (m0 - toi) + " = " + (sang - toi)); return sang - m0 + (m0 - toi); } },
  { id: "sh1", has: "Trồng ở nhiệt độ nào thì cây tích luỹ được nhiều chất hữu cơ nhất", right: (q) => { const d = docDuong(q.svg, "quang hợp, hô hấp", ["Quang hợp", "Hô hấp"]), t = [10, 15, 20, 25, 30, 35, 40], v = (k, x) => tron(tai(d[k], x)), con = (x) => v("Quang hợp", x) - v("Hô hấp", x), tot = lonNhat(t, con), qh = lonNhat(t, (x) => v("Quang hợp", x));
    [tot, qh, 20].forEach((x) => { assert.ok(thuong(q.x).includes("ở " + x + " °c"), "lời giải nêu " + x + " °C"); coX(q, v("Quang hợp", x) + " − " + v("Hô hấp", x) + " = " + con(x)); }); assert.ok(qh !== tot && q.o.includes(qh + " °C"), "nhiệt độ quang hợp mạnh nhất là nhiễu"); return tot + " °C"; } },
  { id: "sh1", has: "hoạt tính của hai enzyme P và Q ở người theo độ pH", right: (q) => { const d = docDuong(q.svg, "enzyme", ["P", "Q"]), dinh = (D) => Math.round(D.reduce((a, b) => (b[1] > a[1] ? b : a))[0]), [vi] = so(q.q, "trong dịch vị (pH khoảng #)"), [tuy] = so(q.q, "dịch tuỵ đổ vào ruột non (pH khoảng #)"), cuoi = d.P[d.P.length - 1]; assert.ok(vi === 2 && tuy === 8 && dinh(d.Q) === tuy, "Q là enzyme của dịch tuỵ");
    return y4(q, [/^Enzyme P do tuyến tuỵ tiết ra/, dinh(d.P) === tuy], [/^Khi theo thức ăn xuống ruột non, P gần như không còn cắt được protein/, cuoi[0] < tuy && Math.abs(cuoi[1]) < 1], [/uống thuốc giảm acid dạ dày .* tiêu hoá thịt ở dạ dày kém hơn/, dinh(d.P) === vi && tai(d.P, 3) < tai(d.P, 2) && tai(d.P, 4) < 50], [/^Thiếu Q thì ruột non không biến đổi được tinh bột thành đường/, !/Cả hai đều cắt protein/.test(q.q)]); } },
  { id: "sh1", has: "Coi con X dẹt là khối hộp chữ nhật", right: (q) => { const [a, b, c] = so(q.q, "dài # cm, rộng # cm, dày # cm"), [d] = so(q.q, "khối lập phương cạnh # cm"), sX = 2 * (a * b + a * c + b * c), vX = a * b * c, x = sX / vX, y = 6 * d * d / d ** 3; coX(q, "= " + vn(sX) + " (cm²)", vn(sX) + " : " + vn(vX) + " = " + vn(x), 6 * d * d + " : " + d ** 3 + " = " + vn(y), vn(x) + " : " + vn(y) + " = " + vn(x / y)); return x / y; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "sơ đồ dòng nước và dòng đường ở một cây khoai lang", right: (q) => { const h = docCay(q.svg, "cây khoai lang"); assert.deepEqual(h, { "(1)": "đất → rễ", "(2)": "rễ → lá", "(3)": "lá → không khí", "(4)": "lá → củ" }); ["(1) nước từ đất vào rễ", "(2) nước từ rễ lên lá", "(3) hơi nước từ lá ra không khí", "(4) đường sucrose từ lá xuống củ"].forEach((c) => assert.ok(q.q.includes(c), "đề ghi “" + c + "”")); coX(q, "chỉ khoảng 2% lượng nước được giữ lại");
    return y4(q, [/^Rễ phải dùng ATP để bơm nước vào ở \(1\)/, false], [/\(3\) mạnh lên thì \(2\) cũng mạnh lên theo/, true], [/^Phần lớn nước đi lên ở \(2\) được lá giữ lại để tạo đường/, false], [/^Khi củ nảy mầm, \(4\) có thể đổi chiều/, true]); } },
  { id: "sh2", has: "năng suất ngô khi bón các lượng đạm khác nhau", right: (q) => { const D = docCot(q.svg, "năng suất ngô"), n_ = Object.fromEntries(D); assert.ok(D.every((d, i) => +d[0] === 60 * i), "các mức đạm cách đều 60 kg/ha"); const [a, b] = so(q.o[2], "So với mức # kg/ha, bón # kg/ha"), tang = n_[b] - n_[a]; coX(q, vn(n_[b]) + " − " + vn(n_[a]) + " = " + vn(tang), "chỉ còn " + vn(n_[240]) + " tấn/ha");
    return y4(q, [/^Không bón đạm thì ruộng ngô không cho thu hoạch/, n_[0] === 0], [/^Bón 240 kg\/ha có lợi nhất/, lonNhat(D, (d) => d[1])[0] === "240"], [/tốn thêm nhiều phân mà năng suất tăng rất ít/, tang > 0 && tang < 0.05 * n_[a]], [/ngấm xuống làm ô nhiễm nước ngầm/, true]); } },
  { id: "sh2", has: "Cứ tạo ra 1 g chất khô, cây kê dùng hết", right: (q) => { const [w] = so(q.q, "cây kê dùng hết # g nước"), [m] = so(q.q, "cả vụ tạo ra # kg chất khô"), [r] = so(q.q, "nước mưa cung cấp cho cây được # m³"), [d] = so(q.q, "(1 m³ nước nặng # kg)"); coX(q, m + " · " + w + " = " + vn(m * w), vn(m * w) + " : " + vn(d) + " = " + m * w / d, m * w / d + " − " + r + " = " + (m * w / d - r)); return m * w / d - r; } },
  { id: "sh2", has: "một cây phượng to thoát ra", right: (q) => { const [m] = so(q.q, "thoát ra # kg nước"), [k] = so(q.q, "Mỗi gam nước bay hơi lấy đi của lá và không khí quanh cây khoảng # kJ"), [p] = so(q.q, "Một máy lạnh lấy đi khoảng # kJ nhiệt mỗi giờ"), Q = m * 1000 * k; coX(q, "Đổi " + m + " kg = " + vn(m * 1000) + " g", vn(m * 1000) + " · " + vn(k) + " = " + vn(Q), vn(Q) + " : " + vn(p) + " = " + vn(Q / p)); return Q / p; } },
  { id: "sh2", has: "theo nồng độ CO₂, khi chiếu sáng mạnh và khi chiếu sáng yếu", right: (q) => { const d = docDuong(q.svg, "nồng độ CO₂", ["chiếu sáng mạnh", "chiếu sáng yếu"]), M_ = d["chiếu sáng mạnh"], Y = d["chiếu sáng yếu"], bh = (D) => { const c = Math.max(...D.map((p) => p[1])); return Math.round(D.find((p) => p[1] >= 0.995 * c)[0] * 100) / 100; };
    const [a1, a2] = so(q.o[0], "tăng CO₂ từ #% lên #%"), [b1, b2] = so(q.o[1], "tăng CO₂ từ #% lên #%"); assert.equal(so(q.q, "Không khí bình thường có khoảng #% CO₂")[0], b1); coX(q, "bão hoà ở khoảng " + vn(bh(Y)) + "%", "tới khoảng " + vn(bh(M_)) + "%", "từ khoảng " + tron(tai(M_, b1)) + " lên " + tron(tai(M_, b2)));
    return y4(q, [/^Khi chiếu sáng yếu, .* gần như không làm cây quang hợp mạnh hơn/, tai(Y, a2) - tai(Y, a1) < 0.3], [/^Khi chiếu sáng mạnh, .* làm cường độ quang hợp tăng/, tai(M_, b2) > 1.2 * tai(M_, b1)], [/^Điểm bão hoà CO₂ của loài cây này không thay đổi theo ánh sáng/, bh(M_) === bh(Y)], [/bơm CO₂ vào nhà kính càng nhiều càng tốt/, false]); } },
  { id: "sh2", has: "Một mẻ thóc đang nảy mầm chỉ dùng đường để hô hấp", right: (q) => { const [o, c] = so(q.q, "mẻ thóc hút # mL O₂ và thải # mL CO₂"); assert.ok(c > o); coX(q, c + " − " + o + " = " + (c - o), c - o + " : " + c + " = " + vn((c - o) / c) + " = " + vn(100 * (c - o) / c) + "%"); return (c - o) / c * 100; } },
  { id: "sh2", has: "một luống khoai sọ quang hợp tạo ra", right: (q) => { const [a, b] = so(q.q, "Mỗi giờ ban đêm, luống khoai dùng # g nếu trời mát, # g nếu trời nóng"), [h] = so(q.q, "Ngày và đêm đều dài # giờ"), [n_] = so(q.q, "Sau # ngày"); coX(q, b + " − " + a + " = " + (b - a), b - a + " · " + h + " · " + n_ + " = " + vn((b - a) * h * n_)); return (b - a) * h * n_ / 1000; } },
  { id: "sh2", has: "Bố định trồng xen ngô", essay: (q) => { coThang(q, "Chọn gừng: điểm bù ánh sáng thấp", "Ngô có điểm bù ánh sáng cao", "tỉa bớt cành cam", "bón phân, tưới nước đủ cho cả hai cây"); coX(q, "Nên trồng gừng", "Ngô có điểm bù cao", "Tỉa bớt cành cam", "bón phân và tưới đủ cho cả hai cây"); } },
  { id: "sh2", has: "thể tích khí trong phổi của bạn Minh", right: (q) => { const d = docPhoi(q.svg, "phổi"), [t, s] = ["Trước khi tập", "Sau một năm tập bơi"].map((k) => ({ f: d[k].nhip * 60 / d[k].giay, v: Math.round((d[k].cao - d[k].thap) * 100) / 100 })), [n1] = so(q.o[0], "Minh thở # nhịp mỗi phút"), [v2] = so(q.o[1], "Minh hít vào # L khí"); assert.ok(t.f === 18 && s.f === 14 && n1 === d["Trước khi tập"].nhip, "nhiễu: số nhịp trong 30 giây"); coX(q, "trong " + d["Trước khi tập"].giay + " giây có " + n1 + " nhịp nên một phút có " + t.f + " nhịp", "một phút có " + s.f + " nhịp", t.f + " · " + vn(t.v) + " = " + vn(t.f * t.v), s.f + " · " + vn(s.v) + " = " + vn(s.f * s.v));
    return y4(q, [/^Trước khi tập, lúc nghỉ Minh thở/, n1 === t.f], [/^Sau khi tập, mỗi nhịp thở Minh hít vào/, gan(v2, s.v)], [/^Sau khi tập, mỗi phút Minh hít vào ít khí hơn trước/, s.f * s.v < t.f * t.v], [/không khí Minh hít vào giàu O₂ hơn trước/, false]); } },
  { id: "sh2", has: "Khi nước chảy qua mang, cá lấy được", right: (q) => { const [n_] = so(q.q, "Một con cá cần # mg O₂ mỗi giờ"), [p] = so(q.q, "cá lấy được #% lượng O₂"), [a] = so(q.q, "mỗi lít nước ao chứa # mg O₂"), [b] = so(q.q, "hôm trời oi bức chỉ còn # mg"), L = (x) => n_ / (x * p / 100); coX(q, a + " · " + p + "% = " + vn(a * p / 100), n_ + " : " + vn(a * p / 100) + " = " + vn(L(a)), n_ + " : " + vn(b * p / 100) + " = " + vn(L(b)), vn(L(b)) + " − " + vn(L(a)) + " = " + vn(L(b) - L(a))); return L(b) - L(a); } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "Giá sữa tươi ở tỉnh K tăng từ", right: (q) => { const [a, b] = so(q.q, "tăng từ # lên # nghìn đồng một lít"), tang = b > a; assert.ok(tang && /chi phí nuôi bò và tiền lương của người dân vẫn như trước/.test(q.q)); return y4(q, [/^Người nuôi bò sữa có thêm động lực để mở rộng đàn/, tang], [/^Một số gia đình chuyển sang dùng sữa đậu nành/, tang], [/^Giá cao hơn khiến người dân tỉnh K muốn mua nhiều sữa tươi hơn/, !tang], [/lượng sữa bán ra đang vượt xa nhu cầu/, !tang]); } },
  { id: "kt1", has: "Hợp tác xã Tân Phú thu hoạch", right: (q) => { const [t] = so(q.q, "thu hoạch # tấn"), [g] = so(q.q, "để lại # tấn làm giống"), [k] = so(q.q, "cất # tấn vào kho"); coX(q, t + " − " + g + " − " + k + " = " + (t - g - k)); return t - g - k; } },
  { id: "kt1", has: "thị trường hoa ly ở một chợ", right: (q) => { const D = docThiTruong(q.svg, "hoa ly", ["S", "D₁", "D₂"]), S = D.S, [p1, p2] = ["D₁", "D₂"].map((k) => tron(giaBang(S, D[k]))), cung = tron(luongO(S, p1)), cau = tron(luongO(D["D₂"], p1)); assert.ok(S.k > 0 && D["D₁"].k < 0 && Math.abs(D["D₁"].k - D["D₂"].k) < 0.02 && D["D₂"].b > D["D₁"].b, "cung đi lên, hai đường cầu song song, cầu dịp Tết lớn hơn"); assert.ok(/đường S là cung, đường D₁ là cầu ngày thường, đường D₂ là cầu dịp Tết/.test(q.q));
    coX(q, "ở giá " + p1 + " nghìn đồng, lượng " + cung + " nghìn cành", cau + " − " + cung + " = " + (cau - cung), "tăng dần tới " + p2 + " nghìn đồng"); return cau - cung; } },
  { id: "kt1", has: "Khu đô thị Hoa Mai chỉ có một phòng tập", essay: (q) => { coThang(q, "nhiều lựa chọn nên giá khó giữ ở mức cao", "cạnh tranh để giành khách", "Một việc lành mạnh", "Thêm một việc lành mạnh nữa"); coX(q, "giá khó giữ như cũ và có xu hướng giảm", "cạnh tranh giành khách", "thay máy hỏng", "chia nhiều gói giá", "Không nói xấu"); } },
  { id: "kt1", has: "Nhận xét nào đúng về mức tăng này?", right: (q) => { const [p] = so(q.q, "giá cả ở nước N tăng #%"); coX(q, "dưới 10% một năm thì xếp vào mức vừa phải"); return motLuaChon(q, (o) => o.startsWith("Mức " + mucLamPhat(p) + ",")); } },
  { id: "kt1", has: "Ở nước Z, giá cả năm nay tăng", right: (q) => { const [p] = so(q.q, "giá cả năm nay tăng #%"), muc = mucLamPhat(p); coX(q, "tăng " + p + "% một năm đã là mức " + muc); assert.equal(so(q.o[3], "chưa tăng tới #%")[0], 1000); return y4(q, [/^Người dân muốn giữ nhiều tiền mặt hơn để phòng thân/, muc === "vừa phải"], [/^Mức sống của người làm công ăn lương giảm sút/, /tiền lương hầu như không đổi/.test(q.q)], [/^Nhiều nhà máy phải làm ít đi, thêm nhiều người có thể mất việc/, muc !== "vừa phải"], [/^Kinh tế nước Z vẫn được coi là ổn định/, muc === "vừa phải"]); } },
  { id: "kt1", has: "tính tiền mua cùng một giỏ hàng ở hai năm", right: (q) => { const B = docBang(q.svg, "giỏ hàng"), h = B.slice(1).map((r) => [+/\((\d+) (?:kg|quả)\)/.exec(r[0])[1], val(r[1]), val(r[2])]), [t1, t2] = [1, 2].map((j) => sum(h.map((r) => r[0] * r[j]))); assert.ok(B[0][1] === "Đơn giá 2024 (nghìn đồng)" && B[0][2] === "Đơn giá 2025 (nghìn đồng)" && /đơn giá là giá của 1 kg hoặc 1 quả/.test(q.q)); coX(q, h.map((r) => r[0] + " · " + vn(r[1])).join(" + ") + " = " + vn(t1), h.map((r) => r[0] + " · " + vn(r[2])).join(" + ") + " = " + vn(t2), "(" + vn(t2) + " − " + vn(t1) + ") : " + vn(t1) + " = " + vn((t2 - t1) / t1) + " = " + vn((t2 - t1) / t1 * 100) + "%"); return (t2 - t1) / t1 * 100; } },
  { id: "kt1", has: "một trang tìm việc trực tuyến ở tỉnh L", right: (q) => { const [tim, cho] = so(q.q, "có # người đăng tìm việc và # chỗ cần tuyển"), [nhan] = so(q.q, "# người được nhận"); coX(q, vn(cho) + " − " + vn(nhan) + " = " + vn(cho - nhan), vn(nhan) + " : " + vn(tim) + " = " + vn(100 * nhan / tim) + "%"); return y4(q, [/chỗ chưa tuyển được người/, so(q.o[0], "vẫn còn # chỗ")[0] === cho - nhan], [/^Hơn một nửa số người đăng tìm việc đã được nhận/, nhan > tim / 2], [/nên xem các chỗ còn trống đòi hỏi kĩ năng gì để học thêm/, true], [/yêu cầu của hai bên chưa khớp nhau/, cho > nhan && tim > nhan]); } },
  { id: "kt1", has: "Anh Nam được hai nơi nhận vào làm", right: (q) => { const B = docBang(q.svg, "hai công ty"), con = (j) => val(B[1][j]) - sum(B.slice(2).map((r) => val(r[j]))), [a, b] = [con(1), con(2)]; assert.deepEqual([B[0].slice(1), B[1][0]], [["Công ty A", "Công ty B"], "Tiền lương"]); coX(q, "= " + vn(a) + " (nghìn đồng). Công ty B", "= " + vn(b) + " (nghìn đồng). Công ty B hơn", vn(b) + " − " + vn(a) + " = " + vn(b - a), "chênh tới " + vn(val(B[1][2]) - val(B[1][1]))); return Math.abs(b - a); } },
  { id: "kt1", has: "mua máy để mở tiệm in áo", right: (q) => { const [v] = so(q.q, "bỏ ra # triệu đồng mua máy"), [t] = so(q.q, "tiệm thu được # triệu đồng"), [c] = so(q.q, "chi # triệu đồng"); coX(q, t + " − " + c + " = " + (t - c), v + " : " + (t - c) + " = " + v / (t - c)); return v / (t - c); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "Khu sinh thái S bán vé", right: (q) => { const [g1, k1] = so(q.q, "bán vé # nghìn đồng vào ngày thường, mỗi ngày khoảng # khách"), [g2, k2] = so(q.q, "cuối tuần vé # nghìn đồng mà vẫn kín chỗ với # khách"); assert.ok(g2 > g1 && k2 > k1); return y4(q, [/^Cuối tuần đông khách hơn là vì giá vé cao hơn/, false], [/^Nhu cầu đi chơi tăng mạnh vào cuối tuần giúp khu sinh thái bán được vé giá cao/, true], [/^Giảm giá vé ngày thường là cách kéo bớt khách cuối tuần sang ngày thường/, true], [/nên đi ngày thường để được giá tốt hơn/, g1 < g2]); } },
  { id: "kt2", has: "Quán của chị Lam bán mỗi ngày", right: (q) => { const [n1, p1, c] = so(q.q, "bán mỗi ngày # cốc trà trái cây với giá # nghìn đồng, mỗi cốc tốn # nghìn đồng nguyên liệu"), [p2, n2] = so(q.q, "Khi hạ giá còn # nghìn đồng, mỗi ngày quán bán được # cốc"), [l1, l2] = [n1 * (p1 - c), n2 * (p2 - c)]; coX(q, `${n1} · (${p1} − ${c}) = ${vn(l1)}`, `${n2} · (${p2} − ${c}) = ${vn(l2)}`, vn(l2) + " − " + vn(l1) + " = " + vn(l2 - l1)); return l2 - l1; } },
  { id: "kt2", has: "tỉ lệ lạm phát của hai nước A và B", right: (q) => { const [A, B] = ["acc", "bad"].map((m) => docDay(q.svg, "lạm phát hai nước", m)), nam = Object.keys(A).map(Number), nhip = (D) => Math.max(...Object.values(D)) - Math.min(...Object.values(D)); xong(q.svg, "lạm phát hai nước"); ["Nước A", "Nước B"].forEach((s, i) => assert.equal(texts(q.svg).find((t) => t.t === s).fill, ["acc", "bad"][i], "nhãn " + s + " cùng màu với đường"));
    assert.ok(nam.length === 5 && nam.join() === Object.keys(B).join() && nam[4] - nam[0] === 4, "năm năm liền"); const [n1, n2, n3] = q.o.slice(0, 3).map((o) => +/[Nn]ăm (20\d\d)/.exec(o)[1]), [l] = so(q.o[1], "người lao động ở nước B được tăng lương #%"); assert.ok(B[n1] > A[n1]); coX(q, "giá tăng " + B[n2] + "% trong khi lương chỉ tăng " + l + "%", "tỉ lệ còn " + B[n3] + "%", "khoảng " + Math.min(...Object.values(A)) + " – " + Math.max(...Object.values(A)) + "%");
    return y4(q, [/^Biểu đồ cho thấy năm 2022, hàng hoá ở nước B đắt hơn ở nước A/, false], [/đời sống vẫn khó khăn hơn năm trước/, B[n2] > l], [/nước B đã hết lạm phát/, B[n3] <= 0], [/doanh nghiệp dễ tính toán hơn ở nước A/, nhip(A) < nhip(B)]); } },
  { id: "kt2", has: "nghìn người thuộc lực lượng lao động", right: (q) => { const [L] = so(q.q, "Tỉnh K có # nghìn người thuộc lực lượng lao động"), [a] = so(q.q, "#% trong số đó đang thất nghiệp"), [b] = so(q.q, "tỉ lệ thất nghiệp còn #%"); coX(q, L + " · " + a + "% = " + L * a / 100, L + " · " + b + "% = " + L * b / 100, L * a / 100 + " − " + L * b / 100 + " = " + L * (a - b) / 100); return L * a / 100 - L * b / 100; } },
  { id: "kt2", has: "sống bằng nghề gánh hàng thuê mất việc", essay: (q) => { coThang(q, "cáp treo, một công nghệ mới, thay thế nghề gánh hàng thuê (thất nghiệp cơ cấu)", "đòi hỏi kĩ năng họ chưa có", "Một việc người mất việc nên làm", "Một việc xã nên làm"); coX(q, "không còn ai thuê gánh", "đó là thất nghiệp cơ cấu", "chưa được học", "học một lớp ngắn ngày", "cùng khu du lịch tổ chức dạy nghề"); } },
  { id: "kt2", has: "số người làm việc ở ba khu vực kinh tế của tỉnh T", right: (q) => { const D = docNghe(q.svg, "ba khu vực"), [N, C, V] = ["Nông nghiệp", "Công nghiệp", "Dịch vụ"].map((k) => [D[k]["Năm 2015"], D[k]["Năm 2025"]]), tang = (x) => x[1] > x[0]; coX(q, "từ " + N[0] + " xuống " + N[1] + " nghìn người", V[1] + " : " + V[0] + " = " + V[1] / V[0], "chỉ còn " + N[1] + " nghìn người, ít hơn công nghiệp (" + C[1] + ") và dịch vụ (" + V[1] + ")");
    return y4(q, [/chuyển dần sang công nghiệp và dịch vụ/, !tang(N) && tang(C) && tang(V)], [/^Số lao động làm dịch vụ năm 2025 gấp đôi năm 2015/, V[1] === 2 * V[0]], [/^Năm 2025, nông nghiệp vẫn là khu vực có nhiều người làm việc nhất/, N[1] > Math.max(C[1], V[1])], [/có thêm cơ hội tìm việc so với trước/, tang(C) && tang(V)]); } },
  { id: "kt2", has: "Nhà máy P có 400 công nhân", right: (q) => { const [a] = so(q.q, "Nhà máy P có # công nhân"), [b] = so(q.q, "nhà máy cần # công nhân"), [p] = so(q.q, "dự kiến có #% số công nhân hiện có nghỉ việc"), nghi = a * p / 100; coX(q, a + " · " + p + "% = " + nghi, a + " − " + nghi + " = " + (a - nghi), b + " − " + (a - nghi) + " = " + (b - a + nghi)); return b - (a - nghi); } },
  { id: "kt2", has: "bán hàng ở hội chợ xuân của trường", right: (q) => { const [v] = so(q.q, "Nhóm của Hà có # nghìn đồng"), D = docBang(q.svg, "bốn ý tưởng").slice(1).map((r) => ({ t: r[0], von: val(r[1]), lai: val(r[2]) - val(r[1]), thu: val(r[2]) })), du = D.filter((d) => d.von <= v), tot = lonNhat(du, (d) => d.lai); assert.ok(thuSoKhac || (du.length === 2 && lonNhat(D, (d) => d.lai) !== tot), "ý tưởng lãi nhất nói chung vượt số vốn");
    // vốn không đủ làm hai lượt một ý tưởng hay làm cả hai ý tưởng
    if (!thuSoKhac) { assert.ok(du.every((d) => 2 * d.von > v) && sum(du.map((d) => d.von)) > v, "chỉ làm được một ý tưởng, một lượt"); D.filter((d) => d.von > v).forEach((d) => assert.ok(thuong(q.x).includes(thuong(d.t) + " cần " + vn(d.von)), "lời giải nêu vốn của " + d.t)); } du.forEach((d) => coX(q, vn(d.thu) + " − " + vn(d.von) + " = " + vn(d.lai))); return motLuaChon(q, (o) => o === tot.t); } }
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
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(y.length >= 2 && q.x.startsWith("a) ") && y.every((k) => q.x.includes(k + ") ")), "bài gợi ý đủ các ý " + y);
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
// bộ đọc hình bắt được hình cố ý vẽ sai; đổi số liệu của đề thì đáp án tính được đổi theo
{
  const cau = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), hinh = (has) => cau(has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => { [a, b].forEach((x) => assert.ok(s.includes(">" + x + "<"), "hình thử không có nhãn “" + x + "”")); return s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<"); };
  const kk = hinh("ở hai mặt lá của ba loài"), nd = hinh("suốt một ngày đêm"), nt = hinh("Trồng ở nhiệt độ nào"), ph = hinh("hai enzyme P và Q"), cy = hinh("một cây khoai lang"), ngo = hinh("năng suất ngô"), co = hinh("theo nồng độ CO₂"), po = hinh("phổi của bạn Minh"), hl = hinh("thị trường hoa ly"), lp = hinh("lạm phát của hai nước"), ld = hinh("ba khu vực kinh tế"), yt = hinh("hội chợ xuân"), gh = hinh("cùng một giỏ hàng");
  assert.equal(docBang(doiNhan(kk, "460", "410"), "thử")[1][2], "460"); assert.ok(tai(docDuong(doiNhan(nd, "Cây P", "Cây Q"), "thử", ["Cây P", "Cây Q"])["Cây P"], 2) > 5); assert.throws(() => docDuong(doi(nt, ">20<", ">22<"), "thử", ["Quang hợp", "Hô hấp"]), /cách đều/);
  assert.throws(() => docDuong(doi(ph, ' fill="bad">Q', ' fill="acc">Q'), "thử", ["P", "Q"]), /cùng màu/); assert.equal(docCay(doiNhan(cy, "(1)", "(3)"), "thử")["(1)"], "lá → không khí"); assert.throws(() => docCot(doi(ngo, ">5,8<", ">8,5<"), "thử"), /đúng tỉ lệ/);
  assert.throws(() => docDuong(doi(co, ">chiếu sáng yếu<", ">chiếu sáng rất yếu<"), "thử", ["chiếu sáng mạnh", "chiếu sáng yếu"]), /có nhãn/); assert.equal(docPhoi(doiNhan(po, "Trước khi tập", "Sau một năm tập bơi"), "thử")["Trước khi tập"].nhip, 7); assert.throws(() => docPhoi(doi(po, ">2,4<", ">2,3<"), "thử"), /cách đều/);
  assert.equal(tron(giaBang(docThiTruong(doiNhan(hl, "S", "D₁"), "thử", ["S", "D₁", "D₂"])["D₁"], docThiTruong(hl, "thử", ["S", "D₁", "D₂"])["D₂"])), 30); assert.throws(() => docDay(doi(lp, ">22<", ">12<"), "thử", "bad"), /số ghi/); assert.throws(() => docNghe(doi(ld, ">180<", ">280<"), "thử"), /đúng tỉ lệ/);
  assert.equal(docBang(doi(yt, ">1 200<", ">1 600<"), "thử")[3][1], "1 600"); assert.throws(() => chuHinh(doi(gh, "Trứng (60 quả)", "Trứng gà loại một, hộp mười quả, mua trong cả tháng (60 quả)"), "thử"), /tràn/);
  const tinh = (has, a, b) => { const q = cau(has), c = CHECKS.find((x) => q.q.includes(x.has)); assert.ok(q.q.includes(a), a); thuSoKhac = true; try { return c.right(Object.assign({}, q, { q: q.q.replace(a, b) })); } finally { thuSoKhac = false; } };
  [["được bọc kín bằng nylon", "là 24 dm²", "là 18 dm²", 2], ["Coi con X dẹt", "dày 0,2 cm", "dày 0,5 cm", 2.5], ["cây kê dùng hết", "được 95 m³", "được 100 m³", 40], ["Một mẻ thóc đang nảy mầm", "thải 60 mL", "thải 54 mL", 50], ["Khi nước chảy qua mang", "chỉ còn 3 mg", "chỉ còn 4 mg", 21], ["một cây phượng to", "120 kg nước", "150 kg nước", 40], ["một luống khoai sọ", "25 g nếu trời nóng", "20 g nếu trời nóng", 3.6],
    ["Tân Phú thu hoạch", "cất 12 tấn", "cất 20 tấn", 35], ["Quán của chị Lam", "được 195 cốc", "được 180 cốc", 0], ["thuộc lực lượng lao động", "còn 4%", "còn 3%", 15], ["Nhà máy P có 400 công nhân", "có 8%", "có 10%", 140], ["mở tiệm in áo", "chi 17 triệu đồng", "chi 15 triệu đồng", 6]].forEach(([has, a, b, kq]) => assert.ok(gan(tinh(has, a, b), kq), "đổi “" + a + "” thành “" + b + "” ở câu “" + has + "”: tính được " + tinh(has, a, b)));
  assert.equal(tinh("Nhận xét nào đúng về mức tăng này?", "tăng 4%", "tăng 24%").split(",")[0], "Mức phi mã"); assert.equal(tinh("hội chợ xuân của trường", "có 1 500 nghìn", "có 1 000 nghìn"), "Thiệp vẽ tay");
}

/* ---------- câu khái niệm nhiều lựa chọn (không có phép tính, không có hình) ----------
   [đề, đoạn chữ của đề, đáp án đúng, cụm chữ của sách in năm 2026 làm căn cứ]. Câu nào của hai kho cũng khớp đúng một mục CHECKS hoặc đúng một
   dòng ở bảng này; có OnUp-Book thì mọi cụm chữ phải có trong chữ OCR của đúng cuốn (so bỏ dấu, ở phần so sách bên dưới). Câu suy luận thì cụm
   chữ là ý của sách dùng để suy ra đáp án. */
const KHAI_NIEM = [
  ["sh1", "gan người nối nhiều phân tử glucose lại thành glycogen", "Đồng hoá, tích luỹ năng lượng", ["Quá trình đồng hoá tổng hợp chất hữu cơ phức tạp từ các chất đơn", "kèm theo tích luỹ năng lượng trong các liên kết hoá học"]],
  ["sh1", "Đầu vòi đang nằm ở đâu trong thân cây?", "Ống rây", ["Mạch rây (phloem) cấu tạo từ các tế bào ống rây và tế bào kèm", "Dịch mạch rây có thành phần chính là đường sucrose"]],
  ["sh1", "Rong đuôi chó không có rễ", "Biểu bì khắp thân, lá", ["trường nước qua tế bào biểu bì của hầu hết các cơ quan"]],
  ["sh1", "Vườn dong riềng lá xanh tốt nhưng củ nhỏ", "Potassium", ["tham gia thúc đẩy quá trình vận chuyển sản phẩm quang hợp về cơ quan dự trữ"]],
  ["sh1", "Xếp dây tơ hồng vào nhóm nào là đúng?", "Dị dưỡng, vì dùng chất hữu cơ có sẵn", ["Dị dưỡng là phương thức sinh vật lấy chất hữu cơ trực tiếp từ sinh vật tự dưỡng"]],
  ["sh1", "Cắt lại cuống hoa hồng ngay trong chậu nước", "Dòng nước trong mạch không bị bọt khí làm đứt", ["có thể làm ngắt quãng dòng nước vận chuyển trong thân"]],
  ["sh1", "cây gắn NH₄⁺ vào glutamic acid để tạo thành glutamine", "Bớt độc cho tế bào và để dành được nitrogen", ["giúp giải độc cho tế bào khi lượng", "đồng thời là cơ chế dự trữ ammonium cho tế bào thực vật"]],
  ["sh1", "Ươm hai lô thông con", "Đất rừng có nấm sống cùng rễ, giúp cây hút nước, khoáng tốt hơn", ["chúng đặc biệt phát triển ở thông", "Nấm rễ hỗ trợ thực vật hấp thụ nước và chất khoáng"]],
  ["sh1", "nhóm sắc tố nào tạo nên màu vàng của lá?", "Carotenoid", ["Carotenoid là nhóm sắc tố tạo nên màu vàng, đỏ, cam của lá"]],
  ["sh1", "Trong chu trình Calvin ở lá lúa", "RuBP", ["Ribulose 1,5 biphosphate (RuBP) là chất nhận"]],
  ["sh1", "chu trình Krebs diễn ra ở đâu trong tế bào rễ?", "Chất nền của ti thể", ["Chu trình Krebs diễn ra trong chất nền của ti thể"]],
  ["sh1", "Trong khối lượng khô của một cây lúa", "90 – 95%", ["do quang hợp tạo ra chiếm tới 90 - 95% tổng số chất khô của thực vật"]],
  ["sh1", "Kết luận nào đúng về hô hấp của lá lúc đó?", "Lá vẫn hô hấp, lục lạp dùng ngay CO₂ sinh ra", ["Hô hấp tạo ra năng lượng để duy trì nhiệt độ cho cơ thể và sử dụng cho các hoạt động sống của cây"]],
  ["sh1", "ruộng lúa lại quang hợp yếu hơn lúc 10 giờ sáng", "Khí khổng khép bớt nên CO₂ vào lá ít đi", ["hạn, khí khổng đóng một phần để tránh mất nước khiến nồng độ"]],
  ["sh1", "chỉ đúng bằng điểm bù ánh sáng của cây", "Yếu dần, vì mỗi đêm phần dự trữ lại vơi đi", ["mà tại đó cường độ quang hợp bằng cường"]],
  ["sh1", "đi qua lớp tế bào niêm mạc để vào máu", "Hấp thụ", ["lấy thức ăn, tiêu hoá thức ăn, hấp thụ chất dinh"]],
  ["sh1", "Loài nào sau đây cũng thông khí theo kiểu này?", "Thằn lằn", ["Bò sát, Chim và Thú thông khí nhờ áp suất âm"]],
  ["sh2", "Cơ thể liền tiết thêm một loại hormone", "Điều hoà", ["luôn được điều chỉnh phù hợp với nhu cầu của cơ thể", "hormone và hệ thần kinh ở động vật"]],
  ["sh2", "các tế bào của mạch gỗ ở trạng thái nào?", "Đã chết, chỉ còn phần thành cứng và rỗng ruột", ["là các tế bào chết, chỉ còn lại thành tế bào đã thấm lignin"]],
  ["sh2", "Rễ ngô hút nitrogen từ đất ở dạng nào?", "NH₄⁺ và NO₃⁻", ["sau khi được cây hấp thụ sẽ được biến đổi thành nitrogen", "có thể sử dụng trực tiếp nitrogen tự do"]],
  ["sh2", "nốt sần cố định N₂ rất kém, việc khử nitrate trong cây cũng chậm lại", "Molybdenum", ["Tham gia vào quá trình dinh dưỡng nitrogen ở thực vật như cố", "quá trình khử nitrate"]],
  ["sh2", "Bèo tây phủ kín mặt ao", "Cung cấp thức ăn và O₂", ["đảm bảo cho hoạt động sống của hầu hết sinh vật", "Cung cấp thức ăn, nơi ở và nơi sinh sản cho động vật"]],
  ["sh2", "tưới luống rau bằng nước giếng khoan rất lạnh", "Rễ gặp lạnh hút nước chậm, trong khi lá vẫn thoát nước mạnh", ["ảnh hưởng của nhiệt độ thấp đến khả năng hút nước"]],
  ["sh2", "Cắt ngang thân một cây cà chua sát gốc", "Dâng chậm rồi ngừng, vì rễ không bơm được ion để hút nước", ["vai trò của áp suất rễ như hiện tượng rỉ nhựa khi cắt ngang thân cây"]],
  ["sh2", "là sản phẩm quang hợp chung của cả ba nhóm cây", "G3P", ["Glyceraldehyde 3 phosphate (G3P) là sản phẩm quang hợp ở các nhóm thực vật"]],
  ["sh2", "Dù đất đang thoáng khí hay ngập nước", "Đường phân", ["Hai con đường hô hấp hiếu khí và lên men có chung giai đoạn đường phân"]],
  ["sh2", "Bộ phận nào dưới đây của cây đang hô hấp mạnh nhất?", "Nụ hoa đang hé nở", ["như hạt đang nảy mầm, cây đang ra hoa, tạo quả"]],
  ["sh2", "Năng lượng trong than đá ban đầu do đâu mà có?", "Ánh sáng mặt trời mà cây đã thu nhận", ["biến đổi quang năng thành hoá năng"]],
  ["sh2", "hô hấp còn giúp hạt vừng đang lớn biến đường thành dầu", "Tạo ra chất trung gian làm nguyên liệu tổng hợp", ["Hô hấp tạo ra các sản phẩm trung gian", "đường 3 carbon, pyruvate"]],
  ["sh2", "Một xưởng trồng rau dưới đèn LED", "Tăng phần ánh sáng xanh tím", ["Ánh sáng xanh tím kích thích sự tổng hợp các amino acid, protein"]],
  ["sh2", "Máu chở O₂ tới bắp chân", "Trao đổi khí ở mô", ["Trao đổi khí ở mô"]],
  ["sh2", "Sán lông thuộc ngành Giun dẹp", "Lỗ miệng", ["Túi tiêu hoá có ở động vật thuộc ngành Ruột khoang, Giun dẹp", "đi qua miệng ra ngoài"]],
  ["kt1", "Ba hiệu sách trên phố Lê Lợi", "Thu được nhiều lợi ích nhất cho mình", ["qua đó thu được lợi ích tối đa"]],
  ["kt1", "Một cơ sở bán dầu gội trong chai", "Chỉ dẫn gây nhầm lẫn", ["chỉ dẫn gây nhầm lẫn, gièm pha, gây rối loạn doanh nghiệp khác"]],
  ["kt1", "công nhân khu công nghiệp được thưởng hai tháng lương", "Thu nhập của người tiêu dùng", ["nhập, thị hiếu, sở thích của người tiêu dùng"]],
  ["kt1", "Nghe tin giá hồ tiêu sắp tăng", "Kì vọng của người bán về giá", ["kì vọng của chủ thể sản xuất kinh doanh"]],
  ["kt1", "siêu thị còn tồn rất nhiều quạt điện", "Mua lúc này, vì quạt đang thừa nên giá thấp", ["nên mua hàng hoá, dịch vụ khi cung lớn hơn cầu, giá giảm"]],
  ["kt1", "Thông tin nào dưới đây cho thấy nước M đang có lạm phát?", "Gần như thứ gì cũng đắt lên suốt nhiều tháng", ["Lạm phát là sự tăng mức giá chung các hàng hoá, dịch vụ của nền kinh", "một cách liên tục trong một thời gian nhất định"]],
  ["kt1", "Chị Thoa đã gửi hơn hai mươi bộ hồ sơ", "Thất nghiệp không tự nguyện, vì chị sẵn sàng đi làm", ["Thất nghiệp không tự nguyện: xảy ra khi người lao động mong muốn đi làm"]],
  ["kt1", "Vì sao ngân sách nhà nước của K cũng bị thiếu hụt?", "Thu thuế ít đi mà chi hỗ trợ người mất việc nhiều lên", ["ngân sách nhà nước suy giảm", "Thực hiện chính sách an sinh xã hội"]],
  ["kt1", "Cách chi tiêu nào vừa giúp gia đình xoay xở được", "Ưu tiên khoản thiết yếu, lùi khoản chưa cần", ["tăng cường quản lí thị trường chống đầu cơ tích trữ hàng hoá"]],
  ["kt1", "Bạn Hùng là sinh viên", "Việc làm bán thời gian", ["việc làm không chính thức (việc làm bán thời gian)"]],
  ["kt1", "Ví dụ này cho thấy xu hướng tuyển dụng nào?", "Thêm nhiều việc làm qua nền tảng công nghệ", ["Gia tăng số lượng lao động trên các nền tảng công nghệ"]],
  ["kt1", "Trường nghề Q xem các nơi trong tỉnh", "Cung và cầu lao động khớp nhau hơn", ["tăng cường đào tạo ngắn hạn, dài hạn cho người lao động để đáp ứng nguồn cung của doanh nghiệp"]],
  ["kt1", "Việc nhẹ tại nhà, lương 30 triệu đồng một tháng", "Không nộp tiền, nhờ người lớn kiểm tra lại tin này", ["để cung cấp thông tin cụ thể về doanh nghiệp, nhu cầu, mức lương tuyển dụng"]],
  ["kt1", "Anh Tài mở tiệm sửa xe đạp điện", "Năng lực chuyên môn", ["Năng lực chuyên môn: có kiến thức về chuyên môn ngành đang kinh doanh"]],
  ["kt1", "Chị Yến định mở quán kem ở vùng núi lạnh", "Thời điểm bắt đầu bán kem", ["có tính cơ hội khi thời điểm kinh doanh phù hợp"]],
  ["kt2", "Ban tổ chức chỉ bán 200 vé xem trận chung kết", "Những người mua với nhau", ["Cạnh tranh kinh tế là sự tranh đua giữa các chủ thể kinh tế"]],
  ["kt2", "Ông Lực đã cạnh tranh không lành mạnh bằng cách nào?", "Gây rối chỗ bán hàng của đối thủ", ["gây rối loạn doanh nghiệp khác"]],
  ["kt2", "số trại nuôi ốc nhồi ở xã B tăng", "Số lượng người cung ứng", ["số lượng chủ thể tham gia cung ứng"]],
  ["kt2", "Trường hợp nào dưới đây tạo thành cầu về xe máy điện?", "Chị Hoa có đủ tiền và muốn mua chiếc xe giá 18 triệu đồng", ["Cầu là lượng hàng hoá, dịch vụ mà người tiêu dùng sẵn sàng mua với một mức giá nhất định"]],
  ["kt2", "xưởng may Đại Phát chuyển hai dây chuyền", "Cầu quyết định nên làm ra hàng gì, bao nhiêu", ["Cầu xác định khối lượng, cơ cấu của cung"]],
  ["kt2", "vải chín rộ cùng lúc", "Đem bớt vải đi sấy, đóng hộp để bán dần", ["khi cung lớn hơn cầu sẽ dẫn đến giá giảm"]],
  ["kt2", "khách tới làng N mua nón lá", "Làm thêm cho dịp lễ, xem sức mua sau đó rồi mới mở rộng", ["khi cung nhỏ hơn cầu, giá tăng thì mở rộng sản xuất"]],
  ["kt2", "Vì sao nước P bị lạm phát?", "Tổng cầu tăng cao", ["do có yếu tố tác động làm tổng cầu tăng cao nhưng tổng cung không thay đổi"]],
  ["kt2", "Mức thất nghiệp bình thường, luôn tồn tại như vậy gọi là", "thất nghiệp tự nhiên", ["Thất nghiệp tự nhiên: biểu thị mức thất nghiệp bình thường mà nền kinh tế phải chịu, luôn tồn tại trong xã hội"]],
  ["kt2", "Biện pháp nào dưới đây giúp Nhà nước kiềm chế lạm phát?", "Tăng lãi suất, giảm mức cung tiền", ["tăng lãi suất, giảm mức cung tiền, cắt giảm chi tiêu công"]],
  ["kt2", "Anh Hưng, kĩ sư phần mềm", "Kiến thức, tay nghề bị mai một dần", ["ảnh hưởng đến kiến thức chuyên môn, nghề nghiệp"]],
  ["kt2", "tỉnh H có 4 500 người đang tìm việc", "Cung về lao động", ["người bán sức lao động (người lao động làm thuê)"]],
  ["kt2", "Hoạt động nào dưới đây diễn ra trên thị trường việc làm?", "Công ty đăng tin tuyển người lên trang tuyển dụng của tỉnh", ["các thông tin tuyển dụng trên các phương tiện thông tin đại chúng"]],
  ["kt2", "tiền công thuê người làm đồng ở xã M", "Nhiều nhà cùng lúc cần thuê người", ["Thị trường lao động được cấu thành bởi ba yếu tố: cung, cầu và giá cả sức lao động"]],
  ["kt2", "chị Mỷ dệt thổ cẩm giỏi", "Lập tổ dệt, bán hàng cho khách và bán qua mạng", ["hỗ trợ người lao động tự tạo việc làm"]],
  ["kt2", "Định bán đồ ăn sáng, chị Nga hỏi chuyện", "Đối tượng và nhu cầu của khách", ["Xác định được đối tượng khách hàng là ai, họ có nhu cầu gì"]],
  ["kt2", "Anh em nhà Long mở quán ăn", "Năng lực lãnh đạo", ["Năng lực lãnh đạo: định hướng chiến lược, năng động, sáng tạo, nắm bắt cơ hội kinh doanh"]]
];
{
  const dem = new Map(KHAI_NIEM.map((k) => [k, 0]));
  MON.flatMap((m) => m.kho).forEach((q) => {
    const at = ten.get(q) + ": " + q.q.slice(0, 50), d = KHAI_NIEM.filter((k) => ten.get(q).startsWith(k[0] + "#") && q.q.includes(k[1])); d.forEach((k) => dem.set(k, dem.get(k) + 1));
    assert.equal(d.length, daKiem.has(q) ? 0 : 1, at + ": câu cần đúng một mục CHECKS hoặc một dòng KHAI_NIEM"); if (!d.length) return;
    assert.equal(q.type, "mc", at); assert.strictEqual(q.o[0], d[0][2], at + ": đáp án khác bảng KHAI_NIEM");
  });
  dem.forEach((v, k) => assert.equal(v, 1, "dòng KHAI_NIEM khớp đúng một câu: " + k[1]));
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
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s.replace(/ (?:\((?:triệu đồng|nghìn đồng|nghìn cành|nghìn người|người|chỗ|tấn|tháng|lần|kg|kJ|giờ|mg|mL|m³|cm²|cm³|tấn\/ha|L|g)\)|triệu đồng|nghìn đồng|kg|mg|mL|lần|g)(?=[ ,.;)]|$)/gu, ""), ten.get(q)); })));
assert.ok(soPhep >= 30, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["324 : 4 = 80", "8 · 25% = 1,5", "1 080 : 130 ≈ 8,4"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
/* Mọi số viết trong lời giải phải có nguồn: có trong đề bài, lựa chọn, đáp số, số ghi ở hình, là kết quả viết sau dấu “=”, “≈” của lời giải
   (đã tính lại ở trên), có trong cụm CHECKS đã so với số tính được, đọc được từ đồ thị (coX), hay là số của kiến thức ghi ở HANG: RuBP có 5
   carbon, CO₂ tới 0,2% thì cây có thể chết, đường 3 carbon, không khí có 21% O₂, tỉ lệ thất nghiệp không về 0. */
const HANG = { "sh1#13": [5], "sh2#16": [0.2], "sh2#17": [3], "sh2#24": [21], "kt2#11": [0] };
{
  const soCua = (s) => [...String(s).matchAll(new RegExp("(?<![\\d,])" + NUM.replace("[−-]?", "") + "(?![\\d])", "gu"))].map((x) => val(x[0])), thieu = [];
  MON.forEach((m) => m.kho.filter((q) => q.type !== "essay").forEach((q) => {
    const co = new Set([q.q].concat(q.o || [], soCoX.get(q) || [], q.svg ? texts(q.svg).map((t) => t.t) : []).flatMap(soCua).concat(q.type === "num" ? [q.ans] : [], [...q.x.matchAll(new RegExp("[=≈] (" + NUM + ")", "gu"))].map((x) => val(x[1])), HANG[ten.get(q)] || []));
    [...new Set(soCua(q.x.replace(/[Nn]ăm 20\d\d/g, "")))].filter((v) => !co.has(v)).forEach((v) => thieu.push(ten.get(q) + ": " + vn(v)));
  }));
  assert.deepEqual(thieu, [], "số trong lời giải không rõ nguồn");
}
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm 2025 viết liền)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/(?<=[Nn]ăm )20\d\d(?!\d)/gu, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|(?<!q)[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // công thức viết bằng chữ số dưới dòng (CO₂, O₂, N₂), điện tích ở trên (NH₄⁺, NO₃⁻); m², cm², dm², mm² viết bằng chữ số trên
    assert.ok(!/(?<![\p{L}\d])(?:CO|O|N|C|H)\d|NH4|NO3|(?<![\p{L}\d])(?:[cdm]?m)[23](?!\d)|\^/u.test(s), at + ": công thức, đơn vị cần chữ số dưới dòng, trên dòng: " + s);
  });
  if (q.type === "num") assert.ok(!q.unit || q.unit.length <= 16, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (DNA, enzyme, amino acid, lysosome…; không dùng cách viết cũ)
SH.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/(?<![\p{L}])(?:ADN|ARN|axit|a-xít|enzim|en-zim|glucôzơ|glucozơ|glicôgen|glicogen|prôtêin|prô-tê-in|hêmôglôbin|hoocmôn|hoocmon|hoóc môn|vắc-xin|vắc xin|vacxin|nơron|nơ-ron|xináp|ôxi|ôxy|oxi|cacbonic|cacbon|hiđrô|nitơ|magiê|magie|canxi|(?<!phân )kali|photpho|phốt pho|lizôzim|lizozim|amilaza|lipaza|nitrat|nitrit|urê|carôten|caroten|xantôphin|khí khẩu|lục diệp|máu đen|hồng huyết cầu|bạch huyết cầu|bệnh tiểu đường|tháo đường type|NADP)(?![\p{L}\d⁺])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s)));
/* GDKT&PL: không ghi số điều luật, mức phạt, tên luật; không cấp huyện, quận, tên cơ quan cũ; giá, lương tính bằng nghìn đồng, triệu đồng (không
   viết tắt “k”, “tr”) */
KT.kho.forEach((q) => {
  const at = ten.get(q) + ": ", hinh = q.svg ? texts(q.svg).map((t) => t.t).join(" | ") : "";
  chu(q).concat(hinh).forEach((s) => {
    assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|tù (?:từ )?\d|(?<![\p{L}])(?:Bộ luật|Luật|Nghị định|Thông tư) \p{Lu}/u.test(s), at + "không ghi số điều luật, mức phạt, tên luật: " + s);
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch|UBND|HĐND|Ủy ban|chứng minh nhân dân/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
    assert.ok(!/\d ?(?:k|tr|đ|VND|VNĐ)(?![\p{L}])/u.test(s), at + "đơn vị tiền viết đủ chữ: " + s);
  });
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
  // đúng chữ các chủ đề đầu của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  assert.deepEqual(Object.keys(m.ck1M).slice(0, CHU_DE.length), CHU_DE, m.ma + ": chữ chủ đề như kho cuối kì I");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động khi tính cả kho cuối kì I (đề “Ôn chủ đề” rút 10 câu, chung hai kho)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(m.kho.concat(m.ck1).filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.replace(/“[^”]*”/g, "“”").split(/(?<=\.) /).length <= 3 && note.length <= 400, id + ": lời dặn một đến ba câu");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  assert.ok(!m.pool.note, m.ma + ": đề ngẫu nhiên không có câu riêng thì không ghi lời dặn vào file");
  // chủ đề đúng mục lục (README của cuốn ở OnUp-Book): tên chương (Sinh học), chủ đề của sách (GDKT&PL), hay tên rút gọn (RUT_GON) mà mọi chữ đều
  // có trong tên các bài
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên các bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, chuong]) => {
      if (chuong) {
        const v = md.indexOf(chuong); assert.ok(v >= 0, m.ma + ": “" + chuong + "” có trong mục lục");
        assert.ok(chuong.replace(/\*/g, "").toLowerCase().endsWith((m.RUT_GON[t] || t).toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chủ đề của sách");
        // tìm tên bài từ chỗ tên chương, chủ đề trở đi (bảng cập nhật đầu README cũng nhắc số bài)
        b.forEach((k) => { const i = v + md.slice(v).search(new RegExp("Bài " + k + "[.:] ")); assert.ok(i > v && !/\*\*Chương \d+\.|Chủ đề \d+:/.test(md.slice(v + chuong.length, i)), m.ma + ": Bài " + k + " thuộc " + chuong); });
      } else assert.equal(m.RUT_GON[t] || t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id), d = (t) => qs.filter((q) => q.type === t).length; assert.ok(d("tf4") >= 3 && d("num") >= 3 && d("essay") === 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận"); });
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl11-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 7-khtn.js,
   8-khtn.js, 10-sinhhoc.js, 10-ktpl.js, 12-sinhhoc.js, 12-ktpl.js (cả câu “Lớp 11 · …” của đề thi thử) hay của mọi kho lớp 11 khác, và số cặp
   chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có
   ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "bao nhiêu", "sau đây", "tế bào", "triệu đồng", "nghìn đồng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["7-khtn.js", "8-khtn.js", "10-sinhhoc.js", "10-ktpl.js", "12-sinhhoc.js", "12-ktpl.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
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
const TU_CHUNG = [...CHU_SH, ...CHU_KT, ...TEN_BAI_SH, "mỗi ý sau đúng hay sai", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương",
  // Sinh học: thuật ngữ như sách in năm 2026
  "Sinh học 11", "quá trình trao đổi chất", "điểm bù ánh sáng", "điểm bão hoà", "hô hấp hiếu khí", "chu trình Krebs", "chuỗi truyền electron", "tế bào lông hút",
  // GDKT&PL: thuật ngữ như sách in năm 2026
  "Giáo dục kinh tế và pháp luật 11", "cạnh tranh không lành mạnh", "xâm phạm bí mật kinh doanh", "tỉ lệ thất nghiệp", "tỉ lệ lạm phát", "lực lượng lao động", "thị trường lao động", "thị trường việc làm"]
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
const DON_VI = "(?:lần|mg|kg|g|mL|m³|L|kJ|giờ|triệu đồng|triệu|nghìn đồng|nghìn cành|nghìn người|nghìn|tấn|tháng|người|chỗ|nhịp|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["chất hữu cơ", "trao đổi khí", "thất nghiệp tự", "người mất việc", "cầu lao động"]);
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
const DA_XEM = [];
// Đã xem tay với kho cuối kì I (Phiên N11-gk1-sinhhoc-ktpl): câu kia chỉ nhắc tên, không cho biết đáp án: “ống rây” (tả bản rây), “potassium” (điều
// tiết áp suất thẩm thấu), ruột “hấp thụ” (tác dụng của mật, bệnh celiac), “đường phân” (nơi tạo pyruvate, số ATP), “lên men” (đề cho biết phần
// CO₂ do lên men, câu kia hỏi vì sao củ khoai có mùi rượu), “thu nhập của họ không đổi”.
const DA_XEM_CHU_DE = ["ck1-shr#2 → sh1#2: ống rây", "ck1-sh2#1 → sh1#4: potassium", "ck1-sh1#10 → sh1#22: hấp thụ", "ck1-sh2#10 → sh1#22: hấp thụ", "ck1-sh1#5 → sh2#13: đường phân", "ck1-sh2#5 → sh2#13: đường phân",
  "sh2#19 → ck1-sh1#5: lên men", "ck1-kt2#2 → kt1#3: thu nhập của"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 45 (m³)”, “là 5,4 kg”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Rong đuôi chó không có rễ"), khacK = tim("Bạn Hùng là sinh viên");
  assert.deepEqual(thuLo([tim("cây kê dùng hết"), gia(khac, "Cả vụ cần thêm = 45 (m³) nước.")]), ["45 m³"]);
  assert.deepEqual(thuLo([tim("cây kê dùng hết"), gia(khac, "Nước tưới là 45 giờ một đợt.")]), []);
  assert.deepEqual(thuLo([tim("một luống khoai sọ"), gia(khac, "Phần dư ra là 5,4 kg.")]), ["5,4 kg"]);
  assert.ok(thuLo([tim("Nghe tin giá hồ tiêu"), gia(khacK, "Đó là kì vọng của người bán.")]).includes("kì vọng của"));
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
  // căn cứ của câu khái niệm (KHAI_NIEM): cụm chữ có trong đúng cuốn của môn
  MON.forEach((m) => { const cuon = " " + khongDau(fs.readFileSync(SACH.find((f) => f.includes(m.sach)), "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " "; KHAI_NIEM.filter((k) => k[0].startsWith(m.ki)).forEach((k) => k[3].forEach((s) => assert.ok(cuon.includes(" " + khongDau(s) + " "), "sách không có “" + s + "” (câu “" + k[1] + "”)"))); });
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("Câu chấm tự động ở từng chủ đề: " + MON.map((m) => m.ten + " " + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")).join("; ") + ".");
console.log("GDKT&PL 11: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
