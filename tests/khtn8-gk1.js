// Kiểm tra ngân hàng KHTN 8 giữa kì I của Phiên N8-gk1-khtn (data/banks/8-khtn.js: hai đề cố định khtn8-gk1-de1, khtn8-gk1-de2 và các
// câu riêng của đề ngẫu nhiên khtn8-gk1-ngau-nhien; Khoa học tự nhiên 8, Bài 1–9), theo mẫu tests/khtn8-ck1.js, tests/khtn7-gk1.js,
// tests/khtn9-gk1.js. Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 8; số câu mỗi phần (Bài 1,
// Chương I, Chương II) so với lời dặn (note) của đề.
// Câu trả lời bằng số, câu có hình và câu có công thức hoá học, số liệu cần xét được nhận ra bằng một đoạn chữ của đề (has: đúng một câu
// trong kho, đúng đề ghi ở id); đáp án tính bằng code (so với ans, o[0] hoặc a) theo bảng khối lượng mol ghi trong script (như sách):
// cân bằng phương trình hoá học (đếm nguyên tử hai vế; tìm hệ số nguyên nhỏ nhất), khối lượng mol, số mol n = m : M, số hạt theo số
// Avogadro, thể tích khí ở 25 °C và 1 bar (24,79 L/mol), tỉ khối, độ tan, nồng độ phần trăm, nồng độ mol, pha trộn dung dịch, định luật bảo
// toàn khối lượng (số liệu khớp phương trình), tính theo phương trình theo tỉ lệ hệ số, hiệu suất; loại chất (acid, base, oxide, muối), base
// tan và không tan theo bảng tính tan, công thức base theo hoá trị, màu của quỳ tím, so sánh tính acid theo pH, phản ứng trung hoà.
// Hình đọc lại: bình tam giác (cổ hẹp thẳng đứng, thân loe, đáy phẳng rộng), sơ đồ phản ứng (nguyên tử là hình tròn ghi kí hiệu, hai hình
// tròn chạm nhau là liên kết; phân tử, hàng xóm của từng nguyên tử hai bên mũi tên), đồ thị khối lượng – thời gian (số trên hai trục cách
// đều, điểm gãy ở nút lưới, đường đi từ O, không giảm), thang pH (số 1–14 cách đều, mũi tên chỉ đúng một vạch); chữ trong hình cỡ từ 13,
// nằm trong khung, không đè nhau. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm tra ở đây.
// Rồi: chữ như sách in năm 2026 (công thức có chữ số dưới dòng, tên chất như sách: acid, base, oxide, tên IUPAC; “hoá”, “thuỷ”; số ngăn
// hàng nghìn, dấu phẩy thập phân), mức độ và ma trận (9 chủ đề đúng chữ chủ đề của kho cuối kì I, theo tên Bài 1–9 trong mục lục; hai đề cố
// định đúng ma trận, câu riêng chỉ ở ô có rút; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 8), dạng câu theo khung
// Công văn 7991 (mỗi phần ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp trong kho, ít nhất 3 câu trả lời bằng số), đáp án đúng không dài hơn
// hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và không dưới một phần sáu) số câu nhiều lựa chọn của mỗi
// phần, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử nhiều lần (đúng ma trận, gặp đủ câu riêng; đã làm hết một đề cố định thì
// không rút lại câu của đề đó), đề bài không trùng câu nào trong data/banks/8-khtn.js, không gần trùng câu của 7-khtn.js, 9-khtn.js, các kho
// KHTN 8 khác (cặp từ liền nhau chung); với kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung): đáp án không trùng, đề bài không chung
// chuỗi 6 từ; dò lộ đáp án giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề)
// và lời dặn, giữa câu cùng chủ đề của kho này và kho cuối kì I (cả hai chiều); nếu có ../OnUp-Book: so mọi trường chữ, cả chữ trong hình và
// lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang KHTN 8 (không trang nào có từ ba số
// hiếm của một câu), so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). DA_XEM, DA_XEM_CHU_DE ghi dòng dò lộ đã xem tay (cả dòng của
// tests/soat-nhap.js). Mô tả script: tests/README.md, mục 3, “Lớp 8”.
// Chạy: node tests/khtn8-gk1.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
// có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng (để người làm xem).

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const pool = BANKS.find((b) => b.pool && /^khtn8-gk1-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn8-gk1");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn8-gk1-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
// kho KHTN 8 cuối kì I cùng môn: đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho
const ck1 = BANKS.find((b) => b.pool && /^khtn8-ck1-/.test(b.id));
assert.ok(ck1, "thiếu kho cuối kì I khtn8-ck1 để so");
const kho1 = ck1.questions;
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "4,5" → 4.5
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); }; // 1500 → "1 500", 0.25 → "0,25"
const V_MOL = 24.79; // thể tích của 1 mol khí ở 25 °C và 1 bar (L), như sách
const N_A = 6.022e23; // số Avogadro, như sách

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { x: +a.x, y: +a.y, t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const same = (p, q, e = 1e-6) => close(p[0], q[0], e) && close(p[1], q[1], e);
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cheo = (u, v) => u[0] * v[1] - u[1] * v[0];
// ước khung chữ (Noto Sans; chữ đậm rộng hơn), như tests/khtn7-ck1.js
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length;
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].trim().split(/[\s,]+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= v[0] && h[2] <= v[0] + v[2] && h[1] >= v[1] && h[3] <= v[1] + v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// chữ gần điểm p nhất trong các chữ khớp re
const ganNhat = (T, p, re) => { const ds = T.filter((t) => re.test(t.t)); assert.ok(ds.length, "thiếu chữ " + re); return ds.reduce((x, t) => (dist(tamChu(t), p) < dist(tamChu(x), p) ? t : x)); };
// mũi tên: đầu tam giác (điểm đầu tiên là đỉnh) nối với một đoạn thẳng cùng màu có một đầu sát đáy tam giác, thẳng hàng với đỉnh
const muiTen = (svg, mau) => tags(svg, "polygon").filter((p) => p.fill === mau && pts(p.points).length === 3).map((p) => {
  const [dinh, b1, b2] = pts(p.points), day = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
  const l = tags(svg, "line").filter((l) => l.stroke === mau).find((l) => dist([+l.x2, +l.y2], day) < 0.3);
  assert.ok(l, "mũi tên không có thân: " + p.points);
  const goc = [+l.x1, +l.y1], u = [(dinh[0] - goc[0]) / dist(goc, dinh), (dinh[1] - goc[1]) / dist(goc, dinh)];
  assert.ok(Math.abs(cheo(u, [day[0] - goc[0], day[1] - goc[1]])) < 0.3, "đầu mũi tên lệch khỏi thân");
  return { goc, dinh, u };
});

/* Thang pH (như hình của kho cuối kì I): các số 1, 2, …, 14 cách đều nhau dưới thanh; mỗi mẫu là một mũi tên tam giác tô acc chỉ xuống
   thanh, chữ cái ghi ngay trên mũi tên. Trả về pH của từng mẫu (đọc theo vị trí đỉnh mũi tên). */
const docPH = (svg) => {
  const T = texts(svg), so = T.filter((t) => /^\d+$/.test(t.t)).sort((a, b) => a.x - b.x);
  assert.deepEqual(so.map((t) => +t.t), Array.from({ length: 14 }, (_, i) => i + 1), "thang pH ghi đủ các số 1–14 theo thứ tự");
  const buoc = so[1].x - so[0].x; so.forEach((t, i) => assert.ok(close(t.x, so[0].x + i * buoc, 0.05), "các số trên thang pH cách đều"));
  const ph = (x) => 1 + (x - so[0].x) / buoc;
  const ra = {};
  tags(svg, "polygon").filter((p) => p.fill === "acc").forEach((p) => {
    const [dinh] = pts(p.points), t = ganNhat(T, dinh, /^[A-Z]$/), v = ph(dinh[0]);
    assert.ok(Math.abs(t.x - dinh[0]) < 0.5 && t.y < dinh[1], "chữ " + t.t + " ở ngay trên mũi tên của nó");
    assert.ok(close(v, Math.round(v), 0.01), "mũi tên " + t.t + " chỉ đúng một vạch của thang");
    assert.ok(!(t.t in ra), "hai mũi tên cùng ghi " + t.t); ra[t.t] = Math.round(v);
  });
  return ra;
};
/* Sơ đồ phản ứng (như hình của kho cuối kì I): mỗi nguyên tử là hình tròn r ≥ 9 có kí hiệu ghi giữa hình; hai hình tròn chạm nhau là hai
   nguyên tử liên kết; mũi tên (thân và đầu tô ink) chia chất phản ứng (bên trái) và sản phẩm (bên phải). Trả về các phân tử mỗi bên (công thức
   gọn, kí hiệu theo thứ tự chữ cái), hàng xóm của từng nguyên tử và số nguyên tử mỗi nguyên tố mỗi bên. */
const docPhanTu = (svg) => {
  const T = texts(svg), [m] = muiTen(svg, "ink"), giua = (m.goc[0] + m.dinh[0]) / 2;
  const nt = tags(svg, "circle").filter((c) => +c.r >= 9).map((c) => { const p = [+c.cx, +c.cy], t = ganNhat(T, p, /^[A-Z][a-z]?$/);
    assert.ok(dist([t.x, t.y - 4.5], p) < 0.6, "kí hiệu ghi giữa hình tròn"); return { p, r: +c.r, e: t.t, ben: p[0] < giua ? "trai" : "phai" }; });
  nt.forEach((a, i) => nt.slice(i + 1).forEach((b) => { const d = dist(a.p, b.p); assert.ok(Math.abs(d - a.r - b.r) < 0.6 || d > a.r + b.r + 1.5, "hai nguyên tử vừa chạm vừa không: " + a.e + ", " + b.e); }));
  const lk = (a, b) => a !== b && Math.abs(dist(a.p, b.p) - a.r - b.r) < 0.6;
  const phanTu = (ben) => { const ds = nt.filter((a) => a.ben === ben), xong = new Set(), ra = [];
    ds.forEach((a) => { if (xong.has(a)) return; const nhom = [a]; xong.add(a);
      for (let i = 0; i < nhom.length; i++) ds.filter((b) => lk(nhom[i], b) && !xong.has(b)).forEach((b) => { xong.add(b); nhom.push(b); });
      const dem = {}; nhom.forEach((x) => (dem[x.e] = (dem[x.e] || 0) + 1)); ra.push(Object.keys(dem).sort().map((e) => e + (dem[e] > 1 ? dem[e] : "")).join("")); });
    return ra; };
  const ke = (ben, e) => nt.filter((a) => a.ben === ben && a.e === e).map((a) => nt.filter((b) => lk(a, b)).map((b) => b.e));
  const dem = (ben, e) => nt.filter((a) => a.ben === ben && a.e === e).length;
  return { trai: phanTu("trai"), phai: phanTu("phai"), ke, dem };
};
/* Đồ thị khối lượng – thời gian: trục ngang (thời gian) và trục đứng (khối lượng) màu ink, chung gốc O; lưới màu line; số ghi dưới trục
   ngang và bên trái trục đứng (cách đều); tên trục “t (đơn vị)”, “m (đơn vị)”. Mỗi đường là một polyline nét 3, có thể ghi tên (chữ đậm cùng
   màu). Mọi điểm gãy nằm ở nút lưới (học sinh đọc được), đường đi từ O, sang phải, khối lượng không giảm. Trả về đơn vị và các đường
   [{ ten, p: [[t, m], …] }]. */
const docDoThi = (svg) => {
  const L = tags(svg, "line"), T = texts(svg), truc = L.filter((l) => l.stroke === "ink");
  const ngang = truc.filter((l) => l.y1 === l.y2), dung = truc.filter((l) => l.x1 === l.x2);
  assert.ok(truc.length === 2 && ngang.length === 1 && dung.length === 1, "một trục ngang, một trục đứng");
  const O = [num(ngang[0], "x1"), num(ngang[0], "y1")];
  assert.ok(same(O, [num(dung[0], "x1"), num(dung[0], "y1")]), "hai trục chung gốc O");
  const so = /^\d[\d ]*(,\d+)?$/, sx = T.filter((t) => t.anchor === "middle" && t.y > O[1] && so.test(t.t)), sy = T.filter((t) => t.anchor === "end" && t.x < O[0] && so.test(t.t));
  const EPS = 0.2;
  const thang = (ds, k) => { // giá trị = a + b · toạ độ; các số ghi cách đều
    assert.ok(ds.length >= 3, "trục có từ 3 số");
    const p = ds.map((t) => [k(t), val(t.t)]).sort((u, v) => u[1] - v[1]), z = p[p.length - 1], b = (z[1] - p[0][1]) / (z[0] - p[0][0]), a = p[0][1] - b * p[0][0];
    const buoc = Math.min(...p.slice(1).map(([, v], i) => v - p[i][1]));
    p.forEach(([x, v], i) => assert.ok(Math.abs((v - a) / b - x) < EPS && (!i || close(v - p[i - 1][1], buoc, 1e-9)), "số ghi trên trục không cách đều"));
    return (x) => tron(a + b * x, 3);
  };
  const tOf = thang(sx, (t) => t.x), mOf = thang(sy, (t) => t.y - 5);
  assert.ok(tOf(O[0]) === 0 && mOf(O[1]) === 0, "gốc O ứng với t = 0, m = 0");
  const tx = T.find((t) => /^t \(.+\)$/.test(t.t)), ty = T.find((t) => /^m \(.+\)$/.test(t.t));
  assert.ok(tx && ty, "ghi tên hai trục t (…), m (…)");
  const luoi = L.filter((l) => l.stroke === "line"), doc = [O[0], ...luoi.filter((l) => l.x1 === l.x2).map((l) => num(l, "x1"))], ngangL = [O[1], ...luoi.filter((l) => l.y1 === l.y2).map((l) => num(l, "y1"))];
  const duong = tags(svg, "polyline").filter((p) => p["stroke-width"] === "3").map((p) => {
    const Q = pts(p.points), P = Q.map(([x, y]) => [tOf(x), mOf(y)]);
    Q.forEach(([x, y], i) => assert.ok(doc.some((u) => Math.abs(u - x) < EPS) && ngangL.some((v) => Math.abs(v - y) < EPS), `điểm (${P[i][0]}; ${P[i][1]}) của đồ thị không ở nút lưới`));
    assert.ok(P[0][0] === 0 && P[0][1] === 0, "đồ thị đi từ O");
    for (let i = 1; i < P.length; i++) assert.ok(P[i][0] > P[i - 1][0] && P[i][1] >= P[i - 1][1], "đồ thị đi sang phải, khối lượng không giảm");
    const nhan = T.filter((t) => t.b && t.fill === p.stroke && /^[A-Z]$/.test(t.t));
    return { ten: nhan.length === 1 ? nhan[0].t : null, p: P };
  });
  assert.ok(duong.length >= 1, "có đồ thị");
  if (duong.length > 1) assert.equal(new Set(duong.map((d) => d.ten).filter(Boolean)).size, duong.length, "mỗi đường ghi một tên riêng");
  return { dvT: /\((.+)\)/.exec(tx.t)[1], dvM: /\((.+)\)/.exec(ty.t)[1], duong };
};
// khối lượng ở thời điểm t (nội suy trên từng đoạn)
const mTai = (d, t) => { for (let i = 1; i < d.p.length; i++) { const [a, b] = [d.p[i - 1], d.p[i]]; if (t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return assert.fail("thời điểm " + t + " ở ngoài đồ thị"); };
/* Dụng cụ thí nghiệm vẽ bằng một đường gấp khúc không tô (ink): cổ hẹp thẳng đứng ở trên, thân loe rộng dần xuống dưới, đáy phẳng nằm
   ngang; chất lỏng là đa giác tô acc-soft nằm trong thân. Đúng hình bình tam giác thì trả về tên dụng cụ. */
const docBinh = (svg) => {
  const v = tags(svg, "polyline").filter((p) => p.fill === "none" && p.stroke === "ink");
  assert.equal(v.length, 1, "một đường viền dụng cụ");
  const P = pts(v[0].points); assert.equal(P.length, 6, "đường viền gồm cổ, thân, đáy");
  const [a, b, c, d, e, f] = P, coRong = f[0] - a[0], dayRong = d[0] - c[0];
  assert.ok(a[0] === b[0] && e[0] === f[0] && a[1] === f[1] && b[1] === e[1], "cổ bình là hai cạnh thẳng đứng, ngang nhau");
  assert.ok(c[1] === d[1] && c[1] > b[1] + 50, "đáy phẳng, nằm dưới cổ");
  assert.ok(c[0] < b[0] && d[0] > e[0] && dayRong >= 3 * coRong, "thân loe rộng dần xuống dưới, đáy rộng gấp từ 3 lần cổ");
  const nuoc = tags(svg, "polygon").filter((p) => p.fill === "acc-soft").map((p) => pts(p.points));
  assert.equal(nuoc.length, 1, "có chất lỏng trong bình");
  nuoc[0].forEach(([x, y]) => assert.ok(y > b[1] && y <= c[1] + 0.1 && x >= c[0] - 0.1 && x <= d[0] + 0.1, "chất lỏng nằm trong thân bình"));
  return "Bình tam giác";
};

/* ---------- hoá học ---------- */
const SUB = "₀₁₂₃₄₅₆₇₈₉", chiSo = (n) => (n > 1 ? String(n).split("").map((c) => SUB[+c]).join("") : "");
const sub2n = (s) => +[...s].map((c) => SUB.indexOf(c)).join("");
// "Ca(OH)₂" → { Ca: 1, O: 2, H: 2 }
const congThuc = (f) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = doc(); assert.equal(f[i], ")", "thiếu ) trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += f[i++];
      const n = k ? sub2n(k) : 1;
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * n));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
// khối lượng nguyên tử (amu) như sách (KHTN 7, Bảng 3.1; KHTN 8 dùng cùng trị số cho khối lượng mol, g/mol)
const KLNT = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Ba: 137 };
const KL = (f) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in KLNT, "thiếu khối lượng mol của " + e); return s + KLNT[e] * c; }, 0);
const M_KK = 29; // “khối lượng mol” của không khí, như sách
// khối lượng mol đề cho (“(Khối lượng mol: N 14, H 1 g/mol.)”, “…; khối lượng mol: Fe 56 g/mol.)”) đúng như sách; khối lượng mol của không khí
// (nếu đề cho) là 29 g/mol
const klDeCho = (q) => {
  const m = /[Kk]hối lượng mol: ((?:[A-Z][a-z]? [\d,]+(?:, )?)+) g\/mol/.exec(q.q); assert.ok(m, "đề cho khối lượng mol");
  m[1].split(", ").forEach((p) => { const [e, v] = p.split(" "); assert.ok(close(val(v), KLNT[e]), "khối lượng mol của " + e + " như sách: " + v); });
  if (/không khí.{0,30}29|29.{0,30}không khí/.test(q.q)) assert.ok(/coi (?:khối lượng mol của không khí là|không khí có khối lượng mol) 29 g\/mol/.test(q.q), "đề cho khối lượng mol của không khí như sách");
};
// phương trình "2Al + 3Cl₂ → 2AlCl₃" → { trai: [[hệ số, công thức]…], phai: […] }
const pt = (s) => { const [a, b] = s.split(" → "); assert.ok(b, "phương trình có mũi tên: " + s);
  const ve = (x) => x.split(" + ").map((c) => { const m = /^(\d*)([A-Z(].*)$/.exec(c.trim()); assert.ok(m, "không đọc được chất " + c); return [m[1] ? +m[1] : 1, m[2]]; });
  return { trai: ve(a), phai: ve(b) }; };
const demVe = (ve) => { const d = {}; ve.forEach(([k, f]) => Object.entries(congThuc(f)).forEach(([e, c]) => (d[e] = (d[e] || 0) + k * c))); return d; };
const canBang = (s) => { const p = pt(s), a = demVe(p.trai), b = demVe(p.phai); return Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((e) => a[e] === b[e]); };
const heSo = (p, f) => { const c = p.trai.concat(p.phai).find(([, x]) => x === f); assert.ok(c, "phương trình không có " + f); return c[0]; };
const RE_PT = /([0-9]*[A-Z][A-Za-z₀-₉()]*(?: \+ [0-9]*[A-Z][A-Za-z₀-₉()]*)* → [0-9]*[A-Z][A-Za-z₀-₉()]*(?: \+ [0-9]*[A-Z][A-Za-z₀-₉()]*)*)/;
const ptTrongDe = (q) => { const m = RE_PT.exec(q.q); assert.ok(m, "đề có phương trình hoá học"); assert.ok(canBang(m[1]), "phương trình trong đề đã cân bằng: " + m[1]); return pt(m[1]); };
// hệ số nguyên nhỏ nhất (từ 1 đến 12) cân bằng phương trình giữa các chất cho trước
const ucln = (a, b) => (b ? ucln(b, a % b) : a);
const lapPT = (trai, phai) => {
  const cs = trai.concat(phai), n = cs.length, k = new Array(n).fill(1);
  const thu = (i) => { if (i === n) { const s = trai.map((f, j) => (k[j] > 1 ? k[j] : "") + f).join(" + ") + " → " + phai.map((f, j) => (k[trai.length + j] > 1 ? k[trai.length + j] : "") + f).join(" + ");
      return canBang(s) && k.reduce(ucln) === 1 ? k.slice() : null; }
    for (let v = 1; v <= 12; v++) { k[i] = v; const r = thu(i + 1); if (r) return r; } return null; };
  const r = thu(0); assert.ok(r, "không cân bằng được " + trai.join(" + ") + " → " + phai.join(" + ")); return r;
};
// loại hợp chất (Bài 8–11): acid có H đứng đầu đi cùng gốc acid; base gồm kim loại và nhóm OH; oxide gồm hai nguyên tố, có oxygen
const LOAI = { "HNO₃": "acid", "HCl": "acid", "H₂SO₄": "acid", "H₃PO₄": "acid", "KOH": "base", "NaOH": "base", "Ca(OH)₂": "base", "Ba(OH)₂": "base",
  "Cu(OH)₂": "base", "Fe(OH)₃": "base", "Mg(OH)₂": "base", "MgO": "oxide", "CaO": "oxide", "NaNO₃": "muối", "NaCl": "muối", "H₂O": "nước" };
// base tan trong nước (kiềm) theo bảng tính tan của sách (Bài 9)
const TAN = { "KOH": true, "NaOH": true, "Ba(OH)₂": true, "Ca(OH)₂": true, "Cu(OH)₂": false, "Fe(OH)₂": false, "Fe(OH)₃": false, "Mg(OH)₂": false };
// kim loại tác dụng với dung dịch acid loãng giải phóng khí hydrogen (Bài 8: magnesium, sắt, kẽm…; aluminium); copper không tác dụng
const TAC_DUNG_ACID = { magnesium: true, aluminium: true, zinc: true, iron: true, copper: false };
// chất tan ở thể nào khi nguyên chất (25 °C)
const THE = { "acetic acid": "lỏng", "muối ăn": "rắn", "đường": "rắn", "calcium hydroxide": "rắn" };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code (số, lựa chọn đúng, hay mảng Đúng/Sai). */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const lamTron = (q) => { assert.ok(q.q.includes("Làm tròn kết quả đến chữ số thập phân thứ hai.") && q.tol === 0.01, "đề dặn làm tròn đến hàng phần trăm, tol 0,01"); };
const dieuKien = (q) => assert.ok(q.q.includes("ở 25 °C và 1 bar") || q.q.includes("Ở 25 °C và 1 bar"), "đề ghi điều kiện 25 °C và 1 bar");
const trongNgoac = (o) => { const m = /\(([A-Z][A-Za-z₀-₉()]*)\)$/.exec(o); assert.ok(m, "lựa chọn ghi công thức trong ngoặc: " + o); return m[1]; };
const CHECKS = [
  /* ----- Bài 3: mol và tỉ khối chất khí ----- */
  { id: "de1", has: "2 mol khí carbon dioxide chiếm thể tích", right: (q) => {
    dieuKien(q); const [n] = so(q, /bar, (\d+) mol khí/);
    assert.deepEqual(q.o.slice(1), [vn(V_MOL) + " L", vn(V_MOL / 2) + " L", "22,4 L"], "lựa chọn sai: 1 mol, nửa mol, thể tích mol ở điều kiện khác");
    coX(q, `${n} · 24,79 = ${vn(n * V_MOL)}`); return vn(n * V_MOL) + " L"; } },
  { id: "de1", has: "khí nào sau đây có xu hướng bốc lên cao", right: (q) => {
    klDeCho(q); const nhe = q.o.filter((o) => KL(trongNgoac(o)) < M_KK); assert.equal(nhe.length, 1, "đúng một khí nhẹ hơn không khí");
    q.o.forEach((o) => coX(q, `M(${trongNgoac(o)}) = `, ` ${vn(KL(trongNgoac(o)))}`)); return nhe[0]; } },
  { id: "de1", has: "g khí nitrogen (N₂) với", right: (q) => {
    klDeCho(q); lamTron(q); dieuKien(q); const [mn, mh] = so(q, /trộn ([\d,]+) g khí nitrogen \(N₂\) với ([\d,]+) g khí hydrogen/), n = mn / KL("N₂") + mh / KL("H₂");
    coX(q, `= ${vn(n)} (mol)`); return tron(V_MOL * n); } },
  { id: "de2", has: "Một phân tử vitamin C có khối lượng", right: (q) => { const [m] = so(q, /khối lượng (\d+) amu/); assert.deepEqual(q.o.slice(1), [m + " amu", m + " g", m + " mol"], "lựa chọn sai: sai đơn vị"); return m + " g/mol"; } },
  { id: "de2", has: "mỗi bình chứa 1 g một trong bốn khí", right: (q) => {
    klDeCho(q); const M = q.o.map((o) => KL(trongNgoac(o))), min = Math.min(...M); assert.equal(M.filter((x) => x === min).length, 1, "đúng một khí có khối lượng mol nhỏ nhất");
    return q.o[M.indexOf(min)]; } },
  { id: "de2", has: "L khí X có khối lượng", right: (q) => {
    klDeCho(q); dieuKien(q); const [V, m] = so(q, /bar, ([\d,]+) L khí X có khối lượng ([\d,]+) g/), n = V / V_MOL; assert.ok(close(n, tron(n, 3), 1e-9), "số mol tròn");
    const M = m / n; coX(q, `= ${vn(M)} (g/mol)`); return tron(M / KL("H₂"), 6); } },
  { id: "own", has: "Khí gas đun nấu là hỗn hợp", right: (q) => {
    klDeCho(q); const p = KL("C₃H₈"), b = KL("C₄H₁₀");
    const [m1] = so({ q: q.o[0] }, /propane là (\d+) g\/mol/), [d] = so({ q: q.o[3] }, /propane bằng (\d+)\./);
    assert.ok(/nhẹ hơn không khí/.test(q.o[1]) && /^Butane nhẹ hơn propane/.test(q.o[2]), "ý b, c so nặng nhẹ");
    coX(q, `= ${p} (g/mol)`, `= ${b} (g/mol)`); return [m1 === p, p < M_KK && b < M_KK, b < p, close(b / p, d)]; } },
  { id: "own", has: "nguyên tử Fe. Chiếc đinh có khối lượng", right: (q) => {
    klDeCho(q); assert.ok(q.q.includes("Lấy số Avogadro là 6,022 · 10²³"), "đề cho số Avogadro như sách");
    const m = /chứa khoảng ([\d,]+) · 10([²³⁰¹⁴⁵⁶⁷⁸⁹]+) nguyên tử Fe/.exec(q.q); assert.ok(m, "đề ghi số nguyên tử");
    const mu = +[...m[2]].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""), n = (val(m[1]) * 10 ** mu) / N_A; assert.ok(close(n, tron(n, 3), 1e-9), "số mol tròn");
    coX(q, `= ${vn(n)} (mol)`); return tron(n * KL("Fe"), 6); } },
  /* ----- Bài 4: dung dịch và nồng độ ----- */
  { id: "de1", has: "Sodium chloride 2 M", right: (q) => { const [c] = so(q, /Sodium chloride ([\d,]+) M/); return `mỗi lít dung dịch có hoà tan ${vn(c)} mol sodium chloride`; } },
  { id: "de1", has: "độ tan của muối X trong nước là", right: (q) => {
    const [S_, m, n] = so(q, /là (\d+) g\. Bạn Nam cho (\d+) g muối X vào (\d+) g nước/), toiDa = (S_ * n) / 100;
    const [them] = so({ q: q.o[0] }, /thêm (\d+) g X/), [c] = so({ q: q.o[2] }, /nồng độ (\d+)%/), [md] = so({ q: q.o[3] }, /là (\d+) g\./);
    assert.ok(/chưa bão hoà/.test(q.o[1]), "ý b nói dung dịch chưa bão hoà"); coX(q, `= ${vn(toiDa)} (g)`, `≈ ${vn(tron((100 * m) / (m + n)))}%`);
    return [close(them, toiDa - m), m < toiDa, close(c, (100 * m) / (m + n), 0.005), close(md, m + n)]; } },
  { id: "de1", has: "mL dung dịch CuSO₄ nồng độ", right: (q) => {
    klDeCho(q); const [V, c] = so(q, /pha được ([\d,]+) mL dung dịch CuSO₄ nồng độ ([\d,]+) M/), n = (c * V) / 1000; coX(q, `= ${vn(n)} (mol)`, `= ${KL("CuSO₄")} (g/mol)`); return tron(n * KL("CuSO₄"), 6); } },
  { id: "de2", has: "Dung dịch nào sau đây có chất tan ở thể lỏng", right: (q) => {
    const the = q.o.map((o) => { const k = Object.keys(THE).find((c) => new RegExp("\\(" + c + " tan trong nước\\)$").test(o)); assert.ok(k, "chưa có chất tan trong THE: " + o); return THE[k]; });
    assert.equal(the.filter((t) => t === "lỏng").length, 1, "đúng một dung dịch có chất tan ở thể lỏng"); return q.o[the.indexOf("lỏng")]; } },
  { id: "de2", has: "dung dịch glucose nồng độ 5%", right: (q) => {
    const [m, c] = so(q, /pha (\d+) g dung dịch glucose nồng độ (\d+)%/), ct = (m * c) / 100;
    q.o.slice(1).forEach((o) => { const [a, b] = so({ q: o }, /^(\d+) g glucose và (\d+) g nước$/); assert.ok(!close((100 * a) / (a + b), c), "lựa chọn sai không cho nồng độ " + c + "%: " + o); });
    coX(q, `= ${ct} (g)`); return `${ct} g glucose và ${m - ct} g nước`; } },
  { id: "de2", has: "g nước muối có nồng độ 12%", right: (q) => {
    const [m1, c1, m2, c2] = so(q, /Trộn (\d+) g nước muối có nồng độ (\d+)% với (\d+) g nước muối có nồng độ (\d+)%/), ct = (m1 * c1 + m2 * c2) / 100;
    coX(q, `= ${vn(ct)} (g) muối ăn`); return tron((100 * ct) / (m1 + m2), 6); } },
  { id: "own", has: "Dung dịch sodium chloride bão hoà ở 20 °C", right: (q) => {
    lamTron(q); const [S_] = so(q, /độ tan của sodium chloride trong nước là (\d+) g/); coX(q, `= ${100 + S_} (g)`); return tron((100 * S_) / (100 + S_)); } },
  /* ----- Bài 5: định luật bảo toàn khối lượng, phương trình hoá học ----- */
  { id: "de1", has: "a g potassium chlorate (KClO₃)", right: (q) => {
    assert.ok(canBang("2KClO₃ → 2KCl + 3O₂"), "KClO₃ phân huỷ thành KCl và O₂"); assert.ok(/thu được b g potassium chloride \(KCl\) và c g khí oxygen/.test(q.q), "b là sản phẩm KCl, c là oxygen");
    return "a = b + c"; } },
  { id: "de1", has: "lấy oxygen của iron(III) oxide", right: (q) => {
    const dung = q.o.filter((o) => { const [a, b, c, d] = o.split(", ").map(Number); return canBang(`${a}Fe₂O₃ + ${b}CO → ${c}Fe + ${d}CO₂`.replace(/(^| )1(?=[A-Z])/g, "$1")); });
    assert.equal(dung.length, 1, "đúng một bộ hệ số cân bằng"); assert.deepEqual(lapPT(["Fe₂O₃", "CO"], ["Fe", "CO₂"]).join(", "), dung[0], "hệ số nhỏ nhất"); return dung[0]; } },
  { id: "de1", has: "g iron (Fe) tác dụng vừa đủ với", right: (q) => {
    const [fe, hcl, fecl2] = so(q, /Cho ([\d,]+) g iron \(Fe\) tác dụng vừa đủ với ([\d,]+) g hydrochloric acid \(HCl\) trong dung dịch, thu được ([\d,]+) g iron\(II\) chloride/);
    const n = fe / KL("Fe"); assert.ok(canBang("Fe + 2HCl → FeCl₂ + H₂") && close(hcl, 2 * n * KL("HCl")) && close(fecl2, n * KL("FeCl₂")), "số liệu khớp Fe + 2HCl → FeCl₂ + H₂");
    const h2 = tron(fe + hcl - fecl2, 6); assert.ok(close(h2, n * KL("H₂")), "khối lượng H₂ khớp phương trình"); coX(q, `${vn(fe)} + ${vn(hcl)} − ${vn(fecl2)} = ${vn(h2)}`); return h2; } },
  { id: "de2", has: "Cho phương trình hoá học 2CO + O₂ → 2CO₂", right: (q) => { const p = ptTrongDe(q); return [heSo(p, "CO"), heSo(p, "O₂"), heSo(p, "CO₂")].join(" : "); } },
  { id: "de2", has: "Mỗi ý sau về các phương trình hoá học đúng hay sai", right: (q) => {
    const [a] = RE_PT.exec(q.o[0]), [, f1, f2, f3, k] = /phân huỷ (\S+) thành (\S+) và (\S+) thì hệ số của \S+ là (\d+)\./.exec(q.o[1]);
    const [c] = RE_PT.exec(q.o[2]), pc = pt(c), [, n1, n2] = /cứ (\d+) mol Zn phản ứng hết với (\d+) mol HCl/.exec(q.o[2]);
    const [d] = RE_PT.exec(q.o[3]), [, tong] = /tổng các hệ số bằng (\d+)\./.exec(q.o[3]), pd = pt(d);
    assert.ok(canBang(c) && canBang(d), "phương trình ở ý c, d đã cân bằng");
    return [canBang(a), lapPT([f1], [f2, f3])[2] === +k, +n2 / +n1 === heSo(pc, "HCl") / heSo(pc, "Zn"), sum(pd.trai.concat(pd.phai).map((x) => x[0])) === +tong]; } },
  { id: "de2", has: "Đốt cháy khí propane (C₃H₈) trong oxygen", right: (q) => { const k = lapPT(["C₃H₈", "O₂"], ["CO₂", "H₂O"]); coX(q, k.join(" + ") + " = " + sum(k)); return sum(k); } },
  { id: "own", has: "g cồn (ethanol, C₂H₅OH)", right: (q) => {
    const [me, mo, mc] = so(q, /hoàn toàn ([\d,]+) g cồn \(ethanol, C₂H₅OH\) cần vừa đủ ([\d,]+) g khí oxygen, tạo ra ([\d,]+) g khí carbon dioxide/);
    const k = lapPT(["C₂H₅OH", "O₂"], ["CO₂", "H₂O"]), n = me / KL("C₂H₅OH");
    assert.ok(close(mo, (n * k[1] * KL("O₂"))) && close(mc, n * k[2] * KL("CO₂")), "số liệu khớp phương trình đốt cháy ethanol");
    const nuoc = tron(me + mo - mc, 6); assert.ok(close(nuoc, n * k[3] * KL("H₂O")), "khối lượng nước khớp phương trình"); coX(q, `= ${vn(nuoc)} (g)`); return nuoc; } },
  { id: "own", has: "Đặt lên cân một cốc giấm ăn và một gói nhỏ baking soda", right: (q) => {
    const [dau, sau] = so(q, /cân chỉ ([\d,]+) g\. .* cân chỉ ([\d,]+) g\./), giam = tron(dau - sau, 6);
    const [g] = so({ q: q.o[1] }, /giảm ([\d,]+) g/), [k] = so({ q: q.o[3] }, /khối lượng ([\d,]+) g\./);
    assert.ok(/không đúng/.test(q.o[0]) && /bình đậy kín/.test(q.o[2]), "ý a, c như dự kiến"); coX(q, `= ${vn(giam)} (g)`);
    return [false, close(g, giam), true, close(k, giam)]; } },
  /* ----- Bài 6: tính theo phương trình hoá học ----- */
  { id: "de1", has: "Hydrogen peroxide (H₂O₂) bị phân huỷ", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), ti = heSo(p, "O₂") / heSo(p, "H₂O₂");
    const [a1, a2] = so({ q: q.o[0] }, /hết ([\d,]+) mol H₂O₂ thì thu được ([\d,]+) mol O₂/), [b1, b2] = so({ q: q.o[1] }, /thu được ([\d,]+) mol O₂ cần phân huỷ hết ([\d,]+) mol H₂O₂/);
    const [d1, d2] = so({ q: q.o[3] }, /hết ([\d,]+) g H₂O₂ thì thu được ([\d,]+) g O₂/); assert.ok(/bảo toàn|bằng khối lượng H₂O₂ đã bị phân huỷ/.test(q.o[2]), "ý c theo định luật bảo toàn khối lượng");
    return [close(a2, a1 * ti), close(b2, b1 / ti), true, close(d2, (d1 / KL("H₂O₂")) * ti * KL("O₂"))]; } },
  { id: "de1", has: "g magnesium (Mg) trong dung dịch hydrochloric acid dư", right: (q) => {
    klDeCho(q); lamTron(q); dieuKien(q); const p = ptTrongDe(q), [m] = so(q, /hết ([\d,]+) g magnesium/), n = ((m / KL("Mg")) * heSo(p, "H₂")) / heSo(p, "Mg");
    coX(q, `n(H₂) = n(Mg) = ${vn(n)} mol`); return tron(V_MOL * n); } },
  { id: "de2", has: "một phản ứng tạo ra 35 g sản phẩm", right: (q) => {
    const [lt, H] = so(q, /tạo ra (\d+) g sản phẩm\. Thực tế phản ứng chỉ đạt hiệu suất (\d+)%/), tt = (lt * H) / 100;
    assert.deepEqual(q.o.slice(1), [lt + " g", vn((lt * 100) / H) + " g", vn(lt - tt) + " g"], "lựa chọn sai: lượng lí thuyết, chia cho hiệu suất, phần hao hụt"); return vn(tt) + " g"; } },
  { id: "de2", has: "g bột copper (Cu) trong không khí", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), [m] = so(q, /Nung nóng ([\d,]+) g bột copper/), n = ((m / KL("Cu")) * heSo(p, "CuO")) / heSo(p, "Cu");
    coX(q, `= ${vn(n)} mol`, `= ${KL("CuO")} (g/mol)`); return tron(n * KL("CuO"), 6); } },
  { id: "own", has: "mol khí hydrogen theo phương trình 2H₂ + O₂ → 2H₂O", right: (q) => {
    const p = ptTrongDe(q), [n] = so(q, /hết ([\d,]+) mol khí hydrogen/); return vn((n * heSo(p, "O₂")) / heSo(p, "H₂")) + " mol"; } },
  { id: "own", has: "Một xưởng tính được", right: (q) => {
    const [lt, H] = so(q, /cần (\d+) tấn nguyên liệu .* chỉ đạt (\d+)%/), [b] = so({ q: q.o[1] }, /dùng ([\d,]+) tấn/), [c] = so({ q: q.o[2] }, /cần (\d+) tấn/), [d] = so({ q: q.o[3] }, /thì (\d+) tấn/);
    assert.ok(/bằng 80% lượng tính theo phương trình/.test(q.o[0]) && H === 80, "ý a nói đúng nghĩa của hiệu suất"); coX(q, `= ${vn((lt * 100) / H)} (tấn)`);
    return [true, close(b, (lt * 100) / H), close(c, (lt * 100) / H), close(d, lt)]; } },
  { id: "own", has: "g khí hydrogen thì cần ít nhất bao nhiêu gam zinc", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), [m] = so(q, /thu được ([\d,]+) g khí hydrogen/), n = ((m / KL("H₂")) * heSo(p, "Zn")) / heSo(p, "H₂"); coX(q, `= ${vn(n)} mol`); return tron(n * KL("Zn"), 6); } },
  { id: "own", has: "g khí methane (CH₄) thì thu được", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), [m, tt] = so(q, /đốt ([\d,]+) g khí methane \(CH₄\) thì thu được ([\d,]+) g khí carbon dioxide/);
    const lt = ((m / KL("CH₄")) * heSo(p, "CO₂")) / heSo(p, "CH₄") * KL("CO₂"); coX(q, `= ${vn(lt)} (g)`); return tron((100 * tt) / lt, 6); } },
  /* ----- Bài 7: tốc độ phản ứng ----- */
  { id: "de1", has: "Hai cốc chứa cùng một lượng đá vôi dạng viên", right: (q) => {
    const d = docDoThi(q.svg), [c1, c2] = so(q, /cốc thứ nhất dung dịch hydrochloric acid ([\d,]+) M, cốc thứ hai dung dịch hydrochloric acid ([\d,]+) M/);
    assert.ok(d.dvT === "phút" && d.dvM === "g" && d.duong.length === 2, "hai đường A, B theo phút và gam");
    const [A, B] = ["A", "B"].map((t) => d.duong.find((x) => x.ten === t)), cuoi = (x) => x.p[x.p.length - 1][1];
    assert.ok(close(cuoi(A), cuoi(B)), "hai cốc cùng lượng đá vôi nên cuối cùng thoát ra cùng lượng khí");
    const nhanh = mTai(A, 1) > mTai(B, 1) ? "A" : "B"; assert.ok(mTai(A, 1) !== mTai(B, 1), "sau 1 phút hai đường khác nhau");
    coX(q, `đường A đã có ${vn(mTai(A, 1))} g khí, đường B mới có ${vn(mTai(B, 1))} g`);
    return `Đường ${nhanh} ứng với cốc acid ${vn(Math.max(c1, c2))} M, vì khí thoát ra nhanh hơn`; } },
  { id: "de2", has: "Bạn Hà làm bốn thí nghiệm", right: (q) => {
    const tn = [...q.q.matchAll(/\((\d)\) kẽm (viên|bột), acid ([\d,]+) M, (\d+) °C: (\d+) phút/g)].map((m) => ({ k: +m[1], dang: m[2], c: val(m[3]), t: +m[4], phut: +m[5] }));
    assert.equal(tn.length, 4, "đề ghi bốn thí nghiệm"); const T = (k) => tn.find((x) => x.k === k), khac = (a, b) => ["dang", "c", "t"].filter((f) => a[f] !== b[f]);
    assert.ok(/\(1\) xảy ra chậm nhất/.test(q.o[0]) && /\(1\) và \(3\).*chậm hơn/.test(q.o[1]) && /\(2\) với \(4\).*hai yếu tố/.test(q.o[2]) && /\(4\), kẽm tan hết nhanh hơn ở thí nghiệm \(1\) vì nhiệt độ/.test(q.o[3]), "bốn ý như dự kiến");
    return [T(1).phut === Math.max(...tn.map((x) => x.phut)), khac(T(1), T(3)).join() === "c" && (T(3).c > T(1).c) === (T(3).phut > T(1).phut),
      khac(T(2), T(4)).length === 2, khac(T(1), T(4)).join() === "t" && T(4).phut < T(1).phut]; } },
  { id: "own", has: "Khối lượng khí thoát ra trong 2 phút đầu gấp bao nhiêu lần", right: (q) => {
    const d = docDoThi(q.svg); assert.ok(d.duong.length === 1 && d.dvT === "phút" && d.dvM === "g", "một đường theo phút và gam");
    const [x] = d.duong, a = mTai(x, 2), b = mTai(x, 4) - mTai(x, 2); coX(q, `${vn(mTai(x, 4))} − ${vn(a)} = ${vn(b)}`); return tron(a / b, 6); } },
  /* ----- Bài 1: thiết bị ----- */
  { id: "de2", has: "Hình bên vẽ một dụng cụ thí nghiệm thông dụng", right: (q) => docBinh(q.svg) },
  { id: "own", has: "Muốn có bộ nguồn 4,5 V", right: (q) => { const [V, p] = [so(q, /bộ nguồn ([\d,]+) V/)[0], so(q, /nhiều pin loại ([\d,]+) V/)[0]]; assert.ok(close(2 * p, 3) && close(4 * p, 6), "hai pin 3 V, bốn pin 6 V như sách"); return V / p; } },
  /* ----- Bài 2: sơ đồ phản ứng ----- */
  { id: "de2", has: "mô tả phản ứng giữa khí hydrogen và khí chlorine", right: (q) => {
    const s = docPhanTu(q.svg); assert.deepEqual([s.trai.sort(), s.phai.sort()], [["Cl2", "H2"], ["ClH", "ClH"]], "sơ đồ đúng H₂ + Cl₂ → 2HCl");
    assert.ok(/chỉ có (\d+) phân tử/.test(q.o[3])); const [k] = so({ q: q.o[3] }, /chỉ có (\d+) phân tử/);
    return [s.ke("trai", "H").every((x) => x.join() === "H") && s.ke("phai", "H").every((x) => x.join() === "Cl"), s.dem("trai", "H") === s.dem("phai", "H"),
      s.ke("phai", "Cl").some((x) => x.includes("Cl")), s.phai.length === k]; } },
  /* ----- Chương II: acid, base, thang pH ----- */
  { id: "de1", has: "Chất nào sau đây là acid", right: (q) => { const a = q.o.filter((o) => LOAI[o] === "acid"); assert.ok(q.o.every((o) => o in LOAI), "chất có trong LOAI"); assert.equal(a.length, 1, "đúng một acid"); return a[0]; } },
  { id: "de1", has: "Cho một mẩu aluminium (Al) vào ống nghiệm", right: (q) => {
    const [, f] = /công thức (\S+)\.$/.exec(q.o[2]), ct = congThuc(f); assert.ok(ct.Al * 3 === (ct.S) * 2 && ct.O === 4 * ct.S, "muối aluminium sulfate theo hoá trị Al (III), SO₄ (II)");
    const [, kl] = /bằng mẩu (\w+) thì không có bọt khí/.exec(q.o[3]); assert.ok(/bọt khí hydrogen/.test(q.o[0]) && /thay thế nguyên tử hydrogen/.test(q.o[1]), "ý a, b như dự kiến");
    return [TAC_DUNG_ACID.aluminium, true, f === "Al₂(SO₄)₃", !TAC_DUNG_ACID[kl]]; } },
  { id: "de1", has: "g zinc (Zn) tác dụng hết với dung dịch sulfuric acid", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), [m] = so(q, /Cho ([\d,]+) g zinc/), n = ((m / KL("Zn")) * heSo(p, "ZnSO₄")) / heSo(p, "Zn"); coX(q, `= ${KL("ZnSO₄")} (g/mol)`); return tron(n * KL("ZnSO₄"), 6); } },
  { id: "de1", has: "Trên thang pH ở hình bên", right: (q) => {
    const ph = docPH(q.svg), ten = [...q.q.matchAll(/([A-F]) – ([^,.]+)/g)].map((m) => m[1]);
    assert.deepEqual(ten, Object.keys(ph).sort(), "đề ghi tên đủ các mẫu trong hình"); Object.entries(ph).forEach(([t, v]) => coX(q, `${t} (pH = ${v})`));
    return Object.values(ph).filter((v) => v < 7).length; } },
  { id: "de1", has: "dung dịch sodium hydroxide 0,25 M để trung hoà", right: (q) => {
    const p = ptTrongDe(q), [cb, Va, ca] = so(q, /sodium hydroxide ([\d,]+) M để trung hoà vừa đủ ([\d,]+) mL dung dịch hydrochloric acid ([\d,]+) M/);
    const n = ((ca * Va) / 1000) * heSo(p, "NaOH") / heSo(p, "HCl"); coX(q, `= ${vn(n)} mol`); return tron((n / cb) * 1000, 6); } },
  { id: "de2", has: "hỗn hợp bột iron (Fe) và copper (Cu)", right: (q) => {
    klDeCho(q); const p = ptTrongDe(q), [mhh, mh] = so(q, /Ngâm ([\d,]+) g hỗn hợp .* tạo ra ([\d,]+) g khí hydrogen/), n = ((mh / KL("H₂")) * heSo(p, "Fe")) / heSo(p, "H₂");
    assert.ok(!TAC_DUNG_ACID.copper && q.q.includes("copper không tác dụng với acid này"), "đề nói copper không tác dụng"); coX(q, `= ${vn(n * KL("Fe"))} (g)`); return tron(mhh - n * KL("Fe"), 6); } },
  { id: "de2", has: "Base nào sau đây là kiềm", right: (q) => { const t = q.o.filter((o) => TAN[o]); assert.ok(q.o.every((o) => o in TAN), "base có trong TAN"); assert.equal(t.length, 1, "đúng một base tan"); return t[0]; } },
  { id: "de2", has: "Dùng máy đo pH đo bốn dung dịch X, Y, Z, T", right: (q) => {
    const ph = Object.fromEntries([...q.q.matchAll(/([XYZT]) có pH = (\d+)/g)].map((m) => [m[1], +m[2]])); assert.equal(Object.keys(ph).length, 4, "đề cho pH bốn dung dịch");
    // không ghi “cùng nồng độ”: X có pH = 2 thì nồng độ từ khoảng 0,005 M, sodium hydroxide cùng nồng độ có pH lớn hơn 11 (lượt rà độc lập)
    assert.ok(!/cùng nồng độ/.test(q.q + " " + q.x), "đề, lời giải không ghi cùng nồng độ");
    assert.ok(/^Dung dịch Y có tính acid mạnh hơn dung dịch X/.test(q.o[0]) && /Z không làm giấy quỳ tím đổi màu/.test(q.o[1]) && /T có thể là dung dịch sodium hydroxide/.test(q.o[2]) && /Trộn X với T/.test(q.o[3]), "bốn ý như dự kiến");
    return [ph.Y < 7 && ph.X < 7 && ph.Y < ph.X, ph.Z === 7, ph.T > 7 && TAN.NaOH, ph.X < 7 && ph.T > 7]; } },
  { id: "de2", has: "Rót từ từ dung dịch sodium hydroxide 8%", right: (q) => {
    klDeCho(q); const [m, c, cb] = so(q, /chứa (\d+) g dung dịch hydrochloric acid ([\d,]+)%\. Rót từ từ dung dịch sodium hydroxide (\d+)%/);
    const n = (m * c) / 100 / KL("HCl"); assert.ok(canBang("NaOH + HCl → NaCl + H₂O")); coX(q, `= ${vn(n)} (mol)`); return tron((n * KL("NaOH") * 100) / cb, 6); } },
  { id: "own", has: "HCl, H₂SO₄, H₃PO₄, NaOH, H₂O", right: (q) => {
    const [, b1, b2, b3] = /^(\S+), (\S+) và (\S+) đều là acid\.$/.exec(q.o[1]), [k] = so({ q: q.o[2] }, /có (\d+) nguyên tử hydrogen/);
    assert.ok(/^NaOH là acid/.test(q.o[0]) && /^Nước \(H₂O\) là một acid/.test(q.o[3]), "ý a, d như dự kiến");
    return [LOAI.NaOH === "acid", [b1, b2, b3].every((f) => LOAI[f] === "acid"), congThuc("H₃PO₄").H === k, LOAI["H₂O"] === "acid"]; } },
  { id: "own", has: "Một chai chứa đúng 1 L sulfuric acid đặc", right: (q) => { const [m] = so(q, /khối lượng khoảng ([\d,]+) kg \(không tính vỏ chai\)/), r = m / 1; assert.ok(r > 1.5 && r < 2.2, "gần gấp hai lần"); return "Sulfuric acid đặc nặng gần gấp hai lần nước"; } },
  { id: "own", has: "g aluminium (Al) trong dung dịch hydrochloric acid dư", right: (q) => {
    klDeCho(q); lamTron(q); dieuKien(q); const p = ptTrongDe(q), [m] = so(q, /hết ([\d,]+) g aluminium/), n = ((m / KL("Al")) * heSo(p, "H₂")) / heSo(p, "Al"); coX(q, `= ${vn(n)} (mol)`); return tron(V_MOL * n); } },
  { id: "own", has: "Máu của người khoẻ mạnh có pH khoảng", right: (q) => { const [a, b] = so(q, /pH khoảng ([\d,]+) – ([\d,]+)\./); assert.ok(a > 7 && b < 8, "pH lớn hơn 7 một chút"); return "base rất yếu"; } },
  { id: "own", has: "Kim loại M có hoá trị III", right: (q) => { const hoaTri = ["", "I", "II", "III"].indexOf(/hoá trị (I{1,3})\./.exec(q.q)[1]); return "M" + (hoaTri > 1 ? "(OH)" + chiSo(hoaTri) : "OH"); } },
  { id: "own", has: "Một viên thuốc kháng acid chứa", right: (q) => {
    klDeCho(q); assert.equal(q.unit, "mg", "đáp án tính bằng miligam");
    const p = ptTrongDe(q), [mg] = so(q, /chứa ([\d,]+) mg Mg\(OH\)₂/), n = ((mg / 1000 / KL("Mg(OH)₂")) * heSo(p, "HCl")) / heSo(p, "Mg(OH)₂");
    coX(q, `= ${KL("Mg(OH)₂")} (g/mol)`, `= ${vn(n)} (mol)`); return tron(n * KL("HCl") * 1000, 6); } },
];

