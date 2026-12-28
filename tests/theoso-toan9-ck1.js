// Kiểm tra hai đề Toán 9 cuối kì I soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/9-toan.js, toan9-ck1-hn2026,
// toan9-ck1-hcm2026; Phiên N9-dc1-toan). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo đề chung của Sở”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó.
// Kiểm tra từng đề: danh mục (tên, mã đọc bằng Quiz.deptOf, khối, môn, file, 90 phút, pts 10, không pool, chỉ gắn ck1-l9, không ở from của
// đề ngẫu nhiên nào); số bài, số ý, nhãn ý, điểm từng ý đúng như đề thật (hướng dẫn chấm của Sở); mọi câu tự luận, thang 0,25 hoặc 0,5, tổng
// bằng pt; chủ đề đúng chữ của ma trận toan9-ck1-ngau-nhien; đề bài chung ở passages của các bài nhiều ý có dữ kiện chung; lời dặn; Quiz.grade.
// Tính lại đáp án (số hữu tỉ chính xác; căn, π so theo giá trị): giá trị, rút gọn biểu thức chứa căn (thử nhiều giá trị của x), phương trình
// tích, phương trình chứa ẩn ở mẫu (mọi nghiệm hữu tỉ mẫu nhỏ, ĐKXĐ), bất phương trình, hệ, bài lập phương trình (thử lại bằng số nguyên),
// bài mua sách thử mọi phương án, chu vi, diện tích, tỉ số lượng giác; mọi đẳng thức, bất đẳng thức bằng số và chữ x, y, R của thang chấm, lời
// giải đọc bằng quanHe rồi thử lại tại nghiệm. Hình: điểm có nhãn, đoạn thẳng, đường tròn, cung đọc từ chuỗi SVG; điều cho và điều phải chứng
// minh kiểm lại trên toạ độ của hình và trên nhiều hình khác cùng cấu hình; độ dài của ý tính toán đo lại từ hình.
// Rồi: không dùng điều sách Toán 9 tập một không dạy (KHONG_DAY), không lặp bối cảnh của đề thật (BOI_CANH); kết quả của ý này không có ở
// đề bài, hình của ý khác, ở lời giải của ý đứng trước (doLo; DO_LO=1 in ra); đề bài không trùng câu khác của 9-toan.js; không chuỗi 6 từ nào
// của đề bài trùng đề bài câu khác của 9-toan.js; không chuỗi 8 từ nào trùng câu của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của Toán
// 6–9 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ). Bộ đọc, bộ dò tự thử với hình, câu cố ý viết sai.
// Chạy: node tests/theoso-toan9-ck1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatLoiDan, soatTenSo, docLich } = require("./de-chung.js");
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "toan9-ck1", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");

/* ---------- số: hữu tỉ chính xác { n, d }; số thực (number) khi có căn không khai được, π, tỉ số lượng giác (như tests/toan9-ck1.js) ---------- */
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

/* ---------- bộ đọc biểu thức (như tests/toan9-ck1.js): số, + − · : / và ngoặc, ² ³, căn √, |…|, π, sin cos tan của số đo độ, nhân ngầm; chữ cái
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
// bất phương trình đưa được về bậc nhất một ẩn (bình phương hai vế triệt tiêu) → "x > 4", "x ≤ −3/2"
const giaiBpt = (s) => {
  const m = /^(.+?) (<|>|≤|≥) (.+)$/.exec(s); assert.ok(m, "không phải bất phương trình: " + s);
  const f = (x) => sub(ev(m[1], { x }), ev(m[3], { x })), b = f(F(0)), a = sub(f(F(1)), b);
  [5, -7, 12].forEach((k) => assert.ok(eq(f(F(k)), add(mul(F(k), a), b)), "không đưa được về bậc nhất: " + s));
  assert.ok(toNum(a) !== 0, "hệ số của x bằng 0: " + s);
  const doi = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
  return "x " + (toNum(a) > 0 ? m[2] : doi[m[2]]) + " " + fmtF(div(neg(b), a));
};
/* Đẳng thức, bất đẳng thức trong một đoạn chữ: quanHe(chữ, bien) → [[vế, dấu, vế, dấu, vế…], …]; bien: các chữ cái là biến (chuỗi "xyR"). Chữ
   Việt, chữ cái khác, dấu câu, xuống dòng (trừ dòng mở đầu bằng "=") là chỗ ngắt; " : " (có khoảng trắng trước) là phép chia; ngoặc lẻ ở hai đầu thì bỏ. dungThuc(q, nghiệm, ít nhất): mỗi hai vế liền nhau phải đúng
   tại ít nhất một bộ giá trị của nghiem ("≈": lệch không quá nửa đơn vị cuối của số thập phân bên phải, hay 0,1% khi vế phải là phép tính). */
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
    if (!h[0]) h.splice(0, 2); // vế trái là chữ đã bỏ ("A = …", "góc BAC = …")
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

/* ---------- hình (như tests/toan9-vao10.js) ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], w: +(a["stroke-width"] || 1), dash: !!a["stroke-dasharray"] }; });
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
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
// điểm có nhãn: chấm tròn nhỏ (r ≤ 4) và chữ đậm một chữ cái hoa cạnh chấm; điểm nào cũng có một nhãn, nhãn nào cũng có một điểm
const diem = (svg) => {
  const ch = circles(svg).filter((c) => c.r <= 4), o = {};
  texts(svg).filter((t) => t.b && /^[A-Z]$/.test(t.t)).forEach((t) => {
    const p = ch.slice().sort((u, v) => dist(u.c, t.at) - dist(v.c, t.at))[0];
    assert.ok(p && dist(p.c, t.at) < 30, "nhãn " + t.t + " phải đặt cạnh một điểm"); assert.ok(!o[t.t], "hai nhãn " + t.t); o[t.t] = p.c;
  });
  assert.ok(new Set(Object.values(o).map(String)).size === Object.keys(o).length && Object.keys(o).length === ch.length, "mỗi điểm một nhãn");
  return o;
};
const coDoan = (svg, P, Q) => lines(svg).some((l) => l.w >= 2 && dDoan(P, l.a, l.b) < 0.3 && dDoan(Q, l.a, l.b) < 0.3);
const canDoan = (svg, P, ...ds) => ds.forEach((d) => assert.ok(coDoan(svg, P[d[0]], P[d[1]]), "hình thiếu đoạn thẳng " + d));
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung hình
const chuTrongKhung = (svg, ten_) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]);
  assert.ok(/^<svg [^>]*><title>[^<]{20,}<\/title>/.test(svg), ten_ + ": hình cần <title> tả hình");
  texts(svg).forEach((t) => {
    const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.at[0];
    assert.ok(t.fs >= 13 && x0 >= 0 && x0 + w <= v[2] && t.at[1] - 0.75 * t.fs >= 0 && t.at[1] + 0.25 * t.fs <= v[3], ten_ + ": chữ “" + t.t + "” nhỏ hơn cỡ 13 hay tràn khỏi khung hình");
  });
};

/* ---------- khung của đề thật ----------
   Hà Nội (18/12/2026): 5 bài, 12 ý; điểm từng ý theo hướng dẫn chấm đăng ngày thi. TP.HCM (22/12/2026): 6 bài, 11 ý, theo hướng dẫn chấm Sở
   công bố. bai: [tên bài (part), [[nhãn ý ở đầu đề bài, điểm], …], bài có đề bài chung (passages)]. */
