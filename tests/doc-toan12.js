// Bộ đọc và các bước soát dùng chung cho script kiểm tra Toán 12 (Phiên N12-dc1-toan: Bài 1–10, gom từ tests/toan12-ck1.js, tests/toan12-tn.js; Phiên
// N12-dc2-toan: Bài 11–19, gom từ tests/toan12-gk2.js, tests/toan12-ck2.js, tests/toan12-tn.js). Đang dùng ở các script “theo đề của Sở”
// (tests/theoso-toan12-ck1.js, tests/theoso-toan12-ck2.js); các script gom từ đó vẫn giữ bản riêng. Script Toán 12 mới thì require file này.
// - Số: hữu tỉ chính xác { n, d }, số thực khi có căn, π, ln; fr, fmtDec, fmtSo, lamTron; ev (biểu thức bằng số), dangThucSo, dungSo (đẳng thức bằng số
//   trong lời giải).
// - Bài 1–10: hs (hàm số viết như trong đề → phân thức { P, Q }), đạo hàm, khoảng đơn điệu, cực trị, giá trị lớn nhất, nhỏ nhất trên đoạn, tiệm cận, giới
//   hạn; vectơ toạ độ; bảng biến thiên (docBBT, khopBBT), đồ thị trên lưới ô vuông (docDoThi, khopDoThi, khopTiemCan), điểm có nhãn, phép chiếu song
//   song, cạnh khuất của khối đa diện lồi (kiemKhoi), trục Oxyz (kiemTruc); bảng tần số ghép nhóm và các số đặc trưng (chia cho n).
// - Bài 11–13: ham, hang (hàm số có căn, sin, cos, tan, ln, eˣ → hàm số thực), laNH (nguyên hàm), tpDT (tích phân của đa thức, hữu tỉ), tp (bằng số), canTP;
//   phần tô màu của đồ thị (mienTo), khối tròn xoay (docKhoiTX).
// - Bài 14–17: mp, dt (phương trình mặt phẳng, đường thẳng), vị trí tương đối, giao điểm, khoảng cách (kcMP, kcDT, kcHaiDT), gocDT, gocDTMP, gocMP (tính theo
//   định nghĩa), matCau, dayCung.
// - Bài 18–19: xacSuat trên bốn biến cố sơ cấp AB, AB̄, ĀB, ĀB̄ (moHinh từ P(A), P(B | A), P(B | Ā); moHinhDem từ bảng số người), docP, sơ đồ hình cây (docCay).
// - choKi({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien, tenKi, nam, baiDau, chuong, dan }): các bước soát của các đề theo đề của Sở trong một kì (cuối file).
// Hình vẽ sai khuôn thì hàm báo lỗi (assert). File này không phải script kiểm tra: tests/chay-mon.js không chạy riêng. Hai hàm khongDau, chuoi và các bước
// so trùng vẫn viết trong từng script, vì tests/doc-script.js đọc chúng ở đó.
"use strict";
const assert = require("assert");
const { soatLoiDan, soatTenSo } = require("./de-chung.js");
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

/* ---------- bộ đọc biểu thức số: + − · / % và ngoặc, |…|, căn √, ² ³ ⁴, π, ln, sin, cos, tan (rađian; cos của số đo độ), nhân ngầm ("2√3/3", "√(90² + 130²)",
   "6 · 6 · cos 60°", "6ln 3", "27π/16") ---------- */
