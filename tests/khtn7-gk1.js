// Kiểm tra ngân hàng KHTN 7 giữa kì I của Phiên N7-gk1-khtn (data/banks/7-khtn.js: hai đề cố định khtn7-gk1-de1, khtn7-gk1-de2 và các
// câu riêng của đề ngẫu nhiên khtn7-gk1-ngau-nhien; Khoa học tự nhiên 7, Bài 1–11), theo mẫu tests/khtn7-ck1.js, tests/khtn9-gk1.js,
// tests/khtn7-gk2.js. Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 7; số câu mỗi phần (Bài 1,
// Chương I, II, Chương III) so với lời dặn (note) của đề.
// Câu có phép tính, câu có hình và câu đúng/sai 4 ý có số liệu được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề
// ghi ở id); đáp án tính bằng code (so với ans, o[0] hoặc a) theo bảng nguyên tố ghi trong script (số proton, khối lượng nguyên tử như
// Bảng 3.1 của sách, số electron từng lớp, chu kì, nhóm, hoá trị như Bảng 7.2, 7.3): số hạt trong nguyên tử, khối lượng nguyên tử, nguyên
// tố theo số proton, vị trí trong bảng tuần hoàn, kí hiệu và tên nguyên tố, khối lượng phân tử, công thức theo quy tắc hoá trị, phần trăm
// khối lượng, công thức theo phần trăm và khối lượng phân tử, ion tạo thành khi nhường, nhận electron; tốc độ, quãng đường, thời gian (đổi
// đơn vị), quy tắc “3 giây”. Hình đọc lại: mô hình sắp xếp electron, ô nguyên tố (khớp Bảng 3.1), sơ đồ liên kết cộng hoá trị (electron
// riêng trên vòng lớp ngoài cùng, electron dùng chung ở phần chung của hai vòng; số cặp dùng chung, số electron lớp ngoài cùng sau khi liên
// kết), đồ thị quãng đường – thời gian (số trên hai trục cách đều, điểm gãy ở nút lưới; đường có thể bắt đầu trên trục thời gian khi xe
// khởi hành sau); chữ trong hình cỡ từ 13, nằm trong khung, không đè nhau. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm tra.
// Rồi: chữ như sách in năm 2026 (công thức có chữ số dưới dòng, tên chất như sách, amu, “hoá”, “thuỷ”, số ngăn hàng nghìn, dấu phẩy thập
// phân), mức độ và ma trận (11 chủ đề đúng chữ chủ đề của kho cuối kì I, theo tên Bài 1–11 trong mục lục; hai đề cố định đúng ma trận, câu
// riêng chỉ ở ô có rút; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 7), dạng câu theo khung Công văn 7991 (mỗi
// phần ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp trong kho, ít nhất 3 câu trả lời bằng số), đáp án đúng không dài hơn hẳn lựa chọn sai
// và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và không dưới một phần sáu) số câu nhiều lựa chọn của mỗi phần, không là
// lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử nhiều lần (đúng ma trận, gặp đủ câu riêng; đã làm hết một đề cố định thì không rút lại
// câu của đề đó), đề bài không trùng câu nào trong data/banks/7-khtn.js, không gần trùng câu của 6-khtn.js, 8-khtn.js, các kho KHTN 7 khác
// (cặp từ liền nhau chung); với kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung): đáp án không trùng, đề bài không chung chuỗi 6 từ;
// dò lộ đáp án giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn,
// giữa câu cùng chủ đề của kho này và kho cuối kì I (cả hai chiều); nếu có ../OnUp-Book: so mọi trường chữ, cả chữ trong hình và lời dặn,
// với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang KHTN 7 (không trang nào có từ ba số hiếm của
// một câu), so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). DA_XEM, DA_XEM_CHU_DE ghi dòng dò lộ đã xem tay (cả dòng của
// tests/soat-nhap.js). Mô tả script: tests/README.md, mục 3, “Lớp 7”.
// Chạy: node tests/khtn7-gk1.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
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
const pool = BANKS.find((b) => b.pool && /^khtn7-gk1-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn7-gk1");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn7-gk1-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
// kho KHTN 7 cuối kì I cùng môn: đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho
const ck1 = BANKS.find((b) => b.pool && /^khtn7-ck1-/.test(b.id));
assert.ok(ck1, "thiếu kho cuối kì I khtn7-ck1 để so");
const kho1 = ck1.questions;
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "4,5" → 4.5
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); }; // 1500 → "1 500", 0.25 → "0,25"
const RAD = Math.PI / 180;

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { x: +a.x, y: +a.y, t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];
const same = (p, q, e = 1e-6) => close(p[0], q[0], e) && close(p[1], q[1], e);
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const huong = (a, b) => { const L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
const cheo = (u, v) => u[0] * v[1] - u[1] * v[0];
// góc (độ) giữa một tia có hướng u và đường thẳng có hướng n (pháp tuyến)
const gocVoi = (u, n) => Math.acos(Math.min(1, Math.abs(u[0] * n[0] + u[1] * n[1]))) / RAD;
// mũi tên tam giác: điểm đầu tiên là đỉnh; mũi tên nằm trên đoạn [a, b] và chỉ theo chiều a → b
const chiTheo = (dau, a, b) => { const u = huong(a, b), [ngon, b1, b2] = dau, giua = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
  return Math.abs(cheo(u, [ngon[0] - a[0], ngon[1] - a[1]])) < 1 && (ngon[0] - giua[0]) * u[0] + (ngon[1] - giua[1]) * u[1] > 0; };
// ước khung chữ (Noto Sans; chữ đậm rộng hơn), như tests/toan7-ck1.js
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
const ganNhat = (T, p, re) => { const ds = T.filter((t) => re.test(t.t)); assert.ok(ds.length, "thiếu chữ " + re); return ds.reduce((x, t) => (dist(tamChu(t), p) < dist(tamChu(x), p) ? t : x)).t; };

/* Mô hình sắp xếp electron (như hình của sách): các lớp electron là đường tròn đồng tâm không tô (muted), hạt nhân là hình tròn tô sun-soft
   ở tâm (có thể ghi “+Z”), electron là chấm tròn tô acc nằm trên một lớp. Trả về số electron từng lớp (từ trong ra) và điện tích hạt
   nhân ghi trong hình (không ghi: null). */
const docNguyenTu = (svg) => {
  const C = tags(svg, "circle"), lop = C.filter((c) => c.fill === "none"), nhan = C.filter((c) => c.fill === "sun-soft"), e = C.filter((c) => c.fill === "acc");
  assert.equal(nhan.length, 1, "một hạt nhân");
  const O = [num(nhan[0], "cx"), num(nhan[0], "cy")], tam = (c) => [num(c, "cx"), num(c, "cy")];
  assert.ok(lop.length >= 1 && lop.every((c) => same(tam(c), O)), "các lớp electron đồng tâm với hạt nhân");
  const R = lop.map((c) => num(c, "r")).sort((a, b) => a - b);
  assert.ok(R[0] > num(nhan[0], "r") + 8 && R.every((r, i) => !i || r > R[i - 1] + 12), "các lớp cách nhau, lớp trong cùng nằm ngoài hạt nhân");
  const dem = R.map(() => 0);
  e.forEach((c) => { const k = R.findIndex((r) => Math.abs(r - dist(tam(c), O)) < 1); assert.ok(k >= 0, "electron nằm trên một lớp"); dem[k]++; });
  e.forEach((c, i) => e.slice(i + 1).forEach((d) => assert.ok(dist(tam(c), tam(d)) > 2 * num(c, "r") + 2, "hai electron vẽ chồng lên nhau")));
  assert.ok(dem.every((k) => k > 0), "lớp nào cũng có electron");
  const T = texts(svg).filter((t) => dist([t.x, t.y - 5], O) < num(nhan[0], "r"));
  if (T.length) assert.ok(T.length === 1 && /^\+\d+$/.test(T[0].t), "hạt nhân ghi +Z");
  return { lop: dem, Z: T.length ? +T[0].t.slice(1) : null };
};
/* Ô nguyên tố (như ô mẫu của sách): khung chữ nhật; số hiệu nguyên tử ở góc trên bên trái, kí hiệu hoá học chữ to ở giữa, rồi tên nguyên
   tố, khối lượng nguyên tử. */
const docONguyenTo = (svg) => {
  const r = tags(svg, "rect"); assert.equal(r.length, 1, "một ô nguyên tố");
  const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => num(r[0], k)), T = texts(svg).sort((a, b) => a.y - b.y);
  assert.equal(T.length, 4, "ô ghi số hiệu, kí hiệu, tên, khối lượng nguyên tử");
  T.forEach((t) => { const b = hopChu(t); assert.ok(b[0] >= x && b[2] <= x + w && b[1] >= y && b[3] <= y + h, "chữ “" + t.t + "” nằm trong ô"); });
  const [z, kh, ten, kl] = T;
  assert.ok(z.anchor === "start" && z.x < x + w / 3, "số hiệu nguyên tử ở góc trên bên trái");
  assert.ok(kh.fs > Math.max(z.fs, ten.fs, kl.fs) && [kh, ten, kl].every((t) => t.anchor === "middle" && close(t.x, x + w / 2, 1)), "kí hiệu chữ to ở giữa ô, tên và khối lượng ở dưới");
  assert.ok(/^\d+$/.test(z.t) && /^[A-Z][a-z]?$/.test(kh.t) && /^[a-z]+$/.test(ten.t) && /^\d+(,\d+)?$/.test(kl.t), "chữ trong ô đúng dạng");
  return { Z: +z.t, kh: kh.t, ten: ten.t, kl: val(kl.t) };
};
/* Đồ thị quãng đường – thời gian: trục ngang (thời gian) và trục đứng (quãng đường) màu ink, chung gốc O; lưới màu line; số ghi dưới trục
   ngang và bên trái trục đứng; tên trục “t (đơn vị)”, “s (đơn vị)”. Mỗi đường là một polyline nét 3, có thể ghi tên (chữ đậm cùng màu).
   Đổi toạ độ hình sang giá trị theo các số ghi trên trục (phải cách đều); mọi điểm gãy của đồ thị nằm ở nút lưới (học sinh đọc được),
   đồ thị bắt đầu trên trục thời gian (từ O, hay muộn hơn khi vật khởi hành sau), đi sang phải, quãng đường không giảm. Trả về đơn vị và các đường [{ ten, p: [[t, s], …] }]. */
