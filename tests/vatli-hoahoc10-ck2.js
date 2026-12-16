// Kiểm tra ngân hàng Vật lí 10 và Hoá học 10 cuối năm của Phiên N10-ck2-vatli-hoahoc (data/banks/10-vatli.js, data/banks/10-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc10-gk2.js; số đề,
// số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề,
// đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 21, 23–29, 31–34): ôn moment lực (quy tắc moment, cánh tay đòn d = l · sin α), công suất (cả lúc lực không sinh công), cơ
// năng, hiệu suất; động lượng p = m · v, xung lượng của lực F · Δt = Δp (cả khi vật đổi chiều), bảo toàn động lượng (va chạm đàn hồi, va
// chạm mềm, chuyển động bằng phản lực); tốc độ góc ω = 2π : T, v = ω · r, gia tốc hướng tâm a = ω² · r, lực hướng tâm, ma sát nghỉ làm
// lực hướng tâm ở khúc cua; định luật Hooke F = k · Δl, áp suất chất lỏng p = p_a + ρ · g · h, Δp = ρ · g · Δh, lực ép F = p · S. Đọc lại
// hình: hai xe lăn trước và sau va chạm (tên xe, chiều và chữ của mũi tên vận tốc khớp đề), quỹ đạo tròn (chiều chuyển động theo cung mũi
// tên, mũi tên tiếp tuyến, hướng về tâm, ra xa tâm), đồ thị trên lưới (lực đàn hồi theo độ biến dạng), bể nước (độ sâu của các điểm đọc
// từ đường kích thước, cùng tỉ lệ).
// Hoá học (Bài 15, 17, 19, 21, 22): số oxi hoá theo quy tắc của sách, chất oxi hoá, chất khử, chỗ ghi số oxi hoá thay đổi trong chữ; mọi
// phương trình cân bằng nguyên tố và điện tích; tính theo phương trình (nguyên tử khối đề cho đúng bảng, thể tích mol khí 24,79 L/mol, chất
// hết, chất dư); biến thiên enthalpy theo nhiệt tạo thành chuẩn (Bảng 17.1 của sách) và theo năng lượng liên kết (Bảng 12.2); tốc độ trung
// bình v = −(1/a) · ΔC : Δt, biểu thức tốc độ của phản ứng đơn giản, hệ số nhiệt độ Van't Hoff (tốc độ tăng γ^(Δt/10) lần); đồ thị nồng độ
// theo thời gian đọc lại bằng code.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; tên chất, dấu thanh như sách),
// lời dặn (phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”), sáu mã gắn vào ck2-l10 và
// phạm vi Vật lí, Hoá học của kì thi, mức độ và ma trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới theo tên chương
// của Vật lí, tên bài của Hoá học), mỗi chủ đề mới ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công văn 7991 (mỗi
// kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không
// dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn,
// không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề
// bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề”
// rút chung; đã xem ghi ở DA_XEM), đề bài không gần trùng câu của 9-khtn.js, 8-khtn.js, 12-vatli.js, 12-hoahoc.js và kho giữa kì II (cặp
// hai âm tiết chung). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in
// chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc10-ck2.js → in MATH OK.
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
   BAI: chủ đề và các bài của chủ đề. Phần ôn: đúng chữ chủ đề của kho giữa kì II cùng môn (Vật lí: tên các bài nối bằng “. ”; Hoá học: đề
   mục của bài, OCR là chữ đã bỏ dấu tìm trong các trang của bài đó). Phần trọng tâm (ON: false): Vật lí theo tên chương (CHUONG, đối chiếu
   mục lục), Hoá học theo tên bài (OCR tìm trong các trang của bài). KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng; NHAC:
   các ý lời dặn phải có (phạm vi, trường học khác phạm vi). */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-10", ki: "vl", PHAM_VI: "Vật lí: Bài 21, 23–29, 31–34, trọng tâm Bài 28–34.",
    BAI: [["Moment lực. Cân bằng của vật rắn", [21], null, true], ["Năng lượng. Công cơ học. Công suất", [23, 24], null, true],
      ["Động năng, thế năng. Cơ năng và định luật bảo toàn cơ năng", [25, 26], null, true], ["Hiệu suất", [27], null, true],
      ["Động lượng", [28, 29], "V", false], ["Chuyển động tròn đều", [31, 32], "VI", false], ["Biến dạng của vật rắn. Áp suất chất lỏng", [33, 34], "VII", false]],
    KHONG: { 22: /^Thực hành/, 30: /^Thực hành/ },
    NHAC: ["Cuối năm (sách Kết nối tri thức, Vật lí 10, Bài 21, 23–29, 31–34)", "động lượng (Bài 28–29)", "chuyển động tròn đều (Bài 31–32)",
      "Trường chỉ kiểm tra Chương V–VII hay không kiểm tra Bài 33–34"] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-10", ki: "hh", PHAM_VI: "Hoá học: Bài 15, 17, 19, 21–22, trọng tâm Bài 19, 21–22.",
    BAI: [["Số oxi hoá", [15], "so oxi hoa", true], ["Phản ứng oxi hoá – khử", [15], "phan ung oxi hoa khu", true],
      ["Phản ứng toả nhiệt, phản ứng thu nhiệt", [17], "phan ung toa nhiet phan ung thu nhiet", true],
      ["Tính biến thiên enthalpy của phản ứng", [17], "bien thien enthalpy cua phan ung theo nhiet tao thanh", true],
      ["Tốc độ phản ứng", [19], "toc do phan ung", false], ["Nhóm halogen", [21], "nhom halogen", false],
      ["Hydrogen halide. Muối halide", [22], "hydrogen halide muoi halide", false]],
    KHONG: { 16: /^Ôn tập/, 18: /^Ôn tập/, 20: /^Ôn tập/ },
    NHAC: ["Cuối năm (sách Kết nối tri thức, Hoá học 10, Bài 15, 17, 19, 21, 22)", "tốc độ phản ứng (Bài 19)", "khoảng ba phần tư số câu",
      "Các bài ôn tập chương không có chủ đề riêng"] }
];
const ten = new Map(), monCua = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-ck2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-ck2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Cuối năm · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Cuối năm · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "10-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix;
  m.cu.forEach((q) => ten.set(q, q.src.replace(m.ma + "10-gk2-de", m.ki + "gk") + "#" + (cu.questions.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck2-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l10 ghi “" + m.PHAM_VI + "”");
  });
}
/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, luỹ thừa của 10 viết “1,2 · 10⁻⁴”, dấu “+” trước số dương khi cần
   (“+227,0 kJ/mol”). */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−+-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?(?: · 10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?";
const val = (s) => {
  const m = /^([−+-]?\d{1,3}(?: \d{3})*(?:,\d+)?)(?: · 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$/.exec(String(s).trim());
  assert.ok(m, "không đọc được số “" + s + "”");
  const e = m[2] ? +[...m[2]].map((c) => (c === "⁻" ? "-" : SUP.indexOf(c))).join("") : 0;
  return +m[1].replace(/ /g, "").replace("−", "-").replace("+", "").replace(",", ".") * 10 ** e;
};
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"; vnf giữ đủ d chữ số thập phân (4 → "4,0")
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const vnf = (x, d) => { const [a, b] = Math.abs(x).toFixed(d).split("."); return (x < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };
const G = (q) => { const [g] = so(q.q, "g = # m/s²"); assert.ok(g === 10 || g === 9.8, "g ghi rõ trong đề"); return g; };
// số đo ghi trong một ý của câu đúng/sai: so(ý, mẫu) rồi so với giá trị tính được
const yGan = (y, mau, v, e = 1e-9) => gan(so(y, mau)[0], v, e);

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const same = (p, q, e = 0.06) => dist(p, q) < e;
const denDoan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return dist(p, [a[0] + t * d[0], a[1] + t * d[1]]); };
// khoảng cách từ điểm p tới đường thẳng qua a, b (không giới hạn đoạn)
const denDuong = (p, a, b) => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / dist(a, b);
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/vatli-hoahoc12-gk2.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// mũi tên tam giác: đỉnh đối diện cạnh ngắn nhất là đầu mũi tên; trả về đầu, gốc (trung điểm cạnh đối diện) và hướng (theo toạ độ hình)
const muiTen = (q) => {
  const canh = [0, 1, 2].map((i) => dist(q[(i + 1) % 3], q[(i + 2) % 3])), i = canh.indexOf(Math.min(...canh));
  const goc = [(q[(i + 1) % 3][0] + q[(i + 2) % 3][0]) / 2, (q[(i + 1) % 3][1] + q[(i + 2) % 3][1]) / 2];
  return { dau: q[i], goc, v: [q[i][0] - goc[0], q[i][1] - goc[1]] };
};
// chữ đậm một chữ cái (tên điểm) gần điểm p
const tenGan = (T, p, r = 26) => { const t = T.filter((u) => u.b && /^[A-Z]$/.test(u.t) && dist([u.at[0] + 5, u.at[1] - 5], p) < r); return t.map((u) => u.t); };

/* Hai xe lăn trước, sau va chạm: mỗi hàng có tiêu đề (“Trước va chạm”, “Sau va chạm”) và mặt đường (đoạn muted nằm ngang); xe là hình chữ
   nhật 64 × 30 nền surface viền ink, tên xe là chữ đậm một chữ cái giữa thân, hai bánh (chấm ink bán kính 4) chạm mặt đường; mũi tên vận tốc
   (đoạn acc nằm ngang và đầu tam giác acc) ở ngay trên thân xe, nằm trong bề ngang của xe, chữ ghi tốc độ (“2 m/s”, “?”) căn giữa ngay trên
   mũi tên; xe không có mũi tên thì có chữ “đứng yên” trên thân. Trả về từng hàng: tên xe → { d: chiều (+1 sang phải, −1 sang trái, 0 đứng
   yên), v: chữ ghi }. */
const docVaCham = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line"), P = tags(svg, "polygon"), C = tags(svg, "circle");
  const xe = tags(svg, "rect").filter((r) => r.fill === "surface" && r.stroke === "ink").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height }));
  assert.ok(xe.length >= 2 && xe.every((r) => r.w === 64 && r.h === 30), at + ": các xe là hình chữ nhật 64 × 30");
  const tieu = T.filter((t) => t.t === "Trước va chạm" || t.t === "Sau va chạm").sort((a, b) => a.at[1] - b.at[1]);
  assert.ok(tieu.length >= 1 && tieu[0].t === "Trước va chạm" && new Set(tieu.map((t) => t.t)).size === tieu.length, at + ": hàng trước va chạm ở trên, mỗi hàng một tiêu đề");
  const hangCua = (y) => tieu.filter((t) => t.at[1] < y).length - 1;
  const mui = L.filter((l) => l.stroke === "acc").map((l) => {
    assert.ok(l.y1 === l.y2, at + ": mũi tên vận tốc nằm ngang"); const [a, b] = ends(l);
    const dau = P.filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points))).filter((m) => same(m.goc, a, 0.5) || same(m.goc, b, 0.5));
    assert.equal(dau.length, 1, at + ": mỗi mũi tên có một đầu"); const d = Math.sign(dau[0].v[0]); assert.ok(d !== 0 && Math.abs(dau[0].v[1]) < 0.06, at + ": đầu mũi tên nằm ngang");
    const x0 = Math.min(a[0], b[0], dau[0].dau[0]), x1 = Math.max(a[0], b[0], dau[0].dau[0]);
    const nhan = T.filter((t) => t.anchor === "middle" && t.at[0] > x0 && t.at[0] < x1 && t.at[1] < a[1] && t.at[1] > a[1] - 16); assert.equal(nhan.length, 1, at + ": mỗi mũi tên có một chữ ghi tốc độ ngay trên");
    assert.ok(/^(?:\d+(?:,\d+)? m\/s|\?)$/.test(nhan[0].t), at + ": chữ ghi tốc độ: " + nhan[0].t);
    return { y: a[1], x0, x1, d, v: nhan[0].t };
  });
  assert.equal(P.filter((p) => p.fill === "acc").length, mui.length, at + ": đầu mũi tên nào cũng có thân");
  const hang = tieu.map((t) => ({ tieuDe: t.t, xe: {} }));
  xe.forEach((r) => {
    const tenX = T.filter((t) => t.b && /^[A-Z]$/.test(t.t) && t.at[0] > r.x && t.at[0] < r.x + r.w && t.at[1] > r.y && t.at[1] < r.y + r.h); assert.equal(tenX.length, 1, at + ": mỗi xe có một tên");
    const banh = C.filter((c) => c.fill === "ink" && +c.r === 4 && +c.cx > r.x && +c.cx < r.x + r.w && gan(+c.cy, r.y + r.h + 4)); assert.equal(banh.length, 2, at + ": mỗi xe hai bánh");
    assert.ok(L.some((l) => l.stroke === "muted" && l.y1 === l.y2 && gan(+l.y1, r.y + r.h + 8) && +l.x1 <= r.x && +l.x2 >= r.x + r.w), at + ": bánh xe chạm mặt đường");
    const m = mui.filter((u) => u.y < r.y && u.y > r.y - 16 && u.x0 >= r.x - 0.06 && u.x1 <= r.x + r.w + 0.06); assert.ok(m.length <= 1, at + ": mỗi xe nhiều nhất một mũi tên");
    const k = hangCua(r.y); assert.ok(k >= 0, at + ": xe nằm dưới tiêu đề của hàng"); assert.ok(!(tenX[0].t in hang[k].xe), at + ": tên xe không lặp trong một hàng");
    if (m.length) hang[k].xe[tenX[0].t] = { d: m[0].d, v: m[0].v };
    else { const dy = T.filter((t) => t.t === "đứng yên" && t.at[0] > r.x && t.at[0] < r.x + r.w && t.at[1] < r.y && t.at[1] > r.y - 16); assert.equal(dy.length, 1, at + ": xe không có mũi tên thì ghi “đứng yên”"); hang[k].xe[tenX[0].t] = { d: 0, v: "đứng yên" }; }
  });
  assert.equal(mui.length, sum(hang.map((h) => Object.values(h.xe).filter((x) => x.d !== 0).length)), at + ": mũi tên nào cũng thuộc một xe");
  chuHinh(svg, at);
  return hang;
};
/* Quỹ đạo tròn: đường tròn ink không tô (tâm O có chấm ink và chữ đậm “O”); vật ở M là chấm ink bán kính 4 trên đường tròn (chữ đậm “M”); các
   mũi tên acc vẽ từ M (thân là đoạn, đầu tam giác), mỗi mũi tên có nhãn “(k)” ở gần đầu; chiều chuyển động là một cung tròn muted đồng tâm
   (path “M … A r r 0 0 s …”) có đầu tam giác muted ở cuối cung. Trả về chiều chuyển động (“ngược chiều kim đồng hồ” hay “cùng chiều kim đồng
   hồ”) và hướng của từng mũi tên: “về tâm”, “ra xa tâm”, “theo chiều chuyển động”, “ngược chiều chuyển động” (hai hướng sau: vuông góc với OM). */
