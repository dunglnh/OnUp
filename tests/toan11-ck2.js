// Tính lại đáp án ngân hàng Toán 11 cuối năm (data/banks/11-toan.js): hai đề cố định toan11-ck2-de1, toan11-ck2-de2 và các câu riêng
// của đề ngẫu nhiên toan11-ck2-ngau-nhien (Phiên N11-ck2-toan; Toán 11 tập hai, Bài 18–33, trọng tâm Bài 28–33). Theo mẫu
// tests/toan11-gk2.js (bộ đọc biểu thức, phương trình mũ và lôgarit, đồ thị trên lưới, hình không gian chép từ đó; bộ đọc biểu thức
// thêm sin, cos, tan, cot) và tests/toan10-ck2.js (phần ôn mang tám chữ chủ đề của kho giữa kì II, so với câu cùng chủ đề của kho đó).
// Mỗi câu khớp đúng một mục kiểm tra (theo chữ has trong đề bài), mục đó đọc số liệu, biểu thức trong đề rồi tính lại đáp án:
// trắc nghiệm o[0] (đúng một lựa chọn đúng), đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm,
// đáp số gợi ý. Chương VIII: xác suất là phân số chính xác trên không gian mẫu liệt kê bằng code (tích Descartes; hai việc độc lập có
// xác suất cho trước thì không gian mẫu có trọng số), biến cố hợp, giao, đối là hàm trên kết quả, hai biến cố độc lập kiểm bằng
// P(AB) = P(A) · P(B), xung khắc bằng không có kết quả chung; cụm chữ mô tả biến cố trong lựa chọn đọc qua bảng nghĩa ghi trong script.
// Chương IX: đạo hàm cấp một, cấp hai tính bằng sai phân trung tâm có ngoại suy Richardson, so với biểu thức trong lựa chọn tại nhiều
// điểm; số tính được đưa về phân số mẫu nhỏ để so đúng với đáp án; tiếp tuyến, vận tốc, gia tốc, cường độ, tốc độ thay đổi tính lại.
// Hình: sơ đồ Venn (mỗi miền một số), sơ đồ hình cây có xác suất trên nhánh (cộng lại bằng 1), đồ thị có cát tuyến và tiếp tuyến (đọc
// hệ số góc, điểm đi qua), hình chóp, tứ diện (kiemKhoi). Cuối cùng: ma trận (14 chủ đề: tám chủ đề ôn của kho giữa kì II, sáu chủ đề
// theo tên Bài 28–33), câu riêng phần ôn đúng một ma trận, chủ đề trọng tâm đủ 10 câu chấm tự động ngay trong kho này, rút thử, đề “Ôn
// chủ đề”, đúng/sai 4 ý không lặp kiểu Đ/S, độ dài đáp án, nhãn chủ đề, dò lộ đáp án (cả với câu cùng chủ đề của kho giữa kì II), đề bài
// không gần trùng câu của 9-toan.js, 10-toan.js, 12-toan.js, kho giữa kì II, có ../OnUp-Book thì so với chữ OCR của mọi cuốn (không chuỗi
// 8 từ nào trùng; hàm số sau “y =”, “f(x) =”, “s(t) =”… không là của ví dụ, bài tập trong sách Toán 11) và với câu của mọi kho khác.
// Chạy: node tests/toan11-ck2.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan11-ck2-ngau-nhien", GK2 = "toan11-gk2-ngau-nhien";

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
  "ᵐ": "m", "ᵏ": "k", "ᵈ": "d", "⁻": "−", "⁺": "+", "⁽": "(", "⁾": ")", "˙": "·" };
const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
const logB = (b, v) => (b > 0 && b !== 1 && v > 0 ? Math.log(v) / Math.log(b) : NaN);
const LG = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: (v) => 1 / Math.tan(v) };
function bt(src) {
  const s = String(src).replace(/\s+/g, " ").trim().replace(/-/g, "−");
  let i = 0;
  const peek = () => { while (s[i] === " ") i++; return s[i]; };
  const fail = (m) => { throw new Error("không đọc được biểu thức “" + src + "”: " + m + " ở vị trí " + i); };
  const laFn = () => /^(log|ln|sin|cos|tan|cot)/.exec(s.slice(i));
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
      if (LG[f[1]]) { const e = mu(), a = nhom(), g = (E) => LG[f[1]](a(E)); return e ? luyThua(g, e) : g; } // sin, cos, tan, cot (sin²x: luỹ thừa của sin x)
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
  return { u, xr, yr, toM, curves: cong.map((p) => p.p.map(toM)), dut: L.filter((l) => l.dash).map((l) => [toM(l.a), toM(l.b)]), dots: circles(svg).filter((c) => c.r <= 4).map((c) => toM(c.c)), tx, ty };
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
/* ---------- xác suất: phân số chính xác, không gian mẫu liệt kê bằng code ---------- */
const cong = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const tru = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
const nhan = (a, b) => F(a.n * b.n, a.d * b.d);
const chia = (a, b) => F(a.n * b.d, a.d * b.n);
const bang = (a, b) => a.n === b.n && a.d === b.d;
const MOT = F(1), KHONG = F(0);
const ps = (s) => fr(String(s));                                         // "0,35" → 7/20
const tich = (...ds) => ds.reduce((acc, d) => acc.flatMap((a) => d.map((x) => a.concat([x]))), [[]]); // tích Descartes
const khoang = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const xsE = (om, E) => F(om.filter(E).length, om.length);              // xác suất cổ điển trên không gian mẫu liệt kê
const giao = (E, G) => (o) => E(o) && G(o), hop2 = (E, G) => (o) => E(o) || G(o), doi = (E) => (o) => !E(o);
// hai biến cố độc lập theo nghĩa P(AB) = P(A) · P(B) trên không gian mẫu đồng khả năng
const docLap = (om, E, G) => bang(xsE(om, giao(E, G)), nhan(xsE(om, E), xsE(om, G)));
const cungBienCo = (om, E, G) => om.every((o) => E(o) === G(o));
// không gian mẫu có trọng số cho hai việc độc lập với xác suất p, q (phân số): [{ a, b, w }]
const hai = (p, q) => tich([true, false], [true, false]).map(([a, b]) => ({ a, b, w: nhan(a ? p : tru(MOT, p), b ? q : tru(MOT, q)) }));
const pW = (om, E) => om.filter(E).reduce((s, o) => cong(s, o.w), KHONG);
const cungTap = (a, b) => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));

/* ---------- đạo hàm: sai phân trung tâm có ngoại suy Richardson (sai số dưới 1e-9 với các hàm của kho) ---------- */
const dh = (f, x) => { const D = (h) => (f(x + h) - f(x - h)) / (2 * h); return (4 * D(5e-4) - D(1e-3)) / 3; };
const dh2 = (f, x) => { const D = (h) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); return (4 * D(1e-3) - D(2e-3)) / 3; };
// số tính bằng sai phân: đưa về phân số mẫu nhỏ (đến 1 000) khi lệch dưới 1e-8 (sai phân lệch dưới 1e-9), để so đúng với đáp án chính xác
const snap = (v) => { for (let q = 1; q <= 1000; q++) { const p = Math.round(v * q); if (Math.abs(v - p / q) < 1e-8 * Math.max(1, Math.abs(v))) return F(p, q); } return v; };
const XS = [-2.3, -1.1, -0.4, 0.35, 0.9, 1.7, 2.6, 3.4];
const cungHam = (f, g, xs = XS) => xs.every((x) => { const a = f(x), b = g(x); return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a)); });
const boY = (s) => s.replace(/^y[′″] = /, "");
// lựa chọn là đạo hàm (cấp một, cấp hai) của f: đúng một lựa chọn trùng đạo hàm tính bằng sai phân tại các điểm xs
const theoDH = (q, f, xs = XS) => theo(q, /^(.+)$/, (k) => cungHam((x) => dh(f, x), f1(boY(k[1])), xs));
const theoDH2 = (q, f, xs = XS) => theo(q, /^(.+)$/, (k) => cungHam((x) => dh2(f, x), f1(boY(k[1])), xs));
const hamCua = (q, re, bien = "x") => f1(lay(q, re)[1], bien);

/* ---------- sơ đồ Venn: một hình chữ nhật, hai hình tròn lớn (bên trái A, bên phải B, nhãn chữ đậm), mỗi miền một số ----------
   trả về { chiA, chung, chiB, ngoai } */
const docVenn = (svg, ten) => {
  const rect = [...svg.matchAll(/<rect [^>]*>/g)].map((m) => attrs(m[0])); assert.equal(rect.length, 1, ten + ": cần đúng một hình chữ nhật");
  const R0 = { x0: +rect[0].x, y0: +rect[0].y, x1: +rect[0].x + +rect[0].width, y1: +rect[0].y + +rect[0].height };
  const tr = circles(svg).filter((c) => c.r > 20).sort((a, b) => a.c[0] - b.c[0]); assert.equal(tr.length, 2, ten + ": cần đúng hai hình tròn");
  const T = texts(svg), nhan_ = T.filter((t) => t.b), so = T.filter((t) => !t.b);
  assert.equal(nhan_.length, 2, ten + ": hai nhãn chữ đậm");
  const tam = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
  const ganTron = (t) => tr.map((c, i) => ({ i, d: dist(tam(t), c.c) })).sort((a, b) => a.d - b.d)[0].i;
  const tenTron = ["", ""]; nhan_.forEach((t) => { const i = ganTron(t); assert.ok(!tenTron[i], ten + ": hai nhãn cùng một hình tròn"); tenTron[i] = t.t; });
  const trong = (c, p) => dist(p, c.c) < c.r - 6;
  const ngoaiTron = (c, p) => dist(p, c.c) > c.r + 6;
  const o = {};
  so.forEach((t) => {
    assert.ok(/^\d+(,\d+)?$/.test(t.t), ten + ": chữ lạ “" + t.t + "”");
    const p = tam(t), a = trong(tr[0], p), b = trong(tr[1], p);
    assert.ok((a || ngoaiTron(tr[0], p)) && (b || ngoaiTron(tr[1], p)), ten + ": số " + t.t + " nằm sát đường tròn");
    assert.ok(p[0] > R0.x0 && p[0] < R0.x1 && p[1] > R0.y0 && p[1] < R0.y1, ten + ": số " + t.t + " nằm ngoài hình chữ nhật");
    const k = a && b ? "chung" : a ? "chiA" : b ? "chiB" : "ngoai"; assert.ok(o[k] === undefined, ten + ": hai số cùng một miền"); o[k] = t.t;
  });
  assert.deepEqual(Object.keys(o).sort(), ["chiA", "chiB", "chung", "ngoai"], ten + ": mỗi miền một số");
  return { tenA: tenTron[0], tenB: tenTron[1], chiA: o.chiA, chung: o.chung, chiB: o.chiB, ngoai: o.ngoai };
};

/* ---------- sơ đồ hình cây xác suất hai tầng: gốc là chấm tròn, nút là chữ thường, nhánh là đoạn thẳng nối mép phải nút cha (hay gốc)
   với mép trái nút con, xác suất (chữ dạng số) ghi gần trung điểm của nhánh; hai chữ đậm ở trên là tên hai tầng.
   Trả về { cong, nut: [{ ten, p, con: [{ ten, p }] }] }; xác suất các nhánh đi ra từ một nút cộng lại bằng 1 ---------- */
