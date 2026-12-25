// Tính lại đáp án ngân hàng Toán 10 cuối năm (data/banks/10-toan.js): hai đề cố định toan10-ck2-de1, toan10-ck2-de2 và các câu riêng
// của đề ngẫu nhiên toan10-ck2-ngau-nhien (Phiên N10-ck2-toan; Toán 10 tập hai, Bài 15–27, trọng tâm Bài 23–27). Bộ đọc số hữu tỉ, hàm
// số, tập hợp, phương trình chứa căn, đường thẳng, đường tròn, conic, đồ thị trên lưới ô vuông chép từ tests/toan10-gk2.js. Mỗi câu khớp
// đúng một mục kiểm tra (theo chữ has trong đề bài), mục đó đọc số liệu trong đề rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa
// chọn thoả), đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Phần trọng tâm: số cách đếm bằng cách liệt kê (tích Descartes, tổ hợp, hoán vị; chữ số của mọi số trong khoảng), hệ số khai triển
// bằng đa thức hệ số hữu tỉ và bằng cách đếm các tích như sơ đồ hình cây, xác suất là phân số chính xác n(E)/n(Ω) trên không gian mẫu liệt
// kê bằng code; đọc lại hình: sơ đồ hình cây hai tầng (gốc, nhánh nối hai nút, nút tầng 2 thẳng cột, lá là các kết quả), bảng tổng số
// chấm khi gieo hai con xúc xắc (dòng đầu, cột đầu 1–6, mỗi ô đúng tổng), đồ thị hàm số bậc hai trên lưới (phần ôn). Phần ôn mang đúng
// tám chữ chủ đề của kho giữa kì II, không trùng đề bài, chuỗi 6 từ của đề bài, đáp án câu cùng chủ đề của kho đó.
// Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 13 chủ đề (13 câu Bài 23–27, 12 câu ôn; hai đề cố định đúng ma trận; rút thử, đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), chủ đề trọng tâm nào cũng có ít nhất 10 câu chấm tự động ngay trong kho này, câu tự
// luận chỉ ở ô Vận dụng rút 1 câu, đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất
// hay ngắn nhất ở không quá một phần ba, không ít hơn một phần sáu số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề, chữ trong hình
// vừa khung và không đè nhau, đề không dùng lại khai triển nhị thức của sách, dò lộ đáp án giữa mọi cặp câu, với lời dặn và với câu cùng
// chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung), đề bài không gần trùng câu của 9-toan.js, 12-toan.js, kho giữa kì II, và nếu có
// ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; đa thức sau “y =”, “f(x) =” không là hàm của
// ví dụ, bài tập trong sách Toán 10) và với câu của mọi kho khác.
// Chạy: node tests/toan10-ck2.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác; DO_GK2=1: chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho
// giữa kì II.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan10-ck2-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản); số thực (number) khi có căn không khai được ---------- */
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
const sqrt = (a) => { assert.ok(toNum(a) >= 0, "căn bậc hai của số âm"); if (isR(a)) { const p = isqrt(a.n), q = isqrt(a.d); if (p !== null && q !== null) return F(p, q); } return Math.sqrt(toNum(a)); };
const cmp = (a, b) => (isR(a) && isR(b) ? a.n * b.d - b.n * a.d : Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a))) ? 0 : toNum(a) - toNum(b));
const eq = (a, b) => cmp(a, b) === 0;
const isInt = (a) => isR(a) && a.d === 1;
// đọc một số viết như trong đề: "−3/7", "3", "1 800", "2,35"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
// "−∞", "+∞" hoặc số
const frVC = (s) => (s === "−∞" ? -Infinity : s === "+∞" ? Infinity : fr(s));
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// số thập phân viết kiểu Việt Nam ("−2,35", "2 695,5")
const fmtDec = (a, k) => {
  if (!isR(a)) { assert.ok(k !== undefined, "số thực cần ghi số chữ số"); a = F(Math.round(a * 10 ** k), 10 ** k); }
  let e = 0, d = a.d; while (d % 2 === 0) { d /= 2; e++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const places = k === undefined ? Math.max(e, e5) : k;
  const s = String(Math.abs(a.n) * (10 ** places / a.d)).padStart(places + 1, "0");
  return (a.n < 0 ? "−" : "") + thou(s.slice(0, s.length - places)) + (places ? "," + s.slice(s.length - places) : "");
};
// làm tròn x đến k chữ số sau dấu phẩy theo quy tắc của sách (chữ số bỏ đi ≥ 5 thì tăng); số ở sát ranh giới làm tròn thì báo lỗi
const lamTron = (x, k) => {
  const p = 10 ** k, t = Math.abs(toNum(x)) * p;
  if (!isR(x)) assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-4, "số ở sát ranh giới làm tròn: " + toNum(x));
  return Math.sign(toNum(x)) * Math.floor(t + 0.5 + 1e-9) / p;
};