const LG = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log };
function ev(src) {
  const s = String(src).replace(/[−–]/g, "-"), SUP = { "²": 2, "³": 3, "⁴": 4 };
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    const m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    const g = /^(sin|cos|tan|ln)(?!\p{L})/u.exec(rest); if (g) { toks.push({ t: "f", v: g[1] }); i += g[1].length; continue; }
    if (c === "π") { toks.push({ t: "n", v: Math.PI }); i++; continue; }
    if (SUP[c]) { toks.push({ t: "^", k: SUP[c] }); i++; continue; }
    if ("+-·/()√°%|".includes(c)) { toks.push({ t: c }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0, trong = 0; // trong: số dấu | đang mở
  const peek = () => toks[p], next = () => toks[p++], dau = (t) => t && (["n", "(", "√", "f"].includes(t.t) || (t.t === "|" && !trong));
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v;
    if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); return v; }
    if (t.t === "|") { trong++; const v = expr(); trong--; assert.equal((next() || {}).t, "|", "thiếu | trong " + src); return toNum(v) < 0 ? neg(v) : v; }
    if (t.t === "√") return sqrt(atom());
    if (t.t === "f") {
      const v = atom(); if (!(peek() && peek().t === "°")) return LG[t.v](toNum(v));
      next(); assert.equal(t.v, "cos", "số đo độ chỉ đọc sau cos trong " + src); return { 0: F(1), 60: F(1, 2), 90: F(0), 120: F(-1, 2), 180: F(-1) }[toNum(v)] || Math.cos((toNum(v) * Math.PI) / 180);
    }
    throw new Error("không hiểu " + src);
  };
  const power = () => { let v = atom(); while (peek() && (peek().t === "^" || peek().t === "%")) { const t = next(); v = t.t === "%" ? div(v, F(100)) : pw(v, t.k); } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return neg(unary()); } return power(); };
  const term = () => { let v = unary(); for (;;) { const t = peek(); if (t && (t.t === "·" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? mul(v, w) : div(v, w); } else if (dau(t)) v = mul(v, power()); else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? add(v, w) : sub(v, w); } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
}
/* Đẳng thức bằng số trong một đoạn chữ (lời giải): dangThucSo("… OC = √(3² + 4²) = √25 = 5 (m)") → [["√(3² + 4²)", "=", "√25", "=", "5"]]. Chữ cái (trừ
   π, ln, sin, cos, tan), lời gọi hàm "f(4)" là chỗ ngắt; “:” giữa hai số là phép chia; vế bị chữ cái cắt mất một phần ("2k − 7 = 0", "= 3x") thì bỏ. dungSo(chuỗi): mỗi hai vế liền nhau bằng nhau; "≈":
   lệch không quá nửa đơn vị ở chữ số cuối của vế phải. */
const dangThucSo = (s) => {
  const t = String(s).replace(/\u00a0/g, " ").replace(/(\d) : (?=\d)/g, "$1 / ").replace(/\[(?!\d+(?:,\d+)?;)/g, "(").replace(/(?<=\S)\](?!\))/g, ")").replace(/[\p{L}′]+[₀-₉]*\([^()=]*\)/gu, (w) => (/^(?:π|sin|cos|tan|ln)\(/.test(w) ? w : "¦")).replace(/(?:[\p{L}′₀-₉]|\d(?=[₀-₉]))+/gu, (w) => (/^(?:π|sin|cos|tan|ln)$/.test(w) ? w : "¦"));
  const boNgoac = (v, cuoi) => { // ngoặc lẻ (nửa kia ở chỗ đã cắt)
    for (v = v.trim(); ; v = v.trim()) {
      let sau = 0, thua = -1; for (let k = 0; k < v.length && thua < 0; k++) { if (v[k] === "(") sau++; if (v[k] === ")" && --sau < 0) thua = k; }
      if (thua >= 0) v = cuoi ? v.slice(0, thua) : v.slice(thua + 1);
      else if (sau > 0) { const k = cuoi ? v.lastIndexOf("(") : v.indexOf("("); v = cuoi ? v.slice(0, k) : v.slice(k + 1); }
      else return v;
    }
  };
  const ra = [];
  t.split(/;|,(?!\d)|\.(?!\d)|(?<!\d)\.|[:{}“”→⇔<>≤≥≠∈\n]/).forEach((d) => {
    const ms = d.split("¦");
    ms.forEach((m, i) => {
      if (!/[=≈]/.test(m)) return;
      let ve = m.split(/([=≈])/);
      if (/^\s*(?:[+·/²³⁴)]|−\s|$)/.test(ve[0]) || (i && /^\S/.test(m) && !/^\(/.test(m))) ve = ve.slice(2); // vế đầu trống hay bị cắt
      if (i < ms.length - 1 && ve.length && /(?:[+·/−(√]\s*|[\d)²³⁴])$/.test(ve[ve.length - 1]) && !/\(\s*$/.test(ve[ve.length - 1])) ve = ve.slice(0, -2); // vế cuối bị cắt
      const h = ve.map((v, k) => (k % 2 ? v : boNgoac(v, k > 0)));
      if (h.length > 2 && h.every((v) => v)) ra.push(h);
    });
  });
  return ra;
};
const dungSo = (h) => {
  for (let i = 0; i + 2 < h.length; i += 2) {
    const a = ev(h[i]), b = ev(h[i + 2]);
    if (h[i + 1] === "≈") { const m = /^−?\d[\d ]*(?:,(\d+))?$/.exec(h[i + 2]); assert.ok(m, "sau ≈ phải là số thập phân: " + h.join(" ")); if (Math.abs(toNum(a) - toNum(b)) > 0.5001 * 10 ** -(m[1] || "").length) return false; }
    else if (!eq(a, b)) return false;
  }
  return true;
};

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
const ten2 = (s) => s.match(/[A-Z][′₁₂]?/g); // "AB′" → ["A", "B′"]

/* ---------- hình: phần tử SVG ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r }; });
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const polygons = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => pts2(attrs(m[0]).points));
// đa giác tô màu: { p, mau }; phần tô là dữ kiện của câu hỏi dùng fill="acc" fill-opacity="0.6" (L51), mặt của khối, nền dùng acc-soft
const toMau = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => attrs(m[0])).filter((a) => /^acc(?:-soft)?$/.test(a.fill)).map((a) => ({ p: pts2(a.points), mau: a.fill + (a["fill-opacity"] ? " " + a["fill-opacity"] : "") }));
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), stroke: a.stroke || "", dash: !!a["stroke-dasharray"], w: +(a["stroke-width"] || 1) }; });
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
  const cong = polylines(svg).filter((p) => p.stroke === "acc" && !p.dash);
  assert.ok(cong.length >= 1, ten + ": không có đường cong");
  // số ghi trên trục không bị đường cong, đường nét đứt đè
  so.forEach((t) => { const [x0, y0, x1, y1] = hopChu(t), trong = (z) => z[0] > x0 + 0.5 && z[0] < x1 - 0.5 && z[1] > y0 + 0.5 && z[1] < y1 - 0.5;
    cong.forEach((p) => p.p.forEach((q, i) => { if (i) for (let k = 0; k <= 10; k++) assert.ok(!trong([p.p[i - 1][0] + (q[0] - p.p[i - 1][0]) * k / 10, p.p[i - 1][1] + (q[1] - p.p[i - 1][1]) * k / 10]), ten + ": đường cong đè lên số " + t.t); }));
    L.filter((l) => l.dash).forEach((l) => { for (let k = 0; k <= 60; k++) assert.ok(!trong([l.a[0] + (l.b[0] - l.a[0]) * k / 60, l.a[1] + (l.b[1] - l.a[1]) * k / 60]), ten + ": đường nét đứt đè lên số " + t.t); }); });
  return { u, xr, yr, curves: cong.map((p) => p.p.map(toM)), tcd, tcn, tcx, dots: circles(svg).filter((c) => c.r <= 4).map((c) => toM(c.c)), toM, to: toMau(svg).map((g) => ({ p: g.p.map(toM), mau: g.mau })) };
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
/* ---------- hình không gian ----------
   Điểm có nhãn: chấm tròn nhỏ (r ≤ 4) và chữ đậm một chữ cái hoa (có thể có dấu ′) cạnh chấm. Vị trí các điểm trên hình phải khớp một phép
   chiếu song song của toạ độ cho trước: p = O + x·ex + y·ey + z·ez (bình phương tối thiểu, lệch dưới 0,5 px). */
const diem = (svg, ten) => {
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => {
    const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0];
    assert.ok(p && dist(p.c, t.at) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c;
  });
  assert.equal(new Set(Object.values(o).map(String)).size, Object.keys(o).length, ten + ": mỗi điểm một nhãn");
  assert.equal(ch.length, Object.keys(o).length, ten + ": mỗi chấm một nhãn");
  return o;
};
// các cạnh vẽ trong hình (đoạn thẳng nối hai điểm của D): { thay: ["A-B"…] nét liền, khuat: […] nét đứt }; nét 1,2 là trục toạ độ
const canhHinh = (svg, D) => {
  const r = { thay: [], khuat: [] };
  lines(svg).filter((l) => l.w >= 1.5).forEach((l) => {
    const a = Object.keys(D).find((k) => dist(D[k], l.a) < 0.3), b = Object.keys(D).find((k) => dist(D[k], l.b) < 0.3);
    if (a && b) (l.dash ? r.khuat : r.thay).push([a, b].sort().join("-"));
  });
  return r;
};
// nghiệm bình phương tối thiểu của A·c = y
const binhPhuongNN = (A, y) => {
  const n = A[0].length, N = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0))), v = Array.from({ length: n }, (_, i) => A.reduce((s, r, k) => s + r[i] * y[k], 0));
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(N[k][i]) > Math.abs(N[p][i])) p = k;
    [N[i], N[p]] = [N[p], N[i]]; [v[i], v[p]] = [v[p], v[i]]; assert.ok(Math.abs(N[i][i]) > 1e-9, "các điểm không đủ để xác định phép chiếu");
    for (let k = 0; k < n; k++) if (k !== i) { const r = N[k][i] / N[i][i]; for (let j = i; j < n; j++) N[k][j] -= r * N[i][j]; v[k] -= r * v[i]; }
  }
  return v.map((x, i) => x / N[i][i]);
};
const td3 = { tru: (a, b) => a.map((x, i) => x - b[i]), cham: (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), co: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
// phép chiếu song song khớp các điểm: toaDo { tên: [x, y, z] }, D { tên: [px, py] } → { O, e: [ex, ey, ez], mat: hướng từ hình tới mắt người xem }
const phepChieu = (toaDo, D, ten) => {
  const ks = Object.keys(toaDo), P = ks.map((k) => toaDo[k].map(toNum)), A = P.map((p) => [1, ...p]), cx = binhPhuongNN(A, ks.map((k) => D[k][0])), cy = binhPhuongNN(A, ks.map((k) => D[k][1]));
  const chieu = (v) => [cx[0] + td3.cham(cx.slice(1), v), cy[0] + td3.cham(cy.slice(1), v)];
  ks.forEach((k, i) => assert.ok(dist(chieu(P[i]), D[k]) < 0.5, ten + ": điểm " + k + " trên hình không khớp toạ độ (" + P[i].join("; ") + ")"));
  // người xem ở phía r × u, r là hướng sang phải và u là hướng lên trên của hình (hệ trục thuận); y của SVG hướng xuống
  return { O: [cx[0], cy[0]], e: [1, 2, 3].map((i) => [cx[i], cy[i]]), chieu, mat: td3.co(cx.slice(1), cy.slice(1).map((v) => -v)) };
};
/* khối đa diện lồi: toaDo { đỉnh: [x, y, z] }, mat: các mặt (mảng tên đỉnh theo vòng), them: đoạn vẽ thêm trong hình ngoài các cạnh ("A-O"). Hình
   phải có đủ các cạnh, nét đứt đúng ở các cạnh mà hai mặt chứa nó cùng quay lưng về người xem; nhìn từ phía trên xuống. */
const kiemKhoi = (svg, D, toaDo, mat, ten, them = []) => {
  const pc = phepChieu(toaDo, D, ten), P = Object.fromEntries(Object.entries(toaDo).map(([k, v]) => [k, v.map(toNum)])), dinh = [...new Set(mat.flat())], tam = [0, 1, 2].map((i) => dinh.reduce((s, k) => s + P[k][i], 0) / dinh.length);
  assert.ok(pc.mat[2] > 0, ten + ": hình phải là hình nhìn từ phía trên xuống");
  const thay = mat.map((m) => { // mặt quay về phía người xem?
    let n = td3.co(td3.tru(P[m[1]], P[m[0]]), td3.tru(P[m[2]], P[m[0]])); if (td3.cham(n, td3.tru(P[m[0]], tam)) < 0) n = n.map((x) => -x);
    const c = td3.cham(n, pc.mat) / (Math.hypot(...n) * Math.hypot(...pc.mat)); assert.ok(Math.abs(c) > 0.02, ten + ": mặt " + m.join("") + " nhìn thành một đoạn thẳng"); return c > 0;
  });
  const canh = new Map(); mat.forEach((m, i) => m.forEach((a, k) => { const c = [a, m[(k + 1) % m.length]].sort().join("-"); if (!canh.has(c)) canh.set(c, []); canh.get(c).push(thay[i]); }));
  assert.ok([...canh.values()].every((v) => v.length === 2), ten + ": mỗi cạnh thuộc đúng hai mặt");
  const ca = canhHinh(svg, D), bo = (ds) => ds.filter((c) => !them.includes(c)).sort(), ks = [...canh.keys()];
  assert.deepEqual(bo([...ca.thay, ...ca.khuat]), ks.slice().sort(), ten + ": hình cần đủ các cạnh của khối");
  assert.deepEqual(bo(ca.khuat), ks.filter((c) => !canh.get(c)[0] && !canh.get(c)[1]).sort(), ten + ": cạnh khuất phải vẽ nét đứt, cạnh thấy vẽ nét liền");
  return pc;
};
// trục toạ độ: mỗi trục một đoạn nét 1,2 nằm trên tia O + k·e, hướng ra ngoài, có đầu mũi tên và chữ x, y, z ở đầu trục
const kiemTruc = (svg, pc, ten) => {
  const tr = lines(svg).filter((l) => l.w === 1.2), T = texts(svg).filter((t) => t.it);
  ["x", "y", "z"].forEach((n, i) => {
    const e = pc.e[i], tren = (p) => { const w = subv(p, pc.O); return Math.abs(cross(e, w)) / Math.hypot(...e) < 0.5 && w[0] * e[0] + w[1] * e[1] >= -0.4; };
    const l = tr.filter((l) => tren(l.a) && tren(l.b) && dist(l.b, pc.O) > dist(l.a, pc.O));
    assert.equal(l.length, 1, ten + ": cần đúng một trục O" + n + " nằm trên tia O" + n);
    const tip = polygons(svg).map((g) => g[0]).find((q) => dist(q, l[0].b) < 12 && dist(q, pc.O) > dist(l[0].b, pc.O));
    assert.ok(tip, ten + ": trục O" + n + " cần đầu mũi tên"); assert.ok(T.some((t) => t.t === n && dist(t.at, tip) < 24), ten + ": thiếu chữ " + n + " ở đầu trục");
  });
};
/* hình chóp lục giác đều không ghi tên đỉnh: 12 đoạn thẳng, 6 đoạn chung một đầu (đỉnh chóp), 6 đoạn kia thành một lục giác là hình chiếu của lục
   giác đều có tâm O, đỉnh chóp ở ngay phía trên O */
const docChopLucGiac = (svg, ten) => {
  const L = lines(svg).filter((l) => l.w >= 1.5), nut = []; assert.equal(L.length, 12, ten + ": cần đúng 12 cạnh");
  L.flatMap((l) => [l.a, l.b]).forEach((p) => { if (!nut.some((q) => dist(p, q.p) < 0.4)) nut.push({ p, n: 0 }); nut.find((q) => dist(p, q.p) < 0.4).n++; });
  assert.deepEqual(nut.map((q) => q.n).sort(), [3, 3, 3, 3, 3, 3, 6], ten + ": một đỉnh chung của 6 cạnh, mỗi đỉnh đáy thuộc 3 cạnh");
  const S = nut.find((q) => q.n === 6).p, day = nut.filter((q) => q.n === 3).map((q) => q.p), noi = (p, q) => L.some((l) => (dist(l.a, p) < 0.4 && dist(l.b, q) < 0.4) || (dist(l.a, q) < 0.4 && dist(l.b, p) < 0.4));
  // xếp các đỉnh đáy theo vòng, ngược chiều kim đồng hồ khi nhìn từ trên xuống
  const V = [day[0]]; while (V.length < 6) { const t = day.find((p) => !V.includes(p) && noi(p, V[V.length - 1])); assert.ok(t, ten + ": 6 cạnh đáy phải nối thành một vòng"); V.push(t); }
  assert.ok(noi(V[5], V[0]), ten + ": đáy phải khép kín"); if (V.reduce((s, p, i) => s + cross(p, V[(i + 1) % 6]), 0) > 0) V.reverse();
  const D = { S }, toaDo = { S: [0, 0, 1] }; V.forEach((p, i) => { D["D" + i] = p; toaDo["D" + i] = [Math.cos(i * Math.PI / 3), Math.sin(i * Math.PI / 3), 0]; });
  const ten6 = [0, 1, 2, 3, 4, 5].map((i) => "D" + i), pc = kiemKhoi(svg, D, toaDo, [ten6].concat(ten6.map((t, i) => ["S", t, ten6[(i + 1) % 6]])), ten);
  assert.ok(Math.abs(pc.e[2][0]) < 0.5 && pc.e[2][1] < 0, ten + ": đỉnh chóp ở ngay phía trên tâm của đáy"); return { S, V, pc };
};

/* ---------- bảng kẻ ô (bảng tần số ghép nhóm) ----------
   Đường kẻ ngang, dọc (cả viền), kẻ hết bảng; mỗi ô nhiều nhất một chữ đặt giữa ô và vừa ô. Trả về [[chữ từng ô theo hàng]]. */
const docBang = (svg, ten) => {
  const L = lines(svg), ngang = L.filter((l) => l.a[1] === l.b[1]), doc = L.filter((l) => l.a[0] === l.b[0]);
  assert.equal(ngang.length + doc.length, L.length, ten + ": bảng chỉ có đường kẻ ngang, dọc");
  const ys = [...new Set(ngang.map((l) => l.a[1]))].sort((a, b) => a - b), xs = [...new Set(doc.map((l) => l.a[0]))].sort((a, b) => a - b);
  ngang.forEach((l) => assert.ok(Math.min(l.a[0], l.b[0]) === xs[0] && Math.max(l.a[0], l.b[0]) === xs[xs.length - 1], ten + ": đường ngang kẻ hết bề rộng bảng"));
  doc.forEach((l) => assert.ok(Math.min(l.a[1], l.b[1]) === ys[0] && Math.max(l.a[1], l.b[1]) === ys[ys.length - 1], ten + ": đường dọc kẻ hết chiều cao bảng"));
  const o = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1).fill(""));
  texts(svg).forEach((t) => {
    const c = xs.findIndex((v, i) => i && Math.abs(t.at[0] - (v + xs[i - 1]) / 2) < 0.6) - 1, r = ys.findIndex((v, i) => i && t.at[1] > ys[i - 1] + 0.7 * t.fs && t.at[1] < v) - 1;
    assert.ok(t.anchor === "middle" && c >= 0 && r >= 0 && o[r][c] === "", ten + ": chữ “" + t.t + "” phải nằm giữa một ô, mỗi ô một chữ");
    assert.ok(rong(t) <= xs[c + 1] - xs[c] - 4, ten + ": chữ “" + t.t + "” không vừa ô");
    o[r][c] = t.t;
  });
  return o;
};
// mẫu số liệu ghép nhóm từ bảng (cột 0: nhóm [a; b), cột k: tần số; "?" là tần số chưa biết)
const nhomAB = (s) => { const m = /^\[(.+); (.+)\)$/.exec(s); assert.ok(m, "nhóm lạ " + s); return [fr(m[1]), fr(m[2])]; };
const mauBang = (b, k) => {
  const M = b.slice(1).map((r) => { const [a, c] = nhomAB(r[0]); return { a, b: c, m: r[k] === "?" ? null : +r[k] }; });
  M.forEach((g, i) => i && assert.ok(eq(g.a, M[i - 1].b), "các nhóm phải nối tiếp nhau"));
  return M;
};
const coMau = (M) => M.reduce((s, g) => s + g.m, 0);
const khoangBT = (M) => { assert.ok(M[0].m > 0 && M[M.length - 1].m > 0, "nhóm đầu và nhóm cuối có tần số dương"); return sub(M[M.length - 1].b, M[0].a); };
const tuPhanVi = (M, r) => {
  const n = coMau(M), k = F(r * n, 4); let C = 0;
  for (let p = 0; p < M.length; p++) { if (cmp(F(C), k) < 0 && cmp(F(C + M[p].m), k) >= 0) return { p, Q: add(M[p].a, mul(div(sub(k, F(C)), F(M[p].m)), sub(M[p].b, M[p].a))) }; C += M[p].m; }
  throw new Error("không tìm được nhóm chứa tứ phân vị");
};
const daiDien = (g) => div(add(g.a, g.b), F(2));
const trungBinh = (M) => div(M.reduce((s, g) => add(s, mul(F(g.m), daiDien(g))), F(0)), F(coMau(M)));
const phuongSai = (M) => { const x = trungBinh(M); return div(M.reduce((s, g) => add(s, mul(F(g.m), pw(sub(daiDien(g), x), 2))), F(0)), F(coMau(M))); };

