// Kiểm tra hai ngân hàng lớp 7 cuối năm của Phiên N7-ck2-tin-congnghe: Tin học (data/banks/7-tin.js; ôn Bài 9–12, trọng tâm Chủ đề 5:
// Bài 14–16) và Công nghệ (data/banks/7-congnghe.js; ôn Chương III Chăn nuôi Bài 9–12, trọng tâm Chương IV Thuỷ sản Bài 14–15), theo mẫu
// tests/tin-congnghe7-gk2.js (bộ đọc trang tính, bảng, sơ đồ các bước, bộ tính công thức), tests/tin-congnghe6-ck2.js (sơ đồ khối, chạy sơ đồ
// khối) và tests/lsdl-gdcd7-ck2.js (chủ đề ôn đúng chữ của kho giữa kì II, câu ôn không trùng câu cùng chủ đề của kho đó, dò lộ với kho đó).
// Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia đúng ma trận) + đề ngẫu nhiên không có câu riêng; mã đề, số câu,
// số đề lấy từ danh mục (không ghi cứng).
// Câu trả lời bằng số, câu có hình, câu sắp xếp và các câu trắc nghiệm có phép tính, có thuật toán được nhận ra bằng một đoạn chữ của đề (has:
// đúng một câu, nằm ở đề ghi ở id); đáp án tính bằng code. Tin học: chạy lại mọi thuật toán trong câu theo đúng cách mô tả trong sách (OnUp-Book
// lop-7/tin-hoc-7, tr. 71–82): tìm kiếm tuần tự xét từ đầu danh sách, mỗi bước lặp một phần tử, dừng ở phần tử đầu tiên bằng giá trị cần tìm
// (không có thì xét hết); tìm kiếm nhị phân lấy vị trí giữa là phần nguyên của (vị trí đầu + vị trí cuối) : 2, nửa trước, nửa sau không gồm
// phần tử giữa, so sánh tên theo bảng chữ cái tiếng Việt; nổi bọt: vòng lặp thứ i so sánh các cặp cạnh nhau từ cuối dãy lên vị trí i, số
// đứng sau nhỏ hơn thì đổi chỗ (n − 1 vòng lặp); sắp xếp chọn: vòng lặp thứ i so sánh số ở vị trí i với từng số phía sau, gặp số nhỏ hơn thì
// đổi chỗ ngay. Bộ chạy thuật toán tự thử với các ví dụ của sách. Câu hỏi dãy sau vòng lặp thứ k của sắp xếp chọn phải cho cùng một dãy với
// cách “tìm số nhỏ nhất rồi đổi một lần” (để con học theo cách nào cũng đúng). Đọc lại hình: trang tính (như mẫu, hàng bị ẩn), dãy ô (số thứ
// tự vị trí, giá trị, ô đã bỏ khỏi vùng tìm kiếm), bảng danh sách, trang chiếu, sơ đồ khối đổi chỗ hai số (chạy sơ đồ với từng lựa chọn ở ô “?”); tính lại
// công thức bảng tính, định dạng phần trăm. Công nghệ: tính lại số liệu nuôi cá, nuôi gà theo bảng ghi trong script (lượng vôi bột, lượng
// thức ăn, độ trong trung bình, mật độ thả, số cá giống, lớp độn chuồng; mức dùng trong đề nằm trong khoảng của sách), thứ tự các bước chuẩn
// bị ao (CHUAN_BI_AO), sơ đồ quy trình nuôi cá (QUY_TRINH), sơ đồ ao (cống nối với kênh cấp nước, mương thoát nước). Câu trả lời bằng số, câu
// có hình, câu sắp xếp, câu nối nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (dấu thanh kiểu sách; số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; số trong công thức nhỏ hơn 1 000; không đơn vị
// hành chính cũ; không dùng tên nhân vật của sách Tin học 6, 7, Công nghệ 6), lời dặn (các bài theo mục lục, số câu ôn và trọng tâm, nhắc Bài
// 13 của Tin học, Chương II của Công nghệ; không nói đề chung của Sở), phạm vi Tin học, Công nghệ của kì thi ck2-l7, dạng câu (mỗi kho ít nhất
// 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một phần ba; mỗi đề cố định có câu đúng/sai 4 ý và câu trả lời ngắn), mức độ và ma trận (chủ đề
// theo thứ tự bài, 10 – 8 – 7, hai đề chia đúng; chủ đề ôn đúng chữ của kho giữa kì II, chủ đề mới không trùng; phần trọng tâm nhiều câu hơn
// hẳn phần ôn), chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn; đáp án đúng không dài hơn hẳn lựa chọn sai, là
// lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa
// chọn sai không cùng mở đầu một chữ mà đáp án đúng không có; rút thử nhiều lần (đúng ma trận, gặp đủ câu; đã làm hết một đề cố định thì rút
// toàn câu của đề kia); đề bài không trùng câu nào trong file, không gần trùng câu của các kho cùng môn (cả 6-tin.js, 6-congnghe.js); không lặp
// kho cuối kì I, giữa kì II cùng môn (đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho đó, đáp án không trùng); câu ôn không trùng
// câu cùng chủ đề của kho giữa kì II; dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn
// chủ đề” rút chung) và với lời dặn (số ở vị trí kết quả, hai ô sắp xếp liền nhau, chữ trong hình; đáp án bằng chữ in ra với DO_LO=1 để xem
// tay, đã xem ghi ở DA_XEM). Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi
// cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào
// trùng; DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình, bộ chạy thuật toán và bộ dò lộ tự thử với hình, thuật toán, câu cố ý viết sai.
// Chạy: node tests/tin-congnghe7-ck2.js → in MATH OK.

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
const T = { m: "tin", ten: "Tin học", pool: "tin7-ck2-ngau-nhien", file: "7-tin.js", lop6: "6-tin.js", cu: ["tin7-ck1-", "tin7-gk2-"], gk2: "tin7-gk2-ngau-nhien" };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe7-ck2-ngau-nhien", file: "7-congnghe.js", lop6: "6-congnghe.js", cu: ["congnghe7-ck1-", "congnghe7-gk2-"], gk2: "congnghe7-gk2-ngau-nhien" };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "7-ck2-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 7 && b.subject === s.ten && b.minutes === 35, id + ": khối 7, môn " + s.ten + ", 35 phút"); });
  s.from.forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
  assert.equal(p.questions.length, bank(s.de1).n + bank(s.de2).n, s.pool + ": kho là câu của hai đề cố định, không có câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src)), s.pool + ": câu nào cũng thuộc một đề cố định");
  assert.ok(p.n === bank(s.de1).n && p.n === bank(s.de2).n, s.pool + ": mỗi lần rút bằng số câu một đề cố định");
  s.kho = p.questions;
});
const kho = MON.flatMap((s) => s.kho);
{ // kì thi cuối năm học lớp 7 gắn đủ sáu mã; phạm vi ghi Tin học, Công nghệ như lời dặn
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l7");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "ck2-l7 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 9–16, trọng tâm Bài 14–16\./.test(ev.scope), "phạm vi của ck2-l7 ghi Tin học: Bài 9–16, trọng tâm Bài 14–16");
  assert.ok(/Công nghệ: Bài 9–15, trọng tâm Bài 14–15 \(trường kiểm tra cả Chương II Lâm nghiệp thì xem đề cương của trường\)\./.test(ev.scope), "phạm vi của ck2-l7 ghi Công nghệ: Bài 9–15, trọng tâm Bài 14–15 và nhắc Chương II");
}

/* ---------- số ---------- */
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 860" → 1860, "0,8" → 0.8
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
const ghiSo = (x) => String(Math.round(x * 1e6) / 1e6).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " "); // 1200 → "1 200", 1.8 → "1,8"

/* ---------- hình ---------- */
const dec = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: dec(m[2]) }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const same = (p, q) => close(p[0], q[0]) && close(p[1], q[1]);
const daDoc = new Set(); // hình đã đọc lại bằng code
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length; // ước bề rộng dòng chữ (Noto Sans)
const khung = (svg) => { const v = attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ").map(Number); return { w: v[2], h: v[3] }; };
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)
const soCot = (s) => [...s].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0), tenCot = (n) => (n > 26 ? tenCot(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + ((n - 1) % 26));

/* Trang tính (như tests/tin-congnghe7-gk2.js): đường kẻ mảnh tô line, kẻ hết bảng; hàng đầu (tên cột) và cột đầu (số hàng) tô bg, chữ muted ở
   giữa ô; tên cột, số hàng tăng dần, có thể nhảy cách (hàng, cột bị ẩn không vẽ); ô chữ căn trái cách lề 5, ô số căn phải cách lề 5, chữ vừa ô;
   hàng 1 là tiêu đề chữ đậm; ô số là số nguyên nhỏ hơn 1 000 hay phần trăm. Trả về { o, cot, hang, anHang } (anHang: các hàng bị ẩn). */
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
    else if (/^\d{1,3}%$/.test(t.t)) o[ten] = +t.t.slice(0, -1) / 100;
    else assert.fail("ô số là số nguyên nhỏ hơn 1 000 hay phần trăm: " + t.t);
  });
  const anHang = []; for (let i = 1; i < hang.length; i++) for (let k = hang[i - 1] + 1; k < hang[i]; k++) anHang.push(k);
  return { o, cot, hang, anHang };
};

