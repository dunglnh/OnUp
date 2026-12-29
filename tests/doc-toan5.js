// Đọc số, phép tính, số đo, hình của đề Toán 5: phần dùng chung của các script tests/theoso-toan-tv5-<kì>.js (từ Phiên N5-dc1-toan-tv; phần số và
// phần hình gom từ tests/toan5-ck1.js, script đó giữ bản riêng; phần trăm, thể tích, số đo thời gian, hình hộp, biểu đồ hình quạt tròn thêm ở Phiên
// N5-dc2-toan-tv, hai hình gom từ tests/toan5-gk2.js, tests/toan5-ck2.js). Không phải script kiểm tra, tests/chay-mon.js không chạy riêng.
// - Số hữu tỉ chính xác { n, d }: F, add, sub, mul, div, cmp, eq, toNum; fr đọc số viết như trong đề (“3,75”, “1 080”, “3/4”, “7,5/100”, hỗn số “2 8/100”); vn viết
//   số thập phân kiểu sách; lamTron(a, k) làm tròn đến k chữ số sau dấu phẩy (từ 5 trở lên thì làm tròn lên); PI là 3,14.
// - ev(chữ) tính biểu thức có + − × : / ( ) và %; quyDoi(số, đơn vị cũ, đơn vị mới) (độ dài, khối lượng gấp 10; diện tích gấp 100, 1 ha = 10 000 m²; thể tích gấp
//   1 000, 1 l = 1 dm³).
// - dangThuc(chữ) → các chuỗi đẳng thức, bất đẳng thức trong một đoạn chữ, mỗi chuỗi là mảng [vế, dấu, vế, …], vế có thể kèm đơn vị; dungChuoi(chuỗi) → đúng hay
//   sai. Dùng để thử lại mọi phép tính ở lời giải, thang chấm: số sai ở bước giữa cũng bị bắt.
// - Số đo thời gian: evTG(chữ) → số giây của “3 giờ 47 phút + 2 giờ 43 phút”, “192 : 60 giờ”; vnTG(số giây, "giờ") → “6 giờ 30 phút”; dangThucTG, dungTG như trên cho
//   chuỗi có giờ, phút, giây.
// - Hình SVG: doan, daGiac, vachVuong, hinhTron, chuNhat, chu (thẻ text), diem (điểm có nhãn), coNet (có nét vẽ nối hai điểm), kiHieuVuong, soDo (số đo ghi cạnh đoạn
//   thẳng, mọi số đo cùng một tỉ lệ), bang (bảng hai hàng), hop (hình hộp chữ nhật có ba số đo), quat (một hay nhiều biểu đồ hình quạt tròn chung chú giải), soatChuHinh
//   (chữ từ cỡ 13, nằm trọn trong khung, không đè nhau).
"use strict";
const assert = require("assert");