const docTron = (svg, at) => {
  const C = tags(svg, "circle"), T = texts(svg), L = tags(svg, "line"), P = tags(svg, "polygon");
  const vong = C.filter((c) => c.fill === "none" && c.stroke === "ink"); assert.equal(vong.length, 1, at + ": một đường tròn quỹ đạo");
  const O = [+vong[0].cx, +vong[0].cy], R = +vong[0].r;
  assert.ok(C.some((c) => c.fill === "ink" && same([+c.cx, +c.cy], O)) && tenGan(T, O).includes("O"), at + ": tâm O có chấm và tên");
  const Ms = C.filter((c) => c.fill === "ink" && +c.r === 4 && Math.abs(dist([+c.cx, +c.cy], O) - R) < 0.06); assert.equal(Ms.length, 1, at + ": một điểm M trên quỹ đạo");
  const M = [+Ms[0].cx, +Ms[0].cy]; assert.ok(tenGan(T, M).includes("M"), at + ": điểm M có tên");
  // chiều chuyển động: cung tròn đồng tâm, đầu mũi tên ở cuối cung (sweep 0: ngược chiều kim đồng hồ khi nhìn hình)
  const cung = [...svg.matchAll(/<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 0 ([01]) ([\d.]+) ([\d.]+)"[^>]*stroke="muted"/g)];
  assert.equal(cung.length, 1, at + ": một cung chỉ chiều chuyển động");
  const [, ax, ay, rc, rc2, sw, bx, by] = cung[0].map(Number), A_ = [ax, ay], B_ = [bx, by];
  assert.ok(rc === rc2 && Math.abs(dist(A_, O) - rc) < 0.1 && Math.abs(dist(B_, O) - rc) < 0.1 && rc > R, at + ": cung đồng tâm, nằm ngoài quỹ đạo");
  const dauCung = P.filter((p) => p.fill === "muted").map((p) => muiTen(pts(p.points)));
  assert.ok(dauCung.length === 1 && dist(dauCung[0].goc, B_) < 0.1, at + ": đầu mũi tên ở cuối cung");
  const nguoc = sw === 0; // hệ toạ độ của hình có trục đứng hướng xuống: sweep 0 là ngược chiều kim đồng hồ khi nhìn
  // hướng tiếp tuyến theo chiều chuyển động ở đầu cung phải khớp đầu mũi tên của cung
  const tiepTuyen = (p) => { const r = [p[0] - O[0], p[1] - O[1]], t = nguoc ? [r[1], -r[0]] : [-r[1], r[0]], l = Math.hypot(...t); return [t[0] / l, t[1] / l]; };
  const tB = tiepTuyen(B_), vB = dauCung[0].v, lv = Math.hypot(...vB); assert.ok((tB[0] * vB[0] + tB[1] * vB[1]) / lv > 0.95, at + ": đầu mũi tên của cung theo chiều chuyển động");
  const mui = {};
  L.filter((l) => l.stroke === "acc").forEach((l) => {
    const [a, b] = ends(l); assert.ok(same(a, M), at + ": mũi tên vẽ từ M");
    const dau = P.filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points))).filter((m) => same(m.goc, b, 0.5)); assert.equal(dau.length, 1, at + ": mỗi mũi tên có một đầu");
    const tip = dau[0].dau, u = [(tip[0] - M[0]) / dist(tip, M), (tip[1] - M[1]) / dist(tip, M)], vt = [(O[0] - M[0]) / R, (O[1] - M[1]) / R], tt = tiepTuyen(M);
    const nhan = T.filter((t) => /^\(\d\)$/.test(t.t) && dist([t.at[0], t.at[1] - 5], tip) < 30); assert.equal(nhan.length, 1, at + ": mỗi mũi tên có một nhãn ở gần đầu");
    const d = (p) => u[0] * p[0] + u[1] * p[1];
    const huong = d(vt) > 0.999 ? "về tâm" : d(vt) < -0.999 ? "ra xa tâm" : d(tt) > 0.999 ? "theo chiều chuyển động" : d(tt) < -0.999 ? "ngược chiều chuyển động" : null;
    assert.ok(huong, at + ": mũi tên " + nhan[0].t + " hướng về tâm, ra xa tâm hoặc theo tiếp tuyến"); assert.ok(!(nhan[0].t in mui), at + ": nhãn không lặp"); mui[nhan[0].t] = huong;
  });
  assert.equal(Object.keys(mui).length, P.filter((p) => p.fill === "acc").length, at + ": đầu mũi tên nào cũng có thân");
  chuHinh(svg, at);
  return { chieu: nguoc ? "ngược chiều kim đồng hồ" : "cùng chiều kim đồng hồ", mui };
};
/* Bể nước: nước là hình chữ nhật acc-soft (cạnh trên là mặt thoáng, có vạch acc), thành bể là đường gấp khúc ink; mỗi điểm là chấm ink bán
   kính 4 trong nước, tên là chữ đậm; độ sâu của điểm ghi trên một đường kích thước thẳng đứng muted đi từ mặt thoáng xuống ngang điểm, có vạch
   ở hai đầu, đường gióng nét đứt từ điểm sang, chữ “<số> m” ở cạnh giữa đường kích thước. Mọi độ sâu cùng một tỉ lệ. Trả về độ sâu (m) của
   từng điểm. */
const docBinh = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line"), C = tags(svg, "circle");
  const nuoc = tags(svg, "rect").filter((r) => r.fill === "acc-soft"); assert.equal(nuoc.length, 1, at + ": một khối nước");
  const n = { x: +nuoc[0].x, y: +nuoc[0].y, w: +nuoc[0].width, h: +nuoc[0].height }, mat = n.y;
  assert.ok(L.some((l) => l.stroke === "acc" && l.y1 === l.y2 && gan(+l.y1, mat) && gan(+l.x1, n.x) && gan(+l.x2, n.x + n.w)), at + ": có vạch mặt thoáng");
  const thanh = tags(svg, "polyline").filter((p) => p.stroke === "ink"); assert.equal(thanh.length, 1, at + ": một thành bể");
  const tb = pts(thanh[0].points); assert.ok(gan(tb[1][1], n.y + n.h) && gan(tb[1][0], n.x) && gan(tb[2][0], n.x + n.w) && tb[0][1] < mat, at + ": thành bể ôm khối nước, cao hơn mặt thoáng");
  const diem = C.filter((c) => c.fill === "ink" && +c.r === 4).map((c) => ({ p: [+c.cx, +c.cy] }));
  assert.ok(diem.length >= 2, at + ": có các điểm trong nước");
  let k = null; const sau = {};
  diem.forEach((d) => {
    const [x, y] = d.p; assert.ok(x > n.x && x < n.x + n.w && y > mat && y < n.y + n.h, at + ": điểm nằm trong nước");
    const tn = tenGan(T, d.p); assert.equal(tn.length, 1, at + ": mỗi điểm có một tên");
    const kt = L.filter((l) => l.stroke === "muted" && l.x1 === l.x2 && !l["stroke-dasharray"] && gan(Math.min(+l.y1, +l.y2), mat) && gan(Math.max(+l.y1, +l.y2), y));
    assert.equal(kt.length, 1, at + ": điểm " + tn[0] + " có một đường kích thước từ mặt thoáng"); const X = +kt[0].x1;
    assert.ok(X > n.x + n.w, at + ": đường kích thước ở ngoài bể");
    [mat, y].forEach((yy) => assert.ok(L.some((l) => l.stroke === "muted" && l.y1 === l.y2 && gan(+l.y1, yy) && gan(+l.x1, X - 6) && gan(+l.x2, X + 6)), at + ": vạch ở đầu đường kích thước"));
    assert.ok(L.some((l) => l.stroke === "muted" && l["stroke-dasharray"] && l.y1 === l.y2 && gan(+l.y1, y) && +l.x1 <= x + 6 && gan(+l.x2, X)), at + ": đường gióng nét đứt từ điểm " + tn[0]);
    const so_ = T.filter((t) => /^\d+(?:,\d+)? m$/.test(t.t) && gan(t.at[1], (mat + y) / 2 + 5) && Math.abs(t.at[0] - X) <= 8); assert.equal(so_.length, 1, at + ": đường kích thước của " + tn[0] + " có một số đo ở giữa");
    const h = val(so_[0].t.replace(" m", "")), kk = h / (y - mat);
    if (k === null) k = kk; else assert.ok(gan(k, kk, 1e-6), at + ": các độ sâu cùng tỉ lệ");
    sau[tn[0]] = h;
  });
  chuHinh(svg, at);
  return sau;
};
/* Đồ thị trên lưới (như tests/vatli-hoahoc10-gk2.js): hai trục ink nét 1,5 cắt nhau ở gốc O, có mũi tên; đường lưới màu line cách đều,
   mỗi vạch một số, số tỉ lệ với khoảng cách tới gốc; tên trục “F (N)”, “Δl (cm)”, “C (mol/L)”, “t (phút)”; mỗi đường biểu diễn là một polyline
   nét 2,5 nằm trong lưới, hoành độ không giảm (cho phép đoạn thẳng đứng ở chỗ lực đổi giá trị); có nhiều đường thì mỗi đường có một
   nhãn đậm ở gần một đầu. Trả về tên hai trục và các đường (theo giá trị). */
