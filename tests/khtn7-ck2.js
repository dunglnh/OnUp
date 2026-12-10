// Kiểm tra ngân hàng KHTN 7 cuối năm của Phiên N7-ck2-khtn (data/banks/7-khtn.js: hai đề cố định khtn7-ck2-de1, khtn7-ck2-de2 và các câu
// riêng của đề ngẫu nhiên khtn7-ck2-ngau-nhien; Khoa học tự nhiên 7, Bài 18–42, trọng tâm Bài 33–42), theo mẫu tests/khtn7-gk2.js,
// tests/khtn9-ck2.js, tests/toan7-ck2.js. Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 7; số câu ôn
// và số câu mỗi chương so với lời dặn (note) của đề.
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id) và tính lại bằng
// code (so với ans, o[0], a): vật bị nam châm hút (VAT_LIEU_TU), ngưỡng khí oxygen của hô hấp ở thực vật (NGUONG_OXYGEN), nguyên tố rau ăn lá
// cần nhiều (RAU_AN_LA), hoa đơn tính, lưỡng tính (LOAI_HOA), đường đi của ống phấn (ONG_PHAN); bảng đặc điểm của lời giao việc: loại cảm
// ứng, tập tính (HIEN_TUONG, TAP_TINH, LOAI_TAP_TINH, CUP_KHI_CHAM: câu nhiều lựa chọn và từng ý đúng/sai), kiểu phát triển (VONG_DOI: các
// giai đoạn của sơ đồ vòng đời), hình thức sinh sản và cách trồng (HINH_THUC, SINH_SAN, NHAN_GIONG: sinh sản vô tính hay hữu tính, nảy chồi,
// trinh sản, sinh sản bào tử, sinh sản sinh dưỡng);
// tỉ lệ cây hướng sáng, lượng khí carbon dioxide chậu cây hấp thụ, chênh lệch tăng khối lượng của gà ngày rét, số lần phân chia của trùng
// roi, số cây khoai tây, số hạt của cây đậu, số bê con từ phôi tách, chiều cao tăng nhiều nhất trong tuần, số cá bột, số lần (lời giải phải
// có đúng các phép tính). Hình đọc lại: đồ thị mức độ sinh trưởng theo nhiệt độ (số trên hai trục cách đều, điểm gãy ở nút lưới, hai đầu
// đồ thị bằng 0 là giới hạn dưới, giới hạn trên), sơ đồ hai vòng đời (mỗi giai đoạn một ô, mỗi ô đúng một mũi tên đi ra, một mũi tên đi
// vào, đi từ trứng qua đủ các giai đoạn rồi trở về trứng; các lựa chọn là mệnh đề tính được từ sơ đồ, đúng một mệnh đề đúng), sơ đồ cấu
// tạo hoa có số chỉ bộ phận (bộ phận ở đầu đường kẻ của mỗi số tìm theo hình: đầu nhuỵ, vòi nhuỵ, bầu nhuỵ trên trục hoa, bao phấn ở đầu
// chỉ nhị, cánh hoa là hình khép kín), trùng roi phân chia (mỗi hàng gấp đôi hàng trên, mỗi trùng roi hai mũi tên xuống hai con); chữ
// trong hình cỡ từ 13, nằm trong khung, không đè nhau; bộ đọc hình tự thử với hình cố ý vẽ sai. Câu trả lời bằng số và câu có hình nào
// cũng phải có kiểm tra ở đây.
// Rồi: chữ như sách in năm 2026 (công thức có chữ số dưới dòng, tên chất như sách, dấu thanh kiểu cũ “hoá”, “thuỷ”, số ngăn hàng nghìn,
// dấu phẩy thập phân, tên cơ quan “Bộ Nông nghiệp và Môi trường” như tr. 155); mức độ và ma trận (11 chủ đề: 6 chủ đề ôn đúng chữ chủ đề
// của kho giữa kì II; Chương VIII, IX mỗi chương một chủ đề theo tên chương; Bài 39, 40 theo tên bài; Bài 41–42 gộp, Bài 41 ghi gọn; bài
// thực hành 35, 38 không có chủ đề riêng); hai đề cố định đúng ma trận, câu riêng chỉ ở ô có rút, chủ đề nào cũng có ít nhất 10 câu chấm
// tự động cho đề “Ôn chủ đề”; phần trọng tâm nhiều câu hơn hẳn phần ôn; dạng câu theo khung Công văn 7991 (mỗi phần ít nhất 4 câu đúng/sai
// 4 ý, không lặp kiểu Đ/S; ít nhất 3 câu trả lời bằng số); đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất
// ở không quá một phần ba (và không dưới một phần sáu) số câu nhiều lựa chọn của mỗi phần, không lặp chữ của nhãn chủ đề; rút thử nhiều
// lần; đề bài không trùng câu nào trong data/banks/7-khtn.js; câu ôn không trùng câu cùng chủ đề của kho giữa kì II (đề bài, chuỗi 6 từ
// của đề bài, đáp án); đề bài không chung chuỗi 6 từ với đề bài câu nào của kho KHTN 7 cuối kì I, giữa kì II, đáp án không trùng đáp án câu
// của hai kho đó; không gần trùng câu của data/banks/6-khtn.js và hai kho đó; dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với
// câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung) và lời dặn; nếu có ../OnUp-Book, so mọi trường chữ, cả chữ trong hình và
// lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang KHTN 7, và so với câu của mọi kho
// khác (không chuỗi 8 từ nào trùng). DA_XEM ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay. Mô tả script: tests/README.md, mục 3,
// “Lớp 7”.
// Chạy: node tests/khtn7-ck2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
// có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho KHTN 6, KHTN 7 cuối kì I, giữa kì II; DO_GK2=1 in chuỗi 5 từ
// của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (để người làm xem).

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const pool = BANKS.find((b) => b.pool && /^khtn7-ck2-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn7-ck2");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn7-ck2-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
const sum = (a) => a.reduce((s, v) => s + v, 0);
// câu của kho cuối kì I, giữa kì II lấy từ đề ngẫu nhiên của kho (hai đề cố định và câu riêng, câu nào cũng có src là mã đề gốc)
const ck1Pool = BANKS.find((b) => b.pool && /^khtn7-ck1-/.test(b.id)), gk2Pool = BANKS.find((b) => b.pool && /^khtn7-gk2-/.test(b.id));
assert.ok(ck1Pool && gk2Pool, "có kho KHTN 7 cuối kì I, giữa kì II để so");
const ck1 = ck1Pool.questions, gk2 = gk2Pool.questions;
// ba mã gắn vào kì thi cuối năm của khối 7; phạm vi KHTN của kì thi là Bài 18–42, trọng tâm Bài 33–42
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l7");
  assert.ok(ck2 && ck2.grades.includes(7), "có kì thi ck2-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l7 gắn " + id));
  assert.ok(/KHTN: Bài 18–42, trọng tâm Bài 33–42\./.test(ck2.scope), "phạm vi KHTN của ck2-l7: Bài 18–42, trọng tâm Bài 33–42"); }

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "4,5" → 4.5
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return (a.length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, " ") : a) + (b ? "," + b : ""); }; // 30000 → "30 000", 2000 → "2000"
const vnN = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, " "); // số trong chữ của đề, lời giải: “2 000”

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { x: +a.x, y: +a.y, t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const same = (p, q, e = 1e-6) => close(p[0], q[0], e) && close(p[1], q[1], e);
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const huong = (a, b) => { const L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
const tich = (u, v) => u[0] * v[0] + u[1] * v[1];
const ends = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];
const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const inEllipse = (p, e) => ((p[0] - e.cx) / e.rx) ** 2 + ((p[1] - e.cy) / e.ry) ** 2 <= 1;
// ước khung chữ (Noto Sans; chữ đậm rộng hơn), như tests/khtn7-gk2.js
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length;
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].trim().split(/[\s,]+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= v[0] && h[2] <= v[0] + v[2] && h[1] >= v[1] && h[3] <= v[1] + v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const trong = (p, r) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
const hcn = (a) => ({ x: num(a, "x"), y: num(a, "y"), w: num(a, "width"), h: num(a, "height") });
// mũi tên: đoạn thẳng màu ink và tam giác tô ink, mũi (điểm đầu của polygon) cách đầu đoạn thẳng 5–12 đơn vị, cùng hướng đoạn thẳng
const docMuiTen = (svg) => {
  const than = tags(svg, "line").filter((l) => l.stroke === "ink" && l["stroke-width"] === "2"), mui = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points));
  assert.equal(than.length, mui.length, "mỗi mũi tên một thân, một đầu");
  return than.map((l) => { const [a, b] = ends(l), m = mui.filter((g) => dist(g[0], b) > 5 && dist(g[0], b) < 12 && tich(huong(a, b), huong(b, g[0])) > 0.99);
    assert.equal(m.length, 1, "đầu mũi tên ở cuối thân, cùng hướng thân"); return { a, b: m[0][0] }; });
};

