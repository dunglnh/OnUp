// Kiểm tra ngân hàng Sinh học 10 và GDKT&PL 10 giữa kì II của Phiên N10-gk2-sinhhoc-ktpl (data/banks/10-sinhhoc.js, data/banks/10-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl12-gk2.js (phần
// chung), tests/vatli-hoahoc10-gk2.js (lời dặn, chủ đề của khối 10). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm
// và đáp số).
// Sinh học (Bài 16–17, 19–22): số NST, số chromatid ở các kì của nguyên phân, giảm phân theo bảng KI (NST kép hay đơn, số NST theo 2n, xếp
// một hàng hay hai hàng), số tế bào ở kì sau, thời gian các pha của chu kì tế bào, số trứng, thể cực, tinh trùng, NST trong giao tử, hợp tử
// (câu tự luận), số tế bào sau n thế hệ N = N₀ · 2ⁿ, thời gian thế hệ, thời gian để quần thể đạt số tế bào cho trước; kiểu dinh dưỡng theo
// nguồn năng lượng và nguồn carbon (bảng DINH_DUONG), nhóm vi sinh vật theo nhiệt độ (bảng NHIET), kiểu gene của cây con khi nuôi cấy mô và
// nuôi cấy hạt phấn rồi lưỡng bội hoá. Hình đọc lại bằng code: tế bào đang phân bào (mỗi tâm động là một chấm tròn ink, mỗi chromatid một
// đoạn acc gắn với đúng một tâm động; NST kép hai đoạn, NST đơn một đoạn; xếp một hàng trên mặt phẳng xích đạo, hai hàng theo cặp hai bên
// mặt phẳng, hay đi về hai cực, đầu tự do hướng về mặt phẳng; NST nằm trong tế bào), đường cong sinh trưởng của quần thể vi khuẩn (bốn pha
// theo các đường gióng, nhãn pha ở giữa mỗi pha; pha (I) gần như không tăng, pha (II) tăng nhanh nhất, pha (III) gần như không đổi ở mức
// cao nhất, pha (IV) giảm).
// GDKT&PL (Bài 11–15): tên văn bản, cơ quan ban hành, thứ bậc hiệu lực theo bảng VAN_BAN ghi theo sơ đồ hệ thống pháp luật của sách in năm 2026
// (chính quyền địa phương cấp tỉnh, cấp xã), cấu trúc bên trong của hệ thống pháp luật (CAU_TRUC), số chương, số điều, Quốc ca, Quốc khánh, tỉ
// lệ Quốc kì, số đại biểu tán thành để thông qua Hiến pháp, thứ tự các việc khi làm Hiến pháp (bảng HIEN_PHAP, LAM_HIEN_PHAP); hình đọc lại:
// thang hiệu lực (các ô xếp từ trên xuống, mũi tên giữa hai ô liền nhau, ô (?) có đúng một lựa chọn hợp thứ bậc), ba ô lồng nhau (ô sau
// nằm trọn trong ô trước, tên mỗi ô ở phần riêng của ô đó).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; dấu thanh kiểu sách “hoá”, “thuỷ”, “uỷ”; Sinh học: thuật ngữ như sách
// in năm 2026: DNA, gene, protein, chromatid, NST; GDKT&PL: “Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)”, không số điều luật, mức phạt,
// không cấp huyện, tên cơ quan cũ; câu tình huống từ một nửa kho), lời dặn (phạm vi, trường học khác phạm vi; không có câu về đề chung của
// Sở, không ghi “Có lời giải từng câu.”), môn, lịch thi và phạm vi của gk2-l10, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài như mục
// lục trong README của cuốn, Chương 6 Sinh học và Chủ đề 8 GDKT&PL theo tên chương, chủ đề), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu
// theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, Sinh học ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô
// Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới
// một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà
// đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án
// giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của 12-sinhhoc.js, 9-khtn.js, 12-ktpl.js, 9-gdcd.js
// (cặp hai âm tiết chung). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in
// chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/sinhhoc-ktpl10-gk2.js → in MATH OK.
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
   CHU_DE_SH, CHU_DE_KT: chủ đề theo thứ tự của sách; BAI: chủ đề và các bài của chủ đề (CHUONG: chủ đề lấy tên chương, chủ đề của sách,
   kiểm tra trong mục lục); KHONG: bài trong phạm vi không có chủ đề riêng; NHAC: các ý lời dặn phải có (sách, phạm vi, trường học khác). */
