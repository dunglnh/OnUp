// Kiểm tra ngân hàng Vật lí 11 và Hoá học 11 giữa kì II của Phiên N11-gk2-vatli-hoahoc (data/banks/11-vatli.js, data/banks/11-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc10-gk2.js,
// tests/vatli-hoahoc12-gk2.js. Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề,
// đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 16–21): định luật Coulomb (lực tổng hợp tính bằng vectơ trên mặt phẳng, điểm có lực tổng hợp bằng 0), cường độ điện trường
// của điện tích điểm, nguyên lí chồng chất (vectơ), điện trường đều E = U/d, hạt bụi lơ lửng, gia tốc của electron; công của lực điện
// A = qEd (d là hình chiếu có dấu), thế năng điện, điện thế, hiệu điện thế; tụ điện Q = CU, W = CU²/2, ghép nối tiếp, song song. Hình đọc
// lại bằng code: đường sức của điện tích điểm (dấu của điện tích theo chiều mũi tên, khoảng cách các điểm tới điện tích); hai bản phẳng
// (dấu của mỗi bản, đường sức, quỹ đạo parabol lệch về bản nào, điểm M vẽ đúng tỉ lệ); bộ tụ (điện dung tương đương giải như mạng điện,
// không tin chữ của đề).
// Hoá học (Bài 15–17, 19): công thức cấu tạo thu gọn đọc thành phân tử (kiểm hoá trị), tên thay thế tính theo quy tắc của sách (mạch chính,
// đánh số, nhánh theo chữ cái), đếm đồng phân cấu tạo và hình học bằng cách liệt kê, quy tắc Markovnikov, quy tắc Zaitsev, sản phẩm thuỷ
// phân, số sản phẩm thế ở vòng benzene (xét đối xứng của vòng); công thức cấu tạo vẽ trong hình (nhóm nguyên tử, liên kết đơn, đôi) và
// vòng benzene (ba liên kết đôi xen kẽ, nhóm thế ở đỉnh nào) đọc lại bằng code; mọi phương trình (“→”) cân bằng; tính theo phương trình
// (nguyên tử khối đề cho, đúng bảng; thể tích mol khí 24,79 L/mol), hiệu suất; nhiệt độ sôi theo Bảng 15.2 của sách.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; dấu thanh, tên chất như sách),
// lời dặn (phạm vi, trường học khác phạm vi; không ghi số câu từng mức, “Có lời giải từng câu.”), môn, lịch thi và phạm vi của gk2-l11,
// mức độ và ma trận 10 – 8 – 7 (chủ đề là tên các bài nối bằng “. ” theo mục lục trong README của cuốn), mỗi chủ đề ít nhất 10 câu chấm tự
// động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, 1–2 câu tự
// luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba
// và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở
// DA_XEM), đề bài không gần trùng câu của 9-khtn.js, 10-vatli.js, 10-hoahoc.js, 12-vatli.js, 12-hoahoc.js (cặp hai âm tiết chung). Có sách
// ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi
// kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// (Mô tả đầy đủ: tests/README.md, mục 3, “Lớp 11”.)
// Chạy: node tests/vatli-hoahoc11-gk2.js → in MATH OK.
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
   BAI: chủ đề và các bài của chủ đề (tên các bài nối bằng “. ”, đối chiếu mục lục); KHONG: bài trong mục lục nằm giữa phạm vi mà không
   có chủ đề riêng; NHAC: các ý lời dặn phải có (phạm vi, trường học khác phạm vi). */
const CHU_DE_VL = ["Lực tương tác giữa các điện tích", "Khái niệm điện trường. Điện trường đều", "Thế năng điện. Điện thế", "Tụ điện"];
const CHU_DE_HH = ["Alkane", "Hydrocarbon không no", "Arene (Hydrocarbon thơm)", "Dẫn xuất halogen"];
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-11", ki: "vl", PHAM_VI: "Vật lí: Bài 16–21.",
    BAI: [[CHU_DE_VL[0], [16]], [CHU_DE_VL[1], [17, 18]], [CHU_DE_VL[2], [19, 20]], [CHU_DE_VL[3], [21]]], KHONG: {},
    NHAC: ["Vật lí 11, Bài 16–21", "Chương IV (dòng điện, Bài 22–23)", "học kì II bắt đầu từ Bài 13"] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-11", ki: "hh", PHAM_VI: "Hoá học: Bài 15–17, 19.",
    BAI: [[CHU_DE_HH[0], [15]], [CHU_DE_HH[1], [16]], [CHU_DE_HH[2], [17]], [CHU_DE_HH[3], [19]]], KHONG: { 18: /^Ôn tập/ },
    NHAC: ["Hoá học 11, Bài 15–17 và Bài 19", "Bài 20 (alcohol)"] }
];
const ten = new Map(), monCua = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-gk2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-gk2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Giữa kì II · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Giữa kì II · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì II lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi gk2-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk2-l11 ghi “" + m.PHAM_VI + "”");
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

/* ---------- vật lí: điện tích, điện trường (toạ độ tính bằng mét) ---------- */
const K = 9e9, CM = 0.01;
const kDe = (q) => { const [k] = so(q.q, "Lấy k = # Nm²/C²"); assert.equal(k, K, "k = 9 · 10⁹ Nm²/C² (viết như sách)"); return k; };
// vectơ cường độ điện trường do điện tích Q đặt ở P gây ra tại M
const Ev = (Q, P, M) => { const d = [M[0] - P[0], M[1] - P[1]], r = Math.hypot(d[0], d[1]); return [(K * Q * d[0]) / r ** 3, (K * Q * d[1]) / r ** 3]; };
const cong = (...v) => [sum(v.map((x) => x[0])), sum(v.map((x) => x[1]))];
const doDai = (v) => Math.hypot(v[0], v[1]);
// điện dung ghi trong đề: “C₁ = 1,5 μF” → { C₁: 1.5 }
const dienDung = (s) => Object.fromEntries([...s.matchAll(new RegExp("(C[₁₂₃₄]) = (" + NUM + ") μF", "gu"))].map((m) => [m[1], val(m[2])]));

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
// điểm có tên: chấm ink bán kính 3 và tên chữ đậm một chữ cái gần nhất (trong 20)
const tenDiem = (svg, at) => {
  const T = texts(svg).filter((t) => t.b && /^[A-Z]$/.test(t.t)), o = {};
  tags(svg, "circle").filter((c) => +c.r === 3 && c.fill === "ink").forEach((c) => { const p = [+c.cx, +c.cy], t = T.filter((u) => dist([u.at[0] + 5, u.at[1] - 5], p) < 20);
    assert.equal(t.length, 1, at + ": chấm ở (" + p + ") cần đúng một tên"); assert.ok(!(t[0].t in o), at + ": hai chấm cùng tên " + t[0].t); o[t[0].t] = p; });
  return o;
};

/* Đường sức của điện tích điểm: điện tích là hình tròn bán kính từ 10 (nền surface, viền ink); mọi đường sức (đoạn acc) nằm trên một tia đi
   ra từ tâm, cách đều nhau về góc, mỗi đường đúng một mũi tên (tam giác acc) nằm trên nó; mũi tên ra xa tâm thì điện tích dương, hướng vào
   tâm thì điện tích âm (mọi mũi tên cùng một kiểu). Trả về dấu, tâm và khoảng cách từ các điểm có tên (nằm trên đường sức) tới tâm. */
const docDienTich = (svg, at) => {
  const C = tags(svg, "circle").filter((c) => +c.r >= 10 && c.fill === "surface" && c.stroke === "ink");
  assert.equal(C.length, 1, at + ": một điện tích (hình tròn)"); const O = [+C[0].cx, +C[0].cy];
  const D = tags(svg, "line").filter((l) => l.stroke === "acc").map(ends), M = tags(svg, "polygon").filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points)));
  assert.ok(D.length >= 6 && M.length === D.length, at + ": mỗi đường sức một mũi tên");
  const goc = D.map(([a, b]) => { assert.ok(denDoan(O, a, b) > 10 && Math.abs((a[0] - O[0]) * (b[1] - O[1]) - (a[1] - O[1]) * (b[0] - O[0])) < 0.5 * dist(a, b), at + ": đường sức nằm trên tia đi ra từ tâm");
    return Math.atan2(b[1] - O[1], b[0] - O[0]); }).sort((x, y) => x - y);
  goc.forEach((g, k) => { const h = k + 1 < goc.length ? goc[k + 1] : goc[0] + 2 * Math.PI; assert.ok(Math.abs(h - g - (2 * Math.PI) / goc.length) < 0.01, at + ": đường sức cách đều nhau về góc"); });
  const dau = M.map((m) => { const tr = D.filter(([a, b]) => denDoan(m.dau, a, b) < 1 && denDoan(m.goc, a, b) < 1); assert.equal(tr.length, 1, at + ": mũi tên nằm trên một đường sức");
    const r = [m.goc[0] - O[0], m.goc[1] - O[1]]; return Math.sign(r[0] * m.v[0] + r[1] * m.v[1]); });
  assert.ok(dau.every((d) => d === dau[0]) && dau[0] !== 0, at + ": mọi mũi tên cùng hướng ra xa hay cùng hướng vào điện tích");
  const P = tenDiem(svg, at); Object.values(P).forEach((p) => assert.ok(D.some(([a, b]) => denDoan(p, a, b) < 0.5), at + ": điểm có tên nằm trên một đường sức"));
  chuHinh(svg, at);
  return { dau: dau[0], O, diem: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, dist(p, O)])) };
};