/* ---------- số ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d) => { d = d === undefined ? 1 : d; assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, `phân số lạ ${n}/${d}`); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d), mul = (a, b) => F(a.n * b.n, a.d * b.d);
const div = (a, b) => { assert.ok(b.n !== 0, "chia cho 0"); return F(a.n * b.d, a.d * b.n); };
const cmp = (a, b) => Math.sign(a.n * b.d - b.n * a.d), eq = (a, b) => cmp(a, b) === 0, toNum = (a) => a.n / a.d, PI = F(314, 100);
const SO_ = "\\d{1,3}(?: \\d{3})+(?:,\\d+)?(?!\\d)|\\d+(?:,\\d+)?", SO1 = `\\d+ \\d+/\\d+(?![\\d,])|(?:${SO_})/(?:${SO_})|${SO_}`; // SO1: hỗn số, phân số, số thập phân
const fr = (s) => {
  s = String(s).trim().replace(/[\s\u00a0]+/g, " ");
  let m = /^(\d+) (\d+)\/(\d+)$/.exec(s); if (m && +m[2] < +m[3]) return add(F(+m[1]), F(+m[2], +m[3]));
  m = /^([\d ,]+)\/([\d ,]+)$/.exec(s); if (m) return div(fr(m[1]), fr(m[2]));
  m = /^(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?$/.exec(s); assert.ok(m, "không đọc được số: " + s);
  const fp = m[2] || ""; return F(+(m[1].replace(/ /g, "") + fp), 10 ** fp.length);
};
const vn = (a) => {
  let d = a.d, e2 = 0, e5 = 0; while (d % 2 === 0) { d /= 2; e2++; } while (d % 5 === 0) { d /= 5; e5++; }
  assert.ok(d === 1 && a.n >= 0, "không viết được thành số thập phân hữu hạn: " + a.n + "/" + a.d);
  const p = Math.max(e2, e5), s = String(a.n * (10 ** p / a.d)).padStart(p + 1, "0");
  return s.slice(0, s.length - p).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (p ? "," + s.slice(s.length - p) : "");
};
const lamTron = (a, k) => { const p = 10 ** k; return F(Math.floor((2 * a.n * p + a.d) / (2 * a.d)), p); };

/* ---------- biểu thức, đơn vị đo ---------- */
const ev = (src) => {
  const s = String(src).replace(/[−–]/g, "-").replace(/\u00a0/g, " "), T = [], re = new RegExp(`(${SO1})(%?)|([-+×:()])`, "y");
  for (let i = 0; i < s.length;) { if (s[i] === " ") { i++; continue; } re.lastIndex = i; const m = re.exec(s); assert.ok(m, `biểu thức lạ: ${src} (ở “${s.slice(i)}”)`); T.push(m[1] ? (m[2] ? div(fr(m[1]), F(100)) : fr(m[1])) : m[3]); i = re.lastIndex; }
  let k = 0;
  const so = () => { const t = T[k++]; if (t === "(") { const v = tong(); assert.equal(T[k++], ")", "thiếu ngoặc: " + src); return v; } assert.ok(t && typeof t === "object", "biểu thức lạ: " + src); return t; };
  const tich = () => { let v = so(); while (T[k] === "×" || T[k] === ":") v = T[k++] === "×" ? mul(v, so()) : div(v, so()); return v; };
  const tong = () => { let v = tich(); while (T[k] === "+" || T[k] === "-") v = T[k++] === "+" ? add(v, tich()) : sub(v, tich()); return v; };
  const v = tong(); assert.equal(k, T.length, "biểu thức thừa: " + src); return v;
};
const DV = {}, LOAI = {};
["km", "hm", "dam", "m", "dm", "cm", "mm"].forEach((u, i) => { DV[u] = F(10 ** (6 - i)); LOAI[u] = "dài"; });
["tấn", "tạ", "yến", "kg", "hg", "dag", "g"].forEach((u, i) => { DV[u] = F(10 ** (6 - i)); LOAI[u] = "nặng"; });
Object.entries({ "km²": 1e12, ha: 1e10, "m²": 1e6, "dm²": 1e4, "cm²": 100, "mm²": 1 }).forEach(([u, v]) => { DV[u] = F(v); LOAI[u] = "rộng"; });
Object.entries({ "m³": 1e6, "dm³": 1e3, l: 1e3, "cm³": 1 }).forEach(([u, v]) => { DV[u] = F(v); LOAI[u] = "khối"; });
const DV_ = "km²|dm²|cm²|mm²|m²|dm³|cm³|m³|ha|km|hm|dam|mm|cm|dm|m|tấn|tạ|yến|kg|hg|dag|g|l";
const quyDoi = (a, tu, den) => { assert.ok(LOAI[tu] && LOAI[tu] === LOAI[den], `khác loại đơn vị: ${tu} → ${den}`); return div(mul(a, DV[tu]), DV[den]); };
// chuỗi đẳng thức: vế là biểu thức số, có thể kèm đơn vị (“640 : 100 dm²”); “(m²)” sau kết quả là chú thích đơn vị nên bỏ; dấu chia có khoảng trắng hai bên, “với 10: 2 + 3” là dấu hai chấm
const VE = `(?:[(]\\s*)*(?:${SO1})%?(?:\\s*[)])*(?:(?:\\s*[-+−×]\\s*|\\s+:\\s+)(?:[(]\\s*)*(?:${SO1})%?(?:\\s*[)])*)*(?:\\s*(?:${DV_})(?![\\p{L}²³/]))?`;
const canNgoac = (v) => { const mo = v.split("(").length, dong = v.split(")").length; return mo > dong ? v.replace(/^[(]\s*/, "") : mo < dong ? v.replace(/\s*[)]$/, "") : v; }; // “(1 dm³ = 1 l)”: ngoặc của câu văn, không phải của vế
const dangThuc = (s) => [...boTG(s).matchAll(new RegExp(`(?<![\\d,/\\p{L}]|\\d )${VE}(?:\\s*[=<>]\\s*${VE})+`, "gu"))].map((m) => m[0].split(/\s*([=<>])\s*/).map(canNgoac));
const veSo = (s) => { const m = new RegExp(`^(.*?)\\s*(${DV_})?$`, "u").exec(s.trim()); return { v: ev(m[1]), u: m[2] || "" }; };
const dungChuoi = (c) => {
  const V = c.filter((x, i) => i % 2 === 0).map(veSo), D = c.filter((x, i) => i % 2), u0 = V.find((x) => x.u), g = V.map((x) => (x.u && u0 ? quyDoi(x.v, x.u, u0.u) : x.v));
  return D.every((d, i) => { const k = cmp(g[i], g[i + 1]); return d === "=" ? k === 0 : d === "<" ? k < 0 : k > 0; });
};

