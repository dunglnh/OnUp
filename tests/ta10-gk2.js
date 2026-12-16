// Kiểm tra ngân hàng Tiếng Anh 10 giữa kì II của Phiên N10-gk2-ta (data/banks/10-ta.js, ta10-gk2-*), theo mẫu tests/ta12-gk2.js,
// tests/ta9-gk1.js, tests/ta8-gk1.js và các ý chung của nhóm “Lớp 10, giữa kì II: đã xong 15/12/2026” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho đầu của Tiếng Anh 10. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không
// ghi cứng); ma trận [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 6–8 (tên theo Contents), Cloze, Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: Book map tr. 6 chỉ dạy trọng âm (Unit 6: trọng âm từ ba âm tiết là tính từ, động từ; Unit 7: trọng âm từ hơn ba âm
//   tiết; Unit 8: trọng âm câu), mỗi phần (Đề 1, Đề 2, câu riêng) có câu của cả ba. Âm tiết, âm tiết mang trọng âm chính của từng từ ghi
//   ở AT, so với từ điển CMU chép ở CMU (cmusphinx/cmudict: số âm tiết, vị trí trọng âm chính, mọi cách đọc của CMU cùng một chỗ); câu
//   “a different stress pattern” (đúng một từ khác chỗ trọng âm), câu “stressed on the … syllable” (đúng một từ); lời giải ghi chỗ trọng
//   âm của từng từ (dấu ˈ trước âm tiết) và âm tiết của đáp án. Trọng âm câu: khung tr. 87 (nhấn từ nội dung: động từ chính, danh từ,
//   tính từ, trạng từ); loại từ của từng lựa chọn ghi ở LOAI_CAU, đúng một lựa chọn là từ chức năng (câu NOT) hay từ nội dung. Mỗi câu một
//   bộ từ riêng, không dùng từ của bài luyện trọng âm Units 6–8, Review 3 của sách (SACH_AM); đáp án không trùng đáp án câu Pronunciation
//   của kho nào khác (như tests/soat-nhap.js).
// - Unit 6 (tr. 68): bị động với động từ khuyết thiếu (modal + be + quá khứ phân từ, PP); câu tìm lỗi, câu đồng nghĩa, câu đúng/sai 4 ý;
//   dạng của từ (DANG_TU); Everyday English: đồng ý, không đồng ý (tr. 73).
// - Unit 7 (tr. 78): so sánh hơn, so sánh nhất của tính từ (TINH_TU: dạng hơn, dạng nhất; không more + -er, most + -est); câu đồng nghĩa
//   “No other … as many … as …” → “… the most …”; Everyday English: mời, nhận lời, từ chối (tr. 83); năm thành lập, năm Việt Nam gia nhập
//   các tổ chức trong mọi chữ của kho theo bảng TO_CHUC (đúng như sách tr. 76–77, 79, 84).
// - Unit 8 (tr. 88): mệnh đề quan hệ xác định, không xác định với who, that, which, whose (qhDung: who chỉ người, which chỉ vật, whose +
//   danh từ, không that sau dấu phẩy, không lặp đại từ nhân xưng); Everyday English: hướng dẫn theo thứ tự (tr. 93).
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM), ngữ pháp của Units 6–8, từ nối theo quan hệ ý (NOI); câu sắp xếp, câu tìm lỗi, câu điền.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết của Unit chỉ có câu từ vựng; đáp án một từ của các câu ngữ
// pháp cùng Unit khác nhau (Rút ra N9-gk1-ta, N12-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận, theo thứ tự chủ đề; mỗi chủ đề từ 10 câu chấm tự động), Cloze (mỗi
// phần một đoạn 4 câu mức 1-2-3-3), Reading (mỗi phần một đoạn 4 câu mức 1-2-2-3: mc, tf4, mc, mc; dài hơn mọi bài đọc của các kho lớp 9),
// dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp), đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn
// nhất ở không quá một phần ba số câu nhiều lựa chọn, dài hơn hẳn hay ngắn hơn hẳn mọi lựa chọn sai ở từ một phần sáu, không là lựa chọn
// duy nhất có chữ của nhãn chủ đề; note ghi Units 6–8, không câu nghe, nhắc trường chỉ kiểm tra Units 6–7, không nói đề chung của Sở (lớp 10
// không thuộc Thông tư 89/2026); ba mã gắn vào gk2-l10 và phạm vi Tiếng Anh của kì thi là Units 6–8; rút thử 400 lần và với lịch sử đã làm
// hết từng đề; dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên, đề “Ôn chủ đề”; đáp án Reading dò cả đoạn khác) và với lời dặn; bộ dò tự thử
// với câu cố ý viết sai. DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM. Đề bài không trùng, không gần trùng câu của 9-ta.js, 12-ta.js.
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 1); từ của đáp án câu từ
// vựng có trong trang của đúng Unit (cộng Glossary của Unit, GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và
// các trang lớp 10 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết
// Review 3; tên riêng ở TEN, chữ gọi tên phần của câu ở META; DO_HOC=1 in hết từ chưa học); mọi trường chữ (cả đoạn đọc; trừ lời dặn chuẩn
// ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi
// câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/ta10-gk2.js → in TA10 GK2 OK.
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
const S = { de1: "ta10-gk2-de1", de2: "ta10-gk2-de2", pool: "ta10-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "10-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 6–8/.test(b.note), b.id + ": note ghi phạm vi Units 6–8");
  assert.ok(/tests only Units 6–7/.test(b.note), b.id + ": note nhắc trường chỉ kiểm tra Units 6–7");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 10 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation/.test(b.note), b.id + ": lời dặn ngắn không ghi “Có lời giải từng câu” (UX24)");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta10-gk2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l10");
  assert.ok(gk2 && gk2.grades.includes(10), "có kì thi gk2-l10 của khối 10");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l10 gắn " + id));
  assert.ok(/Tiếng Anh: Units 6–8\./.test(gk2.scope), "phạm vi Tiếng Anh của gk2-l10: Units 6–8");
}
// kho đầu của Tiếng Anh 10: không có kho nào khác trong 10-ta.js làm trước (kho làm sau so với kho này)
const KHAC10 = BANKS.filter((b) => b.file === "10-ta.js" && !/^ta10-gk2-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 6: "Gender Equality", 7: "Viet Nam and International Organisations", 8: "New Ways to Learn" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Cloze", "Reading"]), "chủ đề: Pronunciation, Unit 6–8 theo Contents, Cloze, Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
[[d1.questions, "Đề 1"], [d2.questions, "Đề 2"], [rieng, "câu riêng"]].forEach(([d, at]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${at}: đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// kho đầu của khối: mỗi chủ đề của ma trận có ít nhất 10 câu chấm tự động ngay trong kho (đoạn “Chung của các phiên lớp 10”)
TOPICS.forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, `chủ đề ${t}: dưới 10 câu chấm tự động`));

/* ---------- đoạn điền (Cloze) và bài đọc (Reading) ---------- */
const LD_CLOZE = "Read the text. Choose the best option for each numbered blank.", LD_READ = "Read the text. Then answer the questions.";
const DOAN = ["Cloze", "Reading"];
assert.ok(kho.filter((q) => DOAN.includes(q.topic)).every((q) => q.p) && kho.filter((q) => !DOAN.includes(q.topic)).every((q) => !q.p), "chỉ câu Cloze, Reading có đoạn đọc");
const soTu = (s) => String(s).split(/\s+/).filter(Boolean).length;
const dai9 = Math.max(...BANKS.filter((b) => /^ta9-/.test(b.id) && b.passages).flatMap((b) => Object.values(b.passages).map((ps) => soTu(ps.text))));
[S.de1, S.de2, S.pool].forEach((id) => DOAN.forEach((t) => {
  const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
  assert.equal(ps.length, 1, `${id}: đúng một đoạn ${t}`);
  assert.deepEqual(qs.map((q) => q.lv), t === "Cloze" ? [1, 2, 3, 3] : [1, 2, 2, 3], `${id}: đoạn ${t} 4 câu mức ${t === "Cloze" ? "1-2-3-3" : "1-2-2-3"}`);
}));
const ID_KHAC = new Set(KHAC10.filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id), w = soTu(ps.text);
  assert.ok(!ID_KHAC.has(id), "mã đoạn trùng mã đoạn của kho khác cùng file: " + id);
  assert.equal(qs.length, 4, "đoạn " + id + " có 4 câu");
  if (qs[0].topic === "Cloze") {
    assert.equal(ps.title, LD_CLOZE, "lời dặn của đoạn điền " + id);
    assert.deepEqual(ps.text.match(/\(\d\) ___/g), ["(1) ___", "(2) ___", "(3) ___", "(4) ___"], `đoạn điền ${id}: chỗ trống (1)–(4) theo thứ tự`);
    qs.forEach((q, i) => { assert.equal(q.q, `Choose the best option for blank (${i + 1}).`, `đoạn điền ${id}: câu ${i + 1} hỏi chỗ trống (${i + 1})`); assert.equal(q.type, "mc"); });
    assert.ok(w >= 70 && w <= 150, `đoạn điền ${id}: ${w} từ (70–150)`);
  } else {
    assert.equal(ps.title, LD_READ, "lời dặn của bài đọc " + id);
    assert.ok(!/___/.test(ps.text), "bài đọc không có chỗ trống: " + id);
    assert.deepEqual(qs.map((q) => q.type), ["mc", "tf4", "mc", "mc"], `bài đọc ${id}: câu chi tiết, đúng/sai 4 ý, câu hiểu, câu suy luận`);
    assert.ok(w > dai9 && w <= 280, `bài đọc ${id}: ${w} từ, phải dài hơn mọi bài đọc của các kho lớp 9 (${dai9} từ) và không quá 280 từ`);
  }
});
// câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return PSG[q.p].text.split(/\n|(?<=[.!?])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 10”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, điền, sắp xếp (không có câu nghe, câu tự luận)");
assert.ok(kho.filter((q) => q.type === "fill").length >= 3, "có ít nhất 3 câu điền");
assert.ok(kho.filter((q) => q.type === "order").length >= 2, "có ít nhất 2 câu sắp xếp");
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/, GOP_CAU = /^Choose the sentence that best combines the two sentences: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 2, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q) || GOP_CAU.test(q.q)).length >= 3, "có câu chọn câu đồng nghĩa, câu nối hai câu (viết lại câu)");
assert.ok(kho.filter((q) => q.type === "order").length >= 3, "có ít nhất 3 câu sắp xếp");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta8-gk1.js, tests/soat-nhap.js)
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  if (/___/.test(q.q)) assert.equal(q.q.split("___").length, 2, "đúng một chỗ trống: " + ten.get(q));
});
const dai = mc.filter((q) => q.o[0].length >= Math.max(...q.o.slice(1).map((o) => o.length))).length;
const ngan = mc.filter((q) => q.o[0].length <= Math.min(...q.o.slice(1).map((o) => o.length))).length;
assert.ok(3 * dai <= mc.length, `đáp án là lựa chọn dài nhất ở ${dai}/${mc.length} câu nhiều lựa chọn`);
assert.ok(3 * ngan <= mc.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn`);
{
  const khacDai = mc.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const han = khacDai.filter((q) => hon(q, (a, x) => a > x) || hon(q, (a, x) => a < x)).length;
  assert.ok(6 * han >= khacDai.length, `đáp án dài hơn hẳn hay ngắn hơn hẳn mọi lựa chọn sai chỉ ở ${han}/${khacDai.length} câu`);
}
// nhãn “môn · chủ đề” hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6), như tests/soat-nhap.js
const tuNhan = (t) => t.toLowerCase().replace(/^unit \d+ · /, "").split(/[^a-z]+/).filter((w) => w.length > 3).map((w) => w.replace(/(ies|s)$/, (m) => (m === "ies" ? "y" : "")));
mc.forEach((q) => tuNhan(q.topic).forEach((w) => {
  const co = q.o.map((o) => new RegExp("\\b" + w).test(o.toLowerCase()));
  assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `${ten.get(q)}: chỉ đáp án có chữ “${w}” của nhãn chủ đề`);
}));
// câu điền không có đáp án là chữ của nhãn chủ đề (nhãn hiện trên câu)
kho.filter((q) => q.type === "fill").forEach((q) => tuNhan(q.topic).forEach((w) => assert.ok(!new RegExp("\\b" + w).test(q.ans[0].toLowerCase()), `${ten.get(q)}: đáp án câu điền có chữ “${w}” của nhãn chủ đề`)));
// câu sắp xếp: lời dặn, ít nhất 6 mảnh, mảnh đầu viết hoa, mảnh cuối có dấu chấm, các mảnh khác viết thường, lời giải ghi lại cả câu
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.equal(q.q, "Put the words in the correct order.", "lời dặn câu sắp xếp: " + ten.get(q));
  assert.ok(q.o.length >= 6, "câu sắp xếp có ít nhất 6 mảnh (Rút ra N8-gk1-ta): " + ten.get(q));
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^[a-z]/.test(o)), "chỉ mảnh đầu viết hoa: " + ten.get(q));
  assert.ok(/\.$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn (dạng của từ; dạng của tính từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|adjective) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo âm tiết và trọng âm ---------- */
// Âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm) của từng từ, theo cách đọc Anh – Anh (Cambridge, Oxford)
const AT = { determine: "de|ter|mine:2", decorate: "dec|o|rate:1", educate: "ed|u|cate:1", exercise: "ex|er|cise:1",
  talented: "tal|ent|ed:1", successful: "suc|cess|ful:2", organic: "or|gan|ic:2", artistic: "ar|tis|tic:2",
  competition: "com|pe|ti|tion:3", experience: "ex|pe|ri|ence:2", photography: "pho|tog|ra|phy:2", kindergarten: "kin|der|gar|ten:1",
  realise: "re|al|ise:1", consider: "con|sid|er:2", deliver: "de|liv|er:2", establish: "es|tab|lish:2",
  impressive: "im|pres|sive:2", generous: "gen|er|ous:1", elegant: "el|e|gant:1", popular: "pop|u|lar:1",
  necessary: "nec|es|sa|ry:1", geography: "ge|og|ra|phy:2", technology: "tech|nol|o|gy:2", biology: "bi|ol|o|gy:2",
  entertain: "en|ter|tain:3", imagine: "i|mag|ine:2", remember: "re|mem|ber:2", assemble: "as|sem|ble:2",
  confident: "con|fi|dent:1", amazing: "a|maz|ing:2", attractive: "at|trac|tive:2", terrific: "ter|rif|ic:2",
  community: "com|mu|ni|ty:2", conversation: "con|ver|sa|tion:3", celebration: "cel|e|bra|tion:3", personality: "per|son|al|i|ty:3" };
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet; realise tra theo cách viết Mỹ realize), mọi cách đọc
const CMU = { determine: "D AH0 T ER1 M AH0 N | D IH0 T ER1 M AH0 N", decorate: "D EH1 K ER0 EY2 T", educate: "EH1 JH AH0 K EY2 T | EH1 JH Y UW0 K EY2 T",
  exercise: "EH1 K S ER0 S AY2 Z", talented: "T AE1 L AH0 N T IH0 D", successful: "S AH0 K S EH1 S F AH0 L", organic: "AO0 R G AE1 N IH0 K",
  artistic: "AA0 R T IH1 S T IH0 K", competition: "K AA2 M P AH0 T IH1 SH AH0 N", experience: "IH0 K S P IH1 R IY0 AH0 N S",
  photography: "F AH0 T AA1 G R AH0 F IY0", kindergarten: "K IH1 N D ER0 G AA2 R T AH0 N", realise: "R IY1 AH0 L AY2 Z", consider: "K AH0 N S IH1 D ER0",
  deliver: "D IH0 L IH1 V ER0", establish: "IH0 S T AE1 B L IH0 SH", impressive: "IH2 M P R EH1 S IH0 V", generous: "JH EH1 N ER0 AH0 S",
  elegant: "EH1 L AH0 G AH0 N T", popular: "P AA1 P Y AH0 L ER0", necessary: "N EH1 S AH0 S EH2 R IY0", geography: "JH IY0 AA1 G R AH0 F IY0",
  technology: "T EH0 K N AA1 L AH0 JH IY0", biology: "B AY0 AA1 L AH0 JH IY0", entertain: "EH2 N T ER0 T EY1 N | EH2 N ER0 T EY1 N",
  imagine: "IH2 M AE1 JH AH0 N", remember: "R IH0 M EH1 M B ER0 | R IY0 M EH1 M B ER0", assemble: "AH0 S EH1 M B AH0 L",
  confident: "K AA1 N F AH0 D AH0 N T", amazing: "AH0 M EY1 Z IH0 NG", attractive: "AH0 T R AE1 K T IH0 V", terrific: "T ER0 IH1 F IH0 K",
  community: "K AH0 M Y UW1 N AH0 T IY0 | K AH0 M Y UW1 N IH0 T IY0", conversation: "K AA2 N V ER0 S EY1 SH AH0 N",
  celebration: "S EH2 L AH0 B R EY1 SH AH0 N", personality: "P ER2 S AH0 N AE1 L IH0 T IY0" };
// từ ba âm tiết của Unit 6 là tính từ hay động từ (Book map: Stress in three-syllable adjectives and verbs)
const LOAI = { determine: "verb", decorate: "verb", educate: "verb", exercise: "verb", realise: "verb", consider: "verb", deliver: "verb", establish: "verb",
  entertain: "verb", imagine: "verb", remember: "verb", assemble: "verb", talented: "adj", successful: "adj", organic: "adj", artistic: "adj",
  impressive: "adj", generous: "adj", elegant: "adj", popular: "adj", confident: "adj", amazing: "adj", attractive: "adj", terrific: "adj" };
// trọng âm câu (khung tr. 87): từ nội dung được nhấn, từ chức năng không được nhấn; loại từ ghi trong lời giải
const LOAI_CAU = { temple: ["nội dung", "a noun"], photos: ["nội dung", "a noun"], slowly: ["nội dung", "an adverb"], our: ["chức năng", "a possessive adjective"],
  my: ["chức năng", "a possessive adjective"], will: ["chức năng", "an auxiliary verb"], has: ["chức năng", "an auxiliary verb"], an: ["chức năng", "an article"],
  the: ["chức năng", "an article"], us: ["chức năng", "a pronoun"], from: ["chức năng", "a preposition"], in: ["chức năng", "a preposition"] };
// từ của bài luyện trọng âm Units 6–8 (tr. 67, 74, 77, 84, 87, 94) và Review 3 (tr. 96): không dùng lại
const SACH_AM = ("expensive fantastic medical opposite organise benefit develop encourage celebrate discover physical important difficult parachute continue " +
  "application communication economic explanation population independent possibility participation international responsibility environmental educational " +
  "participant financial disadvantaged opportunities organisations organisation surgeon cosmonauts proud equal remote active member company gained benefits " +
  "selling local products learning activities").split(" ");
const amTiet = (w) => { const [s, k] = AT[w].split(":"); return { parts: s.split("|"), k: +k }; };
const danh = (w) => { const { parts, k } = amTiet(w); return parts.slice(0, k - 1).join("") + "ˈ" + parts.slice(k - 1).join(""); };
const THU = ["first", "second", "third", "fourth", "fifth"];
Object.keys(AT).forEach((w) => {
  const { parts, k } = amTiet(w);
  assert.equal(parts.join(""), w, "âm tiết ghép lại thành từ: " + w);
  assert.ok(CMU[w], "chưa có phiên âm CMU của " + w);
  CMU[w].split(" | ").forEach((c) => {
    const v = c.split(" ").filter((x) => /\d$/.test(x));
    assert.equal(v.length, parts.length, `số âm tiết của “${w}” khác từ điển CMU (${c})`);
    assert.equal(v.findIndex((x) => /1$/.test(x)) + 1, k, `trọng âm chính của “${w}” khác từ điển CMU (${c})`);
  });
});
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
const tuPhatAm = new Map();
PRON.forEach((q) => q.o.forEach((o) => { assert.ok(!tuPhatAm.has(o.toLowerCase()), `từ “${o}” đã dùng ở ${tuPhatAm.get(o.toLowerCase())}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(o.toLowerCase(), ten.get(q)); }));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta10-gk2-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const CAU = /^Which word is (NOT )?usually stressed in this sentence\? “([^”]+)”$/;
const loaiCau = { ba: new Set(), dai: new Set(), cau: new Set() };
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện trọng âm của sách: ` + ten.get(q)));
  let dung;
  const c = CAU.exec(q.q);
  if (c) {
    const tuCau = c[2].toLowerCase().replace(/[^a-z' ]+/g, " ").split(/\s+/);
    q.o.forEach((o) => { assert.ok(LOAI_CAU[o], `chưa có loại từ của “${o}”: ` + ten.get(q)); assert.equal(tuCau.filter((w) => w === o.toLowerCase()).length, 1, `“${o}” có đúng một lần trong câu: ` + ten.get(q)); });
    dung = q.o.filter((o) => LOAI_CAU[o][0] === (c[1] ? "chức năng" : "nội dung"));
    q.o.forEach((o) => assert.ok(new RegExp("\\b" + o + "\\b", "i").test(q.x) && q.x.toLowerCase().includes(LOAI_CAU[o][1].replace(/^an? /, "")), `lời giải ghi “${o}” và loại từ (${LOAI_CAU[o][1]}): ` + ten.get(q)));
    loaiCau.cau.add(q.src);
  } else {
    q.o.forEach((o) => assert.ok(AT[o], "chưa có âm tiết của “" + o + "”: " + ten.get(q)));
    const tt = q.o.map((o) => amTiet(o).k), so = q.o.map((o) => amTiet(o).parts.length);
    const th = /^Which word (?:is stressed|has the primary stress) on the (first|second|third|fourth) syllable\?$/.exec(q.q);
    if (th) dung = q.o.filter((o, i) => tt[i] === THU.indexOf(th[1]) + 1);
    else if (q.q === "Choose the word with a different stress pattern.") dung = q.o.filter((o, i) => tt.filter((x) => x === tt[i]).length === 1);
    else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
    q.o.forEach((o) => assert.ok(q.x.includes(danh(o)), `lời giải ghi chỗ trọng âm của “${o}” (${danh(o)}): ` + ten.get(q)));
    assert.ok(q.x.includes(danh(q.o[0]) + " (" + THU[amTiet(q.o[0]).k - 1] + " syllable)"), "lời giải ghi đúng âm tiết mang trọng âm của đáp án: " + ten.get(q));
    if (so.every((x) => x === 3)) { q.o.forEach((o) => assert.ok(LOAI[o], `câu từ ba âm tiết của Unit 6 chỉ dùng tính từ, động từ: “${o}”, ` + ten.get(q))); loaiCau.ba.add(q.src); }
    else { assert.ok(so.every((x) => x > 3), "câu trọng âm từ dài của Unit 7: mọi lựa chọn hơn ba âm tiết: " + ten.get(q)); loaiCau.dai.add(q.src); }
    // lời giải chỉ nói đến từ của chính câu này
    Object.keys(AT).filter((w) => !q.o.includes(w) && new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.fail(`lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  }
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  n++;
});
Object.entries(loaiCau).forEach(([k, s]) => assert.deepEqual([...s].sort(), Object.values(S).sort(), `mỗi phần có câu Pronunciation loại ${k} (Book map Units 6–8)`));

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
// Unit 6 (Remember! tr. 68): modal + be + quá khứ phân từ; chủ ngữ là vật nhận hành động
const PP = { use: "used", send: "sent", offer: "offered", follow: "followed", give: "given", design: "designed", open: "opened", share: "shared", encourage: "encouraged" };
const PP_SET = new Set(Object.values(PP));
const MODAL = ["can", "could", "may", "might", "must", "should", "ought to"];
// mọi cụm modal (not) X Y trong câu: X Y phải là be + quá khứ phân từ (câu có chủ ngữ là vật nhận hành động)
const bdDung = (s) => { const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) { const md = MODAL.find((m) => w.slice(i, i + m.split(" ").length).join(" ") === m); if (!md) continue;
    let j = i + md.split(" ").length; if (w[j] === "not") j++; co = true; if (w[j] !== "be" || !PP_SET.has(w[j + 1])) return false; }
  return co; };