/* Hai bản phẳng: hai hình chữ nhật nền line viền ink, nằm ngang, cùng bề rộng, thẳng hàng; dấu của mỗi bản là các chữ “+” hay “−” (một kiểu
   mỗi bản) ngay phía ngoài bản (cách mép dưới 30); đường sức (đoạn acc, nếu có) thẳng đứng nối hai bản, cách đều nhau, mỗi đường một mũi
   tên chỉ từ bản dương sang bản âm. Quỹ đạo (polyline ink) bắt đầu ở giữa hai bản, bên trái mép bản, đi ngang rồi theo một parabol
   y = y₀ + a(x − x₀)² với x₀ là mép trái của bản; nhãn của quỹ đạo là chữ ngay sau điểm cuối. */
const docBanPhang = (svg, at) => {
  const R_ = tags(svg, "rect").filter((r) => r.fill === "line" && r.stroke === "ink").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height }));
  assert.ok(R_.length === 2 && R_.every((r) => r.w > 5 * r.h) && R_[0].x === R_[1].x && R_[0].w === R_[1].w, at + ": hai bản phẳng nằm ngang, bằng nhau, đặt đối diện");
  const [tren, duoi] = R_.sort((a, b) => a.y - b.y), T = texts(svg);
  const dauBan = (r, ngoai) => { const s = T.filter((t) => /^[+−]$/.test(t.t) && t.at[0] >= r.x && t.at[0] <= r.x + r.w && (ngoai < 0 ? t.at[1] < r.y && t.at[1] > r.y - 30 : t.at[1] > r.y + r.h && t.at[1] < r.y + r.h + 30));
    assert.ok(s.length >= 3 && s.every((t) => t.t === s[0].t), at + ": dấu của bản ghi đủ, một kiểu"); return s[0].t === "+" ? 1 : -1; };
  const dT = dauBan(tren, -1), dD = dauBan(duoi, 1); assert.equal(dT * dD, -1, at + ": hai bản tích điện trái dấu");
  const yT = tren.y + tren.h, yD = duoi.y, D = tags(svg, "line").filter((l) => l.stroke === "acc").map(ends), M = tags(svg, "polygon").filter((p) => p.fill === "acc").map((p) => muiTen(pts(p.points)));
  if (D.length) {
    assert.ok(D.every(([a, b]) => a[0] === b[0] && Math.min(a[1], b[1]) === yT && Math.max(a[1], b[1]) === yD), at + ": đường sức thẳng đứng nối hai bản");
    const xs = D.map(([a]) => a[0]).sort((x, y) => x - y); xs.slice(1).forEach((x, k) => assert.ok(Math.abs(x - xs[k] - (xs[1] - xs[0])) < 0.01, at + ": đường sức cách đều"));
    assert.equal(M.length, D.length, at + ": mỗi đường sức một mũi tên");
    M.forEach((m) => { assert.ok(D.some(([a]) => Math.abs(m.dau[0] - a[0]) < 0.01), at + ": mũi tên nằm trên đường sức"); assert.ok(Math.sign(m.v[1]) === (dT > 0 ? 1 : -1), at + ": đường sức đi từ bản dương sang bản âm"); });
  } else assert.equal(M.length, 0, at + ": mũi tên không nằm trên đường sức nào");
  const Q = tags(svg, "polyline").filter((p) => p.stroke === "ink").map((p) => { const P = pts(p.points), ya = (yT + yD) / 2, x0 = tren.x;
    assert.ok(Math.abs(P[0][1] - ya) < 0.01 && P[0][0] < x0, at + ": hạt bay vào ở giữa hai bản, từ phía trái");
    // a theo bình phương nhỏ nhất trên các điểm sau mép bản; mọi điểm lệch khỏi parabol dưới 0,05 (toạ độ làm tròn 0,01)
    const X = P.filter((q) => q[0] > x0).map((q) => [(q[0] - x0) ** 2, q[1] - ya]), a = X.length ? X.reduce((s, [u, v]) => s + u * v, 0) / X.reduce((s, [u]) => s + u * u, 0) : 0;
    P.forEach((q, k) => { assert.ok(Math.abs(q[1] - (ya + a * Math.max(0, q[0] - x0) ** 2)) < 0.05 && q[1] > yT && q[1] < yD, at + ": quỹ đạo là parabol nằm giữa hai bản"); if (k) assert.ok(q[0] > P[k - 1][0], at + ": quỹ đạo đi từ trái sang phải"); });
    const e = P[P.length - 1], nh = T.filter((t) => dist(t.at, [e[0] + 4, e[1] + 5]) < 1); assert.equal(nh.length, 1, at + ": quỹ đạo có nhãn");
    // lệch về phía bản nào (dấu của bản đó): a < 0 lệch lên bản trên; đi thẳng: 0
    return { nhan: nh[0].t, veBan: Math.abs(a) < 1e-9 ? 0 : a < 0 ? dT : dD };
  });
  chuHinh(svg, at);
  return { dT, dD, yT, yD, d: yD - yT, diem: tenDiem(svg, at), quyDao: Q };
};

/* Bộ tụ: tụ là hai đoạn ink nét 3 song song, dài bằng nhau, cách nhau 10; dây là đoạn ink nét 2; đầu dây chạm trung điểm bản tụ, chạm đầu
   hay nằm trên một dây khác thì nối với nhau; A, B là vòng tròn bán kính 4 nối với dây. Tên tụ: chữ “C” kèm chỉ số gần tụ nhất. Điện dung
   tương đương giữa A và B tính như mạng điện (bảo toàn điện tích ở mỗi nút): giải hệ với V_A = 1, V_B = 0. */
