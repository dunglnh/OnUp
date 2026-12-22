// Tính lại đáp án ngân hàng Toán 11 cuối kì I (data/banks/11-toan.js): hai đề cố định toan11-ck1-de1, toan11-ck1-de2 và các câu
// riêng của đề ngẫu nhiên toan11-ck1-ngau-nhien (Phiên N11-ck1-toan; Toán 11 tập một, Bài 1–17, trọng tâm Bài 10–17). Mỗi câu khớp đúng
// một mục kiểm tra (theo chữ has trong đề bài), mục đó đọc số liệu, biểu thức trong đề (hay trong hình) rồi tính lại đáp án: trắc nghiệm
// o[0] (đúng một lựa chọn thoả), đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Chương I: bộ đọc biểu thức hiểu sin, cos, tan, cot (góc rađian, góc độ “50°”, sin²α, sin 4x cos x), tập xác định, tập giá trị, tính
// chẵn lẻ, chu kì nhỏ nhất thử bằng số; phương trình lượng giác giải bằng số trên một đoạn rộng rồi so với họ nghiệm “x = a + k2π”, đếm
// nghiệm trên khoảng. Chương II: số hạng, hệ thức truy hồi, tổng tính trực tiếp từng số hạng. Chương III: số trung bình, trung vị, tứ
// phân vị, mốt của mẫu số liệu ghép nhóm bằng số hữu tỉ theo đúng công thức của sách, số liệu đọc từ bảng trong hình. Chương IV: mệnh đề
// song song, cắt nhau, chéo nhau, đồng phẳng, giao tuyến, giao điểm, hình chiếu song song, thiết diện tính trên toạ độ của nhiều hình
// không gian (kết quả phải như nhau ở mọi hình). Chương V: giới hạn của dãy số, của hàm số (tại một điểm, một bên, tại vô cực) tính bằng
// số có ngoại suy; hàm số cho bởi nhiều công thức, tính liên tục, giá trị tham số. Đọc lại hình: đường tròn lượng giác, đồ thị hàm số
// lượng giác (trục hoành chia theo π), đồ thị nhiều khúc có chấm đặc, chấm rỗng, bảng tần số ghép nhóm, hình chóp, hình hộp, hình lăng
// trụ, tứ diện (điểm có nhãn khớp một phép chiếu song song của toạ độ, đoạn bị khối che vẽ nét đứt, đoạn thấy vẽ nét liền, cả đoạn nằm
// ngoài khối), dãy hình vuông nối trung điểm. Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 9 chủ đề (Chương I–III 10 câu, Chương IV–V 15
// câu; hai đề cố định đúng ma trận; câu riêng chỉ ở ô có rút; rút thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), chủ đề
// nào cũng có ít nhất 10 câu chấm tự động ngay trong kho này, câu tự luận chỉ ở ô Vận dụng rút 1 câu, đúng/sai 4 ý không lặp kiểu Đ/S,
// đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, phép
// tính viết trong lời giải đúng, chữ trong hình vừa khung và không đè nhau, dò lộ đáp án giữa mọi cặp câu và với lời dặn, đề bài không gần
// trùng câu của 9-toan.js, 10-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 11), các kho Toán 11 khác, và nếu có ../OnUp-Book
// thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; hàm số, dãy số, phương trình lượng giác không là của ví dụ,
// bài tập trong sách Toán 11) và với câu của mọi kho khác.
// Chạy: node tests/toan11-ck1.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan11-ck1-ngau-nhien";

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
// mệnh đề so sánh hai biểu thức: "tan α = −5/12", "cos α > 0"
const menhDe = (s, E = {}) => { const m = /^(.+?) (=|<|>|≤|≥) (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s); const d = bt(m[1])(E) - bt(m[3])(E); assert.ok(Number.isFinite(d), "mệnh đề không tính được: " + s); return SS[m[2]](d); };

/* ---------- Chương I: hàm số, phương trình lượng giác ---------- */
// các điểm dễ không xác định của hàm số lượng giác, phân thức: bội của π/24, số nguyên, và một lưới lệch
const DIEM_THU = [...Array.from({ length: 193 }, (_, k) => ((k - 96) * Math.PI) / 24), ...Array.from({ length: 61 }, (_, k) => k - 30), ...Array.from({ length: 400 }, (_, k) => -20 + k * 0.1003 + 0.0117)];
const xdR = (f) => DIEM_THU.every((x) => xacDinh(f(x)));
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
// họ nghiệm viết "x = π/3 + k2π (k ∈ ℤ)" → các giá trị trong [lo; hi]
const hoNghiem = (s, lo, hi) => { const m = /^x = (.+) \+ k(\S*) \(k ∈ ℤ\)$/.exec(s); assert.ok(m, "họ nghiệm lạ: " + s); const a = so1(m[1]), T = so1(m[2] || "1"), r = []; assert.ok(T > 0);
  for (let k = Math.ceil((lo - a) / T - 1e-9); a + k * T <= hi + 1e-9; k++) r.push(a + k * T); return r; };
const cungNghiem = (A, B) => A.length === B.length && A.every((x, i) => Math.abs(x - B[i]) < 1e-3);
const theoHo = (q, src) => { const N = nghiemPT(src, -30.05, 30.07); assert.ok(N.length >= 3, "phương trình có ít nghiệm quá: " + src); return theo(q, /^(x = .+)$/, (k) => cungNghiem(N, hoNghiem(k[1], -30.05, 30.07))); };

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

