// Kiểm tra hai ngân hàng lớp 7 giữa kì I của Phiên N7-gk1-tin-congnghe: Tin học (data/banks/7-tin.js, Bài 1–5) và Công nghệ
// (data/banks/7-congnghe.js, Chương I Trồng trọt Bài 1–4), theo mẫu tests/tin-congnghe7-ck1.js (bộ đọc cây thư mục, sơ đồ các bước),
// tests/tin-congnghe7-gk2.js (bộ đọc bảng), tests/tin-congnghe9-gk1.js và tests/lsdl-gdcd7-gk1.js (so với kho cuối kì I). Mỗi ngân hàng = hai
// đề cố định trong from của đề ngẫu nhiên (cùng chia đúng ma trận) + đề ngẫu nhiên không có câu riêng; mã đề, số câu, số đề lấy từ danh mục
// (không ghi cứng). Kho giữa kì I dùng đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho).
// Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong hai kho, đúng đề ghi
// ở id); đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp, r theo l của câu nối). Tin học: đọc lại sơ đồ thiết bị gắn vào máy tính
// (ô “Máy tính” ở giữa, mỗi thiết bị một ô, đầu mũi tên chạm ô giữa là thông tin đi vào, chạm ô thiết bị là đi ra) và so với vai trò thiết bị
// theo bảng; đọc lại cây thư mục (mỗi bậc lùi vào 24, thư mục, tệp có phần mở rộng, đường nối từ ô cha) rồi đếm tệp bị xoá cùng một thư mục;
// đọc lại bảng số ảnh (hàng đầu tô bg, ô số căn phải) rồi cộng số ảnh đến lúc sao lưu; thứ tự cài máy, đăng ảnh, loại phần mềm theo bảng.
// Công nghệ: đọc lại lịch theo tháng (12 cột tháng, ô tô màu phủ trọn các tháng) rồi chọn tháng gieo để lúc ra quả tránh thời kì sâu hại;
// đọc lại sơ đồ các bước (ô từ trên xuống, mũi tên giữa hai ô liền nhau, ô “?”) và so với các bước bón phân thúc theo sách; số luống theo bề
// rộng vườn, số cây con theo khoảng cách, lượng phân bón lót, bón thúc, lượng thuốc pha; nhóm cây, bộ phận dùng theo bảng.
// Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải có kiểm tra ở đây; phạm vi Tin học, Công nghệ của kì thi gk1-l7.
// Rồi: chữ (dấu thanh kiểu sách: “hoá”, “khoẻ”, “luỹ”, “kĩ”, “lí”; số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; không đơn vị
// hành chính cũ; không dùng tên nhân vật của sách Tin học 6, 7, Công nghệ 6), lời dặn của đề (các bài theo mục lục, số câu mỗi bài đúng như
// đề, nhắc ôn đề cuối kì I khi trường kiểm tra cả bài sau, không có câu về đề chung của Sở), dạng câu (mỗi kho ít nhất 4 câu đúng/sai 4 ý,
// kiểu Đ/S không lặp quá một phần ba; mỗi đề cố định có câu đúng/sai 4 ý, câu trả lời ngắn và câu có hình; câu nối có một ô thừa, cặp nối
// không có chữ chung), mức độ và ma trận (chủ đề đúng chữ, đúng thứ tự các chủ đề đầu của kho cuối kì I, 10 – 8 – 7, hai đề chia đúng; chủ đề
// nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay
// ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu
// một chữ mà đáp án đúng không có; rút thử nhiều lần (đúng ma trận, không ghi chú, gặp đủ câu; đã làm hết một đề cố định thì rút toàn câu của
// đề kia); đề bài không trùng câu nào trong file, không gần trùng câu của các kho cùng môn (cả 6-tin.js, 8-tin.js, 6-congnghe.js,
// 8-congnghe.js và các kho lớp 7 khác).
// Cuối cùng: với kho cuối kì I cùng chủ đề: đề bài không chung chuỗi 6 từ, đáp án không trùng; không lặp kho cuối kì I, giữa kì II, cuối năm
// cùng môn (đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho đó, đáp án không trùng); dò lộ đáp án giữa mọi cặp câu của kho, giữa
// câu của kho với câu cùng chủ đề của kho cuối kì I (hai chiều) và với lời dặn (số ở vị trí kết quả, cả hai vế một cặp nối, hai ô sắp xếp liền
// nhau, chữ trong hình; đáp án bằng chữ in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM); có sách ở ../OnUp-Book (repo riêng tư) thì so mọi
// trường chữ, cả chữ trong hình, với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ)
// và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình và bộ dò lộ tự thử với hình, câu cố ý viết
// sai. CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/tin-congnghe7-gk1.js → in MATH OK.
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
const T = { m: "tin", ten: "Tin học", pool: "tin7-gk1-ngau-nhien", ck1: "tin7-ck1-ngau-nhien", file: "7-tin.js", lop: ["6-tin.js", "8-tin.js"],
  cu: ["tin7-ck1-", "tin7-gk2-", "tin7-ck2-"] };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe7-gk1-ngau-nhien", ck1: "congnghe7-ck1-ngau-nhien", file: "7-congnghe.js",
  lop: ["6-congnghe.js", "8-congnghe.js"], cu: ["congnghe7-ck1-", "congnghe7-gk2-", "congnghe7-ck2-"] };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "7-gk1-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 7 && b.subject === s.ten && b.minutes === 35, id + ": khối 7, môn " + s.ten + ", 35 phút"); });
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
{ // kì thi giữa học kì I lớp 7 gắn đủ sáu mã; phạm vi ghi Tin học Bài 1–5, Công nghệ Bài 1–4
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l7");
  assert.ok(ev && ev.grades.includes(7), "có kì thi gk1-l7 của khối 7");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "gk1-l7 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 1–5\./.test(ev.scope) && /Công nghệ: Bài 1–4\./.test(ev.scope), "phạm vi của gk1-l7 ghi Tin học: Bài 1–5, Công nghệ: Bài 1–4");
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
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const diem = (p) => p.points.trim().split(/\s+/).map((s) => s.split(",").map(Number)); // các đỉnh của một polygon
const daDoc = new Set(); // hình đã đọc lại bằng code
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length; // ước bề rộng dòng chữ (Noto Sans)
const khung = (svg) => { const v = attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ").map(Number); return { w: v[2], h: v[3] }; };
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)

/* Sơ đồ thiết bị gắn vào máy tính: một ô giữa (rect tô acc-soft viền acc) ghi “Máy tính” (chữ đậm ở giữa ô); mỗi thiết bị một ô (rect cao 34,
   tô surface viền line, tên ở giữa ô, vừa ô) ở bên trái hoặc bên phải ô giữa, không chồng lên ô giữa, nằm trong chiều cao của ô giữa; giữa mỗi
   ô thiết bị và ô giữa có một đoạn ngang (tô ink) và một tam giác (tô ink) cùng hàng với tâm ô thiết bị: đỉnh nhọn chạm cạnh ô giữa là thông
   tin đi vào máy tính, chạm cạnh ô thiết bị là đi ra; đoạn ngang nối từ cạnh kia tới đáy tam giác. Trả về [{ ten, chieu: "vào" | "ra" }]. */
const docVaoRa = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect"), TX = texts(svg), L = tags(svg, "line"), P = tags(svg, "polygon");
  assert.ok(K.w <= 320, "sơ đồ thiết bị rộng không quá 320");
  TX.forEach(coChu);
  const giua = R.filter((r) => r.fill === "acc-soft");
  assert.ok(giua.length === 1 && giua[0].stroke === "acc", "sơ đồ thiết bị: có đúng một ô giữa tô acc-soft viền acc");
  const g = { x: num(giua[0], "x"), y: num(giua[0], "y"), w: num(giua[0], "width"), h: num(giua[0], "height") };
  const tg = TX.filter((t) => +t.x > g.x && +t.x < g.x + g.w && +t.y > g.y && +t.y < g.y + g.h);
  assert.ok(tg.length === 1 && tg[0].t === "Máy tính" && tg[0]["font-weight"] === "700" && tg[0]["text-anchor"] === "middle" && close(+tg[0].x, g.x + g.w / 2) && rong(tg[0]) <= g.w - 8,
    "sơ đồ thiết bị: ô giữa ghi “Máy tính”, chữ đậm ở giữa ô");
  const tb = R.filter((r) => r !== giua[0]).map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height"), cy = y + h / 2;
    assert.ok(h === 34 && r.fill === "surface" && r.stroke === "line", "ô thiết bị cao 34, tô surface viền line");
    assert.ok(x >= 0 && x + w <= K.w && y + h <= K.h, "ô thiết bị nằm trong khung");
    const trai = x + w <= g.x, phai = x >= g.x + g.w;
    assert.ok(trai || phai, "ô thiết bị không chồng lên ô giữa");
    assert.ok(y >= g.y && y + h <= g.y + g.h, "ô thiết bị nằm trong chiều cao của ô giữa");
    const t = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.ok(t.length === 1 && t[0]["text-anchor"] === "middle" && close(+t[0].x, x + w / 2) && rong(t[0]) <= w - 8, "mỗi ô thiết bị một tên ở giữa ô, vừa ô");
    const a = trai ? x + w : x, b = trai ? g.x : g.x + g.w; // a: cạnh ô thiết bị quay về ô giữa; b: cạnh ô giữa quay về ô thiết bị
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const dt = L.filter((l) => num(l, "y1") === cy && num(l, "y2") === cy && l.stroke === "ink" && Math.min(num(l, "x1"), num(l, "x2")) >= lo && Math.max(num(l, "x1"), num(l, "x2")) <= hi);
    const tam = P.filter((p) => { const d = diem(p); return p.fill === "ink" && d.length === 3 && d.every(([px, py]) => px >= lo && px <= hi && Math.abs(py - cy) <= 8); });
    assert.ok(dt.length === 1 && tam.length === 1, "mỗi ô thiết bị một mũi tên nối với ô giữa: " + t[0].t);
    const d = diem(tam[0]), dinh = d.filter(([px, py]) => py === cy && d.filter(([qx]) => qx === px).length === 1);
    assert.ok(dinh.length === 1, "đầu mũi tên là tam giác có một đỉnh nhọn: " + t[0].t);
    const day = d.find(([px]) => px !== dinh[0][0])[0];
    assert.ok(d.filter(([px]) => px === day).length === 2, "đáy tam giác đứng thẳng: " + t[0].t);
    const chieu = dinh[0][0] === b ? "vào" : dinh[0][0] === a ? "ra" : assert.fail("đầu mũi tên chạm ô giữa hoặc ô thiết bị: " + t[0].t);
    const dau = chieu === "vào" ? a : b, hai = [num(dt[0], "x1"), num(dt[0], "x2")];
    assert.ok(hai.includes(dau) && hai.includes(day), "đoạn mũi tên nối từ cạnh ô tới đáy tam giác: " + t[0].t);
    return { ten: t[0].t, chieu, trai, y };
  }).sort((u, v) => (u.trai === v.trai ? u.y - v.y : u.trai ? -1 : 1));
  assert.ok(L.length === tb.length && P.length === tb.length && TX.length === tb.length + 1, "sơ đồ thiết bị: không có nét, chữ thừa");
  return tb.map(({ ten, chieu }) => ({ ten, chieu }));
};

