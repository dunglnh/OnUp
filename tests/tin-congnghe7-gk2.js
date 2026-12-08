// Kiểm tra hai ngân hàng lớp 7 giữa kì II của Phiên N7-gk2-tin-congnghe: Tin học (data/banks/7-tin.js, Bài 9–12) và Công nghệ
// (data/banks/7-congnghe.js, Chương III Chăn nuôi Bài 9–11), theo mẫu tests/tin-congnghe7-ck1.js (bộ đọc trang tính, bộ tính công thức, sơ đồ
// các bước) và tests/lsdl-gdcd7-gk2.js (chủ đề đủ câu, không lặp kho cuối kì I). Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên
// (cùng chia đúng ma trận) + đề ngẫu nhiên không có câu riêng; mã đề, số câu, số đề lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có công thức, có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has: đúng một câu, nằm ở đề ghi ở id);
// đáp án tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp, r theo l của câu nối). Tin học: đọc lại trang tính trong
// hình (hàng tên cột, cột số hàng, có thể thiếu tên cột khi cột bị ẩn; ô chữ căn trái, ô số, ngày, phần trăm căn phải; chữ vừa ô), tính lại
// công thức (SUM, AVERAGE, MAX, MIN, COUNT; + − * / ^; ngày tháng là số ngày, cộng trừ được), gộp ô (ô gộp lấy địa chỉ, dữ liệu của ô góc trên
// bên trái), chèn trang tính, đổi thứ tự trang tính theo thanh tên trang tính trong hình, đọc trang chiếu (tiêu đề, các dòng và bậc phân cấp,
// ảnh che chữ), số trang chiếu theo số dòng; thứ tự các bước in theo sách (BUOC_IN). Công nghệ: đọc bảng số liệu (gia súc, gia cầm theo
// NHOM_VN), sơ đồ các bước xử lí chất thải bằng hầm biogas (BIOGAS), nguyên nhân gây bệnh (NGUYEN_NHAN), thời gian mang thai (MANG_THAI), số
// lọ vaccine, lượng thức ăn theo số con, số ngày. Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (dấu thanh kiểu sách: “hoá”, “khoẻ”, “luỹ”, “kĩ”, “lí”; số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, trừ câu nói rõ phần
// mềm bảng tính dùng dấu chấm thập phân; số trong công thức nhỏ hơn 1 000; không đơn vị hành chính cũ; không dùng tên nhân vật của sách Tin học
// 6, 7, Công nghệ 6), lời dặn (các bài theo mục lục, nhắc phần trường có thể dạy khác: Tin học Bài 13, Bài 8; Công nghệ Bài 8, Bài 12; không nói
// đề chung của Sở), phạm vi Tin học, Công nghệ của kì thi gk2-l7, dạng câu (mỗi kho ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một
// phần ba; mỗi đề cố định có câu đúng/sai 4 ý và câu trả lời ngắn; câu nối một ô thừa, cặp nối không có chữ chung), mức độ và ma trận (chủ đề
// theo thứ tự bài, 10 – 8 – 7, hai đề chia đúng), chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn; đáp án đúng
// không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất
// có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu một chữ mà đáp án đúng không có; rút thử nhiều lần (đúng ma trận, gặp đủ câu; đã
// làm hết một đề cố định thì rút toàn câu của đề kia); đề bài không trùng câu nào trong file, không gần trùng câu của các kho cùng môn (cả
// 6-tin.js, 6-congnghe.js); không lặp kho cuối kì I cùng môn (đề bài không chung chuỗi 6 từ với đề bài câu nào của kho đó, đáp án không trùng);
// dò lộ đáp án giữa mọi cặp câu của kho (số ở vị trí kết quả, cả hai vế một cặp nối, hai ô sắp xếp liền nhau, chữ trong hình; đáp án bằng chữ
// in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM). Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ, cả chữ trong hình và lời
// dặn, với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho
// khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình, bộ tính công thức và bộ dò lộ tự thử với hình, công thức, câu cố ý
// viết sai.
// Chạy: node tests/tin-congnghe7-gk2.js → in MATH OK.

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
const T = { m: "tin", ten: "Tin học", pool: "tin7-gk2-ngau-nhien", file: "7-tin.js", lop6: "6-tin.js", ck1: "tin7-ck1-" };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe7-gk2-ngau-nhien", file: "7-congnghe.js", lop6: "6-congnghe.js", ck1: "congnghe7-ck1-" };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "7-gk2-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 7 && b.subject === s.ten && b.minutes === 35, id + ": khối 7, môn " + s.ten + ", 35 phút"); });
  s.from.forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
  assert.equal(p.questions.length, bank(s.de1).n + bank(s.de2).n, s.pool + ": kho là câu của hai đề cố định, không có câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src)), s.pool + ": câu nào cũng thuộc một đề cố định");
  assert.ok(p.n === bank(s.de1).n && p.n === bank(s.de2).n, s.pool + ": mỗi lần rút bằng số câu một đề cố định");
  s.kho = p.questions;
});
const kho = MON.flatMap((s) => s.kho);
{ // kì thi giữa học kì II lớp 7 gắn đủ sáu mã; phạm vi ghi Tin học, Công nghệ như lời dặn
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l7");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "gk2-l7 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 9–12\./.test(ev.scope), "phạm vi của gk2-l7 ghi Tin học: Bài 9–12");
  assert.ok(/Công nghệ: Bài 9–11 \(trường kiểm tra cả Bài 8 hay Bài 12 thì xem đề cương của trường\)\./.test(ev.scope), "phạm vi của gk2-l7 ghi Công nghệ: Bài 9–11 và nhắc Bài 8, Bài 12");
}

