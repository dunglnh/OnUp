// Kiểm tra hai ngân hàng lớp 8 giữa kì I của Phiên N8-gk1-tin-congnghe: Tin học (data/banks/8-tin.js, Bài 1–4; Bài 3 thực hành mang chữ chủ đề
// của Bài 2) và Công nghệ (data/banks/8-congnghe.js, Chương I Vẽ kĩ thuật Bài 1–5, Chương II Cơ khí Bài 6–7), theo mẫu tests/tin-congnghe8-ck1.js
// (bộ đọc kích thước, ba hình chiếu, bảng kẻ ô, bánh răng; dò lộ, so sách), tests/tin-congnghe9-gk1.js và tests/tin-congnghe7-gk1.js (so với kho
// cuối kì I). Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia đúng ma trận) + đề ngẫu nhiên không có câu riêng; mã đề, số
// câu, số đề lấy từ danh mục (không ghi cứng). Kho giữa kì I dùng đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu cùng
// chủ đề của hai kho).
// Câu trả lời bằng số, câu có hình, câu sắp xếp được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong hai kho, đúng đề ghi ở id); đáp án
// tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp). Tin học: đọc lại trục thời gian năm thế hệ máy tính điện tử (mốc là
// vạch đứng, năm ở trên, nhãn đoạn ở giữa hai mốc, khoảng cách tỉ lệ với số năm) và so với năm bắt đầu các thế hệ theo sách; thời gian máy ASCC tính
// một biểu thức (đếm phép nhân, phép cộng), số lần IBM 7090 nhanh hơn ENIAC; đọc lại bảng kết quả tìm kiếm (bảng kẻ ô) rồi xét từng ý theo loại
// nguồn tin và năm đăng. Công nghệ: đọc lại tờ giấy khổ A4 có khung bản vẽ (lề trái 20 mm, các lề khác 10 mm, kích thước tờ giấy cùng một tỉ lệ vẽ);
// ghi kích thước (dài, Ø, kích thước Ø của khối trụ vẽ thành hình chữ nhật); ba hình chiếu vuông góc theo phương pháp chiếu góc thứ nhất (khối hộp có
// khối trụ đặt đứng ở trên, hình lăng trụ tam giác đều); bảng kê, khung tên (bảng kẻ ô; hình ghép: hình biểu diễn trên, khung tên dưới); mặt bằng (các phòng xếp kín theo lưới, dãy kích thước khớp mép phòng) rồi tính chu vi phòng; hàng ba bánh
// răng ăn khớp (bánh giữa là bánh trung gian) rồi tính tốc độ quay; bộ truyền đai (hai bánh đai, dây mắc thẳng hay chéo, đường kính ghi dưới bánh)
// rồi xét chiều quay, tốc độ quay, tỉ số truyền theo sách in năm 2026: i = n1/n2 = D2/D1 = Z2/Z1 (Công nghệ 8, tr. 38–39). Câu trả lời bằng số, câu
// có hình, câu sắp xếp nào cũng phải có kiểm tra ở đây; phạm vi Tin học (Bài 1–4), Công nghệ (Bài 1–7) của kì thi gk1-l8.
// Rồi: chữ (dấu thanh kiểu sách: “hoá”, “khoẻ”, “kĩ”, “lí”; số từ 1 000 ngăn hàng nghìn bằng khoảng trắng, trừ năm và tên máy IBM 7090 ở câu Tin
// học; dấu phẩy thập phân; không đơn vị hành chính cũ; không tên nhân vật của sách Tin học 8; Công nghệ không có công thức tỉ số truyền kiểu sách
// cũ, không “khoan”, “thanh răng”), lời dặn (các bài theo mục lục, số câu mỗi bài, mỗi chương đúng như hai đề, nhắc phần trường có thể kiểm tra
// khác: Tin học Bài 5, Công nghệ chỉ Chương I; công thức tỉ số truyền; không nói đề chung của Sở), dạng câu (mỗi kho ít nhất 4 câu đúng/sai 4 ý,
// kiểu Đ/S không lặp quá một phần ba; mỗi đề cố định có câu đúng/sai 4 ý, câu trả lời ngắn và câu có hình), mức độ và ma trận (chủ đề đúng chữ, đúng
// thứ tự các chủ đề đầu của kho cuối kì I, 10 – 8 – 7, hai đề chia đúng; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối,
// môn), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và cả hai không dưới một phần sáu) số
// câu nhiều lựa chọn của mỗi đề, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu một chữ mà đáp án đúng không
// có; rút thử nhiều lần (đúng ma trận, không ghi chú, gặp đủ câu; đã làm hết một đề cố định thì rút toàn câu của đề kia); đề bài không trùng câu nào
// trong file, không gần trùng câu của các kho cùng môn (cả 7-tin.js, 9-tin.js, 7-congnghe.js, 9-congnghe.js và các kho lớp 8 khác).
// Cuối cùng: với kho cuối kì I cùng chủ đề: đề bài không chung chuỗi 6 từ, đáp án không trùng; không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn
// (đề bài không chung chuỗi 6 từ, đáp án không trùng); dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho cuối kì I
// (hai chiều) và với lời dặn (số ở vị trí kết quả, hai ô sắp xếp liền nhau, chữ trong hình; đáp án bằng chữ in ra với DO_LO=1 để xem tay, đã xem ghi
// ở DA_XEM); có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ, cả chữ trong hình, với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm
// (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình
// và bộ dò lộ tự thử với hình, câu cố ý viết sai. CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/tin-congnghe8-gk1.js → in MATH OK.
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

/* ---------- hai kho: mã đề, số câu lấy từ danh mục ---------- */
const T = { m: "tin", ten: "Tin học", pool: "tin8-gk1-ngau-nhien", ck1: "tin8-ck1-ngau-nhien", file: "8-tin.js", lop: ["7-tin.js", "9-tin.js"],
  cu: ["tin8-ck1-", "tin8-gk2-", "tin8-ck2-"] };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe8-gk1-ngau-nhien", ck1: "congnghe8-ck1-ngau-nhien", file: "8-congnghe.js",
  lop: ["7-congnghe.js", "9-congnghe.js"], cu: ["congnghe8-ck1-", "congnghe8-gk2-", "congnghe8-ck2-"] };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "8-gk1-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 8 && b.subject === s.ten && b.minutes === 35, id + ": khối 8, môn " + s.ten + ", 35 phút"); });
  s.from.forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
  assert.equal(p.questions.length, bank(s.de1).n + bank(s.de2).n, s.pool + ": kho là câu của hai đề cố định, không có câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src)), s.pool + ": câu nào cũng thuộc một đề cố định");
  assert.ok(p.n === bank(s.de1).n && p.n === bank(s.de2).n, s.pool + ": mỗi lần rút bằng số câu một đề cố định");
  assert.ok(bank(s.ck1) && bank(s.ck1).pool && bank(s.ck1).file === s.file, "có kho cuối kì I " + s.ck1 + " cùng file để so");
  s.kho = p.questions;
});
const kho = MON.flatMap((s) => s.kho);
const ten = new Map(); // tên ngắn của câu trong các dòng báo: “tin-de1#4”, câu kho cuối kì I: “tin-ck1-de2#1”
MON.forEach((s) => s.from.forEach((id) => s.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, s.m + "-" + id.slice(-3) + "#" + (i + 1)))));
{ // kì thi giữa học kì I lớp 8 gắn đủ sáu mã; phạm vi ghi Tin học Bài 1–4, Công nghệ Bài 1–7
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l8");
  assert.ok(ev && ev.grades.includes(8), "có kì thi gk1-l8 của khối 8");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "gk1-l8 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 1–4\./.test(ev.scope) && /Công nghệ: Bài 1–7\./.test(ev.scope), "phạm vi của gk1-l8 ghi Tin học: Bài 1–4, Công nghệ: Bài 1–7");
}

/* ---------- số ---------- */
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 200" → 1200, "1,25" → 1.25
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const unEsc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: unEsc(m[2]) }));
const num = (a, k) => +a[k];
const diem = (p) => p.points.trim().split(/\s+/).map((s) => s.split(",").map(Number)); // các đỉnh của một polygon
const daDoc = new Set(); // hình đã đọc lại bằng code
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length; // ước bề rộng dòng chữ (Noto Sans)
const khung = (svg) => { const v = attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ").map(Number); return { w: v[2], h: v[3] }; };
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)
// hộp ước lượng của một dòng chữ: [trái, phải, trên, dưới]
const hop = (t) => { const w = rong(t), x = +t.x, a = t["text-anchor"], l = a === "middle" ? x - w / 2 : a === "end" ? x - w : x; return [l, l + w, +t.y - 0.75 * +t["font-size"], +t.y + 0.25 * +t["font-size"]]; };
const chongChu = (TX) => TX.forEach((a, i) => TX.slice(i + 1).forEach((b) => { const p = hop(a), q = hop(b);
  assert.ok(p[1] <= q[0] || q[1] <= p[0] || p[3] <= q[2] || q[3] <= p[2], `chữ “${a.t}” chạm chữ “${b.t}”`); }));
const trongKhung = (svg, TX) => { const K = khung(svg); TX.forEach((t) => { const h = hop(t); assert.ok(h[0] >= 0 && h[1] <= K.w && h[2] >= 0 && h[3] <= K.h, "chữ nằm trong khung hình: " + t.t); }); };
const kiemChu = (svg, TX) => { TX.forEach(coChu); trongKhung(svg, TX); chongChu(TX); };

/* Hình ghép (hình biểu diễn trên, khung tên dưới): mỗi phần một nhóm <g transform="translate(0,y)"> nối tiếp, cách nhau 16; trả về từng phần như
   một hình riêng (viewBox cùng bề rộng, cao đến phần sau). */
const GHEP = new Map(); // hình ghép → các phần (hình ghép tính là đã đọc khi mọi phần đã đọc)
const phan = (svg) => {
  if (GHEP.has(svg)) return GHEP.get(svg);
  const K = khung(svg), m = [...svg.matchAll(/<g transform="translate\(0,([\d.]+)\)">([\s\S]*?)<\/g>/g)];
  assert.ok(m.length >= 2 && svg.replace(/<g [^>]*>[\s\S]*?<\/g>/g, "").replace(/<\/?svg[^>]*>/g, "") === "", "hình ghép: chỉ gồm các nhóm translate(0,y)");
  const ra = m.map((x, i) => { const y = +x[1], h = (i + 1 < m.length ? +m[i + 1][1] : K.h + 16) - y - 16; assert.ok(h > 0, "các phần không chồng nhau");
    return `<svg viewBox="0 0 ${K.w} ${h}" width="${K.w}">${x[2]}</svg>`; });
  GHEP.set(svg, ra);
  return ra;
};

/* Trục thời gian (Tin học 8, tr. 7–8): một đường ngang có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang, năm ghi ngay trên vạch;
   nhãn “(1)”… của mỗi đoạn ở giữa hai mốc liền nhau, ngay dưới trục (đoạn cuối: từ mốc cuối tới chân mũi tên, tức đến nay); khoảng cách giữa các
   vạch tỉ lệ với số năm. Trả về [{ nhan, tu, den }] từ trái sang phải (den của đoạn cuối là null). */