/* Đồ thị (như tests/khtn7-gk2.js): trục ngang, trục đứng màu ink chung gốc O; lưới màu line; số ghi dưới trục ngang (giữa) và bên trái trục
   đứng (canh phải), cách đều; tên trục: chữ dưới các số của trục ngang, chữ ở đầu trục đứng. Đường đồ thị là polyline màu acc nét 3, điểm
   gãy ở nút lưới. Trả về { tenX, tenY, p: [[x, y], …] } theo giá trị ghi trên trục. */
const docDoThi = (svg) => {
  const L = tags(svg, "line"), T = texts(svg), truc = L.filter((l) => l.stroke === "ink");
  const ngang = truc.filter((l) => l.y1 === l.y2), dung = truc.filter((l) => l.x1 === l.x2);
  assert.ok(truc.length === 2 && ngang.length === 1 && dung.length === 1, "một trục ngang, một trục đứng");
  const O = [num(ngang[0], "x1"), num(ngang[0], "y1")];
  assert.ok(same(O, [num(dung[0], "x1"), num(dung[0], "y1")]), "hai trục chung gốc O");
  const so = /^\d+$/, sx = T.filter((t) => t.anchor === "middle" && t.y > O[1] && t.y < O[1] + 25 && so.test(t.t)), sy = T.filter((t) => t.anchor === "end" && t.x < O[0] && so.test(t.t));
  const EPS = 0.2;
  const thang = (ds, k) => {
    assert.ok(ds.length >= 3, "trục có từ 3 số");
    const p = ds.map((t) => [k(t), val(t.t)]).sort((u, v) => u[1] - v[1]), z = p[p.length - 1], b = (z[1] - p[0][1]) / (z[0] - p[0][0]), a = p[0][1] - b * p[0][0];
    const buoc = Math.min(...p.slice(1).map(([, v], i) => v - p[i][1]));
    p.forEach(([x, v], i) => assert.ok(Math.abs((v - a) / b - x) < EPS && (!i || close(v - p[i - 1][1], buoc, 1e-9)), "số ghi trên trục không cách đều"));
    return (x) => tron(a + b * x, 6);
  };
  const xOf = thang(sx, (t) => t.x), yOf = thang(sy, (t) => t.y - 5);
  assert.ok(close(xOf(O[0]), 0, 1e-6) && close(yOf(O[1]), 0, 1e-6), "gốc O ứng với 0 trên cả hai trục");
  const tenX = T.filter((t) => !so.test(t.t) && t.y > O[1] + 25), tenY = T.filter((t) => !so.test(t.t) && t.y < O[1] - 100 && t.x >= O[0]);
  assert.ok(tenX.length === 1 && tenY.length === 1, "ghi tên hai trục");
  const luoi = L.filter((l) => l.stroke === "line"), doc = [O[0], ...luoi.filter((l) => l.x1 === l.x2).map((l) => num(l, "x1"))], nga = [O[1], ...luoi.filter((l) => l.y1 === l.y2).map((l) => num(l, "y1"))];
  const D = tags(svg, "polyline").filter((p) => p.stroke === "acc" && p["stroke-width"] === "3");
  assert.equal(D.length, 1, "một đường đồ thị");
  const Q = pts(D[0].points);
  Q.forEach(([x, y]) => assert.ok(doc.some((u) => Math.abs(u - x) < EPS) && nga.some((v) => Math.abs(v - y) < EPS), `điểm (${xOf(x)}; ${yOf(y)}) của đồ thị không ở nút lưới`));
  const P = Q.map(([x, y]) => [xOf(x), yOf(y)]);
  for (let i = 1; i < P.length; i++) assert.ok(P[i][0] > P[i - 1][0], "đồ thị đi sang phải");
  return { tenX: tenX[0].t, tenY: tenY[0].t, p: P };
};

/* Sơ đồ vòng đời: tên mỗi vòng đời “(k) …” chữ đậm; các ô ở dưới một tên thuộc vòng đời đó. Mỗi giai đoạn một ô chữ nhật bo góc (fill
   surface) có đúng một dòng chữ ở giữa; mỗi mũi tên đi từ cạnh một ô tới cạnh một ô khác cùng vòng đời. Mỗi ô đúng một mũi tên đi ra,
   một mũi tên đi vào; đi theo mũi tên từ ô “Trứng” qua đủ các ô rồi trở về “Trứng”. Trả về { k: { ten, o: [giai đoạn theo thứ tự] } }. */
const docVongDoi = (svg) => {
  const T = texts(svg), tieuDe = T.filter((t) => t.b && /^\(\d\) /.test(t.t)).sort((a, b) => a.y - b.y);
  assert.ok(tieuDe.length >= 2, "mỗi vòng đời có tên “(k) …” chữ đậm");
  const O = tags(svg, "rect").map((r) => {
    const b = hcn(r); assert.ok(r.fill === "surface" && +r.rx > 0, "ô là hình chữ nhật bo góc");
    const c = T.filter((t) => !t.b && trong(tamChu(t), b)); assert.equal(c.length, 1, "mỗi ô một dòng chữ");
    assert.ok(c[0].anchor === "middle" && close(c[0].x, b.x + b.w / 2, 0.06), "chữ ở giữa ô: " + c[0].t); assert.ok(rong(c[0]) <= b.w - 6, "chữ vừa ô: " + c[0].t);
    const vong = tieuDe.filter((t) => t.y < b.y).pop(); assert.ok(vong, "ô nằm dưới tên một vòng đời");
    return Object.assign(b, { ten: c[0].t, vong: vong.t });
  });
  const canh = (p, b) => ((close(p[0], b.x, 0.06) || close(p[0], b.x + b.w, 0.06)) && p[1] >= b.y - 0.06 && p[1] <= b.y + b.h + 0.06) ||
    ((close(p[1], b.y, 0.06) || close(p[1], b.y + b.h, 0.06)) && p[0] >= b.x - 0.06 && p[0] <= b.x + b.w + 0.06);
  const oCua = (p) => { const c = O.filter((b) => canh(p, b)); assert.equal(c.length, 1, "đầu mũi tên nằm trên cạnh của đúng một ô: " + p); return c[0]; };
  const mt = docMuiTen(svg).map(({ a, b }) => { const tu = oCua(a), den = oCua(b);
    assert.notEqual(tu, den, "mũi tên nối hai ô khác nhau"); assert.equal(tu.vong, den.vong, "mũi tên nối hai ô của cùng một vòng đời"); return { tu, den }; });
  const kq = {};
  tieuDe.forEach((td) => {
    const os = O.filter((b) => b.vong === td.t); assert.ok(os.length >= 3, td.t + ": từ 3 giai đoạn");
    os.forEach((b) => { assert.equal(mt.filter((m) => m.tu === b).length, 1, b.ten + ": đúng một mũi tên đi ra"); assert.equal(mt.filter((m) => m.den === b).length, 1, b.ten + ": đúng một mũi tên đi vào"); });
    const dau = os.find((b) => b.ten === "Trứng"); assert.ok(dau, td.t + ": có giai đoạn trứng");
    const chuoi = [dau];
    for (let b = mt.find((m) => m.tu === dau).den; b !== dau; b = mt.find((m) => m.tu === b).den) { assert.ok(chuoi.length < os.length, td.t + ": vòng khép kín"); chuoi.push(b); }
    assert.equal(chuoi.length, os.length, td.t + ": mũi tên đi qua đủ các giai đoạn rồi trở về trứng");
    kq[/^\((\d)\)/.exec(td.t)[1]] = { ten: td.t.replace(/^\(\d\) /, ""), o: chuoi.map((b) => b.ten) };
  });
  return kq;
};

/* Số đánh dấu (như tests/khtn6-gk2.js): chữ số trong một vòng tròn nhỏ (r = 11), một đường kẻ đi từ mép vòng tròn tới bộ phận được chỉ.
   Trả về điểm cuối đường kẻ của từng số và các đường kẻ còn lại. */
const docSo = (svg) => {
  const so = tags(svg, "circle").filter((c) => num(c, "r") === 11), lines = tags(svg, "line"), at = {}, leaders = [];
  texts(svg).filter((t) => /^\d$/.test(t.t)).forEach((t) => {
    const c = so.find((s) => Math.hypot(num(s, "cx") - t.x, num(s, "cy") - (t.y - 5)) < 1);
    assert.ok(c, "số " + t.t + " cần nằm trong một vòng tròn nhỏ");
    const l = lines.filter((x) => Math.abs(Math.hypot(num(x, "x1") - num(c, "cx"), num(x, "y1") - num(c, "cy")) - 11) < 0.5);
    assert.equal(l.length, 1, "số " + t.t + " cần đúng một đường kẻ");
    at[t.t] = ends(l[0])[1]; leaders.push(l[0]);
  });
  assert.deepEqual(Object.keys(at).sort(), ["1", "2", "3", "4"], "hình đánh số 1, 2, 3, 4");
  return { at, other: lines.filter((l) => !leaders.includes(l)) };
};
/* Sơ đồ cấu tạo hoa lưỡng tính: trục hoa là đường thẳng đứng chung của cuống và vòi nhuỵ. Trên trục có ba ellipse: đầu nhuỵ (trên cùng,
   dẹt), bầu nhuỵ (đứng, rx < ry), đế hoa (dẹt, rx > 2ry); vòi nhuỵ nối bầu nhuỵ với đầu nhuỵ, cuống ở dưới đế hoa, bầu nhuỵ đặt trên đế hoa.
   Ngoài trục: mỗi nhị là một đoạn thẳng xiên (chỉ nhị) đi lên từ đế hoa, ở đầu có một ellipse (bao phấn); cánh hoa là hình khép kín (path
   M … Q … Q … Z). Trả về tên bộ phận ở đầu đường kẻ của mỗi số (đúng một bộ phận). */
