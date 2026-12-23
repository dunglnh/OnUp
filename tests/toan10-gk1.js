// Tính lại đáp án ngân hàng Toán 10 giữa kì I (data/banks/10-toan.js): hai đề cố định toan10-gk1-de1, toan10-gk1-de2 và các câu riêng
// của đề ngẫu nhiên toan10-gk1-ngau-nhien (Phiên N10-gk1-toan; Toán 10 tập một, Bài 1–6, Chương I–III). Bộ đọc số hữu tỉ, biểu thức số,
// tập hợp, bất phương trình, miền nghiệm trong hình, phần so sách, so kho, dò lộ đáp án chép từ tests/toan10-ck1.js; phần so với kho cuối
// kì I cùng chủ đề theo tests/toan9-gk1.js. Mỗi câu khớp đúng một mục kiểm tra (theo chữ has trong đề bài), mục đó đọc số liệu trong đề
// (hay trong hình) rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả), đúng/sai 4 ý a (từng ý tính lại), trả lời bằng số ans;
// tự luận: các bước trong thang chấm, đáp án gợi ý.
// Tính lại bằng code: câu là mệnh đề hay không (bảng), mệnh đề phủ định (thử trên mọi đội bóng nhỏ, đổi lượng từ và dấu so sánh), mệnh đề
// đảo, điều kiện cần, đủ (thử trên các cặp số), mệnh đề kéo theo (thử số, phản ví dụ); phép toán trên tập hợp (tập liệt kê và hợp các
// khoảng, so tại mọi mút), số tập con, bài toán đếm; bất phương trình, hệ bất phương trình bậc nhất hai ẩn (thay cặp số, đỉnh, diện tích
// miền nghiệm, giá trị lớn nhất, nhỏ nhất của F tại các đỉnh, đếm nghiệm nguyên); biểu thức lượng giác (evLG), định lí côsin, sin, diện
// tích (Heron, 1/2 ab sin C, pr, abc/4R), R, r, đường cao. Đọc lại hình: biểu đồ Ven hai tập ghi phần tử, ba tập ghi số phần tử, trục số
// (phần gạch bỏ, ngoặc vuông, ngoặc tròn), miền không bị gạch, nửa đường tròn đơn vị, tam giác có số đo góc và cạnh vẽ đúng tỉ lệ.
// Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 3 chủ đề của Chương I–III (8 – 7 – 10 câu; hai đề cố định và câu riêng đều đúng ma trận; rút
// thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), chữ chủ đề như kho cuối kì I, câu tự luận chỉ ở ô Vận dụng (mỗi đề cố
// định một câu), đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không
// quá một phần ba, không ít hơn một phần sáu số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề, chữ trong hình vừa khung và không đè
// nhau, dò lộ đáp án giữa mọi cặp câu và với lời dặn, giữa câu cùng chủ đề của kho này và kho cuối kì I (đề “Ôn chủ đề” rút chung), đáp án
// không trùng câu cùng chủ đề của kho đó, đề bài không gần trùng câu của kho cuối kì I, 9-toan.js, 11-toan.js, 12-toan.js, các kho Toán 10
// khác, và nếu có ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng) và với câu của mọi kho khác.
// Chạy: node tests/toan10-gk1.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc, ở câu cùng chủ đề của kho cuối kì I;
// DO_SACH=1: in chuỗi 6 từ trùng chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan10-gk1-ngau-nhien";

/* ---------- số: hữu tỉ chính xác { n, d } (d > 0, tối giản); số thực (number) khi có căn không khai được (như tests/toan10-ck2.js) ---------- */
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
const isqrt = (n) => { if (n < 0) return null; const r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; };
const sqrt = (a) => { assert.ok(toNum(a) >= 0, "căn bậc hai của số âm"); if (isR(a)) { const p = isqrt(a.n), q = isqrt(a.d); if (p !== null && q !== null) return F(p, q); } return Math.sqrt(toNum(a)); };
const cmp = (a, b) => (isR(a) && isR(b) ? a.n * b.d - b.n * a.d : Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a))) ? 0 : toNum(a) - toNum(b));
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
const frVC = (s) => (s === "−∞" ? -Infinity : s === "+∞" ? Infinity : fr(s));
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// số thập phân viết kiểu Việt Nam ("−2,35", "2 695,5")
const fmtDec = (a, k) => {
  if (!isR(a)) { assert.ok(k !== undefined, "số thực cần ghi số chữ số"); a = F(Math.round(a * 10 ** k), 10 ** k); }
  let e = 0, d = a.d; while (d % 2 === 0) { d /= 2; e++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  if (k === undefined) assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  else if (d !== 1 || Math.max(e, e5) > k) a = F(Math.round((Math.abs(a.n) / a.d) * 10 ** k + 1e-9) * Math.sign(a.n), 10 ** k);
  const places = k === undefined ? Math.max(e, e5) : k;
  const s = String(Math.round(Math.abs(a.n) * (10 ** places / a.d))).padStart(places + 1, "0");
  return (a.n < 0 ? "−" : "") + thou(s.slice(0, s.length - places)) + (places ? "," + s.slice(s.length - places) : "");
};
// làm tròn x đến k chữ số sau dấu phẩy (chữ số bỏ đi ≥ 5 thì tăng; k âm: hàng chục, trăm…); số ở sát ranh giới làm tròn thì báo lỗi
const lamTron = (x, k) => {
  const p = 10 ** k, t = Math.abs(toNum(x)) * p;
  if (!isR(x)) assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-4, "số ở sát ranh giới làm tròn: " + toNum(x));
  return Math.sign(toNum(x)) * Math.floor(t + 0.5 + 1e-9) / p;
};
/* bộ đọc biểu thức số ("2√10", "−√3/2", "27√3/4", "5√2") */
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
const theo = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); return k && f(k); }); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng: " + JSON.stringify(q.o) + " (thoả: " + JSON.stringify(m) + ")"); return m[0]; };
// lựa chọn là số hay biểu thức số bằng v
const theoSo = (q, v) => theo(q, /^(.+)$/, (k) => { let x; try { x = ev(k[1]); } catch (e) { return false; } return gan(x, v); });
// lựa chọn thoả f (đọc cả lựa chọn)
const theoF = (q, f) => theo(q, /^(.+)$/, (k) => { try { return f(k[1]); } catch (e) { return false; } });
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return fr(m[1]); };
const soTrongDe = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1).map((s) => fr(s)); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
// đúng/sai 4 ý: đọc từng ý bằng hàm f (trả true/false); ý không đọc được thì báo lỗi
const yTF = (q, f) => q.o.map((s, i) => { const v = f(s, i); assert.ok(v === true || v === false, "không xét được ý “" + s + "”"); return v; });

/* ---------- Bài 1–2: mệnh đề, tập hợp ---------- */
// tập hữu hạn viết liệt kê "{−1; 0; 3}" hay "∅"
const tapLK = (s) => { s = String(s).trim(); if (s === "∅") return []; const m = /^\{(.*)\}$/.exec(s); assert.ok(m, "không phải tập liệt kê: " + s); return m[1].trim() ? m[1].split(";").map((t) => fr(t.trim())) : []; };
const cungTap = (a, b) => a.length === b.length && a.every((x) => b.some((y) => eq(x, y))) && b.every((y) => a.some((x) => eq(x, y)));
const giaoTap = (a, b) => a.filter((x) => b.some((y) => eq(x, y)));
const hopTap = (a, b) => a.concat(b.filter((y) => !a.some((x) => eq(x, y))));
const hieuTap = (a, b) => a.filter((x) => !b.some((y) => eq(x, y)));
const uoc = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0).map((d) => F(d));
// tập con của ℝ: hợp các khoảng, đoạn, nửa khoảng ("[−2; 5)", "(−∞; 3]", "ℝ", "∅", "{3}", nối bằng “∪”) → hàm thuộc và các mút
const tapR = (s) => {
  s = String(s).trim();
  if (s === "ℝ") return { thuoc: () => true, mut: [] };
  if (s === "∅") return { thuoc: () => false, mut: [] };
  const phan = s.split(" ∪ ").map((t) => {
    let m = /^\{(.+)\}$/.exec(t.trim());
    if (m) { const ds = tapLK(t.trim()); return { thuoc: (x) => ds.some((y) => eq(x, y)), mut: ds }; }
    m = /^([[(])(.+?); (.+?)([\])])$/.exec(t.trim());
    assert.ok(m, "không đọc được khoảng: " + t);
    const a = frVC(m[2]), b = frVC(m[3]), dongA = m[1] === "[", dongB = m[4] === "]";
    assert.ok(!(dongA && a === -Infinity) && !(dongB && b === Infinity), "ngoặc vuông ở vô cực: " + t);
    assert.ok(a === -Infinity || b === Infinity || cmp(a, b) < 0, "mút trái phải nhỏ hơn mút phải: " + t);
    const lon = (x, y) => (y === -Infinity ? true : y === Infinity ? false : cmp(x, y) > 0);
    const nho = (x, y) => (y === Infinity ? true : y === -Infinity ? false : cmp(x, y) < 0);
    return { thuoc: (x) => (lon(x, a) || (dongA && eq(x, a))) && (nho(x, b) || (dongB && eq(x, b))), mut: [a, b].filter((v) => v !== Infinity && v !== -Infinity) };
  });
  return { thuoc: (x) => phan.some((p) => p.thuoc(x)), mut: phan.flatMap((p) => p.mut) };
};
// hai tập con của ℝ (cho bằng hàm thuộc) bằng nhau: so tại mọi mút, giữa hai mút liền nhau và ngoài cùng
const diemThu = (mut) => { const m = mut.filter((x) => typeof x === "object").sort((a, b) => toNum(a) - toNum(b)), r = [];
  if (!m.length) return [F(0), F(-1000), F(1000)];
  r.push(sub(m[0], F(1)), add(m[m.length - 1], F(1)));
  m.forEach((x, i) => { r.push(x); if (i) r.push(div(add(x, m[i - 1]), F(2))); });
  return r; };
const bangNhauR = (f, g, mut) => diemThu(mut).every((x) => f(x) === g(x));

