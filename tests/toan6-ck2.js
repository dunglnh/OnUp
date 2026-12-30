// Tính lại đáp án ngân hàng Toán 6 cuối năm (data/banks/6-toan.js): hai đề cố định toan6-ck2-de1, toan6-ck2-de2 và các câu riêng
// của đề ngẫu nhiên toan6-ck2-ngau-nhien (Phiên N18; học kì II, Bài 23–43). Mỗi câu: kiểm tra đề có đúng số liệu (has) rồi so đáp án
// với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai a, đúng/sai 4 ý a (4 ý), trả lời bằng số ans, nối cột
// r[i] của từng ô l[i], sắp xếp thứ tự o; tự luận: các bước trong thang chấm và đáp án gợi ý. Phân số và số thập phân tính bằng số
// hữu tỉ chính xác (như tests/toan6-gk2.js); làm tròn theo quy tắc của sách; tỉ số phần trăm; mệnh đề "… < …" của câu đúng/sai 4 ý
// tính lại bằng bộ đọc biểu thức. Câu có hình: đọc toạ độ trong hình (điểm thuộc đường thẳng, ba điểm thẳng hàng, hai đường thẳng
// cắt nhau, điểm nằm giữa, độ dài theo tỉ lệ hoặc lưới ô vuông, trung điểm; số đo góc trên thước đo góc, điểm trong của góc, số tia
// chung gốc; số biểu tượng của biểu đồ tranh, chiều cao cột của biểu đồ cột, biểu đồ cột kép theo trục số) rồi mới tính; xác suất
// thực nghiệm = số lần sự kiện xảy ra : tổng số lần; góc giữa hai kim đồng hồ theo số khoảng giữa hai vạch số (mỗi khoảng 30°).
// Cuối cùng kiểm tra mức độ và ma trận (mỗi ô có ít nhất gấp đôi số câu ô đó rút, ngoài mỗi đề cố định vẫn đủ; rút thử nhiều lần
// ra đúng 10 Biết, 8 Hiểu, 7 Vận dụng, nhiều nhất 2 câu tự luận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài
// không trùng câu nào khác trong data/banks/6-toan.js và dò lộ đáp án giữa các câu rút được cùng lúc (Rút ra N5, N24, N8). Phiên RS6-1
// thêm luật về lựa chọn đúng, kiểu Đ/S, tên hình, cách viết đơn vị (`luatRS`, giống ở tests/toan6-gk2.js).
// Chạy: node tests/toan6-ck2.js → in MATH OK.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan6-ck2-ngau-nhien";

/* ---------- số hữu tỉ chính xác: { n, d } với d > 0, tối giản ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const neg = (a) => F(-a.n, a.d);
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => F(a.n * b.n, a.d * b.d);
const inv = (a) => F(a.d, a.n);
const div = (a, b) => mul(a, inv(b));
const cmp = (a, b) => a.n * b.d - b.n * a.d;
const eq = (a, b) => cmp(a, b) === 0;
const abs = (a) => F(Math.abs(a.n), a.d);
const sum = (xs) => xs.reduce((s, x) => add(s, x), F(0));
const toNum = (a) => a.n / a.d;
const isInt = (a) => a.d === 1;
// đọc một số viết như trong đề: "−3/7", "6/−10", "2 3/5" (hỗn số, tử nhỏ hơn mẫu), "15/1 000", "3", "1 800", "2,35", "−0,27"
const fr = (s) => {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, " ");
  let m = /^(-?)(\d+) (\d+)\/(\d+)$/.exec(s);
  if (m && +m[3] < +m[4]) { const v = F(+m[2] * +m[4] + +m[3], +m[4]); return m[1] ? neg(v) : v; }
  m = /^(-?\d{1,3}(?: \d{3})+|-?\d+)\/(-?\d{1,3}(?: \d{3})+|-?\d+)$/.exec(s);
  if (m) return F(+m[1].replace(/ /g, ""), +m[2].replace(/ /g, ""));
  m = /^(-?)(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s);
  if (m) { const ip = m[2].replace(/ /g, ""), fp = m[3] || ""; const v = F(+(ip + fp), 10 ** fp.length); return m[1] ? neg(v) : v; }
  throw new Error("không đọc được số: " + s);
};
const thou = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const fmtInt = (a) => { assert.ok(isInt(a), "không phải số nguyên: " + a.n + "/" + a.d); return (a.n < 0 ? "−" : "") + thou(String(Math.abs(a.n))); };
// phân số viết như trong đề, dấu "−" Unicode ("−3/2"); fmtAns: dạng ans của câu trả lời bằng số ("-3/2", dấu trừ ASCII)
const fmtF = (a) => (isInt(a) ? fmtInt(a) : (a.n < 0 ? "−" : "") + Math.abs(a.n) + "/" + a.d);
const fmtAns = (a) => (isInt(a) ? String(a.n) : a.n + "/" + a.d);
// số thập phân viết kiểu Việt Nam ("−2,35", "2 695,5", "108 000"); k: số chữ số sau dấu phẩy (không ghi thì vừa đủ)
const fmtDec = (a, k) => {
  let e = 0; let d = a.d; while (d % 2 === 0) { d /= 2; e++; } let e5 = 0; while (d % 5 === 0) { d /= 5; e5++; }
  assert.equal(d, 1, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const places = k === undefined ? Math.max(e, e5) : k;
  assert.ok(places >= Math.max(e, e5), "cần nhiều chữ số thập phân hơn: " + a.n + "/" + a.d);
  const scaled = Math.abs(a.n) * (10 ** places / a.d);
  assert.ok(Number.isInteger(scaled));
  const s = String(scaled).padStart(places + 1, "0");
  const ip = thou(s.slice(0, s.length - places)), fp = s.slice(s.length - places);
  return (a.n < 0 ? "−" : "") + ip + (places ? "," + fp : "");
};
// làm tròn đến hàng 10^(−k) (k = 1: phần mười; k = −2: hàng trăm) theo quy tắc của sách: chữ số bên phải ≥ 5 thì tăng; số âm thì làm tròn số đối rồi đặt dấu "−"
const roundTo = (a, k) => {
  const p = k >= 0 ? F(10 ** k) : F(1, 10 ** -k);
  const t = mul(abs(a), p), r = Math.floor(toNum(add(t, F(1, 2))));
  assert.ok(t.d <= 1e9);
  const v = div(F(r), p);
  return a.n < 0 ? neg(v) : v;
};
const pct = (a, b) => fmtDec(mul(div(a, b), F(100))) + "%";
const C2 = (n) => (n * (n - 1)) / 2;
/* bộ đọc biểu thức viết như trong đề: số (phân số a/b, số thập phân, số ngăn hàng nghìn), + − · : và ngoặc, chữ cái thay bằng số (vars);
   "/" là phân số, ưu tiên cao nhất ("−8/−20" là (−8)/(−20)); tính bằng số hữu tỉ chính xác */
function ev(src, vars) {
  const s = String(src).replace(/[−–]/g, "-");
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { i++; continue; }
    let m = /^\d{1,3}(?: \d{3})+(?:,\d+)?(?![\d])/.exec(s.slice(i)) || /^\d+(?:,\d+)?/.exec(s.slice(i));
    if (m) { toks.push({ t: "n", v: fr(m[0]) }); i += m[0].length; continue; }
    if ("+-·:/()".includes(c)) { toks.push({ t: c }); i++; continue; }
    if (/[a-z]/.test(c)) { assert.ok(vars && vars[c] !== undefined, "biến lạ " + c + " trong " + src); toks.push({ t: "n", v: vars[c] }); i++; continue; }
    throw new Error("kí tự lạ “" + c + "” trong " + src);
  }
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const atom = () => { const t = next(); assert.ok(t, "thiếu số trong " + src); if (t.t === "n") return t.v; if (t.t === "(") { const v = expr(); assert.equal(next().t, ")", "thiếu ngoặc đóng trong " + src); return v; } if (t.t === "-") return neg(atom()); throw new Error("không hiểu " + src); };
  const frac = () => { let v = atom(); while (peek() && peek().t === "/") { next(); v = div(v, atom()); } return v; };
  const term = () => { let v = frac(); while (peek() && (peek().t === "·" || peek().t === ":")) { const op = next().t, w = frac(); v = op === "·" ? mul(v, w) : div(v, w); } return v; };
  const expr = () => { let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = next().t, w = term(); v = op === "+" ? add(v, w) : sub(v, w); } return v; };
  const v = expr();
  assert.equal(p, toks.length, "thừa kí tự trong " + src);
  return v;
}
// mệnh đề "A = B", "A < B", "A > B" đúng hay sai
const stmt = (s, vars) => {
  const m = /^(.+?) (=|<|>) (.+)$/.exec(s); assert.ok(m, "mệnh đề lạ: " + s);
  const c = cmp(ev(m[1], vars), ev(m[3], vars));
  return m[2] === "=" ? c === 0 : m[2] === "<" ? c < 0 : c > 0;
};
const list = (q, re) => { const m = re.exec(q.q); assert.ok(m, "không thấy danh sách số trong: " + q.q); return m[1].split(";").map((x) => x.trim()); };

