// Kiểm tra ngân hàng Tiếng Anh 11 cuối năm của Phiên N11-ck2-ta (data/banks/11-ta.js, ta11-ck2-*), theo mẫu tests/ta11-gk2.js,
// tests/ta10-ck2.js và các ý chung của nhóm “Trước 20/1/2027: lớp 11, cuối năm” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 6–10 (tên theo Contents), Cloze, Reading; Pronunciation, Unit 6–8, Cloze,
// Reading cùng chữ chủ đề với kho giữa kì II (ta11-gk2-*): đề “Ôn chủ đề” rút chung; Unit 9, 10 (trọng tâm) chỉ có ở kho này.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phần ngữ âm của Units 6–10 là ngữ điệu (Book map tr. 6; Unit 9 câu hỏi lựa chọn, Unit 10 câu hỏi đuôi), không hỏi
//   được bằng chữ (Rút ra N20, N12-ck2-ta), nên câu Pronunciation hỏi âm và trọng âm từ của từ vựng Units 6–10, như tests/ta11-gk2.js:
//   âm (/aɪ/, /ɔɪ/; phiên âm Anh – Anh ở IPA khớp từ điển CMU chép ở CMU), chỗ trọng âm, từ khác trọng âm (AT, so với CMU), đuôi -ed, -s
//   (theo âm cuối của từ gốc trong CMU, khớp cách đọc của dạng có đuôi); mỗi phần một câu Biết (âm, chỗ trọng âm), một câu Hiểu (từ khác
//   trọng âm, đuôi -ed, -s), cả kho đủ bốn loại; mỗi câu một bộ từ riêng, không dùng từ của câu Pronunciation kho giữa kì II; đáp án không
//   trùng đáp án câu Pronunciation của kho nào khác.
// - Phần ôn Unit 6–8 dùng luật của tests/ta11-gk2.js: to-infinitive clause (toDung), perfect gerund và perfect participle clause
//   (perfDung, có “not having”), câu chẻ It is/was … that/who … (cleftCua).
// - Unit 9 (Remember! tr. 102): từ nối theo quan hệ ý và loại cụm theo sau (NOI: in spite of, despite + cụm danh từ; although + mệnh đề;
//   however, as a result, as a consequence + dấu phẩy + mệnh đề…); Everyday English: thất vọng và cảm thông (tr. 107: THAT_VONG, CAM_THONG).
// - Unit 10 (Remember! tr. 112): danh từ ghép (GHEP: loại ghép; số nhiều thêm -s ở từ sau, trừ passers-by; danh từ đầu giữ số ít);
//   Everyday English: thích và không thích (tr. 116–117: THICH, GHET).
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM), dạng của từ (LOAI_TU); chỗ trống khác không hỏi điểm ngữ pháp của Units 6–10 (câu
//   Unit cùng đề đã hỏi to-infinitive, perfect gerund/participle, câu chẻ, từ nối, danh từ ghép; Phiên RS11): quá khứ tiếp diễn, almost
//   all, so many … that, much less, the whole, quá khứ đơn của động từ bất quy tắc, cụm động từ, đại từ phản thân (SO_SANH, KET_QUA,
//   DONG_TU_BQT, CUM_DT, DAI_TU), mỗi điểm một chỗ trống trong cả chủ đề Cloze của hai kho.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu, chỉ ở ô Biết, không là lựa chọn sai của câu khác; đáp án một từ của các
// câu ngữ pháp cùng Unit khác nhau (Rút ra N9-gk1-ta, N12-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận, theo thứ tự chủ đề; mỗi Unit 9, 10 nhiều câu hơn mỗi Unit 6–8; Unit 9,
// 10 mỗi Unit từ 10 câu chấm tự động ngay trong kho, chủ đề chung đếm cả kho giữa kì II), Cloze mỗi phần một đoạn 4 câu mức 1-2-3-3, Reading
// mỗi phần một đoạn 4 câu mức 1-2-2-3 (mc, tf4, mc, mc; dài hơn mọi bài đọc của các kho lớp 9, không quá 280 từ), dạng câu (ít nhất 6 câu
// đúng/sai 4 ý, kiểu Đ/S không lặp; 3 câu điền, 3 câu sắp xếp, 3 câu tìm lỗi, 3 câu viết lại câu), độ dài đáp án và chữ của nhãn chủ đề như
// tests/ta11-gk2.js; note (X86: một đến ba câu) ghi Units 6–10, nhiều câu Units 9–10, không câu nghe, câu phát âm không hỏi ngữ điệu, nhắc
// trường chỉ kiểm tra một phần, không nói đề chung của Sở; ba mã gắn vào ck2-l11, phạm vi Tiếng Anh của kì thi là Units 6–10, trọng tâm
// Units 9–10; rút thử 400 lần và với lịch sử đã làm hết từng đề; dò lộ đáp án giữa mọi cặp câu của kho (DA_XEM) và giữa câu cùng chủ đề
// của kho này với kho giữa kì II (đề “Ôn chủ đề”; Cloze, Reading dò cả đoạn khác; DA_XEM_CHU_DE), bộ dò tự thử với câu cố ý viết sai;
// câu chủ đề chung không trùng đáp án, chuỗi 6 từ của đề bài câu cùng chủ đề của kho giữa kì II; đề bài không trùng, không gần trùng câu
// của 10-ta.js, 12-ta.js và các kho Tiếng Anh 11 khác (cặp hai từ liền nhau).
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 2) và Contents; khung
// Remember! (tr. 102, 112) và Everyday English (tr. 107, 116–117) có các điểm được hỏi; từ của đáp án câu từ vựng có trong trang của đúng
// Unit (cộng GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–10 và các trang lớp 11 đến hết Unit N, cộng Glossary
// Units 1–5 và GLOSS của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 4; tên riêng ở TEN, chữ gọi tên phần của câu ở
// META; DO_HOC=1 in hết từ chưa học); mọi trường chữ (cả đoạn đọc; lời dặn chuẩn ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR
// của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So với câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in
// chuỗi 5 từ và câu gần trùng. DO_LO=1 in các dòng dò lộ để xem tay.
// Chạy: node tests/ta11-ck2.js → in TA11 CK2 OK.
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
const S = { de1: "ta11-ck2-de1", de2: "ta11-ck2-de2", pool: "ta11-ck2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 11); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "11-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 6–10/.test(b.note), b.id + ": note ghi phạm vi Units 6–10");
  assert.ok(/more questions on Units 9–10/.test(b.note), b.id + ": note ghi trọng tâm Units 9–10");
  assert.ok(/sounds and word stress, not intonation/.test(b.note), b.id + ": note ghi câu phát âm hỏi âm, trọng âm từ, không hỏi ngữ điệu");
  assert.ok(/If your school's test covers only some of these units, check your school's revision guide\./.test(b.note), b.id + ": note nhắc trường chỉ kiểm tra một phần");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 11 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation|questions?: \d+|easy|medium|hard/.test(b.note), b.id + ": lời dặn không ghi lời giải, số câu từng mức (X86)");
  assert.ok(b.note.split(/(?<=[.!?])\s+/).length <= 3, b.id + ": lời dặn một đến ba câu (X86)");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta11-ck2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l11");
  assert.ok(ck2 && ck2.grades.includes(11), "có kì thi ck2-l11 của khối 11");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l11 gắn " + id));
  assert.ok(/Tiếng Anh: Units 6–10, trọng tâm Units 9–10\./.test(ck2.scope), "phạm vi Tiếng Anh của ck2-l11: Units 6–10, trọng tâm Units 9–10");
}
// kho giữa kì II (làm trước, cùng file): chủ đề chung, đề “Ôn chủ đề” rút chung
const TRUOC = BANKS.filter((b) => /^ta11-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 75, "có kho Tiếng Anh 11 giữa kì II");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });
// kho khác cùng file làm sau kho này (chưa có): so như kho giữa kì II
const KHAC11 = BANKS.filter((b) => b.file === "11-ta.js" && !/^ta11-(gk2|ck2)-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 6: "Preserving Our Heritage", 7: "Education Options for School-leavers", 8: "Becoming Independent", 9: "Social Issues", 10: "The Ecosystem" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Cloze", "Reading"]), "chủ đề: Pronunciation, Unit 6–10 theo Contents, Cloze, Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// trọng tâm Units 9–10: mỗi Unit 9, 10 nhiều câu hơn mỗi Unit 6–8, cộng lại nhiều hơn Units 6–8
{
  const so = (u) => sum(M[`Unit ${u} · ${UNITS[u]}`]);
  [9, 10].forEach((u) => [6, 7, 8].forEach((v) => assert.ok(so(u) > so(v), `Unit ${u} nhiều câu hơn Unit ${v} (trọng tâm)`)));
  assert.ok(so(9) + so(10) > so(6) + so(7) + so(8), "Units 9–10 nhiều câu hơn Units 6–8");
}
const NGUON = [[kho.filter((q) => q.src === S.de1), "Đề 1"], [kho.filter((q) => q.src === S.de2), "Đề 2"], [rieng, "câu riêng"]];
NGUON.forEach(([d, at]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${at}: đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối (Quy định chung, ý “Chủ đề đủ câu”): Unit 9, 10 ngay trong kho này
TOPICS.forEach((t) => {
  const c = kho.filter((q) => q.topic === t && q.type !== "essay").length + TRUOC.filter(({ q }) => q.topic === t && q.type !== "essay").length;
  assert.ok(c >= 10, `chủ đề ${t}: ${c} câu chấm tự động, dưới 10`);
});
[9, 10].forEach((u) => assert.ok(kho.filter((q) => unitOf(q) === u && q.type !== "essay").length >= 10, `Unit ${u}: dưới 10 câu ngay trong kho (chưa kho nào có Unit này)`));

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
const ID_KHAC = new Set(KHAC11.concat(BANKS.filter((b) => /^ta11-gk2-/.test(b.id))).filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
// đoạn của kho này viết về chủ đề Unit 9–10 (vấn đề xã hội của tuổi teen, cả nghèo khó: Unit 9 tr. 102, 107; hệ sinh thái, thiên nhiên)
const VE_9 = /bully|campaign|unkind|rude|peer pressure|fit in|odd one out|body shaming|could not pay/i, VE_10 = /forest|bees?\b|birds?\b|insects?|pond|wild|nature|crabs?\b|frogs?\b/i;
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id), w = soTu(ps.text);
  assert.ok(!ID_KHAC.has(id), "mã đoạn trùng mã đoạn của kho khác cùng file: " + id);
  assert.equal(qs.length, 4, "đoạn " + id + " có 4 câu");
  assert.ok(VE_9.test(ps.text) || VE_10.test(ps.text), "đoạn viết về chủ đề Unit 9–10: " + id);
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
// mỗi phần có một đoạn về Unit 9 và một đoạn về Unit 10 (đoạn điền và bài đọc khác chủ đề)
[S.de1, S.de2, S.pool].forEach((id) => {
  const ds = DOAN.map((t) => PSG[kho.find((q) => q.topic === t && q.src === id).p].text);
  assert.ok(ds.some((s) => VE_9.test(s) && !VE_10.test(s.replace(/wild|birds?/gi, ""))) && ds.some((s) => VE_10.test(s)), id + ": một đoạn về Unit 9, một đoạn về Unit 10");
});
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_TRUOC.get(q));
// câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return psgCua(q).text.split(/\n|(?<=[.!?])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 11”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, điền, sắp xếp (không có câu nghe, câu tự luận)");
assert.ok(kho.filter((q) => q.type === "fill").length >= 3, "có ít nhất 3 câu điền");
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có ít nhất 3 câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q)).length >= 3, "có ít nhất 3 câu chọn câu đồng nghĩa (viết lại câu)");
assert.ok(kho.filter((q) => q.type === "order").length >= 3, "có ít nhất 3 câu sắp xếp");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta11-gk2.js, tests/soat-nhap.js)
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
// câu điền: lời dặn (dạng của từ; dạng của động từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|verb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo âm, trọng âm, đuôi -ed, -s ---------- */
// Âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm) của từng từ, theo cách đọc Anh – Anh (Cambridge, Oxford)
const AT = { tropical: "trop|i|cal:1", depression: "de|pres|sion:2", pollution: "pol|lu|tion:2", endangered: "en|dan|gered:2",
  attack: "at|tack:2", wildlife: "wild|life:1", struggle: "strug|gle:1", species: "spe|cies:1" };
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet), mọi cách đọc ngăn bằng “ | ”
const CMU = { tropical: "T R AA1 P IH0 K AH0 L", depression: "D IH0 P R EH1 SH AH0 N", pollution: "P AH0 L UW1 SH AH0 N",
  endangered: "EH0 N D EY1 N JH ER0 D | IH0 N D EY1 N JH ER0 D", attack: "AH0 T AE1 K", wildlife: "W AY1 L D L AY2 F", struggle: "S T R AH1 G AH0 L",
  species: "S P IY1 SH IY0 Z | S P IY1 S IY0 Z",
  // câu hỏi âm
  violent: "V AY1 AH0 L AH0 N T | V AY1 L AH0 N T", physical: "F IH1 Z IH0 K AH0 L", obey: "OW0 B EY1", skip: "S K IH1 P",
  destroy: "D IH0 S T R OY1", coral: "K AO1 R AH0 L", ocean: "OW1 SH AH0 N", boarding: "B AO1 R D IH0 NG",
  // câu đuôi -ed, -s: từ gốc và dạng có đuôi
  admit: "AH0 D M IH1 T", admitted: "AH0 D M IH1 T IH0 D", bully: "B UH1 L IY0", bullied: "B UH1 L IY0 D", laugh: "L AE1 F", laughed: "L AE1 F T",
  complain: "K AH0 M P L EY1 N", complained: "K AH0 M P L EY1 N D", snake: "S N EY1 K", snakes: "S N EY1 K S", tiger: "T AY1 G ER0", tigers: "T AY1 G ER0 Z",
  bird: "B ER1 D", birds: "B ER1 D Z", dolphin: "D AA1 L F AH0 N", dolphins: "D AA1 L F AH0 N Z" };