/* ---------- bộ đọc biểu thức số (lựa chọn như "2√10", "√117", "9√2") ---------- */
function ev(src) {
  const s = String(src).replace(/[−–]/g, "-");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    const m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    if ("+-·/()√".includes(c)) { toks.push({ t: c }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v; if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")"); return v; } if (t.t === "√") return sqrt(atom()); throw new Error("không hiểu " + src); };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return neg(unary()); } return atom(); };
  const term = () => { let v = unary(); for (;;) { const t = peek(); if (t && (t.t === "·" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? mul(v, w) : div(v, w); } else if (t && (t.t === "n" || t.t === "(" || t.t === "√")) v = mul(v, atom()); else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? add(v, w) : sub(v, w); } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
}

/* ---------- đa thức (mảng hệ số hữu tỉ, chỉ số = bậc) và phân thức hữu tỉ { P, Q } ---------- */
const Z = () => F(0);
const pTrim = (p) => { p = p.slice(); while (p.length && p[p.length - 1].n === 0) p.pop(); return p; };
const pAdd = (p, q) => pTrim(Array.from({ length: Math.max(p.length, q.length) }, (_, i) => add(p[i] || Z(), q[i] || Z())));
const pScale = (p, c) => pTrim(p.map((a) => mul(a, c)));
const pSub = (p, q) => pAdd(p, pScale(q, F(-1)));
const pMul = (p, q) => { if (!p.length || !q.length) return []; const r = Array.from({ length: p.length + q.length - 1 }, Z); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] = add(r[i + j], mul(a, b)); })); return pTrim(r); };
const pEval = (p, x) => p.reduceRight((s, a) => add(mul(s, x), a), Z());
const pEvalF = (p, x) => p.reduceRight((s, a) => s * x + toNum(a), 0);
const pDer = (p) => pTrim(p.slice(1).map((a, i) => mul(a, F(i + 1))));
const pDivmod = (p, q) => {
  q = pTrim(q); assert.ok(q.length, "chia cho đa thức 0");
  let r = pTrim(p), k = [];
  while (r.length >= q.length) { const t = Array(r.length - q.length).fill(null).map(Z).concat([div(r[r.length - 1], q[q.length - 1])]); k = pAdd(k, t); r = pSub(r, pMul(t, q)); }
  return { k, r };
};
const pGcd = (p, q) => { p = pTrim(p); q = pTrim(q); while (q.length) { const r = pDivmod(p, q).r; p = q; q = r; } return p.length ? pScale(p, div(F(1), p[p.length - 1])) : p; };
const RF = (P, Q) => {
  Q = pTrim(Q || [F(1)]); P = pTrim(P); assert.ok(Q.length, "mẫu bằng 0");
  const g = pGcd(P, Q); if (g.length > 1) { P = pDivmod(P, g).k; Q = pDivmod(Q, g).k; }
  const c = div(F(1), Q[Q.length - 1]); return { P: pScale(P, c), Q: pScale(Q, c) };
};
const rfAdd = (a, b) => RF(pAdd(pMul(a.P, b.Q), pMul(b.P, a.Q)), pMul(a.Q, b.Q));
const rfNeg = (a) => RF(pScale(a.P, F(-1)), a.Q);
const rfSub = (a, b) => rfAdd(a, rfNeg(b));
const rfMul = (a, b) => RF(pMul(a.P, b.P), pMul(a.Q, b.Q));
const rfDiv = (a, b) => { assert.ok(b.P.length, "chia cho 0"); return RF(pMul(a.P, b.Q), pMul(a.Q, b.P)); };
const rfPow = (a, k) => { let v = RF([F(1)]); for (let i = 0; i < k; i++) v = rfMul(v, a); return v; };
const rfEq = (a, b) => !rfSub(a, b).P.length;
// đọc hàm số viết như trong đề: số, biến (mặc định x), chữ khác lấy giá trị trong vars, + − · /, ngoặc, ² ³ ⁴, nhân ngầm ("3x²", "x(48 − 2x)²")
function hs(src, bien, vars) {
  bien = bien || "x"; vars = vars || {};
  const s = String(src).replace(/[−–]/g, "-");
  const toks = []; let i = 0; const SUP = { "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    const m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: RF([fr(m[0])]) }); i += m[0].length; continue; }
    if (SUP[c]) { toks.push({ t: "^", k: SUP[c] }); i++; continue; }
    if ("+-·/()".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (c === bien) { toks.push({ t: "n", v: RF([F(0), F(1)]) }); i++; continue; }
    if (vars[c] !== undefined) { toks.push({ t: "n", v: RF([vars[c]]) }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0; const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v; if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); return v; } throw new Error("không hiểu " + src); };
  const power = () => { let v = atom(); while (peek() && peek().t === "^") v = rfPow(v, next().k); return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return rfNeg(unary()); } if (t && t.t === "+") { next(); return unary(); } return power(); };
  const term = () => { let v = unary(); for (;;) { const t = peek(); if (t && (t.t === "·" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? rfMul(v, w) : rfDiv(v, w); } else if (t && (t.t === "n" || t.t === "(")) v = rfMul(v, power()); else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? rfAdd(v, w) : rfSub(v, w); } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
}
const rfDer = (f) => RF(pSub(pMul(pDer(f.P), f.Q), pMul(f.P, pDer(f.Q))), pMul(f.Q, f.Q));
const rfEval = (f, x) => { const q = pEval(f.Q, x); assert.ok(q.n !== 0, "hàm số không xác định tại " + toNum(x)); return div(pEval(f.P, x), q); };
const rfEvalF = (f, x) => pEvalF(f.P, x) / pEvalF(f.Q, x);
const deg = (p) => pTrim(p).length - 1;
// nghiệm thực phân biệt của đa thức, đều phải là số hữu tỉ (câu được soạn với nghiệm hữu tỉ); đa thức còn lại không có nghiệm thực
const divisors = (n) => { n = Math.abs(n); const r = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { r.push(i); if (i * i !== n) r.push(n / i); } return r; };
const nghiem = (p) => nghiem0(p, true);
const nghiem0 = (p, chiHuuTi) => {
  p = pTrim(p); const out = [];
  for (;;) {
    if (p.length <= 1) break;
    if (p[0].n === 0) { if (!out.some((r) => eq(r, F(0)))) out.push(F(0)); p = p.slice(1); continue; }
    const L = p.reduce((l, a) => (l * a.d) / gcd(l, a.d), 1), c = p.map((a) => a.n * (L / a.d));
    let found = null;
    for (const s of divisors(c[0])) { for (const t of divisors(c[c.length - 1])) for (const sg of [1, -1]) { const r = F(sg * s, t); if (pEval(p, r).n === 0) { found = r; break; } } if (found) break; }
    if (!found) break;
    if (!out.some((r) => eq(r, found))) out.push(found);
    p = pDivmod(p, [neg(found), F(1)]).k;
  }
  // phần còn lại: không được có nghiệm thực (đổi dấu hoặc chạm 0)
  if (chiHuuTi && p.length > 1) {
    assert.ok(deg(p) % 2 === 0, "đa thức có nghiệm vô tỉ");
    const B = 1 + Math.max(...p.slice(0, -1).map((a) => Math.abs(toNum(a) / toNum(p[p.length - 1])))), s0 = Math.sign(pEvalF(p, 0));
    for (let x = -B; x <= B; x += B / 2000) assert.ok(Math.sign(pEvalF(p, x)) === s0 && Math.abs(pEvalF(p, x)) > 1e-9, "đa thức có nghiệm vô tỉ");
  }
  return out.sort((a, b) => cmp(a, b));
};
// số nghiệm thực phân biệt (cả nghiệm vô tỉ): nghiệm hữu tỉ, rồi đếm số lần đổi dấu của phần còn lại (nghiệm đơn)
const demNghiem = (p) => {
  p = pTrim(p); let k = 0;
  for (const r of nghiem0(p)) { k++; while (pEval(p, r).n === 0) p = pDivmod(p, [neg(r), F(1)]).k; }
  if (p.length > 1) {
    const B = 1 + Math.max(...p.slice(0, -1).map((a) => Math.abs(toNum(a) / toNum(p[p.length - 1])))), h = B / 4000;
    let prev = pEvalF(p, -B);
    for (let x = -B + h; x <= B + 1e-12; x += h) { const v = pEvalF(p, x); assert.ok(Math.abs(v) > 1e-12, "nghiệm vô tỉ trùng điểm lấy mẫu"); if (Math.sign(v) !== Math.sign(prev)) k++; prev = v; }
  }
  return k;
};
const lo = (f) => nghiem(f.Q); // chỗ hàm số không xác định
const diemTH = (f) => { const d = rfDer(f), h = lo(f); return nghiem(d.P).filter((x) => !h.some((y) => eq(x, y))); };
const giua = (a, b) => (a === -Infinity && b === Infinity ? F(0) : a === -Infinity ? sub(b, F(1)) : b === Infinity ? add(a, F(1)) : div(add(a, b), F(2)));
const dau = (f, x) => Math.sign(toNum(pEval(f.P, x))) * Math.sign(toNum(pEval(f.Q, x)));
// các khoảng đơn điệu: [{ a, b, s }] với s là dấu của đạo hàm
const bienThien = (f) => {
  const d = rfDer(f), mocs = [...lo(f), ...diemTH(f)].sort((a, b) => cmp(a, b)), ks = [-Infinity, ...mocs, Infinity];
  return ks.slice(1).map((b, i) => ({ a: ks[i], b, s: dau(d, giua(ks[i], b)) }));
};
const cucTri = (f) => {
  const k = bienThien(f), h = lo(f);
  return diemTH(f).map((x) => { const L = k.find((i) => i.b !== Infinity && eq(i.b, x)), R = k.find((i) => i.a !== -Infinity && eq(i.a, x)); return { x, loai: L.s > 0 && R.s < 0 ? "CĐ" : L.s < 0 && R.s > 0 ? "CT" : "", y: rfEval(f, x) }; }).filter((c) => c.loai && !h.some((y) => eq(y, c.x)));
};
const motCucTri = (f, loai) => { const c = cucTri(f).filter((c) => c.loai === loai); assert.equal(c.length, 1, "cần đúng một điểm " + loai); return c[0]; };
// hàm số đồng biến (s = 1) hay nghịch biến (s = −1) trên khoảng (a; b): đạo hàm cùng dấu s trên mọi khoảng con, không có chỗ không xác định
const donDieuTren = (f, a, b, s) => !lo(f).some((x) => (a === -Infinity || cmp(x, a) > 0) && (b === Infinity || cmp(x, b) < 0)) && bienThien(f).every((k) => {
  const lap = (a === -Infinity || k.b === Infinity || cmp(k.b, a) > 0) && (b === Infinity || k.a === -Infinity || cmp(k.a, b) < 0);
  return !lap || k.s === s;
});
const gtTrenDoan = (f, a, b) => {
  assert.ok(!lo(f).some((x) => cmp(x, a) >= 0 && cmp(x, b) <= 0), "hàm số không liên tục trên đoạn");
  const xs = [a, b, ...diemTH(f).filter((x) => cmp(x, a) > 0 && cmp(x, b) < 0)], ys = xs.map((x) => rfEval(f, x));
  return { max: ys.reduce((m, y) => (cmp(y, m) > 0 ? y : m)), min: ys.reduce((m, y) => (cmp(y, m) < 0 ? y : m)) };
};
const tiemCan = (f) => {
  const dP = deg(f.P), dQ = deg(f.Q), lc = (p) => p[p.length - 1];
  const r = { dung: lo(f), ngang: null, xien: null };
  if (dP < dQ) r.ngang = F(0); else if (dP === dQ) r.ngang = div(lc(f.P), lc(f.Q));
  else if (dP === dQ + 1) { const k = pDivmod(f.P, f.Q).k; r.xien = { m: k[1], c: k[0] || F(0) }; }
  return r;
};
// giới hạn khi x → ±∞ (s = ±1): số hữu tỉ hoặc ±Infinity
const gioiHanVC = (f, s) => {
  const t = tiemCan(f); if (t.ngang) return t.ngang;
  const dP = deg(f.P), dQ = deg(f.Q), lc = toNum(f.P[f.P.length - 1]) / toNum(f.Q[f.Q.length - 1]);
  return Math.sign(lc) * (s < 0 && (dP - dQ) % 2 ? -1 : 1) * Infinity;
};
// giới hạn một bên tại chỗ không xác định x0 (s = −1: bên trái, 1: bên phải)
const gioiHanLo = (f, x0, s) => dau(f, add(x0, F(s, 1000))) * Infinity;

/* ---------- vectơ toạ độ ---------- */
const vSub = (a, b) => a.map((x, i) => sub(x, b[i]));
const vAdd = (a, b) => a.map((x, i) => add(x, b[i]));
const vScale = (a, k) => a.map((x) => mul(x, k));
const vDot = (a, b) => a.reduce((s, x, i) => add(s, mul(x, b[i])), F(0));
const vEq = (a, b) => a.every((x, i) => eq(x, b[i]));
const vLen = (a) => sqrt(vDot(a, a));
const gocDo = (a, b) => (Math.acos(Math.max(-1, Math.min(1, toNum(vDot(a, b)) / (toNum(vLen(a)) * toNum(vLen(b)))))) * 180) / Math.PI;
const toaDo = (s) => { const m = /^\((.+); (.+); (.+)\)$/.exec(s.trim()); assert.ok(m, "không phải toạ độ: " + s); return [fr(m[1]), fr(m[2]), fr(m[3])]; };
const ten2 = (s) => s.match(/[A-Z][′₁₂]?/g);

/* ---------- hình: phần tử SVG ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r }; });
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const polygons = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => pts2(attrs(m[0]).points));
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), stroke: a.stroke || "" }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), b: a["font-weight"] === "700", it: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans; chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};

/* ---------- bảng biến thiên, bảng xét dấu ----------
   Ba đường kẻ dọc suốt bảng (viền trái, viền phải, đường ngăn cột tên); hàng x ghi các giá trị tăng dần; hàng dấu: "0" ngay dưới giá trị
   của x, "‖" là hai nét dọc ở hàng dấu và hàng giá trị, mỗi khoảng đúng một dấu "+" hoặc "−" ở giữa khoảng; hàng giá trị (bảng biến
   thiên): mỗi giá trị của x một giá trị của hàm số ngay dưới (chỗ "‖" hai giá trị hai bên), mỗi khoảng đúng một mũi tên (đường chéo,
   đầu nhọn ở cuối), mũi tên đi lên khi đạo hàm dương; giá trị ở đầu mũi tên đi lên nằm ở trên, ở cuối nằm ở dưới, và ngược lại. */
const docBBT = (svg, ten) => {
  const L = lines(svg), T = texts(svg), G = polygons(svg);
  const ngang = L.filter((l) => l.a[1] === l.b[1]), doc = L.filter((l) => l.a[0] === l.b[0]), cheo = L.filter((l) => l.a[0] !== l.b[0] && l.a[1] !== l.b[1]);
  const ys = [...new Set(ngang.map((l) => l.a[1]))].sort((a, b) => a - b);
  assert.ok(ys.length === 3 || ys.length === 4, ten + ": bảng cần 2 hoặc 3 hàng");
  const top = ys[0], bot = ys[ys.length - 1];
  const suot = doc.filter((l) => Math.min(l.a[1], l.b[1]) === top && Math.max(l.a[1], l.b[1]) === bot).map((l) => l.a[0]).sort((a, b) => a - b);
  assert.equal(suot.length, 3, ten + ": cần viền trái, viền phải và đường ngăn cột tên");
  const LW = suot[1];
  const nv = doc.filter((l) => Math.min(l.a[1], l.b[1]) === ys[1] && Math.max(l.a[1], l.b[1]) === bot).map((l) => l.a[0]).sort((a, b) => a - b);
  assert.equal(nv.length % 2, 0, ten + ": vạch ‖ phải gồm hai nét");
  const gaps = []; for (let i = 0; i < nv.length; i += 2) { assert.ok(Math.abs(nv[i + 1] - nv[i] - 4) < 0.3, ten + ": hai nét của ‖ cách nhau 4"); gaps.push((nv[i] + nv[i + 1]) / 2); }
  const hang = (t) => ys.findIndex((y, i) => i && t.at[1] > ys[i - 1] && t.at[1] < y) - 1;
  const tenHang = T.filter((t) => t.at[0] < LW).sort((a, b) => a.at[1] - b.at[1]).map((t) => t.t);
  assert.deepEqual(tenHang, ys.length === 4 ? ["x", "f′(x)", "f(x)"] : ["x", "f(x)"], ten + ": tên các hàng");
  const pts = T.filter((t) => t.at[0] > LW && hang(t) === 0).sort((a, b) => a.at[0] - b.at[0]).map((t) => ({ X: t.at[0], t: t.t, x: frVC(t.t) }));
  pts.forEach((p, i) => i && assert.ok(toNum(p.x) > toNum(pts[i - 1].x), ten + ": các giá trị của x phải tăng dần"));
  const dT = T.filter((t) => t.at[0] > LW && hang(t) === 1);
  const mark = pts.map((p) => { const z = dT.filter((t) => t.t === "0" && Math.abs(t.at[0] - p.X) < 0.6).length, g = gaps.filter((x) => Math.abs(x - p.X) < 0.6).length; assert.ok(z + g <= 1, ten + ": một điểm chỉ có một dấu"); return z ? "0" : g ? "‖" : ""; });
  assert.equal(gaps.length, mark.filter((m) => m === "‖").length, ten + ": vạch ‖ phải ở đúng một giá trị của x");
  const sg = pts.slice(1).map((p, i) => { const s = dT.filter((t) => (t.t === "+" || t.t === "−") && t.at[0] > pts[i].X && t.at[0] < p.X); assert.equal(s.length, 1, ten + ": mỗi khoảng một dấu"); assert.ok(Math.abs(s[0].at[0] - (pts[i].X + p.X) / 2) < 0.6, ten + ": dấu ở giữa khoảng"); return s[0].t === "+" ? 1 : -1; });
  assert.equal(dT.length, mark.filter((m) => m === "0").length + sg.length, ten + ": hàng dấu có chữ lạ");
  assert.ok(mark[0] === "" && mark[mark.length - 1] === "", ten + ": hai đầu bảng không có dấu");
  const r = { pts, mark, sg };
  if (ys.length === 4) {
    const vT = T.filter((t) => t.at[0] > LW && hang(t) === 2), giua_ = (ys[2] + ys[3]) / 2, tren = (t) => t.at[1] < giua_;
    const val = pts.map((p, i) => {
      if (mark[i] === "‖") { const l = vT.filter((t) => t.anchor === "end" && Math.abs(t.at[0] - (p.X - 7)) < 0.6), rr = vT.filter((t) => t.anchor === "start" && Math.abs(t.at[0] - (p.X + 7)) < 0.6); assert.ok(l.length === 1 && rr.length === 1, ten + ": chỗ ‖ cần hai giá trị hai bên"); return [l[0], rr[0]]; }
      const v = vT.filter((t) => t.anchor === "middle" && Math.abs(t.at[0] - p.X) < 0.6); assert.equal(v.length, 1, ten + ": mỗi giá trị của x một giá trị của hàm số"); return [v[0], v[0]];
    });
    assert.equal(vT.length, val.reduce((s, v) => s + (v[0] === v[1] ? 1 : 2), 0), ten + ": hàng giá trị có chữ lạ");
    sg.forEach((s, i) => {
      const ar = cheo.filter((l) => l.a[0] > pts[i].X - 8 && l.b[0] < pts[i + 1].X + 8 && l.a[0] > val[i][1].at[0] - 1);
      assert.equal(ar.length, 1, ten + ": mỗi khoảng một mũi tên");
      const tip = G.map((g) => g[0]).filter((q) => dist(q, ar[0].b) < 12 && q[0] > ar[0].b[0]);
      assert.equal(tip.length, 1, ten + ": mũi tên cần đầu nhọn ở cuối");
      const len = Math.hypot(...subv(tip[0], ar[0].a)), up = tip[0][1] < ar[0].a[1];
      assert.ok(Math.abs(cross(subv(ar[0].b, ar[0].a), subv(tip[0], ar[0].a))) / len < 0.5, ten + ": đầu mũi tên lệch");
      assert.equal(up, s > 0, ten + ": chiều mũi tên phải khớp dấu của đạo hàm");
      assert.ok(tren(val[i][1]) === !up && tren(val[i + 1][0]) === up, ten + ": giá trị ở đầu, cuối mũi tên đặt sai hàng");
    });
    r.val = val.map((v) => v.map((t) => t.t));
  }
  return r;
};
const nhanX = (x) => (x === -Infinity ? "−∞" : x === Infinity ? "+∞" : fmtSo(x));
const fmtSo = (x) => (isInt(x) ? (x.n < 0 ? "−" : "") + Math.abs(x.n) : (x.n < 0 ? "−" : "") + Math.abs(x.n) + "/" + x.d);
const khopGT = (s, v) => (v === Infinity || v === -Infinity ? s === nhanX(v) : !/∞/.test(s) && eq(fr(s), v));
// bảng biến thiên khớp hàm số f (trên ℝ, hoặc trên đoạn [a; b])
const khopBBT = (b, f, ten, doan) => {
  const d = rfDer(f), h = lo(f);
  let moc = [...h.map((x) => ({ x, k: "‖" })), ...diemTH(f).map((x) => ({ x, k: "0" }))].sort((u, v) => cmp(u.x, v.x));
  if (doan) moc = [{ x: doan[0], k: "" }, ...moc.filter((m) => cmp(m.x, doan[0]) > 0 && cmp(m.x, doan[1]) < 0), { x: doan[1], k: "" }];
  else moc = [{ x: -Infinity, k: "" }, ...moc, { x: Infinity, k: "" }];
  assert.deepEqual(b.pts.map((p) => p.t), moc.map((m) => nhanX(m.x)), ten + ": hàng x không khớp hàm số");
  assert.deepEqual(b.mark, moc.map((m) => m.k), ten + ": dấu 0, ‖ không khớp hàm số");
  b.sg.forEach((s, i) => assert.equal(s, dau(d, giua(moc[i].x, moc[i + 1].x)), ten + ": dấu của đạo hàm trên khoảng thứ " + (i + 1)));
  if (b.val) moc.forEach((m, i) => {
    const [l, r] = b.val[i];
    if (m.x === -Infinity || m.x === Infinity) assert.ok(khopGT(l, gioiHanVC(f, m.x > 0 ? 1 : -1)), ten + ": giới hạn tại " + nhanX(m.x));
    else if (m.k === "‖") assert.ok(khopGT(l, gioiHanLo(f, m.x, -1)) && khopGT(r, gioiHanLo(f, m.x, 1)), ten + ": giới hạn hai bên tại " + nhanX(m.x));
    else assert.ok(khopGT(l, rfEval(f, m.x)), ten + ": giá trị tại x = " + nhanX(m.x));
  });
};
// bảng xét dấu khớp đạo hàm g (cho dưới dạng phân thức)
const khopDau = (b, g, ten) => {
  const z = nghiem(g.P), moc = [-Infinity, ...z, Infinity];
  assert.deepEqual(b.pts.map((p) => p.t), moc.map(nhanX), ten + ": hàng x không khớp đạo hàm");
  assert.deepEqual(b.mark, moc.map((x, i) => (i && i < moc.length - 1 ? "0" : "")), ten + ": dấu 0 không khớp đạo hàm");
  b.sg.forEach((s, i) => assert.equal(s, dau(g, giua(moc[i], moc[i + 1])), ten + ": dấu trên khoảng thứ " + (i + 1)));
};
// các khoảng đọc từ bảng: [{ a, b, s }], chỗ ‖ ghi ở lo
const khoangBang = (b) => ({ k: b.sg.map((s, i) => ({ a: b.pts[i].x, b: b.pts[i + 1].x, s })), lo: b.pts.filter((p, i) => b.mark[i] === "‖").map((p) => p.x) });
const donDieuBang = (b, a, c, s) => { const { k, lo: l } = khoangBang(b); const lt = (u, v) => toNum(u) < toNum(v); return !l.some((x) => lt(a, x) && lt(x, c)) && k.every((i) => !(lt(i.a, c) && lt(a, i.b)) || i.s === s); };

/* ---------- đồ thị trên lưới ô vuông ----------
   Lưới: các đoạn màu line nét 1 cách đều u (px một đơn vị); trục: hai đoạn nét 1,5 nằm trên đường lưới; số ghi trên trục hoành ở
   đúng cột (số âm lệch trái 3 px; khi bị che thì dời 8 px hoặc lên trên trục), số trên trục tung ở đúng hàng (bên trái hoặc bên phải
   trục, có thể dời 9 px); đường cong: polyline màu acc; đường nét đứt: tiệm cận; chấm tròn: điểm đánh dấu. Trả về toạ độ toán học. */
const docDoThi = (svg, ten) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1);
  const gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const gy = [...new Set(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b);
  const u = gx[1] - gx[0];
  gx.forEach((x, i) => i && assert.ok(Math.abs(x - gx[i - 1] - u) < 0.15, ten + ": lưới không đều"));
  gy.forEach((y, i) => i && assert.ok(Math.abs(y - gy[i - 1] - u) < 0.15, ten + ": lưới không phải ô vuông"));
  const truc = L.filter((l) => l.w === 1.5 && !l.dash && !l.stroke), ngang = truc.filter((l) => l.a[1] === l.b[1]), doc = truc.filter((l) => l.a[0] === l.b[0]);
  assert.ok(ngang.length === 1 && doc.length === 1, ten + ": cần đúng một trục hoành và một trục tung");
  const X0 = doc[0].a[0], Y0 = ngang[0].a[1];
  assert.ok(gx.some((x) => Math.abs(x - X0) < 0.15) && gy.some((y) => Math.abs(y - Y0) < 0.15), ten + ": trục không nằm trên đường lưới");
  const toM = (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u];
  const xr = [Math.round(toM([gx[0], 0])[0]), Math.round(toM([gx[gx.length - 1], 0])[0])], yr = [Math.round(toM([0, gy[gy.length - 1]])[1]), Math.round(toM([0, gy[0]])[1])];
  const so = texts(svg).filter((t) => /^−?\d+$/.test(t.t)), tx = [], ty = [];
  so.forEach((t) => {
    const v = +t.t.replace("−", "-");
    const okX = t.anchor === "middle" && [0, 8, -8].some((d) => Math.abs(t.at[0] - (X0 + v * u - (v < 0 ? 3 : 0) + d)) < 0.6) && [16, -6].some((d) => Math.abs(t.at[1] - (Y0 + d)) < 0.6);
    const okY = [0, 9, -9].some((d) => Math.abs(t.at[1] - (Y0 - v * u + 4.5 + d)) < 0.6) && ((t.anchor === "end" && Math.abs(t.at[0] - (X0 - 5)) < 0.6) || (t.anchor === "start" && Math.abs(t.at[0] - (X0 + 5)) < 0.6));
    assert.ok(okX || okY, ten + ": số " + t.t + " không đứng đúng chỗ trên trục");
    (okX ? tx : ty).push(v);
  });
  assert.ok(tx.length >= 3 && ty.length >= 3, ten + ": mỗi trục cần ghi ít nhất ba số");
  const tcd = [], tcn = [], tcx = [];
  L.filter((l) => l.dash).forEach((l) => { const a = toM(l.a), b = toM(l.b); if (Math.abs(a[0] - b[0]) < 1e-6) tcd.push(a[0]); else if (Math.abs(a[1] - b[1]) < 1e-6) tcn.push(a[1]); else { const m = (b[1] - a[1]) / (b[0] - a[0]); tcx.push([m, a[1] - m * a[0]]); } });
  const cong = polylines(svg).filter((p) => p.stroke === "acc");
  assert.ok(cong.length >= 1, ten + ": không có đường cong");
  // số ghi trên trục không bị đường cong, đường nét đứt đè
  so.forEach((t) => { const [x0, y0, x1, y1] = hopChu(t), trong = (z) => z[0] > x0 + 0.5 && z[0] < x1 - 0.5 && z[1] > y0 + 0.5 && z[1] < y1 - 0.5;
    cong.forEach((p) => p.p.forEach((q, i) => { if (i) for (let k = 0; k <= 10; k++) assert.ok(!trong([p.p[i - 1][0] + (q[0] - p.p[i - 1][0]) * k / 10, p.p[i - 1][1] + (q[1] - p.p[i - 1][1]) * k / 10]), ten + ": đường cong đè lên số " + t.t); }));
    L.filter((l) => l.dash).forEach((l) => { for (let k = 0; k <= 60; k++) assert.ok(!trong([l.a[0] + (l.b[0] - l.a[0]) * k / 60, l.a[1] + (l.b[1] - l.a[1]) * k / 60]), ten + ": đường nét đứt đè lên số " + t.t); }); });
  return { u, xr, yr, curves: cong.map((p) => p.p.map(toM)), tcd, tcn, tcx, dots: circles(svg).filter((c) => c.r <= 4).map((c) => toM(c.c)) };
};
// mọi điểm của đường cong thuộc đồ thị hàm số f (sai lệch dưới 0,02 đơn vị) và đồ thị được vẽ đủ trong khung (trên đoạn doan nếu có)
const khopDoThi = (g, f, doan) => {
  const fF = (x) => rfEvalF(f, x), d = 0.15 / g.u; // toạ độ trong hình làm tròn 0,1 px: ở chỗ dốc, so cả hai điểm cách x một chút
  if (!g.curves.every((c) => c.every(([x, y]) => Math.abs(fF(x) - y) < 0.02 || (fF(x - d) - y) * (fF(x + d) - y) <= 0))) return false;
  const [a, b] = doan ? doan.map(toNum) : g.xr;
  for (let x = a; x <= b + 1e-9; x += 0.05) {
    const y = fF(x); if (!Number.isFinite(y) || y < g.yr[0] + 0.05 || y > g.yr[1] - 0.05) continue;
    if (!g.curves.some((c) => c.some((p, i) => i && Math.min(p[0], c[i - 1][0]) - 1e-9 <= x && x <= Math.max(p[0], c[i - 1][0]) + 1e-9))) return false;
  }
  return true;
};
// đường nét đứt đúng các tiệm cận của f (trong khung)
const khopTiemCan = (g, f, ten) => {
  const t = tiemCan(f), xs = t.dung.map(toNum).filter((x) => x > g.xr[0] && x < g.xr[1]);
  assert.deepEqual(g.tcd.map((x) => Math.round(x * 1000) / 1000).sort(), xs.sort(), ten + ": tiệm cận đứng vẽ sai");
  assert.deepEqual(g.tcn.map((y) => Math.round(y * 1000) / 1000), t.ngang ? [toNum(t.ngang)] : [], ten + ": tiệm cận ngang vẽ sai");
  assert.deepEqual(g.tcx.map(([m, c]) => [Math.round(m * 1000) / 1000, Math.round(c * 1000) / 1000]), t.xien ? [[toNum(t.xien.m), toNum(t.xien.c)]] : [], ten + ": tiệm cận xiên vẽ sai");
};
// đa thức bậc ba khớp đường cong nhất (bình phương tối thiểu), để thấy hình xác định đúng một hàm bậc ba
const bacBa = (g) => {
  const P = g.curves.flat(), A = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => P.reduce((s, [x]) => s + x ** (i + j), 0))), y = [0, 1, 2, 3].map((i) => P.reduce((s, [x, yy]) => s + yy * x ** i, 0));
  for (let i = 0; i < 4; i++) { for (let k = i + 1; k < 4; k++) { const r = A[k][i] / A[i][i]; for (let j = i; j < 4; j++) A[k][j] -= r * A[i][j]; y[k] -= r * y[i]; } }
  const c = [0, 0, 0, 0]; for (let i = 3; i >= 0; i--) { let s = y[i]; for (let j = i + 1; j < 4; j++) s -= A[i][j] * c[j]; c[i] = s / A[i][i]; }
  return c;
};


/* ---------- Toán 10: số, lựa chọn ---------- */
const gan = (a, b) => Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a)), Math.abs(toNum(b)));
// lựa chọn duy nhất thoả f (đọc từng lựa chọn bằng re)
const theo = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); return k && f(k); }); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng: " + JSON.stringify(q.o)); return m[0]; };
// lựa chọn là số hay biểu thức số ("3", "18/13", "3√10", "9/√10") bằng v
const theoSo = (q, v) => theo(q, /^(.+)$/, (k) => { let x; try { x = ev(k[1]); } catch (e) { return false; } return gan(x, v); });
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return fr(m[1]); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
const SO_CHU = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, bảy: 7, tám: 8, chín: 9, mười: 10 };
const daThuc0 = (s, vars) => { const f = hs(s, "x", vars); assert.equal(deg(f.Q), 0, "không phải đa thức: " + s); return pScale(f.P, div(F(1), f.Q[0])); };
const daThuc = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return daThuc0(m[1]); };
const dinhX = (P) => div(neg(P[1] || F(0)), mul(F(2), P[2]));
const dinhY = (P) => pEval(P, dinhX(P));
// hai đa thức tỉ lệ (cùng một phương trình sau khi nhân một số khác 0)
const tiLe = (p, q) => { p = pTrim(p); q = pTrim(q); return p.length === q.length && p.length > 0 && p.every((a, i) => eq(mul(a, q[q.length - 1]), mul(q[i], p[p.length - 1]))); };

/* ---------- hàm số có căn, tính bằng số thực: + − · /, nhân ngầm, ², ³; √ áp cho số hoặc nhóm ngay sau.
   Trả về x → số, NaN khi lấy căn của số âm hay chia cho 0 (tập xác định thử bằng số). ---------- */
function hsR(src, bien) {
  bien = bien || "x";
  const s = String(src).replace(/[−–]/g, "-"), toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    const m = /^\d+(?:,\d+)?/.exec(rest);
    if (m) { const v = toNum(fr(m[0])); toks.push({ t: "n", f: () => v }); i += m[0].length; continue; }
    if (c === "²" || c === "³") { toks.push({ t: "^", k: c === "²" ? 2 : 3 }); i++; continue; }
    if ("+-·/()√".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (c === bien) { toks.push({ t: "n", f: (x) => x }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0; const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src);
    if (t.t === "n") return t.f;
    if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); return v; }
    if (t.t === "√") { const a = power(); return (x) => { const v = a(x); return v < -1e-12 ? NaN : Math.sqrt(Math.max(0, v)); }; }
    throw new Error("không hiểu " + src); };
  const power = () => { let v = atom(); while (peek() && peek().t === "^") { const k = next().k, b = v; v = (x) => b(x) ** k; } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); const a = unary(); return (x) => -a(x); } return power(); };
  const term = () => { let v = unary(); for (;;) { const t = peek();
    if (t && (t.t === "·" || t.t === "/")) { next(); const w = unary(), a = v; v = t.t === "·" ? (x) => a(x) * w(x) : (x) => { const d = w(x); return Math.abs(d) < 1e-12 ? NaN : a(x) / d; }; }
    else if (t && (t.t === "n" || t.t === "(" || t.t === "√")) { const w = power(), a = v; v = (x) => a(x) * w(x); }
    else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(), a = v; v = op === "+" ? (x) => a(x) + w(x) : (x) => a(x) - w(x); } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
}
// hàm số đồng biến (s = 1) hay nghịch biến (s = −1) trên khoảng (a; b), thử bằng số trên 400 điểm (khoảng vô hạn: lấy đoạn dài 80)
const donDieuSo = (f, a, b, s) => {
  const A = a === -Infinity ? (b === Infinity ? -40 : toNum(b) - 80) : toNum(a), B = b === Infinity ? A + 80 : toNum(b);
  let prev = null;
  for (let k = 1; k < 400; k++) { const y = f(A + (B - A) * k / 400); if (!Number.isFinite(y)) return false; if (prev !== null && !((y - prev) * s > 1e-12)) return false; prev = y; }
  return true;
};