const docBoTu = (svg, at, C) => {
  const L3 = tags(svg, "line").filter((l) => l.stroke === "ink" && +l["stroke-width"] === 3).map(ends), L2 = tags(svg, "line").filter((l) => l.stroke === "ink" && +l["stroke-width"] === 2).map(ends);
  const tuDs = [], dung = new Set();
  L3.forEach((a, i) => L3.forEach((b, j) => { if (j <= i || dung.has(i) || dung.has(j)) return; const ma = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2], mb = [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2];
    const da = [a[1][0] - a[0][0], a[1][1] - a[0][1]], db = [b[1][0] - b[0][0], b[1][1] - b[0][1]];
    if (Math.abs(da[0] * db[1] - da[1] * db[0]) < 1e-6 && Math.abs(dist(ma, mb) - 10) < 0.01 && Math.abs(dist(...a) - dist(...b)) < 0.01 && Math.abs((mb[0] - ma[0]) * da[0] + (mb[1] - ma[1]) * da[1]) < 1e-6) { tuDs.push({ a: ma, b: mb }); dung.add(i); dung.add(j); } }));
  assert.equal(dung.size, L3.length, at + ": mọi bản tụ đi thành cặp");
  const T = texts(svg).filter((t) => /^C[₀-₉]+$/.test(t.t));
  tuDs.forEach((t) => { const m = [(t.a[0] + t.b[0]) / 2, (t.a[1] + t.b[1]) / 2], g = T.map((u) => [dist(u.at, m), u.t]).sort((x, y) => x[0] - y[0]); assert.ok(g.length && g[0][0] < 34 && (g.length === 1 || g[1][0] > g[0][0] + 10), at + ": tên tụ ở gần tụ"); t.ten = g[0][1]; });
  assert.equal(new Set(tuDs.map((t) => t.ten)).size, tuDs.length, at + ": tên tụ không trùng");
  // nút: các điểm nối
  const diem = [], cha = [], tim = (i) => (cha[i] === i ? i : (cha[i] = tim(cha[i]))), hop = (i, j) => { cha[tim(i)] = tim(j); };
  const nut = (p) => { let k = diem.findIndex((q) => same(p, q, 0.05)); if (k < 0) { diem.push(p); cha.push(diem.length - 1); k = diem.length - 1; } return k; };
  L2.forEach(([a, b]) => hop(nut(a), nut(b)));
  tuDs.forEach((t) => { t.na = nut(t.a); t.nb = nut(t.b); });
  const AB = tags(svg, "circle").filter((c) => +c.r === 4).map((c) => [+c.cx, +c.cy]), tenAB = texts(svg).filter((t) => t.b && /^[AB]$/.test(t.t));
  assert.equal(AB.length, 2, at + ": hai đầu A, B"); const nAB = {};
  AB.forEach((p) => { const t = tenAB.filter((u) => dist(u.at, p) < 16); assert.equal(t.length, 1, at + ": tên đầu mạch"); nAB[t[0].t] = nut(p); });
  // đầu dây nằm trên dây khác
  diem.forEach((p, k) => L2.forEach(([a, b]) => { if (denDoan(p, a, b) < 0.05) hop(k, nut(a)); }));
  // mỗi đầu dây chạm bản tụ, đầu dây khác, hay A, B; mọi bản tụ có dây
  L2.forEach(([a, b]) => [a, b].forEach((p) => { const k = nut(p), n = diem.filter((q, j) => tim(j) === tim(k)).length; assert.ok(n >= 2 || tuDs.some((t) => same(p, t.a) || same(p, t.b)) || AB.some((q) => same(p, q)), at + ": đầu dây (" + p + ") để hở"); }));
  tuDs.forEach((t) => assert.ok(L2.some(([a, b]) => same(a, t.a) || same(b, t.a)) && L2.some(([a, b]) => same(a, t.b) || same(b, t.b)), at + ": " + t.ten + " có dây nối hai bản"));
  // giải: các nút gốc
  const goc = [...new Set(diem.map((_, k) => tim(k)))], thu = new Map(goc.map((g, i) => [g, i])), n = goc.length;
  const Gm = [...Array(n)].map(() => Array(n).fill(0));
  tuDs.forEach((t) => { const i = thu.get(tim(t.na)), j = thu.get(tim(t.nb)), c = C[t.ten]; assert.ok(c > 0, at + ": thiếu điện dung của " + t.ten); assert.notEqual(i, j, at + ": " + t.ten + " bị nối tắt"); Gm[i][j] -= c; Gm[j][i] -= c; Gm[i][i] += c; Gm[j][j] += c; });
  const iA = thu.get(tim(nAB.A)), iB = thu.get(tim(nAB.B)), an = [...Array(n).keys()].filter((k) => k !== iA && k !== iB);
  assert.notEqual(iA, iB, at + ": A và B bị nối tắt");
  const V = Array(n).fill(0); V[iA] = 1;
  if (an.length) { const Mx = an.map((r) => an.map((c) => Gm[r][c]).concat(-Gm[r][iA])); // khử Gauss
    for (let c = 0; c < an.length; c++) { let p = c; for (let r = c + 1; r < an.length; r++) if (Math.abs(Mx[r][c]) > Math.abs(Mx[p][c])) p = r; [Mx[c], Mx[p]] = [Mx[p], Mx[c]]; assert.ok(Math.abs(Mx[c][c]) > 1e-12, at + ": nút không nối với tụ nào");
      for (let r = 0; r < an.length; r++) if (r !== c) { const f = Mx[r][c] / Mx[c][c]; for (let k = c; k <= an.length; k++) Mx[r][k] -= f * Mx[c][k]; } }
    an.forEach((k, i) => (V[k] = Mx[i][an.length] / Mx[i][i])); }
  const Ctd = Gm[iA].reduce((s, g, k) => s + g * V[k], 0);
  chuHinh(svg, at);
  return { Ctd, ten: tuDs.map((t) => t.ten).sort() };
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
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Cl: 35.5, K: 39, Mn: 55, Br: 80, Ag: 108 };
const KL = (f, nt = NTK) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in nt, "thiếu nguyên tử khối của " + e + " (" + f + ")"); return s + nt[e] * c; }, 0);
// chất trong phương trình: hệ số, công thức (có thể là công thức cấu tạo thu gọn với –, =, ≡; R là gốc hydrocarbon)
const CHAT = "(?:\\d+)?(?:[A-Z][a-z]?|\\()[A-Za-z₀-₉()–=≡]*";
const PT = new RegExp(`(?<![\\p{L}\\p{N}₀-₉–=≡])${CHAT}(?: \\+ ${CHAT})* → ${CHAT}(?: \\+ ${CHAT})*`, "gu");
const loai = (t) => { const m = /^(\d*)(.+)$/u.exec(t.trim()); assert.ok(m, "không đọc được chất " + t); return { k: m[1] ? +m[1] : 1, f: m[2] }; };
const tach = (pt) => pt.split(" → ").map((v) => v.split(" + ").map(loai));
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
const docCT = (s, kiem = true) => {
  const at = [], lk = [], them = (el, h) => (at.push({ el, h }), at.length - 1), noi = (a, b, k) => lk.push({ a, b, k });
  let i = 0;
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
    else {
      m = /^([A-Z][a-z]?)(?:H([₀-₉]*))?/.exec(s.slice(i)); assert.ok(m && m[1] in HOA_TRI, "không đọc được nhóm ở “" + s.slice(i) + "” trong " + s);
      i += m[0].length; c = them(m[1], m[0].includes("H") ? soDuoi(m[2]) : 0);
    }
    truoc.forEach((g) => noi(c, g, 1));
    if (at[c].el === "C") for (;;) {
      const x = /^(Cl|Br|F|I|OH)([₀-₉]*)/.exec(s.slice(i));
      if (x) { i += x[0].length; for (let k = 0; k < soDuoi(x[2]); k++) noi(c, x[1] === "OH" ? them("O", 1) : them(x[1], 0), 1); continue; }
      if (s[i] === "(") { nhanh().forEach((g) => noi(c, g, 1)); continue; }
      break;
    }
    return c;
  };
  let truoc = nhom();
  while (i < s.length) {
    const k = { "–": 1, "=": 2, "≡": 3 }[s[i]]; assert.ok(k, "thiếu liên kết ở “" + s.slice(i) + "” trong " + s); i++;
    const c = nhom(); noi(truoc, c, k); truoc = c;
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
  const nhom = T.map((t) => { const m = /^(C)(?:H([₂₃]?))?$|^(Cl|Br|I|F)$/.exec(t.t); assert.ok(m, at + ": không đọc được nhóm " + t.t); const w = [...t.t].filter((c) => !SUB.includes(c)).length * 8.6 + [...t.t].filter((c) => SUB.includes(c)).length * 5;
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

/* ---------- các câu cần tính ----------
   id: đề chứa câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn); has: đoạn chữ của đề; right(q): đáp án tính bằng code (câu đúng/sai 4 ý:
   mảng 4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "q₁ = 4 · 10⁻⁸ C và q₂ = −5 · 10⁻⁸ C đặt cách nhau", right: (q) => {
    const k = kDe(q), [q1] = so(q.q, "q₁ = # C"), [q2] = so(q.q, "q₂ = # C"), [r] = so(q.q, "cách nhau # cm"), F = (k * Math.abs(q1 * q2)) / (r * CM) ** 2;
    y_(q, 0, /^Hai điện tích hút nhau\.$/); y_(q, 2, /^Nếu đổi dấu của q₂ thì lực/); y_(q, 3, /tăng gấp đôi\.$/);
    const [r2] = so(q.o[3], "cách nhau # cm");
    return [q1 * q2 < 0, yGan(q.o[1], "có độ lớn # N", F), yGan(q.o[2], "có độ lớn # N", (k * Math.abs(q1 * -q2)) / (r * CM) ** 2), gan((r / r2) ** 2, 2)]; } },
  { id: "vl1", has: "tam giác ABC vuông tại C", right: (q) => {
    kDe(q); const [q1] = so(q.q, "q₁ = # C"), [q2] = so(q.q, "q₂ = # C"), [q3] = so(q.q, "q₃ = # C"), [CA] = so(q.q, "CA = # cm"), [CB] = so(q.q, "CB = # cm");
    assert.ok(/đặt tại ba đỉnh A, B, C/.test(q.q) && /tác dụng lên q₃/.test(q.q));
    const C = [0, 0], F = cong(Ev(q1, [CA * CM, 0], C), Ev(q2, [0, CB * CM], C)).map((x) => x * q3);
    coX(q, "F = √(F₁² + F₂²)"); return doDai(F) * 1000; } },
  { id: "vl1", has: "lực điện tổng hợp do q₁ và q₂ tác dụng lên q₀ bằng 0", right: (q) => {
    const [q1] = so(q.q, "q₁ = # C"), [q2] = so(q.q, "q₂ = # C"), [d] = so(q.q, "cách nhau # cm");
    // A ở 0, B ở d (cm) trên một đường thẳng; cường độ điện trường tổng hợp (theo trục) tại x
    const E = (x) => (q1 * Math.sign(x)) / x ** 2 + (q2 * Math.sign(x - d)) / (x - d) ** 2, khong = (x) => Math.abs(E(x)) < 1e-9 * (Math.abs(q1) / x ** 2 + Math.abs(q2) / (x - d) ** 2);
    const viTri = (o) => { let m = /^trên đoạn AB, cách A (.+) cm$/.exec(o); if (m) { const x = val(m[1]); assert.ok(x > 0 && x < d); return [x]; }
      m = /^ngoài đoạn AB, cách B (.+) cm$/.exec(o); assert.ok(m, "lựa chọn ghi vị trí: " + o); return [d + val(m[1]), d - val(m[1])].filter((x) => x < 0 || x > d); };
    const ds = q.o.filter((o) => viTri(o).some(khong)); assert.equal(ds.length, 1, "đúng một vị trí có lực tổng hợp bằng 0"); return ds[0]; } },
  { id: "vl1", has: "do điện tích điểm Q gây ra; M, N là hai điểm", right: (q) => {
    const h = docDienTich(q.svg, "đường sức của điện tích điểm"); assert.ok("M" in h.diem && "N" in h.diem);
    coX(q, h.dau < 0 ? "hướng vào Q" : "hướng ra xa Q", (h.diem.M < h.diem.N ? "M" : "N") + " gần Q hơn");
    return "Q là điện tích " + (h.dau > 0 ? "dương" : "âm") + ", cường độ điện trường tại M " + (h.diem.M < h.diem.N ? "lớn hơn" : "nhỏ hơn") + " tại N"; } },
  { id: "vl1", has: "Q = 8 · 10⁻⁹ C đặt trong chân không", right: (q) => { const k = kDe(q), [Q] = so(q.q, "Q = # C"), [r] = so(q.q, "cách Q # cm"); return (k * Math.abs(Q)) / (r * CM) ** 2; } },
  { id: "vl1", has: "Gọi M là trung điểm của AB", right: (q) => {
    kDe(q); const [d] = so(q.q, "A, B cách nhau # cm"), [q1] = so(q.q, "q₁ = # C"), [q2] = so(q.q, "q₂ = # C");
    const A = [0, 0], B = [d * CM, 0], M = [(d * CM) / 2, 0], E1 = Ev(q1, A, M), E2 = Ev(q2, B, M), E = cong(E1, E2);
    y_(q, 0, /^Vectơ cường độ điện trường do q₁ gây ra tại M hướng từ M về phía B\.$/); y_(q, 2, /^Cường độ điện trường tổng hợp tại M bằng 0\.$/);
    y_(q, 3, /^Lực điện tác dụng lên một electron đặt tại M hướng về phía A\.$/);
    // lực tác dụng lên electron (điện tích âm) ngược hướng E; hướng về A là chiều âm của trục
    return [E1[0] > 0, yGan(q.o[1], "có độ lớn # V/m", doDai(E1)) && gan(doDai(E1), doDai(E2)), doDai(E) < 1e-9, -E[0] < 0]; } },
  { id: "vl1", has: "Một quả cầu nhỏ khối lượng", right: (q) => {
    const [d] = so(q.q, "cách nhau # cm"), [U] = so(q.q, "hiệu điện thế giữa hai bản là # V"), [m] = so(q.q, "khối lượng # g"), g = G(q), E = U / (d * CM);
    coX(q, "E = U/d = " + vn(U) + " : " + vn(d * CM) + " = " + vn(E)); return (((m / 1000) * g) / E) * 1e9; } },
  { id: "vl1", has: "dọc theo một đường sức, cùng chiều đường sức", right: (q) => {
    const [Q] = so(q.q, "q = # C"), [s] = so(q.q, "dịch chuyển được # cm"), [E] = so(q.q, "có cường độ # V/m"); return Q * E * s * CM * 1000; } },
  { id: "vl1", has: "điện thế tại điểm M là 120 V", right: (q) => {
    const [VM] = so(q.q, "điện thế tại điểm M là # V"), [VN] = so(q.q, "tại điểm N là # V"), [e] = so(q.q, "electron là # C");
    // proton mang điện tích dương: lực điện cùng chiều điện trường, tức về phía điện thế giảm
    y_(q, 3, /^Một proton được thả không vận tốc đầu tại M, chỉ chịu tác dụng của lực điện, sẽ chuyển động về phía có điện thế thấp hơn\.$/);
    y_(q, 2, /^Khi một electron di chuyển từ M đến N, công của lực điện có độ lớn/);
    return [yGan(q.o[0], "U_MN = # V", VM - VN), yGan(q.o[1], "U_NM = # V", VN - VM), yGan(q.o[2], "có độ lớn # J", Math.abs(e * (VM - VN))), true]; } },
  { id: "vl1", has: "hợp với chiều của đường sức điện một góc", right: (q) => {
    const [Q] = so(q.q, "q = # μC"), [s] = so(q.q, "MN dài # cm"), [E] = so(q.q, "có cường độ # V/m"), [a] = so(q.q, "một góc #°");
    return Q * 1e-6 * E * s * CM * Math.cos((a * Math.PI) / 180) * 1000; } },
  { id: "vl1", has: "U_AB = 50 V. Trong quá trình này", right: (q) => {
    const [Q] = so(q.q, "q = # μC"), [U] = so(q.q, "U_AB = # V"), A = Q * 1e-6 * U;
    // công của lực điện bằng độ giảm thế năng: W_A − W_B = A_AB
    return (A < 0 ? "tăng " : "giảm ") + vn(Math.abs(A) * 1000) + " mJ"; } },
  { id: "vl1", has: "điện dung 47 μF", right: (q) => { const [C] = so(q.q, "điện dung # μF"), [U] = so(q.q, "bộ pin # V"); return C * U; } },
  { id: "vl1", has: "C₁ = 1,5 μF, C₂ = 2,5 μF, C₃ = 6 μF được nối với nhau như hình bên", right: (q) => {
    const C = dienDung(q.q), h = docBoTu(q.svg, "bộ tụ", C); assert.deepEqual(h.ten, Object.keys(C).sort(), "tụ trong hình khớp đề");
    coX(q, "ba tụ ghép song song"); return vn(h.Ctd) + " μF"; } },
  { id: "vl1", has: "C₁ = 4 μF và C₂ = 12 μF được ghép nối tiếp", essay: (q) => {
    const C = Object.values(dienDung(q.q)), [U] = so(q.q, "hiệu điện thế # V"), Cb = 1 / sum(C.map((c) => 1 / c)), Q = Cb * U, u = C.map((c) => Q / c), W = (Cb * 1e-6 * U ** 2) / 2;
    assert.equal(C.length, 2); assert.ok(gan(sum(u), U));
    const ds = ["C = " + vn(Cb) + " μF", vn(Q) + " μC", vn(u[0]) + " V", vn(u[1]) + " V", sci(W) + " J"]; coThang(q, ...ds);
    const d = dapSo(q); [vn(Cb) + " μF", vn(Q) + " μC", vn(u[0]) + " V và " + vn(u[1]) + " V", sci(W) + " J"].forEach((s) => assert.ok(d.includes(s), "đáp số có " + s)); } },
  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "có cùng độ lớn 3 · 10⁻⁷ C", right: (q) => { const k = kDe(q), [Q] = so(q.q, "cùng độ lớn # C"), [F] = so(q.q, "một lực # N"); return Math.sqrt((k * Q * Q) / F) / CM; } },
  { id: "vl2", has: "q₃ = −10⁻⁸ C đặt tại điểm C nằm trên đoạn AB", right: (q) => {
    kDe(q); const [q12] = so(q.q, "q₁ = q₂ = # C"), [d] = so(q.q, "AB = # cm"), [q3] = so(q.q, "q₃ = # C"), [x] = so(q.q, "cách A # cm");
    const C = [x * CM, 0], F1 = Ev(q12, [0, 0], C).map((v) => v * q3), F2 = Ev(q12, [d * CM, 0], C).map((v) => v * q3), F = cong(F1, F2);
    y_(q, 0, /^Lực do q₁ tác dụng lên q₃ là lực hút\.$/); y_(q, 2, /^Lực điện tổng hợp tác dụng lên q₃ hướng về phía A\.$/);
    return [q12 * q3 < 0, yGan(q.o[1], "là # N", doDai(F2)), F[0] < 0, yGan(q.o[3], "có độ lớn # N", doDai(F))]; } },
  { id: "vl2", has: "|q₁| = 4|q₂|", right: (q) => { const k = kDe(q), [t] = so(q.q, "|q₁| = #|q₂|"), [r] = so(q.q, "cách nhau # cm"), [F] = so(q.q, "một lực # N"); return Math.sqrt((F * (r * CM) ** 2) / (t * k)) * 1e9; } },
  { id: "vl2", has: "quỹ đạo (1), (2), (3) của ba hạt", right: (q) => {
    const h = docBanPhang(q.svg, "quỹ đạo giữa hai bản"), e = h.quyDao.filter((t) => t.veBan === 1), ion = h.quyDao.filter((t) => t.veBan === -1), th = h.quyDao.filter((t) => t.veBan === 0);
    assert.ok(e.length === 1 && ion.length === 1 && th.length === 1, "một quỹ đạo lệch về mỗi bản, một quỹ đạo thẳng");
    assert.ok(/một electron, một neutron và một ion dương/.test(q.q));
    coX(q, "bản dương (bản " + (h.dT > 0 ? "trên" : "dưới") + ")", "quỹ đạo " + e[0].nhan, "quỹ đạo " + ion[0].nhan, "quỹ đạo " + th[0].nhan);
    return "Quỹ đạo " + e[0].nhan; } },
  { id: "vl2", has: "tại điểm M cách Q 4 cm là 36 000 V/m", right: (q) => { const [r1] = so(q.q, "điểm M cách Q # cm"), [E1] = so(q.q, "là # V/m"), [r2] = so(q.q, "điểm N cách Q # cm"); return E1 * (r1 / r2) ** 2; } },
  { id: "vl2", has: "Gia tốc của electron có độ lớn bằng", right: (q) => {
    const [E] = so(q.q, "có cường độ # V/m"), [e] = so(q.q, "|e| = # C"), [m] = so(q.q, "khối lượng electron # kg"); return sci((e * E) / m) + " m/s²"; } },
  { id: "vl2", has: "nằm trên đường trung trực của AB, cách H", right: (q) => {
    kDe(q); const [Q] = so(q.q, "q₁ = q₂ = # C"), [d] = so(q.q, "AB = # cm"), [h] = so(q.q, "cách H # cm");
    const A = [(-d / 2) * CM, 0], B = [(d / 2) * CM, 0], H = [0, 0], M = [0, h * CM], E1 = Ev(Q, A, M), E = cong(E1, Ev(Q, B, M)), EH = cong(Ev(Q, A, H), Ev(Q, B, H));
    y_(q, 1, /^Vectơ cường độ điện trường tổng hợp tại M song song với AB\.$/); y_(q, 2, /^Cường độ điện trường tổng hợp tại H bằng 0\.$/);
    return [yGan(q.o[0], "có độ lớn # V/m", doDai(E1)), Math.abs(E[1]) < 1e-9 * doDai(E), doDai(EH) < 1e-9, yGan(q.o[3], "có độ lớn # V/m", doDai(E))]; } },
  { id: "vl2", has: "MN = 4 cm, chiều từ M đến N cùng chiều đường sức", right: (q) => { const [E] = so(q.q, "có cường độ # V/m"), [d] = so(q.q, "MN = # cm"); return E * d * CM; } },
  { id: "vl2", has: "Bản dương có điện thế 120 V", right: (q) => {
    const h = docBanPhang(q.svg, "hai bản và điểm M"), [d] = so(q.q, "cách nhau # cm"), [U] = so(q.q, "Bản dương có điện thế # V"), [hM] = so(q.q, "cách bản âm # cm"), [e] = so(q.q, "electron là # C");
    assert.ok(h.quyDao.length === 0 && "M" in h.diem, "hình có hai bản và điểm M");
    assert.ok(gan((Math.abs(h.diem.M[1] - (h.dT < 0 ? h.yT : h.yD)) / h.d) * d, hM, 1e-6), "M vẽ đúng tỉ lệ khoảng cách tới bản âm");
    const E = U / (d * CM), VM = E * hM * CM;
    // ý d: giữ hiệu điện thế, đổi khoảng cách giữa hai bản (E = U/d)
    const [d2] = so(q.o[3], "khoảng cách giữa hai bản là # cm"), [U2] = so(q.o[3], "giữ hiệu điện thế # V"); assert.equal(U2, U); y_(q, 3, /cường độ điện trường giữa hai bản tăng gấp đôi\.$/);
    return [yGan(q.o[0], "có độ lớn # V/m", E), yGan(q.o[1], "Điện thế tại M bằng # V", VM), yGan(q.o[2], "đặt tại M bằng # J", e * VM), gan(U2 / (d2 * CM) / E, 2)]; } },
  { id: "vl2", has: "Tổng công của lực điện trên cả quãng đường MNP", right: (q) => {
    const [E] = so(q.q, "có cường độ # V/m"), [Q] = so(q.q, "q = # μC"), [s1] = so(q.q, "đoạn MN dài # cm"), [s2] = so(q.q, "đoạn NP dài # cm"), [a] = so(q.q, "một góc #°");
    assert.ok(/MN dài [^;]*, cùng chiều đường sức; đoạn NP dài [^,]*, hợp với chiều đường sức một góc/.test(q.q));
    // công trên mỗi đoạn: A = qEd với d là độ dài đại số của hình chiếu đoạn đó lên một đường sức
    return Q * 1e-6 * E * (s1 + s2 * Math.cos((a * Math.PI) / 180)) * CM * 1000; } },
  { id: "vl2", has: "điện dung 20 μF được tích điện", right: (q) => { const [C] = so(q.q, "điện dung # μF"), [U] = so(q.q, "hiệu điện thế # V"); return (C * 1e-6 * U ** 2) / 2; } },
  { id: "vl2", has: "C₁ = 3 μF, C₂ = 6 μF, C₃ = 2 μF chưa tích điện", right: (q) => {
    const C = dienDung(q.q), h = docBoTu(q.svg, "bộ tụ", C); assert.deepEqual(h.ten, Object.keys(C).sort(), "tụ trong hình khớp đề");
    coX(q, "ghép nối tiếp"); return vn(h.Ctd) + " μF"; } },
  { id: "vl2", has: "Cần ghép song song ít nhất bao nhiêu tụ", right: (q) => {
    const [C] = so(q.q, "điện dung # μF"), [U] = so(q.q, "hiệu điện thế # V"), [Q] = so(q.q, "không nhỏ hơn # mC"); return Math.ceil((Q * 1e-3) / (U * C * 1e-6) - 1e-9); } },
  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Alkane X có công thức cấu tạo như hình bên", right: (q) => { const p = docCauTao(q.svg, "alkane X"); assert.equal(loaiHC(p), "ane"); return tenThayThe(p); } },
  { id: "hh1", has: "Alkane mạch không phân nhánh CH₃–CH₂–CH₂–CH₂–CH₃", right: (q) => tenThayThe(docCT(ctTrong(q.q)[0])) },
  { id: "hh1", has: "Mỗi ý sau về phản ứng của alkane đúng hay sai", right: (q) => {
    const crk = ptCo(q, "C₆H₁₄", "C₃H₈"), [, sp] = tach(crk), chay = ptCo(q, "C₆H₁₄", "O₂");
    y_(q, 0, /^Cracking hexane có thể tạo ra propane và propene\.$/); y_(q, 1, /^Cracking hexane có thể tạo ra hai phân tử propane\.$/); y_(q, 3, /^Phản ứng cháy của hexane là phản ứng thu nhiệt\.$/);
    assert.ok(ctTen("hexane") === "C₆H₁₄" && gan(oxiCan("C₆H₁₄"), heSo(chay, "O₂") / heSo(chay, "C₆H₁₄")));
    // cracking giữ nguyên tổng số nguyên tử C, H: hai phân tử propane có tổng số nguyên tử H khác hexane; phản ứng cháy của alkane toả nhiệt
    const ct = (t) => congThuc(ctTen(t)), [pr, he] = ["propane", "hexane"].map(ct);
    return [canBang(crk) && sp.map((s) => s.f).sort().join() === [ctTen("propane"), ctTen("propene")].sort().join(), 2 * pr.C === he.C && 2 * pr.H === he.H,
      yGan(q.o[2], "cần # mol oxygen", oxiCan("C₆H₁₄")), false]; } },
  { id: "hh1", has: "Đốt cháy hoàn toàn 2,9 g một alkane X", essay: (q) => {
    ntDe(q); const [m] = so(q.q, "Đốt cháy hoàn toàn # g"), [V] = so(q.q, "thu được # L CO₂"), [Vm] = so(q.q, "1 mol khí chiếm # L");
    assert.equal(Vm, VM); const nCO2 = V / Vm, n = 2 / (m / nCO2 - 14); assert.ok(Number.isInteger(Math.round(n)) && gan(n, Math.round(n), 1e-9), "số carbon nguyên");
    const X = cauTao(Math.round(n), "ane").filter((p) => cacbon(p).some((u) => keCua(p, u).length > 2)); assert.equal(X.length, 1, "đúng một alkane mạch nhánh");
    const tenX = tenThayThe(X[0]), cl = theMot(X[0], "Cl"), ct = viet(ctPhanTu(X[0]));
    coThang(q, vn(nCO2) + " mol", "n = " + Math.round(n), ct, tenX, "Có " + cl.length + " dẫn xuất monochlorine");
    const ctThang = q.rubric.flatMap((r) => ctTrong(r.c)).map((s) => docCT(s));
    assert.ok(ctThang.some((p) => cungChat(p, X[0])), "thang chấm có công thức cấu tạo của X");
    assert.equal(ctThang.filter((p) => cl.some((c) => cungChat(c, p))).length, cl.length, "thang chấm có công thức của mọi dẫn xuất monochloro");
    const d = dapSo(q); [ct, tenX, cl.length + " dẫn xuất"].forEach((s) => assert.ok(d.includes(s), "đáp số có " + s)); } },
  { id: "hh1", has: "Chất có công thức CH₃–C≡C–CH₂–CH₃", right: (q) => tenThayThe(docCT(ctTrong(q.q)[0])) },
  { id: "hh1", has: "Cho propyne (CH₃–C≡CH) tác dụng với HBr", right: (q) => {
    const p = docCT(ctTrong(q.q)[0]); assert.equal(tenThayThe(p), "propyne"); assert.ok(/tỉ lệ mol 1 : 1/.test(q.q)); return chonCT(q, congHX(p, "Br")); } },
  { id: "hh1", has: "Mỗi ý sau về but-1-yne", right: (q) => {
    const p = docCT(ctTrong(q.q)[0]), p2 = theoTen("but-2-yne"), don = (x) => tuKhung(x.at.map((_, u) => keCua(x, u).map((e) => e.v)));
    assert.equal(tenThayThe(p), "but-1-yne");
    y_(q, 0, /^But-1-yne tác dụng với dung dịch AgNO₃ trong NH₃ tạo kết tủa\.$/); y_(q, 1, /^But-1-yne và but-2-yne có cùng công thức phân tử, chỉ khác vị trí liên kết ba\.$/); y_(q, 2, /^But-1-yne có đồng phân hình học\.$/);
    y_(q, 3, /^Đốt cháy hoàn toàn but-1-yne thu được CO₂ và H₂O có số mol bằng nhau\.$/); const chay = ptCo(q, viet(ctPhanTu(p)), "O₂");
    // tạo kết tủa với AgNO₃ trong NH₃: có nguyên tử H gắn vào carbon của liên kết ba
    const coHBa = p.lk.some((l) => l.k === 3 && (p.at[l.a].h > 0 || p.at[l.b].h > 0));
    return [coHBa, viet(ctPhanTu(p)) === viet(ctPhanTu(p2)) && !cungChat(p, p2) && cungChat(don(p), don(p2)) && loaiHC(p2) === "yne", coHinhHoc(p), heSo(chay, "CO₂") === heSo(chay, "H₂O")]; } },
  { id: "hh1", has: "Sục 0,15 mol khí propyne", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "CH₃–C≡CH", "CH₃–C≡CAg"), [n] = so(q.q, "Sục # mol khí propyne"); assert.equal(tenThayThe(docCT("CH₃–C≡CH")), "propyne");
    return ((n * heSo(pt, "CH₃–C≡CAg")) / heSo(pt, "CH₃–C≡CH")) * KL("CH₃–C≡CAg", nt); } },
  { id: "hh1", has: "Từ 1,4 tấn ethylene", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "CH₂=CH₂", "CH₃–CH₂OH"), [m] = so(q.q, "Từ # tấn ethylene"), [H] = so(q.q, "hiệu suất #%");
    return (((m / KL("CH₂=CH₂", nt)) * heSo(pt, "CH₃–CH₂OH")) / heSo(pt, "CH₂=CH₂")) * KL("CH₃–CH₂OH", nt) * (H / 100); } },
  { id: "hh1", has: "Arene X có công thức cấu tạo như hình bên. Tên thường gọi", right: (q) => tenArene(docBenzene(q.svg, "arene X").nhanh) },
  { id: "hh1", has: "thuộc dãy đồng đẳng của benzene", right: (q) => {
    const ds = q.o.filter((o) => { const c = congThuc(o); return Object.keys(c).sort().join() === "C,H" && c.C >= 6 && c.H === 2 * c.C - 6; }); assert.equal(ds.length, 1); coX(q, "CₙH₂ₙ₋₆"); return ds[0]; } },
  { id: "hh1", has: "Cho propylbenzene (C₆H₅–CH₂–CH₂–CH₃) tác dụng với bromine", right: (q) => {
    // nhóm alkyl gắn vào vòng: Br (xúc tác FeBr₃) thế H của vòng ở vị trí ortho, para so với nhóm alkyl
    assert.ok(/xúc tác FeBr₃/.test(q.q) && /tỉ lệ mol 1 : 1/.test(q.q)); const R = "CH₃CH₂CH₂"; return "o-" + R + "C₆H₄Br và p-" + R + "C₆H₄Br"; } },
  { id: "hh1", has: "thu được 22,14 g nitrobenzene", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₆H₆", "C₆H₅NO₂"), [m] = so(q.q, "Cho # g benzene"), [mt] = so(q.q, "thu được # g nitrobenzene");
    return (mt / (((m / KL("C₆H₆", nt)) * heSo(pt, "C₆H₅NO₂")) / heSo(pt, "C₆H₆") * KL("C₆H₅NO₂", nt))) * 100; } },
  { id: "hh1", has: "Đun nóng 9,2 g toluene với dung dịch KMnO₄", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₆H₅CH₃", "KMnO₄"), pt2 = ptCo(q, "C₆H₅COOK", "HCl"), [m] = so(q.q, "Đun nóng # g toluene"), n = m / KL("C₆H₅CH₃", nt);
    const nK = (n * heSo(pt, "C₆H₅COOK")) / heSo(pt, "C₆H₅CH₃"), nA = (nK * heSo(pt2, "C₆H₅COOH")) / heSo(pt2, "C₆H₅COOK");
    y_(q, 0, /^Nhóm CH₃ của toluene bị oxi hoá thành nhóm –COOK\.$/);
    return [true, yGan(q.o[1], "là # mol", (n * heSo(pt, "KMnO₄")) / heSo(pt, "C₆H₅CH₃")), yGan(q.o[2], "là # g", nK * KL("C₆H₅COOK", nt)), yGan(q.o[3], "là # g", nA * KL("C₆H₅COOH", nt))]; } },
  { id: "hh1", has: "Chất nào sau đây là dẫn xuất halogen của hydrocarbon", right: (q) => {
    const ds = q.o.filter((o) => { const p = docCT(o); return p.at.some((a) => a.el in HAL) && p.at.every((a) => a.el === "C" || a.el in HAL); }); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "hh1", has: "Chất nào sau đây có nhiệt độ sôi cao nhất", right: (q) => {
    q.o.forEach((o) => assert.ok(o in SOI, "có nhiệt độ sôi của " + o));
    coX(q, "sôi ở khoảng " + vn(Math.round(SOI["CH₃–CH₂–Cl"])) + " °C", "sôi ở " + vn(SOI["CH₃–CH₂–CH₂–CH₃"]) + " °C", "M = " + vn(KL("C₂H₅Cl")), "M = " + vn(KL("C₄H₁₀")));
    return [...q.o].sort((a, b) => SOI[b] - SOI[a])[0]; } },
  { id: "hh1", has: "Hợp chất CH₂Cl–CHCl–CH₃", right: (q) => tenThayThe(docCT(ctTrong(q.q)[0])) },
  { id: "hh1", has: "Đun nóng 13,7 g 1-bromobutane", right: (q) => {
    const nt = ntDe(q), A = "CH₃–CH₂–CH₂–CH₂–Br", B = "CH₃–CH₂–CH₂–CH₂–OH", pt = ptCo(q, A, B), [m] = so(q.q, "Đun nóng # g"), [mt] = so(q.q, "thu được # g");
    assert.equal(tenThayThe(docCT(A)), "1-bromobutane");
    return (mt / ((((m / KL(A, nt)) * heSo(pt, B)) / heSo(pt, A)) * KL(B, nt))) * 100; } },
  { id: "hh1", has: "Cho dẫn xuất halogen X có công thức CH₃–CH₂–CHCl–CH₂–CH₃", right: (q) => {
    const p = docCT(ctTrong(q.q)[0]), sp = tachHX(p), ruou = ctTrong(q.x).map((s) => docCT(s)).filter((r) => r.at.some((a) => a.el === "O"));
    y_(q, 0, /^Tên theo danh pháp thay thế của X là 3-chloropentane\.$/); y_(q, 1, /^Tách một phân tử HCl từ X chỉ thu được alkene có công thức cấu tạo \S+\.$/);
    y_(q, 2, /^Thay nguyên tử Cl trong X bằng nhóm –OH thu được \S+\.$/); y_(q, 3, /có đồng phân hình học\.$/);
    assert.ok(ruou.length >= 1 && ruou.every((r) => cungChat(r, thuyPhan(p))), "lời giải ghi đúng sản phẩm thế nhóm OH");
    const ctY = (i) => docCT(ctTrong(q.o[i])[0]);
    return [tenThayThe(p) === "3-chloropentane", sp.length === 1 && cungChat(sp[0], ctY(1)), cungChat(thuyPhan(p), ctY(2)), sp.length === 1 && coHinhHoc(sp[0])]; } },
  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "thuộc dãy đồng đẳng của alkane", right: (q) => {
    const ds = q.o.filter((o) => { const c = congThuc(o); return Object.keys(c).sort().join() === "C,H" && c.H === 2 * c.C + 2; }); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "hh2", has: "Ba alkane sau là đồng phân của nhau (đều là C₆H₁₄)", right: (q) => {
    const ba = [...q.q.matchAll(/\((\d)\) ([^;]+?)(?:;|\. )/g)].map((m) => ({ so: m[1], f: m[2] })); assert.equal(ba.length, 3, "đề ghi ba chất (1), (2), (3)");
    ba.forEach((c) => { assert.equal(viet(ctPhanTu(docCT(c.f))), "C₆H₁₄", c.f + " là C₆H₁₄"); assert.ok(c.f in SOI, "có nhiệt độ sôi của " + c.f); });
    assert.ok(ba.filter((c) => cacbon(docCT(c.f)).every((u) => keCua(docCT(c.f), u).length <= 2)).length === 1, "đúng một chất mạch không phân nhánh");
    const cao = [...ba].sort((a, b) => SOI[b.f] - SOI[a.f]);
    coX(q, "sôi ở " + vn(SOI[cao[0].f]) + " °C", "(" + cao[1].so + ") (khoảng " + vn(Math.round(SOI[cao[1].f] / 10) * 10) + " °C)", "(" + cao[2].so + ") (khoảng " + vn(Math.round(SOI[cao[2].f] / 10) * 10) + " °C)");
    return "chất (" + cao[0].so + ")"; } },
  { id: "hh2", has: "Đốt cháy hoàn toàn 4 g heptane", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₇H₁₆", "H₂O"), [m] = so(q.q, "hoàn toàn # g heptane"); assert.equal(ctTen("heptane"), "C₇H₁₆");
    return (((m / KL("C₇H₁₆", nt)) * heSo(pt, "H₂O")) / heSo(pt, "C₇H₁₆")) * KL("H₂O", nt); } },
  { id: "hh2", has: "Cracking hoàn toàn 5,8 g butane", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "hoàn toàn # g butane"), n = m / KL(ctTen("butane"), nt);
    assert.ok(/mỗi phân tử butane bị bẻ gãy mạch carbon thành hai phân tử nhỏ hơn/.test(q.q)); return m / (2 * n); } },
  { id: "hh2", has: "Chất nào sau đây là alkene", right: (q) => { const ds = q.o.filter((o) => loaiHC(docCT(o)) === "ene"); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "hh2", has: "Cho pent-1-ene tác dụng với HCl", right: (q) => chonCT(q, congHX(theoTen("pent-1-ene"), "Cl")) },
  { id: "hh2", has: "Chất nào sau đây có đồng phân hình học", right: (q) => { assert.ok(q.o.every((o) => loaiHC(docCT(o)) === "ene"), "các lựa chọn đều là alkene (Bài 16)"); const ds = q.o.filter((o) => coHinhHoc(docCT(o))); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "hh2", has: "gồm 0,1 mol ethylene và 0,1 mol acetylene", right: (q) => {
    const nt = ntDe(q), [a, b] = so(q.q, "gồm # mol ethylene và # mol acetylene");
    const br1 = ptCo(q, "C₂H₄", "Br₂"), br2 = ptCo(q, "C₂H₂", "Br₂"), h1 = ptCo(q, "C₂H₄", "H₂"), h2 = ptCo(q, "C₂H₂", "H₂"), ag = ptCo(q, "C₂H₂", "AgC≡CAg");
    assert.ok(tach(h1)[1][0].f === "C₂H₆" && tach(h2)[1][0].f === "C₂H₆", "hydrogen hoá thành ethane");
    return [yGan(q.o[0], "tối đa # mol Br₂", a * heSo(br1, "Br₂") + b * heSo(br2, "Br₂")), yGan(q.o[1], "thu được # g kết tủa", ((b * heSo(ag, "AgC≡CAg")) / heSo(ag, "C₂H₂")) * KL("AgC≡CAg", nt)),
      yGan(q.o[2], "cần # mol H₂", a * heSo(h1, "H₂") + b * heSo(h2, "H₂")), yGan(q.o[3], "thu được # mol CO₂", a * congThuc("C₂H₄").C + b * congThuc("C₂H₂").C)]; } },
  { id: "hh2", has: "Biết X có đồng phân hình học", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Cho # g một alkene X"), [mBr] = so(q.q, "vừa đủ với # g bromine"), M = m / (mBr / KL("Br₂", nt)), c = M / (nt.C + 2 * nt.H);
    assert.ok(gan(c, Math.round(c)), "M ứng với CₙH₂ₙ"); const ds = q.o.filter((o) => { const p = theoTen(o); return loaiHC(p) === "ene" && ctPhanTu(p).C === Math.round(c) && coHinhHoc(p); });
    assert.equal(ds.length, 1); return ds[0]; } },
  { id: "hh2", has: "Số sản phẩm khác nhau tối đa thu được là", right: (q) => {
    const b = docBenzene(q.svg, "arene X"); coX(q, "X là " + tenArene(b.nhanh)); return theVong(b.nhanh, "Br") + " sản phẩm"; } },
  { id: "hh2", has: "Hydrogen hoá 23,4 g benzene", right: (q) => {
    const nt = ntDe(q), pt = ptCo(q, "C₆H₆", "C₆H₁₂"), [m] = so(q.q, "Hydrogen hoá # g benzene"), [H] = so(q.q, "hiệu suất #%");
    return (((m / KL("C₆H₆", nt)) * heSo(pt, "C₆H₁₂")) / heSo(pt, "C₆H₆")) * KL("C₆H₁₂", nt) * (H / 100); } },
  { id: "hh2", has: "Đốt cháy hoàn toàn 5,3 g p-xylene", right: (q) => {
    // p-xylene: vòng benzene gắn hai nhóm CH₃ ở vị trí para, C₈H₁₀; tính theo phương trình đốt cháy ghi ở lời giải
    const nt = ntDe(q), X = "C₈H₁₀", pt = ptCo(q, X, "O₂"), [m] = so(q.q, "hoàn toàn # g p-xylene"), n = m / KL(X, nt) / heSo(pt, X);
    assert.ok(/p-xylene \(C₈H₁₀\)/.test(q.q) && congThuc(X).C === 6 + 2 && congThuc(X).H === 4 + 2 * 3, "C₆H₄(CH₃)₂");
    return [yGan(q.o[0], "thu được là # mol", n * heSo(pt, "CO₂")), yGan(q.o[1], "thu được là # g", n * heSo(pt, "H₂O") * KL("H₂O", nt)),
      yGan(q.o[2], "p-xylene là #%", (congThuc(X).C * nt.C * 100) / KL(X, nt), 0.005), yGan(q.o[3], "Cần dùng # mol O₂", n * heSo(pt, "O₂"))]; } },
  { id: "hh2", has: "Theo quy tắc Zaitsev, sản phẩm chính là", right: (q) => {
    const p = docCauTao(q.svg, "dẫn xuất halogen X"), sp = tachHX(p); assert.ok(sp.length >= 2, "có nhiều hướng tách");
    assert.ok(q.o.slice(1).some((o) => o !== "pent-2-ene" && sp.some((s) => cungChat(s, theoTen(o)))), "có lựa chọn sai là sản phẩm phụ");
    return tenThayThe(zaitsev(sp)); } },
  { id: "hh2", has: "Đun nóng 1-chlorobutane", right: (q) => {
    const p = docCT(ctTrong(q.q)[0]); assert.equal(tenThayThe(p), "1-chlorobutane"); const sp = tachHX(p); assert.equal(sp.length, 1); return chonCT(q, sp[0]); } },
  { id: "hh2", has: "Thuỷ phân hoàn toàn 9,25 g", right: (q) => {
    const nt = ntDe(q), [m1] = so(q.q, "hoàn toàn # g"), [m2] = so(q.q, "thu được # g alcohol"), n = (m1 - m2) / (nt.Cl - nt.O - nt.H);
    coX(q, "(X là C₄H₉Cl)"); assert.ok(gan(KL("C₄H₉Cl", nt), m1 / n)); return m1 / n; } },
  { id: "hh2", has: "có công thức phân tử C₃H₇Br", right: (q) => {
    const nt = ntDe(q), X = cauTao(3, "ane").flatMap((p) => theMot(p, "Br")), so_ = { một: 1, hai: 2, ba: 3, bốn: 4 };
    const m = /^X có (\S+) đồng phân cấu tạo\.$/.exec(q.o[0]); assert.ok(m && m[1] in so_);
    y_(q, 1, /^Tách HBr từ mỗi đồng phân của X đều thu được propene\.$/); y_(q, 3, /^Thay nguyên tử Br trong mỗi đồng phân của X bằng nhóm –OH đều thu được cùng một chất\.$/);
    const pBr = (nt.Br / KL("C₃H₇Br", nt)) * 100, [ghi] = so(q.o[2], "khoảng #%");
    return [so_[m[1]] === X.length, X.every((p) => { const s = tachHX(p); return s.length === 1 && tenThayThe(s[0]) === "propene"; }), Math.abs(ghi - pBr) < 0.005,
      new Set(X.map((p) => chuan(thuyPhan(p)))).size === 1]; } }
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
// bộ đọc bắt được hình, công thức, phương trình cố ý viết sai
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), hinh = (has) => tim(has).svg;
  const dt = hinh("do điện tích điểm Q gây ra; M, N"), bp = hinh("quỹ đạo (1), (2), (3)"), tu1 = hinh("C₁ = 1,5 μF"), tu2 = hinh("C₁ = 3 μF"), ct = hinh("Alkane X có công thức cấu tạo"), bz = hinh("Tên thường gọi của X là"), bz2 = hinh("Số sản phẩm khác nhau tối đa");
  // điện tích: một mũi tên quay ngược; điểm M dời khỏi đường sức
  const d = docDienTich(dt, "thử"); assert.ok(d.dau === -1 && gan(d.diem.M, 36) && gan(d.diem.N, 86));
  assert.throws(() => docDienTich(dt.replace('points="207,115 221,109.5 221,120.5"', 'points="235,115 221,109.5 221,120.5"'), "thử"), /cùng hướng/);
  assert.throws(() => docDienTich(dt.replace('cx="186" cy="115"', 'cx="186" cy="111"'), "thử"), /nằm trên một đường sức/);
  // hai bản: một dấu ghi sai; quỹ đạo lệch khỏi parabol
  assert.deepEqual(docBanPhang(bp, "thử").quyDao.map((t) => t.nhan + t.veBan), ["(1)-1", "(2)0", "(3)1"]);
  assert.throws(() => docBanPhang(bp.replace('<text x="112" y="26" font-size="15" text-anchor="middle">−</text>', '<text x="112" y="26" font-size="15" text-anchor="middle">+</text>'), "thử"), /một kiểu/);
  assert.throws(() => docBanPhang(bp.replace("146,124.72", "146,126.72"), "thử"), /parabol/);
  // bộ tụ: thiếu một dây; nối tắt một tụ; điện dung khác
  assert.throws(() => docBoTu(tu1.replace('<line x1="165" y1="130" x2="240" y2="130" stroke="ink" stroke-width="2"/>', ""), "thử", { "C₁": 1, "C₂": 1, "C₃": 1 }), /dây nối hai bản/);
  assert.throws(() => docBoTu(tu2.replace("</svg>", '<line x1="160" y1="60" x2="170" y2="60" stroke="ink" stroke-width="2"/></svg>'), "thử", { "C₁": 1, "C₂": 1, "C₃": 1 }), /nối tắt/);
  assert.ok(gan(docBoTu(tu2, "thử", { "C₁": 2, "C₂": 2, "C₃": 2 }).Ctd, 2 / 3) && gan(docBoTu(tu1, "thử", { "C₁": 1, "C₂": 2, "C₃": 3 }).Ctd, 6));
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
  assert.deepEqual(ctTrong("Cho propyne (CH₃–C≡CH) và (CH₃)₂CH–CH₂Cl (X là CH₃–CHCl–CH₃), mắt xích –CH₂–CH(CH₃)–."), ["CH₃–C≡CH", "(CH₃)₂CH–CH₂Cl", "CH₃–CHCl–CH₃"]);
  assert.ok(val("1 800") === 1800 && gan(val("−1,6 · 10⁻¹⁹"), -1.6e-19) && gan(val("10⁻⁸"), 1e-8) && gan(val("−10⁻⁸"), -1e-8) && sci(1.6e14) === "1,6 · 10¹⁴" && sci(8.64e-4) === "8,64 · 10⁻⁴");
  // đổi số liệu của đề thì đáp án tính được đổi theo
  const r5 = CHECKS.find((c) => c.has === "tam giác ABC vuông tại C").right, q5 = tim("tam giác ABC vuông tại C");
  assert.ok(gan(r5(q5), 0.5) && !gan(r5(Object.assign({}, q5, { q: q5.q.replace("CB = 6 cm", "CB = 3 cm") })), 0.5));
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
assert.ok(soCT >= 40, "đọc lại các công thức cấu tạo thu gọn");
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   9-khtn.js (điện, hydrocarbon, dẫn xuất), 10-vatli.js, 10-hoahoc.js, 12-vatli.js, 12-hoahoc.js (cả câu “Lớp 11 · …” của đề thi thử) và
   số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề
   (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "theo danh pháp thay thế", "công thức cấu tạo", "trình bày lời giải",
    "điều kiện chuẩn", "ở điều kiện thường", "công thức chung của các", "chất có công thức", "công thức phân tử", "đồng phân cấu tạo", "cường độ điện trường",
    "hiệu điện thế", "điện tích điểm", "bao nhiêu", "sau đây"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["9-khtn.js", "10-vatli.js", "10-hoahoc.js", "12-vatli.js", "12-hoahoc.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên 9am): chỉ chung các mảnh “CH₂”, “CH₃” của công thức; câu này nhận ra alkene, câu lớp 12 hỏi chất trùng hợp thành cao su chloroprene
  const GAN_DA_XEM = ["hh2#7 ~ hoahoc12-tn-de5"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “10 μF”; từ hai chữ số, hoặc số thập phân)
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không
   được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa
   chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh
   sách đã xem ở DA_XEM. */
const DON_VI = "(?:°C|°|g\\/mol|V\\/m|m\\/s²|m\\/s|μF|μC|nC|mC|mN|mJ|mol|tấn|kg|cm|mL|V|N|J|L|g|m|C|F|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["có độ lớn", "độ lớn bằng", "cùng độ lớn", "có cùng độ", "độ lớn của", "điện tích trái", "tích trái dấu", "điện tích âm", "lên điện tích",
  "khoảng cách từ", "nằm trên đường", "đặt tại m", "m và n", "hai bản tụ", "của tụ điện", "hiệu điện thế", "song song cách", "đặt vào hai", "vào hai bản",
  "độ lớn ngược", "vuông góc với", "giữa hai bản", "điện trường giữa", "trường giữa hai", "của điện trường", "điện thế giữa", "thế giữa hai", "vectơ cường độ",
  "cường độ điện", "độ điện trường", "điện trường tại", "trường tại điểm", "tại điểm đó", "có liên kết", "một liên kết", "liên kết ba", "liên kết đôi",
  "liên kết đơn", "ở đầu mạch", "kết ba ở", "ba ở đầu", "mang điện tích", "hai điện tích", "là điện tích", "của điện tích", "ngược chiều nhau",
  "thế năng điện", "năng điện của", "liên kết π", "ch₂ ch₂ ch₃"]);
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") {
      const x = soDV.exec(q.o[0]);
      if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }];
      else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; }
    }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// dòng dò lộ đã xem tay (không lộ thật): vl1#6 (điểm có lực tổng hợp bằng 0): ba lựa chọn cùng ghi “trên đoạn AB, cách A …”, vl2#5 chỉ ghi
