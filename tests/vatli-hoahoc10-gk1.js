// Kiểm tra ngân hàng Vật lí 10 và Hoá học 10 giữa kì I của Phiên N10-gk1-vatli-hoahoc (data/banks/10-vatli.js, data/banks/10-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc10-ck1.js; số đề,
// số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng nguồn ghi ở id); số liệu đọc từ chữ của
// đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 1–12, trừ hai bài thực hành đo 6, 11): sai số tuyệt đối, sai số tỉ đối của hiệu, thương, cách ghi kết quả đo; mốc thời gian,
// độ dịch chuyển, quãng đường, tốc độ, vận tốc trung bình, tổng hợp vận tốc; chuyển động biến đổi đều, rơi tự do, ném ngang, ném xiên. Đọc
// lại hình: đồ thị trên lưới (một hay hai đường; độ dốc, diện tích), bốn đồ thị v–t nhỏ, đường đi của vật ném ngang, sơ đồ khu phố trên lưới
// ô vuông, vị trí của bốn vật sau những khoảng thời gian bằng nhau.
// Hoá học (Mở đầu, Bài 1–8 trừ bài ôn tập 4): cấu hình electron, electron độc thân, vị trí (ô, chu kì, nhóm), số electron hoá trị suy ra từ
// số hiệu nguyên tử; số hạt, đồng vị, nguyên tử khối trung bình, phần trăm khối lượng; oxide, hydroxide ứng với hoá trị cao nhất; bán kính
// nguyên tử, độ âm điện đối chiếu với bảng của sách. Đọc lại hình: mô hình nguyên tử, ô nguyên tố, vòng tròn vẽ theo tỉ lệ bán kính, hai loại
// orbital. Mọi cấu hình electron, kí hiệu nguyên tử, số Z ghi cạnh tên nguyên tố đều soát lại.
// Rồi: mọi phép tính bằng số viết trong lời giải, thang chấm tính lại; chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công
// thức viết bằng chữ số dưới dòng; tên chất, dấu thanh như sách), lời dặn (phạm vi, trường kiểm tra khác), sáu mã gắn vào gk1-l10 và phạm vi
// Vật lí, Hoá học của kì thi, mức độ và ma trận 10 – 8 – 7, chủ đề đúng chữ ba chủ đề đầu của kho cuối kì I (đề “Ôn chủ đề” rút chung câu hai
// kho), mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý
// không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, mỗi đề một câu tự luận ở hai ô Vận dụng khác nhau), đáp án đúng không dài hơn hẳn lựa chọn
// sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy
// nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng. So với
// kho cuối kì I cùng môn: câu cùng chủ đề không trùng đáp án, đề bài không có chuỗi 6 từ nào trùng. Đề bài không gần trùng câu của các kho
// cùng nội dung ở lớp 6–12 (cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và với lời dặn (đã xem ghi ở DA_XEM),
// giữa câu cùng chủ đề của kho này và kho cuối kì I (đã xem ghi ở DA_XEM_CHU_DE). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR
// của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc10-gk1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề và các bài của chủ đề; mỗi phần của chủ đề (ngăn bằng “. ”) là một phần tên bài hay tên chương trong mục lục, chỗ rút gọn ghi
   ở RUT_GON; KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng; NHAC: các ý lời dặn của hai đề cố định phải có. */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-10", ki: "vl", PHAM_VI: "Vật lí: Bài 1–12 (trường chỉ kiểm tra đến Bài 9 thì xem đề cương của trường).",
    BAI: [["Làm quen với Vật lí. Quy tắc an toàn. Tính sai số trong phép đo", [1, 2, 3]], ["Độ dịch chuyển và quãng đường đi được. Tốc độ và vận tốc", [4, 5, 7]],
      ["Chuyển động biến đổi. Sự rơi tự do. Chuyển động ném", [8, 9, 10, 12]]],
    RUT_GON: {}, KHONG: { 6: /^Thực hành/, 11: /^Thực hành/ },
    NHAC: ["Vật lí 10, Bài 1–12 (trừ bài thực hành đo)", "Trường chỉ kiểm tra đến Bài 9 thì bỏ qua các câu rơi tự do, chuyển động ném (Bài 10, 12)", "trường kiểm tra khác thì xem đề cương."] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-10", ki: "hh", PHAM_VI: "Hoá học: Bài 1–8.",
    BAI: [["Cấu tạo nguyên tử", [1, 2, 3]], ["Cấu tạo của bảng tuần hoàn các nguyên tố hoá học", [5]], ["Xu hướng biến đổi tính chất. Định luật tuần hoàn", [6, 7, 8]]],
    RUT_GON: { "Xu hướng biến đổi tính chất": /^Xu hướng biến đổi .*một số tính chất / }, KHONG: { 4: /^Ôn tập/ },
    NHAC: ["Hoá học 10, Mở đầu và Bài 1–8 (trừ bài ôn tập)", "Trường chỉ kiểm tra đến Bài 5 thì bỏ qua các câu thuộc chủ đề “Xu hướng biến đổi tính chất. Định luật tuần hoàn” (Bài 6–8)", "trường kiểm tra cả Bài 10 (quy tắc octet) thì ôn thêm đề cuối kì I."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
  m.CHU_DE = m.BAI.map((b) => b[0]);
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi gk1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l10 ghi “" + m.PHAM_VI + "”");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, dấu trừ “−”. */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−+-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−+-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +m[0].replace(/ /g, "").replace("−", "-").replace("+", "").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };
const coDapSo = (q, ...cum) => { const d = dapSo(q); cum.forEach((c) => assert.ok(d.includes(c), "đáp số cần có “" + c + "”")); };
const G = (q) => { const [g] = so(q.q, "g = # m/s²"); assert.ok(g === 10 || g === 9.8, "g ghi rõ trong đề"); return g; };
const rad = (d) => (d * Math.PI) / 180;
const coY = (q, i, mau) => assert.ok(mau.test(q.o[i]), "ý " + "abcd"[i] + " viết khác mẫu: " + q.o[i]);

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const same = (p, q, e = 0.06) => dist(p, q) < e;
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/vatli-hoahoc12-gk2.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const nhanSo = (svg) => texts(svg).filter((t) => /^\(\d\)$/.test(t.t));

/* Đồ thị trên lưới (như tests/vatli-hoahoc10-ck1.js, thêm đồ thị có hai đường): hai trục ink nét 1,5 cắt nhau ở gốc O, có mũi tên; đường
   lưới màu line cách đều, mỗi vạch một số, số tỉ lệ với khoảng cách tới gốc; tên trục “t (s)”, “t (h)”, “d (m)”, “d (km)”, “v (m/s)”; đường
   biểu diễn là polyline nét 2,5 nằm trong lưới, hoành độ tăng dần; có hai đường thì mỗi đường một tên (chữ đậm) đứng gần nó hơn đường kia.
   Trả về tên hai trục và các điểm của từng đường (theo giá trị): duong[tên], một đường không tên là duong[""]. */
const cachDoan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return dist(p, [a[0] + t * d[0], a[1] + t * d[1]]); };
const cachDuong = (p, d) => Math.min(...d.slice(1).map((b, i) => cachDoan(p, d[i], b)));
const docLuoi = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), sx = (v) => v.map(Number).sort((a, b) => a - b);
  const doc = sx(L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => l.x1)), ngang = sx(L.filter((l) => l.stroke === "line" && l.y1 === l.y2).map((l) => l.y1));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5"), tx = truc.filter((l) => l.y1 === l.y2), ty = truc.filter((l) => l.x1 === l.x2);
  assert.ok(tx.length === 1 && ty.length === 1 && truc.length === 2, at + ": một trục ngang, một trục đứng");
  const O = [+ty[0].x1, +tx[0].y1], X2 = +tx[0].x2, Y2 = +ty[0].y2;
  assert.ok(+tx[0].x1 === O[0] && X2 > O[0] && +ty[0].y1 >= O[1] && Y2 < O[1], at + ": trục ngang đi từ gốc O sang phải, trục đứng đi lên");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.some((p) => p[1] === O[1] && p[0] > X2) && dau.some((p) => p[0] === O[0] && p[1] < Y2), at + ": đầu hai trục có mũi tên");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 26), at + ": chữ O ở gốc");
  const bx = doc[0] - O[0], tren = ngang.filter((y) => y < O[1]).reverse(), by = O[1] - tren[0];
  assert.ok(ngang.every((y) => y < O[1]), at + ": đồ thị không có phần âm");
  doc.forEach((x, i) => assert.ok(Math.abs(x - O[0] - (i + 1) * bx) < 0.06, at + ": lưới đều theo chiều ngang"));
  tren.forEach((y, j) => assert.ok(Math.abs(O[1] - y - (j + 1) * by) < 0.06, at + ": lưới đều theo chiều đứng"));
  const top = tren[tren.length - 1], phai = doc[doc.length - 1];
  L.filter((l) => l.stroke === "line").forEach((l) => assert.ok(l.x1 === l.x2 ? +l.y1 === top && +l.y2 === O[1] : +l.x1 === O[0] && +l.x2 === phai, at + ": vạch lưới đi hết phần đồ thị"));
  const SO = /^\d+(?:,\d+)?$/, soX = T.filter((t) => SO.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => SO.test(t.t) && t.anchor === "end");
  assert.ok(soX.length === doc.length && soY.length === ngang.length && soX.length + soY.length === T.filter((t) => SO.test(t.t)).length, at + ": mỗi vạch lưới có một số");
  soX.forEach((t) => assert.ok(doc.some((x) => Math.abs(x - t.at[0]) < 0.06) && t.at[1] > O[1] + 10, at + ": số " + t.t + " ở trục ngang dưới một vạch dọc"));
  soY.forEach((t) => assert.ok(ngang.some((y) => Math.abs(y - (t.at[1] - 5)) < 0.06) && t.at[0] < O[0], at + ": số " + t.t + " ở trục đứng trái một vạch ngang"));
  const kx = val(soX[0].t) / (soX[0].at[0] - O[0]), ky = val(soY[0].t) / (O[1] - (soY[0].at[1] - 5));
  soX.forEach((t) => assert.ok(gan(val(t.t), kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(val(t.t), ky * (O[1] - (t.at[1] - 5)), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const tenTruc = T.filter((t) => /^(?:t \((?:s|h)\)|d \((?:m|km)\)|v \(m\/s\))$/u.test(t.t)); assert.equal(tenTruc.length, 2, at + ": tên hai trục");
  const tenX = tenTruc.filter((t) => dist(t.at, [X2, O[1]]) < 30), tenY = tenTruc.filter((t) => dist(t.at, [O[0], Y2]) < 30);
  assert.ok(tenX.length === 1 && tenY.length === 1 && tenX[0] !== tenY[0], at + ": tên trục ở đầu mỗi trục");
  const D = tags(svg, "polyline").map((p) => { assert.equal(p["stroke-width"], "2.5", at + ": đường biểu diễn nét 2,5"); return { d: pts(p.points), net: p["stroke-dasharray"] ? "đứt" : "liền" }; }), duong = {}, ten_ = T.filter((t) => t.b);
  assert.ok(D.length === 1 ? !ten_.length : D.length === 2 && ten_.length === 2 && D[0].net !== D[1].net, at + ": một đường không tên, hay hai đường khác nét có tên");
  D.forEach(({ d }) => {
    d.forEach((q, i) => assert.ok(q[0] >= O[0] - 0.06 && q[0] <= phai + 0.06 && q[1] >= top - 0.06 && q[1] <= O[1] + 0.06 && (!i || q[0] > d[i - 1][0]), at + ": đường biểu diễn nằm trong lưới, đi theo trục ngang"));
    const khac = D.find((x) => x.d !== d), giua = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
    const n = khac ? ten_.filter((t) => cachDuong(giua(t), d) < cachDuong(giua(t), khac.d) - 8) : [{ t: "" }]; assert.equal(n.length, 1, at + ": mỗi đường một tên đứng gần nó");
    duong[n[0].t] = d.map((p) => [(p[0] - O[0]) * kx, (O[1] - p[1]) * ky]);
  });
  assert.equal(Object.keys(duong).length, D.length, at + ": tên hai đường khác nhau");
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, duong };
};
// giá trị của đường gấp khúc tại hoành độ t; độ dốc trên đoạn [a, b] (đoạn đó phải thẳng); diện tích dưới đường; quãng đường = tổng |Δd|
const tai = (net, t) => { for (let i = 1; i < net.length; i++) { const [a, b] = [net[i - 1], net[i]]; if (t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return assert.fail("không có giá trị tại " + t); };
const doDoc = (net, a, b) => { const k = (tai(net, b) - tai(net, a)) / (b - a); [0.25, 0.5, 0.75].forEach((f) => assert.ok(Math.abs(tai(net, a + f * (b - a)) - tai(net, a) - k * f * (b - a)) < 1e-6, "đồ thị thẳng từ " + a + " đến " + b)); return k; };
const catDoan = (net, a, b) => [[a, tai(net, a)], ...net.filter((p) => p[0] > a + 1e-9 && p[0] < b - 1e-9), [b, tai(net, b)]];
const dienTich = (net, a, b) => { const c = catDoan(net, a, b); return sum(c.slice(1).map((q, i) => ((q[1] + c[i][1]) / 2) * (q[0] - c[i][0]))); };
const quangDuong = (net, a, b) => { const c = catDoan(net, a, b); return sum(c.slice(1).map((q, i) => Math.abs(q[1] - c[i][1]))); };

/* Bốn đồ thị nhỏ: mỗi đồ thị hai trục ink nét 1,5 (tên “v”, “t”, gốc “O”), nhãn “(k)” dưới trục ngang, một đường biểu diễn acc. Trả về với mỗi
   nhãn: “đều” (nằm ngang), “nhanh dần đều”, “chậm dần đều” (đoạn thẳng đi lên, đi xuống), “không đều” (đường cong). */
const docBonDoThi = (svg, at) => {
  const T = texts(svg), truc = tags(svg, "line").filter((l) => l.stroke === "ink"), ngang = truc.filter((l) => l.y1 === l.y2), dung = truc.filter((l) => l.x1 === l.x2), PL = tags(svg, "polyline").map((p) => pts(p.points)), ra = {};
  assert.ok(ngang.length === 4 && dung.length === 4 && PL.length === 4, at + ": bốn đồ thị");
  ngang.forEach((l) => { const O = [+l.x1, +l.y1], X2 = +l.x2; assert.equal(dung.filter((d) => +d.x1 === O[0] && +d.y1 === O[1] && +d.y2 < O[1]).length, 1, at + ": trục đứng đi lên từ gốc");
    const trong = (t) => t.at[0] > O[0] - 24 && t.at[0] < X2 + 8 && t.at[1] > O[1] - 96 && t.at[1] < O[1] + 30, t_ = T.filter(trong), n = t_.filter((t) => /^\(\d\)$/.test(t.t)); assert.ok(n.length === 1 && ["O", "v", "t"].every((c) => t_.filter((t) => t.t === c).length === 1), at + ": mỗi đồ thị có nhãn, tên trục");
    const d = PL.filter((p) => p[0][0] === O[0] && p.every((q) => q[1] <= O[1] && q[1] > O[1] - 88)); assert.equal(d.length, 1, at + ": mỗi đồ thị một đường"); const p = d[0], k = p.slice(1).map((q, i) => (p[i][1] - q[1]) / (q[0] - p[i][0]));
    ra[n[0].t] = k.some((x) => Math.abs(x - k[0]) > 0.02) ? "không đều" : Math.abs(k[0]) < 1e-9 ? "đều" : k[0] > 0 ? "nhanh dần đều" : "chậm dần đều"; });
  assert.equal(Object.keys(ra).length, 4, at + ": bốn nhãn khác nhau"); chuHinh(svg, at);
  return ra;
};
/* Đường đi của vật ném ngang: trục đứng “độ cao (m)” đi lên, trục ngang “x (m)” sang phải, gốc O ở mặt đất ngay dưới chỗ ném; lưới màu line,
   số tỉ lệ với khoảng cách tới gốc, cùng một tỉ lệ cho hai trục; chấm acc ở chỗ ném; đường cong đúng dạng y = H(1 − x²/L²). Trả về độ cao H,
   tầm xa L (m), đều nằm ở vạch có ghi số. */
const docNem = (svg, at) => {
  const T = texts(svg), truc = tags(svg, "line").filter((l) => l.stroke === "ink"), tx = truc.find((l) => l.y1 === l.y2), ty = truc.find((l) => l.x1 === l.x2); assert.ok(truc.length === 2 && tx && ty, at + ": một trục ngang, một trục đứng");
  const O = [+ty.x1, +tx.y1]; assert.ok(+tx.x1 === O[0] && +tx.x2 > O[0] && +ty.y1 === O[1] && +ty.y2 < O[1], at + ": trục ngang sang phải, trục đứng đi lên từ gốc");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 26) && T.some((t) => t.t === "x (m)" && Math.abs(t.at[0] - +tx.x2) < 30) && T.some((t) => t.t === "độ cao (m)" && Math.abs(t.at[1] - +ty.y2) < 30), at + ": tên gốc, tên hai trục");
  const soX = T.filter((t) => /^\d+$/.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => /^\d+$/.test(t.t) && t.anchor === "end"), k = (soX[0].at[0] - O[0]) / val(soX[0].t);
  soX.forEach((t) => assert.ok(Math.abs(t.at[0] - O[0] - k * val(t.t)) < 0.02, at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc")); soY.forEach((t) => assert.ok(Math.abs(O[1] - (t.at[1] - 5) - k * val(t.t)) < 0.02, at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const p = pts(tags(svg, "polyline")[0].points).map(([x, y]) => [(x - O[0]) / k, (O[1] - y) / k]), H = Math.round(p[0][1]), L = Math.round(p[p.length - 1][0]), C = tags(svg, "circle");
  assert.ok(Math.abs(p[0][0]) < 0.01 && Math.abs(p[0][1] - H) < 0.01 && Math.abs(p[p.length - 1][0] - L) < 0.01 && Math.abs(p[p.length - 1][1]) < 0.01 && p.every(([x, y]) => Math.abs(y - H * (1 - (x * x) / (L * L))) < 0.01), at + ": đường đi là nhánh parabol từ chỗ ném tới mặt đất");
  assert.ok(C.length === 1 && C[0].fill === "acc" && same([+C[0].cx, +C[0].cy], [O[0], O[1] - H * k]) && soY.some((t) => val(t.t) === H) && soX.some((t) => val(t.t) === L), at + ": độ cao, tầm xa đọc được ở vạch có số"); chuHinh(svg, at);
  return { H, L };
};
/* Sơ đồ khu phố: lưới ô vuông màu line; đường đi là polyline acc nét 4 theo các cạnh ô, đầu và cuối là chấm acc có chữ A, B; đoạn ink dài đúng
   một cạnh ô kèm độ dài thật. Trả về các nút của đường đi [cột, hàng tính từ dưới lên], độ dài thật của cạnh ô (m). */
const docKhuPho = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line"), luoi = L.filter((l) => l.stroke === "line"), x = [...new Set(luoi.filter((l) => l.x1 === l.x2).map((l) => +l.x1))].sort((a, b) => a - b), y = [...new Set(luoi.filter((l) => l.y1 === l.y2).map((l) => +l.y1))].sort((a, b) => b - a), o = x[1] - x[0];
  assert.ok(x.every((v, i) => gan(v, x[0] + i * o)) && y.every((v, i) => gan(v, y[0] - i * o)), at + ": lưới ô vuông đều");
  const P = tags(svg, "polyline"); assert.ok(P.length === 1 && P[0].stroke === "acc", at + ": một đường đi"); const d = pts(P[0].points).map(([u, v]) => { assert.ok(x.includes(u) && y.includes(v), at + ": đường đi rẽ ở nút lưới"); return [x.indexOf(u), y.indexOf(v)]; });
  d.slice(1).forEach((p, i) => assert.ok((p[0] === d[i][0]) !== (p[1] === d[i][1]), at + ": đường đi theo các cạnh ô"));
  const C = tags(svg, "circle").map((c) => [+c.cx, +c.cy]), px = (p) => [x[p[0]], y[p[1]]]; assert.ok(C.length === 2 && [["A", d[0]], ["B", d[d.length - 1]]].every(([c, p]) => C.some((q) => same(q, px(p))) && T.some((t) => t.t === c && dist(t.at, px(p)) < 22)), at + ": hai đầu đường đi có chấm và chữ A, B");
  const tl = L.filter((l) => l.stroke === "ink" && l.y1 === l.y2), n = T.filter((t) => / m$/.test(t.t)); assert.ok(tl.length === 1 && +tl[0].x2 - +tl[0].x1 === o && n.length === 1 && Math.abs(n[0].at[1] - 5 - +tl[0].y1) < 1, at + ": đoạn tỉ lệ dài một cạnh ô"); chuHinh(svg, at);
  return { d, o: val(n[0].t.replace(" m", "")) };
};
/* Vị trí của các vật đi xuống sau những khoảng thời gian bằng nhau: mỗi vật một cột chấm acc bán kính 4, nhãn “(k)” dưới cột, bên trái có mũi
   tên chỉ xuống. Trả về với mỗi nhãn các khoảng cách liên tiếp (px), từ trên xuống. */
const docHoatNghiem = (svg, at) => {
  const C = tags(svg, "circle").map((c) => { assert.ok(c.fill === "acc" && c.r === "4"); return [+c.cx, +c.cy]; }), ra = {}, mui = tags(svg, "polygon").map((p) => pts(p.points)); assert.ok(mui.length === 1 && mui[0][0][1] > mui[0][1][1], at + ": mũi tên chỉ xuống");
  nhanSo(svg).forEach((n) => { const c = C.filter((p) => p[0] === n.at[0]).map((p) => p[1]).sort((a, b) => a - b); assert.ok(c.length === 5 && n.at[1] > c[4], at + ": mỗi vật năm vị trí, nhãn ở dưới"); ra[n.t] = c.slice(1).map((v, i) => Math.round((v - c[i]) * 100) / 100); });
  assert.equal(Object.keys(ra).length * 5, C.length, at + ": chấm nào cũng thuộc một vật"); chuHinh(svg, at);
  return ra;
};
/* Mô hình nguyên tử: hạt nhân là vòng tròn surface viền ink ghi số proton “… p”, số neutron “… n”; các lớp electron là đường tròn đồng tâm, chấm
   acc nằm trên đường tròn. Trả về số proton, số neutron, số electron từng lớp từ trong ra ngoài. */
const docMoHinh = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], r: +c.r, fill: c.fill })), N = C.filter((c) => c.fill === "surface"), lop = C.filter((c) => c.fill === "none").sort((a, b) => a.r - b.r), E = C.filter((c) => c.fill === "acc"), T = texts(svg);
  assert.ok(N.length === 1 && lop.every((l) => same(l.p, N[0].p) && l.r > N[0].r), at + ": các lớp electron đồng tâm với hạt nhân");
  const so_ = (d) => { const t = T.filter((u) => new RegExp("^\\d+ " + d + "$").test(u.t) && dist(u.at, N[0].p) < N[0].r); assert.equal(t.length, 1, at + ": hạt nhân ghi số " + d); return parseInt(t[0].t, 10); };
  const dem = lop.map((l) => E.filter((e) => Math.abs(dist(e.p, l.p) - l.r) < 0.02).length); assert.equal(sum(dem), E.length, at + ": electron nào cũng nằm trên một lớp"); chuHinh(svg, at);
  return { p: so_("p"), n: so_("n"), lop: dem };
};
// ô nguyên tố: góc trên bên trái số hiệu nguyên tử, góc trên bên phải nguyên tử khối trung bình, giữa ô kí hiệu (chữ lớn nhất), dưới là tên
const docO = (svg, at) => {
  const T = texts(svg), kh = T.filter((t) => t.fs === Math.max(...T.map((u) => u.fs))), o = tags(svg, "rect"); assert.ok(T.length === 4 && kh.length === 1 && o.length === 1, at + ": ô có bốn mục"); const con = T.filter((t) => t !== kh[0]), trai = con.find((t) => t.anchor === "start"), phai = con.find((t) => t.anchor === "end"), duoi = con.find((t) => t.anchor === "middle");
  assert.ok(trai && phai && duoi && trai.at[1] === phai.at[1] && trai.at[1] < kh[0].at[1] && duoi.at[1] > kh[0].at[1], at + ": vị trí các mục trong ô"); chuHinh(svg, at);
  return { z: val(trai.t), ntk: val(phai.t), kh: kh[0].t, ten: duoi.t };
};
// các nguyên tử vẽ theo cùng tỉ lệ: vòng tròn viền ink, tâm là chấm ink, nhãn “(k)” ở dưới, các vòng tròn không chạm nhau; trả về bán kính (px)
const docVongTron = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], r: +c.r })), to = C.filter((c) => c.r > 5), ra = {}; assert.equal(C.length, 2 * to.length, at + ": mỗi vòng tròn có tâm");
  to.forEach((c, i) => { assert.ok(C.some((d) => d.r <= 5 && same(d.p, c.p)) && to.slice(i + 1).every((d) => dist(c.p, d.p) > c.r + d.r), at + ": vòng tròn có tâm, không chạm nhau"); const n = nhanSo(svg).filter((t) => t.at[0] === c.p[0] && t.at[1] > c.p[1] + c.r); assert.equal(n.length, 1, at + ": mỗi vòng tròn một nhãn"); ra[n[0].t] = c.r; });
  chuHinh(svg, at); return ra;
};
// hai loại orbital quanh hạt nhân (chấm ink bán kính 3): hình cầu là orbital s, hai hình bầu dục chạm nhau ở hạt nhân (số 8 nổi) là orbital p
const docHaiOrbital = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], r: +c.r })), E = tags(svg, "ellipse").map((e) => ({ p: [+e.cx, +e.cy], a: +e.rx, b: +e.ry })), ra = {};
  C.filter((c) => c.r === 3).forEach((n) => { const s = C.filter((c) => c.r > 3 && same(c.p, n.p)), d = E.filter((e) => e.p[0] === n.p[0] && Math.abs(e.p[1] - n.p[1]) === e.b), t = nhanSo(svg).filter((u) => u.at[0] === n.p[0]); assert.ok(t.length === 1 && ((s.length === 1 && !d.length) || (!s.length && d.length === 2)), at + ": mỗi hạt nhân một orbital, một nhãn"); ra[t[0].t] = s.length ? "s" : "p"; });
  chuHinh(svg, at); return ra;
};

