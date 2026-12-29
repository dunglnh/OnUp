// Đọc và soát đề Toán 9 soạn theo đề kiểm tra chung của Sở: phần dùng chung của các script tests/theoso-toan9-<kì>.js (từ Phiên N9-dc2-toan, gom từ
// tests/theoso-toan9-ck1.js; đang dùng ở script đó và tests/theoso-toan9-ck2.js). Không phải script kiểm tra, tests/chay-mon.js không chạy riêng.
// tests/toan9-ck1.js, tests/toan9-ck2.js, tests/toan9-vao10.js vẫn giữ bản riêng của các bộ đọc số, đọc hình.
// - Số: F (hữu tỉ chính xác { n, d }), số thực khi có căn, π, tỉ số lượng giác; add, sub, mul, div, pw, sqrt, cmp, eq, fr (đọc số viết như trong đề),
//   fmt, fmtF (viết lại kiểu Việt Nam), lamTron. ev(biểu thức, giá trị các chữ): + − · : / ngoặc, ² ³, căn √, |…|, %, π, sin cos tan, nhân ngầm.
// - Phương trình: giaiPt (nghiệm hữu tỉ, cả ẩn ở mẫu; các giá trị bị loại), bac2 (đưa về ax² + bx + c = 0), delta, haiNghiem (hai nghiệm thực).
// - Lời giải, thang chấm: quanHe tìm mọi đẳng thức, bất đẳng thức bằng số và chữ của biến trong một đoạn chữ, dungHe thử lại tại một bộ giá trị.
// - Hình: lines, circles, rects, polylines, texts, diem (điểm có nhãn), coDoan, canDoan, chuTrongKhung; phép tính trên toạ độ dist, goc, mid, giua, vuong,
//   giaoDiem…; docCot (biểu đồ cột), docBang (bảng kẻ), docParabol (parabol y = ax² trên lưới ô vuông), kichThuoc (đường ghi kích thước), kiHieuVuong, cungElip.
// - choKi({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien, tenKi, nam, dan }) → các bước soát của một kì:
//   DE: các đề theo đề của Sở của kì; POOL: đề ngẫu nhiên cùng kì; ten: mã ngắn của từng ý; chu(q): đề bài, lời giải, thang chấm; dapSo(q): dòng “Đáp số”.
//   soatKhung(b): danh mục (tên, mã, khối 9, 90 phút, pts 10, không auto, không pool, chỉ gắn suKien, không ở from của đề ngẫu nhiên nào); số bài, số ý,
//     nhãn ý, điểm từng ý; câu tự luận, thang 0,25 hoặc 0,5, tổng bằng pt; chủ đề của ma trận; đề bài chung ở passages; lời dặn; Quiz.grade.
//     KHUNG["<mã đề>"] = { noi, ma, bai: [[tên bài (part), [[nhãn ý ở đầu đề bài, điểm], …], đề bài chung], …] }; đề bài chung: false (không có), true
//     (mọi ý của bài dùng chung, passages["<ma>-bai<số>"], tên “Bài … (… điểm)”), [n, "câu 1"] (n ý đầu dùng chung, tên “Bài …, câu 1 (… điểm)”).
//   soatChu(b, KHONG_DAY, BOI_CANH, sách): không dùng điều sách không dạy, không lặp bối cảnh đã có.
//   cau, doc, laDapSo, co, hinh, dungThuc: dùng trong hàm RIENG của từng đề; tinhLai(RIENG)(b); conThieu(): ý, hình chưa được kiểm tra; dem.he: số
//     đẳng thức đã thử lại.
//   doLo(b, câu): kết quả của ý này có ở đề bài chung, chữ trong hình, đề bài của ý khác, ở thang chấm và lời giải của ý đứng trước.
//   chep(b, f): bản chép của đề đã sửa bằng f, cho phần tự thử.
// Hai hàm khongDau, chuoi và các bước so trùng vẫn viết trong từng script, vì tests/doc-script.js đọc chúng ở đó.
"use strict";
const assert = require("assert");
const { soatLoiDan, soatTenSo } = require("./de-chung.js");

