/* Đọc hình SVG của câu hỏi Địa lí bằng code: thẻ, chữ, mũi tên, tên hướng, đường đồng mức, lát cắt địa hình (Phiên BS6-hk1-lsdl-b); số
   ghi ngoài biểu đồ có vạch nối (Phiên 9al, dùng ở script của môn có biểu đồ tròn, biểu đồ miền).
   Script kiểm tra của môn dùng để tính lại đáp án từ toạ độ trong hình, không tin chữ của đề (tests/ta-lsdl-tin6-gk1.js,
   tests/lsdl-tin6-ck1.js). Hàm nào đọc không ra, hay hình vẽ không đúng khuôn (nhãn lạc chỗ, đường cắt nhau, trục chia không đều) thì báo
   lỗi. Trục y của hình quay xuống; các hàm trả toạ độ của hình, trừ latCat trả ki-lô-mét và mét. */
"use strict";
const assert = require("assert");

const thuocTinh = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const the = (svg, ten) => [...svg.matchAll(new RegExp(`<${ten} [^>]*>`, "g"))].map((m) => thuocTinh(m[0]));
const xa = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
const gan = (ds, p, toaDo = (v) => v) => ds.reduce((a, b) => (xa(toaDo(b), p) < xa(toaDo(a), p) ? b : a));
const phan = (s) => String(s).trim().split(/\s+/).map((p) => p.split(",").map(Number)); // "x,y x,y …" của polygon, polyline
// chữ trong hình: t là chữ, tam là tâm gần đúng của nhãn (ước bề rộng chữ), dam: chữ đậm
const chu = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
  const a = thuocTinh("<t " + m[1] + ">"), co = +(a["font-size"] || 15), dam = a["font-weight"] === "700", rong = (dam ? 0.62 : 0.55) * co * [...m[2]].length, x = +a.x;
  assert.ok(co >= 13, "chữ trong hình từ cỡ 13: " + m[2]);
  return { t: m[2], x, y: +a.y, co, dam, neo: a["text-anchor"] || "start", mau: a.fill || "", rong, tam: [a["text-anchor"] === "middle" ? x : a["text-anchor"] === "end" ? x - rong / 2 : x + rong / 2, +a.y - co * 0.35] };
});
const nhan = (svg, t) => { const m = chu(svg).filter((c) => c.t === t); assert.equal(m.length, 1, `hình có đúng một nhãn “${t}”`); return m[0]; };
const cham = (svg) => the(svg, "circle").filter((c) => +c.r <= 6 && c.stroke === "none").map((c) => ({ tam: [+c.cx, +c.cy], r: +c.r, mau: c.fill }));
// điểm (chấm tròn) mang tên t: chấm gần nhãn nhất, và chấm ấy không gần nhãn một chữ cái nào khác hơn
const diem = (svg, t, toiDa = 32) => { const n = nhan(svg, t), c = gan(cham(svg), n.tam, (v) => v.tam); assert.ok(xa(c.tam, n.tam) <= toiDa, `nhãn “${t}” đặt sát điểm`); return c.tam; };