/* ---------- số ---------- */
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 860" → 1860, "0,8" → 0.8
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
// ngày tháng kiểu Việt Nam “d/m/yyyy” ↔ số ngày (như phần mềm bảng tính: cộng một số nguyên là thêm bấy nhiêu ngày, hiệu hai ngày là số ngày)
const ngay = (s) => { const m = String(s).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); assert.ok(m, "không đọc được ngày: " + s); const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  assert.ok(d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1, "ngày không có thật: " + s); return d.getTime() / 864e5; };
const ghiNgay = (n) => { const d = new Date(n * 864e5); return d.getUTCDate() + "/" + (d.getUTCMonth() + 1) + "/" + d.getUTCFullYear(); };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const daDoc = new Set(); // hình đã đọc lại bằng code
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length; // ước bề rộng dòng chữ (Noto Sans)
const khung = (svg) => { const v = attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ").map(Number); return { w: v[2], h: v[3] }; };
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)
const soCot = (s) => [...s].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0), tenCot = (n) => (n > 26 ? tenCot(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + ((n - 1) % 26));

/* Trang tính (như tests/tin-congnghe7-ck1.js): đường kẻ mảnh tô line, nằm ngang hoặc dọc, kẻ hết bảng; hàng đầu (tên cột) và cột đầu (số hàng)
   tô nền bg, chữ màu muted ở giữa ô; tên cột, số hàng tăng dần, có thể nhảy cách (hàng, cột bị ẩn không vẽ); mỗi ô dữ liệu nhiều nhất một chữ:
   chữ căn trái cách lề 5, ô số căn phải cách lề 5 (text-anchor end), chữ vừa ô; hàng 1 là tiêu đề chữ đậm. Ô căn phải là số nguyên nhỏ hơn
   1 000, ngày “d/m/yyyy” (đọc thành số ngày) hay phần trăm “75%”. Trả về { o: { "A1": "Họ tên", "B2": 9, … }, cot: ["A", "B", "D"], hang, an }
   (an: tên các cột bị ẩn, nằm giữa hai cột đang hiện). */
const docTrang = (svg) => {
  daDoc.add(svg);
  assert.ok(khung(svg).w <= 320, "trang tính rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg), R = tags(svg, "rect");
  assert.ok(L.every((l) => l.stroke === "line" && l["stroke-width"] === "1"), "trang tính: đường kẻ mảnh tô line");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "trang tính: đường kẻ nằm ngang hoặc thẳng đứng");
  const ys = ngang.map((l) => num(l, "y1")).sort((a, b) => a - b), xs = doc.map((l) => num(l, "x1")).sort((a, b) => a - b);
  assert.ok(new Set(ys).size === ys.length && new Set(xs).size === xs.length, "trang tính: không kẻ trùng đường");
  ngang.forEach((l) => assert.ok(num(l, "x1") === xs[0] && num(l, "x2") === xs[xs.length - 1], "đường ngang kẻ hết bề rộng"));
  doc.forEach((l) => assert.ok(num(l, "y1") === ys[0] && num(l, "y2") === ys[ys.length - 1], "đường dọc kẻ hết chiều cao"));
  const RH = ys[2] - ys[1];
  ys.slice(2).forEach((y, i) => assert.equal(y - ys[i + 1], RH, "các hàng cao bằng nhau"));
  const W = xs[xs.length - 1], H = ys[ys.length - 1];
  assert.ok(R.some((r) => r.fill === "bg" && num(r, "x") === 0 && num(r, "y") === 0 && num(r, "width") === W && num(r, "height") === ys[1]), "hàng tên cột tô bg");
  assert.ok(R.some((r) => r.fill === "bg" && num(r, "x") === 0 && num(r, "y") === ys[1] && num(r, "width") === xs[1] && num(r, "height") === H - ys[1]), "cột số hàng tô bg");
  TX.forEach(coChu);
  const giua = (a, b, t) => t["text-anchor"] === "middle" && close(+t.x, (a + b) / 2);
  const cot = [], hang = [];
  for (let c = 1; c < xs.length - 1; c++) {
    const t = TX.filter((t) => +t.y < ys[1] && giua(xs[c], xs[c + 1], t));
    assert.ok(t.length === 1 && t[0].fill === "muted" && /^[A-Z]$/.test(t[0].t), "tên cột thứ " + c);
    assert.ok(!cot.length || soCot(t[0].t) > soCot(cot[cot.length - 1]), "tên cột tăng dần: " + t[0].t); cot.push(t[0].t);
  }
  for (let r = 1; r < ys.length - 1; r++) {
    const t = TX.filter((t) => +t.x < xs[1] && +t.y > ys[r] && +t.y < ys[r + 1]);
    assert.ok(t.length === 1 && t[0].fill === "muted" && giua(xs[0], xs[1], t[0]) && /^\d+$/.test(t[0].t), "số hàng thứ " + r);
    assert.ok(!hang.length || +t[0].t > hang[hang.length - 1], "số hàng tăng dần: " + t[0].t); hang.push(+t[0].t);
  }
  assert.ok(cot[0] === "A" && hang[0] === 1, "trang tính bắt đầu từ ô A1");
  const o = {};
  TX.filter((t) => +t.y > ys[1] && +t.x > xs[1]).forEach((t) => {
    const c = xs.findIndex((x, i) => i && +t.x > xs[i - 1] && +t.x <= x) - 1, r = ys.findIndex((y, i) => i && +t.y > ys[i - 1] && +t.y < y) - 1;
    assert.ok(c >= 1 && r >= 1, "chữ nằm trong một ô: " + t.t);
    const so = t["text-anchor"] === "end";
    assert.ok(so ? close(+t.x, xs[c + 1] - 5) : !t["text-anchor"] && close(+t.x, xs[c] + 5), "ô chữ căn trái, ô số căn phải: " + t.t);
    assert.ok(rong(t) <= xs[c + 1] - xs[c] - 8, "chữ vừa ô: " + t.t);
    const ten = cot[c - 1] + hang[r - 1];
    assert.equal(t["font-weight"] === "700", hang[r - 1] === 1, "hàng 1 (tiêu đề) chữ đậm, hàng khác chữ thường: " + t.t);
    assert.ok(!(ten in o), "mỗi ô một chữ: " + ten);
    if (!so) { assert.ok(!/^[\d/%.,]+$/.test(t.t), "ô chữ không phải số (số căn phải): " + t.t); o[ten] = t.t; }
    else if (/^\d{1,3}$/.test(t.t)) o[ten] = +t.t;
    else if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(t.t)) o[ten] = ngay(t.t);
    else if (/^\d{1,3}%$/.test(t.t)) o[ten] = +t.t.slice(0, -1) / 100;
    else assert.fail("ô số là số nguyên nhỏ hơn 1 000, ngày hay phần trăm (phần mềm bảng tính dùng dấu chấm thập phân): " + t.t);
  });
  const an = []; for (let i = 1; i < cot.length; i++) for (let k = soCot(cot[i - 1]) + 1; k < soCot(cot[i]); k++) an.push(tenCot(k));
  return { o, cot, hang, an };
};

/* Thanh tên trang tính: mỗi trang tính một ô (rect y = 6, cao 28) xếp từ trái sang phải, không chồng nhau, đúng một dòng chữ ở giữa ô, vừa ô;
   đúng một ô là trang đang mở (tô surface viền ink, chữ đậm), các ô khác tô bg viền line, chữ thường. Trả về { ten: [...], mo }. */