/* ---------- Bài 11–13: hàm số thực viết như trong đề, nguyên hàm, tích phân ----------
   ham(chuỗi): + − · / và nhân ngầm (2x, 3cos x, x√x, (x√(3 − x))/2); số mũ viết bằng chữ nhỏ trên dòng (x³, e²ˣ, cos² x); √ áp cho số hoặc nhóm đứng ngay
   sau; |…|; sin, cos, tan, cot, ln áp cho nhóm trong ngoặc hoặc tích ngay sau (ln 3x = ln(3x)); biến x hoặc t; hằng π, e → hàm số (số thực → số thực).
   hang(chuỗi): biểu thức không có biến. */
const MU_TREN = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ˣ": "x", "ᵗ": "t", "⁻": "−", "⁺": "+" };
const CS_DUOI = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₋": "−" };
const HAM_CB = Object.assign({ cot: (v) => 1 / Math.tan(v) }, LG);
function ham(src) {
  const s = String(src).replace(/\s+/g, " ").trim().replace(/-/g, "−");
  let i = 0;
  const peek = () => { while (s[i] === " ") i++; return s[i]; };
  const fail = (m) => { throw new Error("không đọc được biểu thức “" + src + "”: " + m + " ở vị trí " + i); };
  const laHam = () => /^(sin|cos|tan|cot|ln)/.exec(s.slice(i));
  const batDau = () => { const c = peek(); return c !== undefined && (/[0-9xtπe√(|]/.test(c) || !!laHam()); };
  const expr = () => { let v = term(); for (;;) { const c = peek(); if (c === "+") { i++; const a = v, b = term(); v = (x) => a(x) + b(x); } else if (c === "−") { i++; const a = v, b = term(); v = (x) => a(x) - b(x); } else return v; } };
  const term = () => { let v = unary(); for (;;) { const c = peek();
    if (c === "·") { i++; const a = v, b = unary(); v = (x) => a(x) * b(x); }
    else if (c === "/") { i++; const a = v, b = unary(); v = (x) => a(x) / b(x); }
    else if (c !== "|" && batDau()) { const a = v, b = unary(); v = (x) => a(x) * b(x); }
    else return v; } };
  const unary = () => { const c = peek(); if (c === "−") { i++; const a = unary(); return (x) => -a(x); } return power(); };
  const mu = () => { let t = ""; while (s[i] && MU_TREN[s[i]]) t += MU_TREN[s[i++]]; return t ? ham(t) : null; };
  const power = () => { const b = primary(), e = mu(); return e ? (x) => Math.pow(b(x), e(x)) : b; };
  const nhom = () => { if (peek() === "(") return primary(); let v = power(); while (peek() !== "|" && batDau() && !laHam()) { const a = v, b = power(); v = (x) => a(x) * b(x); } return v; };
  const primary = () => {
    const c = peek(), m = /^\d{1,3}(?: \d{3})+(?![\d,])|^\d+(?:,\d+)?/.exec(s.slice(i));
    if (m) { i += m[0].length; const v = +m[0].replace(/ /g, "").replace(",", "."); return () => v; }
    const f = laHam(); if (f) { i += f[1].length; const e = mu(), g = HAM_CB[f[1]], a = nhom(); return e ? (x) => Math.pow(g(a(x)), e(x)) : (x) => g(a(x)); }
    if (c === "x" || c === "t") { i++; return (x) => x; }
    if (c === "π") { i++; return () => Math.PI; }
    if (c === "e" && !/^e[a-z]/.test(s.slice(i))) { i++; return () => Math.E; }
    if (c === "(") { i++; const v = expr(); if (peek() !== ")") fail("thiếu )"); i++; return v; }
    if (c === "|") { i++; const v = expr(); if (peek() !== "|") fail("thiếu |"); i++; return (x) => Math.abs(v(x)); }
    if (c === "√") { i++; const v = power(); return (x) => Math.sqrt(v(x)); }
    return fail("kí tự lạ “" + (c || "") + "”");
  };
  const v = expr(); if (peek() !== undefined) fail("thừa “" + s.slice(i) + "”");
  return v;
}
const hang = (s) => { const f = ham(s), v = f(0); assert.ok(Object.is(f(1.7), v) || ganBang(f(1.7), v), "biểu thức có biến: " + s); return v; };
const ganBang = (a, b) => Math.abs(toNum(a) - toNum(b)) < 1e-9 * Math.max(1, Math.abs(toNum(b)));
// G là một nguyên hàm của f trên các điểm xs: đạo hàm số của G bằng f (sai lệch tương đối dưới 1e-6)
const XS = [-2.6, -1.7, -0.9, -0.35, 0.3, 0.8, 1.3, 2.1, 2.9, 3.7], DUONG = [0.4, 0.75, 1.1, 1.6, 2.3, 3.1, 4.2, 5.5], GIUA = [-1.3, -0.9, -0.4, 0.2, 0.7, 1.2, 1.45]; // DUONG: trên (0; +∞); GIUA: trên (−π/2; π/2)
const laNH = (G, f, xs = XS) => xs.every((x) => { const h = 1e-5 * Math.max(1, Math.abs(x)), d = (G(x + h) - G(x - h)) / (2 * h), y = f(x); return Number.isFinite(d) && Number.isFinite(y) && Math.abs(d - y) <= 1e-6 * Math.max(1, Math.abs(y)); });
// tích phân bằng số (Gauss – Legendre 10 điểm, chia đôi đến khi hai lần tính khớp nhau); cat: chỗ hàm số gấp khúc
const GLx = [0.1488743389816312, 0.4333953941292472, 0.6794095682990244, 0.8650633666889845, 0.9739065285171717], GLw = [0.2955242247147529, 0.2692667193099963, 0.2190863625159820, 0.1494513491505806, 0.0666713443086881];
const gl = (f, a, b) => { const c = (a + b) / 2, h = (b - a) / 2; let s = 0; for (let k = 0; k < 5; k++) s += GLw[k] * (f(c - h * GLx[k]) + f(c + h * GLx[k])); return s * h; };
const tpMin = (f, a, b, tot, d = 0) => { const c = (a + b) / 2, l = gl(f, a, c), r = gl(f, c, b); if (Math.abs(l + r - tot) < 1e-13 * Math.max(1, Math.abs(tot)) || d > 40) return l + r; return tpMin(f, a, c, l, d + 1) + tpMin(f, c, b, r, d + 1); };
const tp = (f, a, b, cat = []) => { if (a === b) return 0; if (a > b) return -tp(f, b, a, cat); const m = [a, ...cat.filter((x) => x > a && x < b).sort((p, q) => p - q), b]; return m.slice(1).reduce((s, x, k) => s + tpMin(f, m[k], x, gl(f, m[k], x)), 0); };
// tích phân của đa thức (đọc bằng hs) từ a đến b, hữu tỉ chính xác
const tpDT = (f, a, b) => { assert.equal(deg(f.Q), 0, "tpDT chỉ dùng cho đa thức"); const G = [F(0)].concat(f.P.map((c, i) => div(div(c, f.Q[0]), F(i + 1)))); return sub(pEval(G, b), pEval(G, a)); };
// cận viết bằng chữ nhỏ dưới, trên dòng: canTP("₋₁", "⁴") → [−1, 4]
const canTP = (duoi, tren) => [[duoi, CS_DUOI], [tren, MU_TREN]].map(([s, b]) => fr([...s].map((c) => { assert.ok(b[c], "cận lạ: " + s); return b[c]; }).join("")));
/* phần tô màu (g: từ docDoThi) nằm giữa các đồ thị fs (hàm số thực) hoặc giữa đồ thị và trục hoành: mọi đỉnh nằm trên một đồ thị hay trên trục hoành, màu
   tô rõ (L51). Trả về từng miền { a, b: hoành độ hai đầu, S: diện tích đo được }, từ trái sang phải */
const mienTo = (g, fs, ten) => {
  assert.ok(g.to.length >= 1, ten + ": không có phần tô màu");
  return g.to.map(({ p, mau }) => {
    assert.equal(mau, "acc 0.6", ten + ": phần tô màu dùng fill=\"acc\" fill-opacity=\"0.6\" (L51)");
    p.forEach(([x, y]) => assert.ok(Math.abs(y) < 0.01 || fs.some((f) => Math.abs(f(x) - y) < 0.02), `${ten}: đỉnh (${x.toFixed(2)}; ${y.toFixed(2)}) của phần tô màu không nằm trên đồ thị hay trục hoành`));
    const xs = p.map((q) => Math.round(q[0] * 100) / 100); return { a: Math.min(...xs), b: Math.max(...xs), S: Math.abs(p.reduce((s, q, i) => s + cross(q, p[(i + 1) % p.length]), 0)) / 2 };
  }).sort((u, v) => u.a - v.a);
};
/* khối tròn xoay: trục Ox, Oy (nét 1,5), ít nhất hai số cách đều trên trục Ox, đường sinh y = f(x) (polyline acc) từ x = a đến x = b, đường đối xứng y = −f(x)
   (polyline muted nét đứt), elip là thiết diện: tâm trên trục Ox, bán trục dọc bằng f(x) */
const docKhoiTX = (svg, f, a, b, ten) => {
  const tr = lines(svg).filter((l) => l.w === 1.5 && !l.stroke), ox = tr.filter((l) => l.a[1] === l.b[1]), oy = tr.filter((l) => l.a[0] === l.b[0]);
  assert.ok(ox.length === 1 && oy.length === 1, ten + ": cần đúng một trục Ox, một trục Oy");
  const X0 = oy[0].a[0], Y0 = ox[0].a[1], T = texts(svg), soY = T.filter((t) => /^−?\d+$/.test(t.t) && t.anchor === "end"), soX = T.filter((t) => /^−?\d+$/.test(t.t) && t.anchor === "middle"), gt = (t) => +t.t.replace("−", "-");
  assert.ok(soY.length >= 2 && soX.length >= 2, ten + ": mỗi trục cần ghi ít nhất hai số"); const u = (Y0 + 4.5 - soY[0].at[1]) / gt(soY[0]);
  soY.forEach((t) => assert.ok(Math.abs(t.at[1] - (Y0 - gt(t) * u + 4.5)) < 0.6, ten + ": số " + t.t + " trên trục Oy")); soX.forEach((t) => assert.ok(Math.abs(t.at[0] - (X0 + gt(t) * u)) < 9 && Math.abs(t.at[1] - (Y0 + 16)) < 0.6, ten + ": số " + t.t + " trên trục Ox, cùng đơn vị với trục Oy"));
  const toM = (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u], PL = polylines(svg), d = 0.15 / u, tren = (h, x, y) => Math.abs(h(x) - y) < 0.02 || (h(Math.max(a, x - d)) - y) * (h(Math.min(b, x + d)) - y) <= 0;
  [["acc", false, f, "đường sinh"], ["muted", true, (x) => -f(x), "đường đối xứng"]].forEach(([mau, dut, h, ten_]) => {
    const c = PL.filter((p) => p.stroke === mau && p.dash === dut).map((p) => p.p.map(toM)); assert.equal(c.length, 1, `${ten}: cần một ${ten_}`);
    c[0].forEach(([x, y]) => assert.ok(x >= a - 1e-2 && x <= b + 1e-2 && tren(h, Math.min(b, Math.max(a, x)), y), `${ten}: ${ten_} lệch đồ thị tại x = ${x.toFixed(2)}`));
    assert.ok(Math.abs(c[0][0][0] - a) < 1e-2 && Math.abs(c[0][c[0].length - 1][0] - b) < 1e-2, `${ten}: ${ten_} đi từ x = ${a} đến x = ${b}`);
  });
  [...svg.matchAll(/<ellipse [^>]*>/g)].map((m) => attrs(m[0])).forEach((e) => { const [x, y] = toM([+e.cx, +e.cy]); assert.ok(Math.abs(y) < 1e-3 && x >= a && x <= b && Math.abs(+e.ry / u - f(x)) < 0.02, ten + ": elip không khớp thiết diện"); });
  return u;
};

/* ---------- Bài 14–17: mặt phẳng [A, B, C, D] (Ax + By + Cz + D = 0), đường thẳng { P, u }, góc, mặt cầu { I, R2 } ---------- */
const vCross = (a, b) => [sub(mul(a[1], b[2]), mul(a[2], b[1])), sub(mul(a[2], b[0]), mul(a[0], b[2])), sub(mul(a[0], b[1]), mul(a[1], b[0]))];
const vKhong = (a) => a.every((x) => eq(x, F(0)));
const cungPhuong = (a, b) => vKhong(vCross(a, b)) && !vKhong(a) && !vKhong(b);
const O3 = [F(0), F(0), F(0)], I3 = [F(1), F(0), F(0)], J3 = [F(0), F(1), F(0)], K3 = [F(0), F(0), F(1)];
const absH = (v) => (toNum(v) < 0 ? neg(v) : v);
// biểu thức bậc nhất: "2x − y + 3z − 5", "x/4 + y/3 + z/2", "3 + 2t" → hệ số của x, y, z, t, s và số hạng tự do c
const bacNhat = (s) => {
  const r = { x: F(0), y: F(0), z: F(0), t: F(0), s: F(0), c: F(0) }, t = s.replace(/\s+/g, "").replace(/-/g, "−"), re = /([+−]?)(\d+(?:,\d+)?(?:\/\d+)?)?([xyzts])?(?:\/(\d+))?/gy;
  assert.ok(t.length, "biểu thức trống");
  for (let k = 0; k < t.length; k = re.lastIndex) {
    re.lastIndex = k; const m = re.exec(t); assert.ok(m && (m[2] || m[3]) && (k === 0 || m[1]), "không đọc được biểu thức bậc nhất: " + s);
    let v = m[2] ? fr(m[2]) : F(1); if (m[4]) v = div(v, F(+m[4])); if (m[1] === "−") v = neg(v); r[m[3] || "c"] = add(r[m[3] || "c"], v);
  }
  return r;
};
// "2x − y + 3z − 5 = 0", "x/4 + y/3 + z/2 = 1", "(Oxy)" → [A, B, C, D]; mpDe(q, "P"): mặt phẳng (P) trong đề bài
const matPhang = (s) => {
  const td_ = { "(Oxy)": [0, 0, 1, 0], "(Oxz)": [0, 1, 0, 0], "(Oyz)": [1, 0, 0, 0] }[s.trim()]; if (td_) return td_.map((x) => F(x));
  const m = /^([^=]+) = ([^=]+)$/.exec(s.trim()); assert.ok(m, "không phải phương trình mặt phẳng: " + s); const L = bacNhat(m[1]), R = bacNhat(m[2]);
  assert.ok(["t", "s"].every((k) => eq(L[k], F(0)) && eq(R[k], F(0))), "mặt phẳng có tham số: " + s); const v = ["x", "y", "z", "c"].map((k) => sub(L[k], R[k])); assert.ok(!vKhong(v.slice(0, 3)), "mặt phẳng không có biến: " + s); return v;
};
const nMP = (P) => P.slice(0, 3), thayMP = (P, M) => add(vDot(nMP(P), M), P[3]), thuocMP = (P, M) => eq(thayMP(P, M), F(0)), kcMP = (M, P) => div(absH(thayMP(P, M)), vLen(nMP(P)));
const trungMP = (P, Q) => { if (!cungPhuong(nMP(P), nMP(Q))) return false; const i = [0, 1, 2].find((k) => !eq(P[k], F(0))); return eq(mul(P[3], Q[i]), mul(Q[3], P[i])); };
const ssMP = (P, Q) => cungPhuong(nMP(P), nMP(Q)) && !trungMP(P, Q);
const mpQua3 = (A, B, C) => { const n = vCross(vSub(B, A), vSub(C, A)); assert.ok(!vKhong(n), "ba điểm thẳng hàng"); return [...n, neg(vDot(n, A))]; };
// "{x = 2 + 3t; y = −1 − t; z = 4t}", "(x − 1)/2 = (y + 3)/(−1) = z/5" → { P, u }
const duongThang = (s) => {
  let m = /^\{x = (.+); y = (.+); z = (.+)\}$/.exec(s.trim());
  if (m) { const v = m.slice(1).map(bacNhat), k = ["t", "s"].find((b) => v.some((e) => !eq(e[b], F(0)))); assert.ok(k && v.every((e) => ["x", "y", "z"].every((b) => eq(e[b], F(0)))), "không phải phương trình tham số: " + s); return { P: v.map((e) => e.c), u: v.map((e) => e[k]) }; }
  m = /^([^=]+) = ([^=]+) = ([^=]+)$/.exec(s.trim()); assert.ok(m, "không phải phương trình đường thẳng: " + s);
  const v = ["x", "y", "z"].map((b, i) => { const k = new RegExp(`^(?:\\(${b} ([+−]) (\\d+)\\)|${b})/(?:\\((−\\d+)\\)|(\\d+))$`).exec(m[i + 1].trim()); assert.ok(k, "tỉ số lạ: " + m[i + 1]); return { c: k[2] ? (k[1] === "−" ? fr(k[2]) : neg(fr(k[2]))) : F(0), d: fr(k[3] || k[4]) }; });
  return { P: v.map((e) => e.c), u: v.map((e) => e.d) };
};
const taiDT = (d, t) => vAdd(d.P, vScale(d.u, t)), thuocDT = (d, M) => vEq(M, d.P) || cungPhuong(vSub(M, d.P), d.u), trungDT = (d, e) => cungPhuong(d.u, e.u) && thuocDT(d, e.P), quaHai = (A, B) => ({ P: A, u: vSub(B, A) });
// giao điểm của đường thẳng d và mặt phẳng P: tham số t; hình chiếu của M trên d; khoảng cách từ điểm đến đường thẳng, giữa hai đường thẳng (song song hay chéo nhau)
const giaoDTMP = (d, P) => { const k = vDot(d.u, nMP(P)); assert.ok(!eq(k, F(0)), "đường thẳng song song với mặt phẳng"); return neg(div(thayMP(P, d.P), k)); };
const chieuDT = (M, d) => div(vDot(vSub(M, d.P), d.u), vDot(d.u, d.u)), kcDT = (M, d) => vLen(vSub(M, taiDT(d, chieuDT(M, d))));
const kcHaiDT = (d, e) => { const n = vCross(d.u, e.u); return vKhong(n) ? kcDT(e.P, d) : div(absH(vDot(vSub(e.P, d.P), n)), vLen(n)); };
// góc (độ) theo định nghĩa: hai đường thẳng (0°–90°); đường thẳng và hình chiếu của nó trên mặt phẳng; hai đường thẳng nằm trong hai mặt phẳng, cùng vuông góc với giao tuyến
const gocDT = (a, b) => { const g = gocDo(a, b); return Math.min(g, 180 - g); };
const gocDTMP = (u, n) => { const w = vSub(u, vScale(n, div(vDot(u, n), vDot(n, n)))); return vKhong(w) ? 90 : gocDT(u, w); };
const gocMP = (n, m) => { const w = vCross(n, m); return vKhong(w) ? 0 : gocDT(vCross(w, n), vCross(w, m)); };
// phương trình bậc hai của x, y, z ("(x − 2)² + (y + 1)² + z² = 9", "x² + y² + z² − 4x + 2y − 6z + 5 = 0") → { I, R2 }, null khi không phải phương trình mặt cầu
const matCau = (s) => {
  const ve = s.trim().replace(/(\d) (?=\d{3}(?!\d))/g, "$1").split(" = "), Q = { xx: F(0), yy: F(0), zz: F(0), x: F(0), y: F(0), z: F(0), c: F(0) }; assert.equal(ve.length, 2, "không phải phương trình: " + s);
  ve.forEach((v, k) => [...(" + " + v.replace(/^−/, "0 − ")).matchAll(/ ([+−]) (\([^()]*\)²|[^ ]+)/g)].forEach((h) => {
    const dau_ = F((k ? -1 : 1) * (h[1] === "−" ? -1 : 1)), tt = h[2]; let m;
    if ((m = /^\(([xyz]) ([+−]) (\d+(?:,\d+)?)\)²$/.exec(tt))) { const a = m[2] === "−" ? fr(m[3]) : neg(fr(m[3])); Q[m[1] + m[1]] = add(Q[m[1] + m[1]], dau_); Q[m[1]] = add(Q[m[1]], mul(dau_, mul(F(-2), a))); Q.c = add(Q.c, mul(dau_, mul(a, a))); }
    else if ((m = /^(\d+(?:,\d+)?)?([xyz])(²)?$/.exec(tt))) { const kh = m[3] ? m[2] + m[2] : m[2]; Q[kh] = add(Q[kh], mul(dau_, m[1] ? fr(m[1]) : F(1))); }
    else if (/^\d+(?:,\d+)?$/.test(tt)) Q.c = add(Q.c, mul(dau_, fr(tt)));
    else throw new Error("hạng tử lạ “" + tt + "” trong " + s);
  }));
  if (eq(Q.xx, F(0)) || !eq(Q.xx, Q.yy) || !eq(Q.yy, Q.zz)) return null;
  const I = ["x", "y", "z"].map((k) => div(Q[k], mul(F(-2), Q.xx))), R2 = sub(vDot(I, I), div(Q.c, Q.xx)); return toNum(R2) > 0 ? { I, R2 } : null;
};
const viTriCau = (c, M) => cmp(vDot(vSub(M, c.I), vSub(M, c.I)), c.R2); // < 0 nằm trong, 0 thuộc, > 0 nằm ngoài
// độ dài dây cung mà đường thẳng d cắt mặt cầu c (0 khi không cắt tại hai điểm)
const dayCung = (c, d) => { const h = vSub(c.I, taiDT(d, chieuDT(c.I, d))), v = sub(c.R2, vDot(h, h)); return toNum(v) > 0 ? mul(F(2), sqrt(v)) : F(0); };

/* ---------- Bài 18–19: bốn biến cố sơ cấp AB, AB̄, ĀB, ĀB̄ (khoá "11", "10", "01", "00"), xác suất là phân số ---------- */
const SO_CAP = { A: ["11", "10"], "Ā": ["01", "00"], B: ["11", "01"], "B̄": ["10", "00"] };
const moHinhDem = (n) => { const tong = Object.values(n).reduce(add, F(0)); return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, div(v, tong)])); };
const moHinh = (A, BA, BAc) => { const b = (p) => sub(F(1), p), mo = { "11": mul(A, BA), "10": mul(A, b(BA)), "01": mul(b(A), BAc), "00": mul(b(A), b(BAc)) }; assert.ok(Object.values(mo).every((p) => toNum(p) >= 0), "xác suất âm"); return mo; };
const xacSuat = (mo, s) => { // "B", "ĀB", "A | B̄"
  const tap = (e) => { const t = e.normalize("NFC").match(/Ā|A|B̄|B/g); assert.ok(t && t.join("") === e.normalize("NFC"), "biến cố lạ: " + e); return t.map((x) => SO_CAP[x]).reduce((a, b) => a.filter((k) => b.includes(k))); }, P = (ks) => ks.reduce((v, k) => add(v, mo[k]), F(0));
  const [e, f] = s.split(" | "); return f === undefined ? P(tap(e)) : div(P(tap(e).filter((k) => tap(f).includes(k))), P(tap(f)));
};
// các giá trị P(X) = v ghi trong một đoạn chữ
const docP = (s) => Object.fromEntries([...s.matchAll(/P\(([^()]+)\) = (\d+(?:,\d+)?)/g)].map((m) => [m[1], fr(m[2])]));
/* sơ đồ hình cây: gốc là chấm duy nhất; nút là chữ A, Ā, B, B̄; mỗi nhánh là một đoạn thẳng từ gốc hoặc từ bên phải một nút (x + 11, y − 5) tới bên trái một nút
   (x − 11, y − 5), có đúng một xác suất gần trung điểm của nó hơn mọi nhánh khác; các nhánh cùng gốc cộng lại bằng 1. Trả về mô hình bốn biến cố sơ cấp */