/* ---------- hoá học: nguyên tử, bảng tuần hoàn ---------- */
// "Fe₂(SO₄)₃" → { Fe: 2, S: 3, O: 12 }
const congThuc = (f) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = doc(); assert.equal(f[i], ")", "thiếu ) trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += SUB.indexOf(f[i++]);
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * (k ? +k : 1)));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
const NTK = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Se: 79, Br: 80, Ba: 137 };
const KL = (f) => sum(Object.entries(congThuc(f)).map(([e, c]) => { assert.ok(e in NTK, "thiếu nguyên tử khối của " + e); return NTK[e] * c; }));
const LA_MA = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const KI_HIEU = " H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba".split(" ");
const Z_CUA = (k) => { const z = KI_HIEU.indexOf(k); assert.ok(z > 0, "không có nguyên tố " + k); return z; };
const TEN_NT = { hydrogen: "H", helium: "He", lithium: "Li", beryllium: "Be", boron: "B", carbon: "C", nitrogen: "N", oxygen: "O", fluorine: "F", neon: "Ne", sodium: "Na", magnesium: "Mg", aluminium: "Al", silicon: "Si",
  phosphorus: "P", sulfur: "S", chlorine: "Cl", argon: "Ar", potassium: "K", calcium: "Ca", iron: "Fe", zinc: "Zn", gallium: "Ga",
  germanium: "Ge", selenium: "Se", bromine: "Br", krypton: "Kr", rubidium: "Rb", strontium: "Sr", silver: "Ag", iodine: "I", caesium: "Cs", barium: "Ba" };