const docThe = (svg) => {
  daDoc.add(svg);
  const R = tags(svg, "rect").sort((a, b) => num(a, "x") - num(b, "x")), TX = texts(svg);
  assert.ok(khung(svg).w <= 320 && R.length >= 2 && TX.length === R.length, "thanh tên trang tính: mỗi trang một ô, mỗi ô một tên");
  let mo = null;
  const ten = R.map((r, i) => {
    const x = num(r, "x"), w = num(r, "width");
    assert.ok(num(r, "y") === 6 && num(r, "height") === 28, "ô tên trang tính cao 28");
    if (i) { const tr = R[i - 1]; assert.ok(num(tr, "x") + num(tr, "width") < x, "hai ô tên trang tính không chồng nhau"); }
    const t = TX.filter((t) => +t.x > x && +t.x < x + w);
    assert.equal(t.length, 1, "mỗi ô một tên"); coChu(t[0]);
    assert.ok(t[0]["text-anchor"] === "middle" && close(+t[0].x, x + w / 2) && rong(t[0]) <= w - 12, "tên ở giữa ô, vừa ô: " + t[0].t);
    const dang = r.fill === "surface";
    assert.ok(dang ? r.stroke === "ink" && t[0]["font-weight"] === "700" : r.fill === "bg" && r.stroke === "line" && !t[0]["font-weight"], "trang đang mở tô surface, chữ đậm; trang khác tô bg: " + t[0].t);
    if (dang) { assert.ok(!mo, "chỉ một trang đang mở"); mo = t[0].t; }
    return t[0].t;
  });
  assert.ok(mo && new Set(ten).size === ten.length, "có trang đang mở, tên các trang khác nhau");
  return { ten, mo };
};

/* Trang chiếu: khung rect ở (0, 0) bằng cả hình, tô surface viền line; tiêu đề (nếu có) chữ đậm cỡ 18 ở x = 16, y = 32; các dòng nội dung từ
   y = 60 (có tiêu đề) hay 32, cách nhau 22; dòng bậc 1 chữ cỡ 15 ở x = 32, chấm tròn r = 3 tô ink ở (22, y − 5); dòng bậc 2 chữ cỡ 13 ở x = 56,
   chấm tròn r = 2.5 tô muted ở (46, y − 4) (dòng bậc dưới lùi sang phải, chữ nhỏ hơn, như sách); chữ không vượt quá x = 308; dòng bậc 2 chỉ đứng
   sau dòng bậc 1 hay bậc 2. Ảnh (nếu có): khung rect tô ok-soft viền ok, một thân cây (rect tô sun) và tán (circle tô ok) nằm trong khung, vẽ
   sau mọi chữ. Trả về { tieuDe, dong: [{ t, bac }], anh: { x, y, w, h } | null, cheTieuDe }. */
const docChieu = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect"), TX = texts(svg), CI = tags(svg, "circle");
  assert.ok(K.w === 320 && R[0] && num(R[0], "x") === 0 && num(R[0], "y") === 0 && num(R[0], "width") === K.w && num(R[0], "height") === K.h && R[0].fill === "surface" && R[0].stroke === "line", "trang chiếu: khung tô surface viền line bằng cả hình");
  TX.forEach(coChu);
  const tdT = TX.filter((t) => t["font-weight"] === "700");
  assert.ok(tdT.length <= 1, "nhiều nhất một tiêu đề");
  const tieuDe = tdT[0] || null;
  if (tieuDe) assert.ok(+tieuDe.x === 16 && +tieuDe.y === 32 && tieuDe["font-size"] === "18" && 16 + rong(tieuDe) <= 304, "tiêu đề cỡ 18 ở (16, 32), vừa trang");
  const dongT = TX.filter((t) => t !== tieuDe).sort((a, b) => +a.y - +b.y);
  const cham = CI.filter((c) => +c.r <= 3);
  assert.equal(cham.length, dongT.length, "mỗi dòng một chấm đầu dòng");
  const dong = dongT.map((t, i) => {
    assert.equal(+t.y, (tieuDe ? 60 : 32) + 22 * i, "dòng thứ " + (i + 1) + " đặt đúng chỗ");
    const bac = +t.x === 32 && t["font-size"] === "15" ? 1 : +t.x === 56 && t["font-size"] === "13" ? 2 : 0;
    assert.ok(bac, "dòng bậc 1 cỡ 15 ở x = 32, bậc 2 cỡ 13 ở x = 56: " + t.t);
    assert.ok(+t.x + rong(t) <= 308, "dòng chữ vừa trang: " + t.t);
    const c = cham.filter((c) => close(+c.cy, +t.y - (bac === 1 ? 5 : 4)));
    assert.ok(c.length === 1 && +c[0].cx === (bac === 1 ? 22 : 46) && c[0].fill === (bac === 1 ? "ink" : "muted"), "chấm đầu dòng đúng bậc: " + t.t);
    return { t: t.t, bac };
  });
  assert.ok(!dong.length || dong[0].bac === 1, "dòng đầu tiên ở bậc 1");
  const anhR = R.slice(1);
  let anh = null, cheTieuDe = false;
  if (anhR.length) {
    const k = anhR.find((r) => r.fill === "ok-soft"), than = anhR.find((r) => r.fill === "sun"), tan = CI.filter((c) => +c.r > 3);
    assert.ok(anhR.length === 2 && k && k.stroke === "ok" && than && tan.length === 1 && tan[0].fill === "ok", "ảnh: khung ok-soft, thân cây, tán cây");
    anh = { x: num(k, "x"), y: num(k, "y"), w: num(k, "width"), h: num(k, "height") };
    const trong = (x, y) => x >= anh.x && x <= anh.x + anh.w && y >= anh.y && y <= anh.y + anh.h;
    assert.ok(trong(num(than, "x"), num(than, "y")) && trong(num(than, "x") + num(than, "width"), num(than, "y") + num(than, "height")) && trong(+tan[0].cx - +tan[0].r, +tan[0].cy - +tan[0].r) && trong(+tan[0].cx + +tan[0].r, +tan[0].cy + +tan[0].r), "thân, tán cây nằm trong khung ảnh");
    assert.ok(svg.lastIndexOf("<text") < svg.indexOf('fill="ok-soft"'), "ảnh vẽ sau mọi chữ (nằm trên chữ)");
    if (tieuDe) { const x1 = 16, x2 = 16 + rong(tieuDe), y1 = 32 - 14, y2 = 32 + 4; cheTieuDe = anh.x < x2 && anh.x + anh.w > x1 && anh.y < y2 && anh.y + anh.h > y1; }
    dongT.forEach((t) => { const x1 = +t.x, x2 = +t.x + rong(t), y = +t.y; assert.ok(!(anh.x < x2 && anh.x + anh.w > x1 && anh.y < y + 4 && anh.y + anh.h > y - 14), "ảnh không che các dòng nội dung: " + t.t); });
  }
  return { tieuDe: tieuDe ? tieuDe.t : null, dong, anh, cheTieuDe };
};

