// Kiểm tra ngân hàng KHTN 8 cuối năm của Phiên N8-ck2-khtn (data/banks/8-khtn.js: hai đề cố định khtn8-ck2-de1, khtn8-ck2-de2 và các câu
// riêng của đề ngẫu nhiên khtn8-ck2-ngau-nhien; Khoa học tự nhiên 8, Bài 20–47, trọng tâm Bài 36–47), theo mẫu tests/khtn8-gk2.js,
// tests/khtn8-ck1.js và phần so câu ôn của tests/khtn7-ck2.js. Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho
// lớp 8; số câu ôn và số câu mỗi chương so với lời dặn (note) của đề.
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id) và tính lại bằng code
// (so với ans, o[0] hoặc a) theo các bảng ghi trong script: quy ước nhiễm điện (QUY_UOC), công dụng của cầu chì (CONG_DUNG), nguồn điện an
// toàn khi làm thí nghiệm (dưới 40 V), chất trong nhiệt kế (THE), nhóm chất dinh dưỡng của món ăn (NHOM_CHAT), giới hạn đo của vôn kế; môi
// trường trong (MOI_TRUONG_TRONG), hệ thần kinh (THAN_KINH), tật của mắt (TAT_MAT), đường truyền âm thanh (AM_THANH), bệnh hệ thần kinh
// (BENH_THAN_KINH), ngưỡng glucose lúc đói, khoảng uric acid bình thường; tuyến nội tiết – hormone – vị trí (TUYEN), điều hoà thân nhiệt
// (THAN_NHIET), các lớp của da (LOP_DA); cơ quan sinh dục (SINH_DUC), tác nhân, đường lây của bệnh (BENH_LAY); loại môi trường sống
// (MOI_TRUONG), nhân tố vô sinh, hữu sinh (NHAN_TO), kiểu tháp tuổi, kiểu phân bố (PHAN_BO), giới hạn sinh thái; thành phần của hệ sinh thái
// (THANH_PHAN), kiểu hệ sinh thái (KIEU_HST), loại tháp sinh thái, chuỗi thức ăn của lưới (đọc từ hình); khu sinh học trên cạn (KHU_TREN_CAN),
// tầng của khu sinh học biển (TANG_BIEN), mật độ, tỉ lệ giới tính, phần trăm, thân nhiệt, nhiệt độ trung bình. Hình đọc lại: vị trí các tuyến
// nội tiết (số đánh dấu, đường kẻ tới tuyến; tuyến nằm trong đầu, ở cổ, ngay trên thận, nằm ngang trong bụng), tháp tuổi (ba thanh cùng trục
// giữa, chồng khít, tên nhóm tuổi bên trái), sơ đồ khung chữ nối bằng mũi tên (chuỗi đường truyền âm thanh; lưới thức ăn: mọi chuỗi đi từ loài
// không ăn loài nào tới loài không bị loài nào ăn); chữ trong hình cỡ từ 13, nằm trong khung, không đè nhau; bộ đọc hình tự thử với hình cố ý
// vẽ sai. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm tra ở đây.
// Rồi: chữ như sách in năm 2026 (dấu thanh kiểu cũ “hoá”, “tuỵ”, “thuỷ”, “khoẻ”; số ngăn hàng nghìn, dấu phẩy thập phân; không đơn vị hành chính
// cũ; không có điều sách lớp 8 không dạy: cung phản xạ, nơron, sinh vật tiêu thụ bậc 1, 2, hiệu suất sinh thái); mức độ và ma trận (13 chủ
// đề: 7 chủ đề ôn đúng chữ chủ đề của kho giữa kì II, 6 chủ đề mới theo tên bài trong mục lục của sách: Bài 36–37 (Bài 36 ghi gọn), 38–39, 40,
// 41–42, 43–44, 45–47); hai đề cố định đúng ma trận, câu riêng chỉ ở ô có rút, chủ đề mới nào cũng có ít nhất 10 câu chấm tự động cho đề
// “Ôn chủ đề”; dạng câu theo khung Công văn 7991 (mỗi phần ít nhất 4 câu đúng/sai 4 ý, không lặp kiểu Đ/S; ít nhất 3 câu trả lời bằng số);
// đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và không dưới một phần sáu) số câu
// nhiều lựa chọn của mỗi phần, không lặp chữ của nhãn chủ đề; rút thử nhiều lần; đề bài không trùng câu nào trong data/banks/8-khtn.js; câu ôn
// không trùng câu cùng chủ đề của kho giữa kì II (đề bài, chuỗi 6 từ của đề bài, đáp án); với kho cuối kì I, giữa kì II: không chung chuỗi 6
// từ của đề bài, không trùng đáp án; không gần trùng câu của data/banks/7-khtn.js, data/banks/9-khtn.js và hai kho đó; dò lộ đáp án giữa mọi
// cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung) và lời dặn; nếu có ../OnUp-Book, so
// mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng
// trang KHTN 8, và so với câu của mọi kho khác (không chuỗi 8 từ nào trùng). DA_XEM ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay.
// Mô tả script: tests/README.md, mục 3, “Lớp 8”.
// Chạy: node tests/khtn8-ck2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
// có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho KHTN 7, KHTN 9, kho cuối kì I, giữa kì II; DO_GK2=1 in chuỗi
// 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (để người làm xem).

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const pool = BANKS.find((b) => b.pool && /^khtn8-ck2-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn8-ck2");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn8-ck2-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
const sum = (a) => a.reduce((s, v) => s + v, 0);
const ck1Pool = BANKS.find((b) => b.pool && /^khtn8-ck1-/.test(b.id)), gk2Pool = BANKS.find((b) => b.pool && /^khtn8-gk2-/.test(b.id));
assert.ok(ck1Pool && gk2Pool, "có kho KHTN 8 cuối kì I, giữa kì II để so");
const ck1 = ck1Pool.questions, gk2 = gk2Pool.questions;
// ba mã gắn vào kì thi cuối năm của khối 8; phạm vi KHTN của kì thi là Bài 20–47, trọng tâm Bài 36–47
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l8");
  assert.ok(ck2 && ck2.grades.includes(8), "có kì thi ck2-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l8 gắn " + id));
  assert.ok(/KHTN: Bài 20–47, trọng tâm Bài 36–47\./.test(ck2.scope), "phạm vi KHTN của ck2-l8: Bài 20–47, trọng tâm Bài 36–47"); }

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "4,5" → 4.5
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); }; // 1500 → "1 500"
const giaTri = (a) => (typeof a === "string" && a.includes("/") ? a.split("/").map(Number).reduce((p, q) => p / q) : +a); // "3/4" → 0,75
const daSo = (a) => (typeof a === "string" ? a : vn(a)); // đáp án số như viết trong chữ

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { x: +a.x, y: +a.y, t: m[2], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", fill: a.fill || "" }; });
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const huong = (a, b) => { const L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
const cheo = (u, v) => u[0] * v[1] - u[1] * v[0];
// ước khung chữ (Noto Sans; chữ đậm rộng hơn), như tests/khtn8-gk2.js
const rong = (t) => (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length;
const hopChu = (t) => { const w = rong(t), x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const tamChu = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
// mọi chữ trong hình cỡ từ 13 trở lên, nằm trọn trong khung, không đè lên nhau
const chuHinh = (svg, ten) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].trim().split(/[\s,]+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, ten + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= v[0] && h[2] <= v[0] + v[2] && h[1] >= v[1] && h[3] <= v[1] + v[3], ten + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), ten + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// mũi tên: đầu tam giác (điểm đầu tiên là đỉnh) nối với một đoạn thẳng cùng màu có một đầu ở giữa đáy tam giác, thẳng hàng với đỉnh
const muiTen = (svg, mau = "ink") => tags(svg, "polygon").filter((p) => p.fill === mau && pts(p.points).length === 3).map((p) => {
  const [dinh, b1, b2] = pts(p.points), day = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
  const l = tags(svg, "line").filter((l) => l.stroke === mau).find((l) => dist([+l.x2, +l.y2], day) < 0.3);
  assert.ok(l, "mũi tên không có thân: " + p.points);
  const goc = [+l.x1, +l.y1], u = huong(goc, dinh);
  assert.ok(Math.abs(cheo(u, [day[0] - goc[0], day[1] - goc[1]])) < 0.3, "đầu mũi tên lệch khỏi thân");
  return { goc, dinh, u };
});
// đoạn thẳng a–b có cắt (đi qua phần trong) hình chữ nhật r không
const catHop = (a, b, r) => { for (let k = 1; k < 40; k++) { const t = k / 40, p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; if (p[0] > r.x + 0.6 && p[0] < r.x + r.w - 0.6 && p[1] > r.y + 0.6 && p[1] < r.y + r.h - 0.6) return true; } return false; };

/* Sơ đồ khung chữ (như tests/khtn8-gk2.js): mỗi khung là rect bo góc (rx 6) ghi đúng một chữ; mũi tên tô ink đi từ cạnh khung này tới cạnh
   khung kia (mút thân, mũi nhọn nằm trên cạnh khung), không đi qua khung khác. Trả về { khung: [chữ], noi: [[i, j]] }. */
const docSoDo = (svg) => {
  const T = texts(svg), R = tags(svg, "rect").filter((r) => r.rx === "6").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height") }));
  const trong = (p, r, e = 0) => p[0] >= r.x - e && p[0] <= r.x + r.w + e && p[1] >= r.y - e && p[1] <= r.y + r.h + e;
  const tren = (p, r) => trong(p, r, 0.6) && !trong(p, { x: r.x + 0.6, y: r.y + 0.6, w: r.w - 1.2, h: r.h - 1.2 });
  const chu = R.map((r) => { const c = T.filter((t) => trong(tamChu(t), r)); assert.equal(c.length, 1, "mỗi khung ghi đúng một chữ");
    assert.ok(c[0].anchor === "middle" && Math.abs(c[0].x - (r.x + r.w / 2)) < 0.6 && rong(c[0]) <= r.w - 6, "chữ “" + c[0].t + "” ở giữa, vừa khung"); return c[0].t; });
  assert.equal(new Set(chu).size, chu.length, "các khung ghi chữ khác nhau");
  assert.equal(T.length, R.length, "ngoài khung không có chữ lạ");
  const noi = muiTen(svg, "ink").map((m) => {
    const i = R.findIndex((r) => tren(m.goc, r)), j = R.findIndex((r) => tren(m.dinh, r)); assert.ok(i >= 0 && j >= 0 && i !== j, "mũi tên nối hai khung");
    R.forEach((r, k) => assert.ok(k === i || k === j || !catHop(m.goc, m.dinh, r), "mũi tên " + chu[i] + " → " + chu[j] + " đi qua khung " + chu[k]));
    return [i, j];
  });
  assert.equal(new Set(noi.map((n) => n.join())).size, noi.length, "hai mũi tên trùng nhau");
  return { khung: chu, noi };
};
// sơ đồ là một chuỗi: khung đầu không có mũi tên đi vào, mỗi khung có nhiều nhất một mũi tên đi ra; trả về chữ các khung theo thứ tự
const docChuoi = (svg) => { const s = docSoDo(svg), vao = new Set(s.noi.map((n) => n[1])), dau = s.khung.map((_, i) => i).filter((i) => !vao.has(i));
  assert.equal(dau.length, 1, "chuỗi có một khung đầu"); const ra = []; let i = dau[0];
  while (i !== undefined) { ra.push(s.khung[i]); const tiep = s.noi.filter((n) => n[0] === i); assert.ok(tiep.length <= 1, "mỗi khung có nhiều nhất một mũi tên đi ra"); i = tiep.length ? tiep[0][1] : undefined; }
  assert.equal(ra.length, s.khung.length, "mũi tên đi qua mọi khung"); return ra; };
// lưới thức ăn (mũi tên từ loài là thức ăn đến loài ăn nó): loài sản xuất là loài không ăn loài nào; chuỗi thức ăn là mọi đường đi từ một loài
// sản xuất tới loài không bị loài nào ăn
const docLuoi = (svg) => {
  const s = docSoDo(svg), vao = (k) => s.noi.filter((n) => n[1] === k), ra = (k) => s.noi.filter((n) => n[0] === k), chuoi = [];
  const di = (c) => { assert.ok(c.length <= s.khung.length, "lưới thức ăn có vòng"); const r = ra(c[c.length - 1]); if (!r.length) chuoi.push(c.map((k) => s.khung[k])); r.forEach((n) => di(c.concat(n[1]))); };
  const sanXuat = s.khung.map((_, k) => k).filter((k) => !vao(k).length);
  sanXuat.forEach((k) => di([k]));
  return { sanXuat: sanXuat.map((k) => s.khung[k]), chuoi, an: (a, b) => s.noi.some(([i, j]) => s.khung[i] === b && s.khung[j] === a) }; // an(a, b): a ăn b
};
/* Tháp tuổi: ba thanh là hình chữ nhật nền acc-soft cùng trục giữa, chồng khít từ dưới lên; bên trái mỗi thanh một tên nhóm tuổi (canh phải,
   ngang giữa thanh). Từ dưới lên: trước sinh sản, sinh sản, sau sinh sản. Trả về độ dài thanh theo tên nhóm tuổi. */
const NHOM_TUOI = ["Trước sinh sản", "Sinh sản", "Sau sinh sản"];
const docThapTuoi = (svg) => {
  const T = texts(svg), B = tags(svg, "rect").filter((r) => r.fill === "acc-soft").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height") })).sort((a, b) => b.y - a.y);
  assert.equal(B.length, 3, "tháp tuổi có ba thanh");
  B.forEach((b, i) => { assert.ok(Math.abs(b.x + b.w / 2 - (B[0].x + B[0].w / 2)) < 0.6, "các thanh cùng một trục giữa");
    if (i) assert.ok(Math.abs(b.y + b.h - B[i - 1].y) < 0.6, "các thanh chồng khít"); });
  const w = {};
  B.forEach((b, i) => { const t = T.filter((u) => u.anchor === "end" && u.x < b.x && Math.abs(u.y - 5 - (b.y + b.h / 2)) < 1.5);
    assert.equal(t.length, 1, "mỗi thanh một tên nhóm tuổi ở bên trái"); assert.equal(t[0].t, NHOM_TUOI[i], "thanh thứ " + (i + 1) + " từ dưới lên là nhóm tuổi " + NHOM_TUOI[i]); w[t[0].t] = b.w; });
  return w;
};
// kiểu tháp tuổi theo số cá thể nhóm trước sinh sản so với nhóm sinh sản (Bài 42): nhiều hơn hẳn: phát triển; xấp xỉ: ổn định; ít hơn hẳn: suy thoái
const kieuThap = (w) => { const r = w["Trước sinh sản"] / w["Sinh sản"];
  if (r >= 1.25) return "phát triển"; if (r >= 0.9 && r <= 1.1) return "ổn định"; if (r <= 0.8) return "suy thoái"; throw new Error("tháp tuổi khó nhận ra kiểu: tỉ số " + r.toFixed(2)); };
/* Vị trí các tuyến nội tiết: đầu là hình tròn (r từ 25), cổ là hình chữ nhật không bo góc, thân là hình chữ nhật bo góc lớn (rx 24); thận là hai
   hình bầu dục nền line; các tuyến là hình bầu dục nền sun. Mỗi số đánh dấu là chữ số đậm trong một vòng tròn r 11, một đường kẻ muted đi từ
   mép vòng tròn tới mép một tuyến. Tuyến trong đầu là tuyến yên, ở cổ là tuyến giáp, ngay trên một quả thận là tuyến trên thận, nằm ngang
   trong bụng (dài từ ba lần bề cao) là tuyến tuỵ. Trả về { số: tên tuyến }. */
const docTuyen = (svg) => {
  const C = tags(svg, "circle").map((c) => ({ cx: num(c, "cx"), cy: num(c, "cy"), r: num(c, "r") })), E = tags(svg, "ellipse").map((e) => ({ cx: num(e, "cx"), cy: num(e, "cy"), rx: num(e, "rx"), ry: num(e, "ry"), fill: e.fill }));
  const R = tags(svg, "rect").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height"), rx: r.rx }));
  const dau = C.filter((c) => c.r >= 25), co = R.filter((r) => !r.rx), than = R.filter((r) => r.rx === "24"), thanTang = E.filter((e) => e.fill === "line"), tuyen = E.filter((e) => e.fill === "sun");
  assert.ok(dau.length === 1 && co.length === 1 && than.length === 1 && thanTang.length === 2, "hình có đầu, cổ, thân và hai quả thận");
  const trongR = (p, r) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
  const loai = (e) => {
    if (dist([e.cx, e.cy], [dau[0].cx, dau[0].cy]) < dau[0].r - Math.max(e.rx, e.ry)) return "yên";
    if (trongR([e.cx - e.rx, e.cy], co[0]) && trongR([e.cx + e.rx, e.cy], co[0])) return "giáp";
    if (thanTang.some((k) => Math.abs(k.cx - e.cx) < 1 && Math.abs(k.cy - k.ry - (e.cy + e.ry)) < 1)) return "trên thận";
    if (trongR([e.cx, e.cy], than[0]) && e.rx >= 3 * e.ry) return "tuỵ";
    throw new Error("tuyến ở vị trí lạ: " + JSON.stringify(e)); };
  const T = texts(svg), L = tags(svg, "line").filter((l) => l.stroke === "muted").map((l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]]);
  const so = {};
  C.filter((c) => c.r === 11).forEach((c) => {
    const t = T.filter((u) => dist(tamChu(u), [c.cx, c.cy]) < 4); assert.ok(t.length === 1 && /^\d$/.test(t[0].t) && t[0].b, "số đánh dấu là một chữ số đậm trong vòng tròn");
    const l = L.filter(([a]) => Math.abs(dist(a, [c.cx, c.cy]) - 11) < 0.6); assert.equal(l.length, 1, "số " + t[0].t + ": một đường kẻ từ mép vòng tròn");
    const e = tuyen.filter((g) => Math.abs(((l[0][1][0] - g.cx) / g.rx) ** 2 + ((l[0][1][1] - g.cy) / g.ry) ** 2 - 1) < 0.05);
    assert.equal(e.length, 1, "số " + t[0].t + ": đường kẻ dừng ở mép đúng một tuyến");
    assert.ok(!(t[0].t in so), "mỗi số một lần"); so[t[0].t] = loai(e[0]); });
  assert.equal(new Set(Object.values(so)).size, Object.keys(so).length, "mỗi tuyến một số");
  return so;
};

/* ---------- bảng của bài (theo sách Khoa học tự nhiên 8 in năm 2026) ---------- */
// Bài 20: quy ước điện tích (nhựa cọ xát với len nhiễm điện âm); Bài 22: công dụng của cầu chì; Bài 24 (Em có biết): nguồn điện dùng trong
// thí nghiệm có hiệu điện thế dưới 40 V; Bài 25: chọn thang đo phù hợp (giới hạn đo lớn hơn giá trị cần đo, gần nó nhất); Bài 29: nhiệt kế dùng
// sự nở vì nhiệt của chất lỏng
const QUY_UOC = { "nhựa|len": "âm", "thuỷ tinh|lụa": "dương" };
const CONG_DUNG = { "cầu chì": { tacDung: "nhiệt", viec: "ngắt mạch" } };
const AN_TOAN_V = 40;
// Bài 23: đèn LED sáng nhờ tác dụng phát sáng của dòng điện (ánh sáng thích hợp của đèn LED dùng trong y học)
const TAC_DUNG_DEN = { "đèn LED": "phát sáng" };
const THE = { rượu: "lỏng", "thuỷ ngân": "lỏng" };
// Bài 32: nhóm chất dinh dưỡng có nhiều trong từng món (carbohydrate, protein, chất béo, vitamin, chất khoáng)
const NHOM_CHAT = { Cơm: ["carbohydrate"], "cá kho": ["protein", "chất béo"], "rau muống luộc": ["vitamin", "chất khoáng"], "một quả chuối": ["vitamin", "chất khoáng"],
  "bánh mì": ["carbohydrate"], "khoai tây chiên": ["carbohydrate", "chất béo"], "nước ngọt": ["carbohydrate"], "Thịt kho": ["protein", "chất béo"], "trứng rán": ["protein", "chất béo"],
  "giò lụa": ["protein", "chất béo"], "nước lọc": [], "Rau luộc": ["vitamin", "chất khoáng"], "dưa hấu": ["vitamin"], "nước cam": ["vitamin"], "quả ổi": ["vitamin", "chất khoáng"] };
const DU_NHOM = ["carbohydrate", "protein", "chất béo", "vitamin", "chất khoáng"];
// Bài 36: môi trường trong; ngưỡng glucose lúc đói của bệnh tiểu đường (trên 7 mmol/L); Bảng 36.1: uric acid bình thường ở nam 210 – 420 µmol/L
const MOI_TRUONG_TRONG = ["máu", "nước mô", "bạch huyết"];
const GLUCOSE_DOI = 7, URIC_NAM = [210, 420];
// Bài 37: hệ thần kinh, tật của mắt, đường truyền âm thanh, bệnh hệ thần kinh
const THAN_KINH = { "trung ương": ["não", "tuỷ sống"], "ngoại biên": ["dây thần kinh", "hạch thần kinh"] };
const TAT_MAT = { "cận thị": { nhinRo: "gần", anh: "phía trước", kinh: "phân kì" }, "viễn thị": { nhinRo: "xa", anh: "phía sau", kinh: "hội tụ" } };
const AM_THANH = ["Vành tai", "Ống tai", "Màng nhĩ", "Chuỗi xương tai", "Ốc tai", "Dây thần kinh thính giác", "Não"];
const BENH_THAN_KINH = { "Bệnh Parkinson": ["run tay", "mất thăng bằng", "đi lại khó khăn"], "Bệnh động kinh": ["co giật", "mất ý thức"] };
// Bài 38: tuyến nội tiết, hormone; Bài 39: lớp của da, điều hoà thân nhiệt (khoảng 37 °C, lệch không quá 0,5 °C)
const TUYEN = { yên: ["hormone tăng trưởng"], giáp: ["thyroxine"], tuỵ: ["insulin", "glucagon"], "trên thận": ["adrenaline", "noradrenaline"] };
const HORMONE_DUONG = { tăng: "Insulin", giảm: "Glucagon" }; // đường huyết tăng thì tuỵ tiết insulin, giảm thì tiết glucagon
const LOP_DA = ["lớp biểu bì", "lớp bì", "lớp mỡ dưới da"];
const THAN_NHIET = [37, 0.5];
// Bài 40: cơ quan sinh dục, tác nhân và đường lây của bệnh
const SINH_DUC = { "sản sinh trứng": "Buồng trứng", "sản sinh tinh trùng": "tinh hoàn" };
const BENH_LAY = { "Bệnh giang mai": { tacNhan: "Xoắn khuẩn", duongSinhDuc: true }, "Bệnh lậu": { tacNhan: "Song cầu khuẩn", duongSinhDuc: true },
  "Bệnh lao phổi": { duongSinhDuc: false }, "Bệnh bướu cổ": { duongSinhDuc: false }, "Bệnh đau mắt đỏ": { duongSinhDuc: false } };
// Bài 41, 42: loại môi trường sống, nhân tố sinh thái, kiểu phân bố
const MOI_TRUONG = { "Giun đũa sống trong ruột người": "môi trường sinh vật", "Giun đất sống trong lớp đất ẩm": "môi trường trong đất",
  "Cá chép sống trong ao": "môi trường dưới nước", "Hươu sống trong rừng": "môi trường trên cạn" };
const NHAN_TO = { "Rệp hại lá cam": "hữu sinh", "Ánh nắng": "vô sinh", "Nhiệt độ không khí": "vô sinh", "Độ ẩm của đất": "vô sinh" };
const PHAN_BO = { "điều kiện sống không đều, sống thành đàn": "Phân bố theo nhóm", "điều kiện sống đều, cạnh tranh gay gắt": "Phân bố đều",
  "điều kiện sống tương đối đều, không cạnh tranh gay gắt": "Phân bố ngẫu nhiên" };
// Bài 43, 44: thành phần của hệ sinh thái, kiểu hệ sinh thái, loại tháp sinh thái
const THANH_PHAN = { "Nấm mọc trên khúc gỗ mục": "sinh vật phân giải", "Cây rêu mọc trên đá": "sinh vật sản xuất", "Con ốc sên ăn lá rau": "sinh vật tiêu thụ", "Con chim sâu bắt sâu": "sinh vật tiêu thụ" };
const KIEU_HST = { "Ruộng trồng rau cải": "nhân tạo", "Rừng nguyên sinh trên núi": "tự nhiên", "Hồ nước tự nhiên trong rừng": "tự nhiên", "Rạn san hô ngoài biển": "tự nhiên" };
const THAP_SINH_THAI = ["tháp số lượng", "tháp sinh khối", "tháp năng lượng"];
// Bài 45: khu sinh học trên cạn từ vùng cực tới vùng nhiệt đới; tầng của khu sinh học biển
const KHU_TREN_CAN = ["đồng rêu hàn đới", "rừng lá kim phương bắc", "rừng ôn đới", "rừng mưa nhiệt đới"];
const TANG_BIEN = { "Sinh vật nổi": "tầng nước mặt", "Sinh vật tự bơi": "tầng nước giữa", "Động vật đáy": "tầng dưới cùng" };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code. */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const mot = (ds, f, ten) => { const r = ds.filter(f); assert.equal(r.length, 1, "đúng một lựa chọn " + ten + ": " + JSON.stringify(r)); return r[0]; };
const CHECKS = [
  /* ----- ôn Bài 20–35 ----- */
  { id: "de1", has: "Cọ xát một chiếc thước nhựa vào chiếc khăn len khô", right: () => "Điện tích " + QUY_UOC["nhựa|len"] },
  { id: "de1", has: "Trong cầu chì có một đoạn dây chì dễ nóng chảy", right: (q) => { const c = CONG_DUNG["cầu chì"]; coX(q, "nóng lên rất nhiều"); // cầu chì dựa vào tác dụng nhiệt (lời giải không gọi tên tác dụng: đáp án câu cùng chủ đề của kho giữa kì II)
    return mot(q.o, (o) => o.toLowerCase().includes(c.viec), "nói công dụng ngắt mạch của cầu chì"); } },
  { id: "de1", has: "Bạn Khánh chuẩn bị làm thí nghiệm với một bóng đèn pin", right: (q) =>
    mot(q.o, (o) => { const m = /ghi (\d+(?:,\d+)?) V$/.exec(o); return !!m && val(m[1]) < AN_TOAN_V; }, "có hiệu điện thế dưới " + AN_TOAN_V + " V") },
  { id: "de1", has: "Nhiệt kế dùng rượu hay thuỷ ngân", right: (q) => { assert.ok(THE.rượu === "lỏng" && THE["thuỷ ngân"] === "lỏng");
    return mot(q.o, (o) => /^Chất lỏng trong ống nở ra hay co lại theo nhiệt độ$/.test(o), "nói chất lỏng nở ra, co lại theo nhiệt độ"); } },
  { id: "de1", has: "Mẹ chuẩn bị bữa trưa cho bạn Long", right: (q) => {
    assert.ok(q.q.includes("năm nhóm chất dinh dưỡng"), "đề hỏi đủ năm nhóm chất dinh dưỡng");
    return mot(q.o, (o) => { const mon = o.split(", "); mon.forEach((m) => assert.ok(m in NHOM_CHAT, "món chưa có trong bảng: " + m)); const c = new Set(mon.flatMap((m) => NHOM_CHAT[m])); return DU_NHOM.every((g) => c.has(g)); }, "đủ năm nhóm chất"); } },
  { id: "de2", has: "Biển tên trường được gắn nhiều đèn LED nhỏ", right: (q) => { q.o.forEach((o) => assert.ok(/^Tác dụng (nhiệt|phát sáng|hoá học|sinh lí)$/.test(o), "lựa chọn là một trong bốn tác dụng sách nêu: " + o));
    return "Tác dụng " + TAC_DUNG_DEN["đèn LED"]; } },
  { id: "de2", has: "muốn đo hiệu điện thế của một acquy ghi 12 V", right: (q) => { const [U] = so(q, /acquy ghi (\d+) V/);
    const gh = q.o.map((o) => val(/giới hạn đo (\d+) V$/.exec(o)[1])), duoc = gh.filter((g) => g >= U); return "Vôn kế có giới hạn đo " + Math.min(...duoc) + " V"; } },
  { id: "de2", has: "Ở người khoẻ mạnh, thân nhiệt xấp xỉ 37 °C", right: (q) => {
    const [t0] = so(q, /xấp xỉ (\d+) °C/), [d] = so(q, /không quá (\d+,\d+) °C/); assert.deepEqual([t0, d], THAN_NHIET, "đề ghi thân nhiệt như sách");
    const t = [...q.q.matchAll(/(An|Bình|Chi|Dũng) (\d+,\d+) °C/g)].map((m) => val(m[2])); assert.equal(t.length, 4, "bốn bạn");
    coX(q, "37 − 0,5 = 36,5", "37 + 0,5 = 37,5"); return t.filter((x) => Math.abs(x - t0) <= d + 1e-9).length; } },
  /* ----- Bài 36–37 ----- */
  { id: "de1", has: "Môi trường trong của cơ thể người gồm", right: () => MOI_TRUONG_TRONG[0] + ", " + MOI_TRUONG_TRONG[1] + " và " + MOI_TRUONG_TRONG[2] },
  { id: "de1", has: "Bạn Hùng đọc rõ chữ trong sách để gần mắt", right: (q) => { const tat = Object.keys(TAT_MAT).find((k) => TAT_MAT[k].nhinRo === "gần");
    return q.o.map((y) => { let m;
      if ((m = /^Hùng có dấu hiệu của tật (cận thị|viễn thị)\.$/.exec(y))) return m[1] === tat;
      if ((m = /^Ảnh của chữ trên bảng hiện ở (phía trước|phía sau) màng lưới mắt Hùng\.$/.exec(y))) return m[1] === TAT_MAT[tat].anh;
      if ((m = /^Hùng cần đi khám mắt và đeo kính (phân kì|hội tụ) phù hợp\.$/.exec(y))) return m[1] === TAT_MAT[tat].kinh;
      if (/đọc sách ở nơi thiếu ánh sáng giúp mắt Hùng nhìn xa rõ hơn\.$/.test(y)) return false; // nhìn gần trong ánh sáng yếu làm cận thị nặng thêm
      throw new Error("ý chưa đọc được: " + y); }); } },
  { id: "de1", has: "Ông của bạn An xét nghiệm lúc đói ba lần", right: (q) => {
    const [ng] = so(q, /cao hơn (\d+) mmol\/L trong thời gian dài/); assert.equal(ng, GLUCOSE_DOI, "ngưỡng glucose lúc đói như sách");
    const kq = [...q.q.matchAll(/(\d+,\d+) mmol\/L[;.]/g)].map((m) => val(m[1])); assert.equal(kq.length, 3, "ba lần xét nghiệm");
    assert.ok(kq.every((x) => x > ng), "cả ba lần đều cao hơn ngưỡng"); return mot(q.o, (o) => /sớm đi khám/.test(o), "khuyên ông sớm đi khám"); } },
  { id: "de2", has: "Bộ phận ngoại biên của hệ thần kinh ở người gồm", right: () => THAN_KINH["ngoại biên"].join(" và ") },
  { id: "de2", has: "âm thanh đi từ ngoài vào tai rồi về não", right: (q) => {
    const c = docChuoi(q.svg); assert.equal(c.length, AM_THANH.length); c.forEach((t, i) => assert.ok(t === "X" || t === AM_THANH[i], "ô " + t + " đúng thứ tự"));
    return AM_THANH[c.indexOf("X")].toLowerCase(); } },
  { id: "own", has: "gần đây hay bị run tay, đi lại khó khăn", right: (q) =>
    mot(q.o, (o) => (BENH_THAN_KINH[o] || []).every((d) => q.q.includes(d)) && (BENH_THAN_KINH[o] || []).length > 0, "có đủ triệu chứng nêu ở đề") },
  { id: "own", has: "Chỉ số uric acid trong máu bình thường ở nam giới", right: (q) => {
    const [a, b] = so(q, /khoảng (\d+) – (\d+) µmol\/L/), [kq] = so(q, /uric acid trong máu là (\d+) µmol\/L/); assert.deepEqual([a, b], URIC_NAM, "khoảng bình thường như Bảng 36.1");
    coX(q, `${kq} − ${b} = ${kq - b}`); return kq - b; } },
  /* ----- Bài 38–39 ----- */
  { id: "de1", has: "Hình bên là sơ đồ cơ thể người, có đánh số bốn tuyến nội tiết", right: (q) => {
    const so_ = docTuyen(q.svg), [, hm] = /tiết ra hormone (\w+)\?/.exec(q.q), t = Object.keys(TUYEN).find((k) => TUYEN[k].includes(hm));
    assert.equal(Object.keys(so_).length, 4, "bốn tuyến được đánh số"); const k = Object.keys(so_).find((s) => so_[s] === t);
    coX(q, "tuyến số " + k); return "Tuyến số " + k; } },
  { id: "de1", has: "cơ thể tăng toả nhiệt nhờ những thay đổi nào ở da", right: (q) =>
    mot(q.o, (o) => /mạch máu dưới da dãn ra/i.test(o) && /tuyến mồ hôi tiết nhiều hơn/.test(o), "dãn mạch, tăng tiết mồ hôi") },
  { id: "de2", has: "da người lần lượt gồm những lớp nào", right: () => { const s = LOP_DA.join(", "); return s[0].toUpperCase() + s.slice(1); } },
  { id: "de2", has: "cổ bà sưng to và bác sĩ cho biết bà bị bướu cổ", right: (q) => q.o.map((y) => {
    if (/^Bướu cổ là tình trạng tuyến giáp to ra bất thường\.$/.test(y)) return true;
    if (/^Thiếu iodine làm tuyến giáp không tạo đủ hormone thyroxine \(TH\)\.$/.test(y)) return TUYEN.giáp.includes("thyroxine");
    if (/^Dùng muối có bổ sung iodine trong bữa ăn giúp phòng bệnh này\.$/.test(y)) return true;
    if (/là bệnh lây qua đường hô hấp như cảm lạnh\.$/.test(y)) return false; // bệnh do thiếu iodine, không lây
    throw new Error("ý chưa đọc được: " + y); }) },
  { id: "own", has: "Tuyến tuỵ tiết hormone nào để làm đường huyết tăng trở lại", right: () => HORMONE_DUONG.giảm },
  /* ----- Bài 40 ----- */
  { id: "de1", has: "Trong cơ quan sinh dục nữ, bộ phận nào sản sinh ra trứng", right: () => SINH_DUC["sản sinh trứng"] },
  { id: "own", has: "Ở nam giới, tinh trùng được sản sinh ở", right: () => SINH_DUC["sản sinh tinh trùng"] },
  { id: "de2", has: "Bệnh giang mai do tác nhân nào gây ra", right: () => BENH_LAY["Bệnh giang mai"].tacNhan },
  { id: "own", has: "Bệnh nào sau đây là bệnh lây truyền qua đường sinh dục", right: (q) => mot(q.o, (o) => { assert.ok(o in BENH_LAY, "bệnh chưa có trong bảng: " + o); return BENH_LAY[o].duongSinhDuc; }, "lây qua đường sinh dục") },
  /* ----- Bài 41–42 ----- */
  { id: "de1", has: "Sinh vật nào sau đây có môi trường sống là môi trường sinh vật", right: (q) => { q.o.forEach((o) => assert.ok(o in MOI_TRUONG, "sinh vật chưa có trong bảng: " + o));
    return mot(q.o, (o) => MOI_TRUONG[o] === "môi trường sinh vật", "sống trong môi trường sinh vật"); } },
  { id: "de1", has: "tháp tuổi của một quần thể chim", right: (q) => {
    const w = docThapTuoi(q.svg), k = kieuThap(w), r = w["Trước sinh sản"] / w["Sinh sản"], nhieuNhat = Object.keys(w).sort((a, b) => w[b] - w[a])[0];
    const dung = (o) => { let m;
      if ((m = /^Nhóm tuổi trước sinh sản (ít|nhiều) hơn nhóm tuổi sinh sản; đây là tháp (.+)$/.exec(o))) return (m[1] === "ít" ? r < 1 : r > 1) && m[2] === k;
      if ((m = /^Nhóm tuổi (trước sinh sản|sinh sản|sau sinh sản) nhiều nhất trong ba nhóm; đây là tháp (.+)$/.exec(o))) return nhieuNhat.toLowerCase() === m[1] && m[2] === k;
      if ((m = /^Hai nhóm tuổi trước sinh sản và sinh sản xấp xỉ nhau; đây là tháp (.+)$/.exec(o))) return Math.abs(r - 1) <= 0.1 && m[1] === k;
      throw new Error("lựa chọn chưa đọc được: " + o); };
    return mot(q.o, dung, "đúng với tháp tuổi trong hình (tháp " + k + ")"); } },
  { id: "de1", has: "người ta đếm được 1 020 cây bần", right: (q) => { const [s] = so(q, /rộng (\d+,\d+) ha/), [n] = so(q, /đếm được ([\d ]+) cây bần/);
    coX(q, `${vn(n)} : ${vn(s)} = ${vn(n / s)}`); return n / s; } },
  { id: "de2", has: "Ở một vườn cam có các nhân tố", right: (q) => { q.o.forEach((o) => assert.ok(o in NHAN_TO, "nhân tố chưa có trong bảng: " + o)); return mot(q.o, (o) => NHAN_TO[o] === "hữu sinh", "hữu sinh"); } },
  { id: "de2", has: "Trâu rừng thường sống thành từng đàn", right: () => PHAN_BO["điều kiện sống không đều, sống thành đàn"] },
  { id: "de2", has: "Một đàn hươu sao có 162 con", right: (q) => { const [n] = so(q, /có (\d+) con, trong đó/), [d] = so(q, /có (\d+) con đực/);
    coX(q, `${n} − ${d} = ${n - d}`, `${d} : ${n - d}`); return d / (n - d); } },
  { id: "own", has: "Một loài cây ăn quả có giới hạn sinh thái về nhiệt độ", right: (q) => {
    const [a, b] = so(q, /từ (\d+) °C đến (\d+) °C \(số liệu tự đặt\)/), vung = [...q.q.matchAll(/vùng ([A-D]) từ (\d+) °C đến (\d+) °C/g)].map((m) => [m[1], +m[2], +m[3]]);
    assert.equal(vung.length, 4, "bốn vùng"); const duoc = vung.filter(([, lo, hi]) => lo >= a && hi <= b); coX(q, "Có " + duoc.length + " vùng"); return duoc.length; } },
  /* ----- Bài 43–44 ----- */
  { id: "de1", has: "Sinh vật nào sau đây là sinh vật phân giải trong hệ sinh thái", right: (q) => { q.o.forEach((o) => assert.ok(o in THANH_PHAN, "sinh vật chưa có trong bảng: " + o));
    return mot(q.o, (o) => THANH_PHAN[o] === "sinh vật phân giải", "phân giải"); } },
  { id: "de1", has: "quan hệ thức ăn giữa các loài ở một cánh đồng", right: (q) => { const l = docLuoi(q.svg);
    l.chuoi.forEach((c) => coX(q, c.join(" → ").toLowerCase())); assert.deepEqual(l.sanXuat.sort(), ["Cây lúa", "Cỏ"], "sinh vật sản xuất là cây lúa, cỏ"); coX(q, "Có " + l.chuoi.length + " chuỗi"); return l.chuoi.length; } },
  { id: "de2", has: "Hệ sinh thái nào sau đây là hệ sinh thái nhân tạo", right: (q) => { q.o.forEach((o) => assert.ok(o in KIEU_HST, "hệ sinh thái chưa có trong bảng: " + o));
    return mot(q.o, (o) => KIEU_HST[o] === "nhân tạo", "nhân tạo"); } },
  { id: "de2", has: "Tháp sinh thái được chia thành ba loại nào", right: (q) => mot(q.o, (o) => { const t = o.toLowerCase().split(", "); return t.length === 3 && THAP_SINH_THAI.every((x) => t.includes(x)); }, "đủ ba loại tháp sinh thái") },
  { id: "de2", has: "loài nào ăn loài nào trong một ao", right: (q) => { const l = docLuoi(q.svg);
    l.chuoi.forEach((c) => coX(q, c.join(" → ").toLowerCase())); coX(q, "Lưới có " + l.chuoi.length + " chuỗi");
    return q.o.map((y) => { let m;
      if ((m = /^Trong lưới thức ăn có (hai|ba) loài sinh vật sản xuất\.$/.exec(y))) return l.sanXuat.length === { hai: 2, ba: 3 }[m[1]];
      if ((m = /^(\S+) và (\S+) cùng ăn (\S+)\.$/.exec(y))) { const hoa = (s) => s[0].toUpperCase() + s.slice(1); return l.an(hoa(m[1]), hoa(m[3])) && l.an(hoa(m[2]), hoa(m[3])); }
      if ((m = /^(.+) chỉ có mặt trong một chuỗi thức ăn\.$/.exec(y))) return l.chuoi.filter((c) => c.includes(m[1])).length === 1;
      if ((m = /^(.+) là mắt xích chung của (hai|ba|bốn) chuỗi thức ăn\.$/.exec(y))) return l.chuoi.filter((c) => c.includes(m[1])).length === { hai: 2, ba: 3, bốn: 4 }[m[2]];
      throw new Error("ý chưa đọc được: " + y); }); } },
  { id: "own", has: "năng lượng tích luỹ trong cỏ mỗi năm khoảng", right: (q) => { const [co_] = so(q, /cỏ mỗi năm khoảng ([\d ]+) kJ/), [tho] = so(q, /thỏ ăn cỏ khoảng ([\d ]+) kJ/);
    coX(q, `${vn(tho)} : ${vn(co_)} · 100 = ${vn(tho / co_ * 100)}`); return tron(tho / co_ * 100, 9); } },
  /* ----- Bài 45–47 ----- */
  { id: "de1", has: "Mỗi ngày gia đình bạn Ngân thải khoảng", right: (q) => { const [m] = so(q, /khoảng (\d+,\d+) kg rác/), [p] = so(q, /khoảng (\d+)% khối lượng/), [d] = so(q, /\((\d+) ngày\)/);
    const ngay = m * p / 100; coX(q, `${vn(m)} · ${p} : 100 = ${vn(ngay)}`, `${vn(ngay)} · ${d} = ${vn(ngay * d)}`); return tron(ngay * d, 9); } },
  { id: "de2", has: "các khu sinh học trên cạn lần lượt là", right: () => KHU_TREN_CAN.join(", ") },
  { id: "de2", has: "Nhiệt độ trung bình năm của một thành phố trong giai đoạn", right: (q) => { const [a] = so(q, /1990 là (\d+,\d+) °C/), [b] = so(q, /2020 là (\d+,\d+) °C/);
    const tang = tron(b - a, 9); coX(q, `${vn(b)} − ${vn(a)} = ${vn(tang)}`, `${vn(b)} + ${vn(tang)} = ${vn(b + tang)}`); return tron(b + tang, 9); } },
  { id: "own", has: "Cá ngừ bơi khoẻ, săn mồi ở vùng biển khơi", right: () => "Sinh vật tự bơi, sống ở " + TANG_BIEN["Sinh vật tự bơi"] },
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
    if (q.type === "num") assert.ok(close(giaTri(got), giaTri(want), 1e-9), "đáp án " + got + ", tính được " + want);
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
// bộ đọc hình bắt được hình vẽ sai: đổi chỗ hai khung của sơ đồ âm thanh, mũi tên đi qua khung khác, thêm một mũi tên vào lưới thức ăn, đổi
// tên hai nhóm tuổi, thanh tháp tuổi lệch trục, đường kẻ của số đánh dấu chỉ sang tuyến khác, chữ nhỏ hơn cỡ 13
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, svg) => Object.assign({}, q, { svg });
  const at = cau("âm thanh đi từ ngoài vào tai rồi về não");
  assert.throws(() => tim("âm thanh đi từ ngoài vào tai rồi về não").right(sua(at, at.svg.replace(">Vành tai<", ">#<").replace(">Ống tai<", ">Vành tai<").replace(">#<", ">Ống tai<"))), /đúng thứ tự/);
  const l1 = cau("quan hệ thức ăn giữa các loài ở một cánh đồng"), them = l1.svg.replace("</svg>", '<line x1="100" y1="249" x2="100" y2="229" stroke="ink" stroke-width="2"/><polygon points="100,219 104.5,229 95.5,229" fill="ink" stroke="none"/></svg>');
  assert.throws(() => docSoDo(them), /mũi tên nối hai khung|đi qua khung/);
  const l2 = cau("loài nào ăn loài nào trong một ao");
  assert.throws(() => tim("loài nào ăn loài nào trong một ao").right(sua(l2, l2.svg.replace(">Rong<", ">#<").replace(">Tảo<", ">Rong<").replace(">#<", ">Tảo<"))), /lời giải cần có/, "đổi chỗ tảo, rong thì các chuỗi đọc từ hình khác lời giải");
  const tt = cau("tháp tuổi của một quần thể chim");
  assert.throws(() => docThapTuoi(tt.svg.replace(">Sinh sản<", ">#<").replace(">Trước sinh sản<", ">Sinh sản<").replace(">#<", ">Trước sinh sản<")), /từ dưới lên là nhóm tuổi/);
  assert.throws(() => docThapTuoi(tt.svg.replace(/<rect x="([\d.]+)"/, (m, x) => `<rect x="${+x + 9}"`)), /cùng một trục giữa/);
  assert.equal(kieuThap(docThapTuoi(tt.svg.replace('width="100"', 'width="190"').replace(/x="172"/, 'x="127"'))), "phát triển", "đổi thanh dưới cùng dài hơn hẳn thì thành tháp phát triển");
  const tn = cau("Hình bên là sơ đồ cơ thể người, có đánh số bốn tuyến nội tiết"), dung = docTuyen(tn.svg);
  const doiSo = tn.svg.replace(/>1<\/text>/, ">#</text>").replace(/>2<\/text>/, ">1</text>").replace(/>#<\/text>/, ">2</text>");
  assert.notDeepEqual(docTuyen(doiSo), dung, "đổi chỗ hai số đánh dấu thì đọc ra khác");
  assert.throws(() => docTuyen(tn.svg.replace('x2="200" y2="150"', 'x2="190" y2="150"')), /đường kẻ dừng ở mép/);
  assert.throws(() => chuHinh(at.svg.replace(/font-size="\d+"/, 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 8 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (O₂, CO₂), không viết CO2
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên chất, thuật ngữ như sách (oxygen, carbon dioxide, protein, carbohydrate, glucose, iodine…)
    assert.ok(!/(?<![\p{L}])(?:oxi|cacbon|cacbonic|nitơ|canxi|axit|prôtêin|gluxit|lipít|i-ốt|iốt|glucôzơ|glucozơ|tirôxin|hoocmôn|hoóc môn)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, hoà, tuỵ, thuỷ, khoẻ, toả…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa|tụy|xòe|tòa|lòa)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s.replace(/\b(?:19|20)\d\d\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|Phát triển nông thôn)(?![\p{L}])/u.test(s), at + ": đơn vị hành chính, tên cơ quan cũ: " + s);
    // điều sách lớp 8 không dạy: cung phản xạ, nơron (Bài 37); sinh vật tiêu thụ bậc 1, 2, hiệu suất sinh thái (Bài 44); điện trở, định luật Ohm
    assert.ok(!/cung phản xạ|nơron|neuron|tiêu thụ bậc|hiệu suất sinh thái|điện trở|định luật Ohm|tác dụng từ/iu.test(s), at + ": điều sách lớp 8 không dạy: " + s);
    // tên hormone như sách (Bài 38: adrenaline, insulin, glucagon, thyroxine, estrogen)
    assert.ok(!/(?<![\p{L}])(?:adrênalin|adrenalin|glucagôn|ơstrôgen|tiroxin|thyroxin|ostrogen)(?![\p{L}])/iu.test(s), at + ": tên hormone khác sách: " + s);
  });
});

/* ---------- mức độ, ma trận, phần ---------- */
// tên bài như mục lục (README của cuốn ở OnUp-Book); chủ đề ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới = tên một bài hay tên các bài kề
// nhau cùng chương nối bằng “. ”; Bài 36 ghi gọn “Điều hoà môi trường trong” (cụm đầu của tên bài) vì tên đủ của Bài 36, 37 nối lại dài quá 66 kí tự
// cho mã đề “Ôn chủ đề”; bài thực hành 25, 27 không có chủ đề riêng
const TEN_BAI = { 20: "Hiện tượng nhiễm điện do cọ xát", 21: "Dòng điện, nguồn điện", 22: "Mạch điện đơn giản", 23: "Tác dụng của dòng điện",
  24: "Cường độ dòng điện và hiệu điện thế", 26: "Năng lượng nhiệt và nội năng", 28: "Sự truyền nhiệt", 29: "Sự nở vì nhiệt",
  30: "Khái quát về cơ thể người", 31: "Hệ vận động ở người", 32: "Dinh dưỡng và tiêu hoá ở người", 33: "Máu và hệ tuần hoàn của cơ thể người",
  34: "Hệ hô hấp ở người", 35: "Hệ bài tiết ở người", 36: "Điều hoà môi trường trong của cơ thể người", 37: "Hệ thần kinh và các giác quan ở người",
  38: "Hệ nội tiết ở người", 39: "Da và điều hoà thân nhiệt ở người", 40: "Sinh sản ở người", 41: "Môi trường và các nhân tố sinh thái", 42: "Quần thể sinh vật",
  43: "Quần xã sinh vật", 44: "Hệ sinh thái", 45: "Sinh quyển", 46: "Cân bằng tự nhiên", 47: "Bảo vệ môi trường" };
const CHUONG = { 5: "Chương V. Điện", 6: "Chương VI. Nhiệt", 7: "Chương VII. Sinh học cơ thể người", 8: "Chương VIII. Sinh vật và môi trường" };
// [chữ chủ đề, các bài lí thuyết, chương, ôn (chủ đề của kho giữa kì II)]
const CHU_DE = [["Hiện tượng nhiễm điện do cọ xát. Dòng điện, nguồn điện", [20, 21], 5, true], ["Mạch điện đơn giản. Tác dụng của dòng điện", [22, 23], 5, true],
  ["Cường độ dòng điện và hiệu điện thế", [24], 5, true], ["Năng lượng nhiệt và nội năng. Sự truyền nhiệt. Sự nở vì nhiệt", [26, 28, 29], 6, true],
  ["Dinh dưỡng và tiêu hoá ở người", [32], 7, true], ["Máu và hệ tuần hoàn của cơ thể người", [33], 7, true], ["Hệ hô hấp ở người. Hệ bài tiết ở người", [34, 35], 7, true],
  ["Điều hoà môi trường trong. Hệ thần kinh và các giác quan ở người", [36, 37], 7, false], ["Hệ nội tiết ở người. Da và điều hoà thân nhiệt ở người", [38, 39], 7, false],
  ["Sinh sản ở người", [40], 7, false], ["Môi trường và các nhân tố sinh thái. Quần thể sinh vật", [41, 42], 8, false], ["Quần xã sinh vật. Hệ sinh thái", [43, 44], 8, false],
  ["Sinh quyển. Cân bằng tự nhiên. Bảo vệ môi trường", [45, 46, 47], 8, false]];
CHU_DE.forEach(([t, bai]) => assert.ok(t === bai.map((k) => TEN_BAI[k]).join(". ") ||
  (bai.join() === "36,37" && t === "Điều hoà môi trường trong. " + TEN_BAI[37] && TEN_BAI[36].startsWith("Điều hoà môi trường trong ")), "chủ đề theo tên bài: " + t));
assert.deepEqual(CHU_DE.flatMap((c) => c[1]), [20, 21, 22, 23, 24, 26, 28, 29, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47], "phần ôn bảy chủ đề của kho giữa kì II (bỏ Bài 30–31); phần trọng tâm đủ các bài 36–47, theo thứ tự");
CHU_DE.forEach(([t, bai, ch]) => bai.forEach((k) => assert.ok(k >= { 5: 20, 6: 26, 7: 30, 8: 41 }[ch] && k <= { 5: 25, 6: 29, 7: 40, 8: 47 }[ch], "bài " + k + " thuộc " + CHUONG[ch])));
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/khoa-hoc-tu-nhien-8/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8");
  Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t));
  Object.values(CHUONG).forEach((c) => assert.ok(md.includes("**" + c + "**"), "tên chương như mục lục: " + c)); }
