// Kiểm tra hai ngân hàng lớp 4 cuối năm: Tin học (data/banks/4-tin.js, tin4-ck2-*) và Công nghệ (data/banks/4-congnghe.js, congnghe4-ck2-*).
// Hai kho làm ở Phiên N17 (Phiên BS4-tincn thêm câu riêng) thành một kho Tin học và Công nghệ 4 (tincn4-ck2-*); Phiên 9ad (L58) tách
// thành hai môn: Đề 1, Đề 2 của mỗi môn là câu 1–13 (Tin học), 14–25 (Công nghệ) của đề cũ, câu riêng chia theo môn. Script này là
// tests/tincn4-ck2.js cũ (theo mẫu tests/khoahoc4-ck2.js) đổi sang hai kho, như tests/tin-congnghe9-ck1.js.
// Mỗi kho = Đề 1 + Đề 2 (13 câu Tin học, 12 câu Công nghệ mỗi đề, 20 phút, chia đúng ma trận; mỗi ô (chủ đề, mức) có đúng 2 câu, một ở
// mỗi đề) + câu riêng của đề ngẫu nhiên (34 câu Tin học, 36 câu Công nghệ). Câu có hình, có phép tính, câu xoá chữ, câu gõ chữ hoa và
// câu sắp xếp các lệnh được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai kho, đúng đề ghi ở id) và tính lại đáp án
// bằng code: điền khuyết ans[0], trả lời bằng số ans, trắc nghiệm o[0], sắp xếp o.
// Hình đọc lại từ chuỗi SVG: khối lệnh Scratch (docKhoi: mỗi lệnh một hình chữ nhật bo góc tô theo màu nhóm lệnh, xếp liền nhau từ
// trên xuống; lệnh “Khi bấm vào” có lá cờ xanh), rồi chạy thử (chayKhoi: đặt bút, nhấc bút, di chuyển, đợi, nói); thanh thẳng của bộ
// lắp ghép (docThanh: các lỗ tròn cách đều nằm trong thanh). Câu sắp xếp các lệnh: chỉ một thứ tự (trong mọi cách xếp) vẽ đúng đoạn
// thẳng rồi đi tiếp không vẽ như đề bài.
// Rồi kiểm tra mức độ, ma trận của từng kho (Tin học 5 Biết, 4 Hiểu, 4 Vận dụng; Công nghệ 5 – 4 – 3, mỗi bài 2 câu; chủ đề không còn
// tiền tố “Tin học · ”, “Công nghệ · ”), kiểu Đ/S của câu đúng/sai 4 ý không lặp, đáp án đúng không dài hơn hẳn lựa chọn sai, nối cột
// không có hai ô phải trùng nhau, đề bài không trùng câu nào khác trong hai file, rút thử nhiều lần mỗi kho (đúng ma trận, gặp đủ câu
// của kho; đã làm hết một đề cố định thì không rút lại câu của đề đó, làm hết cả hai đề thì rút toàn câu riêng) và dò lộ đáp án giữa
// các câu của cùng một kho (khác ô: đề ngẫu nhiên rút cùng lúc; cùng chủ đề: đề “Ôn chủ đề” rút chung cả 10 câu của chủ đề, kể cả hai
// câu cùng ô; bộ dò theo tests/khoahoc4-ck2.js): số ở vị trí kết quả, cặp nối có cả hai vế, chuỗi của câu sắp xếp; đáp án bằng chữ có
// ở câu kia thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Tên câu: <mã môn>:<đề>#<số câu trong đề>, ví dụ tin:de1#12.
// Câu riêng (Phiên BS4-tincn, để mỗi chủ đề có từ 10 câu chấm tự động cho đề “Ôn chủ đề”) đúng ô ở THEM (chỉ ô có rút), chủ đề nào
// của ma trận cũng có từ 10 câu (gộp mọi đề có sẵn cùng file). Câu riêng có hình (sửa khối lệnh cho đúng ý tưởng: thử từng cách sửa ở
// lựa chọn bằng code), có phép tính (35 chi tiết của bộ lắp ghép theo bảng chi tiết CHI_TIET; số bộ vít của bập bênh, số chân rô-bốt
// lắp được, số tiền tiết kiệm khi tự làm đèn) và câu về chi tiết của bập bênh, rô-bốt (bảng BAP_BENH, RO_BOT theo sách) được tính lại;
// câu nối chỉ dẫn với lệnh xoay kiểm tra chiều mũi tên.
// Phiên RS4-2 (rà soát đợt 2) sửa 107 câu. Thêm: đọc hình có lệnh để rời (docCacKhoi, chỉ khối có “Khi bấm vào” chạy) và hình bốn nút
// của thanh điều khiển video (docNut: chiều mũi tên, hai vạch, loa); thử mọi thứ tự của câu kể chuyện bằng lệnh, câu rô-bốt tưới cây;
// tính số giây đứng yên của từng cách sửa lệnh đợi, chỗ con trỏ, chỗ ảnh hiện ra, phần chữ được chọn, quả bóng khi có và không có lệnh
// bật lại; số chi tiết còn thiếu trong hộp, lỗ giữa của thanh đòn, mảnh bìa vừa đủ, nhóm đồ chơi dân gian, nhóm chi tiết. Luật chung ở
// tests/luat-kho.js (soatKho, loHinhThuc, loiViTri) và hai luật của kho: đáp án đúng nhắc lại chữ của đề bài, chữ khen chê làm lộ.
// Có sách ở ../OnUp-Book (repo riêng tư, mục 4 của docs/KE-HOACH-NOI-DUNG.md) thì so mọi trường chữ của câu với chữ OCR của Tin học 4,
// Công nghệ 4 (và Tin học 5, Công nghệ 5 nếu có) sau khi bỏ dấu, gộp nguyên âm: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1
// in cả chuỗi 6 từ để xem tay. So thêm với mọi câu của các kho khác (Rút ra N21): không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/tin-congnghe4-ck2.js → in MATH OK.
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
/* ---------- hai kho: [mã môn, môn, file, số câu mỗi đề, số câu từng mức (Biết, Hiểu, Vận dụng), số câu riêng] ---------- */
const MON = [["tin", "Tin học", "4-tin.js", 13, [5, 4, 4], 34], ["congnghe", "Công nghệ", "4-congnghe.js", 12, [5, 4, 3], 36]].map(([m, mon, file, n, muc, rieng]) => {
  const S = { m, mon, file, n, muc, rieng, de1: m + "4-ck2-de1", de2: m + "4-ck2-de2", pool: m + "4-ck2-ngau-nhien" };
  S.p = bank(S.pool); S.d1 = bank(S.de1); S.d2 = bank(S.de2);
  assert.ok(S.p && S.d1 && S.d2, "thiếu đề " + m + "4-ck2");
  assert.deepEqual(S.p.pool.from, [S.de1, S.de2], S.pool + ": from là Đề 1 và Đề 2");
  [S.p, S.d1, S.d2].forEach((b) => assert.ok(b.grade === 4 && b.subject === mon && b.minutes === 20 && b.n === n && b.file === file,
    `${b.id}: lớp 4, môn ${mon}, 20 phút, ${n} câu, file ${file}`));
  assert.equal(S.d1.questions.length, n); assert.equal(S.d2.questions.length, n);
  S.kho = S.p.questions; S.mine = S.kho.filter((q) => q.src === S.pool);
  assert.equal(S.mine.length, rieng, `${S.pool}: ${rieng} câu riêng (Phiên BS4-tincn)`);
  assert.equal(S.kho.length, 2 * n + rieng, `${S.pool}: kho = ${2 * n} câu của hai đề cố định và ${rieng} câu riêng`);
  return S;
});
const [T, C] = MON;
const kho = MON.flatMap((S) => S.kho), mine = MON.flatMap((S) => S.mine);

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // “3 000” → 3000
const vn = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " "); // 8000 → “8 000”

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const trongHop = (x, y, r, pad = 0) => x >= num(r, "x") - pad && x <= num(r, "x") + num(r, "width") + pad && y >= num(r, "y") - pad && y <= num(r, "y") + num(r, "height") + pad;
const rongChu = (t) => [...t].length * 7.7; // ước bề rộng chữ cỡ 14 (như tests/tin-congnghe6-ck2.js)
const daDoc = new Set(); // hình đã đọc lại bằng code

/* Khối lệnh Scratch: mỗi lệnh một rect bo góc (rx 6) cao 28, xếp liền nhau từ trên xuống cùng lề trái (cách nhau 3), chữ cỡ 14 nằm
   trong rect; màu tô theo nhóm lệnh như màu của Scratch trong sách (Sự kiện vàng, Chuyển động xanh dương, Điều khiển cam, Hiển thị tím,
   Bút vẽ xanh lá). Lệnh “Khi bấm vào” có lá cờ: một line và một polygon tô ok, nằm trong rect, bên phải chữ. Lệnh không liền khối nào là
   một khối riêng, phải cách các khối kia từ 20 (nhìn là biết để rời). docCacKhoi trả về chữ của các lệnh theo từng khối; docKhoi cho hình
   chỉ có một khối, bắt đầu bằng “Khi bấm vào”. */
