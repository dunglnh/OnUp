// Kiểm tra ngân hàng KHTN 8 giữa kì II của Phiên N8-gk2-khtn (data/banks/8-khtn.js: hai đề cố định khtn8-gk2-de1, khtn8-gk2-de2 và các
// câu riêng của đề ngẫu nhiên khtn8-gk2-ngau-nhien; Khoa học tự nhiên 8, Bài 20–35), theo mẫu tests/khtn8-ck1.js, tests/khtn7-gk2.js.
// Số đề, số câu lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 8; số câu mỗi chương so với lời dặn (note) của đề.
// Câu có phép tính hoặc có hình được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id) và tính lại bằng code
// (so với ans, o[0] hoặc a) theo các bảng ghi trong script: hai vật nhiễm điện cùng dấu đẩy nhau, khác dấu hút nhau (TUONG_TAC), vật nhận
// thêm electron nhiễm điện âm (NHIEM_DIEN, QUY_UOC), chiều dòng điện từ cực dương qua mạch ngoài về cực âm, tác dụng của dòng điện
// (TAC_DUNG), đổi đơn vị cường độ dòng điện, hiệu điện thế (DON_VI), chất dẫn nhiệt tốt, chất nở vì nhiệt nhiều hơn (DAN_NHIET, THE,
// NO_NHIEU), cách truyền nhiệt (CACH_TRUYEN), năng lượng đo bằng joulemeter, độ nở, hệ cơ quan (HE_CO_QUAN), đường đi của thức ăn, enzyme, nhóm máu, vòng tuần hoàn nhỏ,
// trao đổi khí, đường đi của nước tiểu (ONG_TIEU_HOA, ENZYME, NHOM_MAU, VONG_NHO, TRAO_DOI_KHI, NUOC_TIEU), mạch đập, huyết áp, nhu cầu
// năng lượng. Hình đọc lại: quả cầu treo nhiễm điện (hai sợi chỉ lệch vào nhau là hút, lệch ra là đẩy), sơ đồ mạch điện (nguồn, công tắc,
// bóng đèn, ampe kế, vôn kế nối bằng dây; đèn sáng khi có mạch kín qua đèn; ampe kế mắc nối tiếp, vôn kế mắc song song với đèn, chốt dương
// về phía cực dương của nguồn), mặt đồng hồ đo (vạch chia đều, kim chỉ đúng một vạch), sơ đồ khung chữ nối bằng mũi tên; chữ trong hình cỡ
// từ 13, nằm trong khung, không đè nhau; bộ đọc hình tự thử với hình cố ý vẽ sai. Câu trả lời bằng số và câu có hình nào cũng phải có kiểm
// tra ở đây.
// Rồi: chữ như sách in năm 2026 (dấu thanh kiểu cũ “hoá”, “tuỵ”, “thuỷ”; số ngăn hàng nghìn, dấu phẩy thập phân; công thức có chữ số dưới
// dòng; không đơn vị hành chính cũ, không định luật Ohm, công thức sách không dạy); mức độ và ma trận (8 chủ đề theo tên bài trong mục lục
// của sách: Bài 20–21, 22–23, 30–31, 34–35 gộp, Chương VI một chủ đề gồm ba bài lí thuyết; bài thực hành 25, 27 không có chủ đề riêng); hai
// đề cố định đúng ma trận, câu riêng chỉ ở ô có rút, chủ đề nào cũng có ít nhất 10 câu chấm tự động cho đề “Ôn chủ đề”; dạng câu theo khung
// Công văn 7991 (mỗi phần ít nhất 4 câu đúng/sai 4 ý, không lặp kiểu Đ/S; ít nhất 3 câu trả lời bằng số); đáp án đúng không dài hơn hẳn
// lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và không dưới một phần sáu) số câu nhiều lựa chọn của mỗi
// phần, không lặp chữ của nhãn chủ đề; rút thử nhiều lần; đề bài không trùng câu nào trong data/banks/8-khtn.js, không chung chuỗi 6 từ
// với đề bài câu nào của kho KHTN 8 cuối kì I, đáp án không trùng đáp án câu của kho đó, không gần trùng câu của data/banks/7-khtn.js,
// data/banks/9-khtn.js và kho cuối kì I; dò lộ đáp án giữa mọi cặp câu của kho và lời dặn; nếu có ../OnUp-Book, so mọi trường chữ, cả chữ
// trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng), so số liệu của từng câu với từng trang KHTN 8, và so với
// câu của mọi kho khác, cả kho KHTN 8 cuối kì I (không chuỗi 8 từ nào trùng). DA_XEM ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay.
// Mô tả script: tests/README.md, mục 3, “Lớp 8”.
// Chạy: node tests/khtn8-gk2.js → in MATH OK. DO_LO=1 in đáp án bằng chữ có ở câu khác; DO_SACH=1 in chuỗi 6 từ trùng sách và các trang
// có số liệu chung; DO_KHO=1 in chuỗi 6 từ trùng kho khác, câu gần trùng kho KHTN 7, KHTN 9, kho cuối kì I (để người làm xem).

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const pool = BANKS.find((b) => b.pool && /^khtn8-gk2-/.test(b.id));
assert.ok(pool, "thiếu đề ngẫu nhiên khtn8-gk2");
assert.equal(pool.pool.from.length, 2, "đề ngẫu nhiên lấy câu của hai đề cố định");
const S = { de1: pool.pool.from[0], de2: pool.pool.from[1], own: pool.id };
assert.deepEqual(BANKS.filter((b) => /^khtn8-gk2-/.test(b.id)).map((b) => b.id).sort(), Object.values(S).sort(), "kho gồm hai đề cố định và đề ngẫu nhiên");
const kho = pool.questions, mine = kho.filter((q) => q.src === S.own), cauCua = (id) => kho.filter((q) => q.src === id);
[S.de1, S.de2].forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
assert.equal(kho.length, mine.length + bank(S.de1).n + bank(S.de2).n, "kho = câu riêng + câu của hai đề cố định");
const sum = (a) => a.reduce((s, v) => s + v, 0);
const ck1 = BANKS.filter((b) => /^khtn8-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
assert.ok(ck1.length > 0, "có kho KHTN 8 cuối kì I để so");
// ba mã gắn vào kì thi giữa kì II của khối 8; phạm vi KHTN của kì thi là Bài 20–35
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l8");
  assert.ok(gk2 && gk2.grades.includes(8), "có kì thi gk2-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l8 gắn " + id));
  assert.ok(/KHTN: Bài 20–35 /.test(gk2.scope), "phạm vi KHTN của gk2-l8: Bài 20–35"); }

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
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const huong = (a, b) => { const L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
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
// mũi tên: đầu tam giác (điểm đầu tiên là đỉnh) nối với một đoạn thẳng cùng màu có một đầu ở giữa đáy tam giác, thẳng hàng với đỉnh
const muiTen = (svg, mau = "ink") => tags(svg, "polygon").filter((p) => p.fill === mau && pts(p.points).length === 3).map((p) => {
  const [dinh, b1, b2] = pts(p.points), day = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
  const l = tags(svg, "line").filter((l) => l.stroke === mau).find((l) => dist([+l.x2, +l.y2], day) < 0.3);
  assert.ok(l, "mũi tên không có thân: " + p.points);
  const goc = [+l.x1, +l.y1], u = huong(goc, dinh);
  assert.ok(Math.abs(cheo(u, [day[0] - goc[0], day[1] - goc[1]])) < 0.3, "đầu mũi tên lệch khỏi thân");
  return { goc, dinh, u };
});

/* Quả cầu treo: thanh treo là đoạn ngang tô ink dày 3; mỗi sợi chỉ là đoạn muted đi từ điểm treo (trên thanh) xuống tâm một quả cầu
   (circle r = 13, chữ tên ở giữa). Hai sợi chỉ trên cùng một thanh là một cặp: khoảng cách hai tâm quả cầu nhỏ hơn khoảng cách hai điểm
   treo là hai quả hút nhau, lớn hơn là đẩy nhau. Trả về [{ ten: [tên, tên], kieu }]. */
const docQuaCau = (svg) => {
  const T = texts(svg), cau = tags(svg, "circle").filter((c) => num(c, "r") === 13), thanh = tags(svg, "line").filter((l) => l["stroke-width"] === "3" && l.y1 === l.y2);
  const chi = tags(svg, "line").filter((l) => l.stroke === "muted").map((l) => { const a = [num(l, "x1"), num(l, "y1")], b = [num(l, "x2"), num(l, "y2")]; return a[1] < b[1] ? [a, b] : [b, a]; });
  assert.equal(chi.length, 2 * thanh.length, "mỗi thanh treo hai sợi chỉ");
  return thanh.map((t) => {
    const ds = chi.filter(([tr]) => close(tr[1], num(t, "y1"), 0.01) && tr[0] > Math.min(num(t, "x1"), num(t, "x2")) && tr[0] < Math.max(num(t, "x1"), num(t, "x2"))).sort((a, b) => a[0][0] - b[0][0]);
    assert.equal(ds.length, 2, "mỗi thanh có đúng hai sợi chỉ");
    const ten = ds.map(([, tam]) => { const c = cau.find((c) => dist([num(c, "cx"), num(c, "cy")], tam) < 0.01); assert.ok(c, "sợi chỉ phải kết thúc ở tâm một quả cầu");
      const ch = T.filter((x) => dist(tamChu(x), tam) < 8); assert.equal(ch.length, 1, "mỗi quả cầu ghi một chữ"); return ch[0].t; });
    const d0 = Math.abs(ds[1][0][0] - ds[0][0][0]), d1 = Math.abs(ds[1][1][0] - ds[0][1][0]);
    assert.ok(d1 > 26 + 2, "hai quả cầu không chạm nhau"); assert.ok(Math.abs(d1 - d0) > 8, "hai sợi chỉ phải lệch rõ vào trong hay ra ngoài");
    return { ten, kieu: d1 < d0 ? "hút" : "đẩy" };
  });
};

/* Sơ đồ mạch điện (kí hiệu như Bảng 22.1 của sách): dây nối là đoạn ink dày 2, nối nhau ở đầu mút trùng toạ độ; nguồn điện là hai bản
   song song cách nhau 8: bản dài, mảnh (dày 2.5) là cực dương, bản ngắn, dày (dày 5) là cực âm, dây chạm giữa mỗi bản; bóng đèn là
   circle r = 11 có hai nét chéo; ampe kế, vôn kế là circle r = 13 ghi chữ A hay V, dấu “+”, “−” ghi ngay cạnh chốt; công tắc là hai chấm
   (circle r = 3), cần gạt là một dây đi từ một chấm, đóng khi đầu kia ở tâm chấm kia, nhãn K, K₁, K₂ ghi gần công tắc. Dây chạm linh kiện
   ở đúng hai điểm. Trả về mô hình để thử: đèn sáng (có mạch kín qua đèn và nguồn), dòng điện qua ampe kế, vôn kế nối vào hai đầu đèn,
   chốt dương về phía cực dương của nguồn, chiều dòng điện trên từng dây (từ cực dương qua mạch ngoài về cực âm). */
const docMach = (svg) => {
  const L = tags(svg, "line"), C = tags(svg, "circle"), T = texts(svg), k = (p) => p.map((v) => Math.round(v * 10) / 10).join(",");
  const P = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];
  const day = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2").map(P);
  const banD = L.filter((l) => l["stroke-width"] === "2.5").map(P), banA = L.filter((l) => l["stroke-width"] === "5").map(P);
  assert.ok(banD.length === 1 && banA.length === 1, "một nguồn điện: một bản dài (cực dương), một bản ngắn (cực âm)");
  const giua = (b) => [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2];
  assert.ok(close(dist(giua(banD[0]), giua(banA[0])), 8, 0.01), "hai bản cực cách nhau 8");
  assert.ok(dist(...banD[0]) > dist(...banA[0]) + 8, "bản cực dương dài hơn hẳn bản cực âm");
  const dauDay = day.flat();
  const chamVao = (tam, r) => dauDay.filter((p) => close(dist(p, tam), r, 0.05));
  const lk = [{ loai: "nguồn", dau: [giua(banD[0]), giua(banA[0])] }];
  lk[0].dau.forEach((p) => assert.equal(dauDay.filter((q) => dist(p, q) < 0.05).length, 1, "mỗi bản cực có đúng một dây chạm vào giữa"));
  C.filter((c) => num(c, "r") === 11).forEach((c) => { const tam = [num(c, "cx"), num(c, "cy")], d = chamVao(tam, 11); assert.equal(d.length, 2, "bóng đèn có hai đầu nối"); lk.push({ loai: "đèn", tam, dau: d }); });
  C.filter((c) => num(c, "r") === 13).forEach((c) => {
    const tam = [num(c, "cx"), num(c, "cy")], chu = T.filter((t) => dist(tamChu(t), tam) < 8).map((t) => t.t), d = chamVao(tam, 13);
    assert.ok(chu.length === 1 && ["A", "V"].includes(chu[0]), "đồng hồ đo ghi chữ A hay V"); assert.equal(d.length, 2, "đồng hồ đo có hai chốt");
    const dau = (p) => { const g = T.filter((t) => ["+", "−"].includes(t.t)).sort((a, b) => dist(tamChu(a), p) - dist(tamChu(b), p))[0]; assert.ok(dist(tamChu(g), p) < 20, "dấu của chốt ghi sát chốt"); return g.t; };
    const ds = d.map(dau); assert.deepEqual(ds.slice().sort(), ["+", "−"], "một chốt +, một chốt −");
    lk.push({ loai: chu[0] === "A" ? "ampe kế" : "vôn kế", tam, dau: ds[0] === "+" ? d : [d[1], d[0]] });
  });
  // công tắc: hai chấm gần nhau; tên là chữ K… gần trung điểm nhất
  const cham = C.filter((c) => num(c, "r") === 3).map((c) => [num(c, "cx"), num(c, "cy")]), ct = [];
  cham.forEach((a, i) => cham.slice(i + 1).forEach((b) => { if (dist(a, b) < 40) ct.push([a, b]); }));
  assert.equal(ct.length * 2, cham.length, "các chấm của công tắc đi thành từng cặp");
  const K = ct.map(([a, b]) => { const g = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ten = T.filter((t) => /^K/.test(t.t)).sort((x, y) => dist(tamChu(x), g) - dist(tamChu(y), g))[0];
    assert.ok(ten && dist(tamChu(ten), g) < 30, "công tắc có nhãn K"); const can = day.filter((d) => d.some((p) => dist(p, a) < 0.05) || d.some((p) => dist(p, b) < 0.05));
    return { ten: ten.t, a, b, dong: day.some((d) => (dist(d[0], a) < 0.05 && dist(d[1], b) < 0.05) || (dist(d[0], b) < 0.05 && dist(d[1], a) < 0.05)), can }; });
  // mạch với vài công tắc đổi trạng thái: dây = dây vẽ, bỏ cần gạt của công tắc mở ra, thêm dây nối hai chấm của công tắc đóng lại
  const day2 = (doi = {}) => day.filter((d) => !K.some((s) => (doi[s.ten] === false) && s.dong && d.some((p) => dist(p, s.a) < 0.05) && d.some((p) => dist(p, s.b) < 0.05)))
    .concat(K.filter((s) => doi[s.ten] === true && !s.dong).map((s) => [s.a, s.b]));
  const uf = (ds, lkDan) => { const cha = {}, f = (x) => (cha[x] === undefined || cha[x] === x ? (cha[x] = x) : (cha[x] = f(cha[x]))), u = (a, b) => { cha[f(a)] = f(b); };
    ds.forEach(([a, b]) => u(k(a), k(b))); lkDan.forEach((c) => u(k(c.dau[0]), k(c.dau[1]))); return (p) => f(k(p)); };
  const nguon = lk[0], dan = (bo, doi) => uf(day2(doi), lk.filter((c) => ["đèn", "ampe kế"].includes(c.loai) && !bo.includes(c)));
  // có dòng điện qua linh kiện c (đèn, ampe kế): bỏ c và nguồn đi thì hai đầu của c nối với hai cực khác nhau của nguồn
  const quaLk = (c, doi) => { const f = dan([c], doi), d = f(nguon.dau[0]), a = f(nguon.dau[1]);
    return d !== a && ((f(c.dau[0]) === d && f(c.dau[1]) === a) || (f(c.dau[0]) === a && f(c.dau[1]) === d)); };
  const den = lk.filter((c) => c.loai === "đèn"), ampe = lk.filter((c) => c.loai === "ampe kế"), von = lk.filter((c) => c.loai === "vôn kế");
  // chiều dòng điện trên từng dây: đi từ cực dương, qua dây và linh kiện (trừ nguồn, vôn kế), tới cực âm; mạch chỉ có một vòng
  const chieu = () => {
    const ke = {}, them = (a, b, x) => { (ke[k(a)] = ke[k(a)] || []).push({ toi: b, x }); (ke[k(b)] = ke[k(b)] || []).push({ toi: a, x }); };
    day.forEach((d, i) => them(d[0], d[1], i)); lk.filter((c) => ["đèn", "ampe kế"].includes(c.loai)).forEach((c) => them(c.dau[0], c.dau[1], -1));
    const di = [], da = new Set(); let p = nguon.dau[0];
    while (k(p) !== k(nguon.dau[1])) { da.add(k(p)); const tiep = (ke[k(p)] || []).filter((e) => !da.has(k(e.toi))); assert.equal(tiep.length, 1, "mạch một vòng, không rẽ nhánh"); if (tiep[0].x >= 0) di.push({ d: day[tiep[0].x], tu: p, toi: tiep[0].toi }); p = tiep[0].toi; }
    return di;
  };
  return { lk, K, den, ampe, von, nguon, sang: (i = 0, doi) => quaLk(den[i], doi), quaAmpe: (i = 0, doi) => quaLk(ampe[i], doi),
    // vôn kế nối (chỉ qua dây) vào hai đầu đèn; chốt dương của nó cùng phía cực dương của nguồn
    vonHaiDauDen: (i = 0, j = 0) => { const f = uf(day, []); const v = von[j].dau.map(f).sort(), d = den[i].dau.map(f).sort(); return v[0] === d[0] && v[1] === d[1]; },
    vonDuongVeDuong: (i = 0, j = 0) => { const f = dan([den[i]]); return f(von[j].dau[0]) === f(nguon.dau[0]); },
    ampeDuongVeDuong: (i = 0) => { const f = dan([ampe[i]]); return f(ampe[i].dau[0]) === f(nguon.dau[0]); }, chieu };
};
// mũi tên tô acc đặt dọc một đoạn dây (song song, cách dây dưới 20) có đúng chiều dòng điện không; trả về tên (chữ gần nhất) các mũi tên đúng
const muiTenDung = (svg) => { const m = docMach(svg), di = m.chieu(), T = texts(svg);
  return muiTen(svg, "acc").map((a) => {
    const giua = [(a.goc[0] + a.dinh[0]) / 2, (a.goc[1] + a.dinh[1]) / 2];
    const doan = di.map((e) => { const u = huong(e.tu, e.toi), v = [giua[0] - e.tu[0], giua[1] - e.tu[1]], t = v[0] * u[0] + v[1] * u[1], L = dist(e.tu, e.toi);
      return { e, u, kc: t > 0 && t < L ? Math.abs(cheo(u, v)) : 1e9 }; }).filter((o) => o.kc < 20 && Math.abs(cheo(o.u, a.u)) < 0.01);
    assert.equal(doan.length, 1, "mỗi mũi tên nằm cạnh đúng một đoạn dây, song song với dây");
    const ten = T.filter((t) => /^\d$/.test(t.t)).sort((x, y) => dist(tamChu(x), giua) - dist(tamChu(y), giua))[0];
    assert.ok(dist(tamChu(ten), giua) < 24, "mỗi mũi tên có số ghi bên cạnh");
    return { ten: ten.t, dung: doan[0].u[0] * a.u[0] + doan[0].u[1] * a.u[1] > 0 };
  }); };