/* ---------- hình ---------- */
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const lines = (svg) => [...svg.matchAll(/<line [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "", w: +(a["stroke-width"] || 1) }; });
const polys = (svg) => [...svg.matchAll(/<polygon [^>]*>/g)].map((m) => nums(attrs(m[0]).points));
const dots = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return [+a.cx, +a.cy]; });
const rects = (svg) => [...svg.matchAll(/<rect [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill || "none" }; });
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2] }; });
const subv = (p, q) => [p[0] - q[0], p[1] - q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const close = (x, y, e) => Math.abs(x - y) <= (e || 1e-6) * Math.max(1, Math.abs(x), Math.abs(y));
const nhan = (svg, name) => { const t = texts(svg).filter((x) => x.t === name); assert.equal(t.length, 1, "hình cần đúng một nhãn " + name); return t[0].at; };
const dinh = (pts, svg, name) => { const at = nhan(svg, name); const p = pts.slice().sort((p, q) => dist(p, at) - dist(q, at))[0]; assert.ok(dist(p, at) < 40, "nhãn " + name + " phải đặt cạnh điểm"); return p; };
const diem = (svg, names) => { const ps = dots(svg), o = {}; names.forEach((n) => (o[n] = dinh(ps, svg, n))); assert.equal(new Set(Object.values(o).map(String)).size, names.length, "mỗi nhãn một điểm"); return o; };
const thangHang = (p, q, r) => Math.abs(cross(subv(q, p), subv(r, p))) <= 1e-6 * dist(p, q) * dist(p, r);
const thuoc = (p, L) => Math.abs(cross(subv(L.b, L.a), subv(p, L.a))) <= 1e-6 * dist(L.a, L.b) * Math.max(1, dist(p, L.a)); // p thuộc đường thẳng L
const namGiua = (m, a, b) => thangHang(a, m, b) && dot(subv(a, m), subv(b, m)) < 0; // m nằm giữa a và b
const doiNhau = (o, a, b) => namGiua(o, a, b); // hai tia Oa, Ob đối nhau khi O nằm giữa a và b
const duongThang = (svg) => { const L = lines(svg).filter((l) => l.stroke !== "line" && l.w === 2); assert.equal(L.length, 1, "hình cần đúng một đường thẳng, tia hoặc đoạn thẳng"); return L[0]; };
const tiLe = (xs) => { // các độ dài tỉ lệ với nhau: trả về đơn vị (pixel của 1 cm) nếu xs[i].px / xs[i].cm bằng nhau
  const u = xs[0].px / xs[0].cm; xs.forEach((x) => assert.ok(close(x.px / x.cm, u, 1e-6), "độ dài trong hình phải đúng tỉ lệ")); return u;
};
const oLuoi = (svg) => {
  const xs = [...new Set(lines(svg).filter((l) => l.stroke === "line" && l.a[0] === l.b[0]).map((l) => l.a[0]))].sort((a, b) => a - b);
  const d = new Set(xs.slice(1).map((x, i) => x - xs[i])); assert.equal(d.size, 1, "lưới ô vuông đều"); return [...d][0];
};
const near = (p, q, e) => dist(p, q) <= (e || 0.6);
const circles = (svg) => [...svg.matchAll(/<circle [^>]*>/g)].map((m) => { const a = attrs(m[0]); return { c: [+a.cx, +a.cy], r: +a.r, fill: a.fill }; });
const huong = (p, o) => Math.round(Math.atan2(o[1] - p[1], p[0] - o[0]) * 180 / Math.PI); // góc (độ) của điểm p nhìn từ o, ngược chiều kim đồng hồ
const loaiGoc = (d) => (d < 90 ? "Góc nhọn" : d === 90 ? "Góc vuông" : d < 180 ? "Góc tù" : "Góc bẹt");
const kim = (h) => 30 * Math.min(h % 12, 12 - (h % 12)); // góc giữa hai kim lúc h giờ đúng: số khoảng giữa hai vạch số, mỗi khoảng 30°
/* Thước đo góc (như tests/toan4-gk1.js): tâm ngay trên nhãn đỉnh, cạnh thứ nhất đi qua vạch 0, các vạch chia cách nhau 10°, các số của
   thang đặt đúng hướng; trả về số đo của góc theo cạnh kia. */
const thuocDo = (svg, [o, a, b]) => {
  const O = (([x, y]) => [x, y - 24])(nhan(svg, o)), L = lines(svg).filter((l) => near(l.a, O));
  assert.equal(L.length, 2, "hai cạnh của góc");
  const A = L.find((l) => huong(l.b, O) === 0), B = L.find((l) => l !== A);
  assert.ok(A && dist(A.b, nhan(svg, a)) < 20 && dist(B.b, nhan(svg, b)) < 20, `cạnh ${o}${a} đi qua vạch 0, nhãn ${b} ở đầu cạnh kia`);
  const vach = lines(svg).filter((l) => l.stroke === "acc").map((l) => huong(l.a, O)).sort((p, q) => p - q);
  assert.deepEqual(vach, Array.from({ length: 19 }, (_, i) => i * 10), "19 vạch chia, mỗi vạch 10°");
  texts(svg).filter((t) => /^\d+$/.test(t.t)).forEach((t) => assert.ok(Math.abs(huong(t.at, O) - +t.t) <= 6, `số ${t.t} của thang đặt sai chỗ`));
  const d = huong(B.b, O); assert.equal(d % 10, 0, "cạnh kia đi qua một vạch chia"); return d;
};
// các tia chung gốc O vẽ bằng đoạn thẳng: đoạn có một đầu ở O là một tia, đoạn có O nằm giữa là hai tia đối nhau
const tiaGoc = (svg, O) => lines(svg).filter((l) => l.w === 2).flatMap((l) => (near(l.a, O) ? [subv(l.b, O)] : near(l.b, O) ? [subv(l.a, O)] : thuoc(O, l) && namGiua(O, l.a, l.b) ? [subv(l.a, O), subv(l.b, O)] : []));
const trongGoc = (p, O, u, v) => { const w = subv(p, O); return cross(u, w) * cross(u, v) > 0 && cross(v, w) * cross(v, u) > 0; }; // p là điểm trong của góc tạo bởi hai tia hướng u, v
/* Biểu đồ tranh: mỗi hàng một tên (chữ ở bên trái) và các biểu tượng hình tròn cách đều cùng một hàng; chú thích “= k <đơn vị>” cạnh
   một biểu tượng → { k, don, hang: [[tên, số biểu tượng]] } */
const tranh = (svg) => {
  const C = circles(svg).filter((c) => c.r === 10), T = texts(svg), cu = T.filter((t) => /^= \d+ /.test(t.t));
  assert.equal(cu.length, 1, "một chú thích"); const [, k, don] = /^= (\d+) (.+)$/.exec(cu[0].t);
  const ys = [...new Set(C.map((c) => c.c[1]))].sort((a, b) => a - b), yCu = ys.find((y) => Math.abs(y - (cu[0].at[1] - 5)) < 1);
  assert.equal(C.filter((c) => c.c[1] === yCu).length, 1, "chú thích có đúng một biểu tượng"); assert.equal(new Set(C.map((c) => c.fill)).size, 1, "biểu tượng cùng một kiểu");
  const hang = ys.filter((y) => y !== yCu).map((y) => {
    const xs = C.filter((c) => c.c[1] === y).map((c) => c.c[0]).sort((a, b) => a - b); xs.slice(1).forEach((x, i) => assert.ok(close(x - xs[i], xs[1] - xs[0]), "biểu tượng cách đều"));
    const ten = T.filter((t) => Math.abs(t.at[1] - 5 - y) < 1 && t.at[0] < xs[0]); assert.equal(ten.length, 1, "mỗi hàng một tên");
    return [ten[0].t, xs.length];
  });
  return { k: +k, don, hang };
};
/* Biểu đồ cột, biểu đồ cột kép: trục dọc là các số bên trái (cách đều, từ 0), cột là rect tô acc-soft (dãy thứ nhất) hoặc sun-soft (dãy
   thứ hai), đứng trên trục ngang, chiều cao đúng vạch, số ở đỉnh cột bằng chiều cao; tên ở dưới (biểu đồ cột: dưới từng cột; cột kép:
   dưới giữa hai cột của nhóm, chú thích hai dãy ở ô vuông nhỏ trên cùng) → [[tên, giá trị]] hoặc [[tên, [giá trị 1, giá trị 2]]] */
const cotDo = (svg) => {
  const T = texts(svg), R = rects(svg).filter((r) => r.w >= 20);
  const truc = T.filter((t) => /^\d+$/.test(t.t) && t.at[0] < 50).map((t) => ({ v: +t.t, y: t.at[1] - 5 })).sort((a, b) => a.v - b.v);
  assert.ok(truc.length >= 3 && truc[0].v === 0, "trục số bắt đầu từ 0, ít nhất 3 vạch");
  const base = truc[0].y, per = (base - truc[truc.length - 1].y) / truc[truc.length - 1].v;
  truc.forEach((t) => assert.ok(Math.abs(base - t.v * per - t.y) < 0.6, "vạch " + t.v + " không cách đều"));
  const doc = R.map((r) => {
    assert.ok(Math.abs(r.y + r.h - base) < 0.6, "cột đứng trên trục ngang"); const v = r.h / per, cx = r.x + r.w / 2;
    assert.ok(Math.abs(v - Math.round(v)) < 1e-6, "chiều cao cột không đúng vạch: " + v);
    const dinh = T.filter((t) => /^\d+$/.test(t.t) && Math.abs(t.at[0] - cx) < 1 && t.at[1] < r.y && t.at[1] > r.y - 12);
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.equal(+dinh[0].t, Math.round(v), "số ở đỉnh cột khác chiều cao cột");
    return { x: r.x, cx, w: r.w, v: Math.round(v), fill: r.fill };
  }).sort((a, b) => a.x - b.x);
  const ten = (cx) => { const t = T.filter((t) => Math.abs(t.at[0] - cx) < 1 && t.at[1] > base); assert.equal(t.length, 1, "mỗi cột, mỗi nhóm một tên"); return t[0].t; };
  if (doc.every((c) => c.fill === "acc-soft")) return doc.map((c) => [ten(c.cx), c.v]);
  const nho = rects(svg).filter((r) => r.w < 20); assert.deepEqual(nho.map((r) => r.fill), ["acc-soft", "sun-soft"], "chú thích hai dãy");
  const out = [];
  for (let i = 0; i < doc.length; i += 2) {
    const [a, b] = [doc[i], doc[i + 1]]; assert.ok(a.fill === "acc-soft" && b.fill === "sun-soft" && close(a.x + a.w, b.x), "mỗi nhóm hai cột liền nhau");
    out.push([ten(a.x + a.w), [a.v, b.v]]);
  }
  return out;
};
const keys = (svg) => { const nho = rects(svg).filter((r) => r.w < 20); return nho.map((r) => texts(svg).find((t) => Math.abs(t.at[0] - (r.x + r.w + 4)) < 1 && Math.abs(t.at[1] - (r.y + 12)) < 1).t); };
const bang = (q, re) => [...q.q.matchAll(re)].map((m) => [m[1], +m[2]]); // các cặp (tên, số) trong đề
const soLieu = (q) => { const m = /lần lượt ứng với (.+?) (?:lượt|quyển|học sinh|sản phẩm)/.exec(q.q); assert.ok(m, "không thấy dãy số liệu"); return m[1].split("; ").map((s) => toNum(fr(s))); };
const xs = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu " + re); return m.slice(1).map((s) => toNum(fr(s))); };
const essayCheck = (q, rb, xx) => { const r = q.rubric.map((c) => c.c).join(" | "); rb.forEach((s) => assert.ok(r.includes(s), "thang chấm thiếu " + s)); xx.forEach((s) => assert.ok(q.x.includes(s), "gợi ý thiếu " + s)); };
const theo = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); return k && f(k); }); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng"); return m[0]; };