const docTrucTG = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "trục thời gian rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg), P = tags(svg, "polygon");
  kiemChu(svg, TX);
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2"));
  assert.equal(ngang.length, 1, "trục thời gian: một đường ngang");
  const y = num(ngang[0], "y1"), het = Math.max(num(ngang[0], "x1"), num(ngang[0], "x2"));
  assert.equal(P.length, 1, "trục thời gian: một mũi tên");
  const d = diem(P[0]), dinh = d.reduce((a, p) => (p[0] > a[0] ? p : a));
  assert.ok(close(dinh[1], y) && dinh[0] > het && d.every((p) => p[0] >= het - 0.01), "trục thời gian: mũi tên ở đầu phải, chỉ sang phải");
  const vach = L.filter((l) => l !== ngang[0]);
  assert.ok(vach.length >= 3 && vach.every((l) => num(l, "x1") === num(l, "x2") && Math.min(num(l, "y1"), num(l, "y2")) < y && Math.max(num(l, "y1"), num(l, "y2")) > y),
    "trục thời gian: mỗi mốc là một vạch đứng cắt trục");
  const moc = vach.map((l) => { const x = num(l, "x1"), t = TX.filter((t) => close(+t.x, x) && +t.y < y && t["text-anchor"] === "middle");
    assert.ok(t.length === 1 && /^\d{4}$/.test(t[0].t), "trục thời gian: mỗi vạch một năm ở ngay trên"); return { x, nam: +t[0].t }; }).sort((a, b) => a.x - b.x);
  const k = (moc[1].x - moc[0].x) / (moc[1].nam - moc[0].nam);
  assert.ok(k > 0, "trục thời gian: năm tăng từ trái sang phải");
  moc.forEach((m) => assert.ok(close(m.x, moc[0].x + k * (m.nam - moc[0].nam), 0.05), `trục thời gian: vạch năm ${m.nam} không đặt đúng tỉ lệ`));
  const ranh = moc.map((m) => m.x).concat([het]), duoi = TX.filter((t) => +t.y > y);
  assert.equal(duoi.length, moc.length, "trục thời gian: mỗi đoạn một nhãn dưới trục");
  const doan = moc.map((m, i) => { const t = duoi.filter((t) => t["text-anchor"] === "middle" && close(+t.x, (ranh[i] + ranh[i + 1]) / 2, 0.01));
    assert.equal(t.length, 1, "trục thời gian: nhãn đoạn ở giữa hai mốc"); return { nhan: t[0].t, tu: m.nam, den: i + 1 < moc.length ? moc[i + 1].nam : null }; });
  assert.equal(TX.length, 2 * moc.length, "trục thời gian: không có chữ nào khác ngoài năm và nhãn đoạn");
  return doan;
};

/* Bảng kẻ ô (bảng kết quả tìm kiếm, bảng kê của bản vẽ lắp, khung tên): đường kẻ mảnh tô ink, kẻ hết bảng, các hàng cao bằng nhau; mỗi ô nhiều nhất
   một chữ, căn trái cách lề 6, vừa ô; nhiều nhất một hàng chữ đậm (hàng tiêu đề). Trả về { o: [[…]] (ô trống là ""), hang, cot, dam } (dam: hàng đậm,
   −1 nếu không có). */
const docBang = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "bảng rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg);
  assert.ok(L.length && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "1"), "bảng: đường kẻ mảnh tô ink");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "bảng: đường kẻ nằm ngang hoặc thẳng đứng");
  const ys = ngang.map((l) => num(l, "y1")).sort((a, b) => a - b), xs = doc.map((l) => num(l, "x1")).sort((a, b) => a - b);
  ngang.forEach((l) => assert.ok(num(l, "x1") === xs[0] && num(l, "x2") === xs[xs.length - 1], "bảng: đường ngang kẻ hết bề rộng"));
  doc.forEach((l) => assert.ok(num(l, "y1") === ys[0] && num(l, "y2") === ys[ys.length - 1], "bảng: đường dọc kẻ hết chiều cao"));
  ys.forEach((y, i) => i > 1 && assert.equal(y - ys[i - 1], ys[1] - ys[0], "bảng: các hàng cao bằng nhau"));
  const o = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1).fill("")), dam = new Set();
  TX.forEach((t) => {
    coChu(t);
    const c = xs.findIndex((x) => close(+t.x, x + 6)), r = ys.findIndex((y) => close(+t.y, y + 18));
    assert.ok(c >= 0 && c < xs.length - 1 && r >= 0 && r < ys.length - 1 && !t["text-anchor"], "chữ căn trái trong một ô: " + t.t);
    assert.ok(o[r][c] === "" && rong(t) <= xs[c + 1] - xs[c] - 10, "mỗi ô một chữ, chữ vừa ô: " + t.t);
    o[r][c] = t.t; if (t["font-weight"] === "700") dam.add(r);
  });
  assert.ok(dam.size <= 1, "bảng: nhiều nhất một hàng chữ đậm");
  const d = dam.size ? [...dam][0] : -1;
  if (d >= 0) assert.ok(TX.every((t) => (+t.y === ys[d] + 18) === (t["font-weight"] === "700")), "hàng tiêu đề: mọi ô chữ đậm");
  return { o, hang: ys.length - 1, cot: xs.length - 1, dam: d };
};

/* Ghi kích thước (Công nghệ 8, tr. 8–9; như tests/tin-congnghe8-ck1.js): mọi nét của kích thước là nét liền mảnh tô ink (stroke-width 1); mũi tên là
   tam giác tô ink dài 7. Kích thước dài: đường kích thước nằm ngang hay thẳng đứng, hai đầu là hai mũi tên, mỗi đầu có một đường gióng vuông góc vượt
   quá đường kích thước 3; giá trị ở giữa phía trên (nằm ngang) hay ngay bên trái, bên phải (thẳng đứng). Đường kính: đường kích thước đi qua tâm đường
   tròn, hai mũi tên chạm đường tròn, giá trị “Ø…” ở trên tâm, không có đường gióng. Mọi giá trị cùng một tỉ lệ vẽ (số milimét trên một đơn vị vẽ).
   Trả về { kt: [{ v, kieu: "dài"|"Ø", huong, a, b, len, chu, tron }], mm, dung }. */
const docKichThuoc = (svg, opt = {}) => {
  const L = tags(svg, "line"), P = tags(svg, "polygon"), CI = tags(svg, "circle"), TX = texts(svg);
  const mui = P.filter((p) => p.fill === "ink" && p.points.trim().split(/\s+/).length === 3).map((p) => {
    const d = diem(p);
    const i = d.findIndex((q, k) => { const [u, v] = d.filter((_, j) => j !== k); return close(Math.hypot(u[0] - q[0], u[1] - q[1]), Math.hypot(v[0] - q[0], v[1] - q[1]), 0.05) && Math.hypot(u[0] - v[0], u[1] - v[1]) < 6; });
    assert.ok(i >= 0, "mũi tên là tam giác cân nhọn: " + p.points); return d[i];
  });
  const la = (p, x, y) => close(p[0], x, 0.02) && close(p[1], y, 0.02);
  const mong = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1");
  const dk = mong.filter((l) => mui.some((p) => la(p, num(l, "x1"), num(l, "y1"))) && mui.some((p) => la(p, num(l, "x2"), num(l, "y2"))));
  const dung = new Set(dk); // nét đã dùng
  const kt = dk.map((l) => {
    const x1 = num(l, "x1"), y1 = num(l, "y1"), x2 = num(l, "x2"), y2 = num(l, "y2"), ngang = y1 === y2;
    assert.ok(ngang || x1 === x2, "đường kích thước nằm ngang hay thẳng đứng");
    const len = Math.hypot(x2 - x1, y2 - y1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const tron = CI.find((c) => ngang && close(num(c, "cy"), y1, 0.02) && close(num(c, "cx"), mx, 0.02) && close(2 * num(c, "r"), len, 0.05));
    const t = TX.filter((t) => (ngang ? t["text-anchor"] === "middle" && close(+t.x, mx, 0.02) && close(+t.y, y1 - (tron ? 5 : 4), 0.02)
      : close(+t.y, my + 4.5, 0.02) && ((t["text-anchor"] === "end" && close(+t.x, x1 - 5, 0.02)) || (!t["text-anchor"] && close(+t.x, x1 + 5, 0.02)))));
    assert.equal(t.length, 1, "mỗi đường kích thước một giá trị đặt đúng chỗ");
    const m = t[0].t.match(/^(Ø|R)?(\d{1,3}(?: \d{3})*)$/); assert.ok(m, "giá trị kích thước là số, đường kính ghi Ø: " + t[0].t);
    const v = +m[2].replace(/ /g, ""), kieu = m[1] || "dài";
    assert.ok(!/^\d{4}$/.test(m[2]), "giá trị từ 1 000 ngăn hàng nghìn bằng khoảng trắng: " + t[0].t);
    if (tron) assert.equal(kieu, "Ø", "kích thước đi qua tâm đường tròn ghi Ø");
    else {
      assert.ok(kieu === "dài" || (kieu === "Ø" && opt.oDai), "kích thước dài không ghi Ø, R (trừ đường kính của khối trụ vẽ thành hình chữ nhật)");
      [[x1, y1], [x2, y2]].forEach(([x, y]) => {
        const g = mong.filter((k) => !dk.includes(k) && (ngang ? num(k, "x1") === x && num(k, "x2") === x && Math.min(num(k, "y1"), num(k, "y2")) <= y && Math.max(num(k, "y1"), num(k, "y2")) >= y
          : num(k, "y1") === y && num(k, "y2") === y && Math.min(num(k, "x1"), num(k, "x2")) <= x && Math.max(num(k, "x1"), num(k, "x2")) >= x));
        assert.equal(g.length, 1, "mỗi đầu đường kích thước có một đường gióng: " + t[0].t);
        const vuot = ngang ? Math.min(Math.abs(num(g[0], "y1") - y), Math.abs(num(g[0], "y2") - y)) : Math.min(Math.abs(num(g[0], "x1") - x), Math.abs(num(g[0], "x2") - x));
        assert.ok(close(vuot, 3, 0.02), "đường gióng vượt quá đường kích thước 3 đơn vị vẽ: " + t[0].t);
        dung.add(g[0]);
      });
    }
    return { v, kieu, huong: ngang ? "ngang" : "đứng", a: [x1, y1], b: [x2, y2], len, chu: t[0].t, tron: !!tron };
  });
  assert.ok(kt.length >= 1, "hình có kích thước");
  const mm = kt[0].v / kt[0].len;
  kt.forEach((k) => assert.ok(close(k.v / k.len, mm, 1e-6), "mọi giá trị kích thước cùng một tỉ lệ vẽ: " + k.chu));
  assert.equal(mui.length, 2 * kt.length, "không có mũi tên thừa");
  if (!opt.nhieuNet) assert.equal(mong.filter((l) => !dung.has(l)).length, 0, "không có nét mảnh tô ink thừa");
  daDoc.add(svg);
  return { kt, mm, dung };
};

/* Tờ giấy có khung bản vẽ (Công nghệ 8, tr. 7): mép tờ giấy là hình chữ nhật nét mảnh (polygon stroke-width 1), khung bản vẽ là hình chữ nhật nét đậm
   (stroke-width 2) nằm trong; kích thước của tờ giấy ghi ở trên (bề ngang) và bên trái (chiều cao), đường gióng ở mép tờ giấy. Trả về
   { rong, cao, le: { trai, phai, tren, duoi } } (milimét). */
const docKhungA4 = (svg) => {
  const K = docKichThuoc(svg), PGs = tags(svg, "polygon").filter((p) => p.fill === "none");
  kiemChu(svg, texts(svg));
  const hcn = (p) => { const d = diem(p), xs = d.map((q) => q[0]), ys = d.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    assert.ok(d.length === 4 && d.every((q) => (close(q[0], x0) || close(q[0], x1)) && (close(q[1], y0) || close(q[1], y1))), "mép giấy, khung bản vẽ là hình chữ nhật");
    return { x0, x1, y0, y1 }; };
  const giay = PGs.filter((p) => p["stroke-width"] === "1"), khungBV = PGs.filter((p) => p["stroke-width"] === "2");
  assert.ok(giay.length === 1 && khungBV.length === 1 && PGs.length === 2, "một mép tờ giấy (nét mảnh), một khung bản vẽ (nét đậm)");
  const g = hcn(giay[0]), f = hcn(khungBV[0]);
  const ngang = K.kt.find((k) => k.huong === "ngang"), dung = K.kt.find((k) => k.huong === "đứng");
  assert.ok(K.kt.length === 2 && ngang && dung && ngang.kieu === "dài" && dung.kieu === "dài", "hai kích thước: bề ngang, chiều cao của tờ giấy");
  assert.ok(close(ngang.a[0], g.x0) && close(ngang.b[0], g.x1) && close(dung.a[1], g.y0) && close(dung.b[1], g.y1) && ngang.a[1] < g.y0 && dung.a[0] < g.x0,
    "kích thước ghi đúng mép tờ giấy, ở trên và bên trái");
  assert.ok(f.x0 > g.x0 && f.x1 < g.x1 && f.y0 > g.y0 && f.y1 < g.y1, "khung bản vẽ nằm trong tờ giấy");
  const mm = (v) => Math.round(v * K.mm * 100) / 100;
  return { rong: ngang.v, cao: dung.v, le: { trai: mm(f.x0 - g.x0), phai: mm(g.x1 - f.x1), tren: mm(f.y0 - g.y0), duoi: mm(g.y1 - f.y1) } };
};

/* Mặt bằng (Công nghệ 8, tr. 29; như tests/tin-congnghe8-ck1.js): các phòng là hình chữ nhật nét đậm (rect, stroke-width 3) xếp kín theo lưới, tên phòng ở giữa
   phòng, vừa phòng; dãy kích thước phía trên ghi bề rộng từng cột, bên trái ghi chiều sâu từng hàng (docKichThuoc), cùng một tỉ lệ. Trả về
   { phong: [{ ten, dai, rong }] } (milimét). */
const docMatBang = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "mặt bằng rộng không quá 320");
  const R = tags(svg, "rect"), TX = texts(svg), K = docKichThuoc(svg);
  kiemChu(svg, TX);
  assert.ok(R.length >= 2 && R.every((r) => r.stroke === "ink" && r["stroke-width"] === "3" && r.fill === "none"), "các phòng là hình chữ nhật nét đậm");
  const xs = [...new Set(R.flatMap((r) => [num(r, "x"), num(r, "x") + num(r, "width")].map((v) => Math.round(v * 100) / 100)))].sort((a, b) => a - b);
  const ys = [...new Set(R.flatMap((r) => [num(r, "y"), num(r, "y") + num(r, "height")].map((v) => Math.round(v * 100) / 100)))].sort((a, b) => a - b);
  assert.equal(R.length, (xs.length - 1) * (ys.length - 1), "các phòng xếp kín theo lưới");
  const tren = K.kt.filter((k) => k.huong === "ngang").sort((a, b) => a.a[0] - b.a[0]), trai = K.kt.filter((k) => k.huong === "đứng").sort((a, b) => a.a[1] - b.a[1]);
  assert.ok(tren.length === xs.length - 1 && tren.every((k, i) => close(k.a[0], xs[i], 0.02) && close(k.b[0], xs[i + 1], 0.02) && k.a[1] < ys[0]), "dãy kích thước phía trên ghi bề rộng từng cột");
  assert.ok(trai.length === ys.length - 1 && trai.every((k, i) => close(k.a[1], ys[i], 0.02) && close(k.b[1], ys[i + 1], 0.02) && k.a[0] < xs[0]), "dãy kích thước bên trái ghi chiều sâu từng hàng");
  const phong = R.map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    const t = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.ok(t.length >= 1 && t.every((u) => u["text-anchor"] === "middle" && close(+u.x, x + w / 2, 0.02) && hop(u)[0] > x + 3 && hop(u)[1] < x + w - 3), "tên phòng ở giữa phòng, vừa phòng");
    return { ten: t.sort((a, b) => +a.y - +b.y).map((u) => u.t).join(" "), dai: Math.round(w * K.mm), rong: Math.round(h * K.mm) };
  });
  assert.equal(new Set(phong.map((x) => x.ten)).size, phong.length, "mỗi phòng một tên");
  return { phong };
};

