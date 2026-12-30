// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 6 giữa kì II của Phiên N12: Lịch sử và Địa lí (data/banks/6-lsdl.js) và
// GDCD (6-gdcd.js). Mỗi ngân hàng = Đề 1 + Đề 2 (25 câu mỗi đề, cùng chia theo ma trận) + câu riêng của đề ngẫu nhiên (chỉ ở các ô ghi ở
// THEM: Phiên BS6-lsdl-a thêm 70 câu riêng Lịch sử và Địa lí để 12 chủ đề có 10 câu cho đề “Ôn chủ đề”; GDCD không có câu riêng).
// Câu riêng mới có số liệu, hình cũng được tính lại, đọc lại ở đây: số năm nước Âu Lạc tồn tại (hai năm TCN: trừ), lượng mưa của năm còn
// lại khi biết trung bình của 5 năm, tỉ lệ hạt khoáng trong đất (SO_LIEU), sáu biểu đồ nhiệt độ – lượng mưa mới (địa điểm E, G, H, K, L, M:
// tháng lạnh nhất, mưa ít nhất; tháng nóng nhất có phải tháng mưa ít nhất; nhiệt độ của tháng mưa nhiều nhất; chênh lệch lượng mưa;
// xếp đới khí hậu theo nhiệt độ các tháng; tổng lượng mưa ba tháng).
// Phiên RS6-3 (rà soát đợt 2) thêm: ba ngày nắng liền nhau để phơi thóc (thử từng lựa chọn với dự báo trong đề), mùa lũ theo các tháng mưa
// nhiều nhất, nơi hình thành và tộc người của các vương quốc Đông Nam Á (VUONG_QUOC, bảng chép từ sách).
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai kho, đúng đề ghi ở id); so đáp
// án với kết quả tính bằng code: điền khuyết ans[0], trả lời bằng số ans, trắc nghiệm o[0]. Lịch sử và Địa lí: số năm (từ năm TCN
// đến năm Công nguyên: cộng hai số năm, như các ngân hàng trước), nhiệt độ trung bình ngày, năm, tổng lượng mưa năm (đọc số liệu
// trong đề); câu có hình đọc lại hình: biểu đồ nhiệt độ, lượng mưa (cột lượng mưa đọc theo trục trái, chấm của đường nhiệt độ đọc
// theo trục phải, tháng theo chữ số dưới trục; tháng nóng nhất, mưa nhiều nhất, các tháng mưa từ 100 mm, biên độ nhiệt) và sơ đồ
// vòng tuần hoàn lớn của nước (mũi tên đi từ vùng nào tới vùng nào: biển, đất liền, mây trên biển, mây trên đất liền; số trong
// vòng tròn đặt cạnh mũi tên nào). GDCD: số ngày đọc xong cuốn sách. Câu trả lời bằng số và câu điền có đáp án là số nào trong hai kho
// cũng phải có kiểm tra ở đây; câu có hình nào cũng phải được đọc lại hình (docBieuDo, docVongTuanHoan).
// Cuối cùng kiểm tra mức độ và ma trận: mọi câu có lv; ma trận 10 Biết, 8 Hiểu, 7 Vận dụng, chủ đề theo thứ tự bài như hai đề; cả
// hai đề chia đúng theo ma trận (nên ô nào cũng có gấp đôi số câu ô đó rút); mỗi kho có ít nhất 3 câu đúng/sai 4 ý, không có câu
// tự luận; rút thử nhiều lần ra đúng ma trận, không ghi chú, gặp đủ câu của kho; câu riêng chỉ ở ô có rút câu; học sinh đã làm hết
// một đề cố định thì đề ngẫu nhiên không rút lại câu của đề đó; chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có
// sẵn của môn (gộp mọi kì của khối 6, câu trùng tính một lần theo Quiz.key; đề “Ôn chủ đề” rút 10 câu); đề bài của câu riêng không
// có chuỗi 6 từ (bỏ dấu) trùng đề bài câu khác của kho.
// Kho GDCD (Phiên RS6-2), kho Lịch sử và Địa lí (Phiên RS6-3), rà soát đợt 2: thêm luật chung ở tests/luat-kho.js (lựa chọn, kiểu Đ/S, chữ viết,
// dò lộ đáp án trong một đề, trong một chủ đề, không trùng chuỗi 8 từ với sách và kho khác). DO_LO=1, DO_KHO=1, DO_SACH=1 in thêm để xem tay.
// Chạy: node tests/lsdl-gdcd6-gk2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const ma = (m) => ({ m, de1: m + "6-gk2-de1", de2: m + "6-gk2-de2", pool: m + "6-gk2-ngau-nhien" });
const L = ma("lsdl"), G = ma("gdcd");
/* câu riêng của đề ngẫu nhiên: Phiên BS6-lsdl-a thêm để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (chủ đề|mức → số câu); chỉ ở ô có
   rút của ma trận, ô nhiều mức chia theo tỉ lệ ô */
