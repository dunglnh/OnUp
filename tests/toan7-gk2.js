// Tính lại đáp án ngân hàng Toán 7 giữa kì II (data/banks/7-toan.js): hai đề cố định toan7-gk2-de1, toan7-gk2-de2 và các câu riêng
// của đề ngẫu nhiên toan7-gk2-ngau-nhien (Phiên N7-gk2-toan; Toán 7 tập hai, Bài 20–28 và Bài 31–34). Mỗi câu khớp đúng một mục của
// CHECKS (chữ has nằm trong đề bài hoặc một lựa chọn) rồi so đáp án với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0],
// đúng/sai a, đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans, nối cột r của từng ô l, sắp xếp o; tự luận: các bước trong thang chấm
// và đáp án gợi ý. Số hữu tỉ tính chính xác ({n, d}) như tests/toan7-ck1.js: tỉ lệ thức (tích chéo), dãy tỉ số bằng nhau (tìm các số khi
// biết tổng, hiệu), hệ số tỉ lệ thuận, nghịch từ bảng giá trị, bài toán tỉ lệ; biểu thức đại số tính giá trị bằng bộ đọc biểu thức; đa thức
// một biến lấy hệ số bằng nội suy (giá trị tại x = 0…12, hệ số hữu tỉ chính xác): bậc, hệ số cao nhất, hệ số tự do, hệ số của x^k, giá trị,
// nghiệm, hai biểu thức bằng nhau (cộng, trừ, nhân), chia đa thức có dư (thương nhân số chia cộng dư bằng số bị chia, bậc của dư nhỏ hơn
// bậc của số chia); đa thức trong đề, lựa chọn, thang chấm viết thu gọn, sắp xếp theo luỹ thừa giảm (trừ các câu hỏi chính việc thu gọn,
// sắp xếp, tìm hệ số: KHONG_SAP). Tam giác cho bằng số đo: góc tính bằng định lí côsin hay định lí sin (chỉ để kiểm tra), so sánh góc và cạnh
// đối diện, bất đẳng thức tam giác (đếm độ dài nguyên), trọng tâm (2/3 đường trung tuyến), giao điểm ba đường phân giác cách đều ba cạnh;
// câu đường vuông góc, đường xiên và câu chỉ cho một góc thử trên nhiều hình ngẫu nhiên đúng giả thiết: lựa chọn đúng đúng trên mọi hình,
// lựa chọn sai sai trên mọi hình. Rồi kiểm tra như tests/toan7-ck1.js: chữ, số như sách; ma trận 10 – 8 – 7 trên 11 chủ đề theo tên bài
// (Bài 20–21, Bài 27–28 gộp; Bài 34 ghi gọn; Chương VI 8 câu, VII 8, IX 9), mỗi ô rút 1 câu và có đúng một câu ở mỗi đề cố định, câu riêng
// chỉ ở ô có rút, chủ đề nào cũng có ít nhất 10 câu chấm tự động; câu tự luận chỉ ở hai ô Vận dụng (chia theo tỉ lệ ở Đề 1, chia đa thức ở
// Đề 2); kiểu Đ/S của câu đúng/sai 4 ý không lặp; đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không
// quá một phần ba số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề; rút thử 400 lần và với lịch sử đã làm hết từng đề; đề bài không
// trùng câu nào trong data/banks/7-toan.js, không gần trùng câu của data/banks/6-toan.js và kho Toán 7 cuối kì I (cặp từ liền nhau
// chung); dò lộ đáp án giữa mọi cặp câu của kho và lời dặn; nếu có ../OnUp-Book thì so mọi trường chữ và lời dặn với chữ OCR của mọi cuốn
// (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang Toán 7 tập hai (không trang nào có từ ba số hiếm của một câu); so
// với câu của mọi kho khác, cả kho Toán 7 cuối kì I (không chuỗi 8 từ nào trùng). Số đề, số câu lấy từ danh mục.
// Mô tả script: tests/README.md, mục 3, “Lớp 7”. Chạy: node tests/toan7-gk2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác;
// DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho Toán 6,
// Toán 7 cuối kì I (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan7-gk2-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản) như tests/toan7-ck1.js ---------- */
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
// số có đơn vị trong lựa chọn: "4,8 kg" → 4,8
const soDV = (o) => { const m = /^(−?[\d ,]+?)(?: ?(cm|m|kg|km|°))?$/.exec(String(o).trim()); assert.ok(m, "lựa chọn không phải số đo: " + o); return fr(m[1]); };

/* ---------- bộ đọc biểu thức viết như trong đề (như tests/toan7-ck1.js) ----------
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
// "1,2 : 3" → giá trị của tỉ số
const tiSo = (s) => ev(s);

/* ---------- đa thức một biến x: hệ số (hữu tỉ) tính bằng nội suy từ giá trị tại x = 0, 1, …, 12 ---------- */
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
// số mũ của các hạng tử theo thứ tự viết: "−6x⁵ + 2x³ − 8x²" → [5, 3, 2]
function soMu(s) {
  return String(s).trim().split(/ (?=[+−] )/).map((h) => {
    const m = /^([+−]? ?)(\d+(?:,\d+)?)?(x)?([⁰¹²³⁴⁵⁶⁷⁸⁹]*)$/.exec(h.trim());
    assert.ok(m && (m[2] || m[3]) && (!m[4] || m[3]), "hạng tử lạ “" + h + "” trong " + s);
    return m[3] ? (m[4] ? +[...m[4]].map((c) => SUP[c]).join("") : 1) : 0;
  });
}
const sapGiam = (s) => { const e = soMu(s); return e.every((v, i) => i === 0 || v < e[i - 1]); };
const coNghiem = (s) => { const a = heSo(s), n = a.length - 1; assert.ok(n >= 1 && n <= 2, "chỉ xét đa thức bậc 1, 2: " + s); return n === 1 || toNum(sub(mul(a[1], a[1]), mul(F(4), mul(a[2], a[0])))) >= 0; };