const docDoThi = (svg) => {
  const L = tags(svg, "line"), T = texts(svg), truc = L.filter((l) => l.stroke === "ink");
  const ngang = truc.filter((l) => l.y1 === l.y2), dung = truc.filter((l) => l.x1 === l.x2);
  assert.ok(truc.length === 2 && ngang.length === 1 && dung.length === 1, "một trục ngang, một trục đứng");
  const O = [num(ngang[0], "x1"), num(ngang[0], "y1")];
  assert.ok(same(O, [num(dung[0], "x1"), num(dung[0], "y1")]), "hai trục chung gốc O");
  const so = /^\d[\d ]*(,\d+)?$/, sx = T.filter((t) => t.anchor === "middle" && t.y > O[1] && so.test(t.t)), sy = T.filter((t) => t.anchor === "end" && t.x < O[0] && so.test(t.t));
  // toạ độ trong hình làm tròn đến 0,1: so trong khoảng EPS điểm ảnh; giá trị đọc được làm tròn về bội của nửa khoảng cách hai số ghi liền nhau
  const EPS = 0.2;
  const thang = (ds, k) => { // giá trị = a + b · toạ độ; các số ghi cách đều
    assert.ok(ds.length >= 3, "trục có từ 3 số");
    const p = ds.map((t) => [k(t), val(t.t)]).sort((u, v) => u[1] - v[1]), z = p[p.length - 1], b = (z[1] - p[0][1]) / (z[0] - p[0][0]), a = p[0][1] - b * p[0][0];
    const buoc = Math.min(...p.slice(1).map(([, v], i) => v - p[i][1]));
    p.forEach(([x, v], i) => assert.ok(Math.abs((v - a) / b - x) < EPS && (!i || close(v - p[i - 1][1], buoc, 1e-9)), "số ghi trên trục không cách đều"));
    return (x) => tron(Math.round((a + b * x) / (buoc / 2)) * (buoc / 2), 6);
  };
  const tOf = thang(sx, (t) => t.x), sOf = thang(sy, (t) => t.y - 5);
  assert.ok(tOf(O[0]) === 0 && sOf(O[1]) === 0, "gốc O ứng với t = 0, s = 0");
  const tx = T.find((t) => /^t \(.+\)$/.test(t.t)), ty = T.find((t) => /^s \(.+\)$/.test(t.t));
  assert.ok(tx && ty, "ghi tên hai trục t (…), s (…)");
  // nút lưới: giao của đường lưới dọc (hay trục đứng) với đường lưới ngang (hay trục ngang)
  const luoi = L.filter((l) => l.stroke === "line"), doc = [O[0], ...luoi.filter((l) => l.x1 === l.x2).map((l) => num(l, "x1"))], ngangL = [O[1], ...luoi.filter((l) => l.y1 === l.y2).map((l) => num(l, "y1"))];
  const duong = tags(svg, "polyline").filter((p) => p["stroke-width"] === "3").map((p) => {
    const Q = pts(p.points), P = Q.map(([x, y]) => [tOf(x), sOf(y)]);
    Q.forEach(([x, y], i) => assert.ok(doc.some((u) => Math.abs(u - x) < EPS) && ngangL.some((v) => Math.abs(v - y) < EPS), `điểm (${P[i][0]}; ${P[i][1]}) của đồ thị không ở nút lưới`));
    assert.ok(P[0][1] === 0 && P[0][0] >= 0, "đồ thị bắt đầu trên trục thời gian (từ O, hay muộn hơn khi vật khởi hành sau)");
    for (let i = 1; i < P.length; i++) assert.ok(P[i][0] > P[i - 1][0] && P[i][1] >= P[i - 1][1], "đồ thị đi sang phải, quãng đường không giảm");
    const nhan = T.filter((t) => t.b && t.fill === p.stroke && /^[A-Z]$/.test(t.t));
    return { ten: nhan.length === 1 ? nhan[0].t : null, p: P };
  });
  assert.ok(duong.length >= 1, "có đồ thị");
  if (duong.length > 1) assert.equal(new Set(duong.map((d) => d.ten).filter(Boolean)).size, duong.length, "mỗi đường ghi một tên riêng");
  return { dvT: /\((.+)\)/.exec(tx.t)[1], dvS: /\((.+)\)/.exec(ty.t)[1], duong };
};
// quãng đường ở thời điểm t (nội suy trên từng đoạn); thời điểm đầu tiên đạt quãng đường s; các đoạn và tốc độ trên từng đoạn
const sTai = (d, t) => { for (let i = 1; i < d.p.length; i++) { const [a, b] = [d.p[i - 1], d.p[i]]; if (t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return assert.fail("thời điểm " + t + " ở ngoài đồ thị"); };
const tKhi = (d, s) => { for (let i = 1; i < d.p.length; i++) { const [a, b] = [d.p[i - 1], d.p[i]]; if (b[1] > a[1] && s >= a[1] - 1e-9 && s <= b[1] + 1e-9) return a[0] + ((b[0] - a[0]) * (s - a[1])) / (b[1] - a[1]); } return assert.fail("quãng đường " + s + " ở ngoài đồ thị"); };
const doan = (d) => d.p.slice(1).map((b, i) => ({ t0: d.p[i][0], t1: b[0], s0: d.p[i][1], s1: b[1], v: tron((b[1] - d.p[i][1]) / (b[0] - d.p[i][0]), 6) }));
/* Sơ đồ liên kết cộng hoá trị (như sơ đồ hình thành liên kết của sách, chỉ vẽ lớp electron ngoài cùng): mỗi nguyên tử là hạt nhân (hình tròn
   tô sun-soft, ghi kí hiệu hoá học) và vòng tròn lớp electron ngoài cùng (không tô, muted) cùng tâm; electron là chấm tô acc. Electron nằm trên
   đúng một vòng là electron riêng của nguyên tử đó; electron nằm trong phần chung của hai vòng là electron dùng chung của hai nguyên tử.
   Trả về từng nguyên tử { kh, rieng, chung, ngoai } (ngoai: số electron lớp ngoài cùng sau khi liên kết = riêng + dùng chung) và số cặp
   electron dùng chung giữa từng cặp nguyên tử. */
const docLienKet = (svg) => {
  const C = tags(svg, "circle"), nhan = C.filter((c) => c.fill === "sun-soft"), vong = C.filter((c) => c.fill === "none"), e = C.filter((c) => c.fill === "acc");
  const T = texts(svg), tam = (c) => [num(c, "cx"), num(c, "cy")];
  assert.ok(nhan.length >= 2 && vong.length === nhan.length, "mỗi nguyên tử một hạt nhân và một vòng lớp ngoài cùng");
  const A = nhan.map((n) => {
    const v = vong.filter((c) => same(tam(c), tam(n)));
    assert.equal(v.length, 1, "mỗi hạt nhân có đúng một vòng lớp ngoài cùng cùng tâm");
    const t = T.filter((x) => dist([x.x, x.y - 5], tam(n)) < num(n, "r"));
    assert.ok(t.length === 1 && /^[A-Z][a-z]?$/.test(t[0].t), "hạt nhân ghi kí hiệu hoá học");
    return { kh: t[0].t, O: tam(n), R: num(v[0], "r"), r: num(n, "r"), rieng: 0, chung: 0 };
  });
  const cap = {};
  e.forEach((c) => {
    const p = tam(c), trong = A.filter((a) => dist(p, a.O) <= a.R + 0.5);
    assert.ok(trong.length === 1 || trong.length === 2, "electron nằm trên một vòng hoặc trong phần chung của hai vòng");
    assert.ok(A.every((a) => dist(p, a.O) > a.r + num(c, "r")), "electron nằm ngoài hạt nhân");
    if (trong.length === 1) { assert.ok(Math.abs(dist(p, trong[0].O) - trong[0].R) < 1, "electron riêng nằm trên vòng lớp ngoài cùng"); trong[0].rieng++; }
    else { trong.forEach((a) => a.chung++); const k = trong.map((a) => A.indexOf(a)).sort().join("-"); cap[k] = (cap[k] || 0) + 1; }
  });
  e.forEach((c, i) => e.slice(i + 1).forEach((d) => assert.ok(dist(tam(c), tam(d)) > 2 * num(c, "r") + 2, "hai electron vẽ chồng lên nhau")));
  Object.values(cap).forEach((k) => assert.equal(k % 2, 0, "electron dùng chung đi thành từng cặp"));
  return {
    nt: A.map((a) => ({ kh: a.kh, rieng: a.rieng, chung: a.chung, ngoai: a.rieng + a.chung })),
    cap: Object.entries(cap).map(([k, v]) => ({ giua: k.split("-").map((i) => A[i].kh), soCap: v / 2 })),
  };
};
/* ---------- hoá học: nguyên tố, hoá trị, công thức (chữ số dưới dòng), khối lượng phân tử ---------- */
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
// 20 nguyên tố đầu theo Bảng 3.1 của sách (số hiệu, kí hiệu, tên, khối lượng nguyên tử amu) và vài nguyên tố khác sách dùng
const NGUYEN_TO = [
  [1, "H", "hydrogen", 1], [2, "He", "helium", 4], [3, "Li", "lithium", 7], [4, "Be", "beryllium", 9], [5, "B", "boron", 11], [6, "C", "carbon", 12],
  [7, "N", "nitrogen", 14], [8, "O", "oxygen", 16], [9, "F", "fluorine", 19], [10, "Ne", "neon", 20], [11, "Na", "sodium", 23], [12, "Mg", "magnesium", 24],
  [13, "Al", "aluminium", 27], [14, "Si", "silicon", 28], [15, "P", "phosphorus", 31], [16, "S", "sulfur", 32], [17, "Cl", "chlorine", 35.5], [18, "Ar", "argon", 40],
  [19, "K", "potassium", 39], [20, "Ca", "calcium", 40]].map(([Z, kh, ten, kl]) => ({ Z, kh, ten, kl }));
const KHAC = [["Fe", "iron", 56], ["Cu", "copper", 64], ["Zn", "zinc", 65], ["Ag", "silver", 108], ["Ba", "barium", 137]].map(([kh, ten, kl]) => ({ kh, ten, kl }));
const NT = Object.fromEntries(NGUYEN_TO.concat(KHAC).map((e) => [e.kh, e]));
const KLNT = Object.fromEntries(NGUYEN_TO.concat(KHAC).map((e) => [e.kh, e.kl]));
// tên tiếng Việt sách dùng cùng tên IUPAC (Bảng 3.1, Bảng 7.2)
const TEN_VIET = { natri: "Na", nhôm: "Al", "lưu huỳnh": "S", kali: "K", sắt: "Fe", đồng: "Cu", kẽm: "Zn", bạc: "Ag" };
const khCua = (ten) => { const e = Object.values(NT).find((x) => x.ten === ten); const kh = e ? e.kh : TEN_VIET[ten]; assert.ok(kh, "không biết nguyên tố " + ten); return kh; };
const KL = (f) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in KLNT, "thiếu khối lượng nguyên tử của " + e); return s + KLNT[e] * c; }, 0);
// số electron từng lớp của nguyên tử có số hiệu Z ≤ 20 (lớp thứ nhất tối đa 2, lớp thứ hai và thứ ba tối đa 8, như mô hình của sách)
const VO = (Z) => { assert.ok(Z >= 1 && Z <= 20, "chỉ xét 20 nguyên tố đầu"); const r = []; let z = Z; [2, 8, 8, 2].forEach((c) => { if (z > 0) { r.push(Math.min(c, z)); z -= c; } }); return r; };
// vị trí trong bảng tuần hoàn: chu kì = số lớp electron; nhóm A = số electron lớp ngoài cùng (helium: nhóm VIIIA)
const LA_MA = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const viTri = (Z) => { const v = VO(Z), ng = v[v.length - 1]; return { chuKi: v.length, nhom: LA_MA[Z === 2 ? 8 : ng] + "A" }; };
const timTheoViTri = (ck, nhom) => { const e = NGUYEN_TO.filter((x) => { const v = viTri(x.Z); return v.chuKi === ck && v.nhom === nhom; }); assert.equal(e.length, 1, `một nguyên tố ở chu kì ${ck}, nhóm ${nhom}`); return e[0]; };
const KIM_LOAI = ["Li", "Be", "Na", "Mg", "Al", "K", "Ca", "Fe", "Cu", "Zn", "Ag", "Ba"], KHI_HIEM = ["He", "Ne", "Ar"];
const loaiCua = (kh) => (KHI_HIEM.includes(kh) ? "khí hiếm" : KIM_LOAI.includes(kh) ? "kim loại" : "phi kim");
// hoá trị (Bảng 7.2 của sách và nhóm nguyên tử); công thức AxBy theo quy tắc hoá trị: x · a = y · b, x, y tối giản
const NHOM = { OH: "OH", NO3: "NO₃", SO4: "SO₄", CO3: "CO₃", PO4: "PO₄" };
const ucln = (a, b) => (b ? ucln(b, a % b) : a);
const lapCT = (A, a, B, b) => { const g = ucln(a, b), x = b / g, y = a / g, viet = (e, k) => (NHOM[e] ? (k > 1 ? "(" + NHOM[e] + ")" + chiSo(k) : NHOM[e]) : e + chiSo(k)); return viet(A, x) + viet(B, y); };
// hoá trị của nguyên tố A trong hợp chất hai nguyên tố khi biết hoá trị b của nguyên tố kia (B): a = (số nguyên tử B) · b / (số nguyên tử A)
const hoaTriTrong = (f, A, B, b) => { const c = congThuc(f); assert.deepEqual(Object.keys(c).sort(), [A, B].sort(), f + " gồm " + A + " và " + B); return (c[B] * b) / c[A]; };
const phanTram = (f, e) => (100 * KLNT[e] * congThuc(f)[e]) / KL(f);
const soNguyenTo = (o) => { const m = /\(([A-Z][A-Za-z₀-₉()]*)\)$/.exec(o); assert.ok(m, "lựa chọn ghi công thức trong ngoặc: " + o); return Object.keys(congThuc(m[1])).length; };
// khối lượng nguyên tử đề cho (“(Khối lượng nguyên tử: N 14, H 1, O 16 amu.)”) đúng như sách
const klDeCho = (q) => {
  const m = /\(Khối lượng nguyên tử: ([^)]*) amu\.\)/.exec(q.q); assert.ok(m, "đề cho khối lượng nguyên tử");
  const k = Object.fromEntries(m[1].split(", ").map((p) => { const [e, v] = p.split(" "); assert.ok(close(val(v), KLNT[e]), "khối lượng nguyên tử của " + e + " như sách: " + v); return [e, val(v)]; }));
  return k;
};