/* Ba hình chiếu vuông góc (Công nghệ 8, tr. 11–17; phương pháp chiếu góc thứ nhất; như tests/tin-congnghe8-ck1.js): mỗi hình chiếu có đúng một
   đường bao (đa giác hay đường tròn nét liền đậm: stroke ink, stroke-width 2, không tô); trong đường bao có cạnh thấy (nét liền đậm), cạnh khuất (nét
   đứt: stroke-width 1.2, dasharray "5 3"), đường tâm (nét gạch dài – chấm: muted, dasharray "12 3 2 3", được vượt ra ngoài đường bao tới 8). Các hình
   chiếu cách nhau; hình ở trên bên trái là hình chiếu đứng, hình ngay dưới (cùng bề ngang) là hình chiếu bằng, hình ngay bên phải (cùng chiều cao) là
   hình chiếu cạnh; chiều cao của hình chiếu bằng bằng bề ngang của hình chiếu cạnh. Trả về { dung, bang, canh, nhan }; mỗi hình chiếu { w, h, bao:
   "tam giác"|"chữ nhật"|"vuông"|"tròn"|"đa giác", diem (đỉnh của đường bao, toạ độ trong hình chiếu), thay, khuat, tam, tron, cheo }. */
const docBaHinh = (svg) => {
  daDoc.add(svg);
  const K = khung(svg); assert.ok(K.w <= 320, "hình rộng không quá 320");
  const PG = tags(svg, "polygon"), L = tags(svg, "line"), CI = tags(svg, "circle"), TX = texts(svg);
  assert.ok(!tags(svg, "rect").length && !tags(svg, "path").length, "ba hình chiếu vẽ bằng polygon, line, circle");
  const kieu = (e) => (e.stroke === "ink" && e["stroke-width"] === "2" && !e["stroke-dasharray"] ? "thay" : e.stroke === "ink" && e["stroke-width"] === "1.2" && e["stroke-dasharray"] === "5 3" ? "khuat"
    : e.stroke === "muted" && e["stroke-width"] === "1" && e["stroke-dasharray"] === "12 3 2 3" ? "tam" : assert.fail("nét lạ: " + JSON.stringify(e)));
  const bao = PG.map((p) => { assert.ok(kieu(p) === "thay" && p.fill === "none", "đường bao là nét liền đậm, không tô"); const d = diem(p);
    return { loai: "pg", d, x0: Math.min(...d.map((q) => q[0])), x1: Math.max(...d.map((q) => q[0])), y0: Math.min(...d.map((q) => q[1])), y1: Math.max(...d.map((q) => q[1])) }; });
  const tron = CI.map((c) => ({ k: kieu(c), cx: num(c, "cx"), cy: num(c, "cy"), r: num(c, "r") }));
  tron.forEach((c) => assert.ok(c.k !== "tam", "đường tròn là nét liền đậm hay nét đứt"));
  const trong = (b, x, y, e = 0.01) => x >= b.x0 - e && x <= b.x1 + e && y >= b.y0 - e && y <= b.y1 + e;
  // đường tròn không nằm trong đa giác nào là đường bao của một hình chiếu
  tron.filter((c) => c.k === "thay" && !bao.some((b) => trong(b, c.cx - c.r, c.cy) && trong(b, c.cx + c.r, c.cy))).forEach((c) => bao.push({ loai: "tron", c, x0: c.cx - c.r, x1: c.cx + c.r, y0: c.cy - c.r, y1: c.cy + c.r }));
  bao.forEach((a, i) => bao.slice(i + 1).forEach((b) => assert.ok(a.x1 + 12 < b.x0 || b.x1 + 12 < a.x0 || a.y1 + 12 < b.y0 || b.y1 + 12 < a.y0, "các hình chiếu cách nhau")));
  const hinh = bao.map((b) => {
    const w = b.x1 - b.x0, h = b.y1 - b.y0;
    const loai = b.loai === "tron" ? "tròn" : b.d.length === 3 ? "tam giác" : b.d.length === 4 && b.d.every((q) => (close(q[0], b.x0) || close(q[0], b.x1)) && (close(q[1], b.y0) || close(q[1], b.y1))) ? (close(w, h, 0.01) ? "vuông" : "chữ nhật") : "đa giác";
    return { b, w, h, bao: loai, diem: b.loai === "pg" ? b.d.map(([x, y]) => [x - b.x0, y - b.y0]) : null, thay: [], khuat: [], tam: [], tron: [], cheo: 0 };
  });
  const cua = (x, y, e) => { const v = hinh.filter((v) => trong(v.b, x, y, e)); assert.equal(v.length, 1, "mỗi nét nằm trong đúng một hình chiếu"); return v[0]; };
  L.forEach((l) => { const k = kieu(l), x1 = num(l, "x1"), y1 = num(l, "y1"), x2 = num(l, "x2"), y2 = num(l, "y2"), e = k === "tam" ? 8 : 0.01, v = cua(x1, y1, e);
    assert.ok(trong(v.b, x2, y2, e), "nét nằm trong hình chiếu của nó");
    v[k].push([x1 - v.b.x0, y1 - v.b.y0, x2 - v.b.x0, y2 - v.b.y0]);
    if (k === "thay" && v.bao === "vuông" && [[x1, y1], [x2, y2]].some(([x, y]) => (close(x, v.b.x0) || close(x, v.b.x1)) && (close(y, v.b.y0) || close(y, v.b.y1)))) v.cheo++; });
  tron.filter((c) => !bao.some((b) => b.c === c)).forEach((c) => { const v = cua(c.cx, c.cy, 0.01); assert.ok(trong(v.b, c.cx - c.r, c.cy - c.r) && trong(v.b, c.cx + c.r, c.cy + c.r), "đường tròn nằm trong hình chiếu");
    v.tron.push({ k: c.k, cx: c.cx - v.b.x0, cy: c.cy - v.b.y0, r: c.r }); });
  assert.ok(hinh.length === 2 || hinh.length === 3, "hình có hai hay ba hình chiếu");
  const dung = hinh.slice().sort((a, b) => a.b.y0 + a.b.x0 - b.b.y0 - b.b.x0)[0];
  const bang = hinh.find((v) => v !== dung && close(v.b.x0, dung.b.x0, 0.01) && close(v.b.x1, dung.b.x1, 0.01) && v.b.y0 > dung.b.y1);
  const canh = hinh.find((v) => v !== dung && close(v.b.y0, dung.b.y0, 0.01) && close(v.b.y1, dung.b.y1, 0.01) && v.b.x0 > dung.b.x1);
  assert.ok(bang, "hình chiếu bằng ở ngay dưới hình chiếu đứng, cùng bề ngang (cùng chiều dài vật)");
  assert.ok(hinh.length === 2 || canh, "hình chiếu cạnh ở ngay bên phải hình chiếu đứng, cùng chiều cao");
  if (canh) assert.ok(close(bang.h, canh.w, 0.01), "chiều cao của hình chiếu bằng bằng bề ngang của hình chiếu cạnh (cùng chiều rộng vật)");
  const nhan = {};
  TX.forEach((t) => { coChu(t); assert.ok(/^\(\d\)$/.test(t.t) && t["text-anchor"] === "middle", "nhãn hình chiếu ghi (1), (2)…: " + t.t);
    const v = hinh.filter((v) => close(+t.x, (v.b.x0 + v.b.x1) / 2, 0.01) && close(+t.y, v.b.y1 + 19, 0.01)); assert.equal(v.length, 1, "nhãn ở giữa, ngay dưới một hình chiếu");
    nhan[t.t] = v[0] === dung ? "dung" : v[0] === bang ? "bang" : "canh"; });
  trongKhung(svg, TX);
  const ra = (v) => v && { w: v.w, h: v.h, bao: v.bao, diem: v.diem, thay: v.thay, khuat: v.khuat, tam: v.tam, tron: v.tron, cheo: v.cheo };
  return { dung: ra(dung), bang: ra(bang), canh: ra(canh), nhan };
};

/* Bánh răng (như tests/tin-congnghe8-ck1.js, thêm hàng ba bánh): đa giác răng tô surface viền ink, tâm có chấm tròn r 4 tô ink; đỉnh răng cùng nằm
   trên một đường tròn, chân răng trên một đường tròn nhỏ hơn; số răng = số đỉnh răng; vòng chia = trung bình hai đường tròn. Hai hay ba bánh: tâm cùng
   hàng ngang, cùng bước răng, hai bánh liền nhau ăn khớp (khoảng cách tâm bằng tổng bán kính vòng chia). Dưới mỗi bánh hai dòng chữ: tên và
   “N răng”, N đúng bằng số răng vẽ. Trả về { banh: [{ ten, Z, r, cx }] } (từ trái sang phải). */