/* ---------- tam giác (chỉ để kiểm tra; đề không dùng định lí côsin, định lí sin) ---------- */
const RAD = Math.PI / 180;
const chuan = (s) => [...s].sort().join("");
// tam giác cho bằng ba cạnh { AB: 6, BC: 8, CA: 7 } → { g: {A, B, C}, c: {AB, BC, AC} } (góc theo độ)
function tgCanh(ten, canh) {
  const [A, B, C] = [...ten], d = (X, Y) => { const k = Object.keys(canh).find((s_) => chuan(s_) === chuan(X + Y)); assert.ok(k, "thiếu cạnh " + X + Y); return canh[k]; };
  const a = d(B, C), b = d(C, A), c = d(A, B);
  assert.ok(a < b + c && b < a + c && c < a + b, "ba cạnh không thoả mãn bất đẳng thức tam giác");
  const g = (x, y, z) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) / RAD;
  return { g: { [A]: g(a, b, c), [B]: g(b, c, a), [C]: g(c, a, b) }, c: { [chuan(B + C)]: a, [chuan(C + A)]: b, [chuan(A + B)]: c } };
}
// tam giác cho bằng ba góc (độ): cạnh tỉ lệ với sin của góc đối diện
function tgGoc(ten, goc) {
  const [A, B, C] = [...ten]; assert.ok(Math.abs(goc[A] + goc[B] + goc[C] - 180) < 1e-9 && [A, B, C].every((X) => goc[X] > 0), "ba góc không hợp lệ");
  return { g: Object.assign({}, goc), c: { [chuan(B + C)]: Math.sin(goc[A] * RAD), [chuan(C + A)]: Math.sin(goc[B] * RAD), [chuan(A + B)]: Math.sin(goc[C] * RAD) } };
}
// mệnh đề về góc, cạnh của tam giác T: "góc E là góc lớn nhất", "góc C nhỏ hơn góc B", "góc C < 75°", "AC > BC", "BC là cạnh lớn nhất"…
function dungTG(T, s) {
  const t = s.trim().replace(/^Góc/, "góc"), G = (X) => { assert.ok(X in T.g, "không có góc " + X); return T.g[X]; };
  const Cn = (XY) => { const k = chuan(XY); assert.ok(k in T.c, "không có cạnh " + XY); return T.c[k]; };
  const ss = (u, v) => (Math.abs(u - v) < 1e-7 ? 0 : Math.sign(u - v));
  let m;
  if ((m = /^góc ([A-Z]) là góc (lớn|nhỏ) nhất$/.exec(t))) return Object.keys(T.g).every((Y) => Y === m[1] || ss(G(m[1]), G(Y)) === (m[2] === "lớn" ? 1 : -1));
  if ((m = /^góc ([A-Z]) (lớn|nhỏ) hơn góc ([A-Z])$/.exec(t))) return ss(G(m[1]), G(m[3])) === (m[2] === "lớn" ? 1 : -1);
  if ((m = /^góc ([A-Z]) (<|>|=) (\d+)°$/.exec(t))) return ss(G(m[1]), +m[3]) === { "<": -1, ">": 1, "=": 0 }[m[2]];
  if (t === "ba góc bằng nhau") { const v = Object.values(T.g); return v.every((x) => ss(x, v[0]) === 0); }
  if ((m = /^([A-Z]{2}) là cạnh (lớn|nhỏ) nhất$/.exec(t))) return Object.keys(T.c).every((k) => k === chuan(m[1]) || ss(Cn(m[1]), T.c[k]) === (m[2] === "lớn" ? 1 : -1));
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
const rnd = (a, b) => a + (b - a) * Math.random();
const kc = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const kcDuong = (P, A, B) => Math.abs((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) / kc(A, B);
// mệnh đề so sánh đoạn thẳng trên một hình H (điểm có tên): "AH < AM", "AH < AB < BC", "DK < 13 cm", "13 cm < DK < 15 cm"
function dungDoan(H, s) {
  const giaTri = (u) => { const m = /^(\d+(?:,\d+)?) cm$/.exec(u); if (m) return toNum(fr(m[1])); assert.ok(/^[A-Z]{2}$/.test(u) && H[u[0]] && H[u[1]], "đoạn lạ " + u); return kc(H[u[0]], H[u[1]]); };
  const p = s.split(/ (<|>|=) /); assert.ok(p.length >= 3 && p.length % 2 === 1, "mệnh đề lạ: " + s);
  for (let i = 1; i < p.length; i += 2) { const a = giaTri(p[i - 1]), b = giaTri(p[i + 1]), d = Math.abs(a - b) < 1e-7 ? 0 : Math.sign(a - b); if (d !== { "<": -1, ">": 1, "=": 0 }[p[i]]) return false; }
  return true;
}

/* ---------- lựa chọn, thang chấm ---------- */
const motLuaChon = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "cần đúng một lựa chọn thoả: " + JSON.stringify(m) + " trong " + JSON.stringify(q.o)); return m[0]; };
const bang = (q, v, vars) => motLuaChon(q, (o) => eq(ev(o, vars), v));
const bangDV = (q, v) => motLuaChon(q, (o) => { if (/[a-zà-ỹ]{3}/.test(o.replace(/ (cm|kg|km)$/, ""))) return false; return eq(soDV(o), v); }); // lựa chọn bằng chữ (“không xác định được”) là sai
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s_) => assert.ok(r.includes(s_), "thang chấm thiếu “" + s_ + "”")); xx.forEach((s_) => assert.ok(q.x.includes(s_), "gợi ý thiếu “" + s_ + "”")); };
const ds = (s_) => s_.split(/; /).map(fr);
// “x = 1; 2; 4 thì y = 3; 6; 12” → [[1, 3], [2, 6], [4, 12]]
const capGT = (o) => { const m = /^x = (.+) thì y = (.+)$/.exec(o); assert.ok(m, "lựa chọn lạ " + o); const x = ds(m[1]), y = ds(m[2]); assert.equal(x.length, y.length); return x.map((v, i) => [v, y[i]]); };
const khongDoi = (a) => a.every((v) => eq(v, a[0]));
// công thức "y = −3x", "x = y/12", "x · y = 1/12" đúng với y = f(x) trên nhiều giá trị của x
const congThuc = (o, f) => [F(1), F(2), F(-3), F(5, 2), F(-7, 4)].every((x) => stmt(o, { x, y: f(x) }));
// ba độ dài trong lựa chọn "4 cm, 6 cm, 9 cm"
const baDoDai = (o) => { const v = o.split(", ").map((s_) => soDV(s_)); assert.equal(v.length, 3, "cần ba độ dài: " + o); return v.map(toNum); };
const laTamGiac = (v) => { const [a, b, c] = v.slice().sort((x, y) => x - y); return a + b > c; };
const MAU = { // hình ngẫu nhiên thoả giả thiết của các câu đường vuông góc, đường xiên, trọng tâm
  vuongGocD: () => { const h = rnd(0.5, 6), m = rnd(0.2, 6) * (Math.random() < 0.5 ? -1 : 1); return { A: [0, h], H: [0, 0], M: [m, 0] }; },
  haiXien: () => { const h = rnd(0.5, 6), m = rnd(0.2, 5), n = m + rnd(0.2, 5); return { A: [0, h], H: [0, 0], M: [m, 0], N: [n, 0] }; },
  vuongA: () => { const b = rnd(1, 8), c = rnd(1, 8), B = [0, b], C = [c, 0], t = (b * b) / (b * b + c * c); return { A: [0, 0], B, C, H: [c * t, b * (1 - t)] }; },
  deDF: () => { const h = rnd(0.5, 11.9); return { D: [0, h], K: [0, 0], E: [-Math.sqrt(144 - h * h), 0], F: [Math.sqrt(256 - h * h), 0] }; },
  tamGiac: () => { const A = [rnd(-5, 5), rnd(3, 8)], B = [rnd(-8, -1), rnd(-3, 0)], C = [rnd(1, 8), rnd(-3, 0)]; return { A, B, C, G: [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3] }; },
};