/* Mặt đồng hồ đo (ampe kế, vôn kế có kim): trục quay là circle r = 5 tô ink; kim là đoạn tô bad đi ra từ trục quay; vạch chia là các đoạn
   ink hướng thẳng vào trục quay, vạch dài có số ghi gần đầu trong; đơn vị (A, mA, V) ghi giữa mặt. Vạch cách đều theo góc, số ghi tỉ lệ với
   góc; kim phải chỉ đúng một vạch. Trả về { donVi, gioiHan, doChia, soChi }. */
const docDongHo = (svg) => {
  const tr = tags(svg, "circle").find((c) => num(c, "r") === 5 && c.fill === "ink"); assert.ok(tr, "có trục quay");
  const O = [num(tr, "cx"), num(tr, "cy")], goc = (p) => (Math.atan2(O[1] - p[1], p[0] - O[0]) * 180) / Math.PI;
  const kim = tags(svg, "line").filter((l) => l.stroke === "bad"); assert.equal(kim.length, 1, "một kim");
  const k0 = [num(kim[0], "x1"), num(kim[0], "y1")], k1 = [num(kim[0], "x2"), num(kim[0], "y2")]; assert.ok(dist(k0, O) < 0.01, "kim đi ra từ trục quay");
  const vach = tags(svg, "line").filter((l) => l.stroke === "ink").map((l) => { const a = [num(l, "x1"), num(l, "y1")], b = [num(l, "x2"), num(l, "y2")];
    assert.ok(Math.abs(cheo(huong(O, a), huong(O, b))) < 0.01, "vạch chia hướng vào trục quay"); return { g: goc(b), dai: dist(a, b), r: dist(O, a) }; }).sort((a, b) => b.g - a.g);
  const buoc = (vach[vach.length - 1].g - vach[0].g) / (vach.length - 1); vach.forEach((v, i) => assert.ok(close(v.g, vach[0].g + i * buoc, 0.15), "vạch chia cách đều"));
  const T = texts(svg), so = T.filter((t) => /^\d+(,\d+)?$/.test(t.t)), donVi = T.filter((t) => ["A", "mA", "V", "mV"].includes(t.t)).map((t) => t.t);
  assert.equal(donVi.length, 1, "ghi một đơn vị");
  const lon = vach.filter((v) => v.dai > Math.min(...vach.map((x) => x.dai)) + 3);
  const ghi = so.map((t) => { const v = lon.reduce((a, b) => (Math.abs(goc(tamChu(t)) - a.g) < Math.abs(goc(tamChu(t)) - b.g) ? a : b)); assert.ok(Math.abs(goc(tamChu(t)) - v.g) < 4, "số ghi ngay cạnh vạch dài"); return { gt: val(t.t), i: vach.indexOf(v) }; });
  assert.equal(ghi.length, lon.length, "vạch dài nào cũng có số");
  const doChia = (ghi[1].gt - ghi[0].gt) / (ghi[1].i - ghi[0].i); ghi.forEach((x) => assert.ok(close(x.gt, ghi[0].gt + (x.i - ghi[0].i) * doChia, 1e-9), "số ghi tỉ lệ với vạch"));
  const ik = vach.findIndex((v) => Math.abs(v.g - goc(k1)) < 0.3); assert.ok(ik >= 0, "kim chỉ đúng một vạch");
  return { donVi: donVi[0], gioiHan: Math.max(...ghi.map((x) => x.gt)), doChia: tron(doChia, 9), soChi: tron(ghi[0].gt + (ik - ghi[0].i) * doChia, 9) };
};