/* ---------- tập hợp số thực viết như trong đề: "[3; +∞) \ {5}", "(−∞; −3) ∪ (5; +∞)", "ℝ", "∅", "{0; 8; 12; 25}", "S = {10/3}" ---------- */
const tap = (s) => {
  s = String(s).replace(/^[SD] = /, "").trim();
  let bo = [];
  const k = s.split(" \\ ");
  if (k.length === 2) { s = k[0]; const m = /^\{(.+)\}$/.exec(k[1]); assert.ok(m, "không đọc được tập " + k[1]); bo = m[1].split("; ").map(fr); }
  const iv = [], pts = [];
  if (s === "ℝ") iv.push({ a: -Infinity, b: Infinity, ca: false, cb: false });
  else if (s !== "∅") s.split(" ∪ ").forEach((p) => {
    let m = /^\{(.+)\}$/.exec(p);
    if (m) { m[1].split("; ").forEach((x) => pts.push(fr(x))); return; }
    m = /^([[(])(.+); (.+)([\])])$/.exec(p); assert.ok(m, "không đọc được tập " + p);
    iv.push({ a: frVC(m[2]), b: frVC(m[3]), ca: m[1] === "[", cb: m[4] === "]" });
  });
  return { iv, pts, bo };
};
const lt = (u, v) => (u === -Infinity ? v !== -Infinity : v === Infinity ? u !== Infinity : u === Infinity || v === -Infinity ? false : cmp(u, v) < 0);
const thuoc = (T, x) => !T.bo.some((b) => eq(b, x)) && (T.pts.some((p) => eq(p, x)) || T.iv.some((i) => (lt(i.a, x) || (i.ca && eq(i.a, x))) && (lt(x, i.b) || (i.cb && eq(i.b, x)))));
const mocTap = (T) => [...T.iv.flatMap((i) => [i.a, i.b]).filter((x) => x !== Infinity && x !== -Infinity), ...T.pts, ...T.bo];
// f (số hữu tỉ → đúng/sai) và tập T như nhau: thử tại mọi mốc (của T và moc), điểm giữa hai mốc liền nhau, hai bên ngoài cùng
const thuTap = (f, T, moc) => {
  const M = [...mocTap(T), ...(moc || [])].sort(cmp).filter((x, i, a) => !i || !eq(x, a[i - 1]));
  const thu = M.length ? [...M, sub(M[0], F(1)), add(M[M.length - 1], F(1)), ...M.slice(1).map((x, i) => div(add(x, M[i]), F(2)))] : [F(0)];
  return thu.every((x) => f(x) === thuoc(T, x));
};
// tập xác định của hàm số có căn: thử tại các mốc của lựa chọn và trên lưới dày (bước 0,01 từ −30 đến 30)
const xacDinh = (f) => (x) => Number.isFinite(f(toNum(x)));
const dungTXD = (f, T) => { if (!thuTap(xacDinh(f), T)) return false; for (let k = -3000; k <= 3000; k++) { const x = F(k, 100); if (xacDinh(f)(x) !== thuoc(T, x)) return false; } return true; };
const txd = (q, re) => { const f = hsR(re.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => { let T; try { T = tap(k[1]); } catch (e) { return false; } return dungTXD(f, T); }); };
// bất phương trình bậc hai "đa thức op 0"
const SS = { "<": (v) => v < 0, "≤": (v) => v <= 0, ">": (v) => v > 0, "≥": (v) => v >= 0 };
const bpt = (s) => { const m = /^(.+) ([<>≤≥]) 0$/.exec(String(s).trim()); assert.ok(m, "không đọc được bất phương trình " + s); return { P: daThuc0(m[1]), op: m[2] }; };
const datBPT = (b) => (x) => SS[b.op](Math.sign(pEval(b.P, x).n));
const tapBPT = (q, re) => { const b = bpt(re.exec(q.q)[1]), z = nghiem(b.P); return theo(q, /^(.+)$/, (k) => thuTap(datBPT(b), tap(k[1]), z)); };
// số nghiệm nguyên của bất phương trình có tập nghiệm bị chặn
const demNguyen = (P, op) => { const z = nghiem(P), d = datBPT({ P, op }); assert.ok(z.length && !d(sub(z[0], F(1000))) && !d(add(z[z.length - 1], F(1000))), "tập nghiệm phải bị chặn");
  let k = 0; for (let x = Math.floor(toNum(z[0])) - 1; x <= Math.ceil(toNum(z[z.length - 1])) + 1; x++) if (d(F(x))) k++; return k; };
// "10 < x < 20", "x < 10 hoặc x > 20", "x > 20"
const tapBDT = (s) => { let m;
  if ((m = /^(.+) < x < (.+)$/.exec(s))) return tap("(" + m[1] + "; " + m[2] + ")");
  if ((m = /^x < (.+) hoặc x > (.+)$/.exec(s))) return tap("(−∞; " + m[1] + ") ∪ (" + m[2] + "; +∞)");
  if ((m = /^x > (.+)$/.exec(s))) return tap("(" + m[1] + "; +∞)");
  if ((m = /^x < (.+)$/.exec(s))) return tap("(−∞; " + m[1] + ")");
  throw new Error("không đọc được " + s); };
// mệnh đề về tam thức bậc hai f(x) (đa thức P)
const menhDeTT = (s, P) => { let m; const v = (x) => Math.sign(pEval(P, x).n), z = nghiem(P);
  const dau = (o) => (x) => (o === ">" ? v(x) > 0 : v(x) < 0), nua = (o, a) => tap(o === ">" ? "(" + a + "; +∞)" : "(−∞; " + a + ")");
  const moi = (T, f) => thuTap((x) => !thuoc(T, x) || f(x), tap("ℝ"), [...z, ...mocTap(T)]);
  if ((m = /^f\(x\) ([<>]) 0 với mọi x ∈ ℝ$/.exec(s))) return moi(tap("ℝ"), dau(m[1]));
  if ((m = /^f\(x\) ([<>]) 0 với mọi x ≠ (.+)$/.exec(s))) { const a = fr(m[2]); return moi(tap("ℝ \\ {" + m[2] + "}"), dau(m[1])) && v(a) === 0; }
  if ((m = /^f\(x\) ([<>]) 0 khi và chỉ khi x ([<>]) (.+)$/.exec(s))) return thuTap(dau(m[1]), nua(m[2], m[3]), z);
  if ((m = /^f\(x\) ([<>]) 0 (?:khi|với mọi) x ([<>]) (.+)$/.exec(s))) return moi(nua(m[2], m[3]), dau(m[1]));
  if ((m = /^f\(x\) ([<>]) 0 với mọi x thuộc khoảng (\(.+\))$/.exec(s))) return moi(tap(m[2]), dau(m[1]));
  if (/^f\(x\)(?: = 0)? có hai nghiệm phân biệt$/.test(s)) return z.length === 2;
  if ((m = /^Bất phương trình f\(x\) ([<>≤≥]) 0 có đúng (\S+) nghiệm nguyên$/.exec(s))) return demNguyen(P, m[1]) === SO_CHU[m[2]];
  throw new Error("không hiểu mệnh đề: " + s); };

/* ---------- phương trình chứa căn "√(A) = √(B)" hoặc "√(A) = B": bình phương hai vế (đa thức P), nghiệm hữu tỉ, thử lại ---------- */
const canPT = (s, vars) => {
  s = String(s).trim(); let m = /^√\((.+)\) = √\((.+)\)$/.exec(s), A, B, P, hop;
  if (m) { A = hs(m[1], "x", vars); B = hs(m[2], "x", vars); P = rfSub(A, B).P; hop = (x) => toNum(rfEval(A, x)) >= 0 && toNum(rfEval(B, x)) >= 0; }
  else { m = /^√\((.+)\) = (.+)$/.exec(s); assert.ok(m, "không đọc được phương trình chứa căn: " + s); A = hs(m[1], "x", vars); B = hs(m[2], "x", vars); P = rfSub(A, rfMul(B, B)).P; hop = (x) => toNum(rfEval(B, x)) >= 0 && toNum(rfEval(A, x)) >= 0; }
  assert.ok(deg(A.Q) === 0 && deg(B.Q) === 0 && pTrim(P).length > 1, "phương trình lạ: " + s);
  const r = nghiem(P); return { P, ung: r, nghiem: r.filter(hop) };
};
const menhDeCan = (s, e) => { let m;
  if ((m = /^Bình phương hai vế rồi thu gọn, ta được (.+) = 0$/.exec(s))) return tiLe(daThuc0(m[1]), e.P);
  if ((m = /^x = (.+) thoả mãn phương trình đã cho$/.exec(s))) return e.nghiem.some((x) => eq(x, fr(m[1])));
  if ((m = /^Phương trình đã cho có (hai nghiệm phân biệt|đúng một nghiệm)$/.exec(s))) return e.nghiem.length === (m[1] === "đúng một nghiệm" ? 1 : 2);
  if ((m = /^Tổng các nghiệm của phương trình đã cho bằng (.+)$/.exec(s))) return eq(e.nghiem.reduce((a, b) => add(a, b), F(0)), fr(m[1]));
  throw new Error("không hiểu mệnh đề: " + s); };

/* ---------- đa thức hai biến x, y (đường thẳng, đường tròn, conic): { "i,j": hệ số hữu tỉ } ---------- */
const p2Cong = (a, b, s) => { const r = Object.assign({}, a); Object.entries(b).forEach(([k, v]) => { r[k] = add(r[k] || F(0), s < 0 ? neg(v) : v); if (r[k].n === 0) delete r[k]; }); return r; };
const p2Nhan = (a, b) => { const r = {}; Object.entries(a).forEach(([k1, v1]) => Object.entries(b).forEach(([k2, v2]) => { const [i1, j1] = k1.split(",").map(Number), [i2, j2] = k2.split(",").map(Number), k = i1 + i2 + "," + (j1 + j2); r[k] = add(r[k] || F(0), mul(v1, v2)); if (r[k].n === 0) delete r[k]; })); return r; };
const p2Hang = (c) => (c.n === 0 ? {} : { "0,0": c });
function pt2(src, vars) {
  vars = vars || {};
  const s = String(src).replace(/[−–]/g, "-"), toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    const m = /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: p2Hang(fr(m[0])) }); i += m[0].length; continue; }
    if (c === "²") { toks.push({ t: "^" }); i++; continue; }
    if ("+-·/()".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (c === "x") { toks.push({ t: "n", v: { "1,0": F(1) } }); i++; continue; }
    if (c === "y") { toks.push({ t: "n", v: { "0,1": F(1) } }); i++; continue; }
    if (vars[c] !== undefined) { toks.push({ t: "n", v: p2Hang(vars[c]) }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0; const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v; if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")"); return v; } throw new Error("không hiểu " + src); };
  const power = () => { let v = atom(); while (peek() && peek().t === "^") { next(); v = p2Nhan(v, v); } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return p2Cong({}, unary(), -1); } return power(); };
  const term = () => { let v = unary(); for (;;) { const t = peek();
    if (t && t.t === "·") { next(); v = p2Nhan(v, unary()); }
    else if (t && t.t === "/") { next(); const w = unary(), k = Object.keys(w); assert.ok(k.length === 1 && k[0] === "0,0", "chỉ chia cho số: " + src); v = p2Nhan(v, p2Hang(div(F(1), w["0,0"]))); }
    else if (t && (t.t === "n" || t.t === "(")) v = p2Nhan(v, power());
    else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t; v = p2Cong(v, term(), op === "+" ? 1 : -1); } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
}
const ptDT2 = (s, vars) => { const m = /^(.+) = (.+)$/.exec(String(s).trim()); assert.ok(m, "không phải phương trình: " + s); return p2Cong(pt2(m[1], vars), pt2(m[2], vars), -1); };
const h2 = (P, i, j) => P[i + "," + j] || F(0);
const p2Eval = (P, X) => Object.entries(P).reduce((s, [k, v]) => { const [i, j] = k.split(",").map(Number); return add(s, mul(v, mul(pw(X[0], i), pw(X[1], j)))); }, F(0));
const p2EvalF = (P, x, y) => Object.entries(P).reduce((s, [k, v]) => { const [i, j] = k.split(",").map(Number); return s + toNum(v) * x ** i * y ** j; }, 0);
// đường thẳng [a, b, c] (ax + by + c = 0) từ phương trình tổng quát "…= 0" hoặc tham số "{x = x₀ + at; y = y₀ + bt}"
const dtTS = (s) => { const m = /^\{x = (.+); y = (.+)\}$/.exec(String(s).trim()); assert.ok(m, "không phải phương trình tham số: " + s); const X = daThuc0(m[1].replace(/t/g, "x")), Y = daThuc0(m[2].replace(/t/g, "x")); assert.ok(X.length <= 2 && Y.length <= 2); return { M: [X[0] || F(0), Y[0] || F(0)], u: [X[1] || F(0), Y[1] || F(0)] }; };
const dt = (s, vars) => { s = String(s).trim();
  if (s[0] === "{") { const { M, u } = dtTS(s); return [u[1], neg(u[0]), neg(sub(mul(u[1], M[0]), mul(u[0], M[1])))]; }
  const P = ptDT2(s, vars); assert.ok(Object.keys(P).every((k) => ["1,0", "0,1", "0,0"].includes(k)) && (P["1,0"] || P["0,1"]), "không phải đường thẳng: " + s); return [h2(P, 1, 0), h2(P, 0, 1), h2(P, 0, 0)]; };
const vec = (s) => { const m = /\((.+); (.+)\)$/.exec(String(s).trim()); assert.ok(m, "không phải toạ độ: " + s); return [fr(m[1]), fr(m[2])]; };
const khongVec = (u) => u[0].n === 0 && u[1].n === 0;
const cungPhuong = (u, v) => !khongVec(u) && !khongVec(v) && eq(mul(u[0], v[1]), mul(u[1], v[0]));
const trungDT = (d, e) => eq(mul(d[0], e[1]), mul(d[1], e[0])) && eq(mul(d[0], e[2]), mul(d[2], e[0])) && eq(mul(d[1], e[2]), mul(d[2], e[1]));
const thuocDT = (P, d) => add(add(mul(d[0], P[0]), mul(d[1], P[1])), d[2]).n === 0;
const viTriDT = (d, e) => (trungDT(d, e) ? "Trùng nhau" : cungPhuong([d[0], d[1]], [e[0], e[1]]) ? "Song song" : add(mul(d[0], e[0]), mul(d[1], e[1])).n === 0 ? "Vuông góc" : "Cắt nhau nhưng không vuông góc");
const kcDT = (P, d) => { const t = add(add(mul(d[0], P[0]), mul(d[1], P[1])), d[2]), r = sqrt(add(mul(d[0], d[0]), mul(d[1], d[1]))), tt = t.n < 0 ? neg(t) : t; return isR(r) ? div(tt, r) : toNum(tt) / r; };
const gocDT = (d, e) => Math.acos(Math.min(1, Math.abs(toNum(add(mul(d[0], e[0]), mul(d[1], e[1])))) / Math.sqrt(toNum(add(mul(d[0], d[0]), mul(d[1], d[1]))) * toNum(add(mul(e[0], e[0]), mul(e[1], e[1])))))) * 180 / Math.PI;
const giaoDT = (d, e) => { const D = sub(mul(d[0], e[1]), mul(d[1], e[0])); assert.ok(D.n !== 0, "hai đường thẳng không cắt nhau"); return [div(sub(mul(d[1], e[2]), mul(d[2], e[1])), D), div(sub(mul(d[2], e[0]), mul(d[0], e[2])), D)]; };
const quaDiem = (n, M) => [n[0], n[1], neg(add(mul(n[0], M[0]), mul(n[1], M[1])))]; // đường thẳng qua M có vectơ pháp tuyến n
const v2 = (re, q) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return vec(m[1]); };
// mệnh đề về hai đường thẳng (đúng/sai 4 ý); c: tên → đường thẳng hay điểm
const menhDeDT = (s, c) => { let m;
  if ((m = /^(\S+) (vuông góc|song song) với (\S+)$/.exec(s))) return viTriDT(c[m[1]], c[m[3]]) === (m[2] === "vuông góc" ? "Vuông góc" : "Song song");
  if ((m = /^(\S+) và (\S+) cắt nhau tại điểm [A-Z]?(\(.+\))$/.exec(s))) { if (cungPhuong(c[m[1]], c[m[2]])) return false; const I = giaoDT(c[m[1]], c[m[2]]), P = vec(m[3]); return eq(I[0], P[0]) && eq(I[1], P[1]); }
  if ((m = /^Khoảng cách từ (?:gốc toạ độ )?(\S+) đến (\S+) bằng (.+)$/.exec(s))) return gan(kcDT(c[m[1]], c[m[2]]), ev(m[3]));
  if ((m = /^Góc giữa (\S+) và (\S+) bằng (\d+)°$/.exec(s))) return Math.abs(gocDT(c[m[1]], c[m[2]]) - +m[3]) < 1e-9;
  throw new Error("không hiểu mệnh đề: " + s); };
// đường tròn: tâm I, R² (dạng (x − a)² + (y − b)² = R² hay x² + y² − 2ax − 2by + c = 0)
const tron = (s) => { const P = ptDT2(s), A = h2(P, 2, 0);
  assert.ok(A.n !== 0 && eq(h2(P, 0, 2), A) && Object.keys(P).every((k) => ["2,0", "0,2", "1,0", "0,1", "0,0"].includes(k)), "không phải dạng phương trình đường tròn: " + s);
  const I = [div(neg(h2(P, 1, 0)), mul(F(2), A)), div(neg(h2(P, 0, 1)), mul(F(2), A))];
  return { P, I, R2: sub(add(mul(I[0], I[0]), mul(I[1], I[1])), div(h2(P, 0, 0), A)) }; };
const tiepTuyen = (C, M) => { assert.equal(p2Eval(C.P, M).n, 0, "điểm không thuộc đường tròn"); return quaDiem(vSub(M, C.I), M); };
const menhDeTron = (s, C, M) => { let m;
  if ((m = /^Tâm của \(C\) là điểm I(\(.+\))$/.exec(s))) { const I = vec(m[1]); return eq(I[0], C.I[0]) && eq(I[1], C.I[1]); }
  if ((m = /^Bán kính của \(C\) bằng (.+)$/.exec(s))) return gan(toNum(ev(m[1])) ** 2, C.R2);
  if (s === "Điểm M thuộc (C)") return p2Eval(C.P, M).n === 0;
  if ((m = /^Tiếp tuyến của \(C\) tại M có phương trình (.+)$/.exec(s))) return trungDT(dt(m[1]), tiepTuyen(C, M));
  throw new Error("không hiểu mệnh đề: " + s); };
// elip, hypebol (phương trình chính tắc x²/a² ± y²/b² = 1), parabol (y² = 2px)
const conic = (s) => { const P = ptDT2(s), A = h2(P, 2, 0), B = h2(P, 0, 2), D = h2(P, 1, 0), E = h2(P, 0, 1), C = h2(P, 0, 0);
  if (Object.keys(P).some((k) => !["2,0", "0,2", "1,0", "0,1", "0,0"].includes(k))) return { loai: "khác", P };
  if (A.n !== 0 && B.n !== 0 && D.n === 0 && E.n === 0 && C.n !== 0) { const a2 = div(neg(C), A), b2 = div(neg(C), B);
    if (a2.n > 0 && b2.n > 0) return cmp(a2, b2) > 0 ? { loai: "elip", P, a2, b2, c2: sub(a2, b2) } : { loai: "khác", P };
    if (a2.n > 0 && b2.n < 0) return { loai: "hypebol", P, a2, b2: neg(b2), c2: sub(a2, b2) };
    return { loai: "khác", P }; }
  if (A.n === 0 && B.n !== 0 && E.n === 0 && C.n === 0 && D.n !== 0) { const p = div(neg(D), mul(F(2), B)); if (p.n > 0) return { loai: "parabol", P, p }; }
  return { loai: "khác", P }; };
const menhDeConic = (s, K) => { let m; const c = sqrt(K.c2), a = sqrt(K.a2);
  if ((m = /^Hai tiêu điểm của \([EH]\) là (?:F₁)?(\(.+\)) và (?:F₂)?(\(.+\))$/.exec(s))) { const u = vec(m[1]), v = vec(m[2]); return u[1].n === 0 && v[1].n === 0 && gan(u[0], -toNum(c)) && gan(v[0], c); }
  if ((m = /^Tiêu cự của \([EH]\) bằng (.+)$/.exec(s))) return gan(ev(m[1]), 2 * toNum(c));
  if ((m = /^Với mọi điểm M thuộc \(H\), \|MF₁ − MF₂\| = (.+)$/.exec(s))) return K.loai === "hypebol" && gan(ev(m[1]), 2 * toNum(a));
  if ((m = /^Với mọi điểm M thuộc \(E\), MF₁ \+ MF₂ = (.+)$/.exec(s))) return K.loai === "elip" && gan(ev(m[1]), 2 * toNum(a));
  if ((m = /^Điểm (\(.+\)) thuộc \([EH]\)$/.exec(s))) return p2Eval(K.P, vec(m[1])).n === 0;
  throw new Error("không hiểu mệnh đề: " + s); };