const THEM = {
  lsdl: {
    "Các quốc gia sơ kì ở Đông Nam Á|1": 3, "Các quốc gia sơ kì ở Đông Nam Á|2": 3,
    "Các vương quốc phong kiến ở Đông Nam Á|1": 3, "Các vương quốc phong kiến ở Đông Nam Á|2": 3,
    "Giao lưu văn hóa ở Đông Nam Á|1": 3, "Giao lưu văn hóa ở Đông Nam Á|3": 3,
    "Nhà nước Văn Lang, Âu Lạc|1": 1, "Nhà nước Văn Lang, Âu Lạc|2": 2, "Nhà nước Văn Lang, Âu Lạc|3": 1,
    "Thời Bắc thuộc|1": 2, "Thời Bắc thuộc|2": 1, "Thời Bắc thuộc|3": 1,
    "Nhiệt độ không khí, mây và mưa|1": 2, "Nhiệt độ không khí, mây và mưa|2": 1, "Nhiệt độ không khí, mây và mưa|3": 1,
    "Thời tiết, khí hậu và biến đổi khí hậu|1": 1, "Thời tiết, khí hậu và biến đổi khí hậu|2": 1, "Thời tiết, khí hậu và biến đổi khí hậu|3": 2,
    "Biểu đồ nhiệt độ, lượng mưa|2": 3, "Biểu đồ nhiệt độ, lượng mưa|3": 3,
    "Thủy quyển, vòng tuần hoàn của nước|2": 8,
    "Sông, hồ, nước ngầm, băng hà|1": 3, "Sông, hồ, nước ngầm, băng hà|3": 3,
    "Biển và đại dương|1": 8,
    "Lớp đất trên Trái Đất|1": 8
  },
  gdcd: {}
};
/* số liệu của sách in năm 2026 dùng ở câu riêng (Phiên BS6-lsdl-a): Bài 14, 15 (Âu Lạc ra đời khoảng năm 208 TCN, năm 179 TCN Triệu Đà
   chiếm Âu Lạc), Bài 22 (hình tỉ lệ trung bình các thành phần trong đất: hạt khoáng 45%, không khí 25%, nước 25%, chất hữu cơ 5%) */
const SO_LIEU = { auLac: [208, 179], datKhoang: 45, datThanhPhan: [45, 25, 25, 5] };
/* Bài 12 (trang in 54) và lược đồ trang in 52: vương quốc → [nơi hình thành, tộc người lập nên]; các nước ngày nay (ngoài Việt Nam) có quốc
   gia sơ kì theo Bài 11, trang in 52 (Phiên RS6-3) */
const VUONG_QUOC = {
  "Sri Vi-giay-a": ["đảo Xu-ma-tơ-ra", "Mã Lai"], "Ka-lin-ga": ["đảo Gia-va", "In-đô-nê-xi-a"], "Chân Lạp": ["vùng trung lưu sông Mê Công", "Khơ-me"],
  "Đva-ra-va-ti": ["lưu vực sông Chao Phray-a", "Môn"], "Pa-gan": ["lưu vực sông I-ra-oa-đi", "Miến"], "Chăm-pa": ["miền Trung Việt Nam ngày nay", "Chăm"]
};
const NUOC_SO_KI = ["Thái Lan", "In-đô-nê-xi-a"];
const THU = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"];

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const nghin = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " "); // 1820 → “1 820” (số từ 1 000 viết có khoảng trắng)
const tang = (a) => [...a].sort((x, y) => x - y);
const sum = (a) => a.reduce((s, v) => s + v, 0);
const soSau = (s, mark) => { const i = s.indexOf(mark); assert.ok(i >= 0, "thiếu “" + mark + "”"); return s.slice(i + mark.length).split(".")[0].split(",").map((t) => +t.trim()); };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const daDoc = new Set(); // hình đã đọc lại bằng code

/* Biểu đồ nhiệt độ, lượng mưa: đường lưới nằm ngang (nét màu line); số ở đầu trái mỗi đường lưới (text-anchor="end") là lượng
   mưa (mm), số ở đầu phải là nhiệt độ (°C); chữ số 1–12 dưới đáy là tháng. Cột lượng mưa: hình chữ nhật tô acc-soft đứng trên
   đường đáy; nhiệt độ: chấm tròn màu bad trong vùng vẽ, nối bằng một đường gấp khúc màu bad. Trả về {mua, nhiet} theo tháng 1–12. */