/* ---------- Bài 3–4: bất phương trình, hệ bất phương trình bậc nhất hai ẩn ---------- */
// biểu thức bậc nhất "3x − 2y + 4" → { x, y, c } (hệ số hữu tỉ)
const bieuThuc1 = (s) => {
  const t = String(s).replace(/\s+/g, "").replace(/[−–]/g, "-");
  assert.ok(t.length, "biểu thức trống");
  const r = { x: F(0), y: F(0), c: F(0) };
  const re = /([+-]?)(\d+(?:\/\d+)?(?:,\d+)?)?([xy])?/g; let m, i = 0;
  while (i < t.length) {
    re.lastIndex = i; m = re.exec(t); assert.ok(m && m.index === i && m[0].length, "không đọc được “" + s + "”");
    assert.ok(m[2] || m[3], "không đọc được “" + s + "”");
    let k = m[2] ? fr(m[2]) : F(1); if (m[1] === "-") k = neg(k);
    const v = m[3] || "c"; r[v] = add(r[v], k); i += m[0].length;
  }
  return r;
};
const OPS = { "≤": "<=", "≥": ">=", "<": "<", ">": ">" };
// bất phương trình "2x − 5y + 3 > 0", "x + 2y ≤ 8" → { a, b, c, op } với a·x + b·y + c op 0
const bpt = (s) => {
  const m = /^(.+?) ([≤≥<>]) (.+)$/.exec(String(s).trim()); assert.ok(m, "không phải bất phương trình: " + s);
  const L = bieuThuc1(m[1]), R = bieuThuc1(m[3]);
  return { a: sub(L.x, R.x), b: sub(L.y, R.y), c: sub(L.c, R.c), op: OPS[m[2]], src: s };
};
// hệ "{x ≥ 0; y ≥ 0; x + y ≤ 6}"
const he = (s) => { const m = /^\{(.+)\}$/.exec(String(s).trim()); assert.ok(m, "không phải hệ: " + s); return m[1].split(";").map((t) => bpt(t.trim())); };
const giaTri = (h, P) => add(add(mul(h.a, P[0]), mul(h.b, P[1])), h.c);
const thoaMan = (h, P) => { const v = toNum(giaTri(h, P)), c = isR(giaTri(h, P)) ? cmp(giaTri(h, P), F(0)) : v; return h.op === "<" ? c < 0 : h.op === "<=" ? c <= 0 : h.op === ">" ? c > 0 : c >= 0; };
const thoaHe = (H, P) => H.every((h) => thoaMan(h, P));
const diemXY = (s) => { const m = /^\((.+); (.+)\)$/.exec(String(s).trim()); assert.ok(m, "không phải cặp số: " + s); return [fr(m[1]), fr(m[2])]; };
// bậc nhất hai ẩn: dạng ax + by + c op 0 với a, b không đồng thời bằng 0 (đọc được bằng bpt, không có x², xy, 1/y)
const laBPTBacNhatHaiAn = (s) => { if (/[²³]|xy|yx|\/[xy]|[xy]\//.test(s)) return false; try { const h = bpt(s); return !(h.a.n === 0 && h.b.n === 0); } catch (e) { return false; } };
// đỉnh của miền nghiệm (đa giác lồi) của hệ, xếp theo chiều quay; null nếu miền không bị chặn hay rỗng
const dinhMien = (H) => {
  const P = [];
  H.forEach((h, i) => H.slice(i + 1).forEach((k) => { const D = sub(mul(h.a, k.b), mul(h.b, k.a)); if (D.n === 0) return;
    const x = div(sub(mul(h.b, k.c), mul(h.c, k.b)), D), y = div(sub(mul(h.c, k.a), mul(h.a, k.c)), D);
    if (H.every((g) => cmp(giaTri(g, [x, y]), F(0)) === 0 || thoaMan(Object.assign({}, g, { op: g.op[0] === "<" ? "<=" : ">=" }), [x, y])) && !P.some((p) => eq(p[0], x) && eq(p[1], y))) P.push([x, y]); }));
  if (!P.length) return [];
  const cx = P.reduce((s, p) => s + toNum(p[0]), 0) / P.length, cy = P.reduce((s, p) => s + toNum(p[1]), 0) / P.length;
  return P.sort((p, q) => Math.atan2(toNum(p[1]) - cy, toNum(p[0]) - cx) - Math.atan2(toNum(q[1]) - cy, toNum(q[0]) - cx));
};
// miền nghiệm bị chặn: mọi điểm xa thì không thoả
const biChan = (H) => [[1e4, 0], [0, 1e4], [-1e4, 0], [0, -1e4], [1e4, 1e4], [-1e4, 1e4], [1e4, -1e4], [-1e4, -1e4]].every((p) => !thoaHe(H, p.map((v) => F(v))));
const dienTichDG = (P) => { let s = F(0); P.forEach((p, i) => { const q = P[(i + 1) % P.length]; s = add(s, sub(mul(p[0], q[1]), mul(q[0], p[1]))); }); return s.n < 0 ? neg(div(s, F(2))) : div(s, F(2)); };
// giá trị lớn nhất (s = 1), nhỏ nhất (s = −1) của F = p·x + q·y trên miền đa giác: tại một đỉnh
const cucTriF = (H, p, q, s) => { assert.ok(biChan(H), "miền nghiệm không bị chặn"); const D = dinhMien(H); assert.ok(D.length >= 3, "miền nghiệm không phải đa giác");
  return D.map((P) => ({ P, v: add(mul(p, P[0]), mul(q, P[1])) })).reduce((a, b) => (cmp(b.v, a.v) * s > 0 ? b : a)); };

/* ---------- Bài 5–6: giá trị lượng giác, hệ thức lượng trong tam giác ---------- */
const RAD = Math.PI / 180;
const LG = { sin: (d) => Math.sin(d * RAD), cos: (d) => Math.cos(d * RAD), tan: (d) => Math.tan(d * RAD), cot: (d) => Math.cos(d * RAD) / Math.sin(d * RAD) };
// "sin 150°", "cos 120°" → số thực
const giaTriLG = (s) => { const m = /^(sin|cos|tan|cot) (\d+)°$/.exec(String(s).trim()); assert.ok(m, "không đọc được " + s); const d = +m[2]; assert.ok(d >= 0 && d <= 180); if (m[1] === "tan") assert.ok(d !== 90); if (m[1] === "cot") assert.ok(d !== 0 && d !== 180); return LG[m[1]](d); };
// tam giác biết ba cạnh a = BC, b = CA, c = AB: góc (độ), diện tích (Heron), R, r
const tamGiac3 = (a, b, c) => { a = toNum(a); b = toNum(b); c = toNum(c); assert.ok(a + b > c && b + c > a && c + a > b, "ba cạnh không tạo thành tam giác");
  const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD, B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / RAD, C = 180 - A - B;
  const p = (a + b + c) / 2, S = Math.sqrt(p * (p - a) * (p - b) * (p - c));
  return { a, b, c, A, B, C, S, p, R: (a * b * c) / (4 * S), r: S / p }; };
// cạnh đối diện góc xen giữa hai cạnh (định lí côsin)
const canhCos = (b, c, gocA) => Math.sqrt(toNum(b) ** 2 + toNum(c) ** 2 - 2 * toNum(b) * toNum(c) * Math.cos(toNum(gocA) * RAD));
const goc0 = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? F(Math.round(x)) : x);
/* bộ đọc biểu thức lượng giác, trả số thực: "10 · sin 62°/sin 35°", "4² + 7² − 2 · 4 · 7 · cos 50°", "2 sin² 70° + tan 35°", "−√3/3" */
const evLG = (src) => {
  const s = String(src).replace(/[−–]/g, "-"), toks = []; let i = 0;
  while (i < s.length) {
    const rest = s.slice(i); let m;
    if (/^\s/.test(rest)) { i++; continue; }
    if ((m = /^(sin|cos|tan|cot)(²)? (\d+)°/.exec(rest))) { const v = giaTriLG(m[1] + " " + m[3] + "°"); toks.push({ t: "n", v: m[2] ? v * v : v }); i += m[0].length; continue; }
    if ((m = /^(\d+(?:,\d+)?)(²)?/.exec(rest))) { const v = toNum(fr(m[1])); toks.push({ t: "n", v: m[2] ? v * v : v }); i += m[0].length; continue; }
    if ("+-·/()√".includes(s[i])) { toks.push({ t: s[i] }); i++; continue; }
    throw new Error("kí tự lạ “" + s[i] + "” trong " + src);
  }
  let p = 0; const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v; if (t.t === "√") return Math.sqrt(atom()); if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")"); return v; } throw new Error("không hiểu " + src); };
  const unary = () => { if (peek() && peek().t === "-") { next(); return -unary(); } return atom(); };
  const term = () => { let v = unary(); for (;;) { const t = peek(); if (t && (t.t === "·" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? v * w : v / w; } else if (t && (t.t === "n" || t.t === "√" || t.t === "(")) v *= atom(); else return v; } };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? v + w : v - w; } return v; };
  const v = expr(); assert.equal(p, toks.length, "thừa kí tự trong " + src); return v;
};
// lựa chọn là biểu thức lượng giác (sau chữ "tên = " nếu có) bằng v
const theoLG = (q, v, ten_ = "") => theo(q, /^(.+)$/, (k) => { assert.ok(k[1].startsWith(ten_), "lựa chọn thiếu “" + ten_ + "”"); return gan(evLG(k[1].slice(ten_.length)), v); });
const gocA = (a, b, c) => Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD; // góc đối diện cạnh a

/* ---------- hình: phần tử SVG (như tests/toan10-ck2.js) ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill || "", stroke: a.stroke || "" }; });
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const polygons = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), fill: a.fill || "", stroke: a.stroke || "" }; });
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { p: pts2(a.points), stroke: a.stroke || "" }; });
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "" }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), b: a["font-weight"] === "700", it: a["font-style"] === "italic", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans; chữ đậm rộng hơn)
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0]; return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const khoangDoan = (p, a, b) => { const v = subv(b, a), w = subv(p, a), L2 = v[0] ** 2 + v[1] ** 2, t = L2 ? Math.max(0, Math.min(1, (v[0] * w[0] + v[1] * w[1]) / L2)) : 0; return dist(p, [a[0] + t * v[0], a[1] + t * v[1]]); };
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};

/* ---------- lưới ô vuông có hai trục ----------
   Đường lưới: line stroke="line" rộng 1; trục: line rộng 1,5 không ghi stroke. Số trên trục hoành đứng dưới (hay trên) trục, số trên trục
   tung đứng bên trái (hay phải) trục; bờ của miền nghiệm đi qua chỗ đó thì số được dịch dọc theo trục, nhưng vẫn phải gần đúng vạch của
   mình nhất (lệch không quá 11,5 px, dưới nửa ô) và cách mọi bờ ít nhất 2 px. Trả về hàm đổi toạ độ vẽ sang toạ độ toán học (đơn vị: ô). */
const docLuoi = (svg, ten) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1);
  const gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const gy = [...new Set(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b);
  assert.ok(gx.length >= 3 && gy.length >= 3, ten + ": thiếu lưới ô vuông");
  const u = gx[1] - gx[0];
  gx.forEach((x, i) => i && assert.ok(Math.abs(x - gx[i - 1] - u) < 0.15, ten + ": lưới không đều"));
  gy.forEach((y, i) => i && assert.ok(Math.abs(y - gy[i - 1] - u) < 0.15, ten + ": lưới không phải ô vuông"));
  const truc = L.filter((l) => l.w === 1.5 && !l.dash && !l.stroke), ngang = truc.filter((l) => l.a[1] === l.b[1]), doc_ = truc.filter((l) => l.a[0] === l.b[0]);
  assert.ok(ngang.length === 1 && doc_.length === 1, ten + ": cần đúng một trục hoành và một trục tung");
  const X0 = doc_[0].a[0], Y0 = ngang[0].a[1];
  assert.ok(gx.some((x) => Math.abs(x - X0) < 0.15) && gy.some((y) => Math.abs(y - Y0) < 0.15), ten + ": trục không nằm trên đường lưới");
  const bo = L.filter((l) => l.stroke === "acc" && l.w === 2), tx = [], ty = [];
  texts(svg).filter((t) => /^−?\d+$/.test(t.t) && !t.b).forEach((t) => {
    const v = +t.t.replace("−", "-"), h = hopChu(t);
    const okX = t.anchor === "middle" && (Math.abs(t.at[1] - (Y0 + 16)) < 0.6 || Math.abs(t.at[1] - (Y0 - 6)) < 0.6) && Math.abs(t.at[0] - (X0 + v * u - (v < 0 ? 3 : 0))) <= 11.5;
    const okY = (t.anchor === "end" ? Math.abs(t.at[0] - (X0 - 5)) < 0.6 : t.anchor === "start" && Math.abs(t.at[0] - (X0 + 5)) < 0.6) && Math.abs(t.at[1] - (Y0 - v * u + 4.5)) <= 11.5;
    assert.ok(okX || okY, ten + ": số " + t.t + " không đứng đúng chỗ trên trục");
    bo.forEach((l) => { for (let i = 0; i <= 300; i++) { const x = l.a[0] + ((l.b[0] - l.a[0]) * i) / 300, y = l.a[1] + ((l.b[1] - l.a[1]) * i) / 300; assert.ok(!(x > h[0] - 2 && x < h[2] + 2 && y > h[1] - 1 && y < t.at[1] + 2), ten + ": bờ chạm vào số " + t.t); } });
    (okX ? tx : ty).push(v);
  });
  assert.ok(tx.length >= 3 && ty.length >= 3, ten + ": mỗi trục cần ghi ít nhất ba số");
  const toM = (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u];
  const k = { xmin: toM([gx[0], 0])[0], xmax: toM([gx[gx.length - 1], 0])[0], ymin: toM([0, gy[gy.length - 1]])[1], ymax: toM([0, gy[0]])[1] };
  return { u, X0, Y0, toM, khung: k };
};

/* ---------- miền nghiệm: bờ là line stroke="acc" rộng 2 (nét đứt nếu bất phương trình chặt), nét gạch là line stroke="muted" ----------
   khopMien(svg, H): hình đúng là miền nghiệm của hệ H (gạch bỏ phần không là nghiệm): mỗi bờ vẽ trong hình là đường thẳng của một bất
   phương trình trong H và ngược lại (bất phương trình x ≥ 0, y ≥ 0 khi khung lưới bắt đầu ở trục thì không cần vẽ bờ); nét gạch chỉ ở
   phần không là nghiệm; phần không là nghiệm (cách bờ từ 0,35 ô) có nét gạch cách không quá 0,4 ô, trừ chỗ có chữ; phần là nghiệm (cách
   bờ từ 0,15 ô) không có nét gạch. */
const docMien = (svg, ten) => {
  const g = docLuoi(svg, ten), L = lines(svg);
  const bo = L.filter((l) => l.stroke === "acc" && l.w === 2).map((l) => ({ a: g.toM(l.a), b: g.toM(l.b), dash: l.dash }));
  const gach = L.filter((l) => l.stroke === "muted").map((l) => ({ a: g.toM(l.a), b: g.toM(l.b) }));
  const hop = texts(svg).map((t) => { const h = hopChu(t), p = g.toM([h[0] - 4, h[3] + 4]), q = g.toM([h[2] + 4, h[1] - 4]); return [p[0], p[1], q[0], q[1]]; });
  assert.ok(bo.length >= 1 && gach.length >= 5, ten + ": thiếu bờ hay nét gạch");
  return { g, bo, gach, hop };
};
const kcBo = (h, P) => Math.abs(toNum(h.a) * P[0] + toNum(h.b) * P[1] + toNum(h.c)) / Math.hypot(toNum(h.a), toNum(h.b));
const viPham = (h, P) => { const v = toNum(h.a) * P[0] + toNum(h.b) * P[1] + toNum(h.c); return h.op[0] === "<" ? v > 1e-9 : v < -1e-9; };
const khopMien = (D, H) => {
  const k = D.g.khung, laTruc = (h) => (toNum(h.b) === 0 && toNum(h.c) === 0 && Math.abs(toNum(h.a)) > 0 && k.xmin === 0) || (toNum(h.a) === 0 && toNum(h.c) === 0 && Math.abs(toNum(h.b)) > 0 && k.ymin === 0);
  const trenBo = (h, l) => kcBo(h, l.a) < 0.002 && kcBo(h, l.b) < 0.002; // toạ độ vẽ làm tròn đến 0,01
  if (!D.bo.every((l) => H.some((h) => trenBo(h, l) && l.dash === (h.op.length === 1)))) return false;
  if (!H.every((h) => laTruc(h) || D.bo.some((l) => trenBo(h, l)))) return false;
  if (!D.gach.every((l) => [0.1, 0.3, 0.5, 0.7, 0.9].every((t) => { const P = [l.a[0] + (l.b[0] - l.a[0]) * t, l.a[1] + (l.b[1] - l.a[1]) * t]; return H.some((h) => viPham(h, P)); }))) return false;
  const trongHop = (P) => D.hop.some(([x0, y0, x1, y1]) => P[0] >= x0 && P[0] <= x1 && P[1] >= y0 && P[1] <= y1);
  const gan = (P) => Math.min(...D.gach.map((l) => khoangDoan(P, l.a, l.b)));
  for (let x = k.xmin + 0.1; x < k.xmax; x += 0.2) for (let y = k.ymin + 0.1; y < k.ymax; y += 0.2) {
    const P = [x, y];
    if (H.some((h) => viPham(h, P) && kcBo(h, P) >= 0.35)) { if (!trongHop(P) && gan(P) > 0.4) return false; }
    else if (H.every((h) => !viPham(h, P) && kcBo(h, P) >= 0.15) && gan(P) < 0.12) return false;
  }
  return true;
};

