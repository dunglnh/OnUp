// Kiểm tra ngân hàng Vật lí 12 và Hoá học 12 giữa kì I của Phiên N12-gk1-vatli-hoahoc (data/banks/12-vatli.js, data/banks/12-hoahoc.js:
// mỗi môn hai đề cố định và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc12-ck1.js,
// tests/vatli-hoahoc12-ck2.js. Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính hoặc có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của
// đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí: định luật I của nhiệt động lực học, cơ năng chuyển thành nội năng, công thắng ma sát, đổi nhiệt độ Fahrenheit – Celsius – Kelvin,
// nhiệt lượng theo nhiệt dung riêng, cân bằng nhiệt (cả nước đá tan một phần), nhiệt nóng chảy riêng, nhiệt hoá hơi riêng, công suất, hiệu
// suất; đồ thị nhiệt độ theo thời gian trên lưới đọc lại bằng code (gốc O, lưới đều, số ở trục đúng vạch, tên trục; đỉnh của đường ở vạch
// thời gian, đoạn nằm ngang đúng nhiệt độ nóng chảy, nhiệt độ sôi ghi ở đề), nhiệt kế tự làm (vạch A, B, mực chất lỏng M; độ dài ghi trong
// hình tỉ lệ với khoảng cách giữa các vạch).
// Hoá học: tính theo phương trình hoá học (nguyên tử khối đề cho, đúng bảng; hệ số đọc từ phương trình trong đề hoặc lời giải), hiệu suất,
// xà phòng hoá chất béo, thuỷ phân ester, lên men glucose, thuỷ phân saccharose, tinh bột, cellulose, amine, amino acid, peptide tác dụng
// với acid và base, số đồng phân, số liên kết peptide. Mọi phương trình hoá học trong câu Hoá học cân bằng cả nguyên tố và điện tích (cả
// phương trình thuỷ phân polymer có hệ số n). Câu trả lời bằng số, câu có hình, câu tự luận nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; tên chất như sách, không có
// tên kiểu cũ; dấu thanh kiểu sách “hoá”, “thuỷ”; đơn vị như sách: J/kg.K, °C), lời dặn của đề (phạm vi, số câu mỗi phần theo ma trận,
// câu nhắc trường kiểm tra rộng hơn, không có câu về đề chung của Sở: Thông tư 89/2026 chỉ áp dụng cuối kì), môn và lịch thi, mức độ và ma
// trận 10 – 8 – 7 (chủ đề theo tên bài và thứ tự của sách, đối chiếu mục lục trong README của cuốn ở OnUp-Book, đúng chữ chủ đề của kho
// cuối kì I cùng môn; hai đề cố định chia đúng ma trận), dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp
// kiểu Đ/S, mỗi đề ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa
// chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề, rút thử nhiều lần (đúng ma trận; đã làm hết một đề cố định thì không rút lại câu của đề đó), mỗi chủ đề có từ 10 câu chấm
// tự động trong mọi kho của môn (đề “Ôn chủ đề” rút 10 câu), đề bài không trùng. So với các kho khác cùng file (cuối kì I, giữa kì II,
// cuối năm, thi thử tốt nghiệp): đề bài không gần trùng (cặp hai âm tiết chung); với kho cuối kì I cùng môn: đề bài không có chuỗi 6 từ
// nào trùng, câu cùng chủ đề không trùng đáp án. Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và với lời dặn (đã xem ghi ở DA_XEM),
// giữa câu cùng chủ đề của kho này và kho cuối kì I (đề “Ôn chủ đề” rút chung; đã xem ghi ở DA_XEM_CHU_DE). Có sách ở ../OnUp-Book thì
// so mọi trường chữ với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với
// câu của mọi kho khác, cả kho khác cùng file và câu riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc12-gk1.js → in MATH OK.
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

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   PHAN: các phần của phạm vi (chia hết số câu của ma trận); BAI: chủ đề theo tên bài của sách (số bài để chia phần, đối chiếu mục
   lục); sau: câu của lời dặn nhắc trường kiểm tra rộng hơn; PHAM_VI: chữ của môn trong phạm vi kì thi gk1-l12. */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-12", ki: "vl",
    DAU: "Vật lí 12, Chương I Vật lí nhiệt (Bài 1–7).",
    PHAN: [["Chương I Vật lí nhiệt (Bài 1–7)", 1, 7]],
    sau: "Trường kiểm tra đến Bài 8–10 (khí lí tưởng) thì ôn thêm đề cuối kì I.",
    PHAM_VI: "Vật lí: Bài 1–7 (vật lí nhiệt; trường kiểm tra đến Bài 8–10 thì xem đề cương của trường).",
    BAI: [["Cấu trúc của chất. Sự chuyển thể", 1], ["Nội năng. Định luật I của nhiệt động lực học", 2], ["Nhiệt độ. Thang nhiệt độ – nhiệt kế", 3],
      ["Nhiệt dung riêng", 4], ["Nhiệt nóng chảy riêng", 5], ["Nhiệt hoá hơi riêng", 6]] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-12", ki: "hh",
    DAU: "Hoá học 12, Bài 1–11: ",
    PHAN: [["Chương 1 Ester – Lipid, Chương 2 Carbohydrate (Bài 1–7)", 1, 7], ["Chương 3 Hợp chất chứa nitrogen (Bài 8–11)", 8, 11]],
    sau: "Trường chỉ kiểm tra Chương 1–2 thì bỏ qua các câu Bài 8–10.",
    PHAM_VI: "Hóa học: Bài 1–11 (Chương 1–3; trường chỉ kiểm tra Chương 1–2 thì xem đề cương của trường).",
    BAI: [["Ester – Lipid", 1], ["Xà phòng và chất giặt rửa", 2], ["Giới thiệu về carbohydrate. Glucose và fructose", 4], ["Saccharose và maltose", 5],
      ["Tinh bột và cellulose", 6], ["Amine", 8], ["Amino acid và peptide", 9], ["Protein và enzyme", 10]] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "12-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "12-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "12-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(pool.title, m.ten + " 12 · Giữa kì I · Đề ngẫu nhiên", pool.id + ": tên đề");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "12-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.equal(m.kho.filter((q) => q.src === pool.id).length, 0, m.ma + ": đề ngẫu nhiên không có câu riêng");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 12 && b.minutes === 45 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, 45 phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 12 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn: cùng chữ chủ đề (đề “Ôn chủ đề” rút chung), để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "12-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  p.questions.forEach((q) => { const i = p.pool.from.indexOf(q.src); ten.set(q, "ck1-" + m.ki + (i + 1) + "#" + (bank(q.src).questions.findIndex((x) => x.q === q.q) + 1)); });
  m.CHU_DE = m.BAI.map((b) => b[0]);
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 12, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l12");
  assert.ok(ev && ev.grades.includes(12) && ev.subjects.includes("Vật lí") && ev.subjects.includes("Hóa học"), "có kì thi gk1-l12 với hai môn");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l12"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l12 ghi “" + m.PHAM_VI + "”");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, luỹ thừa của 10 viết “2,26 · 10⁶”. */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?(?: · 10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?";
const val = (s) => {
  const m = /^([−-]?\d{1,3}(?: \d{3})*(?:,\d+)?)(?: · 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$/.exec(String(s).trim());
  assert.ok(m, "không đọc được số “" + s + "”");
  const e = m[2] ? +[...m[2]].map((c) => (c === "⁻" ? "-" : SUP.indexOf(c))).join("") : 0;
  return +m[1].replace(/ /g, "").replace("−", "-").replace(",", ".") * 10 ** e;
};
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so("Cho # g", s) → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b)); // sai số tương đối
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"; vnf giữ đủ d chữ số thập phân (4 → "4,0")
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const vnf = (x, d) => { const [a, b] = Math.abs(x).toFixed(d).split("."); return (x < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const supS = (n) => (n < 0 ? "⁻" : "") + String(Math.abs(n)).split("").map((c) => SUP[+c]).join("");
const sci = (x, d) => { let e = Math.floor(Math.log10(Math.abs(x))), m = +(x / 10 ** e).toFixed(d); if (Math.abs(m) >= 10) { m /= 10; e++; } return vnf(m, d) + " · 10" + supS(e); };
// số ghi trong chữ (làm tròn đến chữ số cuối đã ghi) khớp giá trị tính được
const khopSo = (chu, x) => {
  const m = /^([−-]?[\d ]+)(?:,(\d+))?(?: · 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$/.exec(chu.trim()), e = m[3] ? val("1 · 10" + m[3]) : 1;
  return Math.abs(val(chu) - x) <= (0.5 * e) / 10 ** (m[2] ? m[2].length : 0) + 1e-12 * Math.abs(x);
};
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
/* Đồ thị trên lưới (như tests/vatli-hoahoc12-ck1.js): hai trục màu ink nét 1,5 gặp nhau ở gốc O (chữ O cạnh gốc), đầu trục có mũi tên;
   đường lưới màu line cách đều theo từng chiều, bắt đầu từ trục; số ở trục ngang ngay dưới một đường lưới dọc, số ở trục đứng ngay trái
   một đường lưới ngang, giá trị tỉ lệ với khoảng cách tới gốc; tên trục “τ (phút)”, “t (°C)”; đường biểu diễn là một polyline màu acc nét
   2,5. Trả về tên hai trục và các đỉnh của đường (theo giá trị). */
const docLuoi = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), sx = (v) => v.map(Number).sort((a, b) => a - b);
  const doc = sx(L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => l.x1)), ngang = sx(L.filter((l) => l.stroke === "line" && l.y1 === l.y2).map((l) => l.y1));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5"), tx = truc.filter((l) => l.y1 === l.y2), ty = truc.filter((l) => l.x1 === l.x2);
  assert.ok(tx.length === 1 && ty.length === 1, at + ": một trục ngang, một trục đứng");
  const O = [+ty[0].x1, +tx[0].y1];
  assert.ok(+tx[0].x1 === O[0] && +ty[0].y1 === O[1] && +tx[0].x2 > O[0] && +ty[0].y2 < O[1], at + ": hai trục đi từ gốc O sang phải, lên trên");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.some((p) => p[1] === O[1] && p[0] > +tx[0].x2) && dau.some((p) => p[0] === O[0] && p[1] < +ty[0].y2), at + ": đầu hai trục có mũi tên");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 22), at + ": chữ O ở gốc");
  const bx = doc[0] - O[0], by = O[1] - ngang[ngang.length - 1];
  doc.forEach((x, i) => assert.ok(Math.abs(x - O[0] - (i + 1) * bx) < 0.06, at + ": lưới đều theo chiều ngang"));
  ngang.slice().reverse().forEach((y, j) => assert.ok(Math.abs(O[1] - y - (j + 1) * by) < 0.06, at + ": lưới đều theo chiều đứng"));
  const soX = T.filter((t) => /^\d+$/.test(t.t) && t.at[1] > O[1]), soY = T.filter((t) => /^\d+$/.test(t.t) && t.at[0] < O[0]);
  assert.ok(soX.length >= 3 && soY.length >= 3, at + ": trục có số");
  soX.forEach((t) => assert.ok(doc.some((x) => Math.abs(x - t.at[0]) < 0.06) && t.anchor === "middle", at + ": số " + t.t + " ở trục ngang đúng một vạch lưới"));
  soY.forEach((t) => assert.ok(ngang.some((y) => Math.abs(y - (t.at[1] - 5)) < 0.06) && t.anchor === "end", at + ": số " + t.t + " ở trục đứng đúng một vạch lưới"));
  const kx = +soX[0].t / (soX[0].at[0] - O[0]), ky = +soY[0].t / (O[1] - (soY[0].at[1] - 5));
  soX.forEach((t) => assert.ok(gan(+t.t, kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(+t.t, ky * (O[1] - (t.at[1] - 5)), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const V = (p) => [(p[0] - O[0]) * kx, (O[1] - p[1]) * ky];
  const tenTruc = T.filter((t) => /^(?:τ \(phút\)|t \(°C\))$/.test(t.t));
  const tenX = tenTruc.filter((t) => t.at[1] > O[1]), tenY = tenTruc.filter((t) => t.at[1] < O[1]);
  assert.ok(tenX.length === 1 && tenY.length === 1 && tenTruc.length === 2, at + ": tên hai trục");
  const pl = tags(svg, "polyline").filter((p) => p.stroke === "acc" && p["stroke-width"] === "2.5");
  assert.equal(pl.length, 1, at + ": một đường biểu diễn");
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, net: pts(pl[0].points).map(V), buocX: bx * kx };
};
/* Đồ thị nhiệt độ t theo thời gian τ: trục ngang τ (phút), trục đứng t (°C); đỉnh đầu ở τ = 0, mọi đỉnh ở một vạch lưới thời gian, thời
   gian tăng dần. Đoạn nằm ngang ở nhiệt độ T (nóng chảy, sôi; đọc từ đề, sai số do làm tròn toạ độ dưới 0,5 °C) có đúng một đoạn; trước
   nó nhiệt độ tăng lên tới T. Trả về [τ đầu, τ cuối] của đoạn nằm ngang. */
const docNhietDo = (svg, at) => {
  const g = docLuoi(svg, at);
  assert.ok(g.x === "τ (phút)" && g.y === "t (°C)", at + ": trục τ (phút), t (°C)");
  assert.ok(g.net[0][0] === 0, at + ": đường bắt đầu ở τ = 0");
  g.net.forEach((p, i) => { assert.ok(gan(p[0] / g.buocX, Math.round(p[0] / g.buocX), 1e-9) || p[0] === 0, at + ": đỉnh của đường ở vạch lưới thời gian"); if (i) assert.ok(p[0] > g.net[i - 1][0], at + ": thời gian tăng dần"); });
  g.ngang = (T) => {
    const k = g.net.map((p, i) => i).filter((i) => i + 1 < g.net.length && Math.abs(g.net[i][1] - T) < 0.5 && Math.abs(g.net[i + 1][1] - T) < 0.5);
    assert.equal(k.length, 1, at + ": một đoạn nằm ngang ở " + T + " °C");
    const i = k[0];
    assert.ok(i > 0 && g.net[i - 1][1] < T - 0.5, at + ": trước đoạn nằm ngang, nhiệt độ tăng lên tới " + T + " °C");
    assert.ok(i + 2 >= g.net.length || g.net[i + 2][1] > T + 0.5, at + ": sau đoạn nằm ngang, nhiệt độ tăng");
    return [Math.round(g.net[i][0]), Math.round(g.net[i + 1][0])];
  };
  return g;
};
/* Nhiệt kế tự làm: ba vạch ngang màu ink nét 1,5 cắt ống, chữ đậm A, B, M ngay bên phải vạch; cột chất lỏng (hình chữ nhật màu acc) có
   đỉnh đúng vạch M; mỗi độ dài ghi trong hình (“16,0 cm”) đứng cạnh giữa một đoạn đo thẳng đứng màu muted nối hai vạch. Mọi độ dài ghi
   tỉ lệ với khoảng cách giữa hai vạch trong hình. Trả về độ dài theo tên hai vạch (AB, AM…). */
const docNhietKe = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), vach = {};
  ["A", "B", "M"].forEach((v) => {
    const c = T.filter((t) => t.t === v && t.b); assert.equal(c.length, 1, at + ": một chữ đậm " + v);
    const l = L.filter((x) => x.stroke === "ink" && x["stroke-width"] === "1.5" && x.y1 === x.y2 && Math.abs(+x.y1 - (c[0].at[1] - 5)) < 0.06 && +x.x2 < c[0].at[0]);
    assert.equal(l.length, 1, at + ": vạch " + v + " ngay bên trái chữ " + v); vach[v] = +l[0].y1;
  });
  const cot = tags(svg, "rect").filter((r) => r.fill === "acc");
  assert.ok(cot.length === 1 && Math.abs(+cot[0].y - vach.M) < 0.06, at + ": đỉnh cột chất lỏng ở vạch M");
  assert.ok(vach.A > vach.M && vach.M > vach.B, at + ": M nằm giữa A (dưới) và B (trên)");
  const ra = {}, tiLe = [];
  T.filter((t) => / cm$/.test(t.t)).forEach((t) => {
    const d = L.filter((l) => l.stroke === "muted" && l.x1 === l.x2 && !l["stroke-dasharray"] && Math.abs((+l.y1 + +l.y2) / 2 - (t.at[1] - 5)) < 0.06 && Math.abs(+l.x1 - t.at[0]) < 20);
    assert.equal(d.length, 1, at + ": “" + t.t + "” đứng cạnh một đoạn đo");
    const hai = ["A", "B", "M"].filter((v) => [+d[0].y1, +d[0].y2].some((y) => Math.abs(y - vach[v]) < 0.06));
    assert.equal(hai.length, 2, at + ": đoạn đo “" + t.t + "” nối hai vạch");
    const x = val(t.t.replace(/ cm$/, "")); ra[hai.join("")] = x; tiLe.push(x / Math.abs(vach[hai[0]] - vach[hai[1]]));
  });
  assert.ok(tiLe.length >= 2 && tiLe.every((k) => gan(k, tiLe[0], 1e-9)), at + ": các độ dài ghi tỉ lệ với khoảng cách trong hình");
  chuHinh(svg, at);
  return ra;
};