/* Sơ đồ khung chữ: mỗi khung là rect bo góc (rx 6) ghi đúng một chữ; mũi tên tô ink đi từ cạnh khung này tới cạnh khung kia (mút thân,
   mũi nhọn nằm trên cạnh khung). Mũi tên có nhãn (chữ đậm một kí tự gần giữa mũi tên) thì ghi kèm. Trả về { khung: [chữ], noi: [[i, j, nhãn]] }. */
const docSoDo = (svg) => {
  const T = texts(svg), R = tags(svg, "rect").filter((r) => r.rx === "6").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height") }));
  const trong = (p, r, e = 0) => p[0] >= r.x - e && p[0] <= r.x + r.w + e && p[1] >= r.y - e && p[1] <= r.y + r.h + e;
  const tren = (p, r) => trong(p, r, 0.6) && !trong(p, { x: r.x + 0.6, y: r.y + 0.6, w: r.w - 1.2, h: r.h - 1.2 });
  const chu = R.map((r) => { const c = T.filter((t) => trong(tamChu(t), r)); assert.equal(c.length, 1, "mỗi khung ghi đúng một chữ"); return c[0].t; });
  const noi = muiTen(svg, "ink").map((m) => {
    const i = R.findIndex((r) => tren(m.goc, r)), j = R.findIndex((r) => tren(m.dinh, r)); assert.ok(i >= 0 && j >= 0 && i !== j, "mũi tên nối hai khung");
    const g = [(m.goc[0] + m.dinh[0]) / 2, (m.goc[1] + m.dinh[1]) / 2], nh = T.filter((t) => !R.some((r) => trong(tamChu(t), r)) && dist(tamChu(t), g) < 20).sort((a, b) => dist(tamChu(a), g) - dist(tamChu(b), g));
    return [i, j, nh.length ? nh[0].t : ""];
  });
  return { khung: chu, noi };
};
// sơ đồ là một chuỗi: khung đầu không có mũi tên đi vào, mỗi khung có nhiều nhất một mũi tên đi ra; trả về chữ các khung theo thứ tự
const docChuoi = (svg) => { const s = docSoDo(svg), vao = new Set(s.noi.map((n) => n[1])), dau = s.khung.map((_, i) => i).filter((i) => !vao.has(i));
  assert.equal(dau.length, 1, "chuỗi có một khung đầu"); const ra = []; let i = dau[0];
  while (i !== undefined) { ra.push(s.khung[i]); const tiep = s.noi.filter((n) => n[0] === i); assert.ok(tiep.length <= 1, "mỗi khung có nhiều nhất một mũi tên đi ra"); i = tiep.length ? tiep[0][1] : undefined; }
  assert.equal(ra.length, s.khung.length, "mũi tên đi qua mọi khung"); return ra; };

/* ---------- bảng của bài (theo sách Khoa học tự nhiên 8 in năm 2026) ---------- */
// Bài 20: hai vật nhiễm điện cùng dấu thì đẩy nhau, khác dấu thì hút nhau; vật nhận thêm electron nhiễm điện âm, mất bớt electron nhiễm
// điện dương; quy ước: thuỷ tinh cọ xát với lụa nhiễm điện dương, nhựa cọ xát với len nhiễm điện âm
const TUONG_TAC = (a, b) => (a === b ? "đẩy" : "hút");
const NHIEM_DIEN = { "nhận thêm": "âm", "mất bớt": "dương" };
const QUY_UOC = { "thuỷ tinh|lụa": "dương", "nhựa|len": "âm" };
// Bài 23: các tác dụng của dòng điện (sách nêu bốn tác dụng) và đồ dùng dựa vào từng tác dụng
const TAC_DUNG = { nhiệt: ["nồi cơm điện", "bàn là", "ấm đun nước bằng điện", "cầu chì"], "phát sáng": ["bóng đèn", "đèn LED"], "hoá học": ["mạ điện"], "sinh lí": ["máy sốc tim"] };
// Bài 24: đơn vị (đổi về A, V)
const DON_VI = { A: 1, mA: 0.001, V: 1, mV: 0.001, kV: 1000 };
// Bài 28, 29: chất dẫn nhiệt tốt (kim loại) và kém; chất khí nở vì nhiệt nhiều hơn chất lỏng, chất lỏng nhiều hơn chất rắn
const DAN_NHIET = { Nhôm: "tốt", Nhựa: "kém", Bông: "kém", "Không khí": "kém" };
const THE = { "Khí nitrogen": "khí", "Nước cất": "lỏng", "Dầu ăn": "lỏng", "Thép không gỉ": "rắn" }, NO_NHIEU = ["khí", "lỏng", "rắn"];
// Bài 28: Mặt Trời truyền năng lượng tới Trái Đất nhờ bức xạ nhiệt (tia nhiệt truyền qua được chân không); vật nóng truyền năng lượng nhiệt
// cho vật tiếp xúc với nó bằng dẫn nhiệt; chất khí nóng lên bốc lên cao, mang năng lượng nhiệt theo (đối lưu)
const CACH_TRUYEN = { "Mặt Trời|Mặt đất": "bức xạ nhiệt", "Mặt đất|Không khí sát mặt đất": "dẫn nhiệt", "Không khí sát mặt đất|Không khí ở trên cao": "đối lưu" };
// Bài 30: các hệ cơ quan và cơ quan (Bảng 30.1, phần cần dùng)
const HE_CO_QUAN = { "Hệ tuần hoàn": ["tim", "mạch máu"], "Hệ hô hấp": ["mũi", "khí quản", "phổi"], "Hệ tiêu hoá": ["dạ dày", "ruột non"], "Hệ bài tiết": ["thận", "phổi", "da"],
  "Hệ thần kinh": ["não", "tuỷ sống", "dây thần kinh"] };
