// Kiểm tra hai ngân hàng lớp 5 cuối năm: Tin học (data/banks/5-tin.js, tin5-ck2-*) và Công nghệ (data/banks/5-congnghe.js, congnghe5-ck2-*).
// Hai kho làm ở Phiên N5-ck2-tincn (Phiên BS5-tincn thêm câu riêng) thành một kho Tin học và Công nghệ 5 (tincn5-ck2-*); Phiên 9ad (L58)
// tách thành hai môn: Đề 1, Đề 2 của mỗi môn là câu 1–13 (Tin học), 14–25 (Công nghệ) của đề cũ, câu riêng chia theo môn (44 câu Tin học,
// 6 câu Công nghệ). Script này là tests/tincn5-ck2.js cũ (theo mẫu tests/tincn5-ck1.js, tests/tincn4-ck2.js và các ý chung của các phiên lớp
// 5, đoạn “Chung của các phiên lớp 5” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md) đổi sang hai kho, như tests/tin-congnghe9-ck1.js; 13 câu Tin
// học, 12 câu Công nghệ mỗi đề, 20 phút. Tên câu: <mã môn>:<đề>#<số câu trong đề>, ví dụ tin:ngau-nhien#7.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho, đúng đề ghi ở id):
// - Tin học 5 Bài 10–16: đọc lại khối lệnh Scratch trong hình (docScratch: mỗi lệnh một hình chữ nhật bo góc tô theo màu nhóm lệnh, lệnh
//   “Khi bấm vào” có lá cờ xanh, lệnh nằm trong lệnh lặp, lệnh nếu lùi vào 18, lệnh lặp và lệnh nếu có thân chữ C và thanh đóng) rồi chạy thử
//   (chay: di chuyển, đổi trang phục, đợi, nói, hỏi và đợi, đặt và thay đổi biến, lặp lại, liên tục, lặp lại cho đến khi, nếu … thì, nếu
//   không thì; điều kiện chuột được nhấn, phím được bấm, đang chạm một nhân vật cho theo từng lượt lặp): số bước đi được, số lần một lệnh chạy,
//   giá trị của biến, lúc nhân vật nói; câu sửa chương trình thử từng cách sửa ở lựa chọn, chỉ một cách cho đúng việc đề bài muốn; đọc lại
//   biểu thức lồng nhau (docBieuThuc: khối phép toán hình viên thuốc, khối trong tính trước), tính biểu thức điều kiện, phép chia lấy dư.
// - Công nghệ 5 Bài 7–9: bảng ghi trong script theo sách in năm 2026 (bộ phận chính của mô hình xe điện, chi tiết và số lượng trong ba bảng
//   chi tiết, chi tiết dùng để cố định động cơ, giá pin, đèn LED, dây đỏ nối với cực dương của động cơ và chân dài của đèn LED, lắp pin khi
//   công tắc mở, bốn bước lắp xe điện, tiêu chí đánh giá mô hình máy phát điện gió); đọc lại sơ đồ các bước lắp ráp (docBuoc, như
//   tests/tin-congnghe5-ck1.js); câu sắp xếp: thử mọi thứ tự, chỉ thứ tự của đáp án thoả bảng “việc nào phải làm trước” ghi trong script.
// Chữ trong hình từ cỡ 13 và nằm trọn trong khung hình.
// Rồi kiểm tra mức độ, ma trận của từng kho (Tin học 5 Biết, 4 Hiểu, 4 Vận dụng; Công nghệ 5 – 4 – 3; chủ đề không còn tiền tố; hai đề cố
// định chia đúng ma trận; ô rút k câu có k câu ở mỗi đề: Công nghệ chỉ có ba bài nên có ô rút 2 câu), dạng câu (ít nhất 2 câu đúng/sai 4 ý, kiểu Đ/S
// không lặp), nối cột có một ô thừa và không nối được nhờ chữ trùng, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay
// ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, ba lựa chọn sai không cùng mở đầu bằng một chữ mà
// đáp án đúng không có, đáp án không lặp chữ của nhãn chủ đề, lời giải không nhắc vị trí phương án, gọi người làm bài là “bạn”, chữ như sách
// (“hoá”, “hoạ”…), không tên hãng, note (phạm vi, phần B của Chủ đề 5, đề cương của trường; theo ý “Lời dặn” của Quy định
// chung: không ghi số câu từng mức, “ma trận”, “cấu trúc đề”), đề bài không trùng câu khác trong hai file, rút thử mỗi kho (đúng ma trận,
// gặp đủ kho; đã làm hết một đề cố định thì chỉ rút câu của đề kia), dò lộ đáp án giữa mọi cặp câu của cùng một kho và lời dặn (đề “Ôn chủ
// đề” rút chung mọi câu của một chủ đề; đã xem ghi ở DA_XEM), đề bài không gần trùng câu của data/banks/4-tin.js, 4-congnghe.js và của
// kho cuối kì I lớp 5 (cặp hai âm tiết chung). Có ../OnUp-Book (repo riêng tư): mọi trường chữ, cả chữ trong hình và note, không có
// chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác,
// cả câu riêng của các đề ngẫu nhiên: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 6 từ và câu gần trùng.
// Phiên BS5-tincn thêm 50 câu riêng (trước đó đề ngẫu nhiên không có câu riêng) để mỗi chủ đề có từ 10 câu chấm tự động cho đề “Ôn
// chủ đề”: câu riêng đúng ô ở THEM (chỉ ô có rút), chủ đề nào của ma trận cũng có từ 10 câu (gộp mọi đề có sẵn cùng file);
// hai đề cố định vẫn chia đúng ma trận. Câu riêng có hình đọc lại bằng docScratch rồi chạy thử (bộ chạy nhận thêm giá trị ban đầu của biến
// và điều kiện là biểu thức so sánh như trả lời = “có”, Điểm = 10); câu sửa, chọn chương trình thử từng lựa chọn bằng code (lệnh lặp cho ong
// dừng khi chạm hoa, sửa số giây đợi, số bước, đặt lại biến khi chơi lại, điều kiện thắng); câu đời thường, câu Công nghệ đọc lại bằng bảng
// theo sách (LOAI_LAP, DIEU_KIEN_CHAM, BIEN_SAN, PHAM_VI_BIEN, CO_DINH, VIEC_GIO, BO_PHAN_GIO, BO_PHAN_MT…). Rút thử: đã làm hết một đề cố
// định thì không rút lại câu của đề đó; làm hết cả hai đề thì ô nào cũng rút câu riêng trước. Lời dặn của đề ngẫu nhiên cũng là “câu kia”
// khi dò lộ, cũng được so với sách.
// Chạy: node tests/tin-congnghe5-ck2.js → in TIN-CONGNGHE5 CK2 OK. DO_LO=1 in đáp án bằng chữ có ở câu khác để người làm xem.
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
const sum = (a) => a.reduce((s, v) => s + v, 0);
const close = (x, y) => Math.abs(x - y) < 1e-9;
const low = (s) => String(s).normalize("NFC").toLowerCase();
const val = (s) => +String(s).replace(/\s/g, "").replace(",", ".");

/* ---------- danh mục: hai kho [mã môn, môn, file, số câu mỗi đề, số câu từng mức (Biết, Hiểu, Vận dụng), số câu riêng] ---------- */
const MON = [["tin", "Tin học", "5-tin.js", 13, [5, 4, 4], 44], ["congnghe", "Công nghệ", "5-congnghe.js", 12, [5, 4, 3], 6]].map(([m, mon, file, n, muc, rieng]) => {
  const S = { m, mon, file, n, muc, rieng, de1: m + "5-ck2-de1", de2: m + "5-ck2-de2", pool: m + "5-ck2-ngau-nhien" };
  S.p = bank(S.pool);
  assert.ok(S.p && S.p.pool, "thiếu đề ngẫu nhiên " + S.pool);
  assert.deepEqual(S.p.pool.from, [S.de1, S.de2], S.pool + ": from là Đề 1 và Đề 2");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const b = bank(id);
    assert.ok(b.grade === 5 && b.subject === mon && b.minutes === 20 && b.n === n && b.file === file, `${id}: lớp 5, ${mon}, 20 phút, ${n} câu, file ${file}`);
    if (id !== S.pool) assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
  });
  S.kho = S.p.questions; S.mine = S.kho.filter((q) => q.src === S.pool); // câu riêng Phiên BS5-tincn thêm
  assert.equal(S.mine.length, rieng, `${S.pool}: ${rieng} câu riêng (Phiên BS5-tincn)`);
  assert.equal(S.kho.length, 2 * n + rieng, S.pool + ": kho = câu của hai đề cố định + câu riêng");
  return S;
});
const [T, C] = MON;
const kho = MON.flatMap((S) => S.kho), mine = MON.flatMap((S) => S.mine), DE = MON.flatMap((S) => [S.de1, S.de2]);
assert.equal(mine.length, 50, "50 câu riêng (Phiên BS5-tincn) như kho Tin học và Công nghệ 5 cũ");
{
  const cal = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ck2 = /id: "ck2-l5"[\s\S]*?scope: "([^"]*)"[\s\S]*?banks: \[([^\]]*)\]/.exec(cal);
  assert.ok(ck2, "lịch có kì ck2-l5");
  MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => assert.ok(ck2[2].includes(`"${id}"`), id + " gắn vào ck2-l5")));
  assert.ok(!/tincn/.test(ck2[2]), "ck2-l5 không còn mã tincn");
  assert.ok(ck2[1].includes("Tin học: Bài 10–16. Công nghệ: Bài 7–9"), "phạm vi của ck2-l5 ghi Tin học Bài 10–16, Công nghệ Bài 7–9 (Phiên 9ad)");
}
const ten = new Map();
MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => S.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("5-ck2-", ":") + "#" + (i + 1)))));

/* ---------- hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const nums = (s) => s.trim().split(/[\s,]+/).map(Number);
const pts2 = (s) => { const v = nums(s), p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i], v[i + 1]]); return p; };
const TAGS = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const RECTS = (svg) => TAGS(svg, "rect").map((a) => ({ x: +a.x, y: +a.y, w: +a.width, h: +a.height, rx: +(a.rx || 0), fill: a.fill || "none", stroke: a.stroke || null }));
const LINES = (svg) => TAGS(svg, "line").map((a) => ({ a: [+a.x1, +a.y1], b: [+a.x2, +a.y2], stroke: a.stroke || "none" }));
const POLYS = (svg) => TAGS(svg, "polygon").map((a) => ({ p: pts2(a.points), fill: a.fill || "none" }));
const TEXTS = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">"); return { at: [+a.x, +a.y], t: m[2], fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", b: a["font-weight"] === "700" }; });
const rong = (t) => (t.b ? 0.62 : 0.56) * t.fs * [...t.t].length; // ước bề rộng chữ (Noto Sans)
const trong = (x, y, r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;
const daDoc = new Set(); // hình đã đọc lại bằng code
// chữ trong hình từ cỡ 13 và nằm trọn trong khung hình
const chuHinh = (svg, at) => {
  const v = nums(/viewBox="([^"]+)"/.exec(svg)[1]);
  TEXTS(svg).forEach((t) => {
    assert.ok(t.fs >= 13, `${at}: chữ “${t.t}” cỡ ${t.fs}, cần từ cỡ 13`);
    const w = rong(t), x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
    assert.ok(x0 >= v[0] && x0 + w <= v[0] + v[2] && t.at[1] - 0.75 * t.fs >= v[1] && t.at[1] + 0.25 * t.fs <= v[1] + v[3], `${at}: chữ “${t.t}” tràn khỏi khung hình`);
  });
};

/* Khối lệnh Scratch (Tin học 5 Bài 10–16, chữ của lệnh như sách: “Khi bấm vào”, “lặp lại 3”, “liên tục”, “lặp lại cho đến khi …”, “nếu … thì”,
   “nếu không thì”, “đặt … thành …”, “thay đổi … một lượng …”). Mỗi lệnh một rect bo góc (rx 6) cao 28, chữ cỡ 14 bên trong; lệnh nằm trong
   lệnh lặp, lệnh nếu lùi vào 18; màu tô theo nhóm lệnh như các đề Tin học 6 trong app (Sự kiện sun-soft, Chuyển động acc-soft, Hiển thị
   moc-soft, Điều khiển bad-soft, Cảm biến ioe-soft, Các biến số ok-soft). Lệnh lặp, lệnh nếu có thân chữ C (rect rộng 17 tô bad-soft không
   viền, nối đáy lệnh đó với thanh ngay dưới cùng cột: “nếu không thì” hoặc thanh đóng cao 10 không chữ) và hai đường viền dọc của thân.
   Lệnh “Khi bấm vào” đứng đầu, có lá cờ xanh (polygon và cán tô ok, trong lệnh, bên phải chữ) như đề Tin học và Công nghệ 4.
   Trả về chương trình: danh sách { t, body?, els? }. */
const NHOM = [[/^Khi bấm vào$/, "sun-soft"], [/^(di chuyển \d+ bước|bật lại nếu chạm cạnh|đi tới con trỏ chuột)$/, "acc-soft"],
  [/^(trang phục kế tiếp|nói .+|bỏ các hiệu ứng đồ hoạ)$/, "moc-soft"],
  [/^(đợi \d+ giây|lặp lại \d+|liên tục|lặp lại cho đến khi .+|nếu .+ thì|nếu không thì)$/, "bad-soft"],
  [/^hỏi “.+” và đợi$/, "ioe-soft"], [/^(đặt \S+ thành .+|thay đổi \S+ một lượng \d+)$/, "ok-soft"]];
