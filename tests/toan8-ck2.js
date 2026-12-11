// Tính lại đáp án ngân hàng Toán 8 cuối năm (data/banks/8-toan.js): hai đề cố định toan8-ck2-de1, toan8-ck2-de2 và các câu riêng của
// đề ngẫu nhiên toan8-ck2-ngau-nhien (Phiên N8-ck2-toan; Toán 8 tập hai, Bài 21–39, trọng tâm Bài 30–39), theo mẫu tests/toan8-gk2.js,
// tests/toan8-ck1.js, tests/toan7-ck2.js. Mỗi câu khớp đúng một mục của CHECKS (chữ has nằm trong đề bài hoặc một lựa chọn) rồi so đáp
// án với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans, nối cột r
// của từng ô l, sắp xếp o; tự luận: đẳng thức trong gợi ý «…», kết quả trong thang chấm tính lại. Phân thức, phương trình bậc nhất tính
// chính xác như tests/toan8-gk2.js; hàm số: giá trị tại một điểm, điểm thuộc đồ thị, hàm số bậc nhất y = ax + b (a ≠ 0), giao với hai
// trục, hệ số góc, vị trí tương đối của hai đường thẳng (song song, cắt nhau, trùng nhau; tham số m, k thử trên các số nguyên); xác
// suất bằng tỉ số (liệt kê mọi kết quả có thể), xác suất thực nghiệm k/n và ước lượng; tam giác đồng dạng, định lí Pythagore (căn
// đúng) như tests/toan8-gk2.js; hình chóp tam giác đều, tứ giác đều: diện tích xung quanh p · d, thể tích S · h/3, trung đoạn và chiều
// cao theo định lí Pythagore (căn đúng; hình chóp có thật: cạnh bên dài hơn bán kính đường tròn đi qua các đỉnh đáy, trung đoạn dài
// hơn nửa cạnh đáy của hình vuông). Đọc lại hình: hệ trục toạ độ (gốc, đơn vị, số trên trục, điểm có nhãn, đường thẳng), bảng, hình
// chóp vẽ theo phép chiếu xiên (đáy đều, đỉnh ở trên tâm đáy, cạnh khuất nét đứt đúng theo mặt nhìn thấy), hình khai triển, tam giác
// đồng dạng có cung đánh dấu góc, tam giác vuông có đường cao như tests/toan8-gk2.js; chữ trong hình cỡ từ 13, vừa khung, không đè
// nhau. Rồi kiểm tra như tests/toan7-ck2.js: chữ, số như sách; ma trận 10 – 8 – 7 trên 19 chủ đề theo tên Bài 21–39 (ôn Chương VI 4 câu,
// Chương VII 5; trọng tâm Chương VIII 6, Chương IX 6, Chương X 4; chữ chủ đề Bài 21–26, 33–37 như kho giữa kì II), mỗi ô rút 1 câu, một
// câu ở mỗi đề cố định, câu riêng chỉ ở tám chủ đề mới (Bài 27–32, 38–39), chủ đề nào cũng từ 10 câu chấm tự động trong data/banks/8-toan.js,
// câu tự luận chỉ ở ô Vận dụng của Bài 34 (Đề 1), Bài 36 (Đề 2); kiểu Đ/S không lặp; đáp án đúng không dài hơn hẳn lựa chọn sai, không là
// lựa chọn dài nhất hay ngắn nhất ở quá một phần ba số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề; ba mã chỉ gắn vào ck2-l8;
// rút thử 400 lần và với lịch sử đã làm hết từng đề; đề bài không trùng câu nào trong data/banks/8-toan.js; câu ôn không trùng câu
// cùng chủ đề của kho giữa kì II (đề bài, chuỗi 6 từ của đề bài, đáp án); không gần trùng câu của data/banks/7-toan.js, 9-toan.js và kho
// Toán 8 cuối kì I, giữa kì II; dò lộ đáp án giữa mọi cặp câu của kho, lời dặn và câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề”
// rút chung); có ../OnUp-Book thì so mọi trường chữ, chữ trong hình, lời dặn với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng) và số
// liệu với từng trang Toán 8 tập hai; so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). Mô tả script: tests/README.md, mục 3.
// Chạy: node tests/toan8-ck2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và trang có
// số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác và câu gần trùng kho Toán 7, Toán 9, Toán 8 cuối kì I, giữa kì II; DO_GK2=1 in
// chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan8-ck2-ngau-nhien", GK2 = "toan8-gk2-ngau-nhien";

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
const soCau = (q, re) => +xs(q, re)[0];

/* ---------- hàm số, đồ thị (Bài 27–29) ---------- */
// vế phải của “y = …”, “y = f(x) = …” là đa thức của x
const vePhai = (s) => { const m = /^y = (?:f\(x\) = )?(.+)$/.exec(String(s).trim()); assert.ok(m, "không đọc được hàm số: " + s); return P(m[1]); };
// hàm số bậc nhất y = ax + b: { a, b }
const bacNhat = (s) => { const p = vePhai(s); assert.ok([...p.keys()].every((k) => k === "" || k === "x1"), "không phải dạng ax + b: " + s); return { a: heSo(p, "x1"), b: heSo(p, "") }; };
// toạ độ “(−2; 5)” → [x, y]
const toaDo = (s) => { const m = /^\(\s*([^;]+);\s*([^)]+)\)$/.exec(String(s).trim()); assert.ok(m, "không đọc được toạ độ: " + s); return [fr(m[1]), fr(m[2])]; };
const thuocDT = (p, s) => eq(giaTri(vePhai(s), { x: p[0] }), p[1]);
// vị trí tương đối của hai đường thẳng y = ax + b, y = a′x + b′ (a, a′ ≠ 0)
const viTri = (s1, s2) => { const u = bacNhat(s1), v = bacNhat(s2); assert.ok(u.a.n && v.a.n, "đường thẳng của hàm số bậc nhất: " + s1 + ", " + s2); return !eq(u.a, v.a) ? "cắt nhau" : eq(u.b, v.b) ? "trùng nhau" : "song song"; };
// thay tham số (m, k) bằng một số nguyên trong biểu thức hàm số
const theo = (s, ten, v) => s.replace(new RegExp(ten, "g"), "(" + (v < 0 ? "−" + -v : v) + ")");
const NGUYEN = [...Array(41).keys()].map((k) => k - 20);
// điều kiện “m < 5”, “m ≠ 3”… trên các số nguyên
const dieuKien = (s) => { const m = /^[a-z] ([<>≠=]) (−?\d+)$/.exec(s.trim()); assert.ok(m, "điều kiện lạ: " + s); const c = toNum(fr(m[2])); return { "<": (v) => v < c, ">": (v) => v > c, "≠": (v) => v !== c, "=": (v) => v === c }[m[1]]; };

/* ---------- xác suất (Bài 30–32): liệt kê mọi kết quả có thể ---------- */
const tu = (a, b) => [...Array(b - a + 1).keys()].map((k) => a + k);
const ngTo = (n) => n > 1 && tu(2, n - 1).every((d) => n % d);
const chinhPhuong = (n) => Number.isInteger(Math.sqrt(n));
const xacSuat = (ds, f) => F(ds.filter(f).length, ds.length);
const XUC_XAC = tu(1, 6);
// biến cố của phép gieo một con xúc xắc (ghi đúng chữ của lựa chọn)
const BIEN_CO_XX = { "Gieo được mặt có số chấm chẵn": (n) => n % 2 === 0, "Gieo được mặt 1 chấm hoặc mặt 2 chấm": (n) => n <= 2, "Gieo được mặt 4 chấm": (n) => n === 4, "Gieo được mặt có nhiều hơn 1 chấm": (n) => n > 1 };
// tính chất của số ghi trên thẻ (ghi đúng chữ của đề)
const TINH_CHAT_SO = { "chia hết cho 5": (n) => n % 5 === 0, "lẻ": (n) => n % 2 === 1, "nguyên tố": ngTo, "chính phương": chinhPhuong };

/* ---------- hình chóp đều (Bài 38–39): đáy n cạnh, cạnh đáy a ---------- */
const sxq = (n, a, d) => mul(div(mul(F(n), a), F(2)), d); // nửa chu vi đáy nhân trung đoạn
const theTich = (S, h) => div(mul(S, h), F(3));
// trung đoạn theo cạnh bên l: d² = l² − (a/2)²; hình chóp có thật khi cạnh bên dài hơn bán kính đường tròn đi qua các đỉnh đáy
const trungDoan = (n, l, a) => { assert.ok(cmp(binh(l), mul(binh(a), n === 3 ? F(1, 3) : F(1, 2))) > 0, "cạnh bên quá ngắn: không có hình chóp"); return canDung(sub(binh(l), binh(div(a, F(2))))); };
// chiều cao của hình chóp tứ giác đều theo trung đoạn: h² = d² − (a/2)² (trung đoạn dài hơn nửa cạnh đáy)
const coThat4 = (d, a) => assert.ok(cmp(d, div(a, F(2))) > 0, "trung đoạn phải dài hơn nửa cạnh đáy: không có hình chóp");
const chieuCao4 = (d, a) => { assert.ok(cmp(d, div(a, F(2))) > 0, "trung đoạn quá ngắn: không có hình chóp"); return canDung(sub(binh(d), binh(div(a, F(2))))); };

/* ---------- đọc hình: hệ trục toạ độ ----------
   Trục là hai nét rộng 1,5 dài nhất (một nằm ngang, một thẳng đứng), gốc O là giao điểm. Số trên trục: chữ cỡ 13 chỉ có số (dấu trừ “−”),
   số của trục hoành ở dưới vạch 18 px, số của trục tung ở bên trái vạch 9 px (canh phải, thấp hơn vạch 5 px); mọi số cách đều theo một
   đơn vị chung của hai trục, có vạch chia. Điểm: chấm tròn tô ink, nhãn chữ đậm. Đường thẳng: nét rộng 2, đọc hệ số góc và tung độ giao
   điểm với trục tung theo đơn vị của trục. */