const docCay = (svg, ten) => {
  const goc = circles(svg).filter((c) => c.r <= 4), T = texts(svg), nut = T.filter((t) => /^(A|Ā|B|B̄)$/.test(t.t.normalize("NFC"))), soT = T.filter((t) => /^0,\d+$/.test(t.t)), ls = lines(svg), gd = (l) => [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2];
  assert.ok(goc.length === 1 && nut.length === 6 && soT.length === 6 && ls.length === 6, ten + ": sơ đồ hình cây cần một gốc, 6 nút, 6 nhánh, 6 xác suất");
  const canh = ls.map((l) => {
    const [u, v] = [l.a, l.b].sort((p, q) => p[0] - q[0]), cha = dist(u, goc[0].c) < 1 ? "gốc" : nut.find((t) => dist([t.at[0] + 11, t.at[1] - 5], u) < 1), con = nut.find((t) => dist([t.at[0] - 11, t.at[1] - 5], v) < 1); assert.ok(cha && con, ten + ": nhánh phải nối gốc hoặc một nút với một nút");
    const nh = soT.slice().sort((p, q) => dist(p.at, gd(l)) - dist(q.at, gd(l)))[0]; assert.ok(dist(nh.at, gd(l)) < 22 && ls.every((k) => k === l || dist(nh.at, gd(k)) > dist(nh.at, gd(l))), ten + ": xác suất phải ghi cạnh trung điểm của nhánh"); return { cha, con, nh };
  });
  assert.equal(new Set(canh.map((c) => c.nh)).size, 6, ten + ": mỗi nhánh một xác suất");
  const tang = (cha, a, b) => { const cs = canh.filter((c) => c.cha === cha), k = (t) => cs.find((c) => c.con.t.normalize("NFC") === t); assert.ok(cs.length === 2 && k(a) && k(b), `${ten}: nhánh từ ${cha.t || cha} phải tới ${a}, ${b}`); assert.ok(eq(add(fr(k(a).nh.t), fr(k(b).nh.t)), F(1)), `${ten}: các nhánh cùng gốc ${cha.t || cha} cộng lại phải bằng 1`); return [fr(k(a).nh.t), k(a).con, k(b).con]; };
  const [pA, nA, nAc] = tang("gốc", "A", "Ā"); return moHinh(pA, tang(nA, "B", "B̄")[0], tang(nAc, "B", "B̄")[0]);
};

