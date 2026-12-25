// Kiểm tra ngân hàng Vật lí 11 và Hoá học 11 giữa kì I của Phiên N11-gk1-vatli-hoahoc (data/banks/11-vatli.js, data/banks/11-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/vatli-hoahoc11-ck1.js (số có
// luỹ thừa của 10, đồ thị, cân bằng hoá học), tests/vatli-hoahoc10-gk1.js (so với kho cuối kì I); số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng nguồn ghi ở id); số liệu đọc từ chữ của
// đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 1–7, Chương I): phương trình li độ đọc thành biên độ, tần số góc, pha ban đầu rồi tính li độ, vận tốc, gia tốc, số lần qua một
// vị trí; con lắc lò xo, con lắc đơn, động năng, thế năng; dao động tắt dần, cộng hưởng. Đọc lại hình: đồ thị x–t, v–t, a–x, động năng và thế
// năng theo thời gian, dao động tắt dần (docTatDan), bốn đồ thị nhỏ (docBonXT), con lắc đơn ở ba vị trí có ghi độ cao (docConLac).
// Hoá học (Bài 1, 2, 4–6): biểu thức KC viết ra từ phương trình, hằng số KC, chiều chuyển dịch cân bằng; ion lưỡng tính, chất điện li, pH, pha
// loãng, chuẩn độ; số oxi hoá của nitrogen, hiệu suất, tính theo phương trình. Đọc lại hình: phần trăm NH₃ theo áp suất, ba cách thu khí
// (docThuKhi), thang pH (docThangPH), bình cầu úp trên chậu nước (docDaiPhun).
// Rồi: mọi phép tính bằng số viết trong lời giải, thang chấm tính lại (cả “14cos(4π/3)”); mọi phương trình cân bằng về nguyên tử và điện tích;
// chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; tên chất, dấu thanh như sách), lời dặn (phạm vi, trường kiểm tra khác), sáu mã
// gắn vào gk1-l11 và phạm vi Vật lí, Hoá học của kì thi, mức độ và ma trận 10 – 8 – 7, chủ đề đúng chữ ba chủ đề đầu của kho cuối kì I (đề
// “Ôn chủ đề” rút chung hai kho), mỗi chủ đề từ 8 câu chấm tự động trong kho này, từ 10 câu khi tính cả kho cuối kì I, dạng câu theo khung
// Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, mỗi đề ít nhất 4 câu trả lời ngắn, một câu tự luận, hai câu tự luận ở
// hai ô Vận dụng khác nhau), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không
// dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định
// thì không gặp lại câu của đề đó), đề bài không trùng. So với kho cuối kì I cùng môn: câu cùng chủ đề không trùng đáp án, đề bài không có chuỗi
// 6 từ nào trùng. Đề bài không gần trùng câu của các kho cùng nội dung ở lớp 6–12 (cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu rút
// được cùng lúc và với lời dặn (đã xem ghi ở DA_XEM), giữa câu cùng chủ đề của kho này và kho cuối kì I (đã xem ghi ở DA_XEM_CHU_DE). Có sách ở
// ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác
// (DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc11-gk1.js → in MATH OK.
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
   ở RUT_GON; KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng (Vật lí Bài 7 là bài tập của chủ đề năng lượng); NHAC: các ý
   lời dặn của hai đề cố định phải có. */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-11", ki: "vl", PHAM_VI: "Vật lí: Bài 1–7.",
    BAI: [["Dao động điều hoà. Vận tốc, gia tốc trong dao động điều hoà", [1, 2, 3, 4]], ["Sự chuyển hoá năng lượng trong dao động điều hoà", [5]],
      ["Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng", [6]]],
    RUT_GON: {}, KHONG: {},
    NHAC: ["Vật lí 11, Bài 1–7 (Chương I Dao động)", "Trường kiểm tra cả Bài 8, 9 (sóng) thì ôn thêm đề cuối kì I", "trường kiểm tra khác thì xem đề cương."] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-11", ki: "hh", PHAM_VI: "Hoá học: Bài 1–6.",
    BAI: [["Khái niệm về cân bằng hoá học", [1]], ["Cân bằng trong dung dịch nước", [2]], ["Nitrogen. Ammonia. Một số hợp chất của nitrogen với oxygen", [4, 5, 6]]],
    RUT_GON: {}, KHONG: { 3: /^Ôn tập/ },
    NHAC: ["Hoá học 11, Bài 1–6 (trừ bài ôn tập chương)", "Trường kiểm tra cả Bài 7, 8 (sulfur, sulfuric acid) thì ôn thêm đề cuối kì I", "trường kiểm tra khác thì xem đề cương."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
  m.CHU_DE = m.BAI.map((b) => b[0]);
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi gk1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l11 ghi “" + m.PHAM_VI + "”");
  });
}


/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, luỹ thừa của 10 viết “1,6 · 10⁻¹⁹” hay “10⁻⁸”. */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−+-]?(?:10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\d{1,3}(?: \\d{3})*(?:,\\d+)?(?: · 10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)";
const mu_ = (s) => +[...s].map((c) => (c === "⁻" ? "-" : SUP.indexOf(c))).join("");
const val = (s) => {
  const m = /^([−+-]?)(?:10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|(\d{1,3}(?: \d{3})*(?:,\d+)?)(?: · 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?)$/.exec(String(s).trim());
  assert.ok(m, "không đọc được số “" + s + "”");
  const dau = m[1] === "−" || m[1] === "-" ? -1 : 1;
  return m[2] ? dau * 10 ** mu_(m[2]) : dau * +m[3].replace(/ /g, "").replace(",", ".") * 10 ** (m[4] ? mu_(m[4]) : 0);
};
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"; sci: 1.6e14 → "1,6 · 10¹⁴"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const mu = (e) => (e < 0 ? "⁻" : "") + [...String(Math.abs(e))].map((d) => SUP[+d]).join("");
const sci = (x, d = 4) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12); return vn(+(x / 10 ** e).toPrecision(d)) + " · 10" + mu(e); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };
const coDapSo = (q, ...cum) => { const d = dapSo(q); cum.forEach((c) => assert.ok(d.includes(c), "đáp số cần có “" + c + "”")); };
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
// đầu mũi tên là tam giác: đỉnh đối diện cạnh ngắn nhất; trả về đỉnh và trung điểm cạnh đối diện
const dauMui = (p) => { const q = pts(p.points); assert.equal(q.length, 3); const c = [0, 1, 2].map((i) => dist(q[(i + 1) % 3], q[(i + 2) % 3])), i = c.indexOf(Math.min(...c));
  return { dau: q[i], goc: [(q[(i + 1) % 3][0] + q[(i + 2) % 3][0]) / 2, (q[(i + 1) % 3][1] + q[(i + 2) % 3][1]) / 2] }; };
const nhanSo = (svg) => texts(svg).filter((t) => /^\(\d\)$/.test(t.t));
/* Đồ thị trên lưới: hai trục ink nét 1,5 cắt nhau ở gốc, có mũi tên; đường lưới màu line cách đều, có thể ở cả bốn phía của gốc; số ở vạch tỉ lệ
   với khoảng cách tới gốc (được ghi cách vạch; trục đứng không ghi số thì giá trị tính theo số ô); tên hai trục cỡ 14 ở đầu trục; mỗi đường
   biểu diễn là polyline nét 2,5 nằm trong lưới, hoành độ tăng dần. Trả về tên hai trục và các đường { dut: nét đứt, p: [[x, y], …] }. */
const docLuoi = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), xep = (v) => [...new Set(v.map(Number))].sort((a, b) => a - b), luoi = L.filter((l) => l.stroke === "line");
  const doc = xep(luoi.filter((l) => l.x1 === l.x2).map((l) => l.x1)), ngang = xep(luoi.filter((l) => l.y1 === l.y2).map((l) => l.y1));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5"), tx = truc.filter((l) => l.y1 === l.y2), ty = truc.filter((l) => l.x1 === l.x2);
  assert.ok(tx.length === 1 && ty.length === 1 && truc.length === 2, at + ": một trục ngang, một trục đứng");
  const O = [+ty[0].x1, +tx[0].y1], X2 = +tx[0].x2, Y2 = +ty[0].y2, trai = Math.min(O[0], doc[0]), phai = doc[doc.length - 1], tren = ngang[0], duoi = Math.max(O[1], ngang[ngang.length - 1]);
  assert.ok(+tx[0].x1 === trai && X2 > phai && +ty[0].y1 >= duoi && Y2 < tren, at + ": hai trục đi hết lưới");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.some((p) => p[1] === O[1] && p[0] > X2) && dau.some((p) => p[0] === O[0] && p[1] < Y2), at + ": đầu hai trục có mũi tên");
  const bx = (phai - trai) / doc.length, by = (duoi - tren) / ngang.length, nguyen = (v) => Math.abs(v - Math.round(v)) < 0.01 && Math.round(v) !== 0;
  assert.ok(doc.every((x) => nguyen((x - O[0]) / bx)) && ngang.every((y) => nguyen((y - O[1]) / by)), at + ": lưới đều");
  luoi.forEach((l) => assert.ok(l.x1 === l.x2 ? +l.y1 === tren && +l.y2 === duoi : +l.x1 === trai && +l.x2 === phai, at + ": vạch lưới đi hết phần đồ thị"));
  const SO = /^−?\d+(?:,\d+)?$/u, soX = T.filter((t) => SO.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => SO.test(t.t) && t.anchor === "end"), kX = soX.filter((t) => val(t.t) !== 0), kY = soY.filter((t) => val(t.t) !== 0);
  assert.ok(kX.length >= 2, at + ": trục ngang ghi số");
  soX.forEach((t) => assert.ok([...doc, O[0]].some((x) => Math.abs(x - t.at[0]) < 0.06) && t.at[1] > duoi + 10, at + ": số " + t.t + " ở trục ngang dưới một vạch dọc"));
  soY.forEach((t) => assert.ok(ngang.some((y) => Math.abs(y - (t.at[1] - 5)) < 0.06) && t.at[0] < trai, at + ": số " + t.t + " ở trục đứng trái một vạch ngang"));
  const kx = val(kX[0].t) / (kX[0].at[0] - O[0]), ky = kY.length ? val(kY[0].t) / (O[1] - (kY[0].at[1] - 5)) : 1 / by;
  soX.forEach((t) => assert.ok(gan(val(t.t), kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(val(t.t), ky * (O[1] - (t.at[1] - 5)), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const T14 = T.filter((t) => t.fs === 14 && t.t !== "O" && !SO.test(t.t)), tenX = T14.filter((t) => t.anchor === "end" && t.at[0] > X2 && t.at[1] > O[1] && dist(t.at, [X2, O[1]]) < 72), tenY = T14.filter((t) => t.anchor === "start" && dist(t.at, [O[0], Y2]) < 24);
  assert.ok(tenX.length === 1 && tenY.length === 1, at + ": tên trục ở đầu mỗi trục");
  const pl = tags(svg, "polyline"); assert.ok(pl.length && pl.every((p) => p["stroke-width"] === "2.5"), at + ": đường biểu diễn nét 2,5");
  const net = pl.map((l) => { const d = pts(l.points);
    d.forEach((q, i) => assert.ok(q[0] >= trai - 0.06 && q[0] <= phai + 0.06 && q[1] >= tren - 0.06 && q[1] <= duoi + 0.06 && (!i || q[0] > d[i - 1][0]), at + ": đường biểu diễn nằm trong lưới, đi theo trục ngang"));
    return { dut: !!l["stroke-dasharray"], px: d, p: d.map((p) => [(p[0] - O[0]) * kx, (O[1] - p[1]) * ky]) }; });
  assert.ok(net.length === 1 || (net.length === 2 && net[0].dut !== net[1].dut) || (net.length === 3 && new Set(pl.map((l) => l.stroke)).size === 3), at + ": hai đường thì một nét liền, một nét đứt, ba đường thì ba màu");
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, net, toX: (px) => (px - O[0]) * kx, toY: (py) => (O[1] - py) * ky };
};
// đường gần một nhãn nhất (nhãn đứng sát đường của nó, cách đường kia xa hơn hẳn)
const duongCua = (svg, g, nhan, at) => { const t = texts(svg).filter((u) => u.b && u.t === nhan); assert.equal(t.length, 1, at + ": một nhãn " + nhan);
  const h = hopChu(t[0]), c = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2], d = g.net.map((l) => Math.min(...l.px.map((p) => dist(p, c)))), i = d.indexOf(Math.min(...d)); assert.ok(d[i] < 24 && d.every((v, k) => k === i || v > 1.5 * d[i]), at + ": nhãn " + nhan + " ở sát một đường"); return g.net[i]; };
// giá trị của đường gấp khúc tại hoành độ t
const tai = (p, t) => { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]]; if (t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return assert.fail("không có giá trị tại " + t); };
/* Đường hình sin quanh trục ngang: chu kì (theo trục ngang) bằng hai lần khoảng cách giữa hai lần liên tiếp cắt trục, biên độ và chỗ đạt cực đại
   tính bằng bình phương tối thiểu; mọi điểm của đường phải khớp (sai dưới 1,5% biên độ). Số đọc được làm tròn hai chữ số có nghĩa (sai dưới 1%); tho: trả về số chưa làm tròn. */
const hinhSin = (p, at, tho = false) => {
  const M = Math.max(...p.map((q) => Math.abs(q[1]))), nho = (v) => Math.abs(v) < 0.01 * M, cat = [];
  p.forEach((q, i) => { if (nho(q[1])) cat.push(q[0]); else if (i && !nho(p[i - 1][1]) && q[1] * p[i - 1][1] < 0) { const a = p[i - 1]; cat.push(a[0] + ((q[0] - a[0]) * a[1]) / (a[1] - q[1])); } });
  const d = cat.slice(1).map((v, i) => v - cat[i]); assert.ok(d.length >= 1 && d.every((v) => Math.abs(v - d[0]) < 0.03 * d[0]), at + ": các lần cắt trục ngang cách đều");
  const T = (2 * sum(d)) / d.length, w = (2 * Math.PI) / T, c = p.map((q) => [Math.cos(w * q[0]), Math.sin(w * q[0]), q[1]]), S = (i, j) => sum(c.map((v) => v[i] * v[j])), D = S(0, 0) * S(1, 1) - S(0, 1) ** 2;
  const a = (S(0, 2) * S(1, 1) - S(1, 2) * S(0, 1)) / D, b = (S(1, 2) * S(0, 0) - S(0, 2) * S(0, 1)) / D, A = Math.hypot(a, b); let t0 = (Math.atan2(b, a) / w + T) % T; if (T - t0 < 0.01 * T) t0 = 0;
  c.forEach((v) => assert.ok(Math.abs(a * v[0] + b * v[1] - v[2]) < 0.015 * A, at + ": đường biểu diễn là hình sin"));
  if (tho) return { A, T, t0 };
  const tron = (v) => { const r = +v.toPrecision(2); assert.ok(Math.abs(v - r) <= 0.01 * Math.max(Math.abs(r), 0.1 * T), at + ": số đọc được không tròn: " + v); return r; };
  return { A: tron(A), T: tron(T), t0: tron(t0) };
};
/* Đồ thị dao động tắt dần: các lần cắt trục ngang cách đều (chu kì T), giá trị tại t = 0, T, 2T… (biên độ của từng chu kì) giảm theo cùng một tỉ
   số, mọi điểm của đường khớp A₀ · r^(t/T) · cos(2πt/T) (sai dưới 1,5% A₀). Trả về { T, bien: [A₀, A₁, …] }. */
