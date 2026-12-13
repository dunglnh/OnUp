// Tính lại đáp án ngân hàng Toán 7 giữa kì I (data/banks/7-toan.js): hai đề cố định toan7-gk1-de1, toan7-gk1-de2 và các câu riêng
// của đề ngẫu nhiên toan7-gk1-ngau-nhien (Phiên N7-gk1-toan; Toán 7 tập một, Bài 1–11). Mỗi câu khớp đúng một mục của CHECKS (chữ has
// nằm trong đề bài hoặc một lựa chọn) rồi so đáp án với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai a, đúng/sai
// 4 ý a (từng ý tính lại), trả lời bằng số ans, sắp xếp o; tự luận: các bước trong thang chấm và đáp án gợi ý.
// Số hữu tỉ tính chính xác ({n, d}); luỹ thừa với số mũ tự nhiên, thứ tự thực hiện phép tính, quy tắc chuyển vế (tìm x giải lại bằng hai
// giá trị của vế trái trừ vế phải), số thập phân vô hạn tuần hoàn viết gọn “1,3(6)” (đổi thành phân số, chu kì), làm tròn căn cứ vào độ
// chính xác (Bài 5), căn bậc hai số học (khai được thì hữu tỉ, không khai được là số vô tỉ, so theo giá trị), giá trị tuyệt đối, số đối.
// Câu có hình: đọc toạ độ trong hình (điểm có nhãn, đường thẳng, tia, số đo góc ghi trong góc, góc đánh số 1–4 theo cách của sách ở
// Hình 3.18, mũi tên đánh dấu hai đường thẳng song song, trục số), kiểm tra hình đúng tỉ lệ (góc vẽ bằng số đo ghi, tia phân giác chia
// đôi góc, hai đường thẳng song song vẽ song song và có kí hiệu) rồi mới tính: cặp góc đối đỉnh, kề bù, so le trong, đồng vị, tia phân
// giác, tiên đề Euclid, tính chất của hai đường thẳng song song; chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè nhau. Rồi kiểm
// tra như tests/toan7-ck1.js: ma trận (mỗi ô rút 1 câu và có 4 câu: một câu ở mỗi đề cố định, hai câu riêng; rút thử ra đúng 10 Biết,
// 8 Hiểu, 7 Vận dụng; đã làm hết một đề cố định thì không gặp lại câu của đề đó), chữ chủ đề như kho cuối kì I, câu tự luận chỉ ở hai ô
// Vận dụng (Đề 1: chứng minh hai đường thẳng song song; Đề 2: tính số đo góc), mỗi chủ đề cùng kho cuối kì I có từ 10 câu chấm tự động,
// đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không
// lặp chữ của nhãn chủ đề, đúng/sai 4 ý không lặp kiểu Đ/S, đề bài không trùng câu nào trong data/banks/7-toan.js; với câu cùng chủ đề
// của kho cuối kì I: đề bài không trùng, đáp án không trùng; không gần trùng câu của data/banks/6-toan.js, 8-toan.js và các kho Toán 7
// khác (cặp từ liền nhau chung); dò lộ đáp án giữa mọi cặp câu của kho và lời dặn, giữa câu cùng chủ đề của kho này và kho cuối kì I (đề
// “Ôn chủ đề” rút chung) (Rút ra N5, N24, N8, RS9), có tự thử bộ dò và bộ đọc hình bằng chỗ sai cố ý; nếu có ../OnUp-Book, so mọi trường
// chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang Toán 7
// tập một (không trang nào có từ ba số hiếm của một câu), so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). Số đề, số câu lấy từ
// danh mục. DA_XEM ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay. Mô tả script: tests/README.md, mục 3, “Lớp 7”.
// Chạy: node tests/toan7-gk1.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_CK1=1 in chuỗi 5 từ của đề bài có ở câu cùng
// chủ đề của kho cuối kì I; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu
// gần trùng (để người làm xem).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan7-gk1-ngau-nhien", CK1 = "toan7-ck1-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản); số thực (number) khi có căn không khai được, π ---------- */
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
// đọc một số viết như trong đề: "−3/7", "3", "1 800", "2,35", "−0,27", số thập phân vô hạn tuần hoàn "2,1(35)", "−0,(6)"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d+),(\d*)\((\d+)\)$/.exec(s);
  if (m) { const v = tuanHoan(m[2], m[3], m[4]); return m[1] ? neg(v) : v; }
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
// số thập phân vô hạn tuần hoàn: phần nguyên a, phần không lặp b, chu kì c → phân số (0,b(c) = (bc − b) / (99…900…))
function tuanHoan(a, b, c) {
  const k = b.length, p = c.length, tu = +(b + c) - +(b || "0"), mau = (10 ** p - 1) * 10 ** k;
  return add(F(+a), F(tu, mau));
}
// viết số hữu tỉ dưới dạng số thập phân (hữu hạn hoặc vô hạn tuần hoàn, viết gọn như sách: "−0,2(7)", "0,(45)")
function thapPhan(a) {
  assert.ok(isR(a), "cần số hữu tỉ");
  const am = a.n < 0, n = Math.abs(a.n), d = a.d, ip = Math.floor(n / d);
  let r = n % d; const ds = [], seen = new Map();
  while (r && !seen.has(r)) { seen.set(r, ds.length); r *= 10; ds.push(Math.floor(r / d)); r %= d; }
  const fp = r ? ds.slice(0, seen.get(r)).join("") + "(" + ds.slice(seen.get(r)).join("") + ")" : ds.join("");
  return (am ? "−" : "") + thou(String(ip)) + (fp ? "," + fp : "");
}
// chu kì của số viết gọn "−4,0(72)" → "72"
const chuKi = (s) => { const m = /\((\d+)\)$/.exec(String(s).trim()); assert.ok(m, "không phải số thập phân vô hạn tuần hoàn viết gọn: " + s); return m[1]; };
// các chữ số đầu tiên sau dấu phẩy của một số hữu tỉ (để so với số viết dài "2,1353535…")
const chuSo = (a, k) => { const n = Math.abs(a.n), d = a.d; let r = n % d, s = ""; for (let i = 0; i < k; i++) { r *= 10; s += Math.floor(r / d); r %= d; } return Math.floor(n / d) + "," + s; };
const fmtInt = (a) => { assert.ok(isInt(a), "không phải số nguyên: " + JSON.stringify(a)); return (a.n < 0 ? "−" : "") + thou(String(Math.abs(a.n))); };
// phân số viết như trong đề, dấu "−" Unicode ("−3/2")
const fmtF = (a) => (isInt(a) ? fmtInt(a) : (a.n < 0 ? "−" : "") + Math.abs(a.n) + "/" + a.d);
const str = (a) => (a.d === 1 ? String(a.n) : a.n + "/" + a.d);
// số thập phân viết kiểu Việt Nam ("−2,35", "2 695,5"); k: số chữ số sau dấu phẩy (không ghi thì vừa đủ)
const fmtDec = (a, k) => {
  if (!isR(a)) { assert.ok(k !== undefined, "số thực cần ghi số chữ số"); a = F(Math.round(a * 10 ** k), 10 ** k); }
  let e = 0, d = a.d; while (d % 2 === 0) { d /= 2; e++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const places = k === undefined ? Math.max(e, e5) : k;
  assert.ok(places >= Math.max(e, e5), "cần nhiều chữ số thập phân hơn: " + a.n + "/" + a.d);
  const s = String(Math.abs(a.n) * (10 ** places / a.d)).padStart(places + 1, "0");
  return (a.n < 0 ? "−" : "") + thou(s.slice(0, s.length - places)) + (places ? "," + s.slice(s.length - places) : "");
};
// làm tròn theo quy tắc của sách (chữ số bỏ đi đầu tiên từ 5 trở lên thì tăng chữ số cuối giữ lại; số âm: làm tròn số đối rồi đặt dấu "−")
// k: số chữ số sau dấu phẩy giữ lại (k âm: làm tròn đến hàng chục, trăm); số thực mà chữ số bỏ đi gần đúng bằng 5 thì không hỏi
const lamTron = (x, k) => {
  if (isR(x)) { const p = F(10 ** Math.max(k, 0), 10 ** Math.max(-k, 0)), t = mul(F(Math.abs(x.n), x.d), p); const q = Math.floor((2 * t.n + t.d) / (2 * t.d)); return mul(F(x.n < 0 ? -q : q), div(F(1), p)); }
  const p = 10 ** k, t = Math.abs(x) * p;
  assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-4, "số ở sát ranh giới làm tròn: " + x);
  return F(Math.sign(x) * Math.floor(t + 0.5 + 1e-9) * (k < 0 ? 10 ** -k : 1), k > 0 ? p : 1);
};
// độ chính xác → số chữ số sau dấu phẩy của hàng làm tròn (bảng của sách, Bài 5)
const DO_CHINH_XAC = { "50": -2, "5": -1, "0,5": 0, "0,05": 1, "0,005": 2 };