const docBanhRang = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "hình rộng không quá 320");
  const PG = tags(svg, "polygon"), CI = tags(svg, "circle"), L = tags(svg, "line"), TX = texts(svg);
  kiemChu(svg, TX);
  assert.equal(L.length, 0, "hàng bánh răng không có đoạn thẳng (không phải bộ truyền xích)");
  const banh = PG.map((p) => {
    const d = diem(p), xs = d.map((q) => q[0]), ys = d.map((q) => q[1]);
    const tam = CI.filter((c) => c.r === "4" && c.fill === "ink" && num(c, "cx") > Math.min(...xs) && num(c, "cx") < Math.max(...xs) && num(c, "cy") > Math.min(...ys) && num(c, "cy") < Math.max(...ys));
    assert.equal(tam.length, 1, "mỗi bánh một chấm tâm nằm trong bánh"); const t = tam[0];
    assert.ok(p.fill === "surface" && p.stroke === "ink", "bánh tô surface viền ink");
    const cx = num(t, "cx"), cy = num(t, "cy"), R = d.map(([x, y]) => Math.hypot(x - cx, y - cy)), ro = Math.max(...R), ri = Math.min(...R);
    assert.ok(R.every((x) => close(x, ro, 0.05) || close(x, ri, 0.05)), "đỉnh răng, chân răng nằm trên hai đường tròn");
    const dinh = R.filter((x) => close(x, ro, 0.05)).length;
    assert.ok(dinh % 2 === 0 && R.length === 2 * dinh, "mỗi răng hai đỉnh, hai chân");
    const Z = dinh / 2, r = (ro + ri) / 2;
    const nhan = TX.filter((t) => close(+t.x, cx, 0.02) && t["text-anchor"] === "middle").sort((a, b) => +a.y - +b.y);
    assert.ok(nhan.length === 2 && +nhan[0].y > cy + ro, "dưới mỗi bánh hai dòng chữ");
    assert.equal(nhan[1].t, Z + " răng", "số răng ghi dưới bánh đúng số răng vẽ");
    return { ten: nhan[0].t, Z, r, cx, cy, buoc: (2 * Math.PI * r) / Z };
  }).sort((a, b) => a.cx - b.cx);
  assert.ok(banh.length >= 2 && banh.length <= 3 && banh.every((b) => close(b.cy, banh[0].cy, 0.02)), "hai hay ba bánh, tâm cùng hàng ngang");
  assert.ok(banh.every((b) => close(b.buoc, banh[0].buoc, 0.01)), "các bánh cùng bước răng");
  banh.slice(1).forEach((b, i) => assert.ok(close(b.cx - banh[i].cx, banh[i].r + b.r, 0.05), "hai bánh liền nhau ăn khớp: khoảng cách tâm bằng tổng bán kính vòng chia"));
  assert.equal(CI.length, banh.length, "không có chấm tròn thừa");
  assert.equal(TX.length, 2 * banh.length, "không có chữ thừa");
  return { banh: banh.map(({ ten, Z, r, cx }) => ({ ten, Z, r, cx })) };
};

/* Bộ truyền đai (Công nghệ 8, tr. 37–38): hai bánh đai là hai đường tròn nét ink 2 tô surface, tâm có chấm tròn r 3 tô ink, tâm cùng hàng ngang; dây
   đai là hai đoạn thẳng nét ink 2, mỗi đoạn tiếp xúc với cả hai bánh; dây mắc chéo khi hai đoạn cắt nhau giữa hai bánh. Dưới mỗi bánh hai dòng chữ: tên
   và “Dk = N mm” (N là đường kính, cùng một tỉ lệ với bán kính vẽ). Trả về { cheo, banh: [{ ten, D, cx }] } (từ trái sang phải). */
const docDai = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "hình rộng không quá 320");
  const CI = tags(svg, "circle"), L = tags(svg, "line"), TX = texts(svg);
  kiemChu(svg, TX);
  const banh = CI.filter((c) => c.stroke === "ink" && c["stroke-width"] === "2" && c.fill === "surface").map((c) => ({ cx: num(c, "cx"), cy: num(c, "cy"), r: num(c, "r") })).sort((a, b) => a.cx - b.cx);
  assert.ok(banh.length === 2 && close(banh[0].cy, banh[1].cy), "hai bánh đai, tâm cùng hàng ngang");
  banh.forEach((b) => assert.equal(CI.filter((c) => c.fill === "ink" && close(num(c, "cx"), b.cx) && close(num(c, "cy"), b.cy)).length, 1, "mỗi bánh đai một chấm tâm"));
  assert.equal(CI.length, 4, "không có đường tròn thừa");
  assert.ok(L.length === 2 && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "2"), "dây đai là hai đoạn thẳng nét đậm");
  const kc = (l, b) => { const x1 = num(l, "x1"), y1 = num(l, "y1"), x2 = num(l, "x2"), y2 = num(l, "y2"); return Math.abs((x2 - x1) * (y1 - b.cy) - (x1 - b.cx) * (y2 - y1)) / Math.hypot(x2 - x1, y2 - y1); };
  L.forEach((l) => banh.forEach((b) => assert.ok(close(kc(l, b), b.r, 0.05), "đoạn dây đai tiếp xúc với bánh đai")));
  const [p, q] = L.map((l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]]);
  const giao = (() => { const [a, b] = p, [c, e] = q, den = (b[0] - a[0]) * (e[1] - c[1]) - (b[1] - a[1]) * (e[0] - c[0]); if (Math.abs(den) < 1e-9) return null;
    const t = ((c[0] - a[0]) * (e[1] - c[1]) - (c[1] - a[1]) * (e[0] - c[0])) / den; return t > 0 && t < 1 ? a[0] + t * (b[0] - a[0]) : null; })();
  const cheo = giao !== null && giao > banh[0].cx && giao < banh[1].cx;
  const ra = banh.map((b, i) => { const t = TX.filter((t) => close(+t.x, b.cx) && t["text-anchor"] === "middle").sort((u, v) => +u.y - +v.y);
    assert.ok(t.length === 2 && +t[0].y > b.cy + b.r, "dưới mỗi bánh đai hai dòng chữ");
    const m = t[1].t.match(new RegExp("^D" + (i + 1) + " = (\\d+) mm$")); assert.ok(m, "dòng thứ hai ghi đường kính bánh đai: " + t[1].t);
    return { ten: t[0].t, D: +m[1], cx: b.cx, r: b.r }; });
  assert.ok(close(ra[0].D / ra[0].r, ra[1].D / ra[1].r, 1e-6), "đường kính ghi cùng một tỉ lệ với bán kính vẽ");
  assert.equal(TX.length, 4, "không có chữ thừa");
  return { cheo, banh: ra.map(({ ten, D, cx }) => ({ ten, D, cx })) };
};