const docBieuDo = (svg) => {
  daDoc.add(svg);
  const lu = tags(svg, "line").filter((l) => l.stroke === "line");
  assert.ok(lu.length >= 5 && lu.every((l) => num(l, "y1") === num(l, "y2")), "đường lưới nằm ngang");
  const x0 = Math.min(...lu.map((l) => num(l, "x1"))), x1 = Math.max(...lu.map((l) => num(l, "x2"))), ys = lu.map((l) => num(l, "y1")).sort((a, b) => a - b);
  const day = ys[ys.length - 1], dinh = ys[0], tx = texts(svg);
  // trục: số đặt ngay cạnh đầu một đường lưới (chân chữ thấp hơn đường lưới 5 đơn vị)
  const truc = (side) => tx.filter((t) => /^\d+$/.test(t.t) && (side === "trai" ? t["text-anchor"] === "end" && +t.x < x0 : +t.x > x1)).map((t) => {
    const y = ys.find((g) => close(g, +t.y - 5));
    assert.ok(y !== undefined, `số ${t.t} ở trục ${side} phải đặt ngay cạnh một đường lưới`);
    return { v: +t.t, y };
  });
  const thang = (lb) => {
    assert.equal(lb.length, ys.length, "đường lưới nào cũng có số ở hai trục");
    lb.sort((a, b) => b.y - a.y);
    assert.ok(lb[0].v === 0 && lb[0].y === day, "số 0 ở đường đáy");
    const k = (lb[0].y - lb[1].y) / (lb[1].v - lb[0].v);
    lb.forEach((l) => assert.ok(close(l.y, day - k * l.v), `số ${l.v} không đặt đúng vạch`));
    return (y) => (day - y) / k;
  };
  const muaTheoY = thang(truc("trai")), nhietTheoY = thang(truc("phai"));
  const thangX = tx.filter((t) => /^\d+$/.test(t.t) && t["text-anchor"] === "middle" && +t.y > day).map((t) => ({ m: +t.t, x: +t.x }));
  assert.deepEqual(thangX.map((t) => t.m), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "chữ số tháng 1–12 dưới đáy");
  const thangCua = (x) => { const g = thangX.filter((t) => Math.abs(t.x - x) < 1); assert.equal(g.length, 1, "cột, chấm phải đứng thẳng trên chữ số tháng"); return g[0].m; };
  const mua = Array(12).fill(null), nhiet = Array(12).fill(null);
  tags(svg, "rect").filter((r) => r.fill === "acc-soft" && num(r, "y") + num(r, "height") === day).forEach((r) => {
    const m = thangCua(num(r, "x") + num(r, "width") / 2);
    assert.equal(mua[m - 1], null, "mỗi tháng một cột"); mua[m - 1] = Math.round(muaTheoY(num(r, "y")) * 1000) / 1000;
  });
  const cham = tags(svg, "circle").filter((c) => c.fill === "bad" && num(c, "cy") >= dinh && num(c, "cy") <= day);
  cham.forEach((c) => { const m = thangCua(num(c, "cx")); assert.equal(nhiet[m - 1], null, "mỗi tháng một chấm"); nhiet[m - 1] = Math.round(nhietTheoY(num(c, "cy")) * 1000) / 1000; });
  assert.ok(mua.every((v) => v !== null) && nhiet.every((v) => v !== null), "đủ 12 cột và 12 chấm");
  const duong = tags(svg, "polyline").filter((p) => p.stroke === "bad");
  assert.equal(duong.length, 1, "một đường nhiệt độ");
  assert.deepEqual(pts(duong[0].points), cham.map((c) => [num(c, "cx"), num(c, "cy")]), "đường nhiệt độ nối đúng các chấm");
  assert.ok(texts(svg).some((t) => t.t === "Lượng mưa (mm)") && texts(svg).some((t) => t.t === "Nhiệt độ (°C)"), "chú giải ghi đơn vị");
  return { mua, nhiet };
};
const viTriLon = (a) => { const m = Math.max(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị lớn nhất chỉ ở một tháng"); return i + 1; };
const viTriNho = (a) => { const m = Math.min(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị nhỏ nhất chỉ ở một tháng"); return i + 1; };

/* Sơ đồ vòng tuần hoàn lớn của nước: biển là hình chữ nhật tô acc-soft, đất liền là đa giác tô ok-soft, mây là hình bầu dục tô
   surface; mỗi vùng có chữ tên vùng ở bên trong. Mũi tên là đường kẻ cộng tam giác tô ink (đỉnh xa điểm đầu đường kẻ nhất là mũi);
   số của mũi tên ghi trong vòng tròn nhỏ (r = 11) đặt gần mũi tên đó nhất. Trả về {số: "vùng đầu→vùng cuối"}. */
const trongDaGiac = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const docVongTuanHoan = (svg) => {
  daDoc.add(svg);
  const tx = texts(svg), [bien] = tags(svg, "rect").filter((r) => r.fill === "acc-soft"), [dat] = tags(svg, "polygon").filter((p) => p.fill === "ok-soft");
  assert.ok(bien && dat, "có biển và đất liền");
  const dl = pts(dat.points), inBien = (p) => p[0] >= num(bien, "x") && p[0] <= num(bien, "x") + num(bien, "width") && p[1] >= num(bien, "y") && p[1] <= num(bien, "y") + num(bien, "height");
  const may = tags(svg, "ellipse").filter((e) => e.fill === "surface"), inMay = (p, e) => ((p[0] - num(e, "cx")) / num(e, "rx")) ** 2 + ((p[1] - num(e, "cy")) / num(e, "ry")) ** 2 <= 1;
  assert.equal(may.length, 2, "hai đám mây");
  const chu = (t) => tx.filter((x) => x.t === t).map((x) => [+x.x, +x.y - 5]);
  assert.ok(chu("Biển").length === 1 && inBien(chu("Biển")[0]) && chu("Đất liền").length === 1 && trongDaGiac(chu("Đất liền")[0], dl), "tên biển, đất liền nằm trong vùng");
  may.forEach((e) => assert.ok(chu("Mây").some((p) => inMay(p, e)), "chữ Mây nằm trong đám mây"));
  const tenMay = (e) => (num(e, "cx") <= num(bien, "x") + num(bien, "width") ? "Mây trên biển" : "Mây trên đất liền");
  assert.deepEqual(may.map(tenMay).sort(), ["Mây trên biển", "Mây trên đất liền"], "một đám mây trên biển, một đám mây trên đất liền");
  const vung = (p) => { const m = may.find((e) => inMay(p, e)); return m ? tenMay(m) : inBien(p) ? "Biển" : trongDaGiac(p, dl) ? "Đất liền" : "?"; };
  const dauMui = tags(svg, "polygon").filter((p) => p.fill === "ink");
  const muiTen = tags(svg, "line").filter((l) => !l.stroke).map((l) => {
    const a = [num(l, "x1"), num(l, "y1")], b = [num(l, "x2"), num(l, "y2")];
    const h = dauMui.filter((p) => { const v = pts(p.points); return Math.hypot((v[1][0] + v[2][0]) / 2 - b[0], (v[1][1] + v[2][1]) / 2 - b[1]) < 0.2; });
    assert.equal(h.length, 1, "mỗi đường kẻ một đầu mũi tên ở cuối");
    const mui = pts(h[0].points).reduce((m, p) => (Math.hypot(p[0] - a[0], p[1] - a[1]) > Math.hypot(m[0] - a[0], m[1] - a[1]) ? p : m));
    return { a, mui, tu: vung(a), den: vung(mui) };
  });
  assert.equal(muiTen.length, 4, "bốn mũi tên");
  const out = {};
  tags(svg, "circle").filter((c) => c.fill === "surface" && num(c, "r") === 11).forEach((c) => {
    const p = [num(c, "cx"), num(c, "cy")], t = tx.filter((x) => /^\d$/.test(x.t) && close(+x.x, p[0]) && close(+x.y, p[1] + 5));
    assert.equal(t.length, 1, "mỗi vòng tròn ghi một số");
    const d = muiTen.map((m) => segDist(p, m.a, m.mui)).sort((x, y) => x - y), m = muiTen.find((x) => close(segDist(p, x.a, x.mui), d[0]));
    assert.ok(d[0] < 25 && d[1] - d[0] > 10, "số " + t[0].t + " phải đặt gần đúng một mũi tên");
    out[t[0].t] = m.tu + "→" + m.den;
  });
  assert.deepEqual(Object.keys(out).sort(), ["1", "2", "3", "4"], "bốn số 1–4");
  return out;
};
// bốn quá trình của vòng tuần hoàn lớn: lựa chọn trong câu hỏi và chữ trong lời giải ("số k là …")
const QUA_TRINH = {
  "Biển→Mây trên biển": { o: "Nước biển bốc hơi, bay lên cao ngưng tụ thành mây", x: "là nước biển bốc hơi" },
  "Mây trên biển→Mây trên đất liền": { o: "Gió đưa mây từ biển vào đất liền", x: "là gió đưa mây vào đất liền" },
  "Mây trên đất liền→Đất liền": { o: "Mây gặp lạnh, mưa rơi xuống đất liền", x: "mây gặp lạnh, gây mưa" },
  "Đất liền→Biển": { o: "Nước theo sông, suối, dòng chảy ngầm đổ ra biển", x: "là nước theo sông, suối, dòng chảy ngầm trở về biển" }
};

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans[0], ans hoặc o[0]); more(q): kiểm tra thêm. */
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Khoảng năm 208 TCN, Thục Phán lập ra nhà nước Âu Lạc. Tính đến năm 2026", right: (q) => { assert.equal(q.unit, "năm"); return 208 + 2026; }, more: (q) => assert.ok(q.x.includes("208 + 2026 = 2 234")) }, // từ năm TCN đến năm CN: cộng hai số năm
  { id: L.de1, has: "kéo dài từ năm 179 TCN đến năm 938", right: (q) => { assert.equal(q.unit, "năm"); return 179 + 938; }, more: (q) => assert.ok(q.x.includes("179 + 938 = 1 117") && q.x.includes("hơn một nghìn năm")) },
  { id: L.de1, has: "Vương quốc Sri Vi-giay-a, hình thành vào khoảng thế kỉ VII, nằm trên đảo nào", right: () => VUONG_QUOC["Sri Vi-giay-a"][0].replace("đảo", "Đảo") },
  { id: L.de1, has: "đặt nhiệt kế trong một chiếc lều gỗ sơn màu ___", right: () => "trắng" }, // theo sách (tr. 146), không phải phép tính
  { id: L.de1, has: "Một trạm khí tượng đo nhiệt độ không khí trong ngày", right: (q) => {
    const m = [...q.q.matchAll(/lúc (\d+) giờ là (\d+) °C/g)];
    assert.deepEqual(m.map((x) => +x[1]), [1, 7, 13, 19], "đo lúc 1, 7, 13, 19 giờ như các trạm khí tượng ở Việt Nam");
    const t = m.map((x) => +x[2]); assert.equal(q.unit, "°C"); assert.ok(q.x.includes(`(${t.join(" + ")}) : 4 = ${sum(t)} : 4`));
    return sum(t) / 4; } },
  { id: L.de1, has: "tháng có nhiệt độ cao nhất và tháng có lượng mưa lớn nhất lần lượt là", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), t = viTriLon(nhiet), r = viTriLon(mua);
    assert.ok(q.x.includes(`tháng ${t} (${Math.max(...nhiet)} °C)`) && q.x.includes(`tháng ${r} (${Math.max(...mua)} mm)`), "lời giải ghi đúng số liệu đọc trên biểu đồ");
    assert.ok(Math.max(...nhiet) - [...nhiet].sort((a, b) => b - a)[1] >= 2 && Math.max(...mua) - [...mua].sort((a, b) => b - a)[1] >= 40, "đỉnh của đường, cột cao nhất nhìn rõ");
    return `Tháng ${t} và tháng ${r}`; } },
  { id: L.de1, has: "biên độ nhiệt độ năm) ở địa điểm C", right: (q) => {
    const { nhiet } = docBieuDo(q.svg), hi = Math.max(...nhiet), lo = Math.min(...nhiet), t = viTriLon(nhiet), c = viTriNho(nhiet);
    assert.ok(hi % 5 === 0 && lo % 5 === 0, "tháng nóng nhất, lạnh nhất nằm đúng trên đường lưới (đọc được chính xác)");
    assert.ok(q.tol === 1 && q.unit === "°C" && q.x.includes(`tháng ${t} (${hi} °C)`) && q.x.includes(`tháng ${c} (${lo} °C)`) && q.x.includes(`${hi} − ${lo} = ${hi - lo}`));
    return hi - lo; } },
  { id: L.de1, has: "Mũi tên số 3 thể hiện quá trình nào", right: (q) => {
    const so = docVongTuanHoan(q.svg);
    assert.deepEqual(Object.values(so).sort(), Object.keys(QUA_TRINH).sort(), "bốn mũi tên là bốn quá trình khác nhau");
    assert.deepEqual([...q.o].sort(), Object.values(QUA_TRINH).map((p) => p.o).sort(), "bốn lựa chọn là bốn quá trình");
    Object.entries(so).forEach(([k, v]) => assert.ok(k === "3" ? q.x.startsWith("Mũi tên số 3 đi từ đám mây trên đất liền xuống mặt đất: " + QUA_TRINH[v].x) : q.x.toLowerCase().includes(`số ${k} ${QUA_TRINH[v].x}`), "lời giải số " + k));
    return QUA_TRINH[so["3"]].o; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "Nối mỗi vương quốc với khu vực nơi vương quốc đó hình thành", right: (q) => {
    q.l.forEach((v, i) => assert.ok(q.r[i].toLowerCase().startsWith(VUONG_QUOC[v][0].toLowerCase()), "nơi hình thành của " + v));
    assert.ok(q.r.slice(q.l.length).every((r) => !q.l.some((v) => r.toLowerCase().includes(VUONG_QUOC[v][0].toLowerCase()))), "ô thừa không phải nơi của vương quốc nào"); return true; } },
  { id: L.de2, has: "Nhiệt độ trung bình các tháng (°C) ở một địa điểm", right: (q) => {
    const t = soSau(q.q, "lần lượt là:"); assert.equal(t.length, 12); assert.equal(q.unit, "°C");
    assert.ok(q.x.includes(`(${t.join(" + ")}) : 12 = ${sum(t)} : 12`)); return sum(t) / 12; } },
  { id: L.de2, has: "mùa mưa ở địa điểm B kéo dài từ tháng nào đến tháng nào", right: (q) => {
    const { mua } = docBieuDo(q.svg), mm = mua.map((v, i) => (v >= 100 ? i + 1 : 0)).filter(Boolean);
    assert.ok(mm.every((m, i) => !i || m === mm[i - 1] + 1), "các tháng mưa từ 100 mm liền nhau");
    assert.ok(mua.every((v) => Math.abs(v - 100) >= 20), "không cột nào sát vạch 100 mm (nhìn rõ cao hay thấp hơn)");
    assert.ok(q.x.includes(`từ tháng ${mm[0]} đến tháng ${mm[mm.length - 1]}`) && q.x.includes(`tháng ${viTriLon(mua)}`));
    return `Từ tháng ${mm[0]} đến tháng ${mm[mm.length - 1]}`; } },
  { id: L.de2, has: "Lượng mưa trung bình các tháng (mm) của địa điểm D", right: (q) => {
    const r = soSau(q.q, "lần lượt là:"); assert.equal(r.length, 12); assert.equal(q.unit, "mm");
    assert.ok(q.x.includes(`${r.join(" + ")} = 1 664`)); return sum(r); } },
  // Lịch sử và Địa lí: câu riêng của đề ngẫu nhiên (Phiên BS6-lsdl-a)
  { id: L.pool, has: "Nước Âu Lạc ra đời khoảng năm 208 TCN và mất vào năm 179 TCN", right: (q) => {
    const [ra, mat] = SO_LIEU.auLac, m = q.q.match(/năm (\d+) TCN và mất vào năm (\d+) TCN/);
    assert.deepEqual([+m[1], +m[2]], [ra, mat], "hai mốc đúng sách"); assert.equal(q.unit, "năm");
    assert.ok(q.x.includes(`${ra} − ${mat} = ${ra - mat}`)); return ra - mat; } }, // hai năm cùng trước Công nguyên: lấy năm lớn trừ năm nhỏ
  { id: L.pool, has: "Ngoài Việt Nam, các quốc gia sơ kì của Đông Nam Á từng xuất hiện trên đất của những nước nào dưới đây", right: () => NUOC_SO_KI.join(" và "),
    more: (q) => q.o.slice(1).forEach((o) => assert.ok(o.split(" và ").some((x) => !NUOC_SO_KI.includes(x)), "lựa chọn sai có nước không có quốc gia sơ kì: " + o)) },
  { id: L.pool, has: "Buổi đầu, nước Chân Lạp do người Khơ-me dựng lên nằm ở đâu", right: () => "Ở " + VUONG_QUOC["Chân Lạp"][0] },
  { id: L.pool, has: "Vương quốc Đva-ra-va-ti ở Đông Nam Á (thế kỉ VII – X) là vương quốc của tộc người nào", right: () => "Người " + VUONG_QUOC["Đva-ra-va-ti"][1] },
  { id: L.pool, has: "Vương quốc Ka-lin-ga của người In-đô-nê-xi-a hình thành trên đảo nào", right: () => VUONG_QUOC["Ka-lin-ga"][0].replace("đảo", "Đảo") },
  { id: L.pool, has: "tính trong 5 năm thì trung bình mỗi năm mưa", right: (q) => {
    const r = [...q.q.matchAll(/(\d{1,3}(?: \d{3})*) mm/g)].map((x) => +x[1].replace(/ /g, "")), [tb, ...bon] = r, s = sum(bon), nam5 = tb * 5 - s;
    assert.equal(r.length, 5); assert.equal(q.unit, "mm"); assert.equal((s + nam5) / 5, tb, "trung bình của 5 năm đúng số trong đề");
    assert.ok(nam5 !== tb && bon.every((v) => v !== nam5) && nam5 > Math.min(...bon) && nam5 < Math.max(...bon), "lượng mưa năm thứ năm khác các số trong đề, vẫn hợp lí");
    assert.ok(q.x.includes(`${nghin(tb)} × 5 = ${nghin(tb * 5)}`) && q.x.includes(`${bon.map(nghin).join(" + ")} = ${nghin(s)}`) && q.x.includes(`${nghin(tb * 5)} − ${nghin(s)} = ${nghin(nam5)}`)); return nam5; } },
  { id: L.pool, has: "Bác Tư định gặt lúa trong một ngày", right: (q) => {
    const [, m, a1, a2, b1, b2] = /(thứ \S+) có mây, không mưa; từ (thứ \S+) đến (thứ \S+) nắng; từ (thứ \S+) đến (Chủ nhật) mưa dông/.exec(q.q), iT = (t) => { const i = THU.indexOf(t); assert.ok(i >= 0, "tên ngày: " + t); return i; };
    const troi = THU.map((t, i) => (i === iT(m) ? "mây" : i >= iT(a1) && i <= iT(a2) ? "nắng" : i >= iT(b1) && i <= iT(b2) ? "mưa" : "?"));
    assert.ok(!troi.includes("?"), "dự báo đủ bảy ngày");
    // gặt một ngày không mưa, hôm sau phơi ba ngày liền đều nắng
    const duoc = (o) => { const [, g, c1, c2] = /^Gặt (thứ \S+), phơi từ (thứ \S+) đến (thứ \S+|Chủ nhật)$/.exec(o).map((t, i) => (i ? iT(t) : t)); assert.ok(c1 === g + 1 && c2 === c1 + 2, "phơi ba ngày liền ngay sau hôm gặt: " + o); return troi[g] !== "mưa" && [c1, c1 + 1, c2].every((i) => troi[i] === "nắng"); };
    const dung = q.o.filter(duoc); assert.equal(dung.length, 1, "chỉ một cách làm hợp với dự báo"); return dung[0]; } },
  { id: L.pool, has: "Mùa lũ của sông D thường vào khoảng nào", right: (q) => {
    const m = [...q.q.matchAll(/các tháng (\d+) – (\d+) mỗi tháng (?:mưa )?(\d+) – (\d+) mm/g)].map((x) => x.slice(1).map(Number)).sort((x, y) => y[2] - x[2]);
    assert.deepEqual(m.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i)).sort((x, y) => x - y), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "đủ 12 tháng, không trùng");
    assert.ok(q.q.includes("lấy nước chủ yếu từ mưa") && m[0][2] > 3 * m[1][3], "ba nhóm tháng chênh nhau rõ"); return `Từ tháng ${m[0][0]} đến tháng ${m[0][1]}`; } },
  { id: L.pool, has: "Ở địa điểm E (biểu đồ dưới đây), tháng lạnh nhất và tháng mưa ít nhất", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), t = viTriNho(nhiet), r = viTriNho(mua);
    assert.ok(tang(nhiet)[1] - tang(nhiet)[0] >= 2 && tang(mua)[1] - tang(mua)[0] >= 20, "điểm thấp nhất của đường, cột thấp nhất nhìn rõ");
    assert.ok(q.x.includes(`tháng ${t} (${Math.min(...nhiet)} °C)`) && q.x.includes(`tháng ${r} (${Math.min(...mua)} mm)`), "lời giải ghi đúng số liệu đọc trên biểu đồ");
    return `Tháng ${t} và tháng ${r}`; } },
  { id: L.pool, has: "Ở địa điểm G (biểu đồ dưới đây), tháng nóng nhất cũng chính là tháng mưa ít nhất", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), t = viTriLon(nhiet), r = viTriNho(mua);
    assert.ok(tang(nhiet)[11] - tang(nhiet)[10] >= 2 && tang(mua)[1] - tang(mua)[0] >= 20, "đỉnh của đường, cột thấp nhất nhìn rõ");
    assert.ok(q.x.includes(`tháng ${t} (${Math.max(...nhiet)} °C)`) && q.x.includes(`tháng ${r} (${Math.min(...mua)} mm)`), "lời giải ghi đúng số liệu đọc trên biểu đồ");
    return t === r; } },
  { id: L.pool, has: "Ở địa điểm H (biểu đồ dưới đây), tháng mưa nhiều nhất có nhiệt độ", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), r = viTriLon(mua), t = nhiet[r - 1];
    assert.ok(tang(mua)[11] - tang(mua)[10] >= 40, "cột cao nhất nhìn rõ"); assert.equal(t % 5, 0, "chấm của tháng mưa nhiều nhất nằm đúng trên đường lưới");
    assert.ok(q.tol === 1 && q.unit === "°C" && q.x.includes(`cao nhất ở tháng ${r};`) && q.x.includes(`tháng ${r} nằm đúng trên vạch ${t} °C`)); return t; } },
  { id: L.pool, has: "Ở địa điểm K (biểu đồ dưới đây), lượng mưa của tháng mưa nhiều nhất hơn", right: (q) => {
    const { mua } = docBieuDo(q.svg), hi = Math.max(...mua), lo = Math.min(...mua);
    assert.ok(hi % 50 === 0 && lo % 50 === 0, "cột cao nhất, thấp nhất đúng trên đường lưới (đọc được chính xác)");
    assert.ok(tang(mua)[11] - tang(mua)[10] >= 40 && tang(mua)[1] - tang(mua)[0] >= 40, "cột cao nhất, thấp nhất nhìn rõ");
    assert.ok(q.tol === 10 && q.unit === "mm" && q.x.includes(`tháng ${viTriLon(mua)} (${hi} mm)`) && q.x.includes(`tháng ${viTriNho(mua)} (${lo} mm)`) && q.x.includes(`${hi} − ${lo} = ${hi - lo}`));
    return hi - lo; } },
  { id: L.pool, has: "Dựa vào biểu đồ, địa điểm L thuộc đới khí hậu nào", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), hi = Math.max(...nhiet), tb = sum(nhiet) / 12;
    // Bài 17: đới nóng có nhiệt độ trung bình năm từ 20 °C; ôn đới dưới 20 °C, tháng nóng nhất từ 10 °C; hàn đới tháng nào cũng dưới 10 °C
    const doi = nhiet.every((t) => t < 10) ? "Hàn đới" : tb >= 20 ? "Nhiệt đới" : hi >= 10 ? "Ôn đới" : "?";
    // lí do ghi sau “vì” của từng lựa chọn: đúng với biểu đồ chỉ ở đáp án đúng
    const ly = (o) => {
      let m;
      if ((m = /tháng nào cũng có nhiệt độ trên (\d+) °C$/.exec(o))) return nhiet.every((t) => t > +m[1]);
      if ((m = /tháng nào cũng có nhiệt độ dưới (\d+) °C$/.exec(o))) return nhiet.every((t) => t < +m[1]);
      if ((m = /tháng nào cũng có lượng mưa trên (\d+) mm$/.exec(o))) return mua.every((v) => v > +m[1]);
      if ((m = /nhiều tháng dưới (\d+) °C, tháng ấm nhất trên (\d+) °C$/.exec(o))) return nhiet.filter((t) => t < +m[1]).length > 6 && hi > +m[2];
      return assert.fail("không đọc được lí do: " + o);
    };
    q.o.forEach((o, i) => assert.equal(ly(o), i === 0, "lí do của lựa chọn: " + o));
    assert.ok(q.x.includes(`(tháng ${viTriLon(nhiet)}) khoảng ${hi} °C`) && mua.every((v) => v < 100) && q.x.includes("thấp hơn vạch 100 mm"), "lời giải ghi đúng số liệu");
    assert.ok(tb < 20 && q.x.includes(`nhiệt độ trung bình năm dưới 20 °C (khoảng ${Math.round(tb)} °C)`), "lời giải ghi đúng nhiệt độ trung bình năm");
    return q.o.find((o) => o.startsWith(doi + ", vì")); } },
  { id: L.pool, has: "Ở địa điểm M (biểu đồ dưới đây), tổng lượng mưa của ba tháng", right: (q) => {
    const { mua } = docBieuDo(q.svg), th = q.q.match(/ba tháng (\d+), (\d+) và (\d+)/).slice(1).map(Number), v = th.map((m) => mua[m - 1]);
    assert.ok(v.every((x) => x % 50 === 0), "cột của ba tháng đúng trên đường lưới (đọc được chính xác)");
    th.forEach((m, i) => assert.ok(q.x.includes(`tháng ${m} khoảng ${v[i]} mm`), "lời giải đọc đúng cột tháng " + m));
    assert.ok(q.tol === 10 && q.unit === "mm" && q.x.includes(`${v.join(" + ")} = ${sum(v)}`)); return sum(v); } },
  { id: L.pool, has: "Trong đất, hạt khoáng chiếm tỉ lệ trung bình khoảng bao nhiêu phần trăm", right: (q) => {
    assert.equal(sum(SO_LIEU.datThanhPhan), 100); assert.equal(q.unit, "%"); assert.ok(q.x.includes(`khoảng ${SO_LIEU.datKhoang}%`));
    return SO_LIEU.datKhoang; } }, // số liệu của sách, không phải phép tính
  // GDCD: Đề 2
  { id: G.de2, has: "Mỗi ngày Duy bớt 20 phút xem điện thoại", right: (q) => {
    const [bot, trang, sach] = [/bớt (\d+) phút/, /mỗi trang đọc hết (\d+) phút/, /dày (\d+) trang/].map((re) => +re.exec(q.q)[1]);
    assert.ok(bot % trang === 0 && sach % (bot / trang) === 0 && q.unit === "ngày" && q.x.includes(`${bot} : ${trang} = ${bot / trang} (trang)`), "số phút, số trang chia hết, lời giải ghi số trang mỗi ngày");
    return sach / (bot / trang); } }
];