function docTruc(svg, ten) {
  const L = lines(svg), T = texts(svg);
  const truc_ = L.filter((l) => l.w === 1.5 && !l.dash && dist(l.a, l.b) > 120);
  const ox = truc_.find((l) => Math.abs(l.a[1] - l.b[1]) < 0.05), oy = truc_.find((l) => Math.abs(l.a[0] - l.b[0]) < 0.05);
  assert.ok(ox && oy && truc_.length === 2, ten + ": cần đúng hai trục, trục hoành nằm ngang, trục tung thẳng đứng");
  const O = [oy.a[0], ox.a[1]];
  const so = T.filter((t) => t.fs === 13 && /^−?\d+$/.test(t.t)).map((t) => ({ t, v: toNum(fr(t.t)) }));
  const tx = so.filter((s) => s.t.anchor === "middle"), ty = so.filter((s) => s.t.anchor === "end");
  assert.ok(tx.length >= 3 && ty.length >= 3 && tx.length + ty.length === so.length, ten + ": số trên hai trục");
  const u = (tx[0].t.at[0] - O[0]) / tx[0].v;
  assert.ok(u > 15, ten + ": đơn vị của trục quá nhỏ");
  tx.forEach((s) => assert.ok(Math.abs(s.t.at[0] - (O[0] + s.v * u)) < 0.15 && Math.abs(s.t.at[1] - (O[1] + 18)) < 0.15, ten + ": số " + s.t.t + " không ở đúng vạch của trục hoành"));
  ty.forEach((s) => assert.ok(Math.abs(s.t.at[1] - 5 - (O[1] - s.v * u)) < 0.15 && Math.abs(s.t.at[0] - (O[0] - 9)) < 0.15, ten + ": số " + s.t.t + " không ở đúng vạch của trục tung"));
  const vach = L.filter((l) => l.w === 1 && !l.dash && dist(l.a, l.b) <= 6.1);
  tx.forEach((s) => assert.ok(vach.some((l) => Math.abs(l.a[0] - (O[0] + s.v * u)) < 0.15 && Math.abs(l.b[0] - l.a[0]) < 0.05), ten + ": thiếu vạch chia ở số " + s.t.t + " của trục hoành"));
  ty.forEach((s) => assert.ok(vach.some((l) => Math.abs(l.a[1] - (O[1] - s.v * u)) < 0.15 && Math.abs(l.b[1] - l.a[1]) < 0.05), ten + ": thiếu vạch chia ở số " + s.t.t + " của trục tung"));
  assert.ok(T.some((t) => t.t === "O") && T.some((t) => t.t === "x" && t.i) && T.some((t) => t.t === "y" && t.i), ten + ": ghi O, x, y");
  const td = (p) => [(p[0] - O[0]) / u, (O[1] - p[1]) / u];
  const ch = circles(svg).filter((c) => c.r <= 4 && c.fill === "ink"), o = {};
  T.filter((t) => t.b && /^[A-Z]$/.test(t.t)).forEach((t) => { const c = tamChu(t), p = ch.slice().sort((a, b) => dist(a.c, c) - dist(b.c, c))[0];
    assert.ok(p && dist(p.c, c) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = td(p.c); });
  const duong = L.filter((l) => l.w === 2 && !l.dash).map((l) => { const [x1, y1] = td(l.a), [x2, y2] = td(l.b), a = (y2 - y1) / (x2 - x1); return { a, b: y1 - a * x1, l }; });
  // toạ độ đọc được gần một số nguyên hay một nửa (lệch dưới 0,01 đơn vị)
  const tron = (v) => { const r = Math.round(v * 2) / 2; assert.ok(Math.abs(v - r) < 0.01, ten + ": toạ độ " + v.toFixed(3) + " không rơi vào số nguyên hay số rưỡi"); return F(Math.round(v * 2), 2); };
  return { O, u, o, duong, diem: ch.map((c) => td(c.c)), tron, laDuong: (d, s) => { const v = bacNhat(s); return Math.abs(d.a - toNum(v.a)) < 0.005 && Math.abs(d.b - toNum(v.b)) < 0.01; } };
}
// bảng: các chữ xếp theo hàng (cùng đường chân chữ), trong hàng theo cột; khung chữ nhật và các đường kẻ hàng, kẻ cột
const docBang = (svg, ten) => {
  assert.ok(rects(svg).length === 1, ten + ": bảng có một khung");
  const hang = []; texts(svg).slice().sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0]).forEach((t) => { const h = hang.find((r) => Math.abs(r.y - t.at[1]) < 2); if (h) h.o.push(t); else hang.push({ y: t.at[1], o: [t] }); });
  const B = hang.map((h) => h.o.sort((a, b) => a.at[0] - b.at[0]));
  B.forEach((r) => assert.equal(r.length, B[0].length, ten + ": các hàng cùng số ô"));
  B[0].forEach((t, j) => B.forEach((r) => assert.ok(Math.abs(r[j].at[0] - t.at[0]) < 0.15, ten + ": chữ của một cột thẳng hàng")));
  return B.map((r) => r.map((t) => t.t));
};
/* hình chóp đều vẽ theo phép chiếu xiên như hình hộp của tests/toan7-ck2.js: x sang phải, z lên trên, y (vào trong) vẽ bằng nửa độ dài
   theo hướng (0,8; −0,6). Cạnh đáy AB ở phía trước, nằm ngang; C (và D) ở phía sau; O là tâm đáy (trọng tâm tam giác đáy, giao điểm hai đường
   chéo của hình vuông đáy); S ở ngay trên O. Mặt nhìn thấy: pháp tuyến hướng ra ngoài có tích vô hướng dương với hướng nhìn (0,4; −1; 0,3);
   cạnh nét liền khi có ít nhất một mặt kề nhìn thấy, còn lại nét đứt; SO (và hai đường chéo của đáy) nằm trong hình chóp nên nét đứt. */
const NHIN = [0.4, -1, 0.3];
const v3 = { sub: (a, b) => a.map((x, i) => x - b[i]), cr: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot: (a, b) => a.reduce((s_, x, i) => s_ + x * b[i], 0) };
function docChop(svg, n, ten) {
  const ch = circles(svg).filter((c) => c.r <= 4 && c.fill === "ink"), T = texts(svg), o = {};
  T.filter((t) => t.b && /^[A-Z]$/.test(t.t)).forEach((t) => { const c = tamChu(t), p = ch.slice().sort((a, b) => dist(a.c, c) - dist(b.c, c))[0];
    assert.ok(p && dist(p.c, c) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c; });
  const day = n === 3 ? ["A", "B", "C"] : ["A", "B", "C", "D"];
  assert.deepEqual(Object.keys(o).sort(), day.concat("O", "S").sort(), ten + ": các điểm có nhãn");
  assert.ok(Math.abs(o.A[1] - o.B[1]) < 0.15 && o.B[0] > o.A[0], ten + ": cạnh đáy AB nằm ngang, B bên phải A");
  const a = o.B[0] - o.A[0], sau = (v) => [0.4 * v, -0.3 * v], cong = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const dung = n === 4 ? { D: cong(o.A, sau(a)), C: cong(o.B, sau(a)), O: cong([(o.A[0] + o.B[0]) / 2, o.A[1]], sau(a / 2)) }
    : { C: cong([o.A[0] + a / 2, o.A[1]], sau((a * Math.sqrt(3)) / 2)), O: cong([o.A[0] + a / 2, o.A[1]], sau((a * Math.sqrt(3)) / 6)) };
  Object.entries(dung).forEach(([k, p]) => assert.ok(dist(o[k], p) < 0.15, ten + ": điểm " + k + " vẽ chưa đúng (đáy đều, phép chiếu xiên)"));
  const h = o.O[1] - o.S[1];
  assert.ok(Math.abs(o.S[0] - o.O[0]) < 0.15 && h > a / 2, ten + ": đỉnh S ở ngay trên tâm O của đáy");
  const M3 = n === 4 ? { A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0] } : { A: [0, 0, 0], B: [a, 0, 0], C: [a / 2, (a * Math.sqrt(3)) / 2, 0] };
  const tam3 = day.reduce((s_, k) => s_.map((x, i) => x + M3[k][i] / n), [0, 0, 0]); M3.S = [tam3[0], tam3[1], h];
  const giua = [tam3[0], tam3[1], h / 4];
  const thay = (mat) => { const nv = v3.cr(v3.sub(M3[mat[1]], M3[mat[0]]), v3.sub(M3[mat[2]], M3[mat[0]])), ra = v3.dot(nv, v3.sub(M3[mat[0]], giua)) > 0 ? nv : nv.map((x) => -x); return v3.dot(ra, NHIN) > 0; };
  const ben = day.map((k, i) => ["S", k, day[(i + 1) % n]]), mat = ben.concat([day]);
  const ke = (X, Y) => mat.filter((m_) => m_.includes(X) && m_.includes(Y));
  const L = lines(svg), net = (X, Y) => L.filter((l) => (dist(l.a, o[X]) < 0.15 && dist(l.b, o[Y]) < 0.15) || (dist(l.a, o[Y]) < 0.15 && dist(l.b, o[X]) < 0.15));
  const canh = day.map((k) => ["S", k]).concat(day.map((k, i) => [k, day[(i + 1) % n]]));
  canh.forEach(([X, Y]) => { const N = net(X, Y), thayDuoc = ke(X, Y).some(thay); assert.equal(N.length, 1, ten + ": cạnh " + X + Y + " vẽ đúng một nét");
    assert.equal(N[0].dash, !thayDuoc, ten + ": cạnh " + X + Y + (thayDuoc ? " nhìn thấy, vẽ nét liền" : " bị khuất, vẽ nét đứt")); assert.equal(N[0].w, thayDuoc ? 2 : 1.5, ten + ": độ dày nét " + X + Y); });
  assert.ok(net("S", "O").length === 1 && net("S", "O")[0].dash, ten + ": SO vẽ nét đứt");
  const so = L.length - canh.length - 1 - (n === 4 ? 2 : 0);
  if (n === 4) assert.ok(net("A", "C").length === 1 && net("B", "D").length === 1 && net("A", "C")[0].dash && net("B", "D")[0].dash, ten + ": hai đường chéo của đáy nét đứt");
  assert.equal(so, 0, ten + ": hình có nét thừa");
  return { o, thay, ke };
}
/* hình khai triển của hình chóp tứ giác đều: hình vuông vẽ nét đứt (nếp gấp), bốn tam giác cân vẽ nét liền ra phía ngoài bốn cạnh; một
   đường cao của tam giác (nét đứt mảnh, có kí hiệu góc vuông) ghi chiều cao, một cạnh hình vuông ghi độ dài; số ghi tỉ lệ với nét vẽ. */
function docKhaiTrien(svg, ten) {
  const L = lines(svg), gap = L.filter((l) => l.w === 1.5 && l.dash), vien = L.filter((l) => l.w === 2 && !l.dash), cao = L.filter((l) => l.w === 1 && l.dash);
  assert.ok(gap.length === 4 && vien.length === 8 && cao.length === 1, ten + ": 4 nếp gấp, 8 cạnh viền, 1 đường cao");
  const V = []; gap.forEach((l) => [l.a, l.b].forEach((p) => { if (!V.some((q) => dist(p, q) < 0.15)) V.push(p); }));
  assert.equal(V.length, 4, ten + ": nếp gấp là bốn cạnh của một tứ giác");
  const c = [V.reduce((s_, p) => s_ + p[0], 0) / 4, V.reduce((s_, p) => s_ + p[1], 0) / 4], Vs = V.slice().sort((p, q) => Math.atan2(p[1] - c[1], p[0] - c[0]) - Math.atan2(q[1] - c[1], q[0] - c[0]));
  const a = dist(Vs[0], Vs[1]);
  Vs.forEach((p, i) => { const q = Vs[(i + 1) % 4], r = Vs[(i + 2) % 4]; assert.ok(Math.abs(dist(p, q) - a) < 0.15 && Math.abs(goc(q, p, r) - 90) < 0.1, ten + ": nếp gấp là hình vuông"); });
  const dinh = []; vien.forEach((l) => [l.a, l.b].forEach((p) => { if (!Vs.some((q) => dist(p, q) < 0.15) && !dinh.some((q) => dist(p, q) < 0.15)) dinh.push(p); }));
  assert.equal(dinh.length, 4, ten + ": bốn đỉnh tam giác");
  let d = null;
  Vs.forEach((p, i) => { const q = Vs[(i + 1) % 4], m = mid(p, q), t = dinh.find((x) => vien.some((l) => (dist(l.a, x) < 0.15 && dist(l.b, p) < 0.15) || (dist(l.b, x) < 0.15 && dist(l.a, p) < 0.15)) && vien.some((l) => (dist(l.a, x) < 0.15 && dist(l.b, q) < 0.15) || (dist(l.b, x) < 0.15 && dist(l.a, q) < 0.15)));
    assert.ok(t, ten + ": thiếu tam giác ở cạnh " + i); assert.ok(Math.abs(dist(t, p) - dist(t, q)) < 0.15 && dist(t, c) > dist(m, c), ten + ": tam giác cân, nằm ngoài hình vuông");
    const h_ = dist(t, m); if (d === null) d = h_; assert.ok(Math.abs(h_ - d) < 0.15, ten + ": bốn tam giác bằng nhau"); });
  const k = cao[0], mk = Vs.map((p, i) => mid(p, Vs[(i + 1) % 4])).find((m) => dist(k.a, m) < 0.15 || dist(k.b, m) < 0.15);
  assert.ok(mk && Math.abs(dist(k.a, k.b) - d) < 0.15, ten + ": đường cao nối đỉnh tam giác với trung điểm cạnh hình vuông");
  const T = texts(svg).filter((t) => /^\d+(?:,\d+)? cm$/.test(t.t)).map((t) => ({ t, v: toNum(fr(t.t.replace(" cm", ""))), c: tamChu(t) }));
  assert.equal(T.length, 2, ten + ": ghi hai độ dài");
  const tCao = T.slice().sort((x, y) => dDoan(x.c, k.a, k.b) - dDoan(y.c, k.a, k.b))[0], tCanh = T.find((x) => x !== tCao);
  assert.ok(dDoan(tCao.c, k.a, k.b) < 14, ten + ": chiều cao ghi cạnh đường cao");
  assert.ok(Math.abs(a / tCanh.v - d / tCao.v) < 0.01 * (a / tCanh.v), ten + ": số ghi không tỉ lệ với nét vẽ");
  return { canh: fr(tCanh.t.t.replace(" cm", "")), cao: fr(tCao.t.t.replace(" cm", "")) };
}
// bảng tính chất của hình chóp tam giác đều (Bài 38): mỗi ý đúng hay sai
const TINH_CHAT_CHOP3 = { "Hình chóp có 4 mặt bên": false, "Mỗi mặt bên luôn là một tam giác đều": false, "SA = SB = SC": true, "Mặt đáy ABC là tam giác đều": true };
// đại lượng y là hàm số của x hay không (Bài 27): với mỗi giá trị của x có đúng một giá trị của y
const KHONG_HS = ["x là một số dương, y là số thoả mãn y² = x"], LA_HS = ["x là cạnh của một hình vuông, y là chu vi của hình vuông đó",
  "x là số quyển vở cùng loại đã mua, y là số tiền phải trả", "x là số giờ đã đi, y là quãng đường đi được với vận tốc không đổi"];