/* ---------- mũi tên, hướng ---------- */
// đầu mũi tên là polygon ba đỉnh (đỉnh nhọn viết trước), thân là line hoặc path kết thúc ngay ở đáy của đầu mũi tên
const muiTen = (svg) => {
  const than = the(svg, "line").map((l) => ({ tu: [+l.x1, +l.y1], toi: [+l.x2, +l.y2], dut: !!l["stroke-dasharray"], mau: l.stroke }))
    .concat(the(svg, "path").filter((p) => p.fill === "none").map((p) => { const s = p.d.match(/-?\d+(?:\.\d+)?/g).map(Number); return { tu: [s[0], s[1]], toi: s.slice(-2), dut: !!p["stroke-dasharray"], mau: p.stroke, cong: true }; }));
  return the(svg, "polygon").map((p) => ({ p, d: phan(p.points) })).filter(({ p, d }) => d.length === 3 && p.stroke === "none").map(({ p, d }) => {
    const [dinh, a, b] = d, day = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t = than.filter((v) => v.mau === p.fill && xa(v.toi, day) < 5);
    if (t.length !== 1 || Math.abs(xa(dinh, a) - xa(dinh, b)) > 0.5) return null; // tam giác không phải đầu mũi tên (đỉnh núi, mỏ sắt)
    return { tu: t[0].tu, toi: dinh, dut: t[0].dut, cong: !!t[0].cong, mau: p.fill };
  }).filter(Boolean);
};
const vecto = (m) => [m.toi[0] - m.tu[0], m.toi[1] - m.tu[1]];
const TEN_HUONG = ["bắc", "đông bắc", "đông", "đông nam", "nam", "tây nam", "tây", "tây bắc"];
// tên hướng của véc-tơ v khi hướng bắc trên hình là véc-tơ b; lệch quá 8° so với một trong tám hướng thì báo
const tenHuong = ([dx, dy], [bx, by] = [0, -1]) => {
  const g = ((((Math.atan2(dx, -dy) - Math.atan2(bx, -by)) * 180) / Math.PI) % 360 + 360) % 360, k = Math.round(g / 45);
  assert.ok(Math.abs(g - 45 * k) <= 8, `véc-tơ (${dx}, ${dy}) không trùng hướng chính nào: ${g.toFixed(1)}°`);
  return TEN_HUONG[k % 8];
};
// mũi tên có nhãn t: mũi tên có gốc hoặc đỉnh gần nhãn nhất
const muiGan = (svg, t) => { const n = nhan(svg, t).tam, ds = muiTen(svg), kc = (m) => Math.min(xa(m.tu, n), xa(m.toi, n)), m = ds.reduce((a, b) => (kc(b) < kc(a) ? b : a)); assert.ok(kc(m) < 32, `nhãn “${t}” sát một mũi tên`); return m; };
const huongBac = (svg) => vecto(muiGan(svg, "Bắc"));

/* ---------- lược đồ địa hình: đường đồng mức là elip ---------- */
const trongElip = (e, [x, y]) => ((x - e.cx) / e.rx) ** 2 + ((y - e.cy) / e.ry) ** 2; // < 1: bên trong, = 1: nằm trên đường
/* các đường đồng mức, từ ngoài vào trong: h là độ cao ghi ở đỉnh elip (null nếu không ghi). Hai đường không cắt nhau; đường nằm trong
   đường khác mà cả hai có số thì đường trong cao hơn đúng một mức (buoc). */
const dongMuc = (svg, buoc) => {
  const es = the(svg, "ellipse").map((e) => ({ cx: +e.cx, cy: +e.cy, rx: +e.rx, ry: +e.ry, h: null })).sort((a, b) => b.rx * b.ry - a.rx * a.ry);
  chu(svg).filter((c) => /^\d+$/.test(c.t)).forEach((c) => {
    const e = es.filter((v) => Math.hypot(v.cx - c.x, v.cy - v.ry - (c.y - 5)) < 3); assert.ok(e.length === 1 && e[0].h === null, "số " + c.t + " đặt ở đỉnh đúng một đường đồng mức"); e[0].h = +c.t;
  });
  const vien = (e) => Array.from({ length: 72 }, (_, k) => [e.cx + e.rx * Math.cos((k * Math.PI) / 36), e.cy + e.ry * Math.sin((k * Math.PI) / 36)]);
  es.forEach((e, i) => es.slice(i + 1).forEach((f) => {
    const v = vien(f).map((p) => trongElip(e, p) < 1); assert.ok(v.every(Boolean) || !v.some(Boolean), "hai đường đồng mức không cắt nhau");
    if (v[0]) f.trong = (f.trong || []).concat(e); }));
  es.forEach((e) => { const cha = (e.trong || []).slice(-1)[0]; e.cha = cha || null; if (buoc && cha) assert.equal(e.h - cha.h, buoc, "đường trong cao hơn đường ngoài liền nó một mức"); });
  return es;
};
// khoảng độ cao [dưới, trên) của điểm p không nằm trên đường nào, khi hai đường liền nhau chênh nhau buoc mét (chỗ ngoài mọi đường: dưới đường thấp nhất)
const khoangCao = (es, p, buoc) => { es.forEach((e) => assert.ok(Math.abs(trongElip(e, p) - 1) > 0.08, "điểm không nằm sát đường đồng mức")); const t = es.filter((e) => trongElip(e, p) < 1).map((e) => e.h), thap = Math.min(...es.map((e) => e.h)); return t.length ? [Math.max(...t), Math.max(...t) + buoc] : [thap - buoc, thap]; };
// số đường đồng mức phải cắt qua khi đi thẳng từ p đến q
const soLanCat = (es, p, q) => es.filter((e) => trongElip(e, p) < 1 !== trongElip(e, q) < 1).length;

