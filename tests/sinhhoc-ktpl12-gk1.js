// Kiểm tra ngân hàng Sinh học 12 và GDKT&PL 12 giữa kì I của Phiên N12-gk1-sinhhoc-ktpl (data/banks/12-sinhhoc.js, data/banks/12-ktpl.js:
// mỗi môn hai đề cố định và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl12-ck1.js (phần Sinh học,
// GDKT&PL) và tests/vatli-hoahoc12-gk1.js (so với kho cuối kì I cùng môn). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề, đáp án tính
// bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Sinh học: số lần tái bản DNA từ số mạch mới, mạch bổ sung của DNA (chiều 5' → 3'), tỉ lệ (A + G) : (T + C) trên mạch bổ sung, số
// nucleotide loại U của mRNA từ mạch khuôn và từ mạch mã hoá, số NST trong các tinh trùng của một tế bào sinh tinh; phép lai các cặp gene
// phân li độc lập (kiểu gene đồng hợp, tìm kiểu gene bố mẹ từ tỉ lệ kiểu hình, tự thụ phấn, xác suất bằng phân số chính xác, số hạt ít nhất
// cần gieo), trội không hoàn toàn, tương tác bổ sung theo con đường chuyển hoá, nhóm máu ABO (ai có thể là bố, xác suất của con tiếp theo).
// GDKT&PL: GDP theo tổng chi tiêu, phần GDP tăng thêm và tốc độ tăng trưởng, GDP qua hai năm tăng trưởng, GDP bình quân đầu người, hệ số
// Gini, tỉ lệ hộ nghèo, cán cân thương mại, thuế nhập khẩu được miễn theo hiệp định, tiền bồi thường bảo hiểm vật chất xe (mức khấu trừ).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; thuật ngữ như sách in năm 2026: gene, allele, DNA, RNA, Mendel,
// không tên kiểu cũ; dấu thanh kiểu sách “hoá”, “thuỷ”; GDKT&PL: tên cơ quan, luật, đơn vị hành chính mới), lời dặn của đề (sách, phạm vi,
// số câu mỗi phần theo ma trận, câu nhắc trường kiểm tra hẹp hơn hay rộng hơn, không có câu về đề chung của Sở: Thông tư 89/2026 chỉ áp
// dụng cuối kì), môn và lịch thi, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài và thứ tự của sách, đối chiếu mục lục trong README
// của cuốn ở OnUp-Book, đúng chữ chủ đề của kho cuối kì I cùng môn; hai đề cố định chia đúng ma trận), dạng câu theo khung Công văn 7991
// (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, Sinh học ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng
// rút 1 câu), GDKT&PL câu tình huống từ một nửa, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không
// quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử nhiều lần (đúng ma trận; đã làm hết
// một đề cố định thì không rút lại câu của đề đó), mỗi chủ đề có từ 10 câu chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút 10
// câu), đề bài không trùng. So với các kho khác cùng file (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp): đề bài không gần trùng
// (cặp hai âm tiết chung); với kho cuối kì I cùng môn: đề bài không có chuỗi 6 từ nào trùng, câu cùng chủ đề không trùng đáp án. Dò lộ
// đáp án giữa mọi cặp câu rút được cùng lúc và với lời dặn (đã xem ghi ở DA_XEM), giữa câu cùng chủ đề của kho này và kho cuối kì I (đề
// “Ôn chủ đề” rút chung; đã xem ghi ở DA_XEM_CHU_DE). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn sau khi bỏ dấu,
// gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác, cả kho khác cùng file và câu riêng của
// các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/sinhhoc-ktpl12-gk1.js → in MATH OK.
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
   DAU: phần đầu của lời dặn (môn, phạm vi bài); PHAN: các phần của phạm vi (chia hết số câu của ma trận); BAI: chủ đề theo
   tên bài của sách (số bài để chia phần, đối chiếu mục lục); sau: câu của lời dặn nhắc trường kiểm tra hẹp hơn hay rộng hơn; PHAM_VI: chữ
   của môn trong phạm vi kì thi gk1-l12. */
const BAI_SH = [["DNA và cơ chế tái bản DNA", 1], ["Gene, hệ gene và quá trình truyền đạt thông tin di truyền", 2], ["Điều hoà biểu hiện gene", 3],
  ["Đột biến gene", 4], ["Công nghệ gene", 5], ["Cấu trúc và chức năng của nhiễm sắc thể", 7], ["Học thuyết di truyền Mendel", 8],
  ["Mở rộng học thuyết Mendel", 9]];
const BAI_KT = [["Tăng trưởng và phát triển kinh tế", 1], ["Hội nhập kinh tế quốc tế", 2], ["Bảo hiểm", 3], ["An sinh xã hội", 4]];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-12", ki: "sh", DAU: "Sinh học 12, Bài 1–9 (trừ bài thực hành): ",
    PHAN: [["Chương 1 Di truyền phân tử (Bài 1–6)", 1, 6], ["Chương 2 Di truyền nhiễm sắc thể (Bài 7–9)", 7, 9]],
    sau: "Trường chỉ kiểm tra đến Bài 7 hoặc Bài 8 thì bỏ qua các câu của bài chưa học; trường kiểm tra đến Bài 10–12 thì ôn thêm đề cuối kì I.",
    PHAM_VI: "Sinh học: Bài 1–9 (trường kiểm tra đến Bài 12 thì xem đề cương của trường).",
    BAI: BAI_SH },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-12", ki: "kt", DAU: "Giáo dục kinh tế và pháp luật 12, Bài 1–4: ",
    PHAN: [["Bài 1–3 (Tăng trưởng và phát triển kinh tế; Hội nhập kinh tế quốc tế; Bảo hiểm)", 1, 3], ["Bài 4 (An sinh xã hội)", 4, 4]],
    sau: "Trường chỉ kiểm tra Bài 1–3 thì bỏ qua các câu Bài 4.",
    PHAM_VI: "GDKT&PL: Bài 1–4.",
    BAI: BAI_KT }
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
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 12, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l12");
  assert.ok(ev && ev.grades.includes(12) && MON.every((m) => ev.subjects.includes(m.ten)), "có kì thi gk1-l12 với hai môn");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l12"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l12 ghi “" + m.PHAM_VI + "”");
    assert.equal(m.PHAN[m.PHAN.length - 1][2], +/–(\d+)/.exec(m.PHAM_VI)[1], m.ma + ": phần cuối của phạm vi (PHAN) đến đúng bài cuối của phạm vi");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. Tỉ lệ viết phân số "a/b" (đáp án câu trả lời ngắn, lựa chọn). */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so("Cho # g", s) → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)\.$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số, kết thúc bằng dấu chấm"); return m[1]; };
