// Tính lại đáp án ngân hàng Toán 11 giữa kì I (data/banks/11-toan.js): hai đề cố định toan11-gk1-de1, toan11-gk1-de2 và các câu
// riêng của đề ngẫu nhiên toan11-gk1-ngau-nhien (Phiên N11-gk1-toan; Toán 11 tập một, Bài 1–9, Chương I–III). Bộ đọc số hữu tỉ, biểu
// thức có sin, cos, tan, cot, phương trình lượng giác giải bằng số, số đặc trưng của mẫu số liệu ghép nhóm chép từ tests/toan11-ck1.js; phần
// so với kho cuối kì I cùng chủ đề theo tests/toan10-gk1.js. Mỗi câu khớp đúng một mục kiểm tra (theo chữ has trong đề bài), mục đó
// đọc số liệu, biểu thức trong đề (hay trong hình) rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả), đúng/sai 4 ý a (từng
// ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Chương I: góc lượng giác có cùng tia đầu, tia cuối, đổi đơn vị, giá trị lượng giác, đồng nhất thức (thử trên nhiều góc); tập xác định,
// khoảng đồng biến, chu kì, tính chẵn lẻ thử bằng số; phương trình lượng giác giải bằng số trên một đoạn rộng rồi so với các họ nghiệm
// (“x = 140° + k360° hoặc x = −100° + k360° (k ∈ ℤ)”), đếm nghiệm, cộng nghiệm trên khoảng. Chương II: số hạng, hệ thức truy hồi, tổng
// tính trực tiếp từng số hạng. Chương III: cỡ mẫu, số trung bình, trung vị, tứ phân vị, mốt theo công thức của sách, tần số chưa biết.
// Đọc lại hình: đường tròn lượng giác có hình chữ nhật MNPQ, đồ thị trên lưới (một hay nhiều nhánh, đường tiệm cận nét đứt, đường ngang),
// bảng tần số ghép nhóm hai, ba cột (có ô ghi x), biểu đồ tần số dạng cột (chiều cao cột khớp trục và số trên cột).
// Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 4 chủ đề (5 – 7 – 8 – 5 câu; hai đề cố định và câu riêng đều đúng ma trận; rút thử, đã làm
// hết một đề cố định thì không gặp lại câu của đề đó), chữ chủ đề như kho cuối kì I, câu tự luận chỉ ở ô Vận dụng (mỗi đề cố định một
// câu), đúng/sai 4 ý không lặp kiểu Đ/S, độ dài đáp án, nhãn chủ đề, phép tính viết trong lời giải đúng, chữ trong hình vừa khung và không
// đè nhau, dò lộ đáp án giữa mọi cặp câu và với lời dặn, giữa câu cùng chủ đề của kho này và kho cuối kì I (đề “Ôn chủ đề” rút chung),
// đáp án không trùng câu cùng chủ đề của kho đó, đề bài không gần trùng câu của kho cuối kì I, 9-toan.js, 10-toan.js, 12-toan.js, các kho
// Toán 11 khác, và nếu có ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; hàm số, dãy số, phương
// trình, bốn tần số liền nhau của bảng không là của sách Toán 11) và với câu của mọi kho khác.
// Chạy: node tests/toan11-gk1.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc, ở câu cùng chủ đề của kho cuối kì I;
// DO_SACH=1: in chuỗi 6 từ trùng chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan11-gk1-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản); số thực (number) khi có căn, π, giá trị lượng giác ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const isR = (v) => typeof v === "object";
const toNum = (v) => (isR(v) ? v.n / v.d : v);
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const neg = (a) => F(-a.n, a.d);
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => F(a.n * b.n, a.d * b.d);
const div = (a, b) => { assert.ok(b.n !== 0, "chia cho 0"); return F(a.n * b.d, a.d * b.n); };
const cmp = (a, b) => a.n * b.d - b.n * a.d;
const eq = (a, b) => cmp(a, b) === 0;
const gan = (a, b) => Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a)), Math.abs(toNum(b)));
// đọc một số viết như trong đề: "−3/7", "3", "1 800", "2,35"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// làm tròn x đến k chữ số sau dấu phẩy (chữ số bỏ đi ≥ 5 thì tăng); số ở sát ranh giới làm tròn thì báo lỗi
const lamTron = (x, k) => {
  const p = 10 ** k, t = Math.abs(toNum(x)) * p;
  if (!isR(x)) assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-4, "số ở sát ranh giới làm tròn: " + toNum(x));
  return (Math.sign(toNum(x)) * Math.floor(t + 0.5 + 1e-9)) / p;
};
const fmtDec = (x, k) => { const v = lamTron(x, k), s = Math.abs(v).toFixed(k).split("."); return (v < 0 ? "−" : "") + thou(s[0]) + (s[1] ? "," + s[1] : ""); };
// số viết kiểu Việt Nam, bỏ số 0 cuối: 2,5; −3; 1 200
const fmtSo = (x) => fmtDec(toNum(x), 6).replace(/(,\d*?)0+$/, "$1").replace(/,$/, "");

/* ---------- bộ đọc biểu thức số thực viết như trong đề ----------
   Phép toán + − · / và nhân ngầm (2x, 3cos α, (−1)ⁿ(2n + 1)); số mũ viết bằng chữ nhỏ trên dòng (x³, 0,92ⁿ⁻¹, sin²α); √ áp cho số hay nhóm
   đứng ngay sau; |…|; sin, cos, tan, cot áp cho nhóm trong ngoặc ngay sau hoặc cho tích ngay sau (cos 3x, sin 4x cos x = sin(4x) · cos(x));
   góc độ “50°”; hằng π; biến là một chữ cái Latin hoặc α. Trả về hàm (bảng giá trị của biến → số thực); không xác định thì trả về NaN,
   ±∞ hoặc số rất lớn (tan tại π/2 + kπ). */
const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ˣ": "x", "ⁿ": "n", "ᵏ": "k", "⁻": "−", "⁺": "+" };
const HAM = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: (x) => Math.cos(x) / Math.sin(x) };
function bt(src) {
  const s = String(src).replace(/\s+/g, " ").trim().replace(/-/g, "−");
  let i = 0;
  const peek = () => { while (s[i] === " ") i++; return s[i]; };
  const fail = (m) => { throw new Error("không đọc được biểu thức “" + src + "”: " + m + " ở vị trí " + i); };
  const laFn = () => { peek(); return /^(sin|cos|tan|cot)(?![a-z])/.exec(s.slice(i)); };
  const batDau = () => { const c = peek(); return c !== undefined && /[0-9a-zA-Zαπ√(|]/.test(c); };
  const expr = () => { let v = term(); for (;;) { const c = peek(); if (c === "+") { i++; const a = v, b = term(); v = (E) => a(E) + b(E); } else if (c === "−") { i++; const a = v, b = term(); v = (E) => a(E) - b(E); } else return v; } };
  const term = () => { let v = unary(); for (;;) { const c = peek();
    if (c === "·") { i++; const a = v, b = unary(); v = (E) => a(E) * b(E); }
    else if (c === "/" || c === ":") { i++; const a = v, b = unary(); v = (E) => a(E) / b(E); }
    else if (c !== "|" && batDau()) { const a = v, b = power(); v = (E) => a(E) * b(E); }
    else return v; } };
  const unary = () => { const c = peek(); if (c === "−") { i++; const a = unary(); return (E) => -a(E); } if (c === "+") { i++; return unary(); } return power(); };
  const mu = () => { let t = ""; while (s[i] && SUP[s[i]]) t += SUP[s[i++]]; return t ? bt(t) : null; };
  const luyThua = (b, e) => (E) => { const x = b(E), y = e(E); return x < 0 && !Number.isInteger(y) ? NaN : Math.pow(x, y); };
  const power = () => { const b = primary(), e = mu(); return e ? luyThua(b, e) : b; };
  // đối số của hàm lượng giác viết không ngoặc: tích các thừa số đứng liền, dừng trước hàm khác hay phép tính
  const doiSo = () => { if (peek() === "(") return primary(); let v = power(); while (peek() !== "|" && batDau() && !laFn()) { const a = v, b = power(); v = (E) => a(E) * b(E); } return v; };
  const primary = () => {
    const c = peek(), m = /^\d{1,3}(?: \d{3})+(?![\d,])|^\d+(?:,\d+)?/.exec(s.slice(i));
    if (m) { i += m[0].length; const v = +m[0].replace(/ /g, "").replace(",", "."); if (s[i] === "°") { i++; return () => (v * Math.PI) / 180; } return () => v; }
    const f = laFn();
    if (f) { i += 3; const e = mu(), a = doiSo(), h = HAM[f[1]], g = (E) => h(a(E)); return e ? luyThua(g, e) : g; }
    if (c === "π") { i++; return () => Math.PI; }
    if (c !== undefined && /[a-zA-Zα]/.test(c)) { i++; return (E) => { assert.ok(E && E[c] !== undefined, "biến " + c + " chưa có giá trị"); return E[c]; }; }
    if (c === "(") { i++; const v = expr(); if (peek() !== ")") fail("thiếu )"); i++; return v; }
    if (c === "|") { i++; const v = expr(); if (peek() !== "|") fail("thiếu |"); i++; return (E) => Math.abs(v(E)); }
    if (c === "√") { i++; const v = power(); return (E) => { const x = v(E); return x < 0 ? NaN : Math.sqrt(x); }; }
    return fail("kí tự lạ “" + (c || "") + "”");
  };
  const v = expr(); if (peek() !== undefined) fail("thừa “" + s.slice(i) + "”");
  return v;
}
const so1 = (s, E = {}) => { const v = bt(s)(E); assert.ok(Number.isFinite(v), "biểu thức không ra số: " + s); return v; };
const f1 = (s, x = "x", E = {}) => { const g = bt(s); return (v) => g(Object.assign({}, E, { [x]: v })); }; // hàm một biến
const xacDinh = (v) => Number.isFinite(v) && Math.abs(v) < 1e9;
const DO = 180 / Math.PI;

/* ---------- lựa chọn, mệnh đề ---------- */
const theo = (q, re, f) => { q.o.forEach((o) => assert.ok(re.test(o), "lựa chọn lạ: " + o)); const m = q.o.filter((o) => f(re.exec(o))); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng, có " + m.length + (m.length ? ": " + m.join(" | ") : "")); return m[0]; };
const theoSo = (q, v, dv = "") => theo(q, /^(.+)$/, (k) => { assert.ok(k[1].endsWith(dv), "lựa chọn thiếu đơn vị: " + k[1]); return gan(so1(k[1].slice(0, k[1].length - dv.length)), v); });
const lay = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m; };
const soDe = (q, re) => lay(q, re).slice(1).map((s) => so1(s));
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
// đúng/sai 4 ý: mỗi ý khớp đúng một mẫu của bảng [[mẫu, hàm]…]; hàm trả true/false
const yTF = (q, bang) => q.o.map((s) => { const m = bang.map(([re, f]) => [re.exec(s), f]).filter(([k]) => k); assert.equal(m.length, 1, "ý “" + s + "” cần khớp đúng một mẫu, có " + m.length); const v = m[0][1](m[0][0]); assert.ok(v === true || v === false, "không xét được ý “" + s + "”"); return v; });
const SS = { "=": (d) => Math.abs(d) < 1e-9, "<": (d) => d < -1e-9, ">": (d) => d > 1e-9, "≤": (d) => d < 1e-9, "≥": (d) => d > -1e-9 };
/* ---------- Chương I: hàm số, phương trình lượng giác ---------- */
// các điểm dễ không xác định của hàm số lượng giác, phân thức: bội của π/24, số nguyên, và một lưới lệch
const DIEM_THU = [...Array.from({ length: 193 }, (_, k) => ((k - 96) * Math.PI) / 24), ...Array.from({ length: 61 }, (_, k) => k - 30), ...Array.from({ length: 400 }, (_, k) => -20 + k * 0.1003 + 0.0117)];
const thuXD = (f) => DIEM_THU.filter((x) => xacDinh(f(x)) && xacDinh(f(-x)));
const hamLe = (f) => thuXD(f).every((x) => Math.abs(f(-x) + f(x)) < 1e-7);
const hamChan = (f) => thuXD(f).every((x) => Math.abs(f(-x) - f(x)) < 1e-7);
const laChuKi = (f, T) => { const X = DIEM_THU.filter((x) => xacDinh(f(x)) && Math.abs(f(x)) < 1e4); return X.length > 300 && X.every((x) => Math.abs(f(x + T) - f(x)) < 1e-6 * Math.max(1, f(x) ** 2)); };
// T là số dương nhỏ nhất có f(x + T) = f(x): thử T và mọi ước T/n (n = 2…12)
const chuKiNN = (f, T) => T > 0 && laChuKi(f, T) && Array.from({ length: 11 }, (_, k) => T / (k + 2)).every((t) => !laChuKi(f, t));
const giaTri = (f, a, b, N = 40000) => { let m = Infinity, M = -Infinity; for (let k = 0; k <= N; k++) { const v = f(a + ((b - a) * k) / N); m = Math.min(m, v); M = Math.max(M, v); } return [m, M]; };
// nghiệm của phương trình “vế trái = vế phải” trên [lo; hi]: mọi cực tiểu của |hiệu hai vế| trên lưới, tìm tiếp bằng chia ba, giữ nếu hiệu
// bằng 0 (bắt được cả nghiệm kép như sin x = 1)
const nghiemPT = (src, lo, hi, E = {}) => {
  const m = /^(.+?) = (.+)$/.exec(src.trim()); assert.ok(m, "không phải phương trình: " + src);
  const L = bt(m[1]), R = bt(m[2]), g = (x) => { const v = Math.abs(L(Object.assign({}, E, { x })) - R(Object.assign({}, E, { x }))); return Number.isFinite(v) ? v : 1e18; };
  const N = Math.ceil((hi - lo) / 0.004), h = (hi - lo) / N, kq = [], G = Array.from({ length: N + 3 }, (_, i) => g(lo + (i - 1) * h));
  for (let i = 1; i <= N + 1; i++) if (G[i] <= G[i - 1] && G[i] <= G[i + 1]) {
    let a = lo + (i - 2) * h, b = lo + i * h; for (let k = 0; k < 90; k++) { const p = a + (b - a) / 3, r = b - (b - a) / 3; if (g(p) < g(r)) b = r; else a = p; }
    const x = (a + b) / 2; if (g(x) < 1e-7 && x >= lo - 1e-7 && x <= hi + 1e-7 && !kq.some((y) => Math.abs(y - x) < 1e-4)) kq.push(x); }
  return kq.sort((a, b) => a - b);
};
// họ nghiệm viết "x = π/3 + k2π (k ∈ ℤ)", "x = 140° + k360° hoặc x = −100° + k360° (k ∈ ℤ)", "x = k2π/3 hoặc x = k2π/5 (k ∈ ℤ)" → các giá trị
// trong [lo; hi], xếp tăng dần, không lặp
const hoNghiem = (s, lo, hi) => { const m = /^(.+) \(k ∈ ℤ\)$/.exec(s); assert.ok(m, "họ nghiệm lạ: " + s); const r = [];
  m[1].split(" hoặc ").forEach((h) => { const t = /^x = (?:(.+) \+ )?k(\S*)$/.exec(h); assert.ok(t, "họ nghiệm lạ: " + h); const a = t[1] ? so1(t[1]) : 0, T = so1(t[2] || "1"); assert.ok(T > 0);
    for (let k = Math.ceil((lo - a) / T - 1e-9); a + k * T <= hi + 1e-9; k++) { const x = a + k * T; if (!r.some((y) => Math.abs(y - x) < 1e-6)) r.push(x); } });
  return r.sort((x, y) => x - y); };
const cungNghiem = (A, B) => A.length === B.length && A.every((x, i) => Math.abs(x - B[i]) < 1e-3);
const theoHo = (q, src) => { const N = nghiemPT(src, -30.05, 30.07); assert.ok(N.length >= 3, "phương trình có ít nghiệm quá: " + src); return theo(q, /^(x = .+)$/, (k) => cungNghiem(N, hoNghiem(k[1], -30.05, 30.07))); };
// nghiệm thuộc khoảng (mo = true) hay đoạn [a; b]
const nghiemKhoang = (src, a, b, mo, E = {}) => nghiemPT(src, a, b, E).filter((x) => !mo || (x > a + 1e-6 && x < b - 1e-6));
const SO_DEM = { "một": 1, "hai": 2, "ba": 3, "bốn": 4, "năm": 5, "sáu": 6 };
// "có đúng hai nghiệm thuộc khoảng (0; 2π)" → mảng [số nghiệm, khoảng hay đoạn, a, b]
const demNghiem = (src, k, E) => { const mo = k[2] === "khoảng"; assert.ok(mo === (k[3] === "(") && mo === (k[6] === ")"), "ngoặc không khớp chữ khoảng, đoạn"); return nghiemKhoang(src, so1(k[4]), so1(k[5]), mo, E).length === SO_DEM[k[1]]; };
const RE_DEM = "có đúng (\\S+) nghiệm thuộc (khoảng|đoạn) ([([])(.+); (.+)([)\\]])$";
// đồng biến (dau = 1), nghịch biến (dau = −1) trên khoảng (a; b): xác định và đổi giá trị theo một chiều trên lưới dày
const donDieu = (f, a, b, dau) => { const N = 4000; let t = null; for (let k = 1; k < N; k++) { const v = f(a + ((b - a) * k) / N); if (!xacDinh(v)) return false; if (t !== null && dau * (v - t) <= 0) return false; t = v; } return true; };
const haiMut = (s) => { const m = /^\((.+); (.+)\)$/.exec(s); assert.ok(m, "khoảng lạ: " + s); return [so1(m[1]), so1(m[2])]; };
// hai biểu thức bằng nhau với mọi giá trị của biến (thử trên lưới lệch)
const dongNhat = (a, b, x) => { const f = f1(a, x), g = f1(b, x); return Array.from({ length: 60 }, (_, k) => -3 + k * 0.1037).every((v) => Math.abs(f(v) - g(v)) < 1e-9); };

/* ---------- Chương II: dãy số ---------- */
const soHang = (s) => { const f = f1(s, "n"); return (n) => { const v = f(n); assert.ok(Number.isFinite(v), "số hạng không tính được: " + s + ", n = " + n); return v; }; };
const danhSach = (s) => String(s).split("; ").map((t) => toNum(fr(t)));
const laCSC = (u) => u.length >= 3 && u.every((x, i) => i < 2 || gan(x - u[i - 1], u[1] - u[0]));
const laCSN = (u) => u.length >= 3 && u.every((x) => x !== 0) && u.every((x, i) => i < 2 || gan(x / u[i - 1], u[1] / u[0]));
const tongDay = (u, n) => { let s = 0; for (let k = 1; k <= n; k++) s += u(k); return s; };
const nNhoNhat = (f, N = 100000) => { for (let n = 1; n <= N; n++) if (f(n)) return n; throw new Error("không tìm được n"); };

/* ---------- Chương III: mẫu số liệu ghép nhóm B = [{ a, b, m }] (số hữu tỉ, m nguyên) ---------- */
const coMau = (B) => B.reduce((s, g) => s + g.m, 0);
const daiDien = (g) => div(add(g.a, g.b), F(2));
const tbNhom = (B) => div(B.reduce((s, g) => add(s, mul(F(g.m), daiDien(g))), F(0)), F(coMau(B)));
// tứ phân vị thứ r (r = 1, 2, 3): nhóm đầu tiên có tần số tích luỹ đạt rn/4; số ở đúng ranh giới hai nhóm thì báo lỗi (sách không nói chọn nhóm nào)
const nhomQ = (B, r) => { const k = F(r * coMau(B), 4); let c = 0; for (const g of B) { if (cmp(k, F(c + g.m)) <= 0) { assert.ok(!eq(k, F(c + g.m)), "rn/4 đúng bằng tần số tích luỹ, nhóm chứa tứ phân vị không rõ"); return { g, truoc: c, k }; } c += g.m; } throw new Error("không có nhóm"); };
const tuPV = (B, r) => { const { g, truoc, k } = nhomQ(B, r); return add(g.a, mul(div(sub(k, F(truoc)), F(g.m)), sub(g.b, g.a))); };
const nhomMot = (B) => { const M = Math.max(...B.map((g) => g.m)), i = B.findIndex((g) => g.m === M); assert.equal(B.filter((g) => g.m === M).length, 1, "nhiều nhóm có tần số lớn nhất"); return i; };
const motNhom = (B) => { const i = nhomMot(B), g = B[i], h = sub(g.b, g.a); B.forEach((u) => assert.ok(eq(sub(u.b, u.a), h), "mốt chỉ tính khi các nhóm có độ dài bằng nhau")); const p = g.m - (B[i - 1] ? B[i - 1].m : 0), s = g.m - (B[i + 1] ? B[i + 1].m : 0); return add(g.a, mul(F(p, p + s), h)); };
const tenNhom = (g) => "[" + fmtSo(g.a) + "; " + fmtSo(g.b) + ")";
// ba số đặc trưng cùng đọc: tứ phân vị thứ r của mẫu (r = 1, 2, 3), nhóm chứa nó
const nhomChua = (B, r) => tenNhom(nhomQ(B, r).g);

/* ---------- dùng chung cho các mục kiểm tra ---------- */
// số thực gần một phân số mẫu nhỏ → phân số (đáp án chính xác); không gần phân số nào thì báo lỗi
const phanSo = (v) => { if (isR(v)) return v; for (let d = 1; d <= 60; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 2e-7 * Math.max(1, Math.abs(v))) return F(n, d); } throw new Error("không phải số hữu tỉ mẫu nhỏ: " + v); };
// đáp án là một số đặc trưng của mẫu số liệu ghép nhóm: không số đặc trưng nào khác (trung bình, tứ phân vị, mốt) gần bằng nó, để tính nhầm số
// đặc trưng thì không được điểm
const khacDacTrung = (B, v) => { const tinh = (f) => { try { return toNum(f(B)); } catch (e) { return null; } }, ds = [tbNhom, motNhom, (b) => tuPV(b, 1), (b) => tuPV(b, 2), (b) => tuPV(b, 3)].map(tinh).filter((x) => x !== null && Math.abs(x - toNum(v)) < 0.045); assert.equal(ds.length, 1, "hai số đặc trưng gần bằng nhau: " + ds); return v; };