/* ---------- hoá học: công thức (chữ số dưới dòng), khối lượng mol, phương trình (cả ion, hệ số n) ---------- */
// "(C₆H₁₀O₅)ₙ" với n cho trước → { C: 6n, H: 10n, O: 5n }; "[H]" là một nguyên tử H
const congThuc = (f, n = 1) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")" && f[i] !== "]") {
      let part;
      if (f[i] === "(" || f[i] === "[") { const dong = f[i] === "(" ? ")" : "]"; i++; part = doc(); assert.equal(f[i], dong, "thiếu " + dong + " trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += f[i++];
      let nhan = k ? +[...k].map((c) => SUB.indexOf(c)).join("") : 1;
      if (f[i] === "ₙ") { nhan *= n; i++; }
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * nhan));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108 };
const KL = (f, nt = NTK) => Object.entries(congThuc(f)).reduce((s, [e, c]) => { assert.ok(e in nt, "thiếu nguyên tử khối của " + e + " (" + f + ")"); return s + nt[e] * c; }, 0);
const LOAI = "(?:\\d+n?|n)?(?:\\[[A-Z][a-z]?\\]|\\(?[A-Z][A-Za-z₀-₉ₙ()]*)(?:[²³]?[⁺⁻])?";
const PT = new RegExp(`${LOAI}(?: \\+ ${LOAI})* (?:→|⇌) ${LOAI}(?: \\+ ${LOAI})*`, "gu");
const loai = (t) => { const m = /^(\d*)(n?)(.+?)([²³]?)([⁺⁻]?)$/u.exec(t.trim()); assert.ok(m, "không đọc được chất " + t);
  return { k: m[1] ? +m[1] : 1, n: !!m[2], f: m[3], ten: m[3] + m[4] + m[5], q: m[5] ? (m[5] === "⁺" ? 1 : -1) * (m[4] ? SUP.indexOf(m[4]) : 1) : 0 }; };