/* ---------- bảng theo sách (OnUp-Book lop-8/tin-hoc-8, lop-8/cong-nghe-8; page-N là trang in N − 2) ---------- */
// Tin học 8, tr. 7–8: năm bắt đầu của năm thế hệ máy tính điện tử (1945, 1955, 1965, 1974, 1990 – nay); tr. 6: máy ASCC cộng mất gần 1 giây, nhân mất
// khoảng 6 giây; tr. 7: mỗi giây ENIAC làm 5 000 phép cộng, IBM 7090 tính 229 000 phép tính
const THE_HE_NAM = [1945, 1955, 1965, 1974, 1990];
const ASCC = { cong: 1, nhan: 6 };
const ENIAC_CONG = 5000, IBM_7090 = 229000;
// Tin học 8, tr. 12–13 (xác định nguồn tin: thẩm quyền, uy tín của nơi đưa tin; blog có độ tin cậy thấp; nhà sản xuất có thể phóng đại lợi ích của
// sản phẩm): loại nguồn của các trang trong bảng kết quả tìm kiếm và mức tin cậy
const NGUON = { "Bệnh viện Mắt Trung ương": "đầu ngành", "Diễn đàn sức khoẻ": "diễn đàn", "Trang bán kính bảo vệ mắt": "bán hàng", "Blog của một người": "blog" };
const TIN_CAY = { "đầu ngành": 3, "diễn đàn": 1, "bán hàng": 1, blog: 1 };
// Công nghệ 8, tr. 6–7: khổ A4 297 × 210; khung bản vẽ: lề trái 20 mm, các lề khác 10 mm; tr. 8: dãy chiều rộng nét vẽ, nét mảnh bằng 1/2 nét đậm
const KHO_A4 = [297, 210];
const LE_KHUNG = { trai: 20, phai: 10, tren: 10, duoi: 10 };
const RONG_NET = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];
// Công nghệ 8, tr. 25–26 (Bảng 4.1): trình tự đọc bản vẽ lắp, bốn bước đầu: khung tên, bảng kê, hình biểu diễn, kích thước (rồi phân tích chi tiết, tổng hợp)
const DOC_LAP = ["Đọc khung tên", "Đọc bảng kê", "Đọc hình biểu diễn", "Đọc kích thước"];
// Công nghệ 8, tr. 12–17: nhận ra khối từ hình dạng hình chiếu đứng, hình chiếu bằng, hình chiếu cạnh
const KHOI = (v) => (v.dung.bao === "chữ nhật" && v.bang.bao === "tam giác" && v.canh && v.canh.bao === "chữ nhật" ? "Hình lăng trụ tam giác đều"
  : v.dung.bao === "tam giác" && v.bang.bao === "vuông" && v.bang.cheo === 2 ? "Hình chóp tứ giác đều"
  : v.dung.bao === "chữ nhật" && v.bang.bao === "tròn" ? "Hình trụ" : v.dung.bao === "tam giác" && v.bang.bao === "tròn" ? "Hình nón"
  : v.dung.bao === "tròn" && v.bang.bao === "tròn" ? "Hình cầu" : assert.fail("không nhận ra khối"));

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a, o). */
const lc = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "đúng một lựa chọn khớp: " + q.q.slice(0, 50)); return m[0]; };
const soCua = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const TH = { nhất: 0, hai: 1, ba: 2, tư: 3, năm: 4 }; // thế hệ thứ …
const CHECKS = [
  // Tin học: Đề 1
  { id: T.de1, has: "trục thời gian của năm thế hệ máy tính", right: (q) => {
    const d = docTrucTG(q.svg), dai = (k) => d[k].den - d[k].tu;
    assert.deepEqual(d.map((x) => x.tu), THE_HE_NAM, "năm bắt đầu các thế hệ đúng như sách");
    assert.deepEqual(d.map((x) => x.nhan), ["(1)", "(2)", "(3)", "(4)", "(5)"], "các đoạn ghi (1) đến (5) theo thứ tự");
    return q.o.map((s) => { let m;
      if ((m = s.match(/^Thế hệ thứ (\S+) kéo dài (\d+) năm$/))) return dai(TH[m[1]]) === +m[2];
      if ((m = s.match(/^Năm (\d{4}) nằm trong khoảng thời gian của thế hệ thứ (\S+)$/))) { const x = d[TH[m[2]]]; return +m[1] >= x.tu && (x.den === null || +m[1] < x.den); }
      if ((m = s.match(/^Thế hệ thứ (\S+) kéo dài lâu hơn thế hệ thứ (\S+)$/))) return dai(TH[m[1]]) > dai(TH[m[2]]);
      return assert.fail("không đọc được ý: " + s); }); } },
  { id: T.de1, has: "Máy cần khoảng bao nhiêu giây để tính giá trị biểu thức", right: (q) => {
    const [c, n] = soCua(/phép cộng mất gần (\d+) giây, một phép nhân mất khoảng (\d+) giây/, q.q);
    assert.ok(c === ASCC.cong && n === ASCC.nhan, "thời gian cộng, nhân của máy ASCC như sách");
    const bt = q.q.match(/biểu thức ([\d ×+]+)\?$/)[1];
    return (bt.match(/×/g) || []).length * n + (bt.match(/\+/g) || []).length * c; } },
  // Tin học: Đề 2
  { id: T.de2, has: "nhanh gấp bao nhiêu lần ENIAC", right: (q) => {
    const [e, i] = soCua(/ENIAC làm được (\d[\d ]*) phép cộng, còn máy IBM 7090 tính được (\d[\d ]*) phép tính/, q.q);
    assert.ok(e === ENIAC_CONG && i === IBM_7090, "số phép tính mỗi giây của ENIAC, IBM 7090 như sách"); return i / e; } },
  { id: T.de2, has: "tìm trên mạng được bốn trang và ghi vào bảng ở hình", right: (q) => {
    const B = docBang(q.svg);
    assert.ok(B.dam === 0 && B.o[0].join("|") === "STT|Trang web|Năm đăng", "bảng: hàng tiêu đề STT, Trang web, Năm đăng");
    const h = B.o.slice(1).map((r, i) => { assert.equal(+r[0], i + 1, "số thứ tự tăng dần"); assert.ok(NGUON[r[1]], "bảng loại nguồn có " + r[1]); return { ten: r[1], nam: +r[2] }; });
    const loai = (k) => NGUON[h[k - 1].ten];
    return q.o.map((s) => { let m;
      if ((m = s.match(/^Về số học sinh bị cận thị trong cả nước, nguồn (\d) đáng tin cậy hơn nguồn (\d)$/))) return TIN_CAY[loai(+m[1])] > TIN_CAY[loai(+m[2])];
      if ((m = s.match(/^Nguồn (\d) có thể nói quá lợi ích của kính vì đó là trang bán hàng$/))) return loai(+m[1]) === "bán hàng";
      if ((m = s.match(/^Nguồn (\d) có thông tin mới nhất trong bốn nguồn$/))) return h[+m[1] - 1].nam === Math.max(...h.map((x) => x.nam));
      if ((m = s.match(/^Nguồn (\d) đăng sau nguồn (\d) nên chắc chắn đáng tin hơn$/))) { // năm đăng không làm nguồn tin đáng tin hơn (tr. 12–13)
        assert.ok(h[+m[1] - 1].nam > h[+m[2] - 1].nam, "ý về năm đăng: nguồn đầu đăng sau thật"); return TIN_CAY[loai(+m[1])] > TIN_CAY[loai(+m[2])]; }
      return assert.fail("không đọc được ý: " + s); }); } },
  // Công nghệ: Đề 1
  { id: C.de1, has: "nét liền đậm rộng", right: (q) => { const [d] = soCua(/nét liền đậm rộng (\d+(?:,\d+)?) mm/, q.q);
    assert.ok(RONG_NET.includes(d) && RONG_NET.includes(d / 2), "chiều rộng nét đậm, nét mảnh có trong dãy của tiêu chuẩn"); return d / 2; } },
  { id: C.de1, has: "tờ giấy khổ A4 đặt đứng", right: (q) => { const k = docKhungA4(q.svg);
    assert.ok(k.rong === KHO_A4[1] && k.cao === KHO_A4[0], "tờ A4 đặt đứng: rộng 210, cao 297");
    assert.deepEqual(k.le, LE_KHUNG, "lề của khung bản vẽ đúng tiêu chuẩn: trái 20 mm, các lề khác 10 mm");
    return k.rong - k.le.trai - k.le.phai; } },
  { id: C.de1, has: "vật thể ghép từ hai khối đơn giản", right: (q) => { const v = docBaHinh(q.svg);
    assert.ok(v.dung.bao === "đa giác" && v.canh && v.canh.bao === "đa giác" && v.bang.bao === "chữ nhật" && Object.keys(v.nhan).length === 0, "hình chiếu đứng, cạnh là đa giác; hình chiếu bằng là hình chữ nhật; không có nhãn");
    assert.ok(v.dung.diem.length === 8 && v.canh.diem.length === 8, "hình chiếu đứng, cạnh: hình chữ nhật nhỏ đặt giữa trên hình chữ nhật lớn");
    assert.ok(v.bang.tron.length === 1 && v.bang.tron[0].k === "thay" && close(v.bang.tron[0].cx, v.bang.w / 2) && close(v.bang.tron[0].cy, v.bang.h / 2), "hình chiếu bằng có một đường tròn thấy ở giữa");
    const tren = (h) => { const y0 = Math.min(...h.diem.map((p) => p[1])), xs = h.diem.filter((p) => close(p[1], y0)).map((p) => p[0]); return Math.max(...xs) - Math.min(...xs); };
    assert.ok(close(tren(v.dung), 2 * v.bang.tron[0].r, 0.01) && close(tren(v.canh), 2 * v.bang.tron[0].r, 0.01), "phần trên rộng bằng đường kính đường tròn ở hình chiếu bằng: khối trụ đặt đứng");
    assert.ok(v.dung.thay.length === 1 && v.canh.thay.length === 1, "chỗ khối trụ đặt lên khối hộp là một cạnh thấy");
    return "Khối hộp chữ nhật và khối trụ"; } },
  { id: C.de1, has: "hình chiếu đứng là tam giác cân với cạnh đáy", right: (q) => { const [a] = soCua(/cạnh đáy (\d+) mm, chiều cao (?:\d+) mm/, q.q);
    // Công nghệ 8, tr. 16: hình nón đặt đứng có hình chiếu đứng là tam giác cân, hình chiếu bằng là hình tròn đường kính bằng cạnh đáy tam giác
    assert.ok(/hình chiếu bằng là một hình tròn/.test(q.q)); return a; } },
  { id: C.de1, has: "ống bạc có lỗ suốt dọc trục", right: (q) => { const K = docKichThuoc(q.svg, { oDai: true, nhieuNet: true });
    const oo = K.kt.filter((k) => k.kieu === "Ø").sort((a, b) => b.v - a.v), dai = K.kt.filter((k) => k.kieu === "dài");
    assert.ok(oo.length === 2 && oo.every((k) => k.huong === "đứng") && dai.length === 1 && dai[0].huong === "ngang", "ống: hai đường kính, một chiều dài");
    const PG = tags(q.svg, "polygon").filter((p) => p["stroke-width"] === "2").map(diem); assert.equal(PG.length, 1, "một đường bao");
    const ys = PG[0].map((p) => p[1]), xs = PG[0].map((p) => p[0]);
    assert.ok(close(oo[0].a[1], Math.min(...ys)) && close(oo[0].b[1], Math.max(...ys)) && close(dai[0].a[0], Math.min(...xs)) && close(dai[0].b[0], Math.max(...xs)), "đường kính ngoài, chiều dài ghi đúng đường bao");
    const kd = tags(q.svg, "line").filter((l) => l["stroke-dasharray"] === "5 3").map((l) => num(l, "y1")).sort((a, b) => a - b);
    assert.ok(kd.length === 2 && close(kd[0], oo[1].a[1]) && close(kd[1], oo[1].b[1]), "hai nét đứt (đường bao của lỗ) đúng chỗ đường kính lỗ");
    return (oo[0].v - oo[1].v) / 2; } },
  { id: C.de1, has: "Sắp xếp bốn việc đầu tiên", right: () => DOC_LAP },
  { id: C.de1, has: "số chi tiết làm bằng thép", right: (q) => { const B = docBang(q.svg), c = B.o[0].indexOf("Số lượng"), v = B.o[0].indexOf("Vật liệu");
    assert.ok(B.dam === 0 && B.o[0][0] === "STT" && c > 0 && v > 0, "bảng kê: hàng đầu là tiêu đề có cột Số lượng, Vật liệu");
    B.o.slice(1).forEach((h, i) => assert.equal(h[0], String(i + 1), "số thứ tự tăng dần"));
    assert.ok(B.o.slice(1).some((h) => h[v] !== "Thép"), "có chi tiết không làm bằng thép");
    return sum(B.o.slice(1).filter((h) => h[v] === "Thép").map((h) => +h[c])); } },
  { id: C.de1, has: "ốp len chân tường quanh phòng khách", right: (q) => { const p = docMatBang(q.svg).phong.find((x) => x.ten === "Phòng khách");
    assert.ok(p && /không trừ chỗ cửa/.test(q.q), "mặt bằng có phòng khách; đề bài nói không trừ chỗ cửa");
    return (2 * (p.dai + p.rong)) / 1000; } }, // len chạy quanh phòng: chu vi, đổi milimét ra mét
  { id: C.de1, has: "bánh 2 ở giữa là bánh trung gian", right: (q) => { const g = docBanhRang(q.svg), [n1] = soCua(/bánh dẫn, quay (\d+) vòng\/phút/, q.q);
    assert.deepEqual(g.banh.map((b) => b.ten), ["Bánh 1", "Bánh 2", "Bánh 3"], "ba bánh ghi Bánh 1, Bánh 2, Bánh 3 từ trái sang");
    let n = n1; g.banh.slice(1).forEach((b, i) => { n = (n * g.banh[i].Z) / b.Z; }); // mỗi cặp: n1/n2 = Z2/Z1 (Công nghệ 8, tr. 39)
    assert.ok(q.x.includes(`${g.banh[0].Z} : ${g.banh[1].Z}`) && q.x.includes(`${g.banh[1].Z} : ${g.banh[2].Z}`), "lời giải tính qua từng cặp bánh đúng số răng trên hình");
    return n; } },
  // Công nghệ: Đề 2
  { id: C.de2, has: "tấm phẳng có lỗ tròn", right: (q) => { const K = docKichThuoc(q.svg);
    const L = K.kt.find((k) => k.kieu === "dài" && k.huong === "ngang"), H = K.kt.find((k) => k.kieu === "dài" && k.huong === "đứng"), O = K.kt.find((k) => k.kieu === "Ø");
    assert.ok(K.kt.length === 3 && L && H && O && O.tron, "tấm: chiều dài, chiều cao và đường kính lỗ (đường kích thước qua tâm đường tròn)");
    return q.o.map((s) => { let m;
      if ((m = s.match(/^Lỗ tròn có bán kính (\d+) mm$/))) return O.v / 2 === +m[1];
      if ((m = s.match(/^Các số (.+) trên hình có đơn vị là (xentimét|milimét)$/))) {
        assert.deepEqual(m[1].split(", ").map(Number).sort((a, b) => a - b), K.kt.map((k) => k.v).sort((a, b) => a - b), "ý nhắc đúng các số trên hình");
        return m[2] === "milimét"; } // Công nghệ 8, tr. 9: dùng milimét làm đơn vị đo kích thước dài, không ghi đơn vị trên bản vẽ
      if ((m = s.match(/^Chiều dài của tấm lớn hơn chiều rộng (\d+) mm$/))) return L.v - H.v === +m[1];
      if (s === "Đường kích thước của lỗ được vẽ đi qua tâm đường tròn") return O.tron;
      return assert.fail("không đọc được ý: " + s); }); } },
  { id: C.de2, has: "Vật thể ấy có hình dạng gì", right: (q) => { const v = docBaHinh(q.svg);
    assert.ok(v.canh && Object.keys(v.nhan).length === 0, "ba hình chiếu, không có nhãn");
    const d = v.bang.diem, c = [0, 1, 2].map((i) => Math.hypot(d[i][0] - d[(i + 1) % 3][0], d[i][1] - d[(i + 1) % 3][1]));
    assert.ok(v.bang.bao === "tam giác" && c.every((x) => close(x, c[0], 0.05)), "hình chiếu bằng là tam giác đều");
    assert.ok(v.dung.thay.length === 1 && close(v.dung.thay[0][0], v.dung.w / 2) && close(v.dung.thay[0][2], v.dung.w / 2) && !v.canh.thay.length, "hình chiếu đứng có cạnh bên ở giữa; hình chiếu cạnh không có nét bên trong");
    return KHOI(v); } },
  { id: C.de2, has: "trục của thanh song song với mặt phẳng hình chiếu đứng", right: (q) => { const [D, Ld] = soCua(/đường kính (\d+) mm, dài (\d+) mm/, q.q);
    assert.ok(/đặt nằm ngang/.test(q.q) && /Hình chiếu cạnh/.test(q.q));
    // trục nằm ngang, song song với mặt phẳng hình chiếu đứng: nhìn từ trái sang dọc theo trục thấy mặt đáy tròn (hình chiếu đứng, bằng: hình chữ nhật Ld × D)
    assert.ok(q.o.includes(`Hình chữ nhật ${Ld} mm × ${D} mm`), "có lựa chọn là hình chiếu đứng, bằng của thanh");
    return `Hình tròn đường kính ${D} mm`; } },
  { id: C.de2, has: "Con lăn được vẽ trong bản vẽ chi tiết ở hình", right: (q) => { const [p1, p2] = phan(q.svg), K = docKichThuoc(p1, { oDai: true, nhieuNet: true }), B = docBang(p2);
    const o = {}; B.o.forEach((h) => { for (let i = 0; i + 1 < h.length; i += 2) o[h[i]] = h[i + 1]; });
    const oo = K.kt.filter((k) => k.kieu === "Ø").sort((a, b) => b.v - a.v), L = K.kt.filter((k) => k.kieu === "dài");
    assert.ok(oo.length === 2 && L.length === 1 && o["Tên gọi"] === "CON LĂN" && o["Vật liệu"], "con lăn: hai đường kính, một chiều dài; khung tên ghi tên gọi, vật liệu");
    return q.o.map((s) => { let m;
      if ((m = s.match(/^Con lăn được làm bằng (\S+)$/))) return o["Vật liệu"].toLowerCase() === m[1];
      if ((m = s.match(/^Chiều dài toàn bộ của con lăn là (\d+) mm$/))) return L[0].v === +m[1];
      if ((m = s.match(/^Lỗ ở giữa con lăn có bán kính (\d+) mm$/))) return oo[1].v / 2 === +m[1];
      if (s === "Đường kính ngoài của con lăn lớn hơn chiều dài của nó") return oo[0].v > L[0].v;
      return assert.fail("không đọc được ý: " + s); }); } },
  { id: C.de2, has: "có lòng trong đủ chứa bộ giá treo", right: (q) => { const [d, r, c] = soCua(/ghi: dài (\d+), rộng (\d+), cao (\d+)/, q.q);
    return lc(q, (o) => { const m = o.match(/^Hộp dài (\d+), rộng (\d+), cao (\d+)$/); assert.ok(m, "lựa chọn ghi kích thước hộp: " + o); return +m[1] >= d && +m[2] >= r && +m[3] >= c; }); } },
  { id: C.de2, has: "Từ mặt đất đến đỉnh mái", right: (q) => { const [a, b, c] = soCua(/nền cao (\d[\d ]*), tường cao (\d[\d ]*), mái cao (\d[\d ]*) \(milimét\)/, q.q);
    return (a + b + c) / 1000; } },
  { id: C.de2, has: "Hình là một bộ truyền động đai", right: (q) => { const g = docDai(q.svg), [n1] = soCua(/bánh dẫn quay (\d+) vòng\/phút/, q.q);
    const [dan, bi] = ["Bánh dẫn", "Bánh bị dẫn"].map((t) => g.banh.find((b) => b.ten === t));
    const n2 = (n1 * dan.D) / bi.D, i = n1 / n2; // Công nghệ 8, tr. 38: i = n1/n2 = D2/D1
    const nho = dan.D < bi.D ? n1 : n2, lon = dan.D < bi.D ? n2 : n1;
    return q.o.map((s) => { let m;
      // dây mắc chéo: hai bánh quay ngược chiều; dây mắc thẳng: cùng chiều (tr. 37)
      if ((m = s.match(/^Dây đai mắc (chéo|thẳng) nên bánh bị dẫn quay (ngược chiều|cùng chiều) với bánh dẫn$/))) return (m[1] === "chéo") === g.cheo && (m[2] === "ngược chiều") === g.cheo;
      if ((m = s.match(/^Bánh bị dẫn quay (\d+) vòng\/phút$/))) return close(+m[1], n2);
      if ((m = s.match(/^Tỉ số truyền của bộ truyền là i = (\d+(?:,\d+)?)$/))) return close(val(m[1]), i);
      if (s === "Bánh đai nhỏ hơn quay chậm hơn bánh đai lớn") return nho < lon;
      return assert.fail("không đọc được ý: " + s); }); } }
];
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong hai kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0];
  if (typeof want === "number") assert.ok(typeof got === "number" && close(got, want, 1e-6), at + ": đáp án " + got + ", tính được " + want);
  else assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  if (q.type === "num") { const w = String(Math.round(want * 1e6) / 1e6).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " "); assert.ok(coCum(q.x, w), at + ": lời giải ghi kết quả " + w); }
  checked.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải được tính lại ở trên; hình nào cũng được đọc lại