const CHU_DE_SH = ["Chu kì tế bào và nguyên phân", "Giảm phân", "Công nghệ tế bào", "Sinh học vi sinh vật"];
const CHU_DE_KT = ["Khái niệm, đặc điểm và vai trò của pháp luật", "Hệ thống pháp luật và văn bản pháp luật Việt Nam", "Thực hiện pháp luật",
  "Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam"];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-10", ki: "sh", PHAM_VI: "Sinh học: Bài 16–22.",
    BAI: [[CHU_DE_SH[0], [16]], [CHU_DE_SH[1], [17]], [CHU_DE_SH[2], [19]], [CHU_DE_SH[3], [20, 21, 22], "Chương 6. Sinh học vi sinh vật"]],
    KHONG: { 18: /^Thực hành/, 23: /^Thực hành/ },
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Sinh học 10, Bài 16–17, 19–22)", "Bài 18, 23 là bài thực hành", "Bài 12 hay Bài 14", "Chương 7 (virus)"],
    CUOI: "Một số câu cần máy tính cầm tay." },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-10", ki: "kt", PHAM_VI: "GDKT&PL: Bài 11–15.",
    BAI: [[CHU_DE_KT[0], [11]], [CHU_DE_KT[1], [12]], [CHU_DE_KT[2], [13]], [CHU_DE_KT[3], [14, 15], "Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam"]],
    KHONG: {},
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Giáo dục kinh tế và pháp luật 10, Phần hai Giáo dục pháp luật, Bài 11–15)", "Phần lớn là câu tình huống", "chỉ kiểm tra đến Bài 13", "Bài 16–21"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-gk2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-gk2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Giữa kì II · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Giữa kì II · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì II lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi gk2-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk2-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk2-l10 ghi “" + m.PHAM_VI + "”");
    const [, tu, den] = /Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở gk2-l10");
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
const dapSo = (q) => { const m = /^Đáp số: (.+)\.$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số, kết thúc bằng dấu chấm"); return m[1]; };
const y = (o, re) => { const m = re.exec(o); assert.ok(m, "không đọc được ý “" + o + "”"); return m; };
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const mu = (k) => String(k).split("").map((c) => SUP[+c]).join("");

/* ---------- Sinh học: bảng theo sách ----------
   KI: các kì của nguyên phân (NP), giảm phân I, II (GP1, GP2) với trạng thái NST (kép, đơn), số NST trong một tế bào theo 2n, số hàng khi
   xếp ở mặt phẳng xích đạo (1, 2; 0 là NST đi về hai cực). Số chromatid = 2 · số NST kép. */
const KI = {
  "kì giữa của nguyên phân": { kep: true, so: (n2) => n2, hang: 1 },
  "kì sau của nguyên phân": { kep: false, so: (n2) => 2 * n2, hang: 0 },
  "kì giữa của giảm phân I": { kep: true, so: (n2) => n2, hang: 2 },
  "kì giữa của giảm phân II": { kep: true, so: (n2) => n2 / 2, hang: 1 },
  "kì sau của giảm phân II": { kep: false, so: (n2) => n2, hang: 0 },
};
const chromatid = (k, n2) => (KI[k].kep ? 2 * KI[k].so(n2) : 0);
// kiểu dinh dưỡng theo nguồn năng lượng (ánh sáng → quang, chất hoá học → hoá) và nguồn carbon (CO₂ → tự dưỡng, chất hữu cơ → dị dưỡng)
const DINH_DUONG = (nangLuong, carbon) => (nangLuong === "ánh sáng" ? "quang " : "hoá ") + (carbon === "CO₂" ? "tự dưỡng" : "dị dưỡng");
// nhóm vi sinh vật theo nhiệt độ thích hợp (Bảng 21.1)
const NHIET = { "ưa lạnh": [null, 15], "ưa ấm": [20, 40], "ưa nhiệt": [55, 65], "siêu ưa nhiệt": [75, 100] };

/* ---------- GDKT&PL: bảng theo sách in năm 2026 ----------
   VAN_BAN: các loại văn bản quy phạm pháp luật và cơ quan, người ban hành, xếp theo hiệu lực pháp lí giảm dần như sơ đồ Hệ thống pháp luật
   Việt Nam (Bài 12); văn bản của chính quyền địa phương chỉ ở cấp tỉnh, cấp xã. LOAI: văn bản luật (do Quốc hội ban hành). CAU_TRUC: các bộ
   phận của cấu trúc bên trong, từ lớn đến nhỏ. HIEN_PHAP, LAM_HIEN_PHAP: số chương, số điều, Quốc ca, Quốc khánh, tỉ lệ Quốc kì, tỉ lệ đại
   biểu tán thành để thông qua, các việc khi làm Hiến pháp theo thứ tự (Bài 14–15). */
const VAN_BAN = [["Hiến pháp", "Quốc hội"], ["Luật, bộ luật", "Quốc hội"], ["Pháp lệnh", "Uỷ ban thường vụ Quốc hội"], ["Lệnh, quyết định", "Chủ tịch nước"],
  ["Nghị định", "Chính phủ"], ["Quyết định của Thủ tướng Chính phủ", "Thủ tướng Chính phủ"], ["Nghị quyết của Hội đồng Thẩm phán Toà án nhân dân tối cao", "Hội đồng Thẩm phán Toà án nhân dân tối cao"],
  ["Thông tư", "Bộ trưởng"], ["Nghị quyết của Hội đồng nhân dân cấp tỉnh", "Hội đồng nhân dân cấp tỉnh"], ["Quyết định của Uỷ ban nhân dân cấp tỉnh", "Uỷ ban nhân dân cấp tỉnh"],
  ["Nghị quyết của Hội đồng nhân dân cấp xã", "Hội đồng nhân dân cấp xã"], ["Quyết định của Uỷ ban nhân dân cấp xã", "Uỷ ban nhân dân cấp xã"]];
const bac = (t) => { const k = VAN_BAN.findIndex((v) => v[0] === t); assert.ok(k >= 0, "văn bản “" + t + "” không có trong VAN_BAN"); return k; };
const VAN_BAN_LUAT = ["Hiến pháp", "Bộ luật Dân sự", "Luật Giáo dục", "Luật Ban hành văn bản quy phạm pháp luật"];
const CAU_TRUC = ["Ngành luật", "Chế định pháp luật", "Quy phạm pháp luật"];
const HIEN_PHAP = { chuong: 11, dieu: 120, quocCa: "Tiến quân ca", quocKhanh: "Ngày Tuyên ngôn độc lập 2 tháng 9 năm 1945", coRong: [2, 3], thongQua: [2, 3] };
const LAM_HIEN_PHAP = ["Quốc hội ra quyết định làm Hiến pháp", "Quốc hội thành lập Uỷ ban dự thảo Hiến pháp", "Uỷ ban dự thảo Hiến pháp soạn thảo, lấy ý kiến Nhân dân rồi trình Quốc hội dự thảo", "Quốc hội biểu quyết thông qua Hiến pháp"];

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const kcDoan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]); };
/* Tế bào đang phân bào: một ellipse (tế bào), một đường nét đứt thẳng đứng (mặt phẳng xích đạo); mỗi NST có một tâm động (circle fill ink)
   và một (NST đơn) hay hai (NST kép, hai đoạn song song) đoạn acc gắn với tâm động đó (khoảng cách từ tâm động tới đoạn dưới 4), mọi đoạn
   acc thuộc đúng một tâm động; mọi tâm động nằm trong tế bào. Cách xếp: “một hàng” (mọi tâm động trên mặt phẳng), “hai hàng” (hai bên mặt
   phẳng, cách 6–30, mỗi tâm động bên trái có một tâm động bên phải cùng độ cao), “hai cực” (cách mặt phẳng trên 40, hai bên bằng nhau, đầu
   tự do của đoạn hướng về mặt phẳng). */
