// Kiểm tra ngân hàng Vật lí 10 và Hoá học 10 giữa kì II của Phiên N10-gk2-vatli-hoahoc (data/banks/10-vatli.js, data/banks/10-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc12-gk2.js. Số đề,
// số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề,
// đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 21, 23–27): moment lực M = F · d, quy tắc moment (đòn gánh, đòn bẩy có trọng lượng thanh), điều kiện cân bằng tổng quát
// (tấm ván trên hai giá đỡ), moment ngẫu lực; công A = F · s · cos α, công của lực ma sát, công trên đồ thị lực – quãng đường; công suất
// P = A/t, P = F · v; động năng, thế năng (cả thế năng âm), bảo toàn cơ năng, quãng đường hãm phanh từ động năng; hiệu suất. Hình đọc
// lại bằng code: thanh có trục quay với lực, giá của lực, chân đường vuông góc (cánh tay đòn); đòn bẩy (thanh, trục quay, dây treo, vật
// nặng ghi trọng lượng, lực F, đường kích thước ghi độ dài đúng tỉ lệ); đồ thị trên lưới (lực theo quãng đường; thế năng, động năng theo
// độ cao).
// Hoá học (Bài 15, 17): số oxi hoá tính theo quy tắc của sách (Bảng 15.1, tổng số oxi hoá bằng điện tích), chất oxi hoá, chất khử,
// quá trình nhường, nhận electron đọc từ phương trình; cân bằng phương trình bằng cách tìm bộ hệ số nguyên nhỏ nhất (sơ đồ phản ứng viết
// bằng mũi tên “⟶”); mọi phương trình (“→”) cân bằng cả nguyên tố và điện tích; tính theo phương trình (nguyên tử khối đề cho, đúng
// bảng; thể tích mol khí 24,79 L/mol); biến thiên enthalpy tính theo nhiệt tạo thành chuẩn (Bảng 17.1 của sách, số liệu ngoài bảng ở
// NGOAI_BANG) và theo năng lượng liên kết (Bảng 12.2 của sách); số liệu đề cho phải đúng bảng; sơ đồ biến thiên enthalpy đọc lại bằng
// code (mức chất đầu, sản phẩm theo vạch chia trên trục, đúng tỉ lệ, khớp biến thiên enthalpy tính từ bảng).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; tên chất, dấu thanh như sách
// “hoá”, “toả”), lời dặn (phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”), môn,
// lịch thi và phạm vi của gk2-l10, mức độ và ma trận 10 – 8 – 7 (chủ đề Vật lí là tên các bài nối bằng “. ” theo mục lục trong README
// của cuốn; chủ đề Hoá học theo đề mục của Bài 15, 17), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi
// kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng
// không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều
// lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu
// của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu
// của 9-khtn.js, 8-khtn.js, 12-vatli.js, 12-hoahoc.js (cặp hai âm tiết chung). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR
// của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1
// in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc10-gk2.js → in MATH OK.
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
   BAI: chủ đề và các bài của chủ đề (Vật lí: tên các bài nối bằng “. ”, đối chiếu mục lục; Hoá học: đề mục của bài, OCR là chữ đã bỏ dấu
   của đề mục tìm trong các trang của bài đó); KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng; NHAC: các ý lời dặn
   phải có (phạm vi, trường học khác phạm vi). */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-10", ki: "vl", PHAM_VI: "Vật lí: Bài 21, 23–27.",
    BAI: [["Moment lực. Cân bằng của vật rắn", [21]], ["Năng lượng. Công cơ học. Công suất", [23, 24]],
      ["Động năng, thế năng. Cơ năng và định luật bảo toàn cơ năng", [25, 26]], ["Hiệu suất", [27]]],
    KHONG: { 22: /^Thực hành/ },
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Vật lí 10, Bài 21, 23–27)", "Chương V (động lượng, Bài 28–29)", "học kì II bắt đầu từ Bài 17"] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-10", ki: "hh", PHAM_VI: "Hoá học: Bài 15, 17.",
    BAI: [["Số oxi hoá", [15], "so oxi hoa"], ["Phản ứng oxi hoá – khử", [15], "phan ung oxi hoa khu"],
      ["Phản ứng toả nhiệt, phản ứng thu nhiệt", [17], "phan ung toa nhiet phan ung thu nhiet"],
      ["Tính biến thiên enthalpy của phản ứng", [17], "bien thien enthalpy cua phan ung theo nhiet tao thanh"]],
    KHONG: { 16: /^Ôn tập/, 18: /^Ôn tập/ },
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Hoá học 10, Bài 15, 17)", "Chương 6 (tốc độ phản ứng, Bài 19)"] }
];
const ten = new Map(), monCua = new Map();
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
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [VL, HH] = MON;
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

/* Thanh có trục quay và lực (cánh tay đòn): trục quay là vòng tròn nền surface viền ink bán kính từ 6; thanh là đoạn ink nét 6 từ tâm
   trục quay; lực là đoạn acc nét 3 từ đầu thanh, có mũi tên tam giác acc; giá của lực là đường muted nét đứt “6 4” đi qua đầu thanh, cùng
   phương với lực; đoạn từ trục quay tới giá là đường muted nét đứt “3 3”, đầu kia có chấm ink (chân đường vuông góc) và dấu góc vuông
   (polyline muted). Tên điểm: chữ đậm cạnh trục quay, đầu thanh, chân đường vuông góc, đầu mũi tên. */
const docCanhTayDon = (svg, at) => {
  const C = tags(svg, "circle"), L = tags(svg, "line"), T = texts(svg);
  const truc = C.filter((c) => +c.r >= 6 && c.fill === "surface" && c.stroke === "ink"); assert.equal(truc.length, 1, at + ": một trục quay");
  const O = [+truc[0].cx, +truc[0].cy];
  const thanh = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "6"); assert.equal(thanh.length, 1, at + ": một thanh");
  const [t1, t2] = ends(thanh[0]); assert.ok(same(t1, O) || same(t2, O), at + ": thanh bắt đầu ở trục quay"); const A = same(t1, O) ? t2 : t1;
  const luc = L.filter((l) => l.stroke === "acc"); assert.equal(luc.length, 1, at + ": một lực");
  const [l1, l2] = ends(luc[0]); assert.ok(same(l1, A) || same(l2, A), at + ": lực đặt ở đầu thanh");
  const mui = tags(svg, "polygon").filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points))); assert.equal(mui.length, 1, at + ": lực có một mũi tên");
  const K = mui[0].dau, dirF = [K[0] - A[0], K[1] - A[1]];
  assert.ok(denDuong(mui[0].goc, A, K) < 0.06 && dist(A, mui[0].goc) < dist(A, K), at + ": mũi tên nằm trên lực, ở đầu xa điểm đặt");
  const gia = L.filter((l) => l.stroke === "muted" && l["stroke-dasharray"] === "6 4"); assert.equal(gia.length, 1, at + ": một giá của lực");
  const [g1, g2] = ends(gia[0]); assert.ok(denDuong(A, g1, g2) < 0.06 && denDuong(K, g1, g2) < 0.06, at + ": giá của lực đi qua điểm đặt và cùng phương với lực");
  const ov = L.filter((l) => l.stroke === "muted" && l["stroke-dasharray"] === "3 3"); assert.equal(ov.length, 1, at + ": một đoạn từ trục quay tới giá");
  const [v1, v2] = ends(ov[0]); assert.ok(same(v1, O) || same(v2, O), at + ": đoạn đó bắt đầu ở trục quay"); const H = same(v1, O) ? v2 : v1;
  assert.ok(denDuong(H, g1, g2) < 0.06, at + ": chân đoạn đó nằm trên giá của lực");
  const cham = C.filter((c) => c.fill === "ink" && +c.r <= 4); assert.ok(cham.length === 1 && same([+cham[0].cx, +cham[0].cy], H), at + ": chấm ở chân đường vuông góc");
  const vg = [g2[0] - g1[0], g2[1] - g1[1]], oh = [H[0] - O[0], H[1] - O[1]];
  assert.ok(Math.abs(vg[0] * oh[0] + vg[1] * oh[1]) / (dist(g1, g2) * dist(O, H)) < 1e-3, at + ": đoạn từ trục quay vuông góc với giá của lực");
  const goc = tags(svg, "polyline").filter((p) => p.stroke === "muted").map((p) => pts(p.points)); assert.ok(goc.length === 1 && goc[0].length === 3 && goc[0].every((p) => dist(p, H) < 16), at + ": dấu góc vuông ở chân đường vuông góc");
  const diem = { O, A, H, K }, tenDiem = {};
  Object.entries(diem).forEach(([k, p]) => { const t = tenGan(T, p); assert.equal(t.length, 1, at + ": một tên cho điểm " + k); tenDiem[t[0]] = p; });
  assert.deepEqual(Object.keys(tenDiem).sort(), ["A", "H", "K", "O"], at + ": tên bốn điểm khác nhau");
  assert.ok(T.some((t) => t.t === "F" && t.b && denDoan([t.at[0] + 5, t.at[1] - 5], A, K) < 22), at + ": chữ F cạnh mũi tên lực");
  chuHinh(svg, at);
  return { diem: tenDiem, O, A, H, K, gia: [g1, g2], canhTay: denDuong(O, g1, g2), dirF };
};
/* Đòn bẩy: thanh là hình chữ nhật nền surface viền ink cao dưới 14, đầu trái là A, đầu phải là B; trục quay là tam giác (fill line) có
   đỉnh chạm đáy thanh; vật nặng là dây ink thẳng đứng từ đáy thanh tới hình chữ nhật (fill line), số trọng lượng “60 N” ngay dưới vật;
   lực F là đoạn acc thẳng đứng từ đáy thanh có mũi tên acc, chữ F đậm cạnh; đường kích thước muted nằm ngang phía trên thanh, có vạch
   đứng ở hai đầu, số đo “40 cm” ở giữa, mọi đường kích thước cùng tỉ lệ (px/cm). Trả về vị trí (cm, tính từ A) của trục quay, các vật
   và lực, độ dài thanh. */
