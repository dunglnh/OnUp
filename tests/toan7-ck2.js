// Tính lại đáp án ngân hàng Toán 7 cuối năm (data/banks/7-toan.js): hai đề cố định toan7-ck2-de1, toan7-ck2-de2 và các câu riêng của
// đề ngẫu nhiên toan7-ck2-ngau-nhien (Phiên N7-ck2-toan; Toán 7 tập hai, Bài 20–37, trọng tâm Bài 29–37), theo mẫu tests/toan7-gk2.js,
// tests/toan7-ck1.js. Mỗi câu khớp đúng một mục của CHECKS (chữ has nằm trong đề bài hoặc một lựa chọn) rồi so đáp án với kết quả tính
// bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai a, đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans, nối cột r của từng ô l,
// sắp xếp o; tự luận: các bước trong thang chấm và đáp án gợi ý. Số hữu tỉ tính chính xác ({n, d}): tỉ lệ thức, dãy tỉ số bằng nhau, đại
// lượng tỉ lệ, biểu thức, đa thức một biến (hệ số tính bằng nội suy, phép chia có dư) như tests/toan7-gk2.js; biến cố: liệt kê mọi kết quả
// có thể (xúc xắc, hai xúc xắc, đồng xu gieo hai lần, thẻ, bóng, bi lấy cùng lúc) rồi xét biến cố luôn xảy ra, không bao giờ xảy ra hay có
// thể xảy ra; xác suất của biến cố đồng khả năng: số kết quả của biến cố chia số kết quả có thể, và (như sách lớp 7) số kết quả có thể
// chia hết cho số kết quả của biến cố, để chia được các kết quả thành các nhóm đồng khả năng; bất đẳng thức tam giác, góc lớn đối diện
// cạnh lớn (tam giác cho bằng số đo, hay thử trên nhiều hình ngẫu nhiên đúng giả thiết), tỉ lệ 2/3 của trọng tâm, giao điểm ba đường phân
// giác cách đều ba cạnh, giao điểm ba đường trung trực cách đều ba đỉnh, trực tâm (tam giác vuông, tù); diện tích xung quanh, thể tích của
// hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng. Câu có hình: đọc hình (điểm có nhãn, kí hiệu góc vuông, vạch đánh dấu đoạn thẳng
// bằng nhau, cung đánh dấu góc bằng nhau, số đo góc ghi trong góc; hình hộp, hình lăng trụ vẽ theo phép chiếu xiên: cạnh chạy vào trong
// vẽ bằng nửa độ dài theo hướng (0,8; −0,6), cạnh khuất nét đứt đúng là các cạnh đi qua đỉnh bị khuất, số đo ghi trên hình đúng tỉ lệ;
// hình khai triển gấp được thành hình đó, số đo đúng tỉ lệ; vòng quay chia đều, mỗi phần một chữ; quả bóng, mặt xúc xắc ghi số) rồi mới
// tính; chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè nhau. Rồi kiểm tra như tests/toan7-gk2.js: chữ, số như sách; ma trận
// 10 – 8 – 7 trên 16 chủ đề theo tên bài (Bài 20–21, Bài 27–28 gộp; Bài 34, Bài 35 ghi gọn; ôn Chương VI, VII 7 câu, Chương VIII 5,
// Chương IX 8, Chương X 5; chủ đề ôn mang đúng chữ của kho giữa kì II), mỗi ô rút 1 câu và có đúng một câu ở mỗi đề cố định, câu riêng
// chỉ ở ô có rút, chủ đề nào cũng có ít nhất 10 câu chấm tự động; câu tự luận chỉ ở hai ô Vận dụng (chứng minh ở Đề 1, thể tích ở Đề 2);
// kiểu Đ/S của câu đúng/sai 4 ý không lặp; đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một
// phần ba số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề; rút thử 400 lần và với lịch sử đã làm hết từng đề; đề bài không trùng
// câu nào trong data/banks/7-toan.js; câu ôn không trùng câu cùng chủ đề của kho giữa kì II (đề bài, chuỗi 6 từ của đề bài, đáp án);
// không gần trùng câu của data/banks/6-toan.js, kho Toán 7 cuối kì I, giữa kì II (cặp từ liền nhau chung); dò lộ đáp án giữa mọi cặp câu
// của kho, lời dặn và câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung); nếu có ../OnUp-Book thì so mọi trường chữ và lời
// dặn với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang Toán 7 tập hai (không trang nào có từ
// ba số hiếm của một câu); so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). Số đề, số câu lấy từ danh mục.
// Mô tả script: tests/README.md, mục 3, “Lớp 7”. Chạy: node tests/toan7-ck2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác;
// DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho Toán 6,
// Toán 7 cuối kì I, giữa kì II; DO_GK2=1 in chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan7-ck2-ngau-nhien", GK2 = "toan7-gk2-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản) như tests/toan7-gk2.js ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const isR = (v) => typeof v === "object";
const toNum = (v) => (isR(v) ? v.n / v.d : v);
const both = (a, b, fr_, fl) => (isR(a) && isR(b) ? fr_(a, b) : fl(toNum(a), toNum(b)));
const add = (a, b) => both(a, b, (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), (x, y) => x + y);
const neg = (a) => (isR(a) ? F(-a.n, a.d) : -a);
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => both(a, b, (a, b) => F(a.n * b.n, a.d * b.d), (x, y) => x * y);
const div = (a, b) => { assert.ok(toNum(b) !== 0, "chia cho 0"); return both(a, b, (a, b) => F(a.n * b.d, a.d * b.n), (x, y) => x / y); };
const pw = (a, k) => { assert.ok(Number.isInteger(k) && k >= 0, "số mũ lạ " + k); let v = F(1); for (let i = 0; i < k; i++) v = mul(v, a); return v; };
const isqrt = (n) => { if (n < 0) return null; const r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; };
const sqrt = (a) => { assert.ok(toNum(a) >= 0, "căn bậc hai số học của số âm"); if (isR(a)) { const p = isqrt(a.n), q = isqrt(a.d); if (p !== null && q !== null) return F(p, q); } return Math.sqrt(toNum(a)); };
const cmp = (a, b) => (isR(a) && isR(b) ? Math.sign(a.n * b.d - b.n * a.d) : Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a))) ? 0 : Math.sign(toNum(a) - toNum(b)));
const eq = (a, b) => cmp(a, b) === 0;
const isInt = (a) => isR(a) && a.d === 1;
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
const str = (a) => (a.d === 1 ? String(a.n) : a.n + "/" + a.d);
// số thập phân viết kiểu Việt Nam ("−2,35", "2 695,5")
const fmtDec = (a) => {
  let e = 0, d = a.d; while (d % 2 === 0) { d /= 2; e++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const places = Math.max(e, e5), s = String(Math.abs(a.n) * (10 ** places / a.d)).padStart(places + 1, "0");
  return (a.n < 0 ? "−" : "") + thou(s.slice(0, s.length - places)) + (places ? "," + s.slice(s.length - places) : "");
};
// số có đơn vị trong lựa chọn: "4,8 kg" → 4,8; "125 cm³" → 125
const soDV = (o) => { const m = /^(−?[\d ,/]+?)(?: ?(cm³|cm²|cm|m³|m²|m|kg|km|°|ngày|lần))?$/.exec(String(o).trim()); assert.ok(m, "lựa chọn không phải số đo: " + o); return fr(m[1]); };

/* ---------- bộ đọc biểu thức viết như trong đề (như tests/toan7-gk2.js) ----------
   số (số thập phân có dấu phẩy, số ngăn hàng nghìn), + − · × : / và ngoặc ( ) [ ], luỹ thừa ² ³ ⁴… hoặc ^, căn √, |…|, nhân ngầm
   (“3x”, “(x + 1)(x − 1)”, “xy”); chữ cái lấy giá trị trong vars. "/" cùng mức với “·”, “:”, trừ phân số viết liền “3/4”. */
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function ev(src, vars) {
  const s = String(src).replace(/[−–]/g, "-").replace(/×/g, "·").replace(/ /g, " ");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    let m = /^\d+\/\d+(?![\d,])/.exec(rest) || /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    m = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(rest);
    if (m) { toks.push({ t: "^" }, { t: "n", v: F(+[...m[0]].map((x) => SUP[x]).join("")) }); i += m[0].length; continue; }
    if ("+-·:/()[]^√|".includes(c)) { toks.push({ t: c === "[" ? "(" : c === "]" ? ")" : c }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) { assert.ok(vars && vars[c] !== undefined, "biến lạ " + c + " trong " + src); toks.push({ t: "n", v: vars[c] }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0, inAbs = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const startsAtom = (t) => t && (t.t === "n" || t.t === "(" || t.t === "√" || (t.t === "|" && !inAbs));
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số trong " + src);
    if (t.t === "n") return t.v;
    if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); return v; }
    if (t.t === "|") { inAbs++; const v = expr(); inAbs--; assert.equal((next() || {}).t, "|", "thiếu | trong " + src); return toNum(v) < 0 ? neg(v) : v; }
    if (t.t === "√") return sqrt(power());
    throw new Error("không hiểu " + src);
  };
  const power = () => { const v = atom(); if (peek() && peek().t === "^") { next(); const k = atom(); assert.ok(isInt(k), "số mũ phải là số tự nhiên"); return pw(v, k.n); } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return neg(unary()); } if (t && t.t === "+") { next(); return unary(); } return power(); };
  const term = () => {
    let v = unary();
    for (;;) {
      const t = peek();
      if (t && (t.t === "·" || t.t === ":" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? mul(v, w) : div(v, w); }
      else if (startsAtom(t)) v = mul(v, power());
      else return v;
    }
  };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? add(v, w) : sub(v, w); } return v; };
  const v = expr();
  assert.equal(p, toks.length, "thừa kí tự trong " + src);
  return v;
}
// mệnh đề "A = B", "A < B", "A > B", "A ≠ B" đúng hay sai
const stmt = (s, vars) => {
  const m = /^(.+?) (=|<|>|≤|≥|≠) (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s);
  const c = cmp(ev(m[1], vars), ev(m[3], vars));
  return { "=": c === 0, "<": c < 0, ">": c > 0, "≤": c <= 0, "≥": c >= 0, "≠": c !== 0 }[m[2]];
};

/* ---------- đa thức một biến x: hệ số (hữu tỉ) tính bằng nội suy từ giá trị tại x = 0, 1, …, 12 (như tests/toan7-gk2.js) ---------- */
const N_NOI = 12;
const gonDT = (a) => { const r = a.slice(); while (r.length > 1 && eq(r[r.length - 1], F(0))) r.pop(); return r; };
const congDT = (a, b) => { const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) r.push(add(a[i] || F(0), b[i] || F(0))); return gonDT(r); };
const nhanDT = (a, b) => { const r = []; a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = add(r[i + j] || F(0), mul(x, y)); })); return gonDT(r); };
const giaTriDT = (a, t) => a.reduceRight((s_, c) => add(mul(s_, t), c), F(0));
function heSo(s, vars) {
  const v = []; for (let i = 0; i <= N_NOI; i++) v.push(ev(s, Object.assign({}, vars || {}, { x: F(i) })));
  assert.ok(v.every(isR), "hệ số không hữu tỉ: " + s);
  let d = v.slice(); const c = [];
  for (let k = 0; k <= N_NOI; k++) { c.push(d[0]); d = d.slice(1).map((y, j) => sub(y, d[j])); }
  let res = [F(0)], co = [F(1)], gt = F(1);
  for (let k = 0; k <= N_NOI; k++) { if (k) { co = nhanDT(co, [F(1 - k), F(1)]); gt = mul(gt, F(k)); } res = congDT(res, co.map((y) => mul(y, div(c[k], gt)))); }
  res = gonDT(res);
  assert.ok(res.length <= N_NOI - 2, "không phải đa thức bậc thấp của x: " + s);
  [F(-3), F(7, 2), F(-5, 3)].forEach((t) => assert.ok(eq(giaTriDT(res, t), ev(s, Object.assign({}, vars || {}, { x: t }))), "không phải đa thức của x: " + s));
  return res;
}
const bacDT = (a) => { const r = gonDT(a); assert.ok(!(r.length === 1 && eq(r[0], F(0))), "đa thức không không có bậc"); return r.length - 1; };
const bac = (s, vars) => bacDT(heSo(s, vars));
const caoNhat = (s) => { const a = heSo(s); return a[a.length - 1]; };
const tuDo = (s) => heSo(s)[0];
const heSoMu = (s, k) => heSo(s)[k] || F(0);
// hai biểu thức bằng nhau với mọi x: so giá trị tại 16 số hữu tỉ nhỏ khác nhau (đúng cho mọi đa thức bậc dưới 16)
const DIEM = [-3, -2, -1, 0, 1, 2, 3].map((k) => F(k)).concat([[1, 2], [-1, 2], [3, 2], [-3, 2], [5, 2], [1, 3], [-2, 3], [4, 3], [-5, 4]].map(([a, b]) => F(a, b)));
const dongNhat = (s1, s2, vars) => DIEM.every((t) => eq(ev(s1, Object.assign({}, vars || {}, { x: t })), ev(s2, Object.assign({}, vars || {}, { x: t }))));
// chia đa thức có dư: a = b·q + r, bậc r < bậc b (hệ số)
function chiaDT(a, b) {
  let r = gonDT(a); const db = bacDT(b), q = [];
  while (!(r.length === 1 && eq(r[0], F(0))) && r.length - 1 >= db) {
    const k = r.length - 1 - db, c = div(r[r.length - 1], b[db]); q[k] = c;
    const t = Array(k).fill(F(0)).concat([c]);
    const tr = nhanDT(b, t).map(neg);
    r = congDT(r, tr); if (r.length - 1 === k + db && !eq(r[r.length - 1], F(0))) throw new Error("chia sai");
  }
  for (let i = 0; i < q.length; i++) if (!q[i]) q[i] = F(0);
  return { q: gonDT(q.length ? q : [F(0)]), r };
}
// nghiệm của đa thức bậc nhất (hay của “vế trái − vế phải” bậc nhất)
const nghiem1 = (s) => { const a = heSo(s); assert.equal(a.length, 2, "cần đa thức bậc nhất: " + s); return div(neg(a[0]), a[1]); };
// số mũ của các hạng tử theo thứ tự viết: "−6x⁵ + 2x³ − 8x²" → [5, 3, 2]
function soMu(s) {
  return String(s).trim().split(/ (?=[+−] )/).map((h) => {
    const m = /^([+−]? ?)(\d+(?:,\d+)?)?(x)?([⁰¹²³⁴⁵⁶⁷⁸⁹]*)$/.exec(h.trim());
    assert.ok(m && (m[2] || m[3]) && (!m[4] || m[3]), "hạng tử lạ “" + h + "” trong " + s);
    return m[3] ? (m[4] ? +[...m[4]].map((c) => SUP[c]).join("") : 1) : 0;
  });
}
const sapGiam = (s) => { const e = soMu(s); return e.every((v, i) => i === 0 || v < e[i - 1]); };
const muCua = (h) => soMu(h.replace(/^−/, "− ").replace(/^\+/, "+ "))[0];