// Bài 32: đường đi của thức ăn trong ống tiêu hoá; enzyme và chất được biến đổi
const ONG_TIEU_HOA = ["Miệng", "Hầu", "Thực quản", "Dạ dày", "Ruột non", "Ruột già", "Hậu môn"];
const ENZYME = { amylase: "tinh bột chín", pepsin: "protein" };
// Bài 33: nhóm máu (Bảng 33.1): kháng nguyên trên hồng cầu, kháng thể trong huyết tương; α gây kết dính A, β gây kết dính B; vòng tuần hoàn nhỏ
const NHOM_MAU = { A: { kn: ["A"], kt: ["β"] }, B: { kn: ["B"], kt: ["α"] }, AB: { kn: ["A", "B"], kt: [] }, O: { kn: [], kt: ["α", "β"] } };
const KET_DINH = { α: "A", β: "B" };
const truyenDuoc = (cho, nhan) => NHOM_MAU[cho].kn.every((kn) => !NHOM_MAU[nhan].kt.some((kt) => KET_DINH[kt] === kn));
const VONG_NHO = ["Tim", "Động mạch phổi", "Mao mạch phổi", "Tĩnh mạch phổi", "Tim"];
// Bài 34: trao đổi khí ở phổi và ở tế bào (khí đi từ đâu tới đâu); Bài 35: đường đi của nước tiểu
const TRAO_DOI_KHI = { oxygen: [["Phế nang", "Máu"], ["Máu", "Tế bào"]], "carbon dioxide": [["Máu", "Phế nang"], ["Tế bào", "Máu"]] };
const NUOC_TIEU = ["Thận", "Ống dẫn nước tiểu", "Bóng đái", "Ống đái"];

/* ---------- các câu cần tính ----------
   id: đề chứa câu (de1, de2, own); has: đoạn chữ của đề; right(q): đáp án tính bằng code. */
