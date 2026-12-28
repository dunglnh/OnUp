// Tính lại đáp án ngân hàng Toán 8 giữa kì I (data/banks/8-toan.js): hai đề cố định toan8-gk1-de1, toan8-gk1-de2 và các câu riêng
// của đề ngẫu nhiên toan8-gk1-ngau-nhien (Phiên N8-gk1-toan; Toán 8 tập một, Bài 1–14). Mỗi câu khớp đúng một mục của CHECKS (chữ has
// nằm trong đề bài hoặc một lựa chọn) rồi so đáp án với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai 4 ý a (từng
// ý tính lại), trả lời bằng số ans, nối cột r của từng ô l, sắp xếp o; tự luận: các bước trong thang chấm và đáp án gợi ý, điều phải
// chứng minh thử bằng số trên nhiều hình ngẫu nhiên.
// Đa thức nhiều biến tính chính xác (hệ số hữu tỉ; bộ đọc biểu thức, bộ đọc hình chép từ tests/toan8-ck1.js): thu gọn, bậc, hệ số, giá
// trị, cộng, trừ, nhân, chia cho đơn thức, hằng đẳng thức, phân tích thành nhân tử (mỗi thừa số là đa thức, nhân lại bằng đa thức đề cho);
// đơn thức thu gọn, đồng dạng, đa thức thu gọn đọc theo cách viết; biểu thức “có giá trị không đổi” thử trên nhiều bộ số. Câu có hình:
// đọc toạ độ trong hình (điểm có nhãn, số đo góc ghi trong góc có cung, dấu “?”, độ dài ghi cạnh đoạn thẳng, kí hiệu góc vuông, vạch đánh
// dấu đoạn thẳng bằng nhau, cung đánh dấu góc bằng nhau, mũi tên đánh dấu song song), kiểm tra hình đúng tỉ lệ (góc vẽ bằng số đo ghi,
// độ dài ghi tỉ lệ với độ dài vẽ, tứ giác lồi hay không, hình thang cân, hình bình hành, hình chữ nhật, hình thoi, hình vuông đúng như
// đề) rồi mới tính; hình chữ nhật có một góc bị cắt bỏ một hình vuông (chữ ghi cạnh là biểu thức của x): tìm lại giá trị x và tỉ lệ vẽ
// từ hai cạnh, cạnh thứ ba phải khớp, diện tích phần còn lại tính bằng đa thức; chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè
// nhau. Phát biểu về hình (độ dài, song song, vuông góc, góc) thử trên nhiều hình ngẫu nhiên thoả đề; dấu hiệu nhận biết theo bảng ghi
// trong script (mỗi lựa chọn sai có phản ví dụ bằng toạ độ). Rồi kiểm tra như tests/toan7-gk1.js: ma trận 10 – 8 – 7 trên 14 chủ đề
// (mỗi ô rút 1 câu và có 4 câu: một câu ở mỗi đề cố định, hai câu riêng; rút thử ra đúng ma trận; đã làm hết một đề cố định thì không gặp
// lại câu của đề đó), chữ chủ đề như kho cuối kì I, mỗi chủ đề cùng kho cuối kì I có từ 10 câu chấm tự động, câu tự luận chỉ ở ô Vận dụng
// của Bài 13 (Đề 1) và Bài 14 (Đề 2), đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một
// phần ba số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề, đúng/sai 4 ý không lặp kiểu Đ/S, đề bài không trùng câu nào trong
// data/banks/8-toan.js; với câu cùng chủ đề của kho cuối kì I: đề bài, đáp án không trùng; dò lộ đáp án giữa mọi cặp câu của kho và lời
// dặn, giữa câu cùng chủ đề của kho này và kho cuối kì I (đề “Ôn chủ đề” rút chung) (Rút ra N5, N24, N8, RS9); bộ dò lộ, bộ đọc hình tự thử
// bằng chỗ sai cố ý; không gần trùng câu của data/banks/7-toan.js, 9-toan.js và các kho Toán 8 khác (cặp từ liền nhau chung); nếu có
// ../OnUp-Book, so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của
// từng câu với từng trang Toán 8 tập một (không trang nào có từ ba số hiếm của một câu), so với câu của mọi kho khác (không chuỗi 8 từ nào
// trùng). Số đề, số câu lấy từ danh mục. DA_XEM ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay. Mô tả script: tests/README.md, mục 3,
// “Lớp 8”.
// Chạy: node tests/toan8-gk1.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_CK1=1 in chuỗi 5 từ của đề bài có ở câu cùng
// chủ đề của kho cuối kì I; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu
// gần trùng (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan8-gk1-ngau-nhien";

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
// một chuỗi có phải là đơn thức (viết như sách): một số, một biến hay tích các số và biến; không có phép cộng, phép trừ, chia cho biến
const laDonThuc = (s) => { const t = String(s).replace(/\s/g, "").replace(/^[−-]/, ""); return t !== "" && /^(\d+(,\d+)?|\(\d+\/\d+\))?([a-z][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*(·[−-]?(\d+(,\d+)?|\(\d+\/\d+\)|\([−-]\d+(,\d+)?\))?([a-z][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*)*$/.test(t); };
// đơn thức thu gọn: (dấu, hệ số) rồi mỗi biến xuất hiện một lần
const thuGon = (s) => { const t = String(s).replace(/\s/g, "").replace(/^[−-]/, ""); const m = /^(\d+(,\d+)?|\(\d+\/\d+\))?((?:[a-z][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*)$/.exec(t); if (!m || t === "") return false; const vs = m[3].match(/[a-z]/g) || []; return new Set(vs).size === vs.length; };
// phần biến của một đơn thức (khoá) và đồng dạng: hệ số khác 0, cùng phần biến
const phanBien = (s) => { const p = P(s); assert.ok(laDon(p), "không phải đơn thức: " + s); return [...p.keys()][0]; };
const dongDang = (a, b) => phanBien(a) === phanBien(b);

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
// số đo góc ghi trong hình (“52°”, chữ thường, không đậm): đỉnh là điểm có nhãn gần nhất mà có ít nhất hai tia; chữ nằm giữa hai tia
// liền nhau; góc vẽ phải bằng số đo (±1°); có cung đánh dấu ở đỉnh nằm giữa hai tia đó. Trả về [{ O, A, B (tên hai tia), v }]
function gocGhi(svg, H, ten) {
  const A = arcs(svg);
  return H.T.filter((t) => !t.b && /^\d+°$/.test(t.t)).map((t) => {
    const c = tamChu(t), v = +t.t.slice(0, -1);
    const O = Object.keys(H.o).filter((k) => /^[A-Z]/.test(k) && H.tiaTai(H.o[k]).length >= 2).sort((a, b) => dist(H.o[a], c) - dist(H.o[b], c))[0];
    assert.ok(O, ten + ": số đo " + t.t + " không gần đỉnh nào");
    const R = H.tiaTai(H.o[O]), h = huong(H.o[O], c);
    let k = R.findIndex((r, i) => { const n = R[(i + 1) % R.length]; return lech(h, r.h) < lech(n.h, r.h) || (R.length === 1); });
    const r1 = R[k], r2 = R[(k + 1) % R.length], d = lech(r2.h, r1.h);
    assert.ok(Math.abs(d - v) <= 1, `${ten}: góc ghi ${t.t} ở đỉnh ${O} mà vẽ ${d.toFixed(1)}°`);
    assert.ok(A.some((a) => Math.abs(dist(a.s, H.o[O]) - a.r) < 1 && Math.abs(dist(a.e, H.o[O]) - a.r) < 1 && [a.s, a.e].every((p) => { const g = lech(huong(H.o[O], p), r1.h); return g < d + 0.6 || g > 359.4; })), `${ten}: góc ${t.t} ở đỉnh ${O} thiếu cung đánh dấu`);
    return { O, A: r1.ten, B: r2.ten, v, t, h1: r1.h, h2: r2.h };
  });
}
// số thứ tự góc, dấu ? ghi trong góc (chữ cỡ 14, không đậm, không nghiêng, trong vòng 28 px quanh đỉnh): trả về { "<đỉnh><số>": {O, h1, h2, h} }
function gocSo(svg, H, ten) {
  const out = {};
  H.T.filter((t) => !t.b && !t.i && /^(?:[1-4]|\?)$/.test(t.t)).forEach((t) => {
    const c = tamChu(t), O = Object.keys(H.o).filter((k) => /^[A-Z]/.test(k)).sort((a, b) => dist(H.o[a], c) - dist(H.o[b], c))[0];
    assert.ok(O && dist(H.o[O], c) < 30, ten + ": số " + t.t + " không đứng cạnh đỉnh nào");
    const R = H.tiaTai(H.o[O]), h = huong(H.o[O], c), k = R.findIndex((r, i) => lech(h, r.h) < lech(R[(i + 1) % R.length].h, r.h));
    const r1 = R[k], r2 = R[(k + 1) % R.length];
    assert.ok(Math.abs(lech(h, r1.h) - lech(r2.h, r1.h) / 2) < 3, ten + ": số " + t.t + " ở đỉnh " + O + " không nằm trên đường phân giác của góc");
    assert.ok(!out[O + t.t], ten + ": hai góc " + O + t.t); out[O + t.t] = { O, h1: r1.h, h2: r2.h, h: lech(r2.h, r1.h), A: r1.ten, B: r2.ten };
  });
  return out;
}
// góc ở đỉnh P có cạnh theo hai hướng h1, h2 (độ) ↔ {O, h1, h2}; đổi góc gọi bằng ba nhãn thành dạng đó
const gocH = (H, s) => { const [X, O, Y] = H.tachTen(s); H.gocTen(s); const a = huong(H.o[O], H.o[X]), b = huong(H.o[O], H.o[Y]); return lech(b, a) <= 180 ? { O, h1: a, h2: b } : { O, h1: b, h2: a }; };
const ngcHuong = (h) => (h + 180) % 360, cungH = (a, b) => Math.min(lech(a, b), lech(b, a)) < 0.6;
// quan hệ của hai góc cùng đỉnh: "đối đỉnh" (mỗi cạnh góc này là tia đối của một cạnh góc kia), "kề bù" (chung một cạnh, hai cạnh còn
// lại là hai tia đối nhau), "khác"
function quanHeGoc(g1, g2) {
  if (g1.O !== g2.O) return "khác";
  const a = [g1.h1, g1.h2], b = [g2.h1, g2.h2];
  if (a.every((x) => b.some((y) => cungH(ngcHuong(x), y)))) return "đối đỉnh";
  for (const x of a) for (const y of b) if (cungH(x, y)) { const x2 = a.find((z) => z !== x), y2 = b.find((z) => z !== y); if (cungH(ngcHuong(x2), y2)) return "kề bù"; }
  return "khác";
}
// vị trí của hai góc ở hai giao điểm A, B của cát tuyến AB với hai đường thẳng: "so le trong", "đồng vị", "trong cùng phía", "khác".
// Mỗi góc có một cạnh nằm trên đường thẳng AB và một cạnh nằm trên đường thẳng đi qua đỉnh của nó.
function viTriCap(H, g1, g2) {
  const PA = H.o[g1.O], PB = H.o[g2.O], ab = huong(PA, PB), ba = huong(PB, PA);
  const tach = (g, P, toi) => { const c = [g.h1, g.h2]; const t = c.find((h) => cungH(h, toi) || cungH(h, ngcHuong(toi))); assert.ok(t !== undefined, "góc ở " + g.O + " không có cạnh nằm trên cát tuyến"); return { trong: cungH(t, toi), canh: c.find((h) => h !== t) }; };
  const a = tach(g1, PA, ab), b = tach(g2, PB, ba);
  const phia = (P, h) => Math.sign(cross(subv(PB, PA), [Math.cos(h * RAD), -Math.sin(h * RAD)]));
  const cungPhia = phia(PA, a.canh) === phia(PB, b.canh);
  if (a.trong && b.trong) return cungPhia ? "trong cùng phía" : "so le trong";
  if (a.trong !== b.trong && cungPhia) return "đồng vị";
  return "khác";
}
// hai đường thẳng (mỗi đường có tên nghiêng ở đầu) song song: hai nét cùng phương; có mũi tên nhỏ trên mỗi đường
function songSong(svg, H, a, b, ten) {
  const la = H.L.find((l) => dist(l.a, H.o[a]) < 0.8 || dist(l.b, H.o[a]) < 0.8), lb = H.L.find((l) => dist(l.a, H.o[b]) < 0.8 || dist(l.b, H.o[b]) < 0.8);
  assert.ok(la && lb, ten + ": không thấy đường thẳng " + a + " hay " + b);
  const ss = Math.abs(cross(subv(la.b, la.a), subv(lb.b, lb.a))) <= 1e-3 * dist(la.a, la.b) * dist(lb.a, lb.b);
  const mui = polylines(svg).filter((p) => p.p.length === 6).map((p) => [p.p[2], p.p[3]]);
  const coMui = (l) => mui.some((m) => dDoan(m, l.a, l.b) < 1.5);
  return { ss, mui: coMui(la) && coMui(lb), la, lb };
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
// tứ giác ABCD vẽ trong hình (bốn cạnh có nét), lồi; loại: tính từ toạ độ
function tuGiac(H, s, ten) {
  const v = H.tachTen(s), X = v.map((k) => H.o[k]);
  v.forEach((k, i) => assert.ok(H.coNet(X[i], X[(i + 1) % 4]), ten + ": thiếu cạnh " + k + v[(i + 1) % 4]));
  const z = X.map((p, i) => cross(subv(X[(i + 1) % 4], p), subv(X[(i + 2) % 4], X[(i + 1) % 4])));
  assert.ok(z.every((t) => t > 0) || z.every((t) => t < 0), ten + ": tứ giác " + s + " phải là tứ giác lồi");
  const canh = X.map((p, i) => dist(p, X[(i + 1) % 4])), goc4 = X.map((p, i) => goc(p, X[(i + 3) % 4], X[(i + 1) % 4]));
  const ss1 = songSongDoan(X[0], X[1], X[3], X[2]), ss2 = songSongDoan(X[1], X[2], X[0], X[3]);
  const hbh = ss1 && ss2, vuong = goc4.every((g) => Math.abs(g - 90) < 0.3), deu = canh.every((c) => bangNhau(c, canh[0]));
  const cheo = [dist(X[0], X[2]), dist(X[1], X[3])];
  return { v, X, canh, goc: goc4, hbh, hcn: hbh && vuong, thoi: hbh && deu, vuongT: hbh && vuong && deu, thang: ss1 || ss2, cheo,
    thangCan: (ss1 && !ss2 && bangNhau(cheo[0], cheo[1])) || (ss2 && !ss1 && bangNhau(cheo[0], cheo[1])) };
}
// số đo góc ghi trong hình và góc ? của một tứ giác, tam giác: { "A": 95, …, "?": "D" }
const gocTuGiac = (svg, H, ten) => {
  const G = gocGhi(svg, H, ten), S = gocSo(svg, H, ten), out = {};
  G.forEach((g_) => { assert.ok(!(g_.O in out), ten + ": hai số đo ở đỉnh " + g_.O); out[g_.O] = g_.v; });
  Object.keys(S).forEach((k) => { assert.ok(/\?$/.test(k), ten + ": số lạ ở góc " + k); out["?"] = k[0]; out["?h"] = S[k].h; });
  return out;
};

/* ---------- lựa chọn, thang chấm ---------- */
// đúng một lựa chọn thoả f (hàm nhận chữ của lựa chọn); trả về lựa chọn đó
const motLuaChon = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "cần đúng một lựa chọn thoả: " + JSON.stringify(m) + " trong " + JSON.stringify(q.o)); return m[0]; };
// số đo góc "52°", độ dài "7 cm" trong lựa chọn
const doLC = (q, v) => motLuaChon(q, (o) => o === fmtDec(isR(v) ? v : F(v)) + "°");
const daiLC = (q, v, dv) => motLuaChon(q, (o) => o === fmtDec(isR(v) ? v : F(v)) + " " + (dv || "cm"));
// lựa chọn bằng đa thức p (đọc bằng P); các lựa chọn khác phải khác p
const lcDT = (q, p) => motLuaChon(q, (o) => pEq(P(o), p));
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1); };
// đẳng thức (chuỗi) "A = B = C" giữa các biểu thức đa thức: mọi vế bằng nhau
const dtDung = (s) => { const v = String(s).split(" = "); assert.ok(v.length >= 2, "không phải đẳng thức: " + s); const p0 = P(v[0]); return v.slice(1).every((x) => pEq(P(x), p0)); };
// tự luận: điểm mỗi ý chia hết cho 0,25, tổng 2 điểm; thang chấm có các chữ rb, gợi ý có các chữ xx; mọi đẳng thức sau dấu “: ” cuối
// của một ý thang chấm (ý có dấu “=”) và mọi đẳng thức của gợi ý ghi trong dấu « » đều đúng
const essayCheck = (q, rb, xx) => {
  const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu “" + s + "”")); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu “" + s + "”"));
  q.rubric.forEach((c) => { const k = c.c.lastIndexOf(": "); if (k >= 0 && / = /.test(c.c.slice(k + 2)) && !/[A-Z]/.test(c.c.slice(k + 2))) assert.ok(dtDung(c.c.slice(k + 2).replace(/[.;]$/, "")), "thang chấm: đẳng thức sai “" + c.c + "”"); });
  [...q.x.matchAll(/«([^»]+)»/g)].forEach((m) => assert.ok(dtDung(m[1]), "gợi ý: đẳng thức sai «" + m[1] + "»"));
};
// ý của câu đúng/sai 4 ý về đa thức: đẳng thức, bậc, hệ số, đồng dạng, chia hết, giá trị
const yDT = (s, ctx) => {
  let m;
  if ((m = /^Đơn thức (.+) thu gọn là (.+)$/.exec(s))) return thuGon(m[2]) && pEq(P(m[1]), P(m[2]));
  if ((m = /^Hệ số của đơn thức (.+) là (.+)$/.exec(s))) { const p = P(m[1]); assert.ok(laDon(p) && thuGon(m[1]), "đơn thức thu gọn: " + m[1]); return eq([...p.values()][0], fr(m[2])); }
  if ((m = /^Hai đơn thức (.+) và (.+) đồng dạng$/.exec(s))) return dongDang(m[1], m[2]);
  if ((m = /^Đơn thức (\S+) có bậc là (\d+)$/.exec(s))) return bac(P(m[1])) === +m[2];
  if ((m = /^Đơn thức (.+) chia hết cho đơn thức (.+)$/.exec(s))) return chiaHetDon(phanBien(m[1]), phanBien(m[2]));
  if ((m = /^Đa thức (.+) chia hết cho đơn thức (.+)$/.exec(s))) { const kb = phanBien(m[2]); return [...P(m[1]).keys()].every((k) => chiaHetDon(k, kb)); }
  if ((m = /^(.+) có (\d+) hạng tử$/.exec(s))) { const t = ctx[m[1]]; assert.ok(t, "chưa biết đa thức " + m[1]); return t.split(/ [+−] /).length === +m[2]; }
  if ((m = /^Dạng thu gọn của (\w) là (.+)$/.exec(s))) return pEq(P(ctx[m[1]]), P(m[2]));
  if ((m = /^Bậc của (\w) là (\d+)$/.exec(s))) return bac(P(ctx[m[1]])) === +m[2];
  if ((m = /^Giá trị của (\w) tại (.+) là (.+)$/.exec(s))) { const vars = {}; m[2].split(", ").forEach((g) => { const k = /^(\w) = (.+)$/.exec(g); vars[k[1]] = fr(k[2]); }); return eq(giaTri(P(ctx[m[1]]), vars), fr(m[3])); }
  return dtDung(s);
};
/* ---------- hình học: thử bằng số trên nhiều hình ngẫu nhiên (toạ độ thường, trục y hướng lên) ---------- */
const rnd = (a, b) => a + (b - a) * Math.random();
function thuDinhLi(ten, f) { let n_ = 0; for (let i = 0; i < 400 && n_ < 200; i++) { const e = f(); if (e === null) continue; n_++; assert.ok(e < 1e-6, ten + ": điều phải chứng minh sai trên một hình (" + e + ")"); } assert.ok(n_ >= 100, ten + ": thử được quá ít hình"); }
const catDuong = (P_, u, Q, v) => { const d = cross(u, v); if (Math.abs(d) < 1e-9) return null; const w = subv(Q, P_), t = cross(w, v) / d; return [P_[0] + t * u[0], P_[1] + t * u[1]]; };
const cong = (p, q) => [p[0] + q[0], p[1] + q[1]];
const donVi = (v) => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l]; };
const nhanV = (p, k) => [p[0] * k, p[1] * k];
const tamGiacNN = () => { const A = [rnd(-3, 3), rnd(2, 6)], B = [rnd(-6, -1), rnd(-2, 0)], C = [rnd(1, 6), rnd(-2, 0)]; return Math.abs(cross(subv(B, A), subv(C, A))) > 4 ? [A, B, C] : null; };
// tứ giác ABCD (theo thứ tự) là hình bình hành: vectơ AB = vectơ DC; trả về sai lệch
const lechHBH = (A, B, C, D) => dist(subv(B, A), subv(C, D));
// chuỗi là một tích: bỏ hết các cặp ngoặc thì không còn dấu “+”, “−” giữa các hạng tử, và có ít nhất một ngoặc
const laTich = (s) => { let t = String(s), u_; do { u_ = t; t = t.replace(/\([^()]*\)/g, "■"); } while (t !== u_); return /■/.test(t) && !/ [+−] /.test(t); };
const phanTich = (q) => { const s = xs(q, /Phân tích đa thức (.+) thành nhân tử/)[0], o = lcDT(q, P(s)); assert.ok(laTich(o), "đáp án là một tích: " + o); return o; };