kho.filter((q) => q.type === "num" || q.svg || q.type === "order" || q.type === "match").forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg) || (GHEP.has(q.svg) && GHEP.get(q.svg).every((p) => daDoc.has(p))), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.ok(MON.every((s) => s.from.every((id) => s.kho.some((q) => q.src === id && q.svg))), "đề cố định nào cũng có câu có hình");

/* ---------- chữ, lời dặn ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// tên nhân vật của sách Tin học 8 (An, Minh, Khoa): không dùng làm tên người trong câu (“An toàn” không phải tên)
const TEN_SACH = ["An", "Minh", "Khoa"];
// số bốn chữ số viết liền ở câu Tin học: năm (trục thời gian, bảng kết quả tìm kiếm) và tên máy IBM 7090
const SO_LIEN = new Set([1945, 1955, 1960, 1965, 1974, 1980, 1990, 2011, 2017, 2024, 2025, 7090]);
kho.forEach((q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []).forEach((s) => {
  const at = ten.get(q) + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy|thỏa|kỹ|lý)(?![\p{L}])/iu.test(s), at + ": dấu thanh, chữ kiểu sách (hoá, khoẻ, kĩ, lí)");
  TEN_SACH.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}]| toàn)`, "u").test(s), at + ": tên nhân vật của sách “" + t + "”"));
  (s.match(/(?<![\d,])\d{4,}(?![\d,])/g) || []).forEach((x) => assert.ok(T.kho.includes(q) && SO_LIEN.has(+x), at + ": số từ 1 000 ngăn hàng nghìn bằng khoảng trắng (chỉ năm, tên máy viết liền): " + x));
  assert.ok(!/\d\.\d/.test(s), at + ": dấu phẩy thập phân");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
  if (C.kho.includes(q)) {
    assert.ok(!/(?<![\p{L}])(?:khoan|thanh răng|vít me)(?![\p{L}])/iu.test(s), at + ": sách Công nghệ 8 in năm 2026 không dạy khoan, bánh răng – thanh răng");
    assert.ok(!/i\s*=\s*n2|i\s*=\s*Z1\s*[:/]|i\s*=\s*D1\s*[:/]|Z1\s*:\s*Z2\s*=\s*i/.test(s), at + ": tỉ số truyền theo công thức của sách in năm 2026 (i = n1/n2 = Z2/Z1)");
  }
}));
// lời dặn: các bài theo mục lục sách in năm 2026, số câu mỗi bài, mỗi chương đúng như hai đề, nhắc phần trường có thể kiểm tra khác (Tin học Bài 5,
// Công nghệ chỉ Chương I), công thức tỉ số truyền; không có câu về đề chung của Sở (lớp 8 không thuộc Thông tư 89/2026)
const BAI = {
  [T.m]: ["Bài 1 Lược sử công cụ tính toán", "Bài 2 Thông tin trong môi trường số", "Bài 3 Thực hành: Khai thác thông tin số", "Bài 4 Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số",
    "Bài 5 (bảng tính)"],
  [C.m]: ["Chương I Vẽ kĩ thuật", "Bài 1 Một số tiêu chuẩn trình bày bản vẽ kĩ thuật", "Bài 2 Hình chiếu vuông góc", "Bài 3 Bản vẽ chi tiết", "Bài 4 Bản vẽ lắp", "Bài 5 Bản vẽ nhà",
    "Chương II Cơ khí", "Bài 6 Vật liệu cơ khí", "Bài 7 Truyền và biến đổi chuyển động", "i = n1 : n2"]
};
MON.forEach((s) => s.from.forEach((id) => {
  const note = bank(id).note;
  BAI[s.m].forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
  assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
  assert.ok(new RegExp(`Mỗi đề ${bank(id).n} câu`).test(note), id + ": lời dặn ghi số câu của đề");
  const dem1 = (t) => bank(id).questions.filter((q) => q.topic === t).length, TT = Object.keys(bank(s.pool).pool.matrix);
  if (s === T) {
    assert.ok(/thì ôn thêm đề cuối kì I\.$/.test(note), id + ": lời dặn nhắc ôn đề cuối kì I khi trường kiểm tra cả Bài 5");
    assert.ok(note.includes(`Bài 1 có ${dem1(TT[0])} câu, Bài 2 và Bài 3 có chung ${dem1(TT[1])} câu, Bài 4 có ${dem1(TT[2])} câu`), id + ": lời dặn ghi đúng số câu mỗi bài");
  } else {
    const c1 = sum(TT.slice(0, 5).map(dem1)), c2 = sum(TT.slice(5).map(dem1));
    assert.ok(note.includes(`${c1} câu Chương I, ${c2} câu Bài 6–7`) && /thì bỏ qua các câu Bài 6–7\.$/.test(note), id + ": lời dặn ghi số câu mỗi chương, nhắc bỏ Bài 6–7 khi trường chỉ kiểm tra Chương I");
  }
}));

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "ý nào", "hình là"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
MON.forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = s.kho, N = p.n, de = s.from.map((id) => bank(id).questions);
  // chữ chủ đề đúng chữ các chủ đề đầu của kho cuối kì I cùng môn (Bài 1–4, Bài 1–7 là các bài đầu của sách), theo thứ tự của kho đó
  const T1 = Object.keys(bank(s.ck1).pool.matrix), TT = Object.keys(M);
  assert.deepEqual(TT, T1.slice(0, TT.length), s.pool + ": chủ đề phải đúng chữ, đúng thứ tự các chủ đề đầu của kho cuối kì I: " + TT.filter((t) => !T1.includes(t)).join("; "));
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  const b = Math.round(0.4 * N), h = Math.round(0.32 * N);
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [b, h, N - b - h], s.pool + ": ma trận 40% Biết, 32% Hiểu, 28% Vận dụng");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], TT, `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
    assert.ok(d.some((q) => q.type === "tf4") && d.some((q) => q.type === "num" || q.type === "fill"), `${s.pool}: Đề ${i + 1} có câu đúng/sai 4 ý và câu trả lời ngắn`);
    assert.ok(d.every((q) => ["mc", "tf4", "num", "fill", "match", "order"].includes(q.type)), `${s.pool}: Đề ${i + 1} chỉ có dạng câu của khung Công văn 7991 (không tự luận)`);
    // đáp án đúng là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba, cả hai không dưới một phần sáu số câu nhiều lựa chọn của đề
    const mcs = d.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f([...q.o[0]].length, [...o].length));
    const dai = mcs.filter((q) => hon(q, (a, x) => a > x)).length, ngan = mcs.filter((q) => hon(q, (a, x) => a < x)).length;
    assert.ok(dai * 3 <= mcs.length && ngan * 3 <= mcs.length, `${s.from[i]}: đáp án đúng dài nhất ở ${dai}, ngắn nhất ở ${ngan} trên ${mcs.length} câu nhiều lựa chọn`);
    assert.ok((dai + ngan) * 6 >= mcs.length, `${s.from[i]}: đáp án đúng dài nhất hay ngắn nhất ở ${dai + ngan}/${mcs.length} câu nhiều lựa chọn, cần từ một phần sáu`);
  });
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  TT.forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
    assert.ok((`chu-de:8:${s.file.replace(/^8-|\.js$/g, "")}:` + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t);
  });
  const tf4 = K.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 4, s.pool + ": ít nhất 4 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Math.max(...Object.values(kieu)) <= Math.ceil(tf4.length / 3), s.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp nhiều quá: " + JSON.stringify(kieu));
  const mc = K.filter((q) => q.type === "mc");
  // đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2, N22)
  mc.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
  // ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  mc.forEach((q) => { const dau = (o) => o.split(" ")[0].toLowerCase(), d = q.o.slice(1).map(dau); assert.ok(!(d.every((x) => x === d[0]) && dau(q.o[0]) !== d[0]), "ba lựa chọn sai cùng mở đầu “" + d[0] + "”: " + q.q.slice(0, 50)); });
  // đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó
  K.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => { if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); });
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 7, lớp 9 (Rút ra N25, như tests/tin-congnghe7-gk1.js): đề bài cùng các lựa chọn có từ
  // một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(s.lop.every((f) => cu.some((e) => e.f === f)) && s.cu.every((d) => cu.some((e) => e.at.startsWith(d))), s.pool + ": có kho lớp 7, lớp 9 và các kho lớp 8 khác cùng môn để so");
    const gan = [];
    K.forEach((q) => { const c = capAm(q); cu.forEach((e) => {
      const chung = [...c].filter((x) => e.c.has(x)).length;
      if (chung / Math.min(c.size, e.c.size) >= 0.5) gan.push(`${e.at} ~ ${ten.get(q)} “${q.q.slice(0, 50)}”: ${[...c].filter((x) => e.c.has(x)).join(", ")}`);
    }); });
    assert.deepEqual(gan, [], s.pool + ": gần trùng câu của kho cũ:\n" + gan.join("\n"));
  }
  const seen = new Set();
  for (let k = 0; k < 12 * K.length; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, N);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, K.length, s.pool + ": rút thử nhiều lần phải gặp đủ câu của kho");
  // học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó
  s.from.forEach((lam) => {
    const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, N);
      assert.ok(d.questions.every((q) => q.src !== lam), `${s.pool}: đã làm hết ${lam} thì không rút lại câu của đề đó`);
    }
  });
});

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
MON.forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

// tên riêng nhiều chữ như sách: mỗi tên tính là một từ
const GOP = ["blaise pascal", "charles babbage", "john von neumann", "von neumann", "claude shannon", "howard aiken", "harvard mark i", "gottfried leibniz",
  "ibm 7090", "viet nam", "ha noi"].sort((a, b) => b.length - a.length);
// cụm chung của môn (tên bài như sách, thuật ngữ, cách hỏi chung): không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Lược sử công cụ tính toán", "Thông tin trong môi trường số", "Thực hành: Khai thác thông tin số",
  "Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số", "Sử dụng bảng tính giải quyết bài toán thực tế", "Chương I Vẽ kĩ thuật", "Chương II Cơ khí",
  "Một số tiêu chuẩn trình bày bản vẽ kĩ thuật", "Hình chiếu vuông góc", "Bản vẽ chi tiết", "Bản vẽ lắp", "Bản vẽ nhà", "Vật liệu cơ khí",
  "Truyền và biến đổi chuyển động", "phương pháp chiếu góc thứ nhất", "cơ cấu tay quay con trượt", "cơ cấu tay quay thanh lắc", "Mạch tích hợp cỡ rất lớn",
  "Mạch tích hợp cỡ siêu lớn", "Đèn điện tử chân không", "thế hệ máy tính điện tử", "công nghệ kĩ thuật số", "mặt phẳng hình chiếu"].sort((a, b) => b.length - a.length);
/* ---------- với kho cuối kì I cùng môn, câu cùng chủ đề (đề “Ôn chủ đề” rút chung): đề bài khác, không chung chuỗi 6 từ (trừ câu hỏi chung
   “Mỗi ý sau đúng hay sai”); đáp án khác ---------- */
