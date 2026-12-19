// Kiểm tra ngân hàng Tiếng Anh 11 giữa kì II của Phiên N11-gk2-ta (data/banks/11-ta.js, ta11-gk2-*), theo mẫu tests/ta10-gk2.js,
// tests/ta12-gk2.js và các ý chung của nhóm “Trước 20/1/2027: lớp 11, giữa kì II” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho đầu của Tiếng Anh 11. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không
// ghi cứng); ma trận [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 6–8 (tên theo Contents), Cloze, Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: Book map tr. 6 chỉ dạy ngữ điệu ở Units 6–8 (câu kể, câu mệnh lệnh, liệt kê; câu hỏi Wh-, Yes/No; lời mời, đề nghị),
//   không hỏi được bằng chữ (Rút ra N20), nên câu Pronunciation hỏi âm và trọng âm từ của từ vựng Units 6–8, Review 3 và đuôi -ed, -s; mỗi
//   phần (Đề 1, Đề 2, câu riêng) có đủ bốn loại: âm (/ʒ/, /əʊ/, /eɪ/; phiên âm Anh – Anh ở IPA, so với từ điển CMU: đúng một lựa chọn có âm
//   đó), chỗ trọng âm (“stressed on the … syllable”), từ khác trọng âm (“a different stress pattern”; âm tiết, âm tiết mang trọng âm chính ở
//   AT, so với CMU: số âm tiết, vị trí trọng âm chính, mọi cách đọc cùng một chỗ; bốn từ cùng số âm tiết, Rút ra N9-gk2-ta), đuôi -ed, -s
//   (tính theo âm cuối của từ gốc trong CMU, khớp với cách đọc của dạng có đuôi trong CMU). Mỗi câu một bộ từ riêng; đáp án không trùng
//   đáp án câu Pronunciation của kho nào khác. Sách không có bài luyện âm, trọng âm từ ở Units 6–8, Review 3 (chỉ câu luyện ngữ điệu).
// - Unit 6 (Remember! tr. 68): to-infinitive clause chỉ mục đích và sau the first/second/last/next/only/so sánh nhất + danh từ (toDung:
//   to + nguyên thể; sau cụm danh từ đó là to; to be + quá khứ phân từ không có tân ngữ theo sau); Everyday English: hỏi và chỉ đường
//   (tr. 73: CHI_DUONG). Tên di sản thế giới ở Việt Nam và năm được công nhận đúng như sách (DI_SAN: tr. 68, 97).
// - Unit 7 (Remember! tr. 78): perfect gerund sau remember, regret, admit, deny, mention, forget và perfect participle clause (perfDung:
//   having + quá khứ phân từ, having been + quá khứ phân từ không có tân ngữ, không “Had + quá khứ phân từ,” đứng đầu câu); Everyday
//   English: hẹn gặp (tr. 83: từ chối và hẹn giờ khác).
// - Unit 8 (Remember! tr. 88): câu chẻ It is/was … that/who … (cleftCua dựng mọi câu chẻ đúng từ câu thường và phần được nhấn: that,
//   who chỉ với người, không lặp chủ ngữ); Everyday English: chúc và đáp lời chúc (tr. 93: CHUC_THI); hướng dẫn theo thứ tự (tr. 91).
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM); chỗ trống khác hỏi điểm ngữ pháp không phải của Units 6–8 (câu Unit cùng đề đã hỏi
//   to-infinitive clause, perfect gerund/participle, câu chẻ, lời giải câu này sẽ nêu luật giải câu kia; Phiên RS11): từ vựng (LAM_TU),
//   câu điều kiện loại 2, so sánh kép, hiện tại hoàn thành với for, a few, tính từ -ing, động từ nối + tính từ (LOAI_TU, SO_SANH,
//   LUONG_TU, QUA_KHU, QKPT), mỗi điểm một chỗ trống trong cả chủ đề Cloze của hai kho; từ nối theo quan hệ ý và loại cụm (NOI).
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết của Unit chỉ có câu từ vựng; đáp án một từ của các câu ngữ
// pháp cùng Unit khác nhau (Rút ra N9-gk1-ta, N12-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận, theo thứ tự chủ đề; mỗi chủ đề từ 10 câu chấm tự động; Cloze mỗi
// phần một đoạn 4 câu mức 1-2-3-3, Reading mỗi phần một đoạn 4 câu mức 1-2-2-3: mc, tf4, mc, mc; dài hơn mọi bài đọc của các kho lớp 9,
// không quá 280 từ), dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp), đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa
// chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, dài hơn hẳn hay ngắn hơn hẳn mọi lựa chọn sai ở từ một phần
// sáu, không là lựa chọn duy nhất có chữ của nhãn chủ đề; note (X86: một đến ba câu) ghi Units 6–8, không câu nghe, câu phát âm không hỏi
// ngữ điệu, trường kiểm tra khác thì xem đề cương, không nói đề chung của Sở (lớp 11 không thuộc Thông tư 89/2026); ba mã gắn vào gk2-l11
// và phạm vi Tiếng Anh của kì thi là Units 6–8; rút thử 400 lần và với lịch sử đã làm hết từng đề; dò lộ đáp án giữa mọi cặp câu (đề ngẫu
// nhiên, đề “Ôn chủ đề”; đáp án Reading dò cả đoạn khác của đề “Ôn chủ đề”), bộ dò tự thử với câu cố ý viết sai. DO_LO=1 in ra để xem
// tay, danh sách đã xem ở DA_XEM. Đề bài không trùng, không gần trùng câu của 10-ta.js, 12-ta.js và các kho Tiếng Anh 11 khác.
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 2) và Contents; từ của
// đáp án câu từ vựng có trong trang của đúng Unit (cộng Glossary của Unit, GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách
// Tiếng Anh 4–10 và các trang lớp 11 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS của Unit 6 đến Unit N; câu Pronunciation, Cloze,
// Reading đến hết Review 3; tên riêng ở TEN, chữ gọi tên phần của câu ở META; DO_HOC=1 in hết từ chưa học); tên di sản, năm như chữ của
// sách; mọi trường chữ (cả đoạn đọc; lời dặn chuẩn ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp
// nguyên âm; DO_SACH=1 in chuỗi 6 từ). So với câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/ta11-gk2.js → in TA11 GK2 OK.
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
const S = { de1: "ta11-gk2-de1", de2: "ta11-gk2-de2", pool: "ta11-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 11); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "11-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 6–8/.test(b.note), b.id + ": note ghi phạm vi Units 6–8");
  assert.ok(/sounds and word stress, not intonation/.test(b.note), b.id + ": note ghi câu phát âm hỏi âm, trọng âm từ, không hỏi ngữ điệu");
  assert.ok(/If your school tests different units, check your school's revision guide\./.test(b.note), b.id + ": note nhắc trường kiểm tra khác thì xem đề cương");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 11 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation|questions?: \d+|easy|medium|hard/.test(b.note), b.id + ": lời dặn không ghi lời giải, số câu từng mức (X86)");
  assert.ok(b.note.split(/(?<=[.!?])\s+/).length <= 3, b.id + ": lời dặn một đến ba câu (X86)");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta11-gk2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l11");
  assert.ok(gk2 && gk2.grades.includes(11), "có kì thi gk2-l11 của khối 11");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l11 gắn " + id));
  assert.ok(/Tiếng Anh: Units 6–8\./.test(gk2.scope), "phạm vi Tiếng Anh của gk2-l11: Units 6–8");
}
// kho đầu của Tiếng Anh 11: không có kho nào khác trong 11-ta.js làm trước (kho làm sau so với kho này)
const KHAC11 = BANKS.filter((b) => b.file === "11-ta.js" && !/^ta11-gk2-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 6: "Preserving Our Heritage", 7: "Education Options for School-leavers", 8: "Becoming Independent" };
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
// kho đầu của khối: mỗi chủ đề của ma trận có ít nhất 10 câu chấm tự động ngay trong kho (đoạn “Chung của các phiên lớp 11”)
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
const ID_KHAC = new Set(KHAC11.filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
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
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 11”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, điền, sắp xếp (không có câu nghe, câu tự luận)");
assert.ok(kho.filter((q) => q.type === "fill").length >= 3, "có ít nhất 3 câu điền");
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 2, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q)).length >= 3, "có câu chọn câu đồng nghĩa (viết lại câu)");
assert.ok(kho.filter((q) => q.type === "order").length >= 3, "có ít nhất 3 câu sắp xếp");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta10-gk2.js, tests/soat-nhap.js)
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
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^([a-z]|Hoi An )/.test(o)), "chỉ mảnh đầu viết hoa (trừ tên riêng): " + ten.get(q));
  assert.ok(/\.$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn (dạng của từ; dạng của động từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|verb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo âm, trọng âm, đuôi -ed, -s ---------- */
// Âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm) của từng từ, theo cách đọc Anh – Anh (Cambridge, Oxford)
const AT = { character: "char|ac|ter:1", appointment: "ap|point|ment:2", important: "im|por|tant:2", computer: "com|pu|ter:2",
  introduction: "in|tro|duc|tion:3", imperial: "im|pe|ri|al:2", vocational: "vo|ca|tion|al:2", historical: "his|tor|i|cal:2",
  decision: "de|ci|sion:2", confidence: "con|fi|dence:1", customer: "cus|tom|er:1", festival: "fes|ti|val:1",
  volunteer: "vol|un|teer:3", department: "de|part|ment:2", musician: "mu|si|cian:2", position: "po|si|tion:2",
  bachelor: "bach|e|lor:1", achievement: "a|chieve|ment:2", assistant: "as|sist|ant:2", condition: "con|di|tion:2",
  situation: "sit|u|a|tion:3", ability: "a|bil|i|ty:2", photographer: "pho|tog|ra|pher:2", experiment: "ex|per|i|ment:2" };
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet), mọi cách đọc ngăn bằng “ | ”
const CMU = { character: "K EH1 R IH0 K T ER0", appointment: "AH0 P OY1 N T M AH0 N T", important: "IH2 M P AO1 R T AH0 N T", computer: "K AH0 M P Y UW1 T ER0",
  introduction: "IH2 N T R AH0 D AH1 K SH AH0 N | IH2 N T R OW0 D AH1 K SH AH0 N", imperial: "IH2 M P IH1 R IY0 AH0 L", vocational: "V OW0 K EY1 SH AH0 N AH0 L",
  historical: "HH IH0 S T AO1 R IH0 K AH0 L", decision: "D IH0 S IH1 ZH AH0 N", confidence: "K AA1 N F AH0 D AH0 N S", customer: "K AH1 S T AH0 M ER0",
  festival: "F EH1 S T AH0 V AH0 L | F EH1 S T IH0 V AH0 L", volunteer: "V AA2 L AH0 N T IH1 R",
  department: "D IH0 P AA1 R T M AH0 N T", musician: "M Y UW0 Z IH1 SH AH0 N",
  position: "P AH0 Z IH1 SH AH0 N", bachelor: "B AE1 CH AH0 L ER0", achievement: "AH0 CH IY1 V M AH0 N T", assistant: "AH0 S IH1 S T AH0 N T",
  condition: "K AH0 N D IH1 SH AH0 N", situation: "S IH2 CH UW0 EY1 SH AH0 N", ability: "AH0 B IH1 L AH0 T IY2", photographer: "F AH0 T AA1 G R AH0 F ER0",
  experiment: "IH0 K S P EH1 R AH0 M AH0 N T",
  // câu hỏi âm
  measure: "M EH1 ZH ER0", heritage: "HH EH1 R AH0 T AH0 JH | HH EH1 R IH0 T IH0 JH", mechanic: "M AH0 K AE1 N IH0 K | M IH0 K AE1 N IH0 K",
  professional: "P R AH0 F EH1 SH AH0 N AH0 L", folk: "F OW1 K", harsh: "HH AA1 R SH", valley: "V AE1 L IY0", landscape: "L AE1 N D S K EY2 P | L AE1 N S K EY2 P",
  state: "S T EY1 T", pagoda: "P AH0 G OW1 D AH0", trending: "T R EH1 N D IH0 NG", palace: "P AE1 L AH0 S",
  // câu đuôi -ed, -s: từ gốc và dạng có đuôi
  promote: "P R AH0 M OW1 T", promoted: "P R AH0 M OW1 T IH0 D", explain: "IH0 K S P L EY1 N", explained: "IH0 K S P L EY1 N D",
  remove: "R IY0 M UW1 V", removed: "R IY0 M UW1 V D", achieve: "AH0 CH IY1 V", achieved: "AH0 CH IY1 V D",
  develop: "D IH0 V EH1 L AH0 P", developed: "D IH0 V EH1 L AH0 P T", decide: "D IH2 S AY1 D", decided: "D IH2 S AY1 D IH0 D",
  manage: "M AE1 N AH0 JH | M AE1 N IH0 JH", managed: "M AE1 N AH0 JH D | M AE1 N IH0 JH D", explore: "IH0 K S P L AO1 R", explored: "IH0 K S P L AO1 R D",
  prize: "P R AY1 Z", prizes: "P R AY1 Z AH0 Z | P R AY1 Z IH0 Z", degree: "D IH0 G R IY1", degrees: "D IH0 G R IY1 Z",
  skill: "S K IH1 L", skills: "S K IH1 L Z", habit: "HH AE1 B AH0 T", habits: "HH AE1 B AH0 T S" };
// phiên âm Anh – Anh ghi trong lời giải câu hỏi âm; âm hỏi (IPA) ứng với âm vị của CMU
const IPA = { measure: "/ˈmeʒə/", heritage: "/ˈherɪtɪdʒ/", mechanic: "/məˈkænɪk/", professional: "/prəˈfeʃənl/", folk: "/fəʊk/", harsh: "/hɑːʃ/",
  valley: "/ˈvæli/", landscape: "/ˈlændskeɪp/", state: "/steɪt/", pagoda: "/pəˈɡəʊdə/", trending: "/ˈtrendɪŋ/", palace: "/ˈpæləs/" };
const AM = { "ʒ": "ZH", "əʊ": "OW", "eɪ": "EY" };
const coAm = (ipa, a) => (a === "ʒ" ? /(^|[^d])ʒ/.test(ipa) : ipa.includes(a));
// từ có đuôi -ed, -s và từ gốc
const GOC_DUOI = { promoted: "promote", explained: "explain", removed: "remove", achieved: "achieve", developed: "develop", decided: "decide",
  managed: "manage", explored: "explore", prizes: "prize", degrees: "degree", skills: "skill", habits: "habit" };
const VO_THANH = ["P", "T", "K", "F", "TH", "S", "SH", "CH"];
const duoiCua = (w, duoi) => {
  const cuoi = CMU[GOC_DUOI[w]].split(" | ").map((c) => c.split(" ").pop().replace(/\d/, ""));
  assert.equal(new Set(cuoi).size, 1, "âm cuối của từ gốc khác nhau giữa các cách đọc: " + w);
  const a = cuoi[0];
  const theoLuat = duoi === "ed" ? (["T", "D"].includes(a) ? "ɪd" : VO_THANH.includes(a) ? "t" : "d")
    : (["S", "Z", "SH", "ZH", "CH", "JH"].includes(a) ? "ɪz" : VO_THANH.includes(a) ? "s" : "z");
  // cách đọc của dạng có đuôi trong CMU cũng như vậy
  CMU[w].split(" | ").forEach((c) => {
    const v = c.split(" "), x = v[v.length - 1], y = v[v.length - 2];
    const doc = duoi === "ed" ? (x === "D" && /^(IH|AH)0$/.test(y) ? "ɪd" : x === "T" ? "t" : "d") : (x === "Z" && /^(IH|AH)0$/.test(y) ? "ɪz" : x === "S" ? "s" : "z");
    assert.equal(doc, theoLuat, `đuôi -${duoi} của “${w}” theo luật (${theoLuat}) khác từ điển CMU (${c})`);
  });
  return theoLuat;
};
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
    assert.equal(v.filter((x) => /1$/.test(x)).length, 1, `“${w}” có hơn một trọng âm chính trong từ điển CMU (${c})`);
  });
});
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
const tuPhatAm = new Map();
PRON.forEach((q) => q.o.forEach((o) => { assert.ok(!tuPhatAm.has(o.toLowerCase()), `từ “${o}” đã dùng ở ${tuPhatAm.get(o.toLowerCase())}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(o.toLowerCase(), ten.get(q)); }));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta11-gk2-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const AM_HOI = /^Which word has the sound \/(.+)\/\?$/, DUOI_HOI = /^Which word has the ending -(ed|s) pronounced \/(ɪd|t|d|ɪz|s|z)\/\?$/;
const loaiCau = { am: new Set(), cho: new Set(), khac: new Set(), duoi: new Set() };
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => assert.ok(new RegExp("\\b" + o + "\\b", "i").test(q.x.replace(/ˈ/g, "")), `lời giải nhắc “${o}”: ` + ten.get(q)));
  let dung;
  const am = AM_HOI.exec(q.q), duoi = DUOI_HOI.exec(q.q);
  if (am) {
    const ph = AM[am[1]];
    assert.ok(ph, "chưa có âm vị CMU của /" + am[1] + "/: " + ten.get(q));
    q.o.forEach((o) => {
      assert.ok(CMU[o] && IPA[o], `chưa có phiên âm CMU, IPA của “${o}”: ` + ten.get(q));
      const coCmu = CMU[o].split(" | ").map((c) => c.split(" ").map((x) => x.replace(/\d/, "")).includes(ph));
      assert.equal(new Set(coCmu).size, 1, `các cách đọc CMU của “${o}” khác nhau ở âm /${am[1]}/`);
      assert.equal(coAm(IPA[o], am[1]), coCmu[0], `phiên âm ${IPA[o]} của “${o}” khác từ điển CMU ở âm /${am[1]}/`);
      assert.ok(q.x.includes(IPA[o]), `lời giải ghi phiên âm ${IPA[o]} của “${o}”: ` + ten.get(q));
    });
    dung = q.o.filter((o) => coAm(IPA[o], am[1]));
    loaiCau.am.add(q.src);
  } else if (duoi) {
    q.o.forEach((o) => assert.ok(GOC_DUOI[o] && CMU[o], `chưa có từ gốc, phiên âm CMU của “${o}”: ` + ten.get(q)));
    dung = q.o.filter((o) => duoiCua(o, duoi[1]) === duoi[2]);
    loaiCau.duoi.add(q.src);
  } else {
    q.o.forEach((o) => assert.ok(AT[o], "chưa có âm tiết của “" + o + "”: " + ten.get(q)));
    const tt = q.o.map((o) => amTiet(o).k), so = q.o.map((o) => amTiet(o).parts.length);
    assert.equal(new Set(so).size, 1, "câu trọng âm: bốn từ cùng số âm tiết (Rút ra N9-gk2-ta): " + ten.get(q));
    const th = /^Which word is stressed on the (first|second|third|fourth) syllable\?$/.exec(q.q);
    if (th) { dung = q.o.filter((o, i) => tt[i] === THU.indexOf(th[1]) + 1); loaiCau.cho.add(q.src); }
    else if (q.q === "Choose the word with a different stress pattern.") { dung = q.o.filter((o, i) => tt.filter((x) => x === tt[i]).length === 1); loaiCau.khac.add(q.src); }
    else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
    q.o.forEach((o) => assert.ok(q.x.includes(danh(o)), `lời giải ghi chỗ trọng âm của “${o}” (${danh(o)}): ` + ten.get(q)));
    assert.ok(q.x.includes(danh(q.o[0]) + " (" + THU[amTiet(q.o[0]).k - 1] + " syllable)"), "lời giải ghi đúng âm tiết mang trọng âm của đáp án: " + ten.get(q));
    // lời giải chỉ nói đến từ của chính câu này
    Object.keys(AT).filter((w) => !q.o.includes(w) && new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.fail(`lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  }
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  n++;
});
Object.entries(loaiCau).forEach(([k, s]) => assert.deepEqual([...s].sort(), Object.values(S).sort(), `mỗi phần có câu Pronunciation loại ${k} (âm, chỗ trọng âm, từ khác trọng âm, đuôi -ed/-s)`));

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their", "this", "that", "some"]);
// quá khứ phân từ dùng trong kho
const PP = { know: "known", repair: "repaired", carve: "carved", own: "owned", open: "opened", ask: "asked", take: "taken", read: "read", copy: "copied",
  receive: "received", finish: "finished", complete: "completed", work: "worked", pass: "passed", choose: "chosen", follow: "followed", teach: "taught", improve: "improved" };
const PP_SET = new Set(Object.values(PP)), NGUYEN = new Set(Object.keys(PP).concat(["be", "visit", "find", "make", "learn", "see"]));
// dạng không phải nguyên thể của các động từ trên (sau to là sai)
const DANG_KHAC = new Set(Object.keys(PP).flatMap((v) => [v + "s", v.replace(/e$/, "") + "ing", PP[v]]).concat(["taking", "knowing", "opened", "asked", "copying"]).filter((w) => !NGUYEN.has(w)));
// Unit 6 (Remember! tr. 68): to-infinitive clause; sau the first/second/last/next/only/so sánh nhất + danh từ (+ cụm giới từ) là to-infinitive
const THU_TU = new Set(["only", "first", "second", "third", "last", "next", "best"]), DANH = new Set(["person", "visitor", "time", "building"]);
const GIOI_TU = new Set(["in", "of", "at", "from", "on"]);
const toDung = (s) => {
  const w = tuOf(s);
  for (let i = 0; i < w.length; i++) {
    if (w[i] === "to") {
      if (DANG_KHAC.has(w[i + 1])) return false;
      // to be + quá khứ phân từ (bị động) không có tân ngữ ngay sau
      if (w[i + 1] === "be" && PP_SET.has(w[i + 2]) && w[i + 3] && (XAC_DINH.has(w[i + 3]) || /s$/.test(w[i + 3]))) return false;
    }
    if (w[i] === "the" && THU_TU.has(w[i + 1])) {
      let j = i + 2; while (j < w.length && !DANH.has(w[j])) j++;
      if (j >= w.length) continue;
      j++;
      if (GIOI_TU.has(w[j])) { j++; while (j < w.length && w[j] !== "to" && !DANG_KHAC.has(w[j]) && !NGUYEN.has(w[j])) j++; }
      if (w[j] !== "to") return false;
    }
  }
  return true;
};
// Unit 7 (Remember! tr. 78): having + quá khứ phân từ; having been + quá khứ phân từ không có tân ngữ; sau remember, regret, admit, deny,
// mention, forget dùng danh động từ (không to have, have, quá khứ phân từ); không “Had + quá khứ phân từ,” đứng đầu câu
const SAU_GERUND = new Set(["remember", "remembers", "remembered", "regret", "regrets", "regretted", "admit", "admits", "admitted", "deny", "denies", "denied",
  "mention", "mentions", "mentioned", "forget", "forgot"]);
const perfDung = (s) => {
  const w = tuOf(s);
  if (w[0] === "had" && PP_SET.has(w[1])) return false;
  for (let i = 0; i < w.length; i++) {
    if (w[i] === "having") {
      if (w[i + 1] === "been") { if (!PP_SET.has(w[i + 2]) || XAC_DINH.has(w[i + 3])) return false; }
      else if (!PP_SET.has(w[i + 1])) return false;
    }
    if (SAU_GERUND.has(w[i]) && (w[i + 1] === "to" || w[i + 1] === "have" || PP_SET.has(w[i + 1]))) return false;
  }
  return true;
};
// Unit 8 (Remember! tr. 88): câu chẻ It is/was + phần được nhấn + that/who + phần còn lại. cleftCua dựng mọi câu chẻ đúng từ câu thường và
// phần được nhấn: who chỉ khi phần được nhấn là người; phần nhấn là chủ ngữ thì phần còn lại không có chủ ngữ khác
const NGUOI = new Set(["my cousin", "my aunt", "my brother", "my older sister", "mai", "her aunt", "my grandmother"]);
const thuong = (s) => (/^(My|Our|We|They|He|She|The|His|Her)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const cleftCua = (plain, focus, thi) => {
  const p0 = plain.replace(/\.$/, "");
  let rest;
  if (p0.toLowerCase().startsWith(focus.toLowerCase() + " ")) rest = p0.slice(focus.length + 1);
  else { assert.ok(p0.includes(" " + focus), `“${focus}” không có trong câu “${plain}”`); rest = thuong(p0.replace(" " + focus, "")); }
  const noi = NGUOI.has(focus.toLowerCase()) ? ["that", "who"] : ["that"];
  return new Set(noi.map((c) => `It ${thi} ${thuong(focus)} ${c} ${rest}.`));
};
const CLEFT_TF = [{ s: "It is on Sundays which we clean the whole house.", plain: "We clean the whole house on Sundays.", focus: "on Sundays", thi: "is" },
  { s: "It was my aunt that helped me choose my first phone.", plain: "My aunt helped me choose my first phone.", focus: "My aunt", thi: "was" },
  { s: "It was the bus timetable that I forgot to check.", plain: "I forgot to check the bus timetable.", focus: "the bus timetable", thi: "was" },
  { s: "It was my brother that he cooked dinner yesterday.", plain: "My brother cooked dinner yesterday.", focus: "My brother", thi: "was" }];
const DANG_TU = { responsible: ["responsibility"], graduate: ["graduation"] };
// Everyday English: chỉ đường (tr. 73, Giving directions: Movement), hẹn gặp (tr. 83), chúc (tr. 93), từ chỉ thứ tự khi hướng dẫn (tr. 91)
const CHI_DUONG = /^(Go straight (ahead|on)|Walk (along|past)|Turn (left|right)|Take the (first|second) (road|turning))\b/;
const TU_CHOI_HEN = /^(I'm afraid I can't make it|Sorry, I've got another appointment)/, NHAN_HEN = /^(All right, I'll see you|OK, I'll see you)/;
const CHUC_THI = /^(Good luck|Best wishes|I wish you every success)/, CHUC_KHAC = /^(Get well soon|Happy New Year|Have a great|Thanks so much|Thank you|Same to you)/;
const BUOC_DAU = ["First", "First of all", "Firstly", "To begin with"], BUOC_SAU = ["Second", "Secondly", "Then", "After that", "In addition", "Last but not least", "Finally"];
// Cloze: cụm từ cố định ở chỗ trống (1); từ nối: quan hệ ý và loại cụm theo sau
// Cloze: dạng của từ, so sánh, lượng từ, quá khứ đơn, quá khứ phân từ dùng ở các chỗ trống (2)–(4)
const LOAI_TU = { beautiful: "tính từ", beautifully: "trạng từ", beauty: "danh từ", "more beautifully": "trạng từ",
  interesting: "tính từ -ing", interested: "tính từ -ed", interest: "danh từ", interestingly: "trạng từ" };
const SO_SANH = { better: "so sánh hơn", best: "so sánh nhất", "more good": "sai (good có dạng so sánh riêng)", well: "trạng từ" };
const LUONG_TU = { "a few": "đếm được số nhiều, khẳng định", "a little": "không đếm được", much: "không đếm được", any: "câu phủ định, câu hỏi" };
const QUA_KHU = { sit: "sat" }, QKPT = { run: "run" };
// Cloze: việc làm ra một thứ từ chất liệu nào (quá khứ phân từ)
const LAM_TU = { carved: "gỗ, đá", grown: "cây, rau", cooked: "thức ăn", planted: "cây, hạt" };
const CUM = { "puppet-carver": ["___ in love with", "fall"], "phone-repair": ["___ his mind", "made up"], "boarding-house": ["get ___ of some bad habits", "rid"] };
const NOI = { despite: ["tương phản", "cụm danh từ"], although: ["tương phản", "mệnh đề"], "because of": ["nguyên nhân", "cụm danh từ"], unless: ["điều kiện phủ định", "mệnh đề"],
  "on the other hand": ["tương phản", "câu"], "because of this": ["kết quả", "câu"], "for example": ["ví dụ", "câu"], "in other words": ["nói cách khác", "câu"] };
const noi = (q, y, sau) => { q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có từ nối “${o}” trong NOI: ` + ten.get(q)));
  const d = q.o.filter((o) => NOI[o.toLowerCase()][0] === y && (!sau || NOI[o.toLowerCase()][1] === sau));
  assert.equal(d.length, 1, `đúng một từ nối chỉ quan hệ “${y}”` + (sau ? ` và đứng trước ${sau}` : "") + ": " + ten.get(q)); return d[0]; };
const motDung = (q, f, at) => { const d = q.o.filter(f); assert.equal(d.length, 1, `đúng một lựa chọn ${at}: ` + ten.get(q) + " → " + d.join(", ")); return d[0]; };
const CHECKS = [
  // Unit 6: to-infinitive clause (sau the last/first + danh từ; chỉ mục đích; bị động), chỉ đường
  { ng: 6, has: "Mr Tam is the last person in the village ___", right: (q) => motDung(q, (o) => toDung(q.q.replace("___", o)), "đúng luật to-infinitive") },
  { ng: 6, has: DUNG, tf4: "Tet is the best time", right: (q) => q.o.map(toDung) },
  { has: "how can I get to the city library?", right: (q) => {
    assert.ok(/___ It's opposite the post office\./.test(q.q), "sau chỗ trống là vị trí của bảo tàng: chỗ trống là lời chỉ đường");
    return motDung(q, (o) => CHI_DUONG.test(o), "là lời chỉ đường của sách (Go straight, Walk along, Turn left…)"); } },
  { ng: 6, has: "to opened a small museum", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("to opened", "to open"); assert.ok(!toDung(c) && toDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "to opened"; } },
  { ng: 6, has: "the last building in the old town ___ (repair)", right: (q) => { const want = "to be " + PP.repair; assert.ok(toDung(q.q.replace("___ (repair)", want)) && !toDung(q.q.replace("___ (repair)", "to repaired")), "the last + danh từ + to be + quá khứ phân từ (tòa nhà được sửa)"); return want; } },
  { ng: 6, has: "", order: "My class", right: (q) => { const c = q.o.join(" "); assert.ok(toDung(c) && / to find out about /.test(c), "to-infinitive chỉ mục đích"); return null; } },
  // Unit 7: perfect gerund, perfect participle clause, hẹn gặp
  { ng: 7, has: "still remembers ___ the university entrance exam", right: (q) => motDung(q, (o) => perfDung(q.q.replace("___", o)), "đúng luật perfect gerund") },
  { ng: 7, has: "After Mai had completed a baking course", right: (q) => {
    const m = /^After (Mai) had (completed) (a baking course), she (opened her own cake shop)\.$/.exec(GAN.exec(q.q)[1]);
    const want = `Having ${m[2]} ${m[3]}, ${m[1]} ${m[4]}.`; assert.ok(perfDung(want)); return want; } },
  { has: "Will you be available on Monday morning, Mr Long?", right: (q) => {
    const ngay = /– Minh: “(\w+ \w+) is fine\./.exec(q.q); assert.ok(ngay, "Minh nhận giờ khác sau chỗ trống: thầy Long từ chối và hẹn giờ khác");
    q.o.filter((o) => !TU_CHOI_HEN.test(o)).forEach((o) => assert.ok(!new RegExp("free on " + ngay[1]).test(o), "lựa chọn sai không hẹn giờ Minh nhận: " + o));
    return motDung(q, (o) => TU_CHOI_HEN.test(o) && o.includes("Are you free on " + ngay[1].toLowerCase().replace(/^\w/, (c) => c.toUpperCase()) + "?"), "là lời từ chối và hẹn " + ngay[1]); } },
  { ng: 7, has: DUNG, tf4: "Having read the college website", right: (q) => q.o.map(perfDung) },
  { has: "my sister's ___ (graduate)", right: (q) => { assert.ok(/sister's ___ \(graduate\) from/.test(q.q), "sau sở hữu cách (my sister's) cần danh từ"); return DANG_TU.graduate[0]; } },
  { ng: 7, has: "", order: "Having", right: (q) => { const c = q.o.join(" "); assert.ok(perfDung(c) && /^Having \w+ [^,]+, /.test(c), "Having + quá khứ phân từ, rồi mệnh đề chính"); return null; } },
  // Unit 8: câu chẻ, chúc, hướng dẫn theo thứ tự
  { ng: 8, has: "emphasises the place where Mai learnt to cook", right: (q) => motDung(q, (o) => { const m = /^It (is|was) (.+?) (that|who) (.+)\.$/.exec(o); assert.ok(m, "lựa chọn là câu chẻ: " + o); return /^in /.test(m[2]); }, "nhấn nơi chốn") },
  { ng: 8, has: "It is at weekends that my brother does his laundry", right: (q) => {
    const c = GAN.exec(q.q)[1], m = /^It is (at weekends) that (my brother does his laundry)\.$/.exec(c), want = `M${m[2].slice(1)} ${m[1]}.`;
    assert.ok(cleftCua(want, m[1], "is").has(c), "câu chẻ dựng lại từ câu thường"); return want; } },
  { ng: 8, has: "", order: "It was", right: (q) => { const c = q.o.join(" "); assert.ok(cleftCua("My cousin planned the whole trip by herself.", "My cousin", "was").has(c) && / who /.test(c), "It was + người + who"); return null; } },
  { has: "I'm playing in the school badminton final", right: (q) => { q.o.forEach((o) => assert.ok(CHUC_THI.test(o) || CHUC_KHAC.test(o), "mọi lựa chọn là lời chúc, đáp lời chúc của sách: " + o)); return motDung(q, (o) => CHUC_THI.test(o), "là lời chúc thi tốt"); } },
  { has: "to take ___ (responsible)", right: (q) => { assert.ok(/take ___ \(responsible\) for/.test(q.q), "take + danh từ + for"); return DANG_TU.responsible[0]; } },
  { ng: 8, has: "It was last year what my parents", right: (q) => {
    const c = LOI.exec(q.q)[1], dung = c.replace(" what my parents", " that my parents"), dung2 = cleftCua("My parents first let me go to school by bus on my own last year.", "last year", "was");
    assert.ok(!dung2.has(c) && dung2.has(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "what my parents"; } },
  { has: "Duy is explaining how to wash a bike", right: (q) => {
    assert.ok(/“___, [^“”]+\. Then [^“”]+\. Finally, /.test(q.q), "chỗ trống đứng trước bước đầu tiên, sau đó là Then, Finally");
    q.o.forEach((o) => assert.ok(BUOC_DAU.concat(BUOC_SAU).includes(o), "lựa chọn là từ chỉ thứ tự của sách: " + o));
    return motDung(q, (o) => BUOC_DAU.includes(o), "chỉ bước đầu tiên"); } },
  { ng: 8, has: DUNG, tf4: "It is on Sundays which", right: (q) => q.o.map((o) => { const c = CLEFT_TF.find((x) => x.s === o); assert.ok(c, "chưa có câu trong CLEFT_TF: " + o); return cleftCua(c.plain, c.focus, c.thi).has(o); }) },
  { ng: 8, has: "My older sister showed me how to save part of my pocket money every week", right: (q) => {
    // mọi câu chẻ đúng (cùng nghĩa) dựng từ câu thường, nhấn từng phần; các lựa chọn sai đổi người làm, việc làm (không lặp lỗi của câu đúng/sai cùng Unit)
    const goc = GAN.exec(q.q)[1], cl = new Set(["My older sister", "me", "every week", "how to save part of my pocket money"].flatMap((f) => [...cleftCua(goc, f, "was")]));
    q.o.forEach((o) => assert.ok(/^It was .+ (that|who) .+\.$/.test(o), "lựa chọn là câu chẻ: " + o));
    return motDung(q, (o) => cl.has(o), "là câu chẻ giữ nguyên nghĩa của câu thường"); } },
  // Cloze: chỗ trống (1) là cụm từ cố định; chỗ trống khác hỏi điểm ngữ pháp không phải của Units 6–8 (câu Unit cùng đề đã hỏi
  // to-infinitive clause, perfect gerund/participle, câu chẻ: lời giải câu này không nêu luật giải câu kia); từ nối
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cauTrong(q).includes(cum), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { has: "", p: "puppet-carver", k: 2, right: (q) => { assert.ok(/the puppets are ___ by hand from light wood/.test(cauTrong(q)), "con rối gỗ được làm bằng tay từ gỗ nhẹ"); q.o.forEach((o) => assert.ok(LAM_TU[o], "chưa có từ trong LAM_TU: " + o)); return motDung(q, (o) => LAM_TU[o] === "gỗ, đá", "là việc làm ra đồ vật từ gỗ"); } },
  { has: "", p: "puppet-carver", k: 3, right: (q) => { assert.ok(/^___ his age, he still works/.test(cauTrong(q)), "tuổi cao mà vẫn làm việc: tương phản; his age là cụm danh từ"); return noi(q, "tương phản", "cụm danh từ"); } },
  { has: "", p: "puppet-carver", k: 4, right: (q) => { assert.ok(/his puppets still look ___\.$/.test(cauTrong(q)), "look tả con rối (động từ nối)"); q.o.forEach((o) => assert.ok(LOAI_TU[o], "chưa có từ trong LOAI_TU: " + o)); return motDung(q, (o) => LOAI_TU[o] === "tính từ", "sau động từ nối look là tính từ"); } },
  { has: "", p: "phone-repair", k: 2, right: (q) => {
    const m = /If I ___ in an office every day, I would feel bored/.exec(cauTrong(q)); assert.ok(m, "Duc không ngồi văn phòng (giả định), mệnh đề sau có would: câu điều kiện loại 2");
    const goc = q.o.filter((o) => QUA_KHU[o]); assert.equal(goc.length, 1, "một lựa chọn là nguyên thể có trong QUA_KHU"); return motDung(q, (o) => o === QUA_KHU[goc[0]], "If + quá khứ đơn"); } },
  { has: "", p: "phone-repair", k: 3, right: (q) => { assert.ok(/^The more phones he repaired, the ___ he became/.test(cauTrong(q)), "the more …, the + so sánh hơn"); q.o.forEach((o) => assert.ok(SO_SANH[o], "chưa có từ trong SO_SANH: " + o)); return motDung(q, (o) => SO_SANH[o] === "so sánh hơn", "là so sánh hơn đúng của good"); } },
  { has: "", p: "phone-repair", k: 4, right: (q) => { assert.ok(/He ___ it for six years now/.test(cauTrong(q)), "for six years now: việc bắt đầu trong quá khứ, còn tiếp: hiện tại hoàn thành"); return motDung(q, (o) => o === "has " + QKPT.run, "là has + quá khứ phân từ"); } },
  { has: "", p: "boarding-house", k: 2, right: (q) => { assert.ok(/after ___ weeks, I began/.test(cauTrong(q)), "weeks là danh từ đếm được số nhiều"); q.o.forEach((o) => assert.ok(LUONG_TU[o], "chưa có từ trong LUONG_TU: " + o)); return motDung(q, (o) => LUONG_TU[o] === "đếm được số nhiều, khẳng định", "đi với danh từ đếm được số nhiều trong câu khẳng định"); } },
  { has: "", p: "boarding-house", k: 3, right: (q) => { assert.ok(/I find the lessons really ___\./.test(cauTrong(q)), "the lessons gây ra cảm xúc"); q.o.forEach((o) => assert.ok(LOAI_TU[o], "chưa có từ trong LOAI_TU: " + o)); return motDung(q, (o) => LOAI_TU[o] === "tính từ -ing", "là tính từ -ing (vật gây ra cảm xúc)"); } },
  { has: "", p: "boarding-house", k: 4, right: (q) => { assert.ok(/^___, I have made many new friends here/.test(cauTrong(q)), "nhớ nhà nhưng có bạn mới: tương phản giữa hai câu"); return noi(q, "tương phản", "câu"); } }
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
// tên di sản thế giới ở Việt Nam và năm được công nhận trong mọi chữ của kho đúng như sách (DI_SAN; đối chiếu với chữ OCR ở dưới)
const DI_SAN = { "Imperial Citadel of Thang Long": 2010, "Hoi An Ancient Town": 1999 };
{
  const chu = kho.flatMap((q) => [q.q, q.x].concat(q.o || [], q.ans || [])).concat(Object.values(PSG).map((ps) => ps.text));
  let soTen = 0;
  chu.forEach((s) => s.split(/\n|(?<=[.!?])\s+/).forEach((c) => {
    if (/Thang Long|Hoi An|Trang An|Ha Long|Hue Imperial/.test(c)) {
      const t = Object.keys(DI_SAN).filter((x) => c.includes(x));
      assert.equal(t.length, 1, `tên di sản phải viết đúng như sách (${Object.keys(DI_SAN).join(", ")}): “${c}”`); soTen++;
      (c.match(/\b(19|20)\d\d\b/g) || []).forEach((y) => assert.equal(+y, DI_SAN[t[0]], `năm ${y} không đúng với ${t[0]} theo sách: “${c}”`));
    }
  }));
  assert.ok(soTen >= 2, "có câu nhắc di sản thế giới ở Việt Nam (Unit 6)");
}
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 6: ["historic", "restore", "monument", "appreciate", "crowdfunding", "limestone"],
  7: ["apprenticeship", "qualifications", "brochure", "doctorate", "academic", "institutions"],
  8: ["trust", "self-motivated", "life skills", "get around", "carry out", "time-management"] };
const GOC = { qualifications: "qualification", institutions: "institution", "life skills": "life skill" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// đáp án câu từ vựng không là lựa chọn sai của câu khác (tests/soat-nhap.js đếm cả lựa chọn sai khi dò lộ)
tuVung.forEach((q) => kho.filter((x) => x !== q && x.type === "mc").forEach((x) => assert.ok(!x.o.slice(1).some((o) => mot(o) === mot(q.o[0])), `đáp án “${q.o[0]}” của ${ten.get(q)} là lựa chọn sai của ${ten.get(x)}`)));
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
  const khac = KHAC11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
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
   Như tests/ta10-gk2.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô; đề “Ôn chủ đề” rút 10 câu của một chủ đề), trừ
   câu của hai đoạn đọc khác nhau (đáp án Cloze, Reading chỉ dò ở câu cùng đoạn; đề “Ôn chủ đề” Reading, Cloze dò thêm cả đoạn khác cùng chủ
   đề). Chữ cần dò của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing (Rút ra N25b, N10): đáp án một từ ngữ pháp
   (NGU_PHAP) thì cụm gồm đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm;
   đáp án là câu thì các chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác và
   chỗ trọng âm của nó ở lời giải câu khác. Chữ của câu kia: đề bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn
   đọc (khác đoạn của câu này); lựa chọn sai của câu trắc nghiệm không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính
   đề bài câu có chỗ trống (Rút ra N12). Lời dặn chuẩn (TU_CHUNG) cũng là chữ cùng hiện. */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "however therefore otherwise unless until whether despite although besides").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noiTu = (s) => " " + tu(s).map(goc1).join(" ") + " ";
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
  "Choose the best option for blank", "Which part of the sentence is wrong?", "Choose the sentence closest in meaning:", "Put the words in the correct order.",
  "Is each sentence grammatically correct?", "Write the correct form of the word in brackets.", "Write the correct form of the verb in brackets.",
  "Choose the word with a different stress pattern.", "Which word is stressed on the first syllable?", "Which word is stressed on the second syllable?",
  "Which word has the sound", "Which word has the ending -ed pronounced", "Which word has the ending -s pronounced"];
const lo = doLo(kho, (q) => ten.get(q)).concat(TOPICS.flatMap((t) => doLo(kho.filter((q) => q.topic === t), (q) => ten.get(q), () => true, DOAN.includes(t))));
const loDung = [...new Set(lo)];
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng hiện (xem tay):\n" + loDung.join("\n"));
// đã xem tay: không lộ thật.
const DA_XEM = [];
assert.deepEqual(loDung.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("Nobody makes Kien practise the guitar"), e = cauCua("Swimming, first aid and fixing a flat tyre");
  const gia = Object.assign({}, e, { x: e.x + " Self-motivated people need no reminders." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: self motivat$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const f = PRON.find((q) => q.o[0] === "character"), g = PRON.find((q) => q.o[0] === "decision");
  const gia3 = Object.assign({}, g, { x: g.x + " Compare ˈcharacter." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được chỗ trọng âm của đáp án câu phát âm");
  const r = kho.find((q) => q.p === "khoa-houses" && q.lv === 3), r2 = kho.find((q) => q.p === "two-sisters" && q.lv === 2 && q.type === "mc");
  const gia4 = Object.assign({}, r2, { x: r2.x + " Ordinary people can help to save old houses." });
  assert.ok(doLo([r, gia4], (q) => q.topic, () => true, true).some((s) => /: ordinary peopl can$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 10, 12 (10-ta.js, 12-ta.js) và các kho Tiếng Anh 11 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const khac = BANKS.filter((b) => b.file === "10-ta.js" || b.file === "12-ta.js" || KHAC11.includes(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 10-ta.js, 12-ta.js, các kho Tiếng Anh 11 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 10, 12 hay kho Tiếng Anh 11 khác");
}

/* ---------- sách: tên Unit, từ của Unit, tên di sản, từ đã học, không chép sách (chữ OCR, bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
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
  const f11 = SACH.find((f) => /lop-11[\\/]tieng-anh-11[\\/]/.test(f));
  assert.ok(f11, "OnUp-Book có Tiếng Anh 11");
  const raw = fs.readFileSync(f11, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 6 tr. 66, Unit 7 tr. 76, Unit 8 tr. 86, Review 3 tr. 96, Unit 9 tr. 100); Glossary Units 1–5 tr. 124–128
  // (chữ OCR của Glossary lẫn cột); từ Glossary của Unit 6–8 (tr. 128–130) chép ở GLOSS, đọc ở chữ OCR của page-130 đến page-132
  const BAT_DAU = { 6: 66, 7: 76, 8: 86, 9: 96 }, HET_REVIEW3 = 100;
  const GLOSSARY = [124, 125, 126, 127, 128].map((t) => trang[t] || "").join(" ");
  const GLOSS = { 6: "ancient appreciate citadel complex crowdfunding fine folk harsh heritage historic historical imperial landscape limestone monument performing arts preserve restore state temple trending valley",
    7: "academic apprenticeship bachelor's degree brochure doctorate entrance exam formal graduation higher education institution manage master's degree mechanic professional qualification school-leaver sixth-form college vocational school",
    8: "achieve carry out combine come up with confidence confident deal with decision-making skills get around get into the habit of independence independent learner learning goal life skill make use of manage measure money-management skills motivate remove responsibility responsible rice cooker self-motivated self-study time-management skills" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f11), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(`UNIT${u}:${t}`.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
    GLOSS[u].split(" ").filter((w) => w.length > 3 && !/^(arts|exam|education|degree|college|school|goal|skills|cooker|with|habit|into)$/.test(w)).forEach((w) => assert.ok(new RegExp(w.replace(/(e|y)$/, "").replace(/[-']/g, "\\W?"), "i").test(trangDen(BAT_DAU[u], BAT_DAU[+u + 1]) + trang[128] + trang[129] + trang[130]), `từ Glossary “${w}” có trong trang của Unit ${u} hay Glossary`));
  });
  assert.ok(mucLuc.includes("| 96 | page-098 | Review 3 |"), "mục lục ghi Review 3, trang in 96");
  // tên di sản và năm được công nhận: đúng như chữ của sách
  {
    const s = (trangDen(66, 100)).replace(/\s+/g, " ");
    [["Hoi An Ancient Town became a World Heritage Site in 1999", "Hoi An Ancient Town"], ["Imperial Citadel of Thang Long was recognised as a World Heritage Site in 2010", "Imperial Citadel of Thang Long"]].forEach(([c, t]) => {
      assert.ok(s.includes(c), `sách ghi “${c}”`); assert.equal(DI_SAN[t], +/\d{4}/.exec(c)[0], `bảng DI_SAN ghi năm của ${t} như sách`); });
  }
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–10 và các trang lớp 11 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS
  // của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 3. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "khoa linh bao thao ngan duc tuan tam kien long mai lan minh nam duy tet hoi an thang ha noi nang lat ho chi viet".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb infinitive participle gerund gerunds cleft syllable syllables stressed stress voiced voiceless focus passive perfect past base".split(" ");
  // (bỏ đuôi sở hữu 's: bachelor's degree của Glossary là từ bachelor)
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "").replace(/'s$/, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-([4-9]|10)[\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY + " " + [6, 7, 8].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW3, 8) }; [6, 7, 8].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", spoke: "speak", wrote: "write", got: "get", grew: "grow", taught: "teach",
    said: "say", won: "win", thought: "think", felt: "feel", read: "read", given: "give", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose",
    told: "tell", lent: "lend", met: "meet", left: "leave", taken: "take", done: "do", kept: "keep", paid: "pay", brought: "bring", ran: "run", burnt: "burn", known: "know", learnt: "learn", spent: "spend" };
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
    // chỉ cách viết đầu của đáp án câu điền, dấu trọng âm ˈ và phiên âm /…/ bỏ trước khi tách từ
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
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, tên di sản và năm, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta11-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA11 GK2 OK");