const NHOM = [[/^Khi bấm vào$/, "sun-soft"], [/^di chuyển \d+ bước$/, "acc-soft"], [/^đợi \d+ giây$/, "bad-soft"], [/^nói “.+”$/, "moc-soft"],
  [/^(xoá tất cả|đặt bút|nhấc bút)$/, "ok-soft"]];
const docCacKhoi = (svg) => {
  daDoc.add(svg);
  const R = tags(svg, "rect").sort((a, b) => num(a, "x") - num(b, "x") || num(a, "y") - num(b, "y")), T = texts(svg), co = tags(svg, "polygon"), can = tags(svg, "line"), khoi = [];
  assert.equal(T.length, R.length, "mỗi lệnh một dòng chữ");
  R.forEach((r) => {
    assert.ok(num(r, "height") === 28 && r.rx === "6", "lệnh là hình chữ nhật bo góc, cao 28");
    const c = T.filter((t) => trongHop(+t.x, +t.y - 5, r));
    assert.equal(c.length, 1, "mỗi lệnh một dòng chữ"); const t = c[0].t;
    const g = NHOM.find(([re]) => re.test(t)); assert.ok(g, "lệnh lạ: " + t); assert.equal(r.fill, g[1], "màu của lệnh “" + t + "”");
    const k = khoi[khoi.length - 1], tren = k && k.r[k.r.length - 1], noi = tren && num(tren, "x") === num(r, "x") && num(r, "y") === num(tren, "y") + 31;
    if (noi) { k.r.push(r); k.lenh.push(t); } else khoi.push({ r: [r], lenh: [t] });
    const coCo = co.filter((p) => pts(p.points).every(([x, y]) => trongHop(x, y, r)));
    if (t === "Khi bấm vào") {
      assert.ok(!noi, "lệnh Khi bấm vào đứng đầu khối");
      assert.ok(coCo.length === 1 && coCo[0].fill === "ok", "lệnh Khi bấm vào có lá cờ xanh");
      const x0 = Math.min(...pts(coCo[0].points).map((p) => p[0])), cot = can.filter((l) => l.stroke === "ok" && close(num(l, "x1"), x0) && close(num(l, "x2"), x0) && trongHop(x0, num(l, "y1"), r) && trongHop(x0, num(l, "y2"), r));
      assert.equal(cot.length, 1, "lá cờ có cán"); assert.ok(+c[0].x + rongChu(t) <= x0 && Math.max(...pts(coCo[0].points).map((p) => p[0])) <= num(r, "x") + num(r, "width") - 4, "lá cờ ở bên phải chữ, trong lệnh");
    } else { assert.equal(coCo.length, 0, "chỉ lệnh Khi bấm vào có lá cờ"); assert.ok(rongChu(t) + 10 <= num(r, "width"), `chữ “${t}” rộng quá lệnh`); }
    assert.ok(num(r, "x") >= 4 && num(r, "x") + num(r, "width") <= 316, "lệnh nằm trong khung");
  });
  khoi.forEach((a, i) => khoi.slice(i + 1).forEach((b) => a.r.forEach((p) => b.r.forEach((q) => {
    const ngang = Math.max(num(q, "x") - num(p, "x") - num(p, "width"), num(p, "x") - num(q, "x") - num(q, "width")), doc = Math.abs(num(p, "y") - num(q, "y")) - 28;
    assert.ok(ngang >= 20 || doc >= 20, "lệnh để rời phải cách khối kia từ 20");
  }))));
  assert.equal(co.length, 1, "hình chỉ có một lá cờ"); assert.equal(can.length, 1, "hình chỉ có một cán cờ");
  return khoi.map((k) => k.lenh);
};
const docKhoi = (svg) => { const k = docCacKhoi(svg); assert.equal(k.length, 1, "hình có một khối lệnh"); assert.equal(k[0][0], "Khi bấm vào", "khối lệnh bắt đầu bằng Khi bấm vào"); return k[0]; };
/* Nút của thanh điều khiển video: mỗi nút một circle có số ghi ở dưới, hình trong nút như sách (Hình 52): hai tam giác cùng chiều và một
   vạch (chỉ sang trái: xem đoạn đã qua; sang phải: đoạn sắp đến), hai vạch đứng (tạm dừng), loa sáu đỉnh và hai cung (bật – tắt âm
   thanh). Trả về [[số, việc của nút], …] từ trái sang phải. */
const docNut = (svg) => {
  daDoc.add(svg);
  const V = tags(svg, "circle").sort((a, b) => num(a, "cx") - num(b, "cx")), G = tags(svg, "polygon").map((p) => pts(p.points)), H = tags(svg, "rect"), P = tags(svg, "path"), T = texts(svg);
  assert.equal(T.length, V.length, "mỗi nút một số"); let dung = 0;
  const ra = V.map((v) => {
    const cx = num(v, "cx"), cy = num(v, "cy"), R0 = num(v, "r"), trong = ([x, y]) => Math.hypot(x - cx, y - cy) <= R0 - 3;
    const so = T.filter((t) => t["text-anchor"] === "middle" && close(+t.x, cx) && +t.y - 14 > cy + R0); assert.equal(so.length, 1, "số ở ngay dưới nút");
    const g = G.filter((d) => d.every(trong)), h = H.filter((q) => trong([num(q, "x"), num(q, "y")]) && trong([num(q, "x") + num(q, "width"), num(q, "y") + num(q, "height")]));
    const cung = P.filter((q) => { const m = /^M([\d.]+),([\d.]+) A/.exec(q.d); return m && trong([+m[1], +m[2]]); });
    dung += g.length + h.length + cung.length;
    const chieu = g.filter((d) => d.length === 3).map((d) => { const nhon = d.find((a) => d.filter((b) => b[0] === a[0]).length === 1), day = d.find((a) => a !== nhon); return nhon[0] < day[0] ? "trái" : "phải"; });
    const viec = chieu.length === 2 && h.length === 1 && chieu[0] === chieu[1] ? (chieu[0] === "trái" ? "đoạn đã qua" : "đoạn sắp đến")
      : !g.length && h.length === 2 ? "tạm dừng" : g.length === 1 && g[0].length === 6 && cung.length === 2 ? "bật – tắt âm thanh" : "";
    assert.ok(viec, "nút lạ ở số " + so[0].t); return [so[0].t, viec];
  });
  assert.equal(dung, G.length + H.length + P.length, "mọi nét vẽ nằm trong một nút"); return ra;
};
/* Chạy khối lệnh (nhân vật đi theo một đường thẳng): trả về các việc nhân vật làm lần lượt và tổng số bước có nét vẽ. */
const chayKhoi = (list) => {
  let but = false, ve = 0, m; const viec = [];
  list.forEach((t) => {
    if (/^Khi bấm vào/.test(t)) return;
    if (t === "đặt bút") but = true; else if (t === "nhấc bút") but = false; else if (t === "xoá tất cả") viec.push("xoá nét vẽ");
    else if ((m = /^di chuyển (\d+) bước$/.exec(t))) { viec.push((but ? "vẽ " : "đi ") + m[1]); if (but) ve += +m[1]; }
    else if ((m = /^đợi (\d+) giây$/.exec(t))) viec.push("đứng yên " + m[1]);
    else if ((m = /^nói “(.+)”$/.exec(t))) viec.push("nói " + m[1]);
    else if ((m = /^phát âm thanh (.+) đến hết$/.exec(t))) viec.push("kêu " + m[1]);
    else assert.fail("lệnh chưa chạy được: " + t);
  });
  return { viec, ve };
};
/* Đường đi của nhân vật có rẽ hướng: lúc đầu quay mặt sang phải; xoay ↺ 90 độ là quay trái, ↻ 90 độ là quay phải. Trả về từng đoạn đi
   (“phải 80”, “trên 50”) và lời nói, theo thứ tự (Phiên RS4-2). */
const duongDi = (list) => {
  let h = 0, m; const ra = [];
  list.forEach((t) => {
    if (/^Khi bấm vào/.test(t)) return;
    if ((m = /^xoay ([↻↺]) 90 độ$/.exec(t))) h = (h + (m[1] === "↺" ? 1 : 3)) % 4;
    else if ((m = /^di chuyển (\d+) bước$/.exec(t))) ra.push(["phải", "trên", "trái", "dưới"][h] + " " + m[1]);
    else if ((m = /^nói “(.+)”$/.exec(t))) ra.push("nói " + m[1]);
    else assert.fail("lệnh chưa chạy được: " + t);
  });
  return ra;
};
/* Thanh thẳng của bộ lắp ghép: một rect bo tròn hai đầu (rx bằng nửa chiều cao), các lỗ là circle cùng cỡ, cùng hàng, cách đều nhau,
   nằm trọn trong thanh. Trả về số lỗ. */