const docLuoi = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), sx = (v) => v.map(Number).sort((a, b) => a - b);
  const doc = sx(L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => l.x1)), ngang = sx(L.filter((l) => l.stroke === "line" && l.y1 === l.y2).map((l) => l.y1));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5"), tx = truc.filter((l) => l.y1 === l.y2), ty = truc.filter((l) => l.x1 === l.x2);
  assert.ok(tx.length === 1 && ty.length === 1 && truc.length === 2, at + ": một trục ngang, một trục đứng");
  const O = [+ty[0].x1, +tx[0].y1], X2 = +tx[0].x2, Y2 = +ty[0].y2;
  assert.ok(+tx[0].x1 === O[0] && X2 > O[0] && +ty[0].y1 >= O[1] && Y2 < O[1], at + ": trục ngang đi từ gốc O sang phải, trục đứng đi lên");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.some((p) => p[1] === O[1] && p[0] > X2) && dau.some((p) => p[0] === O[0] && p[1] < Y2), at + ": đầu hai trục có mũi tên");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 26), at + ": chữ O ở gốc");
  const bx = doc[0] - O[0], tren = ngang.filter((y) => y < O[1]).reverse(), by = O[1] - tren[0];
  assert.ok(ngang.every((y) => y < O[1]), at + ": đồ thị không có phần âm");
  doc.forEach((x, i) => assert.ok(Math.abs(x - O[0] - (i + 1) * bx) < 0.06, at + ": lưới đều theo chiều ngang"));
  tren.forEach((y, j) => assert.ok(Math.abs(O[1] - y - (j + 1) * by) < 0.06, at + ": lưới đều theo chiều đứng"));
  const top = tren[tren.length - 1], phai = doc[doc.length - 1];
  L.filter((l) => l.stroke === "line").forEach((l) => assert.ok(l.x1 === l.x2 ? +l.y1 === top && +l.y2 === O[1] : +l.x1 === O[0] && +l.x2 === phai, at + ": vạch lưới đi hết phần đồ thị"));
  const SO = /^\d+(?:,\d+)?$/, soX = T.filter((t) => SO.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => SO.test(t.t) && t.anchor === "end");
  assert.ok(soX.length + soY.length === T.filter((t) => SO.test(t.t)).length, at + ": số ở trục ngang căn giữa, ở trục đứng căn phải");
  doc.forEach((x) => assert.equal(soX.filter((t) => Math.abs(t.at[0] - x) < 0.06).length, 1, at + ": mỗi vạch dọc có một số"));
  ngang.forEach((y) => assert.equal(soY.filter((t) => Math.abs(t.at[1] - 5 - y) < 0.06).length, 1, at + ": mỗi vạch ngang có một số"));
  soX.forEach((t) => assert.ok(doc.some((x) => Math.abs(x - t.at[0]) < 0.06) && t.at[1] > O[1] + 10, at + ": số " + t.t + " ở trục ngang dưới một vạch dọc"));
  soY.forEach((t) => assert.ok(ngang.some((y) => Math.abs(y - (t.at[1] - 5)) < 0.06) && t.at[0] < O[0], at + ": số " + t.t + " ở trục đứng trái một vạch ngang"));
  const kx = val(soX[0].t) / (soX[0].at[0] - O[0]), ky = val(soY[0].t) / (O[1] - (soY[0].at[1] - 5));
  soX.forEach((t) => assert.ok(gan(val(t.t), kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(val(t.t), ky * (O[1] - (t.at[1] - 5)), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const V = (p) => [(p[0] - O[0]) * kx, (O[1] - p[1]) * ky];
  const tenTruc = T.filter((t) => /^(?:F \(N\)|Δl \(cm\)|C \(mol\/L\)|t \(phút\))$/u.test(t.t)); assert.equal(tenTruc.length, 2, at + ": tên hai trục");
  const tenX = tenTruc.filter((t) => dist(t.at, [X2, O[1]]) < 30), tenY = tenTruc.filter((t) => dist(t.at, [O[0], Y2]) < 30);
  assert.ok(tenX.length === 1 && tenY.length === 1 && tenX[0] !== tenY[0], at + ": tên trục ở đầu mỗi trục");
  const pl = tags(svg, "polyline").filter((p) => p["stroke-width"] === "2.5"); assert.ok(pl.length >= 1 && pl.length === tags(svg, "polyline").length, at + ": các đường biểu diễn");
  const nhan = T.filter((t) => t.b);
  const duong = pl.map((p) => {
    const d = pts(p.points);
    d.forEach((q) => assert.ok(q[0] >= O[0] - 0.06 && q[0] <= phai + 0.06 && q[1] >= top - 0.06 && q[1] <= O[1] + 0.06, at + ": đường biểu diễn nằm trong lưới"));
    d.slice(1).forEach((q, i) => assert.ok(q[0] >= d[i][0] && !(q[0] === d[i][0] && q[1] === d[i][1]), at + ": đường biểu diễn đi theo trục ngang"));
    let ten_ = null;
    if (pl.length > 1) { const t = nhan.filter((u) => [d[0], d[d.length - 1]].some((e) => dist([u.at[0] + 8, u.at[1] - 5], e) < 30)); assert.equal(t.length, 1, at + ": mỗi đường có một nhãn ở gần một đầu"); ten_ = t[0].t; }
    return { ten: ten_, mau: p.stroke, net: d.map(V) };
  });
  if (pl.length > 1) assert.equal(new Set(duong.map((d) => d.ten)).size, duong.length, at + ": nhãn các đường khác nhau");
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, duong };
};
// giá trị của đường gấp khúc tại hoành độ t (nội suy tuyến tính; ở chỗ thẳng đứng lấy giá trị bên trái)
const tai = (net, t) => { for (let i = 1; i < net.length; i++) { const [a, b] = [net[i - 1], net[i]]; if (b[0] > a[0] && t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } assert.fail("không có giá trị tại " + t); };
// diện tích dưới đường gấp khúc từ a đến b (công của lực trên đồ thị lực – quãng đường)
const dienTich = (net, a, b) => { let s = 0; for (let i = 1; i < net.length; i++) { const [p, q] = [net[i - 1], net[i]]; const l = Math.max(a, p[0]), r = Math.min(b, q[0]); if (r > l) s += ((tai([p, q], l) + tai([p, q], r)) / 2) * (r - l); } return s; };
/* ---------- hoá học: công thức, phương trình (có trạng thái), số oxi hoá ---------- */
// "Fe₂(SO₄)₃" → { Fe: 2, S: 3, O: 12 }
const congThuc = (f) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = doc(); assert.equal(f[i], ")", "thiếu ) trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += f[i++];
      const nhan = k ? +[...k].map((c) => SUB.indexOf(c)).join("") : 1;
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * nhan));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
const NTK = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Mn: 55, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127 };
const KL = (f, nt = NTK) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in nt, "thiếu nguyên tử khối của " + e + " (" + f + ")"); return s + nt[e] * c; }, 0);
// chất trong phương trình: hệ số, công thức, điện tích (²⁺, ⁻…), trạng thái (s, l, g, aq)
const CHAT = "(?:\\d+)?(?:[A-Z][a-z]?|\\()[A-Za-z₀-₉()]*(?:[²³]?[⁺⁻])?";
const PT = new RegExp(`(?<![\\p{L}\\p{N}₀-₉])${CHAT}(?: \\+ ${CHAT})* (?:→|⟶) ${CHAT}(?: \\+ ${CHAT})*`, "gu");
const loai = (t) => {
  const m = /^(\d*)(.+?)(?:\((s|l|g|aq)\))?$/u.exec(t.trim()); assert.ok(m, "không đọc được chất " + t);
  const c = /^(.+?)([²³]?)([⁺⁻]?)$/u.exec(m[2]);
  return { k: m[1] ? +m[1] : 1, f: c[1], tt: m[3] || "", ten: c[1] + c[2] + c[3] + (m[3] ? "(" + m[3] + ")" : ""), q: c[3] ? (c[3] === "⁺" ? 1 : -1) * (c[2] ? SUP.indexOf(c[2]) : 1) : 0 };
};
const tach = (pt) => pt.split(/ (?:→|⟶) /).map((v) => v.split(" + ").map(loai));
const demVe = (ve, he) => { const o = {}; let q = 0; ve.forEach((s, i) => { const k = he ? he[i] : s.k; Object.entries(congThuc(s.f)).forEach(([e, c]) => (o[e] = (o[e] || 0) + k * c)); q += k * s.q; }); return { o, q }; };
const canBang = (pt) => { const [a, b] = tach(pt).map((v) => demVe(v)); return a.q === b.q && [...new Set([...Object.keys(a.o), ...Object.keys(b.o)])].every((e) => a.o[e] === b.o[e]); };
// bộ hệ số nguyên nhỏ nhất (không còn ước chung) cân bằng sơ đồ phản ứng; phải có đúng một bộ với các hệ số từ 1 đến 12
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const canBangSoDo = (pt) => {
  const [t, p] = tach(pt), ds = t.concat(p), sach_ = [];
  const thu = (he) => {
    if (he.length === ds.length) {
      if (he.reduce(gcd) !== 1) return;
      const a = demVe(t, he.slice(0, t.length)), b = demVe(p, he.slice(t.length));
      if (a.q === b.q && [...new Set([...Object.keys(a.o), ...Object.keys(b.o)])].every((e) => a.o[e] === b.o[e])) sach_.push(he);
      return;
    }
    for (let k = 1; k <= 12; k++) thu(he.concat(k));
  };
  thu([]); assert.equal(sach_.length, 1, "sơ đồ " + pt + " có đúng một cách cân bằng: " + JSON.stringify(sach_));
  return { he: sach_[0], pt: t.map((s, i) => (sach_[0][i] > 1 ? sach_[0][i] : "") + s.ten).join(" + ") + " → " + p.map((s, i) => (sach_[0][t.length + i] > 1 ? sach_[0][t.length + i] : "") + s.ten).join(" + ") };
};
const ptTrong = (q) => [...new Set([q.q, q.x].concat(q.o || [], (q.rubric || []).map((c) => c.c)).join(" | ").match(PT) || [])];
const ptCo = (q, ...chat) => { const p = ptTrong(q).filter((s) => !s.includes("⟶") && chat.every((c) => tach(s).flat().some((v) => v.f === c))); assert.ok(p.length >= 1, "đề hoặc lời giải có phương trình chứa " + chat.join(", ")); assert.ok(p.every((s) => s === p[0]), "các phương trình chứa " + chat.join(", ") + " giống nhau"); return p[0]; };
const heSo = (pt, f) => { const c = tach(pt).flat().filter((v) => v.f === f); assert.equal(c.length, 1, f + " có đúng một lần trong " + pt); return c[0].k; };
// nguyên tử khối đề cho: “(Cho H = 1, C = 12, O = 16.)”, “(Cho Cl = 35,5; Br = 80.)”, “(…; cho Na = 23, Br = 80.)”; phải đúng bảng nguyên tử khối
const ntDe = (q) => { const m = /[(;] ?[Cc]ho ([^)]*?)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {};
  [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const VM = 24.79;
const vmDe = (q) => { const [v] = so(q.q.replace("Thể tích mol khí", "thể tích mol khí"), "thể tích mol khí là # L/mol"); assert.equal(v, VM, "thể tích mol khí ở điều kiện chuẩn"); return v; };
/* Số oxi hoá theo quy tắc của sách (Bài 15): đơn chất 0; ion đơn nguyên tử bằng điện tích; trong hợp chất kim loại nhóm IA +1, nhóm IIA
   +2, Al +3 (Bảng 15.1), Zn +2, Ag +1, F −1; H +1 (−1 khi chỉ liên kết với kim loại, như CaH₂); O −2 (−1 trong peroxide H₂O₂); hợp chất
   hai nguyên tố không có oxygen: nguyên tố đứng sau (Cl, Br, I −1; S −2; N −3) mang số oxi hoá âm; tổng số oxi hoá bằng điện tích; FeS₂
   (Fe +2, S −1), muối sulfate của kim loại có nhiều số oxi hoá (CuSO₄, FeSO₄) ghi riêng.
   Nguyên tố có nhiều nguyên tử trong phân tử nhận số oxi hoá trung bình (C trong C₆H₈O₆, N trong NaN₃). */
const IA = ["Li", "Na", "K"], IIA = ["Be", "Mg", "Ca", "Ba"], CO_DINH = { Al: 3, Zn: 2, Ag: 1 }, KIM_LOAI = [...IA, ...IIA, "Al", "Zn", "Ag", "Fe", "Cu", "Cr", "Mn"];
const PEROXIDE = ["H₂O₂"], AM = { Cl: -1, Br: -1, I: -1, S: -2, N: -3 };
const ON_RIENG = { "Cu(NO₃)₂": { Cu: 2, N: 5, O: -2 }, "FeS₂": { Fe: 2, S: -1 }, "CuSO₄": { Cu: 2, S: 6, O: -2 }, "FeSO₄": { Fe: 2, S: 6, O: -2 } };
const soOxiHoa = (f, q = 0) => {
  if (ON_RIENG[f]) return ON_RIENG[f];
  const c = congThuc(f), els = Object.keys(c), on = {};
  if (els.length === 1) return { [els[0]]: q / c[els[0]] };
  els.forEach((e) => { if (IA.includes(e)) on[e] = 1; else if (IIA.includes(e)) on[e] = 2; else if (e in CO_DINH) on[e] = CO_DINH[e]; else if (e === "F") on[e] = -1; });
  if ("H" in c && !("H" in on)) on.H = els.every((e) => e === "H" || KIM_LOAI.includes(e)) ? -1 : 1;
  if ("O" in c && !("O" in on)) on.O = PEROXIDE.includes(f) ? -1 : -2;
  const con = () => els.filter((e) => !(e in on));
  if (con().length === 2 && !("O" in c)) { const a = con().filter((e) => e in AM && els.indexOf(e) === els.length - 1); if (a.length === 1) on[a[0]] = AM[a[0]]; }
  if (els.length === 2 && con().length === 1 && !("O" in c) && !("H" in c)) { /* nhị nguyên tố đã có một nguyên tố cố định */ }
  const u = con(); assert.ok(u.length <= 1, "không tính được số oxi hoá trong " + f);
  const s = sum(els.filter((e) => !u.includes(e)).map((e) => on[e] * c[e]));
  if (u.length) on[u[0]] = (q - s) / c[u[0]]; else assert.ok(gan(s, q), "tổng số oxi hoá trong " + f + " phải bằng điện tích");
  return on;
};
// vai trò của các chất trong phương trình: chất có nguyên tố tăng số oxi hoá là chất khử, giảm là chất oxi hoá; trả về cả độ thay đổi
const vaiTro = (pt) => {
  const [t, p] = tach(pt), r = new Map();
  t.forEach((s) => {
    const on = soOxiHoa(s.f, s.q), tang = [], giam = [];
    Object.entries(on).forEach(([e, v]) => p.filter((x) => e in congThuc(x.f)).forEach((x) => { const w = soOxiHoa(x.f, x.q)[e]; if (w > v + 1e-9) tang.push([e, v, w]); if (w < v - 1e-9) giam.push([e, v, w]); }));
    r.set(s.f, { khu: tang.length > 0, oxh: giam.length > 0, tang, giam });
  });
  return r;
};
// nhiệt tạo thành chuẩn (kJ/mol) theo Bảng 17.1 của sách (tr. 85; đọc từ ảnh trang); đơn chất dạng bền ở điều kiện chuẩn bằng 0
const BANG_17_1 = { "AgCl(s)": -127.0, "BaCl₂(s)": -806.1, "BaSO₄(s)": -1465.0, "CaCl₂(s)": -795.0, "CaCO₃(s)": -1206.9, "CaO(s)": -635.1, "CH₄(g)": -74.9,
  "C₂H₆(g)": -84.7, "C₂H₂(g)": 227.0, "CO(g)": -110.5, "CO₂(g)": -393.5, "Ca(OH)₂(s)": -986.1, "HBr(g)": -36.3, "HCl(g)": -92.3, "HI(g)": 25.9,
  "H₂O(l)": -285.8, "H₂O(g)": -241.8, "KCl(s)": -436.7, "KOH(s)": -424.8, "Fe₂O₃(s)": -825.5, "NaCl(s)": -411.1, "NaOH(s)": -425.6, "NH₃(g)": -45.9,
  "O₃(g)": 143.0, "SO₂(g)": -296.8, "SO₃(l)": -441.0 };
const DON_CHAT_BEN = ["H₂(g)", "O₂(g)", "N₂(g)", "F₂(g)", "Cl₂(g)", "C(s)", "S(s)", "Fe(s)", "Mg(s)", "Na(s)", "Ca(s)", "Al(s)", "I₂(s)"];
// số liệu ngoài Bảng 17.1 mà đề cho (giá trị chuẩn thường dùng): MgO(s), H₂S(g), NH₄Cl(s)
const NGOAI_BANG = { "MgO(s)": -601.6, "H₂S(g)": -20.6, "NH₄Cl(s)": -314.4 };
const dHf = (ten_) => (DON_CHAT_BEN.includes(ten_) ? 0 : ten_ in BANG_17_1 ? BANG_17_1[ten_] : ten_ in NGOAI_BANG ? NGOAI_BANG[ten_] : assert.fail("chưa có nhiệt tạo thành của " + ten_));
const dHr = (pt) => { const [t, p] = tach(pt); return sum(p.map((s) => s.k * dHf(s.ten))) - sum(t.map((s) => s.k * dHf(s.ten))); };
// năng lượng liên kết (kJ/mol) theo Bảng 12.2 của sách (tr. 62); số liên kết trong mỗi phân tử
const BANG_12_2 = { "F–F": 159, "Cl–Cl": 243, "Br–Br": 193, "I–I": 151, "H–F": 569, "H–Cl": 432, "H–Br": 366, "H–I": 299, "H–H": 436, "C–C": 346,
  "C=C": 612, "C≡C": 835, "C–H": 418, "C=O": 732, "O=O": 494, "N≡N": 945, "N–H": 386, "O–H": 459 };
const LIEN_KET = { "H₂": { "H–H": 1 }, "F₂": { "F–F": 1 }, HF: { "H–F": 1 }, "N₂": { "N≡N": 1 }, "NH₃": { "N–H": 3 }, "O₂": { "O=O": 1 }, "CO₂": { "C=O": 2 }, "H₂O": { "O–H": 2 }, "C₂H₄": { "C=C": 1, "C–H": 4 }, "CH₄": { "C–H": 4 }, "Cl₂": { "Cl–Cl": 1 }, HCl: { "H–Cl": 1 }, HBr: { "H–Br": 1 }, "Br₂": { "Br–Br": 1 } };
const dHrEb = (pt) => { const eb = (v) => sum(v.map((s) => { assert.ok(s.tt === "g", "tính theo năng lượng liên kết: mọi chất ở thể khí"); return s.k * sum(Object.entries(LIEN_KET[s.f]).map(([l, n]) => n * BANG_12_2[l])); }));
  const [t, p] = tach(pt); return eb(t) - eb(p); };
// nhiệt tạo thành, năng lượng liên kết đề cho phải đúng bảng
const dHfDe = (s) => [...s.matchAll(/([A-Z][A-Za-z₀-₉()]*\((?:s|l|g)\))(?: là)? ([−+]\d{1,3}(?: \d{3})*(?:,\d+)?)(?! ?kJ(?!\/))/gu)].map((m) => { assert.ok(gan(val(m[2]), dHf(m[1])), "nhiệt tạo thành của " + m[1] + " đề cho khác bảng"); return m[1]; });
const ebDe = (s) => { const r = [...s.matchAll(/([A-Z][a-z]?[–=≡][A-Z][a-z]?) (?:là )?(\d+)/gu)].map((m) => { assert.equal(val(m[2]), BANG_12_2[m[1]], "năng lượng liên kết " + m[1] + " đề cho khác Bảng 12.2"); return m[1]; });
  const ll = /của ((?:[A-Z][a-z]?[–=≡][A-Z][a-z]?(?:, )?)+) lần lượt là ((?:\d+(?:, )?)+) kJ\/mol/u.exec(s);
  if (ll) { const a = ll[1].split(", "), b = ll[2].split(", ").map(val); assert.equal(a.length, b.length); a.forEach((l, i) => { assert.equal(b[i], BANG_12_2[l], "năng lượng liên kết " + l); r.push(l); }); }
  assert.ok(r.length > 0, "đề cho năng lượng liên kết"); return r; };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn); has: đoạn chữ của đề; right(q): đáp án tính bằng code (câu đúng/sai 4 ý:
   mảng 4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const dau = (x) => (x > 0 ? "+" + vn(x) : x < 0 ? "−" + vn(-x) : "0");
const coY = (q, i, mau) => assert.ok(mau.test(q.o[i]), "ý " + "abcd"[i] + " viết khác mẫu: " + q.o[i]);
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "Lực F₁ có moment 5 N.m", right: (q) => { const [M1] = so(q.q, "Lực F₁ có moment # N.m"); assert.ok(/làm bánh xe quay theo chiều kim đồng hồ; lực F₂ có tác dụng làm bánh xe quay ngược chiều/.test(q.q), "hai lực quay ngược chiều nhau"); return "bằng " + vn(M1) + " N.m"; } },
  { id: "vl1", has: "Để mở một van nước lớn", right: (q) => {
    const [F] = so(q.q, "một lực # N"), [l] = so(q.q, "cách trục van # m"), [a] = so(q.q, "một góc #°"); coX(q, "d = " + vn(l) + " · sin " + vn(a) + "°"); return F * l * Math.sin((a * Math.PI) / 180); } },
  { id: "vl1", has: "Một xe nâng điện nâng một kiện gạch", right: (q) => {
    const [m] = so(q.q, "(khối lượng # kg)"), [h, t1] = so(q.q, "lên độ cao # m hết # s"), [t2] = so(q.q, "thêm # s"); return (m * G(q) * h) / (t1 + t2); } },
  { id: "vl1", has: "quả bóng chuyền khối lượng", right: (q) => { const [m] = so(q.q, "khối lượng # g"), [v] = so(q.q, "tốc độ # km/h"); return 0.5 * (m / 1000) * (v / 3.6) ** 2; } },
  { id: "vl1", has: "Một cần trục ở bến cảng", right: (q) => {
    const [P] = so(q.q, "công suất tiêu thụ # kW"), [H] = so(q.q, "hiệu suất #%"), [m] = so(q.q, "khối lượng # tấn"), [h] = so(q.q, "lên cao # m");
    return (m * 1000 * G(q) * h) / ((H / 100) * P * 1000); } },
  { id: "vl1", has: "Một người đi xe đạp chuyển động thẳng", right: (q) => { const [v] = so(q.q, "tốc độ # km/h"), [m] = so(q.q, "người và xe là # kg"); return (m * v) / 3.6; } },
  { id: "vl1", has: "đá bật ngược trở lại", right: (q) => {
    const [m, v1] = so(q.q, "khối lượng # kg đang bay ngang tới với tốc độ # m/s"), [v2] = so(q.q, "theo phương cũ với tốc độ # m/s"), [dt] = so(q.q, "với bóng là # s");
    const p1 = m * v1, dp = m * (v1 + v2);
    coY(q, 3, /^Xung lượng của lực do chân tác dụng lên bóng cùng hướng với vận tốc của bóng trước cú đá\.$/);
    assert.ok(gan(so(q.o[1], "có độ lớn # kg.m/s")[0], m * (v2 - v1)), "ý b là lỗi quên bóng đổi chiều");
    // xung lượng của lực cùng hướng với độ biến thiên động lượng, tức hướng bóng bật ra: ngược hướng vận tốc trước cú đá
    return [yGan(q.o[0], "có độ lớn # kg.m/s", p1), yGan(q.o[1], "có độ lớn # kg.m/s", dp), yGan(q.o[2], "có độ lớn # N", dp / dt), false]; } },
  { id: "vl1", has: "trước và sau khi va chạm. Xe A khối lượng", right: (q) => {
    const h = docVaCham(q.svg, "va chạm đàn hồi");
    const [mA, vA] = so(q.q, "Xe A khối lượng # kg chuyển động với tốc độ # m/s"), [mB] = so(q.q, "xe B khối lượng # kg đang đứng yên"), [vA2] = so(q.q, "theo chiều cũ với tốc độ # m/s");
    assert.ok(h.length === 2 && h[0].tieuDe === "Trước va chạm" && h[1].tieuDe === "Sau va chạm", "hình có hai hàng");
    assert.deepEqual(h[0].xe, { A: { d: 1, v: vn(vA) + " m/s" }, B: { d: 0, v: "đứng yên" } }, "hàng trước va chạm khớp đề");
    const vB = (mA * vA - mA * vA2) / mB;
    assert.deepEqual(h[1].xe, { A: { d: 1, v: vn(vA2) + " m/s" }, B: { d: Math.sign(vB), v: "?" } }, "hàng sau va chạm khớp đề, xe B đi theo chiều tính được");
    // số liệu hợp lí: động năng không tăng
    assert.ok(0.5 * mA * vA2 ** 2 + 0.5 * mB * vB ** 2 <= 0.5 * mA * vA ** 2 + 1e-9, "động năng sau va chạm không lớn hơn trước");
    return vn(vB) + " m/s"; } },
  { id: "vl1", has: "móc nối vào một toa xe", essay: (q) => {
    const [m1, v1] = so(q.q, "khối lượng # tấn đang chạy với tốc độ # m/s"), [m2] = so(q.q, "một toa xe khối lượng # tấn đang đứng yên");
    const v = (m1 * v1) / (m1 + m2), W1 = 0.5 * m1 * 1000 * v1 ** 2, W2 = 0.5 * (m1 + m2) * 1000 * v ** 2;
    coThang(q, "v = " + vn(v) + " m/s", "= " + vn(W1) + " J", "= " + vn(W2) + " J", vn(W1) + " − " + vn(W2) + " = " + vn(W1 - W2) + " J", "Va chạm mềm");
    const ds = dapSo(q); [vn(v) + " m/s", vn(W1) + " J", vn(W2) + " J", vn(W1 - W2) + " J", "va chạm mềm"].forEach((s) => assert.ok(ds.includes(s), "đáp số có " + s)); } },
  { id: "vl1", has: "Đĩa đá của một chiếc máy mài", right: (q) => { const [n] = so(q.q, "tốc độ # vòng/phút"); return (n * 2 * Math.PI) / 60; } },
  { id: "vl1", has: "vòng quay ngựa gỗ", right: (q) => {
    const [m] = so(q.q, "khối lượng # kg"), [r] = so(q.q, "cách trục quay # m"), [T] = so(q.q, "mỗi vòng hết # s"); return m * ((2 * Math.PI) / T) ** 2 * r; } },
  { id: "vl1", has: "bán kính 0,5 m của một vật nhỏ chuyển động tròn đều", right: (q) => {
    const h = docTron(q.svg, "quỹ đạo tròn"), [r] = so(q.q, "bán kính # m"), [T] = so(q.q, "mỗi vòng hết # s"), w = (2 * Math.PI) / T;
    assert.ok(/theo chiều của mũi tên cong/.test(q.q), "đề nói chiều chuyển động theo mũi tên cong");
    const muiY = (y) => { const m = /^Mũi tên (\(\d\)) cho biết hướng của (vận tốc|gia tốc) của vật tại M\.$/.exec(y); assert.ok(m && m[1] in h.mui, "ý về mũi tên: " + y); return h.mui[m[1]] === (m[2] === "vận tốc" ? "theo chiều chuyển động" : "về tâm"); };
    coY(q, 2, /^Tốc độ góc của vật bằng π\/2 rad\/s\.$/);
    return [muiY(q.o[0]), muiY(q.o[1]), gan(w, Math.PI / 2), Math.abs(w ** 2 * r - so(q.o[3], "khoảng # m/s²")[0]) < 0.005]; } },
  { id: "vl1", has: "độ lớn lực đàn hồi F của một lò xo", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị F–Δl"); assert.ok(g.x === "Δl (cm)" && g.y === "F (N)" && g.duong.length === 1, "trục Δl (cm), F (N), một đường");
    const net = g.duong[0].net; assert.ok(net.length === 2 && net[0][0] === 0 && net[0][1] === 0, "đồ thị là đoạn thẳng qua gốc toạ độ");
    const [dl, F] = net[1]; coX(q, "Δl = " + vn(dl) + " cm", "F = " + vn(F) + " N"); return F / (dl / 100); } },
  { id: "vl1", has: "Một thùng chứa dầu hoả", right: (q) => { const [h] = so(q.q, "lớp dầu sâu # m"), [rho] = so(q.q, "dầu hoả là # kg/m³"); return rho * G(q) * h; } },
  { id: "vl1", has: "chiều dài tự nhiên 18 cm, đầu trên", right: (q) => {
    const [l0] = so(q.q, "chiều dài tự nhiên # cm"), [m1] = so(q.q, "một vật khối lượng # g thì"), [l1] = so(q.q, "lò xo dài # cm. Lấy"), [m2] = so(q.q, "một vật khối lượng # g nữa");
    const k = ((m1 / 1000) * G(q)) / ((l1 - l0) / 100); coX(q, "k = " + vn(k) + " N/m"); return l0 + (((m1 + m2) / 1000) * G(q) * 100) / k; } },
  { id: "vl1", has: "tàu ngầm mini", right: (q) => {
    const [h] = so(q.q, "độ sâu # m dưới"), [S] = so(q.q, "diện tích # m²"), [rho] = so(q.q, "nước biển là # kg/m³"), [pa] = so(q.q, "mặt biển là # Pa"), g = G(q), pn = rho * g * h;
    const [h2] = so(q.o[3], "độ sâu # m"); coY(q, 3, /tăng lên gấp đôi\.$/); assert.equal(h2, 2 * h, "ý d: độ sâu gấp đôi");
    return [yGan(q.o[0], "đó là # Pa", pn), yGan(q.o[1], "là # Pa", pa + pn), yGan(q.o[2], "lực ép # N", pn * S), gan(pa + rho * g * h2, 2 * (pa + pn))]; } },
  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "Thanh chắn (barie)", right: (q) => {
    const [P, d1] = so(q.q, "Thanh nặng # N, trọng tâm của thanh cách O # m"), [d2] = so(q.q, "cách O # m, người ta gắn một đối trọng");
    assert.ok(/ở phía bên kia O/.test(q.q), "đối trọng ở phía bên kia trục quay"); return (P * d1) / d2; } },
  { id: "vl2", has: "chạy thẳng đều lên một con dốc", right: (q) => {
    const [m] = so(q.q, "khối lượng # tấn"), [l, h] = so(q.q, "cứ đi # m dọc theo dốc thì lên cao thêm # m"), [v] = so(q.q, "tốc độ của xe là # km/h"), [Fc] = so(q.q, "tổng cộng # N");
    return (((m * 1000 * G(q) * h) / l + Fc) * v) / 3.6 / 1000; } },
  { id: "vl2", has: "Một hòn đá khối lượng 0,4 kg được ném ngang", right: (q) => {
    const [h] = so(q.q, "từ một điểm cách mặt đất # m"), [m] = so(q.q, "khối lượng # kg"), [v] = so(q.q, "vận tốc ban đầu # m/s"), [h2] = so(q.q, "còn cách mặt đất # m");
    return 0.5 * m * v ** 2 + m * G(q) * (h - h2); } },
  { id: "vl2", has: "Một băng tải đưa than", right: (q) => {
    const [m, h] = so(q.q, "mỗi giờ nâng đều # tấn than lên cao # m"), [P] = so(q.q, "công suất tiêu thụ # W"); return ((m * 1000 * G(q) * h) / 3600 / P) * 100; } },
  { id: "vl2", has: "Một hộp gỗ nhỏ khối lượng", right: (q) => { const [m] = so(q.q, "khối lượng # kg"), [F, t] = so(q.q, "lực không đổi # N theo phương ngang trong # s"); return (F * t) / m; } },
  { id: "vl2", has: "vật A (0,5 kg) chạy", right: (q) => {
    const [mA, vA] = so(q.q, "vật A (# kg) chạy với tốc độ # m/s"), [mB, vB] = so(q.q, "vật B (# kg) chạy với tốc độ # m/s");
    assert.ok(/ngược chiều nhau trên cùng một đường thẳng/.test(q.q), "hai vật chuyển động ngược chiều");
    coY(q, 1, /^Hai vật có động lượng cùng độ lớn\.$/); coY(q, 3, /^Hai vật có động năng bằng nhau\.$/);
    return [yGan(q.o[0], "có độ lớn # kg.m/s", mA * vA), gan(mA * vA, mB * vB), yGan(q.o[2], "có độ lớn # kg.m/s", Math.abs(mA * vA - mB * vB)), gan(mA * vA ** 2, mB * vB ** 2)]; } },
  { id: "vl2", has: "trên một chiếc ván trượt", right: (q) => {
    const [M] = so(q.q, "bạn và ván là # kg"), [m] = so(q.q, "ném quả bóng # kg"), [v] = so(q.q, "tốc độ của bóng là # m/s"); return vn((m * v) / M) + " m/s, ngược hướng ném bóng"; } },
  { id: "vl2", has: "xe lăn A và B chạy ngược chiều nhau trên cùng một đường ray", right: (q) => {
    const h = docVaCham(q.svg, "va chạm mềm"); assert.ok(h.length === 1 && h[0].tieuDe === "Trước va chạm", "hình chỉ có hàng trước va chạm");
    const [mA, vA] = so(q.q, "xe A có khối lượng # kg, chạy với tốc độ # m/s"), [mB, vB] = so(q.q, "xe B có khối lượng # kg, chạy với tốc độ # m/s");
    const { A, B } = h[0].xe; assert.ok(A.v === vn(vA) + " m/s" && B.v === vn(vB) + " m/s" && A.d === -B.d && A.d !== 0, "hình khớp đề: hai xe ngược chiều, tốc độ ghi đúng");
    const v = (mA * vA - mB * vB) / (mA + mB); assert.ok(v > 0 && /theo chiều cũ của xe A/.test(q.x), "hai xe đi theo chiều của xe A"); return v; } },
  { id: "vl2", has: "bánh sau có bán kính", right: (q) => { const [r] = so(q.q, "bán kính # m"), [n] = so(q.q, "mỗi giây được # vòng"); return 2 * Math.PI * n * r; } },
  { id: "vl2", has: "Một máy li tâm", right: (q) => { const [w] = so(q.q, "tốc độ góc # rad/s"), [r] = so(q.q, "cách trục quay # cm"), [g] = so(q.q, "gia tốc rơi tự do g = # m/s²"); return (w ** 2 * (r / 100)) / g; } },
  { id: "vl2", has: "khúc cua là cung tròn bán kính", right: (q) => {
    const [m] = so(q.q, "khối lượng # tấn"), [r] = so(q.q, "bán kính # m"), [k] = so(q.q, "bằng # lần trọng lượng"), g = G(q), [v] = so(q.o[1], "tốc độ # km/h");
    coY(q, 0, /^Trọng lực tác dụng lên xe đóng vai trò lực hướng tâm\.$/); coY(q, 3, /^Nếu xe chở thêm hàng thì tốc độ lớn nhất .* sẽ nhỏ hơn\.$/);
    // v_max = √(k · g · r) không chứa khối lượng
    return [false, Math.abs(so(q.o[1], "khoảng # N")[0] - (m * 1000 * (v / 3.6) ** 2) / r) < 0.5, yGan(q.o[2], "là # m/s", Math.sqrt(k * g * r)), false]; } },
  { id: "vl2", has: "lò xo có độ cứng 50 N/m", right: (q) => { const [m] = so(q.q, "khối lượng # g"), [k] = so(q.q, "độ cứng # N/m"); return ((m / 1000) * G(q) * 100) / k; } },
  { id: "vl2", has: "bể chứa nước đứng yên; A và B", right: (q) => { const d = docBinh(q.svg, "bể nước"), [rho] = so(q.q, "nước là # kg/m³"); assert.deepEqual(Object.keys(d).sort(), ["A", "B"]); return rho * G(q) * (d.B - d.A); } },
  { id: "vl2", has: "cân sức khoẻ cơ học", right: (q) => { const [n] = so(q.q, "có # lò xo giống nhau"), [k] = so(q.q, "độ cứng # N/m"), [dl] = so(q.q, "bị nén thêm # cm"); return (n * k * (dl / 100)) / G(q); } },
  { id: "vl2", has: "Một bể bơi chứa nước đứng yên", right: (q) => {
    const [h] = so(q.q, "mực nước sâu # m"), [S] = so(q.q, "diện tích # cm²"), [rho] = so(q.q, "nước là # kg/m³"), g = G(q), p = rho * g * h, [x] = so(q.o[2], "cách đáy bể # m");
    coY(q, 3, /cùng ở độ sâu \d+ m, chịu áp suất do nước gây ra khác nhau\.$/);
    return [yGan(q.o[0], "áp suất # Pa tại đáy bể", p), yGan(q.o[1], "độ lớn # N", (p * S) / 1e4), yGan(q.o[2], "áp suất # Pa", rho * g * (h - x)), false]; } },
  { id: "vl2", has: "1 Pa bằng", right: (q) => {
    const DV = { "1 N/m²": "Pa", "1 N.m²": "khác", "1 N/m": "độ cứng", "1 kg/m³": "khối lượng riêng" }; q.o.forEach((o) => assert.ok(o in DV, "lựa chọn chưa có trong bảng: " + o)); return q.o.find((o) => DV[o] === "Pa"); } },
  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Trong ion phosphate PO₄³⁻", right: () => dau(soOxiHoa("PO₄", -3).P) },
  { id: "hh1", has: "Thả một mẩu magnesium vào dung dịch zinc sulfate", right: (q) => {
    const v = vaiTro(ptCo(q, "Mg", "ZnSO₄")), g_ = v.get("ZnSO₄").giam; assert.ok(g_.length === 1 && v.get("Mg").khu, "Zn bị khử, Mg là chất khử");
    const [e, a, b] = g_[0]; assert.equal(a, 2, "ion mang điện tích 2+"); return "Ion " + e + "²⁺ nhận " + (a - b) + " electron tạo thành " + e; } },
  { id: "hh1", has: "khí ammonia khử được copper(II) oxide", right: (q) => {
    const v = vaiTro(ptCo(q, "NH₃", "CuO")), [n] = so(q.q, "Khi có # mol NH₃"), t = v.get("NH₃").tang; assert.ok(t.length === 1 && t[0][0] === "N", "N trong NH₃ bị oxi hoá");
    return n * congThuc("NH₃").N * (t[0][2] - t[0][1]); } },
  { id: "hh1", has: "silver bromide bị phân huỷ", right: (q) => {
    ptCo(q, "AgBr", "Ag"); assert.ok(/ΔrH°298 > 0/.test(q.q), "đề cho phản ứng thu nhiệt"); return "Phản ứng thu nhiệt, cần được cung cấp năng lượng ánh sáng"; } },
  { id: "hh1", has: "Sulfur cháy trong không khí", right: (q) => {
    const pt = ptCo(q, "S", "O₂"), [dH] = so(q.q, "ΔrH°298 = # kJ"), nt = ntDe(q), [m] = so(q.q, "đốt cháy hết # g sulfur"); assert.ok(gan(dH, dHr(pt)), "ΔrH đề cho khớp Bảng 17.1");
    return (-dH * (m / KL("S", nt))) / heSo(pt, "S"); } },
  { id: "hh1", has: "ống chứa potassium hydroxide rắn", right: (q) => { const pt = ptCo(q, "KOH", "HCl"); dHfDe(q.q); return dHr(pt); } },
  { id: "hh1", has: "từ khí methane và hơi nước", right: (q) => {
    const pt = ptCo(q, "CH₄", "H₂O"); dHfDe(q.q); const dH = dHr(pt), nt = ntDe(q), [m] = so(q.q, "thu được # kg H₂"); assert.ok(dH > 0, "phản ứng thu nhiệt");
    coX(q, "+" + vnf(dH, 1) + " (kJ)"); return (dH * ((m * 1000) / KL("H₂", nt))) / heSo(pt, "H₂") / 1000; } },
  { id: "hh1", has: "ghi lại nồng độ C của X theo thời gian t", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị C–t"); assert.ok(g.x === "t (phút)" && g.y === "C (mol/L)" && g.duong.length === 1, "trục t (phút), C (mol/L), một đường");
    const net = g.duong[0].net; net.slice(1).forEach((p, i) => assert.ok(p[0] > net[i][0] && p[1] < net[i][1], "nồng độ chất đầu giảm dần")); net.slice(2).forEach((p, i) => assert.ok(net[i][1] - net[i + 1][1] > net[i + 1][1] - p[1] - 1e-9, "tốc độ giảm dần theo thời gian"));
    const [t] = so(q.q, "Trong # phút đầu"); return (tai(net, 0) - tai(net, t)) / t; } },
  { id: "hh1", has: "Hệ số nhiệt độ Van't Hoff của phản ứng bằng bao nhiêu", right: (q) => {
    const [T1, v1] = so(q.q, "Ở # °C, tốc độ của một phản ứng là # mol/(L.phút)"), [T2, v2] = so(q.q, "ở # °C, tốc độ của phản ứng đó là # mol/(L.phút)"); return (v2 / v1) ** (10 / (T2 - T1)); } },
  { id: "hh1", has: "H₂(g) + I₂(g) → 2HI(g)", right: (q) => {
    // phản ứng đơn giản: số mũ là hệ số của chất trong phương trình
    const pt = ptCo(q, "H₂", "I₂"), [a, b] = [heSo(pt, "H₂"), heSo(pt, "I₂")]; assert.ok(q.q.includes("v = k · C_H₂ · C_I₂") && a === 1 && b === 1, "biểu thức tốc độ theo hệ số");
    coY(q, 0, /^Nồng độ H₂ tăng gấp đôi, nồng độ I₂ giữ nguyên: tốc độ phản ứng cũng tăng gấp đôi\.$/);
    coY(q, 1, /^Nồng độ H₂ tăng gấp đôi, nồng độ I₂ giảm một nửa: tốc độ phản ứng tăng gấp đôi\.$/);
    coY(q, 3, /^Theo thời gian, tốc độ của phản ứng giảm dần vì nồng độ các chất đầu giảm dần\.$/);
    return [2 ** a === 2, 2 ** a * 0.5 ** b === 2, yGan(q.o[2], "tăng # lần", 2 ** (a + b)), true]; } },
  { id: "hh1", has: "một loại thuốc dạng dung dịch", right: (q) => {
    const [T0, t1] = so(q.q, "Ở # °C, một loại thuốc dạng dung dịch cần # ngày"), [g, Ta, Tb] = so(q.q, "phân huỷ bằng # trong khoảng từ # °C đến # °C"), [T] = so(q.q, "trong tủ lạnh ở # °C");
    assert.ok(Ta <= T && T <= Tb && Ta <= T0 && T0 <= Tb, "nhiệt độ nằm trong khoảng của hệ số Van't Hoff"); return t1 * g ** ((T0 - T) / 10); } },
  { id: "hh1", has: "Đốt sắt trong khí chlorine thu được FeCl₃", right: (q) => {
    assert.ok(soOxiHoa("FeCl₃").Fe > soOxiHoa("FeCl₂").Fe && ptTrong(q).some((p) => p.includes("2FeCl₃")) && ptTrong(q).some((p) => p.includes("FeCl₂ + H₂")), "lời giải có hai phương trình, Fe lên +3 với chlorine");
    return "chlorine oxi hoá sắt mạnh hơn ion H⁺ của acid"; } },
  { id: "hh1", has: "cho 8,7 g MnO₂", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "cho # g MnO₂"), p1 = ptCo(q, "MnO₂", "HCl"), p2 = ptCo(q, "Cl₂", "KI");
    const nCl2 = ((m / KL("MnO₂", nt)) * heSo(p1, "Cl₂")) / heSo(p1, "MnO₂"); return ((nCl2 * heSo(p2, "I₂")) / heSo(p2, "Cl₂")) * KL("I₂", nt); } },
  { id: "hh1", has: "Nước ót", right: (q) => {
    const nt = ntDe(q), [c] = so(q.q, "chứa # g ion bromide trong mỗi lít"), pt = ptCo(q, "Cl₂", "Br"), v = vaiTro(pt);
    const mBr = c * 1000, nCl2 = (mBr / nt.Br) / 2; coY(q, 3, /^Có thể dùng iodine thay cho chlorine/);
    return [v.get("Br").khu, yGan(q.o[1], "thu được # kg Br₂", mBr / 1000), yGan(q.o[2], "là # kg", (nCl2 * KL("Cl₂", nt)) / 1000), false]; } },
  { id: "hh1", has: "theo chiều tính acid tăng dần", right: () => ["HF", "HCl", "HBr", "HI"].join(", ") },
  { id: "hh1", has: "Để xác định nồng độ của một dung dịch hydrochloric acid", right: (q) => {
    const [V0, V1] = so(q.q, "lấy # mL dung dịch đó pha loãng bằng nước cất thành # mL"), [V2, Vb, Cb] = so(q.q, "Lấy # mL dung dịch đã pha loãng cho phản ứng vừa đủ với # mL dung dịch NaOH # M"), pt = ptCo(q, "HCl", "NaOH");
    const nHCl = ((Vb / 1000) * Cb * heSo(pt, "HCl")) / heSo(pt, "NaOH"); return (nHCl / (V2 / 1000)) * (V1 / V0); } },
  { id: "hh1", has: "thu được 2,87 g kết tủa trắng", right: (q) => {
    const [V] = so(q.q, "vào # mL dung dịch NaCl"), [m] = so(q.q, "thu được # g kết tủa"), nt = ntDe(q), n = m / KL("AgCl", nt);
    coY(q, 0, /^Kết tủa trắng thu được là silver chloride\.$/); coY(q, 2, /^Nếu thay dung dịch NaCl bằng dung dịch NaF/);
    return [true, yGan(q.o[1], "là # M", n / (V / 1000)), false, yGan(q.o[3], "là # g", n * KL("NaCl", nt))]; } },
  { id: "hh1", has: "Dung dịch hydrofluoric acid ăn mòn được thuỷ tinh", right: (q) => {
    const pt = ptCo(q, "SiO₂", "HF"), nt = ntDe(q), [mS] = so(q.q, "khắc hết # g SiO₂"), [c] = so(q.q, "dung dịch HF #%");
    return ((((mS / KL("SiO₂", nt)) * heSo(pt, "HF")) / heSo(pt, "SiO₂")) * KL("HF", nt)) / (c / 100); } },
  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "sodium thiosulfate (Na₂S₂O₃)", right: () => dau(soOxiHoa("Na₂S₂O₃").S) },
  { id: "hh2", has: "potassium nitrate bị phân huỷ", right: (q) => {
    const v = vaiTro(ptCo(q, "KNO₃", "KNO₂")).get("KNO₃"); assert.deepEqual([v.tang.map((x) => x[0]), v.giam.map((x) => x[0])], [["O"], ["N"]], "O tăng (nhường electron), N giảm (nhận electron)");
    return "O nhường electron, N nhận electron"; } },
  { id: "hh2", has: "2NO₂(g) → N₂O₄(g), ΔrH°298", right: (q) => {
    const [dH] = so(q.q, "ΔrH°298 = # kJ"), p = ptTrong(q).filter((s) => s.includes("N₂O₄(g)")); assert.equal(p.length, 2, "phản ứng thuận và phản ứng nghịch");
    const [t1, s1] = tach(p[0]), [t2, s2] = tach(p[1]); assert.ok(JSON.stringify(t1.map((x) => x.k + x.ten).sort()) === JSON.stringify(s2.map((x) => x.k + x.ten).sort()) && JSON.stringify(s1.map((x) => x.k + x.ten).sort()) === JSON.stringify(t2.map((x) => x.k + x.ten).sort()), "hai phương trình ngược nhau, cùng hệ số");
    return (dH > 0 ? "−" : "+") + vnf(Math.abs(dH), 1) + " kJ"; } },
  { id: "hh2", has: "Cl–Cl, H–Br, H–Cl, Br–Br lần lượt là", right: (q) => { ebDe(q.q); return dHrEb(ptCo(q, "Cl₂", "HBr")); } },
  { id: "hh2", has: "thu hồi chlorine từ khí hydrogen chloride", right: (q) => {
    const pt = ptCo(q, "HCl", "O₂"); dHfDe(q.q); const nt = ntDe(q), [m] = so(q.q, "thu được # kg Cl₂"), dH = dHr(pt); return (-dH * ((m * 1000) / KL("Cl₂", nt))) / heSo(pt, "Cl₂"); } },
  { id: "hh2", has: "2N₂O₅(g) → 4NO₂(g) + O₂(g)", right: (q) => { const pt = ptCo(q, "N₂O₅"), [t] = so(q.q, "sau # phút"), [c] = so(q.q, "đo được là # mol/L"); assert.ok(/Lúc đầu chưa có NO₂/.test(q.q)); return c / heSo(pt, "NO₂") / t; } },
  { id: "hh2", has: "nồng độ O₂ giảm đi 0,05 mol/L", right: (q) => { const pt = ptCo(q, "SO₂", "O₂"), [d] = so(q.q, "O₂ giảm đi # mol/L"); return "tăng " + vnf((d * heSo(pt, "SO₃")) / heSo(pt, "O₂"), 2) + " mol/L"; } },
  { id: "hh2", has: "Methanol được sản xuất", right: (q) => {
    const pt = ptCo(q, "CO", "H₂"), [t, p] = tach(pt); assert.ok(t.every((x) => x.tt === "g"), "các chất đầu đều là chất khí");
    coY(q, 0, /^Chất xúc tác rắn được dùng ở dạng hạt nhỏ, xốp; diện tích bề mặt lớn giúp phản ứng xảy ra nhanh hơn\.$/); coY(q, 1, /^Sau phản ứng, chất xúc tác rắn bị tiêu hao/);
    coY(q, 2, /^Chất xúc tác làm thay đổi biến thiên enthalpy của phản ứng/); coY(q, 3, /^Trong bình kín ở nhiệt độ không đổi, có thể dựa vào sự giảm áp suất của hỗn hợp khí để theo dõi tốc độ phản ứng\.$/);
    // ý d: số phân tử khí giảm khi phản ứng xảy ra thì áp suất trong bình kín (nhiệt độ không đổi) giảm theo
    const khi = (v) => sum(v.filter((x) => x.tt === "g").map((x) => x.k));
    return [true, false, false, khi(t) > khi(p)]; } },
  { id: "hh2", has: "theo dõi nồng độ của chất A", essay: (q) => {
    const C = [...q.q.matchAll(/lúc (\d+) phút, (\d+,\d+) mol\/L/g)].map((m) => [+m[1], val(m[2])]); assert.equal(C.length, 4, "bảng số liệu bốn thời điểm");
    const v1 = (C[0][1] - C[1][1]) / (C[1][0] - C[0][0]), v2 = (C[2][1] - C[3][1]) / (C[3][0] - C[2][0]); assert.ok(v1 > v2, "tốc độ giảm dần");
    const [T1] = so(q.q, "Ở # °C, theo dõi"), [g] = so(q.q, "Van't Hoff của phản ứng là #"), [T2] = so(q.q, "thực hiện phản ứng ở # °C"), k = g ** ((T2 - T1) / 10);
    // cùng một khoảng nồng độ (trong bảng), tốc độ ở mỗi nồng độ tăng k lần nên thời gian giảm k lần (tốc độ trung bình 5 phút đầu không tăng k lần)
    const [ca, cb] = so(q.q, "nồng độ chất A giảm từ # mol/L xuống # mol/L"), i = C.findIndex((x) => gan(x[1], ca)), j = C.findIndex((x) => gan(x[1], cb)); assert.ok(i >= 0 && j > i, "khoảng nồng độ có trong bảng");
    const tg = ((C[j][0] - C[i][0]) * 60) / k; assert.ok(!/tốc độ trung bình trong 5 phút đầu khoảng/.test(q.q), "không hỏi tốc độ trung bình nhân hệ số Van't Hoff");
    coThang(q, "= " + vn(v1) + " mol/(L.phút)", "= " + vn(v2) + " mol/(L.phút)", "tăng " + vn(k) + " lần", vn(tg) + " s");
    const ds = dapSo(q); [vn(v1), vn(v2), vn(tg) + " s"].forEach((s) => assert.ok(ds.includes(s), "đáp số có " + s)); } },
  { id: "hh2", has: "Cho 6,72 g bột sắt", right: (q) => {
    const pt = ptCo(q, "Fe", "Cl₂"), nt = ntDe(q), [mFe] = so(q.q, "Cho # g bột sắt"), [nCl] = so(q.q, "chứa # mol khí chlorine"), nFe = mFe / KL("Fe", nt);
    const a = heSo(pt, "Fe"), b = heSo(pt, "Cl₂"), c = heSo(pt, "FeCl₃"), het = Math.min(nFe / a, nCl / b); assert.ok(nCl / b < nFe / a, "chlorine hết, sắt dư"); return het * c * KL("FeCl₃", nt); } },
  { id: "hh2", has: "điện phân dung dịch sodium chloride bão hoà", right: (q) => {
    const pt = ptCo(q, "NaCl", "H₂O"), v = vaiTro(pt), nt = ntDe(q), [m] = so(q.q.concat(" " + q.o[2]), "hết # tấn NaCl"), [kg] = so(q.o[2], "khoảng # kg");
    coY(q, 1, /^Khí hydrogen và khí chlorine được tạo thành ở cùng một điện cực\.$/); coY(q, 3, /^Trong phản ứng điện phân, nước đóng vai trò chất khử\.$/);
    const nCl2 = (((m * 1e6) / KL("NaCl", nt)) * heSo(pt, "Cl₂")) / heSo(pt, "NaCl");
    return [v.get("NaCl").khu, false, Math.abs((nCl2 * KL("Cl₂", nt)) / 1000 - kg) < 0.5, v.get("H₂O").khu]; } },
  { id: "hh2", has: "Cho 10,3 g sodium bromide", right: (q) => {
    const pt = ptCo(q, "NaBr", "H₂SO₄"), nt = ntDe(q), [m] = so(q.q, "Cho # g sodium bromide"); return (((m / KL("NaBr", nt)) * heSo(pt, "SO₂")) / heSo(pt, "NaBr")) * vmDe(q); } },
  { id: "hh2", has: "Một chiếc bản lề bằng sắt bị gỉ", right: (q) => {
    const pt = ptCo(q, "Fe₂O₃", "HCl"), v = vaiTro(pt), nt = ntDe(q), [mF] = so(q.o[1], "hết # g Fe₂O₃"), [V, C] = so(q.o[2], "trong # mL dung dịch HCl # M"), [mT] = so(q.o[2], "tối đa # g Fe₂O₃"); ptCo(q, "Fe", "HCl");
    coY(q, 3, /có khí hydrogen thoát ra\.$/); const mMax = (((V / 1000) * C * heSo(pt, "Fe₂O₃")) / heSo(pt, "HCl")) * KL("Fe₂O₃", nt);
    return [[...v.values()].some((x) => x.khu || x.oxh), yGan(q.o[1], "cần # mol HCl", ((mF / KL("Fe₂O₃", nt)) * heSo(pt, "HCl")) / heSo(pt, "Fe₂O₃")), gan(mT, mMax), true]; } },
  { id: "hh2", has: "Thả 13 g zinc vào 150 mL", right: (q) => {
    const pt = ptCo(q, "Zn", "HCl"), nt = ntDe(q), [mZn] = so(q.q, "Thả # g zinc"), [V, C] = so(q.q, "vào # mL dung dịch hydrochloric acid # M"), nZn = mZn / KL("Zn", nt), nH = (V / 1000) * C;
    const het = Math.min(nZn / heSo(pt, "Zn"), nH / heSo(pt, "HCl")); assert.ok(nH / heSo(pt, "HCl") < nZn, "HCl hết, zinc dư"); return het * heSo(pt, "H₂") * vmDe(q); } },
];
/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set(), lamTron = (x, k) => Math.round(x * 10 ** k + 1e-9 * Math.sign(x)) / 10 ** k;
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
        // câu dặn làm tròn: ans là số đã làm tròn, tol bằng nửa đơn vị làm tròn; câu khác: đáp án chính xác, không tol
        const lt = /Làm tròn kết quả đến (chữ số thập phân thứ nhất|chữ số thập phân thứ hai|hàng đơn vị)\./.exec(q.q);
        if (lt) { const k = { "chữ số thập phân thứ nhất": 1, "chữ số thập phân thứ hai": 2, "hàng đơn vị": 0 }[lt[1]]; assert.ok(gan(q.ans, lamTron(want, k)) && gan(q.tol, 10 ** -k / 2), "đáp án " + q.ans + " (tol " + q.tol + "), tính được " + want); }
        else { assert.ok(gan(q.ans, want, 1e-9), "đáp án " + q.ans + ", tính được " + want); assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); }
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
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
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "tf4").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
// bộ đọc bắt được hình, phương trình, số oxi hoá cố ý viết sai
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), hinh = (has) => tim(has).svg;
  const vc1 = hinh("trước và sau khi va chạm. Xe A"), vc2 = hinh("xe lăn A và B chạy ngược chiều nhau"), tron = hinh("bán kính 0,5 m của một vật nhỏ"), hooke = hinh("độ lớn lực đàn hồi F của một lò xo"), be = hinh("bể chứa nước đứng yên; A và B"), cd = hinh("ghi lại nồng độ C của X");
  // va chạm: đọc đúng; mũi tên đổi chiều thì kết quả đổi; chữ ghi tốc độ nằm ngoài mũi tên, xe mất bánh thì báo
  const h1 = docVaCham(vc1, "thử"); assert.ok(h1[0].xe.A.v === "2 m/s" && h1[0].xe.B.d === 0 && h1[1].xe.B.v === "?" && h1[1].xe.B.d === 1);
  const h2 = docVaCham(vc2, "thử"); assert.ok(h2[0].xe.A.d === 1 && h2[0].xe.B.d === -1 && h2[0].xe.B.v === "3 m/s");
  const rVc2 = CHECKS.find((c) => c.has === "xe lăn A và B chạy ngược chiều nhau trên cùng một đường ray").right, q2 = tim("xe lăn A và B chạy ngược chiều nhau");
  assert.throws(() => rVc2(Object.assign({}, q2, { svg: vc2.replace(">3 m/s<", ">5 m/s<") })), /hình khớp đề/);
  assert.throws(() => docVaCham(vc1.replace(/<circle cx="44" cy="94" r="4" fill="ink" stroke="none"\/>/, ""), "thử"), /hai bánh/);
  // quỹ đạo tròn: mũi tên tiếp tuyến lệch, cung chỉ chiều đổi chiều
  const t = docTron(tron, "thử"); assert.ok(t.chieu === "ngược chiều kim đồng hồ" && t.mui["(1)"] === "về tâm" && t.mui["(2)"] === "theo chiều chuyển động" && t.mui["(3)"] === "ra xa tâm");
  assert.throws(() => docTron(tron.replace('x2="230" y2="77"', 'x2="236" y2="77"'), "thử"), /mỗi mũi tên có một đầu|hướng về tâm/);
  const tNguoc = tron.replace(/A 108 108 0 0 0/, "A 108 108 0 0 1"); assert.throws(() => docTron(tNguoc, "thử"), /theo chiều chuyển động/);
  // đồ thị: số trục sai; bể nước: số đo sai tỉ lệ
  assert.throws(() => docLuoi(hooke.replace(">3<", ">3,5<"), "thử"), /tỉ lệ/);
  assert.ok(gan(tai(docLuoi(hooke, "thử").duong[0].net, 5), 4) && gan(tai(docLuoi(cd, "thử").duong[0].net, 5), 0.6));
  assert.deepEqual(docBinh(be, "thử"), { A: 0.3, B: 1.1 });
  assert.throws(() => docBinh(be.replace(">1,1 m<", ">1,2 m<"), "thử"), /cùng tỉ lệ/);
  // phương trình, số oxi hoá, vai trò
  assert.ok(canBang("Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂") && !canBang("Cl₂ + Br⁻ → 2Cl⁻ + Br₂") && canBang("8NaI + 9H₂SO₄ → 8NaHSO₄ + 4I₂ + H₂S + 4H₂O") && canBang("4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂"));
  assert.equal(canBangSoDo("FeS₂ + O₂ ⟶ Fe₂O₃ + SO₂").pt, "4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂");
  assert.ok(soOxiHoa("PO₄", -3).P === 5 && soOxiHoa("CaC₂").C === -1 && soOxiHoa("FeS₂").S === -1 && soOxiHoa("NaClO").Cl === 1 && soOxiHoa("KClO₃").Cl === 5 && soOxiHoa("H₂SO₄").S === 6);
  const v = vaiTro("Cl₂ + 2NaBr → 2NaCl + Br₂"); assert.ok(v.get("Cl₂").oxh && v.get("NaBr").khu && !v.get("NaBr").oxh);
  assert.ok(gan(dHr("CH₄(g) + H₂O(g) → CO(g) + 3H₂(g)"), 206.2) && gan(dHrEb("CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)"), -640));
  assert.deepEqual(ntDe({ q: "Thể tích là bao nhiêu? (Thể tích mol khí là 24,79 L/mol; cho Na = 23, Br = 80.)" }), { Na: 23, Br: 80 });
  assert.deepEqual(ntDe({ q: "(Cho Na = 23, Cl = 35,5, Ag = 108.)" }), { Na: 23, Cl: 35.5, Ag: 108 });
  assert.throws(() => ntDe({ q: "(Cho Br = 79.)" }), /nguyên tử khối của Br/);
  assert.ok(val("1 203,2") === 1203.2 && gan(val("1,2 · 10⁻⁴"), 1.2e-4) && val("+227,0") === 227 && val("−2 599,6") === -2599.6);
}
/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (H₂SO₄, A₁), không viết H2SO4
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|nhôm oxit|sắt oxit|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|sunfat|sunfua|nitrat|amoniac|crom|mangan|ozon|oxy|ắc quy|mômen|mô men|momen)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s), at + ": đơn vị viết khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// mọi phương trình hoá học trong câu Hoá học cân bằng; sơ đồ phản ứng (“⟶”) chỉ ở đề bài và lời giải có phương trình đã cân bằng của nó;
// mũi tên chỉ dùng trong phương trình
let soPT = 0;
HH.kho.forEach((q) => chu(q).forEach((s) => {
  (s.match(PT) || []).forEach((pt) => {
    if (pt.includes("⟶")) { assert.ok(s === q.q, ten.get(q) + ": sơ đồ phản ứng chỉ ở đề bài"); assert.ok(q.x.includes(canBangSoDo(pt).pt), ten.get(q) + ": lời giải có phương trình đã cân bằng của sơ đồ " + pt); }
    else { assert.ok(canBang(pt), ten.get(q) + ": phương trình chưa cân bằng: " + pt); soPT++; }
  });
  assert.ok(!/→|⟶|⇌/.test(s.replace(PT, "")), ten.get(q) + ": mũi tên ngoài phương trình: " + s);
}));
assert.ok(soPT > 0, "có phương trình hoá học");
// số oxi hoá thay đổi viết trong chữ (“Cl trong KClO₃ giảm từ +5 xuống 0 (nhận 5e)”, “Zn nhường 2e (từ 0 lên +2)”, “tăng từ −3 (trong NH₃)
// lên 0 (trong N₂)”): “lên” thì tăng, “xuống” thì giảm; số electron nhường (khi tăng), nhận (khi giảm) bằng độ thay đổi; nguyên tố ghi trước
// thì số oxi hoá ghi kèm chất (“trong KClO₃”) bằng số oxi hoá tính được của nguyên tố đó trong chất ấy, không ghi chất thì là số oxi hoá của
// nguyên tố đó trong một chất có ở phương trình, sơ đồ của câu
const TEN_NT = { carbon: "C", nitrogen: "N", oxygen: "O", sodium: "Na", chlorine: "Cl", iodine: "I", bromine: "Br", sulfur: "S", aluminium: "Al", magnesium: "Mg", hydrogen: "H" };
const ON_ = "[−+]?\\d+";
const CHUYEN = new RegExp(`(?:(?<![\\p{L}])([A-Z][a-z]?|${Object.keys(TEN_NT).join("|")})(?: trong ([A-Z][A-Za-z₀-₉()]*))? (?:(?:tăng|giảm)(?: số oxi hoá)? )?|(nhận|nhường) (\\d+)e \\()?từ (${ON_})(?: \\(trong ([^)]+)\\))? (lên|xuống) (${ON_})(?: \\(trong ([^)]+)\\))?(?: \\((nhận|nhường) (\\d+)e\\)|, tức (nhận|nhường) (\\d+) electron)?`, "gu");
const kiemChuyen = (q) => {
  let dem = 0;
  const cac = ptTrong(q).flatMap((p) => tach(p).flat()), onCua = (el) => new Set(cac.filter((x) => el in congThuc(x.f)).map((x) => soOxiHoa(x.f, x.q)[el]));
  chu(q).forEach((s) => [...s.matchAll(CHUYEN)].forEach((m) => {
    const at = (ten.get(q) || "thử") + ": “" + m[0] + "”", el = m[1] ? TEN_NT[m[1]] || m[1] : null, a = val(m[5]), b = val(m[8]);
    assert.ok(m[7] === "lên" ? b > a : b < a, at + ": “lên” thì tăng, “xuống” thì giảm");
    [[m[3], m[4]], [m[10], m[11]], [m[12], m[13]]].filter((e) => e[0]).forEach(([v, k]) => { assert.equal(v, b > a ? "nhường" : "nhận", at + ": tăng thì nhường, giảm thì nhận"); assert.equal(+k, Math.abs(b - a), at + ": số electron"); });
    if (el) [[a, m[6] || m[2]], [b, m[9]]].forEach(([v, f]) => (f ? assert.ok(gan(soOxiHoa(f)[el], v), at + ": số oxi hoá của " + el + " trong " + f) : assert.ok([...onCua(el)].some((w) => gan(w, v)), at + ": " + el + " có số oxi hoá " + v + " trong một chất của câu")));
    dem++;
  }));
  return dem;
};
const soChuyen = sum(HH.kho.map(kiemChuyen));
assert.ok(soChuyen >= 10, "có các câu ghi số oxi hoá thay đổi");
// bộ đọc bắt được chiều, số electron, số oxi hoá cố ý viết sai
{
  const gia = (x) => ({ q: "Cho sơ đồ phản ứng: KClO₃ + HCl ⟶ KCl + Cl₂ + H₂O.", x, o: [] });
  const thu = (x) => [...x.matchAll(CHUYEN)].map((m) => [m[1], m[5], m[7], m[8], m[10] || m[3], m[11] || m[4]].join("|"));
  assert.deepEqual(thu("Cl trong KClO₃ giảm từ +5 xuống 0 (nhận 5e); Zn nhường 2e (từ 0 lên +2)."), ["Cl|+5|xuống|0|nhận|5", "|0|lên|+2|nhường|2"]);
  assert.equal(kiemChuyen(gia("Cl trong KClO₃ giảm từ +5 xuống 0 (nhận 5e); Cl trong HCl tăng từ −1 lên 0 (nhường 1e).")), 2);
  assert.throws(() => kiemChuyen(gia("Cl trong KClO₃ giảm từ +5 lên 0.")), /“lên” thì tăng/);
  assert.throws(() => kiemChuyen(gia("Cl trong KClO₃ giảm từ +5 xuống 0 (nhận 6e).")), /số electron/);
  assert.throws(() => kiemChuyen(gia("Cl trong KClO₃ giảm từ +7 xuống 0 (nhận 7e).")), /số oxi hoá của Cl trong KClO₃/);
  assert.throws(() => kiemChuyen(gia("chlorine giảm từ +3 xuống 0.")), /có số oxi hoá/);
}
// Vật lí không có phương trình hoá học
VL.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/→|⟶|⇌/.test(s), ten.get(q) + ": mũi tên trong câu Vật lí: " + s)));
// câu hỏi số oxi hoá của một chất: chất đó không có ở câu khác (đáp án dạng “+5” không dò lộ được bằng chuỗi)
[["Trong ion phosphate PO₄³⁻", "PO₄"], ["sodium thiosulfate (Na₂S₂O₃)", "Na₂S₂O₃"]].forEach(([has, f]) => {
  const q = HH.kho.find((x) => x.q.includes(has));
  // tên gọi có số La Mã cho biết luôn số oxi hoá
  assert.ok(!/\((?:I|II|III|IV|V|VI|VII)\)/.test(q.q), ten.get(q) + ": tên gọi kèm số La Mã lộ số oxi hoá"); HH.kho.concat(HH.cu).filter((x) => x !== q).forEach((x) => assert.ok(!chu(x).some((s) => s.includes(f)), ten.get(x) + " nhắc " + f + " của câu " + ten.get(q))); });
