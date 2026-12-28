// Kiểm tra ngân hàng Vật lí 11 và Hoá học 11 cuối năm của Phiên N11-ck2-vatli-hoahoc (data/banks/11-vatli.js, data/banks/11-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó; Hoá học thêm câu riêng của đề ngẫu nhiên cho hai chủ đề Alcohol,
// Phenol), theo mẫu tests/vatli-hoahoc11-gk2.js (bộ đọc công thức cấu tạo, tên thay thế, phương trình) và tests/vatli-hoahoc10-ck2.js
// (phần ôn mang chữ chủ đề của kho giữa kì II, dò lộ với câu cùng chủ đề của kho đó, đồ thị trên lưới). Số đề, số câu lấy từ danh mục.
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề,
// đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 16–25): ôn điện trường, thế năng điện, điện thế, tụ điện; cường độ dòng điện I = Δq/Δt, dung lượng A.h, I = Snve, điện trở,
// định luật Ohm, đường đặc trưng vôn – ampe, suất điện động ℰ = A/q, định luật Ohm đối với toàn mạch, U = ℰ − Ir, đoản mạch, năng lượng
// điện W = UIt, công suất P = UI, nhiệt lượng Q = RI²t = U²t/R, công suất định mức, kW.h, hiệu suất. Hình đọc lại bằng code: mạch điện
// (docMach: nguồn, điện trở, ampe kế, vôn kế, dây nối, chỗ rẽ nhánh; giải mạch bằng định luật Ohm và định luật nút, không tin chữ của
// đề), đường đặc trưng vôn – ampe trên lưới (docLuoi, như tests/vatli-hoahoc10-ck2.js).
// Hoá học (Bài 15–17, 19–21, 23–24): xem phần “hoá hữu cơ” và các mục CHECKS của Hoá học.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; dấu thanh, tên chất như sách),
// lời dặn (phạm vi, trường học khác phạm vi; không ghi số câu từng mức, “Có lời giải từng câu.”), môn, lịch thi và phạm vi của ck2-l11,
// mức độ và ma trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới là tên các bài nối bằng “. ” theo mục lục trong
// README của cuốn), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp
// kiểu Đ/S, ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn
// dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi
// cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì II (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của
// 9-khtn.js, 10-vatli.js, 10-hoahoc.js, 12-vatli.js, 12-hoahoc.js và hai đề cố định của kho giữa kì II (cặp hai âm tiết chung). Có sách ở
// ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi
// kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// (Mô tả đầy đủ: tests/README.md, mục 3, “Lớp 11”.)
// Chạy: node tests/vatli-hoahoc11-ck2.js → in MATH OK.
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
   BAI: chủ đề, các bài của chủ đề (tên các bài nối bằng “. ”, đối chiếu mục lục), chủ đề ôn (có ở kho giữa kì II) hay mới; KHONG: bài trong
   mục lục nằm giữa phạm vi mà không có chủ đề riêng; RIENG: số câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải có. */
const CU_VL = ["Lực tương tác giữa các điện tích", "Khái niệm điện trường. Điện trường đều", "Thế năng điện. Điện thế", "Tụ điện"];
const CU_HH = ["Alkane", "Hydrocarbon không no", "Arene (Hydrocarbon thơm)", "Dẫn xuất halogen"];
const MOI_VL = ["Cường độ dòng điện. Điện trở. Định luật Ohm", "Nguồn điện", "Năng lượng và công suất điện"];
const MOI_HH = ["Alcohol", "Phenol", "Hợp chất carbonyl", "Carboxylic acid"];
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-11", ki: "vl", PHAM_VI: "Vật lí: Bài 16–25, trọng tâm Bài 22–25.", RIENG: 0,
    BAI: [[CU_VL[0], [16], true], [CU_VL[1], [17, 18], true], [CU_VL[2], [19, 20], true], [CU_VL[3], [21], true],
      [MOI_VL[0], [22, 23], false], [MOI_VL[1], [24], false], [MOI_VL[2], [25], false]], KHONG: {},
    NHAC: ["Vật lí 11, Bài 16–25", "trọng tâm Chương IV", "Trường chỉ kiểm tra Chương IV hay học kì II bắt đầu từ Bài 13"] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-11", ki: "hh", PHAM_VI: "Hoá học: Bài 15–17, 19–21, 23–24, trọng tâm Bài 20–21, 23–24.", RIENG: 5,
    BAI: [[CU_HH[0], [15], true], [CU_HH[1], [16], true], [CU_HH[2], [17], true], [CU_HH[3], [19], true],
      [MOI_HH[0], [20], false], [MOI_HH[1], [21], false], [MOI_HH[2], [23], false], [MOI_HH[3], [24], false]], KHONG: { 18: /^Ôn tập/, 22: /^Ôn tập/ },
    NHAC: ["Hoá học 11, Bài 15–17, 19–21, 23–24", "khoảng ba phần tư số câu", "Trường chỉ kiểm tra phần sau giữa học kì II"] }
];
const ten = new Map(), monCua = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 11 · Cuối năm · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối năm · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  rieng.forEach((q, i) => { ten.set(q, m.ki + "r#" + (i + 1)); monCua.set(q, m); });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "11-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix;
  m.cu.forEach((q) => ten.set(q, q.src.replace(m.ma + "11-gk2-de", m.ki + "gk") + "#" + (cu.questions.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck2-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l11 ghi “" + m.PHAM_VI + "”");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, luỹ thừa của 10 viết “1,6 · 10⁻¹⁹” hay “10⁻⁸”. */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−+-]?(?:10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\d{1,3}(?: \\d{3})*(?:,\\d+)?(?: · 10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)";
const mu_ = (s) => +[...s].map((c) => (c === "⁻" ? "-" : SUP.indexOf(c))).join("");
const val = (s) => {
  const m = /^([−+-]?)(?:10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|(\d{1,3}(?: \d{3})*(?:,\d+)?)(?: · 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?)$/.exec(String(s).trim());
  assert.ok(m, "không đọc được số “" + s + "”");
  const dau = m[1] === "−" || m[1] === "-" ? -1 : 1;
  return m[2] ? dau * 10 ** mu_(m[2]) : dau * +m[3].replace(/ /g, "").replace(",", ".") * 10 ** (m[4] ? mu_(m[4]) : 0);
};
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"; sci: 1.6e14 → "1,6 · 10¹⁴"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const mu = (e) => (e < 0 ? "⁻" : "") + [...String(Math.abs(e))].map((d) => SUP[+d]).join("");
const sci = (x, d = 4) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12); return vn(+(x / 10 ** e).toPrecision(d)) + " · 10" + mu(e); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };
const G = (q) => { const [g] = so(q.q, "g = # m/s²"); assert.ok(g === 10 || g === 9.8, "g ghi rõ trong đề"); return g; };
// số đo ghi trong một ý của câu đúng/sai: so(ý, mẫu) rồi so với giá trị tính được
const yGan = (y, mau, v, e = 1e-9) => gan(so(y, mau)[0], v, e);
// câu đúng/sai có ý nói điều không cần tính: chữ của ý phải đúng như đã xét
const y_ = (q, i, re) => assert.ok(re.test(q.o[i]), "ý " + "abcd"[i] + " khác chữ đã xét: " + q.o[i]);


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
  const tenTruc = T.filter((t) => /^(?:U \(V\)|I \(A\))$/u.test(t.t)); assert.equal(tenTruc.length, 2, at + ": tên hai trục");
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

/* ---------- vật lí: điện trường (ôn), mạch điện ---------- */
const K = 9e9, CM = 0.01;
const kDe = (q) => { const [k] = so(q.q, "Lấy k = # Nm²/C²"); assert.equal(k, K, "k = 9 · 10⁹ Nm²/C² (viết như sách)"); return k; };
// giá trị ghi trong đề: “ℰ = 18 V”, “r = 1 Ω”, “R₁ = 5 Ω” → { ℰ: 18, r: 1, R₁: 5 }
const giaTri = (s) => { const o = {}; [...String(s).matchAll(new RegExp("(ℰ|r|R[₁₂₃₄]) = (" + NUM + ") (?:V|Ω)", "gu"))].forEach((m) => { assert.ok(!(m[1] in o), "giá trị " + m[1] + " ghi hai lần"); o[m[1]] = val(m[2]); }); return o; };
/* Giải mạch một chiều (phương pháp điện thế nút): nút 0 là cực âm của nguồn (gốc điện thế). Phần tử: điện trở { loai: "R", a, b, R },
   nguồn { loai: "E", am, duong, E, r }, ampe kế { loai: "A", a, b } (điện trở bằng 0: ẩn là dòng điện qua nó), vôn kế (điện trở rất lớn:
   không có dòng điện, không đưa vào phương trình). Trả về điện thế các nút và dòng điện qua nguồn, ampe kế (chiều từ am/a sang duong/b
   bên trong phần tử). */
const giaiMach = (soNut, pt) => {
  const Rs = pt.filter((e) => e.loai === "R"), Ns = pt.filter((e) => e.loai === "E" || e.loai === "A"), n = soNut - 1 + Ns.length;
  const A = Array.from({ length: n }, () => new Array(n + 1).fill(0)), iV = (k) => k - 1;
  Rs.forEach((e) => { const g = 1 / e.R; [[e.a, e.b], [e.b, e.a]].forEach(([u, w]) => { if (u === 0) return; A[iV(u)][iV(u)] += g; if (w !== 0) A[iV(u)][iV(w)] -= g; }); });
  Ns.forEach((e, j) => {
    const c = soNut - 1 + j, p = e.loai === "E" ? e.duong : e.b, m = e.loai === "E" ? e.am : e.a;
    if (p !== 0) A[iV(p)][c] -= 1; if (m !== 0) A[iV(m)][c] += 1;          // dòng I_j đi vào nút p, ra khỏi nút m
    if (p !== 0) A[c][iV(p)] += 1; if (m !== 0) A[c][iV(m)] -= 1;          // V_p − V_m + r · I_j = ℰ (ampe kế: 0)
    if (e.loai === "E") { A[c][c] += e.r; A[c][n] = e.E; }
  });
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k;
    [A[i], A[p]] = [A[p], A[i]]; assert.ok(Math.abs(A[i][i]) > 1e-12, "mạch không giải được (nhánh hở hay nối tắt nguồn)");
    for (let k = 0; k < n; k++) if (k !== i) { const f = A[k][i] / A[i][i]; if (f) for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j]; }
  }
  const x = A.map((r, i) => r[n] / r[i]);
  return { V: [0].concat(x.slice(0, soNut - 1)), I: new Map(Ns.map((e, j) => [e, x[soNut - 1 + j]])) };
};
/* Mạch điện vẽ trong hình: dây nối là đoạn ink nét 2, nằm ngang hay dọc; điện trở là hình chữ nhật không tô, tên “R₁”… ở gần giữa hình;
   nguồn là hai vạch dọc song song cách nhau dưới 12 và cùng trung điểm: vạch dài (cực dương) nét 2, vạch ngắn (cực âm) nét 5, tên “ℰ”
   hay “ℰ, r” ở ngay trên; ampe kế, vôn kế là hình tròn bán kính 12 không tô có chữ A, V ở giữa; chỗ rẽ nhánh (đầu một dây nằm giữa dây
   khác) có chấm ink bán kính 3, chấm nào cũng ở chỗ rẽ nhánh. Mỗi đầu linh kiện chạm đầu ít nhất một dây; đầu dây nào cũng nối với
   linh kiện hay dây khác; không dây nào đi qua linh kiện. Giá trị đọc từ đề (gt: { ℰ, r, R₁… }). Trả về hàm đọc dòng điện, hiệu điện thế
   của từng linh kiện, số chỉ của ampe kế, vôn kế, và them(tên, R, nối song song với linh kiện) để giải lại mạch có thêm một điện trở. */