const DANG_TU = { prepare: ["preparation"], communicate: ["communication"] };
// từ loại của các dạng từ ở chỗ trống (2) của đoạn điền career-day: trước danh từ cần tính từ
const LOAI_TU = { equal: "tính từ", equally: "trạng từ", equality: "danh từ", equals: "động từ" };
// nghĩa của từ trong câu (Unit 8, tr. 88, 129): focus on = concentrate on
const NGHIA = { focus: "concentrate" };
const DONG_Y = ["You're right.", "I couldn't agree more.", "Absolutely.", "That's exactly right.", "Absolutely, you're right."], KHONG_DONG_Y = ["I'm afraid I disagree.", "That's not true."];
// Unit 7 (tr. 78): dạng so sánh hơn, so sánh nhất
const TINH_TU = { big: ["bigger", "the biggest"], active: ["more active", "the most active"], cheap: ["cheaper", "the cheapest"], crowded: ["more crowded", "the most crowded"],
  easy: ["easier", "the easiest"], large: ["larger", "the largest"], tall: ["taller", "the tallest"], hot: ["hotter", "the hottest"], high: ["higher", "the highest"], useful: ["more useful", "the most useful"],
  soon: ["sooner", "the soonest"] };
const HON = new Map(), NHAT = new Map();
Object.entries(TINH_TU).forEach(([a, [h, nh]]) => { HON.set(h, a); NHAT.set(nh, a); });
const ssDung = (s) => { const w = tuOf(s);
  for (let i = 0; i < w.length; i++) {
    if ((w[i] === "more" || w[i] === "most") && /(er|est)$/.test(w[i + 1] || "")) return false;
    // (more than, less than + số lượng: so sánh số lượng, không phải tính từ)
    if (w[i] === "than" && !["more", "less"].includes(w[i - 1]) && !HON.has(w[i - 1]) && !HON.has(w[i - 2] + " " + w[i - 1])) return false;
    if (w[i] === "the" && (w[i + 1] === "most" ? !NHAT.has(w.slice(i, i + 3).join(" ")) : /est$/.test(w[i + 1] || "") && !NHAT.has(w.slice(i, i + 2).join(" ")))) return false;
  }
  return true; };
