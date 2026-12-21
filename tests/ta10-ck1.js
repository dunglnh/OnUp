// Kiểm tra ngân hàng Tiếng Anh 10 cuối kì I của Phiên N10-ck1-ta (data/banks/10-ta.js, ta10-ck1-*), theo mẫu tests/ta10-ck2.js,
// tests/ta10-gk2.js, tests/ta12-ck1.js và các ý chung của nhóm “Trước 20/1/2027: lớp 10, cuối kì I” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng). Ma trận [Biết, Hiểu, Vận dụng]
// 10 – 8 – 7 trên Pronunciation, Unit 1–5 (tên theo Contents), Cloze, Reading; Unit 4–5 là trọng tâm (nhiều câu hơn mỗi Unit 1–3).
// Hai đề cố định đúng ma trận; câu riêng chia theo RIENG để Unit nào cũng có từ 10 câu ngay trong kho (chưa kho nào có Units 1–5; chữ
// chủ đề Unit 1–3 để kho giữa kì I lớp 10 dùng lại). Pronunciation, Cloze, Reading cùng chữ chủ đề với kho giữa kì II, cuối năm
// (ta10-gk2-*, ta10-ck2-*): đề “Ôn chủ đề” rút chung.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation (Book map tr. 4): cụm phụ âm /br/, /kr/, /tr/ (Unit 1), /kl/, /pl/, /ɡr/, /pr/ (Unit 2): phiên âm CMU chép ở CMU, đúng một
//   lựa chọn có cụm đó, lời giải gọi tên cụm đầu từ của mọi lựa chọn; trọng âm từ hai âm tiết (Unit 3, khung tr. 29: danh từ, tính từ nhấn
//   âm tiết đầu, động từ nhấn âm tiết thứ hai), từ hai âm tiết cùng cách viết (Unit 4, khung tr. 43: danh từ nhấn âm tiết đầu, động từ nhấn
//   âm tiết thứ hai; loại từ đọc từ chữ đứng trước, LOAI_TRUOC), danh từ ba âm tiết (Unit 5): âm tiết và trọng âm ở AT, so với CMU; mỗi
//   câu một bộ từ riêng, không dùng từ của bài luyện âm Units 1–5, Review 1–2 (SACH_AM), lựa chọn không trùng lựa chọn câu Pronunciation
//   của kho giữa kì II, cuối năm, đáp án không trùng đáp án câu Pronunciation của kho nào khác.
// - Unit 1 (Remember! tr. 10): hiện tại đơn (thói quen), hiện tại tiếp diễn (đang diễn ra lúc nói), động từ trạng thái không dùng ở thể
//   tiếp diễn: htDung (dấu hiệu, chia theo chủ ngữ); bày tỏ ý kiến theo khung tr. 15 (Y_KIEN).
// - Unit 2 (tr. 20–21): will (quyết định lúc nói), be going to (dự định có trước, dự đoán có căn cứ): tlCan; bị động: bdDung (be + quá khứ
//   phân từ, PP), bdCua dựng câu bị động từ câu chủ động; hỏi và cho lời khuyên theo khung tr. 25 (HOI_KHUYEN, KHUYEN).
// - Unit 3 (tr. 30): câu ghép với and, but, or, so (GHEP: quan hệ ý); to-infinitive, bare infinitive sau các động từ của khung (dtDung);
//   gợi ý và đáp lời gợi ý theo khung tr. 34 (GOI_Y, DAP_GOI_Y).
// - Unit 4 (tr. 43–44): quá khứ tiếp diễn (việc dài đang diễn ra) với while, quá khứ đơn (việc ngắn xen vào) với when: qkDung; tính từ
//   -ed/-ing (edIng), -ful/-less (HAU_TO); bày tỏ cảm xúc theo khung tr. 49 (CAM_XUC).
// - Unit 5 (tr. 54): hiện tại hoàn thành với since, since then, just; quá khứ đơn với ago (hthtDung); danh động từ, to-infinitive sau các
//   động từ của khung (dtDung: avoid, enjoy, finish + V-ing; want, decide, allow + to-infinitive; It's + tính từ + to-infinitive); yêu cầu
//   và đáp lời theo khung tr. 59 (YEU_CAU).
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM), dạng của từ ở (2) (LOAI_TU), ở (3) từ nối theo quan hệ ý và loại cụm theo sau (NOI)
//   hay quá khứ tiếp diễn sau while (đoạn của Đề 2); điểm ngữ pháp của chỗ trống không là điểm của câu Unit cùng đề (Rút ra RS11, DIEM).
// Câu từ vựng: đáp án là từ của Unit trong TU (mỗi từ đúng một câu, chỉ ở ô Biết; có trong trang của đúng Unit cộng Glossary, GLOSS chép
// từ ảnh page-125 đến page-128), ô rút 2 câu không lấy đáp án câu này làm lựa chọn sai của câu kia; đáp án các câu ngữ pháp cùng Unit khác nhau.
// Rồi kiểm tra ma trận, đoạn điền (mỗi phần một đoạn 3 câu mức 1-2-3, 70–150 từ), bài đọc (mỗi phần một đoạn 3 câu mức 1-2-3: mc, tf4, mc;
// dài hơn mọi bài đọc của các kho lớp 9, không quá 280 từ), dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp; 3 câu điền, 3 câu
// sắp xếp, 3 câu tìm lỗi, 3 câu viết lại câu), độ dài đáp án, chữ của nhãn chủ đề như tests/ta10-ck2.js; note (X86: một đến ba câu) ghi
// Units 1–5, nhiều câu Units 4–5, không câu nghe, nhắc trường chỉ kiểm tra một phần, không nói đề chung của Sở; ba mã gắn vào ck1-l10 và
// phạm vi Tiếng Anh của kì thi là Units 1–5, trọng tâm Units 4–5; rút thử 400 lần và với lịch sử đã làm hết từng đề; dò lộ đáp án giữa
// mọi cặp câu của kho (DA_XEM) và giữa câu cùng chủ đề của kho này với kho giữa kì II, cuối năm (đề “Ôn chủ đề”; Cloze, Reading dò cả đoạn
// khác; DA_XEM_CHU_DE); bộ dò tự thử với câu cố ý viết sai. Câu chủ đề chung không trùng đáp án, chuỗi 6 từ của đề bài câu cùng chủ đề
// của hai kho đó; đề bài không trùng, không gần trùng câu của 9-ta.js, 11-ta.js, 12-ta.js và các kho Tiếng Anh 10 khác. Có sách ở
// ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 1) và Contents; khung Remember!,
// Everyday English, khung luyện âm có các điểm được hỏi; từ của câu từ vựng có trong trang của đúng Unit (cộng GLOSS); từ đã học (câu của
// Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N, cộng GLOSS của Unit 1 đến Unit N; câu Pronunciation,
// Cloze, Reading đến hết Review 2; DO_HOC=1 in hết từ chưa học); mọi trường chữ không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn
// (DO_SACH=1 in chuỗi 6 từ) hay câu của các kho khác (DO_KHO=1 in chuỗi 5 từ và câu gần trùng). DO_LO=1 in dòng dò lộ để xem tay.
// Chạy: node tests/ta10-ck1.js → in TA10 CK1 OK.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const S = { de1: "ta10-ck1-de1", de2: "ta10-ck1-de2", pool: "ta10-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "10-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 1–5/.test(b.note), b.id + ": note ghi phạm vi Units 1–5");
  assert.ok(/more questions on Units 4–5/.test(b.note), b.id + ": note ghi trọng tâm Units 4–5");
  assert.ok(/covers only some of these units/.test(b.note), b.id + ": note nhắc trường chỉ kiểm tra một phần");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 10 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation|easy|medium|hard|\d+ questions/.test(b.note), b.id + ": lời dặn không ghi lời giải, số câu từng mức (UX24, X86)");
  assert.ok(b.note.split(/(?<=\.)\s+/).length <= 3, b.id + ": lời dặn một đến ba câu (X86)");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta10-ck1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l10");
  assert.ok(ck1 && ck1.grades.includes(10), "có kì thi ck1-l10 của khối 10");
  Object.values(S).forEach((id) => assert.ok(ck1.banks.includes(id), "ck1-l10 gắn " + id));
  assert.ok(/Tiếng Anh: Units 1–5, trọng tâm Units 4–5\./.test(ck1.scope), "phạm vi Tiếng Anh của ck1-l10: Units 1–5, trọng tâm Units 4–5");
}
// kho giữa kì II, cuối năm (làm trước, cùng file): chủ đề chung, đề “Ôn chủ đề” rút chung
const TRUOC = BANKS.filter((b) => /^ta10-(gk2|ck2)-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 150, "có kho Tiếng Anh 10 giữa kì II, cuối năm");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });
// kho khác cùng file làm sau kho này (chưa có): so như hai kho đó
const KHAC10 = BANKS.filter((b) => b.file === "10-ta.js" && !/^ta10-(gk2|ck2|ck1)-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 1: "Family Life", 2: "Humans and the Environment", 3: "Music", 4: "For a Better Community", 5: "Inventions" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Cloze", "Reading"]), "chủ đề: Pronunciation, Unit 1–5 theo Contents, Cloze, Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// trọng tâm Units 4–5: mỗi Unit 4, 5 nhiều câu hơn mỗi Unit 1–3
{
  const so = (u) => sum(M[`Unit ${u} · ${UNITS[u]}`]);
  [4, 5].forEach((u) => [1, 2, 3].forEach((v) => assert.ok(so(u) > so(v), `Unit ${u} nhiều câu hơn Unit ${v} (trọng tâm)`)));
}
// hai đề cố định đúng ma trận; câu riêng: Unit 1–3 mỗi Unit 4 câu, Unit 4–5 mỗi Unit 2 câu (để Unit nào cũng có 10 câu), Pronunciation 3,
// một đoạn điền, một bài đọc
const RIENG = { Pronunciation: [2, 1, 0], [`Unit 1 · ${UNITS[1]}`]: [1, 2, 1], [`Unit 2 · ${UNITS[2]}`]: [1, 2, 1], [`Unit 3 · ${UNITS[3]}`]: [1, 2, 1],
  [`Unit 4 · ${UNITS[4]}`]: [1, 0, 1], [`Unit 5 · ${UNITS[5]}`]: [1, 1, 0], Cloze: [1, 1, 1], Reading: [1, 1, 1] };
const NGUON = [[kho.filter((q) => q.src === S.de1), "Đề 1", M], [kho.filter((q) => q.src === S.de2), "Đề 2", M], [rieng, "câu riêng", RIENG]];
NGUON.forEach(([d, at, mt]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(mt).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${at}: đúng ${mt === M ? "ma trận" : "RIENG"} ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối (Quy định chung, ý “Chủ đề đủ câu”): Unit 1–5 ngay trong kho này
TOPICS.forEach((t) => {
  const c = kho.filter((q) => q.topic === t && q.type !== "essay").length + TRUOC.filter(({ q }) => q.topic === t && q.type !== "essay").length;
  assert.ok(c >= 10, `chủ đề ${t}: ${c} câu chấm tự động, dưới 10`);
});
[1, 2, 3, 4, 5].forEach((u) => assert.ok(kho.filter((q) => unitOf(q) === u).length >= 10, `Unit ${u}: dưới 10 câu ngay trong kho (chưa kho nào có Unit này)`));

/* ---------- đoạn điền (Cloze) và bài đọc (Reading) ---------- */
const LD_CLOZE = "Read the text. Choose the best option for each numbered blank.", LD_READ = "Read the text. Then answer the questions.";
const DOAN = ["Cloze", "Reading"];
assert.ok(kho.filter((q) => DOAN.includes(q.topic)).every((q) => q.p) && kho.filter((q) => !DOAN.includes(q.topic)).every((q) => !q.p), "chỉ câu Cloze, Reading có đoạn đọc");
const soTu = (s) => String(s).split(/\s+/).filter(Boolean).length;
const dai9 = Math.max(...BANKS.filter((b) => /^ta9-/.test(b.id) && b.passages).flatMap((b) => Object.values(b.passages).map((ps) => soTu(ps.text))));
[S.de1, S.de2, S.pool].forEach((id) => DOAN.forEach((t) => {
  const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
  assert.equal(ps.length, 1, `${id}: đúng một đoạn ${t}`);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], `${id}: đoạn ${t} 3 câu mức 1-2-3`);
}));
const ID_KHAC = new Set(KHAC10.concat(BANKS.filter((b) => /^ta10-(gk2|ck2)-/.test(b.id))).filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id), w = soTu(ps.text);
  assert.ok(!ID_KHAC.has(id), "mã đoạn trùng mã đoạn của kho khác cùng file: " + id);
  assert.equal(qs.length, 3, "đoạn " + id + " có 3 câu");
  if (qs[0].topic === "Cloze") {
    assert.equal(ps.title, LD_CLOZE, "lời dặn của đoạn điền " + id);
    assert.deepEqual(ps.text.match(/\(\d\) ___/g), ["(1) ___", "(2) ___", "(3) ___"], `đoạn điền ${id}: chỗ trống (1)–(3) theo thứ tự`);
    qs.forEach((q, i) => { assert.equal(q.q, `Choose the best option for blank (${i + 1}).`, `đoạn điền ${id}: câu ${i + 1} hỏi chỗ trống (${i + 1})`); assert.equal(q.type, "mc"); });
    assert.ok(w >= 70 && w <= 150, `đoạn điền ${id}: ${w} từ (70–150)`);
  } else {
    assert.equal(ps.title, LD_READ, "lời dặn của bài đọc " + id);
    assert.ok(!/___/.test(ps.text), "bài đọc không có chỗ trống: " + id);
    assert.deepEqual(qs.map((q) => q.type), ["mc", "tf4", "mc"], `bài đọc ${id}: câu chi tiết, đúng/sai 4 ý, câu suy luận`);
    assert.ok(w > dai9 && w <= 280, `bài đọc ${id}: ${w} từ, phải dài hơn mọi bài đọc của các kho lớp 9 (${dai9} từ) và không quá 280 từ`);
  }
});
// đoạn đọc về chủ đề của Units 1–5 (gia đình, môi trường, âm nhạc, cộng đồng, phát minh)
Object.entries(PSG).forEach(([id, ps]) => assert.ok(/housework|family|plastic|environment|band|music|songs|volunteer|invention|device/i.test(ps.text), `đoạn ${id}: về chủ đề của Units 1–5`));
// đoạn đọc của một câu (kho này hay hai kho trước), câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_TRUOC.get(q));
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return psgCua(q).text.split(/\n|(?<=[.!?'])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 10”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, điền, sắp xếp (không có câu nghe, câu tự luận)");
assert.ok(kho.filter((q) => q.type === "fill").length >= 3, "có ít nhất 3 câu điền");
assert.ok(kho.filter((q) => q.type === "order").length >= 3, "có ít nhất 3 câu sắp xếp");
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/, GOP_CAU = /^Choose the sentence that best combines the two sentences: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có ít nhất 3 câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q) || GOP_CAU.test(q.q)).length >= 3, "có ít nhất 3 câu chọn câu đồng nghĩa, câu nối hai câu (viết lại câu)");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta10-ck2.js, tests/soat-nhap.js)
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
// câu sắp xếp: lời dặn, ít nhất 6 mảnh, mảnh đầu viết hoa, mảnh cuối có dấu chấm, các mảnh khác viết thường (trừ đại từ I), lời giải ghi lại cả câu
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.equal(q.q, "Put the words in the correct order.", "lời dặn câu sắp xếp: " + ten.get(q));
  assert.ok(q.o.length >= 6, "câu sắp xếp có ít nhất 6 mảnh (Rút ra N8-gk1-ta): " + ten.get(q));
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^([a-z]|I\b)/.test(o)), "chỉ mảnh đầu viết hoa: " + ten.get(q));
  assert.ok(/\.$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn (dạng của từ, của động từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|verb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: cụm phụ âm (Unit 1–2), trọng âm (Unit 3–5) ---------- */
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet), mọi cách đọc
const CMU = { crocodile: "K R AA1 K AH0 D AY2 L", glove: "G L AH1 V", proud: "P R AW1 D", flight: "F L AY1 T", greet: "G R IY1 T",
  plenty: "P L EH1 N T IY0 | P L EH1 N IY0", brave: "B R EY1 V", climate: "K L AY1 M AH0 T | K L AY1 M IH0 T", trousers: "T R AW1 Z ER0 Z",
  blouse: "B L AW1 S", dress: "D R EH1 S", skirt: "S K ER1 T", plane: "P L EY1 N", grass: "G R AE1 S", cross: "K R AO1 S", block: "B L AA1 K",
  explain: "IH0 K S P L EY1 N", dancer: "D AE1 N S ER0", rhythm: "R IH1 DH AH0 M", famous: "F EY1 M AH0 S",
  potato: "P AH0 T EY1 T OW2", battery: "B AE1 T ER0 IY0", factory: "F AE1 K T ER0 IY0", hospital: "HH AA1 S P IH2 T AH0 L",
  update: "AH0 P D EY1 T | AH1 P D EY2 T", survey: "S ER0 V EY1 | S ER1 V EY2", transport: "T R AE0 N S P AO1 R T | T R AE1 N S P AO0 R T",
  progress: "P R AA1 G R EH2 S | P R AH0 G R EH1 S | P R OW0 G R EH1 S" };
const cachDoc = (w) => { assert.ok(CMU[w], "chưa có phiên âm CMU của " + w); return CMU[w].split(" | ").map((c) => c.split(" ").map((x) => x.replace(/\d$/, ""))); };
// cụm phụ âm (Book map tr. 4: Unit 1 /br/, /kr/, /tr/; Unit 2 /kl/, /pl/, /ɡr/, /pr/) và cụm đầu từ của các lựa chọn sai
const CUM_PA = { br: "B R", kr: "K R", tr: "T R", kl: "K L", pl: "P L", ɡr: "G R", pr: "P R", ɡl: "G L", fl: "F L", bl: "B L", dr: "D R", sk: "S K" };
const CUM_UNIT = { br: 1, kr: 1, tr: 1, kl: 2, pl: 2, ɡr: 2, pr: 2 };
const coCum = (w, cum) => cachDoc(w).some((c) => (" " + c.join(" ") + " ").includes(" " + CUM_PA[cum] + " "));
const cumDau = (w) => { const c = cachDoc(w)[0].slice(0, 2).join(" "); const k = Object.keys(CUM_PA).find((x) => CUM_PA[x] === c); assert.ok(k, `chưa có tên cụm đầu từ của “${w}” (${c})`); return k; };
// âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm), theo cách đọc Anh – Anh; loại từ của từ hai âm tiết (khung tr. 29)
const AT = { explain: "ex|plain:2", dancer: "dan|cer:1", rhythm: "rhy|thm:1", famous: "fa|mous:1",
  potato: "po|ta|to:2", battery: "bat|ter|y:1", factory: "fac|to|ry:1", hospital: "hos|pi|tal:1" };
const LOAI2 = { explain: "verb", dancer: "noun", rhythm: "noun", famous: "adjective" };
const DANH3 = new Set(["potato", "battery", "factory", "hospital"]);
// từ hai âm tiết cùng cách viết (khung tr. 43): danh từ nhấn âm tiết đầu, động từ nhấn âm tiết thứ hai; loại từ đọc từ chữ đứng trước
const CUNG_VIET = new Set(["update", "survey", "transport", "progress"]);
const LOAI_TRUOC = { please: "verb", to: "verb", will: "verb", can: "verb", a: "noun", an: "noun", the: "noun", our: "noun", public: "noun", my: "noun", their: "noun" };
// từ của bài luyện âm Units 1–5 (tr. 9, 19, 29, 43, 53) và Review 2 (tr. 62): không dùng lại
const SACH_AM = ("breadwinner crash track breakfast crane tree free brown cream train brush trash brain bread create tread " +
  "club please green practise clean place group present class play ground protect classrooms pleased created plot playground practising presentation protection " +
  "singer programme common careful relax perform attract decide artist enjoy friendship latest comments " +
  "record increase export answer picture invention computer holiday century internet family advantage chocolate africa syllable afternoon grandfather tradition " +
  "charity memory telephone benefit").split(" ");
const amTiet = (w) => { const [s, k] = AT[w].split(":"); return { parts: s.split("|"), k: +k }; };
const danh = (w) => { const { parts, k } = amTiet(w); return parts.slice(0, k - 1).join("") + "ˈ" + parts.slice(k - 1).join(""); };
Object.keys(AT).forEach((w) => {
  const { parts, k } = amTiet(w);
  assert.equal(parts.join(""), w, "âm tiết ghép lại thành từ: " + w);
  CMU[w].split(" | ").forEach((c) => {
    const v = c.split(" ").filter((x) => /\d$/.test(x));
    assert.equal(v.length, parts.length, `số âm tiết của “${w}” khác từ điển CMU (${c})`);
    assert.equal(v.findIndex((x) => /1$/.test(x)) + 1, k, `trọng âm chính của “${w}” khác từ điển CMU (${c})`);
  });
});
// luật của khung tr. 29 đúng với từng từ hai âm tiết đã chọn
Object.entries(LOAI2).forEach(([w, l]) => assert.equal(amTiet(w).k, l === "verb" ? 2 : 1, `“${w}” (${l}): khung tr. 29 nói ${l === "verb" ? "động từ nhấn âm tiết thứ hai" : "danh từ, tính từ nhấn âm tiết đầu"}`));
// từ cùng cách viết: CMU có cả cách đọc nhấn âm tiết đầu (danh từ) và nhấn âm tiết thứ hai (động từ)
const nhanThu = (c) => c.split(" ").filter((x) => /\d$/.test(x)).findIndex((x) => /1$/.test(x)) + 1;
CUNG_VIET.forEach((w) => [1, 2].forEach((k) => assert.ok(CMU[w].split(" | ").some((c) => nhanThu(c) === k), `CMU không có cách đọc nhấn âm tiết ${k} của “${w}”`)));
const tuPhatAm = new Map();
const tuCua = (q, o) => { const m = /\b([A-Z]{2,})\b/.exec(o); return (m && !/^Which word|^Choose the word/.test(q.q) ? m[1] : o).toLowerCase(); };
PRON.forEach((q) => q.o.forEach((o) => { const w = tuCua(q, o); assert.ok(!tuPhatAm.has(w), `từ “${w}” đã dùng ở ${tuPhatAm.get(w)}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(w, ten.get(q)); }));
// lựa chọn không trùng lựa chọn câu Pronunciation của kho giữa kì II, cuối năm
const luaChonPron = new Map();
TRUOC.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => q.o.forEach((o) => luaChonPron.set(o.toLowerCase(), tenTruoc.get(q))));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta10-ck1-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const AM = /^Which word has the sound \/([^/]+)\/\?$/, KHAC_NHAN = "Choose the word with a different stress pattern.", HOA = "In which sentence is the word in capital letters stressed on the second syllable?";
const loaiPA = new Map(), unitPA = new Set();
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => {
    assert.ok(!luaChonPron.has(o.toLowerCase()), `lựa chọn “${o}” đã dùng ở ${luaChonPron.get(o.toLowerCase())}: ` + ten.get(q));
    assert.ok(!SACH_AM.includes(tuCua(q, o)), `“${o}” là từ của bài luyện âm của sách: ` + ten.get(q));
  });
  const am = AM.exec(q.q);
  if (am) {
    const cum = am[1];
    assert.ok(CUM_UNIT[cum], `cụm /${cum}/ không có trong Book map Units 1–2: ` + ten.get(q));
    assert.deepEqual(q.o.filter((o) => coCum(o, cum)), [q.o[0]], `đúng một lựa chọn có cụm /${cum}/: ` + ten.get(q));
    // lời giải gọi tên cụm đầu từ của mọi lựa chọn
    q.o.forEach((o) => assert.ok(q.x.includes("/" + cumDau(o)) && new RegExp("\\b" + o + "\\b", "i").test(q.x), `lời giải gọi tên cụm /${cumDau(o)}/ của “${o}”: ` + ten.get(q)));
    loaiPA.set(q, "cụm phụ âm"); unitPA.add(CUM_UNIT[cum]);
  } else if (q.q === KHAC_NHAN) {
    q.o.forEach((o) => assert.ok(AT[o], `chưa có âm tiết, trọng âm của “${o}” trong AT: ` + ten.get(q)));
    const so = new Set(q.o.map((o) => amTiet(o).parts.length));
    assert.equal(so.size, 1, "bốn từ cùng số âm tiết: " + ten.get(q));
    const k = q.o.map((o) => amTiet(o).k), khac = q.o.filter((o, i) => k.filter((x) => x === k[i]).length === 1);
    assert.deepEqual(khac, [q.o[0]], "đúng một từ có trọng âm khác ba từ kia: " + ten.get(q));
    q.o.forEach((o) => assert.ok(q.x.includes(danh(o)), `lời giải ghi dấu trọng âm của “${o}” (${danh(o)}): ` + ten.get(q)));
    if ([...so][0] === 2) { q.o.forEach((o) => assert.ok(LOAI2[o], `chưa có loại từ của “${o}”: ` + ten.get(q))); unitPA.add(3); loaiPA.set(q, "trọng âm"); }
    else { assert.equal([...so][0], 3); q.o.forEach((o) => assert.ok(DANH3.has(o), `“${o}” không phải danh từ ba âm tiết (Unit 5): ` + ten.get(q))); unitPA.add(5); loaiPA.set(q, "trọng âm"); }
  } else if (q.q === HOA) {
    const nhan = q.o.map((o) => {
      const m = /(\w+) ([A-Z]{2,})\b/.exec(o); assert.ok(m, "mỗi câu có một từ viết hoa: " + o);
      const w = m[2].toLowerCase(), l = LOAI_TRUOC[m[1].toLowerCase()];
      assert.ok(CUNG_VIET.has(w), `“${w}” chưa có trong CUNG_VIET: ` + ten.get(q)); assert.ok(l, `chưa có loại từ sau “${m[1]}”: ` + o);
      assert.ok(new RegExp(`\\b${w}\\b[^.]*\\b${l}s?\\b|\\b${l}s?\\b[^.]*\\b${w}\\b`, "i").test(q.x), `lời giải gọi tên loại từ (${l}) của “${w}”: ` + ten.get(q));
      return l === "verb" ? 2 : 1;
    });
    assert.deepEqual(q.o.filter((o, i) => nhan[i] === 2), [q.o[0]], "đúng một câu có từ viết hoa nhấn âm tiết thứ hai: " + ten.get(q));
    loaiPA.set(q, "trọng âm"); unitPA.add(4);
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  n++;
});
NGUON.slice(0, 2).forEach(([d, at]) => {
  const qs = d.filter((q) => q.topic === "Pronunciation");
  assert.deepEqual(qs.map((q) => loaiPA.get(q)), ["cụm phụ âm", "trọng âm"], at + ": câu Biết hỏi cụm phụ âm (Unit 1–2), câu Hiểu hỏi trọng âm (Unit 3–5)");
});
assert.deepEqual([...unitPA].sort(), [1, 2, 3, 4, 5], "câu Pronunciation của kho có đủ phần ngữ âm của Units 1–5");

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q) + " → " + d.join(" | ")); return d[0]; };
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
// chủ ngữ: ngôi thứ ba số ít (3), số nhiều hay you, we, they (n), I (1)
const CHU = { i: "1", we: "n", you: "n", they: "n", he: "3", she: "3", it: "3", dad: "3", "my parents": "n", "my grandfather": "3", "my older brother": "3",
  "the baby": "3", "my father": "3", "my brother": "3", "my little sister": "3", "my grandmother": "3", "my uncle": "3", "the volunteers": "n",
  "the children": "n", "old newspapers": "n", "more than 300 trees": "n", "these shopping bags": "n", "our posters": "n", "the rubbish": "3",
  "the plastic bottles from our school": "n", "students": "n", "tom": "3", "the bus": "3", "a reporter": "3", "my phone": "3" };
// chủ ngữ ngay trước vị trí i (bỏ qua trạng từ tần suất: My father usually does …)
const TRANG = new Set(["usually", "always", "often", "sometimes", "never", "just"]);
const chuTruoc = (w, i) => { while (i > 0 && TRANG.has(w[i - 1])) i--; for (let k = Math.min(i, 6); k >= 1; k--) { const c = w.slice(i - k, i).join(" "); if (CHU[c]) return CHU[c]; } return null; };
const BE = { "1": "am", "3": "is", n: "are" }, BE_QK = { "1": "was", "3": "was", n: "were" };
// Unit 1 (Remember! tr. 10): dấu hiệu đang diễn ra, thói quen; động từ trạng thái; dạng -s, -ing của các động từ dùng trong kho
const TINH = new Set(["like", "love", "need", "want", "know", "agree"]);
const HT = { listen: ["listens", "listening"], want: ["wants", "wanting"], agree: ["agrees", "agreeing"], feed: ["feeds", "feeding"], do: ["does", "doing"],
  cry: ["cries", "crying"], know: ["knows", "knowing"], clean: ["cleans", "cleaning"], teach: ["teaches", "teaching"], save: ["saves", "saving"] };
const HT_S = new Map(Object.entries(HT).map(([v, [s]]) => [s, v])), HT_ING = new Map(Object.entries(HT).map(([v, [, i]]) => [i, v]));
const DANG_DIEN = /\b(now|right now|at the moment|these days)\b|^(Listen|Look|Please be quiet)!/i, THOI_QUEN = /\b(usually|always|often|every (day|morning|evening|week|month)|twice a week)\b/i;
// hiện tại đơn, hiện tại tiếp diễn đúng luật: mỗi động từ của HT trong câu (chia đúng theo chủ ngữ ngay trước), thì theo dấu hiệu
const htDung = (s) => {
  const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) {
    if (HT_ING.has(w[i]) && ["am", "is", "are"].includes(w[i - 1])) {
      const v = HT_ING.get(w[i]), chu = chuTruoc(w, i - 1); co = true;
      if (!chu || BE[chu] !== w[i - 1] || TINH.has(v) || (THOI_QUEN.test(s) && !DANG_DIEN.test(s))) return false;
    } else if (HT_S.has(w[i]) || (HT[w[i]] && chuTruoc(w, i))) {
      const v = HT_S.get(w[i]) || w[i], chu = chuTruoc(w, i); if (!chu) continue; co = true;
      if ((chu === "3") !== HT_S.has(w[i])) return false;
      if (DANG_DIEN.test(s) && !TINH.has(v) && !THOI_QUEN.test(s)) return false;
    } else if (HT_ING.has(w[i]) && chuTruoc(w, i)) return false;
  }
  return co; };
const chiaHT = (chu, v, thi) => (thi === "tiếp diễn" ? `${BE[CHU[mot(chu)]]} ${HT[v][1]}` : CHU[mot(chu)] === "3" ? HT[v][0] : v);
assert.ok(htDung("Dad is listening to the news now.") && !htDung("Dad listens to the news now.") && !htDung("We are knowing them.") && htDung("My father usually does the shopping.") && !htDung("My father usually is doing the shopping."), "htDung tự thử");
// bày tỏ ý kiến (Unit 1, khung Everyday English tr. 15)
const Y_KIEN = /^(I strongly believe that|I have no doubt that|I'm not sure about that|In my opinion,|To my mind,|I'm sure that|I suppose that)/;
// Unit 2 (tr. 20): will cho quyết định lúc nói, dự đoán theo suy nghĩ; be going to cho dự định có trước, dự đoán theo điều nhìn thấy
const tlCan = (s) => (/^Look\b|\balready\b|\bhave decided\b/.test(s) ? "be going to" : /Don't worry\.|\bI think\b|\bI'm sure\b|\bprobably\b/.test(s) ? "will" : assert.fail("chưa biết dùng will hay be going to: " + s));
const tlDung = (s) => { const t = mot(s); const di = /\b(am|is|are|'m|'re|'s) going to [a-z]+/.test(t), se = /\b(will|'ll) [a-z]+/.test(t); return (di || se) && (tlCan(s) === "be going to" ? di && !se : se && !di); };
// bị động (tr. 21): be (đúng thì, đúng chủ ngữ) + quá khứ phân từ
const PP = { collect: "collected", plant: "planted", make: "made", show: "shown", send: "sent" };
const PP_SET = new Set(Object.values(PP)), GOC_PP = new Set(Object.keys(PP));
const bdDung = (s) => { const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) {
    if (!["am", "is", "are", "was", "were", "be"].includes(w[i])) continue;
    if (GOC_PP.has(w[i + 1]) && !PP_SET.has(w[i + 1])) return false;
    if (!PP_SET.has(w[i + 1])) continue;
    co = true;
    if (w[i] === "be" && w[i - 1] !== "will" && w.slice(i - 3, i).join(" ") !== "going to") return false;
    if (w[i] !== "be") { const chu = chuTruoc(w, i); if (!chu || ![BE[chu], BE_QK[chu]].includes(w[i])) return false;
      if (/\b(last|ago|yesterday)\b/i.test(s) !== ["was", "were"].includes(w[i])) return false; }
  }
  // thiếu be: chủ ngữ + quá khứ phân từ + cụm sau (Old newspapers collected in …)
  if (w.some((x, i) => PP_SET.has(x) && chuTruoc(w, i) && !["am", "is", "are", "was", "were", "be"].includes(w[i - 1]))) return false;
  return co; };
assert.ok(bdDung("Old newspapers are collected every month.") && !bdDung("Old newspapers are collect every month.") && !bdDung("Old newspapers collected every month.") && bdDung("The plastic bottles from our school will be sent next week."), "bdDung tự thử");
// dựng câu bị động hiện tại đơn từ câu chủ động “<chủ ngữ> <động từ> <tân ngữ> <phần sau>.”: tân ngữ thành chủ ngữ, người làm sau by
const bdCua = (chu, v, tan, sau) => `${hoa(tan)} ${BE[CHU[mot(tan)]]} ${PP[v]} by ${mot(chu)} ${sau}.`;
// hỏi và cho lời khuyên (Unit 2, khung tr. 25)
const HOI_KHUYEN = /\b(What should I do|What do you advise me to do|Do you have any suggestions for me|What would you do if you were me|Can you give me some advice)\b/;
const KHUYEN = /^(You should|I think you should|I advise you to|How about|If I were you, I would|If I were you, I'd|My advice would be to)\b/;
// Unit 3 (tr. 30): câu ghép nối hai mệnh đề độc lập bằng and, but, or, so
const GHEP = { and: "thêm ý", but: "tương phản", or: "lựa chọn", so: "kết quả", because: "nguyên nhân" };
// to-infinitive, bare infinitive (tr. 30), danh động từ, to-infinitive (tr. 54): động từ đứng trước và tân ngữ (nếu có)
const TO_V = { decide: 0, expect: 0, plan: 0, want: 0, promise: 0, agree: 0, hope: 0, hesitate: 0, ask: 1, allow: 1 }, BARE = { make: 1, let: 1, hear: 1, notice: 1 }, GER = { avoid: 0, enjoy: 0, finish: 0 };
const DT = { promised: "promise", allowed: "allow", allow: "allow", made: "make", make: "make", let: "let", avoid: "avoid", enjoys: "enjoy", enjoy: "enjoy", finished: "finish", ask: "ask" };
const TAN = new Set(["us", "me", "him", "her", "them", "you"]);
const NGUYEN = new Set(["release", "use", "practise", "look", "learn", "build", "take", "sing"]);
const dtDung = (s) => { const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) {
    const v = DT[w[i]]; if (!v) continue;
    let j = i + 1;
    if ((TO_V[v] === 1 || BARE[v] === 1) && TAN.has(w[j])) j++; else if (BARE[v] === 1 || TO_V[v] === 1) { while (j < w.length && !["to"].includes(w[j]) && !NGUYEN.has(w[j]) && !/ing$/.test(w[j]) && j < i + 4) j++; }
    co = true;
    if (v in TO_V) { if (w[j] !== "to" || !NGUYEN.has(w[j + 1])) return false; }
    else if (v in BARE) { if (!NGUYEN.has(w[j])) return false; }
    else if (v in GER) { if (!/ing$/.test(w[j]) || w[j - 1] === "to") return false; }
  }
  if (/\bit's (useful|fun|easy|important|interesting|difficult|convenient) /.test(mot(s))) { co = true; if (!/\bit's [a-z]+ to [a-z]+/.test(mot(s))) return false; }
  return co; };
assert.ok(dtDung("They let us use it.") && !dtDung("They let us to use it.") && !dtDung("We avoid to look at it.") && dtDung("We enjoy taking photos.") && !dtDung("She promised release it.") && dtDung("It's useful to learn English."), "dtDung tự thử");
// gợi ý và đáp lời gợi ý (Unit 3, khung tr. 34)
const GOI_Y = /^(How about|Shall we|Let's|Why don't we|What about)\b/, DAP_GOI_Y = /^(Sounds great|That's a great idea|That's a good idea|I'd love to|Great idea)\b/;
// Unit 4 (Remember! tr. 44): việc dài đang diễn ra ở quá khứ tiếp diễn, việc ngắn xen vào ở quá khứ đơn; while + việc dài, when + việc ngắn
const QK_ING = new Set(["painting", "arriving", "cleaning", "waiting", "reading", "ringing", "practising", "breaking", "playing"]);
const QK_DON = new Set(["painted", "came", "started", "arrived", "rang", "broke", "practised", "went"]);
const thiQK = (c) => { const w = tuOf(c);
  for (let i = 0; i < w.length; i++) { if (["was", "were"].includes(w[i]) && QK_ING.has(w[i + 1])) return "tiếp diễn"; if (["was", "were"].includes(w[i]) && /^[a-z]+$/.test(w[i + 1] || "") && ["arrive", "come", "ring"].includes(w[i + 1])) return "sai"; }
  return w.some((x) => QK_DON.has(x)) ? "đơn" : null; };
const qkDung = (s) => {
  const t = s.replace(/\.$/, ""); let m;
  if ((m = /^(When|While) ([^,]+), (.+)$/.exec(t))) return m[1] === "While" ? thiQK(m[2]) === "tiếp diễn" && thiQK(m[3]) === "đơn" : thiQK(m[2]) === "đơn" && thiQK(m[3]) === "tiếp diễn";
  if ((m = /^(.+?) (when|while) (.+)$/.exec(t))) return m[2] === "while" ? thiQK(m[3]) === "tiếp diễn" && thiQK(m[1]) === "đơn" : thiQK(m[3]) === "đơn" && thiQK(m[1]) === "tiếp diễn";
  return false; };
assert.ok(qkDung("I was reading when she called.".replace("called", "came")) && qkDung("While I was reading, she came.") && !qkDung("I was reading when she was coming.") && !qkDung("While I read, she came."), "qkDung tự thử");
// tính từ -ed (người có cảm xúc), -ing (vật, việc gây ra cảm xúc); -ful (có), -less (không có) (tr. 43)
const ED_ING = { excited: "ed", exciting: "ing" };
const NGUOI = new Set(["children", "we", "i", "they", "volunteers"]);
const edIng = (s) => { const w = tuOf(s);
  for (let i = 0; i < w.length; i++) { if (!ED_ING[w[i]]) continue; let j = i - 1; while (["very", "so", "a", "little"].includes(w[j])) j--;
    if (["felt", "feel", "feels"].includes(w[j]) && NGUOI.has(w[j - 1])) return ED_ING[w[i]] === "ed"; }
  return null; };
const HAU_TO = { help: { ful: "helpful", less: "helpless" } };
// bày tỏ cảm xúc (Unit 4, khung tr. 49)
const CAM_XUC = /^(To be honest, )?I('m| feel| felt| am| was) (a little( bit)? |very |so )?(excited|confused|confident|pleased|stressed|disappointed|upset|happy|grateful|nervous)\b/;
// Unit 5 (Remember! tr. 54): hiện tại hoàn thành với since, since then, just; quá khứ đơn với ago
const HTHT = /\b(has|have) (used|bought|made|just finished)\b/;
const hthtDung = (s) => s.replace(/\.$/, "").split(/, and /).every((c) => (/\bago\b/.test(c) ? !HTHT.test(c) : /\bsince\b/.test(c) ? HTHT.test(c) : true));
assert.ok(!hthtDung("He has bought it two years ago.") && hthtDung("He bought it two years ago, and he has made toys since then."), "hthtDung tự thử");
// yêu cầu và đáp lời (Unit 5, khung tr. 59)
const YEU_CAU = /^(Can you please recommend|Can you let me know about|Can you tell me( more)? about|Please let me know|I want to know about|I would like to know about)\b/;
// Cloze: cụm từ cố định ở chỗ trống (1); dạng của từ ở (2); từ nối ở (3): quan hệ ý và loại cụm theo sau
const CUM = { "family-jobs": ["___ the table before every meal", "set"], "school-band": ["___ first in a music competition", "came"], "refill-shop": ["___ away plastic bags", "throw"] };
const LOAI_TU = { responsible: "tính từ", responsibility: "danh từ", responsibilities: "danh từ", respond: "động từ", popular: "tính từ", popularity: "danh từ",
  popularly: "trạng từ", populate: "động từ", successful: "tính từ", success: "danh từ", successfully: "trạng từ", succeed: "động từ" };
const NOI = { "because of": ["nguyên nhân", "cụm danh từ"], because: ["nguyên nhân", "mệnh đề"], although: ["tương phản", "mệnh đề"], unless: ["điều kiện phủ định", "mệnh đề"],
  "in spite of": ["tương phản", "cụm danh từ"], "thanks to": ["nguyên nhân", "cụm danh từ"], "instead of": ["thay thế", "V-ing"], "in order to": ["mục đích", "động từ nguyên thể"],
  "so that": ["mục đích", "mệnh đề"] };
const noi = (q, y, sau) => { q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có từ nối “${o}” trong NOI: ` + ten.get(q)));
  return motLuaChon(q, (o) => NOI[o.toLowerCase()][0] === y && NOI[o.toLowerCase()][1] === sau); };
const tron = (q) => q.q.replace(/^Write the correct form of the (word|verb) in brackets\. /, "");
const CHECKS = [
  // Unit 1: hiện tại đơn, hiện tại tiếp diễn; bày tỏ ý kiến
  { ng: 1, diem: "ht", has: "Please be quiet! Dad ___ to the news", right: (q) => { assert.ok(DANG_DIEN.test(q.q)); return motLuaChon(q, (o) => htDung(q.q.replace("___", o))); } },
  { ng: 1, diem: "ht", has: "My little sister is wanting a new bike", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("is wanting", chiaHT("my little sister", "want", "đơn"));
    assert.ok(!htDung(c) && htDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải: " + dung); return "is wanting"; } },
  { ng: 1, diem: "ht", has: "My parents ___ that everyone", right: (q) => { const want = chiaHT("my parents", "agree", "đơn"); assert.ok(TINH.has("agree") && htDung(q.q.replace("___", want))); q.o.filter((o) => o !== want).forEach((o) => assert.ok(!htDung(q.q.replace("___", o)), "lựa chọn sai sai luật: " + o)); return want; } },
  { ng: 1, diem: "ht", has: DUNG, tf4: "My father usually does the washing-up", right: (q) => q.o.map(htDung) },
  { has: "Do you think teenagers should learn to cook?", right: (q) => motLuaChon(q, (o) => Y_KIEN.test(o)) },
  { ng: 1, diem: "ht", has: "and he ___ (feed) the chickens", right: (q) => { assert.ok(THOI_QUEN.test(q.q) && /\bloves\b/.test(q.q), "thói quen ở hiện tại (every evening; loves neo ở hiện tại, không đọc thành quá khứ)"); const want = chiaHT("he", "feed", "đơn"); assert.ok(htDung(tron(q).replace("___ (feed)", want))); return want; } },
  { ng: 1, diem: "ht", has: "", order: "My older brother", right: (q) => { const c = q.o.join(" "); assert.ok(htDung(c) && c.includes(chiaHT("my older brother", "teach", "tiếp diễn")), "hiện tại tiếp diễn với at the moment"); return null; } },
  // Unit 2: will, be going to; bị động; hỏi và cho lời khuyên
  { ng: 2, diem: "tl", has: "Look at all that litter on the beach!", right: (q) => { assert.equal(tlCan(q.q), "be going to"); return motLuaChon(q, (o) => o === `${BE[CHU["the volunteers"]]} going to`); } },
  { ng: 2, diem: "bd", has: "Students collect old newspapers in our school every month.", right: (q) => {
    const m = /^(Students) (collect) (old newspapers) (in our school every month)\.$/.exec(GAN.exec(q.q)[1]), want = bdCua(m[1], m[2], m[3], m[4]);
    assert.ok(bdDung(want)); q.o.filter((o) => o !== want).forEach((o) => assert.ok(!bdDung(o), "lựa chọn sai sai luật: " + o)); return want; } },
  { has: "What should I do first?", right: (q) => { assert.ok(HOI_KHUYEN.test(q.q), "Nam hỏi lời khuyên bằng câu của khung tr. 25"); return motLuaChon(q, (o) => KHUYEN.test(o)); } },
  { ng: 2, diem: "bd", has: "", order: "The plastic bottles from our school", right: (q) => { const c = q.o.join(" "); assert.ok(bdDung(c) && / will be sent /.test(c) && /next week\.$/.test(c), "bị động với will: will + be + quá khứ phân từ"); return null; } },
  { ng: 2, diem: "tl", has: "I've forgotten my pen.", right: (q) => { const c = /Nam: “([^”]+)”/.exec(q.q)[1]; assert.equal(tlCan(c), "will"); return motLuaChon(q, (o) => tlDung(c.replace("___", o)) && /^I'll /.test(o)); } },
  { ng: 2, diem: "bd", has: "more than 300 trees ___ (plant)", right: (q) => { const want = `${BE_QK[CHU["more than 300 trees"]]} ${PP.plant}`; assert.ok(bdDung(tron(q).replace("___ (plant)", want)) && !bdDung(tron(q).replace("___ (plant)", "are planted"))); return want; } },
  { ng: 2, diem: "bd", has: DUNG, tf4: "These shopping bags are made", right: (q) => q.o.map((o) => (/going to|will (?!be)/.test(o) ? tlDung(o) : bdDung(o))) },
  // Unit 3: câu ghép; to-infinitive, bare infinitive; gợi ý, đáp lời gợi ý
  { ng: 3, diem: "dt", has: "made the whole choir to practise", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("to practise", "practise"); assert.ok(!dtDung(c) && dtDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "to practise"; } },
  { has: "The music festival in the park starts tomorrow evening.", right: (q) => { assert.ok(DAP_GOI_Y.test(/Mai: “([^”]+)”/.exec(q.q)[1]), "Mai đáp lời gợi ý bằng câu của khung tr. 34"); return motLuaChon(q, (o) => GOI_Y.test(o)); } },
  { ng: 3, diem: "ghep", has: "plays the violin very well, ___ she has never had", right: (q) => { q.o.forEach((o) => assert.ok(GHEP[o], "chưa có quan hệ ý của " + o)); return motLuaChon(q, (o) => GHEP[o] === "tương phản"); } },
  { ng: 3, diem: "dt", has: "Our music teacher said that we could use the drums", right: (q) => {
    const c = GAN.exec(q.q)[1], want = c.replace("said that we could use", "let us use"); assert.ok(dtDung(want), "let + tân ngữ + V (nguyên thể không to)");
    q.o.filter((o) => o !== want).forEach((o) => assert.ok(!dtDung(o) || !/ let /.test(o), "lựa chọn sai sai luật hay khác nghĩa (made: bắt phải làm): " + o)); return want; } },
  { ng: 3, diem: "dt", has: "The singer promised ___", right: (q) => motLuaChon(q, (o) => dtDung(q.q.replace("___", o))) },
  { has: "Let's make a short music video", right: (q) => { assert.ok(GOI_Y.test(/Ann: “([^”]+)”/.exec(q.q)[1]), "Ann gợi ý bằng Let's (khung tr. 34)"); return motLuaChon(q, (o) => DAP_GOI_Y.test(o)); } },
  { ng: 3, diem: "ghep", has: "", order: "The outdoor stage", right: (q) => { const c = q.o.join(" "), m = /^([A-Z][^,]+), (and|but|or|so) ([a-z].+)\.$/.exec(c); assert.ok(m, "hai mệnh đề độc lập nối bằng and, but, or, so");
    assert.equal(GHEP[m[2]], "kết quả", "mệnh đề sau là kết quả của mệnh đề trước"); assert.ok(/ was wet /.test(" " + m[1] + " ") && /^the band played /.test(m[3]), "mỗi vế có chủ ngữ và động từ"); return null; } },
  // Unit 4: quá khứ đơn, quá khứ tiếp diễn với when, while; tính từ -ful, -ed/-ing; bày tỏ cảm xúc
  { ng: 4, diem: "hau-to", has: "___ (help) advice", right: (q) => { assert.ok(/___ \(help\) advice\b/.test(q.q), "trước danh từ advice: tính từ; lời khuyên có ích: -ful (có)"); return HAU_TO.help.ful; } },
  { ng: 4, diem: "qk", has: "We were painting the walls of the community centre. A reporter arrived", right: (q) => {
    const [s1, s2] = GOP_CAU.exec(q.q)[1].split(/(?<=\.) /), want = `${s1.replace(/\.$/, "")} when ${s2[0].toLowerCase()}${s2.slice(1)}`;
    assert.ok(qkDung(want), "việc dài (were painting) ở quá khứ tiếp diễn, việc ngắn (arrived) ở quá khứ đơn sau when");
    q.o.filter((o) => o !== want).forEach((o) => assert.ok(!qkDung(o) || !/were painting/.test(o), "lựa chọn sai sai luật hay đổi việc dài, việc ngắn: " + o)); return want; } },
  { has: "How did you feel on your first day as a volunteer?", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!CAM_XUC.test(o), "lựa chọn sai không bày tỏ cảm xúc của người nói: " + o)); return motLuaChon(q, (o) => CAM_XUC.test(o)); } },
  { ng: 4, diem: "hau-to", has: "The children felt very exciting", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("very exciting", "very excited"); assert.ok(edIng(c) === false && edIng(dung) === true && q.x.includes(dung), "người có cảm xúc: tính từ -ed"); return "very exciting"; } },
  { ng: 4, diem: "qk", has: DUNG, tf4: "While we were cleaning the park", right: (q) => q.o.map(qkDung) },
  // Unit 5: hiện tại hoàn thành; danh động từ, to-infinitive; yêu cầu, đáp lời
  { ng: 5, diem: "htht", has: "My grandmother ___ an e-reader since", right: (q) => { const want = `${CHU["my grandmother"] === "3" ? "has" : "have"} used`; assert.ok(hthtDung(q.q.replace("___", want))); return motLuaChon(q, (o) => o === want && hthtDung(q.q.replace("___", o))); } },
  { ng: 5, diem: "dt", has: DUNG, tf4: "Our teacher doesn't allow us using phones", right: (q) => q.o.map(dtDung) },
  { ng: 5, diem: "dt", has: "My little sister has just finished ___", right: (q) => motLuaChon(q, (o) => dtDung(q.q.replace("___", o))) },
  { ng: 5, diem: "htht", has: "My uncle has bought his first 3D printer two years ago", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("has bought", "bought"); assert.ok(!hthtDung(c) && hthtDung(dung) && q.x.includes(dung.split(", and")[0]), "ago: quá khứ đơn; since then: hiện tại hoàn thành"); return "has bought"; } },
  { has: "Shop assistant: “Certainly.", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!YEU_CAU.test(o), "lựa chọn sai không là lời yêu cầu của khung: " + o)); return motLuaChon(q, (o) => YEU_CAU.test(o)); } },
  // Cloze: chỗ trống (1) là cụm từ cố định; (2) dạng của từ; (3) từ nối
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cauTrong(q).includes(cum), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { has: "", p: "family-jobs", k: 2, right: (q) => { assert.ok(/made me more ___\./.test(cauTrong(q)), "sau more (made me more …): tính từ"); return motLuaChon(q, (o) => LOAI_TU[o] === "tính từ"); } },
  { has: "", p: "family-jobs", k: 3, right: (q) => { assert.ok(/^___ the list, our flat is always tidy/.test(cauTrong(q)), "danh sách là nguyên nhân, theo sau là cụm danh từ"); return noi(q, "nguyên nhân", "cụm danh từ"); } },
  { has: "", p: "school-band", k: 2, right: (q) => { assert.ok(/have become ___ with/.test(cauTrong(q)), "sau have become: tính từ"); return motLuaChon(q, (o) => LOAI_TU[o] === "tính từ"); } },
  { diem: "qk", has: "", p: "school-band", k: 3, right: (q) => { assert.ok(/^While the members ___ a new song, the lights/.test(cauTrong(q)), "việc dài (tập bài) bị việc ngắn (mất điện) xen vào; sau while"); return motLuaChon(q, (o) => qkDung(cauTrong(q).replace("___", o))); } },
  { has: "", p: "refill-shop", k: 2, right: (q) => { assert.ok(/has become so ___ that/.test(cauTrong(q)), "sau become so … that: tính từ"); return motLuaChon(q, (o) => LOAI_TU[o] === "tính từ"); } },
  { has: "", p: "refill-shop", k: 3, right: (q) => { assert.ok(/^___ buying new containers, they wash and reuse old ones/.test(cauTrong(q)), "dùng lại hộp cũ thay cho mua hộp mới; theo sau là V-ing"); return noi(q, "thay thế", "V-ing"); } }
];
const daTinh = new Set(), nguPhap = new Set(), diem = new Map();
CHECKS.forEach((c) => {
  let q;
  if (c.order) { const m = kho.filter((x) => x.type === "order" && x.o[0] === c.order); assert.equal(m.length, 1, "câu sắp xếp mở đầu “" + c.order + "”"); q = m[0]; }
  else if (c.tf4) { const m = kho.filter((x) => x.type === "tf4" && x.q === c.has && x.o[0].startsWith(c.tf4)); assert.equal(m.length, 1, "câu đúng/sai mở đầu “" + c.tf4 + "”"); q = m[0]; }
  else if (c.p) { const m = kho.filter((x) => x.p === c.p && x.q === `Choose the best option for blank (${c.k}).`); assert.equal(m.length, 1, `chỗ trống (${c.k}) của ${c.p}`); q = m[0]; }
  else q = cauCua(c.has);
  const want = c.right(q), at = ten.get(q) + " (" + (c.has || c.order || c.p + " " + c.k) + ")";
  assert.ok(!daTinh.has(q), "hai mục CHECKS cùng một câu: " + at);
  daTinh.add(q); n++;
  if (c.diem) diem.set(q, c.diem);
  if (c.ng) { assert.equal(unitOf(q), c.ng, "câu ngữ pháp đúng chủ đề Unit " + c.ng + ": " + at); nguPhap.add(q); }
  if (want === null) return;
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
});
// điểm ngữ pháp của chỗ trống đoạn điền không là điểm của câu Unit cùng đề, mỗi điểm chỉ hỏi một lần trong chủ đề Cloze của kho (Rút ra RS11)
[S.de1, S.de2, S.pool].forEach((id) => {
  const qs = kho.filter((q) => q.src === id), cl = qs.filter((q) => q.topic === "Cloze" && diem.has(q)).map((q) => diem.get(q));
  cl.forEach((d) => assert.ok(!qs.some((q) => unitOf(q) && diem.get(q) === d), `${id}: đoạn điền hỏi điểm “${d}” mà câu Unit cùng đề cũng hỏi`));
});
{ const cl = kho.filter((q) => q.topic === "Cloze" && diem.has(q)).map((q) => diem.get(q)); assert.equal(new Set(cl).size, cl.length, "điểm ngữ pháp của các chỗ trống đoạn điền trùng nhau"); }
// câu Everyday English đặt đúng Unit theo khung của sách
[[Y_KIEN, 1], [KHUYEN, 2], [GOI_Y, 3], [DAP_GOI_Y, 3], [CAM_XUC, 4], [YEU_CAU, 5]].forEach(([re, u]) => kho.filter((q) => q.type === "mc" && re.test(q.o[0]) && !q.p).forEach((q) => assert.equal(unitOf(q), u, `câu Everyday English của Unit ${u}: ` + ten.get(q))));
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 1: ["breadwinner", "gratitude", "routine"], 2: ["refillable", "appliances", "emissions"], 3: ["eliminated", "upload", "single"],
  4: ["orphanage", "remote", "generous", "boost", "access"], 5: ["laboratory", "install", "driverless", "software", "charge"] };
