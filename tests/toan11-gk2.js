// Tính lại đáp án ngân hàng Toán 11 giữa kì II (data/banks/11-toan.js): hai đề cố định toan11-gk2-de1, toan11-gk2-de2 và các câu
// riêng của đề ngẫu nhiên toan11-gk2-ngau-nhien (Phiên N11-gk2-toan; Toán 11 tập hai, Bài 18–27). Mỗi câu khớp đúng một mục kiểm tra
// (theo chữ has trong đề bài), mục đó đọc số liệu, biểu thức trong đề rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả),
// đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Chương VI: bộ đọc biểu thức số thực (luỹ thừa viết bằng chữ nhỏ trên dòng như 2ˣ⁺¹, a⁻³, hay bằng dấu ^ như a^(2/3), 5^(√2); căn √, ∛, ∜;
// lôgarit logₐ với cơ số viết bằng chữ nhỏ dưới dòng như log₂, log₀,₅, lôgarit thập phân log, lôgarit tự nhiên ln); rút gọn biểu thức thử
// bằng số tại nhiều giá trị của biến; phương trình, bất phương trình mũ và lôgarit giải bằng số trên lưới dày (điều kiện xác định, thử lại
// từng nghiệm, tập nghiệm so với tập trong lựa chọn tại mọi mốc và điểm giữa hai mốc); đồ thị hàm số mũ, lôgarit trên lưới ô vuông (mọi
// điểm của đường cong thuộc đồ thị, đường cong vẽ đủ). Chương VII: toạ độ trong không gian của từng hình (góc giữa hai đường thẳng, giữa
// đường thẳng và mặt phẳng, góc nhị diện, khoảng cách từ điểm đến đường thẳng, đến mặt phẳng, giữa hai đường thẳng chéo nhau, thể tích);
// hình không gian (điểm có nhãn khớp một phép chiếu song song của toạ độ cho trước, cạnh vẽ đủ, cạnh khuất nét đứt đúng là cạnh mà hai mặt
// chứa nó đều quay lưng về người xem, đoạn nằm trên một mặt theo mặt đó, đoạn xuyên trong khối nét đứt). Cuối cùng: mức độ, ma trận (hai đề
// cố định chia đúng ma trận, câu riêng ít nhất gấp đôi; rút thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), chủ đề nào
// cũng có ít nhất 10 câu chấm tự động, câu tự luận chỉ ở ô Vận dụng rút 1 câu, đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài
// hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba, không ít hơn một phần sáu số câu nhiều lựa chọn,
// không lặp chữ của nhãn chủ đề, chữ trong hình vừa khung và không đè nhau, dò lộ đáp án giữa mọi cặp câu (đề “Ôn chủ đề” rút chung cả
// chủ đề) và với lời dặn, đề bài không gần trùng câu của 10-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 11), và nếu có
// ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; biểu thức sau “y =”, “f(x) =”, “N(t) =”…
// và phương trình, bất phương trình mũ, lôgarit không là của ví dụ, bài tập trong sách Toán 11) và với câu của mọi kho khác.
// Chạy: node tests/toan11-gk2.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan11-gk2-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản); số thực (number) khi có căn, lôgarit không tính đúng được ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const isR = (v) => typeof v === "object";
const toNum = (v) => (isR(v) ? v.n / v.d : v);
const gan = (a, b) => Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a)), Math.abs(toNum(b)));
// đọc một số viết như trong đề: "−3/7", "3", "1 800", "2,35"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? F(-v.n, v.d) : v; }
  throw new Error("không đọc được số: " + s);
};
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// làm tròn x đến k chữ số sau dấu phẩy theo quy tắc của sách (chữ số bỏ đi ≥ 5 thì tăng); số ở sát ranh giới làm tròn thì báo lỗi
const lamTron = (x, k) => {
  const p = 10 ** k, t = Math.abs(toNum(x)) * p;
  if (!isR(x)) assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-4, "số ở sát ranh giới làm tròn: " + toNum(x));
  return Math.sign(toNum(x)) * Math.floor(t + 0.5 + 1e-9) / p;
};
const fmtDec = (x, k) => { const v = lamTron(x, k), s = Math.abs(v).toFixed(k).split("."); return (v < 0 ? "−" : "") + thou(s[0]) + (s[1] ? "," + s[1] : ""); };
// số viết kiểu Việt Nam, tối đa 6 chữ số thập phân, bỏ số 0 cuối: 2,5; −3; 1 200
const fmtSo = (x) => { const v = toNum(x); if (isR(x) && x.d !== 1 && fmtDec(v, 6).replace(/0+$/, "").length > 9) return (x.n < 0 ? "−" : "") + Math.abs(x.n) + "/" + x.d;
  return fmtDec(v, 6).replace(/(,\d*?)0+$/, "$1").replace(/,$/, ""); };

/* ---------- bộ đọc biểu thức số thực viết như trong đề ----------
   Phép toán + − · × / và nhân ngầm (2x, 3 · 2ˣ, x√x, 2log₂ x); số mũ viết bằng chữ nhỏ trên dòng (x³, 2ˣ⁺¹, e²ˣ, a⁻³, 3⁽ˣ⁻¹⁾) hoặc sau dấu ^
   (a^(2/3), 5^(√2), 2^(−1,5)); √, ∛, ∜ áp cho số hay nhóm đứng ngay sau; |…|; logₐ với cơ số viết bằng chữ nhỏ dưới dòng (log₂, log₁₀, log₀,₅),
   log (cơ số 10), ln áp cho nhóm trong ngoặc hoặc tích ngay sau (log₂ 8a = log₂(8a)); biến là một chữ cái Latin thường (trừ e) hay chữ
   cái hoa; hằng π, e. Trả về hàm (bảng giá trị của biến → số thực); hàm không xác định thì trả về NaN. */
const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ˣ": "x", "ᵗ": "t", "ⁿ": "n", "ᵃ": "a", "ᵇ": "b",
  "ᵐ": "m", "ᵏ": "k", "⁻": "−", "⁺": "+", "⁽": "(", "⁾": ")", "˙": "·" };
const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
const logB = (b, v) => (b > 0 && b !== 1 && v > 0 ? Math.log(v) / Math.log(b) : NaN);
function bt(src) {
  const s = String(src).replace(/\s+/g, " ").trim().replace(/-/g, "−");
  let i = 0;
  const peek = () => { while (s[i] === " ") i++; return s[i]; };
  const fail = (m) => { throw new Error("không đọc được biểu thức “" + src + "”: " + m + " ở vị trí " + i); };
  const laFn = () => /^(log|ln)/.exec(s.slice(i));
  const batDau = () => { const c = peek(); return c !== undefined && (/[0-9a-zA-Zπ√∛∜(|]/.test(c)); };
  const expr = () => { let v = term(); for (;;) { const c = peek(); if (c === "+") { i++; const a = v, b = term(); v = (E) => a(E) + b(E); } else if (c === "−") { i++; const a = v, b = term(); v = (E) => a(E) - b(E); } else return v; } };
  const term = () => { let v = unary(); for (;;) { const c = peek();
    if (c === "·" || c === "×") { i++; const a = v, b = unary(); v = (E) => a(E) * b(E); }
    else if (c === "/" || c === ":") { i++; const a = v, b = unary(); v = (E) => a(E) / b(E); }
    else if (c !== "|" && batDau()) { const a = v, b = power(); v = (E) => a(E) * b(E); }
    else return v; } };
  const unary = () => { const c = peek(); if (c === "−") { i++; const a = unary(); return (E) => -a(E); } if (c === "+") { i++; return unary(); } return power(); };
  // số mũ: chữ nhỏ trên dòng hoặc ^(…), ^số
  const mu = () => {
    let t = ""; while (s[i] && SUP[s[i]]) t += SUP[s[i++]];
    if (t) return bt(t);
    if (s[i] === "^") { i++; return power(); }
    return null;
  };
  const luyThua = (b, e) => (E) => { const x = b(E), y = e(E); return x < 0 && !Number.isInteger(y) ? NaN : Math.pow(x, y); };
  const power = () => { const b = primary(), e = mu(); return e ? luyThua(b, e) : b; };
  const nhom = () => { const c = peek(); if (c === "(") return power(); let v = power(); while (peek() !== "|" && batDau() && !laFn() && !/[+−]/.test(peek())) { const a = v, b = power(); v = (E) => a(E) * b(E); } return v; };
  const primary = () => {
    const c = peek(), m = /^\d{1,3}(?: \d{3})+(?![\d,])|^\d+(?:,\d+)?/.exec(s.slice(i));
    if (m) { i += m[0].length; const v = +m[0].replace(/ /g, "").replace(",", "."); return () => v; }
    const f = laFn();
    if (f) {
      i += f[1].length;
      if (f[1] === "ln") { const a = nhom(); return (E) => logB(Math.E, a(E)); }
      let b = ""; while (s[i] && (SUB[s[i]] || (s[i] === "," && SUB[s[i + 1]] && b))) { b += SUB[s[i]] || "."; i++; }
      let co; // cơ số: số viết bằng chữ nhỏ dưới dòng, chữ ₐ (biến a), hoặc 10
      if (b) { const v = +b; assert.ok(v > 0 && v !== 1, "cơ số lôgarit lạ: " + b); co = () => v; } else if (s[i] === "ₐ") { i++; co = (E) => E.a; } else co = () => 10;
      const e = mu(); const a = nhom(); const g = (E) => logB(co(E), a(E)); return e ? luyThua(g, e) : g;
    }
    if (c === "π") { i++; return () => Math.PI; }
    if (c === "e" && !/^e[a-z]/.test(s.slice(i))) { i++; return () => Math.E; }
    if (/[a-zA-Z]/.test(c)) { i++; const ten = c; return (E) => { assert.ok(E && E[ten] !== undefined, "biến " + ten + " chưa có giá trị"); return E[ten]; }; }
    if (c === "(") { i++; const v = expr(); if (peek() !== ")") fail("thiếu )"); i++; return v; }
    if (c === "|") { i++; const v = expr(); if (peek() !== "|") fail("thiếu |"); i++; return (E) => Math.abs(v(E)); }
    if (c === "√" || c === "∛" || c === "∜") { i++; const k = { "√": 2, "∛": 3, "∜": 4 }[c], v = power(); return (E) => { const x = v(E); return k === 3 ? Math.cbrt(x) : x < 0 ? NaN : Math.pow(x, 1 / k); }; }
    return fail("kí tự lạ “" + (c || "") + "”");
  };
  const v = expr(); if (peek() !== undefined) fail("thừa “" + s.slice(i) + "”");
  return v;
}
const so1 = (s) => { const v = bt(s)({}); assert.ok(Number.isFinite(v), "biểu thức không ra số: " + s); return v; }; // biểu thức không có biến
const f1 = (s, x = "x") => { const g = bt(s); return (v) => g({ [x]: v }); };                                         // hàm một biến
// hai biểu thức một biến bằng nhau tại các điểm xs (cả hai cùng xác định)
const bangNhau = (f, g, xs) => xs.every((x) => { const a = f(x), b = g(x); return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a)); });
const DUONG = [0.37, 0.8, 1.3, 2.2, 3.7, 5.9, 8.4]; // điểm trên (0; +∞) (khác 1)

/* ---------- phương trình, bất phương trình một ẩn: giải bằng số ----------
   Vế trái, vế phải đọc bằng bt; miền xét [lo; hi] chia 200 000 khoảng; nghiệm là chỗ hiệu hai vế đổi dấu hay bằng 0 (chia đôi đến 1e-12),
   thử lại trong phương trình; điều kiện xác định: cả hai vế là số. */