/* Cây thư mục (như tests/tin-congnghe7-ck1.js): mỗi dòng một ô (rect cao 24, bo góc), tâm dòng thứ i ở y = 18 + 30i; bậc d thì ô bắt đầu ở
   x = 8 + 24d; thư mục tô sun-soft viền sun, tên không có dấu chấm; tệp tô surface viền line, tên có phần mở rộng; chữ cỡ 13 nằm trọn trong ô.
   Ô bậc d (d ≥ 1) có đúng một đường đi xuống từ cạnh dưới ô cha (ô gần nhất phía trên có bậc d − 1) ở x = x_cha + 12 và một đường rẽ ngang vào
   cạnh trái ô; không có đường nào khác. Trả về [{ ten, tep, bac, cha }] theo thứ tự từ trên xuống (cha: tên ô cha, gốc thì null). */
const docCay = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect"), TX = texts(svg), L = tags(svg, "line");
  assert.ok(K.w <= 320, "cây thư mục rộng không quá 320");
  assert.equal(R.length, TX.length, "cây thư mục: mỗi ô một tên");
  const nut = R.map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width");
    assert.equal(num(r, "height"), 24, "ô cao 24");
    const t = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + 24);
    assert.equal(t.length, 1, "mỗi ô một chữ"); coChu(t[0]);
    assert.ok(close(+t[0].x, x + 8) && +t[0].x + rong(t[0]) <= x + w - 4, "tên nằm trọn trong ô: " + t[0].t);
    const tep = /\.[a-z0-9]+$/i.test(t[0].t);
    assert.ok(tep ? r.fill === "surface" && r.stroke === "line" : r.fill === "sun-soft" && r.stroke === "sun" && !t[0].t.includes("."), "thư mục tô sun-soft, tệp tô surface: " + t[0].t);
    assert.ok(x + w <= K.w && y + 24 <= K.h, "ô nằm trong khung: " + t[0].t);
    const bac = (x - 8) / 24; assert.ok(Number.isInteger(bac) && bac >= 0, "ô lùi vào đúng bậc: " + t[0].t);
    return { ten: t[0].t, tep, bac, x, cy: y + 12 };
  }).sort((a, b) => a.cy - b.cy);
  nut.forEach((n, i) => assert.equal(n.cy, 18 + 30 * i, "các dòng cách đều 30"));
  assert.equal(nut[0].bac, 0, "dòng đầu là thư mục gốc");
  let duong = 0;
  nut.forEach((n, i) => {
    if (!n.bac) { n.cha = null; return; }
    let p = i - 1; while (p >= 0 && nut[p].bac !== n.bac - 1) p--;
    assert.ok(p >= 0 && nut.slice(p + 1, i).every((m) => m.bac >= n.bac) && !nut[p].tep, "ô cha là thư mục ở bậc trên: " + n.ten);
    const px = nut[p].x + 12, co = (a, b, c, d) => L.some((l) => l.stroke === "muted" && num(l, "x1") === a && num(l, "y1") === b && num(l, "x2") === c && num(l, "y2") === d);
    assert.ok(co(px, nut[p].cy + 12, px, n.cy) && co(px, n.cy, n.x, n.cy), "đường nối từ " + nut[p].ten + " tới " + n.ten);
    n.cha = nut[p].ten; duong += 2;
  });
  assert.equal(L.length, duong, "cây thư mục: không có đường nối thừa");
  return nut.map(({ ten, tep, bac, cha }) => ({ ten, tep, bac, cha }));
};

