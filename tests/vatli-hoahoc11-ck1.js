// Kiểm tra ngân hàng Vật lí 11 và Hoá học 11 cuối kì I của Phiên N11-ck1-vatli-hoahoc (data/banks/11-vatli.js, data/banks/11-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng câu riêng), theo mẫu tests/vatli-hoahoc10-ck1.js; số đề, số
// câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng nguồn ghi ở id); số liệu đọc từ chữ của
// đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 1–14, trừ bài thực hành 10): li độ, vận tốc, gia tốc, độ lệch pha; năng lượng, chu kì của con lắc; cộng hưởng; bước sóng, tần
// số, tốc độ, cường độ sóng, dải sóng điện từ; giao thoa sóng nước, thí nghiệm Young; sóng dừng trên dây, trong ống. Đọc lại hình: đồ thị
// trên lưới có phần âm (biên độ, chu kì, pha của đường hình sin; hai dao động; động năng, thế năng theo li độ; biên độ cưỡng bức theo tần
// số), hình dạng dây có sóng truyền (chiều đi của một điểm), sóng dừng (số bụng), hệ vân sáng.
// Hoá học (Bài 1–13 trừ hai bài ôn tập 3, 9): chiều chuyển dịch cân bằng, hằng số KC (đề cho số liệu, đồ thị), acid – base theo Brønsted –
// Lowry, pH, chuẩn độ; số oxi hoá, hiệu suất, sơ đồ sản xuất; công thức đơn giản nhất, công thức phân tử từ phần trăm khối lượng, phổ khối
// lượng; nhóm chức, đồng phân đọc từ công thức cấu tạo, công thức khung (đếm đồng phân bằng cách dựng mọi khung carbon). Mọi phương trình
// (cả phương trình ion) cân bằng về nguyên tử và điện tích; mọi công thức cấu tạo viết đúng hoá trị. Đọc lại hình: phổ khối lượng, đồ thị
// nồng độ, tốc độ theo thời gian, biểu đồ pH, bộ dụng cụ tách hai chất lỏng, công thức khung.
// Rồi: mọi phép tính bằng số viết trong lời giải, thang chấm (“0,60 · 10⁻⁶ · 2/(0,5 · 10⁻³) = 2,4 · 10⁻³”) tính lại; chữ (số ngăn hàng nghìn
// bằng khoảng trắng, dấu phẩy thập phân; công thức viết bằng chữ số dưới dòng; tên chất, dấu thanh như sách), lời dặn (phạm vi, trường kiểm
// tra khác; không ghi “Có lời giải từng câu.”), sáu mã gắn vào ck1-l11 và phạm vi Vật lí, Hoá học của kì thi, mức độ và ma trận 10 – 8 – 7
// (phần trọng tâm từ một nửa số câu trở lên, chủ đề theo tên bài), mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo
// khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, câu tự luận chỉ ở ô Vận dụng rút
// 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu
// số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp
// lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu
// của các kho cùng nội dung ở lớp 6–12 (cặp hai âm tiết chung). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không
// chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc11-ck1.js → in MATH OK.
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
   ở RUT_GON; TRONG_TAM: chủ đề của chương trọng tâm; KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng (bài thực hành, ôn
   tập; bài tập cuối chương ôn chung các chủ đề của chương); NHAC: các ý lời dặn của hai đề cố định phải có. */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-11", ki: "vl", PHAM_VI: "Vật lí: Bài 1–14, trọng tâm Bài 8–14.",
    BAI: [["Dao động điều hoà. Vận tốc, gia tốc trong dao động điều hoà", [1, 2, 3, 4]], ["Sự chuyển hoá năng lượng trong dao động điều hoà", [5]],
      ["Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng", [6]], ["Mô tả sóng. Sóng ngang. Sóng dọc. Sóng điện từ", [8, 9, 11]],
      ["Giao thoa sóng", [12]], ["Sóng dừng", [13]]],
    RUT_GON: {}, TRONG_TAM: [3, 4, 5], KHONG: { 7: /^Bài tập về sự chuyển hoá năng lượng/, 10: /^Thực hành/ },
    NHAC: ["Vật lí 11, Bài 1–14 (trừ bài thực hành đo)", "trọng tâm Chương II Sóng (Bài 8–14", "Trường kiểm tra khác thì xem đề cương của trường."] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-11", ki: "hh", PHAM_VI: "Hoá học: Bài 1–13, trọng tâm Bài 10–13.",
    BAI: [["Khái niệm về cân bằng hoá học", [1]], ["Cân bằng trong dung dịch nước", [2]], ["Nitrogen. Ammonia. Một số hợp chất của nitrogen với oxygen", [4, 5, 6]],
      ["Sulfur và sulfur dioxide. Sulfuric acid và muối sulfate", [7, 8]], ["Hợp chất hữu cơ. Phương pháp tách biệt và tinh chế", [10, 11]],
      ["Công thức phân tử hợp chất hữu cơ", [12]], ["Cấu tạo hoá học hợp chất hữu cơ", [13]]],
    // trọng tâm của kì là phần sau giữa kì I: Bài 7, 8 và cả chương Đại cương về hoá học hữu cơ
    RUT_GON: {}, TRONG_TAM: [3, 4, 5, 6], KHONG: { 3: /^Ôn tập/, 9: /^Ôn tập/ },
    NHAC: ["Hoá học 11, Bài 1–13 (trừ bài ôn tập)", "trọng tâm đại cương về hoá học hữu cơ (Bài 10–13)", "(ví dụ có thêm alkane) thì xem đề cương của trường."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.rieng = m.kho.filter((q) => q.src === pool.id);
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": kho chỉ có câu của hai đề cố định và câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  m.rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.rieng.length, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối kì I lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l11 ghi “" + m.PHAM_VI + "”");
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
  assert.ok(net.length === 1 || (net.length === 2 && net[0].dut !== net[1].dut), at + ": hai đường thì một nét liền, một nét đứt");
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, net, toX: (px) => (px - O[0]) * kx, toY: (py) => (O[1] - py) * ky };
};
// đường gần một nhãn nhất (nhãn đứng sát đường của nó, cách đường kia xa hơn hẳn)
const duongCua = (svg, g, nhan, at) => { const t = texts(svg).filter((u) => u.b && u.t === nhan); assert.equal(t.length, 1, at + ": một nhãn " + nhan);
  const h = hopChu(t[0]), c = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2], d = g.net.map((l) => Math.min(...l.px.map((p) => dist(p, c)))), i = d.indexOf(Math.min(...d)); assert.ok(d[i] < 24 && d.every((v, k) => k === i || v > 1.6 * d[i]), at + ": nhãn " + nhan + " ở sát một đường"); return g.net[i]; };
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
/* Sóng dừng trên dây hai đầu cố định: hai đầu dây là vạch ink nét 3 (chữ “A”, “B”), hai đường (nét liền, nét đứt) đối xứng qua dây lúc nằm
   ngang, các nút cách đều. Trả về số bụng. */
const docSongDung = (svg, at) => {
  const W = tags(svg, "line").filter((l) => l["stroke-width"] === "3").map(ends).sort((a, b) => a[0][0] - b[0][0]), P = tags(svg, "polyline"); assert.ok(W.length === 2 && P.length === 2 && !!P[0]["stroke-dasharray"] !== !!P[1]["stroke-dasharray"], at + ": hai đầu dây, một nét liền, một nét đứt");
  const y0 = (W[0][0][1] + W[0][1][1]) / 2, [p, q] = P.map((l) => pts(l.points)); [p, q].forEach((d) => assert.ok(same(d[0], [W[0][0][0], y0]) && same(d[d.length - 1], [W[1][0][0], y0]), at + ": dây buộc vào hai đầu"));
  p.forEach((v, i) => assert.ok(v[0] === q[i][0] && Math.abs(v[1] + q[i][1] - 2 * y0) < 0.03, at + ": hai hình dạng đối xứng"));
  assert.ok(["A", "B"].every((t, i) => texts(svg).some((u) => u.t === t && Math.abs(u.at[0] - W[i][0][0]) < 24)), at + ": tên hai đầu dây"); chuHinh(svg, at);
  const s = hinhSin(p.map((v) => [v[0] - p[0][0], y0 - v[1]]), at, true), n = (2 * (W[1][0][0] - W[0][0][0])) / s.T; assert.ok(Math.abs(n - Math.round(n)) < 0.02, at + ": số bụng nguyên"); return Math.round(n);
};
/* Các vân sáng: hình chữ nhật acc bằng nhau, cách đều; mũi tên hai đầu đo từ giữa vân đầu đến giữa vân cuối, dưới có số đo. Trả về khoảng vân (mm). */
const docVan = (svg, at) => {
  const V = tags(svg, "rect").map((r) => [+r.x + +r.width / 2, +r.width, r.fill]).sort((a, b) => a[0] - b[0]), i = V[1][0] - V[0][0]; assert.ok(V.length >= 3 && V.every((v, k) => gan(v[0], V[0][0] + k * i) && v[1] === V[0][1] && v[2] === "acc"), at + ": các vân bằng nhau, cách đều");
  const M = tags(svg, "polygon").map((p) => dauMui(p).dau).sort((a, b) => a[0] - b[0]); assert.ok(M.length === 2 && M[0][0] === V[0][0] && M[1][0] === V[V.length - 1][0] && M[0][1] === M[1][1], at + ": đo từ vân đầu đến vân cuối");
  const T = texts(svg); assert.ok(T.length === 1 && Math.abs(T[0].at[0] - (M[0][0] + M[1][0]) / 2) < 0.06, at + ": một số đo ở giữa"); chuHinh(svg, at);
  return so(T[0].t, "# mm")[0] / (V.length - 1);
};
/* Phổ khối lượng: mỗi tín hiệu là một vạch acc đứng trên trục ngang, trên đầu ghi m/z (chữ đậm) đúng với số trên trục ngang, chiều cao đúng với
   số trên trục đứng (phần trăm, tín hiệu cao nhất 100). Trả về [[m/z, cường độ], …] từ trái sang phải. */
const docPhoKhoi = (svg, at) => {
  const T = texts(svg), day = Math.max(...tags(svg, "line").filter((l) => l.y1 === l.y2 && +l.x2 - +l.x1 > 100).map((l) => +l.y1)), sX = T.filter((t) => !t.b && t.anchor === "middle" && /^\d+$/.test(t.t)), sY = T.filter((t) => t.anchor === "end" && /^\d+$/.test(t.t));
  const kx = (val(sX[1].t) - val(sX[0].t)) / (sX[1].at[0] - sX[0].at[0]), X = (x) => val(sX[0].t) + (x - sX[0].at[0]) * kx, ky = val(sY[0].t) / (day - (sY[0].at[1] - 5));
  sX.forEach((t) => assert.ok(gan(val(t.t), X(t.at[0]), 1e-6), at + ": trục m/z chia đều")); sY.forEach((t) => assert.ok(gan(val(t.t), ky * (day - (t.at[1] - 5)), 1e-6), at + ": trục cường độ chia đều"));
  const V = tags(svg, "rect").map((r) => { const x = +r.x + +r.width / 2; assert.ok(Math.abs(+r.y + +r.height - day) < 0.06, at + ": vạch đứng trên trục ngang"); const n = T.filter((t) => t.b && t.at[0] === x && t.at[1] < +r.y); assert.equal(n.length, 1, at + ": mỗi vạch ghi m/z");
    assert.ok(Math.abs(X(x) - val(n[0].t)) < 0.05, at + ": vạch " + n[0].t + " đúng chỗ trên trục"); return [val(n[0].t), Math.round(ky * +r.height * 10) / 10]; }).sort((a, b) => a[0] - b[0]);
  assert.ok(Math.max(...V.map((v) => v[1])) === 100 && T.some((t) => t.t === "m/z") && T.some((t) => t.t === "Cường độ tương đối (%)"), at + ": tên hai trục, tín hiệu cao nhất 100"); chuHinh(svg, at); return V;
};
/* Biểu đồ cột: cột acc đứng trên trục ngang, tên dưới cột (có thể hai dòng), giá trị đậm trên đầu cột, cao đúng với số trên trục đứng. Trả về
   { tên: giá trị }. */
const docCot = (svg, at) => {
  const T = texts(svg), day = Math.max(...tags(svg, "line").map((l) => +l.y1)), sY = T.filter((t) => t.anchor === "end" && /^\d+$/.test(t.t)), k = val(sY[0].t) / (day - (sY[0].at[1] - 5)), ra = {};
  sY.forEach((t) => assert.ok(gan(val(t.t), k * (day - (t.at[1] - 5)), 1e-6), at + ": số trên trục đứng chia đều"));
  tags(svg, "rect").forEach((r) => { const x = +r.x + +r.width / 2, n = T.filter((t) => t.at[0] === x && t.at[1] > day).sort((a, b) => a.at[1] - b.at[1]), v = T.filter((t) => t.b && t.at[0] === x && t.at[1] < +r.y);
    assert.ok(Math.abs(+r.y + +r.height - day) < 0.06 && n.length && v.length === 1, at + ": mỗi cột có tên, giá trị"); assert.ok(Math.abs(val(v[0].t) - k * +r.height) < 0.05, at + ": cột " + n[0].t + " cao đúng tỉ lệ"); ra[n.map((t) => t.t).join(" ")] = val(v[0].t); });
  chuHinh(svg, at); return ra;
};
/* Bộ dụng cụ tách hai chất lỏng: bình cầu (đường tròn lớn, chất lỏng acc), nhiệt kế (nét bad, bầu là chấm bad ngang miệng ống nhánh), ống sinh hàn
   (tứ giác nghiêng, ống trong dốc từ cổ bình cầu xuống bình hứng), bình hứng ở cuối ống. Trả về mỗi nhãn “(k)”: tên dụng cụ ở gần nhất. */