const docTatDan = (p, at) => {
  const cat = []; p.forEach((q, i) => { if (i && q[1] * p[i - 1][1] < 0) { const a = p[i - 1]; cat.push(a[0] + ((q[0] - a[0]) * a[1]) / (a[1] - q[1])); } else if (Math.abs(q[1]) < 1e-9) cat.push(q[0]); });
  const d = cat.slice(1).map((v, i) => v - cat[i]); assert.ok(d.length >= 3 && d.every((v) => Math.abs(v - d[0]) < 0.03 * d[0]), at + ": các lần cắt trục ngang cách đều");
  const T = +((2 * sum(d)) / d.length).toPrecision(2), cuoi = p[p.length - 1][0], bien = []; for (let k = 0; k * T <= cuoi + 1e-6; k++) bien.push(+tai(p, Math.min(k * T, cuoi)).toFixed(2));
  const r = bien[1] / bien[0]; assert.ok(bien.length >= 3 && r > 0 && r < 0.95 && bien.slice(1).every((v, i) => Math.abs(v / bien[i] - r) < 0.02), at + ": biên độ giảm theo cùng một tỉ số");
  p.forEach((q) => assert.ok(Math.abs(bien[0] * r ** (q[0] / T) * Math.cos((2 * Math.PI * q[0]) / T) - q[1]) < 0.015 * bien[0], at + ": đường biểu diễn là dao động tắt dần")); return { T, bien };
};
/* Bốn đồ thị li độ – thời gian nhỏ: mỗi đồ thị hai trục ink nét 1,5 (tên “x”, “t”), nhãn “(k)” đậm dưới trục ngang, một đường acc nét 2,5 bắt đầu ở
   gốc. Trả về { k: loại }: “hình sin”, “gấp khúc” (toàn đoạn thẳng), “nhỏ dần” (biên độ giảm), “một phía” (không xuống dưới trục). */
const docBonXT = (svg, at) => {
  const T = texts(svg), nhan = nhanSo(svg), truc = tags(svg, "line").filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5").map(ends), P = tags(svg, "polyline").map((l) => { assert.ok(l.stroke === "acc" && l["stroke-width"] === "2.5"); return pts(l.points); }), ra = {};
  const ng = truc.filter((l) => l[0][1] === l[1][1]), dg = truc.filter((l) => l[0][0] === l[1][0]); assert.ok(nhan.length === 4 && ng.length === 4 && dg.length === 4 && P.length === 4 && ["x", "t"].every((t) => T.filter((u) => u.t === t).length === 4), at + ": bốn đồ thị, mỗi đồ thị hai trục có tên");
  nhan.forEach((n) => { const h = ng.filter((l) => n.at[0] > l[0][0] && n.at[0] < l[1][0] && n.at[1] > l[0][1]).sort((a, b) => b[0][1] - a[0][1])[0]; assert.ok(h && dg.some((l) => l[0][0] === h[0][0] && Math.min(l[0][1], l[1][1]) < h[0][1] && Math.max(l[0][1], l[1][1]) > h[0][1]), at + ": nhãn " + n.t + " dưới một trục ngang");
    const d = P.filter((p) => dist(p[0], h[0]) < 0.06); assert.equal(d.length, 1, at + ": một đường ở đồ thị " + n.t); const p = d[0].map((q) => [q[0] - h[0][0], h[0][1] - q[1]]); assert.ok(p.every((q, i) => q[0] <= h[1][0] - h[0][0] && (!i || q[0] > p[i - 1][0])));
    let loai = null; if (p.length <= 8) loai = "gấp khúc"; else if (Math.min(...p.map((q) => q[1])) > -0.5) loai = "một phía"; else { try { hinhSin(p, at, true); loai = "hình sin"; } catch (e) { const dinh = p.filter((q, i) => i && i < p.length - 1 && Math.abs(q[1]) >= Math.abs(p[i - 1][1]) && Math.abs(q[1]) > Math.abs(p[i + 1][1])).map((q) => Math.abs(q[1])); assert.ok(dinh.length >= 3 && dinh.every((v, i) => !i || v < 0.9 * dinh[i - 1]), at + ": không rõ loại đồ thị " + n.t); loai = "nhỏ dần"; } }
    ra[n.t.slice(1, -1)] = loai; }); chuHinh(svg, at); return ra;
};
/* Con lắc đơn ở ba vị trí: giá treo là vạch ink nét 3, ba dây (nét ink 1,5) cùng một điểm treo, dài bằng nhau, đầu dưới là quả nặng (đường tròn) có
   tên; hai đường ngang muted ở mức quả nặng của vị trí đầu và vị trí thấp nhất, giữa hai đường ghi độ cao. Trả về { P, K, Q: độ cao so với chỗ thấp nhất (cm) }. */
const docConLac = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), C = tags(svg, "circle").map((c) => [+c.cx, +c.cy]), gia = L.filter((l) => l["stroke-width"] === "3").map(ends); assert.ok(gia.length === 1 && C.length === 3, at + ": một giá treo, ba vị trí");
  const day = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5").map(ends).filter((l) => C.some((c) => same(c, l[1]))); assert.ok(day.length === 3 && day.every((l) => same(l[0], day[0][0]) && l[0][1] === gia[0][0][1] && l[0][0] > gia[0][0][0] && l[0][0] < gia[0][1][0] && Math.abs(dist(...l) - dist(...day[0])) < 0.05), at + ": ba dây dài bằng nhau, chung điểm treo");
  const ten_ = C.map((c) => T.filter((t) => t.b).sort((a, b) => dist(a.at, c) - dist(b.at, c))[0]); assert.ok(new Set(ten_.map((t) => t.t)).size === 3 && ten_.every((t, i) => dist(t.at, C[i]) < 30), at + ": mỗi vị trí một tên");
  const ngang = L.filter((l) => l.stroke === "muted" && l.y1 === l.y2).map((l) => +l.y1).sort((a, b) => a - b), so_ = T.filter((t) => / cm$/.test(t.t)); assert.ok(ngang.length === 2 && so_.length === 1 && so_[0].at[1] > ngang[0] && so_[0].at[1] < ngang[1], at + ": một độ cao ghi giữa hai đường ngang");
  const mui = tags(svg, "polygon").map((p) => dauMui(p).dau[1]).sort((a, b) => a - b); assert.ok(mui.length === 2 && Math.abs(mui[0] - ngang[0]) < 0.06 && Math.abs(mui[1] - ngang[1]) < 0.06, at + ": hai mũi tên chỉ vào hai đường ngang");
  const thap = Math.max(...C.map((c) => c[1])), cao = so(so_[0].t, "# cm")[0], ra = {}; assert.ok(Math.abs(thap - ngang[1]) < 0.06, at + ": đường ngang dưới ở vị trí thấp nhất"); C.forEach((c, i) => { const h = (thap - c[1]) / (ngang[1] - ngang[0]); assert.ok(Math.abs(h) < 0.01 || Math.abs(h - 1) < 0.01, at + ": quả nặng ở một trong hai mức"); ra[ten_[i].t] = Math.round(h) * cao; });
  chuHinh(svg, at); return ra;
};
/* Ba cách thu khí: mỗi bình là polyline ink nét 2,5 bốn đỉnh hở một phía; mũi tên bad đi vào qua miệng bình; cách qua nước có chậu ngửa rộng hơn bình,
   nước (acc-soft) trong chậu ngập miệng bình. Trả về { k: “úp” | “ngửa” | “qua nước” }. */
const docThuKhi = (svg, at) => {
  const B = tags(svg, "polyline").filter((p) => p["stroke-width"] === "2.5").map((p) => pts(p.points)).map((p) => { assert.equal(p.length, 4); return { trai: p[0][0], phai: p[3][0], mieng: p[0][1], day: p[1][1], ho: p[0][1] > p[1][1] ? "úp" : "ngửa" }; });
  const M = tags(svg, "line").filter((l) => l.stroke === "bad").map(ends), nuoc = tags(svg, "rect").filter((r) => r.fill === "acc-soft"), ra = {}; assert.equal(M.length, 3, at + ": ba mũi tên khí");
  nhanSo(svg).forEach((n) => { const b = B.filter((x) => Math.abs((x.trai + x.phai) / 2 - n.at[0]) < 3).sort((x, y) => x.phai - x.trai - (y.phai - y.trai)), bi = b[0], m = M.filter((l) => l[0][0] > bi.trai && l[0][0] < bi.phai)[0]; assert.ok(bi && m && m[0][0] === m[1][0], at + ": bình " + n.t + " có một mũi tên");
    assert.ok(bi.ho === "úp" ? m[0][1] > m[1][1] && m[1][1] < bi.mieng && m[1][1] > bi.day : m[0][1] < bi.mieng && m[1][1] > bi.mieng && m[1][1] < bi.day, at + ": khí đi vào qua miệng bình " + n.t);
    if (b.length === 2) { const c = b[1], w = nuoc.map((r) => [+r.x, +r.y, +r.x + +r.width, +r.y + +r.height]).find((r) => r[0] === c.trai && r[2] === c.phai && r[3] === c.day); assert.ok(c.ho === "ngửa" && bi.ho === "úp" && w && w[1] < bi.mieng && bi.mieng < c.day, at + ": miệng bình ngập trong chậu nước"); ra[n.t.slice(1, -1)] = "qua nước"; } else ra[n.t.slice(1, -1)] = bi.ho; });
  chuHinh(svg, at); return ra;
};
// thang pH: vạch chia đều từ 0 đến 14 trên một đường ink nét 3, số dưới vạch; mỗi mẫu một mũi tên acc chỉ vào thang, tên ở trên đầu mũi tên. Trả về { tên: pH }
const docThangPH = (svg, at) => {
  const T = texts(svg), th = tags(svg, "line").filter((l) => l["stroke-width"] === "3").map(ends), sX = T.filter((t) => /^\d+$/.test(t.t)).sort((a, b) => a.at[0] - b.at[0]), V = tags(svg, "line").filter((l) => l["stroke-width"] === "1.5").map((l) => +l.x1); assert.ok(th.length === 1 && sX.length === 15 && T.some((t) => t.t === "pH"), at + ": thang từ 0 đến 14");
  const u = (sX[14].at[0] - sX[0].at[0]) / 14; sX.forEach((t, i) => assert.ok(+t.t === i && Math.abs(t.at[0] - sX[0].at[0] - i * u) < 0.06 && V.some((x) => Math.abs(x - t.at[0]) < 0.06), at + ": số " + t.t + " dưới vạch của nó"));
  const ra = {}; tags(svg, "polygon").map(dauMui).forEach((m) => { assert.ok(m.dau[1] > m.goc[1] && th[0][0][1] - m.dau[1] < 6, at + ": mũi tên chỉ xuống thang"); const n = T.filter((t) => Math.abs(t.at[0] - m.dau[0]) < 0.06 && t.at[1] < m.goc[1]); assert.equal(n.length, 1, at + ": mỗi mũi tên một tên"); const v = (m.dau[0] - sX[0].at[0]) / u; assert.ok(Math.abs(v - Math.round(v)) < 0.01, at + ": mũi tên ở đúng một vạch"); ra[n[0].t] = Math.round(v); });
  chuHinh(svg, at); return ra;
};
// bình cầu úp ngược trên chậu nước: ống thuỷ tinh nối từ trong nước lên trong bình, nét chỉ của mỗi nhãn chạm đúng bộ phận; trả về chất khí trong bình
const docDaiPhun = (svg, at) => {
  const c = tags(svg, "circle").map((x) => [+x.cx, +x.cy, +x.r]), n = tags(svg, "rect").filter((r) => r.fill === "acc-soft").map((r) => [+r.x, +r.y, +r.x + +r.width, +r.y + +r.height]), ong = tags(svg, "polyline").filter((p) => p["stroke-width"] === "1.5").map((p) => pts(p.points)); assert.ok(c.length === 1 && n.length === 1 && ong.length === 2, at + ": một bình cầu, một chậu nước, một ống");
  const trongNuoc = (p) => p[0] > n[0][0] && p[0] < n[0][2] && p[1] > n[0][1] && p[1] < n[0][3], trongBinh = (p) => dist(p, c[0]) < c[0][2]; assert.ok(ong.every((p) => trongNuoc(p[0]) && trongBinh(p[p.length - 1])) && c[0][1] + c[0][2] < n[0][1], at + ": ống nối từ chậu nước lên bình");
  const chi = tags(svg, "line").filter((l) => l.stroke === "muted").map(ends), nhan = (re) => { const t = texts(svg).find((x) => re.test(x.t)); assert.ok(t, at + ": thiếu nhãn " + re); return { t: t.t, dau: chi.map((l) => (l[0][0] < l[1][0] ? l : [l[1], l[0]])).sort((a, b) => dist(a[1], t.at) - dist(b[1], t.at))[0][0] }; };
  const kh = nhan(/^khí /), nc = nhan(/^nước$/), og = nhan(/^ống thuỷ tinh$/); assert.ok(Math.abs(dist(kh.dau, c[0]) - c[0][2]) < 10 && trongNuoc(nc.dau) && ong.some((p) => Math.abs(p[0][0] - og.dau[0]) < 6 && og.dau[1] > p[p.length - 1][1] && og.dau[1] < p[0][1]), at + ": nét chỉ chạm đúng bộ phận"); chuHinh(svg, at);
  return /^khí (\S+) khô$/.exec(kh.t)[1];
};
/* Hai lò xo treo dưới một giá (vạch ink nét 3): mỗi lò xo là một polyline ink nét 1,5 bắt đầu ở giá, đầu dưới ngay dưới chỗ treo; cạnh mỗi lò xo có vạch kích
   thước muted nét 1,5 hai đầu mũi tên, đi từ giá đến đúng đầu dưới, ghi “… cm”, hai số cùng tỉ lệ với chiều dài vẽ; chỉ lò xo dài hơn có vật (hình chữ nhật) ở
   đầu dưới. Trả về { chua, treo: chiều dài lúc chưa treo vật, lúc treo vật (cm) }. */