const docMach = (svg, at, gt) => {
  const L = tags(svg, "line").filter((l) => l.stroke === "ink"), T = texts(svg), P = (x, y) => [+x, +y];
  assert.equal(tags(svg, "line").length, L.length, at + ": mọi đoạn thẳng là dây nối hay vạch của nguồn (ink)");
  const am = L.filter((l) => l["stroke-width"] === "5"); assert.equal(am.length, 1, at + ": một nguồn (vạch cực âm nét 5)");
  const la = am[0], xa = +la.x1, ya = (+la.y1 + +la.y2) / 2, dai = (l) => dist(P(l.x1, l.y1), P(l.x2, l.y2));
  assert.ok(la.x1 === la.x2, at + ": vạch cực âm dọc");
  const ld = L.filter((l) => l !== la && l.x1 === l.x2 && Math.abs(+l.x1 - xa) <= 12 && Math.abs((+l.y1 + +l.y2) / 2 - ya) < 0.01 && dai(l) >= dai(la) + 8);
  assert.equal(ld.length, 1, at + ": vạch cực dương dài hơn, sát vạch cực âm, cùng trung điểm"); assert.equal(ld[0]["stroke-width"], "2", at + ": vạch cực dương nét 2");
  const day = L.filter((l) => l !== la && l !== ld[0]);
  day.forEach((l) => { assert.equal(l["stroke-width"], "2", at + ": dây nối nét 2"); assert.ok(l.x1 === l.x2 || l.y1 === l.y2, at + ": dây nối nằm ngang hay dọc"); });
  // linh kiện và hai đầu của nó
  const lk = [{ loai: "E", ten: "ℰ", dau: [P(xa, ya), P(ld[0].x1, ya)] }];   // dau[0]: cực âm, dau[1]: cực dương
  const nhanR = T.filter((t) => /^R[₁₂₃₄]$/.test(t.t));
  tags(svg, "rect").forEach((r) => {
    assert.ok(r.fill === "none" && r.stroke === "ink", at + ": điện trở là hình chữ nhật không tô, viền ink");
    const x = +r.x, y = +r.y, w = +r.width, h = +r.height, tam = [x + w / 2, y + h / 2];
    const t = nhanR.filter((u) => dist([u.at[0], u.at[1] - 5], tam) < 34); assert.equal(t.length, 1, at + ": điện trở ở (" + tam + ") cần đúng một tên ở gần");
    lk.push({ loai: "R", ten: t[0].t, khung: [x, y, x + w, y + h], dau: w > h ? [[x, y + h / 2], [x + w, y + h / 2]] : [[x + w / 2, y], [x + w / 2, y + h]] });
  });
  assert.equal(new Set(lk.filter((e) => e.loai === "R").map((e) => e.ten)).size, nhanR.length, at + ": mỗi tên điện trở gắn với đúng một hình");
  const cham = [];
  tags(svg, "circle").forEach((c) => {
    const p = P(c.cx, c.cy), r = +c.r;
    if (r === 3) { assert.equal(c.fill, "ink", at + ": chấm rẽ nhánh tô ink"); cham.push(p); return; }
    assert.ok(r === 12 && c.fill === "none" && c.stroke === "ink", at + ": ampe kế, vôn kế là hình tròn bán kính 12 không tô");
    const t = T.filter((u) => /^[AV]$/.test(u.t) && dist([u.at[0], u.at[1] - 5], p) < 3); assert.equal(t.length, 1, at + ": giữa hình tròn có chữ A hay V");
    const ngang = [[p[0] - r, p[1]], [p[0] + r, p[1]]], doc = [[p[0], p[1] - r], [p[0], p[1] + r]];
    const cham_ = (d) => d.every((q) => day.some((l) => same(q, P(l.x1, l.y1), 0.01) || same(q, P(l.x2, l.y2), 0.01)));
    assert.ok(cham_(ngang) !== cham_(doc), at + ": " + t[0].t + " nối với dây ở hai đầu ngang hay hai đầu dọc");
    lk.push({ loai: t[0].t, ten: t[0].t, khung: [p[0] - r, p[1] - r, p[0] + r, p[1] + r], dau: cham_(ngang) ? ngang : doc });
  });
  // nút: gộp đầu dây trùng nhau, đầu dây nằm giữa dây khác (rẽ nhánh), đầu linh kiện trùng đầu dây
  const diem = [], cha = [], tim_ = (i) => (cha[i] === i ? i : (cha[i] = tim_(cha[i]))), hop = (i, j) => { cha[tim_(i)] = tim_(j); };
  const them_ = (p) => { diem.push(p); cha.push(cha.length); return diem.length - 1; };
  const dd = day.map((l) => [them_(P(l.x1, l.y1)), them_(P(l.x2, l.y2))]);
  dd.forEach(([i, j]) => hop(i, j));
  const nhanh = [];
  diem.forEach((p, i) => diem.forEach((q, j) => { if (j > i && same(p, q, 0.01)) hop(i, j); }));
  diem.forEach((p, i) => day.forEach((l, k) => { const a = P(l.x1, l.y1), b = P(l.x2, l.y2); if (!same(p, a, 0.01) && !same(p, b, 0.01) && denDoan(p, a, b) < 0.01) { hop(i, dd[k][0]); nhanh.push(p); } }));
  nhanh.forEach((p) => assert.ok(cham.some((c) => same(c, p, 0.01)), at + ": chỗ rẽ nhánh (" + p + ") có chấm"));
  cham.forEach((c) => assert.ok(nhanh.some((p) => same(c, p, 0.01)), at + ": chấm (" + c + ") ở chỗ rẽ nhánh"));
  const nutCua = (p) => { const i = diem.findIndex((q) => same(p, q, 0.01)); assert.ok(i >= 0, at + ": đầu linh kiện (" + p + ") chạm đầu một dây"); return tim_(i); };
  lk.forEach((e) => { e.nut = e.dau.map(nutCua); assert.notEqual(e.nut[0], e.nut[1], at + ": " + e.ten + " bị nối tắt"); });
  // đầu dây nào cũng nối với linh kiện hay dây khác; dây không đi qua linh kiện
  diem.forEach((p, i) => assert.ok(lk.some((e) => e.dau.some((q) => same(p, q, 0.01))) || diem.some((q, j) => j !== i && same(p, q, 0.01)) || nhanh.some((q) => same(p, q, 0.01)) ||
    day.some((l) => !same(p, P(l.x1, l.y1), 0.01) && !same(p, P(l.x2, l.y2), 0.01) && denDoan(p, P(l.x1, l.y1), P(l.x2, l.y2)) < 0.01), at + ": đầu dây (" + p + ") để hở"));
  day.forEach((l) => lk.filter((e) => e.khung).forEach((e) => { const [x0, y0, x1, y1] = e.khung, a = P(l.x1, l.y1), b = P(l.x2, l.y2), g = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (let s = 0; s <= 20; s++) { const p = [a[0] + ((b[0] - a[0]) * s) / 20, a[1] + ((b[1] - a[1]) * s) / 20]; assert.ok(!(p[0] > x0 + 0.5 && p[0] < x1 - 0.5 && p[1] > y0 + 0.5 && p[1] < y1 - 0.5), at + ": dây (" + g + ") đi qua " + e.ten); } }));
  assert.ok(T.some((t) => /^ℰ(?:, r)?$/.test(t.t) && Math.abs(t.at[0] - (xa + +ld[0].x1) / 2) < 3 && t.at[1] < ya - 10), at + ": tên nguồn ở ngay trên nguồn");
  // đánh số nút: cực âm của nguồn là nút 0
  const goc = [...new Set(lk.flatMap((e) => e.nut))], nguon = lk[0], so_ = new Map([[nguon.nut[0], 0]]);
  goc.filter((g) => g !== nguon.nut[0]).forEach((g) => so_.set(g, so_.size));
  const giai = (ds) => {
    const pt = ds.filter((e) => e.loai !== "V").map((e) => (e.loai === "E" ? { loai: "E", am: so_.get(e.nut[0]), duong: so_.get(e.nut[1]), E: gt["ℰ"], r: gt.r || 0, ten: e.ten }
      : e.loai === "A" ? { loai: "A", a: so_.get(e.nut[0]), b: so_.get(e.nut[1]), ten: e.ten } : { loai: "R", a: so_.get(e.nut[0]), b: so_.get(e.nut[1]), R: e.R, ten: e.ten }));
    pt.filter((e) => e.loai === "R").forEach((e) => assert.ok(e.R > 0, at + ": đề cho giá trị của " + e.ten));
    const kq = giaiMach(so_.size, pt), V = (e) => kq.V[so_.get(e.nut[1])] - kq.V[so_.get(e.nut[0])], tim = (t) => { const e = ds.find((x) => x.ten === t); assert.ok(e, at + ": không có " + t); return e; };
    return {
      U: (t) => Math.abs(V(tim(t))),
      I: (t) => { const e = tim(t), p = pt.find((x) => x.ten === t); return e.loai === "R" ? Math.abs(V(e)) / e.R : e.loai === "V" ? 0 : Math.abs(kq.I.get(p)); },
      doc: (t) => { const e = tim(t); return e.loai === "V" ? Math.abs(V(e)) : Math.abs(kq.I.get(pt.find((x) => x.ten === t))); },
      them: (t, R, song) => giai(ds.concat([{ loai: "R", ten: t, R, nut: tim(song).nut }])),
    };
  };
  lk.filter((e) => e.loai === "R").forEach((e) => { e.R = gt[e.ten]; });
  assert.ok(gt["ℰ"] > 0, at + ": đề cho suất điện động");
  chuHinh(svg, at);
  return giai(lk);
};