/* ---------- số: hữu tỉ chính xác { n, d }; số thực (number) khi có căn không khai được, π, tỉ số lượng giác ---------- */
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
const pw = (a, k) => { let v = F(1); for (let i = 0; i < k; i++) v = mul(v, a); return v; };
const isqrt = (n) => { if (n < 0) return null; const r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; };
const sqrt = (a) => { assert.ok(toNum(a) >= 0, "căn bậc hai của số âm"); if (isR(a)) { const p = isqrt(a.n), q = isqrt(a.d); if (p !== null && q !== null) return F(p, q); } return Math.sqrt(toNum(a)); };
const RAD = Math.PI / 180;
const TRIG = { sin: (d) => Math.sin(d * RAD), cos: (d) => Math.cos(d * RAD), tan: (d) => Math.tan(d * RAD) };
const cmp = (a, b) => (isR(a) && isR(b) ? a.n * b.d - b.n * a.d : Math.abs(toNum(a) - toNum(b)) <= 1e-9 * Math.max(1, Math.abs(toNum(a))) ? 0 : toNum(a) - toNum(b));
const eq = (a, b) => cmp(a, b) === 0;
const isInt = (a) => isR(a) && a.d === 1;
// đọc một số viết như trong đề: "−3/7", "1 800", "2,35"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (m) return F(+m[1], +m[2]);
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// số thập phân viết kiểu Việt Nam ("−2,35", "1 357"); phân số "−3/5"
const fmt = (a) => {
  let e2 = 0, d = a.d; while (d % 2 === 0) { d /= 2; e2++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const k = Math.max(e2, e5), s = String(Math.abs(a.n) * (10 ** k / a.d)).padStart(k + 1, "0");
  return (a.n < 0 ? "−" : "") + thou(s.slice(0, s.length - k)) + (k ? "," + s.slice(s.length - k) : "");
};
const fmtF = (a) => (isInt(a) ? fmt(a) : (a.n < 0 ? "−" : "") + Math.abs(a.n) + "/" + a.d);
// làm tròn số thực x đến k chữ số sau dấu phẩy theo quy tắc của sách; số ở sát ranh giới làm tròn thì báo lỗi
const lamTron = (x, k) => {
  const p = 10 ** k, t = Math.abs(toNum(x)) * p;
  assert.ok(Math.abs(t - Math.floor(t) - 0.5) > 1e-3, "số ở sát ranh giới làm tròn: " + toNum(x));
  return fmt(F(Math.sign(toNum(x)) * Math.floor(t + 0.5), p));
};

/* ---------- bộ đọc biểu thức: số, + − · : / và ngoặc, ² ³, căn √, |…|, π, sin cos tan của số đo độ, nhân ngầm; chữ cái
   lấy giá trị trong vars ---------- */
function ev(src, vars) {
  const s = String(src).replace(/[−–]/g, "-").replace(/\u00a0/g, " "), toks = [], SUP = { "²": 2, "³": 3 };
  let i = 0;
  while (i < s.length) {
    const c = s[i], rest = s.slice(i);
    if (c === " ") { i++; continue; }
    let m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)/.exec(rest) || /^\d+(?:,\d+)?/.exec(rest);
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    m = /^(sin|cos|tan)(?![\p{L}])/u.exec(rest);
    if (m) { toks.push({ t: "f", v: m[1] }); i += 3; continue; }
    if (SUP[c]) { toks.push({ t: "^", v: SUP[c] }); i++; continue; }
    if ("+-·:/()√|°π%".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) { assert.ok(vars && vars[c] !== undefined, "biến lạ " + c + " trong " + src); toks.push({ t: "n", v: vars[c] }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0, trong = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const dau = (t) => t && (["n", "(", "√", "π", "f"].includes(t.t) || (t.t === "|" && !trong));
  const atom = () => {
    const t = next(); assert.ok(t, "thiếu số trong " + src);
    if (t.t === "n") return t.v;
    if (t.t === "π") return Math.PI;
    if (t.t === "(") { const v = expr(); assert.equal((next() || {}).t, ")", "thiếu ngoặc đóng trong " + src); return v; }
    if (t.t === "|") { trong++; const v = expr(); trong--; assert.equal((next() || {}).t, "|", "thiếu | trong " + src); return toNum(v) < 0 ? neg(v) : v; }
    if (t.t === "√") return sqrt(power());
    if (t.t === "f") { const a = atom(); assert.equal((next() || {}).t, "°", "tỉ số lượng giác cần số đo độ trong " + src); return TRIG[t.v](toNum(a)); }
    throw new Error("không hiểu " + src);
  };
  const power = () => { let v = atom(); while (peek() && (peek().t === "^" || peek().t === "%")) { const t = next(); v = t.t === "%" ? div(v, F(100)) : pw(v, t.v); } return v; };
  const unary = () => { const t = peek(); if (t && t.t === "-") { next(); return neg(unary()); } return power(); };
  const term = () => {
    let v = unary();
    for (;;) {
      const t = peek();
      if (t && (t.t === "·" || t.t === ":" || t.t === "/")) { next(); const w = unary(); v = t.t === "·" ? mul(v, w) : div(v, w); }
      else if (dau(t)) v = mul(v, power());
      else return v;
    }
  };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? add(v, w) : sub(v, w); } return v; };
  const v = expr();
  assert.equal(p, toks.length, "thừa kí tự trong " + src);
  return v;
}
// phương trình một ẩn x (có thể có ẩn ở mẫu): mọi nghiệm hữu tỉ p/q với |p| ≤ 600, q ≤ 6; loai: các giá trị làm một mẫu bằng 0
const giaiPt = (s) => {
  const [L, R] = s.split(" = "), ra = [], loai = [];
  for (let q = 1; q <= 6; q++) for (let p = -600; p <= 600; p++) {
    if (gcd(p, q) !== 1) continue;
    let v; try { v = sub(ev(L, { x: F(p, q) }), ev(R, { x: F(p, q) })); } catch (e) { if (/chia cho 0/.test(e.message)) { loai.push(F(p, q)); continue; } throw e; }
    if (toNum(v) === 0) ra.push(F(p, q));
  }
  const xep = (ds) => ds.sort((a, b) => toNum(a) - toNum(b)).map(fmtF);
  return { nghiem: xep(ra), loai: xep(loai) };
};
// phương trình "… = …" ẩn x đưa được về bậc hai → { a, b, c } (vế trái trừ vế phải, thử thêm bốn giá trị)
const bac2 = (s) => {
  const [L, R] = s.split(" = "); assert.ok(R !== undefined, "không phải phương trình: " + s);
  const f = (x) => sub(ev(L, { x: F(x) }), ev(R, { x: F(x) })), c = f(0), a = div(sub(add(f(1), f(-1)), mul(F(2), c)), F(2)), b = div(sub(f(1), f(-1)), F(2));
  [2, -3, 5, 7].forEach((x) => assert.ok(eq(f(x), add(add(mul(a, F(x * x)), mul(b, F(x))), c)), "không phải phương trình bậc hai: " + s));
  assert.ok(toNum(a) !== 0, "hệ số a bằng 0: " + s);
  return { a, b, c };
};
const delta = (e) => sub(mul(e.b, e.b), mul(F(4), mul(e.a, e.c)));
// hai nghiệm phân biệt, tăng dần (hữu tỉ khi Δ là bình phương của một số hữu tỉ, còn lại là số thực)
const haiNghiem = (e) => { const d = delta(e); assert.ok(toNum(d) > 0, "phương trình không có hai nghiệm phân biệt"); const r = sqrt(d), m = mul(F(2), e.a); return [div(sub(neg(e.b), r), m), div(add(neg(e.b), r), m)].sort((x, y) => toNum(x) - toNum(y)); };
/* Đẳng thức, bất đẳng thức trong một đoạn chữ: quanHe(chữ, bien) → [[vế, dấu, vế, dấu, vế…], …]; bien: các chữ cái là biến (chuỗi "xyR"). Chữ
   Việt, chữ cái khác, dấu câu, xuống dòng (trừ dòng mở đầu bằng "=") là chỗ ngắt; " : " (có khoảng trắng trước) là phép chia; ngoặc lẻ ở hai đầu thì
   bỏ; số mũ còn lại của tên đoạn thẳng, đơn vị đã bỏ ("AB² = 6² + 8²", "1 m² = …") cũng bỏ. dungHe(h, vars): mỗi hai vế liền nhau của h có đúng tại bộ
   giá trị vars không ("≈": lệch không quá nửa đơn vị cuối của số thập phân bên phải, hay 0,1% khi vế phải là phép tính). */
const quanHe = (s, bien) => {
  const la = new RegExp(`^[${bien || "x"}]{1,2}$`), t = String(s).replace(/\u00a0/g, " ").replace(/\n(?=[=≈] )/g, " ").replace(/(?:(?!π)[\p{L}′₀-₉])+/gu, (w) => (/^(sin|cos|tan)$/.test(w) || la.test(w) ? w : "¦"));
  // ngoặc lẻ (chữ ở phía kia của ngoặc đã bỏ): giữ phần phía trong câu quan hệ, bỏ phần dính với chữ
  const boNgoac = (v, cuoi) => {
    for (v = v.trim(); ; v = v.trim()) {
      let sau = 0, thua = -1; for (let k = 0; k < v.length && thua < 0; k++) { if (v[k] === "(") sau++; if (v[k] === ")" && --sau < 0) thua = k; }
      if (thua >= 0) v = cuoi ? v.slice(0, thua) : v.slice(thua + 1);
      else if (sau > 0) { const k = cuoi ? v.lastIndexOf("(") : v.indexOf("("); v = cuoi ? v.slice(0, k) : v.slice(k + 1); }
      else return v;
    }
  };
  return t.split(/¦|\n|;|,(?!\d)|\.(?!\d)|(?<! ):|[{}“”⊥–]/).filter((d) => /[=≈<>≤≥≠]/.test(d)).map((d) => {
    const ve = d.split(/\s*([=≈<>≤≥≠])\s*/), h = ve.map((v, i) => (i % 2 ? v : boNgoac(v, i === ve.length - 1)));
    if (/^[²³]?$/.test(h[0])) h.splice(0, 2); // vế trái là chữ đã bỏ ("A = …", "góc BAC = …", "AB² = …")
    if (h.length && !h[h.length - 1]) h.splice(-2);
    return h;
  }).filter((h) => h.length > 2);
};
const dungHe = (h, vars) => {
  for (let i = 0; i + 2 < h.length; i += 2) {
    const a = ev(h[i], vars), b = ev(h[i + 2], vars), d = h[i + 1], c = cmp(a, b);
    if (d === "≈") { const m = /^\d[\d ]*(?:,(\d+))?$/.exec(h[i + 2]), lech = Math.abs(toNum(a) - toNum(b)); if (lech > (m ? 0.5001 * 10 ** -(m[1] || "").length : 1e-3 * Math.abs(toNum(b)))) return false; }
    else if (!{ "=": c === 0, "<": c < 0, ">": c > 0, "≤": c <= 0, "≥": c >= 0, "≠": c !== 0 }[d]) return false;
  }
  return true;
};


/* ---------- hình ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "none" }; });
const polylines = (svg) => [...svg.matchAll(/<polyline [^>]*>/g)].map((m) => { const a = attrs(m[0]), v = nums(a.points), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return { p, stroke: a.stroke || "" }; });
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const goc = (o, a, b) => Math.acos(Math.max(-1, Math.min(1, dot(subv(a, o), subv(b, o)) / (dist(a, o) * dist(b, o))))) / RAD; // số đo góc aob
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const dDoan = (p, a, b) => { const ab = subv(b, a), t = Math.max(0, Math.min(1, dot(subv(p, a), ab) / dot(ab, ab))); return dist(p, [a[0] + t * ab[0], a[1] + t * ab[1]]); };
const gan = (a, b, sai) => Math.abs(a - b) <= (sai === undefined ? 0.3 : sai);
const vuong = (o, a, b) => gan(goc(o, a, b), 90, 0.25); // góc aob vuông
const giua = (p, a, b) => dDoan(p, a, b) < 0.3 && dist(p, a) > 1 && dist(p, b) > 1; // p nằm giữa a và b
const giaoDiem = (a, b, c, d) => { const u = subv(b, a), v = subv(d, c), t = cross(subv(c, a), v) / cross(u, v); return [a[0] + t * u[0], a[1] + t * u[1]]; };
// tâm của dòng chữ (toạ độ trong SVG là chân chữ, chữ hoa cao khoảng 0,72 cỡ chữ)
const tamChu = (t) => [t.at[0] + (t.anchor === "middle" ? 0 : (t.anchor === "end" ? -1 : 1) * rong(t) / 2), t.at[1] - 0.36 * t.fs];
// điểm có nhãn: chấm tròn nhỏ (r ≤ 4) và chữ đậm một chữ cái hoa cạnh chấm (đo từ tâm chữ); điểm nào cũng có một nhãn, nhãn nào cũng có một điểm
const diem = (svg) => {
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z]$/.test(t.t)).forEach((t) => {
    const g = tamChu(t), p = ch.slice().sort((u, v) => dist(u.c, g) - dist(v.c, g))[0];
    assert.ok(p && dist(p.c, g) < 30, "nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], "hai nhãn " + t.t); o[t.t] = p.c;
  });
  assert.ok(new Set(Object.values(o).map(String)).size === Object.keys(o).length && Object.keys(o).length === ch.length, "mỗi điểm một nhãn");
  return o;
};
const coDoan = (svg, P, Q) => lines(svg).some((l) => l.w >= 2 && dDoan(P, l.a, l.b) < 0.3 && dDoan(Q, l.a, l.b) < 0.3);
const canDoan = (svg, P, ...ds) => ds.forEach((d) => assert.ok(coDoan(svg, P[d[0]], P[d[1]]), "hình thiếu đoạn thẳng " + d));
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length; // bề rộng ước tính của dòng chữ
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung hình; hình có <title> tả hình
const chuTrongKhung = (svg, ten_) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]);
  assert.ok(/^<svg [^>]*><title>[^<]{20,}<\/title>/.test(svg), ten_ + ": hình cần <title> tả hình");
  texts(svg).forEach((t) => {
    const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
    assert.ok(t.fs >= 13 && x0 >= 0 && x0 + w <= v[2] && t.at[1] - 0.75 * t.fs >= 0 && t.at[1] + 0.25 * t.fs <= v[3], ten_ + ": chữ “" + t.t + "” nhỏ hơn cỡ 13 hay tràn khỏi khung hình");
  });
};

/* Biểu đồ cột (như docCot của tests/toan9-ck2.js): trục đứng ghi số bên trái (canh phải) cách đều từ 0, mỗi vạch có đường lưới; cột tô acc-soft đứng trên
   trục ngang, số ở đỉnh cột (chữ đậm) bằng chiều cao cột, tên cột ở dưới trục → [[tên, số], …] từ trái sang phải. */
const docCot = (svg, o) => {
  const T = texts(svg), vach = T.filter((t) => t.anchor === "end" && /^\d+$/.test(t.t)).map((t) => ({ v: +t.t, y: t.at[1] - 5 })).sort((a, b) => a.v - b.v);
  assert.ok(vach.length >= 3 && vach[0].v === 0, o + ": trục đứng bắt đầu từ 0, ít nhất 3 vạch");
  const bot = vach[0].y, per = (bot - vach[vach.length - 1].y) / vach[vach.length - 1].v, luoi = lines(svg).filter((l) => l.stroke === "line" && l.a[1] === l.b[1]).map((l) => l.a[1]);
  vach.forEach((s) => assert.ok(gan(bot - s.v * per, s.y, 0.6) && (!s.v || luoi.some((y) => gan(y, s.y, 0.6))), `${o}: vạch ${s.v} cách đều, có đường lưới`));
  return rects(svg).filter((r) => r.fill === "acc-soft").sort((a, b) => a.x - b.x).map((r) => {
    const cx = r.x + r.w / 2, dinh = T.filter((t) => t.b && gan(t.at[0], cx, 0.6) && t.at[1] < r.y && t.at[1] > r.y - 16), duoi = T.filter((t) => !t.b && gan(t.at[0], cx, 0.6) && t.at[1] > bot && t.at[1] < bot + 30);
    assert.ok(gan(r.y + r.h, bot, 0.6) && dinh.length === 1 && duoi.length === 1, o + ": mỗi cột đứng trên trục ngang, một số ở đỉnh, một tên dưới trục");
    assert.ok(gan(bot - +dinh[0].t * per, r.y, 0.15), `${o}: số ở đỉnh cột ${dinh[0].t} khác chiều cao cột`);
    return [duoi[0].t, +dinh[0].t];
  });
};
// bảng kẻ (như docBang của tests/toan9-ck2.js): đường kẻ ngang, dọc hết bảng; mỗi ô nhiều nhất một chữ ở giữa ô, vừa ô → [[chữ các ô của hàng], …]
const docBang = (svg, o) => {
  const L = lines(svg), ngang = L.filter((l) => l.a[1] === l.b[1]), dung = L.filter((l) => l.a[0] === l.b[0]);
  const ys = [...new Set(ngang.map((l) => l.a[1]))].sort((a, b) => a - b), xs = [...new Set(dung.map((l) => l.a[0]))].sort((a, b) => a - b), het = (l, k, v) => Math.min(l.a[k], l.b[k]) === v[0] && Math.max(l.a[k], l.b[k]) === v[v.length - 1];
  assert.ok(ngang.length + dung.length === L.length && ngang.every((l) => het(l, 0, xs)) && dung.every((l) => het(l, 1, ys)), o + ": đường kẻ ngang, dọc hết bảng");
  const ra = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1).fill(""));
  texts(svg).forEach((t) => {
    const c = xs.findIndex((v, i) => i && gan(t.at[0], (v + xs[i - 1]) / 2, 0.6)) - 1, r = ys.findIndex((v, i) => i && t.at[1] > ys[i - 1] + 0.7 * t.fs && t.at[1] < v) - 1;
    assert.ok(t.anchor === "middle" && c >= 0 && r >= 0 && ra[r][c] === "" && rong(t) <= xs[c + 1] - xs[c] - 4, `${o}: chữ “${t.t}” phải ở giữa một ô, vừa ô, mỗi ô một chữ`);
    ra[r][c] = t.t;
  });
  return ra;
};
/* Parabol y = ax² trên lưới ô vuông (trục nét 1,5; lưới màu line; số trên trục như tests/toan9-gk2.js), đường cong màu acc, một nhãn chữ đậm màu acc
   → { a: hệ số đo từ đường cong, ten: nhãn, xy(điểm trên hình) → [hoành độ, tung độ] }. */