const docLoXo = (svg, at) => {
  const gia = tags(svg, "line").filter((l) => l["stroke-width"] === "3").map(ends), LX = tags(svg, "polyline").map((l) => pts(l.points)).map((p) => ({ x: p[0][0], tren: p[0][1], duoi: p[p.length - 1][1], thang: p[0][0] === p[p.length - 1][0], n: p.length })), V = tags(svg, "rect").map((r) => [+r.x, +r.y, +r.x + +r.width]);
  assert.ok(gia.length === 1 && LX.length === 2 && LX.every((l) => l.thang && l.n > 10 && l.tren === gia[0][0][1]) && V.length === 1, at + ": một giá, hai lò xo, một vật");
  const K = tags(svg, "line").filter((l) => l.stroke === "muted" && l["stroke-width"] === "1.5" && l.x1 === l.x2).map(ends), M = tags(svg, "polygon").map(dauMui), N = texts(svg).filter((t) => / cm$/.test(t.t)); assert.ok(K.length === 2 && N.length === 2 && M.length === 4, at + ": hai kích thước, mỗi kích thước hai mũi tên");
  const dai = LX.map((l) => { const k = K.slice().sort((a, b) => Math.abs(a[0][0] - l.x) - Math.abs(b[0][0] - l.x))[0], m = M.filter((t) => t.dau[0] === k[0][0]).map((t) => t.dau[1]).sort((a, b) => a - b), n = N.slice().sort((a, b) => Math.abs(a.at[0] - k[0][0]) - Math.abs(b.at[0] - k[0][0]))[0];
    assert.ok(m.length === 2 && Math.abs(m[0] - l.tren) < 0.06 && Math.abs(m[1] - l.duoi) < 0.06, at + ": kích thước đi từ giá đến đầu dưới lò xo"); return { cm: so(n.t, "# cm")[0], px: l.duoi - l.tren, l }; });
  assert.ok(gan(dai[0].px / dai[0].cm, dai[1].px / dai[1].cm, 1e-3), at + ": hai lò xo vẽ cùng tỉ lệ"); const [a, b] = dai.sort((x, y) => x.cm - y.cm);
  assert.ok(a.cm < b.cm && Math.abs(V[0][1] - b.l.duoi) < 0.06 && V[0][0] < b.l.x && V[0][2] > b.l.x, at + ": vật ở đầu dưới lò xo dài hơn"); chuHinh(svg, at); return { chua: a.cm, treo: b.cm };
};