CHU_DE.forEach(([t]) => assert.ok(("chu-de:8:khtn:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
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
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 8 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
const soCau = CHU_DE.map(([t]) => [t, new Set(BANKS.filter((b) => b.file === "8-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// số câu ôn, số câu mỗi chương đúng như lời dặn của đề; lớp 8 không có đề chung của Sở
const PHAN = [["Chương VII", 36, 40], ["Chương VIII", 41, 47]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, bai, , on]) => !on && bai[0] >= a && bai[0] <= b).map(([t]) => sum(M[t])))]);
assert.equal(soOn + sum(theoPhan.map((p) => p[3])), pool.n, "phần ôn và hai chương trọng tâm đủ số câu của đề");
[S.de1, S.de2].forEach((id) => {
  assert.ok(new RegExp(`ôn Bài 20–35 \\([^)]*\\) ${soOn} câu`).test(bank(id).note), id + ": lời dặn ghi số câu ôn Bài 20–35");
  theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(Bài ${a}–${b}: [^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu"));
});
assert.ok(bank(S.own).note.includes(`mỗi lần rút ${soOn} câu ôn, ` + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu ôn và số câu mỗi chương");
assert.ok(bank(S.own).note.includes("ôn Bài 20–35, trọng tâm " + theoPhan.map(([ten, a, b]) => `${ten} (Bài ${a}–${b})`).join(", ")), "lời dặn của đề ngẫu nhiên ghi phạm vi");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 8)"));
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
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất (Rút ra N9-ck1-tin-congnghe, N12-gk2-vatli-hoahoc): mỗi kiểu không quá một phần ba, cả hai
// không dưới một phần sáu số câu nhiều lựa chọn của mỗi phần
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

/* ---------- đề bài không trùng câu nào khác trong data/banks/8-khtn.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "8-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (như tests/khtn7-ck2.js): đề bài, chuỗi 6 từ của đề bài, đáp án ---------- */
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
    if (q.type === "num" && p.type === "num") assert.ok(!(close(giaTri(q.ans), giaTri(p.ans)) && q.unit === p.unit), at + "đáp án số trùng câu của kho giữa kì II");
    chuoiTu(q.q, 5).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " ")).forEach((c) => baoGk2.push(at + c));
  }));
  if (process.env.DO_GK2) console.log("Chuỗi 5 từ của đề bài câu ôn có ở câu cùng chủ đề của kho giữa kì II (xem tay):\n" + [...new Set(baoGk2)].join("\n"));
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/khtn7-ck2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung câu của mọi
   chủ đề, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút
   chung, hai chiều) và với lời dặn. Đáp án là số nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”);
   số thập phân, phân số tìm ở vị trí kết quả; đáp án bằng chữ có ở câu kia (cả lựa chọn sai, chữ trong hình) thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + esc(a) + SAU, "u").test(s);
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id.replace("khtn8-ck2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, "own#" + (i + 1)));
const gk2On = gk2.filter((p) => CHU_DE.some((c) => c[3] && c[0] === p.topic));
gk2On.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace("khtn8-gk2-", "gk2-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
const LOI_DAN = [...new Set([S.de1, S.de2, S.own].map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const laKho = new Set(kho), cungLuc = (p, q) => (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
const doLo = (qs, name, notes, cap) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them = (a) => { a = String(a);
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(daSo(q.ans)); else if (q.type === "mc") them(q.o[0]);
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
  // câu đèn LED (Đề 2) và câu nồi cơm điện của kho giữa kì II cùng có bốn lựa chọn là bốn tác dụng của dòng điện: đáp án câu này chỉ là lựa chọn
  // sai của câu kia, không nói tác dụng đó dùng ở đâu
  "gk2-de2#4 lộ đáp án de2#2: Tác dụng phát sáng",
  "de2#2 lộ đáp án gk2-de2#4: Tác dụng nhiệt",
  // dòng của tests/soat-nhap.js (dò lộ theo chuỗi 3 từ) đã xem tay, cùng lí do
  "khtn8-gk2-de2#4 → khtn8-ck2-de2#2: tác dụng phát",
  "khtn8-gk2-de2#4 → khtn8-ck2-de2#2: dụng phát sáng",
  "khtn8-ck2-de2#2 → khtn8-gk2-de2#4: tác dụng nhiệt",
  // câu bữa ăn (Đề 1, Phiên RS8 viết lại lời giải bằng chữ “protein” như sách): lời giải nói cá kho cho protein, không nói enzyme nào biến
  // đổi protein như câu pepsin của kho giữa kì II hỏi
  "de1#5 lộ đáp án gk2-de1#17: Protein",
];
// chuỗi 3 từ chung của bài (cho tests/soat-nhap.js: không tính khi dò lộ đáp án dài hơn 3 từ); không đáp án nào chỉ là một trong các chuỗi này
const CUM_CHUNG = ["dây thần kinh", "sinh vật sản xuất", "sinh vật phân giải", "chuỗi thức ăn", "lưới thức ăn", "tuyến mồ hôi", "mạch máu dưới", "máu dưới da"];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 850”, “là 5,88”, đáp án bằng chữ; số đứng trước phép tính không phải đáp án
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Bộ phận ngoại biên của hệ thần kinh");
  const thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*? lộ đáp án [^:]*: /, "")); };
  const matDo = tim("người ta đếm được 1 020 cây bần");
  assert.deepEqual(thuLo([matDo, gia(khac, "Ví dụ mật độ = 850 cây/ha.")]), ["850"]);
  assert.deepEqual(thuLo([tim("Mỗi ngày gia đình bạn Ngân thải khoảng"), gia(khac, "Khối lượng là 5,88 kg.")]), ["5,88"]);
  assert.deepEqual(thuLo([tim("có môi trường sống là môi trường sinh vật"), gia(khac, "Ví dụ: giun đũa sống trong ruột người.")]), ["Giun đũa sống trong ruột người"]);
  assert.deepEqual(thuLo([matDo, gia(khac, "Ví dụ 850 · 2 = 1 700.")]), []); }

/* ---------- không lặp kho cuối kì I, giữa kì II cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của hai kho đó;
   đáp án (lựa chọn đúng) không trùng đáp án câu nào của hai kho đó. Chuỗi tính trên chữ đã bỏ dấu (khongDau, bỏ cụm chung TU_CHUNG). ---------- */
// (định nghĩa khongDau, chuoi ở phần so sách bên dưới; gọi sau khi định nghĩa)
const soKhoCu = () => {
  const cu = ck1.concat(gk2), cuDe = cu.map((q) => " " + khongDau(q.q) + " "), cuDA = new Set(cu.filter((q) => q.type === "mc").map((q) => khongDau(q.o[0])));
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => cuDe.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 8 cuối kì I, giữa kì II");
  kho.filter((q) => q.type === "mc").forEach((q) => assert.ok(!cuDA.has(khongDau(q.o[0])), "đáp án trùng đáp án của kho cuối kì I, giữa kì II: " + q.o[0]));
};

/* ---------- không gần trùng câu của kho KHTN 7, KHTN 9 và kho KHTN 8 cuối kì I, giữa kì II (lời giao việc; Rút ra N25, như tests/khtn8-gk2.js):
   đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo.
   Cặp từ tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "dòng điện", "nguồn điện", "bóng đèn", "cơ thể", "hệ sinh thái", "quần thể", "quần xã", "lưới thức ăn", "chuỗi thức ăn", "tuyến nội tiết", "hệ thần kinh"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauFile = (file) => BANKS.filter((b) => b.file === file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauFile("7-khtn.js").concat(cauFile("9-khtn.js"), ck1, gk2), ca = khac.concat(kho), df = {};
  assert.ok(cauFile("7-khtn.js").length > 0 && cauFile("9-khtn.js").length > 0, "có kho KHTN 7, KHTN 9 để so");
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 7, KHTN 9, kho KHTN 8 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 7, KHTN 9 hay kho KHTN 8 cuối kì I, giữa kì II");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chủ đề, cách hỏi chung, tên khu sinh học, tên nhóm chất) thay bằng dấu ngăn, tên riêng nhiều chữ (GOP) gộp thành một từ trước
   khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng của một câu (số thập phân, số lớn hơn 40, trừ 100, 1 000, 60, 90, 180, 360
   và số có ở từ 5% số trang) không có từ ba số cùng ở một trang của KHTN 8 (DO_SACH=1 in các trang có từ hai số chung). */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/khtn8-gk2.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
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
const TU_CHUNG = [...Object.values(TEN_BAI), ...CHU_DE.map((c) => c[0]), "mỗi ý sau đúng hay sai", "nào sau đây", ...KHU_TREN_CAN, "nhóm chất dinh dưỡng",
  "carbohydrate, protein, chất béo", "tháp số lượng", "tháp sinh khối", "tháp năng lượng", "sinh vật sản xuất", "sinh vật tiêu thụ", "sinh vật phân giải",
  "dây thần kinh thính giác", "dây thần kinh thị giác", "tuyến trên thận", "lớp biểu bì, lớp bì, lớp mỡ dưới da"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
// tên riêng nhiều chữ gộp thành một từ (sau khi bỏ cụm chung)
const GOP = [];
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP.forEach((g) => { const a = " " + khongDau(g) + " ", b = " " + khongDau(g).replace(/ /g, "") + " "; while (t.includes(a)) t = t.replace(a, b); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
soKhoCu();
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
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho KHTN 8 cuối kì I, giữa kì II và câu
   riêng của các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn8-ck2-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình; kho " + kho.length + " câu (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên), " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + soOn + " câu ôn, " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; đáp án dài nhất + ngắn nhất: " + daiNgan.join(", ") + "; số câu chấm tự động từng chủ đề mới: " + soCau.filter(([t]) => !onCua(t)).map(([, k]) => k).join(", "));
console.log("MATH OK");