// chỗ đặt q₃ của bài khác; hh1#15 (tính chất của benzene): hh2#3 nói heptane không tan trong nước, không nói gì về benzene; hh2#17 (benzene
// cộng chlorine): hh1#9 nói alkene tham gia phản ứng cộng, chỗ phân biệt các lựa chọn là sản phẩm C₆H₆Cl₆. Phiên RS11: vl1#1 (hai quả cầu
// đẩy nhau thì tích điện cùng dấu) và vl2#1 (khi nào coi vật tích điện là điện tích điểm) chỉ chung cụm “hai quả cầu”; vl1#8 (vectơ cường độ
// điện trường tiếp tuyến với đường sức): vl2#10 chỉ ghi hạt bay vào “vuông góc với đường sức”; vl2#20 (điện dung cho biết điện tích mà tụ
// tích được ứng với mỗi vôn): đề bài vl2#25 chỉ ghi “bộ tụ tích được điện tích…”, lời giải dùng C = Q/U như mọi câu tính; vl2#21 (năng
// lượng của tụ nằm ở điện trường trong khoảng giữa hai bản): vl2#10 chỉ ghi hạt “bay vào khoảng giữa hai bản”, không nói về năng lượng;
// hh2#7 (chất nào là alkene) và hh2#11 (chất nào có đồng phân hình học) chỉ chung đoạn “CH(CH₃)–CH₃” của hai công thức khác nhau.
const DA_XEM = ["vl2#1 → vl1#1: hai quả cầu", "vl2#5 → vl1#6: trên đoạn ab", "vl2#5 → vl1#6: đoạn ab cách", "vl2#5 → vl1#6: ab cách a",
  "vl2#10 → vl1#8: với đường sức", "vl1#1 → vl2#1: hai quả cầu", "vl2#25 → vl2#20: tụ tích được", "vl2#10 → vl2#21: khoảng giữa hai",
  "hh2#3 → hh1#15: không tan trong", "hh2#3 → hh1#15: tan trong nước", "hh2#11 → hh2#7: ch ch₃ ch₃", "hh2#7 → hh2#11: ch ch₃ ch₃",
  "hh1#9 → hh2#17: phản ứng cộng"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 564 μC”, cụm của đáp án bằng chữ
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Đơn vị vôn (V) của hiệu điện thế");
  assert.deepEqual(thuLo([tim("điện dung 47 μF"), gia(khac, "Ví dụ Q = 564 μC.")]), ["564 μC"]);
  assert.deepEqual(thuLo([tim("điện dung 47 μF"), gia(khac, "Ví dụ U = 564 V.")]), []);
  assert.deepEqual(thuLo([tim("Rắc các hạt nhỏ cách điện vào dầu"), gia(khac, "Hình ảnh đó gọi là điện phổ.")]), ["điện phổ"]);
  assert.deepEqual(thuLo([tim("Hợp chất CH₂Cl–CHCl–CH₃"), gia(tim("Chloroform là tên thường gọi"), "Ví dụ 1,2-dichloropropane.")]), ["1 2 dichloropropane"]);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (TU_CHUNG_GOC: tên chủ đề, thuật ngữ, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải
   có ít nhất 5 từ có chữ. */
const TU_CHUNG_GOC = [...CHU_DE_VL, ...CHU_DE_HH, "mỗi ý sau đúng hay sai", "trình bày lời giải", "lấy k = 9 · 10⁹ nm²/c²", "bỏ qua tác dụng của trọng lực",
  "khối lượng electron 9,1 · 10⁻³¹ kg", "lấy điện tích của electron là −1,6 · 10⁻¹⁹ c", "lấy |e| = 1,6 · 10⁻¹⁹ c", "vectơ cường độ điện trường", "cường độ điện trường tổng hợp",
  "cường độ điện trường", "lực điện tổng hợp", "điện trường đều", "hai bản kim loại phẳng", "hiệu điện thế", "điện tích điểm", "chưa tích điện", "đường sức điện",
  "thể tích mol khí ở điều kiện chuẩn là 24,79 l/mol", "ở điều kiện chuẩn", "dung dịch agno₃ trong nh₃", "theo danh pháp thay thế", "công thức cấu tạo", "công thức phân tử",
  "dẫn xuất monochlorine", "quy tắc markovnikov", "quy tắc zaitsev", "đồng phân hình học", "đồng phân cấu tạo", "vòng benzene", "nước bromine"];
const TU_CHUNG = TU_CHUNG_GOC.map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng, " + soCT + " công thức cấu tạo thu gọn đọc lại).");
console.log("MATH OK");