/* ---------- tam giác cho bằng số đo; mệnh đề thử trên nhiều hình (như tests/toan7-gk2.js) ---------- */
const RAD = Math.PI / 180;
const chuan = (s) => [...s].sort().join("");
// tam giác cho bằng ba góc (độ): cạnh tỉ lệ với sin của góc đối diện (chỉ để kiểm tra; đề không dùng định lí sin)
function tgGoc(ten, goc) {
  const [A, B, C] = [...ten]; assert.ok(Math.abs(goc[A] + goc[B] + goc[C] - 180) < 1e-9 && [A, B, C].every((X) => goc[X] > 0), "ba góc không hợp lệ");
  return { g: Object.assign({}, goc), c: { [chuan(B + C)]: Math.sin(goc[A] * RAD), [chuan(C + A)]: Math.sin(goc[B] * RAD), [chuan(A + B)]: Math.sin(goc[C] * RAD) } };
}
// mệnh đề về tam giác T: "AC > BC", "góc C nhỏ hơn góc B", "góc C bằng góc B"
function dungTG(T, s) {
  const t = s.trim().replace(/^Góc/, "góc"), G = (X) => { assert.ok(X in T.g, "không có góc " + X); return T.g[X]; };
  const Cn = (XY) => { const k = chuan(XY); assert.ok(k in T.c, "không có cạnh " + XY); return T.c[k]; };
  const ss = (u, v) => (Math.abs(u - v) < 1e-7 ? 0 : Math.sign(u - v));
  let m;
  if ((m = /^góc ([A-Z]) (lớn hơn|nhỏ hơn|bằng) góc ([A-Z])$/.exec(t))) return ss(G(m[1]), G(m[3])) === { "lớn hơn": 1, "nhỏ hơn": -1, bằng: 0 }[m[2]];
  if ((m = /^([A-Z]{2}) (<|>|=) ([A-Z]{2})$/.exec(t))) return ss(Cn(m[1]), Cn(m[3])) === { "<": -1, ">": 1, "=": 0 }[m[2]];
  throw new Error("mệnh đề về tam giác lạ: " + s);
}
// thử một mệnh đề trên nhiều hình (hàm tạo hình mau()): đúng trên mọi hình → true, sai trên mọi hình → false, còn lại thì báo
function moiHinh(mau, f, ten) {
  const kq = new Set(); for (let i = 0; i < 300; i++) kq.add(!!f(mau(i)));
  assert.equal(kq.size, 1, "mệnh đề lúc đúng lúc sai trên các hình thoả giả thiết: " + ten);
  return [...kq][0];
}
const motDung = (q, mau, f) => { const kq = q.o.map((o) => moiHinh(mau, (H) => f(o, H), o)); assert.equal(kq.filter(Boolean).length, 1, "cần đúng một lựa chọn đúng: " + JSON.stringify(q.o)); return q.o[kq.indexOf(true)]; };
// lựa chọn đúng: đúng trên mọi hình thoả giả thiết; lựa chọn sai: có hình làm nó sai (đề hỏi điều luôn đúng)
const luonDung = (q, mau, f) => { const H = []; for (let i = 0; i < 300; i++) H.push(mau(i)); const kq = q.o.map((o) => H.every((h) => f(o, h))); assert.equal(kq.filter(Boolean).length, 1, "cần đúng một lựa chọn luôn đúng: " + JSON.stringify(q.o)); return q.o[kq.indexOf(true)]; };
const rnd = (a, b) => a + (b - a) * Math.random();
const kc = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const gocP = (O, A, B) => { const u = [A[0] - O[0], A[1] - O[1]], v = [B[0] - O[0], B[1] - O[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))))) / RAD; };
const chanP = (P, A, B) => { const ab = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * ab[0] + (P[1] - A[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2); return [A[0] + t * ab[0], A[1] + t * ab[1]]; };
const giuaP = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
// trực tâm, tâm đường tròn đi qua ba đỉnh, giao điểm ba đường phân giác của tam giác ABC (toạ độ; chỉ để kiểm tra)
const trucTamP = (A, B, C) => { const D = chanP(A, B, C), E = chanP(B, C, A), u = [D[0] - A[0], D[1] - A[1]], v = [E[0] - B[0], E[1] - B[1]], d = u[0] * v[1] - u[1] * v[0], w = [B[0] - A[0], B[1] - A[1]], t = (w[0] * v[1] - w[1] * v[0]) / d; return [A[0] + t * u[0], A[1] + t * u[1]]; };
const tamNgoaiP = (A, B, C) => { const M1 = giuaP(B, C), M2 = giuaP(C, A), u = [-(C[1] - B[1]), C[0] - B[0]], v = [-(A[1] - C[1]), A[0] - C[0]], d = u[0] * v[1] - u[1] * v[0], w = [M2[0] - M1[0], M2[1] - M1[1]], t = (w[0] * v[1] - w[1] * v[0]) / d; return [M1[0] + t * u[0], M1[1] + t * u[1]]; };
const noiTiepP = (A, B, C) => { const a = kc(B, C), b = kc(C, A), c = kc(A, B), s = a + b + c; return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s]; };
// tam giác ngẫu nhiên không cân, không có góc gần vuông (để mệnh đề “chỉ đúng với tam giác đặc biệt” luôn sai)
const tamGiacLech = (nhon) => { for (;;) { const A = [rnd(-3, 3), rnd(2, 8)], B = [rnd(-9, -1), rnd(-2, 1)], C = [rnd(1, 9), rnd(-2, 1)], s = [kc(B, C), kc(C, A), kc(A, B)], g = [gocP(A, B, C), gocP(B, C, A), gocP(C, A, B)];
  if (s.every((x, i) => s.every((y, j) => i === j || Math.abs(x - y) > 0.3)) && g.every((x) => x > 8 && Math.abs(x - 90) > 3) && (!nhon || g.every((x) => x < 87))) return { A, B, C }; } };

/* ---------- biến cố, xác suất ---------- */
// điều kiện viết bằng chữ về một số: "chia hết cho 5", "số chẵn", "số lẻ", "lớn hơn 30", "nhỏ hơn 7", "số nguyên tố", "có hai chữ số", "bằng 7", "là 7"
const nguyenTo = (n) => n > 1 && [...Array(Math.max(0, Math.floor(Math.sqrt(n)) - 1)).keys()].every((k) => n % (k + 2) !== 0);
function dieuKien(s) {
  const t = s.trim(); let m;
  if ((m = /chia hết cho (\d+)$/.exec(t))) return (n) => n % +m[1] === 0;
  if (/(?:là )?số chẵn$/.test(t)) return (n) => n % 2 === 0;
  if (/(?:là )?số lẻ$/.test(t)) return (n) => n % 2 !== 0;
  if ((m = /lớn hơn (\d+)$/.exec(t))) return (n) => n > +m[1];
  if ((m = /nhỏ hơn (\d+)$/.exec(t))) return (n) => n < +m[1];
  if (/số nguyên tố$/.test(t)) return nguyenTo;
  if (/có hai chữ số$/.test(t)) return (n) => n >= 10 && n <= 99;
  if ((m = /(?:bằng|là) (\d+)$/.exec(t))) return (n) => n === +m[1];
  throw new Error("điều kiện lạ: " + s);
}
// loại biến cố trên tập kết quả có thể ds (mọi kết quả có thể của phép thử) với điều kiện f
const loai = (ds, f) => { const k = ds.filter(f).length; return k === ds.length ? "chắc chắn" : k === 0 ? "không thể" : "ngẫu nhiên"; };
// “Biến cố “…” là biến cố không thể” → [điều kiện, loại]
const tachLoai = (s) => { const m = /^(?:Biến cố )?“(.+)” là biến cố (chắc chắn|không thể|ngẫu nhiên)$/.exec(s.trim()); assert.ok(m, "ý lạ: " + s); return [m[1], m[2]]; };
// xác suất của biến cố gồm k trong n kết quả đồng khả năng; như sách lớp 7, n chia hết cho k để chia các kết quả thành n/k nhóm đồng khả năng
const xacSuat = (ds, f) => { const k = ds.filter(f).length, n = ds.length; if (k === 0) return F(0); if (k === n) return F(1); assert.equal(n % k, 0, `biến cố gồm ${k}/${n} kết quả: không chia được thành các nhóm đồng khả năng như sách lớp 7`); return F(1, n / k); };
const tu = (a, b) => [...Array(b - a + 1).keys()].map((k) => a + k);
const XUC_XAC = tu(1, 6), HAI_XX = XUC_XAC.flatMap((a) => XUC_XAC.map((b) => [a, b]));

