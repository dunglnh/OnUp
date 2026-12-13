// Tính lại đáp án ngân hàng Toán 8 giữa kì II (data/banks/8-toan.js): hai đề cố định toan8-gk2-de1, toan8-gk2-de2 và các câu riêng
// của đề ngẫu nhiên toan8-gk2-ngau-nhien (Phiên N8-gk2-toan; Toán 8 tập hai, Bài 21–26 và Bài 33–37 theo đa số đề giữa kì II đã tra).
// Mỗi câu khớp đúng một mục của CHECKS (chữ has nằm trong đề bài hoặc một lựa chọn) rồi so đáp án với kết quả tính bằng code: trắc
// nghiệm o[0], điền khuyết ans[0], đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans, nối cột r của từng ô l, sắp xếp o; tự luận:
// đẳng thức trong gợi ý «…», kết quả trong thang chấm tính lại. Phân thức đại số tính chính xác (tử, mẫu là đa thức hệ số hữu tỉ): đọc
// biểu thức viết một dòng như đề ((x + 1)/(x − 2), 12x³y/(18xy²), 2x/3 : 4x/9), hai phân thức bằng nhau theo tích chéo, rút gọn (tử và mẫu
// không còn nhân tử chung), điều kiện xác định (nghiệm hữu tỉ của mẫu), giá trị tại một điểm, phân thức đối, nghịch đảo, mẫu thức chung
// đơn giản nhất (BCNN phần số nhân BCNN đa thức), nhân tử phụ; phương trình đưa được về ax + b = 0 giải bằng code, bài toán có lời thử
// nghiệm theo dữ kiện của đề; tam giác đồng dạng: cặp đỉnh tương ứng theo kí hiệu ∽, tỉ số cạnh, góc tương ứng, đồng dạng theo ba cạnh
// hay theo toạ độ dựng thử, định lí Pythagore (căn đúng); hình đọc lại (điểm có nhãn, độ dài ghi đúng tỉ lệ, kí hiệu song song, góc
// vuông) như tests/toan8-ck1.js. Rồi kiểm tra như script Toán 8 cuối kì I: ma trận 10 – 8 – 7 trên 11 chủ đề theo tên bài (mỗi ô rút 1
// câu, một câu ở mỗi đề cố định), mỗi chủ đề từ 10 câu chấm tự động, câu tự luận chỉ ở ô Vận dụng của Bài 24, 26, kiểu Đ/S không lặp,
// đáp án đúng không dài hơn hẳn lựa chọn sai, không là lựa chọn dài nhất hay ngắn nhất ở quá một phần ba số câu nhiều lựa chọn, không
// lặp chữ của nhãn chủ đề, ba mã gắn vào gk2-l8, rút thử 400 lần và với lịch sử đã làm hết từng đề, đề bài không trùng câu nào trong
// data/banks/8-toan.js, không gần trùng câu của data/banks/7-toan.js, 9-toan.js và kho Toán 8 cuối kì I; dò lộ đáp án giữa mọi cặp câu
// của kho và lời dặn; có ../OnUp-Book thì so mọi trường chữ, chữ trong hình, lời dặn với chữ OCR của mọi cuốn (không chuỗi 8 từ nào
// trùng) và số liệu với từng trang của Toán 8 tập hai; so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). Không dùng điều ngoài
// phạm vi (hàm số, đồ thị, hệ số góc, xác suất, hình chóp). Mô tả script: tests/README.md, mục 3.
// Chạy: node tests/toan8-gk2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và trang có
// số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho Toán 7, Toán 9, Toán 8 cuối kì I (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan8-gk2-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản) ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const isR = (v) => typeof v === "object";
const toNum = (v) => (isR(v) ? v.n / v.d : v);
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const neg = (a) => F(-a.n, a.d);
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => F(a.n * b.n, a.d * b.d);
const div = (a, b) => { assert.ok(b.n !== 0, "chia cho 0"); return F(a.n * b.d, a.d * b.n); };
const pw = (a, k) => { assert.ok(Number.isInteger(k) && k >= 0, "số mũ lạ " + k); let v = F(1); for (let i = 0; i < k; i++) v = mul(v, a); return v; };
const cmp = (a, b) => Math.sign(a.n * b.d - b.n * a.d);
const eq = (a, b) => cmp(a, b) === 0;
const isInt = (a) => isR(a) && a.d === 1;
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// đọc một số viết như trong đề: "−3/7", "3", "1 800", "2,35", "−0,27"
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

/* ---------- đa thức nhiều biến, hệ số hữu tỉ chính xác ----------
   Đa thức: Map khoá đơn thức ("x2.y1", biến xếp theo bảng chữ cái; "" là hằng số) → hệ số {n, d}, chỉ giữ hệ số khác 0 (luôn ở dạng thu
   gọn). P(chữ) đọc biểu thức viết như sách: số (dấu phẩy thập phân, số ngăn hàng nghìn), biến là một chữ cái thường, luỹ thừa bằng chữ số
   mũ (x², (x + 1)³), nhân viết liền (3x²y, 2x(x + 1), (x − 1)(x + 2)) hay bằng “·”, chia cho đơn thức bằng “:” (số chia là cả đơn thức viết
   liền: “: 4x²y”; phải chia hết), phân số giữa hai số ((1/2)x). Nhân viết liền gắn chặt hơn “·” và “:”, như cách đọc của sách. */
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
const khoaDon = (m) => Object.keys(m).filter((v) => m[v]).sort().map((v) => v + m[v]).join(".");
const moKhoa = (k) => (k ? Object.fromEntries(k.split(".").map((t) => [t[0], +t.slice(1)])) : {});
const dt = (entries) => { const p = new Map(); for (const [k, c] of entries) { const v = p.has(k) ? add(p.get(k), c) : c; if (v.n) p.set(k, v); else p.delete(k); } return p; };
const hang = (c) => dt([["", c]]);
const pAdd = (a, b) => dt([...a, ...b]);
const pNeg = (a) => dt([...a].map(([k, c]) => [k, neg(c)]));
const pSub = (a, b) => pAdd(a, pNeg(b));
const nhanDon = (k1, k2) => { const m = moKhoa(k1), n = moKhoa(k2); for (const v in n) m[v] = (m[v] || 0) + n[v]; return khoaDon(m); };
const pMul = (a, b) => { const out = []; for (const [k1, c1] of a) for (const [k2, c2] of b) out.push([nhanDon(k1, k2), mul(c1, c2)]); return dt(out); };
const pPow = (a, k) => { assert.ok(Number.isInteger(k) && k >= 0, "số mũ lạ"); let v = hang(F(1)); for (let i = 0; i < k; i++) v = pMul(v, a); return v; };
const laDon = (a) => a.size === 1;
// đơn thức A (khoá k1) chia hết cho đơn thức B (khoá k2): mỗi biến của B là biến của A với số mũ không lớn hơn số mũ của nó trong A
const chiaHetDon = (k1, k2) => { const m = moKhoa(k1), n = moKhoa(k2); return Object.keys(n).every((v) => (m[v] || 0) >= n[v]); };
const pDivMono = (a, b) => {
  assert.ok(laDon(b), "chỉ chia đa thức cho đơn thức"); const [[kb, cb]] = [...b];
  return dt([...a].map(([k, c]) => { assert.ok(chiaHetDon(k, kb), "hạng tử không chia hết cho đơn thức"); const m = moKhoa(k), n = moKhoa(kb); for (const v in n) m[v] -= n[v]; return [khoaDon(m), div(c, cb)]; }));
};
const pEq = (a, b) => pSub(a, b).size === 0;
const bacDon = (k) => Object.values(moKhoa(k)).reduce((s, e) => s + e, 0);
const bac = (a) => { assert.ok(a.size > 0, "đa thức 0 không có bậc"); return Math.max(...[...a.keys()].map(bacDon)); };
const heSo = (a, k) => a.get(k) || F(0);
const giaTri = (a, vars) => { let s = F(0); for (const [k, c] of a) { let t = c; const m = moKhoa(k); for (const v in m) { assert.ok(vars[v] !== undefined, "thiếu giá trị của biến " + v); t = mul(t, pw(vars[v], m[v])); } s = add(s, t); } return s; };
function P(src) {
  const s = String(src).replace(/[−–]/g, "-").replace(/×/g, "·").replace(/ /g, " ");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    let m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    m = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(rest);
    if (m) { toks.push({ t: "^", k: +[...m[0]].map((x) => SUP[x]).join("") }); i += m[0].length; continue; }
    if ("+-·:/()".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (/[a-z]/.test(c)) { toks.push({ t: "v", v: c }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const laAtom = (t) => t && (t.t === "n" || t.t === "v" || t.t === "(");
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số hạng trong " + src); let v;
    if (t.t === "n") v = hang(t.v);
    else if (t.t === "v") v = dt([[t.v + "1", F(1)]]);
    else if (t.t === "(") { v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); }
    else throw new Error("không hiểu " + src);
    while (peek() && peek().t === "^") v = pPow(v, next().k);
    return v;
  };
  const lien = () => {
    let v = atom();
    for (;;) {
      const t = peek();
      if (t && t.t === "/") { next(); const w = atom(); assert.ok(laDon(v) && v.has("") && laDon(w) && w.has(""), "dấu / chỉ dùng giữa hai số: " + src); v = hang(div(v.get(""), w.get(""))); }
      else if (laAtom(t)) v = pMul(v, atom());
      else return v;
    }
  };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return pNeg(unary()); } if (t && t.t === "+") { next(); return unary(); } return lien(); };
  const term = () => { let v = unary(); while (peek() && (peek().t === "·" || peek().t === ":")) { const op = next().t, w = unary(); v = op === "·" ? pMul(v, w) : pDivMono(v, w); } return v; };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? pAdd(v, w) : pSub(v, w); } return v; };
  const v = expr();
  assert.equal(p, toks.length, "thừa kí tự trong " + src);
  return v;
}
// giá trị số của biểu thức không có biến ("86² − 14²", "40 · 10")
const so = (s) => { const p = P(s); assert.ok(p.size === 0 || (p.size === 1 && p.has("")), "biểu thức còn biến: " + s); return p.get("") || F(0); };

/* ---------- phân thức đại số: { n, d } (tử, mẫu là đa thức như P), hệ số hữu tỉ chính xác ----------
   PT(chữ) đọc biểu thức viết như sách và như đề (một dòng): “/” chia hai nhân tử ((x + 1)/(x − 2), 3x/(x − 1), 12x³y/(18xy²)), nhân viết
   liền gắn chặt hơn “/”, “·” và “:” (phép chia phân thức) gắn lỏng hơn “/”: 2x/3 : 4x/9 = (2x/3) : (4x/9). Hai phân thức bằng nhau khi hai
   tích chéo bằng nhau (pEq). Giá trị tại một số: tử và mẫu tính riêng, mẫu phải khác 0. */