/* ---------- hoá học: công thức, phương trình, cân bằng (như tests/vatli-hoahoc11-ck1.js) ---------- */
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
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40, Cu: 64 };
const KL = (f) => sum(Object.entries(congThuc(f)).map(([e, c]) => { assert.ok(e in NTK, "thiếu nguyên tử khối của " + e); return NTK[e] * c; }));
// nguyên tử khối đề cho: “(Cho H = 1, O = 16.)” phải đúng bảng, đủ cho các chất cần tính
const ntDe = (q) => { const m = /\(Cho ([^)]*?)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {}; [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((x) => { nt[x[1]] = val(x[2]); assert.equal(nt[x[1]], NTK[x[1]], "nguyên tử khối của " + x[1]); }); return nt; };
const duNT = (q, ...ct) => { const nt = ntDe(q); ct.forEach((f) => Object.keys(congThuc(f)).forEach((e) => assert.ok(e in nt, "đề cho nguyên tử khối của " + e))); };
/* Phương trình: hai vế ngăn bởi “→”, “⇌”; mỗi chất: hệ số, công thức, điện tích (“NH₄⁺”, “SO₄²⁻”), trạng thái “(g)”. */
const CHAT = "(?:\\d+ ?)?[A-Z(][A-Za-z₀-₉()]*(?:[²³]?[⁺⁻])?(?:\\((?:g|l|s|aq)\\))?", VE = `${CHAT}(?: \\+ ${CHAT})*`;
const PT = new RegExp(`(?<![\\p{L}\\p{N}₀-₉])${VE}(?: (?:→|⇌) ${VE})+`, "gu");
const docChat = (s) => { const m = /^(\d+)? ?(.+?)(?:([²³])?([⁺⁻]))?(?:\((g|l|s|aq)\))?$/u.exec(s); assert.ok(m, "không đọc được chất " + s);
  return { n: m[1] ? +m[1] : 1, f: m[2], dt: m[4] ? (m[4] === "⁺" ? 1 : -1) * (m[3] ? SUP.indexOf(m[3]) : 1) : 0, tt: m[5] || "", ten: m[2] + (m[3] || "") + (m[4] || ""), nt: congThuc(m[2]) }; };
const tach = (pt) => pt.split(/ (?:→|⇌) /).map((v) => v.split(" + ").map(docChat));
const canBang = (pt) => { const [a, b] = tach(pt).map((v) => { const o = { dt: 0 }; v.forEach((c) => { o.dt += c.n * c.dt; Object.entries(c.nt).forEach(([e, k]) => (o[e] = (o[e] || 0) + k * c.n)); }); return o; }); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((e) => a[e] === b[e]); };
const ptCua = (s, k = 0) => { const m = String(s).match(PT) || []; assert.ok(m[k], "không thấy phương trình trong: " + String(s).slice(0, 80)); return m[k]; };
const heSo = (pt, ten) => { const c = tach(pt).flat().filter((x) => x.ten === ten); assert.equal(c.length, 1, ten + " trong " + pt); return c[0].n; };
/* Chiều chuyển dịch cân bằng (nguyên lí Le Chatelier): 1 là chiều thuận, −1 là chiều nghịch, 0 là không chuyển dịch. Tác động: “tăng áp suất”
   (về phía ít mol khí hơn), “tăng nhiệt độ” (chiều thu nhiệt), “thêm X”, “bớt X”, “xúc tác”. */
const chuyenDich = (pt, dH, tac) => {
  const [a, b] = tach(pt), khi = (v) => sum(v.filter((c) => c.tt === "g").map((c) => c.n)), tang = /^(?:tăng|thêm)/.test(tac);
  if (tac === "xúc tác") return 0;
  if (/áp suất$/.test(tac)) return Math.sign(khi(a) - khi(b)) * (tang ? 1 : -1);
  if (/nhiệt độ$/.test(tac)) { assert.ok(dH !== null, "đề cho dấu của ΔrH"); return Math.sign(dH) * (tang ? 1 : -1); }
  const x = /^(?:thêm|bớt) (.+)$/.exec(tac)[1], dau = a.some((c) => c.ten === x); assert.ok(dau !== b.some((c) => c.ten === x), x + " ở một vế của " + pt); return dau === tang ? 1 : -1;
};
const deltaH = (s) => { const m = /ΔrH°298 = (−?[\d,]+) kJ/.exec(s); assert.ok(m, "đề cho ΔrH°298"); return val(m[1]); };
const CHIEU = { 1: "chiều thuận", "-1": "chiều nghịch" };
// biểu thức KC của phản ứng chỉ có chất khí: “KC = [CO][H₂]³/([CH₄][H₂O])”
const bieuThucKC = (pt) => { const [a, b] = tach(pt).map((v) => { assert.ok(v.every((c) => c.tt === "g"), "chỉ có chất khí"); return v.map((c) => "[" + c.f + "]" + (c.n > 1 ? SUP[c.n] : "")); }); return "KC = " + b.join("") + "/" + (a.length > 1 ? "(" + a.join("") + ")" : a[0]); };
const tinhKC = (pt, c) => { const [a, b] = tach(pt), nhan = (v) => v.reduce((s, x) => { assert.ok(c[x.f] > 0, "thiếu nồng độ " + x.f); return s * c[x.f] ** x.n; }, 1); return nhan(b) / nhan(a); };
// số oxi hoá của một nguyên tố trong công thức, các nguyên tố khác lấy theo quy tắc; cho: số oxi hoá đã biết của nguyên tố khác
const OXH = { H: 1, O: -2, Li: 1, Na: 1, K: 1, Mg: 2, Ca: 2, Cu: 2 };
const soOxi = (f, el, cho = {}) => { const c = congThuc(f); if (Object.keys(c).length === 1) return 0; return -sum(Object.keys(c).filter((e) => e !== el).map((e) => { const v = e in cho ? cho[e] : OXH[e]; assert.ok(v !== undefined, "số oxi hoá của " + e); return v * c[e]; })) / c[el]; };
// chất điện li: mạnh, yếu, không điện li; ion mà một phân tử muối cho ra (kiểm bằng cân bằng nguyên tử, điện tích)
const DIEN_LI = { HCl: "acid mạnh", NaOH: "base mạnh", "CH₃COOH": "acid yếu", HClO: "acid yếu", "H₂S": "acid yếu", "KNO₃": "muối", KCl: "muối", "Na₂SO₄": "muối", "C₂H₅OH": "không điện li" }, dienLiManh = (f) => { assert.ok(f in DIEN_LI, "thiếu " + f); return / mạnh$|^muối$/.test(DIEN_LI[f]); };
const ION = { "Na₂SO₄": "Na₂SO₄ → 2Na⁺ + SO₄²⁻", KCl: "KCl → K⁺ + Cl⁻" }, soIon = (f) => { if (!dienLiManh(f)) return 0; assert.ok(canBang(ION[f])); return sum(tach(ION[f])[1].map((c) => c.n)); };
// cặp acid – base (hơn kém một H⁺): ion lưỡng tính là acid của một cặp và là base của cặp khác
const CAP = [["H₂S", "HS⁻"], ["HS⁻", "S²⁻"], ["NH₄⁺", "NH₃"], ["H₃O⁺", "H₂O"], ["H₂O", "OH⁻"], ["HNO₂", "NO₂⁻"]];
CAP.forEach(([a, b]) => assert.ok(canBang(a + " ⇌ " + b + " + H⁺"), "cặp acid – base " + a + ", " + b));
const luongTinh = (x) => CAP.some((c) => c[0] === x) && CAP.some((c) => c[1] === x);
// 1 mol khí ở 25 °C, 1 bar (L)
const V_MOL = 24.79;

/* ---------- các câu cần tính ----------
   id: nguồn của câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn); has: đoạn chữ của đề; right(q): đáp án tính bằng code (câu đúng/sai 4 ý: mảng 4 ý);
   essay(q): câu tự luận so với thang chấm và đáp số. */
const PI = Math.PI, nguyen = (x) => Math.abs(x - Math.round(x)) < 1e-9, mot = (d, noi) => { assert.equal(d.length, 1, "đúng một lựa chọn " + noi + ", có " + d.length); return d[0]; };
const gon = (x, k = 9) => +x.toFixed(k); // bỏ phần lẻ do số thực
// góc viết bằng π: “π/3”, “−2π/3”, “5π/6” → số
const goc = (s) => { const m = /^(−?)(\d*)π(?:\/(\d+))?$/u.exec(s.trim()); assert.ok(m, "không đọc được góc " + s); return ((m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * PI) / (m[3] ? +m[3] : 1); };
// phương trình li độ “x = 14cos(2πt + π/3)”, “x₂ = 7cos(10t + π/3)”, “x = 6cos(4πt)” → { A, w, phi }
const docXT = (s) => { const m = /x[₁₂]? = (\d+)cos\((\d*)(π?)t(?: ([+−]) (\d*π(?:\/\d+)?))?\)/u.exec(s); assert.ok(m, "không đọc được phương trình li độ: " + s.slice(0, 80)); return { A: +m[1], w: (m[2] ? +m[2] : 1) * (m[3] ? PI : 1), phi: m[5] ? (m[4] === "−" ? -1 : 1) * goc(m[5]) : 0 }; };
const liDo = (d, t) => d.A * Math.cos(d.w * t + d.phi), vanToc = (d, t) => -d.w * d.A * Math.sin(d.w * t + d.phi);
const HUONG = { "vị trí cân bằng": 0, "biên phía dương": 1, "biên phía âm": -1 };
// số lần đường cong f đi qua giá trị c trong khoảng (a, b)
const soLan = (f, c, a, b, n = 29989) => { let dem = 0, tr = f(a) - c; for (let i = 1; i <= n; i++) { const v = f(a + ((b - a) * i) / n) - c; if (tr * v < 0) dem++; else assert.ok(Math.abs(v) > 1e-9, "điểm chia trùng nghiệm"); tr = v; } return dem; };
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "tim của một vận động viên chạy đường dài", right: (q) => 60 / so(q.q, "đập đều # nhịp mỗi phút")[0] },
  { id: "vl1", has: "Lưỡi của một máy cưa gỗ", right: (q) => { const [d] = so(q.q, "hai vị trí biên của lưỡi cưa cách nhau # mm"); coX(q, "2A = " + vn(d) + " mm"); return vn(d / 2) + " mm"; } },
  { id: "vl1", has: "đạt giá trị lớn nhất (mang dấu dương) khi vật", right: (q) => { // pha của từng trạng thái; vận tốc tỉ lệ với −sin(pha)
    const P = { "qua vị trí cân bằng, đang đi về phía dương": -PI / 2, "qua vị trí cân bằng, đang đi về phía âm": PI / 2, "tới vị trí biên phía dương": 0, "tới vị trí biên phía âm": PI }, v = q.o.map((o) => { assert.ok(o in P, o); return -Math.sin(P[o]); }); return q.o[v.indexOf(Math.max(...v))]; } },
  { id: "vl1", has: "theo phương trình x = Acos(ωt + φ). Vận tốc", right: (q) => { // thử bằng số: đạo hàm của x tại vài thời điểm
    const A = 3, w = 2, phi = 0.4, x = (t) => A * Math.cos(w * t + phi), gt = (o, t) => { const m = /^v = −(ω²|ω)?A(sin|cos)\(ωt \+ φ\)$/u.exec(o); assert.ok(m, o); return -(m[1] === "ω²" ? w * w : m[1] ? w : 1) * A * Math[m[2]](w * t + phi); };
    return mot(q.o.filter((o) => [0.1, 0.7, 1.9].every((t) => Math.abs((x(t + 1e-6) - x(t - 1e-6)) / 2e-6 - gt(o, t)) < 1e-4)), "là đạo hàm của x"); } },
  { id: "vl1", has: "x = 14cos(πt + π/3)", right: (q) => { const d = docXT(q.q), [t] = so(q.q, "Lúc t = # s, li độ"); return gon(liDo(d, t)); } },
  { id: "vl1", has: "x = 12cos(3πt + π/2)", right: (q) => {
    const d = docXT(q.q), f = d.w / (2 * PI), [t0, n] = so(q.o[0], "Trong # s, vật thực hiện được # dao động"), [s] = so(q.o[1], "Trong một chu kì, vật đi được quãng đường # cm"), [v] = so(q.o[3], "Vật không bao giờ đạt tới tốc độ # cm/s"); coY(q, 2, /^Lúc t = 0, vật đi qua vị trí cân bằng theo chiều dương\.$/);
    coX(q, "≈ " + vn(d.w * d.A, 0) + " (cm/s)"); return [gan(n, f * t0), gan(s, 4 * d.A), Math.abs(liDo(d, 0)) < 1e-9 && vanToc(d, 0) > 0, v > d.w * d.A]; } },
  { id: "vl1", has: "Lúc t = 0, vật có li độ −4 cm", right: (q) => { const [A] = so(q.q, "x = #cos(ωt + φ) (cm)"), [x] = so(q.q, "vật có li độ # cm"); assert.ok(/đang chuyển động theo chiều âm/.test(q.q)); return mot(q.o.filter((o) => { const p = goc(o.replace(" rad", "")); return gan(A * Math.cos(p), x, 1e-9) && -Math.sin(p) < 0; }), "đúng li độ, chiều chuyển động"); } },
  { id: "vl1", has: "thay đổi theo thời gian như đồ thị ở hình bên", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị v–t"); assert.ok(g.x === "t (s)" && g.y === "v (cm/s)" && g.net.length === 1); const s = hinhSin(g.net[0].p, "đồ thị v–t"), v = (t) => Math.cos((2 * PI * (t - s.t0)) / s.T);
    const bien = (t) => (Math.abs(v(t)) > 1e-6 ? null : v(t - 0.01) > 0 ? "dương" : "âm"), t = q.o.map((o) => so(o, "# s")[0]); assert.equal(mot(t.filter((x) => bien(x) === "âm"), "ở biên phía âm"), so(q.x, "Lúc # s vật dừng ở biên phía âm")[0]); return vn(mot(t.filter((x) => bien(x) === "dương"), "ở biên phía dương")) + " s"; } },
  { id: "vl1", has: "tầng trên cùng của một toà tháp", right: (q) => { const [T] = so(q.q, "với chu kì # s"), [a] = so(q.q, "gia tốc lớn nhất của sàn đạt # m/s²"); assert.ok(/Lấy π² = 10\./.test(q.q)); return (a / ((4 * 10) / T ** 2)) * 100; } },
  { id: "vl1", has: "Lúc cách vị trí cân bằng 8 cm", right: (q) => { const [x1, v1] = so(q.q, "Lúc cách vị trí cân bằng # cm, vật có tốc độ # cm/s"), [x2, v2] = so(q.q, "lúc cách vị trí cân bằng # cm, vật có tốc độ # cm/s"), w2 = (v1 ** 2 - v2 ** 2) / (x2 ** 2 - x1 ** 2); assert.ok(w2 > 0); coX(q, vn(v1 ** 2) + " = ω²(A² − " + vn(x1 ** 2) + ")", vn(v2 ** 2) + " = ω²(A² − " + vn(x2 ** 2) + ")", vn(v1 ** 2 - v2 ** 2) + " = " + vn(x2 ** 2 - x1 ** 2) + "ω²"); return Math.sqrt(x1 ** 2 + v1 ** 2 / w2); } },
  { id: "vl1", has: "cho biết gia tốc a ứng với từng li độ x", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị a–x"), p = g.net[0].p; assert.ok(g.x === "x (cm)" && g.y === "a (m/s²)" && g.net.length === 1 && p.length === 2 && gan(p[0][0], -p[1][0], 1e-6) && gan(p[0][1], -p[1][1], 1e-6)); const A = gon(p[1][0], 3) / 100, w = Math.sqrt(-p[1][1] / (p[1][0] / 100));
    const [d] = so(q.o[0], "Vật dao động trên một đoạn thẳng dài # cm"), [w0] = so(q.o[1], "Tần số góc của dao động bằng # rad/s"), [v] = so(q.o[2], "Khi qua vị trí cân bằng, vật có tốc độ # m/s"), [x] = so(q.o[3], "Ở li độ # cm, gia tốc hướng theo chiều dương"), ax = tai(p, x); coX(q, "a = " + vn(ax, 3) + " m/s²");
    return [gan(d, 200 * A), gan(w0, w, 1e-6), gan(v, w * A, 1e-6), ax > 0]; } },
  { id: "vl1", has: "Dây treo của một con lắc đơn dài", right: (q) => { const [l] = so(q.q, "con lắc đơn dài # m"), [a] = so(q.q, "góc # rad"); return gon(l * a); } },
  { id: "vl1", has: "Có lúc thế năng của con lắc bằng", right: (q) => so(q.q, "với cơ năng # J")[0] - so(q.q, "thế năng của con lắc bằng # J")[0] },
  { id: "vl1", has: "một đoạn bằng 1/5 biên độ", right: (q) => { const m = /một đoạn bằng (\d)\/(\d) biên độ/.exec(q.q); return gon(100 * (1 - (m[1] / m[2]) ** 2)); } },
  { id: "vl1", has: "giữa P và Q; K là vị trí thấp nhất", right: (q) => {
    const c = docConLac(q.svg, "con lắc đơn"), [g] = so(q.q, "lấy g = # m/s²"), [v] = so(q.o[2], "Qua K, quả nặng có tốc độ # m/s"), vK = Math.sqrt(2 * g * (c.P - c.K) / 100); assert.ok(gan(c.P, c.Q) && c.K === 0); coY(q, 0, /^Ở Q, động năng của quả nặng bằng 0\.$/); coY(q, 1, /^Từ K lên Q, thế năng của quả nặng giảm dần còn động năng tăng dần\.$/); coY(q, 3, /^Thay quả nặng bằng quả khác nặng gấp đôi, vẫn thả từ P thì tốc độ khi qua K gấp đôi trước\.$/);
    coX(q, "√(2 · " + vn(g) + " · " + vn(c.P / 100) + ")"); return [true, c.Q < c.K, gan(v, vK), false]; } }, // v = √(2gh) không chứa khối lượng
  { id: "vl1", has: "có độ cứng lớn gấp 9 lần", right: (q) => "giảm " + vn(Math.sqrt(so(q.q, "độ cứng lớn gấp # lần")[0])) + " lần" },
  { id: "vl1", has: "Trên trạm vũ trụ", right: (q) => { const [k] = so(q.q, "độ cứng # N/m"), [T0, T] = so(q.q, "ghế trống là # s, có một nhà du hành ngồi vào ghế là # s"); assert.ok(/Lấy π² = 10\./.test(q.q)); return gon((k * (T ** 2 - T0 ** 2)) / 40); } },
  { id: "vl1", has: "Cứ cách 0,05 s", right: (q) => { // số lần động năng bằng thế năng trong một chu kì T = 1: cos²(2πt) = ½
    const n = soLan((t) => Math.cos(2 * PI * t) ** 2, 0.5, 0.01, 1.01); assert.equal(n, 4); [1, 3, 5, 7].forEach((k) => assert.ok(gan(Math.cos((k * PI) / 4) ** 2, 0.5) && q.x.includes((k > 1 ? k : "") + "π/4"), "pha lúc động năng bằng thế năng")); return so(q.q, "Cứ cách # s")[0] * n; } },
  { id: "vl1", has: "đo gia tốc rơi tự do ở sân trường", essay: (q) => {
    const [l] = so(q.q, "đến tâm quả nặng được # cm"), [t, n] = so(q.q, "bấm đồng hồ được # s cho # dao động"), T = t / n, g = (4 * PI ** 2 * l) / 100 / T ** 2; assert.ok(Math.abs(g - 9.8) < 0.15, "g gần với giá trị thật");
    coThang(q, "đo " + vn(n) + " dao động thì sai số đó chia cho " + vn(n), "T = 2π√(l/g) suy ra g = 4π²l/T²", "T = " + vn(t) + " : " + vn(n) + " = " + vn(T) + " s", "l = " + vn(l) + " cm = " + vn(l / 100) + " m", "≈ " + vn(g, 2) + " m/s²", "lấy π = 3,14 được " + vn((g * 3.14 ** 2) / PI ** 2, 2) + " m/s²", "kết quả nhỏ hơn"); coX(q, "≈ " + vn(g, 2) + " (m/s²)", "chia cho " + vn(n)); coDapSo(q, "b) " + vn(T) + " s", "c) " + vn(g, 2) + " m/s²", "d) nhỏ hơn"); } },
  { id: "vl1", has: "đạp xe trên con đường làng lát gạch", right: (q) => { const [d] = so(q.q, "cứ đi # m xe lại bị xóc"), [v] = so(q.q, "với tốc độ # m/s"); return gon(v / d); } },

  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "Trong bốn đồ thị li độ – thời gian ở hình bên", right: (q) => { const d = docBonXT(q.svg, "bốn đồ thị"); assert.deepEqual(d, { 1: "gấp khúc", 2: "hình sin", 3: "nhỏ dần", 4: "một phía" }); return "Đồ thị (" + mot(Object.keys(d).filter((k) => d[k] === "hình sin"), "là hình sin") + ")"; } },
  { id: "vl2", has: "Dao động thứ nhất sớm pha hơn dao động thứ hai", right: (q) => { const [a, b] = q.q.split(" và x₂"), p = docXT(a), r = docXT("x₂" + b); assert.equal(p.w, r.w); return mot(q.o.filter((o) => gan(goc(o.replace(" rad", "")), p.phi - r.phi, 1e-9)), "bằng độ lệch pha"); } },
  { id: "vl2", has: "chỉ cần biết tần số góc ω là tính được", right: (q) => { // đổi A, φ mà giữ ω: đại lượng không đổi là đại lượng chỉ cần ω
    const D = { "số dao động mà vật thực hiện trong một phút": (d) => (60 * d.w) / (2 * PI), "vị trí và chiều chuyển động của vật lúc t = 0": (d) => liDo(d, 0) + 100 * Math.sign(vanToc(d, 0)), "quãng đường vật đi được trong một dao động": (d) => 4 * d.A, "li độ lớn nhất mà vật có thể đạt tới": (d) => d.A };
    return mot(q.o.filter((o) => { assert.ok(o in D, o); return gan(D[o]({ A: 3, w: 2, phi: 0.4 }), D[o]({ A: 5, w: 2, phi: -1 })); }), "chỉ phụ thuộc ω"); } },
  { id: "vl2", has: "cảm biến khoảng cách vẽ li độ", right: (q) => { const g = docLuoi(q.svg, "đồ thị x–t"), s = hinhSin(g.net[0].p, "đồ thị x–t"); assert.ok(g.x === "t (s)" && g.net.length === 1); coX(q, "lần đầu lúc " + vn(s.t0) + " s, lần tiếp theo lúc " + vn(s.t0 + s.T) + " s"); return s.T; } },
  { id: "vl2", has: "có gia tốc mang dấu dương và lớn nhất khi vật ở", right: (q) => { const X = { "vị trí biên phía âm": -1, "vị trí biên phía dương": 1, "vị trí cân bằng": 0, "li độ bằng nửa biên độ": 0.5 }; const a = q.o.map((o) => { assert.ok(o in X); return -X[o]; }); assert.ok(Math.max(...a) > 0); return q.o[a.indexOf(Math.max(...a))]; } },
  { id: "vl2", has: "x = 4cos(10t)", right: (q) => { const d = docXT(q.q); return "a = −" + vn(d.w ** 2 * d.A) + "cos(" + vn(d.w) + "t) (cm/s²)"; } },
  { id: "vl2", has: "lại đổi chiều chuyển động một lần", right: (q) => 2 * so(q.q, "cứ cách # s lại đổi chiều")[0] },
  { id: "vl2", has: "Một chiếc đu quay bán kính", right: (q) => { const [r] = so(q.q, "đu quay bán kính # m"), [w] = so(q.q, "với tốc độ góc # rad/s"); return gon(r * w); } },
  { id: "vl2", has: "Hai quả nặng P và Q treo dưới hai lò xo cạnh nhau", right: (q) => {
    const [A, T] = so(q.q, "cùng biên độ # cm, cùng chu kì # s"), P = { A, w: (2 * PI) / T, phi: 0 }, Q = { A, w: (2 * PI) / T, phi: -PI / 2 }, [t2, s] = so(q.o[2], "Trong # s đầu tiên, mỗi quả nặng đi được # cm"); coY(q, 0, /^Hai quả nặng luôn chuyển động ngược chiều nhau\.$/); coY(q, 1, /^Sau một phần tư chu kì, P qua vị trí cân bằng còn Q ở vị trí cao nhất\.$/); coY(q, 3, /^Sau nửa chu kì, hai quả nặng ở ngang nhau\.$/);
    assert.ok(/P ở vị trí cao nhất, còn Q qua vị trí cân bằng và đang đi lên/.test(q.q) && gan(liDo(P, 0), A) && Math.abs(liDo(Q, 0)) < 1e-9 && vanToc(Q, 0) > 0); const giua = 0.375 * T; coX(q, "trong phần tư chu kì thứ hai, cả hai cùng đi xuống"); assert.ok(vanToc(P, giua) < 0 && vanToc(Q, giua) < 0);
    return [false, Math.abs(liDo(P, T / 4)) < 1e-9 && gan(liDo(Q, T / 4), A), gan(s, (4 * A * t2) / T), Math.abs(liDo(P, T / 2) - liDo(Q, T / 2)) < 1e-9]; } },
  { id: "vl2", has: "x = 8cos(5πt)", right: (q) => { const d = docXT(q.q), [t] = so(q.q, "đến lúc t = # s"), [x] = so(q.q, "vị trí có li độ # cm bao nhiêu lần"); return soLan((u) => liDo(d, u), x, 0, t); } },
  { id: "vl2", has: "Trong một động cơ xe máy, pit-tông", right: (q) => { const [d, n] = so(q.q, "cách nhau # mm; mỗi phút pit-tông thực hiện # dao động"); return (2 * PI * n * (d / 2000)) / 60; } },
  { id: "vl2", has: "một chiếc phao trên mặt biển", essay: (q) => {
    const [d, t] = so(q.q, "cách nhau # cm; cứ # s phao lại lên tới vị trí cao nhất một lần"), A = d / 2, T = t, w = (2 * PI) / T, [t1] = so(q.q, "Tính li độ của phao lúc t = # s"), x = A * Math.cos(w * t1), g = (w * w * A) / 100; assert.ok(/chiều dương hướng lên, t = 0 là lúc phao ở vị trí cao nhất/.test(q.q));
    const pt = "x = " + vn(A) + "cos(2πt/" + vn(T) + ") (cm)"; coThang(q, "Lúc t = 0 phao ở biên phía dương nên φ = 0", "Lúc t = " + vn(t1) + " s: x = ", "= " + vn(A) + " cm", "= " + vn(T) + " s", "ω = 2π/" + vn(T) + " rad/s", pt, "= " + vn(gon(x)) + " cm", "ω²A = (2π/" + vn(T) + ")² · " + vn(A / 100) + " ≈ " + vn(g, 1) + " m/s²"); coX(q, pt, "≈ " + vn(g, 1) + " (m/s²)"); coDapSo(q, "a) A = " + vn(A) + " cm, T = " + vn(T) + " s, ω = 2π/" + vn(T) + " rad/s", "b) " + pt, "c) " + vn(gon(x)) + " cm", "ở vị trí cao nhất và vị trí thấp nhất, " + vn(g, 1) + " m/s²"); } },
  { id: "vl2", has: "ra cách vị trí cân bằng 3 cm rồi thả nhẹ", right: (q) => { const [a, T, b] = so(q.q, "cách vị trí cân bằng # cm rồi thả nhẹ, vật dao động điều hoà với chu kì # s. Nếu kéo vật ra cách vị trí cân bằng # cm rồi thả nhẹ"); assert.ok(b === 2 * a && q.o.includes(vn(2 * T) + " s")); coX(q, "vẫn là " + vn(T) + " s"); return vn(T) + " s"; } }, // T = 2π√(m/k) không có biên độ
  { id: "vl2", has: "Một chiếc xe nhỏ gắn vào đầu lò xo", right: (q) => { const [W] = so(q.q, "với cơ năng # J"), [A] = so(q.q, "cách vị trí cân bằng # cm"); return gon((2 * W) / (A / 100) ** 2); } },
  { id: "vl2", has: "Hình bên ghi lại động năng Wđ", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị động năng"), d = g.net[0]; assert.ok(g.x === "t (s)" && g.y === "Wđ (mJ)" && g.net.length === 1);
    const W = gon(Math.max(...d.p.map((p) => p[1])), 2), dinh = d.p.filter((p, i) => i && i < d.p.length - 1 && p[1] > d.p[i - 1][1] && p[1] > d.p[i + 1][1]).map((p) => p[0]), T = gon(2 * (dinh[1] - dinh[0]), 3); d.p.forEach((p) => assert.ok(Math.abs(p[1] - W * Math.sin((2 * PI * p[0]) / T) ** 2) < 0.02 * W, "động năng biến thiên theo bình phương hàm sin")); assert.ok(dinh.length === 2);
    const [W0] = so(q.o[1], "Cơ năng của con lắc bằng # mJ"), [T0] = so(q.o[2], "Chu kì dao động của vật bằng # s"), [t1] = so(q.o[3], "Lúc t = # s, động năng bằng thế năng"); coY(q, 0, /^Lúc t = 0, vật đi qua vị trí cân bằng\.$/); coX(q, "= " + vn(T) + " (s)", "bằng " + vn(W) + " mJ", "= " + vn(W / 2) + " (mJ)");
    return [gan(d.p[0][1], W, 1e-3), gan(W0, W, 1e-3), gan(T0, T, 1e-3), Math.abs(tai(d.p, t1) - W / 2) < 0.05]; } },
  { id: "vl2", has: "chu kì dao động của một con lắc đơn tăng lên gấp 1,5 lần", right: (q) => { const [k] = so(q.q, "tăng lên gấp # lần"); assert.ok(q.o.includes("gấp " + vn(Math.sqrt(k), 2) + " lần dây cũ")); return "gấp " + vn(k ** 2) + " lần dây cũ"; } },
  { id: "vl2", has: "Vật nặng khối lượng 100 g", right: (q) => { const g = docLuoi(q.svg, "đồ thị x–t"), s = hinhSin(g.net[0].p, "đồ thị x–t"), [m] = so(q.q, "khối lượng # g"); assert.ok(g.y === "x (cm)" && /Lấy π² = 10\./.test(q.q)); coX(q, "A = " + vn(s.A) + " cm", "T = " + vn(s.T) + " s"); return gon(0.5 * (m / 1000) * (40 / s.T ** 2) * (s.A / 100) ** 2 * 1000); } },
  { id: "vl2", has: "Hình bên vẽ một lò xo nhẹ", right: (q) => { const h = docLoXo(q.svg, "lò xo"), d = h.treo - h.chua, [g] = so(q.q, "Lấy g = # m/s², π² = 10"); coX(q, vn(h.treo) + " − " + vn(h.chua) + " = " + vn(d) + " (cm)"); return gon(2 * Math.sqrt((10 * d) / 100 / g)); } },
  { id: "vl2", has: "bằng 3/4 độ cao lớn nhất", right: (q) => { const [v] = so(q.q, "có tốc độ # m/s khi qua vị trí thấp nhất"), m = /bằng (\d)\/(\d) độ cao lớn nhất/.exec(q.q); return v * Math.sqrt(1 - m[1] / m[2]); } },
  { id: "vl2", has: "của một con lắc dao động tắt dần", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị tắt dần"), d = docTatDan(g.net[0].p, "đồ thị tắt dần"); assert.ok(g.x === "t (s)" && g.y === "x (cm)"); const [T] = so(q.o[0], "Chu kì dao động của con lắc vào khoảng # s"), [g1] = so(q.o[1], "Sau mỗi chu kì, biên độ đều giảm đi # cm"), [b2] = so(q.o[3], "Sau hai chu kì, biên độ còn # cm"); coY(q, 2, /^Sau mỗi chu kì, cơ năng của con lắc còn lại một nửa\.$/);
    coX(q, d.bien.slice(0, 3).map((b) => vn(b, 1) + " cm").join(", ")); return [gan(T, d.T), d.bien.slice(1).every((b, i) => Math.abs(d.bien[i] - b - g1) < 0.05), Math.abs((d.bien[1] / d.bien[0]) ** 2 - 0.5) < 0.01, Math.abs(d.bien[2] - b2) < 0.03]; } },
  { id: "vl2", has: "mất 10% cơ năng", right: (q) => { const [p] = so(q.q, "mất #% cơ năng"), [n] = so(q.q, "Sau # chu kì"); return gon(100 * (1 - p / 100) ** n); } },

  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Hydrogen được sản xuất từ khí thiên nhiên", right: (q) => { const pt = ptCua(q.q); assert.ok(canBang(pt)); return bieuThucKC(pt); } },
  { id: "hh1", has: "Khi đun nóng thêm, giữ nguyên các điều kiện khác", right: (q) => mot(q.o.filter((o) => { const pt = ptCua(o); assert.ok(canBang(pt)); return CHIEU[chuyenDich(pt, deltaH(o), "tăng nhiệt độ")] === "chiều thuận"; }), "chuyển dịch theo chiều thuận") },
  { id: "hh1", has: "Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺", right: (q) => {
    const pt = ptCua(q.q), kt = ptCua(q.x); assert.ok(canBang(pt) && canBang(kt) && heSo(kt, "Fe³⁺") === 1 && heSo(kt, "OH⁻") === 3); coY(q, 0, /FeCl₃ đậm đặc thì màu đỏ của dung dịch đậm lên\.$/); coY(q, 1, /KSCN thì màu đỏ của dung dịch nhạt đi\.$/); coY(q, 2, /NaOH vào thì màu đỏ của dung dịch nhạt đi\.$/); coY(q, 3, /^Cho thêm FeCl₃ thì hằng số cân bằng KC lớn lên\.$/);
    return [chuyenDich(pt, null, "thêm Fe³⁺") === 1, chuyenDich(pt, null, "thêm SCN⁻") === -1, chuyenDich(pt, null, "bớt Fe³⁺") === -1, false]; } }, // KC chỉ phụ thuộc nhiệt độ
  { id: "hh1", has: "vào bình phản ứng kín thể tích 5 L", right: (q) => { const [a, b, V] = so(q.q, "Nạp # mol SO₂ và # mol O₂ vào bình phản ứng kín thể tích # L"), [c] = so(q.q, "lúc này có # mol SO₃"), pt = ptCua(q.q), k = c / heSo(pt, "SO₃"); assert.ok(canBang(pt)); return gon(tinhKC(pt, { "SO₃": c / V, "SO₂": (a - k * heSo(pt, "SO₂")) / V, "O₂": (b - k * heSo(pt, "O₂")) / V })); } },
  { id: "hh1", has: "Men răng có thành phần chính", right: (q) => { const pt = ptCua(q.q), th = ptCua(q.x); assert.ok(canBang(pt) && canBang(th) && heSo(th, "H⁺") === 1 && heSo(th, "OH⁻") === 1); return "giảm nồng độ OH⁻, cân bằng chuyển dịch theo " + CHIEU[chuyenDich(pt.replace(/\(aq\)|\(s\)/g, ""), null, "bớt OH⁻")]; } },
  { id: "hh1", has: "ion nào sau đây vừa có thể cho, vừa có thể nhận proton", right: (q) => mot(q.o.filter(luongTinh), "lưỡng tính") },
  { id: "hh1", has: "Ở 25 °C, dung dịch nào sau đây có môi trường base", right: (q) => mot(q.o.filter((o) => { const m = /^Dung dịch có \[(H⁺|OH⁻)\] = (\S+) mol\/L$/.exec(o); assert.ok(m, o); const h = m[1] === "H⁺" ? val(m[2]) : 1e-14 / val(m[2]); return h < 0.99e-7; }), "có môi trường base") },
  { id: "hh1", has: "Cốc (1) đựng dung dịch HCl", right: (q) => {
    const [c] = so(q.q, "cùng nồng độ # mol/L"), [p2] = so(q.o[0], "Dung dịch trong cốc (2) có pH nhỏ hơn #"), [p1] = so(q.o[1], "Dung dịch trong cốc (1) có pH bằng #"); assert.ok(dienLiManh("HCl") && !dienLiManh("CH₃COOH")); coY(q, 2, /^Để trung hoà hết acid, hai cốc cần số mol NaOH bằng nhau\.$/); coY(q, 3, /lúc đầu cốc \(2\) sủi bọt mạnh hơn\.$/);
    const h2 = Math.sqrt(1.75e-5 * c); return [-Math.log10(h2) < p2, gan(-Math.log10(c), p1), true, h2 > c]; } }, // hằng số phân li của acetic acid 1,75 · 10⁻⁵
  { id: "hh1", has: "nhúng vào dung dịch phèn nhôm", right: (q) => { const pt = ptCua(q.x); assert.ok(canBang(pt) && chuyenDich(pt, null, "thêm Al³⁺") === 1 && heSo(pt, "H⁺") === 1); return "ion Al³⁺ phản ứng với nước, tạo ra ion H⁺"; } },
  { id: "hh1", has: "mililít nước cất vào 20 mL dung dịch HCl", right: (q) => { const [V, a] = so(q.q, "vào # mL dung dịch HCl có pH = #"), [b] = so(q.q, "để được dung dịch có pH = #"); assert.equal(so(q.q, "sau khi pha loãng là # mL cộng với thể tích nước thêm vào")[0], V); return gon(V * 10 ** (b - a) - V); } },
  { id: "hh1", has: "Một loại nước thông cống chứa NaOH", essay: (q) => {
    const [v0, v1] = so(q.q, "người ta lấy # mL nước thông cống, thêm nước cất cho đủ # mL"), [va] = so(q.q, "Mỗi lần lấy # mL dung dịch A"), [c] = so(q.q, "dung dịch HCl # mol/L"), v = so(q.q, "dùng hết # mL; # mL; # mL dung dịch HCl"), tb = gon(sum(v) / 3), cA = gon((c * tb) / va), c0 = gon((cA * v1) / v0); assert.ok(canBang(ptCua(q.x)));
    coThang(q, "/3 = " + vn(tb) + " mL", "= " + vn(cA) + " mol/L", vn(v1) + " : " + vn(v0) + " = " + vn(v1 / v0) + " lần", "= " + vn(c0) + " mol/L", "màu hồng thì mất màu"); coX(q, "= " + vn(cA) + " (mol/L)", "= " + vn(c0) + " (mol/L)"); coDapSo(q, "b) " + vn(cA) + " mol/L", "c) " + vn(c0) + " mol/L"); } },
  { id: "hh1", has: "người ta trộn một ít bột khai", right: (q) => { const pt = ptCua(q.x); assert.ok(canBang(pt) && ["NH₃", "CO₂", "H₂O"].every((f) => heSo(pt, f) === 1)); const m = mot(q.o.filter((f) => congThuc(f).C), "chứa carbon"); assert.ok(tach(pt)[0][0].f === m); return m; } },
  { id: "hh1", has: "N₂ là chất khử trong phản ứng nào", right: (q) => mot(q.o.filter((pt) => { assert.ok(canBang(pt)); const sp = tach(pt)[1].find((c) => c.nt.N); return soOxi(sp.f, "N") > soOxi("N₂", "N"); }), "làm tăng số oxi hoá của nitrogen") },
  { id: "hh1", has: "Hình bên vẽ ba cách thu khí", right: (q) => { const h = docThuKhi(q.svg, "thu khí"); assert.deepEqual(h, { 1: "úp", 2: "ngửa", 3: "qua nước" }); assert.ok(KL("NH₃") < 29); assert.ok(q.o.includes("Cách (1) hoặc cách (3)")); return "Chỉ cách (" + mot(Object.keys(h).filter((k) => h[k] === "úp"), "úp miệng bình") + ")"; } }, // nhẹ hơn không khí, tan nhiều trong nước
  { id: "hh1", has: "Trộn N₂ và H₂ theo tỉ lệ 1 : 3", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị NH₃"), a = duongCua(q.svg, g, "(1)", "đồ thị NH₃").p, b = duongCua(q.svg, g, "(2)", "đồ thị NH₃").p, pt = ptCua(q.q), H = deltaH(q.q); assert.ok(g.x === "p (bar)" && g.y === "NH₃ (%)" && canBang(pt) && heSo(pt, "H₂") === 3);
    [a, b].forEach((p) => assert.ok(p.every((v, i) => !i || v[1] > p[i - 1][1]), "đường đi lên")); assert.ok(a.every((v) => v[0] === 0 || v[1] > tai(b, v[0])) && chuyenDich(pt, H, "tăng áp suất") === 1); // đường (1) nằm trên: nhiệt độ thấp hơn vì phản ứng toả nhiệt
    const nd = so(q.q, "một đường ứng với # °C, một đường ứng với # °C"), nhietDo = chuyenDich(pt, H, "tăng nhiệt độ") === -1 ? Math.min(...nd) : Math.max(...nd), [T] = so(q.o[1], "Đường (1) ứng với # °C"), [p, d] = so(q.o[3], "Ở # bar, phần trăm NH₃ đọc trên đường (1) gấp khoảng # lần trên đường (2)"); coY(q, 0, /^Ở cùng một nhiệt độ, áp suất càng cao thì phần trăm NH₃ càng lớn\.$/); coY(q, 2, /^Cho thêm bột sắt làm chất xúc tác/); coX(q, "khoảng " + vn(tai(a, p), 0) + "% và " + vn(tai(b, p), 0) + "%");
    return [true, T === nhietDo, chuyenDich(pt, H, "xúc tác") !== 0, Math.abs(tai(a, p) / tai(b, p) - d) < 0.2]; } },
  { id: "hh1", has: "Dẫn 7,437 L khí NH₃", right: (q) => { const [V] = so(q.q, "Dẫn # L khí NH₃"), pt = ptCua(q.x); duNT(q, "NH₄NO₃"); assert.deepEqual(so(q.q, "(đo ở # °C, # bar)").concat(so(q.q, "1 mol khí ở # °C, # bar chiếm")), [25, 1, 25, 1]); assert.ok(canBang(pt) && so(q.q, "chiếm # L")[0] === V_MOL); return gon((V / V_MOL) * heSo(pt, "NH₄NO₃") * KL("NH₄NO₃")); } },
  { id: "hh1", has: "qua tháp tổng hợp ammonia", right: (q) => { const [a, b] = so(q.q, "Dẫn # L khí N₂ và # L khí H₂"), [c] = so(q.q, "có thể tích # L"), pt = ptCua(q.x); assert.ok(canBang(pt) && gan(b / a, heSo(pt, "H₂") / heSo(pt, "N₂"))); return (100 * (a + b - c)) / (heSo(pt, "N₂") + heSo(pt, "H₂") - heSo(pt, "NH₃")) / a; } },
  { id: "hh1", has: "Nhiều xe tải chạy dầu", right: (q) => { const [c] = so(q.q, "dung dịch urea #%"), [V] = so(q.q, "Để khử hết # L khí NO"), a = ptCua(q.q), b = ptCua(q.q, 1); duNT(q, "(NH₂)₂CO"); assert.deepEqual(so(q.q, "(đo ở # °C, # bar)").concat(so(q.q, "1 mol khí ở # °C, # bar chiếm")), [25, 1, 25, 1]); assert.ok(canBang(a) && canBang(b) && so(q.q, "chiếm # L")[0] === V_MOL); return gon((((V / V_MOL) * heSo(b, "NH₃")) / heSo(b, "NO") / heSo(a, "NH₃")) * KL("(NH₂)₂CO") / (c / 100)); } },
  { id: "hh1", has: "Đất của một vườn rau đã chua", right: (q) => mot(q.o.filter((f) => !/NH₄/.test(f)), "không có ion ammonium") },

  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "hằng số cân bằng KC của chúng ở 25 °C", right: (q) => { const k = q.o.map((o) => { assert.ok(canBang(ptCua(o))); return so(o, "KC = #")[0]; }), M = Math.max(...k); assert.ok(k.filter((v) => v !== M).every((v) => v < 0.01)); return q.o[k.indexOf(M)]; } },
  { id: "hh2", has: "Đường (1) là đường của", right: (q) => { // số mol lúc cân bằng của từng chất suy từ đường đi xuống và hệ số của phương trình
    const g = docLuoi(q.svg, "đồ thị số mol"), pt = ptCua(q.q), [dau, sp] = tach(pt), A = dau[0].f, [n0] = so(q.q, "Nung nóng # mol khí " + A), D = ["(1)", "(2)", "(3)"].map((k) => duongCua(q.svg, g, k, "đồ thị số mol").p.map((p) => gon(p[1], 2))); assert.ok(g.x === "t (phút)" && g.y === "n (mol)" && g.net.length === 3 && canBang(pt));
    D.forEach((p) => assert.ok(p.slice(-15).every((v) => v === p[p.length - 1]), "cuối đồ thị số mol không đổi: hệ đã cân bằng")); const xuong = mot(D.filter((p) => p[0] === n0 && p[p.length - 1] < n0), "đi xuống từ số mol ban đầu"), xi = (i) => (n0 - xuong[i]) / heSo(pt, A);
    const n = { [A]: (i) => n0 - heSo(pt, A) * xi(i) }; sp.forEach((c) => { n[c.f] = (i) => c.n * xi(i); }); const ten_ = D.map((p) => mot(Object.keys(n).filter((c) => p.every((v, i) => Math.abs(v - n[c](i)) < 0.03)), "khớp mọi điểm của đường"));
    assert.ok(dau.length === 1 && new Set(ten_).size === 3); coX(q, "giữ ở " + vn(xuong[xuong.length - 1]) + " mol", "đường (2) là của " + ten_[1], "đường (3) là của " + ten_[2], "gấp " + heSo(pt, "H₂") + " lần số mol CO"); return ten_[0]; } },
  { id: "hh2", has: "Đẩy pit-tông cho thể tích hỗn hợp còn một nửa", right: (q) => { const pt = ptCua(q.q), k = chuyenDich(pt, null, "tăng áp suất"); assert.ok(canBang(pt)); coY(q, 0, /^Màu tím của hỗn hợp đậm hơn trước\.$/); coY(q, 1, /^Nồng độ của mỗi chất trong xi lanh tăng gấp đôi\.$/); coY(q, 2, /^Cân bằng chuyển dịch theo chiều thuận\.$/); coY(q, 3, /^Số mol I₂ trong xi lanh không thay đổi\.$/); return [true, k === 0 || Object.is(k, -0), k === 1, k === 0 || Object.is(k, -0)]; } },
  { id: "hh2", has: "COCl₂(g) ⇌ CO(g) + Cl₂(g) có KC", right: (q) => { const pt = ptCua(q.q), [K] = so(q.q, "có KC = #"), [c] = so(q.q, "đều có nồng độ # mol/L"); assert.ok(canBang(pt)); const x = gon((c * c) / K); assert.ok(gan(tinhKC(pt, { CO: c, "Cl₂": c, "COCl₂": x }), K)); return x; } },
  { id: "hh2", has: "tạo thành ester CH₃COOC₂H₅", right: (q) => { // nghiệm của x² = KC(a − x)(b − x) trong khoảng (0; a), tìm bằng chia đôi
    const [K] = so(q.q, "có KC = #"), [a, b] = so(q.q, "Trộn # mol CH₃COOH với # mol C₂H₅OH"); assert.ok(canBang("CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O")); let l = 0, r = Math.min(a, b); for (let i = 0; i < 80; i++) { const m = (l + r) / 2; if (m * m < K * (a - m) * (b - m)) l = m; else r = m; } coX(q, vn(K - 1) + "x² − " + vn(K * (a + b)) + "x + " + vn(K * a * b) + " = 0"); return gon(l); } },
  { id: "hh2", has: "Một người hoảng sợ, thở gấp", right: (q) => { const pt = ptCua(q.q).replace(/\(aq\)|\(l\)/g, ""), k = chuyenDich(pt, null, "bớt CO₂"); assert.ok(canBang(pt)); return "cân bằng chuyển dịch theo " + CHIEU[k] + ", pH của máu " + (k === -1 ? "tăng" : "giảm"); } }, // chiều nghịch lấy bớt H⁺ nên pH tăng
  { id: "hh2", has: "Phương trình điện li nào sau đây viết đúng", right: (q) => mot(q.o.filter((o) => { assert.ok(canBang(o)); return /→/.test(o) === dienLiManh(tach(o)[0][0].f); }), "dùng đúng loại mũi tên") },
  { id: "hh2", has: "HNO₂ tan trong nước thì có cân bằng", right: (q) => { const [a, b] = tach(ptCua(q.q)).map((v) => v.map((c) => c.ten)); assert.ok(canBang(ptCua(q.q)) && a.includes("H₂O") && b.includes("H₃O⁺") && CAP.some((c) => c[0] === "H₃O⁺" && c[1] === "H₂O")); return "base, vì nhận proton"; } },
  { id: "hh2", has: "Dung dịch của chất nào dẫn điện tốt nhất", right: (q) => { const n = q.o.map(soIon), M = Math.max(...n); return mot(q.o.filter((_, i) => n[i] === M), "nhiều ion nhất"); } },
  { id: "hh2", has: "Trên thang pH ở hình bên", right: (q) => {
    const d = docThangPH(q.svg, "thang pH"); assert.deepEqual(Object.keys(d).sort(), ["Dầu gội", "Giấm", "Nước biển", "Nước vôi trong"].sort()); const [c] = so(q.o[1], "nồng độ ion OH⁻ là # mol/L"), [k] = so(q.o[3], "Nồng độ ion H⁺ trong giấm gấp # lần trong dầu gội"); coY(q, 0, /^Nhúng giấy quỳ tím vào mẫu nước biển thì giấy hoá đỏ\.$/); coY(q, 2, /^Trộn hai thể tích bằng nhau của giấm và nước vôi trong thì pH của dung dịch thu được bằng trung bình cộng pH của hai mẫu\.$/);
    // giấm pH = 3 là acetic acid khoảng 0,06 mol/L, nhiều hơn OH⁻ của nước vôi trong nên sau khi trộn vẫn có môi trường acid
    const h = 10 ** -d["Giấm"]; assert.ok((h * h) / 1.75e-5 > 10 ** (d["Nước vôi trong"] - 14)); coX(q, "nước biển có pH = " + d["Nước biển"], "pH = " + d["Giấm"] + " và pH = " + d["Dầu gội"]); return [d["Nước biển"] <= 6, gan(c, 10 ** (d["Nước vôi trong"] - 14), 1e-6), false, gan(k, 10 ** (d["Dầu gội"] - d["Giấm"]), 1e-6)]; } },
  { id: "hh2", has: "Cho 0,46 g sodium vào nước", right: (q) => { const [m] = so(q.q, "Cho # g sodium"), [V] = so(q.q, "thu được # mL dung dịch"), pt = ptCua(q.x); duNT(q, "Na"); assert.ok(canBang(pt)); return gon(14 + Math.log10(((m / KL("Na")) * heSo(pt, "NaOH")) / heSo(pt, "Na") / (V / 1000)), 6); } },
  { id: "hh2", has: "Dung dịch của một acid yếu HX", right: (q) => { const [c, p] = so(q.q, "có nồng độ # mol/L và pH = #"); return gon((100 * 10 ** -p) / c); } },
  { id: "hh2", has: "Nạp đầy khí NH₃ khô vào bình cầu", right: (q) => { // khí tan nhiều trong nước (NH₃, HCl) thì áp suất trong bình giảm mạnh; N₂ tan rất ít
    const TAN = { "NH₃": true, HCl: true, "N₂": false }; assert.equal(docDaiPhun(q.svg, "bình cầu"), "NH₃"); coY(q, 0, /^Nước phun lên là vì áp suất khí trong bình giảm nhanh\.$/); coY(q, 3, /^Nếu thành bình còn ướt trước khi nạp khí thì nước phun lên mạnh hơn\.$/);
    return [TAN["NH₃"], ...[1, 2].map((i) => TAN[/^Thay NH₃ bằng khí (\S+) khô thì nước cũng phun lên thành tia\.$/.exec(q.o[i])[1]]), false]; } },
  { id: "hh2", has: "HNO₃ chỉ thể hiện tính acid", right: (q) => mot(q.o.filter((pt) => { assert.ok(canBang(pt)); const [a, b] = tach(pt), KL_ = { Cu: 2, Fe: 3 }; assert.ok(a.some((c) => c.f === "HNO₃")); return b.filter((c) => c.nt.N).every((c) => soOxi(c.f, "N", KL_) === soOxi("HNO₃", "N")); }), "giữ nguyên số oxi hoá của nitrogen") },
  { id: "hh2", has: "qua ống đựng CuO dư nung nóng", right: (q) => { const [m] = so(q.q, "Dẫn # g khí NH₃"), pt = ptCua(q.q); duNT(q, "NH₃", "Cu"); assert.ok(canBang(pt)); return gon(((m / KL("NH₃")) * heSo(pt, "Cu") * KL("Cu")) / heSo(pt, "NH₃")); } },
  { id: "hh2", has: "Phân đạm ammonium sulfate được sản xuất từ ammonia", essay: (q) => {
    const pt = ptCua(q.q), f = "(NH₄)₂SO₄", [m] = so(q.q, "để sản xuất # tấn (NH₄)₂SO₄"), [h] = so(q.q, "hiệu suất phản ứng là #%"), [b] = so(q.q, "cần bón # kg nitrogen"); duNT(q, f); assert.ok(canBang(pt) && soOxi("NH₃", "N") === -3 && soOxi("NH₄Cl", "N", { Cl: -1 }) === -3 && soOxi("H₂SO₄", "S") === 6 && soOxi("Na₂SO₄", "S") === 6); coThang(q, "của N (−3) và của S (+6) không đổi", "nên là base", vn(KL(f)) + " kg " + f + " chứa " + vn(2 * NTK.N) + " kg N"); const n = (m * 1000) / KL(f), a = (n * heSo(pt, "NH₃") * KL("NH₃")) / (h / 100), N = 2 * NTK.N, p = (100 * N) / KL(f), kq = (b * KL(f)) / N;
    coThang(q, "= " + vn(n) + " kmol, cần " + vn(n * heSo(pt, "NH₃")) + " kmol NH₃", "= " + vn(a) + " kg", "≈ " + vn(p, 1) + "%", "= " + vn(kq) + " kg", "dùng " + vn(p, 1) + "% được khoảng " + vn((100 * b) / +p.toFixed(1), 1) + " kg"); coX(q, "= " + vn(a) + " (kg)", "≈ " + vn(p, 1) + "%", "= " + vn(kq) + " (kg)"); coDapSo(q, "b) " + vn(a) + " kg", "c) " + vn(p, 1) + "%", "d) " + vn(kq) + " kg"); } },
  { id: "hh2", has: "1 L nước (nặng 1 000 g) hoà tan được nhiều nhất", right: (q) => { const [m0] = so(q.q, "1 L nước (nặng # g)"), [V] = so(q.q, "khoảng # L khí NH₃"); duNT(q, "NH₃"); assert.deepEqual(so(q.q, "Ở # °C, # bar, # L nước"), [25, 1, 1]); assert.ok(so(q.q, "chiếm # L")[0] === V_MOL); const m = (V / V_MOL) * KL("NH₃"); coX(q, "≈ " + vn(m, 0) + " (g)"); return (100 * m) / (m0 + m); } },
  { id: "hh2", has: "xe cộ của một thành phố thải ra", right: (q) => { const [m] = so(q.q, "thải ra # tấn NO₂"), [p] = so(q.q, "Giả sử #% lượng khí này"), a = ptCua(q.q), b = ptCua(q.x); duNT(q, "CaCO₃", "HNO₃"); assert.ok(canBang(a) && canBang(b)); return gon((((((m / KL("NO₂")) * p) / 100) * heSo(a, "HNO₃")) / heSo(a, "NO₂") / heSo(b, "HNO₃")) * KL("CaCO₃")); } }
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set(), lamTron = (x, k) => Math.round(x * 10 ** k + 1e-9 * Math.sign(x)) / 10 ** k;
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), nguon = c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], cau = m.kho.filter((q) => q.q.includes(c.has));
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
// câu trả lời bằng số: lời giải viết ra đúng đáp án ở vị trí kết quả
MON.forEach((m) => m.kho.filter((q) => q.type === "num").forEach((q) => assert.ok(new RegExp("(?:=|≈|là)\\s+" + escRe(vn(q.ans)) + "(?![\\d,])", "u").test(q.x), ten.get(q) + ": lời giải chưa viết ra đáp án " + vn(q.ans))));
// bộ đọc hình, hàm hoá học bắt được chỗ cố ý viết sai
{
  const cau = (has) => { const d = MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)); assert.equal(d.length, 1, has); return d[0]; }, hinh = (has) => cau(has).svg, sai = (has, doi) => { const c = CHECKS.find((x) => x.has === has); return c.right(Object.assign({}, cau(has), doi)); };
  const vt = hinh("như đồ thị ở hình bên"), xt = hinh("cảm biến khoảng cách vẽ li độ"), td = hinh("của một con lắc dao động tắt dần"), b4 = hinh("bốn đồ thị li độ"), cl = hinh("giữa P và Q; K là"), tk = hinh("ba cách thu khí"), ph = hinh("Trên thang pH"), dp = hinh("Nạp đầy khí NH₃"), nh = hinh("Trộn N₂ và H₂"), nl = hinh("ghi lại động năng Wđ");
  assert.deepEqual(hinhSin(docLuoi(vt, "thử").net[0].p, "thử"), { A: 40, T: 2, t0: 0.5 }); assert.deepEqual(hinhSin(docLuoi(xt, "thử").net[0].p, "thử"), { A: 5, T: 1.6, t0: 0.4 }); assert.throws(() => docLuoi(vt.replace(">1,5</text>", ">1,4</text>"), "thử"), /tỉ lệ/); assert.throws(() => docLuoi(xt.replace(">−5</text>", ">−4</text>"), "thử"), /tỉ lệ/);
  const t0 = docTatDan(docLuoi(td, "thử").net[0].p, "thử"); assert.ok(t0.T === 2 && [8, 4, 2, 1].every((v, i) => Math.abs(t0.bien[i] - v) < 0.03)); assert.throws(() => docTatDan(docLuoi(xt, "thử").net[0].p, "thử"), /tỉ số|cách đều|khớp|tắt dần/);
  assert.equal(docBonXT(b4.replace(">(1)<", ">(k)<").replace(">(2)<", ">(1)<").replace(">(k)<", ">(2)<"), "thử")[1], "hình sin"); assert.throws(() => docBonXT(b4.replace(/<polyline [^>]*>/, ""), "thử"), /bốn đồ thị/);
  assert.deepEqual(docConLac(cl, "thử"), { P: 1.25, K: 0, Q: 1.25 }); assert.equal(docConLac(cl.replace(">1,25 cm<", ">2 cm<"), "thử").Q, 2); assert.throws(() => docConLac(cl.replace(">K<", ">P<"), "thử"), /một tên/);
  assert.equal(docThuKhi(tk.replace(">(1)<", ">(k)<").replace(">(3)<", ">(1)<"), "thử")[1], "qua nước"); assert.throws(() => docThuKhi(tk.replace(/<rect [^>]*>/g, ""), "thử"), /chậu nước/);
  assert.equal(docThangPH(ph, "thử")["Nước vôi trong"], 12); assert.throws(() => docThangPH(ph.replace(">9</text>", ">19</text>"), "thử"), /dưới vạch/); assert.equal(docDaiPhun(dp.replace("khí NH₃ khô", "khí HCl khô"), "thử"), "HCl"); assert.throws(() => docDaiPhun(dp.replace(/<circle [^>]*>/, ""), "thử"), /một bình cầu/);
  assert.throws(() => duongCua(nh, docLuoi(nh, "thử"), "(3)", "thử"), /một nhãn/); assert.throws(() => sai("Hình bên ghi lại động năng Wđ", { svg: nl.replace(">Wđ (mJ)<", ">Wt (mJ)<") })); assert.deepEqual(sai("Hình bên ghi lại động năng Wđ", { svg: nl.replace(/>(\d)0<\/text>/g, (m, d) => ">" + 2 * d + "0</text>") , x: cau("Hình bên ghi lại động năng Wđ").x.replace("bằng 40 mJ", "bằng 80 mJ").replace("= 20 (mJ)", "= 40 (mJ)") }), [false, false, false, true]);
  const lx = hinh("Hình bên vẽ một lò xo nhẹ"), sm = hinh("Đường (1) là đường của"); assert.deepEqual(docLoXo(lx, "thử"), { chua: 20, treo: 29 }); assert.throws(() => docLoXo(lx.replace(">29 cm<", ">24 cm<"), "thử"), /cùng tỉ lệ/); assert.throws(() => docLoXo(lx.replace(/<rect [^>]*>/, ""), "thử"), /một vật/);
  assert.equal(sai("Đường (1) là đường của", { svg: sm.replace(">(1)<", ">(k)<").replace(">(3)<", ">(1)<").replace(">(k)<", ">(3)<"), x: "giữ ở 3 mol, gấp 2 lần số mol CO, đường (2) là của H₂, đường (3) là của CH₃OH" }), "CO"); assert.throws(() => docLuoi(sm.replace(/ stroke="ink" stroke-width="2.5"/, ' stroke="acc" stroke-width="2.5"'), "thử"), /ba đường/);
  // công thức, phương trình, cân bằng
  assert.ok(KL("(NH₄)₂SO₄") === 132 && KL("(NH₂)₂CO") === 60 && KL("NH₄NO₃") === 80 && canBang("Ca₅(PO₄)₃OH(s) ⇌ 5Ca²⁺(aq) + 3PO₄³⁻(aq) + OH⁻(aq)") && canBang("Al³⁺ + H₂O ⇌ Al(OH)²⁺ + H⁺") && !canBang("Fe³⁺ + SCN⁻ ⇌ FeSCN⁺") && !canBang("N₂ + H₂ ⇌ 2NH₃"));
  const nh3 = "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)"; assert.deepEqual(["tăng áp suất", "tăng nhiệt độ", "bớt NH₃", "thêm NH₃", "xúc tác"].map((t) => chuyenDich(nh3, -1, t)), [1, -1, 1, -1, 0]); assert.equal(Math.abs(chuyenDich("H₂(g) + I₂(g) ⇌ 2HI(g)", null, "tăng áp suất")), 0);
  assert.ok(bieuThucKC(nh3) === "KC = [NH₃]²/([N₂][H₂]³)" && gan(tinhKC(nh3, { "N₂": 0.5, "H₂": 0.1, "NH₃": 0.2 }), 80) && soOxi("HNO₃", "N") === 5 && soOxi("NH₃", "N") === -3 && soOxi("Mg₃N₂", "N") === -3 && soOxi("Cu(NO₃)₂", "N") === 5 && soOxi("Fe(NO₃)₃", "N", { Fe: 3 }) === 5 && soOxi("NO₂", "N") === 4);
  assert.ok(luongTinh("HS⁻") && !luongTinh("S²⁻") && !luongTinh("NH₄⁺") && !luongTinh("Na⁺") && soIon("Na₂SO₄") === 3 && soIon("KCl") === 2 && soIon("CH₃COOH") === 0);
  assert.ok(gan(goc("−2π/3"), (-2 * PI) / 3) && gan(goc("π"), PI) && docXT("x₂ = 7cos(10t + π/3) (cm)").w === 10 && soLan((t) => Math.cos(2 * PI * t), 0.5, 0, 2) === 4);
  // đổi số liệu của đề thì đáp án tính được đổi theo
  const doi = (has, a, b) => { const q = cau(has); assert.ok(q.q.includes(a), a); return sai(has, { q: q.q.replace(a, b) }); };
  assert.ok(gan(doi("Trên trạm vũ trụ", "750 N/m", "600 N/m"), 48) && gan(sai("mililít nước cất vào 20 mL dung dịch HCl", { q: cau("mililít nước cất vào 20 mL dung dịch HCl").q.split("20 mL").join("50 mL") }), 450) && gan(doi("Dung dịch của một acid yếu HX", "nồng độ 0,05 mol/L", "nồng độ 0,1 mol/L"), 1) && gan(doi("vào bình phản ứng kín thể tích 5 L", "thể tích 5 L", "thể tích 2,5 L"), 45));
}