/* Bảng (như tests/tin-congnghe7-gk2.js): đường kẻ mảnh tô line, kẻ hết bảng, các hàng cao bằng nhau; hàng đầu tô bg, chữ đậm; ô chữ căn trái
   cách lề 8, ô số căn phải cách lề 8; chữ vừa ô. Trả về các hàng dưới hàng đầu: [[chữ, số], …] và hàng đầu (dau). */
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
  return Object.assign(hang.slice(1), { dau: hang[0] });
};
// danh sách đánh số trong bảng: cột đầu là số thứ tự (hay vị trí) 1, 2, 3… liền nhau, cột thứ hai là tên; trả về các tên theo thứ tự
const docDanhSach = (svg) => {
  const h = docBang(svg);
  assert.ok(h.every((r, i) => r.length === 2 && r[0] === i + 1 && typeof r[1] === "string"), "danh sách: cột đầu đánh số 1, 2, 3… liền nhau, cột sau là tên");
  return h.map((r) => r[1]);
};

/* Trang chiếu (như tests/tin-congnghe7-gk2.js, không có ảnh): khung rect ở (0, 0) bằng cả hình, tô surface viền line; tiêu đề (nếu có) chữ đậm
   cỡ 18 ở x = 16, y = 32; các dòng nội dung từ y = 60 (có tiêu đề) hay 32, cách nhau 22; dòng bậc 1 chữ cỡ 15 ở x = 32, chấm tròn r = 3 tô ink ở
   (22, y − 5); dòng bậc 2 chữ cỡ 13 ở x = 56, chấm tròn r = 2.5 tô muted ở (46, y − 4); chữ không vượt quá x = 308; mọi dòng nội dung cùng một
   kiểu chữ (không dòng nào đậm, nghiêng hay tô màu riêng). Trả về { tieuDe, dong: [{ t, bac }] }. */
const docChieu = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect"), TX = texts(svg), CI = tags(svg, "circle");
  assert.ok(K.w === 320 && R.length === 1 && num(R[0], "x") === 0 && num(R[0], "y") === 0 && num(R[0], "width") === K.w && num(R[0], "height") === K.h && R[0].fill === "surface" && R[0].stroke === "line", "trang chiếu: khung tô surface viền line bằng cả hình");
  TX.forEach(coChu);
  const tdT = TX.filter((t) => t["font-weight"] === "700");
  assert.ok(tdT.length <= 1, "nhiều nhất một tiêu đề");
  const tieuDe = tdT[0] || null;
  if (tieuDe) assert.ok(+tieuDe.x === 16 && +tieuDe.y === 32 && tieuDe["font-size"] === "18" && 16 + rong(tieuDe) <= 304, "tiêu đề cỡ 18 ở (16, 32), vừa trang");
  const dongT = TX.filter((t) => t !== tieuDe).sort((a, b) => +a.y - +b.y);
  assert.ok(dongT.every((t) => !t.fill && !t["font-style"] && !t["text-decoration"]), "các dòng nội dung cùng một kiểu chữ, không dòng nào tô màu, nghiêng, gạch chân riêng");
  assert.equal(CI.length, dongT.length, "mỗi dòng một chấm đầu dòng");
  const dong = dongT.map((t, i) => {
    assert.equal(+t.y, (tieuDe ? 60 : 32) + 22 * i, "dòng thứ " + (i + 1) + " đặt đúng chỗ");
    const bac = +t.x === 32 && t["font-size"] === "15" ? 1 : +t.x === 56 && t["font-size"] === "13" ? 2 : 0;
    assert.ok(bac, "dòng bậc 1 cỡ 15 ở x = 32, bậc 2 cỡ 13 ở x = 56: " + t.t);
    assert.ok(+t.x + rong(t) <= 308, "dòng chữ vừa trang: " + t.t);
    const c = CI.filter((c) => close(+c.cy, +t.y - (bac === 1 ? 5 : 4)));
    assert.ok(c.length === 1 && +c[0].cx === (bac === 1 ? 22 : 46) && +c[0].r === (bac === 1 ? 3 : 2.5) && c[0].fill === (bac === 1 ? "ink" : "muted"), "chấm đầu dòng đúng bậc: " + t.t);
    return { t: t.t, bac };
  });
  assert.ok(!dong.length || dong[0].bac === 1, "dòng đầu tiên ở bậc 1");
  assert.ok(K.h >= (dongT.length ? +dongT[dongT.length - 1].y + 8 : 40), "trang chiếu cao đủ cho dòng cuối");
  return { tieuDe: tieuDe ? tieuDe.t : null, dong };
};

/* Sơ đồ các bước, từ trên xuống (như tests/tin-congnghe7-gk2.js): mỗi bước một ô (rect x = 10, cao 34, rộng bằng khung trừ 20), ô cách nhau
   50; chữ cỡ từ 13 ở giữa ô, vừa ô; ô có chữ “?” tô sun-soft viền sun, ô khác tô acc-soft viền acc; giữa hai ô liền nhau có một đoạn thẳng
   đứng (tô ink) và một tam giác chĩa xuống, đỉnh chạm cạnh trên ô dưới. Trả về danh sách chữ của các ô theo thứ tự. */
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
      assert.ok(P.some((p) => { const d = pts(p.points); return d.length === 3 && d.some(([a, b]) => a === cx && b === y) && d.filter(([, b]) => b < y).length === 2 && p.fill === "ink"; }), "đầu mũi tên chạm ô " + (i + 1));
    }
    return t[0].t;
  });
  assert.equal(chu.filter((t) => t === "?").length, 1, "sơ đồ có đúng một ô “?”");
  assert.ok(L.length === R.length - 1 && P.length === R.length - 1 && TX.length === R.length, "sơ đồ các bước: không có nét, chữ thừa");
  return chu;
};

/* Dãy ô: mỗi phần tử một ô (rect y = 24, cao 34, các ô rộng bằng nhau, liền nhau, viền line), tô surface; ô đã bỏ khỏi vùng tìm kiếm tô bg, chữ
   muted. Trên mỗi ô là số thứ tự vị trí (chữ muted cỡ 13 ở giữa ô, y < 24), tăng từ 1; trong ô là giá trị (giữa ô, vừa ô). Trả về
   { gt: các giá trị theo vị trí, bo: các vị trí đã bỏ }. */
const docDay = (svg) => {
  daDoc.add(svg);
  const K = khung(svg), R = tags(svg, "rect").sort((a, b) => num(a, "x") - num(b, "x")), TX = texts(svg);
  assert.ok(K.w <= 320 && R.length >= 3 && TX.length === 2 * R.length, "dãy ô: rộng không quá 320, mỗi ô một số thứ tự và một giá trị");
  const cw = num(R[0], "width"), x0 = num(R[0], "x");
  TX.forEach(coChu);
  const gt = [], bo = [];
  R.forEach((r, i) => {
    assert.ok(num(r, "y") === 24 && num(r, "height") === 34 && num(r, "width") === cw && close(num(r, "x"), x0 + i * cw) && r.stroke === "line", "dãy ô: các ô cao 34, rộng bằng nhau, liền nhau");
    assert.ok(["surface", "bg"].includes(r.fill), "dãy ô: ô tô surface, ô đã bỏ tô bg");
    const cx = x0 + i * cw + cw / 2, t = TX.filter((u) => u["text-anchor"] === "middle" && close(+u.x, cx));
    const tren = t.filter((u) => +u.y < 24), trong = t.filter((u) => +u.y > 24 && +u.y < 58);
    assert.ok(t.length === 2 && tren.length === 1 && trong.length === 1, "dãy ô: ô thứ " + (i + 1) + " có một số thứ tự ở trên, một giá trị ở trong");
    assert.ok(tren[0].fill === "muted" && tren[0].t === String(i + 1), "dãy ô: số thứ tự vị trí tăng từ 1: " + tren[0].t);
    assert.ok(rong(trong[0]) <= cw - 4, "dãy ô: giá trị vừa ô: " + trong[0].t);
    const xo = r.fill === "bg";
    assert.equal(trong[0].fill === "muted", xo, "dãy ô: chỉ giá trị ở ô đã bỏ mới tô muted");
    if (xo) bo.push(i + 1);
    gt.push(/^\d+$/.test(trong[0].t) ? +trong[0].t : trong[0].t);
  });
  return { gt, bo };
};

/* Sơ đồ khối (như tests/tin-congnghe6-ck2.js): Bắt đầu, Kết thúc là hình bầu dục tô moc-soft; nhập, thông báo là hình bình hành tô ioe-soft;
   bước xử lí là hình chữ nhật tô sun-soft; điều kiện là hình thoi tô ok-soft; mũi tên là polyline gồm đoạn ngang, đoạn dọc, đi từ giữa một
   cạnh (đỉnh hình thoi) của hình này tới giữa một cạnh của hình khác, đầu mũi tên là tam giác tô ink; hai đường ra của hình thoi có nhãn
   “Đúng”, “Sai” (chữ muted, gần đoạn đầu của đường, không đè lên hình nào, không chạm mũi tên). Trả về { nut, batDau, muiTen }. */