/* ---------- các bước soát của các đề theo đề của Sở trong một kì (khung như đề tốt nghiệp THPT) ----------
   choKi({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien, tenKi, nam, baiDau, chuong, dan }): KI là tiền tố mã đề ("toan12-ck1"); KHUNG["<mã đề>"] = { noi, ma, bai:
   số bài của từng câu theo thứ tự, chuong: điểm của ba chương, muc: số lệnh hỏi Biết, Hiểu, Vận dụng (không có thì không xét) }; baiDau: số bài của chủ đề đầu
   trong ma trận đề ngẫu nhiên; chuong(bài) → 0, 1, 2; dan: các chỗ lời dặn phải có thêm. Trả về:
   - DE, ALL, ten (mã ngắn của từng câu), CD (chủ đề theo thứ tự bài), POOL; soatKhung(b): danh mục (tên, mã đọc bằng Quiz.deptOf, 90 phút, pts 10, không auto, không
     pool, chỉ gắn suKien, không ở from của đề ngẫu nhiên nào), PHAN, chủ đề, đáp án Phần III không quá 4 kí tự, tol, điểm từng chương, mức độ, lời dặn, Quiz.grade;
   - soatLuaChon(b): lựa chọn đúng không dài hơn hẳn, dài nhất hay ngắn nhất ở không quá một phần ba số câu; soatKieu(các câu): kiểu Đ/S không lặp;
     soatChu(b, KHONG_DAY, BOI_CANH, chỗ chưa dạy);
   - cho hàm RIENG của từng đề: cau, doc, so, hinh, chon, bonY, dapSo, co, diemDe, vecDe, mpDe; tinhLai(RIENG)(b) chạy hàm đó rồi thử lại mọi đẳng thức trong lời
     giải (đếm ở dem); conThieu(): câu, hình chưa được kiểm tra;
   - TOAN12, dapAn, trungDapAn(ds): đáp án trùng câu cùng chủ đề của 12-toan.js; doLo(các câu, câu ngoài đề): đáp án có ở câu khác; chep(b, f): bản sửa hỏng để tự thử. */