/* ---------- hình trên lưới ô vuông của Toán 10 (đọc bằng docDoThi như tests/toan12-ck1.js) ---------- */
// toạ độ toán học của một điểm ảnh (như docDoThi)
const heToaDo = (svg) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1), gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const truc = L.filter((l) => l.w === 1.5 && !l.dash && !l.stroke), X0 = truc.find((l) => l.a[0] === l.b[0]).a[0], Y0 = truc.find((l) => l.a[1] === l.b[1]).a[1], u = gx[1] - gx[0];
  return (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u];
};
// điểm có nhãn (chữ đậm A, B, I, M, F₁, F₂… cạnh một chấm tròn) → toạ độ toán học; nguyen: toạ độ phải là số nguyên
const nhanHinh = (svg, ten) => { const toM = heToaDo(svg), ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z][₁₂]?$/.test(t.t)).forEach((t) => {
    const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0];
    assert.ok(p && dist(p.c, t.at) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], ten + ": hai nhãn " + t.t);
    o[t.t] = toM(p.c).map((v) => { const r = Math.round(v); assert.ok(Math.abs(v - r) < 0.01, ten + ": điểm " + t.t + " không có toạ độ nguyên"); return F(r); });
  });
  assert.equal(ch.length, Object.keys(o).length, ten + ": mỗi chấm tròn một nhãn");
  return o; };
// khoảng cách từ p đến đoạn ab
const khoangDoan = (p, a, b) => { const v = subv(b, a), w = subv(p, a), L2 = v[0] ** 2 + v[1] ** 2, t = L2 ? Math.max(0, Math.min(1, (v[0] * w[0] + v[1] * w[1]) / L2)) : 0; return dist(p, [a[0] + t * v[0], a[1] + t * v[1]]); };
// mọi điểm của các đường cong thoả P(x, y) = 0 (lệch dưới 0,02 đơn vị theo pháp tuyến) và đường cong vẽ đủ: mọi điểm mẫu của tập P = 0
// (lấy theo tham số, mau) nằm trong khung thì cách đường đã vẽ dưới 0,05 đơn vị
const khopCong = (g, P, mau, ten) => {
  const f = (x, y) => p2EvalF(P, x, y), n = (x, y) => Math.hypot((f(x + 1e-6, y) - f(x - 1e-6, y)) / 2e-6, (f(x, y + 1e-6) - f(x, y - 1e-6)) / 2e-6);
  g.curves.forEach((c) => c.forEach(([x, y]) => assert.ok(Math.abs(f(x, y)) / n(x, y) < 0.02, ten + ": điểm (" + x.toFixed(2) + "; " + y.toFixed(2) + ") của đường cong không thoả phương trình")));
  mau.forEach(([x, y]) => { if (x < g.xr[0] + 0.05 || x > g.xr[1] - 0.05 || y < g.yr[0] + 0.05 || y > g.yr[1] - 0.05) return;
    assert.ok(g.curves.some((c) => c.some((p, i) => i && khoangDoan([x, y], c[i - 1], p) < 0.05)), ten + ": thiếu một phần đường cong gần (" + x.toFixed(2) + "; " + y.toFixed(2) + ")"); });
};
const mauTS = (P, a, b) => Array.from({ length: 601 }, (_, i) => P(a + (b - a) * i / 600));
// đồ thị là một đường gấp khúc trên đoạn [a; b] (doan ghi trong đề): các đỉnh có toạ độ nguyên, hoành độ tăng dần
const gapKhuc = (q, doan) => { const g = doc(q, docDoThi, "hình"); assert.equal(g.curves.length, 1, "đồ thị là một đường gấp khúc");
  const v = g.curves[0].map((p) => p.map((x) => { const r = Math.round(x); assert.ok(Math.abs(x - r) < 0.01, "đỉnh của đường gấp khúc có toạ độ nguyên"); return F(r); }));
  v.forEach((p, i) => i && assert.ok(cmp(p[0], v[i - 1][0]) > 0, "hoành độ các đỉnh tăng dần"));
  const T = tap(doan); assert.ok(eq(v[0][0], T.iv[0].a) && eq(v[v.length - 1][0], T.iv[0].b), "đồ thị vẽ đúng trên " + doan); return v; };
// hàm số cho bằng đường gấp khúc đồng biến (s = 1), nghịch biến (s = −1) trên khoảng (a; b)
const donDieuGK = (v, a, b, s) => !lt(a, v[0][0]) && !lt(v[v.length - 1][0], b) && v.slice(1).every((p, i) => !(lt(v[i][0], b) && lt(a, p[0])) || Math.sign(toNum(sub(p[1], v[i][1]))) === s);
// hàm số bậc hai vẽ trên lưới: tìm hệ số bằng bình phương tối thiểu, làm tròn đến 1/4, rồi khớp mọi điểm và vẽ đủ (khopDoThi)
const bacHaiHinh = (g, ten) => {
  const P = g.curves.flat(), A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => P.reduce((s, [x]) => s + x ** (i + j), 0))), y = [0, 1, 2].map((i) => P.reduce((s, [x, yy]) => s + yy * x ** i, 0));
  for (let i = 0; i < 3; i++) for (let k = i + 1; k < 3; k++) { const r = A[k][i] / A[i][i]; for (let j = i; j < 3; j++) A[k][j] -= r * A[i][j]; y[k] -= r * y[i]; }
  const c = [0, 0, 0]; for (let i = 2; i >= 0; i--) { let s = y[i]; for (let j = i + 1; j < 3; j++) s -= A[i][j] * c[j]; c[i] = s / A[i][i]; }
  const h = c.map((v) => F(Math.round(v * 4), 4));
  assert.ok(h[2].n !== 0 && khopDoThi(g, RF(h)), ten + ": đường cong không phải đồ thị của một hàm số bậc hai");
  return h;
};
const menhDePB = (s, P) => { let m;
  if ((m = /^a ([<>]) 0$/.exec(s))) return m[1] === ">" ? P[2].n > 0 : P[2].n < 0;
  if ((m = /^c = (.+)$/.exec(s))) return eq(P[0], fr(m[1]));
  if ((m = /^Đỉnh của parabol là điểm \((.+); (.+)\)$/.exec(s))) return eq(dinhX(P), fr(m[1])) && eq(dinhY(P), fr(m[2]));
  if ((m = /^Hàm số (đồng|nghịch) biến trên khoảng \((.+); (.+)\)$/.exec(s))) return donDieuTren(RF(P), frVC(m[2]), frVC(m[3]), m[1] === "đồng" ? 1 : -1);
  throw new Error("không hiểu mệnh đề: " + s); };
const menhDeR = (s, f) => { let m;
  if ((m = /^Tập xác định của hàm số là (.+)$/.exec(s))) return dungTXD(f, tap(m[1]));
  if ((m = /^f\((.+)\) = (.+)$/.exec(s))) return gan(f(toNum(fr(m[1]))), fr(m[2]));
  if ((m = /^Điểm \((.+); (.+)\) thuộc đồ thị của hàm số$/.exec(s))) return gan(f(toNum(fr(m[1]))), fr(m[2]));
  if ((m = /^Hàm số (đồng|nghịch) biến trên khoảng \((.+); (.+)\)$/.exec(s))) return donDieuSo(f, frVC(m[2]), frVC(m[3]), m[1] === "đồng" ? 1 : -1);
  throw new Error("không hiểu mệnh đề: " + s); };
// đường thẳng đi qua hai điểm có nhãn A, B
const hinhDT = (svg, ten) => { const g = docDoThi(svg, ten), D = nhanHinh(svg, ten); assert.deepEqual(Object.keys(D).sort(), ["A", "B"], ten + ": nhãn A, B");
  const u = vSub(D.B, D.A), d = quaDiem([u[1], neg(u[0])], D.A), P = { "1,0": d[0], "0,1": d[1], "0,0": d[2] };
  Object.keys(P).forEach((k) => P[k].n === 0 && delete P[k]);
  khopCong(g, P, mauTS((t) => [toNum(D.A[0]) + t * toNum(u[0]), toNum(D.A[1]) + t * toNum(u[1])], -20, 20), ten); return D; };
// đường tròn tâm I (nhãn) đi qua A (nhãn)
const hinhTron = (svg, ten) => { const g = docDoThi(svg, ten), D = nhanHinh(svg, ten); assert.deepEqual(Object.keys(D).sort(), ["A", "I"], ten + ": nhãn I, A");
  const R2 = vDot(vSub(D.A, D.I), vSub(D.A, D.I)), C = tron("(x − " + fmtSo(D.I[0]) + ")² + (y − " + fmtSo(D.I[1]) + ")² = " + fmtSo(R2)), R = Math.sqrt(toNum(R2));
  khopCong(g, C.P, mauTS((t) => [toNum(D.I[0]) + R * Math.cos(t), toNum(D.I[1]) + R * Math.sin(t)], 0, 2 * Math.PI), ten); return D; };
// elip, hypebol, parabol (phương trình src); tiêu điểm F₁, F₂ (nhãn) đúng chỗ; điểm M (nhãn) thuộc đường cong
const hinhConic = (svg, src, ten) => { const g = docDoThi(svg, ten), D = nhanHinh(svg, ten), K = conic(src); let mau;
  if (K.loai === "elip") { const a = Math.sqrt(toNum(K.a2)), b = Math.sqrt(toNum(K.b2)); mau = mauTS((t) => [a * Math.cos(t), b * Math.sin(t)], 0, 2 * Math.PI); }
  else if (K.loai === "hypebol") { const a = Math.sqrt(toNum(K.a2)), b = Math.sqrt(toNum(K.b2)); mau = [1, -1].flatMap((s) => mauTS((t) => [s * a * Math.cosh(t), b * Math.sinh(t)], -3, 3)); }
  else { assert.equal(K.loai, "parabol", ten + ": đường cong lạ"); const p = toNum(K.p); mau = mauTS((t) => [t * t / (2 * p), t], -20, 20); }
  khopCong(g, K.P, mau, ten);
  if (D["F₁"] || D["F₂"]) { const c = sqrt(K.c2); assert.ok(isR(c), ten + ": tiêu điểm có hoành độ nguyên"); assert.ok(eq(D["F₁"][0], neg(c)) && eq(D["F₂"][0], c) && D["F₁"][1].n === 0 && D["F₂"][1].n === 0, ten + ": hai tiêu điểm đặt sai chỗ"); }
  if (D.M) assert.equal(p2Eval(K.P, D.M).n, 0, ten + ": điểm M không thuộc đường cong");
  return D; };


/* ---------- Toán 10 cuối năm: đếm, tổ hợp, xác suất (Bài 23–27) ----------
   Mọi số đếm tính lại bằng cách liệt kê (tích Descartes, tổ hợp, hoán vị) khi không quá lớn; xác suất là phân số chính xác
   n(E)/n(Ω) trên không gian mẫu liệt kê bằng code. */
const giaiThua = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const Ank = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
const Cnk = (n, k) => Ank(n, k) / giaiThua(k);
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const tich = (...ds) => ds.reduce((acc, d) => acc.flatMap((a) => d.map((x) => a.concat([x]))), [[]]);
const toHop = (arr, k) => { const r = []; const f = (i, cur) => { if (cur.length === k) { r.push(cur.slice()); return; } for (let j = i; j < arr.length; j++) { cur.push(arr[j]); f(j + 1, cur); cur.pop(); } }; f(0, []); return r; };
const hoanVi = (arr) => (arr.length <= 1 ? [arr.slice()] : arr.flatMap((x, i) => hoanVi(arr.slice(0, i).concat(arr.slice(i + 1))).map((p) => [x].concat(p))));
// đếm hoán vị thoả f mà không giữ cả danh sách (thuật toán Heap)
const demHoanVi = (arr, f) => { const a = arr.slice(), c = new Array(a.length).fill(0); let dem = f(a) ? 1 : 0, tong = 1, i = 0;
  while (i < a.length) { if (c[i] < i) { const j = i % 2 ? c[i] : 0; [a[j], a[i]] = [a[i], a[j]]; tong++; if (f(a)) dem++; c[i]++; i = 0; } else { c[i] = 0; i++; } }
  return { dem, tong }; };
const xs = (omega, E) => F(omega.filter(E).length, omega.length);
const chuSo = (n) => String(n).split("").map(Number);
const SUB = "₀₁₂₃₄₅₆₇₈₉", SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const soSub = (s) => +[...s].map((c) => SUB.indexOf(c)).join("");
const soSup = (s) => +[...s].map((c) => SUPS.indexOf(c)).join("");
// biểu thức đếm viết như trong đề: "C₈⁴", "A₉³", "P₅", "5!", "4⁸", "2 · 5! · 4!", "3 125"
const soDem = (src) => {
  let s = String(src);
  s = s.replace(/([CA])([₀-₉]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, k, n, r) => String((k === "C" ? Cnk : Ank)(soSub(n), soSup(r))));
  s = s.replace(/P([₀-₉]+)/g, (m, n) => String(giaiThua(soSub(n))));
  s = s.replace(/(\d+)!/g, (m, n) => String(giaiThua(+n)));
  s = s.replace(/(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, a, b) => String((+a) ** soSup(b)));
  return ev(s);
};
const theoDem = (q, v) => theo(q, /^(.+)$/, (k) => { let x; try { x = soDem(k[1]); } catch (e) { return false; } return gan(x, v); });
const theoPS = (q, v) => theo(q, /^(.+)$/, (k) => { let x; try { x = fr(k[1]); } catch (e) { return false; } return eq(x, v); });
const cungTap = (a, b) => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));
const soTrongDe = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1).map((s) => toNum(fr(s))); };

/* ---------- sơ đồ hình cây hai tầng (gốc là chấm tròn; nút là chữ; nhánh là đoạn thẳng nối mép phải nút cha với mép trái nút con;
   hai chữ đậm ở trên là tên hai công đoạn). Trả về { cong: [tên công đoạn 1, tên công đoạn 2], la: [[nút tầng 1, nút tầng 2], …] } ---------- */
const docCay = (svg, ten) => {
  const T = texts(svg), dam = T.filter((t) => t.b), nut = T.filter((t) => !t.b), goc = circles(svg);
  assert.equal(goc.length, 1, ten + ": sơ đồ có đúng một gốc");
  assert.equal(dam.length, 2, ten + ": hai tên công đoạn ở trên");
  const traiNut = (t) => [t.at[0] - 4, t.at[1] - 0.25 * t.fs], phaiNut = (t) => [t.at[0] + rong(t) + 8, t.at[1] - 0.25 * t.fs];
  const ganNhat = (p, ds, f) => { const r = ds.map((t) => ({ t, d: dist(p, f(t)) })).sort((a, b) => a.d - b.d)[0]; return r && r.d < 2 ? r.t : null; };
  const L = lines(svg); const con = new Map(); let tang1 = [];
  L.forEach((l) => {
    const tuGoc = dist(l.a, [goc[0].c[0] + goc[0].r, goc[0].c[1]]) < 2 || dist(l.a, goc[0].c) < 4;
    const cha = tuGoc ? "gốc" : ganNhat(l.a, nut, phaiNut), c = ganNhat(l.b, nut, traiNut);
    assert.ok(cha && c, ten + ": nhánh không nối hai nút (" + l.a + " → " + l.b + ")");
    if (cha === "gốc") tang1.push(c); else { if (!con.has(cha)) con.set(cha, []); con.get(cha).push(c); }
  });
  tang1 = tang1.sort((a, b) => a.at[1] - b.at[1]);
  assert.ok(tang1.length >= 2, ten + ": tầng 1 cần ít nhất hai nút");
  const dung = new Set(tang1); con.forEach((cs, cha) => { assert.ok(dung.has(cha), ten + ": nhánh tầng 2 phải đi ra từ một nút tầng 1"); cs.forEach((c) => { assert.ok(!dung.has(c), ten + ": nút có hai cha"); dung.add(c); }); });
  assert.equal(dung.size, nut.length, ten + ": nút nào cũng nằm trên một nhánh");
  // nút tầng 2 thẳng cột, tên công đoạn đứng trên cột của tầng mình
  const x2 = [...con.values()].flat().map((t) => t.at[0]);
  assert.ok(x2.every((x) => x === x2[0]) && tang1.every((t) => t.at[0] === tang1[0].at[0]), ten + ": mỗi tầng một cột");
  const tenCD = dam.sort((a, b) => a.at[0] - b.at[0]);
  assert.ok(tenCD[0].at[0] < x2[0] && tenCD[1].at[0] > tang1[0].at[0], ten + ": tên công đoạn đặt sai cột");
  const la = tang1.flatMap((a) => { const cs = (con.get(a) || []).sort((u, v) => u.at[1] - v.at[1]); assert.ok(cs.length >= 1, ten + ": nút tầng 1 không có nhánh"); return cs.map((b) => [a.t, b.t]); });
  return { cong: tenCD.map((t) => t.t), la };
};
// bảng tổng số chấm khi gieo hai con xúc xắc: dòng đầu (chữ đậm) là số chấm con thứ hai, cột đầu (chữ đậm) là số chấm con thứ nhất,
// mỗi ô (chữ thường, nằm đúng hàng và cột) ghi tổng; trả về danh sách 36 ô { i, j, v }
const docXucXac = (svg, ten) => {
  const T = texts(svg).filter((t) => /^\d+$/.test(t.t)), dam = T.filter((t) => t.b), thuong = T.filter((t) => !t.b);
  const yDau = Math.min(...dam.map((t) => t.at[1])), xDau = Math.min(...dam.map((t) => t.at[0]));
  const cot = dam.filter((t) => t.at[1] === yDau).sort((a, b) => a.at[0] - b.at[0]), hang = dam.filter((t) => t.at[0] === xDau).sort((a, b) => a.at[1] - b.at[1]);
  assert.deepEqual(cot.map((t) => +t.t), [1, 2, 3, 4, 5, 6], ten + ": dòng đầu ghi 1 đến 6");
  assert.deepEqual(hang.map((t) => +t.t), [1, 2, 3, 4, 5, 6], ten + ": cột đầu ghi 1 đến 6");
  const o = thuong.map((t) => { const j = cot.findIndex((c) => Math.abs(c.at[0] - t.at[0]) < 0.5), i = hang.findIndex((h) => Math.abs(h.at[1] - t.at[1]) < 0.5);
    assert.ok(i >= 0 && j >= 0, ten + ": số " + t.t + " không nằm đúng hàng, cột"); return { i: i + 1, j: j + 1, v: +t.t }; });
  assert.equal(o.length, 36, ten + ": bảng cần đủ 36 ô");
  assert.equal(new Set(o.map((c) => c.i + "," + c.j)).size, 36, ten + ": hai số cùng một ô");
  o.forEach((c) => assert.equal(c.v, c.i + c.j, ten + ": ô (" + c.i + "; " + c.j + ") ghi sai tổng"));
  assert.ok(/Dòng đầu: số chấm của con thứ hai/.test(svg) && /Cột đầu: số chấm của con thứ nhất/.test(svg), ten + ": thiếu chú thích dòng đầu, cột đầu");
  return o;
};