/* ---------- hình: phần tử SVG ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill || "", stroke: a.stroke || "" }; });
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), stroke: a.stroke || "" }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), b: a["font-weight"] === "700", it: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans; chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]), T = texts(svg); assert.ok(v[2] <= 330, ten + ": hình rộng hơn 330");
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const vungChu = (t) => { const [x0, y0, x1, y1] = hopChu(t); return (z) => z[0] > x0 - 2 && z[0] < x1 + 2 && z[1] > y0 && z[1] < y1 - 2; }; // nét vẽ cách chữ ít nhất 2 px
// đường gấp khúc p không chạy qua chữ t
const khongDe = (p, t, ten) => { const trong = vungChu(t); p.forEach((q, i) => { if (i) for (let k = 0; k <= 20; k++) assert.ok(!trong([p[i - 1][0] + ((q[0] - p[i - 1][0]) * k) / 20, p[i - 1][1] + ((q[1] - p[i - 1][1]) * k) / 20]), ten + ": đường cong đè lên “" + t.t + "”"); }); };
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "", stroke: a.stroke || "" }; });

/* ---------- bảng tần số ghép nhóm: dòng đầu là tên cột (chữ đậm), mỗi dòng sau một nhóm "[a; b)" và một hay hai tần số; tần số có thể ghi “x” ---------- */
const docBangNhom = (svg, ten = "bảng", soCot = 2) => {
  const T = texts(svg), ys = [...new Set(T.map((t) => t.at[1]))].sort((a, b) => a - b), dong = ys.map((y) => T.filter((t) => t.at[1] === y).sort((a, b) => a.at[0] - b.at[0]));
  dong.forEach((d) => assert.equal(d.length, soCot, ten + ": mỗi dòng của bảng có " + soCot + " ô"));
  assert.ok(dong[0].every((t) => t.b) && dong.slice(1).every((d) => d.every((t) => !t.b)), ten + ": dòng tên cột in đậm");
  const L = lines(svg), ng = [...new Set(L.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b), dc = [...new Set(L.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  assert.equal(ng.length, dong.length + 1, ten + ": đường kẻ ngang"); assert.equal(dc.length, soCot + 1, ten + ": đường kẻ dọc");
  dong.forEach((d, i) => d.forEach((t, j) => { const h = hopChu(t); assert.ok(h[0] > dc[j] && h[2] < dc[j + 1] && h[1] > ng[i] - 0.5 && h[3] < ng[i + 1] + 0.5, ten + ": chữ “" + t.t + "” ra ngoài ô"); }));
  const mau = Array.from({ length: soCot - 1 }, (_, c) => dong.slice(1).map((d) => { const k = /^\[([\d,]+); ([\d,]+)\)$/.exec(d[0].t), m = d[c + 1].t; assert.ok(k, ten + ": nhóm lạ " + d[0].t); assert.ok(/^(\d+|x)$/.test(m), ten + ": tần số lạ " + m); return { a: fr(k[1]), b: fr(k[2]), m: m === "x" ? null : +m }; }));
  mau.forEach((B) => B.forEach((g, i) => { assert.ok(cmp(g.a, g.b) < 0); if (i) assert.ok(eq(g.a, B[i - 1].b), ten + ": hai nhóm liền nhau không nối nhau"); }));
  return { cot: dong[0].map((t) => t.t), B: mau[0], mau };
};
// cỡ mẫu ghi trong đề khớp bảng
const bangDe = (q, re) => { const { B } = doc(q, docBangNhom); if (re) assert.equal(coMau(B), soDe(q, re)[0], "cỡ mẫu trong đề khác bảng"); return B; };

/* ---------- biểu đồ tần số ghép nhóm dạng cột: các cột (rect) kề nhau, chân ở trục hoành; số dưới chân cột là đầu mút của nhóm; số bên trái trục
   tung cách đều; số đậm trên đỉnh cột là tần số, khớp chiều cao cột đo theo trục tung ---------- */
const docCot = (svg, ten = "biểu đồ") => {
  const R = rects(svg).sort((p, q) => p.x - q.x), T = texts(svg), dt = (v, w) => Math.abs(v - w) < 0.15; assert.ok(R.length >= 4, ten + ": thiếu cột");
  const day = R[0].y + R[0].h; R.forEach((r, i) => { assert.ok(dt(r.y + r.h, day) && r.fill === "acc-soft" && r.stroke, ten + ": chân cột, viền cột"); if (i) assert.ok(dt(r.x, R[i - 1].x + R[i - 1].w) && dt(r.w, R[0].w), ten + ": các cột phải kề nhau, rộng bằng nhau"); });
  const truc = lines(svg).filter((l) => l.w === 1.5), ngang = truc.filter((l) => l.a[1] === l.b[1]), doc_ = truc.filter((l) => l.a[0] === l.b[0]); assert.ok(ngang.length === 1 && doc_.length === 1 && dt(ngang[0].a[1], day) && doc_[0].a[0] < R[0].x, ten + ": hai trục");
  const so = T.filter((t) => /^\d+$/.test(t.t)), ty = so.filter((t) => t.anchor === "end").map((t) => ({ v: +t.t, y: t.at[1] - 4.5 })), tren = so.filter((t) => t.b), duoi = so.filter((t) => t.anchor === "middle" && !t.b && t.at[1] > day);
  assert.ok(ty.length >= 4 && ty.some((t) => t.v === 0 && dt(t.y, day)), ten + ": trục tung có số 0 ở gốc"); const u = (day - Math.min(...ty.map((t) => t.y))) / Math.max(...ty.map((t) => t.v)); ty.forEach((t) => assert.ok(dt(day - t.y, t.v * u), ten + ": số " + t.v + " trên trục tung không đúng chỗ"));
  lines(svg).filter((l) => l.stroke === "line").forEach((l) => assert.ok(ty.some((t) => dt(t.y, l.a[1])), ten + ": đường lưới không ở số nào của trục tung"));
  const mut = R.map((r) => r.x).concat(R[R.length - 1].x + R[0].w).map((x) => { const t = duoi.filter((o) => dt(o.at[0], x)); assert.equal(t.length, 1, ten + ": chân cột cần ghi đầu mút của nhóm"); return +t[0].t; });
  assert.equal(duoi.length, mut.length, ten + ": số thừa dưới trục hoành"); assert.equal(tren.length, R.length, ten + ": mỗi cột một số ở đỉnh");
  return R.map((r, i) => { const t = tren.find((o) => dt(o.at[0], r.x + r.w / 2)); assert.ok(t && t.at[1] < r.y && t.at[1] > r.y - 9, ten + ": số trên đỉnh cột"); assert.ok(Math.abs(r.h / u - +t.t) < 0.05, ten + ": cột cao " + r.h / u + " mà ghi " + t.t); return { a: F(mut[i]), b: F(mut[i + 1]), m: +t.t }; });
};

/* ---------- đường tròn lượng giác có hình chữ nhật MNPQ: đường tròn r > 40 có tâm là giao của hai trục, A(1; 0), bốn điểm có nhãn đậm trên đường
   tròn, bốn cạnh nét đứt song song với hai trục, số ở chân cạnh MQ bằng hoành độ của M ---------- */
const docChuNhat = (svg, ten = "đường tròn lượng giác") => {
  const C = circles(svg).filter((c) => c.r > 40); assert.equal(C.length, 1, ten + ": một đường tròn"); const [X, Y] = C[0].c, R = C[0].r;
  const truc = lines(svg).filter((l) => l.w === 1.5 && !l.dash); assert.ok(truc.length === 2 && truc.some((l) => l.a[1] === Y && l.b[1] === Y) && truc.some((l) => l.a[0] === X && l.b[0] === X), ten + ": tâm là giao của hai trục");
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b).forEach((t) => { const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0]; assert.ok(p && dist(p.c, t.at) < 24, ten + ": nhãn " + t.t + " xa điểm"); assert.ok(Math.abs(dist(p.c, [X, Y]) - R) < 0.3, ten + ": điểm " + t.t + " không nằm trên đường tròn"); o[t.t] = [(p.c[0] - X) / R, (Y - p.c[1]) / R]; });
  assert.ok(Math.abs(o.A[0] - 1) < 0.01 && Math.abs(o.A[1]) < 0.01, ten + ": A là điểm (1; 0)");
  const canh = lines(svg).filter((l) => l.dash).map((l) => [l.a, l.b].map((p) => ["M", "N", "P", "Q"].find((k) => dist([X + o[k][0] * R, Y - o[k][1] * R], p) < 0.3)).sort().join("")).sort();
  assert.deepEqual(canh, ["MN", "MQ", "NP", "PQ"], ten + ": bốn cạnh nét đứt của hình chữ nhật MNPQ");
  assert.ok(Math.abs(o.M[1] - o.N[1]) < 0.01 && Math.abs(o.N[0] - o.P[0]) < 0.01 && Math.abs(o.P[1] - o.Q[1]) < 0.01 && Math.abs(o.Q[0] - o.M[0]) < 0.01, ten + ": cạnh song song với hai trục");
  const t = texts(svg).filter((u) => /^\d/.test(u.t)); assert.ok(t.length === 1 && Math.abs(so1(t[0].t) - o.M[0]) < 0.01 && Math.abs(t[0].at[0] - (X + o.M[0] * R)) < 12 && t[0].at[1] - Y < 20, ten + ": số ở chân cạnh MQ khác hoành độ của M");
  return { diem: o, c: so1(t[0].t) };
};

/* ---------- đồ thị trên lưới: lưới là các đoạn màu line cách đều; một ô ngang bằng dvx, một ô dọc bằng dvy; trục nét 1,5; số trên trục hoành ở gần cột
   của nó (lệch ngang tới 20 px để tránh đường cong, tiệm cận), số trên trục tung ở đúng hàng; đường cong (một hay nhiều nhánh) là polyline màu acc;
   đường nét đứt đứng là tiệm cận, đường nét đứt ngang màu bad là đường y = c. Trả về toạ độ toán học ---------- */
const docDoThi = (svg, dvx, dvy, ten = "đồ thị") => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1), deu = (v) => { v = [...new Set(v)].sort((a, b) => a - b); const u = (v[v.length - 1] - v[0]) / (v.length - 1); v.forEach((x, i) => assert.ok(Math.abs(x - v[0] - i * u) < 0.12, ten + ": lưới không đều")); return { v, u }; };
  const gx = deu(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0])), gy = deu(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]));
  const truc = L.filter((l) => l.w === 1.5 && !l.stroke && !l.dash), ng = truc.filter((l) => l.a[1] === l.b[1]), dc = truc.filter((l) => l.a[0] === l.b[0]); assert.ok(ng.length === 1 && dc.length === 1, ten + ": một trục hoành, một trục tung");
  const X0 = dc[0].a[0], Y0 = ng[0].a[1]; assert.ok(gx.v.some((x) => Math.abs(x - X0) < 0.12) && gy.v.some((y) => Math.abs(y - Y0) < 0.12), ten + ": trục không nằm trên lưới");
  const toM = (p) => [((p[0] - X0) / gx.u) * dvx, ((Y0 - p[1]) / gy.u) * dvy], T = texts(svg).filter((t) => !t.it), tx = [], ty = [];
  T.forEach((t) => { const v = so1(t.t), okX = t.anchor === "middle" && Math.abs(t.at[0] - (X0 + (v / dvx) * gx.u)) < Math.min(20, gx.u * 0.45) && [16, -7].some((d) => Math.abs(t.at[1] - Y0 - d) < 0.6), okY = t.anchor !== "middle" && Math.abs(t.at[1] - 4.5 - (Y0 - (v / dvy) * gy.u)) < 0.6 && Math.abs(Math.abs(t.at[0] - X0) - 5) < 0.6; assert.ok(okX !== okY, ten + ": số “" + t.t + "” không đứng đúng chỗ trên trục"); (okX ? tx : ty).push(v); });
  assert.ok(tx.length >= 3 && ty.length >= 2, ten + ": trục cần ghi đủ số");
  const cong = polylines(svg).filter((p) => p.stroke === "acc"); assert.ok(cong.length >= 1, ten + ": không có đường cong"); cong.forEach((c) => texts(svg).forEach((t) => khongDe(c.p, t, ten)));
  const dut = L.filter((l) => l.dash); dut.forEach((l) => texts(svg).forEach((t) => khongDe([l.a, l.b], t, ten)));
  return { xr: [toM([gx.v[0], 0])[0], toM([gx.v[gx.v.length - 1], 0])[0]], yr: [toM([0, gy.v[gy.v.length - 1]])[1], toM([0, gy.v[0]])[1]], cong: cong.map((c) => c.p.map(toM)), tx, ty, tc: dut.filter((l) => l.a[0] === l.b[0]).map((l) => toM(l.a)[0]), ngang: dut.filter((l) => l.a[1] === l.b[1]).map((l) => toM(l.a)[1]) };
};
// mọi nhánh của đường cong thuộc đồ thị hàm số f; một nhánh thì vẽ đủ trên đoạn [a; b]
const khopNhanh = (g, f) => g.cong.every((c) => c.length > 60 && c.every(([x, y]) => Math.abs(f(x) - y) < 0.03 * Math.max(1, Math.abs(y))));
const khopDoThi = (g, f, a, b) => g.cong.length === 1 && khopNhanh(g, f) && Math.abs(g.cong[0][0][0] - a) < 0.02 && Math.abs(g.cong[0][g.cong[0].length - 1][0] - b) < 0.02;
const hocHinh = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };

const dayTu = (a, d) => (n) => a + (n - 1) * d, nhanTu = (a, r) => (n) => a * r ** (n - 1), RAD = Math.PI / 180;
const doTu = (x) => phanSo(x * DO); // số đo độ của góc tính bằng rađian
// góc α trong khoảng (a; b) có f(α) = v (chia lưới rồi chia đôi)
const timGoc = (f, v, a, b) => { const N = 20000; let r = null; for (let k = 0; k < N; k++) { let l = a + ((b - a) * (k + 1e-6)) / N, h = a + ((b - a) * (k + 1 - 1e-6)) / N; if (!xacDinh(f(l)) || !xacDinh(f(h)) || (f(l) - v) * (f(h) - v) > 0 || Math.abs(f(l) - f(h)) > 1) continue; for (let i = 0; i < 80; i++) { const m = (l + h) / 2; if ((f(l) - v) * (f(m) - v) <= 0) h = m; else l = m; } assert.ok(r === null, "có hai góc thoả mãn"); r = (l + h) / 2; } assert.ok(r !== null, "không có góc thoả mãn"); return r; };
const uocCua = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const CHI_SO = (s) => +[...s].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join("");
const nhomTu = (a, h, k, ds) => Array.from({ length: k }, (_, i) => ({ a: F(a + h * i), b: F(a + h * (i + 1)), m: ds.filter((x) => x >= a + h * i && x < a + h * (i + 1)).length }));
const xap = (x, k) => fmtDec(x, k);