const rongChu = (t) => [...t].length * 7.7; // ước bề rộng chữ cỡ 14
const docSoDoKhoi = (svg) => {
  daDoc.add(svg);
  const nut = [];
  tags(svg, "ellipse").forEach((e) => { assert.equal(e.fill, "moc-soft", "hình bầu dục tô moc-soft"); const cx = num(e, "cx"), cy = num(e, "cy"), rx = num(e, "rx"), ry = num(e, "ry");
    nut.push({ kind: "se", cx, cy, w: 2 * rx, h: 2 * ry, trong: ([x, y]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, cong: [[cx, cy - ry], [cx, cy + ry], [cx - rx, cy], [cx + rx, cy]] }); });
  tags(svg, "rect").forEach((r) => { assert.equal(r.fill, "sun-soft", "bước xử lí là hình chữ nhật tô sun-soft"); const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    nut.push({ kind: "p", cx: x + w / 2, cy: y + h / 2, w, h, trong: ([a, b]) => a >= x && a <= x + w && b >= y && b <= y + h, cong: [[x + w / 2, y], [x + w / 2, y + h], [x, y + h / 2], [x + w, y + h / 2]] }); });
  const dau = [];
  tags(svg, "polygon").forEach((g) => {
    const p = pts(g.points);
    if (g.fill === "ink") { assert.equal(p.length, 3, "đầu mũi tên là tam giác"); dau.push(p[0]); return; }
    assert.equal(p.length, 4);
    if (g.fill === "ioe-soft") { // hình bình hành lệch 10: (x+10,y) (x+w,y) (x+w−10,y+h) (x,y+h)
      const x = p[3][0], y = p[0][1], w = p[1][0] - x, h = p[2][1] - y;
      assert.ok(close(p[0][0], x + 10) && close(p[1][1], y) && close(p[2][0], x + w - 10) && close(p[3][1], y + h), "hình bình hành đúng dạng");
      nut.push({ kind: "io", cx: x + w / 2, cy: y + h / 2, w, h, trong: ([a, b]) => a >= x && a <= x + w && b >= y && b <= y + h, cong: [[x + w / 2, y], [x + w / 2, y + h], [x + 5, y + h / 2], [x + w - 5, y + h / 2]] });
    } else if (g.fill === "ok-soft") { // hình thoi: trên, phải, dưới, trái
      const [t, r, b, l] = p;
      assert.ok(close(t[0], b[0]) && close(l[1], r[1]) && close(t[0] - l[0], r[0] - t[0]) && close(l[1] - t[1], b[1] - l[1]), "hình thoi đúng dạng");
      const cx = t[0], cy = l[1], w = r[0] - l[0], h = b[1] - t[1];
      nut.push({ kind: "d", cx, cy, w, h, trong: ([a, c]) => Math.abs(a - cx) / (w / 2) + Math.abs(c - cy) / (h / 2) <= 1, cong: [t, b, l, r] });
    } else assert.fail("màu hình lạ: " + g.fill);
  });
  const nhan = [];
  texts(svg).forEach((t) => {
    assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên");
    const p = [+t.x, +t.y - 5];
    if (t.fill === "muted") { assert.ok(["Đúng", "Sai"].includes(t.t), "nhãn của đường ra là Đúng hoặc Sai: " + t.t); nhan.push({ t: t.t, x: +t.x, y: +t.y }); return; }
    const n = nut.filter((k) => k.trong(p));
    assert.equal(n.length, 1, "chữ nằm trong đúng một hình: " + t.t);
    (n[0].dong = n[0].dong || []).push({ y: +t.y, t: t.t });
  });
  nut.forEach((n) => {
    assert.ok(n.dong && n.dong.length, "hình nào cũng có chữ");
    n.chu = n.dong.sort((a, b) => a.y - b.y).map((d) => d.t).join(" ");
    const cho = n.kind === "d" ? n.w * (1 - 18 / n.h) - 6 : n.kind === "io" ? n.w - 26 : n.w - 10; // chữ nằm gọn trong hình
    n.dong.forEach((d) => assert.ok(rongChu(d.t) <= cho, `chữ “${d.t}” rộng quá hình`));
    n.ra = [];
  });
  const timNut = (p) => { const n = nut.filter((k) => k.cong.some((c) => same(c, p))); assert.equal(n.length, 1, "đầu, cuối mũi tên ở giữa cạnh của đúng một hình: " + p); return n[0]; };
  const muiTen = tags(svg, "polyline").map((l) => {
    const p = pts(l.points), tu = timNut(p[0]), toi = timNut(p[p.length - 1]);
    assert.notEqual(tu, toi);
    assert.ok(dau.some((d) => same(d, p[p.length - 1])), "có đầu mũi tên ở cuối đường");
    p.slice(1).forEach((q, i) => assert.ok(close(q[0], p[i][0]) || close(q[1], p[i][1]), "mũi tên chỉ gồm đoạn ngang, đoạn dọc"));
    const m = { tu, toi, p };
    tu.ra.push(m);
    return m;
  });
  assert.equal(dau.length, muiTen.length, "mỗi mũi tên một đầu mũi tên");
  // nhãn Đúng, Sai: khung chữ (cỡ 13: rộng 7,4 mỗi chữ, cao từ y − 12 đến y + 3) không đè lên hình nào, cách mọi đoạn mũi tên ít nhất 4 và cách
  // đoạn đầu của đúng một đường ra của hình thoi dưới 12: đó là nhãn của đường ra này
  const cach = (k, a, b) => Math.hypot(Math.max(0, Math.min(a[0], b[0]) - k[2], k[0] - Math.max(a[0], b[0])), Math.max(0, Math.min(a[1], b[1]) - k[3], k[1] - Math.max(a[1], b[1])));
  nhan.forEach((n) => {
    const w = [...n.t].length * 7.4, k = [n.x - w / 2, n.y - 12, n.x + w / 2, n.y + 3], o = `nhãn ${n.t} ở (${n.x}, ${n.y})`;
    const diem = []; for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) diem.push([k[0] + (i * w) / 4, k[1] + (j * 15) / 2]);
    assert.ok(!nut.some((h) => diem.some((d) => h.trong(d))), o + " đè lên một hình");
    muiTen.forEach((m) => m.p.slice(1).forEach((b, i) => assert.ok(cach(k, m.p[i], b) >= 4, o + " chạm một mũi tên")));
    const m = muiTen.filter((h) => h.tu.kind === "d" && cach(k, h.p[0], h.p[1]) < 12);
    assert.equal(m.length, 1, o + " gần đúng một đường ra của hình thoi"); assert.ok(!m[0].nhan); m[0].nhan = n.t;
  });
  nut.forEach((n) => {
    if (n.kind === "d") assert.deepEqual(n.ra.map((m) => m.nhan).sort(), ["Sai", "Đúng"], "hình thoi có hai đường ra Đúng, Sai");
    else if (n.chu === "Kết thúc") assert.equal(n.ra.length, 0);
    else assert.equal(n.ra.length, 1, "hình “" + n.chu + "” có đúng một đường ra");
  });
  const batDau = nut.filter((n) => n.chu === "Bắt đầu");
  assert.equal(batDau.length, 1); assert.equal(nut.filter((n) => n.chu === "Kết thúc").length, 1);
  assert.ok(nut.every((n) => (n.kind === "se") === ["Bắt đầu", "Kết thúc"].includes(n.chu)), "chỉ Bắt đầu, Kết thúc là hình bầu dục");
  assert.ok(nut.filter((n) => n.kind === "io").every((n) => /^(Nhập|Thông báo) /.test(n.chu)), "hình bình hành chỉ để nhập hoặc thông báo");
  assert.ok(!muiTen.some((m) => m.toi === batDau[0]), "không mũi tên nào đi vào Bắt đầu");
  return { nut, batDau: batDau[0], muiTen };
};
/* biểu thức của sơ đồ khối: số, tên biến một chữ cái, + − × : và ngoặc */
const bieuThuc = (bt, env) => {
  let s = bt.replace(/×/g, "*").replace(/:/g, "/").replace(/−/g, "-");
  s = s.replace(/\p{L}+/gu, (v) => { assert.ok(v in env, "biến chưa có giá trị: " + v); return "(" + env[v] + ")"; });
  assert.ok(/^[\d+\-*/(). ]+$/.test(s), "biểu thức lạ: " + bt);
  return Function("return (" + s + ")")();
};
const dung = (dk, env) => {
  const m = /^(.+?) (<|>|≤|≥|=) (.+)\?$/.exec(dk);
  assert.ok(m, "điều kiện lạ: " + dk);
  const a = bieuThuc(m[1], env), b = bieuThuc(m[3], env);
  return { "<": a < b, ">": a > b, "≤": a <= b, "≥": a >= b, "=": a === b }[m[2]];
};
/* chạy sơ đồ khối: vao là giá trị lần lượt cho các biến của bước nhập; thay: chữ cho ô “?”; trả { ra: các giá trị được thông báo, lapMai } */
const chay = (G, vao, thay) => {
  const env = {}, ra = [], q = [].concat(vao || []);
  let n = G.batDau;
  for (let buoc = 0; buoc < 1000; buoc++) {
    if (n.chu === "Kết thúc") return { ra, env, lapMai: false };
    let tiep = n.ra[0];
    const chu = n.chu === "?" ? thay : n.chu;
    if (n.kind === "io" && /^Nhập /.test(chu)) {
      const ten = [...chu.matchAll(/(?<!\p{L})(\p{Ll})(?!\p{L})/gu)].map((m) => m[1]);
      assert.ok(ten.length, "bước nhập có tên biến: " + chu);
      ten.forEach((v) => { assert.ok(q.length, "thiếu giá trị nhập cho " + v); env[v] = q.shift(); });
    } else if (n.kind === "io") {
      const m = /^Thông báo (\p{L}+(?:, \p{L}+)*)$/u.exec(chu); assert.ok(m, "bước thông báo lạ: " + chu);
      m[1].split(", ").forEach((v) => { assert.ok(v in env, "thông báo biến chưa có giá trị: " + v); ra.push(env[v]); });
    } else if (n.kind === "p") {
      const m = /^(\p{L}) ← (.+)$/u.exec(chu); assert.ok(m, "bước xử lí là một phép gán: " + chu); env[m[1]] = bieuThuc(m[2], env);
    } else if (n.kind === "d") tiep = n.ra.find((m) => m.nhan === (dung(chu, env) ? "Đúng" : "Sai"));
    n = tiep.toi;
  }
  return { ra, env, lapMai: true };
};