/* ---------- hàm phụ của các mục kiểm tra ---------- */
const hinhDaDoc = new Set();
const doc = (q) => { assert.ok(q.svg, "câu cần hình"); hinhDaDoc.add(q.svg); return q.svg; };
// phát biểu về hình (toạ độ X; tứ giác tên tg cho góc gọi một chữ): độ dài, tỉ số, song song, vuông góc, góc, tam giác đều; sai lệch dưới 0,5 %
const yHinh = (s, X, tg) => {
  const d = (k) => { assert.ok(X[k[0]] && X[k[1]], "thiếu điểm của " + k); return dist(X[k[0]], X[k[1]]); }, gl = (k) => goc(X[k[1]], X[k[0]], X[k[2]]);
  const gocMot = (k) => { const i = tg.indexOf(k); return goc(X[k], X[tg[(i + 3) % 4]], X[tg[(i + 1) % 4]]); }, bn = (a, b) => Math.abs(a - b) <= 0.005 * Math.max(Math.abs(a), Math.abs(b), 1e-9);
  let m;
  if ((m = /^(\w\w)\/(\w\w) = (\w\w)\/(\w\w)$/.exec(s))) return bn(d(m[1]) / d(m[2]), d(m[3]) / d(m[4]));
  if ((m = /^(\w\w) = (\w\w)\/2$/.exec(s))) return bn(d(m[1]), d(m[2]) / 2);
  if ((m = /^(\w\w) = 2(\w\w)$/.exec(s))) return bn(d(m[1]), 2 * d(m[2]));
  if ((m = /^(\w\w) = (\w\w)$/.exec(s))) return bn(d(m[1]), d(m[2]));
  if ((m = /^(\w\w) \/\/ (\w\w)$/.exec(s))) return songSongDoan(X[m[1][0]], X[m[1][1]], X[m[2][0]], X[m[2][1]]);
  if ((m = /^(\w\w) ⊥ (\w\w)$/.exec(s))) return Math.abs(dot(subv(X[m[1][1]], X[m[1][0]]), subv(X[m[2][1]], X[m[2][0]]))) <= 2e-3 * d(m[1]) * d(m[2]);
  if ((m = /^Góc (\w{3}) = góc (\w{3})$/.exec(s))) return Math.abs(gl(m[1]) - gl(m[2])) < 0.3;
  if ((m = /^Góc (\w) = góc (\w)$/.exec(s))) return Math.abs(gocMot(m[1]) - gocMot(m[2])) < 0.3;
  if ((m = /^Góc (\w) \+ góc (\w) = (\d+)°$/.exec(s))) return Math.abs(gocMot(m[1]) + gocMot(m[2]) - +m[3]) < 0.3;
  if ((m = /^Tam giác (\w{3}) là tam giác đều$/.exec(s))) return bn(d(m[1][0] + m[1][1]), d(m[1][1] + m[1][2])) && bn(d(m[1][1] + m[1][2]), d(m[1][0] + m[1][2]));
  throw new Error("ý lạ: " + s);
};
// câu đúng/sai 4 ý không có hình: đánh giá mỗi ý trên 200 hình ngẫu nhiên của họ hình đề cho; ý nào cũng phải cùng một kết quả trên mọi hình
const theoMau = (q, tao, tg) => { const kq = q.o.map(() => new Set()); for (let i = 0; i < 200; i++) { const X = tao(); q.o.forEach((s, k) => kq[k].add(yHinh(s, X, tg))); }
  return kq.map((k, i) => { assert.equal(k.size, 1, "ý “" + q.o[i] + "” lúc đúng lúc sai tuỳ hình"); return [...k][0]; }); };

/* ---------- phần riêng của kho Toán 8 giữa kì I ---------- */
const near = (a, b) => Math.abs(a - b) < 0.6;
// phát biểu về hình như yHinh, thêm “góc A = 90°” (góc gọi một chữ, số đo), chữ “góc” viết thường
const yHinh2 = (s, X, tg) => {
  s = s.replace(/^góc /, "Góc ");
  const m = /^Góc (\w) = (\d+)°$/.exec(s);
  if (m) { const i = tg.indexOf(m[1]); assert.ok(i >= 0, "đỉnh lạ " + m[1]); return Math.abs(goc(X[m[1]], X[tg[(i + 3) % 4]], X[tg[(i + 1) % 4]]) - +m[2]) < 0.3; }
  return yHinh(s, X, tg);
};
// mỗi lựa chọn là một phát biểu về hình; đúng một phát biểu luôn đúng trên mọi hình ngẫu nhiên thoả đề (tao), các phát biểu khác sai
// ở ít nhất một hình
const luonDung = (q, tao, tg, f) => { f = f || yHinh2; const kq = q.o.map(() => new Set()); for (let i = 0; i < 300; i++) { const X = tao(); q.o.forEach((s, k) => kq[k].add(f(s, X, tg))); }
  return motLuaChon(q, (o) => { const k = kq[q.o.indexOf(o)]; return k.size === 1 && k.has(true); }); };
// lựa chọn đúng thì luôn đúng, lựa chọn sai thì có hình làm sai: kiểm tra thêm mọi lựa chọn sai đều có lúc sai
const theoMau2 = (q, tao, tg) => { const kq = q.o.map(() => new Set()); for (let i = 0; i < 300; i++) { const X = tao(); q.o.forEach((s, k) => kq[k].add(yHinh2(s, X, tg))); }
  return kq.map((k, i) => { assert.equal(k.size, 1, "ý “" + q.o[i] + "” lúc đúng lúc sai tuỳ hình"); return [...k][0]; }); };
