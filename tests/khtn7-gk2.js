// Kiểm tra ngân hàng KHTN 7 giữa kì II của Phiên N7-gk2-khtn (data/banks/7-khtn.js: hai đề cố định khtn7-gk2-de1, khtn7-gk2-de2 và các
// câu riêng của đề ngẫu nhiên khtn7-gk2-ngau-nhien; Khoa học tự nhiên 7, Bài 18–31), theo mẫu tests/khtn7-ck1.js, tests/toan7-gk2.js.
// Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 7; số câu mỗi chương so với lời dặn (note) của đề.
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id) và tính lại bằng
// code (so với ans, o[0]): tương tác hai cực (bảng TUONG_TAC: cùng tên đẩy, khác tên hút), cách đánh dấu cực (KI_HIEU), vật bị nam
// châm hút (VAT_LIEU_TU), kí hiệu, số đo trên la bàn (LA_BAN, như Bảng 19.1 của sách), phương trình chữ của hô hấp tế bào (HO_HAP), chất
// đi vào, đi ra ở lá khi quang hợp (QUANG_HOP), đường đi của không khí khi hít vào (DUONG_KHI), số bọt khí, lượng khí carbon dioxide của
// kho hạt, khối lượng nước trong cơ thể, lượng nước cần uống. Hình đọc lại: ba cặp thanh nam châm (cực ở gần nhau), kim nam châm cạnh
// thanh nam châm mất chữ, đường sức từ của thanh nam châm (đi ra từ cực Bắc, đi vào cực Nam; mũi tên trên đường) và kim nam châm trên
// đường sức (cực Bắc của kim chỉ theo chiều đường sức), đường sức giữa hai nhánh nam châm chữ U, mặt la bàn (vạch cách nhau 45°, kim chỉ
// vạch N, mũi tên chỉ đúng một vạch), sơ đồ lá quang hợp (mũi tên vào, ra lá, phía không khí hay phía cuống), đồ thị cường độ quang hợp
// (điểm gãy ở nút lưới), sơ đồ đường dẫn khí; chữ trong hình cỡ từ 13, nằm trong khung, không đè nhau; bộ đọc hình tự thử với hình cố ý
// vẽ sai. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm tra ở đây.
// Rồi: chữ như sách in năm 2026 (công thức có chữ số dưới dòng, tên chất như sách, dấu thanh kiểu cũ “hoá”, “thuỷ”, số ngăn hàng nghìn,
// dấu phẩy thập phân); mức độ và ma trận (8 chủ đề theo tên bài trong mục lục của sách: Bài 19–20, 22–23, 25–26, 30–31 gộp; bài thực
// hành 24, 27, 32 không có chủ đề riêng); hai đề cố định đúng ma trận, câu riêng chỉ ở ô có rút, chủ đề nào cũng có ít nhất 10 câu chấm
// tự động cho đề “Ôn chủ đề”; dạng câu theo khung Công văn 7991 (mỗi phần ít nhất 4 câu đúng/sai 4 ý, không lặp kiểu Đ/S; ít nhất 3 câu
// trả lời bằng số); đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và không dưới
// một phần sáu) số câu nhiều lựa chọn của mỗi phần, không lặp chữ của nhãn chủ đề; rút thử nhiều lần; đề bài không trùng câu nào trong
// data/banks/7-khtn.js, không chung chuỗi 6 từ với đề bài câu nào của kho KHTN 7 cuối kì I, đáp án không trùng đáp án câu của kho đó,
// không gần trùng câu của data/banks/6-khtn.js và kho cuối kì I; dò lộ đáp án giữa mọi cặp câu của kho và lời dặn; nếu có ../OnUp-Book,
// so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng
// trang KHTN 7, và so với câu của mọi kho khác, cả kho KHTN 7 cuối kì I (không chuỗi 8 từ nào trùng). DA_XEM ghi cả dòng dò lộ của
// tests/soat-nhap.js đã xem tay. Mô tả script: tests/README.md, mục 3, “Lớp 7”.
// Chạy: node tests/khtn7-gk2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
// có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho KHTN 6, kho cuối kì I (để người làm xem).

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const pool = BANKS.find((b) => b.pool && /^khtn7-gk2-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn7-gk2");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn7-gk2-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
const sum = (a) => a.reduce((s, v) => s + v, 0);
const ck1 = BANKS.filter((b) => /^khtn7-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
assert.ok(ck1.length > 0, "có kho KHTN 7 cuối kì I để so");
// ba mã gắn vào kì thi giữa kì II của khối 7; phạm vi KHTN của kì thi là Bài 18–32 (Bài 32 là bài thực hành)
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l7");
  assert.ok(gk2 && gk2.grades.includes(7), "có kì thi gk2-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l7 gắn " + id));
  assert.ok(/KHTN: Bài 18–32 /.test(gk2.scope), "phạm vi KHTN của gk2-l7: Bài 18–32"); }

/* ---------- số ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "4,5" → 4.5
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const tron = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
const vn = (x) => { const [a, b] = String(tron(x, 6)).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); }; // 1500 → "1 500"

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
const cheo = (u, v) => u[0] * v[1] - u[1] * v[0];
const tich = (u, v) => u[0] * v[0] + u[1] * v[1];
// khoảng cách từ p tới đoạn [a, b]; tham số t của chân đường vuông góc
const chan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], L2 = tich(d, d), t = Math.max(0, Math.min(1, tich([p[0] - a[0], p[1] - a[1]], d) / L2));
  return { d: dist(p, [a[0] + t * d[0], a[1] + t * d[1]]), t }; };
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
const ganNhat = (T, p, re) => { const ds = T.filter((t) => re.test(t.t)); assert.ok(ds.length, "thiếu chữ " + re); return ds.reduce((x, t) => (dist(tamChu(t), p) < dist(tamChu(x), p) ? t : x)).t; };
const trong = (p, r) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
const hcn = (a) => ({ x: num(a, "x"), y: num(a, "y"), w: num(a, "width"), h: num(a, "height") });

/* Kim nam châm (quy ước của các hình trong kho): hai tam giác chung cạnh đáy; nửa tô kín (fill ink) là cực Bắc, nửa không tô (fill none)
   là cực Nam; đỉnh của mỗi nửa là điểm đầu của polygon. Trả về các kim { c (tâm), N, S (hai đầu), u (hướng từ cực Nam đến cực Bắc) } và
   các tam giác tô kín còn lại (mũi tên). */