const SS = { "<": (v) => v < -1e-9, "≤": (v) => v <= 1e-9, ">": (v) => v > 1e-9, "≥": (v) => v >= -1e-9, "=": (v) => Math.abs(v) <= 1e-9 };
const tachPT = (src) => { const m = /^(.+?) (=|<|>|≤|≥) (.+)$/.exec(src.trim()); assert.ok(m, "không đọc được phương trình " + src); return { L: f1(m[1]), op: m[2], R: f1(m[3]) }; };
// hiệu hai vế chia cho tổng độ lớn hai vế: đổi dấu đúng chỗ hiệu đổi dấu, bằng 0 khi hai vế bằng nhau (cả khi hai vế rất nhỏ, như 125ˣ và 25ˣ⁺¹ với x âm)
const hieu = (p) => (x) => { const a = p.L(x), b = p.R(x); return (a - b) / (Math.abs(a) + Math.abs(b) || 1); };
const nghiemSo = (g, lo, hi, N = 200000) => {
  const r = []; let x0 = lo, y0 = g(lo);
  for (let k = 1; k <= N; k++) {
    const x1 = lo + ((hi - lo) * k) / N, y1 = g(x1);
    if (Number.isFinite(y0) && Math.abs(y0) < 1e-12) r.push(x0);
    else if (Number.isFinite(y0) && Number.isFinite(y1) && y0 * y1 < 0) { let a = x0, b = x1; for (let j = 0; j < 100; j++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } r.push((a + b) / 2); }
    x0 = x1; y0 = y1;
  }
  return r.filter((x, i) => !i || Math.abs(x - r[i - 1]) > 1e-7);
};
const nghiemPT = (src, lo = -60, hi = 60) => { const p = tachPT(src), g = hieu(p); return nghiemSo(g, lo, hi).filter((x) => Math.abs(g(x)) < 1e-9); };
// tập hợp số thực viết như trong đề: "(1; 5]", "(−∞; 2) ∪ (3; +∞)", "[log₂ 7; +∞)", "{0; 2}", "ℝ", "∅"; đầu mút đọc bằng bt
const dauMut = (s) => (s === "−∞" ? -Infinity : s === "+∞" ? Infinity : so1(s));
const tap = (s) => {
  s = String(s).replace(/^[SD] = /, "").trim();
  const iv = [], pts = [];
  if (s === "ℝ") iv.push({ a: -Infinity, b: Infinity, ca: false, cb: false });
  else if (s !== "∅") s.split(" ∪ ").forEach((p) => {
    let m = /^\{(.+)\}$/.exec(p);
    if (m) { m[1].split("; ").forEach((x) => pts.push(so1(x))); return; }
    m = /^([[(])(.+); (.+)([\])])$/.exec(p); assert.ok(m, "không đọc được tập " + p);
    iv.push({ a: dauMut(m[2]), b: dauMut(m[3]), ca: m[1] === "[", cb: m[4] === "]" });
  });
  return { iv, pts };
};
const giong = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a));
const thuoc = (T, x) => T.pts.some((p) => giong(p, x)) || T.iv.some((k) => (x > k.a || (k.ca && giong(k.a, x))) && (x < k.b || (k.cb && giong(k.b, x))));
const mocTap = (T) => [...T.iv.flatMap((k) => [k.a, k.b]).filter((x) => Number.isFinite(x)), ...T.pts];
// hàm f (số → đúng/sai) và tập T như nhau: thử tại mọi mốc (của T và moc), điểm giữa hai mốc liền nhau, hai bên ngoài cùng và trên lưới
const thuTap = (f, T, moc = [], lo = -40, hi = 40) => {
  const M = [...mocTap(T), ...moc].sort((a, b) => a - b).filter((x, i, a) => !i || !giong(x, a[i - 1]));
  const thu = [...M, ...M.slice(1).map((x, i) => (x + M[i]) / 2), ...(M.length ? [M[0] - 1, M[M.length - 1] + 1, M[0] - 0.001, M[M.length - 1] + 0.001] : [])];
  for (let k = 0; k <= 4000; k++) thu.push(lo + ((hi - lo) * k) / 4000);
  return thu.every((x) => f(x) === thuoc(T, x));
};
// tập nghiệm của bất phương trình (hay phương trình) src bằng tập trong lựa chọn
const datPT = (src) => { const p = tachPT(src); return (x) => { const a = p.L(x), b = p.R(x); return Number.isFinite(a) && Number.isFinite(b) && SS[p.op](a - b); }; };
const mocPT = (src, lo = -60, hi = 60) => { const p = tachPT(src); return nghiemSo(hieu(p), lo, hi).concat(nghiemSo((x) => (Number.isFinite(p.L(x)) && Number.isFinite(p.R(x)) ? 1 : -1), lo, hi)); };
const dungTap = (src, s, lo, hi) => thuTap(datPT(src), tap(s), mocPT(src, lo, hi), lo, hi);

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
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };

/* ---------- đồ thị trên lưới ô vuông (như tests/toan10-gk2.js) ----------
   Lưới: các đoạn màu line nét 1 cách đều u (px một đơn vị); trục: hai đoạn nét 1,5 nằm trên đường lưới; số ghi trên trục hoành ở
   đúng cột (số âm lệch trái 3 px; khi bị che thì dời 8 px hoặc lên trên trục), số trên trục tung ở đúng hàng (bên trái hoặc bên phải
   trục, có thể dời 9 px); đường cong: polyline màu acc; đường nét đứt: đường gióng; chấm tròn: điểm đánh dấu. Trả về toạ độ toán học. */
const docDoThi = (svg, ten) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1);
  const gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const gy = [...new Set(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b);
  const u = gx[1] - gx[0];
  gx.forEach((x, i) => i && assert.ok(Math.abs(x - gx[i - 1] - u) < 0.15, ten + ": lưới không đều"));
  gy.forEach((y, i) => i && assert.ok(Math.abs(y - gy[i - 1] - u) < 0.15, ten + ": lưới không phải ô vuông"));
  const truc = L.filter((l) => l.w === 1.5 && !l.dash && !l.stroke), ngang = truc.filter((l) => l.a[1] === l.b[1]), doc_ = truc.filter((l) => l.a[0] === l.b[0]);
  assert.ok(ngang.length === 1 && doc_.length === 1, ten + ": cần đúng một trục hoành và một trục tung");
  const X0 = doc_[0].a[0], Y0 = ngang[0].a[1];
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
  const cong = polylines(svg).filter((p) => p.stroke === "acc");
  assert.ok(cong.length >= 1, ten + ": không có đường cong");
  // số ghi trên trục không bị đường cong, đường nét đứt đè
  so.forEach((t) => { const [x0, y0, x1, y1] = hopChu(t), trong = (z) => z[0] > x0 + 0.5 && z[0] < x1 - 0.5 && z[1] > y0 + 0.5 && z[1] < y1 - 0.5;
    cong.forEach((p) => p.p.forEach((q, i) => { if (i) for (let k = 0; k <= 10; k++) assert.ok(!trong([p.p[i - 1][0] + (q[0] - p.p[i - 1][0]) * k / 10, p.p[i - 1][1] + (q[1] - p.p[i - 1][1]) * k / 10]), ten + ": đường cong đè lên số " + t.t); }));
    L.filter((l) => l.dash).forEach((l) => { for (let k = 0; k <= 60; k++) assert.ok(!trong([l.a[0] + (l.b[0] - l.a[0]) * k / 60, l.a[1] + (l.b[1] - l.a[1]) * k / 60]), ten + ": đường nét đứt đè lên số " + t.t); }); });
  return { u, xr, yr, curves: cong.map((p) => p.p.map(toM)), dut: L.filter((l) => l.dash).map((l) => [toM(l.a), toM(l.b)]), dots: circles(svg).filter((c) => c.r <= 4).map((c) => toM(c.c)), tx, ty };
};
// mọi điểm của đường cong thuộc đồ thị hàm số f (sai lệch dưới 0,02 đơn vị) và đồ thị được vẽ đủ trong khung (trên đoạn doan nếu có)
const khopDoThi = (g, f, doan) => {
  const d = 0.15 / g.u; // toạ độ trong hình làm tròn 0,1 px: ở chỗ dốc, so cả hai điểm cách x một chút
  if (!g.curves.every((c) => c.every(([x, y]) => Math.abs(f(x) - y) < 0.02 || (f(x - d) - y) * (f(x + d) - y) <= 0))) return false;
  const [a, b] = doan || g.xr;
  for (let x = a; x <= b + 1e-9; x += 0.05) {
    const y = f(x); if (!Number.isFinite(y) || y < g.yr[0] + 0.05 || y > g.yr[1] - 0.05) continue;
    if (!g.curves.some((c) => c.some((p, i) => i && Math.min(p[0], c[i - 1][0]) - 1e-9 <= x && x <= Math.max(p[0], c[i - 1][0]) + 1e-9))) return false;
  }
  return true;
};
// chấm tròn trên đồ thị đúng các điểm cho trước
const chamDung = (g, ds) => { assert.equal(g.dots.length, ds.length, "số chấm trên đồ thị"); ds.forEach((p) => assert.ok(g.dots.some((q) => Math.abs(q[0] - p[0]) < 0.02 && Math.abs(q[1] - p[1]) < 0.02), "thiếu chấm tại (" + p.join("; ") + ")")); };

/* ---------- toạ độ trong không gian (số thực) ---------- */
const v3 = (A, B) => [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len3 = (a) => Math.sqrt(dot3(a, a));
const R2D = 180 / Math.PI;
const goc2 = (u, v) => Math.acos(Math.min(1, Math.abs(dot3(u, v)) / (len3(u) * len3(v)))) * R2D;                // góc giữa hai đường thẳng (0°–90°)
const gocVec = (u, v) => Math.acos(Math.max(-1, Math.min(1, dot3(u, v) / (len3(u) * len3(v))))) * R2D;            // góc giữa hai vectơ (0°–180°)
const phapTuyen = (A, B, C) => cross3(v3(A, B), v3(A, C));
const gocDM = (u, A, B, C) => Math.asin(Math.min(1, Math.abs(dot3(u, phapTuyen(A, B, C))) / (len3(u) * len3(phapTuyen(A, B, C))))) * R2D; // đường thẳng và mặt phẳng (ABC)
const gocMM = (n1, n2) => goc2(n1, n2);                                                                         // góc giữa hai mặt phẳng
// góc nhị diện [M, AB, N]: góc giữa hai tia vuông góc với AB tại cùng một điểm, nằm trong hai nửa mặt phẳng chứa M, N
const nhiDien = (M, A, B, N) => { const u = v3(A, B), k = (P) => { const w = v3(A, P), t = dot3(w, u) / dot3(u, u); return [w[0] - t * u[0], w[1] - t * u[1], w[2] - t * u[2]]; }; return gocVec(k(M), k(N)); };
const kcDD = (M, A, B) => len3(cross3(v3(A, M), v3(A, B))) / len3(v3(A, B));                                     // điểm M đến đường thẳng AB
const kcDM = (M, A, B, C) => { const n = phapTuyen(A, B, C); return Math.abs(dot3(n, v3(A, M))) / len3(n); };     // điểm M đến mặt phẳng (ABC)
const kcCheo = (A, B, C, D) => { const n = cross3(v3(A, B), v3(C, D)); assert.ok(len3(n) > 1e-9, "hai đường thẳng song song"); return Math.abs(dot3(n, v3(A, C))) / len3(n); }; // AB và CD chéo nhau
const dienTich = (ps) => { let s = [0, 0, 0]; for (let i = 0; i < ps.length; i++) s = s.map((x, k) => x + cross3(ps[i], ps[(i + 1) % ps.length])[k]); return len3(s) / 2; }; // đa giác phẳng
const theTichChop = (S, day) => (dienTich(day) * kcDM(S, day[0], day[1], day[2])) / 3;
const dongPhang = (ps) => ps.slice(3).every((P) => kcDM(P, ps[0], ps[1], ps[2]) < 1e-9);
const vuong = (u, v) => Math.abs(dot3(u, v)) < 1e-9 * Math.max(1, len3(u) * len3(v));
// đường thẳng d (A, u) vuông góc với mặt phẳng (P, Q, R)
const dVuongMP = (u, P, Q, R) => vuong(u, v3(P, Q)) && vuong(u, v3(P, R));
const mpVuong = (A, B, C, D, E, F) => vuong(phapTuyen(A, B, C), phapTuyen(D, E, F));

/* ---------- hình không gian: điểm có nhãn khớp một phép chiếu song song của toạ độ cho trước (sai lệch dưới 0,5 px); cạnh vẽ đủ;
   cạnh khuất (nét đứt) đúng là các cạnh mà cả hai mặt chứa nó đều quay lưng về người xem (hướng về người xem: tích có hướng hai hàng
   của phép chiếu, chọn chiều có thành phần z dương, tức nhìn từ trên xuống); đoạn thêm (đường cao, đường chéo, đoạn tới trung điểm…) nằm
   trên một mặt của khối thì vẽ như mặt đó (mặt thấy: nét liền), đoạn xuyên trong khối vẽ nét đứt (như tests/toan12-tn.js) ---------- */
const diem = (svg, ten) => {
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => {
    const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0];
    assert.ok(p && dist(p.c, t.at) < 30, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm");
    assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c;
  });
  assert.equal(new Set(Object.values(o).map(String)).size, Object.keys(o).length, ten + ": mỗi điểm một nhãn");
  return o;
};
const giai4 = (A, y) => { const n = A[0].length, N = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0))), v = Array.from({ length: n }, (_, i) => A.reduce((s, r, k) => s + r[i] * y[k], 0));
  for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(N[k][i]) > Math.abs(N[p][i])) p = k; [N[i], N[p]] = [N[p], N[i]]; [v[i], v[p]] = [v[p], v[i]]; assert.ok(Math.abs(N[i][i]) > 1e-9, "các điểm không đủ để xác định phép chiếu");
    for (let k = 0; k < n; k++) if (k !== i) { const r = N[k][i] / N[i][i]; for (let j = i; j < n; j++) N[k][j] -= r * N[i][j]; v[k] -= r * v[i]; } }
  return v.map((x, i) => x / N[i][i]); };