const GOC = { appliances: "appliance", emissions: "emission", eliminated: "eliminate" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết của Unit chỉ có câu từ vựng; ô rút 2 câu không lấy đáp án câu này làm lựa chọn sai của câu kia; đáp án của các câu ngữ pháp cùng
// Unit khác nhau (mỗi điểm ngữ pháp một đáp án riêng); đáp án câu từ vựng không là lựa chọn sai của câu nào khác trong kho
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  kho.filter((q) => q.topic === t && q.lv > 1).forEach((q) => assert.ok(!tuVung.includes(q), `câu từ vựng chỉ ở ô Biết: ${ten.get(q)}`));
  [1, 2, 3].filter((l) => M[t][l - 1] >= 2).forEach((l) => { const qs = kho.filter((q) => q.topic === t && q.lv === l && q.type === "mc");
    qs.forEach((a) => qs.filter((b) => b !== a).forEach((b) => assert.ok(!b.o.slice(1).some((o) => mot(o) === mot(a.o[0])), `ô (${t}, mức ${l}) rút ${M[t][l - 1]} câu: đáp án của ${ten.get(a)} là lựa chọn sai của ${ten.get(b)}`))); });
  const dap = kho.filter((q) => q.topic === t && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => mot(q.type === "mc" ? q.o[0] : q.ans[0]));
  assert.equal(new Set(dap).size, dap.length, `${t}: đáp án của câu ngữ pháp trùng nhau: ${dap.join(", ")}`);
});
tuVung.forEach((a) => kho.filter((b) => b !== a && b.type === "mc").forEach((b) => assert.ok(!b.o.slice(1).some((o) => mot(o) === mot(a.o[0])), `đáp án “${a.o[0]}” của ${ten.get(a)} là lựa chọn sai của ${ten.get(b)}`)));
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const khac = KHAC10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(khac, TRUOC.map(({ q }) => ({ at: tenTruoc.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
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
   cặp câu cùng chủ đề của kho này với kho giữa kì II, cuối năm (đề “Ôn chủ đề” rút chung Pronunciation, Cloze, Reading). Chữ cần dò của
   đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP) thì cụm gồm
   đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các
   chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác. Chữ của câu kia: đề
   bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu này); lựa chọn sai của câu trắc
   nghiệm không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống, không tính chữ trong ngoặc và
   lời nói trực tiếp ‘…’ (Rút ra N12, N8-ck2-ta (6)). Lời dặn chuẩn (TU_CHUNG) cũng là chữ cùng hiện. */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "however therefore otherwise unless until whether despite although besides").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noiTu = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their"]);
const chuCua = (q, coDoan) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], coDoan && q.p ? [psgCua(q).text] : []);
// lời dặn chuẩn, câu hỏi chung: không tính khi so chuỗi với sách, kho khác, câu gần trùng (sách và các kho khác cũng dùng)
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text. Choose the best option for each numbered blank.", "Read the text again. Is each sentence true or false?",
  "Choose the best option for blank", "Which part of the sentence is wrong?", "Choose the sentence closest in meaning:", "Choose the sentence that best combines the two sentences:",
  "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the word in brackets.", "Write the correct form of the verb in brackets.",
  "Which word has the sound", "Choose the word with a different stress pattern.", "In which sentence is the word in capital letters stressed on the second syllable?"];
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
// đã xem tay: không lộ thật; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia)
const DA_XEM = [
  // dòng của tests/soat-nhap.js: chữ chỉ có ở lựa chọn sai của câu kia (set ở đoạn code-course), từ nối một chữ (because, while) ở lựa chọn,
  // lời giải, đoạn đọc của đoạn khác; bộ dò của script dùng cả chữ sau chỗ trống nên không báo
  "ta10-gk2-ngau-nhien#18 → ta10-ck1-de1#20: set", "ta10-ck1-de1#22 → ta10-gk2-ngau-nhien#20: because",
  "ta10-ck1-de2#20 → ta10-ck2-de1#21: while", "ta10-ck1-de2#21 → ta10-ck2-de1#21: while", "ta10-ck1-de2#22 → ta10-ck2-de1#21: while"];