/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code (số, lựa chọn đúng, hay mảng Đúng/Sai). */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const kmh = (v) => tron(v * 3.6, 6), ms = (v) => tron(v / 3.6, 6); // đổi m/s ↔ km/h (1 m/s = 3 600 m : 1 000 trong 1 h)
const SUP = { "+": "⁺", "-": "⁻", 1: "¹", 2: "²", 3: "³" }, ion = (kh, d) => kh + (Math.abs(d) > 1 ? SUP[Math.abs(d)] : "") + (d > 0 ? SUP["+"] : SUP["-"]);
const lopNgoai = (Z) => VO(Z)[VO(Z).length - 1];
const CHECKS = [
  /* ----- Bài 2–4: nguyên tử, nguyên tố hoá học, bảng tuần hoàn ----- */
  { id: "de1", has: "Hạt nhân của một nguyên tử sulfur có", right: (q) => {
    const [p, n] = so(q, /có (\d+) proton và (\d+) neutron/); assert.equal(NGUYEN_TO[p - 1].ten, "sulfur", "nguyên tố 16 proton là sulfur"); assert.equal(p + n, NGUYEN_TO[p - 1].kl, "khối lượng khớp Bảng 3.1");
    assert.deepEqual(q.o.slice(1), [`Vỏ nguyên tử có ${p + n} electron`, `Vỏ nguyên tử mang điện tích +${p}`, `Cả nguyên tử có điện tích +${p}`], "lựa chọn sai: lấy p + n, nhầm dấu điện tích của vỏ, quên nguyên tử trung hoà");
    return `Vỏ nguyên tử có ${p} electron`; } },
  { id: "de1", has: "số hạt mang điện gấp đôi số hạt không mang điện", right: (q) => {
    const [tong] = so(q, /tổng cộng (\d+) hạt/), p = tong / 3; assert.ok(Number.isInteger(p), "2p = 2n nên tổng số hạt là 3p");
    assert.equal(NGUYEN_TO[p - 1].kl, 2 * p, "nguyên tố có số neutron bằng số proton (khớp Bảng 3.1)"); coX(q, `3p = ${tong}`, `p = ${p}`); return p; } },
  { id: "de2", has: "nặng gấp 1,5 lần nguyên tử oxygen", right: (q) => {
    const kl = 1.5 * KLNT.O, p = kl / 2; assert.ok(Number.isInteger(p) && NGUYEN_TO[p - 1].kl === kl, "nguyên tố có p = n, khối lượng như Bảng 3.1"); coX(q, `1,5 · 16 amu, tức ${kl} amu`); return p; } },
  { id: "own", has: "khối lượng xấp xỉ 39 amu, hạt nhân có 20 neutron", right: (q) => {
    const [kl, n] = so(q, /xấp xỉ (\d+) amu, hạt nhân có (\d+) neutron/), p = kl - n; assert.equal(NGUYEN_TO[p - 1].kl, kl, "khối lượng khớp Bảng 3.1"); coX(q, `${p} + ${p} = ${2 * p}`); return 2 * p; } },
  { id: "own", has: "Hình bên mô tả các lớp electron của một nguyên tử", right: (q) => {
    const h = docNguyenTu(q.svg); assert.equal(sum(h.lop), h.Z, "số electron bằng điện tích hạt nhân ghi trong hình"); assert.deepEqual(h.lop, VO(h.Z), "các lớp electron xếp như mô hình của sách");
    return `Có ${h.lop.length} lớp electron, lớp ngoài cùng có ${h.lop[h.lop.length - 1]} electron`; } },
  { id: "de2", has: "Nguyên tử sodium có 11 electron", right: (q) => {
    const v = VO(11), [lop2] = so({ q: q.o[2] }, /Lớp electron thứ hai có (\d+) electron/);
    assert.equal(NGUYEN_TO[10].ten, "sodium"); return [v.length === 3, lopNgoai(11) === 1, v[1] === lop2, true]; } },
  { id: "de1", has: "Argon là một khí có trong không khí", right: () => { assert.equal(NT.Ar.ten, "argon"); return NT.Ar.kh; } },
  { id: "de2", has: "kí hiệu hoá học Si", right: (q) => { assert.ok(!q.o.slice(1).some((o) => NT.Si.ten === o), "lựa chọn sai không là tên của Si"); return NT.Si.ten; } },
  { id: "de1", has: "Nguyên tử D có 17 proton và 18 neutron", right: (q) => {
    const [d, dn, e, en, g, gn] = so(q, /D có (\d+) proton và (\d+) neutron; nguyên tử E có (\d+) proton và (\d+) neutron; nguyên tử G có (\d+) proton và (\d+) neutron/);
    coX(q, `khoảng ${e + en} amu`, `khoảng ${g + gn} amu`); return [d === e, d === g, e + en === g + gn, e > d]; } },
  { id: "de2", has: "phân tích một mẫu đá", right: (q) => {
    const cap = [...q.q.matchAll(/\((\d+) proton, (\d+) neutron\)/g)].map((m) => [+m[1], +m[2]]);
    assert.ok(cap.length >= 6, "đủ các loại nguyên tử"); assert.equal(new Set(cap.map(String)).size, cap.length, "không ghi trùng một loại nguyên tử");
    // không dùng lại các thẻ (p, n) của hoạt động “Nhận biết nguyên tố hoá học dựa vào số proton” (Bài 3)
    const THE_SACH = ["1,0", "1,1", "1,2", "6,6", "6,8", "7,7", "8,8", "8,9", "8,10", "20,20", "19,20", "19,21"];
    assert.ok(cap.every((c) => !THE_SACH.includes(String(c))), "trùng thẻ (p, n) của hoạt động trong sách");
    return new Set(cap.map((c) => c[0])).size; } },
  { id: "own", has: "Nguyên tử X có 4 electron. Hạt nhân nguyên tử Y có nhiều hơn", right: (q) => {
    const [e, them] = so(q, /có (\d+) electron\. Hạt nhân nguyên tử Y có nhiều hơn hạt nhân nguyên tử X (\d+) proton/); return NGUYEN_TO[e + them - 1].ten; } },
  { id: "own", has: "Mỗi ý sau về cách viết kí hiệu của một số nguyên tố", right: (q) => {
    const xet = (s) => { let m = /kí hiệu hoá học của (\w+) được viết là (\w+)/i.exec(s); if (m) return NT[m[2]] !== undefined && NT[m[2]].ten === m[1];
      m = /Kí hiệu hoá học của (\w+) là (\w+)/.exec(s); if (m) return NT[m[2]] !== undefined && NT[m[2]].ten === m[1];
      m = /có kí hiệu (\w+) là (\w+)/.exec(s); if (m) return NT[m[1]] !== undefined && NT[m[1]].ten === m[2];
      m = /^(\w+) được kí hiệu bằng chữ (\w+)/i.exec(s); if (m) return NT[m[2]] !== undefined && NT[m[2]].ten === m[1].toLowerCase();
      return assert.fail("không đọc được ý: " + s); };
    return q.o.map(xet); } },
  { id: "de1", has: "Nguyên tử X có tổng số hạt mang điện là 26", right: (q) => {
    const [mangDien] = so(q, /hạt mang điện là (\d+)/), Z = mangDien / 2, v = viTri(Z); coX(q, `${VO(Z).join(", ")}`);
    return `Ô số ${Z}, chu kì ${v.chuKi}, nhóm ${v.nhom}`; } },
  { id: "de2", has: "hai nguyên tố kế tiếp nhau trong một chu kì", right: (q) => {
    const [tong] = so(q, /X và Y là (\d+)/), x = (tong - 1) / 2, y = x + 1; assert.ok(Number.isInteger(x), "hai số hiệu nguyên tử liên tiếp");
    assert.equal(viTri(x).chuKi, viTri(y).chuKi, "X và Y cùng một chu kì"); return y; } },
  { id: "own", has: "Ô nguyên tố của fluorine được vẽ ở hình bên", right: (q) => {
    const o = docONguyenTo(q.svg), e = NGUYEN_TO[o.Z - 1]; assert.deepEqual([o.kh, o.ten, o.kl], [e.kh, e.ten, e.kl], "ô nguyên tố khớp Bảng 3.1");
    assert.ok(q.q.includes("chu kì thứ ba"), "đề nói X ở chu kì thứ ba"); const x = timTheoViTri(3, viTri(o.Z).nhom); coX(q, `ô số ${x.Z}`); return x.Z; } },
  /* ----- Bài 5–7: phân tử, liên kết hoá học, hoá trị và công thức hoá học ----- */
  { id: "de1", has: "Một phân tử Na₂CO₃ nặng bao nhiêu amu", right: (q) => { klDeCho(q); return KL("Na₂CO₃"); } },
  { id: "own", has: "Hãy tính khối lượng của một phân tử hydrogen peroxide", right: (q) => { klDeCho(q); coX(q, "H₂O₂"); return KL("H₂O₂"); } },
  { id: "de2", has: "nặng gấp đôi phân tử khí oxygen (O₂)", right: (q) => {
    assert.ok(/khối lượng nguyên tử của O là 16 amu/.test(q.q), "đề cho khối lượng nguyên tử của O như sách"); const R = 2 * KL("O₂") - 2 * KLNT.O;
    const e = NGUYEN_TO.find((x) => x.kl === R); assert.ok(e, "R là một nguyên tố của Bảng 3.1"); coX(q, `${e.kh}O₂`); return R; } },
  { id: "de2", has: "Nguyên tử aluminium nhường 3 electron", right: () => { const Z = NT.Al.Z; assert.equal(lopNgoai(Z), 3, "Al có 3 electron lớp ngoài cùng"); return ion("Al", 3); } },
  { id: "own", has: "Nguyên tử potassium có 19 electron", right: () => { const Z = NT.K.Z; assert.equal(lopNgoai(Z), 1); return Z - lopNgoai(Z); } },
  { id: "de1", has: "magnesium chloride (MgCl₂)", right: () => {
    const nhuong = lopNgoai(NT.Mg.Z), nhan = 8 - lopNgoai(NT.Cl.Z), c = congThuc("MgCl₂");
    assert.equal(c.Cl * nhan, c.Mg * nhuong, "số electron nhường bằng số electron nhận"); const ionCo = KIM_LOAI.includes("Mg") && loaiCua("Cl") === "phi kim";
    return [nhan === 2, nhuong === 2, !ionCo, c.Cl === 1]; } },
  { id: "de2", has: "phân tử phosphine (PH₃)", right: (q) => {
    const h = docLienKet(q.svg), P = h.nt.filter((a) => a.kh === "P"), H = h.nt.filter((a) => a.kh === "H");
    assert.ok(P.length === 1 && H.length === 3, "sơ đồ có 1 nguyên tử P và 3 nguyên tử H, đúng công thức PH₃");
    assert.equal(P[0].rieng + h.cap.reduce((s, c) => s + c.soCap, 0), lopNgoai(NT.P.Z), "P góp đủ số electron lớp ngoài cùng (5)");
    H.forEach((a) => assert.ok(a.rieng === 0 && a.ngoai === 2, "H có 2 electron lớp ngoài cùng như helium"));
    assert.ok(h.cap.every((c) => c.soCap === 1 && c.giua.includes("P") && c.giua.includes("H")), "mỗi liên kết P – H là một cặp electron dùng chung");
    const soCap = h.cap.reduce((s, c) => s + c.soCap, 0); return [soCap === 3, false, P[0].ngoai === 8, false]; } },
  { id: "de1", has: "Potassium sulfate là một loại phân kali", right: () => lapCT("K", 1, "SO4", 2) },
  { id: "own", has: "Calcium nitrate được dùng làm phân bón", right: () => lapCT("Ca", 2, "NO3", 1) },
  { id: "de1", has: "Hợp chất sodium hydroxide gồm sodium", right: (q) => { klDeCho(q); const f = lapCT("Na", 1, "OH", 1); coX(q, f, "57,5%"); return tron(phanTram(f, "Na"), 6); } },
  { id: "own", has: "Aluminium hydroxide có trong một số loại thuốc", right: (q) => { klDeCho(q); const f = lapCT("Al", 3, "OH", 1); coX(q, f); return KL(f); } },
  { id: "de2", has: "nitrogen chiếm 87,5% khối lượng", right: (q) => {
    klDeCho(q); const [pt, M] = so(q, /chiếm (\d+(?:,\d+)?)% khối lượng và một phân tử X nặng (\d+) amu/), nN = (M * pt) / 100 / KLNT.N, nH = (M - nN * KLNT.N) / KLNT.H;
    assert.ok(Number.isInteger(nN) && Number.isInteger(nH), "số nguyên tử nguyên"); coX(q, `N${chiSo(nN)}H${chiSo(nH)}`); return nH; } },
  { id: "de2", has: "Dựa vào quy tắc hoá trị (H có hoá trị I, O có hoá trị II)", right: () => {
    const c = congThuc("Al₂O₃"), bOH = (1 * 2) / congThuc("Mg(OH)₂").O;
    return [hoaTriTrong("CO", "C", "O", 2) === 2, c.Al === 2 && c.O === 3, lapCT("N", 3, "H", 1) === "NH₂", bOH === 2]; } },
  /* ----- Bài 8–11: tốc độ, đo tốc độ, đồ thị quãng đường – thời gian, tốc độ và an toàn giao thông ----- */
  { id: "de1", has: "Đổi tốc độ 1 m/s ra kilômét trên giờ", right: () => vn(kmh(1)) + " km/h" },
  { id: "de1", has: "Bạn Minh đi bộ 6 m hết 4 s", right: (q) => {
    const [s1, t1, v2, s3, t3] = so(q, /đi bộ (\d+) m hết (\d+) s; một con chó chạy với tốc độ (\d+(?:,\d+)?) km\/h; một chiếc thuyền máy đi (\d+(?:,\d+)?) km hết (\d+) min/);
    const vM = s1 / t1, vC = ms(v2), vT = (s3 * 1000) / (t3 * 60), [a] = so({ q: q.o[0] }, /là (\d+) m\/s/), [b] = so({ q: q.o[1] }, /tốc độ (\d+) m\/s/), [d] = so({ q: q.o[3] }, /chạy được (\d+) m/);
    return [vM === a, vC === b, vT > vM && vT > vC, vC * 60 === d]; } },
  { id: "de1", has: "Một tàu cao tốc chở khách rời cảng", right: (q) => {
    const [h1, m1, h2, m2, s] = so(q, /lúc (\d+) h (\d+) min và cập đảo lúc (\d+) h (\d+) min\. Đường đi của tàu dài (\d+) km/), t = h2 + m2 / 60 - (h1 + m1 / 60); coX(q, `${vn(t)} h`); return s / t; } },
  { id: "de2", has: "Bạn An chạy 100 m hết 16 s", right: (q) => {
    const [sA, tA, sB, tB] = so(q, /An chạy (\d+) m hết (\d+) s, bạn Bình chạy (\d+) m hết (\d+) s/), vA = sA / tA, vB = sB / tB;
    const [a] = so({ q: q.o[0] }, /là (\d+(?:,\d+)?) m\/s/), [t, s] = so({ q: q.o[2] }, /trong (\d+) s Bình chạy được (\d+) m/), [d] = so({ q: q.o[3] }, /cùng chạy (\d+) m/);
    return [close(vA, a), vB > vA, vB * t === s, d / vA < d / vB]; } },
  { id: "de2", has: "Một vận động viên bơi hết cự li", right: (q) => { const [s, p, g] = so(q, /cự li (\d+) m trong (\d+) min (\d+) s/), t = p * 60 + g; coX(q, `= ${t} (s)`); return s / t; } },
  { id: "own", has: "Một con ốc sên bò đều với tốc độ", right: (q) => { const [v, p] = so(q, /tốc độ (\d+(?:,\d+)?) mm\/s\. Sau (\d+) min/), mm = v * p * 60; coX(q, `${vn(mm)} (mm)`); return mm / 10; } },
  { id: "de1", has: "hai cổng quang điện đặt cách nhau 60 cm", right: (q) => { const [cm, t] = so(q, /cách nhau (\d+) cm\. Viên bi lăn từ cổng thứ nhất tới cổng thứ hai hết (\d+(?:,\d+)?) s/); return tron(cm / 100 / t, 6); } },
  { id: "de2", has: "bạn Hùng kẻ hai vạch trên sân cách nhau", right: (q) => { const [s, t] = so(q, /cách nhau (\d+) m .*đồng hồ chỉ (\d+) s/), [b] = so({ q: q.o[1] }, /là (\d+(?:,\d+)?) m\/s/); return [true, close(s / t, b), true, false]; } },
  { id: "own", has: "Camera bắn tốc độ đặt ở một con phố", right: (q) => {
    const [s, t, gh] = so(q, /cách nhau (\d+) m hết (\d+(?:,\d+)?) s\. Đoạn đường này cắm biển báo tốc độ tối đa cho phép (\d+) km\/h/), v = s / t;
    const [a] = so({ q: q.o[0] }, /là (\d+) m\/s/), [t2] = so({ q: q.o[3] }, /hết (\d+(?:,\d+)?) s/); coX(q, vn(kmh(v)) + " km/h", vn(kmh(s / t2)) + " km/h");
    return [v === a, kmh(v) < gh, kmh(v) > gh, kmh(s / t2) <= gh]; } },
  { id: "de1", has: "Một xe con chạy đều", right: (q) => { const [v] = so(q, /chạy đều (\d+) km\/h/); coX(q, vn(ms(v)) + " m/s"); return tron(ms(v) * 3, 6); } },
  { id: "de2", has: "Ô tô M đi trên đường cao tốc", right: (q) => { const [v, d] = so(q, /tốc độ (\d+) km\/h, cách xe chạy liền trước (\d+) m/); coX(q, vn(ms(v)) + " m/s"); const t = tron(d / ms(v), 6); assert.ok(t < 3, "khoảng cách chưa đủ theo quy tắc"); return t; } },
  { id: "own", has: "người lái chợt thấy chướng ngại vật", right: (q) => { const [v, t] = so(q, /đi (\d+) km\/h trên đường.*mất (\d+(?:,\d+)?) s để phản ứng/); coX(q, `tức ${vn(ms(v))} m`); return tron(ms(v) * t, 6); } },
  { id: "own", has: "xe khách A đi 99 km/h", right: (q) => {
    const [v, d] = so(q, /đi (\d+) km\/h, cách xe tải chạy liền trước (\d+) m/), can = ms(v) * 3, [a] = so({ q: q.o[0] }, /là (\d+) m\/s/), [c] = so({ q: q.o[2] }, /ít nhất (\d+) m/), [lui] = so({ q: q.o[3] }, /ít nhất (\d+(?:,\d+)?) m/);
    return [close(ms(v), a), d >= can, close(can, c), close(can - d, lui)]; } },
  // đồ thị quãng đường – thời gian
  { id: "de1", has: "quãng đường một người đạp xe trên đường đê", right: (q) => {
    const d = docDoThi(q.svg); assert.equal(d.duong.length, 1); const v = Math.max(...doan(d.duong[0]).map((x) => x.v));
    assert.deepEqual([d.dvT, d.dvS], ["h", "km"]); assert.equal(doan(d.duong[0]).filter((x) => x.v === v).length, 1, "đúng một đoạn nhanh nhất"); return vn(v) + " km/h"; } },
  { id: "de1", has: "Xe B đuổi kịp xe A khi hai xe cách bến", right: (q) => {
    const d = docDoThi(q.svg), A = d.duong.find((x) => x.ten === "A"), B = d.duong.find((x) => x.ten === "B"); assert.ok(A && B, "hai đồ thị ghi tên A, B");
    assert.ok(B.p[0][0] > 0 && A.p[0][0] === 0, "xe B khởi hành sau xe A");
    // thời điểm hai xe cùng quãng đường (sau khi B khởi hành): tìm theo bước 0,01 h trên đoạn chung, nghiệm phải trùng nút lưới
    let gap = null; for (let k = Math.round(B.p[0][0] * 100) + 1; k <= Math.round(Math.min(A.p[A.p.length - 1][0], B.p[B.p.length - 1][0]) * 100); k++) { const x = k / 100; if (close(sTai(A, x), sTai(B, x), 1e-9)) { gap = x; break; } }
    assert.ok(gap !== null, "hai đồ thị cắt nhau"); assert.ok(close(gap * 2, Math.round(gap * 2)), "hai đồ thị cắt nhau ở vạch thời gian có ghi số (đọc được trên hình)"); return sTai(A, gap); } },
  { id: "de2", has: "chuyến đi của một xe buýt từ bến đầu", right: (q) => { const d = docDoThi(q.svg), [t] = so(q, /Sau (\d+) min kể từ lúc rời bến/); assert.equal(d.dvT, "min"); return sTai(d.duong[0], t); } },
  { id: "de2", has: "của một người giao hàng đi xe máy", right: (q) => {
    const ds = doan(docDoThi(q.svg).duong[0]), k = ds.findIndex((x) => x.v === 0); assert.ok(k > 0 && k < ds.length - 1, "có đoạn dừng ở giữa"); return vn(ds[k + 1].v) + " km/h"; } },
  { id: "de2", has: "là của một người đi bộ đường dài", right: (q) => { const d = docDoThi(q.svg), [s] = so(q, /đi được (\d+) km vào thời điểm/); return tKhi(d.duong[0], s); } },
  { id: "own", has: "Bạn Vy đi bộ từ nhà đến thư viện", right: (q) => {
    const ds = doan(docDoThi(q.svg).duong[0]); assert.equal(ds.length, 3); assert.equal(ds[1].v, 0, "đoạn giữa là lúc dừng");
    return `Đi ${vn(ds[0].s1)} m trong ${ds[0].t1} min, dừng lại ${ds[1].t1 - ds[1].t0} min, rồi đi tiếp ${ds[2].v < ds[0].v ? "chậm" : "nhanh"} hơn lúc đầu`; } },
  { id: "own", has: "Một đoàn tàu hoả có đồ thị quãng đường – thời gian", right: (q) => {
    const d = docDoThi(q.svg).duong[0], T = d.p[d.p.length - 1][0], s = d.p[d.p.length - 1][1]; assert.ok(doan(d).some((x) => x.v === 0), "có lúc dừng ở ga"); coX(q, `${s} : ${T}`); return s / T; } },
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
const hinh = kho.filter((q) => q.svg);
hinh.forEach((q) => { assert.deepEqual(Quiz.svg(q.svg).problems, [], "hình bị lọc: " + q.q.slice(0, 50)); chuHinh(q.svg, q.q.slice(0, 40)); });
// bộ đọc hình bắt được hình vẽ sai: electron thiếu, ô nguyên tố sai bảng, electron dùng chung lẻ, đồ thị không ở nút lưới
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, svg) => Object.assign({}, q, { svg });
  const nt = cau("Hình bên mô tả các lớp electron của một nguyên tử");
  assert.throws(() => tim("Hình bên mô tả các lớp electron của một nguyên tử").right(sua(nt, nt.svg.replace(/<circle [^>]*fill="acc"[^>]*\/>/, ""))), /điện tích hạt nhân|mô hình/);
  const o = cau("Ô nguyên tố của fluorine");
  assert.throws(() => tim("Ô nguyên tố của fluorine được vẽ ở hình bên").right(sua(o, o.svg.replace(">19<", ">20<"))), /Bảng 3\.1/);
  const lk = cau("phân tử phosphine (PH₃)");
  assert.throws(() => docLienKet(lk.svg.replace(/<circle cx="[\d.]+" cy="[\d.]+" r="4" fill="acc" stroke="none"\/>/, "")), /từng cặp|đủ số electron/);
  const lechCuoi = lk.svg.replace(/<circle cx="([\d.]+)"( cy="[\d.]+" r="4" fill="acc" stroke="none"\/><\/svg>)$/, (m0, x, sau) => '<circle cx="' + (+x + 30) + '"' + sau);
  assert.notEqual(lechCuoi, lk.svg, "thử dịch electron cuối của sơ đồ liên kết");
  assert.throws(() => tim("phân tử phosphine (PH₃)").right(sua(lk, lechCuoi)), /vòng|electron|cặp/);
  const xe = cau("Xe B đuổi kịp xe A");
  assert.throws(() => docDoThi(xe.svg.replace(/(<polyline points="[\d.]+,[\d.]+ )([\d.]+),/, (m0, a, x) => a + (+x + 7) + ",")), /nút lưới/);
  assert.throws(() => chuHinh(nt.svg.replace('font-size="14"', 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 7 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (CO₂, Ca(OH)₂), không viết CO2
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên nguyên tố, chất và thuật ngữ như sách (oxygen, hydrogen, carbon, chlorine…; khối lượng nguyên tử tính bằng amu)
    assert.ok(!/(?<![\p{L}])(?:oxi|hiđro|hidro|cacbon|nitơ|clo|canxi|magie|photpho|silic|flo|heli|agon|liti|beri|nguyên tử khối|phân tử khối|đvC|axit|sucrose|oxit|bazơ)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, thuỷ, tuỳ, hoà…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s.replace(/(?<=[Nn]ăm )\d{4}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh)(?![\p{L}])/u.test(s), at + ": đơn vị hành chính cũ: " + s);
  });
});

/* ---------- mức độ, ma trận, phần ---------- */
// 11 chủ đề theo thứ tự bài của sách: [chữ chủ đề, số bài]; đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung), Bài 11 ghi gọn
const CHU_DE = [["Phương pháp và kĩ năng học tập môn Khoa học tự nhiên", 1], ["Nguyên tử", 2], ["Nguyên tố hoá học", 3],
  ["Sơ lược về bảng tuần hoàn các nguyên tố hoá học", 4], ["Phân tử – Đơn chất – Hợp chất", 5], ["Giới thiệu về liên kết hoá học", 6],
  ["Hoá trị và công thức hoá học", 7], ["Tốc độ chuyển động", 8], ["Đo tốc độ", 9], ["Đồ thị quãng đường – thời gian", 10],
  ["Ảnh hưởng của tốc độ trong an toàn giao thông", 11]];
const TEN_BAI = ["Phương pháp và kĩ năng học tập môn Khoa học tự nhiên", "Nguyên tử", "Nguyên tố hoá học", "Sơ lược về bảng tuần hoàn các nguyên tố hoá học",
  "Phân tử – Đơn chất – Hợp chất", "Giới thiệu về liên kết hoá học", "Hoá trị và công thức hoá học", "Tốc độ chuyển động", "Đo tốc độ", "Đồ thị quãng đường – thời gian",
  "Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông"];
CHU_DE.forEach(([t, b], i) => assert.ok(b === i + 1 && (TEN_BAI[i] === t || (i === 10 && TEN_BAI[i].toLowerCase().endsWith(t.toLowerCase()))), "chủ đề " + (i + 1) + " theo tên Bài " + (i + 1) + ": " + t));
CHU_DE.forEach(([t]) => assert.ok(t in ck1.pool.matrix, "chủ đề phải đúng chữ của kho cuối kì I: " + t));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-7/khoa-hoc-tu-nhien-7/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); TEN_BAI.forEach((t, i) => assert.ok(md.includes("Bài " + (i + 1) + ". " + t + " |"), "tên Bài " + (i + 1) + " như mục lục trong README của sách: " + t)); }
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), pool.n, "tổng ma trận bằng n");
assert.ok(cells.every((v) => v.every((k) => k <= 1)), "mỗi ô rút nhiều nhất 1 câu");
assert.deepEqual(Object.keys(M), CHU_DE.map((c) => c[0]), "chủ đề theo thứ tự bài của sách");
// hai đề cố định chia đúng ma trận (ô nào cũng có gấp đôi số câu ô đó rút); câu riêng chỉ ở ô có rút, có ở mọi chủ đề, theo thứ tự chủ đề
[S.de1, S.de2].forEach((id) => {
  assert.deepEqual([...new Set(cauCua(id).map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, đúng thứ tự");
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => cauCua(id).filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
});
assert.deepEqual([...new Set(mine.map((q) => q.topic))], Object.keys(M), "câu riêng có ở mọi chủ đề, theo thứ tự chủ đề");
mine.forEach((q) => assert.ok(M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + q.q.slice(0, 50)));
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 7 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
const cauKhtn7 = BANKS.filter((b) => b.file === "7-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
const soCau = CHU_DE.map(([t]) => [t, new Set(cauKhtn7.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// số câu mỗi phần đúng như lời dặn của đề; lớp 7 không có đề chung của Sở
const PHAN = [["Bài 1", 1, 1], ["Chương I, II", 2, 7], ["Chương III", 8, 11]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, k]) => k >= a && k <= b).map(([t]) => sum(M[t])))]);
[S.de1, S.de2].forEach((id) => theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(${a === b ? "" : `Bài ${a}–${b}: `}[^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu")));
assert.ok(bank(S.own).note.includes("mỗi lần rút " + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu mỗi phần");
assert.ok(bank(S.own).note.includes(theoPhan.map(([ten, a, b]) => ten + (a === b ? "" : ` (Bài ${a}–${b})`)).join(", ")), "lời dặn của đề ngẫu nhiên ghi phạm vi từng phần");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 7)"));
// ba mã gắn vào kì thi giữa học kì I lớp 7; phạm vi KHTN của kì thi ghi Bài 1–11
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l7");
  assert.ok(gk1 && gk1.grades.includes(7), "có kì thi gk1-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l7 gắn " + id));
  assert.ok(/KHTN: Bài 1–11 /.test(gk1.scope), "phạm vi KHTN của gk1-l7: Bài 1–11"); }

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
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất (Rút ra N9-ck1-tin-congnghe, N12-gk2-vatli-hoahoc): mỗi kiểu không quá một phần ba, cả hai
// không dưới một phần sáu số câu nhiều lựa chọn của mỗi phần (học sinh không loại được hai đầu mà đoán)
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

/* ---------- đề bài không trùng câu nào khác trong data/banks/7-khtn.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "7-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; cách tách chuỗi như tests/soat-nhap.js) ----------
   (1) Giữa mọi cặp câu của kho và lời dặn của ba đề: đề ngẫu nhiên rút chung câu của mọi chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề
   (chủ đề có đến 15 câu của hai kho, rút 10), nên cặp nào cũng có thể cùng hiện. (2) Giữa câu cùng chủ đề của kho này và kho cuối kì I, cả
   hai chiều (đề “Ôn chủ đề”). Đáp án là số nguyên từ 10 hay số thập phân: tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”,
   “được”, “năm”), không được có. Đáp án bằng chữ (lựa chọn đúng) tách thành chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp
   án), bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn (CUM_CHUNG); chuỗi có ở đề bài, lựa chọn, lời giải, chữ trong
   hình của câu kia thì in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM (trong kho), DA_XEM_CHU_DE (với kho cuối kì I). Dòng ghi như
   tests/soat-nhap.js: “B → A: chuỗi” (B là câu có chữ, A là câu có đáp án). */
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, S.own + "#" + (i + 1)));
[...ck1.pool.from, ck1.id].forEach((id) => kho1.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id + "#" + (i + 1))));
const LOI_DAN = [S.de1, S.de2, S.own].map((id) => ({ q: bank(id).note, x: "", note: true, ten: id + " lời dặn" }));
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const KQ = /(?:=|(?:^|[\s(])(?:là|bằng|được|năm))\s+([−-]?\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu;
const giaTri = (s) => parseFloat(String(s).replace(/\s/g, "").replace("−", "-").replace(",", "."));
// chuỗi 3 từ chung của môn, có ở nhiều câu (không tính khi đáp án dài hơn 3 từ)
const CUM_CHUNG = ["lớp ngoài cùng", "electron lớp ngoài", "ngoài cùng có", "nguyên tử có", "của nguyên tử", "quãng đường đi", "đường đi được", "đi được quãng",
  "trong phân tử", "các nguyên tử", "của người chạy", "tốc độ của", "của xe máy"];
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
// đã xem (Phiên N7-gk1-khtn): câu đổi 1 m/s ra km/h có “36 km/h” là lựa chọn sai (dời dấu phẩy), không cho biết tốc độ đọc từ đồ thị
// của người giao hàng.
const DA_XEM = [
  "khtn7-gk1-de1#16 → khtn7-gk1-de2#22: 36 km h",
];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// đề “Ôn chủ đề”: câu cùng chủ đề của kho này và kho cuối kì I, cả hai chiều
const capCD = kho.flatMap((A) => kho1.filter((B) => B.topic === A.topic).flatMap((B) => [[A, B], [B, A]]));
const loCD = doLo(capCD);
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho này và kho cuối kì I (xem tay):\n" + loCD.chuLo.join("\n"));
// đã xem (Phiên N7-gk1-khtn): câu argon của kho cuối kì I (khí hiếm, chu kì 3) và câu nhôm của kho này chỉ chung chữ “chu kì 3”; câu nhôm
// không nói gì về argon.
const DA_XEM_CHU_DE = [
  "khtn7-gk1-de1#9 → khtn7-ck1-ngau-nhien#6: chu kì 3",
];
assert.deepEqual(loCD.chuLo.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD.lo, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 106”, “là 2,4”, cụm của đáp án bằng chữ; số đứng trước phép tính không lộ
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Ở điều kiện thường, đơn chất kim loại nào");
  const thuLo = (A, B) => { const r = doLo([[A, B]]); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(thuLo(tim("Một phân tử Na₂CO₃ nặng"), gia(khac, "Ví dụ tổng = 106 amu.")), ["106"]);
  assert.deepEqual(thuLo(tim("hai cổng quang điện đặt cách nhau 60 cm"), gia(khac, "Tốc độ là 2,4 m/s.")), ["2,4"]);
  assert.deepEqual(thuLo(tim("Các con chip trong máy tính"), gia(khac, "Chip làm từ silicon.")), ["silicon"]);
  assert.deepEqual(thuLo(tim("Một phân tử Na₂CO₃ nặng"), gia(khac, "Ví dụ 106 · 2 = 212.")), []); }

/* ---------- không lặp kho cuối kì I cùng chủ đề (đề “Ôn chủ đề” rút chung): đáp án (lựa chọn đúng, đáp số) không trùng đáp án câu cùng chủ đề
   của kho đó; đề bài không chung chuỗi 6 từ với đề bài câu nào của kho đó (gọi sau khi định nghĩa khongDau, chuoi ở phần so sách). ---------- */
kho.forEach((q) => kho1.filter((p) => p.topic === q.topic).forEach((p) => {
  if (q.type === "mc" && p.type === "mc") assert.notEqual(gocChu(q.o[0]), gocChu(p.o[0]), `${ten.get(q)} trùng đáp án với ${ten.get(p)}`);
  if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), `${ten.get(q)} trùng đáp án số với ${ten.get(p)}`);
}));
const soCK1 = () => {
  const deCK1 = kho1.map((q) => " " + khongDau(q.q) + " ");
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => deCK1.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 7 cuối kì I");
};

/* ---------- không gần trùng câu của kho KHTN 6, KHTN 8 và các kho KHTN 7 khác (lời giao việc; Rút ra N25, như tests/khtn7-gk2.js): đề bài
   cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Cặp từ
   tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "khối lượng nguyên tử", "khối lượng phân tử", "bảng tuần hoàn", "đồ thị quãng đường – thời gian", "quy tắc “3 giây”", "đường cao tốc", "xe chạy liền trước"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  // câu của các đề cố định và câu riêng của các đề ngẫu nhiên trong ba file, trừ kho này
  const tenKhac = new Map();
  BANKS.filter((b) => ["6-khtn.js", "8-khtn.js", "7-khtn.js"].includes(b.file) && !/^khtn7-gk1-/.test(b.id)).forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q, i) => tenKhac.set(q, b.id + "#" + (i + 1))));
  const khac = [...tenKhac.keys()];
  ["6-khtn.js", "8-khtn.js"].forEach((f) => assert.ok(khac.some((q) => BANKS.some((b) => b.file === f && b.questions.includes(q))), "có kho " + f + " để so"));
  assert.ok(khac.some((q) => kho1.includes(q) || BANKS.some((b) => b.id.startsWith("khtn7-ck1-de") && b.questions.includes(q))), "có kho KHTN 7 cuối kì I để so");
  const ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${tenKhac.get(p) || p.q.slice(0, 40)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 6, KHTN 8, KHTN 7 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 6, KHTN 8 hay kho KHTN 7 khác");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chủ đề, cách hỏi chung, tên các bước của phương pháp tìm hiểu tự nhiên, tên dụng cụ đo) thay bằng dấu ngăn, tên riêng nhiều
   chữ (GOP) gộp thành một từ trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng của một câu (số thập phân, số lớn hơn 40,
   trừ 100, 1 000, 3 600, 60, 90, 180, 360 và số có ở từ 5% số trang) không có từ ba số cùng ở một trang của KHTN 7 (dò bối cảnh, số liệu
   của bài tập, ví dụ trong sách; DO_SACH=1 in các trang có từ hai số chung để xem). */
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
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...TEN_BAI, ...CHU_DE.map((c) => c[0]), "mỗi ý sau đúng hay sai", "nào sau đây", "đề xuất vấn đề cần tìm hiểu", "đưa ra dự đoán khoa học để giải quyết vấn đề", "lập kế hoạch kiểm tra dự đoán",
  "thực hiện kế hoạch kiểm tra dự đoán", "đồng hồ đo thời gian hiện số", "cổng quang điện", "bảng tuần hoàn các nguyên tố hoá học", "đồ thị quãng đường – thời gian"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
// tên riêng nhiều chữ gộp thành một từ (sau khi bỏ cụm chung)
const GOP = ["Uỷ ban An toàn giao thông Quốc gia"];
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP.forEach((g) => { const a = " " + khongDau(g) + " ", b = " " + khongDau(g).replace(/ /g, "") + " "; while (t.includes(a)) t = t.replace(a, b); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
soCK1();
if (SACH.length) {
  assert.ok(SACH.some((f) => /khoa-hoc-tu-nhien-7/.test(f)), "OnUp-Book có Khoa học tự nhiên 7");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chuCau(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((d) => chuoi(d.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${d.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // số liệu riêng của từng câu so với từng trang của KHTN 7
  const trang = fs.readFileSync(SACH.find((f) => /khoa-hoc-tu-nhien-7/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  const dfSo = {}; trang.forEach((p) => p.so.forEach((x) => (dfSo[x] = (dfSo[x] || 0) + 1)));
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 40 && ![100, 1000, 3600, 60, 90, 180, 360].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s = soRieng(q); return trang.map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả các kho KHTN 7 cuối kì I, giữa kì II,
   cuối năm và câu riêng của các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn7-gk1-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; câu chấm tự động mỗi chủ đề (cả kho cuối kì I): " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất + ngắn nhất ở " + daiNgan.join(", ") + " câu nhiều lựa chọn.");
console.log("MATH OK");