const tach = (pt) => pt.split(/ (?:→|⇌) /).map((v) => v.split(" + ").map(loai));
const canBang = (pt) => [2, 5].every((n) => {
  const [a, b] = tach(pt).map((v) => { const o = {}; let q = 0; v.forEach((s) => { const k = s.k * (s.n ? n : 1); Object.entries(congThuc(s.f, n)).forEach(([e, c]) => (o[e] = (o[e] || 0) + k * c)); q += k * s.q; }); return { o, q }; });
  return a.q === b.q && [...new Set([...Object.keys(a.o), ...Object.keys(b.o)])].every((e) => a.o[e] === b.o[e]);
});
// hệ số của chất (tên kèm điện tích) trong phương trình; tính số mol chất y từ số mol chất x
const heSo = (pt, ten_) => { const c = tach(pt).flat().filter((v) => v.ten === ten_); assert.equal(c.length, 1, ten_ + " có đúng một lần trong " + pt); return c[0].k; };
const molTheoPT = (pt, x, nx, y) => (nx * heSo(pt, y)) / heSo(pt, x);
const ptCua = (q, x, y) => { const p = [...new Set((q.q + " | " + q.x).match(PT) || [])].filter((s) => [x, y].every((c) => tach(s).flat().some((v) => v.ten === c)));
  assert.equal(p.length, 1, "đề hoặc lời giải có đúng một phương trình chứa " + x + " và " + y); return p[0]; };