/* ---------- bộ đọc biểu thức viết như trong đề ----------
   số (số thập phân có dấu phẩy, số ngăn hàng nghìn, số thập phân vô hạn tuần hoàn), + − · × : / và ngoặc ( ) [ ], luỹ thừa ² ³ ⁴…
   (chữ số nhỏ trên dòng, cả số mũ nhiều chữ số “¹²”) hoặc ^, căn √ (áp vào số, ngoặc ngay sau), |…| (giá trị tuyệt đối), π, nhân ngầm
   (“2√3”, “3x”, “(x + 1)(x − 1)”); chữ cái lấy giá trị trong vars. "/" cùng mức với “·”, “:”, trừ phân số viết liền “3/4” (gạch phân số
   làm trước). Kết quả là số hữu tỉ chính xác khi được. */
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
function ev(src, vars) {
  const s = String(src).replace(/[−–]/g, "-").replace(/×/g, "·").replace(/ /g, " ");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    let m = /^\d+,\d*\(\d+\)/.exec(rest) || /^\d+\/\d+(?![\d,])/.exec(rest) || /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    m = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(rest);
    if (m) { toks.push({ t: "^" }, { t: "n", v: F(+[...m[0]].map((x) => SUP[x]).join("")) }); i += m[0].length; continue; }
    if (c === "ⁿ") { assert.ok(vars && vars.n !== undefined, "biến n lạ trong " + src); toks.push({ t: "^" }, { t: "n", v: vars.n }); i++; continue; }
    if ("+-·:/()[]^√|π".includes(c)) { toks.push({ t: c === "[" ? "(" : c === "]" ? ")" : c }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) { assert.ok(vars && vars[c] !== undefined, "biến lạ " + c + " trong " + src); toks.push({ t: "n", v: vars[c] }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0, inAbs = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const startsAtom = (t) => t && (t.t === "n" || t.t === "(" || t.t === "√" || t.t === "π" || (t.t === "|" && !inAbs));
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số trong " + src);
    if (t.t === "n") return t.v;
    if (t.t === "π") return Math.PI;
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
// mệnh đề "A = B", "A < B", "A > B", "A ≤ B", "A ≥ B", "A ≠ B" đúng hay sai
const stmt = (s, vars) => {
  const m = /^(.+?) (=|<|>|≤|≥|≠) (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s);
  const c = cmp(ev(m[1], vars), ev(m[3], vars));
  return { "=": c === 0, "<": c < 0, ">": c > 0, "≤": c <= 0, "≥": c >= 0, "≠": c !== 0 }[m[2]];
};
// phương trình bậc nhất một ẩn x viết trong đề ("3/5 − (x − 1/2) = 0,7"): vế trái trừ vế phải là a·x + b; trả về nghiệm duy nhất
const nghiemX = (s) => {
  const [l, r] = s.split(" = "); const f = (x) => sub(ev(l, { x }), ev(r, { x }));
  const b = f(F(0)), a = sub(f(F(1)), b); assert.ok(isR(a) && a.n !== 0, "phương trình không phải bậc nhất có một nghiệm: " + s);
  const x = div(neg(b), a); assert.ok(eq(f(F(7, 3)), add(mul(a, F(7, 3)), b)), "vế hai bên không bậc nhất theo x: " + s);
  return x;
};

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
// hai tam giác có kí hiệu: tìm mọi cách đặt tương ứng đỉnh (hoán vị) khớp kí hiệu (cạnh cùng số vạch, góc cùng số cung); hình phải đúng tỉ
// lệ (cạnh cùng số vạch dài bằng nhau, góc cùng số cung bằng nhau); trả về các cách khớp kèm trường hợp bằng nhau suy ra từ kí hiệu
const HOAN_VI = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
function haiTamGiac(svg, H, t1, t2, ten) {
  const P = (s) => [...s].map((k) => H.o[k]);
  const chungCanh = (t, i, j) => [t1, t2].every((u) => u.includes(t[i]) && u.includes(t[j])); // cạnh chung của hai tam giác
  const canh = (t, i, j) => (chungCanh(t, i, j) ? 99 : vachTren(svg, H.o[t[i]], H.o[t[j]])), gocK = (t, i) => cungTai(svg, H.o[t[i]], H.o[t[(i + 1) % 3]], H.o[t[(i + 2) % 3]]) + (coVuong(svg, H.o[t[i]], H.o[t[(i + 1) % 3]], H.o[t[(i + 2) % 3]]) ? 100 : 0);
  [t1, t2].forEach((t) => [0, 1, 2].forEach((i) => assert.ok(H.coNet(H.o[t[i]], H.o[t[(i + 1) % 3]]), ten + ": thiếu cạnh " + t[i] + t[(i + 1) % 3])));
  const dai = (t, i, j) => dist(H.o[t[i]], H.o[t[j]]), gocD = (t, i) => goc(H.o[t[i]], H.o[t[(i + 1) % 3]], H.o[t[(i + 2) % 3]]);
  const khop = HOAN_VI.filter((s) => {
    const cc = [[0, 1], [1, 2], [0, 2]].every(([i, j]) => canh(t1, i, j) === canh(t2, s[i], s[j]));
    const gg = [0, 1, 2].every((i) => gocK(t1, i) === gocK(t2, s[i]));
    return cc && gg;
  }).map((s) => {
    const c = [[0, 1], [1, 2], [0, 2]].filter(([i, j]) => canh(t1, i, j) > 0), g = [0, 1, 2].filter((i) => gocK(t1, i) > 0);
    c.forEach(([i, j]) => assert.ok(Math.abs(dai(t1, i, j) - dai(t2, s[i], s[j])) < 0.01 * dai(t1, i, j), ten + `: ${t1[i]}${t1[j]} và ${t2[s[i]]}${t2[s[j]]} cùng kí hiệu mà vẽ dài khác nhau`));
    g.forEach((i) => assert.ok(Math.abs(gocD(t1, i) - gocD(t2, s[i])) < 1, ten + `: góc ${t1[i]} và góc ${t2[s[i]]} cùng kí hiệu mà vẽ khác nhau`));
    const cg = c.length === 3 ? "c.c.c" : c.length === 2 && g.some((i) => c.every(([a, b]) => a === i || b === i)) ? "c.g.c" : c.length === 1 && g.length >= 2 && g.filter((i) => c[0].includes(i)).length === 2 ? "g.c.g" : null;
    return { s, ten2: [0, 1, 2].map((i) => t2[s[i]]).join(""), cg };
  });
  return khop;
}
// trục số: nét ngang dài (rộng 1,5), vạch chia đều, số nguyên ghi dưới vạch dài; điểm có nhãn nằm trên trục, đúng ở một vạch → giá trị
function trucSo(svg, ten) {
  const L = lines(svg), truc = L.filter((l) => l.w === 1.5 && l.a[1] === l.b[1] && Math.abs(l.a[0] - l.b[0]) > 150);
  assert.equal(truc.length, 1, ten + ": một trục số"); const y = truc[0].a[1];
  const vach = L.filter((l) => l.a[0] === l.b[0] && Math.min(l.a[1], l.b[1]) < y && Math.max(l.a[1], l.b[1]) > y).map((l) => ({ x: l.a[0], dai: Math.abs(l.a[1] - l.b[1]) > 10 })).sort((a, b) => a.x - b.x);
  const so = texts(svg).filter((t) => /^−?\d+$/.test(t.t) && t.at[1] > y).map((t) => ({ x: t.at[0], v: +t.t.replace("−", "-") })).sort((a, b) => a.x - b.x);
  assert.ok(so.length >= 3, ten + ": trục số ghi ít nhất ba số");
  const u = (so[so.length - 1].x - so[0].x) / (so[so.length - 1].v - so[0].v);
  so.forEach((s) => assert.ok(vach.some((v) => v.dai && Math.abs(v.x - s.x) < 0.6) && Math.abs(so[0].x + (s.v - so[0].v) * u - s.x) < 0.6, ten + ": số " + s.v + " không đúng chỗ"));
  const buoc = vach[1].x - vach[0].x; vach.forEach((v, i) => i && assert.ok(Math.abs(v.x - vach[i - 1].x - buoc) < 0.3, ten + ": vạch chia không đều"));
  const k = Math.round(u / buoc); assert.ok(Math.abs(u / buoc - k) < 0.01, ten + ": mỗi đơn vị chia số phần nguyên");
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b).forEach((t) => {
    const p = ch.slice().sort((a, b) => dist(a.c, tamChu(t)) - dist(b.c, tamChu(t)))[0]; assert.ok(p && Math.abs(p.c[1] - y) < 0.3, ten + ": điểm " + t.t + " nằm trên trục");
    const i = Math.round((p.c[0] - so[0].x) / buoc); assert.ok(Math.abs(so[0].x + i * buoc - p.c[0]) < 0.3, ten + ": điểm " + t.t + " không ở đúng vạch");
    o[t.t] = add(F(so[0].v), F(i, k));
  });
  return { o, k };
}

/* ---------- lựa chọn, thang chấm ---------- */
// đúng một lựa chọn thoả f (hàm nhận chữ của lựa chọn); trả về lựa chọn đó
const motLuaChon = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "cần đúng một lựa chọn thoả: " + JSON.stringify(m) + " trong " + JSON.stringify(q.o)); return m[0]; };
// lựa chọn có giá trị bằng v (đọc bằng ev); các lựa chọn khác phải khác v
const bang = (q, v, vars) => motLuaChon(q, (o) => eq(ev(o, vars), v));
// số đo góc "52°" trong lựa chọn
const doLC = (q, v) => motLuaChon(q, (o) => o === v + "°");
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu “" + s + "”")); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu “" + s + "”")); };
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1); };
// ý của câu đúng/sai 4 ý: "Số đối của X là Y", "X vừa là số hữu tỉ, vừa là số nguyên", "Số 0 là số hữu tỉ dương", mệnh đề so sánh
const yDung = (s, vars) => {
  let m;
  if ((m = /^Số đối của (.+) là (.+)$/.exec(s))) return eq(ev(m[2], vars), neg(ev(m[1], vars)));
  if ((m = /^(.+) vừa là số hữu tỉ, vừa là số nguyên$/.exec(s))) return isInt(ev(m[1]));
  if ((m = /^Số (.+) là số hữu tỉ (dương|âm)$/.exec(s))) { const v = toNum(ev(m[1])); return m[2] === "dương" ? v > 0 : v < 0; }
  if ((m = /^Nếu \|x\| = (.+) thì x = (.+)$/.exec(s))) return toNum(ev(m[1])) === 0 && eq(ev(m[2]), F(0)); // |x| = a > 0 có hai giá trị x
  return stmt(s, vars);
};