assert.deepEqual(loDung.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề” Pronunciation, Cloze, Reading: câu cùng chủ đề của kho giữa kì II, cuối năm; không trùng đáp án, chuỗi 6 từ của đề bài; dò
// lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenTruoc.get(q);
const CHU_DE_CHUNG = ["Pronunciation", "Cloze", "Reading"];
const truocCD = TRUOC.map((x) => x.q).filter((q) => CHU_DE_CHUNG.includes(q.topic));
assert.deepEqual([...new Set(truocCD.map((q) => q.topic))].sort(), CHU_DE_CHUNG.slice().sort(), "hai kho trước có đủ các chủ đề chung");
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
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho giữa kì II, cuối năm (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của hai kho trước đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("visit the ___ to play games"), e = cauCua("this ___ village in the mountains");
  const gia = Object.assign({}, e, { x: e.x + " Many children live in an orphanage there." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: orphanag$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("My grandmother ___ an e-reader since"), gia2 = Object.assign({}, e, { x: e.x + " My aunt has used the road for years." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: has used$/.test(s)), "bộ dò phải bắt được đáp án hai từ ở lời giải câu khác");
  const r = kho.find((q) => q.p === "smart-stick" && q.lv === 1), tr = truocCD.find((q) => q.topic === "Reading" && q.type === "mc");
  const gia4 = Object.assign({}, tr, { x: tr.x + " Her grandfather could not go out safely alone." });
  PSG_TRUOC.set(gia4, PSG_TRUOC.get(tr));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: grandfather could not$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 9, 11, 12 (9-ta.js, 11-ta.js, 12-ta.js) và các kho Tiếng Anh 10 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
{
  const khac = BANKS.filter((b) => ["9-ta.js", "11-ta.js", "12-ta.js"].includes(b.file) || b.file === "10-ta.js" && !/^ta10-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 9-ta.js, 11-ta.js, 12-ta.js, các kho Tiếng Anh 10 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 9, 11, 12 hay kho Tiếng Anh 10 khác");
}

/* ---------- sách: tên Unit, khung Remember!, Everyday English, luyện âm, từ của Unit, từ đã học, không chép sách, nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/ta10-ck2.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  // trang của từng Unit (Contents: Unit 1 tr. 8, Unit 2 tr. 18, Unit 3 tr. 28, Review 1 tr. 38, Unit 4 tr. 42, Unit 5 tr. 52, Review 2 tr. 62,
  // Unit 6 tr. 66); từ Glossary của Unit 1–5 (tr. 124–127, chữ OCR lẫn cột) chép từ ảnh page-125 đến page-128 ở GLOSS
  const BAT_DAU = { 1: 8, 2: 18, 3: 28, 4: 42, 5: 52 }, HET = { 1: 18, 2: 28, 3: 38, 4: 52, 5: 62 }, HET_REVIEW2 = 66;
  const GLOSS = { 1: "benefit bond breadwinner character cheer up damage gratitude grocery heavy lifting homemaker laundry manner responsibility routine rubbish spotlessly strengthen support truthful value washing-up",
    2: "adopt appliance awareness calculate carbon footprint chemical eco-friendly electrical emission encourage energy estimate global human issue lifestyle litter material organic public transport refillable resource sustainable",
    3: "bamboo clapper comment competition concert decoration delay eliminate judge live location moon-shaped lute musical instrument participant performance reach single social media talented trumpet upload",
    4: "access announcement boost cheerful community community service confidence confused deliver donate donation generous involved life-saving non-governmental orphanage participate practical raise remote various volunteer",
    5: "3D printing AI artificial intelligence app application apply button charge communicate computer device display driverless e-reader experiment hardware install invention laboratory laptop processor RAM random access memory smartphone software stain storage space store suitable valuable" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f10), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const GLOSS_TRANG = [124, 125, 126, 127].map((t) => trang[t] || "").join(" ");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    // Contents (chữ OCR mất số 1 ở dòng Unit 1)
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
    GLOSS[u].split(" ").filter((w) => w.length > 3 && !/^(lifting|footprint|transport|clapper|instrument|media|service|printing|artificial|intelligence|random|memory|space|shaped|moon)$/.test(w))
      .forEach((w) => assert.ok(new RegExp(w.replace(/(e|y)$/, "").replace(/-/g, "\\W?"), "i").test(trangDen(BAT_DAU[u], HET[u]) + GLOSS_TRANG), `từ Glossary “${w}” có trong trang của Unit ${u} hay Glossary`));
  });
  assert.ok(mucLuc.includes("| 38 | page-039 | Review 1 |") && mucLuc.includes("| 62 | page-063 | Review 2 |") && mucLuc.includes("| 124 | page-125 | Glossary |"), "mục lục ghi Review 1, Review 2, Glossary");
  const chuUnit = (u) => (trangDen(BAT_DAU[u], HET[u]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\|/g, "i").replace(/\s+/g, " ");
  // khung Remember!, Everyday English, khung luyện âm có các điểm được hỏi (chữ OCR; OCR đọc I thành |)
  const CO = { 1: ["/br/", "present simple to talk about habits", "present continuous to talk about things which are happening", "stative verbs", "need, want, know, agree", "i strongly believe that", "in my opinion", "to my mind"],
    2: ["/kl/", "predictions based on what we see or know", "plans which are made at the moment of", "use the passive voice when", "what should", "advise you", "if i were you", "my advice would"],
    3: ["most two-syllable nouns and adjectives have stress on the first syllable", "most two-syllable verbs have stress on the second syllable", "compound sentence consists of two",
      "followed by to-infinitives", "decide, expect", "plan, want, promise", "followed by bare infinitives", "make, let, hear", "how about", "shall", "let's", "sounds great"],
    4: ["nouns are usually stressed on the first syllable", "verbs are usually stressed on the second", "full of or having the qualities of", "without or lacking", "describing how people are made to feel",
      "past continuous for a past action in progress", "past simple for an action which", "to be honest", "excited"],
    5: ["stress in three-syllable nouns", "have / has + past participle", "after verbs such as avoid, enjoy, and finish", "after verbs such as want, decide, and allow", "after adjectives to give opinions", "recommend", "certainly"] };
  Object.entries(CO).forEach(([u, cs]) => cs.forEach((c) => assert.ok(chuUnit(+u).includes(c), `trang Unit ${u} có “${c}”`)));
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N, cộng GLOSS của Unit 1 đến Unit N;
  // câu Pronunciation, Cloze, Reading đến hết Review 2. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "hoa dad mai nam lan minh ann tam thu quan hai nguyen anh mekong tom".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb subject pronoun passive participle syllable syllables stressed stress infinitive gerund continuous stative suffix blend blends consonant".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456789][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + [1, 2, 3, 4, 5].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW2, 5) }; [1, 2, 3, 4, 5].forEach((u) => (HOC[u] = hocDen(HET[u], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", spoke: "speak", wrote: "write", got: "get", grew: "grow", taught: "teach",
    said: "say", won: "win", thought: "think", felt: "feel", read: "read", given: "give", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose",
    told: "tell", lent: "lend", met: "meet", left: "leave", taken: "take", done: "do", kept: "keep", paid: "pay", brought: "bring", ran: "run", fed: "feed", drew: "draw", fell: "fall", rang: "ring", bought: "buy", shown: "show", wore: "wear", forgot: "forget", forgotten: "forget", learnt: "learn", lost: "lose", spent: "spend", heard: "hear" };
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
    // chỉ cách viết đầu của đáp án câu điền, dấu ˈ và phiên âm bỏ trước khi tách từ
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
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, khung Remember!, Everyday English, luyện âm, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta10-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA10 CK1 OK");