/* Bảng số liệu (như tests/tin-congnghe7-gk2.js): đường kẻ mảnh tô line, nằm ngang hoặc dọc, kẻ hết bảng, các hàng cao bằng nhau; hàng đầu tô
   bg, chữ đậm; ô chữ căn trái cách lề 8, ô số căn phải cách lề 8; chữ vừa ô. Trả về các hàng dưới hàng đầu: [[chữ, số], …]. */
const docBang = (svg) => {
  daDoc.add(svg);
  const L = tags(svg, "line"), TX = texts(svg), R = tags(svg, "rect");
  assert.ok(khung(svg).w <= 320 && L.every((l) => l.stroke === "line" && l["stroke-width"] === "1"), "bảng: rộng không quá 320, đường kẻ mảnh tô line");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "bảng: đường kẻ nằm ngang hoặc thẳng đứng");
  const ys = ngang.map((l) => num(l, "y1")).sort((a, b) => a - b), xs = doc.map((l) => num(l, "x1")).sort((a, b) => a - b);
  ngang.forEach((l) => assert.ok(num(l, "x1") === xs[0] && num(l, "x2") === xs[xs.length - 1], "bảng: đường ngang kẻ hết bề rộng"));
  doc.forEach((l) => assert.ok(num(l, "y1") === ys[0] && num(l, "y2") === ys[ys.length - 1], "bảng: đường dọc kẻ hết chiều cao"));
  ys.slice(1).forEach((y, i) => assert.equal(y - ys[i], ys[1] - ys[0], "bảng: các hàng cao bằng nhau"));
  assert.ok(R.length === 1 && R[0].fill === "bg" && num(R[0], "y") === ys[0] && num(R[0], "height") === ys[1] - ys[0] && num(R[0], "width") === xs[xs.length - 1] - xs[0], "bảng: hàng đầu tô bg");
  TX.forEach(coChu);
  const hang = ys.slice(0, -1).map(() => xs.slice(0, -1).map(() => null));
  TX.forEach((t) => {
    const c = xs.findIndex((x, i) => i && +t.x > xs[i - 1] && +t.x <= x) - 1, r = ys.findIndex((y, i) => i && +t.y > ys[i - 1] && +t.y < y) - 1;
    assert.ok(c >= 0 && r >= 0 && hang[r][c] === null, "bảng: mỗi ô một chữ: " + t.t);
    const so = t["text-anchor"] === "end";
    assert.ok(so ? close(+t.x, xs[c + 1] - 8) && /^\d{1,3}(?: \d{3})*$/.test(t.t) : !t["text-anchor"] && close(+t.x, xs[c] + 8), "bảng: ô chữ căn trái, ô số căn phải: " + t.t);
    assert.ok(rong(t) <= xs[c + 1] - xs[c] - 12, "bảng: chữ vừa ô: " + t.t);
    assert.equal(t["font-weight"] === "700", r === 0, "bảng: hàng đầu chữ đậm, hàng khác chữ thường: " + t.t);
    hang[r][c] = so ? val(t.t) : t.t;
  });
  assert.ok(hang.every((h) => h.every((v) => v !== null)), "bảng: ô nào cũng có chữ");
  return hang.slice(1);
};

/* Lịch theo tháng: hàng đầu tô bg, ghi các tháng 1–12 (chữ muted ở giữa cột); 13 đường dọc (tô line) chia 12 cột rộng bằng nhau, kẻ hết chiều
   cao lịch; đường ngang (tô line) kẻ hết 12 cột ở trên, dưới hàng đầu và dưới mỗi hàng, các hàng cao bằng nhau; mỗi hàng một tên (chữ căn
   trái, bên trái cột tháng 1, vừa chỗ) và một ô tô bad-soft viền bad phủ trọn các tháng liền nhau (cạnh trái, cạnh phải trùng đường dọc, nằm
   trong hàng). Trả về [{ ten, tu, den }] theo thứ tự từ trên xuống. */
