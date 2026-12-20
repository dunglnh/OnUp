// Tính lại đáp án ngân hàng Toán 10 cuối kì I (data/banks/10-toan.js): hai đề cố định toan10-ck1-de1, toan10-ck1-de2 và các câu riêng
// của đề ngẫu nhiên toan10-ck1-ngau-nhien (Phiên N10-ck1-toan; Toán 10 tập một, Bài 1–14, trọng tâm Bài 7–14). Bộ đọc số hữu tỉ, biểu
// thức số, phần so kho, so sách, dò lộ đáp án chép từ tests/toan10-ck2.js. Mỗi câu khớp đúng một mục kiểm tra (theo chữ has trong đề bài),
// mục đó đọc số liệu trong đề (hay trong hình) rồi tính lại đáp án: trắc nghiệm o[0] (đúng một lựa chọn thoả), đúng/sai 4 ý a (từng ý tính
// lại), trả lời bằng số ans; tự luận: các bước trong thang chấm, đáp án gợi ý.
// Tính lại bằng code: phép toán trên tập hợp (tập liệt kê và hợp các khoảng, so tại mọi mút), mệnh đề có lượng từ (thử trên tập số), bất
// phương trình bậc nhất hai ẩn (thay cặp số, đỉnh miền nghiệm, giá trị lớn nhất, nhỏ nhất của F tại các đỉnh), giá trị lượng giác, định lí
// côsin, sin, diện tích (Heron, 1/2 ab sin C), R, r, biểu thức vectơ trên hình có toạ độ (quy tắc ba điểm, hình bình hành, trung điểm,
// trọng tâm, tích với một số, phân tích theo hai vectơ), toạ độ, tích vô hướng, góc giữa hai vectơ, số quy tròn theo độ chính xác, sai số,
// số trung bình, trung vị, tứ phân vị (không gồm Q₂ khi n lẻ), mốt, khoảng biến thiên, khoảng tứ phân vị, phương sai (chia n), độ lệch
// chuẩn, giá trị bất thường (ngưỡng Q₁ − 1,5ΔQ, Q₃ + 1,5ΔQ) theo đúng cách của sách. Đọc lại hình: biểu đồ Ven, miền không bị gạch (nét
// gạch chỉ ở phần không là nghiệm, phủ kín phần đó trừ chỗ có chữ; bờ là đường thẳng của bất phương trình), tam giác vẽ đúng tỉ lệ, vectơ
// trên lưới ô vuông, điểm trên lưới toạ độ, hình bình hành, bảng tần số.
// Cuối cùng: mức độ, ma trận 10 – 8 – 7 trên 8 chủ đề (Chương I–III 9 câu, Chương IV–V 16 câu; hai đề cố định đúng ma trận; câu riêng gấp
// đôi ma trận; rút thử, đã làm hết một đề cố định thì không gặp lại câu của đề đó), chủ đề nào cũng có ít nhất 10 câu chấm tự động ngay
// trong kho này, câu tự luận chỉ ở ô Vận dụng rút 1 câu, đúng/sai 4 ý không lặp kiểu Đ/S, đáp án đúng không dài hơn hẳn lựa chọn sai và
// là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba, không ít hơn một phần sáu số câu nhiều lựa chọn, không lặp chữ của nhãn chủ
// đề, chữ trong hình vừa khung và không đè nhau, dò lộ đáp án giữa mọi cặp câu và với lời dặn, đề bài không gần trùng câu của 9-toan.js,
// 11-toan.js, 12-toan.js, kho Toán 10 giữa kì II, cuối năm, và nếu có ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không
// chuỗi 8 từ nào trùng; mẫu số liệu không có 5 số liền nhau như một dãy số của sách Toán 10) và với câu của mọi kho khác.
// Chạy: node tests/toan10-ck1.js → in MATH OK. DO_LO=1: in đáp án bằng chữ có ở câu rút được cùng lúc; DO_SACH=1: in chuỗi 6 từ trùng
// chữ OCR của sách; DO_KHO=1: chuỗi 6 từ trùng câu của kho khác.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan10-ck1-ngau-nhien";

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

/* ---------- Bài 7–11: vectơ ---------- */
const vAdd = (a, b) => [add(a[0], b[0]), add(a[1], b[1])];
const vSub = (a, b) => [sub(a[0], b[0]), sub(a[1], b[1])];
const vScale = (a, k) => [mul(a[0], k), mul(a[1], k)];
const vDot = (a, b) => add(mul(a[0], b[0]), mul(a[1], b[1]));
const vEq = (a, b) => eq(a[0], b[0]) && eq(a[1], b[1]);
const vLen = (a) => sqrt(vDot(a, a));
const gocVec = (a, b) => (Math.acos(Math.max(-1, Math.min(1, toNum(vDot(a, b)) / (toNum(vLen(a)) * toNum(vLen(b)))))) / RAD);
const P2 = (x, y) => [F(x), F(y)];
// toạ độ "(−4; 7)"
const vec = (s) => diemXY(s);
// điểm "A(2; −1)" trong đề → { A: [2, −1], … }
const diemDe = (s) => { const o = {}; for (const m of String(s).matchAll(/([A-Z][′₁₂]?)\((−?[\d ,/]+); (−?[\d ,/]+)\)/g)) o[m[1]] = [fr(m[2]), fr(m[3])]; return o; };
// vectơ toạ độ có tên trong đề: "vectơ u = (2; −3)" → { u: [2, −3] }
const vecDe = (s) => { const o = {}; for (const m of String(s).matchAll(/vectơ ([a-z])(?:[₁₂])? = \((−?[\d ,/]+); (−?[\d ,/]+)\)/g)) o[m[1]] = [fr(m[2]), fr(m[3])]; return o; };
// biểu thức vectơ: "2 vectơ MA − 3 vectơ MB", "1/2 vectơ AB + vectơ AC", "vectơ 0", "−vectơ AB"; P: điểm, V: vectơ có tên
const bieuThucVec = (s, P, V = {}) => {
  const t = String(s).trim().replace(/−\s*vectơ/g, "− 1 vectơ").replace(/^− 1 vectơ/, "−1 vectơ");
  const re = /^(?:([+−]) )?(?:(−?\d+(?:\/\d+)?(?:,\d+)?) )?vectơ ([A-Z][′₁₂]?[A-Z][′₁₂]?|[a-z][₁₂]?|0)(?: |$)/;
  let rest = t, v = [F(0), F(0)], dau = 1, dau0 = true;
  while (rest.length) {
    const m = re.exec(rest); assert.ok(m, "không đọc được biểu thức vectơ “" + s + "” ở “" + rest + "”");
    assert.ok(dau0 ? !m[1] || m[1] === "−" : !!m[1], "thiếu dấu giữa hai số hạng: " + s);
    let k = m[2] ? fr(m[2]) : F(1); if (m[1] === "−") k = neg(k);
    const ten = m[3]; let u;
    if (ten === "0") u = [F(0), F(0)];
    else if (/^[a-z]/.test(ten)) { assert.ok(V[ten], "chưa có vectơ " + ten); u = V[ten]; }
    else { const X = ten.match(/[A-Z][′₁₂]?/g); assert.ok(P[X[0]] && P[X[1]], "chưa có điểm " + X.join(", ")); u = vSub(P[X[1]], P[X[0]]); }
    v = vAdd(v, vScale(u, k)); rest = rest.slice(m[0].length).trim(); dau0 = false;
  }
  return v;
};
// đẳng thức vectơ "vế = vế" đúng với các điểm P
const dangThucVec = (s, P, V) => { const m = /^(.+?) = (.+)$/.exec(String(s).trim()); assert.ok(m, "không phải đẳng thức: " + s); return vEq(bieuThucVec(m[1], P, V), bieuThucVec(m[2], P, V)); };
// đẳng thức đúng với mọi điểm M: thử với hai vị trí của M (đẳng thức bậc nhất theo M)
const dungMoiM = (s, P, V) => [P2(7, -3), P2(-5, 11), P2(2, 9)].every((M) => dangThucVec(s, Object.assign({}, P, { M }), V));

/* ---------- Bài 12–14: số gần đúng, các số đặc trưng ---------- */
// mẫu số liệu viết trong đề: "12; 15; 7,5; 20" → mảng số hữu tỉ
const mau = (s) => String(s).split(";").map((t) => fr(t.trim()));
const sapXep = (xs) => xs.slice().sort((a, b) => cmp(a, b));
const tong = (xs) => xs.reduce((s, x) => add(s, x), F(0));
const tb = (xs) => div(tong(xs), F(xs.length));
const trungVi = (xs) => { const s = sapXep(xs), n = s.length; return n % 2 ? s[(n - 1) / 2] : div(add(s[n / 2 - 1], s[n / 2]), F(2)); };
// tứ phân vị theo sách: Q2 là trung vị; Q1, Q3 là trung vị của nửa bên trái, bên phải Q2 (không gồm Q2 khi n lẻ)
const tuPhanVi = (xs) => { const s = sapXep(xs), n = s.length, h = Math.floor(n / 2); return [trungVi(s.slice(0, h)), trungVi(s), trungVi(s.slice(n - h))]; };
const mot = (xs) => { const c = new Map(); xs.forEach((x) => { const k = x.n + "/" + x.d; c.set(k, (c.get(k) || 0) + 1); }); const mx = Math.max(...c.values()); return [...c.entries()].filter(([, v]) => v === mx).map(([k]) => fr(k)); };
const bienThien = (xs) => { const s = sapXep(xs); return sub(s[s.length - 1], s[0]); };
const tuPhanViKhoang = (xs) => { const [q1, , q3] = tuPhanVi(xs); return sub(q3, q1); };
const phuongSai = (xs) => { const m = tb(xs); return div(tong(xs.map((x) => mul(sub(x, m), sub(x, m)))), F(xs.length)); };
const doLechChuan = (xs) => sqrt(phuongSai(xs));
const batThuong = (xs) => { const [q1, , q3] = tuPhanVi(xs), d = sub(q3, q1), lo = sub(q1, mul(F(3, 2), d)), hi = add(q3, mul(F(3, 2), d)); return xs.filter((x) => cmp(x, lo) < 0 || cmp(x, hi) > 0); };
// mẫu cho bằng bảng tần số: giá trị, tần số → mảng đủ các số liệu
const moRong = (gt, ts) => gt.flatMap((x, i) => Array(toNum(ts[i])).fill(x));
// quy tròn số gần đúng a (độ chính xác d) theo sách: quy tròn đến hàng thấp nhất mà d nhỏ hơn một đơn vị của hàng đó
const hangQuyTron = (d) => { let k = 6; while (!(toNum(d) < 10 ** -k)) k--; return k; };
const quyTron = (a, d) => fr(fmtDec(lamTron(a, hangQuyTron(d)), Math.max(0, hangQuyTron(d))).replace(/\s/g, ""));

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

/* ---------- lưới ô vuông (có hoặc không có hai trục) ----------
   Đường lưới: line stroke="line" rộng 1; trục: line rộng 1,5 không ghi stroke; số trên trục như hình của kho Toán 10 giữa kì II (trục
   hoành: chữ giữa, dưới trục 16; trục tung: chữ canh phải, cách trục 5). Trả về hàm đổi toạ độ vẽ sang toạ độ toán học (đơn vị: ô). */