// các đoạn vẽ trong hình nối hai điểm có nhãn: { thay: ["A-B"…], khuat: […] }
const canhHinh = (svg, D) => {
  const r = { thay: [], khuat: [] };
  lines(svg).filter((l) => l.w >= 1.5).forEach((l) => {
    const a = Object.keys(D).find((k) => dist(D[k], l.a) < 0.3), b = Object.keys(D).find((k) => dist(D[k], l.b) < 0.3);
    assert.ok(a && b, "đoạn (" + l.a + ") – (" + l.b + ") không nối hai điểm có nhãn");
    (l.dash ? r.khuat : r.thay).push([a, b].sort().join("-"));
  });
  return r;
};
const ten2 = (e) => e.slice().sort().join("-");
const kiemKhoi = (svg, P, faces, edges, them, ten) => {
  const D = diem(svg, ten), ks = Object.keys(P);
  assert.deepEqual(Object.keys(D).sort(), ks.slice().sort(), ten + ": nhãn các điểm");
  const A = ks.map((k) => [1, ...P[k]]), cx = giai4(A, ks.map((k) => D[k][0])), cy = giai4(A, ks.map((k) => D[k][1]));
  const chieu = (v) => [cx[0] + cx[1] * v[0] + cx[2] * v[1] + cx[3] * v[2], cy[0] + cy[1] * v[0] + cy[2] * v[1] + cy[3] * v[2]];
  ks.forEach((k) => assert.ok(dist(chieu(P[k]), D[k]) < 0.5, ten + ": điểm " + k + " không khớp toạ độ"));
  let w = cross3([cx[1], cx[2], cx[3]], [cy[1], cy[2], cy[3]]); if (w[2] < 0) w = w.map((t) => -t);
  const dinh = [...new Set(faces.flat())], tam = [0, 1, 2].map((i) => dinh.reduce((s, k) => s + P[k][i], 0) / dinh.length);
  faces.forEach((f) => assert.ok(dongPhang(f.map((k) => P[k])), ten + ": mặt " + f.join("") + " không phẳng"));
  const thay = faces.map((f) => { let n = phapTuyen(P[f[0]], P[f[1]], P[f[2]]); if (dot3(n, v3(tam, P[f[0]])) < 0) n = n.map((t) => -t); const d = dot3(n, w); assert.ok(Math.abs(d) > 1e-6 * len3(n), ten + ": mặt " + f.join("") + " nhìn nghiêng"); return d > 0; });
  const ke = (f, a, b) => { const i = f.indexOf(a), j = f.indexOf(b); return i >= 0 && j >= 0 && (Math.abs(i - j) === 1 || Math.abs(i - j) === f.length - 1); };
  const khuat = edges.filter(([a, b]) => { const fs = faces.map((f, i) => i).filter((i) => ke(faces[i], a, b)); assert.equal(fs.length, 2, ten + ": cạnh " + a + b); return fs.every((i) => !thay[i]); }).map(ten2);
  const trenMat = (X, f) => kcDM(X, P[f[0]], P[f[1]], P[f[2]]) < 1e-9;
  const themKhuat = them.filter(([a, b]) => { const fs = faces.map((f, i) => i).filter((i) => trenMat(P[a], faces[i]) && trenMat(P[b], faces[i])); return fs.length ? fs.every((i) => !thay[i]) : true; }).map(ten2);
  const ce = canhHinh(svg, D);
  assert.deepEqual([...ce.thay, ...ce.khuat].sort(), [...edges, ...them].map(ten2).sort(), ten + ": các cạnh, đoạn vẽ trong hình");
  assert.deepEqual(ce.khuat.sort(), [...khuat, ...themKhuat].sort(), ten + ": cạnh khuất phải vẽ nét đứt, cạnh thấy vẽ nét liền");
  // phép chiếu không đặt một điểm lên (hay sát) đoạn vẽ không chứa nó trong không gian: hai cạnh chồng lên nhau, cạnh khuất chạy sát cạnh
  // thấy thì hình khó đọc (hình hộp 2 × 4 chiếu với kx = 0,5 làm D rơi đúng phía trên B, cạnh khuất DD′ chồng lên cạnh BB′)
  const kcDoan = (X, U, V) => { const d = [V[0] - U[0], V[1] - U[1]], t = Math.max(0, Math.min(1, ((X[0] - U[0]) * d[0] + (X[1] - U[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)));
    return dist(X, [U[0] + t * d[0], U[1] + t * d[1]]); };
  const tren3 = (X, U, V) => len3(cross3(v3(U, X), v3(U, V))) <= 1e-9 * len3(v3(U, V)) ** 2 && dot3(v3(X, U), v3(X, V)) <= 1e-12;
  ks.forEach((k) => [...edges, ...them].forEach(([a, b]) => { if (k === a || k === b || tren3(P[k], P[a], P[b])) return;
    assert.ok(kcDoan(D[k], D[a], D[b]) > 8, ten + ": điểm " + k + " nằm sát đoạn " + a + b + " trong hình (" + kcDoan(D[k], D[a], D[b]).toFixed(1) + " px): chọn phép chiếu khác"); }));
  return D;
};
// khối thường gặp: mặt và cạnh
const CHOP4 = { f: [["A", "B", "C", "D"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "D"], ["S", "D", "A"]], e: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["S", "A"], ["S", "B"], ["S", "C"], ["S", "D"]] };
const CHOP3 = { f: [["A", "B", "C"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "A"]], e: [["A", "B"], ["B", "C"], ["C", "A"], ["S", "A"], ["S", "B"], ["S", "C"]] };
const HOP8 = { f: [["A", "B", "C", "D"], ["A′", "B′", "C′", "D′"], ["A", "B", "B′", "A′"], ["B", "C", "C′", "B′"], ["C", "D", "D′", "C′"], ["D", "A", "A′", "D′"]],
  e: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A′", "B′"], ["B′", "C′"], ["C′", "D′"], ["D′", "A′"], ["A", "A′"], ["B", "B′"], ["C", "C′"], ["D", "D′"]] };
const LT3 = { f: [["A", "B", "C"], ["A′", "B′", "C′"], ["A", "B", "B′", "A′"], ["B", "C", "C′", "B′"], ["C", "A", "A′", "C′"]],
  e: [["A", "B"], ["B", "C"], ["C", "A"], ["A′", "B′"], ["B′", "C′"], ["C′", "A′"], ["A", "A′"], ["B", "B′"], ["C", "C′"]] };
// toạ độ: hình hộp chữ nhật a × b × c (A ở gốc, AB theo Ox, AD theo Oy, AA′ theo Oz)
const hop = (a, b, c) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], "A′": [0, 0, c], "B′": [a, 0, c], "C′": [a, b, c], "D′": [0, b, c] });
const trung = (A, B) => A.map((x, i) => (x + B[i]) / 2);

/* ---------- lựa chọn, mệnh đề ---------- */
// mọi lựa chọn đúng dạng re; đúng một lựa chọn thoả f
const theo = (q, re, f) => { q.o.forEach((o) => assert.ok(re.test(o), "lựa chọn lạ: " + o)); const m = q.o.filter((o) => f(re.exec(o))); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng, có " + m.length + (m.length ? ": " + m.join(" | ") : "")); return m[0]; };
const gtA = (s) => bt(s)({ a: 1 });                                   // biểu thức có thể có a (đo độ dài theo a)
const theoSo = (q, v) => theo(q, /^(.+)$/, (k) => gan(gtA(k[1].replace(/ cm³$/, "")), v));
const theoGoc = (q, v) => theo(q, /^(\d+)°$/, (k) => Math.abs(+k[1] - v) < 1e-7);
const lay = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m; };
const soD = (q, re) => so1(lay(q, re)[1]);                            // một số (có thể có căn) trong đề
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
// mệnh đề so sánh hai biểu thức: "log₂(xy) = 10", "0,7^(√3) < 0,7^(1,7)"
const menhDe = (s, E = {}) => { const m = /^(.+?) (=|<|>|≤|≥) (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); const d = bt(m[1])(E) - bt(m[3])(E); assert.ok(Number.isFinite(d), "mệnh đề không tính được: " + s); return SS[m[2]](d); };
// hàm số đơn điệu trên (a; b): +1 đồng biến, −1 nghịch biến, 0 không
const donDieu = (f, a, b) => { let t = 0; const N = 2000; for (let k = 0; k < N; k++) { const x0 = a + ((b - a) * k) / N, x1 = a + ((b - a) * (k + 1)) / N, d = f(x1) - f(x0); const s = d > 1e-12 ? 1 : d < -1e-12 ? -1 : 0; if (!s || (t && s !== t)) return 0; t = s; } return t; };
// tập xác định của hàm số f bằng tập trong lựa chọn
const dungTXD = (f, s, lo = -40, hi = 40) => { const ok = (x) => Number.isFinite(f(x)); return thuTap(ok, tap(s), nghiemSo((x) => (ok(x) ? 1 : -1), lo, hi), lo, hi); };
// tập giá trị: mọi y thử được thì f nhận giá trị y khi và chỉ khi y thuộc tập trong lựa chọn (f đơn điệu trên tập xác định (0; +∞) hay ℝ)
const nhanGT = (f, y, lo, hi) => { const g = (x) => f(x) - y, giua = (a, b) => (lo > 0 ? Math.sqrt(a * b) : (a + b) / 2); let a = lo, b = hi; if (!(g(a) * g(b) <= 0)) return false;
  for (let k = 0; k < 400; k++) { const m = giua(a, b); if (g(a) * g(m) <= 0) b = m; else a = m; } return Math.abs(g(giua(a, b))) < 1e-6; }; // tập xác định (0; +∞): chia đôi theo thang lôgarit
const dungTGT = (f, s, lo, hi) => { const T = tap(s); return [-30, -4, -1, -0.3, 0, 0.3, 1, 4, 30].every((y) => nhanGT(f, y, lo, hi) === thuoc(T, y)); };
const demNguyen = (src, lo = -1000, hi = 1000) => { const f = datPT(src); let k = 0; for (let x = lo; x <= hi; x++) if (f(x)) k++; return k; };
const nhoNhat = (f, a, b) => { let v = Math.min(f(a), f(b)); for (let k = 0; k <= 20000; k++) v = Math.min(v, f(a + ((b - a) * k) / 20000)); return v; };
const soNhoNhat = (f) => { for (let n = 0; n < 100000; n++) if (f(n)) return n; throw new Error("không tìm được số tự nhiên"); };

/* ---------- hình học: điểm có tên trong toạ độ P ---------- */
const tenD = (s) => { const t = s.match(/[A-Z]′?/g); assert.ok(t && t.join("") === s.replace(/[()\s]/g, ""), "tên lạ: " + s); return t; };
const dt = (P, s) => { const [a, b] = tenD(s); return v3(P[a], P[b]); };                  // vectơ chỉ phương của đường thẳng AB
const mpP = (P, s) => { const t = tenD(s); const n = phapTuyen(P[t[0]], P[t[1]], P[t[2]]); assert.ok(len3(n) > 1e-9 && dongPhang(t.map((k) => P[k])), "mặt phẳng lạ: " + s); return { M: P[t[0]], n }; };
const songSongV = (u, v) => len3(cross3(u, v)) < 1e-9 * Math.max(1, len3(u) * len3(v));
const vgDM = (P, d, m) => songSongV(dt(P, d), mpP(P, m).n);
const vgDD = (P, d1, d2) => vuong(dt(P, d1), dt(P, d2));
const vgMM = (P, m1, m2) => vuong(mpP(P, m1).n, mpP(P, m2).n);
const doDai = (P, s) => len3(dt(P, s));
const gocBa = (P, s) => { const [x, y, z] = tenD(s); return gocVec(v3(P[y], P[x]), v3(P[y], P[z])); };   // góc XYZ (đỉnh Y)
// mệnh đề vuông góc viết như trong đề: "BD ⊥ (SAC)", "BD ⊥ SO", "SA ⊥ BC"
const menhVG = (P, s) => { let m = /^([A-Z]′?[A-Z]′?) ⊥ \(([A-Z′]+)\)$/.exec(s); if (m) return vgDM(P, m[1], m[2]); m = /^([A-Z]′?[A-Z]′?) ⊥ ([A-Z]′?[A-Z]′?)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); return vgDD(P, m[1], m[2]); };
// hình chiếu vuông góc của điểm X trên mặt phẳng m
const chieuMP = (P, X, m) => { const { M, n } = mpP(P, m), t = dot3(v3(M, X), n) / dot3(n, n); return X.map((x, i) => x - t * n[i]); };
// đường thẳng UV (tên) trùng đường thẳng qua hai điểm X, Y (toạ độ)
const trungDT = (P, s, X, Y) => { const [u, v] = tenD(s); return [P[u], P[v]].every((Z) => len3(cross3(v3(X, Y), v3(X, Z))) < 1e-9); };
const hinhChieuDT = (P, s, m, ten) => { const [a, b] = tenD(s); return trungDT(P, ten, chieuMP(P, P[a], m), chieuMP(P, P[b], m)); };
// toạ độ các hình thường gặp
const chopDay = (day, S) => Object.assign({}, day, { S });
const vuongCanh = (a) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0] });
const chuNhat = (a, b) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0] });
const deuCanh = (a) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a / 2, (a * Math.sqrt(3)) / 2, 0] });
const chopDeu4 = (a, h) => Object.assign(vuongCanh(a), { O: [a / 2, a / 2, 0], S: [a / 2, a / 2, h] });
const lt3 = (day, h) => Object.assign({}, day, { "A′": [...day.A.slice(0, 2), h], "B′": [...day.B.slice(0, 2), h], "C′": [...day.C.slice(0, 2), h] });
const F_LT3 = [["A", "B", "C"], ["A′", "B′", "C′"], ["A", "B", "B′", "A′"], ["B", "C", "C′", "B′"], ["C", "A", "A′", "C′"]];
const theTichLT = (day, h) => dienTich(day) * h;
const R = (x) => Math.round(x * 1e9) / 1e9;