const CHECKS = [
  /* ===== Đề 1 ===== */
  { has: "Số nào dưới đây bằng cos 25°?", right: (q) => theoSo(q, so1(lay(q, /bằng (.+)\?$/)[1])) },
  { has: "Góc có số đo 13π/18 rad bằng bao nhiêu độ?", right: (q) => doTu(soDe(q, /số đo (\S+) rad/)[0]) },
  { has: "Hình chữ nhật MNPQ có bốn đỉnh nằm trên đường tròn lượng giác", right: (q) => { const H = hocHinh(q, docChuNhat), [c] = soDe(q, /hoành độ (\S+) và biểu diễn góc α, với 0 < α < π\/2/), s = Math.sqrt(1 - c * c); assert.equal(H.c, c);
    const D = { M: [c, s], N: [-c, s], P: [-c, -s], Q: [c, -s] }; Object.keys(D).forEach((k) => assert.ok(dist(D[k], H.diem[k]) < 0.01, "điểm " + k + " trong hình")); const al = Math.acos(c);
    return yTF(q, [[/^Điểm ([NPQ]) biểu diễn góc (.+)$/, (k) => dist([Math.cos(so1(k[2], { α: al })), Math.sin(so1(k[2], { α: al }))], D[k[1]]) < 1e-9], [/^Góc lượng giác do điểm ([NPQ]) biểu diễn có (sin|côsin|tang) bằng (.+)$/, (k) => { const [x, y] = D[k[1]]; return gan({ sin: y, côsin: x, tang: y / x }[k[2]], so1(k[3])); }]]); } },
  { has: "Cho góc α có cot α = −√35 và π/2 < α < π", right: (q) => { const [v, a, b] = soDe(q, /cot α = (\S+) và (\S+) < α < (\S+)\. Khi đó sin α bằng$/), al = timGoc(HAM.cot, v, a, b); return theoSo(q, Math.sin(al)); } },
  { has: "Trục quay của một tuabin gió", right: (q) => { const [h, r, T, t] = soDe(q, /mặt đất (\d+) m, mỗi cánh quạt dài (\d+) m và quay đều, cứ (\d+) giây được một vòng\. .+ ở vị trí cao nhất\. Sau khi cánh quạt quay được (\d+) giây/); assert.ok(r < h); return phanSo(h + r * Math.cos((2 * Math.PI * t) / T)); } },
  { has: "Tập xác định của hàm số y = cot(x − π/6) là", right: (q) => { const goc = lay(q, /y = cot\((.+)\) là$/)[1], f = f1("cot(" + goc + ")"), N = nghiemPT("sin(" + goc + ") = 0", -20.05, 20.07); N.forEach((x) => assert.ok(!(Math.abs(f(x + 1e-9)) < 1e6))); return theo(q, /^ℝ \\ \{(.+) \| k ∈ ℤ\}$/, (k) => cungNghiem(N, hoNghiem("x = " + k[1] + " (k ∈ ℤ)", -20.05, 20.07))); } },
  // hình là đồ thị của y = sin x (đề không nói tên hàm số); chiều biến thiên đọc từ chính các điểm của đường cong
  { has: "Khoảng nào dưới đây là một khoảng đồng biến của hàm số đó?", right: (q) => { const [a0, b0] = soDe(q, /trên đoạn \[(\S+); (\S+)\]\. Khoảng/), g = hocHinh(q, docDoThi, Math.PI / 2, 1), c = g.cong[0]; assert.ok(khopDoThi(g, Math.sin, a0, b0));
    return theo(q, /^(\(.+\))$/, (k) => { const [a, b] = haiMut(k[1]), D = c.filter((p) => p[0] > a - 0.02 && p[0] < b + 0.02); assert.ok(a >= g.xr[0] - 1e-9 && b <= g.xr[1] + 1e-9 && D.length > 12, "khoảng nằm ngoài phần đồ thị đã vẽ"); return D.every((p, i) => !i || p[1] >= D[i - 1][1]) && D[D.length - 1][1] - D[0][1] > 0.5; }); } },
  { has: "Phương trình nào dưới đây vô nghiệm?", right: (q) => theo(q, /^(.+ = .+)$/, (k) => nghiemPT(k[1], -20.05, 20.07).length === 0) },
  { has: "Các nghiệm của phương trình cos(x − 20°) = −1/2 là", right: (q) => theoHo(q, lay(q, /phương trình (.+) là$/)[1]) },
  { has: "Tìm nghiệm của phương trình tan(x + 25°) = √3 thuộc khoảng (90°; 270°)", right: (q) => { const m = lay(q, /phương trình (.+) thuộc khoảng (\(.+\))\.$/), [a, b] = haiMut(m[2]), N = nghiemKhoang(m[1], a, b, true); assert.equal(N.length, 1); return doTu(N[0]); } },
  { has: "Cho phương trình 2sin(2x − π/6) = 1.", essay: (q) => { const src = lay(q, /Cho phương trình (.+?)\. a\)/)[1], N = nghiemKhoang(src, ...haiMut(lay(q, /nghiệm thuộc khoảng (\(.+?\)) của phương trình/)[1]), true), tong = N.reduce((s, x) => s + x, 0), H = ["x = π/6 + kπ (k ∈ ℤ)", "x = π/2 + kπ (k ∈ ℤ)"];
    assert.ok(cungNghiem(nghiemPT(src, -20.05, 20.07), H.flatMap((h) => hoNghiem(h, -20.05, 20.07)).sort((a, b) => a - b)), "hai họ nghiệm"); assert.ok(cungNghiem(N, ["π/6", "π/2", "7π/6", "3π/2"].map((s) => so1(s)))); assert.ok(gan(tong, so1("10π/3")) || Math.abs(tong - so1("10π/3")) < 1e-6, "tổng các nghiệm");
    const D = q.rubric.map((c) => /^2x − π\/6 = (.+) \+ k2π ⇔ (x = .+)$/.exec(c.c)).filter(Boolean); assert.equal(D.length, 2, "hai trường hợp trong thang chấm");
    D.forEach((m, i) => { assert.equal(m[2], H[i]); assert.ok(gan(Math.sin(so1(m[1])), 0.5), "góc có sin bằng 1/2"); const N1 = []; for (let k = -20; k <= 20; k++) N1.push((so1(m[1]) + 2 * k * Math.PI + Math.PI / 6) / 2); assert.ok(cungNghiem(N1.filter((x) => Math.abs(x) < 20.05).sort((a, b) => a - b), hoNghiem(m[2], -20.05, 20.05)), "dòng " + m[0]); });
    essayCheck(q, ["sin(2x − π/6) = 1/2 = sin(π/6)", H[0], H[1], "b) Trong khoảng (0; 2π): họ thứ nhất cho x = π/6; x = 7π/6, họ thứ hai cho x = π/2; x = 3π/2", "c) Tổng các nghiệm bằng 10π/3"], ["x = π/6 + kπ hoặc x = π/2 + kπ (k ∈ ℤ)", "4π/3 + 2π = 10π/3", "b) π/6; π/2; 7π/6; 3π/2; c) 10π/3"]); } },
  { has: "độ sâu (mét) của nước ở một con kênh lúc t giờ", right: (q) => { const m = lay(q, /h\(t\) = (.+), với 0 ≤ t ≤ (\d+) \(.+ nước sâu ít nhất (\d+) m\./), f = f1(m[1], "t"), T = +m[2], c = +m[3], g = hocHinh(q, docDoThi, 3, 1); assert.ok(khopDoThi(g, f, 0, T) && g.ngang.length === 1 && Math.abs(g.ngang[0] - c) < 0.01, "đồ thị, đường ngang");
    const N = [0].concat(nghiemPT(m[1].replace(/t/g, "x") + " = " + c, 0, T), T); let s = 0; N.forEach((x, i) => { if (i && f((x + N[i - 1]) / 2) >= c) s += x - N[i - 1]; }); return phanSo(s); } },
  { has: "Viết các ước nguyên dương của 28 theo thứ tự tăng dần", right: (q) => { const m = lay(q, /của (\d+) theo .+ Số hạng u([₀-₉]+) của/); return theoSo(q, uocCua(+m[1])[CHI_SO(m[2]) - 1]); } },
  { has: "Cấp số cộng (uₙ) có uₙ = 9 − 4n với mọi n ≥ 1", right: (q) => { const u = soHang(lay(q, /có uₙ = (.+) với mọi/)[1]); assert.ok(laCSC([1, 2, 3, 4, 5, 6].map(u))); return theoSo(q, u(2) - u(1)); } },
  { has: "Biết cấp số nhân (uₙ) có u₁ = 7 và q = 3", right: (q) => { const u = nhanTu(...soDe(q, /u₁ = (\d+) và q = (\d+)\./)); return theo(q, /^uₙ = (.+)$/, (k) => { const v = soHang(k[1]); return [1, 2, 3, 4, 5].every((n) => gan(u(n), v(n))); }); } },
  { has: "Cấp số cộng (uₙ) có ba số hạng đầu lần lượt là 37; 31; 25", right: (q) => { const L = danhSach(lay(q, /lần lượt là ([^.]+)\./)[1]); assert.ok(laCSC(L)); const u = dayTu(L[0], L[1] - L[0]);
    return yTF(q, [[/^Công sai của cấp số cộng bằng (.+)$/, (k) => gan(so1(k[1]), L[1] - L[0])], [/^uₙ = (.+) với mọi n ≥ 1$/, (k) => { const v = soHang(k[1]); return [1, 2, 3, 9].every((n) => gan(u(n), v(n))); }], [/^Số (\S+) là số hạng thứ (\d+) của cấp số cộng$/, (k) => gan(so1(k[1]), u(+k[2]))], [/^Tổng của (\d+) số hạng đầu bằng (.+)$/, (k) => gan(so1(k[2]), tongDay(u, +k[1]))]]); } },
  { has: "có công bội 1/2 và tổng của bốn số hạng đầu bằng 75", right: (q) => { const m = lay(q, /công bội (\S+) và tổng của (\S+) số hạng đầu bằng (\d+)\./); return phanSo(+m[3] / tongDay(nhanTu(1, so1(m[1])), SO_DEM[m[2]])); } },
  { has: "Các ống nhựa trong kho được xếp thành một chồng", right: (q) => { const [a, d, c] = soDe(q, /dưới cùng có (\d+) ống, mỗi lớp trên ít hơn lớp ngay dưới nó (\d+) ống và lớp trên cùng có (\d+) ống/); let s = 0, x = a; for (; x >= c; x -= d) s += x; assert.equal(x + d, c); return s; } },
  { has: "Mỗi lớp phim cách nhiệt chỉ cho 80% lượng ánh sáng", right: (q) => { const [p, r] = soDe(q, /chỉ cho (\d+)% lượng .+ còn không quá (\d+)% lượng/); return nNhoNhat((k) => (p / 100) ** k <= r / 100 + 1e-12); } },
  { has: "Một tam giác vuông có chu vi 48 cm", right: (q) => { const [P] = soDe(q, /chu vi (\d+) cm/), a = P / 3; let l = 0, h = a; for (let i = 0; i < 200; i++) { const d = (l + h) / 2; if ((a - d) ** 2 + a ** 2 > (a + d) ** 2) l = d; else h = d; } assert.ok(l > 0.01 && l < a - 0.01); return phanSo(((a - l) * a) / 2); } },
  { has: "Phòng tư vấn của một trường nghề thống kê thời lượng", right: (q) => theoSo(q, coMau(bangDe(q))) },
  { has: "ghi lại tốc độ của các ô tô đi qua", right: (q) => { const B = hocHinh(q, docCot); return theo(q, /^(\[.+\))$/, (k) => { assert.ok(B.some((g) => tenNhom(g) === k[1]), "lựa chọn là một nhóm của biểu đồ"); return k[1] === tenNhom(B[nhomMot(B)]); }); } },
  { has: "cân 50 con tôm bắt ngẫu nhiên trong ao", right: (q) => { const B = bangDe(q, /cân (\d+) con tôm/); return khacDacTrung(B, tbNhom(B)); } },
  { has: "Số cuốn sách một thư viện cho mượn mỗi ngày trong 20 ngày là", right: (q) => { const L = danhSach(lay(q, /trong 20 ngày là: ([^.]+)\./)[1]), NH = [...q.q.matchAll(/\[(\d+); (\d+)\)/g)].map((m) => [+m[1], +m[2]]), [a, b] = NH[0], B = nhomTu(a, b - a, NH.length, L); assert.ok(NH.length === 5 && NH.every((g, i) => g[0] === a + i * (b - a) && g[1] === g[0] + b - a)); assert.equal(L.length, 20); assert.equal(coMau(B), 20, "năm nhóm chứa đủ số liệu"); assert.ok(B[0].m > 0 && B[4].m > 0);
    assert.ok(q.x.includes("tần số lần lượt là " + B.map((g) => g.m).join("; ")), "lời giải ghi đúng tần số từng nhóm"); const tong = L.reduce((s, x) => s + x, 0), tb = tong / L.length, tg = toNum(tbNhom(B)); [fmtSo(tg * 20) + " : 20 = " + fmtSo(tg), fmtSo(tong) + " : 20 = " + fmtSo(tb)].forEach((s) => assert.ok(q.x.includes(s), "lời giải thiếu " + s));
    return yTF(q, [[/^Nhóm (\[.+\)) có tần số lớn nhất$/, (k) => tenNhom(B[nhomMot(B)]) === k[1]], [/^Tần số của nhóm (\[.+\)) bằng (\d+)$/, (k) => B.find((g) => tenNhom(g) === k[1]).m === +k[2]], [/^Số trung bình của mẫu số liệu ghép nhóm đúng bằng số trung bình của 20 số liệu ban đầu$/, () => gan(tb, tbNhom(B))], [/^Có (\d+)% số ngày thư viện cho mượn từ (\d+) cuốn sách trở lên$/, (k) => gan(L.filter((x) => x >= +k[2]).length / L.length, +k[1] / 100)]]); } },
  { has: "tần số của nhóm [30; 40) được kí hiệu là x", right: (q) => { const { B } = hocHinh(q, docBangNhom), m = lay(q, /tần số của nhóm (\[.+?\)) được kí hiệu là x\. Biết mốt .+ bằng (\S+) phút\. Tìm x\.$/), i = B.findIndex((g) => g.m === null); assert.equal(tenNhom(B[i]), m[1]);
    const N = Array.from({ length: 200 }, (_, x) => x).filter((x) => { const C = B.map((g, j) => (j === i ? Object.assign({}, g, { m: x }) : g)), lon = Math.max(...C.map((g) => g.m)); return C.filter((g) => g.m === lon).length === 1 && gan(motNhom(C), so1(m[2])); }); assert.equal(N.length, 1, "đúng một giá trị x"); return N[0]; } },

  /* ===== Đề 2 ===== */
  { has: "Một góc lượng giác (Ou, Ov) có số đo −150°", right: (q) => { const a = soDe(q, /số đo (−\d+°)\./)[0]; return theo(q, /^(\S+°)$/, (k) => { const d = (so1(k[1]) - a) / (2 * Math.PI); return Math.abs(d - Math.round(d)) < 1e-9; }); } },
  { has: "Với mọi góc α, biểu thức 2sin 3α cos 3α bằng", right: (q) => { const s = lay(q, /biểu thức (.+) bằng$/)[1]; return theo(q, /^(.+)$/, (k) => dongNhat(s, k[1], "α")); } },
  { has: "Cho hai góc a, b thoả mãn sin a = 0,8", right: (q) => { const [s, a1, a2, c, b1, b2] = soDe(q, /sin a = (\S+) với (\S+) < a < (\S+) và cos b = (\S+) với (\S+) < b < (\S+)\. Tính sin\(a \+ b\)\.$/); return phanSo(Math.sin(timGoc(Math.sin, s, a1, a2) + timGoc(Math.cos, c, b1, b2))); } },
  { has: "Viết tích 2cos 5x cos 2x thành tổng", right: (q) => { const s = lay(q, /Viết tích (.+) thành tổng/)[1]; return theo(q, /^(.+)$/, (k) => dongNhat(s, k[1], "x")); } },
  { has: "người ta căng hai dây neo đến hai điểm trên cột", right: (q) => { const [d, a, b] = soDe(q, /cách chân cột (\d+) m, .+ ở độ cao (\d+) m và (\d+) m\./); return phanSo(Math.tan(Math.abs(Math.atan(b / d) - Math.atan(a / d)))); } },
  { has: "Phương trình sin x = sin(π/7) có các nghiệm là", right: (q) => theoHo(q, lay(q, /^Phương trình (.+) có các nghiệm là$/)[1]) },
  { has: "Hàm số nào dưới đây vừa là hàm số lẻ, vừa có chu kì bằng 2π?", right: (q) => { const [T] = soDe(q, /vừa có chu kì bằng (\S+)\?$/); return theo(q, /^y = (.+)$/, (k) => hamLe(f1(k[1])) && chuKiNN(f1(k[1]), T)); } },
  { has: "Phần đồ thị cho trong hình vẽ là của hàm số nào dưới đây?", right: (q) => { const g = hocHinh(q, docDoThi, Math.PI / 2, 1); assert.ok(g.cong.length === 2 && g.tc.length === 2 && Math.abs(g.tc[0] - Math.PI) < 0.01 && Math.abs(g.tc[1] - 2 * Math.PI) < 0.01, "hai nhánh, tiệm cận x = π, x = 2π"); return theo(q, /^y = (.+)$/, (k) => khopNhanh(g, f1(k[1]))); } },
  { has: "Xét phương trình sin x = m, với m là tham số", right: (q) => { const src = lay(q, /phương trình (.+), với m/)[1]; return yTF(q, [[/^Khi m = (\S+), các nghiệm của phương trình là (x = .+)$/, (k) => cungNghiem(nghiemPT(src, -20.05, 20.07, { m: so1(k[1]) }), hoNghiem(k[2], -20.05, 20.07))],
      [new RegExp("^Khi m = \\S+, phương trình " + RE_DEM), (k) => demNghiem(src, k, { m: so1(/^Khi m = (\S+),/.exec(k[0])[1]) })], [/^Khi m = (\S+), hai nghiệm thuộc khoảng (\(.+\)) của phương trình có tổng bằng (\S+)$/, (k) => { const N = nghiemKhoang(src, ...haiMut(k[2]), true, { m: so1(k[1]) }); assert.equal(N.length, 2); return Math.abs(N[0] + N[1] - so1(k[3])) < 1e-6; }]]); } },
  { has: "Hàm số y = a + b sin x, với b > 0", right: (q) => { const [M_, m] = soDe(q, /lớn nhất bằng (\S+) và giá trị nhỏ nhất bằng (\S+)\./), a = (M_ + m) / 2, b = (M_ - m) / 2, r = giaTri(f1("a + b sin x", "x", { a, b }), 0, 2 * Math.PI); assert.ok(b > 0 && Math.abs(r[1] - M_) < 1e-6 && Math.abs(r[0] - m) < 1e-6); return phanSo(a * b); } },
  { has: "Con lắc của một chiếc đồng hồ dao động", right: (q) => { const m = lay(q, /α\(t\) = (.+?) \(độ\), trong đó góc lệch sang trái mang giá trị âm\. .+ lần thứ ba con lắc ở vị trí lệch sang trái đúng (\d+)° \(tính cả lúc đi sang trái và lúc quay về\) là khi/), [t0, t1] = soDe(q, /\(t ≥ (\d+)\) .+ Kể từ t = (\d+), lần thứ ba/), N = nghiemPT(m[1].replace(/t\)/, "x)") + " = −" + m[2], t0, t0 + 6); assert.equal(t0, t1); return phanSo(N[2]); } },
  { has: "Đường thẳng y = m (m là số nguyên) cắt đồ thị hàm số y = 10sin x", right: (q) => { const m = lay(q, /cắt đồ thị hàm số y = (.+) tại đúng hai điểm có hoành độ thuộc khoảng (\(.+?\))\./); let c = 0; for (let k = -12; k <= 12; k++) if (nghiemKhoang(m[1] + " = m", ...haiMut(m[2]), true, { m: k }).length === 2) c++; return c; } },
  { has: "Cấp số cộng (uₙ) có số hạng đầu bằng 4, công sai bằng −3 được cho bởi", right: (q) => { const u = dayTu(...soDe(q, /đầu bằng (\S+), công sai bằng (\S+) được/)); return theo(q, /^u₁ = (\S+) và uₙ = (.+) với n ≥ 2$/, (k) => { const g = f1(k[2].replace("uₙ₋₁", "u"), "u"); let v = so1(k[1]); for (let n = 1; n <= 8; n++) { if (!gan(v, u(n))) return false; v = g(v); } return true; }); } },
  { has: "Dãy số (uₙ) nào dưới đây bị chặn?", right: (q) => theo(q, /^uₙ = (.+)$/, (k) => { const f = f1(k[1], "n"), L = [1, 2, 3, 10, 1e2, 1e3, 1e4, 1e5, 1e6].map(f); return L.every((x) => Math.abs(x) < 1000); }) },
  { has: "Số hạng thứ ba của cấp số nhân có u₁ = −2 và q = 5 bằng", right: (q) => theoSo(q, nhanTu(...soDe(q, /u₁ = (\S+) và q = (\S+) bằng$/))(3)) },
  { has: "Cho dãy số (uₙ) với uₙ = (3n + 4)/(n + 1)", right: (q) => { const u = soHang(lay(q, /với uₙ = (.+)\. Mỗi ý/)[1]), N = Array.from({ length: 400 }, (_, i) => i + 1).concat(1e4, 1e5, 1e6); return yTF(q, [[/^Số hạng đầu của dãy số bằng (.+)$/, (k) => gan(so1(k[1]), u(1))], [/^\(uₙ\) là dãy số (tăng|giảm)$/, (k) => N.every((x, i) => !i || (k[1] === "tăng" ? u(x) > u(N[i - 1]) : u(x) < u(N[i - 1])))], [/^uₙ > (\S+) với mọi n ≥ 1$/, (k) => N.every((x) => u(x) > +k[1])], [/^Số (\S+) là số hạng thứ (\d+) của dãy số$/, (k) => gan(so1(k[1]), u(+k[2]))]]); } },
  { has: "Cấp số nhân (uₙ) có u₃ = 18 và u₄ = −54", right: (q) => { const m = lay(q, /có u([₀-₉]+) = (\S+) và u([₀-₉]+) = (\S+)\. Tìm số hạng đầu u₁\.$/), i = CHI_SO(m[1]); assert.equal(CHI_SO(m[3]), i + 1); return phanSo(so1(m[2]) / (so1(m[4]) / so1(m[2])) ** (i - 1)); } },
  { has: "Để chuẩn bị cho một giải chạy, bạn Nam tập theo kế hoạch 12 tuần", essay: (q) => { const m = lay(q, /kế hoạch (\d+) tuần: tuần đầu chạy (\d+) km; từ tuần thứ hai đến tuần thứ (\S+), mỗi tuần chạy nhiều hơn tuần liền trước (\d+) km; từ tuần thứ (\S+), mỗi tuần chạy ít hơn tuần liền trước (\d+)% để/), TEN = { "tám": 8, "chín": 9 }, N = +m[1], a = +m[2], K = TEN[m[3]], d = +m[4], r = 1 - +m[6] / 100; assert.equal(TEN[m[5]], K + 1); assert.ok(K && /trong tuần thứ mười hai/.test(q.q) && N === 12 && soDe(q, /của cả (\d+) tuần/)[0] === N);
    const u = [0, a]; for (let k = 2; k <= N; k++) u.push(k <= K ? u[k - 1] + d : u[k - 1] * r); const T = (i, j) => u.slice(i, j + 1).reduce((s, x) => s + x, 0), S1 = T(1, K), S2 = T(K + 1, N), S = T(1, N), c9 = fmtSo(F(Math.round(u[K + 1] * 1e6), 1e6));
    assert.equal(Math.round(S * 10), Math.round(S1 * 10) + Math.round(S2 * 10), "cộng số đã làm tròn vẫn ra kết quả đúng");
    const b1 = a + " + " + (K - 1) + " · " + d + " = " + u[K], b2 = K + " · (" + a + " + " + u[K] + ")/2 = " + S1, b3 = u[K] + " · " + fmtSo(F(Math.round(r * 100), 100)) + " = " + c9, b4 = c9 + " · 0,8³ ≈ " + xap(u[N], 1), b5 = c9 + " · (1 − 0,8⁴)/(1 − 0,8) ≈ " + xap(S2, 1), b6 = S1 + " + " + xap(S2, 1) + " = " + xap(S, 1);
    essayCheck(q, ["u₁ = " + a + ", d = " + d, b1, b2, "công bội " + fmtSo(F(Math.round(r * 100), 100)), "Tuần thứ " + m[5] + " chạy " + b3 + " (km)", "Tuần thứ mười hai chạy " + b4, "Tổng của bốn tuần cuối là " + b5, "Cả " + N + " tuần chạy khoảng " + b6], [b1, b2, b3, b4, b5, b6, "a) " + u[K] + " km và " + S1 + " km; b) khoảng " + xap(u[N], 1) + " km; c) khoảng " + xap(S, 1) + " km"]); } },
  { has: "Một khu vui chơi bán vé theo nhóm", right: (q) => { const [Nmax, a, d, n_] = soDe(q, /mua tối đa (\d+) vé: vé thứ nhất giá (\d+) nghìn đồng, mỗi vé tiếp theo rẻ hơn vé liền trước (\d+) nghìn đồng\. Một nhóm mua (\d+) vé thì phải trả bao nhiêu triệu đồng\?$/); assert.ok(n_ <= Nmax && a - (Nmax - 1) * d > 0, "giá vé phải dương"); return phanSo(tongDay(dayTu(a, -d), n_) / 1000); } },
  { has: "Để rủ mọi người dự ngày hội trồng cây", right: (q) => { const m = lay(q, /ở đợt 1 An gửi lời mời cho (\d+) người\. .+ tiếp cho (\d+) người .+ sau (\d+) đợt/); let moi_ = 1, s = 0; for (let k = 1; k <= +m[3]; k++) { moi_ *= k === 1 ? +m[1] : +m[2]; s += moi_; } return s; } },
  { has: "Nhóm số liệu [12,5; 17,5) có độ dài và giá trị đại diện", right: (q) => { const m = lay(q, /\[(\S+); (\S+)\) có/), g = { a: fr(m[1]), b: fr(m[2]) }; return theo(q, /^(\S+) và (\S+)$/, (k) => eq(fr(k[1]), sub(g.b, g.a)) && eq(fr(k[2]), daiDien(g))); } },
  { has: "Khối lượng (gam) của 12 quả chanh là", right: (q) => { const L = danhSach(lay(q, /quả chanh là: ([^.]+)\./)[1]), [a, b] = soDe(q, /tần số của nhóm \[(\d+); (\d+)\) bằng$/), N = [...q.q.matchAll(/\[(\d+); (\d+)\)/g)].slice(0, -1).map((m) => [+m[1], +m[2]]); assert.equal(L.length, soDe(q, /của (\d+) quả chanh/)[0]); assert.ok(N.length === 4 && N.every((g, i) => g[1] - g[0] === N[0][1] - N[0][0] && (!i || g[0] === N[i - 1][1])), "bốn nhóm nối nhau, dài bằng nhau"); assert.ok(N.some((g) => g[0] === a && g[1] === b) && L.every((x) => N.some((g) => x >= g[0] && x < g[1])), "các nhóm chứa đủ số liệu"); return theoSo(q, L.filter((x) => x >= a && x < b).length); } },
  { has: "Một tiệm cắt tóc ghi lại thời gian chờ của 48 khách", right: (q) => { const B = bangDe(q, /của (\d+) khách/); return khacDacTrung(B, tuPV(B, 1)); } },
  { has: "thống kê diện tích của 64 căn hộ trong một toà nhà", right: (q) => { const B = bangDe(q, /của (\d+) căn hộ/); return theoSo(q, khacDacTrung(B, motNhom(B)), " m²"); } },
  { has: "số phút chậm giờ của 40 chuyến bay thuộc mỗi hãng A và B", right: (q) => { const H = hocHinh(q, docBangNhom, "bảng hai mẫu", 3), [n_] = soDe(q, /của (\d+) chuyến bay/), [A, B] = H.mau; assert.deepEqual(H.cot.slice(1), ["Hãng A", "Hãng B"]); assert.ok(coMau(A) === n_ && coMau(B) === n_); const X = { A, B }, tu = (C, c) => C.filter((g) => toNum(g.a) >= c).reduce((s, g) => s + g.m, 0);
    return yTF(q, [[/^Thời gian chậm trung bình của các chuyến bay hãng A ít hơn của hãng B (\S+) phút$/, (k) => eq(sub(tbNhom(B), tbNhom(A)), fr(k[1]))], [/^Khoảng một nửa số chuyến bay của hãng ([AB]) chậm dưới (\d+) phút$/, (k) => eq(tuPV(X[k[1]], 2), fr(k[2]))], [/^Trung vị của hai mẫu số liệu thuộc cùng một nhóm$/, () => nhomChua(A, 2) === nhomChua(B, 2)], [/^Số chuyến bay chậm từ (\d+) phút trở lên của hãng A nhiều hơn của hãng B$/, (k) => tu(A, +k[1]) > tu(B, +k[1])]]); } },

  /* ===== Câu riêng của đề ngẫu nhiên ===== */
  { has: "Giá trị của tan 510° bằng", right: (q) => theoSo(q, so1(lay(q, /Giá trị của (.+) bằng$/)[1])) },
  { has: "Khai triển cos(x + π/4) theo công thức cộng", right: (q) => { const s = lay(q, /Khai triển (.+) theo/)[1]; return theo(q, /^(.+)$/, (k) => dongNhat(s, k[1], "x")); } },
  { has: "Cho góc x thoả mãn sin x − cos x = 0,6", right: (q) => { const [c] = soDe(q, /sin x − cos x = (\S+)\. Tính sin 2x/), N = nghiemPT("sin x − cos x = " + fmtSo(c), 0, 2 * Math.PI); assert.equal(N.length, 2); const v = N.map((x) => Math.sin(2 * x)); assert.ok(Math.abs(v[0] - v[1]) < 1e-6); return F(Math.round(v[0] * 1e4), 1e4); } },
  { has: "Không dùng máy tính, tính sin 105° + sin 15° ta được", right: (q) => theoSo(q, so1(lay(q, /tính (sin .+) ta được$/)[1])) },
  { has: "Tam giác ABC có tan A = 2 và tan B = 3", right: (q) => { const [a, b] = soDe(q, /tan A = (\d+) và tan B = (\d+)\./); return doTu(Math.PI - Math.atan(a) - Math.atan(b)); } },
  { has: "Hình vẽ là một phần đồ thị của hàm số tuần hoàn y = f(x)", right: (q) => { const g = hocHinh(q, docDoThi, 1, 1), c = g.cong[0]; assert.equal(g.cong.length, 1); const f = (x) => { const i = c.findIndex((p) => p[0] >= x - 1e-9); if (i <= 0) return i === 0 ? c[0][1] : NaN; const [p, r] = [c[i - 1], c[i]]; return p[1] + ((r[1] - p[1]) * (x - p[0])) / (r[0] - p[0] || 1); };
    const lap = (T) => { for (let x = c[0][0]; x + T <= c[c.length - 1][0]; x += 0.05) if (Math.abs(f(x + T) - f(x)) > 0.06) return false; return true; }; return theo(q, /^(\d+)$/, (k) => { const T = +k[1]; assert.ok(T < g.xr[1] - g.xr[0]); return lap(T) && [2, 3, 4, 5].every((d) => !lap(T / d)); }); } },
  { has: "Phương trình cot x = cot(2π/5) có các nghiệm là", right: (q) => theoHo(q, lay(q, /^Phương trình (.+) có các nghiệm là$/)[1]) },
  { has: "Khi x tăng từ π/2 đến 3π/2, giá trị của sin x", right: (q) => { const m = lay(q, /từ (\S+) đến (\S+), giá trị của (.+)$/), a = so1(m[1]), b = so1(m[2]), f = f1(m[3]); return theo(q, /^(tăng|giảm) từ (\S+) (lên|xuống) (\S+)(?: rồi (tăng|giảm) về (\S+))?$/, (k) => { const c = (k[1] === "tăng") === (k[3] === "lên"); assert.ok(c, "lựa chọn viết lạ"); if (k[5]) return donDieu(f, a, (a + b) / 2, k[1] === "tăng" ? 1 : -1) && donDieu(f, (a + b) / 2, b, k[5] === "tăng" ? 1 : -1) && gan(f(a), so1(k[2])) && gan(f(b), so1(k[6])); return donDieu(f, a, b, k[1] === "tăng" ? 1 : -1) && Math.abs(f(a) - so1(k[2])) < 1e-9 && Math.abs(f(b) - so1(k[4])) < 1e-9; }); } },
  { has: "Xét hàm số y = tan x. Mỗi ý sau đúng hay sai?", right: (q) => { const f = f1(lay(q, /hàm số y = (.+)\. Mỗi/)[1]); return yTF(q, [[/^Đồ thị của hàm số đi qua điểm (\(.+\))$/, (k) => { const [a, b] = haiMut(k[1]); return gan(f(a), b); }], [/^Hàm số (đồng|nghịch) biến trên khoảng (\(.+\))$/, (k) => donDieu(f, ...haiMut(k[2]), k[1] === "đồng" ? 1 : -1)], [/^Đồ thị của hàm số cắt trục hoành tại điểm (\(.+\))$/, (k) => { const [a, b] = haiMut(k[1]); assert.equal(b, 0); return Math.abs(f(a)) < 1e-9; }], [new RegExp("^Phương trình tan x = 6 " + RE_DEM), (k) => demNghiem("tan x = 6", k)]]); } },
  { has: "Các nghiệm của phương trình cos 4x = cos x là", right: (q) => theoHo(q, lay(q, /phương trình (.+) là$/)[1]) },
  { has: "Phương trình sin 2x + cos x = 0 có bao nhiêu nghiệm thuộc khoảng (0; 16π)?", right: (q) => { const m = lay(q, /^Phương trình (.+) có bao nhiêu nghiệm thuộc khoảng (\(.+\))\?$/); return nghiemKhoang(m[1], ...haiMut(m[2]), true).length; } },
  { has: "Hàm số y = √3sin x + cos x + m (m là tham số)", right: (q) => { const m = lay(q, /y = (.+) \+ m \(m là tham số\) có giá trị lớn nhất bằng (\d+)\./), N = nghiemPT(m[1] + " = 2", -0.1, 2 * Math.PI), M_ = giaTri(f1(m[1]), 0, 2 * Math.PI)[1]; assert.ok(N.length === 1 && Math.abs(M_ - 2) < 1e-6, "giá trị lớn nhất của phần lượng giác bằng 2"); return +m[2] - 2; } },
  { has: "Ba số hạng đầu của dãy số (uₙ) với uₙ = 3ⁿ − 2 là", right: (q) => { const u = soHang(lay(q, /với uₙ = (.+) là$/)[1]); return theo(q, /^([^;]+; [^;]+; [^;]+)$/, (k) => danhSach(k[1]).every((x, i) => gan(x, u(i + 1)))); } },
  { has: "Trong một cấp số cộng (uₙ), biết u₉ = 13 và u₁₁ = 31", right: (q) => { const m = lay(q, /u([₀-₉]+) = (\S+) và u([₀-₉]+) = (\S+)\. Tìm u([₀-₉]+)\.$/), i = CHI_SO(m[1]), j = CHI_SO(m[3]), d = (so1(m[4]) - so1(m[2])) / (j - i); return phanSo(so1(m[2]) + (CHI_SO(m[5]) - i) * d); } },
  { has: "Số nào dưới đây là một số hạng của dãy số (uₙ) với uₙ = 5n + 2?", right: (q) => { const u = soHang(lay(q, /với uₙ = (.+)\?$/)[1]), L = new Set(Array.from({ length: 200 }, (_, i) => u(i + 1))); return theo(q, /^(\d+)$/, (k) => L.has(+k[1])); } },
  { has: "Số 768 là số hạng thứ mấy của cấp số nhân đó?", right: (q) => { const [a, r, v] = soDe(q, /u₁ = (\S+) và q = (\S+)\. Số (\d+) là/), u = nhanTu(a, r), N = Array.from({ length: 60 }, (_, i) => i + 1).filter((k) => gan(u(k), v)); assert.equal(N.length, 1); return N[0]; } },
  { has: "có tổng của n số hạng đầu là Sₙ = 3n² + 2n", right: (q) => { const S = soHang(lay(q, /Sₙ = (.+)\. Số hạng/)[1]), k = CHI_SO(lay(q, /Số hạng u([₀-₉]+) bằng$/)[1]), u = (n) => S(n) - (n > 1 ? S(n - 1) : 0); assert.ok(laCSC([1, 2, 3, 4, 5].map(u))); return theoSo(q, u(k)); } },
  { has: "Cộng tất cả các số nguyên từ 10 đến 99 mà chia cho 7 dư 3", right: (q) => { const [a, b, d, r] = soDe(q, /số nguyên từ (\d+) đến (\d+) mà chia cho (\d+) dư (\d+) thì/); let s = 0; for (let k = a; k <= b; k++) if (k % d === r) s += k; return s; } },
  { has: "Một ao mới đào chưa có nước", right: (q) => { const [b, p, n_] = soDe(q, /bơm vào ao (\d+) m³ nước; từ lúc bơm xong đến hết ngày, (\d+)% lượng nước trong ao thấm xuống đất và bốc hơi\. Hết ngày thứ (\d+), trong ao còn/); let s = 0; for (let k = 1; k <= n_; k++) s = (s + b) * (1 - p / 100); return s; } },
  { has: "Số đo bốn góc của một tứ giác lồi, xếp từ bé đến lớn", right: (q) => { const k = SO_DEM[lay(q, /góc lớn nhất gấp (\S+) lần góc bé nhất/)[1]], a = 360 / (1 + (1 + (k - 1) / 3) + (1 + (2 * (k - 1)) / 3) + k), G = [0, 1, 2, 3].map((i) => a * (1 + (i * (k - 1)) / 3)); assert.ok(laCSC(G) && G.every((x) => x > 0 && x < 180) && gan(G.reduce((s, x) => s + x, 0), 360)); return phanSo(G[3]); } },
  { has: "Một quán ăn thống kê số khách mỗi ngày trong 42 ngày", right: (q) => { const B = bangDe(q, /trong (\d+) ngày/), t = nhomChua(B, 2); assert.ok(t !== tenNhom(B[nhomMot(B)]), "nhóm chứa trung vị khác nhóm chứa mốt"); return theo(q, /^(\[.+\))$/, (k) => k[1] === t); } },
  // ý nghĩa của số đặc trưng: đọc loại số đặc trưng mà mỗi lựa chọn mô tả
  { has: "Kết luận nào dưới đây hợp lí nhất?", right: (q) => { const [ten_, v] = lay(q, /có (trung vị|mốt|số trung bình) bằng (\S+) giờ\./).slice(1), LOAI = [[/^Khoảng 50% số .+ từ (\S+) giờ trở lên$/, "trung vị"], [/^Nhiều .+ nhất có .+ khoảng (\S+) giờ$/, "mốt"], [/^Mọi .+ ít nhất (\S+) giờ liên tục$/, "giá trị nhỏ nhất"], [/^Tổng .+ chia cho số .+ được (\S+) giờ$/, "số trung bình"]]; return theo(q, /^(.+)$/, (k) => { const m = LOAI.map(([re, t]) => [re.exec(k[1]), t]).filter(([x]) => x); assert.ok(m.length === 1 && m[0][0][1] === v, "lựa chọn lạ: " + k[1]); return m[0][1] === ten_; }); } },
  { has: "đo thời gian dùng của 60 chiếc đồng hồ thông minh", right: (q) => { const B = bangDe(q, /của (\d+) chiếc/); return khacDacTrung(B, tuPV(B, 2)); } },
  { has: "Khối lượng hành lí kí gửi của các hành khách trên một chuyến tàu", right: (q) => { const B = hocHinh(q, docCot); return yTF(q, [[/^Có (\d+) hành khách gửi hành lí nặng từ (\d+) kg đến dưới (\d+) kg$/, (k) => B.filter((g) => toNum(g.a) >= +k[2] && toNum(g.b) <= +k[3]).reduce((s, g) => s + g.m, 0) === +k[1]], [/^Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm (\[.+\))$/, (k) => nhomChua(B, 1) === k[1]], [/^Cỡ mẫu bằng (\d+)$/, (k) => coMau(B) === +k[1]], [/^Số trung bình của mẫu số liệu ghép nhóm bằng (\S+) kg$/, (k) => eq(tbNhom(B), fr(k[1]))]]); } },
  { has: "Trường của Hà có 40 lớp góp giấy vụn", right: (q) => { const B = bangDe(q, /giấy của (\d+) lớp đã cân/), [n_] = soDe(q, /có (\d+) lớp góp/); return mul(F(n_), khacDacTrung(B, tbNhom(B))); } },
];