// phân số chính xác { n, d }
const ucln = (a, b) => (b ? ucln(b, a % b) : Math.abs(a));
const F = (n, d = 1) => { assert.ok(Number.isInteger(n) && Number.isInteger(d) && d !== 0, "phân số " + n + "/" + d); if (d < 0) { n = -n; d = -d; } const g = ucln(n, d) || 1; return { n: n / g, d: d / g }; };
const fCong = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), fNhan = (a, b) => F(a.n * b.n, a.d * b.d), fTru = (a, b) => fCong(a, F(-b.n, b.d));
const fChu = (f) => f.n + "/" + f.d, fSo = (f) => f.n / f.d;
const docPS = (s) => { const m = /^(\d+)\/(\d+)$/.exec(String(s).trim()); assert.ok(m, "không đọc được phân số “" + s + "”"); return F(+m[1], +m[2]); };

/* ---------- di truyền ---------- */
const BO_SUNG_DNA = { A: "T", T: "A", G: "C", C: "G" };
// kiểu gene các cặp gene phân li độc lập "AaBbDd" → [["A","a"], …]
const capGene = (g) => { const r = []; for (let i = 0; i < g.length; i += 2) { assert.equal(g[i].toLowerCase(), g[i + 1].toLowerCase(), "cặp allele " + g); r.push([g[i], g[i + 1]]); } return r; };
// đời con của phép lai: Map(kiểu gene → tỉ lệ), mỗi cặp gene viết allele trội trước ("Aa")
const lai = (p1, p2) => {
  const a = capGene(p1), b = capGene(p2); assert.equal(a.length, b.length, "hai bên cùng số cặp gene");
  let kq = [{ g: "", p: F(1) }];
  a.forEach((cap, i) => { const tiep = []; kq.forEach((o) => cap.forEach((x) => b[i].forEach((y) => tiep.push({ g: o.g + [x, y].sort().join(""), p: fNhan(o.p, F(1, 4)) })))); kq = tiep; });
  const m = new Map(); kq.forEach((o) => m.set(o.g, m.has(o.g) ? fCong(m.get(o.g), o.p) : o.p)); return m;
};
const tiLe = (m, dk) => [...m].filter(([g]) => dk(g)).reduce((s, [, p]) => fCong(s, p), F(0));
const troi = (g, chu) => g.includes(chu.toUpperCase()); // có allele trội của gene đó (trội hoàn toàn)
// nhóm máu ABO: kiểu gene có thể có của mỗi nhóm (allele A, B, O; Iᴬ, Iᴮ cùng trội so với Iᴼ, đồng trội với nhau)
const ABO = { A: ["AA", "AO"], B: ["BB", "BO"], AB: ["AB"], O: ["OO"] };
const nhomMau = (g) => (g.includes("A") && g.includes("B") ? "AB" : g.includes("A") ? "A" : g.includes("B") ? "B" : "O");