const so = (q, re) => { const m = re.exec(q.q); assert.ok(m, "đề thiếu số liệu: " + re); return m.slice(1).map(val); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const CHECKS = [
  /* ----- Bài 20, 21: nhiễm điện do cọ xát, dòng điện, nguồn điện ----- */
  { id: "de1", has: "Ba quả cầu nhẹ A, B, C đều đã bị nhiễm điện", right: (q) => {
    const cap = docQuaCau(q.svg), [, biet, dauBiet] = /Biết ([ABC]) nhiễm điện (âm|dương)/.exec(q.q), dau = { [biet]: dauBiet }, khac = { âm: "dương", dương: "âm" };
    assert.deepEqual(cap.map((c) => c.ten.join("") + " " + c.kieu), ["AB hút", "BC đẩy"], "hình: A hút B, B đẩy C");
    for (let k = 0; k < 3; k++) cap.forEach(({ ten: [a, b], kieu }) => { if (dau[a] && !dau[b]) dau[b] = kieu === "đẩy" ? dau[a] : khac[dau[a]]; if (dau[b] && !dau[a]) dau[a] = kieu === "đẩy" ? dau[b] : khac[dau[b]]; });
    return q.o.map((y) => { let m;
      if ((m = /^Quả cầu ([ABC]) nhiễm điện (âm|dương)\.$/.exec(y))) return dau[m[1]] === m[2];
      if ((m = /^Nếu treo ([ABC]) cạnh ([ABC]) thì hai quả cầu (hút|đẩy) nhau\.$/.exec(y))) return TUONG_TAC(dau[m[1]], dau[m[2]]) === m[3];
      if ((m = /^Quả cầu ([ABC]) và quả cầu ([ABC]) nhiễm điện (cùng|khác) dấu\.$/.exec(y))) return (dau[m[1]] === dau[m[2]]) === (m[3] === "cùng");
      throw new Error("ý chưa đọc được: " + y); }); } },
  { id: "de2", has: "electron dịch chuyển từ tóc sang quả bóng", right: (q) => {
    const [, tu, sang] = /electron dịch chuyển từ (.+?) sang (.+?)\./.exec(q.q), viet = (s) => s[0].toUpperCase() + s.slice(1);
    return `${viet(sang)} nhiễm điện ${NHIEM_DIEN["nhận thêm"]}, ${tu} nhiễm điện ${NHIEM_DIEN["mất bớt"]}`; } },
  { id: "own", has: "Mỗi ý sau về điện tích và nguồn điện đúng hay sai?", right: (q) => q.o.map((y) => { let m;
    if ((m = /^Cọ xát (?:thanh|đũa) (thuỷ tinh|nhựa) vào (lụa|len) thì (?:thanh|đũa) \1 nhiễm điện (âm|dương)\.$/.exec(y))) return QUY_UOC[m[1] + "|" + m[2]] === m[3];
    if (/có một cực dương \(\+\) và một cực âm \(−\)/.test(y)) return true; // pin, acquy có hai cực
    if (/^Nối hai cực của một chiếc pin với hai đầu bóng đèn bằng dây đồng/.test(y)) return true; // mạch kín có nguồn điện thì có dòng điện
    if (/mà không cần nguồn điện\.$/.test(y)) return false; // muốn duy trì dòng điện phải có nguồn điện
    throw new Error("ý chưa đọc được: " + y); }) },
  /* ----- Bài 22, 23: mạch điện đơn giản, tác dụng của dòng điện ----- */
  { id: "de1", has: "có hai công tắc K₁ và K₂", right: (q) => {
    const m = docMach(q.svg); assert.deepEqual(m.K.map((k) => k.ten + (k.dong ? " đóng" : " mở")).sort(), ["K₁ đóng", "K₂ mở"], "hình: K₁ đóng, K₂ mở");
    assert.equal(m.den.length, 1, "một bóng đèn");
    const nay = m.sang(), dongK2 = m.sang(0, { "K₂": true }), moK1 = m.sang(0, { "K₁": false });
    assert.ok(!moK1 && !m.sang(0, { "K₁": false, "K₂": true }), "hai công tắc trên cùng một vòng dây với đèn");
    return !nay && dongK2 ? "Đèn không sáng; đóng thêm K₂ thì đèn sáng" : "?"; } },
  { id: "own", has: "bốn mũi tên đánh số đặt dọc theo dây nối", right: (q) => {
    const ds = muiTenDung(q.svg); assert.equal(ds.length, 4, "bốn mũi tên"); assert.ok(docMach(q.svg).sang(), "mạch kín, đèn sáng");
    const dung = ds.filter((d) => d.dung); assert.equal(dung.length, 1, "đúng một mũi tên chỉ đúng chiều dòng điện"); return "Mũi tên " + dung[0].ten; } },
  { id: "de2", has: "Nồi cơm điện, bàn là, ấm đun nước bằng điện", right: (q) => {
    const td = Object.keys(TAC_DUNG).filter((t) => ["nồi cơm điện", "bàn là", "ấm đun nước bằng điện"].every((d) => TAC_DUNG[t].includes(d)));
    q.o.forEach((o) => assert.ok(Object.keys(TAC_DUNG).some((t) => o === "Tác dụng " + t), "lựa chọn là một trong bốn tác dụng sách nêu: " + o));
    assert.equal(td.length, 1); return "Tác dụng " + td[0]; } },
  /* ----- Bài 24: cường độ dòng điện và hiệu điện thế ----- */
  { id: "de2", has: "ampe kế, vôn kế đã được nối vào mạch", right: (q) => {
    const m = docMach(q.svg); assert.ok(m.sang() && m.quaAmpe(), "công tắc đóng: đèn sáng, có dòng điện qua ampe kế");
    assert.ok(m.ampeDuongVeDuong(), "chốt (+) của ampe kế về phía cực dương của nguồn"); assert.ok(m.vonHaiDauDen() && m.vonDuongVeDuong(), "vôn kế mắc đúng vào hai đầu đèn");
    const moK = Object.fromEntries(m.K.map((k) => [k.ten, false]));
    return q.o.map((y) => {
      if (/^Hai chốt của vôn kế được nối với hai đầu bóng đèn\.$/.test(y)) return m.vonHaiDauDen();
      if (/^Nếu tháo vôn kế ra khỏi mạch thì bóng đèn tắt\.$/.test(y)) return !m.sang(); // vôn kế không nằm trên vòng dây qua đèn
      if (/^Chốt \(−\) của vôn kế được nối với đầu bóng đèn ở phía cực dương của nguồn\.$/.test(y)) return !m.vonDuongVeDuong();
      if (/^Nếu mở công tắc K thì số chỉ của ampe kế bằng 0\.$/.test(y)) return !m.quaAmpe(0, moK);
      throw new Error("ý chưa đọc được: " + y); }); } },
  { id: "de1", has: "Hình bên là mặt một ampe kế", right: (q) => {
    const d = docDongHo(q.svg); assert.ok(d.donVi === "A" && q.unit === "A", "ampe kế, đáp án tính bằng ampe"); coX(q, `= ${vn(d.doChia)} (A)`, `= ${vn(d.soChi)} (A)`); return d.soChi; } },
  { id: "de2", has: "Một vôn kế được nối vào hai cực của một bộ pin", right: (q) => {
    const d = docDongHo(q.svg); assert.ok(d.donVi === "V" && q.unit === "V", "vôn kế, đáp án tính bằng vôn"); coX(q, `= ${vn(d.doChia)} (V)`, `= ${vn(d.soChi)} (V)`); return d.soChi; } },
  { id: "own", has: "Một bóng đèn pin đang sáng có dòng điện", right: (q) => {
    const m = /dòng điện ([\d,]+) A chạy qua, còn một đèn LED nhỏ có dòng điện ([\d,]+) mA/.exec(q.q), a = tron((val(m[1]) * DON_VI.A) / DON_VI.mA, 9);
    coX(q, `= ${vn(a)} mA`); return tron(a - val(m[2]), 9); } },
  { id: "own", has: "Đường dây điện cao thế có hiệu điện thế", right: (q) => { const [kv] = so(q, /hiệu điện thế (\d+) kV/); return vn((kv * DON_VI.kV) / DON_VI.V) + " V"; } },
  { id: "own", has: "Hai bóng đèn giống hệt nhau được mắc vào hai mạch điện", right: (q) => {
    const m = /thứ nhất chỉ ([\d,]+) (m?A), ở mạch thứ hai chỉ ([\d,]+) (m?A)/.exec(q.q), I1 = val(m[1]) * DON_VI[m[2]], I2 = val(m[3]) * DON_VI[m[4]];
    assert.notEqual(I1, I2); return I1 > I2 ? `Đèn ở mạch thứ nhất sáng hơn vì ${m[1]} ${m[2]} lớn hơn ${m[3]} ${m[4]}` : "?"; } },
  { id: "own", has: "dùng vôn kế đo hai chiếc pin cùng loại", right: (q) => {
    const m = /cùng ghi ([\d,]+) V khi chưa mắc vào mạch: pin (\S) chỉ ([\d,]+) V, pin (\S) chỉ ([\d,]+) V/.exec(q.q), U = val(m[1]);
    const cu = [[m[2], val(m[3])], [m[4], val(m[5])]].filter(([, u]) => u < 0.8 * U); assert.equal(cu.length, 1, "đúng một pin đo được thấp hẳn so với số ghi trên vỏ");
    return `Pin ${cu[0][0]} đã cũ, khó làm đèn pin sáng bình thường`; } },
  /* ----- Bài 26, 28, 29: năng lượng nhiệt, sự truyền nhiệt, sự nở vì nhiệt ----- */
  { id: "de1", has: "Bốn bình kín như nhau chứa bốn chất", right: (q) => {
    q.o.forEach((o) => assert.ok(o in THE, "chưa ghi thể của " + o)); const it = Math.min(...q.o.map((o) => NO_NHIEU.indexOf(THE[o])));
    const ds = q.o.filter((o) => NO_NHIEU.indexOf(THE[o]) === it); assert.equal(ds.length, 1, "đúng một chất ở thể nở vì nhiệt nhiều nhất"); return ds[0]; } },
  { id: "own", has: "Sơ đồ bên cho biết đường truyền năng lượng nhiệt đó", right: (q) => {
    const s = docSoDo(q.svg); assert.equal(s.noi.length, 3, "ba mũi tên");
    const cach = Object.fromEntries(s.noi.map(([i, j, nh]) => { const k = s.khung[i] + "|" + s.khung[j]; assert.ok(k in CACH_TRUYEN, "chưa ghi cách truyền nhiệt " + k); return [nh, CACH_TRUYEN[k]]; }));
    assert.deepEqual(Object.keys(cach).sort(), ["X", "Y", "Z"], "ba mũi tên ghi X, Y, Z");
    q.o.forEach((o) => assert.deepEqual(o.split("; ").map((p) => p.slice(3)).sort(), Object.values(CACH_TRUYEN).sort(), "lựa chọn nào cũng ghi đủ ba cách truyền nhiệt: " + o));
    return ["X", "Y", "Z"].map((nh) => nh + ": " + cach[nh]).join("; "); } },
  { id: "de2", has: "Vật liệu nào sau đây dẫn nhiệt tốt nhất", right: (q) => {
    q.o.forEach((o) => assert.ok(o in DAN_NHIET, "chưa ghi khả năng dẫn nhiệt của " + o)); const ds = q.o.filter((o) => DAN_NHIET[o] === "tốt"); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "de1", has: "bình nhiệt lượng kế có dây đốt nối với joulemeter", right: (q) => {
    const [t1, dt, E, t2] = so(q, /bắt đầu từ (\d+) °C\. Khi nước nóng thêm (\d+) °C, joulemeter chỉ ([\d ]+) J\. .*nóng tới (\d+) °C/), k = (t2 - t1) / dt;
    coX(q, `${t2} − ${t1} = ${t2 - t1}`, `${vn(E)} · ${vn(k)} = ${vn(E * k)}`); return E * k; } },
  { id: "de2", has: "Dầm thép của một cây cầu nhỏ dài", right: (q) => {
    const [L, d, t1, t2] = so(q, /dài (\d+) m\. Biết khi nhiệt độ tăng thêm 1 °C thì mỗi mét dầm dài thêm ([\d,]+) mm\. Sáng mùa đông dầm có nhiệt độ (\d+) °C, trưa hè dầm nóng tới (\d+) °C/);
    const mot = tron(d * (t2 - t1), 9); coX(q, `${t2} − ${t1} = ${t2 - t1}`, `${vn(d)} · ${t2 - t1} = ${vn(mot)}`, `${vn(mot)} · ${L} = ${vn(tron(mot * L, 9))}`); return tron(mot * L, 9); } },
  /* ----- Bài 30, 31: khái quát về cơ thể người, hệ vận động ----- */
  { id: "de1", has: "Hệ cơ quan nào gồm tim và các mạch máu", right: (q) => {
    q.o.forEach((o) => assert.ok(o in HE_CO_QUAN, "chưa ghi hệ " + o)); const ds = q.o.filter((o) => HE_CO_QUAN[o].includes("tim") && HE_CO_QUAN[o].includes("mạch máu")); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "own", has: "Cơ quan nào sau đây thuộc hệ thần kinh", right: (q) => {
    const he = (o) => Object.keys(HE_CO_QUAN).filter((h) => HE_CO_QUAN[h].includes(o.toLowerCase()));
    q.o.forEach((o) => assert.ok(he(o).length, "chưa ghi hệ của " + o)); const ds = q.o.filter((o) => he(o).includes("Hệ thần kinh")); assert.equal(ds.length, 1); return ds[0]; } },
  /* ----- Bài 32: dinh dưỡng và tiêu hoá ----- */
  { id: "de1", has: "các đoạn ống tiêu hoá mà thức ăn lần lượt đi qua", right: (q) => {
    const c = docChuoi(q.svg); assert.equal(c.length, ONG_TIEU_HOA.length, "đủ các đoạn ống tiêu hoá");
    c.forEach((t, i) => assert.ok(["X", "Y"].includes(t) || t === ONG_TIEU_HOA[i], "ô " + t + " đúng thứ tự")); return ["X", "Y"].map((t) => ONG_TIEU_HOA[c.indexOf(t)].toLowerCase()).join(" và "); } },
  { id: "de1", has: "enzyme pepsin có trong dịch vị", right: (q) => { const ds = q.o.filter((o) => o.toLowerCase() === ENZYME.pepsin); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "de2", has: "Enzyme amylase trong nước bọt biến đổi", right: (q) => { const ds = q.o.filter((o) => o.startsWith(ENZYME.amylase + " ")); assert.equal(ds.length, 1); return ds[0]; } },
  { id: "de1", has: "Mẹ mua 1,2 kg khoai tây", right: (q) => {
    const [kg, bo, e] = so(q, /mua ([\d,]+) kg khoai tây\. .*chiếm khoảng (\d+)% khối lượng; 100 g khoai tây ăn được cung cấp khoảng (\d+) Kcal/);
    const X = kg * 1000, Y = (X * bo) / 100, Z = X - Y; coX(q, `= ${vn(Y)} (g)`, `= ${vn(Z)} (g)`); return tron((Z * e) / 100, 9); } },
  { id: "de2", has: "Nhu cầu năng lượng mỗi ngày của bạn Hà", right: (q) => {
    const [can, a, b] = so(q, /khoảng ([\d ]+) Kcal\. .*cung cấp khoảng (\d+) Kcal .*cung cấp khoảng (\d+) Kcal/); coX(q, `${a} + ${b} = ${a + b}`); return tron(((a + b) / can) * 100, 9); } },
  { id: "own", has: "Một gói bánh quy ghi", right: (q) => {
    const [e, n, m] = so(q, /cứ 100 g bánh cung cấp (\d+) Kcal\. Bạn Tuấn ăn (\d+) chiếc bánh, mỗi chiếc nặng (\d+) g/); coX(q, `${n} · ${m} = ${n * m}`); return tron((n * m * e) / 100, 9); } },
  /* ----- Bài 33: máu và hệ tuần hoàn ----- */
  { id: "de1", has: "Bạn Hùng có nhóm máu A", right: (q) => {
    const [, nm] = /có nhóm máu (AB|A|B|O)\./.exec(q.q);
    return q.o.map((y) => { let m;
      if ((m = /^Trên hồng cầu của Hùng có kháng nguyên (A|B)\.$/.exec(y))) return NHOM_MAU[nm].kn.includes(m[1]);
      if ((m = /^Trong huyết tương của Hùng có kháng thể (α|β)\.$/.exec(y))) return NHOM_MAU[nm].kt.includes(m[1]);
      if ((m = /(?:nhận|được truyền) một lượng nhỏ máu của người có nhóm máu (AB|A|B|O)\.$/.exec(y))) return truyenDuoc(m[1], nm);
      if ((m = /^Hùng có thể truyền máu cho người có nhóm máu (AB|A|B|O)\.$/.exec(y))) return truyenDuoc(nm, m[1]);
      throw new Error("ý chưa đọc được: " + y); }); } },
  { id: "de1", has: "lần mạch đập trong 15 giây. Ngay sau khi chạy", right: (q) => {
    const [a, s1, b, s2] = so(q, /đếm được (\d+) lần mạch đập trong (\d+) giây\. .*đếm được (\d+) lần mạch đập trong (\d+) giây/), p1 = (a * 60) / s1, p2 = (b * 60) / s2;
    coX(q, `= ${p1}`, `= ${p2}`, `${p2} − ${p1} = ${p2 - p1}`); return p2 - p1; } },
  { id: "de2", has: "Trong vòng tuần hoàn nhỏ, máu lần lượt chảy qua", right: (q) => {
    const c = docChuoi(q.svg); assert.equal(c.length, VONG_NHO.length); c.forEach((t, i) => assert.ok(t === "X" || t === VONG_NHO[i], "ô " + t + " đúng thứ tự")); return VONG_NHO[c.indexOf("X")]; } },
  { id: "own", has: "Người trưởng thành được coi là có huyết áp bình thường", right: (q) => {
    const [toiDa, toiThieu] = so(q, /tối đa dưới (\d+) mmHg và huyết áp tối thiểu dưới (\d+) mmHg/);
    const ng = [...q.q.matchAll(/(\p{Lu}\p{Ll}*) (\d+)\/(\d+) mmHg/gu)].map((m) => [m[1], +m[2], +m[3]]); assert.equal(ng.length, 4, "bốn kết quả đo");
    assert.deepEqual(q.o.slice().sort(), ng.map((x) => x[0]).sort(), "bốn lựa chọn là bốn người");
    const cao = ng.filter(([, a, b]) => a >= toiDa || b >= toiThieu); assert.equal(cao.length, 1, "đúng một người có huyết áp cao"); return cao[0][0]; } },
  { id: "own", has: "tim của một người co bóp khoảng", right: (q) => {
    const [n, v] = so(q, /co bóp khoảng (\d+) lần mỗi phút, mỗi lần đẩy vào động mạch khoảng (\d+) mL/); coX(q, `${n} · ${v} = ${vn(n * v)} (mL)`); return tron((n * v) / 1000, 9); } },
  /* ----- Bài 34, 35: hệ hô hấp, hệ bài tiết ----- */
  { id: "de1", has: "sự trao đổi khí ở phổi và ở các tế bào", right: (q) => {
    const s = docSoDo(q.svg), khi = {};
    s.noi.forEach(([i, j, nh]) => { assert.ok(["X", "Y"].includes(nh), "mỗi mũi tên ghi X hay Y"); (khi[nh] = khi[nh] || []).push([s.khung[i], s.khung[j]]); });
    const la = (nh) => { const ds = Object.keys(TRAO_DOI_KHI).filter((k) => JSON.stringify(TRAO_DOI_KHI[k].map(String).sort()) === JSON.stringify(khi[nh].map(String).sort())); assert.equal(ds.length, 1, "mũi tên " + nh + " khớp đúng một khí"); return "khí " + ds[0]; };
    return la("X") + " và " + la("Y"); } },
  { id: "de2", has: "Nước tiểu tạo ra ở thận được đưa ra ngoài", right: (q) => {
    const c = docChuoi(q.svg); assert.equal(c.length, NUOC_TIEU.length); c.forEach((t, i) => assert.ok(["X", "Y"].includes(t) || t === NUOC_TIEU[i], "ô " + t + " đúng thứ tự"));
    return ["X", "Y"].map((t) => NUOC_TIEU[c.indexOf(t)].toLowerCase()).join(" và "); } },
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
// bộ đọc hình bắt được hình vẽ sai: cặp quả cầu lệch ngược, công tắc K₂ vẽ đóng, đổi dấu hai chốt vôn kế, mũi tên đúng bị đảo, kim lệch vạch,
// đổi chỗ hai khung của sơ đồ, đổi chỗ hai nhãn mũi tên, chữ nhỏ hơn cỡ 13
{
  const cau = (has) => kho.find((q) => q.q.includes(has)), tim = (has) => CHECKS.find((c) => c.has === has), sua = (q, svg) => Object.assign({}, q, { svg });
  const qc = cau("Ba quả cầu nhẹ A, B, C đều đã bị nhiễm điện");
  assert.throws(() => tim("Ba quả cầu nhẹ A, B, C đều đã bị nhiễm điện").right(sua(qc, qc.svg.replace(/"63"/g, '"39"').replace(/"97"/g, '"121"'))), /A hút B/);
  const mk = cau("có hai công tắc K₁ và K₂");
  assert.throws(() => tim("có hai công tắc K₁ và K₂").right(sua(mk, mk.svg.replace('x2="213" y2="126"', 'x2="218" y2="140"'))), /K₂ mở/);
  const av = cau("ampe kế, vôn kế đã được nối vào mạch"), doiDau = av.svg.replace('x="139" y="179" font-size="14" text-anchor="middle" font-weight="700">+', 'x="139" y="179" font-size="14" text-anchor="middle" font-weight="700">#')
    .replace('x="181" y="179" font-size="14" text-anchor="middle" font-weight="700">−', 'x="181" y="179" font-size="14" text-anchor="middle" font-weight="700">+').replace(">#<", ">−<");
  assert.notEqual(doiDau, av.svg); assert.throws(() => tim("ampe kế, vôn kế đã được nối vào mạch").right(sua(av, doiDau)), /vôn kế mắc đúng/);
  const ch = cau("bốn mũi tên đánh số đặt dọc theo dây nối");
  assert.throws(() => tim("bốn mũi tên đánh số đặt dọc theo dây nối").right(sua(ch, ch.svg.replace('<line x1="266" y1="56" x2="266" y2="76"', '<line x1="266" y1="86" x2="266" y2="66"').replace('points="266,86 261.5,76 270.5,76"', 'points="266,56 261.5,66 270.5,66"'))), /đúng một mũi tên/);
  const ak = cau("Hình bên là mặt một ampe kế"); assert.throws(() => docDongHo(ak.svg.replace('x2="206.2" y2="70.1"', 'x2="209.2" y2="71.6"')), /kim chỉ đúng một vạch/);
  const th = cau("các đoạn ống tiêu hoá mà thức ăn lần lượt đi qua"); assert.throws(() => tim("các đoạn ống tiêu hoá mà thức ăn lần lượt đi qua").right(sua(th, th.svg.replace(">Hầu<", ">#<").replace(">Dạ dày<", ">Hầu<").replace(">#<", ">Dạ dày<"))), /đúng thứ tự/);
  const tn = cau("Sơ đồ bên cho biết đường truyền năng lượng nhiệt đó"), doiNhan = tn.svg.replace(">X<", ">#<").replace(">Y<", ">X<").replace(">#<", ">Y<");
  assert.notEqual(doiNhan, tn.svg); assert.notEqual(tim("Sơ đồ bên cho biết đường truyền năng lượng nhiệt đó").right(sua(tn, doiNhan)), tn.o[0], "đổi chỗ nhãn X, Y thì đáp án tính lại phải khác");
  assert.throws(() => chuHinh(qc.svg.replace(/font-size="\d+"/, 'font-size="12"'), "thử"), /cỡ 13/);
}

/* ---------- chữ (sách Khoa học tự nhiên 8 in năm 2026) ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || []).map(String);
const chuCau = (q) => chu(q).concat(q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []);
kho.forEach((q) => {
  const at = q.src + ": " + q.q.slice(0, 50);
  chuCau(q).forEach((s) => {
    // công thức hoá học viết bằng chữ số dưới dòng (O₂, CO₂), không viết CO2
    assert.ok(!/(?:^|[^A-Za-z])(?:[A-Z][a-z]?|\))+\d/.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // tên chất, thuật ngữ như sách (oxygen, carbon dioxide, protein, lipid…)
    assert.ok(!/(?<![\p{L}])(?:oxi|cacbon|cacbonic|nitơ|canxi|axit|prôtêin|gluxit|lipít|đvC)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // dấu thanh kiểu cũ như sách (hoá, hoà, tuỵ, thuỷ, khoẻ…)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|họa|lũy|thỏa|tụy|xòe)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // số ngăn hàng nghìn bằng khoảng trắng (trừ năm), dấu phẩy thập phân
    assert.ok(!/\d{4,}/.test(s.replace(/\b(?:19|20)\d\d\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // đơn vị hành chính cũ; định luật Ohm, điện trở (lớp 9) không có trong sách lớp 8
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|điện trở|định luật Ohm|Ω)(?![\p{L}])/u.test(s), at + ": điều sách lớp 8 không dạy hay đơn vị hành chính cũ: " + s);
    // điều sách lớp 8 không dạy: nhiệt lượng (chỉ có ở mục Em có biết; “nhiệt lượng kế” của bài thực hành thì được), nhiệt dung riêng, cân
    // bằng nhiệt; tâm nhĩ, tâm thất, van tim; nước tiểu đầu; tia hồng ngoại; tác dụng từ của dòng điện (Bài 23 chỉ nêu bốn tác dụng)
    assert.ok(!/nhiệt lượng(?! kế)|nhiệt dung riêng|cân bằng nhiệt|tâm nhĩ|tâm thất|van tim|nước tiểu đầu|hồng ngoại|tác dụng từ/iu.test(s), at + ": điều sách lớp 8 không dạy: " + s);
    // năng lượng của thức ăn tính bằng Kcal như Bảng 32.1, 32.3 của sách
    assert.ok(!/(?<![\p{L}])(?:kcal|kilocalo|calo)(?![\p{L}])/u.test(s), at + ": viết Kcal như sách: " + s);
  });
});

/* ---------- mức độ, ma trận, phần ---------- */
// tên bài như mục lục (README của cuốn ở OnUp-Book); chủ đề = tên một bài, hoặc tên các bài kề nhau cùng chương nối bằng “. ”; bài thực hành
// 25, 27 không có chủ đề riêng
const TEN_BAI = { 20: "Hiện tượng nhiễm điện do cọ xát", 21: "Dòng điện, nguồn điện", 22: "Mạch điện đơn giản", 23: "Tác dụng của dòng điện",
  24: "Cường độ dòng điện và hiệu điện thế", 26: "Năng lượng nhiệt và nội năng", 28: "Sự truyền nhiệt", 29: "Sự nở vì nhiệt",
  30: "Khái quát về cơ thể người", 31: "Hệ vận động ở người", 32: "Dinh dưỡng và tiêu hoá ở người", 33: "Máu và hệ tuần hoàn của cơ thể người",
  34: "Hệ hô hấp ở người", 35: "Hệ bài tiết ở người" };
const CHUONG = { 5: "Chương V. Điện", 6: "Chương VI. Nhiệt", 7: "Chương VII. Sinh học cơ thể người" };
const CHU_DE = [["Hiện tượng nhiễm điện do cọ xát. Dòng điện, nguồn điện", [20, 21]], ["Mạch điện đơn giản. Tác dụng của dòng điện", [22, 23]],
  ["Cường độ dòng điện và hiệu điện thế", [24]], ["Năng lượng nhiệt và nội năng. Sự truyền nhiệt. Sự nở vì nhiệt", [26, 28, 29]],
  ["Khái quát về cơ thể người. Hệ vận động ở người", [30, 31]], ["Dinh dưỡng và tiêu hoá ở người", [32]], ["Máu và hệ tuần hoàn của cơ thể người", [33]],
  ["Hệ hô hấp ở người. Hệ bài tiết ở người", [34, 35]]];
CHU_DE.forEach(([t, bai]) => assert.equal(t, bai.map((k) => TEN_BAI[k]).join(". "), "chủ đề theo tên bài: " + t));
assert.deepEqual(CHU_DE.flatMap((c) => c[1]), [20, 21, 22, 23, 24, 26, 28, 29, 30, 31, 32, 33, 34, 35], "đủ các bài lí thuyết 20–35, theo thứ tự, không có bài thực hành");
const SACH_README = path.join(__dirname, "../../OnUp-Book/lop-8/khoa-hoc-tu-nhien-8/README.md");
if (fs.existsSync(SACH_README)) { const md = fs.readFileSync(SACH_README, "utf8");
  Object.entries(TEN_BAI).forEach(([k, t]) => assert.ok(md.includes("Bài " + k + ". " + t + " |"), "tên Bài " + k + " như mục lục trong README của sách: " + t));
  Object.values(CHUONG).forEach((c) => assert.ok(md.includes("**" + c + "**"), "tên chương như mục lục: " + c));
  assert.ok(md.includes("Bài 25. Thực hành đo cường độ dòng điện và hiệu điện thế |") && md.includes("Bài 27. Thực hành đo năng lượng nhiệt bằng joulemeter |"), "Bài 25, 27 là bài thực hành"); }
CHU_DE.forEach(([t]) => assert.ok(("chu-de:8:khtn:" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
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
// chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của KHTN 8 (đề “Ôn chủ đề” gộp mọi kì; câu trùng tính một lần)
const soCau = CHU_DE.map(([t]) => [t, new Set(BANKS.filter((b) => b.file === "8-khtn.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size]);
soCau.forEach(([t, k]) => assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần ít nhất 10 cho đề Ôn chủ đề`));
// số câu mỗi chương đúng như lời dặn của đề; lớp 8 không có đề chung của Sở
const PHAN = [["Chương V", 20, 24], ["Chương VI", 26, 29], ["Chương VII", 30, 35]];
const theoPhan = PHAN.map(([ten, a, b]) => [ten, a, b, sum(CHU_DE.filter(([, bai]) => bai[0] >= a && bai[0] <= b).map(([t]) => sum(M[t])))]);
[S.de1, S.de2].forEach((id) => theoPhan.forEach(([ten, a, b, k]) => assert.ok(new RegExp(`${ten} \\(Bài ${a}–${b}: [^)]*\\) ${k} câu`).test(bank(id).note), id + ": lời dặn ghi " + ten + " " + k + " câu")));
assert.ok(bank(S.own).note.includes("mỗi lần rút " + theoPhan.map(([ten, , , k]) => k + " câu " + ten).join(", ")), "lời dặn của đề ngẫu nhiên ghi số câu mỗi chương");
assert.ok(bank(S.own).note.includes(theoPhan.map(([ten, a, b]) => `${ten} (Bài ${a}–${b})`).join(", ")), "lời dặn của đề ngẫu nhiên ghi phạm vi từng chương");
[S.de1, S.de2, S.own].forEach((id) => assert.ok(!/Sở|Thông tư/.test(bank(id).note), id + ": lời dặn không nói tới đề chung của Sở (không có ở lớp 8)"));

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

/* ---------- dò lộ đáp án (Rút ra N5, N24, N8, RS9; như tests/khtn8-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung mọi câu
   của một chủ đề, đề ngẫu nhiên rút chung câu của các chủ đề khác; lời dặn (note) hiện ở màn mở đề nên cũng là “câu kia”. Đáp án là số
   nguyên (từ 10) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); số thập phân tìm ở vị trí kết quả; đáp án
   bằng chữ có ở câu kia (cả lựa chọn sai, chữ trong hình) thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở
   DA_XEM. ---------- */
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+";
const SAU = "(?!\\d|,\\d|\\/|°|%|\\s*[·+−×:](?:\\s|\\d|\\())"; // số đứng ngay trước một phép tính là thừa số, số hạng
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const soKQ = (s) => [...String(s).matchAll(new RegExp(KQ + "(\\d{1,3}(?: \\d{3})*)" + SAU, "gu"))].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp(KQ + esc(a) + SAU, "u").test(s);
const ten = new Map();
[S.de1, S.de2].forEach((id) => cauCua(id).forEach((q, i) => ten.set(q, id.replace("khtn8-gk2-", "") + "#" + (i + 1))));
mine.forEach((q, i) => ten.set(q, "own#" + (i + 1)));
const LOI_DAN = [...new Set([S.de1, S.de2, S.own].map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, ten: "note" + (i + 1) }));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so_ = [], kq = [], cum = [];
    const them = (a) => { a = String(a);
      const m = /^(\d{1,3}(?: \d{3})*)(?: ([^\d\s]+))?$/.exec(a);
      if (m) so_.push(val(m[1]));
      else if (/^−?\d[\d ,/]*(?:\s[^\d\s]+)?$/.test(a)) kq.push(a.replace(/ [^\d\s]+$/, ""));
      else if (a.length >= 2) cum.push(a); };
    if (q.type === "num") them(vn(q.ans)); else if (q.type === "mc") them(q.o[0]);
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
  // lựa chọn sai hay lời giải chỉ nêu tên (chuông điện có hình vòm, điốt phát quang, khí nitrogen, hồng cầu, tiểu cầu, thìa bằng nhôm), không nêu điều
  // câu kia hỏi (chuông kêu, kí hiệu của điốt phát quang, chất nở vì nhiệt nhiều nhất, chức năng của hồng cầu, tiểu cầu, vật dẫn nhiệt tốt)
  "de1#4 lộ đáp án own#5: Chuông điện",
  "own#5 lộ đáp án de1#4: điốt phát quang",
  "de1#24 lộ đáp án de1#12: Khí nitrogen",
  "own#26 lộ đáp án de1#20: Hồng cầu",
  "de1#21 lộ đáp án de1#20: Hồng cầu",
  "de2#20 lộ đáp án de1#20: Hồng cầu",
  "own#1 lộ đáp án de2#11: Nhôm",
  "own#26 lộ đáp án de2#20: Tiểu cầu",
  "de1#20 lộ đáp án de2#20: Tiểu cầu",
  // câu sơ đồ truyền nhiệt nói bức xạ nhiệt từ Mặt Trời tới mặt đất, không nói đèn sưởi làm ấm người bằng cách nào
  "own#14 lộ đáp án de1#11: Bức xạ nhiệt",
  // dòng của tests/soat-nhap.js (dò lộ theo chuỗi 3 từ) đã xem tay: câu kia chỉ có tên hay cụm chung của bài (qua ampe kế, chốt + của, đèn không
  // sáng, tia lửa điện, vật cách điện, nhiễm điện dương), không nêu điều câu này hỏi
  "khtn8-gk2-de1#24 → khtn8-gk2-de1#12: khí nitrogen",
  "khtn8-gk2-de1#21 → khtn8-gk2-de1#20: hồng cầu",
  "khtn8-gk2-de2#8 → khtn8-gk2-de2#7: qua ampe kế",
  "khtn8-gk2-ngau-nhien#4 → khtn8-gk2-de1#3: tia lửa điện",
  "khtn8-gk2-ngau-nhien#5 → khtn8-gk2-de1#4: điốt phát quang",
  "khtn8-gk2-de2#5 → khtn8-gk2-de1#5: đèn không sáng",
  "khtn8-gk2-de2#8 → khtn8-gk2-de1#8: chốt + của",
  "khtn8-gk2-de2#20 → khtn8-gk2-de1#20: hồng cầu",
  "khtn8-gk2-ngau-nhien#26 → khtn8-gk2-de1#20: hồng cầu",
  "khtn8-gk2-de1#2 → khtn8-gk2-de2#2: nhiễm điện dương",
  "khtn8-gk2-ngau-nhien#3 → khtn8-gk2-de2#2: nhiễm điện dương",
  "khtn8-gk2-ngau-nhien#1 → khtn8-gk2-de2#3: vật cách điện",
  "khtn8-gk2-de1#8 → khtn8-gk2-de2#7: dòng điện qua",
  "khtn8-gk2-de1#8 → khtn8-gk2-de2#7: qua ampe kế",
  "khtn8-gk2-ngau-nhien#11 → khtn8-gk2-de2#7: dòng điện qua",
  "khtn8-gk2-de1#20 → khtn8-gk2-de2#20: tiểu cầu",
  "khtn8-gk2-ngau-nhien#26 → khtn8-gk2-de2#20: tiểu cầu",
  "khtn8-gk2-de1#4 → khtn8-gk2-ngau-nhien#5: chuông điện",
  "khtn8-gk2-ngau-nhien#14 → khtn8-gk2-de1#11: bức xạ nhiệt",
];
// chuỗi 3 từ chung của bài (cho tests/soat-nhap.js: không tính khi dò lộ đáp án dài hơn 3 từ); không đáp án nào chỉ là một trong các chuỗi này
const CUM_CHUNG = ["có dòng điện", "dòng điện chạy", "điện chạy qua", "hai cực của", "của nguồn điện", "nhiễm điện dương", "nhiễm điện âm", "khí carbon dioxide", "khí oxygen và"];
assert.deepEqual(chuLo.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loDA, [], "lộ đáp án:\n" + loDA.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 56”, “là 0,46”, đáp án bằng chữ; số đứng trước phép tính không phải đáp án
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Vật liệu nào sau đây dẫn nhiệt tốt nhất");
  const thuLo = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 10).replace(/:/g, "")); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*? lộ đáp án [^:]*: /, "")); };
  const mach = tim("lần mạch đập trong 15 giây. Ngay sau khi chạy");
  assert.deepEqual(thuLo([mach, gia(khac, "Ví dụ hiệu = 56 lần.")]), ["56"]);
  assert.deepEqual(thuLo([tim("Hình bên là mặt một ampe kế"), gia(khac, "Số chỉ là 0,46 A.")]), ["0,46"]);
  assert.deepEqual(thuLo([tim("Hệ cơ quan nào gồm tim và các mạch máu"), gia(khac, "Tim thuộc hệ tuần hoàn.")]), ["Hệ tuần hoàn"]);
  assert.deepEqual(thuLo([mach, gia(khac, "Ví dụ 56 · 2 = 112.")]), []); }

/* ---------- không lặp kho cuối kì I cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của kho KHTN 8 cuối kì I;
   đáp án (lựa chọn đúng) không trùng đáp án câu nào của kho đó. Chuỗi tính trên chữ đã bỏ dấu (khongDau, bỏ cụm chung TU_CHUNG). ---------- */
// (định nghĩa khongDau, chuoi ở phần so sách bên dưới; gọi sau khi định nghĩa)
const soCK1 = () => {
  const ck1De = ck1.map((q) => " " + khongDau(q.q) + " "), ck1DA = new Set(ck1.filter((q) => q.type === "mc").map((q) => khongDau(q.o[0])));
  const trung = kho.flatMap((q) => chuoi(q.q, 6).filter((c) => ck1De.some((s) => s.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho KHTN 8 cuối kì I");
  kho.filter((q) => q.type === "mc").forEach((q) => assert.ok(!ck1DA.has(khongDau(q.o[0])), "đáp án trùng đáp án của kho cuối kì I: " + q.o[0]));
};

/* ---------- không gần trùng câu của kho KHTN 7, KHTN 9 và kho KHTN 8 cuối kì I (lời giao việc; Rút ra N25, như tests/khtn8-ck1.js): đề
   bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo.
   Cặp từ tính cả số; bỏ cách hỏi chung của đề KHTN (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "hình bên", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây", "trong các", "đúng hay sai",
    "dòng điện", "nguồn điện", "bóng đèn", "ampe kế", "vôn kế", "cơ thể", "khí oxygen", "khí carbon dioxide"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/(\d),(?=\d)/g, "$1_").replace(/[^\p{L}\p{N}\s|_]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|") && c.split(" ").some((x) => x.length >= 2)); };
  const cauFile = (file) => BANKS.filter((b) => b.file === file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const khac = cauFile("7-khtn.js").concat(cauFile("9-khtn.js"), ck1), ca = khac.concat(kho), df = {};
  assert.ok(cauFile("7-khtn.js").length > 0 && cauFile("9-khtn.js").length > 0, "có kho KHTN 7, KHTN 9 để so");
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho KHTN 7, KHTN 9, kho KHTN 8 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho KHTN 7, KHTN 9 hay kho KHTN 8 cuối kì I");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) và lời dặn không có trong sách; cụm từ chung của môn
   (tên bài, tên chủ đề, cách hỏi chung) thay bằng dấu ngăn, tên riêng nhiều chữ (GOP) gộp thành một từ trước khi so; chuỗi so phải có ít
   nhất 5 từ có chữ. Số liệu: số riêng của một câu (số thập phân, số lớn hơn 40, trừ 100, 1 000, 60, 90, 180, 360 và số có ở từ 5% số
   trang) không có từ ba số cùng ở một trang của KHTN 8 (DO_SACH=1 in các trang có từ hai số chung). */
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
const TU_CHUNG = [...Object.values(TEN_BAI), ...CHU_DE.map((c) => c[0]), "mỗi ý sau đúng hay sai", "nào sau đây"]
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
    // số trang ở mục lục (trang 5), ở bảng tra cứu thuật ngữ (trang 196), số trang và số trong Bảng 32.3 (trang 132): trùng tình cờ
    "own#28 ~ trang 5: 118; 152; 105 (câu có 9 số)",
    "own#28 ~ trang 196: 118; 76; 105 (câu có 9 số)",
    "de1#22 ~ trang 132: 200; 132; 56 (câu có 4 số)",
  ];
  assert.deepEqual(soChung.filter((s) => /: (.+) \(/.exec(s)[1].split("; ").length >= 3 && !SO_XEM.includes(s)), [], "trang sách có từ ba số liệu chung với một câu");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho KHTN 8 cuối kì I và câu riêng của
   các đề ngẫu nhiên khác ---------- */
{
  const laCuaMinh = (b) => /^khtn8-gk2-/.test(b.id);
  const khac = BANKS.filter((b) => !b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })))
    .concat(BANKS.filter((b) => b.pool && !laCuaMinh(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " }))));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (" + [S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ") + " câu của 2 đề cố định, " + mine.length + " câu riêng của đề ngẫu nhiên); kho " + kho.length + " câu, " + hinh.length + " hình, ma trận 10 – 8 – 7 trên " + CHU_DE.length + " chủ đề: " + theoPhan.map(([t, , , k]) => t + " " + k).join(", ") + "; đáp án dài nhất + ngắn nhất: " + daiNgan.join(", ") + "; số câu chấm tự động từng chủ đề: " + soCau.map(([, k]) => k).join(", "));
console.log("MATH OK");