// phần trong tứ giác (vị trí tương đối ở cột phải) của câu nối không ứng với ô trái nào
const NOI_THUA = "cắt nhau tại một điểm trên trục hoành";
/* câu dùng để tự thử bộ dò lộ đáp án: lời giải câu khác có “là 180”, “bằng 16,5”, “là 2/45”, cả hai vế một cặp nối; không bắt hệ số, thừa số */
const TU_THU = { khac: "Đồ thị của hàm số y = −4x + 32 cắt trục hoành", lo: [
  ["Chu vi của một khu vườn hình chữ nhật là 56 m", "Diện tích tính được là 180 m².", ["180"]],
  ["Trong hình vẽ, các góc bằng nhau được đánh dấu", "Độ dài cần tìm bằng 16,5 cm.", ["16,5"]],
  ["Bạn Hùng nghĩ ngẫu nhiên một số có hai chữ số", "Xác suất đó là 2/45.", ["2/45"]],
  ["Nối mỗi cặp đường thẳng ở cột trái", "Hai đường thẳng y = 2x + 3 và y = 2x − 1 song song.", ["y = 2x + 3 và y = 2x − 1 → song song"]],
  ["Chu vi của một khu vườn hình chữ nhật là 56 m", "Nhân hai vế với 180x − 1.", []]] };