/* Sơ đồ ao nuôi cá: hai dải dọc cao 160 tô acc-soft viền acc (kênh, mương), tên ghi phía trên mỗi dải (chữ muted, y < 26); ao ở giữa tô acc-soft
   viền acc; mỗi cống là một hình chữ nhật nhỏ tô line viền ink, cạnh trái và cạnh phải chạm một dải và ao; số của cống ghi trong vòng tròn
   (r = 11, tô surface viền ink) ngay phía trên cống. Trả về [{ so, noi: tên dải mà cống nối với ao }]. */
const docAo = (svg) => {
  daDoc.add(svg);
  const R = tags(svg, "rect"), TX = texts(svg), CI = tags(svg, "circle");
  TX.forEach(coChu);
  const dai = R.filter((r) => r.fill === "acc-soft" && num(r, "height") === 160).sort((a, b) => num(a, "x") - num(b, "x"));
  const ao = R.filter((r) => r.fill === "acc-soft" && num(r, "height") !== 160);
  assert.ok(dai.length === 2 && ao.length === 1 && dai.concat(ao).every((r) => r.stroke === "acc"), "sơ đồ ao: hai dải kênh, mương và một ao");
  const ben = (r) => [num(r, "x"), num(r, "x") + num(r, "width")];
  assert.ok(ben(dai[0])[1] < ben(ao[0])[0] && ben(ao[0])[1] < ben(dai[1])[0], "sơ đồ ao: ao nằm giữa hai dải");
  const tenDai = dai.map((d) => {
    const t = TX.filter((u) => u.fill === "muted" && +u.y < num(d, "y"));
    const gan = t.filter((u) => (u["text-anchor"] === "end" ? +u.x >= ben(d)[1] - 2 && +u.x - rong(u) < ben(d)[1] : +u.x <= ben(d)[0] + 2 && +u.x + rong(u) > ben(d)[0]));
    assert.equal(gan.length, 1, "sơ đồ ao: mỗi dải có đúng một tên ở phía trên"); return gan[0].t;
  });
  assert.deepEqual(tenDai.slice().sort(), ["Kênh cấp nước", "Mương thoát nước"], "sơ đồ ao: một kênh cấp nước, một mương thoát nước");
  const cong = R.filter((r) => r.fill === "line");
  assert.ok(cong.length === 2 && cong.every((r) => r.stroke === "ink"), "sơ đồ ao: hai cống tô line viền ink");
  return cong.map((c) => {
    const [x1, x2] = ben(c), y = num(c, "y");
    const trai = [dai[0], dai[1], ao[0]].find((k) => close(ben(k)[1], x1)), phai = [dai[0], dai[1], ao[0]].find((k) => close(ben(k)[0], x2));
    assert.ok(trai && phai && (trai === ao[0]) !== (phai === ao[0]), "sơ đồ ao: mỗi cống nối ao với một dải");
    const d = trai === ao[0] ? phai : trai;
    assert.ok(y > num(ao[0], "y") && y + num(c, "height") < num(ao[0], "y") + num(ao[0], "height"), "sơ đồ ao: cống nằm trong chiều cao của ao");
    const vong = CI.filter((v) => +v.cx > x1 && +v.cx < x2 && +v.cy < y && +v.cy > y - 30);
    assert.ok(vong.length === 1 && +vong[0].r === 11 && vong[0].fill === "surface" && vong[0].stroke === "ink", "sơ đồ ao: số của cống trong vòng tròn ngay phía trên cống");
    const so = TX.filter((u) => close(+u.x, +vong[0].cx) && Math.abs(+u.y - 5 - +vong[0].cy) <= 1 && /^\d$/.test(u.t));
    assert.equal(so.length, 1, "sơ đồ ao: mỗi vòng tròn một chữ số");
    return { so: +so[0].t, noi: tenDai[dai.indexOf(d)] };
  });
};

/* ---------- bộ tính công thức bảng tính (như tests/tin-congnghe7-gk2.js) ---------- */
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
  const HAM = { SUM: (ts) => sum(soTrong(ts)), AVERAGE: (ts) => { const a = soTrong(ts); assert.ok(a.length, "AVERAGE không có số"); return sum(a) / a.length; },
    MAX: (ts) => Math.max(...soTrong(ts)), MIN: (ts) => Math.min(...soTrong(ts)), COUNT: (ts) => soTrong(ts).length };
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

/* ---------- thuật toán như sách Tin học 7 (OnUp-Book lop-7/tin-hoc-7; page-N là trang in N − 1) ---------- */
// thứ tự chữ cái tiếng Việt (so sánh tên: chữ đứng trước là nhỏ hơn; bỏ dấu thanh, giữ ă, â, đ, ê, ô, ơ, ư; tên trùng chữ cái thì so dấu thanh)
const BANG_CHU = " aăâbcdđeêghiklmnoôơpqrstuưvxy"; // khoảng trắng đứng trước mọi chữ cái
const chuCai = (s) => [...String(s).toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC")].map((ch) => { const i = BANG_CHU.indexOf(ch); assert.ok(i >= 0, "chữ cái lạ trong tên: " + s); return i; });
const DAU_THANH = ["", "\u0300", "\u0309", "\u0303", "\u0301", "\u0323"]; // ngang, huyền, hỏi, ngã, sắc, nặng
const dauThanh = (s) => [...String(s).toLowerCase().normalize("NFD")].filter((ch) => DAU_THANH.includes(ch)).map((ch) => DAU_THANH.indexOf(ch));
const soSanh = (a, b) => { if (typeof a === "number") return a < b ? -1 : a > b ? 1 : 0; if (a === b) return 0; const x = chuCai(a), y = chuCai(b);
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  if (x.length !== y.length) return x.length - y.length;
  const u = dauThanh(a), v = dauThanh(b); for (let i = 0; i < Math.min(u.length, v.length); i++) if (u[i] !== v[i]) return u[i] - v[i];
  return u.length - v.length || (a < b ? -1 : 1); };
// tr. 72–73: xét lần lượt từ phần tử đầu tiên; bằng giá trị cần tìm thì dừng; hết danh sách thì không tìm thấy. Trả về { vt (0: không thấy), buoc }
const tuanTu = (a, x) => { for (let i = 0; i < a.length; i++) if (soSanh(a[i], x) === 0) return { vt: i + 1, buoc: i + 1 }; return { vt: 0, buoc: a.length }; };
// tr. 76: vị trí giữa là phần nguyên của (vị trí đầu + vị trí cuối) : 2; nửa trước, nửa sau không gồm phần tử giữa
const nhiPhan = (a, x) => {
  for (let i = 1; i < a.length; i++) assert.ok(soSanh(a[i - 1], a[i]) < 0, "tìm kiếm nhị phân cần dãy đã xếp tăng dần");
  let d = 1, c = a.length; const giua = [], vungXet = [];
  while (d <= c) { const g = Math.floor((d + c) / 2); giua.push(g); vungXet.push([d, c]); const k = soSanh(x, a[g - 1]); if (k === 0) return { vt: g, giua, vung: vungXet }; if (k < 0) c = g - 1; else d = g + 1; }
  return { vt: 0, giua, vung: vungXet };
};
// tr. 78–80: nổi bọt, vòng lặp thứ i (i = 1 … n − 1) so sánh các cặp cạnh nhau từ cuối dãy lên vị trí i, số đứng sau nhỏ hơn thì đổi chỗ
const noiBot = (a0) => { const a = a0.slice(), vong = [];
  for (let i = 0; i < a.length - 1; i++) { let doi = 0, ss = 0; for (let j = a.length - 1; j > i; j--) { ss++; if (a[j] < a[j - 1]) { [a[j], a[j - 1]] = [a[j - 1], a[j]]; doi++; } } vong.push({ day: a.slice(), doi, ss }); }
  return vong; };
// tr. 80–81: sắp xếp chọn (một phương án như sách): vòng lặp thứ i so sánh từng số phía sau với số ở vị trí i, nhỏ hơn thì đổi chỗ ngay
const chonSach = (a0) => { const a = a0.slice(), vong = [];
  for (let i = 0; i < a.length - 1; i++) { let doi = 0, ss = 0; for (let j = i + 1; j < a.length; j++) { ss++; if (a[j] < a[i]) { [a[i], a[j]] = [a[j], a[i]]; doi++; } } vong.push({ day: a.slice(), doi, ss }); }
  return vong; };
// cách sắp xếp chọn thường gặp ở nơi khác: tìm vị trí số nhỏ nhất phía sau rồi đổi một lần
const chonThuong = (a0) => { const a = a0.slice(), vong = [];
  for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) if (a[j] < a[m]) m = j; [a[i], a[m]] = [a[m], a[i]]; vong.push({ day: a.slice() }); }
  return vong; };