/* ---------- kiểm tra từng câu: has (chữ có trong đề bài hoặc một lựa chọn), right(q) (đáp án tính bằng code), more(q) (kiểm tra thêm) ---------- */
const CHECKS = [
  /* Tỉ lệ thức. Tính chất của dãy tỉ số bằng nhau */
  { has: "Từ đẳng thức 3 · 28 = 7 · 12", right: (q) => {
    const [a, b, c, d] = xs(q, /đẳng thức (\d+) · (\d+) = (\d+) · (\d+),/).map(Number); assert.equal(a * b, c * d, "đẳng thức đã cho phải đúng");
    return motLuaChon(q, (o) => { const m = /^(\d+)\/(\d+) = (\d+)\/(\d+)$/.exec(o).slice(1).map(Number); assert.deepEqual(m.slice().sort((x, y) => x - y), [a, b, c, d].sort((x, y) => x - y), "lựa chọn dùng đúng bốn số"); return m[0] * m[3] === m[1] * m[2]; }); } },
  { has: "x/6 = y/11 và y − x = 15", right: (q) => { const [a, b, h] = xs(q, /x\/(\d+) = y\/(\d+) và y − x = (\d+)/).map(Number); return mul(F(b), F(h, b - a)); } },
  { has: "Ba tổ của lớp 7A thu gom được tất cả 156 kg", essay: (q) => {
    const [S, a, b, c] = xs(q, /tất cả (\d+) kg .* tỉ lệ với (\d+); (\d+); (\d+)\./).map(Number), k = S / (a + b + c);
    assert.ok(Number.isInteger(k)); essayCheck(q, [`${S}/${a + b + c} = ${k}`, `x = ${a * k}, y = ${b * k}, z = ${c * k}`, `${a * k} kg, ${b * k} kg, ${c * k} kg`], [`= ${k}`, `${a * k} kg, ${b * k} kg và ${c * k} kg`]); } },
  { has: "Cặp tỉ số nào dưới đây lập thành một tỉ lệ thức?", right: (q) => motLuaChon(q, (o) => { const [u, v] = o.split(" và "); return eq(tiSo(u), tiSo(v)); }) },
  { has: "Ba số a, b, c tỉ lệ với 2; 3; 5", right: (q) => { const [a, b, c, S] = xs(q, /tỉ lệ với (\d+); (\d+); (\d+) và a \+ b \+ c = (\d+)/).map(Number); return bang(q, F(c * S, a + b + c)); } },
  { has: "Khu vườn hình chữ nhật của nhà Mai có chu vi 84 m", right: (q) => { const [P, a, b] = xs(q, /chu vi (\d+) m; chiều rộng và chiều dài của vườn tỉ lệ với (\d+) và (\d+)\./).map(Number); const k = F(P / 2, a + b); return mul(mul(F(a), k), mul(F(b), k)); } },
  { has: "Cho a/3 = b/4 (các tỉ số đều có nghĩa)", right: (q) => motLuaChon(q, (o) => [F(1), F(2), F(-3), F(5, 7)].every((t) => { const v = { a: mul(F(3), t), b: mul(F(4), t) }; return eq(ev(o, v), ev("(a + b)/7", v)); })) },
  { has: "Cho tỉ lệ thức 5/8 = 15/24", right: (q) => { assert.ok(stmt("5/8 = 15/24"), "tỉ lệ thức đã cho phải đúng"); return q.o.map((s_) => stmt(s_)); } },
  { has: "Tìm x trong tỉ lệ thức 2,8 : x = 0,8 : 1,5", right: (q) => { const [a, c, d] = xs(q, /tỉ lệ thức ([\d,]+) : x = ([\d,]+) : ([\d,]+)\./).map(fr); return div(mul(a, d), c); } },
  { has: "Số tem sưu tầm được của Hà và Lâm", right: (q) => { const [a, b, h] = xs(q, /tỉ lệ với (\d+) và (\d+)\. Lâm có nhiều hơn Hà (\d+) con tem/).map(Number); return F((a + b) * h, b - a); } },
  { has: "Một sợi dây dài 6,3 m được cắt thành ba đoạn", right: (q) => { const [L, a, b, c] = xs(q, /dài ([\d,]+) m .* tỉ lệ với (\d+); (\d+); (\d+)\./).map((s_, i) => (i ? F(+s_) : fr(s_))); return mul(div(L, add(add(a, b), c)), [a, b, c].reduce((u, v) => (cmp(u, v) > 0 ? u : v))); } },
  /* Đại lượng tỉ lệ thuận */
  { has: "Đại lượng y tỉ lệ thuận với đại lượng x theo hệ số tỉ lệ −3", right: (q) => motLuaChon(q, (o) => congThuc(o, (x) => mul(F(-3), x))) },
  { has: "khi x = 6 thì y = −9. Tìm giá trị của y khi x = −30", right: (q) => { const [x1, y1, x2] = xs(q, /khi x = (\S+) thì y = (\S+)\. Tìm giá trị của y khi x = (\S+)\./).map(fr); return mul(div(y1, x1), x2); } },
  { has: "Ba công nhân được thưởng tổng cộng 2 160 000 đồng", right: (q) => { const [S, a, b, c, k] = xs(q, /tổng cộng ([\d ]+) đồng, chia tỉ lệ thuận với số sản phẩm của từng người \((\d+); (\d+); (\d+) sản phẩm\)\. Hỏi người có (\d+) sản phẩm/).map(fr); assert.ok([a, b, c].some((v) => eq(v, k))); return mul(k, div(S, add(add(a, b), c))); } },
  { has: "theo hệ số tỉ lệ 2/5 thì x tỉ lệ thuận với y", right: (q) => bang(q, div(F(1), fr("2/5"))) },
  { has: "Khi x lần lượt bằng −2; 1; 3 thì giá trị tương ứng của y", right: (q) => {
    const [x, y] = xs(q, /bằng ([−\d; ]+) thì giá trị tương ứng của y lần lượt bằng ([−\d; ]+)\./).map(ds), k = y.map((v, i) => div(v, x[i])); assert.ok(khongDoi(k), "y/x không đổi"); const a = k[0];
    const m = q.o.map((o) => /(-?[\d,]+)$/.exec(o.replace(/−/g, "-"))[1]); assert.ok(/hệ số tỉ lệ −4$/.test(q.o[0]) && /^Khi x = 2,5 thì y = /.test(q.o[1]) && /^Khi y = 32 thì x = /.test(q.o[3]));
    return [eq(a, fr(m[0])), eq(mul(a, fr("2,5")), fr(m[1])), eq(div(F(1), a), fr(m[2])), eq(div(F(32), a), fr(m[3]))]; } },
  { has: "Hai khối gỗ cùng loại có thể tích 20 dm³ và 32 dm³", right: (q) => { const [v1, v2, h] = xs(q, /thể tích (\d+) dm³ và (\d+) dm³\. Khối thứ hai nặng hơn khối thứ nhất ([\d,]+) kg/).map(fr); return mul(v2, div(h, sub(v2, v1))); } },
  { has: "cho y tỉ lệ thuận với x?", right: (q) => motLuaChon(q, (o) => khongDoi(capGT(o).map(([x, y]) => div(y, x)))) },
  { has: "Một máy in in được 324 trang trong 9 phút", right: (q) => { const [a, t1, t2] = xs(q, /in được (\d+) trang trong (\d+) phút\. .* trong (\d+) phút/).map(Number); return F(a * t2, t1); } },
  { has: "Biết 15 m dây thép cùng loại nặng 1,8 kg", right: (q) => bangDV(q, mul(div(fr("1,8"), F(15)), F(40))) },
  { has: "Một xe tải đi quãng đường 144 km", right: (q) => { const [s, l, B, d] = xs(q, /quãng đường (\d+) km thì dùng hết (\d+) lít dầu\. Bình dầu của xe chứa (\d+) lít\. Sau khi đi (\d+) km/).map(Number); return sub(F(B), F(d * l, s)); } },
  /* Đại lượng tỉ lệ nghịch */
  { has: "khi x = 3 thì y = −8. Hệ số tỉ lệ bằng", right: (q) => bang(q, mul(F(3), F(-8))) },
  { has: "Một xưởng có 9 máy khâu cùng loại", right: (q) => { const [m, d1, d2] = xs(q, /có (\d+) máy khâu .* trong (\d+) ngày\. Muốn may xong lô hàng đó trong (\d+) ngày/).map(Number); return sub(F(m * d1, d2), F(m)); } },
  { has: "Đại lượng y tỉ lệ nghịch với đại lượng x theo hệ số tỉ lệ 12", right: (q) => motLuaChon(q, (o) => congThuc(o, (x) => div(F(12), x))) },
  { has: "Bạn An đi xe đạp từ nhà đến thư viện", right: (q) => { const [v1, t1, v2] = xs(q, /vận tốc (\d+) km\/h thì hết (\d+) phút\. Nếu đi với vận tốc (\d+) km\/h/).map(Number); return F(v1 * t1, v2); } },
  { has: "dãy giá trị tương ứng nào của y cho y tỉ lệ nghịch với x?", right: (q) => { const x = ds(xs(q, /x lần lượt bằng ([\d; ]+), dãy/)[0]); return motLuaChon(q, (o) => khongDoi(ds(o).map((y, i) => mul(x[i], y)))); } },
  { has: "theo hệ số tỉ lệ −6 thì x cũng tỉ lệ nghịch với y", right: () => [F(1), F(-2), F(3, 4)].every((x) => { const y = div(F(-6), x); return eq(mul(x, y), F(-6)) && eq(x, div(F(-6), y)); }) },
  { has: "Cho y tỉ lệ nghịch với x theo hệ số tỉ lệ 18. Tìm y khi x = −4", right: () => div(F(18), F(-4)) },
  { has: "chị Lan mua được 15 cây bút loại I hoặc 20 cây bút loại II", right: (q) => { const [n1, n2, h] = xs(q, /mua được (\d+) cây bút loại I hoặc (\d+) cây bút loại II\. .* là ([\d ]+) đồng/).map(fr); return mul(n2, div(h, sub(n2, n1))); } },
  { has: "Hai bánh xe răng cưa ăn khớp với nhau", right: (q) => { const [r1, r2, v1] = xs(q, /Bánh lớn có (\d+) răng, bánh nhỏ có (\d+) răng\. Khi bánh lớn quay được (\d+) vòng/).map(Number); return F(r1 * v1, r2); } },
  { has: "Một bể nước có 4 vòi chảy vào như nhau", right: (q) => { const [n, T, t1] = xs(q, /có (\d+) vòi .* bể đầy sau (\d+) giờ\. Người ta mở cả \d+ vòi, sau (\d+) giờ thì khoá bớt 1 vòi/).map(Number); return mul(add(F(t1), F(n * (T - t1), n - 1)), F(60)); } },
  /* Biểu thức đại số */
  { has: "Trong các biểu thức dưới đây, biểu thức nào là biểu thức số?", right: (q) => motLuaChon(q, (o) => { if (/[a-z]/i.test(o)) return false; ev(o); return true; }) },
  { has: "Cho biểu thức A = 3a² − 5b", right: (q) => { const [e, a, b] = xs(q, /A = (.+)\. Tính giá trị của A tại a = (\S+) và b = ([\d,]+)\./); return ev(e, { a: fr(a), b: fr(b) }); } },
  { has: "hiệu của bình phương số a và ba lần số b", right: (q) => motLuaChon(q, (o) => [[1, 2], [3, -1], [F(1, 2), 4]].every(([a, b]) => { const v = { a: isR(a) ? a : F(a), b: F(b) }; return eq(ev(o, v), ev("a² − 3b", v)); })) },
  { has: "Giá trị của biểu thức (x − y)(x + 2y) tại x = 6 và y = −1", right: (q) => bang(q, ev("(x − y)(x + 2y)", { x: F(6), y: F(-1) })) },
  { has: "là a (m), chiều rộng ngắn hơn chiều dài 5 m. Biểu thức biểu thị diện tích", right: (q) => motLuaChon(q, (o) => [7, 12, 20].every((a) => eq(ev(o, { a: F(a) }), F(a * (a - 5))))) },
  { has: "Các biến của biểu thức đại số 3m − 2n² + m · p là", right: (q) => { const bien = [...new Set(xs(q, /biểu thức đại số (.+) là$/)[0].match(/[a-z]/g))].sort().join(); return motLuaChon(q, (o) => o.split(/, | và /).sort().join() === bien); } },
  { has: "Mỗi ý sau về biểu thức số và biểu thức đại số đúng hay sai?", right: (q) => {
    const [o1, o2, o3] = q.o; const e1 = /^(.+) là một biểu thức số$/.exec(o1)[1]; ev(e1);
    const m2 = /^Biểu thức (.+) có hai biến là ([a-z]) và ([a-z])$/.exec(o2), m3 = /^Giá trị của biểu thức (.+) tại x = (\S+) là (\S+)$/.exec(o3);
    return [!/[a-z]/i.test(e1), [...new Set(m2[1].match(/[a-z]/g))].sort().join() === [m2[2], m2[3]].sort().join(), eq(ev(m3[1], { x: fr(m3[2]) }), fr(m3[3])),
      [F(2), F(-3, 2)].every((x) => eq(ev("xy", { x, y: F(5) }), mul(x, F(5))))]; } },
  { has: "Một khu vui chơi bán vé người lớn", right: (q) => { const [na, nb, a, b] = xs(q, /gồm (\d+) người lớn và (\d+) trẻ em mua vé .* a = ([\d ]+) và b = ([\d ]+)\./).map(fr); return add(mul(na, a), mul(nb, b)); } },
  { has: "Giá trị của biểu thức B = x² − 2xy + y²", right: (q) => { const [x, y] = xs(q, /tại x = (\S+) và y = (\S+) là$/).map(fr); return bang(q, ev("x² − 2xy + y²", { x, y })); } },
  { has: "Một kho có 120 thùng nước ngọt", right: (q) => { const [s, d, m, n] = xs(q, /có (\d+) thùng .* sau (\d+) ngày .* m = (\d+) và n = (\d+)\?/).map(Number); return F(s + d * (m - n)); } },
  /* Đa thức một biến */
  { has: "Bậc của đa thức P(x) = 4x³ − x⁵ + 2x − 7 là", right: (q) => bang(q, F(bac(xs(q, /P\(x\) = (.+) là$/)[0]))) },
  { has: "Cho đa thức P(x) = x² − 5x + 6. Mỗi ý sau", right: () => { const P = "x² − 5x + 6", g = (t) => ev(P, { x: F(t) }); return [eq(g(2), F(0)), eq(g(-1), F(0)), eq(tuDo(P), F(-6)), eq(g(3), F(0))]; } },
  { has: "Hệ số tự do của đa thức Q(x) = 6 − 2x² + 5x³ − x là", right: (q) => bang(q, tuDo(xs(q, /Q\(x\) = (.+) là$/)[0])) },
  { has: "Cho đa thức P(x) = 2x³ − 3x² + x − 4. Tính P(−2).", right: (q) => ev(xs(q, /P\(x\) = (.+)\. Tính/)[0], { x: F(-2) }) },
  { has: "Nối mỗi đơn thức ở cột trái với bậc của nó", right: (q) => q.l.map((l) => "bậc " + bac(l)) },
  { has: "Hệ số cao nhất của đa thức 3x² − 0,5x⁴ + x − 2 là", right: (q) => bang(q, caoNhat(xs(q, /đa thức (.+) là$/)[0])) },
  { has: "Cho đa thức A(x) = −2x³ + x⁴ − 5 + 3x", right: (q) => { const A = "−2x³ + x⁴ − 5 + 3x", s4 = /ta được A\(x\) = (.+)$/.exec(q.o[3])[1]; return [bac(A) === 4, eq(tuDo(A), F(5)), eq(heSoMu(A, 3), F(-2)), dongNhat(s4, A) && sapGiam(s4)]; } },
  { has: "Thu gọn đa thức 5x² − 3x³ + 2x − x² + 4x³ − 7", right: (q) => { const P = xs(q, /Thu gọn đa thức (.+) rồi/)[0]; return motLuaChon(q, (o) => dongNhat(o, P) && sapGiam(o)); } },
  { has: "Tìm nghiệm của đa thức 4x + 10.", right: (q) => { const a = heSo(xs(q, /đa thức (.+)\. Viết/)[0]); assert.equal(a.length, 2); return div(neg(a[0]), a[1]); } },
  { has: "Đa thức nào dưới đây không có nghiệm?", right: (q) => motLuaChon(q, (o) => !coNghiem(o)) },
  /* Phép cộng và phép trừ đa thức một biến */
  { has: "Cho hai đa thức P(x) = 3x³ − 2x + 5 và Q(x)", right: (q) => { const [P, Q] = xs(q, /P\(x\) = (.+) và Q\(x\) = (.+)\. Tổng/); return motLuaChon(q, (o) => dongNhat(o, `(${P}) + (${Q})`) && sapGiam(o)); } },
  { has: "Tìm đa thức C(x) sao cho C(x) − A(x) = B(x), rồi tính C(5)", right: (q) => { const [A, B] = xs(q, /A\(x\) = (.+) và B\(x\) = (.+)\. Tìm/); return ev(`(${A}) + (${B})`, { x: F(5) }); } },
  { has: "Tìm hệ số của x² trong đa thức (2x⁴ − 5x² + x) − (x⁴ + 9x² − 6)", right: (q) => heSoMu(xs(q, /trong đa thức (.+)\.$/)[0], 2) },
  { has: "Tam giác ABC có AB = (x + 3) cm, BC = (2x + 1) cm", right: (q) => {
    const [a, b, c, P] = xs(q, /AB = \((.+)\) cm, BC = \((.+)\) cm, CA = \((.+)\) cm và chu vi bằng (\d+) cm/), p = heSo(`(${a}) + (${b}) + (${c})`); assert.equal(p.length, 2);
    const x = div(sub(F(+P), p[0]), p[1]); assert.ok(laTamGiac([a, b, c].map((s_) => toNum(ev(s_, { x })))), "ba cạnh tìm được phải tạo thành tam giác"); return x; } },
  { has: "Cho A(x) = x³ − 4x² + 3 và B(x) = −x³ + 2x² − x", right: (q) => {
    const [A, B] = xs(q, /A\(x\) = (.+) và B\(x\) = (.+)\. Mỗi/), T = `(${A}) + (${B})`, H = `(${A}) − (${B})`, s1 = /= (.+)$/.exec(q.o[0])[1], s3 = /= (.+)$/.exec(q.o[2])[1];
    [s1, s3].forEach((s_) => assert.ok(sapGiam(s_), "đa thức trong ý viết sắp xếp: " + s_));
    return [dongNhat(s1, T), bac(T) === 3, dongNhat(s3, H), eq(tuDo(H), F(-3))]; } },
  { has: "Tính giá trị của M(x) − N(x) tại x = −2", right: (q) => { const [M, N] = xs(q, /M\(x\) = (.+) và N\(x\) = (.+)\. Tính/); return ev(`(${M}) − (${N})`, { x: F(-2) }); } },
  { has: "Tìm bậc của đa thức P(x) + Q(x).", right: (q) => { const [P, Q] = xs(q, /P\(x\) = (.+) và Q\(x\) = (.+)\. Tìm bậc/); return F(bac(`(${P}) + (${Q})`)); } },
  { has: "Tìm m để đa thức A(x) − B(x) có nghiệm x = 2", right: (q) => {
    const [A, B] = xs(q, /A\(x\) = (.+) \(m là một số\) và B\(x\) = (.+)\. Tìm/), f = (m) => ev(`(${A}) − (${B})`, { x: F(2), m }); const k = sub(f(F(1)), f(F(0)));
    assert.ok(eq(k, F(1)) || !eq(k, F(0)), "giá trị tại x = 2 phụ thuộc bậc nhất vào m"); return div(neg(f(F(0))), k); } },
  { has: "Lớp 7B dùng 500 000 đồng tiền quỹ", right: (q) => { const [S, a, b, x] = xs(q, /dùng ([\d ]+) đồng .* giá ([\d ]+) đồng một quả, .* giá ([\d ]+) đồng một quả\. Hỏi khi x = (\d+)/).map(fr); return sub(sub(S, mul(a, x)), mul(b, add(x, F(2)))); } },
  { has: "Khung ảnh A hình chữ nhật với kích thước (3x + 5) cm", right: (q) => { const [d, r, c] = xs(q, /kích thước \((.+)\) cm × \((.+)\) cm; khung ảnh B hình vuông cạnh \((.+)\) cm/), h = heSo(`2((${d}) + (${r})) − 4(${c})`); assert.equal(h.length, 1, "hiệu hai chu vi không phụ thuộc x"); assert.ok(toNum(ev(c, { x: F(1) })) >= 0, "cạnh hình vuông dương khi x > 1"); return h[0]; } },
  /* Phép nhân và phép chia đa thức một biến */
  { has: "Kết quả của phép nhân (−2x²) · (3x³ − x + 4) là", right: (q) => motLuaChon(q, (o) => dongNhat(o, "(−2x²) · (3x³ − x + 4)")) },
  { has: "Cho P(x) = (x + 2)(x² − 2x + 4) − x(x² + 1). Tính P(21).", right: (q) => ev(xs(q, /P\(x\) = (.+)\. Tính/)[0], { x: F(21) }) },
  { has: "Thương của phép chia 21x⁶ : (−3x²) là", right: (q) => motLuaChon(q, (o) => dongNhat(`(${o}) · (−3x²)`, "21x⁶")) },
  { has: "Thực hiện phép chia đa thức A(x) = 3x³ − 5x² + 4x + 2", essay: (q) => {
    const [A, B] = xs(q, /A\(x\) = (.+) cho đa thức B\(x\) = (.+)\. Tìm/), k = chiaDT(heSo(A), heSo(B));
    assert.ok(dongNhat("3x − 2", "3x − 2") && k.q.length === 2 && eq(k.q[1], F(3)) && eq(k.q[0], F(-2)), "thương 3x − 2");
    assert.ok(k.r.length === 2 && eq(k.r[1], F(-1)) && eq(k.r[0], F(4)), "dư −x + 4");
    assert.ok(dongNhat(`(${A}) − 3x · (${B})`, "−2x² + x + 2"), "dư thứ nhất");
    essayCheck(q, ["3x³ : x² = 3x", "−2x² + x + 2", "−x + 4", "Q(x) = 3x − 2, R(x) = −x + 4", "A(x) = (x² − x + 1)(3x − 2) + (−x + 4)"], ["Q(x) = 3x − 2, R(x) = −x + 4", "A(x) = (x² − x + 1)(3x − 2) + (−x + 4)"]); } },
  { has: "Tích (x + 3)(x − 2) bằng", right: (q) => motLuaChon(q, (o) => dongNhat(o, "(x + 3)(x − 2)")) },
  { has: "Kết quả của phép chia (6x⁴ + 15x³ − 3x²) : 3x² là", right: (q) => motLuaChon(q, (o) => dongNhat(`(${o}) · 3x²`, "6x⁴ + 15x³ − 3x²")) },
  { has: "Bậc của đa thức tích (2x³ − x + 1)(x² + 4) là ___", right: (q) => String(bac(xs(q, /đa thức tích (.+) là ___/)[0])) },
  { has: "Tìm số a để đa thức 2x³ + x² − 13x + a chia hết cho đa thức x + 3", right: (q) => {
    const [P, B] = xs(q, /đa thức (.+) chia hết cho đa thức (.+)\.$/), du = (a) => chiaDT(heSo(P, { a }), heSo(B)).r;
    const r0 = du(F(0)), r1 = du(F(1)); assert.ok(r0.length === 1 && r1.length === 1 && eq(sub(r1[0], r0[0]), F(1)), "dư là hằng số a + c"); return neg(r0[0]); } },
  { has: "Một tấm bìa hình chữ nhật có chiều dài (x + 6) cm", right: (q) => { const [d, r, c, x] = xs(q, /chiều dài \((.+)\) cm và chiều rộng \((.+)\) cm\. .* hình vuông có cạnh (\d+) cm\. .* khi x = (\d+)\./); return sub(ev(`(${d})(${r})`, { x: F(+x) }), F(4 * c * c)); } },
  { has: "Dư trong phép chia đa thức x⁴ + 2x² − 5x + 1 cho đa thức x² + 1 là", right: (q) => { const [A, B] = xs(q, /phép chia đa thức (.+) cho đa thức (.+) là$/), r = chiaDT(heSo(A), heSo(B)).r; return motLuaChon(q, (o) => { const a = heSo(o); return a.length === r.length && a.every((c, i) => eq(c, r[i])); }); } },
  { has: "Một hình chữ nhật có diện tích (6x² + 7x − 3) cm²", right: (q) => { const [S, d, x] = xs(q, /diện tích \((.+)\) cm² và chiều dài \((.+)\) cm\. .* khi x = (\d+)\./), k = chiaDT(heSo(S), heSo(d)); assert.ok(k.r.length === 1 && eq(k.r[0], F(0)), "phép chia hết"); return giaTriDT(k.q, F(+x)); } },
  /* Quan hệ giữa góc và cạnh đối diện trong một tam giác */
  { has: "Tam giác ABC có AB = 6 cm, BC = 8 cm, CA = 7 cm. Góc lớn nhất", right: (q) => { const T = tgCanh("ABC", { AB: 6, BC: 8, CA: 7 }); return motLuaChon(q, (o) => /^góc [A-C]$/.test(o) && dungTG(T, o + " là góc lớn nhất")); } },
  { has: "Tam giác HIK có góc H = 64° và góc I = 42°", right: (q) => { const T = tgGoc("HIK", { H: 64, I: 42, K: 74 }); return ["HI", "IK", "HK"].sort((u, v) => T.c[chuan(u)] - T.c[chuan(v)]); } },
  { has: "Tam giác DEF có góc D = 70° và góc E = 50°", right: (q) => { const T = tgGoc("DEF", { D: 70, E: 50, F: 60 }); return motLuaChon(q, (o) => /^[D-F]{2}$/.test(o) && dungTG(T, o + " là cạnh lớn nhất")); } },
  { has: "Cho tam giác PQR có PQ = 5 cm, PR = 9 cm, QR = 7 cm", right: (q) => { const T = tgCanh("PQR", { PQ: 5, PR: 9, QR: 7 }); return q.o.map((o) => dungTG(T, o)); } },
  { has: "Tam giác PQR vuông tại Q. Cạnh dài nhất", right: (q) => motDung(q, () => { const p = rnd(5, 85); return tgGoc("PQR", { P: p, Q: 90, R: 90 - p }); }, (o, T) => /^[P-R]{2}$/.test(o) && dungTG(T, o + " là cạnh lớn nhất")) },
  { has: "Tam giác ABC có góc B = 110°. Khẳng định nào", right: (q) => motDung(q, () => { const a = rnd(1, 69); return tgGoc("ABC", { A: a, B: 110, C: 70 - a }); }, (o, T) => dungTG(T, o)) },
  { has: "Tam giác MNK có MN = 5 cm, NK = 3 cm, MK = 4 cm. Góc nhỏ nhất", right: (q) => { const T = tgCanh("MNK", { MN: 5, NK: 3, MK: 4 }); return motLuaChon(q, (o) => /^góc [MNK]$/.test(o) && dungTG(T, o + " là góc nhỏ nhất")); } },
  { has: "Tam giác DEF có DE = 4 cm, EF = 4 cm, DF = 6 cm", right: (q) => { const T = tgCanh("DEF", { DE: 4, EF: 4, DF: 6 }); return motLuaChon(q, (o) => dungTG(T, o)); } },
  { has: "Tam giác ABC có AB = 3 cm, AC = 6 cm và góc B = 75°", right: (q) => {
    const C = Math.asin((3 * Math.sin(75 * RAD)) / 6) / RAD; // AC > AB nên góc C nhọn, nhỏ hơn góc B: tam giác xác định duy nhất
    return motLuaChon(q, (o) => dungTG(tgGoc("ABC", { A: 105 - C, B: 75, C }), o)); } },
  { has: "Cho tam giác MNP vuông tại M có góc N = 40°", right: (q) => { const T = tgGoc("MNP", { M: 90, N: 40, P: 50 }); return q.o.map((o) => dungTG(T, o)); } },
  /* Quan hệ giữa đường vuông góc và đường xiên */
  { has: "Từ điểm A không thuộc đường thẳng d, kẻ AH vuông góc với d", right: (q) => motDung(q, MAU.vuongGocD, (o, H) => (o === "AM vuông góc với d" ? Math.abs(H.M[0] - H.A[0]) < 1e-12 : dungDoan(H, o))) },
  { has: "Cho tam giác ABC vuông tại A và điểm M nằm giữa A và C", right: (q) => {
    const kq = q.o.map((o) => moiHinh(() => { const b = rnd(1, 8), c = rnd(1, 8), t = rnd(0.05, 0.95); return { A: [0, 0], B: [0, b], C: [c, 0], M: [t * c, 0] }; }, (H) => {
      if (o === "Khoảng cách từ B đến đường thẳng AC bằng BM") return Math.abs(kcDuong(H.B, H.A, H.C) - kc(H.B, H.M)) < 1e-9;
      if (o === "BA là một đường xiên kẻ từ B đến đường thẳng AC") return Math.abs(kcDuong(H.B, H.A, H.C) - kc(H.B, H.A)) > 1e-9; // đường xiên: không phải đoạn vuông góc
      return dungDoan(H, o); }, o));
    return kq; } },
  { has: "Từ điểm A nằm ngoài đường thẳng d, kẻ đoạn AH ⊥ d (H ∈ d) dài", right: (q) => { const [h, m] = xs(q, /dài (\d+) cm và đoạn AM dài (\d+) cm/).map(Number); assert.ok(m > h, "đường xiên dài hơn đường vuông góc"); return bangDV(q, F(h)); } },
  { has: "Tam giác DEF có DE = 12 cm, DF = 16 cm. Kẻ DK vuông góc với EF", right: (q) => motDung(q, MAU.deDF, (o, H) => dungDoan(H, o)) },
  { has: "Đoạn thẳng nào dưới đây là một đường xiên kẻ từ A đến đường thẳng BC?", right: (q) => motDung(q, () => { const H = { H: [0, 0], A: [0, rnd(1, 6)], B: [-rnd(1, 6), 0], C: [rnd(1, 6), 0] }; return H; },
    (o, H) => o[0] === "A" && Math.abs(H[o[1]][1]) < 1e-12 && kc(H[o[1]], H.H) > 1e-9) },
  { has: "Cho điểm O cách đường thẳng d một khoảng 5 cm", right: () => moiHinh(() => rnd(0.01, 50) * (Math.random() < 0.5 ? -1 : 1), (m) => Math.hypot(5, m) > 5, "đường xiên") },
  { has: "Tam giác ABC vuông tại A có AB = 9 cm, AC = 12 cm, BC = 15 cm. Khoảng cách", right: (q) => { const [b, c, a] = xs(q, /AB = (\d+) cm, AC = (\d+) cm, BC = (\d+) cm/).map(Number); assert.equal(b * b + c * c, a * a, "số đo khớp tam giác vuông"); return bangDV(q, F(b)); } },
  { has: "Trên d lấy hai điểm M, N sao cho M nằm giữa H và N", right: (q) => motDung(q, MAU.haiXien, (o, H) => dungDoan(H, o)) },
  { has: "Gọi H là chân đường vuông góc hạ từ A xuống BC. Khẳng định", right: (q) => motDung(q, MAU.vuongA, (o, H) => dungDoan(H, o)) },
  { has: "Cho đoạn thẳng AB dài 7 cm. Đường thẳng d luôn đi qua B", right: (q) => { const L = +xs(q, /AB dài (\d+) cm/)[0]; let lon = 0; for (let k = 0; k <= 3600; k++) lon = Math.max(lon, L * Math.abs(Math.sin((k / 20) * RAD))); assert.ok(Math.abs(lon - L) < 1e-9); return F(L); } },
  /* Quan hệ giữa ba cạnh của một tam giác */
  { has: "Bộ ba độ dài nào dưới đây là độ dài ba cạnh của một tam giác?", right: (q) => motLuaChon(q, (o) => laTamGiac(baDoDai(o))) },
  { has: "Hai cạnh của một tam giác dài 10 cm và 19 cm", right: (q) => { const [a, b] = xs(q, /dài (\d+) cm và (\d+) cm/).map(Number); let k = 0; for (let c = 1; c < 100; c++) if (laTamGiac([a, b, c])) k++; return F(k); } },
  { has: "Tam giác KLM có KL = 4 cm, KM = 7 cm, độ dài LM là một số nguyên", right: (q) => { const [a, b, k] = xs(q, /KL = (\d+) cm, KM = (\d+) cm, .* chia hết cho (\d+) và lớn hơn KM/).map(Number); const c = []; for (let x = 1; x < 100; x++) if (laTamGiac([a, b, x]) && x % k === 0 && x > b) c.push(x); assert.equal(c.length, 1, "BC duy nhất"); return F(a + b + c[0]); } },
  { has: "Ba đoạn thẳng có độ dài nào dưới đây không ghép được thành một tam giác?", right: (q) => motLuaChon(q, (o) => !laTamGiac(baDoDai(o))) },
  { has: "Một tam giác cân có chu vi 31 cm và một cạnh dài 7 cm", right: (q) => { const [P, a] = xs(q, /chu vi (\d+) cm và một cạnh dài (\d+) cm/).map(Number); const day = []; if (laTamGiac([a, a, P - 2 * a])) day.push(P - 2 * a); if ((P - a) % 2 === 0 && laTamGiac([(P - a) / 2, (P - a) / 2, a])) day.push(a); assert.equal(day.length, 1, "cạnh đáy duy nhất"); return bangDV(q, F(day[0])); } },
  { has: "Có bao nhiêu tam giác cân (không kể các tam giác bằng nhau)", right: (q) => { const P = +xs(q, /chu vi bằng (\d+) cm/)[0]; let k = 0; for (let a = 1; a < P; a++) { const b = P - 2 * a; if (b >= 1 && laTamGiac([a, a, b])) k++; } return F(k); } },
  { has: "Có một tam giác với độ dài ba cạnh là 5 cm, 8 cm và 13 cm.", right: (q) => laTamGiac(xs(q, /là (\d+) cm, (\d+) cm và (\d+) cm/).map(Number)) },
  { has: "Tam giác ABC có AB = 5 cm và AC = 2 cm. Độ dài cạnh BC có thể là", right: (q) => motLuaChon(q, (o) => laTamGiac([5, 2, toNum(soDV(o))])) },
  { has: "Cho tam giác MNP có MN = 6 cm và NP = 10 cm", right: (q) => { const co = (x) => laTamGiac([6, 10, x]), s3 = /bằng (\d+) cm$/.exec(q.o[2]);
    return [co(16), co(3.5), co(+s3[1]) && +s3[1] > 10, [6, 10].every(co) && !co(6) === false]; } },
  { has: "Ba địa điểm A, B, C không thẳng hàng, AB = 1,5 km và BC = 3 km", right: (q) => { const [a, b, R] = xs(q, /AB = ([\d,]+) km và BC = ([\d,]+) km\. .* bán kính phủ sóng ([\d,]+) km/).map(fr), t = add(a, b); assert.ok(cmp(t, R) < 0, "AC < AB + BC < bán kính"); return motLuaChon(q, (o) => o === "C nhận được sóng vì AC < " + fmtDec(t) + " km"); } },
  /* Sự đồng quy của ba đường trung tuyến, ba đường phân giác */
  { has: "Tam giác ABC có trọng tâm G và đường trung tuyến AM dài 13,5 cm", right: (q) => bangDV(q, mul(F(2, 3), fr(xs(q, /dài ([\d,]+) cm/)[0]))) },
  { has: "Biết AG − GM = 3,5 cm. Tính độ dài AM.", right: (q) => mul(F(3), fr(xs(q, /AG − GM = ([\d,]+) cm/)[0])) },
  { has: "Biết khoảng cách từ I đến cạnh AB bằng 1,8 cm", right: (q) => bangDV(q, fr(xs(q, /cạnh AB bằng ([\d,]+) cm/)[0])) },
  { has: "Biết AM = 15 cm và BN = 24 cm. Tính AG + BG.", right: (q) => mul(F(2, 3), add(...xs(q, /AM = ([\d,]+) cm và BN = ([\d,]+) cm/).map(fr))) },
  { has: "Tam giác DEF có trọng tâm G, đường trung tuyến DM và GM = 2,5 cm", right: (q) => mul(F(3), fr(xs(q, /GM = ([\d,]+) cm/)[0])) },
  { has: "Tam giác ABC có hai đường trung tuyến BN và CP cắt nhau tại G", right: (q) => motDung(q, MAU.tamGiac, (o, H) => {
    const M = [(H.B[0] + H.C[0]) / 2, (H.B[1] + H.C[1]) / 2];
    if (o === "Đường thẳng AG đi qua trung điểm của BC") return kcDuong(M, H.A, H.G) < 1e-9;
    if (o === "AG vuông góc với BC") return Math.abs((H.G[0] - H.A[0]) * (H.C[0] - H.B[0]) + (H.G[1] - H.A[1]) * (H.C[1] - H.B[1])) < 1e-9;
    if (o === "AG = BG") return Math.abs(kc(H.A, H.G) - kc(H.B, H.G)) < 1e-9;
    if (o === "G cách đều ba cạnh của tam giác") { const d = [kcDuong(H.G, H.A, H.B), kcDuong(H.G, H.B, H.C), kcDuong(H.G, H.C, H.A)]; return Math.abs(d[0] - d[1]) < 1e-9 && Math.abs(d[1] - d[2]) < 1e-9; }
    throw new Error("lựa chọn lạ " + o); }) },
  { has: "Tam giác MNP có trọng tâm G, đường trung tuyến NQ và NG = 10 cm", right: (q) => div(F(+xs(q, /NG = (\d+) cm/)[0]), F(2)) },
  { has: "Ba đường phân giác của tam giác DEF cắt nhau tại I", right: (q) => {
    const [r, P] = xs(q, /cạnh DE là (\d+) cm và chu vi tam giác DEF là (\d+) cm/).map(Number); assert.ok(r <= P / 2 / Math.sqrt(27) + 1e-9, "khoảng cách đến cạnh phải nhỏ hơn của tam giác đều cùng chu vi (tam giác có thật)");
    // thử công thức trên một tam giác cụ thể: diện tích = 1/2 · khoảng cách từ tâm đường phân giác đến cạnh · chu vi
    const a = 5, b = 6, c = 7, p = (a + b + c) / 2, S = Math.sqrt(p * (p - a) * (p - b) * (p - c)); assert.ok(Math.abs(S - 0.5 * (S / p) * (a + b + c)) < 1e-9);
    return F(r * P, 2); } },
  { has: "Tam giác ABC cân tại A có đường trung tuyến AM và trọng tâm G", right: (q) => { const [m, a] = xs(q, /AM = ([\d,]+) cm và BC = (\d+) cm/).map(fr); return mul(F(1, 2), mul(a, div(m, F(3)))); } },
  { has: "Hai tia phân giác của góc B và góc C gặp nhau ở điểm I", right: (q) => { const [b, c] = xs(q, /góc B = (\d+)°, góc C = (\d+)°/).map(Number); return F(180 - b - c, 2); } },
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
    if (q.type === "match") { assert.equal(new Set(q.r).size, q.r.length, "ô nối trùng nhau"); assert.ok(q.r.length > q.l.length, "nối cột có ô thừa"); }
    if (q.type === "tf4") assert.ok(q.a.includes(true) && q.a.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
    if (c.more) c.more(q);
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + String(e.stack || "").split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì II của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "7-toan.js" && /^toan7-gk2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì II nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
const kho = pool.questions;
assert.equal(kho.filter((q) => q.svg).length, 0, "kho này không có hình (lời giao việc: không có hình bắt buộc)");

/* ---------- chữ, số như sách (Toán 7 tập hai in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
// câu hỏi chính việc thu gọn, sắp xếp, tìm bậc, hệ số của đa thức viết chưa sắp xếp (như bài tập của sách)
const KHONG_SAP = ["4x³ − x⁵ + 2x − 7", "6 − 2x² + 5x³ − x", "3x² − 0,5x⁴ + x − 2", "−2x³ + x⁴ − 5 + 3x", "5x² − 3x³ + 2x − x² + 4x³ − 7", "8 − 2x"];
const daThuc = (s_) => [...String(s_).matchAll(/(?:^|[=(:\s,;])((?:[−]?\d*(?:,\d+)?x[⁰¹²³⁴⁵⁶⁷⁸⁹]*|[−]?\d+(?:,\d+)?)(?: [+−] (?:\d*(?:,\d+)?x[⁰¹²³⁴⁵⁶⁷⁸⁹]*|\d+(?:,\d+)?))+)(?=$|[\s.,;)]|\s·)/g)].map((m) => m[1]).filter((p) => /x/.test(p));
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50), T = chu(q);
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;=])-\d/.test(s_), at + ": dấu trừ của số âm viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|huyện|63 tỉnh/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])x\^|\*|<=|>=|!=/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
    // sách in năm 2026 không dùng các tên gọi này (đơn vị viết “kilôgam”, “xentimét” như Toán 7); Toán 7 không dạy định lí Pythagore, đơn thức nhiều biến
    assert.ok(!/ngoại tỉ|trung tỉ|hình chiếu|Pythagore|Py-ta-go|nhị thức|tam thức|đơn thức nhiều biến|ki-lô-gam|xăng-ti-mét/i.test(s_), at + ": tên gọi không dùng: " + s_);
  });
  // đa thức trong đề bài, lựa chọn, ô nối viết thu gọn, sắp xếp theo luỹ thừa giảm (lời giải, thang chấm có bước nhóm hạng tử thì không xét)
  [q.q].concat(q.o || [], q.l || [], q.r || []).forEach((s_) => daThuc(s_).forEach((p) => { if (!KHONG_SAP.includes(p)) assert.ok(sapGiam(p), at + ": đa thức viết thu gọn, sắp xếp theo luỹ thừa giảm của biến: " + p); }));
});

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book): Bài 20 và 21, Bài 27 và 28 gộp; Bài 34 bỏ “trong một tam giác”
const TEN_BAI = { 20: "Tỉ lệ thức", 21: "Tính chất của dãy tỉ số bằng nhau", 22: "Đại lượng tỉ lệ thuận", 23: "Đại lượng tỉ lệ nghịch", 24: "Biểu thức đại số", 25: "Đa thức một biến",
  26: "Phép cộng và phép trừ đa thức một biến", 27: "Phép nhân đa thức một biến", 28: "Phép chia đa thức một biến", 31: "Quan hệ giữa góc và cạnh đối diện trong một tam giác",
  32: "Quan hệ giữa đường vuông góc và đường xiên", 33: "Quan hệ giữa ba cạnh của một tam giác", 34: "Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác" };
const CHUONG = ["Tỉ lệ thức và đại lượng tỉ lệ", "Biểu thức đại số và đa thức một biến", "Quan hệ giữa các yếu tố trong một tam giác"];
assert.deepEqual(CHU_DE, [TEN_BAI[20] + ". " + TEN_BAI[21], TEN_BAI[22], TEN_BAI[23], TEN_BAI[24], TEN_BAI[25], TEN_BAI[26], "Phép nhân và phép chia đa thức một biến",
  TEN_BAI[31], TEN_BAI[32], TEN_BAI[33], TEN_BAI[34].replace(" trong một tam giác", "")], "11 chủ đề theo tên Bài 20–28, 31–34 (Bài 20–21, 27–28 gộp; Bài 34 ghi gọn)");
const nhomCD = (ts) => ts.reduce((s_, t) => s_ + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 3)), nhomCD(CHU_DE.slice(3, 7)), nhomCD(CHU_DE.slice(7))], [8, 8, 9], "Chương VI 8 câu, Chương VII 8, Chương IX 9");
CHU_DE.forEach((t) => assert.ok(("chu-de:7:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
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
// câu tự luận chỉ ở hai ô Vận dụng: chia theo tỉ lệ (Đề 1), chia đa thức (Đề 2); mỗi đề cố định một câu
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual(tuLuan.map((q) => q.src + " · " + q.topic + " · " + q.lv), [DE[0] + " · " + CHU_DE[0] + " · 3", DE[1] + " · " + CHU_DE[6] + " · 3"], "câu tự luận: Đề 1 ở ô Vận dụng của Bài 20–21, Đề 2 ở ô Vận dụng của Bài 27–28");
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.filter((q) => q.type === "tf4").length >= 2), "kho ít nhất 4 câu đúng/sai 4 ý, mỗi đề cố định ít nhất 2");
assert.ok(dem((q) => q.type === "num") >= 20 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "match") >= 1 && dem((q) => q.type === "order") >= 1, "kho đủ dạng câu trả lời ngắn, nối cột, sắp xếp");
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

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan7-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung mọi câu của
   một chủ đề, đề ngẫu nhiên rút chung câu của các chủ đề khác; lời dặn (note) hiện ở màn mở đề nên cũng là “câu kia”. Đáp án là số nguyên
   (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); số thập phân, phân số, số âm, số đo góc tìm ở vị trí
   kết quả; cặp nối: câu kia có cả hai vế; đáp án bằng chữ (biểu thức, đa thức; bỏ tên góc, tên đoạn thẳng như “góc A”, “EF”, vì các câu đặt
   tên điểm giống nhau) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|[a-zA-Z]|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng; số đứng ngay trước chữ x là hệ số
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan7-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => { a = String(a).replace(/^-/, "−");
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2 && !/^(góc )?[A-Z]{1,2}$/.test(a)) cum.push(a); };
    if (q.type === "num") them(typeof q.ans === "number" ? (q.unit === "°" ? q.ans + "°" : fmtDec(F(Math.round(q.ans * 1000), 1000))) : q.ans);
    else if (q.type === "fill") them(q.ans[0]); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q) return;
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
const { lo: loDA, chuLo } = doLo(kho, tenCau, LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + chuLo.join("\n"));
// DA_XEM: dòng của bước dò lộ trên đã xem tay, và dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 từ) đã xem tay
const DA_XEM = [
  // dòng của tests/soat-nhap.js đã xem tay (ngày 6/12/2026), không lộ thật: số nhỏ (2, 3, 4, 5, 6, 7) là kết quả của một phép tính khác,
  // số đo cho sẵn của câu khác; “AB”, “EF”, “PR”, “góc A”, “góc lớn nhất” là tên đoạn, tên góc của tam giác khác; chuỗi 3 từ của một đa
  // thức khác (“x² + x”, “+ 5x −”), của bộ ba độ dài khác (“cm 9 cm”); “7 = 12” nằm trong phép tính “12 − 7 = 5”; “ah < ab” là bước giải
  // của câu khoảng cách lớn nhất (một hình khác); 27, 20 là thừa số trong phép tính (“27/3”, “20 · p₂”).
  "gk2-de1#10 → gk2-de1#1: 7 = 12", "gk2-de1#1 → gk2-de1#8: 3", "gk2-de1#2 → gk2-de1#8: 3",
  "gk2-de1#3 → gk2-de1#8: 3", "gk2-de1#7 → gk2-de1#8: 3", "gk2-de1#10 → gk2-de1#8: 3",
  "gk2-de1#12 → gk2-de1#8: 3", "gk2-de1#13 → gk2-de1#8: 3", "gk2-de1#23 → gk2-de1#8: 3",
  "gk2-de1#25 → gk2-de1#8: 3", "gk2-de1#3 → gk2-de1#10: 5", "gk2-de1#3 → gk2-de1#11: 5",
  "gk2-de1#10 → gk2-de1#11: 5", "gk2-de1#21 → gk2-de1#24: 9 cm", "gk2-de2#1 → gk2-de2#4: 5 2",
  "gk2-de2#1 → gk2-de2#11: 6", "gk2-de2#10 → gk2-de2#11: 6", "gk2-de2#23 → gk2-de2#11: 6",
  "gk2-de2#10 → gk2-de2#14: 7", "gk2-de2#18 → gk2-de2#14: 7", "gk2-de2#23 → gk2-de2#14: 7",
  "gk2-de2#20 → gk2-de2#17: ef", "gk2-de2#18 → gk2-de2#22: 7 cm", "gk2-de2#1 → gk2-de2#23: 4",
  "gk2-de2#10 → gk2-de2#23: 4", "gk2-de2#19 → gk2-de2#23: 4", "gk2-ngau-nhien#4 → gk2-ngau-nhien#9: 27",
  "gk2-ngau-nhien#6 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#10 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#19 → gk2-ngau-nhien#30: 2",
  "gk2-ngau-nhien#28 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#29 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#31 → gk2-ngau-nhien#30: 2",
  "gk2-ngau-nhien#33 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#35 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#36 → gk2-ngau-nhien#30: 2",
  "gk2-ngau-nhien#37 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#40 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#54 → gk2-ngau-nhien#30: 2",
  "gk2-ngau-nhien#59 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#60 → gk2-ngau-nhien#30: 2", "gk2-ngau-nhien#23 → gk2-ngau-nhien#34: + x −",
  "gk2-ngau-nhien#29 → gk2-ngau-nhien#34: x² + x", "gk2-ngau-nhien#29 → gk2-ngau-nhien#34: + x −", "gk2-ngau-nhien#31 → gk2-ngau-nhien#34: x² + x",
  "gk2-ngau-nhien#31 → gk2-ngau-nhien#34: + x −", "gk2-ngau-nhien#34 → gk2-ngau-nhien#35: + 5x −", "gk2-ngau-nhien#2 → gk2-ngau-nhien#36: 5",
  "gk2-ngau-nhien#6 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#24 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#30 → gk2-ngau-nhien#36: 5",
  "gk2-ngau-nhien#35 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#38 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#43 → gk2-ngau-nhien#36: 5",
  "gk2-ngau-nhien#53 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#54 → gk2-ngau-nhien#36: 5", "gk2-ngau-nhien#59 → gk2-ngau-nhien#36: 5",
  "gk2-ngau-nhien#6 → gk2-ngau-nhien#37: 6", "gk2-ngau-nhien#10 → gk2-ngau-nhien#37: 6", "gk2-ngau-nhien#32 → gk2-ngau-nhien#37: 6",
  "gk2-ngau-nhien#44 → gk2-ngau-nhien#37: 6", "gk2-ngau-nhien#45 → gk2-ngau-nhien#37: 6", "gk2-ngau-nhien#55 → gk2-ngau-nhien#37: 6",
  "gk2-ngau-nhien#41 → gk2-ngau-nhien#44: là góc lớn", "gk2-ngau-nhien#41 → gk2-ngau-nhien#44: góc lớn nhất", "gk2-ngau-nhien#42 → gk2-ngau-nhien#44: là góc lớn",
  "gk2-ngau-nhien#42 → gk2-ngau-nhien#44: góc lớn nhất", "gk2-ngau-nhien#42 → gk2-ngau-nhien#47: ab", "gk2-ngau-nhien#45 → gk2-ngau-nhien#47: ab",
  "gk2-ngau-nhien#49 → gk2-ngau-nhien#47: ab", "gk2-ngau-nhien#51 → gk2-ngau-nhien#47: ab", "gk2-ngau-nhien#52 → gk2-ngau-nhien#47: ab",
  "gk2-ngau-nhien#54 → gk2-ngau-nhien#47: ab", "gk2-ngau-nhien#56 → gk2-ngau-nhien#47: ab", "gk2-ngau-nhien#61 → gk2-ngau-nhien#47: ab",
  "gk2-ngau-nhien#52 → gk2-ngau-nhien#51: ah < ab", "gk2-ngau-nhien#5 → gk2-ngau-nhien#52: 7", "gk2-ngau-nhien#22 → gk2-ngau-nhien#52: 7",
  "gk2-ngau-nhien#61 → gk2-ngau-nhien#52: 7", "gk2-ngau-nhien#2 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#6 → gk2-ngau-nhien#59: 5",
  "gk2-ngau-nhien#24 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#30 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#35 → gk2-ngau-nhien#59: 5",
  "gk2-ngau-nhien#38 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#43 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#53 → gk2-ngau-nhien#59: 5",
  "gk2-ngau-nhien#54 → gk2-ngau-nhien#59: 5", "gk2-ngau-nhien#10 → gk2-de1#8: 3", "gk2-ngau-nhien#15 → gk2-de1#8: 3",
  "gk2-de2#11 → gk2-de1#11: 5", "gk2-ngau-nhien#24 → gk2-de1#11: 5", "gk2-ngau-nhien#45 → gk2-de1#17: góc a",
  "gk2-de2#21 → gk2-de1#21: cm 6 cm", "gk2-de2#21 → gk2-de1#21: cm 9 cm", "gk2-de2#24 → gk2-de1#24: 9 cm",
  "gk2-ngau-nhien#13 → gk2-de2#8: 20", "gk2-ngau-nhien#44 → gk2-de2#17: ef", "gk2-de1#21 → gk2-de2#21: cm 5 cm",
  "gk2-de1#21 → gk2-de2#21: cm 9 cm", "gk2-de1#23 → gk2-de2#22: 7 cm", "gk2-ngau-nhien#54 → gk2-de2#22: 7 cm",
  "gk2-de1#23 → gk2-de2#23: 4", "gk2-de1#13 → gk2-ngau-nhien#30: 2", "gk2-de2#18 → gk2-ngau-nhien#41: pr",
  "gk2-de1#17 → gk2-ngau-nhien#44: là góc lớn", "gk2-de1#17 → gk2-ngau-nhien#44: góc lớn nhất", "gk2-de2#17 → gk2-ngau-nhien#44: góc lớn nhất",
  "gk2-de2#18 → gk2-ngau-nhien#44: là góc lớn", "gk2-de2#18 → gk2-ngau-nhien#44: góc lớn nhất",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 35”, “là 4,5”, “= −34”, “= −5/2”; bộ tính đa thức bắt đáp án sai
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Tích (x + 3)(x − 2) bằng"), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => s_.replace(/^.*? lộ đáp án [^:]*: /, ""));
  assert.deepEqual(thuLo([tim("x/6 = y/11 và y − x = 15"), gia(khac, "Ví dụ y = 33.")]), [33]);
  assert.deepEqual(thuLo([tim("Tìm x trong tỉ lệ thức 2,8 : x"), gia(khac, "Ta có kết quả là 5,25.")]), ["5,25"]);
  assert.deepEqual(thuLo([tim("Tính P(−2)."), gia(khac, "Giá trị bằng −34.")]), ["−34"]);
  assert.deepEqual(thuLo([tim("Tìm nghiệm của đa thức 4x + 10."), gia(khac, "Nghiệm là −5/2.")]), ["−5/2"]);
  assert.deepEqual(thuLo([tim("x/6 = y/11 và y − x = 15"), gia(khac, "Ví dụ 33 · 2 = 66.")]), []);
  assert.deepEqual(thuLo([tim("Tìm hệ số của x² trong đa thức"), gia(khac, "Ví dụ = −14x² + 1.")]), []);
  const c1 = CHECKS.find((c) => c.has === "Tích (x + 3)(x − 2) bằng"), q1 = tim("Tích (x + 3)(x − 2) bằng");
  assert.equal(c1.right(Object.assign({}, q1, { o: ["x² − x − 6", "x² + x − 6", "x² − 6", "x² + 5x − 6"] })), "x² + x − 6", "bộ tính đa thức tìm đúng lựa chọn đúng");
  assert.throws(() => c1.right(Object.assign({}, q1, { o: ["x² − x − 6", "x² − 6", "x² + 5x − 6"] })), /đúng một lựa chọn/);
  const k = chiaDT(heSo("2x³ + x² − 13x + 6"), heSo("x + 3")); assert.ok(k.r.length === 1 && eq(k.r[0], F(0)) && dongNhat("(x + 3)(2x² − 5x + 2)", "2x³ + x² − 13x + 6"), "bộ chia đa thức");
  assert.ok(!sapGiam("x² − 7 + 3x") && sapGiam("−6x⁵ + 2x³ − 8x²") && bac("(2x³ − x + 1)(x² + 4)") === 5, "bộ đọc số mũ, bậc");
  assert.throws(() => dungTG(tgCanh("ABC", { AB: 2, BC: 3, CA: 6 }), "góc A là góc lớn nhất"), /bất đẳng thức tam giác/); }

/* ---------- không gần trùng câu của kho Toán lớp 6 và kho Toán 7 cuối kì I (lời giao việc; Rút ra N25, như tests/toan7-ck1.js): đề bài
   cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp
   hơn thì báo. Cặp từ tính cả số; bỏ cách hỏi chung của đề Toán (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "trong hình vẽ", "số đo góc", "dưới dạng", "giá trị của biểu thức",
    "kết quả của phép tính", "theo hệ số tỉ lệ", "hai đại lượng tỉ lệ thuận", "hai đại lượng tỉ lệ nghịch", "theo tính chất của dãy tỉ số bằng nhau", "sắp xếp theo luỹ thừa giảm của biến",
    "tam giác abc vuông tại a có", "tam giác abc cân tại a có"];
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (f) => BANKS.filter(f).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauCua((b) => b.file === "6-toan.js" || /^toan7-ck1-/.test(b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 6, Toán 7 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 6 hay kho Toán 7 cuối kì I");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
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
const khongDau = nhoChuoi((s_) => String(s_).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...Object.values(TEN_BAI), ...CHU_DE, ...CHUONG, "mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "trình bày lời giải", "khẳng định nào dưới đây đúng",
  "theo hệ số tỉ lệ", "hai đại lượng tỉ lệ thuận", "hai đại lượng tỉ lệ nghịch", "tỉ lệ thuận với", "tỉ lệ nghịch với", "theo tính chất của dãy tỉ số bằng nhau", "dãy tỉ số bằng nhau",
  "hệ số tỉ lệ", "hai tích chéo", "biểu thức số", "biểu thức đại số", "giá trị của biểu thức", "đa thức một biến", "hệ số cao nhất", "hệ số tự do", "sắp xếp theo luỹ thừa giảm của biến",
  "theo luỹ thừa giảm của biến", "nhóm các hạng tử cùng bậc", "hạng tử có bậc cao nhất", "bậc của đa thức", "là một nghiệm của", "đặt tính chia", "bậc của dư nhỏ hơn bậc của",
  "góc đối diện với cạnh", "cạnh đối diện với góc", "là góc lớn nhất", "là cạnh lớn nhất", "tổng ba góc của một tam giác bằng 180°", "đường vuông góc kẻ từ", "đường xiên kẻ từ",
  "khoảng cách từ", "chân đường vuông góc", "bất đẳng thức tam giác", "là độ dài ba cạnh của một tam giác", "độ dài ba cạnh", "đường trung tuyến", "đường phân giác", "trọng tâm",
  "giao điểm của ba đường phân giác", "cách đều ba cạnh", "cạnh huyền", "tam giác vuông tại", "tam giác cân tại", "nằm giữa", "vuông góc với",
  // cách nêu hình chuẩn của sách và mọi đề hình học (không phải câu văn riêng của sách)
  "tam giác ABC vuông tại A", "tam giác ABC cân tại A", "tam giác MNP vuông tại M"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s_, k) => { let t = " " + khongDau(s_) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-7-tap-2/.test(f)), "OnUp-Book có Toán 7 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s_) => chuoi(s_, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((nd) => chuoi(nd.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${nd.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của Toán 7 tập hai
  const trang = fs.readFileSync(SACH.find((f) => /toan-7-tap-2/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  const dfSo = {}; trang.forEach((p) => p.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chu(q).join(" ").replace(/\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 10 && ![100, 1000, 180, 90, 360, 60].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s_ = soRieng(q); return trang.map((p) => [p.ten, s_.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q.q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s_.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [];
  assert.deepEqual(soChung.filter((s_) => /: (.+) \(/.exec(s_)[1].split("; ").length >= 3 && !SO_XEM.includes(s_)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho Toán 7 cuối kì I cùng file ---------- */
{
  const laCuaMinh = (b) => b.id === POOL || DE.includes(b.id);
  const khac = BANKS.filter((b) => !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s_) => chuoi(s_, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; câu chấm tự động mỗi chủ đề: " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn.");
console.log("MATH OK");