// nguyên tử khối đề cho: “(Cho H = 1, C = 12, O = 16.)”; phải đúng bảng nguyên tử khối
const ntDe = (q) => { const m = /\(Cho ([^)]*)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {};
  [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };

/* ---------- các câu cần tính ----------
   id: đề chứa câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn); has: đoạn chữ của đề; right(q): đáp án tính bằng code (câu đúng/sai 4 ý:
   mảng, null ở ý không tính được); essay(q): câu tự luận so với thang chấm và đáp số. */
// ΔU = A + Q của một trường hợp nói bằng lời: “bị nén bởi công 50 J” (A > 0), “sinh công 50 J” (A < 0), “toả ra nhiệt lượng 50 J” (Q < 0),
// “thu (thêm) nhiệt lượng 50 J” (Q > 0)
const dUCua = (s) => { let A = 0, Q = 0, m;
  if ((m = /bị nén bởi công (\d+) J/.exec(s))) A = +m[1]; if ((m = /sinh công (\d+) J/.exec(s))) A = -m[1];
  if ((m = /toả ra nhiệt lượng (\d+) J/.exec(s))) Q = -m[1]; if ((m = /thu (?:thêm )?nhiệt lượng (\d+) J/.exec(s))) Q = +m[1];
  assert.ok(A || Q, "không đọc được công, nhiệt lượng: " + s); return A + Q; };
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "Nội năng của một lượng khí không thay đổi trong trường hợp nào", right: (q) => {
    const k = q.o.filter((o) => dUCua(o) === 0); assert.equal(k.length, 1, "đúng một trường hợp có ΔU = 0");
    const con = q.o.filter((o) => o !== k[0]).map(dUCua); coX(q, "ΔU = " + vn(con[0]) + " J, ΔU = " + vn(con[1]) + " J và ΔU = " + vn(con[2]) + " J"); return k[0]; } },
  { id: "vl1", has: "nén nhanh khí trong một xi lanh kim loại", right: (q) => {
    const [A] = so(q.q, "công # J"), [con] = so(q.q, "chỉ còn lớn hơn lúc chưa nén # J"), dU = con - A;
    assert.ok(/lúc nén khí chưa kịp toả nhiệt/.test(q.q) && dU < 0, "nén không toả nhiệt, sau đó chỉ toả nhiệt"); coX(q, vn(A) + " − " + vn(con) + " = " + vn(-dU) + " (J)"); return -dU; } },
  { id: "vl1", has: "Mài lưỡi dao trên hòn đá mài ướt", right: (q) => {
    const [s] = so(q.q, "đẩy dao đi # m"), [F] = so(q.q, "lực ma sát trung bình # N"), [n_] = so(q.q, "Sau # lượt"), [pc] = so(q.q, "nhận #% công"), [Q] = so(q.q, "nhiệt lượng # J"), A = F * s * n_, Ad = (A * pc) / 100;
    coX(q, vn(F) + " · " + vnf(s, 2) + " · " + vn(n_) + " = " + vn(A) + " (J)", "A = " + vn(pc / 100) + " · " + vn(A) + " = " + vn(Ad) + " (J)", "ΔU = A + Q = " + vn(Ad) + " − " + vn(Q) + " = " + vn(Ad - Q) + " (J)");
    assert.deepEqual(q.o.slice(1).map((o) => so(o, "# J")[0]), [Ad, Ad + Q, A - Q], "ba lựa chọn sai là ba lỗi hay gặp"); return vn(Ad - Q) + " J"; } },
  { id: "vl1", has: "thang Fahrenheit", right: (q) => {
    const [F1, F2] = so(q.q, "trong ngày là # °F, cao nhất là # °F"), [a, b] = so(q.q, "t(°F) = # + #t(°C)"), t = (F) => (F - a) / b;
    [F1, F2].forEach((F) => coX(q, "(" + vn(F) + " − " + vn(a) + ") : " + vn(b) + " + 273 = " + vn(t(F) + 273) + " (K)")); return t(F2) - t(F1); } },
  { id: "vl1", has: "nhiệt dung riêng của dầu ăn", essay: (q) => {
    const [m1, m2] = so(q.q, "đun # kg dầu ăn và # kg nước"), [dtN, dtD] = so(q.q, "Nước nóng thêm # °C, dầu ăn nóng thêm # °C"), [cN] = so(q.q, "nhiệt dung riêng của nước là # J/kg.K");
    assert.equal(m1, m2, "hai cốc cùng khối lượng chất lỏng"); assert.ok(/hai bếp điện giống nhau trong cùng/.test(q.q), "hai bếp giống nhau, đun cùng thời gian");
    const Q = m2 * cN * dtN, c = Q / (m1 * dtD);
    assert.ok(dtD > dtN && /b\) Thật ra mỗi cốc cũng nóng lên/.test(q.q) && /nhỏ hơn 1 800 J\/kg\.K/.test(q.x), "ý b: cốc đựng chất nóng thêm nhiều hơn thu nhiều nhiệt lượng hơn, nên c thật nhỏ hơn"); coThang(q, "nhỏ hơn, vì cốc đựng dầu nóng thêm nhiều hơn");
    coThang(q, "= " + vn(Q) + " J", vnf(m1, 2) + " · c · " + vn(dtD) + " = " + vn(m1 * dtD) + "c", "c = " + vn(Q) + " : " + vn(m1 * dtD) + " = " + vn(c) + " J/kg.K"); assert.equal(dapSo(q), "c = " + vn(c) + " J/kg.K."); } },
  { id: "vl1", has: "Trong lò của một xưởng kim hoàn", right: (q) => {
    const [m, tnc] = so(q.q, "xưởng kim hoàn, # kg bạc vừa nóng tới # °C"), [P] = so(q.q, "nhiệt lượng # J"), [lam] = so(q.q, "nóng chảy riêng của bạc là # J/kg"), Q = lam * m;
    const [qa] = so(q.o[0], "thêm nhiệt lượng # kJ"), [ph, tb] = so(q.o[1], "Sau # phút nữa, bạc trong lò đã nóng hơn # °C"), [m2, ph2] = so(q.o[2], "Nếu khối bạc có khối lượng # kg thì nó chảy lỏng hết sau gần # phút"), giay = (lam * m2) / P;
    // ý c dùng thời gian của khối bạc trong đề cho khối nặng hơn: “gần n phút” là kém n phút dưới nửa phút
    const gan1 = (s, p) => s < p * 60 && s > p * 60 - 30; assert.ok(gan1(Q / P, ph2) && gan1(giay, 5)); coX(q, vn(lam * m2) + " J, mỗi giây nhận " + vn(P) + " J thì mất " + vn(giay) + " s, tức gần 5 phút");
    assert.ok(tb === tnc && /nội năng của bạc lớn hơn/.test(q.o[3])); coX(q, "Q = λm = " + sci(lam, 2) + " · " + vnf(m, 2) + " = " + vn(Q) + " (J)", vn(P) + " · 60 = " + vn(P * 60) + " (J)");
    return [gan(qa * 1000, Q), P * 60 * ph > Q, gan1(giay, ph2), true]; } },
  { id: "vl1", has: "kg thiếc theo thời gian", right: (q) => {
    const g = docNhietDo(q.svg, "đồ thị thiếc"), [m] = so(q.q, "đồ thị nhiệt độ t của # kg thiếc"), [tnc] = so(q.q, "Thiếc nóng chảy ở # °C"), [lam] = so(q.q, "nhiệt nóng chảy riêng của thiếc là # J/kg");
    const [a, b] = g.ngang(tnc), t = (b - a) * 60, Q = lam * m;
    coX(q, "τ = " + a + " phút đến τ = " + b + " phút", "trong " + (b - a) + " phút = " + vn(t) + " s", "Q = λm = " + vnf(lam / 1e5, 2) + " · 10⁵ · " + vnf(m, 2) + " = " + vn(Q) + " (J)", vn(Q) + " : " + vn(t) + " = " + vn(Q / t) + " (J)");
    return Q / t; } },
  { id: "vl1", has: "kg nước trong một ấm điện", right: (q) => {
    const g = docNhietDo(q.svg, "đồ thị ấm nước"), [m] = so(q.q, "đồ thị nhiệt độ t của # kg nước"), [c, L] = so(q.q, "lần lượt là # J/kg.K và # J/kg");
    const [a, b] = g.ngang(100), t0 = g.net[0][1], Q1 = m * c * (100 - t0), P = Q1 / (a * 60);
    const [ta, qa] = so(q.o[0], "Trong # phút đầu, nước nhận nhiệt lượng # kJ"), [pb] = so(q.o[1], "nhiệt lượng # J"), md = /có khoảng (.+) kg nước hoá hơi/.exec(q.o[3])[1];
    assert.equal(ta, a, "ý a nói khoảng thời gian nước nóng lên"); assert.ok(/sôi ở nhiệt độ cao hơn 100 °C/.test(q.o[2]));
    coX(q, "từ " + vn(t0) + " °C lên 100 °C trong " + a + " phút đầu", "τ = " + a + " phút đến τ = " + b + " phút", "= " + vn(Q1) + " (J)", vn(Q1) + " : " + vn(a * 60) + " = " + vn(P) + " (J)");
    return [gan(qa * 1000, Q1), gan(pb, P), false, khopSo(md, (P * (b - a) * 60) / L)]; } },
  { id: "vl1", has: "Để thu hồi ethanol", right: (q) => {
    const [m, t1, t2] = so(q.q, "đun # kg ethanol lỏng từ # °C tới nhiệt độ sôi # °C"), [Qk] = so(q.q, "tổng nhiệt lượng cần cung cấp là # kJ"), [c] = so(q.q, "nhiệt dung riêng của ethanol lỏng là # J/kg.K");
    const Q1 = m * c * (t2 - t1), Q2 = Qk * 1000 - Q1; assert.ok(/Để 1 kg ethanol đang ở 78 °C hoá hơi hết/.test(q.q) && q.unit === "kJ");
    coX(q, "Q₁ = mcΔt = " + vnf(m, 1) + " · " + vn(c) + " · " + vn(t2 - t1) + " = " + vn(Q1) + " (J)", "Q₂ = " + vn(Qk * 1000) + " − " + vn(Q1) + " = " + vn(Q2) + " (J)", "L = " + sci(Q2 / m, 1) + " J/kg"); return Q2 / m / 1000; } },
  // câu mới không có số ở đáp án nhưng phải tính mới chọn được
  { id: "vl1", has: "viên bi sắt nhỏ có nhiệt độ", right: (q) => {
    const [bi, nh, n_] = so(q.q, "viên bi sắt nhỏ có nhiệt độ # K, khối nhôm lớn có nhiệt độ # K, xô nước có nhiệt độ # °C"), T = n_ + 273, chieu = (x, t) => (t > T ? "từ " + x + " sang nước" : "từ nước sang " + x);
    assert.ok(bi !== T && nh !== T && nh > n_, "khối nhôm: số đo lớn hơn số đo của nước nhưng nhiệt độ thấp hơn"); coX(q, "T = " + vn(n_) + " + 273 = " + vn(T) + " (K)"); return chieu("viên bi", bi) + " và " + chieu("khối nhôm", nh); } },
  { id: "vl1", has: "Một khối nhôm 1,0 kg và một khối sắt", right: (q) => {
    const [m1, m2] = so(q.q, "Một khối nhôm # kg và một khối sắt # kg"), [c1, c2] = so(q.q, "Nhôm có nhiệt dung riêng # J/kg.K, sắt có nhiệt dung riêng # J/kg.K"), k = (m2 * c2) / (m1 * c1);
    coX(q, vn(m2 * c2) + " : " + vn(m1 * c1) + " = " + vn(k)); assert.ok(gan(m2 / m1, so(q.o[1], "gấp # lần")[0]) && gan(c2 / c1, 0.5) && gan(1 / k, 2 / 3), "ba lựa chọn sai là ba lỗi hay gặp"); return "lớn gấp " + vn(k) + " lần"; } },
  { id: "vl1", has: "Bốn khối nước đá, sắt, bạc, chì", right: (q) => {
    const L = [...q.q.matchAll(/(\d,\d+) · 10⁵/g)].map((x) => val(x[1])), ten_ = /Bốn khối (.+?) có khối lượng/.exec(q.q)[1].split(", "); assert.ok(L.length === 4 && ten_.length === 4);
    const t = [...q.q.matchAll(/(\d[\d ]*) °C/g)].map((x) => val(x[1])); assert.ok(t.length === 4 && t.indexOf(Math.max(...t)) !== L.indexOf(Math.max(...L)), "chất có nhiệt độ nóng chảy cao nhất không phải chất có λ lớn nhất"); return "Khối " + ten_[L.indexOf(Math.max(...L))]; } },
  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "Một động cơ điện nén khí trong xi lanh", right: (q) => {
    const [t, dU] = so(q.q, "Sau # s, nội năng của khí tăng thêm # kJ"), [q_] = so(q.q, "mỗi giây khí truyền qua thành xi lanh ra ngoài nhiệt lượng # J"), k = (dU * 1000) / t; assert.ok(/công suất nén không đổi/.test(q.q));
    coX(q, vn(dU * 1000) + " : " + t + " = " + vn(k) + " (J)", vn(k) + " + " + vn(q_) + " = " + vn(k + q_) + " (J)"); return k + q_; } },
  { id: "vl2", has: "tới móc vào một toa", right: (q) => {
    const [m1, v1, m2] = so(q.q, "Một toa tàu # tấn chạy với tốc độ # m/s tới móc vào một toa # tấn"), [v] = so(q.q, "cùng chạy với tốc độ # m/s"); assert.ok(gan(m1 * v1, (m1 + m2) * v), "số liệu đúng định luật bảo toàn động lượng");
    const W1 = 0.5 * m1 * 1000 * v1 * v1, W2 = 0.5 * (m1 + m2) * 1000 * v * v, W2s = 0.5 * m1 * 1000 * v * v; coX(q, "= " + vn(W1) + " (J)", "= " + vn(W2) + " (J)", vn(W1) + " − " + vn(W2) + " = " + vn(W1 - W2) + " (J)");
    assert.deepEqual(q.o.slice(1).map((o) => so(o, "# kJ")[0] * 1000), [W1 - W2s, W2, W1], "ba lựa chọn sai là ba lỗi hay gặp"); return vn((W1 - W2) / 1000) + " kJ"; } },
  { id: "vl2", has: "Một nhiệt kế thuỷ ngân đo được", right: (q) => {
    const [a1, b1] = so(q.q, "nhiệt kế thuỷ ngân đo được nhiệt độ từ khoảng # K đến # K"), [a2, b2] = so(q.q, "nhiệt kế rượu đo được từ khoảng # K đến # K"), [t] = so(q.q, "khoảng # °C, nên dùng"), T = t + 273;
    const hop = (a, b) => a <= T && T <= b; assert.ok(hop(a2, b2) !== hop(a1, b1), "chỉ một nhiệt kế đo được");
    return (hop(a2, b2) ? "nhiệt kế rượu" : "nhiệt kế thuỷ ngân") + ", vì " + vn(t) + " °C ứng với " + vn(T) + " K"; } },
  { id: "vl2", has: "Một bạn tự làm nhiệt kế", right: (q) => {
    const k = docNhietKe(q.svg, "nhiệt kế tự làm"); assert.ok(/vào nước đá đang tan rồi vào nước đang sôi/.test(q.q) && /vạch A và vạch B; coi đầu cột dầu dịch chuyển đều theo nhiệt độ/.test(q.q) && /nước đá đang tan \(0 °C\) đến nước sôi \(100 °C\)/.test(q.x), "A ứng với 0 °C, B ứng với 100 °C");
    const t = (k.AM / k.AB) * 100; assert.ok(/làm tròn đến hàng đơn vị/.test(q.q) && q.tol === 0.5, "dùng 273 hay 273,15 đều được"); coX(q, "AB = " + vnf(k.AB, 1) + " cm", "t = " + vnf(k.AM, 1) + " : " + vn(k.AB / 100) + " = " + vn(t) + " (°C)"); return t + 273; } },
  { id: "vl2", has: "Cung cấp nhiệt lượng 10 800 J", right: (q) => { const [Q, m] = so(q.q, "Cung cấp nhiệt lượng # J cho # kg một chất lỏng"), [t1, t2] = so(q.q, "tăng từ # °C lên # °C"); return vn(Q / (m * (t2 - t1))) + " J/kg.K"; } },
  { id: "vl2", has: "Một túi chườm chứa", right: (q) => {
    const [m, t1] = so(q.q, "chứa # kg nước ở # °C"), [td] = so(q.q, "có nhiệt độ khoảng # °C"), [cN, cC] = so(q.q, "lần lượt là # J/kg.K và khoảng # J/kg.K"), [a1, a2, qa] = so(q.o[1], "nguội từ # °C xuống # °C thì toả ra nhiệt lượng # kJ"), [b1, b2, mc] = so(q.o[2], "nguội từ # °C xuống # °C, # kg cát");
    assert.ok(a1 === t1 && b1 === a1 && b2 === a2 && mc === m && td < a2 && t1 <= 50, "cùng khoảng nhiệt độ, cùng khối lượng; nước không quá nóng"); coX(q, "= " + vn(m * cC * (b1 - b2)) + " (J)");
    return [null, gan(qa * 1000, m * cN * (a1 - a2)), cC < cN, null]; } },
  { id: "vl2", has: "Để ước lượng nhiệt độ của một lò nung", right: (q) => {
    const [m1] = so(q.q, "một viên bi thép # kg"), [m2, t2] = so(q.q, "chứa # kg nước có nhiệt độ ban đầu # °C"), [t] = so(q.q, "cân bằng nhiệt, nước có nhiệt độ # °C"), [c1, c2] = so(q.q, "của thép và của nước lần lượt là # J/kg.K và # J/kg.K");
    const Q = m2 * c2 * (t - t2); coX(q, "= " + vn(Q) + " (J)", "t − " + vn(t) + " = " + vn(Q / (m1 * c1))); return t + Q / (m1 * c1); } },
  { id: "vl2", has: "Nhiệt lượng làm tan hết 2,0 kg nước đá", right: (q) => {
    const [lD, lC] = so(q.q, "của nước đá và của chì lần lượt là # J/kg và # J/kg"), [m] = so(q.q, "làm tan hết # kg nước đá"); return "khoảng " + vnf((lD * m) / lC, 1) + " kg chì"; } },
  { id: "vl2", has: "Cho 0,40 kg nước đá ở −10 °C", essay: (q) => {
    const [m1, t1] = so(q.q, "Cho # kg nước đá ở # °C"), [m2, t2] = so(q.q, "đang chứa # kg nước ở # °C"), [c1, c2] = so(q.q, "của nước đá và của nước lần lượt là # J/kg.K và # J/kg.K"), [lam] = so(q.q, "nhiệt nóng chảy riêng của nước đá là # J/kg");
    const Qn = m2 * c2 * t2, Qd = m1 * c1 * (0 - t1), Qtan = m1 * lam, du = Qn - Qd; assert.ok(du > 0 && du < Qtan, "nước đá tan một phần");
    coThang(q, "= " + vn(Qn) + " J", "= " + vn(Qd) + " J", "= " + vn(Qtan) + " J", vn(Qn) + " − " + vn(Qd) + " = " + vn(du) + " J", vn(du) + " : (" + sci(lam, 2) + ") ≈ " + vnf(du / lam, 2) + " kg");
    assert.equal(dapSo(q), "khoảng " + vnf(du / lam, 2) + " kg."); } },
  { id: "vl2", has: "Một nồi nước được đun trên bếp điện", right: (q) => {
    const [t1, t2, ph] = so(q.q, "từ # °C đến khi bắt đầu sôi ở # °C mất # phút"), [c, L] = so(q.q, "lần lượt là # J/kg.K và # J/kg"), k = L / (c * (t2 - t1)), kq = [ph * k, (ph * L) / (c * t2), ph + ph * k, ph].map((x) => "khoảng " + vn(Math.round(x)) + " phút");
    coX(q, vn(c) + " · " + vn(t2 - t1) + " = " + vn(c * (t2 - t1)) + " (J)", "khoảng " + vnf(k, 2) + " lần"); assert.deepEqual([...q.o], kq, "ba lựa chọn sai là ba lỗi hay gặp"); return kq[0]; } },
  { id: "vl2", has: "1 g nước lỏng chiếm thể tích khoảng", right: (q) => {
    const [V1, V2] = so(q.q, "khoảng # cm³, còn 1 g hơi nước chiếm khoảng # cm³"), [k] = so(q.o[0], "gấp khoảng # lần"), d = Math.cbrt(V2 / V1); coX(q, "khoảng " + Math.round(d) + " lần"); assert.ok(k === V2 / V1 && so(q.o[3], "bình rỗng # cm³")[0] === 2 * V2);
    return [Math.abs(k / d - 1) < 0.1, null, true, false]; } },
  { id: "vl2", has: "Một máy sấy quần áo", right: (q) => {
    const [m] = so(q.q, "làm bay hơi hết # kg nước"), [L] = so(q.q, "hoá hơi riêng của nước là # J/kg"), [pc] = so(q.q, "chỉ #% điện năng"), [k] = so(q.q, "1 kWh = # J"), E = (L * m) / (pc / 100);
    coX(q, "Q = Lm = " + sci(L, 1) + " · " + vnf(m, 1) + " = " + sci(L * m, 2) + " (J)", "E = Q : " + vn(pc / 100) + " = " + sci(E, 2) + " (J)"); return E / k; } },
  { id: "vl2", has: "Nồi hơi của một nhà máy", right: (q) => {
    const [m] = so(q.q, "mỗi giờ biến # tấn nước"), [L] = so(q.q, "hoá hơi riêng của nước ở 100 °C là # J/kg"), P = (L * m * 1000) / 3600;
    coX(q, "= " + sci(L * m * 1000, 3) + " (J)", "= " + sci(P, 2) + " (W)"); return "khoảng " + vnf(P / 1e6, 2) + " MW"; } },
  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "một ester đơn chức, no, mạch hở X với dung dịch NaOH", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Đun # g một ester"), [mA] = so(q.q, "muối Y và # g methanol"), n = mA / KL("CH₃OH", nt), pt = ptCua(q, "C₃H₇COOCH₃", "C₃H₇COONa");
    assert.ok(gan(m / n, KL("C₃H₇COOCH₃", nt)), "M(X) = " + m / n + " ứng với C₃H₇COOCH₃ (C₅H₁₀O₂)");
    coX(q, "M(X) = " + vn(m) + " : " + vn(n) + " = " + vn(m / n), "M = " + vn(KL("C₃H₇COONa", nt))); return molTheoPT(pt, "C₃H₇COOCH₃", n, "C₃H₇COONa") * KL("C₃H₇COONa", nt); } },
  { id: "hh1", has: "Để nấu xà phòng lỏng, một xưởng dùng", right: (q) => {
    const nt = ntDe(q), [mt, pc] = so(q.q, "dùng # kg chất béo thô chứa #% khối lượng là tripalmitin"), [C] = so(q.q, "Khối lượng dung dịch KOH #%"), tri = "(C₁₅H₃₁COO)₃C₃H₅", pt = ptCua(q, tri, "KOH");
    const m = (mt * pc) / 100, n = m / KL(tri, nt), mK = molTheoPT(pt, tri, n, "KOH") * KL("KOH", nt);
    coX(q, vn(mt) + " · " + vn(pc) + "% = " + vn(m) + " (kg)", vn(m) + " : " + vn(KL(tri, nt)) + " = " + vn(n) + " (kmol)", "= " + vn(mK) + " (kg)"); return mK / (C / 100); } },
  { id: "hh1", has: "Lên men 10 kg nước ép nho", right: (q) => {
    const nt = ntDe(q), [mk, pc] = so(q.q, "Lên men # kg nước ép nho có #% khối lượng là đường C₆H₁₂O₆ (glucose và fructose)"), [H] = so(q.q, "hiệu suất #%"), [V] = so(q.q, "được # lít rượu vang"), [D] = so(q.q, "hối lượng riêng của ethanol là # g/mL");
    const pt = ptCua(q, "C₆H₁₂O₆", "C₂H₅OH"), nG = (mk * 1000 * pc) / 100 / KL("C₆H₁₂O₆", nt), nE = molTheoPT(pt, "C₆H₁₂O₆", nG, "C₂H₅OH") * (H / 100), VE = (nE * KL("C₂H₅OH", nt)) / D;
    coX(q, vn(nE) + " · " + vn(KL("C₂H₅OH", nt)) + " = " + vn(nE * KL("C₂H₅OH", nt)) + " (g)", "= " + vn(VE) + " (mL)"); return (VE / (V * 1000)) * 100; } },
  { id: "hh1", has: "Kẹo lạc được nấu từ đường kính và mạch nha", right: (q) => {
    // mỗi mol saccharose cho 1 mol glucose, mỗi mol maltose cho 2: số mol maltose bằng số mol glucose trừ tổng số mol hai đường
    const nt = ntDe(q), [m, mG] = so(q.q, "chứa tổng cộng # g saccharose và maltose; thuỷ phân hoàn toàn lượng đường này thu được # g glucose"), M = KL("C₁₂H₂₂O₁₁", nt), n = m / M, nG = mG / KL("C₆H₁₂O₆", nt), y = nG - n;
    assert.ok(y > 0 && n - y > 0, "cả hai đường đều có"); coX(q, "= " + vn(n) + " (mol)", "= " + vn(nG) + " (mol)", vn(nG) + " − " + vn(n) + " = " + vn(y) + " (mol)"); return y * M; } },
  { id: "hh1", has: "Để xác định hàm lượng tinh bột", right: (q) => {
    const nt = ntDe(q), [mm] = so(q.q, "tinh bột có trong # g mẫu"), [mC] = so(q.q, "thu được # g Cu₂O"), nG = mC / KL("Cu₂O", nt), mTB = nG * KL("C₆H₁₀O₅", nt);
    ptCua(q, "(C₆H₁₀O₅)ₙ", "C₆H₁₂O₆"); coX(q, "mỗi mol glucose tạo 1 mol Cu₂O", vn(nG) + " · " + vn(KL("C₆H₁₀O₅", nt)) + " = " + vn(mTB) + " (g)"); return (mTB / mm) * 100; } },
  { id: "hh1", has: "cùng ứng với công thức C₄H₁₁N", right: (q) => {
    ["CH₃CH₂CH₂CH₂NH₂", "C₂H₅N(CH₃)₂"].forEach((f) => { assert.ok(q.q.includes(f)); assert.deepEqual(congThuc(f), congThuc("C₄H₁₁N"), f + " là C₄H₁₁N"); });
    assert.ok(/vì phân tử của nó nhẹ hơn/.test(q.o[0]), "ý a so phân tử khối: hai đồng phân nặng như nhau"); return [false, null, null, null]; } },
  { id: "hh1", has: "Nước thải của một xưởng nhuộm", right: (q) => {
    const nt = ntDe(q), [V] = so(q.q, "Cho # mL nước thải"), [m] = so(q.q, "thu được # g 2,4,6-tribromoaniline"), P = "C₆H₂Br₃NH₂", the = congThuc("C₆H₅NH₂"); the.H -= 3; the.Br = 3;
    assert.deepEqual(congThuc(P), the, "thế 3 nguyên tử H ở vòng benzene bằng 3 nguyên tử Br"); const n = m / KL(P, nt), mA = n * KL("C₆H₅NH₂", nt);
    coX(q, "(M = " + vn(KL(P, nt)) + ")", "= " + vn(n) + " (mol)", "= " + vn(mA) + " (g)"); return mA / (V / 1000); } },
  { id: "hh1", has: "Thuỷ phân không hoàn toàn heptapeptide", right: (q) => {
    const g = /heptapeptide ([A-Z][a-z]{2}(?:-[A-Z][a-z]{2})+)/.exec(q.q)[1].split("-"), di = new Set(g.slice(1).map((x, i) => g[i] + "-" + x));
    assert.ok(g.length === 7 && di.size < g.length - 1, "có cặp lặp lại"); assert.ok([g.length - 1, g.length].every((k) => q.o.slice(1).includes(String(k))), "lựa chọn sai: quên bỏ cặp lặp, đếm số gốc");
    coX(q, [...di].join(", ")); return String(di.size); } },
  { id: "hh1", has: "α-Amino acid X có một nhóm amino và một nhóm carboxyl", essay: (q) => {
    const nt = ntDe(q), [n0] = so(q.q, "Cho # mol X"), [mm] = so(q.q, "thu được # g muối"), Mm = mm / n0, MX = Mm - KL("HCl", nt), goc = MX - KL("NH₂", nt) - KL("COOH", nt);
    assert.ok(gan(goc, KL("C₂H₄", nt)) && gan(KL("CH₃CH(NH₂)COOH", nt), MX), "gốc C₂H₄, X là alanine");
    coThang(q, vn(mm) + " : " + vn(n0) + " = " + vn(Mm), vn(Mm) + " − " + vn(KL("HCl", nt)) + " = " + vn(MX), vn(MX) + " − 16 − 45 = " + vn(goc) + ", là C₂H₄", "CH₃CH(NH₂)COOH, tên là alanine");
    assert.equal(dapSo(q), "X là CH₃CH(NH₂)COOH (alanine)."); } },
  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "một gốc stearate (C₁₇H₃₅COO–) và hai gốc oleate", right: (q) => {
    const S = congThuc("C₁₇H₃₅COO"), O = congThuc("C₁₇H₃₃COO"), G = congThuc("C₃H₅"), X = (k) => S[k] + 2 * O[k] + (G[k] || 0), T = (k) => 3 * S[k] + (G[k] || 0), [c] = so(q.o[2], "có # nguyên tử carbon");
    assert.ok(/bằng phân tử khối của tristearin/.test(q.o[0]) && /dung dịch H₂SO₄ loãng .* hai muối/.test(q.o[1]) && /tristearin có số nguyên tử oxygen bằng nhau/.test(q.o[3]));
    return [["C", "H", "O"].every((k) => X(k) === T(k)), false, c === X("C"), X("O") === T("O")]; } },
  { id: "hh2", has: "Một nhà máy có 2,5 tấn dầu chứa 70,72%", right: (q) => {
    const nt = ntDe(q), [mt, pc] = so(q.q, "có # tấn dầu chứa #% khối lượng là triolein"), [Vm] = so(q.q, "mỗi mol khí chiếm # L"), tri = "(C₁₇H₃₃COO)₃C₃H₅", pt = ptCua(q, tri, "H₂");
    const m = mt * 1000 * (pc / 100), n = m / KL(tri, nt), nH = molTheoPT(pt, tri, n, "H₂"); coX(q, "= " + vn(m) + " (kg)", vn(m) + " : " + vn(KL(tri, nt)) + " = " + vn(n) + " (kmol)", vn(nH) + " · " + vn(Vm) + " = " + vn(nH * Vm) + " (m³)"); return nH * Vm; } },
  { id: "hh2", has: "Một lô hàng có 1 000 bánh xà phòng", right: (q) => {
    const nt = ntDe(q), [sb, mb, pc] = so(q.q, "có # bánh xà phòng, mỗi bánh nặng # g và chứa #% khối lượng là sodium oleate"), [H] = so(q.q, "hiệu suất phản ứng đạt #%"), tri = "(C₁₇H₃₃COO)₃C₃H₅", pt = ptCua(q, tri, "C₁₇H₃₃COONa");
    const m = (sb * mb * pc) / 100 / 1000, lt = molTheoPT(pt, "C₁₇H₃₃COONa", m / KL("C₁₇H₃₃COONa", nt), tri) * KL(tri, nt); coX(q, "= " + vn(m) + " kg", "= " + vn(lt) + " (kg)"); return lt / (H / 100); } },
  { id: "hh2", has: "Sirô ngô dùng để pha nước ngọt", right: (q) => {
    const nt = ntDe(q), [ms] = so(q.q, "Hoà tan # g sirô"), [mC] = so(q.q, "thu được # g Cu₂O"), pt = ptCua(q, "C₆H₁₂O₆", "Cu₂O"), m = molTheoPT(pt, "Cu₂O", mC / KL("Cu₂O", nt), "C₆H₁₂O₆") * KL("C₆H₁₂O₆", nt);
    coX(q, "= " + vn(mC / KL("Cu₂O", nt)) + " (mol)", "= " + vn(m) + " (g)"); return (m / ms) * 100; } },
  { id: "hh2", has: "Mật rỉ là phần nước mía cô đặc", right: (q) => {
    const nt = ntDe(q), [mt, pc] = so(q.q, "Từ # tấn mật rỉ chứa #% khối lượng là saccharose"), [H] = so(q.q, "hai giai đoạn là #%"), p1 = ptCua(q, "C₁₂H₂₂O₁₁", "C₆H₁₂O₆"), p2 = ptCua(q, "C₆H₁₂O₆", "C₂H₅OH");
    const n = (mt * 1000 * (pc / 100)) / KL("C₁₂H₂₂O₁₁", nt), nE = molTheoPT(p2, "C₆H₁₂O₆", molTheoPT(p1, "C₁₂H₂₂O₁₁", n, "C₆H₁₂O₆"), "C₂H₅OH") * (H / 100);
    coX(q, "= " + vn(n) + " (kmol)", "= " + vn(nE) + " (kmol)"); return nE * KL("C₂H₅OH", nt); } },
  { id: "hh2", has: "Quá trình quang hợp ở lá cây tạo ra tinh bột", essay: (q) => {
    const nt = ntDe(q), [mk] = so(q.q, "để tạo thành # kg tinh bột"), [pc] = so(q.q, "Không khí chứa #% CO₂"), [Vm] = so(q.q, "mỗi mol khí chiếm # L");
    const pt = ptCua(q, "CO₂", "(C₆H₁₀O₅)ₙ"); assert.ok(heSo(pt, "CO₂") === 6 && tach(pt).flat().find((v) => v.ten === "CO₂").n, "hệ số của CO₂ là 6n");
    const nX = (mk * 1000) / KL("C₆H₁₀O₅", nt), nC = 6 * nX, V = nC * Vm, Vk = V / (pc / 100);
    coThang(q, vn(mk * 1000) + " : " + vn(KL("C₆H₁₀O₅", nt)) + " = " + vn(nX) + " mol", "6 · " + vn(nX) + " = " + vn(nC) + " mol", vn(nC) + " · " + vn(Vm) + " = " + vn(V) + " L", vn(V) + " : " + vn(pc) + "% = " + vn(Vk) + " L");
    assert.equal(dapSo(q), "a) " + vn(V) + " L; b) " + vn(Vk) + " L."); } },
  { id: "hh2", has: "3,2 g CuSO₄ và 6,5 g FeCl₃", right: (q) => {
    // methylamine dư: Cu(OH)₂ tan tạo phức chất, kết tủa còn lại chỉ có Fe(OH)₃
    const nt = ntDe(q), [, m] = so(q.q, "chứa # g CuSO₄ và # g FeCl₃"), pt = ptCua(q, "FeCl₃", "Fe(OH)₃"); assert.ok(/đến dư/.test(q.q)); coX(q, "Cu(OH)₂ tan hết");
    return molTheoPT(pt, "FeCl₃", m / KL("FeCl₃", nt), "Fe(OH)₃") * KL("Fe(OH)₃", nt); } },
  { id: "hh2", has: "Glutamic acid có công thức", right: (q) => {
    const nt = ntDe(q), [m] = so(q.q, "Trung hoà vừa hết # g glutamic acid"), pt = ptCua(q, "C₅H₉NO₄", "C₅H₇NO₄Na₂");
    assert.deepEqual(congThuc("HOOC[CH₂]₂CH(NH₂)COOH"), congThuc("C₅H₉NO₄"), "công thức phân tử của glutamic acid");
    return molTheoPT(pt, "C₅H₉NO₄", m / KL("C₅H₉NO₄", nt), "C₅H₇NO₄Na₂") * KL("C₅H₇NO₄Na₂", nt); } },
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set(), lamTron = (x, k) => Math.round(x * 10 ** k + 1e-9 * Math.sign(x)) / 10 ** k;
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        // câu dặn làm tròn: ans là số đã làm tròn, tol bằng nửa đơn vị làm tròn; câu khác: đáp án chính xác, không tol
        const lt = /Làm tròn kết quả đến chữ số thập phân thứ (nhất|hai)\./.exec(q.q);
        if (/làm tròn đến hàng đơn vị/.test(q.q)) assert.ok(gan(q.ans, Math.round(want)) && q.tol === 0.5, "đáp án " + q.ans + " (tol " + q.tol + "), tính được " + want);
        else if (lt) { const k = lt[1] === "nhất" ? 1 : 2; assert.ok(gan(q.ans, lamTron(want, k)) && q.tol === 10 ** -k / 2, "đáp án " + q.ans + " (tol " + q.tol + "), tính được " + want); }
        else { assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); }
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
// bộ đọc bắt được hình, phương trình, số cố ý viết sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg;
  const thiec = hinh("kg thiếc theo thời gian"), am = hinh("kg nước trong một ấm điện"), ke = hinh("Một bạn tự làm nhiệt kế");
  assert.deepEqual(docNhietDo(thiec, "thử").ngang(232), [4, 9]);
  assert.throws(() => docNhietDo(thiec, "thử").ngang(240), /đoạn nằm ngang/);
  assert.throws(() => docNhietDo(thiec.replace(/(<polyline points="[^"]*?) ([\d.]+),80 /, (s, a, x) => a + " " + (+x + 5) + ",80 "), "thử"), /vạch lưới thời gian/);
  assert.throws(() => docNhietDo(am.replace(">60<", ">70<"), "thử"), /tỉ lệ/);
  assert.throws(() => docNhietDo(am.replace("τ (phút)", "t (s)"), "thử"), /tên hai trục/);
  assert.deepEqual(docNhietKe(ke, "thử"), { AB: 16, AM: 6.4 });
  assert.throws(() => docNhietKe(ke.replace(">6,4 cm<", ">7,0 cm<"), "thử"), /tỉ lệ/);
  assert.throws(() => docNhietKe(ke.replace(/<rect x="154" y="(\d+)"/, (s, y) => `<rect x="154" y="${+y - 10}"`), "thử"), /cột chất lỏng/);
  assert.ok(canBang("C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂") && canBang("(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆") && canBang("(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃"));
  assert.ok(!canBang("(C₆H₁₀O₅)ₙ + H₂O → nC₆H₁₂O₆") && !canBang("C₂H₅OH + 2O₂ → 2CO₂ + 3H₂O") && !canBang("CH₃NH₂ + HCl → CH₃NH₃Cl + H₂O"));
  assert.equal(KL("(C₁₇H₃₃COO)₃C₃H₅"), 884); assert.equal(KL("H₂NCH₂CONHCH(CH₃)CONHCH₂COOH"), 203);
  assert.ok(gan(dUCua("Khí bị nén bởi công 50 J, đồng thời thu thêm nhiệt lượng 30 J"), 80) && dUCua("Khí giãn nở, sinh công 50 J, đồng thời toả ra nhiệt lượng 50 J") === -100);
  assert.ok(khopSo("0,11", 0.1115) && !khopSo("0,12", 0.1115) && val("1 500") === 1500 && gan(val("3,34 · 10⁵"), 334000));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (C₂H₅OH, Q₁), không viết C2H5OH, Q1
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|este|etyl|metyl|glucozơ|fructozơ|saccarozơ|mantozơ|xenlulozơ|polime|amin|anilin|peptit|protit|brom|hiđro|hidro|cacbon|nitơ|natri|kali|sucrose|glyxin|alanin|lipit)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    // như sách: thang Kelvin, đơn vị kenvin (K)
    assert.ok(!/thang Kenvin|(?<![\p{L}])kelvin(?![\p{L}])/u.test(s), at + ": viết như sách: thang Kelvin, đơn vị kenvin: " + s);
    // đơn vị như sách: J/kg.K; độ C viết °C, cách số một khoảng trắng
    assert.ok(!/J\/\(kg|J\/kgK|\d°C|\d ?oC\b/.test(s), at + ": đơn vị viết khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 4, at + ": đơn vị ngắn");
}));
// mọi phương trình hoá học trong câu Hoá học cân bằng; mũi tên trong câu Hoá học chỉ dùng trong phương trình
let soPT = 0;
HH.kho.forEach((q) => chu(q).forEach((s) => {
  (s.match(PT) || []).forEach((pt) => { assert.ok(canBang(pt), ten.get(q) + ": phương trình chưa cân bằng: " + pt); soPT++; });
  assert.ok(!/→|⇌/.test(s.replace(PT, "")), ten.get(q) + ": mũi tên ngoài phương trình: " + s);
}));
assert.ok(soPT > 0, "có phương trình hoá học");