/* ---------- hàm phụ của các mục kiểm tra ---------- */
const hinhDaDoc = new Set();
const doc = (q) => { assert.ok(q.svg, "câu cần hình"); hinhDaDoc.add(q.svg); return q.svg; };
const SUB = { "₁": 1, "₂": 2, "₃": 3, "₄": 4 };
const phanGiacGoc = (g_) => (g_.h1 + lech(g_.h2, g_.h1) / 2) * RAD;
// góc ở giao điểm của một đường thẳng nằm ngang với cát tuyến đánh số như Hình 3.18 của sách: 1 dưới phải, 2 dưới trái, 3 trên trái,
// 4 trên phải (theo đường phân giác của góc); đường thẳng qua đỉnh phải nằm ngang
function soThuTu(H, S, ten) {
  Object.keys(S).filter((k) => /^[A-Z][1-4]$/.test(k)).forEach((k) => {
    const g_ = S[k], m = phanGiacGoc(g_), tren = Math.sin(m) > 0, phai = Math.cos(m) > 0, so = tren ? (phai ? 4 : 3) : phai ? 1 : 2;
    assert.ok(H.L.some((l) => Math.abs(l.a[1] - l.b[1]) < 0.01 && Math.abs(l.a[1] - H.o[g_.O][1]) < 0.8), ten + ": đường thẳng qua " + g_.O + " nằm ngang");
    assert.equal(+k[1], so, ten + ": góc " + k + " đánh số không đúng như Hình 3.18 của sách");
  });
}
// hai góc ở hai giao điểm của hai đường thẳng nằm ngang song song với một cát tuyến: cùng nhóm (1 và 3; 2 và 4 theo cách đánh số của
// sách) thì bằng nhau, khác nhóm thì bù nhau
const nhomGoc = (g_) => Math.sign(Math.sin(phanGiacGoc(g_)) * Math.cos(phanGiacGoc(g_)));
const theoSongSong = (g1, v, g2) => (nhomGoc(g1) === nhomGoc(g2) ? v : 180 - v);
function coSongSong(svg, H, ten) { const k = songSong(svg, H, "a", "b", ten); assert.ok(k.ss && k.mui, ten + ": a // b (vẽ song song, có kí hiệu)"); }
// hình mẫu: a // b nằm ngang, cát tuyến đi lên theo hướng th; các góc ở A, B đánh số như sách
function hinhMau(th) {
  const A = [0, 0], B = [-100 * Math.cos(th * RAD), 100 * Math.sin(th * RAD)], S = {};
  const k = { 4: [0, th], 3: [th, 180], 2: [180, th + 180], 1: [th + 180, 360] };
  ["A", "B"].forEach((O) => [1, 2, 3, 4].forEach((i) => { S[O + i] = { O, h1: k[i][0] % 360, h2: k[i][1] % 360, h: k[i][1] - k[i][0] }; }));
  return { H: { o: { A, B } }, S };
}
const TRUONG_HOP = { "c.c.c": "cạnh – cạnh – cạnh", "c.g.c": "cạnh – góc – cạnh", "g.c.g": "góc – cạnh – góc" };
// phát biểu dạng “Nếu … thì …” của câu chọn định lí: đúng hay sai (thử bằng số hoặc phản ví dụ)
const DINH_LI = {
  "Nếu một góc là góc tù thì góc bù với nó là góc nhọn": () => { for (let a = 91; a < 180; a++) if (!(180 - a < 90)) return false; return true; },
  "Nếu hai góc bằng nhau thì hai góc đó đối đỉnh": () => false, // phản ví dụ: hai góc 30° vẽ ở hai đỉnh khác nhau
  "Nếu hai góc có chung một đỉnh thì hai góc đó kề nhau": () => false, // phản ví dụ: góc xOy và góc x′Oy′ đối đỉnh, chung đỉnh mà không chung cạnh
  "Nếu hai góc nhọn có tổng bằng 90° thì hai góc đó kề bù": () => 90 === 180,
};
// loại dữ liệu (Bài 17): "số" (dữ liệu định lượng), "có thứ tự" / "không thứ tự" (dữ liệu không là số)
const BANG_DL = {
  "Chiều cao (cm) của từng bạn lớp 7A": "số", "Môn thể thao mà mỗi bạn lớp 7A thích nhất": "không thứ tự", "Màu áo các bạn lớp 7A mặc hôm nay": "không thứ tự",
  "Tên các loài cây trồng trong sân trường": "không thứ tự", "Mức độ yêu thích môn Toán: rất thích, thích, không thích": "có thứ tự",
  "Tên các tỉnh, thành phố mà các bạn trong lớp đã đến tham quan": "không thứ tự", "Số bạn nữ của mỗi tổ trong lớp": "số", "Cân nặng (kg) của các bạn trong tổ": "số",
  "số giờ ngủ mỗi đêm": "số", "môn học yêu thích": "không thứ tự", "kết quả rèn luyện: Tốt, Khá, Đạt, Chưa đạt": "có thứ tự", "số anh chị em ruột": "số",
};
const loaiDL = (s) => { assert.ok(s in BANG_DL, "chưa có trong bảng loại dữ liệu: " + s); return BANG_DL[s]; };
// nhóm học sinh được hỏi có đại diện cho học sinh cả trường không (Bài 17: chọn ngẫu nhiên trong toàn bộ đối tượng)
const DAI_DIEN = { "Mỗi lớp vài bạn ngẫu nhiên": true, "Các bạn trong đội bóng đá": false, "Các bạn cùng tổ với Hoa": false, "Những bạn nữ của khối 7": false };
// kiểm tra định lí của câu tự luận bằng số trên nhiều hình ngẫu nhiên (toạ độ thường, trục y hướng lên): f trả sai lệch hoặc null (bỏ hình)
const rnd = (a, b) => a + (b - a) * Math.random();
function thuDinhLi(ten, f) { let n_ = 0; for (let i = 0; i < 400 && n_ < 200; i++) { const e = f(); if (e === null) continue; n_++; assert.ok(e < 1e-6, ten + ": điều phải chứng minh sai trên một hình (" + e + ")"); } assert.ok(n_ >= 100, ten + ": thử được quá ít hình"); }
// giao điểm của đường thẳng P + t·u với đường thẳng Q + s·v (tia nếu tia = true: s ≥ 0); song song thì null
const catDuong = (P, u, Q, v, tia) => { const d = cross(u, v); if (Math.abs(d) < 1e-9) return null; const w = subv(Q, P), t = cross(w, v) / d, s_ = cross(w, u) / d; if (tia && s_ < 0) return null; return [P[0] + t * u[0], P[1] + t * u[1]]; };
const chieu = (P, A, B) => { const ab = subv(B, A), t = dot(subv(P, A), ab) / dot(ab, ab); return [A[0] + t * ab[0], A[1] + t * ab[1]]; };
const donVi = (v) => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l]; };
const theoTia = (A, C, d) => { const u = donVi(subv(C, A)); return [A[0] + d * u[0], A[1] + d * u[1]]; };
const phanGiacCat = (A, B, C) => { const u = donVi(subv(B, A)), v = donVi(subv(C, A)); return catDuong(A, [u[0] + v[0], u[1] + v[1]], B, subv(C, B)); };
/* ---------- hàm phụ riêng của kho giữa kì I ---------- */
// cách viết “X ∈ ℕ”, “X ∉ ℚ”… (ℕ, ℤ, ℚ, ℝ, I là tập hợp các số vô tỉ như sách): đúng hay sai
const TAP = { "ℕ": (v) => isInt(v) && v.n >= 0, "ℤ": (v) => isInt(v), "ℚ": (v) => isR(v), "ℝ": () => true, "I": (v) => !isR(v) };
const thuoc = (s_) => { const m = /^(.+) (∈|∉) (ℕ|ℤ|ℚ|ℝ|I)$/.exec(s_); assert.ok(m, "cách viết lạ: " + s_); return TAP[m[3]](ev(m[1])) === (m[2] === "∈"); };
// tên góc đánh số “góc A₁”, “Góc B₃” → "A1"
const tenSo = (s_) => { const m = /^[Gg]óc ([A-Z])([₁₂₃₄])$/.exec(String(s_).trim()); assert.ok(m, "góc lạ: " + s_); return m[1] + SUB[m[2]]; };
// đọc hình hai đường thẳng nằm ngang bị cát tuyến cắt, góc đánh số như Hình 3.18
const docSo = (q, ten_) => { const svg = doc(q), H = docHinh(svg, ten_), S = gocSo(svg, H, ten_); soThuTu(H, S, ten_); return { svg, H, S }; };
// số đo bốn góc ở giao điểm P khi biết góc P_k = v: góc đối đỉnh bằng v, góc kề bù bằng 180° − v; hình vẽ phải đúng các số đo đó
const giaTri = (S, P, k, v) => { const r = {}; [1, 2, 3, 4].forEach((i) => { r[P + i] = i === k || quanHeGoc(S[P + k], S[P + i]) === "đối đỉnh" ? v : 180 - v; }); return r; };
const kiemHinh = (S, val, ten_) => Object.keys(val).forEach((k) => assert.ok(Math.abs(S[k].h - val[k]) < 0.5, ten_ + ": góc " + k + " vẽ " + S[k].h.toFixed(1) + "°, số đo " + val[k] + "°"));
// a // b theo dấu hiệu nhận biết: có một cặp góc đồng vị hoặc so le trong bằng nhau
const coSS = (H, S, val) => ["A1", "A2", "A3", "A4"].some((a) => ["B1", "B2", "B3", "B4"].some((b) => ["đồng vị", "so le trong"].includes(viTriCap(H, S[a], S[b])) && val[a] === val[b]));
// ý của câu đúng/sai 4 ý về góc đánh số
function yGoc(s_, val, H, S, ss) {
  let m;
  if (s_ === "a // b") return ss;
  if ((m = /^(\S+ \S+) và (\S+ \S+) là hai góc (so le trong|đồng vị|đối đỉnh|kề bù)$/.exec(s_))) { const g1 = S[tenSo(m[1])], g2 = S[tenSo(m[2])]; return g1.O === g2.O ? quanHeGoc(g1, g2) === m[3] : viTriCap(H, g1, g2) === m[3]; }
  if ((m = /^(\S+ \S+) \+ (\S+ \S+) = (\d+)°$/.exec(s_))) return val[tenSo(m[1])] + val[tenSo(m[2])] === +m[3];
  if ((m = /^(\S+ \S+) = (\d+)°$/.exec(s_))) return val[tenSo(m[1])] === +m[2];
  if ((m = /^(\S+ \S+) = ([Gg]óc \S+)$/.exec(s_))) return val[tenSo(m[1])] === val[tenSo(m[2])];
  throw new Error("ý lạ: " + s_);
}
// câu đúng/sai 4 ý có hình góc đánh số: các góc cho trong đề (“góc A₄ = 58°”), a // b cho trong đề hay suy ra
function tf4So(q, ten_) {
  const { svg, H, S } = docSo(q, ten_), cho = [...q.q.matchAll(/góc ([AB])([₁₂₃₄]) = (\d+)°/g)].map((m) => [m[1], SUB[m[2]], +m[3]]);
  const val = {}, choSS = /a \/\/ b/.test(q.q);
  cho.forEach(([P, k, v]) => Object.assign(val, giaTri(S, P, k, v)));
  if (choSS) { assert.equal(cho.length, 1, ten_ + ": a // b và một góc"); const P = cho[0][0], Q = P === "A" ? "B" : "A"; [1, 2, 3, 4].forEach((i) => { val[Q + i] = val[P + i]; }); coSongSong(svg, H, ten_); }
  assert.equal(Object.keys(val).length, 8, ten_ + ": biết đủ tám góc");
  kiemHinh(S, val, ten_);
  const ss = coSS(H, S, val);
  assert.equal(songSong(svg, H, "a", "b", ten_).ss, ss, ten_ + ": hình vẽ a, b song song khớp số đo");
  return q.o.map((s_) => yGoc(s_, val, H, S, ss));
}
// điều kiện về góc đánh số đủ để kết luận a // b (dấu hiệu nhận biết): cặp đồng vị, so le trong bằng nhau; đẳng thức giữa hai góc cùng
// một giao điểm (đối đỉnh, kề bù) luôn đúng nên không đủ; cặp góc ở vị trí khác không đủ
const duSongSong = (H, S, s_) => {
  let m = /^(góc \S+) = (góc \S+)$/.exec(s_);
  if (m) { const g1 = S[tenSo(m[1])], g2 = S[tenSo(m[2])]; return g1.O !== g2.O && ["đồng vị", "so le trong"].includes(viTriCap(H, g1, g2)); }
  m = /^(góc \S+) \+ (góc \S+) = 180°$/.exec(s_); assert.ok(m, "điều kiện lạ: " + s_);
  const g1 = S[tenSo(m[1])], g2 = S[tenSo(m[2])];
  assert.equal(g1.O, g2.O, "kho không dùng tính chất hai góc trong cùng phía (sách không dạy)");
  return false;
};
// ý về hai đường thẳng cắt nhau và tia phân giác, đọc trên hình
const yTia = (H, s_) => {
  let m;
  if ((m = /^Góc (\S+) và góc (\S+) là hai góc (đối đỉnh|kề bù)$/.exec(s_))) return quanHeGoc(gocH(H, m[1]), gocH(H, m[2])) === m[3];
  if ((m = /^Góc (\S+) và góc (\S+) có số đo bằng nhau$/.exec(s_))) return Math.abs(H.gocTen(m[1]) - H.gocTen(m[2])) < 0.5;
  if ((m = /^Tia O(\S+) là tia phân giác của góc (\S+)$/.exec(s_))) { const [X, O, Y] = H.tachTen(m[2]), t = m[1], a = H.gocTen(X + O + t), b = H.gocTen(t + O + Y); return Math.abs(a - b) < 0.5 && Math.abs(a + b - H.gocTen(m[2])) < 0.5; }
  throw new Error("ý lạ: " + s_);
};
// các bước sắp xếp: mỗi bước bắt đầu bằng một cụm cho trước, theo đúng thứ tự
const theoBuoc = (q, dau) => dau.map((t) => { const c = q.o.filter((s_) => s_.startsWith(t)); assert.equal(c.length, 1, "bước bắt đầu bằng “" + t + "”"); return c[0]; });