const docLich = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect"), TX = texts(svg), L = tags(svg, "line");
  assert.ok(K.w <= 320, "lịch rộng không quá 320");
  TX.forEach(coChu);
  assert.ok(L.every((l) => l.stroke === "line" && l["stroke-width"] === "1"), "lịch: đường kẻ mảnh tô line");
  const doc = L.filter((l) => num(l, "x1") === num(l, "x2")), ngang = L.filter((l) => num(l, "y1") === num(l, "y2"));
  assert.equal(doc.length + ngang.length, L.length, "lịch: đường kẻ nằm ngang hoặc thẳng đứng");
  const xs = doc.map((l) => num(l, "x1")).sort((a, b) => a - b), ys = ngang.map((l) => num(l, "y1")).sort((a, b) => a - b);
  assert.equal(xs.length, 13, "lịch: 13 đường dọc chia 12 tháng");
  const CW = xs[1] - xs[0];
  xs.forEach((x, i) => assert.equal(x, xs[0] + CW * i, "lịch: các cột tháng rộng bằng nhau"));
  doc.forEach((l) => assert.ok(num(l, "y1") === ys[0] && num(l, "y2") === ys[ys.length - 1], "lịch: đường dọc kẻ hết chiều cao"));
  ngang.forEach((l) => assert.ok(num(l, "x1") === xs[0] && num(l, "x2") === xs[12], "lịch: đường ngang kẻ hết 12 tháng"));
  const nen = R.filter((r) => r.fill === "bg");
  assert.ok(nen.length === 1 && num(nen[0], "x") === xs[0] && num(nen[0], "width") === 12 * CW && num(nen[0], "y") === ys[0] && num(nen[0], "height") === ys[1] - ys[0], "lịch: hàng tháng tô bg");
  for (let m = 1; m <= 12; m++) {
    const t = TX.filter((t) => +t.y > ys[0] && +t.y < ys[1] && t["text-anchor"] === "middle" && close(+t.x, xs[m - 1] + CW / 2));
    assert.ok(t.length === 1 && t[0].t === String(m) && t[0].fill === "muted", "lịch: cột tháng " + m);
  }
  const RH = ys[2] - ys[1];
  ys.slice(2).forEach((y, i) => assert.equal(y - ys[i + 1], RH, "lịch: các hàng cao bằng nhau"));
  const hang = ys.slice(1, -1).map((y) => {
    const tn = TX.filter((t) => +t.y > y && +t.y < y + RH && +t.x < xs[0]);
    assert.ok(tn.length === 1 && !tn[0]["text-anchor"] && +tn[0].x + rong(tn[0]) <= xs[0] - 4, "lịch: mỗi hàng một tên ở bên trái, vừa chỗ");
    const o = R.filter((r) => r.fill === "bad-soft" && num(r, "y") > y && num(r, "y") + num(r, "height") < y + RH);
    assert.ok(o.length === 1 && o[0].stroke === "bad", "lịch: mỗi hàng một ô tô bad-soft viền bad: " + tn[0].t);
    const x = num(o[0], "x"), w = num(o[0], "width"), tu = (x - xs[0]) / CW + 1, den = (x + w - xs[0]) / CW;
    assert.ok(Number.isInteger(tu) && Number.isInteger(den) && tu >= 1 && den <= 12 && tu <= den, "lịch: ô tô màu phủ trọn các tháng: " + tn[0].t);
    return { ten: tn[0].t, tu, den };
  });
  assert.ok(R.length === 1 + hang.length && TX.length === 12 + hang.length, "lịch: không có ô, chữ thừa");
  return hang;
};

/* Sơ đồ các bước, từ trên xuống (như tests/tin-congnghe7-ck1.js): mỗi bước một ô (rect x = 10, cao 34, rộng bằng khung trừ 20), ô cách nhau 50;
   chữ cỡ từ 13 ở giữa ô, vừa ô; ô có chữ “?” tô sun-soft viền sun, ô khác tô acc-soft viền acc; giữa hai ô liền nhau có một đoạn thẳng đứng (tô
   ink) từ cạnh dưới ô trên và một tam giác chĩa xuống, đỉnh chạm cạnh trên ô dưới. Trả về danh sách chữ của các ô theo thứ tự. */
const docBuoc = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect").sort((a, b) => num(a, "y") - num(b, "y")), TX = texts(svg), L = tags(svg, "line"), P = tags(svg, "polygon");
  assert.ok(K.w <= 320 && R.length >= 3, "sơ đồ các bước: ít nhất 3 ô, rộng không quá 320");
  const cx = K.w / 2;
  const chu = R.map((r, i) => {
    const y = num(r, "y");
    assert.ok(num(r, "x") === 10 && num(r, "width") === K.w - 20 && num(r, "height") === 34 && y === 10 + 50 * i, "ô thứ " + (i + 1) + " đặt đúng chỗ");
    const t = TX.filter((t) => +t.y > y && +t.y < y + 34);
    assert.equal(t.length, 1, "mỗi ô một dòng chữ"); coChu(t[0]);
    assert.ok(t[0]["text-anchor"] === "middle" && close(+t[0].x, cx) && rong(t[0]) <= K.w - 36, "chữ ở giữa ô, vừa ô: " + t[0].t);
    const hoi = t[0].t === "?";
    assert.ok(hoi ? r.fill === "sun-soft" && r.stroke === "sun" : r.fill === "acc-soft" && r.stroke === "acc", "ô “?” tô sun-soft, ô khác tô acc-soft: " + t[0].t);
    if (i) {
      const tren = y - 50 + 34;
      assert.ok(L.some((l) => num(l, "x1") === cx && num(l, "x2") === cx && num(l, "y1") === tren && num(l, "y2") > tren && num(l, "y2") < y && l.stroke === "ink"), "mũi tên từ ô " + i + " xuống ô " + (i + 1));
      assert.ok(P.some((p) => { const d = diem(p); return d.length === 3 && d.some(([a, b]) => a === cx && b === y) && d.filter(([, b]) => b < y).length === 2 && p.fill === "ink"; }), "đầu mũi tên chạm ô " + (i + 1));
    }
    return t[0].t;
  });
  assert.equal(chu.filter((t) => t === "?").length, 1, "sơ đồ có đúng một ô “?”");
  assert.ok(L.length === R.length - 1 && P.length === R.length - 1 && TX.length === R.length, "sơ đồ các bước: không có nét, chữ thừa");
  return chu;
};