/* ---------- số đo thời gian ---------- */
const TG = { "giờ": 3600, "phút": 60, "giây": 1 }, TG_ = "giờ|phút|giây", LUONG = new RegExp(`(?:${SO_}) (?:${TG_})(?: (?:${SO_}) (?:${TG_}))*`, "g");
const giay = (s) => [...s.matchAll(new RegExp(`(${SO_}) (${TG_})`, "g"))].reduce((t, m) => add(t, mul(fr(m[1]), F(TG[m[2]]))), F(0)); // “3 giờ 47 phút” → số giây
// biểu thức có số đo thời gian → số giây; “192 : 60 giờ” là (192 : 60) giờ
const evTG = (src) => {
  const s = String(src).replace(/\u00a0/g, " ").trim(), m = new RegExp(`^(.+) (${TG_})$`).exec(s);
  if (m && !new RegExp(TG_).test(m[1])) return mul(ev(m[1]), F(TG[m[2]]));
  return ev(s.replace(LUONG, (x) => { const g = giay(x); return "(" + (g.d === 1 ? g.n : g.n + "/" + g.d) + ")"; }));
};
// số giây → “6 giờ 30 phút”, bắt đầu từ đơn vị lớn nhất dv; đơn vị bằng 0 thì bỏ
const vnTG = (g, dv) => {
  assert.equal(g.d, 1, "số giây phải là số tự nhiên"); const U = Object.keys(TG).slice(Object.keys(TG).indexOf(dv)); let n = g.n;
  return U.map((u, i) => { const k = i === U.length - 1 ? n : Math.floor(n / TG[u]); n -= k * TG[u]; return [k, u]; }).filter(([k], i, a) => k || a.length === 1).map(([k, u]) => vn(F(k)) + " " + u).join(" ");
};
// các chuỗi đẳng thức có giờ, phút, giây trong một đoạn chữ; “(giờ)” sau kết quả là chú thích đơn vị nên bỏ
const chuTG = (s) => String(s).replace(/\u00a0/g, " ").replace(new RegExp(` \\((?:${TG_})\\)`, "g"), ""), DAY_TG = new RegExp(`(?:(?:${SO1})(?: (?:${TG_})(?!\\p{L}))?|[-+−×:()=]| )+`, "gu"), coTG = (c) => new RegExp(TG_).test(c);
const MO_NGOAC = new RegExp(`(?<=(?:${TG_}|\\d|[)]) )[(]`); // “48 phút (0,8 giờ = 48 phút)”: ngoặc mở sau số đo, không có dấu phép tính, là ngoặc của câu văn
const dangThucTG = (s) => chuTG(s).split("\n").flatMap((d) => d.match(DAY_TG) || []).flatMap((c) => c.split(MO_NGOAC)).map((c) => c.replace(/^[\s:=)]+|[\s:=(]+$/g, "")).filter((c) => c.includes("=") && coTG(c)).map((c) => c.split(/\s*(=)\s*/).map(canNgoac));
function boTG(s) { return chuTG(s).split("\n").map((d) => d.replace(DAY_TG, (c) => (coTG(c) ? " | " : c))).join("\n"); } // chữ còn lại khi bỏ các đoạn có giờ, phút, giây: dangThuc chỉ đọc phần này
const dungTG = (c) => { const V = c.filter((x, i) => i % 2 === 0).map(evTG); return V.every((v) => eq(v, V[0])); };