/* ---------- hoá học: công thức, phương trình ---------- */
// "Fe₂(SO₄)₃" → { Fe: 2, S: 3, O: 12 }; công thức cấu tạo thu gọn (“CH₃–C≡CAg”) bỏ các gạch liên kết trước khi đếm
const congThuc = (f0) => {
  const f = String(f0).replace(/[–=≡]/g, ""); let i = 0;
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
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Cl: 35.5, K: 39, Mn: 55, Cu: 64, Br: 80, Ag: 108 };
const KL = (f, nt = NTK) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in nt, "thiếu nguyên tử khối của " + e + " (" + f + ")"); return s + nt[e] * c; }, 0);
// chất trong phương trình: hệ số, công thức (có thể là công thức cấu tạo thu gọn với –, =, ≡; R là gốc hydrocarbon)
const CHAT = "(?:\\d+)?(?:[A-Z][a-z]?|\\()[A-Za-z₀-₉()–=≡]*";
const PT = new RegExp(`(?<![\\p{L}\\p{N}₀-₉–=≡])${CHAT}(?: \\+ ${CHAT})* (?:→|⇌) ${CHAT}(?: \\+ ${CHAT})*`, "gu");
const loai = (t) => { const m = /^(\d*)(.+)$/u.exec(t.trim()); assert.ok(m, "không đọc được chất " + t); return { k: m[1] ? +m[1] : 1, f: m[2] }; };
const tach = (pt) => pt.split(/ (?:→|⇌) /).map((v) => v.split(" + ").map(loai));
const demVe = (ve) => { const o = {}; ve.forEach((s) => Object.entries(congThuc(s.f)).forEach(([e, c]) => (o[e] = (o[e] || 0) + s.k * c))); return o; };
const canBang = (pt) => { const [a, b] = tach(pt).map(demVe); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((e) => a[e] === b[e]); };
const ptTrong = (q) => [...new Set([q.q, q.x].concat(q.o || [], (q.rubric || []).map((c) => c.c)).join(" | ").match(PT) || [])];
const ptCo = (q, ...chat) => { const p = ptTrong(q).filter((s) => chat.every((c) => tach(s).flat().some((v) => v.f === c))); assert.ok(p.length >= 1, "đề hoặc lời giải có phương trình chứa " + chat.join(", ")); assert.ok(p.every((s) => s === p[0]), "các phương trình chứa " + chat.join(", ") + " giống nhau"); return p[0]; };
const heSo = (pt, f) => { const c = tach(pt).flat().filter((v) => v.f === f); assert.equal(c.length, 1, f + " có đúng một lần trong " + pt); return c[0].k; };
// nguyên tử khối đề cho: “Cho H = 1, C = 12, O = 16.” (kết thúc bằng dấu chấm hay chấm phẩy); phải đúng bảng nguyên tử khối
const ntDe = (q) => { const m = /(?:^|[.;?] )Cho ((?:[A-Z][a-z]? = \d+(?:,\d+)?)(?:, [A-Z][a-z]? = \d+(?:,\d+)?)*)[.;]/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {};
  [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const VM = 24.79;
// số mol O₂ đốt cháy hoàn toàn 1 mol CₓHᵧOz
const oxiCan = (f) => { const c = congThuc(f); return (c.C || 0) + (c.H || 0) / 4 - (c.O || 0) / 2; };

/* ---------- hoá hữu cơ: đọc công thức cấu tạo, tên thay thế, đồng phân ----------
   Phân tử: nguyên tử { el, h } (h: số H gắn vào), liên kết { a, b, k } (k: bậc). Công thức cấu tạo thu gọn viết trên một dòng như sách:
   các nhóm ngăn bởi “–”, “=”, “≡”; nhánh trong ngoặc ngay sau nguyên tử (“CH(CH₃)”, “C(CH₃)₂”, “CH(OH)”) hay trước nguyên tử ở đầu mạch
   (“(CH₃)₂CH–”); halogen, nhóm OH viết liền sau nguyên tử C (“CH₂Cl”, “CBr”, “CCl₃”, “CH₂OH”) hay thành nhóm riêng (“CH₂–Br”, “CH₂–OH”); “HC≡” là CH viết H trước;
   “C₂H₅” là nhóm ethyl. Hoá trị: C 4, N 3, O 2, halogen 1. */
const HOA_TRI = { C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, I: 1 };
const HAL = { F: "fluoro", Cl: "chloro", Br: "bromo", I: "iodo" };
const GOC = ["", "meth", "eth", "prop", "but", "pent", "hex", "hept", "oct"];
const NHAN = ["", "", "di", "tri", "tetra"];
const soDuoi = (s) => (s ? +[...s].map((c) => SUB.indexOf(c)).join("") : 1);
const docCT = (s0, kiem = true) => {
  const s = s0 === "HCHO" ? "H₂C=O" : s0;
  const at = [], lk = [], them = (el, h) => (at.push({ el, h }), at.length - 1), noi = (a, b, k) => lk.push({ a, b, k });
  let i = 0, noiSau = null;
  const nhanh = () => { // “(…)” rồi chỉ số: trả về mảng gốc của các nhánh (mỗi lần lặp là một nhánh mới)
    assert.equal(s[i], "("); let d = 0, j = i;
    for (; j < s.length; j++) { if (s[j] === "(") d++; if (s[j] === ")" && --d === 0) break; }
    const trong = s.slice(i + 1, j); i = j + 1; let k = ""; while (i < s.length && SUB.includes(s[i])) k += s[i++];
    return Array.from({ length: soDuoi(k) }, () => mach(trong));
  };
  const mach = (t) => { // mạch con viết riêng (nhánh): trả về chỉ số nguyên tử đầu
    if (t === "C₂H₅") { const a = them("C", 2), b = them("C", 3); noi(a, b, 1); return a; }
    const sub = docCT(t, false), lech = at.length; sub.at.forEach((x) => at.push(x)); sub.lk.forEach((x) => lk.push({ a: x.a + lech, b: x.b + lech, k: x.k })); return lech;
  };
  const nhom = () => { // một nhóm của mạch chính
    const truoc = []; while (s[i] === "(") truoc.push(...nhanh());
    let c, m = /^H([₀-₉]*)C(?![a-z₀-₉])/.exec(s.slice(i));
    if (m) { i += m[0].length; c = them("C", soDuoi(m[1])); }
    else if (s.startsWith("C₂H₅", i) && !/^[A-Z(]/.test(s.slice(i + 4))) { i += 4; c = them("C", 2); noi(c, them("C", 3), 1); }
    else {
      m = /^([A-Z][a-z]?)(?:H([₀-₉]*))?/.exec(s.slice(i)); assert.ok(m && m[1] in HOA_TRI, "không đọc được nhóm ở “" + s.slice(i) + "” trong " + s);
      i += m[0].length; c = them(m[1], m[0].includes("H") ? soDuoi(m[2]) : 0);
    }
    truoc.forEach((g) => noi(c, g, 1));
    if (at[c].el === "C") for (;;) {
      const x = /^(Cl|Br|F|I|OH)([₀-₉]*)/.exec(s.slice(i));
      if (x) { i += x[0].length; for (let k = 0; k < soDuoi(x[2]); k++) noi(c, x[1] === "OH" ? them("O", 1) : them(x[1], 0), 1); continue; }
      // nhóm viết liền sau carbon: COOH, COO– (ester: mạch sau nối vào O), CHO, CO (=O)
      if (s.startsWith("OOH", i)) { i += 3; noi(c, them("O", 0), 2); noi(c, them("O", 1), 1); continue; }
      if (s.startsWith("OO–", i)) { i += 2; noi(c, them("O", 0), 2); noiSau = them("O", 0); noi(c, noiSau, 1); continue; }
      if (s[i] === "O" && !/^O[HO₀-₉a-z]/.test(s.slice(i))) { i += 1; noi(c, them("O", 0), 2); continue; }
      if (s[i] === "(") { nhanh().forEach((g) => noi(c, g, 1)); continue; }
      break;
    }
    return c;
  };
  let truoc = nhom(); if (noiSau !== null) { truoc = noiSau; noiSau = null; }
  while (i < s.length) {
    const k = { "–": 1, "=": 2, "≡": 3 }[s[i]]; assert.ok(k, "thiếu liên kết ở “" + s.slice(i) + "” trong " + s); i++;
    const c = nhom(); noi(truoc, c, k); truoc = noiSau !== null ? noiSau : c; noiSau = null;
  }
  if (kiem) at.forEach((a, n) => { const v = a.h + lk.filter((l) => l.a === n || l.b === n).reduce((t, l) => t + l.k, 0); assert.equal(v, HOA_TRI[a.el], "hoá trị của " + a.el + " trong " + s); });
  return { at, lk };
};
// công thức cấu tạo thu gọn trong một đoạn chữ (có gạch liên kết, hay bắt đầu bằng nhánh như “(CH₃)₃CCl”; bỏ ngoặc bao ngoài: “propyne (CH₃–C≡CH)”;
// không lấy mắt xích, phần mạch có gạch liên kết ở đầu hay cuối: “–CH₂–CH(CH₃)–”)
const ctTrong = (s) => [...String(s).matchAll(/(?<![\p{L}₀-₉–=≡])(?:[A-Z(][A-Za-z₀-₉()]*(?:[–=≡][A-Z(][A-Za-z₀-₉()]*)+|\((?:CH₃|C₂H₅)\)[₂₃]C[A-Za-z₀-₉()]*)(?![–=≡A-Za-z₀-₉()])/gu)].map((m) => {
  let f = m[0]; const dem = (c) => f.split(c).length - 1;
  while (f.endsWith(")") && dem(")") > dem("(")) f = f.slice(0, -1);
  while (f.startsWith("(") && dem("(") > dem(")")) f = f.slice(1);
  return f.replace(/^\(([^()]*(?:\([^()]*\)[^()]*)*)\)$/, "$1"); });
// công thức phân tử: { C, H, Cl… }; viết theo thứ tự C, H, rồi nguyên tố khác
const ctPhanTu = (p) => { const o = {}; p.at.forEach((a) => { o[a.el] = (o[a.el] || 0) + 1; if (a.h) o.H = (o.H || 0) + a.h; }); return o; };
const viet = (o) => ["C", "H", "N", "O", "F", "Cl", "Br", "I"].filter((e) => o[e]).map((e) => e + (o[e] > 1 ? [...String(o[e])].map((d) => SUB[+d]).join("") : "")).join("");
const keCua = (p, n) => p.lk.filter((l) => l.a === n || l.b === n).map((l) => ({ v: l.a === n ? l.b : l.a, k: l.k }));
const cacbon = (p) => p.at.map((a, n) => n).filter((n) => p.at[n].el === "C");
const sao = (p) => ({ at: p.at.map((a) => ({ ...a })), lk: p.lk.map((l) => ({ ...l })) });
const boNguyenTu = (p, x) => ({ at: p.at.filter((_, u) => u !== x), lk: p.lk.filter((l) => l.a !== x && l.b !== x).map((l) => ({ a: l.a - (l.a > x), b: l.b - (l.b > x), k: l.k })) });
// dạng chuẩn của phân tử (mạch hở: cây): chuỗi nhỏ nhất khi lấy mỗi nguyên tử làm gốc; hai công thức cùng dạng chuẩn là một chất
const nhanhChuan = (p, u, t) => "(" + p.at[u].el + p.at[u].h + keCua(p, u).filter((e) => e.v !== t).map((e) => e.k + nhanhChuan(p, e.v, u)).sort().join("") + ")";
const chuan = (p) => { assert.equal(p.lk.length, p.at.length - 1, "chỉ xét phân tử mạch hở"); let m = null; p.at.forEach((_, u) => { const s = nhanhChuan(p, u, -1); if (m === null || s < m) m = s; }); return m; };
const cungChat = (a, b) => chuan(a) === chuan(b);
// mạch đơn giản giữa hai carbon (cây: duy nhất)
const duong = (p, a, b) => { const tim = (u, tr, d) => { if (u === b) return d; for (const { v } of keCua(p, u)) if (v !== tr && p.at[v].el === "C") { const r = tim(v, u, d.concat(v)); if (r) return r; } return null; }; return tim(a, -1, [a]); };
// gốc alkyl gắn vào mạch chính: chỉ methyl, ethyl (đủ cho các chất của kho)
const tenGoc = (p, u, tr) => { const ds = []; const di = (x, t) => { ds.push(x); keCua(p, x).forEach(({ v }) => v !== t && p.at[v].el === "C" && di(v, x)); }; di(u, tr);
  return ds.length === 1 ? "methyl" : ds.length === 2 && p.at[ds[1]].h === 3 ? "ethyl" : null; };
/* Tên thay thế (Hoá học 11, Bài 15, 16, 19): mạch chính dài nhất (alkene, alkyne: chứa liên kết bội; cùng độ dài thì nhiều nhánh hơn), đánh
   số từ đầu gần liên kết bội hơn, rồi gần nhánh (halogen là nhánh) hơn, rồi nhánh đứng trước theo chữ cái được số nhỏ hơn; tên nhánh xếp
   theo chữ cái (không tính di, tri); mạch chính từ 3 carbon trở xuống không ghi số chỉ vị trí liên kết bội (propene, propyne). */
const tenThayThe = (p) => {
  const C = cacbon(p), boi = p.lk.filter((l) => l.k > 1);
  assert.ok(boi.length <= 1 && p.at.every((a) => a.el === "C" || a.el in HAL), "chỉ gọi tên hydrocarbon, dẫn xuất halogen có nhiều nhất một liên kết bội");
  let tot = null;
  const nhoHon = (x, y) => { for (let k = 0; k < Math.max(x.length, y.length); k++) if (x[k] !== y[k]) return (x[k] === undefined ? -1 : x[k]) < (y[k] === undefined ? -1 : y[k]); return false; };
  C.forEach((a) => C.forEach((b) => {
    const ch = duong(p, a, b); if (!ch) return;
    if (boi.length && !(ch.includes(boi[0].a) && ch.includes(boi[0].b))) return;
    const nh = []; ch.forEach((u, k) => keCua(p, u).forEach(({ v }) => { if (ch.includes(v)) return; nh.push({ vt: k + 1, ten: p.at[v].el === "C" ? tenGoc(p, v, u) : HAL[p.at[v].el] }); }));
    if (nh.some((x) => !x.ten)) return; // nhánh lớn hơn ethyl: mạch này không phải mạch chính
    const vtBoi = boi.length ? Math.min(ch.indexOf(boi[0].a), ch.indexOf(boi[0].b)) + 1 : 0;
    const theoChu = [...nh].sort((x, y) => (x.ten < y.ten ? -1 : x.ten > y.ten ? 1 : x.vt - y.vt)).map((x) => x.vt);
    const khoa = [-ch.length, -nh.length, vtBoi, ...nh.map((x) => x.vt).sort((x, y) => x - y), ...theoChu];
    if (!tot || nhoHon(khoa, tot.khoa)) tot = { khoa, ch, nh, vtBoi };
  }));
  assert.ok(tot, "không tìm được mạch chính");
  const nhom = {}; tot.nh.forEach((x) => (nhom[x.ten] = (nhom[x.ten] || []).concat(x.vt)));
  const dau = Object.keys(nhom).sort().map((t) => nhom[t].sort((x, y) => x - y).join(",") + "-" + NHAN[nhom[t].length] + t).join("-");
  const n = tot.ch.length, k = boi.length ? boi[0].k : 1;
  return dau + GOC[n] + (k === 1 ? "ane" : (n <= 3 ? "" : "-" + tot.vtBoi + "-") + (k === 2 ? "ene" : "yne"));
};
/* Liệt kê đồng phân cấu tạo mạch hở: mọi khung carbon (cây, mỗi carbon nối tối đa 4 carbon), rồi đặt liên kết bội. */
const khungC = (n) => {
  const dang = (ke) => { const f = (u, t) => "(" + ke[u].filter((v) => v !== t).map((v) => f(v, u)).sort().join("") + ")"; let m = null; ke.forEach((_, u) => { const s = f(u, -1); if (m === null || s < m) m = s; }); return m; };
  let ds = new Map([["()", [[]]]]);
  for (let k = 1; k < n; k++) {
    const moi = new Map();
    ds.forEach((ke) => ke.forEach((_, u) => { if (ke[u].length >= 4) return; const k2 = ke.map((x) => x.slice()).concat([[u]]); k2[u].push(k2.length - 1); const s = dang(k2); if (!moi.has(s)) moi.set(s, k2); }));
    ds = moi;
  }
  return [...ds.values()];
};
const tuKhung = (ke, boi) => { const lk = []; ke.forEach((vs, u) => vs.forEach((v) => { if (u < v) lk.push({ a: u, b: v, k: boi && ((boi[0] === u && boi[1] === v) || (boi[0] === v && boi[1] === u)) ? boi[2] : 1 }); }));
  return { at: ke.map((_, u) => ({ el: "C", h: 4 - lk.filter((l) => l.a === u || l.b === u).reduce((t, l) => t + l.k, 0) })), lk }; };
// loai: "ane" | "ene" | "yne"
const cauTao = (n, loai_) => {
  const ra = new Map();
  khungC(n).forEach((ke) => {
    if (loai_ === "ane") { const p = tuKhung(ke); ra.set(chuan(p), p); return; }
    ke.forEach((vs, u) => vs.forEach((v) => { if (u > v) return; const p = tuKhung(ke, [u, v, loai_ === "ene" ? 2 : 3]); if (p.at.every((a) => a.h >= 0)) ra.set(chuan(p), p); }));
  });
  return [...ra.values()];
};
// thay một nguyên tử H (gắn vào carbon) bằng X: mọi sản phẩm khác nhau
const theMot = (p, X) => { const ra = new Map(); p.at.forEach((a, u) => { if (a.el !== "C" || a.h < 1) return; const q = sao(p); q.at[u].h--; q.at.push({ el: X, h: 0 }); q.lk.push({ a: u, b: q.at.length - 1, k: 1 }); ra.set(chuan(q), q); }); return [...ra.values()]; };
const motHal = (p) => { const x = p.at.map((_, u) => u).filter((u) => p.at[u].el in HAL); assert.equal(x.length, 1, "dẫn xuất có một nguyên tử halogen"); return x[0]; };
// đun với dung dịch kiềm: nguyên tử halogen bị thay bằng nhóm OH
const thuyPhan = (p) => { const q = sao(p); q.at[motHal(p)] = { el: "O", h: 1 }; return q; };
// đun với NaOH trong ethanol: tách halogen cùng một nguyên tử H của carbon bên cạnh; mọi alkene khác nhau tạo được
const tachHX = (p) => {
  const x = motHal(p), c = keCua(p, x)[0].v, ra = new Map();
  keCua(p, c).filter(({ v, k }) => p.at[v].el === "C" && p.at[v].h >= 1 && k === 1).forEach(({ v }) => {
    const q = sao(p); q.at[v].h--; q.lk.find((l) => (l.a === c && l.b === v) || (l.a === v && l.b === c)).k++;
    const r = boNguyenTu(q, x); ra.set(chuan(r), r);
  });
  return [...ra.values()];
};
// quy tắc Zaitsev: sản phẩm chính là alkene mà hai carbon của liên kết đôi mang ít nguyên tử H nhất (liên kết đôi ở carbon bậc cao hơn)
const zaitsev = (ds) => { const hDoi = (p) => { const l = p.lk.find((l) => l.k === 2); return p.at[l.a].h + p.at[l.b].h; }; const m = Math.min(...ds.map(hDoi)), tot = ds.filter((p) => hDoi(p) === m);
  assert.equal(tot.length, 1, "quy tắc Zaitsev cho một sản phẩm chính"); return tot[0]; };
// quy tắc Markovnikov: cộng HX vào liên kết bội, nguyên tử H vào carbon có nhiều H hơn, X vào carbon còn lại
const congHX = (p, X) => { const q = sao(p), l = q.lk.find((l) => l.k > 1); assert.ok(l, "có liên kết bội"); assert.notEqual(q.at[l.a].h, q.at[l.b].h, "hai carbon của liên kết bội có số H khác nhau");
  const [nhanH, nhanX] = q.at[l.a].h > q.at[l.b].h ? [l.a, l.b] : [l.b, l.a]; q.at[nhanH].h++; l.k--; q.at.push({ el: X, h: 0 }); q.lk.push({ a: nhanX, b: q.at.length - 1, k: 1 }); return q; };
// đồng phân hình học: mỗi carbon của liên kết đôi C=C gắn với hai nguyên tử hay nhóm nguyên tử khác nhau (H là một nhóm)
const coHinhHoc = (p) => p.lk.filter((l) => l.k === 2 && p.at[l.a].el === "C" && p.at[l.b].el === "C").some((l) => [[l.a, l.b], [l.b, l.a]].every(([u, w]) => {
  const nh = keCua(p, u).filter((e) => e.v !== w); if (nh.length + p.at[u].h !== 2 || p.at[u].h === 2) return false;
  return p.at[u].h === 1 || nhanhChuan(p, nh[0].v, u) !== nhanhChuan(p, nh[1].v, u);
}));
const soPi = (p) => sum(p.lk.map((l) => l.k - 1));
// loại hydrocarbon mạch hở: "ane", "ene" (một liên kết đôi), "yne" (một liên kết ba), "khác"
const loaiHC = (p) => { if (!p.at.every((a) => a.el === "C")) return "khác"; const d = p.lk.filter((l) => l.k === 2).length, b = p.lk.filter((l) => l.k === 3).length;
  return d + b === 0 ? "ane" : d === 1 && b === 0 ? "ene" : d === 0 && b === 1 ? "yne" : "khác"; };
// lựa chọn là công thức cấu tạo của đúng chất p
const chonCT = (q, p) => { const ds = q.o.filter((o) => cungChat(docCT(o), p)); assert.equal(ds.length, 1, "đúng một lựa chọn là chất tính được"); return ds[0]; };
// tên → chất: mọi alkane, alkene, alkyne mạch hở 1–6 carbon (tên tính bằng tenThayThe; methylpropene là tên trong bảng của sách)
const THEO_TEN = new Map();
for (let n = 1; n <= 6; n++) ["ane", "ene", "yne"].forEach((l) => { if (l !== "ane" && n < 2) return; cauTao(n, l).forEach((p) => { const t = tenThayThe(p); assert.ok(!THEO_TEN.has(t), "hai chất cùng tên " + t); THEO_TEN.set(t, p); }); });
THEO_TEN.set("methylpropene", THEO_TEN.get("2-methylpropene"));
const theoTen = (t) => { assert.ok(THEO_TEN.has(t), "chưa có chất tên " + t); return THEO_TEN.get(t); };
// tên tạo từ phần nền và đuôi: “propane” → C₃H₈
const ctTen = (t) => { const m = /^(meth|eth|prop|but|pent|hex|hept|oct)(ane|ene|yne)$/.exec(t); assert.ok(m, "tên mạch không nhánh " + t); const n = GOC.indexOf(m[1]); return viet({ C: n, H: 2 * n + { ane: 2, ene: 0, yne: -2 }[m[2]] }); };

/* Công thức cấu tạo vẽ trong hình: mỗi nhóm là một chữ (CH₃, CH₂, CH, C, Cl, Br, I, F); liên kết là các đoạn ink nối hai nhóm (đầu đoạn
   chạm hộp chữ của nhóm), các đoạn song song nối cùng hai nhóm là liên kết đôi, ba. Trả về phân tử { at, lk } như docCT (kiểm hoá trị). */
const docCauTao = (svg, at) => {
  const T = texts(svg);
  const nhom = T.map((t) => { const m = /^(C|O)(?:H([₂₃]?))?$|^(Cl|Br|I|F)$/.exec(t.t); assert.ok(m, at + ": không đọc được nhóm " + t.t); const w = [...t.t].filter((c) => !SUB.includes(c)).length * 8.6 + [...t.t].filter((c) => SUB.includes(c)).length * 5;
    return { el: m[1] || m[3], h: m[1] ? (t.t.includes("H") ? (m[2] ? SUB.indexOf(m[2]) : 1) : 0) : 0, x: t.at[0], y: t.at[1] - 5, w: w / 2 + 3, t: t.t }; });
  assert.ok(nhom.length >= 2, at + ": có các nhóm nguyên tử");
  const cham = (p) => { const g = nhom.map((n, i) => [Math.max(Math.abs(p[0] - n.x) - n.w, 0) + Math.max(Math.abs(p[1] - n.y) - 11, 0), i]).sort((a, b) => a[0] - b[0]); assert.ok(g[0][0] < 2.5, at + ": đầu liên kết (" + p + ") không chạm nhóm nào"); return g[0][1]; };
  const dem = new Map();
  tags(svg, "line").filter((l) => l.stroke === "ink").map(ends).forEach(([a, b]) => { const i = cham(a), j = cham(b); assert.notEqual(i, j, at + ": liên kết nối một nhóm với chính nó"); const k = Math.min(i, j) + "-" + Math.max(i, j); dem.set(k, (dem.get(k) || 0) + 1); });
  const lk = [...dem].map(([k, v]) => { const [a, b] = k.split("-").map(Number); assert.ok(v <= 3, at + ": liên kết quá bậc ba"); return { a, b, k: v }; });
  const p = { at: nhom.map((n) => ({ el: n.el, h: n.h })), lk };
  p.at.forEach((a, n) => { const v = a.h + lk.filter((l) => l.a === n || l.b === n).reduce((t, l) => t + l.k, 0); assert.equal(v, HOA_TRI[a.el], at + ": hoá trị của nhóm " + nhom[n].t); });
  chuHinh(svg, at);
  return p;
};
/* Vòng benzene: sáu cạnh (đoạn ink) nối sáu đỉnh thành một lục giác đều; liên kết đôi là đoạn ngắn hơn song song với một cạnh, ở phía trong
   vòng (đúng ba, xen kẽ); nhóm thế: đoạn đi từ một đỉnh ra ngoài tới một chữ. Trả về các nhóm thế theo số thứ tự đỉnh quanh vòng. */
const docBenzene = (svg, at) => {
  const D = tags(svg, "line").filter((l) => l.stroke === "ink").map(ends), dinh = [];
  const id = (p) => { let k = dinh.findIndex((q) => same(p, q, 0.05)); if (k < 0) { dinh.push(p); k = dinh.length - 1; } return k; };
  const bac = new Map(); D.forEach(([a, b]) => [a, b].forEach((p) => { const k = id(p); bac.set(k, (bac.get(k) || 0) + 1); }));
  const vong = D.filter(([a, b]) => bac.get(id(a)) >= 2 && bac.get(id(b)) >= 2);
  assert.equal(vong.length, 6, at + ": vòng có sáu cạnh"); const V = [...new Set(vong.flatMap(([a, b]) => [id(a), id(b)]))]; assert.equal(V.length, 6, at + ": vòng có sáu đỉnh");
  const O = [sum(V.map((k) => dinh[k][0])) / 6, sum(V.map((k) => dinh[k][1])) / 6], Rv = dist(dinh[V[0]], O);
  V.forEach((k) => assert.ok(Math.abs(dist(dinh[k], O) - Rv) < 0.05, at + ": lục giác đều"));
  const thuTu = V.sort((a, b) => Math.atan2(dinh[a][1] - O[1], dinh[a][0] - O[0]) - Math.atan2(dinh[b][1] - O[1], dinh[b][0] - O[0]));
  vong.forEach(([a, b]) => { const i = thuTu.indexOf(id(a)), j = thuTu.indexOf(id(b)); assert.ok((i - j + 6) % 6 === 1 || (j - i + 6) % 6 === 1, at + ": cạnh nối hai đỉnh kề nhau"); });
  const doi = [], nhanh = [];
  D.filter((l) => !vong.includes(l)).forEach(([a, b]) => {
    const canh = vong.find(([p, q]) => { const u = [q[0] - p[0], q[1] - p[1]], v = [b[0] - a[0], b[1] - a[1]]; return Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-3 * dist(p, q) * dist(a, b) && denDoan(a, p, q) < 8 && denDoan(b, p, q) < 8; });
    if (canh && dist(a, O) < Rv && dist(b, O) < Rv) { doi.push([thuTu.indexOf(id(canh[0])), thuTu.indexOf(id(canh[1]))]); return; }
    const goc = [a, b].find((p) => V.some((k) => same(p, dinh[k]))); assert.ok(goc, at + ": đoạn ngoài vòng không đi ra từ đỉnh");
    const ngoai = same(goc, a) ? b : a, t = texts(svg).map((u) => [dist(u.at, ngoai), u]).sort((x, y) => x[0] - y[0])[0];
    assert.ok(t && t[0] < 30, at + ": nhóm thế có chữ"); nhanh.push({ dinh: thuTu.indexOf(V.find((k) => same(goc, dinh[k]))), t: t[1].t });
  });
  assert.equal(doi.length, 3, at + ": vòng benzene có ba liên kết đôi");
  assert.equal(new Set(doi.flat()).size, 6, at + ": ba liên kết đôi xen kẽ (mỗi đỉnh một liên kết đôi)");
  assert.equal(new Set(nhanh.map((n) => n.dinh)).size, nhanh.length, at + ": mỗi đỉnh nhiều nhất một nhóm thế");
  chuHinh(svg, at);
  return { nhanh };
};
// tên arene một vòng benzene, nhóm thế CH₃, C₂H₅, CH=CH₂ (Bài 17): theo số nhóm và vị trí tương đối (1,2: ortho; 1,3: meta; 1,4: para)
const tenArene = (nhanh) => {
  const t = nhanh.map((n) => n.t).sort().join("|");
  if (nhanh.length === 0) return "benzene";
  if (nhanh.length === 1) return { "CH₃": "toluene", "C₂H₅": "ethylbenzene", "CH=CH₂": "styrene" }[t];
  assert.ok(nhanh.length === 2 && t === "CH₃|CH₃", "chỉ gọi tên arene một nhóm thế hay xylene");
  return { 1: "o-xylene", 5: "o-xylene", 2: "m-xylene", 4: "m-xylene", 3: "p-xylene" }[(nhanh[1].dinh - nhanh[0].dinh + 6) % 6];
};
// số sản phẩm thế một nguyên tử H của vòng bằng X: vị trí còn H, gộp các vị trí đối xứng (quay, lật vòng)
const theVong = (nhanh, X) => {
  const vong = Array(6).fill("H"); nhanh.forEach((n) => (vong[n.dinh] = n.t));
  const dang = (v) => { let m = null; for (let r = 0; r < 6; r++) for (const d of [1, -1]) { const s = [...Array(6).keys()].map((k) => v[(r + d * k + 6) % 6]).join("|"); if (m === null || s < m) m = s; } return m; };
  return new Set(vong.map((t, k) => (t === "H" ? dang(vong.map((u, j) => (j === k ? X : u))) : null)).filter(Boolean)).size;
};
// nhiệt độ sôi (°C): alkane mạch không phân nhánh theo Bảng 15.2 của sách (tr. 85); chloroethane và hai đồng phân mạch nhánh của hexane
// (2-methylpentane, 2,2-dimethylbutane): số liệu chuẩn (Bài 19 không có bảng số liệu, Bảng 15.2 chỉ có alkane không phân nhánh)
const SOI = { "CH₃–CH₃": -88.6, "CH₃–CH₂–CH₃": -42.1, "CH₃–CH₂–CH₂–CH₃": -0.5, "CH₃–CH₂–CH₂–CH₂–CH₂–CH₃": 68.7, "CH₃–CH₂–Cl": 12.3,
  "CH₃–CH(CH₃)–CH₂–CH₂–CH₃": 60.3, "CH₃–C(CH₃)₂–CH₂–CH₃": 49.7 };

/* ---------- hoá hữu cơ: hợp chất có nhóm chức chứa oxygen (Bài 20, 23, 24) ----------
   docCT đọc thêm nhóm viết liền sau carbon như sách: “CHO” (aldehyde), “CO” giữa mạch (ketone), “COOH” (carboxylic acid), “COO–” (ester:
   mạch sau nối vào nguyên tử O). nhomChuc: các nhóm chức chứa oxygen của phân tử mạch hở. tenO: tên thay thế của alcohol (một hay nhiều
   nhóm OH), aldehyde, ketone, carboxylic acid đơn chức, có nhánh methyl, ethyl và nhiều nhất một liên kết đôi C=C, theo cách gọi của sách
   (Bài 20 mục 2, Bài 23 mục 2, Bài 24 mục 2): mạch chính dài nhất chứa nhóm chức (và liên kết đôi), đánh số từ nhóm –CHO, –COOH hay từ đầu
   gần nhóm –OH, >C=O; ethanol, methanal, propanone, butanone (nhóm chức chỉ có một vị trí, mạch không nhánh) không ghi số chỉ vị trí. */
const nhomChuc = (p) => {
  const ds = [];
  p.at.forEach((a, n) => {
    if (a.el !== "O") return;
    const ke = keCua(p, n);
    if (ke.length === 1 && ke[0].k === 2) {
      const c = ke[0].v, oh = keCua(p, c).some(({ v, k }) => v !== n && p.at[v].el === "O" && k === 1), soC = keCua(p, c).filter(({ v }) => p.at[v].el === "C").length;
      assert.equal(p.at[c].el, "C", "nhóm =O gắn vào carbon");
      ds.push({ loai: oh ? (keCua(p, c).some(({ v, k }) => v !== n && p.at[v].el === "O" && k === 1 && p.at[v].h === 1) ? "COOH" : "COO") : p.at[c].h >= 1 || soC <= 1 ? "CHO" : "CO", c, o: n });
    } else if (ke.length === 1 && ke[0].k === 1 && a.h === 1) {
      const c = ke[0].v; if (keCua(p, c).some(({ v, k }) => p.at[v].el === "O" && k === 2)) return; // nhóm OH của COOH
      ds.push({ loai: "OH", c, o: n });
    } else if (ke.length === 2 && a.h === 0) { if (!ke.some(({ v }) => keCua(p, v).some(({ v: w, k }) => w !== n && p.at[w].el === "O" && k === 2))) ds.push({ loai: "ether", o: n }); }
    else assert.fail("nhóm chứa oxygen chưa đọc được");
  });
  return ds;
};
const TEN_OL = ["", "", "di", "tri"];
const tenO = (p) => {
  const nc = nhomChuc(p), loai = [...new Set(nc.map((x) => x.loai))];
  assert.ok(loai.length === 1 && ["OH", "CHO", "CO", "COOH"].includes(loai[0]) && p.at.every((a) => a.el === "C" || a.el === "O"), "chỉ gọi tên chất có một loại nhóm chức: OH, CHO, CO hay COOH");
  const L = loai[0], cg = nc.map((x) => x.c), boi = p.lk.filter((l) => l.k > 1 && p.at[l.a].el === "C" && p.at[l.b].el === "C");
  assert.ok(boi.length <= 1 && boi.every((l) => l.k === 2) && (L === "OH" || nc.length === 1), "nhiều nhất một liên kết đôi C=C; aldehyde, ketone, acid đơn chức");
  const nhoHon = (x, y) => { for (let k = 0; k < Math.max(x.length, y.length); k++) if (x[k] !== y[k]) return (x[k] === undefined ? -1 : x[k]) < (y[k] === undefined ? -1 : y[k]); return false; };
  const C = cacbon(p); let tot = null;
  C.forEach((a) => C.forEach((b) => {
    const ch = duong(p, a, b); if (!ch || !cg.every((c) => ch.includes(c))) return;
    if (boi.length && !(ch.includes(boi[0].a) && ch.includes(boi[0].b))) return;
    if ((L === "CHO" || L === "COOH") && ch[0] !== cg[0]) return;
    const nh = []; ch.forEach((u, k) => keCua(p, u).forEach(({ v }) => { if (ch.includes(v) || p.at[v].el !== "C") return; nh.push({ vt: k + 1, ten: tenGoc(p, v, u) }); }));
    if (nh.some((x) => !x.ten)) return;
    const vtNC = cg.map((c) => ch.indexOf(c) + 1).sort((x, y) => x - y), vtBoi = boi.length ? Math.min(ch.indexOf(boi[0].a), ch.indexOf(boi[0].b)) + 1 : 0;
    const theoChu = [...nh].sort((x, y) => (x.ten < y.ten ? -1 : x.ten > y.ten ? 1 : x.vt - y.vt)).map((x) => x.vt);
    const khoa = [-ch.length, -nh.length, ...vtNC, vtBoi, ...nh.map((x) => x.vt).sort((x, y) => x - y), ...theoChu];
    if (!tot || nhoHon(khoa, tot.khoa)) tot = { khoa, ch, nh, vtNC, vtBoi };
  }));
  assert.ok(tot, "không tìm được mạch chính");
  const nhom = {}; tot.nh.forEach((x) => (nhom[x.ten] = (nhom[x.ten] || []).concat(x.vt)));
  const dau = Object.keys(nhom).sort().map((t) => nhom[t].sort((x, y) => x - y).join(",") + "-" + NHAN[nhom[t].length] + t).join("-");
  const n = tot.ch.length, en = boi.length ? (n === 3 && (L === "CHO" || L === "COOH") ? "en" : "-" + tot.vtBoi + "-en") : "an";
  if (L === "OH") return nc.length === 1 ? dau + GOC[n] + en + (n <= 2 && !boi.length ? "ol" : "-" + tot.vtNC[0] + "-ol") : dau + GOC[n] + (boi.length ? en : "ane") + "-" + tot.vtNC.join(",") + "-" + TEN_OL[nc.length] + "ol";
  if (L === "CHO") return dau + GOC[n] + en + "al";
  if (L === "COOH") return dau + GOC[n] + en + "oic acid";
  return dau + GOC[n] + en + (n <= 4 && !boi.length && !tot.nh.length ? "one" : "-" + tot.vtNC[0] + "-one");
};
// bậc của alcohol: bậc của nguyên tử carbon gắn nhóm OH (số nguyên tử carbon liên kết với nó)
const bacAlcohol = (p) => { const g = nhomChuc(p).filter((x) => x.loai === "OH"); assert.equal(g.length, 1, "alcohol đơn chức"); return Math.max(1, keCua(p, g[0].c).filter(({ v }) => p.at[v].el === "C").length); };
const daoLk = (q, a, b, k) => { q.lk.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a)).k = k; };
// oxi hoá không hoàn toàn bằng CuO: alcohol bậc I → aldehyde, bậc II → ketone, bậc III không phản ứng (null)
const oxiCuO = (p) => { const g = nhomChuc(p).filter((x) => x.loai === "OH"); assert.equal(g.length, 1); const { c, o } = g[0]; if (p.at[c].h === 0) return null; const q = sao(p); q.at[c].h--; q.at[o].h = 0; daoLk(q, c, o, 2); return q; };
// khử hợp chất carbonyl bằng NaBH₄ ([H]): aldehyde → alcohol bậc I, ketone → alcohol bậc II
const khuCO = (p) => { const g = nhomChuc(p).filter((x) => x.loai === "CHO" || x.loai === "CO"); assert.equal(g.length, 1); const { c, o } = g[0], q = sao(p); q.at[c].h++; q.at[o].h = 1; daoLk(q, c, o, 1); return q; };
// tách nước tạo alkene (H₂SO₄ đặc, 180 °C): mọi sản phẩm, quy tắc Zaitsev chọn sản phẩm chính
const tachNuoc = (p) => {
  const g = nhomChuc(p).filter((x) => x.loai === "OH"); assert.equal(g.length, 1); const { c, o } = g[0], ra = new Map();
  keCua(p, c).filter(({ v, k }) => p.at[v].el === "C" && p.at[v].h >= 1 && k === 1).forEach(({ v }) => { const q = sao(p); q.at[v].h--; daoLk(q, c, v, 2); const r = boNguyenTu(q, o); ra.set(chuan(r), r); });
  return [...ra.values()];
};
// có nhóm CH₃ gắn vào carbon của nhóm >C=O (phản ứng iodoform)
const coCH3CO = (p) => nhomChuc(p).some((g) => (g.loai === "CHO" || g.loai === "CO") && keCua(p, g.c).some(({ v }) => p.at[v].el === "C" && p.at[v].h === 3));
// tên thông thường như sách (Bảng 20.2, mục tên thông thường của Bài 23, Bảng 24.1)
const TEN_THUONG = { "methyl alcohol": "methanol", "ethyl alcohol": "ethanol", "propyl alcohol": "propan-1-ol", "isopropyl alcohol": "propan-2-ol", "ethylene glycol": "ethane-1,2-diol",
  glycerol: "propane-1,2,3-triol", formaldehyde: "methanal", acetaldehyde: "ethanal", acetone: "propanone", "formic acid": "methanoic acid", "acetic acid": "ethanoic acid",
  "propionic acid": "propanoic acid" };
// chất theo tên (thay thế hay thông thường): mọi đồng phân mạch hở C₁–C₅ có một loại nhóm chức chứa oxygen (alcohol tới ba nhóm OH)
const THEO_TEN_O = new Map();
{
  const themO = (p) => { const t = tenO(p); if (!THEO_TEN_O.has(t)) THEO_TEN_O.set(t, p); else assert.ok(cungChat(THEO_TEN_O.get(t), p), "hai chất khác nhau cùng tên " + t); };
  for (let n = 1; n <= 5; n++) cauTao(n, "ane").forEach((g) => {
    const Cs = cacbon(g);
    // một nhóm OH (alcohol), =O (aldehyde ở đầu mạch, ketone giữa mạch), COOH (carbon có ít nhất 3 H, tức đầu mạch)
    Cs.forEach((c) => { if (g.at[c].h >= 1) { const q = sao(g); q.at[c].h--; q.at.push({ el: "O", h: 1 }); q.lk.push({ a: c, b: q.at.length - 1, k: 1 }); themO(q); } });
    Cs.forEach((c) => { if (g.at[c].h >= 2) { const q = sao(g); q.at[c].h -= 2; q.at.push({ el: "O", h: 0 }); q.lk.push({ a: c, b: q.at.length - 1, k: 2 }); themO(q); } });
    Cs.forEach((c) => { if (g.at[c].h === 3 || (n === 1)) { const q = sao(g); q.at[c].h -= 3; q.at.push({ el: "O", h: 0 }, { el: "O", h: 1 }); q.lk.push({ a: c, b: q.at.length - 2, k: 2 }, { a: c, b: q.at.length - 1, k: 1 }); themO(q); } });
  });
  for (const t in TEN_THUONG) THEO_TEN_O.set(t, THEO_TEN_O.get(TEN_THUONG[t]) || docCT({ "ethane-1,2-diol": "CH₂OH–CH₂OH", "propane-1,2,3-triol": "CH₂OH–CH(OH)–CH₂OH" }[TEN_THUONG[t]]));
}
const duoi = (n) => (n === 1 ? "" : [...String(n)].map((d) => SUB[+d]).join(""));
const so_ten = (s, re) => { const m = re.exec(s); assert.ok(m, "không đọc được tên chất trong “" + s + "”"); return m[1]; };
const theoTenO = (t) => { assert.ok(THEO_TEN_O.has(t), "chưa có chất tên " + t); return THEO_TEN_O.get(t); };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn; hhr: câu riêng của đề ngẫu nhiên Hoá học); has: đoạn chữ của đề; right(q):
   đáp án tính bằng code (câu đúng/sai 4 ý: mảng 4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "một electron chuyển động cùng chiều đường sức với tốc độ ban đầu", right: (q) => {
    const [E] = so(q.q, "cường độ # V/m"), [v0] = so(q.q, "tốc độ ban đầu # m/s"), [e] = so(q.q, "điện tích # C"), [m] = so(q.q, "khối lượng # kg");
    assert.ok(e < 0 && /electron chuyển động cùng chiều đường sức/.test(q.q) && /Sau bao nhiêu nanôgiây \(ns\)/.test(q.q), "electron đi cùng chiều đường sức nên bị hãm; hỏi thời gian theo nanôgiây");
    const a = (Math.abs(e) * E) / m; coX(q, sci(a, 2) + " (m/s²)"); return v0 / a / 1e-9; } },
  { id: "vl1", has: "q = −0,4 μC dịch chuyển trong điện trường từ điểm M đến điểm N", right: (q) => {
    // A_MN = q(V_M − V_N)
    const [qq] = so(q.q, "q = # μC"), [A] = so(q.q, "lực điện là # μJ"), [VM] = so(q.q, "tại M là # V"); assert.ok(/Điện thế tại N/.test(q.q)); return VM - A / qq; } },
  { id: "vl1", has: "tụ tích được điện tích 20 μC. Nếu hiệu điện thế", right: (q) => { const [U1] = so(q.q, "là # V thì tụ"), [Q1] = so(q.q, "điện tích # μC"); return vn(Q1 / U1) + " μF"; } },
  { id: "vl1", has: "Đèn chớp (flash)", right: (q) => {
    const [C] = so(q.q, "một tụ # μF"), [U] = so(q.q, "với hiệu điện thế # V"), [t] = so(q.q, "trong # ms"), W = (C * 1e-6 * U * U) / 2;
    coX(q, "= " + vn(W) + " (J)"); return W / (t * 1e-3); } },
  { id: "vl1", has: "Trong 2 phút có điện lượng 54 C", right: (q) => { const [ph] = so(q.q, "Trong # phút"), [dq] = so(q.q, "điện lượng # C"); return vn(dq / (ph * 60)) + " A"; } },
  { id: "vl1", has: "dây tóc của một bóng đèn sợi đốt", right: (q) => {
    // ba lần đo (U, I); điện trở dây tóc tăng theo U; mắc nối tiếp với điện trở: điểm làm việc là lần đo có U_đèn + R·I bằng hiệu điện thế đặt vào
    const d = [...q.q.matchAll(new RegExp("U = (" + NUM + ") V thì I = (" + NUM + ") A", "gu"))].map((x) => [val(x[1]), val(x[2])]);
    assert.equal(d.length, 3, "ba lần đo"); const Rd = d.map(([u, i]) => u / i);
    assert.ok(Rd.every((r, k) => k === 0 || r > Rd[k - 1] + 1e-9), "điện trở dây tóc tăng theo U");
    const Rk = (u) => { const x = d.find((p) => gan(p[0], u)); assert.ok(x, "có lần đo ở " + u + " V"); return x[0] / x[1]; };
    y_(q, 1, /^Đường đặc trưng vôn – ampe của dây tóc bóng đèn này là một đoạn thẳng đi qua gốc toạ độ\.$/);
    const [U0] = so(q.o[0], "Khi U = # V"), [Ua, k, Ub] = so(q.o[2], "Khi U = # V, điện trở của dây tóc lớn gấp # lần khi U = # V");
    const [Rs] = so(q.o[3], "điện trở # Ω"), [Ut] = so(q.o[3], "không đổi # V"), [Ix] = so(q.o[3], "khoảng # A");
    const lv = d.filter(([u, i]) => gan(u + Rs * i, Ut)); assert.equal(lv.length, 1, "đúng một lần đo cho tổng hiệu điện thế " + Ut + " V");
    assert.ok(gan(Ix, Ut / (Rs + Rk(Ut)), 0.03), "ý d sai theo lỗi dùng điện trở dây tóc ở " + Ut + " V"); coX(q, "Thử I = " + vn(lv[0][1]) + " A");
    return [yGan(q.o[0], "điện trở của dây tóc là # Ω", Rk(U0)), false, gan(k, Rk(Ua) / Rk(Ub)), gan(Ix, lv[0][1], 0.03)]; } },
  { id: "vl1", has: "Hai đoạn dây đồng có tiết diện thẳng", right: (q) => {
    const [S1, S2] = so(q.q, "tiết diện thẳng # mm² và # mm²"); assert.ok(/nối tiếp/.test(q.q) && /Trong đoạn dây nhỏ, .* lớn gấp bao nhiêu lần trong đoạn dây lớn/.test(q.q)); return S1 / S2; } },
  { id: "vl1", has: "Một pin có suất điện động 1,5 V và điện trở trong 0,5 Ω", right: (q) => {
    const [E] = so(q.q, "suất điện động # V"), [r] = so(q.q, "điện trở trong # Ω"), [R] = so(q.q, "với một điện trở # Ω"), I = E / (R + r);
    coX(q, "= " + vn(I) + " (A)"); return E - I * r; } },
  { id: "vl1", has: "Một acquy có suất điện động 12 V", right: (q) => {
    const [E] = so(q.q, "suất điện động # V"), [qq] = so(q.o[0], "điện lượng # C"), [A] = so(q.o[0], "acquy là # J");
    const [I, ph] = so(q.o[1], "dòng điện # A trong # phút"), [dq] = so(q.o[1], "acquy là # C"), [I2, ph2] = so(q.o[2], "dòng điện # A trong # phút"), [A2] = so(q.o[2], "là # J");
    const [Ak] = so(q.o[3], "là # kJ"), [qd] = so(q.o[3], "acquy là # C");
    coX(q, "= " + vn(E * I2 * ph2 * 60) + " (J)", "= " + vn((Ak * 1000) / E) + " (C)");
    return [gan(A, qq * E), gan(dq, I * ph * 60), gan(A2, E * I2 * ph2 * 60), gan(qd, (Ak * 1000) / E)]; } },
  { id: "vl1", has: "ℰ = 15 V, điện trở trong r = 1 Ω", essay: (q) => {
    const gt = giaTri(q.q), m = docMach(q.svg, "mạch của câu tự luận", gt);
    const R12 = gt["R₁"] + gt["R₂"], R = (R12 * gt["R₃"]) / (R12 + gt["R₃"]), I = gt["ℰ"] / (R + gt.r), U = gt["ℰ"] - I * gt.r, I12 = U / R12, U2 = I12 * gt["R₂"], I3 = U / gt["R₃"], P3 = U * I3;
    assert.ok(gan(m.doc("A"), I) && gan(m.U("ℰ"), U) && gan(m.doc("V"), U2) && gan(m.I("R₃"), I3) && gan(m.U("R₁") + m.U("R₂"), m.U("R₃")),
      "mạch trong hình: ampe kế ở mạch chính, R₁ nối tiếp R₂, đoạn đó song song với R₃, vôn kế ở hai đầu R₂");
    coThang(q, "R₁₂ = R₁ + R₂ = " + vn(gt["R₁"]) + " + " + vn(gt["R₂"]) + " = " + vn(R12) + " Ω", "= " + vn(R) + " Ω", "I = ℰ/(R + r) = " + vn(gt["ℰ"]) + " : (" + vn(R) + " + " + vn(gt.r) + ") = " + vn(I) + " A",
      "= " + vn(U) + " V", "U₂ = I₁₂R₂ = " + vn(I12) + " · " + vn(gt["R₂"]) + " = " + vn(U2) + " V", "P₃ = UI₃ = " + vn(U) + " · " + vn(I3) + " = " + vn(P3) + " W");
    assert.equal(dapSo(q), "a) " + vn(R) + " Ω; b) " + vn(I) + " A, " + vn(U) + " V; c) " + vn(U2) + " V, " + vn(P3) + " W."); } },
  { id: "vl1", has: "Một chiếc quạt sưởi 1 600 W", right: (q) => { const [P] = so(q.q, "quạt sưởi # W"), [ph] = so(q.q, "suốt # phút"); return (P / 1000) * (ph / 60); } },
  { id: "vl1", has: "R₂ = R₁/2 được mắc song song", right: (q) => { assert.ok(/song song vào một hiệu điện thế không đổi/.test(q.q)); const ty = 1 / 2; return { 0.5: "bằng một nửa", 2: "gấp đôi", 1: "bằng nhau", 4: "gấp bốn lần" }[ty]; } },
  { id: "vl1", has: "bóng đèn có ghi 12 V – 6 W được mắc nối tiếp với một biến trở", right: (q) => {
    const [Ud, P] = so(q.q, "có ghi # V – # W"), [U] = so(q.q, "không đổi # V"), I = P / Ud, Rd = Ud ** 2 / P, Rb = (U - Ud) / I, Pb = (U - Ud) * I;
    coX(q, "= " + vn(Pb) + " (W)"); y_(q, 3, /^Nếu giảm giá trị của biến trở thì công suất tiêu thụ của đèn lớn hơn \d+ W\.$/);
    assert.equal(so(q.o[3], "lớn hơn # W")[0], P, "ý d so với công suất ghi trên đèn");
    return [yGan(q.o[0], "là # A", I), yGan(q.o[1], "là # Ω", Rd), yGan(q.o[2], "là # W", Pb), Rd * (U / (Rd + Rb / 2)) ** 2 > P]; } },
  { id: "vl1", has: "bếp điện có ghi 220 V – 1 100 W", right: (q) => { const [U, P] = so(q.q, "có ghi # V – # W"), [U2] = so(q.q, "giảm còn # V"), R = U ** 2 / P; coX(q, "= " + vn(R) + " (Ω)"); return U2 ** 2 / R; } },
  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "q = 4 · 10⁻⁹ C được đưa tới điểm M", right: (q) => {
    const k = kDe(q), [qq] = so(q.q, "q = # C"), [r] = so(q.q, "một khoảng # cm"), [F] = so(q.q, "một lực # N"), E = F / qq;
    coX(q, sci(E, 2) + " (V/m)"); return ((E * (r * CM) ** 2) / k) * 1e9; } },
  { id: "vl2", has: "vectơ cường độ điện trường hướng thẳng đứng xuống dưới", right: (q) => {
    const [E] = so(q.q, "độ lớn # V/m"), [VM] = so(q.q, "điện thế # V;"), [d] = so(q.q, "cách M # cm");
    assert.ok(/điểm N ở ngay phía trên M/.test(q.q), "N ở phía trên M: đi ngược chiều đường sức, điện thế tăng"); return VM + E * d * CM; } },
  { id: "vl2", has: "Giữ nguyên điện dung của một tụ điện, tăng hiệu điện thế", right: (q) => { const k = { "gấp ba": 3 }[/lên (gấp ba)\./.exec(q.q)[1]]; return "tăng " + k * k + " lần"; } },
  { id: "vl2", has: "trên vỏ tụ C₁ ghi 5 μF – 60 V", right: (q) => {
    // ghép nối tiếp: cùng điện tích Q, U = Q/C; bộ chịu được tới khi một tụ đạt hiệu điện thế ghi trên vỏ
    const [C1, U1m] = so(q.q, "tụ C₁ ghi # μF – # V"), [C2, U2m] = so(q.q, "tụ C₂ ghi # μF – # V"); assert.ok(/chưa tích điện/.test(q.q) && /ghép nối tiếp thành bộ/.test(q.q));
    y_(q, 0, /^Khi nối bộ tụ với một nguồn điện, hai tụ tích được điện tích bằng nhau\.$/);
    const k = { "gấp đôi": 2, "gấp ba": 3 }[/hiệu điện thế giữa hai bản tụ C₂ (gấp \S+) hiệu điện thế giữa hai bản tụ C₁/.exec(q.o[1])[1]];
    const [Ut] = so(q.o[2], "hiệu điện thế # V"), U1 = (Ut * C2) / (C1 + C2), U2 = Ut - U1; y_(q, 2, /thì cả hai tụ đều không bị hỏng\.$/);
    const Qm = Math.min(C1 * U1m, C2 * U2m), Um = Qm / C1 + Qm / C2;
    coX(q, "= " + vn(Qm) + " (μC)", vn(Qm / C1) + " + " + vn(Qm / C2) + " = " + vn(Um) + " (V)");
    return [true, gan(C1 / C2, k), U1 <= U1m && U2 <= U2m, yGan(q.o[3], "lớn nhất là # V", Um)]; } },
  { id: "vl2", has: "dung lượng 5 A.h", right: (q) => so(q.q, "dung lượng # A.h")[0] * 3600 },
  { id: "vl2", has: "Một dây đồng có tiết diện thẳng 0,5 mm²", right: (q) => {
    // I = Snve; điện lượng, số electron qua tiết diện, thời gian electron dịch chuyển có hướng được 1 m
    const [S] = so(q.q, "tiết diện thẳng # mm²"), [I] = so(q.q, "cường độ # A"), [n] = so(q.q, "trong đồng là # electron/m³"), [e] = so(q.q, "e = # C"), v = I / (S * 1e-6 * n * e);
    const [ph] = so(q.o[0], "trong # phút"), [dq] = so(q.o[0], "là # C"), [N] = so(q.o[1], "khoảng # electron"), [L, ph3] = so(q.o[3], "được # m trong chưa đến # phút");
    y_(q, 2, /^Nếu cường độ dòng điện trong dây tăng gấp đôi thì tốc độ của các electron tự do khi dịch chuyển có hướng cũng tăng gấp đôi\.$/);
    coX(q, "= " + sci(v, 2) + " (m/s)", "= " + vn(L / v) + " (s)");
    return [gan(dq, I * ph * 60), gan(N, I / e, 0.01), true, L / v < ph3 * 60]; } },
  { id: "vl2", has: "đường đặc trưng vôn – ampe của hai điện trở R₁ và R₂. Ghép", right: (q) => {
    const g = docLuoi(q.svg, "đường đặc trưng vôn – ampe"); assert.ok(g.x === "U (V)" && g.y === "I (A)" && g.duong.length === 2, "trục U (V), I (A), hai đường");
    const R = (t) => { const d = g.duong.find((x) => x.ten === t).net; assert.ok(gan(d[0][0], 0) && gan(d[0][1], 0) && d.length === 2, t + ": đường thẳng đi qua gốc toạ độ"); return d[1][0] / d[1][1]; };
    // lời giải đọc hai điểm nằm trên đường, ở chỗ giao của hai vạch lưới
    const doc_ = [...q.x.matchAll(new RegExp("(R[₁₂]) ứng với U = (" + NUM + ") V", "gu"))], [Id] = so(q.x, "khi I = # A");
    assert.equal(doc_.length, 2, "lời giải đọc hai điểm"); doc_.forEach((x) => assert.ok(gan(tai(g.duong.find((d) => d.ten === x[1]).net, val(x[2])), Id), "điểm đọc nằm trên đường " + x[1]));
    const [U] = so(q.q, "hiệu điện thế # V"); return U / (R("R₁") + R("R₂")); } },
  { id: "vl2", has: "Nếu hai cực của bộ pin bị nối tắt", right: (q) => vn(so(q.q, "suất điện động # V")[0] / so(q.q, "điện trở trong # Ω")[0]) + " A" },
  { id: "vl2", has: "khi mạch ngoài để hở thì vôn kế chỉ 3 V", right: (q) => {
    const [E] = so(q.q, "vôn kế chỉ # V. Nối"), [R] = so(q.q, "điện trở # Ω thì"), [U] = so(q.q, "thì vôn kế chỉ # V. Điện"); return vn((E - U) / (U / R)) + " Ω"; } },
  { id: "vl2", has: "suất điện động 6 V, điện trở trong 0,5 Ω; mạch ngoài là một biến trở R", right: (q) => {
    const [E] = so(q.q, "suất điện động # V"), [r] = so(q.q, "điện trở trong # Ω"), I = (R) => E / (R + r), Rk = (i) => so(q.o[i], "Khi R = # Ω")[0];
    y_(q, 0, /hiệu điện thế giữa hai cực của nguồn là/); y_(q, 1, /độ giảm thế trên điện trở trong của nguồn là/);
    return [yGan(q.o[0], "của nguồn là # V", E - I(Rk(0)) * r), yGan(q.o[1], "trong của nguồn là # V", I(Rk(1)) * r), yGan(q.o[2], "trong mạch là # A", I(Rk(2))), yGan(q.o[3], "trong mạch là # A", I(Rk(3)))]; } },
  { id: "vl2", has: "R₁ = 3 Ω thì cường độ dòng điện trong mạch là 3 A", right: (q) => {
    const [R1] = so(q.q, "R₁ = # Ω"), [I1] = so(q.q, "trong mạch là # A"), [R2] = so(q.q, "R₂ = # Ω"), [I2] = so(q.q, "cường độ dòng điện là # A"), r = (I2 * R2 - I1 * R1) / (I1 - I2);
    coX(q, "r = " + vn(r) + " Ω"); return I1 * (R1 + r); } },
  { id: "vl2", has: "nồi chiên không dầu loại 220 V – 1 500 W", right: (q) => {
    const [P] = so(q.q, "220 V – # W"), [ph] = so(q.q, "mỗi lần dùng # phút"), [lan] = so(q.q, "dùng nồi # lần"), [gia] = so(q.q, "giá điện # đồng");
    const W = (P / 1000) * (ph / 60) * lan; coX(q, "= " + vn(W) + " (kW.h)"); return W * gia; } },
  { id: "vl2", has: "bóng đèn có ghi 220 V – 40 W", right: (q) => { const [U, P] = so(q.q, "có ghi # V – # W"); return vn((U * U) / P) + " Ω"; } },
  { id: "vl2", has: "Bộ phận đun nước của một máy giặt", right: (q) => {
    const [P] = so(q.q, "220 V – # W"), [ph] = so(q.q, "Trong # phút"), [m] = so(q.q, "làm # kg"), [t1, t2] = so(q.q, "từ # °C đến # °C"), [c] = so(q.q, "của nước là # J/(kg.K)");
    const A = P * ph * 60, Q = m * c * (t2 - t1); assert.ok(gan(so(q.o[0], "là # J")[0], P * ph), "ý a là lỗi quên đổi phút ra giây");
    return [yGan(q.o[0], "là # J", A), yGan(q.o[1], "là # J", Q), yGan(q.o[2], "là #%", (Q / A) * 100), gan(so(q.o[3], "trong # phút")[0] * 60, Q / P)]; } },
  { id: "vl2", has: "hai dây điện trở R₁ và R₂. Dùng riêng R₁", right: (q) => {
    const [t1] = so(q.q, "ấm nước sau # phút, dùng"), [t2] = so(q.q, "nước đó sau # phút. Nếu"); assert.ok(/mắc song song/.test(q.q) && /bỏ qua sự hao phí nhiệt/.test(q.q)); return (t1 * t2) / (t1 + t2); } },
  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Cho pent-2-ene (CH₃–CH=CH–CH₂–CH₃) vào dung dịch KMnO₄", right: (q) => {
    // KMnO₄ oxi hoá liên kết đôi: mỗi carbon của liên kết đôi gắn thêm một nhóm OH
    const p = docCT(/\(([^()]*=[^()]*)\)/.exec(q.q)[1]), l = p.lk.find((x) => x.k === 2), r = sao(p); daoLk(r, l.a, l.b, 1);
    [l.a, l.b].forEach((c) => { r.at.push({ el: "O", h: 1 }); r.lk.push({ a: c, b: r.at.length - 1, k: 1 }); }); ptCo(q, "KMnO₄", "MnO₂"); return tenO(r); } },
  { id: "hh1", has: "Đun 20,55 g 2-bromo-2-methylpropane", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Đun # g"), [H] = so(q.q, "hiệu suất #%"), p = docCT(/(\(CH₃\)₃C–Br)/.exec(q.q)[1]), sp = zaitsev(tachHX(p));
    assert.equal(tenThayThe(p), "2-bromo-2-methylpropane"); assert.ok(cungChat(sp, docCT("CH₂=C(CH₃)–CH₃")) && /methylpropene tạo thành/.test(q.q), "sản phẩm tách HBr là methylpropene");
    ptCo(q, "NaBr"); return (m / KL(viet(ctPhanTu(p)), nt)) * (H / 100) * KL(viet(ctPhanTu(sp)), nt); } },
  { id: "hh1", has: "hoà tan Cu(OH)₂ thành dung dịch xanh lam đậm", right: (q) => {
    // nhóm OH ở hai nguyên tử carbon liền kề
    const ke = (o) => { const p = docCT(o), c = nhomChuc(p).filter((g) => g.loai === "OH").map((g) => g.c); return c.some((a) => c.some((b) => p.lk.some((x) => x.a === a && x.b === b))); };
    const d = q.o.filter(ke); assert.equal(d.length, 1, "đúng một lựa chọn có nhóm OH ở hai carbon liền kề"); return d[0]; } },
  { id: "hh1", has: "Cho alcohol X là 3-methylbutan-1-ol", right: (q) => {
    const p = theoTenO("3-methylbutan-1-ol"), M = (r) => KL(viet(ctPhanTu(r))), an = tachNuoc(p), [ct] = /là (CH₂=\S+)\.$/.exec(q.o[2]).slice(1);
    y_(q, 0, /^X là alcohol bậc I\.$/); y_(q, 1, /^Đun nóng X với CuO, thu được một ketone\.$/); y_(q, 2, /chỉ tạo được một alkene là/); y_(q, 3, /^X có nhiệt độ sôi thấp hơn propan-1-ol\.$/);
    return [bacAlcohol(p) === 1, nhomChuc(oxiCuO(p)).some((g) => g.loai === "CO"), an.length === 1 && cungChat(an[0], docCT(ct)), M(p) < M(theoTenO("propan-1-ol"))]; } },
  { id: "hh1", has: "Hỗn hợp X gồm ethanol (C₂H₅OH) và glycerol", essay: (q) => {
    const nt = ntDe(q), [V] = so(q.q, "thu được # L H₂"), [mCu] = so(q.q, "vừa hết với # g Cu(OH)₂"), [a, b] = so(q.q, "tỉ lệ mol # : #"); assert.ok(/ở điều kiện chuẩn, thể tích của 1 mol H₂ là 24,79 L\./.test(q.q));
    const nCu = mCu / KL("Cu(OH)₂", nt), nG = (nCu * a) / b, nH = V / VM, nE = 2 * (nH - 1.5 * nG), mG = nG * KL("C₃H₈O₃", nt), mE = nE * KL("C₂H₆O", nt), pG = (100 * mG) / (mG + mE);
    ptCo(q, "C₂H₅OH", "Na"); ptCo(q, "C₃H₅(OH)₃", "Na");
    coThang(q, "= " + vn(nCu) + " mol", "n(glycerol) = 2 · " + vn(nCu) + " = " + vn(nG) + " mol", "= " + vn(nH) + " mol", "n(ethanol) = 2 · " + vn(nH - 1.5 * nG) + " = " + vn(nE) + " mol",
      "glycerol chiếm " + vn(pG) + "%", "ethanol chiếm " + vn(100 - pG) + "%");
    assert.equal(dapSo(q), "a) hai phương trình trên; b) " + vn(nG) + " mol glycerol, " + vn(nE) + " mol ethanol; c) " + vn(pG) + "% glycerol, " + vn(100 - pG) + "% ethanol."); } },
  { id: "hh1", has: "dung dịch chứa 4,7 g phenol", right: (q) => { const nt = ntDe(q), [m] = so(q.q, "chứa # g phenol"); ptCo(q, "C₆H₅OH", "C₆H₂Br₃OH"); return (m / KL("C₆H₆O", nt)) * KL("C₆H₂Br₃OH", nt); } },
  { id: "hh1", has: "Chất nào sau đây có phản ứng tạo iodoform", right: (q) => { const d = q.o.filter((o) => coCH3CO(docCT(o))); assert.equal(d.length, 1, "đúng một lựa chọn có nhóm CH₃–CO–"); return d[0]; } },
  { id: "hh1", has: "Toàn bộ 3,48 g propanal", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Toàn bộ # g propanal"), p = docCT(/\((CH₃[^)]*CHO)\)/.exec(q.q)[1]); assert.equal(tenO(p), "propanal");
    coX(q, "tạo ra 2 nguyên tử Ag"); return (m / KL(viet(ctPhanTu(p)), nt)) * 2 * nt.Ag; } },
  { id: "hh1", has: "Hợp chất carbonyl X (C₄H₈O) có mạch carbon phân nhánh", right: (q) => {
    // aldehyde C₄H₈O mạch nhánh (có phản ứng tráng bạc): tìm trong mọi đồng phân C₁–C₅
    const ds = new Map(); THEO_TEN_O.forEach((p) => { if (viet(ctPhanTu(p)) === "C₄H₈O" && nhomChuc(p).every((g) => g.loai === "CHO") && cacbon(p).some((c) => keCua(p, c).filter(({ v }) => p.at[v].el === "C").length >= 3)) ds.set(chuan(p), p); });
    assert.equal(ds.size, 1, "đúng một aldehyde C₄H₈O mạch nhánh"); const X = [...ds.values()][0], g = nhomChuc(X)[0], ax = sao(X); ax.at[g.c].h--; ax.at.push({ el: "O", h: 1 }); ax.lk.push({ a: g.c, b: ax.at.length - 1, k: 1 });
    y_(q, 2, /^X có nhiệt độ sôi cao hơn butan-1-ol\.$/); assert.ok(Math.abs(KL("C₄H₈O") - KL("C₄H₁₀O")) <= 2, "so với alcohol có phân tử khối gần bằng");
    return [so_ten(q.o[0], /^X là (.+)\.$/) === tenO(X), bacAlcohol(khuCO(X)) === 2, false, so_ten(q.o[3], /thu được (.+)\.$/) === tenO(ax)]; } },
  { id: "hh1", has: "Mỗi ý sau về acid CH₂=CH–COOH (gọi là X)", right: (q) => {
    const p = docCT("CH₂=CH–COOH"), coCC = p.lk.some((l) => l.k === 2 && p.at[l.a].el === "C" && p.at[l.b].el === "C"), coCOOH = nhomChuc(p).some((g) => g.loai === "COOH");
    y_(q, 0, /^Phân tử X có cả liên kết đôi C=C và nhóm carboxyl\.$/); y_(q, 1, /^X làm mất màu nước bromine\.$/); y_(q, 2, /^X cùng dãy đồng đẳng với acetic acid\.$/); y_(q, 3, /^X có hai dạng đồng phân cis- và trans-\.$/);
    ptCo(q, "CH₂=CH–COOH", "Br₂"); return [coCC && coCOOH, coCC, !coCC, coHinhHoc(p)]; } },
  { id: "hh1", has: "Acetic acid (CH₃COOH), chất tạo nên vị chua", right: () => tenO(theoTenO("acetic acid")) },
  { id: "hh1", has: "Chất nào làm sủi bọt khí CO₂?", right: (q) => { const d = q.o.filter((o) => nhomChuc(docCT(o)).some((g) => g.loai === "COOH")); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Đun 0,2 mol formic acid (HCOOH) với 0,15 mol butan-1-ol", right: (q) => {
    const nt = ntDe(q), [a] = so(q.q, "Đun # mol formic"), [b] = so(q.q, "với # mol butan-1-ol"), [H] = so(q.q, "hiệu suất #%"); ptCo(q, "HCOOH", "H₂O");
    return Math.min(a, b) * (H / 100) * KL("HCOOC₄H₉", nt); } },
  { id: "hh1", has: "Trung hoà 5,8 g một carboxylic acid no, đơn chức", right: (q) => {
    // RCOOH → RCOONa: khối lượng tăng 22 g mỗi mol; M = 14k + 46 ứng với CₖH₂ₖ₊₁COOH
    const nt = ntDe(q), [m1] = so(q.q, "Trung hoà # g"), [m2] = so(q.q, "được # g muối"), n = (m2 - m1) / (nt.Na - nt.H), k = (m1 / n - KL("HCOOH", nt)) / KL("CH₂", nt);
    assert.ok(Math.abs(k - Math.round(k)) < 1e-9, "số carbon nguyên"); return "C" + duoi(Math.round(k)) + "H" + duoi(2 * Math.round(k) + 1) + "COOH"; } },
  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "Alkene nào chỉ tạo ra một sản phẩm cộng?", right: (q) => {
    // cộng HBr theo hai cách (H vào carbon này, Br vào carbon kia và ngược lại), đếm sản phẩm khác nhau
    const soSP = (p) => { const l = p.lk.find((x) => x.k === 2), r = new Set(); [[l.a, l.b], [l.b, l.a]].forEach(([u, w]) => { const s = sao(p); daoLk(s, u, w, 1); s.at[u].h++; s.at.push({ el: "Br", h: 0 }); s.lk.push({ a: w, b: s.at.length - 1, k: 1 }); r.add(chuan(s)); }); return r.size; };
    const d = q.o.filter((o) => soSP(docCT(o)) === 1); assert.equal(d.length, 1, "đúng một alkene cho một sản phẩm"); return d[0]; } },
  { id: "hh2", has: "Hợp chất CH₂Cl–CH(CH₃)–CH₃ có tên", right: (q) => tenThayThe(docCT(/^Hợp chất (\S+) có tên/.exec(q.q)[1])) },
  { id: "hh2", has: "Cho but-2-yne (CH₃–C≡C–CH₃) cộng một phân tử nước", right: (q) => {
    // cộng H₂O vào liên kết ba (xúc tác muối Hg(II)), sản phẩm chuyển thành hợp chất carbonyl: nhóm C=O ở carbon của liên kết ba có ít H hơn
    // (quy tắc Markovnikov; but-2-yne đối xứng nên carbon nào cũng vậy), carbon kia nhận hai nguyên tử H
    const p = docCT(ctTrong(q.q)[0]); assert.equal(tenThayThe(p), "but-2-yne"); const l = p.lk.find((x) => x.k === 3), s = sao(p);
    const [c, d] = p.at[l.a].h <= p.at[l.b].h ? [l.a, l.b] : [l.b, l.a]; daoLk(s, c, d, 1); s.at[d].h += 2; s.at.push({ el: "O", h: 0 }); s.lk.push({ a: c, b: s.at.length - 1, k: 2 });
    ptCo(q, "CH₃–C≡C–CH₃", "H₂O"); return chonCT(q, s); } },
  { id: "hh2", has: "Đun nóng 9,4 g 1,2-dibromoethane", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "nóng # g"), [H] = so(q.q, "đạt #%"), p = docCT("CH₂Br–CH₂Br"); assert.equal(tenThayThe(p), "1,2-dibromoethane"); ptCo(q, "CH₂Br–CH₂Br", "NaOH");
    return (m / KL("C₂H₄Br₂", nt)) * (H / 100) * KL("C₂H₆O₂", nt); } },
  { id: "hh2", has: "Glycerol (C₃H₅(OH)₃) có tên theo danh pháp thay thế", right: () => tenO(theoTenO("glycerol")) },
  { id: "hh2", has: "Alcohol X có công thức cấu tạo như hình bên", right: (q) => tenO(docCauTao(q.svg, "alcohol trong hình")) },
  { id: "hh2", has: "Mỗi ý sau về butan-1-ol", right: (q) => {
    // độ tan theo Bảng 20.3 (8,3 g trong 100 g nước); đồng phân; tách nước tạo ether; đốt cháy
    const p = docCT(/\((CH₃[^)]*OH)\)/.exec(q.q)[1]), f = ctPhanTu(p), b2 = theoTenO(so_ten(q.o[1], /và (\S+) là đồng phân/)); assert.equal(tenO(p), "butan-1-ol");
    y_(q, 0, /^Butan-1-ol tan vô hạn trong nước ở nhiệt độ thường\.$/); y_(q, 2, /^Đun nóng butan-1-ol có H₂SO₄ đặc làm xúc tác, có thể thu được dibutyl ether\.$/); coX(q, "8,3 g butan-1-ol");
    ptCo(q, "H₂O", "CH₃–CH₂–CH₂–CH₂–O–CH₂–CH₂–CH₂–CH₃"); ptCo(q, "C₄H₉OH", "O₂"); const [c, h] = so(q.o[3], "thu được # mol CO₂ và # mol H₂O");
    return [false, viet(ctPhanTu(b2)) === viet(f) && !cungChat(b2, p), true, c === f.C && h === f.H / 2]; } },
  { id: "hh2", has: "Một bếp cồn đốt cháy hoàn toàn", right: (q) => {
    const nt = ntDe(q), [Q] = so(q.q, "toả ra nhiệt lượng # kJ"), [m] = so(q.q, "hoàn toàn # g ethanol"), [H] = so(q.q, "trong đó #%"); ptCo(q, "C₂H₅OH", "O₂");
    return (m / KL("C₂H₆O", nt)) * Q * (H / 100); } },
  { id: "hh2", has: "100 g nước hoà tan được tối đa 8,42 g phenol", right: (q) => {
    const [tan] = so(q.q, "tối đa # g phenol"), [t0] = so(q.q, "từ # °C trở lên"), [m] = so(q.q, "Cho # g phenol"), [t1] = so(q.o[0], "đun lên # °C");
    return (m > tan ? "Còn phenol chưa tan" : "Phenol tan hết") + "; đun lên " + vn(t1) + " °C " + (t1 >= t0 ? "thì tan hết" : "vẫn chưa tan hết"); } },
  { id: "hh2", has: "Hỗn hợp X gồm 0,1 mol phenol và 0,2 mol ethanol", right: (q) => {
    const nt = ntDe(q), [p, e] = so(q.q, "gồm # mol phenol và # mol ethanol"), mP = p * KL("C₆H₆O", nt), mX = mP + e * KL("C₂H₆O", nt); y_(q, 3, /^Phenol chiếm hơn một nửa khối lượng của X\.$/);
    return [yGan(q.o[0], "vừa đủ với # mol NaOH", p), yGan(q.o[1], "có # mol H₂", (p + e) / 2), yGan(q.o[2], "là # g", mX), mP > mX / 2]; } },
  { id: "hh2", has: "Hợp chất carbonyl X có công thức cấu tạo như hình bên", right: (q) => tenO(docCauTao(q.svg, "aldehyde trong hình")) },
  { id: "hh2", has: "Đun nóng 2,16 g butanal", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "nóng # g butanal"), pt = ptCo(q, "Cu₂O"); assert.equal(heSo(pt, "Cu₂O"), heSo(pt, "CH₃–CH₂–CH₂–CHO")); return (m / KL("C₄H₈O", nt)) * KL("Cu₂O", nt); } },
  { id: "hh2", has: "Oxi hoá 4,2 tấn ethylene", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Oxi hoá # tấn"), [H] = so(q.q, "hiệu suất #%"), pt = ptCo(q, "CH₂=CH₂", "CH₃CHO");
    return ((m / KL("C₂H₄", nt)) * (heSo(pt, "CH₃CHO") / heSo(pt, "CH₂=CH₂")) * KL("C₂H₄O", nt) * H) / 100; } },
  { id: "hh2", has: "Tên theo danh pháp thay thế của acid CH₃–CH=CH–COOH", right: () => tenO(docCT("CH₃–CH=CH–COOH")) },
  { id: "hh2", has: "từ 11,6 tấn butane", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "từ # tấn butane"), [H] = so(q.q, "quá trình là #%"), pt = ptCo(q, "C₄H₁₀", "CH₃COOH");
    return ((m / KL("C₄H₁₀", nt)) * (heSo(pt, "CH₃COOH") / heSo(pt, "C₄H₁₀")) * KL("C₂H₄O₂", nt) * H) / 100; } },
  { id: "hh2", has: "Trộn 9 g acetic acid với 11,5 g ethanol", right: (q) => {
    // ester tính theo chất hết; đốt cháy: số mol CO₂ theo hai phương trình ghi ở lời giải; acetic acid, ethanol tan vô hạn trong nước (không tách lớp)
    const nt = ntDe(q), [ma] = so(q.q, "Trộn # g acetic"), [me] = so(q.q, "với # g ethanol"), a = ma / KL("C₂H₄O₂", nt), e = me / KL("C₂H₆O", nt), [H] = so(q.o[3], "là #%"), es = Math.min(a, e) * KL("C₄H₈O₂", nt);
    y_(q, 1, /^Đốt cháy hết X, số mol CO₂ sinh ra là [\d,]+ mol\.$/); y_(q, 2, /^Thêm nước vào X rồi lắc đều, hỗn hợp tách thành hai lớp\.$/);
    const c1 = ptCo(q, "CH₃COOH", "O₂"), c2 = ptCo(q, "C₂H₅OH", "O₂"), co2 = (a * heSo(c1, "CO₂")) / heSo(c1, "CH₃COOH") + (e * heSo(c2, "CO₂")) / heSo(c2, "C₂H₅OH");
    return [yGan(q.o[0], "là # g", es), yGan(q.o[1], "sinh ra là # mol", co2), false, yGan(q.o[3], "thu được # g", (es * H) / 100)]; } },
  /* ----- Hoá học, câu riêng của đề ngẫu nhiên ----- */
  { id: "hhr", has: "thu được pentan-3-one", right: (q) => { const d = q.o.filter((o) => { const r = oxiCuO(theoTenO(o)); return r && tenO(r) === "pentan-3-one"; }); assert.equal(d.length, 1); return d[0]; } },
  { id: "hhr", has: "bromine thế vào vòng benzene của X theo cùng quy luật như ở phenol", right: (q) => {
    // thế ở các vị trí 2, 4, 6 so với nhóm OH còn nguyên tử H; X là phenol có m nhóm CH₃: C₍₆₊ₘ₎H₍₆₊₂ₘ₎O
    const { nhanh } = docBenzene(q.svg, "hình của câu riêng"), oh = nhanh.filter((x) => x.t === "OH"), me = nhanh.filter((x) => x.t === "CH₃");
    assert.ok(oh.length === 1 && me.length + 1 === nhanh.length, "vòng có một nhóm OH, còn lại là nhóm CH₃");
    const vt = (x) => [0, 1, 2, 3, 2, 1][(x.dinh - oh[0].dinh + 6) % 6] + 1, ten_ = me.map(vt).sort().join(",") + "-" + ["", "", "di", "tri"][me.length] + "methylphenol";
    coX(q, me.length === 1 ? me.map(vt)[0] + "-methylphenol" : ten_);
    const k = [1, 3, 5].map((d) => (oh[0].dinh + d) % 6).filter((v) => !nhanh.some((x) => x.dinh === v)).length, m = me.length;
    return "C" + duoi(6 + m) + "H" + duoi(6 + 2 * m - k) + "Br" + duoi(k) + "O"; } },
  { id: "hhr", has: "Để phản ứng hết với 11,28 g phenol", right: (q) => { const nt = ntDe(q), [m] = so(q.q, "với # g phenol"), [c] = so(q.q, "NaOH #%"); ptCo(q, "C₆H₅OH", "NaOH"); return ((m / KL("C₆H₆O", nt)) * KL("NaOH", nt)) / (c / 100); } },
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
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        // đáp án chính xác, không làm tròn, không sai số
        assert.ok(gan(q.ans, want, 1e-9), "đáp án " + q.ans + ", tính được " + want); assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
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
// bộ đọc bắt được hình, công thức, phương trình cố ý viết sai (hình Hoá học lấy cả ở kho giữa kì II)
{
  const tim = (has) => MON.flatMap((m) => m.kho.concat(m.cu)).find((q) => q.q.includes(has)), hinh = (has) => tim(has).svg;
  const m1 = hinh("ℰ = 15 V, điện trở trong r = 1 Ω"), luoi = hinh("đường đặc trưng vôn – ampe của hai điện trở R₁ và R₂");
  const gt1 = { "ℰ": 15, r: 1, "R₁": 2, "R₂": 10, "R₃": 6 };
  // mạch điện: đọc đúng; bỏ một dây, bỏ chấm rẽ nhánh, tên trùng, nguồn thiếu vạch thì báo; đổi giá trị, thêm điện trở thì kết quả đổi
  const a1 = docMach(m1, "thử", gt1); assert.ok(gan(a1.doc("A"), 3) && gan(a1.I("ℰ"), 3) && gan(a1.U("ℰ"), 12) && gan(a1.doc("V"), 10) && gan(a1.I("R₃"), 2) && gan(a1.I("R₁"), 1));
  assert.ok(gan(docMach(m1, "thử", Object.assign({}, gt1, { "R₃": 12 })).doc("V"), 75 / 7));
  assert.ok(gan(a1.them("R₄", 6, "R₃").doc("A"), 15 / 3.4) && gan(a1.them("R₄", 6, "R₂").doc("V"), a1.them("R₄", 6, "R₂").U("R₂")));
  assert.throws(() => docMach(m1.replace('<line x1="135" y1="110" x2="175" y2="110" stroke="ink" stroke-width="2"/>', ""), "thử", gt1), /để hở|chạm đầu một dây|không giải được|nối tắt|rẽ nhánh/);
  assert.throws(() => docMach(m1.replace('<circle cx="60" cy="150" r="3" fill="ink"/>', ""), "thử", gt1), /có chấm/);
  assert.throws(() => docMach(m1.replace(">R₂<", ">R₁<"), "thử", gt1), /đúng một hình/);
  assert.throws(() => docMach(m1.replace('stroke-width="5"', 'stroke-width="2"'), "thử", gt1), /vạch cực âm/);
  assert.throws(() => docMach(m1.replace('<line x1="260" y1="150" x2="280" y2="150" stroke="ink" stroke-width="2"/>', '<line x1="215" y1="150" x2="280" y2="150" stroke="ink" stroke-width="2"/>'), "thử", gt1), /để hở|có chấm|rẽ nhánh/);
  const gm = giaiMach(2, [{ loai: "E", am: 0, duong: 1, E: 12, r: 1 }, { loai: "R", a: 1, b: 0, R: 10 }, { loai: "R", a: 1, b: 0, R: 10 }]); assert.ok(gan(gm.V[1], 10));
  // đồ thị: số trục sai; đọc giá trị trên đường
  assert.throws(() => docLuoi(luoi.replace(">0,3<", ">0,35<"), "thử"), /tỉ lệ/);
  const g = docLuoi(luoi, "thử"); assert.ok(gan(tai(g.duong.find((d) => d.ten === "R₁").net, 4), 0.2) && gan(tai(g.duong.find((d) => d.ten === "R₂").net, 8), 0.2));
  const ct = hinh("Alkane X có công thức cấu tạo"), bz = hinh("Tên thường gọi của X là"), bz2 = hinh("Số sản phẩm khác nhau tối đa");
  // công thức cấu tạo: bỏ một liên kết, ghi sai một nhóm
  assert.throws(() => docCauTao(ct.replace('<line x1="140" y1="61" x2="140" y2="94" stroke="ink" stroke-width="1.5"/>', ""), "thử"), /hoá trị/);
  assert.throws(() => docCauTao(ct.replace('y="110" font-size="15" text-anchor="middle">CH₂<', 'y="110" font-size="15" text-anchor="middle">CH₃<'), "thử"), /hoá trị/);
  // vòng benzene: dời một liên kết đôi sang cạnh kề; tên theo vị trí nhóm thế
  assert.throws(() => docBenzene(bz.replace('x1="153.24" y1="73.8" x2="175.41" y2="86.6"', 'x1="178.64" y1="92.2" x2="178.64" y2="117.8"'), "thử"), /xen kẽ/);
  assert.ok(tenArene(docBenzene(bz, "thử").nhanh) === "m-xylene" && tenArene(docBenzene(bz2, "thử").nhanh) === "o-xylene" && tenArene([{ dinh: 1, t: "CH₃" }, { dinh: 4, t: "CH₃" }]) === "p-xylene");
  assert.ok(theVong([{ dinh: 0, t: "CH₃" }], "Br") === 3 && theVong([{ dinh: 0, t: "CH₃" }, { dinh: 3, t: "CH₃" }], "Br") === 1 && theVong([{ dinh: 0, t: "CH₃" }, { dinh: 2, t: "CH₃" }], "Br") === 3);
  // tên thay thế, số đồng phân, Markovnikov, Zaitsev, đồng phân hình học
  [["CH₃–CH(CH₃)–CH₂–CH₃", "2-methylbutane"], ["CH₃–C(CH₃)₂–CH₃", "2,2-dimethylpropane"], ["CH₂=CH–CH₃", "propene"], ["CH₂=C(CH₃)–CH₃", "2-methylpropene"],
    ["CH≡C–CH(CH₃)–CH₃", "3-methylbut-1-yne"], ["HC≡C–CH₂–CH₃", "but-1-yne"], ["CH₃–CHCl–CH₃", "2-chloropropane"], ["CH₂Br–CH₂Br", "1,2-dibromoethane"],
    ["CH₃–CH(CH₃)–CHBr–CH₃", "2-bromo-3-methylbutane"], ["CH₃–CH₂–CH(C₂H₅)–CH₃", "3-methylpentane"], ["CH₃–C(CH₃)=CH–CH₃", "2-methylbut-2-ene"], ["(CH₃)₂CH–CH₂Cl", "1-chloro-2-methylpropane"]]
    .forEach(([s, t]) => assert.equal(tenThayThe(docCT(s)), t, "tên của " + s));
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map((k) => cauTao(k, "ane").length), [1, 1, 1, 2, 3, 5, 9]);
  assert.deepEqual([2, 3, 4, 5, 6].map((k) => cauTao(k, "ene").length), [1, 1, 3, 5, 13]);
  assert.deepEqual([2, 3, 4, 5, 6].map((k) => cauTao(k, "yne").length), [1, 1, 2, 3, 7]);
  assert.deepEqual([1, 2, 3, 4, 5].map((k) => new Set(cauTao(k, "ane").flatMap((p) => theMot(p, "Cl")).map(chuan)).size), [1, 1, 2, 4, 8]);
  assert.deepEqual([2, 3, 4, 5].map((k) => cauTao(k, "ene").filter(coHinhHoc).length), [0, 0, 1, 1]);
  assert.equal(tenThayThe(congHX(theoTen("propene"), "Br")), "2-bromopropane");
  assert.deepEqual(tachHX(docCT("CH₃–CHBr–CH₂–CH₃")).map(tenThayThe).sort(), ["but-1-ene", "but-2-ene"]);
  assert.equal(tenThayThe(zaitsev(tachHX(docCT("CH₃–CHBr–CH₂–CH₃")))), "but-2-ene");
  assert.ok(coHinhHoc(docCT("CHCl=CHCl")) && !coHinhHoc(docCT("CH₂=CCl₂")) && !coHinhHoc(theoTen("2-methylbut-2-ene")));
  assert.throws(() => docCT("CH₃–CH₂=CH₃"), /hoá trị/);
  // phương trình, số
  assert.ok(canBang("CH₃–C≡CH + AgNO₃ + NH₃ → CH₃–C≡CAg + NH₄NO₃") && !canBang("C₇H₁₆ + 11O₂ → 7CO₂ + 7H₂O") && canBang("R–Cl + NaOH → R–OH + NaCl"));
  assert.deepEqual("Có CH₂=CH₂ + H₂O → CH₃–CH₂OH và C₆H₆ + 3H₂ → C₆H₁₂.".match(PT), ["CH₂=CH₂ + H₂O → CH₃–CH₂OH", "C₆H₆ + 3H₂ → C₆H₁₂"]);
  assert.ok(canBang("C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O") && "Có C₆H₅OH + Na₂CO₃ ⇌ C₆H₅ONa + NaHCO₃.".match(PT)[0] === "C₆H₅OH + Na₂CO₃ ⇌ C₆H₅ONa + NaHCO₃");
  // hợp chất chứa oxygen: tên như sách, bậc alcohol, oxi hoá bằng CuO, khử bằng NaBH₄, tách nước, nhóm CH₃–CO–
  [["CH₃–CH(OH)–CH₃", "propan-2-ol"], ["CH₃–CH(CH₃)–CH(OH)–CH₃", "3-methylbutan-2-ol"], ["CH₂=CH–CH₂–OH", "prop-2-en-1-ol"], ["CH₂OH–CH(OH)–CH₂OH", "propane-1,2,3-triol"],
    ["CH₃–CH(OH)–CH(OH)–CH₂–CH₃", "pentane-2,3-diol"], ["CH₃–CH(CH₃)–CH₂–CHO", "3-methylbutanal"], ["HCHO", "methanal"], ["CH₃–CO–CH₂–CH₃", "butanone"],
    ["CH₃–CH₂–CO–CH₂–CH₃", "pentan-3-one"], ["CH₃–CO–CH(CH₃)–CH₃", "3-methylbutan-2-one"], ["CH₃–CH(CH₃)–COOH", "2-methylpropanoic acid"], ["CH₂=CH–COOH", "propenoic acid"],
    ["CH₃–C(CH₃)=CH–COOH", "3-methylbut-2-enoic acid"]].forEach(([s, ten_]) => assert.equal(tenO(docCT(s)), ten_, "tên của " + s));
  assert.ok(bacAlcohol(theoTenO("2-methylpropan-2-ol")) === 3 && oxiCuO(theoTenO("2-methylpropan-2-ol")) === null && tenO(oxiCuO(theoTenO("propan-2-ol"))) === "propanone");
  assert.ok(tenO(khuCO(theoTenO("butanone"))) === "butan-2-ol" && tenO(khuCO(theoTenO("propanal"))) === "propan-1-ol");
  assert.ok(tachNuoc(theoTenO("butan-2-ol")).length === 2 && tenThayThe(zaitsev(tachNuoc(theoTenO("butan-2-ol")))) === "but-2-ene" && tachNuoc(theoTenO("2-methylpropan-2-ol")).length === 1);
  assert.ok(coCH3CO(theoTenO("butanone")) && !coCH3CO(theoTenO("pentan-3-one")) && coCH3CO(theoTenO("ethanal")) && !coCH3CO(theoTenO("propanal")));
  assert.throws(() => docCT("CH₃–CO–OH–CH₃"), /hoá trị|đọc/);
  // công thức cấu tạo trong hình có nhóm O, OH: đổi OH thành O, bỏ một nét của liên kết đôi C=O thì sai hoá trị
  const ru = hinh("Alcohol X có công thức cấu tạo như hình bên"), an = hinh("Hợp chất carbonyl X có công thức cấu tạo như hình bên");
  assert.equal(tenO(docCauTao(ru, "thử")), "2-methylbutan-2-ol"); assert.equal(tenO(docCauTao(an, "thử")), "2,2-dimethylpropanal");
  assert.throws(() => docCauTao(ru.replace(/>OH</, ">O<"), "thử"), /hoá trị/);
  assert.throws(() => docCauTao(an.replace(/<line [^>]*\/>(?![\s\S]*<line)/, ""), "thử"), /hoá trị/);
  assert.deepEqual(ctTrong("Cho propyne (CH₃–C≡CH) và (CH₃)₂CH–CH₂Cl (X là CH₃–CHCl–CH₃), mắt xích –CH₂–CH(CH₃)–."), ["CH₃–C≡CH", "(CH₃)₂CH–CH₂Cl", "CH₃–CHCl–CH₃"]);
  assert.ok(val("1 800") === 1800 && gan(val("−1,6 · 10⁻¹⁹"), -1.6e-19) && gan(val("10⁻⁸"), 1e-8) && gan(val("−10⁻⁸"), -1e-8) && sci(1.6e14) === "1,6 · 10¹⁴" && sci(8.64e-4) === "8,64 · 10⁻⁴");
  // đổi số liệu của đề thì đáp án tính được đổi theo
  const r5 = CHECKS.find((c) => c.has === "bếp điện có ghi 220 V – 1 100 W").right, q5 = tim("bếp điện có ghi 220 V – 1 100 W");
  assert.ok(gan(r5(q5), 891) && !gan(r5(Object.assign({}, q5, { q: q5.q.replace("giảm còn 198 V", "giảm còn 200 V") })), 891));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: “năm 1987”)
    assert.ok(!/(?<![,\d])(?<!năm )\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (C₆H₁₄, C₁), không viết C6H14
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|amoniac|mangan|ozon|oxy|ankan|anken|ankin|aren|benzen|toluen|etilen|axetilen|propen|metan|etan|cu-lông|culong|coulông)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s), at + ": đơn vị viết khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// mọi phương trình hoá học trong câu Hoá học cân bằng; mũi tên chỉ dùng trong phương trình
let soPT = 0;
HH.kho.forEach((q) => chu(q).forEach((s) => {
  (s.match(PT) || []).forEach((pt) => { assert.ok(canBang(pt), ten.get(q) + ": phương trình chưa cân bằng: " + pt); soPT++; });
  assert.ok(!/→|⟶|⇌/.test(s.replace(PT, "")), ten.get(q) + ": mũi tên ngoài phương trình: " + s);
}));
assert.ok(soPT > 0, "có phương trình hoá học");
// công thức cấu tạo thu gọn trong mọi trường chữ của câu Hoá học đọc được, đúng hoá trị (trừ chất có gốc C₆H₅, nhóm COOH, kim loại, gốc R;
// không tính kí hiệu liên kết như “C–C”, “C=C”, “C–Cl”, phần mạch như “≡CH”)
let soCT = 0;
HH.kho.forEach((q) => chu(q).forEach((s) => ctTrong(s).filter((f) => /^[A-Z(]/.test(f) && !/C₆H|COO|Ag|R–/.test(f) && !/^\(?[A-Z][a-z]?(?:[–=≡][A-Z][a-z]?)*\)?$/.test(f)).forEach((f) => {
  try { docCT(f); soCT++; } catch (e) { assert.fail(ten.get(q) + ": công thức cấu tạo “" + f + "”: " + e.message); } })));
assert.ok(soCT >= 20, "đọc lại các công thức cấu tạo thu gọn");
// Vật lí không có phương trình hoá học
VL.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/→|⟶|⇌/.test(s), ten.get(q) + ": mũi tên trong câu Vật lí: " + s)));