/* ---------- bảng theo sách (OnUp-Book lop-7/tin-hoc-7, lop-7/cong-nghe-7; page-N là trang in N − 1) ---------- */
// Tin học 7, tr. 5–8: bàn phím, chuột đưa thông tin vào máy tính; màn hình, tai nghe (như loa) đưa thông tin từ máy tính ra
const VAI_TRO = { "Bàn phím": "vào", "Chuột": "vào", "Tai nghe": "ra", "Màn hình": "ra" };
// Tin học 7, tr. 12: hệ điều hành phải cài đặt đầu tiên để máy tính hoạt động được; phần mềm ứng dụng cài sau, tuỳ nhu cầu
const CAI_MAY = ["Cài hệ điều hành cho máy tính", "Cài phần mềm soạn thảo văn bản", "Mở phần mềm soạn thảo, gõ nội dung thư mời", "Lưu nội dung thành tệp ThuMoi.docx"];
// Tin học 7, tr. 11–12: Windows, Linux (cho máy tính), iOS (cho điện thoại) là hệ điều hành; Scratch, trình duyệt, phần mềm vẽ là phần mềm ứng dụng
const PHAN_MEM = { "Linux": "hệ điều hành", "Windows": "hệ điều hành", "iOS": "hệ điều hành", "Scratch": "ứng dụng", "Paint": "ứng dụng", "trình duyệt web": "ứng dụng" };
// Tin học 7, tr. 20–21: đăng nhập vào tài khoản, nháy chuột vào hộp trạng thái, nhập nội dung, thêm ảnh rồi mới đăng
const DANG_ANH = ["Đăng nhập vào tài khoản mạng xã hội của mình", "Nháy vào hộp trạng thái để bắt đầu viết bài", "Chọn ảnh trong máy tính, viết vài dòng giới thiệu", "Nháy nút Đăng để chia sẻ bài viết"];
// Công nghệ 7, tr. 8 (Hình 1.2): nhóm cây trồng theo mục đích sử dụng; bộ phận thường được dùng của cây
const NHOM = { "ngô": "lương thực", "lúa": "lương thực", "sắn": "lương thực", "cải bắp": "rau", "mồng tơi": "rau", "su hào": "rau", "bưởi": "ăn quả", "keo": "lấy gỗ" };
const BO_PHAN = { "Sắn": "Củ", "Lúa": "Hạt", "Mía": "Thân" };
// Công nghệ 7, tr. 16: trước khi bón phân thúc làm sạch cỏ dại, sau khi bón vun xới, vùi phân vào đất
const BON_THUC = ["Làm sạch cỏ dại quanh gốc cây", "Rải phân bón quanh gốc cây", "Vun xới, vùi phân vào đất"];
const SO_CHU = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], o hoặc r theo l). */
const lc = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "đúng một lựa chọn khớp: " + q.q.slice(0, 50)); return m[0]; };
const soCua = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const buoc = (q, BANG) => { // sơ đồ các bước: khớp bảng, trừ ô “?”; đáp án là bước ở ô đó, lựa chọn sai không là bước nào của bảng
  const d = docBuoc(q.svg), k = d.indexOf("?");
  assert.deepEqual(d.filter((t, i) => i !== k), BANG.filter((t, i) => i !== k), "các ô của sơ đồ đúng như các bước theo sách");
  q.o.slice(1).forEach((o) => assert.ok(!BANG.includes(o), "lựa chọn sai là một bước của quy trình: " + o));
  return BANG[k];
};
const CHECKS = [
  // Tin học: Đề 1
  { id: T.de1, has: "Tâm đã vẽ sai chiều mũi tên ở thiết bị nào", right: (q) => {
    const d = docVaoRa(q.svg);
    d.forEach((x) => assert.ok(VAI_TRO[x.ten], "bảng vai trò có " + x.ten));
    const sai = d.filter((x) => x.chieu !== VAI_TRO[x.ten]);
    assert.equal(sai.length, 1, "sơ đồ có đúng một mũi tên vẽ sai chiều");
    q.o.forEach((o) => assert.ok(d.some((x) => x.ten === o), "lựa chọn là một thiết bị trong hình: " + o));
    return sai[0].ten; } },
  { id: T.de1, has: "để soạn thư mời họp lớp", right: () => CAI_MAY },
  { id: T.de1, has: "rồi dùng lệnh Delete thì có bao nhiêu tệp", right: (q) => {
    const muc = q.q.match(/chọn thư mục (\S+) rồi/)[1], cay = docCay(q.svg), k = cay.findIndex((n) => n.ten === muc);
    assert.ok(k >= 0 && !cay[k].tep && cay[k].bac > 0, "cây có thư mục " + muc + " (không phải thư mục gốc)");
    let het = k + 1; while (het < cay.length && cay[het].bac > cay[k].bac) het++;
    const trong = cay.slice(k + 1, het).filter((x) => x.tep).length;
    assert.ok(cay.slice(k + 1, het).some((x) => !x.tep) && cay.filter((x) => x.tep).length > trong, "trong " + muc + " có thư mục con; ngoài " + muc + " còn tệp khác");
    return trong; } },
  { id: T.de1, has: "đăng ảnh buổi trồng cây của lớp", right: () => DANG_ANH },
  // Tin học: Đề 2
  { id: T.de2, has: "có bao nhiêu phần mềm ứng dụng", right: (q) => {
    const ds = q.q.match(/phần mềm sau: (.+), có bao nhiêu/)[1].split(", ");
    assert.equal(SO_CHU.indexOf(q.q.match(/Trong (\S+) phần mềm/)[1]), ds.length, "số phần mềm ghi bằng chữ đúng bằng số phần mềm kể ra");
    ds.forEach((p) => assert.ok(PHAN_MEM[p], "bảng phần mềm có " + p));
    return ds.filter((p) => PHAN_MEM[p] === "ứng dụng").length; } },
  { id: T.de2, has: "Hiền lấy lại được bao nhiêu ảnh từ bản sao lưu", right: (q) => {
    const h = docBang(q.svg), thang = h.map(([t]) => { const m = /^Tháng (\d+)$/.exec(t); assert.ok(m, "cột đầu ghi tháng: " + t); return +m[1]; });
    const [dau] = soCua(/Từ tháng (\d+)/, q.q), [luu] = soCua(/Cuối tháng (\d+), Hiền sao lưu/, q.q), [hong] = soCua(/Cuối tháng (\d+), ổ cứng/, q.q);
    assert.deepEqual(thang, thang.map((_, i) => dau + i), "bảng ghi các tháng liền nhau từ tháng " + dau);
    assert.ok(thang[thang.length - 1] === hong && luu < hong && luu >= dau, "bảng ghi đến tháng ổ cứng hỏng, sao lưu trước đó");
    return sum(h.filter((_, i) => thang[i] <= luu).map(([, v]) => v)); } },
  // Công nghệ: Đề 1
  { id: C.de1, has: "Nối mỗi loại cây với bộ phận thường được dùng", right: (q) => q.l.map((l) => { assert.ok(BO_PHAN[l], "bảng bộ phận có " + l); return BO_PHAN[l]; }) },
  { id: C.de1, has: "Bác lên được nhiều nhất bao nhiêu luống", right: (q) => {
    const [W] = soCua(/vườn hình chữ nhật rộng (\d+(?:,\d+)?) m/, q.q), [l] = soCua(/mỗi luống rộng (\d+(?:,\d+)?) m/, q.q), [r] = soCua(/rãnh rộng (\d+(?:,\d+)?) m/, q.q);
    let n = 0; while ((n + 1) * l + n * r <= W + 1e-9) n++;
    return n; } },
  { id: C.de1, has: "Bác cần bao nhiêu cây cải bắp con", right: (q) => {
    const [lu, h] = soCua(/trên (\d+) luống, mỗi luống (\d+) hàng/, q.q), [k] = soCua(/cây cách cây (\d+) cm/, q.q), [dai] = soCua(/Luống dài (\d+(?:,\d+)?) m/, q.q), [le] = soCua(/cách đầu luống (\d+) cm/, q.q);
    const doan = Math.round(dai * 100) - 2 * le;
    assert.equal(doan % k, 0, "từ cây đầu đến cây cuối chia hết thành các khoảng");
    return lu * h * (doan / k + 1); } },
  { id: C.de1, has: "Nên gieo đậu vào tháng nào", right: (q) => {
    const lich = docLich(q.svg), [g, r] = soCua(/gieo tháng (\d+) thì ra quả tháng (\d+)/, q.q);
    assert.ok(lich.length === 1 && q.q.includes(lich[0].ten.toLowerCase()), "lịch có một hàng, đúng loại sâu ghi trong đề");
    const { tu, den } = lich[0], lech = r - g;
    return lc(q, (o) => { const m = /^Tháng (\d+)$/.exec(o); assert.ok(m, "lựa chọn là một tháng: " + o); const ra = +m[1] + lech; return ra < tu || ra > den; }); } },
  // Công nghệ: Đề 2
  { id: C.de2, has: "có bao nhiêu cây thuộc nhóm cây rau", right: (q) => {
    const ds = q.q.match(/có các cây: (.+)\. Trong đó/)[1].split(", ");
    ds.forEach((c) => assert.ok(NHOM[c], "bảng nhóm cây có " + c));
    return ds.filter((c) => NHOM[c] === "rau").length; } },
  { id: C.de2, has: "để bón lót cho cả", right: (q) => {
    const [k] = soCua(/cần bón lót (\d+(?:,\d+)?) kg phân/, q.q), [n, d, r] = soCua(/có (\d+) luống, mỗi luống dài (\d+(?:,\d+)?) m, rộng (\d+(?:,\d+)?) m/, q.q);
    assert.ok(q.q.includes("cho cả " + SO_CHU[n] + " luống"), "số luống ghi bằng chữ đúng như số");
    return n * d * r * k; } },
  { id: C.de2, has: "bác cần bao nhiêu mi-li-lít thuốc", right: (q) => {
    const [ml, lit] = soCua(/pha (\d+) ml thuốc với (\d+) lít nước/, q.q), [binh] = soCua(/chứa (\d+) lít nước/, q.q);
    return (ml / lit) * binh; } },
  { id: C.de2, has: "sơ đồ các bước bón phân thúc", right: (q) => buoc(q, BON_THUC) },
  { id: C.de2, has: "cần bao nhiêu ki-lô-gam phân cho lần bón thúc", right: (q) => {
    const [goc] = soCua(/có (\d{1,3}(?: \d{3})*) gốc/, q.q), [g] = soCua(/mỗi gốc bón thúc (\d+) g phân/, q.q);
    return (goc * g) / 1000; } }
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
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.ok(MON.every((s) => s.from.every((id) => s.kho.some((q) => q.src === id && q.svg))), "đề cố định nào cũng có câu có hình");
// câu nối: một ô thừa, cặp nối không có chữ chung (không đoán được bằng chữ giống nhau)
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1));
kho.filter((q) => q.type === "match").forEach((q) => {
  assert.equal(q.r.length, q.l.length + 1, "câu nối có một ô thừa: " + q.q.slice(0, 50));
  q.l.forEach((l, i) => { const b = tuDon(q.r[i]); assert.ok(![...tuDon(l)].some((w) => b.has(w)), `cặp nối “${l}” – “${q.r[i]}” có chữ chung`); });
});