/* ---------- lời dặn, mức độ, ma trận ---------- */
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n = Math.max(0, w.length - k + 1), H = new Float64Array(n);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H;
  };
  const co = (H, h) => { let l = 0, r = H.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H[m] === h) return true; if (H[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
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
  // chủ đề mới (chưa có ở kho nào) đủ 10 câu chấm tự động ngay trong kho này
  m.BAI.filter((b) => !b[3]).forEach(([t]) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề mới dưới 10 câu chấm tự động trong kho: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở (chỉ cuối kì), không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.includes("Một số câu cần máy tính cầm tay.") && note.endsWith(qs.some((q) => q.type === "essay") ? " Câu tự luận: tự chấm theo thang." : "Một số câu cần máy tính cầm tay."), id + ": lời dặn kết thúc như kho Toán 10");
  });
  // chủ đề đúng tên bài, tên chương trong mục lục (README của cuốn ở OnUp-Book); Hoá học: đề mục, tên bài có trong các trang của bài
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-(\d+) \| Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[3], { ten: x[4].trim(), anh: +x[2] }]));
    const bai = [...new Set(m.BAI.flatMap((b) => b[1]))];
    if (m.ma === "vatli") {
      const ch = Object.fromEntries([...md.matchAll(/\*\*Chương ([IVX]+)\. ([^*]+)\*\*/g)].map((x) => [x[1], x[2].trim()]));
      m.BAI.forEach(([t, b, c]) => (c ? assert.equal(t.toLowerCase(), (ch[c] || "").toLowerCase(), m.ma + ": chủ đề là tên Chương " + c + " theo mục lục")
        : assert.equal(t, b.map((k) => ml[k].ten).join(". "), m.ma + ": chủ đề là tên các Bài " + b.join(", ") + " theo mục lục")));
    }
    else {
      const chuSach = fs.readFileSync(path.join(BOOK, "lop-10", m.sach, "chu.txt"), "utf8").split(/(?==== page-)/);
      m.BAI.forEach(([t, [b], ocr]) => { const trang = chuSach.filter((p) => { const k = +(/^=== page-(\d+)/.exec(p) || [])[1]; return k >= ml[b].anh && k < ml[b + 1].anh; }).map(boDau).join(" ");
        assert.ok(trang.includes(ocr), m.ma + ": đề mục “" + t + "” có trong các trang của Bài " + b); });
      assert.ok(m.BAI.some(([t, [b]]) => t === ml[b].ten), m.ma + ": có chủ đề trùng tên bài");
    }
    // các bài nằm giữa phạm vi mà không có chủ đề riêng là bài thực hành, ôn tập
    const lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b].ten), m.ma + ": Bài " + b + " (" + ml[b].ten + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời bằng số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận ở mỗi ô đó
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/^Trình bày lời giải\./.test(q.q), "câu tự luận mở đầu bằng lời dặn"));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|phản ứng|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   9-khtn.js, 8-khtn.js (công, công suất, năng lượng, áp suất, khối lượng riêng, tốc độ phản ứng), 12-vatli.js, 12-hoahoc.js (cả câu
   “Lớp 10 · …” của đề thi thử) và hai đề cố định của kho giữa kì II cùng môn và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến hàng đơn vị", "thể tích mol khí",
    "điều kiện chuẩn", "trình bày lời giải", "nhiệt tạo thành chuẩn", "năng lượng liên kết", "biến thiên enthalpy", "mốc thế năng", "bao nhiêu", "sau đây",
    "bỏ qua sức cản của không khí", "làm tròn kết quả đến chữ số thập phân thứ hai", "khối lượng riêng của nước", "tốc độ trung bình", "hệ số nhiệt độ van't hoff",
    "chuyển động tròn đều", "lực hướng tâm", "động lượng", "áp suất khí quyển", "phản ứng xảy ra hoàn toàn"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["9-khtn.js", "8-khtn.js", "12-vatli.js", "12-hoahoc.js"];
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:vatli|hoahoc)10-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên N10-ck2-vatli-hoahoc): xem ghi chú ở từng dòng.
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “60 kW”; từ hai chữ số, hoặc số thập phân)
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không
   được có. Đáp án là một phương trình: câu kia không có phương trình đó. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3
   từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:°C|°|kJ\\/mol|km\\/h|kg\\.m\\/s|m\\/s²|m\\/s|rad\\/s|kW\\.h|N\\.m|N\\/m|kW|MW|MJ|kJ|mol\\/L|mol|mg|kg|km|cm²|cm|m²|m³|mL|tấn|ngày|Pa|L|N|J|W|g|m|s|%|M)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["vectơ vận tốc", "quay quanh trục", "vuông góc với", "góc với hướng", "với hướng dịch", "hướng dịch chuyển", "từ vị trí", "động năng của", "thế năng trọng",
  "năng trọng trường", "của lực kéo", "năng lượng có", "lượng có ích", "phần năng lượng", "năng lượng chuyển", "chuyển thành nhiệt", "chuyển hoá thành",
  "phản ứng toả", "ứng toả nhiệt", "phản ứng thu", "ứng thu nhiệt", "ra môi trường", "trong phản ứng", "phản ứng đều", "ở áp suất", "chất oxi hoá",
  "là chất oxi", "là chất khử", "số oxi hoá", "oxi hoá của", "có số oxi", "chất đầu và", "các chất đầu", "của phản ứng", "nhiệt tạo thành", "tạo thành chuẩn",
  "liên kết đều", "trong chất đầu", "các liên kết", "liên kết trong", "liên kết mới", "giải phóng năng", "phóng năng lượng", "đều ở thể", "ở thể khí", "thể khí",
  "chất trong phản", "mọi chất trong", "của trọng lực", "hệ phản ứng",
  // thêm ở Phiên N10-ck2-vatli-hoahoc: cách nói chung của các bài động lượng, chuyển động tròn, lò xo, tốc độ phản ứng
  "của một vật", "năng của một", "của một điểm", "một điểm ở", "của lò xo", "lực hướng tâm", "lực căng dây", "với vận tốc", "vận tốc của", "tốc của vật",
  "cùng hướng với", "tốc độ phản", "độ phản ứng", "phản ứng với", "có nồng độ"]);