/* ---------- Chương IV: toạ độ trong không gian ---------- */
const v3 = (A, B) => [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len3 = (a) => Math.sqrt(dot3(a, a));
const lerp = (A, B, t) => A.map((x, i) => x + (B[i] - x) * t);
const trung = (A, B) => lerp(A, B, 0.5);
const tam3 = (A, B, C) => A.map((x, i) => (x + B[i] + C[i]) / 3);
const EPS = 1e-9;
const songSongV = (u, v) => len3(cross3(u, v)) < EPS * Math.max(1, len3(u) * len3(v));
const tenD = (s) => { const t = s.match(/[A-Z]′?/g); assert.ok(t && t.join("") === s.replace(/[()\s,]/g, ""), "tên lạ: " + s); return t; };
const diemP = (P, k) => { assert.ok(P[k], "chưa có điểm " + k); return P[k]; };
const dt = (P, s) => { const t = tenD(s); assert.equal(t.length, 2, "đường thẳng lạ: " + s); const A = diemP(P, t[0]), u = v3(A, diemP(P, t[1])); assert.ok(len3(u) > EPS); return { A, u }; };
const mp = (P, s) => { const t = tenD(s).map((k) => diemP(P, k)); assert.ok(t.length >= 3); const n = cross3(v3(t[0], t[1]), v3(t[0], t[2])); assert.ok(len3(n) > EPS, "ba điểm thẳng hàng: " + s); t.forEach((X) => assert.ok(Math.abs(dot3(n, v3(t[0], X))) < EPS, "các điểm không đồng phẳng: " + s)); return { M: t[0], n }; };
const thuocMP = (X, m) => Math.abs(dot3(m.n, v3(m.M, X))) < EPS;
const thuocDT = (X, d) => len3(cross3(d.u, v3(d.A, X))) < EPS;
const dongPhangD = (d, e) => Math.abs(dot3(cross3(d.u, e.u), v3(d.A, e.A))) < EPS;
// vị trí tương đối
const vtDD = (d, e) => (songSongV(d.u, e.u) ? (thuocDT(e.A, d) ? "trùng" : "song song") : dongPhangD(d, e) ? "cắt" : "chéo");
const vtDM = (d, m) => (Math.abs(dot3(d.u, m.n)) < EPS * Math.max(1, len3(d.u) * len3(m.n)) ? (thuocMP(d.A, m) ? "nằm trong" : "song song") : "cắt");
const vtMM = (m, k) => (songSongV(m.n, k.n) ? (thuocMP(k.M, m) ? "trùng" : "song song") : "cắt");
const giaoDM = (d, m) => { assert.equal(vtDM(d, m), "cắt"); const t = dot3(m.n, v3(d.A, m.M)) / dot3(m.n, d.u); return d.A.map((x, i) => x + t * d.u[i]); };
const giaoDD = (d, e) => { assert.equal(vtDD(d, e), "cắt"); const w = cross3(d.u, e.u), t = dot3(cross3(v3(d.A, e.A), e.u), w) / dot3(w, w); return d.A.map((x, i) => x + t * d.u[i]); };
const giongD = (A, B) => len3(v3(A, B)) < 1e-7;
const dai = (P, s) => { const [a, b] = tenD(s); return len3(v3(P[a], P[b])); };
const dongPhang = (ps) => { const [A, B, C] = ps, n = cross3(v3(A, B), v3(A, C)); if (len3(n) < EPS) return true; return ps.every((X) => Math.abs(dot3(n, v3(A, X))) < EPS * Math.max(1, len3(n))); };
// giao tuyến của hai mặt phẳng là đường thẳng d
const laGiaoTuyen = (d, m, k) => vtMM(m, k) === "cắt" && vtDM(d, m) === "nằm trong" && vtDM(d, k) === "nằm trong";
const TEN2 = "([A-Z]′?[A-Z]′?)", MP = "\\(([A-Z′]{3,})\\)";
// các mẫu mệnh đề của câu đúng/sai về quan hệ song song (P: điểm có tên → toạ độ)
const MAU_SS = (P) => [
  [new RegExp("^" + TEN2 + " ∥ " + TEN2 + "$"), (k) => vtDD(dt(P, k[1]), dt(P, k[2])) === "song song"],
  [new RegExp("^" + TEN2 + " ∥ " + MP + "$"), (k) => vtDM(dt(P, k[1]), mp(P, k[2])) === "song song"],
  [new RegExp("^" + MP + " ∥ " + MP + "$"), (k) => vtMM(mp(P, k[1]), mp(P, k[2])) === "song song"],
  [new RegExp("^Hai đường thẳng " + TEN2 + " và " + TEN2 + " chéo nhau$"), (k) => vtDD(dt(P, k[1]), dt(P, k[2])) === "chéo"],
  [new RegExp("^Hai đường thẳng " + TEN2 + " và " + TEN2 + " cắt nhau$"), (k) => vtDD(dt(P, k[1]), dt(P, k[2])) === "cắt"],
  [new RegExp("^Đường thẳng " + TEN2 + " cắt mặt phẳng " + MP + "$"), (k) => vtDM(dt(P, k[1]), mp(P, k[2])) === "cắt"],
  [new RegExp("^Điểm ([A-Z]) thuộc mặt phẳng " + MP + "$"), (k) => thuocMP(diemP(P, k[1]), mp(P, k[2]))],
  [new RegExp("^" + TEN2 + " là giao tuyến của hai mặt phẳng " + MP + " và " + MP + "$"), (k) => laGiaoTuyen(dt(P, k[1]), mp(P, k[2]), mp(P, k[3]))],
  [new RegExp("^([A-Z]) là trung điểm của đoạn thẳng " + TEN2 + "$"), (k) => { const [a, b] = tenD(k[2]); return giongD(P[k[1]], trung(P[a], P[b])); }],
];
// hình để thử: toạ độ “bất kì” (đáy không đặc biệt hơn đề cho); mọi mệnh đề phải cho cùng kết quả ở mọi hình của mỗi loại
const RIENG_3 = [[0, 0, 0], [0.31, -0.17, 0.23], [-0.44, 0.38, 0.51]];
const chopHBH = RIENG_3.map(([p, q, r]) => { const A = [0, 0, 0], B = [4 + p, 0.3, 0], D = [1 + q, 3 + r, 0]; return { A, B, D, C: [B[0] + D[0], B[1] + D[1], 0], S: [1.7 + r, 1.1 + p, 4 + q] }; });
const tuDien = RIENG_3.map(([p, q, r]) => ({ A: [1 + p, 1.2, 4 + r], B: [0, 0, q], C: [4 + q, 0.5, 0], D: [1.5, 3.7 + p, 0.4] }));
const langTru = RIENG_3.map(([p, q, r]) => { const P = { A: [0, 0, 0], B: [4 + p, 0.2, 0], C: [1.3 + q, 3.1 + r, 0] }, h = [0.6 + r, 0.5 + p, 3.4 + q]; for (const k of ["A", "B", "C"]) P[k + "′"] = P[k].map((x, i) => x + h[i]); return P; });
const hinhHop = RIENG_3.map(([p, q, r]) => { const P = { A: [0, 0, 0], B: [4 + p, 0.2, 0], D: [1.1 + q, 2.9 + r, 0] }, h = [0.6 + r, 0.4 + p, 3.2 + q]; P.C = P.B.map((x, i) => x + P.D[i]); for (const k of ["A", "B", "C", "D"]) P[k + "′"] = P[k].map((x, i) => x + h[i]); return P; });
// hình chóp có đáy là hình thang, hai cạnh song song xy (dài gấp k lần) và zt
const chopThang = (xy, zt, k) => RIENG_3.map(([p, q, r]) => { const [x, y] = tenD(xy), [z, t] = tenD(zt), P = {}; P[x] = [0, 0, 0]; P[y] = [k * (2 + p), 0, 0]; P[z] = [0.7 + q, 2.8 + r, 0]; P[t] = [P[z][0] + 2 + p, P[z][1], 0]; P.S = [1.4 + r, 1 + q, 4 + p]; return P; });
const moi = (ds, f) => { const r = ds.map(f).map((v) => JSON.stringify(v)); assert.equal(new Set(r).size, 1, "kết quả khác nhau giữa các hình thử: " + r.join(" | ")); return JSON.parse(r[0]); };
const moiSo = (ds, f) => { const r = ds.map(f); r.forEach((v) => assert.ok(Math.abs(v - r[0]) < 1e-7, "kết quả khác nhau giữa các hình thử: " + r.join(" | "))); return Math.round(r[0] * 1e7) / 1e7; };

/* ---------- Chương V: giới hạn (số thực, ngoại suy theo h → 0), hàm số cho bởi nhiều công thức ---------- */
// giá trị giới hạn khi h → 0⁺ của g(h) (g giải tích theo h ở gần 0, có thể có cực): số, Infinity, −Infinity hay null (không có giới hạn)
const gioiHan0 = (g) => {
  const nho = [1e-5, 1e-6, 1e-7].map((h) => g(h));
  if (nho.some((v) => Number.isNaN(v))) return null;
  if (Math.abs(nho[2]) > 1e4 && Math.abs(nho[2]) > 5 * Math.abs(nho[1]) && Math.abs(nho[1]) > 5 * Math.abs(nho[0]) && nho.every((v) => Math.sign(v) === Math.sign(nho[0]))) return nho[0] > 0 ? Infinity : -Infinity;
  const hs = [0.04, 0.02, 0.01, 0.005, 0.0025], T = hs.map((h) => g(h)); // Neville tại h = 0
  if (!T.every(Number.isFinite)) return null;
  for (let j = 1; j < hs.length; j++) for (let i = hs.length - 1; i >= j; i--) T[i] = T[i] + ((T[i] - T[i - 1]) * hs[i]) / (hs[i - j] - hs[i]);
  const v = T[hs.length - 1]; if (Math.abs(g(1e-4) - v) > 0.01 * Math.max(1, Math.abs(v))) return null; return Math.abs(v - Math.round(v * 5040) / 5040) < 1e-6 ? Math.round(v * 5040) / 5040 : v;
};
const ghPhai = (f, a) => gioiHan0((h) => f(a + h)), ghTrai = (f, a) => gioiHan0((h) => f(a - h));
const ghTai = (f, a) => { const p = ghPhai(f, a), t = ghTrai(f, a); return p !== null && p === t ? p : p !== null && t !== null && Number.isFinite(p) && Math.abs(p - t) < 1e-7 ? p : null; };
const ghVC = (f, dau) => gioiHan0((h) => f(dau / h));
// giới hạn của dãy số (n → +∞): dãy mũ, dãy phân thức, dãy có căn; dãy không có giới hạn thì null
const ghDay = (u) => {
  const a = [600, 601, 1200, 1201].map(u);
  if (a.every((v) => Math.abs(v) < 1e-9)) return 0;
  if (a.every((v) => Math.sign(v) === Math.sign(a[0])) && Math.abs(a[0]) > 1e3 && Math.abs(a[2]) > 1.8 * Math.abs(a[0])) return a[0] > 0 ? Infinity : -Infinity;
  if (Math.abs(a[0] - a[1]) > 0.1) return null;
  return gioiHan0((h) => u(Math.round(1 / h)));
};
// tập các x thoả điều kiện viết trong đề: "x ≤ 1", "−1 ≤ x ≤ 2", "x ≠ −2"
const dieuKien = (s) => { const m = /^(?:(−?\d+) ([<≤]) )?x(?: ([<≤>≥≠]) (−?\d+))?$/.exec(s.trim()); assert.ok(m && (m[1] || m[3]), "điều kiện lạ: " + s); const a = m[1] ? so1(m[1]) : null, b = m[3] ? so1(m[4]) : null;
  return (x) => (a === null || (m[2] === "<" ? a < x : a <= x)) && (b === null || { "<": x < b, "≤": x <= b, ">": x > b, "≥": x >= b, "≠": x !== b }[m[3]]); };
// hàm số cho bởi nhiều công thức: mọi chỗ “f(x) = biểu thức khi điều kiện” của đề; mỗi x đúng một công thức
const hamKhuc = (s, ten = "f", E = {}) => {
  const K = [...String(s).matchAll(new RegExp(ten + "\\(x\\) = ([^=]+?) khi ((?:−?\\d+ [<≤] )?x(?: [<≤>≥≠] −?\\d+)?)(?=[,.]| và|$)", "g"))].map((m) => ({ f: f1(m[1], "x", E), dk: dieuKien(m[2]) }));
  assert.ok(K.length >= 1, "không đọc được hàm số: " + s);
  return (x) => { const k = K.filter((c) => c.dk(x)); assert.ok(k.length <= 1, "x = " + x + " có hai công thức"); return k.length ? k[0].f(x) : NaN; };
};
const lienTucTai = (f, a) => { const v = f(a), g = ghTai(f, a); return Number.isFinite(v) && g !== null && Number.isFinite(g) && Math.abs(g - v) < 1e-7; };
// liên tục trên khoảng (a; b): xác định và không có bước nhảy (lưới dày, xét kĩ tại các số nguyên trong khoảng)
const lienTucKhoang = (f, a, b) => { const N = 4000, w = b - a; for (let k = 1; k < N; k++) if (!xacDinh(f(a + (w * k) / N))) return false; for (let x = Math.floor(a) + 1; x < b; x++) if (!lienTucTai(f, x)) return false; return true; };
const khoang = (s) => { const m = /^\((−∞|−?\d+); (\+∞|−?\d+)\)$/.exec(s); assert.ok(m, "khoảng lạ: " + s); return [m[1] === "−∞" ? -60 : so1(m[1]), m[2] === "+∞" ? 60 : so1(m[2])]; };
// tham số t để g(t) = 0 với g bậc nhất
const giaiBN = (g) => { const p = g(0), r = g(1), z = g(2); assert.ok(Math.abs(z - r - (r - p)) < 1e-6 && Math.abs(r - p) > 1e-9, "không phải phương trình bậc nhất của tham số"); return Math.round((-p / (r - p)) * 1e7) / 1e7; };
const doiCuc = (s) => (s === "+∞" ? Infinity : s === "−∞" ? -Infinity : so1(s));
// mẫu mệnh đề của câu đúng/sai về giới hạn, liên tục của hàm f
const MAU_GH = (f) => [
  [/^Khi x → (−?\d+)([⁺⁻]?) thì f\(x\) → (\S+)$/, (k) => { const a = so1(k[1]), g = k[2] === "⁺" ? ghPhai(f, a) : k[2] === "⁻" ? ghTrai(f, a) : ghTai(f, a), v = doiCuc(k[3]); return g !== null && (g === v || Math.abs(g - v) < 1e-7); }],
  [/^Khi x → ([+−])∞ thì f\(x\) → (\S+)$/, (k) => { const g = ghVC(f, k[1] === "+" ? 1 : -1), v = doiCuc(k[2]); return g !== null && (g === v || Math.abs(g - v) < 1e-7); }],
  [/^Hàm số liên tục tại điểm x = (−?\d+)$/, (k) => lienTucTai(f, so1(k[1]))],
  [/^Hàm số liên tục trên khoảng (\(.+\))$/, (k) => lienTucKhoang(f, ...khoang(k[1]))],
];

/* ---------- hình: phần tử SVG ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill || "", stroke: a.stroke || "" }; });
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const polygons = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), fill: a.fill || "" }; });
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), stroke: a.stroke || "" }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), b: a["font-weight"] === "700", it: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans; chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const kcDoan = (X, U, V) => { const d = [V[0] - U[0], V[1] - U[1]], t = Math.max(0, Math.min(1, ((X[0] - U[0]) * d[0] + (X[1] - U[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return dist(X, [U[0] + t * d[0], U[1] + t * d[1]]); };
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

/* ---------- bảng tần số ghép nhóm hai cột: dòng đầu là tên cột, mỗi dòng sau một nhóm "[a; b)" và tần số ---------- */
const docBangNhom = (svg, ten = "bảng") => {
  const T = texts(svg), ys = [...new Set(T.map((t) => t.at[1]))].sort((a, b) => a - b), dong = ys.map((y) => T.filter((t) => t.at[1] === y).sort((a, b) => a.at[0] - b.at[0]));
  dong.forEach((d) => assert.equal(d.length, 2, ten + ": mỗi dòng của bảng có hai ô"));
  assert.ok(dong[0].every((t) => t.b) && dong.slice(1).every((d) => d.every((t) => !t.b)), ten + ": dòng tên cột in đậm");
  const L = lines(svg), ng = [...new Set(L.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b), dc = [...new Set(L.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  assert.equal(ng.length, dong.length + 1, ten + ": đường kẻ ngang"); assert.equal(dc.length, 3, ten + ": đường kẻ dọc");
  dong.forEach((d, i) => d.forEach((t, j) => { const h = hopChu(t); assert.ok(h[0] > dc[j] && h[2] < dc[j + 1] && h[1] > ng[i] - 0.5 && h[3] < ng[i + 1] + 0.5, ten + ": chữ “" + t.t + "” ra ngoài ô"); }));
  const B = dong.slice(1).map(([g, m]) => { const k = /^\[([\d,]+); ([\d,]+)\)$/.exec(g.t); assert.ok(k, ten + ": nhóm lạ " + g.t); assert.ok(/^\d+$/.test(m.t), ten + ": tần số lạ " + m.t); return { a: fr(k[1]), b: fr(k[2]), m: +m.t }; });
  B.forEach((g, i) => { assert.ok(cmp(g.a, g.b) < 0); if (i) assert.ok(eq(g.a, B[i - 1].b), ten + ": hai nhóm liền nhau không nối nhau"); });
  return { cot: dong[0].map((t) => t.t), B };
};
// cỡ mẫu ghi trong đề khớp bảng
const bangDe = (q, re) => { const { B } = doc(q, docBangNhom); if (re) assert.equal(coMau(B), soDe(q, re)[0], "cỡ mẫu trong đề khác bảng"); return B; };

/* ---------- đường tròn lượng giác: đường tròn r > 40 có tâm là giao của hai trục, điểm A(1; 0), mỗi điểm khác có nhãn đậm nằm trên đường
   tròn; đường nét đứt từ điểm xuống trục hoành, chữ ở chân đường gióng bằng hoành độ ---------- */
const docDuongTron = (svg, ten = "đường tròn lượng giác") => {
  const C = circles(svg).filter((c) => c.r > 40); assert.equal(C.length, 1, ten + ": một đường tròn"); const [X, Y] = C[0].c, R = C[0].r;
  const truc = lines(svg).filter((l) => l.w === 1.5 && !l.dash); assert.ok(truc.length === 2 && truc.some((l) => l.a[1] === Y && l.b[1] === Y) && truc.some((l) => l.a[0] === X && l.b[0] === X), ten + ": tâm là giao của hai trục");
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b).forEach((t) => { const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0]; assert.ok(p && dist(p.c, t.at) < 24, ten + ": nhãn " + t.t + " xa điểm"); assert.ok(Math.abs(dist(p.c, [X, Y]) - R) < 0.3, ten + ": điểm " + t.t + " không nằm trên đường tròn"); o[t.t] = Math.atan2(Y - p.c[1], p.c[0] - X); });
  assert.ok(Math.abs(o.A) < 1e-3, ten + ": A là điểm (1; 0)");
  lines(svg).filter((l) => l.dash).forEach((l) => { assert.ok(l.a[0] === l.b[0] && l.b[1] === Y, ten + ": đường gióng thẳng đứng xuống trục hoành"); const t = texts(svg).filter((u) => Math.abs(u.at[0] - l.a[0]) < 1 && Math.abs(u.at[1] - Y) < 20)[0]; assert.ok(t && Math.abs(so1(t.t) - (l.a[0] - X) / R) < 0.005, ten + ": số ở chân đường gióng khác hoành độ của điểm"); });
  return o;
};

/* ---------- đồ thị trên lưới (trục hoành chia theo π/2 hay theo đơn vị): lưới là các đoạn màu line; trục nét 1,5; số trên trục hoành ở
   đúng cột (dưới trục hoặc trên trục), số trên trục tung ở đúng hàng (có thể dời lên xuống tới 8 px để tránh đường cong); đường cong là
   polyline màu acc; chấm đặc tô acc, chấm rỗng tô surface viền acc. Trả về toạ độ toán học ---------- */
const docLuoi = (svg, ten, coPi) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1), gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b), gy = [...new Set(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b);
  const ux = (gx[gx.length - 1] - gx[0]) / (gx.length - 1), u = (gy[gy.length - 1] - gy[0]) / (gy.length - 1);
  gx.forEach((x, i) => assert.ok(Math.abs(x - gx[0] - i * ux) < 0.12, ten + ": lưới không đều")); gy.forEach((y, i) => assert.ok(Math.abs(y - gy[0] - i * u) < 0.12, ten + ": lưới không đều"));
  if (!coPi) assert.ok(Math.abs(ux - u) < 0.1, ten + ": lưới không phải ô vuông");
  const truc = L.filter((l) => l.w === 1.5 && !l.stroke && !l.dash), ng = truc.filter((l) => l.a[1] === l.b[1]), dc = truc.filter((l) => l.a[0] === l.b[0]); assert.ok(ng.length === 1 && dc.length === 1, ten + ": một trục hoành, một trục tung");
  const X0 = dc[0].a[0], Y0 = ng[0].a[1], dvx = coPi ? Math.PI / 2 : 1; assert.ok(gx.some((x) => Math.abs(x - X0) < 0.12) && gy.some((y) => Math.abs(y - Y0) < 0.12), ten + ": trục không nằm trên lưới");
  const toM = (p) => [((p[0] - X0) / ux) * dvx, (Y0 - p[1]) / u], T = texts(svg).filter((t) => !t.it), tx = [], ty = [];
  T.forEach((t) => { const v = so1(t.t), okX = t.anchor === "middle" && Math.abs(t.at[0] - (X0 + (v / dvx) * ux)) < 3.6 && [16, 20, -7].some((d) => Math.abs(t.at[1] - Y0 - d) < 0.6), okY = t.anchor !== "middle" && Math.abs(t.at[1] - 4.5 - (Y0 - v * u)) < 8.2 && Math.abs(Math.abs(t.at[0] - X0) - 5) < 2.6; assert.ok(okX !== okY, ten + ": số “" + t.t + "” không đứng đúng chỗ trên trục"); (okX ? tx : ty).push(v); });
  assert.ok(tx.length >= 3 && ty.length >= 2, ten + ": trục cần ghi đủ số");
  const cong = polylines(svg).filter((p) => p.stroke === "acc"); assert.ok(cong.length >= 1, ten + ": không có đường cong"); cong.forEach((c) => T.forEach((t) => khongDe(c.p, t, ten)));
  const dac = circles(svg).filter((c) => c.fill === "acc").map((c) => toM(c.c)), rongC = circles(svg).filter((c) => c.fill === "surface" && c.stroke === "acc").map((c) => toM(c.c));
  return { xr: [toM([gx[0], 0])[0], toM([gx[gx.length - 1], 0])[0]], yr: [toM([0, gy[gy.length - 1]])[1], toM([0, gy[0]])[1]], cong: cong.map((c) => c.p.map(toM)), dac, rong: rongC, tx, ty };
};
// mọi điểm của đường cong thuộc đồ thị hàm số f, đường cong vẽ đủ trên đoạn [a; b]
const khopDoThi = (g, f, a, b) => g.cong.length === 1 && g.cong[0].every(([x, y]) => Math.abs(f(x) - y) < 0.03) && Math.abs(g.cong[0][0][0] - a) < 0.02 && Math.abs(g.cong[0][g.cong[0].length - 1][0] - b) < 0.02 && g.cong[0].length > 60;
// đồ thị nhiều khúc: các đường cong nối nhau từ trái sang phải; ở chỗ hai khúc gặp nhau, đầu nào không có chấm đặc mà khác đầu kia thì phải
// có chấm rỗng. Trả về hàm số (giá trị tại chỗ gặp nhau là chấm đặc, hay điểm chung của hai khúc)
const docKhuc = (svg, ten = "đồ thị") => {
  const g = docLuoi(svg, ten, false), K = g.cong.map((c) => c.slice().sort((p, q) => p[0] - q[0])).sort((p, q) => p[0][0] - q[0][0]), cuoi = (c) => c[c.length - 1], co = (D, p) => D.some((q) => dist(p, q) < 0.03), noi = [];
  K.forEach((c, i) => { if (!i) return; const p = cuoi(K[i - 1]), r = c[0]; assert.ok(Math.abs(p[0] - r[0]) < 0.02, ten + ": hai khúc không nối nhau về hoành độ"); const x = Math.round(p[0] * 100) / 100;
    if (dist(p, r) < 0.03) { noi.push({ x, y: p[1] }); return; } const d = [p, r].filter((z) => co(g.dac, z)), o = [p, r].filter((z) => co(g.rong, z)); assert.ok(d.length === 1 && o.length === 1, ten + ": chỗ đứt cần một chấm đặc, một chấm rỗng"); noi.push({ x, y: d[0][1], dut: true }); });
  assert.equal(g.dac.length + g.rong.length, 2 * noi.filter((n) => n.dut).length, ten + ": có chấm thừa");
  const lam = (v) => Math.round(v * 50) / 50, nt = (c, x) => { for (let i = 1; i < c.length; i++) if (x >= c[i - 1][0] - 1e-9 && x <= c[i][0] + 1e-9) return c[i - 1][1] + ((c[i][1] - c[i - 1][1]) * (x - c[i - 1][0])) / (c[i][0] - c[i - 1][0] || 1); return NaN; };
  const f = (x) => { const n = noi.find((k) => Math.abs(k.x - x) < 1e-6); if (n) return lam(n.y); const c = K.find((k) => x > k[0][0] && x < cuoi(k)[0]); return c ? nt(c, x) : NaN; };
  // giới hạn một bên đọc ở đầu khúc
  const ben = (x, phai) => { const c = K.find((k) => (phai ? Math.abs(k[0][0] - x) < 0.02 : Math.abs(cuoi(k)[0] - x) < 0.02)); return c ? lam((phai ? c[0] : cuoi(c))[1]) : lam(f(x)); };
  const lt = (x) => { const v = f(x); return Number.isFinite(v) && Math.abs(ben(x, true) - v) < 0.03 && Math.abs(ben(x, false) - v) < 0.03; };
  return { f, ben, lt, noi, mien: [K[0][0][0], cuoi(K[K.length - 1])[0]], g };
};

/* ---------- hình không gian: điểm có nhãn khớp một phép chiếu song song của toạ độ P (sai lệch dưới 0,5 px); mỗi đoạn vẽ là cả đoạn hay một
   phần của một cạnh, một đoạn thêm (them), ghép lại đủ các cạnh và đoạn đó; phần bị khối (đa diện lồi, mặt faces) che khi nhìn từ phía người
   xem thì vẽ nét đứt, phần thấy vẽ nét liền, cả đoạn nằm ngoài khối. Người xem ở phía trên (tích có hướng hai hàng của phép chiếu, chọn chiều
   có thành phần z dương; P đặt đáy ở z = 0, đỉnh hay đáy trên ở z > 0). Không điểm nào nằm sát đoạn vẽ không chứa nó ---------- */
const diemHinh = (svg, ten) => { const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z]′?$/.test(t.t)).forEach((t) => { const giua = [t.at[0], t.at[1] - 5], p = ch.slice().sort((u, v) => dist(u.c, giua) - dist(v.c, giua))[0]; assert.ok(p && dist(p.c, giua) < 24, ten + ": nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], ten + ": hai nhãn " + t.t); o[t.t] = p.c; });
  assert.ok(new Set(Object.values(o).map(String)).size === Object.keys(o).length && ch.length === Object.keys(o).length, ten + ": mỗi điểm một nhãn"); return o; };
const giai4 = (A, y) => { const n = A[0].length, N = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0))), v = Array.from({ length: n }, (_, i) => A.reduce((s, r, k) => s + r[i] * y[k], 0));
  for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(N[k][i]) > Math.abs(N[p][i])) p = k; [N[i], N[p]] = [N[p], N[i]]; [v[i], v[p]] = [v[p], v[i]]; assert.ok(Math.abs(N[i][i]) > 1e-9, "các điểm không đủ để xác định phép chiếu");
    for (let k = 0; k < n; k++) if (k !== i) { const r = N[k][i] / N[i][i]; for (let j = i; j < n; j++) N[k][j] -= r * N[i][j]; v[k] -= r * v[i]; } }
  return v.map((x, i) => x / N[i][i]); };
