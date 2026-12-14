// Tính lại đáp án ngân hàng Toán 10 giữa kì II (data/banks/10-toan.js): hai đề cố định toan10-gk2-de1, toan10-gk2-de2 và các câu
// riêng của đề ngẫu nhiên toan10-gk2-ngau-nhien (Phiên N10-gk2-toan; Toán 10 tập hai, Bài 15–22). Mỗi câu khớp đúng một mục kiểm tra
// (theo chữ has trong đề bài), mục đó đọc số liệu, biểu thức trong đề rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả),
// đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Chương VI: hàm số (tập xác định thử bằng số tại các mốc và trên lưới dày, đồng biến, nghịch biến thử bằng số; đường gấp khúc đọc
// trên hình), hàm số bậc hai (đa thức hệ số hữu tỉ: đỉnh, trục đối xứng, bề lõm, khoảng đơn điệu, giá trị lớn nhất, nhỏ nhất; đồ thị
// trên lưới: tìm lại hàm số bậc hai từ đường cong rồi khớp từng điểm), dấu của tam thức bậc hai (tập nghiệm của bất phương trình tính
// bằng số hữu tỉ, so với tập trong lựa chọn tại mọi mốc; bảng xét dấu đọc lại), phương trình chứa căn (bình phương hai vế, nghiệm hữu
// tỉ, thử lại từng nghiệm). Chương VII: đa thức hai biến x, y hệ số hữu tỉ cho đường thẳng, đường tròn, elip, hypebol, parabol
// (vectơ pháp tuyến, chỉ phương, phương trình tham số, tổng quát, vị trí tương đối, góc, khoảng cách, tâm và bán kính, tiếp tuyến,
// tiêu điểm, tiêu cự, đường chuẩn); hình trên lưới ô vuông (đường thẳng, đường tròn, conic: mọi điểm của đường cong thoả phương trình và
// đường cong vẽ đủ; điểm có nhãn đúng toạ độ). Cuối cùng: mức độ, ma trận (hai đề cố định chia đúng ma trận, câu riêng chia gấp đôi; rút
// thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), chủ đề nào cũng có ít nhất 10 câu chấm tự động, câu tự luận chỉ ở ô
// Vận dụng rút 1 câu, đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất
// ở không quá một phần ba, không ít hơn một phần sáu số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề, chữ trong hình vừa khung và
// không đè nhau, dò lộ đáp án giữa mọi cặp câu (đề “Ôn chủ đề” rút chung cả chủ đề) và với lời dặn, đề bài không gần trùng câu của
// 9-toan.js, 12-toan.js, và nếu có ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; đa thức
// sau “y =”, “f(x) =” không là hàm của ví dụ, bài tập trong sách Toán 10) và với câu của mọi kho khác.
// Chạy: node tests/toan10-gk2.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan10-gk2-ngau-nhien";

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
  const toks = []; let i = 0; const SUP = { "²": 2, "³": 3, "⁴": 4 };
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
const SO_CHU = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5 };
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