// hệ bất phương trình của hình miền nghiệm (khi đề không ghi hệ): mỗi bờ là đường thẳng qua hai nút lưới, phía nào là nghiệm thì thử mọi cách
// chọn, đúng một cách khớp với phần gạch bỏ
const heTuHinh = (D, ten) => {
  const duong = D.bo.map((l) => { const n = []; for (let i = 0; i <= 2000; i++) { const x = l.a[0] + ((l.b[0] - l.a[0]) * i) / 2000, y = l.a[1] + ((l.b[1] - l.a[1]) * i) / 2000, X = Math.round(x), Y = Math.round(y); if (Math.hypot(x - X, y - Y) < 0.012 && !n.some((p) => p[0] === X && p[1] === Y)) n.push([X, Y]); }
    assert.ok(n.length >= 2, ten + ": bờ không đi qua hai nút lưới"); const [P, Q] = [n[0], n[n.length - 1]], a = P[1] - Q[1], b = Q[0] - P[0], g = gcd(a, b); return { a: F(a / g), b: F(b / g), c: F(-(a * P[0] + b * P[1]) / g), chat: l.dash }; });
  const ra = []; for (let k = 0; k < 2 ** duong.length; k++) { const H = duong.map((d, i) => ({ a: d.a, b: d.b, c: d.c, op: ((k >> i) & 1 ? "<" : ">") + (d.chat ? "" : "=") })); if (dinhMien(H).length >= 3 && biChan(H) && khopMien(D, H)) ra.push(H); }
  assert.equal(ra.length, 1, ten + ": cần đúng một hệ khớp với phần gạch bỏ"); return ra[0];
};

/* ---------- biểu đồ Ven trong một hình chữ nhật: đường tròn (r > 20), tên tập là chữ đậm nghiêng gần đường tròn nhất, số ghi trong từng
   phần → { "A": [3, 10], "AB": [1, 7], "B": […], "": [ngoài mọi tập] } (khoá là tên các tập chứa số đó, theo thứ tự ten) ---------- */
const docVen = (svg, ten, tenTap) => {
  const C = circles(svg).filter((c) => c.r > 20), R_ = rects(svg); assert.equal(C.length, tenTap.length, ten + ": số đường tròn"); assert.equal(R_.length, 1, ten + ": cần một hình chữ nhật bao ngoài");
  const nhan = texts(svg).filter((t) => t.b && t.it), cua = {};
  tenTap.forEach((n) => { const t = nhan.find((x) => x.t === n); assert.ok(t, ten + ": thiếu tên tập " + n); const d = C.map((c) => Math.abs(dist(tamChu(t), c.c) - c.r)), i = d.indexOf(Math.min(...d)); assert.ok(d.every((x, j) => j === i || x > d[i] + 8), ten + ": tên " + n + " không rõ thuộc đường tròn nào"); cua[n] = i; });
  assert.equal(new Set(Object.values(cua)).size, tenTap.length, ten + ": hai tên cùng một đường tròn");
  const o = {}; texts(svg).filter((t) => !t.b && /^\d+$/.test(t.t)).forEach((t) => {
    const P = tamChu(t), r = R_[0]; assert.ok(P[0] > r.x && P[0] < r.x + r.w && P[1] > r.y && P[1] < r.y + r.h, ten + ": số nằm ngoài hình chữ nhật");
    C.forEach((c) => assert.ok(Math.abs(dist(P, c.c) - c.r) > 9, ten + ": số " + t.t + " sát đường tròn"));
    const k = tenTap.filter((n) => dist(P, C[cua[n]].c) < C[cua[n]].r).join(""); (o[k] = o[k] || []).push(+t.t); });
  return o;
};

/* ---------- trục số: đường ngang có mũi tên; hai ngoặc màu acc (ngoặc vuông: polyline bốn điểm, ngoặc tròn: path cong) đứng ở hai mút, số
   ghi dưới mỗi mút; phần bị gạch là các nét muted → tập hợp phần không bị gạch, viết như "[−4; 1)" ---------- */
const docTrucSo = (svg, ten) => {
  const L = lines(svg), truc = L.filter((l) => l.w === 1.5 && !l.stroke && l.a[1] === l.b[1]); assert.equal(truc.length, 1, ten + ": cần một trục"); const y0 = truc[0].a[1];
  const vuong = polylines(svg).filter((p) => p.stroke === "acc").map((p) => { assert.equal(p.p.length, 4); return { x: p.p[1][0], mo: p.p[0][0] > p.p[1][0] ? "[" : "]" }; });
  const tron = [...svg.matchAll(/<path d="M ([\d.]+) [\d.]+ Q ([\d.]+) ([\d.]+) ([\d.]+) [\d.]+"[^>]*stroke="acc"/g)].map((m) => ({ x: (+m[1] * 0.4 + +m[2] * 0.6), mo: +m[2] < +m[1] ? "(" : ")" }));
  const ng = vuong.concat(tron).sort((a, b) => a.x - b.x); assert.equal(ng.length, 2, ten + ": cần hai ngoặc"); assert.ok(/[[(]/.test(ng[0].mo) && /[\])]/.test(ng[1].mo), ten + ": hai ngoặc phải quay vào nhau");
  const so = texts(svg).filter((t) => /^−?\d+$/.test(t.t)).map((t) => ({ x: t.at[0] + (t.t.startsWith("−") ? 3 : 0), v: toNum(fr(t.t)) })).sort((a, b) => a.x - b.x);
  assert.ok(so.length >= 3); const k = (so[so.length - 1].x - so[0].x) / (so[so.length - 1].v - so[0].v); so.forEach((s) => assert.ok(Math.abs(so[0].x + (s.v - so[0].v) * k - s.x) < 1, ten + ": số trên trục không cách đều"));
  const mut = ng.map((n) => { const s = so.slice().sort((a, b) => Math.abs(a.x - n.x) - Math.abs(b.x - n.x))[0]; assert.ok(Math.abs(s.x - n.x) < 4, ten + ": ngoặc không đứng ở số nào"); return s.v; });
  const gach = L.filter((l) => l.stroke === "muted").map((l) => { assert.ok(l.a[1] > y0 && l.b[1] < y0, ten + ": nét gạch phải cắt trục"); return (l.a[0] + l.b[0]) / 2; }).sort((a, b) => a - b);
  assert.ok(gach.every((x) => x < ng[0].x || x > ng[1].x), ten + ": nét gạch nằm giữa hai ngoặc"); const [t, p] = [gach.filter((x) => x < ng[0].x), gach.filter((x) => x > ng[1].x)];
  assert.ok(t.length >= 4 && p.length >= 4 && ng[0].x - t[t.length - 1] < 18 && p[0] - ng[1].x < 18 && t[0] - truc[0].a[0] < 14 && truc[0].b[0] - p[p.length - 1] < 18, ten + ": phần ngoài hai ngoặc chưa gạch hết");
  return ng[0].mo + fmtDec(F(mut[0])) + "; " + fmtDec(F(mut[1])) + ng[1].mo;
};

/* ---------- nửa đường tròn đơn vị: path cung tròn màu acc phía trên trục hoành, hai mút ghi −1 và 1; điểm là chấm tròn nhỏ có tên đậm
   nghiêng gần nhất → { M: [x, y] } theo đơn vị bán kính; cung nhỏ từ tia Ox có số đo hay chữ α → góc { ten, do } ---------- */
const docDonVi = (svg, ten) => {
  const m = /<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) [\d.]+ 0 0 1 ([\d.]+) ([\d.]+)"[^>]*stroke="acc"/.exec(svg); assert.ok(m, ten + ": thiếu nửa đường tròn"); const [x1, y1, r, x2, y2] = m.slice(1).map(Number), O = [(x1 + x2) / 2, y1];
  assert.ok(y1 === y2 && Math.abs(x2 - x1 - 2 * r) < 0.05, ten + ": cung không phải nửa đường tròn");
  const T = texts(svg), so = (s) => T.find((t) => t.t === s && !t.b); assert.ok(so("−1") && so("1") && Math.abs(so("1").at[0] - x2) < 4 && Math.abs(so("−1").at[0] - x1) < 5, ten + ": thiếu số −1, 1 ở hai mút");
  assert.ok(T.some((t) => t.t === "O" && dist(tamChu(t), O) < 18) && T.some((t) => t.t === "x" && t.at[0] > x2) && T.some((t) => t.t === "y" && t.at[1] < y1 - r), ten + ": thiếu O, x, y");
  const D = {}; circles(svg).filter((c) => c.r <= 4).forEach((c) => { assert.ok(Math.abs(dist(c.c, O) - r) < 0.1, ten + ": điểm không nằm trên nửa đường tròn"); const t = T.filter((x) => x.b && x.it).sort((a, b) => dist(tamChu(a), c.c) - dist(tamChu(b), c.c))[0]; assert.ok(dist(tamChu(t), c.c) < 20, ten + ": điểm không có tên"); D[t.t] = [(c.c[0] - O[0]) / r, (O[1] - c.c[1]) / r];
    assert.ok(lines(svg).some((l) => (dist(l.a, O) < 0.1 && dist(l.b, c.c) < 0.1)), ten + ": thiếu bán kính tới điểm " + t.t); });
  const g = /<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) [\d.]+ 0 0 0 ([\d.]+) ([\d.]+)"[^>]*stroke="ink"/.exec(svg); assert.ok(g, ten + ": thiếu cung đánh dấu góc"); const [a1, b1, rg, a2, b2] = g.slice(1).map(Number);
  assert.ok(Math.abs(a1 - O[0] - rg) < 0.1 && b1 === O[1] && Math.abs(dist([a2, b2], O) - rg) < 0.1, ten + ": cung đánh dấu góc bắt đầu từ tia Ox"); const nhan = T.filter((t) => t.t === "α" || /^\d+°$/.test(t.t)); assert.equal(nhan.length, 1, ten + ": một nhãn góc");
  return { D, T, O, r, goc: { ten: nhan[0].t, do: Math.atan2(O[1] - b2, a2 - O[0]) / RAD } };
};

/* ---------- tam giác có số đo góc: tên đỉnh là chữ đậm nghiêng gần đỉnh nhất; “30°” đặt trong góc nào (gần đỉnh nào nhất) thì góc đó đúng 30°
   trên hình (lệch dưới 0,3°); số đo cạnh ghi gần trung điểm cạnh. dinh: ba điểm vẽ của tam giác ---------- */
const docGoc = (svg, ten, dinh) => {
  const T = texts(svg), nhan = T.filter((t) => t.b && t.it), D = {};
  dinh.forEach((p) => { const t = nhan.slice().sort((a, b) => dist(tamChu(a), p) - dist(tamChu(b), p))[0]; assert.ok(t && dist(tamChu(t), p) < 24, ten + ": đỉnh không có tên"); D[t.t] = p; });
  const ds = Object.keys(D); assert.equal(ds.length, 3, ten + ": tên đỉnh trùng");
  const that = (n) => { const [p, q] = ds.filter((x) => x !== n).map((x) => subv(D[x], D[n])); return Math.acos((p[0] * q[0] + p[1] * q[1]) / (Math.hypot(...p) * Math.hypot(...q))) / RAD; };
  const goc = {}; T.filter((t) => /^\d+°$/.test(t.t)).forEach((t) => { const n = ds.slice().sort((a, b) => dist(tamChu(t), D[a]) - dist(tamChu(t), D[b]))[0]; assert.ok(!(n in goc), ten + ": hai số đo ở một góc"); goc[n] = +t.t.slice(0, -1); assert.ok(Math.abs(that(n) - goc[n]) < 0.3, ten + ": góc " + n + " vẽ " + that(n).toFixed(2) + "°, ghi " + t.t); });
  const canh = {}; T.filter((t) => !t.b && /^\d+(,\d+)?$/.test(t.t)).forEach((t) => { const c = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => ({ k: ds[i] + ds[j], d: khoangDoan(tamChu(t), D[ds[i]], D[ds[j]]) })).sort((a, b) => a.d - b.d)[0]; assert.ok(c.d < 22, ten + ": số đo cạnh xa cạnh"); canh[[...c.k].sort().join("")] = toNum(fr(t.t)); });
  return { D, goc, canh, that };
};