const tenCua = (z) => Object.keys(TEN_NT).find((t) => TEN_NT[t] === KI_HIEU[z]);
// cấu hình electron của hạt có n electron: điền theo mức năng lượng (Cr, Cu chuyển một electron 4s sang 3d), viết theo thứ tự lớp
const PHAN_LOP = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s"], SUC = { s: 2, p: 6, d: 10 };
const cauHinh = (n) => { const r = {}; let c = n; PHAN_LOP.forEach((p) => { const k = Math.min(c, SUC[p[1]]); if (k > 0) r[p] = k; c -= k; }); assert.equal(c, 0, "chưa đủ phân lớp cho " + n + " electron"); if (n === 24 || n === 29) { r["4s"]--; r["3d"]++; } return r; };
const vietCH = (r) => Object.keys(r).sort((a, b) => a[0] - b[0] || "spd".indexOf(a[1]) - "spd".indexOf(b[1])).map((p) => p + [...String(r[p])].map((d) => SUP[+d]).join("")).join("");
const docThan = (z) => sum(Object.entries(cauHinh(z)).map(([p, k]) => { const o = SUC[p[1]] / 2; return k <= o ? k : 2 * o - k; }));
const lopNgoai = (z) => { const r = cauHinh(z), n = Math.max(...Object.keys(r).map((p) => +p[0])); return { n, e: sum(Object.keys(r).filter((p) => +p[0] === n).map((p) => r[p])) }; };
// vị trí: chu kì = số lớp electron; phân lớp điền cuối cùng là s, p thì nhóm A theo số electron lớp ngoài cùng (He ở nhóm VIIIA), là d thì
// nhóm B theo số electron ở phân lớp d sát ngoài cùng cộng phân lớp s ngoài cùng (8, 9, 10: VIIIB; 11, 12: IB, IIB)
const viTri = (z) => {
  const r = cauHinh(z), { n, e } = lopNgoai(z), cuoi = PHAN_LOP.filter((p) => r[p] || p === "3d" && (z === 24 || z === 29)).pop();
  if (cuoi[1] !== "d") return { o: z, ck: n, nhom: LA_MA[z === 2 ? 8 : e] + "A", khoi: z === 2 ? "s" : cuoi[1], ht: z === 2 ? 2 : e };
  const h = r[cuoi] + (r[n + "s"] || 0); return { o: z, ck: n, nhom: (h <= 7 ? LA_MA[h] : h <= 10 ? "VIII" : LA_MA[h - 10]) + "B", khoi: "d", ht: h };
};
const soNhom = (z) => LA_MA.indexOf(viTri(z).nhom.replace(/[AB]$/, ""));
const viTriChu = (z) => { const v = viTri(z); return `ô ${v.o}, chu kì ${v.ck}, nhóm ${v.nhom}`; };
const soTren = (s) => +[...s].map((c) => SUP.indexOf(c)).join("");
// Bảng 6.2 (độ âm điện), Hình 6.2 (bán kính nguyên tử, pm) của sách (đọc từ ảnh trang in 35, 37)
const DO_AM_DIEN = { H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1, Ga: 1.81, Ge: 2.01, As: 2.18, Se: 2.55, Br: 2.96, Rb: 0.82, Sr: 0.95, I: 2.66 };
const BAN_KINH = { Li: 152, Be: 112, B: 85, C: 77, N: 75, O: 73, F: 72, Na: 186, Mg: 160, Al: 143, Si: 118, P: 110, S: 103, Cl: 100, K: 227, Ca: 197, Ga: 135, Ge: 122, As: 120, Se: 119, Br: 114, Rb: 248, Sr: 215, I: 133 };
const chi = (k) => { assert.ok(k in DO_AM_DIEN, "thiếu độ âm điện của " + k); return DO_AM_DIEN[k]; }, bk = (k) => { assert.ok(k in BAN_KINH, "thiếu bán kính của " + k); return BAN_KINH[k]; };
// kim loại nhóm A của các chu kì 1–4: nhóm IA (trừ H), IIA, IIIA (trừ B), Ge xếp ở kim loại không xét; nguyên tố nhóm B đều là kim loại
const laKimLoai = (z) => { const v = viTri(z), k = KI_HIEU[z]; assert.ok(k !== "Ge", "không xét germanium"); return /B$/.test(v.nhom) || (["IA", "IIA", "IIIA"].includes(v.nhom) && !["H", "B"].includes(k)); };
const timO = (ck, nhom) => { const z = KI_HIEU.map((_, i) => i).filter((i) => i && viTri(i).ck === ck && viTri(i).nhom === nhom); assert.equal(z.length, 1, `chu kì ${ck}, nhóm ${nhom}`); return z[0]; };
const soLop = (z) => { const r = cauHinh(z), n = lopNgoai(z).n; return Array.from({ length: n }, (_, i) => sum(Object.keys(r).filter((p) => +p[0] === i + 1).map((p) => r[p]))); };
const soOrbital = (n) => sum(Array.from({ length: n }, (_, l) => 2 * l + 1));
// oxide ứng với hoá trị cao nhất (bằng số thứ tự nhóm A); hydroxide như sách ghi
const duoi = (k) => (k > 1 ? [...String(k)].map((c) => SUB[+c]).join("") : "");
const oxideCao = (z, k = KI_HIEU[z]) => { const n = soNhom(z); return n % 2 ? k + "₂O" + duoi(n) : k + "O" + duoi(n / 2); };
const HYDROXIDE = { Li: "LiOH", Be: "Be(OH)₂", C: "H₂CO₃", N: "HNO₃", K: "KOH", Sr: "Sr(OH)₂" };
// kí hiệu nguyên tử ³⁹₁₉K: số khối, số hiệu nguyên tử đúng với kí hiệu nguyên tố
const HAT = new RegExp(`([${SUP}]+)([${SUB}]+)([A-Z][a-z]?)`, "gu");
const docHat = (s) => [...s.matchAll(HAT)].map((m) => { const A = soTren(m[1]), z = +[...m[2]].map((c) => SUB.indexOf(c)).join(""); assert.equal(KI_HIEU[z], m[3], "số hiệu nguyên tử của " + m[0]); assert.ok(A > z || A === 1, "số khối của " + m[0]); return { A, z, n: A - z, k: m[3] }; });
const vietHat = (A, z) => [...String(A)].map((c) => SUP[+c]).join("") + [...String(z)].map((c) => SUB[+c]).join("") + KI_HIEU[z];
// cấu hình electron viết gọn hay viết đủ → tổng số electron
const KHI = { He: 2, Ne: 10, Ar: 18 };
const tongE = (s) => { const m = new RegExp(`^(?:\\[(He|Ne|Ar)\\])?((?:\\d[spd][${SUP}]+)+)$`, "u").exec(s); assert.ok(m, "không đọc được cấu hình " + s); return (m[1] ? KHI[m[1]] : 0) + sum([...m[2].matchAll(new RegExp(`\\d[spd]([${SUP}]+)`, "gu"))].map((x) => soTren(x[1]))); };
// nguyên tử khối đề cho: “(Cho O = 16.)” phải đúng bảng
const ntDe = (q) => { const m = /\(Cho ([^)]*?)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {}; [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const tenKH = (t) => { const k = TEN_NT[t.toLowerCase()]; assert.ok(k, "không có nguyên tố " + t); return k; };

/* ---------- các câu cần tính ----------
   id: nguồn của câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn); has: đoạn chữ của đề; right(q): đáp án tính bằng code (câu đúng/sai 4 ý: mảng
   4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const f2 = (x) => x.toFixed(2).replace(".", ",");
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "Bạn Khánh đo chiều dài sân bóng", right: (q) => {
    const [a, da] = so(q.q, "sân bóng được # ± # (m)"), [b, db] = so(q.q, "chiếc thìa được # ± # (cm)"), k = da / a, l = db / b; coX(q, "= " + vn(k * 100) + "%", "= " + vn(l * 100) + "%"); return k < l ? "Phép đo của Khánh, vì có sai số tỉ đối nhỏ hơn" : null; } },
  { id: "vl1", has: "tấm ván càng dốc thì viên bi", right: (q) => { // phương pháp thực nghiệm (Bài 1): mỗi lần chỉ đổi một yếu tố; thời gian ngắn hơn trên cùng tấm ván là lăn nhanh hơn
    coY(q, 0, /^Nhóm đang dùng phương pháp thực nghiệm\.$/); coY(q, 1, /đổi luôn cả viên bi\.$/); coY(q, 2, /^Nếu ván càng dốc mà thời gian lăn đo được càng ngắn thì kết quả đo khớp với dự đoán\.$/); coY(q, 3, /sửa lại số đo\.$/); return [true, false, true, false]; } },
  { id: "vl1", has: "bạn Huy đo năm lần thời gian", essay: (q) => {
    const [dc] = so(q.q, "sai số dụng cụ # s"), T = [.../được: ([^.]+)\./.exec(q.q)[1].matchAll(/(\d,\d\d) s/g)].map((m) => val(m[1])), tb = sum(T) / 5, lech = T.map((t) => Math.abs(tb - t)), nn = sum(lech) / 5, D = nn + dc;
    assert.equal(T.length, 5); const ds = lech.map((x) => vn(x, 9)); assert.ok(gan(tb, +tb.toFixed(2)) && ds.every((x) => x.length <= 4), "số liệu gọn: trung bình, độ lệch đúng đến hàng phần trăm");
    coThang(q, "= " + f2(tb) + " s", ds.join("; ") + " (s)", "= " + vn(nn, 9) + " s", `t = ${f2(tb)} ± ${f2(D)} (s)`, `${f2(D)}/${f2(tb)} = ${vn((D / tb) * 100, 9)}%`); coDapSo(q, "a) " + f2(tb) + " s", "b) " + f2(nn) + " s", `c) t = ${f2(tb)} ± ${f2(D)} (s)`, `d) ${vn((D / tb) * 100, 9)}%`); } },
  { id: "vl1", has: "rời ga Hà Nội lúc", right: (q) => { const [h1, p1] = so(q.q, "ga Hà Nội lúc # giờ # phút"), [h2, p2] = so(q.q, "ga Vinh lúc # giờ # phút sáng hôm sau"); return 24 - (h1 + p1 / 60) + h2 + p2 / 60; } },
  { id: "vl1", has: "Làng A và làng B ở hai đầu", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị d–t của Quân và Hằng"), Q = g.duong["Quân"], H = g.duong["Hằng"]; assert.ok(g.x === "t (h)" && g.y === "d (km)" && Q && H, "trục t (h), d (km), hai đường Quân, Hằng");
    const B = tai(H, 0), tH = H[H.length - 1][0], vQ = doDoc(Q, 0, Q[Q.length - 1][0]), vH = doDoc(H, 0, tH), t = B / (vQ - vH), d = tai(Q, t); assert.ok(tai(Q, 0) === 0 && tai(H, tH) === 0 && gan(d, tai(H, t)), "Quân đi từ A, Hằng đi từ B tới A");
    const [v1] = so(q.o[0], "Quân đi với tốc độ # km/h"), [v2] = so(q.o[1], "Hằng đi ngược chiều dương với tốc độ # km/h"), [s] = so(q.o[2], "gặp nhau ở chỗ cách làng B # km"); coY(q, 3, /^Khi Hằng tới làng A thì Quân cũng vừa tới làng B\.$/);
    coX(q, `t = ${vn(t)} h, d = ${vn(d)} km`, `cách B ${vn(B - d)} km`, `t = ${vn(tH)} h, khi đó Quân mới đi được ${vn(tai(Q, tH))} km`); return [gan(vQ, v1), gan(-vH, v2), gan(B - d, s), gan(tai(Q, tH), B)]; } },
  { id: "vl1", has: "Một chiếc thuyền chạy xuôi dòng", right: (q) => { const [v] = so(q.q, "So với bờ, thuyền có vận tốc # m/s"), [n_] = so(q.q, "nước chảy với vận tốc # m/s"); assert.deepEqual(q.o.slice(1), [vn(v + n_) + " m/s", vn(v) + " m/s", vn(v / n_) + " m/s"]); return vn(v - n_) + " m/s"; } },
  { id: "vl1", has: "gọi điện báo quên sách", right: (q) => { const [v1] = so(q.q, "từ nhà đến trường với tốc độ # m/s"), [p] = so(q.q, "Đi được # phút"), [v2] = so(q.q, "con đường thẳng với tốc độ # m/s"); return (v1 * p * 60) / (v2 - v1); } },
  { id: "vl1", has: "chạy nửa đầu của quãng đường", right: (q) => { const [a] = so(q.q, "nửa đầu của quãng đường với tốc độ # km/h"), [b] = so(q.q, "nửa sau với tốc độ # km/h"); return 2 / (1 / a + 1 / b); } },
  { id: "vl1", has: "Một con sông rộng", right: (q) => { const [d] = so(q.q, "con sông rộng # m"), [n_] = so(q.q, "mỗi giây nước chảy được # m"), [v] = so(q.q, "So với nước, xuồng chạy # m/s"); assert.ok(/sang đúng điểm đối diện/.test(q.q)); return d / Math.sqrt(v * v - n_ * n_); } },
  { id: "vl1", has: "đồ thị vận tốc – thời gian của bốn chuyển động thẳng", right: (q) => { const d = docBonDoThi(q.svg, "bốn đồ thị v–t"), k = Object.keys(d).filter((x) => d[x] === "chậm dần đều"); assert.equal(k.length, 1); return "Đồ thị " + k[0]; } },
  { id: "vl1", has: "không phải tìm thời gian thì dùng công thức nào", right: (q) => { // thử bằng số; ba công thức kia đều có t
    const v0 = 3, a = 2, t = 4, v = v0 + a * t, d = v0 * t + 0.5 * a * t * t; assert.ok(v * v - v0 * v0 === 2 * a * d); assert.deepEqual(q.o.slice(1), ["v = v₀ + at", "d = v₀t + ½at²", "d = vt"]); return "v² − v₀² = 2ad"; } },
  { id: "vl1", has: "miệng một chiếc giếng cạn", right: (q) => { const [t] = so(q.q, "Sau # s kể từ lúc thả"); return G(q) * t; } },
  { id: "vl1", has: "xe máy khi chạy qua cổng", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị v–t của xe máy"), net = g.duong[""], cuoi = net[net.length - 1][0]; assert.ok(g.x === "t (s)" && g.y === "v (m/s)", "trục t (s), v (m/s)");
    const [t1, dv] = so(q.o[0], "Trong # s cuối, vận tốc của xe tăng thêm # m/s"), [t2, t3] = so(q.o[1], "Gia tốc của xe trong # s đầu và trong # s cuối có độ lớn bằng nhau"), [t4, t5, s] = so(q.o[2], "Từ giây thứ # đến giây thứ #, xe đi được # m"), [t6, t7] = so(q.o[3], "Trong # s cuối, xe đi được quãng đường dài hơn trong # s đầu");
    return [gan(tai(net, cuoi) - tai(net, cuoi - t1), dv), gan(Math.abs(doDoc(net, 0, t2)), Math.abs(doDoc(net, cuoi - t3, cuoi))), gan(dienTich(net, t4, t5), s), dienTich(net, cuoi - t6, cuoi) > dienTich(net, 0, t7) + 1e-9]; } },
  { id: "vl1", has: "Lúc vừa chạm đường băng", right: (q) => { const [v0] = so(q.q, "máy bay có vận tốc # m/s"), [t, v] = so(q.q, "sau # s vận tốc của máy bay chỉ còn # m/s"); return (v - v0) / t; } },
  { id: "vl1", has: "bắn quả bóng tennis theo phương ngang", right: (q) => { const { H, L } = docNem(q.svg, "bóng ném ngang"), g = G(q), t = Math.sqrt((2 * H) / g); coX(q, "từ độ cao " + vn(H) + " m", "cách chân tháp " + vn(L) + " m"); return Math.hypot(L / t, g * t); } },
  { id: "vl1", has: "để dừng hẳn kể từ lúc đạp phanh", right: (q) => { const [v1, d1] = so(q.q, "Khi đang chạy # km/h, một ô tô cần # m để dừng hẳn"), [v2] = so(q.q, "Nếu đang chạy # km/h"), a = (v1 / 3.6) ** 2 / (2 * d1); return (v2 / 3.6) ** 2 / (2 * a); } },
  { id: "vl1", has: "Trong cuộc thi chạy 100 m", right: (q) => { const [S] = so(q.q, "cuộc thi chạy # m"), [v, t] = so(q.q, "đạt tốc độ # m/s sau # s"); return t + (S - (v * t) / 2) / v; } },

  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "chiều cao của một cây non", right: (q) => { const [h, d] = so(q.q, "h = # ± # (m)"), k = (a, b) => `từ ${f2(a)} m đến ${f2(b)} m`; assert.deepEqual(q.o.slice(1), [k(h, h + d), k(h - d / 2, h + d / 2), k(h - d, h)]); return k(h - d, h + d); } },
  { id: "vl2", has: "đổ nước vào bình chia độ", right: (q) => { const [a, da] = so(q.q, "V₁ = # ± # (cm³)"), [b, db] = so(q.q, "V₂ = # ± # (cm³)"), k = (v, d) => `${vn(v)} ± ${vn(d)} (cm³)`; assert.deepEqual(q.o.slice(1), [k(b - a, 0), k(b - a, da), k(a + b, da + db)]); return k(b - a, da + db); } },
  { id: "vl2", has: "Để tìm điện trở của một đoạn dây", right: (q) => {
    const [U, dU] = so(q.q, "U = # ± # (V)"), [I, dI] = so(q.q, "I = # ± # (A)"), eU = dU / U, eI = dI / I, e = eU + eI; assert.ok(/rồi tính R = U\/I\./.test(q.q)); coY(q, 0, /là phép đo gián tiếp\.$/);
    const [p] = so(q.o[1], "Sai số tỉ đối của hiệu điện thế bằng #%"), [z] = so(q.o[2], "Sai số tỉ đối của điện trở bằng # vì"), [r, dr] = so(q.o[3], "Kết quả được ghi là R = # ± # (Ω)"); return [true, gan(eU * 100, p), gan(e * 100, z), gan(U / I, r) && gan((U / I) * e, dr)]; } },
  { id: "vl2", has: "Nhóm của Sơn cho một xe lăn chạy", right: (q) => { const [s, ds] = so(q.q, "s = # ± # (m)"), [t] = so(q.q, "xe lăn khoảng # s"), [p] = so(q.q, "sai số tỉ đối của tốc độ không quá #%"); return (p / 100 - ds / s) * t; } },
  { id: "vl2", has: "Thang máy của một toà nhà chạy từ độ cao", right: (q) => { const [a, b, c] = so(q.q, "từ độ cao # m xuống tầng hầm ở độ cao # m rồi chạy lên đến độ cao # m"); assert.ok(b < 0); coX(q, `${vn(c)} − ${vn(a)} = ${vn(c - a)} (m), hướng lên`); return a - b + (c - b); } },
  { id: "vl2", has: "Một sà lan chạy thẳng trên sông", right: (q) => {
    const [v] = so(q.q, "mỗi giây đi được # m so với bờ"), [u] = so(q.q, "mỗi người chạy # m/s so với sà lan"); assert.ok(/An chạy về phía mũi, Bình chạy về phía đuôi/.test(q.q));
    const [a] = so(q.o[0], "So với bờ, An chuyển động với tốc độ # m/s"), [c] = so(q.o[2], "So với An, Bình chuyển động với tốc độ # m/s"), [d] = so(q.o[3], "Nếu Bình tăng tốc độ lên # m/s so với sà lan thì người trên bờ thấy Bình đứng tại chỗ"); coY(q, 1, /^So với bờ, Bình chuyển động ngược chiều với sà lan\.$/);
    return [v + u === a, v - u < 0, 2 * u === c, v - d === 0]; } },
  { id: "vl2", has: "sơ đồ một khu phố", right: (q) => {
    const { d, o } = docKhuPho(q.svg, "sơ đồ khu phố"), [c] = so(q.q, "mỗi ô vuông có cạnh # m ngoài thực tế"), [t] = so(q.q, "hết # s"), cuoi = d[d.length - 1], dx = Math.abs(cuoi[0] - d[0][0]) * o, dy = Math.abs(cuoi[1] - d[0][1]) * o, s = o * sum(d.slice(1).map((p, i) => Math.abs(p[0] - d[i][0]) + Math.abs(p[1] - d[i][1])));
    assert.equal(c, o, "cạnh ô ghi trong đề và trên hình"); coX(q, `${vn(dx / o)} ô theo chiều ngang (${vn(dx)} m)`, `${vn(dy / o)} ô theo chiều dọc (${vn(dy)} m)`, "Quãng đường " + vn(s) + " m"); return Math.hypot(dx, dy) / t; } },
  { id: "vl2", has: "quay lại nhặt chiếc mũ", right: (q) => { const g = docLuoi(q.svg, "đồ thị d–t của Lâm"), net = g.duong[""], [t] = so(q.q, "trong cả # s"); assert.ok(g.x === "t (s)" && g.y === "d (m)" && net[net.length - 1][0] === t); return quangDuong(net, 0, t) / t; } },
  { id: "vl2", has: "gặp một tàu hàng dài", right: (q) => { const [l1, v1] = so(q.q, "tàu khách dài # m chạy với tốc độ # m/s"), [l2, v2] = so(q.q, "tàu hàng dài # m chạy ngược chiều với tốc độ # m/s"); return (l1 + l2) / (v1 + v2); } },
  { id: "vl2", has: "cho tầm xa lớn nhất", right: (q) => { const L = q.o.map((o) => Math.sin(2 * rad(parseFloat(o)))), k = Math.max(...L); assert.equal(L.filter((x) => gan(x, k)).length, 1); return q.o[L.indexOf(k)]; } },
  { id: "vl2", has: "đạp xe tới đầu dốc", right: (q) => { const [v0] = so(q.q, "tới đầu dốc với vận tốc # m/s"), [a] = so(q.q, "nhanh dần đều, gia tốc # m/s²"), [t] = so(q.q, "Sau # s kể từ đầu dốc"); return v0 + a * t; } },
  { id: "vl2", has: "Một cầu thủ sút phạt", right: (q) => {
    const [vx, vy] = so(q.q, "thành phần nằm ngang # m/s và thành phần thẳng đứng, hướng lên, # m/s"), g = G(q), [v] = so(q.o[0], "Quả bóng rời mặt sân với tốc độ # m/s"), [t] = so(q.o[1], "Quả bóng lên tới chỗ cao nhất sau # s"), [u] = so(q.o[2], "Ở chỗ cao nhất, vận tốc của quả bóng bằng #"), [h] = so(q.o[3], "Chỗ cao nhất cách mặt sân # m");
    return [gan(Math.hypot(vx, vy), v), gan(vy / g, t), vx === u, gan(vy ** 2 / (2 * g), h)]; } },
  { id: "vl2", has: "Bốn vật cùng đi thẳng đứng xuống dưới", right: (q) => { // rơi tự do: các quãng đường liên tiếp tỉ lệ 1 : 3 : 5 : 7
    const d = docHoatNghiem(q.svg, "vị trí của bốn vật"), k = Object.keys(d).filter((x) => d[x].every((s, i) => gan(s, d[x][0] * (2 * i + 1)))); assert.equal(k.length, 1);
    const v = (x, f) => assert.ok(f(d[x]), "vật " + x); v("(1)", (s) => s.every((x) => x === s[0])); v("(3)", (s) => s.every((x, i) => !i || x < s[i - 1])); v("(4)", (s) => s[1] > s[0] && s[2] > s[1] && s[3] === s[2]); return "Vật " + k[0]; } },
  { id: "vl2", has: "1 s sau thả tiếp viên bi B", right: (q) => { const [t0] = so(q.q, "# s sau thả tiếp viên bi B"), k = [0, 0.5, 1, 1.5].map((t) => 5 * (t + t0) ** 2 - 5 * t ** 2); return k.every((x, i) => !i || x > k[i - 1]) ? "ngày càng xa nhau" : null; } },
  { id: "vl2", has: "Đèn xanh vừa bật", right: (q) => { const [a] = so(q.q, "gia tốc không đổi # m/s²"), [v] = so(q.q, "xe tải chạy đều # m/s"); return v * ((2 * v) / a); } },
  { id: "vl2", has: "Nước nhỏ giọt từ mái hiên", right: (q) => { const [h] = so(q.q, "mái hiên cao # m"); assert.ok(/giọt thứ nhất vừa chạm đất thì giọt thứ năm vừa rời mái/.test(q.q) && /từ giọt thứ hai xuống tới đất/.test(q.q)); return h - h * ((5 - 2) / (5 - 1)) ** 2; } },
  { id: "vl2", has: "Một xe buýt chạy trên đường thẳng giữa hai trạm", essay: (q) => {
    const [t1, v, t2, t3] = so(q.q, "nhanh dần đều trong # s và đạt vận tốc # m/s, giữ nguyên vận tốc này trong # s rồi chậm dần đều, dừng lại ở trạm thứ hai sau # s nữa"), a1 = v / t1, a2 = -v / t3, s = [(v * t1) / 2, v * t2, (v * t3) / 2], S = sum(s), T = t1 + t2 + t3;
    coThang(q, `= ${vn(a1)} m/s²`, `= ${vn(a2)} m/s²`, `chỉ ghi độ lớn ${vn(-a2)} m/s²`, `(0; 0), (${t1}; ${v}), (${t1 + t2}; ${v}), (${T}; 0)`, `= ${vn(S)} m`, `${vn(S)}/${T} = ${vn(S / T)} m/s`); coX(q, `${vn(s[0])} m của lúc tăng tốc, ${vn(s[1])} m của lúc chạy đều, ${vn(s[2])} m của lúc hãm phanh`); coDapSo(q, `a) ${vn(a1)} m/s²; ${vn(a2)} m/s²`, `c) ${vn(S)} m`, `d) ${vn(S / T)} m/s`); } },

  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "(lớp M) có tất cả bao nhiêu orbital", right: (q) => { assert.ok(/^Lớp electron thứ ba/.test(q.q)); coX(q, "3s có 1 orbital, 3p có 3 orbital, 3d có 5 orbital"); return soOrbital(3); } },
  { id: "hh1", has: "Hình bên là mô hình một nguyên tử", right: (q) => { const m = docMoHinh(q.svg, "mô hình nguyên tử"); assert.deepEqual(m.lop, soLop(m.p), "số electron từng lớp"); assert.ok(q.o.every((o) => docHat(o).length === 0 || docHat(o)[0].z === m.p)); return vietHat(m.p + m.n, m.p); } },
  { id: "hh1", has: "Xét ba nguyên tử ³⁹₁₉K", right: (q) => {
    const [a, b, c] = docHat(q.q); coY(q, 0, /^³⁹₁₉K và ⁴⁰₁₉K là hai đồng vị của potassium\.$/); coY(q, 1, /^⁴⁰₁₉K và ⁴⁰₂₀Ca thuộc cùng một nguyên tố/); coY(q, 2, /^⁴⁰₂₀Ca chứa nhiều neutron hơn ⁴⁰₁₉K\.$/); coY(q, 3, /^Nguyên tử ⁴⁰₂₀Ca có nhiều hơn nguyên tử ³⁹₁₉K một electron\.$/);
    return [a.z === b.z && a.n !== b.n, b.z === c.z, c.n > b.n, c.z - a.z === 1]; } },
  { id: "hh1", has: "của nguyên tử một nguyên tố kim loại", right: (q) => { const k = q.o.filter((o) => laKimLoai(tongE(o))); assert.equal(k.length, 1); assert.equal(viTri(tongE("[Ne]3s²3p⁶")).nhom, "VIIIA"); return k[0]; } },
  { id: "hh1", has: "ở phân lớp 4s chứ không ở phân lớp 3d", right: (q) => { const r = cauHinh(Z_CUA("K")); assert.ok(r["4s"] === 1 && !r["3d"] && SUC.s < SUC.d); return PHAN_LOP.indexOf("4s") < PHAN_LOP.indexOf("3d") ? "phân lớp 4s có mức năng lượng thấp hơn phân lớp 3d" : null; } },
  { id: "hh1", has: "phóng to hạt nhân thành một viên bi", right: (q) => { const [k] = so(q.q, "lớn gấp khoảng # lần đường kính của hạt nhân"), [d] = so(q.q, "viên bi có đường kính # cm"); return (d * k) / 100; } },
  { id: "hh1", has: "bao nhiêu giá trị phân tử khối", right: (q) => { const D = (k) => [...q.q.matchAll(new RegExp(`([${SUP}]+)${k}(?![a-z₀-₉])`, "gu"))].map((m) => soTren(m[1])), H = D("H"), O = D("O"), M = new Set(); assert.ok(H.length === 2 && O.length === 3); H.forEach((a) => H.forEach((b) => O.forEach((c) => M.add(a + b + c)))); coX(q, `từ ${Math.min(...M)} đến ${Math.max(...M)}`); return M.size; } },
  { id: "hh1", has: "có đúng một electron độc thân", right: (q) => { const [a, b] = so(q.q, "có Z từ # đến #"), z = []; for (let i = a; i <= b; i++) if (docThan(i) === 1) z.push(i); assert.equal(b - a + 1, 10); z.forEach((i) => assert.ok(new RegExp(KI_HIEU[i] + " \\(").test(q.x), "lời giải nêu " + KI_HIEU[i])); return z.length; } },
  { id: "hh1", has: "Hạt nhân của nguyên tử X có 31 hạt", essay: (q) => {
    const [A] = so(q.q, "Hạt nhân của nguyên tử X có # hạt"), [D] = so(q.q, "lớn hơn số hạt không mang điện # hạt"), Z = (A + D) / 3, N = A - Z; assert.ok(Number.isInteger(Z) && Number.isInteger(N)); const v = lopNgoai(Z);
    assert.ok(KI_HIEU[Z] === "P" && !laKimLoai(Z) && viTri(Z).nhom !== "VIIIA"); coThang(q, `Z + N = ${A} và 2Z − N = ${D}, suy ra Z = ${Z}, N = ${N}`, `${Z} proton, ${N} neutron, ${Z} electron`, `Số khối là ${A}`, vietHat(Z + N, Z), vietCH(cauHinh(Z)), `có ${docThan(Z)} electron độc thân`, `phi kim vì nguyên tử có ${v.e} electron ở lớp ngoài cùng`);
    coDapSo(q, `a) ${Z} proton, ${N} neutron, ${Z} electron`, "b) " + vietHat(Z + N, Z), `c) ${docThan(Z)} electron độc thân`, "d) phi kim"); } },
  { id: "hh1", has: "ô nguyên tố của zinc", right: (q) => { const o = docO(q.svg, "ô nguyên tố"); assert.ok(Z_CUA(o.kh) === o.z && tenKH(o.ten) === o.kh && q.q.includes("Con số " + vn(o.ntk) + " là") && !Number.isInteger(o.ntk) && o.ntk > 2 * o.z, "số hiệu nguyên tử, tên, nguyên tử khối"); return "nguyên tử khối trung bình"; } },
  { id: "hh1", has: "Chu kì 4 và chu kì 5 của bảng tuần hoàn", right: (q) => { const dem = (k) => Array.from({ length: 54 }, (_, i) => i + 1).filter((z) => viTri(z).ck === k).length; coX(q, `Mỗi chu kì này có ${dem(4)} nguyên tố`, `chu kì 3 (${dem(3)} nguyên tố)`); assert.equal(dem(4), dem(5)); return dem(4) + dem(5); } },
  { id: "hh1", has: "aluminium (nhôm) ở ô số 13", right: (q) => {
    const [z, ck] = so(q.q, "ở ô số #, thuộc chu kì #, nhóm IIIA"), v = viTri(z), [l] = so(q.o[0], "có # lớp electron"), [h] = so(q.o[1], "có # electron hoá trị"); assert.ok(z === Z_CUA("Al") && v.ck === ck && v.nhom === "IIIA"); coY(q, 2, /^Aluminium là nguyên tố p\.$/); coY(q, 3, /^Aluminium là phi kim/); return [v.ck === l, v.ht === h, v.khoi === "p", !laKimLoai(z)]; } },
  { id: "hh1", has: "ở cùng một nhóm của bảng tuần hoàn", right: (q) => { const c = q.o.filter((o) => { const [a, b] = so(o, "Z = # và Z = #"); return viTri(a).nhom === viTri(b).nhom; }); assert.equal(c.length, 1); return c[0]; } },
  { id: "hh1", has: "Cho 8 g kim loại R thuộc nhóm IIA", right: (q) => { const [m] = so(q.q, "Cho # g kim loại R"), [V] = so(q.q, "thu được # L khí hydrogen"), [Vm] = so(q.q, "chiếm # L"), M = m / (V / Vm), nt = ntDe(q), k = Object.keys(nt).filter((x) => gan(nt[x], M, 1e-6)); assert.ok(k.length === 1 && Object.keys(nt).every((x) => viTri(Z_CUA(x)).nhom === "IIA")); coX(q, soLop(Z_CUA(k[0])).join(", ")); return viTri(Z_CUA(k[0])).ck; } },
  { id: "hh1", has: "tính số hiệu nguyên tử của germanium", right: (q) => { const [z] = so(q.q, "Silicon (Z = #)"), [ck] = so(q.q, "germanium ở chu kì #"), g = timO(ck, viTri(z).nhom); assert.ok(viTri(z).nhom === "IVA" && KI_HIEU[g] === "Ge"); return g; } },
  { id: "hh1", has: "Oxide cao nhất của nguyên tố nào dưới đây có tính base", right: (q) => { const k = q.o.filter((o) => laKimLoai(Z_CUA(tenKH(o)))); assert.equal(k.length, 1); coX(q, `${k[0]} là kim loại nhóm ${viTri(Z_CUA(tenKH(k[0]))).nhom}`); return k[0]; } },
  { id: "hh1", has: "Các nguyên tố nhóm IVA tạo ra oxide cao nhất", right: (q) => { assert.equal(oxideCao(Z_CUA("Si")), "SiO₂"); coX(q, "SiO₂"); return oxideCao(Z_CUA("C"), "R"); } },
  { id: "hh1", has: "Bốn nguyên tử O, Mg, S, Ca được vẽ", right: (q) => {
    const r = docVongTron(q.svg, "bốn nguyên tử"), nt = /Bốn nguyên tử ([^.]+?) được vẽ/.exec(q.q)[1].split(", ").sort((a, b) => bk(a) - bk(b)), nh = Object.keys(r).sort((a, b) => r[a] - r[b]), cua = Object.fromEntries(nt.map((k, i) => [k, nh[i]]));
    nt.forEach((k) => assert.ok(Math.abs(r[cua[k]] / bk(k) - r[cua[nt[0]]] / bk(nt[0])) < 0.002, "vòng tròn " + k + " đúng tỉ lệ bán kính")); coX(q, nt.slice().reverse().map((k) => k + " " + cua[k]).join(", ")); return "Vòng tròn " + cua.S; } },
  { id: "hh1", has: "từ ô số 3 đến ô số 20", right: (q) => { const [a, b] = so(q.q, "từ ô số # đến ô số #"), z = Array.from({ length: b - a + 1 }, (_, i) => a + i), tang = (f) => { const v = z.filter((i) => viTri(i).nhom !== "VIIIA").map(f); return v.every((x, i) => !i || x > v[i - 1]); }; assert.ok(!tang((i) => lopNgoai(i).e) && !tang((i) => chi(KI_HIEU[i])) && !tang((i) => bk(KI_HIEU[i]))); return tang((i) => i) ? "Số proton trong hạt nhân" : null; } },
  { id: "hh1", has: "X, Y, R là ba nguyên tố ở cùng chu kì 3", right: (q) => {
    const ox = /lần lượt là (\S+), (\S+) và (\S+)\. /.exec(q.q).slice(1), z = ["X", "Y", "R"].map((k, i) => { const c = Array.from({ length: 7 }, (_, j) => 11 + j).filter((v) => oxideCao(v, k) === ox[i]); assert.equal(c.length, 1, "nguyên tố của " + ox[i]); return c[0]; }), [x, y, r] = z.map((v) => KI_HIEU[v]);
    coY(q, 0, /^X và Y đều là kim loại\.$/); const [e] = so(q.o[1], "Nguyên tử R có # electron ở lớp ngoài cùng"); coY(q, 2, /^Nguyên tử R lớn hơn nguyên tử X\.$/); coY(q, 3, /^Độ âm điện tăng dần theo thứ tự X, Y, R\.$/);
    return [laKimLoai(z[0]) && laKimLoai(z[1]), lopNgoai(z[2]).e === e, bk(r) > bk(x), chi(x) < chi(y) && chi(y) < chi(r)]; } },
  { id: "hh1", has: "có tính phi kim mạnh hơn sulfur", right: (q) => { const ds = /Cho sáu nguyên tố ([^.]+)\./.exec(q.q)[1].split(", "), m = ds.filter((k) => chi(k) > chi("S")); assert.equal(ds.length, 6); m.forEach((k) => assert.ok(new RegExp("Mạnh hơn S là .*" + k + " \\(").test(q.x), k)); return m.length; } },

  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "hình dạng của hai loại orbital nguyên tử", right: (q) => { const o = docHaiOrbital(q.svg, "hai loại orbital"); return `(1) là orbital ${o["(1)"]}, (2) là orbital ${o["(2)"]}`; } },
  { id: "hh2", has: "Đường kính của một nguyên tử vào cỡ nào", right: (q) => { const mu = q.o.map((o) => { const m = new RegExp(`^10⁻([${SUP}]+) m$`, "u").exec(o); return -soTren(m[1]); }), k = Object.values(BAN_KINH).map((r) => { const l = Math.log10(2 * r * 1e-12), d = mu.map((x) => Math.abs(x - l)); return d.indexOf(Math.min(...d)); }); assert.equal(new Set(k).size, 1); return q.o[k[0]]; } },
  { id: "hh2", has: "Nguyên tử khối của calcium bằng", right: (q) => { const [M] = so(q.q, "Nguyên tử khối của calcium bằng #"); assert.ok(M === NTK.Ca && M === 2 * Z_CUA("Ca")); coX(q, `có ${Z_CUA("Ca")} proton và ${Z_CUA("Ca")} electron`); return `nặng khoảng ${M} amu`; } },
  { id: "hh2", has: "mô hình hành tinh (Rutherford – Bohr)", right: (q) => { // Bài 3 (trang in 19–20): quỹ đạo tròn hay bầu dục; orbital là khu vực xác suất tìm thấy electron lớn nhất, khoảng 90%
    coY(q, 0, /đều có hạt nhân mang điện dương ở tâm\.$/); coY(q, 1, /mỗi electron đứng yên tại một chỗ quanh hạt nhân\.$/); coY(q, 2, /^Ở mô hình hành tinh, electron chạy theo quỹ đạo tròn hay bầu dục\.$/); coY(q, 3, /orbital là vùng quanh hạt nhân có xác suất tìm thấy electron khoảng 90%\.$/); return [true, false, true, true]; } },
  { id: "hh2", has: "tách một electron ra khỏi nguyên tử sodium", right: (q) => { const [z] = so(q.q, "nguyên tử sodium (Z = #)"), p = PHAN_LOP.filter((x) => cauHinh(z)[x]); assert.deepEqual(q.o.map((o) => o.replace("Electron ở phân lớp ", "")).sort(), p.slice().sort()); return "Electron ở phân lớp " + p[p.length - 1]; } },
  { id: "hh2", has: "Bạn Tuấn xếp electron", right: (q) => { const [z] = so(q.q, "nguyên tử oxygen (Z = #)"), s = /thành (1s\S+?)\. /.exec(q.q)[1], r = Object.fromEntries([...s.matchAll(new RegExp(`(\\d[spd])([${SUP}]+)`, "gu"))].map((m) => [m[1], soTren(m[2])])); assert.ok(sum(Object.values(r)) === z && r["2s"] <= SUC.s, "đủ electron, 2s không quá 2"); coX(q, vietCH(cauHinh(z))); return r["3s"] && r["2p"] < SUC.p ? "điền vào 3s khi 2p chưa đủ electron" : null; } },
  { id: "hh2", has: "Silver (bạc) trong tự nhiên gồm hai đồng vị", right: (q) => { const D = [...q.q.matchAll(new RegExp(`([${SUP}]+)Ag \\(nguyên tử khối (\\d+)\\) chiếm (\\d+)%`, "gu"))].map((m) => { assert.equal(soTren(m[1]), +m[2]); return [+m[2], +m[3]]; }); assert.ok(D.length === 2 && D[0][1] + D[1][1] === 100); return sum(D.map(([a, p]) => (a * p) / 100)); } },
  { id: "hh2", has: "Các hạt electron trong 1 kg nước", right: (q) => { const [m] = so(q.q, "trong # kg nước (H₂O)"), [me] = so(q.q, "Mỗi electron nặng # amu"), [M] = so(q.q, "phân tử khối của nước là #"), [zH, zO] = so(q.q, "nguyên tử H có Z = #, nguyên tử O có Z = #"); assert.ok(M === KL("H₂O") && zH === Z_CUA("H") && zO === Z_CUA("O")); return (m * 1000 * (2 * zH + zO) * me) / M; } },
  { id: "hh2", has: "Trong muối NaCl, riêng đồng vị ³⁵Cl", right: (q) => { const [a] = so(q.q, "³⁵Cl chiếm #%"), [b] = so(q.q, "³⁷Cl chiếm #%"), [A, B] = so(q.q, "nguyên tử khối của hai đồng vị là # và #"), tb = (A * a + B * b) / 100, na = NTK.Na; assert.ok(a + b === 100 && /\(Cho Na = 23;/.test(q.q)); return ((a / 100) * A * 100) / (na + tb); } },
  { id: "hh2", has: "nhiều hơn số electron ở các phân lớp s là 5", right: (q) => { const [mx] = so(q.q, "Z không quá #"), dem = (z, l) => sum(Object.entries(cauHinh(z)).filter(([p]) => p[1] === l).map((p) => p[1])), z = []; for (let i = 1; i <= mx; i++) if (dem(i, "p") - dem(i, "s") === 5) z.push(i); assert.ok(z.length === 2); z.forEach((i) => coX(q, "cấu hình kết thúc ở " + /\d[sp][⁰¹²³⁴⁵⁶⁷⁸⁹]+$/u.exec(vietCH(cauHinh(i)))[0], `${dem(i, "s")} electron s`, `${dem(i, "p")} electron p`)); assert.ok(Math.max(...Array.from({ length: 12 }, (_, i) => dem(i + 1, "p") - dem(i + 1, "s"))) === 2, "Z từ 1 đến 12: hiệu không quá 2"); const k = z.filter(laKimLoai); assert.equal(k.length, 1); return k[0]; } },
  { id: "hh2", has: "Các nguyên tố p nằm ở những nhóm nào", right: () => { const n = new Set(); for (let z = 1; z <= 54; z++) if (viTri(z).khoi === "p") n.add(viTri(z).nhom); assert.deepEqual([...n].sort((a, b) => LA_MA.indexOf(a.slice(0, -1)) - LA_MA.indexOf(b.slice(0, -1))), ["IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"]); return "Từ nhóm IIIA đến nhóm VIIIA"; } },
  { id: "hh2", has: "đâu là kim loại kiềm", right: (q) => { const k = q.o.filter((o) => { const m = /^([A-Z][a-z]+) \(([A-Z][a-z]?)\)$/.exec(o); assert.equal(tenKH(m[1]), m[2]); return viTri(Z_CUA(m[2])).nhom === "IA"; }); assert.equal(k.length, 1); return k[0]; } },
  { id: "hh2", has: "có cấu hình electron [He]2s²2p¹", right: (q) => { const z = tongE(/cấu hình electron (\[He\]\S+)\. /.exec(q.q)[1]); coX(q, tenCua(z)); return viTriChu(z); } },
  { id: "hh2", has: "nguyên tố X đứng ngay dưới neon", right: (q) => {
    const [ne] = so(q.q, "đứng ngay dưới neon (Z = #)"), z = timO(viTri(ne).ck + 1, viTri(ne).nhom), [e] = so(q.o[0], "Nguyên tử X có # electron ở lớp ngoài cùng"), [l] = so(q.o[1], "Nguyên tử X có # lớp electron"), [o] = so(q.o[2], "X ở ô số # của bảng tuần hoàn"); coY(q, 3, /^X là khí hiếm\.$/); coX(q, `ô số ${z}`, soLop(z).join(" + ") + " = " + z);
    return [lopNgoai(z).e === e, viTri(z).ck === l, z === o, viTri(z).nhom === "VIIIA"]; } },
  { id: "hh2", has: "Trong hợp chất XY₂, một nguyên tử X", right: (q) => { const m = /X ở chu kì (\d), nhóm ([IV]+A); Y ở chu kì (\d), nhóm ([IV]+A)/.exec(q.q), x = timO(+m[1], m[2]), y = timO(+m[3], m[4]); assert.ok(soNhom(x) === 2 && soNhom(y) === 7, "hợp chất XY₂"); coX(q, KI_HIEU[x] + KI_HIEU[y] + "₂", soLop(x).join(", "), soLop(y).join(", ")); return x + 2 * y; } },
  { id: "hh2", has: "lần lượt ở ba ô kế tiếp nhau của chu kì 3", right: (q) => { const [T] = so(q.q, "ba hạt nhân có tất cả # proton"), y = T / 3; assert.ok([y - 1, y, y + 1].every((z) => viTri(z).ck === 3)); coX(q, vietCH(cauHinh(y))); return lopNgoai(y).e; } },
  { id: "hh2", has: "Hydroxide nào là acid mạnh nhất", right: (q) => { // trong một chu kì, tính acid của hydroxide mạnh dần từ trái sang phải
    const nt = /là (Li, Be, C, N) lần lượt tạo ra các hydroxide ([^.]+)\. /.exec(q.q), k = nt[1].split(", "); assert.deepEqual(nt[2].split(", "), k.map((x) => HYDROXIDE[x])); assert.ok(k.every((x, i) => !i || Z_CUA(x) > Z_CUA(k[i - 1])) && new Set(k.map((x) => viTri(Z_CUA(x)).ck)).size === 1); return HYDROXIDE[k[k.length - 1]]; } },
  { id: "hh2", has: "cùng ở nhóm VIIA. Trong bốn nguyên tố này", right: (q) => { const k = q.o.map(tenKH); assert.ok(k.every((x) => viTri(Z_CUA(x)).nhom === "VIIA")); const c = k.map(chi); return q.o[c.indexOf(Math.min(...c))]; } },
  { id: "hh2", has: "Carbon và silicon cùng ở nhóm IVA", right: (q) => {
    const [c, si, p] = ["C", "Si", "P"].map((k) => Z_CUA(k)); assert.ok(viTri(c).nhom === "IVA" && viTri(si).nhom === "IVA" && p === si + 1 && viTri(p).ck === 3); coY(q, 0, /^Nguyên tử silicon nhỏ hơn nguyên tử carbon\.$/); coY(q, 1, /^Silicon có tính phi kim yếu hơn phosphorus\.$/); coY(q, 2, /^Độ âm điện của carbon lớn hơn của silicon\.$/); coY(q, 3, /^Nguyên tử phosphorus có nhiều hơn nguyên tử silicon một electron hoá trị\.$/);
    return [bk("Si") < bk("C"), chi("Si") < chi("P"), chi("C") > chi("Si"), viTri(p).ht - viTri(si).ht === 1]; } },
  { id: "hh2", has: "đúng với chiều tăng dần của độ âm điện", right: (q) => { const d = q.o.filter((o) => { const c = o.split(", ").map(chi); return c.every((x, i) => !i || x > c[i - 1]); }); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh2", has: "Hợp chất của strontium (Sr)", essay: (q) => {
    const m = /strontium ở chu kì (\d), nhóm ([IV]+A)\./.exec(q.q), z = timO(+m[1], m[2]), v = viTri(z); assert.ok(KI_HIEU[z] === "Sr" && /Ca đứng ngay trên Sr, Rb đứng ngay trước Sr/.test(q.q) && timO(v.ck - 1, v.nhom) === Z_CUA("Ca") && z - 1 === Z_CUA("Rb") && viTri(z - 1).ck === v.ck); assert.ok(chi("Rb") < chi("Sr") && chi("Sr") < chi("Ca") && bk("Ca") < bk("Sr") && bk("Sr") < bk("Rb"));
    coThang(q, `Sr có ${v.ck} lớp electron (chu kì ${v.ck}), ${v.ht} electron hoá trị (nhóm ${v.nhom})`, `Oxide ${oxideCao(z)}, hydroxide ${HYDROXIDE.Sr}; ${HYDROXIDE.Sr} có tính base`, "tính kim loại mạnh hơn Ca (cùng nhóm, ở dưới", "yếu hơn Rb (cùng chu kì, đứng sau", "Nhỏ nhất là Ca, lớn nhất là Rb"); coDapSo(q, `a) ${v.ck} lớp electron, ${v.ht} electron hoá trị`, `b) ${oxideCao(z)}, ${HYDROXIDE.Sr}, có tính base`, "c) mạnh hơn Ca, yếu hơn Rb", "d) nhỏ nhất Ca, lớn nhất Rb"); } },
  { id: "hh2", has: "chứa 0,1 mol hydroxide ROH", right: (q) => { const [m] = so(q.q, "Hoà tan hết # g oxide cao nhất"), [n_] = so(q.q, "chứa # mol hydroxide ROH"), M = (m / (n_ / 2) - ntDe(q).O) / 2, k = Object.keys(NTK).filter((x) => gan(NTK[x], M, 1e-6)); assert.ok(k.length === 1 && viTri(Z_CUA(k[0])).nhom === "IA"); coX(q, "R là " + tenCua(Z_CUA(k[0]))); return M; } },
];
/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set(), lamTron = (x, k) => Math.round(x * 10 ** k + 1e-9 * Math.sign(x)) / 10 ** k;
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), nguon = m.DE[+c.id.slice(2) - 1], cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, nguon, "câu nằm ở " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        // câu dặn làm tròn: ans là số đã làm tròn, tol bằng nửa đơn vị làm tròn; câu khác: đáp án chính xác, không tol
        const lt = /Làm tròn kết quả đến (chữ số thập phân thứ nhất|chữ số thập phân thứ hai|hàng đơn vị)\./.exec(q.q);
        if (lt) { const k = { "chữ số thập phân thứ nhất": 1, "chữ số thập phân thứ hai": 2, "hàng đơn vị": 0 }[lt[1]]; assert.ok(gan(q.ans, lamTron(want, k)) && gan(q.tol, 10 ** -k / 2) && !gan(want, lamTron(want, k), 1e-6), "đáp án " + q.ans + " (tol " + q.tol + "), tính được " + want); }
        else { assert.ok(gan(q.ans, want, 1e-9), "đáp án " + q.ans + ", tính được " + want); assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); }
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
        // lời giải từng ý: “a) Đúng”, “b) Sai”… khớp đáp án
        "abcd".split("").forEach((k, i) => assert.ok(new RegExp(`(?:^|[\\s])${k}\\) ${q.a[i] ? "Đúng" : "Sai"}[:.]`, "u").test(q.x), "lời giải ý " + k + " khớp đáp án"));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận, câu đúng/sai 4 ý nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "tf4").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
// bộ đọc hình, hàm hoá học bắt được chỗ cố ý viết sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.svg && q.q.includes(has)).svg;
  const hai = hinh("Làng A và làng B"), xm = hinh("xe máy khi chạy qua cổng"), bon = hinh("bốn chuyển động thẳng"), nem = hinh("quả bóng tennis"), pho = hinh("sơ đồ một khu phố"), roi = hinh("Bốn vật cùng đi");
  assert.throws(() => docLuoi(xm.replace(">12</text>", ">13</text>"), "thử"), /tỉ lệ/); assert.throws(() => docLuoi(xm.replace(">v (m/s)<", ">F (N)<"), "thử"), /tên hai trục/);
  assert.throws(() => docLuoi(hai.replace(">Hằng<", ">Quân<"), "thử"), /tên hai đường khác nhau/); assert.throws(() => docLuoi(hai.replace(' stroke-dasharray="8 5"', ""), "thử"), /hai đường khác nét/);
  assert.ok(gan(dienTich([[0, 0], [2, 3], [7, 3]], 0, 4), 9) && gan(quangDuong([[0, 0], [2, 3], [5, 0]], 1, 4), 3.5)); assert.throws(() => doDoc([[0, 0], [2, 3], [7, 3]], 0, 4), /đồ thị thẳng/);
  assert.deepEqual(docBonDoThi(bon, "thử"), { "(1)": "đều", "(2)": "nhanh dần đều", "(3)": "chậm dần đều", "(4)": "không đều" }); assert.throws(() => docBonDoThi(bon.replace(">(2)<", ">(1)<"), "thử"), /bốn nhãn khác nhau|mỗi đồ thị/);
  assert.deepEqual(docNem(nem, "thử"), { H: 45, L: 48 }); assert.throws(() => docNem(nem.replace(">45<", ">40<"), "thử"), /tỉ lệ/); assert.throws(() => docNem(nem.replace(/points="([^ "]+) [^"]*? ([^ "]+)" fill="none"/, 'points="$1 $2" fill="none"').replace(/(<polyline points=")(\S+) (\S+)"/, (m, a, b, c) => { const [p, q] = [b, c].map((s) => s.split(",").map(Number)); return `${a}${b} ${(p[0] + q[0]) / 2},${(p[1] + q[1]) / 2} ${c}"`; }), "thử"), /parabol/);
  assert.deepEqual(docKhuPho(pho, "thử").d[0], [1, 0]); assert.throws(() => docKhuPho(pho.replace(">A<", ">C<"), "thử"), /chữ A, B/); assert.throws(() => docHoatNghiem(roi.replace(">(3)<", "><"), "thử"), /thuộc một vật/);
  const mg = hinh("mô hình một nguyên tử"), zn = hinh("ô nguyên tố của zinc"), vt = hinh("Bốn nguyên tử O, Mg"), ob = hinh("hai loại orbital");
  assert.deepEqual(docMoHinh(mg, "thử"), { p: 12, n: 13, lop: [2, 8, 2] }); assert.throws(() => docMoHinh(mg.replace(/fill="acc"/, 'fill="ink"'), "thử") && assert.deepEqual(docMoHinh(mg.replace(/fill="acc"/, 'fill="ink"'), "thử").lop, [2, 8, 2]));
  assert.deepEqual(docO(zn, "thử"), { z: 30, ntk: 65.38, kh: "Zn", ten: "Zinc" }); assert.throws(() => docVongTron(vt.replace(">(2)<", "><"), "thử"), /một nhãn/); assert.deepEqual(docHaiOrbital(ob, "thử"), { "(1)": "s", "(2)": "p" });
  // cấu hình electron, vị trí (đối chiếu với bảng tuần hoàn), kí hiệu nguyên tử, oxide
  assert.ok(vietCH(cauHinh(26)) === "1s²2s²2p⁶3s²3p⁶3d⁶4s²" && vietCH(cauHinh(24)) === "1s²2s²2p⁶3s²3p⁶3d⁵4s¹" && viTriChu(35) === "ô 35, chu kì 4, nhóm VIIA" && viTri(30).nhom === "IIB" && viTri(2).nhom === "VIIIA" && viTri(53).nhom === "VIIA" && viTri(29).nhom === "IB");
  assert.ok(Z_CUA("Kr") === 36 && Z_CUA("I") === 53 && Z_CUA("Sr") === 38 && Z_CUA("Ag") === 47 && docThan(7) === 3 && docThan(26) === 4 && soLop(20).join() === "2,8,8,2" && oxideCao(15) === "P₂O₅" && oxideCao(6) === "CO₂" && timO(4, "IIA") === 20 && tongE("[Ar]3d¹⁰4s²") === 30 && KL("Ca(OH)₂") === 74 && soOrbital(4) === 16);
  assert.ok(laKimLoai(13) && !laKimLoai(5) && laKimLoai(26) && !laKimLoai(1) && !laKimLoai(14) && vietHat(56, 26) === "⁵⁶₂₆Fe"); assert.deepEqual(docHat("³⁵₁₇Cl"), [{ A: 35, z: 17, n: 18, k: "Cl" }]); assert.throws(() => docHat("³⁹₂₀K"), /số hiệu nguyên tử/);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − · : / ( ) √ ½ ² ³ % thì tính lại: “=” phải đúng, “≈” đúng
   đến chữ số cuối đã viết. Vế có chữ (tên đại lượng, sin 30°) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[½√()²³%+−·÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "√") { v = nhan(); return v === null || v < 0 ? null : (phep++, Math.sqrt(v)); }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (k === "½") v = 0.5; else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (["²", "³", "%"].includes(t[i])) { const m = t[i++]; if (m !== "%") phep++; v = m === "%" ? v / 100 : v ** (m === "²" ? 2 : 3); }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["·", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "·" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s½√()²³%+−·÷/,])([\d ,½√()²³%+−·÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^[\d(√½]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[·+−÷/²³]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s, ten.get(q)); })));
assert.ok(soPhep >= 60, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
assert.equal(kiemPhepTinh("Khi phanh: d = v₀²/(2a) = 20²/(2 · 5) = 40 (m). Cả hai: 16 + 40 = 56 (m), v = √(12² + 5²) = 13; 0,1/11,3 ≈ 0,9%; 28,109 ≈ 28,1.", "thử"), 5);
["x = 2 · 3 = 7 (m)", "2 854 − 2 508 = 356 (kJ)", "0,1/11,3 ≈ 0,8%", "3 : 2 = 1,6 (m/s²)", "2,5% · 8,0 = 0,3", "½ · 10 · 2² = 40 (m)", "28,16 ≈ 28,1"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/[Nn]ăm \d{4}/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (H₂SO₄, F₁), không viết H2SO4
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|nhôm oxit|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|sunfat|sunfua|nitrat|amoniac|photpho|liti|canxi|oxy|ắc quy|mômen|obitan|cộng hóa trị)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s) && !/→|⟶|⇌/.test(s), at + ": đơn vị viết khác sách, mũi tên ngoài phương trình: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Hoá học: mọi cấu hình electron viết đủ (hay viết gọn sau [Ne], [Ar]) là cấu hình của một hạt có bấy nhiêu electron; số Z ghi cạnh tên, kí
// hiệu nguyên tố đúng với nguyên tố đó
let soCH = 0, soZ = 0, soHat = 0;
const CH_DU = new RegExp(`(?:\\[(He|Ne|Ar)\\])?(?:\\d[spd][${SUP}]+)+`, "gu");
const kiemHoa = (s, at) => {
  [...s.matchAll(CH_DU)].filter((m) => m[1] || m[0].startsWith("1s")).forEach((m) => { const e = [...m[0].matchAll(new RegExp(`\\d[spd]([${SUP}]+)`, "gu"))].map((x) => soTren(x[1])), k = sum(e) + (m[1] ? KHI[m[1]] : 0), du = vietCH(cauHinh(k));
    assert.equal(m[1] ? vietCH(cauHinh(KHI[m[1]])) + m[0].slice(m[1].length + 2) : m[0], du, at + ": cấu hình electron của hạt có " + k + " electron"); soCH++; });
  [...s.matchAll(/(?<![\p{L}])([\p{L}]+)(?:[²³]?[⁺⁻])? (?:\(Z = (\d+)\)|có Z = (\d+))/gu)].forEach((m) => { const t = TEN_NT[m[1].toLowerCase()] || (KI_HIEU.includes(m[1]) && !/^[XYRTM]$/.test(m[1]) ? m[1] : null); if (t) { assert.equal(Z_CUA(t), +(m[2] || m[3]), at + ": số hiệu nguyên tử của " + m[1]); soZ++; } });
};
// cấu hình bạn Tuấn xếp sai là dữ kiện của câu; kí hiệu nguyên tử ³⁹₁₉K, ²⁵₁₂Mg soát số hiệu nguyên tử (docHat)
HH.kho.forEach((q) => chu(q).forEach((s) => { kiemHoa(/Bạn Tuấn/.test(q.q) ? s.replace("1s²2s²2p³3s¹", "…") : s, ten.get(q)); soHat += docHat(s).length; }));
assert.ok(soCH >= 10 && soZ >= 3 && soHat >= 10, "có cấu hình electron, số Z, kí hiệu nguyên tử để soát: " + soCH + ", " + soZ + ", " + soHat);
assert.throws(() => kiemHoa("1s²2s²2p⁶3s²3p⁷", "thử"), /cấu hình electron/); assert.throws(() => kiemHoa("[Ne]3s¹3p³", "thử"), /cấu hình electron/); assert.throws(() => kiemHoa("Calcium có Z = 21", "thử"), /số hiệu nguyên tử/);

/* ---------- lời dặn, mức độ, ma trận ---------- */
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
// cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so chuỗi k từ
const TU_CHUNG = [...VL.BAI, ...HH.BAI].flatMap((b) => [b[0], ...b[0].split(". ")]).concat(["mỗi ý sau đúng hay sai", "trình bày lời giải", "bỏ qua sức cản của không khí", "lấy g = 10 m/s²", "lấy g = 9,8 m/s²",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến chữ số thập phân thứ hai", "đồ thị độ dịch chuyển – thời gian", "đồ thị vận tốc – thời gian", "một số câu cần máy tính cầm tay",
  "trường kiểm tra khác thì xem đề cương", "câu tự luận tự chấm theo thang", "sai số ngẫu nhiên tuyệt đối trung bình", "nguyên tử khối trung bình"])
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE;
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  // đúng chữ ba chủ đề đầu của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  assert.deepEqual(Object.keys(m.ck1M).slice(0, CHU_DE.length), CHU_DE, m.ma + ": chữ chủ đề như kho cuối kì I");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề” rút 10 câu)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), cuaKho = new Set(m.kho.map(Quiz.key));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: phạm vi, trường kiểm tra khác; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
  });
  assert.ok(!m.pool.note, m.ma + ": đề ngẫu nhiên không có câu riêng thì không ghi lời dặn vào file");
  m.DE.forEach((id) => { const note = bank(id).note;
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu/.test(note) && note.length <= 400, id + ": lời dặn ngắn, không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(" Một số câu cần máy tính cầm tay. Câu tự luận: tự chấm theo thang."), id + ": lời dặn kết thúc như kho Toán 10"); });
  // chủ đề theo mục lục (README của cuốn ở OnUp-Book): mỗi phần của chủ đề là một phần tên bài của chủ đề đó, tên chương, hay chỗ rút gọn
  // ghi ở RUT_GON; các bài nằm giữa phạm vi mà không có chủ đề riêng là bài thực hành, ôn tập
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-\d+ \| Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[2], x[3].trim()])), chuong = [...md.matchAll(/\*\*Chương [\dIVX]+\. ([^*]+)\*\*/g)].map((x) => x[1].trim().toLowerCase());
    m.BAI.forEach(([t, b]) => t.split(". ").forEach((p) => assert.ok(m.RUT_GON[p] ? b.some((k) => m.RUT_GON[p].test(ml[k])) : b.some((k) => ml[k].toLowerCase().includes(p.toLowerCase())) || chuong.includes(p.toLowerCase()), m.ma + ": “" + p + "” là tên bài, tên chương trong mục lục")));
    const bai = m.BAI.flatMap((b) => b[1]); assert.deepEqual(bai, bai.slice().sort((a, b) => a - b), m.ma + ": các bài theo thứ tự");
    for (let b = bai[0]; b <= bai[bai.length - 1]; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length === 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  // hai câu tự luận ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận (như tests/toan10-gk1.js)
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.length === 2 && m.kho.filter((q) => q.type === "essay").length === 2 && oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/^Trình bày lời giải\./.test(q.q), "câu tự luận mở đầu bằng lời dặn"));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const dai = mc.filter((q) => q.o[0].length > Math.max(...q.o.slice(1).map((o) => o.length))), nganNhat = mc.filter((q) => q.o[0].length < Math.min(...q.o.slice(1).map((o) => o.length))), le = dai.length + nganNhat.length;
  assert.ok(le * 3 <= mc.length && le * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất ở ${dai.map((q) => ten.get(q)).join(", ")}, ngắn nhất ở ${nganNhat.map((q) => ten.get(q)).join(", ")} trong ${mc.length} câu`);
  m.le = le + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= oTL.length);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  assert.equal(cuaKho.size, m.kho.length, m.ma + ": câu trong kho không trùng nhau");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = file.map((q) => ({ q, k: goc(q.q) }));
  m.kho.forEach((q) => { const cung = deBai.filter((e) => e.k === goc(q.q)); assert.equal(cung.length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)); });
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của các
   file KHTN 6–9 (lực, an toàn điện, tốc độ, nguyên tử, bảng tuần hoàn, liên kết), Vật lí, Hoá học 11, 12 (cả câu “Lớp 10 · …” của đề thi thử)
   hay kho khác của Vật lí, Hoá học 10 và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp
   của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến chữ số thập phân thứ hai", "trình bày lời giải", "bỏ qua sức cản của không khí", "bao nhiêu", "sau đây",
    "đồ thị vận tốc – thời gian", "đồ thị độ dịch chuyển – thời gian", "cấu hình electron", "nguyên tử khối trung bình", "số hiệu nguyên tử", "bảng tuần hoàn", "oxide cao nhất", "chuyển động thẳng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-khtn.js", "7-khtn.js", "8-khtn.js", "9-khtn.js", "10-vatli.js", "10-hoahoc.js", "11-vatli.js", "11-hoahoc.js", "12-vatli.js", "12-hoahoc.js"], cuaPhien = new Set(MON.flatMap((m) => [...m.DE, m.pool.id]));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && !cuaPhien.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")} | ${p.q.q.slice(0, 160)}`); }); }));
  // đã xem (Phiên N10-gk1-vatli-hoahoc): câu KHTN 7 hỏi vì sao helium có 2 electron lớp ngoài cùng mà vẫn ở nhóm VIIIA; hh2#17 suy ra nguyên tố đứng ngay
  // dưới neon.
  const GAN_DA_XEM = ["hh2#17 ~ khtn7-ck1-de2"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- so với kho cuối kì I cùng môn ----------
   Câu cùng chủ đề không trùng đề bài, không trùng đáp án (kể cả đáp án số cùng đơn vị); đề bài không có chuỗi 6 từ nào trùng đề bài của kho
   cuối kì I (Rút ra N9-gk1-toan). */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const trung = [];
  MON.forEach((m) => m.kho.forEach((q) => {
    m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung.push(at + "đề bài trùng");
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    });
    m.ck1.forEach((p) => { const s = " " + khongDau(p.q) + " ", c6 = chuoi(q.q, 6).filter((c) => s.includes(" " + c + " ")); if (c6.length) trung.push(ten.get(q) + " ~ " + ten.get(p) + ": chuỗi 6 từ của đề bài: " + c6.join(" | ")); });
  }));
  assert.deepEqual(trung, [], "câu trùng câu của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đề “Ôn chủ đề” rút chung câu cùng chủ đề của
   kho này và kho cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “50 N”; từ hai chữ số, hoặc số thập phân)
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính hay trước “±”) cùng đơn vị: không
   được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa
   chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh
   sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:°C|°|g\\/mol|g\\/cm³|km\\/h|m\\/s²|m\\/s|mol|kg|km|cm³|cm|giờ|phút|pm|amu|N|g|m|s|%|V|L|Ω)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−±:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([
"độ dịch chuyển", "hiệu điện thế", "có sai số", "sai số tỉ", "số tỉ đối", "so với bờ", "gia tốc của", "nhanh dần đều", "theo phương ngang", "với vận tốc", "có vận tốc", "vận tốc của", "tốc của xe",
  "mức năng lượng", "nguyên tử khối", "tử khối trung", "khối trung bình", "phân lớp 3s", "ở phân lớp", "electron ở phân", "chu kì 2", "kì 2 nhóm", "lớp ngoài cùng", "trong hạt nhân"]);