const docCayXS = (svg, ten) => {
  const T = texts(svg), dam = T.filter((t) => t.b), thuong = T.filter((t) => !t.b);
  const laSo = (t) => /^\d+(,\d+)?$/.test(t.t), xs_ = thuong.filter(laSo), nut = thuong.filter((t) => !laSo(t)), goc = circles(svg);
  assert.equal(goc.length, 1, ten + ": sơ đồ có đúng một gốc"); assert.equal(dam.length, 2, ten + ": hai tên tầng ở trên");
  const traiNut = (t) => [t.at[0] - 4, t.at[1] - 0.25 * t.fs], phaiNut = (t) => [t.at[0] + rong(t) + 8, t.at[1] - 0.25 * t.fs];
  const ganNhat = (p, ds, f) => { const r = ds.map((t) => ({ t, d: dist(p, f(t)) })).sort((a, b) => a.d - b.d)[0]; return r && r.d < 2 ? r.t : null; };
  const dungXS = new Set(), cha = new Map(), nhanh = [];
  lines(svg).forEach((l) => {
    const tuGoc = dist(l.a, [goc[0].c[0] + goc[0].r, goc[0].c[1]]) < 2 || dist(l.a, goc[0].c) < 4;
    const ch = tuGoc ? "gốc" : ganNhat(l.a, nut, phaiNut), c = ganNhat(l.b, nut, traiNut);
    assert.ok(ch && c, ten + ": nhánh không nối hai nút (" + l.a + " → " + l.b + ")");
    assert.ok(!cha.has(c), ten + ": nút " + c.t + " có hai nhánh đi vào"); cha.set(c, ch);
    const m = [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], p = xs_.map((t) => ({ t, d: dist(m, [t.at[0], t.at[1] - 4.5]) })).sort((a, b) => a.d - b.d)[0];
    assert.ok(p && p.d < 18, ten + ": nhánh tới " + c.t + " không có xác suất ghi cạnh"); assert.ok(!dungXS.has(p.t), ten + ": một số ghi cho hai nhánh"); dungXS.add(p.t);
    nhanh.push({ ch, c, p: ps(p.t.t) });
  });
  assert.equal(dungXS.size, xs_.length, ten + ": có số không thuộc nhánh nào"); assert.equal(cha.size, nut.length, ten + ": nút nào cũng nằm trên một nhánh");
  const con = (ch) => nhanh.filter((n) => n.ch === ch).sort((a, b) => a.c.at[1] - b.c.at[1]);
  const tang1 = con("gốc"); assert.ok(tang1.length >= 2, ten + ": tầng 1 cần ít nhất hai nút");
  const tong = (ds) => ds.reduce((s, n) => cong(s, n.p), KHONG);
  assert.ok(bang(tong(tang1), MOT), ten + ": xác suất các nhánh từ gốc phải cộng lại bằng 1");
  const kq = tang1.map((n) => { const cs = con(n.c); assert.ok(cs.length >= 2 && bang(tong(cs), MOT), ten + ": xác suất các nhánh từ " + n.c.t + " phải cộng lại bằng 1");
    cs.forEach((x) => assert.equal(con(x.c).length, 0, ten + ": sơ đồ chỉ có hai tầng")); return { ten: n.c.t, p: n.p, con: cs.map((x) => ({ ten: x.c.t, p: x.p })) }; });
  const x1 = tang1.map((n) => n.c.at[0]), x2 = kq.flatMap((n) => con(tang1.find((t) => t.c.t === n.ten).c).map((x) => x.c.at[0]));
  assert.ok(x1.every((x) => x === x1[0]) && x2.every((x) => x === x2[0]), ten + ": mỗi tầng một cột");
  const tenT = dam.sort((a, b) => a.at[0] - b.at[0]);
  assert.ok(Math.abs(tenT[0].at[0] - x1[0]) < 40 && Math.abs(tenT[1].at[0] - x2[0]) < 40, ten + ": tên tầng đặt sai cột");
  return { cong: tenT.map((t) => t.t), nut: kq };
};

/* ---------- đồ thị có cát tuyến, tiếp tuyến: lưới, trục, đường cong đọc bằng docDoThi; đường thẳng là đoạn màu moc (tiếp tuyến), ioe
   (cát tuyến) cắt theo khung lưới; điểm có tên là chấm tròn với nhãn chữ đậm, nhãn đường thẳng chữ nghiêng sát đường thẳng.
   Trả về { g, diem: { M: [x, y], … }, thang: [{ stroke, k, b, nhan }] } (toạ độ toán học) ---------- */
const docTiep = (svg, ten) => {
  const g = docDoThi(svg, ten), L = lines(svg).filter((l) => l.stroke === "moc" || l.stroke === "ioe"), T = texts(svg);
  const diem_ = {};
  T.filter((t) => t.b && /^[A-Z]$/.test(t.t)).forEach((t) => {
    const c = circles(svg).filter((x) => x.r <= 4).map((x) => ({ x, d: dist(x.c, t.at) })).sort((a, b) => a.d - b.d)[0];
    assert.ok(c && c.d < 25, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); diem_[t.t] = g.toM(c.x.c);
  });
  const thang = L.map((l) => { const a = g.toM(l.a), b = g.toM(l.b), k = (b[1] - a[1]) / (b[0] - a[0]);
    const nh = T.filter((t) => t.it && /^[a-zΔ]$/.test(t.t) && !["x", "y"].includes(t.t)).find((t) => { const p = g.toM([t.at[0], t.at[1] - 5]); return (Math.abs(p[1] - (a[1] + k * (p[0] - a[0]))) / Math.sqrt(1 + k * k)) * g.u < 14; });
    return { stroke: l.stroke, k, b: a[1] - k * a[0], nhan: nh ? nh.t : null }; });
  // đường thẳng không đè lên số ghi trên trục
  T.filter((t) => /^−?\d+$/.test(t.t)).forEach((t) => { const [x0, y0, x1, y1] = hopChu(t);
    L.forEach((l) => { for (let k = 0; k <= 80; k++) { const p = [l.a[0] + ((l.b[0] - l.a[0]) * k) / 80, l.a[1] + ((l.b[1] - l.a[1]) * k) / 80];
      assert.ok(!(p[0] > x0 + 0.5 && p[0] < x1 - 0.5 && p[1] > y0 + 0.5 && p[1] < y1 - 0.5), ten + ": đường thẳng đè lên số " + t.t); } }); });
  return { g, diem: diem_, thang };
};
const quaDiem = (d, p) => Math.abs(d.b + d.k * p[0] - p[1]) < 0.02;