/* ---------- hình ----------
   Điểm: chấm tròn nhỏ (r ≤ 4, tô ink) và chữ đậm một chữ cái in hoa (có thể có ′) cạnh chấm. Đoạn thẳng, đường thẳng: nét line rộng 2
   (không đứt); nét đứt rộng 1,5 (cạnh khuất, phần kéo dài). Tên đường thẳng: chữ nghiêng ngay sau đầu nét. Kí hiệu: góc vuông (đường gấp
   khúc ba điểm), vạch ngắn cắt đoạn thẳng ở giữa (đoạn thẳng bằng nhau), cung ở đỉnh (góc bằng nhau), số đo góc “75°” trong góc. */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill || "none", w: +(a["stroke-width"] || 1) }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], b: a["font-weight"] === "700", i: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "none" }; });
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: nums(a.points), w: +(a["stroke-width"] || 1) }; });
const polygons = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => { const a = attrs(m[0]), v = nums(a.points), p = []; for (let i = 0; i + 1 < v.length; i += 2) p.push([v[i], v[i + 1]]); return { p, fill: a.fill || "none" }; });
const arcs = (svg) => [...svg.matchAll(/<path d="M ([\d.-]+)[ ,]([\d.-]+) A ([\d.]+) ([\d.]+) 0 ([01]) ([01]) ([\d.-]+)[ ,]([\d.-]+)" fill="none"[^>]*>/g)].map((m) => { const v = m.slice(1).map(Number); return { s: [v[0], v[1]], r: v[2], e: [v[6], v[7]] }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans, chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const goc = (o, a, b) => Math.acos(Math.max(-1, Math.min(1, dot(subv(a, o), subv(b, o)) / (dist(a, o) * dist(b, o))))) / RAD; // số đo góc aob (độ)
const dDoan = (p, a, b) => { const ab = subv(b, a), t = Math.max(0, Math.min(1, dot(subv(p, a), ab) / dot(ab, ab))); return dist(p, [a[0] + t * ab[0], a[1] + t * ab[1]]); };
const dThang = (p, a, b) => Math.abs(cross(subv(b, a), subv(p, a))) / dist(a, b);
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// đọc hình phẳng: điểm có nhãn (chữ đậm cạnh chấm), tên đường thẳng (chữ nghiêng cạnh đầu một nét), nét vẽ
function docHinh(svg, ten) {
  const L = lines(svg).filter((l) => (l.w >= 2 && !l.dash) || (l.dash && l.w === 1.5)), ch = circles(svg).filter((c) => c.r <= 4 && c.fill === "ink"), T = texts(svg), o = {};
  T.filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => {
    const c = tamChu(t), p = ch.slice().sort((u, v) => dist(u.c, c) - dist(v.c, c))[0];
    assert.ok(p && dist(p.c, c) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c;
  });
  const dau = []; L.filter((l) => !l.dash).forEach((l) => dau.push(l.a, l.b));
  T.filter((t) => t.i && /^[a-z]′?$/.test(t.t)).forEach((t) => {
    const c = tamChu(t), p = dau.slice().sort((u, v) => dist(u, c) - dist(v, c))[0];
    assert.ok(p && dist(p, c) < 24, ten + ": tên " + t.t + " phải ở ngay sau đầu một nét");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p;
  });
  assert.equal(new Set(Object.values(o).map(String)).size, Object.keys(o).length, ten + ": mỗi điểm một nhãn");
  assert.equal(ch.length, T.filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).length, ten + ": chấm nào cũng có nhãn");
  // P, Q cùng nằm trên một nét liền (đoạn thẳng có vẽ); nét đứt riêng
  const coNet = (P, Q, dut) => L.some((l) => !!l.dash === !!dut && dDoan(P, l.a, l.b) < 0.8 && dDoan(Q, l.a, l.b) < 0.8);
  const P = (k) => { assert.ok(o[k], ten + ": thiếu điểm " + k); return o[k]; };
  return { o, L, T, P, coNet };
}
// kí hiệu đoạn thẳng bằng nhau: số vạch ngắn cắt ngang đoạn thẳng PQ ở gần trung điểm
const vachTren = (svg, P, Q) => lines(svg).filter((l) => l.w === 1.5 && !l.dash && dist(l.a, l.b) < 16 && Math.abs(dot(subv(l.b, l.a), subv(Q, P))) < 0.03 * dist(l.a, l.b) * dist(P, Q) && dDoan([(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], P, Q) < 0.8 && dist([(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]) < 12).length;
// kí hiệu góc bằng nhau: số cung tâm ở đỉnh O nằm giữa hai cạnh OX, OY
const cungTai = (svg, O, X, Y) => arcs(svg).filter((a) => Math.abs(dist(a.s, O) - a.r) < 1 && Math.abs(dist(a.e, O) - a.r) < 1 && [a.s, a.e].every((p) => { const g = goc(O, X, p) + goc(O, p, Y); return Math.abs(g - goc(O, X, Y)) < 0.8; }) && Math.min(goc(O, X, a.s), goc(O, Y, a.s)) < 0.8 && Math.min(goc(O, X, a.e), goc(O, Y, a.e)) < 0.8).length;
// kí hiệu góc vuông (đường gấp khúc ba điểm sát đỉnh): đỉnh O, góc XOY phải vuông
const coVuong = (svg, O, X, Y) => polylines(svg).filter((p) => p.p.length === 6).some((p) => { const a = [p.p[0], p.p[1]], m = [p.p[2], p.p[3]], b = [p.p[4], p.p[5]]; return [[a, b], [b, a]].some(([u, v]) => dDoan(u, O, X) < 0.8 && dDoan(v, O, Y) < 0.8 && dist(u, O) < 16 && dist(v, O) < 16 && Math.abs(dist(m, O) - Math.hypot(dist(u, O), dist(v, O))) < 0.8); }) && Math.abs(goc(O, X, Y) - 90) < 0.5;
// số đo góc ghi trong hình (“75°”): chữ nằm trong góc ở đỉnh O gần nhất (trên đường phân giác ±12°), góc vẽ đúng số đo (±1°), có cung ở đỉnh
function gocGhi(svg, H, ten, O, X, Y) {
  const t = H.T.filter((u) => !u.b && /^\d+°$/.test(u.t)).sort((u, v) => dist(tamChu(u), H.o[O]) - dist(tamChu(v), H.o[O]))[0];
  assert.ok(t && dist(tamChu(t), H.o[O]) < 60, ten + ": thiếu số đo góc ở đỉnh " + O);
  const v = +t.t.slice(0, -1), c = tamChu(t), d = goc(H.o[O], H.o[X], H.o[Y]);
  assert.ok(Math.abs(d - v) <= 1, `${ten}: góc ${X}${O}${Y} ghi ${t.t} mà vẽ ${d.toFixed(1)}°`);
  assert.ok(Math.abs(goc(H.o[O], H.o[X], c) - d / 2) < 12 && Math.abs(goc(H.o[O], c, H.o[Y]) - d / 2) < 12, ten + ": số đo " + t.t + " không nằm trong góc " + X + O + Y);
  assert.ok(cungTai(svg, H.o[O], H.o[X], H.o[Y]) >= 1, ten + ": góc " + t.t + " ở đỉnh " + O + " thiếu cung đánh dấu");
  return v;
}
// tên đoạn thẳng “AB”, “AC′” → hai điểm
const doanTen = (s) => { const m = s.trim().match(/[A-Z]′?/g); assert.ok(m && m.length === 2 && m.join("") === s.trim(), "tên đoạn thẳng lạ: " + s); return m; };

/* ---------- hình hộp, hình lăng trụ đứng: phép chiếu xiên, cạnh chạy vào trong vẽ bằng nửa độ dài theo hướng (0,8; −0,6) ----------
   Đọc các nét (liền rộng 2, đứt rộng 1,5), các đỉnh (đầu nét). Cạnh bên (cạnh chạy vào trong) là các nét cùng một véc tơ d; mặt trước là các
   đỉnh P mà P + d cũng là đỉnh. Đỉnh bị khuất là đỉnh của mặt sau nằm trong bao lồi của các đỉnh còn lại: nét đứt đúng là các cạnh đi qua
   đỉnh đó. Nhãn đỉnh (nếu có): chữ đậm cạnh chấm; X′ = X + d. Số đo ghi trên hình (“8 cm”, “?”) gán cho cạnh có trung điểm gần nhất. */
const SAU = [0.8, -0.6];
const trungDinh = (ds, p) => ds.find((q) => dist(q, p) < 0.6);
function docKhoi(svg, ten) {
  const L = lines(svg).filter((l) => (l.w === 2 && !l.dash) || (l.w === 1.5 && l.dash));
  const V = []; L.forEach((l) => [l.a, l.b].forEach((p) => { if (!trungDinh(V, p)) V.push(p); }));
  const canh = L.map((l) => ({ a: trungDinh(V, l.a), b: trungDinh(V, l.b), dash: l.dash }));
  // véc tơ d: các cạnh không ngang, không dọc, cùng một véc tơ (đi lên bên phải)
  const xien = canh.map((c) => { const v = subv(c.b, c.a); return v[0] < 0 ? [-v[0], -v[1]] : v; }).filter((v) => Math.abs(v[0]) > 1 && Math.abs(v[1]) > 1);
  const nhom = new Map(); xien.forEach((v) => { const k = v.map((x) => Math.round(x)).join(","); nhom.set(k, (nhom.get(k) || []).concat([v])); });
  const [, dsD] = [...nhom.entries()].sort((a, b) => b[1].length - a[1].length)[0];
  const d = dsD[0];
  assert.ok(Math.abs(d[0] / Math.hypot(...d) - SAU[0]) < 0.01 && Math.abs(d[1] / Math.hypot(...d) - SAU[1]) < 0.01, ten + ": cạnh chạy vào trong phải theo hướng (0,8; −0,6)");
  const truoc = V.filter((p) => trungDinh(V, [p[0] + d[0], p[1] + d[1]])), sau = truoc.map((p) => trungDinh(V, [p[0] + d[0], p[1] + d[1]]));
  assert.equal(truoc.length * 2, V.length, ten + ": mỗi đỉnh mặt trước có một đỉnh mặt sau");
  truoc.forEach((p, i) => assert.ok(canh.some((c) => (c.a === p && c.b === sau[i]) || (c.b === p && c.a === sau[i])), ten + ": thiếu cạnh bên"));
  // đỉnh khuất: đỉnh của mặt sau nằm trong bao lồi các đỉnh còn lại
  const baoLoi = (pts) => { const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), h = []; const xet = (arr) => { const r = []; arr.forEach((p) => { while (r.length >= 2 && cross(subv(r[r.length - 1], r[r.length - 2]), subv(p, r[r.length - 2])) <= 0) r.pop(); r.push(p); }); r.pop(); return r; }; return xet(s).concat(xet(s.slice().reverse())); };
  const trong = (p, poly) => poly.every((q, i) => cross(subv(poly[(i + 1) % poly.length], q), subv(p, q)) > 0.5) || poly.every((q, i) => cross(subv(poly[(i + 1) % poly.length], q), subv(p, q)) < -0.5);
  const khuat = sau.filter((p) => trong(p, baoLoi(V.filter((q) => q !== p))));
  assert.equal(khuat.length, 1, ten + ": đúng một đỉnh bị khuất");
  canh.forEach((c) => assert.equal(c.dash, c.a === khuat[0] || c.b === khuat[0], ten + ": cạnh khuất vẽ nét đứt, cạnh thấy vẽ nét liền"));
  // nhãn đỉnh
  const ch = circles(svg).filter((c) => c.r <= 4 && c.fill === "ink"), T = texts(svg), o = {};
  T.filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => { const c = tamChu(t), p = ch.slice().sort((u, v) => dist(u.c, c) - dist(v.c, c))[0];
    assert.ok(p && dist(p.c, c) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); const v = trungDinh(V, p.c); assert.ok(v, ten + ": nhãn " + t.t + " không ở một đỉnh"); o[t.t] = v; });
  // tên đỉnh như sách: hình lăng trụ ABC.A′B′C′ vẽ nằm thì K ở đáy trước, K′ ở đáy sau (KK′ chạy vào trong); hình hộp ABCD.A′B′C′D′
  // thì ABCD là mặt đáy, K′ ở ngay trên K (KK′ thẳng đứng). Mọi cạnh KK′ là cạnh của hình, cùng một véc tơ; A, B, C(, D) nối thành vòng.
  const ten0 = Object.keys(o).filter((k) => !k.endsWith("′")).sort(), canhCo = (P, Q) => canh.some((c) => (c.a === P && c.b === Q) || (c.a === Q && c.b === P));
  ten0.forEach((k, i) => { assert.ok(o[k + "′"], ten + ": thiếu đỉnh " + k + "′"); assert.ok(canhCo(o[k], o[k + "′"]), ten + ": " + k + k + "′ phải là một cạnh");
    assert.ok(dist(subv(o[k + "′"], o[k]), subv(o[ten0[0] + "′"], o[ten0[0]])) < 0.6, ten + ": các cạnh " + ten0[0] + ten0[0] + "′, " + k + k + "′ phải song song, bằng nhau");
    assert.ok(canhCo(o[k], o[ten0[(i + 1) % ten0.length]]), ten + ": " + k + ten0[(i + 1) % ten0.length] + " phải là một cạnh của đáy"); });
  if (ten0.length) { const v = subv(o[ten0[0] + "′"], o[ten0[0]]); assert.ok(ten0.length === 4 ? Math.abs(v[0]) < 0.6 && v[1] < 0 : dist(v, d) < 0.6, ten + (ten0.length === 4 ? ": hình hộp: " + ten0[0] + "′ phải ở ngay trên " + ten0[0] : ": hình lăng trụ: " + ten0[0] + "′ phải ở đáy sau")); }
  // số đo ghi trên hình
  const so = T.filter((t) => !t.b && /^(?:[\d,]+ cm|\?)$/.test(t.t)).map((t) => { const c = tamChu(t), e = canh.slice().sort((u, v) => dist(giuaP(u.a, u.b), c) - dist(giuaP(v.a, v.b), c))[0]; return { t: t.t, e, v: t.t === "?" ? null : fr(t.t.replace(" cm", "")) }; });
  return { V, canh, d, truoc, sau, khuat: khuat[0], o, so, dai: Math.hypot(...d) };
}
// hình hộp chữ nhật: mặt trước là hình chữ nhật (cạnh ngang, dọc); dài L, cao H theo nét vẽ, rộng W = 2·|d|
function docHop(svg, ten) {
  const K = docKhoi(svg, ten), xs = [...new Set(K.truoc.map((p) => Math.round(p[0] * 10) / 10))], ys = [...new Set(K.truoc.map((p) => Math.round(p[1] * 10) / 10))];
  assert.ok(K.truoc.length === 4 && xs.length === 2 && ys.length === 2, ten + ": mặt trước của hình hộp là hình chữ nhật");
  const L = Math.abs(xs[0] - xs[1]), H = Math.abs(ys[0] - ys[1]), W = 2 * K.dai;
  // toạ độ (trái/phải, dưới/trên, trước/sau) của mỗi đỉnh: 0 hay 1
  const xMin = Math.min(...xs), yMax = Math.max(...ys);
  const vt = (p) => { const i = K.truoc.indexOf(p), q = i >= 0 ? p : K.truoc[K.sau.indexOf(p)]; return [Math.abs(q[0] - xMin) < 0.6 ? 0 : 1, Math.abs(q[1] - yMax) < 0.6 ? 0 : 1, i >= 0 ? 0 : 1]; };
  return Object.assign(K, { L, H, W, vt });
}
// số đo ghi trên hình hộp → { dai, rong, cao } (null khi ghi “?”) và kiểm tra đúng tỉ lệ
function soHop(svg, B, ten) {
  const loaiCanh = (e) => { const v = subv(e.b, e.a); return Math.abs(v[1]) < 0.6 ? "dai" : Math.abs(v[0]) < 0.6 ? "cao" : "rong"; };
  const r = {}; B.so.forEach((s_) => { const k = loaiCanh(s_.e); assert.ok(!(k in r), ten + ": hai số đo cho cùng một chiều"); r[k] = s_.v; });
  assert.deepEqual(Object.keys(r).sort(), ["cao", "dai", "rong"], ten + ": hình ghi đủ ba kích thước");
  const ve = { dai: B.L, rong: B.W, cao: B.H }, ti = Object.entries(r).filter(([, v]) => v).map(([k, v]) => ve[k] / toNum(v));
  ti.forEach((x) => assert.ok(Math.abs(x - ti[0]) < 0.01 * ti[0], ten + ": số đo ghi trên hình không đúng tỉ lệ với nét vẽ"));
  return { r, ti: ti[0], ve };
}

/* ---------- hình khai triển: các mặt là đa giác (polygon) ---------- */
// gấp thử trên lưới ô (các mặt chữ nhật xếp theo hàng, cột): lăn khối qua từng cạnh chung, sáu ô phải ứng với sáu mặt khác nhau
function gapLuoi(o, ten) {
  assert.equal(new Set(o.map(([c, r]) => c + "," + r)).size, 6, ten + ": sáu ô khác nhau");
  const ke = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (Math.abs(o[i][0] - o[j][0]) + Math.abs(o[i][1] - o[j][1]) === 1) ke.push([i, j]);
  assert.equal(ke.length, 5, ten + ": sáu ô nối với nhau thành cây (5 cạnh chung)");
  // X, Y, Z: véc tơ (toạ độ trên khối) đang hướng theo cột tăng, hàng tăng, lên trên; lăn qua cạnh thì mặt hướng về phía lăn xuống đáy
  const am = (v) => v.map((x) => -x), LAN = { "1,0": (S) => ({ X: S.Z, Y: S.Y, Z: am(S.X) }), "-1,0": (S) => ({ X: am(S.Z), Y: S.Y, Z: S.X }), "0,1": (S) => ({ X: S.X, Y: S.Z, Z: am(S.Y) }), "0,-1": (S) => ({ X: S.X, Y: am(S.Z), Z: S.Y }) };
  const tt = new Map([[0, { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }]]), hang = [0];
  while (hang.length) { const i = hang.shift(); ke.forEach(([a, b]) => { const j = a === i ? b : b === i ? a : -1; if (j < 0 || tt.has(j)) return; tt.set(j, LAN[(o[j][0] - o[i][0]) + "," + (o[j][1] - o[i][1])](tt.get(i))); hang.push(j); }); }
  assert.equal(tt.size, 6, ten + ": các ô liền nhau");
  assert.equal(new Set([...tt.values()].map((S) => am(S.Z).join(","))).size, 6, ten + ": gấp lại không thành khối (hai ô trùng một mặt)");
}
// hình khai triển của hình hộp chữ nhật: sáu hình chữ nhật xếp trên lưới (cột, hàng theo các đường biên chung), gấp được; ba cặp mặt bằng nhau
function docLuoiHop(svg, ten) {
  const P = polygons(svg); assert.equal(P.length, 6, ten + ": sáu mặt");
  const R = P.map((g) => { const xs = g.p.map((p) => p[0]), ys = g.p.map((p) => p[1]); assert.equal(g.p.length, 4, ten + ": mặt hình chữ nhật"); assert.ok(g.p.every((p) => [Math.min(...xs), Math.max(...xs)].some((x) => Math.abs(p[0] - x) < 0.1) && [Math.min(...ys), Math.max(...ys)].some((y) => Math.abs(p[1] - y) < 0.1)), ten + ": mặt hình chữ nhật (cạnh ngang, dọc)"); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; });
  const X = [...new Set(R.flatMap((r) => [r.x0, r.x1]).map((v) => Math.round(v * 10) / 10))].sort((a, b) => a - b), Y = [...new Set(R.flatMap((r) => [r.y0, r.y1]).map((v) => Math.round(v * 10) / 10))].sort((a, b) => a - b);
  const o = R.map((r) => { const c = X.findIndex((x) => Math.abs(x - r.x0) < 0.2), c1 = X.findIndex((x) => Math.abs(x - r.x1) < 0.2), h = Y.findIndex((y) => Math.abs(y - r.y0) < 0.2), h1 = Y.findIndex((y) => Math.abs(y - r.y1) < 0.2); assert.ok(c1 === c + 1 && h1 === h + 1, ten + ": mỗi mặt đúng một ô của lưới"); return [c, h]; });
  gapLuoi(o, ten);
  // hai mặt kề nhau có cạnh chung dài bằng nhau (ô cùng hàng: cùng chiều cao; cùng cột: cùng chiều rộng)
  const kt = R.map((r) => [r.x1 - r.x0, r.y1 - r.y0].map((v) => Math.round(v * 10) / 10).sort((a, b) => a - b).join("×"));
  const dem = {}; kt.forEach((k) => (dem[k] = (dem[k] || 0) + 1)); assert.ok(Object.values(dem).every((v) => v % 2 === 0), ten + ": ba cặp mặt bằng nhau");
  const ds = [...new Set(R.flatMap((r) => [r.x1 - r.x0, r.y1 - r.y0]).map((v) => Math.round(v * 10) / 10))];
  assert.equal(ds.length, 3, ten + ": ba kích thước"); const [a, b, c] = ds.sort((u, v) => u - v);
  assert.deepEqual(Object.keys(dem).sort(), [`${a}×${b}`, `${a}×${c}`, `${b}×${c}`].sort(), ten + ": các mặt là a×b, a×c, b×c");
  // số đo ghi cạnh mỗi kích thước: chữ “6 cm” đặt sát một cạnh có độ dài ứng với số đó
  const T = texts(svg).filter((t) => /^[\d,]+ cm$/.test(t.t)), canhCua = (r) => [[[r.x0, r.y0], [r.x1, r.y0]], [[r.x1, r.y0], [r.x1, r.y1]], [[r.x1, r.y1], [r.x0, r.y1]], [[r.x0, r.y1], [r.x0, r.y0]]];
  const so = T.map((t) => { const c_ = tamChu(t), e = R.flatMap(canhCua).sort((u, v) => dDoan(c_, ...u) - dDoan(c_, ...v))[0]; assert.ok(dDoan(c_, ...e) < 30, ten + ": số đo " + t.t + " không đặt cạnh cạnh nào"); return { v: fr(t.t.replace(" cm", "")), px: dist(...e) }; });
  assert.equal(new Set(so.map((s_) => Math.round(s_.px * 10))).size, 3, ten + ": ghi số đo cho đủ ba kích thước");
  so.forEach((s_) => assert.ok(Math.abs(s_.px / toNum(s_.v) - so[0].px / toNum(so[0].v)) < 0.01 * so[0].px / toNum(so[0].v), ten + ": số đo không đúng tỉ lệ"));
  return so.map((s_) => s_.v);
}
// hình khai triển của hình lăng trụ đứng tam giác: ba hình chữ nhật cùng chiều cao xếp liền nhau, hai tam giác bằng nhau gắn vào hai cạnh của
// một hình chữ nhật; cạnh của tam giác bằng chiều rộng của các mặt bên mà nó ghép vào khi gấp
function docLuoiLangTru(svg, ten) {
  const P = polygons(svg), HCN = P.filter((g) => g.p.length === 4), TG = P.filter((g) => g.p.length === 3);
  assert.ok(HCN.length === 3 && TG.length === 2, ten + ": ba hình chữ nhật, hai tam giác");
  const R = HCN.map((g) => { const xs = g.p.map((p) => p[0]), ys = g.p.map((p) => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }).sort((a, b) => a.x0 - b.x0);
  assert.ok(R.every((r) => Math.abs(r.y0 - R[0].y0) < 0.1 && Math.abs(r.y1 - R[0].y1) < 0.1), ten + ": ba mặt bên cùng chiều cao, xếp thẳng hàng");
  assert.ok(R.slice(1).every((r, i) => Math.abs(r.x0 - R[i].x1) < 0.1), ten + ": ba mặt bên liền nhau");
  const w = R.map((r) => r.x1 - r.x0), h = R[0].y1 - R[0].y0;
  TG.forEach((g) => {
    const day = R.find((r) => [r.y0, r.y1].some((y) => g.p.filter((p) => Math.abs(p[1] - y) < 0.1).length === 2 && g.p.filter((p) => Math.abs(p[1] - y) < 0.1).every((p) => Math.abs(p[0] - r.x0) < 0.1 || Math.abs(p[0] - r.x1) < 0.1)));
    assert.ok(day, ten + ": tam giác gắn vào trọn một cạnh của mặt bên");
    const i = R.indexOf(day), [p0, p1] = g.p.filter((p) => Math.abs(p[0] - day.x0) < 0.1 || Math.abs(p[0] - day.x1) < 0.1).sort((a, b) => a[0] - b[0]), dinh = g.p.find((p) => p !== p0 && p !== p1);
    // khi gấp: cạnh từ đầu trái của đáy ghép với mặt bên bên trái, cạnh từ đầu phải ghép với mặt bên bên phải (vòng quanh)
    assert.ok(Math.abs(dist(p0, dinh) - w[(i + 2) % 3]) < 0.5 && Math.abs(dist(p1, dinh) - w[(i + 1) % 3]) < 0.5, ten + ": cạnh của tam giác không khớp chiều rộng các mặt bên khi gấp");
  });
  const T = texts(svg).filter((t) => /^[\d,]+ cm$/.test(t.t));
  const rongGhi = R.map((r) => { const t = T.filter((u) => tamChu(u)[0] > r.x0 && tamChu(u)[0] < r.x1 && tamChu(u)[1] > r.y0 && tamChu(u)[1] < r.y1); assert.equal(t.length, 1, ten + ": mỗi mặt bên ghi một chiều rộng"); return fr(t[0].t.replace(" cm", "")); });
  const caoGhi = T.filter((u) => tamChu(u)[0] < R[0].x0); assert.equal(caoGhi.length, 1, ten + ": ghi chiều cao bên trái"); const hv = fr(caoGhi[0].t.replace(" cm", ""));
  const ti = h / toNum(hv); w.forEach((x, i) => assert.ok(Math.abs(x / toNum(rongGhi[i]) - ti) < 0.01 * ti, ten + ": chiều rộng mặt bên không đúng tỉ lệ"));
  return { rong: rongGhi, cao: hv };
}

/* ---------- vòng quay, quả bóng, mặt xúc xắc ---------- */
// vòng quay: hình tròn lớn, các bán kính chia hình tròn thành k phần bằng nhau, mỗi phần đúng một chữ; mũi tên ngắn ở tâm không che chữ
function docVong(svg, ten) {
  const O = circles(svg).filter((c) => c.r >= 60); assert.equal(O.length, 1, ten + ": một hình tròn lớn"); const { c, r } = O[0];
  const BK = lines(svg).filter((l) => [[l.a, l.b], [l.b, l.a]].some(([u, v]) => dist(u, c) < 0.8 && Math.abs(dist(v, c) - r) < 0.8)).map((l) => { const v = dist(l.a, c) < 0.8 ? l.b : l.a; return (Math.atan2(v[0] - c[0], -(v[1] - c[1])) / RAD + 360) % 360; }).sort((a, b) => a - b);
  const k = BK.length; assert.ok(k >= 3, ten + ": ít nhất ba bán kính chia phần");
  BK.forEach((h, i) => assert.ok(Math.abs(((BK[(i + 1) % k] - h + 360) % 360 || 360) - 360 / k) < 0.5, ten + ": các phần không bằng nhau"));
  const T = texts(svg).map((t) => ({ t: t.t, c: tamChu(t) })).filter((t) => dist(t.c, c) < r);
  const nhan = BK.map((h, i) => { const h2 = BK[(i + 1) % k]; const o_ = T.filter((t) => { const g = (Math.atan2(t.c[0] - c[0], -(t.c[1] - c[1])) / RAD + 360) % 360; return ((g - h + 360) % 360) < ((h2 - h + 360) % 360 || 360); }); assert.equal(o_.length, 1, ten + ": mỗi phần đúng một chữ"); return o_[0].t; });
  const mui = polygons(svg).filter((g) => g.fill === "acc"); assert.equal(mui.length, 1, ten + ": một mũi tên");
  assert.ok(mui[0].p.every((p) => dist(p, c) < 0.45 * r), ten + ": mũi tên ngắn, không che chữ");
  return nhan;
}
// quả bóng: hình tròn bán kính 20, số ghi ở giữa
const docBong = (svg, ten) => circles(svg).filter((c) => c.r === 20).map((c) => { const t = texts(svg).filter((u) => dist(tamChu(u), c.c) < 6); assert.equal(t.length, 1, ten + ": mỗi quả bóng một số ở giữa"); return +t[0].t; });
// hình khai triển của khối lập phương (xúc xắc): sáu ô vuông bằng nhau trên lưới, gấp được; số ghi giữa ô
function docXucXac(svg, ten) {
  const R = rects(svg); assert.equal(R.length, 6, ten + ": sáu ô vuông"); const a = R[0].w; assert.ok(R.every((r) => r.w === a && r.h === a), ten + ": ô vuông bằng nhau");
  const x0 = Math.min(...R.map((r) => r.x)), y0 = Math.min(...R.map((r) => r.y));
  const o = R.map((r) => { const c = (r.x - x0) / a, h = (r.y - y0) / a; assert.ok(Number.isInteger(Math.round(c * 1000) / 1000) && Number.isInteger(Math.round(h * 1000) / 1000), ten + ": ô nằm trên lưới"); return [Math.round(c), Math.round(h)]; });
  gapLuoi(o, ten);
  return R.map((r) => { const t = texts(svg).filter((u) => dist(tamChu(u), [r.x + a / 2, r.y + a / 2]) < 6); assert.equal(t.length, 1, ten + ": mỗi ô một số ở giữa"); return +t[0].t; });
}

/* ---------- lựa chọn, thang chấm ---------- */
const motLuaChon = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "cần đúng một lựa chọn thoả: " + JSON.stringify(m) + " trong " + JSON.stringify(q.o)); return m[0]; };
const bang = (q, v, vars) => motLuaChon(q, (o) => eq(ev(o, vars), v));
const bangDV = (q, v) => motLuaChon(q, (o) => { if (/[a-zà-ỹ]{3}/.test(o.replace(/ (cm³|cm²|cm|kg|km|ngày|lần)$/, ""))) return false; return eq(soDV(o), v); });
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s_) => assert.ok(r.includes(s_), "thang chấm thiếu “" + s_ + "”")); xx.forEach((s_) => assert.ok(q.x.includes(s_), "gợi ý thiếu “" + s_ + "”")); };
const hinhDaDoc = new Set();
const doc = (q) => { assert.ok(q.svg, "câu cần hình"); hinhDaDoc.add(q.svg); return q.svg; };
// ba độ dài trong lựa chọn "2 cm, 7 cm, 7 cm"
const baDoDai = (o) => { const v = o.split(", ").map((s_) => toNum(soDV(s_))); assert.equal(v.length, 3, "cần ba độ dài: " + o); return v; };
const laTamGiac = (v) => { const [a, b, c] = v.slice().sort((x, y) => x - y); return a + b > c; };
// biến cố của mọi kết quả: chọn lựa chọn có loại biến cố cần tìm (đề hỏi “biến cố nào dưới đây là biến cố …?”)
const chonLoai = (q, ds, f, can) => motLuaChon(q, (o) => loai(ds, f(o)) === can);