/* ---------- kiểm tra từng câu ---------- */
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const ABC = (q) => { const P = {}; [...q.q.matchAll(/([A-Z])(\(−?\d+; −?\d+\))/g)].forEach((m) => { P[m[1]] = vec(m[2]); }); return P; };
const CHECKS = [
  // Bài 15. Hàm số
  { has: "xác định trên đoạn [−3; 4] và có đồ thị là đường gấp khúc", right: (q) => { const v = gapKhuc(q, "[−3; 4]"); return theo(q, /^\((.+); (.+)\)$/, (k) => donDieuGK(v, frVC(k[1]), frVC(k[2]), /đồng biến/.test(q.q) ? 1 : -1)); } },
  { has: "Đồ thị của hàm số y = (2x + 3)/(x − 1) đi qua điểm nào", right: (q) => { const f = hs(/hàm số y = (.+) đi qua/.exec(q.q)[1]); return theo(q, /^\((.+); (.+)\)$/, (k) => { const x = fr(k[1]); return pEval(f.Q, x).n !== 0 && eq(rfEval(f, x), fr(k[2])); }); } },
  { has: "f(x) = x² − 3x nếu x ≥ 0 và f(x) = 2x + 5 nếu x < 0", right: (q) => { const m = /f\(x\) = (.+) nếu x ≥ 0 và f\(x\) = (.+) nếu x < 0\. Tính f\((.+)\) \+ f\((.+)\)\.$/.exec(q.q); const f = (x) => rfEval(hs(cmp(x, F(0)) >= 0 ? m[1] : m[2]), x); return add(f(fr(m[3])), f(fr(m[4]))); } },
  { has: "Coi lượng mưa (mm) là hàm số của ngày", right: (q) => { const v = [...q.q.matchAll(/ngày \d: (\d+) mm mưa/g)].map((m) => +m[1]), T = new Set(v); assert.equal(v.length, 5); return theo(q, /^\{(.+)\}$/, (k) => { const s = k[1].split("; ").map(Number); return s.length === T.size && new Set(s).size === s.length && s.every((x) => T.has(x)); }); } },
  { has: "Tập xác định của hàm số y = √(2x − 6) + 1/(x − 5) là", right: (q) => txd(q, /hàm số y = (.+) là$/) },
  { has: "Cho hàm số f(x) = √(x + 2). Mỗi ý", right: (q) => { const f = hsR(/f\(x\) = (.+)\. Mỗi/.exec(q.q)[1]); return q.o.map((s) => menhDeR(s, f)); } },
  { has: "hàm số nào đồng biến trên khoảng (0; +∞)?", right: (q) => theo(q, /^y = (.+)$/, (k) => donDieuSo(hsR(k[1]), F(0), Infinity, 1)) },
  { has: "xác định trên đoạn [−2; 3] và có đồ thị là đường gấp khúc", right: (q) => { const v = gapKhuc(q, "[−2; 3]"), ys = v.map((p) => p[1]); const lo_ = ys.reduce((a, b) => (cmp(a, b) <= 0 ? a : b)), hi = ys.reduce((a, b) => (cmp(a, b) >= 0 ? a : b)); return theo(q, /^\[(.+); (.+)\]$/, (k) => eq(fr(k[1]), lo_) && eq(fr(k[2]), hi)); } },
  { has: "Một hãng taxi tính giá cước như sau", right: (q) => { const m = /(\d+) km đầu tiên giá ([\d ]+) đồng; từ trên \1 km đến (\d+) km, mỗi kilômét giá ([\d ]+) đồng; từ trên \3 km, mỗi kilômét giá ([\d ]+) đồng\..* Tính T\((\d+)\)\.$/.exec(q.q); assert.ok(m, "đề taxi");
    const [k1, p1, k2, p2, p3, x] = m.slice(1).map(fr); assert.ok(cmp(x, k2) > 0); return div(add(add(mul(k1, p1), mul(sub(k2, k1), p2)), mul(sub(x, k2), p3)), F(1000)); } },
  { has: "Hàm số y = √(x − m) (m là tham số) cần xác định với mọi x thuộc khoảng (1; 5)", right: (q) => { const m = /khoảng \((.+); (.+)\)\. Trong đoạn \[(.+); (.+)\] có bao nhiêu số nguyên m/.exec(q.q), [c, d, a, b] = m.slice(1).map((s) => toNum(fr(s)));
    let dem = 0; for (let k = a; k <= b; k++) { let ok = true; for (let i = 1; i < 4000; i++) if (c + (d - c) * i / 4000 - k < 0) ok = false; if (ok) dem++; } return dem; } },
  { has: "Một cửa hàng in ảnh tính tiền như sau", right: (q) => { const m = /(\d+) ảnh đầu tiên giá ([\d ]+) đồng mỗi ảnh, từ ảnh thứ (\d+) trở đi giá ([\d ]+) đồng mỗi ảnh/.exec(q.q), [k, p1, k1, p2] = m.slice(1).map(fr); assert.ok(eq(k1, add(k, F(1))));
    const T = (x) => div(add(mul(k, p1), mul(sub(x, k), p2)), F(1000)); return theo(q, /^T\(x\) = (.+)$/, (o) => { const f = hs(o[1]); return [21, 25, 40, 100].every((x) => eq(rfEval(f, F(x)), T(F(x)))); }); } },
  { has: "Một công ty cấp nước tính tiền nước sinh hoạt hằng tháng", right: (q) => { const m = /(\d+) m³ đầu tiên giá ([\d ]+) đồng mỗi mét khối; từ trên \1 m³ đến (\d+) m³ giá ([\d ]+) đồng mỗi mét khối; trên \3 m³ giá ([\d ]+) đồng mỗi mét khối\..* Tính y khi x = (\d+)\.$/.exec(q.q); assert.ok(m, "đề tiền nước");
    const [k1, p1, k2, p2, p3, x] = m.slice(1).map(fr); assert.ok(cmp(x, k2) > 0); return div(add(add(mul(k1, p1), mul(sub(k2, k1), p2)), mul(sub(x, k2), p3)), F(1000)); } },
  // Bài 16. Hàm số bậc hai
  { has: "Parabol y = 4x² − 20x + 7 có trục đối xứng là đường thẳng", right: (q) => { const P = daThuc(q, /^Parabol y = (.+) có trục/); return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), dinhX(P))); } },
  { has: "Đồ thị của hàm số bậc hai y = f(x) là parabol trong hình vẽ. Hàm số này nghịch biến", right: (q) => { const P = bacHaiHinh(doc(q, docDoThi, "hình"), "hình"); return theo(q, /^\((.+); (.+)\)$/, (k) => donDieuTren(RF(P), frVC(k[1]), frVC(k[2]), -1)); } },
  { has: "Đỉnh của parabol y = 2x² − 12x + 11 là điểm", right: (q) => { const P = daThuc(q, /parabol y = (.+) là điểm$/); return theo(q, /^\((.+); (.+)\)$/, (k) => eq(fr(k[1]), dinhX(P)) && eq(fr(k[2]), dinhY(P))); } },
  { has: "Parabol y = 4x² − 3x + 7 cắt trục tung tại điểm", right: (q) => { const P = daThuc(q, /^Parabol y = (.+) cắt trục tung/); return theo(q, /^\((.+); (.+)\)$/, (k) => fr(k[1]).n === 0 && eq(fr(k[2]), P[0])); } },
  { has: "Hàm số nào dưới đây là hàm số bậc hai?", right: (q) => theo(q, /^y = (.+)$/, (k) => { const f = hs(k[1]); return deg(f.Q) === 0 && deg(f.P) === 2; }) },
  { has: "Khẳng định nào dưới đây về parabol y = −x² + 6x − 2 là đúng?", right: (q) => { const P = daThuc(q, /parabol y = (.+) là đúng\?$/), a = P[2].n, d = toNum(sub(mul(P[1], P[1]), mul(F(4), mul(P[2], P[0]))));
    const dung = { "Parabol cắt trục hoành tại hai điểm": d > 0, "Parabol quay bề lõm lên trên": a > 0, "Đỉnh của parabol nằm dưới trục hoành": dinhY(P).n < 0, "Parabol không cắt trục tung": false };
    return theo(q, /^(.+)$/, (k) => { assert.ok(k[1] in dung, "lựa chọn lạ " + k[1]); return dung[k[1]]; }); } },
  { has: "Viết hàm số y = (x − 2)(5 − x) dưới dạng y = ax² + bx + c", right: (q) => { const P = daThuc(q, /Viết hàm số y = (.+) dưới dạng/); return theo(q, /^a = (.+), b = (.+), c = (.+)$/, (k) => eq(fr(k[1]), P[2]) && eq(fr(k[2]), P[1]) && eq(fr(k[3]), P[0])); } },
  { has: "có đồ thị như hình vẽ. Hàm số đạt giá trị lớn nhất bằng bao nhiêu?", right: (q) => { const P = bacHaiHinh(doc(q, docDoThi, "hình"), "hình"); assert.ok(P[2].n < 0, "parabol phải quay bề lõm xuống"); return theoSo(q, dinhY(P)); } },
  { has: "Cho hàm số y = ax² + bx + c có đồ thị là parabol như hình vẽ. Mỗi ý", right: (q) => { const P = bacHaiHinh(doc(q, docDoThi, "hình"), "hình"); return q.o.map((s) => menhDePB(s, P)); } },
  { has: "Hàm số nào dưới đây có đồ thị là parabol trong hình vẽ?", right: (q) => { const g = doc(q, docDoThi, "hình"); bacHaiHinh(g, "hình"); return theo(q, /^y = (.+)$/, (k) => khopDoThi(g, hs(k[1]))); } },
  { has: "Hàm số y = x² + 6x + 4 đồng biến trên khoảng nào dưới đây?", right: (q) => { const P = daThuc(q, /^Hàm số y = (.+) đồng biến/); return theo(q, /^\((.+); (.+)\)$/, (k) => donDieuTren(RF(P), frVC(k[1]), frVC(k[2]), 1)); } },
  { has: "Hàm số y = 2x² − 6x + 1 có giá trị nhỏ nhất bằng bao nhiêu?", right: (q) => { const P = daThuc(q, /^Hàm số y = (.+) có giá trị nhỏ nhất/); assert.ok(P[2].n > 0); return dinhY(P); } },
  { has: "Từ một tấm tôn hình chữ nhật rộng 60 cm", essay: (q) => { const L = so(q, /rộng (\d+) cm/), P = [F(0), L, F(-2)], x0 = dinhX(P), S = dinhY(P), l = fmtSo(L), a = fmtSo(x0), s = fmtSo(S);
    assert.ok(cmp(x0, F(0)) > 0 && cmp(x0, div(L, F(2))) < 0);
    essayCheck(q, ["S(x) = x(" + l + " − 2x) = −2x² + " + l + "x", "x = −" + l + "/(2 · (−2)) = " + a, "S(" + a + ") = " + a + " · " + fmtSo(sub(L, mul(F(2), x0))) + " = " + s + " (cm²)"], ["Đáp số: x = " + a + " cm; diện tích lớn nhất " + s + " cm²."]); } },
  { has: "T(t) = −0,05t² + 1,4t + 20", right: (q) => { const f = hs(/T\(t\) = (.+), trong đó/.exec(q.q)[1], "t"), P = f.P, t0 = dinhX(P), a = so(q, /, (\d+) ≤ t/), b = so(q, /≤ t ≤ (\d+)\./);
    assert.ok(P[2].n < 0 && cmp(t0, a) >= 0 && cmp(t0, b) <= 0, "đỉnh phải nằm trong đoạn thời gian"); return dinhY(P); } },
  { has: "Một tam giác vuông có tổng độ dài hai cạnh góc vuông bằng 14 cm", right: (q) => { const s = so(q, /cạnh góc vuông bằng (\d+) cm/); return dinhY([F(0), div(s, F(2)), F(-1, 2)]); } },
  { has: "Parabol y = ax² + bx + c có đỉnh I(1; 6) và cắt trục tung tại điểm có tung độ 4", right: (q) => { const m = /đỉnh I\((.+); (.+)\) và cắt trục tung tại điểm có tung độ (.+)\. Parabol/.exec(q.q), [x0, y0, c] = m.slice(1).map(fr);
    return theo(q, /^y = (.+)$/, (k) => { const P = daThuc0(k[1]); return P.length === 3 && eq(dinhX(P), x0) && eq(dinhY(P), y0) && eq(P[0], c); }); } },
  // Bài 17. Dấu của tam thức bậc hai
  { has: "Tam thức bậc hai f(x) có bảng xét dấu như hình vẽ", right: (q) => { const b = doc(q, docBBT, "bảng"), op = /Bất phương trình f\(x\) ([<>≤≥]) 0/.exec(q.q)[1];
    assert.ok(b.pts.length === 4 && b.mark[1] === "0" && b.mark[2] === "0" && b.sg[0] === b.sg[2] && b.sg[1] === -b.sg[0], "bảng xét dấu của tam thức có hai nghiệm");
    const dau = (x) => { const i = b.pts.findIndex((p) => p.x !== -Infinity && p.x !== Infinity && eq(p.x, x)); if (i > 0) return 0; return b.sg[b.pts.findIndex((p, j) => j && lt(x, p.x)) - 1]; };
    return theo(q, /^(.+)$/, (k) => thuTap((x) => SS[op](dau(x)), tap(k[1]), b.pts.slice(1, -1).map((p) => p.x))); } },
  { has: "Cho tam thức bậc hai f(x) = 2x² − 4x + 5. Khẳng định", right: (q) => { const P = daThuc(q, /f\(x\) = (.+)\. Khẳng định/); return theo(q, /^(.+)$/, (k) => menhDeTT(k[1], P)); } },
  { has: "Cho tam thức bậc hai f(x) = −4x² + 12x − 9. Khẳng định", right: (q) => { const P = daThuc(q, /f\(x\) = (.+)\. Khẳng định/); return theo(q, /^(.+)$/, (k) => menhDeTT(k[1], P)); } },
  { has: "Số x = 2 là một nghiệm của bất phương trình nào dưới đây?", right: (q) => { const x = so(q, /^Số x = (.+) là một nghiệm/); return theo(q, /^(.+)$/, (k) => datBPT(bpt(k[1]))(x)); } },
  { has: "Tập nghiệm của bất phương trình x² − 3x − 10 ≤ 0 là", right: (q) => tapBPT(q, /bất phương trình (.+) là$/) },
  { has: "Cho tam thức bậc hai f(x) = −3x² + 5x + 2. Mỗi ý", right: (q) => { const P = daThuc(q, /f\(x\) = (.+)\. Mỗi/); return q.o.map((s) => menhDeTT(s, P)); } },
  { has: "Bất phương trình 2x² − 5x − 12 < 0 có bao nhiêu nghiệm nguyên?", right: (q) => { const b = bpt(/^Bất phương trình (.+) có bao nhiêu/.exec(q.q)[1]); return demNguyen(b.P, b.op); } },
  { has: "Tập nghiệm của bất phương trình −x² + 2x + 15 < 0 là", right: (q) => tapBPT(q, /bất phương trình (.+) là$/) },
  { has: "Tam thức f(x) = x² − 2(m − 1)x + m + 5 dương với mọi x ∈ ℝ khi tham số m", right: (q) => { const src = /^Tam thức f\(x\) = (.+) dương với mọi x ∈ ℝ khi/.exec(q.q)[1]; let dem = 0;
    for (let k = -60; k <= 60; k++) { const P = daThuc0(src, { m: F(k) }), a = P[2] || F(0); if (a.n > 0 ? toNum(sub(mul(P[1] || F(0), P[1] || F(0)), mul(F(4), mul(a, P[0] || F(0))))) < 0 : false) dem++; } return dem; } },
  { has: "lợi nhuận khi bán x trăm sản phẩm là P(x) = −x² + 30x − 200", right: (q) => { const P = daThuc(q, /P\(x\) = (.+) \(triệu đồng\)/), z = nghiem(P); return theo(q, /^(.+)$/, (k) => thuTap((x) => pEval(P, x).n > 0, tapBDT(k[1]), z)); } },
  { has: "Tập xác định của hàm số y = √(−x² + 4x + 12) là", right: (q) => txd(q, /hàm số y = (.+) là$/) },
  { has: "Một đoạn dây thép dài 20 cm được uốn thành khung hình chữ nhật", right: (q) => { const L = so(q, /dài (\d+) cm/), S = so(q, /lớn hơn (\d+) cm²/), h = div(L, F(2)); let dem = 0; for (let x = 1; cmp(F(x), h) < 0; x++) if (cmp(mul(F(x), sub(h, F(x))), S) > 0) dem++; return dem; } },
  // Bài 18. Phương trình quy về phương trình bậc hai
  { has: "Bình phương hai vế của phương trình √(2x² − 3x − 1) = √(x² + 2x − 7)", right: (q) => { const e = canPT(/phương trình (.+) rồi thu gọn/.exec(q.q)[1]); return theo(q, /^(.+) = 0$/, (k) => tiLe(daThuc0(k[1]), e.P)); } },
  { has: "Số nào dưới đây là nghiệm của phương trình √(x² + 5) = x + 1?", right: (q) => { const e = canPT(/phương trình (.+)\?$/.exec(q.q)[1]); return theo(q, /^(.+)$/, (k) => e.nghiem.some((x) => eq(x, fr(k[1])))); } },
  { has: "Phương trình √(x² − 3) = √(2x) có bao nhiêu nghiệm?", right: (q) => theoSo(q, canPT(/^Phương trình (.+) có bao nhiêu nghiệm\?$/.exec(q.q)[1]).nghiem.length) },
  { has: "Phương trình chứa căn nào sau đây có nghiệm x = 3?", right: (q) => { const x = toNum(so(q, /có nghiệm x = (.+)\?$/)); return theo(q, /^(.+) = (.+)$/, (k) => { const L = hsR(k[1])(x), R = hsR(k[2])(x); return Number.isFinite(L) && gan(L, R); }); } },
  { has: "Tính tổng các nghiệm của phương trình √(2x² − 5x + 1) = √(x² + 2x − 5).", right: (q) => canPT(/phương trình (.+)\.$/.exec(q.q)[1]).nghiem.reduce((s, x) => add(s, x), F(0)) },
  { has: "Tập nghiệm của phương trình √(x² + 2x + 4) = 2x − 2 là", right: (q) => { const e = canPT(/phương trình (.+) là$/.exec(q.q)[1]); return theo(q, /^S = (.+)$/, (k) => thuTap((x) => e.nghiem.some((r) => eq(r, x)), tap(k[1]), e.ung)); } },
  { has: "Cho phương trình √(x² − 4x + 7) = √(3x − 3). Mỗi ý", right: (q) => { const e = canPT(/phương trình (.+)\. Mỗi/.exec(q.q)[1]); return q.o.map((s) => menhDeCan(s, e)); } },
  { has: "Tính tích các nghiệm của phương trình √(3x² + 2x − 7) = 2x − 1.", right: (q) => canPT(/phương trình (.+)\.$/.exec(q.q)[1]).nghiem.reduce((s, x) => mul(s, x), F(1)) },
  { has: "rồi rẽ vuông góc đi tiếp 3 km theo đường thẳng CB", right: (q) => { const b = so(q, /đi tiếp (\d+) km/), d = so(q, /dài hơn quãng đường An đi (\d+) km/);
    const e = canPT("√(x² + " + fmtSo(mul(b, b)) + ") = x + " + fmtSo(sub(b, d))), x = e.nghiem.filter((v) => v.n > 0); assert.equal(x.length, 1); return theo(q, /^(.+) km$/, (k) => eq(fr(k[1]), x[0])); } },
  { has: "hai con đường thẳng tạo với nhau góc 60°", right: (q) => { const a = so(q, /cách O (\d+) km; điểm B/), d = so(q, /dài hơn đoạn OB (\d+) km/);
    const e = canPT("√(x² − " + fmtSo(a) + "x + " + fmtSo(mul(a, a)) + ") = x + " + fmtSo(d)), x = e.nghiem.filter((v) => v.n > 0); assert.equal(x.length, 1); return x[0]; } },
  { has: "Một màn hình hình chữ nhật có chiều rộng ngắn hơn chiều dài 2 dm", right: (q) => { const w = so(q, /ngắn hơn chiều dài (\d+) dm/), d = so(q, /dài hơn chiều dài (\d+) dm/);
    const e = canPT("√(x² + (x − " + fmtSo(w) + ")²) = x + " + fmtSo(d)), x = e.nghiem.filter((v) => cmp(v, w) > 0); assert.equal(x.length, 1); return theo(q, /^(.+) dm$/, (k) => eq(fr(k[1]), x[0])); } },
  { has: "(m là tham số) có một nghiệm x = 2. Tìm nghiệm còn lại", right: (q) => { const r = /phương trình (.+) \(m là tham số\) có một nghiệm x = (.+)\. Tìm/.exec(q.q), x0 = fr(r[2]), ms = [];
    const [, A_, B_] = /^√\((.+)\) = (.+)$/.exec(r[1]); // x₀ là nghiệm: A(x₀) = B(x₀)² và B(x₀) ≥ 0
    for (let k = -40; k <= 40; k++) { const A = hs(A_, "x", { m: F(k) }), B = hs(B_, "x", { m: F(k) }), b = rfEval(B, x0); if (b.n >= 0 && eq(rfEval(A, x0), mul(b, b))) ms.push(k); }
    assert.equal(ms.length, 1, "m phải duy nhất"); const kq = canPT(r[1], { m: F(ms[0]) }).nghiem.filter((x) => !eq(x, x0)); assert.equal(kq.length, 1); return kq[0]; } },
  // Bài 19. Phương trình đường thẳng
  { has: "cho đường thẳng Δ: 3x − 5y + 2 = 0. Một vectơ pháp tuyến của Δ là", right: (q) => { const d = dt(/Δ: (.+)\. Một vectơ/.exec(q.q)[1]); return theo(q, /^n = (.+)$/, (k) => cungPhuong(vec(k[1]), [d[0], d[1]])); } },
  { has: "đi qua điểm M(4; −1) và có vectơ chỉ phương u = (2; 3) là", right: (q) => { const M = v2(/điểm M(\(.+?\))/, q), u = v2(/u = (\(.+?\))/, q); return theo(q, /^(\{.+\})$/, (k) => { const t = dtTS(k[1]); return cungPhuong(t.u, u) && thuocDT(M, dt(k[1])); }); } },
  { has: "Đường thẳng d: {x = −2 + t; y = 5 − 4t} có một vectơ chỉ phương là", right: (q) => { const t = dtTS(/d: (\{.+?\})/.exec(q.q)[1]); return theo(q, /^u = (.+)$/, (k) => cungPhuong(vec(k[1]), t.u)); } },
  { has: "Đường thẳng đi qua điểm A(−3; 2) và nhận n = (4; 1) làm vectơ pháp tuyến", right: (q) => { const d = quaDiem(v2(/n = (\(.+?\))/, q), v2(/điểm A(\(.+?\))/, q)); return theo(q, /^(.+ = 0)$/, (k) => trungDT(dt(k[1]), d)); } },
  { has: "Điểm nào dưới đây thuộc đường thẳng Δ: 2x + 3y − 7 = 0?", right: (q) => { const d = dt(/Δ: (.+)\?$/.exec(q.q)[1]); return theo(q, /^(\(.+\))$/, (k) => thuocDT(vec(k[1]), d)); } },
  { has: "có một vectơ pháp tuyến n = (2; −7). Vectơ nào dưới đây là một vectơ chỉ phương", right: (q) => { const n = v2(/n = (\(.+?\))/, q); return theo(q, /^u = (.+)$/, (k) => { const u = vec(k[1]); return !khongVec(u) && add(mul(u[0], n[0]), mul(u[1], n[1])).n === 0; }); } },
  { has: "Trong hình vẽ, đường thẳng Δ đi qua hai điểm A và B", right: (q) => { const D = doc(q, hinhDT, "hình"); return theo(q, /^u = (.+)$/, (k) => cungPhuong(vec(k[1]), vSub(D.B, D.A))); } },
  { has: "Đường thẳng Δ: {x = 1 − 3t; y = 2 + t} đi qua điểm nào dưới đây?", right: (q) => { const d = dt(/Δ: (\{.+?\})/.exec(q.q)[1]); return theo(q, /^(\(.+\))$/, (k) => thuocDT(vec(k[1]), d)); } },
  { has: "cho tam giác ABC với A(1; 4), B(−2; −2), C(4; 0)", right: (q) => { const P = ABC(q), BC = vSub(P.C, P.B), dBC = quaDiem([BC[1], neg(BC[0])], P.B), N = [div(add(P.B[0], P.C[0]), F(2)), div(add(P.B[1], P.C[1]), F(2))];
    return q.o.map((s) => { let m;
      if ((m = /^Vectơ (\(.+\)) là một vectơ (pháp tuyến|chỉ phương) của đường thẳng BC$/.exec(s))) return cungPhuong(vec(m[1]), m[2] === "pháp tuyến" ? [dBC[0], dBC[1]] : BC);
      if ((m = /^Đường thẳng BC có phương trình (.+)$/.exec(s))) return trungDT(dt(m[1]), dBC);
      if ((m = /^Đường thẳng qua A vuông góc với BC có phương trình (.+)$/.exec(s))) return trungDT(dt(m[1]), quaDiem(BC, P.A));
      if ((m = /^Đường thẳng nối A với trung điểm của BC có phương trình (.+)$/.exec(s))) { const e = dt(m[1]); return thuocDT(P.A, e) && thuocDT(N, e); }
      throw new Error("không hiểu mệnh đề: " + s); }); } },
  { has: "Đường thẳng đi qua hai điểm P(2; −1) và Q(5; 3) có phương trình tổng quát dạng ax + by − 11 = 0", right: (q) => { const P = v2(/P(\(.+?\))/, q), Q_ = v2(/Q(\(.+?\))/, q), c = so(q, /ax \+ by − (\d+) = 0/), u = vSub(Q_, P);
    let d = quaDiem([u[1], neg(u[0])], P); const k = div(neg(c), d[2]); d = d.map((v) => mul(v, k)); assert.ok(thuocDT(Q_, d) && eq(d[2], neg(c))); return add(d[0], d[1]); } },
  { has: "Đường thẳng Δ: {x = 3 + 2t; y = −1 + 5t} có phương trình tổng quát là", right: (q) => { const d = dt(/Δ: (\{.+?\})/.exec(q.q)[1]); return theo(q, /^(.+ = 0)$/, (k) => trungDT(dt(k[1]), d)); } },
  { has: "Cho đường thẳng d: x − 4y + 1 = 0 và điểm M(2; 3). Đường thẳng qua M, song song với d", right: (q) => { const M = v2(/M(\(.+?\))/, q), d = dt(/d: (.+?) và điểm M/.exec(q.q)[1]); return theo(q, /^(.+ = 0)$/, (k) => { const e = dt(k[1]); return thuocDT(M, e) && viTriDT(e, d) === "Song song"; }); } },
  // Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách
  { has: "Vị trí tương đối của hai đường thẳng Δ₁: 2x − 3y + 1 = 0 và Δ₂: 4x − 6y − 5 = 0", right: (q) => { const m = /Δ₁: (.+) và Δ₂: (.+) là$/.exec(q.q), r = viTriDT(dt(m[1]), dt(m[2])); return theo(q, /^(.+)$/, (k) => k[1] === r); } },
  { has: "Khoảng cách từ điểm M(1; −2) đến đường thẳng Δ: 3x + 4y − 10 = 0 bằng", right: (q) => theoSo(q, kcDT(v2(/M(\(.+?\))/, q), dt(/Δ: (.+) bằng$/.exec(q.q)[1]))) },
  { has: "Góc giữa hai đường thẳng d₁: x + 2y − 3 = 0 và d₂: 2x − y + 5 = 0 bằng", right: (q) => { const m = /d₁: (.+) và d₂: (.+) bằng$/.exec(q.q), g = gocDT(dt(m[1]), dt(m[2])); return theo(q, /^(\d+)°$/, (k) => Math.abs(+k[1] - g) < 1e-9); } },
  { has: "Đường thẳng nào dưới đây song song với đường thẳng Δ: x − 3y + 4 = 0?", right: (q) => { const d = dt(/Δ: (.+)\?$/.exec(q.q)[1]); return theo(q, /^(.+ = 0)$/, (k) => viTriDT(dt(k[1]), d) === "Song song"); } },
  { has: "của góc giữa hai đường thẳng Δ₁: x − 3y + 2 = 0 và Δ₂: 2x − y − 1 = 0.", right: (q) => { const m = /Δ₁: (.+) và Δ₂: (.+)\.$/.exec(q.q), g = gocDT(dt(m[1]), dt(m[2])); assert.ok(Math.abs(g - Math.round(g)) < 1e-9, "góc phải là số nguyên độ"); return Math.round(g); } },
  { has: "Cho hai đường thẳng d₁: 3x + 4y − 6 = 0, d₂: 4x − 3y + 2 = 0 và điểm A(2; 5)", right: (q) => { const m = /d₁: (.+), d₂: (.+) và điểm A(\(.+?\))\./.exec(q.q), c = { "d₁": dt(m[1]), "d₂": dt(m[2]), A: vec(m[3]) }; return q.o.map((s) => menhDeDT(s, c)); } },
  { has: "Hai đường thẳng d₁: 5x − 12y + 4 = 0 và d₂: 5x − 12y − 22 = 0 song song với nhau. Khoảng cách", right: (q) => { const m = /d₁: (.+) và d₂: (.+) song song với nhau\./.exec(q.q), d1 = dt(m[1]), d2 = dt(m[2]); assert.equal(viTriDT(d1, d2), "Song song");
    return theoSo(q, kcDT(d1[1].n === 0 ? [div(neg(d1[2]), d1[0]), F(0)] : [F(0), div(neg(d1[2]), d1[1])], d2)); } },
  { has: "Cho hai đường thẳng Δ₁: x + 2y − 4 = 0, Δ₂: 3x − y + 9 = 0 và gốc toạ độ O", right: (q) => { const m = /Δ₁: (.+), Δ₂: (.+) và gốc toạ độ O\./.exec(q.q), c = { "Δ₁": dt(m[1]), "Δ₂": dt(m[2]), O: [F(0), F(0)] }; return q.o.map((s) => menhDeDT(s, c)); } },
  { has: "một trạm cứu hộ đặt tại điểm H(3; 7), một con tàu đi theo đường thẳng d: 2x − 5y + 3 = 0", right: (q) => kcDT(v2(/H(\(.+?\))/, q), dt(/d: (.+?)\. Khi/.exec(q.q)[1])) },
  { has: "Hai đường thẳng d₁: mx + 2y − 1 = 0 và d₂: 3x + (m + 1)y + 5 = 0 (m là tham số) song song", right: (q) => { const m = /d₁: (.+) và d₂: (.+) \(m là tham số\)/.exec(q.q), ok = [];
    for (let k = -30; k <= 30; k++) if (viTriDT(dt(m[1], { m: F(k) }), dt(m[2], { m: F(k) })) === "Song song") ok.push(F(k));
    // ngoài các số nguyên đã thử: hai vectơ pháp tuyến cùng phương khi m(m + 1) − 6 = 0, chỉ có hai nghiệm
    return theo(q, /^(.+)$/, (o) => { const v = o[1].split(" hoặc ").map((s) => fr(/^m = (.+)$/.exec(s)[1])); return v.length === ok.length && v.every((x) => ok.some((y) => eq(x, y))); }); } },
  { has: "ba điểm A(3; 4), B(−1; −1), C(5; 1) là ba đỉnh của một tam giác", right: (q) => { const P = ABC(q), u = vSub(P.B, P.A), v = vSub(P.C, P.A), S = div(sub(mul(u[0], v[1]), mul(u[1], v[0])), F(2)); assert.ok(S.n !== 0); return theoSo(q, S.n < 0 ? neg(S) : S); } },
  { has: "Có hai điểm thuộc trục hoành và cách đường thẳng Δ: 4x + 3y + 14 = 0 một khoảng bằng 2", right: (q) => { const d = dt(/Δ: (.+?) một khoảng/.exec(q.q)[1]), h = so(q, /một khoảng bằng (\d+)\./), r = sqrt(add(mul(d[0], d[0]), mul(d[1], d[1]))); assert.ok(isR(r));
    const ms = [sub(mul(h, r), d[2]), sub(neg(mul(h, r)), d[2])].map((v) => div(v, d[0])); ms.forEach((x) => assert.ok(eq(kcDT([x, F(0)], d), h))); return mul(ms[0], ms[1]); } },
  // Bài 21. Đường tròn trong mặt phẳng toạ độ
  { has: "Tâm I và bán kính R của đường tròn (C): (x + 3)² + (y − 4)² = 16 là", right: (q) => { const C = tron(/\(C\): (.+) là$/.exec(q.q)[1]); return theo(q, /^I(\(.+\)), R = (.+)$/, (k) => { const I = vec(k[1]); return eq(I[0], C.I[0]) && eq(I[1], C.I[1]) && gan(toNum(ev(k[2])) ** 2, C.R2); }); } },
  { has: "Phương trình của đường tròn tâm I(2; −5), bán kính R = 3 là", right: (q) => { const I = v2(/tâm I(\(.+?\))/, q), R = ev(/bán kính R = (.+?) là$/.exec(q.q)[1]); return theo(q, /^(.+ = .+)$/, (k) => { const C = tron(k[1]); return eq(C.I[0], I[0]) && eq(C.I[1], I[1]) && gan(C.R2, toNum(R) ** 2); }); } },
  { has: "Đường tròn (C) trong hình vẽ có tâm I và đi qua điểm A", right: (q) => { const D = doc(q, hinhTron, "hình"), R2 = vDot(vSub(D.A, D.I), vSub(D.A, D.I)); return theo(q, /^(.+ = .+)$/, (k) => { const C = tron(k[1]); return eq(C.I[0], D.I[0]) && eq(C.I[1], D.I[1]) && eq(C.R2, R2); }); } },
  { has: "Điểm nào dưới đây nằm trên đường tròn (C): (x + 1)² + (y − 2)² = 13?", right: (q) => { const C = tron(/\(C\): (.+)\?$/.exec(q.q)[1]); return theo(q, /^(\(.+\))$/, (k) => p2Eval(C.P, vec(k[1])).n === 0); } },
  { has: "Cho đường tròn (C): x² + y² − 6x + 2y − 30 = 0 và điểm M(9; 1)", right: (q) => { const m = /\(C\): (.+) và điểm M(\(.+?\))\./.exec(q.q), C = tron(m[1]), M = vec(m[2]); return q.o.map((s) => menhDeTron(s, C, M)); } },
  { has: "Đường tròn x² + y² + 4x − 8y − 16 = 0 có bán kính bằng bao nhiêu?", right: (q) => sqrt(tron(/^Đường tròn (.+) có bán kính/.exec(q.q)[1]).R2) },
  { has: "Cho hai điểm A(−1; 2), B(5; −6). Đường tròn đường kính AB có phương trình là", right: (q) => { const P = ABC(q), I = [div(add(P.A[0], P.B[0]), F(2)), div(add(P.A[1], P.B[1]), F(2))], R2 = div(vDot(vSub(P.B, P.A), vSub(P.B, P.A)), F(4));
    return theo(q, /^(.+ = .+)$/, (k) => { const C = tron(k[1]); return eq(C.I[0], I[0]) && eq(C.I[1], I[1]) && eq(C.R2, R2); }); } },
  { has: "Phương trình tiếp tuyến của đường tròn (C): (x − 2)² + (y − 1)² = 10 tại điểm M(3; 4) là", right: (q) => { const m = /\(C\): (.+) tại điểm M(\(.+?\)) là$/.exec(q.q), d = tiepTuyen(tron(m[1]), vec(m[2])); return theo(q, /^(.+ = 0)$/, (k) => trungDT(dt(k[1]), d)); } },
  { has: "một máy tưới cây tự động đặt tại điểm I(3; −2)", right: (q) => { const I = v2(/điểm I(\(.+?\))/, q), R = so(q, /bán kính (\d+) m\./), d = dt(/đường thẳng d: (.+?)\. Khẳng/.exec(q.q)[1]), c = cmp(kcDT(I, d), R);
    const dung = { "Lối đi chỉ chạm vùng tưới tại một điểm": c === 0, "Lối đi cắt ngang qua vùng tưới": c < 0, "Lối đi không chạm vùng tưới": c > 0, "Lối đi đi qua chỗ đặt máy tưới": thuocDT(I, d) };
    return theo(q, /^(.+)$/, (k) => { assert.ok(k[1] in dung, "lựa chọn lạ " + k[1]); return dung[k[1]]; }); } },
  { has: "ba trạm quan trắc đặt tại A(−2; 2), B(3; 7), C(6; 4)", essay: (q) => { const P = ABC(q), tt = (U, V) => quaDiem(vSub(V, U), [div(add(U[0], V[0]), F(2)), div(add(U[1], V[1]), F(2))]);
    const I = giaoDT(tt(P.A, P.B), tt(P.B, P.C)), R2 = vDot(vSub(P.A, I), vSub(P.A, I)); assert.ok(eq(R2, vDot(vSub(P.C, I), vSub(P.C, I))));
    const ten = "I(" + fmtSo(I[0]) + "; " + fmtSo(I[1]) + ")", pt = "(x − " + fmtSo(I[0]) + ")² + (y − " + fmtSo(I[1]) + ")² = " + fmtSo(R2);
    const [e1, e2] = q.rubric.slice(0, 2).map((r) => /được (.+ = 0)$/.exec(r.c)[1]); assert.ok(trungDT(dt(e1), tt(P.A, P.B)) && trungDT(dt(e2), tt(P.B, P.C)), "hai phương trình trong thang chấm là hai đường trung trực");
    essayCheck(q, [ten, pt], ["Đáp số: trạm trung tâm " + ten + "; đường tròn " + pt + "."]); } },
  { has: "một vùng biển nguy hiểm có dạng hình tròn tâm I(2; 1), bán kính 4 km", right: (q) => { const I = v2(/tâm I(\(.+?\))/, q), R = so(q, /bán kính (\d+) km/), M = v2(/vị trí M(\(.+?\))/, q), IM = sqrt(vDot(vSub(M, I), vSub(M, I))); assert.ok(cmp(IM, R) > 0); return sub(IM, R); } },
  { has: "Đường thẳng d: 3x + 4y + m = 0 tiếp xúc với đường tròn (C): (x − 1)² + (y + 1)² = 1", right: (q) => { const m = /d: (.+) tiếp xúc với đường tròn \(C\): (.+) khi m/.exec(q.q), C = tron(m[2]), d0 = dt(m[1], { m: F(0) }), R = sqrt(C.R2), nn = sqrt(add(mul(d0[0], d0[0]), mul(d0[1], d0[1])));
    assert.ok(isR(R) && isR(nn) && eq(sub(dt(m[1], { m: F(1) })[2], d0[2]), F(1)), "hệ số của m trong phương trình đường thẳng là 1"); const s0 = add(add(mul(d0[0], C.I[0]), mul(d0[1], C.I[1])), d0[2]);
    const ms = [sub(mul(R, nn), s0), sub(neg(mul(R, nn)), s0)]; ms.forEach((k) => assert.ok(eq(kcDT(C.I, [d0[0], d0[1], add(d0[2], k)]), R))); return add(ms[0], ms[1]); } },
  // Bài 22. Ba đường conic
  { has: "phương trình nào là phương trình chính tắc của một elip?", right: (q) => theo(q, /^(.+ = .+)$/, (k) => conic(k[1]).loai === "elip") },
  { has: "Parabol (P): y² = 12x có tiêu điểm là", right: (q) => { const K = conic(/\(P\): (.+) có tiêu điểm/.exec(q.q)[1]); assert.equal(K.loai, "parabol"); return theo(q, /^F(\(.+\))$/, (k) => { const v = vec(k[1]); return eq(v[0], div(K.p, F(2))) && v[1].n === 0; }); } },
  { has: "Hypebol (H): x²/7 − y²/9 = 1 có tiêu cự bằng", right: (q) => { const K = conic(/\(H\): (.+) có tiêu cự/.exec(q.q)[1]); assert.equal(K.loai, "hypebol"); return theoSo(q, mul(F(2), sqrt(K.c2))); } },
  { has: "Đường chuẩn của parabol (P): y² = 14x có phương trình là", right: (q) => { const K = conic(/\(P\): (.+) có phương trình/.exec(q.q)[1]); assert.equal(K.loai, "parabol"); return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), neg(div(K.p, F(2))))); } },
  { has: "Cho hypebol (H): x²/16 − y²/20 = 1 có hai tiêu điểm F₁, F₂ như hình vẽ", right: (q) => { const src = /\(H\): (.+) có hai tiêu điểm/.exec(q.q)[1], K = conic(src); assert.equal(K.loai, "hypebol"); doc(q, hinhConic, src, "hình"); return q.o.map((s) => menhDeConic(s, K)); } },
  { has: "Cho elip (E): x²/49 + y²/24 = 1 có hai tiêu điểm F₁, F₂ như hình vẽ", right: (q) => { const src = /\(E\): (.+) có hai tiêu điểm/.exec(q.q)[1], K = conic(src); assert.equal(K.loai, "elip"); doc(q, hinhConic, src, "hình"); return q.o.map((s) => menhDeConic(s, K)); } },
  { has: "Elip (E) có tiêu cự bằng 12 và đi qua điểm A(10; 0)", right: (q) => { const c = div(so(q, /tiêu cự bằng (\d+)/), F(2)), A = v2(/A(\(.+?\))/, q); return theo(q, /^(.+ = .+)$/, (k) => { const K = conic(k[1]); return K.loai === "elip" && eq(K.c2, mul(c, c)) && p2Eval(K.P, A).n === 0; }); } },
  { has: "Parabol (P): y² = 2px (p > 0) đi qua điểm M(4; 6) như hình vẽ", right: (q) => { const M = v2(/M(\(.+?\))/, q), p = div(mul(M[1], M[1]), mul(F(2), M[0])); doc(q, hinhConic, "y² = " + fmtSo(mul(F(2), p)) + "x", "hình"); return p; } },
  { has: "Mặt cắt qua trục của một chảo bếp năng lượng mặt trời là một parabol", right: (q) => { const y = div(so(q, /Miệng chảo rộng (\d+) cm/), F(2)), h = so(q, /chảo sâu (\d+) cm/), p = div(mul(y, y), mul(F(2), h)); return div(p, F(2)); } },
  { has: "Cho elip (E): x²/64 + y²/39 = 1 có hai tiêu điểm F₁, F₂. Điểm M thuộc (E) thoả mãn MF₁ − MF₂ = 2", right: (q) => { const K = conic(/\(E\): (.+) có hai tiêu điểm/.exec(q.q)[1]); assert.equal(K.loai, "elip"); const a = sqrt(K.a2), c = sqrt(K.c2), d = so(q, /MF₁ − MF₂ = (\d+)/);
    assert.ok(isR(a) && isR(c)); const M1 = div(add(mul(F(2), a), d), F(2)), M2 = sub(M1, d); assert.ok(cmp(M2, sub(a, c)) >= 0 && cmp(M1, add(a, c)) <= 0 && cmp(d, mul(F(2), c)) <= 0, "không có điểm M như vậy"); return M1; } },
  { has: "Hypebol (H) có tiêu cự bằng 8√2 và đi qua điểm M(6; 2)", right: (q) => { const c = toNum(ev(/tiêu cự bằng (.+?) và/.exec(q.q)[1])) / 2, M = v2(/M(\(.+?\))/, q); return theo(q, /^(.+ = .+)$/, (k) => { const K = conic(k[1]); return K.loai === "hypebol" && gan(K.c2, c * c) && p2Eval(K.P, M).n === 0; }); } },
  { has: "Điểm M thuộc parabol (P): y² = 6x có khoảng cách đến tiêu điểm của (P) bằng 5", right: (q) => { const K = conic(/\(P\): (.+?) có khoảng cách/.exec(q.q)[1]), d = so(q, /tiêu điểm của \(P\) bằng (\d+)\./); assert.equal(K.loai, "parabol"); const x = sub(d, div(K.p, F(2))); assert.ok(x.n >= 0); return x; } },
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
      // câu dặn làm tròn: ans là số đã làm tròn theo quy tắc của sách, tol bằng nửa đơn vị làm tròn; câu khác: đáp án chính xác, không tol
      const lt_ = /\(làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/.exec(q.q);
      if (lt_) {
        const k = { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 }[lt_[1]];
        assert.ok(q.tol === 10 ** -k / 2, "tol phải bằng nửa đơn vị làm tròn: " + q.tol);
        assert.ok(Math.abs(a - lamTron(want, k)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want) + " ≈ " + lamTron(want, k));
        assert.ok(q.x.includes("≈ " + fmtDec(want, k)), "lời giải ghi “≈ " + fmtDec(want, k) + "”");
      } else {
        const w = isR(want) ? want : Number.isInteger(want) ? F(want) : null;
        assert.ok(w && Math.abs(a - toNum(w)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      }
      if (typeof q.ans === "string") { const f = fr(q.ans); assert.ok(q.ans === f.n + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); }
      assert.ok(typeof q.ans === "string" || Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      assert.ok(String(q.ans).replace("-", "−").replace(".", ",").length <= 4, "đáp án trả lời ngắn tối đa 4 kí tự: " + q.ans);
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì II của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "10-toan.js" && /^toan10-gk2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì II nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => hinh.filter((q) => re.test(q.svg)).length;
  assert.ok(loai(/<title>Đồ thị của một hàm số bậc hai/) >= 3 && loai(/<title>Bảng xét dấu/) >= 1 && loai(/<title>Đường thẳng/) >= 1 && loai(/<title>Đường tròn/) >= 1
    && loai(/<title>Elip/) >= 1 && loai(/<title>Hypebol/) >= 1 && loai(/<title>Parabol \(P\)/) >= 1, "thiếu loại hình: đồ thị hàm số bậc hai, bảng xét dấu, đường thẳng, đường tròn, elip, hypebol, parabol"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với câu, hình cố ý viết sai ---------- */
{
  assert.ok(thuTap((x) => cmp(x, F(3)) >= 0 && !eq(x, F(5)), tap("[3; +∞) \\ {5}")) && !thuTap((x) => cmp(x, F(3)) >= 0 && !eq(x, F(5)), tap("(3; +∞) \\ {5}")));
  assert.ok(dungTXD(hsR("√(2x − 6) + 1/(x − 5)"), tap("[3; +∞) \\ {5}")) && !dungTXD(hsR("√(2x − 6) + 1/(x − 5)"), tap("[3; 5)")) && dungTXD(hsR("√(−x² + 4x + 12)"), tap("[−2; 6]")));
  assert.ok(thuTap(datBPT(bpt("x² − 3x − 10 ≤ 0")), tap("[−2; 5]")) && !thuTap(datBPT(bpt("x² − 3x − 10 ≤ 0")), tap("(−2; 5)")) && demNguyen(daThuc0("2x² − 5x − 12"), "<") === 5);
  assert.deepEqual(canPT("√(2x² − 4x + 1) = √(x² + x − 3)").nghiem.map(toNum), [4]); assert.deepEqual(canPT("√(x² + 2x + 4) = 2x − 2").nghiem.map(fmtSo), ["10/3"]);
  assert.deepEqual(dt("{x = 3 + 2t; y = −1 + 5t}").map(toNum), [5, -2, -17]); assert.equal(viTriDT(dt("2x − 3y + 1 = 0"), dt("4x − 6y − 5 = 0")), "Song song"); assert.equal(viTriDT(dt("2x − 6y + 8 = 0"), dt("x − 3y + 4 = 0")), "Trùng nhau");
  assert.ok(gan(kcDT([F(3), F(7)], dt("2x − 5y + 3 = 0")), 26 / Math.sqrt(29)) && Math.abs(gocDT(dt("x − 3y + 2 = 0"), dt("2x − y − 1 = 0")) - 45) < 1e-9);
  const C = tron("x² + y² − 6x + 2y − 30 = 0"); assert.deepEqual([...C.I.map(toNum), toNum(C.R2)], [3, -1, 40]);
  assert.deepEqual(["x²/36 + y²/27 = 1", "x²/27 + y²/36 = 1", "x²/36 − y²/27 = 1", "y² = 12x"].map((s) => conic(s).loai), ["elip", "khác", "hypebol", "parabol"]);
  assert.equal(toNum(conic("x²/16 − y²/20 = 1").c2), 36);
  // bộ đọc hình bắt được hình vẽ sai
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const qE = tim("Cho elip (E): x²/49 + y²/24 = 1"), src = "x²/49 + y²/24 = 1";
  assert.throws(() => hinhConic(qE.svg, "x²/49 + y²/25 = 1", "thử"), /không thoả phương trình/);
  assert.throws(() => hinhConic(qE.svg.replace(/(<circle cx=")([\d.]+)/, (m, a, x) => a + (+x + 16)), src, "thử"), /tiêu điểm đặt sai chỗ|nhãn/);
  const qT = tim("Đường tròn (C) trong hình vẽ"); assert.throws(() => hinhTron(qT.svg.replace(/(<polyline points=")([\d.]+),([\d.]+) /, (m, a, x, y) => a + x + "," + (+y - 9) + " "), "thử"), /không thoả phương trình/);
  const qP = tim("Hàm số nào dưới đây có đồ thị là parabol"); const gP = docDoThi(qP.svg, "thử"); assert.ok(!khopDoThi(gP, hs("−x² + 4x − 1")) && khopDoThi(gP, hs("−x² − 4x − 1")));
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.deepEqual(CHU_DE, ["Hàm số", "Hàm số bậc hai", "Dấu của tam thức bậc hai", "Phương trình quy về phương trình bậc hai", "Phương trình đường thẳng",
  "Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách", "Đường tròn trong mặt phẳng toạ độ", "Ba đường conic"], "8 chủ đề theo tên Bài 15–22");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 4)), nhomCD(CHU_DE.slice(4))], [13, 12], "Chương VI 13 câu, Chương VII 12 câu");
CHU_DE.forEach((t) => assert.ok(("chu-de:10:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận, phần câu riêng chia gấp đôi ma trận
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => mine.filter((q) => q.topic === t && q.lv === l).length), v.map((k) => 2 * k), "câu riêng không chia gấp đôi ma trận ở chủ đề " + t));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// khối 10 chưa có kho nào khác: chủ đề nào cũng có ít nhất 10 câu chấm tự động ngay trong kho này (Quy định chung, ý “Chủ đề đủ câu”)
CHU_DE.forEach((t) => { const k = BANKS.filter((b) => b.grade === 10 && b.subject === "Toán").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
  assert.ok(k >= 10, "chủ đề “" + t + "” chỉ có " + k + " câu chấm tự động"); });
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length <= 2 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, "kho: 1–2 câu tự luận");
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

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan12-gk2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một hoặc hai
   câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm
   cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm
   ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan10-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = []) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so_.push(val(x)));
    else if (q.type === "num") them_(typeof q.ans === "number" ? fmtDec(F(Math.round(q.ans * 100), 100)) : q.ans); else if (q.type === "mc") them_(q.o[0]);
    qs.concat(them).forEach((p) => {
      if (p === q || (p.type !== "note" && !cungLuc(p, q))) return;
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
// đã xem (Phiên N10-gk2-toan)
const DA_XEM = [
  // “song song” ở các câu về hai đường thẳng song song, trục đối xứng song song với trục tung không cho biết vị trí của Δ₁, Δ₂ ở de1#17
  "own#32 lộ đáp án de1#17: Song song", "own#34 lộ đáp án de1#17: Song song", "own#35 lộ đáp án de1#17: Song song", "own#36 lộ đáp án de1#17: Song song",
  "de1#4 lộ đáp án de1#17: Song song", "de2#19 lộ đáp án de1#17: Song song",
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án là biểu thức, phương trình, toạ độ): hệ số, số cho
  // sẵn, số trong phép tính của lời giải, mảnh phương trình đường thẳng, đường tròn, tam thức khác, chữ chung của đề bài; đã xem tay, không lộ
  "toan10-gk2-de1#4 → toan10-gk2-de1#10: 4", "toan10-gk2-de1#13 → toan10-gk2-de1#10: 4", "toan10-gk2-de1#15 → toan10-gk2-de1#10: 4", "toan10-gk2-de1#20 → toan10-gk2-de1#10: 4",
  "toan10-gk2-de1#24 → toan10-gk2-de1#10: 4", "toan10-gk2-de1#12 → toan10-gk2-de1#11: − 5x +", "toan10-gk2-de1#12 → toan10-gk2-de1#11: + 6 =", "toan10-gk2-de1#12 → toan10-gk2-de1#11: 6 = 0",
  "toan10-gk2-de1#24 → toan10-gk2-de1#12: 6", "toan10-gk2-de1#4 → toan10-gk2-de1#17: song song", "toan10-gk2-de2#3 → toan10-gk2-de2#8: với mọi x", "toan10-gk2-de2#9 → toan10-gk2-de2#8: f x >",
  "toan10-gk2-de2#9 → toan10-gk2-de2#8: x > 0", "toan10-gk2-de2#9 → toan10-gk2-de2#8: > 0 với", "toan10-gk2-de2#9 → toan10-gk2-de2#8: 0 với mọi", "toan10-gk2-de2#9 → toan10-gk2-de2#8: với mọi x",
  "toan10-gk2-de2#10 → toan10-gk2-de2#8: x > 0", "toan10-gk2-de2#1 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#4 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#8 → toan10-gk2-de2#11: 2",
  "toan10-gk2-de2#9 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#12 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#18 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#19 → toan10-gk2-de2#11: 2",
  "toan10-gk2-de2#23 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#24 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#25 → toan10-gk2-de2#11: 2", "toan10-gk2-de2#20 → toan10-gk2-de2#15: + y +",
  "toan10-gk2-de2#10 → toan10-gk2-de2#16: 1", "toan10-gk2-de2#11 → toan10-gk2-de2#16: 1", "toan10-gk2-de2#18 → toan10-gk2-de2#16: 1", "toan10-gk2-de2#22 → toan10-gk2-de2#16: 1",
  "toan10-gk2-de2#24 → toan10-gk2-de2#16: 1", "toan10-gk2-de2#25 → toan10-gk2-de2#16: 1", "toan10-gk2-de2#2 → toan10-gk2-de2#17: 3", "toan10-gk2-de2#4 → toan10-gk2-de2#17: 3",
  "toan10-gk2-de2#11 → toan10-gk2-de2#17: 3", "toan10-gk2-de2#13 → toan10-gk2-de2#17: 3", "toan10-gk2-de2#19 → toan10-gk2-de2#17: 3", "toan10-gk2-de2#20 → toan10-gk2-de2#17: 3",
  "toan10-gk2-de2#22 → toan10-gk2-de2#17: 3", "toan10-gk2-de2#15 → toan10-gk2-de2#20: + y +", "toan10-gk2-de2#16 → toan10-gk2-de2#20: x − 2", "toan10-gk2-de2#19 → toan10-gk2-de2#20: y + 5",
  "toan10-gk2-de2#22 → toan10-gk2-de2#20: x − 2", "toan10-gk2-de2#22 → toan10-gk2-de2#20: − 2 ²", "toan10-gk2-de2#18 → toan10-gk2-de2#21: 6", "toan10-gk2-de2#22 → toan10-gk2-de2#21: 6",
  "toan10-gk2-de2#20 → toan10-gk2-de2#25: 9", "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#1: 5", "toan10-gk2-ngau-nhien#9 → toan10-gk2-ngau-nhien#1: 5", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#1: 5",
  "toan10-gk2-ngau-nhien#39 → toan10-gk2-ngau-nhien#1: 5", "toan10-gk2-ngau-nhien#41 → toan10-gk2-ngau-nhien#1: 5", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#1: 5", "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#3: x² + 1",
  "toan10-gk2-ngau-nhien#11 → toan10-gk2-ngau-nhien#3: y = x²", "toan10-gk2-ngau-nhien#11 → toan10-gk2-ngau-nhien#3: = x² +", "toan10-gk2-ngau-nhien#25 → toan10-gk2-ngau-nhien#3: = x² +", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#3: = x² +",
  "toan10-gk2-ngau-nhien#1 → toan10-gk2-ngau-nhien#5: = 2x +", "toan10-gk2-ngau-nhien#47 → toan10-gk2-ngau-nhien#8: cắt trục hoành", "toan10-gk2-ngau-nhien#47 → toan10-gk2-ngau-nhien#8: trục hoành tại", "toan10-gk2-ngau-nhien#5 → toan10-gk2-ngau-nhien#10: 3",
  "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#15 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#20 → toan10-gk2-ngau-nhien#10: 3",
  "toan10-gk2-ngau-nhien#21 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#22 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#10: 3",
  "toan10-gk2-ngau-nhien#31 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-ngau-nhien#19 → toan10-gk2-ngau-nhien#14: + 4x +", "toan10-gk2-ngau-nhien#25 → toan10-gk2-ngau-nhien#14: + 4x +",
  "toan10-gk2-ngau-nhien#1 → toan10-gk2-ngau-nhien#15: x < 0", "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#16: − 6x +", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#16: x² − 6x", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#16: − 6x +",
  "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#17: 5", "toan10-gk2-ngau-nhien#9 → toan10-gk2-ngau-nhien#17: 5", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#17: 5", "toan10-gk2-ngau-nhien#39 → toan10-gk2-ngau-nhien#17: 5",
  "toan10-gk2-ngau-nhien#41 → toan10-gk2-ngau-nhien#17: 5", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#17: 5", "toan10-gk2-ngau-nhien#5 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#20: 3",
  "toan10-gk2-ngau-nhien#10 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#15 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#21 → toan10-gk2-ngau-nhien#20: 3",
  "toan10-gk2-ngau-nhien#22 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#31 → toan10-gk2-ngau-nhien#20: 3",
  "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#20: 3", "toan10-gk2-ngau-nhien#1 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#3 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#4 → toan10-gk2-ngau-nhien#21: 1",
  "toan10-gk2-ngau-nhien#11 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#30 → toan10-gk2-ngau-nhien#21: 1",
  "toan10-gk2-ngau-nhien#36 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#44 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#45 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#47 → toan10-gk2-ngau-nhien#21: 1",
  "toan10-gk2-ngau-nhien#49 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-ngau-nhien#25 → toan10-gk2-ngau-nhien#24: 8", "toan10-gk2-ngau-nhien#45 → toan10-gk2-ngau-nhien#24: 8", "toan10-gk2-ngau-nhien#49 → toan10-gk2-ngau-nhien#24: 8",
  "toan10-gk2-ngau-nhien#46 → toan10-gk2-ngau-nhien#28: = 7 2", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#28: = 7 2", "toan10-gk2-ngau-nhien#28 → toan10-gk2-ngau-nhien#29: u = 2", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#32: + 10 =",
  "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#32: 10 = 0", "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#34: + 1 =", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#34: + 1 =", "toan10-gk2-ngau-nhien#31 → toan10-gk2-ngau-nhien#34: + 1 =",
  "toan10-gk2-ngau-nhien#31 → toan10-gk2-ngau-nhien#34: 1 = 0", "toan10-gk2-ngau-nhien#32 → toan10-gk2-ngau-nhien#34: + 1 =", "toan10-gk2-ngau-nhien#32 → toan10-gk2-ngau-nhien#34: 1 = 0", "toan10-gk2-ngau-nhien#1 → toan10-gk2-ngau-nhien#35: 2",
  "toan10-gk2-ngau-nhien#3 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#5 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#10 → toan10-gk2-ngau-nhien#35: 2",
  "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#14 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#16 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#17 → toan10-gk2-ngau-nhien#35: 2",
  "toan10-gk2-ngau-nhien#21 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#35: 2",
  "toan10-gk2-ngau-nhien#30 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#37 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#38 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#46 → toan10-gk2-ngau-nhien#35: 2",
  "toan10-gk2-ngau-nhien#48 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-ngau-nhien#6 → toan10-gk2-ngau-nhien#38: 6", "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#38: 6", "toan10-gk2-ngau-nhien#15 → toan10-gk2-ngau-nhien#38: 6",
  "toan10-gk2-ngau-nhien#44 → toan10-gk2-ngau-nhien#38: 6", "toan10-gk2-ngau-nhien#47 → toan10-gk2-ngau-nhien#38: 6", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#38: 6", "toan10-gk2-ngau-nhien#14 → toan10-gk2-ngau-nhien#39: x − 1",
  "toan10-gk2-ngau-nhien#14 → toan10-gk2-ngau-nhien#39: − 1 ²", "toan10-gk2-ngau-nhien#22 → toan10-gk2-ngau-nhien#39: x − 1", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#39: x − 1", "toan10-gk2-ngau-nhien#42 → toan10-gk2-ngau-nhien#39: − 1 ²",
  "toan10-gk2-ngau-nhien#42 → toan10-gk2-ngau-nhien#39: y − 1", "toan10-gk2-ngau-nhien#43 → toan10-gk2-ngau-nhien#39: − 1 ²", "toan10-gk2-ngau-nhien#44 → toan10-gk2-ngau-nhien#39: x − 1", "toan10-gk2-ngau-nhien#44 → toan10-gk2-ngau-nhien#39: − 1 ²",
  "toan10-gk2-ngau-nhien#2 → toan10-gk2-ngau-nhien#40: 2 0", "toan10-gk2-ngau-nhien#46 → toan10-gk2-ngau-nhien#40: 2 0", "toan10-gk2-ngau-nhien#48 → toan10-gk2-ngau-nhien#40: 2 0", "toan10-gk2-ngau-nhien#50 → toan10-gk2-ngau-nhien#40: 2 0",
  "toan10-gk2-ngau-nhien#39 → toan10-gk2-ngau-nhien#41: ² = 25", "toan10-gk2-ngau-nhien#27 → toan10-gk2-ngau-nhien#42: + 3y −", "toan10-gk2-ngau-nhien#34 → toan10-gk2-ngau-nhien#42: + 3y −", "toan10-gk2-ngau-nhien#8 → toan10-gk2-ngau-nhien#43: 9",
  "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#43: 9", "toan10-gk2-ngau-nhien#36 → toan10-gk2-ngau-nhien#43: 9", "toan10-gk2-ngau-nhien#40 → toan10-gk2-ngau-nhien#43: 9", "toan10-gk2-ngau-nhien#1 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-ngau-nhien#3 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#5 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#7 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#10 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-ngau-nhien#12 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#14 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#16 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#17 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-ngau-nhien#21 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#23 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#24 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#26 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-ngau-nhien#30 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#37 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#38 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#46 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-ngau-nhien#48 → toan10-gk2-ngau-nhien#44: 2", "toan10-gk2-ngau-nhien#25 → toan10-gk2-ngau-nhien#45: 8", "toan10-gk2-ngau-nhien#49 → toan10-gk2-ngau-nhien#45: 8", "toan10-gk2-ngau-nhien#28 → toan10-gk2-ngau-nhien#46: = −7 2",
  "toan10-gk2-de2#1 → toan10-gk2-de1#1: −1 2", "toan10-gk2-ngau-nhien#20 → toan10-gk2-de1#10: 4", "toan10-gk2-ngau-nhien#22 → toan10-gk2-de1#11: + 6 =", "toan10-gk2-ngau-nhien#31 → toan10-gk2-de1#15: + 2t y",
  "toan10-gk2-ngau-nhien#31 → toan10-gk2-de1#15: 2t y =", "toan10-gk2-de2#19 → toan10-gk2-de1#17: song song", "toan10-gk2-ngau-nhien#34 → toan10-gk2-de1#17: song song", "toan10-gk2-ngau-nhien#35 → toan10-gk2-de1#17: song song",
  "toan10-gk2-ngau-nhien#36 → toan10-gk2-de1#17: song song", "toan10-gk2-de1#10 → toan10-gk2-de2#8: với mọi x", "toan10-gk2-de1#10 → toan10-gk2-de2#8: mọi x ∈", "toan10-gk2-de1#10 → toan10-gk2-de2#8: x ∈ ℝ",
  "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: f x >", "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: x > 0", "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: > 0 với", "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: 0 với mọi",
  "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: với mọi x", "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: mọi x ∈", "toan10-gk2-ngau-nhien#15 → toan10-gk2-de2#8: x ∈ ℝ", "toan10-gk2-ngau-nhien#20 → toan10-gk2-de2#10: < x <",
  "toan10-gk2-ngau-nhien#21 → toan10-gk2-de2#11: 2", "toan10-gk2-ngau-nhien#23 → toan10-gk2-de2#11: 2", "toan10-gk2-ngau-nhien#24 → toan10-gk2-de2#11: 2", "toan10-gk2-ngau-nhien#26 → toan10-gk2-de2#11: 2",
  "toan10-gk2-ngau-nhien#29 → toan10-gk2-de2#14: u = 1", "toan10-gk2-ngau-nhien#32 → toan10-gk2-de2#15: 4x + y", "toan10-gk2-ngau-nhien#32 → toan10-gk2-de2#15: + 10 =", "toan10-gk2-ngau-nhien#30 → toan10-gk2-de2#16: 1",
  "toan10-gk2-ngau-nhien#38 → toan10-gk2-de2#19: hoặc m =", "toan10-gk2-ngau-nhien#39 → toan10-gk2-de2#20: − 2 ²", "toan10-gk2-ngau-nhien#39 → toan10-gk2-de2#20: + y +", "toan10-gk2-ngau-nhien#40 → toan10-gk2-de2#20: − 2 ²",
  "toan10-gk2-ngau-nhien#40 → toan10-gk2-de2#20: ² = 9", "toan10-gk2-ngau-nhien#41 → toan10-gk2-de2#20: x − 2", "toan10-gk2-ngau-nhien#41 → toan10-gk2-de2#20: − 2 ²", "toan10-gk2-ngau-nhien#41 → toan10-gk2-de2#20: + y +",
  "toan10-gk2-ngau-nhien#42 → toan10-gk2-de2#20: x − 2", "toan10-gk2-ngau-nhien#42 → toan10-gk2-de2#20: − 2 ²", "toan10-gk2-ngau-nhien#43 → toan10-gk2-de2#20: − 2 ²", "toan10-gk2-ngau-nhien#44 → toan10-gk2-de2#20: + y +",
  "toan10-gk2-ngau-nhien#44 → toan10-gk2-de2#21: 6", "toan10-gk2-de2#1 → toan10-gk2-ngau-nhien#5: = 2x +", "toan10-gk2-de1#4 → toan10-gk2-ngau-nhien#7: y = 5", "toan10-gk2-de1#6 → toan10-gk2-ngau-nhien#8: parabol cắt trục",
  "toan10-gk2-de2#5 → toan10-gk2-ngau-nhien#8: parabol cắt trục", "toan10-gk2-de2#4 → toan10-gk2-ngau-nhien#10: 3", "toan10-gk2-de1#8 → toan10-gk2-ngau-nhien#15: f x <", "toan10-gk2-de1#8 → toan10-gk2-ngau-nhien#15: x < 0",
  "toan10-gk2-de2#8 → toan10-gk2-ngau-nhien#15: f x <", "toan10-gk2-de2#8 → toan10-gk2-ngau-nhien#15: x < 0", "toan10-gk2-de2#8 → toan10-gk2-ngau-nhien#15: < 0 với", "toan10-gk2-de2#9 → toan10-gk2-ngau-nhien#15: f x <",
  "toan10-gk2-de2#9 → toan10-gk2-ngau-nhien#15: x < 0", "toan10-gk2-de2#9 → toan10-gk2-ngau-nhien#15: < 0 với", "toan10-gk2-de1#9 → toan10-gk2-ngau-nhien#18: ∪ 5 +∞", "toan10-gk2-de1#12 → toan10-gk2-ngau-nhien#21: 1",
  "toan10-gk2-de2#11 → toan10-gk2-ngau-nhien#21: 1", "toan10-gk2-de1#13 → toan10-gk2-ngau-nhien#22: + 3 =", "toan10-gk2-de1#15 → toan10-gk2-ngau-nhien#29: u = 2", "toan10-gk2-de2#15 → toan10-gk2-ngau-nhien#32: + 10 =",
  "toan10-gk2-de2#15 → toan10-gk2-ngau-nhien#32: 10 = 0", "toan10-gk2-de1#17 → toan10-gk2-ngau-nhien#34: + 1 =", "toan10-gk2-de1#17 → toan10-gk2-ngau-nhien#34: 1 = 0", "toan10-gk2-de1#18 → toan10-gk2-ngau-nhien#34: 1 = 0",
  "toan10-gk2-de2#19 → toan10-gk2-ngau-nhien#34: 1 = 0", "toan10-gk2-de2#18 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-de2#19 → toan10-gk2-ngau-nhien#35: 2", "toan10-gk2-de2#18 → toan10-gk2-ngau-nhien#38: 6",
  "toan10-gk2-de1#21 → toan10-gk2-ngau-nhien#39: y − 1", "toan10-gk2-de1#21 → toan10-gk2-ngau-nhien#43: 9", "toan10-gk2-de2#20 → toan10-gk2-ngau-nhien#43: 9", "toan10-gk2-de1#21 → toan10-gk2-ngau-nhien#44: 2",
  "toan10-gk2-de2#25 → toan10-gk2-ngau-nhien#45: 8",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Điểm nào dưới đây thuộc đường thẳng Δ"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Một hãng taxi tính giá cước"), gia(khac, "Tổng cộng bằng 422.")]), [422]);
  assert.deepEqual(thuLo([tim("có giá trị nhỏ nhất bằng bao nhiêu"), gia(khac, "Khi đó y = −3,5.")]), ["−3,5"]);
  assert.deepEqual(thuLo([tim("Một hãng taxi tính giá cước"), gia(khac, "Có 422 điểm, x = 422x + 1.")]), []); }

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/toan12-gk2.js)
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
  "vị trí tương đối giữa hai đường thẳng. góc và khoảng cách", "đường tròn trong mặt phẳng toạ độ", "ba đường conic", "mỗi ý sau đúng hay sai", "trong mặt phẳng toạ độ oxy", "đơn vị trên hai trục là kilômét", "đơn vị trên hai trục là mét",
  "đơn vị trên hai trục là xentimét", "làm tròn kết quả đến hàng phần trăm",
  // tên gọi, thuật ngữ của Bài 15–22 và cách hỏi chung của môn
  "tập xác định của hàm số", "tập giá trị của hàm số", "đồng biến trên khoảng nào dưới đây", "nghịch biến trên khoảng nào dưới đây", "đồng biến trên khoảng",
  "nghịch biến trên khoảng", "có đồ thị là đường gấp khúc như hình vẽ", "có đồ thị là parabol như hình vẽ", "có đồ thị như hình vẽ", "trục đối xứng",
  "quay bề lõm xuống dưới", "quay bề lõm lên trên", "cắt trục tung tại điểm có tung độ", "cho tam thức bậc hai", "tam thức bậc hai", "tập nghiệm của bất phương trình",
  "tập nghiệm của phương trình", "khẳng định nào dưới đây đúng", "khẳng định nào dưới đây về", "bình phương hai vế", "vectơ pháp tuyến", "vectơ chỉ phương",
  "phương trình tham số", "phương trình tổng quát", "phương trình chính tắc", "đường thẳng đi qua hai điểm", "đường thẳng đi qua điểm", "vị trí tương đối",
  "góc giữa hai đường thẳng", "khoảng cách từ điểm", "hai tiêu điểm", "tiêu cự", "tiêu điểm", "đường chuẩn", "cho hàm số y = f(x) xác định trên",
  "cho hàm số y = ax² + bx + c", "đi qua điểm nào dưới đây", "trình bày lời giải", "giá trị nhỏ nhất bằng", "giá trị lớn nhất bằng", "ba đỉnh của một tam giác",
  "bao nhiêu giá trị nguyên", "có bao nhiêu số nguyên m", "bán kính r của đường tròn", "bất phương trình nào dưới đây", "phương trình nào dưới đây",
  "điểm nào dưới đây", "nghiệm còn lại của phương trình", "tổng các nghiệm của phương trình", "tích các nghiệm của phương trình"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-10-tap-2/.test(f)), "OnUp-Book có Toán 10 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  // đa thức sau “y =”, “f(x) =”, “P(x) =”, “T(t) =”, “S(x) =” không là hàm của ví dụ, bài tập trong sách Toán 10 (dò trong chữ OCR đã bỏ khoảng trắng;
  // số mũ khớp một kí tự bất kì hoặc không có vì chữ OCR hay đọc sai số mũ)
  const toan = SACH.filter((f) => /toan-10/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|");
  const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => ("⁰¹²³⁴⁵⁶⁷⁸⁹".includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
  const hamSach = new Set();
  kho.forEach((q) => chu(q).forEach((s) => { for (const m of s.matchAll(/(?:y|f\(x\)|P\(x\)|T\(t\)|S\(x\)) = ([^.,;:|?]+?)(?=[.,;:|?]| trên| có| với| và| là| khi| bằng| đạt| dương| đồng| nghịch| \(|$)/g)) {
    const e = m[1].trim(); if (/\d/.test(e) && /[−+]/.test(e) && e.replace(/\s+/g, "").length >= 6 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); } }));
  assert.deepEqual([...hamSach], [], "hàm số trùng hàm của ví dụ, bài tập trong sách Toán 10");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng
   đề bài câu của 9-toan.js, 12-toan.js (lời giao việc) ---------- */
{
  const ngoai = (b) => !(b.file === "10-toan.js" && /^toan10-gk2-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan9_12 = BANKS.filter((b) => b.file === "9-toan.js" || b.file === "12-toan.js").flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(gan9_12, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 12-toan.js");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