const docDonBay = (svg, at) => {
  const RC = tags(svg, "rect"), L = tags(svg, "line"), P = tags(svg, "polygon"), T = texts(svg);
  const thanh = RC.filter((r) => r.fill === "surface" && r.stroke === "ink" && +r.height < 14); assert.equal(thanh.length, 1, at + ": một thanh");
  const xA = +thanh[0].x, xB = xA + +thanh[0].width, day = +thanh[0].y + +thanh[0].height;
  const tg = P.filter((p) => p.fill === "line").map((p) => pts(p.points)); assert.equal(tg.length, 1, at + ": một trục quay");
  const dinh = tg[0].reduce((a, p) => (p[1] < a[1] ? p : a)); assert.ok(gan(dinh[1], day, 1e-9) && dinh[0] > xA && dinh[0] < xB, at + ": đỉnh tam giác chạm đáy thanh");
  const vat = RC.filter((r) => r.fill === "line" && r.stroke === "ink").map((r) => {
    const x = +r.x + +r.width / 2, d = L.filter((l) => l.stroke === "ink" && l.x1 === l.x2 && Math.abs(+l.x1 - x) < 0.06 && gan(Math.min(+l.y1, +l.y2), day) && gan(Math.max(+l.y1, +l.y2), +r.y));
    assert.equal(d.length, 1, at + ": vật treo bằng một dây từ đáy thanh");
    const t = T.filter((u) => /^\d+ N$/.test(u.t) && Math.abs(u.at[0] - x) < 0.06 && u.at[1] > +r.y + +r.height && u.at[1] < +r.y + +r.height + 24);
    assert.equal(t.length, 1, at + ": trọng lượng ghi ngay dưới vật"); return { x, P: val(t[0].t.replace(" N", "")) };
  });
  const luc = L.filter((l) => l.stroke === "acc").map((l) => {
    assert.ok(l.x1 === l.x2 && gan(Math.min(+l.y1, +l.y2), day), at + ": lực F thẳng đứng, đặt ở đáy thanh"); const x = +l.x1;
    const m = P.filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points))).filter((u) => Math.abs(u.dau[0] - x) < 0.06);
    assert.ok(m.length === 1 && m[0].v[1] > 0 && m[0].dau[1] > Math.max(+l.y1, +l.y2), at + ": lực F hướng thẳng đứng xuống");
    assert.ok(T.some((t) => t.t === "F" && t.b && Math.abs(t.at[0] - x) < 14), at + ": chữ F cạnh lực"); return { x };
  });
  // đường kích thước: đoạn muted nằm ngang, vạch đứng ở hai đầu, số đo ở giữa, phía trên thanh
  const kt = L.filter((l) => l.stroke === "muted" && l.y1 === l.y2 && +l.y1 < +thanh[0].y).map((l) => {
    const a = Math.min(+l.x1, +l.x2), b = Math.max(+l.x1, +l.x2), y = +l.y1;
    [a, b].forEach((x) => assert.ok(L.some((v) => v.stroke === "muted" && v.x1 === v.x2 && Math.abs(+v.x1 - x) < 0.06 && +v.y1 < y && +v.y2 > y), at + ": vạch ở đầu đường kích thước"));
    const t = T.filter((u) => /^\d+(?:,\d+)? cm$/.test(u.t) && Math.abs(u.at[0] - (a + b) / 2) < 0.06 && u.at[1] < y); assert.equal(t.length, 1, at + ": số đo ở giữa đường kích thước");
    return { a, b, cm: val(t[0].t.replace(" cm", "")) };
  });
  assert.ok(kt.length >= 2, at + ": có đường kích thước");
  const k = (kt[0].b - kt[0].a) / kt[0].cm; kt.forEach((d) => assert.ok(gan((d.b - d.a) / d.cm, k, 1e-6), at + ": các đường kích thước cùng tỉ lệ"));
  // đầu các đường kích thước là A, B, trục quay; phủ kín thanh
  const moc = [...new Set(kt.flatMap((d) => [d.a, d.b]))].sort((a, b) => a - b);
  assert.ok(gan(moc[0], xA) && gan(moc[moc.length - 1], xB) && moc.some((x) => gan(x, dinh[0])), at + ": đường kích thước đi từ A tới B qua trục quay");
  assert.ok(vat.concat(luc).every((v) => moc.some((x) => gan(x, v.x))), at + ": điểm treo vật, điểm đặt lực nằm ở mốc của đường kích thước");
  assert.ok(tenGan(T, [xA, +thanh[0].y]).includes("A") && tenGan(T, [xB, +thanh[0].y], 30).includes("B") && T.some((t) => t.t === "O" && t.b && Math.abs(t.at[0] - dinh[0]) < 14), at + ": tên A, B, O");
  chuHinh(svg, at);
  const cm = (x) => (x - xA) / k;
  return { O: cm(dinh[0]), dai: cm(xB), vat: vat.map((v) => ({ x: cm(v.x), P: v.P })), luc: luc.map((v) => ({ x: cm(v.x) })) };
};
/* Đồ thị trên lưới (như tests/vatli-hoahoc12-gk2.js): hai trục ink nét 1,5 cắt nhau ở gốc O, có mũi tên; đường lưới màu line cách đều,
   mỗi vạch một số, số tỉ lệ với khoảng cách tới gốc; tên trục “F (N)”, “s (m)”, “W (J)”, “h (m)”; mỗi đường biểu diễn là một polyline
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
  const tenTruc = T.filter((t) => /^[FsWh] \((?:N|m|J)\)$/u.test(t.t)); assert.equal(tenTruc.length, 2, at + ": tên hai trục");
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
/* Sơ đồ biến thiên enthalpy (Hoá học): trục đứng ink nét 1,5 có mũi tên, tên trục “Enthalpy (kJ)”; vạch chia là đoạn ink ngắn cắt trục,
   số ghi bên trái (căn phải), cách đều, số tỉ lệ với vị trí; mức chất đầu (bên trái) và mức sản phẩm (bên phải) là đoạn ink nằm ngang
   nét 3, công thức các chất ghi ngay sát mức; mũi tên acc thẳng đứng đi từ mức chất đầu tới mức sản phẩm, chữ “ΔrH°298” bên cạnh; mức
   chất đầu ở số 0. Trả về giá trị (kJ) của mức sản phẩm và chữ ghi ở hai mức. */