/* ---------- kiểm tra từng câu: has (chữ có trong đề bài hoặc một lựa chọn), right(q) (đáp án tính bằng code), more(q) (kiểm tra thêm) ---------- */
const CHECKS = [
  /* Tỉ lệ thức. Tính chất của dãy tỉ số bằng nhau */
  { has: "Tìm x, biết (x + 2)/5 = (x − 1)/2.", right: (q) => { const [e1, e2] = xs(q, /biết (.+) = (.+)\.$/); const v = nghiem1(`${e1.replace(/\/(\d+)$/, " : $1")} − ${e2.replace(/\/(\d+)$/, " : $1")}`); assert.ok(eq(ev(e1, { x: v }), ev(e2, { x: v }))); return v; } },
  { has: "x/4 = y/6 = z/9 và x + y + z = 38", right: (q) => { const [a, b, c, S] = xs(q, /x\/(\d+) = y\/(\d+) = z\/(\d+) và x \+ y \+ z = (\d+)/).map(Number), k = F(S, a + b + c), v = { x: mul(F(a), k), y: mul(F(b), k), z: mul(F(c), k) }; return q.o.map((o) => stmt(o, v)); } },
  { has: "biết 3x = 5y và x − y = 10", right: (q) => { const [a, b, h] = xs(q, /biết (\d+)x = (\d+)y và x − y = (\d+)/).map(Number); const k = F(h, b - a); return mul(F(b), k); } }, // ax = by ⇒ x/b = y/a
  { has: "Số đo ba góc của một tam giác tỉ lệ với 1; 3; 5", right: (q) => { const t = xs(q, /tỉ lệ với (\d+); (\d+); (\d+)\./).map(Number), k = F(180, t[0] + t[1] + t[2]); return motLuaChon(q, (o) => eq(soDV(o), mul(F(Math.max(...t)), k))); } },
  /* Đại lượng tỉ lệ thuận */
  { has: "cứ 2 phần nước cốt chanh thì pha với 7 phần nước lọc", right: (q) => { const [a, b, V] = xs(q, /cứ (\d+) phần nước cốt chanh thì pha với (\d+) phần nước lọc .* pha được ([\d,]+) lít/); return mul(mul(fr(V), F(1000)), F(+a, +a + +b)); } },
  { has: "Ba lớp 7A, 7B, 7C góp sách cho thư viện", right: (q) => { const [a, b, c, h] = xs(q, /lớp: (\d+); (\d+); (\d+) học sinh\. Lớp đông nhất góp nhiều hơn lớp ít nhất (\d+) quyển/).map(Number); const k = F(h, Math.max(a, b, c) - Math.min(a, b, c)); return mul(k, F(a + b + c)); } },
  { has: "Mua 4 m vải hết 260 000 đồng", right: (q) => { const [m1, g1, m2, dua] = xs(q, /Mua (\d+) m vải hết ([\d ]+) đồng\. .* mua (\d+) m vải và đưa cho người bán ([\d ]+) đồng/).map(fr); return sub(dua, mul(div(g1, m1), m2)); } },
  { has: "đoạn thẳng dài 4 cm ứng với quãng đường thật dài 10 km", right: (q) => { const [a, b, c, v] = xs(q, /dài (\d+) cm ứng với quãng đường thật dài (\d+) km .* dài (\d+) cm trên bản đồ\. .* vận tốc (\d+) km\/h/).map(Number); return mul(F(c * b, a * v), F(60)); } },
  /* Đại lượng tỉ lệ nghịch */
  { has: "Biết x và y là hai đại lượng tỉ lệ nghịch, khi x = 4 thì y = 15", right: (q) => { const [x1, y1, y2] = xs(q, /x = (\S+) thì y = (\S+)\. Tìm x khi y = (\S+)\./).map(fr); return div(mul(x1, y1), y2); } },
  { has: "Một đội 12 công nhân làm xong một đoạn đường trong 15 ngày", right: (q) => { const [n1, d1, n2] = xs(q, /đội (\d+) công nhân làm xong một đoạn đường trong (\d+) ngày\. .* đội có (\d+) công nhân/).map(Number); return bangDV(q, F(n1 * d1, n2)); } },
  { has: "Khi x tăng lên gấp 3 lần thì y", right: (q) => { const k = +xs(q, /gấp (\d+) lần/)[0]; [F(2), F(-3), F(5, 2)].forEach((x) => [F(12), F(-7)].forEach((a) => assert.ok(eq(div(div(a, x), div(a, mul(F(k), x))), F(k))))); return motLuaChon(q, (o) => o === `giảm đi ${k} lần`); } },
  { has: "Mảnh vườn thứ nhất dài 12 m, rộng 6 m", right: (q) => { const [a, b, c] = xs(q, /thứ nhất dài (\d+) m, rộng (\d+) m\. .* dài (\d+) m và có cùng diện tích/).map(Number); return F(a * b, c); } },
  /* Biểu thức đại số */
  { has: "Biểu thức biểu thị lượng nước (lít) có trong bể sau t phút là", right: (q) => { const [V, k] = xs(q, /đang chứa (\d+) lít nước\. .* mỗi phút (\d+) lít/).map(Number); return motLuaChon(q, (o) => [1, 3, 10].every((t) => eq(ev(o, { t: F(t) }), F(V + k * t)))); } },
  { has: "Biểu thức biểu thị số tiền mua 5 quyển vở và 2 cây bút là", right: (q) => motLuaChon(q, (o) => [[3, 2], [8, 5], [12, 7]].every(([x, y]) => eq(ev(o, { x: F(x), y: F(y) }), F(5 * x + 2 * y)))) },
  { has: "Giá trị của biểu thức 5a − 9 tại a = 8 là ___.", right: (q) => { const [e, a] = xs(q, /biểu thức (.+) tại a = (\d+) là/); return str(ev(e, { a: F(+a) })); } },
  { has: "Giá một chiếc bánh là a nghìn đồng", right: (q) => { const [k, s_] = xs(q, /Mẹ mua (\d+) chiếc bánh và một hộp sữa giá (\d+) nghìn đồng/).map(Number); return motLuaChon(q, (o) => [3, 5, 12].every((a) => eq(ev(o, { a: F(a) }), F(k * a + s_)))); } },
  /* Đa thức một biến */
  { has: "Biểu thức nào dưới đây là đa thức một biến?", right: (q) => motLuaChon(q, (o) => { const bien = [...new Set(o.match(/[a-z]/g))]; return bien.length === 1 && bien[0] === "x"; }) },
  { has: "hạng tử bậc hai có hệ số là", right: (q) => { const p = xs(q, /P\(x\) = (.+), hạng tử bậc hai/)[0]; return bang(q, heSoMu(p, 2)); } },
  { has: "Đa thức 3x − 5 + x³ − 2x² được viết lại theo số mũ giảm dần", right: (q) => { const p = xs(q, /Đa thức (.+) được viết lại/)[0], h = p.split(/ (?=[+−] )/).map((s_) => s_.replace(/^\+ /, "").replace(/^− /, "−")); return h.slice().sort((a, b) => muCua(b) - muCua(a)); } },
  { has: "Đa thức nào dưới đây có bậc bằng 3?", right: (q) => motLuaChon(q, (o) => bac(o) === 3) },
  /* Phép cộng và phép trừ đa thức một biến */
  { has: "Hiệu P(x) − Q(x) bằng", right: (q) => { const [P, Q] = xs(q, /P\(x\) = (.+) và Q\(x\) = (.+)\. Hiệu/); return motLuaChon(q, (o) => dongNhat(o, `(${P}) − (${Q})`)); } },
  { has: "Hệ số của hạng tử có số mũ lớn nhất bằng", right: (q) => { const [A, B] = xs(q, /A\(x\) = (.+) và B\(x\) = (.+)\. Thu gọn/); return bang(q, caoNhat(`(${A}) − (${B})`)); } },
  { has: "Tìm nghiệm của đa thức nhận được khi cộng P(x) với Q(x).", right: (q) => { const [P, Q] = xs(q, /P\(x\) = (.+) và Q\(x\) = (.+)\. Tìm/); return nghiem1(`(${P}) + (${Q})`); } },
  { has: "Cho hai đa thức A(x) = 2x³ − x + 4 và B(x) = −x² + x − 1", right: (q) => { const [A, B] = xs(q, /A\(x\) = (.+) và B\(x\) = (.+)\. Mỗi/), S = `(${A}) + (${B})`, D = `(${A}) − (${B})`;
    const [o1, o2, o3, o4] = q.o; return [dongNhat(o1.split(" = ")[1], S), dongNhat(o2.split(" = ")[1], D), bac(S) === +/là (\d+)$/.exec(o3)[1], eq(tuDo(`(${B}) − (${A})`), fr(/bằng (\S+)$/.exec(o4)[1]))]; } },
  /* Phép nhân và phép chia đa thức một biến */
  { has: "Tìm x, biết (x + 4)(x − 1) − x(x + 2) = 40.", right: (q) => { const [e, v] = xs(q, /biết (.+) = (\S+)\.$/); return nghiem1(`${e} − ${v}`); } },
  { has: "biết (x − 2) · Q(x) = x³ − 8, rồi tính Q(3)", right: (q) => { const [b, a] = xs(q, /biết \((.+)\) · Q\(x\) = (.+), rồi/); const k = chiaDT(heSo(a), heSo(b)); assert.ok(k.r.length === 1 && eq(k.r[0], F(0)), "phép chia hết"); assert.ok(q.x.includes("Q(x) = x² + 2x + 4")); return giaTriDT(k.q, F(3)); } },
  { has: "có giá trị như nhau với mọi x. Tính giá trị đó.", right: (q) => { const e = xs(q, /biểu thức A = (.+) có giá trị như nhau/)[0], a = heSo(e); assert.equal(a.length, 1, "biểu thức không phụ thuộc vào x"); return a[0]; } },
  { has: "Khu đất nhà bác Tư hình chữ nhật, chiều rộng kém chiều dài 5 m", right: (q) => { const [h, t, g, S] = xs(q, /kém chiều dài (\d+) m\. Nếu tăng chiều rộng thêm (\d+) m và giảm chiều dài đi (\d+) m thì diện tích khu đất tăng thêm (\d+) m²/).map(Number);
    return nghiem1(`(x + ${t})(x + ${h - g}) − x(x + ${h}) − ${S}`); } },
  /* Làm quen với biến cố */
  { has: "Gieo một con xúc xắc. Biến cố nào dưới đây là biến cố không thể?", right: (q) => chonLoai(q, XUC_XAC, (o) => { let m;
      if ((m = /^Xuất hiện mặt (\d+) chấm$/.exec(o))) return (n) => n === +m[1];
      if ((m = /^Xuất hiện mặt có số chấm (chẵn|lẻ)$/.exec(o))) return (n) => n % 2 === (m[1] === "chẵn" ? 0 : 1);
      if ((m = /^Xuất hiện mặt có (ít|nhiều) hơn (\d+) chấm$/.exec(o))) return (n) => (m[1] === "ít" ? n < +m[2] : n > +m[2]);
      throw new Error("biến cố lạ: " + o); }, "không thể") },
  { has: "Gieo đồng thời hai con xúc xắc. Mỗi ý sau đúng hay sai?", right: (q) => q.o.map((o) => { const [dk, l] = tachLoai(o); let m, f;
    if ((m = /^Tổng số chấm xuất hiện (.+)$/.exec(dk))) { const g = dieuKien(m[1]); f = ([a, b]) => g(a + b); }
    else if ((m = /^Số chấm trên hai con xúc xắc hơn kém nhau không quá (\d+)$/.exec(dk))) f = ([a, b]) => Math.abs(a - b) <= +m[1];
    else throw new Error("biến cố lạ: " + dk);
    return loai(HAI_XX, f) === l; }) },
  { has: "Một hộp có sáu quả bóng cùng kích thước, ghi các số như hình vẽ", right: (q) => { const so = docBong(doc(q), "bóng"); assert.ok(q.x.includes(so.join("; "))); return chonLoai(q, so, (o) => dieuKien(o.replace(/^Lấy được quả bóng ghi /, "")), "chắc chắn"); } },
  { has: "Một hộp có 10 tấm thẻ ghi các số 11; 12; 13; …; 20", right: (q) => { const [a, b] = xs(q, /số (\d+); \d+; \d+; …; (\d+)\./).map(Number); return chonLoai(q, tu(a, b), (o) => dieuKien(o.replace(/^Rút được thẻ ghi /, "")), "ngẫu nhiên"); } },
  { has: "Biến cố “Mặt xuất hiện ghi số chẵn” là biến cố chắc chắn.", right: (q) => { const so = docXucXac(doc(q), "xúc xắc"); const [dk, l] = tachLoai(q.q.split(". ").pop().replace(/\.$/, "")); return loai(so, dieuKien(dk.replace(/^Mặt xuất hiện ghi /, ""))) === l; } },
  { has: "Bạn Hà viết bốn số 12; 24; 36; 48 lên bốn tấm thẻ", right: (q) => { const so = xs(q, /bốn số ([\d; ]+) lên/)[0].split("; ").map(Number), ten_ = { "chắc chắn": "Biến cố chắc chắn", "không thể": "Biến cố không thể", "ngẫu nhiên": "Biến cố ngẫu nhiên" };
    return q.l.map((l) => ten_[loai(so, dieuKien(l.replace(/^Số trên thẻ /, "")))]); } },
  { has: "Biến cố “Rút được lá phiếu ghi tên bạn Hùng” là", right: (q) => { const ds = xs(q, /tên ba bạn (.+)\. Cô giáo/)[0].split(/, | và /); assert.equal(ds.length, 3); return motLuaChon(q, (o) => o === "biến cố " + loai(ds, (x) => x === "Hùng")); } },
  { has: "Lấy ngẫu nhiên cùng lúc 3 viên bi từ hộp", right: (q) => { const [d, x, k] = xs(q, /có (\d+) viên bi trắng và (\d+) viên bi đen .* cùng lúc (\d+) viên bi/).map(Number); const bi = Array(d).fill("đ").concat(Array(x).fill("x"));
    const ch = []; const lay = (i, cur) => { if (cur.length === k) { ch.push(cur); return; } for (let j = i; j < bi.length; j++) lay(j + 1, cur.concat(bi[j])); }; lay(0, []);
    const f = (o) => { if (/ít nhất một viên bi trắng/.test(o)) return (c) => c.includes("đ"); if (/ít nhất một viên bi đen/.test(o)) return (c) => c.includes("x"); if (/đều có màu trắng/.test(o)) return (c) => c.every((y) => y === "đ"); if (/đều có màu đen/.test(o)) return (c) => c.every((y) => y === "x"); throw new Error("biến cố lạ: " + o); };
    return chonLoai(q, ch, f, "chắc chắn"); } },
  { has: "Quay vòng quay trong hình (chia thành 6 phần bằng nhau, mỗi phần ghi một số)", right: (q) => { const so = docVong(doc(q), "vòng quay").map(Number); assert.equal(so.length, +xs(q, /chia thành (\d+) phần/)[0]); return q.o.map((o) => { const [dk, l] = tachLoai(o); return loai(so, dieuKien(dk.replace(/^Mũi tên chỉ vào phần ghi /, ""))) === l; }); } },
  { has: "Bạn Bình tung một đồng xu hai lần.", right: (q) => { const kq = ["SS", "SN", "NS", "NN"];
    const f = (o) => { if (o === "Cả hai lần đều xuất hiện mặt sấp") return (c) => c === "SS"; if (o === "Số lần xuất hiện mặt ngửa bằng 3") return (c) => [...c].filter((y) => y === "N").length === 3; if (o === "Mỗi lần gieo đều xuất hiện mặt sấp hoặc mặt ngửa") return (c) => [...c].every((y) => "SN".includes(y)); if (o === "Tổng số lần xuất hiện mặt sấp và mặt ngửa bằng 2") return (c) => c.length === 2; throw new Error("biến cố lạ: " + o); };
    return chonLoai(q, kq, f, "ngẫu nhiên"); } },
  /* Làm quen với xác suất của biến cố */
  { has: "Bạn Minh gieo một con xúc xắc cân đối. Xác suất để xuất hiện mặt 5 chấm là", right: (q) => { const k = +xs(q, /mặt (\d) chấm/)[0]; return bang(q, xacSuat(XUC_XAC, (n) => n === k)); } },
  { has: "Tính xác suất để mũi tên dừng ở phần ghi “Vở”.", right: (q) => { const nhan = docVong(doc(q), "vòng quay quà"), dem = {}; nhan.forEach((t) => (dem[t] = (dem[t] || 0) + 1));
    assert.equal(nhan.length, +xs(q, /(\d+) phần/)[0]); assert.ok(Object.values(dem).every((v) => v === dem["Vở"]), "mỗi phần quà ghi ở cùng số phần (các biến cố đồng khả năng)");
    assert.ok(q.x.includes(Object.keys(dem).join(", "))); return xacSuat(nhan, (t) => t === "Vở"); } },
  { has: "Phải bỏ thêm vào túi bao nhiêu viên bi tím cùng loại", right: (q) => { const [v, t] = xs(q, /đựng (\d+) viên bi vàng và (\d+) viên bi tím/).map(Number); assert.ok(v > t); return F(v - t); } },
  { has: "Trong túi chỉ có các quả bóng màu xanh, cùng kích thước", right: (q) => bang(q, xacSuat(["xanh", "xanh", "xanh"], (x) => x === "xanh")) },
  { has: "Xác suất để số chấm xuất hiện là số chia hết cho 3 bằng", right: (q) => bang(q, xacSuat(XUC_XAC, dieuKien("chia hết cho 3"))) },
  { has: "số ghi trên thẻ lấy ra là bội của 5", right: (q) => { const [a, b, k] = xs(q, /số tự nhiên từ (\d+) đến (\d+), .* là bội của (\d+)\./).map(Number); return xacSuat(tu(a, b), (n) => n % k === 0); } },
  { has: "Lớp 7B có 35 học sinh. Cô giáo chọn ngẫu nhiên một học sinh", right: (q) => { const n = +xs(q, /có (\d+) học sinh/)[0]; return bang(q, xacSuat(tu(1, n), (i) => i === 1)); } },
  { has: "Số nào dưới đây không thể là xác suất của một biến cố?", right: (q) => motLuaChon(q, (o) => { const v = fr(o); return cmp(v, F(0)) < 0 || cmp(v, F(1)) > 0; }) },
  { has: "Bạn Khánh nghĩ ngẫu nhiên một số tự nhiên có một chữ số", right: () => xacSuat(tu(0, 9), (n) => n % 2 === 0) },
  { has: "có chữ số tận cùng là 7. Viết kết quả", right: (q) => { const [a, b, c] = xs(q, /ghi các số (\d+); \d+; \d+; …; (\d+)\. .* chữ số tận cùng là (\d)\./).map(Number); return xacSuat(tu(a, b), (n) => n % 10 === c); } },
  { has: "Sắp xếp ba biến cố theo khả năng xảy ra từ thấp đến cao.", right: (q) => { const [ds, gt] = xs(q, /ba biến cố (.+) lần lượt là (.+)\. Sắp xếp/), T = ds.split(/, | và /),
      V = gt.split("; ").map((s_) => (/%$/.test(s_) ? div(fr(s_.slice(0, -1)), F(100)) : fr(s_)));
    assert.ok(T.length === 3 && V.length === 3, "ba biến cố, ba xác suất"); V.forEach((v) => assert.ok(cmp(v, F(0)) >= 0 && cmp(v, F(1)) <= 0, "xác suất từ 0 đến 1")); assert.equal(new Set(V.map(str)).size, 3, "ba xác suất khác nhau");
    return T.map((t, i) => [t, V[i]]).sort((a, b) => cmp(a[1], b[1])).map(([t]) => "Biến cố " + t); } },
  /* Quan hệ giữa góc và cạnh đối diện trong một tam giác */
  { has: "Tam giác RST trong hình vẽ có góc S = 75° và góc T = 40°", right: (q) => { const svg = doc(q), H = docHinh(svg, "tam giác 75°, 40°");
    ["RS", "ST", "TR"].forEach((s_) => assert.ok(H.coNet(H.P(s_[0]), H.P(s_[1])), "thiếu cạnh " + s_));
    const S = gocGhi(svg, H, "góc S", "S", "R", "T"), T_ = gocGhi(svg, H, "góc T", "T", "R", "S"), [a, b] = xs(q, /góc S = (\d+)° và góc T = (\d+)°/).map(Number);
    assert.ok(S === a && T_ === b, "đề bài ghi đúng số đo trên hình"); const T = tgGoc("RST", { R: 180 - S - T_, S, T: T_ }); return motLuaChon(q, (o) => dungTG(T, o)); } },
  { has: "Cho tam giác XYZ có XY < XZ. Khẳng định nào sau đây đúng?", right: (q) => motDung(q, () => { const { A, B, C } = tamGiacLech(); return kc(A, B) < kc(A, C) ? { X: A, Y: B, Z: C } : { X: A, Y: C, Z: B }; },
    (o, H) => { const g = { X: gocP(H.X, H.Y, H.Z), Y: gocP(H.Y, H.Z, H.X), Z: gocP(H.Z, H.X, H.Y) }, c = { XY: kc(H.X, H.Y), YZ: kc(H.Y, H.Z), XZ: kc(H.X, H.Z) }; return dungTG({ g, c }, o.replace(/^Góc/, "góc")); }) },
  { has: "Ba hòn đảo A, B, C tạo thành một tam giác", right: (q) => { const [a, b] = xs(q, /góc BAC = (\d+)° và góc ABC = (\d+)°/).map(Number), T = tgGoc("ABC", { A: a, B: b, C: 180 - a - b });
    const xa = ["BC", "AC", "AB"].sort((u, v) => T.c[chuan(v)] - T.c[chuan(u)])[0]; return motLuaChon(q, (o) => chuan(o.replace(/Đảo |đảo | và /g, "")) === chuan(xa)); } },
  /* Quan hệ giữa đường vuông góc và đường xiên */
  { has: "Trong bốn đoạn thẳng AB, AC, AD, AH, đoạn thẳng nào ngắn nhất?", right: (q) => { const svg = doc(q), H = docHinh(svg, "đường xiên"), d = H.o.d;
    ["B", "C", "D", "H"].forEach((k) => assert.ok(H.L.some((l) => !l.dash && dDoan(H.P(k), l.a, l.b) < 0.8 && dDoan(d, l.a, l.b) < 0.8), k + " nằm trên đường thẳng d"));
    ["AB", "AC", "AD", "AH"].forEach((s_) => assert.ok(H.coNet(H.P(s_[0]), H.P(s_[1])), "thiếu đoạn " + s_));
    assert.ok(coVuong(svg, H.P("H"), H.P("A"), H.P("C")), "kí hiệu AH vuông góc với d tại H");
    return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return q.o.every((p) => { const [U, W] = doanTen(p); return dist(H.P(X), H.P(Y)) <= dist(H.P(U), H.P(W)); }); }); } },
  { has: "Lấy điểm B thuộc d, B khác H. Độ dài đoạn thẳng AB có thể là", right: (q) => { const h = fr(xs(q, /AH = ([\d,]+) cm/)[0]); return motLuaChon(q, (o) => cmp(soDV(o), h) > 0); } },
  { has: "Khoảng cách từ điểm C đến đường thẳng AB bằng độ dài đoạn thẳng nào?", right: (q) => { const svg = doc(q), H = docHinh(svg, "khoảng cách"), A = H.P("A"), B = H.P("B"), C = H.P("C"), K = H.P("K");
    assert.ok(dDoan(K, A, B) < 0.8 && coVuong(svg, K, C, B), "CK vuông góc với AB tại K có kí hiệu"); return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return [X, Y].includes("C") && Math.abs(dist(H.P(X), H.P(Y)) - dThang(C, A, B)) < 0.5; }); } },
  /* Quan hệ giữa ba cạnh của một tam giác */
  { has: "Ba thanh nẹp gỗ dài 12 cm, 20 cm và 45 cm", right: (q) => { const [a, b, c] = xs(q, /dài (\d+) cm, (\d+) cm và (\d+) cm/).map(Number); for (let k = 1; k < c; k++) if (laTamGiac([a, b, c - k])) return F(k); throw new Error("không cắt được"); } },
  { has: "Cho tam giác ABC cân tại A và điểm M nằm trong tam giác sao cho MB = MC", essay: (q) => {
    // M nằm trong tam giác cân, MB = MC: M nằm trên đường trung trực của BC (đường cao từ A), giữa A và trung điểm của BC
    for (let i = 0; i < 300; i++) { const b = rnd(0.5, 6), h = rnd(0.5, 8), A = [0, h], B = [-b, 0], C = [b, 0], M = [0, rnd(0.01, 0.99) * h];
      assert.ok(Math.abs(kc(A, B) - kc(A, C)) < 1e-9 && Math.abs(kc(M, B) - kc(M, C)) < 1e-9, "giả thiết đúng trên hình thử");
      assert.ok(kc(M, A) + kc(M, B) + kc(M, C) > (kc(A, B) + kc(B, C) + kc(C, A)) / 2, "MA + MB + MC lớn hơn nửa chu vi trên mọi hình"); }
    essayCheck(q, ["AB = AC", "MB = MC", "cạnh AM chung", "ΔAMB = ΔAMC (c.c.c)", "MA + MB > AB, MB + MC > BC, MC + MA > CA", "2(MA + MB + MC) > AB + BC + CA", "nửa chu vi"],
      ["ΔAMB = ΔAMC (c.c.c)", "MA + MB > AB, MB + MC > BC, MC + MA > CA", "2(MA + MB + MC) > AB + BC + CA", "MA + MB + MC > (AB + BC + CA) : 2"]); } },
  { has: "Cho ba điểm A, B, C thoả mãn AB = 6 cm, BC = 10 cm và AC = 16 cm", right: (q) => { const [ab, bc, ac] = xs(q, /AB = (\d+) cm, BC = (\d+) cm và AC = (\d+) cm/).map(Number);
    const giua = ab + bc === ac ? "B" : ab + ac === bc ? "A" : ac + bc === ab ? "C" : null; return motLuaChon(q, (o) => (giua ? o === `Điểm ${giua} nằm giữa hai điểm ${"ABC".replace(giua, "").split("").join(" và ")}` : o === "AB, BC, CA là ba cạnh của một tam giác")); } },
  { has: "Bạn Nam có bốn que tính dài 2 cm, 3 cm, 4 cm và 6 cm", right: (q) => { const v = xs(q, /dài (\d+) cm, (\d+) cm, (\d+) cm và (\d+) cm/).map(Number); let k = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) for (let l = j + 1; l < 4; l++) if (laTamGiac([v[i], v[j], v[l]])) k++; return motLuaChon(q, (o) => +o === k); } },
  { has: "Một tam giác cân có thể có độ dài ba cạnh là bộ số đo nào sau đây?", right: (q) => motLuaChon(q, (o) => { const v = baDoDai(o); return laTamGiac(v) && new Set(v).size < 3; }) },
  { has: "Cho tam giác ABC với AB = 5 cm, AC = 11 cm; AM là đường trung tuyến", right: (q) => { const [b, c] = xs(q, /AB = (\d+) cm, AC = (\d+) cm/).map(Number);
    return luonDung(q, () => { const g = rnd(0.5, 179.5) * RAD, A = [0, 0], B = [b, 0], C = [c * Math.cos(g), c * Math.sin(g)]; return { AM: kc(A, giuaP(B, C)) }; },
      (o, H) => { const p = o.replace(/ cm/g, "").split(/ (<|>|=) /), v = (s_) => (s_ === "AM" ? H.AM : toNum(fr(s_))), ok = (u, op, w) => (op === "<" ? u < w - 1e-9 : op === ">" ? u > w + 1e-9 : Math.abs(u - w) < 1e-9); for (let i = 1; i < p.length; i += 2) if (!ok(v(p[i - 1]), p[i], v(p[i + 1]))) return false; return true; }); } },
  /* Sự đồng quy của ba đường trung tuyến, ba đường phân giác */
  { has: "Trong hình vẽ, G là trọng tâm của tam giác ABC. Khẳng định nào sau đây đúng?", right: (q) => { const svg = doc(q), H = docHinh(svg, "trọng tâm"), [A, B, C, K, L, N, G] = ["A", "B", "C", "K", "L", "N", "G"].map(H.P);
    [["B", "K", "C", 1], ["C", "L", "A", 2], ["A", "N", "B", 3]].forEach(([X, Y, Z, k]) => { assert.ok(dist(H.P(Y), giuaP(H.P(X), H.P(Z))) < 0.5, Y + " là trung điểm của " + X + Z); assert.ok(vachTren(svg, H.P(X), H.P(Y)) === k && vachTren(svg, H.P(Y), H.P(Z)) === k, "kí hiệu " + X + Y + " = " + Y + Z); });
    [[A, K], [B, L], [C, N]].forEach(([X, Y]) => assert.ok(H.coNet(X, Y) && dDoan(G, X, Y) < 0.8, "G nằm trên ba đường trung tuyến"));
    assert.ok(dist(G, [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]) < 0.8, "G là trọng tâm");
    return motLuaChon(q, (o) => { const m = /^Ba điểm ([A-Z]), ([A-Z]), ([A-Z]) thẳng hàng$/.exec(o); assert.ok(m, "lựa chọn lạ " + o); const [X, Y, Z] = m.slice(1).map(H.P);
      return Math.abs((Y[0] - X[0]) * (Z[1] - X[1]) - (Y[1] - X[1]) * (Z[0] - X[0])) / dist(X, Z) < 0.8; }); } },
  { has: "Gọi Q là trung điểm của đoạn thẳng GM. Tính độ dài đoạn thẳng AQ.", right: (q) => { const am = F(+xs(q, /AM = (\d+) cm/)[0]), ag = mul(F(2, 3), am), gm = sub(am, ag); return add(ag, div(gm, F(2))); } },
  { has: "Tam giác ABC có AD là đường phân giác (D thuộc cạnh BC)", right: (q) => motDung(q, () => { const { A, B, C } = tamGiacLech(), b = kc(A, C), c = kc(A, B); return { A, B, C, D: [(b * B[0] + c * C[0]) / (b + c), (b * B[1] + c * C[1]) / (b + c)] }; }, (o, H) => {
    if (o === "Góc BAD bằng góc CAD") return Math.abs(gocP(H.A, H.B, H.D) - gocP(H.A, H.C, H.D)) < 1e-6;
    if (o === "Điểm D là trung điểm của BC") return kc(H.D, giuaP(H.B, H.C)) < 1e-6;
    if (o === "AD vuông góc với BC") return Math.abs(gocP(H.D, H.A, H.B) - 90) < 1e-6;
    if (o === "Góc ABD bằng góc ACD") return Math.abs(gocP(H.B, H.A, H.D) - gocP(H.C, H.A, H.D)) < 1e-6;
    throw new Error("lựa chọn lạ " + o); }) },
  { has: "Biết GM + GN + GP = 11 cm. Tính tổng AM + BN + CP.", right: (q) => { const s_ = F(+xs(q, /GP = (\d+) cm/)[0]); for (let i = 0; i < 50; i++) { const { A, B, C } = tamGiacLech(), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], tg = kc(G, giuaP(B, C)) + kc(G, giuaP(C, A)) + kc(G, giuaP(A, B)), tt = kc(A, giuaP(B, C)) + kc(B, giuaP(C, A)) + kc(C, giuaP(A, B)); assert.ok(Math.abs(tt - 3 * tg) < 1e-9); } return mul(F(3), s_); } },
  { has: "Lấy điểm G trên đoạn thẳng AM sao cho AG = 2GM; tia BG cắt cạnh AC tại E.", right: (q) => { const ac = fr(xs(q, /AC = (\d+) cm/)[0]);
    const giao = (P, Q, U, W) => { const d = (Q[0] - P[0]) * (W[1] - U[1]) - (Q[1] - P[1]) * (W[0] - U[0]), t = ((U[0] - P[0]) * (W[1] - U[1]) - (U[1] - P[1]) * (W[0] - U[0])) / d; return [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]; };
    for (let i = 0; i < 50; i++) { const { A, B, C } = tamGiacLech(), M = giuaP(B, C), G = [A[0] + (M[0] - A[0]) * 2 / 3, A[1] + (M[1] - A[1]) * 2 / 3], E = giao(B, G, A, C);
      assert.ok(Math.abs(kc(A, G) - 2 * kc(G, M)) < 1e-9 && Math.abs(kc(A, E) - kc(A, C) / 2) < 1e-6, "G chia AM theo tỉ số 2 : 1 thì tia BG đi qua trung điểm của AC"); }
    assert.ok(q.x.includes("trọng tâm"), "lời giải nêu G là trọng tâm"); return div(ac, F(2)); } },
  { has: "Trong hình vẽ, đoạn thẳng nào là một đường trung tuyến của tam giác ABC?", right: (q) => { const svg = doc(q), H = docHinh(svg, "ba đường"), [A, B, C, Hh, D, N] = ["A", "B", "C", "H", "D", "N"].map(H.P);
    [Hh, D, N].forEach((X) => assert.ok(dDoan(X, B, C) < 0.8, "chân đường nằm trên BC"));
    assert.ok(coVuong(svg, Hh, A, C), "kí hiệu AH vuông góc với BC"); assert.ok(cungTai(svg, A, B, D) === 1 && cungTai(svg, A, D, C) === 1 && Math.abs(goc(A, B, D) - goc(A, D, C)) < 0.5, "kí hiệu AD là đường phân giác");
    assert.ok(dist(N, giuaP(B, C)) < 0.5 && vachTren(svg, B, N) === 1 && vachTren(svg, N, C) === 1, "kí hiệu N là trung điểm của BC");
    return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return X === "A" && dist(H.P(Y), giuaP(B, C)) < 0.5; }); } },
  { has: "Tam giác ABC vuông tại A có AB = 20 cm, AC = 21 cm, BC = 29 cm", right: (q) => { const [b, c, a] = xs(q, /AB = (\d+) cm, AC = (\d+) cm, BC = (\d+) cm/).map(Number); assert.equal(b * b + c * c, a * a, "ba cạnh của tam giác vuông tại A"); return div(F(b * c), F(a + b + c)); } },
  /* Sự đồng quy của ba đường trung trực, ba đường cao */
  { has: "đoạn thẳng nào là đường cao xuất phát từ đỉnh B của tam giác ABC?", right: (q) => { const svg = doc(q), H = docHinh(svg, "trực tâm"), [A, B, C, D, E, Fp, Hh] = ["A", "B", "C", "D", "E", "F", "H"].map(H.P);
    [[D, B, C, A, C], [E, C, A, B, C], [Fp, A, B, C, B]].forEach(([X, U, W, Z, Y]) => { assert.ok(dDoan(X, U, W) < 0.8 && coVuong(svg, X, Z, Y), "đường cao có kí hiệu góc vuông"); assert.ok(H.coNet(Z, X) && dDoan(Hh, Z, X) < 0.8, "H nằm trên ba đường cao"); });
    assert.ok(dist(Hh, trucTamP(A, B, C)) < 0.8, "H là giao điểm của ba đường cao");
    return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return X === "B" && H.coNet(B, H.P(Y)) && Math.abs(dist(B, H.P(Y)) - dThang(B, A, C)) < 0.5 && dDoan(H.P(Y), A, C) < 0.8; }); } },
  { has: "Biết góc OAB = 25° và góc OAC = 30°. Số đo góc OBC bằng bao nhiêu độ?", right: (q) => { const [a, b] = xs(q, /góc OAB = (\d+)° và góc OAC = (\d+)°/).map(Number), x = (180 - 2 * (a + b)) / 2;
    const A0 = a + b, B0 = a + x, C0 = b + x; assert.ok([A0, B0, C0].every((g) => g < 90), "tam giác nhọn: O nằm trong tam giác"); return F(x); } },
  { has: "Tam giác ABC cân tại A có BC = 18 cm và AH là đường cao (H thuộc BC)", right: (q) => { const a = F(+xs(q, /BC = (\d+) cm/)[0]);
    for (let i = 0; i < 50; i++) { const b = rnd(0.5, 6), h = rnd(0.5, 8), A = [0, h], B = [-b, 0], C = [b, 0], Hh = chanP(A, B, C); assert.ok(Math.abs(kc(B, Hh) - kc(B, C) / 2) < 1e-9, "đường cao từ đỉnh của tam giác cân đi qua trung điểm cạnh đáy"); }
    return bangDV(q, div(a, F(2))); } },
  { has: "Tam giác nhọn MNP có NE và PF là hai đường cao", right: (q) => motDung(q, () => { const t = tamGiacLech(true); return Object.assign(t, { H: trucTamP(t.A, t.B, t.C) }); }, (o, T) => {
    const M = giuaP(T.B, T.C), dir = [T.H[0] - T.A[0], T.H[1] - T.A[1]], bc = [T.C[0] - T.B[0], T.C[1] - T.B[1]]; // M, N, P của đề ứng với A, B, C của hình thử
    if (o === "MH vuông góc với NP") return Math.abs(dir[0] * bc[0] + dir[1] * bc[1]) < 1e-6 * Math.hypot(...dir) * Math.hypot(...bc);
    if (o === "MH đi qua trung điểm của NP") return Math.abs(cross(dir, [M[0] - T.A[0], M[1] - T.A[1]])) < 1e-6;
    if (o === "MH là tia phân giác của góc NMP") return Math.abs(gocP(T.A, T.B, T.H) - gocP(T.A, T.C, T.H)) < 1e-6;
    if (o === "HN = HP") return Math.abs(kc(T.H, T.B) - kc(T.H, T.C)) < 1e-6;
    throw new Error("lựa chọn lạ " + o); }) },
  { has: "M là trung điểm của BC. Đường thẳng nào là đường trung trực ứng với cạnh BC", right: (q) => { const svg = doc(q), H = docHinh(svg, "trung trực"), [A, B, C, Hh, M] = ["A", "B", "C", "H", "M"].map(H.P), d = H.o.d;
    assert.ok(dist(M, giuaP(B, C)) < 0.5 && vachTren(svg, B, M) === 1 && vachTren(svg, M, C) === 1, "kí hiệu M là trung điểm của BC"); assert.ok(coVuong(svg, Hh, A, C), "kí hiệu AH vuông góc với BC");
    const ld = H.L.find((l) => dist(l.a, d) < 0.8 || dist(l.b, d) < 0.8); assert.ok(ld && dDoan(M, ld.a, ld.b) < 0.8 && coVuong(svg, M, d, C), "d đi qua M, có kí hiệu vuông góc với BC");
    const duong = (o) => { const t = o.replace("Đường thẳng ", ""); return t === "d" ? [ld.a, ld.b] : doanTen(t).map(H.P); };
    return motLuaChon(q, (o) => { const [U, W] = duong(o), v = subv(W, U); return dThang(giuaP(B, C), U, W) < 0.8 && Math.abs(dot(v, subv(C, B))) < 0.01 * Math.hypot(...v) * dist(B, C); }); } },
  { has: "Tam giác ABC vuông tại A. Trực tâm của tam giác ABC là", right: (q) => { for (let i = 0; i < 50; i++) { const b = rnd(1, 9), c = rnd(1, 9), A = [0, 0], B = [b, 0], C = [0, c]; assert.ok(kc(trucTamP(A, B, C), A) < 1e-6); } return motLuaChon(q, (o) => o === "điểm A"); } },
  { has: "Trực tâm của tam giác IKL nằm bên trong tam giác đó.", right: (q) => { const g = +xs(q, /góc I = (\d+)°/)[0];
    return moiHinh(() => { const m = rnd(1, 8), p = rnd(1, 8), M = [0, 0], N = [m, 0], P = [p * Math.cos(g * RAD), p * Math.sin(g * RAD)], H = trucTamP(M, N, P), s = [cross(subv(N, M), subv(H, M)), cross(subv(P, N), subv(H, N)), cross(subv(M, P), subv(H, P))]; return s.every((x) => x > 0) || s.every((x) => x < 0); }, (x) => x, "trực tâm nằm trong tam giác"); } },
  { has: "AD là đường cao (D thuộc BC). Số đo góc BAD bằng bao nhiêu độ?", right: (q) => { const [b, c] = xs(q, /góc B = (\d+)°, góc C = (\d+)°/).map(Number); assert.ok(b < 90 && c < 90, "D nằm giữa B và C"); return F(90 - b); } },
  { has: "Biết góc OBC = 25°, số đo góc BOC bằng bao nhiêu độ?", right: (q) => F(180 - 2 * +xs(q, /góc OBC = (\d+)°/)[0]) },
  { has: "Đoạn thẳng nào là đường cao kẻ từ đỉnh A của tam giác?", right: (q) => { const svg = doc(q), H = docHinh(svg, "đường cao, góc tù"), [A, B, C, Kk, M] = ["A", "B", "C", "K", "M"].map(H.P);
    assert.ok(goc(B, A, C) > 90, "góc B tù"); assert.ok(dThang(Kk, B, C) < 0.8 && dDoan(Kk, B, C) > 5, "K nằm trên đường thẳng BC, ngoài đoạn BC"); assert.ok(H.coNet(Kk, B, true), "phần kéo dài KB vẽ nét đứt");
    assert.ok(coVuong(svg, Kk, A, B), "kí hiệu AK vuông góc với BC"); assert.ok(dist(M, giuaP(B, C)) < 0.5 && vachTren(svg, B, M) === 1 && vachTren(svg, M, C) === 1, "kí hiệu M là trung điểm của BC");
    return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return X === "A" && Math.abs(dist(A, H.P(Y)) - dThang(A, B, C)) < 0.5; }); } },
  /* Hình hộp chữ nhật và hình lập phương */
  { has: "đoạn thẳng nào là một đường chéo của hình hộp?", right: (q) => { const B = docHop(doc(q), "hộp ABCD"); return motLuaChon(q, (o) => { const [X, Y] = doanTen(o), a = B.vt(B.o[X]), b = B.vt(B.o[Y]); return a.every((v, i) => v !== b[i]); }); } },
  { has: "chiều rộng 5 cm và thể tích 240 cm³. Tính chiều cao", right: (q) => { const B = docHop(doc(q), "hộp thiếu cao"), S = soHop(q.svg, B, "hộp thiếu cao"), [L, W, V] = xs(q, /chiều dài (\d+) cm, chiều rộng (\d+) cm và thể tích (\d+) cm³/).map(Number);
    assert.ok(eq(S.r.dai, F(L)) && eq(S.r.rong, F(W)) && S.r.cao === null, "hình ghi chiều dài, chiều rộng như đề và “?” ở chiều cao"); const h = F(V, L * W); assert.ok(Math.abs(S.ve.cao / S.ti - toNum(h)) < 0.05, "chiều cao vẽ đúng tỉ lệ với đáp án"); return h; } },
  { has: "mực nước trong bể cao 30 cm. Thả vào bể một hòn đá cảnh", right: (q) => { const [a, b, h1, h2] = xs(q, /dài (\d+) cm, rộng (\d+) cm; mực nước trong bể cao (\d+) cm\. .* dâng lên tới (\d+) cm/).map(Number); return F(a * b * (h2 - h1)); } },
  { has: "Thể tích của hình lập phương có cạnh 5 cm là", right: (q) => { const a = +xs(q, /cạnh (\d+) cm/)[0]; return motLuaChon(q, (o) => o === `${a ** 3} cm³`); } },
  { has: "Một hình lập phương có thể tích 343 cm³", right: (q) => { const V = +xs(q, /thể tích (\d+) cm³/)[0], a = Math.round(Math.cbrt(V)); assert.equal(a ** 3, V); return F(4 * a * a); } },
  { has: "Một thùng gỗ dạng hình hộp chữ nhật không có nắp", right: (q) => { const [L, W, H] = xs(q, /dài ([\d,]+) m, rộng ([\d,]+) m, cao ([\d,]+) m/).map(fr); return add(mul(mul(F(2), add(L, W)), H), mul(L, W)); } },
  { has: "cạnh nào song song và bằng cạnh MM′?", right: (q) => { const B = docHop(doc(q), "hộp MNPQ"), u = subv(B.o["M′"], B.o.M);
    return motLuaChon(q, (o) => { const [X, Y] = doanTen(o), v = subv(B.o[Y], B.o[X]); return B.canh.some((c) => [c.a, c.b].includes(B.o[X]) && [c.a, c.b].includes(B.o[Y])) && Math.abs(cross(u, v)) < 0.5 && Math.abs(Math.hypot(...u) - Math.hypot(...v)) < 0.5 && X !== "M"; }); } },
  { has: "Gấp hình khai triển bên thì được một hình hộp chữ nhật", right: (q) => { const v = docLuoiHop(doc(q), "khai triển hộp"); return bangDV(q, v.reduce(mul, F(1))); } },
  { has: "Hình hộp chữ nhật ABCD.A′B′C′D′ trong hình có AB = 6 cm, BC = 4 cm, AA′ = 5 cm", right: (q) => { const B = docHop(doc(q), "hộp 6, 4, 5"), S = soHop(q.svg, B, "hộp 6, 4, 5"), L = S.r.dai, W = S.r.rong, H = S.r.cao;
    assert.ok([["AB", L], ["BC", W], ["AA′", H]].every(([s_, v]) => q.q.includes(`${s_} = ${str(v)} cm`)), "đề bài ghi đúng số đo trên hình");
    const ab = subv(B.o.B, B.o.A), bc = subv(B.o.C, B.o.B), aa = subv(B.o["A′"], B.o.A);
    assert.ok(Math.abs(ab[1]) < 0.6 && Math.abs(aa[0]) < 0.6 && Math.abs(bc[0]) > 1 && Math.abs(bc[1]) > 1, "AB là chiều dài, BC chiều rộng, AA′ chiều cao trên hình");
    const so = (o) => fr(/(\d+) cm[²³]?$/.exec(o)[1]);
    return q.o.map((o) => { if (/^Cạnh CC′ dài/.test(o)) return eq(so(o), H); if (/mặt đáy ABCD/.test(o)) return eq(so(o), mul(L, W)); if (/xung quanh/.test(o)) return eq(so(o), mul(mul(F(2), add(L, W)), H)); if (/Thể tích/.test(o)) return eq(so(o), mul(mul(L, W), H)); throw new Error("ý lạ " + o); }); } },
  { has: "chiều dài gấp đôi chiều rộng, chiều cao 5 cm và diện tích xung quanh 120 cm²", right: (q) => { const [h, S] = xs(q, /chiều cao (\d+) cm và diện tích xung quanh (\d+) cm²/).map(Number), a = F(S, 2 * 3 * h); return mul(mul(mul(F(2), a), a), F(h)); } },
  { has: "Nếu độ dài cạnh của một hình lập phương tăng lên gấp 2 lần", right: (q) => { const k = +xs(q, /gấp (\d+) lần/)[0]; return motLuaChon(q, (o) => o === `${k ** 3} lần`); } },
  /* Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác */
  { has: "Hình lăng trụ đứng tam giác ABC.A′B′C′ ở hình bên có bao nhiêu mặt bên?", right: (q) => { const K = docKhoi(doc(q), "lăng trụ ABC"); assert.equal(K.truoc.length, 3, "đáy là tam giác"); assert.ok(["A", "B", "C"].every((k) => K.o[k] && K.o[k + "′"])); return motLuaChon(q, (o) => +o === K.truoc.length); } },
  { has: "Một nhà kho gồm phần dưới dạng hình hộp chữ nhật dài 12 m", right: (q) => { const [a, b, c, l, e, h] = xs(q, /dài (\d+) m, rộng (\d+) m, cao (\d+) m và phần mái dạng hình lăng trụ đứng tam giác dài (\d+) m, mặt đáy là tam giác có một cạnh (\d+) m và chiều cao tương ứng (\d+) m/).map(Number);
    assert.ok(l === a && e === b, "mái phủ vừa phần dưới"); return add(F(a * b * c), F(e * h * l, 2)); } },
  { has: "đáy là hình thoi cạnh 5 cm, chiều cao của hình lăng trụ là 7 cm", right: (q) => { const [a, h] = xs(q, /hình thoi cạnh (\d+) cm, chiều cao của hình lăng trụ là (\d+) cm/).map(Number); return F(4 * a * h); } },
  { has: "Một hộp bánh có dạng hình lăng trụ đứng tam giác dài 25 cm", essay: (q) => { const [l, d, b, h] = xs(q, /dài (\d+) cm; mặt đáy là tam giác cân có cạnh đáy (\d+) cm, hai cạnh bên (\d+) cm và chiều cao ứng với cạnh đáy (\d+) cm/).map(Number);
    assert.equal((d / 2) ** 2 + h * h, b * b, "tam giác cân có chiều cao đúng với ba cạnh"); const S = d * h / 2, V = S * l, Sxq = (2 * b + d) * l;
    essayCheck(q, [`${d} · ${h} : 2 = ${S} (cm²)`, `${S} · ${l} = ${V} (cm³)`, `(${b} + ${b} + ${d}) · ${l} = ${Sxq} (cm²)`, `${Sxq} + 2 · ${S} = ${Sxq + 2 * S} (cm²)`], [`${V} (cm³)`, `${Sxq + 2 * S} (cm²)`]); } },
  { has: "đoạn thẳng nào là một cạnh bên?", right: (q) => { const K = docKhoi(doc(q), "lăng trụ DEF"); return motLuaChon(q, (o) => { const [X, Y] = doanTen(o); return Y === X + "′" && K.truoc.includes(K.o[X]); }); } },
  { has: "có diện tích đáy 13 cm² và chiều cao 9 cm. Thể tích", right: (q) => { const [S, h] = xs(q, /diện tích đáy (\d+) cm² và chiều cao (\d+) cm/).map(Number); return bangDV(q, F(S * h)); } },
  { has: "Hình lăng trụ đứng tam giác ở hình bên có các số đo như trên hình.", right: (q) => { const svg = doc(q), K = docKhoi(svg, "lăng trụ 3, 4, 5"); assert.equal(K.truoc.length, 3);
    const day = K.so.filter((s_) => K.truoc.includes(s_.e.a) && K.truoc.includes(s_.e.b)), ben = K.so.filter((s_) => !day.includes(s_));
    assert.ok(day.length === 3 && ben.length === 1 && Math.abs(Math.abs(cross(subv(ben[0].e.b, ben[0].e.a), K.d))) < 1, "ghi ba cạnh đáy và chiều cao trên một cạnh bên");
    const ti = dist(day[0].e.a, day[0].e.b) / toNum(day[0].v); day.forEach((s_) => assert.ok(Math.abs(dist(s_.e.a, s_.e.b) / toNum(s_.v) - ti) < 0.01 * ti, "cạnh đáy đúng tỉ lệ"));
    assert.ok(Math.abs(2 * K.dai / toNum(ben[0].v) - ti) < 0.01 * ti, "chiều cao vẽ bằng nửa độ dài, đúng tỉ lệ"); return mul(day.reduce((s_, x) => add(s_, x.v), F(0)), ben[0].v); } },
  { has: "Gấp hình khai triển bên thì được một hình lăng trụ đứng tam giác", right: (q) => { const L = docLuoiLangTru(doc(q), "khai triển lăng trụ"); return mul(L.rong.reduce(add, F(0)), L.cao); } },
  { has: "mặt đáy là hình thang ABCD với AB = 5 cm, CD = 11 cm, AB song song với CD", right: (q) => { const [l, a, b, c, h] = xs(q, /dài (\d+) cm; mặt đáy là hình thang ABCD với AB = (\d+) cm, CD = (\d+) cm, AB song song với CD, AD = BC = (\d+) cm và chiều cao (\d+) cm/).map(Number);
    assert.equal(((b - a) / 2) ** 2 + h * h, c * c, "hình thang cân có chiều cao đúng với các cạnh"); return F((a + b + 2 * c) * l + (a + b) * h); } },
  { has: "Một con dốc bằng bê tông có dạng hình lăng trụ đứng tam giác", right: (q) => { const [a, b, r, k] = xs(q, /AB = ([\d,]+) m, AC = ([\d,]+) m; con dốc rộng ([\d,]+) m .* cần (\d+) kg xi măng/).map(fr); return mul(mul(div(mul(a, b), F(2)), r), k); } },
  { has: "Một khối nhựa có dạng hình lăng trụ đứng tam giác, thể tích 390 cm³", right: (q) => { const [V, a, b] = xs(q, /thể tích (\d+) cm³, mặt đáy là tam giác có một góc vuông, hai cạnh kề góc vuông dài (\d+) cm và (\d+) cm/).map(Number); return F(V * 2, a * b); } },
];

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài hoặc một lựa chọn) ---------- */
let n = 0;
const dung = new Set();
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), khoa = q.q + "\n" + (q.o || []).join("\n"), cs_ = CHECKS.filter((c) => khoa.includes(c.has)), dai = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.type === "essay") { assert.ok(c.essay, "câu tự luận cần mục kiểm tra tự luận"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)), "điểm mỗi ý chia hết cho 0,25"); assert.equal(q.rubric.reduce((t, r) => t + r.p, 0), 2, "thang chấm 2 điểm"); }
    else {
      const want = c.right(q);
      if (q.type === "num") {
        assert.ok(want && typeof want === "object" && "n" in want, "right của câu trả lời bằng số trả số hữu tỉ");
        if (typeof q.ans === "string") {
          assert.ok(/^-?\d+\/\d+$/.test(q.ans) && str(fr(q.ans)) === q.ans && fr(q.ans).d > 1, "đáp án phân số viết tối giản: " + q.ans);
          assert.ok(eq(fr(q.ans), want), "đáp án " + q.ans + ", tính được " + str(want)); assert.ok(/Viết kết quả dưới dạng phân số\./.test(q.q), "đề dặn viết kết quả dưới dạng phân số");
        } else assert.ok(Math.abs(q.ans - toNum(want)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      } else if (q.type === "fill") {
        assert.equal(q.ans.length, 1, "câu điền một đáp án"); assert.strictEqual(q.ans[0], want, "đáp án " + q.ans[0] + ", tính được " + want);
      } else {
        const got = { tf: () => q.a, tf4: () => q.a, match: () => q.r.slice(0, q.l.length), order: () => q.o }[q.type] || (() => q.o[0]);
        assert.strictEqual(JSON.stringify(got()), JSON.stringify(want), "đáp án " + JSON.stringify(got()) + ", tính được " + JSON.stringify(want));
      }
    }
    if (q.type === "mc") {
      assert.equal(new Set(q.o).size, q.o.length, "hai lựa chọn trùng nhau");
      const dai_ = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * dai_ && q.o[0].length - dai_ > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "match") { assert.equal(new Set(q.r).size, q.r.length, "ô nối trùng nhau"); assert.ok(q.r.length >= q.l.length, "nối cột đủ ô"); }
    if (q.type === "tf4") assert.ok(q.a.includes(true) && q.a.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
    if (q.svg) { assert.ok(hinhDaDoc.has(q.svg), "hình chưa được đọc lại"); chuHinh(q.svg, at); }
    if (c.more) c.more(q);
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + String(e.stack || "").split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối năm của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "7-toan.js" && /^toan7-ck2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối năm nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
const kho = pool.questions;
// hình theo lời giao việc: tam giác có đường trung tuyến, phân giác, trung trực, đường cao; đường vuông góc, đường xiên; hình hộp, lăng trụ đứng,
// hình khai triển; vòng quay, xúc xắc
{ const svgs = kho.filter((q) => q.svg).map((q) => /<title>([^<]*)</.exec(q.svg)[1]), co = (re) => svgs.filter((s_) => re.test(s_)).length;
  assert.ok(co(/^Tam giác|đường xiên/) >= 8 && co(/trung tuyến/) >= 1 && co(/đường cao/) >= 1 && co(/^Hình hộp chữ nhật/) >= 4 && co(/lăng trụ đứng/) >= 4 && co(/khai triển/) >= 3 && co(/^Vòng quay/) >= 2 && co(/xúc xắc/) >= 1 && co(/quả bóng/) >= 1, "kho đủ các loại hình của lời giao việc"); }

/* ---------- chữ, số như sách (Toán 7 tập hai in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
// câu hỏi chính việc nhận ra, sắp xếp đa thức hay bậc (đa thức viết chưa sắp xếp như bài tập của sách)
const KHONG_SAP = ["5 − 2x + x³", "3x − 5 + x³ − 2x²", "2x + x³ − 1", "7 − 4x"];
const daThuc = (s_) => [...String(s_).matchAll(/(?:^|[=(:\s,;])((?:[−]?\d*(?:,\d+)?x[⁰¹²³⁴⁵⁶⁷⁸⁹]*|[−]?\d+(?:,\d+)?)(?: [+−] (?:\d*(?:,\d+)?x[⁰¹²³⁴⁵⁶⁷⁸⁹]*|\d+(?:,\d+)?))+)(?=$|[\s.,;)]|\s·)/g)].map((m) => m[1]).filter((p) => /x/.test(p));
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50), T = chu(q);
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;=])-\d/.test(s_), at + ": dấu trừ của số âm viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|huyện|63 tỉnh/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])x\^|\*|<=|>=|!=/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
    // tên gọi sách không dùng; Toán 7 không dạy định lí Pythagore, không gian mẫu, công thức cộng xác suất
    assert.ok(!/ngoại tỉ|trung tỉ|hình chiếu|Pythagore|Py-ta-go|nhị thức|tam thức|đơn thức nhiều biến|không gian mẫu|phép thử|ki-lô-gam|xăng-ti-mét|tâm đường tròn ngoại tiếp|nội tiếp/i.test(s_), at + ": tên gọi không dùng: " + s_);
    // tên điểm có dấu phẩy trên viết ′ như sách (A′, không A' hay A’)
    assert.ok(!/[A-Z]['’]/.test(s_), at + ": tên điểm viết dấu ′: " + s_);
  });
  [q.q].concat(q.o || [], q.l || [], q.r || []).forEach((s_) => daThuc(s_).forEach((p) => { if (!KHONG_SAP.includes(p)) assert.ok(sapGiam(p), at + ": đa thức viết thu gọn, sắp xếp theo luỹ thừa giảm của biến: " + p); }));
});

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book): Bài 20 và 21, Bài 27 và 28 gộp; Bài 34, Bài 35 bỏ “trong một tam giác”
const TEN_BAI = { 20: "Tỉ lệ thức", 21: "Tính chất của dãy tỉ số bằng nhau", 22: "Đại lượng tỉ lệ thuận", 23: "Đại lượng tỉ lệ nghịch", 24: "Biểu thức đại số", 25: "Đa thức một biến",
  26: "Phép cộng và phép trừ đa thức một biến", 27: "Phép nhân đa thức một biến", 28: "Phép chia đa thức một biến", 29: "Làm quen với biến cố", 30: "Làm quen với xác suất của biến cố",
  31: "Quan hệ giữa góc và cạnh đối diện trong một tam giác", 32: "Quan hệ giữa đường vuông góc và đường xiên", 33: "Quan hệ giữa ba cạnh của một tam giác",
  34: "Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác", 35: "Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác",
  36: "Hình hộp chữ nhật và hình lập phương", 37: "Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác" };
const CHUONG = ["Tỉ lệ thức và đại lượng tỉ lệ", "Biểu thức đại số và đa thức một biến", "Làm quen với biến cố và xác suất của biến cố", "Quan hệ giữa các yếu tố trong một tam giác", "Một số hình khối trong thực tiễn"];
assert.deepEqual(CHU_DE, [TEN_BAI[20] + ". " + TEN_BAI[21], TEN_BAI[22], TEN_BAI[23], TEN_BAI[24], TEN_BAI[25], TEN_BAI[26], "Phép nhân và phép chia đa thức một biến",
  TEN_BAI[29], TEN_BAI[30], TEN_BAI[31], TEN_BAI[32], TEN_BAI[33], TEN_BAI[34].replace(" trong một tam giác", ""), TEN_BAI[35].replace(" trong một tam giác", ""), TEN_BAI[36], TEN_BAI[37]],
  "16 chủ đề theo tên Bài 20–37 (Bài 20–21, 27–28 gộp; Bài 34, 35 ghi gọn)");
const nhomCD = (ts) => ts.reduce((s_, t) => s_ + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 3)), nhomCD(CHU_DE.slice(3, 7)), nhomCD(CHU_DE.slice(7, 9)), nhomCD(CHU_DE.slice(9, 14)), nhomCD(CHU_DE.slice(14))], [3, 4, 5, 8, 5], "Chương VI 3 câu, VII 4, VIII 5, IX 8, X 5");
CHU_DE.forEach((t) => assert.ok(("chu-de:7:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
// phần ôn (Chương VI, VII và Bài 31–34) mang đúng chữ chủ đề của kho giữa kì II; chủ đề mới (Bài 29, 30, 35, 36, 37) không có ở kho đó; phần trọng tâm (Bài 29–37) nhiều câu hơn hẳn phần ôn
const gk2 = bank(GK2); assert.ok(gk2, "thiếu kho giữa kì II " + GK2);
const ON = CHU_DE.filter((t) => t in gk2.pool.matrix), MOI = CHU_DE.filter((t) => !(t in gk2.pool.matrix));
assert.deepEqual(MOI, [TEN_BAI[29], TEN_BAI[30], CHU_DE[13], TEN_BAI[36], TEN_BAI[37]], "chủ đề mới là Bài 29, 30, 35, 36, 37; các chủ đề còn lại đúng chữ của kho giữa kì II");
assert.ok(nhomCD(CHU_DE.slice(0, 7)) * 3 <= pool.n, "phần ôn Chương VI, VII không quá một phần ba đề");
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-7/toan-7-tap-2/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t));
  CHUONG.forEach((t) => assert.ok(md.toLowerCase().includes(t.toLowerCase()), "tên chương như mục lục: " + t)); }
// mỗi ô rút 1 câu và có đúng một câu ở mỗi đề cố định; câu riêng chỉ ở ô có rút; chủ đề nào cũng có ít nhất 10 câu chấm tự động
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = kho.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(k <= 1, `ô (${t}, mức ${i + 1}) rút ${k} câu: mỗi ô rút nhiều nhất 1 câu`);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà kho có ${have.length} câu`); return; }
  assert.deepEqual(DE.map((s_) => have.filter((q) => q.src === s_).length), [1, 1], `ô (${t}, mức ${i + 1}): một câu ở mỗi đề cố định`);
}));
const tuDong = (t) => BANKS.filter((b) => b.file === "7-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
const soCau = CHU_DE.map((t) => [t, tuDong(t)]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// câu tự luận chỉ ở hai ô Vận dụng: chứng minh (Đề 1, Bài 33), bài toán thể tích (Đề 2, Bài 37); mỗi đề cố định một câu
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual(tuLuan.map((q) => q.src + " · " + q.topic + " · " + q.lv), [DE[0] + " · " + TEN_BAI[33] + " · 3", DE[1] + " · " + TEN_BAI[37] + " · 3"], "câu tự luận: Đề 1 ở ô Vận dụng của Bài 33, Đề 2 ở ô Vận dụng của Bài 37");
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.filter((q) => q.type === "tf4").length >= 1), "kho ít nhất 4 câu đúng/sai 4 ý, mỗi đề cố định ít nhất 1");
assert.ok(dem((q) => q.type === "num") >= 25 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "match") >= 1 && dem((q) => q.type === "order") >= 1 && dem((q) => q.type === "tf") >= 2, "kho đủ dạng câu trả lời ngắn, nối cột, sắp xếp, đúng/sai");
// đúng/sai 4 ý: kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const kieu = {}; kho.filter((q) => q.type === "tf4").forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; });
  assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng không hay là lựa chọn dài nhất hay ngắn nhất (Rút ra N9-ck1-tin-congnghe): mỗi kiểu không quá một phần ba số câu nhiều lựa chọn
const mcs = kho.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNhat = mcs.filter((q) => hon(q, (a, b) => a > b)).length, nganNhat = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
assert.ok(daiNhat <= mcs.length / 3, `đáp án đúng là lựa chọn dài nhất ở ${daiNhat}/${mcs.length} câu nhiều lựa chọn`);
assert.ok(nganNhat <= mcs.length / 3, `đáp án đúng là lựa chọn ngắn nhất ở ${nganNhat}/${mcs.length} câu nhiều lựa chọn`);
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó; nhãn tách theo “. ”, “ và ”, “, ”
{ const phanNhan = (t) => t.split(/\. | và |, /).map((s_) => s_.trim().toLowerCase()).filter((s_) => s_.includes(" ") || s_.length >= 6);
  kho.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => {
    if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); }); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x) || q.type === "tf4", "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
const seen = new Set();
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.lv === l).length), [10, 8, 7]);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2, "mỗi lần rút nhiều nhất 2 câu tự luận");
  return d;
};
for (let k = 0; k < 400; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
DE.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/7-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "7-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cungDe = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cungDe, [d.at], "đề bài trùng: " + cungDe.join(", ")); });

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (như tests/khtn9-ck2.js): đề bài, chuỗi 6 từ của đề bài, đáp án ---------- */
const cuGk2 = gk2.questions; // hai đề cố định và câu riêng của kho giữa kì II
{
  const tuThuong = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
  const chuoiTu = (s_, k) => { const w = tuThuong(s_), r = []; for (let i = 0; i + k <= w.length; i++) r.push(w.slice(i, i + k).join(" ")); return r; };
  const baoGk2 = [];
  kho.filter((q) => ON.includes(q.topic)).forEach((q) => cuGk2.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = q.src + " ~ " + p.src + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(gocChu(q.q), gocChu(p.q), at + "đề bài trùng câu của kho giữa kì II");
    const c6 = chuoiTu(q.q, 6).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho giữa kì II: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(gocChu(q.o[0]), gocChu(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!(Math.abs(toNum(fr(String(q.ans).replace(".", ","))) - toNum(fr(String(p.ans).replace(".", ",")))) < 1e-9 && q.unit === p.unit), at + "đáp án số trùng câu của kho giữa kì II");
    chuoiTu(q.q, 5).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " ")).forEach((c) => baoGk2.push(at + c));
  }));
  if (process.env.DO_GK2) console.log("Chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + [...new Set(baoGk2)].join("\n"));
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan7-gk2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi
   chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút
   chung, hai chiều) và với lời dặn. Đáp án là số nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”);
   số thập phân, phân số, số âm, số đo góc tìm ở vị trí kết quả; cặp nối: câu kia có cả hai vế; đáp án bằng chữ (bỏ tên điểm, tên đoạn
   thẳng như “AH”, “EE′”, vì các câu đặt tên điểm giống nhau) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1, danh sách đã xem ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU_SO = "(?!\\d|,\\d|\\/|°|%|[a-zA-Z]|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng; số đứng ngay trước chữ x là hệ số
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU_SO, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU_SO), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan7-ck2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const cuGk2On = cuGk2.filter((p) => ON.includes(p.topic));
cuGk2On.forEach((p) => { const id = p.src.replace("toan7-gk2-", "gk2-"), cung = BANKS.find((b) => b.id === p.src).questions.filter((x) => !BANKS.find((b) => b.id === p.src).pool || x.src === p.src); ten.set(p.q, id + "#" + (cung.indexOf(p) + 1)); });
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const doLo = (qs, name, notes, cap_) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => { a = String(a).replace(/^-/, "−");
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2 && !/^(góc |điểm |Đường thẳng )?[A-Za-z]′?[A-Z]?′?$/.test(a)) cum.push(a); };
    if (q.type === "num") them(typeof q.ans === "number" ? (q.unit === "°" ? q.ans + "°" : fmtDec(F(Math.round(q.ans * 1000), 1000))) : q.ans);
    else if (q.type === "fill") them(q.ans[0]); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q || (cap_ && !p.note && !cap_(p, q))) return;
      const C = p.note ? [p.q] : chu(p), T = C.map((s_) => s_.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s_) => kqLa(s_, a))).forEach((a) => lo.push(at + a));
      cap.filter(([l, r]) => T.some((t) => t.includes(l.toLowerCase()) && t.includes(r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s_) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + esc(s_.toLowerCase()) + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s_) => chuLo.push(at + s_));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q.q));