const docKim = (svg) => {
  const T = tags(svg, "polygon").map((a) => ({ a, p: pts(a.points) })).filter((o) => o.p.length === 3);
  const kin = T.filter((o) => o.a.fill === "ink"), rong_ = T.filter((o) => o.a.fill === "none");
  const dungDay = (o, k) => (same(o.p[1], k.p[1], 0.05) && same(o.p[2], k.p[2], 0.05)) || (same(o.p[1], k.p[2], 0.05) && same(o.p[2], k.p[1], 0.05));
  const kimDs = rong_.map((s) => {
    const n = kin.filter((k) => dungDay(s, k)); assert.equal(n.length, 1, "nửa cực Nam của kim có đúng một nửa cực Bắc chung cạnh đáy");
    const c = [(s.p[1][0] + s.p[2][0]) / 2, (s.p[1][1] + s.p[2][1]) / 2], N = n[0].p[0], Sd = s.p[0];
    assert.ok(Math.abs(cheo(huong(Sd, N), huong(Sd, c))) < 0.01 && close(dist(c, N), dist(c, Sd), 0.2), "hai đầu kim thẳng hàng với tâm, cách đều tâm");
    return { c, N, S: Sd, u: huong(Sd, N), nua: n[0] };
  });
  return { kim: kimDs, mui: kin.filter((k) => !kimDs.some((m) => m.nua === k)).map((k) => k.p) };
};
// mũi tên tam giác: đỉnh p[0]; hướng chỉ của mũi tên (từ giữa cạnh đáy đến đỉnh)
const huongMui = (p) => huong([(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], p[0]);
// các đường (polyline) cùng mũi tên của chúng: mỗi mũi tên nằm trên đúng một đường, chỉ theo chiều đi của đường (thứ tự các điểm), mỗi
// đường có mũi tên; trả về [{ p: các điểm theo chiều đường sức }]
const docDuong = (svg, mui, loc) => {
  const D = tags(svg, "polyline").filter(loc).map((a) => ({ p: pts(a.points) }));
  mui.forEach((m) => {
    const tren = D.map((d) => { let best = null; d.p.slice(1).forEach((b, i) => { const r = chan(m[0], d.p[i], b); if (r.d < 1.2 && (!best || r.d < best.d)) best = Object.assign(r, { i }); }); return best && { d, best }; }).filter(Boolean);
    assert.equal(tren.length, 1, "mũi tên nằm trên đúng một đường");
    const { d, best } = tren[0], u = huong(d.p[best.i], d.p[best.i + 1]);
    assert.ok(tich(u, huongMui(m)) > 0.97, "mũi tên chỉ dọc theo đường, theo thứ tự các điểm của đường");
    d.mui = (d.mui || 0) + 1;
  });
  D.forEach((d) => assert.ok(d.mui >= 1, "đường sức nào cũng có mũi tên chỉ chiều"));
  return D;
};
// hướng đi của đường tại điểm gần p nhất; khoảng cách từ p tới đường
const tiepTuyen = (d, p) => { let best = null; d.p.slice(1).forEach((b, i) => { const r = chan(p, d.p[i], b); if (!best || r.d < best.d) best = { d: r.d, u: huong(d.p[i], b) }; }); return best; };

/* Thanh nam châm thẳng nằm ngang: hai nửa rect liền nhau, không tô màu, mỗi nửa ghi N hay S ở giữa. Trả về các thanh
   { x, y, w, h, trai, phai } (chữ của nửa trái, nửa phải). */
const docThanh = (svg) => {
  const R = tags(svg, "rect").map(hcn), T = texts(svg), dung = new Set(), ra = [];
  R.forEach((a) => R.forEach((b) => {
    if (dung.has(a) || dung.has(b) || a === b || !close(a.x + a.w, b.x, 0.01) || !close(a.y, b.y, 0.01) || !close(a.h, b.h, 0.01) || !close(a.w, b.w, 0.01)) return;
    const chuOf = (r) => { const c = T.filter((t) => trong(tamChu(t), r)); assert.ok(c.length === 1 && /^[NS]$/.test(c[0].t), "mỗi nửa thanh nam châm ghi một chữ N hay S"); return c[0].t; };
    const trai = chuOf(a), phai = chuOf(b);
    assert.notEqual(trai, phai, "hai nửa thanh nam châm là hai cực khác tên");
    dung.add(a); dung.add(b); ra.push({ x: a.x, y: a.y, w: a.w + b.w, h: a.h, trai, phai });
  }));
  return ra;
};
/* Hình ba cặp thanh nam châm: mỗi hàng hai thanh nằm trên một đường thẳng, có khe hở; nhãn “(k)” bên trái hàng. Trả về [{ ten, gan: [cực
   ở đầu phải của thanh trái, cực ở đầu trái của thanh phải] }]. */
const docCap = (svg) => {
  const Th = docThanh(svg), T = texts(svg).filter((t) => /^\(\d\)$/.test(t.t));
  const hang = [...new Set(Th.map((t) => t.y))].sort((a, b) => a - b).map((y) => Th.filter((t) => t.y === y).sort((a, b) => a.x - b.x));
  return hang.map((h) => {
    assert.equal(h.length, 2, "mỗi cặp hai thanh trên cùng một hàng");
    assert.ok(h[1].x - (h[0].x + h[0].w) >= 20, "hai thanh của cặp đặt gần nhau, có khe hở");
    const nhan = T.filter((t) => t.y > h[0].y && t.y < h[0].y + h[0].h + 8 && t.x < h[0].x);
    assert.equal(nhan.length, 1, "mỗi cặp một nhãn ở bên trái");
    return { ten: nhan[0].t, gan: [h[0].phai, h[1].trai] };
  });
};
/* Thanh nam châm mất chữ (một rect, hai đầu ghi chữ ở ngoài thanh) và một kim nam châm nằm trên trục của thanh, gần một đầu. Trả về chữ của
   đầu gần kim và cực của kim hướng về đầu đó. */
const docKimDau = (svg) => {
  const R = tags(svg, "rect").map(hcn), T = texts(svg), K = docKim(svg).kim;
  assert.ok(R.length === 1 && K.length === 1, "một thanh nam châm, một kim nam châm");
  const r = R[0], yc = r.y + r.h / 2, k = K[0];
  assert.ok(texts(svg).every((t) => !trong(tamChu(t), r)), "thanh nam châm không ghi chữ (đã mờ hết chữ)");
  assert.ok(close(k.c[1], yc, 0.2) && Math.abs(k.u[1]) < 0.01, "kim nằm trên trục của thanh nam châm");
  const dau = k.c[0] < r.x ? [r.x, yc] : [r.x + r.w, yc], ten = ganNhat(T, dau, /^[A-Z]$/);
  assert.ok(dist(tamChu(T.find((t) => t.t === ten)), dau) < 18, "chữ ghi ngay cạnh đầu thanh");
  return { dau: ten, cucKim: dist(k.N, dau) < dist(k.S, dau) ? "Bắc" : "Nam" };
};
/* Đường sức từ của một thanh nam châm thẳng (cực N, S ghi trên hai nửa): các polyline nét 1,5; mũi tên chỉ chiều; ở ngoài nam châm, đường
   chạm mặt cực Bắc thì đi ra từ đó, chạm mặt cực Nam thì đi vào đó. Các kim nam châm nằm trên đường sức, ghi số ở cạnh. Trả về [{ so,
   dung }]: kim có cực Bắc chỉ theo chiều đường sức hay không (kim nào cũng nằm dọc đường sức: cùng chiều hay ngược chiều). */
const docDuongSuc = (svg) => {
  const [th] = docThanh(svg), { kim: K, mui } = docKim(svg), T = texts(svg);
  const D = docDuong(svg, mui, (a) => a["stroke-width"] === "1.5");
  const mat = { [th.trai]: th.x, [th.phai]: th.x + th.w }, chamMat = (p, cuc) => close(p[0], mat[cuc], 0.05) && p[1] >= th.y && p[1] <= th.y + th.h;
  D.forEach((d) => {
    const dau = d.p[0], cuoi = d.p[d.p.length - 1];
    assert.ok(!chamMat(dau, "S") && !chamMat(cuoi, "N"), "đường sức không đi vào cực Bắc, không đi ra từ cực Nam");
    assert.ok(chamMat(dau, "N") || chamMat(cuoi, "S"), "đường sức đi ra từ cực Bắc hay đi vào cực Nam");
    d.p.forEach((p) => assert.ok(!(p[0] > th.x + 0.5 && p[0] < th.x + th.w - 0.5 && p[1] > th.y && p[1] < th.y + th.h), "đường sức không vẽ xuyên qua thanh nam châm"));
  });
  return K.map((k) => {
    const g = D.map((d) => tiepTuyen(d, k.c)).sort((a, b) => a.d - b.d)[0];
    assert.ok(g.d < 1.5, "kim nam châm đặt trên một đường sức");
    const c = tich(g.u, k.u);
    assert.ok(Math.abs(c) > 0.97, "kim nằm dọc theo đường sức");
    return { so: ganNhat(T, k.c, /^\d$/), dung: c > 0 };
  });
};
/* Nam châm hình chữ U (polygon 8 đỉnh, miệng chữ U ở trên), hai nhánh ghi chữ ở phía trên; đường sức thẳng ở giữa hai nhánh, đi từ mặt trong
   nhánh này sang mặt trong nhánh kia, có mũi tên. Trả về { bac, nam }: chữ của nhánh có đường sức đi ra, đi vào. */
const docChuU = (svg) => {
  const [u] = tags(svg, "polygon").filter((a) => pts(a.points).length === 8).map((a) => pts(a.points)), T = texts(svg);
  assert.ok(u, "một nam châm hình chữ U");
  const xs = [...new Set(u.map((p) => p[0]))].sort((a, b) => a - b), yTren = Math.min(...u.map((p) => p[1]));
  assert.equal(xs.length, 4, "hai nhánh thẳng đứng");
  const [a0, a1, b0, b1] = xs, { mui } = docKim(svg), D = docDuong(svg, mui, (a) => a["stroke-width"] === "1.5");
  const nhanh = (x) => ganNhat(T, [x, yTren], /^[A-Z]$/);
  const tenTrai = nhanh((a0 + a1) / 2), tenPhai = nhanh((b0 + b1) / 2);
  assert.notEqual(tenTrai, tenPhai, "hai nhánh ghi hai chữ khác nhau");
  const di = D.map((d) => { const s = d.p[0], e = d.p[d.p.length - 1];
    const ben = (p) => (close(p[0], a1, 0.05) ? tenTrai : close(p[0], b0, 0.05) ? tenPhai : null);
    assert.ok(ben(s) && ben(e) && ben(s) !== ben(e) && s[1] > yTren && e[1] > yTren, "đường sức đi từ mặt trong nhánh này sang mặt trong nhánh kia");
    return [ben(s), ben(e)]; });
  assert.equal(new Set(di.map((x) => x.join(">"))).size, 1, "các đường sức giữa hai nhánh cùng chiều");
  return { bac: di[0][0], nam: di[0][1] };
};
/* Mặt la bàn: hình tròn; tám chữ N, NE, E, SE, S, SW, W, NW ở ngoài vòng tròn, cách nhau 45° theo chiều kim đồng hồ bắt đầu từ N; kim nam
   châm ở tâm, cực Bắc chỉ vạch N; một mũi tên nét đứt màu acc đi ra từ tâm. Trả về kí hiệu của vạch mũi tên chỉ tới. */
const docLaBan = (svg) => {
  const [o] = tags(svg, "circle").filter((c) => num(c, "r") > 80), c = [num(o, "cx"), num(o, "cy")], T = texts(svg);
  const goc = (p) => ((Math.atan2(p[0] - c[0], -(p[1] - c[1])) * 180) / Math.PI + 360) % 360;
  const VACH = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  VACH.forEach((k, i) => { const t = T.filter((x) => x.t === k); assert.equal(t.length, 1, "mặt la bàn ghi một chữ " + k);
    const g = goc([t[0].x, t[0].y - 5]); assert.ok(Math.min(Math.abs(g - 45 * i), 360 - Math.abs(g - 45 * i)) < 1, "vạch " + k + " ở góc " + 45 * i + "°"); });
  const [k] = docKim(svg).kim; assert.ok(k && same(k.c, c, 0.2), "kim nam châm ở tâm la bàn");
  assert.ok(goc(k.N) < 1 || goc(k.N) > 359, "cực Bắc của kim chỉ vạch N (đã xoay vỏ)");
  const L = tags(svg, "line").filter((l) => l.stroke === "acc"), M = tags(svg, "polygon").filter((p) => p.fill === "acc").map((p) => pts(p.points));
  assert.ok(L.length === 1 && M.length === 1 && L[0]["stroke-dasharray"], "một mũi tên nét đứt");
  const a = [num(L[0], "x1"), num(L[0], "y1")], b = M[0][0], g = goc(b);
  assert.ok(dist(a, c) < 20 && tich(huong(a, b), huongMui(M[0])) > 0.99, "mũi tên đi ra từ tâm la bàn");
  const i = Math.round(g / 45) % 8; assert.ok(Math.min(Math.abs(g - 45 * i), 360 - Math.abs(g - 45 * i)) < 1, "mũi tên chỉ đúng một vạch");
  return VACH[i];
};
/* Sơ đồ lá quang hợp: lá là ellipse (fill ok-soft), cuống lá ở phía dưới bên trái; mỗi mũi tên là line màu ink nét 2 cùng một mũi tên
   tam giác ở cuối; một đầu ở trong lá, đầu kia ở ngoài lá: ở trên lá (phía không khí) hay ở dưới lá (phía cuống). Nhãn “(k)” gần đầu ở
   ngoài lá. Trả về [{ ten, vao, phia }]. */
const docLa = (svg) => {
  const [e] = tags(svg, "ellipse"), E = { cx: num(e, "cx"), cy: num(e, "cy"), rx: num(e, "rx"), ry: num(e, "ry") }, T = texts(svg);
  const trongLa = (p) => ((p[0] - E.cx) / E.rx) ** 2 + ((p[1] - E.cy) / E.ry) ** 2 < 1;
  const M = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points));
  const L = tags(svg, "line").filter((l) => l.stroke === "ink" && l["stroke-width"] === "2");
  assert.equal(L.length, M.length, "mỗi mũi tên một đầu nhọn");
  return L.map((l) => {
    const a = [num(l, "x1"), num(l, "y1")], b0 = [num(l, "x2"), num(l, "y2")], m = M.filter((p) => tich(huong(a, b0), huong(b0, p[0])) > 0.99 && dist(b0, p[0]) < 15);
    assert.equal(m.length, 1, "đầu nhọn ở cuối mũi tên, cùng hướng"); const b = m[0][0];
    assert.ok(trongLa(a) !== trongLa(b), "mũi tên có một đầu trong lá, một đầu ngoài lá");
    const ngoai = trongLa(a) ? b : a;
    assert.ok(ngoai[1] < E.cy - E.ry || ngoai[1] > E.cy + E.ry, "đầu ở ngoài lá nằm hẳn phía trên (không khí) hay hẳn phía dưới (cuống) lá");
    return { ten: ganNhat(T, ngoai, /^\(\d\)$/), vao: !trongLa(a), phia: ngoai[1] < E.cy ? "không khí" : "cuống" };
  });
};
/* Đồ thị cường độ quang hợp: trục ngang, trục đứng màu ink chung gốc O; lưới màu line; số ghi dưới trục ngang (giữa) và bên trái trục đứng
   (canh phải), cách đều; tên trục: chữ dưới các số của trục ngang, chữ ở đầu trục đứng. Đường đồ thị là polyline màu acc nét 3, điểm gãy ở
   nút lưới. Trả về { tenX, tenY, p: [[x, y], …] } theo giá trị ghi trên trục. */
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
const giaTri = (d, x) => { for (let i = 1; i < d.p.length; i++) { const [a, b] = [d.p[i - 1], d.p[i]]; if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return assert.fail("giá trị " + x + " ở ngoài đồ thị"); };
/* Sơ đồ đường đi của khí: các khung chữ nhật xếp từ trên xuống, mỗi khung ghi một chữ ở giữa, mũi tên đi xuống nối hai khung liền nhau.
   Trả về chữ của các khung theo thứ tự mũi tên. */
const docChuoi = (svg) => {
  const R = tags(svg, "rect").map(hcn).sort((a, b) => a.y - b.y), T = texts(svg), { mui } = docKim(svg), L = tags(svg, "line");
  const chuOf = (r) => { const c = T.filter((t) => trong(tamChu(t), r)); assert.equal(c.length, 1, "mỗi khung ghi một chữ"); return c[0].t; };
  R.slice(1).forEach((r, i) => {
    const a = R[i], l = L.filter((x) => close(num(x, "y1"), a.y + a.h, 0.05) && close(num(x, "x1"), a.x + a.w / 2, 0.05));
    assert.equal(l.length, 1, "mũi tên đi ra từ giữa cạnh dưới của khung");
    const m = mui.filter((p) => close(p[0][1], r.y, 0.05) && close(p[0][0], r.x + r.w / 2, 0.05) && huongMui(p)[1] > 0.99);
    assert.equal(m.length, 1, "mũi tên chỉ xuống, chạm giữa cạnh trên của khung sau");
  });
  return R.map(chuOf);
};

/* ---------- bảng của bài (theo sách Khoa học tự nhiên 7 in năm 2026) ---------- */
// Bài 18: hai từ cực cùng tên đẩy nhau, khác tên hút nhau; cách đánh dấu cực; vật liệu có tính chất từ (bị nam châm hút)
const TUONG_TAC = (a, b) => (a === b ? "đẩy" : "hút");
const KI_HIEU = { Bắc: { mau: "đỏ", chu: "N" }, Nam: { mau: "xanh", chu: "S" } };
const VAT_LIEU_TU = { sắt: true, thép: true, cobalt: true, nickel: true, đồng: false, nhôm: false, nhựa: false, gỗ: false, vàng: false, bạc: false, "thuỷ tinh": false };
// Bài 19: kí hiệu trên la bàn (Bảng 19.1) và số đo trên mặt chia độ (từ vạch N, theo chiều kim đồng hồ)
const LA_BAN = { N: ["Bắc", 0], NE: ["Đông bắc", 45], E: ["Đông", 90], SE: ["Đông nam", 135], S: ["Nam", 180], SW: ["Tây nam", 225], W: ["Tây", 270], NW: ["Tây bắc", 315] };
// Bài 22: chất lá lấy vào và thải ra khi quang hợp, theo phía (không khí hay cuống lá); Bài 25: phương trình chữ của hô hấp tế bào
const QUANG_HOP = { vao: { "không khí": "khí carbon dioxide", cuống: "nước" }, ra: { "không khí": "khí oxygen", cuống: "chất hữu cơ" } };
const HO_HAP = { vao: ["Glucose", "Oxygen"], ra: ["Carbon dioxide", "Nước", "Năng lượng (ATP)"] };
// Bài 28: đường đi của không khí qua các cơ quan của hệ hô hấp ở người khi hít vào
const DUONG_KHI = ["Khoang mũi", "Hầu", "Khí quản", "Phế quản", "Phổi"];

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code. */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const CHECKS = [
  /* ----- Bài 18 ----- */
  { id: "de1", has: "Cách đánh dấu nào sau đây đúng", right: (q) => {
    const d = q.o.filter((o) => { const m = /^Cực (Bắc|Nam) màu (\S+), ghi chữ ([NS])$/.exec(o); assert.ok(m, "đọc được lựa chọn: " + o); return KI_HIEU[m[1]].mau === m[2] && KI_HIEU[m[1]].chu === m[3]; });
    assert.equal(d.length, 1, "đúng một cách đánh dấu đúng"); return d[0]; } },
  { id: "de1", has: "ba cặp thanh nam châm thẳng", right: (q) => {
    const C = docCap(q.svg), hut = C.filter((c) => TUONG_TAC(...c.gan) === "hút");
    assert.equal(hut.length, 1, "đúng một cặp hút nhau"); coX(q, "cặp " + hut[0].ten);
    assert.deepEqual(q.o.slice().sort(), C.map((c) => "Cặp " + c.ten).concat("Không có cặp nào").sort(), "lựa chọn là các cặp trong hình"); return "Cặp " + hut[0].ten; } },
  { id: "de2", has: "hai đầu được ghi là A và B", right: (q) => {
    const h = docKimDau(q.svg), cuc = TUONG_TAC("Bắc", "Nam") === "hút" ? (h.cucKim === "Bắc" ? "Nam" : "Bắc") : h.cucKim; // đầu gần kim hút cực đó của kim
    coX(q, "đầu " + h.dau + " là cực " + cuc); return "Đầu " + h.dau + " là cực " + cuc; } },
  { id: "de2", has: "Nam châm có thể hút lên nhiều nhất bao nhiêu vật", right: (q) => {
    const ds = [...q.q.matchAll(/(\d+) [^,;.]*? bằng (sắt|thép|đồng|nhựa|nhôm)/g)].map((m) => [+m[1], m[2]]);
    assert.equal(ds.length, 5, "đề kể năm loại vật"); ds.forEach(([, v]) => assert.ok(v in VAT_LIEU_TU, "biết vật liệu " + v));
    const hut = ds.filter(([, v]) => VAT_LIEU_TU[v]); coX(q, hut.map(([k]) => k).join(" + ") + " = " + sum(hut.map(([k]) => k)));
    return sum(hut.map(([k]) => k)); } },
  { id: "own", has: "Có ba thanh nam châm thẳng X, Y, Z", right: (q) => {
    const m = /đầu (\d) của X lại gần đầu (\d) của Y thì chúng (đẩy|hút) nhau; đưa đầu (\d) của X lại gần đầu (\d) của Z thì chúng (đẩy|hút) nhau\. Nếu đưa đầu (\d) của Y lại gần đầu (\d) của Z/.exec(q.q);
    assert.ok(m && m[1] === m[4] && m[2] === m[7] && m[5] === m[8], "đề nói đúng các đầu");
    const cucX = "Bắc", cucY = m[3] === TUONG_TAC("Bắc", "Bắc") ? cucX : "Nam", cucZ = m[6] === TUONG_TAC("Bắc", "Bắc") ? cucX : "Nam"; // đặt đầu của X là cực Bắc
    return "chúng " + TUONG_TAC(cucY, cucZ) + " nhau"; } },
  /* ----- Bài 19–20 ----- */
  { id: "de1", has: "bốn kim nam châm nhỏ ở bốn vị trí", right: (q) => {
    const K = docDuongSuc(q.svg), d = K.filter((k) => k.dung);
    assert.equal(d.length, 1, "đúng một kim vẽ đúng hướng"); coX(q, "vị trí " + d[0].so);
    assert.deepEqual(q.o.slice().sort(), K.map((k) => "Vị trí " + k.so).sort(), "lựa chọn là các vị trí trong hình"); return "Vị trí " + d[0].so; } },
  { id: "de2", has: "nam châm hình chữ U đã bong hết sơn", right: (q) => { const h = docChuU(q.svg); coX(q, "nhánh " + h.bac + " là cực Bắc"); return `Cực Bắc ở nhánh ${h.bac}, cực Nam ở nhánh ${h.nam}`; } },
  { id: "de2", has: "So với nhà Hà, trường học ở hướng nào", right: (q) => { const k = docLaBan(q.svg); coX(q, "vạch " + k); return LA_BAN[k][0]; } },
  { id: "own", has: "Chữ NE chỉ hướng nào", right: (q) => LA_BAN[/Chữ (\w+) chỉ hướng nào/.exec(q.q)[1]][0] },
  { id: "own", has: "Vạch W ứng với số đo bao nhiêu độ", right: (q) => {
    [...q.q.matchAll(/vạch (\w+) ứng với (\d+)°/g)].forEach((m) => assert.equal(LA_BAN[m[1]][1], +m[2], "số đo của vạch " + m[1]));
    const k = /Vạch (\w+) ứng với số đo bao nhiêu độ/.exec(q.q)[1]; coX(q, "= " + LA_BAN[k][1]); return LA_BAN[k][1]; } },
  /* ----- Bài 22–23 ----- */
  { id: "de1", has: "Mũi tên nào chỉ đường đi của khí oxygen", right: (q) => {
    const A = docLa(q.svg), chat = (a) => QUANG_HOP[a.vao ? "vao" : "ra"][a.phia];
    assert.deepEqual(A.map(chat).sort(), Object.values(QUANG_HOP.vao).concat(Object.values(QUANG_HOP.ra)).sort(), "mỗi chất một mũi tên");
    const d = A.filter((a) => chat(a) === "khí oxygen"); coX(q, "Mũi tên " + d[0].ten);
    assert.deepEqual(q.o.slice().sort(), A.map((a) => "Mũi tên " + a.ten).sort(), "lựa chọn là các mũi tên trong hình"); return "Mũi tên " + d[0].ten; } },
  { id: "de1", has: "của một loài cây theo nhiệt độ", right: (q) => {
    const d = docDoThi(q.svg), [dong, he] = so(q, /khoảng (\d+) °C vào mùa đông và khoảng (\d+) °C vào mùa hè/);
    assert.ok(/^Nhiệt độ \(°C\)$/.test(d.tenX) && /^Cường độ quang hợp$/.test(d.tenY), "tên trục");
    const dinh = d.p.reduce((a, b) => (b[1] > a[1] ? b : a)); assert.ok(dinh[0] >= 25 && dinh[0] <= 35, "cây quang hợp mạnh nhất trong khoảng 25 °C đến 35 °C như sách");
    const a = giaTri(d, dong), b = giaTri(d, he); coX(q, `${vn(b)} : ${vn(a)} = ${vn(b / a)}`); return b / a; } },
  { id: "own", has: "khi tăng dần cường độ ánh sáng", right: (q) => {
    const d = docDoThi(q.svg); assert.ok(/^Cường độ ánh sáng$/.test(d.tenX) && /^Cường độ quang hợp$/.test(d.tenY), "tên trục");
    for (let i = 1; i < d.p.length; i++) assert.ok(d.p[i][1] >= d.p[i - 1][1], "quang hợp không giảm khi ánh sáng tăng (trong khoảng của đồ thị)");
    const i = d.p.findIndex((p, k) => d.p.slice(k).every((r) => r[1] === p[1])); assert.ok(i > 0 && i < d.p.length - 1, "đồ thị đi lên rồi nằm ngang");
    coX(q, "Từ " + vn(d.p[i][0]) + " trở đi"); return d.p[i][0]; } },
  { id: "de2", has: "đếm số bọt khí", right: (q) => {
    const bang = Object.fromEntries([...q.q.matchAll(/(\d+) cm: (\d+) bọt/g)].map((m) => [+m[1], +m[2]]));
    const kc = Object.keys(bang).map(Number).sort((a, b) => a - b); kc.slice(1).forEach((k, i) => assert.ok(bang[k] < bang[kc[i]], "đèn càng xa, ánh sáng càng yếu, càng ít bọt khí"));
    const [gan, t, xa] = so(q, /đèn cách cốc (\d+) cm thì trong (\d+) phút, cành rong thải ra nhiều hơn khi đặt đèn cách cốc (\d+) cm/);
    coX(q, `${bang[gan]} − ${bang[xa]} = ${bang[gan] - bang[xa]}`); return (bang[gan] - bang[xa]) * t; } },
  /* ----- Bài 25–26 ----- */
  { id: "de2", has: "Phương trình chữ nào sau đây viết đúng quá trình hô hấp tế bào", right: (q) => {
    const doc = (o) => { const [v, r] = o.split(" → ").map((s) => s.split(" + ").sort()); return { v, r }; };
    const d = q.o.filter((o) => { const e = doc(o); return JSON.stringify(e.v) === JSON.stringify(HO_HAP.vao.slice().sort()) && JSON.stringify(e.r) === JSON.stringify(HO_HAP.ra.slice().sort()); });
    assert.equal(d.length, 1, "đúng một phương trình đúng"); return d[0]; } },
  { id: "de2", has: "Một kho chứa 5 tấn hạt ngô", right: (q) => {
    const [tan] = so(q, /chứa (\d+) tấn/), [mg] = so(q, /1 kg hạt ngô trong kho thải ra (\d+) mg/), [gio] = so(q, /\((\d+) giờ\)/);
    coX(q, `${vn(tan * 1000)} · ${mg} · ${gio} = ${vn(tan * 1000 * mg * gio)} (mg)`); return (tan * 1000 * mg * gio) / 1000; } },
  /* ----- Bài 28 ----- */
  { id: "de1", has: "đường đi của không khí trong cơ thể người", right: (q) => {
    const c = docChuoi(q.svg), iX = c.indexOf("X"), iY = c.indexOf("Y");
    assert.equal(c.length, DUONG_KHI.length, "sơ đồ đủ các chặng");
    c.forEach((t, i) => { if (i !== iX && i !== iY) assert.equal(t.toLowerCase(), DUONG_KHI[i].toLowerCase(), "chặng " + (i + 1) + " của đường dẫn khí"); });
    return DUONG_KHI[iX].toLowerCase() + " và " + DUONG_KHI[iY].toLowerCase(); } },
  /* ----- Bài 29–31 ----- */
  { id: "de1", has: "khối lượng nước bằng khoảng 70%", right: (q) => {
    const [kg] = so(q, /nặng (\d+) kg/), [pt] = so(q, /khoảng (\d+)% khối lượng/); coX(q, `${kg} · ${pt} : 100 = ${vn((kg * pt) / 100)}`); return (kg * pt) / 100; } },
  { id: "de1", has: "40 mL nước cho mỗi kilôgam cân nặng", right: (q) => {
    const [ml] = so(q, /khoảng (\d+) mL nước cho mỗi kilôgam/), [kg] = so(q, /nặng (\d+) kg/), [da] = so(q, /đã uống (\d+) mL/);
    coX(q, `${kg} · ${ml} = ${vn(kg * ml)}`, `${vn(kg * ml)} − ${da} = ${vn(kg * ml - da)}`); return kg * ml - da; } },
  { id: "own", has: "thải ra khoảng 1 100 mL nước qua nước tiểu", right: (q) => {
    const [tieu] = so(q, /khoảng ([\d ]+) mL nước qua nước tiểu/), [mh] = so(q, /khoảng ([\d ]+) mL nước qua mồ hôi/), [an] = so(q, /cung cấp cho Hà khoảng ([\d ]+) mL/);
    coX(q, `${vn(tieu)} + ${vn(mh)} = ${vn(tieu + mh)}`, `${vn(tieu + mh)} − ${vn(an)} = ${vn(tieu + mh - an)}`); return tieu + mh - an; } },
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
// bộ đọc hình bắt được hình vẽ sai: kim vẽ ngược, cặp nam châm đổi cực, mũi tên la bàn lệch vạch, điểm đồ thị lệch nút lưới, mũi tên lá đổi chiều
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, svg) => Object.assign({}, q, { svg });
  const ds = cau("bốn kim nam châm nhỏ ở bốn vị trí");
  const dao = ds.svg.replace(/<polygon points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+) ([\d.]+),([\d.]+)" fill="ink" stroke="ink" stroke-width="1"\/><polygon points="([\d.]+),([\d.]+) /g,
    (m0, a, b, c, d, e, f, g, h) => `<polygon points="${g},${h} ${c},${d} ${e},${f}" fill="ink" stroke="ink" stroke-width="1"/><polygon points="${a},${b} `);
  assert.throws(() => tim("bốn kim nam châm nhỏ ở bốn vị trí").right(sua(ds, dao)), /đúng một kim/);
  const cap = cau("ba cặp thanh nam châm thẳng"), lech = cap.svg.replace(/(<rect x="190" y="80"[^>]*\/><rect[^>]*\/><text[^>]*>)N(<)/, "$1S$2").replace(/(<rect x="190" y="80"[^>]*\/><rect[^>]*\/><text[^>]*>S<\/text><text[^>]*>)S(<)/, "$1N$2");
  assert.notEqual(lech, cap.svg); assert.throws(() => tim("ba cặp thanh nam châm thẳng").right(sua(cap, lech)), /đúng một cặp/);
  const lb = cau("So với nhà Hà, trường học ở hướng nào"), xoay = lb.svg.replace(/<polygon points="([\d.]+),([\d.]+) [^"]*" fill="acc"/, (m0, x, y) => m0.replace(x + "," + y, (+x + 6) + "," + (+y + 6)));
  assert.notEqual(xoay, lb.svg); assert.throws(() => docLaBan(xoay), /mũi tên/);
  const dt = cau("của một loài cây theo nhiệt độ"); assert.throws(() => docDoThi(dt.svg.replace(/(<polyline points="[\d.]+,[\d.]+ )([\d.]+),/, (m0, a, x) => a + (+x + 7) + ",")), /nút lưới/);
  const la = cau("Mũi tên nào chỉ đường đi của khí oxygen"), nguoc = la.svg.replace(/<line x1="212" y1="84" x2="([\d.]+)" y2="([\d.]+)"/, '<line x1="238" y1="20" x2="$1" y2="$2"');
  assert.notEqual(nguoc, la.svg); assert.throws(() => tim("Mũi tên nào chỉ đường đi của khí oxygen").right(sua(la, nguoc)), /đầu nhọn|mỗi chất|một đầu trong lá/);
  assert.throws(() => chuHinh(dt.svg.replace('font-size="13"', 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 7 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (CO₂, O₂), không viết CO2
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s.replace(/\b(?:North|South)-?(?:East|West)?\b/g, "")), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên nguyên tố, chất và thuật ngữ như sách (oxygen, hydrogen, carbon dioxide, nitrogen…)
    assert.ok(!/(?<![\p{L}])(?:oxi|hiđro|hidro|cacbon|cacbonic|nitơ|clo|canxi|magie|photpho|kali clorua|đi-ô-xít|axit|sucrose|đường glucozơ|glucozơ)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, thuỷ, tuỳ, hoà, khoẻ…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa|xòe)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s.replace(/\b(?:19|20)\d\d\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh)(?![\p{L}])/u.test(s), at + ": đơn vị hành chính cũ: " + s);
  });
});

/* ---------- mức độ, ma trận, phần ---------- */
// tên bài như mục lục (README của cuốn ở OnUp-Book); chủ đề = tên một bài, hoặc tên các bài kề nhau cùng chương nối bằng “. ”
// (Bài 30–31 cùng tên trừ phần cuối nên ghi gọn “… ở thực vật và động vật”); bài thực hành 24, 27, 32 không có chủ đề riêng
const TEN_BAI = { 18: "Nam châm", 19: "Từ trường", 20: "Chế tạo nam châm điện đơn giản", 21: "Khái quát về trao đổi chất và chuyển hoá năng lượng",
  22: "Quang hợp ở thực vật", 23: "Một số yếu tố ảnh hưởng đến quang hợp", 24: "Thực hành: Chứng minh quang hợp ở cây xanh", 25: "Hô hấp tế bào",
  26: "Một số yếu tố ảnh hưởng đến hô hấp tế bào", 27: "Thực hành: Hô hấp ở thực vật", 28: "Trao đổi khí ở sinh vật",
  29: "Vai trò của nước và chất dinh dưỡng đối với sinh vật", 30: "Trao đổi nước và chất dinh dưỡng ở thực vật", 31: "Trao đổi nước và chất dinh dưỡng ở động vật",
  32: "Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước" };
const CHUONG = { 6: "Chương VI. Từ", 7: "Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật" };
const CHU_DE = [["Nam châm", [18], 6], ["Từ trường. Chế tạo nam châm điện đơn giản", [19, 20], 6], ["Khái quát về trao đổi chất và chuyển hoá năng lượng", [21], 7],
  ["Quang hợp ở thực vật. Một số yếu tố ảnh hưởng đến quang hợp", [22, 23], 7], ["Hô hấp tế bào. Một số yếu tố ảnh hưởng đến hô hấp tế bào", [25, 26], 7],
  ["Trao đổi khí ở sinh vật", [28], 7], ["Vai trò của nước và chất dinh dưỡng đối với sinh vật", [29], 7], ["Trao đổi nước và chất dinh dưỡng ở thực vật và động vật", [30, 31], 7]];
CHU_DE.forEach(([t, bai]) => assert.ok(t === bai.map((k) => TEN_BAI[k]).join(". ") || (bai.join() === "30,31" && t === TEN_BAI[30] + " và động vật" && TEN_BAI[31] === TEN_BAI[30].replace("thực vật", "động vật")), "chủ đề theo tên bài: " + t));
assert.deepEqual(CHU_DE.flatMap((c) => c[1]), [18, 19, 20, 21, 22, 23, 25, 26, 28, 29, 30, 31], "đủ các bài lí thuyết 18–31, theo thứ tự, không có bài thực hành");
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-7/khoa-hoc-tu-nhien-7/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8"); Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t));
  Object.values(CHUONG).forEach((c) => assert.ok(md.includes("**" + c.replace(". ", ". ") + "**") || md.includes(c), "tên chương như mục lục: " + c)); }