const docLuoi = (svg, ten) => {
  const L = lines(svg), luoi = L.filter((l) => l.stroke === "line" && l.w === 1);
  const gx = [...new Set(luoi.filter((l) => l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const gy = [...new Set(luoi.filter((l) => l.a[1] === l.b[1]).map((l) => l.a[1]))].sort((a, b) => a - b);
  assert.ok(gx.length >= 3 && gy.length >= 3, ten + ": thiếu lưới ô vuông");
  const u = gx[1] - gx[0];
  gx.forEach((x, i) => i && assert.ok(Math.abs(x - gx[i - 1] - u) < 0.15, ten + ": lưới không đều"));
  gy.forEach((y, i) => i && assert.ok(Math.abs(y - gy[i - 1] - u) < 0.15, ten + ": lưới không phải ô vuông"));
  const truc = L.filter((l) => l.w === 1.5 && !l.dash && !l.stroke), ngang = truc.filter((l) => l.a[1] === l.b[1]), doc_ = truc.filter((l) => l.a[0] === l.b[0]);
  let X0, Y0, coTruc = false;
  if (truc.length) {
    assert.ok(ngang.length === 1 && doc_.length === 1, ten + ": cần đúng một trục hoành và một trục tung");
    X0 = doc_[0].a[0]; Y0 = ngang[0].a[1]; coTruc = true;
    assert.ok(gx.some((x) => Math.abs(x - X0) < 0.15) && gy.some((y) => Math.abs(y - Y0) < 0.15), ten + ": trục không nằm trên đường lưới");
    const so = texts(svg).filter((t) => /^−?\d+$/.test(t.t) && !t.b), tx = [], ty = [];
    so.forEach((t) => {
      const v = +t.t.replace("−", "-");
      const okX = t.anchor === "middle" && Math.abs(t.at[0] - (X0 + v * u - (v < 0 ? 3 : 0))) < 0.6 && Math.abs(t.at[1] - (Y0 + 16)) < 0.6;
      const okY = Math.abs(t.at[1] - (Y0 - v * u + 4.5)) < 0.6 && t.anchor === "end" && Math.abs(t.at[0] - (X0 - 5)) < 0.6;
      assert.ok(okX || okY, ten + ": số " + t.t + " không đứng đúng chỗ trên trục");
      (okX ? tx : ty).push(v);
    });
    assert.ok(tx.length >= 3 && ty.length >= 3, ten + ": mỗi trục cần ghi ít nhất ba số");
  } else { X0 = gx[0]; Y0 = gy[gy.length - 1]; }
  const toM = (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u];
  const k = { xmin: toM([gx[0], 0])[0], xmax: toM([gx[gx.length - 1], 0])[0], ymin: toM([0, gy[gy.length - 1]])[1], ymax: toM([0, gy[0]])[1] };
  return { u, X0, Y0, toM, khung: k, coTruc };
};
const nguyen = (v, ten) => { assert.ok(v.every((x) => Math.abs(x - Math.round(x)) < 1e-6), ten + ": điểm không nằm ở nút lưới"); return v.map(Math.round); };
// điểm có nhãn trên lưới (chấm tròn r ≤ 4, chữ đậm gần nhất) → { A: [x, y] } (toạ độ nguyên)
const docDiemLuoi = (svg, ten) => {
  const g = docLuoi(svg, ten), cham = circles(svg).filter((c) => c.r <= 4), nhan = texts(svg).filter((t) => t.b), o = {};
  cham.forEach((c) => { const t = nhan.slice().sort((a, b) => dist(tamChu(a), c.c) - dist(tamChu(b), c.c))[0]; assert.ok(t && dist(tamChu(t), c.c) < 22, ten + ": chấm tròn không có nhãn");
    assert.ok(!o[t.t], ten + ": hai chấm cùng nhãn " + t.t); o[t.t] = nguyen(g.toM(c.c), ten); });
  return o;
};
// vectơ trên lưới: thân là line stroke="acc" rộng 2, đầu mũi tên là polygon tô acc (đỉnh đầu tiên là mũi); tên là chữ đậm nghiêng gần thân
// vectơ nhất (gần hơn hẳn các vectơ khác) → { a: [[x1, y1], [x2, y2]] } toạ độ nguyên theo ô lưới
const docVecLuoi = (svg, ten) => {
  const g = docLuoi(svg, ten), than = lines(svg).filter((l) => l.stroke === "acc" && l.w === 2), mui = polygons(svg).filter((p) => p.fill === "acc");
  assert.equal(than.length, mui.length, ten + ": số thân và số đầu mũi tên khác nhau");
  const ds = than.map((l) => {
    const m = mui.filter((p) => { const day = [(p.p[1][0] + p.p[2][0]) / 2, (p.p[1][1] + p.p[2][1]) / 2]; return dist(day, l.b) < 1; });
    assert.equal(m.length, 1, ten + ": thân vectơ không có đúng một đầu mũi tên");
    const tip = m[0].p[0]; assert.ok(Math.abs(cross(subv(tip, l.a), subv(l.b, l.a))) < 0.005 * dist(tip, l.a) * dist(l.b, l.a), ten + ": mũi tên lệch thân");
    return { a: l.a, b: tip };
  });
  const nhan = texts(svg).filter((t) => t.b && t.it), o = {};
  nhan.forEach((t) => {
    const d = ds.map((v) => khoangDoan(tamChu(t), v.a, v.b)), i = d.indexOf(Math.min(...d));
    assert.ok(d.every((x, j) => j === i || x > d[i] + 6), ten + ": nhãn " + t.t + " không rõ thuộc vectơ nào");
    assert.ok(!o[t.t] && !ds[i].ten, ten + ": nhãn trùng"); ds[i].ten = t.t; o[t.t] = [nguyen(g.toM(ds[i].a), ten), nguyen(g.toM(ds[i].b), ten)];
  });
  assert.ok(ds.every((v) => v.ten), ten + ": có vectơ không có tên");
  return o;
};
const vecCua = (o, t) => { const [a, b] = o[t]; return [F(b[0] - a[0]), F(b[1] - a[1])]; };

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

/* ---------- biểu đồ Ven hai tập trong một hình chữ nhật: hai đường tròn (r > 20), tên tập là chữ đậm nghiêng gần đường tròn, các số
   (hay “?”) ghi trong từng phần → { a: chỉ thuộc tập thứ nhất, ab: thuộc cả hai, b: chỉ thuộc tập thứ hai, ngoai: không thuộc tập nào } ---------- */
const docVen = (svg, ten, tenA, tenB) => {
  const C = circles(svg).filter((c) => c.r > 20); assert.equal(C.length, 2, ten + ": cần hai đường tròn");
  const R_ = rects(svg); assert.equal(R_.length, 1, ten + ": cần một hình chữ nhật bao ngoài");
  const nhan = texts(svg).filter((t) => t.b && t.it), cua = (t) => { const d = C.map((c) => Math.abs(dist(tamChu(t), c.c) - c.r)); return d[0] < d[1] ? 0 : 1; };
  const iA = cua(nhan.find((t) => t.t === tenA)), iB = cua(nhan.find((t) => t.t === tenB)); assert.notEqual(iA, iB, ten + ": tên hai tập cùng một đường tròn");
  const o = {};
  texts(svg).filter((t) => !t.b && /^(\d+|\?)$/.test(t.t)).forEach((t) => {
    const P = tamChu(t), r = R_[0], trongA = dist(P, C[iA].c) < C[iA].r - 6, trongB = dist(P, C[iB].c) < C[iB].r - 6;
    assert.ok(P[0] > r.x && P[0] < r.x + r.w && P[1] > r.y && P[1] < r.y + r.h, ten + ": số nằm ngoài hình chữ nhật");
    [C[iA], C[iB]].forEach((c) => assert.ok(Math.abs(dist(P, c.c) - c.r) > 6, ten + ": số đè lên đường tròn"));
    const k = trongA && trongB ? "ab" : trongA ? "a" : trongB ? "b" : "ngoai"; assert.ok(!(k in o), ten + ": hai số cùng một phần"); o[k] = t.t === "?" ? "?" : +t.t;
  });
  return o;
};

/* ---------- tam giác vẽ đúng tỉ lệ: polygon ba đỉnh, tên đỉnh là chữ đậm nghiêng gần đỉnh nhất, số đo cạnh là số ghi gần trung điểm cạnh
   → { canh: { AB: 8, … } } (tỉ lệ số đo / độ dài vẽ như nhau ở mọi cạnh) ---------- */
const docTamGiac = (svg, ten) => {
  const P = polygons(svg).filter((p) => p.stroke === "ink"); assert.equal(P.length, 1, ten + ": cần một tam giác"); const dinh = P[0].p; assert.equal(dinh.length, 3);
  const nhan = texts(svg).filter((t) => t.b && t.it), D = {};
  dinh.forEach((p) => { const t = nhan.slice().sort((a, b) => dist(tamChu(a), p) - dist(tamChu(b), p))[0]; assert.ok(dist(tamChu(t), p) < 24, ten + ": đỉnh không có tên"); D[t.t] = p; });
  assert.equal(Object.keys(D).length, 3, ten + ": tên đỉnh trùng");
  const canh = {}, tiLe = [];
  texts(svg).filter((t) => !t.b && /^\d+(,\d+)?$/.test(t.t)).forEach((t) => {
    const cap = [["A", "B"], ["B", "C"], ["C", "A"]].map(([u, v]) => ({ k: u + v, d: khoangDoan(tamChu(t), D[u], D[v]), L: dist(D[u], D[v]), m: [(D[u][0] + D[v][0]) / 2, (D[u][1] + D[v][1]) / 2] }));
    const c = cap.sort((a, b) => dist(tamChu(t), a.m) - dist(tamChu(t), b.m))[0];
    assert.ok(c.d < 22, ten + ": số đo " + t.t + " không ở cạnh nào"); canh[c.k] = toNum(fr(t.t)); tiLe.push(c.L / toNum(fr(t.t)));
  });
  tiLe.forEach((x) => assert.ok(Math.abs(x / tiLe[0] - 1) < 0.01, ten + ": tam giác không vẽ đúng tỉ lệ"));
  return { canh, D };
};

/* ---------- hình bình hành: polygon bốn đỉnh, tên đỉnh là chữ đậm nghiêng gần đỉnh nhất → toạ độ (trục tung hướng lên) ---------- */
const docHBH = (svg, ten) => {
  const P = polygons(svg).filter((p) => p.stroke === "ink"); assert.equal(P.length, 1, ten + ": cần một tứ giác"); const dinh = P[0].p; assert.equal(dinh.length, 4);
  const nhan = texts(svg).filter((t) => t.b && t.it), o = {};
  dinh.forEach((p) => { const t = nhan.slice().sort((a, b) => dist(tamChu(a), p) - dist(tamChu(b), p))[0]; assert.ok(dist(tamChu(t), p) < 26, ten + ": đỉnh không có tên"); o[t.t] = [F(Math.round(p[0])), F(-Math.round(p[1]))]; });
  assert.deepEqual(Object.keys(o).sort(), ["A", "B", "C", "D"], ten + ": tên đỉnh");
  assert.ok(vEq(vSub(o.B, o.A), vSub(o.C, o.D)), ten + ": ABCD không phải hình bình hành");
  return o;
};

/* ---------- bảng tần số hai dòng: dòng 1 là giá trị, dòng 2 là tần số (chữ đầu dòng là tên dòng) ---------- */
const docBang = (svg, ten) => {
  const T = texts(svg), ys = [...new Set(T.map((t) => t.at[1]))].sort((a, b) => a - b); assert.equal(ys.length, 2, ten + ": bảng cần đúng hai dòng");
  const dong = ys.map((y) => T.filter((t) => t.at[1] === y).sort((a, b) => a.at[0] - b.at[0]).map((t) => t.t));
  assert.equal(dong[0].length, dong[1].length, ten + ": hai dòng khác số ô");
  return { ten: [dong[0][0], dong[1][0]], gt: dong[0].slice(1).map(fr), ts: dong[1].slice(1).map(fr) };
};

/* ---------- mệnh đề của câu đúng/sai 4 ý và các phép tính dùng chung ---------- */
const cross0 = (u, v) => sub(mul(u[0], v[1]), mul(u[1], v[0]));
const isInt = (a) => isR(a) && a.d === 1;
const fmtSo = (x) => (isInt(x) ? (x.n < 0 ? "−" : "") + Math.abs(x.n) : (x.n < 0 ? "−" : "") + Math.abs(x.n) + "/" + x.d);
// vectơ có tên viết trong đề: "a = (1; 2)", "vectơ u = (3; −2)" → { a: [1, 2] }
const vecTen = (s) => { const o = {}; for (const m of String(s).matchAll(/(?:^|[\s(])([a-z]) = \((−?[\d ,/]+); (−?[\d ,/]+)\)/g)) o[m[1]] = [fr(m[2]), fr(m[3])]; return o; };
const laNguyenTo = (n) => n >= 2 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d);
// mệnh đề về hai tập A, B (mảng số): "A ∩ B = {…}", "A \ B = {…}", "Tập hợp A ∪ B có 9 phần tử", "B ⊂ A"
const menhDeTap = (s, T) => { let m;
  if ((m = /^([A-Z]) (∩|∪|\\) ([A-Z]) = (\{.*\}|∅)$/.exec(s))) { const f = { "∩": giaoTap, "∪": hopTap, "\\": hieuTap }[m[2]]; return cungTap(f(T[m[1]], T[m[3]]), tapLK(m[4])); }
  if ((m = /^Tập hợp ([A-Z]) (∩|∪|\\) ([A-Z]) có (\d+) phần tử$/.exec(s))) { const f = { "∩": giaoTap, "∪": hopTap, "\\": hieuTap }[m[2]]; return f(T[m[1]], T[m[3]]).length === +m[4]; }
  if ((m = /^([A-Z]) ⊂ ([A-Z])$/.exec(s))) return T[m[1]].every((x) => T[m[2]].some((y) => eq(x, y)));
  throw new Error("không đọc được mệnh đề về tập hợp: " + s); };
// phủ định của mệnh đề “∀x ∈ X, P(x)” / “∃x ∈ X, P(x)” với P(x) là một so sánh (đổi lượng từ, đổi dấu so sánh)
const PHU_DINH_DAU = { ">": "≤", "≤": ">", "<": "≥", "≥": "<", "=": "≠", "≠": "=" };
const phuDinh = (s) => { const m = /^([∀∃])(\w) ∈ (.), (.+) ([><≤≥=≠]) (.+)$/.exec(s); assert.ok(m, "không đọc được mệnh đề có lượng từ: " + s);
  return (m[1] === "∀" ? "∃" : "∀") + m[2] + " ∈ " + m[3] + ", " + m[4] + " " + PHU_DINH_DAU[m[5]] + " " + m[6]; };
// mệnh đề có lượng từ trên ℕ, ℤ, ℚ, ℝ: thử trên các số trong một khoảng rộng (ℝ, ℚ: số nguyên, các phân số mẫu 2…12) — đủ cho các mệnh đề
// được soạn (hoặc có phản ví dụ gần 0, hoặc đúng vì lí do số học ghi trong lời giải)
const thuSo = (X) => { const Z = Array.from({ length: 401 }, (_, i) => F(i - 200)); if (X === "ℕ") return Z.filter((x) => x.n >= 0); if (X === "ℤ") return Z;
  return Z.concat(...Array.from({ length: 11 }, (_, k) => Array.from({ length: 81 }, (_, i) => F(i - 40, k + 2)))); };
const MENH_DE_LUONG_TU = {
  "∀n ∈ ℕ, n² + n chia hết cho 2": () => thuSo("ℕ").every((n) => (n.n * n.n + n.n) % 2 === 0),
  "∃x ∈ ℤ, 2x + 1 = 0": () => thuSo("ℤ").some((x) => 2 * x.n + 1 === 0),
  "∀x ∈ ℝ, x² > x": () => thuSo("ℝ").every((x) => cmp(mul(x, x), x) > 0),
  "∃n ∈ ℕ, n² + 2 chia hết cho 4": () => thuSo("ℕ").some((n) => (n.n * n.n + 2) % 4 === 0),
};
// giá trị của mệnh đề toán học đơn giản (bảng, mỗi mệnh đề tính bằng code)
const MENH_DE_DON = {
  "Số 91 là số nguyên tố.": () => laNguyenTo(91),
  "Số 0 thuộc tập hợp ℕ.": () => true, // sách: ℕ = {0; 1; 2; 3; …}
  "√16 là một số hữu tỉ.": () => isqrt(16) !== null,
  "Số 105 chia hết cho 15.": () => 105 % 15 === 0,
};
// hệ số x, y của vectơ v theo hai vectơ không cùng phương u1, u2 (giải hệ bậc nhất)
const phanTich = (v, u1, u2) => { const D = sub(mul(u1[0], u2[1]), mul(u1[1], u2[0])); assert.ok(toNum(D) !== 0, "hai vectơ cùng phương");
  return [div(sub(mul(v[0], u2[1]), mul(v[1], u2[0])), D), div(sub(mul(u1[0], v[1]), mul(u1[1], v[0])), D)]; };
// tam giác “bất kì” để thử các đẳng thức vectơ (không cân, không vuông)
const TG = () => ({ A: P2(1, 7), B: P2(-3, -2), C: P2(8, 1) });
const HBH4 = () => { const P = { A: P2(0, 0), B: P2(7, 1), D: P2(2, 5) }; P.C = vAdd(P.B, vSub(P.D, P.A)); P.O = vScale(vAdd(P.A, P.C), F(1, 2)); return P; };
// mệnh đề vectơ: "|biểu thức| = số" hoặc đẳng thức vectơ
const menhDeVec = (s, P, V) => { const m = /^\|(.+)\| = (.+)$/.exec(s); if (m) return gan(vLen(bieuThucVec(m[1], P, V)), ev(m[2])); return dangThucVec(s, P, V); };
// mệnh đề toạ độ của tam giác ABC
const menhDeToaDo = (s, P) => { let m;
  if ((m = /^vectơ ([A-Z])([A-Z]) = (\(.+\))$/.exec(s))) return vEq(vSub(P[m[2]], P[m[1]]), vec(m[3]));
  if ((m = /^vectơ ([A-Z])([A-Z]) · vectơ ([A-Z])([A-Z]) = (.+)$/.exec(s))) return eq(vDot(vSub(P[m[2]], P[m[1]]), vSub(P[m[4]], P[m[3]])), fr(m[5]));
  if ((m = /^Tam giác ([A-Z])([A-Z])([A-Z]) cân tại ([A-Z])$/.exec(s))) { const o = [m[1], m[2], m[3]].filter((x) => x !== m[4]); return eq(vDot(vSub(P[o[0]], P[m[4]]), vSub(P[o[0]], P[m[4]])), vDot(vSub(P[o[1]], P[m[4]]), vSub(P[o[1]], P[m[4]]))); }
  if ((m = /^Trọng tâm của tam giác ([A-Z])([A-Z])([A-Z]) là điểm G(\(.+\))$/.exec(s))) return vEq(vScale(vAdd(vAdd(P[m[1]], P[m[2]]), P[m[3]]), F(1, 3)), vec(m[4]));
  throw new Error("không đọc được mệnh đề toạ độ: " + s); };
// mệnh đề thống kê về mẫu xs
const DT_TK = { "Số trung bình": tb, "Trung vị": trungVi, "Tứ phân vị thứ nhất": (x) => tuPhanVi(x)[0], "Tứ phân vị thứ ba": (x) => tuPhanVi(x)[2],
  "Khoảng biến thiên": bienThien, "Khoảng tứ phân vị": tuPhanViKhoang, "Phương sai": phuongSai };
const menhDeTK = (s, xs) => { let m;
  if ((m = /^(.+) của mẫu số liệu là (.+)$/.exec(s)) && DT_TK[m[1]]) return eq(DT_TK[m[1]](xs), fr(m[2]));
  if ((m = /^Mốt của mẫu số liệu là (.+)$/.exec(s))) { const mo = mot(xs); return mo.length === 1 && eq(mo[0], fr(m[1])); }
  if ((m = /^Độ lệch chuẩn của mẫu số liệu (lớn|nhỏ) hơn (.+)$/.exec(s))) return (toNum(doLechChuan(xs)) - toNum(fr(m[2]))) * (m[1] === "lớn" ? 1 : -1) > 0;
  if (s === "Mẫu số liệu không có giá trị bất thường") return batThuong(xs).length === 0;
  throw new Error("không đọc được mệnh đề thống kê: " + s); };
// số liệu ngay sau “là: ” đến dấu chấm cuối câu
const mauDe = (q, sau) => { const m = new RegExp((sau || "là") + ": ([−\\d ,;]+?)\\.(?: |$)").exec(q.q); assert.ok(m, "đề thiếu mẫu số liệu"); return mau(m[1]); };
// câu “làm tròn …”: right trả số thực, vòng chạy so với ans đã làm tròn
const cosDB = { 60: F(1, 2), 120: F(-1, 2), 90: F(0), 0: F(1), 180: F(-1) };
const cosD = (d) => (cosDB[d] !== undefined ? cosDB[d] : Math.cos(d * RAD));
const sinD = (d) => ({ 30: F(1, 2), 150: F(1, 2), 90: F(1), 0: F(0), 180: F(0) }[d] || Math.sin(d * RAD));
// lựa chọn là cặp số "(x; y)" bằng v
const theoVec = (q, v) => theoF(q, (o) => vEq(vec(o), v));
const theoBieuThucVec = (q, P, v, V) => theoF(q, (o) => vEq(bieuThucVec(o, P, V), v));
const lt_ = (s) => (s === "<" ? (a, b) => cmp(a, b) < 0 : s === "≤" ? (a, b) => cmp(a, b) <= 0 : s === ">" ? (a, b) => cmp(a, b) > 0 : (a, b) => cmp(a, b) >= 0);
const nguyenTrong = (a, opa, opb, b) => Array.from({ length: 401 }, (_, i) => F(i - 200)).filter((x) => lt_(opa)(a, x) && lt_(opb)(x, b));
const goc0 = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? F(Math.round(x)) : x);

/* ---------- kiểm tra từng câu ---------- */
const hinhDaDoc = new Set();
const doc = (q, ham, ...a) => { hinhDaDoc.add(q.svg); return ham(q.svg, ...a); };
const CHECKS = [
  /* Bài 1–2: mệnh đề và tập hợp */
  { has: "Trong các mệnh đề sau, mệnh đề nào sai?", right: (q) => theoF(q, (o) => { assert.ok(MENH_DE_DON[o], "chưa có trong bảng: " + o); return MENH_DE_DON[o]() === false; }) },
  { has: "Cho hai tập hợp A = {1; 2; 3; 6; 9; 18} và B = {x ∈ ℕ | x là ước của 12}", right: (q) => { const T = { A: tapLK(/A = (\{[^}]*\})/.exec(q.q)[1]), B: uoc(+/ước của (\d+)/.exec(q.q)[1]) }; return yTF(q, (s) => menhDeTap(s, T)); } },
  { has: "Lớp 10D có 40 học sinh. Biểu đồ Ven trong hình", right: (q) => { const v = doc(q, docVen, "Ven lớp 10D", "N", "T"), n = +/có (\d+) học sinh/.exec(q.q)[1];
    assert.ok(v.a === "?" && /số (\d+) ở ngoài hai hình tròn/.exec(q.q)[1] == v.ngoai, "hình ghi “?” ở phần chỉ thuộc N, đề nói đúng số ở phần ngoài"); return n - v.ab - v.b - v.ngoai + v.ab; } },
  { has: "Mệnh đề phủ định của mệnh đề “∀x ∈ ℝ, x² − 2x + 3 > 0” là", right: (q) => { const p = phuDinh(/“(.+)”/.exec(q.q)[1]); return theoF(q, (o) => o === p); } },
  { has: "Cho hai tập hợp A = (−∞; 2] và B = (−1; +∞). Tập hợp A \\ B là", right: (q) => { const A = tapR("(−∞; 2]"), B = tapR("(−1; +∞)");
    return theoF(q, (o) => { const X = tapR(o); return bangNhauR(X.thuoc, (x) => A.thuoc(x) && !B.thuoc(x), A.mut.concat(B.mut, X.mut)); }); } },
  { has: "Một nhóm khảo sát 50 học sinh về ba môn thể thao", right: (q) => { const [n, a, b, c, ab, ac, bc, abc] = soTrongDe(q, /khảo sát (\d+) học sinh.*: (\d+) em thích bơi, (\d+) em thích cầu lông, (\d+) em thích bóng đá; (\d+) em thích cả bơi và cầu lông, (\d+) em thích cả bơi và bóng đá, (\d+) em thích cả cầu lông và bóng đá, (\d+) em thích cả ba môn/).map(toNum);
    // đếm bằng cách dựng các phần của biểu đồ Ven ba tập (mỗi phần không âm)
    const phan = { abc, ab: ab - abc, ac: ac - abc, bc: bc - abc }; phan.a = a - phan.ab - phan.ac - abc; phan.b = b - phan.ab - phan.bc - abc; phan.c = c - phan.ac - phan.bc - abc;
    assert.ok(Object.values(phan).every((x) => x >= 0), "số liệu mâu thuẫn"); const tongPhan = Object.values(phan).reduce((s, x) => s + x, 0);
    assert.equal(tongPhan, a + b + c - ab - ac - bc + abc); return n - tongPhan; } },
  { has: "Cho hai tập hợp A = [−3; 4) và B = (1; 6]. Tập hợp A ∩ B là", right: (q) => { const A = tapR("[−3; 4)"), B = tapR("(1; 6]");
    return theoF(q, (o) => { const X = tapR(o); return bangNhauR(X.thuoc, (x) => A.thuoc(x) && B.thuoc(x), A.mut.concat(B.mut, X.mut)); }); } },
  { has: "Tập hợp A = {x ∈ ℤ | −2 < x ≤ 3} được viết dưới dạng liệt kê", right: (q) => { const m = /\{x ∈ ℤ \| (−?\d+) ([<≤]) x ([<≤]) (−?\d+)\}/.exec(q.q); const ds = nguyenTrong(fr(m[1]), m[2], m[3], fr(m[4]));
    return theoF(q, (o) => cungTap(tapLK(o), ds)); } },
  { has: "Mệnh đề nào sau đây đúng?", right: (q) => theoF(q, (o) => { assert.ok(MENH_DE_LUONG_TU[o], "chưa có trong bảng: " + o); return MENH_DE_LUONG_TU[o](); }) },
  { has: "Có bao nhiêu số nguyên thuộc phần bù của A trong B?", right: (q) => { const m = /A = ([[(].+?[)\]]) và B = ([[(].+?[)\]])\./.exec(q.q), A = tapR(m[1]), B = tapR(m[2]);
    const Z = Array.from({ length: 201 }, (_, i) => F(i - 100)); assert.ok(diemThu(A.mut.concat(B.mut)).every((x) => !A.thuoc(x) || B.thuoc(x)), "A ⊂ B");
    return Z.filter((x) => B.thuoc(x) && !A.thuoc(x)).length; } },
  { has: "Cho hai tập hợp A = [m; m + 4] và B = (−1; 8), với m là tham số", right: (q) => { const B = tapR("(−1; 8)"), [k] = soTrongDe(q, /\[m; m \+ (\d+)\]/);
    return Array.from({ length: 401 }, (_, i) => F(i - 200)).filter((m) => B.thuoc(m) && B.thuoc(add(m, k))).length; } },
  { has: "mỗi bạn đăng kí ít nhất một trong hai hoạt động vẽ tranh, làm gốm", right: (q) => { const [n, v, g] = soTrongDe(q, /có (\d+) bạn, mỗi bạn.*Có (\d+) bạn đăng kí vẽ tranh và (\d+) bạn đăng kí làm gốm/).map(toNum); return v - (v + g - n); } },

  /* Bài 3–4: bất phương trình, hệ bất phương trình bậc nhất hai ẩn */
  { has: "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?", right: (q) => theoF(q, laBPTBacNhatHaiAn) },
  { has: "Cho hệ bất phương trình {x ≥ 0; y ≥ 0; x + 2y ≤ 10; 3x + y ≤ 15}", right: (q) => { const H = he(/(\{.+?\})\./.exec(q.q)[1]); return yTF(q, (s) => { let m;
    if ((m = /^Cặp số (\(.+\)) là một nghiệm của hệ$/.exec(s))) return thoaHe(H, diemXY(m[1]));
    if ((m = /^Miền nghiệm của hệ là một (tam giác|tứ giác)$/.exec(s))) return biChan(H) && dinhMien(H).length === (m[1] === "tam giác" ? 3 : 4);
    if ((m = /^Giá trị lớn nhất của F\(x; y\) = (\d+)x \+ (\d+)y trên miền nghiệm của hệ bằng (\d+)$/.exec(s))) return eq(cucTriF(H, fr(m[1]), fr(m[2]), 1).v, fr(m[3]));
    throw new Error("không đọc được " + s); }); } },
  { has: "Một xưởng mộc làm bàn và ghế", essay: (q) => { const [c1, l1, c2, l2, C, Lr, p1, p2] = soTrongDe(q, /bàn cần (\d+) giờ cắt gỗ và (\d+) giờ lắp ráp; mỗi chiếc ghế cần (\d+) giờ cắt gỗ và (\d+) giờ lắp ráp\. Mỗi ngày xưởng có nhiều nhất (\d+) giờ cắt gỗ và (\d+) giờ lắp ráp\. Tiền lãi là (\d+) nghìn đồng mỗi chiếc bàn và (\d+) nghìn đồng/);
    const H = [bpt("x ≥ 0"), bpt("y ≥ 0"), { a: c1, b: c2, c: neg(C), op: "<=" }, { a: l1, b: l2, c: neg(Lr), op: "<=" }], best = cucTriF(H, p1, p2, 1), D = dinhMien(H);
    const dt = (P) => "(" + P.map((x) => fmtSo(x)).join("; ") + ")";
    essayCheck(q, ["{x ≥ 0; y ≥ 0; 2x + y ≤ 14; x + 2y ≤ 16}", ...D.map((P) => (P[0].n === 0 && P[1].n === 0 ? "O(0; 0)" : dt(P))), thou(String(toNum(best.v)))], ["Đáp số: " + toNum(best.P[0]) + " chiếc bàn và " + toNum(best.P[1]) + " chiếc ghế, lãi " + thou(String(toNum(best.v))) + " nghìn đồng"]);
    assert.ok(eq(he("{x ≥ 0; y ≥ 0; 2x + y ≤ 14; x + 2y ≤ 16}")[2].c, H[2].c), "hệ trong thang chấm khớp số liệu"); } },
  { has: "Cặp số (x; y) nào sau đây là một nghiệm của bất phương trình 4x − y + 3 < 0?", right: (q) => { const h = bpt(/bất phương trình (.+)\?$/.exec(q.q)[1]); return theoF(q, (o) => thoaMan(h, diemXY(o))); } },
  { has: "Miền không bị gạch (kể cả biên) trong góc phần tư thứ nhất ở hình vẽ", right: (q) => { const D = doc(q, docMien, "miền nghiệm của hệ"); return theoF(q, (o) => khopMien(D, he(o))); } },
  { has: "Một tiệm bánh làm bánh mì ngọt và bánh bông lan theo mẻ", right: (q) => { const [b1, d1, l1, b2, d2, l2, B, Dg] = soTrongDe(q, /bánh mì ngọt cần (\d+) kg bột mì và (\d+) kg đường, lãi (\d+) nghìn đồng; mỗi mẻ bánh bông lan cần (\d+) kg bột mì và (\d+) kg đường, lãi (\d+) nghìn đồng\. Tiệm còn (\d+) kg bột mì và (\d+) kg đường/);
    const H = [bpt("x ≥ 0"), bpt("y ≥ 0"), { a: b1, b: b2, c: neg(B), op: "<=" }, { a: d1, b: d2, c: neg(Dg), op: "<=" }]; return cucTriF(H, l1, l2, 1).v; } },
  { has: "Phần không bị gạch (kể cả đường thẳng d) trong hình vẽ", right: (q) => { const D = doc(q, docMien, "nửa mặt phẳng"); return theoF(q, (o) => khopMien(D, [bpt(o)])); } },
  { has: "thuộc miền nghiệm của hệ bất phương trình {x − y ≤ 2; x + 3y ≥ 3}", right: (q) => { const H = he(/hệ bất phương trình (\{.+\})\?/.exec(q.q)[1]); return theoF(q, (o) => thoaHe(H, diemXY(o))); } },
  { has: "Tìm giá trị lớn nhất của biểu thức F(x; y) = 4x + 3y", right: (q) => { const [p, r] = soTrongDe(q, /F\(x; y\) = (\d+)x \+ (\d+)y/), H = he(/hệ bất phương trình (\{.+\})\./.exec(q.q)[1]); return cucTriF(H, p, r, 1).v; } },
  { has: "Cho bất phương trình 2x + y ≤ 6. Mỗi ý sau đúng hay sai?", right: (q) => { const h = bpt("2x + y ≤ 6"); return yTF(q, (s) => { let m;
    if ((m = /^Cặp số (\(.+\)) là một nghiệm của bất phương trình$/.exec(s))) return thoaMan(h, diemXY(m[1]));
    if (s === "Miền nghiệm của bất phương trình không chứa gốc toạ độ O") return !thoaMan(h, P2(0, 0));
    if ((m = /^Bờ của miền nghiệm là đường thẳng đi qua hai điểm (\(.+\)) và (\(.+\))$/.exec(s))) return [m[1], m[2]].every((t) => giaTri(h, diemXY(t)).n === 0);
    if ((m = /^Bất phương trình có đúng (\d+) nghiệm \(x; y\) với x, y là các số tự nhiên$/.exec(s))) { let d = 0; for (let x = 0; x <= 50; x++) for (let y = 0; y <= 50; y++) if (thoaMan(h, P2(x, y))) d++; return d === +m[1]; }
    throw new Error("không đọc được " + s); }); } },
  { has: "Bạn Hà làm thiệp và hoa giấy để bán gây quỹ", right: (q) => { const [g1, t1, g2, t2, G, T, l1, l2] = soTrongDe(q, /tấm thiệp cần (\d+) tờ giấy màu và (\d+) phút; mỗi bông hoa cần (\d+) tờ giấy màu và (\d+) phút\. Hà có (\d+) tờ giấy màu và nhiều nhất (\d+) phút\. Mỗi tấm thiệp lãi (\d+) nghìn đồng, mỗi bông hoa lãi (\d+) nghìn đồng/);
    const H = [bpt("x ≥ 0"), bpt("y ≥ 0"), { a: g1, b: g2, c: neg(G), op: "<=" }, { a: t1, b: t2, c: neg(T), op: "<=" }]; return cucTriF(H, l1, l2, 1).v; } },
  { has: "Một cửa hàng cần nhập ít nhất 60 thùng nước suối và 28 thùng nước cam", right: (q) => { const [S, Cm, s1, c1, f1, s2, c2, f2, k] = soTrongDe(q, /ít nhất (\d+) thùng nước suối và (\d+) thùng nước cam.*nhà cung cấp A chở (\d+) thùng nước suối và (\d+) thùng nước cam, phí (\d+) nghìn đồng; mỗi chuyến xe của nhà cung cấp B chở (\d+) thùng nước suối và (\d+) thùng nước cam, phí (\d+) nghìn đồng\. Mỗi nhà cung cấp chở nhiều nhất (\d+) chuyến/);
    const H = [bpt("x ≥ 0"), bpt("y ≥ 0"), { a: F(1), b: F(0), c: neg(k), op: "<=" }, { a: F(0), b: F(1), c: neg(k), op: "<=" }, { a: s1, b: s2, c: neg(S), op: ">=" }, { a: c1, b: c2, c: neg(Cm), op: ">=" }];
    const r = cucTriF(H, f1, f2, -1); assert.ok(isInt(r.P[0]) && isInt(r.P[1]), "phí nhỏ nhất đạt tại số chuyến nguyên"); return r.v; } },

  /* Bài 5–6: giá trị lượng giác, hệ thức lượng trong tam giác */
  { has: "Giá trị của tan 135° là", right: (q) => theoSo(q, giaTriLG("tan 135°")) },
  { has: "Tam giác PQR có PQ = 5, PR = 16 và góc P bằng 120°. Tính độ dài cạnh QR.", right: (q) => { const [b, c, A] = soTrongDe(q, /PQ = (\d+), PR = (\d+) và góc P bằng (\d+)°/); return sqrt(sub(add(mul(b, b), mul(c, c)), mul(mul(F(2), mul(b, c)), cosD(toNum(A))))); } },
  { has: "hai bên một đầm sen", right: (q) => { const [a, b, C] = soTrongDe(q, /CA = (\d+) m, CB = (\d+) m, góc ACB bằng (\d+)°/); return canhCos(a, b, C); } },
  { has: "Cho tam giác ABC có BC = 9 và góc A bằng 60°. Bán kính R", right: (q) => { const [a, A] = soTrongDe(q, /BC = (\d+) và góc A bằng (\d+)°/); return theoSo(q, div(a, mul(F(2), sinD(toNum(A))))); } },
  { has: "Tam giác ABC trong hình có AB = 8, BC = 15, CA = 13", right: (q) => { const T = doc(q, docTamGiac, "tam giác 8, 15, 13"), [c, a, b] = soTrongDe(q, /AB = (\d+), BC = (\d+), CA = (\d+)/).map(toNum);
    assert.deepEqual([T.canh.AB, T.canh.BC, T.canh.CA], [c, a, b], "số đo trong hình khớp đề bài"); const t = tamGiac3(a, b, c), cosB = div(F(a * a + c * c - b * b), F(2 * a * c));
    return yTF(q, (s) => { let m;
      if ((m = /^cos B = (.+)$/.exec(s))) return eq(cosB, fr(m[1]));
      if ((m = /^Diện tích tam giác ABC bằng (.+)$/.exec(s))) return gan(t.S, ev(m[1]));
      if ((m = /^Bán kính đường tròn ngoại tiếp tam giác ABC bằng (.+)$/.exec(s))) return gan(t.R, ev(m[1]));
      if ((m = /^Bán kính đường tròn nội tiếp tam giác ABC bằng (.+)$/.exec(s))) return gan(t.r, ev(m[1]));
      throw new Error("không đọc được " + s); }); } },
  { has: "thẳng hàng với chân tháp nước", right: (q) => { const [d, a1, a2] = soTrongDe(q, /cách nhau (\d+) m.*góc nâng lần lượt là (\d+)° \(từ D, xa tháp hơn\) và (\d+)° \(từ E\)/).map(toNum);
    // toạ độ: chân tháp ở gốc, E ở (−x, 0), D ở (−x − d, 0); h = x tan a2 = (x + d) tan a1
    const x = (d * Math.tan(a1 * RAD)) / (Math.tan(a2 * RAD) - Math.tan(a1 * RAD)); return x * Math.tan(a2 * RAD); } },
  { has: "Đẳng thức nào sau đây đúng?", right: (q) => theoF(q, (o) => { const m = /^(.+°) = (.+°)$/.exec(o); return gan(giaTriLG(m[1]), giaTriLG(m[2])); }) },
  { has: "Tam giác MNP có MN = 6, MP = 11 và góc M bằng 30°", right: (q) => { const [b, c, A] = soTrongDe(q, /MN = (\d+), MP = (\d+) và góc M bằng (\d+)°/); return theoSo(q, mul(mul(F(1, 2), mul(b, c)), sinD(toNum(A)))); } },
  { has: "Tam giác có độ dài ba cạnh là 9, 10, 17", right: (q) => { const [a, b, c] = soTrongDe(q, /ba cạnh là (\d+), (\d+), (\d+)/); const p = div(add(add(a, b), c), F(2)); return theoSo(q, sqrt(mul(mul(p, sub(p, a)), mul(sub(p, b), sub(p, c))))); } },
  { has: "Tam giác ABC có góc A bằng 60°, góc B bằng 75° và cạnh BC = 12", right: (q) => { const [A, B, a] = soTrongDe(q, /góc A bằng (\d+)°, góc B bằng (\d+)° và cạnh BC = (\d+)/).map(toNum); return (a * Math.sin(B * RAD)) / Math.sin(A * RAD); } },
  { has: "Từ cổng O của một khu du lịch có hai lối đi thẳng", right: (q) => { const [g, a, b] = soTrongDe(q, /góc giữa hai lối đi là (\d+)°\. Bạn Nam đi theo lối thứ nhất (\d+) km, bạn Việt đi theo lối thứ hai (\d+) km/); return canhCos(a, b, g); } },
  { has: "Một mảnh vườn hình tam giác có ba cạnh dài", right: (q) => { const [a, b, c] = soTrongDe(q, /ba cạnh dài (\d+) m, (\d+) m và (\d+) m/); const p = div(add(add(a, b), c), F(2)); return sqrt(mul(mul(p, sub(p, a)), mul(sub(p, b), sub(p, c)))); } },

  /* Bài 7–8: các khái niệm mở đầu, tổng và hiệu của hai vectơ */
  { has: "Cho hình bình hành ABCD như hình vẽ. Vectơ nào sau đây bằng vectơ AB?", right: (q) => { const P = doc(q, docHBH, "hình bình hành"); return theoBieuThucVec(q, P, bieuThucVec("vectơ AB", P)); } },
  { has: "Hình chữ nhật ABCD có hai cạnh AB = 8 và AD = 6", right: (q) => { const [a, b] = soTrongDe(q, /AB = (\d+) và AD = (\d+)/); const P = { A: P2(0, 0), B: [a, F(0)], C: [a, b], D: [F(0), b] }; return yTF(q, (s) => menhDeVec(s, P)); } },
  { has: "Hai xe cứu hộ cùng kéo một chiếc ô tô bị sa lầy", right: (q) => { const [f1, f2, g] = soTrongDe(q, /độ lớn (.+?) N và (.+?) N, hướng của hai lực hợp với nhau một góc (\d+)°/).map(toNum);
    return toNum(vLen([f1 + f2 * Math.cos(g * RAD), f2 * Math.sin(g * RAD)])); } },
  { has: "Cho ba điểm phân biệt A, B, C. Đẳng thức nào sau đây đúng?", right: (q) => theoF(q, (o) => [TG(), { A: P2(0, 0), B: P2(5, -4), C: P2(-2, 9) }].every((P) => dangThucVec(o, P))) },
  { has: "Cho tam giác ABC vuông tại A có AB = 8 và AC = 30. Tính |vectơ BA + vectơ BC|", right: (q) => { const [b, c] = soTrongDe(q, /AB = (\d+) và AC = (\d+)/); const P = { A: P2(0, 0), B: [b, F(0)], C: [F(0), c] }; return vLen(bieuThucVec("vectơ BA + vectơ BC", P)); } },
  { has: "Một máy bay bay theo hướng bắc với vận tốc 300 km/h", right: (q) => { const [v, g] = soTrongDe(q, /vận tốc (\d+) km\/h so với không khí; gió thổi theo hướng đông với vận tốc (\d+) km\/h/); const t = toNum(vLen([g, v]));
    return theoF(q, (o) => { const m = /^(Khoảng )?([\d,]+) km\/h$/.exec(o); return m[1] ? Math.abs(lamTron(t, 1) - toNum(fr(m[2]))) < 1e-9 : gan(t, fr(m[2])); }); } },
  { has: "Trên lưới ô vuông trong hình vẽ, vectơ nào cùng hướng với vectơ a?", right: (q) => { const V = doc(q, docVecLuoi, "vectơ trên lưới"), a = vecCua(V, "a");
    return theoF(q, (o) => { const u = vecCua(V, /^vectơ ([a-z])$/.exec(o)[1]); return eq(cross0(a, u), F(0)) && cmp(vDot(a, u), F(0)) > 0; }); } },
  { has: "Vectơ nào sau đây là vectơ đối của vectơ OA?", right: (q) => { const P = HBH4(); return theoBieuThucVec(q, P, vScale(bieuThucVec("vectơ OA", P), F(-1))); } },
  { has: "Cho năm điểm A, B, C, D, E. Tổng vectơ", right: (q) => { const P = { A: P2(0, 0), B: P2(3, 5), C: P2(-2, 7), D: P2(6, -1), E: P2(4, 9) }; return theoBieuThucVec(q, P, bieuThucVec(/Tổng (.+) bằng vectơ nào/.exec(q.q)[1], P)); } },
  { has: "Hình vuông ABCD có cạnh dài 4. Tính |vectơ AB + vectơ AC|", right: (q) => { const [a] = soTrongDe(q, /cạnh dài (\d+)/); const P = { A: P2(0, 0), B: [a, F(0)], C: [a, a], D: [F(0), a] }; return vLen(bieuThucVec("vectơ AB + vectơ AC", P)); } },
  { has: "Cho tam giác ABC vuông tại A có AB = 6 và AC = 8; M là trung điểm của BC", right: (q) => { const [b, c] = soTrongDe(q, /AB = (\d+) và AC = (\d+)/); const P = { A: P2(0, 0), B: [b, F(0)], C: [F(0), c] }; P.M = vScale(vAdd(P.B, P.C), F(1, 2)); // (−vectơ AM viết “− vectơ AM”)
    return vLen(bieuThucVec(/Tính \|(.+)\|\.$/.exec(q.q)[1], P)); } },
  { has: "Cho tam giác đều ABC có cạnh bằng 4 và trọng tâm G", right: (q) => { const [a] = soTrongDe(q, /cạnh bằng (\d+)/).map(toNum); const P = { A: [0, a * Math.sqrt(3) / 2], B: [-a / 2, 0], C: [a / 2, 0] }; P.G = [0, a * Math.sqrt(3) / 6];
    return vLen(bieuThucVec(/Tính \|(.+)\| \(/.exec(q.q)[1], P)); } },

  /* Bài 9: tích của một vectơ với một số */
  { has: "Trên lưới ô vuông trong hình vẽ, vectơ nào bằng −2 vectơ a?", right: (q) => { const V = doc(q, docVecLuoi, "vectơ trên lưới"), a = vecCua(V, "a"); return theoF(q, (o) => vEq(vecCua(V, /^vectơ ([a-z])$/.exec(o)[1]), vScale(a, F(-2)))); } },
  { has: "Điểm K thuộc cạnh AB sao cho AK = 2KB", right: (q) => { const P = TG(), [k] = soTrongDe(q, /AK = (\d+)KB/); const K = vAdd(P.A, vScale(vSub(P.B, P.A), div(k, add(k, F(1)))));
    const [x, y] = phanTich(vSub(K, P.C), vSub(P.A, P.C), vSub(P.B, P.C)); return sub(x, y); } },
  { has: "Điểm M thoả mãn vectơ MA + 2 vectơ MB + 2 vectơ MC = vectơ 0", right: (q) => { const P = TG(), [wb, wc] = soTrongDe(q, /vectơ MA \+ (\d+) vectơ MB \+ (\d+) vectơ MC = vectơ 0/);
    const M = vScale(vAdd(vAdd(P.A, vScale(P.B, wb)), vScale(P.C, wc)), div(F(1), add(add(F(1), wb), wc))); assert.ok(dangThucVec("vectơ MA + 2 vectơ MB + 2 vectơ MC = vectơ 0", Object.assign({}, P, { M })));
    const [x, y] = phanTich(vSub(M, P.A), vSub(P.B, P.A), vSub(P.C, P.A)); return add(x, y); } },
  { has: "Cho vectơ a có độ dài bằng 1,5. Độ dài của vectơ −4 vectơ a bằng", right: (q) => { const [L] = soTrongDe(q, /độ dài bằng ([\d,]+)\./); const a = [F(0), L]; return theoSo(q, vLen(vScale(a, F(-4)))); } },
  { has: "Cho hình bình hành ABCD có O là giao điểm của hai đường chéo. Mỗi ý sau đúng hay sai?", right: (q) => { const P = HBH4(); return yTF(q, (s) => menhDeVec(s, P)); } },
  { has: "Cho tam giác ABC có trọng tâm G. Gọi M, N, P lần lượt là trung điểm", essay: (q) => {
    [TG(), { A: P2(0, 0), B: P2(9, 2), C: P2(4, 7) }].forEach((P) => { P.M = vScale(vAdd(P.B, P.C), F(1, 2)); P.N = vScale(vAdd(P.C, P.A), F(1, 2)); P.P = vScale(vAdd(P.A, P.B), F(1, 2)); P.G = vScale(vAdd(vAdd(P.A, P.B), P.C), F(1, 3));
      assert.ok(dangThucVec("vectơ AM + vectơ BN + vectơ CP = vectơ 0", P) && dangThucVec("vectơ GM + vectơ GN + vectơ GP = vectơ 0", P)); });
    essayCheck(q, ["vectơ AM = 1/2 (vectơ AB + vectơ AC)", "vectơ AM + vectơ BN + vectơ CP = vectơ 0", "vectơ GA + vectơ GB + vectơ GC = vectơ 0"], ["Đáp số: a) vectơ AM + vectơ BN + vectơ CP = vectơ 0; b) vectơ GM + vectơ GN + vectơ GP = vectơ 0"]); } },
  { has: "Cho đoạn thẳng AB có trung điểm I và một điểm M cách I một khoảng 4,5 cm", right: (q) => { const [d] = soTrongDe(q, /cách I một khoảng ([\d,]+) cm/); const P = { A: P2(-5, 0), B: P2(5, 0), I: P2(0, 0), M: [F(0), d] };
    return theoF(q, (o) => gan(vLen(bieuThucVec("vectơ MA + vectơ MB", P)), fr(o.replace(/ cm$/, "")))); } },
  { has: "Điểm M thuộc đoạn thẳng AB sao cho MA = 2MB", right: (q) => { const P = { A: P2(0, 0), B: P2(6, 3) }; P.M = vAdd(P.A, vScale(vSub(P.B, P.A), F(2, 3))); return theoF(q, (o) => dangThucVec(o, P)); } },
  { has: "Ba điểm phân biệt A, B, C thoả mãn vectơ AB = −3 vectơ AC", right: (q) => { const P = { A: P2(0, 0), C: P2(2, 1) }; P.B = vAdd(P.A, vScale(vSub(P.C, P.A), F(-3)));
    const giua = (X, Y, Z) => eq(cross0(vSub(Y, X), vSub(Z, X)), F(0)) && cmp(vDot(vSub(Y, X), vSub(Z, X)), F(0)) < 0;
    return theoF(q, (o) => { let m; if ((m = /^Điểm ([A-Z]) nằm giữa hai điểm ([A-Z]) và ([A-Z])$/.exec(o))) return giua(P[m[1]], P[m[2]], P[m[3]]); if (o === "Ba điểm A, B, C không thẳng hàng") return !eq(cross0(vSub(P.B, P.A), vSub(P.C, P.A)), F(0)); throw new Error(o); }); } },
  { has: "lấy điểm D trên cạnh BC sao cho BD = 2DC; gọi I là trung điểm của AD", right: (q) => { const P = TG(), D = vAdd(P.B, vScale(vSub(P.C, P.B), F(2, 3))), I = vScale(vAdd(P.A, D), F(1, 2));
    const [x, y] = phanTich(vSub(I, P.B), vSub(P.A, P.B), vSub(P.C, P.B)); return add(x, y); } },
  { has: "Điểm M nằm trên cạnh BC của tam giác ABC và vectơ AM = 2/5 · vectơ AB + k · vectơ AC", right: (q) => { const [h] = soTrongDe(q, /vectơ AM = (\d+\/\d+) · vectơ AB/); const P = TG();
    // M = A + h·AB + k·AC thuộc đường thẳng BC: vectơ BM cùng phương vectơ BC (tìm k bằng cách giải phương trình bậc nhất)
    const f = (k) => cross0(vSub(vAdd(vAdd(P.A, vScale(vSub(P.B, P.A), h)), vScale(vSub(P.C, P.A), k)), P.B), vSub(P.C, P.B)), f0 = f(F(0)), f1 = f(F(1)); const k = div(neg(f0), sub(f1, f0));
    const M = vAdd(vAdd(P.A, vScale(vSub(P.B, P.A), h)), vScale(vSub(P.C, P.A), k)); assert.ok(cmp(vDot(vSub(M, P.B), vSub(M, P.C)), F(0)) <= 0, "M không thuộc cạnh BC"); return k; } },
  { has: "Tìm k để ba điểm M, N, G thẳng hàng", right: (q) => { const [h] = soTrongDe(q, /vectơ AM = (\d+\/\d+) · vectơ AB/); const P = TG(), G = vScale(vAdd(vAdd(P.A, P.B), P.C), F(1, 3)), M = vAdd(P.A, vScale(vSub(P.B, P.A), h));
    const f = (k) => cross0(vSub(G, M), vSub(vAdd(P.A, vScale(vSub(P.C, P.A), k)), M)), f0 = f(F(0)), f1 = f(F(1)); return div(neg(f0), sub(f1, f0)); } },

  /* Bài 10–11: vectơ trong mặt phẳng toạ độ, tích vô hướng */
  { has: "cho hai điểm M(3; −2) và N(−1; 5). Toạ độ của vectơ MN là", right: (q) => { const P = diemDe(q.q); return theoVec(q, vSub(P.N, P.M)); } },
  { has: "cho vectơ a = (−20; 21). Độ dài của vectơ a bằng", right: (q) => theoSo(q, vLen(vecDe(q.q).a)) },
  { has: "cho ba điểm A(−1; 2), B(3; 4), C(1; −2). Mỗi ý sau đúng hay sai?", right: (q) => { const P = diemDe(q.q); return yTF(q, (s) => menhDeToaDo(s, P)); } },
  { has: "một chiếc flycam bay thẳng đều từ vị trí A(−3; 4)", right: (q) => { const P = diemDe(q.q), v = vec(/theo vectơ v = (\(.+?\))\./.exec(q.q)[1]); return div(vDot(vSub(P.H, P.A), v), vDot(v, v)); } },
  { has: "cho A(−5; 9) và B(3; −1). Trung điểm I của AB có toạ độ là", right: (q) => { const P = diemDe(q.q); return theoVec(q, vScale(vAdd(P.A, P.B), F(1, 2))); } },
  { has: "cho hai vectơ u = (3; −2) và v = (5; 4). Tích vô hướng", right: (q) => { const V = vecTen(q.q); return theoSo(q, vDot(V.u, V.v)); } },
  { has: "góc giữa hai vectơ a = (1; 2) và b = (−3; −1) bằng bao nhiêu độ?", right: (q) => { const V = vecTen(q.q); return goc0(gocVec(V.a, V.b)); } },
  { has: "tính diện tích tam giác có ba đỉnh A(−2; 1), B(4; 3), C(−1; 9)", right: (q) => { const P = diemDe(q.q); return dienTichDG([P.A, P.B, P.C]); } },
  { has: "tam giác ABC có các đỉnh A(2; −1), B(−4; 5), C(11; 5). Trọng tâm G", right: (q) => { const P = diemDe(q.q); return theoVec(q, vScale(vAdd(vAdd(P.A, P.B), P.C), F(1, 3))); } },
  { has: "vectơ u = 6 vectơ j − 2 vectơ i có toạ độ là", right: (q) => theoVec(q, bieuThucVec(/vectơ u = (.+) có toạ độ/.exec(q.q)[1], {}, { i: P2(1, 0), j: P2(0, 1) })) },
  { has: "cặp vectơ nào sau đây vuông góc với nhau?", right: (q) => theoF(q, (o) => { const m = /^(\(.+?\)) và (\(.+?\))$/.exec(o); return vDot(vec(m[1]), vec(m[2])).n === 0; }) },
  { has: "Cho hai vectơ a, b có |vectơ a| = 4, |vectơ b| = 5 và góc giữa hai vectơ bằng 120°", right: (q) => { const [a, b, g] = soTrongDe(q, /\|vectơ a\| = (\d+), \|vectơ b\| = (\d+) và góc giữa hai vectơ bằng (\d+)°/); return theoSo(q, mul(mul(a, b), cosD(toNum(g)))); } },
  { has: "A, B, C là ba đỉnh của hình bình hành ABCD (toạ độ các điểm là số nguyên)", right: (q) => { const D = doc(q, docDiemLuoi, "ba đỉnh hình bình hành"), P = {}; Object.entries(D).forEach(([k, v]) => { P[k] = v.map((x) => F(x)); });
    return theoVec(q, vSub(vAdd(P.A, P.C), P.B)); } },
  { has: "cho hai vectơ a = (m; 3) và b = (4; −2), với m là tham số", right: (q) => { const m = /a = \(m; (−?\d+)\) và b = \((−?\d+); (−?\d+)\)/.exec(q.q); const [a2, b1, b2] = [m[1], m[2], m[3]].map(fr); return div(neg(mul(a2, b2)), b1); } },
  { has: "Điểm M nằm trên trục hoành và cách đều hai điểm A, B", right: (q) => { const P = diemDe(q.q), [x1, y1] = P.A, [x2, y2] = P.B;
    return div(sub(add(mul(x2, x2), mul(y2, y2)), add(mul(x1, x1), mul(y1, y1))), mul(F(2), sub(x2, x1))); } },
  { has: "một camera an ninh đặt tại gốc toạ độ O", right: (q) => { const P = diemDe(q.q); return gocVec(P.A, P.B); } },

  /* Bài 12–13: số gần đúng, các số đặc trưng đo xu thế trung tâm */
  { has: "Cho số gần đúng a = 5,2463 với độ chính xác d = 0,003", right: (q) => { const [a, d] = soTrongDe(q, /a = ([\d,]+) với độ chính xác d = ([\d,]+)\./); const r = quyTron(a, d); return theoF(q, (o) => eq(fr(o), r)); } },
  { has: "Thời gian (phút) hoàn thành một bài tập của 8 bạn", right: (q) => theoSo(q, trungVi(mauDe(q))) },
  { has: "điểm bài kiểm tra Toán của 30 học sinh lớp 10C", right: (q) => { const b = doc(q, docBang, "bảng điểm"); const xs = moRong(b.gt, b.ts); assert.equal(xs.length, +/của (\d+) học sinh/.exec(q.q)[1]); return tb(xs); } },
  { has: "Năm 2026, một bảo tàng đón 47 815 lượt khách", right: (q) => { const [a] = soTrongDe(q, /đón (\d+ \d{3}) lượt/); return theoF(q, (o) => eq(fr(o), F(lamTron(a, -2)))); } },
  { has: "số anh chị em ruột của mỗi bạn lớp 10B. Mốt", right: (q) => { const b = doc(q, docBang, "bảng anh chị em"); const m = mot(moRong(b.gt, b.ts)); assert.equal(m.length, 1); return theoSo(q, m[0]); } },
  { has: "Số giờ ngủ mỗi đêm của 9 bạn trong một nhóm", right: (q) => { const xs = mauDe(q); assert.equal(xs.length, 9); return yTF(q, (s) => menhDeTK(s, xs)); } },
  { has: "Số giờ tự học trong một tuần của 6 bạn", right: (q) => theoSo(q, tb(mauDe(q))) },
  { has: "Một sợi dây có chiều dài thực là 152,83 cm", right: (q) => { const [a, b] = soTrongDe(q, /chiều dài thực là ([\d,]+) cm, bạn Minh đo được ([\d,]+) cm/); const d = sub(a, b); return theoF(q, (o) => eq(fr(o.replace(/ cm$/, "")), d.n < 0 ? neg(d) : d)); } },
  { has: "Kết quả đo chiều dài một căn phòng được ghi là 6,40 m ± 0,02 m", right: (q) => { const [a, d] = soTrongDe(q, /là ([\d,]+) m ± ([\d,]+) m/); const r = mul(div(d, a), F(100)); return theoF(q, (o) => /%$/.test(o) && eq(fr(o.replace("%", "")), r)); } },
  { has: "Cho mẫu số liệu: 3; 5; 6; 8; 9; 10; 12; 13; 15; 16; 18. Tứ phân vị thứ nhất", right: (q) => theoSo(q, tuPhanVi(mau(/mẫu số liệu: ([\d; ]+)\./.exec(q.q)[1]))[0]) },
  { has: "Số trung bình của mẫu số liệu 6; 8; x; 11; 9 bằng 8,4", right: (q) => { const m = /mẫu số liệu (.+) bằng ([\d,]+)\./.exec(q.q), t = m[1].split("; "), biet = t.filter((s) => s !== "x").map(fr); return sub(mul(fr(m[2]), F(t.length)), tong(biet)); } },
  { has: "Số lượt xem (nghìn lượt) của 7 video", right: (q) => { const xs = mauDe(q), bt = batThuong(xs); assert.ok(bt.length === 1 && cmp(bt[0], tb(xs)) > 0 && cmp(tb(xs), trungVi(xs)) > 0, "mẫu có đúng một giá trị lớn bất thường kéo số trung bình lên");
    return theoF(q, (o) => o === "Trung vị, vì mẫu có một giá trị lớn hơn hẳn các giá trị khác"); } },

  /* Bài 14: các số đặc trưng đo độ phân tán */
  { has: "Giá (nghìn đồng) của một kilôgam cải ngọt ở 7 chợ", right: (q) => theoSo(q, bienThien(mauDe(q))) },
  { has: "Số lỗi chính tả trong 5 bài viết của bạn Hưng", right: (q) => phuongSai(mauDe(q)) },
  { has: "Khối lượng (gam) của 5 gói kẹo do hai máy đóng gói", right: (q) => { const m1 = mau(/Máy I: ([\d; ]+)\./.exec(q.q)[1]), m2 = mau(/Máy II: ([\d; ]+)\./.exec(q.q)[1]);
    assert.ok(eq(tb(m1), tb(m2)), "khối lượng trung bình bằng nhau"); const II = cmp(phuongSai(m2), phuongSai(m1)) < 0;
    return theoF(q, (o) => o.startsWith("Máy " + (II ? "II" : "I") + " đóng gói đều hơn, vì độ lệch chuẩn khối lượng các gói của máy " + (II ? "II" : "I") + " nhỏ hơn")); } },
  { has: "Một mẫu số liệu có phương sai s² = 6,25", right: (q) => theoSo(q, sqrt(fr(/s² = ([\d,]+)\./.exec(q.q)[1]))) },
  { has: "Số sản phẩm một tổ làm được trong 10 ngày", right: (q) => { const xs = mauDe(q); assert.equal(xs.length, 10); return yTF(q, (s) => menhDeTK(s, xs)); } },
  { has: "Một mẫu số liệu gồm 5 số có số trung bình bằng 10 và phương sai bằng 4", right: (q) => { const [n, m, v, x] = soTrongDe(q, /gồm (\d+) số có số trung bình bằng (\d+) và phương sai bằng (\d+)\. Thêm số (\d+)/);
    // tổng bình phương độ lệch so với số trung bình cũ; thêm x thì số trung bình mới m′, dùng Σ(xᵢ − m′)² = Σ(xᵢ − m)² + n(m − m′)²
    const n2 = add(n, F(1)), m2 = div(add(mul(m, n), x), n2), S = add(add(mul(v, n), mul(n, mul(sub(m, m2), sub(m, m2)))), mul(sub(x, m2), sub(x, m2))); return div(S, n2); } },
  { has: "Một mẫu số liệu có các tứ phân vị Q₁ = 13, Q₂ = 16, Q₃ = 21", right: (q) => { const [q1, , q3] = soTrongDe(q, /Q₁ = (\d+), Q₂ = (\d+), Q₃ = (\d+)/); return theoSo(q, sub(q3, q1)); } },
  { has: "Phương sai của mẫu số liệu 2; 4; 6; 8 bằng", right: (q) => { const xs = mau(/mẫu số liệu ([\d; ]+) bằng/.exec(q.q)[1]); assert.ok(q.o.some((o) => eq(ev(o), div(mul(phuongSai(xs), F(xs.length)), F(xs.length - 1)))), "có lựa chọn sai là phép chia cho n − 1"); return theoSo(q, phuongSai(xs)); } },
  { has: "Số bàn thắng của đội bóng trường em trong 5 trận", right: (q) => doLechChuan(mauDe(q)) },
  { has: "Số phút tập thể dục mỗi ngày của bạn Long trong 10 ngày", right: (q) => tuPhanViKhoang(mauDe(q)) },
  { has: "Bỏ đi giá trị bất thường của mẫu số liệu, tính số trung bình", right: (q) => { const xs = mauDe(q), bt = batThuong(xs); assert.ok(bt.length >= 1); return tb(xs.filter((x) => !bt.some((y) => eq(x, y)))); } },
  { has: "Mẫu số liệu này có bao nhiêu giá trị bất thường?", right: (q) => batThuong(mauDe(q)).length },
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
// số đề, số câu lấy từ danh mục: đề cố định là các đề trong from của đề ngẫu nhiên, mọi đề cố định cuối kì I của file đều ở đó
const pool = bank(POOL), DE = pool.pool.from, mine = pool.questions.filter((q) => q.src === POOL);
assert.deepEqual(BANKS.filter((b) => b.file === "10-toan.js" && /^toan10-ck1-de\d+$/.test(b.id)).map((b) => b.id), DE, "đề cố định cuối kì I nào cũng phải ở from của " + POOL);
for (const id of DE) { const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, b.n); run(id, b.questions); }
run(POOL, mine);
assert.equal(dung.size, CHECKS.length, "có mục kiểm tra không khớp câu nào: " + CHECKS.filter((c) => !dung.has(c.has)).map((c) => c.has).join(" | "));
// hình nào cũng được đọc lại; chữ trong hình vừa khung, không đè nhau; đủ các loại hình lời giao việc yêu cầu
const hinh = pool.questions.filter((q) => q.svg);
assert.equal(hinh.filter((q) => hinhDaDoc.has(q.svg)).length, hinh.length, "hình nào cũng được đọc lại");
hinh.forEach((q) => chuHinh(q.svg, q.q.slice(0, 40)));
{ const loai = (re) => new Set(hinh.filter((q) => re.test(q.svg)).map((q) => q.svg)).size;
  assert.ok(loai(/<title>Biểu đồ Ven/) >= 1 && loai(/<title>(Miền|Nửa mặt phẳng)[^<]*(gạch|bị gạch)/) >= 2 && loai(/<title>Tam giác ABC có/) >= 1 && loai(/<title>Các vectơ [^<]*lưới ô vuông/) >= 2
    && loai(/<title>(Hình bình hành ABCD|Ba đỉnh A, B, C của hình bình hành)/) >= 2 && loai(/<title>Bảng tần số/) >= 2,
    "thiếu loại hình: biểu đồ Ven, miền nghiệm gạch bỏ, tam giác có số đo, vectơ trên lưới, hình bình hành, bảng tần số"); }

/* ---------- tự thử các bộ đọc với giá trị biết trước và với câu, hình cố ý viết sai ---------- */
{
  const t = (x) => (isR(x) ? x.n + "/" + x.d : x);
  assert.deepEqual([quyTron(fr("1,2345"), fr("0,002")), quyTron(fr("581 268"), fr("200")), quyTron(fr("2,53"), fr("0,01"))].map(t), ["123/100", "581000/1", "5/2"]);
  assert.deepEqual(tuPhanVi(mau("7; 8; 11; 13; 15; 16; 18; 20; 21")).map(t), ["19/2", "15/1", "19/1"]); // n lẻ: không gồm Q₂
  assert.deepEqual([phuongSai(mau("43; 45; 46; 41; 40"))].map(t), ["26/5"]); // chia n (sách: s² = 5,2)
  assert.deepEqual(batThuong(mau("0; 340; 70; 140; 200; 180; 210; 150; 100; 130; 140; 180; 190; 160; 290; 50; 220; 180; 200; 210")).map(t), ["0/1", "340/1"]);
  assert.ok(laBPTBacNhatHaiAn("x ≥ 0") && !laBPTBacNhatHaiAn("x² + y < 4") && !laBPTBacNhatHaiAn("2x + 3/y ≥ 1"));
  assert.deepEqual(dinhMien(he("{x ≥ 0; y ≥ 0; x + y ≤ 100; 2x + y ≤ 120}")).length, 4);
  assert.ok(eq(cucTriF(he("{x ≥ 0; y ≥ 0; x + y ≤ 100; 2x + y ≤ 120}"), F(7, 2), F(2), 1).v, F(230)));
  assert.equal(phuDinh("∀n ∈ ℕ, n · 1 = n"), "∃n ∈ ℕ, n · 1 ≠ n");
  assert.ok(dungMoiM("vectơ MA + vectơ MC = vectơ MB + vectơ MD", HBH4()) && !dungMoiM("vectơ MA + vectơ MB = vectơ MC + vectơ MD", HBH4()));
  // bộ đọc hình bắt được hình vẽ sai
  const tim = (has) => pool.questions.find((q) => q.q.includes(has));
  const qM = tim("Phần không bị gạch (kể cả đường thẳng d)"), D = docMien(qM.svg, "thử");
  assert.ok(khopMien(D, [bpt("3x + 2y ≤ 6")]) && !khopMien(D, [bpt("3x + 2y ≥ 6")]) && !khopMien(D, [bpt("3x + 2y < 6")]));
  const bot = Object.assign({}, D, { gach: D.gach.filter((l) => (l.a[0] + l.b[0]) / 2 < 2.5) }); assert.ok(!khopMien(bot, [bpt("3x + 2y ≤ 6")]), "thiếu nét gạch thì bộ đọc phải báo");
  const qV = tim("Biểu đồ Ven trong hình"); assert.throws(() => docVen(qV.svg.replace(/>6<\/text>/, ">6</text><text x=\"152\" y=\"60\" text-anchor=\"middle\">2</text>"), "thử", "N", "T"), /hai số cùng một phần/);
  const qT = tim("Tam giác ABC trong hình có AB = 8, BC = 15, CA = 13"); assert.throws(() => docTamGiac(qT.svg.replace(/>15<\/text>/, ">17</text>"), "thử"), /không vẽ đúng tỉ lệ/);
  const qL = tim("vectơ nào cùng hướng với vectơ a");
  assert.throws(() => docVecLuoi(qL.svg.replace(/(<line x1=")([\d.]+)(" y1="[\d.]+" x2="[\d.]+" y2="[\d.]+" stroke="acc")/, (m, a, x, b) => a + (+x + 26) + b), "thử"), /mũi tên lệch thân/);
}

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M), CHU_DE = Object.keys(M);
// kì thi ck1-l10 gắn đủ ba mã, phạm vi ghi từng môn (Toán: Bài 1–14, trọng tâm Bài 7–14)
{ const ev = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l10"); assert.ok(ev, "thiếu kì thi ck1-l10");
  DE.concat(POOL).forEach((id) => assert.ok(ev.banks.includes(id), "ck1-l10 chưa gắn " + id));
  assert.ok(ev.scope.startsWith("Toán: Bài 1–14, trọng tâm Bài 7–14. "), "phạm vi Toán của ck1-l10"); }
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => cells.reduce((s, v) => s + v[k], 0)), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// tám chủ đề theo tên bài, chương của Toán 10 tập một (Bài 1–2; 3–4; 5–6; 7–8; 9; 10–11; 12–13; 14)
const CHUONG_I_III = ["Mệnh đề và tập hợp", "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn", "Hệ thức lượng trong tam giác"];
const CHUONG_IV_V = ["Các khái niệm mở đầu. Tổng và hiệu của hai vectơ", "Tích của một vectơ với một số", "Vectơ trong mặt phẳng toạ độ. Tích vô hướng của hai vectơ",
  "Số gần đúng và sai số. Các số đặc trưng đo xu thế trung tâm", "Các số đặc trưng đo độ phân tán"];