const docSoDo = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), P = tags(svg, "polygon");
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5" && l.x1 === l.x2 && Math.abs(+l.y1 - +l.y2) > 100); assert.equal(truc.length, 1, at + ": một trục đứng");
  const X = +truc[0].x1; assert.ok(P.some((p) => p.fill === "ink" && pts(p.points)[0][0] === X && pts(p.points)[0][1] < Math.min(+truc[0].y1, +truc[0].y2)), at + ": đầu trục có mũi tên");
  assert.ok(T.some((t) => t.t === "Enthalpy (kJ)" && Math.abs(t.at[0] - X) < 20), at + ": tên trục");
  const vach = L.filter((l) => l.stroke === "ink" && l.y1 === l.y2 && +l.x1 < X && +l.x2 > X && +l.x2 - +l.x1 < 12).map((l) => +l.y1).sort((a, b) => a - b);
  assert.ok(vach.length >= 3, at + ": có vạch chia");
  const so_ = vach.map((y) => { const t = T.filter((u) => /^[−-]?\d+$/.test(u.t) && u.anchor === "end" && u.at[0] < X && Math.abs(u.at[1] - 5 - y) < 0.06); assert.equal(t.length, 1, at + ": mỗi vạch có một số"); return val(t[0].t); });
  const buoc = vach[1] - vach[0]; vach.forEach((y, i) => assert.ok(Math.abs(y - vach[0] - i * buoc) < 0.06, at + ": vạch chia cách đều"));
  const k = (so_[0] - so_[1]) / buoc; so_.forEach((v, i) => assert.ok(gan(v, so_[0] - k * (vach[i] - vach[0]), 1e-9), at + ": số trên trục tỉ lệ với vị trí"));
  const giaTri = (y) => so_[0] - k * (y - vach[0]);
  const muc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "3" && l.y1 === l.y2).map((l) => ({ y: +l.y1, a: Math.min(+l.x1, +l.x2), b: Math.max(+l.x1, +l.x2) })).sort((a, b) => a.a - b.a);
  assert.equal(muc.length, 2, at + ": hai mức năng lượng"); const [cd, sp] = muc; assert.ok(cd.b < sp.a, at + ": mức chất đầu bên trái, mức sản phẩm bên phải");
  assert.ok(Math.abs(giaTri(cd.y)) < 1e-9, at + ": mức chất đầu ở số 0");
  const chu = (m) => { const t = T.filter((u) => u.anchor === "middle" && Math.abs(u.at[0] - (m.a + m.b) / 2) < 0.06 && Math.abs(u.at[1] - m.y) < 22); assert.equal(t.length, 1, at + ": công thức các chất ghi sát mức"); return t[0].t; };
  const mt = L.filter((l) => l.stroke === "acc"); assert.ok(mt.length === 1 && mt[0].x1 === mt[0].x2 && +mt[0].x1 > cd.b && +mt[0].x1 < sp.a, at + ": một mũi tên thẳng đứng giữa hai mức");
  const m = P.filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points))); assert.equal(m.length, 1, at + ": một đầu mũi tên");
  const ys = [+mt[0].y1, +mt[0].y2]; assert.ok(ys.some((y) => gan(y, cd.y)) && gan(m[0].dau[1], sp.y) && m[0].dau[0] === +mt[0].x1, at + ": mũi tên đi từ mức chất đầu tới mức sản phẩm");
  assert.ok(T.some((t) => t.t === "ΔrH°298" && t.at[0] > +mt[0].x1 && t.at[1] > Math.min(cd.y, sp.y) && t.at[1] < Math.max(cd.y, sp.y) + 6), at + ": chữ ΔrH°298 cạnh mũi tên");
  assert.ok(Math.min(...so_) - 1e-9 <= giaTri(sp.y) && giaTri(sp.y) <= Math.max(...so_) + 1e-9, at + ": mức sản phẩm nằm trong phần có vạch chia");
  chuHinh(svg, at);
  return { dH: giaTri(sp.y), cd: chu(cd), sp: chu(sp), buoc: Math.abs(k * buoc) };
};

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
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, I: 127 };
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
// nguyên tử khối đề cho: “(Cho H = 1, C = 12, O = 16.)”; phải đúng bảng nguyên tử khối
const ntDe = (q) => { const m = /\(Cho ([^)]*?)(?:;[^)]*)?\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {};
  [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const VM = 24.79;
const vmDe = (q) => { const [v] = so(q.q, "thể tích mol khí là # L/mol"); assert.equal(v, VM, "thể tích mol khí ở điều kiện chuẩn"); return v; };
/* Số oxi hoá theo quy tắc của sách (Bài 15): đơn chất 0; ion đơn nguyên tử bằng điện tích; trong hợp chất kim loại nhóm IA +1, nhóm IIA
   +2, Al +3 (Bảng 15.1), Zn +2, Ag +1, F −1; H +1 (−1 khi chỉ liên kết với kim loại, như CaH₂); O −2 (−1 trong peroxide H₂O₂); hợp chất
   hai nguyên tố không có oxygen: nguyên tố đứng sau (Cl, Br, I −1; S −2; N −3) mang số oxi hoá âm; tổng số oxi hoá bằng điện tích.
   Nguyên tố có nhiều nguyên tử trong phân tử nhận số oxi hoá trung bình (C trong C₆H₈O₆, N trong NaN₃). */
const IA = ["Li", "Na", "K"], IIA = ["Be", "Mg", "Ca", "Ba"], CO_DINH = { Al: 3, Zn: 2, Ag: 1 }, KIM_LOAI = [...IA, ...IIA, "Al", "Zn", "Ag", "Fe", "Cu", "Cr", "Mn"];
const PEROXIDE = ["H₂O₂"], AM = { Cl: -1, Br: -1, I: -1, S: -2, N: -3 };
const ON_RIENG = { "Cu(NO₃)₂": { Cu: 2, N: 5, O: -2 } };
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
const LIEN_KET = { "H₂": { "H–H": 1 }, "F₂": { "F–F": 1 }, HF: { "H–F": 1 }, "N₂": { "N≡N": 1 }, "NH₃": { "N–H": 3 }, "O₂": { "O=O": 1 }, "CO₂": { "C=O": 2 }, "H₂O": { "O–H": 2 }, "C₂H₄": { "C=C": 1, "C–H": 4 } };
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
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "Cánh tay đòn của lực F đối với trục quay là đoạn thẳng nào", right: (q) => {
    const h = docCanhTayDon(q.svg, "cánh tay đòn");
    // cánh tay đòn là đoạn nối trục quay với chân đường vuông góc hạ xuống giá của lực; các lựa chọn là đoạn nối hai điểm có tên
    const dung = q.o.filter((o) => { const m = /^Đoạn ([A-Z])([A-Z])$/.exec(o); assert.ok(m && m[1] in h.diem && m[2] in h.diem, "lựa chọn là đoạn nối hai điểm có tên: " + o);
      const [a, b] = [h.diem[m[1]], h.diem[m[2]]], [o_, x] = same(a, h.O) ? [a, b] : same(b, h.O) ? [b, a] : [null, null];
      return o_ && denDuong(x, h.gia[0], h.gia[1]) < 0.06 && Math.abs(dist(o_, x) - h.canhTay) < 0.06; });
    assert.equal(dung.length, 1); assert.ok(h.canhTay < dist(h.O, h.A) - 1, "lực không vuông góc với thanh: cánh tay đòn ngắn hơn OA"); return dung[0]; } },
  { id: "vl1", has: "hai vật nặng 60 N và 30 N được treo ở hai đầu thanh", right: (q) => {
    const h = docDonBay(q.svg, "đòn bẩy cân bằng"); assert.ok(h.vat.length === 2 && !h.luc.length);
    const [vA, vB] = h.vat.sort((a, b) => a.x - b.x); assert.ok(gan(vA.x, 0) && gan(vB.x, h.dai), "hai vật treo ở hai đầu thanh");
    assert.ok(/hai vật nặng (\d+) N và (\d+) N/.test(q.q) && q.q.includes(vA.P + " N và " + vB.P + " N"), "trọng lượng trong đề khớp hình");
    const MA = (vA.P * (h.O - vA.x)) / 100, MB = (vB.P * (vB.x - h.O)) / 100;
    assert.ok(/^Moment của lực do vật treo ở A tác dụng lên thanh, đối với trục quay qua O, có độ lớn # N\.m\.$/.test(q.o[0].replace(/\d+(?:,\d+)?/, "#")) && /^Thanh đang quay theo chiều kim đồng hồ\.$/.test(q.o[1]) &&
      /^Nếu dịch điểm treo vật ở đầu B lại gần O thì đầu A của thanh đi xuống\.$/.test(q.o[2]) && /^Trục quay tác dụng lên thanh một lực có độ lớn \d+ N\.$/.test(q.o[3]));
    // vật ở B (bên phải trục) làm thanh quay theo chiều kim đồng hồ; dịch vật ở B lại gần O thì MB giảm
    return [yGan(q.o[0], "có độ lớn # N.m", MA), MB > MA + 1e-9, MA > MB * 0.5 + 1e-9 && MA >= MB - 1e-9, yGan(q.o[3], "có độ lớn # N", vA.P + vB.P)]; } },
  { id: "vl1", has: "chiếc đòn gánh dài", right: (q) => {
    const [L, P1] = so(q.q, "dài # m: thúng gạo nặng # N"), [P2] = so(q.q, "thúng ngô nặng # N");
    coX(q, vn(P1) + " · d = " + vn(P2) + " · (" + vn(L) + " − d)"); return (L * P2) / (P1 + P2); } },
  { id: "vl1", has: "Một tấm ván đồng chất dài", right: (q) => {
    const [L, P] = so(q.q, "dài # m, trọng lượng # N"), [Pn, d] = so(q.q, "Một người nặng # N đứng yên trên ván, cách đầu A # m");
    const NB = (P * (L / 2) + Pn * d) / L, NA = P + Pn - NB;
    assert.ok(/^Khi người đi dần về phía B thì lực mà giá đỡ ở A tác dụng lên ván tăng dần\.$/.test(q.o[3]));
    return [yGan(q.o[0], "đặt tại điểm cách A # m", L / 2), yGan(q.o[1], "Giá đỡ ở B tác dụng lên ván một lực # N", NB), yGan(q.o[2], "Giá đỡ ở A tác dụng lên ván một lực # N", NA), false]; } },
  { id: "vl1", has: "Jun (J) là đơn vị của công", right: (q) => {
    // 1 J = công của lực 1 N làm vật dịch chuyển 1 m theo hướng của lực; N.m/s là đơn vị công suất, N/m, N.s là đơn vị khác
    const DV = { "1 N.m": "J", "1 N/m": "độ cứng", "1 N.s": "xung lượng", "1 N.m/s": "W" }; q.o.forEach((o) => assert.ok(o in DV, "lựa chọn chưa có trong bảng: " + o));
    return q.o.find((o) => DV[o] === "J"); } },
  { id: "vl1", has: "Một người kéo một chiếc vali", right: (q) => {
    const [F] = so(q.q, "bằng lực # N"), [a] = so(q.q, "một góc #°"), [s] = so(q.q, "di chuyển được # m"); return F * s * Math.cos((a * Math.PI) / 180); } },
  { id: "vl1", has: "Một xe tải chạy thẳng đều với tốc độ", right: (q) => {
    const [v] = so(q.q, "tốc độ # km/h"), [F] = so(q.q, "có độ lớn # N"); coX(q, "= " + vn(v / 3.6) + " m/s"); return vn((F * v) / 3.6 / 1000) + " kW"; } },
  { id: "vl1", has: "độ lớn của lực F theo quãng đường s", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị F–s"); assert.ok(g.x === "s (m)" && g.y === "F (N)" && g.duong.length === 1);
    const [s] = so(q.q, "trên cả quãng đường # m"), net = g.duong[0].net; assert.ok(gan(net[net.length - 1][0], s) && net[0][0] === 0, "đồ thị đi hết quãng đường");
    // lực không đổi trên từng đoạn (đồ thị gồm các đoạn nằm ngang nối bằng đoạn thẳng đứng)
    net.slice(1).forEach((p, i) => assert.ok(p[0] === net[i][0] || p[1] === net[i][1], "lực không đổi trên từng đoạn"));
    return dienTich(net, 0, s); } },
  { id: "vl1", has: "Thang cuốn của một siêu thị", right: (q) => {
    const [h] = so(q.q, "cách nhau # m"), [n] = so(q.q, "chở được # người"), [m] = so(q.q, "mỗi người # kg"), g = G(q); return (n * m * g * h) / 60; } },
  { id: "vl1", has: "cạnh miệng một hầm chứa", right: (q) => {
    // vật ở mặt đất, mốc thế năng ở đáy hầm: độ cao so với mốc bằng độ sâu của hầm (sách chỉ dùng độ cao so với mốc, không có thế năng âm)
    const [m] = so(q.q, "khối lượng # kg"), [h] = so(q.q, "hầm chứa sâu # m"); assert.ok(/đặt trên mặt đất/.test(q.q) && /mốc thế năng ở đáy hầm/.test(q.q)); return m * G(q) * h; } },
  { id: "vl1", has: "Một đoàn tàu điện có khối lượng", right: (q) => {
    const [m] = so(q.q, "khối lượng # tấn"), [v1, v2] = so(q.q, "tăng tốc từ # km/h lên # km/h"); return vn((0.5 * m * 1000 * ((v2 / 3.6) ** 2 - (v1 / 3.6) ** 2)) / 1000) + " kJ"; } },
  { id: "vl1", has: "rời cầu nhảy ở độ cao", right: (q) => { const [h, v0] = so(q.q, "ở độ cao # m so với mặt nước với tốc độ # m/s"); return Math.sqrt(v0 ** 2 + 2 * G(q) * h); } },
  { id: "vl1", has: "thì người lái hãm phanh", right: (q) => {
    const [m] = so(q.q, "khối lượng # tấn"), [v] = so(q.q, "tốc độ # km/h"), [F] = so(q.q, "không đổi # N"); return (0.5 * m * 1000 * (v / 3.6) ** 2) / F; } },
  { id: "vl1", has: "Một tời điện kéo đều", right: (q) => {
    const [m] = so(q.q, "khối lượng # kg"), [h] = so(q.q, "lên cao # m"), [E] = so(q.q, "tiêu thụ # kJ"); return ((m * G(q) * h) / (E * 1000)) * 100; } },
  { id: "vl1", has: "động cơ điện của một chiếc máy xay sinh tố", right: (q) => {
    const [Ein, Eci] = so(q.q, "nhận # J điện năng, trong đó # J chuyển thành cơ năng");
    assert.ok(/^Mỗi giây có \d+ J điện năng chuyển hết thành cơ năng/.test(q.o[0]) && /^Trong 2 phút, động cơ nhận/.test(q.o[2]));
    return [yGan(q.o[0], "Mỗi giây có # J", Eci) && Eci === Ein, yGan(q.o[1], "là #%", (Eci / Ein) * 100), yGan(q.o[2], "nhận # J", Ein * 120), yGan(q.o[3], "Mỗi giây có # J năng lượng hao phí", Ein - Eci)]; } },
  { id: "vl1", has: "Một máy bơm điện bơm", essay: (q) => {
    const [V, h] = so(q.q, "bơm # m³ nước từ giếng lên bể chứa ở độ cao # m"), [t] = so(q.q, "hết # phút"), [P] = so(q.q, "tiêu thụ là # W"), [rho] = so(q.q, "có khối lượng # kg"), g = G(q);
    const m = rho * V, Aci = m * g * h, Atp = P * t * 60, H = (Aci / Atp) * 100, hp = Atp - Aci;
    coThang(q, "m = " + vn(rho) + " · " + vn(V) + " = " + vn(m) + " kg", "A_ci = m · g · h = " + vn(m) + " · " + vn(g) + " · " + vn(h) + " = " + vn(Aci) + " J",
      "A_tp = P · t = " + vn(P) + " · " + vn(t * 60) + " = " + vn(Atp) + " J", "H = " + vn(Aci) + " : " + vn(Atp) + " · 100% = " + vn(H) + "%", vn(Atp) + " − " + vn(Aci) + " = " + vn(hp) + " J");
    assert.equal(dapSo(q), "a) " + vn(Aci) + " J; b) " + vn(Atp) + " J, H = " + vn(H) + "%; c) " + vn(hp) + " J."); } },
  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "1 kW.h bằng bao nhiêu jun", right: (q) => { coX(q, "1 kW.h = 1 000 W · 3 600 s"); return vn(1 * 1000 * 3600) + " J"; } },
  { id: "vl2", has: "chân tác dụng lên bàn đạp", right: (q) => { const [F] = so(q.q, "một lực # N"), [d] = so(q.q, "tới bàn đạp là # cm"); return (F * d) / 100; } },
  { id: "vl2", has: "Đẩy một cánh cửa tại tay nắm", right: (q) => {
    const [d1, F1] = so(q.q, "cách bản lề # m bằng lực # N"), [d2] = so(q.q, "tại điểm cách bản lề # m"); return vn((F1 * d1) / d2) + " N"; } },
  { id: "vl2", has: "quay được quanh trục O. Đầu A treo", right: (q) => {
    const h = docDonBay(q.svg, "đòn bẩy có trọng lượng thanh"), [L, Pt] = so(q.q, "dài # m, trọng lượng # N"), [Pv] = so(q.q, "Đầu A treo một vật nặng # N");
    assert.ok(gan(h.dai, L * 100) && h.vat.length === 1 && gan(h.vat[0].x, 0) && h.vat[0].P === Pv && h.luc.length === 1 && gan(h.luc[0].x, h.dai), "hình khớp đề: thanh dài, vật ở A, lực ở B");
    // trọng lực của thanh đồng chất đặt ở trung điểm, cùng phía với lực F so với trục quay
    const gt = h.dai / 2; assert.ok(gt > h.O, "trọng tâm của thanh ở phía B");
    return (Pv * (h.O / 100) - Pt * ((gt - h.O) / 100)) / ((h.luc[0].x - h.O) / 100); } },
  { id: "vl2", has: "cần vặn chữ thập", right: (q) => {
    const [r] = so(q.q, "mỗi tay cách tâm cần vặn # cm"), [M] = so(q.q, "có moment # N.m"), d = (2 * r) / 100;
    assert.ok(/vuông góc với thanh/.test(q.q)); coX(q, "d = 2 · " + vn(r) + " = " + vn(2 * r) + " (cm) = " + vn(d) + " m"); return M / d; } },
  { id: "vl2", has: "Một chiếc tủ gỗ được đẩy trượt thẳng đều", right: (q) => {
    const [F] = so(q.q, "có độ lớn # N"), [s] = so(q.q, "Tủ đi được # m"), [t] = so(q.o[3], "trong # s");
    assert.ok(/có độ lớn nhỏ hơn \d+ N\.$/.test(q.o[1]));
    return [yGan(q.o[0], "là # J", F * s), false, yGan(q.o[2], "là # J", -F * s), yGan(q.o[3], "là # W", (F * s) / t)]; } },
  { id: "vl2", has: "Một vận động viên đạp xe đều", right: (q) => { const [F] = so(q.q, "là # N"), [P] = so(q.q, "người đạp là # W"); return (P / F) * 3.6; } },
  { id: "vl2", has: "kéo một chiếc thuyền nhỏ", right: (q) => {
    const [a] = so(q.q, "một góc #°"), [F] = so(q.q, "không đổi # N"), [s, t] = so(q.q, "đi được # km trong # phút"); return (F * s * 1000 * Math.cos((a * Math.PI) / 180)) / (t * 60); } },
  { id: "vl2", has: "Thả cho một vật nhỏ rơi tự do", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị Wt, Wđ theo h"), [H] = so(q.q, "từ độ cao # m"), gg = G(q);
    assert.ok(g.x === "h (m)" && g.y === "W (J)" && g.duong.length === 2);
    const Wt = g.duong.find((d) => d.ten === "Wt").net, Wd = g.duong.find((d) => d.ten === "Wđ").net;
    // thế năng tỉ lệ với độ cao (đi qua gốc), động năng + thế năng không đổi; ở độ cao ban đầu động năng bằng 0
    [0, 1, 2.5, H].forEach((h) => assert.ok(gan(tai(Wt, h) + tai(Wd, h), tai(Wt, H), 1e-9), "cơ năng không đổi"));
    assert.ok(gan(tai(Wt, 0), 0) && gan(tai(Wd, H), 0), "Wt = 0 ở mặt đất, Wđ = 0 lúc thả");
    const W = tai(Wt, H), m = W / (gg * H), hb = H / 2;
    return [yGan(q.o[0], "bằng # J", W), yGan(q.o[1], "là # kg", m), gan(tai(Wt, so(q.o[2], "độ cao # m")[0]), tai(Wd, so(q.o[2], "độ cao # m")[0])), yGan(q.o[3], "tốc độ # m/s", Math.sqrt((2 * W) / m))]
      .map((v, i) => (i === 2 ? v && gan(hb, so(q.o[2], "độ cao # m")[0]) : v)); } },
  { id: "vl2", has: "máng nghiêng nhẵn cao", right: (q) => { const [H] = so(q.q, "cao # m"); assert.ok(/động năng của vật gấp ba lần thế năng/.test(q.q)); return H / (3 + 1); } },
  { id: "vl2", has: "được ném thẳng đứng lên trên với tốc độ", right: (q) => {
    const [h0, m, v0] = so(q.q, "Từ độ cao # m so với mặt đất, một quả bóng khối lượng # kg được ném thẳng đứng lên trên với tốc độ # m/s"), g = G(q);
    const W = 0.5 * m * v0 ** 2 + m * g * h0, hmax = W / (m * g), vd = Math.sqrt((2 * W) / m);
    return [yGan(q.o[0], "bằng # J", W), yGan(q.o[1], "là # m", hmax), gan(so(q.o[2], "khoảng # m/s")[0], Math.round(vd * 10) / 10), v0 < so(q.o[3], "nhỏ hơn # m/s")[0] - 1e-9]; } },
  { id: "vl2", has: "Một máy khoan cầm tay", right: (q) => { const [P, H] = so(q.q, "công suất điện # W và hiệu suất #%"); return vn((P * H) / 100) + " W"; } },
  { id: "vl2", has: "Dùng một tấm ván dài", right: (q) => {
    const [L] = so(q.q, "dài # m"), [m] = so(q.q, "khối lượng # kg"), [h] = so(q.q, "sàn xe cao # m"), [F] = so(q.q, "có độ lớn # N"); return ((m * G(q) * h) / (F * L)) * 100; } },
  { id: "vl2", has: "Pin của một chiếc xe đạp điện", right: (q) => {
    const [E] = so(q.q, "năng lượng # kJ"), [H] = so(q.q, "hiệu suất #%"), [F] = so(q.q, "lên xe là # N"); return (E * 1000 * (H / 100)) / F / 1000; } },
  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Potassium dichromate", right: () => "+" + soOxiHoa("K₂Cr₂O₇").Cr },
  { id: "hh1", has: "trong các hợp chất NaCl, MgO, AlCl₃ lần lượt là", right: () => [["NaCl", "Na"], ["MgO", "Mg"], ["AlCl₃", "Al"]].map(([f, e]) => "+" + soOxiHoa(f)[e]).join(", ") },
  { id: "hh1", has: "theo chiều tăng dần số oxi hoá của nitrogen", right: (q) => {
    const tang = q.o.filter((o) => { const v = o.split(", ").map((f) => soOxiHoa(f).N); return v.slice(1).every((x, i) => x > v[i]); }); assert.equal(tang.length, 1); return tang[0]; } },
  { id: "hh1", has: "hydrogen có số oxi hoá −1", right: (q) => { const r = q.o.filter((f) => soOxiHoa(f).H === -1); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh1", has: "Nguyên tố R tạo với hydrogen", right: (q) => {
    const [x] = so(q.q, "R có số oxi hoá #"), [p] = so(q.q, "hydrogen chiếm #%"), n = -x; // RHₙ: tổng số oxi hoá bằng 0
    coX(q, "RH₃"); return (n * NTK.H * 100) / p - n * NTK.H; } },
  { id: "hh1", has: "magnesium vẫn cháy được trong khí CO₂", right: (q) => { const v = vaiTro(ptCo(q, "Mg", "CO₂")); const r = q.o.filter((f) => v.has(f) && v.get(f).oxh); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh1", has: "ở phản ứng nào có nguyên tố thay đổi số oxi hoá", right: (q) => {
    const r = q.o.filter((pt) => { assert.ok(canBang(pt), "phương trình cân bằng: " + pt); return [...vaiTro(pt).values()].some((v) => v.khu || v.oxh); }); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh1", has: "Đồ trang sức bằng bạc", right: (q) => {
    const pt = ptCo(q, "Ag", "Ag₂S"), v = vaiTro(pt), o2 = v.get("O₂").giam.find((g) => g[0] === "O");
    assert.ok(/^Số oxi hoá của sulfur thay đổi từ −2 lên 0\.$/.test(q.o[3]));
    return [v.get("Ag").khu && !v.get("Ag").oxh, v.get("H₂S").oxh, yGan(q.o[2], "nhận # electron", 2 * (o2[1] - o2[2])), v.get("H₂S").tang.some((t) => t[0] === "S")]; } },
  { id: "hh1", has: "mol bột aluminium trong khí chlorine dư", right: (q) => {
    const [n] = so(q.q, "Đốt cháy hoàn toàn # mol"), v = vaiTro(ptCo(q, "Al", "AlCl₃")).get("Al").tang[0]; return n * (v[2] - v[1]); } },
  { id: "hh1", has: "Cu + HNO₃ ⟶", right: (q) => {
    const s = canBangSoDo(q.q.match(PT).find((x) => x.includes("⟶"))); coX(q, s.pt);
    // thăng bằng electron: số nguyên tử Cu bị oxi hoá, số nguyên tử N bị khử (bằng hệ số của NO) nhường, nhận cùng số electron
    const v = vaiTro(s.pt), cu = v.get("Cu").tang[0], n_ = v.get("HNO₃").giam.find((g) => g[0] === "N"), kCu = heSo(s.pt, "Cu"), kNO = heSo(s.pt, "NO");
    assert.equal(kCu * (cu[2] - cu[1]), kNO * (n_[1] - n_[2]), "electron nhường bằng electron nhận");
    coX(q, "nhường " + (cu[2] - cu[1]) + "e", "nhận " + (n_[1] - n_[2]) + "e", kCu + " nguyên tử Cu nhường " + kCu * (cu[2] - cu[1]) + "e, " + kNO + " nguyên tử N nhận " + kNO * (n_[1] - n_[2]) + "e");
    return sum(s.he); } },
  { id: "hh1", has: "Nước Javel được điều chế", right: (q) => {
    const pt = ptCo(q, "Cl₂", "NaClO"), v = vaiTro(pt), cl = v.get("Cl₂"), [n] = so(q.o[3], "Khi # mol Cl₂"), [ne] = so(q.o[3], "có # mol electron");
    assert.ok(/^NaOH là chất khử\.$/.test(q.o[1]));
    // mỗi phân tử Cl₂: một nguyên tử Cl nhường 1 electron, một nguyên tử nhận 1 electron
    const e1 = cl.tang[0][2] - cl.tang[0][1]; assert.ok(cl.tang.length === 1 && cl.giam.length === 1 && e1 === 1 && cl.giam[0][1] - cl.giam[0][2] === 1);
    return [cl.khu && cl.oxh, v.get("NaOH").khu, yGan(q.o[2], "có số oxi hoá #", soOxiHoa("NaClO").Cl), gan(ne, n * e1)]; } },
  { id: "hh1", has: "Vitamin C (C₆H₈O₆)", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₆H₈O₆", "I₂"), [Vd, c] = so(q.q, "cần # mL dung dịch I₂ # M"), v = vaiTro(pt);
    assert.ok(v.get("C₆H₈O₆").khu && v.get("I₂").oxh, "vitamin C là chất khử, iodine là chất oxi hoá");
    return ((Vd / 1000) * c * (heSo(pt, "C₆H₈O₆") / heSo(pt, "I₂")) * KL("C₆H₈O₆", nt)) * 1000; } },
  { id: "hh1", has: "(phản ứng tạo khí than ướt)", right: (q) => {
    const h = docSoDo(q.svg, "sơ đồ thu nhiệt"), pt = ptCo(q, "C", "CO"), dH = dHr(pt); assert.ok(h.cd === "C(s) + H₂O(g)" && h.sp === "CO(g) + H₂(g)", "chữ ở hai mức khớp phương trình");
    assert.ok(Math.abs(h.dH - dH) < 0.06, "mức sản phẩm đúng tỉ lệ: " + h.dH + " ≠ " + dH);
    const doc_ = Math.round(dH / 10) * 10; return "Phản ứng " + (dH > 0 ? "thu" : "toả") + " nhiệt, ΔrH°298 khoảng " + (dH > 0 ? "+" : "−") + Math.abs(doc_) + " kJ"; } },
  { id: "hh1", has: "Hydrogen được nghiên cứu làm nhiên liệu", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "H₂", "H₂O"), [dH] = so(q.q, "ΔrH°298 = # kJ"), [m] = so(q.q, "hoàn toàn # kg H₂"); assert.ok(gan(dH, dHr(pt)), "ΔrH đề cho đúng bảng");
    return ((m * 1000) / KL("H₂", nt) / heSo(pt, "H₂")) * -dH / 1000; } },
  { id: "hh1", has: "dùng làm pháo sáng", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "Mg", "MgO"), dfh = dHfDe(q.q), dH = dHr(pt); assert.deepEqual(dfh, ["MgO(s)"]);
    const q1 = -dH / heSo(pt, "Mg"), [m1, Q1] = so(q.o[1], "hoàn toàn # g Mg toả ra # kJ"), [Q2, m2] = so(q.o[2], "toả ra # kJ cần đốt cháy hoàn toàn # g Mg");
    assert.ok(/^Nhiệt toả ra tỉ lệ thuận với khối lượng magnesium bị đốt cháy\.$/.test(q.o[3]));
    return [yGan(q.o[0], "là # kJ", dH), gan(Q1, (m1 / nt.Mg) * q1), gan(m2, (Q2 / q1) * nt.Mg), true]; } },
  { id: "hh1", has: "bằng nhiệt tạo thành chuẩn của SO₂(g)", right: (q) => {
    // phản ứng tạo thành: đúng 1 mol SO₂(g) từ các đơn chất ở dạng bền nhất (S(s), O₂(g))
    const r = q.o.filter((pt) => { assert.ok(canBang(pt)); const [t, p] = tach(pt); return p.length === 1 && p[0].ten === "SO₂(g)" && p[0].k === 1 && t.every((s) => DON_CHAT_BEN.includes(s.ten)); });
    assert.equal(r.length, 1); return r[0]; } },
  { id: "hh1", has: "Vữa xây trộn từ vôi tôi", right: (q) => { const pt = ptCo(q, "Ca(OH)₂", "CO₂"); assert.deepEqual(dHfDe(q.q), ["Ca(OH)₂(s)", "CO₂(g)", "CaCO₃(s)", "H₂O(l)"]); return dHr(pt); } },
  { id: "hh1", has: "ammonia được tổng hợp từ nitrogen và hydrogen", right: (q) => { assert.deepEqual(ebDe(q.q), ["N≡N", "H–H", "N–H"]); coX(q, "1 liên kết N≡N và 3 liên kết H–H, hình thành 2 · 3 = 6 liên kết N–H"); return dHrEb(ptCo(q, "N₂", "NH₃")); } },
  { id: "hh1", has: "một phần oxygen chuyển thành ozone", right: (q) => {
    assert.deepEqual(dHfDe(q.q), ["O₃(g)"]); const dH = dHr(ptCo(q, "O₂", "O₃")), [n] = so(q.o[3], "Khi # mol O₃"), [Q] = so(q.o[3], "toả ra # kJ");
    assert.ok(/^Phản ứng này toả nhiệt\.$/.test(q.o[0]) && /O₂\(g\) bền hơn O₃\(g\)/.test(q.o[2]));
    return [dH < 0, yGan(q.o[1], "là # kJ", dH), dHf("O₃(g)") > dHf("O₂(g)"), gan(Q, (n * dH) / 2)]; } },
  { id: "hh1", has: "Đèn khí đá thời trước", essay: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₂H₂", "CO₂"); dHfDe(q.q); const dH = dHr(pt), [m] = so(q.q, "hoàn toàn # g C₂H₂"), n = m / KL("C₂H₂", nt), Q = (n * -dH) / heSo(pt, "C₂H₂");
    coThang(q, "= " + vnf(dH, 1) + " kJ", "ΔrH°298 < 0 nên phản ứng toả nhiệt", "n(C₂H₂) = " + vn(m) + " : " + vn(KL("C₂H₂", nt)) + " = " + vn(n) + " mol", "= " + vn(Q) + " kJ ≈ " + vnf(Q, 1) + " kJ");
    assert.equal(dapSo(q), "a) " + vnf(dH, 1) + " kJ; b) toả nhiệt; c) ≈ " + vnf(Q, 1) + " kJ."); } },
  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "Ion permanganate MnO₄⁻", right: () => "+" + soOxiHoa("MnO₄", -1).Mn },
  { id: "hh2", has: "số oxi hoá của bromine bằng 0", right: (q) => { const r = q.o.filter((f) => soOxiHoa(f).Br === 0); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh2", has: "Trong Cr₂O₃, chromium có số oxi hoá là", right: () => "+" + soOxiHoa("Cr₂O₃").Cr },
  { id: "hh2", has: "Xét số oxi hoá của carbon trong các chất", right: (q) => {
    const C = (f) => soOxiHoa(f).C; assert.ok(/^Khi CH₄ cháy tạo thành CO₂, số oxi hoá của carbon tăng \d+ đơn vị\.$/.test(q.o[3]));
    return [C("CO") === C("CO₂"), yGan(q.o[1], "số oxi hoá #", C("CH₄")), yGan(q.o[2], "số oxi hoá #", C("CH₃OH")), yGan(q.o[3], "tăng # đơn vị", C("CO₂") - C("CH₄"))]; } },
  { id: "hh2", has: "trong đó sulfur có số oxi hoá +6", right: (q) => { const r = q.o.filter((f) => soOxiHoa(f).S === 6); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh2", has: "Một oxide của kim loại M", right: (q) => {
    const [x] = so(q.q, "M có số oxi hoá #"), [p] = so(q.q, "chứa #% oxygen"); assert.equal(x, 2); coX(q, "MO"); return (NTK.O * 100) / p - NTK.O; } },
  { id: "hh2", has: "Ở các vùng núi lửa", right: (q) => { const v = vaiTro(ptCo(q, "H₂S", "SO₂")); const r = q.o.filter((f) => v.has(f) && v.get(f).khu); assert.equal(r.length, 1); return r[0]; } },
  { id: "hh2", has: "hydrogen peroxide (H₂O₂) để lâu", right: () => {
    const v = vaiTro("2H₂O₂ → 2H₂O + O₂").get("H₂O₂"); return v.khu && v.oxh ? "vừa là chất oxi hoá, vừa là chất khử" : v.khu ? "chỉ là chất khử" : v.oxh ? "chỉ là chất oxi hoá" : "không là chất oxi hoá, cũng không là chất khử"; } },
  { id: "hh2", has: "Khí ammonia cháy trong khí oxygen", right: (q) => {
    const pt = ptCo(q, "NH₃", "N₂"), v = vaiTro(pt); assert.ok(v.get("NH₃").khu && v.get("O₂").oxh); return heSo(pt, "NH₃") + " : " + heSo(pt, "O₂"); } },
  { id: "hh2", has: "KClO₃ + HCl ⟶", right: (q) => {
    const s = canBangSoDo(q.q.match(PT).find((x) => x.includes("⟶"))); coX(q, s.pt);
    // Cl của KClO₃ nhận bao nhiêu electron thì có bấy nhiêu phân tử HCl bị oxi hoá (mỗi phân tử nhường 1e), thêm HCl tạo KCl
    // (Cl của KClO₃ về Cl₂, không về KCl: sản phẩm khử, sản phẩm oxi hoá đều là Cl₂)
    const v = vaiTro(s.pt), cl2 = soOxiHoa("Cl₂").Cl, nhan = v.get("KClO₃").giam.find((g) => g[0] === "Cl" && g[2] === cl2), nhuong = v.get("HCl").tang.find((g) => g[0] === "Cl" && g[2] === cl2);
    const bi = (heSo(s.pt, "KClO₃") * (nhan[1] - nhan[2])) / (nhuong[2] - nhuong[1]), them = heSo(s.pt, "KCl");
    assert.equal(bi + them, heSo(s.pt, "HCl"), "HCl bị oxi hoá cộng HCl tạo muối bằng hệ số của HCl");
    coX(q, "nhận " + (nhan[1] - nhan[2]) + "e", "nhường " + (nhuong[2] - nhuong[1]) + "e", "ứng với 1 KClO₃ có " + bi + " phân tử HCl bị oxi hoá, thêm " + them + " phân tử HCl tạo KCl");
    return s.he[tach(s.pt)[0].findIndex((x) => x.f === "HCl")]; } },
  { id: "hh2", has: "Túi khí của ô tô chứa sodium azide", right: (q) => {
    const nt = ntDe(q), Vm = vmDe(q), pt = ptCo(q, "NaN₃", "N₂"), v = vaiTro(pt).get("NaN₃");
    const [m] = so(q.o[2], "hoàn toàn # g NaN₃"), [nN] = so(q.o[2], "thu được # mol"), [V, m2] = so(q.o[3], "thu được # L khí N₂ ở điều kiện chuẩn cần phân huỷ hoàn toàn # g NaN₃");
    const k = heSo(pt, "N₂") / heSo(pt, "NaN₃");
    assert.ok(/^Trong phản ứng, sodium bị oxi hoá\.$/.test(q.o[0]) && /^Đây là phản ứng oxi hoá – khử\.$/.test(q.o[1]));
    coX(q, "nhóm N₃ trong NaN₃ có tổng số oxi hoá " + vn(3 * soOxiHoa("NaN₃").N) + ", trong N₂ bằng 0", vn(m) + " g NaN₃ là " + vn(m / KL("NaN₃", nt)) + " mol, tạo ra " + vn((m / KL("NaN₃", nt)) * k) + " mol N₂");
    return [v.tang.some((t) => t[0] === "Na"), v.khu || v.oxh, gan(nN, (m / KL("NaN₃", nt)) * k), gan(m2, (V / Vm / k) * KL("NaN₃", nt), 1e-6)]; } },
  { id: "hh2", has: "Hoà tan hết m gam zinc (kẽm)", right: (q) => {
    const nt = ntDe(q), Vm = vmDe(q), pt = ptCo(q, "Zn", "SO₂"), [V] = so(q.q, "thu được # L khí SO₂"), v = vaiTro(pt);
    assert.ok(v.get("Zn").khu && v.get("H₂SO₄").oxh);
    const zn = v.get("Zn").tang[0], su = v.get("H₂SO₄").giam.find((g) => g[0] === "S"); assert.equal(zn[2] - zn[1], su[1] - su[2], "một Zn nhường bằng một S nhận");
    coX(q, "Zn nhường " + (zn[2] - zn[1]) + "e", "chuyển thành SO₂ nhận " + (su[1] - su[2]) + "e");
    return (V / Vm) * (heSo(pt, "Zn") / heSo(pt, "SO₂")) * nt.Zn; } },
  { id: "hh2", has: "Sơ đồ ở hình bên (vẽ đúng tỉ lệ", right: (q) => {
    const h = docSoDo(q.svg, "sơ đồ toả nhiệt"), pt = ptCo(q, "CO", "H₂O"), dH = dHr(pt), [t, p] = tach(pt);
    assert.ok(h.cd === "CO(g) + H₂O(g)" && h.sp === "CO₂(g) + H₂(g)", "chữ ở hai mức khớp phương trình"); assert.ok(Math.abs(h.dH - dH) < 0.06, "mức sản phẩm đúng tỉ lệ");
    const tongT = sum(t.map((s) => s.k * dHf(s.ten))), tongP = sum(p.map((s) => s.k * dHf(s.ten))), [n] = so(q.o[3], "Khi # mol CO"), [Q] = so(q.o[3], "khoảng # kJ");
    assert.ok(/^Phản ứng có ΔrH°298 dương\.$/.test(q.o[0]) && /^Tổng nhiệt tạo thành chuẩn của các chất đầu nhỏ hơn/.test(q.o[1]) && /^Phản ứng toả nhiệt\.$/.test(q.o[2]));
    return [dH > 0, tongT < tongP, dH < 0, Math.abs(Q - (n * -dH) / heSo(pt, "CO")) <= 1]; } },
  { id: "hh2", has: "Hydrogen iodide được tạo thành từ các đơn chất", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "H₂", "HI"); assert.deepEqual(dHfDe(q.q), ["HI(g)"]); const [m] = so(q.q, "tạo thành # g HI");
    return (m / KL("HI", nt) / heSo(pt, "HI")) * dHr(pt); } },
  { id: "hh2", has: "tạo thành “khói trắng”", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "NH₃", "NH₄Cl"), [dH] = so(q.q, "ΔrH°298 = # kJ"), [m] = so(q.q, "Khi # g NH₃"); assert.ok(gan(dH, dHr(pt)), "ΔrH đề cho khớp nhiệt tạo thành");
    return (m / KL("NH₃", nt) / heSo(pt, "NH₃")) * -dH; } },
  { id: "hh2", has: "Trên Trạm Vũ trụ Quốc tế, khí CO₂", right: (q) => { dHfDe(q.q); return dHr(ptCo(q, "CO₂", "CH₄")); } },
  { id: "hh2", has: "Biến thiên enthalpy của phản ứng đốt cháy ethylene", right: (q) => { ebDe(q.q); return dHrEb(ptCo(q, "C₂H₄", "CO₂")); } },
  { id: "hh2", has: "Đốt cháy khí H₂S", right: (q) => {
    const pt = ptCo(q, "H₂S", "SO₂"), [dH] = so(q.q, "ΔrH°298 = # kJ"); dHfDe(q.q); const [t, p] = tach(pt);
    const x = (sum(p.map((s) => s.k * dHf(s.ten))) - dH - sum(t.filter((s) => s.f !== "H₂S").map((s) => s.k * dHf(s.ten)))) / heSo(pt, "H₂S");
    assert.ok(gan(x, NGOAI_BANG["H₂S(g)"], 1e-9), "nhiệt tạo thành của H₂S khớp số liệu chuẩn"); return vnf(x, 1).replace(/^(?!−)/, "+") + " kJ/mol"; } },
  { id: "hh2", has: "thép “xanh”", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "Fe₂O₃", "H₂"); dHfDe(q.q); const dH = dHr(pt), [m] = so(q.q, "thu được # kg sắt"); assert.ok(dH > 0);
    return (((m * 1000) / nt.Fe) / heSo(pt, "Fe")) * dH; } }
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
  const ctd = hinh("Cánh tay đòn của lực F"), don1 = hinh("hai vật nặng 60 N và 30 N"), don2 = hinh("quay được quanh trục O. Đầu A treo"), fs_ = hinh("độ lớn của lực F theo quãng đường"), w = hinh("Thả cho một vật nhỏ rơi tự do"), thu = hinh("phản ứng tạo khí than ướt"), toa = hinh("Sơ đồ ở hình bên (vẽ đúng tỉ lệ");
  // chân đường vuông góc dời khỏi giá của lực; đường nét đứt không vuông góc
  assert.throws(() => docCanhTayDon(ctd.replace('cx="85" cy="187.94"', 'cx="90" cy="187.94"'), "thử"), /chấm ở chân/);
  assert.throws(() => docCanhTayDon(ctd.replace('x2="85" y2="187.94"', 'x2="95" y2="187.94"'), "thử"), /nằm trên giá|vuông góc/);
  // vật nặng ghi sai, đường kích thước sai tỉ lệ, vật không treo ở mốc kích thước
  const d1 = docDonBay(don1, "thử"); assert.ok(gan(d1.O, 40) && gan(d1.dai, 120) && d1.vat.map((v) => v.P).join() === "60,30");
  assert.throws(() => docDonBay(don1.replace(">80 cm<", ">90 cm<"), "thử"), /cùng tỉ lệ/);
  assert.throws(() => docDonBay(don2.replace('x1="80" y1="34"', 'x1="81" y1="34"'), "thử"), /vạch ở đầu/);
  const r2 = CHECKS.find((c) => c.has.startsWith("quay được quanh trục O")).right, c2 = tim("quay được quanh trục O. Đầu A treo");
  assert.ok(gan(r2(c2), 40) && !gan(r2(Object.assign({}, c2, { q: c2.q.replace("trọng lượng 60 N", "trọng lượng 80 N") })), 40));
  // đồ thị: số trục sai, đường đi lùi
  assert.throws(() => docLuoi(fs_.replace(">30<", ">35<"), "thử"), /tỉ lệ/);
  assert.throws(() => docLuoi(fs_.replace('points="50,90 200,90 200,150 300,150"', 'points="50,90 200,90 180,150 300,150"'), "thử"), /theo trục ngang/);
  const g = docLuoi(fs_, "thử"); assert.ok(gan(dienTich(g.duong[0].net, 0, 5), 160) && gan(dienTich(g.duong[0].net, 0, 3), 120));
  const gw = docLuoi(w, "thử"); assert.ok(gw.duong.length === 2 && gan(tai(gw.duong.find((d) => d.ten === "Wt").net, 2.5), 10));
  // sơ đồ enthalpy: mức sản phẩm lệch, số trên trục sai
  assert.ok(gan(docSoDo(thu, "thử").dH, 131.3) && gan(docSoDo(toa, "thử").dH, -41.2));
  assert.throws(() => docSoDo(thu.replace(">100<", ">110<"), "thử"), /tỉ lệ/);
  const rThu = CHECKS.find((c) => c.has === "(phản ứng tạo khí than ướt)").right;
  assert.throws(() => rThu(Object.assign({}, tim("phản ứng tạo khí than ướt"), { svg: thu.replace(/58\.7/g, "48.7").replace(/70\.7/g, "60.7").replace('y="50.7"', 'y="40.7"') })), /đúng tỉ lệ/);
  // phương trình, số oxi hoá, vai trò
  assert.ok(canBang("3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O") && !canBang("Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO + 2H₂O") && canBang("Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)") && !canBang("Fe₂O₃(s) + 2CO(g) → 2Fe(s) + 3CO₂(g)"));
  assert.equal(canBangSoDo("KClO₃ + HCl ⟶ KCl + Cl₂ + H₂O").pt, "KClO₃ + 6HCl → KCl + 3Cl₂ + 3H₂O");
  assert.ok(soOxiHoa("K₂Cr₂O₇").Cr === 6 && soOxiHoa("CaH₂").H === -1 && soOxiHoa("H₂O₂").O === -1 && soOxiHoa("Ag₂S").S === -2 && soOxiHoa("NH₃").N === -3 && soOxiHoa("SO₄", -2).S === 6 && gan(soOxiHoa("NaN₃").N, -1 / 3));
  const v = vaiTro("2H₂S + SO₂ → 3S + 2H₂O"); assert.ok(v.get("H₂S").khu && !v.get("H₂S").oxh && v.get("SO₂").oxh && !v.get("SO₂").khu);
  assert.ok(gan(dHr("C(s) + O₂(g) → CO₂(g)"), -393.5) && gan(dHrEb("H₂(g) + F₂(g) → 2HF(g)"), -543) && gan(dHrEb("N₂(g) + 3H₂(g) → 2NH₃(g)"), -63));
  assert.throws(() => dHfDe("CO(g) −110,0"), /khác bảng/);
  assert.deepEqual("Có 2Mg + CO₂ → 2MgO + C và Cu + HNO₃ ⟶ Cu(NO₃)₂ + NO + H₂O.".match(PT), ["2Mg + CO₂ → 2MgO + C", "Cu + HNO₃ ⟶ Cu(NO₃)₂ + NO + H₂O"]);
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
const TEN_NT = { carbon: "C", nitrogen: "N", oxygen: "O", sodium: "Na", chlorine: "Cl", iodine: "I", sulfur: "S", aluminium: "Al", magnesium: "Mg", hydrogen: "H" };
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
// câu hỏi số oxi hoá của một chất: chất đó không có ở câu khác (đáp án dạng “+6” không dò lộ được bằng chuỗi)
[["Potassium dichromate", "K₂Cr₂O₇"], ["Ion permanganate MnO₄⁻", "MnO₄"], ["Trong Cr₂O₃, chromium có số oxi hoá là", "Cr₂O₃"]].forEach(([has, f]) => {
  const q = HH.kho.find((x) => x.q.includes(has));
  // tên gọi có số La Mã (chromium(III) oxide) cho biết luôn số oxi hoá
  assert.ok(!/\((?:I|II|III|IV|V|VI|VII)\)/.test(q.q), ten.get(q) + ": tên gọi kèm số La Mã lộ số oxi hoá"); HH.kho.filter((x) => x !== q).forEach((x) => assert.ok(!chu(x).some((s) => s.includes(f)), ten.get(x) + " nhắc " + f + " của câu " + ten.get(q))); });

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
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở (chỉ cuối kì), không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.includes("Một số câu cần máy tính cầm tay.") && note.endsWith(qs.some((q) => q.type === "essay") ? " Câu tự luận: tự chấm theo thang." : "Một số câu cần máy tính cầm tay."), id + ": lời dặn kết thúc như kho Toán 10");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book); Hoá học: đề mục có trong các trang của bài
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-(\d+) \| Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[3], { ten: x[4].trim(), anh: +x[2] }]));
    const bai = [...new Set(m.BAI.flatMap((b) => b[1]))];
    if (m.ma === "vatli") m.BAI.forEach(([t, b]) => assert.equal(t, b.map((k) => ml[k].ten).join(". "), m.ma + ": chủ đề là tên các Bài " + b.join(", ") + " theo mục lục"));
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
   9-khtn.js, 8-khtn.js (công, công suất, năng lượng, moment lực, phản ứng toả nhiệt), 12-vatli.js, 12-hoahoc.js (cả câu “Lớp 10 · …” của
   đề thi thử) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến hàng đơn vị", "thể tích mol khí",
    "điều kiện chuẩn", "trình bày lời giải", "nhiệt tạo thành chuẩn", "năng lượng liên kết", "biến thiên enthalpy", "mốc thế năng", "bao nhiêu", "sau đây"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["9-khtn.js", "8-khtn.js", "12-vatli.js", "12-hoahoc.js"];
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên N10-gk2-vatli-hoahoc): câu chỉ chung cách nói thông dụng, hỏi điều khác: vl2#19 (cơ năng của quả bóng ném lên) ~ câu
  // tính động năng của quả bóng chày (chung “một quả bóng … với tốc độ”).
  const GAN_DA_XEM = ["vl2#19 ~ khtn9-gk1-de1"];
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
const DON_VI = "(?:°|kJ\\/mol|km\\/h|m\\/s²|m\\/s|kW\\.h|N\\.m|kW|MJ|kJ|mol|mg|kg|km|cm|mL|tấn|L|N|J|W|g|m|s|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["quay quanh trục", "vuông góc với", "góc với hướng", "với hướng dịch", "hướng dịch chuyển", "từ vị trí", "động năng của", "thế năng trọng",
  "năng trọng trường", "của lực kéo", "năng lượng có", "lượng có ích", "phần năng lượng", "năng lượng chuyển", "chuyển thành nhiệt", "chuyển hoá thành",
  "phản ứng toả", "ứng toả nhiệt", "phản ứng thu", "ứng thu nhiệt", "ra môi trường", "trong phản ứng", "phản ứng đều", "ở áp suất", "chất oxi hoá",
  "là chất oxi", "là chất khử", "số oxi hoá", "oxi hoá của", "có số oxi", "chất đầu và", "các chất đầu", "của phản ứng", "nhiệt tạo thành", "tạo thành chuẩn",
  "liên kết đều", "trong chất đầu", "các liên kết", "liên kết trong", "liên kết mới", "giải phóng năng", "phóng năng lượng", "đều ở thể", "ở thể khí", "thể khí",
  "chất trong phản", "mọi chất trong", "của trọng lực", "hệ phản ứng"]);