/* ---------- lát cắt địa hình: trục đứng ghi mét (chữ canh phải), trục ngang ghi ki-lô-mét (chữ giữa, dưới trục) ----------
   Trả { m(y), km(x) (null nếu trục ngang không ghi số), mat: các đỉnh của đường mặt đất, caoTai(x), diem(tên) → [km hoặc x, mét] } */
const latCat = (svg) => {
  const so = (t) => +t.replace(/\s/g, ""), c = chu(svg).filter((v) => /^\d{1,3}(?: \d{3})*$/.test(v.t)), dung = c.filter((v) => v.neo === "end"), ngang = c.filter((v) => v.neo === "middle");
  const tuyen = (ds, toa, ten) => { const s = ds.map((v) => [toa(v), so(v.t)]).sort((a, b) => a[1] - b[1]), k = (s[s.length - 1][1] - s[0][1]) / (s[s.length - 1][0] - s[0][0]); assert.ok(s.length >= 5 && s[0][1] === 0, ten + " ghi từ 0, ít nhất năm số"); s.forEach(([p, v]) => assert.ok(Math.abs(s[0][1] + (p - s[0][0]) * k - v) < Math.abs(k), ten + " chia đều")); return (p) => s[0][1] + (p - s[0][0]) * k; };
  const m = tuyen(dung, (v) => v.y - 5, "trục độ cao"), km = ngang.length ? tuyen(ngang, (v) => v.x, "trục khoảng cách") : null;
  const mat = the(svg, "polyline").map((p) => phan(p.points)).reduce((a, b) => (b.length > a.length ? b : a));
  mat.forEach((p, i) => assert.ok(!i || p[0] > mat[i - 1][0], "đường mặt đất đi từ trái sang phải"));
  const caoTai = (x) => { const i = mat.findIndex((p) => p[0] >= x - 1e-9); assert.ok(i >= 0, "ngoài lát cắt"); if (!i) return m(mat[0][1]); const [a, b] = [mat[i - 1], mat[i]]; return m(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); };
  const lam = (v, d) => Math.round(v / d) * d; // làm tròn sai số vẽ (0,1 đơn vị)
  return { m, km, mat, caoTai, lam, diem: (t) => { const p = diem(svg, t), h = m(p[1]); assert.ok(Math.abs(h - caoTai(p[0])) < 12, `điểm ${t} nằm trên mặt đất`); return [km ? lam(km(p[0]), 0.5) : p[0], lam(h, 10)]; } };
};

/* ---------- số ghi ngoài biểu đồ, có vạch nối (Phiên 9al, L75) ----------
   Phần quá hẹp của biểu đồ tròn, biểu đồ miền không chứa nổi số thì số đứng ngoài, nối bằng một vạch: chấm tròn tô ink (r từ 3 trở xuống)
   nằm trong phần đó, đoạn thẳng đi từ tâm chấm ra tới sát số. choSo(svg) → hàm nhận thẻ text (thuộc tính x, y) trả [x, y] của chỗ số ấy chỉ
   vào: tâm chấm của vạch nối tới nó; số không có vạch nối thì tâm của chính số (x, y − 5). Mỗi chấm một vạch, mỗi vạch một số riêng, tâm số
   cách đầu ngoài của vạch không quá 14; sai khuôn thì báo lỗi. */
const choSo = (svg) => {
  const so = chu(svg).filter((t) => /\d/.test(t.t)).map((t) => ({ khoa: t.x + "|" + t.y, tam: [t.x, t.y - 5], t: t.t })), toi = new Map();
  the(svg, "circle").filter((c) => +c.r <= 3 && c.fill === "ink" && c.stroke === "none").forEach((c) => {
    const tam = [+c.cx, +c.cy], v = the(svg, "line").filter((l) => xa([+l.x1, +l.y1], tam) < 0.1);
    assert.equal(v.length, 1, "chấm của vạch nối có đúng một vạch đi ra");
    const ngoai = [+v[0].x2, +v[0].y2], n = gan(so, ngoai, (k) => k.tam);
    assert.ok(xa(n.tam, ngoai) <= 14, `vạch nối đi tới sát một số (gần nhất: “${n.t}”)`);
    assert.ok(!toi.has(n.khoa), `số “${n.t}” chỉ có một vạch nối`);
    toi.set(n.khoa, tam);
  });
  return (t) => toi.get(+t.x + "|" + +t.y) || [+t.x, +t.y - 5];
};

module.exports = { choSo, the, chu, nhan, cham, diem, xa, gan, phan, muiTen, vecto, tenHuong, muiGan, huongBac, trongElip, dongMuc, khoangCao, soLanCat, latCat };