const CHECKS = [
  // Bài 18–19. Luỹ thừa với số mũ thực. Lôgarit
  { has: "a^(3/4) · a^(1/2) bằng", right: (q) => { const f = f1(lay(q, /Biểu thức (.+) bằng$/)[1], "a"); return theo(q, /^(.+)$/, (k) => bangNhau(f, f1(k[1], "a"), DUONG)); } },
  { has: "Giá trị của log₀,₂ 0,04 bằng", right: (q) => theoSo(q, soD(q, /Giá trị của (.+) bằng$/)) },
  { has: "log₂ x = 5 và log₂ y = 2", right: (q) => { const m = lay(q, /log₂ x = (\d+) và log₂ y = (\d+)/), E = { x: 2 ** +m[1], y: 2 ** +m[2] }; return q.o.map((s) => menhDe(s, E)); } },
  { has: "định luật thứ ba của Kepler", right: (q) => { const T = f1(lay(q, /thoả mãn T = (.+)\. Quỹ đạo/)[1], "a"); return T(soD(q, /có a ≈ ([\d,]+)\./)); } },
  { has: "∛(a²) bằng", right: (q) => { const f = f1(lay(q, /a > 0, (.+) bằng$/)[1], "a"); return theo(q, /^(.+)$/, (k) => bangNhau(f, f1(k[1], "a"), DUONG)); } },
  { has: "125^(2/3) − 32^(3/5)", right: (q) => soD(q, /biểu thức (.+)\.$/) },
  { has: "Cho log₂ 5 = m. Khi đó log₂ 200 bằng", right: (q) => { const m = lay(q, /Cho (.+) = m\. Khi đó (.+) bằng$/), E = { m: so1(m[1]) }; return theo(q, /^(.+)$/, (k) => gan(bt(k[1])(E), so1(m[2]))); } },
  { has: "tỉ lệ với m^(3/4)", right: (q) => { const f = f1("m^(3/4)", "m"), m = lay(q, /nặng (\d+) kg cần năng lượng mỗi ngày gấp bao nhiêu lần một con cùng loài nặng (\d+) kg/); return f(+m[1]) / f(+m[2]); } },
  { has: "Rút gọn biểu thức a^(5/6) : a^(1/3)", right: (q) => { const f = f1(lay(q, /biểu thức (.+) \(với a > 0\) ta được$/)[1], "a"); return theo(q, /^(.+)$/, (k) => bangNhau(f, f1(k[1], "a"), DUONG)); } },
  { has: "logₐ(a⁴ · ∜a) bằng", right: (q) => { const f = f1(lay(q, /khác 1, (.+) bằng$/)[1], "a"); return theo(q, /^(.+)$/, (k) => bangNhau(f, () => so1(k[1]), [0.4, 2.5, 7, 13])); } },
  { has: "log₂ 64 · log₃ 9", right: (q) => soD(q, /biểu thức (.+)\.$/) },
  { has: "thoả mãn 3^α = 20 là", right: (q) => { const m = lay(q, /thoả mãn (\d+)\^α = (\d+) là/); return theo(q, /^α = (.+)$/, (k) => gan(Math.pow(+m[1], so1(k[1])), +m[2])); } },
  { has: "So sánh các luỹ thừa với số mũ thực", right: (q) => theo(q, /^(.+)$/, (k) => menhDe(k[1])) },
  { has: "viết được dưới dạng aᵏ", right: (q) => { const f = f1(lay(q, /dương, biểu thức (.+) viết được/)[1], "a"), k = Math.log(f(2)) / Math.log(2); assert.ok(bangNhau(f, (a) => Math.pow(a, k), DUONG)); return F(Math.round(k * 6), 6); } },
  { has: "số 2^2027 có bao nhiêu chữ số", right: (q) => { const n = +lay(q, /số 2\^(\d+) có/)[1]; return Math.floor(n * Math.log10(2)) + 1; } },
  { has: "số bóng bán dẫn trên một con chip tăng gấp đôi", right: (q) => f1(lay(q, /gấp (2\^\(t\/2\)) lần/)[1], "t")(soD(q, /Sau (\d+) năm, số bóng/)) },
  // Bài 20. Hàm số mũ và hàm số lôgarit
  { has: "Trong bốn hàm số mũ dưới đây, hàm số nào đồng biến trên ℝ?", right: (q) => theo(q, /^y = (.+)$/, (k) => donDieu(f1(k[1]), -6, 6) === 1) },
  { has: "Hình vẽ là đồ thị của hàm số y = logₐ x", hinh: true, right: (q) => { const g = doc(q, docDoThi, "hình"), a = 3;
    assert.ok(khopDoThi(g, (x) => logB(a, x)) && !khopDoThi(g, (x) => logB(2, x)) && !khopDoThi(g, (x) => logB(4, x)), "đồ thị là của y = log₃ x"); chamDung(g, [[1, 0], [3, 1], [9, 2]]);
    return q.o.map((s) => { let m; if ((m = /^Hàm số (đồng|nghịch) biến trên khoảng \(0; \+∞\)$/.exec(s))) return donDieu((x) => logB(a, x), 0.01, 50) === (m[1] === "đồng" ? 1 : -1);
      if ((m = /^Đồ thị của hàm số đi qua điểm \((.+); (.+)\)$/.exec(s))) return gan(logB(a, so1(m[1])), so1(m[2])); return menhDe(s, { a }); }); } },
  { has: "diện tích bèo phủ tăng thêm", right: (q) => { const r = soD(q, /tăng thêm (\d+)% sau mỗi ngày/) / 100, n = soD(q, /Sau (\d+) ngày/); return Math.pow(1 + r, n); } },
  { has: "Tập xác định của hàm số y = log₄(3x − 6) là", right: (q) => { const f = f1(lay(q, /hàm số y = (.+) là$/)[1]); return theo(q, /^(.+)$/, (k) => dungTXD(f, k[1])); } },
  { has: "Hình vẽ là đồ thị của hàm số nào dưới đây?", hinh: true, right: (q) => { const g = doc(q, docDoThi, "hình"); chamDung(g, [[-1, 4], [0, 1]]); return theo(q, /^y = (.+)$/, (k) => khopDoThi(g, f1(k[1]))); } },
  { has: "lượng thuốc còn trong máu của một bệnh nhân", right: (q) => f1(lay(q, /C\(t\) = (.+) \(mg\)/)[1], "t")(soD(q, /Sau (\d+) giờ, trong máu/)) },
  { has: "Tập giá trị của hàm số y = log₇ x là", right: (q) => { const f = f1(lay(q, /hàm số y = (.+) là$/)[1]); return theo(q, /^(.+)$/, (k) => dungTGT(f, k[1], 1e-200, 1e200)); } },
  { has: "Đồ thị của hàm số y = log₅ x đi qua điểm nào", right: (q) => { const f = f1(lay(q, /hàm số y = (.+) đi qua/)[1]); return theo(q, /^\((.+); (.+)\)$/, (k) => { const y = f(so1(k[1])); return Number.isFinite(y) && gan(y, so1(k[2])); }); } },
  { has: "Tập xác định của hàm số y = ln(x² − 7x + 10) là", right: (q) => { const f = f1(lay(q, /hàm số y = (.+) là$/)[1]); return theo(q, /^(.+)$/, (k) => dungTXD(f, k[1])); } },
  { has: "giá trị nhỏ nhất mà hàm số y = log₀,₅ x đạt được", right: (q) => { const m = lay(q, /^Trên đoạn \[(.+); (.+)\], giá trị nhỏ nhất mà hàm số y = (.+) đạt được/), f = f1(m[3]); return R(nhoNhat(f, so1(m[1]), so1(m[2]))); } },
  { has: "V(t) = 400 · 3^(t/6)", right: (q) => { const V = f1(lay(q, /V\(t\) = (.+)\. Mỗi ý/)[1], "t"), so_ = (s) => +s.replace(/ /g, "");
    return q.o.map((s) => { let m; if ((m = /^Lúc vừa đăng, video có ([\d ]+) lượt xem$/.exec(s))) return gan(V(0), so_(m[1]));
      if ((m = /^Sau (\d+) giờ, video có ([\d ]+) lượt xem$/.exec(s))) return gan(V(+m[1]), so_(m[2]));
      m = /^Cứ sau mỗi giờ, số lượt xem tăng gấp (\d+) lần$/.exec(s); assert.ok(m, "ý lạ: " + s); return gan(V(1) / V(0), +m[1]); }); } },
  { has: "thuốc trừ sâu còn tồn dư", right: (q) => f1(lay(q, /m\(t\) = (.+) \(miligam\)/)[1], "t")(soD(q, /Sau (\d+) ngày, trong mẫu đất/)) },
  // Bài 21. Phương trình, bất phương trình mũ và lôgarit
  ...["5ˣ⁺¹ = 1/125", "log₃(x − 2) = 2", "125ˣ = 25ˣ⁺¹"].map((pt) => ({ has: "phương trình " + pt + " là", right: (q) => { const r = nghiemPT(pt); assert.equal(r.length, 1, "phương trình cần đúng một nghiệm"); return theo(q, /^x = (.+)$/, (k) => gan(r[0], so1(k[1]))); } })),
  { has: "Phương trình log₅ x = −2 có nghiệm là", right: (q) => { const r = nghiemPT(lay(q, /Phương trình (.+) có nghiệm là$/)[1]); assert.equal(r.length, 1); return theo(q, /^x = (.+)$/, (k) => gan(r[0], so1(k[1]))); } },
  ...[["Tập nghiệm của bất phương trình log₀,₅(x − 1) ≥ −2 là", /bất phương trình (.+) là$/], ["Tập nghiệm của phương trình log₂(x² − 2x) = 3 là", /phương trình (.+) là$/],
    ["Tập nghiệm của bất phương trình 5ˣ > 125 là", /bất phương trình (.+) là$/], ["Bất phương trình log₂(3x − 1) < 3 có tập nghiệm là", /^Bất phương trình (.+) có tập nghiệm là$/]]
    .map(([has, re]) => ({ has, right: (q) => { const src = lay(q, re)[1]; return theo(q, /^(.+)$/, (k) => dungTap(src, k[1])); } })),
  ...["Bất phương trình 2^(x² − 3x) ≤ 16 có bao nhiêu nghiệm nguyên?", "Bất phương trình log(x − 3) < 1 có bao nhiêu nghiệm nguyên?"]
    .map((has) => ({ has, right: (q) => { const src = lay(q, /^Bất phương trình (.+) có bao nhiêu nghiệm nguyên\?$/)[1], d = demNguyen(src); assert.ok(d < 200 && demNguyen(src, -5000, 5000) === d); return d; } })),
  { has: "Chị Hoa gửi 150 triệu đồng", essay: (q) => { const P = soD(q, /gửi (\d+) triệu đồng/), r = soD(q, /lãi suất ([\d,]+)% một năm/) / 100, M = soD(q, /vượt (\d+) triệu đồng/), T = (n) => P * Math.pow(1 + r, n);
    const n = soNhoNhat((k) => T(k) > M), q_ = fmtDec(1 + r, 3), L = Math.log(M / P) / Math.log(1 + r);
    assert.ok(T(n - 1) <= M && L > n - 1 && L < n);
    essayCheck(q, ["T(n) = " + P + " · " + q_ + "ⁿ", "T(3) = " + P + " · " + q_ + "³ ≈ " + fmtDec(T(3), 1), "n > log₁,₀₆₅(22/15) ≈ " + fmtDec(L, 2), "sau ít nhất " + n + " năm"],
      ["T(6) ≈ " + fmtDec(T(6), 1), "T(7) ≈ " + fmtDec(T(7), 1), "Đáp số: a) T(n) = " + P + " · " + q_ + "ⁿ, T(3) ≈ " + fmtDec(T(3), 1) + " triệu đồng; b) sau ít nhất " + n + " năm."]);
    assert.ok(gan(M / P, 22 / 15), "tỉ số 22/15 trong lời giải"); } },
  { has: "Cho bất phương trình (1/3)ˣ⁻¹ > 9", right: (q) => { const src = lay(q, /Cho bất phương trình (.+)\. Mỗi ý/)[1], f = datPT(src);
    return q.o.map((s) => { let m; if ((m = /^Bất phương trình tương đương với (.+)$/.exec(s))) { const g = datPT(m[1]); return [-7, -3, -1.5, -1.01, -0.99, -0.5, 0, 1, 2.5, 6].every((x) => g(x) === f(x)); }
      if ((m = /^Bất phương trình nhận x = (.+) làm nghiệm$/.exec(s))) return f(so1(m[1]));
      if ((m = /^Tập nghiệm của bất phương trình là (.+)$/.exec(s))) return dungTap(src, m[1]);
      m = /^Bất phương trình có đúng ba nghiệm nguyên âm$/.exec(s); assert.ok(m, "ý lạ: " + s); return demNguyen(src, -1000, -1) === 3; }); } },
  { has: "nồng độ bụi mịn trong phòng giảm", right: (q) => { const r = soD(q, /giảm (\d+)% sau mỗi giờ/) / 100, C0 = soD(q, /nồng độ bụi mịn là (\d+) µg/), C1 = soD(q, /xuống dưới (\d+) µg/); return soNhoNhat((n) => C0 * Math.pow(1 - r, n) < C1); } },
  { has: "Cho phương trình ln(x² − 3) = ln(2x)", right: (q) => { const src = lay(q, /Cho phương trình (.+)\. Mỗi ý/)[1], p = tachPT(src), r = nghiemPT(src, 0.001, 60), ok = (x) => Number.isFinite(p.L(x)) && Number.isFinite(p.R(x));
    assert.deepEqual(nghiemPT(src).map((x) => Math.round(x * 1e6) / 1e6), r.map((x) => Math.round(x * 1e6) / 1e6), "nghiệm âm không thoả mãn điều kiện");
    return q.o.map((s) => { let m; if ((m = /^Phương trình xác định khi và chỉ khi x > (.+)$/.exec(s))) return thuTap(ok, tap("(" + m[1] + "; +∞)"), nghiemSo((x) => (ok(x) ? 1 : -1), -40, 40));
      if ((m = /^Phương trình nhận x = (.+) làm nghiệm$/.exec(s))) { const x = so1(m[1]); return ok(x) && Math.abs(p.L(x) - p.R(x)) < 1e-9; }
      if (/^Phương trình có hai nghiệm phân biệt$/.test(s)) return r.length === 2;
      m = /^Nghiệm của phương trình lớn hơn (\d+)$/.exec(s); assert.ok(m, "ý lạ: " + s); return r.length > 0 && r.every((x) => x > +m[1]); }); } },
  { has: "biết một tin đồn sau t giờ", right: (q) => { const N = f1(lay(q, /N\(t\) = (.+)\. Sau bao nhiêu/)[1], "t"), r = nghiemSo((t) => N(t) - soD(q, /thì có ([\d ]+) học sinh/), 0, 100); assert.equal(r.length, 1); return R(r[0]); } },
  { has: "dung lượng tối đa của một viên pin giảm", right: (q) => { const r = soD(q, /giảm ([\d,]+)% so với/) / 100, p = soD(q, /còn dưới (\d+)% dung lượng/) / 100; return soNhoNhat((n) => Math.pow(1 - r, n) < p); } },
];