const ten2 = (e) => e.slice().sort().join("-");
const kiemKG = (svg, P, faces, edges, them, ten = "hình") => {
  const D = diemHinh(svg, ten), ks = Object.keys(P); assert.deepEqual(Object.keys(D).sort(), ks.slice().sort(), ten + ": nhãn các điểm");
  const A = ks.map((k) => [1, ...P[k]]), cx = giai4(A, ks.map((k) => D[k][0])), cy = giai4(A, ks.map((k) => D[k][1]));
  const chieu = (v) => [cx[0] + cx[1] * v[0] + cx[2] * v[1] + cx[3] * v[2], cy[0] + cy[1] * v[0] + cy[2] * v[1] + cy[3] * v[2]];
  ks.forEach((k) => assert.ok(dist(chieu(P[k]), D[k]) < 0.5, ten + ": điểm " + k + " không khớp toạ độ (" + dist(chieu(P[k]), D[k]).toFixed(2) + " px)"));
  let w = cross3([cx[1], cx[2], cx[3]], [cy[1], cy[2], cy[3]]); if (w[2] < 0) w = w.map((t) => -t); w = w.map((t) => t / len3(w));
  const dinh = [...new Set(faces.flat())], tam = [0, 1, 2].map((i) => dinh.reduce((s, k) => s + P[k][i], 0) / dinh.length);
  const HS = faces.map((f) => { let n = cross3(v3(P[f[0]], P[f[1]]), v3(P[f[0]], P[f[2]])); n = n.map((x) => x / len3(n)); if (dot3(n, v3(tam, P[f[0]])) < 0) n = n.map((x) => -x); f.forEach((k) => assert.ok(Math.abs(dot3(n, v3(P[f[0]], P[k]))) < 1e-9, ten + ": mặt " + f.join("") + " không phẳng")); dinh.forEach((k) => assert.ok(dot3(n, v3(P[f[0]], P[k])) < 1e-9, ten + ": khối không lồi")); return { n, d: dot3(n, P[f[0]]) }; });
  // tia từ X về phía người xem có đi qua phần trong của khối không
  const biChe = (X) => { let lo = 1e-7, hi = 1e9; for (const h of HS) { const a = dot3(h.n, w), b = h.d - dot3(h.n, X); if (Math.abs(a) < 1e-9) { if (b < 1e-9) return false; } else if (a > 0) hi = Math.min(hi, b / a); else lo = Math.max(lo, b / a); } return hi - lo > 1e-5; };
  const ve = lines(svg).filter((l) => l.w >= 1.5), doan = [...edges, ...them], phu = new Map(doan.map((e) => [ten2(e), []]));
  assert.equal(phu.size, doan.length, ten + ": đoạn lặp trong khai báo");
  ve.forEach((l) => {
    const e = doan.filter(([a, b]) => kcDoan(l.a, D[a], D[b]) < 0.25 && kcDoan(l.b, D[a], D[b]) < 0.25 && dist(l.a, l.b) > 0.5); assert.ok(e.length >= 1, ten + ": đoạn (" + l.a + ") – (" + l.b + ") không thuộc cạnh hay đoạn nào");
    // hai đoạn khai báo chồng nhau trên hình (cùng nằm trên một đường thẳng của hình): lấy đoạn ngắn nhất chứa nó
    const [a, b] = e.sort((u, v) => dist(D[u[0]], D[u[1]]) - dist(D[v[0]], D[v[1]]))[0], L = dist(D[a], D[b]), s = dist(l.a, D[a]) / L, t = dist(l.b, D[a]) / L, [p, r] = s < t ? [s, t] : [t, s];
    phu.get(ten2([a, b])).push([p, r]);
    // xét phần giữa đoạn vẽ (bỏ 3% hai đầu, vì toạ độ làm tròn 0,1 px)
    for (let k = 0; k <= 12; k++) { const z = p + (r - p) * (0.03 + (0.94 * k) / 12); assert.equal(biChe(lerp(P[a], P[b], z)), l.dash, ten + ": đoạn " + a + b + " " + (l.dash ? "vẽ nét đứt mà nhìn thấy được" : "bị khối che mà vẽ nét liền")); }
  });
  phu.forEach((v, k) => { v.sort((x, y) => x[0] - y[0]); assert.ok(v.length && v[0][0] < 0.01 && v[v.length - 1][1] > 0.99 && v.every((x, i) => !i || Math.abs(x[0] - v[i - 1][1]) < 0.01), ten + ": đoạn " + k + " vẽ thiếu hay chồng"); });
  ks.forEach((k) => doan.forEach(([a, b]) => { if (k === a || k === b) return; const tr = len3(cross3(v3(P[a], P[k]), v3(P[a], P[b]))) < 1e-9 * Math.max(1, dot3(v3(P[a], P[b]), v3(P[a], P[b]))) && dot3(v3(P[k], P[a]), v3(P[k], P[b])) < 1e-9; if (!tr) assert.ok(kcDoan(D[k], D[a], D[b]) > 8, ten + ": điểm " + k + " nằm sát đoạn " + a + b + " (" + kcDoan(D[k], D[a], D[b]).toFixed(1) + " px)"); }));
  // hai đoạn nối tiếp nhau ở một điểm (không cùng nằm trên một đường thẳng) không trông như một đoạn: lệch nhau từ 6° trở lên
  doan.forEach(([a, b], i) => doan.slice(i + 1).forEach(([c, d]) => { const o = [a, b].find((k) => k === c || k === d); if (!o) return; const p = a === o ? b : a, r = c === o ? d : c; if (len3(cross3(v3(P[o], P[p]), v3(P[o], P[r]))) < 1e-9) return;
    const u = [D[p][0] - D[o][0], D[p][1] - D[o][1]], w_ = [D[r][0] - D[o][0], D[r][1] - D[o][1]]; if (u[0] * w_[0] + u[1] * w_[1] > 0) return; const g = (Math.asin(Math.min(1, Math.abs(u[0] * w_[1] - u[1] * w_[0]) / (Math.hypot(...u) * Math.hypot(...w_)))) * 180) / Math.PI; assert.ok(g >= 6, ten + ": hai đoạn " + o + p + ", " + o + r + " gần thẳng hàng trên hình (" + g.toFixed(1) + "°)"); }));
  // chữ không đè nét: hộp chữ co lại 2 px không cắt đoạn vẽ nào
  texts(svg).forEach((t) => { const [x0, y0, x1, y1] = hopChu(t); ve.forEach((l) => { for (let k = 0; k <= 40; k++) { const z = [l.a[0] + ((l.b[0] - l.a[0]) * k) / 40, l.a[1] + ((l.b[1] - l.a[1]) * k) / 40]; assert.ok(!(z[0] > x0 + 2 && z[0] < x1 - 2 && z[1] > y0 + 2 && z[1] < y1 - 3), ten + ": nhãn " + t.t + " bị nét vẽ đè"); } }); });
  return D;
};
const CHOP4 = { f: [["A", "B", "C", "D"], ["S", "A", "B"], ["S", "B", "C"], ["S", "C", "D"], ["S", "D", "A"]], e: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["S", "A"], ["S", "B"], ["S", "C"], ["S", "D"]] };
const TUDIEN = { f: [["B", "C", "D"], ["A", "B", "C"], ["A", "C", "D"], ["A", "D", "B"]], e: [["B", "C"], ["C", "D"], ["D", "B"], ["A", "B"], ["A", "C"], ["A", "D"]] };
const HOP8 = { f: [["A", "B", "C", "D"], ["A′", "B′", "C′", "D′"], ["A", "B", "B′", "A′"], ["B", "C", "C′", "B′"], ["C", "D", "D′", "C′"], ["D", "A", "A′", "D′"]],
  e: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A′", "B′"], ["B′", "C′"], ["C′", "D′"], ["D′", "A′"], ["A", "A′"], ["B", "B′"], ["C", "C′"], ["D", "D′"]] };
const LT3 = { f: [["A", "B", "C"], ["A′", "B′", "C′"], ["A", "B", "B′", "A′"], ["B", "C", "C′", "B′"], ["C", "A", "A′", "C′"]],
  e: [["A", "B"], ["B", "C"], ["C", "A"], ["A′", "B′"], ["B′", "C′"], ["C′", "A′"], ["A", "A′"], ["B", "B′"], ["C", "C′"]] };
// toạ độ chuẩn để đọc hình (phép chiếu song song của một hình phụ thuộc hình đó sai khác một phép biến đổi affine, nên chỉ cần đúng tỉ số đề cho)
const HBH1 = () => ({ A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], S: [0, 0, 1] });
const HOP1 = () => { const P = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0] }; for (const k of ["A", "B", "C", "D"]) P[k + "′"] = [P[k][0], P[k][1], 1]; return P; };
const LT1 = () => { const P = { A: [0, 0, 0], B: [1, 0, 0], C: [0, 1, 0] }; for (const k of ["A", "B", "C"]) P[k + "′"] = [P[k][0], P[k][1], 1]; return P; };
// tỉ số hai đoạn trên cùng một đường thẳng (hay hai đường thẳng song song) đo trên hình
const tiSo = (svg, ab, cd) => { const D = diemHinh(svg, "hình"), d = (s) => { const [a, b] = tenD(s); return dist(D[a], D[b]); }; return d(ab) / d(cd); };
// dãy hình vuông: hình đầu là hình vuông, mỗi hình sau nối trung điểm các cạnh của hình trước
const docVuong = (svg, ten = "hình vuông") => { const V = polygons(svg).filter((p) => p.p.length === 4).map((p) => p.p); assert.ok(V.length >= 4, ten + ": cần ít nhất bốn hình vuông"); const q = V[0], c = dist(q[0], q[1]);
  assert.ok(q.every((p, i) => Math.abs(dist(p, q[(i + 1) % 4]) - c) < 0.2) && Math.abs(dist(q[0], q[2]) - c * Math.SQRT2) < 0.3, ten + ": hình đầu không phải hình vuông");
  V.slice(1).forEach((r, k) => { const t = V[k]; assert.ok(t.every((p, i) => { const M = [(p[0] + t[(i + 1) % 4][0]) / 2, (p[1] + t[(i + 1) % 4][1]) / 2]; return r.some((z) => dist(z, M) < 0.2); }), ten + ": hình thứ " + (k + 2) + " không nối trung điểm các cạnh của hình trước"); }); return V.length; };

/* ---------- dùng chung cho các mục kiểm tra ---------- */
// số thực gần một phân số mẫu nhỏ → phân số (đáp án chính xác); không gần phân số nào thì báo lỗi
const phanSo = (v) => { if (isR(v)) return v; for (let d = 1; d <= 60; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 2e-7 * Math.max(1, Math.abs(v))) return F(n, d); } throw new Error("không phải số hữu tỉ mẫu nhỏ: " + v); };
// các hình thử khác của Chương IV
const chopTG = tuDien.map((P) => ({ S: P.A, A: P.B, B: P.C, C: P.D })); // hình chóp S.ABC
const chopBK = RIENG_3.map(([p, q, r]) => ({ A: [0, 0, 0], B: [4 + p, 0.4, 0], C: [3.6 + q, 3.1 + r, 0], D: [0.5 + r, 2.4 + p, 0], S: [1.5, 1.2 + q, 4 + r] })); // hình chóp S.ABCD đáy là tứ giác lồi không có cặp cạnh song song
const chopCN = RIENG_3.map(([p, q, r]) => ({ A: [0, 0, 0], B: [4 + p, 0, 0], C: [4 + p, 3 + q, 0], D: [0, 3 + q, 0], S: [1.3 + r, 1.1 + p, 4] })); // đáy là hình chữ nhật
const ltThang = RIENG_3.map(([p, q, r]) => { const P = { A: [0, 0, 0], B: [5 + p, 0, 0], D: [0.9 + q, 2.6 + r, 0] }; P.C = [P.D[0] + 2.7 + r, P.D[1], 0]; const h = [0.5 + r, 0.3, 3 + q]; for (const k of ["A", "B", "C", "D"]) P[k + "′"] = P[k].map((x, i) => x + h[i]); return P; }); // lăng trụ, đáy là hình thang AB ∥ CD
const them = (ds, f) => ds.map((P) => Object.assign({}, P, f(P)));
const dv3 = (u) => u.map((x) => x / len3(u));
const cong = (A, u, t = 1) => A.map((x, i) => x + t * u[i]);
// tứ diện có hai cạnh đối xy, zt dài cho trước (nhiều hình khác nhau)
const tuDienCanh = (xy, a, zt, b) => [[[1, 0.2, 0], [0.3, 1, 0.1]], [[0.8, -0.5, 0.3], [0.2, 1, -0.4]], [[1, 0.6, -0.2], [-0.5, 1, 0.3]]].map(([u, v], i) => { const [x, y] = tenD(xy), [z, t] = tenD(zt), P = {}; P[x] = [0, 0, 5 + i]; P[y] = cong(P[x], dv3(u), a); P[z] = [1.5 + i, -2.5, 0]; P[t] = cong(P[z], dv3(v), b); return P; });
const mpQua = (M, u, v) => ({ M, n: cross3(u, v) }); // mặt phẳng qua M, song song với hai đường thẳng có vectơ chỉ phương u, v
const catCanh = (P, s, m) => { const X = giaoDM(dt(P, s), m), [a, b] = tenD(s), t = dot3(v3(P[a], X), v3(P[a], P[b])) / dot3(v3(P[a], P[b]), v3(P[a], P[b])); assert.ok(t > 1e-9 && t < 1 - 1e-9, "mặt phẳng không cắt cạnh " + s + " ở phía trong"); return X; };
const chuVi = (ps) => ps.reduce((s, X, i) => s + len3(v3(X, ps[(i + 1) % ps.length])), 0);
const dienTich = (A, B, C) => len3(cross3(v3(A, B), v3(A, C))) / 2;
const laHBH = ([A, B, C, D]) => len3(v3(v3(A, B), v3(D, C))) < 1e-7;
const LA = (P, vt, d) => (k) => vtDD(dt(P, d), dt(P, k[1])) === vt;
const kg = (q, P, K, th, ten) => doc(q, kiemKG, P, K.f, K.e, th || [], ten || q.q.slice(0, 30));
// đáp án là một số đặc trưng của mẫu số liệu ghép nhóm: không số đặc trưng nào khác (trung bình, tứ phân vị, mốt) gần bằng nó, để tính nhầm số
// đặc trưng thì không được điểm
const khacDacTrung = (B, v) => { const tinh = (f) => { try { return toNum(f(B)); } catch (e) { return null; } }, ds = [tbNhom, motNhom, (b) => tuPV(b, 1), (b) => tuPV(b, 2), (b) => tuPV(b, 3)].map(tinh).filter((x) => x !== null && Math.abs(x - toNum(v)) < 0.045); assert.equal(ds.length, 1, "hai số đặc trưng gần bằng nhau: " + ds); return v; };
const CANH = { "tam giác": 3, "tứ giác": 4, "ngũ giác": 5, "lục giác": 6, "bảy": 7 };
const khoangSo = (n, a, b) => Array.from({ length: n }, (_, k) => a + ((b - a) * (k + 0.5)) / n);