// cặp rút được cùng lúc: hai câu của kho, hay một câu của kho với một câu cùng chủ đề của kho giữa kì II
const laKho = new Set(kho), cungLuc = (p, q) => (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
const { lo: loDA, chuLo } = doLo(kho.concat(cuGk2On), tenCau, LOI_DAN, cungLuc);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác (xem tay):\n" + chuLo.join("\n"));
// DA_XEM: dòng của bước dò lộ trên đã xem tay, và dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 từ) đã xem tay
const DA_XEM = [
  // dòng của bước dò lộ trên (DO_LO=1) đã xem tay (ngày 9/12/2026): “biến cố ngẫu nhiên” là chữ chung của bài, ở câu kia nói về biến cố khác.
  "own#16 lộ đáp án own#17: biến cố ngẫu nhiên", "own#18 lộ đáp án own#17: biến cố ngẫu nhiên", "own#19 lộ đáp án own#17: biến cố ngẫu nhiên",
  "own#20 lộ đáp án own#17: biến cố ngẫu nhiên", "de1#8 lộ đáp án own#17: biến cố ngẫu nhiên", "de1#9 lộ đáp án own#17: biến cố ngẫu nhiên",
  "de2#8 lộ đáp án own#17: biến cố ngẫu nhiên", "de2#9 lộ đáp án own#17: biến cố ngẫu nhiên",
  // dòng của tests/soat-nhap.js đã xem tay (ngày 9/12/2026), không lộ thật: số nhỏ (1, 2, 3, 4, 6, 10, 25) là kết quả của một phép tính
  // khác hay số đo cho sẵn của câu khác (“là 1/6”, “là 1/35” đọc thành số 1); “1 6” là lựa chọn sai “1/6” của câu khác; chuỗi 3 từ của
  // một đa thức khác (“− 2x +”, “2x + x³”, “+ 5x −”); “ab”, “ah”, “ak” là tên đoạn thẳng của hình khác, lựa chọn sai, hay bước giải nêu
  // tính chất đường vuông góc ngắn hơn đường xiên (cùng một ý của bài); “biến cố ngẫu nhiên”, “vuông góc với”, “chia hết cho”, “số
  // nguyên tố”, “nhỏ hơn góc”, “trung điểm của” là chữ chung của bài, ở câu kia nói về đối tượng khác.
  "ck2-de1#6 → ck2-de1#1: 3", "gk2-de1#1 → ck2-de1#1: 3", "gk2-de1#2 → ck2-de1#1: 3", "gk2-ngau-nhien#2 → ck2-de1#1: 3",
  "ck2-de1#6 → ck2-de1#5: − 2x +", "ck2-ngau-nhien#10 → ck2-de1#5: 2x + x³", "gk2-ngau-nhien#28 → ck2-de1#6: − 4x² +",
  "ck2-de2#11 → ck2-de1#10: 1 6", "ck2-de1#3 → ck2-de1#12: 4", "ck2-de1#6 → ck2-de1#12: 4", "ck2-de2#14 → ck2-de1#14: ah",
  "gk2-de1#19 → ck2-de1#14: ah", "gk2-de2#19 → ck2-de1#14: ah", "gk2-ngau-nhien#47 → ck2-de1#14: ah", "gk2-ngau-nhien#50 → ck2-de1#14: ah",
  "gk2-ngau-nhien#51 → ck2-de1#14: ah", "gk2-ngau-nhien#52 → ck2-de1#14: ah", "ck2-de1#8 → ck2-de1#22: 6", "ck2-de1#9 → ck2-de1#22: 6",
  "ck2-de1#25 → ck2-de1#22: 6", "ck2-ngau-nhien#41 → ck2-de1#22: 6", "ck2-de1#1 → ck2-de1#24: 3", "ck2-de1#6 → ck2-de1#24: 3",
  "ck2-ngau-nhien#49 → ck2-de1#24: 3", "ck2-de2#11 → ck2-de2#8: chia hết cho", "ck2-de2#11 → ck2-de2#8: số chia hết",
  "ck2-ngau-nhien#16 → ck2-de2#8: chia hết cho", "ck2-ngau-nhien#19 → ck2-de2#8: chia hết cho", "ck2-ngau-nhien#19 → ck2-de2#8: ghi số chia",
  "ck2-ngau-nhien#19 → ck2-de2#8: số chia hết", "ck2-ngau-nhien#19 → ck2-de2#9: ghi số nguyên", "ck2-ngau-nhien#19 → ck2-de2#9: số nguyên tố",
  "ck2-de1#10 → ck2-de2#10: 1", "ck2-de1#11 → ck2-de2#10: 1", "ck2-de2#11 → ck2-de2#10: 1", "ck2-de2#12 → ck2-de2#10: 1",
  "ck2-ngau-nhien#21 → ck2-de2#10: 1", "ck2-ngau-nhien#23 → ck2-de2#10: 1", "ck2-ngau-nhien#24 → ck2-de2#10: 1",
  "gk2-de2#18 → ck2-de2#13: nhỏ hơn góc", "ck2-de2#1 → ck2-de2#16: 2", "ck2-de2#23 → ck2-de2#16: 2", "ck2-ngau-nhien#29 → ck2-de2#16: 2",
  "gk2-de2#23 → ck2-de2#16: 2", "gk2-ngau-nhien#54 → ck2-de2#16: 2", "ck2-de1#19 → ck2-de2#20: vuông góc với",
  "ck2-de2#14 → ck2-de2#20: vuông góc với", "ck2-de2#17 → ck2-de2#20: vuông góc với", "ck2-ngau-nhien#33 → ck2-de2#20: vuông góc với",
  "ck2-ngau-nhien#34 → ck2-de2#20: vuông góc với", "ck2-ngau-nhien#38 → ck2-de2#20: vuông góc với", "ck2-ngau-nhien#37 → ck2-ngau-nhien#1: 25",
  "ck2-de1#3 → ck2-ngau-nhien#6: 4", "ck2-ngau-nhien#12 → ck2-ngau-nhien#6: 4", "ck2-ngau-nhien#41 → ck2-ngau-nhien#6: 4",
  "ck2-ngau-nhien#42 → ck2-ngau-nhien#6: 4", "gk2-ngau-nhien#13 → ck2-ngau-nhien#6: 4", "gk2-ngau-nhien#15 → ck2-ngau-nhien#6: 4",
  "ck2-de1#5 → ck2-ngau-nhien#10: 2x + x³", "ck2-ngau-nhien#9 → ck2-ngau-nhien#10: + x³ −", "ck2-de1#8 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-de1#8 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-de1#9 → ck2-ngau-nhien#17: biến cố ngẫu", "ck2-de1#9 → ck2-ngau-nhien#17: cố ngẫu nhiên",
  "ck2-de2#8 → ck2-ngau-nhien#17: biến cố ngẫu", "ck2-de2#8 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-de2#9 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-de2#9 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-ngau-nhien#16 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-ngau-nhien#16 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-ngau-nhien#18 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-ngau-nhien#18 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-ngau-nhien#19 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-ngau-nhien#19 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-ngau-nhien#20 → ck2-ngau-nhien#17: biến cố ngẫu",
  "ck2-ngau-nhien#20 → ck2-ngau-nhien#17: cố ngẫu nhiên", "ck2-ngau-nhien#4 → ck2-ngau-nhien#31: 6", "ck2-ngau-nhien#8 → ck2-ngau-nhien#31: 6",
  "ck2-ngau-nhien#29 → ck2-ngau-nhien#31: 6", "ck2-ngau-nhien#41 → ck2-ngau-nhien#31: 6", "ck2-ngau-nhien#27 → ck2-ngau-nhien#38: ak",
  "ck2-ngau-nhien#1 → ck2-ngau-nhien#50: 10", "ck2-de2#4 → gk2-de1#10: 5", "ck2-de2#5 → gk2-de1#11: 5", "ck2-ngau-nhien#11 → gk2-ngau-nhien#30: 2",
  "ck2-ngau-nhien#12 → gk2-ngau-nhien#30: 2", "ck2-ngau-nhien#13 → gk2-ngau-nhien#35: + 5x −", "ck2-de1#14 → gk2-ngau-nhien#47: ab",
  "ck2-de2#14 → gk2-ngau-nhien#47: ab", "ck2-ngau-nhien#27 → gk2-ngau-nhien#47: ab", "ck2-de1#17 → gk2-ngau-nhien#58: trung điểm của",
  "ck2-de1#18 → gk2-ngau-nhien#58: trung điểm của", "ck2-de2#17 → gk2-ngau-nhien#58: trung điểm của", "ck2-de2#17 → gk2-ngau-nhien#58: điểm của bc"
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 351”, “là 2,96”, “= −10”, “là 1/35”; bộ đọc hình, bộ tính bắt hình, đáp án sai
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Thể tích của hình lập phương có cạnh 5 cm là"), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => s_.replace(/^.*? lộ đáp án [^:]*: /, ""));
  assert.deepEqual(thuLo([tim("Ba lớp 7A, 7B, 7C góp sách"), gia(khac, "Ví dụ tổng là 351.")]), [351]);
  assert.deepEqual(thuLo([tim("Một thùng gỗ dạng hình hộp chữ nhật"), gia(khac, "Diện tích là 2,96.")]), ["2,96"]);
  assert.deepEqual(thuLo([tim("Biết x và y là hai đại lượng tỉ lệ nghịch, khi x = 4 thì y = 15"), gia(khac, "Ta được x = −10.")]), ["−10"]);
  assert.deepEqual(thuLo([tim("Lớp 7B có 35 học sinh"), gia(khac, "Xác suất bằng 1/35.")]), ["1/35"]); // đáp án “1/35” là phân số: tìm ở vị trí kết quả
  assert.deepEqual(thuLo([tim("Lớp 7B có 35 học sinh"), gia(khac, "Lấy ra 1/35 số bi.")]), []); // không ở vị trí kết quả thì không tính
  assert.deepEqual(thuLo([tim("Ba lớp 7A, 7B, 7C góp sách"), gia(khac, "Ví dụ 351 · 2 = 702.")]), []);
  const c1 = CHECKS.find((c) => c.has === "Trong hình vẽ, G là trọng tâm của tam giác ABC. Khẳng định nào sau đây đúng?"), q1 = tim("Trong hình vẽ, G là trọng tâm của tam giác ABC.");
  assert.throws(() => c1.right(Object.assign({}, q1, { svg: q1.svg.replace(/(<circle cx=")([\d.]+)(" cy="[\d.]+" r="3.5" fill="ink" stroke="none"\/><text[^>]*>G<)/, (m, a, x, b) => a + (+x + 9) + b) })), /G nằm trên|nhãn G/);
  const c2 = CHECKS.find((c) => c.has === "Tính xác suất để mũi tên dừng ở phần ghi “Vở”."), q2 = tim("Tính xác suất để mũi tên dừng ở phần ghi “Vở”.");
  assert.throws(() => c2.right(Object.assign({}, q2, { svg: q2.svg.replace(">Kẹo<", ">Vở<") })), /cùng số phần|đồng khả năng/);
  const c3 = CHECKS.find((c) => c.has === "Gấp hình khai triển bên thì được một hình hộp chữ nhật"), q3 = tim("Gấp hình khai triển bên thì được một hình hộp chữ nhật");
  assert.throws(() => c3.right(Object.assign({}, q3, { svg: q3.svg.replace(/<polygon points="([\d.]+),/, (m, x) => `<polygon points="${+x + 300},`) })), /hình chữ nhật|lưới|cây|liền/);
  assert.throws(() => xacSuat(tu(1, 8), (k) => k <= 3), /nhóm đồng khả năng/);
  assert.equal(loai(XUC_XAC, dieuKien("nhỏ hơn 7")), "chắc chắn"); assert.equal(loai(HAI_XX, ([a, b]) => a + b > 12), "không thể");
  assert.ok(!sapGiam("x² − 7 + 3x") && sapGiam("−6x⁵ + 2x³ − 8x²") && bac("(2x³ − x + 1)(x² + 4)") === 5, "bộ đọc số mũ, bậc"); }

/* ---------- không gần trùng câu của kho Toán lớp 6, kho Toán 7 cuối kì I, giữa kì II (lời giao việc; Rút ra N25, như tests/toan7-gk2.js):
   đề bài cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít
   cặp hơn thì báo. Cặp từ tính cả số; bỏ cách hỏi chung của đề Toán (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "khẳng định nào dưới đây chắc chắn đúng", "khẳng định nào sau đây đúng", "mỗi ý dưới đây đúng hay sai", "trong hình vẽ", "ở hình bên",
    "số đo góc", "dưới dạng", "giá trị của biểu thức", "kết quả của phép tính", "theo hệ số tỉ lệ", "hai đại lượng tỉ lệ thuận", "hai đại lượng tỉ lệ nghịch",
    "theo tính chất của dãy tỉ số bằng nhau", "sắp xếp theo luỹ thừa giảm của biến", "tam giác abc vuông tại a có", "tam giác abc cân tại a có", "biến cố nào dưới đây là biến cố",
    "hình hộp chữ nhật", "hình lăng trụ đứng tam giác", "hình lăng trụ đứng tứ giác", "diện tích xung quanh", "hình khai triển", "có cùng kích thước"];
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (f) => BANKS.filter(f).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauCua((b) => b.file === "6-toan.js" || /^toan7-(ck1|gk2)-/.test(b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 6, Toán 7 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 6 hay kho Toán 7 cuối kì I, giữa kì II");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có (như tests/toan7-gk2.js) ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chương, thuật ngữ, cách hỏi chuẩn) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng
   của một câu (số thập phân, số từ 11 trở lên, trừ 100, 1 000, 180, 90, 360, 60 và số có ở từ 5% số trang; không tính số trong phân số) không
   có từ ba số cùng ở một trang của Toán 7 tập hai (dò bối cảnh, số liệu của bài tập, ví dụ; DO_SACH=1 in các trang có từ hai số chung). */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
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
  const bang_ = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang_(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang_(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s_) => String(s_).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...Object.values(TEN_BAI), ...CHU_DE, ...CHUONG, "mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "trình bày lời giải", "khẳng định nào dưới đây đúng",
  "khẳng định nào dưới đây chắc chắn đúng", "khẳng định nào dưới đây luôn đúng", "khẳng định nào sau đây đúng", "mỗi ý dưới đây đúng hay sai", "theo hệ số tỉ lệ", "hai đại lượng tỉ lệ thuận", "hai đại lượng tỉ lệ nghịch", "tỉ lệ thuận với", "tỉ lệ nghịch với",
  "theo tính chất của dãy tỉ số bằng nhau", "dãy tỉ số bằng nhau", "hệ số tỉ lệ", "biểu thức số", "biểu thức đại số", "giá trị của biểu thức", "đa thức một biến", "hệ số cao nhất",
  "hệ số tự do", "sắp xếp theo luỹ thừa giảm của biến", "theo luỹ thừa giảm của biến", "bậc của đa thức", "là một nghiệm của",
  // biến cố, xác suất
  "biến cố nào dưới đây là biến cố", "là biến cố chắc chắn", "là biến cố không thể", "là biến cố ngẫu nhiên", "biến cố chắc chắn", "biến cố không thể", "biến cố ngẫu nhiên",
  "đồng khả năng", "luôn xảy ra đúng một", "xác suất của biến cố", "xác suất để", "gieo một con xúc xắc", "gieo một đồng xu", "con xúc xắc cân đối", "đồng xu cân đối",
  "số chấm xuất hiện", "mặt sấp", "mặt ngửa", "có cùng kích thước", "lấy ngẫu nhiên một viên bi", "rút ngẫu nhiên một tấm thẻ", "vòng quay may mắn", "mũi tên dừng ở",
  // tam giác
  "góc đối diện với cạnh", "cạnh đối diện với góc", "đối diện với góc", "là góc lớn nhất", "là cạnh lớn nhất", "tổng ba góc của tam giác", "đường vuông góc", "đường xiên kẻ từ",
  "kẻ từ a đến đường thẳng d", "khoảng cách từ", "bất đẳng thức tam giác", "độ dài ba cạnh của một tam giác", "ba cạnh của một tam giác", "đường trung tuyến", "đường phân giác",
  "đường trung trực", "đường cao", "trọng tâm", "trực tâm", "là trung điểm của", "giao điểm các đường", "giao điểm của ba đường", "cách đều ba cạnh", "cách đều ba đỉnh",
  "tam giác vuông tại", "tam giác cân tại", "nằm giữa", "vuông góc với", "hai góc đối đỉnh", "trong hình vẽ", "ở hình bên",
  // hình khối
  "hình hộp chữ nhật", "hình lập phương", "hình lăng trụ đứng tam giác", "hình lăng trụ đứng tứ giác", "hình lăng trụ đứng", "diện tích xung quanh", "chu vi đáy", "diện tích đáy",
  "diện tích mặt đáy", "mặt đáy", "mặt bên", "cạnh bên", "cạnh đáy", "đường chéo", "hình khai triển", "chiều dài", "chiều rộng", "chiều cao", "thể tích",
  // cách nêu hình chuẩn của sách và mọi đề hình học (không phải câu văn riêng của sách)
  "tam giác ABC vuông tại A", "tam giác ABC cân tại A", "hình hộp chữ nhật ABCD.A′B′C′D′", "hình lăng trụ đứng tam giác ABC.A′B′C′"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s_, k) => { let t = " " + khongDau(s_) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
// chữ trong hình (tên hình ở thẻ title, số đo, nhãn) cũng so với sách
const chuHinhCau = (q) => (q.svg ? [...q.svg.matchAll(/<(title|text)[^>]*>([^<]*)</g)].map((m) => m[2]) : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-7-tap-2/.test(f)), "OnUp-Book có Toán 7 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).concat(chuHinhCau(q)).flatMap((s_) => chuoi(s_, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((nd) => chuoi(nd.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${nd.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của Toán 7 tập hai
  const trang = fs.readFileSync(SACH.find((f) => /toan-7-tap-2/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  const dfSo = {}; trang.forEach((p) => p.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chu(q).concat(chuHinhCau(q)).join(" ").replace(/\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 10 && ![100, 1000, 180, 90, 360, 60].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s_ = soRieng(q); return trang.map((p) => [p.ten, s_.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q.q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s_.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [];
  assert.deepEqual(soChung.filter((s_) => /: (.+) \(/.exec(s_)[1].split("; ").length >= 3 && !SO_XEM.includes(s_)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho Toán 7 cuối kì I, giữa kì II ---------- */
{
  const laCuaMinh = (b) => b.id === POOL || DE.includes(b.id);
  const khac = BANKS.filter((b) => !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s_) => chuoi(s_, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + kho.filter((q) => q.svg).length + " hình đọc lại, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; câu chấm tự động mỗi chủ đề: " + soCau.map(([t, k]) => t + " " + k).join("; "));
console.log("MATH OK");