/* ---------- lời dặn, mức độ, ma trận ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE, soBai = Object.fromEntries(m.BAI);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo tên bài, thứ tự bài của sách");
  // đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  CHU_DE.forEach((t) => assert.ok(m.ck1M[t], m.ma + ": chủ đề “" + t + "” phải đúng chữ chủ đề của kho cuối kì I"));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, số câu mỗi phần (tính từ ma trận), câu nhắc trường kiểm tra rộng hơn; không có câu về đề chung của Sở
    const note = bank(id).note;
    assert.ok(note.startsWith(m.DAU) && note === bank(m.DE[0]).note, id + ": lời dặn mở đầu bằng phạm vi, hai đề cùng một lời dặn");
    assert.equal(sum(m.PHAN.map(([, tu, den]) => sum(CHU_DE.filter((t) => soBai[t] >= tu && soBai[t] <= den).map((t) => sum(M[t]))))), m.pool.n, m.ma + ": các phần của phạm vi phủ hết ma trận");
    assert.ok(note.includes(m.sau) && note.endsWith("Một số câu cần máy tính cầm tay.") && !/Sở GD&ĐT/.test(note), id + ": lời dặn nhắc trường kiểm tra rộng hơn, không nói đề chung của Sở");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book)
  const readme = path.join(BOOK, "lop-12", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const ml = Object.fromEntries([...fs.readFileSync(readme, "utf8").matchAll(/Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b]) => assert.equal(t, ml[b], m.ma + ": tên Bài " + b + " theo mục lục"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
  const oTL = m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv);
  assert.equal(new Set(oTL).size, oTL.length, m.ma + ": hai câu tự luận ở hai ô khác nhau");
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/^Trình bày lời giải\./.test(q.q), "câu tự luận mở đầu bằng lời dặn"));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu`);
  m.le = le.length + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // mỗi chủ đề có từ 10 câu chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút Quiz.TOPIC_N câu, bỏ tự luận, câu trùng tính một lần)
  const caMon = BANKS.filter((b) => b.file === m.file && b.grade === 12).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  m.soCau = CHU_DE.map((t) => [t, new Set(caMon.filter((q) => q.topic === t && q.type !== "essay").map(Quiz.key)).size]);
  m.soCau.forEach(([t, k]) => assert.ok(k >= Quiz.TOPIC_N, m.ma + ": chủ đề “" + t + "” có " + k + " câu chấm tự động, cần từ " + Quiz.TOPIC_N));
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = caMon.map((q) => goc(q.q));
  m.kho.forEach((q) => assert.equal(deBai.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- so với các kho khác cùng file ----------
   Đề bài không gần trùng: cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-ck2.js): đề bài cùng các lựa chọn có từ 4 cặp
   chung với một câu của kho khác cùng file (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp) và số cặp chung từ một nửa số cặp của câu
   ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của file.
   Với kho cuối kì I cùng môn (cùng chữ chủ đề): câu cùng chủ đề không trùng đề bài, không có chuỗi 6 từ của đề bài trùng, không trùng đáp
   án. */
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
const TU_CHUNG = [...VL.BAI, ...HH.BAI].map((b) => b[0]).concat(["mỗi ý sau đúng hay sai", "làm tròn kết quả đến chữ số thập phân thứ hai",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "trình bày lời giải", "lần lượt là",
  // cách cho số liệu, thuật ngữ chung của môn (như sách)
  "nhiệt dung riêng của nước", "nhiệt dung riêng của nước đá", "nhiệt nóng chảy riêng của nước đá", "nhiệt hoá hơi riêng của nước ở 100 °C",
  "nhiệt hoá hơi riêng của nước", "bỏ qua sự trao đổi nhiệt với", "bỏ qua nhiệt lượng hao phí", "ở áp suất tiêu chuẩn", "đang ở nhiệt độ nóng chảy",
  "mô hình động học phân tử về cấu tạo chất", "theo mô hình động học phân tử", "định luật i của nhiệt động lực học", "thang nhiệt độ kelvin",
  "khi có cân bằng nhiệt", "viết phương trình hoá học của phản ứng", "sau khi các phản ứng xảy ra hoàn toàn", "phản ứng xảy ra hoàn toàn", "hiệu suất của cả quá trình",
  "trong dung dịch kiềm", "thuỷ phân hoàn toàn", "chất nào sau đây", "phát biểu nào sau đây",
  // cách hỏi, cách cho nguyên tử khối chung của câu Hoá học tính toán (“… là bao nhiêu gam? (Cho H = 1, C = 12, …)”)
  "là bao nhiêu gam", "là bao nhiêu kilogam", "cho h = 1, c = 12", "cho h = 1, o = 16", "theo đơn vị gam", "tác dụng vừa đủ với dung dịch",
  "ở điều kiện chuẩn, mỗi mol khí chiếm", "nào sau đây"])
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "làm tròn kết quả đến chữ số thập phân thứ hai", "trình bày lời giải", "lần lượt là"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const gan_ = [], trung = [];
  MON.forEach((m) => {
    const ca = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), df = {};
    ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
    const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
    const khac = BANKS.filter((b) => b.file === m.file && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, at: b.id + "#" + (b.questions.indexOf(q) + 1) })));
    m.kho.forEach((q) => { const c = capAm(q); khac.forEach(({ q: p, at }) => { const d = capAm(p), chung = [...c].filter((x) => d.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size)) gan_.push(`${ten.get(q)} ~ ${at}: ${chung.join(", ")}`); }); });
    m.kho.forEach((q) => m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung.push(at + "đề bài trùng");
      const c6 = chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " "));
      if (c6.length) trung.push(at + "chuỗi 6 từ của đề bài: " + c6.join(" | "));
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    }));
  });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho khác cùng file");
  assert.deepEqual(trung, [], "câu trùng câu cùng chủ đề của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một câu mỗi ô (một số ô rút 2), đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu
   cùng môn, trừ cặp có câu tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề”
   rút chung câu cùng chủ đề của kho này và kho cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số
   (trả lời ngắn, lựa chọn đúng dạng “135 J”; từ hai chữ số, hoặc số thập phân, hoặc có luỹ thừa của 10) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính, nguyên tử khối trong “(Cho …)”) cùng đơn vị: không
   được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa
   chọn, lời giải của câu kia thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:J\\/kg\\.K|J\\/kg|J\\/K|kWh|kJ|J|MW|GW|kW|W|kPa|Pa|°C|°F|K|m\\/s|mL|L|lít|cm³|cm|mol|tấn|kg|mg|g|%|phút|s|N|m|lần)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
