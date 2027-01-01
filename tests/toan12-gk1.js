// Tính lại đáp án ngân hàng Toán 12 giữa kì I (data/banks/12-toan.js): hai đề cố định toan12-gk1-de1, toan12-gk1-de2 và các câu
// riêng của đề ngẫu nhiên toan12-gk1-ngau-nhien (Phiên N12-gk1-toan; Toán 12 tập một, Chương I, Bài 1–5). Bộ đọc số hữu tỉ, hàm số,
// bảng biến thiên, bảng xét dấu, đồ thị trên lưới ô vuông chép từ tests/toan12-ck1.js. Mỗi câu khớp đúng một mục kiểm tra (theo chữ has
// trong đề bài), mục đó đọc số liệu, biểu thức trong đề rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả), đúng/sai 4 ý a
// (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Hàm số: đọc biểu thức trong đề thành phân thức hữu tỉ với hệ số hữu tỉ chính xác ({n, d}), tính đạo hàm, điểm tới hạn, khoảng đơn điệu,
// cực trị, giá trị lớn nhất, nhỏ nhất trên đoạn, tiệm cận đứng, ngang, xiên, giới hạn, tâm đối xứng, số nghiệm của f(x) = m; câu có tham
// số m thử từng giá trị nguyên (tập giá trị phải bị chặn). Hình: bảng biến thiên, bảng xét dấu (khớp với hàm số hoặc đạo hàm ẩn sau hình),
// đồ thị trên lưới ô vuông (đường cong thuộc đồ thị hàm số ẩn sau hình và vẽ đủ, số ghi trên trục đúng chỗ, đường nét đứt đúng các tiệm
// cận; đồ thị của đạo hàm f′; câu chọn hàm số theo hình chỉ một lựa chọn khớp); có đủ các loại hình lời giao việc ghi (bảng biến thiên,
// đồ thị hàm bậc ba, bậc bốn trùng phương, phân thức có tiệm cận đứng, ngang, xiên, đồ thị của đạo hàm).
// Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 5 chủ đề đúng chữ chủ đề của kho cuối kì I (hai đề cố định và câu riêng đều chia đúng ma
// trận; rút thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), câu tự luận chỉ ở ô Vận dụng rút 1 câu, đáp án câu trả lời
// ngắn tối đa 4 kí tự, đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài hơn hẳn lựa chọn sai và không hay là lựa chọn dài nhất hay
// ngắn nhất, không lặp chữ của nhãn chủ đề, chữ trong hình vừa khung và không đè nhau, dò lộ đáp án giữa các câu rút được cùng lúc và
// giữa câu cùng chủ đề của kho này với các kho Toán 12 khác (đề “Ôn chủ đề” rút chung: kho cuối kì I, đề thi thử tốt nghiệp), câu không
// trùng câu cùng chủ đề của các kho đó (đề bài, chuỗi 6 từ của đề bài, đáp án), đề bài không gần trùng câu của các kho Toán 12 khác, và
// nếu có ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; đa thức trong đề không là hàm của ví
// dụ, bài tập trong sách Toán 12) và với câu của mọi kho khác.
// Chạy: node tests/toan12-gk1.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc, ở câu cùng chủ đề của kho khác;
// DO_SACH=1: in chuỗi 6 từ trùng chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan12-gk1-ngau-nhien";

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
  assert.deepEqual(tenHang, ys.length === 4 ? ["x", "f′(x)", "f(x)"] : ["x", "f′(x)"], ten + ": tên các hàng");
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


/* ---------- lựa chọn, mệnh đề (như tests/toan12-ck1.js, thêm các mệnh đề của kho này) ---------- */
// lựa chọn duy nhất thoả f (đọc từng lựa chọn bằng re)
const theo = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); return k && f(k); }); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng: " + JSON.stringify(q.o)); return m[0]; };
const khoang = (s) => { const m = /^\((.+); (.+)\)$/.exec(s); return m && [frVC(m[1].trim()), frVC(m[2].trim())]; };
const hamTrongDe = (q, re, bien) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return hs(m[1], bien); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
const SO_CHU = { một: 1, hai: 2, ba: 3, bốn: 4 };
const tfTheo = (q, f) => q.o.map((s) => f(s));
const soTiemCan = (f) => { const t = tiemCan(f); return deg(f.Q) < 1 ? 0 : t.dung.length + (t.ngang ? 1 : 0) + (t.xien ? 1 : 0); };
// tâm đối xứng: hàm bậc ba là điểm có hoành độ là nghiệm của y″ = 0; hàm phân thức là giao điểm của tiệm cận đứng với tiệm cận ngang hay xiên
const tamDoiXung = (f) => {
  if (deg(f.Q) < 1) { assert.equal(deg(f.P), 3, "tâm đối xứng: hàm bậc ba"); const x0 = nghiem(pDer(pDer(f.P)))[0]; return [x0, rfEval(f, x0)]; }
  const t = tiemCan(f); assert.equal(t.dung.length, 1, "tâm đối xứng: một tiệm cận đứng"); const x0 = t.dung[0];
  return [x0, t.ngang ? t.ngang : add(mul(t.xien.m, x0), t.xien.c)];
};
// mệnh đề về hàm số f (đúng/sai 4 ý)
const menhDeHam = (s, f) => {
  let m;
  if ((m = /^Đạo hàm của hàm số là y′ = (.+)$/.exec(s))) return rfEq(hs(m[1]), rfDer(f));
  if ((m = /^Giá trị (lớn|nhỏ) nhất của hàm số trên đoạn \[(.+); (.+)\] bằng (.+)$/.exec(s))) { const g = gtTrenDoan(f, fr(m[2]), fr(m[3])); return eq(m[1] === "lớn" ? g.max : g.min, fr(m[4])); }
  if ((m = /^Hàm số (đồng|nghịch) biến trên khoảng (\(.+\))$/.exec(s))) { const [a, b] = khoang(m[2]); return donDieuTren(f, a, b, m[1] === "đồng" ? 1 : -1); }
  if ((m = /^Hàm số (đồng|nghịch) biến trên từng khoảng xác định$/.exec(s))) return bienThien(f).every((k) => k.s === (m[1] === "đồng" ? 1 : -1));
  if ((m = /^Hàm số (đồng|nghịch) biến trên mỗi khoảng (\(.+\)) và (\(.+\))$/.exec(s))) return [m[2], m[3]].every((k) => { const [a, b] = khoang(k); return donDieuTren(f, a, b, m[1] === "đồng" ? 1 : -1); });
  if ((m = /^Hàm số đạt cực (tiểu|đại) tại x = (.+)$/.exec(s))) return cucTri(f).some((c) => c.loai === (m[1] === "tiểu" ? "CT" : "CĐ") && eq(c.x, fr(m[2])));
  if ((m = /^Giá trị cực (đại|tiểu) của hàm số bằng (.+)$/.exec(s))) return eq(motCucTri(f, m[1] === "đại" ? "CĐ" : "CT").y, fr(m[2]));
  if (/^Giá trị cực tiểu của hàm số lớn hơn giá trị cực đại của hàm số$/.test(s)) return cmp(motCucTri(f, "CT").y, motCucTri(f, "CĐ").y) > 0;
  if (/^Đồ thị hàm số có hai điểm cực trị nằm về hai phía của trục hoành$/.test(s)) { const c = cucTri(f); return c.length === 2 && toNum(c[0].y) * toNum(c[1].y) < 0; }
  if ((m = /^Phương trình f\(x\) = (.+) có (ba nghiệm phân biệt|đúng hai nghiệm phân biệt)$/.exec(s))) { assert.equal(deg(f.Q), 0); return demNghiem(rfSub(f, RF([fr(m[1])])).P) === (m[2] === "ba nghiệm phân biệt" ? 3 : 2); }
  if ((m = /^Có đúng (\d+) giá trị nguyên của m để đường thẳng y = m và đồ thị hàm số y = f\(x\) có ba điểm chung$/.exec(s))) {
    assert.equal(deg(f.Q), 0); let n = 0;
    for (let k = -500; k <= 500; k++) if (demNghiem(rfSub(f, RF([F(k)])).P) === 3) { assert.ok(Math.abs(k) < 500, "tập giá trị m không bị chặn"); n++; }
    return n === +m[1]; }
  if ((m = /^Đường thẳng x = (.+) là tiệm cận đứng của đồ thị hàm số$/.exec(s))) return tiemCan(f).dung.some((x) => eq(x, fr(m[1])));
  if ((m = /^Đường thẳng y = (.+) là tiệm cận ngang của đồ thị hàm số$/.exec(s))) { const t = tiemCan(f).ngang; return !!t && eq(t, fr(m[1])); }
  if ((m = /^Đường thẳng y = (.+) là tiệm cận xiên của đồ thị hàm số$/.exec(s))) { const t = tiemCan(f).xien; return deg(f.Q) >= 1 && !!t && rfEq(hs(m[1]), RF([t.c, t.m])); }
  if ((m = /^Đồ thị hàm số có (\S+) đường tiệm cận$/.exec(s))) return soTiemCan(f) === SO_CHU[m[1]];
  if ((m = /^Tập xác định của hàm số là ℝ \\ \{(.+)\}$/.exec(s))) { const xs = m[1].split("; ").map(fr); return lo(f).length === xs.length && xs.every((x) => lo(f).some((y) => eq(x, y))); }
  if ((m = /^Đồ thị hàm số nhận điểm \((.+); (.+)\) làm tâm đối xứng$/.exec(s))) { const [a, b] = tamDoiXung(f); return eq(a, fr(m[1])) && eq(b, fr(m[2])); }
  if ((m = /^Đồ thị hàm số cắt trục hoành tại điểm có hoành độ bằng (.+)$/.exec(s))) return pEval(f.P, fr(m[1])).n === 0 && pEval(f.Q, fr(m[1])).n !== 0;
  if ((m = /^Đồ thị hàm số cắt trục tung tại điểm \(0; (.+)\)$/.exec(s))) return eq(rfEval(f, F(0)), fr(m[1]));
  throw new Error("không đọc được mệnh đề: " + s);
};
// dấu của đa thức (hay phân thức) g trên khoảng (a; b): 1 hay −1 khi g cùng dấu trên cả khoảng (trừ các điểm g bằng 0), 0 khi đổi dấu hay
// không xác định trong khoảng
const dauTren = (g, a, b) => {
  if (lo(g).some((x) => (a === -Infinity || cmp(x, a) > 0) && (b === Infinity || cmp(x, b) < 0))) return 0;
  const z = nghiem(g.P).filter((x) => (a === -Infinity || cmp(x, a) > 0) && (b === Infinity || cmp(x, b) < 0)), ks = [a, ...z, b], s = new Set();
  ks.slice(1).forEach((c, i) => s.add(dau(g, giua(ks[i], c))));
  return s.size === 1 ? [...s][0] : 0;
};
// số lần đổi dấu của đa thức P trên ℝ (số nghiệm bội lẻ): với P = f′ là số điểm cực trị của f
const soDoiDau = (P) => {
  P = pTrim(P); if (P.length <= 1) return 0;
  const B = 1 + Math.max(...P.slice(0, -1).map((a) => Math.abs(toNum(a) / toNum(P[P.length - 1])))), h = B / 20000;
  let k = 0, prev = 0;
  for (let x = -B - h; x <= B + h; x += h) { const v = Math.sign(pEvalF(P, x)); if (v && prev && v !== prev) k++; if (v) prev = v; }
  return k;
};
// nguyên hàm của đa thức (hằng số 0)
const pNguyenHam = (p) => [F(0), ...p.map((a, i) => div(a, F(i + 1)))];
// hình: loại hình đã gặp (bảng biến thiên, đồ thị…), để kiểm tra đủ các loại hình lời giao việc ghi
const loaiHinh = new Set();
const ghiLoai = (s) => loaiHinh.add(s);