const laPT = (s) => { const m = String(s).match(PT); return m && m.length === 1 && m[0] === String(s).trim(); };
const ptChuan = (pt) => tach(pt).map((v) => v.map((x) => x.k + x.ten).sort().join(" + ")).join(" → ");
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [], PTd = null;
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") {
      const x = soDV.exec(q.o[0]);
      if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }];
      else if (laPT(q.o[0])) PTd = ptChuan(q.o[0]);
      else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; }
    }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (PTd && chu(p).some((s) => (s.match(PT) || []).some((x) => !x.includes("⟶") && ptChuan(x) === PTd))) lo.push(at + q.o[0]);
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[3] && b[0] === q.topic));
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N10-ck2-vatli-hoahoc): vl1#3 (lực sinh công âm khi hợp với hướng dịch chuyển góc tù) chỉ chung cụm “hợp với hướng” với
// đề bài câu kéo thuyền của kho giữa kì II (dây hợp với hướng chuyển động góc 30°), câu đó không nói gì về dấu của công; vl1#8 (động lượng
// là vectơ cùng hướng với vận tốc) chung cụm “hướng với vận” với ý d của vl1#11 (xung lượng của lực cùng hướng với vận tốc trước cú đá?),
// ý đó nói về xung lượng, không nói hướng của động lượng; vl2#8 (va chạm đàn hồi bảo toàn cả động lượng và động năng) chung cụm “và động
// năng” với lời giải vl1#5 (tốc độ và động năng giữ nguyên khi ôm cua), không nói gì về va chạm; vl2#12 (0,25 m/s) trùng số 0,25 m là chiều
// dài tay quay ở đề bài vl1#2, hai đại lượng khác nhau.
const DA_XEM = ["vlgk2#13 → vl1#3: hợp với hướng", "vl1#11 → vl1#8: hướng với vận", "vl1#5 → vl2#8: và động năng", "vl1#2 → vl2#12: 0 25 m"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 3 600 Pa”, “là 80 N/m”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Hệ vật nào sau đây có thể coi là hệ kín"), khacH = tim("Trong ion phosphate PO₄³⁻");
  assert.deepEqual(thuLo([tim("Một thùng chứa dầu hoả"), gia(khac, "Ví dụ p = 3 600 Pa.")]), ["3 600 Pa"]);
  assert.deepEqual(thuLo([tim("Một thùng chứa dầu hoả"), gia(khac, "Ví dụ p = 3 600 J.")]), []);
  assert.deepEqual(thuLo([tim("độ lớn lực đàn hồi F của một lò xo"), gia(khac, "Độ cứng là 80 N/m.")]), ["80 N/m"]);
  assert.deepEqual(thuLo([tim("Cho 6,72 g bột sắt"), gia(khacH, "Khối lượng muối là 16,25 g.")]), ["16,25 g"]);
  assert.ok(thuLo([tim("nguyên tố chlorine tồn tại nhiều nhất"), gia(khacH, "Muối ăn là sodium chloride (NaCl).")]).length > 0);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TU_CHUNG = [...VL.BAI, ...HH.BAI].map((b) => b[0]).concat(["cơ năng và định luật bảo toàn cơ năng", "biến thiên enthalpy trong các phản ứng hoá học", "mỗi ý sau đúng hay sai",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến hàng đơn vị", "chọn mốc thế năng tại mặt đất", "mốc thế năng ở mặt đất", "trình bày lời giải",
  "theo phương pháp thăng bằng electron", "lập phương trình hoá học của phản ứng", "ở điều kiện chuẩn", "nhiệt tạo thành chuẩn", "biến thiên enthalpy chuẩn của phản ứng",
  "biến thiên enthalpy của phản ứng", "thể tích mol khí là 24,79 l/mol", "nhận xét nào sau đây đúng", "vẽ đúng tỉ lệ", "mức enthalpy của các chất đầu được lấy làm 0",
  "năng lượng liên kết", "phản ứng oxi hoá khử", "bỏ qua sức cản của không khí", "làm tròn kết quả đến chữ số thập phân thứ hai",
  "khối lượng riêng của nước là 1 000 kg/m³", "lấy g = 10 m/s²", "thể tích mol khí là 24,79 l/mol", "hệ số nhiệt độ van't hoff", "tốc độ trung bình của phản ứng",
  "trong giới hạn đàn hồi", "phương trình cơ bản của chất lưu đứng yên", "định luật bảo toàn động lượng", "chuyển động tròn đều", "áp suất khí quyển"])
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
MON.forEach((m) => console.log(`${m.ten} 10 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng, " + soChuyen + " chỗ ghi số oxi hoá thay đổi đã đọc lại).");
console.log("MATH OK");