const docParabol = (svg, o) => {
  const L = lines(svg), truc = L.filter((l) => l.w === 1.5), hoanh = truc.filter((l) => l.a[1] === l.b[1]), tung = truc.filter((l) => l.a[0] === l.b[0]), luoi = L.filter((l) => l.stroke === "line" && l.w === 1);
  assert.ok(hoanh.length === 1 && tung.length === 1, o + ": một trục hoành, một trục tung");
  const ox = tung[0].a[0], oy = hoanh[0].a[1], loc = (k) => [...new Set(luoi.filter((l) => l.a[k] === l.b[k]).map((l) => l.a[k]))].sort((a, b) => a - b), gx = loc(0), gy = loc(1), u = gx[1] - gx[0];
  assert.ok([gx, gy].every((g) => g.every((v, i) => !i || gan(v - g[i - 1], u, 0.15))) && gx.some((x) => gan(x, ox, 0.15)) && gy.some((y) => gan(y, oy, 0.15)), o + ": lưới ô vuông đều, trục nằm trên đường lưới");
  const xy = (p) => [(p[0] - ox) / u, (oy - p[1]) / u], so = texts(svg).filter((t) => /^−?\d+$/.test(t.t)).map((t) => ({ t, v: +t.t.replace("−", "-") }));
  so.forEach(({ t, v }) => assert.ok(t.anchor === "end" ? gan(t.at[1], oy - v * u + 4.5, 0.6) && t.at[0] < ox : gan(t.at[0], ox + v * u - (v < 0 ? 3 : 0), 0.6) && gan(t.at[1], oy + 16, 0.6), `${o}: số ${t.t} ghi trên trục không khớp lưới`));
  assert.ok(so.filter(({ t }) => t.anchor === "end").length >= 4 && so.filter(({ t }) => t.anchor !== "end").length >= 4, o + ": hai trục đều ghi số");
  const cong = polylines(svg).filter((p) => p.stroke === "acc"), nhan = texts(svg).filter((t) => t.b && t.fill === "acc"); assert.ok(cong.length === 1 && nhan.length === 1, o + ": một parabol, một nhãn");
  const P = cong[0].p.map(xy), A = P.filter((p) => Math.abs(p[0]) >= 1).map((p) => p[1] / p[0] ** 2), a = A.reduce((s, v) => s + v, 0) / A.length;
  assert.ok(P.length > 20 && P.every((p) => gan(p[1], a * p[0] ** 2, 0.06)) && P.some((p) => gan(p[0], 0, 1e-6) && gan(p[1], 0, 1e-6)), o + ": đường cong là parabol y = ax² qua gốc toạ độ");
  return { a, ten: nhan[0].t, xy };
};
// đường ghi kích thước (nét 1, hai vạch chặn dài 10 ở hai đầu, số đo cạnh đường) → [{ t: chữ, dai: độ dài trên hình, ngang, a, b }, …]
const kichThuoc = (svg, o) => {
  const L = lines(svg).filter((l) => l.w === 1 && !l.stroke), vach = L.filter((l) => gan(dist(l.a, l.b), 10, 0.01)), T = texts(svg).filter((t) => !t.b && !t.fill);
  return L.filter((l) => !vach.includes(l)).map((l) => {
    const ngang = l.a[1] === l.b[1], m = mid(l.a, l.b); assert.ok([l.a, l.b].every((p) => vach.some((v) => dist(mid(v.a, v.b), p) < 0.05)), o + ": hai đầu đường kích thước có vạch chặn");
    const t = T.slice().sort((x, y) => dist(x.at, m) - dist(y.at, m))[0]; assert.ok(t && dist(t.at, m) < 24, o + ": đường kích thước ghi số đo"); return { t: t.t, dai: dist(l.a, l.b), ngang, a: l.a, b: l.b };
  });
};
// các điểm có nhãn mang kí hiệu góc vuông (đường gấp khúc ba điểm, nét 1,5): hai cạnh của kí hiệu nằm trên hai đoạn thẳng của hình → "HIK"
const kiHieuVuong = (svg, o) => {
  const P = diem(svg), L = lines(svg);
  return polylines(svg).filter((x) => x.p.length === 3 && !x.stroke).map(({ p: [a, m, b] }) => {
    const v = [a[0] + b[0] - m[0], a[1] + b[1] - m[1]], k = Object.keys(P).find((x) => dist(P[x], v) < 0.05);
    assert.ok(k && vuong(v, a, b) && [a, b].every((q) => L.some((l) => dDoan(q, l.a, l.b) < 0.1 && dDoan(v, l.a, l.b) < 0.1)), o + ": kí hiệu góc vuông đặt ở một điểm có nhãn, hai cạnh nằm trên hai đoạn thẳng của hình");
    return k;
  }).sort().join("");
};
// nửa elip vẽ đáy hình trụ, hình nón: "M x0 y A r e 0 0 cờ x1 y" với x1 − x0 = 2r → [{ x0, x1, y, r, net: liền hay đứt, tren: nửa sau (trên) hay nửa trước }]
const cungElip = (svg) => [...svg.matchAll(/<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 0 ([01]) ([\d.]+) \2"([^>]*)>/g)].map((m) => ({ x0: +m[1], y: +m[2], r: +m[3], x1: +m[6], tren: m[5] === "1", dash: /stroke-dasharray/.test(m[7]) })).filter((c) => gan(c.x1 - c.x0, 2 * c.r, 0.05));

/* ---------- các bước soát của một kì ---------- */
const diemVN = (x) => String(x).replace(".", ",");
const chu = (q) => [q.q, q.x].concat(q.rubric.map((r) => r.c)); // đề bài, lời giải, từng bước của thang chấm
/* Kết quả của một ý (sau “Đáp số:”) để dò lộ: phần trăm, phân số, số thập phân, số từ hàng nghìn, biểu thức có chữ, điều kiện “x < …”, và số nguyên từ 10 ở
   vị trí kết quả (sau dấu bằng, sau “là”, “bằng”, “được”). */
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const ketQua = (q) => {
  const m = /(?:^|\n)Đáp số: (.+)\.$/.exec(q.x); if (!m) return [];
  const s = m[1], ra = new Set();
  (s.match(/\d+(?:,\d+)?%|−?\d+\/\d+|\d{1,3}(?: \d{3})+(?:,\d+)?|\d+,\d+|x [<>≤≥] −?\d+|(?:[A-Z]|DG) = [^\s,;]*[√πR(][^;]*/g) || []).forEach((x) => ra.add(x));
  for (const k of s.matchAll(/(?:^|[\s(])(?<!\d )(−?\d{2,})(?![\d,/%]| \d{3})/g)) ra.add("#" + k[1]);
  return [...ra];
};
const coKQ = (t, a) => (a[0] === "#" ? new RegExp(KQ + thoat(a.slice(1)) + "(?![\\d,/%°]| \\d{3})", "u").test(t) : new RegExp("(?<![\\d,\\p{L}])" + thoat(a) + "(?![\\d/]|,\\d)", "u").test(t));
const doLo = (b, qs) => {
  const lo = [], chung = Object.values(b.passages).flatMap((p) => [p.text].concat(texts(p.svg || "").map((t) => t.t)));
  qs.forEach((q, i) => ketQua(q).forEach((a) => {
    if (chung.some((t) => coKQ(t, a))) lo.push(`đề bài chung → #${i + 1}: ${a}`);
    qs.forEach((p, j) => { if (p !== q && (j < i ? chu(p) : [p.q]).concat(texts(p.svg || "").map((t) => t.t)).some((t) => coKQ(t, a))) lo.push(`#${j + 1} → #${i + 1}: ${a}`); });
  }));
  return lo;
};
const choKi = ({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien, tenKi, nam, dan }) => {
  const POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien"), M = POOL.pool.matrix, DE = BANKS.filter((b) => b.file === "9-toan.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
  const ten = new Map(), ma = (b) => (KHUNG[b.id] || { ma: b.id }).ma;
  DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, ma(b) + "#" + (i + 1))));
  const dapSo = (q) => { const m = /(?:^|\n)Đáp số: (.+)\.$/.exec(q.x); assert.ok(m, ten.get(q) + ": lời giải cần dòng cuối “Đáp số: ….”"); return m[1]; };
  const soatKhung = (b) => {
    const K = KHUNG[b.id], at = b.id, d = Quiz.deptOf(b);
    assert.ok(soatTenSo(b) === "" && d.subject === "Toán" && d.grade === 9 && d.term === tenKi && d.place === K.noi && d.year === nam, at + ": tên, mã của đề theo đề của Sở");
    assert.ok(b.grade === 9 && b.subject === "Toán" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, at + ": khối 9, môn Toán, 90 phút, pts 10, không auto, không pool");
    assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), [suKien], `${at}: chỉ gắn vào ${suKien}`);
    assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), at + ": không ở from của đề ngẫu nhiên");
    const y = K.bai.flatMap(([part, ds, chung], k) => ds.map(([nhan, pt], i) => ({ part, nhan, pt, k, chung: Array.isArray(chung) ? i < chung[0] : chung, duoi: Array.isArray(chung) ? ", " + chung[1] : "" })));
    assert.equal(b.questions.length, y.length, `${at}: ${y.length} ý như đề thật`); assert.equal(b.n, y.length, at + ": n");
    b.questions.forEach((q, i) => {
      const t = ten.get(q) || at + "#" + (i + 1), k = y[i], tenBai = k.part.split(". ")[0], maDoan = `${K.ma}-bai${k.k + 1}`;
      assert.equal(q.part, k.part, t + ": tên bài"); assert.equal(q.pt, k.pt, t + ": điểm của ý như đề thật");
      assert.ok(q.q.startsWith(k.nhan) && /^\p{Lu}/u.test(q.q.slice(k.nhan.length)), `${t}: đề bài mở đầu bằng “${k.nhan}” rồi chữ hoa`);
      assert.ok(q.type === "essay" && [1, 2, 3].includes(q.lv) && M[q.topic], t + ": câu tự luận, có mức, chủ đề của ma trận " + POOL.id);
      assert.ok(q.rubric.length >= 2 && q.rubric.every((r) => r.p === 0.25 || r.p === 0.5) && gan(q.rubric.reduce((s, r) => s + r.p, 0), q.pt, 1e-9), t + ": thang chấm từ hai bước, mỗi bước 0,25 hoặc 0,5, tổng bằng điểm của ý");
      if (!/Chứng minh/.test(q.q)) dapSo(q); else assert.ok(!/Đáp số/.test(q.x), t + ": ý chứng minh không ghi đáp số");
      if (!k.chung) assert.ok(!q.p, t + ": ý này không có đề bài chung");
      else {
        const p = b.passages[q.p]; assert.ok(q.p === maDoan && p && p.text, `${t}: đề bài chung ở passages["${maDoan}"]`);
        assert.equal(p.title, `${tenBai}${k.duoi} (${diemVN(b.questions.filter((x) => x.p === q.p).reduce((s, x) => s + x.pt, 0))} điểm)`, t + ": tên đề bài chung");
      }
    });
    assert.deepEqual(Object.keys(b.passages).sort(), K.bai.map(([, , chung], k) => chung && `${K.ma}-bai${k + 1}`).filter(Boolean).sort(), at + ": passages chỉ gồm đề bài chung của các bài");
    // lời dặn: soạn mới, không phải đề thật; năm sau có thể khác; số bài, số ý; cách làm
    assert.deepEqual(soatLoiDan(b.note), [], at + ": lời dặn");
    [`như đề kiểm tra chung cuối học kì I năm ${nam} của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", `Đề gồm ${K.bai.length} bài tự luận (${y.length} ý, 10 điểm)`, "tự chấm từng ý theo thang", ...(dan || [])].forEach((s) => assert.ok(b.note.includes(s), `${at}: lời dặn thiếu “${s}”`));
    const G = Quiz.grade(b.questions, b.questions.map(() => null));
    assert.ok(G.max === 10 && G.auto === 0 && G.got === 0, at + ": Quiz.grade: tối đa 10, không có phần chấm tự động");
    assert.deepEqual(G.parts.map((p) => [p.part, p.max]), K.bai.map(([part, ds]) => [part, ds.reduce((s, x) => s + x[1], 0)]), at + ": Quiz.grade: điểm từng bài");
  };
  const soatChu = (b, KHONG_DAY, BOI_CANH, sach) => Object.values(b.passages).map((p) => [b.id + " " + p.title, p.text]).concat(b.questions.flatMap((q) => chu(q).map((t) => [ten.get(q), t]))).forEach(([at, t]) => {
    KHONG_DAY.forEach(([re, s]) => assert.ok(!re.test(t), `${at}: dùng ${s} (${sach} không dạy)`)); BOI_CANH.forEach((re) => assert.ok(!re.test(t), `${at}: lặp bối cảnh đã có (${re})`));
  });

  /* ---------- tính lại đáp án ---------- */
  const daKiem = new Set(), hinhDaDoc = new Set(), dem = { he: 0 };
  const cau = (b, k) => { const q = b.questions[k - 1]; daKiem.add(q); return q; };
  const doc = (q, re, chuoiDe) => { const m = re.exec(chuoiDe === undefined ? q.q : chuoiDe); assert.ok(m, `${ten.get(q)}: đề bài thiếu ${re}`); return m; };
  const laDapSo = (q, want) => assert.equal(dapSo(q), want, ten.get(q) + ": đáp số");
  const co = (q, ...ss) => ss.forEach((s) => assert.ok(chu(q).join(" | ").includes(s), `${ten.get(q)}: thiếu «${s}» ở thang chấm, lời giải`));
  const hinh = (svg, at) => { assert.ok(svg, at + ": cần hình"); chuTrongKhung(svg, at); hinhDaDoc.add(svg); return svg; };
  // mọi đẳng thức, bất đẳng thức của thang chấm, lời giải đúng tại ít nhất một bộ giá trị của nghiem; bien: các chữ là biến (mặc định x, y; có u, v thì x₁, x₂
  // đọc thành u, v); itNhat: số quan hệ ít nhất phải đọc được
  const dungThuc = (q, nghiem, itNhat, bien) => {
    let n = 0; const doi = (t) => (/u/.test(bien || "") ? t.replace(/x₁/g, "u").replace(/x₂/g, "v") : t);
    q.rubric.map((r) => r.c).concat(q.x).forEach((t) => quanHe(doi(t), bien || "xy").forEach((h) => {
      const v = h.join(" ");
      let dung; try { dung = nghiem.some((ns) => { try { return dungHe(h, ns); } catch (e) { if (/chia cho 0|số âm/.test(e.message)) return false; throw e; } }); } catch (e) { throw new Error(`${ten.get(q)}: không đọc được «${v}» (${e.message})`); }
      assert.ok(dung, `${ten.get(q)}: sai «${v}»`); n++;
    }));
    assert.ok(n >= itNhat, `${ten.get(q)}: chỉ đọc được ${n} đẳng thức, bất đẳng thức, cần ít nhất ${itNhat}`); dem.he += n;
  };
  const tinhLai = (RIENG) => (b) => { try { RIENG[b.id](b); } catch (e) { e.message = b.id + ": " + e.message; throw e; } };
  const HINH = DE.flatMap((b) => Object.values(b.passages).map((p) => p.svg).concat(b.questions.map((q) => q.svg)).filter(Boolean));
  const conThieu = () => DE.flatMap((b) => b.questions.filter((q) => !daKiem.has(q)).map((q) => ten.get(q))).concat(HINH.filter((s) => !hinhDaDoc.has(s)).map((s) => "hình “" + /<title>([^<]*)/.exec(s)[1] + "”"));
  const chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); c.questions.forEach((q, i) => ten.set(q, "thử#" + (i + 1))); return c; };
  return { POOL, DE, HINH, ten, ma, dapSo, soatKhung, soatChu, cau, doc, laDapSo, co, hinh, dungThuc, dem, tinhLai, conThieu, chep };
};

module.exports = {
  gcd, F, isR, toNum, add, neg, sub, mul, div, pw, sqrt, RAD, cmp, eq, isInt, fr, thou, fmt, fmtF, lamTron, ev, giaiPt, bac2, delta, haiNghiem, quanHe, dungHe,
  nums, attrs, lines, circles, rects, polylines, texts, subv, dist, dot, cross, goc, mid, dDoan, gan, vuong, giua, giaoDiem, diem, coDoan, canDoan, rong, chuTrongKhung,
  docCot, docBang, docParabol, kichThuoc, kiHieuVuong, cungElip, chu, ketQua, coKQ, doLo, choKi,
};