const KHO = {}; // mã pool → câu trong kho (câu của hai đề, mỗi câu ghi src)
[L, G].forEach((s) => {
  const p = bank(s.pool), d1 = bank(s.de1), d2 = bank(s.de2);
  assert.ok(p && d1 && d2, "thiếu đề của " + s.pool);
  assert.deepEqual(p.pool.from, [s.de1, s.de2], s.pool + ": from là Đề 1 và Đề 2");
  assert.ok(d1.minutes === d2.minutes && d2.minutes === p.minutes, s.pool + ": cùng số phút");
  assert.equal(d1.questions.length, 25); assert.equal(d2.questions.length, 25);
  KHO[s.pool] = p.questions;
  const rieng = p.questions.filter((q) => q.src === s.pool), dem = {};
  rieng.forEach((q) => { const k = q.topic + "|" + q.lv; dem[k] = (dem[k] || 0) + 1; });
  assert.deepEqual(dem, THEM[s.m], s.pool + ": câu riêng đúng chủ đề, mức ghi ở THEM");
  assert.equal(p.questions.length, 50 + rieng.length, s.pool + ": kho = 50 câu của hai đề cố định + câu riêng");
});
const kho = Object.values(KHO).flat();
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf" ? q.a : q.type === "match" ? true : q.o[0]; // nối cột: right tự kiểm tra từng cặp
  assert.ok(typeof want === "number" ? typeof got === "number" && close(got, want) : got === want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  if (c.more) c.more(q);
  checked.add(q); n++;
});
// câu trả lời bằng số, câu điền có đáp án là số và câu có hình nào cũng phải được tính lại ở trên
kho.filter((q) => q.type === "num" || q.svg || (q.type === "fill" && /^[\d\s,.−-]+$/.test(q.ans[0]))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));