const docTeBao = (svg, at) => {
  const E = tags(svg, "ellipse"); assert.equal(E.length, 1, at + ": một tế bào");
  const [cx, cy, rx, ry] = ["cx", "cy", "rx", "ry"].map((k) => +E[0][k]);
  const mp = tags(svg, "line").filter((l) => l["stroke-dasharray"] && l.x1 === l.x2); assert.equal(mp.length, 1, at + ": một mặt phẳng xích đạo");
  const xMP = +mp[0].x1;
  const tam = tags(svg, "circle").filter((c) => c.fill === "ink").map((c) => [+c.cx, +c.cy]);
  const doan = tags(svg, "line").filter((l) => l.stroke === "acc").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  assert.ok(tam.length >= 2, at + ": có NST");
  const cua = doan.map((d) => { const g = tam.map((t, i) => [i, kcDoan(t, d[0], d[1])]).filter(([, k]) => k < 4); assert.equal(g.length, 1, at + ": mỗi chromatid gắn với đúng một tâm động"); return g[0][0]; });
  const NST = tam.map((t, i) => ({ t, d: doan.filter((_, k) => cua[k] === i) }));
  NST.forEach((n) => { assert.ok(n.d.length === 1 || n.d.length === 2, at + ": NST có một hay hai chromatid"); assert.ok(((n.t[0] - cx) / rx) ** 2 + ((n.t[1] - cy) / ry) ** 2 < 0.8, at + ": NST nằm trong tế bào"); });
  const kep = NST.every((n) => n.d.length === 2), don = NST.every((n) => n.d.length === 1);
  assert.ok(kep || don, at + ": các NST cùng trạng thái");
  if (kep) NST.forEach((n) => { const [a, b] = n.d; assert.ok(a[0][0] === a[1][0] && b[0][0] === b[1][0] && a[0][1] === b[0][1] && a[1][1] === b[1][1], at + ": hai chromatid song song, bằng nhau"); });
  const lech = NST.map((n) => n.t[0] - xMP);
  let hang;
  if (lech.every((d) => Math.abs(d) < 1)) hang = 1;
  else if (lech.every((d) => Math.abs(d) >= 6 && Math.abs(d) <= 30)) {
    const T_ = NST.filter((n) => n.t[0] < xMP), P_ = NST.filter((n) => n.t[0] > xMP);
    assert.ok(T_.length === P_.length && T_.every((a) => P_.some((b) => b.t[1] === a.t[1])), at + ": hai hàng theo từng cặp cùng độ cao"); hang = 2;
  } else {
    assert.ok(lech.every((d) => Math.abs(d) > 40), at + ": NST ở gần mặt phẳng hoặc ở hai cực, không lẫn");
    assert.equal(lech.filter((d) => d < 0).length, lech.filter((d) => d > 0).length, at + ": hai cực có số NST bằng nhau");
    NST.forEach((n) => n.d.forEach((d) => { const tu = Math.hypot(d[0][0] - n.t[0], d[0][1] - n.t[1]) > Math.hypot(d[1][0] - n.t[0], d[1][1] - n.t[1]) ? d[0] : d[1];
      assert.ok(Math.abs(tu[0] - xMP) < Math.abs(n.t[0] - xMP), at + ": đầu tự do của NST hướng về mặt phẳng xích đạo"); }));
    hang = 0;
  }
  chuHinh(svg, at); daDoc.add(svg);
  return { so: NST.length, kep, hang };
};
/* Đường cong sinh trưởng: trục ngang, trục đứng (ink); ba đường gióng nét đứt thẳng đứng chia đường cong (polyline acc) thành bốn pha; nhãn
   (I)–(IV) căn giữa, mỗi nhãn ở giữa một pha, theo thứ tự từ trái sang phải. Mỗi pha: độ tăng (theo chiều lên của hình) từ đầu đến cuối pha
   và độ dốc lớn nhất. */
const docDuongCong = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg);
  const truc = L.filter((l) => l.stroke === "ink"); assert.equal(truc.length, 2, at + ": hai trục");
  const gx = L.filter((l) => l["stroke-dasharray"] && l.x1 === l.x2).map((l) => +l.x1).sort((a, b) => a - b); assert.equal(gx.length, 3, at + ": ba đường gióng");
  const dc = tags(svg, "polyline").filter((p) => p.stroke === "acc"); assert.equal(dc.length, 1, at + ": một đường cong");
  const P = diem(dc[0].points); assert.ok(P.every((p, i) => i === 0 || p[0] > P[i - 1][0]), at + ": đường cong đi từ trái sang phải");
  gx.forEach((x) => assert.ok(P.some((p) => p[0] === x), at + ": đường cong có điểm ở đường gióng x = " + x));
  const bien = [P[0][0], ...gx, P[P.length - 1][0]];
  const NHAN = ["(I)", "(II)", "(III)", "(IV)"];
  const pha = NHAN.map((nh, k) => {
    const t = T.filter((u) => u.t === nh); assert.equal(t.length, 1, at + ": một nhãn " + nh);
    assert.ok(t[0].anchor === "middle" && t[0].at[0] > bien[k] && t[0].at[0] < bien[k + 1], at + ": nhãn " + nh + " ở giữa pha thứ " + (k + 1));
    const Q = P.filter((p) => p[0] >= bien[k] && p[0] <= bien[k + 1]);
    const doc = Q.slice(1).map((p, i) => (Q[i][1] - p[1]) / (p[0] - Q[i][0]));
    return { tang: Q[0][1] - Q[Q.length - 1][1], docMax: Math.max(...doc), cao: Math.max(...Q.map((p) => -p[1])) };
  });
  chuHinh(svg, at); daDoc.add(svg);
  return pha;
};
/* Thang hiệu lực: các ô (rect) cùng bề rộng xếp từ trên xuống, chữ căn giữa trong ô; giữa hai ô liền nhau có mũi tên đi xuống (đoạn thẳng
   và đầu mũi tên). Trả các chữ theo thứ tự từ trên xuống. */
const docThangBac = (svg, at) => {
  const Rr = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })).sort((a, b) => a.y - b.y), T = texts(svg);
  assert.ok(Rr.length >= 4 && Rr.every((r) => r.x === Rr[0].x && r.w === Rr[0].w), at + ": các ô thẳng hàng, cùng bề rộng");
  const chu_ = Rr.map((r) => { const t = T.filter((u) => u.at[1] > r.y && u.at[1] < r.y + r.h && u.at[0] > r.x && u.at[0] < r.x + r.w); assert.equal(t.length, 1, at + ": mỗi ô một dòng chữ");
    assert.ok(t[0].anchor === "middle" && Math.abs(t[0].at[0] - (r.x + r.w / 2)) < 0.5, at + ": chữ căn giữa ô"); return t[0].t; });
  const muiTen = tags(svg, "polygon").length, doan = tags(svg, "line").filter((l) => l.x1 === l.x2);
  Rr.slice(1).forEach((r, i) => assert.ok(doan.some((l) => Math.min(+l.y1, +l.y2) >= Rr[i].y + Rr[i].h - 0.5 && Math.max(+l.y1, +l.y2) <= r.y + 0.5), at + ": có mũi tên giữa hai ô liền nhau"));
  assert.equal(muiTen, Rr.length - 1, at + ": mỗi mũi tên một đầu mũi tên");
  chuHinh(svg, at); daDoc.add(svg);
  return chu_;
};
/* Ba ô lồng nhau: các ô (rect) xếp theo diện tích giảm dần, ô sau nằm trọn trong ô trước; mỗi ô có đúng một dòng chữ nằm trong ô đó mà ngoài
   ô nhỏ hơn kế tiếp. Trả các chữ từ ô ngoài vào ô trong. */