/* ---------- kiểm tra từng câu ----------
   right(q): đáp án tính bằng code (so với o[0], ans[0], a, ans, r của từng ô trái, o); more(q): kiểm tra thêm; essay(q): tự luận. */
const de1 = [
  { has: "bằng phân số 4/−6", right: (q) => { const m = q.o.filter((o) => eq(fr(o), fr("4/−6"))); assert.equal(m.length, 1); return m[0]; } },
  { has: "Trong các phân số 5/8; 4/5; 7/12; 2/3, phân số lớn nhất", right: (q) => list(q, /các phân số (.+?), phân số/).sort((a, b) => cmp(fr(b), fr(a)))[0], more: (q) => assert.ok(["75/120", "96/120", "70/120", "80/120"].every((s) => q.x.includes(s))) },
  { has: "Tính: −2/9 + 7/9", right: () => fmtAns(ev("−2/9 + 7/9")) },
  { has: "Tính: (−3/4) · 8/15", right: () => fmtAns(ev("(−3/4) · 8/15")), more: (q) => assert.ok(q.x.includes("−24/60")) },
  { has: "Sách giáo khoa chiếm 2/5 tổng số sách, truyện chiếm 3/8 tổng số sách, còn lại là 270 cuốn", essay: (q) => {
    const p = ev("1 − 2/5 − 3/8"), tong = div(F(270), p), tr = mul(tong, fr("3/8"));
    essayCheck(q, [`1 − 2/5 − 3/8 = ${fmtF(p)}`, `270 : ${fmtF(p)} = ${fmtInt(tong)} (cuốn)`, `${fmtInt(tong)} · 3/8 = ${fmtInt(tr)} (cuốn)`],
      [`= ${fmtF(p)} (tổng số sách)`, `270 · 40/9 = ${fmtInt(tong)} (cuốn)`, `Đáp số: a) ${fmtInt(tong)} cuốn; b) ${fmtInt(tr)} cuốn`]);
  } },
  { has: "Số thập phân −3,07 viết dưới dạng phân số thập phân", right: (q) => { const m = q.o.filter((o) => /^−?\d+\/10+$/.test(o) && eq(fr(o), fr("−3,07"))); assert.equal(m.length, 1); return m[0]; } },
  { has: "Tính: 6,5 · (−1,2) + 1,8", right: () => toNum(ev("6,5 · (−1,2) + 1,8")), more: (q) => assert.ok(q.x.includes("= −7,8")) },
  { has: "Làm tròn số 47,862 đến hàng phần mười", right: () => fmtDec(roundTo(fr("47,862"), 1), 1) },
  { has: "Tỉ số phần trăm của 21 và 60", right: () => pct(F(21), F(60)) },
  { has: "máy tính với giá 8 000 000 đồng. Cửa hàng muốn bán lãi 15%", right: () => toNum(ev("8 000 000 · (100 + 15)/100")), more: (q) => assert.ok(q.x.includes("= 1 200 000") && q.x.includes("= 9 200 000")) },
  { has: "Quan sát hình vẽ rồi cho biết mỗi ý sau đúng hay sai.", right: (q) => {
    assert.deepEqual(q.o, ["Đường thẳng n đi qua hai điểm R và U", "S ∈ n", "U ∉ n", "Ba điểm R, S, V thẳng hàng"]);
    const L = duongThang(q.svg), p = diem(q.svg, ["R", "S", "U", "V"]); assert.ok(dist(nhan(q.svg, "n"), L.b) < 20, "nhãn n ở đầu đường thẳng");
    return [thuoc(p.R, L) && thuoc(p.U, L), thuoc(p.S, L), !thuoc(p.U, L), thangHang(p.R, p.S, p.V)];
  } },
  { has: "ba đường thẳng p, q, r vẽ trên lưới ô vuông", right: (q) => {
    assert.deepEqual(q.o, ["Hai đường thẳng p và q song song với nhau", "Ba đường thẳng p, q, r cùng đi qua điểm M", "N ∈ p", "Đường thẳng r cắt đường thẳng q tại điểm N"]);
    const L = lines(q.svg).filter((l) => l.w === 2); assert.equal(L.length, 3, "ba đường thẳng");
    const ten = (n) => L.slice().sort((u, v) => Math.min(dist(u.a, nhan(q.svg, n)), dist(u.b, nhan(q.svg, n))) - Math.min(dist(v.a, nhan(q.svg, n)), dist(v.b, nhan(q.svg, n))))[0];
    const [dp, dq, dr] = ["p", "q", "r"].map(ten), P = diem(q.svg, ["M", "N"]), c = oLuoi(q.svg); assert.equal(new Set([dp, dq, dr]).size, 3, "mỗi nhãn một đường thẳng");
    [dp, dq].forEach((l) => assert.ok(l.a[0] === l.b[0] && l.a[0] % c === 20 % c, "p, q nằm theo đường kẻ dọc của lưới (lời giải)"));
    const songSong = (u, v) => Math.abs(cross(subv(u.b, u.a), subv(v.b, v.a))) < 1e-6 && !thuoc(u.a, v);
    return [songSong(dp, dq), [dp, dq, dr].every((l) => thuoc(P.M, l)), thuoc(P.N, dp), thuoc(P.N, dr) && thuoc(P.N, dq) && !songSong(dr, dq)];
  }, more: (q) => assert.ok(q.x.includes("Điểm M chỉ nằm trên p và r")) },
  { has: "Biết CD = 11 cm. Độ dài đoạn thẳng CI", right: () => fmtDec(div(F(11), F(2))) + " cm" },
  { has: "AT = 600 m, AC = 2 km và bưu điện nằm ở trung điểm của đoạn đường từ trường đến chợ", right: () => 600 + (2000 - 600) / 2, more: (q) => assert.ok(q.x.includes("2 000 − 600 = 1 400 (m)") && q.x.includes("TC : 2 = 700 (m)") && q.x.includes("600 + 700 = 1 300 (m)")) },
  { has: "Thước đo góc cho biết góc xOy", right: (q) => thuocDo(q.svg, ["O", "x", "y"]) + "°", more: (q) => assert.equal(loaiGoc(thuocDo(q.svg, ["O", "x", "y"])), "Góc tù") },
  { has: "hai cạnh kề nhau của một tờ giấy hình chữ nhật", right: () => loaiGoc(90) },
  { has: "Cho góc xOy = 50°, góc mAn = 90°, góc pBq = 140° và góc uCv = 180°", right: (q) => {
    const g = Object.fromEntries([...q.q.matchAll(/góc (\w+) = (\d+)°/g)].map((m) => [m[1], +m[2]]));
    assert.deepEqual(q.o, ["Góc xOy là góc nhọn", "Góc pBq lớn hơn góc mAn", "Góc uCv là góc tù", "Góc mAn nhỏ hơn góc xOy"]);
    return [loaiGoc(g.xOy) === "Góc nhọn", g.pBq > g.mAn, loaiGoc(g.uCv) === "Góc tù", g.mAn < g.xOy];
  } },
  { has: "quạt giấy khi mở ra có 6 nan quạt chung một đầu O", right: () => C2(6), more: (q) => assert.ok(q.x.includes("6 · 5 : 2 = 15")) },
  { has: "Dãy dữ liệu nào dưới đây là dãy số liệu", right: (q) => { const m = q.o.filter((o) => o.split(": ")[1].split("; ").every((v) => /^\d+$/.test(v))); assert.equal(m.length, 1); return m[0]; } },
  { has: "mỗi biểu tượng ứng với 10 học sinh. Hàng của khối 6 có 9 biểu tượng, hàng của khối 9 có 2", right: () => (9 - 2) * 10, more: (q) => assert.ok(q.x.includes("= 90") && q.x.includes("= 20")) },
  { has: "môn thể thao yêu thích nhất của các học sinh lớp 6A", right: (q) => { const d = cotDo(q.svg); assert.deepEqual(d.map((c) => c[0]), ["Bóng đá", "Cầu lông", "Bơi", "Cờ vua"]); return fmtInt(sum(d.map((c) => F(c[1])))) + " học sinh"; },
    more: (q) => assert.ok(q.x.includes("12 + 9 + 6 + 8 = 35")) },
  { has: "số cây giống hai lớp 6A, 6B ươm được trong ba tháng", right: (q) => { const d = cotDo(q.svg); assert.deepEqual(keys(q.svg), ["6A", "6B"]); assert.deepEqual(d.map((c) => c[0]), ["Tháng 3", "Tháng 4", "Tháng 5"]);
    const a = d.reduce((s, c) => s + c[1][0], 0), b = d.reduce((s, c) => s + c[1][1], 0); assert.ok(q.x.includes(`= ${a} (cây)`) && q.x.includes(`= ${b} (cây)`)); return a - b; } },
  { has: "Viết mỗi chữ cái của từ “CA CAO” lên một tấm thẻ, được năm tấm thẻ", right: (q) => { const chuCai = [.../từ “([^”]+)”/.exec(q.q)[1].replace(/ /g, "")]; assert.equal(chuCai.length, 5, "năm tấm thẻ"); assert.equal(q.o[1], "5", "nhiễu: số tấm thẻ"); return String(new Set(chuCai).size); } },
  { has: "đinh ghim xuống mặt bàn 80 lần, thấy có 44 lần", right: () => fmtAns(F(44, 80)) },
  { has: "bắn 40 phát đạn vào bia thì có 31 phát trúng bia", right: () => toNum(mul(F(40 - 31, 40), F(100))), more: (q) => assert.equal(q.unit, "%") }
];
// sự kiện khi gieo xúc xắc được v chấm
const suKien = (s, v) => { let m;
  if (/số chẵn$/.test(s)) return v % 2 === 0; if (/số lẻ$/.test(s)) return v % 2 === 1;
  if ((m = /lớn hơn (\d+)$/.exec(s))) return v > +m[1]; if ((m = /là (\d+) hoặc (\d+)$/.exec(s))) return v === +m[1] || v === +m[2];
  throw new Error("sự kiện lạ: " + s); };