const CK1 = {}; // mã pool → câu của kho cuối kì I cùng môn ở các chủ đề của kho này
MON.forEach((s) => {
  const TT = Object.keys(bank(s.pool).pool.matrix), b1 = bank(s.ck1);
  CK1[s.pool] = b1.questions.filter((p) => TT.includes(p.topic));
  CK1[s.pool].forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/8-ck1-/, "-ck1-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
});
{
  // cụm chung của môn (TU_CHUNG: tên bài, thuật ngữ như “cơ cấu tay quay thanh lắc”) không tính, như chuỗi 6 từ cùng file của tests/soat-nhap.js
  const tuThuong = (s) => { let t = String(s).normalize("NFC").toLowerCase(); TU_CHUNG.forEach((c) => { t = t.split(c.toLowerCase()).join(" | "); });
    return t.replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean); };
  const chuoiTu = (s, k) => { const w = tuThuong(s), r = []; for (let i = 0; i + k <= w.length; i++) if (!w.slice(i, i + k).includes("|")) r.push(w.slice(i, i + k).join(" ")); return r; };
  MON.forEach((s) => s.kho.forEach((q) => CK1[s.pool].filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + ten.get(p) + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(goc(q.q), goc(p.q), at + "đề bài trùng câu của kho cuối kì I");
    const c6 = chuoiTu(q.q, 6).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho cuối kì I: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(goc(q.o[0]), goc(p.o[0]), at + "đáp án trùng câu của kho cuối kì I");
    if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), at + "đáp án số trùng câu của kho cuối kì I");
  })));
}

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-gk1.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung hai đề, đề “Ôn chủ
   đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung, hai chiều) và với lời dặn. Đáp án là
   số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); câu sắp xếp: câu kia có hai bước
   liền nhau; chữ trong hình của câu kia cũng tính. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm) có ở câu kia thì chỉ in ra khi chạy với
   DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của hai môn mà tests/soat-nhap.js không coi là lộ đáp án. ---------- */