const xoay = (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)];
const dich = (X, t, v) => Object.fromEntries(Object.entries(X).map(([k, p]) => [k, cong(xoay(p, t), v)]));
const ngauNhien = (X) => dich(X, rnd(0, 2 * Math.PI), [rnd(-3, 3), rnd(-3, 3)]);
// họ hình ngẫu nhiên: hình bình hành, hình thoi, hình chữ nhật, hình vuông, hình thang cân (theo tên đỉnh tg)
const tenHinh = (tg, A, B, C, D) => ({ [tg[0]]: A, [tg[1]]: B, [tg[2]]: C, [tg[3]]: D });
const hbhNN = (tg) => { const a = rnd(2, 6), b = rnd(1.5, 5), g = rnd(25, 155) * RAD; return ngauNhien(tenHinh(tg, [0, 0], [a, 0], [a + b * Math.cos(g), b * Math.sin(g)], [b * Math.cos(g), b * Math.sin(g)])); };
const thoiNN = (tg) => { const a = rnd(2, 6), g = rnd(25, 155) * RAD; if (Math.abs(g - Math.PI / 2) < 0.05) return thoiNN(tg); return ngauNhien(tenHinh(tg, [0, 0], [a, 0], [a + a * Math.cos(g), a * Math.sin(g)], [a * Math.cos(g), a * Math.sin(g)])); };
const hcnNN = (tg) => { const a = rnd(2, 6), b = rnd(1.5, 5); if (Math.abs(a - b) < 0.1) return hcnNN(tg); return ngauNhien(tenHinh(tg, [0, 0], [a, 0], [a, b], [0, b])); };
const vuongNN = (tg) => { const a = rnd(2, 6); return ngauNhien(tenHinh(tg, [0, 0], [a, 0], [a, a], [0, a])); };
// hình thang cân: đáy nhỏ ở trên (đỉnh 0, 1), đáy lớn ở dưới (đỉnh 2, 3); góc ở đáy lớn bằng g (độ), cho trước thì giữ
const thangCanNN = (tg, g) => { const d = rnd(4, 8), h = rnd(1, 4), gg = (g || rnd(40, 80)) * RAD, l = h / Math.tan(gg); if (2 * l >= d - 0.3) return thangCanNN(tg, g);
  return ngauNhien(tenHinh(tg, [l, h], [d - l, h], [d, 0], [0, 0])); };
const thangCanOK = (X, tg) => { const [A, B, C, D] = [...tg].map((k) => X[k]); return songSongDoan(A, B, D, C) && !songSongDoan(B, C, A, D) && Math.abs(dist(A, C) - dist(B, D)) < 1e-6; };
// tứ giác lồi: bốn cạnh có nét, mọi tích có hướng của hai cạnh liên tiếp cùng dấu; không tự cắt
const loi = (X) => { const z = X.map((p, i) => cross(subv(X[(i + 1) % 4], p), subv(X[(i + 2) % 4], X[(i + 1) % 4]))); return z.every((t) => t > 0) || z.every((t) => t < 0); };
const tuCat = (X) => { const cat = (p1, p2, p3, p4) => { const d1 = cross(subv(p2, p1), subv(p3, p1)), d2 = cross(subv(p2, p1), subv(p4, p1)), d3 = cross(subv(p4, p3), subv(p1, p3)), d4 = cross(subv(p4, p3), subv(p2, p3)); return d1 * d2 < 0 && d3 * d4 < 0; };
  return cat(X[0], X[1], X[2], X[3]) || cat(X[1], X[2], X[3], X[0]); };
// hình chữ nhật có góc trên bên phải bị cắt bỏ một hình vuông: phần còn lại tô acc (fill-opacity 0.6), phần cắt tô surface, nét đứt.
// Chữ ghi chiều dài ở dưới cạnh dưới, chiều rộng bên trái cạnh trái (căn phải), cạnh hình vuông ở trên cạnh trên của nó. Mỗi chữ là
// biểu thức bậc nhất của x hoặc một số: tìm x và tỉ lệ vẽ k từ chiều dài và cạnh hình vuông, rồi chiều rộng phải khớp (sai lệch dưới 1 %)
const docCat = (svg, ten) => {
  const R = rects(svg), o = R.filter((r) => r.fill === "acc"), c = R.filter((r) => r.fill === "surface");
  assert.ok(o.length === 1 && c.length === 1 && /fill-opacity="0.6"/.test(svg), ten + ": một hình chữ nhật tô acc (0.6), một phần cắt tô surface");
  const [O, C] = [o[0], c[0]];
  assert.ok(near(C.x + C.w, O.x + O.w) && near(C.y, O.y) && near(C.w, C.h) && C.w < O.w && C.h < O.h, ten + ": phần cắt là hình vuông ở góc trên bên phải");
  const T = texts(svg).filter((t) => !t.b && t.fs === 14);
  const mot = (f, viTri) => { const k = T.filter(f); assert.equal(k.length, 1, ten + ": cần đúng một chữ " + viTri); return k[0].t; };
  const eW = mot((t) => tamChu(t)[1] > O.y + O.h && near(tamChu(t)[0], O.x + O.w / 2), "dưới cạnh dưới"), eH = mot((t) => t.anchor === "end" && hopChu(t)[2] < O.x && near(tamChu(t)[1], O.y + O.h / 2), "bên trái"),
    eS = mot((t) => tamChu(t)[1] < O.y && near(tamChu(t)[0], C.x + C.w / 2), "trên phần cắt");
  const bac1 = (e) => { const p = P(e); assert.ok([...p.keys()].every((k) => k === "" || k === "x1"), ten + ": chữ ghi cạnh là biểu thức bậc nhất của x: " + e); return [toNum(heSo(p, "x1")), toNum(heSo(p, ""))]; };
  const [a1, b1] = bac1(eW), [a2, b2] = bac1(eH), [a3, b3] = bac1(eS), x = (b3 * O.w - b1 * C.w) / (a1 * C.w - a3 * O.w), k = O.w / (a1 * x + b1);
  assert.ok(x > 0 && a3 * x + b3 > 0 && Math.abs(O.h - k * (a2 * x + b2)) <= 0.01 * O.h, ten + ": chiều rộng không đúng tỉ lệ với chiều dài, cạnh hình vuông");
  return { W: eW, H: eH, S: eS, x };
};
// góc ghi ở đỉnh (một số đo hay dấu ?) và hình đọc được
const hinhTG = (q, tg, ten) => { const svg = doc(q), H = docHinh(svg, ten), t = tuGiac(H, tg, ten), g = gocTuGiac(svg, H, ten); return { svg, H, t, g }; };
const dongNhat = (p, k) => { assert.ok(p.size <= 1 && !([...p.keys()][0] || ""), k + " là một số"); return heSo(p, ""); };
// biểu thức hai biến có giá trị không đổi khi các biến thoả một điều kiện: thử trên nhiều bộ số hữu tỉ, trả giá trị
const khongDoi = (p, tao) => { const v = new Set(); for (let i = 1; i <= 12; i++) { const b = tao(F(i * 7 - 40, 3)); v.add(str(giaTri(p, b))); } assert.equal(v.size, 1, "giá trị thay đổi theo biến"); return fr([...v][0]); };
// tổng số hạng tử viết (tách theo “ + ”, “ − ” ở ngoài ngoặc) bằng số hạng tử sau khi thu gọn: đa thức đã thu gọn
const soHangTu = (s) => String(s).replace(/^[−-]/, "").split(/ [+−] /).length;
const daThuGon = (s) => soHangTu(s) === P(s).size;
// ý của câu đúng/sai 4 ý về đa thức có tên (ctx: tên → chữ của đa thức): bậc, hệ số của một hạng tử, giá trị, thu gọn, đẳng thức có tên
const yDaThuc = (s, ctx) => {
  const thay = (t) => t.replace(/\b([A-Z])\b/g, (m, k) => (ctx[k] ? "(" + ctx[k] + ")" : m));
  let m;
  if ((m = /^(\w) và (\w) là hai đơn thức đồng dạng$/.exec(s))) return dongDang(ctx[m[1]], ctx[m[2]]);
  if ((m = /^(\w) có bậc là (\d+)$/.exec(s))) return bac(P(ctx[m[1]])) === +m[2];
  if ((m = /^(.+) có bậc là (\d+)$/.exec(s))) return bac(P(thay(m[1]))) === +m[2];
  if ((m = /^Hạng tử (\S+) có hệ số là (\S+)$/.exec(s))) { const k = phanBien(m[1]); assert.ok(Object.values(ctx).some((v) => P(v).has(k) && eq(P(v).get(k), [...P(m[1]).values()][0])), "hạng tử " + m[1] + " có trong đa thức"); return eq([...P(m[1]).values()][0], fr(m[2])); }
  if ((m = /^Giá trị của (.+) tại (.+) là (\S+)$/.exec(s))) { const vars = {}; m[2].split(", ").forEach((g_) => { const k = /^(\w) = (.+)$/.exec(g_); vars[k[1]] = fr(k[2]); }); return eq(giaTri(P(thay(m[1])), vars), fr(m[3])); }
  if ((m = /^(\w) là đa thức thu gọn$/.exec(s))) return daThuGon(ctx[m[1]]);
  if ((m = /^(\w) chia hết cho đơn thức (.+)$/.exec(s))) { const kb = phanBien(m[2]); return [...P(ctx[m[1]]).keys()].every((k) => chiaHetDon(k, kb)); }
  if (/ = /.test(s)) { const [l, r] = s.split(" = "); return pEq(P(thay(l)), P(r)); }
  throw new Error("ý lạ: " + s);
};
const ctxCua = (q) => Object.fromEntries([...q.q.matchAll(/\b([A-Z]) = ([^,.]+?)(?=,| và |\. |\.$)/g)].map((m) => [m[1], m[2]]));
// dấu hiệu nhận biết (bảng): mỗi điều kiện → tạo tứ giác thoả điều kiện; đúng khi mọi tứ giác tạo ra là hình cần nhận biết, sai khi có
// phản ví dụ (hình tạo ra không phải hình đó). Tứ giác đặt tên ABCD (hay theo tg), O là giao điểm hai đường chéo
const giaoCheo = (X, tg) => catDuong(X[tg[0]], subv(X[tg[2]], X[tg[0]]), X[tg[1]], subv(X[tg[3]], X[tg[1]]));
const laHCN2 = (X, tg) => { const [A, B, C, D] = [...tg].map((k) => X[k]); return lechHBH(A, B, C, D) < 1e-6 && Math.abs(goc(A, B, D) - 90) < 1e-6; };
const laThoi2 = (X, tg) => { const [A, B, C, D] = [...tg].map((k) => X[k]); return lechHBH(A, B, C, D) < 1e-6 && Math.abs(dist(A, B) - dist(B, C)) < 1e-6; };
const laVuong2 = (X, tg) => laHCN2(X, tg) && laThoi2(X, tg);
const DK_HCN_O = { // tứ giác MNPQ, hai đường chéo MP, NQ cắt nhau tại O
  "OM = ON = OP = OQ": () => { for (let i = 0; i < 100; i++) { const r = rnd(1, 5), a = rnd(0, 180), b = a + rnd(20, 160), u = [Math.cos(a * RAD), Math.sin(a * RAD)], v = [Math.cos(b * RAD), Math.sin(b * RAD)];
    if (!laHCN2({ M: nhanV(u, r), N: nhanV(v, r), P: nhanV(u, -r), Q: nhanV(v, -r) }, "MNPQ")) return false; } return true; },
  "OM = OP, ON = OQ và MP ⊥ NQ": () => { const X = { M: [-3, 0], N: [0, -1.5], P: [3, 0], Q: [0, 1.5] }; return laHCN2(X, "MNPQ"); }, // hình thoi
  "MP = NQ": () => { const X = { M: [-2, 2], N: [2, 2], P: [3, 0], Q: [-3, 0] }; assert.ok(Math.abs(dist(X.M, X.P) - dist(X.N, X.Q)) < 1e-9); return laHCN2(X, "MNPQ"); }, // hình thang cân
  "góc M = góc P = 90°": () => { const N = [-3, 0], Q = [3, 0], M = [0, -3], P_ = [3 * Math.cos(40 * RAD), 3 * Math.sin(40 * RAD)], X = { M, N, P: P_, Q }; // hai tam giác vuông chung cạnh huyền NQ
    assert.ok(Math.abs(goc(M, Q, N) - 90) < 1e-6 && Math.abs(goc(P_, N, Q) - 90) < 1e-6 && loi([M, N, P_, Q]), "phản ví dụ lồi, có góc M, góc P vuông"); return laHCN2(X, "MNPQ"); },
};
const DK_VUONG = { // ý của câu đúng/sai 4 ý về hình vuông, hình thoi (tứ giác ABCD)
  "Tứ giác có AC ⊥ BD thì là hình thoi": () => { const X = { A: [0, 3], B: [2, 0], C: [0, -1], D: [-2, 0] }; assert.ok(Math.abs(dot(subv(X.C, X.A), subv(X.D, X.B))) < 1e-9); return laThoi2(X, "ABCD"); }, // cái diều
  "Hình bình hành có một góc vuông thì là hình vuông": () => { const X = { A: [0, 0], B: [5, 0], C: [5, 2], D: [0, 2] }; return laVuong2(X, "ABCD"); },
  "Hình thoi có AC = BD thì là hình vuông": () => { for (let i = 0; i < 200; i++) { const X = thoiNN("ABCD"); if (Math.abs(dist(X.A, X.C) - dist(X.B, X.D)) < 1e-3) { if (!laVuong2(X, "ABCD")) return false; } }
    // hình thoi có hai đường chéo bằng nhau: dựng từ O với hai nửa đường chéo bằng nhau, vuông góc
    for (let i = 0; i < 100; i++) { const r = rnd(1, 4), a = rnd(0, 2 * Math.PI), u = [Math.cos(a), Math.sin(a)], v = [-Math.sin(a), Math.cos(a)]; if (!laVuong2({ A: nhanV(u, r), B: nhanV(v, r), C: nhanV(u, -r), D: nhanV(v, -r) }, "ABCD")) return false; } return true; },
  "Hình chữ nhật có AC ⊥ BD thì là hình vuông": () => { for (let i = 0; i < 100; i++) { const r = rnd(1, 4), a = rnd(0, 2 * Math.PI), u = [Math.cos(a), Math.sin(a)], v = [-Math.sin(a), Math.cos(a)];
    const X = { A: nhanV(u, r), B: nhanV(v, r), C: nhanV(u, -r), D: nhanV(v, -r) }; assert.ok(laHCN2(X, "ABCD")); if (!laVuong2(X, "ABCD")) return false; } return true; }, // hình chữ nhật có hai đường chéo vuông góc: dựng từ O
};
// câu dùng để tự thử bộ dò lộ đáp án: lời giải câu khác có “= 92°”, “bằng 8 000”, “là 7,5 cm”, cả hai vế một cặp nối; hệ số, thừa số không tính
const TU_THU = { khac: "Biết xy = 6. Tính giá trị của đa thức M = x²y² + 2xy − 3.", lo: [
  ["Tính số đo góc M của tứ giác IKLM trong hình vẽ.", "Ví dụ góc đó = 92°.", ["92°"]],
  ["Tính giá trị của biểu thức x³ + 6x² + 12x + 8 tại x = 18.", "Giá trị bằng 8 000.", [8000]],
  ["Tính giá trị của biểu thức x³ + 6x² + 12x + 8 tại x = 18.", "Ta có 8 000x là một đơn thức.", []],
  ["Độ dài đoạn thẳng OC là", "Độ dài là 7,5 cm.", ["7,5"]],
  ["Nối mỗi phép chia ở cột trái với thương của nó ở cột phải.", "Ví dụ 8x³y² : 2xy = 4x²y.", ["8x³y² : 2xy → 4x²y"]],
] };