/* ---------- câu khái niệm nhiều lựa chọn (không có phép tính, không có hình) ----------
   [nguồn, đoạn chữ của đề, đáp án đúng, cụm chữ của sách in năm 2026 làm căn cứ]. Câu nào của hai kho cũng khớp đúng một mục CHECKS hoặc đúng
   một dòng ở bảng này; có OnUp-Book thì mọi cụm chữ phải có trong chữ OCR của đúng cuốn (so bỏ dấu, ở phần so sách bên dưới). Câu suy luận
   thì cụm chữ là ý của sách dùng để suy ra đáp án. */
const KHAI_NIEM = [
  ["vl1", "Dao động nào sau đây là dao động tuần hoàn?", "Dao động của màng loa khi loa phát ra một nốt nhạc ngân dài", ["vật trở lại vị trí cũ theo hướng cũ thì dao động của vật đó là tuần hoàn"]],
  ["vl1", "thế năng của con lắc lò xo nằm ngang và của con lắc đơn", "thế năng đàn hồi, thế năng trọng trường", ["Thế năng của con lắc đơn là thế năng trọng trường", "với k là độ cứng của lò xo"]],
  ["vl1", "Thiết bị nào sau đây ứng dụng dao động tắt dần?", "Tay co thuỷ lực giữ cho cánh cửa khép lại êm", ["ứng dụng của dao động tắt dần", "giảm xóc để làm tắt nhanh dao động"]],
  ["vl1", "Dao động nào sau đây là dao động cưỡng bức?", "Mặt bàn rung theo chiếc điện thoại đang rung báo cuộc gọi", ["dao động xảy ra dưới tác dụng của ngoại lực tuần hoàn"]],
  ["vl1", "trước chiếc li thuỷ tinh mỏng", "tần số của âm càng gần tần số riêng của li", ["độ chênh lệch giữa tần số của ngoại lực và tần số riêng của hệ dao động"]],
  ["vl2", "Dao động của con lắc đơn được coi là dao động điều hoà khi", "dây luôn lệch rất ít, không quá khoảng 10°", ["Người ta tạo ra dao động điều hoà của một con lắc đơn với biên độ dao động nhỏ", "gần như"]],
  ["vl2", "động năng lớn nhất của nó", "bằng thế năng lớn nhất", ["Theo định luật bảo toàn năng lượng nếu bỏ qua ma sát thì động năng của vật không mất đi"]],
  ["vl2", "Lò vi sóng làm nóng thức ăn", "Nước", ["tần số dao động riêng của các phân tử nước trong thực phẩm"]],
  ["vl2", "Sau một thời gian đủ dài, dao động của con lắc có biên độ", "không đổi theo thời gian", ["Dao động cưỡng bức có biên độ không đổi"]],
  ["hh1", "trường hợp nào dưới đây là phản ứng một chiều?", "Đốt dây magnesium trong khí oxygen", ["các chất sản phẩm không phản ứng được với nhau để tạo thành các chất đầu"]],
  ["hh1", "Theo nguyên lí Le Chatelier", "làm giảm tác động đó", ["theo chiều làm giảm tác động bên ngoài đó"]],
  ["hh1", "Khi chuẩn độ, dụng cụ nào", "Burette", ["Mở khoá burette nhỏ từng giọt"]],
  ["hh1", "Diêm tiêu Chile", "NaNO₃", ["sodium nitrate thường gọi là diêm tiêu Chile"]],
  ["hh1", "Chất xúc tác của phản ứng này là", "Pt", ["900 °C với xúc tác Pt"]],
  ["hh1", "Phần gọi là “NO_x nhiệt” sinh ra khi", "nhiệt độ rất cao làm N₂ của không khí hoá hợp với O₂", ["Nhiệt độ rất cao trên 3 000 °C"]],
  ["hh2", "kí hiệu [NH₃] chỉ", "nồng độ mol của NH₃ lúc cân bằng", ["là nồng độ mol của các chất"]],
  ["hh2", "pH của một mẫu nước hồ", "máy đo pH", ["Khi cần xác định giá trị pH chính xác hơn, người ta sử dụng máy đo pH"]],
  ["hh2", "Phân tử NH₃ có dạng hình học nào", "Chóp tam giác", ["dạng hình học là chóp tam giác"]],
  ["hh2", "dễ gây ra hiện tượng phú dưỡng nhất?", "Thức ăn của tôm bị thừa nhiều", ["sự dư thừa thức ăn chăn nuôi cũng tạo ra sự dư thừa dinh dưỡng"]],
  ["hh2", "có chứa ion NH₄⁺ hay không", "dung dịch NaOH", ["với dung dịch kiềm, sinh ra khí ammonia có mùi khai"]],
  ["hh2", "một ít khí N₂O. Khí này có tên là", "dinitrogen oxide", ["Dinitrogen oxide | Nitrogen monoxide | Nitrogen dioxide Dinitrogen tetroxide"]],
  ["hh2", "Ammonia hoá lỏng ở −33 °C", "giữa các phân tử NH₃ có liên kết hydrogen", ["khả năng tạo liên kết hydrogen mạnh với nhau", "Ammonia dễ hoá lỏng"]]
];
{
  const dem = new Map(KHAI_NIEM.map((k) => [k, 0]));
  MON.flatMap((m) => m.kho).forEach((q) => {
    const at = ten.get(q) + ": " + q.q.slice(0, 50), d = KHAI_NIEM.filter((k) => ten.get(q).startsWith(k[0] + "#") && q.q.includes(k[1])); d.forEach((k) => dem.set(k, dem.get(k) + 1));
    assert.equal(d.length, daKiem.has(q) ? 0 : 1, at + ": câu cần đúng một mục CHECKS hoặc một dòng KHAI_NIEM"); if (!d.length) return;
    assert.equal(q.type, "mc", at); assert.strictEqual(q.o[0], d[0][2], at + ": đáp án khác bảng KHAI_NIEM");
  });
  dem.forEach((v, k) => assert.equal(v, 1, "dòng KHAI_NIEM khớp đúng một câu: " + k[1]));
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, luỹ thừa của 10, π, + − · : / ( ) √ ½ ² ³ ⁴ % thì tính lại: “=” phải
   đúng, “≈” đúng đến chữ số cuối đã viết. Vế có chữ (tên đại lượng) không tính ở đây, các câu đó đã tính lại ở CHECKS;
   “14cos(4π/3)” thay bằng giá trị trước khi tính. */
const tinhBT = (s) => {
  const t = s.match(/10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[½√()²³⁴π%+−·÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const luy = (v) => { while (["²", "³", "⁴"].includes(t[i])) { v **= { "²": 2, "³": 3, "⁴": 4 }[t[i++]]; phep++; } return v; };
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "√") { v = nhan(); return v === null || v < 0 ? null : (phep++, Math.sqrt(v)); }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (k === "½") v = 0.5; else if (k === "π") v = Math.PI; else if (/^10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(k || "")) return 10 ** mu_(k.slice(2)); else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    v = luy(v); while (t[i] === "%") { i++; v /= 100; }
    if (t[i] === "π" && /^\d/.test(k)) { i++; phep++; v *= luy(Math.PI); } // “2π/20”, “4π²”
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && (["·", "÷", "/"].includes(t[i]) || (t[i] === "(" && t[i - 1] === ")"))) { const k = t[i] === "(" ? "·" : t[i++], u = nhan(); if (u === null) return null; v = k === "·" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/(\d+)?(cos|sin)\(([^()]*)\)/g, (c, k, f, u) => { const v = tinhBT(u); return v ? `(${k || 1} · (${vn(Math[f](v.v), 9)}))` : c; }).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s½√()²³⁴⁻⁰¹⁵⁶⁷⁸⁹π%+−·÷/,])([\d ,½√()²³⁴⁻⁰¹⁵⁶⁷⁸⁹π%+−·÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%²³]+/, "").trim(), l = L && /^[\d(√½]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    // vế phải: bỏ đơn vị trong ngoặc “(mol/L)” và phần chữ đứng sau; là một biểu thức thì tính, không thì lấy số đầu tiên
    const phai = m[k + 2].replace(/\s*\((?=[^\d(√½−])[^()]*\)[^]*$/, "").trim().replace(/[.;,]$/, ""), ca = tinhBT(phai), so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[·+−÷/²³]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(Math.abs(l.v), Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s, ten.get(q)); })));