/* ---------- kiểm tra từng câu ---------- */
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const ngoaiDoan = (g, a, b) => { const c = g.curves.flat(); assert.ok(Math.abs(Math.min(...c.map((p) => p[0])) - a) < 1e-6 && Math.abs(Math.max(...c.map((p) => p[0])) - b) < 1e-6, "đồ thị vẽ đúng trên đoạn [" + a + "; " + b + "]"); };
// hai đầu mút của đoạn đánh dấu bằng chấm tròn đúng chỗ (toạ độ trong hình làm tròn 0,1 px)
const dauMut = (g, f, a, b) => { assert.equal(g.dots.length, 2, "hai đầu mút đánh dấu"); [a, b].forEach((x, i) => assert.ok(Math.abs(g.dots[i][0] - x) < 0.2 / g.u && Math.abs(g.dots[i][1] - rfEvalF(f, x)) < 0.2 / g.u, "đầu mút x = " + x + " đánh dấu sai chỗ")); };
const CHECKS = [
  // ===== Bài 1. Tính đơn điệu và cực trị của hàm số =====
  { has: "có bảng biến thiên như hình vẽ. Trên khoảng nào dưới đây hàm số y = f(x) đồng biến?", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"); khopBBT(b, hs("−x³ − 3x² + 1"), "bảng biến thiên"); ghiLoai("bảng biến thiên");
    return theo(q, /^(\(.+\))$/, (k) => { const [a, c] = khoang(k[1]); return donDieuBang(b, a, c, 1); }); } },
  { has: "trên lưới ô vuông. Giá trị cực đại của hàm số đã cho bằng", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(x⁴ − 8x²)/4 + 7"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số"); ghiLoai("đồ thị bậc bốn trùng phương");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), motCucTri(f, "CĐ").y)); } },
  { has: "có đạo hàm f′(x) = (x − 2)(x + 5) với mọi x ∈ ℝ", right: (q) => {
    const g = hamTrongDe(q, /f′\(x\) = (.+) với mọi/); return theo(q, /^(\(.+\))$/, (k) => { const [a, c] = khoang(k[1]); return dauTren(g, a, c) === -1; }); } },
  { has: "Cho hàm số y = x³ + 3x² − 45x + 1. Mỗi ý sau", right: (q) => tfTheo(q, (s) => menhDeHam(s, hamTrongDe(q, /y = (.+)\. Mỗi/))) },
  { has: "Tìm giá trị cực tiểu của hàm số y = (x² − 4x + 12)/(x − 3)", right: (q) => motCucTri(hamTrongDe(q, /y = (.+)\.$/), "CT").y },
  { has: "đồng biến trên khoảng (4; +∞)?", right: (q) => {
    const [, src, a] = /hàm số y = (.+) đồng biến trên khoảng \((\d+); \+∞\)/.exec(q.q); let n = 0;
    // y′ ≥ 0 với mọi x > a (đa thức bậc hai theo x, hệ số của x² dương: xét dày trên [a; a + 50])
    for (let m = 1; m <= 300; m++) { const d = rfDer(hs(src, "x", { m: F(m) })).P; let ok = true; for (let x = +a; x <= +a + 50; x += 0.01) if (pEvalF(d, x) < -1e-9) { ok = false; break; } if (ok) { assert.ok(m < 300, "tập giá trị m không bị chặn"); n++; } }
    return F(n); } },
  { has: "đạt cực tiểu tại x = 4. Tìm m.", right: (q) => {
    const src = /hàm số y = (.+) \(m là tham số\)/.exec(q.q)[1], x0 = fr(/đạt cực tiểu tại x = (\S+)\. Tìm m/.exec(q.q)[1]), ra = [];
    for (let m = -100; m <= 100; m++) { const d = rfDer(hs(src, "x", { m: F(m) })); if (pEval(d.P, x0).n === 0 && dau(d, sub(x0, F(1, 1000))) < 0 && dau(d, add(x0, F(1, 1000))) > 0) ra.push(m); }
    assert.equal(ra.length, 1, "cần đúng một giá trị m"); return F(ra[0]); } },
  // ===== Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số =====
  { has: "liên tục trên đoạn [−3; 2] và có bảng biến thiên", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"); assert.deepEqual([b.pts[0].t, b.pts[b.pts.length - 1].t], ["−3", "2"]); ghiLoai("bảng biến thiên trên đoạn");
    const ys = b.val.flat().map(fr), min = ys.reduce((m, y) => (cmp(y, m) < 0 ? y : m));
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), min)); } },
  { has: "trên đoạn [−2; 2] (lưới ô vuông). Giá trị lớn nhất", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(x³ − 3x² − 9x + 3)/8"); assert.ok(khopDoThi(g, f, [F(-2), F(2)]), "đồ thị không khớp hàm số");
    dauMut(g, f, -2, 2); ngoaiDoan(g, -2, 2); ghiLoai("đồ thị bậc ba");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), gtTrenDoan(f, F(-2), F(2)).max)); } },
  { has: "Tìm giá trị lớn nhất của hàm số y = −x³ + 3x² + 9x − 4 trên đoạn", right: (q) => { const m = /y = (.+) trên đoạn \[(.+); (.+)\]/.exec(q.q); return gtTrenDoan(hs(m[1]), fr(m[2]), fr(m[3])).max; } },
  { has: "Giá trị nhỏ nhất của hàm số y = x³ − 27x + 10 trên đoạn", right: (q) => { const m = /y = (.+) trên đoạn \[(.+); (.+)\]/.exec(q.q), g = gtTrenDoan(hs(m[1]), fr(m[2]), fr(m[3])); return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), g.min)); } },
  { has: "không vượt quá 10?", right: (q) => {
    const [, src, a, b, c] = /hàm số y = (.+) trên đoạn \[(.+); (.+)\] không vượt quá (\d+)\?/.exec(q.q); let n = 0;
    for (let m = 1; m <= 300; m++) if (cmp(gtTrenDoan(hs(src, "x", { m: F(m) }), fr(a), fr(b)).max, fr(c)) <= 0) { assert.ok(m < 300, "tập giá trị m không bị chặn"); n++; }
    return F(n); } },
  // ===== Bài 3. Đường tiệm cận của đồ thị hàm số =====
  { has: "Tiệm cận đứng của đồ thị hàm số y = (7x − 3)/(x + 11)", right: (q) => { const t = tiemCan(hamTrongDe(q, /y = (.+) là đường thẳng/)); assert.equal(t.dung.length, 1); return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), t.dung[0])); } },
  { has: "Tiệm cận ngang của đồ thị hàm số đã cho là đường thẳng", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("(−6x + 3)/(x + 2)"); khopBBT(b, f, "bảng biến thiên"); ghiLoai("bảng biến thiên có ‖");
    return theo(q, /^y = (.+)$/, (k) => eq(fr(k[1]), tiemCan(f).ngang)); } },
  { has: "Cho hàm số y = (2x − 4)/(x² − 4). Mỗi ý sau", right: (q) => tfTheo(q, (s) => menhDeHam(s, hamTrongDe(q, /y = (.+)\. Mỗi/))) },
  { has: "có đúng hai đường tiệm cận đứng?", right: (q) => {
    const [, a, b, src] = /thuộc đoạn \[(.+); (.+)\] để đồ thị hàm số y = (.+) có đúng hai/.exec(q.q); let n = 0;
    for (let m = toNum(fr(a)); m <= toNum(fr(b)); m++) { const f = hs(src, "x", { m: F(m) }); if (demNghiem(f.Q) === 2) n++; }
    return F(n); } },
  // ===== Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số =====
  { has: "Hình vẽ trên lưới ô vuông là đồ thị của hàm số bậc ba y = f(x). Công thức của f(x) là", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"); assert.deepEqual(g.tcd.concat(g.tcn, g.tcx), [], "đồ thị hàm bậc ba không có tiệm cận");
    const r = theo(q, /^y = (.+)$/, (k) => khopDoThi(g, hs(k[1]))); bacBa(g).forEach((c, i) => assert.ok(Math.abs(c - toNum(hs(r.slice(4)).P[i] || F(0))) < 0.01, "đường cong không xác định đúng hàm bậc ba")); return r; } },
  { has: "Tâm đối xứng của đồ thị hàm số y = (−x + 5)/(x − 2) là điểm", right: (q) => { const [a, b] = tamDoiXung(hamTrongDe(q, /y = (.+) là điểm/)); return theo(q, /^\((.+); (.+)\)$/, (k) => eq(fr(k[1]), a) && eq(fr(k[2]), b)); } },
  { has: "Cho hàm số y = (x + 2)/(x − 1). Mỗi ý sau", right: (q) => tfTheo(q, (s) => menhDeHam(s, hamTrongDe(q, /y = (.+)\. Mỗi/))) },
  { has: "phương trình f(x) = m vô nghiệm?", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("(x² + 12)/(x − 2)"); khopBBT(b, f, "bảng biến thiên"); ghiLoai("bảng biến thiên có cực trị và ‖");
    // đếm nghiệm của f(x) = m theo bảng: mỗi khoảng đơn điệu cho một nghiệm khi m nằm giữa hai giá trị ở hai đầu; m bằng giá trị tại một điểm thì điểm đó là nghiệm
    const v = (s) => (s === "+∞" ? Infinity : s === "−∞" ? -Infinity : toNum(fr(s)));
    let n = 0;
    for (let m = -200; m <= 200; m++) {
      let c = 0;
      b.sg.forEach((s, i) => { const a = v(b.val[i][1]), e = v(b.val[i + 1][0]); if (Math.min(a, e) < m && m < Math.max(a, e)) c++; });
      b.pts.forEach((p, i) => { if (b.mark[i] !== "‖" && Number.isFinite(toNum(p.x)) && v(b.val[i][0]) === m) c++; });
      // đối chiếu với hàm số: số nghiệm của f(x) = m (tử số của f − m, trừ chỗ f không xác định)
      const P = rfSub(f, RF([F(m)])).P; assert.equal(c, demNghiem(P), "đếm nghiệm theo bảng khác hàm số khi m = " + m);
      if (c === 0) { assert.ok(Math.abs(m) < 200); n++; }
    }
    return F(n); } },
  { has: "chạy nước rút", right: (q) => {
    const v = hamTrongDe(q, /v\(t\) = (.+?) \(m\/s\)/, "t"), v2 = rfDer(rfDer(v));
    return tfTheo(q, (s) => {
      let m;
      if ((m = /^Có thời điểm tốc độ của vận động viên đạt (\d+) m\/s$/.exec(s))) { const P = rfSub(v, RF([fr(m[1])])).P; return nghiem0(P).some((t) => cmp(t, F(0)) >= 0) || (deg(P) >= 1 && demNghiem(P) > 0 && false); }
      if ((m = /^Trong (\d+) giây đầu, tốc độ của vận động viên tăng càng lúc càng nhanh$/.exec(s))) { const T = +m[1]; let tang = true; for (let t = 0.01; t < T; t += 0.01) if (!(rfEvalF(rfDer(v), t) > 0 && rfEvalF(v2, t) > 0)) tang = false; return tang; }
      if ((m = /^Đường thẳng y = (\d+) là tiệm cận ngang của đồ thị hàm số y = v\(t\)$/.exec(s))) { const t = tiemCan(v).ngang; return !!t && eq(t, fr(m[1])); }
      if ((m = /^Sau (\d+) giây, tốc độ của vận động viên là (\d+) m\/s$/.exec(s))) return eq(rfEval(v, fr(m[1])), fr(m[2]));
      throw new Error("không đọc được mệnh đề: " + s); }); } },
  // ===== Bài 5. Ứng dụng đạo hàm để giải quyết vấn đề thực tiễn =====
  { has: "Công thức tính vận tốc tức thời v(t) (m/s) của vật là", right: (q) => { const s = hamTrongDe(q, /s\(t\) = (.+?) \(mét\)/, "t"); return theo(q, /^v\(t\) = (.+)$/, (k) => rfEq(hs(k[1], "t"), rfDer(s))); } },
  { has: "Nhiệt độ của một lò nung", right: (q) => rfEval(rfDer(hamTrongDe(q, /T\(t\) = (.+?) \(°C\)/, "t")), fr(/tại thời điểm t = (\d+)/.exec(q.q)[1])) },
  { has: "Vận tốc của đầu khắc nhỏ nhất tại thời điểm", right: (q) => {
    const s = hamTrongDe(q, /s\(t\) = (.+?) \(mm\)/, "t"), v = rfDer(s), [, a, b] = /(\d+) ≤ t ≤ (\d+)/.exec(q.q).map(Number), A = F(a), B = F(b);
    const xs = [A, B, ...diemTH(v).filter((t) => cmp(t, A) > 0 && cmp(t, B) < 0)], t0 = xs.reduce((m, t) => (cmp(rfEval(v, t), rfEval(v, m)) < 0 ? t : m));
    assert.ok(eq(rfEval(v, t0), gtTrenDoan(v, A, B).min)); return theo(q, /^t = (.+)$/, (k) => eq(fr(k[1]), t0)); } },
  { has: "khúc gỗ hình nón", essay: (q) => {
    const [, R, H] = /bán kính đáy (\d+) dm và chiều cao (\d+) dm/.exec(q.q).map(Number);
    // mặt cắt qua trục: h/H = (R − r)/R, nên h = H − (H/R)r; thể tích V = πr²h (bỏ π khi tìm cực đại)
    assert.equal(H / R, 2); const V = hs("x²(12 − 2x)"), xs = diemTH(V).filter((x) => toNum(x) > 0 && toNum(x) < R);
    assert.equal(xs.length, 1); assert.ok(bienThien(V).every((k) => toNum(k.b) <= 0 || toNum(k.a) >= R || (toNum(k.b) <= toNum(xs[0]) ? k.s > 0 : k.s < 0)), "thể tích tăng rồi giảm");
    const r = toNum(xs[0]), h = H - 2 * r, Vmax = toNum(rfEval(V, xs[0])); assert.deepEqual([r, h, Vmax], [4, 4, 64]);
    assert.equal(fmtDec(Vmax * Math.PI, 2), "201,06");
    essayCheck(q, ["h = 12 − 2r", "V(r) = πr²(12 − 2r) = π(12r² − 2r³)", "V′(r) = π(24r − 6r²) = 6πr(4 − r)", "r = 4", "r = 4 dm, h = 4 dm, thể tích lớn nhất 64π ≈ 201,06 dm³"],
      ["h/12 = (6 − r)/6", "Đáp số: bán kính đáy 4 dm, chiều cao 4 dm, thể tích lớn nhất 64π ≈ 201,06 dm³"]); } },

  // ===== Đề 2 =====
  { has: "Hàm số y = f(x) đạt cực đại tại điểm nào dưới đây?", right: (q) => {
    const b = doc(q, docBBT, "bảng xét dấu"); khopDau(b, hs("(x + 4)x²(x − 2)"), "bảng xét dấu"); ghiLoai("bảng xét dấu");
    const cd = b.pts.filter((p, i) => b.mark[i] === "0" && b.sg[i - 1] > 0 && b.sg[i] < 0).map((p) => p.x); assert.equal(cd.length, 1);
    return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), cd[0])); } },
  { has: "trên lưới ô vuông. Trên khoảng nào dưới đây hàm số y = f(x) nghịch biến?", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(x³ − 9x² + 15x + 9)/16"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số");
    return theo(q, /^(\(.+\))$/, (k) => { const [a, c] = khoang(k[1]); return donDieuTren(f, a, c, -1); }); } },
  { has: "Điểm cực tiểu của đồ thị hàm số đã cho là", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("2x³ − 15x² + 24x − 4"); khopBBT(b, f, "bảng biến thiên"); const c = motCucTri(f, "CT");
    return theo(q, /^\((.+); (.+)\)$/, (k) => eq(fr(k[1]), c.x) && eq(fr(k[2]), c.y)); } },
  { has: "eˣ đạt cực tiểu tại điểm nào dưới đây?", right: (q) => {
    // y = p(x)eˣ: y′ = (p + p′)eˣ cùng dấu với p + p′; điểm cực tiểu là nơi p + p′ đổi dấu từ âm sang dương
    const p = hamTrongDe(q, /Hàm số y = \((.+)\)eˣ đạt cực tiểu/), d = rfAdd(p, rfDer(p)), e = F(1, 1000), ct = nghiem0(d.P).filter((x) => dau(d, sub(x, e)) < 0 && dau(d, add(x, e)) > 0);
    assert.equal(ct.length, 1, "cần đúng một điểm cực tiểu"); return theo(q, /^x = (.+)$/, (k) => eq(fr(k[1]), ct[0])); } },
  { has: "có giá trị cực đại là a và giá trị cực tiểu là b", right: (q) => {
    const c = cucTri(hamTrongDe(q, /Hàm số y = (.+) có giá trị/)), cd = [...new Set(c.filter((x) => x.loai === "CĐ").map((x) => fmtSo(x.y)))], ct = [...new Set(c.filter((x) => x.loai === "CT").map((x) => fmtSo(x.y)))];
    assert.ok(cd.length === 1 && ct.length === 1, "một giá trị cực đại, một giá trị cực tiểu"); return sub(fr(cd[0]), fr(ct[0])); } },
  { has: "có đồ thị với hai điểm cực trị là A(", right: (q) => {
    const [x1, y1, x2, y2] = /A\(([^;]+); ([^)]+)\) và B\(([^;]+); ([^)]+)\)/.exec(q.q).slice(1).map(fr);
    // ẩn a, b, c, d: f′(x1) = f′(x2) = 0, f(x1) = y1, f(x2) = y2 (khử Gauss trên số hữu tỉ)
    const hang = (x, k) => (k === 0 ? [pw(x, 3), pw(x, 2), x, F(1)] : [mul(F(3), pw(x, 2)), mul(F(2), x), F(1), F(0)]);
    const A = [[...hang(x1, 1), F(0)], [...hang(x2, 1), F(0)], [...hang(x1, 0), y1], [...hang(x2, 0), y2]];
    for (let i = 0; i < 4; i++) { const p = A.findIndex((r, j) => j >= i && r[i].n !== 0); assert.ok(p >= 0, "hệ không có nghiệm duy nhất"); [A[i], A[p]] = [A[p], A[i]];
      for (let j = 0; j < 4; j++) if (j !== i && A[j][i].n !== 0) { const t = div(A[j][i], A[i][i]); A[j] = A[j].map((v, k) => sub(v, mul(t, A[i][k]))); } }
    const [a, b, c, d] = A.map((r, i) => div(r[4], r[i])), f = RF([d, c, b, a]);
    assert.ok(cucTri(f).some((t) => t.loai === "CĐ" && eq(t.x, x1)) && cucTri(f).some((t) => t.loai === "CT" && eq(t.x, x2)), "A là điểm cực đại, B là điểm cực tiểu");
    return rfEval(f, fr(/Tính f\((.+)\)\./.exec(q.q)[1])); } },
  { has: "hình vẽ là đồ thị của hàm số y = f′(x) trên lưới ô vuông. Mỗi ý", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị của đạo hàm"), d = hs("−(x + 1)(x − 2)²/2"); assert.ok(khopDoThi(g, d), "đồ thị không khớp f′"); ghiLoai("đồ thị của đạo hàm");
    return tfTheo(q, (s) => {
      let m;
      if ((m = /^Hàm số f (đồng|nghịch) biến trên khoảng (\(.+\))$/.exec(s))) { const [a, c] = khoang(m[2]); return dauTren(d, a, c) === (m[1] === "đồng" ? 1 : -1); }
      if ((m = /^f có cực (đại|tiểu) tại x = (.+)$/.exec(s))) { const x = fr(m[2]), e = F(1, 1000); return pEval(d.P, x).n === 0 && dau(d, sub(x, e)) === (m[1] === "đại" ? 1 : -1) && dau(d, add(x, e)) === (m[1] === "đại" ? -1 : 1); }
      if ((m = /^f\((.+)\) > f\((.+)\)$/.exec(s))) { const G = pNguyenHam(d.P); return cmp(pEval(G, fr(m[1])), pEval(G, fr(m[2]))) > 0; }
      throw new Error("không đọc được mệnh đề: " + s); }); } },
  { has: "có bảng biến thiên trên khoảng (0; +∞)", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("x + 16/x + 3");
    // trên khoảng (0; +∞): hàng x là 0, các điểm tới hạn dương, +∞; giá trị ở 0 là giới hạn bên phải
    const z = diemTH(f).filter((x) => toNum(x) > 0); assert.deepEqual(b.pts.map((p) => p.t), ["0", ...z.map(fmtSo), "+∞"]); assert.deepEqual(b.mark, ["", ...z.map(() => "0"), ""]);
    const ks = [F(0), ...z, Infinity]; b.sg.forEach((s, i) => assert.equal(s, dau(rfDer(f), giua(ks[i], ks[i + 1]))));
    assert.ok(khopGT(b.val[0][0], gioiHanLo(f, F(0), 1)) && khopGT(b.val[b.val.length - 1][0], gioiHanVC(f, 1)) && z.every((x, i) => khopGT(b.val[i + 1][0], rfEval(f, x))), "giá trị trong bảng khớp hàm số");
    const min = z.map((x) => rfEval(f, x)).reduce((m, y) => (cmp(y, m) < 0 ? y : m)); ghiLoai("bảng biến thiên trên khoảng");
    return theo(q, /^bằng (.+)$/, (k) => eq(fr(k[1]), min)); } },
  { has: "có f′(x) > 0 với mọi x thuộc khoảng (2; 6)", right: (q) => { const [, a, b] = /liên tục trên đoạn \[([^;]+); ([^\]]+)\]/.exec(q.q); assert.ok(/Giá trị lớn nhất/.test(q.q)); return theo(q, /^f\(([^()]+)\)$/, (k) => eq(fr(k[1]), fr(b)) && cmp(fr(b), fr(a)) > 0); } },
  { has: "Tìm giá trị nhỏ nhất của hàm số y = 2x³ − 3x² − 12x + 10 trên đoạn", right: (q) => { const m = /y = (.+) trên đoạn \[(.+); (.+)\]/.exec(q.q); return gtTrenDoan(hs(m[1]), fr(m[2]), fr(m[3])).min; } },
  { has: "Giá trị lớn nhất của hàm số y = (x − 1)/(x² + 3) trên ℝ bằng", right: (q) => {
    const f = hamTrongDe(q, /y = (.+) trên ℝ/), c = cucTri(f).filter((x) => x.loai === "CĐ"); assert.equal(lo(f).length, 0, "hàm số xác định trên ℝ");
    const max = c.map((x) => x.y).reduce((m, y) => (cmp(y, m) > 0 ? y : m)); assert.ok(cmp(max, tiemCan(f).ngang) > 0, "giá trị cực đại lớn hơn giới hạn ở vô cực");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), max)); } },
  { has: "Tìm giá trị nhỏ nhất của hàm số y = 2cos³x − 3cos²x + 10", right: (q) => { const src = /y = (.+)\.$/.exec(q.q)[1].replace(/cos³x/g, "t³").replace(/cos²x/g, "t²").replace(/cos x/g, "t"); return gtTrenDoan(hs(src, "t"), F(-1), F(1)).min; } },
  { has: "Tiệm cận ngang của đồ thị hàm số là đường thẳng", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(3x − 6)/(x − 4)"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số"); khopTiemCan(g, f, "đồ thị"); ghiLoai("đồ thị phân thức có tiệm cận đứng, ngang");
    assert.equal(g.tcn.length, 1); return theo(q, /^y = (.+)$/, (k) => Math.abs(toNum(fr(k[1])) - g.tcn[0]) < 1e-6); } },
  { has: "Đồ thị của hàm số nào dưới đây có tiệm cận đứng là đường thẳng x = 7?", right: (q) => theo(q, /^y = (.+)$/, (k) => tiemCan(hs(k[1])).dung.some((x) => eq(x, F(7)))) },
  { has: "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = (x² − 1)/(x² − 3x + 2)", right: (q) => {
    const f = hamTrongDe(q, /hàm số y = (.+) là$/), t = tiemCan(f); assert.equal(t.xien, null); return theo(q, /^(\d+)$/, (k) => +k[1] === t.dung.length + (t.ngang ? 1 : 0)); } },
  { has: "có tiệm cận xiên đi qua điểm A(2; 5)", right: (q) => {
    const src = /hàm số y = (.+) \(m là tham số\)/.exec(q.q)[1], [X, Y] = /A\((.+); (.+)\)/.exec(q.q).slice(1).map(fr), ra = [];
    for (let m = -100; m <= 100; m++) { const f = hs(src, "x", { m: F(m) }), t = tiemCan(f).xien; if (deg(f.Q) >= 1 && t && eq(add(mul(t.m, X), t.c), Y)) ra.push(m); }
    assert.equal(ra.length, 1, "cần đúng một giá trị m"); return F(ra[0]); } },
  { has: "Hình vẽ là bảng biến thiên của một hàm số bậc ba. Công thức của hàm số đó là", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"); return theo(q, /^y = (.+)$/, (k) => { try { khopBBT(b, hs(k[1]), "thử"); return true; } catch (e) { return false; } }); } },
  { has: "Phương trình f(x) = 1 có bao nhiêu nghiệm thực?", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("x³ − 3x − 1"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số");
    bacBa(g).forEach((c, i) => assert.ok(Math.abs(c - toNum(f.P[i] || F(0))) < 0.01, "đường cong không xác định đúng hàm bậc ba"));
    const n = demNghiem(rfSub(f, RF([F(1)])).P); return theo(q, /^(\d+)$/, (k) => +k[1] === n); } },
  { has: "Cho hàm số y = (x² − 5x + 5)/(x − 1). Mỗi ý sau", right: (q) => tfTheo(q, (s) => menhDeHam(s, hamTrongDe(q, /y = (.+)\. Mỗi/))) },
  { has: "Số chim của một loài", right: (q) => {
    const P = hamTrongDe(q, /P\(t\) = (.+?) \(con\)/, "t"), t = tiemCan(P);
    assert.ok(bienThien(P).every((k) => toNum(k.b) <= 0 || k.s < 0), "số chim giảm dần khi t ≥ 0");
    assert.ok(t.ngang && dau(rfSub(P, RF([t.ngang])), F(0)) > 0 && lo(rfSub(P, RF([t.ngang]))).every((x) => toNum(x) < 0) && nghiem0(rfSub(P, RF([t.ngang])).P).length === 0, "P(t) luôn lớn hơn giới hạn");
    return t.ngang; } },
  { has: "Bảng biến thiên của hàm số bậc ba y = f(x) cho ở hình vẽ. Mỗi ý", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("x³ − 3x² − 9x + 5"); khopBBT(b, f, "bảng biến thiên"); return tfTheo(q, (s) => menhDeHam(s, f)); } },
  { has: "một xưởng mộc làm ra x cái bàn", right: (q) => { // C′(n) ≈ C(n + 1) − C(n): số tiền tốn thêm để làm cái thứ n + 1
    const [, n_, v] = /Biết C′\((\d+)\) = (\d+)\./.exec(q.q); return theo(q, /^làm thêm cái bàn thứ (\d+) tốn thêm khoảng (\d+) nghìn đồng$/, (k) => +k[1] === +n_ + 1 && k[2] === v); } },
  { has: "Doanh thu (nghìn đồng) khi bán được x sản phẩm", right: (q) => rfEval(rfDer(hamTrongDe(q, /R\(x\) = (.+), 0/)), fr(/tại x = (\d+)/.exec(q.q)[1])) },
  { has: "Trong một lần chạy thử, vận tốc của một ô tô", right: (q) => rfEval(rfDer(hamTrongDe(q, /v\(t\) = (.+?) \(m\/s\)/, "t")), fr(/lúc t = (\d+)/.exec(q.q)[1])) },
  { has: "Một sân vận động gồm phần sân cỏ", essay: (q) => {
    const L = +/dài (\d+) m/.exec(q.q)[1]; assert.equal(L, 400);
    // 2x + 2πr = L; S(r) = 2r(L/2 − πr) = Lr − 2πr²: đỉnh parabol r = L/(4π); AB = L/2 − πr, AD = 2r
    const r = L / (4 * Math.PI), AB = L / 2 - Math.PI * r, AD = 2 * r; assert.ok(Math.abs(AB - 100) < 1e-9 && fmtDec(AD, 2) === "63,66");
    for (let k = 1; k < 200; k++) { const rr = (k / 200) * (L / (2 * Math.PI)); assert.ok(L * rr - 2 * Math.PI * rr * rr <= L * r - 2 * Math.PI * r * r + 1e-9, "diện tích lớn nhất tại r = 100/π"); }
    essayCheck(q, ["x = 200 − πr", "S(r) = 2r(200 − πr) = 400r − 2πr²", "S′(r) = 400 − 4πr", "r = 100/π", "AB = 100 m, AD = 200/π ≈ 63,66 m"], ["Đáp số: sân cỏ dài 100 m, rộng 200/π ≈ 63,66 m"]); } },

  // ===== câu riêng của đề ngẫu nhiên =====
  { has: "không xác định tại x = 1 và có bảng xét dấu", right: (q) => {
    const b = doc(q, docBBT, "bảng xét dấu"), f = hs("(x² + 15)/(x − 1)"); khopBBT(b, f, "bảng xét dấu"); ghiLoai("bảng xét dấu có ‖");
    return theo(q, /^(\(.+\))$/, (k) => { const [a, c] = khoang(k[1]); return donDieuBang(b, a, c, 1); }); } },
  { has: "trên lưới ô vuông. Giá trị cực tiểu của hàm số đã cho bằng", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("−(x − 1)⁴/4 + 2(x − 1)²"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), motCucTri(f, "CT").y)); } },
  { has: "Điểm cực đại của đồ thị hàm số đã cho là", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(2x³ + 3x² − 12x + 25)/9"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số"); const c = motCucTri(f, "CĐ");
    return theo(q, /^\((.+); (.+)\)$/, (k) => eq(fr(k[1]), c.x) && eq(fr(k[2]), c.y)); } },
  { has: "Cho hàm số y = (x² + 2x + 10)/(x + 1). Mỗi ý sau", right: (q) => tfTheo(q, (s) => menhDeHam(s, hamTrongDe(q, /y = (.+)\. Mỗi/))) },
  { has: "Tính khoảng cách giữa hai điểm cực trị của đồ thị hàm số y = 2x³ − 6x + 1", right: (q) => {
    const c = cucTri(hamTrongDe(q, /hàm số y = (.+) \(làm tròn/)); assert.equal(c.length, 2); return Math.hypot(toNum(sub(c[0].x, c[1].x)), toNum(sub(c[0].y, c[1].y))); } },
  { has: "có đúng một điểm cực trị?", right: (q) => {
    const [, a, b, src] = /thuộc đoạn \[(.+); (.+)\] để hàm số y = (.+) có đúng một/.exec(q.q); let n = 0;
    for (let m = toNum(fr(a)); m <= toNum(fr(b)); m++) if (soDoiDau(rfDer(hs(src, "x", { m: F(m) })).P) === 1) n++;
    return F(n); } },
  { has: "nằm ở hai phía khác nhau so với trục hoành?", right: (q) => {
    const src = /đồ thị hàm số y = (.+) nằm ở hai phía/.exec(q.q)[1]; let n = 0;
    for (let m = -300; m <= 300; m++) if (menhDeHam("Đồ thị hàm số có hai điểm cực trị nằm về hai phía của trục hoành", hs(src, "x", { m: F(m) }))) { assert.ok(Math.abs(m) < 300, "tập giá trị m không bị chặn"); n++; }
    return F(n); } },
  { has: "trên đoạn [−1; 3] (lưới ô vuông). Giá trị nhỏ nhất", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(x⁴ − 8x²)/4 + 3/2"); assert.ok(khopDoThi(g, f, [F(-1), F(3)]), "đồ thị không khớp hàm số");
    dauMut(g, f, -1, 3); ngoaiDoan(g, -1, 3); ghiLoai("đồ thị trên đoạn");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), gtTrenDoan(f, F(-1), F(3)).min)); } },
  { has: "Giá trị lớn nhất của hàm số đã cho trên ℝ bằng", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"), f = hs("−x⁴ + 2x² + 1"); khopBBT(b, f, "bảng biến thiên");
    assert.ok(b.val[0][0] === "−∞" && b.val[b.val.length - 1][0] === "−∞", "hai đầu bảng tiến tới −∞");
    const max = b.val.flat().filter((s) => !/∞/.test(s)).map(fr).reduce((m, y) => (cmp(y, m) > 0 ? y : m)); return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), max)); } },
  { has: "Tính M + m.", right: (q) => { const m = /hàm số y = (.+) trên đoạn \[(.+); (.+)\]\./.exec(q.q), g = gtTrenDoan(hs(m[1]), fr(m[2]), fr(m[3])); return add(g.max, g.min); } },
  { has: "Giá trị nhỏ nhất của hàm số y = x² + 54/x trên khoảng (0; +∞)", right: (q) => {
    const f = hamTrongDe(q, /y = (.+) trên khoảng/), z = diemTH(f).filter((x) => toNum(x) > 0); assert.equal(z.length, 1);
    assert.ok(gioiHanLo(f, F(0), 1) === Infinity && gioiHanVC(f, 1) === Infinity && dau(rfDer(f), giua(F(0), z[0])) < 0 && dau(rfDer(f), giua(z[0], Infinity)) > 0, "giảm rồi tăng trên (0; +∞)");
    return theo(q, /^(.+)$/, (k) => eq(fr(k[1]), rfEval(f, z[0]))); } },
  { has: "Biết giá trị lớn nhất của hàm số y = 2x³ + 9x² − 24x + m trên đoạn [−1; 2] bằng 52", right: (q) => {
    const [, src, a, b, M] = /hàm số y = (.+) trên đoạn \[(.+); (.+)\] bằng (.+)\. Tìm/.exec(q.q), ra = [];
    for (let m = -100; m <= 100; m++) { const g = gtTrenDoan(hs(src, "x", { m: F(m) }), fr(a), fr(b)); if (eq(g.max, fr(M))) ra.push(g.min); }
    assert.equal(ra.length, 1, "cần đúng một giá trị m"); return ra[0]; } },
  { has: "khi x dần tới 8 từ bên phải", right: (q) => { const x0 = fr(/dần tới (\d+) từ bên phải/.exec(q.q)[1]); assert.ok(/f\(x\) → −∞ khi x dần tới/.test(q.q)); return theo(q, /^Đường thẳng x = (.+) là tiệm cận đứng của đồ thị hàm số$/, (k) => eq(fr(k[1]), x0)); } },
  { has: "tiệm cận đứng và tiệm cận xiên của đồ thị. Tiệm cận xiên của đồ thị hàm số là đường thẳng", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(x² + 2x + 1)/(x − 1)"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số"); khopTiemCan(g, f, "đồ thị"); ghiLoai("đồ thị phân thức có tiệm cận xiên");
    assert.equal(g.tcx.length, 1); const [mm, cc] = g.tcx[0]; return theo(q, /^y = (.+)$/, (k) => { const h = hs(k[1]); return deg(h.Q) === 0 && Math.abs(toNum(h.P[1] || F(0)) - mm) < 1e-6 && Math.abs(toNum(h.P[0] || F(0)) - cc) < 1e-6; }); } },
  { has: "Đồ thị hàm số y = (2x² + 5x + 1)/(x + 3) có tiệm cận xiên là đường thẳng y = ax + b", right: (q) => { const t = tiemCan(hamTrongDe(q, /hàm số y = (.+) có tiệm cận xiên/)).xien; return add(t.m, t.c); } },
  { has: "Cho hàm số y = (x² − 3x + m)/(x − 2), với m là tham số", right: (q) => {
    const src = /y = (.+), với m/.exec(q.q)[1], fm = (m) => hs(src, "x", { m });
    return tfTheo(q, (s) => {
      let m;
      if ((m = /^Khi m = (.+), đồ thị hàm số không có tiệm cận đứng$/.exec(s))) return tiemCan(fm(fr(m[1]))).dung.length === 0;
      if ((m = /^Khi m = (.+), đường thẳng x = (.+) là tiệm cận đứng của đồ thị hàm số$/.exec(s))) return tiemCan(fm(fr(m[1]))).dung.some((x) => eq(x, fr(m[2])));
      if ((m = /^Khi m = (.+), đường thẳng y = (.+) là tiệm cận xiên của đồ thị hàm số$/.exec(s))) { const f = fm(fr(m[1])), t = tiemCan(f).xien; return deg(f.Q) >= 1 && !!t && rfEq(hs(m[2]), RF([t.c, t.m])); }
      if ((m = /^Khi m = (.+), đồ thị hàm số có tiệm cận ngang$/.exec(s))) return !!tiemCan(fm(fr(m[1]))).ngang;
      throw new Error("không đọc được mệnh đề: " + s); }); } },
  { has: "hai đường nét đứt là các tiệm cận đứng và ngang của đồ thị. Công thức của f(x) là", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), r = theo(q, /^y = (.+)$/, (k) => khopDoThi(g, hs(k[1]))); khopTiemCan(g, hs(r.slice(4)), "đồ thị"); return r; } },
  { has: "Hàm số nào dưới đây có bảng biến thiên như hình vẽ?", right: (q) => {
    const b = doc(q, docBBT, "bảng biến thiên"); return theo(q, /^y = (.+)$/, (k) => { try { khopBBT(b, hs(k[1]), "thử"); return true; } catch (e) { return false; } }); } },
  { has: "Hàm số y = (ax + b)/(x + c), với a, b, c là các số thực, có đồ thị", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(2x − 4)/(x + 1)"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số"); khopTiemCan(g, f, "đồ thị");
    // tiệm cận ngang y = a, tiệm cận đứng x = −c, giao điểm với trục tung (0; b/c)
    const a = g.tcn[0], c = -g.tcd[0], b = toNum(rfEval(f, F(0))) * c, dauSo = { a, b, c };
    return theo(q, /^(.+)$/, (k) => k[1].split(", ").every((t) => { const m = /^([abc]) ([<>]) 0$/.exec(t); assert.ok(m, "lựa chọn lạ " + t); return m[2] === ">" ? dauSo[m[1]] > 0 : dauSo[m[1]] < 0; })); } },
  { has: "Phương trình |f(x)| = 2 có mấy nghiệm thực?", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("x³ − 3x² + 1"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số");
    bacBa(g).forEach((c, i) => assert.ok(Math.abs(c - toNum(f.P[i] || F(0))) < 0.01, "đường cong không xác định đúng hàm bậc ba"));
    const c = fr(/\|f\(x\)\| = (\d+)/.exec(q.q)[1]); return F(demNghiem(rfSub(f, RF([c])).P) + demNghiem(rfAdd(f, RF([c])).P)); } },
  { has: "là đồ thị của hàm số y = ax³ + bx² + cx + d (a, b, c, d là các số thực, a ≠ 0) trên lưới ô vuông. Mỗi ý", right: (q) => {
    const g = doc(q, docDoThi, "đồ thị"), f = hs("(−x³ + 3x² + 9x − 11)/8"); assert.ok(khopDoThi(g, f), "đồ thị không khớp hàm số");
    const h = bacBa(g); h.forEach((c, i) => assert.ok(Math.abs(c - toNum(f.P[i] || F(0))) < 0.01, "đường cong không xác định đúng hàm bậc ba"));
    const [d, , , a] = f.P.map(toNum), ct = cucTri(f), [x0, y0] = tamDoiXung(f);
    return tfTheo(q, (s) => {
      if (s === "a > 0") return a > 0;
      if (s === "d < 0") return d < 0;
      if (s === "Hai điểm cực trị của hàm số cùng dấu") { assert.equal(ct.length, 2); return toNum(ct[0].x) * toNum(ct[1].x) > 0; }
      if (s === "Tâm đối xứng của đồ thị nằm trên trục hoành") return toNum(y0) === 0 && Number.isFinite(toNum(x0));
      throw new Error("không đọc được mệnh đề: " + s); }); } },
  { has: "lượng pin còn lại của một điện thoại sau t giờ sử dụng", right: (q) => { // P′(a) = v là tốc độ thay đổi tức thời lúc a giờ: v < 0 thì đang giảm
    const [, a, v] = /Biết P′\((\d+)\) = (−?\d+)\./.exec(q.q), t = toNum(fr(v));
    return theo(q, /^Tại thời điểm (\d+) giờ, lượng pin đang (tăng|giảm) với tốc độ (\d+)%\/giờ$/, (k) => k[1] === a && k[2] === (t < 0 ? "giảm" : "tăng") && +k[3] === Math.abs(t)); } },
  { has: "Người ta bơm khí vào một quả bóng bay", right: (q) => {
    // V(r) = 4πr³/3: V′(r) = 4πr² (hệ số của π)
    assert.ok(/V\(r\) = 4πr³\/3/.test(q.q)); const r = fr(/khi bán kính bằng (\d+) cm/.exec(q.q)[1]), k = rfEval(rfDer(hs("4x³/3")), r);
    return theo(q, /^(\d+)π cm³\/cm$/, (m) => eq(fr(m[1]), k)); } },
  { has: "Lượng nước trong bể ở phút thứ t tính từ lúc mở van", right: (q) => rfEval(rfDer(hamTrongDe(q, /V\(t\) = (.+?) \(lít\)/, "t")), fr(/tại thời điểm t = (\d+)/.exec(q.q)[1])) },
  { has: "Một tờ áp phích hình chữ nhật có diện tích 1 500 cm²", right: (q) => {
    const S = +/diện tích (\d[\d ]*) cm²/.exec(q.q)[1].replace(/ /g, ""), tb = +/Lề trên và lề dưới mỗi lề rộng (\d+) cm/.exec(q.q)[1], lr = +/lề trái và lề phải mỗi lề rộng (\d+) cm/.exec(q.q)[1];
    // chiều rộng x, chiều dài S/x: phần in (x − 2·lr)(S/x − 2·tb)
    const A = hs("(x − a)(b/x − c)", "x", { a: F(2 * lr), b: F(S), c: F(2 * tb) }), z = diemTH(A).filter((x) => toNum(x) > 2 * lr); assert.equal(z.length, 1);
    assert.ok(dau(rfDer(A), giua(F(2 * lr), z[0])) > 0 && dau(rfDer(A), giua(z[0], Infinity)) < 0, "tăng rồi giảm"); return rfEval(A, z[0]); } },
];

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài) ---------- */
let n = 0;
const dung = new Set();
// đáp án câu trả lời ngắn viết như học sinh gõ (số âm có dấu −, phẩy thập phân): tối đa 4 kí tự như đề tốt nghiệp
const chuDapAn = (q) => (typeof q.ans === "string" ? q.ans : fmtDec(F(Math.round(q.ans * 100), 100)));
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
      const lt = /\(.*làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/.exec(q.q);
      if (lt) {
        const k = { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 }[lt[1]];
        assert.ok(q.tol === 10 ** -k / 2, "tol phải bằng nửa đơn vị làm tròn: " + q.tol);
        assert.ok(Math.abs(a - lamTron(want, k)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want) + " ≈ " + lamTron(want, k));
        assert.ok(Math.abs(a - toNum(want)) <= q.tol, "số chính xác nằm ngoài sai số");
      } else {
        assert.ok(Math.abs(a - toNum(want)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      }
      if (typeof q.ans === "string") { const f = fr(q.ans); assert.ok(q.ans === f.n + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); }
      assert.ok(typeof q.ans === "string" || Number.isInteger(q.ans * 100 + 1e-9 * Math.sign(q.ans)) || Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      assert.ok([...chuDapAn(q)].length <= 4, "đáp án câu trả lời ngắn quá 4 kí tự: " + chuDapAn(q));
    } else {
      const got = { tf4: () => q.a }[q.type] || (() => q.o[0]);
      assert.strictEqual(JSON.stringify(got()), JSON.stringify(want), "đáp án " + JSON.stringify(got()) + ", tính được " + JSON.stringify(want));
    }
    if (q.type === "mc") {
      assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      assert.equal(new Set(q.o).size, q.o.length, "hai lựa chọn giống nhau");
      const dai_ = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * dai_ && q.o[0].length - dai_ > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "tf4") assert.ok(want.includes(true) && want.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "12-toan.js" && /^toan12-gk1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc ghi
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
["bảng biến thiên", "bảng xét dấu", "đồ thị bậc ba", "đồ thị bậc bốn trùng phương", "đồ thị phân thức có tiệm cận đứng, ngang", "đồ thị phân thức có tiệm cận xiên", "đồ thị của đạo hàm"]
  .forEach((t) => assert.ok(loaiHinh.has(t), "kho thiếu loại hình: " + t));

// tự thử vài bộ đọc với giá trị biết trước, và bộ đọc hình bắt được hình vẽ sai
{
  assert.equal(soDoiDau(hs("4x³").P), 1); assert.equal(soDoiDau(hs("x²(x − 1)").P), 1); assert.equal(soDoiDau(rfDer(hs("x⁴ − 2x² + 1")).P), 3);
  assert.equal(dauTren(hs("(x − 1)(x + 3)"), F(-3), F(1)), -1); assert.equal(dauTren(hs("(x − 1)(x + 3)"), F(-4), F(1)), 0);
  assert.deepEqual(tamDoiXung(hs("(2x − 3)/(x − 1)")).map(toNum), [1, 2]); assert.deepEqual(tamDoiXung(hs("x³ − 3x² + 4")).map(toNum), [1, 2]);
  assert.deepEqual(tamDoiXung(hs("(x² + 2x + 2)/(x + 1)")).map(toNum), [-1, 0]); assert.equal(soTiemCan(hs("(2x − 4)/(x² − 4)")), 2);
  assert.equal(menhDeHam("Đồ thị hàm số có hai điểm cực trị nằm về hai phía của trục hoành", hs("x³ − 3x² + 1")), true);
  assert.equal(menhDeHam("Đồ thị hàm số có hai điểm cực trị nằm về hai phía của trục hoành", hs("x³ − 3x² + 5")), false);
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const q1 = tim("Điểm cực tiểu của đồ thị hàm số đã cho là");
  assert.throws(() => khopBBT(docBBT(q1.svg.replace(">−20<", ">−21<"), "thử"), hs("2x³ − 15x² + 24x − 4"), "thử"), /giá trị tại x = 4/);
  const q2 = tim("Phương trình |f(x)| = 2 có mấy nghiệm thực?");
  assert.equal(khopDoThi(docDoThi(q2.svg, "thử"), hs("x³ − 3x² + 2")), false);
  const q3 = tim("tiệm cận đứng và tiệm cận xiên của đồ thị. Tiệm cận xiên");
  assert.throws(() => khopTiemCan(docDoThi(q3.svg, "thử"), hs("(x² + 3x + 1)/(x − 1)"), "thử"), /tiệm cận xiên vẽ sai/);
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(CHU_DE.length, 5, "5 chủ đề, mỗi bài một chủ đề");
assert.deepEqual(CHU_DE.map((t) => M[t].reduce((a, b) => a + b, 0)), [7, 5, 4, 5, 4], "Bài 1 7 câu, Bài 2 5 câu, Bài 3 4 câu, Bài 4 5 câu, Bài 5 4 câu");
// chữ chủ đề đúng chữ chủ đề Chương I của kho cuối kì I (đề “Ôn chủ đề” rút chung câu của hai kho)
const ck1 = bank("toan12-ck1-ngau-nhien"); assert.ok(ck1, "thiếu kho cuối kì I");
assert.deepEqual(CHU_DE, Object.keys(ck1.pool.matrix).slice(0, 5), "chữ chủ đề phải đúng 5 chủ đề Chương I của kho cuối kì I");
CHU_DE.forEach((t) => assert.ok(("chu-de:12:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định và phần câu riêng đều chia đúng ma trận
[...pool.pool.from.map((id) => [id, bank(id).questions]), [POOL, mine]].forEach(([id, qs]) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// câu tự luận (bài toán tối ưu thực tiễn) chỉ ở ô Vận dụng rút 1 câu của Bài 5, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length === 1 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return t === CHU_DE[4] && +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, "kho: 1–2 câu tự luận");
assert.ok(dem((q) => q.type === "num") >= 4, "kho: ít nhất 4 câu trả lời bằng số");
pool.pool.from.forEach((id) => { const qs = bank(id).questions; assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 6 && qs.filter((q) => q.type === "essay").length <= 1, id + ": cần đủ đúng/sai 4 ý, trả lời ngắn, nhiều nhất một câu tự luận"); });
// đúng/sai 4 ý: ít nhất 6 câu trong kho, kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const tf4 = pool.questions.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, "đúng/sai 4 ý: ít nhất 6 câu trong kho");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; });
  assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng không hay là lựa chọn dài nhất hay ngắn nhất (Rút ra N9-ck1-tin-congnghe): mỗi kiểu không quá một phần ba số câu nhiều lựa chọn
{ const mc = pool.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  assert.ok(mc.filter((q) => hon(q, (a, b) => a > b)).length <= mc.length / 3, "đáp án đúng là lựa chọn dài nhất ở quá một phần ba số câu nhiều lựa chọn");
  assert.ok(mc.filter((q) => hon(q, (a, b) => a < b)).length <= mc.length / 3, "đáp án đúng là lựa chọn ngắn nhất ở quá một phần ba số câu nhiều lựa chọn"); }
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó
{ const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  pool.questions.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => {
    if (d.toLowerCase().includes(c)) assert.ok(q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); }); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
pool.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
const seen = new Set();
let essays = 0;
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.lv === l).length), [0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)));
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  assert.ok(d.questions.filter((q) => q.type === "essay").length <= 1);
  return d;
};
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/12-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "12-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan12-ck2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một hoặc hai
   câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm
   cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề” của năm chủ đề rút chung câu của kho
   này với câu cùng chủ đề của kho cuối kì I và các đề thi thử tốt nghiệp, nên xét thêm mọi cặp một câu của kho này, một câu cùng chủ đề
   của kho kia. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”,
   “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM,
   DA_XEM_CHU_DE. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan12-gk1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
// câu cùng chủ đề của các kho Toán 12 khác (đề “Ôn chủ đề” rút chung; bỏ câu tự luận)
const khoKhac12 = BANKS.filter((b) => b.file === "12-toan.js" && !/^toan12-gk1-/.test(b.id));
const cungCD = khoKhac12.flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && CHU_DE.includes(q.topic)).map((q) => { ten.set(q.q, b.id.replace("toan12-", "") + "#" + (b.questions.filter((p) => !b.pool || p.src === b.id).indexOf(q) + 1)); return q; }));
assert.ok(cungCD.length >= 60, "câu cùng chủ đề của kho cuối kì I và đề thi thử: " + cungCD.length);
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = [], cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so.push(val(x)));
    else if (q.type === "num") them_(typeof q.ans === "number" ? fmtDec(q.ans, Math.max(0, (String(q.ans).split(".")[1] || "").length)) : q.ans); else if (q.type === "mc") them_(q.o[0]);
    qs.concat(them).forEach((p) => {
      if (p === q || (p.type !== "note" && !cungLuc(p, q)) || !cap(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo_.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo_.push(at + a));
      cum.filter((s) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + s.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo: lo_, chuLo };
};
const { lo: loDA, chuLo } = doLo(pool.questions, (q) => ten.get(q.q), NOTES);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
const DA_XEM = [];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// cùng chủ đề với kho cuối kì I, đề thi thử (đề “Ôn chủ đề”): chỉ xét cặp một câu của kho này, một câu của kho kia
const cuaKhoNay = (q) => pool.questions.includes(q);
const loCD = doLo(pool.questions.filter((q) => q.type !== "essay").concat(cungCD.filter((q) => q.type !== "essay")), (q) => ten.get(q.q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I, đề thi thử (xem tay):\n" + loCD.chuLo.join("\n"));
// đã xem (Phiên N12-gk1-toan): “x = 0” là lựa chọn sai của hai câu (điểm làm đạo hàm bằng 0 mà không đổi dấu), không phải điểm cực tiểu
// của hàm số ở câu đồ thị của kho cuối kì I
const DA_XEM_CHU_DE = ["de2#1 lộ đáp án ck1-ngau-nhien#2: x = 0", "de2#4 lộ đáp án ck1-ngau-nhien#2: x = 0"];
assert.deepEqual(loCD.chuLo, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD.lo, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Doanh thu (nghìn đồng) khi bán được x sản phẩm"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Lượng nước trong bể ở phút thứ t"), gia(khac, "Ta được V′ = 35.")]), [35]);
  assert.deepEqual(thuLo([tim("Lượng nước trong bể ở phút thứ t"), gia(khac, "Có 35 sản phẩm, x = 35x + 1.")]), []);
  assert.deepEqual(thuLo([tim("Tính khoảng cách giữa hai điểm cực trị"), gia(khac, "Kết quả ≈ 8,25.")]), ["8,25"]);
  assert.deepEqual(thuLo([tim("đạt cực tiểu tại x = 4. Tìm m."), gia(khac, "Khi đó m = −23 thì")]), ["−23"]);
  assert.deepEqual(thuLo([tim("eˣ đạt cực tiểu tại điểm nào"), gia(khac, "Điểm x = 6 là")]), ["x = 6"]); }