CHU_DE.forEach(([t]) => assert.ok(("chu-de:7:khtn:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
const M = pool.pool.matrix, cells = Object.values(M);
assert.ok(cells.every(Array.isArray), "ma trận ghi theo [Biết, Hiểu, Vận dụng]");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), pool.n, "tổng ma trận bằng n");
assert.deepEqual(Object.keys(M), CHU_DE.map((c) => c[0]), "chủ đề theo thứ tự bài của sách");
// hai đề cố định chia đúng ma trận (ô nào cũng có gấp đôi số câu ô đó rút); câu riêng chỉ ở ô có rút, theo thứ tự chủ đề
[S.de1, S.de2].forEach((id) => {
  assert.deepEqual([...new Set(cauCua(id).map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, đúng thứ tự");
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => cauCua(id).filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
});
assert.deepEqual([...new Set(mine.map((q) => q.topic))], Object.keys(M), "câu riêng có ở mọi chủ đề, theo thứ tự chủ đề");
mine.forEach((q) => assert.ok(M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + q.q.slice(0, 50)));
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 7 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
const soCau = CHU_DE.map(([t]) => [t, new Set(BANKS.filter((b) => b.file === "7-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// số câu mỗi chương đúng như lời dặn của đề; lớp 7 không có đề chung của Sở
const PHAN = [["Chương VI", 18, 20], ["Chương VII", 21, 31]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, bai]) => bai[0] >= a && bai[0] <= b).map(([t]) => sum(M[t])))]);
[S.de1, S.de2].forEach((id) => theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(Bài ${a}–${b}: [^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu")));
assert.ok(bank(S.own).note.includes("mỗi lần rút " + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu mỗi chương");
assert.ok(bank(S.own).note.includes(theoPhan.map(([ten, a, b]) => `${ten} (Bài ${a}–${b})`).join(", ")), "lời dặn của đề ngẫu nhiên ghi phạm vi từng chương");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 7)"));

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

/* ---------- đề bài không trùng câu nào khác trong data/banks/7-khtn.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "7-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/khtn7-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung mọi câu
   của một chủ đề, đề ngẫu nhiên rút chung câu của các chủ đề khác; lời dặn (note) hiện ở màn mở đề nên cũng là “câu kia”. Đáp án là số
   nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); số thập phân, số đo góc tìm ở vị trí kết quả;
   đáp án bằng chữ có ở câu kia (cả lựa chọn sai, chữ trong hình) thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi
   ở DA_XEM. ---------- */
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + esc(a) + (/°$/.test(a) ? "(?!\\d)" : SAU), "u").test(s);
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id.replace("khtn7-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, "own#" + (i + 1)));
const LOI_DAN = [...new Set([S.de1, S.de2, S.own].map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them = (a) => { a = String(a);
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m && !/°$/.test(a)) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:°|\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(q.unit === "°" ? q.ans + "°" : vn(q.ans)); else if (q.type === "mc") them(q.o[0]);
    qs.concat(notes || []).forEach((p) => {
      if (p === q) return;
      const C = p.note ? [p.q] : chuCau(p), T = C.map((s) => s.toLowerCase()), at = `${name(p)} lộ đáp án ${name(q)}: `;
      so_.filter((x) => x >= 10 && C.flatMap(soKQ).includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo.push(at + a));
      cum.filter((s) => { const re = new RegExp("(?<![\\p{L}\\p{N}])" + esc(s.toLowerCase()) + "(?![\\p{L}\\p{N}])", "u"); return T.some((t) => re.test(t)); }).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const { lo: loDA, chuLo } = doLo(kho, tenCau, LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + chuLo.join("\n"));
const DA_XEM = [
];
// chuỗi 3 từ chung của bài (cho tests/soat-nhap.js: không tính khi dò lộ đáp án dài hơn 3 từ); không đáp án nào chỉ là một trong các chuỗi này
const CUM_CHUNG = ["chất hữu cơ", "trao đổi chất", "từ môi trường", "ra môi trường", "trong cơ thể", "khí carbon dioxide", "thanh nam châm", "kim nam châm", "nam châm điện",
  "là cực nam", "là cực bắc", "có dòng điện", "dòng điện chạy", "điện chạy qua", "từ trường của", "của nam châm", "chất dinh dưỡng", "năng lượng cho", "tạo ra ít", "cơ thể lợn"];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 240”, đáp án bằng chữ; số đứng trước phép tính không phải đáp án
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Ở châu chấu, khí oxygen");
  const thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*? lộ đáp án [^:]*: /, "")); };
  assert.deepEqual(thuLo([tim("Một kho chứa 5 tấn hạt ngô"), gia(khac, "Ví dụ tổng = 240 g.")]), [240]);
  assert.deepEqual(thuLo([tim("Bạn Bình nặng 45 kg"), gia(khac, "Khối lượng là 31,5 kg.")]), ["31,5"]);
  assert.deepEqual(thuLo([tim("Trong tế bào lá cây, quá trình quang hợp"), gia(khac, "Lá có lục lạp.")]), ["Lục lạp"]);
  assert.deepEqual(thuLo([tim("Một kho chứa 5 tấn hạt ngô"), gia(khac, "Ví dụ 240 · 2 = 480.")]), []); }

/* ---------- không lặp kho cuối kì I cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của kho KHTN 7 cuối kì I;
   đáp án (lựa chọn đúng) không trùng đáp án câu nào của kho đó. Chuỗi tính trên chữ đã bỏ dấu (khongDau, bỏ cụm chung TU_CHUNG). ---------- */
// (định nghĩa khongDau, chuoi ở phần so sách bên dưới; gọi sau khi định nghĩa)
const soCK1 = () => {
  const ck1De = ck1.map((q) => " " + khongDau(q.q) + " "), ck1DA = new Set(ck1.filter((q) => q.type === "mc").map((q) => khongDau(q.o[0])));
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => ck1De.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 7 cuối kì I");
  kho.filter((q) => q.type === "mc").forEach((q) => assert.ok(!ck1DA.has(khongDau(q.o[0])), "đáp án trùng đáp án của kho cuối kì I: " + q.o[0]));
};

/* ---------- không gần trùng câu của kho KHTN 6 và kho KHTN 7 cuối kì I (lời giao việc; Rút ra N25, như tests/toan7-gk2.js): đề bài cùng
   lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Cặp từ
   tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "khí carbon dioxide", "khí oxygen", "chất hữu cơ", "thanh nam châm", "kim nam châm"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauFile = (file) => BANKS.filter((b) => b.file === file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauFile("6-khtn.js").concat(ck1), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 6, kho KHTN 7 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 6 hay kho KHTN 7 cuối kì I");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chủ đề, cách hỏi chung, phương trình chữ của hô hấp như sách) thay bằng dấu ngăn, tên riêng nhiều chữ (GOP) gộp thành một
   từ trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Số liệu: số riêng của một câu (số thập phân, số lớn hơn 40, trừ 100, 1 000, 60,
   90, 180, 360 và số có ở từ 5% số trang) không có từ ba số cùng ở một trang của KHTN 7 (DO_SACH=1 in các trang có từ hai số chung). */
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
const TU_CHUNG = [...Object.values(TEN_BAI), ...CHU_DE.map((c) => c[0]), "mỗi ý sau đúng hay sai", "nào sau đây", "Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP)",
  "Nước + Carbon dioxide → Glucose + Oxygen", "cực Bắc địa từ", "cực Bắc địa lí", "trao đổi chất và chuyển hoá năng lượng", "trao đổi nước và chất dinh dưỡng"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
// tên riêng nhiều chữ gộp thành một từ (sau khi bỏ cụm chung)
const GOP = ["Viện Dinh dưỡng Quốc gia", "Bắc Cực", "Bắc bán cầu", "Nam bán cầu"];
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
  const soRieng = (q) => [...new Set((chuCau(q).join(" ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) || (+x > 40 && ![100, 1000, 60, 90, 180, 360].includes(+x))) && (dfSo[x] || 0) < 0.05 * trang.length))];
  const soChung = kho.flatMap((q) => { const s = soRieng(q); return trang.map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 2).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s.length} số)`); });
  if (process.env.DO_SACH) console.log("Trang sách có từ hai số liệu chung với một câu (xem tay):\n" + soChung.join("\n"));
  const SO_XEM = [
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho KHTN 7 cuối kì I và câu riêng của
   các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn7-gk2-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; câu chấm tự động mỗi chủ đề: " + soCau.map(([, k]) => k).join(", ") + "; đáp án đúng dài nhất + ngắn nhất ở " + daiNgan.join(", ") + " câu nhiều lựa chọn.");
console.log("MATH OK");