const CO_THAN = /^(lặp lại \d+|liên tục|lặp lại cho đến khi .+|nếu .+ thì|nếu không thì)$/;
const docScratch = (svg) => {
  daDoc.add(svg);
  const T = TEXTS(svg), R = RECTS(svg), than = R.filter((r) => r.stroke === "none"), co = POLYS(svg), ln = LINES(svg);
  const hang = R.filter((r) => r.stroke !== "none").map((r) => {
    const chu = T.filter((t) => trong(t.at[0], t.at[1] - 5, r));
    assert.ok(chu.length <= 1, "mỗi lệnh một dòng chữ");
    const t = chu.length ? chu[0].t : null;
    if (t) {
      const g = NHOM.find(([re]) => re.test(t)); assert.ok(g, "lệnh lạ: " + t); assert.equal(r.fill, g[1], `màu của lệnh “${t}”`);
      assert.ok(r.h === 28 && r.rx === 6, `lệnh “${t}” cao 28, bo góc 6`); assert.ok(rong(chu[0]) + 10 <= r.w, `chữ “${t}” rộng quá lệnh`);
      assert.ok(chu[0].at[0] === r.x + 10 && chu[0].fs === 14, `chữ của lệnh “${t}” cỡ 14, cách mép trái 10`);
    } else assert.ok(r.h === 10 && r.fill === "bad-soft", "khối không chữ là thanh đóng của lệnh lặp, lệnh nếu");
    assert.ok(r.x + r.w <= 316, "lệnh nằm trong khung");
    return { x: r.x, y: r.y, h: r.h, w: r.w, t, r };
  }).sort((a, b) => a.y - b.y);
  assert.equal(T.length, hang.filter((h) => h.t).length + 0, "chữ nào cũng nằm trong một lệnh");
  // lá cờ của lệnh Khi bấm vào
  const mu = hang[0];
  assert.equal(mu.t, "Khi bấm vào", "chương trình bắt đầu bằng lệnh Khi bấm vào");
  assert.equal(co.length, 1, "hình có đúng một lá cờ"); assert.equal(co[0].fill, "ok", "lá cờ xanh");
  assert.ok(co[0].p.every(([x, y]) => trong(x, y, mu.r)), "lá cờ nằm trong lệnh Khi bấm vào");
  const x0 = Math.min(...co[0].p.map((p) => p[0])), can = ln.filter((l) => l.stroke === "ok");
  assert.ok(can.length === 1 && can[0].a[0] === x0 && can[0].b[0] === x0 && trong(x0, can[0].a[1], mu.r) && trong(x0, can[0].b[1], mu.r), "lá cờ có cán");
  assert.ok(mu.x + 10 + rong({ t: mu.t, fs: 14 }) <= x0, "lá cờ ở bên phải chữ");
  // các lệnh xếp liền nhau: lệnh sau cách lệnh trước 3 (sau thanh đóng cũng vậy)
  hang.slice(1).forEach((h, i) => assert.equal(h.y, hang[i].y + hang[i].h + 3, "các lệnh xếp liền nhau thành một khối"));
  // thân chữ C (như hình của sách): nối đáy của lệnh lặp, lệnh nếu hay “nếu không thì” với thanh ngay dưới cùng cột
  const coThan = hang.filter((h) => h.t && CO_THAN.test(h.t));
  assert.equal(than.length, coThan.length, "mỗi lệnh lặp, lệnh nếu, “nếu không thì” có một thân chữ C");
  than.forEach((r) => {
    const x = r.x - 1, y1 = r.y + 3, y2 = y1 + r.h - 6;
    assert.ok(r.fill === "bad-soft" && r.w === 17, "thân chữ C cùng màu lệnh Điều khiển, rộng 17");
    assert.ok(coThan.some((h) => h.x === x && h.y + h.h === y1), "thân chữ C bắt đầu ngay dưới lệnh lặp, lệnh nếu");
    assert.ok(hang.some((h) => h.x === x && h.y === y2 && (!h.t || h.t === "nếu không thì")), "thân chữ C kết thúc ở thanh dưới cùng cột");
    assert.ok(ln.some((l) => l.a[0] === x && l.b[0] === x && l.a[1] === y1 - 3 && l.b[1] === y2 + 3) && ln.some((l) => l.a[0] === x + 18 && l.b[0] === x + 18 && l.a[1] === y1 && l.b[1] === y2), "thân chữ C có hai đường viền dọc");
  });
  assert.equal(ln.length, 1 + 2 * than.length, "không có đường thừa");
  hang.forEach((h) => { h.d = (h.x - 10) / 18; assert.ok(Number.isInteger(h.d) && h.d >= 0, "lệnh lùi vào bội của 18"); });
  let i = 0;
  const doc = (d) => {
    const list = [];
    while (i < hang.length && hang[i].d >= d) {
      const h = hang[i];
      assert.equal(h.d, d, "lệnh lùi vào sai chỗ: " + h.t);
      if (!h.t || h.t === "nếu không thì") break;
      i++;
      const b = { t: h.t };
      if (CO_THAN.test(h.t)) {
        b.body = doc(d + 1); assert.ok(b.body.length, "lệnh " + h.t + " có lệnh bên trong");
        if (hang[i] && hang[i].t === "nếu không thì") { assert.ok(/^nếu .+ thì$/.test(h.t), "chỉ lệnh nếu có phần nếu không thì"); i++; b.els = doc(d + 1); }
        assert.ok(hang[i] && !hang[i].t && hang[i].d === d, "lệnh " + h.t + " có thanh đóng"); i++;
      }
      list.push(b);
    }
    return list;
  };
  const prog = doc(0);
  assert.equal(i, hang.length, "đọc hết các lệnh");
  assert.equal(prog.filter((b) => b.t === "Khi bấm vào").length, 1, "một lệnh Khi bấm vào");
  return prog;
};
/* Tính một giá trị, biểu thức như chữ trong lệnh: số, “chữ”, tên biến, trả lời; a + b, a − b, a * b, a / b, a chia lấy dư b; so sánh a < b,
   a > b, a = b (đúng/sai). Lấy ngẫu nhiên trả về null (không tính trước được). */
const tinh = (s, bien, traLoi) => {
  s = String(s).trim(); let m;
  if ((m = /^“(.*)”$/.exec(s))) return m[1];
  if ((m = /^(.+?) (<|>|=) (.+)$/.exec(s))) { const a = tinh(m[1], bien, traLoi), b = tinh(m[3], bien, traLoi); return { "<": +a < +b, ">": +a > +b, "=": String(a) === String(b) }[m[2]]; }
  if (/^lấy ngẫu nhiên từ \d+ đến \d+$/.test(s)) return null;
  if ((m = /^(.+) chia lấy dư (.+)$/.exec(s))) return tinh(m[1], bien, traLoi) % tinh(m[2], bien, traLoi);
  if ((m = /^(.+) ([+\-−*/]) (.+)$/.exec(s))) { const a = +tinh(m[1], bien, traLoi), b = +tinh(m[3], bien, traLoi); return { "+": a + b, "-": a - b, "−": a - b, "*": a * b, "/": a / b }[m[2]]; }
  if (/^\d+$/.test(s)) return +s;
  if (s === "trả lời") { assert.ok(traLoi != null, "chưa có câu trả lời"); return traLoi; }
  assert.ok(Object.prototype.hasOwnProperty.call(bien, s), "biến chưa có giá trị: " + s);
  return bien[s];
};
/* Chạy chương trình. moi: { nhap: [câu trả lời gõ vào], chuot(lượt), phim(lượt), cham(lượt): đúng/sai theo lượt lặp (lượt đếm chung mọi lệnh
   lặp, từ 1), luot: số lượt của lệnh liên tục (mặc định 20), toiDa: số lượt tối đa của lệnh lặp lại cho đến khi, bien: giá trị của các biến
   lúc bấm lá cờ (chơi lại thì biến còn giữ giá trị cũ; Phiên BS5-tincn) }. Điều kiện là biểu thức so sánh (trả lời = “có”, Điểm = 10) thì tính
   bằng tinh. Trả về các việc nhân vật làm theo thứ tự (viec), số bước đã đi (di), giá trị các biến (bien), số lần mỗi lệnh chạy (dem), số lần
   kiểm tra điều kiện (kiemTra). */
const chay = (prog, moi = {}) => {
  const bien = Object.assign({}, moi.bien || {}), viec = [], dem = new Map(), nhap = [].concat(moi.nhap || []);
  let traLoi = null, di = 0, luot = 0, buoc = 0, kiemTra = 0;
  const dk = (s) => {
    kiemTra++; let m;
    if (s === "chuột được nhấn?") return !!(moi.chuot && moi.chuot(luot));
    if ((m = /^phím (.+) được bấm\?$/.exec(s))) return !!(moi.phim && moi.phim(luot, m[1]));
    if ((m = /^đang chạm (.+)\?$/.exec(s))) return !!(moi.cham && moi.cham(luot, m[1]));
    if (/ (<|>|=) /.test(s)) { const v = tinh(s, bien, traLoi); assert.equal(typeof v, "boolean", "điều kiện không cho đúng/sai: " + s); return v; }
    return assert.fail("điều kiện lạ: " + s);
  };
  const run = (list) => list.forEach((b) => {
    assert.ok(++buoc < 5000, "chương trình chạy quá lâu");
    dem.set(b, (dem.get(b) || 0) + 1);
    let m;
    if (b.t === "Khi bấm vào") return;
    if ((m = /^di chuyển (\d+) bước$/.exec(b.t))) { di += +m[1]; viec.push("di " + m[1]); }
    else if ((m = /^đợi (\d+) giây$/.exec(b.t))) viec.push("đợi " + m[1]);
    else if (b.t === "trang phục kế tiếp") viec.push("đổi trang phục");
    else if (b.t === "bật lại nếu chạm cạnh" || b.t === "đi tới con trỏ chuột" || b.t === "bỏ các hiệu ứng đồ hoạ") viec.push(b.t);
    else if ((m = /^nói (.+?)(?: trong (\d+) giây)?$/.exec(b.t))) viec.push("nói " + tinh(m[1], bien, traLoi));
    else if ((m = /^hỏi “(.+)” và đợi$/.exec(b.t))) { assert.ok(nhap.length, "thiếu câu trả lời gõ vào"); traLoi = String(nhap.shift()); viec.push("hỏi"); }
    else if ((m = /^đặt (\S+) thành (.+)$/.exec(b.t))) bien[m[1]] = tinh(m[2], bien, traLoi);
    else if ((m = /^thay đổi (\S+) một lượng (\d+)$/.exec(b.t))) { assert.ok(m[1] in bien, "biến chưa có giá trị: " + m[1]); bien[m[1]] = +bien[m[1]] + +m[2]; }
    else if ((m = /^lặp lại (\d+)$/.exec(b.t))) for (let k = 0; k < +m[1]; k++) { luot++; run(b.body); }
    else if (b.t === "liên tục") for (let k = 0; k < (moi.luot || 20); k++) { luot++; run(b.body); }
    else if ((m = /^lặp lại cho đến khi (.+)$/.exec(b.t))) { let k = 0; while (!dk(m[1])) { assert.ok(++k <= (moi.toiDa || 200), "lặp mãi"); luot++; run(b.body); } }
    else if ((m = /^nếu (.+) thì$/.exec(b.t))) { if (dk(m[1])) run(b.body); else if (b.els) run(b.els); }
    else assert.fail("lệnh chưa chạy được: " + b.t);
  });
  run(prog);
  return { viec, di, bien, dem, kiemTra };
};
const khoi = (prog, t) => { const r = []; (function tim(l) { l.forEach((b) => { if (b.t === t) r.push(b); if (b.body) tim(b.body); if (b.els) tim(b.els); }); })(prog); assert.equal(r.length, 1, "có đúng một lệnh “" + t + "”"); return r[0]; };
const chep = (prog) => JSON.parse(JSON.stringify(prog));

/* Biểu thức lồng nhau (Tin học 5 Bài 15, Hình 97): mỗi khối phép toán là một hình viên thuốc tô ok-soft (rx bằng nửa chiều cao); số nằm
   trong ô hình viên thuốc tô surface; dấu phép toán là chữ nằm trực tiếp trong khối. Khối nằm trong khối khác là một vế của khối ngoài.
   Trả về { gt: giá trị (khối trong tính trước), chu: biểu thức viết có ngoặc }. */
const docBieuThuc = (svg) => {
  daDoc.add(svg);
  const R = RECTS(svg), T = TEXTS(svg), vien = (r) => close(2 * r.rx, r.h);
  const khoiPT = R.filter((r) => r.fill === "ok-soft" && vien(r)), o = R.filter((r) => r.fill === "surface" && vien(r));
  assert.equal(khoiPT.length + o.length, R.length, "mọi hình chữ nhật là khối phép toán hoặc ô số");
  const chua = (a, b) => b.x > a.x && b.x + b.w < a.x + a.w && b.y > a.y && b.y + b.h < a.y + a.h;
  const sau = (r) => khoiPT.filter((k) => k !== r && chua(k, r)).length; // số khối bao quanh
  const ngoai = khoiPT.filter((k) => sau(k) === 0); assert.equal(ngoai.length, 1, "một khối ngoài cùng");
  const gt = (k) => {
    const con = khoiPT.filter((c) => chua(k, c) && sau(c) === sau(k) + 1).map((c) => { const v = gt(c); return { x: c.x, v: { gt: v.gt, chu: "(" + v.chu + ")" } }; });
    const so = o.filter((r) => chua(k, r) && khoiPT.filter((c) => chua(c, r)).length === sau(k) + 1).map((r) => {
      const t = T.filter((x) => trong(x.at[0], x.at[1] - 5, r)); assert.equal(t.length, 1, "mỗi ô một số"); assert.ok(/^\d+$/.test(t[0].t)); return { x: r.x, v: { gt: +t[0].t, chu: t[0].t } }; });
    const dau = T.filter((x) => trong(x.at[0], x.at[1] - 5, k) && !o.some((r) => trong(x.at[0], x.at[1] - 5, r)) && !khoiPT.some((c) => c !== k && chua(k, c) && trong(x.at[0], x.at[1] - 5, c)));
    assert.equal(dau.length, 1, "mỗi khối một dấu phép toán"); assert.ok(/^[+−*/]$/.test(dau[0].t), "dấu phép toán lạ: " + dau[0].t);
    const ve = con.concat(so).sort((a, b) => a.x - b.x); assert.equal(ve.length, 2, "mỗi khối hai vế");
    assert.ok(ve[0].x < dau[0].at[0] && dau[0].at[0] < ve[1].x, "dấu nằm giữa hai vế");
    const [a, b] = ve.map((v) => v.v), d = dau[0].t;
    return { gt: { "+": a.gt + b.gt, "−": a.gt - b.gt, "*": a.gt * b.gt, "/": a.gt / b.gt }[d], chu: [a.chu, d, b.chu].join(" ") };
  };
  return gt(ngoai[0]);
};
/* Sơ đồ các bước (như tests/tin-congnghe5-ck1.js): các ô chữ nhật từ trên xuống, chữ của mỗi ô (một hay hai dòng, căn giữa) nằm trong ô; giữa hai ô
   liền nhau một đoạn dọc từ đáy ô trên và một đầu tam giác chạm đỉnh ô dưới; ô “?” tô màu sun-soft. Trả về chữ các ô theo thứ tự. */
const docBuoc = (svg) => {
  daDoc.add(svg);
  const o = RECTS(svg).sort((a, b) => a.y - b.y), tx = TEXTS(svg);
  const chu = o.map((r) => {
    const t = tx.filter((x) => trong(x.at[0], x.at[1], r)).sort((a, b) => a.at[1] - b.at[1]);
    assert.ok(t.length && t.every((x) => x.anchor === "middle" && close(x.at[0], r.x + r.w / 2)), "ô nào cũng có chữ căn giữa");
    const s = t.map((x) => x.t).join(" ");
    assert.equal(r.fill === "sun-soft", s === "?", "chỉ ô “?” tô màu sun-soft");
    return s;
  });
  assert.equal(sum(o.map((r) => tx.filter((x) => trong(x.at[0], x.at[1], r)).length)), tx.length, "chữ nào cũng nằm trong một ô");
  const ln = LINES(svg), dau = POLYS(svg).filter((g) => g.p.length === 3);
  assert.equal(ln.length, o.length - 1, "giữa hai ô liền nhau một đoạn nối"); assert.equal(dau.length, o.length - 1, "mỗi đoạn nối một đầu mũi tên");
  o.slice(1).forEach((r, i) => {
    const tren = o[i], cx = r.x + r.w / 2;
    assert.ok(ln.some((l) => l.a[0] === cx && l.b[0] === cx && close(Math.min(l.a[1], l.b[1]), tren.y + tren.h) && Math.max(l.a[1], l.b[1]) < r.y), `có đoạn nối từ ô “${chu[i]}” xuống ô dưới`);
    assert.ok(dau.some((g) => { const d = g.p.reduce((a, p) => (p[1] > a[1] ? p : a)); return close(d[0], cx) && close(d[1], r.y) && g.p.every((p) => p[1] <= d[1]); }), `mũi tên chỉ xuống ô “${chu[i + 1]}”`);
  });
  return chu;
};