/* ---------- các câu cần tính ----------
   id: sh1, sh2 (Sinh học Đề 1, 2), kt1, kt2 (GDKT&PL Đề 1, 2); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được
   (số, phân số "a/b", lựa chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const y = (o, re) => { const m = re.exec(o); assert.ok(m, "không đọc được ý “" + o + "”"); return m; };
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "62 mạch polynucleotide được tổng hợp mới", right: (q) => {
    // sau k lần tái bản: 2ᵏ phân tử con, 2 · 2ᵏ mạch, 2 mạch cũ
    const [moi] = so(q.q, "có tổng cộng # mạch polynucleotide"), k = [...Array(20).keys()].filter((x) => 2 * 2 ** x - 2 === moi);
    assert.equal(k.length, 1); coX(q, "2 · 2ᵏ − 2 = " + moi, "2ᵏ = " + (moi + 2) / 2, "k = " + k[0]); return k[0]; } },
  { id: "sh1", has: "210 A, 330 T, 280 G và 380 C", right: (q) => {
    // phiên mã: A của mạch khuôn kết cặp với U của môi trường
    const [a, t, g, c] = so(q.q, "có # A, # T, # G và # C"); assert.ok(/Trên mạch dùng làm khuôn để phiên mã/.test(q.q) && /loại U/.test(q.q));
    assert.ok(new Set([a, t, g, c]).size === 4, "bốn số khác nhau"); coX(q, "A khuôn – U", ": " + a + "."); return a; } },
  { id: "sh1", has: "kiểu gene nào không chứa cặp allele dị hợp nào", right: (q) => {
    const dong = q.o.filter((g) => capGene(g).every(([u, v]) => u === v)); assert.equal(dong.length, 1, "chỉ một kiểu gene đồng hợp mọi cặp");
    // các kiểu gene không trùng nhau khi bỏ chữ hoa, thường (mỗi lựa chọn là một kiểu gene khác)
    assert.equal(new Set(q.o).size, 4); return dong[0]; } },
  { id: "sh1", has: "có đúng 1 hạt xanh", right: (q) => {
    const [k] = so(q.q, "chọn ngẫu nhiên # hạt"), xanh = tiLe(lai("Aa", "Aa"), (g) => !troi(g, "a")), vang = fTru(F(1), xanh);
    assert.ok(/Cây Aa tự thụ phấn/.test(q.q)); let p = fNhan(F(k), xanh); for (let i = 1; i < k; i++) p = fNhan(p, vang);
    coX(q, "= " + fChu(p) + "."); return fChu(p); } },
  { id: "sh1", has: "Lai một cây cao, quả vàng với một cây thấp, quả đỏ", right: (q) => {
    // cặp bố mẹ phải đúng kiểu hình đề cho và cho đời con đúng tỉ lệ (thân cao A–, quả đỏ B–)
    const kh = [...q.q.matchAll(/(\d+) cây (cao|thấp), quả (đỏ|vàng)/g)].map((x) => ({ n: +x[1], a: x[2] === "cao", b: x[3] === "đỏ" })), tong = sum(kh.map((x) => x.n));
    const bm = /Lai một cây (cao|thấp), quả (đỏ|vàng) với một cây (cao|thấp), quả (đỏ|vàng),/.exec(q.q); assert.equal(kh.length, 4); const muon = kh.map((x) => fChu(F(x.n, tong)));
    const kieu = (g) => (troi(g, "a") ? "cao" : "thấp") + (troi(g, "b") ? "đỏ" : "vàng");
    const cap = q.o.map((o) => y(o, /^(\w+) × (\w+)$/).slice(1)), dungTiLe = ([p1, p2]) => { const m = lai(p1, p2); return JSON.stringify(kh.map((x) => fChu(tiLe(m, (g) => troi(g, "a") === x.a && troi(g, "b") === x.b)))) === JSON.stringify(muon); };
    const hop = q.o.filter((o, i) => dungTiLe(cap[i]) && kieu(cap[i][0]) === bm[1] + bm[2] && kieu(cap[i][1]) === bm[3] + bm[4]);
    assert.equal(hop.length, 1, "chỉ một cặp bố mẹ vừa đúng kiểu hình vừa cho đúng tỉ lệ"); assert.equal(cap.filter(dungTiLe).length, 2, "một lựa chọn sai đúng tỉ lệ mà khác kiểu hình bố mẹ"); return hop[0]; } },
  { id: "sh1", has: "lai gà lông đen thuần chủng với gà lông trắng thuần chủng", right: (q) => {
    // trội không hoàn toàn: AA đen, Aa xanh xám, aa trắng; F1 (Aa) × gà đen thuần chủng (AA)
    assert.ok(/F1 đều có lông xanh xám\. Cho gà F1 giao phối với gà lông đen thuần chủng/.test(q.q));
    const MAU = { AA: "gà đen", Aa: "gà xanh xám", aa: "gà trắng" }, m = lai("Aa", "AA"), co = ["AA", "Aa", "aa"].filter((g) => m.has(g));
    const nho = Math.min(...co.map((g) => fSo(m.get(g)))); return co.map((g) => fSo(m.get(g)) / nho + " " + MAU[g]).join(" : "); } },
  { id: "sh1", has: "ông P có nhóm máu AB, ông Q có nhóm máu B", essay: (q) => {
    const [, me, con] = /người mẹ có nhóm máu (AB|A|B|O) sinh được một con nhóm máu (AB|A|B|O)\./.exec(q.q);
    const [, nP, nQ] = /ông P có nhóm máu (AB|A|B|O), ông Q có nhóm máu (AB|A|B|O)\./.exec(q.q);
    // người có thể là bố: có một kiểu gene của nhóm máu đó, cùng một kiểu gene của mẹ, sinh được con có nhóm máu đã biết
    const sinhDuoc = (bo, m) => [...bo].some((u) => [...m].some((v) => nhomMau(u + v) === con));
    const coThe = (n) => ABO[n].some((bo) => ABO[me].some((m) => sinhDuoc(bo, m)));
    assert.deepEqual([coThe(nP), coThe(nQ)], [false, true], "chỉ ông Q có thể là bố");
    // câu b: kiểu gene bố, mẹ phải sinh được con nhóm máu O; xác suất con tiếp theo mang allele A (có kháng nguyên A)
    const meKG = ABO[me].filter((m) => ABO[nQ].some((bo) => sinhDuoc(bo, m))), boKG = ABO[nQ].filter((bo) => meKG.some((m) => sinhDuoc(bo, m)));
    assert.deepEqual([meKG, boKG], [["AO"], ["BO"]]);
    const p = F([...meKG[0]].flatMap((u) => [...boKG[0]].map((v) => u + v)).filter((g) => g.includes("A")).length, 4);
    assert.equal(dapSo(q), "a) ông Q; b) " + fChu(p)); coThang(q, "IᴼIᴼ", "Ông P (IᴬIᴮ)", "IᴮIᴼ", "mẹ là IᴬIᴼ", fChu(p)); coX(q, "IᴬIᴼ", "IᴮIᴼ"); } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "trên mạch mới có một đoạn RNA mồi, trong đó sáu nucleotide liền nhau", right: (q) => {
    // đoạn mồi và DNA thay vào chỗ đó cùng bổ sung với một đoạn mạch khuôn: cùng trình tự, T thay cho U
    const moi = /lần lượt là ((?:[AUGC], ){5}[AUGC])\./.exec(q.q)[1].split(", "), khuon = moi.map((c) => BO_SUNG_DNA[c === "U" ? "T" : c]);
    assert.ok(q.o.includes(khuon.join(", ")) && q.o.includes(moi.join(", ")), "hai lựa chọn sai: mạch khuôn, chính đoạn mồi");
    assert.equal(new Set(q.o.map((o) => o.split(", ").reverse().join(", ")).concat(q.o)).size, 8, "viết theo chiều nào cũng không lẫn"); return khuon.map((c) => BO_SUNG_DNA[c]).join(", "); } },
  { id: "sh2", has: "(A + G) : (T + C) = 0,8", right: (q) => { const [r] = so(q.q, "(A + G) : (T + C) = #"); coX(q, "1 : " + vn(r) + " = " + vn(1 / r)); return 1 / r; } },
  { id: "sh2", has: "nằm liền nhau, dùng chung một vùng điều hoà", right: (q) => {
    // mỗi lần phiên mã được một mRNA mang trình tự của cả cụm; mỗi ribosome đi hết mRNA cho mỗi gene một chuỗi
    const g = /ba gene ((?:[A-Z], )+[A-Z]) nằm liền nhau/.exec(q.q)[1].split(", ").length, [l] = so(q.q, "được phiên mã # lần"), [r] = so(q.q, "có # ribosome"); assert.equal(g, 3);
    coX(q, l + " · " + r + " · " + g + " = " + l * r * g); return l * r * g; } },
  { id: "sh2", has: "xét một tế bào sinh tinh trải qua giảm phân", right: (q) => {
    const [n2] = so(q.q, "(2n = #)"); coX(q, "4 · " + n2 / 2 + " = " + 2 * n2); return 4 * (n2 / 2); } },
  { id: "sh2", has: "Một cây hoa đỏ (P) tự thụ phấn cho đời F1 có cả cây hoa đỏ và cây hoa trắng", right: (q) => {
    // P hoa đỏ (A–) tự thụ phấn ra được hoa trắng: chỉ Aa
    const P = ["AA", "Aa"].filter((g) => tiLe(lai(g, g), (x) => !troi(x, "a")).n > 0); assert.deepEqual(P, ["Aa"]);
    const f1 = lai("Aa", "Aa"), do_ = tiLe(f1, (g) => troi(g, "a")), AA = fNhan(f1.get("AA"), F(do_.d, do_.n)), Aa = fNhan(f1.get("Aa"), F(do_.d, do_.n));
    const trang = fCong(fNhan(AA, tiLe(lai("AA", "AA"), (g) => !troi(g, "a"))), fNhan(Aa, tiLe(lai("Aa", "Aa"), (g) => !troi(g, "a"))));
    const [a, b, c, d] = q.o;
    return [+y(a, /^F1 có (\d+) loại kiểu gene\.$/)[1] === f1.size, /^Cây P có kiểu gene dị hợp Aa\.$/.test(b),
      y(c, /tỉ lệ cây hoa trắng ở thế hệ sau là (\d+\/\d+)\.$/)[1] === fChu(trang), y(d, /cây thuần chủng chiếm (\d+\/\d+)\.$/)[1] === fChu(AA)]; } },
  { id: "sh2", has: "để xác suất có ít nhất một cây hoa trắng lớn hơn 95%", right: (q) => {
    const [pt] = so(q.q, "lớn hơn #%"), trang = fSo(tiLe(lai("Aa", "Aa"), (g) => !troi(g, "a"))), con = (k) => 1 - (1 - trang) ** k;
    let k = 1; while (!(con(k) > pt / 100)) k++;
    coX(q, "n = " + (k - 1), "≈ " + vn((1 - trang) ** (k - 1), 4), "≈ " + vn(con(k - 1), 4), "n = " + k, "≈ " + vn((1 - trang) ** k, 4), "≈ " + vn(con(k), 4)); return k; } },
  { id: "sh2", has: "Cây có kiểu gene nào cho hoa đỏ?", right: (q) => {
    // có A mới có enzyme; có B thì enzyme mất hoạt tính
    assert.ok(/allele A tạo ra enzyme biến một chất không màu thành sắc tố đỏ; allele B tạo ra protein gắn vào enzyme này và làm nó mất hoạt tính/.test(q.q));
    const do_ = q.o.filter((g) => troi(g, "a") && !troi(g, "b")); assert.equal(do_.length, 1); return do_[0]; } },
  { id: "sh2", has: "Cho cây F1 lai với một trong hai cây hoa trắng ban đầu", right: (q) => {
    // hoa đỏ cần cả A và B; tìm mọi cặp P hoa trắng thuần chủng cho F1 toàn hoa đỏ, rồi lai F1 với từng cây P
    assert.ok(/hoa chỉ có màu đỏ khi kiểu gene mang cả allele A và allele B/.test(q.q) && /hai cây hoa trắng thuần chủng/.test(q.q));
    const do_ = (g) => troi(g, "a") && troi(g, "b"), trang = ["AABB", "AAbb", "aaBB", "aabb"].filter((g) => !do_(g));
    const cap = trang.flatMap((p1, i) => trang.slice(i).map((p2) => [p1, p2])).filter(([p1, p2]) => tiLe(lai(p1, p2), do_).n === tiLe(lai(p1, p2), do_).d); assert.deepEqual(cap, [["AAbb", "aaBB"]]);
    const kq = [...new Set(cap[0].map((g) => fChu(tiLe(lai("AaBb", g), (x) => !do_(x)))))]; assert.equal(kq.length, 1, "lai với cây nào cũng ra một kết quả"); return kq[0]; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "Kinh tế quốc gia K tăng trưởng 6% trong năm 2023", right: (q) => {
    const r = so(q.q, "tăng trưởng #% trong năm 2023, #% trong năm 2024 và #% trong năm 2025"); assert.ok(r.every((x) => x > 0), "năm nào cũng tăng trưởng dương");
    const g = r.reduce((a, x) => a.concat(a[a.length - 1] * (1 + x / 100)), [100]), them = g.slice(1).map((x, i) => x - g[i]);
    assert.ok(them[0] > them[1] && them[1] > them[2] && them[2] > 0); return "Vẫn tăng qua từng năm, nhưng mức tăng ít dần"; } },
  { id: "kt1", has: "giá mọi thứ đều tăng 5%", right: (q) => {
    const [g] = so(q.q, "giá mọi thứ đều tăng #%"); assert.ok(/làm ra lượng hàng hoá, dịch vụ đúng bằng năm 2025/.test(q.q)); assert.ok(q.o[1].startsWith(vn(g) + "%") && q.o[2].startsWith("−" + vn(g) + "%"));
    return "0%, vì M không làm ra nhiều hơn trước"; } },
  { id: "kt1", has: "GDP của quốc gia A là 100 tỉ USD", right: (q) => {
    const [ga, gb] = so(q.q, "GDP của quốc gia A là # tỉ USD, của quốc gia B là # tỉ USD"), [ra, rb] = so(q.q, "GDP của A tăng #%, GDP của B tăng #%");
    const a = (ga * (100 + ra)) / 100, b = (gb * (100 + rb)) / 100; assert.ok(ra > rb && b - a > gb - ga, "A tăng nhanh hơn mà chênh lệch vẫn rộng ra");
    coX(q, `${ga} · ${100 + ra}% = ${vn(a)}`, `${gb} · ${100 + rb}% = ${vn(b)}`, `${vn(b)} − ${vn(a)} = ${vn(b - a)}`); return `Tăng từ ${vn(gb - ga)} lên ${vn(b - a)} tỉ USD`; } },
  { id: "kt1", has: "các hộ gia đình chi tiêu: 250", right: (q) => {
    const [c] = so(q.q, "hộ gia đình chi tiêu: #"), [i] = so(q.q, "chi cho đầu tư: #"), [g] = so(q.q, "Chính phủ chi tiêu: #"), [x] = so(q.q, "xuất khẩu: #"), [m] = so(q.q, "nhập khẩu: #");
    coX(q, `${c} + ${i} + ${g} + (${x} − ${m}) = ${c + i + g + x - m}`); return c + i + g + x - m; } },
  { id: "kt1", has: "xuất khẩu và nhập khẩu tổng cộng 720 tỉ USD hàng hoá", right: (q) => {
    const [t] = so(q.q, "tổng cộng # tỉ USD hàng hoá"), [d] = so(q.q, "thặng dư # tỉ USD"), m = (t - d) / 2; assert.ok(m + d + m === t && /nhập khẩu trong năm đó là bao nhiêu/.test(q.q));
    coX(q, `(${t} − ${d}) : 2 = ${m}`, `${m} + ${d} = ${m + d}`); return m; } },
  { id: "kt1", has: "Công ty may Q bán cho nước M một lô áo trị giá 500 000 USD", right: (q) => {
    const [v] = so(q.q, "trị giá # USD"), [t] = so(q.q, "Thuế nhập khẩu áo của M là #%"), [a, b] = q.o, [re] = so(a, "bán rẻ hơn #% so với"), [tien] = so(b, "bớt được # USD");
    assert.ok(/áo của Việt Nam chịu thuế 0%/.test(q.q) && /áo của H vẫn chịu thuế 12%/.test(q.q)); const giaH = ((100 - re) * (100 + t)) / 10000; // so với giá áo của Q = 1
    coX(q, vn(v) + " · " + t + "% = " + vn((v * t) / 100), `${vn(10 - re / 10)} · ${100 + t}% = ${vn(10 * giaH)}`); return [giaH < 1, gan((v * t) / 100, tien), null, null]; } },
  { id: "kt1", has: "Sau trận lũ lớn, ở xã M", essay: (q) => {
    // a) một việc ngay sau lũ, hai việc lâu dài (vốn, giống để sản xuất lại; nghề, việc làm cho thanh niên mất việc); b) một việc của học sinh
    assert.ok(/a\) đề xuất một việc chính quyền nên làm để giúp người dân ổn định cuộc sống ngay sau lũ và hai việc giúp họ có thu nhập lâu dài; b\) nêu một việc/.test(q.q));
    assert.deepEqual(q.rubric.map((r) => r.c.split(":")[0]), ["Ngay sau lũ", "Lâu dài", "Lâu dài", "Học sinh"]);
    coThang(q, "hỗ trợ khẩn cấp", "vay vốn ưu đãi", "dạy nghề", "quyên góp"); coX(q, "hỗ trợ khẩn cấp", "vay vốn ưu đãi", "dạy nghề", "quyên góp"); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "GDP của quốc gia N năm 2024 là 400 tỉ USD", right: (q) => {
    const [g] = so(q.q, "năm 2024 là # tỉ USD"), [r1] = so(q.q, "Năm 2025, GDP tăng #%"), [r2] = so(q.q, "năm 2026, GDP tăng #%"), g1 = g * (1 + r1 / 100), g2 = g1 * (1 + r2 / 100);
    assert.ok(/Làm tròn kết quả đến chữ số thập phân thứ nhất/.test(q.q)); coX(q, "= " + vn(g1) + " (tỉ USD)", "= " + vn(g2) + " (tỉ USD)"); return Math.round(g2 * 10) / 10; } },
  { id: "kt2", has: "quốc gia P có GDP 200 tỉ USD, dân số 50 triệu người", right: (q) => {
    // GDP bình quân đầu người tăng chậm hơn GDP khi dân số tăng
    const [g0, d0, h0] = so(q.q, "quốc gia P có GDP # tỉ USD, dân số # triệu người, tỉ lệ hộ nghèo #%"), [g1, d1, h1] = so(q.q, "là # tỉ USD, dân số # triệu người, tỉ lệ hộ nghèo #%");
    const n0 = (g0 * 1e9) / (d0 * 1e6), n1 = (g1 * 1e9) / (d1 * 1e6), [a, b, c, d] = q.o;
    coX(q, "= " + vn(n0) + " USD/người", "= " + vn(n1) + " USD/người", "tăng " + vn(((n1 - n0) / n0) * 100) + "%"); assert.equal(so(c, "dân số vẫn là # triệu người")[0], d0); assert.ok(/chưa bằng một nửa/.test(d));
    return [gan(((g1 - g0) / g0) * 100, so(a, "tăng #%")[0]), gan(((n1 - n0) / n0) * 100, so(b, "tăng #%")[0]), gan((g1 * 1e9) / (d0 * 1e6), so(c, "sẽ là # USD")[0]), h1 < h0 / 2]; } },
  { id: "kt2", has: "Năng suất lao động chung của hai ngành", right: (q) => {
    const [c0, c1] = so(q.q, "làm công nghiệp tăng từ #% lên #%"), [n0, n1] = so(q.q, "nông nghiệp giảm từ #% xuống #%"); assert.ok(/gấp bốn lần/.test(q.q) && c0 + n0 === 100 && c1 + n1 === 100);
    const a = (n0 + 4 * c0) / 100, b = (n1 + 4 * c1) / 100; coX(q, "= " + vn(a), "= " + vn(b)); assert.ok(b > a); return "tăng, vì thêm nhiều người làm ở ngành có năng suất cao"; } },
  { id: "kt2", has: "Chị Thu nằm viện, viện phí 20 triệu đồng", right: (q) => {
    const [v] = so(q.q, "viện phí # triệu đồng"), [p] = so(q.q, "quỹ trả #%"), [m] = so(q.q, "nhiều nhất # triệu đồng"), y = (v * p) / 100, con = v - y, a = Math.min(con, m);
    coX(q, `${v} · ${p}% = ${vn(y)}`, `còn ${vn(con)} triệu đồng`); assert.deepEqual(q.o.slice(1, 3), [vn(con) + " triệu đồng", vn(v - m) + " triệu đồng"]); return vn(con - a) + " triệu đồng"; } },
  { id: "kt2", has: "mỗi xưởng thiệt hại 2 tỉ đồng", right: (q) => {
    const [t] = so(q.q, "mỗi xưởng thiệt hại # tỉ đồng"), [b] = so(q.q, "nhận # tỉ đồng bồi thường"); coX(q, vn(t - b) + " tỉ đồng"); assert.ok(b > t / 2); return "Chuyển phần lớn thiệt hại sang cho bên khác gánh"; } },
  { id: "kt2", has: "chiếc ô tô trị giá 600 triệu đồng", right: (q) => {
    const [g] = so(q.q, "trị giá # triệu đồng"), [p] = so(q.q, "bằng #% giá trị xe"); coX(q, `${g} · ${vn(p)}% = ${vn((g * p) / 100)}`); assert.ok(/đến hết ngày 28\/2\/2027/.test(q.q) && /^Ngày 5\/3\/2027/.test(q.o[1]) && /^Tháng 9\/2026/.test(q.o[3]));
    return [gan((g * p) / 100, so(q.o[0], "đóng # triệu đồng")[0]), false, false, true]; } },
  { id: "kt2", has: "Quỹ hỗ trợ của xã tính hai cách giúp anh trong 5 năm", right: (q) => {
    const [n] = so(q.q, "trong # năm"), [t] = so(q.q, "trợ cấp # triệu đồng mỗi tháng"), [h] = so(q.q, "trả # triệu đồng tiền học nghề"), [v] = so(q.q, "cho vay # triệu đồng mở tiệm"), [l] = so(q.q, "kiếm được # triệu đồng mỗi tháng");
    coX(q, `${vn(t)} · 12 · ${n} = ${vn(t * 12 * n)}`); coX(q, `bỏ ra ${h + v} triệu đồng`); assert.ok(h < t * 12 * n && h + v > t * 12 * n && l > t && /trả hết nợ/.test(q.q)); return "Cách 2 tốn ít tiền hơn vì tiền cho vay rồi sẽ thu về"; } },
  { id: "kt2", has: "Xe ô tô của anh Phong", right: (q) => {
    const [pt] = so(q.q, "bồi thường #% chi phí sửa chữa"), [kt] = so(q.q, "mức khấu trừ # triệu đồng"), [cp] = so(q.q, "chi phí sửa chữa là # triệu đồng");
    coX(q, cp + " − " + kt + " = " + (cp - kt), cp - kt + " · " + pt + "% = " + vn(((cp - kt) * pt) / 100)); return ((cp - kt) * pt) / 100; } }
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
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
        if (typeof q.ans === "string") { assert.equal(fChu(docPS(q.ans)), q.ans, "phân số tối giản"); assert.equal(q.ans, want, "đáp án " + q.ans + ", tính được " + want); }
        else { assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân"); }
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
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
// câu trả lời bằng số, câu tự luận nào cũng phải được tính lại ở trên; hai kho không có hình (thêm hình thì thêm bộ đọc lại hình)
MON.forEach((m) => m.kho.filter((q) => q.type === "num" || q.type === "essay").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => assert.ok(m.kho.every((q) => !q.svg), m.ma + ": câu có hình cần bộ đọc lại hình"));
// bộ tính bắt được phép lai, đáp án cố ý viết sai
{
  assert.equal(fChu(tiLe(lai("AaBb", "AaBb"), (g) => troi(g, "a") && troi(g, "b"))), "9/16"); assert.equal(lai("AaBbDd", "AaBbDd").size, 27);
  assert.equal(fChu(tiLe(lai("AaBb", "Aabb"), (g) => troi(g, "a") && !troi(g, "b"))), "3/8"); assert.equal(fChu(tiLe(lai("AaBb", "aaBb"), (g) => troi(g, "a") && !troi(g, "b"))), "1/8");
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), sua = (q, k, v) => Object.assign({}, q, { [k]: v });
  const chay = (has, q) => CHECKS.find((c) => c.has === has).right(q);
  { const h = "nằm liền nhau, dùng chung một vùng điều hoà", q = tim(h); assert.equal(chay(h, sua(sua(q, "q", q.q.replace("phiên mã 4 lần", "phiên mã 5 lần")), "x", q.x.replace("4 · 10 · 3 = 120", "5 · 10 · 3 = 150"))), 150); }
  { const h = "Cây có kiểu gene nào cho hoa đỏ?"; assert.throws(() => chay(h, sua(tim(h), "o", ["AaBb", "AABB", "aaBB", "aabb"]))); }
  assert.throws(() => CHECKS.find((c) => c.has.startsWith("ông P")).essay(sua(tim("ông P có nhóm máu AB"), "q", tim("ông P có nhóm máu AB").q.replace("ông Q có nhóm máu B", "ông Q có nhóm máu AB"))), /chỉ ông Q/);
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 2025)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/\b(?:19|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, hoà, khoẻ, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 10, at + ": đơn vị ngắn"); // dài nhất “triệu đồng”
}));
// Sinh học: thuật ngữ như sách in năm 2026 (gene, allele, DNA, RNA, Mendel, nucleotide, codon, protein…)
SH.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/(?<![\p{L}])(?:gen|alen|ADN|ARN|mARN|tARN|rARN|axit amin|prôtêin|nuclêôtit|côđon|anticôđon|Menđen|Moocgan|Hacđi|Vanbec|ribôxôm|pôlipeptit|dị bội|ôperon)(?![\p{L}])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s);
}));
// GDKT&PL: chữ theo sách in năm 2026
KT.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/Lao động – Thương binh|Luật Bảo hiểm xã hội năm 2014|Phòng Đăng kí kinh doanh|cấp huyện|\bhuyện\b/.test(s), ten.get(q) + ": tên cơ quan, luật, đơn vị hành chính cũ: " + s);
  assert.ok(!/HDI[^.]*GDP\/người|thu nhập \(tính bằng GDP/.test(s), ten.get(q) + ": chỉ số thu nhập trong HDI tính bằng GNI/người: " + s);
}));
// GDKT&PL: câu tình huống từ một nửa: đề bài kể việc của một người (anh K, chị Lan, bạn Hà…), một gia đình, doanh nghiệp, địa phương,
// quốc gia, khối kinh tế, hiệp định có tên (Công ty may Q, tỉnh H, quốc gia K, Khối X, hiệp định Z…)
const TINH_HUONG = [/(?:^|[\s(])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ụ|[Ee]m) \p{Lu}/u,
  /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Qq]uốc gia|[Tt]ỉnh|[Xx]ã|[Nn]ước|[Hh]ộ|[Kk]hối|[Hh]iệp định)(?: \p{Ll}+)* \p{Lu}(?![\p{L}])/u, /^Gia đình (?:anh|chị|ông|bà) \p{Lu}/u];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa (" + soTH + "/" + KT.kho.length + ")");

/* ---------- lời dặn, mức độ, ma trận ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE, soBai = Object.fromEntries(m.BAI);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.ok(cells.every((v) => sum(v) >= 1), m.ma + ": chủ đề nào cũng có câu");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo tên bài, thứ tự bài của sách");
  // đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  CHU_DE.forEach((t) => assert.ok(m.ck1M[t], m.ma + ": chủ đề “" + t + "” phải đúng chữ chủ đề của kho cuối kì I"));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, số câu mỗi phần (tính từ ma trận), câu nhắc trường kiểm tra hẹp hơn hay rộng hơn; không có câu về đề chung của Sở
    const note = bank(id).note;
    assert.ok(note.startsWith(m.DAU) && note === bank(m.DE[0]).note, id + ": lời dặn mở đầu bằng phạm vi, hai đề cùng một lời dặn");
    assert.equal(sum(m.PHAN.map(([, tu, den]) => sum(CHU_DE.filter((t) => soBai[t] >= tu && soBai[t] <= den).map((t) => sum(M[t]))))), m.pool.n, m.ma + ": các phần của phạm vi phủ hết ma trận");
    assert.ok(note.includes(m.sau) && !/Sở GD&ĐT/.test(note), id + ": lời dặn nhắc trường kiểm tra hẹp hơn, rộng hơn, không nói đề chung của Sở");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book); tên chương của lời dặn Sinh học đúng mục lục
  const readme = path.join(BOOK, "lop-12", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b]) => assert.equal(t, ml[b], m.ma + ": tên Bài " + b + " theo mục lục"));
    m.PHAN.forEach(([p]) => { const c = /^Chương (\d+) (.+) \(Bài/.exec(p); if (c) assert.ok(md.includes("Chương " + c[1] + ". " + c[2].toUpperCase()), m.ma + ": tên chương " + c[1] + " theo mục lục"); });
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "num") >= (m === SH ? 4 : 2), m.ma + ": số câu trả lời bằng số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
  const oTL = m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv);
  assert.equal(new Set(oTL).size, oTL.length, m.ma + ": hai câu tự luận ở hai ô khác nhau");
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(m === SH ? /^Trình bày lời giải\./.test(q.q) : /Bạn hãy/.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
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
  assert.ok(le.length * 3 <= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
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
   Đề bài không gần trùng: cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-gk1.js): đề bài cùng các lựa chọn có từ 4 cặp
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
const TU_CHUNG = [...BAI_SH, ...BAI_KT].map((b) => b[0]).concat(["mỗi ý sau đúng hay sai", "theo lí thuyết", "viết kết quả dưới dạng phân số",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "trình bày lời giải", "nằm trên hai cặp NST khác nhau", "nhận định nào sau đây đúng",
  "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "nào sau đây",
  // tên sách; thuật ngữ, tên loại vốn, tên chính sách, loại bảo hiểm, nhóm chính sách an sinh xã hội như sách
  "Giáo dục kinh tế và pháp luật", "hàng hoá, dịch vụ cuối cùng", "hiệp định thương mại tự do", "vốn hỗ trợ phát triển chính thức",
  "vốn đầu tư trực tiếp nước ngoài", "ưu đãi người có công với cách mạng", "bảo hiểm trách nhiệm dân sự của chủ xe cơ giới",
  "chính sách bảo đảm các dịch vụ xã hội cơ bản", "chính sách trợ giúp xã hội"])
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận định nào sau đây đúng", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "trình bày lời giải", "theo lí thuyết"];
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
      if (q.type === "num" && p.type === "num" && String(q.ans) === String(p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    }));
  });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho khác cùng file");
  assert.deepEqual(trung, [], "câu trùng câu cùng chủ đề của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút câu ở mọi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có
   câu tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề” rút chung câu cùng chủ
   đề của kho này và kho cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn, lựa chọn
   đúng dạng “10%”, phân số; từ hai chữ số, hoặc số thập phân, hoặc phân số) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”,
   “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau
   (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa chọn, lời giải của câu kia thì in ra với DO_LO=1 để xem tay,
   danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:triệu đồng|nghìn đồng|tỉ USD|USD|tháng|cm|NST|%)";
const SO_DA = "(?:\\d+\\/\\d+|" + NUM + ")";
const soDV = new RegExp("^(" + SO_DA + ")(?: ?(" + DON_VI + "))?$", "u");
const giaTri = (s) => (/\//.test(s) ? fSo(docPS(s)) : val(s));
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + SO_DA + ")(?![\\d,/])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: giaTri(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([
  // Sinh học
  "vào tế bào", "tế bào nhận", "của tế bào", "các tế bào", "tế bào của", "tế bào chất", "ở tế bào", "nst của tế", "bộ nst của", "của gene đó",
  "của môi trường", "của sinh vật", "phân tử dna", "của đoạn dna", "mang gene chuyển", "một cặp nucleotide", "trình tự nucleotide", "có trình tự",
  "trình tự amino", "tự amino acid", "amino acid của", "acid của chuỗi", "thông tin di", "tin di truyền", "cấu trúc của", "gene ở một",
  "hầu như không", "vi khuẩn không", "đột biến gene", "biến gene ở", "tự thụ phấn", "hoa đỏ 1", "vị trí của", "trong tế bào",
  "sự biến đổi",
  // GDKT&PL: tên bài, thuật ngữ, cách nói của bài học
  "tăng trưởng kinh", "trưởng kinh tế", "có tăng trưởng", "tăng trưởng thì", "kinh tế phát", "tế phát triển", "phát triển kinh", "triển kinh tế",
  "cho phát triển", "phát triển bền", "triển bền vững", "hội nhập kinh", "nhập kinh tế", "kinh tế quốc", "tế quốc tế", "thu nhập ở",
  "tuổi thọ trung", "thọ trung bình", "tốc độ tăng", "tỉ lệ hộ", "của bảo hiểm", "trên thị trường", "thị trường nước", "trường nước ngoài", "của thị trường", "phải đáp ứng", "quy định của",
  "của hiệp định", "uy tín của", "hoá việt nam", "nước sở tại", "lao động và", "tạo việc làm", "cho người lao", "người lao động", "ổn định và",
  "ngân sách nhà", "sách nhà nước", "có thêm nguồn", "bảo hiểm xã", "hiểm xã hội", "bảo hiểm y", "hiểm y tế", "quỹ bảo hiểm", "mua bảo hiểm",
  "phí bảo hiểm", "đóng phí bảo", "bảo hiểm đầy", "hiểm đầy đủ", "được bồi thường", "để được bồi", "bồi thường khi", "được chi trả", "sự kiện bảo",
  "kiện bảo hiểm", "theo hợp đồng", "đúng hợp đồng", "là thước đo", "xã hội tiến", "hội tiến bộ", "lại một phần", "một phần của", "xã hội cho",
  "hội cho người", "cần hỗ trợ", "bất bình đẳng", "người có công", "có công với", "công với cách", "với cách mạng", "người yếu thế",
  "mọi người dân", "ổn định cuộc", "định cuộc sống", "giúp người dân", "khi ốm đau", "và cộng đồng", "người tiêu dùng", "rủi ro và"]);
const NOTES = MON.flatMap((m) => [...new Set(m.DE.map((id) => bank(id).note))].map((s, i) => { const o = { q: m.ki + "-note" + (i + 1), x: s, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; }));
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  const chuP = (p) => (p.type === "note" ? [p.x] : chu(p));
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: typeof q.ans === "string" ? giaTri(q.ans) : q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: giaTri(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + chuP(p).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chuP(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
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
// đã xem (RS12-3): câu tự luận xếp việc hỗ trợ khẩn cấp sau lũ vào trợ giúp xã hội, không nói tới trợ cấp hằng tháng cho người nghèo một mình nuôi con.
// đã xem (RS12-3, Sinh học): “gene quy định” là cách gọi chung, câu kia không nói gene nào chỉ có sản phẩm là RNA; kiểu gene so không phân biệt
// chữ hoa, chữ thường: AAbb × aaBB (P của câu kia) không phải Aabb × aaBb, aabb không phải Aabb.
const DA_XEM = ["sh2#11 → sh1#5: gene quy định", "sh2#17 → sh1#5: gene quy định", "sh2#25 → sh1#22: aabb × aabb", "sh1#22 → sh2#24: aabb", "sh2#25 → sh2#24: aabb", "kt1#25 → kt1#20: trợ giúp xã", "kt1#25 → kt1#20: giúp xã hội"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// đã xem (Phiên N12-gk1-sinhhoc-ktpl): “liên minh kinh tế”: “Liên minh kinh tế – tiền tệ” chỉ là lựa chọn sai của câu kia về cấp độ hội
// nhập (song phương, khu vực, toàn cầu), câu kia không nói mức đó gồm những gì; “BB”: chữ thường bb là kiểu gene của một cặp gene trong
// phép lai cà chua của câu này, không nói cừu đực có kiểu gene gì.
// (RS12-3) “thoả thuận thương mại ưu đãi” chỉ là lựa chọn sai của ck1-kt1#5, câu đó không nói mức này gồm những gì; “trợ giúp xã hội”: kt1#20 nói trợ cấp
// hằng tháng cho người nghèo một mình nuôi con, hai câu kia nói cứu trợ sau lũ và dịch vụ cơ bản.
const DA_XEM_CHU_DE = ["ck1-sh1#13 → sh2#24: aabb", "ck1-sh2#13 → sh2#24: aabb", "sh1#22 → ck1-sh2#10: bb", "ck1-kt1#5 → kt1#8: thoả thuận thương", "ck1-kt1#5 → kt1#8: thuận thương mại", "ck1-kt1#5 → kt1#8: thương mại ưu", "ck1-kt1#5 → kt1#8: mại ưu đãi", "ck1-kt1#10 → kt1#20: trợ giúp xã", "ck1-kt1#10 → kt1#20: giúp xã hội", "ck1-kt2#10 → kt1#20: trợ giúp xã", "ck1-kt2#10 → kt1#20: giúp xã hội", "kt1#20 → ck1-kt1#10: trợ giúp xã", "kt1#20 → ck1-kt1#10: giúp xã hội"];
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 410”, “là 27/64”, cụm của đáp án bằng chữ
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("nhận đọc trình tự hệ gene của một bệnh nhân"), khacK = tim("Để xét theo chuẩn nghèo đa chiều");
  assert.deepEqual(thuLo([tim("có đúng 1 hạt xanh"), gia(khac, "Xác suất là 27/64.")]), ["0,421875 "]);
  assert.deepEqual(thuLo([tim("có đúng 1 hạt xanh"), gia(khac, "Có 27 cây.")]), []);
  assert.deepEqual(thuLo([tim("các hộ gia đình chi tiêu: 250"), gia(khacK, "GDP = 410 tỉ USD.")]), ["410 tỉ USD"]);
  assert.deepEqual(thuLo([tim("các hộ gia đình chi tiêu: 250"), gia(khacK, "Có 410 + 5 hộ.")]), []);
  assert.ok(thuLo([khac, gia(tim("62 mạch polynucleotide"), "Đó là " + khac.o[0] + ".")]).length > 0);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên bài, cách nói chuẩn của đề) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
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
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.\n` +
  `  Câu chấm tự động mỗi chủ đề (mọi kho của môn): ${m.soCau.map(([t, k]) => t + " " + k).join("; ")}.`));
console.log("GDKT&PL 12 giữa kì I: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại.");
console.log("MATH OK");