/* ---------- chữ, lời dặn ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// tên nhân vật của sách Tin học 6, 7 (An, Minh, Khoa) và Công nghệ 6 (Hoa, Lan): không dùng làm tên người trong câu
const TEN_SACH = ["An", "Minh", "Khoa", "Hoa", "Lan"];
kho.forEach((q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []).forEach((s) => {
  const at = ten.get(q) + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy|thỏa|kỹ|lý)(?![\p{L}])/iu.test(s), at + ": dấu thanh, chữ kiểu sách (hoá, khoẻ, luỹ, kĩ, lí)");
  TEN_SACH.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên nhân vật của sách “" + t + "”"));
  assert.ok(!/(?<![,\d])\d{5,}/.test(s), at + ": số từ 10 000 ngăn hàng nghìn bằng khoảng trắng");
  assert.ok(!/\d\.\d/.test(s), at + ": dấu phẩy thập phân");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
}));
// lời dặn: các bài theo mục lục sách in năm 2026, số câu mỗi bài đúng như đề, nhắc ôn đề cuối kì I khi trường kiểm tra cả bài sau (Tin học
// Bài 6, Công nghệ Bài 5), không có câu về đề chung của Sở (lớp 7 không thuộc Thông tư 89/2026)
const BAI = {
  [T.m]: ["Bài 1 Thiết bị vào – ra", "Bài 2 Phần mềm máy tính", "Bài 3 Quản lí dữ liệu trong máy tính", "Bài 4 Mạng xã hội và một số kênh trao đổi thông tin trên Internet",
    "Bài 5 Ứng xử trên mạng", "Bài 6 (bảng tính)"],
  [C.m]: ["Chương I Trồng trọt", "Bài 1 Giới thiệu về trồng trọt", "Bài 2 Làm đất trồng cây", "Bài 3 Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng",
    "Bài 4 Thu hoạch sản phẩm trồng trọt", "Bài 5 (Nhân giống vô tính cây trồng)"]
};
MON.forEach((s) => s.from.forEach((id) => {
  const note = bank(id).note;
  BAI[s.m].forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
  assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
  assert.ok(/thì ôn thêm đề cuối kì I\.$/.test(note), id + ": lời dặn nhắc ôn đề cuối kì I khi trường kiểm tra cả bài sau");
  assert.ok(new RegExp(`Mỗi đề ${bank(id).n} câu`).test(note), id + ": lời dặn ghi số câu của đề");
}));
{ // số câu mỗi bài ghi ở lời dặn đúng như hai đề
  const soBai = (id) => Object.keys(bank(id === T.de1 || id === T.de2 ? T.pool : C.pool).pool.matrix).map((t) => bank(id).questions.filter((q) => q.topic === t).length);
  T.from.forEach((id) => { const d = soBai(id), con = [d[0], d[1], d[3]];
    assert.ok(d[2] === d[4] && bank(id).note.includes(`Bài 3 và Bài 5 mỗi bài ${d[2]} câu, ba bài còn lại ${Math.min(...con)}–${Math.max(...con)} câu`), id + ": lời dặn ghi đúng số câu mỗi bài: " + d.join(", ")); });
  C.from.forEach((id) => { const d = soBai(id); assert.ok(bank(id).note.includes(`Bài 3 có ${d[2]} câu`) && d[2] === Math.max(...d), id + ": lời dặn ghi đúng số câu Bài 3: " + d.join(", ")); });
}

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "ý nào"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
MON.forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = s.kho, N = p.n, de = s.from.map((id) => bank(id).questions);
  // chữ chủ đề đúng chữ các chủ đề đầu của kho cuối kì I cùng môn (Bài 1–5, Bài 1–4 là các bài đầu của sách), theo thứ tự của kho đó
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
  });
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  TT.forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
    assert.ok((`chu-de:7:${s.file.replace(/^7-|\.js$/g, "")}:` + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t);
  });
  const tf4 = K.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 4, s.pool + ": ít nhất 4 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Math.max(...Object.values(kieu)) <= Math.ceil(tf4.length / 3), s.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp nhiều quá: " + JSON.stringify(kieu));
  const mc = K.filter((q) => q.type === "mc");
  // đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2, N22)
  mc.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn (Rút ra N9-ck1-tin-congnghe)
  const hon = (q, f) => q.o.slice(1).every((o) => f([...q.o[0]].length, [...o].length));
  assert.ok(mc.filter((q) => hon(q, (a, x) => a > x)).length <= mc.length / 3, s.pool + ": đáp án đúng là lựa chọn dài nhất ở quá một phần ba số câu nhiều lựa chọn");
  assert.ok(mc.filter((q) => hon(q, (a, x) => a < x)).length <= mc.length / 3, s.pool + ": đáp án đúng là lựa chọn ngắn nhất ở quá một phần ba số câu nhiều lựa chọn");
  // ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  mc.forEach((q) => { const dau = (o) => o.split(" ")[0].toLowerCase(), d = q.o.slice(1).map(dau); assert.ok(!(d.every((x) => x === d[0]) && dau(q.o[0]) !== d[0]), "ba lựa chọn sai cùng mở đầu “" + d[0] + "”: " + q.q.slice(0, 50)); });
  // đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó
  K.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => { if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); });
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 6, lớp 8 (Rút ra N25, như tests/lsdl-gdcd7-gk1.js): đề bài cùng các lựa chọn,
  // ô nối có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với
  // một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(s.lop.every((f) => cu.some((e) => e.f === f)) && s.cu.every((d) => cu.some((e) => e.at.startsWith(d))), s.pool + ": có kho lớp 6, lớp 8 và các kho lớp 7 khác cùng môn để so");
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

/* ---------- với kho cuối kì I cùng môn, câu cùng chủ đề (đề “Ôn chủ đề” rút chung): đề bài khác, không chung chuỗi 6 từ (trừ câu hỏi chung
   “Mỗi ý sau đúng hay sai”); đáp án khác ---------- */