// số đứng trước dấu nhân, cộng, trừ, chia là thừa số, số hạng của phép tính, không phải kết quả; “10⁵” (luỹ thừa viết liền) không phải số 10
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).replace(/\(Cho [^)]*\)/g, " ").matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["các phân tử", "của phân tử", "giữa các phân", "phân tử chuyển", "tử chuyển động", "chuyển động hỗn", "động hỗn loạn", "chuyển động nhanh",
  "lực liên kết", "liên kết giữa", "các hạt dao", "hạt dao động", "nội năng của", "nhiệt lượng của", "nhiệt độ nóng", "độ nóng chảy",
  "ở nhiệt độ", "nhiệt độ cao", "tan trong nước", "dễ tan trong", "trong dung dịch", "tác dụng với", "dung dịch naoh", "của chất béo", "gốc acid béo",
  "chất giặt rửa", "giặt rửa tổng", "rửa tổng hợp", "của xà phòng", "trong môi trường", "môi trường kiềm", "môi trường acid", "tinh bột và",
  "bột và cellulose", "của tinh bột", "toả ra nhiệt", "ra nhiệt lượng", "°c ứng với", "nhiệt độ thấp", "độ thấp hơn", "không tan trong", "năng của nó",
  "của nó tăng", "nên nội năng", "mỗi phân tử", "hai phân tử", "bị thuỷ phân"]);