// cách nổi bọt thường gặp ở nơi khác: so sánh từ đầu dãy, số lớn nhất xuống cuối (dùng để nhận ra lựa chọn sai)
const noiBotXuoi = (a0) => { const a = a0.slice(), vong = [];
  for (let i = 0; i < a.length - 1; i++) { for (let j = 0; j < a.length - 1 - i; j++) if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]]; vong.push({ day: a.slice() }); }
  return vong; };
const ghiDay = (a) => a.join(", ");
{ // bộ chạy thuật toán tự thử với các ví dụ của sách
  assert.deepEqual(noiBot([4, 2, 3, 1]).map((v) => v.day), [[1, 4, 2, 3], [1, 2, 4, 3], [1, 2, 3, 4]], "nổi bọt như Hình 16.2–16.4");
  assert.deepEqual(chonSach([3, 4, 1, 5, 2]).map((v) => v.day), [[1, 4, 3, 5, 2], [1, 2, 4, 5, 3], [1, 2, 3, 5, 4], [1, 2, 3, 4, 5]], "sắp xếp chọn như Hình 16.5");
  const ten = ["An", "Bình", "Hoà", "Liên", "Mai", "Phương", "Trang", "Trúc", "Tước"];
  assert.deepEqual(nhiPhan(ten, "Trúc").giua, [5, 7, 8], "tìm “Trúc”: xét vị trí 5, 7, 8 như sách");
  assert.equal(nhiPhan(ten, "Xuân").giua.length, 4, "tên không có trong danh sách 9 tên: nhị phân 4 bước lặp như sách");
  assert.deepEqual([tuanTu(ten, "Trúc").buoc, tuanTu(ten, "Xuân").buoc], [8, 9], "tuần tự: 8 bước lặp tìm “Trúc”, 9 bước lặp kết luận không tìm thấy");
  assert.ok(soSanh("Đức", "Phúc") < 0 && soSanh("Ân", "Ánh") > 0 && soSanh("Hải", "Hà") > 0, "so sánh tên theo bảng chữ cái tiếng Việt");
}