/* ---------- mục kiểm tra của từng câu ---------- */
const P_SABC = { A: [0, 0, 0], B: [3, 0, 0], C: [3, 2.6, 0], S: [0, 0, 3] };
const P_OABC = { O: [0, 0, 0], A: [0, 0, 3], B: [3.2, 0, 0], C: [0, 4.2, 0] };
const TU_DIEN = { f: [["O", "A", "B"], ["O", "B", "C"], ["O", "C", "A"], ["A", "B", "C"]], e: [["O", "A"], ["O", "B"], ["O", "C"], ["A", "B"], ["B", "C"], ["C", "A"]] };
// cụm chữ mô tả biến cố trong đề, lựa chọn: tên → hàm trên kết quả
const theoCum = (q, bang_, f) => theo(q, /^(.+)$/, (k) => { assert.ok(bang_[k[1]] !== undefined, "chưa có nghĩa của “" + k[1] + "”"); return f(bang_[k[1]]); });
const CHECKS = [
  // ôn Bài 18–19. Luỹ thừa với số mũ thực. Lôgarit
  { has: "(a^(√3))^(√3) bằng", right: (q) => { const f = f1(lay(q, /dương, (.+) bằng$/)[1], "a"); return theo(q, /^(.+)$/, (k) => bangNhau(f, f1(k[1], "a"), DUONG)); } },
  { has: "Đặt a = log₂ 3 và b = log₃ 5", right: (q) => { const E = { a: so1("log₂ 3"), b: so1("log₃ 5") }; return q.o.map((s) => menhDe(s, E)); } },
  { has: "Giá trị của log₁₆ 8 bằng", right: (q) => theoSo(q, soD(q, /Giá trị của (.+) bằng$/)) },
  { has: "log₂ 25 · log₅ 8", right: (q) => snap(soD(q, /biểu thức (.+)\.$/)) },
  { has: "Biểu thức 2^(log₂ 7) có giá trị bằng", right: (q) => theoSo(q, soD(q, /Biểu thức (.+) có giá trị/)) },
  { has: "Cho số thực m thoả mãn 2ᵐ = 3", right: (q) => snap(bt(lay(q, /giá trị của (.+)\.$/)[1])({ m: so1("log₂ 3") })) },
  // ôn Bài 20. Hàm số mũ và hàm số lôgarit
  { has: "hàm số nào nghịch biến trên khoảng (0; +∞)?", right: (q) => theo(q, /^y = (.+)$/, (k) => donDieu(f1(k[1]), 0.05, 30) === -1) },
  { has: "Hàm số y = (a − 1)ˣ đồng biến trên ℝ khi và chỉ khi", right: (q) => { // hàm số mũ cần cơ số dương khác 1
    const dongBien = (a) => a - 1 > 0 && a - 1 !== 1 && donDieu((x) => Math.pow(a - 1, x), -5, 5) === 1;
    const dk = (s) => { let m = /^a ([<>]) (\d+)$/.exec(s); if (m) return (a) => (m[1] === ">" ? a > +m[2] : a < +m[2]); m = /^(\d+) < a < (\d+)$/.exec(s); assert.ok(m, "điều kiện lạ: " + s); return (a) => +m[1] < a && a < +m[2]; };
    const thu = khoang(-60, 160).map((k) => k / 20 + 0.013);
    return theo(q, /^(.+)$/, (k) => thu.every((a) => dk(k[1])(a) === dongBien(a))); } },
  { has: "Cho hàm số y = 0,5ˣ. Khẳng định", right: (q) => { const f = f1(lay(q, /hàm số y = (.+)\. Khẳng định/)[1]);
    return theoCum(q, { "Hàm số nghịch biến trên ℝ": donDieu(f, -10, 10) === -1, "Đồ thị hàm số đi qua điểm (1; 2)": gan(f(1), 2), "Tập giá trị của hàm số là ℝ": dungTGT(f, "ℝ", -60, 60),
      "Đồ thị hàm số cắt trục hoành": khoang(-300, 300).some((k) => f(k / 10) <= 0) }, (v) => v); } },
  // ôn Bài 21. Phương trình, bất phương trình mũ và lôgarit
  { has: "log₂(x + 3) + log₂(x − 3) = 4 là", right: (q) => { const ng = nghiemPT(lay(q, /phương trình (.+) là$/)[1], -40, 40);
    return theo(q, /^(.+)$/, (k) => { const vs = k[1].split(" và ").map((s) => so1(/^x = (.+)$/.exec(s)[1])); return vs.length === ng.length && vs.every((v) => ng.some((r) => giong(r, v))); }); } },
  { has: "tỉ lệ số từ mới một người còn nhớ", right: (q) => { const R_ = hamCua(q, /là R\(t\) = (.+)\. Sau ít nhất/, "t"), p = soD(q, /nhỏ hơn (\d+)%/) / 100; return soNhoNhat((n) => R_(n) < p); } },
  { has: "Cho phương trình 4^(x²) = 2^(x + 3)", right: (q) => { const src = lay(q, /phương trình (.+)\. Mỗi ý/)[1], ng = nghiemPT(src, -40, 40);
    return q.o.map((s) => { let m;
      if ((m = /^Phương trình tương đương với (.+)$/.exec(s))) { const ng2 = nghiemPT(m[1], -40, 40); return ng2.length === ng.length && ng2.every((x, i) => giong(x, ng[i])); }
      if (s === "Phương trình có hai nghiệm trái dấu") return ng.length === 2 && ng[0] * ng[1] < 0;
      if ((m = /^Tổng các nghiệm của phương trình bằng (.+)$/.exec(s))) return gan(ng.reduce((a, b) => a + b, 0), so1(m[1]));
      assert.equal(s, "Phương trình có một nghiệm là số nguyên dương"); return ng.some((x) => x > 0.5 && Math.abs(x - Math.round(x)) < 1e-9); }); } },
  { has: "Một ứng dụng đặt đồ ăn có 2 000 người dùng", right: (q) => { const N0 = soD(q, /có (\d+ \d+) người dùng ở tháng đầu/), r = soD(q, /tăng thêm (\d+)%/) / 100, N = soD(q, /vượt quá (\d+ \d+) người/);
    return soNhoNhat((n) => n >= 1 && N0 * Math.pow(1 + r, n - 1) > N); } },
  { has: "Phương trình log₉ x + log₃ x = 6 có nghiệm", right: (q) => { const ng = nghiemPT(lay(q, /Phương trình (.+) có nghiệm/)[1], 0.001, 300); assert.equal(ng.length, 1); return snap(ng[0]); } },
  { has: "một hồ chứa mất 2% lượng nước mỗi ngày", right: (q) => { const r = soD(q, /mất (\d+)% lượng nước/) / 100, p = soD(q, /chưa đến (\d+)% so với/) / 100; return soNhoNhat((n) => Math.pow(1 - r, n) < p); } },
];
// ôn Chương VII: mỗi câu dựng toạ độ của hình từ số liệu trong đề, hình vẽ đọc lại bằng kiemKhoi
CHECKS.push(
  { has: "đáy ABC là tam giác vuông tại B (hình vẽ). Khẳng định", right: (q) => { const P = P_SABC;
    assert.ok(vgDM(P, "SA", "ABC") && vgDD(P, "BA", "BC"), "hình đúng như đề"); doc(q, kiemKhoi, P, CHOP3.f, CHOP3.e, [], "hình"); return theo(q, /^(.+)$/, (k) => menhVG(P, k[1])); } },
  { has: "Cho tứ diện OABC có OA ⊥ OB, OB ⊥ OC và OC ⊥ OA (hình vẽ)", right: (q) => { const P = P_OABC;
    assert.ok(vgDD(P, "OA", "OB") && vgDD(P, "OB", "OC") && vgDD(P, "OC", "OA"), "ba cạnh tại O đôi một vuông góc"); doc(q, kiemKhoi, P, TU_DIEN.f, TU_DIEN.e, [], "hình");
    return q.o.map((s) => (s === "Tam giác ABC vuông tại B" ? Math.abs(gocBa(P, "ABC") - 90) < 1e-7 : menhVG(P, s))); } },
  { has: "Đường thẳng nào dưới đây vuông góc với đường thẳng AC?", right: (q) => { const P = hop(2, 2, 2); return theo(q, /^([A-Z]′?[A-Z]′?)$/, (k) => vgDD(P, k[1], "AC")); } },
  { has: "cạnh bên SA = 2√2 và SA ⊥ (ABCD). Tính số đo góc giữa hai đường thẳng SB và CD", right: (q) => {
    const P = chopDay(vuongCanh(soD(q, /hình vuông ABCD cạnh (\d+),/)), [0, 0, soD(q, /cạnh bên SA = (.+?) và SA ⊥/)]); return R(goc2(dt(P, "SB"), dt(P, "CD"))); } },
  { has: "Một người thợ muốn biết một chiếc cọc thẳng", right: (q) => { // mặt sân z = 0; điều kiện đủ khi mọi hướng cọc thoả điều kiện đều thẳng đứng
    const huong = tich(khoang(-2, 2), khoang(-2, 2), khoang(-2, 2)).filter((u) => u.some((x) => x !== 0)), dung = (u) => songSongV(u, [0, 0, 1]);
    const DK = { "Cọc vuông góc với hai đường thẳng cắt nhau trên mặt sân": (u) => vuong(u, [1, 0, 0]) && vuong(u, [1, 2, 0]),
      "Cọc vuông góc với một đường thẳng trên mặt sân": (u) => vuong(u, [1, 0, 0]),
      "Cọc vuông góc với hai đường thẳng phân biệt, song song với nhau trên mặt sân": (u) => vuong(u, [1, 0, 0]) && vuong(u, [2, 0, 0]),
      "Cọc không song song với mặt sân": (u) => u[2] !== 0 };
    return theoCum(q, DK, (dk) => dk([0, 0, 1]) && huong.every((u) => !dk(u) || dung(u))); } },
  { has: "SA = SB = SC, đáy ABC là tam giác vuông tại A; gọi H là trung điểm", right: (q) => { const P = { A: [0, 0, 0], B: [4, 0, 0], C: [0, 3, 0] }; P.H = trung(P.B, P.C); P.S = [P.H[0], P.H[1], 2];
    assert.ok(gan(doDai(P, "SA"), doDai(P, "SB")) && gan(doDai(P, "SB"), doDai(P, "SC")), "SA = SB = SC"); return theo(q, /^(.+)$/, (k) => menhVG(P, k[1])); } },
  // ôn Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng
  { has: "tứ giác đều S.ABCD có cạnh đáy bằng 2 và cạnh bên bằng 3", right: (q) => { const a = soD(q, /cạnh đáy bằng (\d+)/), l = soD(q, /cạnh bên bằng (\d+)/), P = chopDeu4(a, Math.sqrt(l * l - (a * a) / 2));
    assert.ok(gan(doDai(P, "SA"), l)); return R(gocDM(dt(P, "SA"), P.A, P.B, P.C)); } },
  { has: "Đường thẳng A′C tạo với mặt phẳng (ABCD) một góc φ", right: (q) => { const P = hop(1, 1, 1); return theoSo(q, Math.tan(gocDM(dt(P, "A′C"), P.A, P.B, P.C) / R2D)); } },
  { has: "AB = AC = 2, góc BAC = 90° và AA′ = 3. Tính số đo góc giữa đường thẳng B′C", right: (q) => { const a = soD(q, /AB = AC = (\d+)/), P = lt3({ A: [0, 0, 0], B: [a, 0, 0], C: [0, a, 0] }, soD(q, /AA′ = (\d+)\./));
    assert.ok(Math.abs(gocBa(P, "BAC") - 90) < 1e-9); return R(gocDM(dt(P, "B′C"), P.A, P.B, P.C)); } },
  // ôn Bài 25. Hai mặt phẳng vuông góc
  { has: "Mặt phẳng (SAB) vuông góc với mặt phẳng nào dưới đây?", right: (q) => { const P = chopDay(chuNhat(3, 2), [0, 0, 2.5]); return theo(q, /^\(([A-Z]+)\)$/, (k) => vgMM(P, "SAB", k[1])); } },
  { has: "Hai mặt phẳng (P), (Q) vuông góc và cắt nhau theo giao tuyến Δ", right: (q) => { // thử với nhiều cặp mặt phẳng vuông góc: (Q) chứa Ox, Oy; (P) chứa Ox và hướng quay quanh Ox
    const cap = [0, 1, 2, 3].map((k) => { const n = [0, Math.cos(k), Math.sin(k)], v = cross3(n, [1, 0, 0]); return { nP: n, nQ: v, a: { M: [2, 0, 0], u: cross3(n, [1, 0, 0]).map((t) => -t) } }; });
    const KQ_ = { "a ⊥ (Q)": (c) => songSongV(c.a.u, c.nQ), "a ∥ (Q)": (c) => vuong(c.a.u, c.nQ) && Math.abs(dot3(c.nQ, c.a.M)) > 1e-9, "a nằm trong (Q)": (c) => vuong(c.a.u, c.nQ) && Math.abs(dot3(c.nQ, c.a.M)) < 1e-9, "a ∥ Δ": (c) => songSongV(c.a.u, [1, 0, 0]) };
    cap.forEach((c) => assert.ok(vuong(c.nP, c.nQ) && vuong(c.a.u, c.nP) && vuong(c.a.u, [1, 0, 0]) && Math.abs(dot3(c.nP, c.a.M)) < 1e-9, "a nằm trong (P), vuông góc với Δ; (P) ⊥ (Q)"));
    return theoCum(q, KQ_, (f) => cap.every(f)); } },
  { has: "Một cánh cửa phẳng quay quanh trục bản lề thẳng đứng", right: (q) => { // sàn z = 0, bản lề là Oz, cánh cửa mở góc θ
    const goc_ = [0, 25, 60, 90, 130].map((t) => (t * Math.PI) / 180), pt = (t) => cross3([0, 0, 1], [Math.cos(t), Math.sin(t), 0]), san = [0, 0, 1];
    return theoCum(q, { "luôn vuông góc với mặt sàn": goc_.every((t) => vuong(pt(t), san)), "luôn song song với mặt sàn": goc_.every((t) => songSongV(pt(t), san)),
      "chỉ vuông góc với mặt sàn khi cửa đóng": goc_.every((t) => vuong(pt(t), san) === (t === 0)), "tạo với mặt sàn góc bằng góc mở cửa": goc_.every((t) => Math.abs(gocMM(pt(t), san) - (t * R2D)) < 1e-9) }, (v) => v); } },
  // ôn Bài 26. Khoảng cách
  { has: "SA ⊥ (ABC) và AB = BC = CA = 2√3. Tính khoảng cách từ A", right: (q) => { const P = chopDay(deuCanh(soD(q, /AB = BC = CA = (.+?)\. Tính/)), [0, 0, soD(q, /có SA = (\d+),/)]); return kcDM(P.A, P.S, P.B, P.C); } },
  { has: "Một chiếc lều cắm trại có dạng hình lăng trụ đứng", right: (q) => { const b = soD(q, /dài ([\d,]+) m và chiều cao/), h = soD(q, /chiều cao ([\d,]+) m\./); // lều dọc theo Oy, dài 3 m
    const A = [-b / 2, 0, 0], B = [b / 2, 0, 0], D = [0, 0, h], D2 = [0, 3, h], M = [0, 1.4, 0];
    assert.ok(gan(dist([A[0], A[2]], [D[0], D[2]]), dist([B[0], B[2]], [D[0], D[2]])), "tam giác cân"); return kcDM(M, B, D, D2); } },
  { has: "AB = 3, AD = 4 và AA′ = 6. Tính khoảng cách từ A đến mặt phẳng (A′BD)", right: (q) => { const m = lay(q, /AB = (\d+), AD = (\d+) và AA′ = (\d+)\./), P = hop(+m[1], +m[2], +m[3]); return kcDM(P.A, P["A′"], P.B, P.D); } },
  // ôn Bài 27. Thể tích
  { has: "đáy là hình thoi có hai đường chéo dài 7 cm và 8 cm", right: (q) => { const h = soD(q, /đứng cao (\d+) cm/), m = lay(q, /dài (\d+) cm và (\d+) cm\./), v = (+m[1] * +m[2] / 2) * h;
    return theo(q, /^(\d+) cm³$/, (k) => +k[1] === v); } },
  { has: "đáy ABCD là hình chữ nhật với AB = 3, AD = 2; SA ⊥ (ABCD) và mặt phẳng (SCD) tạo", hinh: true, right: (q) => {
    const a = soD(q, /AB = (\d+), AD/), b = soD(q, /AD = (\d+);/), g = soD(q, /một góc (\d+)° \(hình vẽ\)/), P = chopDay(chuNhat(a, b), [0, 0, b * Math.tan(g / R2D)]);
    assert.ok(Math.abs(gocMM(phapTuyen(P.S, P.C, P.D), phapTuyen(P.A, P.B, P.C)) - g) < 1e-9, "góc giữa (SCD) và đáy đúng như đề"); doc(q, kiemKhoi, P, CHOP4.f, CHOP4.e, [], "hình");
    return theTichChop(P.S, [P.A, P.B, P.C, P.D]); } },
  { has: "khối chóp có chiều cao 4 cm và đáy là hình vuông cạnh 9 cm", right: (q) => F(soD(q, /hình vuông cạnh (\d+) cm/) ** 2 * soD(q, /chiều cao (\d+) cm/), 3) },
  { has: "Một hộp quà có dạng hình chóp tứ giác đều", right: (q) => { const a = soD(q, /hình vuông cạnh (\d+) cm/), l = soD(q, /cạnh bên dài (\d+) cm/), P = chopDeu4(a, Math.sqrt(l * l - (a * a) / 2));
    assert.ok(gan(doDai(P, "SA"), l)); return theTichChop(P.S, [P.A, P.B, P.C, P.D]); } },
  { has: "Nếu tăng độ dài cạnh đáy của một khối chóp tứ giác đều lên gấp đôi", right: (q) => { const V = (a, h) => theTichChop(chopDeu4(a, h).S, ["A", "B", "C", "D"].map((k) => chopDeu4(a, h)[k])), r = V(2.6, 1.7) / V(1.3, 1.7);
    return theo(q, /^(.+)$/, (k) => { const m = /^tăng gấp (\d+) lần$/.exec(k[1]); return gan(m ? +m[1] : (assert.equal(k[1], "không thay đổi"), 1), r); }); } },
  { has: "Một túi lọc trà có dạng tứ diện đều cạnh 6 cm", right: (q) => { const a = soD(q, /tứ diện đều cạnh (\d+) cm/), A = [0, 0, 0], B = [a, 0, 0], C = [a / 2, (a * Math.sqrt(3)) / 2, 0], D = [a / 2, a / (2 * Math.sqrt(3)), a * Math.sqrt(2 / 3)];
    [[A, B], [A, C], [A, D], [B, C], [B, D], [C, D]].forEach(([u, v]) => assert.ok(gan(len3(v3(u, v)), a), "các cạnh bằng nhau")); return theTichChop(D, [A, B, C]); } },
);