const KHUNG = {
  "toan9-ck1-hn2026": { noi: "Hà Nội", ma: "hn26", bai: [
    ["Bài I. Biểu thức chứa căn", [["1) ", 0.5], ["2) ", 1], ["3) ", 0.5]], true],
    ["Bài II. Phương trình, bất phương trình, hệ phương trình", [["1a) ", 1], ["1b) ", 1], ["2) ", 1.5]], false],
    ["Bài III. Hình tròn trong thực tế", [["1) ", 0.5], ["2) ", 0.5]], true],
    ["Bài IV. Đường tròn", [["1) ", 1], ["2) ", 1], ["3) ", 1]], true],
    ["Bài V. Bài toán tối ưu", [["", 0.5]], false]] },
  "toan9-ck1-hcm2026": { noi: "TP.HCM", ma: "hcm26", bai: [
    ["Bài 1. Rút gọn biểu thức", [["", 1]], false],
    ["Bài 2. Phương trình và bất phương trình", [["a) ", 1], ["b) ", 1], ["c) ", 1]], false],
    ["Bài 3. Tỉ số lượng giác trong thực tế", [["", 1]], false],
    ["Bài 4. Chu vi, diện tích trong thực tế", [["a) ", 0.5], ["b) ", 0.5]], true],
    ["Bài 5. Toán thực tế", [["", 1]], false],
    ["Bài 6. Đường tròn", [["a) ", 1], ["b) ", 1], ["c) ", 1]], true]] },
};
const DE = BANKS.filter((b) => b.file === "9-toan.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const diemVN = (x) => String(x).replace(".", ","), M = POOL.pool.matrix;
const ten = new Map(), deCua = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => { ten.set(q, KHUNG[b.id].ma + "#" + (i + 1)); deCua.set(q, b); }));
const ALL = DE.flatMap((b) => b.questions);
const chu = (q) => [q.q, q.x].concat(q.rubric.map((r) => r.c));
const dapSo = (q) => { const m = /(?:^|\n)Đáp số: (.+)\.$/.exec(q.x); assert.ok(m, ten.get(q) + ": lời giải cần dòng cuối “Đáp số: ….”"); return m[1]; };
const ck1 = EVENTS.find((e) => e.id === "ck1-l9");
const soatKhung = (b) => {
  const K = KHUNG[b.id], at = b.id, d = Quiz.deptOf(b);
  assert.ok(soatTenSo(b) === "" && d.subject === "Toán" && d.grade === 9 && d.term === "Cuối kì I" && d.place === K.noi && d.year === 2026, at + ": tên, mã của đề theo đề của Sở");
  assert.ok(b.grade === 9 && b.subject === "Toán" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, at + ": khối 9, môn Toán, 90 phút, pts 10, không auto, không pool");
  assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), ["ck1-l9"], at + ": chỉ gắn vào ck1-l9");
  assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), at + ": không ở from của đề ngẫu nhiên");
  const y = K.bai.flatMap(([part, ds, chung], k) => ds.map(([nhan, pt], i) => ({ part, nhan, pt, i, k, n: ds.length, chung })));
  assert.equal(b.questions.length, y.length, `${at}: ${y.length} ý như đề thật`); assert.equal(b.n, y.length, at + ": n");
  b.questions.forEach((q, i) => {
    const t = ten.get(q) || at + "#" + (i + 1), k = y[i], tenBai = k.part.split(". ")[0];
    assert.equal(q.part, k.part, t + ": tên bài"); assert.equal(q.pt, k.pt, t + ": điểm của ý như đề thật");
    assert.ok(q.q.startsWith(k.nhan) && /^\p{Lu}/u.test(q.q.slice(k.nhan.length)), `${t}: đề bài mở đầu bằng “${k.nhan}” rồi chữ hoa`);
    assert.ok(q.type === "essay" && [1, 2, 3].includes(q.lv) && M[q.topic], t + ": câu tự luận, có mức, chủ đề của ma trận " + POOL.id);
    assert.ok(q.rubric.length >= 2 && q.rubric.every((r) => r.p === 0.25 || r.p === 0.5) && gan(q.rubric.reduce((s, r) => s + r.p, 0), q.pt, 1e-9), t + ": thang chấm từ hai bước, mỗi bước 0,25 hoặc 0,5, tổng bằng điểm của ý");
    if (!/Chứng minh/.test(q.q)) dapSo(q); else assert.ok(!/Đáp số/.test(q.x), t + ": ý chứng minh không ghi đáp số");
    if (!k.chung) assert.ok(!q.p, t + ": bài này không có đề bài chung");
    else {
      const p = b.passages[q.p], tong = b.questions.filter((x) => x.part === q.part).reduce((s, x) => s + x.pt, 0);
      assert.ok(q.p === `${K.ma}-bai${k.k + 1}` && p && p.text, `${t}: đề bài chung ở passages["${K.ma}-bai${k.k + 1}"]`);
      assert.equal(p.title, `${tenBai} (${diemVN(tong)} điểm)`, t + ": tên đề bài chung");
    }
  });
  assert.deepEqual(Object.keys(b.passages).sort(), K.bai.map(([, , chung], k) => chung && `${K.ma}-bai${k + 1}`).filter(Boolean).sort(), at + ": passages chỉ gồm đề bài chung của các bài");
  // lời dặn: soạn mới, không phải đề thật; năm sau có thể khác; số bài, số ý; cách làm
  assert.deepEqual(soatLoiDan(b.note), [], at + ": lời dặn");
  [`như đề kiểm tra chung cuối học kì I năm 2026 của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", `Đề gồm ${K.bai.length} bài tự luận (${y.length} ý, 10 điểm)`, "tự chấm từng ý theo thang"].forEach((s) => assert.ok(b.note.includes(s), `${at}: lời dặn thiếu “${s}”`));
  const G = Quiz.grade(b.questions, b.questions.map(() => null));
  assert.ok(G.max === 10 && G.auto === 0 && G.got === 0, at + ": Quiz.grade: tối đa 10, không có phần chấm tự động");
  assert.deepEqual(G.parts.map((p) => [p.part, p.max]), K.bai.map(([part, ds]) => [part, ds.reduce((s, x) => s + x[1], 0)]), at + ": Quiz.grade: điểm từng bài");
};
DE.forEach(soatKhung);

/* ---------- chỉ dùng điều sách Toán 9 tập một có dạy; không lặp bối cảnh của đề thật ----------
   Tập một (Bài 1–17) chưa có phương trình bậc hai, góc nội tiếp, tứ giác nội tiếp; cả hai tập không có góc tạo bởi tia tiếp tuyến và dây cung, định lí
   đường kính vuông góc với dây (như KHONG_DAY của tests/toan9-vao10.js). Có OnUp-Book thì kiểm tra lại: các cụm này không có trong chữ OCR
   của tập một. */
const KHONG_DAY = [
  [/góc nội tiếp|chắn nửa đường tròn/i, "góc nội tiếp"], [/tứ giác (?:\S+ )?nội tiếp|nội tiếp được/i, "tứ giác nội tiếp"], [/đường tròn (?:ngoại|nội) tiếp/i, "đường tròn ngoại tiếp, nội tiếp"],
  [/phương trình bậc hai|Viète|biệt thức|Δ/i, "phương trình bậc hai"], [/góc tạo bởi (?:tia )?tiếp tuyến|tiếp tuyến và dây/i, "góc tạo bởi tia tiếp tuyến và dây cung"],
  [/vuông góc với (?:một )?dây|đường kính đi qua trung điểm/i, "đường kính và dây"], [/phương tích|cát tuyến/i, "phương tích, cát tuyến"], [/cùng nhìn|cung chứa góc/i, "cung chứa góc"],
];
const BOI_CANH = [/vượt mức/, /khuyến mãi|tặng/, /bồn hoa|trồng hoa/, /cột đèn|tia nắng/, /vắng|chia nhóm/, /máy tính cầm tay|ba lô/]; // bối cảnh đề thật đã dùng
const soatChu = (b) => {
  const T = Object.values(b.passages).map((p) => [b.id + " " + p.title, p.text]).concat(b.questions.flatMap((q) => chu(q).map((t) => [ten.get(q), t])));
  T.forEach(([at, t]) => { KHONG_DAY.forEach(([re, s]) => assert.ok(!re.test(t), `${at}: dùng ${s} (sách Toán 9 tập một không dạy)`)); BOI_CANH.forEach((re) => assert.ok(!re.test(t), `${at}: lặp bối cảnh của đề thật (${re})`)); });
};
DE.forEach(soatChu);

/* ---------- tính lại đáp án ---------- */
const daKiem = new Set(), hinhDaDoc = new Set();
const cau = (b, k) => { const q = b.questions[k - 1]; daKiem.add(q); return q; };
const doc = (q, re, chuoiDe) => { const m = re.exec(chuoiDe === undefined ? q.q : chuoiDe); assert.ok(m, `${ten.get(q)}: đề bài thiếu ${re}`); return m; };
const laDapSo = (q, want) => assert.equal(dapSo(q), want, ten.get(q) + ": đáp số");
const co = (q, ...ss) => ss.forEach((s) => assert.ok(chu(q).join(" | ").includes(s), `${ten.get(q)}: thiếu «${s}» ở thang chấm, lời giải`));
const hinh = (svg, at) => { assert.ok(svg, at + ": cần hình"); chuTrongKhung(svg, at); hinhDaDoc.add(svg); return svg; };
let soQuanHe = 0;
const dungThuc = (q, nghiem, itNhat, bien) => {
  let n = 0;
  q.rubric.map((r) => r.c).concat(q.x).forEach((t) => quanHe(t, bien || "xy").forEach((h) => {
    const v = h.join(" ");
    let dung; try { dung = nghiem.some((ns) => { try { return dungHe(h, ns); } catch (e) { if (/chia cho 0|số âm/.test(e.message)) return false; throw e; } }); } catch (e) { throw new Error(`${ten.get(q)}: không đọc được «${v}» (${e.message})`); }
    assert.ok(dung, `${ten.get(q)}: sai «${v}»`); n++;
  }));
  assert.ok(n >= itNhat, `${ten.get(q)}: chỉ đọc được ${n} đẳng thức, bất đẳng thức, cần ít nhất ${itNhat}`); soQuanHe += n;
};

const RIENG = {
  "toan9-ck1-hn2026": (b) => {
    /* Bài I: A, B đọc từ đề bài chung; thử mọi x = (p/q)² nhỏ và x nguyên trong điều kiện */
    const q1 = cau(b, 1), q2 = cau(b, 2), q3 = cau(b, 3), I = doc(q1, /^Với x ≥ 0 và x ≠ (\d+), cho hai biểu thức:\nA = (.+);\nB = (.+)\.$/, b.passages["hn26-bai1"].text), cam = +I[1];
    const x0 = fr(doc(q1, /x = (\d+)/)[1]); assert.ok(toNum(x0) >= 0 && toNum(x0) !== cam, ten.get(q1) + ": x thoả mãn điều kiện");
    laDapSo(q1, "A = " + fmtF(ev(I[2], { x: x0 }))); dungThuc(q1, [{ x: x0 }], 5);
    const gon = doc(q2, /^B = (.+)$/, dapSo(q2))[1], thu = [];
    for (let q = 1; q <= 4; q++) for (let p = 0; p <= 40; p++) if (gcd(p, q) === 1 && !(p === 0 && q > 1)) thu.push(F(p * p, q * q));
    [2, 3, 7, 10, 30].forEach((x) => thu.push(F(x)));
    const B = (x) => ev(I[3], { x }), trong = thu.filter((x) => toNum(x) !== cam);
    assert.throws(() => B(F(cam)), /chia cho 0/); assert.ok(trong.length > 80 && trong.every((x) => eq(B(x), ev(gon, { x }))), ten.get(q2) + ": biểu thức rút gọn khác B");
    dungThuc(q2, [{ x: F(49) }], 5); assert.ok(/√x/.test(gon) && !/x −/.test(gon), "B đã rút gọn hết");
    doc(q3, /Tìm tất cả các giá trị của x sao cho A · B = A\.$/);
    const A = (x) => ev(I[2], { x }), ng = trong.filter((x) => eq(mul(A(x), B(x)), A(x)));
    // √x là nghiệm của phương trình bậc nhất ở mỗi trường hợp, nên mọi nghiệm là bình phương của một số hữu tỉ nhỏ
    laDapSo(q3, ng.sort((a, c) => toNum(c) - toNum(a)).map((x) => "x = " + fmtF(x)).join(" hoặc ")); assert.equal(ng.length, 2, ten.get(q3) + ": hai giá trị (một giá trị mất đi khi chia hai vế cho A)"); dungThuc(q3, ng.map((x) => ({ x })), 8);
    /* Bài II */
    const q4 = cau(b, 4), pt = doc(q4, /^1a\) Giải phương trình:\n(.+)\.$/)[1], n4 = giaiPt(pt);
    laDapSo(q4, n4.nghiem.slice().reverse().map((s) => "x = " + s).join(" và ")); assert.equal(n4.nghiem.length, 2, ten.get(q4) + ": hai nghiệm"); dungThuc(q4, n4.nghiem.map((s) => ({ x: fr(s) })), 8);
    const q5 = cau(b, 5), bpt = doc(q5, /^1b\) Giải bất phương trình:\n(.+)\.$/)[1], n5 = giaiBpt(bpt); laDapSo(q5, n5);
    assert.ok(/^x < −\d+$/.test(n5), ten.get(q5) + ": nghiệm dạng x < số âm"); dungThuc(q5, [{ x: sub(fr(n5.slice(4)), F(1)) }], 4);
    const q6 = cau(b, 6), h = doc(q6, /sấy khô tổng cộng (\d+) kg vải tươi và nhãn tươi, thu được tất cả (\d+) kg quả khô\. Biết khối lượng vải khô bằng (\d+)% khối lượng vải tươi, khối lượng nhãn khô bằng (\d+)% khối lượng nhãn tươi/).slice(1).map(Number);
    const y6 = div(sub(F(h[1]), mul(F(h[2], 100), F(h[0]))), F(h[3] - h[2], 100)), x6 = sub(F(h[0]), y6);
    assert.ok(isInt(x6) && isInt(y6) && toNum(x6) > 0 && toNum(y6) > 0, ten.get(q6) + ": hai khối lượng là số nguyên dương"); laDapSo(q6, `${fmt(x6)} kg vải tươi và ${fmt(y6)} kg nhãn tươi`); dungThuc(q6, [{ x: x6, y: y6 }], 14);
    /* Bài III: hình tròn bán kính R, π ≈ 3,14 */
    const q7 = cau(b, 7), q8 = cau(b, 8), p3 = b.passages["hn26-bai3"], R = +doc(q7, /hình tròn bán kính (\d+) m \(hình vẽ\)\. Lấy π ≈ 3,14\.$/, p3.text)[1], PI = F(157, 50);
    const s3 = hinh(p3.svg, "hn26 Bài III"), P3 = diem(s3), tron = circles(s3).filter((c) => c.r > 8), bk = lines(s3);
    assert.ok(tron.length === 1 && dist(tron[0].c, P3.O) < 0.1 && bk.length === 1 && dist(bk[0].a, P3.O) < 0.1 && gan(dist(bk[0].b, P3.O), tron[0].r, 0.1), "hình: bán kính vẽ từ tâm O đến đường tròn");
    const n3 = texts(s3).filter((t) => !t.b); assert.ok(n3.length === 1 && n3[0].t === R + " m" && dist(n3[0].at, mid(bk[0].a, bk[0].b)) < 12, "hình: số đo bán kính ghi cạnh bán kính");
    laDapSo(q7, `khoảng ${fmt(mul(F(2), mul(PI, F(R))))} m`); dungThuc(q7, [{ R: F(R) }], 4, "R");
    const gia = doc(q8, /là (\d{1,3}(?: \d{3})+) đồng một mét vuông/)[1], S = mul(PI, F(R * R)); laDapSo(q8, `khoảng ${fmt(mul(S, fr(gia)))} đồng`); dungThuc(q8, [{ R: F(R) }], 4, "R"); co(q8, fmt(S) + " (m²)");
    /* Bài IV: hình của đề bài chung (chưa vẽ đường tròn), hình của ý 3 */
    const q9 = cau(b, 9), q10 = cau(b, 10), q11 = cau(b, 11), p4 = b.passages["hn26-bai4"];
    doc(q9, /^Cho tam giác ABC cân tại A, O là trung điểm của cạnh BC\. Kẻ OD vuông góc với AB tại D và OE vuông góc với AC tại E \(hình vẽ\)\.$/, p4.text);
    doc(q9, /các điểm A, D, O, E nằm trên cùng một đường tròn\.$/); doc(q10, /Vẽ đường tròn \(O; OD\)\. Chứng minh AB và AC là hai tiếp tuyến/);
    doc(q11, /Trên cung nhỏ DE của đường tròn \(O; OD\) lấy điểm M khác D và E\. Tiếp tuyến của đường tròn tại M cắt AB, AC lần lượt tại P và Q \(hình vẽ\)\. Chứng minh:\ngóc POQ = góc ABC và BP · CQ = OB²\.$/);
    const h1 = hinh(p4.svg, "hn26 Bài IV"), h2 = hinh(q11.svg, "hn26 Bài IV ý 3");
    const coSo = (P) => {
      assert.ok(gan(dist(P.A, P.B), dist(P.A, P.C)) && dist(P.O, mid(P.B, P.C)) < 0.3 && giua(P.D, P.A, P.B) && giua(P.E, P.A, P.C) && vuong(P.D, P.O, P.A) && vuong(P.E, P.O, P.A), "hình: tam giác cân, O là trung điểm BC, OD ⊥ AB, OE ⊥ AC");
      const I = mid(P.A, P.O); [P.D, P.E].forEach((X) => assert.ok(gan(dist(I, X), dist(I, P.A)), "D, E nằm trên đường tròn đường kính AO"));
      assert.ok(gan(dist(P.O, P.D), dist(P.O, P.E)), "OE = OD");
    };
    const P1 = diem(h1); assert.deepEqual(Object.keys(P1).sort(), [..."ABCDEO"]); coSo(P1); canDoan(h1, P1, "AB", "AC", "BC", "OD", "OE"); assert.equal(circles(h1).filter((c) => c.r > 8).length, 0, "hình của ý 1, 2 chưa vẽ đường tròn");
    const P2 = diem(h2), C2 = circles(h2).filter((c) => c.r > 8); assert.deepEqual(Object.keys(P2).sort(), [..."ABCDEMOPQ"]); coSo(P2); canDoan(h2, P2, "AB", "AC", "BC", "OD", "OE", "PQ", "OM", "OP", "OQ");
    const tiepTuyen = (P, r) => {
      assert.ok(gan(dist(P.O, P.M), r) && dist(P.M, P.D) > 5 && dist(P.M, P.E) > 5 && gan(goc(P.O, P.D, P.M) + goc(P.O, P.M, P.E), goc(P.O, P.D, P.E), 0.2), "M thuộc cung nhỏ DE");
      assert.ok(giua(P.M, P.P, P.Q) && vuong(P.M, P.O, P.P) && giua(P.P, P.A, P.D) && giua(P.Q, P.A, P.E), "PQ là tiếp tuyến tại M, P thuộc AB, Q thuộc AC");
      assert.ok(gan(goc(P.O, P.P, P.Q), goc(P.B, P.A, P.C), 0.2), "góc POQ = góc ABC");
      assert.ok(gan(dist(P.B, P.P) * dist(P.C, P.Q), dist(P.O, P.B) ** 2, 1e-2 * dist(P.O, P.B) ** 2), "BP · CQ = OB²");
    };
    assert.ok(C2.length === 1 && dist(C2[0].c, P2.O) < 0.1 && gan(C2[0].r, dist(P2.O, P2.D)), "đường tròn (O; OD)"); tiepTuyen(P2, C2[0].r);
    // các điều phải chứng minh đúng với mọi tam giác cân, mọi M trên cung nhỏ DE
    for (const cao of [60, 110, 170, 260]) for (const f of [0.15, 0.4, 0.75]) {
      const O = [0, 0], Bx = [-100, 0], Cx = [100, 0], Ax = [0, cao], g = Math.atan2(cao, 100), r = 100 * Math.sin(g), o = (a, k) => [k * Math.cos(a), k * Math.sin(a)];
      const aD = Math.PI / 2 + g, aE = Math.PI / 2 - g, aM = aE + f * (aD - aE), P = { O, A: Ax, B: Bx, C: Cx, D: o(aD, r), E: o(aE, r), M: o(aM, r), P: o((aD + aM) / 2, r / Math.cos((aD - aM) / 2)), Q: o((aE + aM) / 2, r / Math.cos((aM - aE) / 2)) };
      coSo(P); tiepTuyen(P, r);
    }
    co(q9, "góc ADO = 90°", "góc AEO = 90°", "đường kính AO"); co(q10, "tam giác BDO bằng tam giác CEO", "OE = OD", "AC ⊥ OE"); co(q11, "góc BPO = góc COQ", "BP/CO = BO/CQ");
    /* Bài V: thử mọi phương án mua sách */
    const q12 = cau(b, 12), v = doc(q12, /dùng hết (\d{1,3}(?: \d{3})+) đồng để mua truyện tranh giá (\d{1,3}(?: \d{3})+) đồng một quyển và sách khoa học giá (\d{1,3}(?: \d{3})+) đồng một quyển\. Nhà trường yêu cầu số sách khoa học không ít hơn một nửa số truyện tranh/).slice(1).map((s) => toNum(fr(s))), pa = [];
    for (let x = 0; x * v[1] <= v[0]; x++) for (let y = 0; x * v[1] + y * v[2] <= v[0]; y++) if (x * v[1] + y * v[2] === v[0]) pa.push([x, y]);
    const hop = pa.filter(([x, y]) => 2 * y >= x), nhat = Math.max(...hop.map(([x, y]) => x + y)), chon = hop.filter(([x, y]) => x + y === nhat);
    assert.ok(pa.length >= 5 && hop.length >= 2 && chon.length === 1 && pa.some(([x, y]) => x + y > nhat), ten.get(q12) + ": điều kiện về số sách phải có tác dụng, chỉ một phương án tốt nhất");
    laDapSo(q12, `${chon[0][0]} quyển truyện tranh và ${chon[0][1]} quyển sách khoa học`); dungThuc(q12, [{ x: F(chon[0][0]), y: F(chon[0][1]) }], 14); co(q12, `x + y ≤ ${nhat}`);
  },
  "toan9-ck1-hcm2026": (b) => {
    const q1 = cau(b, 1), A = ev(doc(q1, /^Rút gọn biểu thức:\nA = (.+)\.$/)[1]), a = Math.round(toNum(A)); assert.ok(gan(toNum(A), a, 1e-9), ten.get(q1) + ": kết quả là số nguyên"); laDapSo(q1, "A = " + a); dungThuc(q1, [{}], 11);
    const q2 = cau(b, 2), n2 = giaiPt(doc(q2, /^a\) Giải phương trình:\n(.+)\.$/)[1]); assert.equal(n2.nghiem.length, 2, ten.get(q2) + ": hai nghiệm"); laDapSo(q2, n2.nghiem.slice().reverse().map((s) => "x = " + s).join(" và ")); dungThuc(q2, n2.nghiem.map((s) => ({ x: fr(s) })), 8);
    const q3 = cau(b, 3), n3 = giaiPt(doc(q3, /^b\) Giải phương trình:\n(.+)\.$/)[1]); assert.ok(n3.nghiem.length === 1 && n3.loai.length === 2 && !n3.loai.includes(n3.nghiem[0]), ten.get(q3) + ": một nghiệm, ĐKXĐ loại hai giá trị"); laDapSo(q3, "x = " + n3.nghiem[0]);
    co(q3, `ĐKXĐ: ${n3.loai.slice().reverse().map((s) => "x ≠ " + s).join(" và ")}`); dungThuc(q3, [{ x: fr(n3.nghiem[0]) }], 9);
    const q4 = cau(b, 4), n4 = giaiBpt(doc(q4, /^c\) Giải bất phương trình:\n(.+)\.$/)[1]); laDapSo(q4, n4); assert.ok(/^x ≥ −\d+$/.test(n4), ten.get(q4) + ": nghiệm dạng x ≥ số âm"); dungThuc(q4, [{ x: fr(n4.slice(4)) }], 5);
    /* Bài 3: cửa sổ mở hắt, tam giác vuông AHC đọc từ hình */
    const q5 = cau(b, 5), d = doc(q5, /cao (\d+,\d+) m, có bản lề ở mép trên A\. Khi mở, cánh cửa AC tạo với khung cửa thẳng đứng AB một góc (\d+)°.*khoảng cách CH từ mép dưới của cánh cửa đến khung cửa \(làm tròn đến xăng-ti-mét\)\.$/), h5 = hinh(q5.svg, "hcm26 Bài 3"), P5 = diem(h5);
    const dai = toNum(fr(d[1])), CH = dai * Math.sin(+d[2] * RAD); laDapSo(q5, `khoảng ${lamTron(CH * 100, 0)} cm`); dungThuc(q5, [{}], 1); co(q5, `CH = AC · sin A = ${d[1]} · sin ${d[2]}°`);
    assert.ok(gan(P5.A[0], P5.B[0], 0.01) && P5.B[1] > P5.A[1] && gan(dist(P5.A, P5.B), dist(P5.A, P5.C)) && gan(goc(P5.A, P5.B, P5.C), +d[2], 0.2) && giua(P5.H, P5.A, P5.B) && vuong(P5.H, P5.A, P5.C), "hình: khung cửa thẳng đứng, AC = AB, góc BAC đúng số đo, CH ⊥ AB");
    canDoan(h5, P5, "AB", "AC", "CH"); assert.ok(gan(dist(P5.C, P5.H) / dist(P5.A, P5.C), CH / dai, 0.003), "hình: CH đúng tỉ lệ");
    const n5 = Object.fromEntries(texts(h5).filter((t) => !t.b).map((t) => [t.t, t.at])); assert.deepEqual(Object.keys(n5).sort(), [d[1] + " m", d[2] + "°"].sort());
    assert.ok(dist(n5[d[1] + " m"], mid(P5.A, P5.C)) < 40 && goc(P5.A, P5.B, [n5[d[2] + "°"][0], n5[d[2] + "°"][1] - 5]) < +d[2], "hình: số đo ghi cạnh AC, trong góc A");
    /* Bài 4: mặt bàn; chu vi, diện tích theo x thử nhiều giá trị */
    const q6 = cau(b, 6), q7 = cau(b, 7), p4 = b.passages["hcm26-bai4"], hon = fr(doc(q6, /hình chữ nhật có chiều rộng 2x \(m\) với x > 0, chiều dài hơn chiều rộng (\d+,\d+) m; hai đầu là hai nửa hình tròn có đường kính bằng chiều rộng của hình chữ nhật\.$/, p4.text)[1]);
    doc(q6, /biểu thức thu gọn theo x biểu thị chu vi của mặt bàn\.$/); const C = doc(q6, /^C = (.+)$/, dapSo(q6))[1];
    [0.3, 0.5, 1, 2.75].forEach((x) => assert.ok(gan(toNum(ev(C, { x })), 2 * (2 * x + toNum(hon)) + 2 * Math.PI * x, 1e-9), ten.get(q6) + ": chu vi")); assert.equal((C.match(/x/g) || []).length, 1, "biểu thức đã thu gọn"); dungThuc(q6, [{ x: 0.6 }], 2);
    doc(q7, /Tính diện tích của mặt bàn khi chiều dài của hình chữ nhật bằng hai lần chiều rộng \(làm tròn đến hàng phần trăm của mét vuông\)\.$/);
    const x7 = div(hon, F(2)), S7 = toNum(mul(mul(F(2), x7), add(mul(F(2), x7), hon))) + Math.PI * toNum(x7) ** 2; laDapSo(q7, `khoảng ${lamTron(S7, 2)} m²`); dungThuc(q7, [{ x: x7 }], 6);
    const h4 = hinh(p4.svg, "hcm26 Bài 4"), pd = /<path d="M ([\d.]+) ([\d.]+) L ([\d.]+) \2 A ([\d.]+) \4 0 0 1 \3 ([\d.]+) L \1 \5 A \4 \4 0 0 1 \1 \2 Z"/.exec(h4); assert.ok(pd, "hình: hình chữ nhật và hai nửa đường tròn");
    const [xa, ya, xb, r4, yb] = pd.slice(1).map(Number); assert.ok(gan(yb - ya, 2 * r4, 0.01) && gan((xb - xa) / (yb - ya), 2, 0.01), "hình: đúng tỉ lệ với x tìm được");
    assert.deepEqual(lines(h4).map((l) => [l.a[0], l.b[0], l.a[1], l.b[1], l.dash]), [[xa, xa, ya, yb, true], [xb, xb, ya, yb, true]], "hình: hai cạnh chiều rộng vẽ nét đứt"); assert.deepEqual(texts(h4).map((t) => t.t), ["2x (m)"]);
    /* Bài 5: đọc sách, thử mọi số trang */
    const q8 = cau(b, 8), g = doc(q8, /mỗi ngày đọc (\d+) trang\. Thực tế mỗi ngày Khôi đọc được (\d+) trang nên đọc xong cả cuốn tiểu thuyết và (\d+) trang phụ lục in ở cuối sách sớm hơn dự định (\d+) ngày/).slice(1).map(Number), tr = [];
    for (let x = 1; x <= 3000; x++) if (x % g[0] === 0 && (x + g[2]) % g[1] === 0 && x / g[0] - (x + g[2]) / g[1] === g[3]) tr.push(x);
    assert.equal(tr.length, 1, ten.get(q8) + ": đúng một số trang thoả mãn"); laDapSo(q8, tr[0] + " trang"); dungThuc(q8, [{ x: F(tr[0]), y: F(tr[0] / g[0]) }], 12);
    /* Bài 6: hình vuông cạnh R, một phần đường tròn (A; R) */
    const q9 = cau(b, 9), q10 = cau(b, 10), q11 = cau(b, 11), p6 = b.passages["hcm26-bai6"];
    doc(q9, /^Cho hình vuông ABCD có cạnh bằng R và đường tròn \(A; R\)\. Lấy điểm E trên cạnh BC \(E khác B và C\), kẻ tiếp tuyến EF của đường tròn \(F là tiếp điểm, F khác B\)\. Đường thẳng EF cắt cạnh CD tại G, hai đoạn thẳng AE và BF cắt nhau tại H/, p6.text);
    doc(q9, /^a\) Chứng minh AE ⊥ BF\.$/); doc(q10, /hai tam giác AHB, ABE đồng dạng, từ đó suy ra:\nBF · AE = 2 · AB · BE\.$/); doc(q11, /^c\) Cho BE = R\/2\. Tính độ dài đoạn thẳng DG theo R\.$/);
    const h6 = hinh(p6.svg, "hcm26 Bài 6"), P = diem(h6), R = dist(P.A, P.B); assert.deepEqual(Object.keys(P).sort(), [..."ABCDEFGH"]); canDoan(h6, P, "AB", "BC", "CD", "AD", "AE", "BF", "AF", "EG");
    const ch = (P, R) => {
      assert.ok(["BC", "CD", "DA"].every((s) => gan(dist(P[s[0]], P[s[1]]), R)) && vuong(P.A, P.B, P.D) && giua(P.E, P.B, P.C) && gan(dist(P.A, P.F), R) && vuong(P.F, P.A, P.E) && dist(P.F, P.B) > 5, "hình vuông cạnh R; EF là tiếp tuyến tại F, F khác B");
      assert.ok(giua(P.G, P.C, P.D) && giua(P.F, P.E, P.G) && giua(P.H, P.A, P.E) && giua(P.H, P.B, P.F), "E, F, G thẳng hàng; H là giao điểm của AE và BF");
      assert.ok(vuong(P.H, P.A, P.B) && gan(dist(P.H, P.B), dist(P.H, P.F)) && gan(goc(P.B, P.A, P.H), goc(P.E, P.A, P.B), 0.2), "AE ⊥ BF tại trung điểm H của BF; hai tam giác AHB, ABE đồng dạng");
      assert.ok(gan(dist(P.B, P.F) * dist(P.A, P.E), 2 * R * dist(P.B, P.E), 1e-2 * R * R), "BF · AE = 2 · AB · BE");
    };
    ch(P, R); assert.ok(gan(dist(P.B, P.E) / R, 1 / 2, 0.003), "hình: BE = R/2");
    const cung = /<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) \3 0 0 1 ([\d.]+) ([\d.]+)"/.exec(h6); assert.ok(cung && gan(+cung[3], R, 0.1), "hình: cung tròn bán kính R");
    const [u, w] = [[+cung[1], +cung[2]], [+cung[4], +cung[5]]]; assert.ok(gan(dist(u, P.A), R) && gan(dist(w, P.A), R) && gan(goc(P.A, u, w), goc(P.A, u, P.D) + 90 + goc(P.A, P.B, w), 0.3), "hình: cung tròn tâm A đi qua D và B");
    // DG theo R: tiếp tuyến qua E với BE = tR cắt CD tại G; đo từ hình, tính bằng toạ độ với nhiều vị trí của E
    const DG = (t) => { const E = [1, t], F_ = [(1 - t * t) / (1 + t * t), (2 * t) / (1 + t * t)], G = giaoDiem(E, F_, [0, 1], [1, 1]), H = giaoDiem([0, 0], E, [1, 0], F_), k = 200, o = (p) => [p[0] * k, -p[1] * k]; ch({ A: o([0, 0]), B: o([1, 0]), C: o([1, 1]), D: o([0, 1]), E: o(E), F: o(F_), G: o(G), H: o(H) }, k); return G[0]; };
    [0.2, 0.35, 0.5, 0.7, 0.85].forEach((t) => assert.ok(gan(DG(t), (1 - t) / (1 + t), 1e-9)));
    assert.ok(gan(dist(P.D, P.G) / R, DG(0.5), 0.003), "hình: DG đúng tỉ lệ"); laDapSo(q11, `DG = R/${Math.round(1 / DG(0.5))}`);
    co(q9, "EB = EF", "AB = AF = R"); dungThuc(q11, [{ R: F(6), y: F(2) }], 6, "Ry"); co(q10, "góc AHB = góc ABE", "HB/BE = AB/AE", "BF = 2HB");
  },
};
const tinhLai = (b) => { try { RIENG[b.id](b); } catch (e) { e.message = b.id + ": " + e.message; throw e; } };
DE.forEach(tinhLai);
assert.ok(ALL.every((q) => daKiem.has(q)), "câu chưa được kiểm tra: " + ALL.filter((q) => !daKiem.has(q)).map((q) => ten.get(q)));
const HINH = DE.flatMap((b) => Object.values(b.passages).map((p) => p.svg).concat(b.questions.map((q) => q.svg)).filter(Boolean));
assert.ok(HINH.every((s) => hinhDaDoc.has(s)), "hình chưa được đọc lại");
const soDem = { cau: ALL.length, hinh: HINH.length, he: soQuanHe };

/* ---------- dò lộ đáp án trong một đề (mọi ý cùng hiện) ----------
   Kết quả của một ý (sau “Đáp số:”): phân số, số thập phân, số kèm đơn vị, biểu thức có chữ, điều kiện “x < …”, và số nguyên từ 10 ở vị trí kết quả. Không
   được có ở: đề bài chung, chữ trong hình, đề bài của ý khác, thang chấm và lời giải của ý đứng trước. */
const KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const ketQua = (q) => {
  const m = /(?:^|\n)Đáp số: (.+)\.$/.exec(q.x); if (!m) return [];
  const s = m[1], ra = new Set();
  (s.match(/−?\d+\/\d+|\d+,\d+|\d{1,3}(?: \d{3})+|x [<>≤≥] −?\d+|(?:[A-Z]|DG) = [^\s,;]*[√πR(][^;]*/g) || []).forEach((x) => ra.add(x));
  for (const k of s.matchAll(/(?:^|[\s(])(?<!\d )(−?\d{2,})(?![\d,/]| \d{3})/g)) ra.add("#" + k[1]);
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
const lo = DE.flatMap((b) => doLo(b, b.questions).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Kết quả có ở câu khác (xem tay):\n" + lo.join("\n") + "\nKết quả đem dò: " + ALL.map((q) => ten.get(q) + " " + ketQua(q).join(" | ")).join("; "));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem: hai đề toàn tự luận, đề “Ôn chủ đề” chỉ rút câu chấm tự động nên không câu nào của kho hiện cùng hai đề này;
// các số một chữ số trùng nhau tình cờ
const DA_XEM = ["toan9-ck1-hn2026#1 → toan9-ck1-ngau-nhien#65: 1", "toan9-ck1-hn2026#3 → toan9-ck1-ngau-nhien#65: 1", "toan9-ck1-hn2026#4 → toan9-gk1-ngau-nhien#19: 8",
  "toan9-ck1-hcm2026#1 → toan9-ck1-ngau-nhien#25: 3", "toan9-ck1-hcm2026#2 → toan9-gk1-de2#10: 2 và x", "toan9-ck1-hcm2026#3 → toan9-gk1-de2#10: x = −5",
  "toan9-ck1-hcm2026#8 → toan9-gk1-de1#9: 3", "toan9-ck1-hcm2026#8 → toan9-gk1-ngau-nhien#21: 3", "toan9-ck1-hcm2026#10 → toan9-ck1-de1#23: 2"];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.startsWith(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ----------
   TU_CHUNG: cụm chung của khung đề, lời dặn làm tròn, tên tính chất, thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["làm tròn đến hàng phần trăm của", "tính chất hai tiếp tuyến cắt nhau"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const CUM_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length), nho = new Map();
const khongDau = (s) => {
  if (!nho.has(s)) { let t = " " + boDau(s) + " "; CUM_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); nho.set(s, t.replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); }
  return nho.get(s);
};
TU_CHUNG.forEach((p) => assert.deepEqual(khongDau(p), ["|"], "cụm chung thay bằng dấu ngăn"));
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
// trường chữ của hai đề: [mã ý, chữ]; đề bài chung tính vào ý đầu của bài
const truong = (deBai) => DE.flatMap((b) => Object.values(b.passages).map((p) => [`${KHUNG[b.id].ma} ${p.title}`, p.text]).concat(b.questions.flatMap((q) => (deBai ? [q.q] : chu(q)).map((s) => [ten.get(q), s]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([at, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(at); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((at) => [...ids].map((id) => `${at} ~ ${id}: ${c}`))); };
const rieng = (b) => b.questions.filter((q) => !b.pool || q.src === b.id), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter(Boolean);
const KHAC = BANKS.filter((b) => !DE.includes(b)), tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|"));
{
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 9-toan.js
  const goc9 = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}−]+/gu, ""), cu = new Set(KHAC.filter((b) => b.file === "9-toan.js").flatMap((b) => b.questions.map((q) => goc9(q.q))));
  ALL.forEach((q) => assert.ok(!cu.has(goc9(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  const toan9 = KHAC.filter((b) => b.file === "9-toan.js").flatMap((b) => rieng(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) })).concat(b.pool ? [] : Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.deepEqual(tim(truong(true), toan9, 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 9-toan.js");
  // câu của mọi kho khác, cả kho cuối kì I
  const khac = KHAC.flatMap((b) => rieng(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(b.pool ? [] : Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(khac.length > 20000 && khac.some((x) => x.id.startsWith(POOL.id)) && khac.some((x) => /^toan9-ck1-de1#/.test(x.id)), "so với mọi kho, cả kho cuối kì I");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), khac, 6).join("\n"));
  assert.deepEqual(tim(truong(), khac, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  // giữa hai đề với nhau
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([at]) => at.startsWith(KHUNG[d.id].ma)), nguon = cua(c).map(([at, s]) => ({ id: at, w: tu([s]) }));
    assert.deepEqual(tim(cua(b), nguon, 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = ["lop-6/toan-6-tap-1", "lop-6/toan-6-tap-2", "lop-7/toan-7-tap-1", "lop-7/toan-7-tap-2", "lop-8/toan-8-tap-1", "lop-8/toan-8-tap-2", "lop-9/toan-9-tap-1", "lop-9/toan-9-tap-2"].map((c) => path.join(BOOK, c, "chu.txt")).filter((f) => fs.existsSync(f));
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), tap1 = SACH.find((f) => /toan-9-tap-1/.test(f)); assert.ok(tap1, "OnUp-Book có Toán 9 tập một");
  KHONG_DAY.forEach(([re, s]) => assert.ok(!re.test(chuSach(tap1).normalize("NFC")), `KHONG_DAY: “${s}” có trong chữ OCR của Toán 9 tập một, xem lại danh sách`));
  const nguon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), nguon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách Toán 6–9 (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); c.questions.forEach((q, i) => ten.set(q, "thử#" + (i + 1))); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); };
  const hong = (b, re, f) => assert.throws(() => tinhLai(chep(b, f)), re), hongK = (b, re, f) => assert.throws(() => soatKhung(chep(b, f)), re);
  // khung: điểm của ý, đổi chỗ hai ý, chủ đề lạ, số phút, lời dặn nói là đề thật
  hongK(hn, /điểm của ý/, (c) => { c.questions[4].pt = 0.5; }); hongK(hcm, /đề bài mở đầu/, (c) => { const q = c.questions; [q[1], q[2]] = [q[2], q[1]]; }); hongK(hn, /chủ đề/, (c) => { c.questions[0].topic = "Góc nội tiếp"; });
  hongK(hcm, /90 phút/, (c) => { c.minutes = 120; }); hongK(hn, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); });
  assert.throws(() => soatChu(chep(hn, (c) => { c.questions[8].x += " Góc nội tiếp chắn nửa đường tròn là góc vuông."; })), /góc nội tiếp/); assert.throws(() => soatChu(chep(hn, (c) => { c.questions[5].q += " Hai tổ làm vượt mức 10%."; })), /bối cảnh/);
  // đáp số, số trong lời giải, thang chấm sai
  hong(hn, /đáp số/, (c) => thay(c.questions[0], "x", "Đáp số: A = 1/4", "Đáp số: A = 1/2")); hong(hn, /khác B/, (c) => thay(c.questions[1], "x", "Đáp số: B = 6/(√x + 5)", "Đáp số: B = 6/(√x + 4)")); hong(hn, /đáp số/, (c) => thay(c.questions[2], "x", "Đáp số: x = 16 hoặc x = 1.", "Đáp số: x = 16."));
  hong(hn, /sai «5x \+ 6y = 4 330»/, (c) => thay(c.questions[5], "x", "5x + 6y = 4 320}", "5x + 6y = 4 330}")); hong(hn, /sai «0,25x \+ 0,3y = 226»/, (c) => thay(c.questions[5].rubric[2], "c", "= 216", "= 226"));
  hong(hn, /đáp số/, (c) => thay(c.questions[11], "x", "Đáp số: 20 quyển truyện tranh và 10", "Đáp số: 27 quyển truyện tranh và 6"));
  hong(hcm, /một nghiệm/, (c) => thay(c.questions[2], "q", "− 3/(x + 4)", "− 2/(x + 4)")); hong(hcm, /đáp số/, (c) => thay(c.questions[3], "q", "7x + 8", "7x + 11")); hong(hcm, /đáp số/, (c) => thay(c.questions[7], "x", "Đáp số: 408", "Đáp số: 420")); hong(hcm, /sai «R²\/4/, (c) => thay(c.questions[10], "x", "R² − 2Ry", "R² − Ry"));
  // hình vẽ sai: O lệch trung điểm, M ngoài cung, góc cửa sổ, G lệch, số đo bán kính, tỉ lệ mặt bàn
  const doi = (s, a, c) => { assert.ok(s.includes(a), "tự thử: hình không có «" + a + "»"); return s.split(a).join(c); };
  hong(hn, /trung điểm/, (c) => { const p = c.passages["hn26-bai4"]; p.svg = doi(p.svg, 'cx="160" cy="176"', 'cx="166" cy="176"'); }); hong(hn, /đoạn thẳng OM|M thuộc cung nhỏ DE/, (c) => { const P = diem(c.questions[10].svg); c.questions[10].svg = doi(c.questions[10].svg, `cx="${P.M[0]}" cy="${P.M[1]}"`, `cx="${P.M[0]}" cy="${P.M[1] - 5}"`); });
  hong(hn, /số đo bán kính/, (c) => { const p = c.passages["hn26-bai3"]; p.svg = doi(p.svg, ">5 m<", ">6 m<"); }); hong(hcm, /góc BAC đúng số đo|đáp số|đúng tỉ lệ/, (c) => { thay(c.questions[4], "q", "một góc 25°", "một góc 35°"); });
  hong(hcm, /đoạn thẳng EG|thẳng hàng/, (c) => { const p = c.passages["hcm26-bai6"], P = diem(p.svg); p.svg = doi(p.svg, `cx="${P.G[0]}" cy="${P.G[1]}"`, `cx="${P.G[0] + 9}" cy="${P.G[1]}"`); }); hong(hcm, /tỉ lệ|nửa đường tròn/, (c) => { const p = c.passages["hcm26-bai4"]; p.svg = doi(p.svg, " 256 ", " 240 "); });
  // dò lộ: kết quả ý sau có ở lời giải ý trước, ở đề bài chung, ở đề bài ý khác
  const lo2 = (b, f) => { const c = chep(b, f); return doLo(c, c.questions); };
  assert.deepEqual(lo2(hn, (c) => { c.questions[0].x += " Chẳng hạn B = 6/(√x + 5)."; }), ["#1 → #2: B = 6/(√x + 5)"]); assert.deepEqual(lo2(hn, (c) => { c.passages["hn26-bai3"].text += " Chu vi là 31,4 m."; }), ["đề bài chung → #7: 31,4"]);
  assert.deepEqual(lo2(hcm, (c) => { c.questions[1].q += " Cho biết tiểu thuyết dài bằng 408 trang."; }), ["#2 → #8: #408"]);
  // bộ đọc đẳng thức: chữ Việt, đơn vị, danh sách không lẫn vào; đẳng thức sai bị bắt
  assert.deepEqual(quanHe("Khi đó √x = √36 = 6 (m), suy ra x − 4 > 1; 0 < y < 8.", "xy"), [["√x", "=", "√36", "=", "6"], ["x − 4", ">", "1"], ["0", "<", "y", "<", "8"]]);
  assert.ok(dungHe(["1,2 · sin 25°", "≈", "0,507"]) && !dungHe(["1,2 · sin 25°", "≈", "0,517"]) && dungHe(["480 · 25% + 320 · 30%", "=", "216"]) && !dungHe(["√63", "=", "7√3"]));
  assert.ok(eq(ev("√63 − 14/√7 + √((√7 − 3)²)"), F(3)) && eq(ev("|√7 − 3|"), 3 - Math.sqrt(7)) && toNum(ev("(4 + 2π)x + 2,4", { x: F(0) })) === 2.4 && giaiBpt("5 − 2x ≤ x − 4") === "x ≥ 3" && giaiPt("2/(x − 1) = 1").nghiem.join() === "3");
}
console.log(`${soDem.cau} ý của ${DE.length} đề đã tính lại đáp án; đọc lại ${soDem.hinh} hình, thử lại ${soDem.he} đẳng thức, bất đẳng thức của thang chấm, lời giải.`);
console.log("MATH OK");