/* Bảng số liệu (Công nghệ): đường kẻ mảnh tô line, nằm ngang hoặc dọc, kẻ hết bảng, các hàng cao bằng nhau; hàng đầu tô bg, chữ đậm; ô chữ
   căn trái cách lề 8, ô số căn phải cách lề 8; chữ vừa ô. Trả về các hàng dưới hàng đầu: [[chữ, số], …]. */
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
      assert.ok(P.some((p) => { const d = p.points.trim().split(/\s+/).map((s) => s.split(",").map(Number)); return d.length === 3 && d.some(([a, b]) => a === cx && b === y) && d.filter(([, b]) => b < y).length === 2 && p.fill === "ink"; }), "đầu mũi tên chạm ô " + (i + 1));
    }
    return t[0].t;
  });
  assert.equal(chu.filter((t) => t === "?").length, 1, "sơ đồ có đúng một ô “?”");
  assert.ok(L.length === R.length - 1 && P.length === R.length - 1 && TX.length === R.length, "sơ đồ các bước: không có nét, chữ thừa");
  return chu;
};

/* ---------- bộ tính công thức bảng tính (như tests/tin-congnghe7-ck1.js) ----------
   Công thức như sách: bắt đầu bằng dấu =, phép + - * / ^, ngoặc tròn, địa chỉ ô (B2), vùng (B2:B6); hàm SUM, AVERAGE, MAX, MIN, COUNT (chỉ xét
   ô chứa số, bỏ qua ô trống, ô chữ). o: giá trị các ô (ngày tháng là số ngày). Công thức viết sai thì báo lỗi. */
const vung = (s) => { const [p, q] = s.split(":"), m = (x) => x.match(/^([A-Z]+)(\d+)$/), a = m(p), b = m(q || p), ra = [];
  for (let c = soCot(a[1]); c <= soCot(b[1]); c++) for (let r = +a[2]; r <= +b[2]; r++) ra.push(tenCot(c) + r); return ra; };