const TU_CHOI = /^(Oh, I'd love to, but I can't\.|I'm sorry, but I can't\.|Sorry, maybe next time\.|That's very kind of you, but)/, NHAN_LOI = /^(Yes, I'd love to|Sure\. I'll be there|I would be delighted|Great idea)/;
// năm thành lập, năm Việt Nam gia nhập (hay bắt đầu làm việc ở Việt Nam) của các tổ chức, đúng như sách (tr. 76–77, 79, 84)
const TO_CHUC = { "United Nations": [1945, 1977], UN: [1945, 1977], UNICEF: [1946, 1975], UNDP: [1965], WTO: [1995, 2007], FAO: [1945, 1978] };
// Unit 8 (Remember! tr. 88): who chỉ người, which chỉ vật, that chỉ người hay vật ở mệnh đề xác định (không sau dấu phẩy), whose + danh từ
const NGUOI = new Set(["girl", "boy", "student", "teacher", "man", "woman", "guests", "brother", "sister", "lan", "hai", "minh", "people"]);
const DANH_SAU = new Set(["project", "bike", "videos", "mother", "company"]);
const qhDung = (s) => { const t = mot(s), w = tuOf(s);
  if (/, that\b/.test(t)) return false;
  for (let i = 0; i < w.length; i++) {
    if (!["who", "which", "whose"].includes(w[i])) continue;
    if (w[i] === "who" && !NGUOI.has(w[i - 1])) return false;
    if (w[i] === "which" && NGUOI.has(w[i - 1])) return false;
    if (w[i] === "whose" && !DANH_SAU.has(w[i + 1])) return false;
  }
  // không lặp đại từ: chủ ngữ (… who sits next to me she is …) hay tân ngữ (… which my brother uses it …)
  if (/\b(who|which|that|whose \w+) [a-z ,]*?\b(he|she|it|they) (is|are|was|were|has|have)\b/.test(t)) return false;
  if (/\b(which|that) (\w+ ){1,3}(it|him|her|them)\b/.test(t)) return false;
  return true; };
// đại từ quan hệ hợp chỗ trống: danh từ ngay sau chỗ trống → whose; trước là người → who, that; vật → which, that (that không sau dấu phẩy)
const qhCho = (q, cau) => { const [a, b] = cau.split("___"), truoc = tuOf(a).pop(), sau = tuOf(b)[0], phay = /,\s*$/.test(a);
  const hop = DANH_SAU.has(sau) ? ["whose"] : NGUOI.has(truoc) ? ["who", "that"] : ["which", "that"];
  const d = q.o.filter((o) => hop.includes(o) && !(o === "that" && phay));
  assert.equal(d.length, 1, "đúng một đại từ quan hệ hợp chỗ trống: " + ten.get(q)); return d[0]; };
const MUOT_SAU = /^(Then|Next|After that|Finally|Last)\b/;
// Cloze: cụm từ cố định ở chỗ trống (1); từ nối: quan hệ ý và từ loại theo sau
const CUM = { "career-day": ["will ___ place", "take"], "un-talk": ["have ___ an important role in", "played"], "code-course": ["so ___ up at", "sign"] };
const NOI = { besides: ["bổ sung", "câu"], otherwise: ["nếu không", "câu"], "as a result": ["kết quả", "câu"], "in contrast": ["tương phản", "câu"],
  though: ["tương phản", "mệnh đề"], although: ["tương phản", "mệnh đề"], whenever: ["thời gian: bất cứ khi nào", "mệnh đề"],
  whether: ["có hay không", "mệnh đề"], unless: ["điều kiện phủ định", "mệnh đề"], until: ["thời gian: đến khi", "mệnh đề"], because: ["nguyên nhân", "mệnh đề"],
  when: ["thời gian: khi", "mệnh đề"], so: ["kết quả", "mệnh đề"] };
const noi = (q, y, sau) => { q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có từ nối “${o}” trong NOI: ` + ten.get(q)));
  const d = q.o.filter((o) => NOI[o.toLowerCase()][0] === y && (!sau || NOI[o.toLowerCase()][1] === sau));
  assert.equal(d.length, 1, `đúng một từ nối chỉ quan hệ “${y}”` + (sau ? ` và đứng trước ${sau}` : "") + ": " + ten.get(q)); return d[0]; };
const CHECKS = [
  // Unit 6: bị động với động từ khuyết thiếu (can, should, must; câu đúng/sai 4 ý), dạng của từ, đồng ý / không đồng ý
  { ng: 6, has: "the new gym can ___ by both boys and girls", right: (q) => { const d = q.o.filter((o) => bdDung(q.q.replace("___", o))); assert.equal(d.length, 1, "đúng một lựa chọn là modal + be + quá khứ phân từ"); return d[0]; } },
  { ng: 6, has: "should offer the same salary to men and women", right: (q) => {
    const m = /^(The company) (should) (offer) (the same salary) (to men and women for the same work)\.$/.exec(GAN.exec(q.q)[1]);
    const want = `${m[4][0].toUpperCase()}${m[4].slice(1)} ${m[2]} be ${PP[m[3]]} ${m[5]}.`; assert.ok(bdDung(want)); return want; } },
  { ng: 6, has: "must follow by every company", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("must follow by", "must be followed by"); assert.ok(!bdDung(c) && bdDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "must follow by"; } },
  { ng: 6, has: DUNG, tf4: "Old clothes", right: (q) => q.o.map(bdDung) },
  { ng: 6, has: "", order: "More women", right: (q) => { const c = q.o.join(" "); assert.ok(bdDung(c) && / should be encouraged to /.test(c), "should + be + quá khứ phân từ"); return null; } },
  { has: "girls are not strong enough to be good pilots", right: (q) => {
    assert.ok(/My aunt has been a pilot/.test(q.q), "lời sau chỗ trống là ví dụ ngược lại: Mai không đồng ý");
    q.o.forEach((o) => assert.ok(DONG_Y.concat(KHONG_DONG_Y).includes(o), "mọi lựa chọn là lời đồng ý hay không đồng ý của sách: " + o));
    const d = q.o.filter((o) => KHONG_DONG_Y.includes(o)); assert.equal(d.length, 1, "đúng một lời không đồng ý"); return d[0]; } },
  // Unit 7: so sánh hơn, so sánh nhất (câu chọn, câu điền, câu đúng/sai 4 ý, câu đồng nghĩa, câu sắp xếp); mời, từ chối
  { ng: 7, has: "This year's trade fair was ___ (big) than", right: (q) => { assert.ok(ssDung(q.q.replace(/___ \(big\)/, TINH_TU.big[0])), "so sánh hơn của big"); return TINH_TU.big[0]; } },
  { ng: 7, has: "No other club in our school has as many members", right: (q) => {
    const m = /^No other (\w+) in (our school) has as many (\w+) as (the English club)\.$/.exec(GAN.exec(q.q)[1]);
    return `${m[4][0].toUpperCase()}${m[4].slice(1)} has the most ${m[3]} in ${m[2]}.`; } },
  { ng: 7, has: DUNG, tf4: "My new phone", right: (q) => q.o.map(ssDung) },
  { ng: 7, has: DUNG, tf4: "Minh is the most tallest", right: (q) => q.o.map(ssDung) },
  { ng: 7, has: "", order: "Learning English", right: (q) => { const c = q.o.join(" "); assert.ok(/ made it easier for my sister to /.test(c) && HON.get("easier") === "easy", "make it + so sánh hơn + for + to-infinitive"); return null; } },
  { has: "There's a food festival in the city park this Saturday", right: (q) => {
    assert.ok(/I'm going to my cousin's wedding that day/.test(q.q), "lời sau chỗ trống là lí do không đến được: từ chối");
    const d = q.o.filter((o) => TU_CHOI.test(o)); assert.equal(d.length, 1, "đúng một lời từ chối");
    q.o.filter((o) => o !== d[0]).forEach((o) => assert.ok(NHAN_LOI.test(o), "lựa chọn sai là lời nhận lời: " + o)); return d[0]; } },
  // Unit 8: mệnh đề quan hệ (chọn đại từ, nối câu, tìm lỗi, câu đúng/sai 4 ý, sắp xếp), dạng của từ, hướng dẫn theo thứ tự
  { ng: 8, has: "The student ___ project won first prize", right: (q) => qhCho(q, q.q) },
  { ng: 8, has: "My brother uses a learning app every evening", right: (q) => {
    const [s1, s2] = GOP_CAU.exec(q.q)[1].split(/(?<=\.) /), m1 = /^(My brother) (uses) a (learning app) (every evening)\.$/.exec(s1), m2 = /^The app (was made by a Vietnamese student)\.$/.exec(s2);
    const want = `The ${m1[3]} which ${m1[1].toLowerCase()} ${m1[2]} ${m1[4]} ${m2[1]}.`;
    assert.ok(qhDung(want)); q.o.filter((o) => o !== want).forEach((o) => assert.ok(!qhDung(o), "lựa chọn sai sai luật: " + o)); return want; } },
  { ng: 8, has: "Mr Hai, that teaches us physics", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace(", that teaches", ", who teaches"); assert.ok(!qhDung(c) && qhDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "that teaches"; } },
  { has: "closest in meaning to “focus”", right: (q) => { assert.ok(/to focus on the lesson/.test(q.q)); return NGHIA.focus; } },
  { ng: 8, has: "", order: "The laptop", right: (q) => { const c = q.o.join(" "); assert.ok(qhDung(c) && / that /.test(c) && !/,/.test(c), "mệnh đề xác định với that, không dấu phẩy"); return null; } },
  { has: "Good ___ (prepare)", right: (q) => DANG_TU.prepare[0] },
  { has: "a good way to build ___ (communicate)", right: (q) => DANG_TU.communicate[0] },
  { has: "How do I send it to Ms Lan on the school website?", right: (q) => {
    assert.ok(/___ Then /.test(q.q), "sau chỗ trống là bước Then: chỗ trống là bước đầu tiên");
    q.o.forEach((o) => assert.ok(/^(First|Finally|After that|Last),/.test(o), "mọi lựa chọn mở đầu bằng từ chỉ thứ tự: " + o));
    const d = q.o.filter((o) => /^First,/.test(o)); assert.equal(d.length, 1, "đúng một lựa chọn là bước đầu tiên"); return d[0]; } },
  { has: "How do I join the online maths class tonight?", right: (q) => {
    assert.ok(/First, [^“”]+\. Then [^“”]+\. ___”$/.test(q.q), "chỗ trống đứng sau bước First và bước Then: bước cuối");
    q.o.forEach((o) => assert.ok(/^(First|Then|Finally|Before that),/.test(o), "mọi lựa chọn mở đầu bằng từ chỉ thứ tự: " + o));
    const d = q.o.filter((o) => /^Finally,/.test(o)); assert.equal(d.length, 1, "đúng một lựa chọn là bước cuối"); return d[0]; } },
  // Cloze: chỗ trống (1) là cụm từ cố định; ngữ pháp; từ nối
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cauTrong(q).includes(cum), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { has: "", p: "career-day", k: 2, right: (q) => { assert.ok(/should have ___ opportunities/.test(cauTrong(q)), "trước danh từ opportunities: tính từ"); q.o.forEach((o) => assert.ok(LOAI_TU[o], "chưa có từ loại của " + o)); const d = q.o.filter((o) => LOAI_TU[o] === "tính từ"); assert.equal(d.length, 1, "đúng một tính từ"); return d[0]; } },
  { has: "", p: "career-day", k: 3, right: (q) => { const d = q.o.filter((o) => bdDung(cauTrong(q).replace("___", o))); assert.equal(d.length, 1, "đúng một lựa chọn là modal + be + quá khứ phân từ"); return d[0]; } },
  { has: "", p: "career-day", k: 4, right: (q) => { assert.ok(/receive a book/.test(cauTrong(q)), "giải thưởng là thêm một điều hay của buổi"); return noi(q, "bổ sung"); } },
  { has: "", p: "un-talk", k: 2, right: (q) => { assert.ok(/want to ___ the work of UNICEF among students/.test(cauTrong(q)), "làm cho nhiều người biết đến việc của UNICEF: promote (Unit 7, tr. 78)"); return "promote"; } },
  { has: "", p: "un-talk", k: 3, right: (q) => { assert.ok(/^___ she is very busy, my aunt has agreed/.test(cauTrong(q)), "bận nhưng vẫn nhận lời: tương phản"); return noi(q, "tương phản", "mệnh đề"); } },
  { has: "", p: "un-talk", k: 4, right: (q) => { assert.ok(/know ___ you can join us or not/.test(cauTrong(q)), "… or not: có hay không"); return noi(q, "có hay không"); } },
  { has: "", p: "code-course", k: 2, right: (q) => { assert.ok(/as ___ as possible/.test(cauTrong(q)), "as … as: dạng thường"); const d = q.o.filter((o) => TINH_TU[o]); assert.equal(d.length, 1, "đúng một lựa chọn ở dạng thường"); return d[0]; } },
  { has: "", p: "code-course", k: 3, right: (q) => { assert.ok(/laptop ___ the library will lend you one/.test(cauTrong(q)), "thư viện cho mượn là lí do không cần máy riêng"); return noi(q, "nguyên nhân", "mệnh đề"); } },
  { has: "", p: "code-course", k: 4, right: (q) => { assert.ok(/^___ you have your card, you can borrow/.test(cauTrong(q)), "có thẻ rồi thì mượn được: thời gian"); return noi(q, "thời gian: khi"); } }
];
const daTinh = new Set(), nguPhap = new Set();
CHECKS.forEach((c) => {
  let q;
  if (c.order) { const m = kho.filter((x) => x.type === "order" && x.o[0] === c.order); assert.equal(m.length, 1, "câu sắp xếp mở đầu “" + c.order + "”"); q = m[0]; }
  else if (c.tf4) { const m = kho.filter((x) => x.type === "tf4" && x.q === c.has && x.o[0].startsWith(c.tf4)); assert.equal(m.length, 1, "câu đúng/sai mở đầu “" + c.tf4 + "”"); q = m[0]; }
  else if (c.p) { const m = kho.filter((x) => x.p === c.p && x.q === `Choose the best option for blank (${c.k}).`); assert.equal(m.length, 1, `chỗ trống (${c.k}) của ${c.p}`); q = m[0]; }
  else q = cauCua(c.has);
  const want = c.right(q), at = ten.get(q) + " (" + (c.has || c.order || c.p + " " + c.k) + ")";
  assert.ok(!daTinh.has(q), "hai mục CHECKS cùng một câu: " + at);
  daTinh.add(q); n++;
  if (c.ng) { assert.equal(unitOf(q), c.ng, "câu ngữ pháp đúng chủ đề Unit " + c.ng + ": " + at); nguPhap.add(q); }
  if (want === null) return;
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
});
// năm của các tổ chức quốc tế trong mọi chữ của kho (đề bài, lựa chọn, lời giải, đoạn đọc): câu nào có tên tổ chức và năm thì năm đúng bảng
{
  const chu = kho.flatMap((q) => [q.q, q.x].concat(q.o || [], q.ans || [])).concat(Object.values(PSG).map((ps) => ps.text));
  let soNam = 0;
  chu.forEach((s) => s.split(/\n|(?<=[.!?])\s+/).forEach((c) => {
    const nam = (c.match(/\b(19|20)\d\d\b/g) || []).map(Number); if (!nam.length) return;
    const tc = Object.keys(TO_CHUC).filter((t) => new RegExp("\\b" + t + "\\b").test(c));
    tc.forEach((t) => nam.forEach((y) => { assert.ok(TO_CHUC[t].includes(y), `năm ${y} không đúng với ${t} theo sách: “${c}”`); soNam++; }));
  }));
  assert.ok(soNam >= 2, "có câu, đoạn đọc nhắc năm của tổ chức quốc tế (Unit 7)");
}
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 6: ["firefighters", "operation", "uneducated", "victims", "eyesight", "mental"],
  7: ["poverty", "invest", "vaccinated", "competitive", "peacekeeping", "essential"],
  8: ["blended", "distractions", "flow chart", "high-speed", "face-to-face", "strategy"] };
const GOC = { firefighters: "firefighter", victims: "victim", vaccinated: "vaccinate", distractions: "distraction" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết của Unit chỉ có câu từ vựng; đáp án một từ của các câu ngữ pháp cùng Unit khác nhau (mỗi điểm ngữ pháp một đáp án riêng)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  kho.filter((q) => q.topic === t && q.lv > 1).forEach((q) => assert.ok(!tuVung.includes(q), `câu từ vựng chỉ ở ô Biết: ${ten.get(q)}`));
  const dap = kho.filter((q) => q.topic === t && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => mot(q.type === "mc" ? q.o[0] : q.ans[0]));
  assert.equal(new Set(dap).size, dap.length, `${t}: đáp án của câu ngữ pháp trùng nhau: ${dap.join(", ")}`);
});
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const khac = KHAC10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(khac);
  kho.forEach((q) => { const k = goc(q.q + (q.o ? q.o.join("|") : "")), cung = deBai.filter((e) => e.k === k).map((e) => e.at); assert.deepEqual(cung, [ten.get(q)], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  DOAN.forEach((t) => assert.equal(new Set(d.questions.filter((q) => q.topic === t).map((q) => q.p)).size, 1, t + ": rút trọn một đoạn"));
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "400 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó (Rút ra N12)
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});

/* ---------- dò lộ đáp án giữa hai câu cùng hiện ----------
   Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô; đề “Ôn chủ đề” rút 10 câu của một chủ đề), trừ câu của hai đoạn đọc
   khác nhau (đáp án Cloze, Reading chỉ dò ở câu cùng đoạn; đề “Ôn chủ đề” Reading, Cloze dò thêm cả đoạn khác cùng chủ đề). Chữ cần dò
   của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP) thì cụm
   gồm đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các
   chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác và chỗ trọng âm của nó ở
   lời giải câu khác. Chữ của câu kia: đề bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu
   này); lựa chọn sai của câu trắc nghiệm không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống
   (Rút ra N12). Lời dặn chuẩn (TU_CHUNG) cũng là chữ cùng hiện. */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "however therefore otherwise unless until whether despite although besides").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noiTu = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their"]);
const chuCua = (q, coDoan) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], coDoan && q.p ? [PSG[q.p].text] : []);
// cungHien(a, b): hai câu có thể hiện cùng lúc; khacDoan: đáp án Cloze, Reading dò cả câu, đoạn đọc của đoạn khác (đề “Ôn chủ đề”)
const doLo = (qs, tenCau, cungHien = () => true, khacDoan = false) => {
  const ra = [];
  qs.forEach((q) => {
    if (q.type !== "mc" && q.type !== "fill") return;
    const A = q.type === "mc" ? q.o[0] : q.ans[0], raw = tu(A), w = raw.map(goc1), sai = q.type === "mc" ? q.o.slice(1).map(noiTu) : [];
    let can;
    if (raw.length === 1 && NGU_PHAP.has(raw[0]) && /___/.test(q.q + (q.p ? PSG[q.p].text : ""))) {
      const cau = q.p && /blank \(\d\)/.test(q.q) ? cauTrong(q) : q.q;
      const sauCho = tu(cau.split("___")[1] || ""), them = sauCho.slice(0, XAC_DINH.has(sauCho[0]) || ["you", "your"].includes(sauCho[0]) ? 2 : 1);
      can = [w.concat(them.map(goc1)).join(" ")];
    } else can = w.length >= 4 ? [...new Set(w.slice(0, -2).map((_, i) => w.slice(i, i + 3).join(" ")))].filter((c) => !sai.some((s) => s.includes(" " + c + " "))) : [w.join(" ")];
    // (trừ câu hội thoại có chỗ trống là cả lời đáp: lời đáp nhắc lại chữ của câu hỏi, như các lựa chọn sai)
    if (/___/.test(q.q) && !/“___/.test(q.q) && !DOAN.includes(q.topic) && q.topic !== "Pronunciation" && tenCau(q) && ten.has(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ")).map(goc1));
      raw.filter((x) => !NGU_PHAP.has(x)).map(goc1).filter((x) => de.has(x)).forEach((x) => ra.push(`${tenCau(q)} (chính đề bài): ${x}`));
    }
    qs.forEach((p2) => {
      if (p2 === q || !cungHien(q, p2)) return;
      // đáp án Cloze dò ở câu không có đoạn đọc và câu cùng đoạn; đáp án Reading chỉ dò ở câu cùng đoạn (đề “Ôn chủ đề”: cả đoạn khác)
      if (!khacDoan && ((q.p && p2.p && q.p !== p2.p) || (q.topic === "Reading" && p2.p !== q.p))) return;
      if (q.topic === "Pronunciation") {
        if (p2.topic === "Pronunciation") can.filter((c) => noiTu(chuCua(p2, false).join(" | ")).includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
        if (AT[A] && p2.x.includes(danh(A))) ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${danh(A)}`);
        return;
      }
      const T = chuCua(p2, p2.p !== q.p).map(noiTu).join("|");
      can.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
    // lời dặn chuẩn hiện cùng mọi câu
    const LD = noiTu(TU_CHUNG.join(" | "));
    if (q.topic !== "Pronunciation") can.filter((c) => LD.includes(" " + c + " ")).forEach((c) => ra.push(`lời dặn → ${tenCau(q)}: ${c}`));
  });
  return [...new Set(ra)];
};
// lời dặn chuẩn, câu hỏi chung: không tính khi so chuỗi với sách, kho khác, câu gần trùng (sách và các kho khác cũng dùng)
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text. Choose the best option for each numbered blank.", "Read the text again. Is each sentence true or false?",
  "Choose the best option for blank", "Which part of the sentence is wrong?", "Choose the sentence closest in meaning:", "Choose the sentence that best combines the two sentences:",
  "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the word in brackets.", "Write the correct form of the adjective in brackets.",
  "Choose the word with a different stress pattern.", "Which word is stressed on the first syllable?", "Which word is stressed on the second syllable?",
  "Which word has the primary stress on the second syllable?", "Which word has the primary stress on the third syllable?", "Which word is NOT usually stressed in this sentence?",
  "Which word is usually stressed in this sentence?", "Choose the answer closest in meaning to"];