const docThanh = (svg) => {
  daDoc.add(svg);
  const R = tags(svg, "rect"), L = tags(svg, "circle");
  assert.equal(R.length, 1, "hình có một thanh"); const r = R[0];
  assert.equal(num(r, "rx") * 2, num(r, "height"), "thanh bo tròn hai đầu");
  assert.ok(L.length >= 2 && L.every((c) => c.r === L[0].r && c.cy === L[0].cy), "các lỗ cùng cỡ, cùng một hàng");
  const xs = L.map((c) => num(c, "cx")).sort((a, b) => a - b), buoc = xs[1] - xs[0];
  xs.forEach((x, i) => { if (i) assert.ok(close(x - xs[i - 1], buoc), "các lỗ cách đều nhau"); });
  L.forEach((c) => assert.ok(trongHop(num(c, "cx") - num(c, "r"), num(c, "cy") - num(c, "r"), r) && trongHop(num(c, "cx") + num(c, "r"), num(c, "cy") + num(c, "r"), r), "lỗ nằm trong thanh"));
  assert.ok(close(xs[0] - num(r, "x"), num(r, "x") + num(r, "width") - xs[xs.length - 1]), "hai đầu thanh cách lỗ ngoài cùng bằng nhau");
  return L.length;
};
/* Bảng chi tiết của sách (Công nghệ 4, Bài 7–9). CHI_TIET: tên các loại chi tiết theo nhóm (Hình 1–4 của Bài 7; 35 chi tiết).
   BAP_BENH: chi tiết lắp từng bộ phận của bập bênh (không kể vít, đai ốc; trục là trục thẳng ngắn 1) và số bộ vít ngắn, đai ốc mỗi
   bước. RO_BOT: chi tiết lắp từng bộ phận của rô-bốt mẫu (không kể vít, đai ốc). */
const CHI_TIET = {
  "hình tấm": ["Tấm lớn", "Tấm nhỏ", "Tấm 25 lỗ", "Tấm chữ L", "Tấm 3 lỗ", "Tấm 2 lỗ", "Tấm bên cabin", "Tấm sau cabin", "Tấm mặt cabin", "Tấm tam giác"],
  "hình thanh": ["Thanh thẳng 11 lỗ", "Thanh thẳng 9 lỗ", "Thanh thẳng 7 lỗ", "Thanh thẳng 6 lỗ", "Thanh thẳng 5 lỗ", "Thanh thẳng 3 lỗ", "Thanh thẳng 2 lỗ",
    "Thanh móc", "Thanh chữ U dài", "Thanh chữ U ngắn", "Thanh chữ L dài", "Thanh chữ L ngắn"],
  "chuyển động": ["Bánh xe", "Bánh đai", "Đai truyền", "Dây sợi"],
  "kết nối": ["Trục quay", "Trục thẳng dài", "Trục thẳng ngắn 1", "Trục thẳng ngắn 2", "Vít ngắn", "Vít nhỡ", "Vít dài", "Đai ốc", "Vòng hãm"]
};
const BAP_BENH = {
  "Chân đế": { chiTiet: { "Thanh thẳng 5 lỗ": 4, "Tấm nhỏ": 1 }, vit: 4 },
  "Thanh đòn và ghế ngồi": { chiTiet: { "Thanh thẳng 11 lỗ": 2, "Thanh chữ U ngắn": 2 }, vit: 4 },
  "Trục quay": { chiTiet: { "Trục thẳng ngắn": 1, "Vòng hãm": 4 }, vit: 0 }
};
const RO_BOT = {
  "đầu": { "Thanh chữ U dài": 1, "Tấm 3 lỗ": 1, "Bánh đai": 2, "Thanh thẳng 5 lỗ": 3 },
  "thân": { "Tấm lớn": 1, "Thanh chữ U dài": 4, "Thanh chữ L dài": 2, "Tấm 2 lỗ": 1 },
  "chân": { "Bánh xe": 4, "Trục thẳng dài": 2, "Tấm nhỏ": 1, "Vòng hãm": 8 }
};
// số vít ngắn của từng bước (trang in 43, 44), chi tiết làm hai cánh tay (Hình 1, 3 của Bài 9), số lượng trong bảng chi tiết (Hình 3 của Bài 7)
const RO_BOT_VIT = { "đầu": 3, "thân": 10, "hoàn thiện": 4 }, CANH_TAY = "Thanh chữ U dài", SO_LUONG = { "bánh xe": 7, "bánh đai": 5, "đai truyền": 2 };
// đồ chơi dân gian có trong sách (Hình 1, 3, 4 của Bài 10) và đồ chơi hiện đại dùng ở lựa chọn sai
const DAN_GIAN = ["quả còn", "con cù quay", "đèn ông sao", "tò he", "đầu sư tử", "cờ cá ngựa", "diều giấy", "chong chóng", "ông tiến sĩ giấy"], HIEN_DAI = ["ô tô điều khiển", "búp bê nhựa", "súng nước nhựa"];
// mọi chi tiết trong hai bảng có trong bảng chi tiết của bộ lắp ghép (trục của bập bênh là trục thẳng ngắn 1)
Object.values(BAP_BENH).map((b) => b.chiTiet).concat(Object.values(RO_BOT)).forEach((b) => Object.keys(b).forEach((t) =>
  assert.ok(Object.values(CHI_TIET).flat().includes(t === "Trục thẳng ngắn" ? "Trục thẳng ngắn 1" : t), "chi tiết lạ: " + t)));
const chuHoa = (s) => s[0].toUpperCase() + s.slice(1);
/* Câu nối “bộ phận – chi tiết”: “Bốn thanh thẳng 5 lỗ và một tấm nhỏ” → { "Thanh thẳng 5 lỗ": 4, "Tấm nhỏ": 1 }. */
const docChiTiet = (s) => Object.fromEntries(s.split(" và ").map((p) => { const m = /^(\S+) (.+)$/.exec(p.trim()), n = SO_CHU.indexOf(m[1].toLowerCase()); assert.ok(n > 0, "số chữ lạ: " + p); return [chuHoa(m[2]), n]; }));
const hoanVi = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => hoanVi(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))));
const SO_CHU = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một"];

/* Lựa chọn nào làm đúng yêu cầu: thử từng lựa chọn bằng hàm f, phải đúng một lựa chọn cho kết quả muon. */
const chonMot = (q, f, muon, ten) => { const k = q.o.filter((o) => JSON.stringify(f(o)) === JSON.stringify(muon)); assert.equal(k.length, 1, `${ten}: ${k.length} lựa chọn đúng: ${k.join(" | ")}`); return k[0]; };
/* Quả bóng đi trên sân khấu Scratch (rộng 480, bóng rộng 40, không ra khỏi mép), mỗi lần nháy cờ đi b bước; coBat: có lệnh bật lại nếu
   chạm cạnh (đổi hướng khi đang chạm mép). Trả về các vị trí. */
const chayBong = (b, coBat, lan) => { let x = 0, h = 1; const ra = [0]; for (let i = 0; i < lan; i++) { x = Math.max(-220, Math.min(220, x + h * b)); if (coBat && Math.abs(x) === 220) h = x > 0 ? -1 : 1; ra.push(x); } return ra; };