/* ---------- kiểm tra từng câu: has (chữ có trong đề bài hay một lựa chọn), right(q) (đáp án tính bằng code), more(q) (kiểm tra thêm), essay(q) ---------- */
const CHECKS = [
  /* Đơn thức */
  { has: "Trong các đơn thức dưới đây, đơn thức nào là đơn thức thu gọn?", right: (q) => motLuaChon(q, thuGon) },
  { has: "Đơn thức −5x²y³ đồng dạng với đơn thức nào dưới đây?", right: (q) => motLuaChon(q, (o) => dongDang(o, "−5x²y³")) },
  { has: "Cộng ba đơn thức 3x²y, (−8)x²y và x²y", right: (q) => { const p = xs(q, /Cộng ba đơn thức (.+), (.+) và (.+), ta được/).map(P).reduce(pAdd); assert.ok(laDon(p)); return [...p.values()][0]; } },
  { has: "Hệ số và phần biến của đơn thức −(2/5)x³y là", right: (q) => { const p = P(xs(q, /của đơn thức (\S+) là$/)[0]), [[k, c]] = [...p];
    return motLuaChon(q, (o) => { const [a, b] = o.split(" và "); try { return eq(fr(a), c) && phanBien(b) === k && !/\d/.test(b.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, "")); } catch (e) { return false; } }); } },
  { has: "Cho đơn thức A = (−2x²y) · (3xy²z). Bậc của A là bao nhiêu?", right: (q) => F(bac(P(xs(q, /A = (.+)\. Bậc/)[0]))) },
  { has: "Tính giá trị của đơn thức 5x²y³ tại x = −2, y = −1.", right: (q) => { const [s, x, y] = xs(q, /đơn thức (.+) tại x = (\S+), y = (\S+)\.$/); assert.ok(laDon(P(s))); return giaTri(P(s), { x: fr(x), y: fr(y) }); } },
  { has: "Thu gọn đơn thức 1,5x²y · (−4)xy³, ta được", right: (q) => { const o = lcDT(q, P(xs(q, /đơn thức (.+), ta được$/)[0])); assert.ok(thuGon(o)); return o; } },
  { has: "Cho ba đơn thức A = 4xy², B = −xy², C = 3x²y.", right: (q) => { const ctx = ctxCua(q); assert.deepEqual(Object.keys(ctx), ["A", "B", "C"]); return q.o.map((s) => yDaThuc(s, ctx)); } },
  /* Đa thức */
  { has: "Bậc của đa thức 4x³y − 2x²y² + xy⁵ − 7 là", right: (q) => { const s = xs(q, /đa thức (.+) là$/)[0]; assert.ok(daThuGon(s), "đa thức đã thu gọn"); return motLuaChon(q, (o) => o === String(bac(P(s)))); } },
  { has: "Sau khi thu gọn đa thức M = x²y + 5xy² − 8x²y − 2xy², hệ số của x²y là bao nhiêu?", right: (q) => heSo(P(xs(q, /M = (.+), hệ số/)[0]), "x2.y1") },
  { has: "Nối mỗi đa thức ở cột trái với số chỉ bậc của đa thức đó ở cột phải.", right: (q) => q.l.map((l) => { assert.ok(daThuGon(l)); const m = q.r.filter((r) => +r === bac(P(l))); assert.equal(m.length, 1); return m[0]; }) },
  { has: "Đa thức nào dưới đây là đa thức thu gọn?", right: (q) => motLuaChon(q, daThuGon) },
  { has: "Cho đa thức P = 5x²y − 2xy³ + x − 1. Mỗi ý sau đúng hay sai?", right: (q) => { const ctx = { P: xs(q, /P = (.+)\. Mỗi ý/)[0] }; return q.o.map((s) => yDaThuc(s, ctx)); } },
  { has: "Biết xy = 6. Tính giá trị của đa thức M = x²y² + 2xy − 3.", right: (q) => { const [k, s] = xs(q, /xy = (\S+)\. Tính giá trị của đa thức M = (.+)\.$/); return khongDoi(P(s), (t) => ({ x: t, y: div(fr(k), t) })); } },
  { has: "Cho đa thức Q = 3x²y − xy² + 2xy. Giá trị của Q khi x = 2 và y = −3 là bao nhiêu?", right: (q) => { const [s, x, y] = xs(q, /Q = (.+)\. Giá trị của Q khi x = (\S+) và y = (\S+) là/); return giaTri(P(s), { x: fr(x), y: fr(y) }); } },
  { has: "Tại x = 1, y = −1, đa thức nào dưới đây nhận giá trị 0?", right: (q) => motLuaChon(q, (o) => giaTri(P(o), { x: F(1), y: F(-1) }).n === 0) },
  /* Phép cộng và phép trừ đa thức */
  { has: "Cho A = 4x²y − 5xy² + 3 và B = −x²y + 2xy² − 7. Tính giá trị của A + B tại x = −1, y = 2.", right: (q) => { const [a, b, x, y] = xs(q, /A = (.+) và B = (.+)\. Tính giá trị của A \+ B tại x = (\S+), y = (\S+)\.$/); return giaTri(pAdd(P(a), P(b)), { x: fr(x), y: fr(y) }); } },
  { has: "Cho A = 3x² − xy + 2y², B = x² + 2xy − y² và C = −2x² + xy. Đa thức A − B + C là", right: (q) => { const [a, b, c] = xs(q, /A = (.+), B = (.+) và C = (.+)\. Đa thức/).map(P); return lcDT(q, pAdd(pSub(a, b), c)); } },
  { has: "Cho hai đa thức P = 5xy − 2x² + 1 và Q = 2x² − 3xy + 4.", right: (q) => { const ctx = ctxCua(q); assert.deepEqual(Object.keys(ctx), ["P", "Q"]); return q.o.map((s) => yDaThuc(s, ctx)); } },
  { has: "Sắp xếp các bước để thu gọn hiệu (4x² − xy + 3) − (x² − 5xy − 2).", right: (q) => { const goc_ = P(xs(q, /thu gọn hiệu (.+)\.$/)[0]), buoc = ["Bỏ dấu ngoặc", "Nhóm các hạng tử đồng dạng", "Thu gọn"].map((b) => { const o = q.o.find((x) => x.startsWith(b + ": ")); assert.ok(o, "thiếu bước " + b); return o; });
    buoc.forEach((o) => assert.ok(pEq(P(o.split(": ")[1]), goc_), "bước “" + o + "” bằng hiệu đã cho")); assert.ok(!/\(/.test(buoc[0].split(": ")[1]), "bỏ dấu ngoặc"); assert.ok(daThuGon(buoc[2].split(": ")[1]), "bước cuối đã thu gọn"); return buoc; } },
  { has: "Ba cạnh của một khu đất hình tam giác lần lượt dài", right: (q) => { const [a, b, c, x, y] = xs(q, /dài \((.+)\) m, \((.+)\) m và \((.+)\) m\. Khi x = (\S+) và y = (\S+),/), v = { x: fr(x), y: fr(y) }, d = [a, b, c].map((s) => toNum(giaTri(P(s), v)));
    assert.ok(d[0] + d[1] > d[2] && d[0] + d[2] > d[1] && d[1] + d[2] > d[0], "ba cạnh của một tam giác"); return giaTri(pAdd(pAdd(P(a), P(b)), P(c)), v); } },
  { has: "Tìm đa thức N, biết (5x²y − 3xy + 1) − N = 2x²y + xy − 4.", right: (q) => { const [l, r] = xs(q, /biết \((.+)\) − N = (.+)\.$/); return lcDT(q, pSub(P(l), P(r))); } },
  { has: "Ngày thứ nhất một cửa hàng bán được (3x² + 2x − 1) kg gạo", right: (q) => { const [a, b, x] = xs(q, /bán được \((.+)\) kg gạo; ngày thứ hai bán được ít hơn ngày thứ nhất \((.+)\) kg\. .* khi x = (\S+)\.$/); const n1 = P(a), n2 = pSub(n1, P(b));
    assert.ok(toNum(giaTri(n2, { x: fr(x) })) > 0, "ngày thứ hai bán được số dương"); return giaTri(pAdd(n1, n2), { x: fr(x) }); } },
  { has: "Rút gọn biểu thức T = (3x²y − 2xy + 5) − (x²y − 2xy) − (2x²y − 1)", right: (q) => dongNhat(P(xs(q, /T = (.+), ta được/)[0]), "T") },
  /* Phép nhân đa thức */
  { has: "Tích (2x − y)(x + 3y) bằng", right: (q) => lcDT(q, P(xs(q, /Tích (.+) bằng$/)[0])) },
  { has: "Đa thức nào dưới đây bằng tích (x − 2)(x² + x − 1)?", right: (q) => lcDT(q, P(xs(q, /bằng tích (.+)\?$/)[0])) },
  { has: "Sân trường hình chữ nhật dài (2x + 3) m, rộng (x + 1) m.", right: (q) => { const h = docCat(doc(q), "sân trường"), [w, d, s] = xs(q, /dài \((.+)\) m, rộng \((.+)\) m\. .* hình vuông cạnh (\w+) m/);
    assert.deepEqual([h.W, h.H, h.S], [w, d, s], "chữ trong hình khớp đề"); return lcDT(q, pSub(pMul(P(w), P(d)), pMul(P(s), P(s)))); } },
  { has: "Bạn Minh thực hiện bốn phép nhân", right: (q) => q.o.map(dtDung) },
  /* Phép chia đa thức cho đơn thức */
  { has: "Kết quả của phép chia 20x⁴y³ : 5x²y là", right: (q) => lcDT(q, P(xs(q, /phép chia (.+) là$/)[0])) },
  { has: "Trong các đa thức sau, đa thức nào chia hết cho đơn thức 2x²y?", right: (q) => { const kb = phanBien(xs(q, /cho đơn thức (\S+)\?$/)[0]); return motLuaChon(q, (o) => [...P(o).keys()].every((k) => chiaHetDon(k, kb))); } },
  { has: "Thực hiện phép chia (−20x⁵y³) : (4x²y). Hệ số của thương là bao nhiêu?", right: (q) => { const p = P(xs(q, /phép chia (.+)\. Hệ số/)[0]); assert.ok(laDon(p)); return [...p.values()][0]; } },
  { has: "Nối mỗi phép chia ở cột trái với thương của nó ở cột phải.", right: (q) => q.l.map((l) => { const m = q.r.filter((r) => pEq(P(l), P(r))); assert.equal(m.length, 1, "đúng một ô bên phải bằng " + l); return m[0]; }) },
  { has: "Cho đa thức A = 12x⁴y³ − 8x³y² + 4x²y. Mỗi ý sau đúng hay sai?", right: (q) => { const ctx = { A: xs(q, /A = (.+)\. Mỗi ý/)[0] }; return q.o.map((s) => yDaThuc(s, ctx)); } },
  { has: "Tìm đa thức M, biết M · (−3xy) = 9x³y² − 6x²y³.", right: (q) => { const [d, r] = xs(q, /M · \((.+)\) = (.+)\.$/), m = pDivMono(P(r), P(d)); assert.ok(pEq(pMul(m, P(d)), P(r))); return lcDT(q, m); } },
  { has: "Một hình tam giác có diện tích (9x³y + 6x²y²) cm² và chiều cao tương ứng là 3x² cm.", right: (q) => { const [s, h, x, y] = xs(q, /diện tích \((.+)\) cm² và chiều cao tương ứng là (\S+) cm\. .* khi x = (\S+), y = (\S+)\.$/);
    return giaTri(pDivMono(pMul(hang(F(2)), P(s)), P(h)), { x: fr(x), y: fr(y) }); } },
  { has: "Một bể chứa nước dạng hình hộp chữ nhật có thể tích (12x³ + 8x²y) dm³", right: (q) => { const [v, c, x, y] = xs(q, /thể tích \((.+)\) dm³, đáy bể là hình vuông cạnh (\S+) dm\. .* khi x = (\S+), y = (\S+)\.$/);
    return giaTri(pDivMono(P(v), pMul(P(c), P(c))), { x: fr(x), y: fr(y) }); } },
  /* Hiệu hai bình phương. Bình phương của một tổng hay một hiệu */
  { has: "Viết (3x − 2)² dưới dạng đa thức, ta được", right: (q) => lcDT(q, P(xs(q, /Viết (.+) dưới dạng/)[0])) },
  { has: "Viết đa thức x² + 14x + 49 dưới dạng bình phương của một tổng, ta được", right: (q) => { const o = lcDT(q, P(xs(q, /đa thức (.+) dưới dạng/)[0])); assert.ok(/^\(.+ \+ .+\)²$/.test(o)); return o; } },
  { has: "Từ một tấm bìa hình vuông cạnh x cm", right: (q) => { const h = docCat(doc(q), "tấm bìa"), [c, s] = xs(q, /hình vuông cạnh (\w+) cm, .* một hình vuông cạnh (\d+) cm/);
    assert.deepEqual([h.W, h.H, h.S], [c, c, s], "chữ trong hình khớp đề"); const o = lcDT(q, pSub(pMul(P(c), P(c)), pMul(P(s), P(s)))); assert.ok(laTich(o)); return o; } },
  { has: "Tìm đơn thức thích hợp để điền vào chỗ trống: (3x + 4)² = 9x² + ___ + 16.", right: (q) => { const [l, a, b] = xs(q, /: (.+) = (.+) \+ ___ (.+)\.$/); const can = pSub(P(l), P(a + " " + b)); assert.ok(laDon(can)); return motLuaChon({ o: q.ans }, (o) => pEq(P(o), can)); } },
  /* Lập phương của một tổng. Lập phương của một hiệu */
  { has: "Khai triển (3x + 1)³ ta được", right: (q) => lcDT(q, P(xs(q, /Khai triển (.+) ta được/)[0])) },
  { has: "Viết đa thức x³ − 6x²y + 12xy² − 8y³ dưới dạng lập phương của một hiệu, ta được", right: (q) => { const o = lcDT(q, P(xs(q, /đa thức (.+) dưới dạng/)[0])); assert.ok(/^\(.+ − .+\)³$/.test(o)); return o; } },
  { has: "Biểu thức (a − 3b)³ bằng", right: (q) => lcDT(q, P(xs(q, /Biểu thức (.+) bằng$/)[0])) },
  { has: "Khai triển (x + 6)³ được x³ + ax² + bx + 216. Tính a + b.", right: (q) => { const p = P(xs(q, /Khai triển (.+) được/)[0]); assert.ok(eq(heSo(p, "x3"), F(1)) && eq(heSo(p, ""), F(216))); return add(heSo(p, "x2"), heSo(p, "x1")); } },
  { has: "Tính giá trị của biểu thức x³ + 6x² + 12x + 8 tại x = 18.", right: (q) => { const [s, x] = xs(q, /biểu thức (.+) tại x = (\S+)\.$/); assert.ok(pEq(P(s), P("(x + 2)³"))); return giaTri(P(s), { x: fr(x) }); } },
  { has: "Tính nhanh: 29³ + 3 · 29² + 3 · 29 + 1.", right: (q) => { const s = xs(q, /Tính nhanh: (.+)\.$/)[0]; assert.ok(eq(so(s), F(30 ** 3)), "bằng (29 + 1)³"); return so(s); } },
  { has: "Bạn Khoa khai triển lập phương của bốn biểu thức", right: (q) => q.o.map(dtDung) },
  { has: "Rút gọn biểu thức (x + 1)³ − (x − 1)³ ta được", right: (q) => lcDT(q, P(xs(q, /biểu thức (.+) ta được$/)[0])) },
  /* Tổng và hiệu hai lập phương */
  { has: "Viết x³ + 64 thành tích của hai đa thức, ta được", right: (q) => { const o = lcDT(q, P(xs(q, /Viết (.+) thành tích/)[0])); assert.ok(laTich(o)); return o; } },
  { has: "Tích (x − 3)(x² + 3x + 9) bằng", right: (q) => lcDT(q, P(xs(q, /Tích (.+) bằng$/)[0])) },
  { has: "Chỗ trống trong đẳng thức 64y³ − 1 = (4y − 1)(16y² + ___ + 1) là đơn thức nào?", right: (q) => { const [l, r] = xs(q, /đẳng thức (.+) = (.+) là đơn thức nào\?$/);
    // chỗ trống là đơn thức m: (4y − 1)(16y² + m + 1) = 64y³ − 1 với mọi y; thử m theo đáp án và kiểm tra đáp án là duy nhất (vế phải tuyến tính theo m)
    const thu = (m) => pSub(P(r.replace("___", m)), P(l)), d0 = thu("0"); assert.ok(d0.size > 0, "chỗ trống không thể là 0"); return motLuaChon({ o: q.ans }, (o) => thu(o).size === 0); } },
  { has: "Nối mỗi đa thức ở cột trái với tích bằng nó ở cột phải.", right: (q) => q.l.map((l) => { const m = q.r.filter((r) => pEq(P(l), P(r))); assert.equal(m.length, 1, "đúng một ô bên phải bằng " + l); assert.ok(laTich(m[0])); return m[0]; }) },
  { has: "Cho a + b = 5 và ab = 6. Tính giá trị của biểu thức a³ + b³.", right: (q) => { const [s, p] = xs(q, /a \+ b = (\d+) và ab = (\d+)/).map(Number); assert.ok(s * s - 4 * p >= 0, "có hai số a, b như vậy");
    const d = Math.sqrt(s * s - 4 * p), a = (s + d) / 2, b = (s - d) / 2; assert.ok(Math.abs(a ** 3 + b ** 3 - (s ** 3 - 3 * p * s)) < 1e-9); return F(s ** 3 - 3 * p * s); } },
  { has: "Hai số x, y có hiệu x − y = 3 và tích xy = 4. Tính giá trị của biểu thức x³ − y³.", right: (q) => { const [h, p] = xs(q, /x − y = (\d+) và tích xy = (\d+)/).map(Number); const d = Math.sqrt(h * h + 4 * p), y = (-h + d) / 2, x = y + h;
    assert.ok(Math.abs(x * y - p) < 1e-9 && Math.abs(x ** 3 - y ** 3 - (h ** 3 + 3 * p * h)) < 1e-9); return F(h ** 3 + 3 * p * h); } },
  { has: "Biết x + y = 1. Tính giá trị của biểu thức x³ + y³ + 3xy.", right: (q) => khongDoi(P(xs(q, /biểu thức (.+)\.$/)[0]), (t) => ({ x: t, y: sub(F(1), t) })) },
  { has: "Một khối gỗ hình lập phương cạnh x dm bị khoét đi một khối hình lập phương cạnh 1 dm.", right: (q) => { const o = lcDT(q, P("x³ − 1")); assert.ok(laTich(o)); return o; } },
  /* Phân tích đa thức thành nhân tử */
  { has: "Cho x − y = 9. Biểu thức A = x² − 2xy + y² − 3x + 3y có giá trị bằng bao nhiêu?", right: (q) => { const [h, s] = xs(q, /x − y = (\d+)\. Biểu thức A = (.+) có giá trị/);
    assert.ok(pEq(P(s), P("(x − y)(x − y − 3)")) && q.x.includes("(x − y)(x − y − 3)"), "lời giải phân tích đúng"); return khongDoi(P(s), (t) => ({ x: add(t, F(+h)), y: t })); } },
  { has: "Phân tích đa thức x⁴ − 81 thành nhân tử ta được", right: (q) => phanTich(q) },
  { has: "Với mọi số nguyên n, giá trị của biểu thức n³ − n luôn chia hết cho số nào dưới đây?", right: (q) => motLuaChon(q, (o) => { for (let n_ = -60; n_ <= 60; n_++) if ((n_ ** 3 - n_) % +o !== 0) return false; return true; }) },
  { has: "Tính nhanh giá trị của biểu thức 7 · 63² − 7 · 37².", right: (q) => { const s = xs(q, /biểu thức (.+)\.$/)[0]; assert.ok(eq(so(s), so("7 · (63 − 37) · (63 + 37)"))); return so(s); } },
  /* Tứ giác */
  { has: "Tính số đo góc M của tứ giác IKLM trong hình vẽ.", right: (q) => { const { t, g } = hinhTG(q, "IKLM", "IKLM");
    assert.deepEqual([Object.keys(g).filter((k) => /^[A-Z]$/.test(k)).sort(), g["?"]], [["I", "K", "L"], "M"], "số đo ở I, K, L; dấu ? ở M");
    const v = 360 - g.I - g.K - g.L; assert.ok(Math.abs(t.goc[3] - v) < 0.5, "góc M vẽ bằng góc tính được"); return F(v); } },
  { has: "Trong hình vẽ có ba tứ giác ABCD, EFGH và MNPQ.", right: (q) => { const svg = doc(q), H = docHinh(svg, "ba tứ giác"), ten = ["ABCD", "EFGH", "MNPQ"];
    const kq = Object.fromEntries(ten.map((s) => { const X = [...s].map((k) => H.o[k]); X.forEach((p, i) => assert.ok(H.coNet(p, X[(i + 1) % 4]), "thiếu cạnh của " + s)); assert.ok(!tuCat(X), s + " không tự cắt"); return [s, loi(X)]; }));
    assert.equal(Object.values(kq).filter((v) => !v).length, 1, "đúng một tứ giác không lồi");
    return motLuaChon(q, (o) => (o in kq ? !kq[o] : /^Cả ba/.test(o) ? Object.values(kq).every(Boolean) : (() => { throw new Error("lựa chọn lạ " + o); })())); } },
  { has: "Trong hình vẽ, hai góc B và D của tứ giác ABCD có số đo bằng nhau. Tính số đo góc B.", right: (q) => { const { svg, H, t, g } = hinhTG(q, "ABCD", "B = D");
    assert.deepEqual([Object.keys(g).filter((k) => /^[A-Z]$/.test(k)).sort(), g["?"]], [["A", "C"], "B"], "số đo ở A, C; dấu ? ở B");
    assert.ok(cungTai(svg, H.o.B, H.o.C, H.o.A) === 1 && cungTai(svg, H.o.D, H.o.A, H.o.C) === 1, "kí hiệu góc B bằng góc D");
    const v = (360 - g.A - g.C) / 2; assert.ok(Math.abs(t.goc[1] - v) < 0.5 && Math.abs(t.goc[3] - v) < 0.5, "góc B, góc D vẽ bằng góc tính được"); return F(v); } },
  { has: "Tứ giác ABCD có góc A = 64° và góc B = 116°. Mỗi ý sau đúng hay sai?", right: (q) => { const [a, b] = xs(q, /góc A = (\d+)° và góc B = (\d+)°/).map(Number), cd = 360 - a - b;
    return q.o.map((s) => { let m;
      if ((m = /^Góc C \+ góc D = (\d+)°$/.exec(s))) return cd === +m[1];
      if ((m = /^Nếu góc D = 2 · góc C thì góc C = (\d+)°$/.exec(s))) return cd / 3 === +m[1];
      if ((m = /^Nếu góc C = góc D thì góc C = (\d+)°$/.exec(s))) return cd / 2 === +m[1];
      if ((m = /^Nếu góc C = (\d+)° thì góc D = (\d+)°$/.exec(s))) return cd - +m[1] === +m[2];
      throw new Error("ý lạ: " + s); }); } },
  { has: "Tứ giác ABCD có số đo các góc A, B, C, D tỉ lệ với 3, 4, 5, 6. Số đo góc D là", right: (q) => { const k = xs(q, /tỉ lệ với (\d+), (\d+), (\d+), (\d+)\./).map(Number), s = k.reduce((a, b) => a + b, 0);
    assert.ok(k.every((v) => (360 * v) / s < 180), "tứ giác lồi"); return doLC(q, F(360 * k[3], s)); } },
  { has: "Trong hình vẽ, tia Cx là tia đối của tia CD. Tính số đo góc D của tứ giác ABCD.", right: (q) => { const { svg, H, t, g } = hinhTG(q, "ABCD", "góc ngoài");
    assert.ok(coVuong(svg, H.o.A, H.o.B, H.o.D), "góc A vuông"); assert.ok(H.o.x && dDoan(H.o.C, H.o.D, H.o.x) < 0.8 && dist(H.o.C, H.o.x) > 10, "Cx là tia đối của tia CD");
    const gx = gocGhi(svg, H, "góc ngoài").find((k) => k.O === "C"); assert.ok(gx && [gx.A, gx.B].sort().join() === "B,x", "số đo ở C là góc BCx");
    assert.equal(g["?"], "D"); const v = 360 - 90 - g.B - (180 - gx.v); assert.ok(Math.abs(t.goc[3] - v) < 0.5, "góc D vẽ bằng góc tính được"); return F(v); } },
  { has: "Bốn góc của tứ giác MNPQ thoả mãn: hai góc M và N bằng nhau, góc P gấp đôi góc M, góc Q bằng 100°.", right: (q) => { const gq = +xs(q, /góc Q bằng (\d+)°/)[0], m = (360 - gq) / 4; assert.ok([m, m, 2 * m, gq].every((v) => v < 180), "tứ giác lồi"); return F(2 * m); } },
  { has: "Cặp cạnh đối nào của tứ giác chắc chắn song song với nhau?", right: (q) => { const [ga, gb] = xs(q, /góc A = (\d+)°, góc B = (\d+)°/).map(Number);
    const tao = () => { const A = [0, 0], B = [rnd(3, 6), 0], D = nhanV([Math.cos(ga * RAD), Math.sin(ga * RAD)], rnd(2, 5)), hc = 180 - gb, C = cong(B, nhanV([Math.cos(hc * RAD), Math.sin(hc * RAD)], rnd(1.5, 6)));
      const X = [A, B, C, D]; return loi(X) ? { A, B, C, D } : tao(); };
    const ss = (X, a, b) => songSongDoan(X[a[0]], X[a[1]], X[b[0]], X[b[1]]), kq = { "AD và BC": new Set(), "AB và CD": new Set() };
    for (let i = 0; i < 300; i++) { const X = tao(); kq["AD và BC"].add(ss(X, "AD", "BC")); kq["AB và CD"].add(ss(X, "AB", "CD")); }
    const luon = (k) => kq[k].size === 1 && kq[k].has(true);
    return motLuaChon(q, (o) => (o in kq ? luon(o) : /^Cả hai/.test(o) ? luon("AD và BC") && luon("AB và CD") : /^Không có/.test(o) ? !kq["AD và BC"].has(true) && !kq["AB và CD"].has(true) : (() => { throw new Error("lựa chọn lạ " + o); })())); } },
  /* Hình thang cân */
  { has: "Tính chu vi của hình thang cân ABCD (AB // CD) trong hình vẽ.", right: (q) => { const svg = doc(q), H = docHinh(svg, "thang cân"), t = tuGiac(H, "ABCD", "thang cân"), d = daiGhi(doDai(svg, H, "thang cân"), "thang cân");
    assert.ok(t.thangCan, "hình thang cân"); ssKH(svg, H, "AB", "DC", "thang cân"); assert.ok(vachTren(svg, H.o.A, H.o.D) === 1 && vachTren(svg, H.o.B, H.o.C) === 1, "kí hiệu AD = BC");
    assert.ok(bangNhau(doanH(H, "AD"), doanH(H, "BC")), "AD vẽ bằng BC"); return F(d("AB") + d("DC") + 2 * d("AD")); } },
  { has: "Hình thang IKLM (IK // LM) có góc L = góc M = 65°.", right: (q) => { const g = +xs(q, /góc L = góc M = (\d+)°/)[0]; return luonDung(q, () => thangCanNN("IKLM", g), "IKLM"); } },
  { has: "Đoạn thẳng nào trong hình là một đường cao của hình thang?", right: (q) => { const svg = doc(q), H = docHinh(svg, "đường cao"), t = tuGiac(H, "ABCD", "đường cao");
    assert.ok(t.thangCan, "hình thang cân"); ssKH(svg, H, "AB", "DC", "đường cao"); assert.ok(tren(H, "H", "DC") && coVuong(svg, H.o.H, H.o.C, H.o.A) && H.coNet(H.o.A, H.o.H), "AH vuông góc với CD tại H, có kí hiệu");
    return motLuaChon(q, (o) => { const [a, b] = H.tachTen(o); assert.ok(H.o[a] && H.o[b], "điểm lạ trong " + o); return a === "A" && Math.abs(dot(subv(H.o[b], H.o[a]), subv(H.o.C, H.o.D))) < 1e-3 * dist(H.o[a], H.o[b]) * dist(H.o.C, H.o.D) && tren(H, b, "DC") && H.coNet(H.o[a], H.o[b]); }); } },
  { has: "Hình thang cân ABCD (AB // CD) có hai đường chéo cắt nhau tại O. Biết OA = 4 cm và OC = 9 cm.", right: (q) => { const [a, c] = xs(q, /OA = (\d+) cm và OC = (\d+) cm/).map(Number);
    for (let i = 0; i < 100; i++) { const X = thangCanNN("ABCD"); assert.ok(thangCanOK(X, "ABCD")); } return F(a + c); } },
  { has: "Cho hình thang cân IKLM có IK // LM và góc I − góc M = 76°. Tính số đo góc L.", right: (q) => { const h = +xs(q, /góc I − góc M = (\d+)°/)[0]; return F(180 - h, 2); } },
  { has: "Hình thang cân PQRS có hai đáy PQ = 7 cm và RS = 15 cm. Kẻ đường cao PK (K thuộc RS). Tính độ dài SK.", right: (q) => { const [a, b] = xs(q, /PQ = (\d+) cm và RS = (\d+) cm/).map(Number);
    for (let i = 0; i < 50; i++) { const h = rnd(1, 6), X = { P: [(b - a) / 2, h], Q: [(b + a) / 2, h], R: [b, 0], S: [0, 0] }; assert.ok(thangCanOK(X, "PQRS")); assert.ok(Math.abs(X.P[0] - X.S[0] - (b - a) / 2) < 1e-9); } return F(b - a, 2); } },
  { has: "Hình thang cân ABCD (AB // CD) có chu vi 50 cm, AB = 8 cm và CD = 20 cm.", right: (q) => { const [p, a, b] = xs(q, /chu vi (\d+) cm, AB = (\d+) cm và CD = (\d+) cm/).map(Number), l = (p - a - b) / 2; assert.ok(l > Math.abs(b - a) / 2, "có hình thang cân như vậy"); return F(p - a - b, 2); } },
  { has: "Hình thang cân ABCD (AB // CD) trong hình vẽ có hai đường chéo gặp nhau tại O.", right: (q) => { const svg = doc(q), H = docHinh(svg, "thang cân O"), t = tuGiac(H, "ABCD", "thang cân O");
    assert.ok(t.thangCan, "hình thang cân"); ssKH(svg, H, "AB", "DC", "thang cân O"); assert.ok(tren(H, "O", "AC") && tren(H, "O", "BD"), "O là giao điểm hai đường chéo");
    const kq = q.o.map((s) => yHinh2(s, H.o, "ABCD")); assert.deepEqual(theoMau2(q, () => { const X = thangCanNN("ABCD"); X.O = giaoCheo(X, "ABCD"); return X; }, "ABCD"), kq, "ý nào cũng đúng (sai) trên mọi hình thang cân"); return kq; } },
  /* Hình bình hành */
  { has: "Tính số đo góc A của hình bình hành ABCD trong hình vẽ.", right: (q) => { const { t, g } = hinhTG(q, "ABCD", "bình hành 73");
    assert.ok(t.hbh && !t.hcn && !t.thoi, "hình bình hành"); assert.deepEqual([Object.keys(g).filter((k) => /^[A-Z]$/.test(k)), g["?"]], [["C"], "A"]); assert.ok(Math.abs(t.goc[0] - g.C) < 0.5); return F(g.C); } },
  { has: "Tứ giác ABCD có AB // CD và AB = CD. Từ đó suy ra được điều nào dưới đây?", right: (q) => luonDung(q, () => { const X = hbhNN("ABCD"); assert.ok(songSongDoan(X.A, X.B, X.D, X.C) && Math.abs(dist(X.A, X.B) - dist(X.C, X.D)) < 1e-9); return X; }, "ABCD") },
  { has: "Hình bình hành ABCD có hai đường chéo AC = 16 cm và BD = 8 cm, cắt nhau tại O.", right: (q) => { const [a, b] = xs(q, /AC = (\d+) cm và BD = (\d+) cm/).map(Number); return F(a + b, 2); } },
  { has: "Chu vi của hình bình hành MNPQ trong hình vẽ là", right: (q) => { const svg = doc(q), H = docHinh(svg, "MNPQ"), t = tuGiac(H, "MNPQ", "MNPQ"), d = daiGhi(doDai(svg, H, "MNPQ"), "MNPQ"); assert.ok(t.hbh, "hình bình hành");
    return daiLC(q, mul(F(2), add(fr(String(d("MN")).replace(".", ",")), fr(String(d("NP")).replace(".", ","))))); } },
  { has: "Hình bình hành ABCD có góc B = 1,5 · góc A. Số đo góc D là", right: (q) => { const k = fr(xs(q, /góc B = (\S+) · góc A/)[0]), a = div(F(180), add(F(1), k)); return doLC(q, sub(F(180), a)); } },
  { has: "Hình bình hành ABCD có AB = 2AD và góc A = 66°. Gọi M là trung điểm của AB. Tính số đo góc AMD.", right: (q) => { const ga = +xs(q, /góc A = (\d+)°/)[0];
    const A = [0, 0], B = [2, 0], D = [Math.cos(ga * RAD), Math.sin(ga * RAD)], M = mid(A, B), v = goc(M, A, D); assert.ok(Math.abs(v - (180 - ga) / 2) < 1e-9); return F(180 - ga, 2); } },
  { has: "Hình bình hành MNPQ có MN = 8 cm, NP = 5 cm, khoảng cách từ M đến đường thẳng PQ là 4 cm.", right: (q) => { const [a, b, h] = xs(q, /MN = (\d+) cm, NP = (\d+) cm, khoảng cách từ M đến đường thẳng PQ là (\d+) cm/).map(Number);
    // dựng hình bình hành: góc N có sin = h/b; khoảng cách từ M đến đường thẳng NP tính bằng toạ độ
    const g = Math.asin(h / b), M = [0, 0], N = [a, 0], P_ = cong(N, [b * Math.cos(Math.PI - g), b * Math.sin(Math.PI - g)]), Q = cong(M, subv(P_, N));
    assert.ok(Math.abs(dThang(M, P_, Q) - h) < 1e-9); const k = dThang(M, N, P_); assert.ok(Math.abs(k - (a * h) / b) < 1e-9); return F(a * h, b); } },
  { has: "Cho tam giác MNP và điểm Q thoả mãn MQ // NP, PQ // MN.", right: (q) => theoMau2(q, () => { let T_; while (!(T_ = tamGiacNN()) || Math.abs(goc(T_[1], T_[0], T_[2]) - 90) < 10); const [M, N, P_] = T_; return { M, N, P: P_, Q: cong(M, subv(P_, N)) }; }, "MNPQ") }, // góc N khác hẳn góc vuông: MNPQ không phải hình chữ nhật
  /* Hình chữ nhật */
  { has: "Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O và BD = 15 cm. Độ dài đoạn thẳng OC là", right: (q) => { for (let i = 0; i < 50; i++) { const X = hcnNN("ABCD"); assert.ok(Math.abs(dist(X.A, X.C) - dist(X.B, X.D)) < 1e-9); } return daiLC(q, F(+xs(q, /BD = (\d+) cm/)[0], 2)); } },
  { has: "Nếu biết thêm điều nào sau đây thì kết luận được MNPQ là hình chữ nhật?", right: (q) => motLuaChon(q, (o) => { assert.ok(o in DK_HCN_O, "chưa có trong bảng: " + o); return DK_HCN_O[o](); }) },
  { has: "Tứ giác GHIK có ba góc G, H, I đều là góc vuông.", right: (q) => luonDung(q, () => hcnNN("GHIK"), "GHIK") },
  { has: "Trong hình vẽ, ABCD là hình chữ nhật. Tính số đo góc ADB.", right: (q) => { const svg = doc(q), H = docHinh(svg, "chữ nhật 28"), t = tuGiac(H, "ABCD", "chữ nhật 28"), g = gocGhi(svg, H, "chữ nhật 28"), s_ = gocSo(svg, H, "chữ nhật 28");
    assert.ok(t.hcn, "hình chữ nhật"); ["ABD", "BCA", "CDB"].forEach((k) => assert.ok(coVuong(svg, H.o[k[0]], H.o[k[1]], H.o[k[2]]), "kí hiệu góc vuông ở " + k[0]));
    assert.ok(g.length === 1 && g[0].O === "D" && [g[0].A, g[0].B].sort().join() === "B,C", "số đo là góc BDC"); assert.ok(s_["D?"] && [s_["D?"].A, s_["D?"].B].sort().join() === "A,B", "dấu ? ở góc ADB");
    const v = 90 - g[0].v; assert.ok(Math.abs(H.gocTen("ADB") - v) < 0.5); return F(v); } },
  { has: "Tam giác ABC vuông tại A có góc B = 34°, đường trung tuyến AM. Tính số đo góc AMC.", right: (q) => { const gb = +xs(q, /góc B = (\d+)°/)[0], A = [0, 0], B = [1, 0], C = [0, Math.tan(gb * RAD)], M = mid(B, C);
    assert.ok(Math.abs(goc(B, A, C) - gb) < 1e-9 && Math.abs(dist(M, A) - dist(M, B)) < 1e-9, "M cách đều A, B"); const v = goc(M, A, C); assert.ok(Math.abs(v - 2 * gb) < 1e-9); return F(2 * gb); } },
  { has: "Tam giác ABC vuông tại A, M là trung điểm của BC và BC = 34 cm.", right: (q) => { const bc = +xs(q, /BC = (\d+) cm/)[0];
    for (let i = 0; i < 50; i++) { const t = rnd(0.2, 1.37), A = [0, 0], B = [bc * Math.cos(t), 0], C = [0, bc * Math.sin(t)], M = mid(B, C), D = [M[0], 0], E = [0, M[1]]; assert.ok(Math.abs(dist(D, E) - bc / 2) < 1e-9 && Math.abs(dist(B, C) - bc) < 1e-9); }
    return F(bc, 2); } },
  { has: "Cho tam giác ABC vuông tại A, đường cao AK. Từ K kẻ KD vuông góc với AB", right: (q) => { const chan = (P_, A, B) => { const ab = subv(B, A), t = dot(subv(P_, A), ab) / dot(ab, ab); return cong(A, nhanV(ab, t)); };
    const tao = () => { const b = rnd(2, 3.2), c = rnd(4.2, 6), [u, v] = Math.random() < 0.5 ? [b, c] : [c, b], A = [0, 0], B = [u, 0], C = [0, v], K = chan(A, B, C); return { A, B, C, K, D: chan(K, A, B), E: chan(K, A, C) }; }; // hai cạnh góc vuông khác hẳn nhau
    const y = (s, X) => (s === "ADKE là hình chữ nhật" ? laHCN2(X, "ADKE") : yHinh2(s, X, "ADKE"));
    const kq = q.o.map(() => new Set()); for (let i = 0; i < 300; i++) { const X = ngauNhien(tao()); q.o.forEach((s, k) => kq[k].add(y(s, X))); }
    return kq.map((k, i) => { assert.equal(k.size, 1, "ý “" + q.o[i] + "” lúc đúng lúc sai"); return [...k][0]; }); } },
  /* Hình thoi và hình vuông */
  { has: "Hai đường chéo AC, BD của hình bình hành ABCD vuông góc với nhau.", right: (q) => luonDung(q, () => thoiNN("ABCD"), "ABCD") },
  { has: "Cho tứ giác ABCD với hai đường chéo AC, BD. Mỗi ý sau đúng hay sai?", right: (q) => q.o.map((o) => { assert.ok(o in DK_VUONG, "chưa có trong bảng: " + o); return DK_VUONG[o](); }) },
  { has: "Hình chữ nhật PQRS có PQ = QR. Khẳng định nào dưới đây đúng?", right: (q) => luonDung(q, () => vuongNN("PQRS"), "PQRS") },
  { has: "Trong hình vẽ, ABCD là hình vuông, hai đường chéo cắt nhau tại O, điểm M nằm trên cạnh AB và góc BMO = 70°.", right: (q) => { const svg = doc(q), H = docHinh(svg, "vuông O"), t = tuGiac(H, "ABCD", "vuông O"), g = gocGhi(svg, H, "vuông O"), s_ = gocSo(svg, H, "vuông O");
    assert.ok(t.vuongT, "hình vuông"); assert.ok(trungDiem(H, "O", "AC") && trungDiem(H, "O", "BD") && tren(H, "M", "AB") && H.coNet(H.o.O, H.o.M), "O là giao điểm hai đường chéo, M trên AB");
    assert.ok(g.length === 1 && g[0].O === "M" && [g[0].A, g[0].B].sort().join() === "B,O" && g[0].v === +xs(q, /góc BMO = (\d+)°/)[0], "số đo là góc BMO"); assert.ok(s_["O?"] && [s_["O?"].A, s_["O?"].B].sort().join() === "A,M", "dấu ? ở góc AOM");
    const v = g[0].v - 45; assert.ok(Math.abs(H.gocTen("AOM") - v) < 0.5); return F(v); } },
  { has: "Hình thoi ABCD trong hình vẽ có góc ABC gấp đôi góc BAD. Tính số đo góc ACD.", right: (q) => { const svg = doc(q), H = docHinh(svg, "thoi"), t = tuGiac(H, "ABCD", "thoi"), s_ = gocSo(svg, H, "thoi");
    assert.ok(t.thoi && !t.vuongT, "hình thoi"); ["AB", "BC", "CD", "DA"].forEach((k) => assert.equal(vachTren(svg, H.o[k[0]], H.o[k[1]]), 1, "kí hiệu cạnh " + k)); assert.ok(H.coNet(H.o.A, H.o.C), "có đường chéo AC");
    const a = 180 / 3; assert.ok(Math.abs(H.gocTen("DAB") - a) < 0.5 && Math.abs(H.gocTen("ABC") - 2 * a) < 0.5, "hình vẽ đúng góc ABC = 2 · góc BAD");
    assert.ok(s_["C?"] && [s_["C?"].A, s_["C?"].B].sort().join() === "A,D", "dấu ? ở góc ACD"); const v = a / 2; assert.ok(Math.abs(H.gocTen("ACD") - v) < 0.5); return F(v); } },
  { has: "Hình vuông ABCD có đường chéo AC = 18 cm. Tính diện tích hình vuông.", right: (q) => { const d = +xs(q, /AC = (\d+) cm/)[0], c = d / Math.SQRT2; assert.ok(Math.abs(c * c - (d * d) / 2) < 1e-9); return F(d * d, 2); } },
  { has: "Một tấm kính hình thoi có hai đường chéo dài 90 cm và 60 cm.", right: (q) => { const [a, b, g] = xs(q, /dài (\d+) cm và (\d+) cm\. Giá kính là (\d+) nghìn đồng/).map(Number); return mul(F(a * b, 2 * 10000), F(g)); } },
  /* tự luận */
  { has: "Tam giác ABC có AB = AC, M là trung điểm của BC. Gọi I là trung điểm của AC", essay: (q) => {
    essayCheck(q, ["AMCK là hình bình hành", "góc AMC = 90°", "có góc M vuông nên là hình chữ nhật"], ["nên là hình bình hành", "góc AMC vuông nên là hình chữ nhật"]);
    thuDinhLi("AMCK hình chữ nhật", () => { const b = rnd(1, 5), h = rnd(1, 6), A = [0, h], B = [-b, 0], C = [b, 0], M = mid(B, C), I = mid(A, C), K = subv(nhanV(I, 2), M);
      return lechHBH(A, M, C, K) + Math.abs(dot(subv(A, M), subv(C, M))); }); } },
  { has: "Tam giác DEF cân tại D, M là trung điểm của EF.", essay: (q) => {
    essayCheck(q, ["DENF là hình bình hành", "DE = DF", "nên DENF là hình thoi"], ["DENF là hình thoi"]);
    thuDinhLi("DENF hình thoi", () => { const b = rnd(1, 5), h = rnd(1, 6), D = [0, h], E = [-b, 0], F_ = [b, 0], M = mid(E, F_), N = subv(nhanV(M, 2), D);
      return lechHBH(D, E, N, F_) + Math.abs(dist(D, E) - dist(E, N)) + Math.abs(dist(N, F_) - dist(F_, D)); }); } },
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
      assert.ok(c.right, "câu chấm tự động cần right");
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
        assert.ok(!/[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(q.ans[0]), "đáp án câu điền gõ được trên bàn phím điện thoại (không có số mũ)");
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "8-toan.js" && /^toan8-gk1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));