// Chương VIII: xác suất tính bằng phân số chính xác trên không gian mẫu liệt kê bằng code (hay công thức cộng, nhân với số trong đề)
const ps2 = (q, re) => lay(q, re).slice(1).map(ps);
CHECKS.push(
  // Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập
  { has: "Lấy ngẫu nhiên một số trong mười hai số nguyên dương đầu tiên", right: (q) => { const om = khoang(1, 12), A = (x) => x % 3 === 0, B = (x) => x > 8, ab = om.filter(giao(A, B));
    lay(q, /A: “Số lấy được chia hết cho 3” và B: “Số lấy được lớn hơn 8”/); return theo(q, /^\{(.+)\}$/, (k) => cungTap(k[1].split("; ").map(Number), ab)); } },
  { has: "Bạn Mai quay kim của một chiếc đĩa có 5 ô", right: (q) => { // kim dừng ở mỗi ô như nhau; lấy mỗi chiếc kẹo như nhau (3 cam, 2 dâu)
    const om = tich(khoang(1, 5), ["cam", "cam", "cam", "dâu", "dâu"]), A = (o) => o[0] % 2 === 1, B = (o) => o[1] === "cam";
    const CUM = { "Kim dừng ở ô ghi số lẻ": A, "kim dừng ở ô ghi số chẵn": doi(A), "Lan lấy được kẹo vị cam": B, "Lan lấy được kẹo vị dâu": doi(B) };
    const va = (s) => { const [u, v] = s.split(" và "); assert.ok(CUM[u] && CUM[v], "cụm lạ: " + s); return giao(CUM[u], CUM[v]); };
    return q.o.map((s) => { let m;
      if (s === "A và B độc lập với nhau") return docLap(om, A, B);
      if (s === "A và B không thể cùng xảy ra") return om.filter(giao(A, B)).length === 0;
      if ((m = /^Biến cố AB là: “(.+)”$/.exec(s))) return cungBienCo(om, va(m[1]), giao(A, B));
      m = /^A ∪ B không xảy ra khi và chỉ khi (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); return cungBienCo(om, va(m[1]), doi(hop2(A, B))); }); } },
  { has: "Hai biến cố A và B độc lập với nhau. Khẳng định", right: (q) => { // mô hình: hai việc tách rời, A theo việc thứ nhất, B theo việc thứ hai
    const om = tich(khoang(1, 4), khoang(1, 5)), A = (o) => o[0] === 1, B = (o) => o[1] <= 2; assert.ok(docLap(om, A, B));
    return theoCum(q, { "Ā và B̄ cũng độc lập": docLap(om, doi(A), doi(B)), "A và Ā cũng độc lập": docLap(om, A, doi(A)), "A và B không thể cùng xảy ra": om.filter(giao(A, B)).length === 0,
      "Biến cố AB trùng với biến cố A ∪ B": cungBienCo(om, giao(A, B), hop2(A, B)) }, (v) => v); } },
  { has: "Câu lạc bộ tiếng Anh của một trường có 18 thành viên nam và 12 thành viên nữ", right: (q) => {
    const nam = soD(q, /có (\d+) thành viên nam/), nu = soD(q, /và (\d+) thành viên nữ/), om = tich(khoang(1, nam + nu), khoang(1, nam + nu)).filter((o) => o[0] !== o[1]);
    const A = (o) => o[0] <= nam, B = (o) => o[1] <= nam, dk = (E, G) => F(om.filter(giao(E, G)).length, om.filter(E).length); // xác suất của G khi E đã xảy ra: đếm trong số kết quả có E
    return q.o.map((s) => { let m;
      if ((m = /^P\(A\) = (.+)$/.exec(s))) return bang(xsE(om, A), fr(m[1]));
      if ((m = /^Nếu A xảy ra thì xác suất để B xảy ra là (.+)$/.exec(s))) return bang(dk(A, B), fr(m[1]));
      if ((m = /^Nếu A không xảy ra thì xác suất để B xảy ra là (.+)$/.exec(s))) return bang(dk(doi(A), B), fr(m[1]));
      assert.equal(s, "A và B là hai biến cố độc lập"); return docLap(om, A, B); }); } },
  { has: "Theo dõi thời tiết trong một ngày ở hai thành phố", right: (q) => { const om = tich([true, false], [true, false]), H = (o) => o[0], S = (o) => o[1];
    return theoCum(q, { "“Cả Hà Nội và Huế đều có mưa”": giao(H, S), "“Có ít nhất một trong hai thành phố có mưa”": hop2(H, S), "“Chỉ có Hà Nội có mưa”": giao(H, doi(S)),
      "“Không thành phố nào trong hai thành phố có mưa”": giao(doi(H), doi(S)) }, (E) => cungBienCo(om, E, giao(H, S))); } },
  { has: "Một xưởng in có hai máy in", right: (q) => { const om = tich([true, false], [true, false]), BC = { A: (o) => o[0], Ā: (o) => !o[0], B: (o) => o[1], ["B" + "\u0304"]: (o) => !o[1] };
    const doc_ = (s) => s.split(" ∪ ").map((p) => { const t = p.match(/[AB]\u0304?|Ā/g); assert.ok(t && t.join("") === p, "biến cố lạ: " + p); return t.map((x) => BC[x]).reduce(giao); }).reduce(hop2);
    lay(q, /“Trong tuần chỉ có máy thứ nhất bị hỏng”/); return theo(q, /^(.+)$/, (k) => cungBienCo(om, doc_(k[1]), (o) => o[0] && !o[1])); } },
  { has: "Bạn Nga tung một đồng xu, ghi kết quả, rồi tung đồng xu đó thêm một lần nữa", right: (q) => { const om = tich(["S", "N"], ["S", "N"]), dem = (o) => o.filter((x) => x === "S").length;
    const CUM = { "Lần đầu được mặt sấp": (o) => o[0] === "S", "Lần sau được mặt sấp": (o) => o[1] === "S", "Cả hai lần được mặt sấp": (o) => dem(o) === 2, "Lần đầu được mặt ngửa": (o) => o[0] === "N",
      "Đúng một lần được mặt sấp": (o) => dem(o) === 1, "Hai lần được mặt ngửa": (o) => dem(o) === 0 };
    return theo(q, /^“(.+)” và “(.+)”$/, (k) => { assert.ok(CUM[k[1]] && CUM[k[2]], "cụm lạ"); return docLap(om, CUM[k[1]], CUM[k[2]]); }); } },
  { has: "Chọn ngẫu nhiên một tháng trong năm", right: (q) => { const A = (t) => new Date(Date.UTC(2027, t, 0)).getUTCDate() === 31, B = (t) => t <= 3;
    return theo(q, /^Tháng (\d+)$/, (k) => hop2(A, B)(+k[1]) && !giao(A, B)(+k[1])); } },
  { has: "Chọn ngẫu nhiên một ngày trong tháng 4 (có 30 ngày)", right: (q) => khoang(1, soD(q, /\(có (\d+) ngày\)/)).filter(hop2((x) => x % 2 === 0, (x) => x % 5 === 0)).length },
  { has: "Gieo đồng thời một đồng xu và một con xúc xắc", right: (q) => { const om = tich(["S", "N"], khoang(1, 6)), A = (o) => o[0] === "S", B = (o) => o[1] === soD(q, /ra mặt (\d+) chấm hoặc/) || o[1] === soD(q, /hoặc mặt (\d+) chấm”/);
    lay(q, /Biến cố Ā ∪ B có bao nhiêu/); return om.filter(hop2(doi(A), B)).length; } },
  // Bài 29. Công thức cộng xác suất
  { has: "Hai biến cố A, B xung khắc có P(A) = 0,35", right: (q) => { const [a, b] = ps2(q, /P\(A\) = ([\d,]+) và P\(B\) = ([\d,]+)\./); return cong(a, b); } },
  { has: "Khảo sát 50 khách hàng của một cửa hàng sữa", hinh: true, right: (q) => { const v = doc(q, docVenn, "sơ đồ Venn"), N = soD(q, /Khảo sát (\d+) khách hàng/);
    assert.deepEqual([v.tenA, v.tenB], ["A", "B"]); assert.equal(+v.chiA + +v.chung + +v.chiB + +v.ngoai, N, "tổng các số trong sơ đồ bằng số khách hàng");
    lay(q, /mua đúng một trong hai loại/); return F(+v.chiA + +v.chiB, N); } },
  { has: "Hai biến cố A, B có P(A) = 0,55, P(B) = 0,4 và P(AB) = 0,17", right: (q) => { const [a, b, c] = ps2(q, /P\(A\) = ([\d,]+), P\(B\) = ([\d,]+) và P\(AB\) = ([\d,]+)\./); const v = tru(cong(a, b), c);
    return theo(q, /^([\d,]+)$/, (k) => bang(ps(k[1]), v)); } },
  { has: "45% học sinh tham gia câu lạc bộ thể thao", right: (q) => { const m = lay(q, /(\d+)% học sinh tham gia câu lạc bộ thể thao, (\d+)% học sinh tham gia câu lạc bộ âm nhạc và (\d+)% học sinh/).slice(1).map((x) => F(+x, 100));
    return tru(MOT, tru(cong(m[0], m[1]), m[2])); } },
  { has: "Chọn ngẫu nhiên một học sinh trong một lớp. Cặp biến cố nào", right: (q) => { // học sinh có thể có: mọi tổ hợp tháng sinh, giới, đeo kính, cao trên 1,6 m, nặng trên 50 kg, thích Toán, thích Văn
    const hs = tich(khoang(1, 12), ["nam", "nữ"], [true, false], [true, false], [true, false], [true, false], [true, false]);
    const CUM = { "Học sinh đó sinh vào tháng 1": (h) => h[0] === 1, "Học sinh đó sinh vào tháng 12": (h) => h[0] === 12, "Học sinh đó là nữ": (h) => h[1] === "nữ", "Học sinh đó đeo kính": (h) => h[2],
      "Học sinh đó cao trên 1,6 m": (h) => h[3], "Học sinh đó nặng trên 50 kg": (h) => h[4], "Học sinh đó thích Toán": (h) => h[5], "Học sinh đó thích Văn": (h) => h[6] };
    return theo(q, /^“(.+)” và “(.+)”$/, (k) => { assert.ok(CUM[k[1]] && CUM[k[2]], "cụm lạ"); return !hs.some(giao(CUM[k[1]], CUM[k[2]])); }); } },
  { has: "Hai biến cố A, B xung khắc với nhau; biết P(A) = 0,3", right: (q) => { const [a, u] = ps2(q, /P\(A\) = ([\d,]+) và P\(A ∪ B\) = ([\d,]+)\./); return tru(u, a); } },
  { has: "Biết P(A) = 0,72, P(B) = 0,46 và P(A ∪ B) = 0,89", right: (q) => { const [a, b, u] = ps2(q, /P\(A\) = ([\d,]+), P\(B\) = ([\d,]+) và P\(A ∪ B\) = ([\d,]+)\./), v = tru(cong(a, b), u);
    return theo(q, /^([\d,]+)$/, (k) => bang(ps(k[1]), v)); } },
  { has: "Bạn Hưng dùng máy tính cầm tay để lấy ngẫu nhiên một số nguyên", right: (q) => { const om = khoang(soD(q, /số nguyên từ (\d+) đến/), soD(q, /đến (\d+), mỗi số/)), [a, b] = lay(q, /chia hết cho (\d+) hoặc chia hết cho (\d+)\./).slice(1).map(Number);
    return xsE(om, hop2((x) => x % a === 0, (x) => x % b === 0)); } },
  { has: "Ở một khu chung cư, 58% số hộ", right: (q) => { const [a, b, c] = lay(q, /(\d+)% số hộ dùng mạng Internet cáp quang, (\d+)% số hộ dùng truyền hình cáp và (\d+)% số hộ/).slice(1).map((x) => F(+x, 100)), u = tru(cong(a, b), c);
    return q.o.map((s) => { let m;
      if (s === "A và B xung khắc") return bang(c, KHONG);
      if ((m = /^P\(A ∪ B\) = (.+)$/.exec(s))) return bang(u, ps(m[1]));
      if ((m = /^Xác suất để hộ đó chỉ dùng Internet cáp quang là (.+)$/.exec(s))) return bang(tru(a, c), ps(m[1]));
      m = /^Xác suất để hộ đó không dùng dịch vụ nào trong hai dịch vụ trên là (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); return bang(tru(MOT, u), ps(m[1])); }); } },
  { has: "Một nhóm tình nguyện gồm 10 bạn, trong đó có 3 bạn nữ", right: (q) => { const n = soD(q, /gồm (\d+) bạn/), nu = soD(q, /có (\d+) bạn nữ/), nam = n - nu;
    const om = tich(khoang(1, n), khoang(1, n)).filter((o) => o[0] < o[1]); return xsE(om, (o) => (o[0] <= nam) === (o[1] <= nam)); } },
  // Bài 30. Công thức nhân xác suất cho hai biến cố độc lập
  { has: "Một chiếc máy có hai bộ phận; bộ phận này bị lỗi", right: (q) => { const [a, b] = ps2(q, /thứ nhất bị lỗi với xác suất ([\d,]+), bộ phận thứ hai bị lỗi với xác suất ([\d,]+)\./); return pW(hai(a, b), (o) => !o.a && !o.b); } },
  { has: "Một quán đồ uống có hai máy pha cà phê", essay: (q) => { const [a, b] = ps2(q, /máy I bị trục trặc là ([\d,]+) và xác suất máy II bị trục trặc là ([\d,]+)\./), om = hai(a, b);
    const kq = [pW(om, (o) => !o.a && !o.b), tru(MOT, pW(om, (o) => o.a && o.b)), pW(om, (o) => o.a !== o.b)].map(fmtSo);
    essayCheck(q, ["= " + kq[0], "= " + kq[1], kq[2]], ["Đáp số: a) " + kq[0] + "; b) " + kq[1] + "; c) " + kq[2] + "."]); } },
  { has: "Hai biến cố A, B độc lập có P(A) = 0,5 và P(AB) = 0,16", right: (q) => { const [a, ab] = ps2(q, /P\(A\) = ([\d,]+) và P\(AB\) = ([\d,]+)\./), v = tru(MOT, chia(ab, a));
    return theo(q, /^([\d,]+)$/, (k) => bang(ps(k[1]), v)); } },
  { has: "Bạn Thu đi học bằng xe buýt", hinh: true, right: (q) => { const c = doc(q, docCayXS, "sơ đồ hình cây"), [a, b] = ps2(q, /lúc 6 giờ 30 phút là ([\d,]+); xác suất để trên đường đi không bị tắc là ([\d,]+);/);
    assert.deepEqual(c.cong, ["Chuyến xe", "Đường đi"]); const kip = c.nut.find((n) => n.ten === "Kịp"); assert.ok(kip && bang(kip.p, a), "nhánh Kịp ghi đúng xác suất trong đề");
    c.nut.forEach((n) => { const kt = n.con.find((x) => x.ten === "Không tắc"); assert.ok(kt && bang(kt.p, b), "nhánh Không tắc ghi đúng xác suất trong đề (hai việc độc lập)"); });
    lay(q, /đến trường muộn\.$/); return tru(MOT, nhan(kip.p, kip.con.find((x) => x.ten === "Không tắc").p)); } },
  { has: "Bạn Tú làm hai câu hỏi, mỗi câu có bốn lựa chọn", right: (q) => { const om = tich(khoang(1, 4), khoang(1, 4)); return xsE(om, (o) => o[0] === 1 && o[1] === 1); } },
  { has: "xác suất để Đà Lạt có mưa là 0,65", right: (q) => { const [a, b] = ps2(q, /Đà Lạt có mưa là ([\d,]+) và xác suất để Vũng Tàu có mưa là ([\d,]+);/); return pW(hai(a, b), (o) => o.a && !o.b); } },
  { has: "Một trường hỏi ý kiến 250 học sinh", right: (q) => { const m = lay(q, /ý kiến (\d+) học sinh về hai sở thích: có (\d+) bạn thích đọc sách, (\d+) bạn thích bóng đá và (\d+) bạn thích cả hai/).slice(1).map(Number);
    const om = khoang(1, m[0]).map((i) => ({ a: i <= m[1], b: i <= m[3] || (i > m[1] && i <= m[1] + m[2] - m[3]) })), A = (o) => o.a, B = (o) => o.b;
    assert.equal(om.filter(B).length, m[2]); assert.equal(om.filter(giao(A, B)).length, m[3]);
    return q.o.map((s) => { let n;
      if ((n = /^P\(A\) = (.+)$/.exec(s))) return bang(xsE(om, A), ps(n[1]));
      if ((n = /^P\(AB\) = (.+)$/.exec(s))) return bang(xsE(om, giao(A, B)), ps(n[1]));
      if ((n = /^P\(A\) · P\(B\) = (.+)$/.exec(s))) return bang(nhan(xsE(om, A), xsE(om, B)), ps(n[1]));
      assert.equal(s, "A và B là hai biến cố độc lập"); return docLap(om, A, B); }); } },
  { has: "Một cửa hàng lắp hai camera an ninh", right: (q) => { const [a, b] = ps2(q, /với xác suất ([\d,]+), camera thứ hai với xác suất ([\d,]+)\./); return pW(hai(a, b), (o) => o.a || o.b); } },
  { has: "Trong một loạt sút luân lưu", right: (q) => { const [a, b] = ps2(q, /Phát ghi bàn với xác suất ([\d,]+), Khang ghi bàn với xác suất ([\d,]+) và/); return pW(hai(a, b), (o) => o.a !== o.b); } },
  { has: "Một người ném phi tiêu hai lần", right: (q) => { const [p] = ps2(q, /với xác suất ([\d,]+) và kết quả/); return pW(hai(p, p), (o) => o.a || o.b); } },
  { has: "Biết A, B là hai biến cố độc lập, P(A) = 0,4", right: (q) => { const [a, u] = ps2(q, /P\(A\) = ([\d,]+) và P\(A ∪ B\) = ([\d,]+)\./), b = chia(tru(u, a), tru(MOT, a));
    assert.ok(bang(pW(hai(a, b), (o) => o.a || o.b), u), "thử lại P(A ∪ B)"); return b; } },
);
const sv = (x) => "(" + x.toFixed(12).replace(".", ",") + ")"; // số viết kiểu Việt Nam để bộ đọc biểu thức đọc được
// Chương IX: đạo hàm tính bằng sai phân (Richardson), so với biểu thức trong lựa chọn tại nhiều điểm; số đưa về phân số mẫu nhỏ
CHECKS.push(
  // Bài 31. Định nghĩa và ý nghĩa của đạo hàm
  { has: "Theo định nghĩa, đạo hàm của hàm số f(x) tại điểm x₀", right: (q) => { const f = (x) => x ** 3 + 2 * x, c = 1.3, dung_ = 3 * c * c + 2;
    return theo(q, /^(.+)$/, (k) => { const g = bt(k[1].replace(/f\(x₀\)/g, "v").replace(/f\(x\)/g, "u").replace(/x₀/g, "c"));
      return [1e-6, -1e-6].every((h) => Math.abs(g({ x: c + h, c, u: f(c + h), v: f(c) }) - dung_) < 1e-4); }); } },
  { has: "Một xe điện chạy thử trên một đoạn đường thẳng", right: (q) => { const s = hamCua(q, /là s\(t\) = (.+) \(mét\)/, "t"), d = soD(q, /đã đi được (\d+) m\./), t = nghiemSo((x) => s(x) - d, 0, 100);
    assert.equal(t.length, 1); return snap(dh(s, t[0])); } },
  { has: "Đồ thị (C) của hàm số y = 2x³ − 5x có tiếp tuyến", right: (q) => snap(dh(hamCua(q, /hàm số y = (.+) có tiếp tuyến/), soD(q, /hoành độ (\d+)\./))) },
  { has: "Cho hàm số y = x³ − 6x + 1 có đồ thị (C)", essay: (q) => { const f = hamCua(q, /hàm số y = (.+) có đồ thị/), x0 = soD(q, /hoành độ bằng (\d+)\. Lập/), k = snap(dh(f, x0)), b = snap(f(x0) - toNum(k) * x0);
    const S = F(Math.abs(toNum(b)) * Math.abs(toNum(b)) * 1000, Math.abs(toNum(k)) * 2 * 1000), pt = "y = " + fmtSo(k) + "x " + (toNum(b) < 0 ? "− " + fmtSo(-toNum(b)) : "+ " + fmtSo(b));
    essayCheck(q, ["y′(2) = " + fmtSo(k), pt, S.n + "/" + S.d], ["Đáp số: a) y′(2) = " + fmtSo(k) + "; b) " + pt + "; c) " + S.n + "/" + S.d + "."]); } },
  { has: "Quãng đường một vật đi được (theo một đường thẳng) sau t giây", right: (q) => { const s = (t) => t ** 3 + 2 * t, t0 = 1.5, v = dh(s, t0);
    return theo(q, /^(.+)$/, (k) => Math.abs(so1(k[1].replace(/s′\(t₀\)/g, sv(dh(s, t0))).replace(/s′\(0\)/g, sv(dh(s, 0))).replace(/s\(t₀\)/g, sv(s(t0))).replace(/t₀/g, sv(t0))) - v) < 1e-6); } },
  { has: "Tính đạo hàm của hàm số f(x) = 3x² − x tại điểm", right: (q) => snap(dh(hamCua(q, /f\(x\) = (.+) tại điểm/), soD(q, /x₀ = (\d+)\./))) },
  { has: "Đồ thị hàm số y = x² − 5x + 3 đi qua điểm M(2; −3)", right: (q) => { const f = hamCua(q, /hàm số y = (.+) đi qua/), m = lay(q, /M\((.+); (.+)\)\./), x0 = so1(m[1]);
    assert.ok(gan(f(x0), so1(m[2])), "M thuộc đồ thị"); const k = dh(f, x0), g = (x) => k * (x - x0) + f(x0); return theo(q, /^y = (.+)$/, (kk) => cungHam(f1(kk[1]), g)); } },
  { has: "Hình vẽ là đồ thị của hàm số f(x) = x² − 4x + 5, cát tuyến MN", hinh: true, right: (q) => { const f = hamCua(q, /hàm số f\(x\) = (.+), cát tuyến/), r = doc(q, docTiep, "hình");
    assert.ok(khopDoThi(r.g, f), "đồ thị là của f"); const M = lay(q, /M\((\d+); (\d+)\)/).slice(1).map(Number), N = lay(q, /N\((\d+); (\d+)\)/).slice(1).map(Number);
    [M, N].forEach((p) => assert.ok(gan(f(p[0]), p[1]), "điểm thuộc đồ thị")); assert.ok(gan(r.diem.M[0], M[0]) && gan(r.diem.M[1], M[1]) && gan(r.diem.N[0], N[0]) && gan(r.diem.N[1], N[1]), "M, N vẽ đúng chỗ");
    const cat = r.thang.find((d) => d.stroke === "ioe"), tt = r.thang.find((d) => d.stroke === "moc"); assert.ok(cat && tt && r.thang.length === 2 && tt.nhan === "d", "một cát tuyến, một tiếp tuyến tên d");
    assert.ok(quaDiem(cat, M) && quaDiem(cat, N), "cát tuyến đi qua M, N"); assert.ok(quaDiem(tt, M) && Math.abs(tt.k - dh(f, M[0])) < 0.01, "tiếp tuyến tại M có hệ số góc f′(xM)");
    const d = { k: dh(f, M[0]), b: f(M[0]) - dh(f, M[0]) * M[0] };
    return q.o.map((s) => { let m;
      if ((m = /^Hệ số góc của cát tuyến MN bằng (.+)$/.exec(s))) return gan((N[1] - M[1]) / (N[0] - M[0]), so1(m[1]));
      if ((m = /^f′\((\d+)\) = (.+)$/.exec(s))) return gan(dh(f, +m[1]), so1(m[2]));
      if (s === "Tiếp tuyến d đi qua điểm N") return quaDiem(d, N);
      m = /^Tiếp tuyến d đi qua điểm \((.+); (.+)\)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); return quaDiem(d, [so1(m[1]), so1(m[2])]); }); } },
  { has: "Đồ thị hàm số y = x³ − 4x² + 1 có tiếp tuyến d", right: (q) => { const f = hamCua(q, /hàm số y = (.+?) có tiếp tuyến/), x0 = soD(q, /hoành độ bằng (\d+)\. Hỏi/); return snap(f(x0) - dh(f, x0) * x0); } },
  { has: "Nhiệt độ ngoài trời (°C) của một ngày", right: (q) => { const T_ = hamCua(q, /bởi T\(t\) = (.+) với 0/, "t"), gio = soD(q, /lúc (\d+) giờ sáng\.$/) - soD(q, /t giờ sau (\d+) giờ sáng/); return snap(dh(T_, gio)); } },
  { has: "Điện lượng truyền trong một dây dẫn sau t giây", right: (q) => snap(dh(hamCua(q, /là Q\(t\) = (.+) \(C\)/, "t"), soD(q, /thời điểm t = (\d+)\./))) },
  // Bài 32. Các quy tắc tính đạo hàm
  { has: "Đạo hàm của hàm số y = x⁴ − 5x² + 3x là", right: (q) => theoDH(q, hamCua(q, /hàm số y = (.+) là$/)) },
  { has: "Đạo hàm của hàm số y = (5x − 2)/(x + 3) là", right: (q) => theoDH(q, hamCua(q, /hàm số y = (.+) là$/)) },
  { has: "Đạo hàm của hàm số y = cos 5x là", right: (q) => theoDH(q, hamCua(q, /hàm số y = (.+) là$/)) },
  { has: "Đạo hàm của hàm số y = eˣ + ln x là", right: (q) => theoDH(q, hamCua(q, /hàm số y = (.+) là$/), DUONG) },
  { has: "Đạo hàm của hàm số y = x · sin x là", right: (q) => theoDH(q, hamCua(q, /hàm số y = (.+) là$/)) },
  { has: "Một cabin của vòng quay mặt trời", right: (q) => dh(hamCua(q, /độ cao h\(t\) = (.+) \(mét\)/, "t"), soD(q, /tại thời điểm t = (\d+) \(làm tròn/)) },
  { has: "Cho hàm số f(x) = (x − 1)eˣ. Mỗi ý", right: (q) => { const f = hamCua(q, /f\(x\) = (.+)\. Mỗi ý/);
    return q.o.map((s) => { let m;
      if ((m = /^f′\(x\) = (.+)$/.exec(s))) return cungHam((x) => dh(f, x), f1(m[1]));
      if ((m = /^f′\((\d+)\) = (.+)$/.exec(s))) return Math.abs(dh(f, +m[1]) - so1(m[2])) < 1e-7;
      assert.equal(s, "f′(x) > 0 với mọi x > 0"); return khoang(1, 400).every((k) => dh(f, k / 40) > 0); }); } },
  { has: "Một máy photocopy được mua mới", right: (q) => -dh(hamCua(q, /định giá V\(t\) = (.+) \(triệu đồng\)/, "t"), soD(q, /tại thời điểm t = (\d+) \(làm tròn/)) },
  { has: "Cho hàm số f(x) = √x + 2x. Tính f′(9)", right: (q) => snap(dh(hamCua(q, /f\(x\) = (.+)\. Tính/), soD(q, /Tính f′\((\d+)\)/))) },
  { has: "Cho hàm số f(x) = (2x² − 7)³. Tính f′(2)", right: (q) => snap(dh(hamCua(q, /f\(x\) = (.+)\. Tính/), soD(q, /Tính f′\((\d+)\)/))) },
  { has: "Chi phí (nghìn đồng) để một xưởng làm x chiếc bánh", right: (q) => snap(dh(hamCua(q, /là C\(x\) = (.+)\. Tính/), soD(q, /khi x = (\d+)\./))) },
  { has: "Khi sạc một chiếc điện thoại đã hết pin", right: (q) => dh(hamCua(q, /là Q\(t\) = (.+)\. Tính/, "t"), soD(q, /tại thời điểm t = (\d+) \(làm tròn/)) },
  // Bài 33. Đạo hàm cấp hai
  { has: "Cho hàm số y = x³ − 4x² + 7x. Đạo hàm cấp hai", right: (q) => theoDH2(q, hamCua(q, /hàm số y = (.+)\. Đạo hàm/)) },
  { has: "Một robot nhỏ di chuyển dọc theo một vạch kẻ thẳng", right: (q) => snap(dh2(hamCua(q, /là s\(t\) = (.+) \(mét\)/, "t"), soD(q, /tại thời điểm t = (\d+)\./))) },
  { has: "Cho hàm số f(x) = x⁵ − 4x³ + 7x. Tính f″(2)", right: (q) => snap(dh2(hamCua(q, /f\(x\) = (.+)\. Tính/), soD(q, /Tính f″\((\d+)\)/))) },
  { has: "Cho hàm số y = cos 6x. Khi đó y″ bằng", right: (q) => theoDH2(q, hamCua(q, /hàm số y = (.+)\. Khi đó/)) },
  { has: "Cho hàm số y = ln x. Khi đó y″ bằng", right: (q) => theoDH2(q, hamCua(q, /hàm số y = (.+)\. Khi đó/), DUONG) },
  { has: "Cho hàm số f(x) = e³ˣ. Tính f″(0)", right: (q) => snap(dh2(hamCua(q, /f\(x\) = (.+)\. Tính/), soD(q, /Tính f″\((\d+)\)/))) },
  { has: "Vị trí của một vật trên một đường thẳng tại thời điểm t", right: (q) => { const f = (t) => t ** 3 + 2 * t * t - t, t0 = 1.2, a = dh((t) => dh(f, t), t0); // gia tốc là đạo hàm của vận tốc
    return theo(q, /^(.+)$/, (k) => Math.abs(so1(k[1].replace(/f″\(t\)/g, sv(dh2(f, t0))).replace(/f′\(t\)/g, sv(dh(f, t0))).replace(/f\(t\)/g, sv(f(t0))).replace(/\bt\b/g, sv(t0))) - a) < 1e-5); } },
  { has: "Cho hàm số f(x) = x⁴ − 6x² + 1. Mỗi ý", right: (q) => { const f = hamCua(q, /f\(x\) = (.+)\. Mỗi ý/), f2 = (x) => dh2(f, x);
    return q.o.map((s) => { let m;
      if ((m = /^f″\(x\) = (.+)$/.exec(s))) return cungHam(f2, f1(m[1]));
      if ((m = /^f″\((\d+)\) = (.+)$/.exec(s))) return Math.abs(f2(+m[1]) - so1(m[2])) < 1e-5;
      m = /^Phương trình f″\(x\) = 0 có (\S+) nghiệm$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); return nghiemSo(f2, -20, 20, 20000).length === { một: 1, hai: 2, ba: 3 }[m[1]]; }); } },
  { has: "Cho hàm số f(x) = x · ln x. Tính f″(0,2)", right: (q) => snap(dh2(hamCua(q, /f\(x\) = (.+)\. Tính/), soD(q, /Tính f″\(([\d,]+)\)/))) },
  { has: "Một chất điểm dao động có li độ x(t) = 3sin(πt)", right: (q) => { const a = dh2(hamCua(q, /li độ x\(t\) = (.+) \(cm\)/, "t"), soD(q, /thời điểm t = ([\d,]+) giây/));
    return theo(q, /^(.+) cm\/s²$/, (k) => Math.abs(so1(k[1]) - a) < 1e-5); } },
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
        assert.ok(Math.abs(a - lamTron(toNum(want), k)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want) + " ≈ " + lamTron(toNum(want), k));
        assert.ok(q.x.includes("≈ " + fmtDec(toNum(want), k)), "lời giải ghi “≈ " + fmtDec(toNum(want), k) + "”");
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối năm của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "11-toan.js" && /^toan11-ck2-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối năm nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => hinh.filter((q) => re.test(q.svg)).length;
  assert.ok(loai(/<title>Sơ đồ Venn/) >= 1 && loai(/<title>Sơ đồ hình cây/) >= 1 && loai(/<title>Đồ thị của hàm số[^<]*cát tuyến[^<]*tiếp tuyến/) >= 1 && loai(/<title>(Hình chóp|Tứ diện)/) >= 2
    && hinh.some((q) => /stroke-dasharray/.test(q.svg) && /<title>(Hình|Tứ diện)/.test(q.svg)), "thiếu loại hình: sơ đồ Venn, sơ đồ hình cây, đồ thị có cát tuyến và tiếp tuyến, hình chóp (tứ diện) có nét khuất"); }

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// phần ôn: đúng tám chữ chủ đề của kho giữa kì II (Bài 18–27); phần trọng tâm: sáu chủ đề theo tên Bài 28–33
const gk2 = bank(GK2); assert.ok(gk2, "thiếu kho giữa kì II");
const ON = Object.keys(gk2.pool.matrix), MOI = ["Biến cố hợp, biến cố giao, biến cố độc lập", "Công thức cộng xác suất", "Công thức nhân xác suất cho hai biến cố độc lập",
  "Định nghĩa và ý nghĩa của đạo hàm", "Các quy tắc tính đạo hàm", "Đạo hàm cấp hai"];
assert.deepEqual(CHU_DE, ON.concat(MOI), "14 chủ đề: tám chủ đề ôn của kho giữa kì II rồi sáu chủ đề theo tên Bài 28–33");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(MOI), nhomCD(ON)], [13, 12], "13 câu Bài 28–33, 12 câu ôn Bài 18–27");
CHU_DE.forEach((t) => assert.ok(("chu-de:11:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận; câu riêng: mỗi ô ôn thêm đúng số câu ô đó rút, chủ đề trọng tâm thêm nhiều hơn
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
ON.forEach((t) => assert.deepEqual([1, 2, 3].map((l) => mine.filter((q) => q.topic === t && q.lv === l).length), M[t], "câu riêng phần ôn không đúng ma trận ở chủ đề " + t));
assert.ok(mine.filter((q) => MOI.includes(q.topic)).length >= 30, "phần lớn câu riêng cho sáu chủ đề trọng tâm");
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ; ô không rút thì không có câu
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà có câu`); return; }
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// chủ đề nào cũng có ít nhất 10 câu chấm tự động trong các kho Toán 11 (Quy định chung, ý “Chủ đề đủ câu”); phần trọng tâm chưa có ở kho
// nào khác nên đủ 10 câu ngay trong kho này
const tuDong = (t, f) => BANKS.filter((b) => b.grade === 11 && b.subject === "Toán" && f(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length;
CHU_DE.forEach((t) => assert.ok(tuDong(t, () => true) >= 10, "chủ đề “" + t + "” chỉ có " + tuDong(t, () => true) + " câu chấm tự động"));
MOI.forEach((t) => assert.ok(tuDong(t, (b) => /^toan11-ck2-/.test(b.id)) >= 10, "chủ đề trọng tâm “" + t + "” chưa đủ 10 câu chấm tự động trong kho cuối năm"));
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu của phần trọng tâm, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length <= 2 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, "kho: 1–2 câu tự luận");
assert.ok(dem((q) => q.type === "essay" && MOI.includes(q.topic)) === dem((q) => q.type === "essay"), "câu tự luận là bài toán xác suất, tiếp tuyến (phần trọng tâm)");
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
// đáp án không trùng đáp án câu cùng chủ đề (đề “Ôn chủ đề” rút chung câu của kho này và, với tám chủ đề ôn, của kho giữa kì II)
{ const kq = (q) => (q.type === "mc" ? "mc:" + gocChu(q.o[0]) : q.type === "num" ? "num:" + toNum(typeof q.ans === "number" ? q.ans : fr(q.ans)) + (q.unit || "") : null);
  CHU_DE.forEach((t) => { const ds = pool.questions.concat(gk2.questions).filter((q) => q.topic === t && kq(q)).map((q) => kq(q)); const lap = ds.filter((k, i) => ds.indexOf(k) !== i);
    assert.deepEqual(lap, [], "đáp án trùng câu cùng chủ đề “" + t + "”"); }); }

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-ck2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một câu mỗi
   ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm cùng một ô
   rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đề “Ôn chủ đề” của tám chủ đề ôn rút chung câu của kho này và kho giữa kì II,
   nên xét thêm mọi cặp câu cùng chủ đề của hai kho. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm ở vị trí kết quả
   của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm
   xem, danh sách đã xem ghi ở DA_XEM, DA_XEM_CHU_DE. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:^](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan11-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "ck2-ngau-nhien#" + (i + 1)));
gk2.pool.from.concat(GK2).forEach((id) => bank(id).questions.filter((q) => id !== GK2 || q.src === GK2).forEach((q, i) => ten.set(q.q, id.replace("toan11-", "") + "#" + (i + 1))));
const gk2Q = gk2.questions.filter((q) => ON.includes(q.topic));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = [], cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^\d{1,3}°$/.test(a)) so_.push(val(a.replace("°", "")));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+(\/\d+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*(?:,\d+)?/g) || []).forEach((x) => (/,/.test(x) ? kq.push(x) : so_.push(val(x))));
    else if (q.type === "num") them_(typeof q.ans === "number" ? fmtDec(q.ans, Math.round(q.ans * 100) % 10 ? 2 : Math.round(q.ans * 10) % 10 ? 1 : 0) : q.ans); else if (q.type === "mc") them_(q.o[0]);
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
// đã xem (Phiên N11-ck2-toan); có cả dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án là biểu thức)
const DA_XEM = [
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án): số đếm nhỏ, số cho sẵn, số trong phép tính
  // của lời giải, tên đỉnh, cạnh, mặt phẳng (AC, CD, (SAC)), kí hiệu ℝ, số mũ 3/4 của câu luỹ thừa ở kho giữa kì II, số 14 của sơ đồ Venn
  // (de1#16, không cho biết số ngày ở de1#5), 90° của câu khác; cụm chung về quan hệ vuông góc (“hai đường thẳng”, “vuông góc với”, “góc
  // với mặt”, dấu hiệu đường thẳng vuông góc với mặt phẳng nêu ở lời giải câu khác cùng chủ đề), về tính đơn điệu của hàm số mũ, lôgarit
  // (“nghịch biến trên”, “y = log₀”: cơ số khác), “x + x”, “song song”; đã xem tay, không lộ
  "ck2-de1#16 → ck2-de1#5: 14", "ck2-de1#4 → ck2-de1#20: 8", "ck2-de2#19 → ck2-de2#2: 6", "ck2-de2#20 → ck2-de2#2: 6",
  "ck2-ngau-nhien#22 → ck2-ngau-nhien#1: 7", "ck2-ngau-nhien#17 → ck2-ngau-nhien#5: 15", "ck2-ngau-nhien#7 → ck2-ngau-nhien#6: hai đường thẳng",
  "ck2-ngau-nhien#6 → ck2-ngau-nhien#9: vuông góc với", "ck2-ngau-nhien#6 → ck2-ngau-nhien#9: góc với mặt", "ck2-ngau-nhien#12 → ck2-ngau-nhien#17: 18",
  "ck2-ngau-nhien#24 → ck2-ngau-nhien#18: 8", "ck2-ngau-nhien#10 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#15 → ck2-ngau-nhien#37: 1",
  "ck2-ngau-nhien#23 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#25 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#28 → ck2-ngau-nhien#37: 1",
  "ck2-ngau-nhien#30 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#39 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#40 → ck2-ngau-nhien#37: 1",
  "ck2-ngau-nhien#45 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#48 → ck2-ngau-nhien#37: 1", "ck2-ngau-nhien#49 → ck2-ngau-nhien#37: 1",
  "ck2-ngau-nhien#49 → ck2-ngau-nhien#41: x + x", "ck2-ngau-nhien#24 → ck2-ngau-nhien#42: 24", "ck2-ngau-nhien#2 → ck2-ngau-nhien#43: 9",
  "ck2-ngau-nhien#12 → ck2-ngau-nhien#43: 9", "ck2-ngau-nhien#46 → ck2-ngau-nhien#43: 9", "ck2-ngau-nhien#2 → ck2-ngau-nhien#46: 9",
  "ck2-ngau-nhien#12 → ck2-ngau-nhien#46: 9", "ck2-ngau-nhien#43 → ck2-ngau-nhien#46: 9", "gk2-ngau-nhien#12 → ck2-de1#3: y = log₀",
  "gk2-de2#8 → ck2-de1#4: x = 5", "ck2-de1#9 → gk2-de1#18: sac", "ck2-de1#10 → gk2-de1#21: 3", "gk2-de1#1 → ck2-de2#1: 3 4", "ck2-de2#1 → gk2-de1#2: 2",
  "gk2-de2#4 → ck2-de2#1: 3 4", "ck2-de2#2 → gk2-de1#2: 2", "gk2-ngau-nhien#3 → ck2-de2#2: 6", "ck2-de2#3 → gk2-ngau-nhien#9: ℝ",
  "ck2-de2#7 → gk2-de2#12: cd", "ck2-de2#8 → gk2-de1#15: ac", "gk2-de1#3 → ck2-ngau-nhien#1: 7", "gk2-ngau-nhien#8 → ck2-ngau-nhien#1: 7",
  "gk2-de1#5 → ck2-ngau-nhien#3: biến trên ℝ", "gk2-de1#6 → ck2-ngau-nhien#3: hàm số nghịch", "gk2-de1#6 → ck2-ngau-nhien#3: số nghịch biến",
  "gk2-de1#6 → ck2-ngau-nhien#3: nghịch biến trên", "ck2-ngau-nhien#3 → gk2-ngau-nhien#9: ℝ", "gk2-ngau-nhien#12 → ck2-ngau-nhien#3: hàm số nghịch",
  "gk2-ngau-nhien#12 → ck2-ngau-nhien#3: số nghịch biến", "gk2-ngau-nhien#12 → ck2-ngau-nhien#3: nghịch biến trên",
  "ck2-de1#3 → ck2-ngau-nhien#3: nghịch biến trên", "ck2-de2#3 → ck2-ngau-nhien#3: biến trên ℝ", "ck2-ngau-nhien#4 → gk2-de1#10: 6",
  "gk2-de1#12 → ck2-ngau-nhien#6: hai đường thẳng", "gk2-de1#13 → ck2-ngau-nhien#6: hai đường thẳng", "ck2-ngau-nhien#6 → gk2-de1#13: song song",
  "gk2-de2#12 → ck2-ngau-nhien#6: hai đường thẳng", "gk2-de2#14 → ck2-ngau-nhien#6: hai đường thẳng",
  "gk2-ngau-nhien#23 → ck2-ngau-nhien#6: hai đường thẳng", "gk2-ngau-nhien#24 → ck2-ngau-nhien#6: góc với hai",
  "gk2-ngau-nhien#24 → ck2-ngau-nhien#6: với hai đường", "gk2-ngau-nhien#24 → ck2-ngau-nhien#6: hai đường thẳng",
  "gk2-ngau-nhien#24 → ck2-ngau-nhien#6: đường thẳng cắt", "gk2-ngau-nhien#24 → ck2-ngau-nhien#6: thẳng cắt nhau",
  "gk2-ngau-nhien#27 → ck2-ngau-nhien#6: hai đường thẳng", "gk2-ngau-nhien#28 → ck2-ngau-nhien#6: góc với hai",
  "gk2-ngau-nhien#28 → ck2-ngau-nhien#6: với hai đường", "gk2-ngau-nhien#28 → ck2-ngau-nhien#6: hai đường thẳng",
  "gk2-ngau-nhien#28 → ck2-ngau-nhien#6: đường thẳng cắt", "gk2-ngau-nhien#28 → ck2-ngau-nhien#6: thẳng cắt nhau",
  "ck2-de2#7 → ck2-ngau-nhien#6: hai đường thẳng", "ck2-ngau-nhien#7 → gk2-ngau-nhien#26: 90°", "ck2-ngau-nhien#8 → gk2-de1#15: ac",
  "gk2-de1#18 → ck2-ngau-nhien#9: vuông góc với", "gk2-de1#18 → ck2-ngau-nhien#9: góc với mặt", "gk2-de1#19 → ck2-ngau-nhien#9: vuông góc với",
  "gk2-de1#19 → ck2-ngau-nhien#9: góc với mặt", "gk2-de1#20 → ck2-ngau-nhien#9: vuông góc với", "gk2-de2#18 → ck2-ngau-nhien#9: vuông góc với",
  "gk2-de2#18 → ck2-ngau-nhien#9: góc với mặt", "gk2-de2#19 → ck2-ngau-nhien#9: vuông góc với", "gk2-de2#19 → ck2-ngau-nhien#9: góc với mặt",
  "gk2-de2#20 → ck2-ngau-nhien#9: vuông góc với", "gk2-ngau-nhien#35 → ck2-ngau-nhien#9: vuông góc với",
  "gk2-ngau-nhien#36 → ck2-ngau-nhien#9: vuông góc với", "gk2-ngau-nhien#36 → ck2-ngau-nhien#9: góc với mặt",
  "gk2-ngau-nhien#37 → ck2-ngau-nhien#9: vuông góc với", "gk2-ngau-nhien#37 → ck2-ngau-nhien#9: góc với mặt",
  "gk2-ngau-nhien#38 → ck2-ngau-nhien#9: vuông góc với", "gk2-ngau-nhien#40 → ck2-ngau-nhien#9: vuông góc với",
  "ck2-de1#9 → ck2-ngau-nhien#9: vuông góc với", "ck2-de1#9 → ck2-ngau-nhien#9: góc với mặt", "ck2-de2#9 → ck2-ngau-nhien#9: vuông góc với",
  "ck2-ngau-nhien#10 → gk2-de2#21: 4", "ck2-de2#14 → ck2-ngau-nhien#17: 18", "ck2-de1#25 → ck2-ngau-nhien#49: 5", "ck2-de2#24 → ck2-ngau-nhien#49: 5",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// cùng chủ đề với kho giữa kì II (đề “Ôn chủ đề”): chỉ xét cặp một câu của kho này, một câu của kho kia
const cuaKhoNay = (q) => pool.questions.includes(q);
const loCD = doLo(pool.questions.filter((q) => ON.includes(q.topic)).concat(gk2Q), (q) => ten.get(q.q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + loCD.chuLo.join("\n"));
const DA_XEM_CHU_DE = [
  // “x = 5” là phương án sai của gk2-de2#8 (log₃(x − 2) = 2); “song song” ở các phương án về cọc (hai đường thẳng song song, cọc không song song
  // với mặt sân) không cho biết hai cột đèn của gk2-de1#13; (SAC) là phương án sai của ck2-de1#9 (mặt phẳng vuông góc với (SAB)), không nói
  // (SAC) vuông góc với (ABCD) như gk2-de1#18
  "gk2-de2#8 lộ đáp án ck2-de1#4: x = 5", "ck2-ngau-nhien#6 lộ đáp án gk2-de1#13: song song", "ck2-de1#9 lộ đáp án gk2-de1#18: (SAC)",
];
assert.deepEqual(loCD.chuLo.filter((s_) => !DA_XEM_CHU_DE.includes(s_)), [], "đáp án bằng chữ có ở câu cùng chủ đề của kho giữa kì II đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD.lo, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Cho hàm số f(x) = e³ˣ. Tính f″(0)"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Một hộp quà có dạng hình chóp tứ giác đều"), gia(khac, "Thể tích bằng 364 cm³.")]), ["364"]);
  assert.deepEqual(thuLo([tim("Bạn Tú làm hai câu hỏi"), gia(khac, "Xác suất là 1/16.")]), ["1/16"]);
  assert.deepEqual(thuLo([tim("Một cửa hàng lắp hai camera an ninh"), gia(khac, "Khi đó P = 0,97.")]), ["0,97"]);
  assert.deepEqual(thuLo([tim("Một cửa hàng lắp hai camera an ninh"), gia(khac, "Ta có 0,97 · 2 = 1,94.")]), []); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với hình cố ý vẽ sai ---------- */
{
  const t = (s, E, v) => assert.ok(Math.abs(bt(s)(E || {}) - v) < 1e-9 * Math.max(1, Math.abs(v)), "bộ đọc biểu thức: " + s);
  t("−5sin 5x", { x: 0.3 }, -5 * Math.sin(1.5)); t("x cos x", { x: 2 }, 2 * Math.cos(2)); t("sin x + x cos x", { x: 1 }, Math.sin(1) + Math.cos(1)); t("xeˣ⁻¹ + 1/x", { x: 2 }, 2 * Math.E + 0.5);
  t("20 − 18cos(πt/15)", { t: 5 }, 20 - 18 * Math.cos(Math.PI / 3)); t("3sin(πt)", { t: 0.5 }, 3); t("100(1 − e^(−t/40))", { t: 40 }, 100 * (1 - 1 / Math.E)); t("e³ˣ", { x: 1 }, Math.E ** 3);
  t("13/(x + 3)²", { x: 1 }, 13 / 16); t("−1/x²", { x: 2 }, -0.25); t("0,8ᵈ", { d: 2 }, 0.64); t("x · ln x", { x: Math.E }, Math.E); t("sin²x + cos²x", { x: 0.7 }, 1);
  assert.ok(Math.abs(dh((x) => Math.exp(3 * x), 0.4) - 3 * Math.exp(1.2)) < 1e-8 && Math.abs(dh2((x) => Math.log(x), 0.2) + 25) < 1e-6, "sai phân");
  assert.ok(bang(snap(13 / 6), F(13, 6)) && snap(Math.PI) === Math.PI, "đưa số về phân số");
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const qV = tim("Khảo sát 50 khách hàng"); assert.throws(() => docVenn(qV.svg.replace('<text x="154" y="107"', '<text x="154" y="60"'), "thử"), /sát đường tròn/);
  assert.throws(() => docVenn(qV.svg.replace('<text x="154" y="107"', '<text x="90" y="107"'), "thử"), /hai số cùng một miền/);
  assert.throws(() => docVenn(qV.svg.replace(/<circle [^>]*r="62"[^>]*\/>/, ""), "thử"), /hai hình tròn/);
  const qC = tim("Bạn Thu đi học bằng xe buýt"); assert.throws(() => docCayXS(qC.svg.replace(/>0,4</, ">0,5<"), "thử"), /cộng lại bằng 1/);
  assert.throws(() => docCayXS(qC.svg.replace(/(<line x1=")([\d.]+)(" y1="[\d.]+" x2="228")/, (m, a, x, b) => a + (+x + 9) + b), "thử"), /không nối hai nút/);
  const qT = tim("Hình vẽ là đồ thị của hàm số f(x) = x² − 4x + 5, cát tuyến MN"), rT = docTiep(qT.svg, "thử"), tt = rT.thang.find((d) => d.stroke === "moc");
  assert.ok(Math.abs(tt.k - 2) < 0.01 && Math.abs(tt.b + 4) < 0.02 && quaDiem(rT.thang.find((d) => d.stroke === "ioe"), [4, 5]), "đọc tiếp tuyến, cát tuyến");
  const qK = tim("Cho tứ diện OABC có OA ⊥ OB"), cu = qK.svg.match(/<line [^>]*stroke-dasharray="5 4"\/>/)[0];
  assert.throws(() => kiemKhoi(qK.svg.replace(cu, cu.replace(' stroke-width="1.5" stroke-dasharray="5 4"', ' stroke-width="2"')), P_OABC, TU_DIEN.f, TU_DIEN.e, [], "thử"), /cạnh khuất/);
  const qS = tim("đáy ABCD là hình chữ nhật với AB = 3, AD = 2; SA ⊥ (ABCD)"), PS = chopDay(chuNhat(3, 2), [0, 0, 2 * Math.sqrt(3)]);
  assert.throws(() => kiemKhoi(qS.svg.replace(/(<circle cx=")([\d.]+)/, (m, a, x) => a + (+x + 6)), PS, CHOP4.f, CHOP4.e, [], "thử"), /không khớp|nhãn|đoạn/);
  assert.throws(() => kiemKhoi(qS.svg, Object.assign({}, PS, { C: [3, 2.6, 0] }), CHOP4.f, CHOP4.e, [], "thử"), /không khớp|không phẳng/);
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
  const bang_ = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang_(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H_ = bang_(chuDs.get(ds), k, () => { const hs_ = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs_.reduce((a, h) => a + h.length, 0)); let i = 0; hs_.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H_, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...CHU_DE, "luỹ thừa với số mũ thực", "lôgarit", "hàm số mũ", "hàm số lôgarit", "phương trình mũ", "phương trình lôgarit", "bất phương trình mũ",
  "bất phương trình lôgarit", "hai đường thẳng vuông góc", "đường thẳng vuông góc với mặt phẳng", "phép chiếu vuông góc", "góc giữa đường thẳng và mặt phẳng",
  "hai mặt phẳng vuông góc", "mỗi ý sau đúng hay sai", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng phần mười", "làm tròn kết quả đến hàng đơn vị",
  "trình bày lời giải", "khẳng định nào dưới đây đúng", "khẳng định nào dưới đây là đúng", "khẳng định nào sau đây đúng", "mệnh đề nào dưới đây đúng",
  // tên gọi, thuật ngữ của Bài 18–27 và cách hỏi chung của môn (như tests/toan11-gk2.js)
  "với a là số thực dương", "là số thực dương", "tập xác định của hàm số", "tập giá trị của hàm số", "tập nghiệm của bất phương trình", "tập nghiệm của phương trình",
  "nghiệm của phương trình", "đồng biến trên khoảng", "nghịch biến trên khoảng", "đồng biến trên", "nghịch biến trên", "đồ thị của hàm số", "đi qua điểm", "lôgarit thập phân",
  "lôgarit tự nhiên", "góc giữa hai đường thẳng", "góc giữa hai mặt phẳng", "góc nhị diện", "góc phẳng nhị diện", "vuông góc với mặt phẳng", "vuông góc với mặt đáy",
  "vuông góc với đáy", "khoảng cách từ điểm", "khoảng cách giữa hai đường thẳng", "là hình chiếu vuông góc của", "hình chiếu vuông góc của", "hình chóp s abcd có đáy abcd là",
  "hình chóp s abcd có đáy là", "hình chóp s abc có", "hình chóp tứ giác đều s abcd", "hình chóp tứ giác đều", "hình lập phương abcd a b c d", "hình hộp chữ nhật abcd a b c d",
  "hình lăng trụ đứng abc a b c", "hình lăng trụ đứng", "đáy abc là tam giác vuông tại", "đáy abcd là hình vuông", "đáy abcd là hình chữ nhật", "tam giác abc vuông tại",
  "là trung điểm của", "vuông góc với hai đường thẳng cắt nhau", "thể tích của khối chóp", "thể tích của khối lăng trụ", "thể tích khối chóp", "thể tích khối lăng trụ",
  "diện tích đáy", "chiều cao", "tính số đo góc giữa", "mặt phẳng nào dưới đây", "đường thẳng nào dưới đây", "tính giá trị của biểu thức", "cạnh đáy bằng", "khoảng cách từ",
  "tạo với mặt phẳng", "tạo với mặt đáy", "là góc phẳng của góc nhị diện", "tứ diện đều",
  // tên gọi, thuật ngữ của Bài 28–33 và cách nói chung của bài xác suất, đạo hàm
  "biến cố hợp", "biến cố giao", "biến cố độc lập", "hai biến cố độc lập", "hai biến cố xung khắc", "biến cố xung khắc", "biến cố đối", "công thức cộng xác suất",
  "công thức nhân xác suất", "xác suất cần tìm là", "tính xác suất để", "chọn ngẫu nhiên một", "lấy ngẫu nhiên một", "kết quả thuận lợi", "không gian mẫu", "độc lập với nhau",
  "không ảnh hưởng tới", "có thể cùng xảy ra", "không thể cùng xảy ra", "đạo hàm của hàm số", "đạo hàm cấp hai", "tiếp tuyến của đồ thị hàm số", "tiếp tuyến của đồ thị",
  "phương trình tiếp tuyến", "hệ số góc của tiếp tuyến", "tại điểm có hoành độ", "vận tốc tức thời", "gia tốc tức thời", "cường độ tức thời", "tốc độ thay đổi tức thời",
  "quy tắc đạo hàm của một tích", "quy tắc đạo hàm của một thương", "viết kết quả dưới dạng phân số", "giới hạn hữu hạn", "khi và chỉ khi", "tại thời điểm", "xét các biến cố", "đồ thị hàm số"]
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
  // biểu thức sau “y =”, “f(x) =”, “s(t) =”, … và vế trái của phương trình mũ, lôgarit không là của ví dụ, bài tập trong sách Toán 11 (dò
  // trong chữ OCR đã bỏ khoảng trắng; chữ nhỏ trên, dưới dòng khớp một kí tự bất kì hoặc không có vì chữ OCR hay đọc sai số mũ, cơ số)
  const toan = SACH.filter((f) => /toan-11/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|");
  const NHO = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ˣᵗⁿᵈᵐ₀₁₂₃₄₅₆₇₈₉";
  const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => (NHO.includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
  const hamSach = new Set();
  kho.forEach((q) => chu(q).forEach((s) => {
    for (const m of s.matchAll(/(?:y|f\(x\)|g\(x\)|[A-Za-z]\(t\)|[A-Z]\(x\)|[A-Z]\(n\)) = ([^.,;:|?]+?)(?=[.,;:|?]| trên| có| với| và| là| khi| bằng| đạt| đồng| nghịch| tại| \(|$)/g)) {
      const e = m[1].trim(); if (/\d/.test(e) && e.replace(/\s+/g, "").length >= 5 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); }
    for (const m of s.matchAll(/((?:log|ln|\d|\()[^.,;:?]*?[ˣᵗ⁽^(][^.,;:?]*? (?:=|<|>|≤|≥) [^.,;:?]+?)(?=[.,;:?]| là| có| \(|$)/g)) {
      const e = m[1].trim(); if (/[ˣlog]/.test(e) && e.replace(/\s+/g, "").length >= 7 && mauHam(e).test(toan)) hamSach.add(ten.get(q.q) + ": " + e); }
  }));
  assert.deepEqual([...hamSach], [], "biểu thức, phương trình trùng của ví dụ, bài tập trong sách Toán 11");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng
   đề bài câu của 9-toan.js, 10-toan.js, 12-toan.js (cả các đề thi thử tốt nghiệp có câu lớp 11) hay kho Toán 11 giữa kì II ---------- */
{
  const ngoai = (b) => !(b.file === "11-toan.js" && /^toan11-ck2-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const ganKho = BANKS.filter((b) => ["9-toan.js", "10-toan.js", "12-toan.js"].includes(b.file) || (b.file === "11-toan.js" && /^toan11-gk2-/.test(b.id))).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(ganKho, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 10-toan.js, 12-toan.js, kho Toán 11 giữa kì II");
  // đề bài các câu trong kho không có chuỗi 6 từ nào trùng nhau (Rút ra N10-gk2-van: mỗi câu một cách hỏi)
  const cung = pool.questions.map((q) => ({ id: ten.get(q.q), s: " " + khongDau(q.q) + " " }));
  const lap = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => cung.filter((o) => o.id !== ten.get(q.q) && o.s.includes(" " + c + " ")).map((o) => [ten.get(q.q), o.id].sort().join(" ~ ") + ": " + c))))];
  assert.deepEqual(lap, [], "đề bài hai câu trong kho có chuỗi 6 từ trùng nhau");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (13 câu Bài 28–33, 12 câu ôn); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