const CUM_CHUNG = ["thế hệ thứ", "máy tính điện", "tính điện tử", "thông tin số", "công nghệ kĩ", "nghệ kĩ thuật", "kĩ thuật số", "bài trình chiếu",
  "độ tin cậy", "đáng tin cậy", "hình chiếu đứng", "hình chiếu bằng", "hình chiếu cạnh", "mặt phẳng hình", "phẳng hình chiếu", "bản vẽ chi", "vẽ chi tiết",
  "bản vẽ lắp", "bản vẽ nhà", "bánh bị dẫn", "đĩa bị dẫn", "truyền động đai", "truyền động xích", "truyền động bánh", "động bánh răng", "cơ cấu tay",
  "cấu tay quay", "tay quay con", "quay con trượt", "tay quay thanh", "quay thanh lắc", "của chi tiết", "kích thước chung", "ghi kích thước",
  "kích thước lắp", "thước lắp ráp", "khung bản vẽ", "khung tên", "kim loại đen", "kim loại màu", "phi kim loại", "vòng mỗi phút", "chiều kim đồng",
  "kim đồng hồ", "sản phẩm số", "tỉ số truyền"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const chuDo = (q) => (q.note ? [q.q] : chu(q).concat(q.svg ? [chuHinh(q.svg)] : []));
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const lien = q.type === "order" ? q.o.slice(1).map((o, k) => [q.o[k], o]) : [];
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const Cp = chuDo(p), Tp = Cp.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so.filter((x) => Cp.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => Tp.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      lien.filter(([a, b]) => Tp.some((t) => coCum(t, a.toLowerCase())) && Tp.some((t) => coCum(t, b.toLowerCase()))).forEach(([a, b]) => lo.push(at + a + " | " + b));
      cum.filter((s) => Tp.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const loAll = [], chuAll = [];
MON.forEach((s) => {
  const ck = CK1[s.pool], laKho = new Set(s.kho);
  const notes = [...new Set(s.from.concat(s.pool).map((id) => bank(id).note).filter(Boolean))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.m + "-note" + (i + 1) }));
  const cungLuc = (p, q) => p.note || (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
  const r = doLo(s.kho.concat(ck, notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-gk1-tin-congnghe): câu kia không cho biết điều câu này hỏi
const DA_XEM = [
  // Bàn tính: lựa chọn sai của câu kho cuối kì I (Babbage), không nói bàn tính có từ trước Công nguyên
  "tin-ck1-de2#1 → tin-de1#1: Bàn tính", "tin8-ck1-de2#1 → tin8-gk1-de1#1: bàn tính",
  // Giáo dục: lựa chọn sai của câu kho cuối kì I (mã QR ở chợ: kinh tế)
  "tin-ck1-de1#4 → tin-de2#6: Giáo dục", "tin8-ck1-de1#4 → tin8-gk1-de2#6: giáo dục",
  // Thế hệ thứ ba: các câu kia nói linh kiện, thiết bị vào ra, mốc năm của thế hệ thứ ba, không nói bộ nhớ lõi từ, băng từ, đĩa từ và kích thước máy
  "tin-ck1-de1#3 → tin-de2#8: Thế hệ thứ ba", "tin-ck1-de2#2 → tin-de2#8: Thế hệ thứ ba", "tin-ck1-de2#4 → tin-de2#8: Thế hệ thứ ba", "tin-de1#7 → tin-de2#8: Thế hệ thứ ba",
  "tin8-ck1-de1#3 → tin8-gk1-de2#8: hệ thứ ba", "tin8-ck1-de2#2 → tin8-gk1-de2#8: hệ thứ ba", "tin8-ck1-de2#4 → tin8-gk1-de2#8: hệ thứ ba",
  "tin8-gk1-de1#7 → tin8-gk1-de2#8: hệ thứ ba",
  // Hình trụ, Hình nón, Hình lăng trụ…: tên khối ở đề bài, ở lựa chọn sai của câu kia; câu kia không nói khối đó tạo ra thế nào, ba hình chiếu ra sao
  "congnghe8-gk1-de1#7 → congnghe8-ck1-de1#5: hình trụ", "congnghe8-gk1-de2#8 → congnghe8-ck1-de1#5: hình trụ",
  "congnghe8-ck1-de1#5 → congnghe8-gk1-de2#4: hình nón", "congnghe8-ck1-de2#4 → congnghe8-gk1-de2#4: hình nón", "congnghe8-gk1-de1#6 → congnghe8-gk1-de2#4: hình nón",
  "congnghe8-gk1-de2#4 → congnghe8-gk1-de2#7: hình lăng trụ", "congnghe8-gk1-de2#4 → congnghe8-gk1-de2#7: tam giác đều",
  "congnghe8-gk1-de2#4 → congnghe8-ck1-de2#4: hình lăng trụ", "congnghe8-ck1-de2#4 → congnghe8-gk1-de2#7: hình lăng trụ",
  "congnghe8-gk1-de2#7 → congnghe8-ck1-de2#4: hình lăng trụ", "congnghe8-ck1-de2#6 → congnghe8-gk1-de2#7: tam giác đều",
  "congnghe8-gk1-de2#7 → congnghe8-ck1-de2#6: tứ giác đều",
  "congnghe8-gk1-de2#5 → congnghe8-gk1-de2#4: hình nón", "congnghe8-gk1-de2#4 → congnghe8-gk1-de2#5: hình cầu", "congnghe8-gk1-de2#6 → congnghe8-gk1-de2#5: hình cầu",
  "congnghe8-ck1-de1#5 → congnghe8-gk1-de2#5: hình cầu", "congnghe8-gk1-de2#5 → congnghe8-ck1-de1#5: hình trụ",
  // Giá đỡ: lựa chọn sai của câu tay quay thanh lắc ở kho cuối kì I, không nói xi lanh ứng với bộ phận nào
  "congnghe8-ck1-de1#19 → congnghe8-gk1-de1#24: giá đỡ",
  // Chất dẻo: các câu kia nói chất dẻo làm từ gì, là phi kim loại, nhẹ, không gỉ, chịu nhiệt; không nói chất dẻo ít bị hoá chất tác dụng (điều câu can nước
  // tẩy rửa cần để loại đồng: đồng cũng ít bị gỉ, dễ tạo hình)
  "congnghe8-gk1-de2#18 → congnghe8-gk1-de2#21: chất dẻo", "congnghe8-gk1-de2#20 → congnghe8-gk1-de2#21: chất dẻo",
  "congnghe8-ck1-de1#18 → congnghe8-gk1-de2#21: chất dẻo", "congnghe8-gk1-de1#19 → congnghe8-gk1-de2#21: chất dẻo",
  "congnghe8-gk1-de1#21 → congnghe8-gk1-de2#21: chất dẻo",
  // cùng các ý trên, dạng dòng của script này (đáp án đủ chữ)
  "congnghe-de1#7 → congnghe-ck1-de1#5: Hình trụ", "congnghe-de2#8 → congnghe-ck1-de1#5: Hình trụ",
  "congnghe-de1#6 → congnghe-de2#4: Hình nón", "congnghe-ck1-de1#5 → congnghe-de2#4: Hình nón", "congnghe-ck1-de2#4 → congnghe-de2#4: Hình nón",
  "congnghe-de2#5 → congnghe-de2#4: Hình nón", "congnghe-de2#4 → congnghe-de2#5: Hình cầu", "congnghe-de2#6 → congnghe-de2#5: Hình cầu",
  "congnghe-ck1-de1#5 → congnghe-de2#5: Hình cầu", "congnghe-de2#5 → congnghe-ck1-de1#5: Hình trụ",
  "congnghe-ck1-de1#19 → congnghe-de1#24: Giá đỡ",
  "congnghe-de1#19 → congnghe-de2#21: Chất dẻo", "congnghe-de1#21 → congnghe-de2#21: Chất dẻo", "congnghe-de2#18 → congnghe-de2#21: Chất dẻo",
  "congnghe-de2#20 → congnghe-de2#21: Chất dẻo", "congnghe-ck1-de1#18 → congnghe-de2#21: Chất dẻo",
  // Mặt phẳng nằm ngang: câu mặt bằng của ngôi nhà nói cắt nhà bằng mặt phẳng nằm ngang, không nói mặt phẳng hình chiếu bằng là mặt phẳng nào
  "congnghe-de2#16 → congnghe-de1#4: Mặt phẳng nằm ngang",
  // Cơ cấu tay quay con trượt: câu xi lanh – pít tông hỏi bộ phận tương ứng, không nói cơ cấu biến chuyển động quay thành chuyển động tịnh tiến
  "congnghe-de1#24 → congnghe-ck1-de2#22: Cơ cấu tay quay con trượt"];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 21”, hai ô sắp xếp liền nhau, lựa chọn đúng, chữ trong hình
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("Trang web có tên miền kết thúc bằng");
  assert.deepEqual(thu([tim("Máy cần khoảng bao nhiêu giây để tính giá trị biểu thức"), gia(khac, "Ví dụ: 3 × 6 + 3 × 1 = 21.")]), ["21"]);
  assert.deepEqual(thu([tim("Sắp xếp bốn việc đầu tiên"), gia(khac, "Hà đọc khung tên rồi đọc bảng kê.")]), ["Đọc khung tên | Đọc bảng kê"]);
  assert.deepEqual(thu([tim("Bộ nhớ chính của các máy tính điện tử thế hệ thứ nhất"), gia(khac, "Máy đời đầu nhớ bằng trống từ.")]), ["Trống từ"]);
  assert.deepEqual(thu([tim("vật thể ghép từ hai khối đơn giản"), Object.assign({}, khac, { svg: '<svg viewBox="0 0 300 20"><text x="5" y="15" font-size="13">Khối hộp chữ nhật và khối trụ</text></svg>' })]),
    ["Khối hộp chữ nhật và khối trụ"]);
}

/* ---------- bộ đọc hình tự thử với hình cố ý vẽ sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has));
  const truc = tim("trục thời gian của năm thế hệ").svg, bg = tim("tìm trên mạng được bốn trang").svg, a4 = tim("tờ giấy khổ A4 đặt đứng").svg, ghep = tim("vật thể ghép từ hai khối").svg;
  const ong = tim("ống bạc có lỗ suốt").svg, rang = tim("bánh 2 ở giữa là bánh trung gian").svg, dai = tim("Hình là một bộ truyền động đai").svg, lt = tim("Vật thể ấy có hình dạng gì").svg;
  assert.throws(() => docTrucTG(truc.replace(/>1974</, ">1975<")), /tỉ lệ/, "bộ đọc trục thời gian bắt năm ghi sai chỗ");
  assert.throws(() => docTrucTG(truc.replace(/<polygon [^>]*\/>/, "")), /mũi tên/, "bộ đọc trục thời gian bắt thiếu mũi tên");
  assert.throws(() => docBang(bg.replace(/<line [^>]*\/>/, "")), /kẻ hết|cao bằng/, "bộ đọc bảng bắt thiếu một đường kẻ");
  { // dời khung bản vẽ sang phải 4 đơn vị vẽ (5 mm): lề trái thành 25 mm, lề phải 5 mm
    const k = docKhungA4(a4), m = /<polygon points="([^"]*)" fill="none" stroke="ink" stroke-width="2"\/>/.exec(a4);
    const lech = a4.replace(m[1], m[1].split(" ").map((x) => { const [u, v] = x.split(",").map(Number); return u + 4 + "," + v; }).join(" "));
    assert.equal(k.le.trai, 20); assert.deepEqual([docKhungA4(lech).le.trai, docKhungA4(lech).le.phai], [25, 5], "bộ đọc khung bản vẽ đọc được lề trái, lề phải");
  }
  assert.throws(() => docKhungA4(a4.replace(/>297</, ">290<")), /tỉ lệ/, "bộ đọc khung bản vẽ bắt kích thước ghi sai tỉ lệ");
  { // dời đường bao của hình chiếu cạnh (đa giác ở xa bên phải nhất) xuống 4: không còn cùng hàng với hình chiếu đứng
    const x0 = (p) => Math.min(...p.split(" ").map((x) => +x.split(",")[0])), p = [...ghep.matchAll(/<polygon points="([^"]*)"/g)].map((m) => m[1]).sort((a, b) => x0(b) - x0(a))[0];
    const lech = ghep.replace(`points="${p}"`, `points="${p.split(" ").map((x) => { const [u, v] = x.split(",").map(Number); return u + "," + (v + 4); }).join(" ")}"`);
    assert.throws(() => docBaHinh(lech), /hình chiếu cạnh|mỗi nét/, "bộ đọc ba hình chiếu bắt hình chiếu cạnh lệch hàng");
  }
  assert.throws(() => docBaHinh(lt.replace(/stroke-width="2"\/>/, 'stroke-width="1.5"/>')), /nét lạ|đường bao/, "bộ đọc ba hình chiếu bắt nét vẽ sai loại");
  assert.throws(() => docKichThuoc(ong, { oDai: true, nhieuNet: true }) && docKichThuoc(ong.replace(/>Ø24</, ">Ø30<"), { oDai: true, nhieuNet: true }), /tỉ lệ/, "bộ đọc kích thước bắt giá trị sai tỉ lệ vẽ");
  assert.throws(() => docBanhRang(rang.replace(/>18 răng</, ">20 răng<")), /số răng/, "bộ đọc bánh răng bắt số răng ghi sai");
  { // dời bánh giữa sang phải 6: không còn ăn khớp với hai bánh bên cạnh
    const m = [...rang.matchAll(/<polygon points="([^"]*)"/g)][1][1], c = [...rang.matchAll(/<circle cx="([\d.]+)"/g)][1][1];
    const lech = rang.replace(m, m.split(" ").map((x) => { const [u, v] = x.split(",").map(Number); return Math.round((u + 6) * 100) / 100 + "," + v; }).join(" ")).replace(`<circle cx="${c}"`, `<circle cx="${Math.round((+c + 6) * 100) / 100}"`);
    assert.throws(() => docBanhRang(lech), /ăn khớp|dưới mỗi bánh/, "bộ đọc bánh răng bắt hai bánh không ăn khớp");
  }
  assert.throws(() => docDai(dai.replace(/>D2 = 80 mm</, ">D2 = 90 mm<")), /tỉ lệ/, "bộ đọc bộ truyền đai bắt đường kính ghi sai tỉ lệ");
  const mb = tim("ốp len chân tường quanh phòng khách").svg;
  assert.throws(() => docMatBang(mb.replace(/>3 900</, ">3 800<")), /tỉ lệ/, "bộ đọc mặt bằng bắt kích thước ghi sai tỉ lệ");
  assert.throws(() => docMatBang(mb.replace(/<rect [^>]*\/>/, "")), /lưới/, "bộ đọc mặt bằng bắt thiếu một phòng");
  assert.throws(() => docDai(dai.replace(/<line [^>]*\/>/, "")), /hai đoạn/, "bộ đọc bộ truyền đai bắt thiếu một đoạn dây đai");
  daDoc.clear();
}

/* ---------- không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho
   đó; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của các kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => {
  let t = String(s).normalize("NFC").toLowerCase(); // cụm chung bỏ không phân biệt hoa thường, như tests/soat-nhap.js
  TU_CHUNG.forEach((c) => { t = t.split(c.toLowerCase()).join(" | "); });
  t = " " + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9|]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").trim();
});
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const ra = []; khongDau(s).split("|").forEach((p) => { const w = p.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); }); return ra; };
MON.forEach((s) => {
  const cu = BANKS.filter((b) => s.cu.some((d) => b.id.startsWith(d))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(s.cu.every((d) => BANKS.some((b) => b.id.startsWith(d) && b.questions.length)), "có kho cuối kì I, giữa kì II, cuối năm để so: " + s.cu.join(", "));
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau).filter(Boolean);
  const deCu = cu.map((q) => " " + khongDau(q.q).replace(/\|/g, " ") + " "), dapCu = new Set(cu.flatMap(daCu));
  const trung = s.kho.flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cũ " + s.cu.join(", ") + ":\n" + [...new Set(trung)].join("\n"));
  s.kho.forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), `${ten.get(q)}: đáp án trùng đáp án của kho cũ: ${d}`)));
});

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans != null ? [].concat(q.ans).map(String) : [], q.l || [], q.r || [], q.svg ? [chuHinh(q.svg)] : []);
// chuỗi k từ của kho mới có trong một danh sách chữ [mã, chữ]: dựng tập chuỗi của kho một lần rồi quét từng chữ; chuỗi toàn số không tính
const soVoi = (ds, k) => {
  const cua = new Map();
  kho.forEach((q) => truong(q).forEach((s) => chuoi(s, k).filter((c) => !/^[\d ]+$/.test(c)).forEach((c) => { if (!cua.has(c)) cua.set(c, new Set()); cua.get(c).add(ten.get(q)); })));
  const bao = new Map();
  ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (cua.has(c)) { if (!bao.has(c)) bao.set(c, new Set()); bao.get(c).add(id); } } });
  return [...bao].flatMap(([c, ids]) => [...cua.get(c)].map((q) => `${q} ~ ${[...ids].join(", ")}: ${c}`));
};
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  assert.ok(["tin-hoc-8", "cong-nghe-8"].every((c) => SACH.some((f) => f.includes(path.join("lop-8", c)))), "OnUp-Book có Tin học 8, Công nghệ 8");
  const ds = SACH.map((f) => [path.basename(path.dirname(f)), fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + soVoi(ds, 6).join("\n"));
  assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
{
  const cua = new Set(MON.flatMap((s) => s.from.concat(s.pool)));
  const ds = BANKS.filter((b) => !cua.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => [b.id, [q.q, q.x].concat(q.o || [], q.ans != null ? [].concat(q.ans).map(String) : [], q.l || [], q.r || []).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).join(" | ")]));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + soVoi(ds, 5).join("\n"));
  assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n + " câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + MON.map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