const CHECKS = [
  /* Phân thức đại số */
  { has: "Phân thức nào dưới đây xác định tại x = 2?", right: (q) => motLuaChon(q, (o) => xacDinh(PT(o), xs(q, /tại x = (\S+)\?$/)[0])) },
  { has: "Đa thức 2x − 5 cũng là một phân thức", right: (q) => motLuaChon(q, (o) => { let m;
    if ((m = /^Đa thức (.+) cũng là một phân thức$/.exec(o))) { P(m[1]); return true; }
    if ((m = /^Số (\d+) không phải là một phân thức$/.exec(o))) return false;
    if ((m = /^Phân thức (.+)\/\((.+)\) có tử thức là (.+)$/.exec(o))) return pEq(P(m[1]), P(m[3]));
    if ((m = /^Phân thức (.+) xác định tại x = (\S+)$/.exec(o))) return xacDinh(PT(m[1]), m[2]);
    throw new Error("lựa chọn lạ: " + o); }) },
  /* Tính chất cơ bản của phân thức đại số */
  { has: "phân thức (x²y − xy²)/(x² − y²) sau khi rút gọn bằng", right: (q) => { const a = PT(xs(q, /phân thức (.+) sau khi/)[0]); const o = motLuaChon(q, (s) => fEq(PT(s), a));
    const [t, m] = o.split("/"); assert.ok(laDon(P(t)) && !P(m.replace(/[()]/g, "")).has("x1y1"), "đáp án đã rút gọn: tử là đơn thức, mẫu không còn nhân tử chung với tử"); return o; } },
  { has: "(3x + 3)/(x² − 1) = 3/(x − 1)", right: (q) => q.o.map((s) => ptDung(s)) },
  /* Phép cộng và phép trừ phân thức đại số */
  { has: "Tổng 2/(x + 3) + 1/(x − 3)", right: (q) => { const [a, b] = xs(q, /Tổng (.+) \+ (1\/\(x − 3\))/); return motLuaChon(q, (o) => fEq(PT(o), fAdd(PT(a), PT(b)))); } },
  { has: "Rút gọn biểu thức B = (x² + 1)/(x − 1) − 2x/(x − 1)", right: (q) => { const [e, x] = xs(q, /B = (.+) với x ≠ 1, rồi tính giá trị của B tại x = (\d+)\.$/); assert.deepEqual(nghiemX(PT(e).d).map(str), ["1"], "điều kiện x ≠ 1"); return fVal(PT(e), x); } },
  /* Phép nhân và phép chia phân thức đại số */
  { has: "Cho biểu thức A = (x² − 4x)/(x + 1) · (x² − 1)/(x² − 16)", right: (q) => { const [e, dk, x] = xs(q, /A = (.+) với (x ≠ .+)\. Rút gọn A rồi tính giá trị của A tại x = (\d+)\.$/); assert.ok(dkxdLa(PT(e), dk.replace(/,/g, " và").replace(/ và và/g, " và")), "điều kiện xác định đủ"); return fVal(PT(e), x); } },
  { has: "Cho biểu thức Q = (x² + 2x)/(x − 3) · (x² − 9)/(x² − 4)", right: (q) => { const [e, dk] = xs(q, /Q = (.+) \(x khác (.+)\)\. Mỗi ý/), Q = PT(e); assert.deepEqual(dk.split(/, | và /).map((v) => str(fr(v))).sort(), nghiemX(Q.d).map(str).sort(), "điều kiện xác định đủ");
    return q.o.map((s) => { let m;
      if ((m = /^Rút gọn được Q = (.+)$/.exec(s))) return fEq(PT(m[1]), Q);
      if ((m = /^Giá trị của Q tại x = (\S+) là (\S+)$/.exec(s))) return eq(fVal(Q, m[1]), fr(m[2]));
      if ((m = /^Q = 0 khi x = (\S+)$/.exec(s))) return xacDinh(Q, m[1]) && fVal(Q, m[1]).n === 0;
      throw new Error("ý lạ: " + s); }); } },
  /* Phương trình bậc nhất một ẩn */
  { has: "Áp dụng quy tắc chuyển vế, từ phương trình 4x − 7 = 9 ta được", right: (q) => { const n0 = giaiPT(xs(q, /phương trình (.+) ta được$/)[0]); return motLuaChon(q, (o) => { const r = thuGiai(o); return r !== null && eq(r, n0) && /^4x = /.test(o); }); } },
  { has: "Giá trị nào của x dưới đây thoả mãn phương trình 3x − 5 = x + 9?", right: (q) => { const n0 = giaiPT(xs(q, /phương trình (.+)\?$/)[0]); return motLuaChon(q, (o) => eq(fr(o), n0)); } },
  /* Giải bài toán bằng cách lập phương trình */
  { has: "Chu vi của một khu vườn hình chữ nhật là 56 m", right: (q) => { const cv = F(soCau(q, /là (\d+) m\./)), t = F(soCau(q, /thêm (\d+) m/)); assert.equal(soCau(q, /đi (\d+) m/), toNum(t));
    const r = div(sub(div(cv, F(2)), mul(F(2), t)), F(2)), d = sub(div(cv, F(2)), r); assert.ok(eq(add(r, t), sub(d, t)) && r.n > 0, "thành hình vuông"); return mul(r, d); } },
  { has: "Tháng Năm, một cửa hàng bán được một số chiếc quạt điện", right: (q) => { const p = soCau(q, /nhiều hơn tháng Năm (\d+)%/), T = soCau(q, /bán được (\d+) chiếc\./); const x = giaiPT("x + " + fmtDec(F(100 + p, 100)) + "x = " + T); assert.ok(isInt(x)); return x; } },
  /* Khái niệm hàm số và đồ thị của hàm số */
  { has: "Cho hàm số y = f(x) = 2x² − 3. Giá trị f(−2) bằng", right: (q) => { const [e, x] = xs(q, /f\(x\) = (.+)\. Giá trị f\((\S+)\) bằng$/); return motLuaChon(q, (o) => eq(fr(o), giaTri(P(e), { x: fr(x) }))); } },
  { has: "Trong mặt phẳng toạ độ Oxy ở hình vẽ, điểm nào có toạ độ (−3; 2)?", right: (q) => { const D = docTruc(doc(q), "bốn điểm"), [x, y] = toaDo(xs(q, /toạ độ (\(.+\))\?$/)[0]);
    return motLuaChon(q, (o) => { const p = D.o[o.replace("Điểm ", "")]; return eq(D.tron(p[0]), x) && eq(D.tron(p[1]), y); }); } },
  { has: "Cho hàm số y = f(x) = x² − 2x. Mỗi ý sau đúng hay sai?", right: (q) => { const f = P(xs(q, /f\(x\) = (.+)\. Mỗi ý/)[0]), gt = (t) => { const m = /^f\((\S+)\)$/.exec(t.trim()); return m ? giaTri(f, { x: fr(m[1]) }) : fr(t); };
    return q.o.map((s) => { const [l, r] = s.split(" = "); return eq(gt(l), gt(r)); }); } },
  { has: "phải trả khi mua x kg táo được cho bởi công thức y = 45x", right: (q) => giaTri(vePhai(xs(q, /công thức (y = .+)\. Tính/)[0]), { x: fr(xs(q, /khi x = (\d+)\./)[0]) }) },
  { has: "Hoành độ và tung độ của điểm N(−6; 2) lần lượt là", right: (q) => { const [x, y] = toaDo(xs(q, /điểm N(\(.+\)) lần lượt/)[0]); return motLuaChon(q, (o) => { const [a, b] = o.split(" và ").map(fr); return eq(a, x) && eq(b, y); }); } },
  { has: "Điểm nào dưới đây thuộc đồ thị của hàm số y = x² + 1?", right: (q) => motLuaChon(q, (o) => thuocDT(toaDo(o), xs(q, /hàm số (y = .+)\?$/)[0])) },
  { has: "Điểm A(−3; 5) nằm ở góc phần tư thứ mấy", right: (q) => { const [x, y] = toaDo(xs(q, /A(\(.+\)) nằm/)[0]), g = x.n > 0 ? (y.n > 0 ? "I" : "IV") : y.n > 0 ? "II" : "III"; assert.ok(x.n && y.n, "điểm không nằm trên trục"); return motLuaChon(q, (o) => o === "Góc phần tư thứ " + g); } },
  { has: "Trường hợp nào dưới đây cho y không phải là hàm số của x?", right: (q) => { q.o.forEach((o) => assert.ok(KHONG_HS.includes(o) || LA_HS.includes(o), "lựa chọn có trong bảng: " + o));
    assert.deepEqual([F(2), F(-2)].filter((y) => eq(binh(y), F(4))).length, 2, "x = 4 cho hai giá trị của y"); return motLuaChon(q, (o) => KHONG_HS.includes(o)); } },
  { has: "Hàm số y = f(x) được cho bằng bảng dưới đây. Khi f(x) = −2 thì x bằng bao nhiêu?", right: (q) => { const B = docBang(doc(q), "bảng hàm số"); assert.deepEqual([B[0][0], B[1][0]], ["x", "y"]);
    const v = fr(xs(q, /Khi f\(x\) = (\S+) thì x/)[0]), j = B[1].slice(1).map((t, i) => [fr(t), i + 1]).filter(([y]) => eq(y, v)); assert.equal(j.length, 1, "đúng một cột"); return fr(B[0][j[0][1]]); } },
  { has: "Cho hàm số y = f(x) = 1 − x². Tính f(3).", right: (q) => { const [e, x] = xs(q, /f\(x\) = (.+)\. Tính f\((\S+)\)\.$/); return giaTri(P(e), { x: fr(x) }); } },
  /* Hàm số bậc nhất và đồ thị của hàm số bậc nhất */
  { has: "Cho hàm số bậc nhất y = −2x + 6. Mỗi ý sau đúng hay sai?", right: (q) => { const s = xs(q, /bậc nhất (y = .+)\. Mỗi ý/)[0], v = bacNhat(s); assert.ok(v.a.n !== 0);
    return q.o.map((t) => { let m;
      if ((m = /^Hệ số của x là (\S+)$/.exec(t))) return eq(v.a, fr(m[1]));
      if ((m = /^Đồ thị của hàm số đi qua điểm (\(.+\))$/.exec(t))) return thuocDT(toaDo(m[1]), s);
      if ((m = /^Đồ thị của hàm số cắt trục tung tại điểm (\(.+\))$/.exec(t))) { const p = toaDo(m[1]); return p[0].n === 0 && thuocDT(p, s); }
      if ((m = /^Đồ thị của hàm số cắt trục hoành tại điểm (\(.+\))$/.exec(t))) { const p = toaDo(m[1]); return p[1].n === 0 && thuocDT(p, s); }
      throw new Error("ý lạ: " + t); }); } },
  { has: "Đường thẳng d trong hình vẽ là đồ thị của hàm số nào dưới đây?", right: (q) => { const D = docTruc(doc(q), "đường thẳng d"); assert.equal(D.duong.length, 1, "một đường thẳng");
    assert.deepEqual(D.diem.map((p) => p.map((v) => str(D.tron(v))).join("; ")).sort(), ["0; 3", "1; 0"], "đánh dấu giao điểm với hai trục");
    return motLuaChon(q, (o) => D.laDuong(D.duong[0], o)); } },
  { has: "Với giá trị nào của m thì hàm số y = (m − 3)x + 2 là hàm số bậc nhất?", right: (q) => { const s = xs(q, /hàm số (y = .+) là hàm số bậc nhất\?$/)[0], z = NGUYEN.filter((m) => bacNhat(theo(s, "m", m)).a.n === 0);
    assert.equal(z.length, 1); return motLuaChon(q, (o) => { const f = dieuKien(o); return NGUYEN.every((m) => f(m) === !z.includes(m)); }); } },
  { has: "Đồ thị của hàm số y = 3x + b đi qua điểm M(−2; 1). Tìm b.", right: (q) => { const [x, y] = toaDo(xs(q, /điểm M(\(.+\))\./)[0]), a = fr(xs(q, /y = (\S+)x \+ b/)[0]); return sub(y, mul(a, x)); } },
  { has: "Một bể chứa 200 lít nước. Khi mở van xả", right: (q) => { const s = xs(q, /là (y = .+?)\. Sau/)[0], v = bacNhat(s); assert.ok(eq(v.b, F(soCau(q, /chứa (\d+) lít/))) && eq(v.a, F(-soCau(q, /có (\d+) lít chảy ra/))), "công thức khớp số liệu");
    return giaiPT(s.replace("y = ", "") + " = " + soCau(q, /còn (\d+) lít\?$/)); } },
  { has: "Đồ thị của hàm số y = −4x + 32 cắt trục hoành tại điểm có hoành độ", right: (q) => giaiPT(xs(q, /hàm số y = (.+) cắt/)[0] + " = 0") },
  { has: "Giá thuê một chiếc thuyền kayak", right: (q) => { const s = xs(q, /là (y = .+?)\. Bạn Hải/)[0], v = bacNhat(s); assert.ok(eq(v.b, F(soCau(q, /gồm (\d+) nghìn/))) && eq(v.a, F(soCau(q, /và (\d+) nghìn đồng cho mỗi giờ/))), "công thức khớp số liệu");
    return giaiPT(s.replace("y = ", "") + " = " + soCau(q, /trả (\d+) nghìn/)); } },
  { has: "Đồ thị của hai hàm số y = 2x + 5 và y = −x + 5 cắt nhau tại điểm", right: (q) => { const [a, b] = xs(q, /hàm số (y = .+) và (y = .+) cắt nhau/); return motLuaChon(q, (o) => thuocDT(toaDo(o), a) && thuocDT(toaDo(o), b)); } },
  { has: "đi qua hai điểm (0; −1) và (2; 5). Hàm số có đồ thị là đường thẳng đó là", right: (q) => { const [p1, p2] = xs(q, /hai điểm (\(.+?\)) và (\(.+?\))\./).map(toaDo); return motLuaChon(q, (o) => thuocDT(p1, o) && thuocDT(p2, o)); } },
  { has: "Cho hàm số bậc nhất y = f(x) = 9x − 2. Tính f(4) − f(1).", right: (q) => { const [e, a, b] = xs(q, /f\(x\) = (.+)\. Tính f\((\S+)\) − f\((\S+)\)\.$/); return sub(giaTri(P(e), { x: fr(a) }), giaTri(P(e), { x: fr(b) })); } },
  /* Hệ số góc của đường thẳng */
  { has: "Tìm m để đường thẳng y = (2m − 1)x + 3 song song với đường thẳng y = 5x − 2.", right: (q) => { const [d1, d2] = xs(q, /đường thẳng (y = .+) song song với đường thẳng (y = .+)\.$/);
    const m = NGUYEN.filter((v) => { const s = theo(d1, "m", v); return bacNhat(s).a.n !== 0 && viTri(s, d2) === "song song"; }); assert.equal(m.length, 1); return F(m[0]); } },
  { has: "Đường thẳng song song với đường thẳng y = −2x + 1 và đi qua điểm M(2; 3) là", right: (q) => { const d = xs(q, /đường thẳng (y = .+) và đi qua/)[0], p = toaDo(xs(q, /điểm M(\(.+\)) là$/)[0]); return motLuaChon(q, (o) => viTri(o, d) === "song song" && thuocDT(p, o)); } },
  { has: "có hệ số góc bằng −3 và đi qua điểm (2; −1). Tìm b.", right: (q) => { const a = fr(xs(q, /hệ số góc bằng (\S+) và/)[0]), [x, y] = toaDo(xs(q, /điểm (\(.+\))\. Tìm b/)[0]); return sub(y, mul(a, x)); } },
  { has: "tạo với trục Ox một góc tù khi", right: (q) => { const s = xs(q, /Đường thẳng (y = .+) \(m ≠ \d+\) tạo/)[0], tu_ = NGUYEN.filter((m) => bacNhat(theo(s, "m", m)).a.n !== 0);
    return motLuaChon(q, (o) => { const f = dieuKien(o); return tu_.every((m) => f(m) === (cmp(bacNhat(theo(s, "m", m)).a, F(0)) < 0)); }); } },
  { has: "song song với đường thẳng y = 4x và cắt trục tung tại điểm có tung độ −3. Tính a + b.", right: (q) => { const a = bacNhat(xs(q, /đường thẳng (y = \S+) và cắt/)[0]).a, b = fr(xs(q, /tung độ (\S+)\. Tính/)[0]); assert.ok(b.n !== 0, "không trùng"); return add(a, b); } },
  { has: "Cho ba đường thẳng (d): y = 2x + 1, (d′): y = 2x − 5 và (d″): y = −x + 1.", right: (q) => { const D = {}; for (const m of q.q.matchAll(/\((d[′″]?)\): (y = [^,]+?)(?:,| và|\. Mỗi)/g)) D[m[1]] = m[2]; assert.equal(Object.keys(D).length, 3);
    return q.o.map((s) => { let m;
      if ((m = /^\((d[′″]?)\) song song với \((d[′″]?)\)$/.exec(s))) return viTri(D[m[1]], D[m[2]]) === "song song";
      if ((m = /^Hệ số góc của \((d[′″]?)\) là (\S+)$/.exec(s))) return eq(bacNhat(D[m[1]]).a, fr(m[2]));
      if ((m = /^\((d[′″]?)\) và \((d[′″]?)\) cắt nhau tại một điểm nằm trên trục tung$/.exec(s))) return viTri(D[m[1]], D[m[2]]) === "cắt nhau" && eq(bacNhat(D[m[1]]).b, bacNhat(D[m[2]]).b);
      throw new Error("ý lạ: " + s); }); } },
  { has: "Tìm m để đường thẳng y = (m − 1)x + 4 song song với đường thẳng đi qua hai điểm (0; 1) và (2; 7).", right: (q) => { const d1 = xs(q, /đường thẳng (y = .+) song song/)[0], [p1, p2] = xs(q, /hai điểm (\(.+?\)) và (\(.+?\))\.$/).map(toaDo);
    assert.equal(p1[0].n, 0, "một điểm nằm trên trục tung"); const a = div(sub(p2[1], p1[1]), p2[0]), d2 = "y = " + str(a) + "x + " + str(p1[1]);
    const m = NGUYEN.filter((v) => { const s = theo(d1, "m", v); return bacNhat(s).a.n !== 0 && viTri(s, d2) === "song song"; }); assert.equal(m.length, 1); return F(m[0]); } },
  { has: "Trong hình vẽ, đường thẳng d song song với đường thẳng y = x + 1 và cắt trục hoành tại điểm A.", right: (q) => { const D = docTruc(doc(q), "hai đường thẳng song song"), goc_ = xs(q, /đường thẳng (y = x \+ 1) và/)[0];
    assert.equal(D.duong.length, 2, "hai đường thẳng"); const d0 = D.duong.find((d) => D.laDuong(d, goc_)), d = D.duong.find((x) => x !== d0); assert.ok(d0 && d, "có đường thẳng y = x + 1");
    const A = D.o.A.map(D.tron); assert.equal(A[1].n, 0, "A trên trục hoành"); assert.ok(Math.abs(d.a * toNum(A[0]) + d.b) < 0.02, "A thuộc d");
    const o = motLuaChon(q, (s) => viTri(s, goc_) === "song song" && thuocDT(A, s)); assert.ok(D.laDuong(d, o), "đường thẳng d vẽ đúng"); return o; } },
  { has: "Hai đường thẳng y = (k + 2)x + 3 và y = 4x + k (k ≠ −2) trùng nhau khi", right: (q) => { const [a, b] = xs(q, /thẳng (y = .+) và (y = .+) \(k ≠/), k = NGUYEN.filter((v) => v !== -2 && viTri(theo(a, "k", v), theo(b, "k", v)) === "trùng nhau");
    assert.ok(NGUYEN.some((v) => v !== -2 && viTri(theo(a, "k", v), theo(b, "k", v)) === "song song"), "có giá trị k làm hai đường thẳng song song");
    return motLuaChon(q, (o) => (k.length ? false : o === "không có giá trị nào của k")); } },
  { has: "Nối mỗi cặp đường thẳng ở cột trái với vị trí tương đối", right: (q) => { const r = q.l.map((l) => { const [s1, s2] = l.split(" và "); return viTri(s1, s2); });
    q.l.forEach((l) => { const [s1, s2] = l.split(" và "), u = bacNhat(s1), v = bacNhat(s2); if (!eq(u.a, v.a)) { const x = div(sub(v.b, u.b), sub(u.a, v.a)); assert.ok(giaTri(vePhai(s1), { x }).n !== 0, "ô thừa “" + NOI_THUA + "” không ứng với ô trái nào"); } });
    assert.ok(q.r.slice(q.l.length).every((x) => x === NOI_THUA), "ô thừa"); return r; } },
  /* Kết quả có thể và kết quả thuận lợi */
  { has: "các số nguyên tố nhỏ hơn 20 để làm mật mã", right: (q) => motLuaChon(q, (o) => +o === tu(1, 19).filter(ngTo).length) },
  { has: "Một hộp bút có 5 bút bi xanh, 3 bút bi đen và 2 bút bi đỏ", right: (q) => { const c = { xanh: soCau(q, /có (\d+) bút bi xanh/), đen: soCau(q, /(\d+) bút bi đen/), đỏ: soCau(q, /(\d+) bút bi đỏ/) }, tong = c.xanh + c.đen + c.đỏ;
    return q.o.map((s) => { let m;
      if ((m = /^Có (\d+) kết quả thuận lợi cho biến cố “Lấy được bút (xanh|đen|đỏ)”$/.exec(s))) return +m[1] === c[m[2]];
      if ((m = /^Có (\d+) kết quả thuận lợi cho biến cố “Lấy được bút không phải màu (xanh|đen|đỏ)”$/.exec(s))) return +m[1] === tong - c[m[2]];
      if ((m = /^Có (\d+) kết quả có thể$/.exec(s))) return +m[1] === tong;
      if (/^Biến cố “Lấy được bút màu tím” không có kết quả thuận lợi nào$/.test(s)) return !("tím" in c);
      throw new Error("ý lạ: " + s); }); } },
  { has: "Sáu tấm thẻ giống nhau lần lượt ghi các số 3; 5; 6; 8; 10; 13", right: (q) => { const so = xs(q, /các số ((?:\d+; )+\d+) được/)[0].split("; ").map(Number); assert.equal(so.length, 6); return motLuaChon(q, (o) => o === so.filter((n) => n % 2 === 0).join("; ")); } },
  { has: "Một hộp có 25 viên bi được đánh số từ 1 đến 25", right: (q) => F(tu(1, soCau(q, /đến (\d+)\./)).filter((n) => n % 2 === 1 && n % 3 === 0).length) },
  { has: "Lớp 8C có 18 bạn nam và 19 bạn nữ", right: (q) => F(soCau(q, /và (\d+) bạn nữ/)) },
  { has: "Một đĩa quay có mũi tên được chia thành 8 hình quạt bằng nhau", right: (q) => { const k = soCau(q, /chia hết cho (\d+)”/); return motLuaChon(q, (o) => o === tu(1, soCau(q, /thành (\d+) hình quạt/)).filter((n) => n % k === 0).join("; ")); } },
  { has: "Biến cố nào dưới đây có đúng 3 kết quả thuận lợi?", right: (q) => { q.o.forEach((o) => assert.ok(o in BIEN_CO_XX, "lựa chọn có trong bảng: " + o)); return motLuaChon(q, (o) => XUC_XAC.filter(BIEN_CO_XX[o]).length === 3); } },
  { has: "Máy tính hiện ngẫu nhiên một số có hai chữ số", right: (q) => F(tu(10, 99).filter((n) => n % soCau(q, /chia hết cho (\d+)”/) === 0).length) },
  { has: "Bạn An lập các số có hai chữ số khác nhau từ ba chữ số 1; 2; 3", right: (q) => { const c = [1, 2, 3], so = c.flatMap((a) => c.filter((b) => b !== a).map((b) => 10 * a + b)); return F(so.filter((n) => n > soCau(q, /lớn hơn (\d+)”/)).length); } },
  { has: "Bạn Mai chọn ngẫu nhiên một ngày trong tháng Tư (có 30 ngày)", right: (q) => { const thu = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"], d1 = thu.indexOf(xs(q, /ngày 1 tháng Tư là (thứ \S+)\./)[0]);
    assert.ok(d1 >= 0); return F(tu(1, 30).filter((d) => (d1 + d - 1) % 7 === 6).length); } },
  /* Cách tính xác suất của biến cố bằng tỉ số */
  { has: "Trong túi có 3 viên kẹo vị cam và 7 viên kẹo vị dâu", right: (q) => { const a = soCau(q, /có (\d+) viên kẹo vị cam/), b = soCau(q, /và (\d+) viên kẹo vị dâu/); return motLuaChon(q, (o) => eq(fr(o), F(a, a + b))); } },
  { has: "Lớp 8B có 40 học sinh, trong đó có 12 bạn đeo kính", right: (q) => { const n = soCau(q, /có (\d+) học sinh/), k = soCau(q, /có (\d+) bạn đeo kính/); return F(n - k, n); } },
  { has: "Hai mươi tấm thẻ giống nhau, mỗi tấm mang một số từ 1 đến 20", right: (q) => motLuaChon(q, (o) => eq(fr(o), xacSuat(tu(1, 20), (n) => n % 2 === 0 && n % 3 === 0))) },
  { has: "Trong một thùng có 55 quả bóng màu đỏ và màu vàng", right: (q) => { const k = mul(F(soCau(q, /có (\d+) quả bóng/)), fr(xs(q, /bóng đỏ là (\S+)\./)[0])); assert.ok(isInt(k)); return k; } },
  { has: "Một đĩa có 7 chiếc bánh nhân đậu và 5 chiếc bánh nhân thịt", right: (q) => { const a = soCau(q, /có (\d+) chiếc bánh nhân đậu/), b = soCau(q, /và (\d+) chiếc bánh nhân thịt/); return motLuaChon(q, (o) => eq(fr(o), F(b, a + b))); } },
  { has: "Câu lạc bộ bơi xếp ngẫu nhiên cho bạn Lan", right: () => xacSuat(["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"], (t) => t === "thứ Bảy" || t === "Chủ nhật") },
  { has: "Bánh xe trò chơi gồm 10 ô bằng nhau", right: (q) => motLuaChon(q, (o) => eq(fr(o), xacSuat(tu(1, soCau(q, /gồm (\d+) ô/)), (n) => n > soCau(q, /lớn hơn (\d+) là$/)))) },
  { has: "Bạn Hùng nghĩ ngẫu nhiên một số có hai chữ số", right: (q) => xacSuat(tu(10, 99), (n) => Math.floor(n / 10) + (n % 10) === soCau(q, /nghĩ bằng (\d+)\./)) },
  { has: "Mười sáu tấm thẻ giống nhau mang các số từ 1 đến 16", right: (q) => { const ds = tu(1, soCau(q, /đến (\d+) được/)); return q.o.map((s) => { const m = /^Xác suất để thẻ rút ra mang số (.+) là (\S+)$/.exec(s); assert.ok(m && m[1] in TINH_CHAT_SO, "ý lạ: " + s); return eq(xacSuat(ds, TINH_CHAT_SO[m[1]]), fr(m[2])); }); } },
  { has: "Xếp bốn biến cố dưới đây theo xác suất, biến cố có xác suất bé nhất đứng đầu.", right: (q) => { const c = { đỏ: soCau(q, /có (\d+) viên bi đỏ/), xanh: soCau(q, /(\d+) viên bi xanh/), vàng: soCau(q, /(\d+) viên bi vàng/) }, tong = c.đỏ + c.xanh + c.vàng;
    const p = (s) => { let m; if ((m = /^Lấy được bi (đỏ|xanh|vàng)$/.exec(s))) return F(c[m[1]], tong); if ((m = /^Lấy được bi không phải màu (đỏ|xanh|vàng)$/.exec(s))) return F(tong - c[m[1]], tong); throw new Error("biến cố lạ: " + s); };
    const o = q.o.slice().sort((a, b) => cmp(p(a), p(b))); o.slice(1).forEach((s, i) => assert.ok(cmp(p(o[i]), p(s)) < 0, "hai biến cố cùng xác suất")); return o; } },
  /* Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng */
  { has: "Bạn Minh gieo một con xúc xắc 50 lần", right: (q) => { const B = docBang(doc(q), "bảng xúc xắc"), n = soCau(q, /xúc xắc (\d+) lần/); assert.deepEqual(B[0], ["Số chấm", "1", "2", "3", "4", "5", "6"]); assert.equal(B[1][0], "Số lần");
    const lan = B[1].slice(1).map(Number); assert.equal(lan.reduce((s_, v) => s_ + v, 0), n, "tổng số lần bằng số lần gieo"); return F(lan.filter((_, i) => (i + 1) % 2 === 0).reduce((s_, v) => s_ + v, 0), n); } },
  { has: "Trong một hộp kín có 40 viên bi", right: (q) => { const N = soCau(q, /có (\d+) viên bi/), n = soCau(q, /sau (\d+) lần bốc/), k = soCau(q, /có (\d+) lần ra bi đỏ/), v = F(N * k, n); assert.ok(isInt(v)); return v; } },
  { has: "Một xạ thủ bắn 40 phát súng vào bia", right: (q) => F(soCau(q, /có (\d+) phát trúng/), soCau(q, /bắn (\d+) phát/)) },
  { has: "Gieo thử 200 hạt đậu xanh", right: (q) => { const v = mul(F(toNum(fr(xs(q, /gieo (\d[\d ]*\d) hạt đậu xanh cùng loại/)[0]))), F(soCau(q, /thấy (\d+) hạt nảy mầm/), soCau(q, /Gieo thử (\d+) hạt/))); assert.ok(isInt(v)); return v; } },
  { has: "Bạn Tâm tung một đồng xu 200 lần", right: (q) => { const n = soCau(q, /đồng xu (\d+) lần/); return F(n - soCau(q, /được (\d+) lần mặt ngửa/), n); } },
  { has: "Bạn Nga bốc một viên bi từ hộp", right: (q) => { const n = soCau(q, /sau (\d+) lần/), x = soCau(q, /(\d+) lần ra bi xanh/), d = soCau(q, /(\d+) lần ra bi đỏ/), v = soCau(q, /(\d+) lần ra bi vàng/); assert.equal(x + d + v, n); return F(x + v, n); } },
  { has: "Để ước lượng số cá trong một hồ", right: (q) => { const a = soCau(q, /bắt (\d+) con cá, đánh dấu/), b = soCau(q, /ngẫu nhiên (\d+) con cá/), k = soCau(q, /có (\d+) con được đánh dấu/), v = F(a * b, k); assert.ok(isInt(v)); return v; } },
  { has: "Một cửa hàng ghi nhận trong 250 khách vào xem hàng", right: (q) => { const n = soCau(q, /trong (\d+) khách/), k = soCau(q, /có (\d+) khách mua/), N = toNum(fr(xs(q, /có (\d[\d ]*\d) khách vào xem hàng\. Hãy/)[0])), v = F(N * k, n); assert.ok(isInt(v)); return v; } },
  { has: "Một trạm khí tượng theo dõi 120 ngày liên tiếp", right: (q) => { const n = soCau(q, /theo dõi (\d+) ngày/), k = soCau(q, /có (\d+) ngày có mưa/), p = F(k, n);
    return q.o.map((s) => { let m;
      if ((m = /^Xác suất thực nghiệm của biến cố “Ngày có mưa” là (\S+)$/.exec(s))) return eq(fr(m[1]), p);
      if ((m = /^Xác suất thực nghiệm của biến cố “Ngày không mưa” là (\S+)$/.exec(s))) return eq(fr(m[1]), sub(F(1), p));
      if ((m = /^Trong (\d+) ngày(?: tới)?, có thể dự đoán có khoảng (\d+) ngày có mưa$/.exec(s))) return eq(mul(F(+m[1]), p), fr(m[2]));
      throw new Error("ý lạ: " + s); }); } },
  { has: "Quan sát 250 người đi xe máy qua một ngã tư", right: (q) => { const n = soCau(q, /Quan sát (\d+) người/), k = n - soCau(q, /thấy (\d+) người đội/), N = toNum(fr(xs(q, /trong (\d[\d ]*\d) người đi xe máy/)[0])), v = F(N * k, n); assert.ok(isInt(v)); return v; } },
  /* Hai tam giác đồng dạng */
  { has: "Cho ΔDEF ∽ ΔMNP theo tỉ số đồng dạng 3. Biết MN = 2 cm thì cạnh DE dài", right: (q) => { const T = tuongUng(q.q), k = fr(xs(q, /tỉ số đồng dạng (\S+)\. Biết/)[0]); assert.ok(tiLeDung(T, "DE/MN = EF/NP"));
    return motLuaChon(q, (o) => eq(fr(o.replace(/ cm$/, "")), mul(k, canhDe(q.q).MN))); } },
  { has: "Cho ΔGHK ∽ ΔUVW theo tỉ số đồng dạng 4/7. Khi đó ΔUVW ∽ ΔGHK theo tỉ số", right: (q) => motLuaChon(q, (o) => eq(fr(o), div(F(1), fr(xs(q, /tỉ số đồng dạng (\S+)\. Khi đó/)[0])))) },
  /* Ba trường hợp đồng dạng của hai tam giác */
  { has: "Trong hình vẽ, các góc bằng nhau được đánh dấu bằng những cung giống nhau. Tính độ dài cạnh NP (cm).", right: (q) => { const svg = doc(q), Hh = docHinh(svg, "đồng dạng"), D = doDai(svg, Hh, "đồng dạng"), g = daiGhi(D, "đồng dạng"), o = Hh.o;
    assert.ok(cungTai(svg, o.A, o.B, o.C) === 1 && cungTai(svg, o.M, o.N, o.P) === 1 && cungTai(svg, o.B, o.C, o.A) === 2 && cungTai(svg, o.N, o.P, o.M) === 2, "cung đánh dấu góc A, M (một cung) và góc B, N (hai cung)");
    assert.ok(Math.abs(Hh.gocTen("BAC") - Hh.gocTen("NMP")) < 0.3 && Math.abs(Hh.gocTen("ABC") - Hh.gocTen("MNP")) < 0.3, "góc đánh dấu bằng nhau thì vẽ bằng nhau");
    const k = div(fr(String(g("MN"))), fr(String(g("AB")))); assert.ok(Math.abs(doanH(Hh, "NP") / doanH(Hh, "BC") - toNum(k)) < 0.01, "NP vẽ đúng tỉ lệ"); return mul(fr(String(g("BC"))), k); } },
  { has: "Tứ giác ABCD có AB = 3 cm, BC = 4 cm, CD = 8 cm, DA = 12 cm và đường chéo AC = 6 cm.", essay: (q) => { const C = canhDe(q.q.replace("đường chéo AC", "AC")), r = [div(C.AB, C.AC), div(C.BC, C.CD), div(C.AC, C.AD)];
    assert.ok(eq(r[0], r[1]) && eq(r[1], r[2]), "ΔABC ∽ ΔACD (c.c.c)"); assert.ok(cmp(add(C.AB, C.BC), C.AC) > 0 && cmp(add(C.AC, C.CD), C.AD) > 0, "hai tam giác có thật");
    goiYDung(q); assert.ok(q.rubric.some((x) => x.c.includes("bằng " + str(r[0]))), "thang chấm ghi tỉ số " + str(r[0])); } },
  { has: "Tam giác HIK có HI = 8 cm, IK = 10 cm, KH = 14 cm", right: (q) => { const C = canhDe(q.q), hv = ["UVW", "UWV", "VUW", "VWU", "WUV", "WVU"].filter((p) => dongDangCanh(C, "ΔHIK ∽ Δ" + p)); assert.equal(hv.length, 1, "đúng một cách ghép đỉnh");
    const T = tuongUng("ΔHIK ∽ Δ" + hv[0]); return motLuaChon(q, (o) => /^góc [A-Z]{3}$/.test(o) && gocDung(T, "góc IKH = " + o)); } },
  { has: "Hình bình hành ABCD có cạnh AB = 10 cm, cạnh AD = 6 cm. Trên cạnh AB lấy điểm E sao cho AE = 2 cm.", right: (q) => { const C = canhDe(q.q), eb = sub(C.AB, C.AE), bf = div(mul(C.AD, eb), C.AE);
    // thử bằng toạ độ với một góc A bất kì: F là giao điểm của DE với đường thẳng BC
    [55, 70, 110].forEach((A) => { const X = { A: [0, 0], B: [toNum(C.AB), 0], D: [toNum(C.AD) * Math.cos(A * RAD), toNum(C.AD) * Math.sin(A * RAD)] }; X.C = [X.B[0] + X.D[0], X.D[1]]; X.E = [toNum(C.AE), 0];
      const dE = subv(X.E, X.D), dB = subv(X.C, X.B), t = cross(subv(X.B, X.D), dB) / cross(dE, dB), Fp = [X.D[0] + t * dE[0], X.D[1] + t * dE[1]]; assert.ok(Math.abs(dist(Fp, X.B) - toNum(bf)) < 1e-9, "BF tính lại bằng toạ độ"); });
    return bf; } },
  /* Định lí Pythagore và ứng dụng */
  { has: "Trong hình vẽ, IH là đường cao của tam giác IKL vuông tại I. Tính độ dài cạnh IL (cm).", right: (q) => { const svg = doc(q), Hh = docHinh(svg, "đường cao IH"), D = doDai(svg, Hh, "đường cao IH"), g = daiGhi(D, "đường cao IH");
    assert.ok(coVuong(svg, Hh.o.I, Hh.o.K, Hh.o.L) && coVuong(svg, Hh.o.H, Hh.o.I, Hh.o.L), "kí hiệu góc vuông ở I và ở H"); assert.ok(tren(Hh, "H", "KL"), "H thuộc KL");
    const ph = fr(String(g("IH"))), hr = fr(String(g("HL"))), qh = fr(String(g("KH"))); assert.ok(eq(binh(ph), mul(qh, hr)), "ba độ dài ghi trên hình khớp tam giác vuông"); return canDung(add(binh(ph), binh(hr))); } },
  { has: "Ba cạnh của một mảnh vườn hình tam giác dài 15 m, 36 m và 39 m", right: (q) => { const c = xs(q, /dài (\d+) m, (\d+) m và (\d+) m\./).map(fr).sort(cmp), t = add(binh(c[0]), binh(c[1])), k = cmp(t, binh(c[2]));
    return motLuaChon(q, (o) => o === (k === 0 ? "góc vuông" : k > 0 ? "góc nhọn" : "góc tù")); } },
  /* Các trường hợp đồng dạng của hai tam giác vuông */
  { has: "Tam giác ABC có hai đường cao BD và CE (D thuộc cạnh AC, E thuộc cạnh AB).", right: (q) => { const C = canhDe(q.q), ae = div(mul(C.AD, C.AC), C.AB); assert.ok(cmp(ae, C.AB) < 0 && cmp(C.AD, C.AC) < 0, "D, E nằm trên hai cạnh"); return ae; } },
  { has: "Vào một buổi chiều, bạn Khoa cắm một chiếc cọc CD cao 1,5 m", essay: (q) => { const cd = fr(xs(q, /cọc CD cao (\S+) m/)[0]), ed = fr(xs(q, /ED = (\S+) m/)[0]), db = fr(xs(q, /DB = (\S+) m/)[0]), eb = add(ed, db), ab = div(mul(cd, eb), ed);
    assert.ok(q.rubric.some((r) => r.c.includes("EB = ED + DB = " + fmtDec(eb) + " m")) && q.rubric.some((r) => r.c.includes("= " + fmtDec(ab) + " (m)")), "thang chấm ghi EB = " + fmtDec(eb) + ", AB = " + fmtDec(ab)); goiYDung(q); } },
  /* Hình đồng dạng */
  { has: "Hình tròn bán kính 6 cm là hình đồng dạng của hình tròn bán kính 4 cm.", right: (q) => { const [a, b] = xs(q, /bán kính (\d+) cm là hình đồng dạng của hình tròn bán kính (\d+) cm/).map(Number); return motLuaChon(q, (o) => eq(fr(o), F(a, b))); } },
  { has: "Bạn Vy vẽ thu nhỏ một lá cờ hình chữ nhật", right: (q) => { const [a, b] = xs(q, /cạnh dài (\d+) cm của lá cờ trên hình vẽ chỉ còn (\d+) cm/).map(Number); return motLuaChon(q, (o) => eq(fr(o), F(b, a))); } },
  /* Hình chóp tam giác đều */
  { has: "Cho hình chóp tam giác đều S.ABC như hình vẽ, O là trọng tâm của tam giác đáy ABC. Đoạn thẳng SO là", right: (q) => { docChop(doc(q), 3, "chóp S.ABC"); return motLuaChon(q, (o) => o === "đường cao của hình chóp"); } },
  { has: "Một hình chóp tam giác đều có cạnh đáy 8 cm và diện tích xung quanh bằng 132 cm².", right: (q) => div(F(soCau(q, /bằng (\d+) cm²/)), div(F(3 * soCau(q, /cạnh đáy (\d+) cm/)), F(2))) },
  { has: "Một hình chóp tam giác đều có cạnh đáy 6 cm và trung đoạn 8 cm.", right: (q) => sxq(3, F(soCau(q, /cạnh đáy (\d+) cm/)), F(soCau(q, /trung đoạn (\d+) cm/))) },
  { has: "Một hình chóp tam giác đều có cạnh đáy 24 cm và cạnh bên 20 cm. Tính trung đoạn", right: (q) => trungDoan(3, F(soCau(q, /cạnh bên (\d+) cm/)), F(soCau(q, /cạnh đáy (\d+) cm/))) },
  { has: "Hình chóp tam giác đều có tất cả bao nhiêu cạnh?", right: (q) => motLuaChon(q, (o) => +o === 3 + 3) },
  { has: "Một khối gỗ dạng hình chóp tam giác đều cao 7 cm, mặt đáy có diện tích 36 cm².", right: (q) => theTich(F(soCau(q, /có diện tích (\d+) cm²/)), F(soCau(q, /đều cao (\d+) cm/))) },
  { has: "Cho hình chóp tam giác đều S.ABC. Mỗi ý sau đúng hay sai?", right: (q) => q.o.map((s) => { assert.ok(s in TINH_CHAT_CHOP3, "ý có trong bảng: " + s); return TINH_CHAT_CHOP3[s]; }) },
  { has: "Một chiếc hộp đựng bánh có dạng hình chóp tam giác đều", right: (q) => { const h = div(mul(F(3), F(soCau(q, /thể tích (\d+) cm³/))), F(soCau(q, /diện tích đáy (\d+) cm²/))); assert.ok(isInt(h)); return h; } },
  { has: "Một hình chóp tam giác đều có cạnh đáy 12 cm và cạnh bên 10 cm. Tính diện tích xung quanh", right: (q) => { const a = F(soCau(q, /cạnh đáy (\d+) cm/)); return sxq(3, a, trungDoan(3, F(soCau(q, /cạnh bên (\d+) cm/)), a)); } },
  { has: "Hai hình chóp tam giác đều có cùng trung đoạn 7 cm", right: (q) => { const d = F(soCau(q, /trung đoạn (\d+) cm/)), [a, b] = xs(q, /thứ nhất là (\d+) cm, của hình chóp thứ hai là (\d+) cm/).map((x) => F(+x)); return sub(sxq(3, b, d), sxq(3, a, d)); } },
  /* Hình chóp tứ giác đều */
  { has: "Cho hình chóp tứ giác đều S.ABCD như hình vẽ, O là giao điểm hai đường chéo của đáy. Các cạnh bên của hình chóp là", right: (q) => { docChop(doc(q), 4, "chóp S.ABCD");
    return motLuaChon(q, (o) => { const c = o.split(", "); return c.length === 4 && c.every((x) => /^S[A-D]$/.test(x)) && new Set(c).size === 4; }); } },
  { has: "Một hình chóp tứ giác đều có cạnh đáy 18 cm và cạnh bên 15 cm. Tính diện tích xung quanh", right: (q) => { const a = F(soCau(q, /cạnh đáy (\d+) cm/)), d = trungDoan(4, F(soCau(q, /cạnh bên (\d+) cm/)), a); coThat4(d, a); return sxq(4, a, d); } },
  { has: "Hình chóp tứ giác đều có chiều cao 8 cm, đáy là hình vuông cạnh 9 cm.", right: (q) => { const a = F(soCau(q, /hình vuông cạnh (\d+) cm/)); return theTich(binh(a), F(soCau(q, /chiều cao (\d+) cm/))); } },
  { has: "Hình vẽ là hình khai triển của một hình chóp tứ giác đều", right: (q) => { const K = docKhaiTrien(doc(q), "hình khai triển"), a = fr(xs(q, /hình vuông cạnh (\d+) cm/)[0]), d = fr(xs(q, /chiều cao (\d+) cm\./)[0]);
    assert.ok(eq(K.canh, a) && eq(K.cao, d), "số ghi trên hình khớp đề bài"); coThat4(d, a); return add(binh(a), sxq(4, a, d)); } },
  { has: "Hình chóp tứ giác đều có tất cả ___ cạnh.", right: () => String(4 + 4) },
  { has: "Hình chóp tứ giác đều S.ABCD có cạnh bên SA = 7 cm. Khẳng định nào dưới đây đúng?", right: (q) => motLuaChon(q, (o) => /^S[BCD] = 7 cm$/.test(o)) },
  { has: "Một hình chóp tứ giác đều có chu vi đáy 36 cm và trung đoạn 9 cm.", right: (q) => mul(div(F(soCau(q, /chu vi đáy (\d+) cm/)), F(2)), F(soCau(q, /trung đoạn (\d+) cm/))) },
  { has: "Một hình chóp tứ giác đều có cạnh đáy 12 cm và trung đoạn 10 cm. Tính thể tích", right: (q) => { const a = F(soCau(q, /cạnh đáy (\d+) cm/)); return theTich(binh(a), chieuCao4(F(soCau(q, /trung đoạn (\d+) cm/)), a)); } },
  { has: "Một khối pha lê gồm hai hình chóp tứ giác đều bằng nhau ghép chung mặt đáy", right: (q) => mul(F(2), theTich(binh(F(soCau(q, /cạnh đáy (\d+) cm/))), F(soCau(q, /chiều cao (\d+) cm/)))) },
  { has: "Mái của một chòi nghỉ có dạng hình chóp tứ giác đều", right: (q) => { const s = sxq(4, F(soCau(q, /cạnh đáy (\d+) m/)), fr(xs(q, /trung đoạn (\S+) m\./)[0])), v = mul(s, F(soCau(q, /cần (\d+) viên ngói/))); assert.ok(isInt(v)); return v; } },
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
        } else {
          assert.ok(Math.abs(q.ans - toNum(want)) < 1e-9, "đáp án " + q.ans + ", tính được " + str(want)); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án có nhiều nhất hai chữ số thập phân");
          if (!Number.isInteger(q.ans) && Math.abs(q.ans) < 1) assert.ok(/\(viết dưới dạng số thập phân\)/.test(q.q), "đáp án là số thập phân nhỏ hơn 1: đề dặn viết dưới dạng số thập phân");
        }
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối năm của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "8-toan.js" && /^toan8-ck2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối năm nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
// ba mã gắn vào kì thi ck2-l8 và chỉ kì đó; phạm vi Toán của kì ghi Bài 21–39
{ global.window = {}; require(path.join(__dirname, "../data/calendar-2026-2027.js")); const ev = window.ONTAP_SEED_EVENTS;
  DE.concat(POOL).forEach((id) => assert.deepEqual(ev.filter((e) => (e.banks || []).includes(id)).map((e) => e.id), ["ck2-l8"], id + " gắn vào ck2-l8"));
  assert.ok(/Toán: Bài 21–39, trọng tâm Bài 30–39/.test(ev.find((e) => e.id === "ck2-l8").scope), "phạm vi Toán của ck2-l8 ghi Bài 21–39, trọng tâm Bài 30–39"); }

/* ---------- chữ, số như sách (Toán 8 tập hai in năm 2026) ---------- */
const kho = pool.questions;
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
const nhuSach = (at, T, loiDan) => {
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;=])-\d/.test(s_) && !/ - /.test(s_), at + ": dấu trừ viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|tọa|Pitago|Py-ta-go|Pythagoras|huyện|63 tỉnh|Tổng cục Thống kê/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn, toạ độ, Pythagore; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])[a-z]\^|\*|<=|>=|!=|\b[a-z]2\b/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
    assert.ok(!/∼|~|△/.test(s_), at + ": kí hiệu đồng dạng “∽”, tam giác “Δ”: " + s_);
    assert.ok(!/\(\s*-?[\d,]+\s*,\s*-?[\d,]+\s*\)/.test(s_.replace(/\(\s*\d+,\d+\s*\)/g, "")), at + ": toạ độ ghi “(x; y)”: " + s_);
  });
  // không dùng điều sách Toán 8 không dạy: không gian mẫu, phép thử, tỉ số lượng giác, phương trình bậc hai, hệ phương trình, hai con xúc xắc
  const all_ = T.join(" | ");
  if (!loiDan) assert.ok(!/không gian mẫu|phép thử|phương trình bậc hai|hệ phương trình|tỉ số lượng giác|sin |cos |tan |hai con xúc xắc|lăng trụ/i.test(all_), at + ": điều ngoài phạm vi Toán 8");
};
kho.forEach((q) => nhuSach(q.src + ": " + q.q.slice(0, 50), chu(q).concat(q.svg ? texts(q.svg).map((t) => t.t) : [])));

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book): Bài 21–39
const TEN_BAI = { 21: "Phân thức đại số", 22: "Tính chất cơ bản của phân thức đại số", 23: "Phép cộng và phép trừ phân thức đại số",
  24: "Phép nhân và phép chia phân thức đại số", 25: "Phương trình bậc nhất một ẩn", 26: "Giải bài toán bằng cách lập phương trình",
  27: "Khái niệm hàm số và đồ thị của hàm số", 28: "Hàm số bậc nhất và đồ thị của hàm số bậc nhất", 29: "Hệ số góc của đường thẳng",
  30: "Kết quả có thể và kết quả thuận lợi", 31: "Cách tính xác suất của biến cố bằng tỉ số", 32: "Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng",
  33: "Hai tam giác đồng dạng", 34: "Ba trường hợp đồng dạng của hai tam giác", 35: "Định lí Pythagore và ứng dụng",
  36: "Các trường hợp đồng dạng của hai tam giác vuông", 37: "Hình đồng dạng", 38: "Hình chóp tam giác đều", 39: "Hình chóp tứ giác đều" };