/* ---------- kiểm tra từng câu: has (chữ có trong đề bài hoặc một lựa chọn), right(q) (đáp án tính bằng code), essay(q) (câu tự luận) ---------- */
const CHECKS = [
  /* Tập hợp các số hữu tỉ */
  { has: "Trong bốn cách viết sau, cách viết nào đúng?", right: (q) => motLuaChon(q, thuoc) },
  { has: "Điểm nào trên hình biểu diễn số −5/4?", right: (q) => { const t = trucSo(doc(q), "trục số"); assert.equal(t.k, +xs(q, /chia thành (\d+) phần/)[0], "mỗi đơn vị chia số phần như đề"); const v = fr(xs(q, /biểu diễn số (\S+)\?$/)[0]); return motLuaChon(q, (o) => eq(t.o[o.slice(-1)], v)); } },
  { has: "Phân số nào dưới đây biểu diễn số hữu tỉ −0,4?", right: (q) => bang(q, fr("−0,4")) },
  { has: "nằm bên trái điểm 0 trên trục số?", right: (q) => motLuaChon(q, (o) => toNum(ev(o)) < 0) },
  { has: "Xét bốn khẳng định so sánh dưới đây", right: (q) => q.o.map((s_) => stmt(s_)) },
  { has: "gần điểm 0 hơn điểm −1", right: (q) => motLuaChon(q, (o) => { const v = ev(o); return cmp(v, F(-1)) > 0 && cmp(v, F(0)) < 0 && cmp(neg(v), add(v, F(1))) < 0; }) },
  { has: "Số nguyên lớn nhất nhỏ hơn −13/4 là số nào?", right: () => { let x = 0; while (cmp(F(x), fr("−13/4")) >= 0) x--; return F(x); } },
  { has: "Cho a = −7/9 và b = −0,7. So sánh a và b ta được", right: (q) => motLuaChon(q, (o) => stmt(o, { a: fr("−7/9"), b: fr("−0,7") })) },
  /* Cộng, trừ, nhân, chia số hữu tỉ */
  { has: "Tính 5/6 − 1,5.", right: () => ev("5/6 − 1,5") },
  { has: "Thương (−0,9) : 1/3 bằng", right: (q) => bang(q, ev("(−0,9) : 1/3")) },
  { has: "Tổng −0,25 + 3/8 bằng", right: (q) => bang(q, ev("−0,25 + 3/8")) },
  { has: "Tích (−3/4) · (−8/9) nhỏ hơn 0.", right: () => cmp(ev("(−3/4) · (−8/9)"), F(0)) < 0 },
  { has: "Giá niêm yết của một chiếc áo là 250 000 đồng", right: (q) => { const [g, p1, p2] = xs(q, /là ([\d ]+) đồng\. Cửa hàng giảm (\d+)% giá niêm yết, rồi giảm thêm (\d+)%/); return mul(mul(fr(g.trim()), sub(F(1), F(+p1, 100))), sub(F(1), F(+p2, 100))); } },
  { has: "Một cửa hàng ghi lợi nhuận mỗi tháng", right: (q) => { const [a, b, c] = xs(q, /tháng Một (−?[\d,]+); tháng Hai (−?[\d,]+); tháng Ba (−?[\d,]+)\./); return add(add(fr(a), fr(b)), fr(c)); } },
  { has: "Một kho có 240 bao gạo.", right: (q) => { const [n_, k1, k2] = xs(q, /có (\d+) bao gạo\. Ngày đầu kho xuất (\d+\/\d+) số bao gạo, ngày thứ hai xuất (\d+\/\d+) số bao gạo còn lại/); const con = sub(fr(n_), mul(fr(n_), fr(k1))); return sub(con, mul(con, fr(k2))); } },
  { has: "Mẹ mua 2,5 kg táo giá 64 000 đồng/kg", right: (q) => {
    const [kt, gt, kn, gn] = xs(q, /mua ([\d,]+) kg táo giá ([\d ]+) đồng\/kg và ([\d,]+) kg nho giá ([\d ]+) đồng\/kg/).map((s_) => fr(s_.trim())), tao = mul(kt, gt), nho = mul(kn, gn), tong = add(tao, nho);
    const so = (s_, i) => fr(s_.match(/\d{1,3}(?: \d{3})+/g)[i]);
    return [eq(tao, so(q.o[0], 0)), cmp(nho, tao) < 0, eq(tong, so(q.o[2], 0)), eq(sub(so(q.o[3], 0), tong), so(q.o[3], 1))]; } },
  /* Luỹ thừa với số mũ tự nhiên của một số hữu tỉ */
  { has: "Giá trị của (−2/3)³ là", right: (q) => bang(q, ev("(−2/3)³")) },
  { has: "Tích (0,5)⁴ · (0,5)³ bằng luỹ thừa nào dưới đây?", right: (q) => { q.o.forEach((o) => assert.ok(/^\(0,(?:5|25)\)[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(o), "lựa chọn là một luỹ thừa")); return bang(q, ev("(0,5)⁴ · (0,5)³")); } },
  { has: "Tính (−1,2)².", right: () => ev("(−1,2)²") },
  { has: "biểu thức (x³)⁴ bằng", right: (q) => motLuaChon(q, (o) => [F(-1), F(2)].every((x) => eq(ev(o, { x }), ev("(x³)⁴", { x })))) },
  { has: "Tính (2/5)⁷ : (2/5)⁵ + (−0,1)².", right: () => ev("(2/5)⁷ : (2/5)⁵ + (−0,1)²") },
  { has: "Xét tính đúng, sai của từng đẳng thức về luỹ thừa sau.", right: (q) => q.o.map((s_) => stmt(s_)) },
  { has: "Số nào dưới đây bằng 7¹⁰ : 49³?", right: (q) => bang(q, ev("7¹⁰ : 49³")) },
  { has: "Tìm x, biết (2/3)³ · x = (2/3)⁵.", right: (q) => nghiemX(xs(q, /biết (.+ = .+?)\. Viết/)[0]) },
  /* Thứ tự thực hiện các phép tính. Quy tắc chuyển vế */
  { has: "Khi bỏ ngoặc, biểu thức 4,5 − (3/7 − x + 2,6) trở thành", right: (q) => motLuaChon(q, (o) => [F(0), F(1), F(-2), F(7, 3)].every((x) => eq(ev(o, { x }), ev("4,5 − (3/7 − x + 2,6)", { x })))) },
  { has: "Từ đẳng thức x + 5/8 = −1/6, chuyển số hạng 5/8 sang vế phải ta được", right: (q) => {
    const x0 = nghiemX("x + 5/8 = −1/6"), c = motLuaChon(q, (o) => eq(ev(o.replace(/^x = /, "")), x0));
    assert.equal(c, "x = −1/6 − 5/8", "chuyển vế: số hạng đổi dấu, vế phải giữ nguyên"); return c; } },
  { has: "Tính 6 − 2,5 · (1/2 + 0,3)².", right: () => ev("6 − 2,5 · (1/2 + 0,3)²") },
  { has: "Bạn Nam tính 12 : 4 · 3 = 1, bạn Hà tính 12 : 4 · 3 = 9.", right: (q) => { assert.ok(eq(ev("12 : 4 · 3"), F(9)), "làm từ trái sang phải được 9"); return motLuaChon(q, (o) => o.startsWith("Hà,")); } },
  { has: "Tìm x, biết (x + 1/3) : 2 − 3/4 = −1/6.", right: (q) => nghiemX(xs(q, /biết (.+ = .+?)\. Viết/)[0]) },
  { has: "Chu vi một sân chơi hình chữ nhật là 21 m", right: (q) => { const [c, h] = xs(q, /là ([\d,]+) m, chiều dài sân hơn chiều rộng ([\d,]+) m/); return nghiemX("2 · (x + x + " + h + ") = " + c); } },
  { has: "Tìm x, biết 1,2 − 3 · (x − 0,5) = −1,5.", right: (q) => nghiemX(xs(q, /biết (.+ = .+?)\.$/)[0]) },
  { has: "Giá trị của biểu thức (−0,75 + 5/4) : (1/2)² − 3 là", right: (q) => bang(q, ev("(−0,75 + 5/4) : (1/2)² − 3")) },
  /* Số thập phân vô hạn tuần hoàn */
  { has: "Phân số nào dưới đây bằng một số thập phân vô hạn tuần hoàn?", right: (q) => motLuaChon(q, (o) => thapPhan(fr(o)).includes("(")) },
  { has: "có thương là số thập phân vô hạn tuần hoàn 1,3(6)?", right: (q) => motLuaChon(q, (o) => { const [a, b] = o.split(" : ").map(Number); return thapPhan(F(a, b)) === "1,3(6)"; }) },
  { has: "Nếu làm tròn 38,(57) theo độ chính xác 0,5 thì được số nào?", right: (q) => { const [s_, d] = xs(q, /làm tròn (\S+) theo độ chính xác ([\d,]+)/), k = DO_CHINH_XAC[d]; return fmtDec(lamTron(fr(s_), k), Math.max(k, 0)); } },
  { has: "Viết phân số 4/11 dưới dạng số thập phân vô hạn tuần hoàn", right: () => { const s_ = thapPhan(F(4, 11)); assert.equal(s_, "0,(36)"); return chuKi(s_); } },
  { has: "Trong bốn số dưới đây, số nào lớn nhất?", right: (q) => motLuaChon(q, (o) => q.o.every((p) => cmp(fr(o), fr(p)) >= 0)) },
  { has: "Số −2,(36) sau khi được làm tròn tới hàng phần trăm là", right: () => fmtDec(lamTron(fr("−2,(36)"), 2), 2) },
  { has: "Bạn Lan đổi bốn phân số ra số thập phân.", right: (q) => q.o.map((s_) => { const [a, b] = s_.split(" = "); return eq(fr(a), fr(b)); }) },
  { has: "Phân số nào cho chu kì gồm đúng hai chữ số?", right: (q) => motLuaChon(q, (o) => { const s_ = thapPhan(fr(o)); return s_.includes("(") && chuKi(s_).length === 2; }) },
  /* Số vô tỉ. Căn bậc hai số học */
  { has: "Giá trị của √(36/121) là", right: (q) => bang(q, ev("√(36/121)")) },
  { has: "Số π là một số hữu tỉ vì π ≈ 3,14.", right: () => isR(ev("π")) },
  { has: "Tính √0,0144.", right: () => ev("√0,0144") },
  { has: "Số nào dưới đây không có căn bậc hai số học?", right: (q) => motLuaChon(q, (o) => toNum(ev(o)) < 0) },
  { has: "Số nào dưới đây lớn hơn 5 nhưng nhỏ hơn 6?", right: (q) => motLuaChon(q, (o) => { const v = toNum(ev(o)); return v > 5 && v < 6; }) },
  { has: "Tính √144 : √9 − √0,64.", right: () => ev("√144 : √9 − √0,64") },
  { has: "tính √12 và làm tròn đến hàng phần trăm", right: () => fmtDec(lamTron(Math.sqrt(12), 2), 2) },
  { has: "Một chiếc khăn tay hình vuông có diện tích 961 cm²", right: (q) => { const v = ev("√" + xs(q, /diện tích ([\d ]+) cm²/)[0]); assert.ok(isInt(v), "cạnh là số nguyên"); return v; } },
  /* Tập hợp các số thực */
  { has: "Số đối của −√11 là", right: (q) => bang(q, neg(ev("−√11"))) },
  { has: "Giá trị tuyệt đối của số thực −4,7 là", right: (q) => bang(q, ev("|−4,7|")) },
  { has: "Cách viết nào dưới đây sai?", right: (q) => motLuaChon(q, (o) => !thuoc(o)) },
  { has: "Số thực nào dưới đây có giá trị tuyệt đối bằng 3,8?", right: (q) => motLuaChon(q, (o) => eq(ev("|" + o + "|"), fr("3,8"))) },
  { has: "Tính |−4,25| · √0,16 + |√3 − 2| + √3.", right: () => { const v = toNum(ev("|−4,25| · √0,16 + |√3 − 2| + √3")); assert.ok(Math.abs(v - 3.7) < 1e-9, "giá trị " + v); return F(37, 10); } },
  { has: "Xếp bốn số đó từ số lớn nhất đến số nhỏ nhất.", right: (q) => { const s_ = xs(q, /viết một số: (.+)\. Xếp/)[0].split("; "), v = s_.map((x) => toNum(ev(x))); assert.equal(new Set(v.map((x) => x.toFixed(9))).size, 4, "bốn số khác nhau"); return s_.slice().sort((a, b) => toNum(ev(b)) - toNum(ev(a))); } },
  { has: "Giữa hai số −√7 và √13 có tất cả mấy số nguyên?", right: () => { let k = 0; for (let x = -10; x <= 10; x++) if (x > -Math.sqrt(7) && x < Math.sqrt(13)) k++; return F(k); } },
  { has: "Cho m = √2 + 1 và n = 3 − √2.", right: (q) => { const m = ev("√2 + 1"), n_ = ev("3 − √2"); return q.o.map((s_) => (s_ === "m − n là một số hữu tỉ" ? isR(sub(m, n_)) : stmt(s_, { m, n: n_ }))); } },
  /* Góc ở vị trí đặc biệt. Tia phân giác của một góc */
  { has: "Góc nào dưới đây đối đỉnh với góc AOC?", right: (q) => {
    const H = docHinh(doc(q), "AB, CD"); assert.ok(Math.abs(H.gocTen("AOt") + H.gocTen("tOC") - H.gocTen("AOC")) < 0.5, "tia Ot nằm trong góc AOC");
    return motLuaChon(q, (o) => quanHeGoc(gocH(H, "AOC"), gocH(H, o.replace("góc ", ""))) === "đối đỉnh"); } },
  { has: "Cho góc mAn = 64° và tia Ak là tia phân giác của góc đó.", right: (q) => doLC(q, +xs(q, /góc mAn = (\d+)°/)[0] / 2) },
  { has: "tia Om là tia phân giác của góc xOy. Mỗi ý sau đúng hay sai?", right: (q) => { const H = docHinh(doc(q), "xx′, yy′, Om"); assert.ok(Math.abs(H.gocTen("xOm") - H.gocTen("mOy")) < 0.5, "Om là tia phân giác của góc xOy"); return q.o.map((s_) => yTia(H, s_)); } },
  { has: "một trong bốn góc tạo thành là góc vuông. Ba góc còn lại", right: (q) => { const v = 90, con = [180 - v, v, 180 - v], loai = (d) => (d === 90 ? "vuông" : d < 90 ? "nhọn" : "tù"); assert.ok(con.every((d) => loai(d) === "vuông")); return motLuaChon(q, (o) => o === "đều là góc vuông"); } },
  { has: "góc MIP = 3 · góc PIN. Số đo góc MIQ là", right: (q) => doLC(q, 180 / (3 + 1)) },
  { has: "Cho góc xOy = 122°. Vẽ tia Oz là tia đối của tia Ox và tia Ov là tia phân giác của góc yOz. Tính số đo góc vOz.", right: (q) => F((180 - +xs(q, /xOy = (\d+)°/)[0]) / 2) },
  { has: "Hai đường thẳng aa′ và bb′ cắt nhau tại O, góc aOb = 115°.", right: (q) => {
    const v = +xs(q, /aOb = (\d+)°/)[0], G = { "aOb": v, "a′Ob′": v, "aOb′": 180 - v, "a′Ob": 180 - v }, g = (s_) => { assert.ok(s_ in G, "góc lạ " + s_); return G[s_]; };
    return q.o.map((s_) => { let m = /^góc (\S+) = (\d+)°$/.exec(s_); if (m) return g(m[1]) === +m[2]; m = /^góc (\S+) \+ góc (\S+) = (\d+)°$/.exec(s_); assert.ok(m, "ý lạ: " + s_); return g(m[1]) + g(m[2]) === +m[3]; }); } },
  { has: "tia On là tia phân giác của góc x′Oy. Tính số đo góc nOy′.", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "On, x′Oy"), G = gocGhi(svg, H, "On, x′Oy"); assert.equal(G.length, 1); assert.deepEqual([G[0].A, G[0].B].sort(), ["x", "y"], "số đo ghi ở góc xOy");
    assert.ok(Math.abs(H.gocTen("x′On") - H.gocTen("nOy")) < 0.5, "On là tia phân giác của góc x′Oy");
    const v = (180 - G[0].v) / 2 + G[0].v; assert.ok(Math.abs(H.gocTen("nOy′") - v) < 0.5, "góc nOy′ vẽ bằng góc tính được"); return F(v); } },
  { has: "góc EOG = 4/5 · góc FOG. Tính số đo góc EOH.", right: () => div(F(180), add(F(1), F(4, 5))) },
  { has: "ba đường thẳng xx′, yy′, zz′ cùng đi qua điểm O. Số đo góc x′Oz là", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "xx′, yy′, zz′"), G = gocGhi(svg, H, "xx′, yy′, zz′"); assert.equal(G.length, 2);
    assert.deepEqual(G.map((g) => [g.A, g.B].sort().join("")).sort(), ["xy", "yz"], "số đo ghi ở góc xOy và góc yOz");
    const v = 180 - G.reduce((s_, g) => s_ + g.v, 0); assert.ok(Math.abs(H.gocTen("x′Oz") - v) < 0.5, "góc x′Oz vẽ bằng góc tính được"); return doLC(q, v); } },
  { has: "Vẽ góc xOy = 38°, rồi vẽ tia Oz sao cho tia Ox là tia phân giác của góc yOz.", right: (q) => F(180 - 2 * +xs(q, /xOy = (\d+)°/)[0]) },
  { has: "Hai góc mOn và nOp kề bù; tia Ok là tia phân giác của góc mOn", right: (q) => F(2 * (180 - +xs(q, /kOp = (\d+)°/)[0])) },
  /* Hai đường thẳng song song và dấu hiệu nhận biết */
  { has: "Góc nào ở U đồng vị với góc V₁?", right: (q) => { const { H, S } = docSo(q, "u, v, w"); return motLuaChon(q, (o) => viTriCap(H, S.V1, S[tenSo(o)]) === "đồng vị"); } },
  { has: "Góc nào ở F so le trong với góc E₁?", right: (q) => { const { H, S } = docSo(q, "e, f, k"); return motLuaChon(q, (o) => viTriCap(H, S.E1, S[tenSo(o)]) === "so le trong"); } },
  { has: "Góc R₃ và góc S₁ là hai góc so le trong.", right: (q) => { const { H, S } = docSo(q, "r, s, t"); return viTriCap(H, S.R3, S.S1) === "so le trong"; } },
  { has: "Cặp góc nào dưới đây ở vị trí đồng vị?", right: (q) => { const { H, S } = docSo(q, "g, h, t"); return motLuaChon(q, (o) => { const m = /^(góc \S+) và (góc \S+)$/.exec(o), g1 = S[tenSo(m[1])], g2 = S[tenSo(m[2])]; return g1.O !== g2.O && viTriCap(H, g1, g2) === "đồng vị"; }); } },
  { has: "Điều kiện nào dưới đây đủ để kết luận a // b?", right: (q) => { const { H, S } = docSo(q, "điều kiện"); return motLuaChon(q, (o) => duSongSong(H, S, o)); } },
  { has: "góc A₄ = 58° và góc B₂ = 58°. Mỗi ý sau đúng hay sai?", right: (q) => tf4So(q, "58°") },
  { has: "Có thể kết luận a // b hay không?", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "63°, 117°"), G = gocGhi(svg, H, "63°, 117°"); assert.equal(G.length, 2);
    const gA = G.find((g) => g.O === "A"), gB = G.find((g) => g.O === "B");
    const keBu = [{ O: "B", h1: gB.h2, h2: (gB.h1 + 180) % 360 }, { O: "B", h1: (gB.h2 + 180) % 360, h2: gB.h1 }];
    keBu.forEach((k) => assert.equal(quanHeGoc(gB, k), "kề bù"));
    const cap = keBu.filter((k) => viTriCap(H, gA, k) === "đồng vị" && 180 - gB.v === gA.v); assert.equal(cap.length, 1, "đúng một góc kề bù với góc ở B đồng vị và bằng góc ở A");
    assert.ok(songSong(svg, H, "a", "b", "63°, 117°").ss, "hình vẽ a // b"); return motLuaChon(q, (o) => o === "Có, do hai góc đồng vị đều bằng " + gA.v + "°"); } },
  { has: "góc A₃ = 67°, góc B₄ = 113°. Mỗi ý sau đúng hay sai?", right: (q) => tf4So(q, "67°, 113°") },
  { has: "góc A₁ − góc A₂ = 30°. Góc B₂ phải có số đo bằng bao nhiêu độ thì a // b?", right: (q) => {
    const { H, S } = docSo(q, "A₁ − A₂"), d = +xs(q, /góc A₁ − góc A₂ = (\d+)°/)[0], A2 = (180 - d) / 2;
    assert.equal(quanHeGoc(S.A1, S.A2), "kề bù"); assert.equal(viTriCap(H, S.A2, S.B2), "đồng vị"); kiemHinh(S, { A2, A1: 180 - A2 }, "A₁ − A₂"); return F(A2); } },
  { has: "Sắp xếp các bước sau để giải thích vì sao a // b.", right: (q) => {
    const { H, S } = docSo(q, "các bước"), [B4, A1] = xs(q, /góc B₄ = (\d+)°, góc A₁ = (\d+)°/).map(Number);
    assert.equal(quanHeGoc(S.B3, S.B4), "kề bù"); assert.equal(viTriCap(H, S.A1, S.B3), "so le trong"); assert.equal(180 - B4, A1, "góc B₃ bằng góc A₁");
    kiemHinh(S, { A1, B4 }, "các bước"); return theoBuoc(q, ["Vì góc B₃ + góc B₄", "Do đó", "Hai góc so le trong"]); } },
  { has: "góc A₄ = 79°. Để a // b thì góc B₁ cần bằng bao nhiêu độ?", right: (q) => {
    const { H, S } = docSo(q, "A₄ = 79°"), A4 = +xs(q, /góc A₄ = (\d+)°/)[0]; assert.equal(viTriCap(H, S.A4, S.B4), "đồng vị"); assert.equal(quanHeGoc(S.B1, S.B4), "kề bù"); kiemHinh(S, { A4, B1: 180 - A4 }, "A₄ = 79°"); return F(180 - A4); } },
  { has: "góc A₁ = (2x + 10)° và góc B₃ = (3x − 25)°. Tìm x để a // b.", right: (q) => {
    const { H, S } = docSo(q, "2x + 10"); assert.equal(viTriCap(H, S.A1, S.B3), "so le trong");
    const [e1, e2] = xs(q, /góc A₁ = \((.+?)\)° và góc B₃ = \((.+?)\)°/), x = nghiemX(e1 + " = " + e2);
    kiemHinh(S, { A1: toNum(ev(e1, { x })), B3: toNum(ev(e2, { x })) }, "2x + 10"); return x; } },
  /* Tiên đề Euclid. Tính chất của hai đường thẳng song song */
  { has: "Qua điểm M nằm ngoài đường thẳng d, có bao nhiêu đường thẳng song song với d?", right: (q) => motLuaChon(q, (o) => o === "Chỉ có một đường thẳng") },
  { has: "Biết p // q như hình vẽ.", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "p // q"), G = gocGhi(svg, H, "p // q"), S = gocSo(svg, H, "p // q"), k = songSong(svg, H, "p", "q", "p // q"); assert.ok(k.ss && k.mui, "p // q (vẽ song song, có kí hiệu)");
    assert.equal(G.length, 1); const d = S["Q?"]; assert.ok(d, "dấu ? ở Q"); assert.equal(viTriCap(H, G[0], d), "đồng vị");
    const v = theoSongSong(G[0], G[0].v, d); assert.ok(Math.abs(d.h - v) < 0.5, "góc ? vẽ bằng góc tính được"); return doLC(q, v); } },
  { has: "Cho a // b và đường thẳng c vuông góc với a.", right: (q) => { const M = hinhMau(90); [1, 2, 3, 4].forEach((i) => assert.ok(Math.abs(M.S["B" + i].h - 90) < 1e-9, "c ⊥ a, a // b thì các góc ở B đều vuông")); return motLuaChon(q, (o) => o === "c ⊥ b"); } },
  { has: "hai đường thẳng x và y song song. Hỏi góc có dấu “?” bằng bao nhiêu độ?", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "x // y"), G = gocGhi(svg, H, "x // y"), S = gocSo(svg, H, "x // y"), k = songSong(svg, H, "x", "y", "x // y"); assert.ok(k.ss && k.mui, "x // y (vẽ song song, có kí hiệu)");
    assert.equal(G.length, 1); const d = S["Y?"]; assert.ok(d, "dấu ? ở Y"); assert.equal(viTriCap(H, G[0], d), "so le trong");
    const v = theoSongSong(G[0], G[0].v, d); assert.ok(Math.abs(d.h - v) < 0.5, "góc ? vẽ bằng góc tính được"); return F(v); } },
  { has: "Bạn Hùng vẽ hai đường thẳng m và n cùng đi qua điểm A", right: (q) => motLuaChon(q, (o) => o === "m và n trùng nhau") },
  { has: "Tính số đo góc có dấu “?” ở B.", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "a // b, ?"), G = gocGhi(svg, H, "a // b, ?"), S = gocSo(svg, H, "a // b, ?"); coSongSong(svg, H, "a // b, ?");
    assert.equal(G.length, 1); const d = S["B?"]; assert.ok(d, "dấu ? ở B"); const v = theoSongSong(G[0], G[0].v, d); assert.ok(Math.abs(d.h - v) < 0.5, "góc ? vẽ bằng góc tính được"); return F(v); } },
  { has: "a // b và góc A₁ = 2 · góc A₂. Tính số đo góc B₃.", right: (q) => {
    const { svg, H, S } = docSo(q, "A₁ = 2A₂"), A2 = 180 / 3, A1 = 2 * A2; coSongSong(svg, H, "A₁ = 2A₂");
    assert.equal(quanHeGoc(S.A1, S.A2), "kề bù"); assert.equal(viTriCap(H, S.A1, S.B3), "so le trong"); kiemHinh(S, { A1, A2, B3: A1 }, "A₁ = 2A₂"); return F(A1); } },
  { has: "Trong hình vẽ, a // b và góc A₄ = 52°. Mỗi ý sau đúng hay sai?", right: (q) => tf4So(q, "A₄ = 52°") },
  { has: "a // b và góc B₁ = 4/11 · góc B₂. Tính số đo góc A₃.", right: (q) => {
    const { svg, H, S } = docSo(q, "B₁ = 4/11 B₂"), B1 = div(mul(F(180), F(4)), F(15)); coSongSong(svg, H, "B₁ = 4/11 B₂");
    assert.equal(quanHeGoc(S.B1, S.B2), "kề bù"); assert.equal(viTriCap(H, S.A1, S.B1), "đồng vị"); assert.equal(quanHeGoc(S.A1, S.A3), "đối đỉnh");
    kiemHinh(S, { B1: toNum(B1), A3: toNum(B1) }, "B₁ = 4/11 B₂"); return B1; } },
  { has: "xx′ // yy′, góc xAB = 64° và tia Bm là tia phân giác của góc ABy.", essay: (q) => {
    const svg = doc(q), H = docHinh(svg, "xx′ // yy′, Bm"), G = gocGhi(svg, H, "xx′ // yy′, Bm"), k = songSong(svg, H, "x", "y", "xx′ // yy′, Bm"); assert.ok(k.ss && k.mui, "xx′ // yy′ (vẽ song song, có kí hiệu)");
    assert.equal(G.length, 1); assert.deepEqual([G[0].A, G[0].B].sort(), ["B", "x"], "số đo ghi ở góc xAB"); assert.ok(Math.abs(H.gocTen("ABm") - H.gocTen("mBy")) < 0.5, "Bm là tia phân giác của góc ABy");
    const xAB = G[0].v, ABy = 180 - xAB, mBy = ABy / 2; assert.ok(Math.abs(H.gocTen("ABy′") - xAB) < 0.5 && Math.abs(H.gocTen("mBy") - mBy) < 0.5, "hình vẽ đúng số đo");
    essayCheck(q, [xAB + "°", ABy + "°", mBy + "°", "so le trong", "kề bù", "phân giác"], [ABy + "°", mBy + "°"]); } },
  { has: "A là một điểm trên tia Ox, At // Oy và góc xOy = 46°.", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "At // Oy"), G = gocGhi(svg, H, "At // Oy"); assert.equal(G.length, 1); assert.ok([G[0].A, G[0].B].includes("y"), "số đo ghi ở góc xOy");
    assert.ok(Math.abs(huong(H.o.A, H.o.t) - huong(H.o.O, H.o.y)) < 0.3, "At // Oy: hai tia cùng hướng"); assert.ok(H.coNet(H.o.O, H.o.A) && H.coNet(H.o.O, H.o.x), "A nằm trên tia Ox");
    const v = 180 - G[0].v; assert.ok(Math.abs(H.gocTen("OAt") - v) < 0.5, "góc OAt vẽ bằng góc tính được"); return F(v); } },
  { has: "tia AM là tia phân giác của góc xAB (M nằm trên b).", right: (q) => {
    const svg = doc(q), H = docHinh(svg, "AM"), G = gocGhi(svg, H, "AM"), k = songSong(svg, H, "a", "b", "AM"); assert.ok(k.ss && k.mui, "a // b (vẽ song song, có kí hiệu)");
    assert.equal(G.length, 1); assert.ok([G[0].A, G[0].B].includes("x"), "số đo ghi ở góc tạo bởi tia Ax và đường thẳng c");
    assert.ok(Math.abs(H.gocTen("xAM") - H.gocTen("MAB")) < 0.5, "AM là tia phân giác của góc xAB"); assert.ok(Math.abs(H.gocTen("xAB") - (180 - G[0].v)) < 0.5, "góc xAB kề bù với góc đã ghi");
    const v = (180 - G[0].v) / 2; assert.ok(Math.abs(H.gocTen("AMB") - v) < 0.5, "góc AMB vẽ bằng góc tính được"); return F(v); } },
  /* Định lí và chứng minh định lí */
  { has: "Phần giả thiết của định lí này là", right: (q) => {
    // định lí đúng: a // b (y = 0, y = 1), c đi qua một điểm của a và không song song với a thì cắt b tại đúng một điểm
    [-3, -0.5, 0.25, 2].forEach((k) => { const x = 1 + 1 / k; assert.ok(Number.isFinite(x) && Math.abs(k * (x - 1) - 1) < 1e-9); });
    const m = /“Nếu (.+) thì (.+)”/.exec(q.q); return motLuaChon(q, (o) => o === m[1].replace("đường thẳng ", "")); } },
  { has: "viết dưới dạng “Nếu … thì …” là", right: (q) => {
    const am = [F(-5), F(-1, 3), F(-7, 2)]; assert.ok(am.every((a) => am.every((b) => toNum(add(a, b)) < 0)), "tổng hai số âm là số âm"); assert.ok(toNum(add(F(-5), F(2))) < 0, "phát biểu đảo sai: −5 + 2 < 0 mà 2 > 0");
    return motLuaChon(q, (o) => o === "Nếu hai số hữu tỉ đều âm thì tổng của chúng là số âm"); } },
  { has: "Kết luận của định lí viết bằng kí hiệu là", right: (q) => { const m = /thì ([^”]+)”/.exec(q.q); return motLuaChon(q, (o) => o === m[1].trim()); } },
  { has: "Trong định lí “Nếu x > 3 thì x² > 9”, giả thiết là x² > 9.", right: (q) => { const m = /“Nếu (.+) thì (.+)”/.exec(q.q); return m[1] === "x² > 9"; } },
  { has: "Chứng minh rằng nếu góc A₁ + góc B₄ = 180° thì a // b.", essay: (q) => {
    const { H, S } = docSo(q, "chứng minh"); assert.equal(viTriCap(H, S.A1, S.B4), "trong cùng phía"); assert.equal(quanHeGoc(S.B3, S.B4), "kề bù"); assert.equal(viTriCap(H, S.A1, S.B3), "so le trong");
    // điều phải chứng minh thử bằng số: góc A₁ + góc B₄ = 180° thì góc A₁ = góc B₃ (so le trong) với mọi cách vẽ cát tuyến
    [40, 64, 90, 125].forEach((th) => { const M = hinhMau(th); assert.ok(Math.abs(M.S.A1.h + M.S.B4.h - 180) < 1e-9 && Math.abs(M.S.A1.h - M.S.B3.h) < 1e-9); });
    essayCheck(q, ["KL: a // b", "góc A₁ + góc B₄ = 180°", "góc B₃ + góc B₄ = 180°", "kề bù", "góc A₁ = góc B₃", "so le trong"], ["KL: a // b", "góc A₁ = góc B₃", "so le trong"]); } },
  { has: "Chứng minh “Nếu a // b và b // c thì a // c”", right: (q) => theoBuoc(q, ["Vẽ một đường thẳng d", "Vì a // b và b // c", "Góc đồng vị mà d tạo với a"]) },
  { has: "nếu a² = b² thì a = b” là sai.", right: (q) => motLuaChon(q, (o) => { const [, a, b] = /^a = (\S+) và b = (\S+)$/.exec(o), A = fr(a), B = fr(b); return eq(mul(A, A), mul(B, B)) && !eq(A, B); }) },
  { has: "Xét hai phát biểu: (P)", right: (q) => {
    // √2 là số vô tỉ mà (√2)² = 2 là số hữu tỉ: Q sai; 1/2 và (1/2)² đều hữu tỉ: không cho thấy Q sai
    assert.ok(!isR(ev("√2")) && Math.abs(toNum(ev("√2 · √2")) - 2) < 1e-12 && isR(F(2)) && isR(mul(F(1, 2), F(1, 2))));
    const Y = { "Q là một định lí": false, "Số x = √2 cho thấy Q sai": true, "Giả thiết của P là x² là số hữu tỉ": false, "Số x = 1/2 cho thấy Q sai": false };
    return q.o.map((s_) => { assert.ok(s_ in Y, "ý lạ: " + s_); return Y[s_]; }); } },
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
          assert.ok(!new RegExp("(^|[^\\d/])" + q.ans.replace("-", "−").replace("/", "\\/") + "(?![\\d/])").test(q.q), "đáp án " + q.ans + " có sẵn trong đề");
        } else assert.ok(Math.abs(q.ans - toNum(want)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
      } else if (q.type === "fill") {
        assert.equal(q.ans.length, 1, "câu điền một đáp án");
        if (want && typeof want === "object") assert.ok(/^\d[\d ]*(,\d+)?$/.test(q.ans[0]) && eq(fr(q.ans[0]), want), "đáp án " + q.ans[0] + ", tính được " + str(want));
        else assert.strictEqual(q.ans[0], want, "đáp án " + q.ans[0] + ", tính được " + want);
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
assert.deepEqual(BANKS.filter((b) => b.file === "7-toan.js" && /^toan7-gk1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));

/* ---------- chữ, số như sách (Toán 7 tập một in năm 2026) ---------- */
const kho = pool.questions;
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || q.type === "num" ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).map(String);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50), T = chu(q).concat(q.svg ? texts(q.svg).map((t) => t.t) : []);
  T.forEach((s_) => {
    assert.ok(!/\d\.\d/.test(s_), at + ": số thập phân viết dấu phẩy, không dấu chấm: " + s_);
    assert.ok(!/(^|[\s(\[|:,;])-\d/.test(s_), at + ": dấu trừ của số âm viết “−”: " + s_);
    assert.ok(!/\b\d{4,}\b/.test(s_.replace(/\b(?:19|20)\d\d\b/g, "").replace(/\d+\/\d+/g, "").replace(/,\d+/g, "")), at + ": số từ bốn chữ số ngăn hàng nghìn bằng khoảng trắng: " + s_);
    assert.ok(!/lũy|thỏa|tùy|hóa|khỏe|thủy|Ơ-clit|huyện|63 tỉnh/i.test(s_), at + ": chữ như sách (luỹ thừa, thoả mãn, tiên đề Euclid; không “huyện”): " + s_);
    assert.ok(!/(^|[^A-Za-z])x\^|\*|<=|>=|!=/.test(s_), at + ": kí hiệu như sách (² ³, ·, ≤ ≥ ≠): " + s_);
  });
  // không dùng điều sách Toán 7 tập một không dạy: số mũ âm, căn bậc ba, định lí Pythagore, |x − a| = b, tìm x ở số mũ, góc ngoài lớn hơn góc trong
  const all_ = T.join(" | ");
  assert.ok(!/[⁻]|∛|Pythagore|Py-ta-go|\|x [+−] /.test(all_), at + ": điều sách không dạy");
  assert.ok(!/biết \(?[−\d/,() ]+\)?ⁿ =/.test(q.q), at + ": sách không dạy tìm số mũ");
});