/* ---------- mức độ và ma trận ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
[L, G].forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = KHO[s.pool], d1 = bank(s.de1).questions, d2 = bank(s.de2).questions;
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], s.pool + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  [d1, d2].forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
  });
  assert.ok(K.filter((q) => q.type === "tf4").length >= 3 && !K.some((q) => q.type === "essay"), s.pool + ": ít nhất 3 câu đúng/sai 4 ý, không có câu tự luận");
  const seen = new Set();
  for (let k = 0; k < 300; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, 25);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, K.length, s.pool + ": 300 lần rút thử phải gặp đủ câu của kho");
  // câu riêng nằm ở ô có rút câu
  K.filter((q) => q.src === s.pool).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, s.pool + ": câu riêng ở ô không rút: " + q.q.slice(0, 50)));
  // học sinh đã làm hết một đề cố định (đúng cả): không rút lại câu của đề đó (rút câu của đề kia và câu riêng)
  [[s.de1, s.de2], [s.de2, s.de1]].forEach(([lam, con]) => {
    const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null); // lịch sử câu như PoolHist
    let coCon = 0; // đề kia vẫn được rút: trong 60 lần có ít nhất một lần gặp câu của đề kia (một lần rút thì có thể toàn câu riêng: L77)
    for (let k = 0; k < 60; k++) {
      const d = Quiz.draw(p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, 25);
      assert.ok(d.questions.every((q) => q.src !== lam), `${s.pool}: đã làm hết ${lam} thì không rút lại câu của đề đó`);
      if (d.questions.some((q) => q.src === con)) coCon++;
    }
    assert.ok(coCon > 0, `${s.pool}: đã làm hết ${lam}, 60 lần rút không lần nào có câu của ${con}`);
  });
  // chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có sẵn của môn (gộp mọi kì của khối 6; đề “Ôn chủ đề” rút 10 câu)
  const cauMon = new Map();
  BANKS.filter((b) => b.grade === 6 && b.subject === p.subject).forEach((b) => (b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions)
    .filter((q) => q.type !== "essay").forEach((q) => cauMon.set(Quiz.key(q), q)));
  Object.keys(M).forEach((t) => { const c = [...cauMon.values()].filter((q) => q.topic === t).length; assert.ok(c >= 10, `${s.pool}: chủ đề “${t}” chỉ có ${c} câu chấm tự động`); });
  // đề bài của câu riêng không có chuỗi 6 từ trùng đề bài câu khác của kho (bỏ dấu, bỏ cụm hỏi chung)
  const tu6 = (q) => { const w = q.q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/moi (nhan xet|y) sau dung hay sai/g, " ").replace(/[^a-z0-9]+/g, " ").trim().split(" ");
    return new Set(w.slice(5).map((x, i) => w.slice(i, i + 6).join(" "))); };
  K.filter((q) => q.src === s.pool).forEach((a) => K.filter((b) => b !== a).forEach((b) => {
    const A = tu6(a), chung = [...tu6(b)].filter((c) => A.has(c));
    assert.equal(chung.length, 0, `${s.pool}: đề bài câu riêng trùng chuỗi 6 từ “${chung[0]}” với câu khác của kho: ${a.q.slice(0, 50)}`);
  }));
});
/* ---------- luật chung của các kho viết trước khi có những luật này (kho GDCD: Phiên RS6-2; kho Lịch sử và Địa lí: Phiên RS6-3; các bước ở đầu
   tests/luat-kho.js) ---------- */
{
  const KL = require("./luat-kho.js");
  KL.soatKho(KL.moKho(BANKS, "lsdl6-gk2"), {
    // cách nói chung và tên nước In-đô-nê-xi-a (có ở lựa chọn của nhiều câu)
    cumChung: ["của người Việt", "trong khu vực", "đến tháng 12", "có nước ở", "in đô nê", "đô nê xi", "nê xi a"],
    // tên riêng nhiều chữ tính là một từ; lời dặn, cách gọi biểu đồ chung của môn Địa lí
    gop: ["Chao Phray-a", "I-ra-oa-đi", "In-đô-nê-xi-a", "Phi-líp-pin", "Mi-an-ma", "Boóc-nê-ô", "Xu-ma-tơ-ra", "Sri Vi-giay-a", "Đva-ra-va-ti"],
    boQua: ["Mỗi nhận xét sau đúng hay sai", "Biểu đồ nhiệt độ và lượng mưa của địa điểm", "nhiệt độ trung bình năm của địa điểm"],
    // đã xem (Phiên RS6-3): câu kia không nói đáp án
    daXem: [
      "de1#3 → de1#7: thế kỉ vii", "de1#4 → de1#7: thế kỉ vii", // thế kỉ VII sau Công nguyên; de1#7 hỏi thế kỉ VII TCN, có cả hai ở lựa chọn
      "de1#5 → de1#2: từ ấn độ", // nơi tôn giáo truyền tới, không nói đường biển của thuyền buôn
      // cả bài nói về ảnh hưởng của văn hoá Ấn Độ; nn#16 hỏi tín ngưỡng Thần – Vua, đề bài dẫn vua Ai Cập
      "de1#5 → nn#16: ấn độ", "de1#6 → nn#16: ấn độ", "de2#5 → nn#16: ấn độ", "de2#6 → nn#16: ấn độ", "nn#13 → nn#16: ấn độ", "nn#15 → nn#16: ấn độ",
      "nn#13 → nn#15: chữ hán", "nn#49 → de1#22: phụ lưu", "de1#22 → nn#49: lưu vực", // là lựa chọn sai của câu kia
      "nn#9 → de1#3: đảo xu ma", "nn#9 → de1#3: xu ma tơ", "nn#9 → de1#3: ma tơ ra", // đảo Xu-ma-tơ-ra là lựa chọn sai của câu về Ka-lin-ga
      "nn#51 → nn#49: lưu vực", "nn#5 → de1#1: phù nam", // chỉ nhắc tên
      "de1#3 → nn#9: đảo gia va", // đảo Gia-va là lựa chọn sai của câu về Sri Vi-giay-a
      "de2#14 → de1#13: trắng", // làn sương “mờ trắng”, không nói màu sơn của lều khí tượng
      "de1#14 → nn#27: gần xích đạo" // nơi nóng quanh năm, không nói mưa nhiều hay ít
    ]
  });
  KL.soatKho(KL.moKho(BANKS, "gdcd6-gk2"), {
    // cách nói chung của bài, có ở nhiều lựa chọn; đáp án khác nhau ở phần sau
    cumChung: ["biết tiết kiệm", "chưa biết tiết", "chưa đúng vì", "có người lớn", "gặp nguy hiểm", "có thể gặp", "keo kiệt bủn", "kiệt bủn xỉn", "sinh ra ở", "ở nước ngoài"],
    boQua: ["Tổng đài quốc gia bảo vệ trẻ em"],
    // đã xem (Phiên RS6-2): chỉ chung cách nói, câu kia không nói đáp án
    daXem: ["de1#14 → de2#17: nào cũng mua", "de1#24 → de2#25: khai sinh cho"]
  });
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu (" + kho.filter((q) => q.src === L.pool).length + " câu riêng Lịch sử và Địa lí), 2 ma trận 10 – 8 – 7.");
console.log("MATH OK");