// phiên âm Anh – Anh ghi trong lời giải câu hỏi âm; âm hỏi (IPA) ứng với âm vị của CMU
const IPA = { violent: "/ˈvaɪələnt/", physical: "/ˈfɪzɪkl/", obey: "/əˈbeɪ/", skip: "/skɪp/", destroy: "/dɪˈstrɔɪ/", coral: "/ˈkɒrəl/", ocean: "/ˈəʊʃn/",
  boarding: "/ˈbɔːdɪŋ/" };
const AM = { "aɪ": "AY", "ɔɪ": "OY" };
const coAm = (ipa, a) => ipa.includes(a);
// từ có đuôi -ed, -s và từ gốc
const GOC_DUOI = { admitted: "admit", bullied: "bully", laughed: "laugh", complained: "complain", snakes: "snake", tigers: "tiger", birds: "bird", dolphins: "dolphin" };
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
// mỗi câu một bộ từ riêng, kể cả với câu Pronunciation của kho giữa kì II (đề “Ôn chủ đề” rút chung)
TRUOC.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => q.o.forEach((o) => tuPhatAm.set(o.toLowerCase(), tenTruoc.get(q))));
PRON.forEach((q) => q.o.forEach((o) => { assert.ok(!tuPhatAm.has(o.toLowerCase()), `từ “${o}” đã dùng ở ${tuPhatAm.get(o.toLowerCase())}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(o.toLowerCase(), ten.get(q)); }));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta11-ck2-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const AM_HOI = /^Which word has the sound \/(.+)\/\?$/, DUOI_HOI = /^Which word has the ending -(ed|s) pronounced \/(ɪd|t|d|ɪz|s|z)\/\?$/;
const loaiCau = { am: new Set(), cho: new Set(), khac: new Set(), duoi: new Set() };
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => assert.ok(new RegExp("\\b" + o + "\\b", "i").test(q.x.replace(/ˈ/g, "")), `lời giải nhắc “${o}”: ` + ten.get(q)));
  let dung, loai;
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
    loai = "am";
  } else if (duoi) {
    q.o.forEach((o) => assert.ok(GOC_DUOI[o] && CMU[o], `chưa có từ gốc, phiên âm CMU của “${o}”: ` + ten.get(q)));
    dung = q.o.filter((o) => duoiCua(o, duoi[1]) === duoi[2]);
    loai = "duoi";
  } else {
    q.o.forEach((o) => assert.ok(AT[o], "chưa có âm tiết của “" + o + "”: " + ten.get(q)));
    const tt = q.o.map((o) => amTiet(o).k), so = q.o.map((o) => amTiet(o).parts.length);
    assert.equal(new Set(so).size, 1, "câu trọng âm: bốn từ cùng số âm tiết (Rút ra N9-gk2-ta): " + ten.get(q));
    const th = /^Which word is stressed on the (first|second|third|fourth) syllable\?$/.exec(q.q);
    if (th) { dung = q.o.filter((o, i) => tt[i] === THU.indexOf(th[1]) + 1); loai = "cho"; }
    else if (q.q === "Choose the word with a different stress pattern.") { dung = q.o.filter((o, i) => tt.filter((x) => x === tt[i]).length === 1); loai = "khac"; }
    else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
    q.o.forEach((o) => assert.ok(q.x.includes(danh(o)), `lời giải ghi chỗ trọng âm của “${o}” (${danh(o)}): ` + ten.get(q)));
    assert.ok(q.x.includes(danh(q.o[0]) + " (" + THU[amTiet(q.o[0]).k - 1] + " syllable)"), "lời giải ghi đúng âm tiết mang trọng âm của đáp án: " + ten.get(q));
    // lời giải chỉ nói đến từ của chính câu này
    Object.keys(AT).filter((w) => !q.o.includes(w) && new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.fail(`lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  }
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  // câu Biết: âm, chỗ trọng âm; câu Hiểu: từ khác trọng âm, đuôi -ed, -s
  assert.equal(q.lv, ["am", "cho"].includes(loai) ? 1 : 2, "mức của câu Pronunciation theo loại câu: " + ten.get(q));
  loaiCau[loai].add(q.src);
  n++;
});
Object.entries(loaiCau).forEach(([k, s]) => assert.ok(s.size >= 1, `kho có câu Pronunciation loại ${k} (âm, chỗ trọng âm, từ khác trọng âm, đuôi -ed/-s)`));

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their", "this", "that", "some"]);
// quá khứ phân từ dùng trong kho
const PP = { pay: "paid", study: "studied", train: "trained", see: "seen", hear: "heard", open: "opened", give: "given", repair: "repaired", learn: "learnt" };
const PP_SET = new Set(Object.values(PP)), NGUYEN = new Set(Object.keys(PP).concat(["be", "perform", "buy", "sing", "write", "share", "plan", "help"]));
// dạng không phải nguyên thể (sau to là sai; sau “the first/only/second … + danh từ” mà không có to là sai)
const DANG_KHAC = new Set(Object.keys(PP).flatMap((v) => [v + "s", v.replace(/e$/, "") + "ing", PP[v]]).concat(["sang", "sings", "singing", "wrote", "writes", "writing",
  "learning", "performed", "performing", "opening", "opens", "opened", "gave", "giving", "gives"]).filter((w) => !NGUYEN.has(w)));
// Unit 6 (Remember! tr. 68): to-infinitive clause; sau the first/second/last/next/only/so sánh nhất + danh từ (+ cụm giới từ) là to-infinitive
const THU_TU = new Set(["only", "first", "second", "third", "last", "next", "best", "oldest"]), DANH = new Set(["person", "student", "artist", "village"]);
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
// mention, forget (+ not) dùng danh động từ (không to, have, had, quá khứ phân từ); không “Had + quá khứ phân từ,” đứng đầu câu
const SAU_GERUND = new Set(["remember", "remembers", "remembered", "regret", "regrets", "regretted", "admit", "admits", "admitted", "deny", "denies", "denied",
  "mention", "mentions", "mentioned", "forget", "forgot"]);
const perfDung = (s) => {
  const w = tuOf(s);
  if (w[0] === "had" && PP_SET.has(w[1])) return false;
  for (let i = 0; i < w.length; i++) {
    if (w[i] === "having") {
      if (w[i + 1] === "been") { if (!PP_SET.has(w[i + 2]) || XAC_DINH.has(w[i + 3]) || /^[a-z]+$/.test(w[i + 3] || "") && !GIOI_TU.has(w[i + 3]) && w[i + 3] !== "by" && w[i + 3] !== "for") return false; }
      else if (!PP_SET.has(w[i + 1])) return false;
    }
    if (SAU_GERUND.has(w[i])) { const k = w[i + 1] === "not" ? i + 2 : i + 1; if (["to", "have", "had"].includes(w[k]) || PP_SET.has(w[k])) return false; }
  }
  return true;
};
// Unit 8 (Remember! tr. 88): câu chẻ It is/was + phần được nhấn + that/who + phần còn lại. cleftCua dựng mọi câu chẻ đúng từ câu thường và
// phần được nhấn: who chỉ khi phần được nhấn là người; phần nhấn là chủ ngữ thì phần còn lại không có chủ ngữ khác
const NGUOI = new Set(["my grandmother", "my parents", "my aunt"]);
const thuong = (s) => (/^(My|Our|We|They|He|She|The|His|Her)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const cleftCua = (plain, focus, thi) => {
  const p0 = plain.replace(/\.$/, "");
  let rest;
  if (p0.toLowerCase().startsWith(focus.toLowerCase() + " ")) rest = p0.slice(focus.length + 1);
  else { assert.ok(p0.includes(" " + focus), `“${focus}” không có trong câu “${plain}”`); rest = thuong(p0.replace(" " + focus, "")); }
  const noi = NGUOI.has(focus.toLowerCase()) ? ["that", "who"] : ["that"];
  return new Set(noi.map((c) => `It ${thi} ${thuong(focus)} ${c} ${rest}.`));
};
const CLEFT_TF = [{ s: "It was my grandmother who taught me how to cook fish soup.", plain: "My grandmother taught me how to cook fish soup.", focus: "My grandmother", thi: "was" },
  { s: "It were my parents that let me travel alone for the first time.", plain: "My parents let me travel alone for the first time.", focus: "My parents", thi: "was" },
  { s: "It is the school library that my brother spends most of his free time.", plain: "My brother spends most of his free time in the school library.", focus: "in the school library", thi: "is" },
  { s: "It was by saving a little every week that I bought my first bike.", plain: "I bought my first bike by saving a little every week.", focus: "by saving a little every week", thi: "was" }];
// Unit 9 (Remember! tr. 102): từ nối theo quan hệ ý và loại cụm theo sau (cả từ nối ngoài khung, dùng làm lựa chọn sai)
const NOI = { "in spite of": ["tương phản", "cụm danh từ"], despite: ["tương phản", "cụm danh từ"], although: ["tương phản", "mệnh đề"], "even though": ["tương phản", "mệnh đề"],
  however: ["tương phản", "câu"], "thanks to": ["nguyên nhân", "cụm danh từ"], "because of": ["nguyên nhân", "cụm danh từ"], because: ["nguyên nhân", "mệnh đề"],
  "as a result": ["kết quả", "câu"], "as a consequence": ["kết quả", "câu"], "in addition to": ["thêm ý", "cụm danh từ"], moreover: ["thêm ý", "câu"],
  "in order to": ["mục đích", "động từ"] };
const noi = (q, y, sau) => { q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có từ nối “${o}” trong NOI: ` + ten.get(q)));
  const d = q.o.filter((o) => NOI[o.toLowerCase()][0] === y && (!sau || NOI[o.toLowerCase()][1] === sau));
  assert.equal(d.length, 1, `đúng một từ nối chỉ quan hệ “${y}”` + (sau ? ` và đứng trước ${sau}` : "") + ": " + ten.get(q)); return d[0]; };
// Everyday English Unit 9 (tr. 107): thất vọng, cảm thông; Unit 10 (tr. 116–117): thích, không thích
const THAT_VONG = /\b(What a (pity|shame)|It's a (pity|shame)|That's (so )?disappointing|How disappointing|That's too bad)\b/;
const CAM_THONG = /\b(I'm (so )?sorry|I (can )?sympathise|That's so sad|I know how it feels)\b/;
const THICH = /\b(I love|I adore|I'm really into|I'm a (big )?fan of|I'm keen on|I'm into)\b/, GHET = /\b(I hate|I don't like|I can't (bear|stand)|I'm not really into|is not my favourite)\b/;
// Unit 10 (Remember! tr. 112): danh từ ghép; số nhiều: thêm -s ở từ sau (danh từ đầu giữ số ít), trừ ngoại lệ của sách (passers-by)
const GHEP = { "passer-by": "danh từ + giới từ", "bike path": "danh từ + danh từ", "clean-up": "động từ + giới từ",
  "recycling bin": "-ing + danh từ", "sea turtle": "danh từ + danh từ", "water bottle": "danh từ + danh từ", "fish pond": "danh từ + danh từ",
  "drinking water": "-ing + danh từ", "fishing boat": "-ing + danh từ" };
const NGOAI_LE = { "passer-by": "passers-by" };
const soNhieu = (g) => { assert.ok(GHEP[g], "chưa có danh từ ghép trong GHEP: " + g); return NGOAI_LE[g] || g + "s"; };
// Cloze: dạng của từ, từ chỉ lượng, so sánh, giới từ, cụm động từ, đại từ ở các chỗ trống (2)–(4)
const LOAI_TU = { awareness: "danh từ", aware: "tính từ", awake: "tính từ", away: "trạng từ",
  whole: "tính từ (the whole + danh từ số ít)", all: "từ chỉ lượng (all the + danh từ)", every: "từ chỉ lượng (every + danh từ, không có the)", totally: "trạng từ",
  almost: "trạng từ (almost all)", most: "từ chỉ lượng (most + danh từ, không đứng trước all)", mostly: "trạng từ (không đứng trước all)", "the most": "so sánh nhất" };
const SO_SANH = { "much less": "much + less (tính từ)", "much fewer": "fewer (danh từ số nhiều)", "very less": "very không đứng trước so sánh hơn", "many less": "many không đứng trước so sánh hơn" };
const KET_QUA = { "so many": "so many + danh từ số nhiều + that (kết quả)", "such many": "sai: such không đứng trước many", "too many": "too many không đi với that chỉ kết quả", "very many": "very many không đi với that chỉ kết quả" };
const DONG_TU_BQT = { dug: "quá khứ đơn", dig: "nguyên thể", digged: "sai: dig là động từ bất quy tắc", digging: "V-ing" };
const CUM_DT = { "put up": "dựng, treo lên chỗ cao", "put off": "hoãn lại", "put on": "mặc vào", "put down": "đặt xuống" };
const DAI_TU = { itself: "phản thân, số ít", it: "tân ngữ", its: "sở hữu", themselves: "phản thân, số nhiều" };
// Cloze: cụm từ cố định ở chỗ trống (1)
const CUM = { "bamboo-hill": ["to make ___ for new rice fields", "space"], "kind-words": ["kept making ___ of his big ears", "fun"], "wild-corner": ["keep an ___ on it", "eye"] };
const motDung = (q, f, at) => { const d = q.o.filter(f); assert.equal(d.length, 1, `đúng một lựa chọn ${at}: ` + ten.get(q) + " → " + d.join(", ")); return d[0]; };
const CHECKS = [
  // Unit 6: to-infinitive clause (chỉ mục đích; sau the only/second/oldest + danh từ)
  { ng: 6, has: "", order: "Lan", right: (q) => { const c = q.o.join(" "); assert.ok(toDung(c) && / to share them /.test(c), "to-infinitive chỉ mục đích"); return null; } },
  { ng: 6, has: "Linh was the only student in our class sang", right: (q) => {
    const c = LOI.exec(q.q)[1], dung = c.replace(" sang ", " to sing ");
    assert.ok(!toDung(c) && toDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "sang"; } },
  { ng: 6, has: DUNG, tf4: "Mr Binh was the oldest artist", right: (q) => q.o.map(toDung) },
  // Unit 7: perfect gerund, perfect participle clause
  { ng: 7, has: "My brother regrets ___ more attention", right: (q) => motDung(q, (o) => /^not having \w+$/.test(o) && perfDung(q.q.replace("___", o)), "là not having + quá khứ phân từ sau regret") },
  { ng: 7, has: "Because Ha had studied French for six years", right: (q) => {
    const m = /^Because (Ha) had (studied) (French for six years), she (applied for a job at a French company)\.$/.exec(GAN.exec(q.q)[1]);
    const want = `Having ${m[2]} ${m[3]}, ${m[1]} ${m[4]}.`; assert.ok(perfDung(want)); return want; } },
  { ng: 7, has: "___ (train) for two years at a nursing school", right: (q) => {
    const want = "Having " + PP.train; assert.ok(/^Write the correct form of the verb in brackets\. ___ \(train\) /.test(q.q) && perfDung(q.q.replace("___ (train)", want)), "việc học xong trước: Having + quá khứ phân từ"); return want; } },
  // Unit 8: câu chẻ
  { ng: 8, has: "It was during the summer holiday that Thu learnt", right: (q) => {
    const c = GAN.exec(q.q)[1], m = /^It was (during the summer holiday) that (Thu learnt to manage her own pocket money)\.$/.exec(c), want = `${m[2]} ${m[1]}.`;
    assert.ok(cleftCua(want, m[1], "was").has(c), "câu chẻ dựng lại từ câu thường"); return want; } },
  { ng: 8, has: DUNG, tf4: "It was my grandmother who", right: (q) => q.o.map((o) => { const c = CLEFT_TF.find((x) => x.s === o); assert.ok(c, "chưa có câu trong CLEFT_TF: " + o); return cleftCua(c.plain, c.focus, c.thi).has(o); }) },
  { ng: 8, has: "", order: "It was", right: (q) => { const c = q.o.join(" "); assert.ok(cleftCua("My aunt showed me how to plan a weekly budget.", "My aunt", "was").has(c) && / who /.test(c), "It was + người + who"); return null; } },
  // Unit 9: từ nối, thất vọng và cảm thông
  { ng: 9, has: "___ the heavy rain, more than two hundred students", right: (q) => { assert.ok(/^___ the heavy rain, /.test(q.q), "mưa to mà vẫn đi: tương phản; the heavy rain là cụm danh từ"); return noi(q, "tương phản", "cụm danh từ"); } },
  { ng: 9, has: "Lan was afraid of the bullies. However,", right: (q) => {
    const m = /^(Lan was afraid of the bullies)\. However, (she reported them to the head teacher)\.$/.exec(GAN.exec(q.q)[1]);
    assert.equal(NOI.however[0], NOI.although[0], "however và although cùng chỉ tương phản"); assert.equal(NOI.although[1], "mệnh đề");
    return `Although ${m[1]}, ${m[2]}.`; } },
  { has: "I didn't get a place in the school football team", right: (q) => {
    assert.ok(/I practised for months, but I didn't get a place/.test(q.q), "Minh tập mấy tháng mà không được chọn: tỏ ra thất vọng và cảm thông");
    return motDung(q, (o) => THAT_VONG.test(o) && CAM_THONG.test(o), "vừa tỏ ra thất vọng vừa cảm thông"); } },
  { ng: 9, has: "Despite she felt nervous", right: (q) => {
    const c = LOI.exec(q.q)[1], dung = c.replace("Despite she", "Although she");
    assert.ok(NOI.despite[1] === "cụm danh từ" && /^Despite she felt /.test(c) && NOI.although[1] === "mệnh đề" && q.x.includes(dung), "despite + mệnh đề sai; sửa bằng although, có trong lời giải");
    return "Despite she"; } },
  { ng: 9, has: "stays up late chatting online. ___,", right: (q) => { assert.ok(/\. ___, he feels tired/.test(q.q), "đứng đầu câu, sau là dấu phẩy; mệt là kết quả của thức khuya"); return noi(q, "kết quả", "câu"); } },
  { ng: 9, has: "", order: "Although", right: (q) => { const c = q.o.join(" "); assert.ok(/^Although the campaign was short, it helped /.test(c) && NOI.although[1] === "mệnh đề", "Although + mệnh đề, mệnh đề chính"); return null; } },
  // Unit 10: danh từ ghép, thích và không thích
  { ng: 10, has: "two ___ (passer-by)", right: (q) => soNhieu("passer-by") },
  { has: "Shall we go camping by the lake", right: (q) => {
    assert.ok(/I've just bought a new tent/.test(q.q), "Nam vừa mua lều: thích");
    return motDung(q, (o) => THICH.test(o) && !GHET.test(o), "là lời nói thích"); } },
  { ng: 10, has: "three new bikes paths along the river", right: (q) => {
    const c = LOI.exec(q.q)[1], dung = c.replace("bikes paths", soNhieu("bike path"));
    assert.ok(q.x.includes(dung), "câu sửa (danh từ đầu giữ số ít) có trong lời giải"); return "bikes paths"; } },
  { ng: 10, has: "took part in a big ___", right: (q) => motDung(q, (o) => GHEP[o] === "động từ + giới từ", "là danh từ ghép động từ + giới từ (số ít sau a)") },
  { has: "Those visitors are carving their names on the old trees", right: (q) => {
    assert.ok(/It damages the trees/.test(q.q), "Thu cho rằng việc đó có hại: không thích");
    q.o.forEach((o) => assert.ok(THICH.test(o) || GHET.test(o), "mọi lựa chọn là lời nói thích, không thích của sách: " + o));
    return motDung(q, (o) => GHET.test(o), "là lời nói không thích"); } },
  { ng: 10, has: DUNG, tf4: "There are two recyclings bins", right: (q) => {
    const T = [["There are two recyclings bins outside our classroom.", "recycling bin", "recyclings bins"], ["We saw three sea turtles near the island.", "sea turtle", "sea turtles"],
      ["Please bring two waters bottles for the trip.", "water bottle", "waters bottles"], ["The village has three new fish ponds.", "fish pond", "fish ponds"]];
    return q.o.map((o) => { const t = T.find((x) => x[0] === o); assert.ok(t && o.includes(t[2]), "chưa có câu trong bảng: " + o); return soNhieu(t[1]) === t[2]; }); } },
  { ng: 10, has: "now have clean ___", right: (q) => motDung(q, (o) => GHEP[o] === "-ing + danh từ", "là danh từ ghép -ing + danh từ (không đếm được)") },
  { has: "What do you enjoy doing when you visit your grandparents' farm?", right: (q) => motDung(q, (o) => /I'm (keen on|really into|into|a (big )?fan of) [a-z]+ing\b/.test(q.q.replace("___", o)), "là lời nói thích, đúng dạng (+ V-ing)") },
  { ng: 10, has: "many ___ (fishing boat)", right: (q) => soNhieu("fishing boat") },
  // Cloze: chỗ trống (1) là cụm từ cố định; chỗ trống khác hỏi điểm ngữ pháp không phải của Units 6–10 (xem đầu file)
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cauTrong(q).includes(cum), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { has: "", p: "bamboo-hill", k: 2, right: (q) => {
    assert.ok(/^They ___ young bamboo along the river one spring morning when they saw the first bird come back/.test(cauTrong(q)), "việc đang làm (trồng tre) thì việc khác xảy ra (thấy con chim đầu tiên về): quá khứ tiếp diễn");
    return motDung(q, (o) => /^(was|were) [a-z]+ing$/.test(o), "là was/were + V-ing (They: were)"); } },
  { has: "", p: "bamboo-hill", k: 3, right: (q) => { assert.ok(/^Today, ___ all the farmers in the village have stopped/.test(cauTrong(q)), "chỗ trống đứng ngay trước all"); q.o.forEach((o) => assert.ok(LOAI_TU[o], "chưa có từ trong LOAI_TU: " + o)); return motDung(q, (o) => LOAI_TU[o] === "trạng từ (almost all)", "đứng trước all"); } },
  { has: "", p: "bamboo-hill", k: 4, right: (q) => { assert.ok(/There are now ___ birds on the hill that visitors come/.test(cauTrong(q)), "nhiều chim đến mức có kết quả (that …), sau chỗ trống là danh từ số nhiều"); q.o.forEach((o) => assert.ok(KET_QUA[o], "chưa có cụm trong KET_QUA: " + o)); return motDung(q, (o) => /^so many \+/.test(KET_QUA[o]), "so many + danh từ số nhiều + that"); } },
  { has: "", p: "kind-words", k: 2, right: (q) => { assert.ok(/raise ___ of body shaming/.test(cauTrong(q)), "sau raise cần danh từ"); return motDung(q, (o) => LOAI_TU[o] === "danh từ", "là danh từ"); } },
  { has: "", p: "kind-words", k: 3, right: (q) => { assert.ok(/made him feel ___ lonely\./.test(cauTrong(q)), "sau chỗ trống là tính từ lonely"); q.o.forEach((o) => assert.ok(SO_SANH[o], "chưa có cụm trong SO_SANH: " + o)); return motDung(q, (o) => SO_SANH[o] === "much + less (tính từ)", "much less + tính từ"); } },
  { has: "", p: "kind-words", k: 4, right: (q) => { assert.ok(/and the ___ school watched it/.test(cauTrong(q)), "giữa the và danh từ số ít school"); q.o.forEach((o) => assert.ok(LOAI_TU[o], "chưa có từ trong LOAI_TU: " + o)); return motDung(q, (o) => /^tính từ \(the whole/.test(LOAI_TU[o]), "the whole + danh từ số ít"); } },
  { has: "", p: "wild-corner", k: 2, right: (q) => { assert.ok(/^We ___ a small pond in the middle of the garden and planted/.test(cauTrong(q)) && /Two years ago, our biology club turned/.test(psgCua(q).text), "việc làm vườn hai năm trước (turned, planted): quá khứ đơn"); q.o.forEach((o) => assert.ok(DONG_TU_BQT[o], "chưa có dạng trong DONG_TU_BQT: " + o)); return motDung(q, (o) => DONG_TU_BQT[o] === "quá khứ đơn", "là quá khứ đơn của dig"); } },
  { has: "", p: "wild-corner", k: 3, right: (q) => { assert.ok(/We also ___ a small wooden box in an old tree so that birds have a safe place/.test(cauTrong(q)), "treo hộp lên cây cho chim ngủ"); q.o.forEach((o) => assert.ok(CUM_DT[o], "chưa có cụm động từ trong CUM_DT: " + o)); return motDung(q, (o) => /chỗ cao/.test(CUM_DT[o]), "nghĩa là treo, dựng lên chỗ cao"); } },
  { has: "", p: "wild-corner", k: 4, right: (q) => { assert.ok(/the garden can look after ___ most of the time/.test(cauTrong(q)), "khu vườn tự chăm mình: chủ ngữ và tân ngữ là một (số ít)"); q.o.forEach((o) => assert.ok(DAI_TU[o], "chưa có từ trong DAI_TU: " + o)); return motDung(q, (o) => DAI_TU[o] === "phản thân, số ít", "đại từ phản thân số ít"); } },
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
// câu không nhắc tên di sản thế giới ở Việt Nam viết khác sách (như tests/ta11-gk2.js, DI_SAN)
const DI_SAN = { "Imperial Citadel of Thang Long": 2010, "Hoi An Ancient Town": 1999 };
kho.flatMap((q) => [q.q, q.x].concat(q.o || [], q.ans || [])).concat(Object.values(PSG).map((ps) => ps.text)).forEach((s) => s.split(/\n|(?<=[.!?])\s+/).forEach((c) => {
  if (/Thang Long|Hoi An|Trang An|Ha Long|Hue Imperial/.test(c)) {
    const t = Object.keys(DI_SAN).filter((x) => c.includes(x));
    assert.equal(t.length, 1, `tên di sản phải viết đúng như sách (${Object.keys(DI_SAN).join(", ")}): “${c}”`);
    (c.match(/\b(19|20)\d\d\b/g) || []).forEach((y) => assert.equal(+y, DI_SAN[t[0]], `năm ${y} không đúng với ${t[0]} theo sách: “${c}”`));
  }
}));
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 6: ["performing arts", "trending", "harsh"], 7: ["vocational", "mechanic", "bachelor's degree"], 8: ["rice cooker", "money-management skills", "combine"],
  9: ["victim", "stand up to", "offensive", "poverty", "ashamed", "self-confidence"], 10: ["habitat", "mammals", "native", "fauna", "delta", "conservation"] };
const GOC = { mammals: "mammal" }; // chữ tìm trong trang sách
// đáp án câu từ vựng của Unit 6–8 khác đáp án câu từ vựng của kho giữa kì II (cùng chủ đề)
const TU_TRUOC = { 6: ["historic", "restore", "monument", "appreciate", "crowdfunding", "limestone"], 7: ["apprenticeship", "qualifications", "brochure", "doctorate", "academic", "institutions"],
  8: ["trust", "self-motivated", "life skills", "get around", "carry out", "time-management"] };
[6, 7, 8].forEach((u) => TU[u].forEach((t) => assert.ok(!TU_TRUOC[u].includes(t), `từ “${t}” đã là đáp án câu từ vựng Unit ${u} của kho giữa kì II`)));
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
  const khac = KHAC11.concat(BANKS.filter((b) => /^ta11-gk2-/.test(b.id))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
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
   Như tests/ta10-ck2.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô), trừ câu của hai đoạn đọc khác nhau (đáp án
   Cloze, Reading chỉ dò ở câu cùng đoạn và câu không có đoạn đọc; đề “Ôn chủ đề” Reading, Cloze dò thêm cả đoạn khác cùng chủ đề), và mọi
   cặp câu cùng chủ đề của kho này với kho giữa kì II (đề “Ôn chủ đề” rút chung Pronunciation, Unit 6–8, Cloze, Reading). Chữ cần dò của
   đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP) thì cụm gồm
   đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các
   chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác và chỗ trọng âm của nó ở
   lời giải câu khác. Chữ của câu kia: đề bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu
   này); lựa chọn sai của câu trắc nghiệm không tính (Rút ra N25; tests/soat-nhap.js tính cả). Đáp án không lặp từ (trừ từ ngữ pháp) của
   chính đề bài câu có chỗ trống, không tính chữ trong ngoặc và lời nói trực tiếp ‘…’ (Rút ra N12, N8-ck2-ta (6)). Lời dặn chuẩn (TU_CHUNG)
   cũng là chữ cùng hiện. */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "however therefore otherwise unless until whether despite although besides").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noiTu = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const chuCua = (q, coDoan) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], coDoan && q.p ? [psgCua(q).text] : []);
// lời dặn chuẩn, câu hỏi chung: không tính khi so chuỗi với sách, kho khác, câu gần trùng (sách và các kho khác cũng dùng)
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text. Choose the best option for each numbered blank.", "Read the text again. Is each sentence true or false?",
  "Choose the best option for blank", "Which part of the sentence is wrong?", "Choose the sentence closest in meaning:", "Put the words in the correct order.",
  "Is each sentence grammatically correct?", "Write the correct form of the word in brackets.", "Write the correct form of the verb in brackets.",
  "Choose the word with a different stress pattern.", "Which word is stressed on the first syllable?", "Which word is stressed on the second syllable?",
  "Which word has the sound", "Which word has the ending -ed pronounced", "Which word has the ending -s pronounced"];
// cungHien(a, b): hai câu có thể hiện cùng lúc; khacDoan: đáp án Cloze, Reading dò cả câu, đoạn đọc của đoạn khác (đề “Ôn chủ đề”)
const doLo = (qs, tenCau, cungHien = () => true, khacDoan = false) => {
  const ra = [];
  qs.forEach((q) => {
    if (q.type !== "mc" && q.type !== "fill") return;
    const A = q.type === "mc" ? q.o[0] : q.ans[0], raw = tu(A), w = raw.map(goc1), sai = q.type === "mc" ? q.o.slice(1).map(noiTu) : [];
    let can;
    if (raw.length === 1 && NGU_PHAP.has(raw[0]) && /___/.test(q.q + (q.p ? psgCua(q).text : ""))) {
      const cau = q.p && /blank \(\d\)/.test(q.q) ? cauTrong(q) : q.q;
      const sauCho = tu(cau.split("___")[1] || ""), them = sauCho.slice(0, XAC_DINH.has(sauCho[0]) || ["you", "your"].includes(sauCho[0]) ? 2 : 1);
      can = [w.concat(them.map(goc1)).join(" ")];
    } else can = w.length >= 4 ? [...new Set(w.slice(0, -2).map((_, i) => w.slice(i, i + 3).join(" ")))].filter((c) => !sai.some((s) => s.includes(" " + c + " "))) : [w.join(" ")];
    // (trừ câu hội thoại có chỗ trống là cả lời đáp: lời đáp nhắc lại chữ của câu hỏi, như các lựa chọn sai)
    if (/___/.test(q.q) && !/“___/.test(q.q) && !DOAN.includes(q.topic) && q.topic !== "Pronunciation" && tenCau(q) && ten.has(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ").replace(/‘[^’]*’/g, " ")).map(goc1));
      raw.filter((x) => !NGU_PHAP.has(x)).map(goc1).filter((x) => de.has(x)).forEach((x) => ra.push(`${tenCau(q)} (chính đề bài): ${x}`));
    }
    qs.forEach((p2) => {
      if (p2 === q || !cungHien(q, p2)) return;
      // đáp án Cloze dò ở câu không có đoạn đọc và câu cùng đoạn; đáp án Reading chỉ dò ở câu cùng đoạn (đề “Ôn chủ đề”: cả đoạn khác)
      if (!khacDoan && ((q.p && p2.p && (q.p !== p2.p || psgCua(q) !== psgCua(p2))) || (q.topic === "Reading" && (p2.p !== q.p || psgCua(p2) !== psgCua(q))))) return;
      if (q.topic === "Pronunciation") {
        if (p2.topic === "Pronunciation") can.filter((c) => noiTu(chuCua(p2, false).join(" | ")).includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
        if (AT[A] && p2.x.includes(danh(A))) ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${danh(A)}`);
        return;
      }
      const T = chuCua(p2, p2.p !== q.p || psgCua(p2) !== psgCua(q)).map(noiTu).join("|");
      can.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
    // lời dặn chuẩn hiện cùng mọi câu
    const LD = noiTu(TU_CHUNG.join(" | "));
    if (q.topic !== "Pronunciation") can.filter((c) => LD.includes(" " + c + " ")).forEach((c) => ra.push(`lời dặn → ${tenCau(q)}: ${c}`));
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q)).concat(TOPICS.flatMap((t) => doLo(kho.filter((q) => q.topic === t), (q) => ten.get(q), () => true, DOAN.includes(t))));
const loDung = [...new Set(lo)];
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng hiện (xem tay):\n" + loDung.join("\n"));
// đã xem tay: không lộ thật.
const DA_XEM = [];
assert.deepEqual(loDung.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề” Pronunciation, Unit 6–8, Cloze, Reading: câu cùng chủ đề của kho giữa kì II; không trùng đáp án, chuỗi 6 từ của đề bài; dò
// lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenTruoc.get(q);
const CHU_DE_CHUNG = ["Pronunciation", 6, 7, 8, "Cloze", "Reading"].map((u) => (typeof u === "number" ? `Unit ${u} · ${UNITS[u]}` : u));
const truocCD = TRUOC.map((x) => x.q).filter((q) => CHU_DE_CHUNG.includes(q.topic));
assert.deepEqual([...new Set(truocCD.map((q) => q.topic))].sort(), CHU_DE_CHUNG.slice().sort(), "kho giữa kì II có đủ các chủ đề chung");
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  const cap6 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean), r = []; for (let i = 0; i + 6 <= w.length; i++) { const c = w.slice(i, i + 6); if (!c.includes("|")) r.push(c.join(" ")); } return r; };
  kho.forEach((q) => {
    const a = daAn(q), cung = truocCD.filter((o) => o.topic === q.topic);
    if (a !== null) cung.forEach((o) => assert.ok(goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenTruoc.get(o)} cùng chủ đề`));
    if (DOAN.includes(q.topic)) return;
    const c6 = new Set(cap6(q.q));
    cung.forEach((o) => cap6(o.q).filter((c) => c6.has(c)).forEach((c) => assert.fail(`${ten.get(q)}: đề bài có chuỗi 6 từ “${c}” trùng đề bài ${tenTruoc.get(o)} cùng chủ đề`)));
  });
}
const loCD = CHU_DE_CHUNG.flatMap((t) => doLo(kho.concat(truocCD).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), DOAN.includes(t))).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho giữa kì II đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("A dry desert is not a good ___"), e = cauCua("Whales and dolphins live in the sea");
  const gia = Object.assign({}, e, { x: e.x + " The sea is their habitat." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: habitat$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("___ the heavy rain"), gia2 = Object.assign({}, e, { x: e.x + " In spite of the cold water, they swim far." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: in spit of$/.test(s)), "bộ dò phải bắt được đáp án ba từ ở lời giải câu khác (đã bỏ đuôi: spite → spit)");
  const f = PRON.find((q) => q.o[0] === "attack"), g = PRON.find((q) => q.o[0] === "tropical");
  const gia3 = Object.assign({}, g, { x: g.x + " Compare atˈtack." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được chỗ trọng âm của đáp án câu phát âm");
  const r = kho.find((q) => q.p === "bee-garden" && q.lv === 3), tr = truocCD.find((q) => q.topic === "Reading" && q.type === "mc");
  const gia4 = Object.assign({}, tr, { x: tr.x + " It changed the way he thinks about insects." });
  PSG_TRUOC.set(gia4, PSG_TRUOC.get(tr));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: it chang the$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 10, 12 (10-ta.js, 12-ta.js) và các kho Tiếng Anh 11 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
{
  const khac = BANKS.filter((b) => b.file === "10-ta.js" || b.file === "12-ta.js" || b.file === "11-ta.js" && !/^ta11-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 10-ta.js, 12-ta.js, các kho Tiếng Anh 11 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 10, 12 hay kho Tiếng Anh 11 khác");
}

/* ---------- sách: tên Unit, khung Remember!, Everyday English, từ của Unit, từ đã học, không chép sách, nếu có OnUp-Book ---------- */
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
  // trang của từng Unit (Contents: Unit 6 tr. 66, Unit 7 tr. 76, Unit 8 tr. 86, Review 3 tr. 96, Unit 9 tr. 100, Unit 10 tr. 110, Review 4
  // tr. 120, Glossary tr. 124); Glossary Units 1–5 tr. 124–128 (chữ OCR của Glossary lẫn cột); từ Glossary của Unit 6–10 (tr. 128–131) chép ở
  // GLOSS, đọc ở ảnh page-130 đến page-133 (chữ OCR của Glossary Units 9–10 mất nhiều mục)
  const BAT_DAU = { 6: 66, 7: 76, 8: 86, 9: 100, 10: 110, 11: 120 }, HET_REVIEW4 = 124;
  const GLOSSARY = [124, 125, 126, 127, 128].map((t) => trang[t] || "").join(" ");
  const GLOSS = { 6: "ancient appreciate citadel complex crowdfunding fine folk harsh heritage historic historical imperial landscape limestone monument performing arts preserve restore state temple trending valley",
    7: "academic apprenticeship bachelor's degree brochure doctorate entrance exam formal graduation higher education institution manage master's degree mechanic professional qualification school-leaver sixth-form college vocational school",
    8: "achieve carry out combine come up with confidence confident deal with decision-making skills get around get into the habit of independence independent learner learning goal life skill make use of manage measure money-management skills motivate remove responsibility responsible rice cooker self-motivated self-study time-management skills",
    9: "admit alcohol anxiety ashamed awareness body shaming bully campaign crime cyberbullying depression hang out lie make fun of obey offensive overpopulation peer pressure physical poverty self-confidence skip stand up to struggle the odd one out the poverty line verbal victim violent",
    10: "biodiversity conservation coral reef delta destroy ecosystem endangered fauna flora food chain green habitat living things mammal national park native natural resources pangolin resource species tropical forest wildlife" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f11), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(`UNIT${u}:${t}`.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
  });
  [9, 10].forEach((u) => GLOSS[u].split(" ").filter((w) => w.length > 3 && !/^(shaming|line|things|resources|park|reef|chain|forest)$/.test(w)).forEach((w) =>
    assert.ok(new RegExp(w.replace(/(e|y)$/, "").replace(/[-']/g, "\\W?"), "i").test(trangDen(BAT_DAU[u], BAT_DAU[+u + 1]) + trang[130] + trang[131]), `từ Glossary “${w}” không có trong trang của Unit ${u} và Glossary`)));
  assert.ok(mucLuc.includes("| 96 | page-098 | Review 3 |") && mucLuc.includes("| 120 | page-122 | Review 4 |"), "mục lục ghi Review 3 trang in 96, Review 4 trang in 120");
  // khung Remember! và Everyday English có các điểm được hỏi
  // (so sau khi bỏ mọi dấu cách, dấu câu: chữ OCR đọc “As a consequence” thành “Asa consequence”, “really into” thành “redlly into”)
  {
    const g = (x) => x.toLowerCase().replace(/[^a-z]+/g, ""), s = g(trangDen(100, 124));
    ["Moreover", "In addition", "Despite", "However", "Because of", "As a result", "As a consequence", "Therefore"].forEach((c) => assert.ok(s.includes(g(c)), `khung từ nối tr. 102 có “${c}”`));
    ["compound noun", "washing machine", "passers-by", "car parks"].forEach((c) => assert.ok(s.includes(g(c)), `khung danh từ ghép tr. 112 có “${c}”`));
    ["What a pity", "sympathise", "That's too bad", "sorry to hear"].forEach((c) => assert.ok(s.includes(g(c)), `khung Everyday English tr. 107 có “${c}”`));
    ["keen on", "can't bear", "fan of", "adore", "lly into"].forEach((c) => assert.ok(s.includes(g(c)), `khung Everyday English tr. 117 có “${c}”`));
  }
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–10 và các trang lớp 11 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS
  // của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 4. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "thu lan linh hung phong thao ha hoa mai nam hanh khanh quan binh trang lien tuan minh hien mekong viet".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb infinitive participle gerund gerunds cleft syllable syllables stressed stress voiced voiceless focus passive perfect past base compound preposition plural singular reflexive".split(" ");
  // (bỏ đuôi sở hữu 's: bachelor's degree của Glossary là từ bachelor)
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "").replace(/'s$/, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-([4-9]|10)[\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY + " " + [6, 7, 8, 9, 10].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW4, 10) }; [6, 7, 8, 9, 10].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", spoke: "speak", wrote: "write", got: "get", grew: "grow", taught: "teach",
    said: "say", won: "win", thought: "think", felt: "feel", read: "read", given: "give", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose",
    told: "tell", lent: "lend", met: "meet", left: "leave", taken: "take", done: "do", kept: "keep", paid: "pay", brought: "bring", ran: "run", burnt: "burn", known: "know", learnt: "learn",
    spent: "spend", sang: "sing", heard: "hear", seen: "see", bought: "buy", risen: "rise", dug: "dig", fit: "fit" };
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
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, khung Remember! và Everyday English, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta11-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + " câu, ngắn nhất ở " + ngan + "/" + mc.length + ".");
console.log("TA11 CK2 OK");