const docLongNhau = (svg, at) => {
  const Rr = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })).sort((a, b) => b.w * b.h - a.w * a.h), T = texts(svg);
  const trong = (p, r) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
  Rr.slice(1).forEach((r, i) => assert.ok(r.x > Rr[i].x && r.y > Rr[i].y && r.x + r.w < Rr[i].x + Rr[i].w && r.y + r.h < Rr[i].y + Rr[i].h, at + ": ô nhỏ nằm trọn trong ô lớn hơn"));
  const chu_ = Rr.map((r, i) => { const t = T.filter((u) => trong(u.at, r) && !(Rr[i + 1] && trong(u.at, Rr[i + 1]))); assert.equal(t.length, 1, at + ": mỗi ô một tên ở phần riêng của ô"); return t[0].t; });
  chuHinh(svg, at); daDoc.add(svg);
  return chu_;
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2 (Sinh học Đề 1, 2), kt1, kt2 (GDKT&PL Đề 1, 2); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa
   chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "đang ở kì sau của nguyên phân; mỗi đoạn đậm", right: (q) => {
    const h = docTeBao(q.svg, "kì sau của nguyên phân"); assert.ok(!h.kep && h.hang === 0, "hình vẽ NST đơn đi về hai cực");
    const n2 = h.so / 2; assert.equal(KI["kì sau của nguyên phân"].so(n2), h.so);
    coX(q, "Hình có " + h.so + " NST đơn (mỗi cực " + h.so / 2 + ")", "2n = " + h.so + " : 2 = " + n2); return n2; } },
  { id: "sh1", has: "Một loài có 2n = 12. Người ta thấy", right: (q) => {
    const [n2] = so(q.q, "Một loài có 2n = #."), [k] = so(q.q, "có # NST kép");
    assert.ok(q.q.includes("xếp thành một hàng"), "đề cho NST xếp một hàng");
    const hop = Object.keys(KI).filter((t) => KI[t].kep && KI[t].hang === 1 && KI[t].so(n2) === k);
    assert.equal(hop.length, 1, "đúng một kì hợp số NST kép và cách xếp"); coX(q, "Ở kì giữa II, tế bào chỉ còn " + KI["kì giữa của giảm phân II"].so(n2) + " NST kép");
    return q.o.find((o) => o.toLowerCase() === hop[0]) || "không có lựa chọn “" + hop[0] + "”"; } },
  { id: "sh1", has: "pha G1 10 giờ, pha S 7 giờ", right: (q) => {
    const [g1, s, g2, m] = so(q.q, "pha G1 # giờ, pha S # giờ, pha G2 # giờ, nguyên phân # giờ"), tong = g1 + s + g2 + m, tg = g1 + s + g2;
    const [a, b, c, d] = q.o; const ta = val(y(a, /kéo dài ([\d ]+) giờ\.$/)[1]), tb = val(y(b, /chiếm hơn (\d+)% thời gian/)[1]);
    assert.ok(/^Pha S là pha kéo dài nhất của kì trung gian\.$/.test(c) && /điểm kiểm soát G1\/S thì tế bào không bước vào nguyên phân\.$/.test(d), "các ý");
    coX(q, g1 + " + " + s + " + " + g2 + " + " + m + " = " + tong + " (giờ)", g1 + " + " + s + " + " + g2 + " = " + tg + " (giờ)", tg + " : " + tong + " · 100% ≈ " + vn(Math.round((tg / tong) * 1000) / 10) + "%");
    return [ta === tong, (tg / tong) * 100 > tb, s > g1 && s > g2, true]; } },
  { id: "sh1", has: "Ở chuột nhắt, bộ NST lưỡng bội 2n = 40", essay: (q) => {
    const [n2] = so(q.q, "2n = #."), [k] = so(q.q, "có # noãn sơ cấp"), [kd] = so(q.q, "Nếu có # tinh bào sơ cấp");
    const trung = k, theCuc = 3 * k, n = n2 / 2, tinh = 4 * kd;
    coThang(q, "Số tế bào trứng: " + trung + "; số thể cực: " + k + " · 3 = " + theCuc, "n = " + n + " NST", "2n = " + n2 + " NST", kd + " · 4 = " + tinh);
    coX(q, "có " + trung + " tế bào trứng và " + k + " · 3 = " + theCuc + " thể cực", "n = " + n2 + " : 2 = " + n + " NST", "2n = " + n2 + " NST", kd + " · 4 = " + tinh + " tinh trùng");
    assert.equal(dapSo(q), "a) " + trung + " tế bào trứng, " + theCuc + " thể cực; b) " + n + " NST, " + n2 + " NST; c) " + tinh + " tinh trùng"); } },
  { id: "sh1", has: "lấy năng lượng từ việc oxy hoá H₂S", right: (q) => {
    const kq = DINH_DUONG(/từ việc oxy hoá|chất vô cơ/.test(q.q) ? "chất hoá học" : "ánh sáng", /từ CO₂/.test(q.q) ? "CO₂" : "chất hữu cơ");
    assert.ok(q.o.every((o) => /^(quang|hoá) (tự|dị) dưỡng$/.test(o)) && new Set(q.o).size === 4, "bốn kiểu dinh dưỡng"); return kq; } },
  { id: "sh1", has: "thời gian thế hệ là 30 phút. Nuôi 200 tế bào", right: (q) => {
    const [g] = so(q.q, "thời gian thế hệ là # phút"), [n0] = so(q.q, "Nuôi # tế bào"), [gio, phut] = so(q.q, "trong # giờ # phút"), t = gio * 60 + phut, n = t / g;
    assert.ok(Number.isInteger(n)); const N = n0 * 2 ** n;
    coX(q, "n = " + t + " : " + g + " = " + n, vn(n0) + " · 2" + mu(n) + " = " + vn(n0) + " · " + 2 ** n + " = " + vn(N)); return N; } },
  { id: "sh1", has: "Nuôi cấy 500 tế bào vi khuẩn", right: (q) => {
    const [n0] = so(q.q, "Nuôi cấy # tế bào"), [t] = so(q.q, "sau # phút"), [N] = so(q.q, "đếm được # tế bào"), r = N / n0, n = Math.log2(r);
    assert.ok(Number.isInteger(n), "số tế bào tăng 2ⁿ lần"); coX(q, vn(N) + " : " + vn(n0) + " = " + r + " = 2" + mu(n), "g = " + t + " : " + n + " = " + t / n); return t / n; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "Quan sát hình bên (loài có 2n = 4)", right: (q) => {
    const h = docTeBao(q.svg, "kì giữa của nguyên phân"), [n2] = so(q.q, "loài có 2n = #)");
    assert.ok(h.kep && h.hang === 1 && h.so === KI["kì giữa của nguyên phân"].so(n2), "hình là kì giữa của nguyên phân của loài 2n = " + n2);
    coX(q, "Hình có " + h.so + " NST kép", h.so + " · 2 = " + 2 * h.so); return chromatid("kì giữa của nguyên phân", n2); } },
  { id: "sh2", has: "Hình bên là sơ đồ một tế bào sinh dục", right: (q) => {
    const h = docTeBao(q.svg, "kì giữa I"); assert.ok(h.kep && h.hang === 2, "hình là kì giữa I (NST kép xếp hai hàng theo cặp)");
    const n2 = h.so, [a, b, c, d] = q.o;
    assert.ok(/^Tế bào đang ở kì giữa của nguyên phân\.$/.test(a) && /^Ở kì tiếp theo, hai chromatid của mỗi NST kép sẽ tách nhau ra\.$/.test(c), "các ý");
    const bb = val(y(b, /^Bộ NST lưỡng bội của loài là 2n = (\d+)\.$/)[1]), dd = val(y(d, /có tất cả (\d+) chromatid\.$/)[1]);
    coX(q, "tế bào có " + h.so + " NST kép (" + h.so / 2 + " cặp), nên 2n = " + n2, h.so + " · 2 = " + 2 * h.so + " chromatid");
    return [false, bb === n2, false, dd === chromatid("kì giữa của giảm phân I", n2)]; } },
  { id: "sh2", has: "kì giữa của giảm phân II có 18 chromatid", right: (q) => {
    const [c] = so(q.q, "có # chromatid"), n = c / 2, n2 = 2 * n; assert.equal(chromatid("kì giữa của giảm phân II", n2), c);
    coX(q, "n = " + c + " : 2 = " + n, "2n = 2 · " + n + " = " + n2); return n2; } },
  { id: "sh2", has: "cây mẹ có kiểu gene Aa", right: (q) => {
    // nuôi cấy mô: nguyên phân, giữ kiểu gene; hạt phấn mang A hoặc a, lưỡng bội hoá → AA hoặc aa
    const kq = "(1) đều là Aa; (2) là AA hoặc aa"; coX(q, "AA hoặc aa"); return kq; } },
  { id: "sh2", has: "Nhóm vi sinh vật ưa nhiệt sinh trưởng tốt", right: (q) => {
    const [a, b] = NHIET["ưa nhiệt"], kq = "Từ " + a + " °C đến " + b + " °C";
    q.o.slice(1).forEach((o) => assert.ok(Object.entries(NHIET).some(([k, [u, v]]) => k !== "ưa nhiệt" && o === (u === null ? "Dưới " + v + " °C" : "Từ " + u + " °C đến " + v + " °C")), "lựa chọn sai là khoảng của nhóm khác: " + o));
    return kq; } },
  { id: "sh2", has: "đường cong sinh trưởng của một quần thể vi khuẩn nuôi cấy không liên tục", right: (q) => {
    const p = docDuongCong(q.svg, "đường cong sinh trưởng"), H_ = Math.max(...p.map((x) => x.docMax)), cao = Math.max(...p.map((x) => x.cao));
    assert.ok(Math.abs(p[0].tang) < 6 && p[1].tang > 40 && Math.abs(p[2].tang) < 6 && p[3].tang < -30 && p[2].cao === cao, "bốn pha: tiềm phát, luỹ thừa, cân bằng, suy vong");
    const [a, b, c, d] = q.o;
    assert.ok(/^Ở pha \(I\), các tế bào phân chia mạnh nhất/.test(a) && /^Ở pha \(II\), số tế bào trong quần thể tăng theo luỹ thừa\.$/.test(b)
      && /^Ở pha \(III\), số tế bào sinh ra xấp xỉ bằng số tế bào chết đi\.$/.test(c) && /quần thể sẽ sớm bước vào pha \(IV\)\.$/.test(d), "các ý");
    return [p[0].docMax === H_, p[1].docMax === H_ && p[1].tang > 0, Math.abs(p[2].tang) < 6, false]; } },
  { id: "sh2", has: "Vi khuẩn Y phân chia 40 phút một lần", right: (q) => {
    const [g] = so(q.q, "phân chia # phút một lần"), [n0] = so(q.q, "cấy # tế bào"), [N] = so(q.q, "số tế bào đạt #?"), r = N / n0, n = Math.log2(r);
    assert.ok(Number.isInteger(n)); coX(q, vn(N) + " : " + n0 + " = " + r + " = 2" + mu(n), n + " · " + g + " = " + n * g); return n * g; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "Văn bản nào sau đây là văn bản luật?", right: (q) => {
    const dung = q.o.filter((o) => VAN_BAN_LUAT.includes(o)); assert.equal(dung.length, 1, "đúng một văn bản luật");
    q.o.forEach((o) => { if (!VAN_BAN_LUAT.includes(o)) { const t = VAN_BAN.find(([v, c]) => o.startsWith(v) || o.includes("của " + c)); assert.ok(t && bac(t[0]) > 1, "lựa chọn sai là văn bản dưới luật: " + o); } });
    return dung[0]; } },
  { id: "kt1", has: "biểu diễn cấu trúc bên trong của hệ thống pháp luật", right: (q) => {
    const c = docLongNhau(q.svg, "cấu trúc bên trong"), k = c.indexOf("(X)"); assert.ok(k >= 0, "có ô (X)");
    c.forEach((t, i) => i === k || assert.equal(t, CAU_TRUC[i], "tên ô thứ " + (i + 1) + " theo CAU_TRUC"));
    return q.o.find((o) => o.toLowerCase() === CAU_TRUC[k].toLowerCase()); } },
  { id: "kt1", has: "theo thứ bậc, từ cao xuống thấp; ô (?) bị che", right: (q) => {
    const c = docThangBac(q.svg, "thang hiệu lực"), k = c.indexOf("(?)"); assert.ok(k > 0 && k < c.length - 1, "ô (?) ở giữa thang");
    const b = c.map((t, i) => (i === k ? null : bac(t))); b.forEach((v, i) => i === 0 || v === null || b[i - 1] === null || assert.ok(v > b[i - 1], "thang xếp đúng thứ bậc"));
    const dung = q.o.filter((o) => { const v = bac(o); return v > b[k - 1] && v < b[k + 1]; }); assert.equal(dung.length, 1, "đúng một lựa chọn hợp ô (?)");
    coX(q, VAN_BAN[bac(dung[0])][0] + " do " + VAN_BAN[bac(dung[0])][1] + " ban hành"); return dung[0]; } },
  { id: "kt1", has: "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025) gồm bao nhiêu chương", right: (q) => {
    q.o.forEach((o) => y(o, /^\d+ chương, \d+ điều$/)); return HIEN_PHAP.chuong + " chương, " + HIEN_PHAP.dieu + " điều"; } },
  { id: "kt1", has: "Quốc ca nước Cộng hoà xã hội chủ nghĩa Việt Nam là nhạc và lời của bài hát nào", right: () => HIEN_PHAP.quocCa },
  { id: "kt1", has: "may một lá cờ đúng quy định", right: (q) => {
    const [dai] = so(q.q, "dài # m"), [a, b] = HIEN_PHAP.coRong; assert.ok(q.q.includes("bằng hai phần ba chiều dài"));
    const r = (dai * a) / b; coX(q, vn(dai) + " · " + a + " : " + b + " = " + vn(r) + " (m)"); return r; } },
  { id: "kt1", has: "Một lần làm Hiến pháp có các việc sau", right: (q) => {
    const viec = Object.fromEntries([...q.q.matchAll(/\((\d)\) ([^;]+?)(?:;|\. Thứ tự)/g)].map((m) => [m[1], m[2]]));
    assert.equal(Object.keys(viec).length, 4, "bốn việc");
    const thu = LAM_HIEN_PHAP.map((v) => Object.keys(viec).find((k) => viec[k] === v)); assert.ok(thu.every(Boolean), "mỗi việc đúng chữ của LAM_HIEN_PHAP");
    assert.ok(q.o.every((o) => /^\(\d\), \(\d\), \(\d\), \(\d\)$/.test(o) && new Set(o.match(/\d/g)).size === 4), "mỗi lựa chọn là một thứ tự");
    return thu.map((k) => "(" + k + ")").join(", "); } },
  { id: "kt1", has: "Nhóm bạn của Quang rủ Quang tải các bộ phim", essay: (q) => {
    assert.ok(/^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q) && /^Bài gợi ý: a\) .+ b\) .+$/s.test(q.x), "lời dặn, bài gợi ý có hai ý a), b)");
    coThang(q, "vi phạm quyền tác giả", "pháp luật cấm việc đó", "từ chối tham gia", "nhờ thầy cô, cha mẹ");
    coX(q, "Không đúng", "quyền tác giả", "từ chối tham gia", "nhờ thầy cô, cha mẹ"); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "Chủ tịch nước ban hành loại văn bản", right: (q) => {
    const dung = VAN_BAN.filter((v) => v[1] === "Chủ tịch nước").map((v) => v[0]); assert.equal(dung.length, 1);
    q.o.slice(1).forEach((o) => assert.ok(!o.split(", ").some((p) => VAN_BAN.some((v) => v[1] === "Chủ tịch nước" && v[0].toLowerCase().includes(p.toLowerCase()))), "lựa chọn sai không có văn bản của Chủ tịch nước: " + o));
    return dung[0]; } },
  { id: "kt2", has: "ban hành văn bản quy phạm pháp luật ở những cấp nào", right: (q) => {
    const cap = [...new Set(VAN_BAN.map((v) => (/cấp (tỉnh|xã)$/.exec(v[1]) || [])[1]).filter(Boolean))]; assert.deepEqual(cap, ["tỉnh", "xã"]);
    return "Cấp tỉnh và cấp xã"; } },
  { id: "kt2", has: "Quốc khánh nước Cộng hoà xã hội chủ nghĩa Việt Nam là ngày nào", right: () => HIEN_PHAP.quocKhanh },
  { id: "kt2", has: "Giả sử Quốc hội có tất cả 498 đại biểu", right: (q) => {
    const [n] = so(q.q, "có tất cả # đại biểu"), [a, b] = HIEN_PHAP.thongQua, k = Math.ceil((n * a) / b);
    assert.ok(q.q.includes("không dưới hai phần ba tổng số đại biểu")); coX(q, n + " · " + a + " : " + b + " = " + vn((n * a) / b), "ít nhất " + k + " đại biểu"); return k; } },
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
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg;
  const tbSau = hinh("đang ở kì sau của nguyên phân; mỗi đoạn đậm"), tbGiua = hinh("Quan sát hình bên (loài có 2n = 4)"), tbI = hinh("Hình bên là sơ đồ một tế bào sinh dục");
  const dcong = hinh("đường cong sinh trưởng"), thang_ = hinh("theo thứ bậc, từ cao xuống thấp"), long_ = hinh("biểu diễn cấu trúc bên trong");
  assert.throws(() => docTeBao(tbSau.replace(/<circle cx="236"/, '<circle cx="250"'), "thử"), /tâm động|chromatid/);
  assert.throws(() => docTeBao(tbGiua.replace(/(<line x1=")163\.5(" y1="[^"]*" x2=")163\.5(")/, "$1170$2170$3"), "thử"), /tâm động|song song/);
  assert.throws(() => docTeBao(tbGiua.replace(/<line x1="163\.5"[^>]*>/, ""), "thử"), /cùng trạng thái/);
  assert.throws(() => docTeBao(tbI.replace(/<circle cx="174" cy="([\d.]+)"/, '<circle cx="174" cy="999"'), "thử"), /tâm động|tế bào|cặp/);
  assert.throws(() => docDuongCong(dcong.replace(">(II)</text>", ">(I)</text>"), "thử"), /nhãn/);
  assert.equal(docDuongCong(dcong.replace("96,154 120,132 144,96 168,70", "96,154 120,150 144,150 168,148"), "thử")[1].tang < 40, true);
  assert.throws(() => docThangBac(thang_.replace(/<polygon [^>]*>/, ""), "thử"), /mũi tên/);
  assert.throws(() => docLongNhau(long_.replace('<rect x="84" y="96" width="152"', '<rect x="84" y="96" width="240"'), "thử"), /nằm trọn/);
  assert.equal(docThangBac(thang_, "thử").join("|"), "Luật, bộ luật|(?)|Nghị định|Thông tư");
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 2025)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/\b(?:19|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: oa, oe, uy không có phụ âm cuối đặt dấu ở nguyên âm sau (hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ)
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (DNA, gene, protein, amino acid, chromatid; “oxy hoá” như sách Sinh học)
SH.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/(?<![\p{L}])(?:gen|alen|ADN|ARN|axit amin|prôtêin|nuclêôtit|crômatit|cromatit|nhiễm sắc tử|vi khuẩn E\. coli|Dolly|hóa)(?![\p{L}])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách hoặc bối cảnh của sách: " + s);
  assert.ok(!/oxi hoá/.test(s), ten.get(q) + ": sách Sinh học 10 viết “oxy hoá”: " + s);
}));
// GDKT&PL: tên Hiến pháp như sách in năm 2026; không số điều, khoản, mức phạt; không cấp huyện, tên cơ quan cũ
KT.kho.forEach((q) => chu(q).forEach((s) => {
  const at = ten.get(q) + ": ";
  assert.ok(!/Hiến pháp năm/.test(s) || /Hiến pháp năm 2013 \(sửa đổi, bổ sung năm 2025\)/.test(s), at + "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025): " + s);
  assert.ok(!/\b(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d/.test(s), at + "không ghi số điều luật, mức phạt: " + s);
  assert.ok(!/(?<![\p{L}])(?:huyện|quận)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
}));
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người (anh K, chị Lan, bạn Tú…), một cơ quan, cơ sở, xã có tên
const TINH_HUONG = [/(?:^|[\s(])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ụ) \p{Lu}/u, /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Pp]hường|Luật) [A-Z](?![\p{L}])/u, /^(?:Gia đình|Nhóm bạn) (?:của )?(?:chị |anh )?\p{Lu}/u,
  /^Trước một trận bóng đá/, /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");
// GDKT&PL: mọi chỗ ghi “<văn bản> của <cơ quan>” đúng cặp trong VAN_BAN
KT.kho.forEach((q) => chu(q).forEach((s) => [...s.matchAll(/(Pháp lệnh|Nghị định|Thông tư|Nghị quyết|Quyết định|Lệnh) của (Uỷ ban thường vụ Quốc hội|Chính phủ|Chủ tịch nước|Thủ tướng Chính phủ|Bộ trưởng|Hội đồng nhân dân cấp (?:tỉnh|xã)|Uỷ ban nhân dân cấp (?:tỉnh|xã))/g)].forEach((m) => {
  assert.ok(VAN_BAN.some(([v, c]) => c === m[2] && (v === m[1] || v.startsWith(m[1] + " ") || v.split(", ").map((x) => x.toLowerCase()).includes(m[1].toLowerCase()))), ten.get(q) + ": cặp văn bản – cơ quan ban hành không có trong VAN_BAN: " + m[0]);
})));

/* ---------- lời dặn, mức độ, ma trận ---------- */
const khongDauTron = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở (chỉ cuối kì), không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book); chủ đề theo chương, chủ đề của sách có trong mục lục
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, chuong]) => {
      if (chuong) { assert.ok(md.includes(chuong), m.ma + ": “" + chuong + "” có trong mục lục"); assert.ok(chuong.endsWith(t), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách"); }
      else assert.equal(t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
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
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(m === SH ? /^Trình bày lời giải\./.test(q.q) : /^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   12-sinhhoc.js, 9-khtn.js (nguyên phân, giảm phân, vi sinh vật, công nghệ di truyền), 12-ktpl.js (cả câu “Lớp 10 · …” của đề thi thử), 9-gdcd.js
   (vi phạm pháp luật) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
    "nước cộng hoà xã hội chủ nghĩa việt nam", "hình thức thực hiện pháp luật", "văn bản quy phạm pháp luật", "bao nhiêu", "sau đây",
    "hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "kì giữa của nguyên phân", "tế bào sinh dục", "tế bào sinh dưỡng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-sinhhoc.js", "9-khtn.js", "12-ktpl.js", "9-gdcd.js"];
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp
   có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành
   các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của
   môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính,
   Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:phút|giờ|NST|chromatid|tế bào|m|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["tế bào của", "của nguyên phân", "giảm phân i", "của cơ thể", "loại tế bào", "các tế bào", "tế bào mẹ", "tế bào con", "hai tế bào",
  "một tế bào", "nhiều tế bào", "tế bào phân", "bào phân chia", "nuôi tế bào", "trong môi trường", "tế bào sinh", "thành tế bào", "cơ thể người",
  "thể người bệnh", "có thể tạo", "mặt phẳng xích", "phẳng xích đạo", "ở mặt phẳng", "thoi phân bào", "tế bào gốc", "nst nhân đôi", "và sinh sản",
  "tạo giao tử", "kì đầu của", "giữa của nguyên", "vi khuẩn lactic", "của giảm phân", "nst tương đồng", "cặp nst tương", "vi khuẩn sống",
  "của pháp luật", "quy định của", "theo quy định", "cơ quan có", "quan có thẩm", "có thẩm quyền", "cơ quan nhà", "quan nhà nước", "văn bản quy",
  "bản quy phạm", "quy phạm pháp", "phạm pháp luật", "thực hiện pháp", "hiện pháp luật", "việc pháp luật", "những việc pháp", "làm những việc",
  "nhà nước có", "của nhà nước", "pháp luật quy", "luật quy định", "của hiến pháp", "theo hiến pháp", "hiến pháp năm", "pháp năm 2013",
  "năm 2013 sửa", "2013 sửa đổi", "sửa đổi bổ", "đổi bổ sung", "bổ sung năm", "sung năm 2025", "uỷ ban nhân", "ban nhân dân", "hội đồng nhân",
  "đồng nhân dân", "nhân dân cấp", "của nhân dân", "nhân dân do", "nước cộng hoà", "cộng hoà xã", "hoà xã hội", "xã hội chủ", "hội chủ nghĩa",
  "chủ nghĩa việt", "nghĩa việt nam", "các văn bản", "cá nhân tổ", "nhân tổ chức", "mọi cá nhân", "quy định trong", "của quốc hội", "mà pháp luật",
  "hiến pháp quy", "pháp quy định", "hiến pháp có", "của đất nước", "phải thực hiện", "vì quy định", "được pháp luật", "ban hành loại", "hành loại văn",
  "loại văn bản", "văn bản nào", "được ban hành", "ban hành văn", "hành văn bản", "thẩm quyền ban", "quyền ban hành", "áp dụng pháp", "dụng pháp luật",
  "trong xã hội", "có hiệu lực", "điều pháp luật", "của môi trường", "tế bào được", "nhân dân xã", "tế bào nào", "mỗi tế bào", "tế bào tạo"]);
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
// Đã xem tay (15/12/2026): tên hình thức thực hiện pháp luật trong lời giải, ý đúng/sai hay đề bài định nghĩa của câu khác (chỉ gợi cách phân
// loại, không cho biết tình huống của câu kia thuộc hình thức nào), tên văn bản và cơ quan ban hành ở lời giải câu khác (không nói thứ bậc).
const DA_XEM = [
  "kt2#6 → kt1#10: pháp lệnh",
  "kt1#17 → kt1#15: thi hành pháp",
  "kt1#17 → kt1#15: hành pháp luật",
  "kt2#14 → kt1#15: thi hành pháp",
  "kt2#14 → kt1#15: hành pháp luật",
  "kt2#17 → kt1#15: thi hành pháp",
  "kt2#17 → kt1#15: hành pháp luật",
  "kt1#17 → kt1#16: tuân thủ pháp",
  "kt1#17 → kt1#16: thủ pháp luật",
  "kt2#13 → kt1#16: tuân thủ pháp",
  "kt2#13 → kt1#16: thủ pháp luật",
  "kt2#17 → kt1#16: tuân thủ pháp",
  "kt2#17 → kt1#16: thủ pháp luật",
  "kt1#14 → kt2#15: sử dụng pháp",
  "kt1#17 → kt2#15: sử dụng pháp",
  "kt2#17 → kt2#15: sử dụng pháp"
];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 6 400”, “là 25 phút”, cụm của đáp án bằng chữ
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Nhóm nào sau đây gồm toàn vi sinh vật nhân sơ?"), khacK = tim("Pháp luật được bảo đảm thực hiện bằng");
  assert.deepEqual(thuLo([tim("thời gian thế hệ là 30 phút. Nuôi 200 tế bào"), gia(khac, "Ví dụ: N = 6 400.")]), ["6 400 "]);
  assert.deepEqual(thuLo([tim("Nuôi cấy 500 tế bào vi khuẩn"), gia(khac, "Thời gian thế hệ là 25 phút.")]), ["25 phút"]);
  assert.deepEqual(thuLo([tim("Nuôi cấy 500 tế bào vi khuẩn"), gia(khac, "Có 25 tế bào.")]), []);
  assert.deepEqual(thuLo([tim("có thể tạo nội bào tử"), gia(khac, "Nhờ đó vi khuẩn tồn tại qua lúc bất lợi.")]), ["vi khuẩn tồn", "khuẩn tồn tại", "tồn tại qua", "tại qua lúc", "qua lúc bất", "lúc bất lợi"]);
  assert.deepEqual(thuLo([tim("Chị Trâm là một ca sĩ nổi tiếng"), gia(khacK, "Đây là tính quyền lực, bắt buộc chung.")]), ["tính quyền lực", "quyền lực bắt", "lực bắt buộc", "bắt buộc chung"]);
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
const TU_CHUNG = [...CHU_DE_SH, ...CHU_DE_KT, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "bạn hãy đọc tình huống và trả lời câu hỏi",
  // Sinh học: tên bài, thuật ngữ như sách
  "Sinh học 10", "chu kì tế bào", "kì trung gian", "điểm kiểm soát", "thoi phân bào", "mặt phẳng xích đạo", "cặp NST tương đồng", "tế bào sinh dục sơ khai",
  "tế bào mầm sinh dục", "tinh bào sơ cấp", "noãn sơ cấp", "chromatid không chị em", "công nghệ tế bào thực vật", "công nghệ tế bào động vật", "tế bào gốc phôi",
  "tế bào gốc trưởng thành", "liệu pháp tế bào gốc", "liệu pháp gene", "nhân bản vô tính vật nuôi", "nuôi cấy mô", "lai tế bào sinh dưỡng", "nuôi cấy hạt phấn",
  "vi sinh vật nhân sơ", "vi sinh vật nhân thực", "nuôi cấy không liên tục", "nuôi cấy liên tục", "pha tiềm phát", "pha luỹ thừa", "pha cân bằng", "pha suy vong",
  "thời gian thế hệ", "nội bào tử", "vi sinh vật ưa nhiệt", "Archaea sinh methane", "vi khuẩn cố định nitrogen", "Chương 7 (virus)",
  // GDKT&PL: tên bài, tên văn bản, cơ quan, thuật ngữ, quy định như sách
  "Giáo dục kinh tế và pháp luật 10", "Phần hai Giáo dục pháp luật", "khái niệm, đặc điểm, vai trò của pháp luật", "khái niệm, đặc điểm, vị trí của Hiến pháp",
  "nội dung cơ bản của Hiến pháp về chế độ chính trị", "nước Cộng hoà xã hội chủ nghĩa Việt Nam", "Cộng hoà xã hội chủ nghĩa Việt Nam", "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)",
  "tính quy phạm phổ biến", "tính quyền lực, bắt buộc chung", "tính xác định chặt chẽ về mặt hình thức", "hệ thống pháp luật Việt Nam", "văn bản quy phạm pháp luật",
  "văn bản áp dụng pháp luật", "Nghị quyết của Hội đồng nhân dân cấp", "Quyết định của Uỷ ban nhân dân cấp", "chế định pháp luật", "quy phạm pháp luật", "Luật Ban hành văn bản quy phạm pháp luật", "Bộ Giáo dục và Đào tạo",
  "Uỷ ban thường vụ Quốc hội", "thực hiện pháp luật", "tuân thủ pháp luật", "thi hành pháp luật", "sử dụng pháp luật", "áp dụng pháp luật", "cơ quan nhà nước có thẩm quyền",
  "Nhà nước pháp quyền xã hội chủ nghĩa của Nhân dân, do Nhân dân, vì Nhân dân", "giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức",
  "dân chủ trực tiếp và dân chủ đại diện", "Mặt trận Tổ quốc Việt Nam", "Uỷ ban dự thảo Hiến pháp", "Ngày Tuyên ngôn độc lập 2 tháng 9 năm 1945",
  "đa phương hoá, đa dạng hoá"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
const chuMoi = (q) => chu(q).concat(MON.find((m) => m.kho.includes(q)).DE.map((id) => bank(id).note).filter((nt, i, a) => a.indexOf(nt) === i && bank(q.src).note === nt));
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
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 10 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 10: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