/* ---------- hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), cap = (s) => { const v = s.trim().split(/[\s,]+/).map(Number), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const cac = (svg, the) => [...svg.matchAll(new RegExp(`<${the} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const doan = (svg) => cac(svg, "line").map((a) => ({ a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], dut: !!a["stroke-dasharray"] }));
const daGiac = (svg) => cac(svg, "polygon").map((a) => cap(a.points)), vachVuong = (svg) => cac(svg, "polyline").map((a) => cap(a.points));
const hinhTron = (svg) => cac(svg, "circle").map((a) => ({ c: [+a.cx, +a.cy], r: +a.r })), chuNhat = (svg) => cac(svg, "rect").map((a) => ({ x: +a.x, y: +a.y, w: +a.width, h: +a.height }));
const chu = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], fs: +(a["font-size"] || 15), neo: a["text-anchor"] || "start", dam: a["font-weight"] === "700" }; });
const hop1 = (t) => { const w = (t.dam ? 0.62 : 0.55) * t.fs * [...t.t].length, x = t.neo === "middle" ? t.at[0] - w / 2 : t.neo === "end" ? t.at[0] - w : t.at[0]; return [x, t.at[1] - 0.75 * t.fs, x + w, t.at[1] + 0.25 * t.fs]; };
const tam = (t) => { const h = hop1(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
const ve = (p, q) => [q[0] - p[0], q[1] - p[1]], cham = (u, v) => u[0] * v[0] + u[1] * v[1], cheo = (u, v) => u[0] * v[1] - u[1] * v[0], dai = (p, q) => Math.hypot(...ve(p, q));
const gan = (a, b, e) => Math.abs(a - b) <= (e === undefined ? 1e-6 : e) * Math.max(1, Math.abs(a), Math.abs(b)), trung = (p, q) => dai(p, q) < 0.6;
const vuong = (u, v) => Math.abs(cham(u, v)) <= 2e-3 * Math.hypot(...u) * Math.hypot(...v), song = (u, v) => Math.abs(cheo(u, v)) <= 2e-3 * Math.hypot(...u) * Math.hypot(...v);
const cachDoan = (p, [a, b]) => { const v = ve(a, b), t = Math.max(0, Math.min(1, cham(ve(a, p), v) / cham(v, v))); return dai(p, [a[0] + t * v[0], a[1] + t * v[1]]); };
// điểm có nhãn một chữ cái: đầu đoạn thẳng, đỉnh đa giác gần nhãn nhất, gần hơn hẳn điểm kế tiếp
const diem = (svg, ten) => {
  const U = []; daGiac(svg).flat().concat(doan(svg).flatMap((l) => [l.a, l.b])).forEach((p) => { if (!U.some((q) => trung(p, q))) U.push(p); });
  const o = Object.fromEntries([...ten].map((n) => { const t = chu(svg).filter((x) => x.t === n); assert.equal(t.length, 1, "hình cần đúng một nhãn " + n); const g = U.map((p) => [p, dai(p, tam(t[0]))]).sort((a, b) => a[1] - b[1]); assert.ok(g[0][1] <= 24 && g[1][1] - g[0][1] >= 4, `nhãn ${n} không rõ của điểm nào`); return [n, g[0][0]]; }));
  assert.equal(new Set(Object.values(o).map(String)).size, [...ten].length, "mỗi nhãn một điểm"); return o;
};
const coNet = (svg, P, Q) => doan(svg).some((l) => (trung(l.a, P) && trung(l.b, Q)) || (trung(l.a, Q) && trung(l.b, P))) || daGiac(svg).some((g) => g.some((p, i) => { const q = g[(i + 1) % g.length]; return (trung(p, P) && trung(q, Q)) || (trung(p, Q) && trung(q, P)); }));
// kí hiệu góc vuông ở P, hai cạnh theo PA và một trong các hướng PB
const kiHieuVuong = (svg, P, A, ...Bs) => assert.ok(Bs.some((B) => vachVuong(svg).some((m) => m.length === 3 && [[m[0], m[2]], [m[2], m[0]]].some(([x, y]) => dai(P, x) >= 6 && dai(P, x) <= 16 && gan(dai(P, x), dai(P, y), 0.03) && song(ve(P, x), ve(P, A)) && cham(ve(P, x), ve(P, A)) > 0 && song(ve(P, y), ve(P, B)) && cham(ve(P, y), ve(P, B)) > 0))), "thiếu kí hiệu góc vuông ở " + P);
// số đo ghi trong hình: nhãn “9 m” thuộc đoạn gần nó nhất trong segs { tên: [A, B] }; mọi số đo cùng tỉ lệ → { tên: số }, u: đơn vị
const soDo = (svg, segs) => {
  const so = {}, k = []; let u;
  chu(svg).forEach((t) => {
    const m = /^(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/.exec(t.t); if (!m) return;
    const g = Object.keys(segs).map((n) => [n, cachDoan(tam(t), segs[n])]).sort((a, b) => a[1] - b[1]); assert.ok(g[0][1] <= 34 && (g.length < 2 || g[1][1] - g[0][1] >= 5), `số đo “${t.t}” không rõ của đoạn nào`);
    assert.ok(!(g[0][0] in so) && (!u || u === m[2]), "hai số đo của một đoạn, hoặc khác đơn vị: " + t.t); u = m[2]; so[g[0][0]] = fr(m[1]); k.push(dai(...segs[g[0][0]]) / toNum(so[g[0][0]]));
  });
  assert.ok(k.length && k.every((x) => gan(x, k[0], 0.01)), "hình vẽ đúng tỉ lệ: " + k.map((x) => x.toFixed(2)).join("; ")); return { so, u };
};
// bảng hai hàng (ô kẻ bằng rect, chữ ở giữa ô), cột đầu là tên hàng → [[tên, giá trị], …]
const bang = (svg) => {
  const O = chuNhat(svg).sort((a, b) => a.y - b.y || a.x - b.x), n = O.length / 2; assert.ok(Number.isInteger(n) && n >= 3 && O.slice(0, n).every((o, i) => o.x === O[i + n].x && o.w === O[i + n].w && o.y === O[0].y), "bảng hai hàng, các ô thẳng cột");
  const c = O.map((o) => { const t = chu(svg).filter((x) => { const p = tam(x); return p[0] > o.x && p[0] < o.x + o.w && p[1] > o.y && p[1] < o.y + o.h; }); assert.equal(t.length, 1, "mỗi ô một chữ"); const h = hop1(t[0]); assert.ok(h[0] >= o.x + 1 && h[2] <= o.x + o.w - 1, "chữ “" + t[0].t + "” tràn khỏi ô"); return t[0].t; });
  return c.slice(1, n).map((x, i) => [x, c[n + 1 + i]]);
};
// hình hộp chữ nhật ghi ba số đo: 9 cạnh nhìn thấy nét liền, 3 cạnh khuất nét đứt chung một đỉnh; mặt trước là hình chữ nhật, cạnh chiều rộng vẽ xiên lên bên phải (3 : 4),
// dài bằng nửa độ dài theo tỉ lệ; số đo thuộc cạnh gần nó nhất, đúng tỉ lệ, có ở tên hình → { dai, rong, cao, u }
const hop = (svg) => {
  const L = doan(svg), dut = L.filter((l) => l.dut), lien = L.filter((l) => !l.dut), gapS = [dut[0].a, dut[0].b].filter((p) => dut.every((l) => trung(l.a, p) || trung(l.b, p)));
  assert.ok(lien.length === 9 && dut.length === 3 && gapS.length === 1, "hình hộp có 9 cạnh nét liền, 3 cạnh khuất nét đứt chung một đỉnh");
  const S = gapS[0], kia = dut.map((l) => (trung(l.a, S) ? l.b : l.a)), ngang = kia.filter((p) => Math.abs(p[1] - S[1]) < 0.1), dung = kia.filter((p) => Math.abs(p[0] - S[0]) < 0.1), xien = kia.filter((p) => !ngang.includes(p) && !dung.includes(p));
  assert.ok(ngang.length === 1 && dung.length === 1 && xien.length === 1, "ba cạnh khuất: một ngang, một đứng, một xiên");
  const A = xien[0], v = ve(A, S), lui = (p) => [p[0] - v[0], p[1] - v[1]], B = lui(ngang[0]), D = lui(dung[0]), C = [B[0], D[1]], toi = (p) => [p[0] + v[0], p[1] + v[1]];
  assert.ok(B[0] > A[0] && D[1] < A[1] && Math.abs(B[1] - A[1]) < 0.2 && Math.abs(D[0] - A[0]) < 0.2 && v[0] > 0 && v[1] < 0 && Math.abs(-v[1] / v[0] - 0.75) < 0.03, "mặt trước là hình chữ nhật, cạnh chiều rộng vẽ xiên lên bên phải");
  [[A, B], [B, C], [C, D], [D, A], [D, toi(D)], [C, toi(C)], [B, toi(B)], [toi(D), toi(C)], [toi(C), toi(B)]].forEach(([p, q]) => assert.ok(lien.some((l) => (trung(l.a, p) && trung(l.b, q)) || (trung(l.a, q) && trung(l.b, p))), "thiếu một cạnh nhìn thấy của hình hộp"));
  const canh = { dai: [A, B], cao: [A, D], rong: [B, toi(B)], phai: [B, C], tren: [D, C] }, so = {}; let u;
  chu(svg).forEach((t) => {
    const m = /^(\d+(?:,\d+)?) (mm|cm|dm|m)$/.exec(t.t); assert.ok(m, "chữ lạ trong hình hộp: " + t.t); const g = Object.keys(canh).map((k) => [k, cachDoan(tam(t), canh[k])]).sort((x, y) => x[1] - y[1]);
    assert.ok(g[0][1] <= 32 && g[1][1] - g[0][1] >= 3 && ["dai", "rong", "cao"].includes(g[0][0]) && !(g[0][0] in so) && (!u || u === m[2]), `số đo “${t.t}” không rõ của cạnh nào`); u = m[2]; so[g[0][0]] = fr(m[1]);
  });
  assert.equal(Object.keys(so).length, 3, "hình hộp ghi đủ ba số đo"); const k = [dai(A, B) / toNum(so.dai), dai(A, D) / toNum(so.cao), (2 * Math.hypot(...v)) / toNum(so.rong)]; assert.ok(k.every((x) => gan(x, k[0], 0.015)), "hình hộp vẽ đúng tỉ lệ: " + k.map((x) => x.toFixed(2)).join("; "));
  const tt = (/<title>([^<]*)<\/title>/.exec(svg) || [])[1] || ""; assert.ok(tt.includes("hình hộp chữ nhật") || tt.includes("Hình hộp chữ nhật"), "tên hình ghi hình hộp chữ nhật"); [["chiều dài", so.dai], ["chiều rộng", so.rong], ["chiều cao", so.cao]].forEach(([n, x]) => assert.ok(tt.includes(`${n} ${vn(x)} ${u}`), `tên hình ghi ${n} ${vn(x)} ${u}`));
  return Object.assign(so, { u });
};
// biểu đồ hình quạt tròn: mỗi phần là path “M tâm L đầu A r r 0 cờ 1 cuối Z”, phần đầu bắt đầu từ đỉnh, đi theo chiều kim đồng hồ đủ một vòng; số phần trăm nằm trong phần của nó, góc
// khớp số; màu theo thứ tự ở mục 3.2 của docs/KE-HOACH-NOI-DUNG.md, ô chú giải 16 × 16 cùng thứ tự → từ trái sang phải [{ c, phan: [{ ten, p }] }]
const MAU_QUAT = ["sun-soft", "acc-soft", "ok 0.45", "moc 0.45", "sun 0.45"];
const quat = (svg) => {
  const T = chu(svg), mau = (a) => a.fill + (a["fill-opacity"] ? " " + a["fill-opacity"] : ""), goc = (c, p) => ((Math.atan2(p[0] - c[0], c[1] - p[1]) * 180) / Math.PI + 360) % 360;
  const CG = cac(svg, "rect").filter((r) => +r.width === 16 && +r.height === 16).map((r) => { const t = T.filter((x) => Math.abs(x.at[0] - (+r.x + 24)) < 0.6 && Math.abs(x.at[1] - (+r.y + 13)) < 0.6); assert.equal(t.length, 1, "mỗi ô chú giải một tên"); return [mau(r), t[0].t]; });
  assert.deepEqual(CG.map((x) => x[0]), MAU_QUAT.slice(0, CG.length), "màu của chú giải theo thứ tự ở mục 3.2"); assert.equal(new Set(CG.map((x) => x[1])).size, CG.length, "tên trong chú giải khác nhau");
  const Q = cac(svg, "path").map((a) => { const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) \5 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(a.d); assert.ok(m, "phần của biểu đồ là một hình quạt: " + a.d); const [cx, cy, x0, y0, r, co, x1, y1] = m.slice(1).map(Number); return { c: [cx, cy], r, p0: [x0, y0], p1: [x1, y1], co, m: mau(a) }; });
  const ra = [...new Set(Q.map((q) => q.c.join()))].map((k) => {
    const P = Q.filter((q) => q.c.join() === k), c = P[0].c, r = P[0].r; let truoc = [c[0], c[1] - r], tong = 0;
    const phan = P.map((q, i) => {
      assert.ok(q.r === r && dai(q.p0, truoc) < 0.25 && Math.abs(dai(q.p1, c) - r) < 0.2, "các hình quạt nối tiếp nhau trên cùng một đường tròn, bắt đầu từ đỉnh"); truoc = q.p1;
      const a0 = goc(c, q.p0), d = (goc(c, q.p1) - a0 + 360) % 360 || 360; tong += d; assert.equal(q.co, d > 180 ? 1 : 0, "cờ cung lớn"); assert.equal(q.m, CG[i] && CG[i][0], "màu các phần theo thứ tự của chú giải");
      const so = T.filter((t) => { const g = tam(t); return /^\d+(?:,\d+)?%$/.test(t.t) && dai(g, c) < r && (goc(c, g) - a0 + 360) % 360 < d; }); assert.equal(so.length, 1, "mỗi hình quạt một số phần trăm ở trong");
      const h = hop4(so[0]); h.forEach((g) => assert.ok(dai(g, c) < r - 1 && (goc(c, g) - a0 + 360) % 360 < d, `số ${so[0].t} nằm trọn trong phần của nó`));
      const p = fr(so[0].t.slice(0, -1)); assert.ok(Math.abs(d / 3.6 - toNum(p)) < 0.3, `phần ghi ${so[0].t} có góc ${d.toFixed(1)}°`); return { ten: CG[i][1], p };
    });
    assert.ok(Math.abs(tong - 360) < 0.5 && eq(phan.reduce((s, x) => add(s, x.p), F(0)), F(100)) && phan.length === CG.length, "các phần đủ một vòng, cộng lại 100%, mỗi phần một ô chú giải"); return { c, phan };
  });
  return ra.sort((x, y) => x.c[0] - y.c[0]);
};
const hop4 = (t) => { const [a, b, c, d] = hop1(t); return [[a, b], [c, b], [a, d], [c, d]]; };
const soatChuHinh = (svg, ten) => {
  const [, , W, H] = /viewBox="([^"]+)"/.exec(svg)[1].split(" ").map(Number), T = chu(svg), h = T.map(hop1);
  T.forEach((t, i) => { assert.ok(t.fs >= 13, `${ten}: chữ “${t.t}” nhỏ hơn cỡ 13`); assert.ok(h[i][0] >= 0 && h[i][1] >= 0 && h[i][2] <= W && h[i][3] <= H, `${ten}: chữ “${t.t}” tràn khỏi khung hình`); h.slice(i + 1).forEach((b, j) => assert.ok(!(h[i][0] < b[2] - 1 && b[0] < h[i][2] - 1 && h[i][1] < b[3] - 1 && b[1] < h[i][3] - 1), `${ten}: chữ “${t.t}” đè lên “${T[i + 1 + j].t}”`)); });
  assert.ok(/<title>[^<]+<\/title>/.test(svg), ten + ": hình cần title");
};

module.exports = { F, add, sub, mul, div, cmp, eq, toNum, PI, fr, vn, lamTron, ev, quyDoi, dangThuc, dungChuoi, giay, evTG, vnTG, dangThucTG, dungTG, cac, doan, daGiac, vachVuong, hinhTron, chuNhat, chu, tam, ve, dai, gan, trung, vuong, song, diem, coNet, kiHieuVuong, soDo, bang, hop, quat, soatChuHinh };