const CHECKS = [
  /* ===== Đề 1 ===== */
  { has: "Góc có số đo 108° đổi sang rađian được", right: (q) => theoSo(q, soDe(q, /số đo (\d+°)/)[0]) },
  { has: "Biết sin α = 5/13 và π/2 < α < π", right: (q) => { const [s, a, b] = soDe(q, /sin α = (\S+) và (\S+) < α < (\S+)\./), al = khoangSo(20000, a, b).reduce((m, x) => (Math.abs(Math.sin(x) - s) < Math.abs(Math.sin(m) - s) ? x : m)), E = { α: [Math.asin(s), Math.PI - Math.asin(s)].find((x) => Math.abs(x - al) < 1e-3) };
    assert.ok(E.α > a && E.α < b); return yTF(q, [[/^(.+ (?:=|<|>) .+)$/, (k) => menhDe(k[1], E)]]); } },
  { has: "Hàm số nào dưới đây có tập xác định là ℝ?", right: (q) => theo(q, /^y = (.+)$/, (k) => xdR(f1(k[1]))) },
  { has: "Phương trình sin(x + π/6) = 1 có các nghiệm là", right: (q) => theoHo(q, lay(q, /^Phương trình (.+) có các nghiệm là$/)[1]) },
  { has: "Nhiệt độ ngoài trời (°C) ở một thành phố", right: (q) => { const f = f1(lay(q, /T\(t\) = (.+), với 0 ≤ t < 24/)[1], "t"), N = 24000, M = Math.max(...Array.from({ length: N }, (_, k) => f((24 * k) / N))), t = Array.from({ length: N }, (_, k) => (24 * k) / N).filter((x) => f(x) > M - 1e-7); assert.ok(t.length >= 1 && t[t.length - 1] - t[0] < 0.01, "nhiệt độ cao nhất ở đúng một lúc trong ngày"); return phanSo((t[0] + t[t.length - 1]) / 2); } },
  { has: "có số hạng tổng quát uₙ = (−1)ⁿ(2n + 1)", right: (q) => theoSo(q, soHang(lay(q, /uₙ = (.+)\. Số hạng u₅ bằng$/)[1])(5)) },
  { has: "Cho cấp số nhân (uₙ) có u₁ = 6 và u₄ = −48", right: (q) => { const [a, b] = soDe(q, /u₁ = (\S+) và u₄ = (\S+)\./), r = Math.round(Math.cbrt(b / a) * 1e9) / 1e9, u = (n) => a * r ** (n - 1), ds = [1, 2, 3, 4, 5, 6, 7, 8].map(u);
    return yTF(q, [[/^Công bội q = (.+)$/, (k) => gan(so1(k[1]), r)], [/^u₃ = (.+)$/, (k) => gan(so1(k[1]), u(3))], [/^\(uₙ\) là dãy số giảm$/, () => ds.every((x, i) => !i || x < ds[i - 1])], [/^Tổng của năm số hạng đầu bằng (.+)$/, (k) => gan(so1(k[1]), tongDay(u, 5))]]); } },
  { has: "Bạn Hà lập kế hoạch học từ mới tiếng Anh", right: (q) => { const [a, d, S] = soDe(q, /ngày đầu học (\d+) từ, mỗi ngày sau học nhiều hơn ngày liền trước (\d+) từ\. .+ không dưới (\d+) từ\?/); return nNhoNhat((n) => tongDay((k) => a + (k - 1) * d, n) >= S); } },
  { has: "thời gian chờ của 40 hành khách", right: (q) => { const B = bangDe(q, /của (\d+) hành khách/); return theoSo(q, daiDien(B[nhomMot(B)])); } },
  { has: "Một bảo tàng ghi lại tuổi của 80 khách tham quan", right: (q) => { const B = bangDe(q, /tuổi của (\d+) khách/); return yTF(q, [[/^Tuổi trung bình của các khách là (.+)$/, (k) => eq(tbNhom(B), fr(k[1]))], [/^Trung vị thuộc nhóm (\[.+\))$/, (k) => tenNhom(nhomQ(B, 2).g) === k[1]],
    [/^Mốt của mẫu số liệu là (.+)$/, (k) => eq(motNhom(B), fr(k[1]))], [/^Khoảng 25% số khách từ (\d+) tuổi trở lên$/, (k) => Math.abs(toNum(tuPV(B, 3)) - +k[1]) < 1]]); } },
  { has: "Một hình chóp có đáy là ngũ giác", right: (q) => theoSo(q, CANH[lay(q, /đáy là ([^.]+)\./)[1]] + 1) },
  { has: "có hai đường thẳng AD và BC cắt nhau tại I", right: (q) => { const r = tiSo(q.svg, "AD", "AI"), s = tiSo(q.svg, "BC", "BI"), P1 = { A: [0, 0, 0], I: [1, 0, 0], B: [0, 1, 0], S: [0, 0, 1] }; P1.D = lerp(P1.A, P1.I, r); P1.C = lerp(P1.B, P1.I, s); kg(q, P1, CHOP4, [["D", "I"], ["C", "I"], ["S", "I"]]);
    return moi(them(chopBK, (P) => ({ I: giaoDD(dt(P, "AD"), dt(P, "BC")) })), (P) => theo(q, /^([A-Z]{2})$/, (k) => laGiaoTuyen(dt(P, k[1]), mp(P, "(SAD)"), mp(P, "(SBC)")))); } },
  { has: "Đường thẳng nào dưới đây chéo nhau với đường thẳng AB?", right: (q) => { kg(q, HOP1(), HOP8); return moi(hinhHop, (P) => theo(q, /^(\S+)$/, LA(P, "chéo", "AB"))); } },
  { has: "sao cho MC = 5MG và MD = 5MK", right: (q) => { const [a, b] = soDe(q, /MC = (\d+)MG và MD = (\d+)MK/); return moi(them(tuDien, (P) => { const M = trung(P.A, P.B); return { G: lerp(M, P.C, 1 / a), K: lerp(M, P.D, 1 / b) }; }), (P) => { assert.ok(["BC", "BD", "AB"].every((d) => vtDD(dt(P, "GK"), dt(P, d)) === "chéo")); return theo(q, /^(\S+)$/, LA(P, "song song", "GK")); }); } },
  { has: "a) Xác định giao tuyến của hai mặt phẳng (SAD) và (SBC). b) Chứng minh đường thẳng CM", essay: (q) => {
    const k = soDe(q, /AD = (\d+)BC/)[0], Q = { A: [0, 0, 0], D: [k, 0, 0], B: [0, 1, 0], C: [1, 1, 0], S: [0, 0, 1] }; Q.M = trung(Q.S, Q.D); kg(q, Q, CHOP4, [["C", "M"]]);
    chopThang("AD", "BC", k).forEach((P) => { P.M = trung(P.S, P.D); P.N = trung(P.S, P.A); const d = { A: P.S, u: v3(P.A, P.D) };
      assert.ok(gan(dai(P, "AD"), k * dai(P, "BC")) && laGiaoTuyen(d, mp(P, "(SAD)"), mp(P, "(SBC)")) && vtDD(d, dt(P, "BC")) === "song song", "giao tuyến đi qua S, song song với AD, BC");
      assert.ok(vtDD(dt(P, "MN"), dt(P, "AD")) === "song song" && gan(dai(P, "MN"), dai(P, "AD") / 2) && gan(dai(P, "MN"), dai(P, "BC")) && laHBH([P.B, P.C, P.M, P.N]), "BCMN là hình bình hành");
      assert.ok(vtDD(dt(P, "CM"), dt(P, "BN")) === "song song" && vtDM(dt(P, "BN"), mp(P, "(SAB)")) === "nằm trong" && vtDM(dt(P, "CM"), mp(P, "(SAB)")) === "song song", "CM ∥ (SAB)"); });
    essayCheck(q, ["S là điểm chung của (SAD) và (SBC)", "đường thẳng d đi qua S, song song với AD và BC", "N là trung điểm của SA: MN ∥ AD và MN = AD/2", "BCMN là hình bình hành, suy ra CM ∥ BN", "CM không nằm trong (SAB)"], ["đường thẳng d đi qua S và song song với AD, BC", "MN = AD/2 = BC", "tứ giác BCMN là hình bình hành và CM ∥ BN", "CM không nằm trong (SAB)"]); } },
  { has: "đáy là hình thang có hai đáy AB, CD và AB > CD. Hai mặt phẳng nào", right: (q) => { const r = tiSo(q.svg, "CD", "AB"); ltThang.forEach((P) => assert.ok(dai(P, "AB") > dai(P, "CD"))); assert.ok(r > 0.4 && r < 0.8, "hình vẽ phải cho thấy AB và CD dài khác nhau"); const P1 = { A: [0, 0, 0], B: [1, 0, 0], D: [0, 1, 0], C: [r, 1, 0] }; for (const k of ["A", "B", "C", "D"]) P1[k + "′"] = [P1[k][0], P1[k][1], 1]; kg(q, P1, HOP8);
    return moi(ltThang, (P) => theo(q, /^(\(\S+\)) và (\(\S+\))$/, (k) => vtMM(mp(P, k[1]), mp(P, k[2])) === "song song")); } },
  { has: "theo phương A′D biến điểm B′ thành điểm", right: (q) => { kg(q, HOP1(), HOP8, [["A′", "D"]]); return moi(hinhHop, (P) => { const X = giaoDM({ A: P["B′"], u: v3(P["A′"], P.D) }, mp(P, "(ABCD)")); return theo(q, /^([A-D])$/, (k) => giongD(X, P[k[1]])); }); } },
  { has: "có diện tích đáy bằng 63 cm²", right: (q) => { const [S, k] = soDe(q, /đáy bằng (\d+) cm²\. .+ SM = (\d+)MA\./); return phanSo(S * moiSo(chopTG, (P) => { const M = lerp(P.S, P.A, k / (k + 1)), m = { M, n: mp(P, "(ABC)").n }; return dienTich(M, catCanh(P, "SB", m), catCanh(P, "SC", m)) / dienTich(P.A, P.B, P.C); })); } },
  { has: "Giới hạn của dãy số (uₙ) với uₙ = (4n − 1)/(2n + 3) bằng", right: (q) => theoSo(q, ghDay(soHang(lay(q, /uₙ = (.+) bằng$/)[1]))) },
  { has: "Khi x → −2, hàm số f(x) = x³ + 3x² + 5 có giới hạn bằng", right: (q) => { const m = lay(q, /^Khi x → (−?\d+), hàm số f\(x\) = (.+) có giới hạn bằng$/); return theoSo(q, ghTai(f1(m[2]), so1(m[1]))); } },
  { has: "hàm số f(x) = (x² − 9)/(x² − 5x + 6) có giới hạn bằng bao nhiêu?", right: (q) => { const m = lay(q, /^Khi x → (−?\d+), hàm số f\(x\) = (.+) có giới hạn bằng bao nhiêu\?$/); return phanSo(ghTai(f1(m[2]), so1(m[1]))); } },
  { has: "Một chiếc xích đu được đẩy một lần", right: (q) => { const [a, p] = soDe(q, /cung dài (\S+) m, .+ bằng (\d+)% cung/), r = p / 100; assert.ok(r < 1); return phanSo(tongDay((k) => a * r ** (k - 1), 1000)); } },
  { has: "Hàm số gián đoạn tại điểm nào dưới đây?", right: (q) => { const K = doc(q, docKhuc); return theo(q, /^x = (−?\d+)$/, (k) => !K.lt(so1(k[1]))); } },
  { has: "Cho hàm số f(x) = x − 1 khi x ≤ 6 và f(x) = √(x + 3) khi x > 6", right: (q) => yTF(q, MAU_GH(hamKhuc(q.q))) },
  { has: "f(x) = ax + 1 khi x ≤ 3 và f(x) = (√(x − 2) − 1)/(x − 3) khi x > 3. Tìm a", right: (q) => { const [x0] = soDe(q, /liên tục tại điểm x = (\d+) \(viết/), f = (a) => hamKhuc(q.q, "f", { a }), a0 = phanSo(giaiBN((a) => f(a)(x0) - ghPhai(f(a), x0))); assert.ok(lienTucTai(f(toNum(a0)), x0)); return a0; } },

  /* ===== Đề 2 ===== */
  { has: "Điểm M trên đường tròn lượng giác (hình vẽ) biểu diễn góc", right: (q) => { const g = doc(q, docDuongTron).M; return theo(q, /^(\S+)$/, (k) => Math.hypot(Math.cos(so1(k[1])) - Math.cos(g), Math.sin(so1(k[1])) - Math.sin(g)) < 0.01); } },
  { has: "Cho cos α = 3/4. Tính cos 2α", right: (q) => { const [c] = soDe(q, /cos α = (\S+)\./); return phanSo(so1("cos 2α", { α: Math.acos(c) })); } },
  { has: "có đồ thị như đường cong trong hình vẽ?", right: (q) => { const g = docLuoi((hinhDaDoc.add(q.svg), q.svg), "đồ thị sin", true); return theo(q, /^y = (.+)$/, (k) => khopDoThi(g, f1(k[1]), -Math.PI, 2 * Math.PI)); } },
  { has: "Cho hàm số y = 2cos 3x + 1", right: (q) => { const f = f1(lay(q, /y = (.+)\. Mỗi ý/)[1]); return yTF(q, [[/^Tập giá trị của hàm số là \[(.+); (.+)\]$/, (k) => { const [m, M_] = giaTri(f, -2 * Math.PI, 2 * Math.PI); return Math.abs(m - so1(k[1])) < 1e-5 && Math.abs(M_ - so1(k[2])) < 1e-5; }], [/^Đây là một hàm số lẻ$/, () => xdR(f) && hamLe(f)],
    [/^Hàm số tuần hoàn với chu kì (.+)$/, (k) => chuKiNN(f, so1(k[1]))], [/^Đồ thị của hàm số đi qua điểm \((.+); (.+)\)$/, (k) => Math.abs(f(so1(k[1])) - so1(k[2])) < 1e-9]]); } },
  { has: "có bao nhiêu nghiệm thuộc khoảng (0; 2π)?", right: (q) => { const m = lay(q, /^Phương trình (.+) có bao nhiêu nghiệm thuộc khoảng \((.+); (.+)\)\?$/), a = so1(m[2]), b = so1(m[3]); return nghiemPT(m[1], a, b).filter((x) => x > a + 1e-6 && x < b - 1e-6).length; } },
  { has: "Dãy số hữu hạn nào dưới đây là một cấp số cộng?", right: (q) => theo(q, /^(.+)$/, (k) => laCSC(danhSach(k[1]))) },
  { has: "Cấp số cộng (uₙ) có u₃ = 7 và u₈ = 27", right: (q) => { const [a, b, n_] = soDe(q, /u₃ = (\d+) và u₈ = (\d+)\. Tính tổng của (\d+) số hạng đầu/), d = (b - a) / 5; return phanSo(tongDay((k) => a + (k - 3) * d, n_)); } },
  { has: "Một khu du lịch thực hiện kế hoạch giảm rác thải nhựa", essay: (q) => { const [a, p, N] = soDe(q, /tháng thứ nhất thải ra (\d+) kg, .+ giảm (\d+)% so với .+ trong (\d+) tháng đầu/), r = 1 - p / 100, u = (n) => a * r ** (n - 1), c = nNhoNhat((n) => u(n) < a / 2), TT = { 9: "chín", 10: "mười", 11: "mười một" };
    assert.ok(gan(r, 0.92)); const u6 = fmtDec(u(6), 0), S = fmtDec(tongDay(u, N), 0), t = [c - 2, c - 1].map((k) => fmtDec(r ** k, 3)); assert.deepEqual([u6, S, c].concat(t), ["330", "3 952", 10, "0,513", "0,472"]);
    essayCheck(q, ["uₙ = 500 · 0,92ⁿ⁻¹", "u₆ = 500 · 0,92⁵ ≈ " + u6 + " (kg)", "S₁₂ = 500 · (1 − 0,92¹²)/(1 − 0,92)", "S₁₂ ≈ " + S + " (kg)", "0,92⁸ ≈ " + t[0], "0,92⁹ ≈ " + t[1], "từ tháng thứ " + TT[c]],
      ["≈ " + u6 + " (kg)", "≈ " + S + " (kg)", "0,92⁸ ≈ " + t[0] + " > 0,5", "0,92⁹ ≈ " + t[1] + " < 0,5", "từ tháng thứ " + TT[c]]); assert.ok(gan(tongDay(u, N), (a * (1 - r ** N)) / (1 - r))); } },
  { has: "Lượng điện 60 hộ gia đình ở một tổ dân phố", right: (q) => { const B = bangDe(q, /điện (\d+) hộ gia đình/); assert.ok(B.length === 5 && /chia thành năm nhóm/.test(q.q)); return theo(q, /^(\[.+\))$/, (k) => k[1] === tenNhom(nhomQ(B, 3).g)); } },
  { has: "thống kê số bước chân (đơn vị: nghìn bước)", right: (q) => { const B = bangDe(q, /của (\d+) người dùng/); return khacDacTrung(B, tuPV(B, 2)); } },
  { has: "lấy điểm M thuộc cạnh SB (M khác S và khác B)", right: (q) => moi([0.2, 0.5, 0.8].flatMap((t) => them(chopBK, (P) => ({ M: lerp(P.S, P.B, t) }))), (P) => theo(q, /^(\(\S+\))$/, (k) => thuocMP(P.M, mp(P, k[1])))) },
  { has: "Đường thẳng AM cắt mặt phẳng (SBD) tại điểm là giao điểm của", right: (q) => { const f = (P) => { const O = trung(P.A, P.C); assert.ok(giongD(O, trung(P.B, P.D))); return { O, M: trung(P.S, P.C) }; }, P1 = HBH1(); kg(q, Object.assign(P1, f(P1)), CHOP4, [["A", "C"], ["B", "D"], ["S", "O"], ["A", "M"]]);
    return moi(them(chopHBH, f), (P) => { const X = giaoDM(dt(P, "AM"), mp(P, "(SBD)")); return theo(q, /^([A-Z]{2}) và ([A-Z]{2})$/, (k) => { const d = dt(P, k[1]), e = dt(P, k[2]); return vtDD(d, e) === "cắt" && giongD(giaoDD(d, e), X); }); }); } },
  { has: "đáy ABCD là hình chữ nhật. Đường thẳng AB song song với mặt phẳng nào", right: (q) => moi(chopCN, (P) => theo(q, /^(\(\S+\))$/, (k) => vtDM(dt(P, "AB"), mp(P, k[1])) === "song song")) },
  { has: "Gọi M, N lần lượt là trung điểm của SA và SD (hình vẽ)", right: (q) => { const f = (P) => ({ M: trung(P.S, P.A), N: trung(P.S, P.D) }), P1 = HBH1(); kg(q, Object.assign(P1, f(P1)), CHOP4, [["M", "N"], ["B", "M"], ["C", "N"]]); return moi(them(chopHBH, f), (P) => yTF(q, MAU_SS(P))); } },
  { has: "cắt tứ diện theo một hình thoi", right: (q) => { const [a, b] = soDe(q, /AB = (\d+) cm, CD = (\d+) cm/); return phanSo(moiSo(tuDienCanh("AB", a, "CD", b), (P) => { const cat = (t) => { const M = lerp(P.C, P.A, t), m = mpQua(M, v3(P.A, P.B), v3(P.C, P.D)); return [M, catCanh(P, "BC", m), catCanh(P, "BD", m), catCanh(P, "AD", m)]; };
    let lo = 1e-6, hi = 1 - 1e-6; const h = (t) => { const [M, N, K, Q] = cat(t); assert.ok(laHBH([M, N, K, Q])); return len3(v3(M, N)) - len3(v3(M, Q)); }; for (let i = 0; i < 80; i++) { const g = (lo + hi) / 2; if (h(g) > 0) hi = g; else lo = g; } const [M, N] = cat((lo + hi) / 2); return len3(v3(M, N)); })); } },
  { has: "một tấm biển hình chữ nhật in bóng xuống mặt sân phẳng", right: (q) => { // chiếu tấm biển 3 × 2 (nhiều vị trí) theo nhiều phương xuống mặt z = 0, ghi lại các loại hình gặp được
    const co = new Set(), san = { M: [0, 0, 0], n: [0, 0, 1] }; for (const h of [2, 3]) for (const ng of [0, 0.35, 0.8, Math.PI / 2]) for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const u = [1, 0, 0], v = [0, Math.sin(ng), Math.cos(ng)], w = [i / 3, j / 3, -1]; if (Math.abs(dot3(w, cross3(u, v))) < 1e-9) continue; const A = [0, 0, 5], T = [A, cong(A, u, 3), cong(cong(A, u, 3), v, h), cong(A, v, h)].map((X) => giaoDM({ A: X, u: w }, san));
      const c = [0, 1, 2, 3].map((k) => v3(T[k], T[(k + 1) % 4])); assert.ok(laHBH(T) && len3(cross3(c[0], c[1])) > 1e-9, "bóng phải là hình bình hành"); co.add("Hình bình hành"); if (Math.abs(dot3(c[0], c[1])) < 1e-9) co.add("Hình chữ nhật"); if (Math.abs(len3(c[0]) - len3(c[1])) < 1e-9) co.add("Hình thoi"); }
    return theo(q, /^(Hình .+)$/, (k) => !co.has(k[1])); } },
  { has: "Gọi I, I′ lần lượt là trung điểm của BC và B′C′ (hình vẽ)", right: (q) => { const f = (P) => ({ I: trung(P.B, P.C), "I′": trung(P["B′"], P["C′"]) }), P1 = LT1(); kg(q, Object.assign(P1, f(P1)), LT3, [["A", "I"], ["I", "B′"], ["A", "B′"], ["A′", "I′"], ["I′", "C"], ["A′", "C"]]); return moi(them(langTru, f), (P) => yTF(q, MAU_SS(P))); } },
  { has: "Một giá sách có ba tấm ván song song với nhau", right: (q) => { const [a, b, c] = soDe(q, /cách tấm trên cùng (\d+) cm và cách tấm dưới cùng (\d+) cm\. .+ tấm trên cùng cách tấm dưới cùng (\d+) cm/); // ba mặt phẳng z = a, 0, −b (theo hướng thanh thứ nhất), thanh thứ hai theo hướng bất kì
    return phanSo(moiSo([[0.3, 0.5, 1], [1, -0.4, 0.7], [0, 0, 1]], (u) => { const d = { A: [2, 1, 0.4], u }, X = [a, 0, -b].map((z) => giaoDM(d, { M: [0, 0, z], n: [0, 0, 1] })); return (c * len3(v3(X[0], X[1]))) / len3(v3(X[0], X[2])); })); } },
  { has: "Trong bốn dãy số (uₙ) dưới đây, dãy số nào có giới hạn bằng 0?", right: (q) => theo(q, /^uₙ = (.+)$/, (k) => ghDay(soHang(k[1])) === 0) },
  { has: "Khi x → 2⁺, f(x) có giới hạn bằng", right: (q) => theoSo(q, doc(q, docKhuc).ben(2, true)) },
  { has: "Cho hàm số f(x) = (3x + 1)/(x − 2)", right: (q) => yTF(q, MAU_GH(f1(lay(q, /f\(x\) = (.+)\. Mỗi ý/)[1]))) },
  { has: "f(x) = (x² + ax + b)/(x − 2) có giới hạn bằng 7. Tính a − b", right: (q) => { const m = lay(q, /khi x → (\d+), hàm số f\(x\) = (.+) có giới hạn bằng (\d+)\. Tính (.+)\.$/), x0 = so1(m[1]), kq = []; for (let a = -20; a <= 20; a++) for (let b = -40; b <= 40; b++) if (ghTai(f1(m[2], "x", { a, b }), x0) === so1(m[3])) kq.push(so1(m[4], { a, b })); assert.equal(kq.length, 1, "đúng một cặp (a, b)"); return kq[0]; } },
  { has: "Hàm số nào dưới đây liên tục trên ℝ?", right: (q) => theo(q, /^y = (.+)$/, (k) => lienTucKhoang(f1(k[1]), -60, 60)) },
  { has: "có thể khẳng định phương trình f(x) = 0 có nghiệm thuộc khoảng nào", right: (q) => { const f = f1(lay(q, /f\(x\) = (.+?)\. Dựa vào/)[1]); return theo(q, /^(\(.+\))$/, (k) => { const [a, b] = khoang(k[1]); return lienTucKhoang(f, a, b) && f(a) * f(b) < 0; }); } },
  { has: "Một công ty tính cước chuyển phát (nghìn đồng)", right: (q) => { const C = (m) => hamKhuc(q.q, "C", { m }), m0 = giaiBN((m) => ghPhai(C(m), 5) - C(m)(5)); assert.ok(lienTucKhoang(C(m0), 0, 60)); return phanSo(m0); } },

  /* ===== câu riêng của đề ngẫu nhiên ===== */
  { has: "Giá trị của biểu thức cos 50° cos 20° + sin 50° sin 20° bằng", right: (q) => theoSo(q, so1(lay(q, /biểu thức (.+) bằng$/)[1])) },
  { has: "Góc lượng giác α thoả mãn 270° < α < 360°", right: (q) => { const [a, b] = soDe(q, /(\d+°) < α < (\d+°)/); return theo(q, /^(.+) và (.+)$/, (k) => khoangSo(50, a, b).every((α) => menhDe(k[1], { α }) && menhDe(k[2], { α }))); } },
  { has: "Trên đường tròn bán kính 15 cm, một cung có số đo 1,2 rad dài", right: (q) => { const [R, a] = soDe(q, /bán kính (\d+) cm, một cung có số đo (\S+) rad/); return theoSo(q, R * a, " cm"); } },
  { has: "Cánh của một chiếc quạt trần quay đều", right: (q) => phanSo((60 * soDe(q, /mỗi giây quay được một góc (\S+) rad/)[0]) / (2 * Math.PI)) },
  { has: "Cho góc α có tan α = −2. Giá trị của biểu thức P", right: (q) => { const m = lay(q, /tan α = (\S+)\. .+ P = (.+) bằng$/), v = [0, 1, 2, -1].map((k) => so1(m[2], { α: Math.atan(so1(m[1])) + k * Math.PI })); assert.ok(v.every((x) => gan(x, v[0]))); return theoSo(q, v[0]); } },
  { has: "Rút gọn biểu thức (sin 5x + sin 3x)/(cos 5x + cos 3x)", right: (q) => { const f = f1(lay(q, /biểu thức (.+) \(với điều kiện/)[1]); return theo(q, /^(.+)$/, (k) => { const g = f1(k[1]); return khoangSo(200, -3.1, 3.3).filter((x) => Math.abs(f(x)) < 1e4 && Math.abs(g(x)) < 1e4).every((x) => Math.abs(f(x) - g(x)) < 1e-7 * Math.max(1, f(x) ** 2)); }); } },
  { has: "Trong bốn hàm số sau, hàm số lẻ là", right: (q) => theo(q, /^y = (.+)$/, (k) => { const f = f1(k[1]); assert.ok(xdR(f)); return hamLe(f); }) },
  { has: "Hàm số nào dưới đây tuần hoàn với chu kì π?", right: (q) => theo(q, /^y = (.+)$/, (k) => chuKiNN(f1(k[1]), Math.PI)) },
  { has: "Hình vẽ là đồ thị của hàm số y = a · cos x trên đoạn [−2π; 2π]", right: (q) => { const g = docLuoi((hinhDaDoc.add(q.svg), q.svg), "đồ thị côsin", true), a = Math.round(g.cong[0].reduce((m, p) => (Math.abs(p[0]) < Math.abs(m[0]) ? p : m))[1] * 20) / 20, f = f1("a · cos x", "x", { a }); assert.ok(khopDoThi(g, f, -2 * Math.PI, 2 * Math.PI), "đường cong không phải y = a cos x");
    return yTF(q, [[/^a = (.+)$/, (k) => gan(so1(k[1]), a)], [/^Hàm số nghịch biến trên khoảng \((.+); (.+)\)$/, (k) => { const X = khoangSo(300, so1(k[1]), so1(k[2])); return X.every((x, i) => !i || f(x) < f(X[i - 1])); }], [/^Đồ thị nhận gốc toạ độ làm tâm đối xứng$/, () => hamLe(f)],
      [/^Phương trình (.+ = .+) có đúng (\d+) nghiệm thuộc đoạn \[(.+); (.+)\]$/, (k) => nghiemPT(k[1], so1(k[3]), so1(k[4]), { a }).length === +k[2]]]); } },
  { has: "Các nghiệm của phương trình cos(x/2) = −1 là", right: (q) => theoHo(q, lay(q, /phương trình (.+) là$/)[1]) },
  { has: "Độ sáng của một bóng đèn trang trí", right: (q) => { const m = lay(q, /I\(t\) = (.+) \(đơn vị quy ước\)\. Trong (\d+) giây đầu tiên/), f = f1(m[1], "t"), T = +m[2], M_ = giaTri(f, 0, T)[1]; return nghiemPT(m[1].replace(/t/g, "x") + " = " + fmtSo(M_), 0, T).length; } },
  { has: "Có bao nhiêu số nguyên m để phương trình 3cos 2x = m − 2 có nghiệm?", right: (q) => { const s = lay(q, /phương trình (.+) có nghiệm/)[1]; let c = 0; for (let m = -12; m <= 12; m++) if (nghiemPT(s, -0.1, Math.PI + 0.1, { m }).length) c++; return c; } },
  { has: "Một cấp số nhân có hai số hạng liên tiếp theo thứ tự là 24 và 60", right: (q) => { const [a, b] = soDe(q, /là (\d+) và (\d+)\./); return theoSo(q, F(b, a)); } },
  { has: "Trong các dãy số (uₙ) sau, dãy số giảm là dãy số có", right: (q) => theo(q, /^uₙ = (.+)$/, (k) => { const u = soHang(k[1]); return Array.from({ length: 300 }, (_, i) => i + 1).every((n) => u(n + 1) < u(n)); }) },
  { has: "xác định bởi u₁ = 5 và uₙ = 2uₙ₋₁ − 3 với n ≥ 2", right: (q) => { const m = lay(q, /u₁ = (\d+) và uₙ = (\d+)uₙ₋₁ − (\d+) với n ≥ 2\. Tính u₅\.$/); let u = +m[1]; for (let n = 2; n <= 5; n++) u = +m[2] * u - +m[3]; return u; } },
  { has: "Ba số x − 2; x + 1; 3x − 4 theo thứ tự đó lập thành", right: (q) => { const e = lay(q, /^Ba số (.+) theo thứ tự đó/)[1].split("; "); return theo(q, /^x = (.+)$/, (k) => laCSC(e.map((s) => so1(s, { x: so1(k[1]) })))); } },
  { has: "Một câu lạc bộ tình nguyện mở đăng kí thành viên", right: (q) => { const [a, S] = soDe(q, /Ngày đầu có (\d+) bạn đăng kí, mỗi ngày sau số bạn đăng kí mới gấp đôi .+ vượt quá (1 000)\?/); return nNhoNhat((n) => tongDay((k) => a * 2 ** (k - 1), n) > S); } },
  { has: "Viết thêm ba số dương vào giữa hai số 4 và 324", right: (q) => { const [a, b] = soDe(q, /hai số (\d+) và (\d+) để được một cấp số nhân/), r = (b / a) ** 0.25; return phanSo(a * r + a * r ** 2 + a * r ** 3); } },
  { has: "nhóm 10–19 được hiệu chỉnh thành", right: (q) => { const N = lay(q, /theo các nhóm (.+)\. Trước/)[1].split(", ").map((s) => s.split("–").map(Number)), [a, b] = lay(q, /nhóm (\d+)–(\d+) được/).slice(1).map(Number); assert.ok(N.every((g, i) => !i || g[0] === N[i - 1][1] + 1) && N.some((g) => g[0] === a && g[1] === b)); return theo(q, /^\[(.+); (.+)\)$/, (k) => gan(so1(k[1]), a - 0.5) && gan(so1(k[2]), b + 0.5)); } },
  { has: "Chia mẫu số liệu thành sáu nhóm có độ dài bằng nhau", right: (q) => { const [m, M_, a, b] = soDe(q, /nhỏ nhất là (\d+) và giá trị lớn nhất là (\d+)\. .+ nhóm đầu tiên là \[(\d+); (\d+)\)\./), h = b - a; assert.ok(a <= m && m < b && a + 5 * h <= M_ && M_ < a + 6 * h, "sáu nhóm chứa đủ mẫu số liệu, nhóm nào cũng cần"); return theo(q, /^\[(\d+); (\d+)\)$/, (k) => +k[1] === a + 5 * h && +k[2] === a + 6 * h); } },
  { has: "Có bao nhiêu đoạn phim dài dưới 8 phút?", right: (q) => { const B = bangDe(q), [t] = soDe(q, /dưới (\d+) phút/); assert.ok(B.some((g) => toNum(g.b) === t)); return theoSo(q, B.filter((g) => toNum(g.b) <= t).reduce((s, g) => s + g.m, 0)); } },
  { has: "thống kê quãng đường của 60 cuốc xe", right: (q) => { const B = bangDe(q, /của (\d+) cuốc xe/); return khacDacTrung(B, motNhom(B)); } },
  { has: "chia 80 đơn hàng trong ngày thành năm nhóm theo giá trị", right: (q) => { const B = bangDe(q, /chia (\d+) đơn hàng/); assert.ok(B.length === 5 && /khoảng 25% số đơn hàng có giá trị lớn nhất/.test(q.q)); return khacDacTrung(B, tuPV(B, 3)); } },
  { has: "khảo sát lượng nước mỗi bạn uống trong một ngày", right: (q) => { const B = bangDe(q, /có (\d+) học sinh/); return theoSo(q, khacDacTrung(B, tbNhom(B)), " lít"); } },
  { has: "Đường thẳng nào dưới đây nằm trong cả hai mặt phẳng (ABD) và (ADM)?", right: (q) => moi([0.3, 0.6].flatMap((t) => them(tuDien, (P) => ({ M: lerp(P.B, P.C, t) }))), (P) => theo(q, /^([A-Z]{2})$/, (k) => laGiaoTuyen(dt(P, k[1]), mp(P, "(ABD)"), mp(P, "(ADM)")))) },
  { has: "Hai mặt phẳng (P), (Q) khác nhau cùng chứa hai điểm phân biệt A, B", right: (q) => moi(tuDien, (P) => { const m = mp(P, "(ABC)"), n_ = mp(P, "(ABD)"), L = { "(P) cắt (Q) theo giao tuyến AB": laGiaoTuyen(dt(P, "AB"), m, n_), "(P) và (Q) chỉ có chung hai điểm A, B": ![0.3, 0.7, 2].some((t) => { const X = lerp(P.A, P.B, t); return thuocMP(X, m) && thuocMP(X, n_); }), "(P) trùng với (Q)": vtMM(m, n_) === "trùng", "(P) song song với (Q)": vtMM(m, n_) === "song song" }; return theo(q, /^(.+)$/, (k) => { assert.ok(k[1] in L); return L[k[1]]; }); }) },
  { has: "gọi M là trung điểm của AB và N là trung điểm của CD. Bốn điểm nào", right: (q) => moi(them(tuDien, (P) => ({ M: trung(P.A, P.B), N: trung(P.C, P.D) })), (P) => theo(q, /^(.+)$/, (k) => dongPhang(k[1].split(", ").map((t) => diemP(P, t))))) },
  { has: "Đường thẳng MN cắt đường thẳng BC tại E (hình vẽ)", right: (q) => { const [k] = soDe(q, /AN = (\d+)NC/), f = (P) => { const R_ = Object.assign({}, P, { M: trung(P.A, P.B), N: lerp(P.A, P.C, k / (k + 1)) }); return { M: R_.M, N: R_.N, E: giaoDD(dt(R_, "MN"), dt(R_, "BC")) }; }, P1 = { A: [0, 0, 1], B: [0, 0, 0], C: [1, 0, 0], D: [0, 1, 0] };
    kg(q, Object.assign(P1, f(P1)), TUDIEN, [["M", "N"], ["N", "E"], ["C", "E"], ["D", "E"], ["D", "M"], ["D", "N"]]); return moi(them(tuDien, f), (P) => yTF(q, MAU_SS(P))); } },
  { has: "Số cạnh của một hình chóp nhiều hơn số mặt của nó", right: (q) => { const [c] = soDe(q, /tính cả mặt đáy\) là (\d+)\./); return nNhoNhat((k) => k >= 3 && 2 * k - (k + 1) === c); } },
  { has: "mỗi mặt phẳng chứa ít nhất ba đỉnh của hình chóp", right: () => moi(chopBK, (P) => { const D = ["S", "A", "B", "C", "D"], T = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) { const m = mp(P, "(" + D[a] + D[b] + D[c] + ")"); if (!T.some((k) => vtMM(m, k) === "trùng")) T.push(m); } return T.length; }) },
  { has: "Mặt phẳng nào sau đây song song với đường thẳng BC?", right: (q) => moi(langTru, (P) => theo(q, /^(\(\S+\))$/, (k) => vtDM(dt(P, "BC"), mp(P, k[1])) === "song song")) },
  { has: "Mặt phẳng (MAB) cắt hình chóp theo một tứ giác", right: (q) => moi([0.25, 0.5, 0.7].flatMap((t) => them(chopHBH, (P) => ({ M: lerp(P.S, P.C, t) }))), (P) => { const T = [P.A, P.B, P.M, catCanh(P, "SD", mp(P, "(MAB)"))], c = [0, 1, 2, 3].map((i) => v3(T[i], T[(i + 1) % 4])), ss = [songSongV(c[0], c[2]), songSongV(c[1], c[3])], vuong = Math.abs(dot3(c[0], c[1])) < 1e-9, bang_ = Math.abs(len3(c[0]) - len3(c[1])) < 1e-9;
    const L = { "hình thang": ss.filter(Boolean).length === 1, "hình bình hành": ss[0] && ss[1], "hình chữ nhật": ss[0] && ss[1] && vuong, "hình thoi": ss[0] && ss[1] && bang_ }; return theo(q, /^(hình .+)$/, (k) => { assert.ok(k[1] in L); return L[k[1]]; }); }) },
  { has: "SM/SB = 2/5 và đường thẳng MN song song với mặt phẳng (ABC)", right: (q) => { const [a, r] = soDe(q, /BC = (\d+) cm\. .+ SM\/SB = (\S+) và/); return theoSo(q, a * moiSo(chopTG, (P) => { const M = lerp(P.S, P.B, r), N = catCanh(P, "SC", { M, n: mp(P, "(ABC)").n }), R_ = Object.assign({}, P, { M, N }); assert.equal(vtDM(dt(R_, "MN"), mp(P, "(ABC)")), "song song"); return len3(v3(M, N)) / dai(P, "BC"); }), " cm"); } },
  { has: "M là điểm thuộc cạnh SA và SC ∥ (MBD)", right: (q) => { const [k] = soDe(q, /AB = (\d+)CD/), f = (P) => { const I = giaoDD(dt(P, "AC"), dt(P, "BD")), M = giaoDD({ A: I, u: v3(P.S, P.C) }, dt(P, "SA")); assert.equal(vtDM(dt(P, "SC"), mp(Object.assign({}, P, { M }), "(MBD)")), "song song"); return { I, M }; }, P1 = { A: [0, 0, 0], B: [k, 0, 0], D: [0, 1, 0], C: [1, 1, 0], S: [0, 0, 1] };
    kg(q, Object.assign(P1, f(P1)), CHOP4, [["A", "C"], ["B", "D"], ["M", "B"], ["M", "D"], ["M", "I"]]); return phanSo(moiSo(them(chopThang("AB", "DC", k), f), (P) => dai(P, "SM") / dai(P, "SA"))); } },
  { has: "Biết CDMN là hình bình hành, tính tỉ số SN/NB", right: (q) => { const [a, c] = soDe(q, /AB = (\d+) cm và CD = (\d+) cm\./); return phanSo(moiSo(chopThang("AB", "DC", a / c), (P) => { const cat = (t) => { const M = lerp(P.S, P.A, t); return { M, N: catCanh(P, "SB", mp(Object.assign({}, P, { M }), "(MCD)")) }; }; let lo = 1e-6, hi = 1 - 1e-6; for (let i = 0; i < 80; i++) { const g = (lo + hi) / 2, { M, N } = cat(g); if (len3(v3(M, N)) > dai(P, "CD")) hi = g; else lo = g; }
    const { M, N } = cat((lo + hi) / 2); assert.ok(laHBH([P.C, P.D, M, N]), "CDMN là hình bình hành"); return len3(v3(P.S, N)) / len3(v3(N, P.B)); })); } },
  { has: "đường thẳng a nằm trong (P), đường thẳng b nằm trong (Q). Số điểm chung", right: (q) => { const D = [[1, 0, 0], [0.4, 1, 0], [-1, 0.3, 0]], v = D.flatMap((u) => D.map((w) => vtDD({ A: [0.2, 0.1, 0], u }, { A: [1, -0.5, 1], u: w }))); assert.ok(v.includes("song song") && v.includes("chéo") && !v.includes("cắt") && !v.includes("trùng")); return theo(q, /^(.+)$/, (k) => k[1] === "0"); } },
  { has: "Ba mặt phẳng đôi một song song cắt đường thẳng d lần lượt tại A, B, C (B nằm giữa A và C)", right: (q) => { const [a, b, c] = soDe(q, /AB = (\d+), BC = (\d+) và A′B′ = (\d+)\./); return theoSo(q, moiSo([[0.3, 0.5, 1], [1, -0.4, 0.7]], (u) => { const X = [0, a, a + b].map((z) => giaoDM({ A: [2, 1, 0.4], u }, { M: [0, 0, z], n: [0, 0, 1] })); return (c * len3(v3(X[0], X[2]))) / len3(v3(X[0], X[1])); })); } },
  { has: "theo phương AD biến điểm G thành", right: (q) => moi(tuDien, (P) => { const G = tam3(P.A, P.B, P.C), X = giaoDM({ A: G, u: v3(P.A, P.D) }, mp(P, "(BCD)")), L = { "trọng tâm của tam giác BCD": tam3(P.B, P.C, P.D), "trung điểm của đoạn thẳng BC": trung(P.B, P.C), "trung điểm của đoạn thẳng BD": trung(P.B, P.D), "đỉnh D của tứ diện ABCD": P.D }; return theo(q, /^(.+)$/, (k) => giongD(X, diemP(L, k[1]))); }) },
  { has: "song song với mặt phẳng (ACC′A′) cắt hình lăng trụ theo một tứ giác", right: (q) => { const [a, h, k] = soDe(q, /AC = (\d+) cm và AA′ = (\d+) cm\. .+ BM = (\d+)MA\./); return phanSo(moiSo([[[1, 0.2, 0], [0.2, 0.3, 1], [2, 6, 0]], [[0.7, 1, 0], [-0.3, 0.1, 1], [-5, 3, 0]]], ([u, w, B]) => { const P = { A: [0, 0, 0], B, C: dv3(u).map((x) => x * a) }, H = dv3(w).map((x) => x * h); for (const t of ["A", "B", "C"]) P[t + "′"] = cong(P[t], H);
    const M = lerp(P.A, P.B, 1 / (k + 1)), m = { M, n: mp(P, "(ACC′A′)").n }, T = [M, catCanh(P, "BC", m), catCanh(P, "B′C′", m), catCanh(P, "A′B′", m)]; assert.ok(laHBH(T)); return chuVi(T); })); } },
  { has: "Mặt phẳng chứa G và song song với mặt đáy cắt hình chóp", right: (q) => { const [a] = soDe(q, /hình vuông cạnh (\d+) cm/), f = (P) => { const G = tam3(P.S, P.A, P.B), m = { M: G, n: mp(P, "(ABCD)").n }; return { G, M: catCanh(P, "SA", m), N: catCanh(P, "SB", m), E: catCanh(P, "SC", m), F: catCanh(P, "SD", m) }; }, P1 = HBH1(); kg(q, Object.assign(P1, f(P1)), CHOP4, [["M", "N"], ["N", "E"], ["E", "F"], ["F", "M"]]);
    const D = diemHinh(q.svg, "hình"), mat = polygons(q.svg).filter((p) => p.fill && p.fill !== "none"); assert.ok(mat.length === 1 && ["M", "N", "E", "F"].every((k) => mat[0].p.some((z) => dist(z, D[k]) < 0.2)), "phần tô là thiết diện MNEF");
    return phanSo(moiSo(them([[0, 0, 5], [6, 6, 7], [2, -1, 4]].map((S) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0], S })), f), (P) => { const T = [P.M, P.N, P.E, P.F], c = [0, 1, 2, 3].map((i) => v3(T[i], T[(i + 1) % 4])); assert.ok(laHBH(T) && Math.abs(dot3(c[0], c[1])) < 1e-9 && gan(len3(c[0]), len3(c[1])), "thiết diện là hình vuông"); return chuVi(T); })); } },
  { has: "Khi x → 3⁻, hàm số f(x) = 5/(x − 3) có giới hạn là", right: (q) => { const m = lay(q, /^Khi x → (\d+)⁻, hàm số f\(x\) = (.+) có giới hạn là$/), g = ghTrai(f1(m[2]), so1(m[1])); return theo(q, /^(.+)$/, (k) => doiCuc(k[1]) === g); } },
  { has: "Tổng của cấp số nhân lùi vô hạn có số hạng đầu 14 và công bội 1/3 bằng", right: (q) => { const [a, r] = soDe(q, /số hạng đầu (\d+) và công bội (\S+) bằng$/); assert.ok(Math.abs(r) < 1); return theoSo(q, phanSo(tongDay((k) => a * r ** (k - 1), 400))); } },
  { has: "Cho hàm số f(x) = (√(x + 6) − 3)/(x − 3). Khi x → 3", right: (q) => { const m = lay(q, /f\(x\) = (.+?)\. Khi x → (\d+) thì f\(x\) dần tới số nào/); return phanSo(ghTai(f1(m[1]), so1(m[2]))); } },
  { has: "Tìm số thực a để dãy số (uₙ) với uₙ = √(4n² + an) − 2n có giới hạn bằng 4", right: (q) => { const m = lay(q, /uₙ = (.+) có giới hạn bằng (\d+)\.$/), u = (a) => (n) => f1(m[1], "n", { a })(n), a0 = giaiBN((a) => ghDay(u(a)) - so1(m[2])); assert.ok(Math.abs(ghDay(u(a0)) - so1(m[2])) < 1e-6); return phanSo(a0); } },
  { has: "Hình vuông thứ nhất có cạnh 6 cm", right: (q) => { const [c] = soDe(q, /thứ nhất có cạnh (\d+) cm/); doc(q, docVuong); const V = polygons(q.svg).map((p) => p.p), S = (p) => Math.abs(p.reduce((s, z, i) => { const w = p[(i + 1) % p.length]; return s + z[0] * w[1] - w[0] * z[1]; }, 0)) / 2, r = V.slice(1).map((p, i) => S(p) / S(V[i])); r.forEach((x) => assert.ok(Math.abs(x - 0.5) < 0.005, "diện tích hình sau bằng nửa hình trước")); return phanSo(tongDay((k) => c * c * 0.5 ** (k - 1), 200)); } },
  { has: "Hàm số f(x) = (x + 5)/(x² − 4) liên tục trên khoảng nào", right: (q) => { const f = f1(lay(q, /f\(x\) = (.+) liên tục trên/)[1]); return theo(q, /^(\(.+\))$/, (k) => lienTucKhoang(f, ...khoang(k[1]))); } },
  { has: "f(x) = (x² − x − 6)/(x + 2) khi x ≠ −2 và f(−2) = 2m − 1", right: (q) => { const g = ghTai(hamKhuc(q.q), -2), e = lay(q, /f\(−2\) = (.+?)\. Hàm số liên tục tại điểm x = −2 khi$/)[1]; assert.ok(Number.isFinite(g)); return theo(q, /^m = (−?\d+)$/, (k) => gan(so1(e, { m: so1(k[1]) }), g)); } },
  { has: "Hàm số y = f(x) có tập xác định là [−3; 4] và có đồ thị trong hình vẽ", right: (q) => { const K = doc(q, docKhuc), m = lay(q, /tập xác định là \[(−?\d+); (\d+)\]/); assert.ok(Math.abs(K.mien[0] - so1(m[1])) < 0.02 && Math.abs(K.mien[1] - so1(m[2])) < 0.02);
    return yTF(q, [[/^Hàm số liên tục tại điểm x = (−?\d+)$/, (k) => K.lt(so1(k[1]))], [/^Khi x → (−?\d+)([⁺⁻]) thì f\(x\) → (−?\d+)$/, (k) => K.ben(so1(k[1]), k[2] === "⁺") === so1(k[3])], [/^Hàm số liên tục trên khoảng \((−?\d+); (−?\d+)\)$/, (k) => K.noi.filter((z) => z.x > so1(k[1]) && z.x < so1(k[2])).every((z) => K.lt(z.x))]]); } },
  { has: "Phương trình f(x) = 0 có ít nhất bao nhiêu nghiệm thuộc đoạn [−2; 5]?", right: (q) => { const D = [...q.q.matchAll(/f\((−?\d+)\) = (−?\d+)/g)].map((m) => [so1(m[1]), so1(m[2])]); assert.ok(D.length === 4 && D.every((d, i) => !i || d[0] > D[i - 1][0]) && D[0][0] === -2 && D[3][0] === 5 && D.every((d) => d[1] !== 0)); return D.filter((d, i) => i && d[1] * D[i - 1][1] < 0).length; } },
  { has: "f(x) = x + a khi x < −1, f(x) = x² + 3 khi −1 ≤ x ≤ 2", right: (q) => { const f = (a, b) => hamKhuc(q.q, "f", { a, b }), a0 = giaiBN((a) => ghTrai(f(a, 0), -1) - f(a, 0)(-1)), b0 = giaiBN((b) => ghPhai(f(0, b), 2) - f(0, b)(2)); assert.ok(lienTucKhoang(f(a0, b0), -30, 30)); return phanSo(so1(lay(q, /Tính tích (\S+)\.$/)[1], { a: a0, b: b0 })); } },
];

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài) ---------- */
let n = 0;
const dung = new Set();
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), cs_ = CHECKS.filter((c) => q.q.includes(c.has)), dai_ = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai_);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.svg) assert.ok(/\(hình vẽ\)|như hình vẽ|trong hình vẽ|^Hình vẽ là/.test(q.q), "câu có hình phải nhắc tới hình");
    else assert.ok(!/hình vẽ/i.test(q.q), "đề nhắc hình vẽ mà không có hình");
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && q.rubric.reduce((s, r) => s + r.p, 0) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Đáp số: .+$/m.test(q.x), "gợi ý ghi đáp số"); assert.ok(/^Trình bày lời giải\. /.test(q.q), "câu tự luận mở đầu bằng “Trình bày lời giải.”"); n++; return;
    }
    assert.ok(c.right, "câu chấm tự động cần right");
    const want = c.right(q);
    if (q.type === "num") { // mọi đáp án của kho tính chính xác: số nguyên, số thập phân hữu hạn hay phân số tối giản; không cần sai số
      const a = typeof q.ans === "number" ? q.ans : toNum(fr(q.ans)), w = isR(want) ? want : Number.isInteger(want) ? F(want) : null;
      assert.ok(w && Math.abs(a - toNum(w)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
      assert.ok(q.tol === undefined && !/làm tròn/.test(q.q), "đáp án tính chính xác, không cần sai số");
      if (typeof q.ans === "number") assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      else { const f = fr(q.ans); assert.ok(q.ans.replace("-", "−") === (f.n < 0 ? "−" : "") + Math.abs(f.n) + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); }
      assert.ok(String(q.ans).replace("-", "−").replace(".", ",").length <= 4, "đáp án trả lời ngắn tối đa 4 kí tự: " + q.ans);
    } else {
      const got = q.type === "tf4" ? q.a : q.o[0];
      assert.strictEqual(JSON.stringify(got), JSON.stringify(want), "đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
    }
    if (q.type === "mc") {
      assert.ok(!q.o.slice(1).includes(q.o[0]) && new Set(q.o).size === q.o.length, "lựa chọn trùng nhau");
      const d = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(!(q.o[0].length > 1.2 * d && q.o[0].length - d > 8), "đáp án đúng dài hơn hẳn lựa chọn sai");
    }
    if (q.type === "tf4") { assert.ok(want.includes(true) && want.includes(false), "đúng/sai 4 ý nên có cả ý đúng và ý sai");
      // lời giải nêu từng ý a) … d) đúng như đáp án
      want.forEach((v, k) => { const m = new RegExp("(?:^|[\\s])" + "abcd"[k] + "\\) (Đúng|Sai)[:.]").exec(q.x); assert.ok(m && (m[1] === "Đúng") === v, "lời giải ý " + "abcd"[k] + ") không khớp đáp án"); }); }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  n++;
});
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "11-toan.js" && /^toan11-ck1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại: " + hinh.filter((q) => !hinhDaDoc.has(q.svg)).map((q) => q.q.slice(0, 40)).join(" | "));
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => new Set(hinh.filter((q) => re.test(q.svg)).map((q) => q.svg)).size;
  assert.ok(loai(/<title>Đường tròn lượng giác/) >= 1 && loai(/<title>Đồ thị của (một )?hàm số (lượng giác|y = a · cos x)/) >= 2 && loai(/<title>Đồ thị của hàm số y = f\(x\) trên lưới/) >= 3 && loai(/<title>Hình chóp/) >= 5
    && loai(/<title>Hình (lăng trụ|hộp)/) >= 3 && loai(/<title>Tứ diện/) >= 1 && loai(/<title>Bảng tần số ghép nhóm/) >= 6 && hinh.filter((q) => /<title>(Hình (chóp|lăng trụ|hộp)|Tứ diện)/.test(q.svg)).every((q) => /stroke-dasharray/.test(q.svg)),
    "thiếu loại hình: đường tròn lượng giác, đồ thị hàm số lượng giác, đồ thị nhiều khúc, hình chóp, lăng trụ, hộp, tứ diện (có nét khuất), bảng ghép nhóm"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước (cả ví dụ của sách) và với câu, hình cố ý viết sai ---------- */
{
  const t = (s, E, v) => assert.ok(Math.abs(bt(s)(E || {}) - v) < 1e-9 * Math.max(1, Math.abs(v)), "bộ đọc biểu thức: " + s);
  t("sin 4x cos x", { x: 0.3 }, Math.sin(1.2) * Math.cos(0.3)); t("cos²α − sin²α", { α: 0.7 }, Math.cos(1.4)); t("(−1)ⁿ(2n + 1)", { n: 3 }, -7); t("0,92ⁿ⁻¹", { n: 3 }, 0.8464); t("cos 60° + sin(π/6)", {}, 1);
  t("(√(x + 1) − 2)/(x − 3)", { x: 8 }, 0.2); t("√(4n² + an) − 2n", { n: 2, a: 5 }, Math.sqrt(26) - 4); t("|sin x|", { x: -1 }, Math.sin(1)); t("5π/3", {}, (5 * Math.PI) / 3); t("cot 2x", { x: 0.4 }, 1 / Math.tan(0.8));
  assert.ok(hamLe(f1("x cos x")) && !hamLe(f1("x + 1")) && hamChan(f1("cos 3x")) && !hamChan(f1("sin x")) && chuKiNN(f1("sin(2x)"), Math.PI) && !chuKiNN(f1("sin(2x)"), 2 * Math.PI) && !chuKiNN(f1("sin(2x)"), 2));
  assert.equal(nghiemPT("sin x = 1/2", 0, 2 * Math.PI).length, 2); assert.equal(nghiemPT("cos x = 1", -0.1, 2 * Math.PI + 0.1).length, 2); assert.equal(nghiemPT("sin x = 3/2", -9, 9).length, 0);
  assert.ok(cungNghiem(nghiemPT("tan x = 1", -10, 10), hoNghiem("x = π/4 + kπ (k ∈ ℤ)", -10, 10)) && !cungNghiem(nghiemPT("sin x = 1", -10, 10), hoNghiem("x = π/2 + kπ (k ∈ ℤ)", -10, 10)));
  assert.ok(laCSC([5, 2, -1]) && !laCSC([1, 2, 4]) && laCSN([3, -6, 12]) && !laCSN([1, 2, 3]) && nNhoNhat((k) => k * k > 50) === 8);
  // số đặc trưng của mẫu số liệu ghép nhóm: bảng đối xứng (trung bình = trung vị = mốt) và bảng tính tay
  const BA = (r) => r.map(([a, b, m]) => ({ a: F(a), b: F(b), m })), B1 = BA([[0, 10, 3], [10, 20, 8], [20, 30, 3]]), B2 = BA([[0, 4, 2], [4, 8, 6], [8, 12, 3]]);
  assert.ok(eq(tbNhom(B1), F(15)) && eq(tuPV(B1, 2), F(15)) && eq(motNhom(B1), F(15)) && eq(tbNhom(B2), F(70, 11)) && eq(tuPV(B2, 2), F(19, 3)) && eq(motNhom(B2), F(44, 7)));
  assert.throws(() => nhomQ(BA([[0, 1, 5], [1, 2, 5]]), 2), /đúng bằng tần số tích luỹ/); assert.throws(() => motNhom(BA([[0, 1, 5], [1, 3, 2]])), /độ dài bằng nhau/);
  // giới hạn, tính liên tục
  const g = (s, a) => ghTai(f1(s), a);
  assert.ok(g("(x² − 1)/(x − 1)", 1) === 2 && g("1/(x − 1)", 1) === null && ghPhai(f1("1/(x − 1)"), 1) === Infinity && ghTrai(f1("1/(x − 1)"), 1) === -Infinity && g("1/(x − 1)²", 1) === Infinity && ghVC(f1("(2x − 1)/(x + 3)"), 1) === 2 && ghVC(f1("√(x² + 1)/x"), -1) === -1);
  assert.ok(ghDay(soHang("(−1/2)ⁿ")) === 0 && ghDay(soHang("(−1)ⁿ")) === null && ghDay(soHang("n² − 3n")) === Infinity && Math.abs(ghDay(soHang("√(n² + 2n) − n")) - 1) < 1e-7 && ghDay(soHang("(3 − n)/(2n + 1)")) === -0.5);
  { const f = hamKhuc("Cho hàm số f(x) = x² khi x < 2, f(x) = 6 − x khi x ≥ 2."), h = hamKhuc("f(x) = x khi x ≠ 1 và f(x) = 3 khi 1 ≤ x ≤ 1."); assert.ok(lienTucTai(f, 2) && lienTucKhoang(f, -5, 5) && !lienTucTai(h, 1) && ghTai(h, 1) === 1 && !lienTucKhoang(f1("1/x"), -1, 1) && lienTucKhoang(f1("1/x"), 0, 5)); }
  assert.equal(giaiBN((a) => 3 * a - 6), 2); assert.ok(eq(phanSo(0.125), F(1, 8)) && eq(phanSo(-1 / 6), F(-1, 6))); assert.throws(() => phanSo(Math.SQRT2), /không phải số hữu tỉ/);
  // hình không gian: hai đường chéo của một mặt cắt nhau, hai cạnh đối của tứ diện chéo nhau
  const H1 = hinhHop[1]; assert.ok(vtDD(dt(H1, "AC"), dt(H1, "BD")) === "cắt" && vtDD(dt(H1, "AB′"), dt(H1, "DC′")) === "song song" && vtDD(dt(tuDien[0], "AB"), dt(tuDien[0], "CD")) === "chéo" && vtDM(dt(H1, "A′C′"), mp(H1, "(ABCD)")) === "song song" && vtMM(mp(H1, "(AB′D′)"), mp(H1, "(BC′D)")) === "song song");
  assert.throws(() => moi([1, 2], (x) => x), /khác nhau giữa các hình thử/);
  // bộ đọc hình bắt được hình vẽ sai
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const qT = tim("Điểm M trên đường tròn lượng giác"); assert.throws(() => docDuongTron(qT.svg.replace(">−1/2<", ">−1/3<"), "thử"), /khác hoành độ/);
  const qS = tim("có đồ thị như đường cong trong hình vẽ?"); assert.throws(() => docLuoi(qS.svg.replace(">π/2<", ">π/3<"), "thử", true), /không đứng đúng chỗ/); assert.ok(!khopDoThi(docLuoi(qS.svg, "thử", true), Math.sin, -Math.PI, 2 * Math.PI));
  const qG = tim("Hàm số y = f(x) có tập xác định là [−3; 4]"); assert.throws(() => docKhuc(qG.svg.replace(/(<circle [^>]*)fill="surface"/, '$1fill="acc"'), "thử"), /một chấm đặc, một chấm rỗng/);
  const qB = tim("quãng đường của 60 cuốc xe"); assert.throws(() => docBangNhom(qB.svg.replace(">[8; 12)<", ">[9; 12)<"), "thử"), /không nối nhau/); assert.throws(() => bangDe({ q: "của 61 cuốc xe", svg: qB.svg }, /của (\d+) cuốc xe/), /khác bảng/);
  const qH = tim("chéo nhau với đường thẳng AB"), dut = qH.svg.match(/<line [^>]*stroke-dasharray="5 4"\/>/)[0], K = [HOP1(), HOP8.f, HOP8.e, [], "thử"];
  assert.throws(() => kiemKG(qH.svg.replace(dut, dut.replace(' stroke-width="1.5" stroke-dasharray="5 4"', ' stroke-width="2"')), ...K), /bị khối che mà vẽ nét liền/); assert.throws(() => kiemKG(qH.svg.replace(dut, ""), ...K), /vẽ thiếu/);
  assert.throws(() => kiemKG(qH.svg.replace(/(<circle cx=")([\d.]+)/, (m, a, x) => a + (+x + 6)), ...K), /không khớp|không thuộc|nhãn/);
  const qV = tim("Hình vuông thứ nhất có cạnh 6 cm"); { let k = 0; assert.throws(() => docVuong(qV.svg.replace(/points="([\d.]+)/g, (m, x) => (++k === 3 ? 'points="' + (+x + 8) : m)), "thử"), /không nối trung điểm/); }
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
// kì thi ck1-l11 gắn đủ ba mã, phạm vi ghi từng môn (Toán: Bài 1–17, trọng tâm Bài 10–17)
{ const ev = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l11"); assert.ok(ev, "thiếu kì thi ck1-l11");
  DE.concat(POOL).forEach((id) => assert.ok(ev.banks.includes(id), "ck1-l11 chưa gắn " + id));
  assert.ok(ev.scope.startsWith("Toán: Bài 1–17, trọng tâm Bài 10–17. "), "phạm vi Toán của ck1-l11"); }
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chín chủ đề theo tên bài của Toán 11 tập một (Bài 1–2; 3–4; 5–7; 8–9; 10; 11–12; 13–14; 15–16; 17)
const CHUONG_I_III = ["Giá trị lượng giác của góc lượng giác. Công thức lượng giác", "Hàm số lượng giác. Phương trình lượng giác cơ bản", "Dãy số. Cấp số cộng và cấp số nhân", "Mẫu số liệu ghép nhóm. Các số đặc trưng đo xu thế trung tâm"];
const CHUONG_IV_V = ["Đường thẳng và mặt phẳng trong không gian", "Hai đường thẳng song song. Đường thẳng và mặt phẳng song song", "Hai mặt phẳng song song. Phép chiếu song song", "Giới hạn của dãy số. Giới hạn của hàm số", "Hàm số liên tục"];
assert.deepEqual(CHU_DE, CHUONG_I_III.concat(CHUONG_IV_V), "chín chủ đề theo thứ tự bài của sách");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHUONG_I_III), nhomCD(CHUONG_IV_V)], [10, 15], "Chương I–III 10 câu, Chương IV–V 15 câu");
DE.concat(POOL).forEach((id) => { const nt = bank(id).note; assert.ok(nt.includes("Bài 1–17") && nt.includes("Bài 10–17") && nt.includes("không kiểm tra Chương I") && nt.includes("chỉ kiểm tra đến Bài 16") && nt.includes("xem đề cương"), id + ": lời dặn ghi phạm vi, trọng tâm, cách bỏ qua phần không kiểm tra");
  assert.ok(!/ma trận|cấu trúc đề|Có lời giải|chủ đề ghi theo|\d+ câu/i.test(nt), id + ": lời dặn không ghi số câu, ma trận, chữ dặn người làm đề (X86)"); });
CHU_DE.forEach((t) => assert.ok(("chu-de:11:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận; câu riêng chỉ ở ô có rút, mỗi ô ít nhất bằng số câu ô đó rút
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà có câu`); return; }
  assert.ok(mine.filter((q) => q.topic === t && q.lv === i + 1).length >= k && have.length >= 3 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= 2 * k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// học kì I chưa có ở kho nào khác của khối 11: chủ đề nào cũng đủ 10 câu chấm tự động ngay trong kho này
const tuDong = (t) => pool.questions.filter((q) => q.topic === t && q.type !== "essay").length;
CHU_DE.forEach((t) => assert.ok(tuDong(t) >= 10, "chủ đề “" + t + "” chỉ có " + tuDong(t) + " câu chấm tự động trong kho cuối kì I"));
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length <= 2 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, "kho: 1–2 câu tự luận");
assert.ok(dem((q) => q.type === "num") >= 25, "kho: ít nhất 25 câu trả lời bằng số");
pool.pool.from.forEach((id) => { const qs = bank(id).questions; assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length === 1, id + ": cần đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận"); });
// đúng/sai 4 ý: ít nhất 6 câu trong kho, kiểu Đ/S không lặp (Rút ra N9-ck1-khtn)
{ const tf4 = pool.questions.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, "đúng/sai 4 ý: ít nhất 6 câu trong kho");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; });
  assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu)); }
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại, cả hai loại cộng lại không ít hơn một phần sáu
{ const mc = pool.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const nhat = mc.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mc.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(nhat <= mc.length / 3 && ngan <= mc.length / 3, "đáp án đúng là lựa chọn dài nhất (" + nhat + ") hay ngắn nhất (" + ngan + ") ở quá một phần ba số câu nhiều lựa chọn");
  assert.ok(nhat + ngan >= mc.length / 6, "đáp án đúng là lựa chọn dài nhất (" + nhat + ") hay ngắn nhất (" + ngan + ") ở dưới một phần sáu số câu nhiều lựa chọn"); }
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
CHU_DE.forEach((t) => { const tb_ = Quiz.topicBank(BANKS.filter((b) => b.grade === 11 && b.subject === "Toán"), t, { grade: 11, subject: "Toán" }); assert.ok(tb_ && tb_.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/11-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng; đáp án không trùng
   đáp án câu cùng chủ đề (đề “Ôn chủ đề” rút chung) ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "11-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
{ const kq = (q) => (q.type === "mc" ? "mc:" + gocChu(q.o[0].replace(/−/g, "am")) : q.type === "num" ? "num:" + toNum(typeof q.ans === "number" ? q.ans : fr(q.ans)) + (q.unit || "") : null);
  CHU_DE.forEach((t) => { const ds = pool.questions.filter((q) => q.topic === t && kq(q)).map((q) => kq(q)), lap = ds.filter((k, i) => ds.indexOf(k) !== i); assert.deepEqual(lap, [], "đáp án trùng câu cùng chủ đề “" + t + "”"); }); }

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
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿ]|\\s*[·+−:](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan11-ck1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them_ = []) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const dua = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+(?:\/\d+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*(?:,\d+)?/g) || []).forEach((x) => (/,/.test(x) ? kq.push(x) : so_.push(val(x))));
    else if (q.type === "num") dua(typeof q.ans === "number" ? fmtSo(q.ans) : q.ans); else if (q.type === "mc") dua(q.o[0]);
    qs.concat(them_).forEach((p) => {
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
if (process.env.DO_LO) console.log("Đáp án là số có ở vị trí kết quả câu khác:\n" + loDA.join("\n") + "\nĐáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// chuỗi 3 từ chung của môn khi tests/soat-nhap.js dò lộ đáp án
const CUM_CHUNG = ["theo giao tuyến", "trọng tâm của", "tâm của tam", "của tam giác"];
// đã xem (Phiên N11-ck1-toan)
const DA_XEM = [
  // tên mặt phẳng, đường thẳng, số đo có mặt ở hình khác, câu khác chỉ vì cùng cách đặt tên: (SBD), (SCD) trong danh sách mặt phẳng chứa ba đỉnh
  // của hình chóp, NN′ ∥ CC′, “x = 1” là vế của phương trình hay lựa chọn sai, 2π/3 là lựa chọn sai hay chu kì; ý (AB′C′) ∥ (A′BC) là ý sai của câu
  // đúng/sai, không nói (AB′C′) song song với BC; “hình thang” là đáy cho sẵn
  "de2#17 lộ đáp án own#31: (AB′C′)", "own#34 lộ đáp án own#32: hình thang", "own#35 lộ đáp án own#32: hình thang",
  "de1#15 lộ đáp án own#32: hình thang", "de1#16 lộ đáp án own#32: hình thang", "own#39 lộ đáp án de1#13: CC′", "own#9 lộ đáp án de1#23: x = 1",
  "own#16 lộ đáp án de1#23: x = 1", "de1#1 lộ đáp án de2#1: 2π/3", "de1#4 lộ đáp án de2#1: 2π/3", "de2#4 lộ đáp án de2#1: 2π/3",
  "own#30 lộ đáp án de2#11: (SBD)", "de2#12 lộ đáp án de2#11: (SBD)", "de2#13 lộ đáp án de2#11: (SBD)", "own#30 lộ đáp án de2#13: (SCD)",
  "own#32 lộ đáp án de2#13: (SCD)", "de2#11 lộ đáp án de2#13: (SCD)", "de2#14 lộ đáp án de2#13: (SCD)",
  // dòng của tests/soat-nhap.js (cả số dưới 10, chuỗi 3 kí hiệu của đáp án): số cho sẵn hay số trong phép tính của lời giải, tên đường
  // thẳng, mặt phẳng, điểm (CD, AD, C, (SBD), (SCD)) ở hình khác, mảnh biểu thức (π/3, 3/4, y = sin…, cos α >), giới hạn −∞ của hàm số
  // khác, chữ chung (hình thang); đã xem tay, không lộ
  "ck1-de1#7 → ck1-de1#11: 6", "ck1-de1#21 → ck1-de1#11: 6", "ck1-de1#24 → ck1-de1#11: 6", "ck1-de1#16 → ck1-de1#14: cd",
  "ck1-de1#2 → ck1-de1#17: c", "ck1-de1#7 → ck1-de1#17: c", "ck1-de1#10 → ck1-de1#17: c", "ck1-de1#24 → ck1-de1#17: c", "ck1-de1#3 → ck1-de1#19: 2",
  "ck1-de1#4 → ck1-de1#19: 2", "ck1-de1#15 → ck1-de1#19: 2", "ck1-de1#18 → ck1-de1#19: 2", "ck1-de1#7 → ck1-de1#21: 6", "ck1-de1#11 → ck1-de1#21: 6",
  "ck1-de1#24 → ck1-de1#21: 6", "ck1-de2#4 → ck1-de2#1: 2π 3", "ck1-de2#7 → ck1-de2#5: 6", "ck1-de2#10 → ck1-de2#5: 6",
  "ck1-de2#12 → ck1-de2#11: sbd", "ck1-de2#13 → ck1-de2#11: sbd", "ck1-de2#11 → ck1-de2#13: scd", "ck1-de2#14 → ck1-de2#13: scd",
  "ck1-de2#25 → ck1-de2#15: 8", "ck1-de2#2 → ck1-de2#19: = 3 4", "ck1-de2#2 → ck1-de2#20: 3", "ck1-de2#22 → ck1-de2#20: 3",
  "ck1-de2#1 → ck1-de2#24: 1 2", "ck1-de2#5 → ck1-de2#24: 1 2", "ck1-de2#6 → ck1-de2#24: 1 2", "ck1-ngau-nhien#8 → ck1-ngau-nhien#7: y = sin",
  "ck1-ngau-nhien#13 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#15 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#16 → ck1-ngau-nhien#11: 5",
  "ck1-ngau-nhien#17 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#20 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#37 → ck1-ngau-nhien#11: 5",
  "ck1-ngau-nhien#41 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#50 → ck1-ngau-nhien#11: 5", "ck1-ngau-nhien#15 → ck1-ngau-nhien#12: 7",
  "ck1-ngau-nhien#30 → ck1-ngau-nhien#12: 7", "ck1-ngau-nhien#35 → ck1-ngau-nhien#12: 7", "ck1-ngau-nhien#50 → ck1-ngau-nhien#12: 7",
  "ck1-ngau-nhien#29 → ck1-ngau-nhien#17: 8", "ck1-ngau-nhien#37 → ck1-ngau-nhien#17: 8", "ck1-ngau-nhien#39 → ck1-ngau-nhien#17: 8",
  "ck1-ngau-nhien#38 → ck1-ngau-nhien#25: ad", "ck1-ngau-nhien#35 → ck1-ngau-nhien#29: 9", "ck1-ngau-nhien#50 → ck1-ngau-nhien#29: 9",
  "ck1-ngau-nhien#15 → ck1-ngau-nhien#30: 7", "ck1-ngau-nhien#35 → ck1-ngau-nhien#30: 7", "ck1-ngau-nhien#50 → ck1-ngau-nhien#30: 7",
  "ck1-ngau-nhien#34 → ck1-ngau-nhien#32: hình thang", "ck1-ngau-nhien#35 → ck1-ngau-nhien#32: hình thang",
  "ck1-ngau-nhien#9 → ck1-ngau-nhien#36: 0", "ck1-ngau-nhien#46 → ck1-ngau-nhien#36: 0", "ck1-ngau-nhien#48 → ck1-ngau-nhien#36: 0",
  "ck1-ngau-nhien#49 → ck1-ngau-nhien#36: 0", "ck1-ngau-nhien#46 → ck1-ngau-nhien#41: −∞", "ck1-ngau-nhien#7 → ck1-ngau-nhien#49: 3",
  "ck1-ngau-nhien#11 → ck1-ngau-nhien#49: 3", "ck1-ngau-nhien#18 → ck1-ngau-nhien#49: 3", "ck1-ngau-nhien#34 → ck1-ngau-nhien#49: 3",
  "ck1-ngau-nhien#37 → ck1-ngau-nhien#49: 3", "ck1-ngau-nhien#39 → ck1-ngau-nhien#49: 3", "ck1-ngau-nhien#47 → ck1-ngau-nhien#49: 3",
  "ck1-de2#4 → ck1-de1#4: = π 3", "ck1-de2#13 → ck1-de1#14: cd", "ck1-de2#14 → ck1-de1#14: cd", "ck1-de2#15 → ck1-de1#14: cd",
  "ck1-ngau-nhien#32 → ck1-de1#14: cd", "ck1-ngau-nhien#34 → ck1-de1#14: cd", "ck1-ngau-nhien#35 → ck1-de1#14: cd", "ck1-de2#17 → ck1-de1#17: c",
  "ck1-ngau-nhien#37 → ck1-de1#17: c", "ck1-ngau-nhien#38 → ck1-de1#17: c", "ck1-de2#20 → ck1-de1#19: 2", "ck1-ngau-nhien#45 → ck1-de1#21: 6",
  "ck1-de1#1 → ck1-de2#1: 2π 3", "ck1-ngau-nhien#30 → ck1-de2#11: sbd", "ck1-ngau-nhien#32 → ck1-de2#13: scd", "ck1-de1#25 → ck1-de2#24: 1 2",
  "ck1-de1#2 → ck1-ngau-nhien#2: cos α >", "ck1-de2#3 → ck1-ngau-nhien#7: y = sin", "ck1-de1#4 → ck1-ngau-nhien#10: x = 2π",
  "ck1-de2#5 → ck1-ngau-nhien#12: 7", "ck1-de1#8 → ck1-ngau-nhien#17: 8", "ck1-de1#12 → ck1-ngau-nhien#25: ad", "ck1-de2#19 → ck1-ngau-nhien#41: −∞",
  "ck1-de2#21 → ck1-ngau-nhien#41: −∞", "ck1-de1#23 → ck1-ngau-nhien#49: 3", "ck1-de1#24 → ck1-ngau-nhien#49: 3",
  "ck1-de1#25 → ck1-ngau-nhien#49: 3",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Một hình chóp có đáy là ngũ giác"), xem = tim("Cấp số cộng (uₙ) có u₃ = 7 và u₈ = 27"), xem2 = tim("Cho cos α = 3/4"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([xem, gia(khac, "Tổng của các số bằng 252.")]), [252]); assert.deepEqual(thuLo([xem, gia(khac, "Có 252 cách.")]), []);
  assert.deepEqual(thuLo([xem2, gia(khac, "Kết quả là 1/8.")]), ["1/8"]); assert.deepEqual(thuLo([xem2, gia(khac, "Ta có 1/8 · 4 = 1/2.")]), []); }

/* ---------- so chuỗi từ (như tests/toan10-ck1.js): bỏ dấu, gộp nguyên âm, bỏ cụm chung của môn ---------- */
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
  "mẫu số liệu ghép nhóm", "các số đặc trưng đo xu thế trung tâm", "đường thẳng và mặt phẳng trong không gian", "hai đường thẳng song song", "đường thẳng và mặt phẳng song song", "hai mặt phẳng song song", "phép chiếu song song",
  "giới hạn của dãy số", "giới hạn của hàm số", "hàm số liên tục", "quan hệ song song trong không gian",
  "mỗi ý sau đúng hay sai", "trình bày lời giải", "khẳng định nào sau đây đúng", "nào sau đây", "nào dưới đây", "làm tròn đến hàng đơn vị", "viết kết quả dưới dạng phân số",
  // tên gọi, thuật ngữ, cách hỏi chung của Chương I–III (như sách)
  "đường tròn lượng giác", "góc lượng giác", "đồ thị của hàm số", "tập xác định", "tập giá trị của hàm số", "tuần hoàn với chu kì", "hàm số chẵn", "hàm số lẻ", "nghịch biến trên khoảng", "có bao nhiêu nghiệm thuộc khoảng",
  "nghiệm của phương trình", "số hạng đầu", "số hạng tổng quát", "của cấp số cộng", "của cấp số nhân", "công sai", "công bội", "lập thành một cấp số cộng", "lập thành cấp số nhân", "cấp số nhân lùi vô hạn", "tính tổng của",
  "bảng tần số ghép nhóm", "giá trị đại diện của nhóm", "nhóm có tần số lớn nhất", "mốt của mẫu số liệu", "trung vị của mẫu số liệu", "tứ phân vị thứ ba", "của mẫu số liệu ghép nhóm này", "của mẫu số liệu", "có độ dài bằng nhau",
  // tên gọi, thuật ngữ, cách hỏi chung của Chương IV, V
  "cho hình chóp s abcd có đáy abcd là hình bình hành", "hình chóp s abcd có đáy abcd là", "hình chóp s abcd có", "hình chóp s abcd", "hình chóp s abc", "hình hộp abcd a b c d", "hình lăng trụ abc a b c", "hình lăng trụ abcd a b c d",
  "cho tứ diện abcd", "lần lượt là trung điểm của", "là trung điểm của", "là trọng tâm của tam giác", "trọng tâm của tam giác", "giao tuyến của hai mặt phẳng", "là giao điểm của", "song song với mặt phẳng", "song song với đường thẳng",
  "hình thang với hai đáy ab và cd", "đường thẳng nằm trong mặt phẳng", "chéo nhau", "song song với nhau", "cắt nhau theo", "đi qua hai điểm", "điểm chung", "đường trung bình của tam giác", "là hình bình hành",
  "có giới hạn bằng", "có đồ thị như hình vẽ", "liên tục tại điểm", "liên tục trên khoảng", "liên tục trên đoạn", "gián đoạn tại điểm", "tìm a để hàm số liên tục", "hàm số liên tục tại", "cả tử và mẫu", "chia cả tử và mẫu cho",
  "nhân cả tử và mẫu với", "có ít nhất một nghiệm thuộc khoảng", "phương trình f x 0 có", "nên phương trình có ít nhất một nghiệm", "định lí thalès trong không gian", "khi và chỉ khi", "cắt nhau tại", "có bao nhiêu số nguyên m"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Biểu thức của hàm số, dãy
   số, phương trình lượng giác trong đề bài không là của ví dụ, bài tập trong sách Toán 11 (dò trong chữ OCR đã bỏ khoảng trắng; chữ nhỏ
   trên dòng khớp một kí tự bất kì hoặc không có; phân thức có tử và mẫu từ 4 kí tự: tử và mẫu cách nhau không quá 25 kí tự). Tần số của bảng ghép nhóm (4 số
   liền nhau) không có trong sách. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-11-tap-1/.test(f)), "OnUp-Book có Toán 11 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  const goc = SACH.filter((f) => /toan-11/.test(f)).map((f) => fs.readFileSync(f, "utf8")), toan = goc.map((s) => s.replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|"), soSach = goc.map((s) => " " + (s.match(/\d+(?:,\d+)?/g) || []).join(" ") + " ").join("|");
  const NHO = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ˣⁿ₀₁₂₃₄₅₆₇₈₉", mau = (e) => [...e.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/^\((.*)\)$/, "$1")].map((c) => (NHO.includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join("");
  const coSach = (e) => { const p = /^(\(.+\)|[^()/]+)\/(\(.+\)|[^()/]+)$/.exec(e.replace(/\s+/g, "")); return new RegExp(p && p[1].length >= 4 && p[2].length >= 4 ? mau(p[1]) + ".{0,25}?" + mau(p[2]) : mau(e)).test(toan); };
  const hamSach = new Set(), rut = (s) => [...s.matchAll(/(?:y|f\(x\)|[A-Z]\([xt]\)|uₙ|P) = ([^;:?=]+?)(?=[;:?=]|[.,](?:\s|$)| trên| có| với| và| khi| bằng| thuộc| \(|$)/g)].map((m) => m[1]).concat([...s.matchAll(/hương trình ([^.,;:?]+? = [^.,;:?]+?)(?= có| là|\?|\.)/g)].map((m) => m[1]));
  pool.questions.forEach((q) => rut(q.q).concat((q.o || []).flatMap(rut)).forEach((e) => { if (/[a-zα]/.test(e) && !/\p{L}{2,}/u.test(e.replace(/sin|cos|tan|cot|kπ|k2π/g, " ")) && e.replace(/[\s()]/g, "").length >= 6 && coSach(e.trim())) hamSach.add(ten.get(q.q) + ": " + e.trim()); }));
  if (process.env.DO_SACH) console.log("Biểu thức đã dò: " + [...new Set(pool.questions.flatMap((q) => rut(q.q).concat((q.o || []).flatMap(rut))))].join(" | "));
  assert.deepEqual([...hamSach], [], "biểu thức, phương trình trùng của ví dụ, bài tập trong sách Toán 11");
  assert.ok(coSach("(x² − 3x + 2)/(x − 2)") || coSach("(x² − 4)/(x − 2)"), "bộ dò phân thức tìm được phân thức có trong sách");
  hinh.filter((q) => /<title>Bảng tần số/.test(q.svg)).forEach((q) => { const m = docBangNhom(q.svg).B.map((g_) => g_.m); for (let i = 0; i + 4 <= m.length; i++) assert.ok(!soSach.includes(" " + m.slice(i, i + 4).join(" ") + " "), ten.get(q.q) + ": bốn tần số liền nhau như bảng trong sách: " + m.slice(i, i + 4)); });
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng đề
   bài câu của 9-toan.js, 10-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 11) và của các kho Toán 11 khác; đề bài hai câu trong
   kho không có chuỗi 6 từ nào trùng nhau (Rút ra N10-gk2-van: mỗi câu một cách hỏi) ---------- */
{
  const ngoai = (b) => !(b.file === "11-toan.js" && /^toan11-ck1-/.test(b.id));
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
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + new Set(hinh.map((q) => q.svg)).size + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + nhomCD(CHUONG_I_III) + " câu Chương I–III, " + nhomCD(CHUONG_IV_V) + " câu Chương IV–V); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