const NOTES = MON.flatMap((m) => [...new Set(m.DE.map((id) => bank(id).note))].map((s, i) => { const o = { q: m.ki + "-note" + (i + 1), x: s, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; }));
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  const chuP = (p) => (p.type === "note" ? [p.x] : chu(p));
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0].replace(/^khoảng /, "")); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + chuP(p).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chuP(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u || (y.u + d.u).replace("lít", "L") === "LL"))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = (q) => m.kho.includes(q), on = m.kho.concat(m.ck1.filter((q) => m.CHU_DE.includes(q.topic))).filter((q) => q.type !== "essay");
  const r2 = doLo(on, Object.assign({}, m.ck1M, m.M), (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLoCD.join("\n"));
// đã xem (Phiên RS12-3): chỉ chung tên chất, tên nguyên tử. Câu hỏi vòng của α-glucose: các câu kia đếm nguyên tử của chất khác; câu chất xơ: các câu kia nói
// công thức, thành phần của cellulose hoặc dùng làm lựa chọn sai, không nói cellulose có ở rau, vỏ quả.
const DA_XEM = ["hh1#5 → hh2#10: nguyên tử carbon", "hh1#10 → hh2#10: nguyên tử carbon", "hh1#10 → hh2#10: một nguyên tử", "hh1#10 → hh2#10: nguyên tử oxygen", "hh1#22 → hh2#10: nguyên tử carbon",
  "hh2#1 → hh2#10: nguyên tử carbon", "hh2#4 → hh2#10: nguyên tử carbon", "hh2#4 → hh2#10: nguyên tử oxygen", "hh2#17 → hh2#10: nguyên tử carbon", "hh2#19 → hh2#10: nguyên tử carbon",
  "hh1#16 → hh2#16: cellulose", "hh1#17 → hh2#16: cellulose", "hh2#17 → hh2#16: cellulose"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// đã xem (Phiên N12-gk1-vatli-hoahoc): chữ chung, câu kia không nói tới điều câu này hỏi. “khí bị nén”: câu bơm xe đạp của kho cuối kì I nói
// lượng không khí bị nén nhận công, không nói trường hợp nào nội năng không đổi; “nhiệt kế rượu”: câu kia hỏi nguyên tắc chế tạo nhiệt kế
// rượu, nhiệt kế thuỷ ngân, không nói khoảng nhiệt độ đo được; “cần truyền cho”: đề bài câu này hỏi nhiệt lượng không phụ thuộc vào gì, không
// nói ý nghĩa của nhiệt dung riêng 880 J/kg.K; “a > 0”: ý sai của câu chai nước ngọt (khí giãn nở thì A < 0), không nói về không khí bị nén
// trong ống bơm; “aniline”: ba câu này nói ứng dụng, phản ứng với bromine, với HCl của aniline, không nói dung dịch aniline có làm quỳ tím đổi
// màu hay không.
// (Phiên RS12-3) “cellulose”: như ở DA_XEM; “các nhóm oh”: câu kia nói saccharose phản ứng với Cu(OH)₂, không nói vì sao nước đường không dẫn điện; “dầu
// hướng dương”: câu kia hỏi vì sao mỡ bò ở thể rắn, câu omega-3 chỉ nhắc tên dầu đang dùng; “aniline” còn ba câu sau, như trên.
const DA_XEM_CHU_DE = ["ck1-vl2#4 → vl1#7: khí bị nén", "ck1-vl2#6 → vl2#12: nhiệt kế rượu", "ck1-hh1#7 → hh2#14: các nhóm oh", "ck1-hh1#8 → hh2#16: cellulose", "ck1-hh2#8 → hh2#16: cellulose",
  "hh1#1 → ck1-hh2#2: dầu hướng dương", "hh1#20 → ck1-hh2#10: aniline", "hh1#21 → ck1-hh2#10: aniline", "hh2#20 → ck1-hh2#10: aniline"];
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 135 J”, “≈ 1,63 kWh”, cụm của đáp án bằng chữ; nguyên tử khối đề cho không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Nhiệt độ nào chắc chắn bị ghi sai?");
  assert.deepEqual(thuLo([tim("Mài lưỡi dao trên hòn đá mài ướt"), gia(khac, "Ví dụ ΔU = 130 J.")]), ["130 J"]);
  assert.deepEqual(thuLo([tim("Mài lưỡi dao trên hòn đá mài ướt"), gia(khac, "Ví dụ ΔU = 130 kg.")]), []);
  assert.deepEqual(thuLo([tim("Một máy sấy quần áo"), gia(khac, "Điện năng ≈ 1,60 kWh.")]), ["1,6 kWh"]);
  assert.deepEqual(thuLo([tim("Một máy sấy quần áo"), Object.assign({}, khac, { q: khac.q + " (Cho H = 1,6.)" })]), []);
  assert.ok(thuLo([tim("Nhiệt độ nào chắc chắn bị ghi sai?"), gia(tim("Trong lò của một xưởng kim hoàn"), "Đám khí bụi giữa các vì sao lạnh lắm.")]).length > 0);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho), chuMoi = (q) => (q.type === "note" ? [q.x] : chu(q));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => tatCa.concat(NOTES).flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho khác cùng file và câu riêng của các
   đề ngẫu nhiên; với kho cuối kì I cùng môn: đề bài không có chuỗi 6 từ nào trùng (Rút ra N9-gk1-toan) ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
  const gan6 = MON.flatMap((m) => { const ck1 = m.ck1.map((q) => " " + khongDau(q.q) + " "); return m.kho.flatMap((q) => chuoi(q.q, 6).filter((c) => ck1.some((s) => s.includes(" " + c + " "))).map((c) => ten.get(q) + ": " + c)); });
  assert.deepEqual([...new Set(gan6)], [], "đề bài có chuỗi 6 từ trùng câu của kho cuối kì I");
}
MON.forEach((m) => console.log(`${m.ten} 12 giữa kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.\n` +
  `  Câu chấm tự động mỗi chủ đề (mọi kho của môn): ${m.soCau.map(([t, k]) => t + " " + k).join("; ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình (" + soPT + " phương trình hoá học cân bằng).");
console.log("MATH OK");