assert.ok(soPhep >= 90, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
assert.equal(kiemPhepTinh("x = 14cos(4π/3) = 14 · (−0,5) = −7 (cm); g = 4π² · 0,81/1,8² ≈ 9,87 (m/s²); KC = 0,3²/(0,1² · 0,15) = 60; 340 : 85% = 400 (kg); √(2 · 10 · 0,0125) = 0,5 (m/s).", "thử"), 6);
["x = 14cos(4π/3) = 7 (cm)", "x = 14 · (−0,5) = 7 (cm)", "2 · √(10 · 0,009) = 0,3 (s)", "750 · 3,2/40 = 6 (kg)", "½ · 0,1 · 250 · 0,06² = 0,45 (J)", "4π² · 0,81/1,8² ≈ 9,78", "10⁻¹⁴/10⁻¹² = 10⁻³", "0,9³ = 0,7"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
let soPT = 0;
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (H₂SO₄, x₁), không viết H2SO4
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách (bỏ phương trình: “ClO⁻” không phải “clo”)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|canxi|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|sunfat|sunfuric|sunfua|sunfurơ|nitrat|amoniac|amoni|photpho|lưu huỳnh|oxy|este|ancol|côsin|ly độ|phenolphtalein|platin|buret|pipet|pittông|pít-tông)(?![\p{L}])/iu.test(s.replace(PT, " ")), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s), at + ": đơn vị viết khác sách: " + s);
    // mọi phương trình cân bằng (nguyên tử và điện tích); mũi tên chỉ dùng trong phương trình
    const pt = s.match(PT) || []; assert.ok(m === HH || !pt.length, at + ": phương trình hoá học trong câu Vật lí");
    pt.forEach((p) => { assert.ok(canBang(p), at + ": phương trình chưa cân bằng: " + p); soPT++; });
    assert.ok(!/→|⟶|⇌/.test(s.replace(PT, "")), at + ": mũi tên ngoài phương trình: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
  // câu dùng π² = 10 thì lời giải nhắc lại chỗ lấy gần đúng, để con không thắc mắc vì sao khác máy tính
  if (/π² = 10/.test(q.q) && q.type !== "tf4") assert.ok(/π² = 10|4 · 10/.test(q.x), at + ": lời giải dùng π² = 10");
}));
assert.ok(soPT >= 40, "có phương trình hoá học để soát: " + soPT);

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
const TU_CHUNG = [...VL.BAI, ...HH.BAI].flatMap((b) => [b[0], ...b[0].split(". ")]).concat(["mỗi ý sau đúng hay sai", "trình bày lời giải", "đồ thị li độ – thời gian", "đồ thị vận tốc – thời gian", "dao động điều hoà", "vị trí cân bằng", "con lắc lò xo",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến chữ số thập phân thứ hai", "làm tròn kết quả đến hàng đơn vị", "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương", "câu tự luận tự chấm theo thang",
  "hằng số cân bằng KC", "cân bằng chuyển dịch theo chiều thuận", "cân bằng chuyển dịch theo chiều nghịch", "theo thuyết Brønsted – Lowry", "bao nhiêu phần trăm"])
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
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 8 câu chấm tự động ngay trong kho này, từ 10 câu khi tính cả kho cuối kì I (đề “Ôn chủ đề” rút chung hai kho)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), cuaKho = new Set(m.kho.map(Quiz.key));
  const tuDong = (ds, t) => ds.filter((q) => q.topic === t && q.type !== "essay").length;
  CHU_DE.forEach((t) => assert.ok(tuDong(m.kho, t) >= 8 && tuDong(m.kho.concat(m.ck1), t) >= 10, m.ma + ": chủ đề ít câu chấm tự động: " + t));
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
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-\d+ \| (?:\*\*[^*|]+\*\* · )?Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[2], x[3].trim()])), chuong = [...md.matchAll(/\*\*Chương [\dIVX]+\. ([^*]+)\*\*/g)].map((x) => x[1].trim().toLowerCase());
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
   file KHTN 6–9 (năng lượng, âm, acid – base, pH, phân bón), Vật lí, Hoá học 10, 12 (cả câu “Lớp 11 · …” của đề thi thử) hay kho khác của
   Vật lí, Hoá học 11 và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến hàng đơn vị", "trình bày lời giải", "bao nhiêu", "sau đây", "một vật dao động điều hoà", "dao động điều hoà", "vị trí cân bằng", "theo phương trình", "tính bằng giây",
    "một con lắc lò xo", "con lắc lò xo", "một con lắc đơn", "động năng", "thế năng", "cơ năng", "của con lắc", "của vật", "đồ thị li độ – thời gian", "theo thuyết brønsted – lowry", "đóng vai trò", "trong phản ứng", "dạng hình học", "hằng số cân bằng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-khtn.js", "7-khtn.js", "8-khtn.js", "9-khtn.js", "10-vatli.js", "10-hoahoc.js", "11-vatli.js", "11-hoahoc.js", "12-vatli.js", "12-hoahoc.js"], cuaPhien = new Set(MON.flatMap((m) => [...m.DE, m.pool.id]));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && !cuaPhien.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")} | ${p.q.q.slice(0, 160)}`); }); }));
  const GAN_DA_XEM = [];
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
const DON_VI = "(?:°C|°|μg\\/L|mol\\/L|N\\/m|rad\\/s|cm\\/s²|m\\/s²|cm\\/s|m\\/s|Hz|kJ|mJ|J|kmol|mol|rad|kg|mm|cm|mL|tấn|phút|lần|bar|L|g|m|s|N|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−±:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([
  "dao động điều", "động điều hoà", "vị trí cân", "trí cân bằng", "qua vị trí", "vị trí biên", "biên độ dao", "độ dao động", "của dao động", "dao động của", "chu kì dao", "kì dao động", "tần số của", "tần số riêng", "số riêng của", "gia tốc của", "theo thời gian", "lúc t =", "t = 0", "động của vật", "chuyển động của", "một dao động", "vật thực hiện",
  "cân bằng chuyển", "bằng chuyển dịch", "chuyển dịch theo", "dịch theo chiều", "theo chiều thuận", "theo chiều nghịch", "nồng độ mol", "nồng độ oh⁻", "lúc cân bằng", "phân tử nh₃", "nhiệt độ rất", "hoá hợp với", "đi về phía", "ωt + φ", "lần lúc đầu", "bằng thế năng", "nên chu kì", "dung dịch có", "phản ứng với", "khi nồng độ", "xảy ra theo", "g + o₂", "+ o₂ g", "o₂ g ⇌", "n₂ g +", "h₂ g +", "g δrh°298 =", "g kc ="]);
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
// đã xem (Phiên N11-gk1-vatli-hoahoc), không câu nào cho biết đáp án của câu kia. Vật lí: 2π/3 ở vl2#12 là tần số góc của phao, ở vl1#8 là pha ban
// đầu; vl1#21, vl1#25 có chữ “dao động mà”, “tần số dao động” của việc khác; vl1#9, vl2#10 nhắc biên phía âm mà không nói đến gia tốc; vl2#17 nói
// động năng lớn nhất bằng cơ năng, không so với thế năng lớn nhất; các câu nhắc cơ năng tính độ lớn hoặc tỉ số, không nói đại lượng nào giữ nguyên;
// ck1-vl2#6 nói thế năng của lò xo, vl1#14 còn phải chọn thế năng của con lắc đơn. Hoá học: hh1#25 là ion H⁺ do rễ cây nhả ra; Ca(NO₃)₂, phản ứng
// của HNO₃ ở hh2#25 là của đá vôi; hh1#5 dùng NaOH làm kết tủa Fe³⁺; ck1-hh2#2 có phương trình tạo CH₃OH, không nói đường nào của đồ thị; công thức NH₃ có ở gần như mọi câu của chủ đề nhưng không câu nào kèm mùi khai
// (dấu hiệu chính của khí X ở ck1-hh1#7).
const DA_XEM = ["vl2#12 → vl1#8: 2π 3 rad", "vl1#21 → vl2#2: dao động mà", "vl1#25 → vl2#2: số dao động", "vl1#9 → vl2#5: trí biên phía", "vl1#9 → vl2#5: biên phía âm", "vl2#10 → vl2#5: biên phía âm", "vl2#17 → vl2#15: năng lớn nhất",
  "vl1#9 → vl2#23: đổi theo thời", "hh1#25 → hh1#12: ra ion h⁺", "hh2#25 → hh1#25: ca no₃ ₂", "hh1#21 → hh2#2: nh₃ lúc cân", "hh1#5 → hh2#17: dung dịch naoh", "hh2#15 → hh2#20: tử nh₃ có", "hh2#25 → hh2#21: + 2hno₃ →", "hh2#25 → hh2#21: no₃ ₂ +"];