/* ---------- lời dặn, mức độ, ma trận ---------- */
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith("Một số câu cần máy tính cầm tay.") && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “Một số câu cần máy tính cầm tay.”");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi, cùng các ý; câu riêng chỉ ở ô có rút
  if (m.RIENG) {
    const nt = bank(m.pool.id).note; assert.ok(nt && m.NHAC.filter((s) => !/ba phần tư/.test(s)).every((s) => nt.includes(s)) && nt.endsWith("Một số câu cần máy tính cầm tay."), m.pool.id + ": lời dặn của đề ngẫu nhiên");
    m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  }
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book)
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-(\d+) \| (?:\*\*[^|*]+\*\* · )?Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[3], { ten: x[4].trim(), anh: +x[2] }]));
    const bai = [...new Set(m.BAI.flatMap((b) => b[1]))];
    m.BAI.forEach(([t, b]) => assert.equal(t, b.map((k) => ml[k].ten).join(". "), m.ma + ": chủ đề là tên các Bài " + b.join(", ") + " theo mục lục"));
    // các bài nằm giữa phạm vi mà không có chủ đề riêng là bài ôn tập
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc11-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   9-khtn.js (điện, alcohol, acid hữu cơ), 10-vatli.js, 10-hoahoc.js, 12-vatli.js, 12-hoahoc.js (cả câu “Lớp 11 · …” của đề thi thử) và hai đề
   cố định của kho giữa kì II cùng môn, và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn,
   công thức hoá học (“CH₃–CH₂–CHO”, “Na₂CO₃”: câu Hoá học cuối năm nhiều lựa chọn là công thức, cặp chữ của công thức như “CH₂ CH₃” không
   cho biết hai câu hỏi giống nhau), cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "theo danh pháp thay thế", "công thức cấu tạo", "trình bày lời giải",
    "điều kiện chuẩn", "ở điều kiện thường", "công thức chung của các", "chất có công thức", "công thức phân tử", "đồng phân cấu tạo", "cường độ điện trường",
    "hiệu điện thế", "điện tích điểm", "bao nhiêu", "sau đây", "cường độ dòng điện", "suất điện động", "điện trở trong", "công suất điện", "năng lượng điện",
    "mạch điện", "nguồn điện", "điện trở"];
  const CT_ = /(?<![\p{L}\p{N}₀-₉])(?:\(?[A-Z][a-z]?[₀-₉]*\)?[₀-₉]*)+(?:[–=≡](?:\(?[A-Z][a-z]?[₀-₉]*\)?[₀-₉]*)+)*(?![\p{L}])/gu;
  const cap2 = (s) => { let t = String(s).normalize("NFC").replace(CT_, " | ").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["9-khtn.js", "10-vatli.js", "10-hoahoc.js", "12-vatli.js", "12-hoahoc.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:vatli|hoahoc)11-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu, và mọi cặp câu ôn với câu cùng chủ đề của kho giữa kì II. Đáp án là số (trả lời ngắn,
   lựa chọn đúng dạng “1 210 Ω”; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”,
   “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án
   từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì
   không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:°C|°|g\\/mol|V\\/m|m\\/s²|m\\/s|kW\\.h|kW|kJ|A\\.h|μF|μC|μJ|nC|mC|mN|mJ|mol|tấn|phút|đồng|kg|cm|mL|ns|Ω|V|N|J|L|A|W|g|m|C|F|s|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["có độ lớn", "độ lớn bằng", "cùng độ lớn", "độ lớn của", "điện tích âm", "khoảng cách từ", "vuông góc với", "hiệu điện thế",
  "cường độ điện", "độ điện trường", "của điện trường", "mang điện tích", "hai điện tích", "của điện tích", "ngược chiều nhau", "thế năng điện",
  "cường độ dòng", "độ dòng điện", "của dòng điện", "dòng điện chạy", "suất điện động", "điện động của", "của nguồn điện", "điện trở của", "của vật dẫn",
  "các điện tích", "điện tích dương", "electron tự do", "các electron tự", "năng lượng điện", "công suất điện", "của đoạn mạch", "trong đoạn mạch",
  "của tụ điện", "hai bản tụ", "của hai quả", "hai quả cầu", "điện tích thử", "điện thế tại", "thế tại m", "giữa hai bản", "điện thế giữa", "thế giữa hai", "vectơ cường độ", "điện trường tại",
  "có liên kết", "một liên kết", "liên kết đôi", "liên kết đơn", "liên kết π"]);
const laPT = (s) => { const m = String(s).match(PT); return m && m.length === 1 && m[0] === String(s).trim(); };
const laCT = (s) => { const f = ctTrong(s); return f.length === 1 && f[0] === String(s).trim(); };
const cungCT = (a, b) => { try { return a === b || cungChat(docCT(a), docCT(b)); } catch (e) { return false; } };
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [], PTd = null, CTd = null;
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") {
      const x = soDV.exec(q.o[0]);
      if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }];
      else if (laPT(q.o[0])) PTd = q.o[0];
      else if (laCT(q.o[0])) CTd = q.o[0];
      else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; }
    }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (PTd && chu(p).some((s) => (s.match(PT) || []).includes(PTd))) lo.push(at + PTd);
      if (CTd && ngoaiSai.some((s) => ctTrong(s).some((f) => cungCT(f, CTd)))) chuLo.push(at + CTd);
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[2] && b[0] === q.topic));
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N11-ck2-vatli-hoahoc): vl1#9 (1 C = 1 A.s) chung cụm “= 1 A” với cường độ dòng điện qua nhánh R₁, R₂ ở lời giải câu tự
// luận vl1#19 và cường độ dòng điện ở lời giải vl2#18, không nói gì về đơn vị culông. Phiên RS11: vlgk2#20 (điện dung cho biết điện tích
// mà tụ tích được ứng với mỗi vôn) chung cụm “tụ tích được” với đề bài vl1#6, ý a của vl2#7 (cho số liệu, so điện tích hai tụ), lời giải
// chỉ dùng C = Q/U như mọi câu tính, không nói điện dung cho biết điều gì.
const DA_XEM = ["vl1#19 → vl1#9: = 1 a", "vl2#18 → vl1#9: = 1 a", "vl1#6 → vlgk2#20: tụ tích được", "vl2#7 → vlgk2#20: tụ tích được"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 1 210 Ω”, “là 288 kW.h”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Trên vỏ một chiếc pin có ghi 1,5 V");
  assert.deepEqual(thuLo([tim("bóng đèn có ghi 220 V – 40 W"), gia(khac, "Ví dụ R = 1 210 Ω.")]), ["1 210 Ω"]);
  assert.deepEqual(thuLo([tim("bóng đèn có ghi 220 V – 40 W"), gia(khac, "Ví dụ U = 1 210 V.")]), []);
  assert.deepEqual(thuLo([tim("Một chiếc quạt sưởi 1 600 W"), gia(khac, "Điện năng dùng là 1,2 kW.h.")]), ["1,2 kW.h"]);
  assert.deepEqual(thuLo([tim("ở bên trong pin, lực lạ"), gia(khac, "Lực lạ đưa điện tích dương về cực dương.")]), ["tích dương về", "dương về cực", "về cực dương"]);
  // đáp án là công thức cấu tạo: tìm cùng chất (viết theo chiều nào cũng vậy), không tìm chuỗi chữ của công thức
  const io = tim("Chất nào sau đây có phản ứng tạo iodoform");
  assert.deepEqual(thuLo([io, gia(khac, "Ví dụ CH₃–CH₂–CH₂–CO–CH₃.")]), [io.o[0]]);
  assert.deepEqual(thuLo([io, gia(khac, "Ví dụ CH₃–CH₂–CO–CH₂–CH₃ và CH₃–CH₂–CH₂–CH₂–CH₃.")]), []);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (TU_CHUNG_GOC: tên chủ đề, thuật ngữ, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải
   có ít nhất 5 từ có chữ. */
const TU_CHUNG_GOC = [...CU_VL, ...MOI_VL, ...CU_HH, ...MOI_HH, "mỗi ý sau đúng hay sai", "trình bày lời giải", "lấy k = 9 · 10⁹ nm²/c²", "bỏ qua tác dụng của trọng lực",
  "khối lượng electron 9,1 · 10⁻³¹ kg", "lấy |e| = 1,6 · 10⁻¹⁹ c", "cường độ điện trường", "điện trường đều", "hiệu điện thế", "điện tích điểm", "đường sức điện",
  "cường độ dòng điện", "suất điện động", "điện trở trong", "đường đặc trưng vôn – ampe", "định luật ohm đối với toàn mạch", "tiết diện thẳng", "electron tự do",
  "năng lượng điện tiêu thụ", "năng lượng điện", "công suất điện", "nhiệt dung riêng của nước là 4 200 j/(kg.k)", "cho mạch điện như hình bên", "bỏ qua điện trở của dây nối",
  "điện trở không đáng kể", "điện trở rất lớn", "hiệu điện thế định mức", "công suất định mức", "mạch ngoài", "mạch kín", "nguồn điện", "điện lượng",
  "thể tích mol khí ở điều kiện chuẩn là 24,79 l/mol", "ở điều kiện chuẩn", "theo danh pháp thay thế", "công thức cấu tạo", "công thức phân tử", "đồng phân cấu tạo",
  "vòng benzene", "nước bromine", "dẫn xuất monochlorine", "quy tắc markovnikov", "quy tắc zaitsev", "đồng phân hình học"];
const TU_CHUNG = TU_CHUNG_GOC.map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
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
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 11 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng, " + soCT + " công thức cấu tạo thu gọn đọc lại).");
console.log("MATH OK");
