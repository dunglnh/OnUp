// Tính lại đáp án ngân hàng Toán 4 giữa kì II (data/banks/4-toan.js): hai đề cố định toan4-gk2-de1, toan4-gk2-de2 (Phiên 14)
// và các câu riêng của đề ngẫu nhiên toan4-gk2-ngau-nhien (Phiên N7; Phiên BS4-toan-tv thêm 20 câu). Mỗi câu: kiểm tra đề có đúng số liệu (has) rồi so đáp án
// với kết quả tính bằng code: trắc nghiệm o[0], điền khuyết ans[0], đúng/sai a, đúng/sai 4 ý a (4 ý), trả lời bằng số ans, nối cột
// r[i] của từng ô l[i], sắp xếp thứ tự o; tự luận: các số trong thang chấm và đáp án gợi ý. Câu có hình đọc lại hình: biểu đồ cột
// (chiều cao cột theo trục số, số ghi ở đỉnh cột, tên cột), hình chữ nhật chia phần tô màu (số phần, số phần tô màu), bảng kiểm đếm (nhóm 5 vạch).
// Cuối cùng kiểm tra mức độ và ma trận: mọi câu có lv; ô (chủ đề, mức) nào cũng có ít nhất gấp đôi số câu ô đó rút và ngoài mỗi
// đề cố định vẫn đủ số câu ô rút; câu tự luận chỉ ở ô Vận dụng rút 1 câu; rút thử nhiều lần ra đúng 10 Biết, 8 Hiểu, 7 Vận dụng,
// đúng ma trận, nhiều nhất 3 câu tự luận; đã làm hết một đề cố định thì không gặp lại câu của đề đó. Sau đó là luật chung của
// tests/luat-toan4.js (Phiên RS4-1, rà soát đợt 2 với sách in năm 2026).
// Chạy: node tests/toan4-gk2.js → in MATH OK.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const { moKho } = require("./luat-kho.js");
const { soatToan4 } = require("./luat-toan4.js");
const bank = (id) => BANKS.find((b) => b.id === id);
const POOL = "toan4-gk2-ngau-nhien";