// Chương VII: mỗi câu dựng toạ độ của hình từ số liệu trong đề (độ dài theo a thì lấy a = 1), hình vẽ đọc lại bằng kiemKhoi
const HOP_E = HOP8.e, HOP_F = HOP8.f;
CHECKS.push(
  // Bài 22–23. Hai đường thẳng vuông góc. Đường thẳng vuông góc với mặt phẳng
  { has: "có đáy ABC là tam giác vuông tại C (hình vẽ). Đường thẳng BC vuông góc với mặt phẳng nào", right: (q) => { const P = lt3({ C: [0, 0, 0], A: [3.2, 0, 0], B: [0, 2.6, 0] }, 3);
    doc(q, kiemKhoi, P, F_LT3, LT3.e, [], "hình"); return theo(q, /^\(([A-Z′]+)\)$/, (k) => vgDM(P, "BC", k[1])); } },
  { has: "Hai cột đèn được dựng trên một sân phẳng", right: (q) => { // hai cột vuông góc với mặt sân z = 0 tại hai điểm khác nhau
    const A = [0, 0, 0], B = [0, 0, 1], C = [3, 1, 0], D = [3, 1, 1], u = v3(A, B), v = v3(C, D), dongPh = Math.abs(dot3(cross3(u, v), v3(A, C))) < 1e-9;
    const qh = songSongV(u, v) ? "song song" : !dongPh ? "chéo nhau" : vuong(u, v) ? "cắt nhau và vuông góc" : "cắt nhau";
    return theo(q, /^(.+)$/, (k) => k[1] === qh); } },
  { has: "đáy ABCD là hình thoi tâm O với góc ABC = 120°", right: (q) => { const s = Math.sqrt(3), P = { A: [0, 0, 0], B: [1.5 * s, -1.5, 0], C: [3 * s, 0, 0], D: [1.5 * s, 1.5, 0], O: [1.5 * s, 0, 0], S: [0, 0, 3.4] };
    assert.ok(Math.abs(gocBa(P, "ABC") - soD(q, /góc ABC = (\d+)°/)) < 1e-9 && gan(doDai(P, "AB"), doDai(P, "AD")), "đáy là hình thoi có góc ABC đúng như đề");
    doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [["A", "C"], ["B", "D"], ["S", "O"]], "hình"); return q.o.map((x) => menhVG(P, x)); } },
  { has: "Cho hình hộp chữ nhật ABCD.A′B′C′D′ (hình vẽ). Đường thẳng nào dưới đây vuông góc với mặt phẳng (ADD′A′)?", right: (q) => { const P = hop(4, 2.5, 2.6);
    doc(q, kiemKhoi, P, HOP_F, HOP_E, [], "hình"); return theo(q, /^([A-Z]′?[A-Z]′?)$/, (k) => vgDM(P, k[1], "ADD′A′")); } },
  { has: "Cho hình chóp S.ABC có SA ⊥ (ABC) và tam giác ABC đều. Khẳng định", right: (q) => { const P = chopDay(deuCanh(2), [0, 0, 2.3]); return theo(q, /^(.+)$/, (k) => menhVG(P, k[1])); } },
  { has: "Cho tứ diện ABCD có AB = CD = 6", right: (q) => { const m = lay(q, /AB = CD = (\d+)\. .*MN = (\d+)\. Tính/), a = +m[1], mn = so1(m[2]);
    // MN = (DC + ... )/2: vectơ MN = (CD − AB)/2 (M, N trung điểm BC, AD), nên AB · CD = (a² + a² − 4MN²)/2
    const tich = (2 * a * a - 4 * mn * mn) / 2; return Math.acos(Math.abs(tich) / (a * a)) * R2D; } },
  { has: "Góc giữa hai đường thẳng A′D′ và BC′ bằng", right: (q) => { const P = hop(3, 3, 3); doc(q, kiemKhoi, P, HOP_F, HOP_E, [["B", "C′"]], "hình"); return theoGoc(q, goc2(dt(P, "A′D′"), dt(P, "BC′"))); } },
  { has: "Tứ diện ABCD có cạnh AB vuông góc với cả AC và AD", right: (q) => { const P = { A: [0, 0, 0], B: [0, 0, 2], C: [2, 0, 0], D: [0.8, 1.7, 0] }; assert.ok(vgDD(P, "AB", "AC") && vgDD(P, "AB", "AD")); return theo(q, /^(.+)$/, (k) => menhVG(P, k[1])); } },
  { has: "cạnh bên AA′ vuông góc với đường thẳng nào dưới đây?", right: (q) => { const P = lt3(deuCanh(2), 2.5); return theo(q, /^([A-Z]′?[A-Z]′?)$/, (k) => vgDD(P, "AA′", k[1])); } },
  { has: "Trên mặt sân có một vạch sơn thẳng không đi qua chân cột", right: (q) => { const O = [0, 0, 0], u = [0, 0, 1], A = [2, 1, 0], v = [1, 3, 0]; // cột qua O thẳng đứng, vạch sơn qua A nằm trên mặt sân
    const cat = Math.abs(dot3(cross3(u, v), v3(O, A))) < 1e-9 && !songSongV(u, v);
    assert.ok(!cat && !songSongV(u, v), "cột và vạch sơn chéo nhau");
    return theo(q, /^(.+)$/, (k) => { const m = /^(\d+)°$/.exec(k[1]); if (m) return Math.abs(goc2(u, v) - +m[1]) < 1e-9; assert.equal(k[1], "Phụ thuộc vào vị trí của vạch sơn"); return false; }); } },
  { has: "AB = 2, AD = 2√3 và AA′ = 4. Tính số đo góc giữa hai đường thẳng BD và A′D′", right: (q) => { const m = lay(q, /AB = (.+), AD = (.+) và AA′ = (.+)\. Tính/), P = hop(so1(m[1]), so1(m[2]), so1(m[3])); return R(goc2(dt(P, "BD"), dt(P, "A′D′"))); } },
  { has: "Gọi M là trung điểm của SB. Khẳng định nào dưới đây đúng?", right: (q) => { const a = soD(q, /hình vuông cạnh (\d+),/), P = chopDay(vuongCanh(a), [0, 0, soD(q, /SA = (\d+)\. Gọi/)]); P.M = trung(P.S, P.B); return theo(q, /^(.+)$/, (k) => menhVG(P, k[1])); } },
  // Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng
  { has: "hai góc A, B vuông và SA ⊥ (ABCD) (hình vẽ). Hình chiếu vuông góc của đường thẳng SC", right: (q) => { const P = { A: [0, 0, 0], B: [3, 0, 0], C: [3, 1.6, 0], D: [0, 3.4, 0], S: [0, 0, 3.2] };
    doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [], "hình"); return theo(q, /^([A-Z]{2})$/, (k) => hinhChieuDT(P, "SC", "ABCD", k[1])); } },
  { has: "Đường thẳng SB tạo với mặt phẳng (ABC) một góc bao nhiêu độ?", right: (q) => { const P = chopDay(deuCanh(soD(q, /tam giác đều cạnh (\d+)\./)), [0, 0, soD(q, /cạnh bên SA = (.+) vuông góc/)]); return R(gocDM(dt(P, "SB"), P.A, P.B, P.C)); } },
  { has: "Một sợi dây đèn được căng thẳng từ một góc trần nhà", right: (q) => { const m = lay(q, /sàn nhà là hình chữ nhật dài (\d+) m, rộng (\d+) m; trần nhà cao ([\d,]+) m/), P = hop(...m.slice(1).map(so1)); return gocDM(v3(P["A′"], P.C), P.A, P.B, P.C); } },
  { has: "Gọi φ là góc giữa đường thẳng SD và mặt phẳng (ABCD)", right: (q) => { const P = chopDay(chuNhat(3.6, 2.4), [0, 0, 3]); doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [], "hình");
    return theo(q, /^φ = góc ([A-Z]{3})$/, (k) => Math.abs(gocBa(P, k[1]) - gocDM(dt(P, "SD"), P.A, P.B, P.C)) < 1e-9); } },
  { has: "AB = 2, AD = 4 và AA′ = 2√5 (hình vẽ)", right: (q) => { const m = lay(q, /AB = (.+), AD = (.+) và AA′ = (.+) \(hình vẽ\)/), P = hop(...m.slice(1).map(so1)); doc(q, kiemKhoi, P, HOP_F, HOP_E, [["A", "C"], ["A′", "C"]], "hình");
    const phi = gocDM(dt(P, "A′C"), P.A, P.B, P.C);
    return q.o.map((s) => { let k; if ((k = /^Hình chiếu vuông góc của (.+) trên mặt phẳng \((.+)\) là (.+)$/.exec(s))) return hinhChieuDT(P, k[1], k[2], k[3]);
      if ((k = /^([A-Z]′?[A-Z]′?) = (.+)$/.exec(s))) return gan(doDai(P, k[1]), so1(k[2]));
      if ((k = /^Góc giữa A′C và mặt phẳng \(ABCD\) bằng (\d+)°$/.exec(s))) return Math.abs(phi - +k[1]) < 1e-9;
      k = /^Góc giữa A′C và mặt phẳng \(ABCD\) bằng góc ([A-Z′]+)$/.exec(s); assert.ok(k, "ý lạ: " + s); return Math.abs(phi - gocBa(P, k[1])) < 1e-9; }); } },
  { has: "Phần mái của một ki-ốt bán hàng", right: (q) => { const P = chopDeu4(soD(q, /hình vuông cạnh (\d+) m/), soD(q, /cao hơn mặt phẳng đáy mái ([\d,]+) m/)); return gocDM(dt(P, "SA"), P.A, P.B, P.C); } },
  { has: "Chiếu vuông góc đường thẳng BD′ lên mặt phẳng (ABCD)", right: (q) => { const P = hop(1, 1, 1); return theo(q, /^([A-Z]{2})$/, (k) => hinhChieuDT(P, "BD′", "ABCD", k[1])); } },
  { has: "Đường thẳng A′B tạo với mặt phẳng đáy (ABC) góc nào dưới đây?", right: (q) => { const P = lt3({ A: [0, 0, 0], B: [3, 0.4, 0], C: [1, 2, 0] }, 2.2); return theo(q, /^Góc ([A-Z′]+)$/, (k) => Math.abs(gocBa(P, k[1]) - gocDM(dt(P, "A′B"), P.A, P.B, P.C)) < 1e-9); } },
  { has: "SA = 2a. Đường thẳng SC tạo với mặt đáy một góc bằng", right: (q) => { const P = chopDay(chuNhat(gtA(lay(q, /AB = (a),/)[1]), gtA(lay(q, /AD = (a√3);/)[1])), [0, 0, gtA(lay(q, /SA = (2a)\./)[1])]);
    return theoGoc(q, gocDM(dt(P, "SC"), P.A, P.B, P.C)); } },
  { has: "Tính góc tạo bởi đường thẳng SB và mặt phẳng (SAC)", right: (q) => { const P = { A: [0, 0, 0], B: [soD(q, /AB = (\d+),/), 0, 0], C: [0, soD(q, /AC = (\d+)\./), 0], S: [0, 0, soD(q, /SA = (\d+) và/)] }; return gocDM(dt(P, "SB"), P.S, P.A, P.C); } },
  { has: "Một con đường thẳng trên sườn đồi tạo với chân đồi một góc", right: (q) => { // chân đồi là trục Ox, mặt phẳng nằm ngang là Oxy, sườn đồi chứa Ox
    const a = soD(q, /tạo với mặt phẳng nằm ngang một góc (\d+)°/) / R2D, b = soD(q, /tạo với chân đồi một góc (\d+)°/) / R2D, O = [0, 0, 0], X = [1, 0, 0];
    const doc_ = [0, Math.cos(a), Math.sin(a)], u = [Math.cos(b), Math.sin(b) * doc_[1], Math.sin(b) * doc_[2]]; // con đường nằm trên sườn đồi
    assert.ok(Math.abs(nhiDien([0, 1, 0], O, X, doc_) - a * R2D) < 1e-9 && Math.abs(goc2(u, X) - b * R2D) < 1e-9 && Math.abs(dot3(u, cross3(X, doc_))) < 1e-12, "sườn đồi nghiêng đúng góc, con đường nằm trên sườn đồi");
    return gocDM(u, O, X, [0, 1, 0]); } },
  { has: "Một bạn thả diều bằng sợi dây căng thẳng", right: (q) => { const L = soD(q, /dài (\d+) m\./), t = soD(q, /cách mặt đất ([\d,]+) m/), d = soD(q, /ở độ cao ([\d,]+) m/); const X = Math.sqrt(L * L - (d - t) ** 2);
    return gocDM(v3([0, 0, t], [X, 0, d]), [0, 0, 0], [1, 0, 0], [0, 1, 0]); } },
  // Bài 25. Hai mặt phẳng vuông góc
  { has: "đáy ABCD là hình vuông và SA ⊥ (ABCD). Mặt phẳng nào dưới đây vuông góc với mặt phẳng (ABCD)?", right: (q) => { const P = chopDay(vuongCanh(3), [0, 0, 3.5]); return theo(q, /^\(([A-Z]+)\)$/, (k) => vgMM(P, k[1], "ABCD")); } },
  { has: "Góc nhị diện [S, BC, A] có số đo bằng bao nhiêu độ", right: (q) => { const P = chopDay(chuNhat(soD(q, /AB = (\d+),/), soD(q, /BC = (\d+), cạnh bên/)), [0, 0, soD(q, /cạnh bên SA = (\d+) và/)]); return nhiDien(P.S, P.B, P.C, P.A); } },
  { has: "Một chiếc máy tính xách tay đang mở trên mặt bàn", right: (q) => { const a = soD(q, /Bàn phím sâu (\d+) cm/), b = soD(q, /màn hình cao (\d+) cm/), c = soD(q, /bàn phím (\d+) cm\. Tính/);
    return Math.acos((a * a + b * b - c * c) / (2 * a * b)) * R2D; } },
  { has: "Cho hình lăng trụ đứng ABC.A′B′C′. Mặt phẳng nào dưới đây vuông góc với mặt phẳng (ABC)?", right: (q) => { const P = lt3({ A: [0, 0, 0], B: [3, 0.4, 0], C: [1, 2, 0] }, 2.2); return theo(q, /^\(([A-Z′]+)\)$/, (k) => vgMM(P, k[1], "ABC")); } },
  { has: "đường cao SO = √3; gọi M là trung điểm của BC (hình vẽ)", right: (q) => { const P = chopDeu4(soD(q, /hình vuông ABCD cạnh (\d+) tâm O/), soD(q, /đường cao SO = (.+); gọi/)); P.M = trung(P.B, P.C);
    doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [["S", "O"], ["O", "M"], ["S", "M"]], "hình"); const nd = nhiDien(P.S, P.B, P.C, P.A);
    return q.o.map((s) => { let k; if ((k = /^Đường thẳng ([A-Z]{2}) vuông góc với mặt phẳng \(([A-Z]+)\)$/.exec(s))) return vgDM(P, k[1], k[2]);
      if ((k = /^Góc ([A-Z]{3}) là góc phẳng của góc nhị diện \[S, BC, A\]$/.exec(s))) { const [x, y, z] = tenD(k[1]); return y === "M" && vgDD(P, x + y, "BC") && vgDD(P, z + y, "BC") && Math.abs(gocBa(P, k[1]) - nd) < 1e-9; }
      if ((k = /^([A-Z]{2}) = (.+)$/.exec(s))) return gan(doDai(P, k[1]), so1(k[2]));
      k = /^Số đo của góc nhị diện \[S, BC, A\] bằng (\d+)°$/.exec(s); assert.ok(k, "ý lạ: " + s); return Math.abs(nd - +k[1]) < 1e-9; }); } },
  { has: "Một tấm pin năng lượng mặt trời phẳng", right: (q) => Math.asin(soD(q, /cao hơn mặt đất ([\d,]+) m/) / soD(q, /là ([\d,]+) m\. Tính/)) * R2D },
  { has: "Số đo của góc nhị diện [B, AA′, C] bằng", right: (q) => { const P = hop(1, 1, 1); return theoGoc(q, nhiDien(P.B, P.A, P["A′"], P.C)); } },
  { has: "Cho tứ diện ABCD có hai mặt phẳng (ABC) và (ABD) cùng vuông góc với mặt phẳng (BCD)", right: (q) => { // thử ba tứ diện; khẳng định đúng phải đúng ở cả ba, khẳng định sai phải sai ở cả ba
    const mau = [[[3, 0, 0], [1, 2.4, 0], 2.2], [[2.5, 1, 0], [-1, 3, 0], 3.1], [[4, -1, 0], [2, 2, 0], 1.6]].map(([C, D, h]) => ({ B: [0, 0, 0], C, D, A: [0, 0, h] }));
    mau.forEach((P) => assert.ok(vgMM(P, "ABC", "BCD") && vgMM(P, "ABD", "BCD"), "(ABC), (ABD) cùng vuông góc với (BCD)"));
    const dung_ = (s) => { const m = /^\(([A-Z]+)\) ⊥ \(([A-Z]+)\)$/.exec(s), v = mau.map((P) => (m ? vgMM(P, m[1], m[2]) : menhVG(P, s))); assert.ok(v.every((x) => x === v[0]), "khẳng định đúng sai tuỳ hình: " + s); return v[0]; };
    return theo(q, /^(.+)$/, (k) => dung_(k[1])); } },
  { has: "đáy ABC là tam giác đều cạnh 2, SA ⊥ (ABC) và SA = 1. Số đo của góc nhị diện [S, BC, A] bằng", right: (q) => { const P = chopDay(deuCanh(soD(q, /cạnh (\d+),/)), [0, 0, soD(q, /SA = (\d+)\. Số đo/)]); return theoGoc(q, nhiDien(P.S, P.B, P.C, P.A)); } },
  { has: "Tính số đo góc giữa hai mặt phẳng (A′BC) và (ABC)", right: (q) => { const P = lt3(deuCanh(soD(q, /tam giác đều cạnh (\d+)/)), soD(q, /AA′ = (\d+)\./)); return gocMM(mpP(P, "A′BC").n, mpP(P, "ABC").n); } },
  { has: "được gấp theo đường chéo AC rồi mở ra một phần", right: (q) => { const a = soD(q, /cạnh (\d+) cm/), d = soD(q, /B và D bằng (\d+) cm/), r = (a * Math.SQRT2) / 2;
    // B, D cách đều AC một khoảng r; góc nhị diện [B, AC, D] là góc BOD
    const O = [0, 0, 0], A = [0, 0, -r], C = [0, 0, r], t = Math.acos((2 * r * r - d * d) / (2 * r * r)), B = [r, 0, 0], D = [r * Math.cos(t), r * Math.sin(t), 0];
    assert.ok(gan(len3(v3(B, D)), d) && gan(len3(v3(A, B)), a)); return R(nhiDien(B, A, C, D)); } },
  { has: "Một tấm bạt che nắng phẳng hình chữ nhật", right: (q) => { const h1 = soD(q, /ở độ cao (\d+) m, mép/), h2 = soD(q, /buộc ngang ở độ cao (\d+) m, hai mép/), d = soD(q, /cách nhau (\d+) m/);
    const P = { A: [0, 0, h1], B: [0, 1, h1], C: [d, 0, h2] }; return gocMM(phapTuyen(P.A, P.B, P.C), [0, 0, 1]); } },
  // Bài 26. Khoảng cách
  { has: "Khoảng cách từ điểm C đến mặt phẳng (SAD) bằng", right: (q) => { const P = chopDay(vuongCanh(soD(q, /hình vuông cạnh (\d+); cạnh bên/)), [0, 0, soD(q, /cạnh bên SA = (\d+) và vuông góc với mặt đáy\./)]); return theoSo(q, kcDM(P.C, P.S, P.A, P.D)); } },
  { has: "đường cao SO = 4. Khoảng cách từ O đến mặt phẳng (SCD) bằng bao nhiêu?", right: (q) => { const P = chopDeu4(soD(q, /hình vuông cạnh (\d+), tâm O/), soD(q, /đường cao SO = (\d+)\./)); return R(kcDM(P.O, P.S, P.C, P.D)); } },
  { has: "Một quả bóng bay lơ lửng", right: (q) => { const M = [soD(q, /tường thứ nhất ([\d,]+) m/), soD(q, /tường thứ hai ([\d,]+) m/), soD(q, /cách sàn nhà ([\d,]+) m/)]; // tường 1: x = 0, tường 2: y = 0, sàn: z = 0
    return kcDD(M, [0, 0, 0], [1, 0, 0]); } },
  { has: "Khoảng cách giữa hai đường thẳng BB′ và AD bằng", right: (q) => { const a = soD(q, /cạnh bằng (\d+)/), P = hop(a, a, a); doc(q, kiemKhoi, P, HOP_F, HOP_E, [], "hình"); return theoSo(q, kcCheo(P.B, P["B′"], P.A, P.D)); } },
  { has: "Khoảng cách từ B đến mặt phẳng (SAC) bằng", right: (q) => { const P = chopDay(vuongCanh(soD(q, /hình vuông cạnh (\d+),/)), [0, 0, soD(q, /SA = (\d+)\. Khoảng/)]); return theoSo(q, kcDM(P.B, P.S, P.A, P.C)); } },
  { has: "Gọi H là hình chiếu vuông góc của A trên SC (hình vẽ)", essay: (q) => { // đáy hình thang vuông tại A, B: A gốc, AB theo Ox, AD theo Oy
    const m = lay(q, /góc A và góc B vuông, AB = BC = (\d+), AD = (\d+); SA ⊥ \(ABCD\) và SA = (.+)\. Gọi H/), a = +m[1], P = { A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, +m[2], 0], S: [0, 0, so1(m[3])] };
    const t = dot3(v3(P.S, P.A), v3(P.S, P.C)) / dot3(v3(P.S, P.C), v3(P.S, P.C)); P.H = P.S.map((x, i) => x + t * v3(P.S, P.C)[i]);
    assert.ok(Math.abs(gocBa(P, "DAB") - 90) < 1e-9 && Math.abs(gocBa(P, "ABC") - 90) < 1e-9 && songSongV(dt(P, "AD"), dt(P, "BC")), "đáy là hình thang vuông tại A và B, AD ∥ BC");
    doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [["A", "C"], ["A", "H"]], "hình");
    const d = kcDM(P.A, P.S, P.C, P.D); assert.ok(vgDD(P, "CD", "AC") && vgDM(P, "CD", "SAC") && vgDM(P, "AH", "SCD") && gan(d, doDai(P, "AH")));
    assert.ok(gan(doDai(P, "AC"), 2 * Math.SQRT2) && gan(doDai(P, "CD"), 2 * Math.SQRT2) && gan(doDai(P, "SC"), 4) && gan(d, 2), "số trong thang chấm");
    essayCheck(q, ["AC = √(AB² + BC²) = 2√2", "CD = √(CM² + MD²) = 2√2", "AC² + CD² = 8 + 8 = AD² nên CD ⊥ AC", "CD ⊥ (SAC)", "AH ⊥ (SCD)", "SC = √(SA² + AC²) = 4", "AH = SA · AC/SC = 8/4", "AH = " + fmtSo(d)],
      ["SC = √(8 + 8) = 4", "AH = SA · AC/SC = 8/4 = " + fmtSo(d), "Đáp số: b) " + fmtSo(d) + "."]); } },
  { has: "có AA′ = 7. Khoảng cách giữa hai mặt phẳng (ABC) và (A′B′C′) bằng", right: (q) => { const P = lt3({ A: [0, 0, 0], B: [2, 0.5, 0], C: [0.6, 1.8, 0] }, soD(q, /AA′ = (\d+)\./)); return theoSo(q, kcDM(P.A, P["A′"], P["B′"], P["C′"])); } },
  { has: "Khoảng cách từ điểm A đến mặt phẳng (BCC′B′) bằng", right: (q) => { const m = lay(q, /vuông tại B với AB = (\d+), BC = (\d+) và cạnh bên AA′ = (\d+)\. Khoảng/), P = lt3({ B: [0, 0, 0], A: [+m[1], 0, 0], C: [0, +m[2], 0] }, +m[3]);
    return theoSo(q, kcDM(P.A, P.B, P.C, P["C′"])); } },
  { has: "Tính khoảng cách giữa hai đường thẳng AA′ và BD", right: (q) => { const a = soD(q, /cạnh bằng (\d+)\./), P = hop(a, a, a); return kcCheo(P.A, P["A′"], P.B, P.D); } },
  { has: "Khoảng cách từ S đến đường thẳng BC bằng", right: (q) => { const P = { A: [0, 0, 0], B: [soD(q, /AB = (.+)\. Khoảng/), 0, 0], S: [0, 0, soD(q, /SA = (\d+);/)] }; P.C = [P.B[0], 4, 0]; return theoSo(q, kcDD(P.S, P.B, P.C)); } },
  { has: "nối thanh AC′ (đường chéo của khối lập phương) với thanh BB′", right: (q) => { const a = soD(q, /cạnh ([\d,]+) m/), P = hop(a, a, a); return kcCheo(P.A, P["C′"], P.B, P["B′"]); } },
  { has: "Hai đường dây điện được căng thẳng, nằm ngang", right: (q) => { const h1 = soD(q, /dây thứ nhất ở độ cao ([\d,]+) m/), h2 = soD(q, /dây thứ hai ở độ cao ([\d,]+) m/); return R(kcCheo([0, 0, h1], [1, 0, h1], [3, -2, h2], [3, 5, h2])); } },
  // Bài 27. Thể tích
  { has: "Một khối chóp có diện tích đáy bằng 21 cm²", right: (q) => (soD(q, /diện tích đáy bằng (\d+) cm²/) * soD(q, /chiều cao bằng (\d+) cm/)) / 3 },
  { has: "đường thẳng SC hợp với mặt phẳng (ABCD) góc 40° (hình vẽ)", right: (q) => { const a = soD(q, /hình vuông cạnh (\d+),/), g = soD(q, /góc (\d+)° \(hình vẽ\)/), SA = a * Math.SQRT2 * Math.tan(g / R2D);
    const P = chopDay(vuongCanh(a), [0, 0, SA]); assert.ok(Math.abs(gocDM(dt(P, "SC"), P.A, P.B, P.C) - g) < 1e-9);
    doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [["A", "C"]], "hình"); assert.ok(/<path d="M [^"]+ A /.test(q.svg), "hình có cung đánh dấu góc SCA"); return theTichChop(P.S, [P.A, P.B, P.C, P.D]); } },
  { has: "Khối lăng trụ đứng có chiều cao 8 cm, đáy là tam giác ABC vuông tại A", right: (q) => { const m = lay(q, /chiều cao (\d+) cm, .*AB = (\d+) cm, AC = (\d+) cm/); return theoSo(q, theTichLT([[0, 0, 0], [+m[2], 0, 0], [0, +m[3], 0]], +m[1])); } },
  { has: "Chân đế của một cột cờ được đổ bằng bê tông", right: (q) => { const a = soD(q, /đáy lớn là hình vuông cạnh ([\d,]+) m/), b = soD(q, /đáy nhỏ là hình vuông cạnh ([\d,]+) m/), h = soD(q, /chiều cao ([\d,]+) m/);
    // khối chóp cụt = khối chóp lớn − khối chóp nhỏ (đồng dạng tỉ số b/a)
    const H = (h * a) / (a - b); return R((a * a * H - b * b * (H - h)) / 3); } },
  { has: "Khối chóp tứ giác đều có cạnh đáy bằng 6 và chiều cao bằng 4", right: (q) => { const P = chopDeu4(soD(q, /cạnh đáy bằng (\d+)/), soD(q, /chiều cao bằng (\d+) có/)); return theoSo(q, theTichChop(P.S, [P.A, P.B, P.C, P.D])); } },
  { has: "khối lăng trụ tam giác đều có cạnh đáy bằng 2 và chiều cao bằng 5√3", right: (q) => { const d = deuCanh(soD(q, /cạnh đáy bằng (\d+)/)); return R(theTichLT([d.A, d.B, d.C], soD(q, /chiều cao bằng (.+)\.$/))); } },
  { has: "Một khối chóp cụt đều cao 6 cm, đáy lớn có diện tích", right: (q) => { const S1 = soD(q, /đáy lớn có diện tích (\d+) cm²/), S2 = soD(q, /đáy nhỏ có diện tích (\d+) cm²/), h = soD(q, /chóp cụt đều cao (\d+) cm/);
    const a = Math.sqrt(S1), b = Math.sqrt(S2), H = (h * a) / (a - b); return theoSo(q, (S1 * H - S2 * (H - h)) / 3); } },
  { has: "đường chéo A′B của mặt bên dài 2√7", right: (q) => { const d = deuCanh(soD(q, /tam giác đều cạnh (\d+)/)), c = soD(q, /dài (.+)\. Tính/), h = Math.sqrt(c * c - d.B[0] ** 2);
    const P = lt3(d, h); assert.ok(gan(doDai(P, "A′B"), c)); return R(theTichLT([d.A, d.B, d.C], h)); } },
  { has: "O cách mặt phẳng (SCD) một khoảng bằng √3. Tính thể tích", right: (q) => { const a = soD(q, /cạnh đáy bằng (\d+),/), k = soD(q, /khoảng bằng (√3)\. Tính/), om = a / 2, h = 1 / Math.sqrt(1 / (k * k) - 1 / (om * om));
    const P = chopDeu4(a, h); assert.ok(gan(kcDM(P.O, P.S, P.C, P.D), k)); return theTichChop(P.S, [P.A, P.B, P.C, P.D]); } },
  { has: "cắt bỏ một góc của khối gỗ bằng một nhát cắt phẳng", right: (q) => { const a = soD(q, /cạnh (\d+) cm/), P = hop(a, a, a); return R(a ** 3 - theTichChop(P.A, [P.B, P.D, P["A′"]])); } },
);

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài) ---------- */
let n = 0;
const dung = new Set();
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), cs_ = CHECKS.filter((c) => q.q.includes(c.has)), dai = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.svg) assert.ok(c.hinh || /\(hình vẽ\)|như hình vẽ|trong hình vẽ|hình bên/.test(q.q), "câu có hình phải nhắc tới hình");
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
        assert.ok(Math.abs(a - toNum(want)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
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
assert.deepEqual(BANKS.filter((b) => b.file === "11-toan.js" && /^toan11-gk2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì II nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => hinh.filter((q) => re.test(q.svg)).length;
  assert.ok(loai(/<title>Đồ thị của hàm số mũ/) >= 1 && loai(/<title>Đồ thị của hàm số lôgarit/) >= 1 && loai(/<title>Hình chóp/) >= 3 && loai(/<title>Hình lăng trụ|<title>Hình hộp|<title>Hình lập phương/) >= 2
    && hinh.some((q) => /stroke-dasharray/.test(q.svg) && /<title>Hình/.test(q.svg)) && loai(/<path d="M [^"]+ A /) >= 1, "thiếu loại hình: đồ thị hàm số mũ, lôgarit, hình chóp, lăng trụ (hình hộp), nét khuất, cung đánh dấu góc"); }

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.deepEqual(CHU_DE, ["Luỹ thừa với số mũ thực. Lôgarit", "Hàm số mũ và hàm số lôgarit", "Phương trình, bất phương trình mũ và lôgarit",
  "Hai đường thẳng vuông góc. Đường thẳng vuông góc với mặt phẳng", "Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng", "Hai mặt phẳng vuông góc", "Khoảng cách", "Thể tích"], "8 chủ đề theo tên Bài 18–27");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHU_DE.slice(0, 3)), nhomCD(CHU_DE.slice(3))], [11, 14], "Chương VI 11 câu, Chương VII 14 câu");