const PHAN = [["Phần I. Trắc nghiệm nhiều lựa chọn", "mc", 12, 0.25], ["Phần II. Trắc nghiệm đúng sai", "tf4", 4, 1], ["Phần III. Trả lời ngắn", "num", 6, 0.5]];
const soVN = (x) => fmtDec(F(Math.round(x * 1000), 1000)); // −3,5 → "−3,5" như học sinh ghi vào phiếu
const LAM_TRON = /\(.*làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/, CHU_SO = { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 };
const td = (v) => "(" + v.map(fmtSo).join("; ") + ")";           // toạ độ viết như trong đề
const tdE = (s) => { const m = /\((.+); (.+); (.+)\)$/.exec(s.trim()); assert.ok(m, "không phải toạ độ: " + s); return m.slice(1).map((x) => ev(x)); }; // toạ độ có căn: "(2√3/3; 0; 1)"
const boBa = (P, s) => s.split(" + ").map((v) => { const m = /^vectơ (\S+)$/.exec(v); assert.ok(m, "không phải vectơ: " + v); const [a, b] = ten2(m[1]); assert.ok(P[a] && P[b], "điểm lạ: " + v); return vSub(P[b], P[a]); }).reduce(vAdd);
// các mặt của hình lăng trụ, hình hộp có đáy dưới là các đỉnh ds
const matLangTru = (ds) => [ds, ds.map((d) => d + "′")].concat(ds.map((d, i) => { const e = ds[(i + 1) % ds.length]; return [d, e, e + "′", d + "′"]; }));
// đẳng thức của hàm số một biến trong lời giải ("f′(x) = 3x² + 12x + 9 = 3(x + 1)(x + 3)": hai vế liền nhau bằng nhau); chữ khác lấy giá trị ở THAM_SO
const THAM_SO = { a: F(7), b: F(-5), c: F(11), d: F(13), k: F(3), m: F(-4), n: F(9) };
const dangThucHam = (s) => [...String(s).replace(/\[/g, "(").replace(/\](?!\))/g, ")").matchAll(/(?<![\p{L}√])(?:[A-Za-z]′?\(([xt])\)|y′?) = (.+?)(?=, (?!\d)|;|\.(?: |$)|:| [<>≤]| nên| với| và| tại| khi| suy| trên| ta | \(m| dương| âm|$)/gu)]
  .map((m) => m[2].split(" = ").map((v) => { try { return { v, f: hs(v, m[1] || "x", THAM_SO) }; } catch (e) { return null; } })).map((ds) => ds.filter(Boolean)).filter((ds) => ds.length > 1);
const choKi = ({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien, tenKi, nam, baiDau, chuong, dan }) => {
  const POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien"), CD = Object.keys(POOL.pool.matrix), DE = BANKS.filter((b) => b.file === "12-toan.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null), ALL = DE.flatMap((b) => b.questions), ten = new Map();
  assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
  DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
  const soatKhung = (b) => {
    const K = KHUNG[b.id], at = b.id, d = Quiz.deptOf(b);
    assert.ok(soatTenSo(b) === "" && d.subject === "Toán" && d.grade === 12 && d.term === tenKi && d.place === K.noi && d.year === nam, at + ": tên, mã của đề theo đề của Sở");
    assert.ok(b.grade === 12 && b.subject === "Toán" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, at + ": khối 12, môn Toán, 90 phút, pts 10, không auto, không pool");
    assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), [suKien], at + ": chỉ gắn vào " + suKien);
    assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), at + ": không ở from của đề ngẫu nhiên");
    const y = PHAN.flatMap(([part, type, n, pt]) => Array(n).fill({ part, type, pt }));
    assert.equal(b.questions.length, y.length, `${at}: ${y.length} câu như đề thật`); assert.equal(b.n, y.length, at + ": n"); assert.ok(!Object.keys(b.passages || {}).length, at + ": không có đoạn dùng chung");
    b.questions.forEach((q, i) => {
      const t = ten.get(q) || at + "#" + (i + 1), k = y[i];
      assert.ok(q.part === k.part && q.type === k.type && q.pt === k.pt, `${t}: phải là câu ${k.type} của ${k.part}, ${k.pt} điểm`);
      assert.equal(q.topic, CD[K.bai[i] - baiDau], t + ": chủ đề theo đề thật (đúng chữ của " + POOL.id + ")"); assert.ok([1, 2, 3].includes(q.lv) && q.x, t + ": có mức độ, lời giải");
      if (q.type === "mc") assert.ok(q.o.length === 4 && new Set(q.o).size === 4, t + ": bốn lựa chọn khác nhau");
      if (q.type === "tf4") assert.ok(/ Mỗi ý sau đúng hay sai\?$/.test(q.q) && q.a.includes(true) && q.a.includes(false), t + ": bốn ý, có cả ý đúng và ý sai");
      if (q.type === "num") {
        assert.ok(typeof q.ans === "number" && soVN(q.ans).replace(" ", "").length <= 4, t + ": đáp án là số, không quá 4 kí tự");
        const lt = LAM_TRON.exec(q.q); assert.equal(q.tol, lt ? { "đơn vị": 0.5, "phần mười": 0.05, "phần trăm": 0.005 }[lt[1]] : undefined, t + ": tol bằng nửa đơn vị làm tròn, câu không dặn làm tròn thì không có tol");
        if (lt) assert.ok(q.x.includes("≈ " + soVN(q.ans)), t + ": lời giải ghi “≈ …”");
      }
    });
    assert.deepEqual([0, 1, 2].map((c) => b.questions.reduce((s, q, i) => s + (chuong(K.bai[i]) === c ? q.pt : 0), 0)), K.chuong, at + ": điểm của ba chương");
    if (K.muc) assert.deepEqual([1, 2, 3].map((l) => b.questions.filter((q) => q.type !== "tf4" && q.lv === l).length + PHAN[1][2] * [1, 2, 1][l - 1]), K.muc, at + ": mức độ của 34 lệnh hỏi");
    // lời dặn: soạn mới, không phải đề thật; Sở có thể ra đề khác; các phần của đề
    assert.deepEqual(soatLoiDan(b.note), [], at + ": lời dặn");
    (dan || []).concat([`như đề kiểm tra chung cuối học kì I năm ${nam} của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", "Phần I 12 câu nhiều lựa chọn (3 điểm)", "Phần II 4 câu đúng/sai (4 điểm; đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm)", "Phần III 6 câu trả lời ngắn (3 điểm; đáp số không quá 4 kí tự)"])
      .forEach((s) => assert.ok(b.note.includes(s), `${at}: lời dặn thiếu “${s}”`));
    const G = Quiz.grade(b.questions, b.questions.map(() => null));
    assert.ok(G.max === 10 && G.auto === 10, at + ": Quiz.grade: 10 điểm, app chấm cả đề"); assert.deepEqual(G.parts.map((p) => [p.part, p.max]), PHAN.map(([part, , n, pt]) => [part, n * pt]), at + ": Quiz.grade: điểm từng phần");
  };
  const soatLuaChon = (b) => {
    const mc = b.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
    mc.forEach((q) => { const d = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * d, d + 8), ten.get(q) + ": đáp án đúng dài hơn hẳn lựa chọn sai"); });
    const dai = mc.filter((q) => hon(q, (a, x) => a > x)).length, ngan = mc.filter((q) => hon(q, (a, x) => a < x)).length;
    assert.ok(dai * 3 <= mc.length && ngan * 3 <= mc.length, `${b.id}: đáp án đúng dài nhất ở ${dai} câu, ngắn nhất ở ${ngan} câu, mỗi loại không quá một phần ba`);
    b.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), ten.get(q) + ": lời giải nhắc vị trí của phương án"));
  };
  const soatKieu = (qs) => { const kieu = qs.filter((q) => q.type === "tf4").map((q) => q.a.map((a) => (a ? "Đ" : "S")).join("")); assert.equal(new Set(kieu).size, kieu.length, "kiểu Đ/S lặp trong hai đề: " + kieu.join(", ")); };
  const chu = (q) => [q.q, q.x].concat(q.o || []);
  const soatChu = (b, KHONG_DAY, BOI_CANH, cho) => b.questions.forEach((q) => chu(q).forEach((t) => {
    KHONG_DAY.forEach(([re, s]) => assert.ok(!re.test(t), `${ten.get(q)}: dùng ${s} (${cho})`)); BOI_CANH.forEach((re) => assert.ok(!re.test(t), `${ten.get(q)}: lặp bối cảnh của đề thật (${re})`));
  }));
  /* tính lại đáp án */
  const daKiem = new Set(), hinhDaDoc = new Set(), dem = { so: 0, ham: 0 };
  const cau = (b, k) => { const q = b.questions[k - 1]; daKiem.add(q); return q; };
  const doc = (q, re) => { const m = re.exec(q.q); assert.ok(m, `${ten.get(q)}: đề bài thiếu ${re}`); return m; };
  const so = (q, re) => doc(q, re).slice(1).map(fr);
  const hinh = (q, ham_, ...a) => { const at = ten.get(q); assert.ok(q.svg, at + ": cần hình"); assert.ok(/^<svg [^>]*><title>[^<]{20,}<\/title>/.test(q.svg), at + ": hình cần <title> tả hình"); chuHinh(q.svg, at); hinhDaDoc.add(q.svg); return ham_(q.svg, ...a, at); };
  // đúng một lựa chọn thoả f, là lựa chọn đứng đầu; mọi lựa chọn đọc được bằng re
  const chon = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); assert.ok(k, `${ten.get(q)}: lựa chọn lạ “${o}”`); return f(k); }); assert.equal(m.length, 1, `${ten.get(q)}: cần đúng một lựa chọn đúng, có ${m.length}: ${m.join(" | ")}`); assert.equal(q.o[0], m[0], `${ten.get(q)}: đáp án tính được là “${m[0]}”`); };
  // bốn ý đúng/sai: mỗi ý một [biểu thức đọc chữ, hàm tính lại]
  const bonY = (q, ds) => q.o.forEach((s, i) => { const m = ds[i][0].exec(s); assert.ok(m, `${ten.get(q)}: ý ${"abcd"[i]} không đọc được: “${s}”`); assert.equal(q.a[i], !!ds[i][1](m), `${ten.get(q)}: ý ${"abcd"[i]} “${s}” tính lại ra ${q.a[i] ? "sai" : "đúng"}`); });
  const dapSo = (q, v) => { const lt = LAM_TRON.exec(q.q), a = toNum(v), w = lt ? lamTron(v, CHU_SO[lt[1]]) : a; assert.ok(Math.abs(q.ans - w) < 1e-9 * Math.max(1, Math.abs(w)), `${ten.get(q)}: đáp số ${q.ans}, tính được ${a}`); };
  const co = (q, ...ss) => ss.forEach((s) => assert.ok(q.x.includes(s), `${ten.get(q)}: lời giải thiếu «${s}»`));
  const diemDe = (q, n) => tdE(doc(q, new RegExp("(?:^|[^\\p{L}′])" + n + "(\\([^()]+\\))", "u"))[1]), vecDe = (q, n) => tdE(doc(q, new RegExp("vectơ " + n + " = (\\([^()]+\\))"))[1]), mpDe = (q, n) => matPhang(doc(q, new RegExp("\\(" + n + "\\): ([^:]+? = \\d+)(?![\\d/·+−]| [·+−=])"))[1]);
  const tinhLai = (RIENG) => (b) => {
    RIENG[b.id](b);
    b.questions.forEach((q) => {
      dangThucSo(q.x).forEach((h) => { let r; try { r = dungSo(h); } catch (e) { throw new Error(`${ten.get(q)}: không đọc được «${h.join(" ")}» (${e.message})`); } assert.ok(r, `${ten.get(q)}: sai «${h.join(" ")}»`); dem.so++; });
      dangThucHam(q.x).forEach((ds) => ds.slice(1).forEach((d, i) => { assert.ok(rfEq(ds[i].f, d.f), `${ten.get(q)}: sai «${ds[i].v} = ${d.v}»`); dem.ham++; }));
    });
  };
  const conThieu = () => ALL.filter((q) => !daKiem.has(q)).map((q) => ten.get(q)).concat(ALL.filter((q) => q.svg && !hinhDaDoc.has(q.svg)).map((q) => ten.get(q) + " hình"), ALL.filter((q) => !q.svg !== !/hình vẽ/i.test(q.q)).map((q) => ten.get(q) + ": có hình thì đề bài nhắc “hình vẽ”, không có hình thì không"));
  /* đáp án: không trùng câu cùng chủ đề của kho; không lộ ở câu khác. Trong một đề (trang cả đề hiện mọi đề bài; ôn luyện hiện lời giải ngay sau mỗi câu): đáp án câu này
     không có ở đề bài, lựa chọn, chữ trong hình của câu khác, ở lời giải của câu đứng trước. Đề “Ôn chủ đề” rút chung các câu chấm tự động cùng chủ đề của 12-toan.js: xét
     cả hai chiều với các câu đó. Đáp án là số thì chỉ tìm ở vị trí kết quả (sau “=”, “≈”, “là”, “bằng”, “được”), từ hai chữ số. */
  const TOAN12 = BANKS.filter((b) => b.file === "12-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ q, id: b.id + "#" + (i + 1), b })));
  const dapAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "num" ? (typeof q.ans === "number" ? soVN(q.ans) : q.ans.replace("-", "−")) : null), gon = (s) => String(s).normalize("NFC").toLowerCase().replace(/\s+/g, "");
  const soCua = (s) => { try { return toNum(fr(String(s).replace(/ (?:km|cm|mm|m|kg|giờ|phút|lít)$/, ""))); } catch (e) { return null; } };
  const trungDapAn = (ds) => ds.flatMap(({ q, id }) => TOAN12.filter((x) => x.q !== q && x.q.topic === q.topic && dapAn(x.q) !== null && dapAn(q) !== null && (gon(dapAn(x.q)) === gon(dapAn(q)) || (soCua(dapAn(q)) !== null && soCua(dapAn(x.q)) === soCua(dapAn(q))))).map((x) => `${id} ~ ${x.id}: ${dapAn(q)}`));
  const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"), KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|còn))\\s+", chuHinhCua = (q) => texts(q.svg || "").map((t) => t.t);
  const coDapAn = (s, a) => (/^−?[\d ]+(?:,\d+)?(?: \S+)?$/.test(a) ? new RegExp(KQ + thoat(a.replace(/ [^\d\s]+$/, "")) + "(?!\\d|,\\d|/|°|%|√|\\p{L}|[²³⁴]|\\s*[·+−](?:\\s|\\d))", "u").test(s) : new RegExp("(?<![\\p{L}\\p{N}])" + thoat(a.toLowerCase()) + "(?![\\p{L}\\p{N}/]|,\\d|\\s*[·+−]\\s*[\\d\\p{L}(])", "u").test(s.toLowerCase()));
  const doLo = (qs, ngoai) => {
    const lo_ = [], soNho = (a) => /^−?\d$/.test(a);
    qs.forEach((q, i) => { const a = dapAn(q); if (a === null || soNho(a)) return;
      qs.forEach((p, j) => { if (p !== q && [p.q].concat(p.o || [], chuHinhCua(p), j < i ? [p.x] : []).some((s) => coDapAn(s, a))) lo_.push(`${ten.get(p)} → ${ten.get(q)}: ${a}`); }); });
    (ngoai || []).forEach(({ q: p, id }) => qs.forEach((q) => { if (p === q || p.topic !== q.topic || p.type === "essay") return;
      [[p, id, q, ten.get(q)], [q, ten.get(q), p, id]].forEach(([tu, tenTu, den, tenDen]) => { const a = dapAn(den); if (a !== null && !soNho(a) && [tu.q, tu.x].concat(tu.o || []).some((s) => coDapAn(s, a))) lo_.push(`${tenTu} → ${tenDen}: ${a}`); }); }));
    return lo_;
  };
  // bản chép của đề đã sửa bằng f(các câu, đề), cho phần tự thử
  const chep = (b, f) => { const c = Object.assign({}, b, { questions: b.questions.map((q) => Object.assign({}, q, { o: q.o && q.o.slice(), a: q.a && q.a.slice() })) }); f(c.questions, c); c.questions.forEach((q, i) => ten.set(q, "thử#" + (i + 1))); return c; };
  return { POOL, CD, DE, ALL, ten, soatKhung, soatLuaChon, soatKieu, soatChu, chu, cau, doc, so, hinh, chon, bonY, dapSo, co, diemDe, vecDe, mpDe, tinhLai, conThieu, dem, TOAN12, dapAn, trungDapAn, doLo, chep };
};

module.exports = {
  gcd, F, isR, toNum, add, neg, sub, mul, div, pw, sqrt, cmp, eq, isInt, fr, frVC, thou, fmtDec, fmtSo, lamTron, ev, dangThucSo, dungSo,
  pTrim, pDer, pEval, RF, rfAdd, rfSub, rfMul, rfDiv, rfEq, hs, rfDer, rfEval, rfEvalF, deg, nghiem, demNghiem, lo, diemTH, bienThien, cucTri, motCucTri, donDieuTren, gtTrenDoan, tiemCan, gioiHanVC, gioiHanLo,
  vSub, vAdd, vScale, vDot, vEq, vLen, gocDo, toaDo, ten2,
  nums, attrs, lines, circles, polygons, polylines, texts, dist, chuHinh, docBBT, khopBBT, khoangBang, donDieuBang, docDoThi, khopDoThi, khopTiemCan,
  diem, canhHinh, phepChieu, kiemKhoi, kiemTruc, docChopLucGiac, docBang, nhomAB, mauBang, coMau, khoangBT, tuPhanVi, daiDien, trungBinh, phuongSai,
  ham, hang, ganBang, laNH, XS, DUONG, GIUA, tp, tpDT, canTP, toMau, mienTo, docKhoiTX,
  vCross, vKhong, cungPhuong, O3, I3, J3, K3, absH, bacNhat, matPhang, nMP, thayMP, thuocMP, kcMP, trungMP, ssMP, mpQua3, duongThang, taiDT, thuocDT, trungDT, quaHai, giaoDTMP, chieuDT, kcDT, kcHaiDT, gocDT, gocDTMP, gocMP, matCau, viTriCau, dayCung,
  moHinh, moHinhDem, xacSuat, docP, docCay,
  PHAN, soVN, LAM_TRON, td, tdE, boBa, matLangTru, dangThucHam, choKi,
};