/* ---------- mệnh đề, tập hợp: các bảng và mẫu câu dùng chung ---------- */
// câu là mệnh đề khi xét được đúng hay sai: khẳng định tính bằng code, câu hỏi, lời nhắc, lời khen ghi null
const CAU = { "Tháng Hai năm 2028 có 28 ngày.": () => new Date(Date.UTC(2028, 2, 0)).getUTCDate() === 28, "Vì sao ban ngày bầu trời có màu xanh?": null, "Các em giữ trật tự trong thư viện nhé!": null, "Bức tranh treo ở phòng khách đẹp quá!": null };
// “Mọi bạn trong đội bóng rổ đều cao trên 1,6 m”, “Có ít nhất một bạn … cao không quá 1,6 m” → hàm của danh sách chiều cao; DOI: mọi đội 1–3 bạn
const cauDoi = (s) => { const m = /^“?(Mọi bạn|Có ít nhất một bạn) trong đội bóng rổ (?:đều )?(?:có chiều cao|cao) (trên|không quá|đúng bằng) ([\d,]+) m”?$/.exec(s); assert.ok(m, "không đọc được câu: " + s);
  const h0 = toNum(fr(m[3])), f = { "trên": (h) => h > h0 + 1e-9, "không quá": (h) => h <= h0 + 1e-9, "đúng bằng": (h) => Math.abs(h - h0) < 1e-9 }[m[2]]; return (d) => (m[1] === "Mọi bạn" ? d.every(f) : d.some(f)); };
const DOI = [1.5, 1.6, 1.7].flatMap((a) => [[a], ...[1.5, 1.6, 1.7].flatMap((b) => [[a, b], ...[1.5, 1.6, 1.7].map((c) => [a, b, c])])]);
// phủ định của mệnh đề “∀x ∈ X, P(x)” / “∃x ∈ X, P(x)” với P(x) là một so sánh (đổi lượng từ, đổi dấu so sánh)
const PHU_DINH_DAU = { ">": "≤", "≤": ">", "<": "≥", "≥": "<", "=": "≠", "≠": "=" };
const phuDinh = (s) => { const m = /^([∀∃])(\w) ∈ (.), (.+) ([><≤≥=≠]) (.+)$/.exec(s); assert.ok(m, "không đọc được mệnh đề có lượng từ: " + s); return (m[1] === "∀" ? "∃" : "∀") + m[2] + " ∈ " + m[3] + ", " + m[4] + " " + PHU_DINH_DAU[m[5]] + " " + m[6]; };
const Z = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// mệnh đề kéo theo: thử trên các số nhỏ (sai thì có phản ví dụ, đúng vì lí do ghi trong lời giải)
const KEO_THEO = {
  "Nếu tích của hai số thực bằng 0 thì cả hai số đó đều bằng 0": () => Z(-5, 5).every((a) => Z(-5, 5).every((b) => a * b !== 0 || (a === 0 && b === 0))),
  "Nếu một số tự nhiên chia hết cho 15 thì số đó chia hết cho 5": () => Z(0, 3000).every((n) => n % 15 !== 0 || n % 5 === 0),
  "Nếu hai hình chữ nhật có cùng diện tích thì chúng có cùng chu vi": () => { const h = Z(1, 12).flatMap((a) => Z(1, 12).map((b) => [a, b])); return h.every(([a, b]) => h.every(([c, d]) => a * b !== c * d || a + b === c + d)); },
  "Nếu một tam giác có hai góc bằng 45° thì góc còn lại là góc vuông": () => 180 - 2 * 45 === 90,
};
// tập hợp cho bằng điều kiện "{x ∈ ℝ | −1 ≤ x < 6}", "{x ∈ ℝ | x > 2}" → như tapR
const soSanh = { "<": (a, b) => cmp(a, b) < 0, "≤": (a, b) => cmp(a, b) <= 0, ">": (a, b) => cmp(a, b) > 0, "≥": (a, b) => cmp(a, b) >= 0 };
const tapDK = (s) => { let m = /^\{x ∈ ℝ \| (−?\d+) ([<≤]) x ([<≤]) (−?\d+)\}$/.exec(s); if (m) { const a = fr(m[1]), b = fr(m[4]); return { thuoc: (x) => soSanh[m[2]](a, x) && soSanh[m[3]](x, b), mut: [a, b] }; }
  m = /^\{x ∈ ℝ \| x ([<≤>≥]) (−?\d+)\}$/.exec(s); assert.ok(m, "không đọc được tập hợp " + s); const a = fr(m[2]); return { thuoc: (x) => soSanh[m[1]](x, a), mut: [a] }; };
const PHEP = { "∩": (A, B) => (x) => A.thuoc(x) && B.thuoc(x), "∪": (A, B) => (x) => A.thuoc(x) || B.thuoc(x), "\\": (A, B) => (x) => A.thuoc(x) && !B.thuoc(x) };
const bangTapR = (f, X, mut) => { const T = tapR(X); return bangNhauR(f, T.thuoc, mut.concat(T.mut)); };
// mệnh đề về hai tập hữu hạn A, B (mảng số)
const menhDeTap = (s, T) => { let m; const f = { "∩": giaoTap, "∪": hopTap, "\\": hieuTap };
  if ((m = /^([A-Z]) (∩|∪|\\) ([A-Z]) = (\{.*\}|∅)$/.exec(s))) return cungTap(f[m[2]](T[m[1]], T[m[3]]), tapLK(m[4]));
  if ((m = /^Tập hợp ([A-Z]) (∩|∪|\\) ([A-Z]) có (\d+) phần tử$/.exec(s))) return f[m[2]](T[m[1]], T[m[3]]).length === +m[4];
  if ((m = /^Tập hợp ([A-Z]) có (\d+) phần tử$/.exec(s))) return T[m[1]].length === +m[2];
  throw new Error("không đọc được mệnh đề về tập hợp: " + s); };

/* ---------- hệ bất phương trình: các ý đúng/sai, hai bất phương trình cùng miền nghiệm ---------- */
const P2 = (x, y) => [F(x), F(y)];
const cungBPT = (h, k) => h.op === k.op && eq(h.a, k.a) && eq(h.b, k.b) && eq(h.c, k.c);
const menhDeHe = (H) => (s) => { let m;
  if ((m = /^(?:Cặp số|Điểm) (\(.+?\)) (?:thoả mãn cả ba bất phương trình|thuộc miền nghiệm)$/.exec(s))) return thoaHe(H, diemXY(m[1]));
  if (s === "Gốc toạ độ O thuộc miền nghiệm") return thoaHe(H, P2(0, 0));
  if ((m = /^Miền nghiệm là miền tam giác có diện tích bằng (\d+)$/.exec(s))) { const D = dinhMien(H); return biChan(H) && D.length === 3 && eq(dienTichDG(D), fr(m[1])); }
  if ((m = /^Giá trị (lớn nhất|nhỏ nhất) của F\(x; y\) = (.+?) trên miền nghiệm bằng (−?\d+)$/.exec(s))) { const f = bieuThuc1(m[2]); return eq(cucTriF(H, f.x, f.y, m[1] === "nhỏ nhất" ? -1 : 1).v, fr(m[3])); }
  if ((m = /^Một cạnh của tam giác nằm trên đường thẳng (.+) = (−?\d+)$/.exec(s))) { const D = dinhMien(H), h = bpt(m[1] + " ≤ " + m[2]); assert.ok(biChan(H) && D.length === 3, "miền nghiệm là một tam giác"); return D.filter((p) => giaTri(h, p).n === 0).length === 2; }
  throw new Error("không đọc được " + s); };
const isInt = (a) => isR(a) && a.d === 1;
const viet = (P) => "(" + P.map((x) => fmtDec(x)).join("; ") + ")";
const nguyenLon = (r) => { assert.ok(isInt(r.P[0]) && isInt(r.P[1]), "giá trị lớn nhất phải đạt tại điểm có toạ độ nguyên"); return r.v; };
const B0 = (a, b, c, op) => ({ a: isR(a) ? a : F(a), b: isR(b) ? b : F(b), c: isR(c) ? c : F(c), op }); // a·x + b·y + c op 0
const KHONG_AM = [B0(1, 0, 0, ">="), B0(0, 1, 0, ">=")];
const dem2 = (n, f) => { let d = 0; for (let x = 0; x <= n; x++) for (let y = 0; y <= n; y++) if (f(x, y)) d++; return d; };