assert.deepEqual(CHU_DE, Object.values(TEN_BAI), "19 chủ đề theo tên Bài 21–39, đúng thứ tự");
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/toan-8-tap-2/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t)); }
const nhomCD = (a, b) => Object.entries(TEN_BAI).filter(([k]) => k >= a && k <= b).reduce((s_, [, t]) => s_ + M[t].reduce((x, y) => x + y, 0), 0);
assert.deepEqual([nhomCD(21, 24), nhomCD(25, 29), nhomCD(30, 32), nhomCD(33, 37), nhomCD(38, 39)], [4, 5, 6, 6, 4], "Chương VI 4 câu, Chương VII 5, Chương VIII 6, Chương IX 6, Chương X 4");
assert.ok(nhomCD(30, 39) >= 1.5 * nhomCD(21, 29), "phần trọng tâm (Bài 30–39) nhiều câu hơn hẳn phần ôn (Bài 21–29)");
CHU_DE.forEach((t) => assert.ok(("chu-de:8:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
// phần ôn mang đúng chữ chủ đề của kho giữa kì II; chủ đề mới (Bài 27–32, 38–39) không có ở kho đó
const gk2 = bank(GK2); assert.ok(gk2, "thiếu kho giữa kì II " + GK2);
const ON = CHU_DE.filter((t) => t in gk2.pool.matrix), MOI = CHU_DE.filter((t) => !(t in gk2.pool.matrix));
assert.deepEqual(MOI, [27, 28, 29, 30, 31, 32, 38, 39].map((k) => TEN_BAI[k]), "chủ đề mới là Bài 27–32, 38–39; các chủ đề còn lại đúng chữ của kho giữa kì II");
// mỗi ô rút 1 câu; ô có rút có một câu ở mỗi đề cố định; câu riêng chỉ ở ô của chủ đề mới; ô không rút thì không có câu
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = kho.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(k <= 1, `ô (${t}, mức ${i + 1}) rút ${k} câu: mỗi ô rút nhiều nhất 1 câu`);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà kho có ${have.length} câu`); return; }
  assert.deepEqual(DE.map((s_) => have.filter((q) => q.src === s_).length), [1, 1], `ô (${t}, mức ${i + 1}): một câu ở mỗi đề cố định`);
  if (ON.includes(t)) assert.equal(have.filter((q) => q.src === POOL).length, 0, `ô (${t}, mức ${i + 1}): chủ đề ôn không có câu riêng`);
}));
// mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”, Quy định chung của các phiên N)
const cauFile = BANKS.filter((b) => b.file === "8-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
CHU_DE.forEach((t) => assert.ok(cauFile.filter((q) => q.topic === t && q.type !== "essay").length >= 10, "chủ đề " + t + " có ít nhất 10 câu chấm tự động trong data/banks/8-toan.js"));
MOI.forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, "chủ đề mới " + t + " có ít nhất 10 câu chấm tự động trong kho"));
// câu tự luận chỉ ở hai ô Vận dụng: Bài 34 (Đề 1: chứng minh hai tam giác đồng dạng), Bài 36 (Đề 2: đo chiều cao); mỗi đề cố định 1 câu
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual(tuLuan.map((q) => q.src + " · " + q.topic + " · " + q.lv), [DE[0] + " · " + TEN_BAI[34] + " · 3", DE[1] + " · " + TEN_BAI[36] + " · 3"], "câu tự luận chỉ ở ô Vận dụng của Bài 34 (Đề 1), Bài 36 (Đề 2)");
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.filter((q) => q.type === "tf4").length >= 2), "kho ít nhất 4 câu đúng/sai 4 ý, đề cố định nào cũng có từ 2 câu");
assert.ok(dem((q) => q.type === "num") >= 20 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "match") >= 1 && dem((q) => q.type === "order") >= 1, "kho đủ dạng câu trả lời ngắn, nối cột, sắp xếp");
assert.ok(hinh.length >= 8, "kho có ít nhất 8 câu có hình");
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
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.lv === l).length), [10, 8, 7]);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2, "mỗi lần rút nhiều nhất 2 câu tự luận");
  return d;
};
const seen = new Set();
for (let k = 0; k < 400; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
DE.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/8-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "8-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cungDe = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cungDe, [d.at], "đề bài trùng: " + cungDe.join(", ")); });

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (như tests/toan7-ck2.js, tests/khtn9-ck2.js): đề bài, chuỗi 6 từ của đề bài, đáp án ---------- */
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

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan7-ck2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi
   chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút
   chung, hai chiều) và với lời dặn: số nguyên từ 10 ở vị trí kết quả (sau “=”, “là”, “bằng”, “được”), số thập phân, phân số, số âm, số có
   đơn vị ở vị trí kết quả; cặp nối: câu kia có cả hai vế; đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với DO_LO=1, danh sách đã
   xem ghi ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|[a-z⁰¹²³⁴⁵⁶⁷⁸⁹(]|\\s*[·+−×:](?:\\s|\\d|\\())";
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan8-ck2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const cuGk2On = cuGk2.filter((p) => ON.includes(p.topic));
cuGk2On.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === p.src), i = cung.findIndex((x) => x.q === p.q); assert.ok(i >= 0); ten.set(p.q, p.src.replace("toan8-gk2-", "gk2-") + "#" + (i + 1)); });
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
LOI_DAN.forEach((d) => nhuSach(d.ten, [d.q], true));
const doLo = (qs, name, notes, cap_) => {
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
      if (p === q || (cap_ && !p.note && !cap_(p, q))) return;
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
// cặp rút được cùng lúc: hai câu của kho, hay một câu của kho với một câu cùng chủ đề của kho giữa kì II
const laKho = new Set(kho), cungLuc = (p, q) => (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
const { lo: loDA, chuLo } = doLo(kho.concat(cuGk2On), tenCau, LOI_DAN, cungLuc);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác (xem tay):\n" + chuLo.join("\n"));
// DA_XEM: dòng của bước dò lộ trên đã xem tay, và dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 từ) đã xem tay
const DA_XEM = [
  // dòng của bước dò lộ trên (DO_LO=1) đã xem tay (ngày 11/12/2026): “góc vuông” trong “hai cạnh góc vuông” của câu Pythagore kho giữa kì II
  // không nói góc lớn nhất của mảnh vườn là góc vuông; “x + 1” ở lời giải câu rút gọn là nhân tử chung, không phải nhân tử phụ của câu
  // quy đồng kho giữa kì II; “c.c.c” ở câu tự luận (câu tự luận không có trong đề “Ôn chủ đề”, không cùng kho với câu kia).
  "gk2-ngau-nhien#45 lộ đáp án de2#19: góc vuông", "gk2-ngau-nhien#47 lộ đáp án de2#19: góc vuông", "gk2-de1#20 lộ đáp án de2#19: góc vuông",
  "de2#2 lộ đáp án gk2-ngau-nhien#9: x + 1", "de1#18 lộ đáp án gk2-de1#17: c.c.c",
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi ba kí hiệu), đã xem từng dòng ngày 11/12/2026, không lộ đáp án: số nhỏ
  // ở phép tính, số đo của câu khác (3, 4, 6 cm, 20…), mảnh biểu thức chung (“x + 2”, “2 x +”, “y = 3x”), phương án sai của câu khác (3/10),
  // “đường cao của” tam giác ở câu Pythagore (đáp án câu kia là đường cao của hình chóp), “một phân thức” ở lời giải câu kho giữa kì II.
  "toan8-ck2-de1#3 → toan8-ck2-de1#1: 2 x +",
  "toan8-ck2-de1#1 → toan8-ck2-de1#3: 3 x² −",
  "toan8-ck2-de1#3 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#9 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#12 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#16 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#18 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#21 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#23 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#9 → toan8-ck2-de1#7: 5",
  "toan8-ck2-de1#3 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#4 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#12 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#16 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#18 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#21 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#23 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de1#18 → toan8-ck2-de1#10: 8",
  "toan8-ck2-de1#18 → toan8-ck2-de1#16: 6 cm",
  "toan8-ck2-de1#20 → toan8-ck2-de1#16: 6 cm",
  "toan8-ck2-de1#21 → toan8-ck2-de1#16: 6 cm",
  "toan8-ck2-de1#5 → toan8-ck2-de1#20: 9",
  "toan8-ck2-de1#25 → toan8-ck2-de1#20: 9",
  "toan8-ck2-de1#19 → toan8-ck2-de1#22: đường cao của",
  "toan8-ck2-de1#17 → toan8-ck2-de1#23: 11",
  "toan8-ck2-de2#9 → toan8-ck2-de2#5: 7",
  "toan8-ck2-de2#16 → toan8-ck2-de2#11: 4",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#8 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#19 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#20 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#24 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#33 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#35 → toan8-ck2-ngau-nhien#7: 1",
  "toan8-ck2-ngau-nhien#50 → toan8-ck2-ngau-nhien#10: 7",
  "toan8-ck2-ngau-nhien#47 → toan8-ck2-ngau-nhien#11: 18",
  "toan8-ck2-ngau-nhien#47 → toan8-ck2-ngau-nhien#12: 8",
  "toan8-ck2-ngau-nhien#52 → toan8-ck2-ngau-nhien#12: 8",
  "toan8-ck2-ngau-nhien#54 → toan8-ck2-ngau-nhien#12: 8",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#6 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#19 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#21 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#23 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#34 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#48 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-ngau-nhien#10 → toan8-ck2-ngau-nhien#15: y = 3x",
  "toan8-ck2-ngau-nhien#22 → toan8-ck2-ngau-nhien#15: y = 3x",
  "toan8-ck2-ngau-nhien#22 → toan8-ck2-ngau-nhien#15: = 3x −",
  "toan8-ck2-ngau-nhien#24 → toan8-ck2-ngau-nhien#15: y = 3x",
  "toan8-ck2-ngau-nhien#31 → toan8-ck2-ngau-nhien#17: 5",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#7 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#8 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#20 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#24 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#33 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#35 → toan8-ck2-ngau-nhien#19: 1",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#6 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#13 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#19 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#23 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#34 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#48 → toan8-ck2-ngau-nhien#21: 4",
  "toan8-ck2-ngau-nhien#24 → toan8-ck2-ngau-nhien#22: y = x",
  "toan8-ck2-ngau-nhien#9 → toan8-ck2-ngau-nhien#23: giá trị nào",
  "toan8-ck2-ngau-nhien#9 → toan8-ck2-ngau-nhien#23: trị nào của",
  "toan8-ck2-ngau-nhien#14 → toan8-ck2-ngau-nhien#23: có giá trị",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#28: 9",
  "toan8-ck2-ngau-nhien#16 → toan8-ck2-ngau-nhien#28: 9",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#6 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#13 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#19 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#21 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#23 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#34 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#48 → toan8-ck2-ngau-nhien#29: 4",
  "toan8-ck2-ngau-nhien#1 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#6 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#13 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#19 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#21 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#23 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#34 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#48 → toan8-ck2-ngau-nhien#30: 4",
  "toan8-ck2-ngau-nhien#31 → toan8-ck2-ngau-nhien#33: 1 5",
  "toan8-ck2-ngau-nhien#47 → toan8-ck2-ngau-nhien#43: 6",
  "toan8-ck2-ngau-nhien#48 → toan8-ck2-ngau-nhien#43: 6",
  "toan8-ck2-ngau-nhien#52 → toan8-ck2-ngau-nhien#43: 6",
  "toan8-ck2-ngau-nhien#12 → toan8-ck2-ngau-nhien#49: 8",
  "toan8-ck2-ngau-nhien#47 → toan8-ck2-ngau-nhien#49: 8",
  "toan8-ck2-ngau-nhien#52 → toan8-ck2-ngau-nhien#49: 8",
  "toan8-ck2-ngau-nhien#54 → toan8-ck2-ngau-nhien#49: 8",
  "toan8-gk2-de1#2 → toan8-ck2-de1#1: x + 2",
  "toan8-gk2-de2#1 → toan8-ck2-de1#1: x + 2",
  "toan8-gk2-de2#2 → toan8-ck2-de1#1: x − 2",
  "toan8-gk2-de2#2 → toan8-ck2-de1#1: − 2 x",
  "toan8-gk2-de2#2 → toan8-ck2-de1#1: 2 x +",
  "toan8-ck2-de1#3 → toan8-gk2-de1#7: 3",
  "toan8-gk2-de2#7 → toan8-ck2-de1#3: 3x − 3",
  "toan8-ck2-de1#3 → toan8-gk2-ngau-nhien#14: 2 x −",
  "toan8-ck2-de1#3 → toan8-gk2-ngau-nhien#14: + 1 x",
  "toan8-gk2-ngau-nhien#16 → toan8-ck2-de1#3: − 3 x²",
  "toan8-gk2-ngau-nhien#16 → toan8-ck2-de1#3: 3 x² −",
  "toan8-gk2-de1#8 → toan8-ck2-de1#4: 3",
  "toan8-gk2-de2#8 → toan8-ck2-de1#4: 3",
  "toan8-ck2-de1#4 → toan8-gk2-ngau-nhien#21: + 1 x",
  "toan8-ck2-de1#4 → toan8-gk2-ngau-nhien#21: 1 x +",
  "toan8-ck2-de2#4 → toan8-ck2-de1#4: 3",
  "toan8-ck2-ngau-nhien#21 → toan8-ck2-de1#9: 3",
  "toan8-ck2-ngau-nhien#22 → toan8-ck2-de1#9: 3",
  "toan8-ck2-ngau-nhien#23 → toan8-ck2-de1#9: 3",
  "toan8-ck2-ngau-nhien#24 → toan8-ck2-de1#9: 3",
  "toan8-ck2-de2#12 → toan8-ck2-de1#12: 3 10",
  "toan8-ck2-ngau-nhien#36 → toan8-ck2-de1#12: 3 10",
  "toan8-gk2-de1#15 → toan8-ck2-de1#16: 6 cm",
  "toan8-gk2-de1#16 → toan8-ck2-de1#16: 6 cm",
  "toan8-gk2-de2#16 → toan8-ck2-de1#16: 6 cm",
  "toan8-ck2-de1#16 → toan8-gk2-ngau-nhien#38: 2",
  "toan8-ck2-de1#18 → toan8-gk2-de1#17: c c c",
  "toan8-gk2-ngau-nhien#45 → toan8-ck2-de1#19: 20",
  "toan8-gk2-de2#23 → toan8-ck2-de1#20: 9",
  "toan8-gk2-de1#1 → toan8-ck2-de2#1: một phân thức",
  "toan8-gk2-ngau-nhien#5 → toan8-ck2-de2#1: thức 2x −",
  "toan8-ck2-de2#2 → toan8-gk2-de1#3: 1 x +",
  "toan8-ck2-de2#2 → toan8-gk2-de2#3: x − 5",
  "toan8-ck2-de2#2 → toan8-gk2-ngau-nhien#9: x + 1",
  "toan8-ck2-de2#3 → toan8-gk2-ngau-nhien#14: + 1 x",
  "toan8-ck2-de2#4 → toan8-gk2-ngau-nhien#17: x + 2",
  "toan8-ck2-de2#4 → toan8-gk2-ngau-nhien#19: 5",
  "toan8-ck2-de2#4 → toan8-gk2-ngau-nhien#22: + 2 x",
  "toan8-gk2-ngau-nhien#25 → toan8-ck2-de2#5: 7",
  "toan8-ck2-de1#5 → toan8-ck2-de2#5: 7",
  "toan8-ck2-de2#6 → toan8-gk2-de1#13: x + 1",
  "toan8-ck2-ngau-nhien#15 → toan8-ck2-de2#8: y = −3x",
  "toan8-gk2-de1#20 → toan8-ck2-de2#19: góc vuông",
  "toan8-gk2-ngau-nhien#45 → toan8-ck2-de2#19: góc vuông",
  "toan8-gk2-ngau-nhien#47 → toan8-ck2-de2#19: góc vuông",
  "toan8-ck2-de1#8 → toan8-ck2-ngau-nhien#13: 4",
  "toan8-ck2-de2#8 → toan8-ck2-ngau-nhien#15: y = 3x",
  "toan8-ck2-de1#9 → toan8-ck2-ngau-nhien#17: 5",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “là 180”, “bằng 16,5”, “là 2/45”, cả hai vế một cặp nối; không bắt thừa số
{ const tim = (has) => { const q = kho.find((q_) => q_.q.includes(has)); assert.ok(q, "bộ dò tự thử: không thấy câu “" + has + "”"); return q; }, gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim(TU_THU.khac), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => s_.replace(/^.*? lộ đáp án [^:]*: /, ""));
  TU_THU.lo.forEach(([has, x, want]) => assert.deepEqual(thuLo([tim(has), gia(khac, x)]), want, "bộ dò tự thử: " + x)); }

/* ---------- không gần trùng câu của kho Toán lớp 7, lớp 9 và kho Toán 8 cuối kì I, giữa kì II (lời giao việc; Rút ra N25, như tests/toan8-gk2.js):
   đề bài cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ một nửa số cặp của câu
   ít cặp hơn thì báo. Cặp từ tính cả số; bỏ cách hỏi chung của đề Toán (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu của các kho. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "mỗi ý dưới đây đúng hay sai", "viết kết quả dưới dạng phân số", "viết dưới dạng số thập phân", "khẳng định nào dưới đây đúng",
    "khẳng định nào sau đây đúng", "trong hình vẽ", "như hình vẽ", "kết quả của phép", "giá trị của biểu thức", "rút gọn biểu thức", "rút gọn phân thức", "tính giá trị của",
    "giải phương trình", "nối mỗi", "ở cột trái với", "ở cột phải", "đúng hay sai", "vuông tại a", "tam giác abc", "tính độ dài", "điều kiện xác định", "cho biểu thức",
    "xác suất thực nghiệm của biến cố", "kết quả thuận lợi cho biến cố", "kết quả có thể", "lấy ngẫu nhiên", "diện tích xung quanh", "hình chóp tam giác đều", "hình chóp tứ giác đều",
    "cho hàm số", "đồ thị của hàm số", "song song với đường thẳng", "có cùng kích thước"];
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_⁰¹²³⁴⁵⁶⁷⁸⁹]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (file, f) => BANKS.filter((b) => b.file === file && (!f || f(b))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauCua("7-toan.js").concat(cauCua("9-toan.js"), cauCua("8-toan.js", (b) => /^toan8-(?:ck1|gk2)/.test(b.id))), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 7, Toán 9, Toán 8 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 7, Toán 9, Toán 8 cuối kì I, giữa kì II");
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
const TU_CHUNG = [...Object.values(TEN_BAI), "mỗi ý sau đúng hay sai", "mỗi ý dưới đây đúng hay sai", "viết kết quả dưới dạng phân số", "viết dưới dạng số thập phân",
  "khẳng định nào dưới đây đúng", "khẳng định nào sau đây đúng", "trong hình vẽ", "như hình vẽ", "tính giá trị của", "rút gọn phân thức", "rút gọn biểu thức",
  "quy đồng mẫu thức hai phân thức", "mẫu thức chung", "nhân tử phụ", "điều kiện xác định của phân thức", "với các giá trị của x làm các phân thức xác định", "phân thức đối",
  "phân thức nghịch đảo", "tính chất cơ bản của phân thức", "quy tắc đổi dấu", "cả tử và mẫu", "rút gọn nhân tử chung", "giải phương trình", "quy tắc chuyển vế", "chuyển vế",
  "bỏ dấu ngoặc", "hạng tử tự do", "tỉ số đồng dạng", "đồng dạng phối cảnh", "tâm phối cảnh", "định lí pythagore đảo", "theo định lí pythagore", "cạnh huyền",
  "hai cạnh góc vuông", "một cạnh góc vuông", "so le trong", "đối đỉnh", "chung góc nhọn", "hai tam giác vuông", "tam giác abc vuông tại a", "đường cao ah", "tính độ dài",
  "tính chu vi của", "là trung điểm của", "mặt phẳng toạ độ oxy", "mặt phẳng toạ độ", "góc phần tư thứ", "hoành độ", "tung độ", "trục hoành", "trục tung",
  "là đồ thị của hàm số", "đồ thị của hàm số", "cho hàm số bậc nhất", "cho hàm số", "hàm số bậc nhất", "hệ số góc", "song song với đường thẳng",
  "cắt trục hoành tại điểm có hoành độ", "cắt trục tung tại điểm có tung độ", "vị trí tương đối của hai đường thẳng", "trùng nhau", "cắt nhau", "kết quả có thể",
  "kết quả thuận lợi cho biến cố", "đồng khả năng", "xác suất của biến cố", "xác suất thực nghiệm của biến cố", "tính xác suất thực nghiệm", "lấy ngẫu nhiên một viên bi",
  "gieo một con xúc xắc", "diện tích xung quanh của hình chóp", "tính diện tích xung quanh", "thể tích của hình chóp", "tính thể tích của hình chóp", "trung đoạn của hình chóp",
  "đường cao của hình chóp", "cạnh bên của hình chóp", "nửa chu vi đáy", "hình chóp tam giác đều s.abc", "hình chóp tứ giác đều s.abcd", "hình khai triển",
  "tia phân giác của góc", "số có hai chữ số", "giao điểm hai đường chéo"]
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
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + MOI.length + " chủ đề mới); đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn.");
console.log("MATH OK");