const DA_XEM_CHU_DE = ["ck1-vl2#6 → vl1#14: thế năng đàn", "ck1-vl2#6 → vl1#14: năng đàn hồi", "ck1-vl1#1 → vl2#2: số dao động", "ck1-vl2#7 → vl2#15: năng lớn nhất", "vl2#10 → ck1-vl1#1: khoảng thời gian",
  ...["vl1#15", "vl1#16", "vl2#16", "vl2#17", "vl2#19", "vl2#21"].map((c) => c + " → ck1-vl1#6: cơ năng"),
  "ck1-hh2#5 → hh1#12: nước tạo ra", "ck1-hh2#2 → hh2#3: ch₃oh", ...["hh1#17", "hh1#21", "hh1#22", "hh1#23", "hh1#24", "hh2#15", "hh2#17", "hh2#19", "hh2#20", "hh2#22", "hh2#24"].map((c) => c + " → ck1-hh1#7: nh₃")];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 1,2 s”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Thiết bị nào sau đây ứng dụng dao động tắt dần"), khacH = tim("Diêm tiêu Chile là");
  assert.deepEqual(thuLo([tim("vận động viên chạy đường dài"), gia(khac, "Ví dụ T = 1,2 s.")]), ["1,2 s"]);
  assert.deepEqual(thuLo([tim("vận động viên chạy đường dài"), gia(khac, "Ví dụ d = 1,2 m.")]), []);
  assert.deepEqual(thuLo([tim("Dẫn 7,437 L khí NH₃"), gia(khacH, "Khối lượng muối là 24 g.")]), ["24 g"]);
  assert.ok(thuLo([tim("dễ gây ra hiện tượng phú dưỡng nhất?"), gia(khacH, "Thức ăn của tôm lẫn trong bùn.")]).includes("thức ăn của"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  // căn cứ của câu khái niệm (KHAI_NIEM): cụm chữ có trong đúng cuốn của môn
  MON.forEach((m) => { const cuon = " " + khongDau(fs.readFileSync(SACH.find((f) => f.includes(m.sach)), "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " "; KHAI_NIEM.filter((k) => m.kho.some((q) => ten.get(q).startsWith(k[0] + "#"))).forEach((k) => k[3].forEach((s) => assert.ok(cuon.includes(" " + khongDau(s) + " "), "sách không có “" + s + "” (câu “" + k[1] + "”)"))); });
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  `câu chấm tự động mỗi chủ đề: ${m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình; " + soPhep + " phép tính trong lời giải, " + soPT + " phương trình hoá học đã soát lại.");
console.log("MATH OK");