const de2 = [
  { has: "3/5 = ___/45", right: () => { assert.equal(45 % 5, 0); return fmtAns(mul(fr("3/5"), F(45))); } },
  { has: "Sắp xếp các phân số sau theo thứ tự từ bé đến lớn", right: (q) => q.o.slice().sort((a, b) => cmp(fr(a), fr(b))), more: (q) => assert.equal(new Set(q.o.map((o) => toNum(fr(o)))).size, 4) },
  { has: "3/10 − 5/6", right: () => fmtF(ev("3/10 − 5/6")), more: (q) => q.o.slice(1).forEach((o) => assert.ok(!eq(fr(o), ev("3/10 − 5/6")), "nhiễu " + o)) },
  { has: "5/6 : (−10/9)", right: () => fmtF(ev("5/6 : (−10/9)")), more: (q) => q.o.slice(1).forEach((o) => assert.ok(!eq(fr(o), ev("5/6 : (−10/9)")), "nhiễu " + o)) },
  { has: "bao gạo 24 kg. Nửa tháng đầu cả nhà ăn hết 1/3 bao gạo, nửa tháng sau ăn hết 3/4", right: () => { const con = ev("24 − 24 · 1/3"); return toNum(sub(con, mul(con, fr("3/4")))); }, more: (q) => assert.ok(q.x.includes("= 8 (kg)") && q.x.includes("= 16 (kg)") && q.x.includes("= 12 (kg)")) },
  { has: "Trong số thập phân −38,406, chữ số 0 thuộc hàng nào", right: () => { const [nguyen, tp] = "38,406".split(","); assert.ok(!nguyen.includes("0") && tp.split("0").length === 2, "chỉ một chữ số 0"); return "Hàng " + ["phần mười", "phần trăm", "phần nghìn"][tp.indexOf("0")]; } },
  { has: "(6,3 − 9,1) : 0,7", right: () => fmtDec(ev("(6,3 − 9,1) : 0,7")), more: (q) => q.o.slice(1).forEach((o) => assert.ok(!eq(fr(o), ev("(6,3 − 9,1) : 0,7")))) },
  { has: "Làm tròn số 3 509,4 đến hàng trăm", right: () => fmtAns(roundTo(fr("3 509,4"), -2)), more: (q) => assert.ok(q.ans.includes("3 500")) },
  { has: "tỉ số của 1,5 m và 90 cm", right: () => fmtAns(div(mul(fr("1,5"), F(100)), F(90))), more: (q) => assert.ok(q.x.includes("1,5 m = 150 cm")) },
  { has: "36 học sinh đạt giải trong kì thi học sinh giỏi, chiếm 4,5%", right: () => toNum(div(F(36), div(fr("4,5"), F(100)))) },
  { has: "Điểm P nằm trên tia Om, điểm Q nằm trên tia đối của tia Om", right: (q) => { // dựng O, P, Q trên trục số: tia Om đi về bên phải
    const X = { O: [0, 0], P: [1, 0], Q: [-2, 0] }, m = q.o.filter((o) => { const k = /^Điểm (\w) nằm giữa hai điểm (\w) và (\w)$/.exec(o); if (k) return namGiua(X[k[1]], X[k[2]], X[k[3]]); assert.equal(o, "Ba điểm P, O, Q không thẳng hàng"); return !thangHang(X.P, X.O, X.Q); });
    assert.equal(m.length, 1); return m[0];
  } },
  { has: "Ba cột A, B, C đứng thẳng hàng, còn cột D đứng ngoài hàng đó", right: () => String(C2(4) - C2(3) + 1), more: (q) => assert.equal(q.o[1], String(C2(4)), "nhiễu: quên ba điểm thẳng hàng") },
  { has: "EF = 11 cm, EK = 4 cm. Độ dài đoạn thẳng KF", right: (q) => {
    const p = diem(q.svg, ["E", "K", "F"]); assert.ok(namGiua(p.K, p.E, p.F), "K nằm giữa E và F");
    const u = tiLe([{ px: dist(p.E, p.K), cm: 4 }, { px: dist(p.E, p.F), cm: 11 }]);
    assert.ok(dist(nhan(q.svg, "4 cm"), [(p.E[0] + p.K[0]) / 2, p.E[1]]) < 24, "nhãn 4 cm trên đoạn EK"); return String(dist(p.K, p.F) / u);
  } },
  { has: "AB = 10 cm. Lấy hai điểm C, D thuộc đoạn thẳng AB sao cho AC = BD = 3 cm", essay: (q) => {
    const A = 0, B = 10, C = A + 3, D = B - 3, M = (A + B) / 2; assert.ok(A < C && C < M && M < D && D < B, "thứ tự A, C, M, D, B");
    essayCheck(q, [`CD = AB − AC − BD = 10 − 3 − 3 = ${D - C} (cm)`, `AM = MB = AB : 2 = ${M - A} (cm)`, `CM = AM − AC = 5 − 3 = ${M - C} (cm)`, `MD = MB − BD = 5 − 3 = ${D - M} (cm)`, `MC = MD = ${M - C} cm`],
      [`CD = AB − AC − BD = 10 − 3 − 3 = ${D - C} (cm)`, `CM = AM − AC = 5 − 3 = ${M - C} (cm)`, `MD = MB − BD = 5 − 3 = ${D - M} (cm)`, "M là trung điểm của đoạn thẳng CD", `Đáp số: a) ${D - C} cm; b) có`]);
    assert.equal(M - C, D - M);
  } },
  { has: "Cách gọi tên nào dưới đây đúng với góc trong hình", right: (q) => {
    const p = diem(q.svg, ["K", "M", "N"]), u = tiaGoc(q.svg, p.K); assert.equal(u.length, 2, "góc có hai cạnh chung gốc K");
    ["M", "N"].forEach((n) => assert.equal(u.filter((v) => Math.abs(cross(v, subv(p[n], p.K))) < 1e-6 && dot(v, subv(p[n], p.K)) > 0).length, 1, "điểm " + n + " nằm trên một cạnh"));
    return theo(q, /^Góc (\w)(\w)(\w)$/, (k) => k[2] === "K" && [k[1], k[3]].sort().join("") === "MN");
  } },
  { has: "Nối mỗi số đo góc ở cột trái với loại góc", right: (q) => q.l.map((l) => loaiGoc(parseInt(l, 10))) },
  { has: "Lúc 4 giờ, góc tạo bởi kim giờ và kim phút", right: () => kim(4) + "°", more: (q) => assert.ok(q.x.includes("180° : 6 = 30°") && q.x.includes("4 · 30° = 120°")) },
  { has: "tia Ox đi qua vạch 30 và tia Oy đi qua vạch 115", right: (q) => { const [a, b] = xs(q, /vạch (\d+) và tia Oy đi qua vạch (\d+)/); return b - a + "°"; } },
  { has: "số cây ba lớp 6A, 6B, 6C trồng được trong dịp Tết trồng cây. Lớp 6B", right: (q) => { const t = tranh(q.svg); assert.deepEqual(t.hang.map((h) => h[0]), ["6A", "6B", "6C"]); assert.equal(t.don, "cây");
    return t.hang[1][1] * t.k + " cây"; }, more: (q) => assert.equal(q.o[1], tranh(q.svg).hang[1][1] + " cây", "nhiễu: số biểu tượng") },
  { has: "thứ Hai 12 ổ, thứ Ba 18 ổ, thứ Tư 24 ổ", right: () => gcd(gcd(12, 18), 24) + " ổ" },
  { has: "số học sinh nam và số học sinh nữ thích đọc sách ở ba lớp", right: (q) => {
    const d = Object.fromEntries(cotDo(q.svg)); assert.deepEqual(keys(q.svg), ["Nam", "Nữ"]);
    assert.deepEqual(q.o, ["Lớp 6A có 20 học sinh thích đọc sách", "Ở lớp 6B, số học sinh nam thích đọc sách nhiều hơn số học sinh nữ", "Lớp 6C có số học sinh nữ thích đọc sách nhiều nhất trong ba lớp", "Tổng số học sinh nam thích đọc sách của ba lớp là 26"]);
    const nuMax = Object.entries(d).sort((a, b) => b[1][1] - a[1][1])[0][0];
    return [d["6A"][0] + d["6A"][1] === 20, d["6B"][0] > d["6B"][1], nuMax === "6C", d["6A"][0] + d["6B"][0] + d["6C"][0] === 26];
  } },
  { has: "lượt khách tham quan một bảo tàng trong bốn tháng", right: (q) => { const v = soLieu(q); return toNum(mul(div(F(v[3] - v[0]), F(v[0])), F(100))); }, more: (q) => assert.equal(q.unit, "%") },
  { has: "thấy mặt 4 chấm xuất hiện", right: (q) => { const m = q.o.filter((o) => suKien(o, 4)); assert.equal(m.length, 1); return m[0]; } },
  { has: "50 xe đi qua và thấy có 18 xe đạp", right: () => fmtF(F(18, 50)), more: (q) => assert.deepEqual(q.o.slice(1, 3), [fmtF(F(18, 50 - 18)), fmtF(F(50 - 18, 50))], "nhiễu: so với số xe khác; phần của xe khác") },
  { has: "Tung hai đồng xu cùng lúc 60 lần", right: () => { assert.equal(14 + 31 + 15, 60); return fmtF(F(31 + 15, 60)); }, more: (q) => assert.ok(q.x.includes("31 + 15 = 46")) }
];
const own = [
  { has: "Rút gọn phân số −15/25", right: () => fmtF(fr("−15/25")), more: () => assert.equal(gcd(15, 25), 5) },
  { has: "Hai phân số 2/7 và 6/21 bằng nhau", right: () => eq(fr("2/7"), fr("6/21")) },
  { has: "So sánh hai số 2 3/4 và 13/5", right: () => { const c = cmp(fr("2 3/4"), fr("13/5")); return "2 3/4 " + (c > 0 ? ">" : c < 0 ? "<" : "=") + " 13/5"; } },
  { has: "Mỗi so sánh phân số sau đúng hay sai?", right: (q) => q.o.map((s) => stmt(s)) },
  { has: "Tính: 5/6 + (−1/4)", right: () => fmtAns(ev("5/6 + (−1/4)")) },
  { has: "Số đối của phân số 8/−11", right: () => fmtF(neg(fr("8/−11"))) },
  { has: "Nối mỗi phép nhân, phép chia phân số", right: (q) => q.l.map((e) => { const m = q.r.filter((r) => eq(fr(r), ev(e))); assert.equal(m.length, 1, e); return m[0]; }),
    more: (q) => q.r.slice(q.l.length).forEach((r) => assert.ok(!q.l.some((e) => eq(ev(e), fr(r))))) },
  { has: "Tìm x, biết x · 3/7 = 6/5", right: () => fmtAns(ev("6/5 : 3/7")) },
  { has: "Ngày thứ nhất xưởng may được 1/3 lô, ngày thứ hai may được 5/8 số khẩu trang còn lại, ngày thứ ba may nốt 450 chiếc", essay: (q) => {
    const p1 = ev("1 − 1/3"), p2 = mul(fr("5/8"), p1), p3 = sub(p1, p2), T = div(F(450), p3); assert.ok(isInt(T) && isInt(mul(T, F(1, 3))) && isInt(mul(T, p2)), "mỗi ngày may được số chiếc nguyên");
    essayCheck(q, [`1 − 1/3 = ${fmtF(p1)}`, `5/8 · 2/3 = ${fmtF(p2)}`, `2/3 − 5/12 = ${fmtF(p3)}`, `450 : ${fmtF(p3)} = ${fmtInt(T)} (chiếc)`],
      [`5/8 · 2/3 = 10/24 = ${fmtF(p2)}`, `2/3 − 5/12 = 8/12 − 5/12 = 3/12 = ${fmtF(p3)}`, `450 · 4 = ${fmtInt(T)} (chiếc)`, `Đáp số: ${fmtInt(T)} chiếc`]);
    // cách khác trong gợi ý và thang chấm: tính ngược từ 450 chiếc
    const c1 = ev("1 − 5/8"), con = div(F(450), c1); assert.ok(eq(div(con, fr("2/3")), T));
    essayCheck(q, [`ngày thứ ba may ${fmtF(c1)} số còn lại`, `450 : ${fmtF(c1)} = ${fmtInt(con)} (chiếc)`], [`ngày thứ ba may ${fmtF(c1)} số còn lại`, `450 : ${fmtF(c1)} = ${fmtInt(con)} (chiếc)`, `${fmtInt(con)} : 2/3 = ${fmtInt(T)} (chiếc)`]);
  } },
  { has: "đã đi được 3/7 quãng đường thì còn cách nơi đến 12 km", right: () => fmtInt(div(F(12), sub(F(1), fr("3/7")))) + " km", more: (q) => assert.equal(q.o[1], fmtInt(ev("12 : 3/7")) + " km", "nhiễu: chia nhầm cho 3/7") },
  { has: "Mỗi khẳng định sau về số thập phân đúng hay sai?", right: (q) => q.o.map((s) => stmt(s)) },
  { has: "Xếp các số thập phân âm sau theo thứ tự tăng dần", right: (q) => q.o.slice().sort((a, b) => cmp(fr(a), fr(b))) },
  { has: "Nối mỗi biểu thức ở cột trái với giá trị của nó", right: (q) => q.l.map((e) => { const m = q.r.filter((r) => eq(fr(r), ev(e))); assert.equal(m.length, 1, e); return m[0]; }),
    more: (q) => q.r.slice(q.l.length).forEach((r) => assert.ok(!q.l.some((e) => eq(ev(e), fr(r))))) },
  { has: "Một chai dầu ăn chứa 0,75 lít", right: () => fmtDec(mul(F(12), fr("0,75"))) + " lít" },
  { has: "Làm tròn số −6,248 đến hàng phần trăm", right: () => fmtDec(roundTo(fr("−6,248"), 2), 2) },
  { has: "Ước lượng tích 19,6 · 4,9", right: () => fmtAns(mul(roundTo(fr("19,6"), 0), roundTo(fr("4,9"), 0))) },
  { has: "Một lớp có 40 học sinh, trong đó có 16 học sinh nữ", right: (q) => {
    assert.deepEqual(q.o, ["Tỉ số của số học sinh nữ và số học sinh cả lớp là 2/5", "Số học sinh nữ chiếm 40% số học sinh cả lớp", "Số học sinh nam chiếm 60% số học sinh cả lớp", "Tỉ số của số học sinh nam và số học sinh nữ là 2/3"]);
    return [eq(F(16, 40), fr("2/5")), pct(F(16), F(40)) === "40%", pct(F(24), F(40)) === "60%", eq(F(24, 16), fr("2/3"))];
  } },
  { has: "quãng đường dài 320 km. Tàu đã chạy được 55% quãng đường đó", right: () => fmtInt(ev("320 · 55/100")) + " km", more: (q) => assert.equal(q.o[1], fmtInt(ev("320 − 320 · 55/100")) + " km", "nhiễu: quãng đường còn lại") },
  { has: "chiều dài 25 m, chiều rộng 16 m. Người ta dùng 15%", right: () => fmtInt(ev("25 · 16 · 15/100")) + " m²", more: (q) => assert.equal(q.o[3], fmtInt(ev("25 · 16")) + " m²", "nhiễu: cả diện tích") },
  { has: "nhận được 340 bức tranh. Ban tổ chức chọn 45% số tranh đó để trưng bày, rồi trao giải cho 2/9", right: () => toNum(ev("340 · 45/100 · 2/9")), more: (q) => assert.ok(q.x.includes("= 153 (bức)")) },
  { has: "đóng hai chiếc đinh vào hai chỗ khác nhau", right: () => "Đúng một đường thẳng" },
  { has: "kéo dài mãi về cả hai phía thì hai vạch vẫn không gặp nhau", right: () => "Song song" }, // không có điểm chung: song song (cắt nhau: đúng một, trùng nhau: vô số)
  { has: "bốn điểm M, N, P, Q theo thứ tự đó. Tia NQ còn được gọi là tia nào", right: (q) => {
    const X = { M: 0, N: 1, P: 2, Q: 3 }, cung = (a, b, c, d) => a === c && Math.sign(X[b] - X[a]) === Math.sign(X[d] - X[c]);
    return theo(q, /^Tia (\w)(\w)$/, (k) => cung(k[1], k[2], "N", "Q"));
  } },
  { has: "sao cho O nằm giữa A và B, điểm A thuộc tia Ox", right: (q) => {
    const A = -1, O = 0, B = 1, x = Math.sign(A - O), y = -x; // A thuộc tia Ox; Oy là tia đối của Ox
    assert.deepEqual(q.o, ["Điểm B thuộc tia Oy", "Hai tia OA và OB là hai tia đối nhau", "Tia AO còn được gọi là tia AB", "Tia OA còn được gọi là tia Oy"]);
    return [Math.sign(B - O) === y, namGiua([O, 0], [A, 0], [B, 0]), Math.sign(O - A) === Math.sign(B - A), Math.sign(A - O) === y];
  } },
  { has: "Sắp xếp các đoạn thẳng sau theo độ dài từ ngắn đến dài", right: (q) => { const DV = { m: 1000, dm: 100, cm: 10, mm: 1 }, mm = (s) => { const m = /= (.+) (m|dm|cm|mm)$/.exec(s); return toNum(mul(fr(m[1]), F(DV[m[2]]))); };
    const o = q.o.slice().sort((a, b) => mm(a) - mm(b)); assert.equal(new Set(q.o.map(mm)).size, 4); return o; } },
  { has: "Điểm nào là trung điểm của đoạn thẳng AB", right: (q) => {
    const c = oLuoi(q.svg), p = diem(q.svg, ["A", "B", "C", "D", "E"]), s = lines(q.svg).filter((l) => l.w === 3);
    assert.equal(s.length, 1); assert.ok(near(s[0].a, p.A) && near(s[0].b, p.B), "đoạn thẳng AB"); assert.equal(dist(p.A, p.B) / c, 6, "AB dài 6 ô");
    const m = ["C", "D", "E"].filter((n) => namGiua(p[n], p.A, p.B) && close(dist(p[n], p.A), dist(p[n], p.B))); assert.equal(m.length, 1); return "Điểm " + m[0];
  } },
  { has: "thanh gỗ thẳng AB dài 160 cm. Bác thợ mộc đánh dấu điểm M là trung điểm của AB", essay: (q) => {
    const AM = 160 / 2, NM = AM - 22, NI = NM / 2, AI = 22 + NI; assert.ok(22 < AM, "N nằm giữa A và M");
    essayCheck(q, [`AM = AB : 2 = 160 : 2 = ${AM} (cm)`, `NM = AM − AN = ${AM} − 22 = ${NM} (cm)`, `NI = NM : 2 = ${NM} : 2 = ${NI} (cm)`, `AI = AN + NI = 22 + ${NI} = ${AI} (cm)`],
      [`AM = AB : 2 = 160 : 2 = ${AM} (cm)`, `NM = AM − AN = ${AM} − 22 = ${NM} (cm)`, `AI = AN + NI = 22 + ${NI} = ${AI} (cm)`, `Đáp số: a) AM = ${AM} cm, NM = ${NM} cm; b) AI = ${AI} cm`]);
  } },
  { has: "quãng đường thẳng AB dài 20 km có ba điểm dừng xe buýt: điểm C ở trung điểm của AB, điểm D ở trung điểm của đoạn CB, điểm E ở trung điểm của đoạn DB", right: () => fmtDec(sub(F(20), F(20, 8))) + " km" },
  { has: "Trong các số đo 45°; 90°; 125°; 180°", right: (q) => theo(q, /^(\d+)°$/, (k) => loaiGoc(+k[1]) === "Góc tù") },
  { has: "Thước đo góc cho biết góc mAn", right: (q) => thuocDo(q.svg, ["A", "m", "n"]) + "°" },
  { has: "Lúc 10 giờ, kim giờ và kim phút", right: () => loaiGoc(kim(10)) === "Góc nhọn" },
  { has: "Điểm nào nằm trong góc aIb", right: (q) => {
    const p = diem(q.svg, ["I", "E", "G", "H", "K"]), u = tiaGoc(q.svg, p.I); assert.equal(u.length, 2);
    const ua = u.find((v) => dist(nhan(q.svg, "a"), [p.I[0] + v[0], p.I[1] + v[1]]) < 22), ub = u.find((v) => v !== ua);
    assert.ok(ua && dist(nhan(q.svg, "b"), [p.I[0] + ub[0], p.I[1] + ub[1]]) < 22, "nhãn a, b ở đầu hai cạnh");
    assert.ok(Math.abs(cross(ua, subv(p.G, p.I))) < 1e-6 && dot(ua, subv(p.G, p.I)) > 0, "G nằm trên cạnh Ia");
    ["E", "K"].forEach((n) => assert.ok(Math.abs(cross(ua, subv(p[n], p.I))) > 100 && Math.abs(cross(ub, subv(p[n], p.I))) > 100, n + " không nằm trên cạnh nào"));
    return theo(q, /^Điểm (\w)$/, (k) => trongGoc(p[k[1]], p.I, ua, ub));
  } },
  { has: "vạch ghi hai số 40 và 140, mỗi số thuộc một dãy số của thước. Nhìn bằng mắt, An thấy xOy là góc nhọn", right: (q) => { const v = xs(q, /hai số (\d+) và (\d+)/); assert.ok(v[0] + v[1] === 180 && v.every((d) => d % 10 === 0), "hai dãy số của thước, số chỉ ghi ở vạch tròn chục"); const n = v.filter((d) => loaiGoc(d) === "Góc nhọn"); assert.equal(n.length, 1); assert.equal(q.o[1], v.find((d) => d !== n[0]) + "°", "nhiễu: đọc nhầm dãy số"); return n[0] + "°"; } },
  { has: "Mỗi ý sau về góc tạo bởi kim giờ và kim phút", right: (q) => q.o.map((s) => { const m = /^Lúc (\d+) giờ, (?:hai kim tạo thành (góc \S+)|góc tạo bởi hai kim bằng (\d+)°|góc tạo bởi hai kim lớn hơn lúc (\d+) giờ)$/.exec(s); assert.ok(m, "ý lạ: " + s);
    return m[2] ? loaiGoc(kim(+m[1])).toLowerCase() === m[2] : m[3] ? kim(+m[1]) === +m[3] : kim(+m[1]) > kim(+m[4]); }) },
  { has: "đường thẳng xy đi qua điểm O và hai tia Oz, Ot", right: (q) => { const p = diem(q.svg, ["O"]), u = tiaGoc(q.svg, p.O); assert.equal(u.length, 4, "bốn tia chung gốc O");
    ["x", "y", "z", "t"].forEach((n) => assert.equal(u.filter((v) => dist(nhan(q.svg, n), [p.O[0] + v[0], p.O[1] + v[1]]) < 20).length, 1, "nhãn " + n + " ở đầu một tia"));
    return C2(u.length); } },
  { has: "Nửa chiếc bánh tròn tâm O được cắt từ O thành 5 miếng có góc ở đỉnh O bằng nhau", right: () => 180 / 5 * 3 + "°", more: (q) => assert.equal(q.o[1], 180 / 5 + "°", "nhiễu: góc của một miếng") },
  { has: "số học sinh vắng mặt của lớp 6C (lớp có 32 học sinh)", right: (q) => theo(q, /^(\d+)$/, (k) => +k[1] > 32) },
  { has: "số lượt mượn sách của thư viện trường trong bốn ngày", right: (q) => { const b = bang(q, /(thứ \S+) (\d+) lượt/g).sort((a, c) => c[1] - a[1]); return b[0][0][0].toUpperCase() + b[0][0].slice(1); } },
  { has: "mỗi biểu tượng ứng với 5 cây. Lan cần vẽ", right: () => String(bang({ q: "Tổ 1: 15 cây, Tổ 2: 20 cây, Tổ 3: 20 cây, Tổ 4: 10 cây" }, /(Tổ \d): (\d+) cây/g).reduce((s, c) => s + c[1] / 5, 0)),
    more: (q) => assert.ok(q.q.includes("Tổ 1: 15 cây, Tổ 2: 20 cây, Tổ 3: 20 cây, Tổ 4: 10 cây")) },
  { has: "cách đến trường của các học sinh lớp 6D (mỗi bạn chỉ đến trường bằng một cách)", right: (q) => {
    const t = tranh(q.svg), d = Object.fromEntries(t.hang.map(([n, c]) => [n, c * t.k])); assert.equal(t.don, "bạn"); const ca = Object.values(d).reduce((s, v) => s + v, 0);
    assert.deepEqual(Object.keys(d), ["Đi bộ", "Xe đạp", "Xe buýt", "Bố mẹ đưa"]);
    return [ca === 40, d["Xe đạp"] === 2 * d["Đi bộ"], pct(F(d["Xe buýt"]), F(ca)) === "15%", d["Đi bộ"] - d["Bố mẹ đưa"] === 4];
  } },
  { has: "Số sản phẩm thủ công bốn tổ", right: (q) => { const v = soLieu(q); return fmtDec(div(F(v.reduce((s, x) => s + x, 0)), F(v.length))) + " sản phẩm"; } },
  { has: "câu lạc bộ cờ vua của một trường trong bốn năm học", right: (q) => { const v = soLieu(q), d = v.slice(1).map((x, i) => x - v[i]); assert.equal(new Set(d).size, 1); assert.notEqual(v[3], 2 * v[0]);
    return `Số học sinh tăng đều, mỗi năm thêm ${d[0]} học sinh`; } },
  { has: "Biểu đồ cột cho biết số sách một thư viện cho mượn trong năm tháng đầu năm", right: (q) => { const d = cotDo(q.svg), v = d.map((c) => c[1]); assert.deepEqual(d.map((c) => c[0]), ["1", "2", "3", "4", "5"]); assert.ok(texts(q.svg).some((t) => t.t === "(Tháng)"), "chú thích trục ngang"); const tang = v.slice(1).every((x, i) => x > v[i]);
    assert.deepEqual(q.o, ["Tháng 4 thư viện cho mượn nhiều sách nhất", "Số sách cho mượn tăng dần từ tháng 1 đến tháng 5", "Tổng số sách cho mượn trong năm tháng là 700 quyển", "Số sách cho mượn tháng 4 gấp đôi tháng 3"]);
    return [v.indexOf(Math.max(...v)) === 3, tang, v.reduce((s, x) => s + x, 0) === 700, v[3] === 2 * v[2]]; } },
  { has: "nhiệt độ cao nhất và nhiệt độ thấp nhất trong một ngày đo được ở ba trạm khí tượng A, B, C", right: (q) => { const d = cotDo(q.svg); assert.deepEqual(keys(q.svg), ["Cao nhất", "Thấp nhất"]);
    const t = d.map(([n, [cao, thap]]) => [n, cao - thap]).sort((a, b) => b[1] - a[1]); assert.equal(t.length, 3); assert.ok(t[0][1] > t[1][1]); return t[0][0]; } },
  { has: "Gieo một con xúc xắc 6 lần thì chắc chắn có lần xuất hiện mặt 6 chấm", right: (q) => { // chỉ ra một dãy 6 lần gieo không có mặt 6 chấm (ví dụ của lời giải): câu nói “chắc chắn” sai
    const v = /ví dụ ([\d; ]+)\./.exec(q.x)[1].split("; ").map(Number); assert.ok(v.length === 6 && v.every((d) => d >= 1 && d <= 6)); return v.includes(6); } },
  { has: "bốn tấm thẻ ghi các số 2; 4; 6; 8", right: (q) => { const the = [2, 4, 6, 8], f = { "Rút được thẻ ghi số chẵn": (v) => v % 2 === 0, "Rút được thẻ ghi số 5": (v) => v === 5, "Rút được thẻ ghi số lớn hơn 5": (v) => v > 5 };
    return q.l.map((l) => { const k = the.filter(f[l]).length; return k === the.length ? "Chắc chắn xảy ra" : k === 0 ? "Không bao giờ xảy ra" : "Có thể xảy ra"; }); } },
  { has: "Trong 30 ngày, bạn Lan ghi lại lúc xe buýt đến bến", right: (q) => {
    const [n, dung, som, muon1, muon2] = xs(q, /Trong (\d+) ngày.+?: (\d+) ngày xe đến đúng giờ, (\d+) ngày xe đến sớm, (\d+) ngày xe đến muộn dưới 10 phút, (\d+) ngày xe đến muộn từ 10 phút trở lên/); assert.equal(dung + som + muon1 + muon2, n);
    assert.deepEqual(q.o, ["Số ngày xe không đến đúng giờ nhiều hơn số ngày xe đến đúng giờ", "Xác suất thực nghiệm của sự kiện “Đến đúng giờ” là 3/5", "Xác suất thực nghiệm của sự kiện “Đến muộn” là 1/5", "Xác suất thực nghiệm của sự kiện “Đến sớm” là 2/15"]);
    assert.ok(q.x.includes(`${muon1 + muon2}/${n} = ${fmtF(F(muon1 + muon2, n))}`)); return [n - dung > dung, eq(F(dung, n), fr("3/5")), eq(F(muon1 + muon2, n), fr("1/5")), eq(F(som, n), fr("2/15"))];
  } },
  { has: "theo dõi thời tiết trong 24 ngày và thấy có 15 ngày trời nắng", right: () => fmtAns(F(24 - 15, 24)) },
  { has: "gieo 72 hạt cải. Xác suất thực nghiệm của sự kiện “Hạt cải nảy mầm” là 8/9", right: () => toNum(ev("72 · 8/9")) },
  { has: "dây chuyền A có 6 sản phẩm bị lỗi trong 200 sản phẩm được kiểm tra, dây chuyền B có 5 sản phẩm bị lỗi trong 120", right: () => { const c = cmp(F(6, 200), F(5, 120)); return c < 0 ? "Dây chuyền B" : c > 0 ? "Dây chuyền A" : "Hai dây chuyền bằng nhau"; },
    more: (q) => assert.ok(q.x.includes("= 18/600") && q.x.includes("= 25/600")) },
  // Phiên BS6-nho: 4 câu cuối để hai chủ đề dữ liệu, biểu đồ có 10 câu cho đề “Ôn chủ đề”
  { has: "thích loại quả nào nhất. Cách thu thập dữ liệu nào", right: () => "Phát phiếu hỏi cho cả lớp rồi tổng hợp" },
  { has: "nhà trường ghi kết quả vào biểu đồ tranh dưới đây, nhưng hàng “Đá cầu” bị nhoè", right: (q) => {
    const t = tranh(q.svg); assert.equal(t.don, "bạn"); assert.deepEqual(t.hang.map((h) => h[0]), ["Bóng đá", "Cầu lông", "Bơi"], "hàng Đá cầu không có biểu tượng");
    assert.ok(texts(q.svg).some((x) => x.t === "Đá cầu"), "hình có tên hàng Đá cầu"); const [tong] = xs(q, /khối 6 có (\d+) học sinh/);
    const ba = t.hang.reduce((s, h) => s + h[1] * t.k, 0); assert.ok(q.x.includes(`= ${ba} (bạn)`), "lời giải ghi tổng ba môn"); return tong - ba; } },
  { has: "ghi số bạn đăng kí học bơi và học võ trong ba tháng hè vào biểu đồ cột kép", right: (q) => {
    const d = cotDo(q.svg); assert.deepEqual(keys(q.svg), ["Học bơi", "Học võ"]); assert.deepEqual(d.map((c) => c[0]), ["Tháng 6", "Tháng 7", "Tháng 8"]);
    const [k] = xs(q, /đúng (\d+) bạn\?/), m = d.filter(([, [boi, vo]]) => boi - vo === k); assert.equal(m.length, 1, "đúng một tháng hơn kém " + k + " bạn"); return m[0][0]; } },
  { has: "ghi số chai nhựa thu gom được trong bốn tuần đầu", right: (q) => {
    const d = cotDo(q.svg); assert.deepEqual(d.map((c) => c[0]), ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"]);
    const [tb, tuan] = xs(q, /trung bình mỗi tuần (\d+) chai trong (\d+) tuần/), da = d.reduce((s, c) => s + c[1], 0); assert.ok(q.x.includes(`= ${da} (chai)`)); return tb * tuan - da; } }
];

let n = 0;
const run = (id, qs, checks) => {
  assert.equal(qs.length, checks.length, id + ": số câu khác số kiểm tra");
  qs.forEach((q, i) => {
    const c = checks[i], at = id + "#" + (i + 1);
    assert.ok(q.q.includes(c.has), at + ": đề không có “" + c.has + "”");
    if (q.type === "essay") {
      assert.ok(c.essay, at + ": tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && q.rubric.reduce((s, r) => s + r.p, 0) === 2, at + ": thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Đáp số: .+$/m.test(q.x), at + ": gợi ý ghi đáp số"); n++; return;
    }
    const want = c.right(q);
    const got = { fill: () => q.ans[0], tf: () => q.a, tf4: () => q.a, num: () => q.ans, match: () => q.r.slice(0, q.l.length), order: () => q.o }[q.type] || (() => q.o[0]);
    // so bằng JSON: câu hỏi nạp trong vm khác (tests/nap-de.js), mảng của nó không cùng nguyên mẫu với mảng ở đây
    assert.strictEqual(JSON.stringify(got()), JSON.stringify(want), at + ": đáp án " + JSON.stringify(got()) + ", tính được " + JSON.stringify(want));
    if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
    // các lựa chọn đều là số (phân số, số thập phân, kèm đơn vị) thì không có hai lựa chọn bằng nhau về giá trị (−2/4 và −1/2)
    const soLC = q.type === "mc" ? q.o.map((o) => { try { return fr(o.replace(/ (?:[^\d\s]\S*)$/, "")); } catch (e) { return null; } }) : [];
    if (soLC.length && soLC.every(Boolean)) soLC.forEach((a, k) => soLC.slice(k + 1).forEach((b) => assert.ok(!eq(a, b), at + ": hai lựa chọn bằng nhau về giá trị")));
    if (q.type === "tf4") assert.ok(want.includes(true) && want.includes(false), at + ": đúng/sai 4 ý nên có cả ý đúng và ý sai");
    if (c.more) c.more(q);
    n++;
  });
};
for (const [id, checks] of [["toan6-ck2-de1", de1], ["toan6-ck2-de2", de2]]) {
  const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, 25);
  run(id, b.questions, checks);
}
const pool = bank(POOL), mine = pool.questions.filter((q) => q.src === POOL);
run(POOL, mine, own);
// tự thử vài bộ đọc với giá trị biết trước
assert.ok(eq(ev("−8/−20"), F(2, 5)) && stmt("−5/7 < −4/7") && !stmt("7/9 < 7/10") && stmt("3,40 = 3,4"));
assert.equal(fmtDec(roundTo(fr("−6,248"), 2), 2), "−6,25"); assert.equal(fmtAns(roundTo(fr("3 509,4"), -2)), "3500");
assert.deepEqual([1, 2, 3, 4, 5, 6, 9].map(kim), [30, 60, 90, 120, 150, 180, 90]);
assert.deepEqual([35, 90, 145, 180].map(loaiGoc), ["Góc nhọn", "Góc vuông", "Góc tù", "Góc bẹt"]);
assert.ok(trongGoc([2, -1], [0, 0], [1, 0], [0, -1]) && !trongGoc([-1, -1], [0, 0], [1, 0], [0, -1]) && !trongGoc([0, -2], [0, 0], [1, 0], [0, -1]));