const CK1 = {}; // mã pool → câu của kho cuối kì I cùng môn ở các chủ đề của kho này
MON.forEach((s) => {
  const TT = Object.keys(bank(s.pool).pool.matrix), b1 = bank(s.ck1);
  CK1[s.pool] = b1.questions.filter((p) => TT.includes(p.topic));
  CK1[s.pool].forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/7-ck1-/, "-ck1-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
});
{
  // câu hỏi chung của câu đúng/sai 4 ý (“Mỗi ý sau đúng hay sai”) không tính: thay bằng dấu ngắt, chuỗi không đi qua dấu ngắt
  const tuThuong = (s) => String(s).normalize("NFC").toLowerCase().replace(/mỗi ý sau đúng hay sai/g, " | ").replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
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

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-ck1.js, tests/lsdl-gdcd7-gk1.js) giữa mọi cặp câu của kho (đề ngẫu nhiên
   rút chung hai đề, đề “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung, hai
   chiều) và với lời dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”,
   “được”); cặp nối: một trường chữ của câu kia có cả hai vế; câu sắp xếp: câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính.
   Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh
   sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của hai môn mà tests/soat-nhap.js không coi là lộ đáp án (cụm của tên bài). ---------- */
const CUM_CHUNG = ["thiết bị vào", "phần mềm máy", "mềm máy tính", "quản lí dữ", "lí dữ liệu", "dữ liệu trong", "liệu trong máy", "trong máy tính",
  "ứng xử trên", "xử trên mạng", "giới thiệu về", "thiệu về trồng", "về trồng trọt", "làm đất trồng", "đất trồng cây", "phòng trừ sâu", "trừ sâu bệnh",
  "thu hoạch sản", "hoạch sản phẩm", "sản phẩm trồng", "phẩm trồng trọt"];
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
// đã xem (Phiên N7-gk1-tin-congnghe): dòng của bước dò lộ trên (DO_LO=1) và dòng của tests/soat-nhap.js (dò lộ chặt hơn: chuỗi 3 từ) đã xem
// tay, câu kia không cho biết điều câu này hỏi: hai câu cuối kì I chỉ nói máy quét là thiết bị vào, đọc mã vạch; câu giữa kì I hỏi thiết bị vào
// nào đưa được tranh vẽ trên giấy vào máy tính (bốn lựa chọn đều là thiết bị vào)
const DA_XEM = ["tin-ck1-de2#1 → tin-de2#5: Máy quét", "tin-ck1-de2#2 → tin-de2#5: Máy quét",
  "tin7-ck1-de2#1 → tin7-gk1-de2#5: máy quét", "tin7-ck1-de2#2 → tin7-gk1-de2#5: máy quét"];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 147”, cả hai vế một cặp nối, hai ô sắp xếp liền nhau, lựa chọn đúng, chữ trong hình
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("có bao nhiêu phần mềm ứng dụng");
  assert.deepEqual(thu([tim("Hiền lấy lại được bao nhiêu ảnh"), gia(khac, "Ví dụ: 64 + 45 + 38 = 147.")]), ["147"]);
  assert.deepEqual(thu([tim("Nối mỗi loại cây với bộ phận"), gia(khac, "Người ta trồng mía để lấy thân.")]), ["Mía → Thân"]);
  assert.deepEqual(thu([tim("để soạn thư mời họp lớp"), gia(khac, "Cài hệ điều hành cho máy tính rồi Cài phần mềm soạn thảo văn bản.")]), ["Cài hệ điều hành cho máy tính | Cài phần mềm soạn thảo văn bản"]);
  assert.deepEqual(thu([tim("sơ đồ các bước bón phân thúc"), gia(khac, "Bón xong thì Vun xới, vùi phân vào đất.")]), ["Vun xới, vùi phân vào đất"]);
  assert.deepEqual(thu([tim("Tâm đã vẽ sai chiều mũi tên"), Object.assign({}, khac, { svg: '<svg viewBox="0 0 100 20"><text x="5" y="15" font-size="13">Tai nghe</text></svg>' })]), ["Tai nghe"]);
}