let n = 0;
const dung = new Set();
const LAM_TRON = { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 };
// giá trị của một lựa chọn: họ nghiệm → các nghiệm trên một đoạn, số hay biểu thức số → [số]; đọc không được thì null
const giaTriLC = (o) => { try { return /^x = .+\(k ∈ ℤ\)$/.test(o) ? hoNghiem(o, -20.05, 20.07) : [so1(o.replace(/ (?:m²|cm|kg)$/, ""))]; } catch (e) { return null; } };
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), cs_ = CHECKS.filter((c) => q.q.includes(c.has)), dai_ = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai_);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.svg) assert.ok(/\(hình vẽ\)|trong hình vẽ|^Hình vẽ là/.test(q.q), "câu có hình phải nhắc tới hình");
    else assert.ok(!/hình vẽ/i.test(q.q), "đề nhắc hình vẽ mà không có hình");
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && q.rubric.reduce((s, r) => s + r.p, 0) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Đáp số: .+$/m.test(q.x), "gợi ý ghi đáp số"); assert.ok(/^Trình bày lời giải\. /.test(q.q), "câu tự luận mở đầu bằng “Trình bày lời giải.”"); n++; return;
    }
    assert.ok(c.right, "câu chấm tự động cần right");
    const want = c.right(q);
    if (q.type === "num") {
      const a = typeof q.ans === "number" ? q.ans : toNum(fr(q.ans));
      // câu dặn làm tròn: ans là số đã làm tròn (chữ số bỏ đi ≥ 5 thì tăng), tol bằng nửa đơn vị làm tròn, lời giải ghi “≈ …”; câu khác: đáp án
      // tính chính xác (số nguyên, số thập phân tối đa hai chữ số, phân số tối giản), không có sai số
      const lt = /làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/.exec(q.q);
      if (lt) {
        const k = LAM_TRON[lt[1]], r = lamTron(want, k); assert.ok(!Number.isInteger(toNum(want)), "đáp án đúng là số nguyên, không cần làm tròn");
        assert.equal(q.tol, 10 ** -k / 2, "tol phải bằng nửa đơn vị làm tròn"); assert.ok(Math.abs(a - r) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want) + " ≈ " + r); assert.ok(q.x.includes("≈ " + fmtDec(want, k)), "lời giải ghi “≈ " + fmtDec(want, k) + "”");
      } else {
        const w = isR(want) ? want : phanSo(want); assert.ok(Math.abs(a - toNum(w)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined && !/làm tròn/.test(q.q), "đáp án tính chính xác, không cần sai số");
        if (typeof q.ans === "number") assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        else { const f = fr(q.ans); assert.ok(q.ans.replace("-", "−") === (f.n < 0 ? "−" : "") + Math.abs(f.n) + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); assert.ok(/viết kết quả dưới dạng phân số/.test(q.q), "đề dặn viết kết quả dưới dạng phân số"); }
      }
      assert.ok(String(q.ans).replace("-", "−").replace(".", ",").length <= 4, "đáp án trả lời ngắn tối đa 4 kí tự: " + q.ans);
    } else {
      const got = q.type === "tf4" ? q.a : q.o[0];
      assert.strictEqual(JSON.stringify(got), JSON.stringify(want), "đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
    }
    if (q.type === "mc") {
      assert.ok(q.o.length === 4 && new Set(q.o).size === 4, "bốn lựa chọn khác nhau");
      // không hai lựa chọn nào cùng giá trị hay cùng một họ nghiệm (học sinh loại được cả hai)
      const gt = q.o.map(giaTriLC); gt.forEach((u, i) => gt.slice(i + 1).forEach((v, j) => assert.ok(!u || !v || !(u.length === v.length && u.every((x, k) => Math.abs(x - v[k]) < 1e-6)), "hai lựa chọn như nhau: " + q.o[i] + " | " + q.o[i + 1 + j])));
      const d = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * d && q.o[0].length - d > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "tf4") { assert.ok(want.includes(true) && want.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
      // lời giải nêu từng ý a) … d) đúng như đáp án
      want.forEach((v, k) => { const m = new RegExp("(?:^|[\\s])" + "abcd"[k] + "\\) (Đúng|Sai)[:.]").exec(q.x); assert.ok(m && (m[1] === "Đúng") === v, "lời giải ý " + "abcd"[k] + ") không khớp đáp án"); }); }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "11-toan.js" && /^toan11-gk1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => new Set(hinh.filter((q) => re.test(q.svg)).map((q) => q.svg)).size;
  assert.ok(loai(/<title>Đường tròn lượng giác/) >= 1 && loai(/<title>Đồ thị của/) >= 4 && loai(/<title>Bảng tần số ghép nhóm/) >= 6 && loai(/<title>Biểu đồ tần số ghép nhóm/) >= 2, "thiếu loại hình: đường tròn lượng giác, đồ thị hàm số lượng giác, bảng tần số, biểu đồ tần số ghép nhóm"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với câu, hình cố ý viết sai ---------- */
{
  const t = (s, E, v) => assert.ok(Math.abs(bt(s)(E || {}) - v) < 1e-9 * Math.max(1, Math.abs(v)), "bộ đọc biểu thức: " + s);
  t("sin 4x cos x", { x: 0.3 }, Math.sin(1.2) * Math.cos(0.3)); t("(√3cos x + sin x)/2", { x: 0.7 }, (Math.sqrt(3) * Math.cos(0.7) + Math.sin(0.7)) / 2); t("10 · 1,15ⁿ⁻¹", { n: 3 }, 13.225); t("−2√2/3", {}, (-2 * Math.SQRT2) / 3); t("cos 60° + sin(π/6)", {}, 1);
  t("(−1)ⁿ(2n + 1)", { n: 3 }, -7); t("−3u", { u: 4 }, -12); t("7π/12", {}, (7 * Math.PI) / 12); t("cot 2x", { x: 0.4 }, 1 / Math.tan(0.8)); t("2cot x − 7", { x: Math.PI / 4 }, -5);
  const H = (s) => hoNghiem(s, 0, 2 * Math.PI - 0.01).map((x) => Math.round(x * DO));
  assert.deepEqual(H("x = π/6 + kπ (k ∈ ℤ)"), [30, 210]); assert.deepEqual(H("x = 140° + k360° hoặc x = −100° + k360° (k ∈ ℤ)"), [140, 260]); assert.deepEqual(H("x = k2π/3 hoặc x = k2π/5 (k ∈ ℤ)"), [0, 72, 120, 144, 216, 240, 288]); assert.deepEqual(H("x = kπ (k ∈ ℤ)"), [0, 180]);
  assert.equal(nghiemPT("sin x = 1/2", 0, 2 * Math.PI).length, 2); assert.equal(nghiemPT("cos x = 1", -0.1, 2 * Math.PI + 0.1).length, 2); assert.equal(nghiemPT("sin x = 3/2", -9, 9).length, 0); assert.equal(nghiemPT("tan x = 50", 0, 1.5706).length, 1);
  assert.ok(donDieu(Math.sin, -1.5, 1.5, 1) && !donDieu(Math.sin, 0, 3, 1) && !donDieu(Math.tan, 0, 3, 1) && dongNhat("2sin x cos x", "sin 2x", "x") && !dongNhat("sin 2x", "2sin x", "x"));
  assert.ok(hamLe(f1("−2sin x")) && hamChan(f1("cos 3x")) && !hamLe(f1("x + 1")) && chuKiNN(f1("sin(2x)"), Math.PI) && !chuKiNN(f1("sin(2x)"), 2 * Math.PI));
  assert.ok(laCSC([5, 2, -1]) && !laCSC([1, 2, 4]) && laCSN([3, -6, 12]) && !laCSN([1, 2, 3]) && nNhoNhat((k) => k * k > 50) === 8 && CHI_SO("₁₀") === 10 && Math.abs(timGoc(Math.cos, 0.5, 0, 3) - Math.PI / 3) < 1e-9);
  // số đặc trưng của mẫu số liệu ghép nhóm: bảng đối xứng (trung bình = trung vị = mốt) và bảng tính tay
  const BA = (r) => r.map(([a, b, m]) => ({ a: F(a), b: F(b), m })), B1 = BA([[0, 10, 3], [10, 20, 8], [20, 30, 3]]), B2 = BA([[0, 4, 2], [4, 8, 6], [8, 12, 3]]);
  assert.ok(eq(tbNhom(B1), F(15)) && eq(tuPV(B1, 2), F(15)) && eq(motNhom(B1), F(15)) && eq(tbNhom(B2), F(70, 11)) && eq(tuPV(B2, 2), F(19, 3)) && eq(motNhom(B2), F(44, 7)));
  assert.throws(() => nhomQ(BA([[0, 1, 5], [1, 2, 5]]), 2), /đúng bằng tần số tích luỹ/); assert.throws(() => motNhom(BA([[0, 1, 5], [1, 3, 2]])), /độ dài bằng nhau/); assert.throws(() => khacDacTrung(B1, F(15)), /gần bằng nhau/);
  // hai lựa chọn viết khác nhau mà cùng họ nghiệm, cùng giá trị thì nhận ra
  { const cung = (a, b) => JSON.stringify(giaTriLC(a).map((x) => x.toFixed(6))) === JSON.stringify(giaTriLC(b).map((x) => x.toFixed(6))); assert.ok(cung("x = 3π/5 + kπ (k ∈ ℤ)", "x = −2π/5 + kπ (k ∈ ℤ)") && cung("cos 155°", "cos 205°") && !cung("x = π/7 + k2π (k ∈ ℤ)", "x = π/7 + kπ (k ∈ ℤ)") && giaTriLC("sin 6α") === null); }
  // bộ đọc hình bắt được hình vẽ sai
  const tim = (has) => pool.questions.find((q) => q.q.includes(has)), sai = (f, re) => assert.throws(f, re);
  const h1 = tim("Hình chữ nhật MNPQ").svg; sai(() => docChuNhat(h1.replace(">0,6<", ">0,8<"), "thử"), /khác hoành độ/); sai(() => docChuNhat(h1.replace(/(<circle cx=")([\d.]+)(" cy="[\d.]+" r="3")/, (m, a, x, b) => a + (+x + 6) + b), "thử"), /không nằm trên đường tròn/);
  const h2 = tim("một khoảng đồng biến của hàm số").svg; sai(() => docDoThi(h2.replace(">π/2<", ">π<"), Math.PI / 2, 1, "thử"), /không đứng đúng chỗ/); assert.ok(!khopDoThi(docDoThi(h2, Math.PI / 2, 1, "thử"), Math.cos, -Math.PI, 2 * Math.PI));
  const h3 = tim("ghi lại tốc độ của các ô tô").svg; sai(() => docCot(h3.replace(">22<", ">21<"), "thử"), /mà ghi 21/); sai(() => docCot(h3.replace(/(<rect x=")([\d.]+)/, (m, a, x) => a + (+x - 5)), "thử"), /kề nhau/);
  const h4 = tim("của 64 căn hộ"); sai(() => docBangNhom(h4.svg.replace(">[70; 85)<", ">[72; 85)<"), "thử"), /không nối nhau/); sai(() => bangDe({ q: "của 65 căn hộ", svg: h4.svg }, /của (\d+) căn hộ/), /khác bảng/);
  const h5 = tim("Phần đồ thị cho trong hình vẽ").svg, g5 = docDoThi(h5, Math.PI / 2, 1, "thử"); assert.ok(khopNhanh(g5, HAM.cot) && !khopNhanh(g5, Math.tan));
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
// kì thi gk1-l11 gắn đủ ba mã, phạm vi ghi từng môn (Toán: Bài 1–9)
{ const ev = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l11"); assert.ok(ev, "thiếu kì thi gk1-l11");
  DE.concat(POOL).forEach((id) => assert.ok(ev.banks.includes(id), "gk1-l11 chưa gắn " + id)); assert.ok(/^Toán: Bài 1–9[ .]/.test(ev.scope), "phạm vi Toán của gk1-l11"); }
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// bốn chủ đề của Chương I–III, đúng chữ bốn chủ đề đầu của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho)
const KHO1 = bank("toan11-ck1-ngau-nhien");
assert.deepEqual(CHU_DE, Object.keys(KHO1.pool.matrix).slice(0, 4), "chữ chủ đề như kho cuối kì I, theo thứ tự bài");
assert.deepEqual(CHU_DE.map((t) => M[t].reduce((a, b) => a + b, 0)), [5, 7, 8, 5], "Bài 1–2: 5 câu, Bài 3–4: 7 câu, Bài 5–7: 8 câu, Bài 8–9: 5 câu");
DE.concat(POOL).forEach((id) => { const nt = bank(id).note; assert.ok(nt.includes("Bài 1–9") && nt.includes("Chương I–III") && nt.includes("chỉ kiểm tra đến Bài 7") && nt.includes("Chương IV") && nt.includes("đề cuối kì I") && nt.includes("xem đề cương"), id + ": lời dặn ghi phạm vi, cách bỏ qua hay ôn thêm khi trường kiểm tra khác");
  assert.ok(!/ma trận|cấu trúc đề|Có lời giải|chủ đề ghi theo|\d+ câu/i.test(nt), id + ": lời dặn không ghi số câu, ma trận, chữ dặn người làm đề (X86)"); });
// hai đề cố định và câu riêng đều chia đúng ma trận, nên mỗi ô có gấp ba số câu ô đó rút, đã làm một đề cố định vẫn đủ câu mới
DE.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => mine.filter((q) => q.topic === t && q.lv === l).length), v, "câu riêng không đúng ma trận ở chủ đề " + t));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
const tuDong = (t) => pool.questions.filter((q) => q.topic === t && q.type !== "essay").length;
CHU_DE.forEach((t) => assert.ok(tuDong(t) >= 10, "chủ đề “" + t + "” chỉ có " + tuDong(t) + " câu chấm tự động trong kho giữa kì I"));
// câu tự luận: mỗi đề cố định một câu, ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
{ const tl = pool.questions.filter((q) => q.type === "essay"); assert.ok(tl.length === 2 && tl.every((q) => q.lv === 3) && new Set(tl.map((q) => q.topic)).size === 2 && DE.every((id) => bank(id).questions.filter((q) => q.type === "essay").length === 1), "hai câu tự luận ở hai ô Vận dụng khác nhau"); }
DE.forEach((id) => { const d = (t) => bank(id).questions.filter((q) => q.type === t).length; assert.ok(d("tf4") === 3 && d("num") >= 4 && d("mc") >= 10, id + ": cần đủ nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn"); });
// đúng/sai 4 ý: ít nhất 6 câu trong kho, kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const tf4 = pool.questions.filter((q) => q.type === "tf4"), kieu = {}; assert.ok(tf4.length >= 6, "đúng/sai 4 ý: ít nhất 6 câu trong kho");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; }); assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại, cả hai loại cộng lại không ít hơn một phần sáu
{ const mc = pool.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const nhat = mc.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mc.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(nhat <= mc.length / 3 && ngan <= mc.length / 3 && nhat + ngan >= mc.length / 6, "đáp án đúng là lựa chọn dài nhất (" + nhat + ") hay ngắn nhất (" + ngan + ") trong " + mc.length + " câu nhiều lựa chọn"); }
// đáp án không là lựa chọn duy nhất có chữ của nhãn chủ đề (Rút ra N6, N16b)
{ const phanNhan = (t) => t.split(/ và |, |\. /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  pool.questions.filter((q) => q.type === "mc").forEach((q) => phanNhan(q.topic).forEach((c) => { if (q.o[0].toLowerCase().includes(c)) assert.ok(q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${q.o[0]}” lặp chữ “${c}” của nhãn chủ đề`); })); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
pool.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|phương trình|hàm số|dãy số) (thứ|số) (nhất|hai|ba|tư|\d)(?! của)|phương án [A-D]\b/i.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
let essays = 0;
const seen = new Set();
const thu = (hist) => { const d = Quiz.draw(pool, hist); assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; ")); assert.equal(d.questions.length, pool.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t)); assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2); return d; };
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
DE.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
// đề “Ôn chủ đề” rút được 10 câu của mỗi chủ đề
CHU_DE.forEach((t) => { const tb_ = Quiz.topicBank(BANKS.filter((b) => b.grade === 11 && b.subject === "Toán"), t, { grade: 11, subject: "Toán" }); assert.ok(tb_ && tb_.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/11-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng; đáp án không trùng đáp án câu
   cùng chủ đề trong kho này ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "11-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- phép tính viết trong lời giải, thang chấm (như tests/vatli-hoahoc10-ck1.js) ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − · : / ( ) [ ] √ ² ³ % thì tính lại: “=” phải đúng, “≈”
   đúng đến chữ số cuối đã viết. Vế có chữ (tên đại lượng, x, n, π, sin) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const val = (s) => +String(s).replace(/\s/g, "").replace("−", "-").replace(",", ".");
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[√()²³%+−·÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "√") { v = nhan(); return v === null || v < 0 ? null : (phep++, Math.sqrt(v)); }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (["²", "³", "%"].includes(t[i])) { const m = t[i++]; if (m !== "%") phep++; v = m === "%" ? v / 100 : v ** (m === "²" ? 2 : 3); }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["·", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "·" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem_ = 0; const m = String(s).replace(/ : /g, " ÷ ").replace(/\[/g, "(").replace(/\]/g, ")").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s√()²³%+−·÷/,])([\d ,√()²³%+−·÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^(?:[\d(√]|−\d)/.test(L) ? tinhBT(L) : null; // “−8 + 12” viết liền dấu; “x − 8 + 12” thì bỏ qua
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?(?:\/\d+)?)(%?)(?!\s*[·+−÷/²³]|\d|[a-zπα])/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : toNum(fr(so_[1])) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? 0.5 * 10 ** -phay + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem_++;
  }
  return dem_;
};
{ let soPhep = 0; pool.questions.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s, q.q.slice(0, 50)); })); assert.ok(soPhep >= 50, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
  assert.equal(kiemPhepTinh("Tổng là 6 · (−2)² = 24; 12 · [2 · (−1) + 11 · 4]/2 = 6 · 42 = 252; (10 + 15) : 2 = 12,5; 2/3 = 4/6; 19/7 ≈ 2,71.", "thử"), 6);
  ["6 · (−2)² = −24", "(12 + 13) : 2 = 12", "40 + (60 − 58)/14 · 10 ≈ 41,5", "3/4 − 1/2 = 1/3"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s)); }

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-ck1.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một hay hai câu mỗi
   ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm cùng một ô
   rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-gk1.js) giữa hai câu rút được cùng lúc: mọi cặp câu của kho (đề “Ôn chủ đề” rút chung
   cả chủ đề), và với lời dặn; rồi giữa câu cùng chủ đề của kho này và kho cuối kì I. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”), đáp án có đơn vị ° tìm cả số kèm “°” ở đó; đáp án bằng chữ có ở câu
   kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM, DA_XEM_CHU_DE. ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿ]|\\s*[·+−:](?:\\s|\\d|\\()|\\s\\d{3}(?!\\d)|\\s(?:sin|cos|tan|cot)\\b)"; // số đứng trước chữ, ngoặc, hàm lượng giác là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + (a.endsWith("°") ? "" : SAU), "u").test(s);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan11-gk1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
KHO1.pool.from.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, "ck1-" + id.replace("toan11-ck1-", "") + "#" + (i + 1))));
KHO1.questions.filter((q) => q.src === KHO1.id).forEach((q, i) => ten.set(q.q, "ck1-own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const hienSo = (q) => (typeof q.ans === "number" ? fmtSo(q.ans) : q.ans.replace("-", "−"));
const doLo = (qs, name, cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.filter((q) => q.type !== "note").forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+(?:\/\d+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*(?:,\d+)?(?![\d/π]| ·)/g) || []).forEach((x) => (/,/.test(x) ? kq.push(x) : so_.push(val(x))));
    else if (q.type === "num") { them_(hienSo(q)); if (q.unit === "°") kq.push(hienSo(q) + "°"); } else if (q.type === "mc") them_(q.o[0]);
    qs.forEach((p) => {
      if (p === q || !cap(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so_.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo_.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo_.push(at + a));
      cum.filter((s) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + s.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo: lo_, chuLo };
};
const { lo: loDA, chuLo } = doLo(pool.questions.concat(NOTES), (q) => ten.get(q.q));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + loDA.concat(chuLo).join("\n"));
// câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho): không trùng đáp án (kể cả trong kho này), không lộ đáp án của nhau
const kho1 = KHO1.questions.filter((q) => CHU_DE.includes(q.topic));
const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "num" ? hienSo(q) + (q.unit === "°" ? "°" : "") : null);
pool.questions.forEach((q, i) => { const a = daAn(q); if (a === null) return; pool.questions.slice(i + 1).concat(kho1).filter((p) => p.topic === q.topic && daAn(p) === a).forEach((p) => assert.fail(`${ten.get(q.q)} trùng đáp án “${a}” với ${ten.get(p.q)}`)); });
const loCD = CHU_DE.flatMap((t) => { const r = doLo(pool.questions.concat(kho1).filter((q) => q.topic === t), (q) => ten.get(q.q), (p, q) => ten.get(p.q).startsWith("ck1") !== ten.get(q.q).startsWith("ck1")); return r.lo.concat(r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + loCD.join("\n"));
// chuỗi 3 từ chung của môn khi tests/soat-nhap.js dò lộ đáp án
const CUM_CHUNG = [];
// đã xem (Phiên N11-gk1-toan)
const DA_XEM = [
  // dòng của tests/soat-nhap.js (số dưới 10, chuỗi 3 kí hiệu của đáp án): số cho sẵn, chỉ số, số trong phép tính của lời giải; “40” là chiều dài cánh
  // quạt, “15” là tử số của tổng cấp số nhân; mảnh biểu thức chung (π/6, 3 + k2π, x = 2π, y = tan, y = cot, y = sin, 4/n +, − 3 với n); đã xem tay, không lộ
  "gk1-de1#11 → gk1-de1#6: π 6 +", "gk1-de1#11 → gk1-de1#6: 6 + kπ", "gk1-de1#8 → gk1-de1#13: 7", "gk1-de1#11 → gk1-de1#13: 7", "gk1-de1#12 → gk1-de1#13: 7",
  "gk1-de1#15 → gk1-de1#13: 7", "gk1-de1#24 → gk1-de1#13: 7", "gk1-de1#3 → gk1-de1#14: -4", "gk1-de1#5 → gk1-de1#17: 40", "gk1-de1#12 → gk1-de1#19: 6",
  "gk1-de1#16 → gk1-de1#19: 6", "gk1-de1#24 → gk1-de1#19: 6", "gk1-de1#14 → gk1-de1#25: 9", "gk1-de2#10 → gk1-de2#12: 9", "gk1-de2#16 → gk1-de2#12: 9",
  "gk1-de2#1 → gk1-de2#17: 2", "gk1-de2#2 → gk1-de2#17: 2", "gk1-de2#5 → gk1-de2#17: 2", "gk1-de2#7 → gk1-de2#17: 2", "gk1-de2#8 → gk1-de2#17: 2",
  "gk1-de2#11 → gk1-de2#17: 2", "gk1-de2#14 → gk1-de2#17: 2", "gk1-de2#2 → gk1-de2#22: 3", "gk1-de2#5 → gk1-de2#22: 3", "gk1-de2#16 → gk1-de2#22: 3",
  "gk1-de2#18 → gk1-de2#22: 3", "gk1-ngau-nhien#20 → gk1-ngau-nhien#6: 4", "gk1-ngau-nhien#13 → gk1-ngau-nhien#16: 9",
  "gk1-ngau-nhien#14 → gk1-ngau-nhien#16: 9", "gk1-de1#6 → ck1-ngau-nhien#8: y = tan", "gk1-de1#6 → ck1-ngau-nhien#8: = tan x",
  "gk1-ngau-nhien#12 → gk1-de1#6: π 6 +", "gk1-de1#8 → ck1-ngau-nhien#12: 7", "gk1-de1#11 → ck1-ngau-nhien#11: 5", "gk1-de1#11 → ck1-ngau-nhien#12: 7",
  "gk1-de1#12 → ck1-de1#3: = 2 +", "gk1-de1#12 → ck1-de1#4: = π 3", "gk1-de1#12 → ck1-de1#4: π 3 +", "gk1-de1#12 → ck1-de1#4: 3 + k2π",
  "gk1-de1#12 → ck1-de2#5: 6", "gk1-de1#12 → ck1-ngau-nhien#12: 7", "gk1-de2#6 → gk1-de1#12: 8", "gk1-de2#11 → gk1-de1#12: 8", "ck1-de2#7 → gk1-de1#13: 7",
  "ck1-ngau-nhien#15 → gk1-de1#13: 7", "gk1-de2#16 → gk1-de1#13: 7", "gk1-ngau-nhien#18 → gk1-de1#13: 7", "gk1-de1#14 → ck1-ngau-nhien#14: 4 n +",
  "gk1-de1#17 → ck1-de1#8: 15", "ck1-de1#7 → gk1-de1#19: 6", "ck1-de2#7 → gk1-de1#19: 6", "ck1-ngau-nhien#6 → gk1-de2#4: + cos 3x",
  "gk1-de2#6 → ck1-de2#5: 6", "gk1-de2#7 → ck1-ngau-nhien#7: y = sin", "ck1-de1#3 → gk1-de2#8: y = cot", "gk1-de2#8 → ck1-ngau-nhien#8: y = tan",
  "gk1-de2#8 → ck1-ngau-nhien#8: = tan x", "gk1-de2#8 → ck1-ngau-nhien#10: x = 2π", "gk1-de1#6 → gk1-de2#8: y = cot", "gk1-de1#6 → gk1-de2#8: = cot x",
  "gk1-de2#10 → ck1-de2#5: 6", "gk1-de2#11 → ck1-de1#4: 3 + k2π", "gk1-de2#11 → ck1-de2#5: 6", "ck1-ngau-nhien#15 → gk1-de2#13: − 3 với",
  "ck1-ngau-nhien#15 → gk1-de2#13: 3 với n", "gk1-de2#14 → ck1-ngau-nhien#14: uₙ = 4", "gk1-de1#15 → gk1-de2#14: + 3 n",
  "gk1-de2#16 → ck1-ngau-nhien#14: 4 n +", "ck1-ngau-nhien#14 → gk1-de2#17: 2", "ck1-ngau-nhien#15 → gk1-de2#17: 2", "ck1-ngau-nhien#16 → gk1-de2#17: 2",
  "gk1-de2#18 → ck1-ngau-nhien#17: 8", "gk1-ngau-nhien#4 → ck1-ngau-nhien#1: √3 2", "gk1-ngau-nhien#6 → ck1-ngau-nhien#11: 5",
  "ck1-de1#4 → gk1-ngau-nhien#7: x = 2π", "ck1-ngau-nhien#10 → gk1-ngau-nhien#7: x = 2π", "gk1-ngau-nhien#7 → ck1-ngau-nhien#10: x = 2π",
  "gk1-de2#8 → gk1-ngau-nhien#7: x = 2π", "gk1-ngau-nhien#9 → ck1-de2#5: 6", "gk1-ngau-nhien#9 → ck1-ngau-nhien#8: y = tan",
  "gk1-ngau-nhien#9 → ck1-ngau-nhien#8: = tan x", "ck1-de2#5 → gk1-ngau-nhien#10: k2π 3 hoặc", "ck1-de2#5 → gk1-ngau-nhien#10: 3 hoặc x",
  "gk1-ngau-nhien#16 → ck1-ngau-nhien#17: 8", "gk1-de1#14 → gk1-ngau-nhien#16: 9", "gk1-de2#16 → gk1-ngau-nhien#16: 9",
];
// y = tan x là hàm số cho sẵn của câu đúng/sai, là lựa chọn sai của câu đọc đồ thị y = cot x; hai câu đó không nói chu kì của hàm số nào, nên không trả
// lời câu “Hàm số nào dưới đây tuần hoàn với chu kì π?” của kho cuối kì I
const DA_XEM_CHU_DE = ["own#9 lộ đáp án ck1-own#8: y = tan x", "de2#8 lộ đáp án ck1-own#8: y = tan x"];
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loCD.filter((s_) => !DA_XEM_CHU_DE.includes(s_)), [], "đáp án có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Phương trình nào dưới đây vô nghiệm?"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Các ống nhựa trong kho"), gia(khac, "Tổng số ống là 264.")]), [264]); assert.deepEqual(thuLo([tim("Các ống nhựa trong kho"), gia(khac, "Có 264 cách.")]), []);
  assert.deepEqual(thuLo([tim("Số đo bốn góc của một tứ giác lồi"), gia(khac, "Góc đó bằng 144°.")]), ["144°"]); assert.deepEqual(thuLo([tim("người ta căng hai dây neo"), gia(khac, "Kết quả là 4/7.")]), ["4/7"]);
  assert.deepEqual(thuLo([tim("Giá trị của tan 510°"), gia(khac, "Vậy tan x = −√3/3.")]), ["−√3/3"]); }

/* ---------- so chuỗi từ (như tests/toan11-ck1.js): bỏ dấu, gộp nguyên âm, bỏ cụm chung của môn ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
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
const TU_CHUNG = [...CHU_DE, "giá trị lượng giác của góc lượng giác", "công thức lượng giác", "hàm số lượng giác", "phương trình lượng giác cơ bản", "dãy số", "cấp số cộng", "cấp số nhân", "cấp số cộng và cấp số nhân",
  "mẫu số liệu ghép nhóm", "các số đặc trưng đo xu thế trung tâm", "mỗi ý sau đúng hay sai", "trình bày lời giải", "khẳng định nào sau đây đúng", "nào sau đây", "nào dưới đây",
  "làm tròn kết quả đến hàng đơn vị", "làm tròn kết quả đến hàng phần mười", "làm tròn đến hàng phần mười", "viết kết quả dưới dạng phân số",
  // tên gọi, thuật ngữ, cách hỏi chung của Chương I–III (như sách)
  "đường tròn lượng giác", "góc lượng giác", "đồ thị của hàm số", "tập xác định của hàm số", "tập giá trị của hàm số", "tuần hoàn với chu kì", "hàm số chẵn", "hàm số lẻ", "đồng biến trên khoảng", "nghịch biến trên khoảng",
  "song song với hai trục toạ độ", "có bao nhiêu nghiệm thuộc khoảng", "các nghiệm của phương trình", "nghiệm của phương trình", "có các nghiệm là", "có giá trị lớn nhất", "giá trị lớn nhất", "giá trị nhỏ nhất", "cắt đồ thị hàm số", "tại hai điểm phân biệt",
  "số hạng đầu", "số hạng tổng quát", "của cấp số cộng", "của cấp số nhân", "công sai", "công bội", "lập thành một cấp số cộng", "lập thành cấp số cộng", "lập thành cấp số nhân", "hệ thức truy hồi", "tính tổng của", "hình thức lãi kép",
  "bảng tần số ghép nhóm", "giá trị đại diện của nhóm", "giá trị đại diện", "nhóm có tần số lớn nhất", "nhóm chứa mốt", "mốt của mẫu số liệu", "trung vị của mẫu số liệu", "tứ phân vị thứ nhất", "của mẫu số liệu ghép nhóm này", "của mẫu số liệu", "có độ dài bằng nhau"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Biểu thức của hàm số, dãy
   số, phương trình lượng giác trong đề bài không là của ví dụ, bài tập trong sách Toán 11 (dò trong chữ OCR đã bỏ khoảng trắng; chữ nhỏ
   trên dòng khớp một kí tự bất kì hoặc không có). Tần số của bảng, biểu đồ (4 số liền nhau) không có trong sách. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-11-tap-1/.test(f)), "OnUp-Book có Toán 11 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  const goc = SACH.filter((f) => /toan-11/.test(f)).map((f) => fs.readFileSync(f, "utf8")), toan = goc.map((s) => s.replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|"), soSach = goc.map((s) => " " + (s.match(/\d+(?:,\d+)?/g) || []).join(" ") + " ").join("|");
  const NHO = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ˣⁿ₀₁₂₃₄₅₆₇₈₉", mau = (e) => [...e.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/^\((.*)\)$/, "$1")].map((c) => (NHO.includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join("");
  const coSach = (e) => new RegExp("(?<!\\d)" + mau(e)).test(toan);
  const hamSach = new Set(), rut = (s) => [...s.matchAll(/(?:y|[a-zα]\(t\)|uₙ|Sₙ) = ([^;:?=]+?)(?=[;:?=]|[.,](?:\s|$)| trên| có| với| và| khi| bằng| thuộc| tại| là| \(|$)/g)].map((m) => m[1]).concat([...s.matchAll(/hương trình ([^.,;:?]+? = [^.,;:?]+?)(?= có| là| thuộc|\?|\.)/g)].map((m) => m[1]));
  const daDo = pool.questions.flatMap((q) => rut(q.q).concat((q.o || []).flatMap(rut)).map((e) => [ten.get(q.q), e.trim()])).filter(([, e]) => /[a-zα]/.test(e) && !/\p{L}{2,}/u.test(e.replace(/sin|cos|tan|cot|kπ|k2π/g, " ")) && e.replace(/[\s()]/g, "").length >= 6);
  daDo.forEach(([t_, e]) => { if (coSach(e)) hamSach.add(t_ + ": " + e); });
  if (process.env.DO_SACH) console.log("Biểu thức đã dò: " + daDo.map((x) => x.join(": ")).join(" | "));
  assert.ok(daDo.length >= 10 && coSach("uₙ = 5n − 1".slice(5)) && coSach("−2n + 3"), "bộ dò biểu thức tìm được biểu thức có trong sách"); assert.deepEqual([...hamSach], [], "biểu thức, phương trình trùng của ví dụ, bài tập trong sách Toán 11");
  hinh.filter((q) => /<title>(Bảng|Biểu đồ) tần số/.test(q.svg)).forEach((q) => { const ds = /<title>Biểu đồ/.test(q.svg) ? [docCot(q.svg)] : docBangNhom(q.svg, "bảng", /Hãng B/.test(q.svg) ? 3 : 2).mau; ds.forEach((B) => { const m = B.map((g_) => g_.m); for (let i = 0; i + 4 <= m.length; i++) assert.ok(!soSach.includes(" " + m.slice(i, i + 4).join(" ") + " "), ten.get(q.q) + ": bốn tần số liền nhau như bảng trong sách: " + m.slice(i, i + 4)); }); });
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng đề
   bài câu của 9-toan.js, 10-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 11) và của các kho Toán 11 khác; đề bài cùng lựa chọn không gần
   trùng câu của kho cuối kì I (cặp hai âm tiết chung); hai câu trong kho không có chuỗi 6 từ nào trùng nhau (mỗi câu một cách hỏi) ---------- */
{
  const ngoai = (b) => !(b.file === "11-toan.js" && /^toan11-gk1-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const ganKho = BANKS.filter((b) => ["9-toan.js", "10-toan.js", "12-toan.js"].includes(b.file) || (b.file === "11-toan.js" && ngoai(b))).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(ganKho, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 10-toan.js, 12-toan.js, các kho Toán 11 khác");
  const cung = pool.questions.map((q) => ({ id: ten.get(q.q), s: " " + khongDau(q.q) + " " }));
  const lap = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => cung.filter((o) => o.id !== ten.get(q.q) && o.s.includes(" " + c + " ")).map((o) => [ten.get(q.q), o.id].sort().join(" ~ ") + ": " + c))))];
  assert.deepEqual(lap, [], "đề bài hai câu trong kho có chuỗi 6 từ trùng nhau");
  // gần trùng (như tests/toan10-gk1.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho cuối kì I và số cặp chung từ
  // một nửa số cặp của câu ít cặp hơn thì báo. Không tính cụm chung của đề Toán (CUM), cặp có số hay chữ đơn, cặp của nhãn chủ đề và cặp có ở từ 3%
  // số câu của data/banks/11-toan.js.
  const CUM = ["mỗi ý sau đúng hay sai", "trình bày lời giải", "nào dưới đây", "nào sau đây", "làm tròn kết quả đến hàng", "viết kết quả dưới dạng phân số", "các nghiệm của phương trình", "có các nghiệm là", "của mẫu số liệu ghép nhóm này", "đường tròn lượng giác", "cấp số cộng (uₙ)", "cấp số nhân (uₙ)", "của cấp số cộng", "của cấp số nhân", "số hạng tổng quát", "số hạng đầu", "giá trị lớn nhất", "giá trị nhỏ nhất", "hình vẽ"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const deToan11 = BANKS.filter((b) => b.file === "11-toan.js").flatMap(cauKho), df = {};
  deToan11.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * deToan11.length)); };
  const gan_ = pool.questions.flatMap((q) => { const c = capAm(q); return kho1.map((p) => { const d = capAm(p), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${ten.get(p.q)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho cuối kì I");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + new Set(hinh.map((q) => q.svg)).size + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + CHU_DE.map((t) => M[t].reduce((a, b) => a + b, 0)).join(" – ") + " câu); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