/* ---------- mệnh đề của câu đúng/sai 4 ý ---------- */
// tam thức bậc hai: thêm các dạng “≥”, “có đúng một nghiệm”, “vô nghiệm” vào menhDeTT
const menhDeTT2 = (s, P) => { let m; const v = (x) => Math.sign(pEval(P, x).n), z = nghiem(P), thu = [...z, ...z.map((x) => add(x, F(1, 7))), ...z.map((x) => sub(x, F(1, 7))), F(-1000), F(1000), F(0)];
  if ((m = /^f\(x\) ([≥≤]) 0 với mọi x ∈ ℝ$/.exec(s))) return z.length <= 1 && thu.every((x) => (m[1] === "≥" ? v(x) >= 0 : v(x) <= 0));
  if ((m = /^Bất phương trình f\(x\) ([<>≤≥]) 0 có đúng một nghiệm$/.exec(s))) { const d = datBPT({ P, op: m[1] }), n = thu.filter(d); return n.length >= 1 && n.every((x) => eq(x, n[0])) && (m[1] === "≤" || m[1] === "≥") && z.length === 1; }
  if ((m = /^Bất phương trình f\(x\) ([<>≤≥]) 0 vô nghiệm$/.exec(s))) return !thu.some(datBPT({ P, op: m[1] }));
  if ((m = /^f\(x\) nhận giá trị (dương|âm) với mọi x ∈ ℝ$/.exec(s))) return menhDeTT("f(x) " + (m[1] === "dương" ? ">" : "<") + " 0 với mọi x ∈ ℝ", P);
  if ((m = /^Chỉ có một số thực x thoả mãn f\(x\) ([<>≤≥]) 0$/.exec(s))) return menhDeTT2("Bất phương trình f(x) " + m[1] + " 0 có đúng một nghiệm", P);
  if ((m = /^Có đúng (\S+) số nguyên x thoả mãn f\(x\) ([<>≤≥]) 0$/.exec(s))) return demNguyen(P, m[2]) === SO_CHU[m[1]];
  return menhDeTT(s, P); };
// đường tròn: thêm “Điểm A(…) thuộc (C)”, “Đường thẳng y = k cắt (C) tại hai điểm phân biệt”
const menhDeTron2 = (s, C) => { let m;
  if ((m = /^Điểm [A-Z](\(.+\)) thuộc \(C\)$/.exec(s))) return p2Eval(C.P, vec(m[1])).n === 0;
  if ((m = /^Đường thẳng (.+) cắt \(C\) tại hai điểm phân biệt$/.exec(s))) { const d = dt(m[1].replace(/^y = (.+)$/, "y − $1 = 0")); return toNum(kcDT(C.I, d)) ** 2 < toNum(C.R2) - 1e-12; }
  return menhDeTron(s, C); };
// phương trình chứa căn: thêm “Nghiệm của phương trình đã cho là một số âm/dương”
const menhDeCan2 = (s, e) => { let m;
  if ((m = /^Nghiệm của phương trình đã cho là một số (âm|dương)$/.exec(s))) return e.nghiem.length === 1 && (m[1] === "âm" ? e.nghiem[0].n < 0 : e.nghiem[0].n > 0);
  return menhDeCan(s, e); };
// khai triển: “Khai triển có 5 số hạng”, “a₄ = 16”
const menhDeKT = (s, P) => { let m;
  if ((m = /^Khai triển có (\d+) số hạng$/.exec(s))) return P.filter((a) => a.n !== 0).length === +m[1];
  if ((m = /^a([₀-₉]) = (.+)$/.exec(s))) return eq(P[soSub(m[1])] || F(0), fr(m[2]));
  throw new Error("không hiểu mệnh đề: " + s); };
// số đoạn thẳng, đa giác có đỉnh là các điểm trên đường tròn (không có ba điểm nào thẳng hàng)
const menhDeDinh = (s, n) => { const m = /^Có (\d+) (đoạn thẳng|tam giác|tứ giác|ngũ giác) có (hai đầu mút|ba đỉnh|bốn đỉnh|năm đỉnh) là (hai|ba|bốn|năm) trong (\d+) điểm đó$/.exec(s);
  assert.ok(m, "không hiểu mệnh đề: " + s); const k = { "đoạn thẳng": 2, "tam giác": 3, "tứ giác": 4, "ngũ giác": 5 }[m[2]];
  assert.equal(SO_CHU[m[4]], k); assert.equal({ "hai đầu mút": 2, "ba đỉnh": 3, "bốn đỉnh": 4, "năm đỉnh": 5 }[m[3]], k); assert.equal(+m[5], n);
  return toHop(day(1, n), k).length === +m[1]; };
// xếp ba bạn vào ba ghế kê thành hàng ngang (liệt kê các hoán vị)
const menhDeBaBan = (s, ten, Om) => { let m; const P = (f) => xs(Om, f), vt = (p, a) => p.indexOf(a);
  if ((m = /^Không gian mẫu có (\d+) phần tử$/.exec(s))) return Om.length === +m[1];
  if ((m = /^Biến cố “(\S+) ngồi ở ghế giữa” có (\d+) kết quả thuận lợi$/.exec(s))) return Om.filter((p) => p[1] === m[1]).length === +m[2];
  if ((m = /^Xác suất để (\S+) và (\S+) ngồi cạnh nhau bằng (.+)$/.exec(s))) return eq(P((p) => Math.abs(vt(p, m[1]) - vt(p, m[2])) === 1), fr(m[3]));
  if ((m = /^Xác suất để (\S+) không ngồi ở ghế đầu bên trái bằng (.+)$/.exec(s))) return eq(P((p) => p[0] !== m[1]), fr(m[2]));
  throw new Error("không hiểu mệnh đề: " + s); };
// chọn phương tiện rồi chọn buổi tham quan: không gian mẫu là các lá của sơ đồ hình cây (lá = [phương tiện, buổi])
const menhDeThamQuan = (s, la) => { let m; const P = (f) => xs(la, f), la_ = (x) => x.toLowerCase();
  if ((m = /^Không gian mẫu có (\d+) phần tử$/.exec(s))) return la.length === +m[1];
  if ((m = /^Xác suất để \S+ đi (.+) và tham quan buổi (\S+) bằng (.+)$/.exec(s))) return eq(P((l) => la_(l[0]) === m[1] && la_(l[1]) === m[2]), fr(m[3]));
  if ((m = /^Xác suất để \S+ đi (.+) bằng (.+)$/.exec(s))) return eq(P((l) => la_(l[0]) === m[1]), fr(m[2]));
  if ((m = /^Xác suất để \S+ tham quan buổi (\S+) bằng (.+)$/.exec(s))) return eq(P((l) => la_(l[1]) === m[1]), fr(m[2]));
  throw new Error("không hiểu mệnh đề: " + s); };
// biến cố về số chấm của một con xúc xắc viết bằng lời
const bienCoXX = (s) => { let m; s = s.replace(/^“|”$/g, "");
  if ((m = /^Số chấm xuất hiện lớn hơn (\d)$/.exec(s))) return day(1, 6).filter((x) => x > +m[1]);
  if ((m = /^Số chấm xuất hiện lớn hơn hoặc bằng (\d)$/.exec(s))) return day(1, 6).filter((x) => x >= +m[1]);
  if ((m = /^Số chấm xuất hiện nhỏ hơn (\d)$/.exec(s))) return day(1, 6).filter((x) => x < +m[1]);
  if ((m = /^Số chấm xuất hiện không vượt quá (\d)$/.exec(s))) return day(1, 6).filter((x) => x <= +m[1]);
  if ((m = /^Số chấm xuất hiện là (\d) hoặc (\d)$/.exec(s))) return [+m[1], +m[2]];
  throw new Error("không hiểu biến cố: " + s); };
// đơn thức của khai triển (a + b)ⁿ: "6a²b²" → { h: 6, a: 2, b: 2 }
const donThuc = (s) => { const m = /^(\d*)(?:a([²³⁴⁵]?))?(?:b([²³⁴⁵]?))?$/.exec(s); assert.ok(m && s, "không đọc được đơn thức " + s);
  const mu = (x, co) => (co ? (x ? soSup(x) : 1) : 0); return { h: m[1] ? +m[1] : 1, a: mu(m[2], s.includes("a")), b: mu(m[3], s.includes("b")) }; };
// các khai triển nhị thức trong ví dụ, luyện tập, bài tập của sách Toán 10 tập hai (Bài 25, Bài tập cuối chương VIII, Bài tập ôn tập
// cuối năm; đọc ở OnUp-Book): đề của kho này không dùng lại
const NHI_THUC_SACH = ["(2x + 1)⁴", "(x − 2)⁴", "(x + 3)⁵", "(3x − 2)⁵", "(x − 3)⁴", "(3x − 2y)⁴", "(x + 5)⁴", "(x − 5)⁴", "(x − 2y)⁵", "(3x − 1)⁵",
  "(3 + √2)⁵", "(3 − √2)⁵", "(1 + 0,05)⁴", "(1 + 0,02)⁵", "(1 + 0,015)⁵", "(2x + 3)⁵", "(3x − 4)⁵", "(2 + 3x)", "(2x − 1)"];