const laPT = (s) => { const m = String(s).match(PT); return m && m.length === 1 && m[0] === String(s).trim(); };
const ptChuan = (pt) => tach(pt).map((v) => v.map((x) => x.k + x.ten).sort().join(" + ")).join(" → ");
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N10-gk2-vatli-hoahoc): vl1#21 (tra dầu vào xích xe đạp) chỉ chung cụm “của người đạp” với đề bài vl2#12 (công suất của
// người đạp xe), không nói gì về ma sát; hh1#7 (chất oxi hoá trong phản ứng Mg cháy trong CO₂), hh2#7 (chất khử trong phản ứng giữa H₂S và
// SO₂): đáp án là công thức một chất có mặt trong phương trình của câu khác, câu kia không nói tới vai trò của chất đó trong phản ứng mà
// câu này hỏi (ở hh1#9 số oxi hoá của sulfur trong H₂S không đổi).
const DA_XEM = ["vl2#12 → vl1#21: của người đạp", "hh1#22 → hh1#7: co₂", "hh1#25 → hh1#7: co₂", "hh2#4 → hh1#7: co₂", "hh2#17 → hh1#7: co₂", "hh2#22 → hh1#7: co₂", "hh2#23 → hh1#7: co₂",
  "hh1#9 → hh2#7: h₂s", "hh2#24 → hh2#7: h₂s"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 0,6 m”, “là 60 kW”, phương trình đáp án, cụm của đáp án bằng chữ
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Moment của một lực đối với một trục quay"), khacH = tim("Potassium dichromate");
  assert.deepEqual(thuLo([tim("chiếc đòn gánh dài"), gia(khac, "Ví dụ d = 0,6 m.")]), ["0,6 m"]);
  assert.deepEqual(thuLo([tim("chiếc đòn gánh dài"), gia(khac, "Ví dụ d = 0,6 kg.")]), []);
  assert.deepEqual(thuLo([tim("Một xe tải chạy thẳng đều"), gia(khac, "Công suất là 60 kW.")]), ["60 kW"]);
  assert.deepEqual(thuLo([tim("bằng nhiệt tạo thành chuẩn của SO₂(g)"), gia(khacH, "Ví dụ S(s) + O₂(g) → SO₂(g).")]), ["S(s) + O₂(g) → SO₂(g)"]);
  assert.ok(thuLo([tim("Khi vặn chìa khoá trong ổ khoá"), gia(khac, "Chìa khoá chỉ quay mà không chuyển động tịnh tiến.")]).length > 0);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TU_CHUNG = [...VL.BAI, ...HH.BAI].map((b) => b[0]).concat(["cơ năng và định luật bảo toàn cơ năng", "biến thiên enthalpy trong các phản ứng hoá học", "mỗi ý sau đúng hay sai",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến hàng đơn vị", "chọn mốc thế năng tại mặt đất", "mốc thế năng ở mặt đất", "trình bày lời giải",
  "theo phương pháp thăng bằng electron", "lập phương trình hoá học của phản ứng", "ở điều kiện chuẩn", "nhiệt tạo thành chuẩn", "biến thiên enthalpy chuẩn của phản ứng",
  "biến thiên enthalpy của phản ứng", "thể tích mol khí là 24,79 l/mol", "nhận xét nào sau đây đúng", "vẽ đúng tỉ lệ", "mức enthalpy của các chất đầu được lấy làm 0",
  "năng lượng liên kết", "phản ứng oxi hoá khử"])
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
console.log(n + " câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng, " + soChuyen + " chỗ ghi số oxi hoá thay đổi đã đọc lại).");
console.log("MATH OK");