const mot = () => hang(F(1));
const PS = (p) => ({ n: p, d: mot() });
const fMul = (a, b) => ({ n: pMul(a.n, b.n), d: pMul(a.d, b.d) });
const fDiv = (a, b) => { assert.ok(b.n.size > 0, "chia cho phân thức 0"); return { n: pMul(a.n, b.d), d: pMul(a.d, b.n) }; };
const fAdd = (a, b) => ({ n: pAdd(pMul(a.n, b.d), pMul(b.n, a.d)), d: pMul(a.d, b.d) });
const fNeg = (a) => ({ n: pNeg(a.n), d: a.d });
const fSub = (a, b) => fAdd(a, fNeg(b));
const fPow = (a, k) => { let v = PS(mot()); for (let i = 0; i < k; i++) v = fMul(v, a); return v; };
const fEq = (a, b) => pEq(pMul(a.n, b.d), pMul(b.n, a.d));
const fVal = (a, x) => { const dd = giaTri(a.d, { x: isR(x) ? x : fr(x) }); assert.ok(dd.n !== 0, "mẫu bằng 0 tại x = " + str(isR(x) ? x : fr(x))); return div(giaTri(a.n, { x: isR(x) ? x : fr(x) }), dd); };
const xacDinh = (a, x) => giaTri(a.d, { x: isR(x) ? x : fr(x) }).n !== 0;
function PT(src) {
  const s = String(src).replace(/[−–]/g, "-").replace(/×/g, "·").replace(/ /g, " ");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    let m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    m = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(rest);
    if (m) { toks.push({ t: "^", k: +[...m[0]].map((x) => SUP[x]).join("") }); i += m[0].length; continue; }
    if ("+-·:/()".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (/[a-z]/.test(c)) { toks.push({ t: "v", v: c }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const laAtom = (t) => t && (t.t === "n" || t.t === "v" || t.t === "(");
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số hạng trong " + src); let v;
    if (t.t === "n") v = PS(hang(t.v));
    else if (t.t === "v") v = PS(dt([[t.v + "1", F(1)]]));
    else if (t.t === "(") { v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); }
    else throw new Error("không hiểu " + src);
    while (peek() && peek().t === "^") v = fPow(v, next().k);
    return v;
  };
  const lien = () => { let v = atom(); while (laAtom(peek())) v = fMul(v, atom()); return v; };
  const frac = () => { let v = lien(); while (peek() && peek().t === "/") { next(); v = fDiv(v, lien()); } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return fNeg(unary()); } if (t && t.t === "+") { next(); return unary(); } return frac(); };
  const term = () => { let v = unary(); while (peek() && (peek().t === "·" || peek().t === ":")) { const op = next().t, w = unary(); v = op === "·" ? fMul(v, w) : fDiv(v, w); } return v; };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? fAdd(v, w) : fSub(v, w); } return v; };
  const v = expr();
  assert.equal(p, toks.length, "thừa kí tự trong " + src);
  return v;
}
// đẳng thức “A = B = C” giữa các biểu thức phân thức: mọi vế bằng nhau
const ptDung = (s) => { const v = String(s).split(" = "); assert.ok(v.length >= 2, "không phải đẳng thức: " + s); const a = PT(v[0]); return v.slice(1).every((x) => fEq(PT(x), a)); };
// đa thức một biến x ↔ mảng hệ số theo số mũ; chia có dư, ước chung lớn nhất (đơn khởi), nghiệm hữu tỉ
const mangX = (p) => { const a = []; for (const [k, c] of p) { const m = moKhoa(k); assert.ok(Object.keys(m).every((v) => v === "x"), "đa thức một biến x: " + k); a[m.x || 0] = c; } for (let i = 0; i < a.length; i++) if (!a[i]) a[i] = F(0); return a; };
const tuMangX = (a) => dt(a.map((c, e) => [e ? "x" + e : "", c]).filter(([, c]) => c.n));
const bacX = (a) => { let e = a.length - 1; while (e >= 0 && a[e].n === 0) e--; return e; };
const chiaX = (a0, b0) => {
  const b = b0.slice(0, bacX(b0) + 1), r = a0.slice(), q = []; const db = bacX(b); assert.ok(db >= 0, "chia cho đa thức 0");
  for (let e = bacX(r); e >= db; e = bacX(r)) { const c = div(r[e], b[db]), k = e - db; q[k] = c; for (let j = 0; j <= db; j++) r[j + k] = sub(r[j + k], mul(c, b[j])); }
  for (let i = 0; i < q.length; i++) if (!q[i]) q[i] = F(0); return { q, r };
};
const donKhoi = (a) => { const e = bacX(a); return a.slice(0, e + 1).map((c) => div(c, a[e])); };
const uclnX = (a, b) => { let u = a.slice(0, bacX(a) + 1), v = b.slice(0, bacX(b) + 1); while (bacX(v) >= 0) { const { r } = chiaX(u, v); u = v; v = r.slice(0, bacX(r) + 1); } return donKhoi(u); };
const nhanX = (a, b) => mangX(pMul(tuMangX(a), tuMangX(b)));
const bcnnX = (a, b) => donKhoi(chiaX(nhanX(a, b), uclnX(a, b)).q);
// phần số của một đa thức hệ số nguyên: ước chung lớn nhất của các hệ số (dấu theo hệ số bậc cao nhất)
const phanSo = (a) => { const e = bacX(a); a.forEach((c) => assert.equal(c.d, 1, "hệ số nguyên")); const g = a.reduce((s_, c) => gcd(s_, c.n), 0); return F(Math.sign(a[e].n) * g); };
const lcmN = (x, y) => (x / gcd(x, y)) * y;
// mẫu thức chung đơn giản nhất của các mẫu một biến: BCNN phần số nhân BCNN phần đa thức (đơn khởi)
const mtcX = (ds) => { const a = ds.map((d) => mangX(P(d))); const so_ = a.map((x) => Math.abs(phanSo(x).n)).reduce(lcmN, 1); return pMul(hang(F(so_)), tuMangX(a.map(donKhoi).reduce(bcnnX))); };
// mẫu thức chung đơn giản nhất của các đơn thức (6x²y, 9xy³): BCNN các hệ số, mỗi biến lấy số mũ cao nhất
const mtcDon = (ds) => { const m = ds.map((d) => { const p = P(d); assert.ok(laDon(p), "đơn thức: " + d); return [...p][0]; }); const he = m.map(([, c]) => { assert.equal(c.d, 1); return Math.abs(c.n); }).reduce(lcmN, 1); const mu = {}; m.forEach(([k]) => { const o = moKhoa(k); for (const v in o) mu[v] = Math.max(mu[v] || 0, o[v]); }); return dt([[khoaDon(mu), F(he)]]); };
// nghiệm hữu tỉ của đa thức một biến (thử ±p/q theo hệ số đầu và hệ số tự do)
const nghiemX = (p) => {
  const a = mangX(p), e = bacX(a); if (e <= 0) return [];
  const L = a.reduce((s_, c) => lcmN(s_, c.d), 1), z = a.slice(0, e + 1).map((c) => (c.n * L) / c.d);
  const out = []; let k = 0; while (z[k] === 0) k++; if (k > 0) out.push(F(0));
  const uoc = (n) => { n = Math.abs(n); const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
  uoc(z[k]).forEach((pp) => uoc(z[e]).forEach((qq) => [1, -1].forEach((sg) => { const v = F(sg * pp, qq); if (giaTri(p, { x: v }).n === 0 && !out.some((w) => eq(w, v))) out.push(v); })));
  return out.sort(cmp);
};
// điều kiện xác định viết “x ≠ 5 và x ≠ −5”: đúng tập các giá trị làm mẫu bằng 0
const dkxdLa = (a, s) => { const v = s.split(/ và |, /).map((t) => { const m = /^x ≠ (\S+)$/.exec(t.trim()); assert.ok(m, "không đọc được điều kiện: " + s); return fr(m[1]); }).sort(cmp); const r = nghiemX(a.d); return v.length === r.length && v.every((x, i) => eq(x, r[i])); };
// phân thức đã rút gọn: tử và mẫu (một biến) không còn nhân tử chung; đơn thức hai biến: không chung biến, hệ số nguyên tố cùng nhau
const toiGian = (a) => {
  const bien = new Set([...a.n.keys(), ...a.d.keys()].flatMap((k) => Object.keys(moKhoa(k))));
  if ([...bien].every((v) => v === "x")) return bacX(uclnX(mangX(a.n), mangX(a.d))) === 0;
  assert.ok(laDon(a.n) && laDon(a.d), "chỉ xét đơn thức nhiều biến");
  const [[kn, cn]] = [...a.n], [[kd, cd]] = [...a.d], mn = moKhoa(kn), md = moKhoa(kd);
  return !Object.keys(mn).some((v) => md[v]) && gcd(cn.n * cd.d, cd.n * cn.d) === 1;
};
// phương trình một ẩn x: hiệu hai vế có mẫu là hằng số, tử có bậc 1; trả về nghiệm (lỗi nếu không phải phương trình đưa được về ax + b = 0)
const hieuPT = (s) => { const v = String(s).split(" = "); assert.equal(v.length, 2, "phương trình có hai vế: " + s); return fSub(PT(v[0]), PT(v[1])); };
const giaiPT = (s) => {
  const h = hieuPT(s); assert.ok([...h.d.keys()].every((k) => k === ""), "mẫu còn chứa ẩn: " + s);
  const keys = [...h.n.keys()]; assert.ok(keys.every((k) => k === "" || k === "x1") && keys.includes("x1"), "không đưa được về dạng ax + b = 0: " + s);
  return div(neg(heSo(h.n, "")), heSo(h.n, "x1"));
};
const thuGiai = (s) => { try { return giaiPT(s); } catch (e) { return null; } };
// phương trình bậc nhất một ẩn như sách: vế phải là 0, vế trái là đa thức bậc 1 của x (hệ số của x khác 0), không có ẩn ở mẫu
const laBacNhat = (s) => { const v = s.split(" = "); if (v.length !== 2 || v[1] !== "0") return false; let a; try { a = PT(v[0]); } catch (e) { return false; } return [...a.d.keys()].every((k) => k === "") && a.n.size > 0 && bac(a.n) === 1 && heSo(a.n, "x1").n !== 0; };
// lựa chọn (và chỉ lựa chọn đó) bằng phân thức a
const lcPT = (q, a) => motLuaChon(q, (o) => { try { return fEq(PT(o), a); } catch (e) { return false; } });
const lcRG = (q, a) => { const o = lcPT(q, a); assert.ok(toiGian(PT(o)), "đáp án là phân thức đã rút gọn: " + o); return o; };
// số đo trong đề: “AB = 8 cm” → { AB: 8 } (khoá xếp theo chữ cái để AB và BA là một)
const khoaCanh = (s) => s.match(/[A-Z]′?/g).sort().join("");
const canhDe = (s) => { const o = {}; for (const m of String(s).matchAll(/\b([A-Z]′?[A-Z]′?) = (\d+(?:,\d+)?) (?:cm|m)\b/g)) o[khoaCanh(m[1])] = fr(m[2]); return o; };
const soDe = (s, re) => { const m = re.exec(s); assert.ok(m, "đề thiếu " + re); return fr(m[1]); };
// căn bậc hai đúng của số hữu tỉ (tử, mẫu là số chính phương)
const canDung = (v) => { const a = Math.round(Math.sqrt(v.n)), b = Math.round(Math.sqrt(v.d)); assert.ok(v.n >= 0 && a * a === v.n && b * b === v.d, "căn không đúng: " + str(v)); return F(a, b); };
const binh = (v) => mul(v, v);
/* ---------- tam giác đồng dạng: “ΔABC ∽ ΔDEF” cho các cặp đỉnh tương ứng theo thứ tự viết ---------- */
const dinh = (s) => s.match(/[A-Z]′?/g);
const tuongUng = (s) => { const m = /Δ([A-Z′]+) ∽ Δ([A-Z′]+)/.exec(s); assert.ok(m, "không đọc được kí hiệu đồng dạng: " + s); const a = dinh(m[1]), b = dinh(m[2]); assert.equal(a.length, 3); return { a, b, map: Object.fromEntries(a.map((x, i) => [x, b[i]])) }; };
// tỉ số “XY/UV”: XY là cạnh của tam giác thứ nhất, UV là cạnh tương ứng của tam giác thứ hai (hay ngược lại)
const tiSoDung = (T, r) => { const [tu, mau] = r.split("/").map(dinh), anh = (c) => c.map((x) => T.map[x]).sort().join(""), nguoc = Object.fromEntries(Object.entries(T.map).map(([k, v]) => [v, k]));
  if (tu.every((x) => T.a.includes(x)) && mau.every((x) => T.b.includes(x))) return { dung: anh(tu) === mau.slice().sort().join(""), tu: "a" };
  if (tu.every((x) => T.b.includes(x)) && mau.every((x) => T.a.includes(x))) return { dung: tu.map((x) => nguoc[x]).sort().join("") === mau.slice().sort().join(""), tu: "b" };
  return { dung: false, tu: "?" }; };
const tiLeDung = (T, s) => { const [r1, r2] = s.split(" = "), a = tiSoDung(T, r1), b = tiSoDung(T, r2); return a.dung && b.dung && a.tu === b.tu; };
// “góc DEF = góc ABC”: đỉnh của hai góc là hai đỉnh tương ứng, mỗi góc là góc của một trong hai tam giác
const gocDung = (T, s) => { const m = /^góc ([A-Z′]+) = góc ([A-Z′]+)$/.exec(s); assert.ok(m, "không đọc được hai góc: " + s); const g1 = dinh(m[1]), g2 = dinh(m[2]); const la = (g, t) => g.length === 3 ? g.every((x) => t.includes(x)) : t.includes(g[0]); const d1 = g1.length === 3 ? g1[1] : g1[0], d2 = g2.length === 3 ? g2[1] : g2[0];
  if (la(g1, T.a) && la(g2, T.b)) return T.map[d1] === d2; if (la(g1, T.b) && la(g2, T.a)) return T.map[d2] === d1; return false; };
// đồng dạng theo toạ độ: “ΔPQR ∽ ΔUVW” đúng khi ba tỉ số cạnh tương ứng bằng nhau
const dongDangTD = (X, s) => { const T = tuongUng(s), d = (u, v) => dist(X[u], X[v]); const k = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => d(T.b[i], T.b[j]) / d(T.a[i], T.a[j])); return Math.abs(k[0] - k[1]) < 1e-9 && Math.abs(k[1] - k[2]) < 1e-9; };
// đồng dạng theo độ dài ba cạnh ghi trong đề
const dongDangCanh = (C, s) => { const T = tuongUng(s), k = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => div(C[khoaCanh(T.b[i] + T.b[j])], C[khoaCanh(T.a[i] + T.a[j])])); return eq(k[0], k[1]) && eq(k[1], k[2]); };
// góc của tam giác theo ba cạnh (định lí côsin chỉ dùng trong script để đo, không có trong đề)
const gocCanh = (C, g) => { const [X, O, Y] = dinh(g), a = toNum(C[khoaCanh(O + X)]), b = toNum(C[khoaCanh(O + Y)]), c = toNum(C[khoaCanh(X + Y)]); return Math.acos((a * a + b * b - c * c) / (2 * a * b)) / RAD; };
/* ---------- hình ----------
   Điểm: chấm tròn nhỏ (r ≤ 4, tô ink) và chữ đậm một chữ cái in hoa cạnh chấm. Đường thẳng, tia, đoạn thẳng: nét line rộng 2 (không
   đứt). Tên tia, tên đường thẳng: chữ nghiêng (x, y′, a, d…) ngay sau đầu nét. Số đo góc: chữ “52°” trong góc, có cung ở đỉnh; số thứ tự
   góc (1, 2, 3, 4) hoặc dấu “?” trong góc, cạnh đỉnh. Kí hiệu: góc vuông (đường gấp khúc ba điểm), vạch ngắn cắt đoạn thẳng ở giữa
   (đoạn thẳng bằng nhau), cung ở đỉnh (góc bằng nhau), mũi tên nhỏ trên đường thẳng (hai đường thẳng song song). */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill || "none", w: +(a["stroke-width"] || 1) }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], b: a["font-weight"] === "700", i: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "none" }; });
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: nums(a.points), stroke: a.stroke || "", w: +(a["stroke-width"] || 1) }; });
const arcs = (svg) => [...svg.matchAll(/<path d="M ([\d.-]+)[ ,]([\d.-]+) A ([\d.]+) ([\d.]+) 0 ([01]) ([01]) ([\d.-]+)[ ,]([\d.-]+)" fill="none"[^>]*>/g)].map((m) => { const v = m.slice(1).map(Number); return { s: [v[0], v[1]], r: v[2], e: [v[6], v[7]] }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans, chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
const RAD = Math.PI / 180;
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const huong = (O, P) => (Math.atan2(-(P[1] - O[1]), P[0] - O[0]) / RAD + 360) % 360; // hướng từ O tới P (độ, ngược chiều kim đồng hồ)
const lech = (a, b) => (((a - b) % 360) + 360) % 360;
const goc = (o, a, b) => Math.acos(Math.max(-1, Math.min(1, dot(subv(a, o), subv(b, o)) / (dist(a, o) * dist(b, o))))) / RAD; // số đo góc aob (độ)
const dDoan = (p, a, b) => { const ab = subv(b, a), t = Math.max(0, Math.min(1, dot(subv(p, a), ab) / dot(ab, ab))); return dist(p, [a[0] + t * ab[0], a[1] + t * ab[1]]); };
const dThang = (p, a, b) => Math.abs(cross(subv(b, a), subv(p, a))) / dist(a, b);
const net = (svg) => lines(svg).filter((l) => l.w >= 2 && !l.dash);
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// đọc hình: điểm có nhãn (chữ đậm cạnh chấm), đầu tia có nhãn (chữ nghiêng cạnh đầu một nét), nét vẽ
function docHinh(svg, ten) {
  const L = net(svg), ch = circles(svg).filter((c) => c.r <= 4 && c.fill === "ink"), T = texts(svg), o = {};
  T.filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => {
    const c = tamChu(t), p = ch.slice().sort((u, v) => dist(u.c, c) - dist(v.c, c))[0];
    assert.ok(p && dist(p.c, c) < 38, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c;
  });
  const dau = []; L.forEach((l) => dau.push(l.a, l.b));
  T.filter((t) => t.i && /^[a-z]′?$/.test(t.t)).forEach((t) => {
    const c = tamChu(t), p = dau.slice().sort((u, v) => dist(u, c) - dist(v, c))[0];
    assert.ok(p && dist(p, c) < 24, ten + ": tên " + t.t + " phải ở ngay sau đầu một nét");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p;
  });
  assert.equal(new Set(Object.values(o).map(String)).size, Object.keys(o).length, ten + ": mỗi điểm một nhãn");
  // P, Q cùng nằm trên một nét vẽ
  const coNet = (P, Q) => L.some((l) => dDoan(P, l.a, l.b) < 0.8 && dDoan(Q, l.a, l.b) < 0.8);
  // các tia gốc O (theo các nét đi qua O): hướng và tên (nhãn gần O nhất nằm trên tia đó)
  const tiaTai = (O) => {
    const H = [];
    L.forEach((l) => { if (dDoan(O, l.a, l.b) < 0.8) [l.a, l.b].forEach((E) => { if (dist(E, O) > 3) { const h = huong(O, E); if (!H.some((x) => Math.min(lech(x, h), lech(h, x)) < 0.5)) H.push(h); } }); });
    return H.sort((a, b) => a - b).map((h) => {
      const tren = Object.keys(o).filter((k) => dist(o[k], O) > 3 && Math.min(lech(huong(O, o[k]), h), lech(h, huong(O, o[k]))) < 0.6 && coNet(O, o[k])).sort((a, b) => dist(o[a], O) - dist(o[b], O));
      return { h, ten: tren[0] || null };
    });
  };
  // góc gọi theo ba nhãn ("xOy", "x′Oy", "ABC"): kiểm tra hai cạnh có vẽ, trả về số đo đo trên hình
  const tachTen = (s) => s.match(/[A-Za-z]′?/g);
  const gocTen = (s) => {
    const [X, O, Y] = tachTen(s); assert.ok(o[X] && o[O] && o[Y], ten + ": thiếu nhãn của góc " + s);
    assert.ok(coNet(o[O], o[X]) && coNet(o[O], o[Y]), ten + ": góc " + s + " không có đủ hai cạnh trên hình");
    return goc(o[O], o[X], o[Y]);
  };
  return { o, L, T, coNet, tiaTai, gocTen, tachTen };
}
// kí hiệu đoạn thẳng bằng nhau: số vạch ngắn cắt ngang đoạn thẳng PQ ở gần trung điểm
const vachTren = (svg, P, Q) => lines(svg).filter((l) => l.w === 1.5 && dist(l.a, l.b) < 16 && Math.abs(dot(subv(l.b, l.a), subv(Q, P))) < 0.03 * dist(l.a, l.b) * dist(P, Q) && dDoan([(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], P, Q) < 0.8 && dist([(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]) < 12).length;
// kí hiệu góc bằng nhau: số cung tâm ở đỉnh O nằm giữa hai cạnh OX, OY
const cungTai = (svg, O, X, Y) => arcs(svg).filter((a) => Math.abs(dist(a.s, O) - a.r) < 1 && Math.abs(dist(a.e, O) - a.r) < 1 && [a.s, a.e].every((p) => { const g = goc(O, X, p) + goc(O, p, Y); return Math.abs(g - goc(O, X, Y)) < 0.8; }) && Math.min(goc(O, X, a.s), goc(O, Y, a.s)) < 0.8 && Math.min(goc(O, X, a.e), goc(O, Y, a.e)) < 0.8).length;
// kí hiệu góc vuông (đường gấp khúc ba điểm sát đỉnh): đỉnh O, góc XOY phải vuông
const coVuong = (svg, O, X, Y) => polylines(svg).filter((p) => p.p.length === 6).some((p) => { const a = [p.p[0], p.p[1]], m = [p.p[2], p.p[3]], b = [p.p[4], p.p[5]]; return [[a, b], [b, a]].some(([u, v]) => dDoan(u, O, X) < 0.8 && dDoan(v, O, Y) < 0.8 && dist(u, O) < 16 && dist(v, O) < 16 && Math.abs(dist(m, O) - Math.hypot(dist(u, O), dist(v, O))) < 0.8); }) && Math.abs(goc(O, X, Y) - 90) < 0.5;
// độ dài ghi trong hình (“6 cm”, “4,5 cm”, chữ thường cỡ 14): gắn với đoạn thẳng có vẽ (giữa hai điểm có nhãn) có trung điểm gần chữ
// nhất; trả về [{ P, Q, v, px, t }]. Các độ dài ghi trong một hình tỉ lệ với độ dài vẽ (sai lệch dưới 1 %).
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const doDai = (svg, H, ten) => {
  const ds = Object.keys(H.o).filter((k) => /^[A-Z]/.test(k)), cap = [];
  ds.forEach((P_, i) => ds.slice(i + 1).forEach((Q) => { if (H.coNet(H.o[P_], H.o[Q])) cap.push([P_, Q]); }));
  const out = H.T.filter((t) => !t.b && /^\d+(?:,\d+)? (?:cm|m|dm)$/.test(t.t)).map((t) => {
    const c = tamChu(t), k = cap.slice().sort((u, v) => dist(c, mid(H.o[u[0]], H.o[u[1]])) - dist(c, mid(H.o[v[0]], H.o[v[1]])))[0];
    assert.ok(k && dist(c, mid(H.o[k[0]], H.o[k[1]])) < 40, ten + ": độ dài " + t.t + " không đứng cạnh đoạn thẳng nào");
    return { P: k[0], Q: k[1], v: toNum(fr(t.t.replace(/ \D+$/, ""))), px: dist(H.o[k[0]], H.o[k[1]]), t: t.t };
  });
  if (out.length) { const k = out[0].px / out[0].v; out.forEach((d) => assert.ok(Math.abs(d.px / d.v - k) <= 0.01 * k, `${ten}: ${d.P}${d.Q} = ${d.t} không đúng tỉ lệ (vẽ ${d.px.toFixed(1)}, cần ${(d.v * k).toFixed(1)})`)); }
  return out;
};
const daiGhi = (D, ten) => (s) => { const d = D.find((x) => [x.P + x.Q, x.Q + x.P].includes(s)); assert.ok(d, ten + ": hình không ghi độ dài " + s); return d.v; };
// mũi tên đánh dấu song song trên đoạn PQ (polyline ba điểm, điểm giữa nằm trên đoạn)
const coMui = (svg, P_, Q) => polylines(svg).filter((p) => p.p.length === 6).some((p) => dDoan([p.p[2], p.p[3]], P_, Q) < 1.5);
const songSongDoan = (A, B, C, D) => Math.abs(cross(subv(B, A), subv(D, C))) <= 2e-3 * dist(A, B) * dist(C, D);
// hai đoạn thẳng AB, CD song song: vẽ song song và có mũi tên trên cả hai đoạn
const ssKH = (svg, H, s1, s2, ten) => { const [A, B] = H.tachTen(s1), [C, D] = H.tachTen(s2); assert.ok(songSongDoan(H.o[A], H.o[B], H.o[C], H.o[D]), ten + ": " + s1 + " không song song với " + s2); assert.ok(coMui(svg, H.o[A], H.o[B]) && coMui(svg, H.o[C], H.o[D]), ten + ": thiếu kí hiệu song song trên " + s1 + ", " + s2); };
const doanH = (H, s) => { const [A, B] = H.tachTen(s); assert.ok(H.o[A] && H.o[B] && H.coNet(H.o[A], H.o[B]), "hình không có đoạn " + s); return dist(H.o[A], H.o[B]); };
const bangNhau = (x, y) => Math.abs(x - y) <= 0.005 * Math.max(x, y);
// điểm M nằm trên đoạn AB (cách đoạn dưới 0,8 px) và là trung điểm của AB
const tren = (H, M, s) => { const [A, B] = H.tachTen(s); return dDoan(H.o[M], H.o[A], H.o[B]) < 0.8; };
const trungDiem = (H, M, s) => { const [A, B] = H.tachTen(s); return tren(H, M, s) && bangNhau(dist(H.o[A], H.o[M]), dist(H.o[M], H.o[B])); };

/* ---------- lựa chọn ---------- */
// đúng một lựa chọn thoả f (hàm nhận chữ của lựa chọn); trả về lựa chọn đó
const motLuaChon = (q, f) => { const m = q.o.filter((o) => { try { return f(o); } catch (e) { return false; } }); assert.equal(m.length, 1, "cần đúng một lựa chọn thoả: " + JSON.stringify(m) + " trong " + JSON.stringify(q.o)); return m[0]; };
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1); };
// chuỗi « … » trong gợi ý của câu tự luận: mọi đẳng thức đều đúng (phân thức hay số)
const goiYDung = (q) => [...q.x.matchAll(/«([^»]+)»/g)].forEach((m) => assert.ok(ptDung(m[1].replace(/^[A-Z] = /, "")), "gợi ý: đẳng thức sai «" + m[1] + "»"));
const hinhDaDoc = new Set();
const doc = (q) => { assert.ok(q.svg, "câu cần hình"); hinhDaDoc.add(q.svg); return q.svg; };
// toạ độ tam giác thường (không cân, không vuông) để thử khẳng định về cặp tam giác đồng dạng
const TG = { A: [0, 0], B: [7, 0], C: [2.2, 4.9] };
// hình luôn đồng dạng với nhau (Bài 37): hai hình vuông, hai hình tròn, hai tam giác đều; các cặp hình khác không luôn đồng dạng
const LUON_DD = ["Hai hình vuông bất kì", "Hai đường tròn bất kì", "Hai tam giác đều bất kì"], KHONG_LUON = ["Hai hình chữ nhật bất kì", "Hai hình thoi bất kì", "Hai hình thoi có cạnh bằng nhau", "Hai tam giác cân bất kì", "Hai tam giác vuông bất kì"];
// trường hợp đồng dạng theo dữ kiện của đề
const TRUONG_HOP = { ccc: "c.c.c", cgc: "c.g.c", gg: "g.g" };
/* câu dùng để tự thử bộ dò lộ đáp án: lời giải câu khác có “= 38”, “bằng 3,5”, “là 5/4”, cả hai vế một cặp nối; không bắt hệ số, thừa số */
const TU_THU = { khac: "Phương trình 7 − 2x = 0 có hệ số", lo: [
  ["Hai điểm A và B nằm ở hai bên bờ một hồ nước", "Tính được AB = 38 m.", ["38"]],
  ["Điểm D thuộc cạnh AB với AD = 3 cm", "Độ dài cần tìm bằng 3,5 cm.", ["3,5"]],
  ["Rút gọn biểu thức Q = (x² − 1)/(x² + 3x)", "Giá trị của biểu thức là 5/4.", ["5/4"]],
  ["Nối mỗi phân thức ở cột trái", "Ta có (2x + 6)/(x² + 3x) = 2/x.", ["(2x + 6)/(x² + 3x) → 2/x"]],
  ["Hai điểm A và B nằm ở hai bên bờ một hồ nước", "Nhân hai vế với 38x − 1.", []]] };
const CHECKS = [
  /* Phân thức đại số */
  { has: "Biểu thức nào dưới đây không phải là phân thức đại số?", right: (q) => motLuaChon(q, (o) => { try { PT(o); return (o.match(/\//g) || []).length > 1; } catch (e) { return true; } }) },
  { has: "Cho phân thức P = (x + 2)/(x² − 25). Mỗi ý sau đúng hay sai?", right: (q) => { const P_ = PT(xs(q, /P = (.+)\. Mỗi ý/)[0]); return q.o.map((s) => { let m;
    if ((m = /^Điều kiện xác định của P là (.+)$/.exec(s))) return dkxdLa(P_, m[1]);
    if ((m = /^P xác định tại x = (\S+)$/.exec(s))) return xacDinh(P_, m[1]);
    if ((m = /^Giá trị của P tại x = (\S+) là (\S+)$/.exec(s))) return eq(fVal(P_, m[1]), fr(m[2]));
    throw new Error("ý lạ: " + s); }); } },
  { has: "Mẫu thức của phân thức (4x − 9)/(x² + 2x) là", right: (q) => { const [t, m] = xs(q, /phân thức \((.+)\)\/\((.+)\) là$/); assert.ok(q.o.some((o) => pEq(P(o), P(t))), "có lựa chọn là tử thức"); return motLuaChon(q, (o) => pEq(P(o), P(m))); } },
  { has: "Phân thức nào dưới đây bằng phân thức (x + 3)/(x − 2)?", right: (q) => lcPT(q, PT(xs(q, /bằng phân thức (.+)\?$/)[0])) },
  { has: "Điều kiện xác định của phân thức (3x + 2)/(x − 8) là", right: (q) => motLuaChon(q, (o) => dkxdLa(PT(xs(q, /phân thức (.+) là$/)[0]), o)) },
  { has: "Tính giá trị của phân thức (2x + 7)/(x − 4) tại x = 5.", right: (q) => { const [s, x] = xs(q, /phân thức (.+) tại x = (\S+)\.$/); return fVal(PT(s), x); } },
  { has: "Hai phân thức (x − 1)/4 và (3x − 3)/12 bằng nhau vì", right: (q) => { const [a, b] = xs(q, /phân thức (.+) và (.+) bằng nhau/).map(PT); assert.ok(fEq(a, b), "hai phân thức bằng nhau");
    return motLuaChon(q, (o) => { const [l, r] = o.split(" = "); return pEq(P(l), P(r)) && pEq(P(l), pMul(a.n, b.d)); }); } },
  { has: "Đa thức A thoả mãn A/(x − 5) = (x² + 5x)/(x² − 25) là", right: (q) => { const [m, v] = xs(q, /A\/\((.+)\) = (.+) là$/); return motLuaChon(q, (o) => fEq(fDiv(PS(P(o)), PS(P(m))), PT(v))); } },
  { has: "Tìm giá trị của x để phân thức (2x − 14)/(x + 3) có giá trị bằng 0.", right: (q) => { const a = PT(xs(q, /phân thức (.+) có giá trị bằng 0/)[0]), r = nghiemX(a.n).filter((x) => xacDinh(a, x)); assert.equal(r.length, 1, "đúng một giá trị"); return r[0]; } },
  { has: "Bạn Linh đọc một cuốn truyện dày 240 trang", right: (q) => { const N = fr(xs(q, /dày (\d+) trang/)[0]), mh = fDiv(PS(hang(N)), PT("x")); return q.o.map((s) => { let m;
    if ((m = /^Phân thức biểu thị số ngày Linh đọc hết cuốn truyện là (.+)$/.exec(s))) return fEq(PT(m[1]), mh);
    if ((m = /^Nếu mỗi ngày đọc (\d+) trang thì Linh đọc hết cuốn truyện trong (\d+) ngày$/.exec(s))) return eq(fVal(mh, m[1]), fr(m[2]));
    if ((m = /^Nếu mỗi ngày đọc thêm (\d+) trang thì số ngày đọc hết cuốn truyện là (.+)$/.exec(s))) return fEq(PT(m[2]), fDiv(PS(hang(N)), PT("x + " + m[1])));
    if ((m = /^Phân thức (.+) vẫn xác định khi x = (\S+)$/.exec(s))) return xacDinh(PT(m[1]), m[2]);
    throw new Error("ý lạ: " + s); }); } },
  /* Tính chất cơ bản của phân thức đại số */
  { has: "Theo tính chất cơ bản của phân thức, (x − 4)/(x + 1) = ((x − 4)(x + 6))/M với M là", right: (q) => { const [a, t] = xs(q, /phân thức, (.+) = \((.+)\)\/M với/); return motLuaChon(q, (o) => fEq(fDiv(PT(t), PT(o)), PT(a))); } },
  { has: "Quy đồng mẫu thức hai phân thức 1/(x² − 4) và 3/(x² + 2x). Mỗi ý sau đúng hay sai?", right: (q) => { const [a, b] = xs(q, /phân thức (.+) và (.+)\. Mỗi ý/), B = PT(b);
    const M = mtcX([a, b].map((s) => /\/\((.+)\)$/.exec(s)[1])); return q.o.map((s) => { let m;
      if ((m = /^Mẫu thức chung đơn giản nhất là (.+)$/.exec(s))) return pEq(P(m[1]), M);
      if ((m = /^Nhân tử phụ của (.+) là (.+)$/.exec(s))) return pEq(pMul(P(m[2]), P(m[1])), M);
      if ((m = /^Sau khi quy đồng, phân thức thứ hai trở thành \((.+)\)\/\((.+)\)$/.exec(s))) return pEq(P(m[2]), M) && fEq(PT("(" + m[1] + ")/(" + m[2] + ")"), B);
      throw new Error("ý lạ: " + s); }); } },
  { has: "Theo quy tắc đổi dấu, phân thức (x − 7)/(5 − x) bằng phân thức nào dưới đây?", right: (q) => lcPT(q, PT(xs(q, /phân thức (.+) bằng phân thức/)[0])) },
  { has: "Nối mỗi phân thức ở cột trái với phân thức rút gọn của nó ở cột phải.", right: (q) => q.l.map((l) => { const m = q.r.filter((r) => fEq(PT(r), PT(l))); assert.equal(m.length, 1, "đúng một ô bên phải bằng " + l); assert.ok(toiGian(PT(m[0])), "ô bên phải đã rút gọn: " + m[0]); return m[0]; }) },
  { has: "Rút gọn phân thức 12x³y/(18xy²) ta được", right: (q) => lcRG(q, PT(xs(q, /phân thức (.+) ta được/)[0])) },
  { has: "Mẫu thức chung đơn giản nhất của hai phân thức 5/(6x²y) và 7/(9xy³) là", right: (q) => { const [a, b] = xs(q, /phân thức \d+\/\((.+)\) và \d+\/\((.+)\) là/); return motLuaChon(q, (o) => pEq(P(o), mtcDon([a, b]))); } },
  { has: "nhân tử phụ của mẫu thức 2x là", right: (q) => { const [M] = xs(q, /mẫu thức chung (.+), nhân tử phụ/); const mm = mangX(P(M)), { q: th, r } = chiaX(mm, mangX(P("2x"))); assert.equal(bacX(r), -1, "chia hết"); return motLuaChon(q, (o) => pEq(P(o), tuMangX(th))); } },
  { has: "Rút gọn phân thức (x² − 9)/(x² + 3x) ta được", right: (q) => lcRG(q, PT(xs(q, /phân thức (.+) ta được/)[0])) },
  { has: "Rút gọn phân thức (5x − 15)/(x² − 6x + 9) ta được", right: (q) => lcRG(q, PT(xs(q, /phân thức (.+) ta được/)[0])) },
  { has: "Cho phân thức P = (x² − 8x + 16)/(x² − 16). Rút gọn P", right: (q) => { const [s, x] = xs(q, /P = (.+)\. Rút gọn P rồi tính giá trị của P tại x = (\S+)\./); assert.ok(q.x.includes("(x − 4)/(x + 4)") && fEq(PT("(x − 4)/(x + 4)"), PT(s)), "lời giải rút gọn đúng"); return fVal(PT(s), x); } },
  /* Phép cộng và phép trừ phân thức đại số */
  { has: "Kết quả của phép cộng (3x + 1)/(x − 2) + (x − 9)/(x − 2) là", right: (q) => lcPT(q, PT(xs(q, /phép cộng (.+) là$/)[0])) },
  { has: "Phân thức đối của phân thức (x − 3)/(x + 5) là", right: (q) => { const a = PT(xs(q, /phân thức (.+) là$/)[0]); return motLuaChon(q, (o) => fAdd(PT(o), a).n.size === 0); } },
  { has: "Kết quả của phép trừ (5x + 2)/(3xy) − (2x + 2)/(3xy) là", right: (q) => lcRG(q, PT(xs(q, /phép trừ (.+) là$/)[0])) },
  { has: "Bỏ dấu ngoặc trong biểu thức 2/x − (5/(x + 2) − 1/x) ta được", right: (q) => { const o = lcPT(q, PT(xs(q, /biểu thức (.+) ta được/)[0])); assert.ok(!/\(\d+\//.test(o), "đã bỏ dấu ngoặc"); return o; } },
  { has: "Rút gọn biểu thức A = x/(x − 3) − 9/(x² − 3x) rồi tính giá trị của A tại x = 5.", right: (q) => { const [s, x] = xs(q, /A = (.+) rồi tính giá trị của A tại x = (\S+)\. Viết/); assert.ok(fEq(PT("(x + 3)/x"), PT(s)), "lời giải rút gọn đúng"); return fVal(PT(s), x); } },
  { has: "Kết quả của phép tính 1/(x − 2) − 1/(x + 2) là", right: (q) => lcRG(q, PT(xs(q, /phép tính (.+) là$/)[0])) },
  { has: "Mỗi đẳng thức sau đúng hay sai (với các giá trị của x làm các phân thức xác định)?", right: (q) => q.o.map(ptDung) },
  { has: "Một xưởng in cần in 1 800 cuốn lịch.", right: (q) => { const [N, d, x] = [xs(q, /cần in (.+) cuốn lịch/)[0], xs(q, /nhiều hơn kế hoạch (\d+) cuốn/)[0], xs(q, /Với x = (\d+),/)[0]].map(fr);
    return fVal(fSub(fDiv(PS(hang(N)), PT("x")), fDiv(PS(hang(N)), PT("x + " + str(d)))), x); } },
  { has: "Rút gọn biểu thức P = 1/(x + 1) + 2/(x − 1) − 4/(x² − 1) ta được", right: (q) => lcRG(q, PT(xs(q, /P = (.+) ta được/)[0])) },
  { has: "Cho biểu thức T = (x + 2)/(x − 3) − (x − 2)/(x + 3). Sau khi rút gọn T", right: (q) => { const [s, x] = xs(q, /T = (.+)\. Sau khi rút gọn T, tính giá trị của T tại x = (\S+)\./); assert.ok(fEq(PT("10x/(x² − 9)"), PT(s)), "lời giải rút gọn đúng"); return fVal(PT(s), x); } },
  /* Phép nhân và phép chia phân thức đại số */
  { has: "Kết quả của phép nhân 3x/(x − 1) · (x − 1)/(6x²) là", right: (q) => lcRG(q, PT(xs(q, /phép nhân (.+) là$/)[0])) },
  { has: "Cho biểu thức P = (x² − 4x)/(x² − 4) · (x + 2)/(3x)", essay: (q) => { const P_ = PT(xs(q, /P = (.+) với x ≠/)[0]); goiYDung(q);
    assert.ok(q.rubric.some((r) => r.c.includes("P = (x − 4)/(3(x − 2))")) && fEq(PT("(x − 4)/(3(x − 2))"), P_), "thang chấm có kết quả rút gọn đúng");
    const x = xs(q, /Với x = (\S+), P bằng bao nhiêu\?/)[0]; assert.ok(xacDinh(P_, x), "x thoả mãn điều kiện"); assert.ok(q.rubric.some((r) => r.c.includes("P = 6/24 = 1/4")) && eq(fVal(P_, x), F(1, 4)), "thang chấm có giá trị đúng"); } },
  { has: "Phân thức nghịch đảo của phân thức (x + 2)/(x − 5) là", right: (q) => { const a = PT(xs(q, /phân thức (.+) là$/)[0]); return motLuaChon(q, (o) => fEq(fMul(PT(o), a), PS(mot()))); } },
  { has: "Mỗi ý sau về phép nhân, phép chia phân thức đúng hay sai", right: (q) => q.o.map((s) => { const m = /^Phân thức nghịch đảo của (.+) là (.+)$/.exec(s); return m ? fEq(fMul(PT(m[1]), PT(m[2])), PS(mot())) : ptDung(s); }) },
  { has: "Kết quả của phép chia (x + 1)/x : (x + 1)/x² là", right: (q) => lcPT(q, PT(xs(q, /phép chia (.+) là$/)[0])) },
  { has: "Rút gọn biểu thức Q = (x² − 1)/(x² + 3x) : (x − 1)/(x + 3)", right: (q) => { const [s, x] = xs(q, /Q = (.+) rồi tính giá trị của Q tại x = (\S+)\./); assert.ok(fEq(PT("(x + 1)/x"), PT(s)), "lời giải rút gọn đúng"); return fVal(PT(s), x); } },
  { has: "Cho P = 5x/(x + 3) · (x + 3)/x với x ≠ 0 và x ≠ −3. Tính giá trị của P.", right: (q) => { const a = PT(xs(q, /P = (.+) với x ≠/)[0]), v = fVal(a, "7"); assert.ok(fEq(a, PS(hang(v))), "P là hằng số"); return v; } },
  { has: "Cho M = (2x + 6)/(x − 5) · (x² − 25)/(x² + 3x). Rút gọn M", right: (q) => { const [s, x] = xs(q, /M = (.+)\. Rút gọn M rồi tính giá trị của M tại x = (\S+)\./); assert.ok(fEq(PT("2(x + 5)/x"), PT(s)), "lời giải rút gọn đúng"); return fVal(PT(s), x); } },
  { has: "Rút gọn biểu thức (x² + 2x + 1)/(x − 3) : (x + 1)/(x² − 9) ta được", right: (q) => lcPT(q, PT(xs(q, /biểu thức (.+) ta được/)[0])) },
  { has: "Phân thức Q thoả mãn Q · (x − 2)/(x + 3) = (x² − 4)/(x² + 3x) là", right: (q) => { const [a, b] = xs(q, /Q · (.+) = (.+) là$/).map(PT); return lcRG(q, fDiv(b, a)); } },
  { has: "Một bể chứa được 1 500 lít nước.", right: (q) => { const V = fr(xs(q, /chứa được (.+) lít nước/)[0]), d = fr(xs(q, /nhiều hơn vòi A (\d+) lít/)[0]);
    const tA = fDiv(PS(hang(V)), PT("x")), tB = fDiv(PS(hang(V)), PT("x + " + str(d))); return q.o.map((s) => { let m;
      if ((m = /^Thời gian vòi A chảy đầy bể \(khi bể chưa có nước\) là (.+) phút$/.exec(s))) return fEq(PT(m[1]), tA);
      if ((m = /^Tỉ số giữa thời gian vòi A và thời gian vòi B chảy đầy bể là (.+)$/.exec(s))) return fEq(PT(m[1]), fDiv(tA, tB));
      if ((m = /^Với x = (\d+), vòi B chảy đầy bể trong (\d+) phút$/.exec(s))) return eq(fVal(tB, m[1]), fr(m[2]));
      if ((m = /^Với x = (\d+), thời gian vòi A chảy đầy bể gấp (\S+) lần thời gian vòi B$/.exec(s))) return eq(fVal(fDiv(tA, tB), m[1]), fr(m[2]));
      throw new Error("ý lạ: " + s); }); } },
  /* Phương trình bậc nhất một ẩn */
  { has: "Trong các phương trình sau, đâu là phương trình bậc nhất một ẩn?", right: (q) => motLuaChon(q, laBacNhat) },
  { has: "x = −3 là nghiệm của phương trình nào dưới đây?", right: (q) => { const x = fr(xs(q, /^x = (\S+) là nghiệm/)[0]); return motLuaChon(q, (o) => hieuPT(o).n.size === 0 || giaTri(hieuPT(o).n, { x }).n === 0); } },
  { has: "Giải phương trình 3x + 15 = 0.", right: (q) => { const s = xs(q, /phương trình (.+)\.$/)[0]; assert.ok(laBacNhat(s)); return giaiPT(s); } },
  { has: "Phương trình 7 − 2x = 0 có hệ số của x và hạng tử tự do lần lượt là", right: (q) => { const a = P(xs(q, /Phương trình (.+) = 0 có/)[0]); return motLuaChon(q, (o) => { const [u, v] = o.split(" và ").map(fr); return eq(u, heSo(a, "x1")) && eq(v, heSo(a, "")); }); } },
  { has: "Giải phương trình 2(x + 5) − 3 = 4x − 5.", right: (q) => giaiPT(xs(q, /phương trình (.+)\.$/)[0]) },
  { has: "Sắp xếp các bước giải phương trình 5x − (x − 3) = 2x + 11 theo đúng thứ tự.", right: (q) => { const goc_ = xs(q, /phương trình (.+) theo đúng/)[0], x = giaiPT(goc_);
    q.o.forEach((s) => assert.ok(eq(giaiPT(s), x), "bước " + s + " có cùng nghiệm"));
    // mỗi bước dùng kết quả bước trước: bỏ ngoặc (hiệu hai vế như cũ), chuyển vế (hiệu hai vế như cũ), thu gọn, chia hai vế
    const buoc = ["bỏ ngoặc", "chuyển vế", "thu gọn", "nghiệm"], la = (s) => (/\(/.test(s) ? -1 : /^x = /.test(s) ? 3 : /^\d+x = \d+$/.test(s) ? 2 : /^[^=]*x[^=]*= [^x]*$/.test(s) ? 1 : 0);
    const o = q.o.slice().sort((a, b) => la(a) - la(b)); assert.deepEqual(o.map(la), [0, 1, 2, 3], "đủ bốn bước " + buoc.join(", "));
    assert.ok(pEq(hieuPT(o[0]).n, hieuPT(goc_).n) && pEq(hieuPT(o[1]).n, hieuPT(o[0]).n), "bỏ ngoặc, chuyển vế không đổi hiệu hai vế"); return o; } },
  { has: "Cho phương trình 3(x − 2) = 5x + 2. Mỗi ý sau đúng hay sai?", right: (q) => { const goc_ = xs(q, /phương trình (.+)\. Mỗi ý/)[0], x = giaiPT(goc_); return q.o.map((s) => { let m;
    if ((m = /^Bỏ dấu ngoặc ta được (.+)$/.exec(s))) return !/\(/.test(m[1]) && pEq(hieuPT(m[1]).n, hieuPT(goc_).n);
    if ((m = /^Chuyển vế ta được (.+)$/.exec(s))) return /^[^=]*x[^=]*= [^x]*$/.test(m[1]) && pEq(hieuPT(m[1]).n, hieuPT(goc_).n);
    if ((m = /^Phương trình có nghiệm x = (\S+)$/.exec(s))) return eq(fr(m[1]), x);
    if ((m = /^Tập nghiệm của phương trình là S = \{(\S+)\}$/.exec(s))) return eq(fr(m[1]), x);
    throw new Error("ý lạ: " + s); }); } },
  { has: "Giải phương trình (x + 3)/2 − (x − 1)/5 = 5.", right: (q) => giaiPT(xs(q, /phương trình (.+)\.$/)[0]) },
  { has: "Giải phương trình (x − 1)/4 − (x + 2)/6 = 1.", right: (q) => giaiPT(xs(q, /phương trình (.+)\.$/)[0]) },
  { has: "Giải phương trình (2x + 3)(x − 1) − 2x² = 20.", right: (q) => giaiPT(xs(q, /phương trình (.+)\.$/)[0]) },
  /* Giải bài toán bằng cách lập phương trình: tìm nghiệm của bài toán bằng cách thử, rồi chọn phương trình có đúng nghiệm đó */
  { has: "Ba số tự nhiên liên tiếp có tổng bằng 174.", right: (q) => { const S = +xs(q, /tổng bằng (\d+)\./)[0]; let n_ = null; for (let x = 0; x <= S; x++) if (3 * x + 3 === S) n_ = x; assert.ok(n_ !== null);
    return motLuaChon(q, (o) => { const v = thuGiai(o); return v !== null && eq(v, F(n_)); }); } },
  { has: "Người ta cắt một sợi dây dài 58 cm thành hai đoạn", right: (q) => { const L = +xs(q, /dài (\d+) cm thành/)[0], d = +xs(q, /dài hơn đoạn kia (\d+) cm/)[0]; const x = (L - d) / 2; assert.ok(Number.isInteger(x) && x > 0);
    return motLuaChon(q, (o) => { const v = thuGiai(o); return v !== null && eq(v, F(x)); }); } },
  { has: "Giá sách thứ nhất có số sách gấp 4 lần số sách ở giá thứ hai.", right: (q) => { const k = 4, c = +xs(q, /chuyển (\d+) cuốn/)[0]; let x0 = null; for (let x = 1; x < 1000; x++) if (k * x - c === x + c) x0 = x; assert.ok(x0 !== null);
    return motLuaChon(q, (o) => { const v = thuGiai(o); return v !== null && eq(v, F(x0)); }); } },
  { has: "Tổng của hai số lẻ liên tiếp là 156. Tìm số lớn hơn.", right: (q) => { const S = +xs(q, /là (\d+)\. Tìm/)[0]; for (let x = 1; x < S; x += 2) if (x + x + 2 === S) return F(x + 2); throw new Error("không có hai số lẻ liên tiếp"); } },
  { has: "Bài toán: Một kho đang chứa 150 tấn gạo.", right: (q) => { const [a, n_, x_, b] = [/chứa (\d+) tấn/, /nhập thêm (\d+) tấn/, /xuất đi (\d+) tấn/, /kho chứa (\d+) tấn gạo\?/].map((re) => +xs(q, re)[0]);
    const t = (b - a) / (n_ - x_); assert.ok(Number.isInteger(t) && t > 0); return q.o.map((s) => { let m;
      if ((m = /^Điều kiện của ẩn là x ([<>]) 0$/.exec(s))) return m[1] === ">";
      if ((m = /^Sau x ngày, lượng gạo trong kho là (.+) \(tấn\)$/.exec(s))) return pEq(P(m[1]), P(`${a} + ${n_}x − ${x_}x`));
      if ((m = /^Phương trình lập được là (.+)$/.exec(s))) return pEq(hieuPT(m[1]).n, hieuPT(`${a} + ${n_ - x_}x = ${b}`).n);
      if ((m = /^Sau (\d+) ngày thì kho chứa (\d+) tấn gạo$/.exec(s))) return a + (n_ - x_) * +m[1] === +m[2];
      throw new Error("ý lạ: " + s); }); } },
  { has: "Hà đi xe đạp tới nhà bà ngoại với vận tốc 16 km/h.", right: (q) => { const [v1, v2, t] = [/vận tốc (\d+) km\/h\. Lúc về/, /với vận tốc (\d+) km\/h nên/, /hơn thời gian đi (\d+) phút/].map((re) => fr(xs(q, re)[0]));
    const x = giaiPT(`x/${str(v2)} − x/${str(v1)} = ${str(t)}/60`); assert.ok(x.n > 0); return x; } },
  { has: "Giải bài toán bằng cách lập phương trình: Một trang trại nuôi gà và thỏ", essay: (q) => { const [con, chan] = [/có (\d+) con/, /và (\d+) chân/].map((re) => +xs(q, re)[0]); goiYDung(q);
    let ga = null; for (let x = 0; x <= con; x++) if (2 * x + 4 * (con - x) === chan) ga = x; assert.ok(ga !== null);
    assert.ok(eq(giaiPT(`2x + 4(${con} − x) = ${chan}`), F(ga)), "phương trình của thang chấm có nghiệm đúng");
    assert.ok(q.rubric.some((r) => r.c.includes(`${ga} con gà và ${con - ga} con thỏ`)), "thang chấm kết luận đúng số gà, số thỏ"); } },
  { has: "Một số có hai chữ số, trong đó chữ số hàng đơn vị gấp 2 lần chữ số hàng chục.", right: (q) => { const d = +xs(q, /số ban đầu (\d+)\./)[0], r = []; for (let n_ = 10; n_ < 100; n_++) { const a = Math.floor(n_ / 10), b = n_ % 10; if (b === 2 * a && 10 * b + a - n_ === d) r.push(n_); } assert.equal(r.length, 1); return F(r[0]); } },
  { has: "Một đội công nhân dự định sửa xong một đoạn đường trong 15 ngày.", right: (q) => { const [T, d, s_] = [/trong (\d+) ngày\. Nhờ/, /dự định (\d+) m nên/, /sớm hơn (\d+) ngày/].map((re) => +xs(q, re)[0]); const x = giaiPT(`${T}x = ${T - s_}(x + ${d})`); return mul(F(T), x); } },
  { has: "Hai bạn An và Bình có tổng cộng 360 nghìn đồng.", right: (q) => { const [S, c] = [/tổng cộng (\d+) nghìn/, /đưa cho Bình (\d+) nghìn/].map((re) => +xs(q, re)[0]); const x = giaiPT(`${S} − x + ${c} = 2(x − ${c})`); assert.ok(x.n > c && x.n < S); return x; } },
  { has: "Cô Lan mua 3 kg táo và 2 kg lê hết 330 nghìn đồng.", right: (q) => { const [a, b, T, d] = [/mua (\d+) kg táo/, /và (\d+) kg lê/, /hết (\d+) nghìn/, /đắt hơn giá 1 kg lê (\d+) nghìn/].map((re) => +xs(q, re)[0]);
    const x = giaiPT(`${a}(x + ${d}) + ${b}x = ${T}`); assert.ok(x.n > 0 && x.d === 1); return x; } },
  /* Hai tam giác đồng dạng */
  { has: "Cho ΔABC ∽ ΔDEF với tỉ số đồng dạng 2/3. Mỗi ý sau đúng hay sai?", right: (q) => { const T = tuongUng(q.q), k = fr(xs(q, /tỉ số đồng dạng (\S+)\. Mỗi/)[0]); return q.o.map((s) => { let m;
    if ((m = /^AB\/DE = (\S+)$/.exec(s))) return eq(fr(m[1]), k);
    if ((m = /^ΔDEF ∽ ΔABC với tỉ số đồng dạng (\S+)$/.exec(s))) return eq(fr(m[1]), div(F(1), k));
    if ((m = /^Nếu AB = (\d+) cm thì DE = (\d+) cm$/.exec(s))) return eq(div(fr(m[1]), k), fr(m[2]));
    if (/^góc /.test(s)) return gocDung(T, s);
    throw new Error("ý lạ: " + s); }); } },
  { has: "Trong hình vẽ, MN // BC, AM = 6 cm, MB = 4 cm và BC = 15 cm.", right: (q) => { const svg = doc(q), H = docHinh(svg, "MN // BC"), D = doDai(svg, H, "MN // BC"), g = daiGhi(D, "MN // BC");
    ssKH(svg, H, "MN", "BC", "MN // BC"); assert.ok(tren(H, "M", "AB") && tren(H, "N", "AC"), "M thuộc AB, N thuộc AC");
    const C = canhDe(q.q); assert.ok(eq(F(g("AM")), C.AM) && eq(F(g("MB")), C.BM) && eq(F(g("BC")), C.BC), "số đo trong hình khớp đề bài");
    const k = div(C.AM, add(C.AM, C.BM)); assert.ok(Math.abs(doanH(H, "MN") / doanH(H, "BC") - toNum(k)) < 0.005, "MN vẽ đúng tỉ lệ"); return mul(C.BC, k); } },
  { has: "Cho tam giác DEF, điểm I thuộc cạnh DE, điểm K thuộc cạnh DF sao cho IK // EF.", right: (q) => { const X = { D: [0, 0], E: [6, 0], F: [1.5, 4.2] }; X.I = [X.E[0] * 0.4, 0]; X.K = [X.F[0] * 0.4, X.F[1] * 0.4];
    const r = ["DEF", "DFE", "EDF", "FED", "EFD", "FDE"].filter((t) => dongDangTD(X, "ΔDIK ∽ Δ" + t)); assert.equal(r.length, 1); return r[0]; } },
  { has: "Cho ΔABC ∽ ΔDEF. Biết AB = 8 cm, BC = 10 cm, CA = 12 cm và DE = 6 cm. Tính chu vi tam giác DEF (cm).", right: (q) => { const C = canhDe(q.q), k = div(C.DE, C.AB); return mul(add(add(C.AB, C.BC), C.AC), k); } },
  { has: "Cho ΔXYZ ∽ ΔABC. Khẳng định nào dưới đây đúng?", right: (q) => motLuaChon(q, (o) => tiLeDung(tuongUng(q.q), o)) },
  { has: "Cho ΔIKL ∽ ΔABC. Góc nào dưới đây bằng góc ABC?", right: (q) => motLuaChon(q, (o) => gocDung(tuongUng(q.q), o + " = góc ABC")) },
  { has: "Cho ΔABC ∽ ΔA′B′C′ với AB = 5 cm và A′B′ = 8 cm.", right: (q) => { const [a, b] = xs(q, /AB = (\d+) cm và A′B′ = (\d+) cm/).map(fr); return motLuaChon(q, (o) => eq(fr(o), div(a, b))); } },
  { has: "Cho ΔMNP ∽ ΔDEF với tỉ số đồng dạng 3/5 và ΔDEF ∽ ΔABC với tỉ số đồng dạng 10/3.", right: (q) => { const [k, m] = xs(q, /tỉ số đồng dạng (\S+) và ΔDEF ∽ ΔABC với tỉ số đồng dạng (\S+)\./).map(fr); return motLuaChon(q, (o) => eq(fr(o), mul(k, m))); } },
  { has: "Cho ΔABC ∽ ΔMNP. Chu vi tam giác ABC là 30 cm, chu vi tam giác MNP là 45 cm và MN = 33 cm.", right: (q) => { const [p1, p2, mn] = xs(q, /ABC là (\d+) cm, chu vi tam giác MNP là (\d+) cm và MN = (\d+) cm/).map(fr); return mul(mn, div(p1, p2)); } },
  { has: "Tam giác ABC có D nằm trên cạnh AB, E nằm trên cạnh AC sao cho DE // BC.", right: (q) => { const C = canhDe(q.q), k = div(C.AD, add(C.AD, C.BD));
    const X = Object.assign({}, TG); X.D = [X.B[0] * toNum(k), 0]; X.E = [X.C[0] * toNum(k), X.C[1] * toNum(k)]; return q.o.map((s) => { let m;
      if (/^ΔADE ∽ Δ/.test(s)) return dongDangTD(X, s);
      if ((m = /^Tỉ số đồng dạng của ΔADE với ΔABC là (\S+)$/.exec(s))) return eq(fr(m[1]), k);
      if ((m = /^BC = (\d+) cm$/.exec(s))) return eq(fr(m[1]), div(C.DE, k));
      if ((m = /^AE\/AC = (\S+)$/.exec(s))) return eq(fr(m[1]), k);
      throw new Error("ý lạ: " + s); }); } },
  /* Ba trường hợp đồng dạng của hai tam giác */
  { has: "Hai tam giác này đồng dạng theo trường hợp nào?", right: (q) => { const C = canhDe(q.q); assert.ok(dongDangCanh(C, "ΔABC ∽ ΔDEF"), "ba cạnh tỉ lệ"); return motLuaChon(q, (o) => o === TRUONG_HOP.ccc); } },
  { has: "Tam giác ABC có góc A = 50°, góc B = 70°; tam giác PQR có góc P = 50°, góc R = 60°.", right: (q) => { const g = {}; for (const m of q.q.matchAll(/góc ([A-Z]) = (\d+)°/g)) g[m[1]] = +m[2]; g.C = 180 - g.A - g.B; g.Q = 180 - g.P - g.R;
    return motLuaChon(q, (o) => { const m = /^ΔABC ∽ Δ([A-Z]{3})$/.exec(o); return !!m && [...m[1]].every((v, i) => g[v] === g["ABC"[i]]); }); } },
  { has: "Với hai tam giác RST và UVW, cặp điều kiện nào dưới đây bảo đảm hai tam giác đồng dạng?", right: (q) => motLuaChon(q, (o) => { const g = [...o.matchAll(/góc ([A-Z]) = góc ([A-Z])/g)]; return g.length === 2 && !/[A-Z]{2}/.test(o) && g.every((m) => "RST".indexOf(m[1]) === "UVW".indexOf(m[2])); }) },
  { has: "Tam giác ABC có AB = 4 cm, AC = 6 cm, góc A = 40°; tam giác MNP có MN = 14 cm, MP = 21 cm, góc M = 40°.", right: (q) => { const C = canhDe(q.q); assert.equal(xs(q, /góc A = (\d+)°/)[0], xs(q, /góc M = (\d+)°/)[0], "hai góc xen giữa bằng nhau"); const k = div(C.MN, C.AB); assert.ok(eq(div(C.MP, C.AC), k), "hai cặp cạnh tỉ lệ"); return k; } },
  { has: "Điểm D thuộc cạnh AB với AD = 3 cm, điểm E thuộc cạnh AC với AE = 2 cm.", right: (q) => { const C = canhDe(q.q), a = toNum(C.AB), b = toNum(C.AC), c = toNum(C.BC), cA = (a * a + b * b - c * c) / (2 * a * b);
    const X = { A: [0, 0], B: [a, 0], C: [b * cA, b * Math.sqrt(1 - cA * cA)] }; X.D = [toNum(C.AD), 0]; X.E = [X.C[0] * toNum(C.AE) / b, X.C[1] * toNum(C.AE) / b]; assert.ok(dongDangTD(X, "ΔADE ∽ ΔACB"), "ΔADE ∽ ΔACB");
    const v = div(mul(C.BC, C.AD), C.AC); assert.ok(Math.abs(dist(X.D, X.E) - toNum(v)) < 1e-9, "DE đo bằng toạ độ khớp"); return v; } },
  { has: "Tam giác ABC có các cạnh AB = 4 cm, BC = 6 cm, CA = 5 cm; tam giác MNP có MN = 10 cm, NP = 12 cm, PM = 8 cm.", right: (q) => { const C = canhDe(q.q); return q.o.map((s) => { let m;
    if (/^ΔABC ∽ Δ[A-Z]{3}$/.test(s)) return dongDangCanh(C, s);
    if ((m = /^Tỉ số đồng dạng của Δ([A-Z]{3}) với ΔABC là (\S+)$/.exec(s))) return dongDangCanh(C, "ΔABC ∽ Δ" + m[1]) && eq(div(C[khoaCanh(m[1].slice(0, 2))], C.AB), fr(m[2]));
    if ((m = /^góc ([A-Z]{3}) = góc ([A-Z]{3})$/.exec(s))) return Math.abs(gocCanh(C, m[1]) - gocCanh(C, m[2])) < 1e-9;
    throw new Error("ý lạ: " + s); }); } },
  { has: "Trong tam giác ABC, lấy D trên cạnh AB và E trên cạnh AC sao cho góc ADE = góc ACB.", right: (q) => { const C = canhDe(q.q), ab = div(mul(C.AE, C.AC), C.AD);
    // dựng hình với góc A = 50°: góc ADE phải bằng góc ACB
    const t = 50 * RAD, X = { A: [0, 0], B: [toNum(ab), 0], C: [toNum(C.AC) * Math.cos(t), toNum(C.AC) * Math.sin(t)] }; X.D = [toNum(C.AD), 0]; X.E = [X.C[0] * toNum(C.AE) / toNum(C.AC), X.C[1] * toNum(C.AE) / toNum(C.AC)];
    assert.ok(Math.abs(goc(X.D, X.A, X.E) - goc(X.C, X.A, X.B)) < 1e-9, "góc ADE = góc ACB"); return ab; } },
  { has: "Hai điểm A và B nằm ở hai bên bờ một hồ nước.", right: (q) => { const svg = doc(q), H = docHinh(svg, "hồ nước"), D = doDai(svg, H, "hồ nước"), g = daiGhi(D, "hồ nước");
    ssKH(svg, H, "CD", "AB", "hồ nước"); assert.ok(tren(H, "O", "AC") && tren(H, "O", "BD"), "O nằm giữa A và C, giữa B và D");
    const C = canhDe(q.q); assert.ok(eq(F(g("OA")), C.AO) && eq(F(g("OC")), C.CO) && eq(fr(String(g("CD")).replace(".", ",")), C.CD), "số đo trong hình khớp đề bài");
    const v = div(mul(C.CD, C.AO), C.CO); assert.ok(Math.abs(dist(H.o.A, H.o.B) / dist(H.o.C, H.o.D) - toNum(div(C.AO, C.CO))) < 0.01, "AB vẽ đúng tỉ lệ"); return v; } },
  { has: "Hình thang ABCD (AB // CD) có AB = 6 cm và CD = 15 cm.", right: (q) => { const C = canhDe(q.q), oc = div(mul(C.AO, C.CD), C.AB); return add(C.AO, oc); } },
  { has: "ABCD là hình bình hành với AB = 12 cm, đường chéo AC dài 39 cm.", right: (q) => { const ab = soDe(q.q, /AB = (\d+) cm/), ac = soDe(q.q, /đường chéo AC dài (\d+) cm/), am = div(ab, F(2)); return div(mul(ac, am), add(am, ab)); } },
  /* Định lí Pythagore và ứng dụng */
  { has: "Tam giác MNP vuông tại N. Đẳng thức nào dưới đây đúng?", right: (q) => { const X = { N: [0, 0], M: [3, 0], P: [0, 4] }; return motLuaChon(q, (o) => { const v = o.match(/[A-Z]{2}/g).map((s) => { const [u, w] = dinh(s); return dist(X[u], X[w]); }); return /²/.test(o) ? Math.abs(v[0] ** 2 - v[1] ** 2 - v[2] ** 2) < 1e-9 : Math.abs(v[0] - v[1] - v[2]) < 1e-9; }); } },
  { has: "Tam giác có ba cạnh với độ dài nào dưới đây là tam giác vuông?", right: (q) => motLuaChon(q, (o) => { const v = o.split(", ").map((s) => fr(s.replace(/ cm$/, ""))).sort(cmp); return eq(add(binh(v[0]), binh(v[1])), binh(v[2])); }) },
  { has: "Tam giác ABC vuông tại A có hai cạnh góc vuông dài 20 cm và 21 cm.", right: (q) => { const [a, b] = xs(q, /dài (\d+) cm và (\d+) cm/).map(fr); return canDung(add(binh(a), binh(b))); } },
  { has: "Tam giác DEF vuông tại D có EF = 37 cm và DE = 12 cm. Độ dài cạnh DF là", right: (q) => { const C = canhDe(q.q), v = canDung(sub(binh(C.EF), binh(C.DE))); return motLuaChon(q, (o) => eq(fr(o.replace(/ cm$/, "")), v)); } },
  { has: "Mỗi ý sau về cạnh của tam giác vuông đúng hay sai?", right: (q) => q.o.map((s) => { let m;
    if ((m = /^Tam giác có ba cạnh (\S+) cm, (\S+) cm, (\S+) cm là tam giác vuông$/.exec(s))) { const v = m.slice(1).map(fr).sort(cmp); return eq(add(binh(v[0]), binh(v[1])), binh(v[2])); }
    if ((m = /^Hình vuông cạnh (\S+) cm có đường chéo dài (\S+) cm$/.exec(s))) return eq(mul(F(2), binh(fr(m[1]))), binh(fr(m[2])));
    if ((m = /^Tam giác vuông có cạnh huyền (\S+) m và một cạnh góc vuông (\S+) m thì cạnh góc vuông còn lại dài (\S+) m$/.exec(s))) return eq(sub(binh(fr(m[1])), binh(fr(m[2]))), binh(fr(m[3])));
    throw new Error("ý lạ: " + s); }) },
  { has: "Một chiếc thang AC dài 5,2 m dựa vào một bức tường thẳng đứng", right: (q) => { const svg = doc(q), H = docHinh(svg, "thang"), D = doDai(svg, H, "thang"), g = daiGhi(D, "thang");
    assert.ok(coVuong(svg, H.o.B, H.o.A, H.o.C), "kí hiệu góc vuông ở B"); const ac = soDe(q.q, /thang AC dài (\S+) m/), bc = soDe(q.q, /chân tường B là (\S+) m/);
    assert.ok(eq(fr(String(g("AC")).replace(".", ",")), ac) && eq(F(g("BC")), bc), "số đo trong hình khớp đề bài"); return canDung(sub(binh(ac), binh(bc))); } },
  { has: "Một chiếc diều bay trên cao, dây diều căng thẳng dài 68 m.", right: (q) => { const [d, n_] = [/dài (\d+) m\. Điểm/, /cầm dây (\d+) m\./].map((re) => soDe(q.q, re)); return canDung(sub(binh(d), binh(n_))); } },
  { has: "Tam giác cân ABC có hai cạnh bên AB = AC = 65 cm và cạnh đáy BC = 66 cm.", right: (q) => { const [b, c] = xs(q, /AB = AC = (\d+) cm và cạnh đáy BC = (\d+) cm/).map(fr); return canDung(sub(binh(b), binh(div(c, F(2))))); } },
  { has: "Một tấm kính hình chữ nhật có chiều rộng 36 cm và đường chéo dài 85 cm.", right: (q) => { const [w, d] = xs(q, /chiều rộng (\d+) cm và đường chéo dài (\d+) cm/).map(fr); return mul(F(2), add(w, canDung(sub(binh(d), binh(w))))); } },
  { has: "Hai ô tô cùng xuất phát từ một ngã tư", right: (q) => { const [v1, v2, t] = [/vận tốc (\d+) km\/h, xe kia/, /vận tốc (\d+) km\/h\. Sau/, /Sau (\d+) giờ/].map((re) => soDe(q.q, re)); return canDung(add(binh(mul(v1, t)), binh(mul(v2, t)))); } },
  /* Các trường hợp đồng dạng của hai tam giác vuông */
  { has: "Biết thêm điều gì dưới đây thì kết luận được ΔABC ∽ ΔDEF?", right: (q) => { const T = tuongUng(q.q); return motLuaChon(q, (o) => /^góc ([A-Z]{3}) = góc ([A-Z]{3})$/.test(o) && gocDung(T, o) && !/BAC|EDF/.test(o)); } },
  { has: "Tam giác ABC vuông tại A có AB = 5 cm, AC = 7 cm; tam giác MNP vuông tại M có MN = 10 cm, MP = 14 cm.", right: (q) => { const C = canhDe(q.q); assert.ok(eq(div(C.MN, C.AB), div(C.MP, C.AC)), "hai cạnh góc vuông tỉ lệ"); assert.ok(!eq(C.MN, C.AB), "không bằng nhau"); return motLuaChon(q, (o) => o === "hai cạnh góc vuông tỉ lệ"); } },
  { has: "Tam giác ABC vuông tại A (AB ≠ AC) có đường cao AH.", right: (q) => { const X = { A: [0, 0], B: [3, 0], C: [0, 5] }, t = 25 / 34; X.H = [3 * t, 5 * (1 - t)]; assert.ok(Math.abs(dot(subv(X.H, X.A), subv(X.C, X.B))) < 1e-9, "H là chân đường cao"); return motLuaChon(q, (o) => dongDangTD(X, o)); } },
  { has: "Tam giác ABC vuông tại A có góc ABC = 35°; tam giác HIK vuông tại H có góc HKI = 55°.", right: (q) => { const b = +xs(q, /góc ABC = (\d+)°/)[0], f = +xs(q, /góc HKI = (\d+)°/)[0], g = { A: 90, B: b, C: 90 - b, H: 90, K: f, I: 90 - f };
    return motLuaChon(q, (o) => { const m = /^ΔABC ∽ Δ([A-Z]{3})$/.exec(o); return m ? [...m[1]].every((v, i) => g[v] === g["ABC"[i]]) : false; }); } },
  { has: "Cho ΔA′B′C′ ∽ ΔABC theo tỉ số đồng dạng 3/2. Gọi AH, A′H′ là hai đường cao", right: (q) => { const k = fr(xs(q, /tỉ số đồng dạng (\S+)\. Gọi AH/)[0]); return mul(soDe(q.q, /AH = (\S+) cm/), k); } },
  { has: "Tam giác ABC vuông tại A có đường cao AH, BH = 8 cm và CH = 32 cm (hình vẽ).", right: (q) => { const svg = doc(q), H = docHinh(svg, "đường cao"), D = doDai(svg, H, "đường cao"), g = daiGhi(D, "đường cao");
    assert.ok(coVuong(svg, H.o.A, H.o.B, H.o.C) && coVuong(svg, H.o.H, H.o.A, H.o.C), "kí hiệu góc vuông ở A và ở H"); assert.ok(tren(H, "H", "BC"), "H thuộc BC");
    const C = canhDe(q.q); assert.ok(eq(F(g("BH")), C.BH) && eq(F(g("CH")), C.CH), "số đo trong hình khớp đề bài"); return canDung(mul(C.BH, C.CH)); } },
  { has: "Tam giác ABC vuông tại A có AB = 24 cm, BC = 40 cm và đường cao AH. Tính độ dài BH (cm).", right: (q) => { const C = canhDe(q.q); return div(binh(C.AB), C.BC); } },
  { has: "Tam giác ABC vuông tại A có AB = 18 cm, AC = 24 cm, BC = 30 cm. Mỗi ý sau đúng hay sai?", right: (q) => { const C = canhDe(q.q), g2 = [C.AB, C.AC, C.BC].map(binh).sort(cmp); assert.ok(eq(add(g2[0], g2[1]), g2[2]), "ABC vuông");
    return q.o.map((s) => { const m = /^Tam giác ([A-Z]{3}) vuông tại ([A-Z]) có (.+) thì đồng dạng với tam giác ABC$/.exec(s); assert.ok(m, "ý lạ: " + s);
      // bình phương ba cạnh của tam giác vuông: hai cạnh cho trong ý, cạnh còn lại theo định lí Pythagore
      const v = {}; for (const t of m[3].matchAll(/([A-Z]{2}) = (?:([A-Z]{2}) = )?(\d+) cm/g)) { v[khoaCanh(t[1])] = binh(fr(t[3])); if (t[2]) v[khoaCanh(t[2])] = binh(fr(t[3])); }
      const R = m[2], [u, w] = dinh(m[1]).filter((x) => x !== R), h = khoaCanh(u + w), l1 = khoaCanh(R + u), l2 = khoaCanh(R + w);
      if (!v[h]) v[h] = add(v[l1], v[l2]); else if (!v[l1]) v[l1] = sub(v[h], v[l2]); else if (!v[l2]) v[l2] = sub(v[h], v[l1]);
      const s2 = [v[l1], v[l2], v[h]].sort(cmp); return eq(div(s2[0], g2[0]), div(s2[1], g2[1])) && eq(div(s2[1], g2[1]), div(s2[2], g2[2])); }); } },
  { has: "Cùng một thời điểm, một cây sào dài 1,8 m cắm thẳng đứng", right: (q) => { const [h, b, B] = [/sào dài (\S+) m/, /có bóng dài (\S+) m,/, /toà nhà có bóng dài (\S+) m\./].map((re) => soDe(q.q, re)); return div(mul(B, h), b); } },
  { has: "Bạn Hùng đặt một chiếc gương phẳng nằm ngang trên mặt đất", right: (q) => { const [d1, d2, h] = [/cách chân một cột đèn (\S+) m\./, /Hùng đứng cách gương (\S+) m/, /mắt Hùng cách mặt đất (\S+) m\./].map((re) => soDe(q.q, re)); return div(mul(h, d1), d2); } },
  /* Hình đồng dạng */
  { has: "Cặp hình nào dưới đây luôn là hai hình đồng dạng?", right: (q) => { q.o.forEach((o) => assert.ok(LUON_DD.includes(o) || KHONG_LUON.includes(o), "lựa chọn có trong bảng: " + o)); return motLuaChon(q, (o) => LUON_DD.includes(o)); } },
  { has: "Tam giác A′B′C′ đồng dạng phối cảnh với tam giác ABC, tâm phối cảnh là O", right: (q) => { const [a, b] = [/OA = (\S+) cm/, /OA′ = (\S+) cm/].map((re) => soDe(q.q, re)); return motLuaChon(q, (o) => eq(fr(o), div(b, a))); } },
  { has: "Một bức ảnh hình chữ nhật kích thước 10 cm × 15 cm được phóng to", right: (q) => { const [a, b, k] = xs(q, /kích thước (\d+) cm × (\d+) cm được phóng to thành bức ảnh đồng dạng với tỉ số (\d+)\./).map(Number); return motLuaChon(q, (o) => o === `${a * k} cm × ${b * k} cm`); } },
  { has: "Tam giác MNP là hình đồng dạng phối cảnh của tam giác DEF với tâm O và tỉ số 2", right: (q) => { const k = fr(xs(q, /tâm O và tỉ số (\d+)/)[0]); return q.o.map((s) => { let m;
    if ((m = /^Nếu DE = (\S+) cm thì MN = (\S+) cm$/.exec(s))) return eq(mul(fr(m[1]), k), fr(m[2]));
    if ((m = /^Chu vi tam giác MNP gấp (\d+) lần chu vi tam giác DEF$/.exec(s))) return eq(fr(m[1]), k);
    if ((m = /^Tam giác DEF là hình thu nhỏ của tam giác MNP với tỉ số (\S+)$/.exec(s))) return eq(fr(m[1]), div(F(1), k));
    if ((m = /^Góc ([A-Z]{3}) bằng góc ([A-Z]{3})$/.exec(s))) return gocDung(tuongUng("ΔMNP ∽ ΔDEF"), "góc " + m[1] + " = góc " + m[2]);
    throw new Error("ý lạ: " + s); }); } },
  { has: "Hình chữ nhật nào dưới đây đồng dạng với hình chữ nhật có kích thước 6 cm × 9 cm?", right: (q) => { const [a, b] = xs(q, /kích thước (\d+) cm × (\d+) cm\?/).map(fr); return motLuaChon(q, (o) => { const [c, d] = o.split(" × ").map((s) => fr(s.replace(/ cm$/, ""))); return eq(div(c, d), div(a, b)); }); } },
  { has: "Bạn Mai vẽ một tam giác với ba cạnh dài 4 cm, 5 cm và 6 cm", right: (q) => { const c = xs(q, /ba cạnh dài (\d+) cm, (\d+) cm và (\d+) cm/).map(fr), L = soDe(q.q, /cạnh lớn nhất dài (\d+) cm/), k = div(L, c.slice().sort(cmp)[2]); return mul(c.reduce(add), k); } },
  { has: "Một biển quảng cáo dạng hình chữ nhật, diện tích 96 dm²", right: (q) => { const S = fr(xs(q, /diện tích (\d+) dm²,/)[0]), k = fr(xs(q, /theo tỉ số (\d+) \(/)[0]); return mul(S, binh(k)); } },
  { has: "Hình F′ là hình đồng dạng phối cảnh của hình F với tâm phối cảnh O và tỉ số 4.", right: (q) => { const k = fr(xs(q, /và tỉ số (\d+)\./)[0]), a = soDe(q.q, /OA = (\S+) cm\./); return sub(mul(a, k), a); } },
  { has: "Một mô hình tháp đồng dạng với tháp thật", right: (q) => { const k = fr(xs(q, /tháp thật là (\S+)\. Mô hình/)[0]), h = fr(xs(q, /Mô hình cao (\d+) cm/)[0]); return div(div(h, k), F(100)); } },
  { has: "Một khung tranh hình chữ nhật có kích thước 24 cm × 32 cm.", right: (q) => { const [a, b] = xs(q, /kích thước (\d+) cm × (\d+) cm\./).map(fr), d = soDe(q.q, /đường chéo dài (\d+) cm/), D = canDung(add(binh(a), binh(b))); return mul(mul(F(2), add(a, b)), div(d, D)); } },
];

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
        } else { assert.ok(Math.abs(q.ans - toNum(want)) < 1e-9, "đáp án " + q.ans + ", tính được " + str(want)); assert.ok(Number.isInteger(q.ans * 100), "đáp án có nhiều nhất hai chữ số thập phân"); }
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      } else if (q.type === "fill") {
        assert.equal(q.ans.length, 1, "câu điền một đáp án"); assert.strictEqual(q.ans[0], want, "đáp án " + q.ans[0] + ", tính được " + want);
      } else {
        const got = { tf4: () => q.a, match: () => q.r.slice(0, q.l.length), order: () => q.o }[q.type] || (() => q.o[0]);
        assert.strictEqual(JSON.stringify(got()), JSON.stringify(want), "đáp án " + JSON.stringify(got()) + ", tính được " + JSON.stringify(want));
      }
    }
    if (q.type === "mc") {
      assert.equal(new Set(q.o).size, q.o.length, "hai lựa chọn trùng nhau");
      const dai_ = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * dai_ && q.o[0].length - dai_ > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "match") { assert.equal(new Set(q.r).size, q.r.length, "ô nối trùng nhau"); assert.ok(q.r.length > q.l.length, "nối cột có ô thừa"); }
    if (q.type === "order") assert.ok(q.o.length >= 3, "sắp xếp ít nhất 3 ô");
    if (q.type === "tf4") assert.ok(q.a.includes(true) && q.a.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + String(e.stack || "").split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì II của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "8-toan.js" && /^toan8-gk2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì II nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
// ba mã gắn vào kì thi gk2-l8 và chỉ kì đó
{ global.window = {}; require(path.join(__dirname, "../data/calendar-2026-2027.js")); const ev = window.ONTAP_SEED_EVENTS;
  DE.concat(POOL).forEach((id) => assert.deepEqual(ev.filter((e) => (e.banks || []).includes(id)).map((e) => e.id), ["gk2-l8"], id + " gắn vào gk2-l8"));
  assert.ok(/Toán: Bài 21–26, Bài 33–37/.test(ev.find((e) => e.id === "gk2-l8").scope), "phạm vi Toán của gk2-l8 ghi Bài 21–26, Bài 33–37"); }

/* ---------- chữ, số như sách (Toán 8 tập hai in năm 2026) ---------- */
const kho = pool.questions;
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
const nhuSach = (at, T, loiDan) => {
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;=])-\d/.test(s_) && !/ - /.test(s_), at + ": dấu trừ viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|Pitago|Py-ta-go|Pythagoras|huyện|63 tỉnh|Tổng cục Thống kê/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn, Pythagore; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])[a-z]\^|\*|<=|>=|!=|\b[a-z]2\b/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
    assert.ok(!/∼|~|△/.test(s_), at + ": kí hiệu đồng dạng “∽”, tam giác “Δ”: " + s_);
  });
  // không dùng điều ngoài phạm vi Bài 21–26, 33–37: hàm số, đồ thị, hệ số góc (Bài 27–29), xác suất (Chương VIII), hình chóp (Chương X)
  // (lời dặn được nhắc tên các bài ngoài phạm vi để trường dạy khác thứ tự ôn thêm)
  const all_ = T.join(" | ");
  if (!loiDan) assert.ok(!/hàm số|đồ thị|hệ số góc|mặt phẳng toạ độ|xác suất|biến cố|hình chóp|phương trình bậc hai|tỉ số lượng giác|sin |cos /i.test(all_), at + ": điều ngoài phạm vi giữa kì II");
};
kho.forEach((q) => nhuSach(q.src + ": " + q.q.slice(0, 50), chu(q).concat(q.svg ? texts(q.svg).map((t) => t.t) : [])));

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book): Bài 21–26 (Chương VI, đầu Chương VII), Bài 33–37 (Chương IX)
const TEN_BAI = { 21: "Phân thức đại số", 22: "Tính chất cơ bản của phân thức đại số", 23: "Phép cộng và phép trừ phân thức đại số",
  24: "Phép nhân và phép chia phân thức đại số", 25: "Phương trình bậc nhất một ẩn", 26: "Giải bài toán bằng cách lập phương trình",
  33: "Hai tam giác đồng dạng", 34: "Ba trường hợp đồng dạng của hai tam giác", 35: "Định lí Pythagore và ứng dụng",
  36: "Các trường hợp đồng dạng của hai tam giác vuông", 37: "Hình đồng dạng" };
assert.deepEqual(CHU_DE, Object.values(TEN_BAI), "11 chủ đề theo tên Bài 21–26, 33–37, đúng thứ tự");
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/toan-8-tap-2/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t)); }
const nhomCD = (ts) => ts.reduce((s_, t) => s_ + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 4)), nhomCD(CHU_DE.slice(4, 6)), nhomCD(CHU_DE.slice(6))], [9, 5, 11], "Chương VI 9 câu, Bài 25–26 5 câu, Chương IX 11 câu");
CHU_DE.forEach((t) => assert.ok(("chu-de:8:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
// mỗi ô rút 1 câu; ô có rút có từ 2 câu trở lên, một câu ở mỗi đề cố định; ô không rút thì không có câu
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = kho.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(k <= 1, `ô (${t}, mức ${i + 1}) rút ${k} câu: mỗi ô rút nhiều nhất 1 câu`);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà kho có ${have.length} câu`); return; }
  assert.deepEqual(DE.map((s_) => have.filter((q) => q.src === s_).length), [1, 1], `ô (${t}, mức ${i + 1}): một câu ở mỗi đề cố định`);
  assert.ok(have.filter((q) => q.src === POOL).length >= 1, `ô (${t}, mức ${i + 1}): có câu riêng`);
}));
// mỗi chủ đề có ít nhất 10 câu chấm tự động (đề “Ôn chủ đề”, Quy định chung của các phiên N)
CHU_DE.forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, "chủ đề " + t + " có ít nhất 10 câu chấm tự động"));
// câu tự luận chỉ ở hai ô Vận dụng: Bài 24 (rút gọn rồi tính giá trị), Bài 26 (giải bài toán bằng cách lập phương trình); mỗi đề cố định 1 câu
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual([...new Set(tuLuan.map((q) => q.topic + " · " + q.lv))].sort(), [TEN_BAI[24] + " · 3", TEN_BAI[26] + " · 3"].sort(), "câu tự luận chỉ ở ô Vận dụng của Bài 24, 26");
DE.forEach((id) => assert.equal(bank(id).questions.filter((q) => q.type === "essay").length, 1, id + ": 1 câu tự luận"));
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.filter((q) => q.type === "tf4").length >= 2), "kho ít nhất 4 câu đúng/sai 4 ý, đề cố định nào cũng có từ 2 câu");
assert.ok(dem((q) => q.type === "num") >= 20 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "match") >= 1 && dem((q) => q.type === "order") >= 1, "kho đủ dạng câu trả lời ngắn, nối cột, sắp xếp");
assert.ok(hinh.length >= 4, "kho có ít nhất 4 câu có hình");
// đúng/sai 4 ý: kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const kieu = {}; kho.filter((q) => q.type === "tf4").forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; });
  assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng không hay là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba số câu nhiều lựa chọn
const mcs = kho.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNhat = mcs.filter((q) => hon(q, (a, b) => a > b)).length, nganNhat = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
assert.ok(daiNhat <= mcs.length / 3, `đáp án đúng là lựa chọn dài nhất ở ${daiNhat}/${mcs.length} câu nhiều lựa chọn`);
assert.ok(nganNhat <= mcs.length / 3, `đáp án đúng là lựa chọn ngắn nhất ở ${nganNhat}/${mcs.length} câu nhiều lựa chọn`);
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó; nhãn tách theo “. ”, “ và ”, “, ”
{ const phanNhan = (t) => t.split(/\. | và |, /).map((s_) => s_.trim().toLowerCase()).filter((s_) => s_.includes(" ") || s_.length >= 6);
  kho.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => {
    if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); }); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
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

/* ---------- đề bài không trùng câu nào khác trong data/banks/8-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "8-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cungDe = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cungDe, [d.at], "đề bài trùng: " + cungDe.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan8-ck1.js) giữa mọi cặp câu của kho và lời dặn: số nguyên từ 10 ở vị trí
   kết quả (sau “=”, “là”, “bằng”, “được”), số thập phân, phân số, số âm, số có đơn vị ở vị trí kết quả; cặp nối: câu kia có cả hai vế; đáp án
   bằng chữ có ở câu kia thì chỉ in ra khi chạy với DO_LO=1, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|[a-z⁰¹²³⁴⁵⁶⁷⁸⁹(]|\\s*[·+−×:](?:\\s|\\d|\\())";
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan8-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
LOI_DAN.forEach((d) => nhuSach(d.ten, [d.q], true));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => { a = String(a).replace(/^-/, "−");
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(typeof q.ans === "number" ? fmtDec(F(Math.round(q.ans * 1000), 1000)) : q.ans.replace(/^-/, "−"));
    else if (q.type === "fill") them(q.ans[0]); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q) return;
      const C = p.note ? [p.q] : chu(p).concat(p.svg ? texts(p.svg).map((t) => t.t) : []), T = C.map((s_) => s_.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so_.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s_) => kqLa(s_, a))).forEach((a) => lo.push(at + a));
      cap.filter(([l, r]) => T.some((t) => t.includes(l.toLowerCase()) && t.includes(r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s_) => { const re = new RegExp("(?<![\\p{L}\\p{N}⁰¹²³⁴⁵⁶⁷⁸⁹])" + esc(s_.toLowerCase()) + "(?![\\p{L}\\p{N}⁰¹²³⁴⁵⁶⁷⁸⁹])", "u"); return T.some((t) => re.test(t)); }).forEach((s_) => chuLo.push(at + s_));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q.q));
const { lo: loDA, chuLo } = doLo(kho, tenCau, LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + chuLo.join("\n"));
const DA_XEM = [
  // đáp án là biểu thức, chữ cái chung có mặt khắp kho (x + 1 trong mẫu thức chung 2x(x + 1) của chính đề; mẫu thức x² + 2x ghi ngay trong đề bài;
  // tên tam giác DEF đề cho sẵn): không lộ phép tính, cặp đỉnh tương ứng của câu kia
  "own#15 lộ đáp án own#9: x + 1",
  "own#18 lộ đáp án own#9: x + 1",
  "own#21 lộ đáp án own#9: x + 1",
  "de1#3 lộ đáp án own#9: x + 1",
  "de1#13 lộ đáp án own#9: x + 1",
  "de2#4 lộ đáp án own#9: x + 1",
  "de2#7 lộ đáp án own#9: x + 1",
  "de2#8 lộ đáp án own#9: x + 1",
  "de2#9 lộ đáp án own#9: x + 1",
  "own#21 lộ đáp án de2#1: x² + 2x",
  "de1#4 lộ đáp án de2#1: x² + 2x",
  "own#41 lộ đáp án de2#15: DEF",
  "own#46 lộ đáp án de2#15: DEF",
  "own#58 lộ đáp án de2#15: DEF",
  "de1#17 lộ đáp án de2#15: DEF",
  "de1#22 lộ đáp án de2#15: DEF",
  "de2#16 lộ đáp án de2#15: DEF",
  "de2#23 lộ đáp án de2#15: DEF",
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi ba kí hiệu): số nhỏ ở vị trí kết quả của phép tính khác (4, 5, 6, 2…), mảnh
  // biểu thức chung (“x + 1”, “+ 2 x”, “= x +”), cùng chữ ở bước giải; đã xem từng dòng, không lộ đáp án
  "toan8-gk2-de1#5 → toan8-gk2-de1#3: + 1 x",
  "toan8-gk2-de1#10 → toan8-gk2-de1#3: 1 x +",
  "toan8-gk2-de1#13 → toan8-gk2-de1#3: + 1 x",
  "toan8-gk2-de1#13 → toan8-gk2-de1#3: 1 x +",
  "toan8-gk2-de1#11 → toan8-gk2-de1#5: 4",
  "toan8-gk2-de1#16 → toan8-gk2-de1#5: 4",
  "toan8-gk2-de1#17 → toan8-gk2-de1#5: 4",
  "toan8-gk2-de1#25 → toan8-gk2-de1#5: 4",
  "toan8-gk2-de1#2 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#4 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#8 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#15 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#17 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#18 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de1#9 → toan8-gk2-de1#11: 6",
  "toan8-gk2-de1#15 → toan8-gk2-de1#11: 6",
  "toan8-gk2-de1#16 → toan8-gk2-de1#11: 6",
  "toan8-gk2-de1#2 → toan8-gk2-de1#13: x + 2",
  "toan8-gk2-de1#3 → toan8-gk2-de1#13: + x +",
  "toan8-gk2-de1#3 → toan8-gk2-de1#13: x + 1",
  "toan8-gk2-de1#3 → toan8-gk2-de1#13: + 1 +",
  "toan8-gk2-de1#3 → toan8-gk2-de1#13: 1 + x",
  "toan8-gk2-de1#4 → toan8-gk2-de1#13: x + 2",
  "toan8-gk2-de1#5 → toan8-gk2-de1#13: + 1 +",
  "toan8-gk2-de1#5 → toan8-gk2-de1#13: 1 + x",
  "toan8-gk2-de1#9 → toan8-gk2-de1#13: x + 2",
  "toan8-gk2-de1#9 → toan8-gk2-de1#13: + 2 =",
  "toan8-gk2-de1#10 → toan8-gk2-de1#13: x + 2",
  "toan8-gk2-de1#10 → toan8-gk2-de1#13: + 2 =",
  "toan8-gk2-de1#12 → toan8-gk2-de1#13: + 2 =",
  "toan8-gk2-de1#6 → toan8-gk2-de1#14: 8",
  "toan8-gk2-de1#18 → toan8-gk2-de1#14: 8",
  "toan8-gk2-de1#23 → toan8-gk2-de1#14: 8",
  "toan8-gk2-de2#4 → toan8-gk2-de2#2: x² + 3x",
  "toan8-gk2-de2#9 → toan8-gk2-de2#2: x² + 3x",
  "toan8-gk2-de2#2 → toan8-gk2-de2#3: x x −",
  "toan8-gk2-de2#5 → toan8-gk2-de2#3: − x x",
  "toan8-gk2-de2#5 → toan8-gk2-de2#3: x − 5",
  "toan8-gk2-de2#1 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#2 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#3 → toan8-gk2-de2#5: − x x",
  "toan8-gk2-de2#3 → toan8-gk2-de2#5: x + 5",
  "toan8-gk2-de2#4 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#8 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#9 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#13 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-de2#7 → toan8-gk2-de2#6: 4 x² −",
  "toan8-gk2-de2#4 → toan8-gk2-de2#7: 3 x +",
  "toan8-gk2-de2#4 → toan8-gk2-de2#7: x + 1",
  "toan8-gk2-de2#5 → toan8-gk2-de2#7: 3 x +",
  "toan8-gk2-de2#8 → toan8-gk2-de2#7: x + 1",
  "toan8-gk2-de2#9 → toan8-gk2-de2#7: x + 1",
  "toan8-gk2-de2#16 → toan8-gk2-de2#15: def",
  "toan8-gk2-de2#23 → toan8-gk2-de2#15: def",
  "toan8-gk2-de2#17 → toan8-gk2-de2#21: 60",
  "toan8-gk2-ngau-nhien#60 → toan8-gk2-ngau-nhien#3: = 4 ·",
  "toan8-gk2-ngau-nhien#25 → toan8-gk2-ngau-nhien#5: 7",
  "toan8-gk2-ngau-nhien#42 → toan8-gk2-ngau-nhien#5: 7",
  "toan8-gk2-ngau-nhien#53 → toan8-gk2-ngau-nhien#5: 7",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-gk2-ngau-nhien#18 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-gk2-ngau-nhien#21 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-gk2-ngau-nhien#11 → toan8-gk2-ngau-nhien#10: x − 3",
  "toan8-gk2-ngau-nhien#11 → toan8-gk2-ngau-nhien#10: − 3 x",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#10: x − 3",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#10: x − 3",
  "toan8-gk2-ngau-nhien#21 → toan8-gk2-ngau-nhien#10: x − 3",
  "toan8-gk2-ngau-nhien#21 → toan8-gk2-ngau-nhien#10: − 3 x",
  "toan8-gk2-ngau-nhien#27 → toan8-gk2-ngau-nhien#10: x − 3",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#11: 5 x −",
  "toan8-gk2-ngau-nhien#1 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-ngau-nhien#4 → toan8-gk2-ngau-nhien#14: x − 5",
  "toan8-gk2-ngau-nhien#4 → toan8-gk2-ngau-nhien#14: − 5 x",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-ngau-nhien#17 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-ngau-nhien#17 → toan8-gk2-ngau-nhien#14: x − 5",
  "toan8-gk2-ngau-nhien#17 → toan8-gk2-ngau-nhien#14: − 5 x",
  "toan8-gk2-ngau-nhien#18 → toan8-gk2-ngau-nhien#14: + 1 x",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#14: x − 5",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#14: − 5 x",
  "toan8-gk2-ngau-nhien#21 → toan8-gk2-ngau-nhien#14: + 1 x",
  "toan8-gk2-ngau-nhien#33 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-ngau-nhien#4 → toan8-gk2-ngau-nhien#17: x − 5",
  "toan8-gk2-ngau-nhien#4 → toan8-gk2-ngau-nhien#17: − 5 x",
  "toan8-gk2-ngau-nhien#4 → toan8-gk2-ngau-nhien#17: 5 x +",
  "toan8-gk2-ngau-nhien#11 → toan8-gk2-ngau-nhien#17: 5 x +",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-ngau-nhien#17: x − 5",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-ngau-nhien#17: − 5 x",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-ngau-nhien#17: 5 x +",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-ngau-nhien#17: x + 2",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#17: x + 2",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#17: x − 5",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#17: − 5 x",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#17: 5 x +",
  "toan8-gk2-ngau-nhien#22 → toan8-gk2-ngau-nhien#17: x + 2",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-ngau-nhien#17: x + 2",
  "toan8-gk2-ngau-nhien#2 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#11 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#26 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#34 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#37 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#43 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#47 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#58 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-ngau-nhien#21: + 1 x",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#21: 1 x +",
  "toan8-gk2-ngau-nhien#17 → toan8-gk2-ngau-nhien#21: 1 x +",
  "toan8-gk2-ngau-nhien#18 → toan8-gk2-ngau-nhien#21: + 1 x",
  "toan8-gk2-ngau-nhien#1 → toan8-gk2-ngau-nhien#22: + 2 x",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#22: + 2 x",
  "toan8-gk2-ngau-nhien#17 → toan8-gk2-ngau-nhien#22: + 2 x",
  "toan8-gk2-ngau-nhien#9 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#18 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#21 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#22 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#23 → toan8-gk2-ngau-nhien#28: = x +",
  "toan8-gk2-ngau-nhien#7 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#9 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#12 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#20 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#26 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#27 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#31 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#33 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#39 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#40 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#47 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#49 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#58 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#59 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-ngau-nhien#62 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-de2#4 → toan8-gk2-de1#3: + 1 x",
  "toan8-gk2-de2#4 → toan8-gk2-de1#3: 1 x +",
  "toan8-gk2-de2#6 → toan8-gk2-de1#5: 4",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-de1#5: 4",
  "toan8-gk2-de2#7 → toan8-gk2-de1#7: 3",
  "toan8-gk2-ngau-nhien#13 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de2#11 → toan8-gk2-de1#12: 11",
  "toan8-gk2-de2#13 → toan8-gk2-de1#13: x + x",
  "toan8-gk2-de2#13 → toan8-gk2-de1#13: + x +",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-de1#13: x + x",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-de1#13: + x +",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-de1#13: x + 2",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-de1#13: + 2 =",
  "toan8-gk2-ngau-nhien#52 → toan8-gk2-de1#22: góc abc =",
  "toan8-gk2-de1#4 → toan8-gk2-de2#3: x x −",
  "toan8-gk2-ngau-nhien#14 → toan8-gk2-de2#5: x + 5",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-de2#5: 3 − x",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-de2#5: x x +",
  "toan8-gk2-ngau-nhien#16 → toan8-gk2-de2#5: 3 − x",
  "toan8-gk2-ngau-nhien#15 → toan8-gk2-de2#7: x + 1",
  "toan8-gk2-de1#13 → toan8-gk2-de2#13: + x +",
  "toan8-gk2-ngau-nhien#29 → toan8-gk2-de2#13: + x +",
  "toan8-gk2-de1#3 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-gk2-de2#4 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-gk2-de1#5 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-de1#5 → toan8-gk2-ngau-nhien#14: + 1 x",
  "toan8-gk2-de2#5 → toan8-gk2-ngau-nhien#14: x − 5",
  "toan8-gk2-de2#6 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-de2#7 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-gk2-de2#9 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-gk2-de2#8 → toan8-gk2-ngau-nhien#21: + 1 x",
  "toan8-gk2-de2#9 → toan8-gk2-ngau-nhien#21: + 1 x",
  "toan8-gk2-de2#9 → toan8-gk2-ngau-nhien#21: 1 x +",
  "toan8-gk2-de1#11 → toan8-gk2-ngau-nhien#24: -5",
  "toan8-gk2-de1#15 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-gk2-de2#17 → toan8-gk2-ngau-nhien#41: góc r =",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 38”, “bằng 3,5”, “là 5/4”, cả hai vế một cặp nối; không bắt thừa số
{ const tim = (has) => { const q = kho.find((q_) => q_.q.includes(has)); assert.ok(q, "bộ dò tự thử: không thấy câu “" + has + "”"); return q; }, gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim(TU_THU.khac), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => s_.replace(/^.*? lộ đáp án [^:]*: /, ""));
  TU_THU.lo.forEach(([has, x, want]) => assert.deepEqual(thuLo([tim(has), gia(khac, x)]), want, "bộ dò tự thử: " + x)); }

/* ---------- không gần trùng câu của kho Toán lớp 7, lớp 9 và kho Toán 8 cuối kì I (lời giao việc; Rút ra N25, như tests/toan8-ck1.js): đề bài
   cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ một nửa số cặp của câu ít cặp
   hơn thì báo. Cặp từ tính cả số; bỏ cách hỏi chung của đề Toán (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu của các kho. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "trong hình vẽ", "như hình vẽ", "kết quả của phép",
    "giá trị của biểu thức", "rút gọn biểu thức", "rút gọn phân thức", "tính giá trị của", "giải phương trình", "nối mỗi", "ở cột trái với", "ở cột phải",
    "đúng hay sai", "vuông tại a", "tam giác abc", "tính độ dài", "điều kiện xác định", "cho biểu thức",
    "độ dài nào dưới đây"]; // thêm ở Phiên N7-gk1-toan: kho mới làm ngưỡng 3% cao lên, “độ dài”, “6 cm”, “5 cm” thành cặp hiếm
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_⁰¹²³⁴⁵⁶⁷⁸⁹]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (file, f) => BANKS.filter((b) => b.file === file && (!f || f(b))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauCua("7-toan.js").concat(cauCua("9-toan.js"), cauCua("8-toan.js", (b) => /^toan8-ck1/.test(b.id))), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 7, Toán 9, Toán 8 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 7, Toán 9, Toán 8 cuối kì I");
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (chép từ tests/khtn7-ck1.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
const TU_CHUNG = [...Object.values(TEN_BAI), "mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "trong hình vẽ",
  "tính giá trị của", "rút gọn phân thức", "rút gọn biểu thức", "quy đồng mẫu thức hai phân thức", "mẫu thức chung đơn giản nhất", "nhân tử phụ",
  "điều kiện xác định của phân thức", "với các giá trị của x làm các phân thức xác định", "phân thức đối", "phân thức nghịch đảo", "tính chất cơ bản của phân thức",
  "quy tắc đổi dấu", "cả tử và mẫu", "giải phương trình", "chuyển vế", "bỏ dấu ngoặc", "hạng tử tự do", "tập nghiệm của phương trình",
  "phương trình lập được là", "mô tả đúng bài toán", "tỉ số đồng dạng", "đồng dạng phối cảnh", "tâm phối cảnh", "cạnh – cạnh – cạnh", "cạnh – góc – cạnh",
  "góc – góc", "hai tam giác này đồng dạng", "hai tam giác không đồng dạng", "định lí pythagore đảo", "theo định lí pythagore", "cạnh huyền", "hai cạnh góc vuông",
  "một cạnh góc vuông", "so le trong", "đối đỉnh", "tam giác abc vuông tại a", "tam giác def vuông tại d", "tam giác mnp vuông tại m", "tam giác abc có",
  "đường cao ah", "tính độ dài", "tính chu vi của", "có độ dài ba cạnh", "lần lượt nằm trên các tia", "là trung điểm của", "chia cả tử và mẫu cho"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s_, k) => { let t = " " + khongDau(s_) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-8-tap-2/.test(f)), "OnUp-Book có Toán 8 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  // mọi trường chữ của câu, cả chữ trong hình, và lời dặn của đề
  const bao = (k) => kho.flatMap((q) => chuCau(q).flatMap((s_) => chuoi(s_, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((d) => chuoi(d.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${d.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của Toán 8 tập hai
  const trang = fs.readFileSync(SACH.find((f) => /toan-8-tap-2/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  // số có ở từ 5% số trang là số thường gặp, không phải số liệu riêng của một bài trong sách
  const dfSo = {}; trang.forEach((p) => p.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").replace(/\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 10 && ![100, 1000, 180, 90, 360, 60].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s_ = soRieng(q); return trang.map((p) => [p.ten, s_.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q.q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s_.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [
  ];
  assert.deepEqual(soChung.filter((s_) => /: (.+) \(/.exec(s_)[1].split("; ").length >= 3 && !SO_XEM.includes(s_)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác ---------- */
{
  const khac = BANKS.filter((b) => !b.pool && b.file !== "8-toan.js").flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && b.file !== "8-toan.js").flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s_) => chuoi(s_, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn.");
console.log("MATH OK");