const quad = (d) => {
  const tk = d.trim().split(/[\s,]+/), out = []; let i = 0, cur = null;
  while (i < tk.length) { const c = tk[i++];
    if (c === "M") { cur = [+tk[i++], +tk[i++]]; out.push(cur); }
    else if (c === "Q") { const k = [+tk[i++], +tk[i++]], e = [+tk[i++], +tk[i++]];
      for (let s = 1; s <= 30; s++) { const t = s / 30, u = 1 - t; out.push([0, 1].map((j) => u * u * cur[j] + 2 * u * t * k[j] + t * t * e[j])); } cur = e; }
    else assert.ok(c === "Z", "cánh hoa chỉ dùng M, Q, Z"); }
  return out;
};
const trongDaGiac = (p, P) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < ((P[j][0] - P[i][0]) * (p[1] - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
const docHoa = (svg) => {
  const { at, other } = docSo(svg);
  const E = tags(svg, "ellipse").map((e) => ({ cx: num(e, "cx"), cy: num(e, "cy"), rx: num(e, "rx"), ry: num(e, "ry") }));
  const dung = other.filter((l) => l.x1 === l.x2), xien = other.filter((l) => l.x1 !== l.x2);
  assert.ok(dung.length === 2, "trục hoa: cuống và vòi nhuỵ là hai đoạn thẳng đứng");
  const X = num(dung[0], "x1"); assert.equal(num(dung[1], "x1"), X, "cuống và vòi nhuỵ cùng trên trục hoa");
  const tren = E.filter((e) => close(e.cx, X, 0.01)).sort((a, b) => a.cy - b.cy), ngoai = E.filter((e) => !close(e.cx, X, 0.01));
  assert.equal(tren.length, 3, "trên trục có đầu nhuỵ, bầu nhuỵ, đế hoa");
  const [dau, bau, de] = tren;
  assert.ok(dau.rx > dau.ry && bau.ry > bau.rx && de.rx > 2 * de.ry, "đầu nhuỵ dẹt, bầu nhuỵ đứng, đế hoa dẹt");
  assert.ok(close(bau.cy + bau.ry, de.cy - de.ry, 0.6), "bầu nhuỵ đặt trên đế hoa");
  const [voi, cuong] = dung.map(ends).sort((a, b) => Math.min(a[0][1], a[1][1]) - Math.min(b[0][1], b[1][1]));
  const yv = voi.map((p) => p[1]).sort((a, b) => a - b), yc = cuong.map((p) => p[1]).sort((a, b) => a - b);
  assert.ok(Math.abs(yv[1] - (bau.cy - bau.ry)) < 0.6 && Math.abs(yv[0] - (dau.cy + dau.ry)) < 2, "vòi nhuỵ nối bầu nhuỵ với đầu nhuỵ");
  assert.ok(Math.abs(yc[0] - (de.cy + de.ry)) < 2, "cuống ở dưới đế hoa");
  assert.ok(ngoai.length === 2 && xien.length === 2, "hai nhị: chỉ nhị và bao phấn");
  const nhi = xien.map((l) => { const [a, b] = ends(l).sort((p, q) => q[1] - p[1]); // a: gốc (dưới), b: đầu (trên)
    assert.ok(inEllipse(a, { cx: de.cx, cy: de.cy, rx: de.rx + 1, ry: de.ry + 1 }) || Math.abs(a[1] - (de.cy - de.ry)) < 1, "chỉ nhị mọc từ đế hoa");
    const bp = ngoai.filter((e) => inEllipse(b, { cx: e.cx, cy: e.cy, rx: e.rx + 0.5, ry: e.ry + 0.5 })); assert.equal(bp.length, 1, "đầu chỉ nhị có đúng một bao phấn"); return { l: [a, b], bp: bp[0] }; });
  const canh = tags(svg, "path").map((p) => { assert.ok(/Z\s*$/.test(p.d), "cánh hoa là hình khép kín"); return quad(p.d); });
  assert.equal(canh.length, 2, "hai cánh hoa");
  const nua = (l) => num(l, "stroke-width") / 2 + 0.6;
  const boPhan = (p) => [
    inEllipse(p, dau) && "Đầu nhuỵ", inEllipse(p, bau) && "Bầu nhuỵ", inEllipse(p, de) && "Đế hoa",
    nhi.some((n) => inEllipse(p, n.bp)) && "Bao phấn", nhi.some((n) => segDist(p, ...n.l) <= nua(xien[0]) && !inEllipse(p, n.bp)) && "Chỉ nhị",
    segDist(p, ...voi) <= nua(dung[0]) + 0.5 && !inEllipse(p, dau) && !inEllipse(p, bau) && "Vòi nhuỵ",
    segDist(p, ...cuong) <= 2 && !inEllipse(p, de) && "Cuống", canh.some((c) => trongDaGiac(p, c)) && "Cánh hoa",
  ].filter(Boolean);
  const kq = {};
  Object.entries(at).forEach(([k, p]) => { const b = boPhan(p); assert.equal(b.length, 1, `đầu đường kẻ của số ${k} phải nằm trên đúng một bộ phận, đang nằm trên: ${b.join(", ") || "không bộ phận nào"}`); kq[k] = b[0]; });
  return kq;
};

/* Trùng roi phân chia: mỗi trùng roi là một ellipse (rx 17, ry 9); mỗi hàng (cùng cy) một thế hệ, chữ ở bên trái hàng ghi thế hệ (“Ban
   đầu”, “Sau k lần”); mỗi trùng roi (trừ hàng cuối) có đúng hai mũi tên đi từ giữa cạnh dưới xuống giữa cạnh trên của hai trùng roi ở hàng
   ngay dưới, mỗi trùng roi con có đúng một mũi tên đi vào. Trả về số trùng roi của từng hàng theo số lần phân chia. */
const docTrungRoi = (svg) => {
  const E = tags(svg, "ellipse").map((e) => ({ cx: num(e, "cx"), cy: num(e, "cy"), rx: num(e, "rx"), ry: num(e, "ry") })), T = texts(svg);
  const ys = [...new Set(E.map((e) => e.cy))].sort((a, b) => a - b), hang = ys.map((y) => E.filter((e) => e.cy === y));
  const lan = ys.map((y) => { const t = T.filter((u) => close(u.y - 5, y, 0.01) && u.x < Math.min(...E.map((e) => e.cx - e.rx)) - 20); assert.equal(t.length, 1, "mỗi hàng một chữ ghi thế hệ ở bên trái");
    const m = /^(?:Ban đầu|Sau (\d+) lần)$/.exec(t[0].t); assert.ok(m, "chữ ghi thế hệ: " + t[0].t); return m[1] ? +m[1] : 0; });
  lan.forEach((k, i) => assert.equal(k, i, "các hàng xếp theo số lần phân chia"));
  const mt = docMuiTen(svg), oCua = (p, tren) => { const c = E.filter((e) => close(p[0], e.cx, 0.06) && close(p[1], tren ? e.cy - e.ry : e.cy + e.ry, 0.06)); assert.equal(c.length, 1, "mũi tên nối giữa cạnh dưới với giữa cạnh trên của trùng roi"); return c[0]; };
  const noi = mt.map(({ a, b }) => ({ tu: oCua(a, false), den: oCua(b, true) }));
  hang.forEach((h, i) => h.forEach((e) => {
    if (i < hang.length - 1) { const con = noi.filter((n) => n.tu === e).map((n) => n.den); assert.equal(con.length, 2, "mỗi trùng roi phân chia thành hai"); con.forEach((c) => assert.ok(hang[i + 1].includes(c), "trùng roi con ở hàng ngay dưới")); }
    if (i > 0) assert.equal(noi.filter((n) => n.den === e).length, 1, "mỗi trùng roi con có một trùng roi mẹ");
  }));
  return hang.map((h) => h.length);
};

/* ---------- bảng của bài (theo sách Khoa học tự nhiên 7 in năm 2026) ---------- */
// Bài 18–19: vật liệu bị nam châm hút (sắt, thép, cobalt, nickel); Bài 26: dưới 5% khí oxygen thì hô hấp ở thực vật giảm; Bài 30: rau ăn
// thân, lá cần nhiều nitrogen; Bài 40: hoa đơn tính, lưỡng tính (mướp, bí,
// dưa chuột, liễu, dưa hấu là hoa đơn tính; li, hồng, đào là hoa lưỡng tính; sen, dâm bụt, cà chua có cả nhị và nhuỵ), ống phấn xuyên qua
// vòi nhuỵ vào bầu nhuỵ.
const VAT_LIEU_TU = { sắt: true, thép: true, cobalt: true, nickel: true, nhôm: false, đồng: false, vàng: false, bạc: false, "thuỷ tinh": false, "sạn đá": false, giấy: false };
const NGUONG_OXYGEN = "5%", RAU_AN_LA = "Nitrogen", ONG_PHAN = "Vòi nhuỵ";
const LOAI_HOA = { mướp: "đơn tính", bí: "đơn tính", "dưa chuột": "đơn tính", liễu: "đơn tính", "dưa hấu": "đơn tính", li: "lưỡng tính", hồng: "lưỡng tính", đào: "lưỡng tính",
  sen: "lưỡng tính", "dâm bụt": "lưỡng tính", "cà chua": "lưỡng tính" };
// Bài 33 (tr. 138–140): cảm ứng là phản ứng của sinh vật đối với kích thích từ môi trường (cây hướng về phía có ánh sáng, rễ mọc về phía nguồn
// nước, lá cây trinh nữ cụp lại khi bị chạm; vật không sống, phần đã chết của cây không có cảm ứng); tập tính bẩm sinh sinh ra đã có, đặc
// trưng cho loài, tập tính học được hình thành trong quá trình sống nhờ học tập, rút kinh nghiệm; các tập tính thường gặp (kiếm ăn, bảo vệ
// lãnh thổ, sinh sản, chăm sóc con non, di cư; Bảng 33.2: đánh dấu lãnh thổ, sống theo đàn). Hiện tượng của các câu trong kho → loại.
const HIEN_TUONG = {
  "Hoa mười giờ nở ra khi có nắng ấm": "cảm ứng ở thực vật", "Hoa hướng dương quay về phía mặt trời": "cảm ứng ở thực vật",
  "Cây bàng rụng hết lá vào mùa đông": "cảm ứng ở thực vật", "Khi trời tối, các lá chét của cây me khép lại": "cảm ứng ở thực vật",
  "Tua cuốn của cây mướp quấn quanh chiếc cọc khi chạm vào cọc": "cảm ứng ở thực vật",
  "Đất trong chậu cây khô nứt khi nắng to": "không phải cảm ứng", "Cành cây khô bị gió thổi gãy": "không phải cảm ứng",
  "Chiếc lá đã rụng bị nắng làm khô giòn": "không phải cảm ứng", "Gà con lớn thêm, nặng hơn sau mỗi tuần nuôi": "sinh trưởng",
  "Chim sẻ tha cỏ khô về làm tổ để đẻ trứng": "tập tính sinh sản", "Nhện giăng tơ để bắt mồi": "tập tính bẩm sinh",
  "Chó chạy lại khi nghe chủ gọi tên": "tập tính học được" };
const TAP_TINH = { "bẩm sinh": { sinhRaDaCo: true, phaiHoc: false, caLoai: true }, "học được": { sinhRaDaCo: false, phaiHoc: true, caLoai: false } };
const LOAI_TAP_TINH = ["kiếm ăn", "bảo vệ lãnh thổ", "sinh sản", "chăm sóc con non", "di cư", "đánh dấu lãnh thổ", "sống theo đàn"], TAP_TINH_CUA = { sếu: "di cư" };
const CUP_KHI_CHAM = { "trinh nữ": true, bàng: false };
// Bài 37 (Hình 37.5, tr. 155): vòng đời của muỗi, bướm có giai đoạn ấu trùng (sâu non) và nhộng; châu chấu không có giai đoạn nhộng, trứng nở
// ra con non giống con trưởng thành (kiểu phát triển). Các giai đoạn theo thứ tự, bắt đầu từ trứng.
const VONG_DOI = { "Châu chấu": ["Trứng", "Châu chấu non", "Châu chấu trưởng thành"], "Bướm cải": ["Trứng", "Sâu non", "Nhộng", "Bướm"] };
// Bài 39 (tr. 158–160): thực vật sinh sản vô tính bằng sinh sản sinh dưỡng (chủ yếu; từ rễ, thân, lá như khoai lang, dâu tây; giâm cành mía,
// sắn) và sinh sản bào tử (rêu, dương xỉ); động vật: phân đôi (trùng roi, Hình 39.2), nảy chồi (thuỷ tức; san hô dính với cơ thể mẹ thành tập
// đoàn), phân mảnh, trinh sản (ở ong mật, trứng không được thụ tinh phát triển thành ong đực); Bài 40: cây mọc từ hạt, động vật mang thai, đẻ
// trứng là sinh sản hữu tính. Sinh vật, cây của các câu trong kho → hình thức sinh sản, bộ phận dùng để trồng.
const HINH_THUC = ["Phân đôi", "Nảy chồi", "Phân mảnh", "Trinh sản", "Sinh sản bằng bào tử", "Sinh sản sinh dưỡng"], VO_TINH_CHU_YEU = "Sinh sản sinh dưỡng";
const SINH_SAN = { "trùng roi": "Phân đôi", "san hô": "Nảy chồi", "ong đực": "Trinh sản", rêu: "Sinh sản bằng bào tử", "dương xỉ": "Sinh sản bằng bào tử",
  "rau má": "Sinh sản sinh dưỡng", "hạt đỗ": "hữu tính", mèo: "hữu tính", lúa: "hữu tính" };
const TRINH_SAN_TU = "trứng không được thụ tinh";
const NHAN_GIONG = { lúa: ["hạt"], mía: ["đoạn thân"], "khoai lang": ["củ", "đoạn thân"], gừng: ["củ"] };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code. */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const motDung = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn đúng"); return d[0]; };
const CHECKS = [
  /* ----- ôn Chương VI, VII ----- */
  { id: "de1", has: "đặt những thanh nam châm trên đường đi của nguyên liệu", right: (q) => motDung(q, (o) => {
    const m = /^Giữ lại những (?:mảnh|hạt|mẩu|vụn) (sắt|sạn đá|nhôm|giấy) /.exec(o); assert.ok(m, "đọc được vật liệu: " + o); return VAT_LIEU_TU[m[1]]; }) },
  { id: "de2", has: "Vật nào bị nam châm hút", right: (q) => motDung(q, (o) => {
    const m = / bằng (.+)$/.exec(o); assert.ok(m && m[1] in VAT_LIEU_TU, "biết vật liệu: " + o); return VAT_LIEU_TU[m[1]]; }) },
  { id: "de2", has: "Trong 4 giờ chiếu sáng, chậu cây hấp thụ", right: (q) => {
    const [dt] = so(q, /tổng diện tích lá khoảng (\d+) dm²/), [cd] = so(q, /cường độ quang hợp trung bình (\d+) mg/), [gio] = so(q, /Trong (\d+) giờ chiếu sáng/);
    coX(q, `${dt} · ${cd} = ${dt * cd}`, `${dt * cd} · ${gio} = ${dt * cd * gio}`); return dt * cd * gio; } },
  { id: "de2", has: "giảm xuống dưới khoảng bao nhiêu thì cường độ hô hấp giảm", right: () => NGUONG_OXYGEN },
  { id: "de2", has: "cần bón nhiều phân có nguyên tố nào", right: () => RAU_AN_LA },
  /* ----- Chương VIII ----- */
  { id: "de1", has: "Bạn Mai gieo 40 hạt đậu", right: (q) => {
    const [n] = so(q, /gieo (\d+) hạt/), [k] = so(q, /đếm được (\d+) cây con/); coX(q, `${k} : ${n} · 100% = ${k * 100 / n}%`); return (k * 100) / n; } },
  { id: "de1", has: "Hiện tượng nào sau đây là cảm ứng ở thực vật?", right: (q) => motDung(q, (o) => { assert.ok(o in HIEN_TUONG, "biết hiện tượng: " + o); return HIEN_TUONG[o] === "cảm ứng ở thực vật"; }) },
  { id: "own", has: "Ví dụ nào sau đây là một tập tính của động vật?", right: (q) => motDung(q, (o) => { assert.ok(o in HIEN_TUONG, "biết hiện tượng: " + o); return HIEN_TUONG[o].startsWith("tập tính"); }) },
  { id: "de1", has: "Mỗi ý sau về tập tính của các con vật đúng hay sai?", right: (q) => q.o.map((s) => {
    const m = /^(.+) là tập tính (bẩm sinh|học được)\.$/.exec(s); if (m) { assert.ok(m[1] in HIEN_TUONG, "biết hiện tượng: " + m[1]); return HIEN_TUONG[m[1]] === "tập tính " + m[2]; }
    if (s === "Tập tính bẩm sinh có ở mọi cá thể cùng loài, không phải học.") return TAP_TINH["bẩm sinh"].caLoai && !TAP_TINH["bẩm sinh"].phaiHoc;
    if (s === "Tập tính học được có sẵn ngay từ khi con vật mới sinh ra.") return TAP_TINH["học được"].sinhRaDaCo;
    return assert.fail("không rõ ý: " + s); }) },
  { id: "de1", has: "Mỗi ý sau về cảm ứng ở thực vật đúng hay sai?", right: (q) => q.o.map((s) => {
    if (s === "Thực vật không có cảm ứng vì không di chuyển được như động vật.") return !Object.values(HIEN_TUONG).includes("cảm ứng ở thực vật");
    const m = /^Lá cây (\S+) cụp lại ngay khi bị chạm nhẹ, giống như lá cây (.+)\.$/.exec(s);
    if (m) { assert.ok(m[1] in CUP_KHI_CHAM && CUP_KHI_CHAM[m[2]], "biết cây " + m[1] + "; cây so sánh cụp lá khi bị chạm"); return CUP_KHI_CHAM[m[1]]; }
    const h = s.replace(/\.$/, ""); assert.ok(h in HIEN_TUONG, "không rõ ý: " + s); return HIEN_TUONG[h] === "cảm ứng ở thực vật"; }) },
  { id: "de2", has: "những đàn sếu bay về phương nam", right: (q) => {
    assert.ok(q.o.every((o) => LOAI_TAP_TINH.includes(o.replace(/^Tập tính /, ""))), "lựa chọn là các tập tính như sách"); return "Tập tính " + TAP_TINH_CUA.sếu; } },
  /* ----- Chương IX ----- */
  { id: "de1", has: "mức độ sinh trưởng của một loài tôm nuôi", right: (q) => {
    const d = docDoThi(q.svg); assert.ok(d.tenX === "Nhiệt độ (°C)" && d.tenY === "Mức độ sinh trưởng", "tên trục");
    const p = d.p, duoi = p[0][0], trenG = p[p.length - 1][0];
    assert.ok(p[0][1] === 0 && p[p.length - 1][1] === 0 && p.slice(1, -1).every((x) => x[1] > 0), "đồ thị bằng 0 ở hai đầu (giới hạn dưới, giới hạn trên), dương ở giữa");
    coX(q, `${duoi} °C`, `${trenG} °C`, `${trenG} − ${duoi} = ${trenG - duoi}`); return trenG - duoi; } },
  { id: "de2", has: "sơ đồ vòng đời của châu chấu (1) và bướm cải (2)", right: (q) => {
    const v = docVongDoi(q.svg); assert.ok(v[1] && v[1].ten === "Châu chấu" && v[2] && v[2].ten === "Bướm cải", "tên hai vòng đời như đề");
    [1, 2].forEach((k) => assert.deepEqual(v[k].o, VONG_DOI[v[k].ten], "các giai đoạn của vòng đời " + v[k].ten + " như bảng VONG_DOI"));
    const co = (k, g) => v[k].o.includes(g), lien = (k) => v[k].o[1] === v[k].o[v[k].o.length - 1];
    const MD = { "Chỉ vòng đời (2) có giai đoạn nhộng": co(2, "Nhộng") && !co(1, "Nhộng"), "Cả hai vòng đời đều có giai đoạn nhộng": co(1, "Nhộng") && co(2, "Nhộng"),
      "Vòng đời (1) có nhiều giai đoạn hơn vòng đời (2)": v[1].o.length > v[2].o.length, "Ở cả hai loài, trứng nở ra ngay con trưởng thành": lien(1) && lien(2) };
    assert.deepEqual(q.o.slice().sort(), Object.keys(MD).sort(), "lựa chọn là các mệnh đề tính được từ sơ đồ");
    coX(q, v[1].o.join(", ").toLowerCase(), v[2].o.join(", ").toLowerCase()); return motDung(q, (o) => MD[o]); } },
  { id: "de2", has: "Sau 10 ngày rét đậm như vậy", right: (q) => {
    const [a] = so(q, /tăng trung bình (\d+) g mỗi ngày/), [b] = so(q, /chỉ tăng khoảng (\d+) g mỗi ngày/), [d] = so(q, /Sau (\d+) ngày rét/);
    coX(q, `${a} − ${b} = ${a - b}`, `${a - b} · ${d} = ${(a - b) * d}`); return (a - b) * d; } },
  { id: "own", has: "Bạn Lan đo chiều cao một cây đậu", right: (q) => {
    const h = [...q.q.matchAll(/tuần (\d+): (\d+) cm/g)].map((m) => [+m[1], +m[2]]); assert.ok(h.length >= 4, "đề ghi chiều cao từ 4 tuần");
    h.forEach(([t], i) => assert.equal(t, i + 1, "các tuần liên tiếp"));
    const tang = h.slice(1).map(([, c], i) => c - h[i][1]); tang.forEach((d, i) => coX(q, `${h[i + 1][1]} − ${h[i][1]} = ${d}`));
    assert.equal(tang.filter((d) => d === Math.max(...tang)).length, 1, "đúng một tuần tăng nhiều nhất"); return Math.max(...tang); } },
  /* ----- Chương X ----- */
  { id: "de1", has: "Trường hợp nào sau đây là sinh sản vô tính?", right: (q) => motDung(q, (o) => {
    const k = Object.keys(SINH_SAN).filter((s) => o.toLowerCase().includes(s)); assert.equal(k.length, 1, "biết sinh vật của lựa chọn: " + o); return SINH_SAN[k[0]] !== "hữu tính"; }) },
  { id: "de1", has: "khi nói về cây xanh sinh sản vô tính", right: (q) => q.o.map((s) => {
    if (s === "Từ các mầm trên củ gừng có thể mọc lên những cây gừng mới.") return NHAN_GIONG.gừng.includes("củ");
    if (s === "Rêu, dương xỉ có thể sinh sản bằng bào tử.") return ["rêu", "dương xỉ"].every((k) => SINH_SAN[k] === "Sinh sản bằng bào tử");
    if (s === "Ở thực vật, sinh sản bằng bào tử phổ biến hơn sinh sản sinh dưỡng.") return VO_TINH_CHU_YEU === "Sinh sản bằng bào tử";
    if (s === "Cây con mọc từ một đoạn thân của cây mẹ là nhờ có hạt phấn.") return !HINH_THUC.includes("Sinh sản sinh dưỡng");
    return assert.fail("không rõ ý: " + s); }) },
  { id: "own", has: "cách nhân giống cây bằng rễ, thân, lá", right: (q) => q.o.map((s) => {
    const m = /^Cây (\S+) thường được trồng bằng (?:cách cắm )?(lá|những đoạn thân)/.exec(s);
    if (m) { assert.ok(m[1] in NHAN_GIONG, "biết cây " + m[1]); return NHAN_GIONG[m[1]].includes(m[2] === "lá" ? "lá" : "đoạn thân"); }
    if (s === "Mọi loài thực vật đều chỉ sinh sản bằng hạt.") return Object.values(NHAN_GIONG).every((v) => v.join() === "hạt");
    if (s === "Củ khoai lang chỉ dùng để ăn, không mọc thành cây được.") return !NHAN_GIONG["khoai lang"].includes("củ");
    return assert.fail("không rõ ý: " + s); }) },
  { id: "de2", has: "Ở san hô, từ thân mỗi con mẹ mọc ra", right: (q) => {
    assert.ok(q.o.every((o) => HINH_THUC.includes(o)), "lựa chọn là tên hình thức sinh sản vô tính như sách"); return SINH_SAN["san hô"]; } },
  { id: "own", has: "Ở loài ong mật, ong đực được phát triển từ", right: (q) => { assert.equal(SINH_SAN["ong đực"], "Trinh sản", "ong đực sinh ra nhờ trinh sản");
    assert.ok(q.o.slice(1).every((o) => /^trứng đã (?:được )?thụ tinh/.test(o)), "lựa chọn sai là trứng đã thụ tinh"); return TRINH_SAN_TU; } },
  { id: "de1", has: "mô tả trùng roi sinh sản", right: (q) => {
    const h = docTrungRoi(q.svg); h.forEach((k, i) => assert.equal(k, 2 ** i, "sau mỗi lần phân chia, số trùng roi gấp đôi"));
    assert.ok(SINH_SAN["trùng roi"] === "Phân đôi" && q.q.includes("tự phân chia thành hai"), "trùng roi sinh sản bằng phân đôi");
    const [gio] = so(q, /cứ (\d+) giờ/), [ngay] = so(q, /sau (\d+) ngày/), lan = (ngay * 24) / gio; assert.ok(Number.isInteger(lan), "số lần phân chia là số tự nhiên");
    coX(q, `${ngay * 24} : ${gio} = ${lan}`, Array(lan).fill(2).join(" · ") + " = " + 2 ** lan); return 2 ** lan; } },
  { id: "de2", has: "Bác Hai trồng khoai tây bằng củ", right: (q) => {
    const [cu] = so(q, /có (\d+) củ giống/), [mat] = so(q, /mỗi củ có (\d+) mắt mầm/), [pt] = so(q, /(\d+)% số miếng/), mieng = cu * mat, cay = (mieng * pt) / 100;
    assert.ok(Number.isInteger(cay), "số cây là số tự nhiên"); coX(q, `${cu} · ${mat} = ${mieng}`, `${mieng} · ${pt} : 100 = ${cay}`); return cay; } },
  { id: "de1", has: "Hoa nào sau đây là hoa đơn tính", right: (q) => motDung(q, (o) => { const m = /^Hoa (.+)$/.exec(o); assert.ok(m && m[1] in LOAI_HOA, "biết loại hoa: " + o); return LOAI_HOA[m[1]] === "đơn tính"; }) },
  { id: "de1", has: "Ống phấn mọc dài xuyên qua bộ phận nào", right: (q) => {
    const h = docHoa(q.svg), k = Object.keys(h).filter((s) => h[s] === ONG_PHAN); assert.equal(k.length, 1, "đúng một số chỉ " + ONG_PHAN.toLowerCase());
    assert.deepEqual(q.o.slice().sort(), Object.keys(h).map((s) => "Bộ phận (" + s + ")").sort(), "lựa chọn là các số trong hình");
    Object.entries(h).forEach(([s, b]) => b !== ONG_PHAN && assert.ok(q.x.includes(`(${s}) là ${b.toLowerCase()}`) || q.x.includes(`(${s}) là phần đầu của một nhị`), "lời giải gọi đúng tên bộ phận (" + s + ")"));
    coX(q, `Bộ phận (${k[0]}) là ${ONG_PHAN.toLowerCase()}`); return "Bộ phận (" + k[0] + ")"; } },
  { id: "de1", has: "Một cây đậu có 12 bông hoa", right: (q) => {
    const [hoa] = so(q, /có (\d+) bông hoa/), [noan] = so(q, /có (\d+) noãn/), [pt] = so(q, /chỉ (\d+)% số noãn/), moi = (noan * pt) / 100;
    assert.ok(Number.isInteger(moi), "số noãn được thụ tinh là số tự nhiên"); coX(q, `${noan} · ${pt} : 100 = ${moi}`, `${hoa} · ${moi} = ${hoa * moi}`); return hoa * moi; } },
  { id: "own", has: "Một con cá mè cái đẻ khoảng", right: (q) => {
    const [trung] = so(q, /đẻ khoảng ([\d ]+) trứng/), [pt] = so(q, /khoảng (\d+)% số trứng/), ca = (trung * pt) / 100;
    coX(q, `${vnN(trung)} · ${pt} : 100 = ${vnN(ca)}`); return ca; } },
  { id: "de1", has: "lấy được 8 phôi tốt", right: (q) => {
    const [phoi] = so(q, /lấy được (\d+) phôi/), [phan] = so(q, /tách thành (\d+) phần/), [pt] = so(q, /chỉ (\d+)% số phôi/), cay = phoi * phan, be = (cay * pt) / 100;
    assert.ok(Number.isInteger(be), "số bê con là số tự nhiên"); coX(q, `${phoi} · ${phan} = ${cay}`, `${cay} · ${pt} : 100 = ${be}`); return be; } },
  { id: "own", has: "Nhờ thụ tinh nhân tạo, tinh trùng của một con bò đực", right: (q) => {
    const [a] = so(q, /khoảng ([\d ]+) con bò cái mỗi năm/), [b] = so(q, /chỉ được khoảng (\d+) con/); coX(q, `${vnN(a)} : ${b} = ${a / b}`); return a / b; } },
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
// bộ đọc hình bắt được hình vẽ sai: điểm đồ thị lệch nút lưới, mũi tên vòng đời nối nhầm ô, đường kẻ của số chỉ sang bộ phận khác hay chỉ
// vào khoảng trống, hàng trùng roi thiếu một con, chữ trong hình quá nhỏ
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, svg) => Object.assign({}, q, { svg });
  const dt = cau("mức độ sinh trưởng của một loài tôm nuôi");
  assert.throws(() => docDoThi(dt.svg.replace(/(<polyline points="[\d.]+,[\d.]+ )([\d.]+),/, (m0, a, x) => a + (+x + 7) + ",")), /nút lưới/);
  const vd = cau("sơ đồ vòng đời của châu chấu (1) và bướm cải (2)");
  const lech = vd.svg.replace(/(<line x1="[\d.]+" y1="[\d.]+" x2="[\d.]+" y2="[\d.]+" stroke="ink" stroke-width="2"\/><polygon points=")([\d.]+),([\d.]+)/, (m0, a, x, y) => a + (+x + 3) + "," + (+y + 3));
  assert.notEqual(lech, vd.svg); assert.throws(() => docVongDoi(lech), /đầu mũi tên/);
  const hoa = cau("Ống phấn mọc dài xuyên qua bộ phận nào"), hName = "Ống phấn mọc dài xuyên qua bộ phận nào";
  const kVoi = Object.entries(docHoa(hoa.svg)).find(([, b]) => b === ONG_PHAN)[0];
  const doiDau = (svg, k, p) => { const c = /<circle cx="([\d.]+)" cy="([\d.]+)" r="11"[^>]*\/><text[^>]*>(\d)<\/text><line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g;
    return svg.replace(c, (m0, cx, cy, s, x1, y1, x2, y2) => (s === k ? m0.replace(`x2="${x2}" y2="${y2}"`, `x2="${p[0]}" y2="${p[1]}"`) : m0)); };
  const vaoBau = doiDau(hoa.svg, kVoi, [150, 172]); assert.notEqual(vaoBau, hoa.svg); assert.throws(() => tim(hName).right(sua(hoa, vaoBau)), /vòi nhuỵ|lời giải gọi đúng tên/);
  assert.throws(() => docHoa(doiDau(hoa.svg, kVoi, [128, 140])), /không bộ phận nào/);
  const tr = cau("mô tả trùng roi sinh sản"), thieu = tr.svg.replace(/<ellipse cx="290"[^>]*\/><path[^>]*\/>/, "").replace(/<line x1="260"[^>]*x2="[\d.]+" y2="[\d.]+" stroke="ink" stroke-width="2"\/><polygon points="290[^"]*" fill="ink"\/>/, "");
  assert.notEqual(thieu, tr.svg); assert.throws(() => tim("mô tả trùng roi sinh sản").right(sua(tr, thieu)), /phân chia thành hai|gấp đôi|một thân/);
  assert.throws(() => chuHinh(dt.svg.replace('font-size="13"', 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 7 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (CO₂, O₂), không viết CO2; tên vitamin B1 không phải công thức
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s.replace(/\bVitamin B1\b/g, "")), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên nguyên tố, chất và thuật ngữ như sách (oxygen, hydrogen, carbon dioxide, nitrogen, calcium…)
    assert.ok(!/(?<![\p{L}])(?:oxi|hiđro|hidro|cacbon|cacbonic|nitơ|clo|canxi|magie|photpho|natri|kali|axit|sucrose|glucozơ|vitamin đê)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, thuỷ, tuỳ, hoà, khoẻ…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa|xòe|nhụy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s.replace(/\b(?:19|20)\d\d\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ; tên cơ quan cũ (sách in năm 2026 tr. 155: Bộ Nông nghiệp và Môi trường)
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|Phát triển nông thôn)(?![\p{L}])/u.test(s), at + ": đơn vị hành chính, tên cơ quan cũ: " + s);
  });
});
assert.ok(kho.some((q) => /Bộ Nông nghiệp và Môi trường/.test(q.x)), "có câu nhắc tên cơ quan như sách in năm 2026 (Bộ Nông nghiệp và Môi trường)");

/* ---------- mức độ, ma trận, phần ---------- */
// tên bài, tên chương như mục lục (README của cuốn ở OnUp-Book); bài thực hành 24, 27, 32, 35, 38 không có chủ đề riêng
const TEN_BAI = { 18: "Nam châm", 19: "Từ trường", 20: "Chế tạo nam châm điện đơn giản", 21: "Khái quát về trao đổi chất và chuyển hoá năng lượng",
  22: "Quang hợp ở thực vật", 23: "Một số yếu tố ảnh hưởng đến quang hợp", 24: "Thực hành: Chứng minh quang hợp ở cây xanh", 25: "Hô hấp tế bào",
  26: "Một số yếu tố ảnh hưởng đến hô hấp tế bào", 27: "Thực hành: Hô hấp ở thực vật", 28: "Trao đổi khí ở sinh vật",
  29: "Vai trò của nước và chất dinh dưỡng đối với sinh vật", 30: "Trao đổi nước và chất dinh dưỡng ở thực vật", 31: "Trao đổi nước và chất dinh dưỡng ở động vật",
  32: "Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước", 33: "Cảm ứng ở sinh vật và tập tính ở động vật",
  34: "Vận dụng hiện tượng cảm ứng ở sinh vật vào thực tiễn", 35: "Thực hành: Cảm ứng ở sinh vật", 36: "Khái quát về sinh trưởng và phát triển ở sinh vật",
  37: "Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn", 38: "Thực hành: Quan sát, mô tả sự sinh trưởng và phát triển ở một số sinh vật",
  39: "Sinh sản vô tính ở sinh vật", 40: "Sinh sản hữu tính ở sinh vật", 41: "Một số yếu tố ảnh hưởng và điều hoà, điều khiển sinh sản ở sinh vật",
  42: "Cơ thể sinh vật là một thể thống nhất" };
const CHUONG = { 6: "Chương VI. Từ", 7: "Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật", 8: "Chương VIII. Cảm ứng ở sinh vật",
  9: "Chương IX. Sinh trưởng và phát triển ở sinh vật", 10: "Chương X. Sinh sản ở sinh vật" };
const tenChuong = (k) => CHUONG[k].replace(/^Chương [IVX]+\. /, "");
// [chữ chủ đề, các bài lí thuyết, chương, ôn (chủ đề của kho giữa kì II)]
const CHU_DE = [["Nam châm", [18], 6, true], ["Từ trường. Chế tạo nam châm điện đơn giản", [19, 20], 6, true],
  ["Quang hợp ở thực vật. Một số yếu tố ảnh hưởng đến quang hợp", [22, 23], 7, true], ["Hô hấp tế bào. Một số yếu tố ảnh hưởng đến hô hấp tế bào", [25, 26], 7, true],
  ["Trao đổi khí ở sinh vật", [28], 7, true], ["Trao đổi nước và chất dinh dưỡng ở thực vật và động vật", [30, 31], 7, true],
  ["Cảm ứng ở sinh vật", [33, 34], 8, false], ["Sinh trưởng và phát triển ở sinh vật", [36, 37], 9, false], ["Sinh sản vô tính ở sinh vật", [39], 10, false],
  ["Sinh sản hữu tính ở sinh vật", [40], 10, false], ["Điều khiển sinh sản. Cơ thể sinh vật là một thể thống nhất", [41, 42], 10, false]];
// chủ đề = tên một bài; tên các bài kề nhau cùng chương nối bằng “. ” (Bài 30–31 ghi gọn “… ở thực vật và động vật”, như kho giữa kì II);
// tên chương khi chủ đề gồm mọi bài lí thuyết của chương (Chương VIII: Bài 33–34; Chương IX: Bài 36–37); Bài 41–42: Bài 41 ghi gọn
// “Điều khiển sinh sản” (cụm có trong tên Bài 41) vì tên đủ của Bài 41 đã dài quá 66 kí tự cho mã đề “Ôn chủ đề”
const baiCuaChuong = { 8: [33, 34], 9: [36, 37] };
CHU_DE.forEach(([t, bai, ch]) => assert.ok(t === bai.map((k) => TEN_BAI[k]).join(". ") ||
  (bai.join() === "30,31" && t === TEN_BAI[30] + " và động vật" && TEN_BAI[31] === TEN_BAI[30].replace("thực vật", "động vật")) ||
  (baiCuaChuong[ch] && baiCuaChuong[ch].join() === bai.join() && t === tenChuong(ch)) ||
  (bai.join() === "41,42" && t === "Điều khiển sinh sản. " + TEN_BAI[42] && TEN_BAI[41].includes("điều khiển sinh sản")), "chủ đề theo tên bài, tên chương: " + t));
assert.deepEqual(CHU_DE.flatMap((c) => c[1]), [18, 19, 20, 22, 23, 25, 26, 28, 30, 31, 33, 34, 36, 37, 39, 40, 41, 42], "phần ôn sáu chủ đề của kho giữa kì II (bỏ Bài 21, 29); phần trọng tâm đủ các bài lí thuyết 33–42, không có bài thực hành");
CHU_DE.forEach(([t, bai, ch]) => bai.forEach((k) => assert.ok(k >= { 6: 18, 7: 21, 8: 33, 9: 36, 10: 39 }[ch] && k <= { 6: 20, 7: 32, 8: 35, 9: 38, 10: 42 }[ch], "bài " + k + " thuộc " + CHUONG[ch])));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-7/khoa-hoc-tu-nhien-7/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t));
  Object.values(CHUONG).forEach((c) => assert.ok(md.includes("**" + c + "**"), "tên chương như mục lục: " + c)); }
CHU_DE.forEach(([t]) => assert.ok(("chu-de:7:khtn:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), pool.n, "tổng ma trận bằng n");
assert.deepEqual(Object.keys(M), CHU_DE.map((c) => c[0]), "chủ đề theo thứ tự bài của sách");
// phần ôn mang đúng chữ chủ đề của kho giữa kì II; chủ đề mới không trùng chữ chủ đề của kho đó; phần trọng tâm nhiều câu hơn hẳn phần ôn
CHU_DE.forEach(([t, , , on]) => assert.equal(t in gk2Pool.pool.matrix, on, (on ? "chủ đề ôn phải có ở kho giữa kì II: " : "chủ đề mới không trùng chữ chủ đề của kho giữa kì II: ") + t));
const onCua = (t) => CHU_DE.find((c) => c[0] === t)[3];
const soOn = sum(Object.entries(M).filter(([t]) => onCua(t)).map(([, v]) => sum(v)));
assert.ok(soOn >= 4 && soOn * 3 <= pool.n, "phần ôn từ 4 câu và không quá một phần ba đề, phần trọng tâm nhiều câu hơn hẳn: " + soOn + " câu ôn");
// hai đề cố định chia đúng ma trận (ô nào cũng có gấp đôi số câu ô đó rút); câu riêng chỉ ở ô có rút, theo thứ tự chủ đề
[S.de1, S.de2].forEach((id) => {
  assert.deepEqual([...new Set(cauCua(id).map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, đúng thứ tự");
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => cauCua(id).filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
});
{ const thuTu = mine.map((q) => Object.keys(M).indexOf(q.topic)); thuTu.forEach((k, i) => assert.ok(k >= 0 && (!i || k >= thuTu[i - 1]), "câu riêng theo thứ tự chủ đề: " + mine[i].q.slice(0, 50))); }
mine.forEach((q) => assert.ok(M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + q.q.slice(0, 50)));
CHU_DE.filter((c) => !c[3]).forEach(([t]) => assert.ok(mine.some((q) => q.topic === t), "chủ đề mới có câu riêng: " + t));
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 7 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
const soCau = CHU_DE.map(([t]) => [t, new Set(BANKS.filter((b) => b.file === "7-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// số câu ôn, số câu mỗi chương đúng như lời dặn của đề; lớp 7 không có đề chung của Sở
const PHAN = [["Chương VIII", 33, 34], ["Chương IX", 36, 37], ["Chương X", 39, 42]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, bai, , on]) => !on && bai[0] >= a && bai[0] <= b).map(([t]) => sum(M[t])))]);
assert.equal(soOn + sum(theoPhan.map((p) => p[3])), pool.n, "phần ôn và ba chương trọng tâm đủ số câu của đề");
[S.de1, S.de2].forEach((id) => {
  assert.ok(new RegExp(`ôn Chương VI, VII \\(Bài 18–31: [^)]*\\) ${soOn} câu`).test(bank(id).note), id + ": lời dặn ghi số câu ôn Chương VI, VII");
  theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(Bài ${a}–${b}: [^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu"));
});
assert.ok(bank(S.own).note.includes(`mỗi lần rút ${soOn} câu ôn, ` + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu ôn và số câu mỗi chương");
assert.ok(bank(S.own).note.includes("ôn Chương VI, VII (Bài 18–31), trọng tâm Chương VIII–X (Bài 33–42)"), "lời dặn của đề ngẫu nhiên ghi phạm vi");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 7)"));
[S.de1, S.de2, S.own].forEach((id) => assert.ok(/song song ba phân môn/.test(bank(id).note), id + ": lời dặn nhắc trường dạy song song ba phân môn"));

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
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba, cả hai không dưới một phần sáu số câu nhiều lựa chọn
// của mỗi phần
const daiNgan = [S.de1, S.de2, S.own].map((id) => {
  const mcs = cauCua(id).filter((q) => q.type === "mc" && new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const dai = mcs.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(dai * 3 <= mcs.length && ngan * 3 <= mcs.length, `${id}: đáp án đúng dài nhất ở ${dai}, ngắn nhất ở ${ngan} trên ${mcs.length} câu nhiều lựa chọn`);
  assert.ok((dai + ngan) * 6 >= mcs.length, `${id}: đáp án đúng dài nhất hay ngắn nhất ở ${dai + ngan}/${mcs.length} câu nhiều lựa chọn, cần từ một phần sáu`);
  return `${dai} + ${ngan}/${mcs.length}`;
});
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó; nhãn tách theo “. ”, “ và ”, “, ”
{ const phanNhan = (t) => t.split(/\. | và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  kho.filter((q) => q.type === "mc").forEach((q) => phanNhan(q.topic).forEach((c) => { if (q.o[0].toLowerCase().includes(c)) assert.ok(q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${q.o[0]}” lặp chữ “${c}” của nhãn chủ đề`); })); }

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

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (như tests/khtn9-ck2.js, tests/toan7-ck2.js): đề bài, chuỗi 6 từ của đề
   bài, đáp án ---------- */
{
  const tuThuong = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
  const chuoiTu = (s, k) => { const w = tuThuong(s), r = []; for (let i = 0; i + k <= w.length; i++) r.push(w.slice(i, i + k).join(" ")); return r; };
  const baoGk2 = [];
  kho.filter((q) => onCua(q.topic)).forEach((q) => gk2.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = q.src + " ~ " + p.src + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(gocChu(q.q), gocChu(p.q), at + "đề bài trùng câu của kho giữa kì II");
    const c6 = chuoiTu(q.q, 6).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho giữa kì II: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(gocChu(q.o[0]), gocChu(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), at + "đáp án số trùng câu của kho giữa kì II");
    chuoiTu(q.q, 5).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " ")).forEach((c) => baoGk2.push(at + c));
  }));
  if (process.env.DO_GK2) console.log("Chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + [...new Set(baoGk2)].join("\n"));
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/khtn7-gk2.js, tests/toan7-ck2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên
   rút chung câu của mọi chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II
   (đề “Ôn chủ đề” rút chung, hai chiều) và với lời dặn. Đáp án là số nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”,
   “là”, “bằng”, “được”); số thập phân, số đo tìm ở vị trí kết quả; đáp án bằng chữ có ở câu kia (cả lựa chọn sai, chữ trong hình) thì chỉ
   in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s);
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id.replace("khtn7-ck2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, "own#" + (i + 1)));
const gk2On = gk2.filter((p) => CHU_DE.some((c) => c[3] && c[0] === p.topic));
gk2On.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace("khtn7-gk2-", "gk2-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
const LOI_DAN = [...new Set([S.de1, S.de2, S.own].map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const laKho = new Set(kho), cungLuc = (p, q) => (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
const doLo = (qs, name, notes, cap) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them = (a) => { a = String(a);
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|%|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(vnN(q.ans)); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q || (cap && !p.note && !cap(p, q))) return;
      const C = p.note ? [p.q] : chuCau(p), T = C.map((s) => s.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so_.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo.push(at + a));
      cum.filter((s) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + esc(s.toLowerCase()) + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const { lo: loDA, chuLo } = doLo(kho.concat(gk2On), tenCau, LOI_DAN, cungLuc);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác (xem tay):\n" + chuLo.join("\n"));
// DA_XEM: dòng của bước dò lộ trên (DO_LO=1) đã xem tay, và dòng của tests/soat-nhap.js (dò lộ chặt hơn: cả số dưới 10, chuỗi 3 từ) đã xem tay
const DA_XEM = [
];
// chuỗi 3 từ chung của bài (cho tests/soat-nhap.js: không tính khi dò lộ đáp án dài hơn 3 từ); không đáp án nào chỉ là một trong các chuỗi này
const CUM_CHUNG = ["chất hữu cơ", "trao đổi chất", "từ môi trường", "của môi trường", "trong cơ thể", "khí carbon dioxide", "thanh nam châm", "kim nam châm",
  "chất dinh dưỡng", "mô phân sinh", "phân sinh bên", "phân sinh đỉnh", "sinh sản hữu", "sản hữu tính", "sinh sản vô", "sản vô tính", "tập tính học",
  "tính học được", "tập tính bẩm", "tính bẩm sinh", "cơ quan sinh", "quan sinh dục", "phản ứng của", "kích thích của", "giao tử đực", "giao tử cái",
  "thành cây mới", "trưởng và phát", "sinh trưởng và", "và phát triển", "hoa thụ phấn"];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 720”, đáp án bằng chữ; số đứng trước phép tính không phải đáp án
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Vì sao cá chết");
  const thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*? lộ đáp án [^:]*: /, "")); };
  assert.deepEqual(thuLo([tim("Trong 4 giờ chiếu sáng, chậu cây hấp thụ"), gia(khac, "Ví dụ tổng là 720 mg.")]), [720]);
  assert.deepEqual(thuLo([tim("Một con cá mè cái đẻ khoảng"), gia(khac, "Số cá là 30 000 con.")]), [30000]);
  assert.deepEqual(thuLo([tim("Ở san hô, từ thân mỗi con mẹ"), gia(khac, "Thuỷ tức sinh sản bằng nảy chồi.")]), ["Nảy chồi"]);
  assert.deepEqual(thuLo([tim("Trong 4 giờ chiếu sáng, chậu cây hấp thụ"), gia(khac, "Ví dụ 720 · 2 = 1 440.")]), []); }

/* ---------- không lặp kho cuối kì I, giữa kì II cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của hai kho đó;
   đáp án (lựa chọn đúng) không trùng đáp án câu nào của hai kho đó. Chuỗi tính trên chữ đã bỏ dấu (khongDau, bỏ cụm chung TU_CHUNG). ---------- */
// (định nghĩa khongDau, chuoi ở phần so sách bên dưới; gọi sau khi định nghĩa)
const soKhoCu = () => {
  const cu = ck1.concat(gk2), cuDe = cu.map((q) => " " + khongDau(q.q) + " "), cuDA = new Set(cu.filter((q) => q.type === "mc").map((q) => khongDau(q.o[0])));
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => cuDe.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 7 cuối kì I, giữa kì II");
  kho.filter((q) => q.type === "mc").forEach((q) => assert.ok(!cuDA.has(khongDau(q.o[0])), "đáp án trùng đáp án của kho cuối kì I, giữa kì II: " + q.o[0]));
};

/* ---------- không gần trùng câu của kho KHTN 6 và kho KHTN 7 cuối kì I, giữa kì II (lời giao việc; Rút ra N25, như tests/khtn7-gk2.js): đề
   bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo.
   Cặp từ tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "khí carbon dioxide", "khí oxygen", "chất hữu cơ", "thanh nam châm", "kim nam châm", "chất dinh dưỡng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauFile = (file) => BANKS.filter((b) => b.file === file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauFile("6-khtn.js").concat(ck1, gk2), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 6, kho KHTN 7 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 6 hay kho KHTN 7 cuối kì I, giữa kì II");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chương, tên chủ đề, cách hỏi chung, tên các cách nhân giống, các loại tập tính, các hình thức sinh sản như sách) thay bằng
   dấu ngăn, tên riêng nhiều chữ (GOP) gộp thành một từ trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng của một câu
   (số thập phân, số lớn hơn 40, trừ 100, 1 000, 60, 90, 180, 360 và số có ở từ 5% số trang) không có từ ba số cùng ở một trang của KHTN 7
   (DO_SACH=1 in các trang có từ hai số chung). */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/khtn7-gk2.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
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
const CUM_SACH = ["mỗi ý sau đúng hay sai", "nào sau đây", "đúng hay sai", "nuôi cấy tế bào và mô thực vật", "giâm cành", "chiết cành", "ghép cây",
  "sinh sản sinh dưỡng", "sinh sản vô tính", "sinh sản hữu tính", "tập tính bẩm sinh", "tập tính học được", "mô phân sinh đỉnh", "mô phân sinh bên",
  "sinh trưởng và phát triển", "giao tử đực", "giao tử cái", "trao đổi chất và chuyển hoá năng lượng", "trao đổi nước và chất dinh dưỡng",
  "hoa đơn tính", "hoa lưỡng tính"];
const TU_CHUNG = [...Object.values(TEN_BAI), ...Object.values(CHUONG), ...CHU_DE.map((c) => c[0]), ...CUM_SACH]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
// tên riêng nhiều chữ gộp thành một từ (sau khi bỏ cụm chung)
const GOP = ["Bộ Nông nghiệp và Môi trường"];
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP.forEach((g) => { const a = " " + khongDau(g) + " ", b = " " + khongDau(g).replace(/ /g, "") + " "; while (t.includes(a)) t = t.replace(a, b); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
soKhoCu();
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
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 40 && ![100, 1000, 60, 90, 180, 360].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s = soRieng(q); return trang.map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho KHTN 7 cuối kì I, giữa kì II và câu
   riêng của các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn7-ck2-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại, đọc lại hình hoặc so với bảng đặc điểm (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + soOn + " câu ôn, " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; câu chấm tự động mỗi chủ đề: " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất + ngắn nhất ở " + daiNgan.join(", ") + " câu nhiều lựa chọn.");
console.log("MATH OK");