/* ---------- luật thêm ở Phiên RS6-1 (kho này viết trước khi có các luật dưới đây, rà soát đợt 2 mới sửa) ----------
   Đáp án đúng không dài hơn hẳn các lựa chọn sai, là lựa chọn dài nhất ở không quá một phần ba số câu; câu đúng/sai có cả câu Đúng và
   câu Sai; kiểu Đ/S của các câu đúng/sai 4 ý không lặp quá một phần ba, có câu mở đầu bằng ý sai; tên hình (<title>, trình đọc màn hình
   đọc) không nói sẵn quan hệ mà câu hỏi hỏi, không chứa đáp án; đơn vị viết như sách (kilôgam, kilômét, xentimét), gọi người làm bài là “bạn”. */
const QUAN_HE = /thẳng hàng|nằm giữa|khác phía|cùng phía|cắt nhau|song song|trung điểm|giao điểm|đối nhau|trùng nhau|bằng nhau|góc (?:nhọn|vuông|tù|bẹt)|điểm trong/gu;
const tenHinh = (q) => (/<title>([^<]*)<\/title>/.exec(q.svg) || [])[1] || "";
const loiTenHinh = (q) => { // những chỗ tên hình nói sẵn điều câu hỏi hỏi
  const t = tenHinh(q).toLowerCase(), de = q.q.toLowerCase(), da = q.type === "mc" ? [q.o[0]] : q.type === "tf4" ? q.o : [];
  return (t ? [] : ["thiếu tên hình"]).concat((t.match(QUAN_HE) || []).filter((w) => !de.includes(w)), da.filter((o) => t.includes(o.toLowerCase())));
};
const luatRS = (K) => {
  const mc = K.filter((q) => q.type === "mc"), dai = (q) => Math.max(...q.o.slice(1).map((o) => o.length));
  mc.forEach((q) => assert.ok(q.o[0].length <= Math.max(1.2 * dai(q), dai(q) + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)));
  const nhat = mc.filter((q) => q.o[0].length > dai(q)).length; assert.ok(nhat <= mc.length / 3, `đáp án đúng là lựa chọn dài nhất ở ${nhat}/${mc.length} câu`);
  assert.equal(new Set(K.filter((q) => q.type === "tf").map((q) => q.a)).size, 2, "câu đúng/sai của kho có cả câu Đúng và câu Sai");
  const tf4 = K.filter((q) => q.type === "tf4").map((q) => q.a.map((a) => (a ? "Đ" : "S")).join("")), lap = Math.max(...tf4.map((k) => tf4.filter((x) => x === k).length));
  assert.ok(lap <= Math.ceil(tf4.length / 3) && tf4.some((k) => k[0] === "S"), "kiểu Đ/S lặp nhiều quá: " + tf4.join(", "));
  // câu bốn ý: nhãn ý trên màn hình là a), b), c), d) nên không đặt tên số, tên đường thẳng là a, b, c, d; lời giải ghi “a) Đúng: …”, không để
  // “(sai)” sau một câu đúng (góp ý của lượt giải mù)
  K.filter((q) => q.type === "tf4").forEach((q) => { q.o.forEach((o) => assert.ok(!/(?<![\p{L}\d])[abcd](?![\p{L}\d)])/u.test(o), "tên trùng nhãn ý: " + o)); assert.ok(!/\((?:đúng|sai)\)/.test(q.x), "lời giải ghi (đúng), (sai) sau câu: " + q.x.slice(0, 60)); });
  // “5 200/80” trông như hỗn số: tử từ 1 000 mà mẫu nhỏ thì viết (52 · 100)/80
  K.forEach((q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((c) => c.c)).forEach((t) => assert.ok(!/(?<![\d,])\d{1,3} \d{3}\/\d{1,3}(?!\d| \d)/.test(t), "phân số trông như hỗn số: " + t.slice(0, 80))));
  K.filter((q) => q.svg).forEach((q) => assert.deepEqual(loiTenHinh(q), [], "tên hình nói sẵn đáp án: " + tenHinh(q)));
  K.forEach((q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((c) => c.c)).forEach((t) => {
    assert.ok(!/ki-lô-|xen-ti-mét|mi-li-mét|thỏa mãn/iu.test(t), "viết như sách (kilôgam, kilômét, xentimét, thoả mãn): " + t.slice(0, 60));
    assert.ok(!/(?<![\p{L}])em(?![\p{L}])(?! (bé|nhỏ|gái|trai|út|họ))/iu.test(t), "gọi người làm bài là “bạn”: " + t.slice(0, 60));
  }));
};
luatRS(pool.questions);
assert.deepEqual(loiTenHinh({ type: "mc", q: "Khẳng định nào dưới đây đúng?", o: ["Hai đường thẳng a và b cắt nhau tại điểm I"], svg: "<svg><title>Hai đường thẳng a và b cắt nhau tại điểm I</title></svg>" }), ["cắt nhau", "Hai đường thẳng a và b cắt nhau tại điểm I"], "tự thử với tên hình cũ");

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => F(v[k]))).n), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
// chủ đề Bài 23–35 đúng chữ của kho giữa kì II (kết quả cũ, “chủ đề hay sai” gộp theo chữ chủ đề)
const gk2 = Object.keys(bank("toan6-gk2-ngau-nhien").pool.matrix);
assert.deepEqual(Object.keys(M).slice(0, 11), gk2, "11 chủ đề đầu đúng chữ, đúng thứ tự của toan6-gk2-ngau-nhien");
assert.deepEqual(Object.keys(M).slice(11), ["Góc, số đo góc", "Dữ liệu, biểu đồ tranh", "Biểu đồ cột, biểu đồ cột kép", "Xác suất thực nghiệm"]);
const nhom = (ts) => ts.reduce((s, t) => s + M[t].reduce((a, b) => a + b, 0), 0);
assert.deepEqual([nhom(gk2.slice(0, 5)), nhom(gk2.slice(5, 9)), nhom(gk2.slice(9).concat("Góc, số đo góc")), nhom(Object.keys(M).slice(12))], [5, 5, 8, 7], "phân số 5, số thập phân 5, hình học 8, dữ liệu và xác suất 7");
// hai đề cố định chia đúng ma trận
pool.pool.from.forEach((id) => Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => bank(id).questions.filter((q) => q.topic === t && q.lv === l).length), v, id + " không đúng ma trận ở chủ đề " + t)));
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ số câu ô rút; câu riêng nào cũng nằm trong một ô có số câu của ma trận
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
  assert.ok(mine.filter((q) => q.topic === t && q.lv === i + 1).length >= k, `ô (${t}, mức ${i + 1}): câu riêng ít hơn số câu ô rút`);
}));
mine.forEach((q, i) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${POOL}#${i + 1}: ô (${q.topic}, mức ${q.lv}) không có trong ma trận`));
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu, nhiều nhất hai ô: mỗi lần rút nhiều nhất 2 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length <= 2 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
const dem = (f) => pool.questions.filter(f).length;
assert.deepEqual([dem((q) => q.type === "essay"), dem((q) => q.svg), dem((q) => q.type === "tf4"), dem((q) => q.type === "num")], [4, 19, 12, 22], "kho: 4 tự luận, 19 câu có hình, 12 đúng/sai 4 ý, 22 trả lời bằng số");
assert.ok(dem((q) => q.type === "match") >= 3 && dem((q) => q.type === "order") >= 3, "kho có nối cột, sắp xếp");
const seen = new Set();
let essays = 0;
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, 25);
  assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.lv === l).length), [10, 8, 7]);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  const e = d.questions.filter((q) => q.type === "essay").length; assert.ok(e <= 2, "một lần rút có " + e + " câu tự luận");
  return d;
};
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/6-toan.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const goc6 = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const deBai = BANKS.filter((b) => b.file === "6-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc6(q.q) })));
deBai.filter((d) => /^toan6-ck2-/.test(d.at)).forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8; bộ dò theo tests/toan6-gk1.js) giữa hai câu rút được cùng lúc: khác ô (chủ đề, mức),
   hoặc cùng một ô rút từ 2 câu. Ngân hàng phân số có cùng một phân số ở nhiều đề bài, nên đáp án là số (từ hai chữ số), phân số, số
   thập phân, số kèm đơn vị chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế.
   Đáp án bằng chữ (“Điểm D”, “Góc vuông”…) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem (thường là chữ chung của
   hai câu về hai hình, hai bảng khác nhau), danh sách đã xem ghi ở DA_XEM. ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((c) => c.c)).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*)(?!\d|,\d|\/|°|%|[⁰¹²³⁴⁵⁶⁷⁸⁹]|\s*[·+−:](?:\s|\d|\())/gu)].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp("(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+" + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\d/,]|\\s*[·+−:](?:\\s|\\d|\\())", "u").test(s);