const fmt = (n) => { assert.ok(Number.isInteger(n), "không phải số nguyên: " + n); return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
const val = (s) => +String(s).replace(/\s/g, "");
const div = (a, b) => { assert.equal(a % b, 0, a + " : " + b + " có dư"); return a / b; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const fr = (s) => s.split("/").map(Number);
const eqF = (x, y) => { const [a, b] = fr(x), [c, d] = fr(y); return a * d === b * c; };
const cmpF = (x, y) => { const [a, b] = fr(x), [c, d] = fr(y); return Math.sign(a * d - c * b); };
const reduced = (s) => { const [a, b] = fr(s); const g = gcd(a, b); return a / g + "/" + b / g; };
const isMin = (s) => { const [a, b] = fr(s); return gcd(a, b) === 1; };
const sum = (a) => a.reduce((s, v) => s + v, 0);
const roundTo = (n, p) => Math.round(n / p) * p;
// "47 × 20", "47 + 20" → giá trị
const calc = (e) => { const m = /^(\d+) ([×+]) (\d+)$/.exec(e); return m[2] === "×" ? +m[1] * +m[3] : +m[1] + +m[3]; };
// giá trị biểu thức viết như trong đề ("(4 × 9) × 5", "7 × 12 + 7 × 8", "80 000 : 100")
const ev = (e) => {
  const s = String(e).replace(/(\d) (?=\d{3}\b)/g, "$1").replace(/×/g, "*").replace(/:/g, "/").replace(/−/g, "-");
  assert.ok(/^[\d\s+\-*/().]+$/.test(s), "biểu thức lạ: " + e);
  return Function("return " + s)();
};
const argBy = (d, better) => d.reduce((x, y) => (better(y[1], x[1]) ? y : x))[0];
const SO = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, bảy: 7, tám: 8, chín: 9, mười: 10 };
const docPS = (s) => { const m = /^(\S+) phần (\S+)$/.exec(s.toLowerCase()); return SO[m[1]] + "/" + SO[m[2]]; };

/* ---------- đọc hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp("<" + name + " [^>]*>", "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { x: +a.x, y: +a.y, t: m[2] }; });
// biểu đồ cột: trục dọc là các số ở bên trái, mỗi cột một rect tô acc-soft, số ở đỉnh cột và tên cột ở dưới → [[tên, giá trị], …]
const bieuDo = (svg) => {
  const T = texts(svg), bars = tags(svg, "rect").filter((r) => r.fill === "acc-soft").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height }));
  const truc = T.filter((t) => /^\d+$/.test(t.t) && t.x < 50).map((t) => ({ v: +t.t, y: t.y - 5 })).sort((a, b) => a.v - b.v);
  assert.ok(truc.length >= 3 && truc[0].v === 0, "trục số bắt đầu từ 0, có ít nhất 3 vạch");
  const base = truc[0].y, per = (base - truc[truc.length - 1].y) / truc[truc.length - 1].v;
  truc.forEach((t) => assert.ok(Math.abs(base - t.v * per - t.y) < 0.6, "vạch " + t.v + " không cách đều"));
  assert.ok(bars.length >= 3, "ít nhất 3 cột");
  return bars.sort((a, b) => a.x - b.x).map((r) => {
    assert.ok(Math.abs(r.y + r.h - base) < 0.6, "cột phải đứng trên trục ngang");
    const cx = r.x + r.w / 2, v = r.h / per;
    assert.ok(Math.abs(v - Math.round(v)) < 0.02, "chiều cao cột không đúng vạch: " + v);
    const dinh = T.filter((t) => /^\d+$/.test(t.t) && Math.abs(t.x - cx) < 1 && t.y < r.y);
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.equal(+dinh[0].t, Math.round(v), "số ở đỉnh cột khác chiều cao cột");
    const ten = T.filter((t) => Math.abs(t.x - cx) < 1 && t.y > base);
    assert.equal(ten.length, 1, "mỗi cột một tên"); assert.ok(r.w >= 30 && r.h >= 20, "cột quá nhỏ");
    return [ten[0].t, Math.round(v)];
  });
};
// hình chữ nhật chia phần tô màu: mỗi hàng rect là một hình → [{n, k}] (n phần bằng nhau, k phần tô), từ trên xuống; phần tô dùng
// fill="acc" fill-opacity="0.6" (L51, Phiên 9y: acc-soft chỉ tương phản 1,2:1 với phần không tô)
const toL51 = (r) => r.fill === "acc" && r["fill-opacity"] === "0.6";
const toMau = (svg) => {
  const R = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill, to: toL51(r) }));
  const rows = [...new Set(R.map((r) => r.y))].sort((a, b) => a - b).map((y) => R.filter((r) => r.y === y).sort((a, b) => a.x - b.x));
  const out = rows.map((rs) => {
    assert.ok(rs.length >= 2, "hình cần ít nhất 2 phần");
    rs.forEach((r, i) => { assert.ok(r.w === rs[0].w && r.h === rs[0].h, "các phần phải bằng nhau"); assert.ok(r.to || r.fill === "none", "phần tô màu dùng fill=\"acc\" fill-opacity=\"0.6\" (L51)"); if (i) assert.equal(r.x, rs[i - 1].x + rs[0].w, "các phần phải liền nhau"); });
    return { n: rs.length, k: rs.filter((r) => r.to).length, w: rs.length * rs[0].w, x: rs[0].x };
  });
  out.forEach((s) => assert.ok(s.w === out[0].w && s.x === out[0].x, "các hình chữ nhật phải bằng nhau và thẳng hàng"));
  return out;
};
const ss = (k) => (k > 0 ? ">" : k < 0 ? "<" : "=");
// bảng kiểm đếm: mỗi hàng một ô tên (rect trái) và một ô vạch (rect phải); vạch đứng cách đều 9 thành từng nhóm, nhóm đủ 5 lần là 4 vạch đứng và một
// vạch chéo cắt cả 4 vạch, chỉ nhóm cuối được thiếu → { tên hàng: số lần }
const kiemDem = (svg) => {
  const O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })), V = tags(svg, "line").map((l) => [+l.x1, +l.y1, +l.x2, +l.y2]);
  const trong = (o, x, y) => x > o.x && x < o.x + o.w && y > o.y && y < o.y + o.h, hang = [...new Set(O.map((o) => o.y))].sort((a, b) => a - b).map((y) => O.filter((o) => o.y === y).sort((a, b) => a.x - b.x));
  let n = 0;
  const kq = Object.fromEntries(hang.map((h) => {
    assert.ok(h.length === 2 && h[1].x === h[0].x + h[0].w, "mỗi hàng một ô tên, một ô vạch liền nhau");
    const ten = texts(svg).filter((t) => trong(h[0], t.x, t.y)), v = V.filter((l) => trong(h[1], l[0], l[1]) && trong(h[1], l[2], l[3])); n += v.length; assert.equal(ten.length, 1, "mỗi hàng một tên");
    const dung = v.filter((l) => l[0] === l[2]).map((l) => l[0]).sort((a, b) => a - b), cheo = v.filter((l) => l[0] !== l[2]), nhom = [];
    dung.forEach((x, i) => (i && x - dung[i - 1] === 9 ? nhom[nhom.length - 1].push(x) : nhom.push([x])));
    const so = nhom.map((g, i) => {
      if (i) assert.ok(g[0] - nhom[i - 1][nhom[i - 1].length - 1] >= 18, "các nhóm vạch phải cách nhau rõ");
      const c = cheo.filter((l) => Math.min(l[0], l[2]) < g[0] && Math.max(l[0], l[2]) > g[g.length - 1] && Math.max(l[0], l[2]) - Math.min(l[0], l[2]) < 45); assert.ok(c.length <= 1 && g.length <= 4 && (c.length === 0 || g.length === 4), "nhóm vạch lạ");
      assert.ok(c.length === 1 || i === nhom.length - 1, "chỉ nhóm cuối được thiếu"); return g.length + c.length;
    });
    assert.equal(sum(so), v.length, "mỗi vạch thuộc đúng một nhóm"); return [ten[0].t, sum(so)];
  }));
  assert.equal(n, V.length, "vạch nào cũng nằm trọn trong ô"); return kq;
};

const chartOf = (q, want) => { const d = bieuDo(q.svg); assert.deepEqual(d.map((c) => c[0]), want, "tên cột"); return d; };
const LOP = ["4A", "4B", "4C", "4D"], THU = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm"], THANG = ["Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9"], giaTri = (q) => bieuDo(q.svg).map((c) => c[1]);
// đúng một lựa chọn thoả điều kiện
const motO = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "cần đúng một lựa chọn đúng: " + q.q); return m[0]; };
// hai phân số quy đồng về mẫu số chung m
const quyDong = (x, y, m) => [x, y].map((f) => { const [a, b] = fr(f); return a * div(m, b) + "/" + m; }).join(" và ");

// right(q): đáp án đúng tính bằng code; more(q): kiểm tra thêm (nhiễu, bước giải); essay(q): kiểm tra thang chấm.
const de1 = [
  { has: "21 436 × 4", right: () => fmt(21436 * 4) },
  { has: "57 168 : 6", right: () => fmt(div(57168, 6)) },
  { has: "4 975 : 8", right: () => String(4975 % 8), more: (q) => { assert.equal(621 * 8 + 7, 4975); q.o.forEach((o) => assert.ok(+o < 8)); } },
  { has: "25 × 17 × 4", right: () => fmt(25 * 17 * 4), more: () => assert.equal(25 * 4 * 17, 100 * 17) },
  { has: "8 × (20 + 5) = 8 × 20 + 5", right: () => ev("8 × (20 + 5)") === ev("8 × 20 + 5"), more: () => assert.deepEqual([ev("8 × (20 + 5)"), ev("8 × 20 + 5")], [200, 165]) },
  { has: "36 × 58 + 36 × 42", right: () => fmt(36 * 58 + 36 * 42), more: () => assert.equal(36 * (58 + 42), 3600) },
  { has: "386 × 100", right: () => fmt(386 * 100) },
  { has: "450 000 : 1 000 = 450", right: () => 450000 / 1000 === 450 },
  { has: "327 × 46", right: () => fmt(327 * 46), more: () => { assert.equal(327 * 6, 1962); assert.equal(327 * 4, 1308); assert.equal(1962 + 13080, 327 * 46); } },
  { has: "8 645 : 35", right: () => fmt(div(8645, 35)), more: () => { assert.equal(86 - 2 * 35, 16); assert.equal(164 - 4 * 35, 24); assert.equal(245, 7 * 35); } },
  { has: "45 thùng hàng", right: () => Math.ceil(1000 / 45) + " chuyến", more: (q) => { assert.ok(q.q.includes("1 000 thùng")); assert.equal(Math.floor(1000 / 45), 22); assert.equal(1000 % 45, 10); } },
  { has: "49 000 đồng", right: () => "Khoảng " + fmt(roundTo(49000, 10000) * 6) + " đồng", more: (q) => { assert.ok(q.q.includes("6 hộp")); assert.equal(49000 * 6, 294000); } },
  { has: "36, 42 và 51", right: () => fmt(div(36 + 42 + 51, 3)) },
  { has: "185 cm, 192 cm và 196 cm", right: () => fmt(div(185 + 192 + 196, 3)), more: () => assert.equal(185 + 192 + 196, 573) },
  { has: "6 thùng sữa như nhau có tất cả 144 hộp. 9 thùng", right: () => fmt(div(144, 6) * 9) },
  { has: "Mua 4 quyển vở hết 36 000 đồng. Mua 7 quyển", right: () => fmt(div(36000, 4) * 7) + " đồng" },
  { has: "132 cm, 128 cm, 135 cm, 130 cm, 125 cm", right: () => fmt(Math.max(132, 128, 135, 130, 125) - Math.min(132, 128, 135, 130, 125)) },
  { has: "số cây bốn lớp đã trồng. Lớp nào trồng được nhiều cây nhất", right: (q) => "Lớp " + argBy(chartOf(q, LOP), (a, b) => a > b), more: (q) => assert.deepEqual(giaTri(q), [35, 42, 28, 40]) },
  { has: "số cây bốn lớp đã trồng. Lớp 4D trồng nhiều hơn lớp 4A", right: (q) => { const d = Object.fromEntries(chartOf(q, LOP)); return fmt(d["4D"] - d["4A"]); }, more: (q) => assert.equal(q.svg, bank("toan4-gk2-de1").questions[17].svg, "cùng hình với câu trước") },
  { has: "ghi kết quả vào bảng kiểm đếm. Mặt ngửa xuất hiện", right: (q) => fmt(kiemDem(q.svg)["Mặt ngửa"]), more: (q) => assert.deepEqual(kiemDem(q.svg), { "Mặt sấp": 8, "Mặt ngửa": 14 }) },
  { has: "thành 8 phần bằng nhau rồi cắt lấy 3 phần", right: () => "3/8", more: (q) => assert.ok(q.o.includes((8 - 3) + "/8"), "nhiễu: phần giấy còn lại") },
  { has: "phép chia 7 : 16", right: () => "7/16", more: (q) => assert.ok(q.o.includes("16/7"), "nhiễu: đổi chỗ số bị chia và số chia") },
  { has: "Rút gọn phân số 18/24", right: () => reduced("18/24"), more: (q) => q.o.slice(1).forEach((o) => assert.ok(!(eqF(o, "18/24") && isMin(o)))) },
  { has: "3/5 và 8/15 (lấy mẫu số chung là 15)", right: () => quyDong("3/5", "8/15", 15), more: (q) => assert.ok(q.o.includes("3/15 và 8/15"), "nhiễu: giữ nguyên tử số") },
  { has: "5/7 … 9/14", right: () => ss(cmpF("5/7", "9/14")), more: () => assert.equal(5 * div(14, 7), 10) }
];
const de2 = [
  { has: "13 708 × 7", right: () => fmt(13708 * 7) },
  { has: "40 236 : 4", right: () => fmt(div(40236, 4)) },
  { has: "2 345 quyển sách xếp đều vào 7 tủ", right: () => fmt(div(2345, 7)) },
  { has: "2 × 89 × 50", right: () => fmt(2 * 89 * 50) },
  { has: "47 × 12 + 47 × 8", right: (q) => { const m = q.o.filter((o) => calc(o) === 47 * 12 + 47 * 8); assert.equal(m.length, 1); return m[0]; } },
  { has: "254 × 1 000", right: () => fmt(254 * 1000) },
  { has: "có 30 chiếc ghế, gồm 17 chiếc ghế gỗ, còn lại là ghế nhựa", right: () => "17/30", more: (q) => assert.ok(q.o.includes((30 - 17) + "/30"), "nhiễu: số ghế nhựa") },
  { has: "1 245 × 32", right: () => fmt(1245 * 32), more: () => { assert.equal(1245 * 2, 2490); assert.equal(1245 * 3, 3735); assert.equal(2490 + 37350, 1245 * 32); } },
  { has: "24 cái bánh. 35 hộp", right: () => fmt(24 * 35) + " cái bánh", more: (q) => { assert.ok(q.o.includes(fmt(24 * 5 + 24 * 3) + " cái bánh")); assert.ok(q.o.includes(fmt(24 * 30) + " cái bánh")); } },
  { has: "6 732 : 18", right: () => fmt(div(6732, 18)), more: () => { assert.equal(67 - 3 * 18, 13); assert.equal(133 - 7 * 18, 7); assert.equal(72, 4 * 18); } },
  { has: "2 000 : 64", right: () => "Thương " + Math.floor(2000 / 64) + ", dư " + (2000 % 64), more: () => { assert.equal(31 * 64, 1984); assert.equal(200 - 3 * 64, 8); } },
  { has: "198, 205, 211 và 189", right: () => "Khoảng " + fmt(sum([198, 205, 211, 189].map((n) => roundTo(n, 100)))) + " học sinh", more: () => assert.equal(sum([198, 205, 211, 189]), 803) },
  { has: "25, 40, 33 và 50", right: () => fmt(div(25 + 40 + 33 + 50, 4)) },
  { has: "Trung bình cộng của hai số là 45. Một trong hai số là 38", right: () => fmt(45 * 2 - 38) },
  { has: "5 bao gạo như nhau cân nặng 225 kg. 7 bao", right: () => fmt(div(225, 5) * 7) },
  { has: "3 giờ được 132 km", right: () => fmt(div(132, 3) * 5) + " km", more: (q) => assert.ok(q.q.includes("trong 5 giờ")) },
  { has: "24, 31, 18, 27, 26", right: () => fmt(sum([24, 31, 18, 27, 26])) },
  { has: "trong bốn ngày. Ngày nào cửa hàng bán được 57 l sữa", right: (q) => { const d = chartOf(q, THU).filter((c) => c[1] === 57); assert.equal(d.length, 1); return d[0][0]; }, more: (q) => assert.deepEqual(giaTri(q), [45, 60, 38, 57]) },
  { has: "trong bốn ngày. Cả bốn ngày cửa hàng bán được", right: (q) => fmt(sum(chartOf(q, THU).map((c) => c[1]))), more: (q) => assert.equal(q.svg, bank("toan4-gk2-de2").questions[17].svg, "cùng hình với câu trước") },
  { has: "chơi như vậy 15 lần, An đoán đúng 9 lần", right: () => fmt(15 - 9) + " lần", more: (q) => assert.ok(q.o.includes(15 + 9 + " lần"), "nhiễu: cộng hai số") },
  { has: "Phân số 13/9 bé hơn 1", right: () => cmpF("13/9", "1/1") < 0 },
  { has: "3/5 = ___/25", right: () => fmt(3 * div(25, 5)) },
  { has: "không rút gọn được nữa", right: (q) => motO(q, isMin), more: (q) => q.o.slice(1).forEach((o) => assert.ok(q.x.includes(reduced(o)), "lời giải rút gọn " + o)) },
  { has: "2/7 và 5/28, lấy mẫu số chung là 28", right: () => fmt(2 * div(28, 7)) },
  { has: "Phân số bé nhất trong ba phân số 2/3; 5/9; 11/18", right: () => ["2/3", "5/9", "11/18"].reduce((x, y) => (cmpF(y, x) < 0 ? y : x)), more: () => assert.equal(quyDong("2/3", "5/9", 18), "12/18 và 10/18") }
];
// Phiên N7: câu riêng của đề ngẫu nhiên, theo thứ tự trong file
const rubricNums = (q) => q.rubric.map((r) => [...r.c.matchAll(/\d[\d ]*\d|\d/g)].map((m) => val(m[0])));
const essayOK = (q, lines, total) => { assert.equal(sum(q.rubric.map((r) => r.p)), total, "thang chấm phải đủ " + total + " điểm"); q.rubric.forEach((r) => assert.equal((r.p * 100) % 25, 0, "điểm mỗi ý chia hết cho 0,25")); assert.ok(q.x.split("\n").length >= lines, "đáp án gợi ý đủ các bước"); };
const own = [
  { has: "32 015 × 3", right: () => fmt(32015 * 3) },
  { has: "2 406 × 5", right: () => fmt(2406 * 5), more: (q) => assert.equal(new Set(q.o).size, 4) },
  { has: "Đặt tính rồi tính 1 423 × 24", right: () => [1423 * 4 === 2846, 1423 * 20 === 28460, 1423 * 24 === 1423 * 20 + 1423 * 4, 1423 * 24 === 8538], more: (q) => { assert.ok(q.o[0].includes("1 423 × 2 = 2 846") && q.o[1].includes("2 846 chục, tức là 28 460") && q.o[3].includes("8 538")); assert.deepEqual([1423 * 4, 5692 + 28460, 5692 + 2846], [5692, 1423 * 24, 8538]); } },
  { has: "25 thùng bút, mỗi thùng có 136 chiếc", right: () => 136 * 25 - 1850, more: (q) => assert.ok(q.q.includes("1 850 chiếc")) },
  { has: "850 000 đồng. Trường mua 24 bộ", right: () => 850000 * 24 - 15000000, more: (q) => assert.ok(q.q.includes("15 000 000 đồng")) },
  { has: "dài 108 m, rộng 36 m trồng khoai. Mỗi mét vuông thu hoạch được 2 kg", right: () => fmt(108 * 36 * 2) + " kg", more: (q) => assert.deepEqual([...q.o].slice(1), [fmt(108 * 36), fmt((108 + 36) * 2 * 2), fmt((108 + 36) * 2)].map((x) => x + " kg"), "nhiễu: diện tích; chu vi nhân 2; chu vi") },
  { has: "7 236 : 9", right: () => String(div(7236, 9)) },
  { has: "3 876 : 51", right: () => String(div(3876, 51)), more: () => { assert.equal(387 - 7 * 51, 30); assert.equal(306, 6 * 51); } },
  { has: "9 450 : 25", right: () => [String(9450 / 25).length === 2, 9450 % 25 === 0, 9450 / 25 < 9450 / 50, 9450 / 25 > 300], more: () => { assert.equal(94 - 3 * 25, 19); assert.equal(195 - 7 * 25, 20); assert.equal(200, 8 * 25); assert.deepEqual([9450 / 25, 9450 / 50], [378, 189]); } },
  { has: "1 000 : 62", right: () => String(1000 % 62), more: (q) => { q.o.forEach((o) => assert.ok(+o < 62)); assert.deepEqual([Math.floor(1000 / 62), 16 * 62, 100 % 62, 380 - 6 * 62], [16, 992, 38, 8]); } },
  { has: "2 450 chiếc cúc áo, đóng vào các túi, mỗi túi 36 chiếc", right: () => 36 - (2450 % 36), more: () => { assert.equal(Math.floor(2450 / 36), 68); assert.equal(2450 % 36, 2); } },
  { has: "1 728 chiếc cốc xếp đều vào 48 thùng", essay: (q) => { const [a, b] = rubricNums(q); assert.deepEqual(a, [1728, 48, 36]); assert.equal(div(1728, 48), 36); assert.deepEqual(b, [36, 15, 540, 1728, 48, 15, 540]); assert.equal(36 * 15, 540); assert.ok(q.q.includes("bán được 15 thùng cốc")); essayOK(q, 3, 2); assert.ok(q.x.includes("Đáp số: 540 chiếc cốc")); } },
  { has: "Nối mỗi biểu thức ở cột trái với biểu thức có giá trị bằng nó", right: (q) => q.l.map((l) => { const m = q.r.filter((r) => ev(r) === ev(l)); assert.equal(m.length, 1, "mỗi biểu thức trái bằng đúng một biểu thức phải: " + l); return m[0]; }), more: (q) => assert.ok(!q.l.some((l) => ev(l) === ev(q.r[4]))) },
  { has: "giá trị bằng 45 × 6", right: (q) => { const m = q.o.filter((o) => ev(o) === 45 * 6); assert.equal(m.length, 1); return m[0]; } },
  { has: "(3 × 5) × 20 và 3 × (5 × 20)", right: () => ev("(3 × 5) × 20") === ev("3 × (5 × 20)"), more: () => assert.equal(ev("(3 × 5) × 20"), 300) },
  { has: "125 × 9 × 8", right: () => 125 * 9 * 8, more: () => assert.equal(125 * 8, 1000) },
  { has: "36 thùng nước ngọt, buổi chiều bán được 64 thùng", right: () => (36 + 64) * 12, more: () => assert.equal(12 * 36 + 12 * 64, 12 * (36 + 64)) },
  { has: "Biết 125 × 12 = 1 500", right: () => [125 * 24 === 3000, 125 * 13 === 1500 + 13, 124 * 12 === 1499, 125 * 12 * 3 === 4500], more: () => assert.deepEqual([125 * 13, 124 * 12], [1625, 1488]) },
  { has: "Nối mỗi phép tính ở cột trái với kết quả", right: (q) => q.l.map((l) => fmt(ev(l))), more: (q) => q.r.slice(q.l.length).forEach((x) => assert.ok(!q.l.some((l) => ev(l) === val(x)), "ô thừa " + x + " trùng kết quả")) },
  { has: "50 400 : 100", right: () => fmt(div(50400, 100)) },
  { has: "Số 12 nhân với số nào thì được 12 000", right: () => fmt(div(12000, 12)) },
  { has: "3 980 kg gạo tẻ và 2 015 kg gạo nếp", right: () => "Khoảng " + fmt(roundTo(3980, 1000) + roundTo(2015, 1000)) + " kg", more: () => assert.equal(3980 + 2015, 5995) },
  { has: "Làm tròn các số rồi tính nhẩm", right: () => [41 * 19 < 1000, 298 + 503 > 900, 5020 - 1980 > 2000, 8120 / 40 > 100], more: () => { // số ước lượng cho cùng kết luận với số đúng, không rơi đúng vào mốc so sánh
    assert.deepEqual([41 * 19, 298 + 503, 5020 - 1980, 8120 / 40], [779, 801, 3040, 203]); assert.deepEqual([40 * 20 < 1000, 300 + 500 > 900, 5000 - 2000 > 2000, 8000 / 40 > 100], [true, false, true, true]); } },
  { has: "48 và 64", right: () => div(48 + 64, 2) },
  { has: "12, 15, 9 và 20", right: () => div(12 + 15 + 9 + 20, 4) + " nhãn vở", more: (q) => assert.ok(q.o.includes(sum([12, 15, 9, 20]) + " nhãn vở")) },
  { has: "Trung bình cộng của ba số là 150. Hai số đầu là 120 và 135", right: () => 150 * 3 - 120 - 135, more: () => assert.equal((120 + 135 + 195) / 3, 150) },
  { has: "3 ngày đầu mỗi ngày sửa được 45 m đường, 2 ngày sau mỗi ngày sửa được 50 m", essay: (q) => { const r = rubricNums(q); assert.deepEqual(r.slice(0, 3), [[3, 45, 3, 135], [2, 50, 2, 100], [135, 100, 5, 47]]); assert.equal(div(45 * 3 + 50 * 2, 3 + 2), 47); essayOK(q, 4, 2); assert.ok(q.x.includes("Đáp số: 47 m")); } },
  { has: "Mua 3 kg cam hết 75 000 đồng. Hỏi mua 5 kg", right: () => div(75000, 3) * 5 },
  { has: "Làm 4 chiếc vòng tay như nhau hết 52 hạt gỗ. Có 91 hạt gỗ", right: () => div(91, div(52, 4)) },
  { has: "5 ngày làm được 325 sản phẩm. Hỏi trong 8 ngày", essay: (q) => { const r = rubricNums(q); assert.deepEqual(r.slice(0, 2), [[1, 325, 5, 65], [8, 65, 8, 520]]); assert.equal(div(325, 5) * 8, 520); essayOK(q, 3, 2); assert.ok(q.x.includes("Đáp số: 520 sản phẩm")); } },
  { has: "câu lạc bộ cờ vua. Khối nào có nhiều học sinh tham gia nhất", right: (q) => argBy(chartOf(q, ["Khối 1", "Khối 2", "Khối 3", "Khối 4"]), (a, b) => a > b), more: (q) => assert.deepEqual(bieuDo(q.svg).map((c) => c[1]), [12, 18, 15, 21]) },
  { has: "câu lạc bộ cờ vua. Cả bốn khối có tất cả", right: (q) => sum(chartOf(q, ["Khối 1", "Khối 2", "Khối 3", "Khối 4"]).map((c) => c[1])), more: (q) => assert.equal(q.svg, mine[30].svg, "cùng hình với câu trước") },
  { has: "số buổi Nam đi bơi trong bốn tháng. Tháng Nam đi bơi ít buổi nhất", right: (q) => argBy(chartOf(q, THANG), (a, b) => a < b).replace("Tháng ", ""), more: (q) => assert.deepEqual(giaTri(q), [14, 18, 20, 12]) },
  { has: "số buổi Nam đi bơi trong bốn tháng. Trung bình mỗi tháng", right: (q) => div(sum(chartOf(q, THANG).map((c) => c[1])), 4), more: (q) => assert.equal(q.svg, mine[32].svg, "cùng hình với câu trước") },
  { has: "số tấm thiệp bốn tổ đã làm", right: (q) => { const d = Object.fromEntries(chartOf(q, ["Tổ 1", "Tổ 2", "Tổ 3", "Tổ 4"])), v = Object.values(d); return [d["Tổ 1"] > d["Tổ 3"], d["Tổ 2"] === Math.max(...v), d["Tổ 2"] === 2 * d["Tổ 4"], sum(v) === 150]; }, more: (q) => assert.deepEqual(giaTri(q), [35, 50, 40, 25]) },
  { has: "số bạn chọn mỗi loại quả yêu thích", right: (q) => chartOf(q, ["Xoài", "Cam", "Chuối", "Nho"]).sort((a, b) => a[1] - b[1]).map((c) => c[0]), more: (q) => assert.equal(new Set(bieuDo(q.svg).map((c) => c[1])).size, 4, "số bạn chọn phải khác nhau để sắp xếp được") },
  { has: "giấy vụn bốn lớp thu được. Mỗi ki-lô-gam giấy vụn bán được 3 000 đồng", right: (q) => { const d = Object.fromEntries(chartOf(q, ["4A", "4B", "4C", "4D"])); return fmt(d["4B"] * 3000) + " đồng"; }, more: (q) => { const d = bieuDo(q.svg); assert.ok(q.o.includes(fmt(sum(d.map((c) => c[1])) * 3000) + " đồng")); assert.deepEqual(d.map((c) => c[1]), [45, 60, 35, 40]); } },
  { has: "Trong túi chỉ có kẹo dâu và kẹo cam", right: (q) => { // mỗi sự kiện xét với từng kết quả có thể có của một lần lấy: kẹo dâu, kẹo cam
    const xay = (o, k) => { const m = /^Lan lấy được kẹo (khác vị )?(.+)$/.exec(o); return (m[2] === k) !== !!m[1]; }; return motO(q, (o) => !["dâu", "cam"].some((k) => xay(o, k))); } },
  { has: "Cả tháng có 12 ngày trời mưa", right: () => { const thang6 = new Date(2027, 6, 0).getDate(), khong = thang6 - 12; return [khong === 12, khong > 12, 12 + khong === 30, 12 < thang6 / 2]; }, more: (q) => { assert.ok(q.q.includes("Tháng Sáu có " + new Date(2027, 6, 0).getDate() + " ngày")); assert.ok(q.o[2].endsWith("cộng lại bằng 30.") && q.o[3].includes("ít hơn một nửa")); } },
  { has: "“bóng vào lưới” xuất hiện 13 lần, sự kiện “bóng không vào lưới” xuất hiện 19 lần", right: () => String(13 + 19) },
  { has: "Phân số nào chỉ phần đã tô màu trong hình", right: (q) => { const t = toMau(q.svg); assert.equal(t.length, 1); return t[0].k + "/" + t[0].n; }, more: (q) => { const [t] = toMau(q.svg); assert.deepEqual([t.n, t.k], [6, 5]); assert.ok(q.o.includes((t.n - t.k) + "/" + t.n), "nhiễu: phần chưa tô màu"); } },
  { has: "Nối mỗi cách đọc ở cột trái với phân số", right: (q) => q.l.map(docPS), more: (q) => assert.ok(!q.l.map(docPS).includes(q.r[4])) },
  { has: "Cho phân số 7/12", right: (q) => {
    const tm = /Tử số là (\d+), mẫu số là (\d+)/.exec(q.o[0]), c = /phép chia (\d+) : (\d+)/.exec(q.o[2]), d = /thành (\d+) đoạn bằng nhau rồi lấy (\d+) đoạn thì được 7\/12/.exec(q.o[3]);
    return [tm[1] + "/" + tm[2] === "7/12", q.o[1].endsWith("đọc là bảy phần mười hai."), c[1] + "/" + c[2] === "7/12", d[2] + "/" + d[1] === "7/12"]; } },
  { has: "Nhìn phần tô màu của hai hình", right: (q) => { const [a, b] = toMau(q.svg), A = a.k + "/" + a.n, B = b.k + "/" + b.n; return A + " " + ss(cmpF(A, B)) + " " + B; }, more: (q) => { const [a, b] = toMau(q.svg); assert.deepEqual([a.n, a.k, b.n, b.k], [5, 3, 10, 6]); } },
  { has: "36/45 = 4/___", right: () => String(div(45, div(36, 4))), more: () => assert.ok(eqF("36/45", "4/5")) },
  { has: "Cho phân số 4/9", right: (q) => q.o.map((o) => { const [a, b] = o.split(" = "); assert.equal(a, "4/9"); return eqF(a, b); }) },
  { has: "Rút gọn phân số 40/64", right: () => reduced("40/64"), more: () => assert.equal(gcd(40, 64), 8) },
  { has: "rút gọn phân số 32/56 được 16/28", right: (q) => motO(q, (k) => 16 % k === 0 && 28 % k === 0 && isMin(16 / k + "/" + 28 / k)), more: () => { assert.ok(eqF("32/56", "16/28") && !isMin("16/28")); assert.equal(gcd(16, 28), 4); } },
  { has: "Nối mỗi phân số ở cột trái với phân số tối giản", right: (q) => q.l.map(reduced), more: (q) => { assert.ok(!q.l.some((l) => eqF(l, q.r[4]))); q.r.forEach((r) => assert.ok(isMin(r))); } },
  { has: "5/6 và 13/18 với mẫu số chung là 18, ta nhân cả 5 và 6 với", right: () => fmt(div(18, 6)), more: (q) => assert.ok(q.x.includes(quyDong("5/6", "13/18", 18).split(" và ")[0])) },
  { has: "2/5 và 3/10 (lấy mẫu số chung là 10)", right: () => quyDong("2/5", "3/10", 10) },
  { has: "quy đồng mẫu số hai phân số 2/3 và 7/9, lấy mẫu số chung là 9", right: () => [div(9, 3) === 9, quyDong("2/3", "7/9", 9).startsWith("6/9 "), quyDong("2/3", "7/9", 9).endsWith(" 7/9"), 6 % 3 === 0 && 6 % 9 === 0], more: (q) => assert.ok(q.o[0].endsWith("với 9.") && q.o[1].endsWith("6/9.") && q.o[2].includes("7/9 giữ nguyên") && q.o[3].endsWith("mẫu số chung là 6.")) },
  { has: "mỗi hình đều chia thành 10 phần bằng nhau. So sánh phần tô màu của hình a", right: (q) => { const [a, b] = toMau(q.svg), A = a.k + "/" + a.n, B = b.k + "/" + b.n; return A + " " + ss(cmpF(A, B)) + " " + B; }, more: (q) => { const [a, b] = toMau(q.svg); assert.deepEqual([a.n, a.k, b.n, b.k], [10, 7, 10, 4]); assert.equal(q.o[2], `${a.n - a.k}/${a.n} < ${b.n - b.k}/${b.n}`, "nhiễu: phần chưa tô màu của hai hình"); } },
  { has: "Sắp xếp các phân số sau theo thứ tự từ bé đến lớn", right: (q) => q.o.slice().sort(cmpF), more: (q) => assert.ok(q.o.every((o) => fr(o)[1] === 9)) },
  { has: "Lan đã đọc được 3/8 quyển, Huy đã đọc được 7/24 quyển", right: () => (cmpF("3/8", "7/24") > 0 ? "Lan" : "Huy"), more: () => assert.equal(3 * div(24, 8), 9) },
  { has: "3/4, 7/12 và 17/24", right: (q) => q.o.slice(0, 3).map((o) => { const [, a, d, b] = /^(\S+) ([<>]) (\S+)$/.exec(o); return ss(cmpF(a, b)) === d; }).concat(["3/4", "7/12"].every((f) => cmpF("17/24", f) > 0)), more: (q) => { assert.ok(q.o[3].startsWith("17/24 là phân số lớn nhất")); assert.equal(quyDong("3/4", "7/12", 24), "18/24 và 14/24"); } },
  // Phiên BS4-toan-tv: 20 câu bổ sung cho các chủ đề dưới 10 câu chấm tự động
  { has: "6 090 : 10", right: () => fmt(div(6090, 10)) },
  { has: "Mỗi hộp có 100 chiếc kẹp giấy", right: () => 100 * 18, more: (q) => assert.ok(q.q.includes("18 hộp")) },
  { has: "305 000 : 1 000", right: () => fmt(div(305000, 1000)), more: (q) => { assert.ok(q.o.includes(fmt(305000 / 100)) && q.o.includes(fmt(305000 / 10))); assert.ok(q.o.includes("35"), "nhiễu bỏ cả chữ số 0 ở giữa"); } },
  { has: "Phép tính nào đúng, phép tính nào sai", right: (q) => q.o.map((o) => { const [l, r] = o.split(" = "); return ev(l) === val(r); }) },
  { has: "58 950 quyển sách, đã cho mượn 19 120 quyển", right: () => "Khoảng " + fmt(roundTo(58950, 10000) - roundTo(19120, 10000)) + " quyển", more: (q) => { assert.equal(58950 - 19120, 39830); assert.ok(q.o.includes("Khoảng " + fmt(roundTo(58950, 10000) + roundTo(19120, 10000)) + " quyển")); } },
  { has: "31 hàng ghế, mỗi hàng có 48 ghế", right: () => "Khoảng " + fmt(roundTo(31, 10) * roundTo(48, 10)) + " ghế", more: () => assert.equal(31 * 48, 1488) },
  { has: "6 950 + 3 020 = 8 970", right: () => 6950 + 3020 !== 8970 && Math.abs(roundTo(6950, 1000) + roundTo(3020, 1000) - 8970) >= 1000, more: () => assert.equal(6950 + 3020, 9970) },
  { has: "Mẹ có 500 000 đồng, định mua", right: () => { const t = sum([198000, 149000, 99000].map((v) => roundTo(v, 10000))); return "Tổng khoảng " + fmt(t) + " đồng, mẹ " + (t <= 500000 ? "đủ tiền" : "không đủ tiền"); }, more: () => assert.ok(198000 + 149000 + 99000 <= 500000) },
  { has: "nối mỗi phép tính với kết quả ước lượng", right: (q) => q.l.map((l) => { const [a, op, b] = l.split(/ ([+−×:]) /); const lead = (v) => roundTo(v, 10 ** (String(v).length - 1)); return "Khoảng " + fmt(ev(lead(val(a)) + " " + op + " " + lead(val(b)))); }), more: (q) => { const uoc = q.r.slice(0, q.l.length).map((r) => val(r.replace("Khoảng ", ""))); q.l.forEach((l, i) => assert.ok(Math.abs(ev(l) - uoc[i]) * 10 <= uoc[i], "ước lượng xa kết quả: " + l)); assert.ok(!uoc.includes(val(q.r[4].replace("Khoảng ", ""))), "ô thừa trùng"); } },
  { has: "31 050 chiếc áo, tháng 6 may được 38 900", right: () => "Khoảng " + fmt(roundTo(31050, 10000) + roundTo(38900, 10000)) + " chiếc áo", more: () => assert.equal(31050 + 38900, 69950) },
  { has: "Mua 4 hộp bút màu ở cửa hàng Sao Mai hết 96 000 đồng", right: () => { const a = div(96000, 4), b = div(120000, 6); return (a < b ? "Cửa hàng Sao Mai" : "Cửa hàng Bé Vui") + ", rẻ hơn " + fmt(Math.abs(a - b)) + " đồng"; }, more: (q) => { assert.ok(q.q.includes("Mua 6 hộp bút màu cùng loại ở cửa hàng Bé Vui hết 120 000 đồng")); assert.ok(q.o.includes("Cửa hàng Sao Mai, rẻ hơn " + fmt(120000 - 96000) + " đồng")); } },
  { has: "cô bán kem ghi lại vị kem mà khách chọn", right: (q) => { const d = [...q.q.matchAll(/vị (dâu|dừa|sô-cô-la|va-ni) (\d+) lần/g)].map((m) => [m[1], +m[2]]); assert.equal(d.length, 4); assert.equal(new Set(d.map((c) => c[1])).size, 4); return "Khách chọn vị " + argBy(d, (a, b) => a < b); } },
  { has: "5/6 = 35/___", right: () => fmt(6 * div(35, 5)) },
  { has: "21/39 = 7/___", right: () => fmt(div(39, div(21, 7))) },
  { has: "Chọn phân số bằng phân số 7/9", right: (q) => motO(q, (o) => eqF(o, "7/9")) },
  { has: "thương bằng thương của phép chia 63 : 9", right: (q) => { const m = q.o.filter((o) => ev(o) === 63 / 9); assert.equal(m.length, 1); return m[0]; }, more: (q) => q.o.forEach((o) => assert.ok(Number.isInteger(ev(o)), "phép chia có dư: " + o)) },
  { has: "của phân số 4/7 với 0", right: () => false, more: () => assert.ok(eqF("4/7", "8/14")) },
  { has: "Tìm các cặp phân số bằng nhau", right: (q) => q.l.map((l) => { const m = q.r.filter((r) => eqF(r, l)); assert.equal(m.length, 1, "mỗi phân số trái bằng đúng một phân số phải: " + l); return m[0]; }) },
  { has: "48 quyển sách, trong đó có 20 quyển truyện tranh. Rút gọn", right: () => reduced("20/48"), more: (q) => { assert.equal(gcd(20, 48), 4); q.o.slice(1).forEach((o) => assert.ok(!(eqF(o, "20/48") && isMin(o)))); } },
  { has: "Quy đồng mẫu số của 1/4 và 5/16 với mẫu số chung là 16", right: () => (1 * div(16, 4)) + "/16 và 5/16" }
];

let n = 0;
const run = (id, qs, checks) => {
  assert.equal(qs.length, checks.length, id + ": số câu khác số kiểm tra");
  qs.forEach((q, i) => {
    const c = checks[i], at = id + "#" + (i + 1);
    assert.ok(q.q.includes(c.has), at + ": đề không có “" + c.has + "”");
    if (q.type === "essay") { assert.ok(c.essay, at + ": tự luận cần kiểm tra thang chấm"); c.essay(q); n++; return; }
    const want = c.right(q);
    const got = { fill: () => q.ans[0], tf: () => q.a, tf4: () => q.a, num: () => q.ans, match: () => q.r.slice(0, q.l.length), order: () => q.o }[q.type] || (() => q.o[0]);
    // so bằng JSON: câu hỏi nạp trong vm khác (tests/nap-de.js), mảng của nó không cùng nguyên mẫu với mảng ở đây
    assert.strictEqual(JSON.stringify(got()), JSON.stringify(want), at + ": đáp án " + JSON.stringify(got()) + ", tính được " + JSON.stringify(want));
    if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
    if (q.type === "mc" && /^\d+\/\d+$/.test(want)) q.o.slice(1).forEach((o) => assert.ok(!eqF(o, want) || c.has.includes("Rút gọn"), at + ": nhiễu " + o + " bằng đáp án"));
    if (q.type === "tf4") assert.ok(q.a.includes(true) && q.a.includes(false), at + ": đúng/sai 4 ý cần có cả ý đúng và ý sai");
    if (c.more) c.more(q);
    n++;
  });
};
for (const [id, checks] of [["toan4-gk2-de1", de1], ["toan4-gk2-de2", de2]]) {
  const b = bank(id); assert.ok(b, "thiếu " + id); assert.equal(b.questions.length, 25);
  run(id, b.questions, checks);
}
const pool = bank(POOL), mine = pool.questions.filter((q) => q.src === POOL);
run(POOL, mine, own);

/* ---------- mức độ và ma trận ---------- */
assert.ok(pool.questions.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(Object.keys(M).length, 14, "14 chủ đề như hai đề cố định");
assert.deepEqual([...new Set(pool.questions.map((q) => q.topic))].sort(), Object.keys(M).sort(), "chủ đề của kho đúng chữ của ma trận");
// mỗi ô có ít nhất gấp đôi số câu ô đó rút; ngoài mỗi đề cố định vẫn đủ số câu ô rút; câu riêng nào cũng nằm trong một ô có số câu của ma trận
Object.entries(M).forEach(([t, v]) => v.forEach((k, i) => {
  const have = pool.questions.filter((q) => q.topic === t && q.lv === i + 1);
  assert.ok(have.length >= 2 * k, `ô (${t}, mức ${i + 1}) rút ${k} câu mà kho chỉ có ${have.length}`);
  pool.pool.from.forEach((id) => assert.ok(have.filter((q) => q.src !== id).length >= k, `ô (${t}, mức ${i + 1}) ngoài ${id} chỉ còn ${have.filter((q) => q.src !== id).length} câu`));
}));
mine.forEach((q, i) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${POOL}#${i + 1}: ô (${q.topic}, mức ${q.lv}) không có trong ma trận`));
// câu tự luận chỉ ở các ô Vận dụng rút 1 câu có cả câu chấm tự động, nhiều nhất ba ô: mỗi lần rút nhiều nhất 3 câu tự luận
const oTuLuan = [...new Set(pool.questions.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
assert.ok(oTuLuan.length === 3 && oTuLuan.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && pool.questions.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), "câu tự luận: " + oTuLuan);
assert.equal(pool.questions.filter((q) => q.svg).length, 15, "kho có 15 câu có hình");
const seen = new Set();
let essays = 0;
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, 25);
  assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.lv === l).length), [10, 8, 7]);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  const e = d.questions.filter((q) => q.type === "essay").length; assert.ok(e <= 3, "một lần rút có " + e + " câu tự luận");
  return d;
};
for (let k = 0; k < 400; k++) { const d = thu(); essays += d.questions.filter((q) => q.type === "essay").length; d.questions.forEach((q) => seen.add(Quiz.key(q))); }
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
/* ---------- luật của Phiên RS4-1 (tests/luat-toan4.js): tính lại mọi đẳng thức, lựa chọn, kiểu Đ/S, chữ, tên hình, trùng câu, trùng sách, dò lộ giữa hai câu
   cùng chủ đề của ba kì (đề “Ôn chủ đề”) và hai câu cùng đề cố định. Dòng ở loDaXem, chuLoDaXem đã xem tay: chỉ trùng số, câu kia nói việc khác. ---------- */
const chuoi = soatToan4(moKho(BANKS, "toan4-gk2"), {
  saiCoY: ["6 950 + 3 020 = 8 970"], // nn#63: bạn Minh tính sai, ước lượng là biết
  khacHinh: ["3/10 < 6/10"], // nn#53: phần chưa tô màu, phải nhìn hình mới loại được
  loDaXem: ["gk2-de2#2 lộ đáp án gk2-de1#11: 23", "gk2-de1#1 lộ đáp án gk2-de1#20: 14", "gk2-nn#49 lộ đáp án gk2-de1#23: 3/4", "gk2-nn#25 lộ đáp án gk2-nn#24: 56"],
  chuLoDaXem: ["gk2-nn#37 lộ đáp án gk2-de1#18: Lớp 4B"]
});
console.log(n, "câu đã tính lại (50 câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên), " + chuoi + " chuỗi đẳng thức trong đề, lời giải, thang chấm; kho " + pool.questions.length + " câu; trung bình " + (essays / 400).toFixed(2) + " câu tự luận mỗi lần rút.");
console.log("MATH OK");