/* ---------- bảng theo sách Công nghệ 7 (OnUp-Book lop-7/cong-nghe-7; page-N là trang in N − 1) ---------- */
const VOI = [7, 10];          // tr. 73: rắc vôi bột 7 – 10 kg/100 m² đáy ao
const THUC_AN = [3, 5];       // tr. 75: lượng thức ăn 3 – 5% khối lượng cá trong ao
const VIEN = { moi: ["1 – 2 mm", "30 – 35%"], lon: ["3 – 4 mm", "28 – 30%"] }; // tr. 75: thức ăn viên nổi khi mới thả, khi cá lớn
const NHIET_DO = [25, 28];    // tr. 77: nhiệt độ thích hợp (°C)
const DO_TRONG = [20, 30];    // tr. 77: độ trong thích hợp (cm)
const DON_CHUONG = [10, 15];  // tr. 57: lớp độn chuồng gà dày 10 – 15 cm
const CA_GIONG = { "chép": [100, 300], "trắm cỏ": [300, 500], "mè trắng": [300, 500], "rô phi": [50, 100], "trôi": [100, 200], "diêu hồng": [50, 100] }; // tr. 74, Bảng 15.1 (g/con)
// tr. 73: chuẩn bị ao: tháo (bơm) cạn → bắt cá còn sót, vệ sinh, hút bùn → rắc vôi bột (rồi phơi đáy ao) → lấy nước mới qua túi lưới (chữ nhận ra từng bước)
const CHUAN_BI_AO = ["cạn nước", "Bắt hết cá", "vôi bột", "nước mới"];
// tr. 73–77, 82: quy trình nuôi cá ao
const QUY_TRINH = ["Chuẩn bị ao nuôi", "Chuẩn bị và thả cá giống", "Chăm sóc, phòng, trị bệnh cho cá", "Thu hoạch cá"];
// tr. 59: cho gà ăn theo tuổi (ngày tuổi): dưới một tháng ăn tự do thức ăn giàu đạm; từ một đến ba tháng 3 – 4 bữa, cách nhau 3 – 4 giờ
const CHO_AN_GA = (ngay) => (ngay < 30 ? "Thức ăn giàu đạm, để sẵn trong máng" : ngay <= 90 ? "3 – 4 bữa" : "ăn tự do");

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a, o hoặc r theo l). */
const soCua = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const trong = (x, [a, b]) => x >= a && x <= b;
const buoc = (q, BANG) => { // sơ đồ các bước: khớp bảng, trừ ô “?”; đáp án là bước ở ô đó, lựa chọn sai không là bước nào của bảng
  const d = docBuoc(q.svg), k = d.indexOf("?");
  assert.deepEqual(d.filter((t, i) => i !== k), BANG.filter((t, i) => i !== k), "các ô của sơ đồ đúng như các bước theo sách");
  q.o.slice(1).forEach((o) => assert.ok(!BANG.includes(o), "lựa chọn sai là một bước của quy trình: " + o));
  return BANG[k];
};
const CHECKS = [
  // Tin học: Đề 1
  { id: T.de1, has: "hàng 4 và hàng 5 đang bị ẩn", right: (q) => { // Tin học 7, tr. 48: hàng bị ẩn vẫn còn dữ liệu
    const { o, anHang } = docTrang(q.svg), [b4, b5] = soCua(/B4 \(số (\d+)\) và B5 \(số (\d+)\)/, q.q);
    assert.deepEqual(anHang, [4, 5], "trang tính ẩn đúng hàng 4, 5"); assert.ok(!("B8" in o), "ô B8 còn trống trong hình");
    return tinh("=SUM(B2:B7)", Object.assign({}, o, { B4: b4, B5: b5 })); } },
  { id: T.de1, has: "Đạt soạn trang chiếu như ở hình", right: (q) => { // Tin học 7, tr. 62: thông điệp chính làm nổi bật bằng kiểu chữ đậm, màu; không dùng nhiều màu, nhiều phông chữ trên một trang
    const c = docChieu(q.svg), chinh = q.q.match(/dòng “([^”]+)” là thông điệp chính/)[1];
    assert.ok(c.tieuDe && c.dong.every((d) => d.bac === 1) && c.dong.some((d) => d.t === chinh), "trang chiếu có tiêu đề, các dòng bậc 1, có dòng thông điệp chính");
    assert.ok(q.o.includes(`Viết cả ${["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy"][c.dong.length]} dòng bằng chữ in hoa`), "lựa chọn ghi đúng số dòng của trang chiếu");
    return "In đậm và đổi màu chữ riêng cho dòng đó"; } },
  { id: T.de1, has: "Tìm số 36 trong dãy ở hình", right: (q) => { const r = tuanTu(docDay(q.svg).gt, 36); assert.ok(r.vt, "có số 36"); return r.buoc; } },
  { id: T.de1, has: "bạn Hoàng đứng thứ 25", right: (q) => { const [n, k] = soCua(/có (\d+) bạn.*đứng thứ (\d+)/, q.q); return k - (n - k + 1); } },
  { id: T.de1, has: "đã bị bỏ khỏi vùng tìm kiếm. Bước lặp thứ hai", right: (q) => { // các ô đã bỏ sau bước lặp thứ nhất: từ đầu dãy (hay từ cuối) đến vị trí giữa
    const { gt, bo } = docDay(q.svg), n = gt.length, g = Math.floor((1 + n) / 2);
    const truoc = Array.from({ length: g }, (_, i) => i + 1), sau = Array.from({ length: n - g + 1 }, (_, i) => g + i);
    assert.ok(JSON.stringify(bo) === JSON.stringify(truoc) || JSON.stringify(bo) === JSON.stringify(sau), "các ô tô xám là phần bị bỏ sau bước lặp thứ nhất, gồm cả vị trí giữa " + g);
    assert.ok(q.q.includes(`các ô tô xám (từ vị trí ${bo[0]} đến vị trí ${bo[bo.length - 1]})`), "đề ghi đúng vị trí các ô đã bỏ (ô tô bg tương phản thấp với surface)");
    const x = bo[0] === 1 ? gt[g - 1] + 0.5 : gt[g - 1] - 0.5, r = nhiPhan(gt, x); // một số bất kì lớn hơn (nhỏ hơn) số ở vị trí giữa
    assert.equal(r.giua[0], g); const [d, c] = r.vung[1]; assert.equal(r.giua[1], Math.floor((d + c) / 2));
    assert.ok(q.x.includes(`(${d} + ${c}) : 2`), "lời giải ghi cách tính vị trí giữa của vùng còn lại"); return r.giua[1]; } },
  { id: T.de1, has: "tìm số 58 trong dãy ở hình", right: (q) => { const { gt } = docDay(q.svg), r = nhiPhan(gt, 58);
    assert.equal(gt[r.giua[0] - 1], 33, "bước lặp thứ nhất so sánh với 33 như đề bài");
    const [d, c] = r.vung[1]; return `Từ vị trí ${d} đến vị trí ${c}`; } },
  { id: T.de1, has: "tìm kiếm nhị phân tìm số 9 sẽ lần lượt xét", right: (q) => { const r = nhiPhan(docDay(q.svg).gt, 9); assert.ok(r.vt); return r.giua.join(", "); } },
  { id: T.de1, has: "Tìm số 50 (không có trong dãy)", right: (q) => { const a = q.q.match(/Dãy ([\d, ]+) xếp tăng dần/)[1].split(", ").map(Number), r = nhiPhan(a, 50);
    assert.equal(r.vt, 0, "số 50 không có trong dãy"); return r.giua.length; } },
  { id: T.de1, has: "Dãy có 7 số được xếp tăng dần bằng thuật toán sắp xếp chọn", right: () => chonSach([7, 6, 5, 4, 3, 2, 1]).length },
  { id: T.de1, has: "là 8 (đứng trước) và 5 (đứng sau)", right: () => { const a = [8, 5]; noiBot(a); return a[1] < a[0] ? "Đổi chỗ để 5 đứng trước 8" : "Giữ nguyên vì 8 đã đứng trước"; } },
  { id: T.de1, has: "Xếp tăng dần dãy số ở hình bằng thuật toán sắp xếp nổi bọt", right: (q) => { const { gt } = docDay(q.svg);
    // lựa chọn sai: cách nổi bọt đưa số lớn xuống cuối, vòng lặp thứ nhất của sắp xếp chọn, dãy đã xếp xong
    assert.deepEqual(q.o.slice(1).sort(), [ghiDay(noiBotXuoi(gt)[0].day), ghiDay(chonSach(gt)[0].day), ghiDay(gt.slice().sort((a, b) => a - b))].sort(), "lựa chọn sai đúng như dự kiến");
    return ghiDay(noiBot(gt)[0].day); } },
  { id: T.de1, has: "Sơ đồ khối ở hình đưa hai số a, b", right: (q) => { // chạy sơ đồ với từng lựa chọn ở ô “?”: chỉ đáp án đúng xếp được mọi cặp số
    const G = docSoDoKhoi(q.svg); assert.equal(G.nut.filter((n) => n.chu === "?").length, 1, "sơ đồ có một ô “?”");
    const CAP = [[16, 13], [3, 8], [9, 4], [5, 5]];
    const dat = q.o.filter((o) => CAP.every(([a, b]) => { const r = chay(G, [a, b], o); return !r.lapMai && r.ra.length === 2 && r.ra[0] === Math.min(a, b) && r.ra[1] === Math.max(a, b); }));
    assert.equal(dat.length, 1, "đúng một lựa chọn làm sơ đồ chạy đúng: " + dat.join(" | ")); return dat[0]; } },
  // Tin học: Đề 2
  { id: T.de2, has: "Quyên nhập vào ô D2 công thức =C2/B2*100", right: (q) => { const [b2, c2] = soCua(/trồng (\d+) cây \(ô B2\).*được (\d+) cây \(ô C2\)/, q.q);
    const f = q.q.match(/công thức (=\S+?),/)[1]; return Math.round(tinh(f, { B2: b2, C2: c2 }) * 100) + "%"; } }, // kiểu Percentage nhân giá trị với 100
  { id: T.de2, has: "Danh sách lớp 7B có 35 bạn", right: (q) => { const [n] = soCua(/có (\d+) bạn/, q.q); return tuanTu(Array.from({ length: n }, (_, i) => i), -1).buoc; } },
  { id: T.de2, has: "danh sách các loại bánh", right: (q) => { const ds = docDanhSach(q.svg), k = +q.q.match(/bước lặp thứ (\w+)/)[1].replace("ba", "3");
    assert.ok(tuanTu(ds, "Bánh tét").vt > k, "“Bánh tét” đứng sau dòng được hỏi"); return ds[k - 1]; } },
  { id: T.de2, has: "số điện thoại của bạn Vũ Hoài Nam", right: (q) => { const ds = docDanhSach(q.svg), goi = ds.map((t) => t.split(" ").pop()), r = tuanTu(goi, "Nam");
    assert.ok(ds.indexOf("Vũ Hoài Nam") + 1 > r.vt, "bạn cần tìm đứng sau một bạn khác cùng tên gọi");
    assert.ok(q.o[0].includes("dòng " + r.vt) && q.o[0].includes(ds[r.vt - 1]), "đáp án ghi đúng dòng và bạn mà thuật toán dừng"); return q.o[0]; } },
  { id: T.de2, has: "Tìm số 47 trong dãy tăng dần ở hình", right: (q) => { const r = nhiPhan(docDay(q.svg).gt, 47); assert.ok(r.vt); return r.giua.length; } },
  { id: T.de2, has: "muốn tìm số 61", right: (q) => { const { gt } = docDay(q.svg), a = tuanTu(gt, 61), b = nhiPhan(gt, 61); assert.ok(a.vt && b.vt); return a.buoc - b.giua.length; } },
  { id: T.de2, has: "tìm tên “Sơn” sẽ lần lượt so sánh", right: (q) => { const ds = docDanhSach(q.svg), r = nhiPhan(ds, "Sơn"); assert.ok(r.vt); return r.giua.map((g) => ds[g - 1]).join(", "); } },
  { id: T.de2, has: "Tên cần tìm là “Đức”, tên ở vị trí giữa là “Phúc”", right: () => (soSanh("Đức", "Phúc") < 0 ? "Trong các tên đứng trước “Phúc”" : "Trong các tên đứng sau “Phúc”") },
  { id: T.de2, has: "xếp tăng dần các số ở hình. Vòng lặp thứ nhất có bao nhiêu lần đổi chỗ", right: (q) => noiBot(docDay(q.svg).gt)[0].doi },
  { id: T.de2, has: "Thuật toán sắp xếp chọn đang xếp tăng dần dãy ở hình", right: (q) => { const { gt } = docDay(q.svg), s = chonSach(gt), t = chonThuong(gt);
    assert.deepEqual(s[1].day, t[1].day, "sau vòng lặp thứ hai, cách của sách và cách thường gặp cho cùng một dãy");
    assert.ok(q.o.includes(ghiDay(s[0].day)) && q.o.includes(ghiDay(noiBot(gt)[1].day)), "lựa chọn sai: dãy sau vòng lặp thứ nhất, dãy sau hai vòng nổi bọt");
    return ghiDay(s[1].day); } },
  { id: T.de2, has: "xếp tăng dần một dãy 6 số. Tính cả mọi vòng lặp", right: () => sum(noiBot([6, 5, 4, 3, 2, 1]).map((v) => v.ss)) },
  { id: T.de2, has: "Dãy số nào dưới đây xếp theo thứ tự giảm dần", right: (q) => { const giam = q.o.filter((o) => { const a = o.split(", ").map(Number); return a.every((x, i) => !i || x < a[i - 1]); });
    assert.equal(giam.length, 1, "đúng một dãy giảm dần"); return giam[0]; } },
  // Công nghệ: Đề 1
  { id: C.de1, has: "Nền chuồng gà hình chữ nhật dài 5 m", right: (q) => { const [d, r, cm] = soCua(/dài (\d+) m, rộng (\d+) m .*dày (\d+) cm/, q.q);
    assert.ok(trong(cm, DON_CHUONG), "lớp độn chuồng dày trong khoảng của sách"); return d * r * cm / 100; } },
  { id: C.de1, has: "Đáy ao nuôi cá rộng 600 m²", right: (q) => { const [s, m] = soCua(/rộng (\d+) m².*lượng (\d+) kg cho mỗi 100 m²/, q.q); assert.ok(trong(m, VOI), "lượng vôi trong khoảng của sách"); return s / 100 * m; } },
  { id: C.de1, has: "Ao nuôi có khoảng 350 kg cá", right: (q) => { const [k, pt] = soCua(/khoảng (\d+) kg cá.*bằng (\d+)% khối lượng/, q.q); assert.ok(trong(pt, THUC_AN), "lượng thức ăn trong khoảng của sách"); return k * pt / 100; } },
  { id: C.de1, has: "chuẩn bị ao cho lứa cá mới", right: (q) => CHUAN_BI_AO.map((k) => { const m = q.o.filter((o) => o.includes(k)); assert.equal(m.length, 1, "bước chuẩn bị ao: " + k); return m[0]; }) },
  { id: C.de1, has: "ao nuôi cá có hai cống nối với kênh, mương", right: (q) => { const cong = docAo(q.svg).find((c) => c.noi === "Mương thoát nước"); return "Cống số " + cong.so; } },
  { id: C.de1, has: "Đàn gà thịt nhà Linh được 6 tuần tuổi", right: (q) => { const [tuan] = soCua(/được (\d+) tuần tuổi/, q.q); assert.ok(q.o[0].startsWith("Ngày " + CHO_AN_GA(tuan * 7)), "cho ăn theo tuổi như sách"); return q.o[0]; } },
  { id: C.de1, has: "Cá vừa được thả xuống ao", right: (q) => { assert.ok(q.o[1].includes(VIEN.lon[0]) && q.o[1].includes(VIEN.lon[1]), "lựa chọn sai là thức ăn cho cá lớn"); return `Viên cỡ ${VIEN.moi[0]}, protein ${VIEN.moi[1]}`; } },
  { id: C.de1, has: "Với gà mái, vịt mái sinh sản, giai đoạn hậu bị", right: (q) => { assert.ok(/^Từ hai tháng tuổi/.test(q.o[0]), "tr. 50: giai đoạn hậu bị của gia cầm từ 2 tháng tuổi đến khi vào đẻ"); return q.o[0]; } },
  // Công nghệ: Đề 2
  { id: C.de2, has: "đo độ trong của nước ao hai lần", right: (q) => { const [a, b] = soCua(/lần đầu được (\d+) cm, lần sau được (\d+) cm/, q.q); const tb = (a + b) / 2; assert.ok(trong(tb, DO_TRONG), "độ trong trung bình trong khoảng thích hợp như lời giải"); return tb; } },
  { id: C.de2, has: "Ao nuôi hình chữ nhật dài 40 m", right: (q) => { const [d, r, md] = soCua(/dài (\d+) m, rộng (\d+) m.*mật độ (\d+) con/, q.q); return d * r * md; } },
  { id: C.de2, has: "mua 60 kg cá rô phi giống", right: (q) => { const [kg, g] = soCua(/mua (\d+) kg cá rô phi giống.*khoảng (\d+) g/, q.q); assert.ok(trong(g, CA_GIONG["rô phi"]), "khối lượng cá giống như Bảng 15.1"); return kg * 1000 / g; } },
  { id: C.de2, has: "sơ đồ quy trình nuôi cá trong ao", right: (q) => buoc(q, QUY_TRINH) },
  { id: C.de2, has: "Cá nuôi trong ao sinh trưởng, phát triển tốt khi nước có nhiệt độ", right: () => `Từ ${NHIET_DO[0]} °C đến ${NHIET_DO[1]} °C` },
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
  if (q.type === "num") assert.ok(coCum(q.x, ghiSo(want)), at + ": lời giải ghi kết quả " + ghiSo(want));
  checked.add(q); n++;
});
chayChecks(CHECKS);
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải được tính lại ở trên; hình nào cũng được đọc lại
kho.filter((q) => q.type === "num" || q.svg || q.type === "order" || q.type === "match").forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.ok(MON.every((s) => s.from.every((id) => s.kho.some((q) => q.src === id && q.svg))), "đề cố định nào cũng có câu có hình");
assert.ok(T.from.every((id) => T.kho.filter((q) => q.src === id && q.svg).length >= 5), "Tin học: đề nào cũng có từ 5 câu có hình (dãy, danh sách, trang tính, sơ đồ khối)");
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
    const o = {}; (f.match(/[A-Z]+\d+(?::[A-Z]+\d+)?/g) || []).forEach((r) => vung(r).forEach((c) => { o[c] = 1; }));
    tinh(f, o);
    (f.replace(/[A-Z]+\d+/g, "").match(/\d+/g) || []).forEach((x) => assert.ok(+x < 1000, "số trong công thức nhỏ hơn 1 000: " + f));
  })));
  assert.ok(dem >= 2, "kho Tin học có các công thức để đọc lại"); nCt = dem;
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
  TEN_SACH.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s.replace(/“Hoa hậu bò sữa”/g, "")), at + ": tên nhân vật của sách “" + t + "”")); // tên cuộc thi, không phải tên người
  assert.ok(!/(?<![,\d])\d{5,}/.test(s), at + ": số từ 10 000 ngăn hàng nghìn bằng khoảng trắng");
  assert.ok(!/\d\.\d/.test(s), at + ": dấu phẩy thập phân");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
}));
// lời dặn: các bài theo mục lục sách in năm 2026, số câu ôn và trọng tâm, nhắc phần trường có thể dạy khác, không có câu về đề chung của Sở
const BAI = {
  [T.m]: ["Bài 9 Trình bày bảng tính", "Bài 10 Hoàn thiện bảng tính", "Bài 11 Tạo bài trình chiếu", "Bài 12 Định dạng đối tượng trên trang chiếu",
    "Chủ đề 5 Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 14 Thuật toán tìm kiếm tuần tự", "Bài 15 Thuật toán tìm kiếm nhị phân", "Bài 16 Thuật toán sắp xếp",
    "Bài 13 (hiệu ứng động)", "Ôn 5 câu", "Trọng tâm 20 câu"],
  [C.m]: ["Chương III Chăn nuôi (8 câu)", "Bài 9 Giới thiệu về chăn nuôi", "Bài 10 Nuôi dưỡng và chăm sóc vật nuôi", "Bài 11 Phòng và trị bệnh cho vật nuôi",
    "Bài 12 Chăn nuôi gà thịt trong nông hộ", "Chương IV Thuỷ sản (17 câu)", "Bài 14 Giới thiệu về thuỷ sản", "Bài 15 Nuôi cá ao", "Chương II Lâm nghiệp", "Bài 13, Bài 16"]
};
// chủ đề theo thứ tự bài của sách (mục lục trong README của cuốn ở OnUp-Book); ON: chủ đề ôn, đúng chữ của kho giữa kì II cùng môn; TT: chủ đề
// trọng tâm (Tin học Bài 14–16, Công nghệ Chương IV). Tin học Bài 13 (thực hành tổng hợp), Công nghệ Bài 13, Bài 16 (thực hành) không có chủ đề riêng.
const CHU_DE = {
  [T.m]: ["Trình bày bảng tính", "Hoàn thiện bảng tính", "Tạo bài trình chiếu", "Định dạng đối tượng trên trang chiếu", "Thuật toán tìm kiếm tuần tự", "Thuật toán tìm kiếm nhị phân", "Thuật toán sắp xếp"],
  [C.m]: ["Giới thiệu về chăn nuôi", "Nuôi dưỡng và chăm sóc vật nuôi", "Phòng và trị bệnh cho vật nuôi", "Chăn nuôi gà thịt trong nông hộ", "Giới thiệu về thuỷ sản", "Nuôi cá ao"]
};
const ON = { [T.m]: CHU_DE[T.m].slice(0, 4), [C.m]: CHU_DE[C.m].slice(0, 3) };
const TT = { [T.m]: CHU_DE[T.m].slice(4), [C.m]: CHU_DE[C.m].slice(4) };
MON.forEach((s) => s.from.forEach((id) => {
  const note = bank(id).note, d = bank(id).questions;
  BAI[s.m].forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
  assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
  const tt = d.filter((q) => TT[s.m].includes(q.topic)).length;
  assert.ok(note.includes(s.m === T.m ? `Ôn ${d.length - tt} câu` : `(${d.length - tt} câu)`) && note.includes(s.m === T.m ? `Trọng tâm ${tt} câu` : `Thuỷ sản (${tt} câu)`), id + ": lời dặn ghi đúng số câu ôn, số câu trọng tâm");
}));

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "trang tính", "ý nào",
  "trang chiếu", "bài trình", "trình chiếu", "vật nuôi", "chăn nuôi", "làm thế", "thế nào", "thuật toán", "tìm kiếm", "sắp xếp", "bước lặp", "vòng lặp", "vị trí",
  "nuôi cá", "thuỷ sản", "trong ao"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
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
  // chủ đề ôn có ở kho giữa kì II cùng môn (đúng chữ), chủ đề mới thì không; phần trọng tâm nhiều câu hơn hẳn phần ôn
  const g2 = bank(s.gk2).pool.matrix;
  Object.keys(M).forEach((t) => assert.equal(t in g2, ON[s.m].includes(t), (ON[s.m].includes(t) ? "chủ đề ôn phải có ở kho giữa kì II: " : "chủ đề mới không trùng chữ chủ đề của kho giữa kì II: ") + t));
  const soTT = sum(TT[s.m].map((t) => sum(M[t]))), soOn = N - soTT;
  assert.ok(soOn >= 1 && soTT >= 2 * soOn, `${s.pool}: phần trọng tâm (${soTT} câu) nhiều câu hơn hẳn phần ôn (${soOn} câu)`);
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  Object.keys(M).forEach((t) => {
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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 6 và kho lớp 7 cuối kì I, giữa kì II (Rút ra N25): đề bài cùng các lựa chọn, ô nối
  // có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(cu.some((e) => e.f === s.lop6) && s.cu.every((pre) => cu.some((e) => e.at.startsWith(pre))), s.pool + ": có kho lớp 6 và các kho lớp 7 cùng môn để so");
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

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (lời giao việc, như tests/lsdl-gdcd7-ck2.js): đề bài, đáp án ---------- */
const ten = new Map();
MON.forEach((s) => s.from.forEach((id) => s.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/7-ck2-/, "-") + "#" + (i + 1)))));
const GK2 = {}; // môn → câu của kho giữa kì II cùng môn ở các chủ đề ôn
MON.forEach((s) => {
  GK2[s.m] = bank(s.gk2).questions.filter((p) => ON[s.m].includes(p.topic));
  GK2[s.m].forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/7-gk2-/, "-gk2-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
  s.kho.filter((q) => ON[s.m].includes(q.topic)).forEach((q) => GK2[s.m].filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
    assert.notEqual(goc(q.q), goc(p.q), at + "đề bài trùng câu của kho giữa kì II");
    if (q.type === "mc" && p.type === "mc") assert.notEqual(goc(q.o[0]), goc(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!close(q.ans, p.ans), at + "đáp án số trùng câu của kho giữa kì II");
  }));
});

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-gk2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung hai đề, đề
   “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, hai chiều) và với lời
   dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); câu sắp xếp:
   câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có
   ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của môn (thao tác
   chuột, tên thuật toán, cụm hay gặp khi nói về nuôi cá) mà tests/soat-nhap.js không coi là lộ đáp án. ---------- */