/* ---------- kiểm tra từng câu ---------- */
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const CHECKS = [
  // Bài 15. Hàm số
  { has: "Tập xác định của hàm số y = (x + 1)/(x² − 4) là", right: (q) => txd(q, /hàm số y = (.+) là$/) },
  { has: "Một bồn chứa đang có 300 lít nước", right: (q) => { const [V0, r] = soTrongDe(q, /đang có (\d+) lít nước\..*lưu lượng (\d+) lít mỗi phút/);
    return theo(q, /^V\(t\) = (.+)$/, (k) => { const f = hs(k[1], "t"); return [0, 1, 7, 12].every((t) => eq(rfEval(f, F(t)), F(V0 + r * t))); }); } },
  { has: "Điểm nào dưới đây thuộc đồ thị của hàm số y = √(5 − x) + 1?", right: (q) => { const f = hsR(/hàm số y = (.+)\?$/.exec(q.q)[1]);
    return theo(q, /^\((.+); (.+)\)$/, (k) => { const y = f(toNum(fr(k[1]))); return Number.isFinite(y) && gan(y, fr(k[2])); }); } },
  // Bài 16. Hàm số bậc hai
  { has: "Hàm số y = −2x² + 6x + 1 đạt giá trị lớn nhất tại", right: (q) => { const P = daThuc(q, /^Hàm số y = (.+) đạt giá trị lớn nhất/); assert.ok(P[2].n < 0);
    return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), dinhX(P))); } },
  { has: "khoảng cách giữa hai xe nhỏ nhất", right: (q) => { const [v1, D, v2] = soTrongDe(q, /vận tốc (\d+) km\/h; cùng lúc đó, xe B ở cách O (\d+) km về phía nam và chạy thẳng về O với vận tốc (\d+) km\/h/);
    // d²(t) = (v1·t)² + (D − v2·t)², t (giờ) từ 0 đến lúc xe B tới O; tìm t nhỏ nhất bằng đa thức bậc hai rồi thử trên lưới
    const P = [F(D * D), F(-2 * D * v2), F(v1 * v1 + v2 * v2)], t = dinhX(P); assert.ok(cmp(t, F(0)) > 0 && cmp(t, F(D, v2)) < 0, "lúc gần nhau nhất phải trước khi xe B tới O");
    for (let k = 0; k <= 1000; k++) { const s = (D / v2) * k / 1000; assert.ok(toNum(pEval(P, t)) <= (v1 * s) ** 2 + (D - v2 * s) ** 2 + 1e-9); }
    return mul(t, F(60)); } },
  { has: "Trục đối xứng của parabol này là đường thẳng", right: (q) => { const P = bacHaiHinh(doc(q, docDoThi, "hình"), "hình");
    return theo(q, /^([xy]) = (.+)$/, (k) => k[1] === "x" && eq(fr(k[2]), dinhX(P))); } },
  { has: "Một tấm gỗ có dạng tam giác OAB vuông tại O", right: (q) => { const [a, b] = soTrongDe(q, /OA = (\d+) cm và OB = (\d+) cm/);
    // cạnh x trên cạnh dài a, cạnh kia b(1 − x/a) (định lí Thalès); S(x) = bx − (b/a)x²
    const P = [F(0), F(b), F(-b, a)], x0 = dinhX(P); assert.ok(cmp(x0, F(0)) > 0 && cmp(x0, F(a)) < 0); return dinhY(P); } },
  { has: "Tập giá trị của hàm số y = x² − 2x + 5 là", right: (q) => { const P = daThuc(q, /hàm số y = (.+) là$/); assert.ok(P[2].n > 0);
    return theo(q, /^(.+)$/, (k) => { const T = tap(k[1]); return T.iv.length === 1 && !T.pts.length && T.iv[0].ca && T.iv[0].b === Infinity && T.iv[0].a !== -Infinity && eq(T.iv[0].a, dinhY(P)); }); } },
  { has: "Một sợi dây thép dài 200 cm được cắt thành hai đoạn", right: (q) => { const [L] = soTrongDe(q, /dài (\d+) cm/);
    // S(x) = x²/16 + (L − x)²/16
    const P = [F(L * L, 16), F(-2 * L, 16), F(2, 16)], x0 = dinhX(P); assert.ok(cmp(x0, F(0)) > 0 && cmp(x0, F(L)) < 0); return dinhY(P); } },
  // Bài 17. Dấu của tam thức bậc hai
  { has: "Tam thức bậc hai nào dưới đây nhận giá trị âm với mọi x ∈ ℝ?", right: (q) => theo(q, /^f\(x\) = (.+)$/, (k) => menhDeTT("f(x) < 0 với mọi x ∈ ℝ", daThuc0(k[1]))) },
  { has: "Cho tam thức bậc hai f(x) = x² − 2x − 8. Mỗi ý", right: (q) => { const P = daThuc(q, /f\(x\) = (.+)\. Mỗi/); return q.o.map((s) => menhDeTT2(s, P)); } },
  { has: "Tập nghiệm của bất phương trình x² − 5x ≥ 0 là", right: (q) => tapBPT(q, /bất phương trình (.+) là$/) },
  { has: "Cho tam thức bậc hai f(x) = x² + 10x + 25. Mỗi ý", right: (q) => { const P = daThuc(q, /f\(x\) = (.+)\. Mỗi/); return q.o.map((s) => menhDeTT2(s, P)); } },
  { has: "Tam thức bậc hai f(x) = x² − 9x + 14 nhận giá trị âm khi và chỉ khi", right: (q) => { const P = daThuc(q, /f\(x\) = (.+) nhận giá trị/);
    return theo(q, /^(.+)$/, (k) => thuTap((x) => pEval(P, x).n < 0, tapBDT(k[1]), nghiem(P))); } },
  { has: "Tập xác định của hàm số y = √(x² − 7x + 6) là", right: (q) => txd(q, /hàm số y = (.+) là$/) },
  // Bài 18. Phương trình quy về phương trình bậc hai
  { has: "√(x² + 5x + 1) = 2x − 1 có một nghiệm duy nhất", right: (q) => { const e = canPT(/^Phương trình (.+) có một nghiệm duy nhất/.exec(q.q)[1]); assert.equal(e.nghiem.length, 1, "phương trình phải có đúng một nghiệm"); return e.nghiem[0]; } },
  { has: "Tập nghiệm của phương trình √(2x² − x − 2) = √(x² + 2x + 2) là", right: (q) => { const e = canPT(/phương trình (.+) là$/.exec(q.q)[1]); return theo(q, /^S = (.+)$/, (k) => thuTap((x) => e.nghiem.some((r) => eq(r, x)), tap(k[1]), e.ung)); } },
  { has: "Cho phương trình √(2x + 7) = x + 2. Mỗi ý", right: (q) => { const e = canPT(/phương trình (.+)\. Mỗi/.exec(q.q)[1]); return q.o.map((s) => menhDeCan2(s, e)); } },
  // Bài 19. Phương trình đường thẳng
  { has: "đường thẳng Δ: {x = 2 − t; y = 1 + 3t} có một vectơ pháp tuyến là", right: (q) => { const d = dt(/Δ: (\{.+\}) có/.exec(q.q)[1]); return theo(q, /^n = (\(.+\))$/, (k) => cungPhuong(vec(k[1]), [d[0], d[1]])); } },
  { has: "Đường thẳng OM có phương trình tổng quát là", right: (q) => { const M = vec(/điểm M(\(.+?\))/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => { const d = dt(k[1]); return thuocDT([F(0), F(0)], d) && thuocDT(M, d); }); } },
  { has: "đường thẳng đi qua điểm M(3; −2) và song song với trục hoành", right: (q) => { const M = vec(/điểm M(\(.+?\))/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => { const d = dt(k[1]); return thuocDT(M, d) && d[0].n === 0 && d[1].n !== 0; }); } },
  // Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách
  { has: "hai đường thẳng d₁: x − y − 1 = 0 và d₂: x + y − 7 = 0 cắt nhau tại I", right: (q) => { const m = /d₁: (.+ = 0) và d₂: (.+ = 0) cắt nhau/.exec(q.q), d1 = dt(m[1]), d2 = dt(m[2]), Ox = [F(0), F(1), F(0)];
    const A = giaoDT(d1, Ox), B = giaoDT(d2, Ox), I = giaoDT(d1, d2); assert.ok(I[1].n !== 0, "ba đường thẳng phải tạo thành tam giác");
    const S = div(mul(sub(A[0], B[0]), I[1]), F(2)); return S.n < 0 ? neg(S) : S; } },
  { has: "d₁: 2x − y + 1 = 0 và d₂: mx + y − 1 = 0 (m là tham số). Có hai giá trị của m", right: (q) => { const d1 = dt(/d₁: (.+ = 0) và d₂/.exec(q.q)[1]); assert.ok(/d₂: mx \+ y − 1 = 0/.test(q.q) && /bằng 45°/.test(q.q));
    // cos² = 1/2: 2(a₁m + b₁)² − (a₁² + b₁²)(m² + 1) = 0 (vectơ pháp tuyến của d₂ là (m; 1))
    const [a, b] = [d1[0], d1[1]], N = add(mul(a, a), mul(b, b));
    const P = pSub(pScale(pMul([b, a], [b, a]), F(2)), pScale([F(1), F(0), F(1)], N)), r = nghiem(P); assert.equal(r.length, 2, "cần hai giá trị của m");
    r.forEach((m) => assert.ok(Math.abs(gocDT(d1, [m, F(1), F(-1)]) - 45) < 1e-9)); return add(r[0], r[1]); } },
  { has: "nhà bạn Lâm ở điểm A(4; 4), một con đường thẳng có phương trình d: x + 2y − 7 = 0", right: (q) => { const A = vec(/điểm A(\(.+?\))/.exec(q.q)[1]), d = dt(/d: (.+ = 0)\./.exec(q.q)[1]);
    q.o.forEach((o) => assert.ok(thuocDT(vec(o.slice(1)), d), "lựa chọn " + o + " phải nằm trên d"));
    const t = div(add(add(mul(d[0], A[0]), mul(d[1], A[1])), d[2]), add(mul(d[0], d[0]), mul(d[1], d[1]))), H = [sub(A[0], mul(t, d[0])), sub(A[1], mul(t, d[1]))];
    assert.ok(gan(vLen(vSub(H, A)), kcDT(A, d))); return theo(q, /^M(\(.+\))$/, (k) => vEq(vec(k[1]), H)); } },
  // Bài 21. Đường tròn trong mặt phẳng toạ độ
  { has: "Đường tròn (C): x² + y² − 8x + 2y + 8 = 0 có tâm I và bán kính R là", right: (q) => { const C = tron(/\(C\): (.+) có tâm/.exec(q.q)[1]);
    return theo(q, /^I\((.+); (.+)\), R = (.+)$/, (k) => eq(fr(k[1]), C.I[0]) && eq(fr(k[2]), C.I[1]) && gan(toNum(ev(k[3])) ** 2, C.R2)); } },
  { has: "Cho đường tròn (C): x² + y² + 2x − 4y − 20 = 0. Mỗi ý", right: (q) => { const C = tron(/\(C\): (.+)\. Mỗi/.exec(q.q)[1]); return q.o.map((s) => menhDeTron2(s, C)); } },
  { has: "Phương trình nào dưới đây là phương trình của một đường tròn?", right: (q) => theo(q, /^(.+)$/, (k) => { let C; try { C = tron(k[1]); } catch (e) { return false; } return C.R2.n > 0; }) },
  { has: "đường thẳng Δ: 4x − 3y − 4 = 0 cắt đường tròn (C): (x + 2)² + (y − 1)² = 25", right: (q) => { const d = dt(/Δ: (.+ = 0) cắt/.exec(q.q)[1]), C = tron(/\(C\): (.+) tại hai điểm/.exec(q.q)[1]);
    const h = kcDT(C.I, d), r2 = sub(C.R2, mul(h, h)); assert.ok(isR(h) && r2.n > 0, "đường thẳng cắt đường tròn tại hai điểm"); return mul(F(2), sqrt(r2)); } },
  { has: "Đường tròn có tâm I(−3; 1) và đi qua điểm A(1; 4) có phương trình là", right: (q) => { const I = vec(/tâm I(\(.+?\))/.exec(q.q)[1]), A = vec(/điểm A(\(.+?\))/.exec(q.q)[1]), R2 = vDot(vSub(A, I), vSub(A, I));
    return theo(q, /^(.+)$/, (k) => { const C = tron(k[1]); return vEq(C.I, I) && eq(C.R2, R2); }); } },
  { has: "Đường tròn đi qua ba điểm O(0; 0), A(6; 0), B(0; 8) có phương trình là", right: (q) => { const D = [...q.q.matchAll(/[A-Z](\(−?\d+; −?\d+\))/g)].map((m) => vec(m[1])); assert.equal(D.length, 3);
    return theo(q, /^(.+)$/, (k) => { const C = tron(k[1]); return C.R2.n > 0 && D.every((P) => p2Eval(C.P, P).n === 0); }); } },
  // Bài 22. Ba đường conic
  { has: "Hypebol (H): x²/40 − y²/24 = 1 có hai tiêu điểm là", right: (q) => { const K = conic(/\(H\): (.+) có hai/.exec(q.q)[1]); assert.equal(K.loai, "hypebol"); const c = toNum(sqrt(K.c2));
    return theo(q, /^F₁\((.+); (.+)\), F₂\((.+); (.+)\)$/, (k) => gan(ev(k[1]), -c) && gan(ev(k[2]), 0) && gan(ev(k[3]), c) && gan(ev(k[4]), 0)); } },
  { has: "Điểm nào dưới đây là một tiêu điểm của elip (E): x²/90 + y²/9 = 1?", right: (q) => { const K = conic(/\(E\): (.+)\?$/.exec(q.q)[1]); assert.equal(K.loai, "elip"); const c = toNum(sqrt(K.c2));
    return theo(q, /^\((.+); (.+)\)$/, (k) => gan(ev(k[2]), 0) && gan(Math.abs(toNum(ev(k[1]))), c)); } },
  { has: "Parabol (P) có phương trình chính tắc y² = 2px và có tiêu điểm F(5/2; 0)", right: (q) => { const Fx = fr(/tiêu điểm F\((.+); 0\)/.exec(q.q)[1]);
    return theo(q, /^(.+)$/, (k) => { const K = conic(k[1]); return K.loai === "parabol" && eq(div(K.p, F(2)), Fx); }); } },
  { has: "Cho elip (E): x²/36 + y²/11 = 1 có hai tiêu điểm F₁, F₂. Điểm M thuộc (E) sao cho góc F₁MF₂ bằng 90°", right: (q) => { const K = conic(/\(E\): (.+) có hai/.exec(q.q)[1]); assert.equal(K.loai, "elip");
    assert.ok(cmp(K.c2, K.b2) > 0, "cần c > b thì mới có điểm M nhìn F₁F₂ dưới góc vuông");
    // M là giao điểm của (E) với đường tròn x² + y² = c²: y² = b⁴/c²; diện tích = c · |y|
    const y2 = div(mul(K.b2, K.b2), K.c2), x2 = sub(K.c2, y2); assert.ok(x2.n >= 0 && eq(add(div(x2, K.a2), div(y2, K.b2)), F(1)));
    const S = mul(sqrt(K.c2), sqrt(y2)); assert.ok(isR(S)); return S; } },
  { has: "Hypebol (H) có hai tiêu điểm F₁(−10; 0), F₂(10; 0) và với mọi điểm M thuộc (H) thì |MF₁ − MF₂| = 12", right: (q) => { const [c, c2, d, x0] = soTrongDe(q, /F₁\(−(\d+); 0\), F₂\((\d+); 0\).*\|MF₁ − MF₂\| = (\d+)\. Đường thẳng x = (\d+) cắt/);
    assert.equal(c, c2); const a = d / 2, b2 = c * c - a * a; assert.ok(b2 > 0);
    const y2 = mul(F(b2), sub(F(x0 * x0, a * a), F(1))), y = sqrt(y2); assert.ok(isR(y)); return mul(F(2), y); } },
  { has: "Cho elip (E): x²/225 + y²/81 = 1 có hai tiêu điểm F₁, F₂ (F₁ có hoành độ âm)", right: (q) => { const K = conic(/\(E\): (.+) có hai/.exec(q.q)[1]), x = fr(/hoành độ bằng (−?\d+)\./.exec(q.q)[1]);
    const c = sqrt(K.c2), y2 = mul(K.b2, sub(F(1), div(mul(x, x), K.a2))); assert.ok(y2.n > 0);
    const MF1 = sqrt(add(mul(add(x, c), add(x, c)), y2)), MF2 = sqrt(add(mul(sub(x, c), sub(x, c)), y2)); assert.ok(eq(add(MF1, MF2), mul(F(2), sqrt(K.a2)))); return MF1; } },
  // Bài 23. Quy tắc đếm
  { has: "Bạn Thảo chọn một chiếc mũ rồi chọn một chiếc khăn", right: (q) => { const c = doc(q, docCay, "sơ đồ hình cây");
    assert.deepEqual(c.cong, ["Mũ", "Khăn"]); const mu = [...new Set(c.la.map((l) => l[0].toLowerCase()))], khan = [...new Set(c.la.map((l) => l[1].toLowerCase()))];
    assert.ok(q.q.includes("mũ " + mu.slice(0, -1).join(", ") + " hoặc " + mu[mu.length - 1]) && q.q.includes("khăn " + khan.slice(0, -1).join(", ") + " hoặc " + khan[khan.length - 1]), "đề bài kể đúng các nút của sơ đồ");
    assert.equal(c.la.length, tich(mu, khan).length, "mỗi chiếc mũ đi với mọi chiếc khăn"); return theoSo(q, c.la.length); } },
  { has: "Một cửa hàng có 8 mẫu áo sơ mi và 5 mẫu áo phông", right: (q) => { const [a, b] = soTrongDe(q, /có (\d+) mẫu áo sơ mi và (\d+) mẫu áo phông/); return theoSo(q, day(1, a).length + day(1, b).length); } },
  { has: "Một trường mở lớp năng khiếu thể thao", right: (q) => { const [a, b] = soTrongDe(q, /buổi sáng có (\d+) môn, buổi chiều có (\d+) môn khác/); return theoSo(q, a + b); } },
  { has: "Từ thôn A đến thôn B có 3 con đường", right: (q) => { const [a, b] = soTrongDe(q, /có (\d+) con đường, từ thôn B đến thôn C có (\d+) con đường/); return theoSo(q, tich(day(1, a), day(1, b)).length); } },
  { has: "chữ số hàng trăm và chữ số hàng đơn vị đều là chữ số lẻ", right: (q) => day(100, 999).filter((n) => { const d = chuSo(n); return d[0] % 2 === 1 && d[2] % 2 === 1; }).length },
  { has: "Đề kiểm tra gồm 8 câu hỏi", right: (q) => { const [n, k] = soTrongDe(q, /gồm (\d+) câu hỏi; ở mỗi câu, học sinh chọn 1 trong (\d+) phương án/); return theoDem(q, k ** n); } },
  { has: "Một ổ khoá số có 4 vòng số", right: (q) => day(0, 9999).filter((n) => { const d = String(n).padStart(4, "0").split("").map(Number); return d[0] !== 0 && d[3] % 2 === 0; }).length },
  { has: "Cần chọn một bạn nam và một bạn nữ để song ca", right: (q) => { const [a, b] = soTrongDe(q, /có (\d+) bạn nam và (\d+) bạn nữ/); return theoSo(q, tich(day(1, a), day(1, b)).length); } },
  { has: "Bạn Huy có 6 chiếc áo", right: (q) => { const [a, a1, b, b1, g] = soTrongDe(q, /có (\d+) chiếc áo \(trong đó có (\d+) chiếc áo kẻ sọc\), (\d+) chiếc quần \(trong đó có (\d+) chiếc quần kẻ ô\) và (\d+) đôi giày/);
    return tich(day(1, a), day(1, b), day(1, g)).filter(([x, y]) => !(x <= a1 && y <= b1)).length; } },
  { has: "lập được bao nhiêu số tự nhiên chẵn có bốn chữ số khác nhau?", right: (q) => { const D = /chữ số ((?:\d, )+\d), lập/.exec(q.q)[1].split(", ").map(Number);
    return day(1000, 9999).filter((n) => { const d = chuSo(n); return d.every((x) => D.includes(x)) && new Set(d).size === 4 && n % 2 === 0; }).length; } },
  { has: "mà chữ số hàng trăm lớn hơn chữ số hàng chục?", right: (q) => { const D = /chữ số ((?:\d, )+\d), lập/.exec(q.q)[1].split(", ").map(Number);
    return day(100, 999).filter((n) => { const d = chuSo(n); return d.every((x) => D.includes(x)) && new Set(d).size === 3 && d[0] > d[1]; }).length; } },
  { has: "mà tổng ba chữ số của nó là một số chẵn?", right: (q) => day(100, 999).filter((n) => chuSo(n).reduce((s, x) => s + x, 0) % 2 === 0).length },
  // Bài 24. Hoán vị, chỉnh hợp và tổ hợp
  { has: "Một ban nhạc chuẩn bị 6 tiết mục khác nhau", right: (q) => { const [n] = soTrongDe(q, /chuẩn bị (\d+) tiết mục/); return theoSo(q, hoanVi(day(1, n)).length); } },
  { has: "Có bao nhiêu cách chọn 3 bông hoa từ 9 bông hoa khác nhau", right: (q) => { const [k, n] = soTrongDe(q, /chọn (\d+) bông hoa từ (\d+) bông hoa/); return theoSo(q, toHop(day(1, n), k).length); } },
  { has: "Một chương trình văn nghệ cần chọn 2 trong 8 bài hát khác nhau", right: (q) => { const [k, n] = soTrongDe(q, /chọn (\d+) trong (\d+) bài hát/); assert.equal(k, 2); return theoSo(q, tich(day(1, n), day(1, n)).filter(([a, b]) => a !== b).length); } },
  { has: "Một bãi đỗ xe có 8 chỗ đỗ kẻ thành một hàng", right: (q) => { const [n, m] = soTrongDe(q, /có (\d+) chỗ đỗ.*đỗ (\d+) chiếc ô tô/); assert.equal(n, m); return theoSo(q, demHoanVi(day(1, n), () => true).tong); } },
  { has: "Có bao nhiêu vectơ khác vectơ-không mà điểm đầu và điểm cuối là hai trong 7 điểm đó?", right: (q) => { const [n] = soTrongDe(q, /^Cho (\d+) điểm phân biệt/); return tich(day(1, n), day(1, n)).filter(([a, b]) => a !== b).length; } },
  { has: "Trên một đường tròn cho 6 điểm phân biệt. Mỗi ý", right: (q) => { const [n] = soTrongDe(q, /cho (\d+) điểm phân biệt/); return q.o.map((s) => menhDeDinh(s, n)); } },
  { has: "Một lớp có 25 học sinh. Giáo viên chọn 3 học sinh vào nhóm trực nhật", right: (q) => { const [n, k] = soTrongDe(q, /có (\d+) học sinh\. Giáo viên chọn (\d+) học sinh/); return toHop(day(1, n), k).length; } },
  { has: "Một giải cờ vua có 10 kì thủ", right: (q) => { const [n] = soTrongDe(q, /có (\d+) kì thủ/); return tich(day(1, n), day(1, n)).filter(([a, b]) => a !== b).length; } },
  { has: "Cần chọn ra 3 cặp nhảy, mỗi cặp gồm một bạn nam và một bạn nữ", right: (q) => { const [a, b, k] = soTrongDe(q, /có (\d+) bạn nam và (\d+) bạn nữ\. Cần chọn ra (\d+) cặp nhảy/);
    // liệt kê mọi bộ k cặp (nam; nữ) không xếp thứ tự, không bạn nào ở hai cặp
    return toHop(tich(day(1, a), day(1, b)), k).filter((c) => new Set(c.map((p) => p[0])).size === k && new Set(c.map((p) => p[1])).size === k).length; } },
  { has: "xếp 4 bạn nam và 2 bạn nữ thành một hàng ngang sao cho 2 bạn nữ đứng cạnh nhau?", right: (q) => { const [a, b] = soTrongDe(q, /xếp (\d+) bạn nam và (\d+) bạn nữ/); assert.equal(b, 2);
    return hoanVi(day(1, a + b)).filter((p) => Math.abs(p.indexOf(a + 1) - p.indexOf(a + 2)) === 1).length; } },
  { has: "cho 6 đường thẳng song song với nhau và 5 đường thẳng song song khác", right: (q) => { const [m, n] = soTrongDe(q, /cho (\d+) đường thẳng song song với nhau và (\d+) đường thẳng song song khác/); return toHop(day(1, m), 2).length * toHop(day(1, n), 2).length; } },
  { has: "Cần xếp 5 học sinh trường X và 4 học sinh trường Y", right: (q) => { const [a, b] = soTrongDe(q, /xếp (\d+) học sinh trường X và (\d+) học sinh trường Y/); assert.ok(q.q.includes("có " + (a + b) + " ghế"));
    const { dem } = demHoanVi(day(1, a + b), (p) => { let doi = 0; for (let i = 1; i < p.length; i++) if ((p[i] <= a) !== (p[i - 1] <= a)) doi++; return doi === 1; }); return theoSo(q, dem); } },
  { has: "Câu lạc bộ Khoa học của một trường có 7 học sinh lớp 10 và 5 học sinh lớp 11", essay: (q) => { const [a, b, k] = soTrongDe(q, /có (\d+) học sinh lớp 10 và (\d+) học sinh lớp 11\. Thầy phụ trách cần chọn (\d+) học sinh/);
    const tat = toHop(day(1, a + b), k), khong = tat.filter((c) => c.every((x) => x <= a)), it = tat.length - khong.length, kq = it * k;
    essayCheck(q, ["C₁₂⁴ = " + thou(String(tat.length)), "C₇⁴ = " + khong.length, tat.length + " − " + khong.length + " = " + it, it + " · " + k + " = " + thou(String(kq))], ["Đáp số: " + thou(String(kq)) + " cách."]); } },
  // Bài 25. Nhị thức Newton
  { has: "Trong khai triển (x + 2)⁵ theo công thức nhị thức Newton, số hạng chứa x³ là", right: (q) => { const P = daThuc0(/khai triển (\(.+?\)[⁴⁵]) theo/.exec(q.q)[1]); return theo(q, /^(\d+)x³$/, (k) => eq(F(+k[1]), P[3])); } },
  { has: "Đa thức nào dưới đây bằng (x − 1)⁴?", right: (q) => { const f = hs(/bằng (\(.+?\)[⁴⁵])\?$/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => rfEq(hs(k[1]), f)); } },
  { has: "Cho khai triển (2x − 3)⁴ = a₄x⁴ + a₃x³ + a₂x² + a₁x + a₀. Mỗi ý", right: (q) => { const P = daThuc0(/khai triển (\(.+?\)⁴) =/.exec(q.q)[1]); return q.o.map((s) => menhDeKT(s, P)); } },
  { has: "Tìm số hạng không chứa x trong khai triển của (x + 3/x)⁴", right: (q) => { const m = /\(x \+ (\d+)\/x\)([⁴⁵])/.exec(q.q), c = +m[1], n = soSup(m[2]);
    // (x + c/x)ⁿ = Σ Cₙᵏ · cᵏ · x^(n − 2k); liệt kê các tích như sơ đồ hình cây: mỗi nhân tử chọn x hoặc c/x
    return tich(...Array.from({ length: n }, () => [0, 1])).filter((t) => t.filter((x) => x).length * 2 === n).reduce((s, t) => s + c ** t.filter((x) => x).length, 0); } },
  { has: "viết các số hạng theo luỹ thừa giảm dần của a. Số hạng thứ ba", right: (q) => { const n = soSup(/\(a \+ b\)([⁴⁵])/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => { const d = donThuc(k[1]); return d.h === Cnk(n, 2) && d.a === n - 2 && d.b === 2; }); } },
  { has: "Trong khai triển (a + b)⁵ theo công thức nhị thức Newton, hệ số của ab⁴ là", right: (q) => { const n = soSup(/\(a \+ b\)([⁴⁵])/.exec(q.q)[1]);
    // đếm các tích (chọn a hoặc b ở mỗi nhân tử) có đúng một a
    return theoSo(q, tich(...Array.from({ length: n }, () => ["a", "b"])).filter((t) => t.filter((x) => x === "a").length === 1).length); } },
  { has: "Khi khai triển tích (a + b)(a + c)(a + d)", right: (q) => { const t = tich(["a", "b"], ["a", "c"], ["a", "d"]); assert.ok(q.q.includes("ta được " + t.length + " tích"));
    return theoSo(q, t.filter((x) => x.filter((y) => y === "a").length === 2).length); } },
  { has: "Biết (1 + x)⁵ = a₀ + a₁x + a₂x² + a₃x³ + a₄x⁴ + a₅x⁵. Tính a₁ + a₂.", right: (q) => { const P = daThuc0("(1 + x)⁵"); return add(P[1], P[2]); } },
  { has: "Tìm hệ số của x³ trong khai triển của (1 − 2x)⁵.", right: (q) => daThuc0(/khai triển của (\(.+?\)[⁴⁵])\.$/.exec(q.q)[1])[3] },
  { has: "Rút gọn biểu thức (x + 1)⁵ − (x − 1)⁵, ta được", right: (q) => { const f = hs(/biểu thức (.+), ta được/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => rfEq(hs(k[1]), f)); } },
  { has: "Biết hệ số của x² trong khai triển của (ax + 1)⁴ bằng 96", right: (q) => { const h = +/bằng (\d+), với a là số dương/.exec(q.q)[1];
    const ok = day(1, 50).filter((a) => eq(daThuc0("(ax + 1)⁴", { a: F(a) })[2], F(h))); assert.equal(ok.length, 1); return ok[0]; } },
  { has: "Dùng ba số hạng đầu tiên trong khai triển của (1 + 0,03)⁴", right: (q) => { const e = fr(/\(1 \+ (0,\d+)\)⁴/.exec(q.q)[1]); const v = [0, 1, 2].reduce((s, k) => add(s, mul(F(Cnk(4, k)), pw(e, k))), F(0));
    assert.ok(Math.abs(toNum(v) - (1 + toNum(e)) ** 4) < 2e-4, "sai số nhỏ hơn 0,0002 như lời giải"); return theoPS(q, v); } },
  // Bài 26. Biến cố và định nghĩa cổ điển của xác suất
  { has: "Biến cố “Tổng số chấm bằng 9” có bao nhiêu kết quả thuận lợi?", right: (q) => { const o = doc(q, docXucXac, "bảng"), k = +/Tổng số chấm bằng (\d+)”/.exec(q.q)[1]; return theoSo(q, o.filter((c) => c.v === k).length); } },
  { has: "tính xác suất để tổng số chấm xuất hiện chia hết cho 4", right: (q) => { const o = doc(q, docXucXac, "bảng"); return xs(o, (c) => c.v % 4 === 0); } },
  { has: "Chọn ngẫu nhiên một số trong 50 số nguyên dương đầu tiên", right: (q) => xs(day(1, 50), (n) => Number.isInteger(Math.sqrt(n))) },
  { has: "số chấm xuất hiện ở lần gieo thứ hai gấp đôi số chấm xuất hiện ở lần gieo thứ nhất", right: (q) => xs(tich(day(1, 6), day(1, 6)), ([a, b]) => b === 2 * a) },
  { has: "Biến cố đối của biến cố “Số chấm xuất hiện lớn hơn 4” là biến cố", right: (q) => { const E = bienCoXX(/biến cố (“[^”]+”) là biến cố$/.exec(q.q)[1]), doi = day(1, 6).filter((x) => !E.includes(x));
    return theo(q, /^(.+)$/, (k) => cungTap(bienCoXX(k[1]), doi)); } },
  { has: "Xếp ngẫu nhiên ba bạn An, Bình, Cường ngồi vào ba chiếc ghế", right: (q) => { const Om = hoanVi(["An", "Bình", "Cường"]); return q.o.map((s) => menhDeBaBan(s, "", Om)); } },
  { has: "Xác suất để phương trình x² + bx + c = 0 có nghiệm là", right: (q) => theoPS(q, xs(tich(day(1, 6), day(1, 6)), ([b, c]) => b * b - 4 * c >= 0)) },
  { has: "Trong một túi có 4 lá thăm, mỗi lá viết một chữ cái A, B, C, D", right: (q) => theoSo(q, tich(["A", "B", "C", "D"], ["S", "N"]).length) },
  { has: "Biến cố E: “Số được chọn chia cho 5 dư 2”", right: (q) => { const [n] = soTrongDe(q, /nguyên dương nhỏ hơn (\d+)\./); const A = day(1, n - 1).filter((x) => x % 5 === 2);
    return theo(q, /^\{(.+)\}$/, (k) => cungTap(k[1].split("; ").map(Number), A)); } },
  { has: "Xác suất nảy mầm của mỗi hạt giống trong một lô là 0,85", right: (q) => { const p = fr(/là (0,\d+)\./.exec(q.q)[1]), [n] = soTrongDe(q, /gieo (\d+ \d+) hạt/); return mul(p, F(n)); } },
  { has: "có ít nhất một chữ số 7 là", right: (q) => theoPS(q, xs(day(1, 100), (n) => String(n).includes("7"))) },
  { has: "rút ngẫu nhiên một lá phiếu trong năm lá phiếu ghi các số", right: (q) => { const L = /lá phiếu ghi các số ((?:\d, )+\d)\./.exec(q.q)[1].split(", ").map(Number), [k] = soTrongDe(q, /lớn hơn (\d+)\.$/);
    assert.equal(L.length, 5); assert.ok(/gieo một con xúc xắc cân đối/.test(q.q)); return xs(tich(day(1, 6), L), ([a, b]) => a * b > k); } },
  // Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển
  { has: "Một hộp có 13 bóng đèn, trong đó có 4 bóng bị hỏng", right: (q) => { const [n, h, k] = soTrongDe(q, /có (\d+) bóng đèn, trong đó có (\d+) bóng bị hỏng\. Lấy ngẫu nhiên đồng thời (\d+) bóng/);
    return xs(toHop(day(1, n), k), (c) => c.every((x) => x > h)); } },
  { has: "Xếp ngẫu nhiên 3 bạn nam và 3 bạn nữ thành một hàng ngang", right: (q) => xs(hoanVi([1, 2, 3, 4, 5, 6]), (p) => p.every((x, i) => !i || (x <= 3) !== (p[i - 1] <= 3))) },
  { has: "Ở một máy bán nước tự động, bạn Bình chọn ngẫu nhiên", right: (q) => { const c = doc(q, docCay, "sơ đồ hình cây"); assert.deepEqual(c.cong, ["Cỡ cốc", "Vị"]);
    return theoPS(q, xs(c.la, (l) => l[0] === "Lớn" && l[1] !== "Chanh")); } },
  { has: "Ban tổ chức một cuộc thi chuẩn bị 15 câu hỏi", essay: (q) => { const [n, a, b, c, k] = soTrongDe(q, /chuẩn bị (\d+) câu hỏi, gồm (\d+) câu dễ, (\d+) câu trung bình và (\d+) câu khó\. Một thí sinh rút ngẫu nhiên đồng thời (\d+) câu/);
    assert.equal(n, a + b + c); const loai = (x) => (x <= a ? 0 : x <= a + b ? 1 : 2), Om = toHop(day(1, n), k);
    const nA = Om.filter((t) => new Set(t.map(loai)).size === 3).length, nKhong = Om.filter((t) => t.every((x) => loai(x) !== 2)).length;
    const PA = F(nA, Om.length), PB = sub(F(1), F(nKhong, Om.length)), ps = (v) => v.n + "/" + v.d;
    essayCheck(q, ["C₁₅³ = " + Om.length, "n(A) = 6 · 5 · 4 = " + nA, nA + "/" + Om.length + " = " + ps(PA), "C₁₁³ = " + nKhong, "1 − " + nKhong + "/" + Om.length + " = " + ps(PB)], ["Đáp số: P(A) = " + ps(PA) + ", P(B) = " + ps(PB) + "."]); } },
  { has: "Xếp ngẫu nhiên 5 bạn Ánh, Bảo, Chi, Dũng, Hà thành một hàng dọc", right: (q) => xs(hoanVi(["Ánh", "Bảo", "Chi", "Dũng", "Hà"]), (p) => Math.abs(p.indexOf("Ánh") - p.indexOf("Bảo")) === 1) },
  { has: "Một lô hàng có 12 sản phẩm, trong đó có 2 phế phẩm", right: (q) => { const [n, h, k] = soTrongDe(q, /có (\d+) sản phẩm, trong đó có (\d+) phế phẩm\. Lấy ngẫu nhiên đồng thời (\d+) sản phẩm/);
    return xs(toHop(day(1, n), k), (c) => c.some((x) => x <= h)); } },
  { has: "Một nhóm tình nguyện viên có 9 người, trong đó có 4 người biết tiếng Anh", right: (q) => { const [n, e, k, d] = soTrongDe(q, /có (\d+) người, trong đó có (\d+) người biết tiếng Anh\. Chọn ngẫu nhiên (\d+) người.*có đúng (\d+) người/);
    return xs(toHop(day(1, n), k), (c) => c.filter((x) => x <= e).length === d); } },
  { has: "Chi chọn ngẫu nhiên phương tiện đi (xe đạp hoặc xe buýt) rồi chọn ngẫu nhiên một buổi tham quan", right: (q) => { const c = doc(q, docCay, "sơ đồ hình cây"); assert.deepEqual(c.cong, ["Phương tiện", "Buổi"]);
    return q.o.map((s) => menhDeThamQuan(s, c.la)); } },
  { has: "Chọn ngẫu nhiên 4 đỉnh trong 8 đỉnh của một hình bát giác đều", right: (q) => { const P = day(0, 7).map((i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);
    const hcn = (c) => { const v = c.map((i) => P[i]); // tứ giác (đỉnh theo thứ tự trên đường tròn) có bốn góc vuông
      return v.every((p, i) => { const a = v[(i + 3) % 4], b = v[(i + 1) % 4]; return Math.abs((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) < 1e-9; }); };
    return xs(toHop(day(0, 7), 4), hcn); } },
  { has: "Bạn Toàn chọn ngẫu nhiên một phương án ở mỗi câu", right: (q) => { const [n, k] = soTrongDe(q, /có (\d+) câu hỏi trắc nghiệm, mỗi câu có (\d+) phương án/), [t] = soTrongDe(q, /đúng ít nhất (\d+) câu/);
    return xs(tich(...Array.from({ length: n }, () => day(1, k))), (c) => c.filter((x) => x === 1).length >= t); } },
  { has: "Ba bạn Lan, Minh, Nga lên một đoàn tàu có 4 toa", right: (q) => { const [k] = soTrongDe(q, /có (\d+) toa/); return xs(tich(day(1, k), day(1, k), day(1, k)), (c) => new Set(c).size === 3); } },
  { has: "Chọn ngẫu nhiên 2 trong 10 đỉnh của một đa giác lồi 10 cạnh", right: (q) => { const [n] = soTrongDe(q, /trong (\d+) đỉnh/); return xs(toHop(day(0, n - 1), 2), ([a, b]) => b - a !== 1 && b - a !== n - 1); } },
  { has: "Mã PIN của một thẻ thư viện gồm 4 chữ số", right: (q) => theoPS(q, xs(day(0, 9999), (n) => new Set(String(n).padStart(4, "0")).size === 4)) },
];

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài) ---------- */
let n = 0;
const dung = new Set();
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), cs_ = CHECKS.filter((c) => q.q.includes(c.has)), dai = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && q.rubric.reduce((s, r) => s + r.p, 0) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Đáp số: .+$/m.test(q.x), "gợi ý ghi đáp số"); n++; return;
    }
    assert.ok(c.right, "câu chấm tự động cần right");
    const want = c.right(q);
    if (q.type === "num") {
      const a = typeof q.ans === "number" ? q.ans : toNum(fr(q.ans));
      const w = isR(want) ? want : Number.isInteger(want) ? F(want) : null;
      assert.ok(w && Math.abs(a - toNum(w)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
      assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      if (typeof q.ans === "string") { const f = fr(q.ans); assert.ok(q.ans === f.n + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); }
      assert.ok(typeof q.ans === "string" || Number.isInteger(q.ans), "đáp án số nguyên hoặc phân số");
      assert.ok(String(q.ans).replace("-", "−").length <= 4, "đáp án trả lời ngắn tối đa 4 kí tự: " + q.ans);
    } else {
      const got = q.type === "tf4" ? q.a : q.o[0];
      assert.strictEqual(JSON.stringify(got), JSON.stringify(want), "đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
    }
    if (q.type === "mc") {
      assert.ok(!q.o.slice(1).includes(q.o[0]) && new Set(q.o).size === q.o.length, "lựa chọn trùng nhau");
      const dai_ = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * dai_ && q.o[0].length - dai_ > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "tf4") assert.ok(want.includes(true) && want.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối năm của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "10-toan.js" && /^toan10-ck2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối năm nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => new Set(hinh.filter((q) => re.test(q.svg)).map((q) => q.svg)).size;
  assert.ok(loai(/<title>Sơ đồ hình cây/) >= 2 && loai(/<title>Bảng tổng số chấm khi gieo hai con xúc xắc/) >= 1 && loai(/<title>Đồ thị của một hàm số bậc hai/) >= 1,
    "thiếu loại hình: sơ đồ hình cây (quy tắc nhân, không gian mẫu), bảng kết quả gieo hai con xúc xắc, đồ thị hàm số bậc hai (phần ôn)"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với câu, hình cố ý viết sai ---------- */
{
  assert.deepEqual([giaiThua(5), Ank(7, 3), Cnk(10, 3), toHop(day(1, 6), 2).length, hoanVi([1, 2, 3, 4]).length], [120, 210, 120, 15, 24]);
  assert.deepEqual(["C₈⁴", "A₉³", "P₅", "4⁸", "2 · 5! · 4!", "3 125"].map((s) => toNum(soDem(s))), [70, 504, 120, 65536, 5760, 3125]);
  assert.equal(demHoanVi([1, 2, 3, 4, 5], () => true).tong, 120);
  assert.ok(eq(xs(tich(day(1, 6), day(1, 6)), ([a, b]) => a + b === 7), F(1, 6)));
  assert.deepEqual(donThuc("6a²b²"), { h: 6, a: 2, b: 2 }); assert.deepEqual(donThuc("4ab³"), { h: 4, a: 1, b: 3 });
  assert.deepEqual(bienCoXX("“Số chấm xuất hiện không vượt quá 4”"), [1, 2, 3, 4]);
  assert.ok(menhDeTT2("f(x) ≥ 0 với mọi x ∈ ℝ", daThuc0("x² − 6x + 9")) && !menhDeTT2("f(x) ≥ 0 với mọi x ∈ ℝ", daThuc0("x² − 6x + 8")));
  assert.ok(menhDeTT2("Bất phương trình f(x) ≤ 0 có đúng một nghiệm", daThuc0("x² − 6x + 9")) && !menhDeTT2("Bất phương trình f(x) ≤ 0 có đúng một nghiệm", daThuc0("x² − 6x + 8")));
  assert.ok(menhDeTron2("Điểm A(2; 6) thuộc (C)", tron("x² + y² + 2x − 4y − 20 = 0")) && !menhDeTron2("Đường thẳng y = 8 cắt (C) tại hai điểm phân biệt", tron("x² + y² + 2x − 4y − 20 = 0"))
    && menhDeTron2("Đường thẳng y = 6 cắt (C) tại hai điểm phân biệt", tron("x² + y² + 2x − 4y − 20 = 0")));
  // bộ đọc hình bắt được hình vẽ sai
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const qX = tim("Tổng số chấm bằng 9"); assert.throws(() => docXucXac(qX.svg.replace(/(font-size="14">)9(<\/text>)/, "$110$2"), "thử"), /ghi sai tổng/);
  const qC = tim("Bạn Thảo chọn một chiếc mũ"); assert.throws(() => docCay(qC.svg.replace(/(<line x1=")([\d.]+)(" y1="[\d.]+" x2="202)/, (m, a, x, b) => a + (+x + 9) + b), "thử"), /không nối hai nút/);
  const qP = tim("Trục đối xứng của parabol này"); const gP = docDoThi(qP.svg, "thử"); assert.ok(khopDoThi(gP, hs("1/2 · x² + 2x + 1")) && !khopDoThi(gP, hs("1/2 · x² + 2x + 2")));
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// phần ôn: đúng tám chữ chủ đề của kho giữa kì II (Bài 15–22); phần trọng tâm: năm chủ đề theo tên Bài 23–27
const gk2 = bank("toan10-gk2-ngau-nhien"); assert.ok(gk2, "thiếu kho giữa kì II");
const ON = Object.keys(gk2.pool.matrix), MOI = ["Quy tắc đếm", "Hoán vị, chỉnh hợp và tổ hợp", "Nhị thức Newton", "Biến cố và định nghĩa cổ điển của xác suất", "Thực hành tính xác suất theo định nghĩa cổ điển"];
assert.deepEqual(CHU_DE, ON.concat(MOI), "13 chủ đề: tám chủ đề ôn của kho giữa kì II rồi năm chủ đề Bài 23–27");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(MOI), nhomCD(ON)], [13, 12], "13 câu phần sau giữa kì II, 12 câu ôn");
DE.concat(POOL).forEach((id) => assert.ok(/^Toán 10 tập hai, Bài 15–27.*trọng tâm .*Bài 23–27/.test(bank(id).note) && bank(id).note.includes("Trường chỉ kiểm tra phần sau giữa kì II thì bỏ qua các câu ôn."), id + ": lời dặn ghi phạm vi, phần trọng tâm, phần ôn"));
CHU_DE.forEach((t) => assert.ok(("chu-de:10:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận; câu riêng: mỗi ô ôn thêm đúng số câu ô đó rút, chủ đề trọng tâm thêm nhiều hơn
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
ON.forEach((t) => assert.deepEqual([1, 2, 3].map((l) => mine.filter((q) => q.topic === t && q.lv === l).length), M[t], "câu riêng phần ôn không đúng ma trận ở chủ đề " + t));
assert.ok(mine.filter((q) => MOI.includes(q.topic)).length >= 30, "phần lớn câu riêng cho năm chủ đề trọng tâm");
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ; câu riêng ở ô ma trận không rút thì không bao giờ được rút
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà có câu`); return; }
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// chủ đề nào cũng có ít nhất 10 câu chấm tự động trong các kho Toán 10 (Quy định chung, ý “Chủ đề đủ câu”); phần trọng tâm chưa có ở kho
// nào khác nên đủ 10 câu ngay trong kho này
const tuDong = (t, f) => BANKS.filter((b) => b.grade === 10 && b.subject === "Toán" && f(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
CHU_DE.forEach((t) => assert.ok(tuDong(t, () => true) >= 10, "chủ đề “" + t + "” chỉ có " + tuDong(t, () => true) + " câu chấm tự động"));
MOI.forEach((t) => assert.ok(tuDong(t, (b) => /^toan10-ck2-/.test(b.id)) >= 10, "chủ đề trọng tâm “" + t + "” chưa đủ 10 câu chấm tự động trong kho cuối năm"));
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length <= 2 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, "kho: 1–2 câu tự luận");
assert.ok(dem((q) => q.type === "essay" && MOI.includes(q.topic)) === dem((q) => q.type === "essay"), "câu tự luận là bài toán đếm, xác suất (phần trọng tâm)");
assert.ok(dem((q) => q.type === "num") >= 4, "kho: ít nhất 4 câu trả lời bằng số");
pool.pool.from.forEach((id) => { const qs = bank(id).questions; assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length <= 1, id + ": cần đủ đúng/sai 4 ý, trả lời ngắn, nhiều nhất một câu tự luận"); });
// đúng/sai 4 ý: ít nhất 6 câu trong kho, kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const tf4 = pool.questions.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, "đúng/sai 4 ý: ít nhất 6 câu trong kho");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; });
  assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại, cả hai loại cộng lại không ít hơn một phần sáu
{ const mc = pool.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const dai_ = mc.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mc.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(dai_ <= mc.length / 3 && ngan <= mc.length / 3, "đáp án đúng là lựa chọn dài nhất (" + dai_ + ") hay ngắn nhất (" + ngan + ") ở quá một phần ba số câu nhiều lựa chọn");
  assert.ok(dai_ + ngan >= mc.length / 6, "đáp án đúng là lựa chọn dài nhất (" + dai_ + ") hay ngắn nhất (" + ngan + ") ở dưới một phần sáu số câu nhiều lựa chọn"); }
// đáp án không là lựa chọn duy nhất có chữ của nhãn chủ đề (Rút ra N6, N16b)
{ const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, |\. /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  pool.questions.filter((q) => q.type === "mc").forEach((q) => phanNhan(q.topic).forEach((c) => {
    if (q.o[0].toLowerCase().includes(c)) assert.ok(q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${q.o[0]}” lặp chữ “${c}” của nhãn chủ đề`); })); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
pool.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
// đề không dùng lại khai triển nhị thức của ví dụ, bài tập trong sách
pool.questions.forEach((q) => [q.q].concat(q.o || []).forEach((s) => NHI_THUC_SACH.forEach((e) => assert.ok(!s.includes(e), "khai triển " + e + " là của sách: " + q.q.slice(0, 50)))));
let essays = 0;
const seen = new Set();
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2);
  return d;
};
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
// đề “Ôn chủ đề” rút được 10 câu của mỗi chủ đề
CHU_DE.forEach((t) => { const tb = Quiz.topicBank(BANKS.filter((b) => b.grade === 10 && b.subject === "Toán"), t, { grade: 10, subject: "Toán" }); assert.ok(tb && tb.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/10-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "10-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan12-ck2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một câu mỗi
   ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm cùng một ô
   rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề” của tám chủ đề ôn rút chung câu của kho này và
   kho giữa kì II, nên xét thêm mọi cặp câu cùng chủ đề của hai kho. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm ở
   vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM, DA_XEM_CHU_DE. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan10-ck2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const gk2Q = gk2.questions.filter((q) => ON.includes(q.topic));
gk2Q.forEach((q) => ten.set(q.q, "gk2#" + (gk2.questions.indexOf(q) + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = [], cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so_.push(val(x)));
    else if (q.type === "num") them_(typeof q.ans === "number" ? (Number.isInteger(q.ans) ? thou(String(q.ans)) : fmtDec(F(Math.round(q.ans * 100), 100))) : q.ans); else if (q.type === "mc") them_(q.o[0]);
    qs.concat(them).forEach((p) => {
      if (p === q || (p.type !== "note" && !cungLuc(p, q)) || !cap(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so_.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo_.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo_.push(at + a));
      cum.filter((s) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + s.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo: lo_, chuLo };
};
const { lo: loDA, chuLo } = doLo(pool.questions, (q) => ten.get(q.q), NOTES);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N10-ck2-toan)
const DA_XEM = [
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án là biểu thức, phương trình, toạ độ): số đếm nhỏ,
  // hệ số, số cho sẵn, số trong phép tính của lời giải, mảnh phương trình đường thẳng, đường tròn, tam thức khác (cả câu cùng chủ đề của kho
  // giữa kì II), chữ chung của đề bài (“không vượt quá”), số đo góc 45° của câu khác (đáp án 45 của gk2 là câu trả lời ngắn, Rút ra
  // N12-ck2-toan); đã xem tay, không lộ
  "ck2-de1#6 → ck2-de1#2: x = 3", "ck2-de1#2 → ck2-de1#6: 3", "ck2-de1#7 → ck2-de1#6: 3", "ck2-de1#9 → ck2-de1#6: 3", "ck2-de1#13 → ck2-de1#6: 3",
  "ck2-de1#23 → ck2-de1#6: 3", "ck2-de1#6 → ck2-de1#8: 5", "ck2-de1#10 → ck2-de1#8: 5", "ck2-de1#16 → ck2-de1#8: 5", "ck2-de1#2 → ck2-de1#13: 6",
  "ck2-de1#15 → ck2-de1#13: 6", "ck2-de1#16 → ck2-de1#13: 6", "ck2-de1#25 → ck2-de1#13: 6", "ck2-de1#4 → ck2-de1#21: 4", "ck2-de1#6 → ck2-de1#21: 4",
  "ck2-de1#9 → ck2-de1#21: 4", "ck2-de1#11 → ck2-de1#21: 4", "ck2-de1#19 → ck2-de1#21: 4", "ck2-de1#20 → ck2-de1#21: 4", "ck2-de2#8 → ck2-de2#10: 8",
  "ck2-de2#13 → ck2-de2#10: 8", "ck2-de2#14 → ck2-de2#10: 8", "ck2-de2#18 → ck2-de2#10: 8", "ck2-de2#8 → ck2-de2#18: 8", "ck2-de2#10 → ck2-de2#18: 8",
  "ck2-de2#13 → ck2-de2#18: 8", "ck2-de2#14 → ck2-de2#18: 8", "ck2-ngau-nhien#8 → ck2-ngau-nhien#1: 1 3", "ck2-ngau-nhien#3 → ck2-ngau-nhien#4: < x <",
  "ck2-ngau-nhien#38 → ck2-ngau-nhien#12: 7", "ck2-ngau-nhien#39 → ck2-ngau-nhien#12: 7", "ck2-ngau-nhien#47 → ck2-ngau-nhien#12: 7",
  "ck2-ngau-nhien#16 → ck2-ngau-nhien#13: 8", "ck2-ngau-nhien#19 → ck2-ngau-nhien#13: 8", "ck2-ngau-nhien#20 → ck2-ngau-nhien#13: 8",
  "ck2-ngau-nhien#28 → ck2-ngau-nhien#13: 8", "ck2-ngau-nhien#34 → ck2-ngau-nhien#13: 8", "ck2-ngau-nhien#8 → ck2-ngau-nhien#27: 5",
  "ck2-ngau-nhien#9 → ck2-ngau-nhien#27: 5", "ck2-ngau-nhien#10 → ck2-ngau-nhien#27: 5", "ck2-ngau-nhien#11 → ck2-ngau-nhien#27: 5",
  "ck2-ngau-nhien#35 → ck2-ngau-nhien#27: 5", "ck2-ngau-nhien#40 → ck2-ngau-nhien#27: 5", "ck2-ngau-nhien#41 → ck2-ngau-nhien#27: 5",
  "ck2-ngau-nhien#42 → ck2-ngau-nhien#27: 5", "ck2-ngau-nhien#6 → ck2-ngau-nhien#28: 3", "ck2-ngau-nhien#13 → ck2-ngau-nhien#28: 3",
  "ck2-ngau-nhien#14 → ck2-ngau-nhien#28: 3", "ck2-ngau-nhien#43 → ck2-ngau-nhien#28: 3", "ck2-ngau-nhien#44 → ck2-ngau-nhien#28: 3",
  "ck2-ngau-nhien#46 → ck2-ngau-nhien#28: 3", "ck2-ngau-nhien#1 → ck2-ngau-nhien#32: 4", "ck2-ngau-nhien#2 → ck2-ngau-nhien#32: 4",
  "ck2-ngau-nhien#8 → ck2-ngau-nhien#32: 4", "ck2-ngau-nhien#26 → ck2-ngau-nhien#32: 4", "ck2-ngau-nhien#40 → ck2-ngau-nhien#32: 4",
  "ck2-ngau-nhien#44 → ck2-ngau-nhien#32: 4", "ck2-ngau-nhien#45 → ck2-ngau-nhien#32: 4", "ck2-ngau-nhien#46 → ck2-ngau-nhien#32: 4",
  "ck2-ngau-nhien#13 → ck2-ngau-nhien#34: 8", "ck2-ngau-nhien#16 → ck2-ngau-nhien#34: 8", "ck2-ngau-nhien#19 → ck2-ngau-nhien#34: 8",
  "ck2-ngau-nhien#20 → ck2-ngau-nhien#34: 8", "ck2-ngau-nhien#28 → ck2-ngau-nhien#34: 8", "ck2-de1#1 → gk2-de1#1: −1 2", "ck2-de1#2 → gk2-ngau-nhien#10: 3",
  "gk2-ngau-nhien#12 → ck2-de1#2: = 3 2", "ck2-de1#2 → gk2-ngau-nhien#14: y = −2x²", "ck2-de1#2 → gk2-ngau-nhien#14: = −2x² +", "ck2-de1#4 → gk2-de1#10: 4",
  "ck2-de1#4 → gk2-de2#8: với mọi x", "ck2-de1#4 → gk2-de2#8: mọi x ∈", "ck2-de1#4 → gk2-de2#8: x ∈ ℝ", "gk2-de2#10 → ck2-de1#4: x = −x²",
  "gk2-de2#10 → ck2-de1#4: = −x² +", "gk2-ngau-nhien#19 → ck2-de1#4: −x² + 4x", "ck2-de1#5 → gk2-de2#8: f x >", "ck2-de1#5 → gk2-de2#8: x > 0",
  "ck2-de1#5 → gk2-de2#8: > 0 với", "ck2-de1#5 → gk2-de2#8: 0 với mọi", "ck2-de1#5 → gk2-de2#8: với mọi x", "ck2-de1#5 → gk2-de2#10: < x <",
  "ck2-de1#5 → gk2-ngau-nhien#15: f x <", "ck2-de1#5 → gk2-ngau-nhien#15: x < 0", "ck2-de1#5 → gk2-ngau-nhien#15: < 0 với", "gk2-de2#11 → ck2-de1#6: 3",
  "ck2-de1#6 → gk2-de2#11: 2", "gk2-de2#13 → ck2-de1#6: 3", "gk2-ngau-nhien#21 → ck2-de1#6: 3", "gk2-ngau-nhien#22 → ck2-de1#6: 3", "gk2-ngau-nhien#23 → ck2-de1#6: 3",
  "gk2-ngau-nhien#24 → ck2-de1#6: 3", "ck2-ngau-nhien#6 → ck2-de1#6: 3", "gk2-de1#14 → ck2-de1#7: n = 3", "ck2-de1#7 → gk2-de1#14: n = 3", "ck2-de1#7 → gk2-de2#16: 1",
  "gk2-ngau-nhien#29 → ck2-de1#7: = 3 1", "gk2-de1#18 → ck2-de1#8: 5", "ck2-de1#8 → gk2-ngau-nhien#35: 2", "ck2-de2#8 → ck2-de1#8: 5", "ck2-ngau-nhien#8 → ck2-de1#8: 5",
  "ck2-de1#9 → gk2-de1#20: r = 4", "ck2-de1#9 → gk2-de2#20: x − 2", "ck2-de1#9 → gk2-de2#20: − 2 ²", "ck2-de1#9 → gk2-de2#20: + y +", "ck2-de1#10 → gk2-de2#20: − 2 ²",
  "ck2-de1#10 → gk2-de2#20: ² = 9", "ck2-de1#10 → gk2-ngau-nhien#43: 9", "ck2-de1#11 → gk2-de2#25: 9", "ck2-de1#12 → gk2-de1#23: x² 36 +",
  "ck2-de1#12 → gk2-de1#23: 36 + y²", "ck2-de2#21 → ck2-de1#21: 4", "ck2-de2#22 → ck2-de1#21: 4", "ck2-de2#23 → ck2-de1#21: 4", "gk2-de1#9 → ck2-de2#4: ∪ 5 +∞",
  "gk2-ngau-nhien#18 → ck2-de2#4: ∪ 5 +∞", "ck2-de2#4 → gk2-ngau-nhien#18: ∪ 5 +∞", "ck2-de2#5 → gk2-de2#8: f x >", "ck2-de2#5 → gk2-de2#8: x > 0",
  "ck2-de2#5 → gk2-de2#8: > 0 với", "ck2-de2#5 → gk2-de2#8: 0 với mọi", "ck2-de2#5 → gk2-de2#8: với mọi x", "ck2-de2#5 → gk2-de2#8: mọi x ∈",
  "ck2-de2#5 → gk2-de2#8: x ∈ ℝ", "ck2-de2#5 → gk2-ngau-nhien#15: f x <", "ck2-de2#5 → gk2-ngau-nhien#15: x < 0", "ck2-de2#5 → gk2-ngau-nhien#15: mọi x ≠",
  "ck2-de2#6 → gk2-ngau-nhien#21: 1", "ck2-de2#8 → gk2-de1#18: 45",
  "ck2-de2#8 → gk2-de2#17: 3", "ck2-de2#8 → gk2-ngau-nhien#34: + 1 =", "ck2-de2#8 → gk2-ngau-nhien#34: 1 = 0", "ck2-de2#8 → gk2-ngau-nhien#35: 2",
  "gk2-de1#21 → ck2-de2#9: x² + y²", "gk2-de1#21 → ck2-de2#9: + y² −", "gk2-de2#21 → ck2-de2#9: x² + y²", "gk2-de2#21 → ck2-de2#9: + y² −",
  "ck2-de2#9 → gk2-ngau-nhien#43: 9", "ck2-de1#9 → ck2-de2#9: x² + y²", "ck2-de1#9 → ck2-de2#9: + y² −", "ck2-de1#10 → ck2-de2#9: x² + y²",
  "ck2-ngau-nhien#10 → ck2-de2#9: x² + y²", "ck2-ngau-nhien#10 → ck2-de2#9: + y² −", "ck2-de2#10 → gk2-de2#20: − 2 ²", "ck2-de2#10 → gk2-ngau-nhien#39: x − 1",
  "ck2-de2#10 → gk2-ngau-nhien#39: − 1 ²", "ck2-de2#10 → gk2-ngau-nhien#41: ² = 25", "ck2-de2#10 → gk2-ngau-nhien#44: 2", "ck2-de1#10 → ck2-de2#10: 8",
  "ck2-de2#11 → gk2-de2#25: 9", "ck2-de2#12 → gk2-ngau-nhien#47: y² 64 =", "ck2-de2#12 → gk2-ngau-nhien#47: 64 = 1", "ck2-ngau-nhien#19 → ck2-de2#18: 8",
  "ck2-ngau-nhien#20 → ck2-de2#18: 8", "ck2-de1#22 → ck2-de2#21: không vượt quá", "ck2-ngau-nhien#38 → ck2-de2#21: không vượt quá",
  "ck2-ngau-nhien#4 → gk2-de2#8: f x >", "ck2-ngau-nhien#4 → gk2-de2#8: x > 0", "gk2-de2#10 → ck2-ngau-nhien#4: < x <", "ck2-ngau-nhien#4 → gk2-de2#10: < x <",
  "ck2-ngau-nhien#4 → gk2-ngau-nhien#15: f x <", "ck2-ngau-nhien#4 → gk2-ngau-nhien#15: x < 0", "ck2-de1#5 → ck2-ngau-nhien#4: < x <",
  "ck2-de1#5 → ck2-ngau-nhien#4: x < 4", "gk2-ngau-nhien#19 → ck2-ngau-nhien#5: ∪ 6 +∞", "ck2-ngau-nhien#6 → gk2-ngau-nhien#21: 1",
  "ck2-ngau-nhien#6 → gk2-ngau-nhien#22: √ 2x +", "gk2-de1#14 → ck2-ngau-nhien#7: + 2 =", "gk2-de1#14 → ck2-ngau-nhien#7: 2 = 0", "gk2-de2#15 → ck2-ngau-nhien#7: 2 = 0",
  "gk2-ngau-nhien#28 → ck2-ngau-nhien#7: 2 = 0", "gk2-ngau-nhien#30 → ck2-ngau-nhien#7: + 2 =", "gk2-de1#20 → ck2-ngau-nhien#9: x + 3",
  "gk2-de1#20 → ck2-ngau-nhien#9: + 3 ²", "gk2-de1#21 → ck2-ngau-nhien#9: y − 1", "ck2-ngau-nhien#9 → gk2-de2#20: + y +", "gk2-ngau-nhien#39 → ck2-ngau-nhien#9: y − 1",
  "ck2-ngau-nhien#9 → gk2-ngau-nhien#39: x − 1", "ck2-ngau-nhien#9 → gk2-ngau-nhien#39: − 1 ²", "ck2-ngau-nhien#9 → gk2-ngau-nhien#39: y − 1",
  "ck2-ngau-nhien#9 → gk2-ngau-nhien#41: ² = 25", "gk2-ngau-nhien#42 → ck2-ngau-nhien#9: y − 1", "ck2-de1#9 → ck2-ngau-nhien#9: + 3 ²",
  "gk2-de1#21 → ck2-ngau-nhien#10: y² − 6x", "ck2-ngau-nhien#10 → gk2-ngau-nhien#41: ² = 25", "gk2-de2#24 → ck2-ngau-nhien#12: 7", "gk2-de2#25 → ck2-ngau-nhien#12: 7",
  "gk2-ngau-nhien#46 → ck2-ngau-nhien#12: 7", "gk2-ngau-nhien#50 → ck2-ngau-nhien#12: 7", "ck2-de2#13 → ck2-ngau-nhien#13: 8", "ck2-de2#14 → ck2-ngau-nhien#13: 8",
  "ck2-de1#19 → ck2-ngau-nhien#32: 4", "ck2-de1#20 → ck2-ngau-nhien#32: 4",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// cùng chủ đề với kho giữa kì II (đề “Ôn chủ đề”): chỉ xét cặp một câu của kho này, một câu của kho kia
const cuaKhoNay = (q) => pool.questions.includes(q);
const loCD = doLo(pool.questions.filter((q) => ON.includes(q.topic)).concat(gk2Q), (q) => ten.get(q.q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + loCD.chuLo.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.chuLo.filter((s_) => !DA_XEM_CHU_DE.includes(s_)), [], "đáp án bằng chữ có ở câu cùng chủ đề của kho giữa kì II đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD.lo, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Một trường mở lớp năng khiếu thể thao"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Một ổ khoá số có 4 vòng số"), gia(khac, "Tổng cộng được 4 500 cách.")]), [4500]);
  assert.deepEqual(thuLo([tim("Một ổ khoá số có 4 vòng số"), gia(khac, "Có 4 500 cách.")]), []);
  assert.deepEqual(thuLo([tim("có đúng 2 người biết tiếng Anh"), gia(khac, "Xác suất là 5/14.")]), ["5/14"]);
  assert.deepEqual(thuLo([tim("có đúng 2 người biết tiếng Anh"), gia(khac, "Ta có 5/14 · 2 = 5/7.")]), []);
  assert.deepEqual(thuLo([tim("Tìm hệ số của x³ trong khai triển của (1 − 2x)⁵."), gia(khac, "Hệ số bằng −80.")]), ["−80"]); }

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II: đề bài, chuỗi 6 từ của đề bài (bỏ cụm chung của môn), đáp án ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/toan12-ck2.js)
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H_ = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H_[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H_;
  };
  const co = (H_, h) => { let l = 0, r = H_.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H_[m] === h) return true; if (H_[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H_ = bang(chuDs.get(ds), k, () => { const hs_ = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs_.reduce((a, h) => a + h.length, 0)); let i = 0; hs_.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H_, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...CHU_DE, "hàm số", "hàm số bậc hai", "dấu của tam thức bậc hai", "phương trình quy về phương trình bậc hai", "phương trình đường thẳng",
  "vị trí tương đối giữa hai đường thẳng. góc và khoảng cách", "đường tròn trong mặt phẳng toạ độ", "ba đường conic", "quy tắc đếm", "hoán vị, chỉnh hợp và tổ hợp",
  "biến cố và định nghĩa cổ điển của xác suất", "thực hành tính xác suất theo định nghĩa cổ điển", "mỗi ý sau đúng hay sai", "trong mặt phẳng toạ độ oxy",
  // tên gọi, thuật ngữ của Bài 15–22 và cách hỏi chung của môn (như tests/toan10-gk2.js)
  "tập xác định của hàm số", "tập giá trị của hàm số", "trục đối xứng", "cho tam thức bậc hai", "tam thức bậc hai", "tập nghiệm của bất phương trình",
  "tập nghiệm của phương trình", "khẳng định nào dưới đây đúng", "bình phương hai vế", "vectơ pháp tuyến", "vectơ chỉ phương", "phương trình tham số",
  "phương trình tổng quát", "phương trình chính tắc", "đường thẳng đi qua hai điểm", "đường thẳng đi qua điểm", "vị trí tương đối", "góc giữa hai đường thẳng",
  "khoảng cách từ điểm", "hai tiêu điểm", "tiêu cự", "tiêu điểm", "đường chuẩn", "đi qua điểm nào dưới đây", "trình bày lời giải", "giá trị nhỏ nhất bằng",
  "giá trị lớn nhất bằng", "đạt giá trị lớn nhất tại hoành độ đỉnh", "đạt giá trị nhỏ nhất tại hoành độ đỉnh", "có tâm i và bán kính r", "là phương trình của một đường tròn",
  "phương trình của một đường tròn", "điểm nào dưới đây", "phương trình nào dưới đây", "bất phương trình f(x) ≤ 0 có đúng", "có đồ thị là parabol", "là parabol trong hình vẽ",
  // tên gọi, thuật ngữ, cách hỏi chung của Bài 23–27 (như sách)
  "quy tắc cộng", "quy tắc nhân", "sơ đồ hình cây trong hình", "sơ đồ hình cây", "hoán vị", "chỉnh hợp chập", "tổ hợp chập", "theo công thức nhị thức newton",
  "công thức nhị thức newton", "nhị thức newton", "trong khai triển của", "trong khai triển", "số hạng không chứa x", "hệ số của", "không gian mẫu của phép thử",
  "không gian mẫu gồm", "không gian mẫu", "kết quả đồng khả năng", "kết quả thuận lợi", "xác suất cần tìm là", "tính xác suất để", "tính xác suất của các biến cố",
  "biến cố đối của biến cố", "biến cố đối", "định nghĩa cổ điển của xác suất", "ý nghĩa thực tế của xác suất", "gieo một con xúc xắc cân đối", "gieo hai con xúc xắc cân đối",
  "con xúc xắc", "lấy ngẫu nhiên đồng thời", "chọn ngẫu nhiên", "xếp ngẫu nhiên", "có bao nhiêu số tự nhiên", "lập được bao nhiêu số tự nhiên", "có bao nhiêu cách chọn",
  "có bao nhiêu cách", "chữ số hàng trăm", "chữ số hàng chục", "chữ số hàng đơn vị", "thành một hàng ngang", "đứng cạnh nhau", "ngồi cạnh nhau",
  "dòng đầu ghi số chấm của con thứ hai, cột đầu ghi số chấm của con thứ nhất", "số chấm xuất hiện", "tổng số chấm", "mỗi kết quả là một cặp"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
{
  const baoGk2 = [], close = (a, b) => Math.abs((typeof a === "number" ? a : toNum(fr(a))) - (typeof b === "number" ? b : toNum(fr(b)))) < 1e-9;
  pool.questions.filter((q) => ON.includes(q.topic)).forEach((q) => gk2Q.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q.q) + " ~ " + ten.get(p.q) + ": ";
    assert.notEqual(gocChu(q.q), gocChu(p.q), at + "đề bài trùng câu của kho giữa kì II");
    const c6 = chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho giữa kì II: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(gocChu(q.o[0]), gocChu(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), at + "đáp án số trùng câu của kho giữa kì II");
    chuoi(q.q, 5).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " ")).forEach((c) => baoGk2.push(at + c));
  }));
  if (process.env.DO_GK2) console.log("Chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + [...new Set(baoGk2)].join("\n"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-10-tap-2/.test(f)), "OnUp-Book có Toán 10 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  // đa thức sau “y =”, “f(x) =”, “S(x) =” không là hàm của ví dụ, bài tập trong sách Toán 10 (dò trong chữ OCR đã bỏ khoảng trắng;
  // số mũ khớp một kí tự bất kì hoặc không có vì chữ OCR hay đọc sai số mũ)
  const toan = SACH.filter((f) => /toan-10/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|");
  const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => ("⁰¹²³⁴⁵⁶⁷⁸⁹".includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
  const hamSach = new Set();
  kho.forEach((q) => chu(q).forEach((s) => { for (const m of s.matchAll(/(?:y|f\(x\)|P\(x\)|T\(t\)|S\(x\)) = ([^.,;:|?]+?)(?=[.,;:|?]| trên| có| với| và| là| khi| bằng| đạt| dương| đồng| nghịch| nhận| \(|$)/g)) {
    const e = m[1].trim(); if (/\d/.test(e) && /[−+]/.test(e) && e.replace(/\s+/g, "").length >= 6 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); } }));
  assert.deepEqual([...hamSach], [], "hàm số trùng hàm của ví dụ, bài tập trong sách Toán 10");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác (cả kho giữa kì II cùng file); đề bài
   không có chuỗi 6 từ nào trùng đề bài câu của 9-toan.js, 12-toan.js (lời giao việc) và của kho giữa kì II cùng file ---------- */
{
  const ngoai = (b) => !(b.file === "10-toan.js" && /^toan10-ck2-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan9 = BANKS.filter((b) => b.file === "9-toan.js" || b.file === "12-toan.js" || (b.file === "10-toan.js" && /^toan10-gk2-/.test(b.id))).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(gan9, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 12-toan.js, kho Toán 10 giữa kì II");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + new Set(hinh.map((q) => q.svg)).size + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + nhomCD(MOI) + " câu Bài 23–27, " + nhomCD(ON) + " câu ôn); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