/* ---------- bảng tra (theo sách Tin học 5, Công nghệ 5 in năm 2026) ---------- */
// Tin học 5: nhóm lệnh của các lệnh (Bài 10–13, 16), nút tạo biến (Bài 14, Hình 89), hộp kiểm hiện giá trị của biến (Hình 87, 90), lệnh trả
// nhân vật về màu ban đầu (Bài 13), ba câu hỏi kịch bản trả lời (Bài 16: nhân vật, sân khấu, hành động)
const NHOM_TEN = { "lặp lại": "Điều khiển", "liên tục": "Điều khiển", "lặp lại cho đến khi": "Điều khiển", "đợi": "Điều khiển", "di chuyển": "Chuyển động",
  "nói": "Hiển thị", "Khi bấm vào": "Sự kiện", "chuột được nhấn?": "Cảm biến" };
// Phiên BS5-tincn: ba loại lệnh lặp (Bài 11, tr. 57–58); điều kiện chạm con trỏ chuột thoả mãn khi con trỏ chuột chạm vào nhân vật (Bài 13,
// tr. 64); biến có sẵn trả lời (Bài 14, tr. 67); hai mục của hộp thoại Biến mới (Hình 89); lệnh kết hợp của nhóm Các phép toán ghép câu thông
// báo (tr. 68)
const LOAI_LAP = { "lặp lại": "Lệnh lặp với số lần biết trước", "liên tục": "Lệnh lặp liên tục", "lặp lại cho đến khi": "Lệnh lặp có điều kiện" };
const DIEU_KIEN_CHAM = { "đang chạm con trỏ chuột?": "con trỏ chuột đặt lên nhân vật" };
const BIEN_SAN = ["trả lời"];
const PHAM_VI_BIEN = { "Cho tất cả nhân vật": "mọi nhân vật", "Chỉ nhân vật này": "nhân vật đang chọn" };
const GHEP_CHU = "kết hợp";
const NUT_TAO_BIEN = "Tạo một biến";
const VE_MAU_CU = "bỏ các hiệu ứng đồ hoạ";
const KICH_BAN = [[/có .+ và .+/, /nhân vật nào/], [/sân khấu là/, /sân khấu nào/], [/bay|chạy|nhảy|đớp|chạm|theo con trỏ chuột/, /hành động/]];
// Công nghệ 5 Bài 7 (tr. 32–37): bộ phận chính của mô hình xe điện (Hình 1); bảng chi tiết, vật liệu và dụng cụ (tr. 33–34); tấm 2 lỗ cố định
// động cơ, băng dính 2 mặt cố định giá pin; dây đỏ nối cực dương, dây đen nối cực âm của động cơ; lắp pin khi công tắc mở, đúng cực; bốn bước
const BO_PHAN_XE = ["khung xe", "trục và bánh xe", "động cơ và hệ truyền động", "nguồn điện"];
const CHI_TIET_XE = { "Tấm lớn": 1, "Thanh chữ U dài": 2, "Thanh thẳng 3 lỗ": 4, "Trục thẳng dài": 2, "Bánh xe": 4, "Tấm 2 lỗ": 1, "Động cơ": 1, "Bánh đai": 1,
  "Đai truyền": 1, "Puli": 1, "Giá 2 pin tiểu": 1, "Pin tiểu 1,5 V": 2, "Đai ốc": 10, "Vít ngắn": 8, "Vít dài": 2, "Vòng hãm": 10, "Tua-vít": 1, "Cờ-lê": 1, "Băng dính 2 mặt": 1 };
const CO_DINH = { "Tấm 2 lỗ": "động cơ", "Băng dính 2 mặt": "giá pin (Bài 7), đèn LED lên khung giá đỡ (Bài 8, 9)", "Băng dính điện": "đèn LED với đầu dây dẫn điện" };
const DAY_DONG_CO = { "đỏ": "dương", "đen": "âm" };
const LAP_PIN = { congTac: "mở", cuc: "đúng" };
const BUOC_XE = [/^Lắp khung xe$/, /động cơ.*giá pin|giá pin.*động cơ/, /puli.*đai truyền.*bánh xe/, /pin.*công tắc.*chạy thử/];
// Bài 8 (tr. 38–43): gió là nguồn năng lượng có sẵn trong tự nhiên, không giới hạn, tạo ra điện không thải khí thải; bảng chi tiết (tr. 40–41);
// dây đỏ nối chân dài, dây đen nối chân ngắn của đèn LED; phiếu đánh giá sản phẩm; bảng ghi chép tr. 43 để học sinh tự ghi trạng thái đèn LED theo tốc độ gió (đề lấy kết quả quan sát được: gió càng mạnh, đèn càng sáng)
const CHI_TIET_GIO = { "Tấm lớn": 1, "Thanh chữ U dài": 2, "Thanh chữ U ngắn": 2, "Thanh chữ L dài": 2, "Thanh thẳng 3 lỗ": 2, "Máy phát điện cánh quạt và dây dẫn điện": 1,
  "Đèn LED": 1, "Đai ốc": 12, "Vít ngắn": 12 };
const DAY_LED = { "đỏ": "dài", "đen": "ngắn" };
const GIO = { coSan: true, khiThai: false };
const TIEU_CHI_GIO = ["đúng và đủ các bộ phận", "đúng hình dạng", "mối ghép chắc chắn", "dây dẫn điện gọn gàng", "đèn LED phát sáng khi cánh quạt quay",
  "độ sáng đèn LED thay đổi khi tốc độ gió thay đổi"];
// Bài 9 (tr. 44–50): tấm pin có thể làm từ chất độc hại, chi phí lưu trữ điện cao; bảng chi tiết (tr. 46–47); khung giá đỡ bốn thanh chữ U dài,
// bốn thanh chữ L dài, một thanh chữ U ngắn; bảng ghi chép tr. 49 (không có, ít, nhiều ánh sáng) để học sinh tự ghi trạng thái đèn LED (đề lấy kết quả quan sát được: ánh sáng càng nhiều, đèn càng sáng)
const CHI_TIET_MT = { "Tấm lớn": 1, "Thanh chữ U dài": 4, "Thanh chữ U ngắn": 1, "Thanh chữ L dài": 4, "Tấm pin mặt trời và dây dẫn điện": 1, "Đèn LED": 1,
  "Đai ốc": 9, "Vít ngắn": 9 };
const HAN_CHE_MT = { docHai: true, luuTruTon: true };
// Phiên BS5-tincn (câu Công nghệ viết lại ở Phiên RS5-3): bộ phận chính của mô hình máy phát điện gió (tr. 40), mỗi bộ phận làm việc gì (VIEC_GIO),
// bộ phận chính của mô hình điện mặt trời (tr. 46); điện năng lượng mặt trời là nguồn năng lượng tái tạo (tr. 45)
const BO_PHAN_GIO = ["máy phát điện cánh quạt", "khung giá đỡ", "dây dẫn điện", "đèn LED"];
const BO_PHAN_MT = ["tấm pin mặt trời", "khung giá đỡ", "dây dẫn điện", "đèn LED"];
const VIEC_GIO = { "đèn LED": "đang dùng điện", "dây dẫn điện": "đưa điện đi xa", "máy phát điện cánh quạt": "đang hứng gió", "khung giá đỡ": "cột cao đỡ" };
assert.deepEqual(Object.keys(VIEC_GIO).sort(), BO_PHAN_GIO.slice().sort(), "VIEC_GIO đủ bộ phận của mô hình máy phát điện gió");
const NANG_LUONG_MT = { taiTao: true };
// đọc “Hai thanh chữ U dài”, “một tấm lớn”: số viết bằng chữ, tên chi tiết viết hoa chữ đầu như bảng
const docChiTiet = (s) => { const m = /^(\S+) (.+)$/.exec(s.trim()), n = SO[m[1].toLowerCase()]; assert.ok(n, "số chữ lạ: " + s); return [m[2][0].toUpperCase() + m[2].slice(1), n]; };
// đọc danh sách “A, B và C” thành mảng chữ thường
const dsChu = (s) => s.split(/, | và /).map((x) => low(x.trim()));
const cungTap = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
// tổng thời gian chờ của chương trình (đợi, nói … trong … giây), lệnh lặp nhân số lượt; lệnh khác coi như xong ngay
const thoiGian = (list) => sum(list.map((b) => { let m;
  if ((m = /^đợi (\d+) giây$/.exec(b.t)) || (m = /^nói .+ trong (\d+) giây$/.exec(b.t))) return +m[1];
  if ((m = /^lặp lại (\d+)$/.exec(b.t))) return +m[1] * thoiGian(b.body);
  assert.ok(!b.body, "lệnh có thân chưa tính được thời gian: " + b.t); return 0; }));
// lệnh t có nằm trong một lệnh nếu nào không
const trongNeu = (prog, t) => { let ra = false; (function tim(l, neu) { l.forEach((b) => { if (b.t === t && neu) ra = true; const n = neu || /^nếu .+ thì$/.test(b.t); if (b.body) tim(b.body, n); if (b.els) tim(b.els, n); }); })(prog, false); return ra; };
// chương trình “lặp lại L, bên trong: di chuyển B bước, (thêm) trang phục kế tiếp, (bật lại nếu chạm cạnh), đợi D giây” sau một cách sửa
const suaLap = (g, o) => { let m; const c = Object.assign({}, g);
  const so = (k) => { assert.equal(+m[2], c[k], "số cũ khớp chương trình: " + o); assert.ok(m[1] === "Tăng" ? m[3] === "lên" && +m[4] > +m[2] : m[3] === "xuống" && +m[4] < +m[2], "tăng thì lên, giảm thì xuống: " + o); c[k] = +m[4]; };
  if ((m = /^(Giảm|Tăng) số giây ở lệnh đợi từ (\d+) (xuống|lên) (\d+)$/.exec(o))) so("doi");
  else if ((m = /^(Giảm|Tăng) số lần lặp từ (\d+) (xuống|lên) (\d+)$/.exec(o))) so("lap");
  else if ((m = /^(Giảm|Tăng) số bước di chuyển từ (\d+) (xuống|lên) (\d+)$/.exec(o))) so("buoc");
  else if (/^Thêm lệnh bật lại nếu chạm cạnh vào lệnh lặp$/.test(o)) c.batLai = 1;
  else if (/^Thêm một lệnh trang phục kế tiếp vào lệnh lặp$/.test(o)) c.trangPhuc = 2;
  else assert.fail("không đọc được cách sửa: " + o);
  return c; };
const chayLap = (c) => { const body = [{ t: `di chuyển ${c.buoc} bước` }].concat(Array.from({ length: c.trangPhuc || 1 }, () => ({ t: "trang phục kế tiếp" })), c.batLai ? [{ t: "bật lại nếu chạm cạnh" }] : [], [{ t: `đợi ${c.doi} giây` }]);
  const r = chay([{ t: "Khi bấm vào" }, { t: `lặp lại ${c.lap}`, body }]), doiHinh = r.viec.filter((v) => v === "đổi trang phục").length;
  return { luot: c.lap, di: r.di, giay: thoiGian([{ t: `lặp lại ${c.lap}`, body }]), moiLanDoi: thoiGian([{ t: `lặp lại ${c.lap}`, body }]) / doiHinh }; };
const motDung = (q, f) => { const d = q.o.map(f); assert.deepEqual(d.map(Boolean), q.o.map((o, i) => i === 0), "chỉ lựa chọn đầu khớp: " + q.q.slice(0, 50)); return q.o[0]; };
const SO = { "một": 1, "hai": 2, "ba": 3, "bốn": 4, "năm": 5, "sáu": 6, "bảy": 7, "tám": 8, "chín": 9, "mười": 10 };
// câu sắp xếp: thử mọi thứ tự, chỉ thứ tự của đáp án thoả “việc nào phải làm trước” (truoc: [ô sau, ô phải làm trước nó])
const hoanVi = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => hoanVi(a.slice(0, i).concat(a.slice(i + 1))).map((r) => [x].concat(r))));
const motThuTu = (q, nhan, truoc) => {
  const k = q.o.map((o) => { const t = nhan.filter(([, re]) => re.test(o)); assert.equal(t.length, 1, "nhận ra ô: " + o); return t[0][0]; });
  const dung = hoanVi(k).filter((p) => truoc.every(([a, b]) => p.indexOf(b) < p.indexOf(a)));
  assert.deepEqual(dung, [k], "chỉ một thứ tự đúng, là thứ tự của đáp án: " + q.q.slice(0, 50));
  return q.o;
};
// phân loại một công việc đời thường theo cấu trúc (Bài 10, 11, 13): lặp (làm lại một việc nhiều lần, đến khi), rẽ nhánh (nếu … thì), tuần tự
// (các việc làm lần lượt, mỗi việc một lần)
const cauTruc = (o) => (/^Nếu .+ thì .+, nếu không thì .+/.test(o) ? "rẽ nhánh dạng đủ" : /^Nếu .+ thì/.test(o) ? "rẽ nhánh dạng thiếu"
  : /cho đến khi|đủ \d+ (lần|vòng)|mỗi (ngày|tối)/.test(o) ? "lặp" : /[:,].+(,| rồi )/.test(o) ? "tuần tự" : assert.fail("không phân loại được: " + o));