const CHECKS = [
  { id: T.de1, has: "Ngay sau khi đi 50 bước, chú mèo làm gì?", right: (q) => {
    const k = docKhoi(q.svg), v = chayKhoi(k).viec, i = v.indexOf("đi 50");
    assert.ok(i >= 0 && i + 2 < v.length, "khối lệnh có lệnh di chuyển 50 bước và hai lệnh sau nó");
    assert.ok(q.o.includes("Đi tiếp " + v[i + 2].replace("đi ", "") + " bước"), "một lựa chọn sai là việc làm sau đó nữa");
    assert.ok(q.o.some((o) => o.startsWith("Nói “" + v[v.length - 1].replace("nói ", ""))), "một lựa chọn sai là lời nói ở cuối khối");
    const m = /^đứng yên (\d+)$/.exec(v[i + 1]); assert.ok(m, "ngay sau đó là lệnh đợi"); return "Đứng yên " + m[1] + " giây"; } },
  { id: T.de1, has: "Nét vẽ mèo để lại trên sân khấu dài tất cả bao nhiêu bước?", right: (q) => {
    const k = docKhoi(q.svg), r = chayKhoi(k), ve = r.viec.filter((v) => /^vẽ /.test(v)).map((v) => +v.slice(3)), di = r.viec.filter((v) => /^đi /.test(v));
    assert.ok(ve.length === 2 && di.length >= 1, "có hai đoạn vẽ và ít nhất một đoạn đi không vẽ");
    assert.ok(q.x.includes(`${ve[0]} + ${ve[1]} = ${r.ve}`), "lời giải cộng hai đoạn vẽ");
    di.forEach((d) => assert.ok(q.x.includes(d.slice(3) + " bước nhưng không vẽ"), "lời giải nói đoạn đi không vẽ"));
    return r.ve; } },
  { id: T.de2, has: "Chú mèo đang quay mặt sang phải. Sắp xếp các lệnh", right: (q) => { // thử mọi thứ tự: chỉ một thứ tự đi đúng hai đoạn, đúng hướng, nói sau cùng
    const m = /mèo đi sang phải (\d+) bước, đi thẳng lên trên (\d+) bước rồi nói “(.+?)”/.exec(q.q), muon = ["phải " + m[1], "trên " + m[2], "nói " + m[3]];
    const cach = hoanVi(q.o).filter((p) => /^Khi bấm vào/.test(p[0]) && JSON.stringify(duongDi(p)) === JSON.stringify(muon));
    assert.equal(cach.length, 1, "chỉ một thứ tự lệnh đi đúng như đề bài"); return cach[0]; } },
  { id: C.de1, has: "Đó là chi tiết nào?", right: (q) => {
    const n = docThanh(q.svg); assert.ok(q.o.slice(1).every((o) => !o.includes(" " + n + " ")), "lựa chọn sai không có số lỗ đúng");
    assert.ok(q.x.includes("đếm được " + n + " lỗ")); return `Thanh thẳng ${n} lỗ`; } },
  { id: C.de1, has: "Lan cần bao nhiêu tiền để mua giấy?", right: (q) => {
    const c = +/làm (\d+) chiếc/.exec(q.q)[1], bia = val(/giấy bìa màu giá ([\d ]+) đồng/.exec(q.q)[1]), m = /(\d+) tờ giấy màu thủ công để trang trí, mỗi tờ ([\d ]+) đồng/.exec(q.q);
    const mot = bia + m[1] * val(m[2]);
    assert.ok(q.x.includes(`${vn(bia)} + ${m[1]} × ${vn(val(m[2]))} = ${vn(mot)} đồng`) && q.x.includes(`${c} × ${vn(mot)} = ${vn(c * mot)} đồng`), "lời giải tính từng chiếc rồi cả hai chiếc");
    return c * mot; } },
  { id: C.de2, has: "Tú cần tất cả bao nhiêu vòng hãm?", right: (q) => {
    const m = /có (\d+) trục, mỗi trục lắp (\d+) bánh xe, mỗi bánh xe có (\d+) vòng hãm/.exec(q.q), t = +/có (\d+) trục như thế/.exec(q.q)[1];
    assert.deepEqual([+m[1], m[1] * m[2], m[1] * m[2] * m[3]], [RO_BOT["chân"]["Trục thẳng dài"], RO_BOT["chân"]["Bánh xe"], RO_BOT["chân"]["Vòng hãm"]], "phần chân rô-bốt mẫu như sách");
    const moi = m[2] * m[3]; assert.ok(q.x.includes(`${m[2]} × ${m[3]} = ${moi}`) && q.x.includes(`${t} × ${moi} = ${t * moi}`));
    return t * moi; } },
  { id: T.de1, has: "Nhấn phím nào một lần để xoá đúng chữ e thừa?", right: (q) => { // “mèeo”, con trỏ giữa chữ e thừa và chữ o
    const go = /“(.+?)”/.exec(q.q)[1], dung = "con mèo", i = go.indexOf("eo") + 1; // vị trí con trỏ: ngay trước chữ o
    const kq = { Backspace: go.slice(0, i - 1) + go.slice(i), Delete: go.slice(0, i) + go.slice(i + 1) };
    assert.equal(kq.Delete === dung, false, "Delete không cho chữ đúng");
    return Object.keys(kq).find((k) => kq[k] === dung); } },
  { id: T.de1, has: "Bạn muốn gõ chữ hoa A. Cách gõ nào đúng?", right: (q) => { // phím của tay trái thì tay phải giữ Shift suốt lúc gõ; thả Shift trước, nhấn Shift sau thì ra chữ thường
    const tay = /ngón (\S+) tay (trái|phải) gõ phím A/.exec(q.q), kia = tay[2] === "trái" ? "phải" : "trái";
    return chonMot(q, (o) => o === `Ngón út tay ${kia} nhấn giữ Shift trong lúc ngón ${tay[1]} tay ${tay[2]} gõ A`, true, "giữ Shift bằng tay kia"); } },
  { id: C.de1, has: "nó cứ nghiêng hẳn về bên cánh trái", right: (q) => { // bên nghiêng là bên nặng hơn: thêm đất nặn ở cánh bên kia
    assert.ok(q.x.includes("bên trái nặng hơn")); return "Gắn thêm một chút đất nặn vào đầu cánh phải"; } },
  // Phiên BS4-tincn: câu riêng có hình, có phép tính, câu về chi tiết của rô-bốt mẫu (vài câu đổi số, đổi cách hỏi ở Phiên RS4-2)
  { id: T.pool, has: "Ý tưởng của Vy", right: (q) => { // thử từng cách sửa ở lựa chọn: chỉ một cách cho mèo làm đúng ý tưởng
    const m = /nói “(.+?)”, đứng yên (\d+) giây, rồi mới đi (\d+) bước/.exec(q.q), Y = JSON.stringify(["nói " + m[1], "đứng yên " + m[2], "đi " + m[3]]);
    const k = docKhoi(q.svg), chay = (l) => JSON.stringify(chayKhoi(l).viec);
    assert.notEqual(chay(k), Y, "khối lệnh ở hình đã đúng ý tưởng");
    const laDi = (t) => /^di chuyển/.test(t), laDoi = (t) => /^đợi/.test(t), laNoi = (t) => /^nói/.test(t);
    const doiCho = (l) => { const r = l.slice(), i = r.findIndex(laDi), j = r.findIndex(laDoi); [r[i], r[j]] = [r[j], r[i]]; return r; };
    const cach = {
      "Đổi chỗ lệnh di chuyển và lệnh đợi": doiCho(k), [`Bỏ lệnh đợi ${m[2]} giây ra khỏi khối lệnh`]: k.filter((t) => !laDoi(t)),
      "Đưa lệnh nói xuống cuối khối lệnh": k.filter((t) => !laNoi(t)).concat(k.filter(laNoi)), [`Thêm một lệnh đợi ${m[2]} giây ở cuối khối`]: k.concat([`đợi ${m[2]} giây`])
    };
    assert.deepEqual(Object.keys(cach).sort(), q.o.slice().sort(), "mỗi lựa chọn là một cách sửa đã thử bằng code");
    const dung = Object.keys(cach).filter((c) => chay(cach[c]) === Y);
    assert.equal(dung.length, 1, "chỉ một cách sửa cho đúng ý tưởng"); return dung[0]; } },
  { id: C.pool, has: "Bộ lắp ghép có tất cả bao nhiêu loại chi tiết?", right: (q) => {
    const so = Object.values(CHI_TIET).map((v) => v.length), ghi = Object.keys(CHI_TIET).map((t) => +new RegExp(`nhóm ${t} có (\\d+) loại`).exec(q.q)[1]);
    assert.deepEqual(so, [10, 12, 4, 9], "số loại chi tiết của bốn nhóm như bảng của sách"); assert.deepEqual(ghi, so, "đề ghi số loại của từng nhóm như bảng của sách");
    assert.ok(q.q.includes("cờ-lê, tua-vít") && q.x.includes(`${so.join(" + ")} = ${sum(so)} loại chi tiết`) && /dụng cụ.*không tính/.test(q.x), "dụng cụ không tính vào chi tiết"); return sum(so); } },
  { id: C.pool, has: "Nhóm cần tất cả bao nhiêu bộ vít ngắn và đai ốc?", right: (q) => {
    const n = +/lắp (\d+) mô hình bập bênh/.exec(q.q)[1], a = +/lắp chân đế cần (\d+) bộ/.exec(q.q)[1], b = +/lắp thanh đòn và ghế ngồi cần (\d+) bộ/.exec(q.q)[1];
    assert.deepEqual([a, b], [BAP_BENH["Chân đế"].vit, BAP_BENH["Thanh đòn và ghế ngồi"].vit], "số bộ vít mỗi bước như sách");
    assert.ok(q.x.includes(`${a} + ${b} = ${a + b}`) && q.x.includes(`${n} × ${a + b} = ${n * (a + b)}`), "lời giải tính một mô hình rồi cả nhóm"); return n * (a + b); } },
  { id: C.pool, has: "đủ lắp phần chân cho nhiều nhất mấy rô-bốt?", right: (q) => { // phải đủ cả bánh xe và vòng hãm
    const can = /cần (\d+) bánh xe và (\d+) vòng hãm/.exec(q.q).slice(1).map(Number), co = /được (\d+) bánh xe và (\d+) vòng hãm/.exec(q.q).slice(1).map(Number);
    assert.deepEqual(can, [RO_BOT["chân"]["Bánh xe"], RO_BOT["chân"]["Vòng hãm"]], "chân rô-bốt mẫu cần 4 bánh xe, 8 vòng hãm như sách");
    const du = co.map((c, i) => Math.floor(c / can[i]));
    assert.notEqual(du[0], du[1], "bánh xe và vòng hãm đủ cho số rô-bốt khác nhau");
    co.forEach((c, i) => assert.ok(q.x.includes(`${c} : ${can[i]} = ${du[i]} (dư ${c % can[i]})`), "lời giải chia số bánh xe, số vòng hãm")); return Math.min(...du); } },
  { id: C.pool, has: "hai bánh đai được dùng ở bộ phận nào?", right: () => {
    const bp = Object.keys(RO_BOT).filter((b) => RO_BOT[b]["Bánh đai"]); assert.equal(bp.length, 1); return chuHoa(bp[0]) + " rô-bốt"; } },
  // Phiên RS4-2, Tin học
  { id: T.de2, has: "bạn muốn xem lại đoạn vừa chiếu qua", right: (q) => { // đọc hình trên từng nút: hai mũi tên chỉ sang trái là lùi về đoạn đã chiếu
    const N = docNut(q.svg); assert.deepEqual(q.o.slice().sort(), N.map(([so]) => "Nút số " + so).sort(), "bốn lựa chọn là bốn nút trong hình");
    assert.deepEqual(new Set(N.map(([, v]) => v)).size, N.length, "bốn nút làm bốn việc khác nhau");
    const so = (v) => N.find((n) => n[1] === v)[0]; assert.ok(q.x.includes(`Nút số ${so("đoạn đã qua")} có hai mũi tên chỉ sang trái`) && q.x.includes(`Nút số ${so("đoạn sắp đến")} có hai mũi tên chỉ sang phải`)
      && q.x.includes(`Nút số ${so("tạm dừng")} tạm dừng`) && q.x.includes(`nút số ${so("bật – tắt âm thanh")} bật hay tắt tiếng`), "lời giải tả đúng bốn nút"); return "Nút số " + so("đoạn đã qua"); } },
  { id: T.pool, has: "kéo thả các lệnh như ở hình rồi nháy lá cờ xanh", right: (q) => { // chỉ khối có Khi bấm vào chạy; lệnh để rời không chạy
    const K = docCacKhoi(q.svg), chinh = K.filter((k) => k[0] === "Khi bấm vào"), roi = K.filter((k) => k[0] !== "Khi bấm vào");
    assert.ok(chinh.length === 1 && roi.length === 1, "hình có một khối bắt đầu bằng Khi bấm vào và một lệnh để rời");
    const doc = (o) => o.split(/ rồi | và /).map((p) => { let m; if ((m = /^nói “(.+)”$/i.exec(p))) return "nói " + m[1]; if ((m = /^đi (\d+) bước$/i.exec(p))) return "đi " + m[1]; assert.ok(/^(đứng yên|không nói gì)$/.test(p), "lựa chọn lạ: " + p); return ""; }).filter(Boolean);
    assert.ok(q.o.some((o) => JSON.stringify(doc(o)) === JSON.stringify(chayKhoi(chinh[0].concat(roi[0])).viec)), "một lựa chọn sai là kết quả khi ghép lệnh rời vào khối");
    return chonMot(q, doc, chayKhoi(chinh[0]).viec, "lệnh để rời"); } },
  { id: T.pool, has: "Sắp xếp các lệnh để nháy lá cờ xanh thì chim làm đúng như vậy", right: (q) => { // đề kể việc sau cùng trước: chỉ một thứ tự lệnh đúng câu chuyện
    const m = /nói “(.+?)” sau cùng; trước đó chim bay (\d+) bước, vừa bay xong thì hót một tiếng/.exec(q.q), am = /^phát âm thanh (\S+) đến hết$/.exec(q.o.find((o) => /^phát/.test(o)))[1];
    const cach = hoanVi(q.o).filter((p) => /^Khi bấm vào/.test(p[0]) && JSON.stringify(chayKhoi(p).viec) === JSON.stringify(["đi " + m[2], "kêu " + am, "nói " + m[1]]));
    assert.equal(cach.length, 1, "chỉ một thứ tự lệnh đúng câu chuyện"); return cach[0]; } },
  { id: T.de2, has: "đứng yên đúng 3 giây ở chỗ đó", right: (q) => { // tổng số giây đứng yên của từng cách; nháy lại cờ thì chạy lại từ đầu, chỗ đó vẫn đợi như cũ
    const cu = +/lệnh “đợi (\d+) giây”/.exec(q.q)[1], muon = +/đúng (\d+) giây/.exec(q.q)[1];
    const giay = (o) => { let m; if ((m = /ô số (\d+) của lệnh đó rồi gõ (\d+)$/.exec(o))) { assert.equal(+m[1], cu); return +m[2]; } if ((m = /^Thêm lệnh “đợi (\d+) giây” ngay dưới/.exec(o))) { assert.ok(q.x.includes(`${cu} + ${m[1]} = ${cu + +m[1]} giây`), "lời giải cộng số giây"); return cu + +m[1]; } assert.ok(/^Nháy lá cờ/.test(o), "cách lạ: " + o); return cu; };
    return chonMot(q, giay, muon, "số giây đứng yên"); } },
  { id: T.pool, has: "Cách nào làm thuyền trôi chậm nhất?", right: (q) => { // số giây thuyền trôi: chỉ lệnh lướt mới di chuyển dần, đi tới thì tới nơi ngay
    const troi = (o) => { const m = /^lướt trong (\d+) giây tới/.exec(o); return m ? +m[1] : 0; }, mx = Math.max(...q.o.map(troi)); assert.ok(mx > 0); return chonMot(q, troi, mx, "số giây lướt"); } },
  { id: T.de1, has: "Lan lỡ xoá mất lệnh bật lại", right: (q) => { // chạy thử quả bóng khi còn và khi mất lệnh bật lại nếu chạm cạnh
    const b = +/di chuyển (\d+) bước/.exec(q.q)[1], co = chayBong(b, true, 12), mat = chayBong(b, false, 12), mep = Math.max(...mat);
    assert.ok(co.includes(mep) && co[12] < mep, "có lệnh bật lại thì bóng tới mép rồi quay vào"); assert.ok(mat.slice(mat.indexOf(mep)).every((x) => x === mep), "mất lệnh bật lại thì bóng ở mãi mép");
    const kieu = (o) => (/^Đi ra mép/.test(o) ? (/không quay vào/.test(o) ? "ở mép" : "quay vào") : "khác"); return chonMot(q, kieu, "ở mép", "quả bóng"); } },
  { id: T.pool, has: "Lúc này con trỏ ở chỗ nào?", right: (q) => { // gõ thử: chữ hiện ở con trỏ, con trỏ sang bên phải chữ vừa gõ
    const m = /giữa chữ “(.)” và chữ “(.)” của “(..)”. Bạn gõ thêm chữ “(.)” để thành “(...)”/.exec(q.q), go = ([t, i], c) => [t.slice(0, i) + c + t.slice(i), i + 1], sau = go([m[3], 1], m[4]);
    assert.equal(m[3], m[1] + m[2]); assert.equal(sau[0], m[5]);
    const cho = (o) => { const g = /^Giữa chữ “(.)” và chữ “(.)”$/.exec(o); if (g) { assert.ok(sau[0].includes(g[1] + g[2]), o); return sau[0].indexOf(g[2]); } const k = /^Ngay (sau|trước) chữ “(.)”$/.exec(o); assert.ok(k, "chỗ lạ: " + o); return sau[0].indexOf(k[2]) + (k[1] === "sau" ? 1 : 0); };
    assert.equal(new Set(q.o.map(cho)).size, 4, "bốn chỗ đứng khác nhau của con trỏ"); return chonMot(q, cho, sau[1], "chỗ đứng của con trỏ"); } },
  { id: T.pool, has: "Bạn muốn sao chép đúng câu thứ hai của đoạn văn", right: (q) => { // chọn thử trên một đoạn bốn câu
    const cau = ["Câu một.", "Câu hai dài.", "Câu ba.", "Câu bốn."], d = cau.join(" "), a2 = d.indexOf(cau[1]), z2 = a2 + cau[1].length;
    const chon = (o) => { const m = /^Kéo thả chuột từ (đầu đoạn văn|đầu câu thứ hai|giữa câu thứ hai) đến (cuối câu đó|cuối câu thứ hai|hết câu|cuối đoạn văn)$/.exec(o); assert.ok(m, "cách chọn lạ: " + o);
      return d.slice({ "đầu đoạn văn": 0, "đầu câu thứ hai": a2, "giữa câu thứ hai": a2 + 5 }[m[1]], m[2] === "cuối đoạn văn" ? d.length : z2); };
    assert.equal(new Set(q.o.map(chon)).size, 4, "bốn cách chọn ra bốn phần khác nhau"); return chonMot(q, chon, cau[1], "chọn câu thứ hai"); } },
  { id: T.de2, has: "Ảnh hiện ra ở đâu?", right: (q) => { // ảnh vào chỗ con trỏ: sau đoạn thứ hai của bài ba đoạn
    const bai = ["Đ1", "Đ2", "Đ3"], sau = ["thứ nhất", "thứ hai", "thứ ba"].indexOf(/ngay dưới đoạn (thứ \S+)/.exec(q.q)[1]) + 1, co = bai.slice(0, sau).concat("ẢNH", bai.slice(sau)).join(" ");
    const cho = { "Giữa đoạn thứ hai và đoạn thứ ba": "Đ1 Đ2 ẢNH Đ3", "Giữa đoạn thứ nhất và đoạn thứ hai": "Đ1 ẢNH Đ2 Đ3", "Ở đầu bài, trên đoạn thứ nhất": "ẢNH Đ1 Đ2 Đ3", "Ở cuối bài, dưới đoạn thứ ba": "Đ1 Đ2 Đ3 ẢNH" };
    return chonMot(q, (o) => cho[o], co, "chỗ ảnh hiện ra"); } },
  { id: T.pool, has: "viết chương trình cho rô-bốt tưới cây", right: (q) => { // chạy thử mọi thứ tự lệnh: chỉ một thứ tự tưới được cây
    const tuoi = (p) => { let cho = "đầu", nuoc = false, cay = false; p.forEach((l) => { if (l === "đi tới vòi nước") cho = "vòi"; else if (l === "hứng nước đầy bình") nuoc = nuoc || cho === "vòi"; else if (l === "mang bình nước tới chậu cây") cho = "cây"; else if (l === "tưới nước vào chậu cây") cay = cay || (cho === "cây" && nuoc); else assert.fail("lệnh lạ: " + l); }); return cay; };
    const cach = hoanVi(q.o).filter(tuoi); assert.equal(cach.length, 1, "chỉ một thứ tự tưới được cây"); return cach[0]; } },
  // Phiên RS4-2, Công nghệ
  { id: C.pool, has: "Nhóm cần báo với cô điều gì?", right: (q) => { // so số đếm được (tả bằng hình dạng như ảnh của sách) với bảng chi tiết
    const HINH = { "bánh to có lốp đen": "bánh xe", "bánh nhỏ có rãnh": "bánh đai", "vòng dây cao su": "đai truyền" };
    const doc = (s) => Object.fromEntries([...s.matchAll(/(\d+) (bánh xe|bánh đai|đai truyền|bánh to có lốp đen|bánh nhỏ có rãnh|vòng dây cao su)/g)].map((m) => [HINH[m[2]] || m[2], +m[1]])), [bang, dem] = q.q.split("Nhóm bạn đếm").map(doc);
    assert.deepEqual(bang, SO_LUONG, "số lượng như bảng của sách"); assert.deepEqual(Object.keys(dem), Object.keys(bang)); const thieu = Object.keys(bang).filter((k) => dem[k] !== bang[k]); assert.equal(thieu.length, 1);
    assert.ok(q.x.includes(`phải có ${bang[thieu[0]]} mà chỉ đếm được ${dem[thieu[0]]} nên thiếu ${bang[thieu[0]] - dem[thieu[0]]}`)); return `Hộp thiếu ${bang[thieu[0]] - dem[thieu[0]]} ${thieu[0]}`; } },
  { id: C.pool, has: "Phải luồn trục qua lỗ thứ mấy", right: (q) => { // lỗ chính giữa của thanh có số lỗ lẻ
    const n = +/có (\d+) lỗ cách đều nhau/.exec(q.q)[1]; assert.equal(n % 2, 1);
    const lech = (o) => { const k = +/^Lỗ thứ (\d+)$/.exec(o)[1]; return Math.abs(k - 1 - (n - k)); }, d = chonMot(q, lech, 0, "lỗ chính giữa"), k = +d.slice(7); assert.ok(q.x.includes(`${k - 1} + 1 + ${n - k} = ${n}`)); return d; } },
  { id: C.pool, has: "bạn lấy ra bao nhiêu đai ốc?", right: (q) => { // mỗi vít một đai ốc
    const a = +/phần đầu cần (\d+) vít ngắn/.exec(q.q)[1], b = +/phần thân cần (\d+) vít ngắn/.exec(q.q)[1]; assert.deepEqual([a, b], [RO_BOT_VIT["đầu"], RO_BOT_VIT["thân"]], "số vít ngắn mỗi bước như sách");
    assert.ok(q.x.includes(`${a} + ${b} = ${a + b} đai ốc`) && q.x.includes("số đai ốc bằng số vít")); return a + b; } },
  { id: C.pool, has: "hai cánh tay được lắp từ chi tiết nào?", right: (q) => { assert.ok(RO_BOT["thân"][CANH_TAY] >= 2 && q.o.slice(1).every((o) => !RO_BOT["thân"][o] && Object.values(CHI_TIET).flat().includes(o)), "lựa chọn sai là chi tiết không dùng ở thân rô-bốt"); return CANH_TAY; } },
  { id: C.de2, has: "chi tiết nào làm phần chính của thân rô-bốt?", right: (q) => { assert.ok(q.o.every((o) => CHI_TIET["hình tấm"].includes(o)), "bốn lựa chọn đều là chi tiết hình tấm"); return chonMot(q, (o) => !!RO_BOT["thân"][o], true, "tấm dùng ở thân"); } },
  { id: C.de2, has: "gồm toàn đồ chơi dân gian?", right: (q) => { // nhóm sai nào cũng lẫn đúng một món hiện đại
    const mon = (o) => o.toLowerCase().split(", "), la = (o) => mon(o).filter((m) => !DAN_GIAN.includes(m)); q.o.flatMap(la).forEach((m) => assert.ok(HIEN_DAI.includes(m), "món đồ chơi chưa có trong bảng: " + m));
    q.o.slice(1).forEach((o) => assert.ok(la(o).length === 1 && q.x.includes(la(o)[0]), "mỗi nhóm sai lẫn một món hiện đại, lời giải nêu tên")); return chonMot(q, (o) => la(o).length, 0, "nhóm toàn đồ chơi dân gian"); } },
  { id: C.pool, has: "Nam tiết kiệm được bao nhiêu tiền", right: (q) => {
    const ban = val(/giá ([\d ]+) đồng/.exec(q.q)[1]), mua = [...q.q.matchAll(/([\d ]+) đồng tiền/g)].map((m) => val(m[1])), het = sum(mua); assert.equal(mua.length, 3);
    assert.ok(q.x.includes(`${mua.map(vn).join(" + ")} = ${vn(het)} đồng`) && q.x.includes(`${vn(ban)} − ${vn(het)} = ${vn(ban - het)} đồng`), "lời giải cộng tiền rồi trừ"); return ban - het; } },
  { id: C.pool, has: "vừa đủ làm quai mà bỏ phí ít nhất?", right: (q) => { // mảnh đủ dài, đủ rộng có diện tích nhỏ nhất
    const kt = (s) => { const m = /dài (\d+) cm, rộng (\d+) cm/.exec(s); return [+m[1], +m[2]]; }, [d, r] = kt(q.q), du = q.o.filter((o) => { const [a, b] = kt(o); return a >= d && b >= r; });
    assert.ok(du.length === 2 && q.o.some((o) => kt(o)[0] < d) && q.o.some((o) => kt(o)[1] < r), "hai mảnh đủ lớn, một mảnh ngắn, một mảnh hẹp"); return du.sort((a, b) => kt(a)[0] * kt(a)[1] - kt(b)[0] * kt(b)[1])[0]; } }
];