/* ---------- kiểm tra từng câu ---------- */
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const cacSo = (s) => (String(s).match(/−?\d+(?:,\d+)?(?![\d°])/g) || []).map((x) => toNum(fr(x)));
const CHECKS = [
  /* Bài 1–2: mệnh đề, tập hợp */
  { has: "Câu nào sau đây là một mệnh đề?", right: (q) => theoF(q, (o) => { assert.ok(o in CAU, "chưa có trong bảng: " + o); assert.equal(CAU[o] === null, /[?!]$/.test(o), "câu hỏi, câu cảm thán không là mệnh đề"); return CAU[o] !== null && [true, false].includes(CAU[o]()); }) },
  { has: "Phủ định của mệnh đề “Mọi bạn trong đội bóng rổ", right: (q) => { const g = cauDoi(/mệnh đề (“.+”) là mệnh đề nào/.exec(q.q)[1]); return theoF(q, (o) => { const f = cauDoi(o); return DOI.every((d) => f(d) === !g(d)); }); } },
  { has: "Viết tập hợp A = {x ∈ ℝ | −3 < x ≤ 5} bằng kí hiệu", right: (q) => { const A = tapDK(/A = (\{.+?\})/.exec(q.q)[1]); return theoF(q, (o) => bangTapR(A.thuoc, o.replace("A = ", ""), A.mut)); } },
  { has: "Các phần tử của hai tập hợp A và B được ghi trong biểu đồ Ven", right: (q) => { const v = doc(q, docVen, "Ven hai tập", ["A", "B"]); assert.ok(v.A && v.AB && v.B && !v[""], "có đủ ba phần, không có phần tử ở ngoài"); return theoF(q, (o) => cungTap(tapLK(o), v.A.map((x) => F(x)))); } },
  { has: "Cho bốn mệnh đề kéo theo dưới đây", right: (q) => yTF(q, (s) => { assert.ok(KEO_THEO[s], "chưa có trong bảng: " + s); return KEO_THEO[s](); }) },
  { has: "tập hợp các ước tự nhiên của 27. Tập hợp A có bao nhiêu tập con?", right: (q) => 2 ** uoc(+/ước tự nhiên của (\d+)/.exec(q.q)[1]).length },
  { has: "Câu lạc bộ cờ của trường có 45 bạn", right: (q) => { const [n, v, t, k] = soTrongDe(q, /có (\d+) bạn\. Có (\d+) bạn biết chơi cờ vua, (\d+) bạn biết chơi cờ tướng và (\d+) bạn mới vào/).map(toNum); const ca = v + t - (n - k); assert.ok(ca >= 0 && ca <= Math.min(v, t), "số liệu mâu thuẫn"); return v - ca + (t - ca); } },
  { has: "trong đó m là một số nguyên. Biết A ∩ B khác tập rỗng", right: (q) => { const [k, a, b] = soTrongDe(q, /A = \(−∞; (\d+)m − (\d+)\) và B = \[m \+ (\d+); \+∞\)/).map(toNum); const ds = Z(-300, 300).filter((m) => m + b < k * m - a); assert.ok(ds[0] > -300 && ds[ds.length - 1] === 300, "có giá trị nhỏ nhất"); return ds[0]; } },
  { has: "Xét mệnh đề chứa biến “x² > 4x” với x là số thực", right: (q) => theoF(q, (o) => { const x = fr(/^x = (.+)$/.exec(o)[1]); return cmp(mul(x, x), mul(F(4), x)) > 0; }) },
  { has: "Phủ định của mệnh đề “∃x ∈ ℤ, x² = 5x”", right: (q) => { const p = phuDinh(/“(.+)”/.exec(q.q)[1]); return theoF(q, (o) => o === p); } },
  { has: "Số nào sau đây thuộc tập hợp ℚ nhưng không thuộc tập hợp ℤ?", right: (q) => theoF(q, (o) => { const v = ev(o); return isR(v) && v.d > 1; }) },
  { has: "Trên trục số ở hình vẽ, người ta gạch bỏ phần không thuộc tập hợp X", right: (q) => { const X = doc(q, docTrucSo, "trục số"); return theoF(q, (o) => o === X); } },
  { has: "Cho tập hợp A = (−2; 7]. Phần bù của A trong ℝ là", right: (q) => { const A = tapR(/A = (.+?)\. Phần bù/.exec(q.q)[1]); return theoF(q, (o) => bangTapR((x) => !A.thuoc(x), o, A.mut)); } },
  { has: "Cho hai tập hợp A = {x ∈ ℝ | −1 ≤ x < 6} và B = {x ∈ ℝ | x > 2}", right: (q) => { const [, a, b] = /A = (\{.+?\}) và B = (\{.+?\})/.exec(q.q), A = tapDK(a), B = tapDK(b); return yTF(q, (s) => { let m;
    if ((m = /^A (∩|∪|\\) B = (.+)$/.exec(s))) return bangTapR(PHEP[m[1]](A, B), m[2], A.mut.concat(B.mut));
    if ((m = /^Có đúng (\d+) số nguyên thuộc A ∩ B$/.exec(s))) return Z(-100, 100).filter((n) => A.thuoc(F(n)) && B.thuoc(F(n))).length === +m[1];
    throw new Error("không đọc được " + s); }); } },
  { has: "Trong 40 học sinh đi trại hè có 31 em biết bơi", right: (q) => { const [n, a, b] = soTrongDe(q, /Trong (\d+) học sinh đi trại hè có (\d+) em biết bơi và (\d+) em biết đi xe đạp/).map(toNum); return Z(0, Math.min(a, b)).find((k) => a + b - k <= n); } },
  { has: "Có bao nhiêu tập hợp X thoả mãn {1; 2} ⊂ X ⊂", right: (q) => { const [, a, b] = /(\{.+?\}) ⊂ X ⊂ (\{.+?\})/.exec(q.q), A = tapLK(a), B = tapLK(b); return Z(0, 2 ** B.length - 1).map((k) => B.filter((_, i) => (k >> i) & 1)).filter((X) => A.every((x) => X.some((y) => eq(x, y)))).length; } },
  { has: "Mệnh đề đảo của mệnh đề “Nếu số tự nhiên n có tổng các chữ số bằng 9", right: (q) => { const m = /“Nếu số tự nhiên n (.+?) thì n (.+?)”/.exec(q.q), dao = "“Nếu số tự nhiên n " + m[2] + " thì n " + m[1] + "”";
    // lựa chọn nào khác mệnh đề đảo cũng không được tương đương với nó: so bảng chân trị theo P (tổng các chữ số bằng 9), Q (chia hết cho 9)
    const ve = { "có tổng các chữ số bằng 9": (P) => P, "có tổng các chữ số khác 9": (P) => !P, "chia hết cho 9": (P, Q) => Q, "không chia hết cho 9": (P, Q) => !Q };
    const bang = (o) => { const k = /^“(Nếu số|Số) tự nhiên n (.+?) (thì|khi và chỉ khi) n (.+)”$/.exec(o); assert.ok(k && ve[k[2]] && ve[k[4]], "không đọc được " + o); return [[1, 1], [1, 0], [0, 1], [0, 0]].map(([P, Q]) => { const x = !!ve[k[2]](P, Q), y = !!ve[k[4]](P, Q); return k[3] === "thì" ? !x || y : x === y; }).join(); };
    assert.equal(q.o.filter((o) => bang(o) === bang(dao)).length, 1, "chỉ một lựa chọn tương đương với mệnh đề đảo"); return theoF(q, (o) => o === dao); } },
  { has: "Mệnh đề “Nếu a và b cùng dương thì a + b dương”", right: (q) => { const V = { "a và b cùng dương": (a, b) => a > 0 && b > 0, "a + b dương": (a, b) => a + b > 0 }, cap = Z(-4, 4).flatMap((a) => Z(-4, 4).map((b) => [a, b]));
    return theoF(q, (o) => { const m = /^“(.+?)” là điều kiện (đủ|cần|cần và đủ) để có “(.+?)”$/.exec(o), X = V[m[1]], Y = V[m[3]], du = cap.every(([a, b]) => !X(a, b) || Y(a, b)), can = cap.every(([a, b]) => !Y(a, b) || X(a, b)); return m[2] === "đủ" ? du : m[2] === "cần" ? can : du && can; }); } },
  { has: "Hợp của hai tập hợp (−5; 2] và [0; 6) là", right: (q) => { const [, a, b] = /tập hợp ([[(].+?[)\]]) và ([[(].+?[)\]]) là/.exec(q.q), A = tapR(a), B = tapR(b); return theoF(q, (o) => bangTapR(PHEP["∪"](A, B), o, A.mut.concat(B.mut))); } },
  { has: "Cho tập hợp A = {2; 4; 6}. Cách viết nào sau đây đúng?", right: (q) => { const A = tapLK(/A = (\{.+?\})/.exec(q.q)[1]); return theoF(q, (o) => { const m = /^(.+) (⊂|∈|∉) A$/.exec(o), tap = /^\{/.test(m[1]);
    if (m[2] === "⊂") return tap && tapLK(m[1]).every((x) => A.some((y) => eq(x, y))); const co = !tap && A.some((y) => eq(fr(m[1]), y)); return m[2] === "∈" ? co : !co; }); } },
  { has: "Gọi A là tập hợp các số tự nhiên chẵn nhỏ hơn 12, B là tập hợp", right: (q) => { const [a, k, b] = soTrongDe(q, /chẵn nhỏ hơn (\d+), B là tập hợp các số tự nhiên chia hết cho (\d+) và nhỏ hơn (\d+)\./).map(toNum); const T = { A: Z(0, a - 1).filter((n) => n % 2 === 0).map((n) => F(n)), B: Z(0, b - 1).filter((n) => n % k === 0).map((n) => F(n)) }; return yTF(q, (s) => menhDeTap(s, T)); } },
  { has: "Học sinh lớp 10E tham gia các câu lạc bộ", right: (q) => { const v = doc(q, docVen, "Ven ba tập", ["C", "N", "Đ"]), k = Object.keys(v); assert.ok(k.length === 7 && k.every((x) => v[x].length === 1), "mỗi phần một số, đủ bảy phần"); return k.filter((x) => x.length >= 2).reduce((s, x) => s + v[x][0], 0); } },
  { has: "Giao của hai tập hợp A = [2m − 1; +∞) và B = (−∞; 9]", right: (q) => { const [k, a, b, d] = soTrongDe(q, /A = \[(\d+)m − (\d+); \+∞\) và B = \(−∞; (\d+)\] là một đoạn có độ dài bằng (\d+)/); const m = div(sub(add(b, a), d), k); assert.ok(eq(sub(b, sub(mul(k, m), a)), d)); return m; } },
  { has: "Khảo sát 52 học sinh về bữa sáng", right: (q) => { const [n, k, ca, ca2] = soTrongDe(q, /Khảo sát (\d+) học sinh về bữa sáng: (\d+) em không thích phở và cũng không thích bánh mì, (\d+) em thích cả phở và bánh mì, số em thích phở gấp đôi số em thích bánh mì \(hai số này đều tính cả (\d+) em đó\)/).map(toNum); assert.equal(ca2, ca, "số em trong ngoặc khớp dữ kiện"); const ds = Z(ca, n).filter((x) => 2 * x + x - ca === n - k && 2 * x >= ca); assert.equal(ds.length, 1); return 2 * ds[0]; } },

  /* Bài 3–4: bất phương trình, hệ bất phương trình bậc nhất hai ẩn */
  { has: "Hệ nào sau đây là hệ bất phương trình bậc nhất hai ẩn?", right: (q) => theoF(q, (o) => o.slice(1, -1).split(";").every((t) => laBPTBacNhatHaiAn(t.trim()))) },
  { has: "không thoả mãn bất phương trình 2x − 5y ≤ 10?", right: (q) => { const h = bpt(/bất phương trình (.+)\?$/.exec(q.q)[1]); return theoF(q, (o) => !thoaMan(h, diemXY(o))); } },
  { has: "Nửa mặt phẳng không bị gạch trong hình vẽ không kể bờ d", right: (q) => { const D = doc(q, docMien, "nửa mặt phẳng"); return theoF(q, (o) => khopMien(D, [bpt(o)])); } },
  { has: "Xét hệ bất phương trình {x − y ≥ −1; x + y ≤ 7; y ≥ 2}", right: (q) => yTF(q, menhDeHe(he(/(\{.+?\})\./.exec(q.q)[1]))) },
  { has: "là miền tứ giác ABCD (kể cả các cạnh) với A(1; 5)", right: (q) => { const P = [...q.q.matchAll(/[A-D](\(−?\d+; −?\d+\))/g)].map((m) => diemXY(m[1])), f = bieuThuc1(/F\(x; y\) = (.+?) trên/.exec(q.q)[1]); assert.equal(P.length, 4);
    const c = P.map((p, i) => { const [u, v] = [P[(i + 1) % 4], P[(i + 2) % 4]]; return toNum(sub(mul(sub(u[0], p[0]), sub(v[1], u[1])), mul(sub(u[1], p[1]), sub(v[0], u[0])))); }); assert.ok(c.every((x) => x > 0) || c.every((x) => x < 0), "ABCD là tứ giác lồi");
    return P.map((p) => add(mul(f.x, p[0]), mul(f.y, p[1]))).reduce((a, b) => (cmp(b, a) > 0 ? b : a)); } },
  { has: "gói hai loại túi quà tặng các em nhỏ", right: (q) => { const [s1, v1, s2, v2, S, V] = soTrongDe(q, /loại I có (\d+) hộp sữa và (\d+) quyển vở; mỗi túi loại II có (\d+) hộp sữa và (\d+) quyển vở\. Nhóm có (\d+) hộp sữa và (\d+) quyển vở/); return nguyenLon(cucTriF([...KHONG_AM, B0(s1, s2, neg(S), "<="), B0(v1, v2, neg(V), "<=")], F(1), F(1), 1)); } },
  { has: "Một hợp tác xã trồng lạc và ngô", essay: (q) => { const [S, c1, l1, c2, l2, C] = soTrongDe(q, /không quá (\d+) ha đất\. Mỗi hecta lạc cần (\d+) ngày công và lãi (\d+) triệu đồng; mỗi hecta ngô cần (\d+) ngày công và lãi (\d+) triệu đồng\. Hợp tác xã chỉ có (\d \d{3}) ngày công/);
    const H = [...KHONG_AM, B0(1, 1, neg(S), "<="), B0(c1, c2, neg(C), "<=")], r = cucTriF(H, l1, l2, 1), D = dinhMien(H), heDe = he("{x ≥ 0; y ≥ 0; x + y ≤ 8; 2x + y ≤ 13}"); assert.ok(eq(mul(heDe[3].a, F(100)), c1) && eq(mul(heDe[3].b, F(100)), c2) && eq(mul(heDe[3].c, F(-100)), C) && eq(neg(heDe[2].c), S), "hệ trong thang chấm khớp số liệu");
    assert.equal(D.length, 4); const f = (P) => toNum(add(mul(l1, P[0]), mul(l2, P[1])));
    essayCheck(q, ["{x ≥ 0; y ≥ 0; x + y ≤ 8; 2x + y ≤ 13}", ...D.map(viet), "F = " + toNum(l1) + "x + " + toNum(l2) + "y", "0; 195; 210; 160", toNum(r.P[0]) + " ha lạc và " + toNum(r.P[1]) + " ha ngô", toNum(r.v) + " triệu đồng"], [...D.map(viet), "Đáp số: " + toNum(r.P[0]) + " ha lạc và " + toNum(r.P[1]) + " ha ngô, lãi " + toNum(r.v) + " triệu đồng"]);
    assert.deepEqual(["(0; 0)", "(6,5; 0)", "(5; 3)", "(0; 8)"].map((s) => f(diemXY(s))), [0, 195, 210, 160]); } },
  { has: "Điểm nào sau đây không thuộc miền nghiệm của hệ bất phương trình {x + y ≥ 1; 2x − y < 5}?", right: (q) => { const H = he(/(\{.+\})\?/.exec(q.q)[1]); return theoF(q, (o) => !thoaHe(H, diemXY(o))); } },
  { has: "Miền nghiệm của bất phương trình nào sau đây chứa gốc toạ độ O?", right: (q) => theoF(q, (o) => thoaMan(bpt(o), P2(0, 0))) },
  { has: "Một thang máy chở được tối đa 630 kg", right: (q) => { const [M, a, b] = soTrongDe(q, /tối đa (\d+) kg\. Người ta ước tính mỗi người lớn nặng (\d+) kg, mỗi trẻ em nặng (\d+) kg/), h = B0(a, b, neg(M), "<="); return theoF(q, (o) => cungBPT(bpt(o), h)); } },
  { has: "Mỗi ô vuông có cạnh bằng 1. Tính diện tích", right: (q) => { const H = heTuHinh(doc(q, docMien, "miền nghiệm d₁, d₂, d₃"), "miền nghiệm d₁, d₂, d₃"), D = dinhMien(H); assert.equal(D.length, 4); D.forEach((P) => assert.ok(q.x.includes(viet(P)), "lời giải ghi đỉnh " + viet(P))); return dienTichDG(D); } },
  { has: "bạn Nam chạy bộ và đi bộ không quá 60 phút", right: (q) => { const [T, E, a, b] = soTrongDe(q, /không quá (\d+) phút.*ít nhất (\d+) kcal\. Mỗi phút chạy bộ tiêu hao (\d+) kcal, mỗi phút đi bộ tiêu hao (\d+) kcal/), H = [...KHONG_AM, B0(1, 1, neg(T), "<="), B0(a, b, neg(E), ">=")];
    return yTF(q, (s) => { let m; if ((m = /^Điều kiện về thời gian là (.+)$/.exec(s))) return cungBPT(bpt(m[1]), H[2]); if ((m = /^Điều kiện về năng lượng tiêu hao là (.+)$/.exec(s))) return cungBPT(bpt(m[1]), H[3]);
      if ((m = /^Chạy bộ (\d+) phút và đi bộ (\d+) phút thì Nam đạt mục tiêu$/.exec(s))) return thoaHe(H, [fr(m[1]), fr(m[2])]); if ((m = /^Để đạt mục tiêu, Nam phải chạy bộ ít nhất (\d+) phút$/.exec(s))) return eq(cucTriF(H, F(1), F(0), -1).v, fr(m[1])); throw new Error("không đọc được " + s); }); } },
  { has: "Một xưởng lắp ráp hai loại xe đạp điện", right: (q) => { const [g1, l1, g2, l2, G] = soTrongDe(q, /loại I cần (\d+) giờ lắp ráp và lãi (\d+) nghìn đồng; mỗi chiếc loại II cần (\d+) giờ lắp ráp và lãi (\d+) nghìn đồng\. Mỗi tuần xưởng lắp ráp nhiều nhất (\d+) giờ/); assert.ok(q.q.includes("số xe loại I không ít hơn số xe loại II và không quá hai lần số xe loại II"));
    return div(nguyenLon(cucTriF([...KHONG_AM, B0(g1, g2, neg(G), "<="), B0(1, -1, 0, ">="), B0(1, -2, 0, "<=")], l1, l2, 1)), F(1000)); } },
  { has: "Bạn Vy có 120 nghìn đồng để mua hoa hồng", right: (q) => { const [T, h, l] = soTrongDe(q, /có (\d+) nghìn đồng để mua hoa hồng giá (\d+) nghìn đồng một bông và hoa ly giá (\d+) nghìn đồng một cành/).map(toNum); assert.ok(q.q.includes("phải có cả hai loại hoa")); return dem2(60, (x, y) => x >= 1 && y >= 1 && h * x + l * y <= T); } },
  { has: "Miền nghiệm của bất phương trình 3x − 5y < −15 là nửa mặt phẳng bờ d", right: (q) => { const h = bpt(/bất phương trình (.+?) là nửa/.exec(q.q)[1]), O = thoaMan(h, P2(0, 0)); return theoF(q, (o) => o === (O ? "chứa gốc O, " : "không chứa gốc O, ") + (h.op.length === 2 ? "kể cả bờ d" : "không kể bờ d")); } },
  { has: "Điểm M(2; −1) thuộc miền nghiệm của hệ bất phương trình nào sau đây?", right: (q) => { const M_ = diemXY(/M(\(.+?\))/.exec(q.q)[1]); return theoF(q, (o) => thoaHe(he(o), M_)); } },
  { has: "Ba đường thẳng d₁, d₂, d₃ trong hình vẽ tạo thành một tam giác", right: (q) => { const D = doc(q, docMien, "tam giác d₁, d₂, d₃"); return theoF(q, (o) => khopMien(D, he(o))); } },
  { has: "Tìm số nguyên m lớn nhất sao cho cặp số (m; −2) thoả mãn", right: (q) => { const h = bpt(/bất phương trình (.+)\.$/.exec(q.q)[1]), y = fr(/\(m; (−?\d+)\)/.exec(q.q)[1]), ds = Z(-200, 200).filter((m) => thoaMan(h, [F(m), y])); assert.ok(ds[ds.length - 1] < 200); return ds[ds.length - 1]; } },
  { has: "là miền tam giác không bị gạch ở hình vẽ, tính cả ba cạnh", right: (q) => { const H = heTuHinh(doc(q, docMien, "tam giác không bị gạch"), "tam giác không bị gạch"); assert.ok(dinhMien(H).length === 3 && H.every((h) => h.op.length === 2)); return yTF(q, menhDeHe(H)); } },
  { has: "Câu lạc bộ in 3D của trường", right: (q) => { const [n1, t1, n2, t2, N, G, l1, l2] = soTrongDe(q, /móc khoá dùng (\d+) g nhựa và in trong (\d+) phút; mỗi chiếc ống đựng bút dùng (\d+) g nhựa và in trong (\d+) phút\. Câu lạc bộ có (\d \d{3}) g nhựa và được dùng máy in nhiều nhất (\d+) giờ\. Mỗi móc khoá lãi (\d+) nghìn đồng, mỗi ống đựng bút lãi (\d+) nghìn đồng/);
    return nguyenLon(cucTriF([...KHONG_AM, B0(n1, n2, neg(N), "<="), B0(t1, t2, neg(mul(G, F(60))), "<=")], l1, l2, 1)); } },
  { has: "Với m là số dương, miền nghiệm của hệ bất phương trình", right: (q) => { const [S] = soTrongDe(q, /có diện tích bằng (\d+)\./), H1 = he(/(\{.+?\})/.exec(q.q)[1].replace("≤ m", "≤ 1")), s1 = dienTichDG(dinhMien(H1)); return sqrt(div(S, s1)); } }, // diện tích tỉ lệ với m²

  /* Bài 5–6: giá trị lượng giác, hệ thức lượng trong tam giác */
  { has: "có tan α = −√3. Số đo của α là", right: (q) => { const v = evLG(/tan α = (.+?)\. Số đo/.exec(q.q)[1]); return theoF(q, (o) => gan(giaTriLG("tan " + o), v)); } },
  { has: "Điểm M nằm trên nửa đường tròn đơn vị như hình vẽ và góc xOM = α", right: (q) => { const h = doc(q, docDonVi, "đường tròn đơn vị, điểm M"), [x, y] = h.D.M, ps = (s) => { const t = h.T.find((v) => v.t === s); assert.ok(t, "hình thiếu số " + s); return t; };
    // số ghi dưới chân đường gióng là hoành độ, số ghi cạnh trục tung là tung độ của M
    const sx = h.T.find((t) => /^−\d\/\d$/.test(t.t) && t.at[1] > h.O[1]), sy = h.T.find((t) => /^\d\/\d$/.test(t.t)); assert.ok(Math.abs(toNum(fr(ps(sx.t).t)) - x) < 1e-3 && Math.abs(toNum(fr(ps(sy.t).t)) - y) < 1e-3, "số ghi khớp toạ độ của M"); assert.ok(Math.abs(sx.at[0] - (h.O[0] + x * h.r)) < 6 && Math.abs(sy.at[1] - (h.O[1] - y * h.r)) < 8);
    assert.ok(h.goc.ten === "α" && Math.abs(h.goc.do - Math.atan2(y, x) / RAD) < 0.5, "cung α từ tia Ox tới OM"); const X = fr(sx.t), Y = fr(sy.t), v = { sin: Y, cos: X, tan: div(Y, X) };
    return theoF(q, (o) => { const m = /^(sin|cos|tan) α = (−?\d\/\d)$/.exec(o); return eq(v[m[1]], fr(m[2])); }); } },
  { has: "Tam giác DEF có EF = 10, góc D bằng 35° và góc E bằng 62°", right: (q) => { const [a, D, E] = soTrongDe(q, /EF = (\d+), góc D bằng (\d+)° và góc E bằng (\d+)°/).map(toNum); return theoLG(q, (a * Math.sin(E * RAD)) / Math.sin(D * RAD)); } },
  { has: "Một tam giác có chu vi 48 cm", right: (q) => { const [P, r] = soTrongDe(q, /chu vi (\d+) cm; đường tròn nội tiếp của nó có bán kính (\d+) cm/); assert.ok(toNum(r) <= toNum(P) / (6 * Math.sqrt(3)) && Math.abs(tamGiac3(12, 16, 20).r - toNum(r)) < 1e-9 && 12 + 16 + 20 === toNum(P), "có tam giác như thế (12; 16; 20)"); return mul(div(P, F(2)), r); } },
  { has: "Tam giác ABC có AB = 5, AC = 6, BC = 10. Góc A bằng bao nhiêu độ", right: (q) => { const [c, b, a] = soTrongDe(q, /AB = (\d+), AC = (\d+), BC = (\d+)/).map(toNum); return goc0(gocA(a, b, c)); } },
  { has: "Tính P = 2 sin² 70° + 2 cos² 110° + tan 35° + tan 145°", right: (q) => theoLG(q, evLG(/Tính P = (.+), ta được/.exec(q.q)[1]), "P = ") },
  { has: "Tam giác ABC ở hình vẽ có BC = 6, góc A bằng 30° và góc B bằng 45°", right: (q) => { const [a, A, B] = soTrongDe(q, /BC = (\d+), góc A bằng (\d+)° và góc B bằng (\d+)°/).map(toNum), P = polygons(q.svg).filter((p) => p.stroke === "ink"); assert.equal(P.length, 1);
    const h = doc(q, docGoc, "tam giác 30°, 45°", P[0].p); assert.deepEqual([h.goc, h.canh], [{ A, B }, { BC: a }], "số đo trong hình khớp đề bài"); const C = 180 - A - B, R2 = a / Math.sin(A * RAD), canh = { BC: a, AC: R2 * Math.sin(B * RAD), AB: R2 * Math.sin(C * RAD) };
    return yTF(q, (s) => { let m; if ((m = /^Góc C bằng (\d+)°$/.exec(s))) return C === +m[1]; if ((m = /^Đường tròn ngoại tiếp tam giác ABC có bán kính bằng (.+)$/.exec(s))) return gan(R2 / 2, ev(m[1])); if ((m = /^Cạnh AC dài (.+)$/.exec(s))) return gan(canh.AC, ev(m[1]));
      if ((m = /^(AB|BC|AC) = (.+)$/.exec(s))) return gan(canh[m[1]], evLG(m[2])); throw new Error("không đọc được " + s); }); } },
  { has: "Hai chòi canh lửa A và B", right: (q) => { const [c, A, B] = soTrongDe(q, /cách nhau (\d+) km.*góc CAB = (\d+)°, góc CBA = (\d+)°/).map(toNum); return (c * Math.sin(B * RAD)) / Math.sin((180 - A - B) * RAD); } },
  { has: "Kim giờ của một chiếc đồng hồ treo tường", right: (q) => { const [a, b, h] = soTrongDe(q, /Kim giờ .* dài (\d+) cm, kim phút dài (\d+) cm.*Lúc đúng (\d+) giờ/).map(toNum); assert.ok(h > 0 && h < 6); return goc0(canhCos(a, b, 30 * h)); } },
  { has: "một mảnh của chiếc đĩa gốm hình tròn", right: (q) => { const [c, a, b] = soTrongDe(q, /AB = (\d+) cm, BC = (\d+) cm, CA = (\d+) cm/).map(toNum), t = tamGiac3(a, b, c), S = Math.round(t.S); assert.ok(Math.abs(t.S - S) < 1e-9, "diện tích là số nguyên"); return F(a * b * c, 4 * S); } },
  { has: "Số nào sau đây bằng cos 135°?", right: (q) => theoLG(q, giaTriLG("cos 135°")) },
  { has: "có cos α = −0,25. Tìm số đo của α", right: (q) => Math.acos(toNum(so(q, /cos α = (−0,\d+)\./))) / RAD },
  { has: "Tam giác GHK có GH = 4, GK = 7 và góc G bằng 50°", right: (q) => { const [a, b, G] = soTrongDe(q, /GH = (\d+), GK = (\d+) và góc G bằng (\d+)°/); return theoLG(q, canhCos(a, b, G) ** 2); } },
  { has: "Tam giác UVW có sin V = 0,6 và đường tròn ngoại tiếp", right: (q) => { const [s, R] = soTrongDe(q, /sin V = (0,\d+) và đường tròn ngoại tiếp có bán kính bằng (\d+)\./); return mul(mul(F(2), R), s); } },
  { has: "Hình bình hành ABCD có AB = 7, AD = 33 và góc A bằng 60°", right: (q) => { const [a, d, A] = soTrongDe(q, /AB = (\d+), AD = (\d+) và góc A bằng (\d+)°/).map(toNum); return goc0(Math.hypot(a + d * Math.cos(A * RAD), d * Math.sin(A * RAD))); } }, // toạ độ: A gốc, B trên Ox, C = B + D
  { has: "Tam giác MNP có MN = 4, NP = 6, PM = 9", right: (q) => { const [p, m_, n_] = soTrongDe(q, /MN = (\d+), NP = (\d+), PM = (\d+)/).map(toNum), t = tamGiac3(m_, n_, p), g = { M: t.A, N: t.B, P: t.C }; // a = NP đối diện M, b = PM đối diện N, c = MN đối diện P
    return yTF(q, (s) => { let m; if ((m = /^Góc lớn nhất của tam giác MNP là góc ([MNP])$/.exec(s))) return Object.keys(g).every((k) => k === m[1] || g[k] < g[m[1]] - 1e-9); if (s === "Tam giác MNP là tam giác nhọn") return Object.values(g).every((x) => x < 90 - 1e-9);
      if ((m = /^2R · sin ([MNP]) = (\d+)$/.exec(s))) return gan(2 * t.R * Math.sin(g[m[1]] * RAD), fr(m[2])); if ((m = /^sin ([MNP]) < sin ([MNP])$/.exec(s))) return Math.sin(g[m[1]] * RAD) < Math.sin(g[m[2]] * RAD) - 1e-9; throw new Error("không đọc được " + s); }); } },
  { has: "Tam giác ABC có AB = 3, BC = 8 và góc B bằng 60°", right: (q) => { const [c, a, B] = soTrongDe(q, /AB = (\d+), BC = (\d+) và góc B bằng (\d+)°/); return theoSo(q, tamGiac3(a, canhCos(c, a, B), c).r); } },
  { has: "Hai drone cùng xuất phát từ một điểm", right: (q) => { const [u, v, g, d] = soTrongDe(q, /tốc độ (\d+) m\/s và (\d+) m\/s theo hai hướng tạo với nhau góc (\d+)°.*cách nhau (\d+) m\?/).map(toNum); return goc0(d / canhCos(u, v, g)); } },
  { has: "Một cây thông mọc thẳng đứng trên sườn đồi", essay: (q) => { const [d, n_, g] = soTrongDe(q, /nghiêng (\d+)° so.*cách gốc cây (\d+) m.*một góc (\d+)°\./).map(toNum), kq = (n_ * Math.sin((g - d) * RAD)) / Math.cos(g * RAD), s = fmtDec(kq, 1);
    // hình: A là gốc hai tia, đường đồi AE nghiêng d°, tia AC nghiêng g°, BC thẳng đứng, B thuộc AE; BC/AB đúng tỉ lệ
    hinhDaDoc.add(q.svg); const L = lines(q.svg), AC = L.find((l) => l.stroke === "acc"), BC = L.find((l) => l.stroke === "ok"), AE = L.find((l) => l.stroke === "ink" && l.w === 2), AN = L.find((l) => l.stroke === "muted" && l.dash), nghieng = (l) => Math.atan2(l.a[1] - l.b[1], l.b[0] - l.a[0]) / RAD;
    assert.ok([AC, AE, AN].every((l) => dist(l.a, AC.a) < 0.05) && dist(AC.b, BC.b) < 0.05 && Math.abs(nghieng(AN)) < 0.01 && Math.abs(nghieng(AE) - d) < 0.1 && Math.abs(nghieng(AC) - g) < 0.1 && Math.abs(BC.a[0] - BC.b[0]) < 0.05 && khoangDoan(BC.a, AE.a, AE.b) < 0.05, "hình đúng các góc");
    assert.ok(Math.abs(dist(BC.a, BC.b) / dist(AC.a, BC.a) - kq / n_) < 0.003, "hình đúng tỉ lệ"); const T = texts(q.svg).map((t) => t.t); assert.ok([d + "°", g + "°", n_ + " m", "A", "B", "C"].every((x) => T.includes(x)), "hình ghi đủ số đo, tên điểm");
    essayCheck(q, [g + "° − " + d + "° = " + (g - d) + "°", "90° − " + g + "° = " + (90 - g) + "°", "BC/sin " + (g - d) + "° = AB/sin " + (90 - g) + "°", "≈ " + s + " (m)"], ["BC = " + n_ + " · sin " + (g - d) + "°/sin " + (90 - g) + "° ≈ " + s + " (m)", "Đáp số: khoảng " + s + " m"]); } },
  { has: "Khung thành của sân bóng đá rộng 7,32 m", right: (q) => { const [w, a, b] = soTrongDe(q, /rộng ([\d,]+) m\..*lần lượt (\d+) m và (\d+) m/).map(toNum); return gocA(w, a, b); } },
  { has: "Số nào sau đây là số âm?", right: (q) => theoF(q, (o) => giaTriLG(o) < -1e-9) },
  { has: "M và N là hai điểm của nửa đường tròn đơn vị", right: (q) => { const h = doc(q, docDonVi, "đường tròn đơn vị, hai điểm M, N"), g = +/góc xOM bằng (\d+)°/.exec(q.q)[1], goc_ = (P) => Math.atan2(P[1], P[0]) / RAD; assert.ok(h.goc.ten === g + "°" && Math.abs(h.goc.do - g) < 0.2 && Math.abs(goc_(h.D.M) - g) < 0.2, "góc xOM trong hình"); assert.ok(Math.abs(h.D.M[0] + h.D.N[0]) < 1e-3 && Math.abs(h.D.M[1] - h.D.N[1]) < 1e-3, "M, N đối xứng qua trục tung"); return Math.round(goc_(h.D.N)); } },
  { has: "Các cạnh của một tam giác dài 10, 10, 12", right: (q) => { const [a, b, c, S] = soTrongDe(q, /dài (\d+), (\d+), (\d+) và diện tích của nó bằng (\d+)/); assert.ok(gan(tamGiac3(a, b, c).S, S), "diện tích đúng với ba cạnh"); return div(mul(mul(a, b), c), mul(F(4), S)); } },
  { has: "Tam giác EFG có EF = 4, FG = 5, GE = 6", right: (q) => { const [g, e, f] = soTrongDe(q, /EF = (\d+), FG = (\d+), GE = (\d+)/); return theoSo(q, div(sub(add(mul(g, g), mul(e, e)), mul(f, f)), mul(F(2), mul(g, e)))); } },
  { has: "Tam giác ABC có AB = 10, BC = 21, CA = 17. Đường cao kẻ từ đỉnh A", right: (q) => { const [c, a, b] = soTrongDe(q, /AB = (\d+), BC = (\d+), CA = (\d+)/), t = tamGiac3(a, b, c); assert.ok(Math.abs(t.S - Math.round(t.S)) < 1e-9 && t.a > t.b && t.a > t.c, "diện tích nguyên, BC là cạnh dài nhất"); return F(2 * Math.round(t.S), toNum(a)); } },
  { has: "Cho góc α thoả mãn tan α = −3", right: (q) => { const t = so(q, /tan α = (−\d+)\./); assert.ok(q.q.includes("P = (sin α − cos α)/(2 sin α + cos α).")); const a = Math.PI + Math.atan(toNum(t)), kq = div(sub(t, F(1)), add(mul(F(2), t), F(1))); assert.ok(gan((Math.sin(a) - Math.cos(a)) / (2 * Math.sin(a) + Math.cos(a)), kq)); return kq; } },
  { has: "Tam giác KLM có KL = 4, KM = 6 và góc K bằng 60°", right: (q) => { const [c, b, K] = soTrongDe(q, /KL = (\d+), KM = (\d+) và góc K bằng (\d+)°/), a = canhCos(c, b, K), t = tamGiac3(a, b, c); // a = LM đối diện K, b = KM đối diện L, c = KL đối diện M
    return yTF(q, (s) => { let m; if ((m = /^LM = (.+)$/.exec(s))) return gan(a, ev(m[1])); if ((m = /^Diện tích tam giác KLM bằng (.+)$/.exec(s))) return gan(t.S, ev(m[1])); if ((m = /^Đường tròn ngoại tiếp tam giác KLM có bán kính bằng (.+)$/.exec(s))) return gan(t.R, ev(m[1])); if ((m = /^Đường cao kẻ từ đỉnh L dài (.+)$/.exec(s))) return gan((2 * t.S) / t.b, ev(m[1])); throw new Error("không đọc được " + s); }); } },
  { has: "Để tránh vùng mưa dông", right: (q) => { const [d, a, g] = soTrongDe(q, /cách nhau (\d+) km\..*bay thẳng (\d+) km từ A đến C theo hướng lệch (\d+)°/).map(toNum); return a + canhCos(d, a, g) - d; } },
  { has: "ở hai phía của một cột thu phát sóng", right: (q) => { const [d, A, B] = soTrongDe(q, /cách nhau (\d+) m;.*lần lượt là (\d+)° và (\d+)°/).map(toNum), L = lines(q.svg), AB = L.find((l) => l.stroke === "ink" && l.w === 2), HT = L.find((l) => l.stroke === "ok");
    const h = doc(q, docGoc, "cột TH", [AB.a, AB.b, HT.b]); assert.deepEqual(h.goc, { A, B }, "góc trong hình khớp đề bài"); assert.ok(Math.abs(HT.a[0] - HT.b[0]) < 0.05 && Math.abs(HT.a[1] - AB.a[1]) < 0.05 && Math.abs(AB.a[1] - AB.b[1]) < 0.05, "TH vuông góc với AB"); assert.ok(texts(q.svg).some((t) => t.t === d + " m"), "hình ghi độ dài AB");
    return d / (1 / Math.tan(A * RAD) + 1 / Math.tan(B * RAD)); } },
  { has: "Một cánh buồm hình tam giác", right: (q) => { const [a, b, g, p] = soTrongDe(q, /cạnh dài (\d+) m và (\d+) m, góc xen giữa hai cạnh đó bằng (\d+)°\. Vải may buồm giá (\d+) nghìn đồng một mét vuông/).map(toNum); return (0.5 * a * b * Math.sin(g * RAD) * p) / 1000; } },
];

/* ---------- chạy kiểm tra: mỗi câu khớp đúng một mục của CHECKS (mục có chữ has dài nhất nằm trong đề bài) ---------- */
let n = 0;
const dung = new Set();
const LAM_TRON = { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 };
const run = (id, qs) => qs.forEach((q, i) => {
  const at = id + "#" + (i + 1), cs_ = CHECKS.filter((c) => q.q.includes(c.has)), dai = Math.max(...cs_.map((c) => c.has.length)), ch = cs_.filter((c) => c.has.length === dai);
  assert.equal(ch.length, 1, at + ": cần đúng một mục kiểm tra cho “" + q.q.slice(0, 60) + "…”, có " + ch.length);
  const c = ch[0]; assert.ok(!dung.has(c.has), at + ": hai câu cùng khớp “" + c.has + "”"); dung.add(c.has);
  try {
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && q.rubric.reduce((s, r) => s + r.p, 0) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Đáp số: .+$/m.test(q.x), "gợi ý ghi đáp số"); assert.ok(/^Trình bày lời giải\. /.test(q.q), "câu tự luận mở đầu bằng “Trình bày lời giải.”"); n++; return;
    }
    assert.ok(c.right, "câu chấm tự động cần right");
    const want = c.right(q);
    if (q.type === "num") {
      const a = typeof q.ans === "number" ? q.ans : toNum(fr(q.ans));
      // câu dặn làm tròn: ans là số đã làm tròn (chữ số bỏ đi ≥ 5 thì tăng), tol bằng nửa đơn vị làm tròn, lời giải ghi “≈ …”; câu khác: đáp án chính xác
      const lt = /làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/.exec(q.q);
      if (lt) {
        const k = LAM_TRON[lt[1]];
        assert.ok(!isR(want) || want.d !== 1, "đáp án đúng là số nguyên, không cần làm tròn");
        assert.ok(q.tol === 10 ** -k / 2, "tol phải bằng nửa đơn vị làm tròn: " + q.tol);
        assert.ok(Math.abs(a - lamTron(want, k)) < 1e-9, "đáp án " + q.ans + ", tính được " + toNum(want) + " ≈ " + lamTron(want, k));
        assert.ok(q.x.includes("≈ " + fmtDec(F(Math.round(lamTron(want, k) * 10 ** k), 10 ** k), k)), "lời giải ghi “≈ " + fmtDec(F(Math.round(lamTron(want, k) * 10 ** k), 10 ** k), k) + "”");
      } else {
        const w = isR(want) ? want : Number.isInteger(want) ? F(want) : null;
        assert.ok(w && Math.abs(a - toNum(w)) <= 1e-9 * Math.max(1, Math.abs(a)), "đáp án " + q.ans + ", tính được " + toNum(want));
        assert.ok(q.tol === undefined, "đáp án tính chính xác, không cần sai số");
        if (typeof q.ans === "number") assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      }
      if (typeof q.ans === "string") { const f = fr(q.ans); assert.ok(q.ans.replace("-", "−") === (f.n < 0 ? "−" : "") + Math.abs(f.n) + "/" + f.d && f.d > 1, "đáp án phân số phải tối giản: " + q.ans); }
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định giữa kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "10-toan.js" && /^toan10-gk1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định giữa kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => new Set(hinh.filter((q) => re.test(q.svg)).map((q) => q.svg)).size;
  assert.ok(loai(/<title>Biểu đồ Ven/) >= 2 && loai(/<title>Trục số/) >= 1 && loai(/<title>[^<]*không bị gạch[^<]*mặt phẳng toạ độ/) >= 4 && loai(/<title>Nửa đường tròn đơn vị/) >= 2 && loai(/<title>[^<]*góc [A-Z]+ bằng \d+°[^<]*, góc [A-Z]+ bằng \d+°/) >= 2,
    "thiếu loại hình: biểu đồ Ven, trục số, miền nghiệm gạch bỏ, nửa đường tròn đơn vị, tam giác có số đo"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với câu, hình cố ý viết sai ---------- */
{
  assert.ok(gan(evLG("4² + 7² − 2 · 4 · 7 · cos 60°"), 37) && gan(evLG("10 · sin 90°/sin 30°"), 20) && gan(evLG("−√3/3"), -Math.sqrt(3) / 3) && gan(evLG("2 + 2 tan 45°"), 4) && gan(evLG("sin² 30° + cos² 30°"), 1));
  assert.ok(laBPTBacNhatHaiAn("x ≥ 0") && !laBPTBacNhatHaiAn("x² + y < 4") && !laBPTBacNhatHaiAn("xy ≥ 6") && !laBPTBacNhatHaiAn("y³ > 1") && !laBPTBacNhatHaiAn("2x + y − z ≤ 1") && !laBPTBacNhatHaiAn("√x − y ≥ 6"));
  assert.ok(eq(cucTriF(he("{x ≥ 0; y ≥ 0; x + y ≤ 100; 2x + y ≤ 120}"), F(7, 2), F(2), 1).v, F(230)));
  assert.equal(phuDinh("∀n ∈ ℕ, n · 1 = n"), "∃n ∈ ℕ, n · 1 ≠ n");
  assert.ok(bangTapR(tapDK("{x ∈ ℝ | −1 ≤ x < 6}").thuoc, "[−1; 6)", []) && !bangTapR(tapDK("{x ∈ ℝ | −1 ≤ x < 6}").thuoc, "(−1; 6)", []) && !bangTapR(tapDK("{x ∈ ℝ | x > 2}").thuoc, "[2; +∞)", []));
  const tim = (has) => pool.questions.find((q) => q.q.includes(has)), sai = (f, re) => assert.throws(f, re);
  const n1 = tim("không kể bờ d (nét đứt)").svg, D1 = docMien(n1, "thử"); assert.ok(khopMien(D1, [bpt("x − 2y < −4")]) && !khopMien(D1, [bpt("x − 2y ≤ −4")]) && !khopMien(D1, [bpt("x − 2y > −4")]));
  assert.ok(!khopMien(Object.assign({}, D1, { gach: D1.gach.filter((l) => (l.a[0] + l.b[0]) / 2 < 1) }), [bpt("x − 2y < −4")]), "thiếu nét gạch thì bộ đọc phải báo");
  sai(() => docLuoi(n1.replace(/(<text x="[\d.]+" y=")([\d.]+)(" text-anchor="end" font-size="13">3<)/, (m, a, y, b) => a + (+y + 20) + b), "thử"), /không đứng đúng chỗ/);
  const n2 = tim("được ghi trong biểu đồ Ven").svg; sai(() => docVen(n2.replace(/<text x="[\d.]+"( y="[\d.]+" text-anchor="middle">10<)/, '<text x="124"$1'), "thử", ["A", "B"]), /sát đường tròn/);
  const n3 = tim("Trên trục số ở hình vẽ").svg; assert.equal(docTrucSo(n3, "thử"), "[−4; 1)"); sai(() => docTrucSo(n3.replace(/<text x="[\d.]+"( y="[\d.]+" text-anchor="middle">−4<)/, '<text x="150"$1'), "thử"), /không cách đều|không đứng ở số nào/);
  const n4 = tim("BC = 6, góc A bằng 30°"), g4 = polygons(n4.svg)[0].p; sai(() => docGoc(n4.svg.replace(">45°<", ">50°<"), "thử", g4), /ghi 50°/);
  const n5 = tim("góc xOM bằng 28°"), h5 = docDonVi(n5.svg.replace(">28°<", ">35°<"), "thử"); assert.ok(Math.abs(h5.goc.do - 35) > 5);
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
// kì thi gk1-l10 gắn đủ ba mã, phạm vi ghi từng môn (Toán: Bài 1–6)
{ const ev_ = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l10"); assert.ok(ev_, "thiếu kì thi gk1-l10");
  DE.concat(POOL).forEach((id) => assert.ok(ev_.banks.includes(id), "gk1-l10 chưa gắn " + id)); assert.ok(ev_.scope.startsWith("Toán: Bài 1–6. "), "phạm vi Toán của gk1-l10"); }
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// ba chủ đề của Chương I–III, đúng chữ ba chủ đề đầu của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho)
const KHO1 = bank("toan10-ck1-ngau-nhien");
assert.deepEqual(CHU_DE, Object.keys(KHO1.pool.matrix).slice(0, 3), "chữ chủ đề như kho cuối kì I, theo thứ tự chương");
assert.deepEqual(CHU_DE.map((t) => M[t].reduce((a, b) => a + b, 0)), [8, 7, 10], "Chương I 8 câu, Chương II 7 câu, Chương III 10 câu");
DE.concat(POOL).forEach((id) => { const nt = bank(id).note; assert.ok(nt.includes("Bài 1–6") && nt.includes("Chương I–III") && nt.includes("Bài 7–8") && nt.includes("đề cuối kì I") && nt.includes("xem đề cương"), id + ": lời dặn ghi phạm vi, cách ôn thêm phần vectơ");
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
  const dai_ = mc.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mc.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(dai_ <= mc.length / 3 && ngan <= mc.length / 3 && dai_ + ngan >= mc.length / 6, "đáp án đúng là lựa chọn dài nhất (" + dai_ + ") hay ngắn nhất (" + ngan + ") trong " + mc.length + " câu nhiều lựa chọn"); }
// đáp án không là lựa chọn duy nhất có chữ của nhãn chủ đề (Rút ra N6, N16b)
{ const phanNhan = (t) => t.split(/ và |, |\. /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  pool.questions.filter((q) => q.type === "mc").forEach((q) => phanNhan(q.topic).forEach((c) => { if (q.o[0].toLowerCase().includes(c)) assert.ok(q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${q.o[0]}” lặp chữ “${c}” của nhãn chủ đề`); })); }
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
pool.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
let essays = 0;
const seen = new Set();
const thu = (hist) => { const d = Quiz.draw(pool, hist); assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; ")); assert.equal(d.questions.length, pool.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t)); assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2); return d; };
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
DE.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
// đề “Ôn chủ đề” rút được 10 câu của mỗi chủ đề
CHU_DE.forEach((t) => { const tb_ = Quiz.topicBank(BANKS.filter((b) => b.grade === 10 && b.subject === "Toán"), t, { grade: 10, subject: "Toán" }); assert.ok(tb_ && tb_.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/10-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "10-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-ck1.js) giữa hai câu rút được cùng lúc: mọi cặp câu của kho (ba chủ đề, ô
   nào cũng rút từ 2 câu trở lên, đề “Ôn chủ đề” rút chung cả chủ đề), và với lời dặn; rồi giữa câu cùng chủ đề của kho này và kho cuối kì
   I. Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”,
   “được”), đáp án có đơn vị ° tìm cả số kèm “°” ở đó; đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem,
   danh sách đã xem ghi ở DA_XEM, DA_XEM_CHU_DE. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:](?:\\s|\\d|\\()|\\s\\d{3}(?!\\d)|\\s(?:sin|cos|tan|cot)\\b)"; // số đứng trước chữ, ngoặc, tỉ số lượng giác là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + (a.endsWith("°") ? "" : SAU), "u").test(s);
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan10-gk1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
KHO1.pool.from.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, "ck1-" + id.replace("toan10-ck1-", "") + "#" + (i + 1))));
KHO1.questions.filter((q) => q.src === KHO1.id).forEach((q, i) => ten.set(q.q, "ck1-own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const hienSo = (q) => (typeof q.ans === "number" ? (Number.isInteger(q.ans) ? thou(String(q.ans)) : fmtDec(F(Math.round(q.ans * 100), 100))) : q.ans);
const doLo = (qs, name, cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.filter((q) => q.type !== "note").forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+(?:\/\d+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d+(?:,\d+)?(?: \d{3})*/g) || []).forEach((x) => (x.includes(",") ? kq.push(x) : so_.push(val(x))));
    else if (q.type === "num") { them_(hienSo(q)); if (q.unit === "°") kq.push(hienSo(q) + "°"); } else if (q.type === "mc") them_(q.o[0].replace(/^(?:A|x|P) = /, ""));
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
// câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai kho): không trùng đáp án (trừ số một chữ số), không lộ đáp án của nhau
const kho1 = KHO1.questions.filter((q) => CHU_DE.includes(q.topic));
const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "num" ? hienSo(q) : null);
pool.questions.forEach((q) => { const a = daAn(q); if (a === null || /^\d$/.test(a)) return; kho1.filter((p) => p.topic === q.topic && daAn(p) === a).forEach((p) => assert.fail(`${ten.get(q.q)} trùng đáp án “${a}” với ${ten.get(p.q)}`)); });
const loCD = CHU_DE.flatMap((t) => { const r = doLo(pool.questions.concat(kho1).filter((q) => q.topic === t), (q) => ten.get(q.q), (p, q) => ten.get(p.q).startsWith("ck1") !== ten.get(q.q).startsWith("ck1")); return r.lo.concat(r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + loCD.join("\n"));
// đã xem (Phiên N10-gk1-toan): góc 120° của hình bình hành, của hai kim đồng hồ, của tam giác PQR và cos 120° không cho biết góc nào có tang bằng −√3;
// đỉnh (−1; 2) của tam giác miền nghiệm trong hình trùng cặp số là nghiệm của một bất phương trình khác
const DA_XEM = ["own#21 lộ đáp án de1#16: 120°", "de1#24 lộ đáp án de1#16: 120°", "de2#16 lộ đáp án de1#16: 120°"], DA_XEM_CHU_DE = ["own#13 lộ đáp án ck1-de2#4: (−1; 2)", "ck1-de1#8 lộ đáp án de1#16: 120°"];
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loCD.filter((s_) => !DA_XEM_CHU_DE.includes(s_)), [], "đáp án có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Cho tập hợp A = {2; 4; 6}"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Câu lạc bộ in 3D"), gia(khac, "Tiền lãi lớn nhất là 416 nghìn đồng.")]), [416]);
  assert.deepEqual(thuLo([tim("Câu lạc bộ in 3D"), gia(khac, "Có 416 cách.")]), []);
  assert.deepEqual(thuLo([tim("góc xOM bằng 28°"), gia(khac, "Góc bù với góc 28° bằng 152°.")]), ["152°"]);
  assert.deepEqual(thuLo([tim("Tam giác EFG có EF = 4"), gia(khac, "Do đó cos F = 1/8.")]), ["1/8"]);
  assert.deepEqual(thuLo([tim("AB = 3, BC = 8 và góc B"), gia(khac, "Vậy r = 2√3/3.")]), ["2√3/3"]); }

/* ---------- so chuỗi từ (như tests/toan10-ck2.js): bỏ dấu, gộp nguyên âm, bỏ cụm chung của môn ---------- */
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
const TU_CHUNG = [...CHU_DE, "mệnh đề", "tập hợp", "bất phương trình bậc nhất hai ẩn", "hệ bất phương trình bậc nhất hai ẩn", "giá trị lượng giác của một góc từ 0° đến 180°",
  "hệ thức lượng trong tam giác", "mỗi ý sau đúng hay sai", "trình bày lời giải", "khẳng định nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây",
  "làm tròn kết quả đến hàng phần mười", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng đơn vị", "đơn vị: độ", "đơn vị: mét", "đơn vị: centimét", "đơn vị: triệu đồng", "đơn vị: nghìn đồng",
  // tên gọi, thuật ngữ, cách hỏi chung của Bài 1–6 (như sách)
  "mệnh đề phủ định", "mệnh đề chứa biến", "mệnh đề đảo", "mệnh đề kéo theo", "điều kiện cần và đủ để có", "điều kiện cần để có", "điều kiện đủ để có", "phần bù của a trong", "biểu đồ ven", "khác tập rỗng",
  "là một nghiệm của hệ", "miền nghiệm của hệ bất phương trình", "miền nghiệm của bất phương trình", "miền nghiệm của hệ", "hệ bất phương trình", "thuộc miền nghiệm", "không bị gạch",
  "giá trị lớn nhất của", "giá trị nhỏ nhất của", "trên miền nghiệm", "gốc toạ độ", "nửa mặt phẳng bờ d", "nửa đường tròn đơn vị", "trục tung", "trục hoành",
  "định lí côsin", "định lí sin", "công thức heron", "nửa chu vi", "bán kính đường tròn ngoại tiếp", "bán kính đường tròn nội tiếp", "đường tròn ngoại tiếp tam giác", "đường tròn nội tiếp tam giác",
  "diện tích tam giác", "đường cao kẻ từ đỉnh", "phương nằm ngang"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-10-tap-1/.test(f)), "OnUp-Book có Toán 10 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng đề
   bài câu của 9-toan.js, 11-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 10) và của các kho Toán 10 khác; đề bài cùng lựa chọn
   không gần trùng câu của kho cuối kì I (cặp hai âm tiết chung) ---------- */
{
  const ngoai = (b) => !(b.file === "10-toan.js" && /^toan10-gk1-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan9 = BANKS.filter((b) => ["9-toan.js", "11-toan.js", "12-toan.js"].includes(b.file) || (b.file === "10-toan.js" && ngoai(b))).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(gan9, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 11-toan.js, 12-toan.js, các kho Toán 10 khác");
  // gần trùng (như tests/toan9-gk1.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho cuối kì I và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cụm chung của đề Toán (CUM), cặp có số hay chữ đơn, cặp của nhãn chủ đề
  // và cặp có ở từ 3% số câu của data/banks/10-toan.js.
  const CUM = ["mỗi ý sau đúng hay sai", "trình bày lời giải", "nào sau đây", "làm tròn kết quả đến hàng", "miền nghiệm", "bất phương trình", "đường tròn ngoại tiếp", "đường tròn nội tiếp", "bán kính", "không bị gạch", "hình vẽ"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const deToan10 = BANKS.filter((b) => b.file === "10-toan.js").flatMap(cauKho), df = {};
  deToan10.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * deToan10.length)); };
  const gan_ = pool.questions.flatMap((q) => { const c = capAm(q); return kho1.map((p) => { const d = capAm(p), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q.q)} ~ ${ten.get(p.q)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho cuối kì I");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + new Set(hinh.map((q) => q.svg)).size + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + CHU_DE.map((t) => M[t].reduce((a, b) => a + b, 0)).join(" – ") + " câu); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