/* ---------- chữ, số như sách (Toán 8 tập một in năm 2026) ---------- */
const kho = pool.questions;
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
const nhuSach = (at, T) => {
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;=])-\d/.test(s_) && !/ - /.test(s_), at + ": dấu trừ viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|Thales\b|Ta-lét|huyện|63 tỉnh|Tổng cục Thống kê/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])[a-z]\^|\*|<=|>=|!=|\b[a-z]2\b/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
  });
  // không dùng điều ngoài Bài 1–14 (trừ ở lời dặn): định lí Thalès, đường trung bình, phân thức, phương trình, định lí Pythagore, tam giác
  // đồng dạng, chia đa thức cho đa thức
  const all_ = T.join(" | ");
  assert.ok(!/Thalès|đường trung bình|phân thức|phương trình|Pythagore|Py-ta-go|tam giác đồng dạng|xác suất|hàm số|chia đa thức cho đa thức/i.test(all_), at + ": điều ngoài phạm vi Bài 1–14");
};
kho.forEach((q) => nhuSach(q.src + ": " + q.q.slice(0, 50), chu(q).concat(q.svg ? texts(q.svg).map((t) => t.t) : [])));

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(CHU_DE.length, 14, "14 chủ đề theo Bài 1–14");
const nhomCD = (ts) => ts.reduce((s_, t) => s_ + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 5)), nhomCD(CHU_DE.slice(5, 9)), nhomCD(CHU_DE.slice(9))], [9, 6, 10], "Chương I 9 câu, Chương II 6, Chương III 10");
CHU_DE.forEach((t) => assert.ok(("chu-de:8:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book), đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho)
const TEN_BAI = ["Đơn thức", "Đa thức", "Phép cộng và phép trừ đa thức", "Phép nhân đa thức", "Phép chia đa thức cho đơn thức",
  "Hiệu hai bình phương. Bình phương của một tổng hay một hiệu", "Lập phương của một tổng. Lập phương của một hiệu", "Tổng và hiệu hai lập phương",
  "Phân tích đa thức thành nhân tử", "Tứ giác", "Hình thang cân", "Hình bình hành", "Hình chữ nhật", "Hình thoi và hình vuông"];
assert.deepEqual(CHU_DE, TEN_BAI, "chủ đề theo tên Bài 1–14, đúng thứ tự");
const CK1 = "toan8-ck1-ngau-nhien", CHU_DE_CK1 = Object.keys(bank(CK1).pool.matrix);
CHU_DE.forEach((t) => assert.ok(CHU_DE_CK1.includes(t), "chủ đề “" + t + "” khác chữ của kho cuối kì I"));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/toan-8-tap-1/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); TEN_BAI.forEach((t, i) => assert.ok(md.includes("Bài " + (i + 1) + ". " + t + " |"), "tên Bài " + (i + 1) + " như mục lục trong README của sách: " + t)); }
// mỗi ô rút 1 câu và có đúng 4 câu: một câu ở mỗi đề cố định, hai câu riêng; ô không rút thì không có câu
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = kho.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(k <= 1, `ô (${t}, mức ${i + 1}) rút ${k} câu: mỗi ô rút nhiều nhất 1 câu`);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà kho có ${have.length} câu`); return; }
  assert.deepEqual(DE.concat(POOL).map((s_) => have.filter((q) => q.src === s_).length), [1, 1, 2], `ô (${t}, mức ${i + 1})`);
}));
// câu tự luận chỉ ở ô Vận dụng của Bài 13 (Đề 1: chứng minh hình chữ nhật) và Bài 14 (Đề 2: chứng minh hình thoi)
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual(tuLuan.map((q) => q.src + " · " + q.topic + " · " + q.lv), [DE[0] + " · " + CHU_DE[12] + " · 3", DE[1] + " · " + CHU_DE[13] + " · 3"], "câu tự luận: Đề 1 ở ô Vận dụng của Bài 13, Đề 2 ở ô Vận dụng của Bài 14");
// chủ đề nào cũng có ít nhất 10 câu chấm tự động trong các đề có sẵn của Toán 8 (đề “Ôn chủ đề”; kho cuối kì I cùng chữ chủ đề)
const tuDong = (t) => BANKS.filter((b) => b.file === "8-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
const soCau = CHU_DE.map((t) => [t, tuDong(t)]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.some((q) => q.type === "tf4")), "kho ít nhất 4 câu đúng/sai 4 ý, đề cố định nào cũng có");
assert.ok(dem((q) => q.type === "num") >= 10 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "match") >= 1 && dem((q) => q.type === "order") >= 1, "kho đủ dạng câu trả lời ngắn, nối cột, sắp xếp");
assert.ok(hinh.length >= 12, "kho có ít nhất 12 câu có hình");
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
// phạm vi của kì thi giữa kì I lớp 8 ghi phần Toán: Bài 1–14; ba mã chỉ gắn vào gk1-l8
{ const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ev = [...lich.matchAll(/\{ id: "([^"]+)"[\s\S]*?banks: \[([^\]]*)\]/g)];
  const gk1 = ev.find((m) => m[1] === "gk1-l8"); assert.ok(gk1 && /scope: "[^"]*Toán: Bài 1–14\./.test(gk1[0]), "phạm vi của gk1-l8 ghi “Toán: Bài 1–14.”");
  DE.concat(POOL).forEach((id) => assert.deepEqual(ev.filter((m) => m[2].includes('"' + id + '"')).map((m) => m[1]), ["gk1-l8"], id + " chỉ gắn vào gk1-l8")); }

/* ---------- đề bài không trùng câu nào khác trong data/banks/8-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "8-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cungDe = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cungDe, [d.at], "đề bài trùng: " + cungDe.join(", ")); });

/* ---------- câu của kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung câu hai kho; như tests/toan7-gk1.js): đáp án (lựa chọn đúng,
   đáp án điền, đáp án số) không trùng đáp án câu cùng chủ đề của kho đó; DO_CK1=1 in chuỗi 5 từ của đề bài có ở câu cùng chủ đề của kho
   cuối kì I (để người làm xem). Dò lộ đáp án giữa câu hai kho: xem dưới; gần trùng: cuối file. ---------- */
const ck1 = bank(CK1); assert.ok(ck1, "thiếu kho cuối kì I " + CK1);
const cuCk1 = ck1.questions.filter((p) => CHU_DE.includes(p.topic));
const daAn = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : q.type === "num" ? String(typeof q.ans === "number" ? q.ans : toNum(fr(q.ans))) + "|" + (q.unit || "") : null);
{
  const tuThuong = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
  const chuoiTu = (s_, k) => { const w = tuThuong(s_), r = []; for (let i = 0; i + k <= w.length; i++) r.push(w.slice(i, i + k).join(" ")); return r; };
  const baoCk1 = [];
  kho.forEach((q) => cuCk1.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = q.src + " ~ " + p.src + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(gocChu(q.q), gocChu(p.q), at + "đề bài trùng câu của kho cuối kì I");
    const a = daAn(q); if (a !== null && a === daAn(p)) assert.fail(at + "đáp án trùng câu cùng chủ đề của kho cuối kì I: " + a);
    chuoiTu(q.q, 5).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " ")).forEach((c) => baoCk1.push(at + c));
  }));
  if (process.env.DO_CK1) console.log("Chuỗi 5 từ của đề bài có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + [...new Set(baoCk1)].join("\n"));
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan7-gk1.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi
   chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (hai chiều) và với lời
   dặn. Đáp án là số nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); số đo góc (“52°”), số
   thập phân, phân số, số âm, số có đơn vị tìm ở vị trí kết quả; cặp nối: câu kia có cả hai vế; đáp án bằng chữ (cả đa thức) có ở câu kia
   thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|[a-z⁰¹²³⁴⁵⁶⁷⁸⁹(]|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính, một biến là thừa số, hệ số
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan8-gk1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
BANKS.filter((b) => /^toan8-ck1-de\d+$/.test(b.id)).forEach((b) => b.questions.forEach((q, i) => ten.set(q.q, "ck1-" + b.id.slice(-3) + "#" + (i + 1))));
ck1.questions.filter((q) => q.src === CK1).forEach((q, i) => ten.set(q.q, "ck1-own#" + (i + 1)));
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
LOI_DAN.forEach((d) => { nhuSach(d.ten, [d.q.replace(/định lí Thalès \(Bài 15\)/, "")]); });
const doLo = (qs, name, notes, cap_) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => { a = String(a).replace(/^-/, "−");
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(typeof q.ans === "number" ? (q.unit === "°" ? q.ans + "°" : fmtDec(F(Math.round(q.ans * 1000), 1000))) : q.ans);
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
const r1_ = doLo(kho, tenCau, LOI_DAN);
const r2_ = CHU_DE.map((t) => doLo(kho.concat(cuCk1).filter((q) => q.topic === t), tenCau, [], (p, q) => tenCau(p).startsWith("ck1") !== tenCau(q).startsWith("ck1")));
const loDA = r1_.lo.concat(...r2_.map((r) => r.lo)), chuLo = r1_.chuLo.concat(...r2_.map((r) => r.chuLo));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho hay câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLo.join("\n"));
const DA_XEM = [
  // trùng chữ, không lộ: đa thức x² + xy (đáp án own#8) là một phần của tích khác trong lời giải; 4y là một phần của −4y, (x − 4y)³
  "own#14 lộ đáp án own#8: x² + xy", "own#6 lộ đáp án own#25: 4y", "de2#11 lộ đáp án own#25: 4y",
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án là đa thức): hệ số, số mũ, số cho sẵn, số trong
  // phép tính của lời giải, mảnh biểu thức của đa thức khác; đã xem tay, không lộ đáp án
  "toan8-gk1-de1#5 → toan8-gk1-de1#3: 6",
  "toan8-gk1-de1#6 → toan8-gk1-de1#3: 6",
  "toan8-gk1-de1#14 → toan8-gk1-de1#3: 6",
  "toan8-gk1-de2#5 → toan8-gk1-de2#7: − x² −",
  "toan8-gk1-de2#13 → toan8-gk1-de2#15: 3 x² +",
  "toan8-gk1-de2#14 → toan8-gk1-de2#19: 4",
  "toan8-gk1-ngau-nhien#12 → toan8-gk1-ngau-nhien#6: − 2xy +",
  "toan8-gk1-ngau-nhien#27 → toan8-gk1-ngau-nhien#6: 2xy + y²",
  "toan8-gk1-ngau-nhien#14 → toan8-gk1-ngau-nhien#8: x² + xy",
  "toan8-gk1-ngau-nhien#14 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-ngau-nhien#17 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-ngau-nhien#24 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-ngau-nhien#40 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-ngau-nhien#6 → toan8-gk1-ngau-nhien#25: 4y",
  "toan8-gk1-ngau-nhien#5 → toan8-gk1-ngau-nhien#27: 1",
  "toan8-gk1-ngau-nhien#8 → toan8-gk1-ngau-nhien#27: 1",
  "toan8-gk1-ngau-nhien#9 → toan8-gk1-ngau-nhien#27: 1",
  "toan8-gk1-ngau-nhien#16 → toan8-gk1-ngau-nhien#27: 1",
  "toan8-gk1-ngau-nhien#5 → toan8-gk1-ngau-nhien#28: x + 1",
  "toan8-gk1-ngau-nhien#13 → toan8-gk1-ngau-nhien#28: x + 1",
  "toan8-gk1-ngau-nhien#14 → toan8-gk1-ngau-nhien#28: + x +",
  "toan8-gk1-ngau-nhien#24 → toan8-gk1-ngau-nhien#28: x + 1",
  "toan8-gk1-ngau-nhien#12 → toan8-gk1-ngau-nhien#29: 6",
  "toan8-gk1-ngau-nhien#14 → toan8-gk1-ngau-nhien#29: 6",
  "toan8-gk1-ngau-nhien#17 → toan8-gk1-ngau-nhien#29: 6",
  "toan8-gk1-ngau-nhien#24 → toan8-gk1-ngau-nhien#29: 6",
  "toan8-gk1-ngau-nhien#40 → toan8-gk1-ngau-nhien#29: 6",
  "toan8-gk1-ngau-nhien#4 → toan8-gk1-de1#2: 7",
  "toan8-gk1-de2#4 → toan8-gk1-de1#3: 6",
  "toan8-gk1-de1#4 → toan8-ck1-de1#2: 3",
  "toan8-gk1-de1#5 → toan8-ck1-ngau-nhien#6: 4",
  "toan8-ck1-de1#3 → toan8-gk1-de2#6: − 4xy +",
  "toan8-gk1-de2#6 → toan8-ck1-de1#3: − 2xy −",
  "toan8-gk1-ngau-nhien#10 → toan8-gk1-de2#6: 4xy + 5",
  "toan8-ck1-de1#5 → toan8-gk1-de2#7: − x² −",
  "toan8-ck1-de2#5 → toan8-gk1-de2#7: x³ − x²",
  "toan8-gk1-de2#13 → toan8-ck1-de2#10: + 3x +",
  "toan8-ck1-ngau-nhien#22 → toan8-gk1-de2#15: − 3 x",
  "toan8-ck1-ngau-nhien#22 → toan8-gk1-de2#15: 3 x +",
  "toan8-ck1-ngau-nhien#54 → toan8-gk1-de2#15: − 3 x",
  "toan8-ck1-ngau-nhien#54 → toan8-gk1-de2#15: 3 x +",
  "toan8-gk1-de1#15 → toan8-gk1-de2#15: − 3 x",
  "toan8-gk1-de1#18 → toan8-gk1-de2#19: 4",
  "toan8-gk1-ngau-nhien#36 → toan8-gk1-de2#19: 4",
  "toan8-gk1-ngau-nhien#5 → toan8-ck1-de1#2: 3",
  "toan8-ck1-de2#2 → toan8-gk1-ngau-nhien#6: − 2xy +",
  "toan8-ck1-ngau-nhien#3 → toan8-gk1-ngau-nhien#6: − 2xy +",
  "toan8-gk1-ngau-nhien#7 → toan8-ck1-de1#2: 3",
  "toan8-gk1-ngau-nhien#11 → toan8-ck1-ngau-nhien#6: 4",
  "toan8-gk1-ngau-nhien#12 → toan8-ck1-de1#3: − 2xy −",
  "toan8-ck1-ngau-nhien#5 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-ck1-ngau-nhien#6 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-de1#5 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-de1#6 → toan8-gk1-ngau-nhien#12: 6",
  "toan8-gk1-de2#13 → toan8-gk1-ngau-nhien#28: x² + x",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 92°”, “bằng 8 000”, “là 7,5 cm”, cả hai vế một cặp nối; không bắt hệ số, thừa số
{ const tim = (has) => { const q = kho.find((q_) => q_.q.includes(has)); assert.ok(q, "bộ dò tự thử: không thấy câu “" + has + "”"); return q; }, gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim(TU_THU.khac), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => s_.replace(/^.*? lộ đáp án [^:]*: /, ""));
  TU_THU.lo.forEach(([has, x, want]) => assert.deepEqual(thuLo([tim(has), gia(khac, x)]), want, "bộ dò tự thử: " + x)); }
// bộ đọc hình bắt được hình vẽ sai: số đo ghi không khớp góc vẽ, thiếu vạch đánh dấu cạnh bằng nhau, cạnh hình chữ nhật ghi sai biểu thức,
// chữ nhỏ
{ const tim = (has) => CHECKS.find((c) => c.has === has), cau = (has) => kho.find((q) => q.q.includes(has));
  const g1 = cau("Tính số đo góc M của tứ giác IKLM"), g2 = cau("Tính chu vi của hình thang cân ABCD"), g3 = cau("Sân trường hình chữ nhật dài");
  assert.throws(() => tim("Tính số đo góc M của tứ giác IKLM trong hình vẽ.").right(Object.assign({}, g1, { svg: g1.svg.replace(">78°<", ">82°<") })), /vẽ/);
  assert.throws(() => tim("Tính chu vi của hình thang cân ABCD (AB // CD) trong hình vẽ.").right(Object.assign({}, g2, { svg: g2.svg.replace(/<line [^>]*stroke-width="1.5"\/>/, "") })), /kí hiệu/);
  assert.throws(() => tim("Sân trường hình chữ nhật dài (2x + 3) m, rộng (x + 1) m.").right(Object.assign({}, g3, { svg: g3.svg.replace(">x + 1<", ">x + 4<") })), /tỉ lệ/);
  assert.throws(() => chuHinh(g1.svg.replace(/font-size="14">78°/, 'font-size="12">78°'), "thử"), /cỡ 13/); }

/* ---------- không gần trùng câu của kho Toán 7, Toán 9 và các kho Toán 8 khác (lời giao việc; Rút ra N25, như tests/toan7-gk1.js): đề bài
   cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ một nửa số cặp của câu ít
   cặp hơn thì báo. Cặp từ tính cả số (cùng một dạng bài với số khác không phải là gần trùng); bỏ cách hỏi chung của đề Toán và cách nêu hình
   chuẩn (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. Phiên N9-dc1-toan thêm “có AB // CD” (cách nêu hai cạnh song song) vào CUM:
   Toán 9 thêm 23 câu thì “chứng minh” thành cặp có ở từ 3% số câu, hai câu cũ toan8-gk1-de2#20, toan8-ck1-de2#16 chỉ chung cách nêu hình
   (AB = CD suy ra gì; góc A = góc C, chứng minh hình bình hành) thành 7/14 cặp chung. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "khẳng định nào sau đây đúng", "trong hình vẽ", "số đo góc", "như hình vẽ",
    "kết quả của phép", "giá trị của biểu thức", "giá trị của đa thức", "phân tích đa thức", "thành nhân tử", "dưới dạng", "nối mỗi", "ở cột trái với", "ở cột phải", "đúng hay sai",
    "là trung điểm của", "hai đường chéo cắt nhau tại o", "tam giác abc", "có ab // cd"];
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_⁰¹²³⁴⁵⁶⁷⁸⁹]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (f) => BANKS.filter(f).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => Object.assign({ id: b.id }, q)));
  const khac = cauCua((b) => b.file === "7-toan.js" || b.file === "9-toan.js" || (b.file === "8-toan.js" && !/^toan8-gk1-/.test(b.id))), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.id}: ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 7, Toán 9, các kho Toán 8 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 7, Toán 9 hay kho Toán 8 khác");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, chữ trong hình) và lời dặn không có trong sách; cụm từ
   chung của môn (tên bài, cách hỏi chuẩn, cách nêu hình) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu:
   số riêng của một câu (số thập phân, số từ 11 trở lên, trừ 100, 1 000, 180, 90, 360, 60 và số có ở từ 5% số trang; không tính số trong phân
   số) không có từ ba số cùng ở một trang của Toán 8 tập một (DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có từ hai số chung để xem).
   Tra chuỗi bằng traChu (như tests/toan9-gk1.js, Rút ra N7-gk2-toan): kết quả như includes mà nhanh hơn. */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H_ = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H_[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H_;
  };
  const co = (H_, h) => { let l = 0, r = H_.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H_[m] === h) return true; if (H_[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bangH = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s_, c) => { const w = c.split(" "); if (!chuMot.has(s_)) chuMot.set(s_, new Map()); return co(bangH(chuMot.get(s_), w.length, () => bam(s_.split(" "), w.length)), bam(w, w.length)[0]) && s_.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H_ = bangH(chuDs.get(ds), k, () => { const hs = ds.map((o_) => bam(o_.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H_, bam(w, k)[0]) ? ds.filter((o_) => o_.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = (s_) => String(s_).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
const TU_CHUNG = [...TEN_BAI, "mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "trong hình vẽ",
  "phân tích đa thức thành nhân tử", "đặt nhân tử chung", "nhóm hạng tử", "nhóm các hạng tử đồng dạng", "bình phương của một tổng", "bình phương của một hiệu", "hiệu hai bình phương",
  "lập phương của một tổng", "lập phương của một hiệu", "tổng hai lập phương", "hiệu hai lập phương", "đơn thức thu gọn", "đa thức thu gọn", "hai đơn thức đồng dạng",
  "hạng tử đồng dạng", "giá trị của đa thức", "giá trị của biểu thức", "tổng các góc của một tứ giác bằng 360°", "hai góc kề một đáy bằng nhau", "hai đường chéo bằng nhau",
  "cắt nhau tại trung điểm của mỗi đường", "là trung điểm của mỗi đường", "hằng đẳng thức đáng nhớ và ứng dụng", "tính số đo góc", "tính độ dài", "vẽ hình, ghi giả thiết, kết luận", "nên là hình bình hành",
  "là hình bình hành", "là hình chữ nhật", "là hình thoi", "là hình vuông", "hai cạnh kề bằng nhau", "hai đường chéo vuông góc", "có ba góc vuông",
  // cách nêu hình chuẩn của sách và mọi đề hình học (không phải câu văn riêng của sách)
  "hai đường chéo cắt nhau tại o", "là trung điểm của", "tam giác abc vuông tại a", "có kí hiệu góc vuông"]
  .map((p_) => " " + khongDau(p_) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s_, k) => { let t = " " + khongDau(s_) + " "; TU_CHUNG.forEach((p_) => { while (t.includes(p_)) t = t.replace(p_, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-8-tap-1/.test(f)), "OnUp-Book có Toán 8 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chuCau(q).flatMap((s_) => chuoi(s_, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((nd) => chuoi(nd.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${nd.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của Toán 8 tập một
  const trang = fs.readFileSync(SACH.find((f) => /toan-8-tap-1/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p_) => ({ ten: (/trang in (\d+)/.exec(p_) || [])[1], so: new Set((p_.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  // số có ở từ 5% số trang là số thường gặp, không phải số liệu riêng của một bài trong sách
  const dfSo = {}; trang.forEach((p_) => p_.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").replace(/\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 10 && ![100, 1000, 180, 90, 360, 60].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s_ = soRieng(q); return trang.map((p_) => [p_.ten, s_.filter((x) => p_.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q.q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s_.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [];
  assert.deepEqual(soChung.filter((s_) => /: (.+) \(/.exec(s_)[1].split("; ").length >= 3 && !SO_XEM.includes(s_)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của mọi kho khác, kể cả các kho Toán 8 cuối kì I, giữa kì II,
   cuối năm ---------- */
{
  const khac = BANKS.filter((b) => !b.pool && !/^toan8-gk1-/.test(b.id)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && b.id !== POOL).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s_) => chuoi(s_, k)))].flatMap((c) => traChu.loc(khac, c).map((o_) => `${ten.get(q.q)} ~ ${o_.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; câu chấm tự động mỗi chủ đề (cả kho cuối kì I): " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn.");
console.log("MATH OK");