const docBoTach = (svg, at) => {
  const C = tags(svg, "circle"), binh = C.find((c) => +c.r > 20), bau = C.find((c) => c.fill === "bad"), nk = tags(svg, "line").find((l) => l.stroke === "bad"), ong = tags(svg, "polygon").filter((p) => p.fill === "none").map((p) => pts(p.points)), hung = tags(svg, "polyline").map((p) => pts(p.points));
  assert.ok(binh && bau && nk && ong.length === 1 && hung.length === 1, at + ": đủ bốn dụng cụ"); const b = [+binh.cx, +binh.cy], tam = (d) => [0, 1].map((k) => sum(d.map((p) => p[k])) / d.length), o = tam(ong[0]), h = tam(hung[0]);
  const trong = tags(svg, "line").map(ends).filter(([p, q]) => q[0] - p[0] > 120 && q[1] > p[1]); assert.ok(trong.length === 2 && trong.every(([p, q]) => p[0] > b[0] && p[1] < b[1] - +binh.r && Math.abs(q[0] - hung[0][0][0]) < 14 && q[1] < hung[0][0][1]), at + ": ống dốc từ cổ bình cầu xuống miệng bình hứng");
  assert.ok(Math.abs(+bau.cx - b[0]) < 0.06 && +bau.cy > trong[0][0][1] - 1 && +bau.cy < trong[1][0][1] + 1, at + ": bầu nhiệt kế ngang miệng ống nhánh");
  const VT = { "bình cầu": b, "nhiệt kế": [+nk.x1, +nk.y1], "ống sinh hàn": o, "bình hứng": h }, ra = {};
  nhanSo(svg).forEach((t) => { const p = [hopChu(t), 0][0], c = [(p[0] + p[2]) / 2, (p[1] + p[3]) / 2], k = Object.keys(VT).sort((x, y) => dist(VT[x], c) - dist(VT[y], c)); assert.ok(dist(VT[k[0]], c) < 60, at + ": nhãn " + t.t + " ở gần một dụng cụ"); ra[t.t] = k[0]; });
  assert.equal(new Set(Object.values(ra)).size, 4, at + ": mỗi dụng cụ một nhãn"); chuHinh(svg, at); return ra;
};
/* Công thức khung: đường gấp khúc ink nét 2,5, mỗi đầu đoạn và mỗi đỉnh là một nguyên tử C; đoạn thẳng nối một đỉnh với chữ “OH”, “O” (hai đoạn
   song song là liên kết đôi). Trả về phân tử { at, lk } như docCT, số H tính theo hoá trị IV của carbon. */
const docKhung = (svg, at) => {
  const P = tags(svg, "polyline").map((p) => pts(p.points)), T = texts(svg).filter((t) => /^OH?$/.test(t.t)); assert.ok(P.length === 1 && P[0].every((p, i) => !i || (dist(p, P[0][i - 1]) > 40 && dist(p, P[0][i - 1]) < 70)), at + ": một mạch gấp khúc, các đoạn bằng nhau");
  const a = P[0].map(() => ({ el: "C", h: 4 })), lk = P[0].slice(1).map((_, i) => ({ a: i, b: i + 1, k: 1 })), D = tags(svg, "line").map(ends); let dung = 0;
  T.forEach((t) => { const c = [t.at[0], t.at[1] - 6], d = D.filter((e) => e.some((p) => dist(p, c) < 20)); assert.ok(d.length === 1 || d.length === 2, at + ": chữ " + t.t + " nối với mạch"); dung += d.length;
    const goc = d.map((e) => { const p = e.find((x) => dist(x, c) >= 20), i = P[0].findIndex((v) => dist(v, p) < 5); assert.ok(i >= 0, at + ": đoạn thẳng xuất phát từ một nguyên tử C"); return i; }); assert.equal(new Set(goc).size, 1); a.push({ el: "O", h: t.t === "OH" ? 1 : 0 }); lk.push({ a: goc[0], b: a.length - 1, k: d.length }); });
  assert.equal(dung, D.length, at + ": đoạn thẳng nào cũng thuộc một nhóm"); a.forEach((x, i) => { const v = sum(lk.filter((l) => l.a === i || l.b === i).map((l) => l.k)); if (x.el === "C") { x.h = 4 - v; assert.ok(x.h >= 0, at + ": hoá trị của C"); } else assert.equal(v + x.h, 2, at + ": hoá trị của O"); }); chuHinh(svg, at);
  return { at: a, lk };
};