function tinh(f, o) {
  assert.ok(f.startsWith("="), "công thức bắt đầu bằng dấu =: " + f);
  const tk = [], re = /\s*(?:(\d+(?:\.\d+)?)|([A-Z]+\d+(?::[A-Z]+\d+)?)|([A-Z]+)\(|([-+*/^(),]))/y;
  let m, i = 1;
  for (re.lastIndex = 1; i < f.length; i = re.lastIndex) { m = re.exec(f); assert.ok(m, "không đọc được công thức: " + f); tk.push(m[1] ? { n: +m[1] } : m[2] ? { ref: m[2] } : m[3] ? { fn: m[3] } : { op: m[4] }); }
  let p = 0;
  const nhin = () => tk[p], an = (op) => { assert.ok(tk[p] && tk[p].op === op, `công thức thiếu “${op}”: ${f}`); p++; };
  const so = (x) => (Array.isArray(x) ? assert.fail("vùng đứng một mình: " + f) : x === "" || x === undefined ? 0 : typeof x === "number" ? x : assert.fail("phép tính với ô chữ: " + f));
  const cong = () => { let a = nhan(); while (nhin() && ["+", "-"].includes(nhin().op)) { const op = tk[p++].op, b = nhan(); a = op === "+" ? so(a) + so(b) : so(a) - so(b); } return a; };
  const nhan = () => { let a = mu(); while (nhin() && ["*", "/"].includes(nhin().op)) { const op = tk[p++].op, b = mu(); a = op === "*" ? so(a) * so(b) : so(a) / so(b); } return a; };
  const mu = () => { const a = mot(); if (nhin() && nhin().op === "^") { p++; return so(a) ** so(mu()); } return a; };
  const mot = () => { const t = tk[p++]; assert.ok(t, "công thức thiếu phần sau: " + f);
    if (t.op === "-") return -so(mot());
    if (t.op === "(") { const v = cong(); an(")"); return v; }
    if ("n" in t) return t.n;
    if (t.ref) return t.ref.includes(":") ? vung(t.ref) : (o[t.ref] === undefined ? "" : o[t.ref]);
    if (t.fn) { const ts = [cong()]; while (nhin() && nhin().op === ",") { p++; ts.push(cong()); } an(")"); assert.ok(HAM[t.fn], "hàm lạ: " + t.fn); return HAM[t.fn](ts); }
    assert.fail("không đọc được công thức: " + f); };
  const soTrong = (ts) => ts.flatMap((x) => (Array.isArray(x) ? x.map((c) => o[c]) : [x])).filter((v) => typeof v === "number");
  const HAM = {
    SUM: (ts) => sum(soTrong(ts)),
    AVERAGE: (ts) => { const a = soTrong(ts); assert.ok(a.length, "AVERAGE không có số"); return sum(a) / a.length; },
    MAX: (ts) => Math.max(...soTrong(ts)),
    MIN: (ts) => Math.min(...soTrong(ts)),
    COUNT: (ts) => soTrong(ts).length
  };
  const v = cong();
  assert.equal(p, tk.length, "công thức còn thừa: " + f);
  return v;
}
// các công thức có trong một đoạn chữ: dấu = liền với chữ hoa, chữ số hay dấu ngoặc, đến khoảng trắng gần nhất (bỏ dấu câu ở cuối)
const congThuc = (s) => [...String(s).matchAll(/(?<![\p{L}\d])=[A-Z(\d][^\s]*/gu)].map((m) => {
  let f = m[0].replace(/[.,;]+$/, "");
  while (f.endsWith(")") && (f.match(/\)/g) || []).length > (f.match(/\(/g) || []).length) f = f.slice(0, -1).replace(/[.,;]+$/, "");
  return f;
});

/* ---------- bảng theo sách (OnUp-Book lop-7/tin-hoc-7, lop-7/cong-nghe-7; page-N là trang in N − 1) ---------- */
// Tin học 7, tr. 53: in dữ liệu: đánh dấu vùng muốn in, File/Print, nhập các thông số in, nháy nút Print (chữ nhận ra từng bước)
const BUOC_IN = ["Chọn vùng", "File", "máy in", "nút Print"];
// Tin học 7, tr. 62: mỗi trang chiếu chỉ nên có khoảng 5 đến 7 dòng
const DONG_TOI_DA = 7;
// Công nghệ 7, tr. 41: vật nuôi phổ biến chia thành hai nhóm chính là gia súc và gia cầm
const NHOM_VN = { "Lợn": "gia súc", "Bò": "gia súc", "Trâu": "gia súc", "Dê": "gia súc", "Gà": "gia cầm", "Vịt": "gia cầm", "Ngan": "gia cầm", "Ngỗng": "gia cầm" };
// Công nghệ 7, tr. 45: biogas là khí sinh ra khi vi sinh vật lên men, phân huỷ chất hữu cơ; dùng đun nấu, chạy máy phát điện
const BIOGAS = ["Gom phân, nước thải của chuồng nuôi", "Đưa chất thải xuống hầm biogas", "Vi sinh vật lên men, sinh ra khí", "Dùng khí để đun nấu, chạy máy phát điện"];
// Công nghệ 7, tr. 53, Hình 11.2: bốn nhóm nguyên nhân gây bệnh cho vật nuôi
const NGUYEN_NHAN = { "Gà có mạt bám đầy dưới cánh": "Động vật kí sinh", "Đàn vịt nhiễm khuẩn qua nguồn nước bẩn": "Vi sinh vật gây bệnh",
  "Lợn con run rẩy, co ro trong đợt rét đậm": "Môi trường sống không thuận lợi", "Gà mổ phải thóc có tẩm thuốc diệt chuột": "Thức ăn không an toàn" };
// Công nghệ 7, tr. 51: thời gian mang thai (ngày)
const MANG_THAI = { "lợn": [113, 115], "bò": [280, 283], "trâu": [315, 320], "dê": [145, 157] };

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a, o hoặc r theo l). */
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
  { id: T.de1, has: "ô A1 ghi tên bảng, ô C1 ghi", right: (q) => {
    const { o, cot } = docTrang(q.svg), [a, b] = q.q.match(/vùng ([A-Z]+\d+):([A-Z]+\d+)/).slice(1), vg = vung(a + ":" + b);
    assert.ok(vg.every((c) => cot.includes(c.replace(/\d+/, ""))), "vùng gộp nằm trong trang tính ở hình");
    const coChuO = vg.filter((c) => c in o); assert.ok(coChuO.length === 2 && coChuO[0] === a, "vùng gộp có chữ ở ô đầu và một ô khác");
    assert.ok(q.q.includes(`ô ${coChuO[1]} ghi “${o[coChuO[1]]}”`), "đề bài nói đúng chữ của ô thứ hai");
    return `Một ô gộp có địa chỉ ${a}, chỉ còn chữ của ô ${a}`; } }, // Tin học 7, tr. 48: ô gộp có địa chỉ, dữ liệu của ô đầu tiên bên trái
  { id: T.de1, has: "Ô B2 chứa ngày 25/12/2026", right: (q) => { const [d] = q.q.match(/ngày (\d+\/\d+\/\d{4})/).slice(1), [k] = soCua(/=B2\+(\d+)/, q.q); return ghiNgay(ngay(d) + k); } },
  { id: T.de1, has: "=AVERAGE(B2:B6)", right: (q) => { const o = docTrang(q.svg).o;
    assert.ok(o.B3 === "Mưa" && !("B5" in o), "ô B3 ghi “Mưa”, ô B5 trống như đề bài"); return tinh("=AVERAGE(B2:B6)", o); } },
  { id: T.de1, has: "nháy nút phải chuột vào tên “Tháng 3”, chọn Insert/Worksheet", right: (q) => { // Tin học 7, tr. 51: trang mới chèn trước trang được chọn
    const { ten } = docThe(q.svg), k = ten.indexOf("Tháng 3"); assert.ok(k > 0, "trang “Tháng 3” không đứng đầu"); return `Giữa “${ten[k - 1]}” và “${ten[k]}”`; } },
  { id: T.de1, has: "là ý con của mục “Chuẩn bị”", right: (q) => {
    const { dong } = docChieu(q.svg), k = dong.findIndex((d) => d.t === "Chuẩn bị"); assert.ok(k >= 0 && dong[k].bac === 1);
    const con = []; for (let i = k + 1; i < dong.length && dong[i].bac === 2; i++) con.push(dong[i].t);
    q.o.slice(1).forEach((o) => assert.ok(!con.includes(o) && dong.some((d) => d.t === o), "lựa chọn sai là một dòng khác của trang chiếu: " + o));
    return lc(q, (o) => con.includes(o)); } },
  { id: T.de1, has: "ảnh vừa chèn che mất một phần dòng tiêu đề", right: (q) => { const c = docChieu(q.svg);
    assert.ok(c.tieuDe && c.anh && c.cheTieuDe, "ảnh che tiêu đề trong hình"); return "Send Backward"; } }, // Tin học 7, tr. 66: Format/Arrange/Send Backward
  // Tin học: Đề 2
  { id: T.de2, has: "Trang tính ở hình đang có một cột bị ẩn", right: (q) => { const { cot, an } = docTrang(q.svg);
    assert.equal(an.length, 1, "đúng một cột bị ẩn"); const k = cot.findIndex((c) => soCot(c) > soCot(an[0]));
    return `Cột ${cot[k - 1]} và cột ${cot[k]}`; } }, // Tin học 7, tr. 48: chọn các cột xung quanh vị trí cột bị ẩn rồi chọn Unhide
  { id: T.de2, has: "ô D3 có công thức =C3/B3", right: (q) => Math.round(tinh("=C3/B3", docTrang(q.svg).o) * 100) },
  { id: T.de2, has: "Ô D3 có công thức =C3-B3", right: (q) => tinh("=C3-B3", docTrang(q.svg).o) },
  { id: T.de2, has: "Ô B2 chứa số 7.456", right: (q) => { const [b] = q.q.match(/số (\d+\.\d+)/).slice(1), [k] = soCua(/=B2\*(\d+)/, q.q);
    assert.ok(q.q.includes("hiện " + (Math.round(+b * 100) / 100).toFixed(2)), "đề bài ghi đúng số hiện khi lấy hai chữ số thập phân");
    return String(Math.round(+b * k * 1e6) / 1e6); } },
  { id: T.de2, has: "in riêng phần điểm của tổ 1", right: (q) => { q.o.forEach((o, i) => assert.ok(o.includes(BUOC_IN[i]), "bước " + (i + 1) + " của việc in: " + o)); return q.o; } },
  { id: T.de2, has: "là các trang tính của tệp điểm thi đua", right: (q) => { const { ten } = docThe(q.svg), dau = ten[0], sau = ten.slice(1);
    assert.deepEqual(sau.concat(dau), ten.slice().sort(), "kéo trang đầu ra sau trang cuối thì đúng thứ tự");
    return `Kéo thả tên “${dau}” sang bên phải tên “${sau[sau.length - 1]}”`; } }, // Tin học 7, tr. 52: kéo thả tên trang tính để đổi thứ tự
  { id: T.de2, has: "là một trang nội dung trong bài", right: (q) => { const c = docChieu(q.svg);
    assert.ok(!c.tieuDe && c.dong.length <= DONG_TOI_DA && c.dong.every((d) => d.bac === 1), "trang chiếu chưa có tiêu đề, ít dòng"); return "Thêm một dòng tiêu đề nêu điều cả trang muốn nói"; } },
  { id: T.de2, has: "của Vinh có 20 dòng chữ", right: (q) => { const [d] = soCua(/có (\d+) dòng chữ/, q.q); assert.ok(q.q.includes("5 đến " + DONG_TOI_DA + " dòng")); return Math.ceil(d / DONG_TOI_DA); } },
  // Công nghệ: Đề 1
  { id: C.de1, has: "Trang trại có tất cả bao nhiêu con gia cầm", right: (q) => { const h = docBang(q.svg);
    h.forEach(([t]) => assert.ok(NHOM_VN[t], "bảng nhóm vật nuôi có " + t)); assert.ok(h.some(([t]) => NHOM_VN[t] === "gia súc"), "bảng có cả gia súc");
    return sum(h.filter(([t]) => NHOM_VN[t] === "gia cầm").map(([, v]) => v)); } },
  { id: C.de1, has: "được phối giống ngày 10/3/2027", right: (q) => { const [d] = q.q.match(/ngày (\d+\/\d+\/\d{4})/).slice(1), [k] = soCua(/khoảng (\d+) ngày/, q.q);
    assert.ok(k >= MANG_THAI["lợn"][0] && k <= MANG_THAI["lợn"][1], "thời gian mang thai của lợn như sách"); return ghiNgay(ngay(d) + k); } },
  { id: C.de1, has: "Nối mỗi trường hợp vật nuôi bị bệnh", right: (q) => q.l.map((l) => { assert.ok(NGUYEN_NHAN[l], "bảng nguyên nhân có " + l); return NGUYEN_NHAN[l]; }) },
  { id: C.de1, has: "Đàn gà nhà cô Hạnh có 230 con", right: (q) => { const [con, lo] = soCua(/có (\d+) con.*Mỗi lọ vaccine có (\d+) liều/, q.q); return Math.ceil(con / lo); } },
  // Công nghệ: Đề 2
  { id: C.de2, has: "tận dụng chất thải chăn nuôi bằng hầm biogas", right: (q) => buoc(q, BIOGAS) },
  { id: C.de2, has: "con nào có thời gian mang thai dài nhất", right: (q) => { const ten = (o) => { const t = o.replace(/^Con /, "").replace(/ nái$/, "").toLowerCase(); assert.ok(MANG_THAI[t], "bảng mang thai có " + t); return t; };
    return lc(q, (o) => q.o.every((x) => MANG_THAI[ten(o)][0] >= MANG_THAI[ten(x)][0])); } },
  { id: C.de2, has: "Trại nuôi 15 con bê", right: (q) => { const [con, kg, ngayN] = soCua(/nuôi (\d+) con bê, mỗi con ăn khoảng (\d+) kg.*Trong (\d+) ngày/, q.q); return con * kg * ngayN; } },
  { id: C.de2, has: "phun thuốc khử khuẩn nền chuồng", right: (q) => { const [l, d, r] = soCua(/cần (\d+(?:,\d+)?) lít dung dịch; nền chuồng hình chữ nhật dài (\d+) m, rộng (\d+) m/, q.q); return l * d * r; } },
];
let n = 0, nCt = 0; // số câu đã tính lại hoặc đọc lại hình; số công thức trong câu Tin học đã đọc
const checked = new Set();
const chayChecks = (list) => list.forEach((c) => {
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
chayChecks(CHECKS);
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
// mọi công thức trong câu Tin học đọc được, số trong công thức nhỏ hơn 1 000
{
  let dem = 0;
  T.kho.forEach((q) => [q.q, q.x].concat(q.o || []).forEach((s) => congThuc(s).forEach((f) => {
    dem++;
    const o = {}; (f.match(/[A-Z]+\d+(?::[A-Z]+\d+)?/g) || []).forEach((r) => vung(r).forEach((c) => { o[c] = 1; })); // mỗi ô một số để thử đọc công thức
    tinh(f, o);
    (f.replace(/[A-Z]+\d+/g, "").match(/\d+/g) || []).forEach((x) => assert.ok(+x < 1000, "số trong công thức nhỏ hơn 1 000: " + f));
  })));
  assert.ok(dem >= 5, "kho Tin học có các công thức để đọc lại"); nCt = dem;
}

/* ---------- chữ, lời dặn ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// tên nhân vật của sách Tin học 6, 7 (An, Minh, Khoa) và Công nghệ 6 (Hoa, Lan): không dùng làm tên người trong câu
const TEN_SACH = ["An", "Minh", "Khoa", "Hoa", "Lan"];
kho.forEach((q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []).forEach((s) => {
  const at = q.src + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy|thỏa|kỹ|lý)(?![\p{L}])/iu.test(s), at + ": dấu thanh, chữ kiểu sách (hoá, khoẻ, luỹ, kĩ, lí)");
  TEN_SACH.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên nhân vật của sách “" + t + "”"));
  assert.ok(!/(?<![,\d])\d{5,}/.test(s), at + ": số từ 10 000 ngăn hàng nghìn bằng khoảng trắng");
  assert.ok(!/\d\.\d/.test(s) || q.q.includes("dùng dấu chấm thập phân"), at + ": dấu phẩy thập phân (chỉ câu nói rõ phần mềm bảng tính dùng dấu chấm thập phân mới ghi kiểu 7.456)");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
}));
// lời dặn: các bài theo mục lục sách in năm 2026, nhắc phần trường có thể dạy khác, không có câu về đề chung của Sở (lớp 7 không thuộc Thông tư 89/2026)
const BAI = {
  [T.m]: ["Bài 9 Trình bày bảng tính", "Bài 10 Hoàn thiện bảng tính", "Bài 11 Tạo bài trình chiếu", "Bài 12 Định dạng đối tượng trên trang chiếu", "Bài 13 (hiệu ứng động)", "Bài 8"],
  [C.m]: ["Chương III Chăn nuôi", "Bài 9 Giới thiệu về chăn nuôi", "Bài 10 Nuôi dưỡng và chăm sóc vật nuôi", "Bài 11 Phòng và trị bệnh cho vật nuôi",
    "Bài 8 Trồng, chăm sóc và bảo vệ rừng", "Bài 12 Chăn nuôi gà thịt trong nông hộ"]
};
MON.forEach((s) => s.from.forEach((id) => {
  const note = bank(id).note;
  BAI[s.m].forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
  assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
}));
T.from.forEach((id) => assert.ok(bank(id).note.includes("13 câu về bảng tính (Bài 9–10), 12 câu về bài trình chiếu (Bài 11–12)"), id + ": lời dặn Tin học ghi số câu về bảng tính, bài trình chiếu"));
T.from.forEach((id) => { const d = bank(id).questions, bt = d.filter((q) => /bảng tính/.test(q.topic)).length; assert.equal(bt, 13, id + ": 13 câu về bảng tính"); });

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "trang tính", "ý nào",
  "trang chiếu", "bài trình", "trình chiếu", "vật nuôi", "chăn nuôi", "làm thế", "thế nào"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
// chủ đề theo thứ tự bài của sách (mục lục trong README của cuốn ở OnUp-Book); Bài 13 của Tin học (thực hành tổng hợp) không có chủ đề riêng
const CHU_DE = {
  [T.m]: ["Trình bày bảng tính", "Hoàn thiện bảng tính", "Tạo bài trình chiếu", "Định dạng đối tượng trên trang chiếu"],
  [C.m]: ["Giới thiệu về chăn nuôi", "Nuôi dưỡng và chăm sóc vật nuôi", "Phòng và trị bệnh cho vật nuôi"]
};
MON.forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = s.kho, N = p.n, de = s.from.map((id) => bank(id).questions);
  assert.deepEqual(Object.keys(M), CHU_DE[s.m], s.pool + ": chủ đề của ma trận theo thứ tự bài");
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  const b = Math.round(0.4 * N), h = Math.round(0.32 * N);
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [b, h, N - b - h], s.pool + ": ma trận 40% Biết, 32% Hiểu, 28% Vận dụng");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
    assert.ok(d.some((q) => q.type === "tf4") && d.some((q) => q.type === "num" || q.type === "fill"), `${s.pool}: Đề ${i + 1} có câu đúng/sai 4 ý và câu trả lời ngắn`);
    assert.ok(d.every((q) => ["mc", "tf4", "num", "fill", "match", "order"].includes(q.type)), `${s.pool}: Đề ${i + 1} chỉ có dạng câu của khung Công văn 7991 (không tự luận)`);
  });
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần)
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 6 và kho lớp 7 cuối kì I (Rút ra N25): đề bài cùng các lựa chọn, ô nối có từ một
  // nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(cu.some((e) => e.f === s.lop6) && cu.some((e) => e.at.startsWith(s.ck1)), s.pool + ": có kho lớp 6 và kho cuối kì I cùng môn để so");
    K.forEach((q) => { const c = capAm(q); cu.forEach((e) => {
      const chung = [...c].filter((x) => e.c.has(x)).length;
      assert.ok(chung / Math.min(c.size, e.c.size) < 0.5, `gần trùng câu của kho cũ ${e.at}: ${q.src} “${q.q.slice(0, 50)}”`);
    }); });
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

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung cả chủ đề, đề
   ngẫu nhiên rút chung hai đề. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”,
   “bằng”, “được”); cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính. Đáp án
   bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách
   đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của môn (thao tác chuột, phím; tên trang tính, vật nuôi hay gặp) mà tests/soat-nhap.js
   không coi là lộ đáp án. ---------- */
const CUM_CHUNG = ["nháy nút phải", "nút phải chuột", "phải chuột vào", "phải chuột rồi", "chuột rồi chọn", "chuột vào tên", "đó nháy nút", "nháy đúp chuột",
  "đúp chuột vào", "rồi nhấn enter", "tổ hợp phím", "hợp phím ctrl", "các trang tính", "trang tính mới", "của trang tính", "chất dinh dưỡng"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const chuDo = (q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []);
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
      cap.filter(([l, r]) => Tp.some((t) => coCum(t, l.toLowerCase())) && Tp.some((t) => coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      lien.filter(([a, b]) => Tp.some((t) => coCum(t, a.toLowerCase())) && Tp.some((t) => coCum(t, b.toLowerCase()))).forEach(([a, b]) => lo.push(at + a + " | " + b));
      cum.filter((s) => Tp.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const ten = new Map();
MON.forEach((s) => s.from.forEach((id) => s.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/7-gk2-/, "-") + "#" + (i + 1)))));
const loAll = [], chuAll = [];
MON.forEach((s) => { const r = doLo(s.kho, (q) => ten.get(q), () => true); loAll.push(...r.lo); chuAll.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N7-gk2-tin-congnghe): chữ chung, câu kia không cho biết điều câu này hỏi
const DA_XEM = [];
assert.deepEqual(chuAll, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 15”, cả hai vế một cặp nối, hai ô sắp xếp liền nhau, lựa chọn đúng, chữ trong hình
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("Muốn thêm một trang tính mới vào tệp bảng tính");
  assert.ok(khac, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("=AVERAGE(B2:B6)"), gia(khac, "Ví dụ: =AVERAGE(B2:B6) = 15.")]), ["15"]);
  assert.deepEqual(thu([tim("in riêng phần điểm của tổ 1"), gia(khac, "Mở thẻ File rồi chọn lệnh Print, sau đó Đặt máy in, khổ giấy, hướng giấy.")]), ["Mở thẻ File rồi chọn lệnh Print | Đặt máy in, khổ giấy, hướng giấy"]);
  assert.deepEqual(thu([tim("ảnh vừa chèn che mất một phần dòng tiêu đề"), gia(khac, "Lệnh Send Backward đưa ảnh xuống dưới.")]), ["Send Backward"]);
  assert.deepEqual(thu([tim("là ý con của mục “Chuẩn bị”"), Object.assign({}, khac, { svg: '<svg viewBox="0 0 100 20"><text x="5" y="15" font-size="13">Trang trí gian hàng</text></svg>' })]), ["Trang trí gian hàng"]);
  assert.deepEqual(thu([tim("của Vinh có 20 dòng chữ"), gia(khac, "Cần 3 trang.")]), []); // số dưới 10 không dò
}

/* ---------- bộ đọc hình, bộ tính công thức tự thử với hình, công thức cố ý viết sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has));
  const trang = tim("=AVERAGE(B2:B6)").svg, an = tim("Trang tính ở hình đang có một cột bị ẩn").svg, the = tim("là các trang tính của tệp điểm thi đua").svg;
  const chieu = tim("là ý con của mục “Chuẩn bị”").svg, anh = tim("ảnh vừa chèn che mất một phần dòng tiêu đề").svg;
  assert.throws(() => docTrang(trang.replace('font-weight="700">Số chậu<', '>Số chậu<')), /tiêu đề/, "bộ đọc trang tính bắt hàng tiêu đề không đậm");
  assert.throws(() => docTrang(trang.replace(/text-anchor="end" font-size="13">18</, 'font-size="13">18<')), /căn|không phải số/, "bộ đọc trang tính bắt ô số không căn phải");
  assert.throws(() => docTrang(an.replace(">D<", ">B<")), /tăng dần/, "bộ đọc trang tính bắt tên cột không tăng dần");
  assert.deepEqual(docTrang(an).an, ["C"], "bộ đọc trang tính thấy cột C bị ẩn");
  assert.throws(() => docThe(the.replace('fill="bg" stroke="line"', 'fill="surface" stroke="ink"')), /đang mở|surface/, "bộ đọc thanh tên bắt hai trang cùng đang mở");
  assert.throws(() => docChieu(chieu.replace('<circle cx="46"', '<circle cx="22"')), /chấm/, "bộ đọc trang chiếu bắt chấm đầu dòng sai bậc");
  assert.throws(() => docChieu(chieu.replace(/x="56" y="(\d+)" font-size="13"/, 'x="32" y="$1" font-size="13"')), /bậc/, "bộ đọc trang chiếu bắt dòng không đúng bậc");
  assert.throws(() => docChieu(anh.replace('<rect x="150" y="8" width="120" height="44"', '<rect x="20" y="8" width="120" height="44"').replace(/<rect x="207" /, '<rect x="77" ').replace('<circle cx="210"', '<circle cx="80"')), /che các dòng/, "bộ đọc trang chiếu bắt ảnh che dòng nội dung");
  assert.throws(() => tinh("=SUM(B2:B4", { B2: 1 }), /thiếu/, "bộ tính bắt thiếu ngoặc");
  assert.throws(() => tinh("(B2+C2)/2", {}), /dấu =/, "bộ tính bắt công thức không có dấu =");
  assert.throws(() => ngay("31/4/2027"), /không có thật/, "bộ đọc ngày bắt ngày không có thật");
  assert.equal(tinh("=C2-B2", { B2: ngay("28/2/2027"), C2: ngay("1/3/2027") }), 1, "hiệu hai ngày là số ngày");
  assert.equal(ghiNgay(ngay("31/12/2026") + 1), "1/1/2027", "cộng ngày sang năm mới");
  assert.equal(tinh("=AVERAGE(A1:A3)+2^3", { A1: 4, A2: "x", A3: 8 }), 14, "AVERAGE bỏ qua ô chữ; luỹ thừa");
  daDoc.clear();
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ, tên lệnh, mục của phần mềm như sách: mỗi tên tính là một từ
const GOP = ["format cells", "merge center", "move or copy", "create a copy", "title and content", "title slide", "use 1000 separator", "decimal places",
  "clear contents", "bullets and numbering", "picture border", "picture styles", "send backward", "bring forward", "insert picture", "sort filter",
  "new slide", "kim dong", "dong tao", "phu quoc", "hung yen", "viet nam", "ha noi"].sort((a, b) => b.length - a.length);
// cụm chung của môn (tên bài như sách, cách hỏi chung): không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Trình bày bảng tính", "Hoàn thiện bảng tính", "Tạo bài trình chiếu", "Định dạng đối tượng trên trang chiếu",
  "Thực hành tổng hợp", "Giới thiệu về chăn nuôi", "Nuôi dưỡng và chăm sóc vật nuôi", "Phòng và trị bệnh cho vật nuôi", "Chăn nuôi gà thịt trong nông hộ",
  "Trồng, chăm sóc và bảo vệ rừng", "Chương III Chăn nuôi", "vật nuôi cái sinh sản", "vật nuôi đực giống", "vật nuôi non"].sort((a, b) => b.length - a.length);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => {
  let t = String(s).normalize("NFC");
  TU_CHUNG.forEach((c) => { t = t.split(c).join(" | "); t = t.split(c.toLowerCase()).join(" | "); });
  t = " " + t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9|]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").trim();
});
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const ra = []; khongDau(s).split("|").forEach((p) => { const w = p.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); }); return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans != null ? [].concat(q.ans).map(String) : [], q.l || [], q.r || [], q.svg ? [chuHinh(q.svg)] : []);
// chuỗi k từ của kho mới có trong một danh sách chữ [mã, chữ]: dựng tập chuỗi của kho một lần rồi quét từng chữ
const soVoi = (ds, k) => {
  const cua = new Map();
  kho.forEach((q) => truong(q).forEach((s) => chuoi(s, k).forEach((c) => { if (!cua.has(c)) cua.set(c, new Set()); cua.get(c).add(ten.get(q)); })));
  MON.forEach((s) => s.from.forEach((id) => chuoi(bank(id).note, k).forEach((c) => { if (!cua.has(c)) cua.set(c, new Set()); cua.get(c).add(id + " lời dặn"); })));
  const bao = new Map();
  ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (cua.has(c)) { if (!bao.has(c)) bao.set(c, new Set()); bao.get(c).add(id); } } });
  return [...bao].flatMap(([c, ids]) => [...cua.get(c)].map((q) => `${q} ~ ${[...ids].join(", ")}: ${c}`));
};

/* ---------- không lặp kho cuối kì I cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của kho lớp 7 cuối kì I cùng
   môn; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
MON.forEach((s) => {
  const ck1 = BANKS.filter((b) => b.id.startsWith(s.ck1)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(ck1.length >= 50, "có kho cuối kì I để so: " + s.ck1);
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau);
  const deCu = ck1.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(ck1.flatMap(daCu));
  const trung = s.kho.flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I " + s.ck1 + ":\n" + [...new Set(trung)].join("\n"));
  s.kho.forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cuối kì I: " + d)));
});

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
console.log(n + " câu đã tính lại hoặc đọc lại hình (hai ngân hàng), " + nCt + " công thức trong câu Tin học đã đọc lại; kho " + kho.length + " câu, " + MON.map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