/* ---------- mức độ và ma trận ---------- */
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s_, v) => s_ + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(CHU_DE.length, 11, "11 chủ đề theo Bài 1–11");
const nhomCD = (ts) => ts.reduce((s_, t) => s_ + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 4)), nhomCD(CHU_DE.slice(4, 7)), nhomCD(CHU_DE.slice(7))], [8, 6, 11], "Chương I 8 câu, Chương II 6, Chương III 11");
CHU_DE.forEach((t) => assert.ok(("chu-de:7:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.deepEqual([...new Set(kho.map((q) => q.topic))].sort(), CHU_DE.slice().sort(), "chủ đề của kho đúng chữ của ma trận");
// chủ đề theo tên bài trong mục lục của sách (README của cuốn ở OnUp-Book; Bài 5 ghi gọn), đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho)
const TEN_BAI = ["Tập hợp các số hữu tỉ", "Cộng, trừ, nhân, chia số hữu tỉ", "Luỹ thừa với số mũ tự nhiên của một số hữu tỉ", "Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
  "Làm quen với số thập phân vô hạn tuần hoàn", "Số vô tỉ. Căn bậc hai số học", "Tập hợp các số thực", "Góc ở vị trí đặc biệt. Tia phân giác của một góc",
  "Hai đường thẳng song song và dấu hiệu nhận biết", "Tiên đề Euclid. Tính chất của hai đường thẳng song song", "Định lí và chứng minh định lí", "Tổng các góc trong một tam giác",
  "Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác", "Trường hợp bằng nhau thứ hai và thứ ba của tam giác", "Các trường hợp bằng nhau của tam giác vuông",
  "Tam giác cân. Đường trung trực của đoạn thẳng", "Thu thập và phân loại dữ liệu", "Biểu đồ hình quạt tròn", "Biểu đồ đoạn thẳng"].slice(0, 11);
CHU_DE.forEach((t, i) => assert.ok(TEN_BAI[i] === t || (TEN_BAI[i].toLowerCase().includes(t.toLowerCase()) && i === 4), "chủ đề " + (i + 1) + " theo tên Bài " + (i + 1) + ": " + t));
const CHU_DE_CK1 = Object.keys(bank(CK1).pool.matrix);
CHU_DE.forEach((t) => assert.ok(CHU_DE_CK1.includes(t), "chủ đề “" + t + "” khác chữ của kho cuối kì I"));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-7/toan-7-tap-1/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); TEN_BAI.forEach((t, i) => assert.ok(md.includes("Bài " + (i + 1) + ". " + t + " |"), "tên Bài " + (i + 1) + " như mục lục trong README của sách: " + t)); }
// mỗi ô rút 1 câu và có đúng 4 câu: một câu ở mỗi đề cố định, hai câu riêng; ô không rút thì không có câu
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = kho.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(k <= 1, `ô (${t}, mức ${i + 1}) rút ${k} câu: mỗi ô rút nhiều nhất 1 câu`);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà kho có ${have.length} câu`); return; }
  assert.deepEqual(DE.concat(POOL).map((s_) => have.filter((q) => q.src === s_).length), [1, 1, 2], `ô (${t}, mức ${i + 1})`);
}));
// câu tự luận chỉ ở hai ô Vận dụng: chứng minh định lí (Đề 1, Bài 11: hai đường thẳng song song), tính số đo góc (Đề 2, Bài 10); mỗi đề cố định một câu
const tuLuan = kho.filter((q) => q.type === "essay");
assert.deepEqual(tuLuan.map((q) => q.src + " · " + q.topic + " · " + q.lv), [DE[0] + " · " + CHU_DE[10] + " · 3", DE[1] + " · " + CHU_DE[9] + " · 3"], "câu tự luận: Đề 1 ở ô Vận dụng của Bài 11, Đề 2 ở ô Vận dụng của Bài 10");
// chủ đề nào cũng có ít nhất 10 câu chấm tự động trong các đề có sẵn của Toán 7 (đề “Ôn chủ đề”; kho cuối kì I cùng chữ chủ đề)
const tuDong = (t) => BANKS.filter((b) => b.file === "7-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
const soCau = CHU_DE.map((t) => [t, tuDong(t)]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
const dem = (f) => kho.filter(f).length;
assert.ok(dem((q) => q.type === "tf4") >= 4 && DE.every((id) => bank(id).questions.some((q) => q.type === "tf4")), "kho ít nhất 4 câu đúng/sai 4 ý, đề cố định nào cũng có");
assert.ok(dem((q) => q.type === "num") >= 10 && dem((q) => q.type === "fill") >= 1 && dem((q) => q.type === "order") >= 1 && dem((q) => q.type === "tf") >= 2, "kho đủ dạng câu trả lời ngắn, sắp xếp, đúng/sai");
assert.ok(hinh.length >= 15, "kho có ít nhất 15 câu có hình");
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

/* ---------- đề bài không trùng câu nào khác trong data/banks/7-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s_) => String(s_).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "7-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cungDe = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cungDe, [d.at], "đề bài trùng: " + cungDe.join(", ")); });

/* ---------- câu của kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung câu hai kho; như tests/toan9-gk1.js, tests/toan7-ck2.js): đáp án
   (lựa chọn đúng, đáp án điền, đáp án số) không trùng đáp án câu cùng chủ đề của kho đó; DO_CK1=1 in chuỗi 5 từ của đề bài có ở câu cùng
   chủ đề của kho cuối kì I (để người làm xem). Dò lộ đáp án giữa câu hai kho: xem dưới; gần trùng: cuối file. ---------- */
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

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/toan7-ck1.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi
   chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút
   chung, hai chiều) và với lời dặn. Đáp án là số nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”);
   số đo góc (“52°”), số thập phân, phân số, số âm, số có đơn vị tìm ở vị trí kết quả; đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy
   với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s_) => +String(s_).replace(/\s/g, "");
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng
const esc = (s_) => s_.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s_) => [...String(s_).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s_, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s_);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan7-gk1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
BANKS.filter((b) => /^toan7-ck1-de\d+$/.test(b.id)).forEach((b) => b.questions.forEach((q, i) => ten.set(q.q, "ck1-" + b.id.slice(-3) + "#" + (i + 1))));
ck1.questions.filter((q) => q.src === CK1).forEach((q, i) => ten.set(q.q, "ck1-own#" + (i + 1)));
const LOI_DAN = [...new Set(DE.concat(POOL).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const doLo = (qs, name, notes, cap_) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => { a = String(a).replace(/^-/, "−");
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a) || /^−?\d+,\d*\(\d+\)$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(typeof q.ans === "number" ? (q.unit === "°" ? q.ans + "°" : fmtDec(F(Math.round(q.ans * 1000), 1000))) : q.ans.replace("-", "−"));
    else if (q.type === "fill") them(q.ans[0]); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q || (cap_ && !p.note && !cap_(p, q))) return;
      const C = p.note ? [p.q] : chu(p).concat(p.svg ? texts(p.svg).map((t) => t.t) : []), T = C.map((s_) => s_.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s_) => kqLa(s_, a))).forEach((a) => lo.push(at + a));
      cap.filter(([l, r]) => T.some((t) => t.includes(l.toLowerCase()) && t.includes(r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s_) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + esc(s_.toLowerCase()) + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s_) => chuLo.push(at + s_));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q.q));
const r1_ = doLo(kho, tenCau, LOI_DAN);
const r2_ = CHU_DE.map((t) => doLo(kho.concat(cuCk1).filter((q) => q.topic === t), tenCau, [], (p, q) => tenCau(p).startsWith("ck1") !== tenCau(q).startsWith("ck1")));
const loDA = r1_.lo.concat(...r2_.map((r) => r.lo)), chuLo = r1_.chuLo.concat(...r2_.map((r) => r.chuLo));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho hay câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem tay (để lần soát sau không báo lại): số nhỏ trùng ngẫu nhiên trong phép tính của câu khác;
// câu tìm giả thiết (de1#24) có giả thiết ngay trong đề bài, câu khác có “a // b và”, “c cắt a” không cho biết thêm điều gì
const DA_XEM = [
  "toan7-gk1-de1#8 → toan7-gk1-de1#7: − 2 6", "toan7-gk1-ngau-nhien#1 → toan7-gk1-ngau-nhien#3: -4", "toan7-gk1-ngau-nhien#5 → toan7-gk1-ngau-nhien#16: -1",
  "toan7-gk1-de1#8 → toan7-gk1-de2#7: = −1 6", "toan7-ck1-ngau-nhien#4 → toan7-gk1-ngau-nhien#3: -4",
  "toan7-gk1-de1#8 → toan7-gk1-ngau-nhien#16: -1", "toan7-gk1-de2#7 → toan7-gk1-ngau-nhien#16: -1",
  "toan7-gk1-de1#23 → toan7-gk1-de1#24: a b và", "toan7-gk1-de1#25 → toan7-gk1-de1#24: c cắt a", "toan7-gk1-de2#25 → toan7-gk1-de1#24: a b và",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 61°”, “là 72”, “bằng −2/3”; số đứng trước một phép tính, số không ở vị trí kết quả thì không
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("một trong bốn góc tạo thành là góc vuông"), thuLo = (qs) => doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")).lo.map((s_) => String(s_).replace(/^.*? lộ đáp án [^:]*: /, ""));
  assert.deepEqual(thuLo([tim("Số đo góc x′Oz là"), gia(khac, "Ví dụ góc đó = 61°.")]), ["61°"]);
  assert.deepEqual(thuLo([tim("Một kho có 240 bao gạo."), gia(khac, "Số bao còn lại là 72.")]), ["72"]);
  assert.deepEqual(thuLo([tim("Tính 5/6 − 1,5."), gia(khac, "Hiệu đó bằng −2/3.")]), ["−2/3"]);
  assert.deepEqual(thuLo([tim("Tính 5/6 − 1,5."), gia(khac, "Ví dụ −2/3 · 3 = −2.")]), []);
  assert.deepEqual(thuLo([tim("Số đo góc x′Oz là"), gia(khac, "Góc 61° nằm trong hình.")]), []); }
// bộ đọc hình bắt được hình vẽ sai: số đo ghi không khớp góc vẽ, góc đánh số sai chỗ, thiếu kí hiệu song song, chữ nhỏ, trục số chia khác đề
{ const tim = (has) => CHECKS.find((c) => c.has === has), cau = (has) => kho.find((q) => q.q.includes(has));
  const g1 = cau("Số đo góc x′Oz là"), g2 = cau("Góc nào ở U đồng vị với góc V₁?"), g3 = cau("tia AM là tia phân giác của góc xAB"), g4 = cau("Điểm nào trên hình biểu diễn số −5/4?");
  assert.throws(() => tim("ba đường thẳng xx′, yy′, zz′ cùng đi qua điểm O. Số đo góc x′Oz là").right(Object.assign({}, g1, { svg: g1.svg.replace(">44°<", ">50°<") })), /vẽ/);
  const s2 = g2.svg.replace(/>1</, ">9<").replace(/>2</, ">1<").replace(/>9</, ">2<");
  assert.throws(() => tim("Góc nào ở U đồng vị với góc V₁?").right(Object.assign({}, g2, { svg: s2 })), /Hình 3.18|đúng một lựa chọn/);
  assert.throws(() => tim("tia AM là tia phân giác của góc xAB (M nằm trên b).").right(Object.assign({}, g3, { svg: g3.svg.replace(/<polyline [^>]*\/>/g, "") })), /kí hiệu/);
  assert.throws(() => tim("Điểm nào trên hình biểu diễn số −5/4?").right(Object.assign({}, g4, { q: g4.q.replace("4 phần", "5 phần") })), /số phần/);
  assert.throws(() => chuHinh(g1.svg.replace(/font-size="14">44°/, 'font-size="12">44°'), "thử"), /cỡ 13/); }

/* ---------- không gần trùng câu của kho Toán 6, Toán 8 và các kho Toán 7 khác (lời giao việc; Rút ra N25, như tests/toan7-ck1.js,
   tests/toan9-gk1.js): đề bài cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ
   một nửa số cặp của câu ít cặp hơn thì báo. Cặp từ tính cả số (cùng một dạng bài với số khác không phải là gần trùng); bỏ cách hỏi chung
   của đề Toán và cách nêu hình chuẩn (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "khẳng định nào dưới đây đúng", "khẳng định nào sau đây đúng", "trong hình vẽ", "số đo góc",
    "dưới dạng", "giá trị của biểu thức", "kết quả của phép tính", "như hình vẽ", "các góc đánh số như hình", "góc có dấu “?”", "góc được đánh dấu “?”",
    "đường thẳng c cắt hai đường thẳng a, b", "hai đường thẳng xx′ và yy′ cắt nhau tại o", "hai góc so le trong", "hai góc đồng vị", "hai góc kề bù", "hai góc đối đỉnh"];
  const cap2 = (s_) => { let t = String(s_).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauCua = (f) => BANKS.filter(f).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => Object.assign({ id: b.id }, q)));
  const khac = cauCua((b) => b.file === "6-toan.js" || b.file === "8-toan.js" || (b.file === "7-toan.js" && !/^toan7-gk1-/.test(b.id))), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${p.id}: ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Toán 6, Toán 8, các kho Toán 7 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Toán 6, Toán 8 hay kho Toán 7 khác");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, chữ trong hình) và lời dặn không có trong sách; cụm từ
   chung của môn (tên bài, cách hỏi chuẩn, cách nêu hình) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu:
   số riêng của một câu (số thập phân, số từ 11 trở lên, trừ 100, 1 000, 180, 90, 360, 60 và số có ở từ 5% số trang; không tính số trong phân
   số) không có từ ba số cùng ở một trang của Toán 7 tập một (DO_SACH=1 in chuỗi 6 từ trùng sách và các trang có từ hai số chung để xem).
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
const TU_CHUNG = [...TEN_BAI, ...CHU_DE, "mỗi ý sau đúng hay sai", "viết kết quả dưới dạng phân số", "trình bày lời giải", "khẳng định nào dưới đây đúng", "khẳng định nào sau đây đúng",
  "theo thứ tự từ bé đến lớn", "số đo góc được đánh dấu", "trong hình vẽ", "hai góc đối đỉnh", "hai góc kề bù", "hai góc so le trong", "hai góc đồng vị", "hai góc trong cùng phía",
  "dấu hiệu nhận biết hai đường thẳng song song", "tia phân giác của góc", "vẽ hình, ghi giả thiết, kết luận", "số thập phân vô hạn tuần hoàn", "số thập phân vô hạn không tuần hoàn",
  "căn bậc hai số học", "chia hai luỹ thừa cùng cơ số", "nhân hai luỹ thừa cùng cơ số", "luỹ thừa của luỹ thừa", "làm tròn đến chữ số thập phân thứ hai", "với độ chính xác",
  // cách nêu hình chuẩn của sách và mọi đề hình học (không phải câu văn riêng của sách)
  "hai đường thẳng xx′ và yy′ cắt nhau tại O", "đường thẳng c cắt hai đường thẳng a, b", "là tia đối của tia", "các góc đánh số như hình"]
  .map((p_) => " " + khongDau(p_) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s_, k) => { let t = " " + khongDau(s_) + " "; TU_CHUNG.forEach((p_) => { while (t.includes(p_)) t = t.replace(p_, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-7-tap-1/.test(f)), "OnUp-Book có Toán 7 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chuCau(q).flatMap((s_) => chuoi(s_, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((nd) => chuoi(nd.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${nd.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của Toán 7 tập một
  const trang = fs.readFileSync(SACH.find((f) => /toan-7-tap-1/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p_) => ({ ten: (/trang in (\d+)/.exec(p_) || [])[1], so: new Set((p_.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  // số có ở từ 5% số trang (12, 15, 20, 30, 50…) là số thường gặp, không phải số liệu riêng của một bài trong sách
  const dfSo = {}; trang.forEach((p_) => p_.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").replace(/\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 10 && ![100, 1000, 180, 90, 360, 60].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s_ = soRieng(q); return trang.map((p_) => [p_.ten, s_.filter((x) => p_.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q.q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s_.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [];
  assert.deepEqual(soChung.filter((s_) => /: (.+) \(/.exec(s_)[1].split("; ").length >= 3 && !SO_XEM.includes(s_)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của mọi kho khác, kể cả các kho Toán 7 cuối kì I, giữa kì II,
   cuối năm ---------- */
{
  const khac = BANKS.filter((b) => !b.pool && !/^toan7-gk1-/.test(b.id)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && b.id !== POOL).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s_) => chuoi(s_, k)))].flatMap((c) => traChu.loc(khac, c).map((o_) => `${ten.get(q.q)} ~ ${o_.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; câu chấm tự động mỗi chủ đề (cả kho cuối kì I): " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn.");
console.log("MATH OK");