/* ---------- hoá học: công thức, phương trình, cân bằng ---------- */
// "Fe₂(SO₄)₃" → { Fe: 2, S: 3, O: 12 }; “Hb” (hemoglobin) coi như một nguyên tố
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
const NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Br: 80, Ba: 137 };
const KL = (f) => sum(Object.entries(congThuc(f)).map(([e, c]) => { assert.ok(e in NTK, "thiếu nguyên tử khối của " + e); return NTK[e] * c; }));
// nguyên tử khối đề cho: “(Cho H = 1, O = 16.)” phải đúng bảng
const ntDe = (q) => { const m = /\(Cho ([^)]*?)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {}; [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const duNT = (q, ...ct) => { const nt = ntDe(q); ct.forEach((f) => Object.keys(congThuc(f)).forEach((e) => assert.ok(e in nt, "đề cho nguyên tử khối của " + e))); };
/* Phương trình: hai vế ngăn bởi “→”, “⇌”; mỗi chất: hệ số, công thức, điện tích (“NH₄⁺”, “SO₄²⁻”), trạng thái “(g)”, “(l)”, “(s)”, “(aq)”. Dãy từ hai
   mũi tên trở lên (“NH₃ → NO → NO₂ → HNO₃”) là sơ đồ, không cân bằng. */
const CHAT = "(?:\\d+ ?)?[A-Z(][A-Za-z₀-₉()]*(?:[²³]?[⁺⁻])?(?:\\((?:g|l|s|aq)\\))?", VE = `${CHAT}(?: \\+ ${CHAT})*`;
const PT = new RegExp(`(?<![\\p{L}\\p{N}₀-₉])${VE}(?: (?:→|⇌) ${VE})+`, "gu");
const docChat = (s) => { const m = /^(\d+)? ?(.+?)(?:([²³])?([⁺⁻]))?(?:\((g|l|s|aq)\))?$/u.exec(s); assert.ok(m, "không đọc được chất " + s);
  return { n: m[1] ? +m[1] : 1, f: m[2], dt: m[4] ? (m[4] === "⁺" ? 1 : -1) * (m[3] ? SUP.indexOf(m[3]) : 1) : 0, tt: m[5] || "", ten: m[2] + (m[3] || "") + (m[4] || ""), nt: congThuc(m[2]) }; };
const tach = (pt) => pt.split(/ (?:→|⇌) /).map((v) => v.split(" + ").map(docChat));
const laSoDo = (pt) => (pt.match(/→|⇌/g) || []).length > 1;
const canBang = (pt) => { const [a, b] = tach(pt).map((v) => { const o = { dt: 0 }; v.forEach((c) => { o.dt += c.n * c.dt; Object.entries(c.nt).forEach(([e, k]) => (o[e] = (o[e] || 0) + k * c.n)); }); return o; }); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((e) => a[e] === b[e]); };
const ptCua = (s, k = 0) => { const m = String(s).match(PT) || []; assert.ok(m[k], "không thấy phương trình trong: " + String(s).slice(0, 80)); return m[k]; };
const heSo = (pt, ten) => { const c = tach(pt).flat().filter((x) => x.ten === ten); assert.equal(c.length, 1, ten + " trong " + pt); return c[0].n; };
// số nguyên tử của một nguyên tố đi từ chất đầu đến chất cuối của sơ đồ: 1 mol chất đầu tạo ra bao nhiêu mol chất cuối (không mất nguyên tố đó)
const quaSoDo = (sd, el) => { const v = sd.split(" → "), d = congThuc(v[0])[el], c = congThuc(v[v.length - 1])[el]; assert.ok(d && c && v.every((f) => congThuc(f)[el]), el + " có trong mọi chất của sơ đồ " + sd); return d / c; };
/* Chiều chuyển dịch cân bằng (nguyên lí Le Chatelier): 1 là chiều thuận, −1 là chiều nghịch, 0 là không chuyển dịch. Tác động: “tăng áp suất”, “giảm áp suất”
   (về phía ít mol khí hơn, nhiều mol khí hơn), “tăng nhiệt độ”, “giảm nhiệt độ” (chiều thu nhiệt, toả nhiệt), “thêm X”, “bớt X”, “xúc tác”. */
const chuyenDich = (pt, dH, tac) => {
  const [a, b] = tach(pt), khi = (v) => sum(v.filter((c) => c.tt === "g").map((c) => c.n)), tang = /^(?:tăng|thêm)/.test(tac);
  if (tac === "xúc tác") return 0;
  if (/áp suất$/.test(tac)) return Math.sign(khi(a) - khi(b)) * (tang ? 1 : -1);
  if (/nhiệt độ$/.test(tac)) { assert.ok(dH !== null, "đề cho dấu của ΔrH"); return Math.sign(dH) * (tang ? 1 : -1); }
  const x = /^(?:thêm|bớt) (.+)$/.exec(tac)[1], dau = a.some((c) => c.ten === x); assert.ok(dau !== b.some((c) => c.ten === x), x + " ở một vế của " + pt); return dau === tang ? 1 : -1;
};
const dauH = (q) => { const m = /ΔrH°298 ([<>]) 0/.exec(q.q); return m ? (m[1] === "<" ? -1 : 1) : null; };
const CHIEU = { 1: "chiều thuận", "-1": "chiều nghịch" };
// số oxi hoá của một nguyên tố trong công thức (điện tích dt), các nguyên tố khác lấy theo quy tắc; cho: số oxi hoá đã biết của nguyên tố khác
const OXH = { H: 1, O: -2, Cl: -1, Br: -1, Na: 1, K: 1, Mg: 2, Ca: 2, Ba: 2, Cu: 2 };
const soOxi = (f, el, cho = {}, dt = 0) => { const c = congThuc(f); if (Object.keys(c).length === 1 && !dt) return 0; return (dt - sum(Object.keys(c).filter((e) => e !== el).map((e) => { const v = e in cho ? cho[e] : OXH[e]; assert.ok(v !== undefined, "số oxi hoá của " + e); return v * c[e]; }))) / c[el]; };
// chất điện li: mạnh, yếu, không điện li; ion làm môi trường của dung dịch muối khác 7 (Bài 2)
const DIEN_LI = { "HCl": "acid mạnh", "HNO₃": "acid mạnh", "NaOH": "base mạnh", "Ba(OH)₂": "base mạnh", "Ca(OH)₂": "base mạnh", "HF": "acid yếu", "CH₃COOH": "acid yếu", "NaCl": "muối", "NH₄NO₃": "muối", "C₆H₁₂O₆": "không điện li" };
const ION_MUOI = { "NH₄Cl": ["NH₄⁺", "Cl⁻"], "Na₂CO₃": ["Na⁺", "CO₃²⁻"], NaCl: ["Na⁺", "Cl⁻"], "KNO₃": ["K⁺", "NO₃⁻"] }, TINH = { "NH₄⁺": "acid", "CO₃²⁻": "base", "Na⁺": "", "K⁺": "", "Cl⁻": "", "NO₃⁻": "" };
const moiTruong = (muoi) => { const t = ION_MUOI[muoi].map((i) => TINH[i]).filter(Boolean); assert.ok(t.length <= 1, "muối có một ion thuỷ phân"); return t[0] || "trung tính"; };
// pH của dung dịch acid mạnh, base mạnh nồng độ c (mol/L)
const pH = (chat, c) => { const k = DIEN_LI[chat], n = congThuc(chat); return k === "acid mạnh" ? -Math.log10(c) : k === "base mạnh" ? 14 + Math.log10(c * n.O) : assert.fail("chỉ tính acid mạnh, base mạnh"); };
// kết tủa thường gặp (Bảng tính tan): muối sulfate của Ba²⁺ không tan; muối của Na⁺, K⁺, muối nitrate đều tan
const KET_TUA = [["Ba²⁺", "SO₄²⁻", "BaSO₄"]];
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/* ---------- hoá hữu cơ: đọc công thức cấu tạo, nhóm chức, đồng phân (như tests/vatli-hoahoc11-ck2.js, tests/vatli-hoahoc11-gk2.js) ----------
   Phân tử: nguyên tử { el, h } (h: số H gắn vào), liên kết { a, b, k } (k: bậc). Công thức cấu tạo thu gọn viết trên một dòng như sách:
   các nhóm ngăn bởi “–”, “=”, “≡”; nhánh trong ngoặc ngay sau nguyên tử (“CH(CH₃)”, “C(CH₃)₂”, “CH(OH)”) hay trước nguyên tử ở đầu mạch
   (“(CH₃)₂CH–”); halogen, nhóm OH viết liền sau nguyên tử C (“CH₂Cl”, “CBr”, “CCl₃”, “CH₂OH”) hay thành nhóm riêng (“CH₂–Br”, “CH₂–OH”); “HC≡” là CH viết H trước;
   “C₂H₅” là nhóm ethyl. Hoá trị: C 4, N 3, O 2, halogen 1. */
const HOA_TRI = { C: 4, N: 3, O: 2, F: 1, Cl: 1, Br: 1, I: 1 };
const soDuoi = (s) => (s ? +[...s].map((c) => SUB.indexOf(c)).join("") : 1);
const docCT = (s0, kiem = true) => {
  const s = s0 === "HCHO" ? "H₂C=O" : s0;
  const at = [], lk = [], them = (el, h) => (at.push({ el, h }), at.length - 1), noi = (a, b, k) => lk.push({ a, b, k });
  let i = 0, noiSau = null;
  const nhanh = () => { // “(…)” rồi chỉ số: trả về mảng gốc của các nhánh (mỗi lần lặp là một nhánh mới)
    assert.equal(s[i], "("); let d = 0, j = i;
    for (; j < s.length; j++) { if (s[j] === "(") d++; if (s[j] === ")" && --d === 0) break; }
    const trong = s.slice(i + 1, j); i = j + 1; let k = ""; while (i < s.length && SUB.includes(s[i])) k += s[i++];
    return Array.from({ length: soDuoi(k) }, () => mach(trong));
  };
  const mach = (t) => { // mạch con viết riêng (nhánh): trả về chỉ số nguyên tử đầu
    if (t === "C₂H₅") { const a = them("C", 2), b = them("C", 3); noi(a, b, 1); return a; }
    const sub = docCT(t, false), lech = at.length; sub.at.forEach((x) => at.push(x)); sub.lk.forEach((x) => lk.push({ a: x.a + lech, b: x.b + lech, k: x.k })); return lech;
  };
  const nhom = () => { // một nhóm của mạch chính
    const truoc = []; while (s[i] === "(") truoc.push(...nhanh());
    let c, m = /^H([₀-₉]*)C(?![a-z₀-₉])/.exec(s.slice(i));
    if (m) { i += m[0].length; c = them("C", soDuoi(m[1])); }
    else if (s.startsWith("C₂H₅", i) && !/^[A-Z(]/.test(s.slice(i + 4))) { i += 4; c = them("C", 2); noi(c, them("C", 3), 1); }
    else {
      m = /^([A-Z][a-z]?)(?:H([₀-₉]*))?/.exec(s.slice(i)); assert.ok(m && m[1] in HOA_TRI, "không đọc được nhóm ở “" + s.slice(i) + "” trong " + s);
      i += m[0].length; c = them(m[1], m[0].includes("H") ? soDuoi(m[2]) : 0);
    }
    truoc.forEach((g) => noi(c, g, 1));
    if (at[c].el === "C") for (;;) {
      const x = /^(Cl|Br|F|I|OH)([₀-₉]*)/.exec(s.slice(i));
      if (x) { i += x[0].length; for (let k = 0; k < soDuoi(x[2]); k++) noi(c, x[1] === "OH" ? them("O", 1) : them(x[1], 0), 1); continue; }
      // nhóm viết liền sau carbon: COOH, COO– (ester: mạch sau nối vào O), CHO, CO (=O)
      if (s.startsWith("OOH", i)) { i += 3; noi(c, them("O", 0), 2); noi(c, them("O", 1), 1); continue; }
      if (s.startsWith("OO–", i)) { i += 2; noi(c, them("O", 0), 2); noiSau = them("O", 0); noi(c, noiSau, 1); continue; }
      if (s[i] === "O" && !/^O[HO₀-₉a-z]/.test(s.slice(i))) { i += 1; noi(c, them("O", 0), 2); continue; }
      if (s[i] === "(") { nhanh().forEach((g) => noi(c, g, 1)); continue; }
      break;
    }
    return c;
  };
  let truoc = nhom(); if (noiSau !== null) { truoc = noiSau; noiSau = null; }
  while (i < s.length) {
    const k = { "–": 1, "=": 2, "≡": 3 }[s[i]]; assert.ok(k, "thiếu liên kết ở “" + s.slice(i) + "” trong " + s); i++;
    const c = nhom(); noi(truoc, c, k); truoc = noiSau !== null ? noiSau : c; noiSau = null;
  }
  if (kiem) at.forEach((a, n) => { const v = a.h + lk.filter((l) => l.a === n || l.b === n).reduce((t, l) => t + l.k, 0); assert.equal(v, HOA_TRI[a.el], "hoá trị của " + a.el + " trong " + s); });
  return { at, lk };
};
// công thức cấu tạo thu gọn trong một đoạn chữ (có gạch liên kết, hay bắt đầu bằng nhánh như “(CH₃)₃CCl”; bỏ ngoặc bao ngoài: “propyne (CH₃–C≡CH)”;
// không lấy mắt xích, phần mạch có gạch liên kết ở đầu hay cuối: “–CH₂–CH(CH₃)–”)
const ctTrong = (s) => [...String(s).matchAll(/(?<![\p{L}₀-₉–=≡])(?:[A-Z(][A-Za-z₀-₉()]*(?:[–=≡][A-Z(][A-Za-z₀-₉()]*)+|\((?:CH₃|C₂H₅)\)[₂₃]C[A-Za-z₀-₉()]*)(?![–=≡A-Za-z₀-₉()])/gu)].map((m) => {
  let f = m[0]; const dem = (c) => f.split(c).length - 1;
  while (f.endsWith(")") && dem(")") > dem("(")) f = f.slice(0, -1);
  while (f.startsWith("(") && dem("(") > dem(")")) f = f.slice(1);
  return f.replace(/^\(([^()]*(?:\([^()]*\)[^()]*)*)\)$/, "$1"); });
// công thức phân tử: { C, H, Cl… }; viết theo thứ tự C, H, rồi nguyên tố khác
const ctPhanTu = (p) => { const o = {}; p.at.forEach((a) => { o[a.el] = (o[a.el] || 0) + 1; if (a.h) o.H = (o.H || 0) + a.h; }); return o; };
const viet = (o) => ["C", "H", "N", "O", "F", "Cl", "Br", "I"].filter((e) => o[e]).map((e) => e + (o[e] > 1 ? [...String(o[e])].map((d) => SUB[+d]).join("") : "")).join("");
const keCua = (p, n) => p.lk.filter((l) => l.a === n || l.b === n).map((l) => ({ v: l.a === n ? l.b : l.a, k: l.k }));
const sao = (p) => ({ at: p.at.map((a) => ({ ...a })), lk: p.lk.map((l) => ({ ...l })) });
// dạng chuẩn của phân tử (mạch hở: cây): chuỗi nhỏ nhất khi lấy mỗi nguyên tử làm gốc; hai công thức cùng dạng chuẩn là một chất
const nhanhChuan = (p, u, t) => "(" + p.at[u].el + p.at[u].h + keCua(p, u).filter((e) => e.v !== t).map((e) => e.k + nhanhChuan(p, e.v, u)).sort().join("") + ")";
const chuan = (p) => { assert.equal(p.lk.length, p.at.length - 1, "chỉ xét phân tử mạch hở"); let m = null; p.at.forEach((_, u) => { const s = nhanhChuan(p, u, -1); if (m === null || s < m) m = s; }); return m; };
const cungChat = (a, b) => chuan(a) === chuan(b);
// các nhóm chức chứa oxygen của phân tử mạch hở: “OH” (alcohol), “CHO”, “CO” (ketone), “COOH”, “COO” (ester), “ether”
const nhomChuc = (p) => {
  const ds = [];
  p.at.forEach((a, n) => {
    if (a.el !== "O") return;
    const ke = keCua(p, n);
    if (ke.length === 1 && ke[0].k === 2) {
      const c = ke[0].v, oh = keCua(p, c).some(({ v, k }) => v !== n && p.at[v].el === "O" && k === 1), soC = keCua(p, c).filter(({ v }) => p.at[v].el === "C").length;
      assert.equal(p.at[c].el, "C", "nhóm =O gắn vào carbon");
      ds.push({ loai: oh ? (keCua(p, c).some(({ v, k }) => v !== n && p.at[v].el === "O" && k === 1 && p.at[v].h === 1) ? "COOH" : "COO") : p.at[c].h >= 1 || soC <= 1 ? "CHO" : "CO", c, o: n });
    } else if (ke.length === 1 && ke[0].k === 1 && a.h === 1) {
      const c = ke[0].v; if (keCua(p, c).some(({ v, k }) => p.at[v].el === "O" && k === 2)) return; // nhóm OH của COOH
      ds.push({ loai: "OH", c, o: n });
    } else if (ke.length === 2 && a.h === 0) { if (!ke.some(({ v }) => keCua(p, v).some(({ v: w, k }) => w !== n && p.at[w].el === "O" && k === 2))) ds.push({ loai: "ether", o: n }); }
    else assert.fail("nhóm chứa oxygen chưa đọc được");
  });
  return ds;
};
/* Liệt kê đồng phân cấu tạo mạch hở: mọi khung carbon (cây, mỗi carbon nối tối đa 4 carbon), rồi đặt liên kết bội. */
const khungC = (n) => {
  const dang = (ke) => { const f = (u, t) => "(" + ke[u].filter((v) => v !== t).map((v) => f(v, u)).sort().join("") + ")"; let m = null; ke.forEach((_, u) => { const s = f(u, -1); if (m === null || s < m) m = s; }); return m; };
  let ds = new Map([["()", [[]]]]);
  for (let k = 1; k < n; k++) {
    const moi = new Map();
    ds.forEach((ke) => ke.forEach((_, u) => { if (ke[u].length >= 4) return; const k2 = ke.map((x) => x.slice()).concat([[u]]); k2[u].push(k2.length - 1); const s = dang(k2); if (!moi.has(s)) moi.set(s, k2); }));
    ds = moi;
  }
  return [...ds.values()];
};
const tuKhung = (ke, boi) => { const lk = []; ke.forEach((vs, u) => vs.forEach((v) => { if (u < v) lk.push({ a: u, b: v, k: boi && ((boi[0] === u && boi[1] === v) || (boi[0] === v && boi[1] === u)) ? boi[2] : 1 }); }));
  return { at: ke.map((_, u) => ({ el: "C", h: 4 - lk.filter((l) => l.a === u || l.b === u).reduce((t, l) => t + l.k, 0) })), lk }; };
// loai: "ane" | "ene" | "yne"
const cauTao = (n, loai_) => {
  const ra = new Map();
  khungC(n).forEach((ke) => {
    if (loai_ === "ane") { const p = tuKhung(ke); ra.set(chuan(p), p); return; }
    ke.forEach((vs, u) => vs.forEach((v) => { if (u > v) return; const p = tuKhung(ke, [u, v, loai_ === "ene" ? 2 : 3]); if (p.at.every((a) => a.h >= 0)) ra.set(chuan(p), p); }));
  });
  return [...ra.values()];
};
// thay một nguyên tử H (gắn vào carbon) bằng X: mọi sản phẩm khác nhau
const theMot = (p, X) => { const ra = new Map(); p.at.forEach((a, u) => { if (a.el !== "C" || a.h < 1) return; const q = sao(p); q.at[u].h--; q.at.push({ el: X, h: 0 }); q.lk.push({ a: u, b: q.at.length - 1, k: 1 }); ra.set(chuan(q), q); }); return [...ra.values()]; };
// chỉ số dưới; công thức viết theo thứ tự C, H, N, O, halogen; công thức đơn giản nhất: chia các số cho ước chung lớn nhất
const duoi = (k) => (k > 1 ? [...String(k)].map((d) => SUB[+d]).join("") : "");
const donGian = (f) => { const o = congThuc(f), g = Object.values(o).reduce(gcd); return viet(Object.fromEntries(Object.entries(o).map(([e, k]) => [e, k / g]))); };
const nhanLen = (f, n) => viet(Object.fromEntries(Object.entries(congThuc(f)).map(([e, k]) => [e, k * n])));
// số nguyên tử từ phần trăm khối lượng và phân tử khối: mỗi số phải gần một số nguyên (lệch dưới 0,02), phần còn lại là oxygen (nếu có)
const tuPhanTram = (pt, M, conO) => { const o = {}; Object.entries(pt).forEach(([e, p]) => { const v = (M * p) / 100 / NTK[e]; assert.ok(Math.abs(v - Math.round(v)) < 0.02, "số nguyên tử " + e + " tính được " + v); o[e] = Math.round(v); });
  const con = M - sum(Object.entries(o).map(([e, k]) => k * NTK[e])); if (conO) { assert.ok(con > 0 && Number.isInteger(con / NTK.O), "phần còn lại là oxygen: " + con); o.O = con / NTK.O; } else assert.equal(con, 0, "không còn nguyên tố khác"); return o; };
/* Công thức cấu tạo thu gọn không ghi gạch liên kết đơn (“CH₃CH₂CHO”, “HCOOCH₃”, “HOCH₂CH₂CHO”): thêm gạch giữa các nhóm rồi đọc bằng docCT. */
const themGach = (s) => s.replace(/(?<=[₀-₉O]|(?<=C)H)(?=C)/gu, "–").replace(/(CH[₂₃])O–/gu, "$1–O–").replace(/^HO–CH₂/, "CH₂(OH)");
const docGon = (s) => docCT(themGach(s));
const nhomCua = (s) => [...new Set(nhomChuc(docGon(s)).map((x) => x.loai))];
// số nguyên tử trên đường nối hai nguyên tử của phân tử mạch hở
const duongDai = (p, a, b) => { const tim = (u, tr, d) => { if (u === b) return d; for (const { v } of keCua(p, u)) if (v !== tr) { const r = tim(v, u, d + 1); if (r) return r; } return 0; }; return tim(a, -1, 1); };

/* ---------- các câu cần tính ----------
   id: nguồn của câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn; vlr, hhr: câu riêng của đề ngẫu nhiên); has: đoạn chữ của đề; right(q): đáp án
   tính bằng code (câu đúng/sai 4 ý: mảng 4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const PI = Math.PI, THU = { "thứ hai": 2, "thứ ba": 3, "thứ tư": 4, "thứ năm": 5 };
// dải sóng điện từ theo bước sóng (m), như thang sóng của Bài 11: tia X 30 pm – 3 nm, tử ngoại 1 – 380 nm, nhìn thấy 0,38 – 0,76 μm, hồng ngoại đến 1 mm
const DAI_SONG = [["tia X", 3e-11, 1e-9], ["tia tử ngoại", 3e-9, 3.8e-7], ["ánh sáng nhìn thấy", 3.8e-7, 7.6e-7], ["tia hồng ngoại", 7.6e-7, 1e-3]];
const daiCua = (l) => { const d = DAI_SONG.filter(([, a, b]) => l > a && l < b); assert.equal(d.length, 1, "bước sóng " + l + " m nằm hẳn trong một dải"); return d[0][0]; };
const nguyen = (x) => Math.abs(x - Math.round(x)) < 1e-9, banNguyen = (x) => nguyen(x - 0.5);
// giá trị của công thức một số hạng như “½mω²A²” khi thay số
const giaTri = (s, bien) => { const m = /^W = (½?)((?:[a-zA-Zω]²?)+)$/u.exec(s); assert.ok(m, "không đọc được công thức " + s); return [...m[2].matchAll(/([a-zA-Zω])(²?)/gu)].reduce((v, k) => { assert.ok(k[1] in bien); return v * bien[k[1]] ** (k[2] ? 2 : 1); }, m[1] ? 0.5 : 1); };
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "Trong mỗi chu kì, vật đi được quãng đường dài", right: () => { let s = 0; for (let k = 0; k < 720; k++) s += Math.abs(Math.cos((2 * PI * (k + 1)) / 720) - Math.cos((2 * PI * k) / 720)); return vn(s) + "A"; } }, // cộng |Δx| dọc một chu kì, A = 1
  { id: "vl1", has: "x = 6cos(5πt − π/3) (cm)", right: (q) => { const m = /x = (\d+)cos\((\d+)πt ([+−]) π\/(\d+)\)/u.exec(q.q); coX(q, "biên độ A = " + m[1] + " cm", "ω = " + m[2] + "π rad/s"); return (m[3] === "−" ? "−" : "") + "π/" + m[4] + " rad"; } },
  { id: "vl1", has: "đồ thị li độ – thời gian của một vật nhỏ", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị x–t"); assert.ok(g.x === "t (s)" && g.y === "x (cm)" && g.net.length === 1); const s = hinhSin(g.net[0].p, "đồ thị x–t"), x = (t) => s.A * Math.cos((2 * PI * (t - s.t0)) / s.T), v = (t) => -Math.sin((2 * PI * (t - s.t0)) / s.T);
    const [A] = so(q.o[0], "Biên độ dao động của vật là # cm"), [vm] = so(q.o[1], "Tốc độ lớn nhất của vật vào khoảng # cm/s"), [t1] = so(q.o[2], "Tại t = # s, vật đi qua vị trí cân bằng theo chiều âm"), [t2] = so(q.o[3], "Tại t = # s, gia tốc của vật hướng theo chiều âm của trục Ox");
    coX(q, vn(s.A) + " cm", "T = " + vn(s.T) + " s", "x = " + vn(x(t2)) + " cm"); return [gan(A, s.A), vm === Math.round((2 * PI * s.A) / s.T), Math.abs(x(t1)) < 1e-6 && v(t1) < -0.5, -x(t2) < -1e-6]; } },
  { id: "vl1", has: "Đầu kim của một máy khâu", right: (q) => { const [A, w] = so(q.q, "biên độ # mm, tần số góc # rad/s"), [x] = so(q.q, "cách vị trí cân bằng # mm"); return w * Math.sqrt(A * A - x * x); } },
  { id: "vl1", has: "dao động với biên độ gấp đôi lúc trước", right: () => "lớn gấp " + 2 ** 2 + " lần" }, // W = ½kA², k như cũ
  { id: "vl1", has: "Một con lắc lò xo đặt nằm ngang gồm vật nhỏ", essay: (q) => {
    const [m, k] = so(q.q, "khối lượng # kg gắn vào lò xo nhẹ có độ cứng # N/m"), [A] = so(q.q, "cách vị trí cân bằng # cm rồi buông nhẹ cho dao động"), [x] = so(q.q, "khi vật cách vị trí cân bằng # cm"), [m2, A2] = so(q.q, "một vật khác có khối lượng # kg, vẫn kéo ra # cm"); assert.equal(A2, A);
    const w = Math.sqrt(k / m), a = A / 100, W = 0.5 * k * a * a, Wt = 0.5 * k * (x / 100) ** 2, v = Math.sqrt((2 * (W - Wt)) / m), w2 = Math.sqrt(k / m2); assert.ok(gan(v, w * Math.sqrt(a * a - (x / 100) ** 2)) && gan(0.5 * k * a * a, 0.5 * m2 * (w2 * a) ** 2));
    coThang(q, "= " + vn(w) + " (rad/s)", "≈ " + vn((2 * PI) / w, 2) + " (s)", "= " + vn(W) + " (J)", "= " + vn(Wt) + " (J)", "= " + vn(W - Wt) + " (J)", "v = " + vn(v) + " m/s", "= " + vn(w2) + " (rad/s)", "từ " + vn(w * a) + " m/s xuống " + vn(w2 * a) + " m/s, tức là giảm " + vn(w / w2) + " lần");
    coX(q, "là " + vn(w) + " · " + vn(a) + " = " + vn(w * a) + " (m/s)", vn(w2) + " · " + vn(a) + " = " + vn(w2 * a) + " (m/s)"); coDapSo(q, "a) " + vn(w) + " rad/s, " + vn((2 * PI) / w, 2) + " s", "b) " + vn(W) + " J", "c) " + vn(v) + " m/s", "tốc độ lớn nhất giảm " + vn(w / w2) + " lần"); } },
  { id: "vl1", has: "Khi máy giặt vắt quần áo", right: (q) => { const [n] = so(q.q, "lúc lồng quay # vòng/phút"), [max] = so(q.q, "từ 0 đến # vòng/phút"); assert.ok(n < max); return n / 60; } },
  { id: "vl1", has: "hai đỉnh sóng liền nhau cách nhau", right: (q) => { const [d] = so(q.q, "hai đỉnh sóng liền nhau cách nhau # cm"); coX(q, vn(d / 2) + " cm chỉ là"); return vn(d) + " cm"; } },
  { id: "vl1", has: "Một sóng hình sin truyền trên sợi dây dài theo chiều dương", right: (q) => {
    const g = docLuoi(q.svg, "hình dạng dây"); assert.ok(g.x === "x (cm)" && g.y === "u (cm)" && g.net.length === 1); const s = hinhSin(g.net[0].p, "hình dạng dây"), [v] = so(q.q, "tốc độ # cm/s"), C = tags(q.svg, "circle"); assert.equal(C.length, 1, "một điểm M");
    const xM = g.toX(+C[0].cx), M = texts(q.svg).filter((t) => t.t === "M"); assert.ok(M.length === 1 && dist(M[0].at, [+C[0].cx, +C[0].cy]) < 16 && Math.abs(tai(g.net[0].p, xM) - g.toY(+C[0].cy)) < 0.05, "chấm M nằm trên dây");
    const mt = tags(q.svg, "line").filter((l) => l.stroke === "ink" && l["stroke-width"] === "2").map(ends), dau = tags(q.svg, "polygon").map(dauMui).filter((p) => mt.some((l) => Math.abs(l[1][1] - p.dau[1]) < 0.1 && dist(l[1], p.dau) < 14)); assert.ok(mt.length === 1 && dau.length === 1 && dau[0].dau[0] > dau[0].goc[0] && texts(q.svg).some((t) => t.t === "Chiều truyền sóng"), "mũi tên chiều truyền sóng hướng sang phải");
    // sóng chạy theo chiều dương: vận tốc dao động của một điểm = −v · (độ dốc của dây tại điểm đó)
    const doc = (-2 * PI * s.A * Math.sin((2 * PI * (xM - s.t0)) / s.T)) / s.T, [A] = so(q.o[0], "Biên độ của sóng là # cm"), [l] = so(q.o[1], "Bước sóng là # cm"), [f] = so(q.o[2], "Tần số của sóng là # Hz"); coY(q, 3, /^Tại thời điểm này, điểm M đang đi lên\.$/);
    coX(q, "lặp lại sau " + vn(s.T) + " cm"); return [gan(A, s.A), gan(l, s.T), gan(f, v / s.T), -v * doc > 0]; } },
  { id: "vl1", has: "Buổi trưa, ánh sáng mặt trời", right: (q) => { const [S, I] = so(q.q, "có diện tích # m² với cường độ # W/m²"), [t] = so(q.q, "Trong # phút"); return (I * S * t * 60) / 1000; } },
  { id: "vl1", has: "giữ nguyên hai khe và màn, chỉ thay ánh sáng đỏ bằng ánh sáng tím", right: () => (0.38 < 0.76 ? "Các vân sáng nằm sít nhau hơn" : null) }, // i = λD/a, bước sóng ánh sáng tím nhỏ hơn
  { id: "vl1", has: "Hai quả cầu nhỏ gắn vào cùng một cần rung", right: (q) => 2 * so(q.q, "hai cực đại giao thoa kề nhau cách nhau # cm")[0] },
  { id: "vl1", has: "ánh sáng đơn sắc dùng trong thí nghiệm có bước sóng", right: (q) => {
    const [a, D] = so(q.q, "hai khe cách nhau # mm, màn cách hai khe # m"), [l] = so(q.q, "có bước sóng # μm"), i = (l * D) / a, [i0] = so(q.o[0], "Khoảng vân trên màn là # mm"), [x] = so(q.o[1], "cách vân sáng chính giữa # mm có vân sáng"), k = THU[/^Không kể vân chính giữa, vân sáng (thứ \S+) ở mỗi bên/.exec(q.o[2])[1]], [x3] = so(q.o[2], "cách vân chính giữa # mm"), [d, i4] = so(q.o[3], "thêm # m thì khoảng vân chỉ còn # mm");
    coX(q, "lên " + vn((l * (D + d)) / a) + " mm"); assert.ok(nguyen(x / i) || banNguyen(x / i)); return [gan(i0, i), nguyen(x / i), gan(x3, k * i), gan(i4, (l * (D + d)) / a)]; } },
  { id: "vl1", has: "đang có sóng dừng như hình bên", right: (q) => (2 * so(q.q, "Sợi dây AB dài # m")[0]) / docSongDung(q.svg, "sóng dừng") },
  { id: "vl1", has: "Lúc chưa bấm phím, một dây đàn", right: (q) => { const [f] = so(q.q, "phát ra âm # Hz"), m = /chỉ còn (\d)\/(\d) chiều dài/.exec(q.q); return (f * m[2]) / m[1]; } },

  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "So với li độ, gia tốc", right: (q) => { coX(q, "a = −ω²x"); return "ngược pha"; } },
  { id: "vl2", has: "đồ thị li độ – thời gian của hai dao động", right: (q) => {
    const g = docLuoi(q.svg, "hai đồ thị x–t"), [a, b] = ["(1)", "(2)"].map((n) => hinhSin(duongCua(q.svg, g, n, "hai đồ thị x–t").p, "đồ thị " + n)); assert.ok(gan(a.T, b.T) && g.x === "t (s)"); let d = (b.t0 - a.t0) / a.T; d -= Math.round(d); // d > 0: (1) đạt cực đại trước (2)
    coX(q, "T = " + vn(a.T) + " s", "lúc " + vn(a.t0) + " s", "lúc " + vn(b.t0) + " s", "trước " + vn(d * a.T) + " s"); return Math.abs(Math.abs(d) - 0.25) < 0.01 ? (d > 0 ? "sớm" : "trễ") + " pha π/2" : null; } },
  { id: "vl2", has: "Mặt sàng của một máy sàng cà phê", right: (q) => { const [v, a] = so(q.q, "tốc độ lớn nhất # m/s và gia tốc lớn nhất # m/s²"); return ((v * v) / a) * 1000; } },
  { id: "vl2", has: "Thời gian ngắn nhất để vật đi từ vị trí cân bằng", right: (q) => { const [T] = so(q.q, "chu kì # s"); assert.ok(/li độ A\/2 là$/.test(q.q)); return vn((T * Math.asin(1 / 2)) / (2 * PI)) + " s"; } },
  { id: "vl2", has: "đồ thị động năng Wđ (nét đứt) và thế năng Wt (nét liền)", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị năng lượng"), t = duongCua(q.svg, g, "Wt", "thế năng"), d = duongCua(q.svg, g, "Wđ", "động năng"); assert.ok(g.x === "x (cm)" && g.y === "W (J)" && !t.dut && d.dut); const bien = t.p[t.p.length - 1][0], W = tai(t.p, bien);
    assert.ok(gan(t.p[0][0], -bien, 1e-3) && Math.abs(tai(d.p, bien)) < 1e-3 * W && t.p.every((p) => Math.abs(p[1] + tai(d.p, p[0]) - W) < 0.01 * W && Math.abs(p[1] - W * (p[0] / bien) ** 2) < 0.01 * W), "tổng động năng và thế năng không đổi, thế năng tỉ lệ với x²");
    const [A] = so(q.o[0], "Biên độ dao động của vật là # cm"), [x, w] = so(q.o[1], "Khi vật ở li độ # cm, thế năng bằng # J"), [w0] = so(q.o[2], "Khi vật đi qua vị trí cân bằng, động năng bằng #"), [W4] = so(q.o[3], "Cơ năng của vật bằng # J"); return [gan(A, bien, 1e-3), gan(w, tai(t.p, x), 0.01), gan(w0, tai(d.p, 0), 0.01), gan(W4, W, 0.01)]; } },
  { id: "vl2", has: "Tại chỗ động năng của vật lớn gấp", right: (q) => { const [A] = so(q.q, "biên độ # cm"), [k] = so(q.q, "lớn gấp # lần thế năng"); return A / Math.sqrt(k + 1); } },
  { id: "vl2", has: "biên độ dao động cưỡng bức của cùng một hệ", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị cộng hưởng"), [a, b] = ["(1)", "(2)"].map((n) => { const p = duongCua(q.svg, g, n, "đồ thị cộng hưởng").p, i = p.reduce((m, v, k) => (v[1] > p[m][1] ? k : m), 0); assert.ok(p.every((v, k) => !k || (k <= i ? v[1] >= p[k - 1][1] : v[1] <= p[k - 1][1])), "mỗi đường có một đỉnh"); return { f: p[i][0], cao: p[i][1] }; });
    assert.ok(Math.abs(a.f - b.f) < 0.5 && g.x === "f (Hz)", "hai đỉnh ở gần cùng một tần số"); const [n, m] = a.cao > b.cao ? [2, 1] : [1, 2]; return `Lực cản ở môi trường (${n}) lớn hơn ở môi trường (${m})`; } },
  { id: "vl2", has: "Một quả nặng treo dưới lò xo có tần số dao động riêng", right: (q) => {
    const [f0] = so(q.q, "có tần số dao động riêng # Hz"), [f1] = so(q.o[0], "Khi cần rung đứng yên, kéo quả nặng xuống rồi thả thì nó dao động với tần số khoảng # Hz"), [f2] = so(q.o[1], "dao động mạnh nhất khi tần số của cần rung vào khoảng # Hz"), [a, b] = so(q.o[2], "Tăng tần số cần rung từ # Hz lên # Hz thì biên độ dao động của quả nặng tăng dần"), [k, f4] = so(q.o[3], "khối lượng gấp # lần thì nó dao động mạnh nhất khi cần rung có tần số khoảng # Hz");
    return [f1 === f0, f2 === f0, a < b && b <= f0, gan(f4, f0 / Math.sqrt(k))]; } },
  { id: "vl2", has: "Một con cá heo phát ra siêu âm", right: (q) => (so(q.q, "tốc độ # m/s")[0] / (so(q.q, "siêu âm tần số # kHz")[0] * 1000)) * 1000 },
  { id: "vl2", has: "Một bức xạ điện từ có tần số", right: (q) => { const [f] = so(q.q, "Một bức xạ điện từ có tần số # Hz"), [c] = so(q.q, "tốc độ của nó là # m/s"); coX(q, "= " + sci(c / f) + " (m) = " + vn((c / f) * 1e9) + " nm"); return daiCua(c / f); } },
  { id: "vl2", has: "Một sóng có tần số 20 Hz truyền trên dây", right: (q) => { const [f, v] = so(q.q, "tần số # Hz truyền trên dây với tốc độ # m/s"); return (v / f / 2) * 100; } },
  { id: "vl2", has: "Điểm M cách hai nguồn lần lượt", right: (q) => { const [l] = so(q.q, "bước sóng # cm"), [a, b] = so(q.q, "lần lượt # cm và # cm"); return banNguyen(Math.abs(a - b) / l) ? "dao động với biên độ cực tiểu" : nguyen(Math.abs(a - b) / l) ? "dao động với biên độ cực đại" : null; } },
  { id: "vl2", has: "Hình bên là các vân sáng trên màn", right: (q) => docVan(q.svg, "hệ vân") },
  { id: "vl2", has: "Điểm N trên màn cách vân sáng chính giữa", essay: (q) => {
    const [a, D, l] = so(q.q, "hai khe cách nhau # mm, màn quan sát cách hai khe # m, dùng ánh sáng đơn sắc có bước sóng # μm"), k = THU[/không kể vân này\), vân sáng (thứ \S+) cách vân sáng chính giữa bao nhiêu/.exec(q.q)[1]], [x] = so(q.q, "cách vân sáng chính giữa # mm nằm trên vân sáng hay vân tối"), [i2] = so(q.q, "khoảng vân # mm"), i = (l * D) / a, l2 = (a * i2) / D; assert.ok(banNguyen(x / i), "N nằm trên vân tối");
    coThang(q, "= " + sci((i / 1000)) + " (m) = " + vn(i) + " mm", "= " + vn(k * i) + " (mm)", vn(x) + " : " + vn(i) + " = " + vn(x / i), "vân tối", "= " + sci(l2 * 1e-6) + " (m) = " + vn(l2) + " μm"); coDapSo(q, "a) " + vn(i) + " mm", "b) " + vn(k * i) + " mm", "c) vân tối", "d) " + vn(l2) + " μm"); assert.ok(l2 > 0.38 && l2 < 0.76); } },
  { id: "vl2", has: "KHÔNG thể có sóng dừng với bước sóng nào", right: (q) => { const [L] = so(q.q, "dài # cm có hai đầu cố định"), khong = q.o.filter((o) => !nguyen((2 * L) / so(o, "# cm")[0])); assert.equal(khong.length, 1, "đúng một bước sóng không thể có"); return khong[0]; } },
  { id: "vl2", has: "Một ống nghiệm cao", right: (q) => {
    const [h] = so(q.q, "cao # cm"), [v] = so(q.q, "không khí # m/s"), l = 4 * h, f0 = v / (l / 100), [l1] = so(q.o[1], "Âm trầm nhất mà ống phát ra có bước sóng # cm"), [f] = so(q.o[2], "Ống có thể phát ra âm có tần số # Hz"); coY(q, 0, /^Đáy ống cũng là một bụng sóng\.$/); coY(q, 3, /^Rót một ít nước vào ống thì âm trầm nhất mà ống phát ra cao hơn trước\.$/); // cột khí ngắn đi thì v/(4h) tăng
    coX(q, "= " + vn(f0) + " (Hz)"); return [false, gan(l1, l), nguyen(f / f0) && Math.round(f / f0) % 2 === 1, v / (4 * (h - 1)) > v / (4 * h)]; } },

  /* ----- Vật lí, câu riêng ----- */
  { id: "vlr", has: "Cơ năng của vật được tính bằng công thức", right: (q) => { const b = { m: 0.7, "ω": 3, A: 5 }, W = 0.5 * b.m * (b["ω"] * b.A) ** 2, d = q.o.filter((o) => gan(giaTri(o, b), W)); assert.equal(d.length, 1); return d[0]; } },
  { id: "vlr", has: "Tại cùng một nơi có hai con lắc đơn", right: (q) => {
    const [l1] = so(q.q, "con lắc P có dây dài # m"), [l2] = so(q.q, "con lắc Q có dây dài # m"), k = Math.sqrt(l2 / l1), [k1] = so(q.o[0], "Chu kì của Q gấp # lần chu kì của P"); coY(q, 1, /^Thay quả nặng của P bằng quả nặng 200 g thì chu kì của P không đổi\.$/); coY(q, 2, /gia tốc rơi tự do nhỏ hơn, thì chu kì của chúng đều tăng\.$/); coY(q, 3, /^Trong một phút, P thực hiện số dao động gấp đôi Q\.$/);
    return [gan(k1, k), true, 1 / Math.sqrt(1.6) > 1 / Math.sqrt(9.8), gan(k, 2)]; } }, // T = 2π√(l/g): không có khối lượng, g nhỏ đi thì T tăng
  { id: "vlr", has: "được kéo lệch khỏi phương thẳng đứng một góc nhỏ", right: (q) => { const [l] = so(q.q, "có dây dài # m"), [a] = so(q.q, "một góc nhỏ # rad"), [g] = so(q.q, "g = # m/s²"); const v = Math.sqrt(2 * g * l * (1 - Math.cos(a))); assert.ok(lamTron(v, 2) === lamTron(a * Math.sqrt(g * l), 2), "góc nhỏ: hai cách tính làm tròn như nhau"); return v; } },
  { id: "vlr", has: "vào một lò xo rồi cho dao động điều hoà. Đếm được", right: (q) => { const [m] = so(q.q, "Móc một vật # g"), [n, t] = so(q.q, "Đếm được # dao động trong # s"), [p2] = so(q.q, "Lấy π² = #"); return vn((4 * p2 * (m / 1000)) / (t / n) ** 2) + " N/m"; } },
  { id: "vlr", has: "Đẩy một chiếc võng rồi để nó tự đu đưa", right: (q) => { const [k] = so(q.q, "biên độ chỉ còn # lần của lượt trước"); assert.ok(/Sau hai lượt,/.test(q.q)); return +(k ** (2 * 2) * 100).toFixed(9); } },
  { id: "vlr", has: "Một quả chuông lớn trong tháp", right: (q) => 60 / so(q.q, "chu kì dao động riêng # s")[0] },
  { id: "vlr", has: "Trên đoạn thẳng S₁S₂ có bao nhiêu cực đại giao thoa", right: (q) => { const [d] = so(q.q, "cách nhau # cm trên mặt nước"), [f] = so(q.q, "với tần số # Hz"), [v] = so(q.q, "tốc độ # cm/s"), l = v / f; let n = 0; for (let k = -99; k <= 99; k++) if (Math.abs(k) * l < d - 1e-9) n++; coX(q, "λ = v/f = " + vn(v) + " : " + vn(f) + " = " + vn(l) + " (cm)"); return n; } },
  { id: "vlr", has: "đo được vân sáng", right: (q) => { const [a, D] = so(q.q, "hai khe cách nhau # mm, màn cách hai khe # m"), k = THU[/đo được vân sáng (thứ \S+) cách/.exec(q.q)[1]], [x] = so(q.q, "cách vân sáng chính giữa # mm"); return vn((a * (x / k)) / D) + " μm"; } },
  { id: "vlr", has: "lần tiếp theo lại thấy sóng dừng trên dây", right: (q) => { const [f, n] = so(q.q, "tần số rung là # Hz thì có sóng dừng với # bụng sóng"); return (f / n) * (n + 1); } },
  { id: "vlr", has: "treo thẳng đứng, đầu trên gắn với cần rung", right: (q) => { const [L] = so(q.q, "Một sợi dây dài # m"), [f, n] = so(q.q, "tần số # Hz, trên dây có sóng dừng với # nút (kể cả đầu trên)"); return vn(((4 * L) / (2 * n - 1)) * f) + " m/s"; } },

  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "Trong chai nước ngọt có gas đậy kín", right: (q) => {
    const pt = ptCua(q.q), H = dauH(q); assert.equal(H, -1); coY(q, 0, /^Khi mở nắp chai, cân bằng chuyển dịch theo (chiều (?:thuận|nghịch))\.$/); coY(q, 1, /^Nén thêm khí CO₂ vào chai/); coY(q, 2, /^Để chai ngoài nắng nóng/); coY(q, 3, /^Muốn nước giữ được nhiều gas, nên bảo quản chai ở nơi lạnh\.$/);
    const y = (i) => /(chiều (?:thuận|nghịch))\.$/.exec(q.o[i])[1]; return [CHIEU[chuyenDich(pt, H, "giảm áp suất")] === y(0), CHIEU[chuyenDich(pt, H, "thêm CO₂")] === y(1), CHIEU[chuyenDich(pt, H, "tăng nhiệt độ")] === y(2), chuyenDich(pt, H, "giảm nhiệt độ") === 1]; } },
  { id: "hh1", has: "Cho 0,80 mol PCl₅ vào một bình kín", right: (q) => { const [n, V] = so(q.q, "Cho # mol PCl₅ vào một bình kín dung tích # L"), [x] = so(q.q, "trong bình có # mol Cl₂"), pt = ptCua(q.q); assert.ok(["PCl₅", "PCl₃", "Cl₂"].every((f) => heSo(pt, f) === 1)); return (x / V) ** 2 / ((n - x) / V); } },
  { id: "hh1", has: "Chất nào sau đây là chất điện li yếu", right: (q) => { const y = q.o.filter((f) => / yếu$/.test(DIEN_LI[f])); assert.ok(y.length === 1 && q.o.every((f) => f in DIEN_LI)); return y[0]; } },
  { id: "hh1", has: "Theo thuyết Brønsted – Lowry", right: (q) => { // acid ở mỗi vế: chất mà vế kia có chất hơn kém đúng một H⁺ (ít hơn 1 H, điện tích giảm 1)
    const [a, b] = tach(ptCua(q.q)), it = (x, y) => x.nt.H - (y.nt.H || 0) === 1 && x.dt - y.dt === 1 && Object.keys(x.nt).filter((e) => e !== "H").every((e) => x.nt[e] === y.nt[e]), ac = (v, w) => v.filter((x) => w.some((y) => it(x, y))); assert.ok(ac(a, b).length === 1 && ac(b, a).length === 1); return ac(a, b)[0].ten + " và " + ac(b, a)[0].ten; } },
  { id: "hh1", has: "Trộn 300 mL dung dịch HCl", right: (q) => { const [va, ca] = so(q.q, "Trộn # mL dung dịch HCl # mol/L"), [vb, cb] = so(q.q, "với # mL dung dịch NaOH # mol/L"), n = (va * ca - vb * cb) / 1000, V = (va + vb) / 1000; assert.ok(n > 0); return +(-Math.log10(n / V)).toFixed(9); } },
  { id: "hh1", has: "Khí X không màu, có mùi khai", right: (q) => { const d = q.o.filter((f) => KL(f) < 29 && !["N₂", "NO", "O₂"].includes(f)); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Phản ứng nào sau đây cho thấy NH₃ có tính base", right: (q) => { // số oxi hoá của nitrogen không đổi: NH₃ chỉ nhận H⁺
    const d = q.o.filter((pt) => { const b = tach(pt)[1].find((c) => c.nt.N); return soOxi(b.f, "N", { P: 5 }) === soOxi("NH₃", "N"); }); assert.ok(q.o.every(canBang) && d.length === 1); return d[0]; } },
  { id: "hh1", has: "Trong một tháp tổng hợp ammonia", right: (q) => { const [m] = so(q.q, "cho # kg N₂"), [h] = so(q.q, "hiệu suất phản ứng là #%"), pt = ptCua(q.x); duNT(q, "NH₃"); return ((m / KL("N₂")) * heSo(pt, "NH₃") * KL("NH₃") * h) / 100 / heSo(pt, "N₂"); } },
  { id: "hh1", has: "nhận biết ion SO₄²⁻", right: (q) => { const d = q.o.filter((m) => KET_TUA.some(([c, , k]) => m.startsWith(c.replace(/²?⁺/, "")) && q.x.includes(k))); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Cho hai lá đồng giống nhau", right: (q) => {
    const pt = ptCua(q.x), sp = tach(pt)[1].map((c) => c.ten); assert.ok(canBang(pt) && pt.startsWith("Cu + 2H₂SO₄ →")); coY(q, 0, /^Khí thoát ra ở ống \(2\) là hydrogen\.$/); coY(q, 1, /^Đồng trong ống \(1\) không đẩy được hydrogen ra khỏi acid\.$/); coY(q, 2, /^Dung dịch trong ống \(2\) dần chuyển sang màu xanh\.$/); coY(q, 3, /không thể hiện tính oxi hoá\.$/);
    const giam = soOxi("H₂SO₄", "S") > soOxi("SO₂", "S"); coX(q, "từ +" + soOxi("H₂SO₄", "S") + " xuống +" + soOxi("SO₂", "S")); return [sp.includes("H₂"), true, sp.includes("CuSO₄"), !giam]; } }, // Cu đứng sau H trong dãy hoạt động hoá học
  { id: "hh1", has: "Một nhà máy nhiệt điện mỗi ngày đốt", right: (q) => { const [m, p] = so(q.q, "đốt # tấn than chứa #% sulfur"); duNT(q, "SO₂"); return (((m * p) / 100) * KL("SO₂")) / KL("S"); } },
  { id: "hh1", has: "có nhóm chức aldehyde", right: (q) => { const d = q.o.filter((f) => nhomCua(f).includes("CHO")); assert.equal(d.length, 1); assert.deepEqual(q.o.map((f) => nhomCua(f)[0]), ["CHO", "COO", "CO", "OH"]); return d[0]; } },
  { id: "hh1", has: "tan vào nhau theo mọi tỉ lệ. Để tách acetone", right: (q) => { const [a, b] = so(q.q, "Acetone (sôi ở # °C) và nước (sôi ở # °C)"); return b - a > 25 ? "chưng cất" : null; } }, // hai chất lỏng tan vào nhau, nhiệt độ sôi khác nhau nhiều
  { id: "hh1", has: "một tín hiệu rộng ở khoảng 3 350 cm⁻¹", right: (q) => { // có tín hiệu của O–H alcohol, không có tín hiệu của C=O
    const [s] = so(q.q, "ở khoảng # cm⁻¹"), [o1, o2, c1, c2] = so(q.q, "liên kết O–H của alcohol hấp thụ ở # – # cm⁻¹, liên kết C=O hấp thụ trong vùng # – # cm⁻¹"); assert.ok(s < o1 && s > o2 && !(s < c1 && s > c2) && so(q.q, "trong vùng # – # cm⁻¹")[0] === c1); const d = q.o.filter((f) => nhomCua(f).join() === "OH"); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Để lấy caffeine trong nước chè", right: (q) => {
    const [d] = so(q.q, "có khối lượng riêng # g/mL"); coY(q, 0, /^Lớp dichloromethane nằm ở phía dưới\.$/); coY(q, 1, /^Phần lớn caffeine ở lại trong lớp nước\.$/); coY(q, 2, /^Khi mở khoá phễu, lớp nước chảy xuống trước\.$/); coY(q, 3, /^Cho dichloromethane bay hơi thì thu được caffeine\.$/); assert.ok(/không tan trong nước/.test(q.q) && /hoà tan caffeine tốt hơn nước nhiều lần/.test(q.q)); return [d > 1, false, !(d > 1), true]; } },
  { id: "hh1", has: "hoà tan được nhiều nhất 2,7 g benzoic acid", right: (q) => { const [t1, m0, s1, t2, s2] = so(q.q, "Ở # °C, # g nước hoà tan được nhiều nhất # g benzoic acid; ở # °C chỉ được nhiều nhất # g"), [m, t3] = so(q.q, "vào # g nước ở # °C đến bão hoà"), [t4] = so(q.q, "làm lạnh dung dịch thu được xuống # °C"); assert.ok(t1 === t3 && t2 === t4); return +(((s1 - s2) * m) / m0).toFixed(9); } },
  { id: "hh1", has: "Công thức đơn giản nhất của cyclohexane", right: (q) => donGian(/công thức phân tử (\S+)\./.exec(q.q)[1]) },
  { id: "hh1", has: "phổ khối lượng của một hợp chất hữu cơ đơn giản X", right: (q) => { const v = docPhoKhoi(q.svg, "phổ khối lượng"), c = v.find((x) => x[1] === 100); assert.ok(c[0] !== v[v.length - 1][0]); coX(q, "(m/z = " + c[0] + ")"); return v[v.length - 1][0]; } },
  { id: "hh1", has: "Adipic acid là nguyên liệu", essay: (q) => {
    const [c, h] = so(q.q, "chứa #% C và #% H về khối lượng"), [M] = so(q.q, "Phân tử khối đo bằng phổ khối lượng là #"), o = 100 - c - h; duNT(q, "CHO"); const n = [c / 12, h, o / 16], k = n.map((v) => v / n[2]), t = k.map((v) => 2 * v); assert.ok(t.every((v) => Math.abs(v - Math.round(v)) < 0.02)); const dg = viet({ C: Math.round(t[0]), H: Math.round(t[1]), O: Math.round(t[2]) }), so_ = M / KL(dg), ct = nhanLen(dg, so_);
    assert.ok(nguyen(so_) && donGian(ct) === dg && JSON.stringify(tuPhanTram({ C: c, H: h }, M, true)) === JSON.stringify(congThuc(ct))); coThang(q, "= " + vn(o) + "%", vn(n[0]) + "; H: ", "≈ " + vn(n[2], 2), k.map((v) => vn(v, 1)).join(" : "), t.map((v) => vn(v, 0)).join(" : "), "là " + dg, KL(dg) + "n = " + M + " nên n = " + so_, "là " + ct); coDapSo(q, "a) " + vn(o) + "%", "b) " + dg, "c) " + ct); } },
  { id: "hh1", has: "Trong một dãy đồng đẳng, phân tử của hai chất đứng liền nhau", right: (q) => { const d = /trong dãy (\S+), (\S+), (\S+), chất sau/.exec(q.x).slice(1).map(congThuc); d.slice(1).forEach((v, i) => assert.deepEqual([v.C - d[i].C, v.H - d[i].H, v.O - d[i].O], [1, 2, 0])); return "một nhóm CH₂"; } },
  { id: "hh1", has: "cùng công thức phân tử nhưng khác nhau về cấu tạo", right: (q) => { const d = q.o.filter((o) => { const [a, b] = o.split(" và ").map(docGon); return viet(ctPhanTu(a)) === viet(ctPhanTu(b)) && !cungChat(a, b); }); assert.equal(d.length, 1);
    coX(q, q.o.slice(1).map((o) => o.split(" và ").map((f) => viet(ctPhanTu(docGon(f)))).join(" và ")).join("; ")); return d[0]; } },
  { id: "hh1", has: "ứng với công thức phân tử C₄H₉Br", right: () => new Set(cauTao(4, "ane").flatMap((p) => theMot(p, "Br")).map(chuan)).size },

  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "Methanol được sản xuất theo phản ứng", right: (q) => {
    const pt = ptCua(q.q), H = dauH(q); assert.ok(canBang(pt) && H === -1); ["tăng áp suất chung", "tăng nhiệt độ", "lấy bớt CH₃OH ra"].forEach((t, i) => assert.equal(q.o[i], "Cân bằng chuyển dịch theo chiều thuận khi " + t + ".")); coY(q, 3, /^Thêm chất xúc tác thì hằng số cân bằng KC tăng\.$/);
    return [chuyenDich(pt, H, "tăng áp suất") === 1, chuyenDich(pt, H, "tăng nhiệt độ") === 1, chuyenDich(pt, H, "bớt CH₃OH") === 1, chuyenDich(pt, H, "xúc tác") !== 0]; } },
  { id: "hh2", has: "nồng độ của hai khí theo thời gian", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị nồng độ"), pt = ptCua(q.q), [a, b] = ["N₂O₄", "NO₂"].map((n) => duongCua(q.svg, g, n, "đồ thị nồng độ").p), cuoi = a[a.length - 1][0], tCB = a.find((p) => a.filter((r) => r[0] >= p[0]).every((r) => gan(r[1], a[a.length - 1][1], 1e-3)))[0]; assert.ok(g.x === "t (s)" && g.y === "Nồng độ (mol/L)" && canBang(pt) && gan(tCB, 40, 0.03));
    assert.ok(a.every((p) => Math.abs(2 * (a[0][1] - p[1]) - (tai(b, p[0]) - b[0][1])) < 0.02), "NO₂ sinh ra gấp đôi N₂O₄ mất đi"); const [x, y] = [a, b].map((p) => +tai(p, cuoi).toFixed(2)); coX(q, "[N₂O₄] = " + vn(x) + " mol/L", "[NO₂] = " + vn(y) + " mol/L"); return +((y ** heSo(pt, "NO₂") / x ** heSo(pt, "N₂O₄"))).toFixed(9); } },
  { id: "hh2", has: "Một mẫu nước ép cà chua", right: (q) => -Math.log10(so(q.q, "nồng độ ion H⁺ là # mol/L")[0]) },
  { id: "hh2", has: "Dung dịch muối nào sau đây có pH nhỏ hơn 7", right: (q) => { const d = q.o.filter((m) => moiTruong(m) === "acid"); assert.equal(d.length, 1); assert.ok(moiTruong("Na₂CO₃") === "base" && moiTruong("NaCl") === "trung tính" && moiTruong("KNO₃") === "trung tính"); coX(q, "dung dịch Na₂CO₃ có pH lớn hơn 7"); return d[0]; } },
  { id: "hh2", has: "Bạn Linh dùng dung dịch NaOH", right: (q) => { const [cb, va] = so(q.q, "dung dịch NaOH # mol/L để chuẩn độ # mL dung dịch HCl"), [vb] = so(q.q, "đã dùng hết # mL dung dịch NaOH"), pt = ptCua(q.x); assert.ok(heSo(pt, "HCl") === heSo(pt, "NaOH")); return +((cb * vb) / va).toFixed(9); } },
  { id: "hh2", has: "nguyên tử nitrogen có số oxi hoá là", right: (q) => { const k = soOxi(/phân tử (\S+),/.exec(q.q)[1], "N"); return (k > 0 ? "+" : "−") + Math.abs(k); } },
  { id: "hh2", has: "bông tẩm dung dịch", right: (q) => { const d = q.o.filter((o) => /acid/.test(DIEN_LI[o.split(" ")[0]] || "")); assert.equal(d.length, 1); return d[0]; } }, // chỉ acid phản ứng với NH₃
  { id: "hh2", has: "Nitric acid được sản xuất từ ammonia theo sơ đồ", right: (q) => { const [m] = so(q.q, "Từ # kg NH₃"), [h] = so(q.q, "của cả quá trình là #%"), sd = ptCua(q.q); assert.ok(laSoDo(sd)); duNT(q, "NH₃", "HNO₃"); return +((m / KL("NH₃")) * quaSoDo(sd, "N") * KL("HNO₃") * h / 100).toFixed(9); } },
  { id: "hh2", has: "SO₂ đóng vai trò là", right: (q) => { const a = soOxi("SO₂", "S"), b = soOxi("H₂SO₄", "S"); assert.ok(canBang(ptCua(q.q))); coX(q, "từ +" + a, "lên +" + b); return b > a ? "chất khử" : "chất oxi hoá"; } },
  { id: "hh2", has: "từ quặng pyrite chứa", essay: (q) => {
    const [p] = so(q.q, "quặng pyrite chứa #% FeS₂"), [h] = so(q.q, "của cả quá trình là #%"), [t] = so(q.q, "Từ # tấn quặng"), [c] = so(q.q, "dung dịch H₂SO₄ #%?"), sd = ptCua(q.q), pt = ptCua(q.rubric[0].c); duNT(q, "FeS₂", "H₂SO₄"); assert.ok(laSoDo(sd) && !laSoDo(pt) && canBang(pt) && pt.startsWith("4FeS₂ + 11O₂ →"));
    const m = t * 1000 * p / 100, k = quaSoDo(sd, "S"), lt = (m / KL("FeS₂")) * k * KL("H₂SO₄"), tt = (lt * h) / 100, dd = (tt * 100) / c; coThang(q, "= " + vn(m) + " (kg)", KL("FeS₂") + " kg FeS₂ tạo ra " + k * KL("H₂SO₄") + " kg H₂SO₄", "= " + vn(lt) + " (kg)", "= " + vn(tt) + " (kg)", "= " + vn(dd) + " (kg)"); coDapSo(q, "b) " + vn(tt) + " kg", "c) " + vn(dd) + " kg"); } },
  { id: "hh2", has: "Hình bên là bộ dụng cụ dùng để tách hai chất lỏng", right: (q) => {
    const d = docBoTach(q.svg, "bộ dụng cụ"); [...q.q.matchAll(/(\(\d\)) (bình cầu|nhiệt kế|ống sinh hàn|bình hứng)/g)].forEach((m) => assert.equal(d[m[1]], m[2], "nhãn " + m[1])); assert.equal(Object.keys(d).length, 4); const [t1, t2] = so(q.q, "hexane (sôi ở # °C) và octane (sôi ở # °C)"), [t] = so(q.o[2], "chỉ # °C");
    coY(q, 0, /^Chất chảy ra bình hứng \(4\) trước là hexane\.$/); coY(q, 1, /^Ống sinh hàn \(3\) làm hơi ngưng tụ thành chất lỏng\.$/); coY(q, 2, /phần lớn octane đã bay hơi\.$/); coY(q, 3, /^Nước lạnh nên đi vào ở đầu trên của ống sinh hàn\.$/); return [t1 < t2, true, t >= t2, false]; } }, // nước vào ở đầu thấp, ra ở đầu cao
  { id: "hh2", has: "Công thức đơn giản nhất của chất X là", right: (q) => { const f = /Công thức đơn giản nhất của chất X là ([^,]+),/.exec(q.q)[1], [M] = so(q.q, "phân tử khối của X bằng #"), n = M / KL(f); duNT(q, f); assert.ok(nguyen(n)); assert.ok(KL(q.o[3]) === M && donGian(q.o[3]) !== f && q.x.includes("là " + donGian(q.o[3]) + ".")); return nhanLen(f, n); } },
  { id: "hh2", has: "Hợp chất X (gồm C, H, O) chứa", right: (q) => { const [c, h] = so(q.q, "chứa #% C và #% H"), [M] = so(q.q, "phân tử khối bằng #"), o = tuPhanTram({ C: c, H: h }, M, true); duNT(q, "CHO"); coX(q, "X là " + viet(o)); return o.H; } },
  { id: "hh2", has: "Phân tử propanal (CH₃CH₂CHO) và phân tử acetone", right: (q) => { const [a, b] = ["CH₃CH₂CHO", "CH₃COCH₃"].map(docGon), [c, h, o] = so(q.q, "đều có # C, # H và # O"); return [a, b].every((p) => viet(ctPhanTu(p)) === viet({ C: c, H: h, O: o })) && !cungChat(a, b) ? "thứ tự liên kết các nguyên tử" : null; } },
  { id: "hh2", has: "chỉ vẽ mạch carbon và nhóm chức", right: (q) => {
    const p = docKhung(q.svg, "công thức khung"), [h] = so(q.o[1], "Mỗi phân tử X có # nguyên tử hydrogen"), y = docCT(/đồng phân của (\S+)\.$/.exec(q.o[3])[1]); assert.ok(cungChat(p, docCT(/X là (\S+?)\. /.exec(q.x)[1])), "công thức cấu tạo ở lời giải"); coY(q, 0, /^Phân tử X có nhóm chức ether\.$/); coY(q, 2, /^X có mạch carbon phân nhánh\.$/);
    const c = p.at.map((a, i) => i).filter((i) => p.at[i].el === "C"), nhanh = c.some((i) => keCua(p, i).filter((e) => p.at[e.v].el === "C").length > 2); return [nhomChuc(p).some((x) => x.loai === "ether"), ctPhanTu(p).H === h, nhanh, viet(ctPhanTu(y)) === viet(ctPhanTu(p)) && !cungChat(y, p)]; } },
  { id: "hh2", has: "tín hiệu rất rộng trong vùng 3 300 – 2 500 cm⁻¹", right: (q) => { const [c, h, o] = so(q.q, "Mỗi phân tử chất X gồm # C, # H và # O"), f = viet({ C: c, H: h, O: o }), [s] = so(q.q, "tín hiệu mạnh ở # cm⁻¹"), [a, b] = so(q.q, "liên kết C=O hấp thụ ở # – # cm⁻¹"); assert.ok(s < a && s > b && q.o.every((x) => viet(ctPhanTu(docGon(x))) === f)); const d = q.o.filter((x) => nhomCua(x).join() === "COOH"); assert.equal(d.length, 1); return d[0]; } },

  /* ----- Hoá học, câu riêng ----- */
  { id: "hhr", has: "tốc độ phản ứng thuận (1) và tốc độ phản ứng nghịch (2)", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị tốc độ"), a = duongCua(q.svg, g, "(1)", "đồ thị tốc độ").p, b = duongCua(q.svg, g, "(2)", "đồ thị tốc độ").p; assert.ok(g.x === "t (phút)" && g.y === "Tốc độ phản ứng" && a[0][1] > b[0][1] && Math.abs(b[0][1]) < 1e-6 && a.every((p, i) => !i || p[1] <= a[i - 1][1] + 1e-9), "phản ứng thuận chậm dần, phản ứng nghịch nhanh dần");
    const t = b.find((p) => b.filter((r) => r[0] >= p[0]).every((r) => Math.abs(tai(a, r[0]) - r[1]) < 0.02))[0]; return [10, 20, 30, 40].filter((k) => Math.abs(k - t) < 1.7).map((k) => k + " phút")[0]; } },
  { id: "hhr", has: "có hằng số cân bằng được tính bằng biểu thức", right: (q) => { // biểu thức KC: bỏ chất rắn, số mũ bằng hệ số
    const bt = /biểu thức (KC = [^?]+)\?/.exec(q.q)[1], kc = (pt) => { const [a, b] = tach(pt).map((v) => v.filter((c) => c.tt !== "s").map((c) => "[" + c.ten + "]" + (c.n > 1 ? SUP[c.n] : "")).join("")); return "KC = " + b + "/" + a; }, d = q.o.filter((pt) => kc(pt) === bt); assert.ok(q.o.every(canBang) && d.length === 1); return d[0]; } },
  { id: "hhr", has: "người bị ngộ độc khí CO", right: (q) => { const pt = ptCua(q.q); assert.ok(canBang(pt)); return "khi nồng độ O₂ tăng, cân bằng chuyển dịch theo " + CHIEU[chuyenDich(pt, null, "thêm O₂")]; } },
  { id: "hhr", has: "Trong một bình kín ở 830 °C", right: (q) => { const [K] = so(q.q, "KC = #"), [a, b] = so(q.q, "Nồng độ ban đầu của CO là # mol/L, của H₂O là # mol/L"); assert.ok(K === 1 && canBang(ptCua(q.q)));
    let x = 0, y = Math.min(a, b); for (let i = 0; i < 200; i++) { const m = (x + y) / 2; if ((m * m) / ((a - m) * (b - m)) < K) x = m; else y = m; } return +x.toFixed(9); } }, // giải bằng chia đôi khoảng
  { id: "hhr", has: "tạo thành dung dịch KHÔNG dẫn điện", right: (q) => { const loai = (o) => DIEN_LI[o.split(" ").pop()], d = q.o.filter((o) => loai(o) === "không điện li"); assert.ok(d.length === 1 && q.o.every(loai)); return d[0]; } },
  { id: "hhr", has: "Hình bên cho biết pH của bốn mẫu chất lỏng", right: (q) => {
    const v = docCot(q.svg, "biểu đồ pH"), h = (t) => 10 ** -v[t], [k] = so(q.o[0], "Nồng độ ion H⁺ trong cà phê gấp # lần trong nước xà phòng"), [c] = so(q.o[3], "Nồng độ ion H⁺ trong cà phê là # mol/L"); coY(q, 1, /^Sữa tươi có môi trường base\.$/); coY(q, 2, /^Nước xà phòng làm phenolphthalein chuyển sang màu hồng\.$/);
    coX(q, vn(v["Nước xà phòng"] - v["Cà phê"]) + " đơn vị", "pH = " + vn(v["Sữa tươi"])); return [gan(h("Cà phê") / h("Nước xà phòng"), k, 1e-6), v["Sữa tươi"] > 7, v["Nước xà phòng"] > 8, gan(h("Cà phê"), c, 1e-6)]; } }, // phenolphthalein: không màu khi pH < 8, hồng khi pH > 8 (Bảng 2.1)
  { id: "hhr", has: "Dung dịch nào có pH lớn nhất", right: (q) => { const [c] = so(q.q, "cùng nồng độ # mol/L"), p = q.o.filter((f) => /mạnh$/.test(DIEN_LI[f])).map((f) => [f, pH(f, c)]).sort((a, b) => b[1] - a[1]); assert.ok(p.length === 4 && p[0][1] - p[1][1] > 0.1 && p[2][1] < 7); return p[0][0]; } },
  { id: "hhr", has: "Một bể chứa 1 000 L nước thải", right: (q) => { const [V, p1] = so(q.q, "Một bể chứa # L nước thải có pH = #"), [p2] = so(q.q, "trong bể về pH = #"), pt = ptCua(q.x); assert.ok(p2 === 7 && canBang(pt)); duNT(q, "Ca(OH)₂"); return ((V * 10 ** -p1) / heSo(pt, "H⁺")) * KL("Ca(OH)₂"); } },
  { id: "hhr", has: "Cho vài giọt phenolphthalein vào cốc nước", right: (q) => {
    const c = q.x.match(PT); assert.ok(c.length === 1 && canBang(c[0]) && c[0] === "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻"); coY(q, 0, /^Dung dịch chuyển sang màu hồng\.$/); coY(q, 1, /^Trong cốc có cả phân tử NH₃ và ion NH₄⁺\.$/); coY(q, 2, /^Thêm dung dịch HCl đến dư thì màu hồng đậm lên\.$/); coY(q, 3, /^Thay phenolphthalein bằng quỳ tím thì quỳ tím chuyển sang màu xanh\.$/);
    const base = c[0].endsWith("OH⁻"); return [base, c[0].includes("⇌"), false, base]; } }, // chất chỉ thị trong môi trường base: phenolphthalein hồng, quỳ tím xanh (Bảng 2.1)
  { id: "hhr", has: "bị rửa trôi xuống một hồ nước", right: (q) => { const [m] = so(q.q, "# kg nitrogen"), [S, h] = so(q.q, "rộng # m², sâu trung bình # m"); return (m * 1e9) / (S * h * 1000); } },
  { id: "hhr", has: "KHÔNG dùng được cách này với khí nào", right: (q) => { const d = q.o.filter((f) => f === "NH₃"); assert.equal(d.length, 1); return d[0]; } }, // trong bốn khí chỉ NH₃ là base, phản ứng với H₂SO₄
  { id: "hhr", has: "có xúc tác V₂O₅ và dùng dư không khí", right: (q) => {
    const pt = ptCua(q.q), H = dauH(q); assert.ok(canBang(pt) && H === -1); coY(q, 0, /^Chọn 450 °C vì ở đó cân bằng chuyển dịch mạnh nhất theo chiều thuận\.$/); coY(q, 1, /^Dùng dư không khí giúp cân bằng chuyển dịch theo chiều thuận\.$/); coY(q, 2, /nhanh đạt cân bằng mà không làm cân bằng chuyển dịch\.$/); coY(q, 3, /^Nếu hạ nhiệt độ xuống quá thấp thì phản ứng xảy ra rất chậm\.$/);
    return [chuyenDich(pt, H, "tăng nhiệt độ") === 1, chuyenDich(pt, H, "thêm O₂") === 1, chuyenDich(pt, H, "xúc tác") === 0, true]; } }, // nhiệt độ thấp thì tốc độ phản ứng nhỏ
  { id: "hhr", has: "MgSO₄.nH₂O", right: (q) => { const [a] = so(q.q, "Nung # g"), [b] = so(q.q, "thu được # g MgSO₄ khan"); duNT(q, "MgSO₄", "H₂O"); return +(((a - b) / KL("H₂O")) / (b / KL("MgSO₄"))).toFixed(9); } },
  { id: "hhr", has: "công thức phân tử trùng với công thức đơn giản nhất", right: (q) => { const d = q.o.filter((f) => donGian(f) === f); assert.equal(d.length, 1); q.o.slice(1).forEach((f) => coX(q, f + " thành " + donGian(f))); return d[0]; } },
  { id: "hhr", has: "Ribose là một loại đường", right: (q) => { const [n] = so(q.q, "có # nguyên tử carbon"), [p] = so(q.q, "carbon chiếm #% khối lượng"); return +((n * ntDe(q).C * 100) / p).toFixed(9); } },
  { id: "hhr", has: "Formaldehyde (CH₂O) và acetic acid (C₂H₄O₂) có cùng", right: (q) => { const [a, b] = ["CH₂O", "C₂H₄O₂"], p = (f) => (congThuc(f).C * 12) / KL(f); assert.ok(congThuc(a).C !== congThuc(b).C && KL(b) === 2 * KL(a) && nhomCua("CH₃COOH").join() === "COOH"); return gan(p(a), p(b)) && donGian(b) === a ? "phần trăm khối lượng carbon" : null; } },
  { id: "hhr", has: "caffeine chứa 49,48% C", right: (q) => { const [c, h, n] = so(q.q, "#% C, #% H, #% N về khối lượng, còn lại là O"), [M] = so(q.q, "phân tử khối bằng #"), o = tuPhanTram({ C: c, H: h, N: n }, M, true); duNT(q, "CHNO"); [1, 3].forEach((i) => assert.ok(KL(q.o[i]) === M && congThuc(q.o[i]).C > o.C)); assert.equal(donGian(viet(o)), q.o[2]); return viet(o); } },
  { id: "hhr", has: "Nicotine trong thuốc lá", right: (q) => { const [c, h, n] = so(q.q, "chứa #% C, #% H và #% N"), [M] = so(q.q, "phân tử khối bằng #"), o = tuPhanTram({ C: c, H: h, N: n }, M, false); duNT(q, "CHN"); coX(q, "là " + viet(o)); return sum(Object.values(o)); } },
  { id: "hhr", has: "thuộc cùng dãy đồng đẳng với CH₄", right: (q) => { const d = q.o.filter((f) => { const c = congThuc(f); return Object.keys(c).join() === "C,H" && c.H === 2 * c.C + 2; }); assert.equal(d.length, 1); return d[0]; } },
  { id: "hhr", has: "và 2-methylpropane", right: (q) => { const [a, b] = ctTrong(q.q).map(docCT), dai = (p) => { const c = p.at.map((_, i) => i); return Math.max(...c.flatMap((x) => c.map((y) => duongDai(p, x, y)))); }; assert.ok(viet(ctPhanTu(a)) === "C₄H₁₀" && viet(ctPhanTu(b)) === "C₄H₁₀" && !cungChat(a, b)); return dai(a) === 4 && dai(b) === 3 ? "mạch carbon" : null; } },
  { id: "hhr", has: "Thay ba nguyên tử hydrogen trong phân tử propane", right: () => { let ds = cauTao(3, "ane"); for (let k = 0; k < 3; k++) ds = [...new Map(ds.flatMap((p) => theMot(p, "Cl")).map((p) => [chuan(p), p])).values()]; return ds.length; } },
  { id: "hhr", has: "Chất X là một trong những chất tạo nên mùi", right: (q) => { const p = docKhung(q.svg, "công thức khung"); assert.deepEqual(nhomChuc(p).map((x) => x.loai), ["CO"]); assert.ok(cungChat(p, docCT("CH₃–CO–CH₂–CH₂–CH₂–CH₂–CH₃")), "heptan-2-one"); return viet(ctPhanTu(p)); } }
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
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "tf4").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
// bộ đọc hình, hàm hoá học bắt được chỗ cố ý viết sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.svg && q.q.includes(has)).svg;
  const xt = hinh("của một vật nhỏ dao động"), hai = hinh("của hai dao động"), day = hinh("hình dạng của một đoạn dây"), sd = hinh("đang có sóng dừng"), van = hinh("các vân sáng trên màn"), nl = hinh("động năng Wđ");
  assert.deepEqual(hinhSin(docLuoi(xt, "thử").net[0].p, "thử"), { A: 6, T: 0.8, t0: 0.2 }); assert.throws(() => docLuoi(xt.replace(">0,8</text>", ">0,9</text>"), "thử"), /tỉ lệ/); assert.throws(() => docLuoi(xt.replace(">−6</text>", ">−5</text>"), "thử"), /tỉ lệ/);
  const h2 = docLuoi(hai, "thử"), doi = hai.replace(">(1)<", ">(t)<").replace(">(2)<", ">(1)<").replace(">(t)<", ">(2)<"); assert.ok(gan(hinhSin(duongCua(hai, h2, "(1)", "thử").p, "thử").A, 4) && gan(hinhSin(duongCua(doi, docLuoi(doi, "thử"), "(1)", "thử").p, "thử").A, 2));
  assert.throws(() => hinhSin([[0, 0], [1, 3], [2, 0], [3, -1], [4, 0]], "thử"), /hình sin/); assert.throws(() => hinhSin([[0, 0], [1, 1], [2, 0], [3, -1], [5, 0]], "thử"), /cách đều/); assert.deepEqual(hinhSin(docLuoi(day, "thử").net[0].p, "thử"), { A: 3, T: 40, t0: 10 });
  assert.equal(docSongDung(sd, "thử"), 5); assert.throws(() => docSongDung(sd.replace(/stroke-dasharray="[^"]*"/, ""), "thử"), /một nét đứt/); assert.equal(docVan(van, "thử"), 1.5); assert.throws(() => docVan(van.replace(/<rect [^>]*>/, ""), "thử"), /vân đầu/);
  assert.throws(() => duongCua(nl, docLuoi(nl, "thử"), "W", "thử"), /một nhãn/); assert.ok(daiCua(5e-7) === "ánh sáng nhìn thấy" && daiCua(1e-10) === "tia X"); assert.throws(() => daiCua(2e-9), /một dải/); assert.ok(gan(giaTri("W = ½mω²A", { m: 2, "ω": 3, A: 5 }), 45));
  const pho = hinh("phổ khối lượng"), nd = hinh("nồng độ của hai khí"), cot = hinh("pH của bốn mẫu"), bo = hinh("tách hai chất lỏng"), k4 = hinh("chỉ vẽ mạch carbon và nhóm chức"), k7 = hinh("phô mai xanh");
  assert.throws(() => docPhoKhoi(pho.replace(">72</text>", ">78</text>"), "thử"), /đúng chỗ/); assert.throws(() => docLuoi(nd.replace('font-size="14">Nồng độ (mol/L)<', 'font-size="13">Nồng độ (mol/L)<'), "thử"), /tên trục/); assert.throws(() => docCot(cot.replace(">6,5<", ">5,6<"), "thử"), /đúng tỉ lệ/); assert.equal(docCot(cot, "thử")["Nước xà phòng"], 10);
  assert.deepEqual(docBoTach(bo, "thử"), { "(1)": "bình cầu", "(2)": "nhiệt kế", "(3)": "ống sinh hàn", "(4)": "bình hứng" }); assert.throws(() => docBoTach(bo.replace(">(4)<", ">(k)<"), "thử"), /một nhãn/);
  assert.ok(cungChat(docKhung(k4, "thử"), docCT("CH₃–CH₂–CH(OH)–CH₃")) && viet(ctPhanTu(docKhung(k7, "thử"))) === "C₇H₁₄O"); assert.throws(() => docKhung(k7.replace(/<line [^>]*>/, ""), "thử"), /hoá trị của O/); assert.equal(viet(ctPhanTu(docKhung(k4.replace(">OH<", ">O<").replace(/(<line [^>]*>)/, "$1$1"), "thử"))), "C₄H₈O");
  // công thức, phương trình, cân bằng, pH, đồng phân
  assert.ok(KL("Ca(OH)₂") === 74 && KL("(NH₄)₂SO₄") === 132 && canBang("4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂") && canBang("NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺") && !canBang("Ba²⁺ + SO₄⁻ → BaSO₄") && !canBang("H₂ + O₂ → H₂O") && canBang("HbO₂ + CO ⇌ HbCO + O₂"));
  assert.equal("Vậy CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq), ΔrH°298 < 0.".match(PT)[0], "CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq)"); assert.ok(laSoDo("NH₃ → NO → NO₂ → HNO₃") && !laSoDo("N₂ + 3H₂ ⇌ 2NH₃") && quaSoDo("FeS₂ → SO₂ → SO₃ → H₂SO₄", "S") === 2);
  const nh3 = "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)"; assert.deepEqual(["tăng áp suất", "tăng nhiệt độ", "bớt NH₃", "thêm NH₃", "xúc tác"].map((t) => chuyenDich(nh3, -1, t)), [1, -1, 1, -1, 0]); assert.equal(Math.abs(chuyenDich("H₂(g) + I₂(g) ⇌ 2HI(g)", -1, "tăng áp suất")), 0);
  assert.ok(soOxi("HNO₃", "N") === 5 && soOxi("NH₃", "N") === -3 && soOxi("(NH₄)₂SO₄", "N", { S: 6 }) === -3 && soOxi("N₂", "N") === 0 && gan(pH("Ba(OH)₂", 0.005), 12) && gan(pH("HCl", 0.01), 2) && moiTruong("NaCl") === "trung tính");
  assert.ok(donGian("C₆H₁₂O₆") === "CH₂O" && nhanLen("C₂H₅O", 2) === "C₄H₁₀O₂" && themGach("CH₃COOCH₂CH₃") === "CH₃–COO–CH₂–CH₃" && themGach("CH₃OCH₃") === "CH₃–O–CH₃" && nhomCua("HOCH₂CH₂CHO").sort().join() === "CHO,OH"); assert.throws(() => docGon("CH₃CH₃CH₃"), /hoá trị của C/); assert.throws(() => tuPhanTram({ C: 50, H: 9 }, 88, true), /tính được/);
  assert.ok(new Set(cauTao(5, "ane").map(chuan)).size === 3 && new Set(cauTao(3, "ane").flatMap((p) => theMot(p, "Cl")).map(chuan)).size === 2);
  // đổi số liệu của đề thì đáp án tính được đổi theo
  const c = CHECKS.find((x) => x.has === "Đầu kim của một máy khâu"), q = MON[0].kho.find((x) => x.q.includes(c.has)); assert.ok(gan(c.right(q), 240) && gan(c.right(Object.assign({}, q, { q: q.q.replace("cân bằng 5 mm", "cân bằng 12 mm") })), 100));
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, luỹ thừa của 10, π, + − · : / ( ) √ ½ ² ³ ⁴ % thì tính lại: “=” phải
   đúng, “≈” đúng đến chữ số cuối đã viết. Vế có chữ (tên đại lượng) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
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
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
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
assert.equal(kiemPhepTinh("i = λD/a = 0,60 · 10⁻⁶ · 2/(0,5 · 10⁻³) = 2,4 · 10⁻³ (m) = 2,4 mm; T = 2π/20 ≈ 0,31 (s); n = 12 · 10⁹/(3 · 10⁷) = 400 (μg/L), v = 20 · √(13² − 5²) = 20 · 12 = 240 (mm/s).", "thử"), 5);
["i = 0,60 · 10⁻⁶ · 2/(0,5 · 10⁻³) = 2,4 · 10⁻² (m)", "x = 2 · 3 = 7 (m)", "3 : 2 = 1,6 (m/s²)", "1 225 · 80% = 890 (kg)", "½ · 10 · 2² = 40 (m)", "2π/20 ≈ 0,35 (s)", "28,16 ≈ 28,1", "0,8²/0,4 = 1,5"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
let soPT = 0, soCT = 0;
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (H₂SO₄, S₁), không viết H2SO4
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|canxi|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|sunfat|sunfuric|sunfua|sunfurơ|nitrat|nitric acid đặc nóng|amoniac|amoni|photpho|lưu huỳnh|oxy|anđehit|xeton|este|ancol|đi-ốt|côsin|ly độ|phenolphtalein|cao-su)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s), at + ": đơn vị viết khác sách: " + s);
    // mọi phương trình cân bằng (nguyên tử và điện tích), sơ đồ nhiều mũi tên thì đọc được từng công thức; mũi tên chỉ dùng trong phương trình
    const pt = s.match(PT) || []; assert.ok(m === HH || !pt.length, at + ": phương trình hoá học trong câu Vật lí");
    pt.forEach((p) => { if (laSoDo(p)) tach(p); else assert.ok(canBang(p), at + ": phương trình chưa cân bằng: " + p); soPT++; });
    assert.ok(!/→|⟶|⇌/.test(s.replace(PT, "").replace("kí hiệu ⇌", "")), at + ": mũi tên ngoài phương trình: " + s);
    // công thức cấu tạo, có gạch liên kết hay viết liền (“CH₃CH₂CHO”), viết đúng hoá trị (trừ kí hiệu liên kết, nhóm như “C=O”, “–OH”)
    if (m === HH) ctTrong(s).filter((f) => !/^\(?[A-Z][a-z]?(?:[–=≡][A-Z][a-z]?)*\)?$/.test(f)).concat(s.match(/(?<![\p{L}₀-₉–=≡])(?:CH₃|HCOO|HOCH₂)[CHO₂₃]+(?![\p{L}₀-₉–=≡])/gu) || []).forEach((f) => { try { docCT(themGach(f)); soCT++; } catch (e) { assert.fail(at + ": công thức cấu tạo “" + f + "”: " + e.message); } });
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
assert.ok(soPT >= 25 && soCT >= 25, "có phương trình hoá học, công thức cấu tạo để soát: " + soPT + ", " + soCT);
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
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.ok(sum(m.TRONG_TAM.map((k) => sum(cells[k]))) * 2 >= m.pool.n, m.ma + ": chương trọng tâm từ một nửa số câu trở lên");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề” rút 10 câu); không chủ đề nào trùng chữ của kho kì khác
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), cuaKho = new Set(m.kho.map(Quiz.key));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: phạm vi, trọng tâm, trường kiểm tra khác; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
  });
  [...m.DE, m.pool.id].forEach((id) => { const note = bank(id).note;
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
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận ở mỗi ô đó
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.length <= 2 && oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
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
   file KHTN 6–9 (âm, ánh sáng, acid – base – pH, chất hữu cơ), Vật lí, Hoá học 10, 12 (cả câu “Lớp 11 · …” của đề thi thử)
   hay kho khác của Vật lí, Hoá học 11 và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số (cả chỉ số của công thức) hay chữ đơn, cặp
   của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "làm tròn kết quả đến chữ số thập phân thứ hai", "trình bày lời giải", "bao nhiêu", "sau đây", "dao động điều hoà", "vị trí cân bằng", "con lắc lò xo", "con lắc đơn", "đồ thị li độ – thời gian", "bước sóng", "tốc độ truyền sóng", "trên mặt nước", "trong thí nghiệm young",
    "trong một thí nghiệm young", "hai khe cách nhau", "màn cách hai khe", "vân sáng chính giữa", "ánh sáng đơn sắc", "công thức phân tử", "công thức cấu tạo", "công thức đơn giản nhất", "phân tử khối", "phương trình hoá học", "trạng thái cân bằng", "cân bằng chuyển dịch theo chiều", "nguyên tử", "phân tử", "dung dịch", "về khối lượng", "hiệu suất của cả quá trình", "dãy đồng đẳng", "hai chất nào", "có cùng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x) && !/[₀-₉]/.test(x))); };
  const FILE = ["6-khtn.js", "7-khtn.js", "8-khtn.js", "9-khtn.js", "10-vatli.js", "10-hoahoc.js", "11-vatli.js", "11-hoahoc.js", "12-vatli.js", "12-hoahoc.js"], cuaPhien = new Set(MON.flatMap((m) => [...m.DE, m.pool.id]));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && !cuaPhien.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")} | ${p.q.q.slice(0, 160)}`); }); }));
  // đã xem (Phiên N11-ck1-vatli-hoahoc): vl1#1 hỏi quãng đường trong một chu kì (4A), vl1#4 đọc đồ thị, hai câu KHTN 7
  // hỏi định nghĩa tốc độ, biên độ; vl2#16 đổi tần số ra bước sóng rồi tìm dải sóng, câu lớp 12 hỏi bức xạ có bước sóng dài nhất; hhr#5 hỏi chất không điện
  // li, câu lớp 9 hỏi tên nước vôi trong; hhr#9 là dung dịch ammonia, câu lớp 12 hỏi amino acid làm
  // xanh quỳ tím; hh1#18 chiết caffeine, câu lớp 12 hỏi muối không tan.
  const GAN_DA_XEM = ["vl1#1 ~ khtn7-ck1-de1", "vl1#1 ~ khtn7-ck1-ngau-nhien", "vl1#4 ~ khtn7-ck1-ngau-nhien", "vl2#16 ~ vatli12-ck2-de2", "hhr#5 ~ khtn9-ck2-de1", "hhr#9 ~ hoahoc12-tn-de1", "hh1#18 ~ hoahoc12-ck2-de2"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “50 N/m”; từ hai chữ số, hoặc số thập phân)
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính hay trước “±”) cùng đơn vị: không
   được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa
   chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh
   sách đã xem ở DA_XEM. */
const DON_VI = "(?:°C|°|μg\\/L|g\\/mL|mol\\/L|W\\/m²|N\\/m|cm⁻¹|rad\\/s|m\\/s²|mm\\/s|cm\\/s|m\\/s|kHz|Hz|kJ|mol|rad|kg|μm|nm|mm|cm|mL|tấn|phút|lần|điểm|bụng|nút|N|J|g|m|s|L|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−±:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([
  "dao động điều", "động điều hoà", "li độ và", "gia tốc của", "tần số của", "tần số riêng", "số riêng của", "của ngoại lực", "vị trí cân", "trí cân bằng", "có tần số", "tần số bằng", "bằng tần số", "bước sóng của", "có bước sóng", "của sóng trên",
  "trong không khí", "với biên độ", "vuông góc với", "của sợi dây", "hai nguồn sóng", "nhanh như nhau", "các vân sáng", "vân sáng cách", "sáng cách nhau",
  "nguyên tử carbon", "trong phân tử", "phân tử khối", "của phân tử", "nhóm chức trong", "nguyên tố c", "công thức phân", "theo chiều thuận", "theo chiều nghịch", "cân bằng chuyển", "bằng chuyển dịch", "chuyển dịch theo", "dịch theo chiều", "phản ứng thuận", "nồng độ o₂", "xảy ra khi", "có nhiệt độ", "tốc độ truyền", "của dao động", "dao động với", "động với biên", "độ lệch pha", "nên chu kì", "âm trong không", "tần số và", "các nguyên tố", "phân tử chất", "phần trăm khối", "trăm khối lượng", "đổi tần số", "để thay đổi", "tần số không", "biên độ cực", "dao động trong", "không khí dao", "khí dao động", "tăng cân bằng", "các nguyên tử"]);
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N11-ck1-vatli-hoahoc), không câu nào cho biết đáp án của câu kia. Vật lí: “tự do” là rơi tự do, đầu tự do của dây (vlr#6 hỏi tên dao
// động); vl2#11 nói tần số riêng đổi theo khối lượng, không nói cách làm giá đỡ bớt rung; các câu nhắc cơ năng tính độ lớn hoặc nói về ma sát, vl1#6 hỏi
// đại lượng giữ nguyên; “gấp 4 lần” ở vlr#3, vl2#11 là chu kì, khối lượng; nút sóng, ngược pha, sớm pha π/2, năng lượng, tia hồng ngoại, tia tử ngoại
// là tên gọi dùng ở câu khác, không kèm điều đang hỏi; vl1#13 nói về dây đàn, vl2#14 hỏi cả phương thẳng đứng. Hoá học: công thức NH₃, CH₂, NH₄Cl,
// C₂H₆O, CH₃CH₂CHO, H₂SO₄ đặc có ở nhiều câu nhưng không kèm mùi khai, công thức đơn giản nhất, pH, tên aldehyde, cách hấp thụ SO₃ mà câu kia hỏi;
// hh2#24 đếm nhánh của một chất, hhr#20 so hai chất; hhr#12 nói về chất xúc tác, hh1#1 hỏi trạng thái cân bằng; chất khử ở hh1#9 là NH₃, ở hh2#13 hỏi SO₂.
const DA_XEM = ["vlr#3 → vlr#6: tự do", "vlr#14 → vlr#6: tự do", "vl2#11 → vlr#7: riêng của nó", "vlr#1 → vl1#6: cơ năng", "vlr#8 → vl1#6: cơ năng", "vl1#7 → vl1#6: cơ năng", "vl1#8 → vl1#6: cơ năng",
  "vl2#7 → vl1#6: cơ năng", "vl2#9 → vl1#6: cơ năng", "vlr#3 → vl1#7: gấp 4 lần", "vl2#11 → vl1#7: gấp 4 lần", "vl2#22 → vl1#22: nút sóng", "vl2#17 → vl2#2: ngược pha", "vl2#19 → vl2#2: ngược pha",
  "vl2#2 → vl2#3: sớm pha π", "vl2#2 → vl2#3: pha π 2", "vl1#17 → vl2#12: năng lượng", "vl2#6 → vl2#12: năng lượng", "vl1#14 → vl2#13: tia hồng ngoại", "vl1#13 → vl2#14: góc với dây",
  "vl1#14 → vl2#16: tia tử ngoại", "vl2#13 → vl2#16: tia tử ngoại", "hhr#9 → hhr#11: nh₃", "hh1#5 → hhr#11: nh₃", "hh1#7 → hhr#11: nh₃", "hh1#9 → hhr#11: nh₃", "hh1#10 → hhr#11: nh₃",
  "hh2#5 → hhr#11: nh₃", "hh2#9 → hhr#11: nh₃", "hh2#10 → hhr#11: nh₃", "hh1#24 → hhr#14: c₂h₆o", "hh2#24 → hhr#20: mạch carbon", "hhr#12 → hh1#1: cả hai chiều", "hhr#9 → hh1#7: nh₃",
  "hhr#11 → hh1#7: nh₃", "hh1#5 → hh1#7: nh₃", "hh1#9 → hh1#7: nh₃", "hh1#10 → hh1#7: nh₃", "hh2#5 → hh1#7: nh₃", "hh2#9 → hh1#7: nh₃", "hh2#10 → hh1#7: nh₃", "hh2#23 → hh1#15: ch₃ch₂cho",
  "hhr#20 → hh1#20: ch₂", "hhr#21 → hh1#20: ch₂", "hhr#22 → hh1#20: ch₂", "hh1#23 → hh1#20: ch₂", "hh2#24 → hh1#20: ch₂", "hh2#9 → hh2#5: nh₄cl", "hhr#11 → hh2#12: h₂so₄ đặc",
  "hh1#13 → hh2#12: h₂so₄ đặc", "hh1#9 → hh2#13: chất khử"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 240 mm/s”, “là 12,5 mm”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Khi bấm nút đổi kênh"), khacH = tim("Nhiệt kế bị vỡ");
  assert.deepEqual(thuLo([tim("Đầu kim của một máy khâu"), gia(khac, "Ví dụ v = 240 mm/s.")]), ["240 mm/s"]);
  assert.deepEqual(thuLo([tim("Đầu kim của một máy khâu"), gia(khac, "Ví dụ v = 240 cm/s.")]), []);
  assert.deepEqual(thuLo([tim("Một con cá heo"), gia(khac, "Bước sóng là 12,5 mm.")]), ["12,5 mm"]);
  assert.deepEqual(thuLo([tim("Nitric acid được sản xuất từ ammonia"), gia(khacH, "Khối lượng bằng 100,8 kg.")]), ["100,8 kg"]);
  assert.ok(thuLo([tim("Người thổi sáo bịt hay mở"), gia(khac, "Chiều dài phần không khí thay đổi.")]).includes("chiều dài phần"));
  assert.ok(thuLo([tim("Dẫn khí SO₂ vào nước bromine"), gia(khacH, "Ở đây SO₂ là chất khử.")]).includes("chất khử"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TU_CHUNG = [...VL.BAI, ...HH.BAI].flatMap((b) => [b[0], ...b[0].split(". ")]).concat(["mỗi ý sau đúng hay sai", "trình bày lời giải", "đồ thị li độ – thời gian", "trong một thí nghiệm young, hai khe cách nhau", "trong thí nghiệm young, hai khe cách nhau",
  "vân sáng chính giữa", "tốc độ truyền sóng trên dây", "làm tròn kết quả đến chữ số thập phân thứ hai", "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương của trường", "thì xem đề cương của trường", "câu tự luận tự chấm theo thang", "dao động điều hoà", "vị trí cân bằng", "con lắc lò xo", "công thức phân tử", "công thức cấu tạo", "công thức đơn giản nhất", "hằng số cân bằng KC", "cân bằng chuyển dịch theo chiều thuận", "cân bằng chuyển dịch theo chiều nghịch", "ở nhiệt độ này", "nguyên tử carbon"])
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const muc = tatCa.map((q) => [ten.get(q), chu(q)]).concat(MON.flatMap((m) => [...m.DE, m.pool.id].map((id) => ["lời dặn " + id, [bank(id).note]])));
  const bao = (k) => muc.flatMap(([t, ds]) => ds.flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${t}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 11 cuối kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề, ${m.rieng.length} câu riêng), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  `câu chấm tự động mỗi chủ đề: ${m.BAI.map(([t]) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình; " + soPhep + " phép tính trong lời giải, " + soPT + " phương trình hoá học, " + soCT + " công thức cấu tạo đã soát lại.");
console.log("MATH OK");