assert.deepEqual(CHU_DE, CHUONG_I_III.concat(CHUONG_IV_V), "tám chủ đề theo thứ tự bài của sách");
const nhomCD = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhomCD(CHUONG_I_III), nhomCD(CHUONG_IV_V)], [9, 16], "Chương I–III khoảng một phần ba (9 câu), Chương IV–V hai phần ba (16 câu)");
DE.concat(POOL).forEach((id) => { const nt = bank(id).note; assert.ok(nt.includes("Bài 1–14") && nt.includes("Bài 7–14") && nt.includes("chỉ kiểm tra đến Chương IV") && nt.includes("xem đề cương"), id + ": lời dặn ghi phạm vi, trọng tâm, cách bỏ qua phần chưa học");
  assert.ok(!/ma trận|cấu trúc đề|Có lời giải|chủ đề ghi theo|\d+ câu/i.test(nt), id + ": lời dặn không ghi số câu, ma trận, chữ dặn người làm đề (X86)"); });
CHU_DE.forEach((t) => assert.ok(("chu-de:10:toan:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
// hai đề cố định chia đúng ma trận; câu riêng gấp đôi ma trận
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => mine.filter((q) => q.topic === t && q.lv === l).length), v.map((k) => 2 * k), "câu riêng không gấp đôi ma trận ở chủ đề " + t));
assert.ok(pool.questions.every((q) => M[q.topic]), "mọi câu đều có chủ đề trong ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ; câu riêng ở ô ma trận không rút thì không bao giờ được rút
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  if (!k) { assert.equal(have.length, 0, `ô (${t}, mức ${i + 1}) không rút mà có câu`); return; }
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
// học kì I chưa có ở kho nào khác của khối 10: chủ đề nào cũng đủ 10 câu chấm tự động ngay trong kho này
const tuDong = (t) => pool.questions.filter((q) => q.topic === t && q.type !== "essay").length;
CHU_DE.forEach((t) => assert.ok(tuDong(t) >= 10, "chủ đề “" + t + "” chỉ có " + tuDong(t) + " câu chấm tự động trong kho cuối kì I"));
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
CHU_DE.forEach((t) => { const tb_ = Quiz.topicBank(BANKS.filter((b) => b.grade === 10 && b.subject === "Toán"), t, { grade: 10, subject: "Toán" }); assert.ok(tb_ && tb_.questions.length >= Quiz.TOPIC_N, "Ôn chủ đề “" + t + "” thiếu câu"); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/10-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "10-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; như tests/toan10-ck2.js) giữa hai câu rút được cùng lúc. Đề ngẫu nhiên rút một câu mỗi
   ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu của kho, trừ cặp có câu tự luận nằm cùng một ô
   rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đáp án là số nguyên (từ 10), số thập phân, phân số, số âm chỉ
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”); đáp án bằng chữ có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), (q.rubric || []).map((c) => c.c)).map(String);
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|√|π|\\(|\\p{L}|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]|\\s*[·+−:](?:\\s|\\d|\\())"; // số đứng trước chữ, ngoặc là hệ số, thừa số
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + SAU, "u").test(s);
const cungLuc = (p, q) => p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const ten = new Map();
DE.forEach((id) => bank(id).questions.forEach((q, i) => ten.set(q.q, id.replace("toan10-ck1-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q.q, "own#" + (i + 1)));
const NOTES = [...new Set([...DE, POOL].map((id) => bank(id).note))].map((s, i) => ({ q: "note" + i, x: s, topic: "note", type: "note", lv: 0 }));
NOTES.forEach((nt) => ten.set(nt.q, nt.q));
const doLo = (qs, name, them = [], cap = () => true) => {
  const lo_ = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them_ = (a) => { a = String(a).replace(/-/g, "−");
      if (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a)) so_.push(val(a.split(/ (?=[^\d\s])/)[0]));
      else if (/^−?\d[\d ,/]*(?: [^\d\s]+)?$/.test(a) || /^−?\d*√\d+$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 3) cum.push(a); };
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so_.push(val(x)));
    else if (q.type === "num") them_(typeof q.ans === "number" ? (Number.isInteger(q.ans) ? thou(String(q.ans)) : fmtDec(F(Math.round(q.ans * 100), 100))) : q.ans); else if (q.type === "mc") them_(q.o[0]);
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
// đã xem (Phiên N10-ck1-toan)
const DA_XEM = [
  // tên vectơ (vectơ b, vectơ u) là đáp án câu đọc hình trên lưới, có mặt ở câu khác chỉ vì cùng cách đặt tên
  "own#34 lộ đáp án own#19: vectơ b", "de2#18 lộ đáp án own#19: vectơ b", "own#32 lộ đáp án de1#13: vectơ u", "de2#17 lộ đáp án de1#13: vectơ u",
  // dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 kí hiệu của đáp án là tập hợp, toạ độ, đẳng thức vectơ): số cho sẵn,
  // số trong phép tính của lời giải, khoảng (−1; 2] khác điểm (−1; 2), mảnh bất phương trình, đẳng thức vectơ khác, chữ chung của đề bài
  // (“chia hết cho”, “độ lệch chuẩn”, “giá trị lớn”); đã xem tay, không lộ
  "toan10-ck1-de1#14 → toan10-ck1-de1#7: -1", "toan10-ck1-de1#5 → toan10-ck1-de1#23: 9", "toan10-ck1-de1#24 → toan10-ck1-de1#23: 9", "toan10-ck1-de2#13 → toan10-ck1-de2#3: 6",
  "toan10-ck1-de2#19 → toan10-ck1-de2#3: 6", "toan10-ck1-de2#22 → toan10-ck1-de2#3: 6", "toan10-ck1-de2#2 → toan10-ck1-de2#4: −1 2", "toan10-ck1-de2#16 → toan10-ck1-de2#4: −1 2",
  "toan10-ck1-de2#14 → toan10-ck1-de2#10: vectơ ab =", "toan10-ck1-de2#14 → toan10-ck1-de2#10: = vectơ cb", "toan10-ck1-de2#15 → toan10-ck1-de2#10: vectơ ca +", "toan10-ck1-de2#15 → toan10-ck1-de2#10: ca + vectơ",
  "toan10-ck1-de2#19 → toan10-ck1-de2#10: vectơ ab =", "toan10-ck1-de2#3 → toan10-ck1-de2#13: 6", "toan10-ck1-de2#19 → toan10-ck1-de2#13: 6", "toan10-ck1-de2#22 → toan10-ck1-de2#13: 6",
  "toan10-ck1-de2#22 → toan10-ck1-de2#17: 7", "toan10-ck1-de2#8 → toan10-ck1-de2#21: 1", "toan10-ck1-de2#15 → toan10-ck1-de2#21: 1", "toan10-ck1-de2#19 → toan10-ck1-de2#21: 1",
  "toan10-ck1-de2#20 → toan10-ck1-de2#21: 1", "toan10-ck1-ngau-nhien#5 → toan10-ck1-ngau-nhien#2: 1 2 3", "toan10-ck1-ngau-nhien#10 → toan10-ck1-ngau-nhien#2: 1 2 3", "toan10-ck1-ngau-nhien#6 → toan10-ck1-ngau-nhien#4: 6",
  "toan10-ck1-ngau-nhien#7 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#10 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#11 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#4: 6",
  "toan10-ck1-ngau-nhien#32 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#42 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#48 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#49 → toan10-ck1-ngau-nhien#4: 6",
  "toan10-ck1-ngau-nhien#50 → toan10-ck1-ngau-nhien#4: 6", "toan10-ck1-ngau-nhien#8 → toan10-ck1-ngau-nhien#5: 4", "toan10-ck1-ngau-nhien#9 → toan10-ck1-ngau-nhien#5: 4", "toan10-ck1-ngau-nhien#24 → toan10-ck1-ngau-nhien#5: 4",
  "toan10-ck1-ngau-nhien#30 → toan10-ck1-ngau-nhien#5: 4", "toan10-ck1-ngau-nhien#34 → toan10-ck1-ngau-nhien#5: 4", "toan10-ck1-ngau-nhien#34 → toan10-ck1-ngau-nhien#19: vectơ b", "toan10-ck1-ngau-nhien#28 → toan10-ck1-ngau-nhien#23: 5",
  "toan10-ck1-ngau-nhien#34 → toan10-ck1-ngau-nhien#23: 5", "toan10-ck1-ngau-nhien#46 → toan10-ck1-ngau-nhien#23: 5", "toan10-ck1-ngau-nhien#32 → toan10-ck1-ngau-nhien#26: = −2 vectơ", "toan10-ck1-ngau-nhien#37 → toan10-ck1-ngau-nhien#34: -10",
  "toan10-ck1-ngau-nhien#4 → toan10-ck1-ngau-nhien#35: 5 6", "toan10-ck1-ngau-nhien#8 → toan10-ck1-ngau-nhien#35: 5 6", "toan10-ck1-ngau-nhien#28 → toan10-ck1-ngau-nhien#35: 5 6", "toan10-ck1-ngau-nhien#39 → toan10-ck1-ngau-nhien#35: 5 6",
  "toan10-ck1-ngau-nhien#42 → toan10-ck1-ngau-nhien#35: 5 6", "toan10-ck1-ngau-nhien#47 → toan10-ck1-ngau-nhien#35: 5 6", "toan10-ck1-ngau-nhien#22 → toan10-ck1-ngau-nhien#37: 2", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#37: 2",
  "toan10-ck1-ngau-nhien#24 → toan10-ck1-ngau-nhien#37: 2", "toan10-ck1-ngau-nhien#25 → toan10-ck1-ngau-nhien#37: 2", "toan10-ck1-ngau-nhien#26 → toan10-ck1-ngau-nhien#37: 2", "toan10-ck1-ngau-nhien#28 → toan10-ck1-ngau-nhien#37: 2",
  "toan10-ck1-ngau-nhien#29 → toan10-ck1-ngau-nhien#37: 2", "toan10-ck1-ngau-nhien#25 → toan10-ck1-ngau-nhien#39: 9", "toan10-ck1-ngau-nhien#6 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#7 → toan10-ck1-ngau-nhien#42: 6",
  "toan10-ck1-ngau-nhien#10 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#11 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#32 → toan10-ck1-ngau-nhien#42: 6",
  "toan10-ck1-ngau-nhien#48 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#49 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#50 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#43: 8",
  "toan10-ck1-ngau-nhien#24 → toan10-ck1-ngau-nhien#43: 8", "toan10-ck1-ngau-nhien#45 → toan10-ck1-ngau-nhien#43: 8", "toan10-ck1-ngau-nhien#9 → toan10-ck1-ngau-nhien#44: giá trị lớn", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#45: 8",
  "toan10-ck1-ngau-nhien#24 → toan10-ck1-ngau-nhien#45: 8", "toan10-ck1-ngau-nhien#43 → toan10-ck1-ngau-nhien#45: 8", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#46: 5", "toan10-ck1-ngau-nhien#28 → toan10-ck1-ngau-nhien#46: 5",
  "toan10-ck1-ngau-nhien#34 → toan10-ck1-ngau-nhien#46: 5", "toan10-ck1-ngau-nhien#6 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#7 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#10 → toan10-ck1-ngau-nhien#48: 6",
  "toan10-ck1-ngau-nhien#11 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#32 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#42 → toan10-ck1-ngau-nhien#48: 6",
  "toan10-ck1-ngau-nhien#49 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#50 → toan10-ck1-ngau-nhien#48: 6", "toan10-ck1-ngau-nhien#14 → toan10-ck1-ngau-nhien#49: 33", "toan10-ck1-ngau-nhien#22 → toan10-ck1-ngau-nhien#50: 2",
  "toan10-ck1-ngau-nhien#23 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-ngau-nhien#24 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-ngau-nhien#25 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-ngau-nhien#26 → toan10-ck1-ngau-nhien#50: 2",
  "toan10-ck1-ngau-nhien#28 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-ngau-nhien#29 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-ngau-nhien#37 → toan10-ck1-ngau-nhien#50: 2", "toan10-ck1-de2#23 → toan10-ck1-de1#25: độ lệch chuẩn",
  "toan10-ck1-de2#24 → toan10-ck1-de1#25: độ lệch chuẩn", "toan10-ck1-ngau-nhien#47 → toan10-ck1-de1#25: độ lệch chuẩn", "toan10-ck1-ngau-nhien#6 → toan10-ck1-de2#3: 6", "toan10-ck1-ngau-nhien#8 → toan10-ck1-de2#5: − y ≤",
  "toan10-ck1-de1#16 → toan10-ck1-de2#17: 7", "toan10-ck1-de1#2 → toan10-ck1-ngau-nhien#2: 1 2 3", "toan10-ck1-de1#1 → toan10-ck1-ngau-nhien#3: chia hết cho", "toan10-ck1-de2#3 → toan10-ck1-ngau-nhien#4: 6",
  "toan10-ck1-de1#1 → toan10-ck1-ngau-nhien#5: 4", "toan10-ck1-de1#5 → toan10-ck1-ngau-nhien#7: + 2y ≤", "toan10-ck1-de2#6 → toan10-ck1-ngau-nhien#7: + 2y ≤", "toan10-ck1-de2#14 → toan10-ck1-ngau-nhien#26: = −2 vectơ",
  "toan10-ck1-de2#22 → toan10-ck1-ngau-nhien#39: 9", "toan10-ck1-de2#22 → toan10-ck1-ngau-nhien#42: 6", "toan10-ck1-de2#24 → toan10-ck1-ngau-nhien#46: 5",
];
assert.deepEqual(chuLo.filter((s_) => !DA_XEM.includes(s_)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai
{ const tim = (has) => pool.questions.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const khac = tim("Tam giác có độ dài ba cạnh là 9, 10, 17"), thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  assert.deepEqual(thuLo([tim("Một tiệm bánh làm bánh mì ngọt"), gia(khac, "Tiền lãi lớn nhất là 960 nghìn đồng.")]), [960]);
  assert.deepEqual(thuLo([tim("Một tiệm bánh làm bánh mì ngọt"), gia(khac, "Có 960 cách.")]), []);
  assert.deepEqual(thuLo([tim("Tìm m để hai vectơ a và b vuông góc"), gia(khac, "Ta được m = 3/2.")]), ["3/2"]);
  assert.deepEqual(thuLo([tim("Tìm m để hai vectơ a và b vuông góc"), gia(khac, "Ta có 3/2 · 4 = 6.")]), []); }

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
  "hệ thức lượng trong tam giác", "các khái niệm mở đầu", "tổng và hiệu của hai vectơ", "tích của một vectơ với một số", "vectơ trong mặt phẳng toạ độ",
  "tích vô hướng của hai vectơ", "số gần đúng và sai số", "các số đặc trưng đo xu thế trung tâm", "các số đặc trưng đo độ phân tán", "các số đặc trưng của mẫu số liệu",
  "mỗi ý sau đúng hay sai", "trình bày lời giải", "khẳng định nào sau đây đúng", "đẳng thức nào sau đây đúng", "nào sau đây",
  "làm tròn kết quả đến hàng phần mười", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng đơn vị", "đơn vị: độ", "đơn vị: mét", "đơn vị: kilômét",
  "đơn vị trên hai trục là", "đơn vị: nghìn đồng",
  // tên gọi, thuật ngữ, cách hỏi chung của Bài 1–6 (như sách)
  "mệnh đề phủ định", "mệnh đề chứa biến", "tập hợp a ∩ b là", "tập hợp a \\ b là", "phần bù của a trong b", "dưới dạng liệt kê các phần tử",
  "là một nghiệm của bất phương trình", "là một nghiệm của hệ", "miền nghiệm của hệ bất phương trình", "miền nghiệm của bất phương trình", "miền nghiệm của hệ",
  "phần không bị gạch", "miền không bị gạch", "giá trị lớn nhất của", "giá trị nhỏ nhất của", "trên miền nghiệm của hệ", "gốc toạ độ",
  "định lí côsin", "định lí sin", "công thức heron", "nửa chu vi", "góc nâng", "bán kính đường tròn ngoại tiếp tam giác", "bán kính đường tròn nội tiếp tam giác",
  "đường tròn ngoại tiếp tam giác", "đường tròn nội tiếp tam giác", "tam giác abc vuông tại a có", "tam giác đều", "diện tích tam giác abc",
  "tính độ dài cạnh", "độ dài cạnh",
  // tên gọi, thuật ngữ, cách hỏi chung của Bài 7–14
  "quy tắc ba điểm", "quy tắc hình bình hành", "quy tắc hiệu", "vectơ đối", "cùng hướng", "ngược hướng", "cùng phương", "giao điểm của hai đường chéo",
  "là giao điểm của hai đường chéo", "lần lượt là trung điểm của các cạnh", "là trung điểm của", "nằm giữa hai điểm", "không thẳng hàng", "thẳng hàng",
  "trên lưới ô vuông trong hình vẽ", "lưới ô vuông", "trong mặt phẳng toạ độ oxy", "toạ độ của vectơ", "toạ độ trung điểm", "toạ độ trọng tâm", "trọng tâm g",
  "tích vô hướng", "góc giữa hai vectơ", "vuông góc với nhau", "độ dài của vectơ",
  "số gần đúng", "độ chính xác", "số quy tròn", "sai số tuyệt đối", "sai số tương đối", "của mẫu số liệu", "mẫu số liệu", "số trung bình", "trung vị",
  "tứ phân vị thứ nhất", "tứ phân vị thứ ba", "khoảng biến thiên", "khoảng tứ phân vị", "phương sai", "độ lệch chuẩn", "giá trị bất thường", "bảng tần số trong hình",
  "bảng tần số", "mốt của mẫu số liệu"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, thang chấm, lời dặn) không có trong sách; cụm từ chung của môn
   (tên bài, thuật ngữ, cách hỏi chung) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Mẫu số liệu của câu (dãy số
   ngăn bằng “; ”) không có 5 số liền nhau như một dãy số trong sách Toán 10 (sách in mẫu số liệu thành dòng số cách nhau). */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const kho = pool.questions.concat(NOTES);
if (SACH.length) {
  assert.ok(SACH.some((f) => /toan-10-tap-1/.test(f)), "OnUp-Book có Toán 10 tập một");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q.q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const tr8 = [...new Set(bao(8))];
  assert.deepEqual(tr8, [], "chuỗi 8 từ trùng chữ của sách");
  // dãy 5 số liền nhau của mẫu số liệu trong đề không có trong sách Toán 10 (bỏ dấu chấm phẩy, khoảng trắng nghìn)
  const soSach = SACH.filter((f) => /toan-10/.test(f)).map((f) => " " + (fs.readFileSync(f, "utf8").match(/\d+(?:,\d+)?/g) || []).join(" ") + " ").join("|");
  const dayTrung = [];
  // chỉ xét mẫu số liệu trong đề bài; bỏ dãy cách đều (1; 2; 3; 4; 5…), là dãy chung chứ không riêng của sách
  pool.questions.forEach((q) => (q.q.match(/\d+(?:,\d+)?(?:; \d+(?:,\d+)?){4,}/g) || []).forEach((d) => { const so_ = d.split("; ");
    for (let i = 0; i + 5 <= so_.length; i++) { const c5 = so_.slice(i, i + 5), hieu = c5.slice(1).map((x, j) => toNum(fr(x)) - toNum(fr(c5[j])));
      if (hieu.every((h) => Math.abs(h - hieu[0]) < 1e-9)) continue;
      const c = " " + c5.join(" ") + " "; if (soSach.includes(c)) dayTrung.push(ten.get(q.q) + ": " + c.trim()); } }));
  assert.deepEqual([...new Set(dayTrung)], [], "mẫu số liệu có 5 số liền nhau như dãy số của sách Toán 10");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác; đề bài không có chuỗi 6 từ nào trùng đề
   bài câu của 9-toan.js, 11-toan.js, 12-toan.js (cả đề thi thử tốt nghiệp có câu lớp 10) và của kho Toán 10 giữa kì II, cuối năm ---------- */
{
  const ngoai = (b) => !(b.file === "10-toan.js" && /^toan10-ck1-/.test(b.id));
  const cauKho = (b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions);
  const khac = BANKS.filter(ngoai).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q.q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan9 = BANKS.filter((b) => ["9-toan.js", "11-toan.js", "12-toan.js"].includes(b.file) || (b.file === "10-toan.js" && /^toan10-(gk2|ck2)-/.test(b.id))).flatMap((b) => cauKho(b).map((q) => ({ id: b.id, s: " " + khongDau(q.q) + " " })));
  const gan6 = [...new Set(pool.questions.flatMap((q) => chuoi(q.q, 6).flatMap((c) => traChu.loc(gan9, c).map((o) => ten.get(q.q) + " ~ " + o.id + ": " + c))))];
  assert.deepEqual(gan6, [], "đề bài gần trùng câu của 9-toan.js, 11-toan.js, 12-toan.js, kho Toán 10 giữa kì II, cuối năm");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + DE.map((id) => bank(id).questions.length).join(" + ") + " câu của " + DE.length + " đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu, " + new Set(hinh.map((q) => q.svg)).size + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề (" + nhomCD(CHUONG_I_III) + " câu Chương I–III, " + nhomCD(CHUONG_IV_V) + " câu Chương IV–V); trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