/* ---------- bộ đọc hình tự thử với hình cố ý vẽ sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has));
  const vr = tim("Tâm đã vẽ sai chiều mũi tên").svg, cay = tim("rồi dùng lệnh Delete thì có bao nhiêu tệp").svg, bg = tim("Hiền lấy lại được bao nhiêu ảnh").svg;
  const lich = tim("Nên gieo đậu vào tháng nào").svg, so = tim("sơ đồ các bước bón phân thúc").svg;
  assert.throws(() => docVaoRa(vr.replace(/<polygon [^>]*\/>/, "")), /mũi tên/, "bộ đọc sơ đồ thiết bị bắt thiếu mũi tên");
  assert.throws(() => docVaoRa(vr.replace('fill="acc-soft"', 'fill="surface"')), /ô giữa/, "bộ đọc sơ đồ thiết bị bắt thiếu ô giữa");
  { // đổi chiều mũi tên của ô đầu bên trái: đỉnh nhọn chạm cạnh ô thiết bị thì đọc ra “ra”
    const d0 = docVaoRa(vr), m = /<polygon points="(\d+),(\d+) (\d+),(\d+) (\d+),(\d+)"/.exec(vr);
    const dao = vr.replace(m[0], `<polygon points="${+m[5] - 16},${m[2]} ${+m[5] - 16},${m[4]} ${+m[5] - 24},${m[6]}"`).replace(/<line x1="98" y1="(\d+)" x2="114"/, '<line x1="106" y1="$1" x2="122"');
    assert.deepEqual(docVaoRa(dao).map((x) => x.chieu), d0.map((x, i) => (i ? x.chieu : x.chieu === "vào" ? "ra" : "vào")), "bộ đọc sơ đồ thiết bị đọc được chiều mũi tên");
  }
  assert.throws(() => docCay(cay.replace(/<line [^>]*\/>/, "")), /đường nối/, "bộ đọc cây thư mục bắt thiếu đường nối");
  assert.throws(() => docCay(cay.replace('fill="sun-soft" stroke="sun"', 'fill="surface" stroke="line"')), /sun-soft/, "bộ đọc cây thư mục bắt thư mục tô như tệp");
  assert.throws(() => docBang(bg.replace(/text-anchor="end" font-size="13">(\d+)</, 'font-size="13">$1<')), /căn/, "bộ đọc bảng bắt ô số không căn phải");
  assert.throws(() => docBang(bg.replace(/<rect [^>]*\/>/, "")), /hàng đầu/, "bộ đọc bảng bắt hàng đầu không tô bg");
  assert.throws(() => docLich(lich.replace(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="18"/, (m0, x, y, w) => `<rect x="${+x + 8}" y="${y}" width="${w}" height="18"`)), /phủ trọn/, "bộ đọc lịch bắt ô tô màu lệch cột tháng");
  assert.throws(() => docLich(lich.replace(/>5</, ">6<")), /cột tháng 5/, "bộ đọc lịch bắt ghi sai tháng");
  assert.throws(() => docBuoc(so.replace(/<polygon [^>]*\/>/, "")), /mũi tên/, "bộ đọc sơ đồ bắt thiếu mũi tên");
  assert.throws(() => docBuoc(so.replace(">?<", ">Tưới nước<")), /“\?”/, "bộ đọc sơ đồ bắt thiếu ô “?”");
  daDoc.clear();
}

/* ---------- không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của
   các kho đó; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của các kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
// tên riêng nhiều chữ như sách: mỗi tên tính là một từ
const GOP = ["microsoft word", "microsoft excel", "file explorer", "windows defender", "viet nam", "ha noi"].sort((a, b) => b.length - a.length);
// cụm chung của môn (tên bài như sách, cách hỏi chung): không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Mạng xã hội và một số kênh trao đổi thông tin trên Internet", "Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng",
  "Trồng, chăm sóc và bảo vệ rừng", "Làm quen với phần mềm bảng tính", "Tính toán tự động trên bảng tính", "Công cụ hỗ trợ tính toán", "Thiết bị vào – ra",
  "Phần mềm máy tính", "Quản lí dữ liệu trong máy tính", "Ứng xử trên mạng", "Giới thiệu về trồng trọt", "Làm đất trồng cây", "Thu hoạch sản phẩm trồng trọt",
  "Nhân giống vô tính cây trồng", "Dự án trồng rau an toàn", "Giới thiệu về rừng"].sort((a, b) => b.length - a.length);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => {
  let t = String(s).normalize("NFC");
  TU_CHUNG.forEach((c) => { t = t.split(c).join(" | "); });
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
// chuỗi k từ của kho mới có trong một danh sách chữ [mã, chữ]: dựng tập chuỗi của kho một lần rồi quét từng chữ; chuỗi toàn số (tên các cột
// tháng 1–12 của lịch trong hình) không tính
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
  assert.ok(["tin-hoc-7", "cong-nghe-7"].every((c) => SACH.some((f) => f.includes(path.join("lop-7", c)))), "OnUp-Book có Tin học 7, Công nghệ 7");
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