assert.equal(kho.length, 120, "hai kho 120 câu như kho Tin học và Công nghệ 4 cũ: 50 câu của các đề cố định, 70 câu riêng Phiên BS4-tincn thêm");
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "order" ? q.o : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": thứ tự " + JSON.stringify(got) + ", xếp được " + JSON.stringify(want));
  else assert.ok(typeof want === "number" ? typeof got === "number" && close(got, want) : got === want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  checked.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp các lệnh Scratch nào cũng phải có kiểm tra ở trên
kho.filter((q) => q.type === "num" || q.svg || (q.type === "order" && q.o.some((o) => /^(đặt bút|nhấc bút|di chuyển)/.test(o)))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.equal(kho.filter((q) => q.svg).length, 6, "sáu câu có hình (bốn hình khối lệnh Scratch, bốn nút điều khiển video, một thanh thẳng)");
// câu nối chỉ dẫn bằng lời với câu lệnh: rẽ phải là xoay ↻ (theo chiều kim đồng hồ), rẽ trái là xoay ↺
{
  const q = kho.find((c) => c.type === "match" && /chỉ dẫn bằng lời với câu lệnh Scratch/.test(c.q)); assert.ok(q, "thiếu câu nối chỉ dẫn với câu lệnh");
  const LENH = [[/^Đi thẳng về phía trước$/, /^di chuyển \d+ bước$/], [/^Rẽ sang bên phải$/, /^xoay ↻ \d+ độ$/], [/^Rẽ sang bên trái$/, /^xoay ↺ \d+ độ$/], [/^Đứng lại chờ một lát$/, /^đợi \d+ giây$/]];
  q.l.forEach((l, i) => { const g = LENH.find(([re]) => re.test(l)); assert.ok(g, "chỉ dẫn lạ: " + l); assert.deepEqual(q.r.map((r) => g[1].test(r)), q.r.map((r, k) => k === i), "chỉ một câu lệnh làm đúng chỉ dẫn " + l); });
  n++;
}
// câu nối bộ phận của bập bênh với chi tiết: đúng bảng BAP_BENH; ô thừa không ứng với bộ phận nào
{
  const q = kho.find((c) => c.type === "match" && /bộ phận của mô hình bập bênh/.test(c.q)); assert.ok(q, "thiếu câu nối bộ phận của bập bênh");
  assert.deepEqual(q.l, Object.keys(BAP_BENH), "đủ ba bộ phận của bập bênh");
  q.l.forEach((l, i) => assert.deepEqual(docChiTiet(q.r[i]), BAP_BENH[l].chiTiet, "chi tiết của " + l));
  q.r.slice(q.l.length).forEach((r) => assert.ok(!q.l.some((l) => JSON.stringify(docChiTiet(r)) === JSON.stringify(BAP_BENH[l].chiTiet)), "ô thừa trùng một bộ phận: " + r));
  n++;
}
// câu nối chi tiết với nhóm chi tiết: đúng bảng CHI_TIET; câu đúng/sai “vít nhỡ là loại dài nhất”: thứ tự ngắn, nhỡ, dài trong bảng (Phiên RS4-2)
{
  const q = kho.find((c) => c.type === "match" && /nhóm chi tiết chứa nó/.test(c.q)); assert.ok(q, "thiếu câu nối chi tiết với nhóm chi tiết");
  assert.deepEqual(q.r.slice().sort(), Object.keys(CHI_TIET).map((g) => "Nhóm chi tiết " + g).sort(), "bốn nhóm chi tiết của sách");
  q.l.forEach((l, i) => assert.ok(CHI_TIET[q.r[i].replace("Nhóm chi tiết ", "")].includes(l), `${l} không thuộc ${q.r[i]}`));
  const v = kho.find((c) => c.type === "tf" && /^Vít nhỡ là loại vít dài nhất/.test(c.q)), vit = CHI_TIET["kết nối"].filter((t) => /^Vít/.test(t)); assert.ok(v, "thiếu câu về vít nhỡ");
  assert.equal(v.a, vit[vit.length - 1] === "Vít nhỡ"); assert.ok(v.x.includes(vit.map((t) => t.toLowerCase()).join(", ")), "lời giải xếp ba loại vít từ ngắn đến dài");
  n += 2;
}
kho.filter((q) => q.svg).forEach((q) => { const r = Quiz.svg(q.svg); assert.ok(r && !(r.problems || []).length, "bộ lọc hình bỏ bớt: " + q.q.slice(0, 40)); });

/* ---------- mức độ và ma trận (mỗi kho) ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
// câu riêng Phiên BS4-tincn thêm, để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (môn → chủ đề|mức → số câu); chỉ ở ô có rút
const THEM = {
  tin: { "Soạn thảo văn bản|1": 3, "Soạn thảo văn bản|2": 3, "Chỉnh sửa văn bản|1": 2, "Chỉnh sửa văn bản|2": 1, "Chỉnh sửa văn bản|3": 1,
    "Đa phương tiện và luyện gõ phím|1": 3, "Đa phương tiện và luyện gõ phím|3": 3, "Chương trình máy tính|1": 8, "Lập trình trực quan|1": 2,
    "Lập trình trực quan|2": 1, "Lập trình trực quan|3": 1, "Chương trình diễn tả ý tưởng|2": 3, "Chương trình diễn tả ý tưởng|3": 3 },
  congnghe: { "Bộ lắp ghép mô hình kĩ thuật|1": 3, "Bộ lắp ghép mô hình kĩ thuật|2": 3, "Lắp ghép mô hình bập bênh|2": 3, "Lắp ghép mô hình bập bênh|3": 3,
    "Lắp ghép mô hình rô-bốt|1": 3, "Lắp ghép mô hình rô-bốt|3": 3, "Đồ chơi dân gian|1": 3, "Đồ chơi dân gian|2": 3, "Làm đèn lồng|1": 3,
    "Làm đèn lồng|3": 3, "Làm chuồn chuồn thăng bằng|1": 3, "Làm chuồn chuồn thăng bằng|2": 3 }
};
MON.forEach((S) => {
  const M = S.p.pool.matrix, cells = Object.values(M);
  assert.ok(cells.every(Array.isArray), S.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), S.muc, `${S.pool}: ma trận ${S.muc.join(" – ")}`);
  assert.ok(Object.keys(M).every((t) => !/^(Tin học|Công nghệ) · /.test(t)), S.pool + ": chủ đề không còn tiền tố “Tin học · ”, “Công nghệ · ” (Phiên 9ad)");
  if (S === C) assert.ok(Object.keys(M).every((t) => sum(M[t]) === 2), "mỗi bài Công nghệ 2 câu");
  [S.d1.questions, S.d2.questions].forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${S.m} Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${S.m} Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
  });
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
    const o = S.kho.filter((q) => q.topic === t && q.lv === l && q.src !== S.pool);
    assert.deepEqual(o.map((q) => q.src).sort(), v[l - 1] ? [S.de1, S.de2] : [], `${S.m} ô (${t}, mức ${l}): một câu ở mỗi đề cố định`);
  }));
  { const d = {}; S.mine.forEach((q) => { const k = q.topic + "|" + q.lv; d[k] = (d[k] || 0) + 1; }); assert.deepEqual(d, THEM[S.m], S.pool + ": câu riêng đúng chủ đề, mức ghi ở THEM"); }
  S.mine.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${S.m}: câu riêng ở ô (${q.topic}, mức ${q.lv}) không có trong ma trận`));
  // chủ đề nào của ma trận cũng có từ 10 câu chấm tự động trong các đề có sẵn cùng file (đề “Ôn chủ đề”; câu trùng tính một lần)
  Object.keys(M).forEach((t) => {
    const keys = new Set(BANKS.filter((b) => b.file === S.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q)));
    assert.ok(keys.size >= 10, `chủ đề “${t}” (${S.file}) chỉ có ${keys.size} câu chấm tự động, cần từ 10 câu`);
  });
});
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 3 && !kho.some((q) => q.type === "essay"), "ít nhất 3 câu đúng/sai 4 ý, không có câu tự luận");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
["match", "order", "fill", "num", "tf", "tf4"].forEach((t) => assert.ok(kho.some((q) => q.type === t), "kho có câu dạng " + t));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2; ngưỡng như tests/lsdl-gdcd6-ck2.js)
kho.filter((q) => q.type === "mc").forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
// nối cột: mỗi ô bên phải chỉ một ô bên trái (không có ô phải trùng nhau); câu sắp xếp có ít nhất 4 ô
kho.filter((q) => q.type === "match").forEach((q) => assert.equal(new Set(q.r).size, q.r.length));
kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && new Set(q.o).size === q.o.length, "câu sắp xếp có ít nhất 4 ô khác nhau"));
// chữ của sách: Scratch “lá cờ xanh”, Word “bảng chọn File”, “dải lệnh”; không dùng tên nhân vật của sách Tin học 4 (An, Minh, Khoa)
kho.forEach((q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).forEach((s) => assert.ok(!/\b(An|Minh|Khoa)\b/u.test(s.replace(/[“”]/g, " ")) || /Minh hoạ/.test(s), "tên nhân vật của sách: " + s)));
MON.forEach((S) => {
  const M = S.p.pool.matrix, seen = new Set();
  for (let k = 0; k < 400; k++) {
    const d = Quiz.draw(S.p);
    assert.equal(d.notes.length, 0, S.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, S.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${S.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, S.kho.length, `${S.pool}: 400 lần rút thử phải gặp đủ ${S.kho.length} câu của kho`);
  // học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó; làm hết cả hai đề thì rút toàn câu riêng
  [[S.de1], [S.de2], [S.de1, S.de2]].forEach((lam) => {
    const hist = (q) => (lam.includes(q.src) ? { done: 1, wrong: 0 } : null);
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(S.p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, S.n);
      assert.ok(d.questions.every((q) => !lam.includes(q.src)), `đã làm hết ${lam.join(", ")} thì không rút lại câu của đề đó`);
    }
  });
});

/* ---------- đề bài không trùng câu nào khác trong hai file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => MON.some((S) => S.file === b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.filter((d) => /-ck2-/.test(d.at)).forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- dò lộ đáp án (Rút ra N5) giữa hai câu của cùng một kho rút được cùng lúc: khác ô (chủ đề, mức), hoặc cùng chủ đề (đề “Ôn
   chủ đề” rút chung mọi câu của chủ đề, kể cả hai câu cùng ô; Phiên BS4-tincn). Câu Tin học và câu Công nghệ không bao giờ cùng một đề
   (Phiên 9ad) nên không xét cặp khác kho. Số (từ hai chữ số) chỉ tìm ở vị trí kết quả của câu kia;
   cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có cả chuỗi (“A → B → C”). Lựa chọn đúng, đáp án điền có ở câu kia thì in ra
   với DO_LO=1, danh sách đã xem ở DA_XEM. ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,]| \d)/gu)].map((m) => val(m[1]));
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
const doLo = (qs, tenCau) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = q.type === "num" && q.ans >= 10 ? [q.ans] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const xep = q.type === "order" ? [q.o.join(" → ").toLowerCase()] : [];
    qs.forEach((p2, j) => {
      if (j === i) return;
      const C = chu(p2), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p2)} → ${tenCau(q)}: `;
      so.filter((x) => C.flatMap(soKQ).some((y) => close(x, y)) || C.some((s) => coCum(s, vn(x)))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      xep.filter((s) => T.some((t) => t.includes(s))).forEach((s) => lo.push(at + s));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const ten = new Map();
MON.forEach((S) => [S.de1, S.de2, S.pool].forEach((id) => S.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("4-ck2-", ":") + "#" + (i + 1)))));
const r = MON.map((S) => doLo(S.kho, (q) => ten.get(q))).reduce((a, b) => ({ lo: a.lo.concat(b.lo), chuLo: a.chuLo.concat(b.chuLo) }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + r.chuLo.join("\n"));
// đã xem: không còn dòng nào. Trước Phiên RS4-2 có tin:ngau-nhien#2 → tin:de1#2 (Backspace) và hai chỗ lộ cũ giữa tin:de1#12, tin:de2#12
// (cặp nối “bật lại nếu chạm cạnh – Quay ngược lại khi chạm cạnh sân khấu”), nay đã sửa cả hai câu.
const DA_XEM = [];
assert.deepEqual(r.chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// 12 ở lời giải congnghe:ngau-nhien#3 là số chi tiết hình thanh, không phải số vòng hãm của congnghe:de2#6
const LO_DA_XEM = ["congnghe:ngau-nhien#3 → congnghe:de2#6: 12"];
assert.deepEqual(r.lo, LO_DA_XEM, "lộ đáp án:\n" + r.lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “là 110”, cả hai vế một cặp nối, cả chuỗi của câu sắp xếp, lựa chọn đúng
const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
const thu = (qs) => { const k = doLo(qs, (q) => q.q.slice(0, 12)); return k.lo.concat(k.chuLo).map((s) => s.replace(/^.*: /, "")); };
const khac = tim("Tò he là đồ chơi dân gian");
assert.deepEqual(thu([tim("Nét vẽ mèo để lại"), gia(khac, "Ví dụ: nét vẽ dài là 110 bước.")]), ["110"]);
assert.deepEqual(thu([tim("Nối mỗi chi tiết của bộ lắp ghép"), gia(khac, "Đai truyền thuộc nhóm chi tiết chuyển động.")]), ["Đai truyền → Nhóm chi tiết chuyển động"]);
{ const q = tim("Sắp xếp các việc Thảo làm"), c = q.o.join(" → "); assert.deepEqual(thu([q, gia(khac, "Các bước: " + c + ".")]), [c.toLowerCase()]); }
assert.deepEqual(thu([tim("nhìn màu của một lệnh"), gia(khac, "Màu cho biết lệnh đó thuộc nhóm lệnh nào.")]), ["Lệnh đó thuộc nhóm lệnh nào"]);

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = ["lop-4/tin-hoc-4", "lop-4/cong-nghe-4", "lop-5/tin-hoc-5", "lop-5/cong-nghe-5"].map((c) => path.join(BOOK, c, "chu.txt")).filter((f) => fs.existsSync(f));
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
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
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
if (SACH.length) {
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · trang in \d+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => chu(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.map((f) => path.basename(path.dirname(f))).join(", ") + " (OnUp-Book).");
} else console.log("Không có ../OnUp-Book/lop-4/tin-hoc-4/chu.txt: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu của kho khác ---------- */
{
  const khac = BANKS.filter((b) => !/^(tin|congnghe)4-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: " " + chu(q).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
/* ---------- luật chung của tests/luat-kho.js và hai luật của kho (Phiên RS4-2, rà soát đợt 2) ----------
   Mỗi chủ đề có đúng 10 câu nên lượt “Ôn chủ đề” luôn hiện đủ cả nhóm, lời giải hiện ngay sau mỗi câu. daXem: chỉ chung cách nói, câu kia không nói đáp án.
   Hai luật thêm ở đây (nguồn gốc là các câu đã phải viết lại ở phiên này):
   - tự lộ: cụm hai âm tiết của đáp án đúng có ở đề bài mà không lựa chọn sai nào có (“bài kể chuyện dài, nhiều đoạn” – “hợp với bài dài, nhiều chi tiết”);
   - chữ khen chê: chỉ đáp án đúng có “đúng cách”, “an toàn”, “cẩn thận”…, hay từ hai lựa chọn sai có “thật nhanh”, “thật mạnh”, “cho vui”… mà đáp án đúng thì không. */
{
  const L = require("./luat-kho.js"), LUAT = {
    tin: {
      daXem: ["de1#12 → nn#32: lệnh di chuyển", "nn#34 → nn#32: lệnh di chuyển", "de2#2 → de2#6: dùng để gõ", "de2#8 → nn#17: nháy chuột vào", "de2#9 → de2#1: vào biểu tượng",
        "de2#9 → nn#26: các nhóm lệnh", "nn#25 → nn#26: các nhóm lệnh", "nn#27 → de1#9: nhóm lệnh nào"],
      tuLo: ["nn#1"] // đề nêu cả ba chữ có thể nhầm (mở đầu, kết thúc, tên thư mục), không riêng đáp án
    },
    congnghe: {
      daXem: ["nn#19 → de2#7: đèn ông sao", "nn#22 → de2#7: con cù quay", "nn#34 → de1#12: đất nặn vào"],
      tuLo: ["nn#6", "nn#11"] // nn#6: đề kể cả ba loại chi tiết; nn#11: “hướng dẫn” là chữ chung, phải nghĩ ra vì sao còn thừa vít
    }
  };
  const tuLo = (q, K) => { const doi = (w) => w.slice(1).map((x, i) => w[i] + " " + x), chua = (s) => " " + L.tuCua(s).join(" ") + " ", Q = chua(q.q), sai = q.o.slice(1).map(chua);
    return doi(L.tuCua(q.o[0])).filter((c) => Q.includes(" " + c + " ") && !sai.some((s) => s.includes(" " + c + " "))).map((c) => `${K.ten(q)}: “${c}”`); };
  const KHEN = /đúng cách|an toàn|cẩn thận|gọn gàng|phù hợp|hợp lí/iu, CHE = /thật (?:mạnh|nhanh|nhiều)|cho vui|cho tiện|bừa/iu;
  const khenChe = (q) => (KHEN.test(q.o[0]) && !q.o.slice(1).some((o) => KHEN.test(o))) || (!CHE.test(q.o[0]) && q.o.slice(1).filter((o) => CHE.test(o)).length >= 2);
  MON.forEach((S) => {
    const K = L.moKho(BANKS, S.m + "4-ck2"), mc = K.cau.filter((q) => q.type === "mc");
    L.soatKho(K, { tong: S.muc, daXem: LUAT[S.m].daXem });
    assert.deepEqual(L.loHinhThuc(K), [], S.m + ": dấu phẩy, chữ hoa chỉ có ở đáp án đúng");
    assert.deepEqual(L.loiViTri(K), [], S.m + ": lời giải trỏ vị trí của lựa chọn");
    assert.deepEqual(mc.filter((q) => tuLo(q, K).length).map(K.ten).sort(), LUAT[S.m].tuLo.slice().sort(), `${S.m}: đáp án đúng nhắc lại chữ của đề bài:\n${mc.flatMap((q) => tuLo(q, K)).join("\n")}`);
    assert.deepEqual(mc.filter(khenChe).map(K.ten), [], S.m + ": chữ khen chê làm lộ đáp án");
    // số ý đúng của các câu bốn ý không phải câu nào cũng như nhau
    assert.ok(new Set(K.cau.filter((q) => q.type === "tf4").map((q) => q.a.filter(Boolean).length)).size > 1, S.m + ": câu bốn ý nào cũng có cùng số ý đúng");
  });
  // thử: câu viết trước Phiên RS4-2 phải bị hai luật này báo
  const gia1 = { type: "mc", q: "Bạn cần viết một bài kể chuyện dài, nhiều đoạn để in ra nộp cho cô. Vì sao nên dùng phần mềm soạn thảo?", o: ["Hợp với bài dài, nhiều chi tiết", "Không cần lưu bài lại", "Gõ được chữ có dấu", "Chỉ dùng để xem video"] };
  assert.equal(tuLo(gia1, { ten: () => "thử" }).length, 1, "luật tự lộ");
  assert.ok(khenChe({ o: ["Thay nến bằng đèn pin nhỏ", "Thắp thêm thật nhiều nến", "Cầm đèn chạy thật nhanh", "Đung đưa đèn cho vui"] }) && khenChe({ o: ["Dùng tua-vít đúng cách", "Ngậm vít trong miệng", "Ném cờ-lê cho bạn", "Chọc thêm lỗ mới"] }), "luật chữ khen chê");
}
MON.forEach((S) => console.log(`${S.mon}: kho ${S.kho.length} câu (${S.mine.length} câu riêng Phiên BS4-tincn), ma trận ${S.muc.join(" – ")} trên ${Object.keys(S.p.pool.matrix).length} chủ đề.`));
console.log(n, "câu đã tính lại hoặc đọc lại hình.");
console.log("MATH OK");