CHU_DE.forEach((t) => assert.ok(("chu-de:11:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận, phần câu riêng ít nhất gấp đôi ma trận; ô không rút (0) không có câu
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => { const k = mine.filter((q) => q.topic === t && q.lv === l).length;
  assert.ok(v[l - 1] ? k >= 2 * v[l - 1] : k === 0, "câu riêng ở ô (" + t + ", mức " + l + "): " + k + " câu, ô rút " + v[l - 1]); }));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// khối 11 chưa có kho nào khác: chủ đề nào cũng có ít nhất 10 câu chấm tự động ngay trong kho này (Quy định chung, ý “Chủ đề đủ câu”)
CHU_DE.forEach((t) => { const k = BANKS.filter((b) => b.grade === 11 && b.subject === "Toán").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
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
CHU_DE.forEach((t) => { const tb = Quiz.topicBank(BANKS.filter((b) => b.grade === 11 && b.subject === "Toán"), t, { grade: 11, subject: "Toán" }); assert.ok(tb && tb.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/11-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "11-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
// đáp án không trùng đáp án câu cùng chủ đề (đề “Ôn chủ đề” rút chung)
{ const kq = (q) => (q.type === "mc" ? "mc:" + gocChu(q.o[0]) : q.type === "num" ? "num:" + toNum(typeof q.ans === "number" ? q.ans : fr(q.ans)) + (q.unit || "") : null);
  CHU_DE.forEach((t) => { const ds = pool.questions.filter((q) => q.topic === t && kq(q)).map((q) => kq(q)); const lap = ds.filter((k, i) => ds.indexOf(k) !== i);
    assert.deepEqual(lap, [], "đáp án trùng câu cùng chủ đề “" + t + "”"); }); }

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-gk2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một hoặc hai
   câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm
   cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm
   ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:^](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan11-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = []) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^\d{1,3}°$/.test(a)) so_.push(val(a.replace("°", "")));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*(?:,\d+)?/g) || []).forEach((x) => (/,/.test(x) ? kq.push(x) : so_.push(val(x))));
    else if (q.type === "num") them_(typeof q.ans === "number" ? fmtDec(q.ans, Math.round(q.ans * 100) % 10 ? 2 : Math.round(q.ans * 10) % 10 ? 1 : 0) : q.ans); else if (q.type === "mc") them_(q.o[0]);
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
// đã xem (Phiên N11-gk2-toan)
const DA_XEM = [
  // “B′C′” nằm trong tên lăng trụ “ABC.A′B′C′”, mặt phẳng “(A′B′C′)”, “(AB′C′)”: không cho biết AA′ vuông góc với đường nào
  "own#30 lộ đáp án own#25: B′C′", "own#38 lộ đáp án own#25: B′C′", "own#41 lộ đáp án own#25: B′C′", "own#42 lộ đáp án own#25: B′C′", "own#50 lộ đáp án own#25: B′C′",
  "de1#12 lộ đáp án own#25: B′C′", "de2#18 lộ đáp án own#25: B′C′",
  // (ACC′A′) ở lời giải câu khối lập phương là mặt phẳng song song với BB′, hình khác với lăng trụ vuông tại C của de1#12
  "own#45 lộ đáp án de1#12: (ACC′A′)",
  // “song song” ở các câu về hai mặt phẳng song song, mép bạt song song với mặt đất, đường thẳng song song với mặt phẳng:
  // không cho biết vị trí của hai cột đèn
  "own#34 lộ đáp án de1#13: song song", "own#40 lộ đáp án de1#13: song song", "own#41 lộ đáp án de1#13: song song",
  "own#45 lộ đáp án de1#13: song song", "de1#12 lộ đáp án de1#13: song song",
  // (SAC) ở phương án sai, ở câu góc, khoảng cách tới (SAC), ở câu tự luận CD ⊥ (SAC) của hình chóp đáy hình thang (Phiên RS11): không nói
  // (SAC) vuông góc với (ABCD)
  "own#28 lộ đáp án de1#18: (SAC)", "own#32 lộ đáp án de1#18: (SAC)", "de2#22 lộ đáp án de1#18: (SAC)", "de2#23 lộ đáp án de1#18: (SAC)",
  // (ABB′A′) là phương án sai của de1#12 (đường thẳng BC vuông góc với mặt phẳng nào)
  "de1#12 lộ đáp án de2#18: (ABB′A′)",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(DA_XEM.filter((s_) => !chuLo.includes(s_)), [], "DA_XEM có dòng không còn bị báo: bỏ dòng đó");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Tập giá trị của hàm số y = log₇ x là"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("dung lượng tối đa của một viên pin giảm"), gia(khac, "Tổng cộng bằng 558.")]), ["558"]);
  assert.deepEqual(thuLo([tim("thuốc trừ sâu còn tồn dư"), gia(khac, "Khi đó m = 12,4.")]), ["12,4"]);
  assert.deepEqual(thuLo([tim("dung lượng tối đa của một viên pin giảm"), gia(khac, "Có 558 lần, x = 558x + 1.")]), []); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với hình cố ý vẽ sai ---------- */
{
  const t = (s, E, v) => assert.ok(Math.abs(bt(s)(E || {}) - v) < 1e-9 * Math.max(1, Math.abs(v)), "bộ đọc biểu thức: " + s);
  t("log₂ 32 + log₃(1/9)", {}, 3); t("a^(2/3) · a^(1/6)", { a: 5 }, Math.pow(5, 5 / 6)); t("∜(a³)", { a: 7 }, Math.pow(7, 0.75)); t("2ˣ⁺¹", { x: 3 }, 16); t("e²ˣ", { x: 0.5 }, Math.E);
  t("log₀,₅(x − 1)", { x: 5 }, -2); t("log 0,001", {}, -3); t("ln(e⁵)", {}, 5); t("2log₂ x", { x: 8 }, 6); t("log₂ 8a", { a: 4 }, 5); t("logₐ(a⁴ · ∜a)", { a: 3 }, 4.25); t("a^(5/6) : a^(1/3)", { a: 4 }, 2);
  t("3⁽ˣ⁻¹⁾", { x: 3 }, 9); t("a√6/3", { a: 3 }, Math.sqrt(6)); t("125^(2/3) − 32^(3/5)", {}, 17);
  assert.deepEqual(nghiemPT("log₃(x² − 2x) = 1").map((x) => Math.round(x * 1e9) / 1e9), [-1, 3]);
  assert.ok(dungTap("log₀,₅(x − 1) ≥ −2", "(1; 5]") && !dungTap("log₀,₅(x − 1) ≥ −2", "[1; 5]") && !dungTap("log₀,₅(x − 1) ≥ −2", "(1; 5)") && dungTap("3ˣ > 7", "(log₃ 7; +∞)"));
  assert.ok(dungTXD(f1("ln(x² − 7x + 10)"), "(−∞; 2) ∪ (5; +∞)") && !dungTXD(f1("ln(x² − 7x + 10)"), "(−∞; 2] ∪ [5; +∞)"));
  assert.equal(demNguyen("2^(x² − 3x) ≤ 16"), 6);
  assert.ok(Math.abs(nhiDien([1, 0, 0], [0, 0, 0], [0, 0, 1], [0, 1, 0]) - 90) < 1e-9 && Math.abs(kcCheo([0, 0, 0], [1, 0, 0], [0, 0, 2], [0, 1, 2]) - 2) < 1e-9);
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const gL = docDoThi(tim("Hình vẽ là đồ thị của hàm số y = logₐ x").svg, "thử"); assert.ok(khopDoThi(gL, (x) => logB(3, x)) && !khopDoThi(gL, (x) => logB(2.8, x)));
  const qK = tim("Góc giữa hai đường thẳng A′D′ và BC′ bằng"), P = hop(3, 3, 3), cu = qK.svg.match(/<line [^>]*stroke-dasharray="5 4"\/>/)[0];
  assert.throws(() => kiemKhoi(qK.svg.replace(cu, cu.replace(' stroke-width="1.5" stroke-dasharray="5 4"', ' stroke-width="2"')), P, HOP8.f, HOP8.e, [["B", "C′"]], "thử"), /cạnh khuất/);
  assert.throws(() => kiemKhoi(qK.svg.replace(/(<circle cx=")([\d.]+)/, (m, a, x) => a + (+x + 6)), P, HOP8.f, HOP8.e, [["B", "C′"]], "thử"), /không khớp|nhãn|đoạn/);
  assert.throws(() => kiemKhoi(qK.svg, Object.assign(hop(3, 3, 3), { "C′": [3, 3.6, 3] }), HOP8.f, HOP8.e, [["B", "C′"]], "thử"), /không khớp|không phẳng/);
  { // hình hộp 2 × 4 × 2√5 chiếu xiên với kx = 0,5: D rơi đúng phía trên B, cạnh khuất DD′ chồng lên cạnh BB′; kiểm tra phải báo
    const Pb = hop(2, 4, 2 * Math.sqrt(5)), X = (p) => [40 + 34 * (p[0] + 0.5 * p[1]), 230 - 34 * (p[2] + 0.36 * p[1])], kh = (a, b) => a === "D" || b === "D";
    const svgB = '<svg viewBox="0 0 230 260">' + HOP8.e.map(([a, b]) => { const [x1, y1] = X(Pb[a]), [x2, y2] = X(Pb[b]);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${kh(a, b) ? 1.5 : 2}"${kh(a, b) ? ' stroke-dasharray="5 4"' : ""}/>`; }).join("")
      + Object.keys(Pb).map((k) => { const [x, y] = X(Pb[k]); return `<circle cx="${x}" cy="${y}" r="2.5" fill="ink" stroke="none"/><text x="${x + 6}" y="${y - 6}" font-weight="700">${k}</text>`; }).join("") + "</svg>";
    assert.throws(() => kiemKhoi(svgB, Pb, HOP8.f, HOP8.e, [], "thử"), /nằm sát đoạn BB′/);
  }
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/toan10-gk2.js)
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
const TU_CHUNG = [...CHU_DE, "luỹ thừa với số mũ thực", "lôgarit", "hàm số mũ", "hàm số lôgarit", "phương trình mũ", "phương trình lôgarit", "bất phương trình mũ",
  "bất phương trình lôgarit", "hai đường thẳng vuông góc", "đường thẳng vuông góc với mặt phẳng", "phép chiếu vuông góc", "góc giữa đường thẳng và mặt phẳng",
  "hai mặt phẳng vuông góc", "mỗi ý sau đúng hay sai", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng phần mười", "làm tròn kết quả đến hàng đơn vị",
  "trình bày lời giải", "khẳng định nào dưới đây đúng", "khẳng định nào dưới đây là đúng", "khẳng định nào sau đây đúng", "mệnh đề nào dưới đây đúng",
  // tên gọi, thuật ngữ của Bài 18–27 và cách hỏi chung của môn
  "với a là số thực dương tuỳ ý", "là số thực dương tuỳ ý", "với a là số thực dương", "tập xác định của hàm số", "tập giá trị của hàm số", "tập nghiệm của bất phương trình",
  "tập nghiệm của phương trình", "nghiệm của phương trình", "số nghiệm nguyên của bất phương trình", "đồng biến trên khoảng", "nghịch biến trên khoảng", "đồng biến trên",
  "nghịch biến trên", "có đồ thị như hình vẽ", "đồ thị của hàm số", "đi qua điểm", "lôgarit thập phân", "lôgarit tự nhiên", "lãi kép", "lãi suất", "theo hình thức lãi kép",
  "số tiền lãi được nhập vào vốn", "góc giữa hai đường thẳng", "góc giữa hai mặt phẳng", "góc nhị diện", "góc phẳng nhị diện", "số đo của góc nhị diện", "vuông góc với mặt phẳng",
  "vuông góc với mặt đáy", "vuông góc với đáy", "khoảng cách từ điểm", "khoảng cách giữa hai đường thẳng", "khoảng cách giữa hai mặt phẳng", "là hình chiếu vuông góc của",
  "hình chiếu vuông góc của", "đường vuông góc chung", "hình chóp s abcd có đáy abcd là", "hình chóp s abcd có đáy là", "hình chóp s abc có", "hình chóp tứ giác đều s abcd",
  "hình chóp tam giác đều s abc", "hình chóp cụt đều", "hình lập phương abcd a b c d", "hình hộp chữ nhật abcd a b c d", "hình lăng trụ đứng abc a b c", "hình lăng trụ đứng",
  "đáy abc là tam giác vuông tại", "đáy abcd là hình vuông", "đáy abcd là hình chữ nhật", "tam giác abc vuông tại", "tam giác abc đều", "là tâm của đáy", "là trung điểm của",
  "vuông góc với hai đường thẳng cắt nhau", "thể tích của khối chóp", "thể tích của khối lăng trụ", "thể tích khối chóp", "thể tích khối lăng trụ", "thể tích của khối chóp cụt đều",
  "diện tích đáy", "chiều cao", "đơn vị: độ", "đơn vị: m³", "đơn vị: cm³", "tính số đo góc giữa", "tính số đo của góc nhị diện", "số đo của góc nhị diện",
  "đường thẳng nào dưới đây", "mặt phẳng nào dưới đây", "tính giá trị của biểu thức", "cạnh đáy bằng", "là tam giác đều cạnh", "khoảng cách từ", "và mặt phẳng (abcd)",
  "và mặt phẳng (abc)", "bất phương trình tương đương với", "phương trình tương đương với", "là đoạn vuông góc chung", "khoảng cách cần tìm bằng", "góc cần tìm là góc",
  "là đường chéo của", "tạo với mặt phẳng", "tạo với mặt đáy", "vuông tại a có tan", "hai đường chéo của hình vuông", "là hình chiếu của", "là góc phẳng của góc nhị diện", "hình lăng trụ tam giác đều abc a b c"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-11-tap-2/.test(f)), "OnUp-Book có Toán 11 tập hai");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  // biểu thức sau “y =”, “f(x) =”, “N(t) =”, … và vế trái của phương trình, bất phương trình mũ, lôgarit không là của ví dụ, bài tập trong
  // sách Toán 11 tập hai (dò trong chữ OCR đã bỏ khoảng trắng; chữ nhỏ trên, dưới dòng khớp một kí tự bất kì hoặc không có vì chữ OCR hay
  // đọc sai số mũ, cơ số)
  const toan = SACH.filter((f) => /toan-11/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|");
  const NHO = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ˣᵗⁿ₀₁₂₃₄₅₆₇₈₉";
  const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => (NHO.includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
  const hamSach = new Set();
  kho.forEach((q) => chu(q).forEach((s) => {
    for (const m of s.matchAll(/(?:y|f\(x\)|g\(x\)|[A-Z]\(t\)|[A-Z]\(n\)) = ([^.,;:|?]+?)(?=[.,;:|?]| trên| có| với| và| là| khi| bằng| đạt| đồng| nghịch| \(|$)/g)) {
      const e = m[1].trim(); if (/\d/.test(e) && e.replace(/\s+/g, "").length >= 5 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); }
    for (const m of s.matchAll(/((?:log|ln|\d|\()[^.,;:?]*?[ˣᵗ⁽^(][^.,;:?]*? (?:=|<|>|≤|≥) [^.,;:?]+?)(?=[.,;:?]| là| có| \(|$)/g)) {
      const e = m[1].trim(); if (/[ˣlog]/.test(e) && e.replace(/\s+/g, "").length >= 7 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); }
  }));
  assert.deepEqual([...hamSach], [], "biểu thức, phương trình trùng của ví dụ, bài tập trong sách Toán 11");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng
   đề bài câu của 10-toan.js, 12-toan.js (lời giao việc; cả các đề thi thử tốt nghiệp có câu lớp 11) ---------- */
{
  const ngoai = (b) => !(b.file === "11-toan.js" && /^toan11-gk2-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan10_12 = BANKS.filter((b) => b.file === "10-toan.js" || b.file === "12-toan.js").flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(gan10_12, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 10-toan.js, 12-toan.js");
  // đề bài các câu trong kho không có chuỗi 6 từ nào trùng nhau (Rút ra N10-gk2-van: mỗi câu một cách hỏi)
  const cung = pool.questions.map((q) => ({ id: ten.get(q.q), s: " " + khongDau(q.q) + " " }));
  const lap = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => cung.filter((o) => o.id !== ten.get(q.q) && o.s.includes(" " + c + " ")).map((o) => [ten.get(q.q), o.id].sort().join(" ~ ") + ": " + c))))];
  assert.deepEqual(lap, [], "đề bài hai câu trong kho có chuỗi 6 từ trùng nhau");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề; trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