// số đo của góc vuông, góc bẹt là kiến thức chung: lời giải câu nào về góc cũng có thể nhắc, không tính là lộ cặp nối
const CHUNG = ["90° → Góc vuông", "180° → Góc bẹt"];
const cungLuc = (p, q) => p.topic !== q.topic || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2;
const doLo = (qs) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) && !/°$/.test(a) ? so.push(val(a.split(/ (?=[^\d\s])/)[0])) : /^[−-]?\d[\d ,/]*%?(?: [^\d\s]+)?$/.test(a) ? kq.push(a.replace(/ .*$/, "").replace("-", "−")) : cum.push(a));
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so.push(val(x)));
    else if (q.type === "num") them(String(q.ans).replace(".", ",")); else if (q.type === "fill") them(String(q.ans[0])); else if (q.type === "mc") them(q.o[0]);
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${p.src}#${p.src === POOL ? j + 1 : j + 1 - mine.length - (p.src === pool.pool.from[1] ? 25 : 0)} lộ đáp án ${q.src}#${q.src === POOL ? i + 1 : i + 1 - mine.length - (q.src === pool.pool.from[1] ? 25 : 0)}: `;
      so.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo.push(at + a));
      cap.filter(([l, r]) => !CHUNG.includes(l + " → " + r) && T.some((t) => t.includes(l.toLowerCase()) && t.includes(r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s) => T.some((t) => t.includes(s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const { lo, chuLo } = doLo(pool.questions);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N18, RS6-1): chữ chung của hai câu về hai hình, hai bảng khác nhau (“điểm D” của điểm dừng xe buýt, cột D và của lưới ô
// vuông, “thứ tư” của năm học, tháng, hai đường thẳng song song vẽ trên lưới), kiến thức chung (góc vuông, tên hàng phần trăm khi làm
// tròn), số đo là lựa chọn sai của câu khác
const DA_XEM = ["de1#12 → own#22: Song song", "own#28 → own#26: Điểm D", "de2#12 → own#26: Điểm D", "own#42 → own#38: Thứ Tư", "de2#20 → own#38: Thứ Tư",
  "de2#22 → own#38: Thứ Tư", "own#33 → de1#15: 100°", "de2#17 → de1#15: 100°", "own#29 → de1#16: Góc vuông", "own#34 → de1#16: Góc vuông", "de2#16 → de1#16: Góc vuông",
  "own#15 → de2#6: Hàng phần trăm"];
const gon = (s) => s.replace(/toan6-ck2-ngau-nhien/g, "own").replace(/toan6-ck2-(de\d)/g, "$1").replace(/ lộ đáp án /, " → ");
assert.deepEqual(chuLo.map(gon), DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= −2/5”, “là 35%”, “= 5,5 cm”, cả hai vế một cặp nối
const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), d1 = bank("toan6-ck2-de1").questions, d2 = bank("toan6-ck2-de2").questions;
const thuLo = (qs) => doLo(qs.map((q) => Object.assign({ src: "thử" }, q))).lo.map((s) => s.replace(/^.*: /, ""));
assert.deepEqual(thuLo([d1[3], gia(d1[0], "Ví dụ: (−3/4) · 8/15 = −2/5.")]), ["−2/5"]);
assert.deepEqual(thuLo([d1[8], gia(d1[0], "Tỉ số là 35%.")]), ["35%"]);
assert.deepEqual(thuLo([d1[12], gia(d1[0], "Ví dụ CI = 5,5 cm.")]), ["5,5"]);
assert.deepEqual(thuLo([d2[15], gia(d1[0], "Góc 35° là góc nhọn.")]), ["35° → Góc nhọn"]);
assert.deepEqual(thuLo([d1[4], gia(d1[0], "Tổng số sách là 1 200 cuốn.")]), [1200]);
console.log(n, "câu đã tính lại (50 câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + pool.questions.length + " câu; trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