const lo = doLo(kho, (q) => ten.get(q)).concat(TOPICS.flatMap((t) => doLo(kho.filter((q) => q.topic === t), (q) => ten.get(q), () => true, DOAN.includes(t))));
const loDung = [...new Set(lo)];
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng hiện (xem tay):\n" + loDung.join("\n"));
// đã xem tay: không lộ thật. Dòng của tests/soat-nhap.js (dò mọi chữ của đáp án, cả lựa chọn sai của câu kia): whose là lựa chọn sai (dùng
// sai, như cách viết của câu nối hai câu) của de1#16, không gợi đáp án whose của de2#15.
const DA_XEM = ["ta10-gk2-de1#16 → ta10-gk2-de2#15: whose"];
assert.deepEqual(loDung.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("the noise of the traffic is one of the ___"), e = cauCua("In a ___ course, students watch video lessons");
  const gia = Object.assign({}, e, { x: e.x + " Phones and games are distractions." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: distraction$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("The student ___ project won first prize"), gia2 = Object.assign({}, e, { x: e.x + " The girl whose project was the best got a prize." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: whos project$/.test(s)), "bộ dò phải bắt được đáp án một từ ngữ pháp cùng chữ sau nó (whose bỏ đuôi -e như mọi từ)");
  const f = PRON.find((q) => q.o[0] === "determine"), g = PRON.find((q) => q.o[0] === "realise");
  const gia3 = Object.assign({}, g, { x: g.x + " Compare deˈtermine." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được chỗ trọng âm của đáp án câu phát âm");
  const r = kho.find((q) => q.p === "hoa-mechanic" && q.lv === 1), r2 = kho.find((q) => q.p === "model-un" && q.lv === 2 && q.type === "mc");
  const gia4 = Object.assign({}, r2, { x: r2.x + " She watched him repair motorbikes." });
  assert.ok(doLo([r, gia4], (q) => q.topic, () => true, true).some((s) => /: she watch him$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 9, 12 (9-ta.js, 12-ta.js) và các kho Tiếng Anh 10 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const khac = BANKS.filter((b) => b.file === "9-ta.js" || b.file === "12-ta.js" || KHAC10.includes(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 9-ta.js, 12-ta.js, các kho Tiếng Anh 10 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 9, 12 hay kho Tiếng Anh 10 khác");
}

/* ---------- sách: tên Unit, từ của Unit, năm của tổ chức, từ đã học, không chép sách (chữ OCR, bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/ta8-gk1.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
// lời dặn chuẩn, câu hỏi chung (TU_CHUNG) thay bằng “|” trước khi so chuỗi (sách và các kho khác cũng dùng)
const TU_CHUNG_ = TU_CHUNG.map((c) => " " + c.toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim() + " ").sort((a, b) => b.length - a.length);
const khongDau = nhoChuoi((s) => {
  let t = " " + String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim() + " ";
  TU_CHUNG_.forEach((c) => { while (t.includes(c)) t = t.replace(c, " | "); });
  return t.trim();
});
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|")) ra.push(c.join(" ")); } return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].text] : []);
if (SACH.length) {
  const f10 = SACH.find((f) => /lop-10[\\/]tieng-anh-10[\\/]/.test(f));
  assert.ok(f10, "OnUp-Book có Tiếng Anh 10");
  const raw = fs.readFileSync(f10, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 6 tr. 66, Unit 7 tr. 76, Unit 8 tr. 86, Review 3 tr. 96, Unit 9 tr. 100); Glossary Units 1–5 tr. 124–127
  // (chữ OCR của Glossary lẫn cột); từ Glossary của Unit 6–8 (tr. 128–130) chép ở GLOSS, đọc ở ảnh page-129 đến page-131
  const BAT_DAU = { 6: 66, 7: 76, 8: 86, 9: 96 }, HET_REVIEW3 = 100;
  const GLOSSARY = [124, 125, 126, 127].map((t) => trang[t] || "").join(" ");
  const GLOSS = { 6: "cosmonaut domestic violence equal equality eyesight firefighter kindergarten mental officer operation parachute parachutist patient physical pilot shop assistant skilful Soviet surgeon uneducated victim",
    7: "aim commit competitive economic economy enter essential expert harm invest peacekeeping poverty promote quality regional relation respect technical trade vaccinate welcome",
    8: "blended learning communicate control digital distraction exchange face-to-face flow chart focus high-speed immediately online learning original real-world schedule strategy teamwork voice recorder" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f10), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    // chữ OCR của trang đầu Unit 8 mất tên Unit (chữ trong hình): so với dòng của Contents (trang in 2)
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(`UNIT${u}:${t}`.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
    GLOSS[u].split(" ").filter((w) => w.length > 3 && !/^(learning|violence|assistant|chart|recorder)$/.test(w)).forEach((w) => assert.ok(new RegExp(w.replace(/(e|y)$/, "").replace(/-/g, "\\W?"), "i").test(trangDen(BAT_DAU[u], BAT_DAU[+u + 1]) + trang[128] + trang[129] + trang[130]), `từ Glossary “${w}” có trong trang của Unit ${u} hay Glossary`));
  });
  assert.ok(mucLuc.includes("| 96 | page-097 | Review 3 |"), "mục lục ghi Review 3, trang in 96");
  // năm của các tổ chức: đúng như chữ của sách
  const u7 = trangDen(76, 86).replace(/\s+/g, " ");
  [["created in 1945", "UN"], ["joined the organisation in 1977", "UN"], ["formed in 1946", "UNICEF"], ["office in 1975", "UNICEF"], ["formed in 1965", "UNDP"],
    ["formed in 1995", "WTO"], ["member in 2007", "WTO"], ["formed in 1945", "FAO"], ["Viet Nam in 1978", "FAO"]].forEach(([c, t]) => {
    assert.ok(u7.includes(c), `sách (Unit 7) ghi “${c}” (${t})`); assert.ok(TO_CHUC[t].includes(+/\d{4}/.exec(c)[0]), `bảng TO_CHUC ghi năm “${c}” của ${t}`); });
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS
  // của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 3. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "linh ngoc mai lan hoa nam minh phong hai tet".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb adverbs comparative superlative subject pronoun relative defining non-defining passive modal participle syllable syllables stressed stress article auxiliary preposition infinitive tion graphy logy".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456789][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY + " " + [6, 7, 8].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW3, 8) }; [6, 7, 8].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", spoke: "speak", wrote: "write", got: "get", grew: "grow", taught: "teach",
    said: "say", won: "win", thought: "think", felt: "feel", read: "read", given: "give", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose",
    told: "tell", lent: "lend", met: "meet", left: "leave", taken: "take", done: "do", kept: "keep", paid: "pay", brought: "bring", ran: "run" };
  const bien = (w) => { const r = [w];
    if (/n't$/.test(w)) r.push(w === "can't" ? "can" : w === "won't" ? "will" : w.replace(/n't$/, ""), "not");
    if (/'(s|m|re|d|ll|ve)$/.test(w)) r.push(w.replace(/'(s|m|re|d|ll|ve)$/, ""));
    [["ies", "y"], ["ied", "y"], ["ier", "y"], ["iest", "y"], ["est", ""], ["est", "e"], ["es", ""], ["s", ""], ["ed", ""], ["d", ""], ["ing", ""], ["ing", "e"], ["ly", ""], ["er", ""], ["r", ""]].forEach(([d, t]) => { if (w.endsWith(d) && w.length - d.length >= 2) { const g = w.slice(0, -d.length) + t; r.push(g); if (/(.)\1$/.test(g)) r.push(g.slice(0, -1)); } });
    r.slice().forEach((g) => { ["s", "es", "d", "ed", "ing"].forEach((d) => r.push(g + d)); if (/e$/.test(g)) r.push(g.slice(0, -1) + "ing"); if (/[^aeiou]y$/.test(g)) r.push(g.slice(0, -1) + "ies"); });
    if (BQT[w]) r.push(BQT[w]);
    return r; };
  const chuaHoc = [];
  kho.forEach((q) => {
    const u = unitOf(q), hoc = HOC[u];
    // chỉ cách viết đầu của đáp án câu điền (cách viết khác như skillful chỉ để chấm), dấu trọng âm ˈ bỏ trước khi tách từ
    [...tuSach(boChung([q.q, q.x].concat(q.o || [], q.ans ? [q.ans[0]] : [], q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].text] : []).join(" | ")).replace(/ˈ/g, "").replace(/\/[^/\s]+\//g, " "))]
      .filter((w) => w.length > 1 && !/^\d/.test(w) && !bien(w).some((b) => hoc.has(b))).forEach((w) => chuaHoc.push(`${ten.get(q)} (Unit ${u || q.topic}): ${w}`));
  });
  if (process.env.DO_HOC) console.log("Từ chưa học:\n" + chuaHoc.join("\n"));
  assert.deepEqual(chuaHoc, [], "từ chưa học đến Unit của câu (DO_HOC=1 in hết)");
  // không chép sách: chuỗi 8 từ liền nhau của mọi trường chữ không có trong chữ OCR của mọi cuốn
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, năm của các tổ chức, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta10-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA10 GK2 OK");