/* ---------- kiểm tra từng câu: id (đề), has (chữ có trong đề bài), right(q) (đáp án tính bằng code) ---------- */
const CHECKS = [
  // ----- Đề 1, Tin học -----
  { id: T.de1, has: "được làm theo cấu trúc tuần tự", right: (q) => motDung(q, (o) => cauTruc(o) === "tuần tự") },
  { id: T.de1, has: "Khối lệnh của Bình có đúng hai lệnh đó", right: (q) => {
    const m = /Khối lệnh của Phong: (nói “.+” trong \d+ giây), rồi (di chuyển \d+ bước)\./.exec(q.q); assert.ok(m, "đọc được khối lệnh của Phong");
    const phong = chay([{ t: "Khi bấm vào" }, { t: m[1] }, { t: m[2] }]), binh = chay([{ t: "Khi bấm vào" }, { t: m[2] }, { t: m[1] }]);
    const truoc = (r) => (r.viec[0].startsWith("nói") ? "chào" : "đi");
    const dung = (o) => { let k;
      if ((k = /^Phong: (chào|đi) rồi mới (chào|đi); Bình: (chào|đi) rồi mới (chào|đi)$/.exec(o))) return k[1] === truoc(phong) && k[3] === truoc(binh);
      if (/đi được xa hơn/.test(o)) return binh.di > phong.di;
      if (/^Chỉ có mèo của Bình nói/.test(o)) return !phong.viec.some((v) => v.startsWith("nói"));
      if (/giống hệt nhau/.test(o)) return JSON.stringify(phong.viec) === JSON.stringify(binh.viec);
      return assert.fail("không đọc được lựa chọn: " + o); };
    return motDung(q, dung); } },
  { id: T.de1, has: "Ba lệnh lặp của Scratch", right: (q) => {
    const lenh = ["lặp lại", "liên tục", "lặp lại cho đến khi"]; assert.ok(lenh.every((l) => q.q.includes(l)), "đề bài kể đủ ba lệnh lặp");
    const nhom = [...new Set(lenh.map((l) => NHOM_TEN[l]))]; assert.equal(nhom.length, 1);
    assert.ok(q.o.every((o) => Object.values(NHOM_TEN).includes(o)), "lựa chọn là tên nhóm lệnh"); return nhom[0]; } },
  { id: T.de1, has: "Chạy khối lệnh ở hình. Mỗi ý sau đúng hay sai?", right: (q) => {
    const P = docScratch(q.svg), r = chay(P), lap = P.find((b) => /^lặp lại \d+$/.test(b.t));
    return q.o.map((o) => { let m;
      if ((m = /^Lệnh (.+) được thực hiện (\d+) lần\.$/.exec(o))) return r.dem.get(khoi(P, m[1])) === +m[2];
      if ((m = /^Mèo nói “(.+)” (\d+) lần, sau mỗi lượt lặp\.$/.exec(o))) return r.viec.filter((v) => v === "nói " + m[1]).length === +m[2];
      if ((m = /^Nếu không dùng lệnh lặp, phải ghép (\d+) lệnh nối tiếp nhau thay cho lệnh lặp này\.$/.exec(o))) return lap.body.length * +/\d+/.exec(lap.t)[0] === +m[1];
      if ((m = /^Lệnh (.+) chỉ chạy một lần vì nằm ngoài lệnh lặp\.$/.exec(o))) return !lap.body.includes(khoi(P, m[1])) && r.dem.get(khoi(P, m[1])) === 1;
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: T.de1, has: "Chó đi tất cả bao nhiêu bước?", right: (q) => { const r = chay(docScratch(q.svg)); assert.equal(q.unit, "bước"); return r.di; } },
  { id: T.de1, has: "Câu nói nào có cấu trúc rẽ nhánh dạng đủ?", right: (q) => motDung(q, (o) => cauTruc(o) === "rẽ nhánh dạng đủ") },
  { id: T.de1, has: "rồi không bấm phím nào. Mèo làm gì?", right: (q) => {
    const P = docScratch(q.svg), khong = chay(P, { phim: () => false, luot: 30 }), co = chay(P, { phim: () => true, luot: 30 });
    assert.ok(co.di > 0, "bấm phím thì mèo đi"); assert.equal(khong.di, 0);
    return motDung(q, (o) => o === "Đứng yên tại chỗ" && khong.di === 0); } },
  { id: T.de1, has: "Trong nhóm lệnh Các biến số, bạn nháy vào nút nào?", right: () => NUT_TAO_BIEN },
  { id: T.de1, has: "(Sao là một biến). Mèo nói số nào?", right: (q) => { const r = chay(docScratch(q.svg)); assert.equal(r.viec.filter((v) => v.startsWith("nói")).length, 1); return r.viec.find((v) => v.startsWith("nói")).slice(4); } },
  { id: T.de1, has: "hai khối phép toán lồng nhau", right: (q) => {
    const b = docBieuThuc(q.svg); assert.ok(q.x.includes(b.chu.replace(/^\((.+)\) /, "$1 = ").split(" = ")[0]), "lời giải tính khối bên trong trước");
    const [, a, d, c, , e] = /^\((\d+) ([+−*/]) (\d+)\) ([+−*/]) (\d+)$/.exec(b.chu) || []; assert.ok(a, "biểu thức hai khối lồng nhau: " + b.chu);
    assert.ok(q.o.includes(String(+a - +c * +e)) || q.o.includes(String(+a * +e)), "có lựa chọn sai của cách tính không theo khối"); // 12 − 4 * 3, 12 * 3
    return String(b.gt); } },
  { id: T.de1, has: "(Xe, Bánh là hai biến), bạn gõ 7", right: (q) => { const r = chay(docScratch(q.svg), { nhap: ["7"] }); return +r.viec.find((v) => v.startsWith("nói")).slice(4); } },
  { id: T.de1, has: "Phần (3) của kịch bản cho biết điều gì?", right: (q) => {
    const phan = /\(3\) ([^;.]+)/.exec(q.q)[1], k = KICH_BAN.findIndex(([re]) => re.test(phan)); assert.equal(k, 2, "phần (3) là hành động của nhân vật");
    return motDung(q, (o) => KICH_BAN[k][1].test(o)); } },
  { id: T.de1, has: "mỗi lần thỏ chạy ngang qua củ cà rốt", right: (q) => {
    const P = docScratch(q.svg), luon = chay(P, { cham: () => true, luot: 30 }), mot = chay(P, { cham: (l) => l === 5, luot: 30 }), qua = chay(P, { cham: (l) => l >= 5 && l < 15, luot: 30 });
    assert.equal(luon.bien["Điểm"], 30, "thỏ còn chạm cà rốt thì lượt lặp nào cũng cộng 1"); assert.equal(mot.bien["Điểm"], 1, "chạm một lượt thì cộng 1");
    assert.equal(qua.bien["Điểm"], 10, "chạy ngang qua cà rốt trong 10 lượt lặp thì cộng 10"); assert.equal(luon.di, 30 * 5, "mỗi lượt thỏ đi 5 bước");
    assert.ok(["đặt Điểm thành 0", "bật lại nếu chạm cạnh"].every((t) => khoi(P, t)), "lựa chọn sai nhắc lệnh có trong chương trình");
    return motDung(q, (o) => /lượt lặp nào cũng cộng thêm 1/.test(o)); } },
  // ----- Đề 1, Công nghệ -----
  { id: C.de1, has: "nguồn điện và bộ phận nào nữa?", right: (q) => {
    const con = BO_PHAN_XE.filter((b) => !low(q.q).includes(b)); assert.equal(con.length, 1, "đề bài kể ba bộ phận chính"); return motDung(q, (o) => low(o) === con[0]); } },
  { id: C.de1, has: "tấm 2 lỗ được dùng để làm gì?", right: (q) => motDung(q, (o) => o.includes(CO_DINH["Tấm 2 lỗ"]) && /khung xe/.test(o)) },
  { id: C.de1, has: "các bước lắp mô hình xe điện trong bài", right: (q) => {
    const b = docBuoc(q.svg), k = b.indexOf("?"); assert.equal(b.length, BUOC_XE.length, "sơ đồ có đủ bốn bước");
    b.forEach((s, i) => assert.ok(i === k || BUOC_XE[i].test(s), `ô thứ ${i + 1} đúng bước của sách: ${s}`));
    assert.ok(q.o.slice(1).every((o) => !BUOC_XE.some((re) => re.test(o))), "lựa chọn sai không là bước nào của bài");
    return motDung(q, (o) => BUOC_XE[k].test(o)); } },
  { id: C.de1, has: "Lớp còn thiếu bao nhiêu con vít?", right: (q) => {
    const m = /có (\d+) nhóm[\s\S]*cần (\d+) vít ngắn và (\d+) vít dài[\s\S]*có (\d+) con vít/.exec(q.q); assert.ok(m, "đọc được số liệu");
    assert.ok(+m[2] === CHI_TIET_XE["Vít ngắn"] && +m[3] === CHI_TIET_XE["Vít dài"], "số vít đúng bảng chi tiết"); return +m[1] * (+m[2] + +m[3]) - +m[4]; } },
  { id: C.de1, has: "chỗ nối giữa chân đèn LED và đầu dây dẫn điện được cố định bằng gì?", right: (q) => {
    assert.ok(q.o.every((o) => CO_DINH[o] || !/^Băng dính/.test(o)), "lựa chọn băng dính có trong bảng"); return motDung(q, (o) => (CO_DINH[o] || "").startsWith("đèn LED với đầu dây")); } },
  { id: C.de1, has: "không thải ra khí thải", right: () => GIO.khiThai === false },
  { id: C.de1, has: "Nối mỗi lần thử với trạng thái của đèn LED", right: (q) => {
    const gio = (l) => (/^Tắt quạt$/.test(l) ? 0 : /số nhỏ/.test(l) ? 1 : /số lớn/.test(l) ? 2 : assert.fail(l)), sang = (r) => (/không sáng/.test(r) ? 0 : /sáng yếu/.test(r) ? 1 : /sáng rõ/.test(r) ? 2 : null);
    assert.ok(q.r.slice(q.l.length).every((r) => sang(r) === null), "ô thừa không là độ sáng"); // gió càng mạnh đèn càng sáng
    return q.l.map((l) => q.r.find((r) => sang(r) === gio(l))); } },
  { id: C.de1, has: "cánh quạt quay nhanh nhưng đèn LED vẫn không sáng", right: (q) => motDung(q, (o) => /dây/.test(o) && /đèn LED/.test(o)) },
  { id: C.de1, has: "tấm pin mặt trời đã hỏng cần được thu gom", right: (q) => motDung(q, (o) => HAN_CHE_MT.docHai && /chất độc hại/.test(o)) },
  { id: C.de1, has: "bốn thanh chữ U dài dựng ở bốn góc", right: (q) => {
    assert.equal(SO[/có (\S+) thanh chữ U dài/.exec(q.q)[1]], CHI_TIET_MT["Thanh chữ U dài"], "số thanh chữ U dài đúng bảng chi tiết"); return motDung(q, (o) => /vững/.test(o)); } },
  { id: C.de1, has: "Đoạn đường ven sông ở xa khu dân cư", right: (q) => motDung(q, (o) => /dây điện/.test(o)) },
  { id: C.de1, has: "lắp và thử mô hình điện mặt trời", right: (q) => motThuTu(q,
    [["khung", /làm khung/], ["gắn", /^Gắn tấm pin/], ["thử", /quan sát đèn LED/], ["ghi", /^Ghi /]],
    [["gắn", "khung"], ["thử", "gắn"], ["ghi", "thử"]]) },
  // ----- Đề 2, Tin học -----
  { id: T.de2, has: "Nhờ đổi trang phục liên tiếp như vậy", right: (q) => motDung(q, (o) => /cử động|bước đi/.test(o)) },
  { id: T.de2, has: "Lan cần ghép thêm lệnh đợi 1 giây vào đâu", right: (q) => {
    const P = docScratch(q.svg);
    const dung = (o) => { const m = /^Ngay dưới lệnh (.+)$/.exec(o); assert.ok(m, "lựa chọn lạ: " + o);
      const Q = chep(P), k = Q.findIndex((b) => b.t === m[1] || b.t.startsWith(m[1] + " trong ")); assert.ok(k >= 0, "lựa chọn nhắc lệnh có trong khối: " + m[1]);
      Q.splice(k + 1, 0, { t: "đợi 1 giây" }); const v = chay(Q).viec, i = v.indexOf("di 40");
      return v[i + 1] === "đợi 1" && v[i + 2] === "nói Tới nơi rồi!"; };
    return motDung(q, dung); } },
  { id: T.de2, has: "Trong các việc sau, việc nào có cấu trúc lặp?", right: (q) => motDung(q, (o) => cauTruc(o) === "lặp") },
  { id: T.de2, has: "mèo nói “Mình dừng rồi!” vào lúc nào?", right: (q) => {
    const P = docScratch(q.svg);
    [1, 4, 9].forEach((p) => { const v = chay(P, { chuot: (l) => l >= p }).viec; assert.equal(v.filter((x) => x === "di 10").length, p, "mèo đi đến lượt lặp có nhấn chuột"); assert.equal(v[v.length - 1], "nói Mình dừng rồi!", "nhấn chuột thì mèo nói"); });
    assert.throws(() => chay(P, { chuot: () => false }), /lặp mãi/, "không nhấn chuột thì mèo đi mãi, không nói");
    return motDung(q, (o) => /nhấn chuột/.test(o)); } },
  { id: T.de2, has: "vịt chỉ đi 25 bước một lần", right: (q) => {
    const P = docScratch(q.svg), muon = [].concat(...Array(4).fill(["di 25", "đổi trang phục", "đợi 1"]));
    const sua = (o) => { const Q = chep(P), lap = Q.find((b) => /^lặp lại \d+$/.test(b.t)); let m;
      if (/^Kéo lệnh di chuyển (\d+) bước vào đầu bên trong lệnh lặp$/.test(o)) { const k = Q.findIndex((b) => /^di chuyển/.test(b.t)); lap.body.unshift(Q.splice(k, 1)[0]); }
      else if ((m = /^Đổi số lần lặp của lệnh lặp lại từ (\d+) thành (\d+) lần$/.exec(o))) lap.t = "lặp lại " + m[2];
      else if (/^Thay lệnh lặp lại \d+ bằng lệnh liên tục/.test(o)) lap.t = "liên tục";
      else if ((m = /^Xoá lệnh (đợi \d+ giây) nằm bên trong lệnh lặp lại \d+$/.exec(o))) lap.body = lap.body.filter((b) => b.t !== m[1]);
      else assert.fail("không đọc được cách sửa: " + o);
      return JSON.stringify(chay(Q).viec) === JSON.stringify(muon); };
    assert.notDeepEqual(chay(P).viec, muon, "khối lệnh chưa sửa chưa đúng ý Mai");
    return motDung(q, sua); } },
  { id: T.de2, has: "Lệnh nào đưa mèo trở về màu ban đầu?", right: () => VE_MAU_CU },
  { id: T.de2, has: "Khối lệnh ở hình đang chạy. Mỗi ý sau đúng hay sai?", right: (q) => {
    const P = docScratch(q.svg), nhan = chay(P, { chuot: () => true, luot: 5 }), khong = chay(P, { chuot: () => false, luot: 5 }), xen = chay(P, { chuot: (l) => l % 2 === 0, luot: 6 });
    const motViec = xen.viec.length === 6 && xen.viec.every((v, i) => v === (i % 2 ? "đổi trang phục" : "nói Nhấn chuột!"));
    const boLap = chay(P.filter((b) => b.t !== "liên tục").concat(khoi(P, "liên tục").body), { chuot: () => false });
    return q.o.map((o) => {
      if (/^Khi bạn đang nhấn chuột, mèo đổi sang trang phục kế tiếp\.$/.test(o)) return nhan.viec.filter((v) => v === "đổi trang phục").length === 5;
      if (/^Khi không nhấn chuột, mèo vẫn đổi trang phục\.$/.test(o)) return khong.viec.includes("đổi trang phục");
      if (/^Trong một lượt lặp, mèo vừa đổi trang phục vừa nói/.test(o)) return !motViec;
      if (/^Nếu bỏ lệnh liên tục, điều kiện chỉ được kiểm tra một lần\.$/.test(o)) return boLap.kiemTra === 1;
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: T.de2, has: "Muốn giá trị của biến Điểm hiện trên sân khấu", right: (q) => motDung(q, (o) => /hộp kiểm/.test(o)) },
  { id: T.de2, has: "(Truyện là một biến), bạn gõ 5", right: (q) => { const r = chay(docScratch(q.svg), { nhap: ["5"] }); return r.viec.find((v) => v.startsWith("nói")).slice(4); } },
  { id: T.de2, has: "Biến a đang có giá trị 12, biến b đang có giá trị 30", right: (q) => { const bien = { a: 12, b: 30 }; return q.o.map((o) => tinh(o, bien)); } },
  { id: T.de2, has: "chưa đủ một nhóm?", right: (q) => {
    const k = +/từng nhóm (\d+) bạn/.exec(q.q)[1], sisi = Array.from({ length: 26 }, (_, i) => 20 + i);
    assert.ok(q.x.includes(": " + k + " = "), "lời giải có ví dụ chia cho " + k);
    return motDung(q, (o) => sisi.every((m) => tinh(o, { m }) === m % k)); } },
  { id: T.de2, has: "Viết kịch bản trước khi tạo chương trình", right: (q) => motDung(q, (o) => /cần làm gì/.test(o)) },
  { id: T.de2, has: "Sắp xếp các việc nhóm làm tiếp theo", right: (q) => motThuTu(q,
    [["chay", /^Bấm lá cờ xanh, chơi thử/], ["so", /^Đối chiếu/], ["sua", /^Sửa lệnh/], ["lai", /^Chơi lại/]],
    [["so", "chay"], ["sua", "so"], ["lai", "sua"]]) },
  // ----- Đề 2, Công nghệ -----
  { id: C.de2, has: "dây màu đỏ nối vào cực ___ của động cơ", right: () => DAY_DONG_CO["đỏ"] },
  { id: C.de2, has: "trong lúc công tắc đang đóng", right: () => LAP_PIN.congTac !== "mở" },
  { id: C.de2, has: "Nếu đai truyền bị tuột ra", right: (q) => { const dongCo = true, banhXe = false; // động cơ vẫn có điện; chuyển động không tới trục bánh xe
    return motDung(q, (o) => (/^Động cơ quay/.test(o) && dongCo) && (/bánh xe đứng yên/.test(o) && !banhXe)); } },
  { id: C.de2, has: "nhưng động cơ không quay, xe không chạy", right: (q) => motDung(q, (o) => /^Pin lắp đúng chiều/.test(o) && LAP_PIN.cuc === "đúng") },
  { id: C.de2, has: "gió là nguồn năng lượng như thế nào?", right: (q) => motDung(q, (o) => GIO.coSan && /có sẵn/i.test(o) && /không hết/.test(o)) },
  { id: C.de2, has: "dây màu đỏ được nối với chân ___ của đèn LED", right: () => DAY_LED["đỏ"] },
  { id: C.de2, has: "Vì sao không đặt máy phát nằm sát mặt bàn?", right: (q) => motDung(q, (o) => /cánh quạt không chạm mặt bàn/.test(o)) },
  { id: C.de2, has: "Đánh giá theo phiếu đánh giá sản phẩm", right: (q) => {
    const dat = { "đúng và đủ các bộ phận": /đủ các bộ phận/.test(q.q), "mối ghép chắc chắn": /mối ghép chắc chắn/.test(q.q), "dây dẫn điện gọn gàng": !/lòng thòng/.test(q.q) };
    return q.o.map((o) => { const m = /^Mô hình đạt tiêu chí (.+)\.$/.exec(o);
      if (m) { assert.ok(TIEU_CHI_GIO.includes(m[1]), "tiêu chí có trong phiếu đánh giá: " + m[1]); return dat[m[1]]; }
      if (/^Nhóm nên buộc gọn dây dẫn điện rồi thử lại\.$/.test(o)) return !dat["dây dẫn điện gọn gàng"];
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: C.de2, has: "điều nào là một hạn chế khi dùng điện từ năng lượng mặt trời?", right: (q) => motDung(q, (o) => HAN_CHE_MT.luuTruTon && /^Lưu trữ điện/.test(o)) },
  { id: C.de2, has: "che mất một nửa tấm pin", right: (q) => motDung(q, (o) => o === "Sáng yếu hơn") }, // ít ánh sáng chiếu vào tấm pin thì đèn sáng yếu hơn
  { id: C.de2, has: "Vì sao số vít ngắn bằng số đai ốc?", right: (q) => {
    const m = /có (\d+) vít ngắn và (\d+) đai ốc/.exec(q.q); assert.ok(+m[1] === CHI_TIET_MT["Vít ngắn"] && +m[2] === CHI_TIET_MT["Đai ốc"], "số vít, đai ốc đúng bảng chi tiết");
    return motDung(q, (o) => /^Mỗi mối ghép/.test(o)); } },
  { id: C.de2, has: "Trời nhiều mây, không có nắng", right: (q) => motDung(q, (o) => /đèn bàn/.test(o)) }, // tấm pin tạo ra điện khi có ánh sáng chiếu vào
  // ----- Câu riêng Phiên BS5-tincn: Tin học · Cấu trúc tuần tự -----
  { id: T.pool, has: "thì mèo đổi trang phục mấy lần?", right: (q) => { // chạy thử: khối lệnh tuần tự, mỗi lệnh chạy một lần
    const lenh = /có ba lệnh: (.+?)\. Bấm lá cờ một lần/.exec(q.q)[1].split(", "); assert.equal(lenh.length, 3); assert.ok(lenh.every((t) => NHOM.some(([re]) => re.test(t)) && !CO_THAN.test(t)));
    return motDung(q, (o) => +/^(\d+) lần$/.exec(o)[1] === chay([{ t: "Khi bấm vào" }].concat(lenh.map((t) => ({ t })))).viec.filter((v) => v === "đổi trang phục").length); } },
  { id: T.pool, has: "chuẩn bị một đĩa táo", right: (q) => motThuTu(q,
    [["got", /^Gọt vỏ/], ["cat", /^Cắt quả táo đã gọt/], ["xep", /^Xếp các miếng táo/], ["moi", /^Mời cả nhà/]],
    [["cat", "got"], ["xep", "cat"], ["moi", "xep"]]) },
  { id: T.pool, has: "không ghi số giây. Chương trình chạy hết", right: (q) => { // lệnh nói không ghi số giây: lời nói hiện mãi, không tự tắt (Hình 73)
    assert.ok(NHOM.some(([re]) => re.test(/là (nói “.+?”), không ghi/.exec(q.q)[1]))); return motDung(q, (o) => /^Vẫn hiện bên nhân vật$/.test(o)); } },
  { id: T.pool, has: "Lúc mèo bắt đầu nói “Đến nơi!”", right: (q) => {
    const r = chay(docScratch(q.svg)), k = r.viec.indexOf("nói Đến nơi!"); assert.ok(k > 0 && k < r.viec.length - 1, "còn lệnh di chuyển sau lệnh nói");
    assert.equal(q.unit, "bước"); return sum(r.viec.slice(0, k).filter((v) => /^di /.test(v)).map((v) => +v.slice(3))); } },
  { id: T.pool, has: "Nga xem chương trình của bạn rồi kể", right: (q) => { // thử mọi thứ tự: chỉ một thứ tự cho mèo làm đúng như Nga kể
    const m = /“(\S+) giây đầu mèo nằm im\. Sau đó mèo nói ‘(.+?)’ trong (\d+) giây\. Lời nói vừa tắt thì mèo đổi trang phục rồi lao đi\.”/.exec(q.q), nhan = (v) => v.replace(/^di \d+$/, "di");
    const muon = JSON.stringify(["đợi " + SO[m[1].toLowerCase()], "nói " + m[2], "đổi trang phục", "di"]); assert.ok(q.o.some((o) => o.endsWith(`trong ${m[3]} giây`)), "số giây kêu đúng lệnh nói");
    const dung = hoanVi(q.o).filter((p) => JSON.stringify(chay([{ t: "Khi bấm vào" }].concat(p.map((t) => ({ t })))).viec.map(nhan)) === muon);
    assert.equal(dung.length, 1, "chỉ một thứ tự đúng lời kể"); return dung[0]; } },
  { id: T.pool, has: "Đọc khối lệnh trong hình rồi cho biết", right: (q) => {
    const P = docScratch(q.svg), r = chay(P), v = r.viec, diTruoc = (k) => sum(v.slice(0, k).filter((x) => /^di /.test(x)).map((x) => +x.slice(3)));
    return q.o.map((o) => { let m;
      if (/^Mèo chào cả lớp trước khi bắt đầu đi\.$/.test(o)) return v.indexOf("nói Chào cả lớp!") < v.findIndex((x) => /^di /.test(x));
      if ((m = /^Mèo đổi trang phục khi đã đi xong (\d+) bước đầu\.$/.exec(o))) return diTruoc(v.indexOf("đổi trang phục")) === +m[1];
      if (/^Lệnh đợi 1 giây chạy trước lệnh trang phục kế tiếp\.$/.test(o)) return v.indexOf("đợi 1") < v.indexOf("đổi trang phục");
      if (/^Bỏ lệnh đợi 1 giây thì mèo không đổi trang phục nữa\.$/.test(o)) return !chay(P.filter((b) => b.t !== "đợi 1 giây")).viec.includes("đổi trang phục");
      return assert.fail("không đọc được ý: " + o); }); } },
  // ----- Cấu trúc lặp -----
  { id: T.pool, has: "mỗi lần dùng một lệnh lặp", right: (q) => { // ba loại lệnh lặp khác nhau ở lúc dừng (Bài 11): chạy thử, mỗi lượt vẫn chạy đúng các lệnh bên trong
    const ten = /một lệnh lặp: (.+?)\. Ba lần chạy/.exec(q.q)[1].split(", "); assert.deepEqual(ten.map((t) => LOAI_LAP[t.replace(/ \d+$/, "")]), Object.values(LOAI_LAP), "đủ ba loại lệnh lặp");
    const B = [{ t: "di chuyển 10 bước" }, { t: "trang phục kế tiếp" }], v = ten.map((t) => chay([{ t: "Khi bấm vào" }, { t: t === "lặp lại cho đến khi" ? t + " chuột được nhấn?" : t, body: B }], { luot: 40, chuot: (l) => l >= 7 }).viec);
    assert.equal(new Set(v.map((x) => x.length)).size, 3, "ba lần chạy dừng ở ba lúc khác nhau"); v.forEach((x) => x.forEach((y, i) => assert.equal(y, ["di 10", "đổi trang phục"][i % 2], "lượt nào cũng chạy đúng các lệnh bên trong")));
    return motDung(q, (o) => /^Đến lúc nào thì thôi lặp$/.test(o)); } },
  { id: T.pool, has: "điều kiện chuột được nhấn? nằm ở nhóm lệnh nào?", right: (q) => {
    assert.ok(!q.o.includes(NHOM_TEN["lặp lại"]), "không lấy tên nhóm là đáp án câu nhóm lệnh của lệnh lặp làm lựa chọn sai"); return NHOM_TEN["chuột được nhấn?"]; } },
  { id: T.pool, has: "chỉ dừng khi một điều kiện đã xảy ra?", right: (q) => {
    const loai = (o) => (/^Nếu /.test(o) ? "rẽ nhánh" : / đến lúc .+ hết$/.test(o) ? "lặp có điều kiện" : / đủ \S+ lần$|^Rửa ba /.test(o) ? "lặp số lần biết trước" : assert.fail("không phân loại được: " + o));
    return motDung(q, (o) => loai(o) === "lặp có điều kiện"); } },
  { id: T.pool, has: "Ngôi sao trên thiệp phải nhấp nháy", right: (q) => { // phải nhấp nháy mãi (thử 300 lượt), không dừng khi bấm phím mũi tên lên (lúc lời chúc hiện ra)
    const lan = (o) => { const P = [{ t: "Khi bấm vào" }, { t: o.replace(/^Lệnh /, ""), body: [{ t: "trang phục kế tiếp" }, { t: "đợi 1 giây" }] }];
      return chay(P, { luot: 300, phim: (l, ten) => ten === "mũi tên lên" && l >= 5 }).viec.filter((v) => v === "đổi trang phục").length; };
    return motDung(q, (o) => lan(o) >= 300); } },
  { id: T.pool, has: "Lan tưới 6 chậu cây", right: (q) => { // việc làm lại với mỗi chậu nằm trong lệnh lặp; lấy bình, cất bình chỉ làm một lần
    const LAP = { "lấy bình": false, "tưới một chậu": true, "bước sang chậu sau": true, "cất": false };
    return motDung(q, (o) => o.split(" rồi ").every((v) => { const k = Object.keys(LAP).filter((x) => low(v).startsWith(x)); assert.equal(k.length, 1, "việc chưa có trong bảng: " + v); return LAP[k[0]]; })); } },
  { id: T.pool, has: "thì bớt được mấy lệnh?", right: (q) => { // thử mọi nhóm lệnh liền nhau lặp lại đủ cả khối: viết ngắn nhất là một lệnh lặp lại và các lệnh của một lượt
    const P = docScratch(q.svg), L = P.filter((b) => b.t !== "Khi bấm vào").map((b) => b.t), n = L.length, muon = JSON.stringify(chay(P).viec); assert.ok(q.q.includes(`có ${n} lệnh, không kể lệnh Khi bấm vào lá cờ`));
    const d = Array.from({ length: n - 1 }, (_, i) => i + 1).filter((k) => n % k === 0 && L.every((t, i) => t === L[i % k]))[0]; assert.ok(d, "khối lệnh có nhóm lệnh lặp lại");
    assert.equal(JSON.stringify(chay([{ t: "Khi bấm vào" }, { t: "lặp lại " + n / d, body: L.slice(0, d).map((t) => ({ t })) }]).viec), muon, "viết gọn mà mèo vẫn làm như cũ");
    assert.ok(q.x.includes(`1 + ${d} = ${1 + d} (lệnh)`) && q.x.includes(`${n} − ${1 + d} = ${n - 1 - d} (lệnh)`)); return motDung(q, (o) => o === `${n - 1 - d} lệnh`); } },
  // ----- Thực hành sử dụng lệnh lặp -----
  { id: T.pool, has: "Ếch phải đi đúng", right: (q) => {
    const m = /đi (\d+) bước rồi đợi (\d+) giây\. Ếch phải đi đúng (\d+) bước/.exec(q.q), n = +m[3] / +m[1]; assert.ok(Number.isInteger(n), "số lượt là số tự nhiên");
    assert.equal(chay([{ t: "Khi bấm vào" }, { t: "lặp lại " + n, body: [{ t: `di chuyển ${m[1]} bước` }, { t: `đợi ${m[2]} giây` }] }]).di, +m[3]); return n; } },
  { id: T.pool, has: "bông hoa hiện ra ở một chỗ khác", right: (q) => { // hoa ở xa gần khác nhau: lặp lại 10 không dừng đúng lúc chạm hoa, lặp lại cho đến khi đang chạm Hoa? thì có
    const DI = { t: "di chuyển 10 bước" }, bay = (t, k) => chay([{ t: "Khi bấm vào" }, { t, body: [DI] }], { cham: (l, ten) => ten === "Hoa" && l >= k }).di === 10 * k;
    assert.ok([4, 7, 13].every((k) => bay("lặp lại cho đến khi đang chạm Hoa?", k) && !bay("lặp lại 10", k)) && bay("lặp lại 10", 10)); return motDung(q, (o) => /^Số lượt ong cần bay mỗi lần một khác$/.test(o)); } },
  { id: T.pool, has: "chim vỗ cánh chậm quá", right: (q) => { // vẫn 10 lượt, khoảng cách giữa hai lần đổi trang phục ngắn hơn
    const m = /lặp lại (\d+), bên trong có: di chuyển (\d+) bước, trang phục kế tiếp, đợi (\d+) giây/.exec(q.q), g = { lap: +m[1], buoc: +m[2], doi: +m[3] }, cu = chayLap(g);
    return motDung(q, (o) => { const r = chayLap(suaLap(g, o)); return r.luot === cu.luot && r.moiLanDoi < cu.moiLanDoi; }); } },
  { id: T.pool, has: "chạy hết mất bao nhiêu giây?", right: (q) => { const P = docScratch(q.svg); assert.equal(q.unit, "giây"); return thoiGian(P); } },
  { id: T.pool, has: "Chú cua chạy khối lệnh ở hình", right: (q) => {
    const P = docScratch(q.svg), r = chay(P), lap = P.find((b) => /^lặp lại \d+$/.test(b.t)), ten = lap.body.map((b) => b.t), luot = (p) => chay(p).viec.filter((v) => /^di /.test(v)).length;
    return q.o.map((o) => { let m;
      if (/^Khi nào chạm cạnh sân khấu, cua mới đổi trang phục\.$/.test(o)) return trongNeu(P, "trang phục kế tiếp");
      if ((m = /^Bỏ lệnh (đợi 1 giây) thì cua vẫn đi đủ (\d+) lượt\.$/.exec(o))) { const K = chep(P), l = K.find((b) => b.t === lap.t); assert.ok(ten.includes(m[1])); l.body = l.body.filter((b) => b.t !== m[1]); return luot(K) === +m[2]; }
      if (/^Lượt nào chương trình cũng chạy tới lệnh bật lại nếu chạm cạnh\.$/.test(o)) return r.dem.get(khoi(P, "bật lại nếu chạm cạnh")) === 6;
      if ((m = /^Trong mỗi lượt, cua đổi trang phục rồi mới đi (\d+) bước\.$/.exec(o))) return ten.indexOf("trang phục kế tiếp") < ten.indexOf(`di chuyển ${m[1]} bước`);
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: T.pool, has: "bướm bay đủ 10 lượt nhưng không hề vỗ cánh", right: (q) => { // nhân vật có n trang phục: đổi trang phục chỉ thấy khác khi n ≥ 2
    const m = /lặp lại (\d+), bên trong có đợi (\d+) giây, di chuyển (\d+) bước và trang phục kế tiếp/.exec(q.q), lan = +m[1];
    const thayKhac = (n, k) => new Set(Array.from({ length: k + 1 }, (_, i) => i % n)).size > 1;
    assert.ok(!thayKhac(1, lan) && thayKhac(2, lan) && thayKhac(2, 1), "một trang phục thì không thấy đổi; hai trang phục thì đổi ngay lượt đầu");
    return motDung(q, (o) => /chỉ có một trang phục$/.test(o)); } },
  { id: T.pool, has: "Nhân vật Bé Na có ba trang phục", right: (q) => { // trang phục kế tiếp: hết trang phục cuối thì quay lại trang phục đầu
    const m = /có (\S+) trang phục, xếp theo thứ tự: (.+?)\. Lúc bấm lá cờ, Bé Na đang ở trang phục (.+?)\. Chương trình chỉ có lệnh lặp lại (\d+), bên trong là trang phục kế tiếp/.exec(q.q);
    const ten = m[2].split(", "); assert.equal(ten.length, SO[m[1]]); const dau = ten.indexOf(m[3]); assert.ok(dau >= 0);
    return ten[(dau + +m[4]) % ten.length]; } },
  { id: T.pool, has: "nhưng đi xa gấp đôi", right: (q) => { // vẫn chừng ấy giây, quãng đường gấp đôi: thử từng cách sửa
    const m = /lặp lại (\d+), bên trong là di chuyển (\d+) bước và đợi (\d+) giây\. Bạn muốn ô tô vẫn chạy trong (\d+) giây/.exec(q.q), g = { lap: +m[1], buoc: +m[2], doi: +m[3], them: 0 };
    const tinhXe = (c) => ({ di: c.lap * c.buoc, giay: c.lap * (c.doi + c.them) }), cu = tinhXe(g); assert.equal(cu.giay, +m[4]);
    return motDung(q, (o) => { let k; const c = Object.assign({}, g);
      if ((k = /^Đổi (\d+) bước thành (\d+) bước$/.exec(o))) { assert.equal(+k[1], g.buoc); c.buoc = +k[2]; }
      else if ((k = /^Đổi số lượt (\d+) thành (\d+)$/.exec(o))) { assert.equal(+k[1], g.lap); c.lap = +k[2]; }
      else if ((k = /^Đổi đợi (\d+) giây thành đợi (\d+) giây$/.exec(o))) { assert.equal(+k[1], g.doi); c.doi = +k[2]; }
      else if ((k = /^Thêm một lệnh đợi (\d+) giây$/.exec(o))) c.them = +k[1];
      else assert.fail("cách sửa lạ: " + o);
      const r = tinhXe(c); return r.di === 2 * cu.di && r.giay === cu.giay; }); } },
  // ----- Cấu trúc rẽ nhánh -----
  { id: T.pool, has: "bạn làm gì để vịt kêu?", right: (q) => { assert.ok(q.q.includes("nếu đang chạm con trỏ chuột? thì") && /con trỏ chuột đặt lên nhân vật/.test(DIEU_KIEN_CHAM["đang chạm con trỏ chuột?"])); return motDung(q, (o) => /^Đưa con trỏ chuột lên mình vịt$/.test(o)); } },
  { id: T.pool, has: "Chị dặn Tú", right: (q) => { const m = /“Tú (.+?) nếu (.+?) nhé!”/.exec(q.q); assert.ok(q.o.slice(1).some((o) => low(m[1]).startsWith(low(o))), "việc được làm khi điều kiện đúng là một lựa chọn sai"); return motDung(q, (o) => low(o).startsWith(low(m[2]))); } },
  { id: T.pool, has: "Ô điều kiện của lệnh nếu … thì có thể nhận khối nào", right: (q) => { // điều kiện là khối cho biết đúng hay sai; khối kia là lệnh, hoặc phép tính cho ra một số
    const lenh = (o) => NHOM.some(([re]) => re.test(o)); assert.equal(q.o.filter(lenh).length, 2, "hai lựa chọn sai là lệnh của nhân vật");
    return motDung(q, (o) => !lenh(o) && typeof tinh(o, { "Táo": 12 }) === "boolean"); } },
  { id: T.pool, has: "đúng lúc mèo không chạm cá", right: (q) => { // chạy thử: điều kiện sai thì bỏ qua lệnh bên trong, chạy tiếp lệnh ở dưới
    const m = /Mèo có lệnh (nếu .+? thì) (nói “.+?” trong \d+ giây)\. Bên dưới, ở ngoài lệnh nếu, có lệnh (di chuyển (\d+) bước)\./.exec(q.q);
    const lam = (cham) => chay([{ t: "Khi bấm vào" }, { t: m[1], body: [{ t: m[2] }] }, { t: m[3] }], { cham: () => cham }).viec; assert.equal(lam(true).length, 2); assert.deepEqual(lam(false), ["di " + m[4]]);
    return motDung(q, (o) => o === `Im lặng đi ${m[4]} bước`); } },
  { id: T.pool, has: "Diệp dặn Tùng", right: (q) => { // đổi điều kiện ngược lại thì đổi chỗ hai việc
    const m = /“Nếu cửa hàng (.+?) thì (.+?), nếu không thì (.+?)\.”/.exec(q.q), nguoc = /“Nếu cửa hàng (\S+) thì…”/.exec(q.q)[1]; assert.deepEqual([m[1], nguoc], ["mở", "đóng"]);
    return `${m[3]}, nếu không thì ${m[2]}`; } },
  { id: T.pool, has: "mèo hỏi bạn 5 lần", right: (q) => {
    const go = /Bạn lần lượt gõ: (.+?) \(/.exec(q.q)[1].split(", "), r = chay(docScratch(q.svg), { nhap: go }); assert.equal(q.unit, "lần");
    return r.viec.filter((v) => v === "đổi trang phục").length; } },
  // ----- Sử dụng biến trong chương trình -----
  { id: T.pool, has: "có khối kết hợp, hai ô của khối", right: (q) => { // khối kết hợp (Bài 14) viết hai phần liền nhau, không cộng
    const m = /Biến (\S+) đang có giá trị (\d+)\..*là biến (\S+) và số (\d+)\./.exec(q.q); assert.equal(m[1], m[3]); assert.ok(q.q.includes("khối " + GHEP_CHU)); return m[2] + m[4]; } },
  { id: T.pool, has: "Không tạo thêm biến nào", right: () => BIEN_SAN.includes("trả lời") },
  { id: T.pool, has: "mà biến của Scratch đều giữ được", right: (q) => motDung(q, (o) => o.split(" và ").every((v) => { const s = /^(số \d+|chữ “.+”)$/i.test(v); assert.ok(s || /^(hình|tiếng) /i.test(v), "thứ chưa phân loại: " + v); return s; })) }, // biến giữ số hoặc chữ
  { id: T.pool, has: "Trò chơi hái nấm", right: (q) => { // bấm lá cờ lúc biến Tim còn 0, 1, 2 hay 3: lượt mới nào cũng phải có đúng số quả tim của đề
    const n = +/đúng (\d+) quả tim/.exec(q.q)[1]; return motDung(q, (o) => Array.from({ length: n + 1 }, (_, i) => i).every((con) => +chay([{ t: "Khi bấm vào" }, { t: o }], { bien: { Tim: con } }).bien.Tim === n)); } },
  { id: T.pool, has: "dùng hai biến a và b", right: (q) => chay(docScratch(q.svg)).viec.find((v) => v.startsWith("nói ")).slice(4) },
  { id: T.pool, has: "Hình là khối lệnh dùng biến Số", right: (q) => chay(docScratch(q.svg)).viec.filter((v) => v.startsWith("nói ")).map((v) => v.slice(4)).join(", ") },
  // ----- Sử dụng biểu thức trong chương trình -----
  { id: T.pool, has: "khối lấy ngẫu nhiên từ 1 đến 6", right: (q) => {
    const [a, b] = /lấy ngẫu nhiên từ (\d+) đến (\d+)/.exec(q.q).slice(1).map(Number); assert.equal(tinh(`lấy ngẫu nhiên từ ${a} đến ${b}`, {}), null);
    return q.o.map((o) => { let m;
      if ((m = /^Khối có thể cho kết quả là (\d+(?:,\d+)?)\.$/.exec(o))) return Number.isInteger(val(m[1])) && val(m[1]) >= a && val(m[1]) <= b;
      if (/^Chạy hai lần liền, khối có thể cho cùng một số\.$/.test(o)) return b >= a; // lần nào cũng chọn lại từ cả dãy số
      return assert.fail("không đọc được ý: " + o); }); } },
  { id: T.pool, has: "biểu thức Bánh / Nhóm", right: (q) => {
    const m = /Bánh đang có giá trị (\d+), biến Nhóm đang có giá trị (\d+)/.exec(q.q), v = tinh("Bánh / Nhóm", { "Bánh": +m[1], "Nhóm": +m[2] });
    assert.ok(q.x.includes(String(v).replace(".", ",")), "lời giải viết kết quả bằng dấu phẩy thập phân"); return v; } },
  { id: T.pool, has: "Biến Lớp lưu số học sinh của cả lớp", right: (q) => motDung(q, (o) => [[35, 18], [40, 21], [32, 15]].every(([l, n]) => close(tinh(o, { "Lớp": l, "Nam": n }), l - n))) },
  { id: T.pool, has: "Mèo đặt a và b thành hai số ngẫu nhiên", right: (q) => // điều kiện đúng khi và chỉ khi gõ đúng tổng, với mọi cặp số thử
    motDung(q, (o) => [[3, 4], [12, 5], [2, 2], [9, 1]].every(([a, b]) => Array.from({ length: 150 }, (_, r) => r).every((r) => tinh(o, { a, b }, String(r)) === (r === a + b)))) },
  { id: T.pool, has: "Khi mèo hỏi, bạn gõ số 8", right: (q) => {
    const P = docScratch(q.svg), noi = (g) => chay(P, { nhap: [g] }).viec.filter((v) => v.startsWith("nói ")).map((v) => v.slice(4));
    assert.deepEqual(noi("9"), ["Giỏi quá!"], "gõ số lớn hơn thì mèo khen"); const r = noi("8"); assert.equal(r.length, 1); return r[0]; } },
  { id: T.pool, has: "dùng hai biến Tổng và Số", right: (q) => +chay(docScratch(q.svg)).viec.find((v) => v.startsWith("nói ")).slice(4) },
  // ----- Từ kịch bản đến chương trình -----
  { id: T.pool, has: "những gì là nhân vật?", right: (q) => { // nhân vật là thứ làm việc trên sân khấu; khung cảnh là phông nền (Bài 16)
    const VAI = { "bạn nhỏ": "nhân vật", "con diều": "nhân vật", "đồng cỏ": "phông nền" }; Object.keys(VAI).forEach((k) => assert.ok(low(q.q).includes(k)));
    const nv = Object.keys(VAI).filter((k) => VAI[k] === "nhân vật"); return motDung(q, (o) => cungTap(Object.keys(VAI).filter((k) => low(o).includes(k)), nv)); } },
  { id: T.pool, has: "chọn mục Chỉ nhân vật này", right: (q) => { assert.equal(PHAM_VI_BIEN["Chỉ nhân vật này"], "nhân vật đang chọn"); assert.ok(/viết lệnh cho chim/.test(q.q) && q.x.includes("Cho tất cả nhân vật")); return motDung(q, (o) => /^Sâu không cộng thêm được vào biến Điểm$/.test(o)); } },
  { id: T.pool, has: "chơi thử thêm vài lượt", right: (q) => motDung(q, (o) => /^Để tìm lỗi mà lượt đầu chưa gặp$/.test(o)) },
  { id: T.pool, has: "Kịch bản trò chơi “Khỉ hái chuối”", right: (q) => { // so chương trình với kịch bản: điều kiện chọn nhầm nhân vật
    const P = docScratch(q.svg), dich = /mỗi lần khỉ chạm quả (\S+) thì/.exec(q.q)[1], neu = khoi(P, khoi(P, "liên tục").body.find((b) => /^nếu/.test(b.t)).t);
    const nhanVat = /^nếu đang chạm (.+)\? thì$/.exec(neu.t)[1];
    assert.ok(khoi(P, "đặt Điểm thành 0") && khoi(P, "đi tới con trỏ chuột") && khoi(P, "liên tục").body.includes(neu), "chương trình đã có các phần ở lựa chọn sai");
    assert.equal(chay(P, { luot: 10, cham: (l, ten) => low(ten) === dich }).bien["Điểm"], 0, "chạm quả chuối mà Điểm vẫn bằng 0");
    return motDung(q, (o) => o.includes(nhanVat) && low(o).includes(dich)); } },
  { id: T.pool, has: "Trò chơi “Gà nhặt thóc”", right: (q) => { // gà nhặt thóc ở mọi lượt: nói “Thắng rồi!” đúng khi vừa nhặt đủ số hạt
    const [d, n] = /một hạt thóc được (\d+) điểm, vừa nhặt đủ (\d+) hạt/.exec(q.q).slice(1).map(Number); assert.ok(q.x.includes(`${n} × ${d} = ${n * d} (điểm)`));
    const luc = (o) => { const r = Array.from({ length: 12 }, (_, i) => i + 1).find((k) => chay([{ t: "Khi bấm vào" }, { t: "đặt Điểm thành 0" }, { t: "liên tục", body: [{ t: "nếu đang chạm Thóc? thì", body: [{ t: "thay đổi Điểm một lượng " + d }] }, { t: `nếu ${o} thì`, body: [{ t: "nói “Thắng rồi!”" }] }] }], { luot: k, cham: (l, ten) => ten === "Thóc" }).viec.includes("nói Thắng rồi!")); return r; };
    return motDung(q, (o) => luc(o) === n); } },
  { id: T.pool, has: "Thuyền tránh đá", right: (q) => { // đọc kịch bản: thuyền theo chuột, đá trôi liên tục, có số mạng; mỗi nhân vật một chương trình
    const hd = /“Thuyền tránh đá”: (.+?)\. Khi tạo/.exec(q.q)[1];
    return q.o.map((o) => {
      if (/^Viết chương trình cho thuyền xong thì đá cũng tự trôi theo\.$/.test(o)) return false; // mỗi nhân vật một chương trình
      if (/^Mỗi lần thuyền chạm đá, biến lưu số mạng còn lại tăng thêm 1\.$/.test(o)) return !/mất một mạng/.test(hd);
      if (/^Thuyền lặp lại lệnh đi tới con trỏ chuột thì lái được bằng chuột\.$/.test(o)) return /dùng chuột lái thuyền/.test(hd);
      if (/^Các lệnh làm đá trôi phải đặt trong một lệnh lặp\.$/.test(o)) return /đá trôi xuống liên tục/.test(hd);
      return assert.fail("không đọc được ý: " + o); }); } },
  // ----- Công nghệ (bảng tra theo sách) -----
  { id: C.pool, has: "gắn giá pin lên khung xe điện", right: (q) => motDung(q, (o) => { assert.ok(CHI_TIET_XE[o], "thứ có trong bảng chi tiết của xe: " + o); return /giá pin/.test(CO_DINH[o] || ""); }) },
  { id: C.pool, has: "kéo dài khung để làm xe 6 bánh", right: (q) => { // mỗi trục mang hai bánh như bảng chi tiết của xe 4 bánh
    const [co, can] = [/Tâm có (\d+) bánh/, /xe (\d+) bánh/].map((re) => +re.exec(q.q)[1]), moi = CHI_TIET_XE["Bánh xe"] / CHI_TIET_XE["Trục thẳng dài"]; assert.equal(co, CHI_TIET_XE["Bánh xe"]); assert.ok(q.x.includes(`${can} − ${co} = ${can - co} (bánh xe)`));
    return motDung(q, (o) => { const c = Object.fromEntries(o.split(" và ").map(docChiTiet)); return c["Bánh xe"] === can - co && c["Trục thẳng dài"] === (can - co) / moi; }); } },
  { id: C.pool, has: "giống như một nhà máy điện gió thu nhỏ", right: (q) => { const b = q.o.map((o) => { const k = Object.keys(VIEC_GIO).filter((x) => o.includes(VIEC_GIO[x])); assert.equal(k.length, 1, "lựa chọn ứng với một bộ phận: " + o); return k[0]; }); assert.equal(new Set(b).size, 4); return motDung(q, (o) => b[q.o.indexOf(o)] === "đèn LED"); } },
  { id: C.pool, has: "Ở trang trại điện gió, hai máy phát cạnh nhau", right: (q) => motDung(q, (o) => /máy trước không chắn gió của máy sau$/.test(o)) }, // gió đi qua một máy thì yếu bớt
  { id: C.pool, has: "điện mặt trời được coi là năng lượng tái tạo", right: (q) => motDung(q, (o) => NANG_LUONG_MT.taiTao && /ánh nắng dùng mãi không cạn$/.test(o)) },
  { id: C.pool, has: "có chung những bộ phận chính nào?", right: (q) => {
    const chung = BO_PHAN_GIO.filter((b) => BO_PHAN_MT.includes(b)).map(low); return motDung(q, (o) => cungTap(dsChu(o), chung)); } },
];
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = ten.get(q) + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  assert.ok(!checked.has(q), at + ": câu đã có kiểm tra khác");
  const want = c.right(q);
  const got = { mc: () => q.o[0], fill: () => q.ans[0], num: () => q.ans, tf: () => q.a, tf4: () => q.a, order: () => q.o, match: () => q.r.slice(0, q.l.length) }[q.type]();
  assert.ok(want !== undefined, at + ": không tính được đáp án");
  if (Array.isArray(want)) assert.deepEqual(got, want, at);
  else assert.ok(typeof want === "number" ? close(got, want) : got === want, `${at}: đáp án ${JSON.stringify(got)}, tính được ${JSON.stringify(want)}`);
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": lựa chọn sai trùng đáp án đúng");
  checked.add(q); n++;
});
assert.equal(checked.size, kho.length, "câu nào trong kho cũng có kiểm tra");
kho.filter((q) => q.svg).forEach((q) => {
  assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)); chuHinh(q.svg, ten.get(q));
  const r = Quiz.svg(q.svg); assert.ok(r.svg && !r.problems.length, "bộ lọc hình bỏ bớt: " + q.q.slice(0, 40));
});
// bộ đọc hình, bộ chạy thử bắt được hình vẽ sai: màu nhóm lệnh, lệnh lùi sai chỗ, thiếu thân chữ C, thiếu lá cờ; biểu thức đọc đúng thứ tự
{ const tim = (has) => kho.find((q) => q.q.includes(has)).svg;
  const lap = tim("Chạy khối lệnh ở hình. Mỗi ý sau đúng hay sai?"), neu = tim("Khối lệnh ở hình đang chạy"), bt = tim("hai khối phép toán lồng nhau"), b = tim("các bước lắp mô hình xe điện");
  assert.throws(() => docScratch(lap.replace('fill="acc-soft"', 'fill="moc-soft"')), /màu của lệnh/);
  assert.throws(() => docScratch(lap.replace(/<rect x="28" y="68"([^>]*)\/><text x="38"/, '<rect x="10" y="68"$1/><text x="20"')), /có lệnh bên trong/);
  assert.throws(() => docScratch(lap.replace(/<rect x="11" [^>]*stroke="none"\/>/, "")), /thân chữ C/);
  assert.throws(() => docScratch(lap.replace(/<polygon [^>]*\/>/, "")), /lá cờ/);
  assert.throws(() => docScratch(neu.replace(">nếu không thì<", ">nếu không<")), /lệnh lạ/);
  const P = docScratch(lap); assert.deepEqual(P.map((x) => x.t), ["Khi bấm vào", "lặp lại 3", "nói “Xong!” trong 2 giây"], "bộ đọc tự thử: ba lệnh ở mức ngoài");
  assert.deepEqual(khoi(P, "lặp lại 3").body.map((x) => x.t), ["di chuyển 15 bước", "trang phục kế tiếp", "đợi 1 giây"], "bộ đọc tự thử: ba lệnh trong lệnh lặp");
  assert.equal(chay(P).di, 45, "bộ chạy tự thử: 3 × 15 bước");
  assert.deepEqual(docBieuThuc(bt), { gt: 24, chu: "(12 − 4) * 3" }, "bộ đọc biểu thức tự thử");
  assert.throws(() => docBieuThuc(bt.replace('<rect x="54" y="16" width="132" height="32" rx="16" fill="ok-soft"/>', "")), /dấu phép toán|hai vế/, "bỏ khối bên trong thì bộ đọc báo");
  assert.equal(tinh("12 chia lấy dư 5", {}), 2, "bộ tính tự thử: 12 chia lấy dư 5"); assert.equal(tinh("a + b > 40", { a: 12, b: 30 }), true, "bộ tính tự thử: so sánh có phép cộng");
  // Phiên BS5-tincn: điều kiện là biểu thức so sánh, giá trị ban đầu của biến, thời gian chờ, lệnh nằm trong lệnh nếu, cách sửa ghi ngược chiều
  const thang = (d) => chay([{ t: "Khi bấm vào" }, { t: "nếu Điểm = 10 thì", body: [{ t: "nói “A”" }] }], { bien: { "Điểm": d } }).viec;
  assert.deepEqual([thang(10), thang(9)], [["nói A"], []], "bộ chạy tự thử: điều kiện Điểm = 10 với giá trị ban đầu của biến");
  assert.deepEqual(chay([{ t: "Khi bấm vào" }, { t: "hỏi “B?” và đợi" }, { t: "nếu trả lời = “có” thì", body: [{ t: "nói “C”" }] }], { nhap: ["có"] }).viec, ["hỏi", "nói C"], "bộ chạy tự thử: so sánh câu trả lời với chữ");
  assert.equal(thoiGian([{ t: "đợi 2 giây" }, { t: "lặp lại 3", body: [{ t: "nói “D” trong 1 giây" }, { t: "di chuyển 5 bước" }] }]), 5, "thời gian chờ tự thử: 2 + 3 × 1");
  assert.ok(trongNeu([{ t: "liên tục", body: [{ t: "nếu chuột được nhấn? thì", body: [{ t: "trang phục kế tiếp" }] }] }], "trang phục kế tiếp") && !trongNeu([{ t: "trang phục kế tiếp" }], "trang phục kế tiếp"), "trongNeu tự thử");
  assert.throws(() => suaLap({ lap: 5, buoc: 10, doi: 2 }, "Tăng số giây ở lệnh đợi từ 2 xuống 1"), /tăng thì lên/, "cách sửa ghi ngược chiều thì báo");
  assert.throws(() => docBuoc(b.replace(/points="154,(\d+) 166,\1 160,(\d+)"/, (m, a, c) => `points="154,${c} 166,${c} 160,${a}"`)), /mũi tên chỉ xuống/); }

/* ---------- mức độ và ma trận (mỗi kho) ---------- */
const CHU_DE = MON.flatMap((S) => Object.keys(S.p.pool.matrix));
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual(CHU_DE, ["Cấu trúc tuần tự", "Cấu trúc lặp", "Thực hành sử dụng lệnh lặp", "Cấu trúc rẽ nhánh",
  "Sử dụng biến trong chương trình", "Sử dụng biểu thức trong chương trình", "Từ kịch bản đến chương trình", "Lắp ráp mô hình xe điện chạy bằng pin",
  "Mô hình máy phát điện gió", "Mô hình điện mặt trời"], "chủ đề theo tên Bài 10–16 của Tin học 5 và Bài 7–9 của Công nghệ 5 (mục lục trong README của hai cuốn ở OnUp-Book), không còn tiền tố (Phiên 9ad)");
// câu riêng Phiên BS5-tincn thêm, để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (môn → chủ đề|mức → số câu); chỉ ở ô có rút, ô nhiều mức chia theo
// tỉ lệ ô
const THEM = {
  tin: { "Cấu trúc tuần tự|1": 3, "Cấu trúc tuần tự|2": 3, "Cấu trúc lặp|1": 3, "Cấu trúc lặp|2": 3, "Thực hành sử dụng lệnh lặp|3": 8, "Cấu trúc rẽ nhánh|1": 3,
    "Cấu trúc rẽ nhánh|2": 3, "Sử dụng biến trong chương trình|1": 3, "Sử dụng biến trong chương trình|3": 3, "Sử dụng biểu thức trong chương trình|2": 3,
    "Sử dụng biểu thức trong chương trình|3": 3, "Từ kịch bản đến chương trình|1": 3, "Từ kịch bản đến chương trình|3": 3 },
  congnghe: { "Lắp ráp mô hình xe điện chạy bằng pin|1": 1, "Lắp ráp mô hình xe điện chạy bằng pin|3": 1, "Mô hình máy phát điện gió|1": 1,
    "Mô hình máy phát điện gió|2": 1, "Mô hình điện mặt trời|1": 1, "Mô hình điện mặt trời|2": 1 }
};
MON.forEach((S) => {
  const M = S.p.pool.matrix, cells = Object.values(M);
  assert.ok(cells.every(Array.isArray), S.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), S.muc, `${S.pool}: ma trận ${S.muc.join(" – ")}`);
  assert.equal(sum(cells.map(sum)), S.p.n, S.pool + ": tổng ma trận bằng n");
  Object.keys(M).forEach((t) => assert.ok(`chu-de:5:${S.m}:${t}`.length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  [S.de1, S.de2].forEach((id) => {
    const d = bank(id).questions;
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), id + ": đủ chủ đề, theo thứ tự của ma trận");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${id} đúng ma trận ở chủ đề ${t}`));
  });
  // ô rút k câu có k câu ở mỗi đề cố định (Tin học: ô rút 1 câu; Công nghệ chỉ có ba bài nên có ô rút 2 câu)
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
    const o = S.kho.filter((q) => q.topic === t && q.lv === l);
    [S.de1, S.de2].forEach((id) => assert.equal(o.filter((q) => q.src === id).length, v[l - 1], `ô (${t}, mức ${l}): ${v[l - 1]} câu ở ${id}`));
    assert.ok(v[l - 1] <= (S === T ? 1 : 2), `ô (${t}, mức ${l}) rút nhiều nhất ${S === T ? 1 : 2} câu`);
  }));
  { const d = {}; S.mine.forEach((q) => { const k = q.topic + "|" + q.lv; d[k] = (d[k] || 0) + 1; }); assert.deepEqual(d, THEM[S.m], S.pool + ": câu riêng đúng chủ đề, mức ghi ở THEM"); }
  S.mine.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `câu riêng ở ô (${q.topic}, mức ${q.lv}) không có trong ma trận`));
  // chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có sẵn cùng file (đề “Ôn chủ đề”; câu trùng tính một lần)
  Object.keys(M).forEach((t) => {
    const keys = new Set(BANKS.filter((b) => b.file === S.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q)));
    assert.ok(keys.size >= 10, `chủ đề “${t}” chỉ có ${keys.size} câu chấm tự động, cần từ 10 câu`);
  });
});
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 2 && !kho.some((q) => q.type === "essay"), "ít nhất 2 câu đúng/sai 4 ý, không có câu tự luận");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
["match", "order", "fill", "num", "tf", "tf4"].forEach((t) => assert.ok(kho.some((q) => q.type === t), "kho có câu dạng " + t));
kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && new Set(q.o).size === q.o.length, "câu sắp xếp có ít nhất 4 ô khác nhau"));
// nối cột: mỗi ô bên phải chỉ một ô bên trái, có một ô thừa; không nối được chỉ nhờ chữ trùng
{ const tu = (s) => new Set(low(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1));
  kho.filter((q) => q.type === "match").forEach((q) => {
    assert.equal(new Set(q.r).size, q.r.length); assert.equal(q.r.length, q.l.length + 1, "nối cột có một ô thừa");
    q.l.forEach((l, i) => assert.deepEqual([...tu(l)].filter((w) => tu(q.r[i]).has(w)), [], `cặp nối “${l} → ${q.r[i]}” có chữ trùng`));
  }); }
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2) và không hay là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba
// và không dưới một phần sáu số câu nhiều lựa chọn (Rút ra N9-ck1-tin-congnghe, N5-ck1-ta)
const mcs = kho.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
mcs.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); assert.equal(new Set(q.o).size, q.o.length); });
const daiNhat = mcs.filter((q) => hon(q, (a, b) => a > b)).length, nganNhat = mcs.filter((q) => hon(q, (a, b) => a < b)).length;
[[daiNhat, "dài nhất"], [nganNhat, "ngắn nhất"]].forEach(([k, s]) => assert.ok(k <= mcs.length / 3 && k >= mcs.length / 6, `đáp án đúng là lựa chọn ${s} ở ${k}/${mcs.length} câu nhiều lựa chọn`));
// từ Phiên 9ad mỗi môn là một kho riêng: tỉ lệ đó cũng đúng trong từng kho
MON.forEach((S) => { const m = mcs.filter((q) => S.kho.includes(q)); [[(a, b) => a > b, "dài nhất"], [(a, b) => a < b, "ngắn nhất"]].forEach(([f, s]) => {
  const k = m.filter((q) => hon(q, f)).length; assert.ok(k <= m.length / 3 && k >= m.length / 6, `${S.mon}: đáp án đúng là lựa chọn ${s} ở ${k}/${m.length} câu nhiều lựa chọn`); }); });
DE.forEach((id) => { const d = mcs.filter((q) => q.src === id); [(a, b) => a > b, (a, b) => a < b].forEach((f) => assert.ok(d.filter((q) => hon(q, f)).length <= d.length / 3, id + ": đáp án đúng dài nhất hay ngắn nhất ở quá một phần ba số câu")); });
// ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
const cungDau = (q) => { const dau = (s) => String(s).trim().split(/\s+/)[0].toLowerCase(), w = q.o.slice(1).map(dau); return w.every((x) => x === w[0]) && dau(q.o[0]) !== w[0]; };
assert.ok(cungDau({ o: ["Đứng yên", "Đi A", "Đi B", "đi C"] }) && !cungDau({ o: ["Như A", "Như B", "Như C", "Như D"] }) && !cungDau({ o: ["A", "Đi B", "Để C", "Đi D"] }), "bộ dò lựa chọn cùng mở đầu tự thử");
mcs.forEach((q) => assert.ok(!cungDau(q), "ba lựa chọn sai cùng mở đầu một chữ, đáp án đúng thì không: " + q.q.slice(0, 60)));
// đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó
{ const phanNhan = (t) => t.split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
  kho.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => {
    if (low(d).includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => low(o).includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); }); }
// lời giải không nhắc vị trí phương án; gọi người làm bài là “bạn”; chữ như sách; không tên hãng
const HANG = /\b(Samsung|Apple|iPhone|Nokia|Oppo|OPPO|Xiaomi|Vivo|Realme|Huawei|Panasonic|Toshiba|Sharp|LG|Electrolux|Aqua|Hitachi|Sanyo|Sony|Casio|Bphone|Lego|LEGO|Duracell|Energizer)\b/;
const chuCau = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.ans == null || typeof q.ans === "number" ? [] : [].concat(q.ans)).join(" ");
kho.forEach((q) => {
  assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50));
  const C = chuCau(q);
  assert.ok(!/(^|[^\p{L}])em([^\p{L}]|$)/u.test(C.replace(/trẻ em/giu, "")), "gọi người làm bài là “bạn”, không “em”: " + q.q.slice(0, 50));
  assert.ok(!/hóa|họa|thủy|khỏe|tùy|hòa|thỏa|xóa|xòe/u.test(C), "viết “hoá”, “hoạ”, “thuỷ”, “khoẻ”, “tuỳ”, “hoà”, “thoả”, “xoá”, “xoè” như sách: " + q.q.slice(0, 50));
  assert.ok(!HANG.test(C), "không nhắc tên hãng: " + q.q.slice(0, 50));
  assert.ok(!/Tổng cục|(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh/u.test(C), "tên cơ quan, địa danh như sách in năm 2026: " + q.q.slice(0, 50));
});
// lời dặn (ý “Lời dặn” của Quy định chung của các phiên N, Phiên 9ad): phạm vi theo bài (Tin học: Bài 10–16, phần B của Chủ đề 5; Công
// nghệ: Bài 7–9), đề cương của trường; không ghi số câu từng mức, “Có lời giải từng câu.”, “ma trận”, “cấu trúc đề”; một đến ba câu; đề ngẫu
// nhiên có câu riêng ghi lời dặn như hai đề cố định
MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => { const t = bank(id).note;
  assert.ok(S === T ? /Bài 10–16/.test(t) && /Bài 8B, 9B/.test(t) : /Bài 7–9/.test(t), id + ": note ghi phạm vi" + (S === T ? ", phần B của Chủ đề 5" : ""));
  assert.ok(/đề cương của trường/.test(t) && !/mức Biết|lời giải từng câu|ma trận|cấu trúc đề|\d+ câu/i.test(t), id + ": note theo ý “Lời dặn”");
  assert.ok(t.split(/[.!?](?:\s|$)/).filter((x) => x.trim()).length <= 3, id + ": lời dặn một đến ba câu");
  assert.equal(t, bank(S.de1).note, id + ": lời dặn như Đề 1"); }));
MON.forEach((S) => {
  const M = S.p.pool.matrix, seen = new Set();
  const thuRut = (hist) => {
    const d = Quiz.draw(S.p, hist);
    assert.equal(d.notes.length, 0, S.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, S.p.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, S.pool + ": rút đúng ma trận ở chủ đề " + t));
    return d;
  };
  for (let k = 0; k < 400; k++) thuRut().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, S.kho.length, S.pool + ": 400 lần rút thử phải gặp đủ các câu của kho");
  // học sinh đã làm hết một đề cố định (đúng cả): lần rút sau không gặp lại câu của đề đó; làm hết cả hai đề thì ô nào cũng rút câu riêng
  // trước (ô có ít câu riêng hơn số câu ô rút thì lấy bù câu đã làm; Phiên BS5-tincn)
  [[S.de1], [S.de2], [S.de1, S.de2]].forEach((lam) => {
    const done = new Set(lam.flatMap((id) => bank(id).questions.map(Quiz.key)));
    for (let k = 0; k < 30; k++) {
      const d = thuRut((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 }));
      if (lam.length === 1) d.questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), `đã làm hết ${lam[0]} mà vẫn gặp lại câu của đề đó`));
      else Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
        const rieng = S.mine.filter((q) => q.topic === t && q.lv === l).length, moi = d.questions.filter((q) => q.topic === t && q.lv === l && !done.has(Quiz.key(q))).length;
        assert.equal(moi, Math.min(v[l - 1], rieng), `đã làm hết hai đề cố định: ô (${t}, mức ${l}) rút câu riêng trước`);
      }));
    }
  });
});

/* ---------- đề bài không trùng câu nào khác trong data/banks/5-tin.js, 5-congnghe.js (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => MON.some((S) => S.file === b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung2 = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung2, [d.at], "đề bài trùng: " + cung2.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5, N25, RS9; như tests/tin-congnghe5-ck1.js) giữa mọi cặp câu của cùng một kho (câu Tin học và câu
   Công nghệ không bao giờ cùng một đề từ Phiên 9ad): đề “Ôn chủ đề” rút chung mọi câu của một
   chủ đề, đề ngẫu nhiên rút chung câu của các chủ đề khác; lời dặn (note) hiện ở màn mở đề nên cũng là “câu kia”. Chữ của câu kia gồm đề bài,
   lời giải, các ô, đáp án và chữ trong hình. Số (từ 10) chỉ tìm ở vị trí kết quả (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có
   cả hai vế; câu sắp xếp: câu kia có hai ô liền nhau theo đúng thứ tự; đáp án bằng chữ (lựa chọn đúng, đáp án điền) có ở câu kia thì in ra
   với DO_LO=1 để người làm xem (đáp án một, hai từ chỉ tính khi câu kia cùng chủ đề), danh sách đã xem ghi ở DA_XEM. ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans == null || typeof q.ans === "number" ? [] : [].concat(q.ans), q.l || [], q.r || [], q.svg ? TEXTS(q.svg).map((t) => t.t) : []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const coCum = (t, s) => new RegExp("(?<![\\p{L}\\p{N}])" + low(s).replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u").test(t);
const LOI_DAN = MON.flatMap((S) => [...new Set([S.de1, S.de2, S.pool].map((id) => bank(id).note))].map((note, i) => ({ q: note, note: true, ten: S.m + ":note" + (i + 1), m: S.m })));
const doLo = (qs, name, notes) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    const so = q.type === "num" && q.ans >= 10 ? [q.ans] : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const lien = q.type === "order" ? q.o.slice(1).map((o, k) => [q.o[k], o]) : [], cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : [];
    qs.concat(notes || []).forEach((p) => {
      if (p === q) return;
      const C = p.note ? [p.q] : chu(p), T = C.map(low), at = `${name(p)} → ${name(q)}: `;
      so.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l) && coCum(t, r))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      lien.filter(([a, b]) => T.some((t) => t.includes(low(a)) && t.includes(low(b)) && t.indexOf(low(a)) < t.indexOf(low(b)))).forEach(([a, b]) => lo.push(at + a + " → " + b));
      cum.filter((s) => (s.split(/\s+/).length > 2 || p.topic === q.topic) && T.some((t) => coCum(t, s))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const tenCau = (q) => (q.note ? q.ten : ten.get(q));
const r = MON.map((S) => doLo(S.kho, tenCau, LOI_DAN.filter((d) => d.m === S.m))).reduce((a, b) => ({ lo: a.lo.concat(b.lo), chuLo: a.chuLo.concat(b.chuLo) }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu khác của kho (xem tay):\n" + r.chuLo.join("\n"));
// đã xem (Phiên BS5-tincn; Phiên 9ad chỉ đổi tên câu, thêm “tin:”): ngau-nhien#7 (tên ba loại lệnh lặp, “Lệnh lặp liên tục” là lựa chọn sai) và de1#3 (kể tên ba lệnh lặp) chỉ nhắc tên
// lệnh liên tục, không cho biết lệnh nào làm ngôi sao nhấp nháy mãi đến khi bấm nút dừng (ngau-nhien#10)
// Phiên RS5-3 (lựa chọn của ngau-nhien#10 nay là “Lệnh liên tục”): de1#7, de2#5, de2#7 ở chủ đề khác, chỉ nhắc tên lệnh khi hỏi việc khác. congnghe:de1#5 nói băng dính 2 mặt để dán đèn LED (mô hình máy phát điện gió), không nói gắn giá pin của xe điện bằng gì
const DA_XEM = ["tin:de1#7 → tin:ngau-nhien#10: Lệnh liên tục", "tin:de2#5 → tin:ngau-nhien#10: Lệnh liên tục", "tin:de2#7 → tin:ngau-nhien#10: Lệnh liên tục", "congnghe:de1#5 → congnghe:ngau-nhien#1: Băng dính 2 mặt"];
assert.deepEqual(r.chuLo, DA_XEM, "đáp án bằng chữ có ở câu khác của kho đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(r.lo, [], "lộ đáp án:\n" + r.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “là 78”, cả hai vế một cặp nối, hai ô liền nhau của câu sắp xếp, lựa chọn đúng
{ const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const k = doLo(qs, (q) => q.q.slice(0, 12)); return k.lo.concat(k.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const khac = tim("tấm 2 lỗ được dùng để làm gì?");
  assert.deepEqual(thuLo([tim("Chó đi tất cả bao nhiêu bước?"), gia(khac, "Chó đi tất cả là 78 bước.")]), ["78"]);
  assert.deepEqual(thuLo([tim("Nối mỗi lần thử với trạng thái"), gia(khac, "Bật quạt số nhỏ thì đèn LED sáng yếu.")]), ["Bật quạt số nhỏ → Đèn LED sáng yếu"]);
  assert.deepEqual(thuLo([tim("Sắp xếp các việc nhóm làm tiếp theo"), gia(khac, "Đối chiếu những gì thấy được với kịch bản rồi sửa lệnh ở chỗ sóc chưa làm đúng kịch bản.")]), ["Đối chiếu những gì thấy được với kịch bản → Sửa lệnh ở chỗ sóc chưa làm đúng kịch bản"]);
  assert.deepEqual(thuLo([tim("nguồn điện và bộ phận nào nữa?"), gia(khac, "Mô hình có động cơ và hệ truyền động.")]), ["Động cơ và hệ truyền động"]); }

/* ---------- không gần trùng câu của kho Tin học, Công nghệ lớp 4 và kho cuối kì I lớp 5 (lời giao việc; Rút ra N25, như tests/tin-congnghe5-ck1.js):
   đề bài cùng lựa chọn, ô nối, ô sắp xếp có từ 4 cặp hai âm tiết liền nhau chung với một câu của data/banks/4-tin.js, 4-congnghe.js hay của
   tin5-ck1-*, congnghe5-ck1-* và số
   cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. ---------- */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nào sau đây", "dưới đây", "bạn nên làm gì", "theo đúng thứ tự", "sắp xếp các việc", "khối lệnh ở hình", "chạy khối lệnh"];
  const cap2 = (s) => { let t = low(s); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const cauCua = (file, f) => BANKS.filter((b) => b.file === file && f(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  const cu = ["4-tin.js", "4-congnghe.js"].flatMap((f) => cauCua(f, () => true)).concat(MON.flatMap((S) => cauCua(S.file, (b) => b.id.startsWith(S.m + "5-ck1-")))), ca = cu.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const P4 = cu.map((p) => [p, capAm(p)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return P4.map(([p, d]) => { const chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${p.q.slice(0, 50)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Tin học và Công nghệ 4, kho cuối kì I lớp 5:\n" + ganTrung.join("\n"));
  // đã xem: bánh của xe điện lắp trên trục nào (lớp 5) và mỗi bộ phận của bập bênh lắp từ chi tiết nào (lớp 4) là hai câu khác nhau. Cặp này lên
  // xuống quanh mức một nửa: “chi tiết” có là cụm hay gặp hay không tuỳ số câu của kho cuối kì I (Phiên BS5-hk1-tin-congnghe thêm 90 câu)
  const DA_XEM_GAN = []; // câu đã xem, khác nhau thật: "<câu> ~ <đầu đề bài kia>"
  assert.deepEqual(ganTrung.filter((s) => !DA_XEM_GAN.some((d) => s.startsWith(d))), [], "đề bài gần trùng câu của kho Tin học và Công nghệ 4 hay kho cuối kì I lớp 5: xem tay, khác nhau thì ghi vào DA_XEM_GAN");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn ở OnUp-Book (bỏ dấu, gộp nguyên âm), nếu có ----------
   Chuỗi 8 từ liền nhau của mọi trường chữ (đề bài, lựa chọn, lời giải, chữ trong hình) không có trong sách; tên riêng nhiều chữ (GOP) tính là
   một từ; cụm từ chung của môn (tên bài, tên chủ đề, tên tiêu chí, thuật ngữ như sách: TU_CHUNG) thay bằng dấu ngăn trước khi so; chuỗi so phải
   có ít nhất 5 từ có chữ. */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP = ["ket noi tri thuc", "khi bam vao"].sort((a, b) => b.length - a.length).map((g, i) => [" " + g + " ", " g" + i + " "]);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/tin-congnghe5-ck1.js)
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
const khongDau = nhoChuoi((s) => { let t = " " + boDau(s) + " "; GOP.forEach(([a, b]) => { while (t.includes(a)) t = t.replace(a, b); });
  return t.trim().split(" ").map((w) => (/^g\d+$/.test(w) ? w : w.replace(/[aeiouy]+/g, "a"))).join(" "); });
const TU_CHUNG = [...CHU_DE, "Cấu trúc tuần tự", "Cấu trúc lặp", "Thực hành sử dụng lệnh lặp",
  "Cấu trúc rẽ nhánh", "Sử dụng biến trong chương trình", "Sử dụng biểu thức trong chương trình", "Từ kịch bản đến chương trình",
  "Lắp ráp mô hình xe điện chạy bằng pin", "Mô hình máy phát điện gió", "Mô hình điện mặt trời", "Giải quyết vấn đề với sự trợ giúp của máy tính", "Thủ công kĩ thuật",
  "Làm sản phẩm thủ công theo video hướng dẫn", "Sở GD&ĐT ra đề chung cuối kì một số môn lớp 5", "mỗi ý sau đúng hay sai", "lặp lại cho đến khi",
  "mô hình xe điện chạy bằng pin", "máy phát điện cánh quạt", ...TIEU_CHI_GIO]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}|^g\d+$/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
if (SACH.length) {
  ["lop-5/tin-hoc-5", "lop-5/cong-nghe-5", "lop-4/tin-hoc-4", "lop-4/cong-nghe-4"].forEach((c) => assert.ok(SACH.some((f) => f.includes(c)), "OnUp-Book có " + c));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((d) => chuoi(d.q, k).filter((c) => traChu.co(sach, c)).map((c) => `${d.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !MON.some((S) => S.file === b.file) || /^(tin|congnghe)5-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n + " câu đã tính lại hoặc đọc lại hình; " + kho.filter((q) => q.svg).length + " hình; đáp án đúng dài nhất ở " + daiNhat + ", ngắn nhất ở " + nganNhat + " trên " + mcs.length + " câu nhiều lựa chọn của hai kho.");
MON.forEach((S) => console.log(`${S.mon}: kho ${S.kho.length} câu (${[S.de1, S.de2].map((id) => bank(id).questions.length).join(" + ")} câu của hai đề cố định, ${S.mine.length} câu riêng Phiên BS5-tincn), ma trận ${S.muc.join(" – ")} trên ${Object.keys(S.p.pool.matrix).length} chủ đề.`));
console.log("TIN-CONGNGHE5 CK2 OK");