const CUM_CHUNG = ["nháy nút phải", "nút phải chuột", "phải chuột vào", "phải chuột rồi", "chuột rồi chọn", "chuột vào tên", "đó nháy nút", "nháy đúp chuột",
  "đúp chuột vào", "rồi nhấn enter", "tổ hợp phím", "hợp phím ctrl", "các trang tính", "trang tính mới", "của trang tính", "chất dinh dưỡng",
  "tìm kiếm tuần tự", "tìm kiếm nhị phân", "sắp xếp nổi bọt", "sắp xếp chọn", "giá trị cần tìm", "vòng lặp thứ", "bước lặp thứ", "lượng thức ăn"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const chuDo = (q) => (q.note ? [q.q] : chu(q).concat(q.svg ? [chuHinh(q.svg)] : []));
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    if (q.note) return;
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
const loAll = [], chuAll = [];
MON.forEach((s) => {
  const laKho = new Set(s.kho);
  const notes = [...new Set(s.from.map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.m + "-ck2 lời dặn" + (i + 1) }));
  const cungLuc = (p, q) => p.note || (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
  const r = doLo(s.kho.concat(GK2[s.m], notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N7-ck2-tin-congnghe): chữ chung, câu kia không cho biết điều câu này hỏi; dòng của tests/soat-nhap.js (dò lộ chặt hơn: chuỗi 3 từ)
// đã xem tay ghi ở cuối (soat-nhap.js đọc DA_XEM): “vị trí 7” ở câu khác là vị trí giữa của dãy khác; “3 – 4 giờ” chiều là giờ cho cá ăn
const DA_XEM = ["tin7-ck2-de1#14 → tin7-ck2-de1#15: vị trí 7", "tin7-ck2-de1#17 → tin7-ck2-de1#15: vị trí 7", "tin7-ck2-de2#14 → tin7-ck2-de1#15: vị trí 7",
  "congnghe7-ck2-de1#21 → congnghe7-ck2-de1#6: 3 4 giờ"];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 19”, hai ô sắp xếp liền nhau, lựa chọn đúng, chữ trong hình
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("Việc nào dưới đây máy tính thực hiện nhờ một thuật toán sắp xếp");
  assert.ok(khac, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("bạn Hoàng đứng thứ 25"), gia(khac, "Hiệu là 25 − 6 = 19.")]), ["19"]);
  assert.deepEqual(thu([tim("chuẩn bị ao cho lứa cá mới"), gia(khac, "Trước hết Bơm cạn nước trong ao, rồi Bắt hết cá còn sót, vét bớt bùn đáy ao.")]), ["Bơm cạn nước trong ao | Bắt hết cá còn sót, vét bớt bùn đáy ao"]);
  assert.deepEqual(thu([tim("đưa hai số a, b về thứ tự tăng dần"), gia(khac, "Bước giữa là a ← b.")]), ["a ← b"]);
  assert.deepEqual(thu([tim("Cá trong ao lớn không đều"), Object.assign({}, khac, { svg: '<svg viewBox="0 0 100 20"><text x="5" y="15" font-size="13">Thu tỉa</text></svg>' })]), ["Thu tỉa"]);
  assert.deepEqual(thu([tim("Tìm số 36 trong dãy ở hình"), gia(khac, "Tìm thấy là 5.")]), []); // số dưới 10 không dò
}

/* ---------- bộ đọc hình tự thử với hình cố ý viết sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has));
  const day = tim("Tìm số 36 trong dãy ở hình").svg, ds = tim("danh sách các loại bánh").svg, ao = tim("hai cống nối với kênh, mương").svg;
  const sdk = tim("Sơ đồ khối ở hình đưa hai số a, b").svg, trangAn = tim("hàng 4 và hàng 5 đang bị ẩn").svg, chieu = tim("Đạt soạn trang chiếu như ở hình").svg;
  assert.ok(chieu.includes('<circle cx="22" cy="77" r="3" fill="ink"/><text x="32" y="82" font-size="15">Luôn đội mũ bảo hiểm<'), "hình trang chiếu dùng để tự thử");
  assert.throws(() => docChieu(chieu.replace('font-size="15">Luôn đội mũ bảo hiểm<', 'font-size="15" fill="sun">Luôn đội mũ bảo hiểm<')), /cùng một kiểu chữ/, "bộ đọc trang chiếu bắt dòng đã tô màu riêng");
  assert.throws(() => docChieu(chieu.replace('<circle cx="22" cy="77" r="3"', '<circle cx="46" cy="77" r="3"')), /chấm/, "bộ đọc trang chiếu bắt chấm đầu dòng sai bậc");
  assert.throws(() => docChieu(chieu.replace('<text x="32" y="82"', '<text x="32" y="84"')), /đặt đúng chỗ|chấm/, "bộ đọc trang chiếu bắt dòng lệch chỗ");
  assert.throws(() => docDay(day.replace('fill="muted">2<', 'fill="muted">3<')), /số thứ tự/, "bộ đọc dãy ô bắt số thứ tự vị trí sai");
  assert.throws(() => docDay(day.replace('<rect x="37" y="24"', '<rect x="39" y="24"')), /liền nhau|một số thứ tự/, "bộ đọc dãy ô bắt ô lệch chỗ");
  assert.deepEqual(docDay(day.replace('<rect x="1" y="24" width="36" height="34" fill="surface"', '<rect x="1" y="24" width="36" height="34" fill="bg"').replace('font-size="14">23<', 'font-size="14" fill="muted">23<')).bo, [1], "bộ đọc dãy ô thấy ô đã bỏ");
  assert.throws(() => docDanhSach(ds.replace(">3</text>", ">4</text>")), /đánh số/, "bộ đọc danh sách bắt số thứ tự không liền nhau");
  assert.throws(() => docAo(ao.replace(">Mương thoát nước<", ">Kênh cấp nước<")), /một kênh cấp nước, một mương/, "bộ đọc sơ đồ ao bắt hai dải cùng tên");
  assert.equal(docAo(ao).find((c) => c.noi === "Kênh cấp nước").so, 1, "bộ đọc sơ đồ ao: cống 1 nối với kênh cấp nước");
  assert.throws(() => docSoDoKhoi(sdk.replace('fill="muted">Sai<', 'fill="muted">Có<')), /Đúng hoặc Sai/, "bộ đọc sơ đồ khối bắt nhãn đường ra sai");
  const G = docSoDoKhoi(sdk);
  assert.deepEqual(chay(G, [9, 4], "a ← b").ra, [4, 9], "chạy sơ đồ: đổi chỗ 9, 4 thành 4, 9");
  assert.deepEqual(chay(G, [9, 4], "b ← a").ra, [9, 9], "chạy sơ đồ với bước sai thì mất số 4");
  assert.deepEqual(docTrang(trangAn).anHang, [4, 5], "bộ đọc trang tính thấy hàng 4, 5 bị ẩn");
  assert.throws(() => docTrang(trangAn.replace('font-weight="700">Số cây<', '>Số cây<')), /tiêu đề/, "bộ đọc trang tính bắt hàng tiêu đề không đậm");
  assert.throws(() => tinh("=SUM(B2:B4", { B2: 1 }), /thiếu/, "bộ tính bắt thiếu ngoặc");
  assert.equal(tinh("=C2/B2*100", { B2: 50, C2: 40 }), 80, "bộ tính: phép chia rồi nhân");
  assert.throws(() => nhiPhan([3, 1, 2], 2), /đã xếp tăng dần/, "tìm kiếm nhị phân bắt dãy chưa xếp");
  daDoc.clear();
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ, tên lệnh, mục của phần mềm như sách: mỗi tên tính là một từ
const GOP = ["format cells", "merge center", "new slide", "format painter", "title and content", "title slide", "bullets and numbering", "vu hoai nam", "do van nam",
  "moc chau", "son la", "viet nam", "ha noi"].sort((a, b) => b.length - a.length);
// cụm chung của môn (tên bài, chương như sách, cách hỏi chung): không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Trình bày bảng tính", "Hoàn thiện bảng tính", "Tạo bài trình chiếu", "Định dạng đối tượng trên trang chiếu",
  "Thực hành tổng hợp", "Giải quyết vấn đề với sự trợ giúp của máy tính", "Thuật toán tìm kiếm tuần tự", "Thuật toán tìm kiếm nhị phân", "Thuật toán sắp xếp nổi bọt",
  "Thuật toán sắp xếp chọn", "Thuật toán sắp xếp", "như mô tả trong bài", "Giới thiệu về chăn nuôi", "Nuôi dưỡng và chăm sóc vật nuôi", "Phòng và trị bệnh cho vật nuôi",
  "Chăn nuôi gà thịt trong nông hộ", "Giới thiệu về thuỷ sản", "Nuôi cá ao", "Chương III Chăn nuôi", "Chương IV Thuỷ sản", "Chương II Lâm nghiệp"].sort((a, b) => b.length - a.length);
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

/* ---------- không lặp kho cuối kì I, giữa kì II cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho lớp 7
   cùng môn đã có; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của các kho đó. Chuỗi tính trên chữ đã chuẩn hoá. ---------- */
MON.forEach((s) => {
  const cu = BANKS.filter((b) => s.cu.some((pre) => b.id.startsWith(pre))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(cu.length >= 100, "có kho cuối kì I, giữa kì II để so: " + s.cu.join(", "));
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau);
  const deCu = cu.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(cu.flatMap(daCu));
  const trung = s.kho.flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I, giữa kì II:\n" + [...new Set(trung)].join("\n"));
  s.kho.forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cuối kì I, giữa kì II: " + d)));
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
console.log(n + " câu đã tính lại, chạy lại thuật toán hoặc đọc lại hình (hai ngân hàng), " + nCt + " công thức trong câu Tin học đã đọc lại; kho " + kho.length + " câu, " + MON.map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