const NOTES = MON.flatMap((m) => [...new Set(m.DE.map((id) => bank(id).note))].map((s, i) => { const o = { q: m.ki + "-note" + (i + 1), x: s, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; }));
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = new Set(m.kho), on = m.kho.concat(m.ck1.filter((q) => m.CHU_DE.includes(q.topic))).filter((q) => q.type !== "essay");
  const r2 = doLo(on, Object.assign({}, m.ck1M, m.M), (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay.has(p) !== cuaKhoNay.has(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLoCD.join("\n") + "\nĐáp án bằng số:\n" + lo.concat(loCD).join("\n"));
// đã xem (Phiên N10-gk1-vatli-hoahoc): “Z = 8” ở hh2#8, hh2#10 là số hiệu nguyên tử của oxygen mà đề cho, không nói oxygen cùng nhóm với nguyên
// tố nào; hh1#14 nói Mendeleev xếp “các nguyên tố đã biết” theo khối lượng nguyên tử, không nói nhờ đâu ông dự đoán được tính chất của gallium.
const DA_XEM = ["hh2#8 → hh1#17: z = 8", "hh2#10 → hh1#17: z = 8"];
const DA_XEM_CHU_DE = ["hh1#14 → ck1-hhr#6: nguyên tố đã", "hh1#14 → ck1-hhr#6: tố đã biết"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 120 s”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Câu hỏi nào sau đây thuộc phạm vi"), khacH = tim("Bắn chùm hạt α vào");
  assert.deepEqual(thuLo([tim("gọi điện báo quên sách"), gia(khac, "Ví dụ t = 120 s.")]), ["120 s"]);
  assert.deepEqual(thuLo([tim("gọi điện báo quên sách"), gia(khac, "Ví dụ d = 120 m.")]), []);
  assert.deepEqual(thuLo([tim("Silver (bạc) trong tự nhiên"), gia(khacH, "Nguyên tử khối trung bình là 107,96.")]), ["107,96 "]);
  assert.ok(thuLo([tim("Trong không khí, vật nào sau đây khi rơi"), gia(khac, "Quả sấu chín rụng xuống sân.")]).includes("quả sấu chín"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const muc = tatCa.map((q) => [ten.get(q), chu(q)]).concat(MON.flatMap((m) => m.DE.map((id) => ["lời dặn " + id, [bank(id).note]])));
  const bao = (k) => muc.flatMap(([t, ds]) => ds.flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${t}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho khác cùng file và câu riêng của các
   đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 10 giữa kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  `câu chấm tự động mỗi chủ đề: ${m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình; " + soPhep + " phép tính trong lời giải, " + soCH + " cấu hình electron, " + soHat + " kí hiệu nguyên tử đã soát lại.");
console.log("MATH OK");