/* ---------- câu không trùng câu cùng chủ đề của kho cuối kì I, đề thi thử: đề bài, chuỗi 6 từ của đề bài (bỏ cụm chung của môn), đáp án ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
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
// cụm chung của môn: tên chủ đề, tên bài, thuật ngữ, cách hỏi chuẩn của đề Toán (như tests/toan12-ck1.js, tests/toan12-tn.js)
const TU_CHUNG = [...CHU_DE, "Tính đơn điệu và cực trị của hàm số", "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số", "Đường tiệm cận của đồ thị hàm số",
  "Khảo sát sự biến thiên và vẽ đồ thị của hàm số", "Ứng dụng đạo hàm để giải quyết vấn đề thực tiễn",
  "ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn", "khảo sát sự biến thiên và vẽ đồ thị hàm số", "mỗi ý sau đúng hay sai",
  "tiệm cận đứng", "tiệm cận ngang", "tiệm cận xiên", "hai đường tiệm cận", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng phần mười",
  "giá trị lớn nhất", "giá trị nhỏ nhất", "giá trị cực đại", "giá trị cực tiểu", "đạt cực đại tại", "đạt cực tiểu tại", "điểm cực đại của đồ thị", "điểm cực tiểu của đồ thị",
  "đồ thị của hàm số", "đồ thị hàm số", "liên tục trên đoạn", "tốc độ thay đổi tức thời", "trên khoảng nào dưới đây", "bảng biến thiên như hình vẽ", "có bảng biến thiên",
  "bảng xét dấu của đạo hàm", "cho hàm số y", "tập xác định của hàm số", "hình vẽ là đồ thị của", "trên lưới ô vuông", "khẳng định nào dưới đây đúng",
  "đổi dấu từ dương sang âm", "đổi dấu từ âm sang dương", "sau t phút kể từ lúc", "sau t giây kể từ lúc", "sau t giờ kể từ lúc", "đơn vị: m/s²", "trục tung", "trục hoành",
  "tâm đối xứng", "nhận điểm", "là các số thực", "của hàm số đã cho", "có bao nhiêu số nguyên m thuộc đoạn",
  "có bao nhiêu giá trị nguyên của tham số m để", "của hàm số trên đoạn", "như hình vẽ", "lưới ô vuông", "hàm số bậc ba"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
{
  const close = (a, b) => Math.abs((typeof a === "number" ? a : toNum(fr(a))) - (typeof b === "number" ? b : toNum(fr(b)))) < 1e-9;
  const loi = [];
  pool.questions.forEach((q) => cungCD.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q.q) + " ~ " + ten.get(p.q) + ": ";
    if (gocChu(q.q) === gocChu(p.q)) loi.push(at + "đề bài trùng");
    chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " ")).forEach((c) => loi.push(at + "chuỗi 6 từ của đề bài trùng: " + c));
    if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) loi.push(at + "đáp án trùng: " + q.o[0]);
    if (q.type === "num" && p.type === "num" && close(q.ans, p.ans) && q.unit === p.unit) loi.push(at + "đáp án số trùng: " + q.ans);
  }));
  assert.deepEqual(loi, [], "câu trùng câu cùng chủ đề của kho cuối kì I, đề thi thử:\n" + loi.join("\n"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn (tên
   bài, thuật ngữ, lời dặn) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-12-tap-1/.test(f)), "OnUp-Book có Toán 12 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  if (process.env.DO_SACH) console.log("Chuỗi 8 từ trùng sách:\n" + tr8.join("\n"));
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  // đa thức trong đề (sau “y =”, “f(x) =”, “f′(x) =”, “s(t) =”…) không là hàm của ví dụ, bài tập trong sách Toán 12: so chuỗi 8 từ không bắt
  // được biểu thức. Dò trong chữ OCR đã bỏ khoảng trắng; chữ OCR hay đọc sai số mũ (x³ thành x°) nên số mũ khớp một kí tự bất kì hoặc không
  // có. Phân thức viết hai dòng trong sách, chữ OCR không đọc lại được: xem ảnh trang bài tập.
  const toan = SACH.filter((f) => /toan-12/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|");
  const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => ("⁰¹²³⁴⁵⁶⁷⁸⁹".includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
  assert.ok(mauHam("x³ − 3x² + 2").test(toan), "bộ dò hàm số của sách phải thấy y = x³ − 3x² + 2 (Luyện tập 1, Bài 1)");
  const hamSach = new Set();
  kho.forEach((q) => chu(q).forEach((s) => { for (const m of s.matchAll(/(?:y|f\(x\)|f′\(x\)|y′|[sTVRPCAvS]\([trx]\)) = ([^.,;:|]+?)(?=[.,;:|]| trên| có| với| và| là| khi| bằng| đạt| xét| \(|$)/g)) {
    const e = m[1].trim(); if (/\d/.test(e) && /[−+]/.test(e) && !/\//.test(e) && e.replace(/\s+/g, "").length >= 6 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); } }));
  if (process.env.DO_SACH) console.log("Hàm số trùng sách:\n" + [...hamSach].join("\n"));
  assert.deepEqual([...hamSach], [], "đa thức trùng hàm của ví dụ, bài tập trong sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác (cả các kho Toán 12 cùng file); với mọi
   kho Toán 12 khác (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp): đề bài không có chuỗi 6 từ nào trùng (Rút ra N9-gk1-toan) ---------- */
{
  const ngoai = (b) => !(b.file === "12-toan.js" && /^toan12-gk1-/.test(b.id));
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng câu của kho khác");
  const cu = khoKhac12.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => cu.filter((o) => o.s.includes(" " + c + " ")).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của các kho Toán 12 khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