let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, S[c.id], at + ": câu nằm ở đề " + q.src);
  try {
    const want = c.right(q), got = q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.o[0];
    if (q.type === "num") assert.ok(close(got, want, 1e-9), "đáp án " + got + ", tính được " + want);
    else assert.strictEqual(JSON.stringify(got), JSON.stringify(want), "đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
    if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), "lựa chọn sai trùng đáp án đúng");
  } catch (e) { e.message = at + ": " + e.message; throw e; }
  assert.ok(!daKiem.has(q), at + ": câu đã có mục kiểm tra khác");
  daKiem.add(q); n++;
});
// câu trả lời bằng số và câu có hình nào cũng phải được tính lại, đọc lại ở trên; hình qua bộ lọc của app, chữ trong hình vừa khung
kho.filter((q) => q.svg || q.type === "num").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
// phương trình hoá học nào ghi trong đề bài, lựa chọn, lời giải cũng đã cân bằng (trừ lựa chọn sai của câu lập phương trình)
kho.forEach((q) => [q.q, q.x].concat(q.type === "tf4" ? q.o : []).forEach((s) => [...String(s).matchAll(new RegExp(RE_PT.source, "g"))].forEach((m) => assert.ok(canBang(m[1]), "phương trình chưa cân bằng: " + m[1]))));
const hinh = kho.filter((q) => q.svg);
hinh.forEach((q) => { assert.deepEqual(Quiz.svg(q.svg).problems, [], "hình bị lọc: " + q.q.slice(0, 50)); chuHinh(q.svg, q.q.slice(0, 40)); });
// bộ đọc hình, bộ tính bắt được hình, đề cố ý viết sai
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, d) => Object.assign({}, q, d);
  const ph = cau("Trên thang pH ở hình bên");
  // dời mũi tên D (pH = 7) sang vạch 5 thì đếm được 4 mẫu có tính acid
  assert.equal(docPH(ph.svg.replace("154,48 148,38 160,38", "110,48 104,38 116,38").replace('<text x="154" y="32"', '<text x="110" y="32"')).D, 5, "thang pH: dời mũi tên D");
  assert.equal(Object.values(docPH(ph.svg.replace("154,48 148,38 160,38", "110,48 104,38 116,38").replace('<text x="154" y="32"', '<text x="110" y="32"'))).filter((v) => v < 7).length, 4);
  assert.throws(() => docPH(ph.svg.replace("66,48 60,38 72,38", "75,48 69,38 81,38").replace('<text x="66" y="32"', '<text x="75" y="32"')), /vạch/);
  const sd = cau("mô tả phản ứng giữa khí hydrogen và khí chlorine");
  assert.throws(() => tim("mô tả phản ứng giữa khí hydrogen và khí chlorine").right(sua(sd, { svg: sd.svg.replace(/(<circle cx="276" cy="50" r="10"[^>]*\/><text x="276" y="54.5"[^>]*>)H</, "$1Cl<") })), /sơ đồ đúng/);
  const dt = cau("Hai cốc chứa cùng một lượng đá vôi dạng viên");
  assert.throws(() => docDoThi(dt.svg.replace(/(<polyline points="54,190 )84,110/, "$190,110")), /nút lưới/);
  assert.throws(() => tim("Hai cốc chứa cùng một lượng đá vôi dạng viên").right(sua(dt, { svg: dt.svg.replace(/ 294,30" fill="none" stroke="ink"/, ' 294,70" fill="none" stroke="ink"').replace("234,30 294,70", "234,70 294,70") })), /cùng lượng khí|không giảm/);
  const bt = cau("Hình bên vẽ một dụng cụ thí nghiệm thông dụng");
  assert.throws(() => docBinh(bt.svg.replace("84,20 84,64 34,170 166,170 116,64 116,20", "84,20 84,64 70,170 130,170 116,64 116,20")), /loe|đáy|chất lỏng/);
  assert.ok(canBang("Fe₂O₃ + 3CO → 2Fe + 3CO₂") && !canBang("Fe₂O₃ + CO → 2Fe + CO₂") && canBang("2Na + 2H₂O → 2NaOH + H₂"), "bộ cân bằng phương trình");
  assert.deepEqual(lapPT(["Fe(OH)₃"], ["Fe₂O₃", "H₂O"]), [2, 1, 3]); assert.deepEqual(lapPT(["C₃H₈", "O₂"], ["CO₂", "H₂O"]), [1, 5, 3, 4]); assert.deepEqual(lapPT(["Al", "H₂SO₄"], ["Al₂(SO₄)₃", "H₂"]), [2, 3, 1, 3]);
  assert.throws(() => chuHinh(ph.svg.replace('font-size="13"', 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 8 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (CO₂, Ca(OH)₂), không viết CO2
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên chất, thuật ngữ như sách in năm 2026 (acid, base, oxide, tên IUPAC; khối lượng nguyên tử tính bằng amu)
    assert.ok(!/(?<![\p{L}])(?:oxi|oxit|axit|bazơ|hiđroxit|hiđro|hidro|cacbon|nitơ|clo|canxi|magie|photpho|silic|natri|kali|liti|bari|nguyên tử khối|phân tử khối|đvC|đktc|22,4 L\/mol)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, thuỷ, tuỳ, hoà…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/(?<![\d,])\d{4,}/.test(s.replace(/\b(?:19|20)\d\d\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ; Chương III, IV không thuộc phạm vi (không công thức áp suất, moment)
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|áp suất chất lỏng|moment|đòn bẩy|khối lượng riêng)(?![\p{L}])/iu.test(s), at + ": điều ngoài phạm vi hay đơn vị hành chính cũ: " + s);
  });
});

/* ---------- mức độ, ma trận, phần ---------- */
// 9 chủ đề theo thứ tự bài của sách: [chữ chủ đề, số bài]; đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung), tên bài như mục lục
const CHU_DE = [["Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm", 1], ["Phản ứng hoá học", 2], ["Mol và tỉ khối chất khí", 3],
  ["Dung dịch và nồng độ", 4], ["Định luật bảo toàn khối lượng và phương trình hoá học", 5], ["Tính theo phương trình hoá học", 6],
  ["Tốc độ phản ứng và chất xúc tác", 7], ["Acid", 8], ["Base. Thang pH", 9]];
const TEN_BAI = CHU_DE.map((c) => c[0]);
CHU_DE.forEach(([t, b], i) => assert.ok(b === i + 1, "chủ đề " + (i + 1) + " theo Bài " + (i + 1) + ": " + t));
CHU_DE.forEach(([t]) => assert.ok(t in ck1.pool.matrix, "chủ đề phải đúng chữ của kho cuối kì I: " + t));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/khoa-hoc-tu-nhien-8/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); TEN_BAI.forEach((t, i) => assert.ok(md.includes("Bài " + (i + 1) + ". " + t + " |"), "tên Bài " + (i + 1) + " như mục lục trong README của sách: " + t)); }
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), pool.n, "tổng ma trận bằng n");
assert.ok(cells.every((v) => v.every((k) => k <= 2)), "mỗi ô rút nhiều nhất 2 câu");
assert.deepEqual(Object.keys(M), CHU_DE.map((c) => c[0]), "chủ đề theo thứ tự bài của sách");
// hai đề cố định chia đúng ma trận (ô nào cũng có gấp đôi số câu ô đó rút); câu riêng chỉ ở ô có rút, có ở mọi chủ đề, theo thứ tự chủ đề
[S.de1, S.de2].forEach((id) => {
  assert.deepEqual([...new Set(cauCua(id).map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, đúng thứ tự");
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => cauCua(id).filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
});
assert.deepEqual([...new Set(mine.map((q) => q.topic))], Object.keys(M), "câu riêng có ở mọi chủ đề, theo thứ tự chủ đề");
mine.forEach((q) => assert.ok(M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + q.q.slice(0, 50)));
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 8 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần); lời giao việc:
// mỗi chủ đề Bài 1–4 có ít nhất 4 câu mới, Bài 5–9 ít nhất 7 câu mới
const cauKhtn8 = BANKS.filter((b) => b.file === "8-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
const soCau = CHU_DE.map(([t]) => [t, new Set(cauKhtn8.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
CHU_DE.forEach(([t, b]) => { const moi = kho.filter((q) => q.topic === t).length; assert.ok(moi >= (b <= 4 ? 4 : 7), `chủ đề “${t}” có ${moi} câu mới, lời giao việc cần ít nhất ${b <= 4 ? 4 : 7}`); });
// số câu mỗi phần đúng như lời dặn của đề; lớp 8 không có đề chung của Sở
const PHAN = [["Bài 1", 1, 1], ["Chương I", 2, 7], ["Chương II", 8, 9]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, k]) => k >= a && k <= b).map(([t]) => sum(M[t])))]);
[S.de1, S.de2].forEach((id) => theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(${a === b ? "" : `Bài ${a}–${b}: `}[^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu")));
assert.ok(bank(S.own).note.includes("mỗi lần rút " + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu mỗi phần");
assert.ok(bank(S.own).note.includes(theoPhan.map(([ten, a, b]) => ten + (a === b ? "" : ` (Bài ${a}–${b})`)).join(", ")), "lời dặn của đề ngẫu nhiên ghi phạm vi từng phần");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 8)"));
// ba mã gắn vào kì thi giữa học kì I lớp 8; phạm vi KHTN của kì thi ghi Bài 1–9
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l8");
  assert.ok(gk1 && gk1.grades.includes(8), "có kì thi gk1-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l8 gắn " + id));
  assert.ok(/KHTN: Bài 1–9 /.test(gk1.scope), "phạm vi KHTN của gk1-l8: Bài 1–9"); }

/* ---------- dạng câu ---------- */
assert.ok(kho.every((q) => ["mc", "tf4", "num"].includes(q.type)), "chỉ dùng nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn bằng số (khung Công văn 7991), không có tự luận");
[S.de1, S.de2, S.own].forEach((id) => {
  assert.ok(cauCua(id).filter((q) => q.type === "tf4").length >= 4, id + ": ít nhất 4 câu đúng/sai 4 ý");
  assert.ok(cauCua(id).filter((q) => q.type === "num").length >= 3, id + ": ít nhất 3 câu trả lời bằng số");
});
const kieu = {};
kho.filter((q) => q.type === "tf4").forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án (ý của câu đúng/sai giữ thứ tự a, b, c, d)
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau
kho.filter((q) => q.type === "mc").forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba, cả hai không dưới một phần sáu số câu nhiều lựa chọn của
// mỗi phần (học sinh không loại được hai đầu mà đoán)
const daiNgan = [S.de1, S.de2, S.own].map((id) => {
  const mcs = cauCua(id).filter((q) => q.type === "mc" && new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const dai = mcs.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(dai * 3 <= mcs.length && ngan * 3 <= mcs.length, `${id}: đáp án đúng dài nhất ở ${dai}, ngắn nhất ở ${ngan} trên ${mcs.length} câu nhiều lựa chọn`);
  assert.ok((dai + ngan) * 6 >= mcs.length, `${id}: đáp án đúng dài nhất hay ngắn nhất ở ${dai + ngan}/${mcs.length} câu nhiều lựa chọn, cần từ một phần sáu`);
  return `${dai} + ${ngan}/${mcs.length}`;
});
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi một lựa chọn sai cũng có chữ đó; nhãn tách thành từng cặp hai
// chữ liền nhau (bỏ cặp có chữ nối), như tests/soat-nhap.js
{ const tuThuong_ = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—/]/g, " ").split(/\s+/).filter(Boolean);
  const NOI = /(^| )(trong|của|các|và|ở|về|với|số|lên|giữa|từ|đến|năm|nay|sau)( |$)/u;
  kho.filter((q) => q.type === "mc").forEach((q) => {
    const c = tuThuong_(q.topic), cap = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !NOI.test(w));
    cap.forEach((w) => { const co = q.o.map((o) => (" " + tuThuong_(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `đáp án “${q.o[0]}” là lựa chọn duy nhất có chữ “${w}” của nhãn chủ đề`); });
  }); }

/* ---------- rút thử ---------- */
const thu = (hist) => {
  const d = Quiz.draw(pool, hist);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, pool.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
  return d;
};
const seen = new Set();
for (let k = 0; k < 400; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
assert.ok(mine.every((q) => seen.has(Quiz.key(q))), "400 lần rút thử phải gặp đủ các câu riêng");
// học sinh đã làm hết một đề cố định: lần rút sau không lấy lại câu của đề đó
pool.pool.from.forEach((id) => { const done = new Set(bank(id).questions.map(Quiz.key)); for (let k = 0; k < 30; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });

/* ---------- đề bài không trùng câu nào khác trong data/banks/8-khtn.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "8-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; cách tách chuỗi như tests/soat-nhap.js) ----------
   (1) Giữa mọi cặp câu của kho và lời dặn của ba đề: đề ngẫu nhiên rút chung câu của mọi chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề,
   nên cặp nào cũng có thể cùng hiện. (2) Giữa câu cùng chủ đề của kho này và kho cuối kì I, cả hai chiều (đề “Ôn chủ đề”). Đáp án là số
   nguyên từ 10 hay số thập phân: tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”, “năm”; số đứng ngay trước một phép
   tính là thừa số, số hạng, không tính), không được có. Đáp án bằng chữ (lựa chọn đúng) tách thành chuỗi 3 từ liền nhau (đáp án từ 3 từ trở
   xuống thì lấy cả đáp án), bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn (CUM_CHUNG); chuỗi có ở đề bài, lựa chọn, lời
   giải, chữ trong hình của câu kia thì in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM (trong kho), DA_XEM_CHU_DE (với kho cuối kì I). Dòng
   ghi như tests/soat-nhap.js: “B → A: chuỗi” (B là câu có chữ, A là câu có đáp án). */
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, S.own + "#" + (i + 1)));
[...ck1.pool.from, ck1.id].forEach((id) => kho1.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id + "#" + (i + 1))));
const LOI_DAN = [S.de1, S.de2, S.own].map((id) => ({ q: bank(id).note, x: "", note: true, ten: id + " lời dặn" }));
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const KQ = /(?:=|(?:^|[\s(])(?:là|bằng|được|năm))\s+([−-]?\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,]|\/|\s*[·+−×:](?:\s|\d|\())/gu;
const giaTri = (s) => parseFloat(String(s).replace(/\s/g, "").replace("−", "-").replace(",", "."));
// chuỗi 3 từ chung của môn, có ở nhiều câu (không tính khi đáp án dài hơn 3 từ)
const CUM_CHUNG = ["dung dịch hydrochloric acid", "dung dịch sulfuric acid", "khí carbon dioxide", "khí hydrogen thoát", "hydrogen thoát ra", "phản ứng hoá học"];
const dapAn = (q) => {
  if (q.type === "num") return { so: Number.isInteger(q.ans) && q.ans < 10 ? [] : [q.ans], chu: [] };
  if (q.type !== "mc") return { so: [], chu: [] };
  const a = String(q.o[0]).trim(), m = /^(\d{1,3}(?: \d{3})*(?:,\d+)?) [^\d\s]+$/.exec(a);
  if (m) { const v = giaTri(m[1]); return { so: Number.isInteger(v) && v < 10 ? [] : [v], chu: [tuCua(a).join(" ")] }; }
  const c3 = cum3(a), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
  return { so: [], chu: [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.includes(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2) };
};
const doLo = (cap) => {
  const lo = [], chuLo = [];
  cap.forEach(([A, B]) => {
    const da = dapAn(A); if (!da.so.length && !da.chu.length) return;
    const T = B.note ? [B.q] : chuCau(B), TT = " " + T.map((s) => tuCua(s).join(" ")).join(" | ") + " ", at = `${tenCau(B)} → ${tenCau(A)}: `;
    const kq = T.flatMap((s) => [...String(s).matchAll(KQ)].map((x) => giaTri(x[1])));
    da.so.filter((v) => kq.some((x) => close(x, v))).forEach((v) => lo.push(at + vn(v)));
    da.chu.filter((c) => TT.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
  });
  return { lo: [...new Set(lo)], chuLo: [...new Set(chuLo)] };
};
const capKho = kho.flatMap((A) => kho.concat(LOI_DAN).filter((B) => B !== A).map((B) => [A, B]));
const { lo: loDA, chuLo } = doLo(capKho);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N8-gk1-khtn): câu trộn khí nitrogen với khí hydrogen chỉ dùng “khí hydrogen (H₂)” làm số liệu, không cho biết 1 g khí nào
// chiếm thể tích lớn nhất.
const DA_XEM = [
  "khtn8-gk1-de1#8 → khtn8-gk1-de2#7: khí hydrogen h₂",
];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// đề “Ôn chủ đề”: câu cùng chủ đề của kho này và kho cuối kì I, cả hai chiều
const capCD = kho.flatMap((A) => kho1.filter((B) => B.topic === A.topic).flatMap((B) => [[A, B], [B, A]]));
const loCD = doLo(capCD);
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho này và kho cuối kì I (xem tay):\n" + loCD.chuLo.join("\n"));
const DA_XEM_CHU_DE = [
];
assert.deepEqual(loCD.chuLo.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD.lo, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 13”, “là 3,72”, cụm của đáp án bằng chữ; số đứng trước phép tính không lộ
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Phản ứng nào sau đây xảy ra nhanh nhất");
  const thuLo = (A, B) => { const r = doLo([[A, B]]); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(thuLo(tim("Đốt cháy khí propane (C₃H₈) trong oxygen"), gia(khac, "Ví dụ tổng = 13.")), ["13"]);
  assert.deepEqual(thuLo(tim("g magnesium (Mg) trong dung dịch hydrochloric acid dư"), gia(khac, "Thể tích là 3,72 L.")), ["3,72"]);
  assert.deepEqual(thuLo(tim("Máu của người khoẻ mạnh"), gia(khac, "Máu có tính base rất yếu.")), ["base rất yếu"]);
  assert.deepEqual(thuLo(tim("Đốt cháy khí propane (C₃H₈) trong oxygen"), gia(khac, "Ví dụ 13 · 2 = 26.")), []); }

/* ---------- không lặp kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung): đáp án (lựa chọn đúng, đáp số) không trùng đáp án câu cùng chủ đề
   của kho đó; đề bài không chung chuỗi 6 từ với đề bài câu nào của kho đó (gọi sau khi định nghĩa khongDau, chuoi ở phần so sách). ---------- */
kho.forEach((q) => kho1.filter((p) => p.topic === q.topic).forEach((p) => {
  if (q.type === "mc" && p.type === "mc") assert.notEqual(gocChu(q.o[0]), gocChu(p.o[0]), `${ten.get(q)} trùng đáp án với ${ten.get(p)}`);
  if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), `${ten.get(q)} trùng đáp án số với ${ten.get(p)}`);
}));
const soCK1 = () => {
  const deCK1 = kho1.map((q) => " " + khongDau(q.q) + " ");
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => deCK1.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 8 cuối kì I");
};

/* ---------- không gần trùng câu của kho KHTN 7, KHTN 9 và các kho KHTN 8 khác (lời giao việc; Rút ra N25, như tests/khtn7-gk1.js): đề bài
   cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Cặp từ
   tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "khối lượng mol", "làm tròn kết quả đến chữ số thập phân thứ hai", "ở 25 °c và 1 bar", "dung dịch hydrochloric acid", "dung dịch sodium hydroxide", "dung dịch sulfuric acid"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  // câu của các đề cố định và câu riêng của các đề ngẫu nhiên trong ba file, trừ kho này
  const tenKhac = new Map();
  BANKS.filter((b) => ["7-khtn.js", "9-khtn.js", "8-khtn.js"].includes(b.file) && !/^khtn8-gk1-/.test(b.id)).forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q, i) => tenKhac.set(q, b.id + "#" + (i + 1))));
  const khac = [...tenKhac.keys()];
  ["7-khtn.js", "9-khtn.js"].forEach((f) => assert.ok(khac.some((q) => BANKS.some((b) => b.file === f && b.questions.includes(q))), "có kho " + f + " để so"));
  assert.ok(khac.some((q) => BANKS.some((b) => b.id.startsWith("khtn8-ck1-de") && b.questions.includes(q))), "có kho KHTN 8 cuối kì I để so");
  const ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${tenKhac.get(p) || p.q.slice(0, 40)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 7, KHTN 9, KHTN 8 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 7, KHTN 9 hay kho KHTN 8 khác");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, cách hỏi chung, điều kiện 25 °C và 1 bar, lời dặn làm tròn, cách cho khối lượng mol) thay bằng dấu ngăn, tên riêng nhiều chữ (GOP)
   gộp thành một từ trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng của một câu (số thập phân, số lớn hơn 40, trừ 100,
   1 000, 60, 90, 180, 360 và số có ở từ 5% số trang) không có từ ba số cùng ở một trang của KHTN 8 (dò bối cảnh, số liệu của bài tập, ví dụ
   trong sách; DO_SACH=1 in các trang có từ hai số chung để xem). */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/khtn7-ck1.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n = Math.max(0, w.length - k + 1), H = new Float64Array(n);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H;
  };
  const co = (H, h) => { let l = 0, r = H.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H[m] === h) return true; if (H[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...TEN_BAI, "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "nào sau đây", "làm tròn kết quả đến chữ số thập phân thứ hai", "ở 25 °C và 1 bar", "khối lượng mol",
  "dung dịch hydrochloric acid", "dung dịch sodium hydroxide", "dung dịch sulfuric acid loãng", "theo định luật bảo toàn khối lượng", "định luật bảo toàn khối lượng", "tính theo phương trình"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
// tên riêng nhiều chữ gộp thành một từ (sau khi bỏ cụm chung)
const GOP = [];
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP.forEach((g) => { const a = " " + khongDau(g) + " ", b = " " + khongDau(g).replace(/ /g, "") + " "; while (t.includes(a)) t = t.replace(a, b); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
soCK1();
if (SACH.length) {
  assert.ok(SACH.some((f) => /khoa-hoc-tu-nhien-8/.test(f)), "OnUp-Book có Khoa học tự nhiên 8");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chuCau(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((d) => chuoi(d.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${d.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của KHTN 8
  const trang = fs.readFileSync(SACH.find((f) => /khoa-hoc-tu-nhien-8/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  const dfSo = {}; trang.forEach((p) => p.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 40 && ![100, 1000, 60, 90, 180, 360].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s = soRieng(q); return trang.map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [
    // trang 132 là Bảng 32.3 (thành phần dinh dưỡng của thức ăn, Bài 32), trang 187 là Bài 45 (Sinh quyển): số trùng tình cờ với khối lượng mol, số mol, số gam của câu
    "khtn8-gk1-de1#7 ~ trang 132: 44; 48; 64 (câu có 3 số)",
    "khtn8-gk1-de1#11 ~ trang 132: 64; 0,3; 160 (câu có 7 số)",
    "khtn8-gk1-de1#15 ~ trang 132: 0,5; 0,1; 1,6 (câu có 5 số)",
    "khtn8-gk1-de2#11 ~ trang 187: 200; 500; 45 (câu có 4 số)",
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả các kho KHTN 8 cuối kì I, giữa kì II,
   cuối năm và câu riêng của các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn8-gk1-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; câu chấm tự động mỗi chủ đề (cả các kho KHTN 8 khác): " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất + ngắn nhất ở " + daiNgan.join(", ") + " câu nhiều lựa chọn.");
console.log("MATH OK");
