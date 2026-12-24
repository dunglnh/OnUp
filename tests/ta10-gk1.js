// Kiểm tra ngân hàng Tiếng Anh 10 giữa kì I của Phiên N10-gk1-ta (data/banks/10-ta.js, ta10-gk1-*), theo mẫu tests/ta10-ck1.js,
// tests/ta12-gk1.js và các ý chung của nhóm “Trước 20/1/2027: lớp 10, giữa kì I” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng). Ma trận [Biết, Hiểu, Vận dụng]
// 10 – 8 – 7: Pronunciation [1, 1, 0], Unit 1 [3, 1, 1] (một điểm ngữ pháp), Unit 2, Unit 3 [2, 2, 2] (hai điểm ngữ pháp mỗi Unit),
// Cloze, Reading [1, 1, 1]. Hai đề cố định và phần câu riêng đều đúng ma trận. Chữ chủ đề như kho cuối kì I (ta10-ck1-*): đề “Ôn chủ đề”
// rút chung Unit 1–3 với kho đó, Pronunciation, Cloze, Reading với cả kho giữa kì II, cuối năm (ta10-gk2-*, ta10-ck2-*).
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation (Book map tr. 4): cụm phụ âm /br/ (Unit 1), /pr/, /kl/ (Unit 2), ba cụm kho cuối kì I chưa hỏi (hai kho đủ bảy cụm):
//   phiên âm CMU chép ở CMU, đúng một lựa chọn có cụm đó, lời giải gọi tên cụm của mọi lựa chọn; trọng âm từ hai âm tiết (Unit 3, khung
//   tr. 29: danh từ, tính từ nhấn âm tiết đầu, động từ nhấn âm tiết thứ hai; từ ngoài luật ghi ở NGOAI_LE, lời giải nói “is different”):
//   âm tiết và trọng âm ở AT, so với CMU; mỗi câu một bộ từ riêng, không dùng từ của bài luyện âm Units 1–3 (SACH_AM), lựa chọn không
//   trùng lựa chọn câu Pronunciation của ba kho trước, đáp án không trùng đáp án câu Pronunciation của kho nào khác.
// - Unit 1 (Remember! tr. 10): hiện tại đơn (thói quen, nghề nghiệp), hiện tại tiếp diễn (đang diễn ra), động từ trạng thái chỉ ở hiện
//   tại đơn: htDung (dấu hiệu từng mệnh đề, chia theo chủ ngữ); không đồng ý nhẹ nhàng theo khung tr. 15 (KHONG_CHAC).
// - Unit 2 (tr. 20–21): be going to (dự định có trước), will (quyết định lúc nói, điều người nói tin): tlCan; bị động: biDong (be theo số của
//   chủ ngữ và thời gian + quá khứ phân từ, PP), cả be going to be + quá khứ phân từ và câu hỏi bị động; hỏi và cho lời khuyên theo khung
//   tr. 25 (HOI_KHUYEN, KHUYEN); aware → awareness.
// - Unit 3 (tr. 30): câu ghép với and, or, so (GHEP: quan hệ ý; dấu phẩy một mình không nối được hai mệnh đề); to-infinitive, bare
//   infinitive sau các động từ của khung (dtDung); gợi ý, từ chối lời gợi ý (GOI_Y, khung tr. 34; TU_CHOI); perform → performance.
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM), dạng của từ ở (2) (LOAI_TU, so sánh hơn), ở (3) cụm nối nhắc lại ý (NOI), used to,
//   don't have to; điểm của chỗ trống không là điểm của câu Unit cùng đề, không lặp trong chủ đề Cloze của kho (Rút ra RS11, diem).
// - Reading: mỗi đáp án, mỗi ý đúng/sai có câu làm căn cứ trong bài đọc (CAN_CU).
// Câu từ vựng: đáp án là từ của Unit trong TU (mỗi từ đúng một câu, chỉ ở ô Biết; có trong trang của đúng Unit cộng Glossary, GLOSS chép
// từ ảnh page-125, page-126), ô rút từ 2 câu không lấy đáp án câu này làm lựa chọn sai của câu kia; đáp án các câu ngữ pháp cùng Unit của
// kho này và kho cuối kì I khác nhau.
// Rồi kiểm tra ma trận, đoạn điền (mỗi phần một đoạn 3 câu mức 1-2-3, 70–150 từ), bài đọc (mỗi phần một đoạn 3 câu mức 1-2-3: mc, tf4, mc;
// dài hơn mọi bài đọc của các kho lớp 9, không quá 280 từ), dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp; 3 câu điền, 3 câu
// sắp xếp, 3 câu tìm lỗi, 3 câu viết lại câu), độ dài đáp án, chữ của nhãn chủ đề như tests/ta10-ck1.js; note (X86: một đến ba câu) ghi
// Units 1–3, không câu nghe, nhắc trường không kiểm tra đủ ba Unit, không nói đề chung của Sở; ba mã gắn vào gk1-l10 và phạm vi Tiếng Anh
// của kì thi là Units 1–3; rút thử 400 lần và với lịch sử đã làm hết từng đề; dò lộ đáp án giữa mọi cặp câu của kho (DA_XEM) và giữa câu
// cùng chủ đề của kho này với ba kho trước (đề “Ôn chủ đề”; Cloze, Reading dò cả đoạn khác; DA_XEM_CHU_DE); bộ dò tự thử với câu cố ý viết
// sai. Đáp án, chuỗi 6 từ của đề bài không trùng câu cùng chủ đề của ba kho đó; đề bài không trùng, không gần trùng câu của 9-ta.js,
// 11-ta.js, 12-ta.js và các kho Tiếng Anh 10 khác. Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh
// page-N là trang in N − 1) và Contents; khung Remember!, Everyday English, khung luyện âm có các điểm được hỏi; từ của câu từ vựng có trong
// trang của đúng Unit (cộng GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N,
// cộng GLOSS của Unit 1 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 1; DO_HOC=1 in hết từ chưa học); mọi trường chữ không
// có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (DO_SACH=1 in chuỗi 6 từ) hay câu của các kho khác (DO_KHO=1 in chuỗi 5 từ và câu gần
// trùng). DO_LO=1 in dòng dò lộ để xem tay.
// Chạy: node tests/ta10-gk1.js → in TA10 GK1 OK.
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
const S = { de1: "ta10-gk1-de1", de2: "ta10-gk1-de2", pool: "ta10-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho, lời dặn, kì thi ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "10-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 1–3/.test(b.note), b.id + ": note ghi phạm vi Units 1–3");
  assert.ok(/does not cover all three units/.test(b.note), b.id + ": note nhắc trường không kiểm tra đủ ba Unit");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 10 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation|easy|medium|hard|\d+ questions/.test(b.note), b.id + ": lời dặn không ghi lời giải, số câu từng mức (UX24, X86)");
  assert.ok(b.note.split(/(?<=\.)\s+/).length <= 3, b.id + ": lời dặn một đến ba câu (X86)");
});
[d1, d2].forEach((b) => assert.ok(/Review 1/.test(b.note), b.id + ": note ghi Review 1"));
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta10-gk1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l10");
  assert.ok(gk1 && gk1.grades.includes(10), "có kì thi gk1-l10 của khối 10");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l10 gắn " + id));
  assert.ok(/Tiếng Anh: Units 1–3\./.test(gk1.scope), "phạm vi Tiếng Anh của gk1-l10: Units 1–3");
}
// kho cuối kì I, giữa kì II, cuối năm (làm trước, cùng file): câu cùng chủ đề rút chung ở đề “Ôn chủ đề”
const CU = /^ta10-(ck1|gk2|ck2)-/;
const TRUOC = BANKS.filter((b) => CU.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 225, "có kho Tiếng Anh 10 cuối kì I, giữa kì II, cuối năm");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });
const KHAC10 = BANKS.filter((b) => b.file === "10-ta.js" && !/^ta10-gk1-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 1: "Family Life", 2: "Humans and the Environment", 3: "Music" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Cloze", "Reading"]), "chủ đề: Pronunciation, Unit 1–3 theo Contents, Cloze, Reading");
{ const cu = new Set(bank("ta10-ck1-ngau-nhien").questions.map((q) => q.topic)); TOPICS.forEach((t) => assert.ok(cu.has(t), `chữ chủ đề “${t}” có ở kho cuối kì I (không thêm chủ đề mới)`)); }
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// Unit 2, 3 có hai điểm ngữ pháp nên rút nhiều câu Hiểu, Vận dụng hơn Unit 1 (một điểm)
[2, 3].forEach((u) => [1, 2].forEach((k) => assert.ok(M[`Unit ${u} · ${UNITS[u]}`][k] > M[`Unit 1 · ${UNITS[1]}`][k], `Unit ${u} rút nhiều câu mức ${k + 1} hơn Unit 1`)));
const NGUON = [[kho.filter((q) => q.src === S.de1), "Đề 1"], [kho.filter((q) => q.src === S.de2), "Đề 2"], [rieng, "câu riêng"]];
NGUON.forEach(([d, at]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${at}: đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối (Quy định chung, ý “Chủ đề đủ câu”)
TOPICS.forEach((t) => {
  const c = kho.filter((q) => q.topic === t && q.type !== "essay").length + TRUOC.filter(({ q }) => q.topic === t && q.type !== "essay").length;
  assert.ok(c >= 10, `chủ đề ${t}: ${c} câu chấm tự động, dưới 10`);
});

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
const ID_KHAC = new Set(KHAC10.filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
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
// ba bài đọc, ba đoạn điền: mỗi loại đủ ba chủ đề gia đình, môi trường, âm nhạc; đoạn điền và bài đọc cùng đề khác chủ đề
const CHU_DE_DOAN = { "garden-concert": 3, "dad-cooks": 1, "friday-walk": 1, "banner-bags": 2, "bike-library": 2, "station-piano": 3 };
const DAU_CHU_DE = { 1: /family/i, 2: /plastic|rubbish|air/i, 3: /music|song|piano/i };
Object.entries(PSG).forEach(([id, ps]) => { assert.ok(CHU_DE_DOAN[id], "đoạn chưa có trong CHU_DE_DOAN: " + id); assert.ok(DAU_CHU_DE[CHU_DE_DOAN[id]].test(ps.text), `đoạn ${id}: về chủ đề của Unit ${CHU_DE_DOAN[id]}`); });
DOAN.forEach((t) => assert.deepEqual([...new Set(kho.filter((q) => q.topic === t).map((q) => CHU_DE_DOAN[q.p]))].sort(), [1, 2, 3], t + ": ba đoạn về ba Unit"));
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(new Set(kho.filter((q) => q.src === id && q.p).map((q) => CHU_DE_DOAN[q.p])).size, 2, id + ": đoạn điền và bài đọc về hai Unit khác nhau"));
// đoạn đọc của một câu (kho này hay ba kho trước), câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_TRUOC.get(q));
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return psgCua(q).text.split(/\n|(?<=[.!?'])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };
// câu đứng trước, đứng sau câu của chỗ trống (k) trong đoạn
const quanh = (q) => { const k = /\((\d)\)/.exec(q.q)[1], c = psgCua(q).text.split(/\n|(?<=[.!?'])\s+/), i = c.findIndex((x) => x.includes(`(${k}) ___`)); return { truoc: c[i - 1] || "", sau: c[i + 1] || "" }; };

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
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta10-ck1.js, tests/soat-nhap.js)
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
kho.filter((q) => q.type === "fill").forEach((q) => tuNhan(q.topic).forEach((w) => assert.ok(!new RegExp("\\b" + w).test(q.ans[0].toLowerCase()), `${ten.get(q)}: đáp án câu điền có chữ “${w}” của nhãn chủ đề`)));
// câu sắp xếp: lời dặn, ít nhất 6 mảnh, mảnh đầu viết hoa, mảnh cuối có dấu chấm, các mảnh khác viết thường (trừ đại từ I), lời giải ghi lại cả câu
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.equal(q.q, "Put the words in the correct order.", "lời dặn câu sắp xếp: " + ten.get(q));
  assert.ok(q.o.length >= 6, "câu sắp xếp có ít nhất 6 mảnh (Rút ra N8-gk1-ta): " + ten.get(q));
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^([a-z]|I\b)/.test(o)), "chỉ mảnh đầu viết hoa: " + ten.get(q));
  assert.ok(/\.$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc, mỗi phần có đúng một chỗ trong câu
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.equal(c.split(o).length, 2, `“${o}” không phải đúng một phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn (dạng của từ, của động từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|verb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: cụm phụ âm (Unit 1–2), trọng âm từ hai âm tiết (Unit 3) ---------- */
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet), mọi cách đọc
const CMU = { bridge: "B R IH1 JH", black: "B L AE1 K", price: "P R AY1 S", dream: "D R IY1 M", trumpet: "T R AH1 M P AH0 T", arrive: "ER0 AY1 V",
  forget: "F ER0 G EH1 T | F AO0 R G EH1 T", complain: "K AH0 M P L EY1 N", surprise: "S ER0 P R AY1 Z | S AH0 P R AY1 Z",
  address: "AE1 D R EH2 S | AH0 D R EH1 S", hungry: "HH AH1 NG G R IY0", apply: "AH0 P L AY1", guitar: "G IH0 T AA1 R", music: "M Y UW1 Z IH0 K",
  ticket: "T IH1 K AH0 T | T IH1 K IH0 T", speaker: "S P IY1 K ER0", clear: "K L IH1 R", glad: "G L AE1 D", crazy: "K R EY1 Z IY0",
  planet: "P L AE1 N AH0 T", follow: "F AA1 L OW0", collect: "K AH0 L EH1 K T", allow: "AH0 L AW1", appear: "AH0 P IH1 R" };
const cachDoc = (w) => { assert.ok(CMU[w], "chưa có phiên âm CMU của " + w); return CMU[w].split(" | ").map((c) => c.split(" ").map((x) => x.replace(/\d$/, ""))); };
// cụm phụ âm (Book map tr. 4: Unit 1 /br/, /kr/, /tr/; Unit 2 /kl/, /pl/, /ɡr/, /pr/) và cụm của các lựa chọn sai
const CUM_PA = { br: "B R", kr: "K R", tr: "T R", kl: "K L", pl: "P L", ɡr: "G R", pr: "P R", ɡl: "G L", bl: "B L", dr: "D R" };
const CUM_UNIT = { br: 1, kr: 1, tr: 1, kl: 2, pl: 2, ɡr: 2, pr: 2 };
const cumCua = (w) => { const r = new Set(); cachDoc(w).forEach((c) => Object.entries(CUM_PA).forEach(([k, v]) => { if ((" " + c.join(" ") + " ").includes(" " + v + " ")) r.add(k); })); return [...r]; };
// âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm); loại từ của từ hai âm tiết (khung tr. 29)
const AT = { trumpet: "trum|pet:1", arrive: "ar|rive:2", forget: "for|get:2", complain: "com|plain:2", guitar: "gui|tar:2", music: "mu|sic:1", ticket: "tick|et:1",
  speaker: "speak|er:1", follow: "fol|low:1", collect: "col|lect:2", allow: "al|low:2", appear: "ap|pear:2" };
const LOAI2 = { trumpet: "noun", arrive: "verb", forget: "verb", complain: "verb", guitar: "noun", music: "noun", ticket: "noun", speaker: "noun", follow: "verb", collect: "verb", allow: "verb", appear: "verb" };
const NGOAI_LE = new Set(["guitar", "follow"]); // ngoài luật “most …” của khung: lời giải nói rõ
// từ của bài luyện âm Units 1–3 (tr. 9, 16, 19, 26, 29, 36): không dùng lại
const SACH_AM = ("breadwinner crash track breakfast crane tree free brown cream train brush trash brain bread create tread ice brother pudding tracy broke crab " +
  "club please green practise clean place group present class play ground protect classrooms pleased created plot playground practising presentation protection professor proud project grass growing planes plastic click " +
  "singer programme common careful relax perform attract decide famous artist enjoy friendship latest comments concert final").split(" ");
const amTiet = (w) => { const [s, k] = AT[w].split(":"); return { parts: s.split("|"), k: +k }; };
const danh = (w) => { const { parts, k } = amTiet(w); return parts.slice(0, k - 1).join("") + "ˈ" + parts.slice(k - 1).join(""); };
Object.keys(AT).forEach((w) => {
  const { parts, k } = amTiet(w);
  assert.equal(parts.join(""), w, "âm tiết ghép lại thành từ: " + w); assert.equal(parts.length, 2, "từ hai âm tiết (Unit 3): " + w);
  CMU[w].split(" | ").forEach((c) => {
    const v = c.split(" ").filter((x) => /\d$/.test(x));
    assert.equal(v.length, parts.length, `số âm tiết của “${w}” khác từ điển CMU (${c})`);
    assert.equal(v.findIndex((x) => /1$/.test(x)) + 1, k, `trọng âm chính của “${w}” khác từ điển CMU (${c})`);
  });
  const luat = LOAI2[w] === "verb" ? 2 : 1;
  assert.equal(k, NGOAI_LE.has(w) ? 3 - luat : luat, `“${w}” (${LOAI2[w]}): ${NGOAI_LE.has(w) ? "ghi là ngoài luật" : "theo luật"} của khung tr. 29`);
});
const tuPhatAm = new Map();
PRON.forEach((q) => q.o.forEach((o) => { assert.ok(!tuPhatAm.has(o), `từ “${o}” đã dùng ở ${tuPhatAm.get(o)}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(o, ten.get(q)); }));
const luaChonPron = new Map();
TRUOC.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => q.o.forEach((o) => luaChonPron.set(o.toLowerCase(), tenTruoc.get(q))));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta10-gk1-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const AM = /^Which word has the sound \/([^/]+)\/\?$/, KHAC_NHAN = "Choose the word with a different stress pattern.", NHAN_DAU = "Which word is stressed on the first syllable?";
const loaiPA = new Map(), unitPA = new Set(), cumHoi = new Set();
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => {
    assert.ok(!luaChonPron.has(o.toLowerCase()), `lựa chọn “${o}” đã dùng ở ${luaChonPron.get(o.toLowerCase())}: ` + ten.get(q));
    assert.ok(!SACH_AM.includes(o), `“${o}” là từ của bài luyện âm của sách: ` + ten.get(q));
  });
  const am = AM.exec(q.q);
  if (am) {
    const cum = am[1];
    assert.ok(CUM_UNIT[cum], `cụm /${cum}/ không có trong Book map Units 1–2: ` + ten.get(q));
    assert.deepEqual(q.o.filter((o) => cumCua(o).includes(cum)), [q.o[0]], `đúng một lựa chọn có cụm /${cum}/: ` + ten.get(q));
    // lời giải gọi tên cụm của mọi lựa chọn, đúng với phiên âm
    q.o.forEach((o) => { assert.equal(cumCua(o).length, 1, `“${o}” có đúng một cụm trong CUM_PA: ` + ten.get(q)); assert.ok(new RegExp("\\b" + o + "\\b[^.]*?/" + cumCua(o)[0] + "/|/" + cumCua(o)[0] + "/[^.]*\\b" + o + "\\b", "i").test(q.x), `lời giải gọi tên cụm /${cumCua(o)[0]}/ của “${o}”: ` + ten.get(q)); });
    loaiPA.set(q, "cụm phụ âm"); unitPA.add(CUM_UNIT[cum]); cumHoi.add(cum);
  } else {
    q.o.forEach((o) => assert.ok(AT[o], `chưa có âm tiết, trọng âm của “${o}” trong AT: ` + ten.get(q)));
    const k = q.o.map((o) => amTiet(o).k);
    if (q.q === KHAC_NHAN) assert.deepEqual(q.o.filter((o, i) => k.filter((x) => x === k[i]).length === 1), [q.o[0]], "đúng một từ có trọng âm khác ba từ kia: " + ten.get(q));
    else if (q.q === NHAN_DAU) assert.deepEqual(q.o.filter((o, i) => k[i] === 1), [q.o[0]], "đúng một từ nhấn âm tiết đầu: " + ten.get(q));
    else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
    q.o.forEach((o) => assert.ok(q.x.includes(danh(o)), `lời giải ghi dấu trọng âm của “${o}” (${danh(o)}): ` + ten.get(q)));
    q.o.filter((o) => NGOAI_LE.has(o)).forEach((o) => assert.ok(/\bMost two-syllable\b/.test(q.x) && q.x.includes(`${o} is different`), `lời giải nói “${o}” ngoài luật chung: ` + ten.get(q)));
    loaiPA.set(q, "trọng âm"); unitPA.add(3);
  }
  n++;
});
NGUON.forEach(([d, at]) => assert.deepEqual(d.filter((q) => q.topic === "Pronunciation").map((q) => loaiPA.get(q)), ["cụm phụ âm", "trọng âm"], at + ": câu Biết hỏi cụm phụ âm (Unit 1–2), câu Hiểu hỏi trọng âm (Unit 3)"));
assert.deepEqual([...unitPA].sort(), [1, 2, 3], "câu Pronunciation của kho có đủ phần ngữ âm của Units 1–3");
{ // cùng kho cuối kì I hỏi đủ bảy cụm của Book map, không hỏi lại cụm nào
  const cu = bank("ta10-ck1-ngau-nhien").questions.map((q) => AM.exec(q.q)).filter(Boolean).map((m) => m[1]);
  assert.deepEqual([...cumHoi].filter((c) => cu.includes(c)), [], "cụm phụ âm đã hỏi ở kho cuối kì I");
  Object.keys(CUM_UNIT).forEach((c) => assert.ok(cu.includes(c) || cumHoi.has(c), `chưa kho nào của học kì I hỏi cụm /${c}/`));
}

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q) + " → " + d.join(" | ")); return d[0]; };
const hoa = (s) => s[0].toUpperCase() + s.slice(1), thuong = (s) => s[0].toLowerCase() + s.slice(1);
const tron = (q) => q.q.replace(/^Write the correct form of the (word|verb) in brackets\. /, "");
// chủ ngữ: ngôi thứ ba số ít (3), số nhiều hay you, we, they (n), I (1)
const CHU = { i: "1", we: "n", you: "n", they: "n", he: "3", she: "3", it: "3", dad: "3", grandpa: "3", "my uncle": "3", "my cousins": "n", "your sister": "3", "this old sofa": "3",
  "a green fair": "3", "the gate and the playground": "n", "fresh vegetables from our school garden": "n", "our science club": "3", "the winners of the poster contest": "n",
  "this wall": "3", "the lights": "n" };
const chuNgu = (c) => { const t = mot(c), k = Object.keys(CHU).filter((x) => t.startsWith(x + " ")).sort((a, b) => b.length - a.length)[0]; return k ? { so: CHU[k], con: t.slice(k.length + 1) } : null; };
const BE = { "1": "am", "3": "is", n: "are" }, BE_QK = { "1": "was", "3": "was", n: "were" }, RUT = { "'m": "am", "'re": "are", "'s": "is" };
// Unit 1 (Remember! tr. 10): dấu hiệu đang diễn ra, thói quen hay nghề nghiệp; động từ trạng thái; dạng -s, -ing của các động từ dùng trong kho
const TINH = new Set(["like", "love", "need", "want", "know", "agree", "understand", "belong"]);
const HT = { stay: ["stays", "staying"], take: ["takes", "taking"], share: ["shares", "sharing"], belong: ["belongs", "belonging"], repair: ["repairs", "repairing"],
  understand: ["understands", "understanding"], walk: ["walks", "walking"] };
const HT_S = new Map(Object.entries(HT).map(([v, [s]]) => [s, v])), HT_ING = new Map(Object.entries(HT).map(([v, [, i]]) => [i, v]));
const CANH = /^(Don't open the bathroom door!|Can you hear that noise\?) /; // cảnh cho biết việc đang diễn ra
const DANG_DIEN = /\b(now|right now|at the moment|today|this (morning|week))\b/i, THOI_QUEN = /\b(usually|every (day|morning|evening))\b/i;
const chiaHT = (so, v, thi, phu) => (thi === "tiếp diễn" ? `${BE[so]}${phu ? "n't" : ""} ${HT[v][1]}` : phu ? `${so === "3" ? "doesn't" : "don't"} ${v}` : so === "3" ? HT[v][0] : v);
// một mệnh đề đúng luật: chia đúng theo chủ ngữ; đang diễn ra → tiếp diễn (trừ động từ trạng thái), thói quen → hiện tại đơn; null: không có động từ của HT
const htMenhDe = (c, canh) => {
  const dang = canh || DANG_DIEN.test(c), quen = THOI_QUEN.test(c);
  let m = /^(Do|Does) (you|he|she|they|your sister) (?:usually )?(\w+)/.exec(c);
  if (m) return HT[m[3]] ? (m[1] === "Does") === (CHU[m[2]] === "3") && !(dang && !TINH.has(m[3])) : null;
  if ((m = /^(Are|Is) (you|he|she|they|your sister) (?:usually )?(\w+ing)\b/.exec(c))) return HT_ING.has(m[3]) ? !quen && !TINH.has(HT_ING.get(m[3])) : null;
  const r = chuNgu(c); if (!r) return null;
  if ((m = /^(am|is|are|'m|'s|'re)(n't| not)? (\w+ing)\b/.exec(r.con))) { const v = HT_ING.get(m[3]); return v ? (RUT[m[1]] || m[1]) === BE[r.so] && !TINH.has(v) && !(quen && !dang) : null; }
  if ((m = /^(doesn't|don't) (\w+)\b/.exec(r.con))) return HT[m[2]] ? (m[1] === "doesn't") === (r.so === "3") && !(dang && !TINH.has(m[2])) : null;
  if ((m = /^(?:usually )?(not )?(\w+)\b/.exec(r.con))) { if (m[1] || HT_ING.has(m[2])) return false; const v = HT_S.get(m[2]) || (HT[m[2]] ? m[2] : null); return v ? (r.so === "3") === HT_S.has(m[2]) && !(dang && !TINH.has(v)) : null; }
  return null; };
const htDung = (s) => {
  const canh = CANH.test(s), md = s.replace(CANH, "").replace(/[.?]$/, "").split(/, (?:but|and|so) |[.?] /).map((c) => htMenhDe(c, canh)).filter((x) => x !== null);
  assert.ok(md.length, "không đọc được động từ của câu: " + s);
  return md.every(Boolean); };
assert.ok(htDung("My uncle walks to work.") && !htDung("My uncle is walking to work every day.") && !htDung("Dad repairs it now.") && htDung("Dad is repairing it now.") && !htDung("My cousins is staying here now.")
  && !htDung("It is belonging to Dad.") && htDung("Do you usually share it?") && !htDung("Do your sister share it?".replace("your sister", "she")) && !htDung("Dad don't understand it.") && !htDung("Dad isn't understanding it.") && !htDung("Can you hear that noise? Grandpa repairs the fan."), "htDung tự thử");
// không đồng ý nhẹ nhàng (Unit 1, khung Everyday English tr. 15: I'm not sure about that)
const KHONG_CHAC = /^I'm not sure about that\b/, DONG_TINH = /\b(just what I think|You're right|no doubt)\b/;
// Unit 2 (tr. 20): be going to cho dự định có trước lúc nói; will cho quyết định lúc nói, điều người nói tin
const TL_Y = [["dự định có trước", "be going to", /\bplanned it last week\b|\bas we planned\b|\bHe asked me last week\b/], ["thấy sắp xảy ra", "be going to", /^Be careful!/],
  ["quyết định lúc nói", "will", /^“?These boxes are heavy\./], ["điều người nói tin", "will", /^I'm sure\b|^“?Don't worry about the weather\./]];
const tlY = (s) => { const d = TL_Y.filter((x) => x[2].test(s)); assert.equal(d.length, 1, "chưa biết dùng will hay be going to: " + s); return d[0]; };
const tlCan = (s) => tlY(s)[1];
const GOC_TL = new Set(["turn", "join", "help", "clean", "stop", "drop", "carry"]);
const tlDang = (s) => { const t = mot(s); let m;
  if ((m = /\b(i|we|they|you|he|she)( am| is| are|'m|'re|'s) going to (\w+)\b/.exec(t))) return BE[CHU[m[1]]] === (RUT[m[2]] || m[2].trim()) && GOC_TL.has(m[3]) ? "be going to" : "sai";
  if ((m = /(?:\bwill|'ll) (?:soon )?(\w+)\b/.exec(t))) return GOC_TL.has(m[1]) ? "will" : "sai";
  return "khác"; };
const tlDung = (s) => tlDang(s) === tlCan(s);
assert.ok(tlDung("I'm sure they will join us.") && !tlDung("I'm sure they will joining us.") && !tlDung("I am going to turning it. We planned it last week.") && !tlDung("I will turn it. We planned it last week."), "tlDung tự thử");
// bị động (tr. 21): be (theo số của chủ ngữ và thời gian) + quá khứ phân từ
const PP = { hold: "held", damage: "damaged", sell: "sold", choose: "chosen", paint: "painted", leave: "left" };
const thoiGian = (s) => (/\bis going to\b/.test(s) ? "dự định" : /\bevery (day|Friday|month)\b/.test(s) ? "hiện tại" : /\b(last|yesterday)\b/.test(s) ? "quá khứ" : /\b(tomorrow|next)\b/.test(s) ? "tương lai" : assert.fail("chưa biết thời gian của câu: " + s));
const biDong = (chu, v, tg) => { const so = CHU[mot(chu)]; assert.ok(so && PP[v], `chưa có “${chu}” trong CHU hay “${v}” trong PP`);
  return (tg === "hiện tại" ? BE[so] : tg === "quá khứ" ? BE_QK[so] : tg === "tương lai" ? "will be" : `${BE[so]} going to be`) + " " + PP[v]; };
// câu (hay câu hỏi) bị động của chủ ngữ chu với động từ v đúng dạng
// câu chủ động: chủ ngữ (người làm) + động từ chia theo thời gian + vật nhận hành động
const cdDung = (s, chu, v, tan) => { assert.equal(thoiGian(s), "hiện tại"); return new RegExp(`^${chu} ${v}${CHU[mot(chu)] === "3" ? "s" : ""} ${tan}\\b`, "i").test(s); };
const bdDung = (s, chu, v) => { const want = biDong(chu, v, thoiGian(s)), [be, ...sau] = want.split(" "); return new RegExp(`^${chu} ${want}\\b`, "i").test(s) || new RegExp(`^${be} ${chu} ${sau.join(" ")}\\b.*\\?$`, "i").test(s); };
assert.ok(bdDung("The lights were left on last night.", "the lights", "leave") && !bdDung("The lights left on last night.", "the lights", "leave") && !bdDung("The lights was left on last night.", "the lights", "leave") && bdDung("Were the lights left on last night?", "the lights", "leave"), "bdDung tự thử");
// hỏi và cho lời khuyên (Unit 2, khung tr. 25)
const HOI_KHUYEN = /\b(What should I do|What do you advise me to do|Do you have any suggestions for me|What would you do if you were me|Can you give me some advice)\b/;
const KHUYEN = /^(You should|I think you should|I advise you to|How about|If I were you, I would|If I were you, I'd|My advice would be to)\b/;
const GOC_KHUYEN = new Set(["take", "walk", "buy", "ask", "plant"]);
// cách đi học trong câu khuyên: đi được 15 km mỗi ngày không, có xanh hơn taxi, ô tô riêng không
const CACH_DI = { "take the school bus": [true, true], "walk there every day": [false, true], "take a taxi every day": [true, false], "ask Dad to drive me": [true, false] };
// dạng của từ: từ gốc, hậu tố, loại từ cần ở chỗ trống
const DANG_TU = { aware: ["awareness", "ness"], perform: ["performance", "ance"] };
// Unit 3 (tr. 30): câu ghép nối hai mệnh đề độc lập bằng and, but, or, so
const GHEP = { and: "thêm ý", but: "tương phản", or: "lựa chọn", so: "kết quả", because: "nguyên nhân", when: "thời gian" };
// to-infinitive, bare infinitive (tr. 30): động từ đứng trước; TAN: cụm tân ngữ có thể đứng giữa (bắt buộc với ask, make, let, hear, notice)
const TO_V = new Set(["decide", "expect", "plan", "want", "promise", "agree", "hope", "hesitate", "ask"]), BARE = new Set(["make", "let", "hear", "notice"]);
const DT = { asked: "ask", expect: "expect", noticed: "notice", hesitated: "hesitate", agreed: "agree", let: "let", decided: "decide", heard: "hear", hope: "hope", want: "want" };
const TAN = ["her fans", "him", "her", "me", "nam", "mai"], CAN_TAN = new Set(["ask", "make", "let", "hear", "notice"]);
const NGUYEN = new Set(["turn", "welcome", "smile", "enter", "help", "stay", "join", "write", "sing", "see"]);
const dtDung = (s) => { const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) {
    const v = DT[w[i]]; if (!v) continue;
    let j = i + 1; const t = TAN.find((x) => w.slice(j, j + x.split(" ").length).join(" ") === x);
    if (t) j += t.split(" ").length; else if (CAN_TAN.has(v)) return false;
    co = true;
    if (TO_V.has(v)) { if (w[j] !== "to" || !NGUYEN.has(w[j + 1])) return false; } else if (BARE.has(v)) { if (!NGUYEN.has(w[j])) return false; }
  }
  return co; };
assert.ok(dtDung("She asked him to help.") && !dtDung("She asked him help.") && !dtDung("They let me to stay.") && dtDung("They let me stay.") && !dtDung("I heard her sings.") && !dtDung("They hesitated entering.") && dtDung("They hope to see it."), "dtDung tự thử");
// gợi ý (Unit 3, khung tr. 34), nhận lời, từ chối lời gợi ý
const GOI_Y = /^(How about|Shall we|Let's|Why don't we|What about)\b/, TU_CHOI = /^(I'm afraid I can't|I'd love to, but)\b/, NHAN_LOI = /^(Sounds great|That's a great idea|Good idea|I'd love to\b(?!, but)|Sure)\b/;
// Cloze: cụm từ cố định ở chỗ trống (1); loại từ ở (2); cụm nối ở (3): quan hệ với câu trước
const CUM = { "garden-concert": [/the whole crowd ___ along\b/, "sang"], "friday-walk": [/\bwe ___ most of that time talking\b/, "spend"], "bike-library": [/fewer traffic ___ at the school gate/, "jams"] };
const LOAI_TU = { musicians: "danh từ chỉ người", music: "danh từ", musical: "tính từ", musically: "trạng từ", honestly: "trạng từ", honest: "tính từ", honesty: "danh từ", "more honest": "tính từ so sánh hơn",
  cleaner: "tính từ so sánh hơn", clean: "tính từ", cleanest: "tính từ so sánh nhất", cleanly: "trạng từ" };
const NOI = { "in other words": "nhắc lại ý", "for example": "ví dụ", "after that": "thời gian", "in contrast": "tương phản" };
const loaiTu = (q, l) => { q.o.forEach((o) => assert.ok(LOAI_TU[o], `chưa có loại từ của “${o}”: ` + ten.get(q))); return motLuaChon(q, (o) => LOAI_TU[o] === l); };
const cauDung = (q, dung, sai) => { assert.ok(q.x.includes(dung), "lời giải có câu đúng: " + dung); return sai; };
const CHECKS = [
  // Unit 1: hiện tại đơn, hiện tại tiếp diễn; không đồng ý nhẹ nhàng
  { ng: 1, diem: "ht", has: "Grandpa ___ (repair) the old fan", right: (q) => { const c = tron(q), want = chiaHT("3", "repair", "tiếp diễn"); assert.ok(CANH.test(c), "tiếng động đang nghe thấy: việc đang diễn ra"); const s = c.replace("___ (repair)", want); assert.ok(htDung(s) && !htDung(c.replace("___ (repair)", "repairs"))); assert.deepEqual(q.ans, [want, "'s repairing"], "nhận cả dạng rút gọn"); return want; } },
  { ng: 1, diem: "ht", has: DUNG, tf4: "My cousins are staying with us", right: (q) => q.o.map(htDung) },
  { has: "it's fine to look at our phones during family meals", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(DONG_TINH.test(o), "lựa chọn sai tán thành Phong: " + o)); return motLuaChon(q, (o) => KHONG_CHAC.test(o)); } },
  { ng: 1, diem: "ht", has: "Mr Son is a taxi driver. Right now, he is having lunch", right: (q) => { // nghề: lái taxi (hiện tại đơn); lúc này: ăn trưa (hiện tại tiếp diễn)
    const that = (c) => (/^he drives a taxi$/.test(c) ? true : /^he is driving (a taxi|it now)$/.test(c) ? false : /^he isn't driving it now$/.test(c) ? true : /^he isn't having lunch$/.test(c) ? false : /^he is having lunch$/.test(c) ? true : /^he isn't a driver$/.test(c) ? false : assert.fail("chưa biết mệnh đề: " + c));
    return motLuaChon(q, (o) => mot(o).replace(/\.$/, "").split(/, but |, and | because /).every(that)); } },
  { ng: 1, diem: "ht", has: "Grandpa ___ this message on his new phone", right: (q) => { const want = chiaHT("3", "understand", "đơn", true); assert.ok(TINH.has("understand")); q.o.slice(1).forEach((o) => assert.ok(!htDung(`Grandpa ${o} this message.`), "lựa chọn sai sai luật: " + o)); assert.ok(htDung(`Grandpa ${want} this message.`)); return want; } },
  { ng: 1, diem: "ht", has: "My uncle is walking to work every day", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("is walking", chiaHT("3", "walk", "đơn")); assert.ok(!htDung(c) && htDung(dung), "every day: hiện tại đơn; this morning: tiếp diễn"); return cauDung(q, dung, "is walking"); } },
  // Unit 2: be going to, will; bị động; lời khuyên; dạng của từ
  { ng: 2, diem: "tl", has: "Why are you collecting so many empty bottles?", right: (q) => { const c = /Nam: “([^”]+)”/.exec(q.q)[1]; assert.equal(tlCan(c), "be going to"); return motLuaChon(q, (o) => tlDung(c.replace("___", o))); } },
  { has: "My family throws away too many plastic bags.", right: (q) => { assert.ok(KHUYEN.test(/Lan: “([^”]+)”/.exec(q.q)[1]), "Lan cho lời khuyên bằng câu của khung tr. 25"); return motLuaChon(q, (o) => HOI_KHUYEN.test(o)); } },
  { ng: 2, diem: "bd", has: "The Youth Union is going to hold a green fair", right: (q) => {
    const m = /^(The Youth Union) is going to (hold) (a green fair) (in our school yard)\.$/.exec(GAN.exec(q.q)[1]), want = `${hoa(m[3])} ${biDong(m[3], m[2], "dự định")} ${m[4]} by ${m[1].replace("The", "the")}.`;
    q.o.filter((o) => o !== want).forEach((o) => assert.ok(/\bwas held\b/.test(o) || !bdDung(o, "a green fair", "hold"), "lựa chọn sai đổi thời gian hay sai luật bị động: " + o)); return want; } },
  { ng: 2, diem: "bd", has: "because the gate and the playground damaged by a storm", right: (q) => { const c = LOI.exec(q.q)[1], ve = c.split(" because ")[1], dung = c.replace("playground damaged", `playground ${biDong("the gate and the playground", "damage", "quá khứ")}`);
    assert.ok(/\bby a storm\b/.test(ve) && !/\b(was|were)\b/.test(ve), "cơn bão làm hỏng: thiếu be của câu bị động"); return cauDung(q, dung, "damaged"); } },
  { ng: 2, diem: "bd", has: "Fresh vegetables from our school garden ___ (sell)", right: (q) => { const c = tron(q), want = biDong("fresh vegetables from our school garden", "sell", thoiGian(c)); assert.ok(/\bby members of the Green Club, and our teachers are the best customers\.$/.test(c), "có người làm (by …) và mốc hiện tại (are): không đọc thành quá khứ, were sold"); assert.ok(bdDung(c.replace("___ (sell)", want), "fresh vegetables from our school garden", "sell")); return want; } },
  { ng: 2, diem: "tl", has: "more students ___ our Green Club next year", right: (q) => { assert.equal(tlCan(q.q), "will"); return motLuaChon(q, (o) => tlDung(q.q.replace("___", o))); } },
  { ng: 2, diem: "bd", has: DUNG, tf4: "Our science club tests the water", right: (q) => [cdDung(q.o[0], "our science club", "test", "the water in the river"), bdDung(q.o[1], "the winners of the poster contest", "choose"), tlDung(q.o[2]), bdDung(q.o[3], "this wall", "paint")] },
  { ng: 2, diem: "tl", has: "Which reply shows that Nam has only just decided to do something?", right: (q) => { q.o.forEach((o) => assert.ok(tlDung(o), "câu nào cũng dùng đúng will hay be going to: " + o)); assert.equal(q.o.filter((o) => tlCan(o) === "will").length, 2, "hai lời đáp dùng will, không chọn được chỉ nhờ hình thức"); return motLuaChon(q, (o) => tlY(o)[0] === "quyết định lúc nói"); } },
  { has: "my school is fifteen kilometres from home", right: (q) => { assert.ok(HOI_KHUYEN.test(q.q)); q.o.forEach((o) => assert.ok(KHUYEN.test(o), "lựa chọn nào cũng là lời khuyên: " + o));
    return motLuaChon(q, (o) => { const c = CACH_DI[o.replace(/^If I were you, I'd /, "").replace(/\.$/, "")]; assert.ok(c, "chưa có cách đi trong CACH_DI: " + o); return c[0] && c[1]; }); } },
  { ng: 2, diem: "dang-tu", has: "raised people's ___ (aware)", right: (q) => { assert.ok(/\braised people's ___ \(aware\) of\b/.test(q.q) && q.x.includes("-" + DANG_TU.aware[1]), "sau people's: danh từ; aware + -ness"); return DANG_TU.aware[0]; } },
  { has: "", order: "My advice", right: (q) => { const c = q.o.join(" "); assert.ok(KHUYEN.test(c) && GOC_KHUYEN.has(/be to (\w+)/.exec(c)[1]), "My advice would be to + động từ nguyên thể (khung tr. 25)"); return null; } },
  { ng: 2, diem: "bd", has: "Someone left the lights on in our classroom last night.", right: (q) => { const m = /^Someone left (the lights) (on in our classroom last night)\.$/.exec(GAN.exec(q.q)[1]), want = `${hoa(m[1])} ${biDong(m[1], "leave", "quá khứ")} ${m[2]}.`; q.o.filter((o) => o !== want).forEach((o) => assert.ok(!bdDung(o, "the lights", "leave"), "lựa chọn sai sai luật: " + o)); return want; } },
  // Unit 3: câu ghép; to-infinitive, bare infinitive; gợi ý; dạng của từ
  { ng: 3, diem: "ghep", has: "There isn't enough time for two songs tonight.", right: (q) => { assert.ok(/before the play, ___ sing after it: it's your choice\.$/.test(q.q), "hai khả năng, chọn một"); q.o.forEach((o) => assert.ok(GHEP[o.split(" ")[0]] && / you can$/.test(o), "lựa chọn: từ nối + you can: " + o)); return motLuaChon(q, (o) => GHEP[o.split(" ")[0]] === "lựa chọn"); } },
  { has: "The concert hall is far away, and it's raining hard.", right: (q) => { assert.ok(/I'll call one now/.test(q.q), "Minh sẽ gọi một chiếc"); q.o.forEach((o) => assert.ok(GOI_Y.test(o), "lựa chọn nào cũng là lời gợi ý: " + o)); return motLuaChon(q, (o) => /\btaxi\b/.test(o)); } },
  { ng: 3, diem: "ghep", has: "The stage was full of flowers. The singers wore long white dresses.", right: (q) => { const [a, b] = GOP_CAU.exec(q.q)[1].split(/(?<=\.) /), noi = (o) => { const m = /^(.+?),(?: (and|or|so|but))? (the singers .+)$/.exec(o); assert.ok(m && m[1] === a.replace(/\.$/, "") && m[3] === thuong(b), "hai mệnh đề giữ nguyên chữ: " + o); return m[2] ? GHEP[m[2]] : "chỉ có dấu phẩy"; }; return motLuaChon(q, (o) => noi(o) === "thêm ý"); } },
  { ng: 3, diem: "dt", has: "", order: "The singer", right: (q) => { assert.ok(dtDung(q.o.join(" ")), "ask + tân ngữ + to-infinitive"); return null; } },
  { ng: 3, diem: "dt", has: "we noticed him ___ at his parents", right: (q) => motLuaChon(q, (o) => dtDung(q.q.replace("___", o))) },
  { ng: 3, diem: "dang-tu", has: "the band's live ___ (perform)", right: (q) => { assert.ok(/\bband's live ___ \(perform\) on\b/.test(q.q) && q.x.includes("-" + DANG_TU.perform[1]), "sau tính từ live: danh từ"); assert.deepEqual(q.ans, [DANG_TU.perform[0], DANG_TU.perform[0] + "s"], "nhận cả số nhiều"); return DANG_TU.perform[0]; } },
  { ng: 3, diem: "dt", has: "The young singer hesitated entering", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("entering", "to enter"); assert.ok(!dtDung(c) && dtDung(dung)); return cauDung(q, dung, "entering"); } },
  { ng: 3, diem: "ghep", has: "The hall was full because the tickets were free.", right: (q) => { const [kq, nn] = GAN.exec(q.q)[1].replace(/\.$/, "").split(" because "), want = `${hoa(nn)}, so ${thuong(kq)}.`; assert.equal(GHEP.so, "kết quả"); return want; } },
  { ng: 3, diem: "dt", has: "", order: "The organisers", right: (q) => { assert.ok(dtDung(q.o.join(" ")), "expect + to-infinitive"); return null; } },
  { has: "Let's go to the piano concert on Friday evening.", right: (q) => { assert.ok(GOI_Y.test(/Ann: “([^”]+)”/.exec(q.q)[1]) && /Oh, that's a pity/.test(q.q), "Ann gợi ý rồi tiếc: Mai từ chối"); q.o.slice(1).forEach((o) => assert.ok(NHAN_LOI.test(o), "lựa chọn sai nhận lời: " + o)); return motLuaChon(q, (o) => TU_CHOI.test(o)); } },
  { ng: 3, diem: "dt", has: DUNG, tf4: "My parents want me to join", right: (q) => q.o.map(dtDung) },
  { ng: 3, diem: "dt", has: "Can you help me carry the drums?", right: (q) => { const m = /^(\w+) asked, ‘Can you help me ([^’]+)\?’ ‘Yes, of course,’ said (\w+)\.$/.exec(GAN.exec(q.q)[1]), want = `${m[3]} agreed to help ${m[1]} ${m[2]}.`; assert.ok(dtDung(want)); return want; } },
  // Cloze: chỗ trống (1) là cụm từ cố định; (2) dạng của từ; (3) cụm nối, used to, don't have to
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cum.test(cauTrong(q)), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { diem: "dang-tu-nguoi", has: "", p: "garden-concert", k: 2, right: (q) => { assert.ok(/\bgive young ___ a chance\b/.test(cauTrong(q)), "sau tính từ young, trước a chance: danh từ chỉ người"); return loaiTu(q, "danh từ chỉ người"); } },
  { diem: "nhac-lai", has: "", p: "garden-concert", k: 3, right: (q) => { assert.ok(/^You don't need to be a star\b/.test(quanh(q).truoc) && /^___, if you love music\b/.test(cauTrong(q)), "câu sau nhắc lại ý câu trước: chỉ cần yêu nhạc"); q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có “${o}” trong NOI`)); return motLuaChon(q, (o) => NOI[o.toLowerCase()] === "nhắc lại ý"); } },
  { diem: "trang-tu", has: "", p: "friday-walk", k: 2, right: (q) => { assert.ok(/\bto speak ___ away from\b/.test(cauTrong(q)), "sau động từ speak: trạng từ"); return loaiTu(q, "trạng từ"); } },
  { diem: "used-to", has: "", p: "friday-walk", k: 3, right: (q) => { assert.ok(/^A year ago, things were very different\.$/.test(quanh(q).truoc) && /^We ___ argue\b/.test(cauTrong(q)) && /^Now we keep that subject for our walk\b/.test(quanh(q).sau), "việc hay làm trước đây, nay không còn: used to + động từ nguyên thể"); return motLuaChon(q, (o) => o === "used to"); } },
  { diem: "so-sanh", has: "", p: "bike-library", k: 2, right: (q) => { assert.ok(/\bis much ___ than before\b/.test(cauTrong(q)), "much … than: so sánh hơn"); return loaiTu(q, "tính từ so sánh hơn"); } },
  { diem: "khong-can", has: "", p: "bike-library", k: 3, right: (q) => { assert.ok(/^Riders ___ pay any money for their bikes, but they must\b/.test(cauTrong(q)), "không cần trả tiền, nhưng phải …: don't have to"); return motLuaChon(q, (o) => o === "don't have to"); } }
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
// điểm của chỗ trống đoạn điền không là điểm của câu Unit cùng đề, mỗi điểm chỉ hỏi một lần trong chủ đề Cloze của kho (Rút ra RS11)
[S.de1, S.de2, S.pool].forEach((id) => {
  const qs = kho.filter((q) => q.src === id), cl = qs.filter((q) => q.topic === "Cloze" && diem.has(q)).map((q) => diem.get(q));
  assert.equal(cl.length, 2, id + ": chỗ trống (2), (3) đều ghi điểm được hỏi");
  cl.forEach((d) => assert.ok(!qs.some((q) => unitOf(q) && diem.get(q) === d), `${id}: đoạn điền hỏi điểm “${d}” mà câu Unit cùng đề cũng hỏi`));
  // mỗi đề có đủ các điểm ngữ pháp của Units 1–3: thì hiện tại, tương lai, bị động (ở Unit 2, 3 ít nhất hai điểm)
  const co = new Set(qs.filter((q) => nguPhap.has(q)).map((q) => diem.get(q)));
  ["ht", "bd", "dt"].concat(id === S.pool ? [] : ["tl", "ghep"]).forEach((d) => assert.ok(co.has(d), `${id}: thiếu điểm ngữ pháp “${d}”`));
});
{ const cl = kho.filter((q) => q.topic === "Cloze" && diem.has(q)).map((q) => diem.get(q)); assert.equal(new Set(cl).size, cl.length, "điểm của các chỗ trống đoạn điền trùng nhau"); }
// câu Everyday English đặt đúng Unit theo khung của sách
[[KHONG_CHAC, 1], [KHUYEN, 2], [HOI_KHUYEN, 2], [GOI_Y, 3], [TU_CHOI, 3]].forEach(([re, u]) => kho.filter((q) => q.type === "mc" && re.test(q.o[0]) && !q.p && !/taxi/.test(q.o[0])).forEach((q) => assert.equal(unitOf(q), u, `câu Everyday English của Unit ${u}: ` + ten.get(q))));

/* ---------- câu từ vựng: từ của Unit (sách kiểm tra ở dưới) ---------- */
const TU = { 1: ["laundry", "truthful", "bonds", "groceries", "heavy lifting", "respect", "support", "spotlessly", "cheer"],
  2: ["organic", "adopt", "resources", "calculate", "public transport", "materials"], 3: ["judges", "instruments", "participants", "comment", "awards", "idol"] };
const GOC = { bonds: "bond", resources: "resource", materials: "material", judges: "judge", instruments: "instrument", participants: "participant", awards: "award" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết của Unit chỉ có câu từ vựng; đáp án câu từ vựng không là lựa chọn sai của câu nào khác trong kho, của câu cùng chủ đề ở kho cuối
// kì I; đáp án của các câu ngữ pháp cùng Unit (cả kho cuối kì I) khác nhau (mỗi điểm ngữ pháp một đáp án riêng, Rút ra N9-gk1-ta)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t).forEach((q) => assert.equal(tuVung.includes(q), q.lv === 1, `câu từ vựng ở ô Biết, câu khác ở ô Hiểu, Vận dụng: ${ten.get(q)}`));
  const dapCua = (q) => mot(q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : q.type === "order" ? q.o.join(" ") : q.o.join(" | "));
  const dap = kho.filter((q) => q.topic === t).concat(TRUOC.map((x) => x.q).filter((q) => q.topic === t)).map(dapCua);
  assert.equal(new Set(dap).size, dap.length, `${t}: đáp án trùng nhau: ${dap.filter((d, i) => dap.indexOf(d) !== i).join(", ")}`);
});
tuVung.forEach((a) => kho.concat(TRUOC.map((x) => x.q).filter((q) => q.topic === a.topic)).filter((b) => b !== a && b.type === "mc").forEach((b) => assert.ok(!b.o.slice(1).some((o) => mot(o) === mot(a.o[0])), `đáp án “${a.o[0]}” của ${ten.get(a)} là lựa chọn sai của ${ten.get(b) || tenTruoc.get(b)}`)));

/* ---------- Reading: câu trong bài đọc làm căn cứ cho đáp án (câu Biết, câu Vận dụng: đáp án rồi các chỗ căn cứ; câu đúng/sai: ý, đúng hay sai,
   chỗ căn cứ) ---------- */
const CAN_CU = {
  "dad-cooks": [["His wife had to work some evenings.", "three evenings a week she had to work until midnight"],
    [["Mr Long's first dinner was a success.", false, "He burnt the fish, forgot to put any salt in the soup"], ["His mother helped him with her recipes.", true, "he called his mother in the countryside and wrote down her recipes"],
      ["His children gave scores to his dishes.", true, "he asked his children to give each dish a score"], ["He never cooks when his wife is at home.", false, "Mr Long cooks even on the evenings when his wife is at home"]],
    ["He now values the work his wife does at home.", "I never asked how the food got to the table. Now I know, and I say thank you after every meal that my wife cooks"]],
  "banner-bags": [["Shop owners gave them the banners.", "the shop owners were happy to give them away"],
    [["All four students were good at sewing from the start.", false, "None of them had ever used a sewing machine"], ["The first bags were not strong enough.", true, "one of them broke when Khanh put two books in it"],
      ["Every bag looks different from the others.", true, "no two bags are the same"], ["Some children in the mountains got new raincoats.", true, "they have bought new raincoats and given them to the children of a small school in the mountains"]],
    ["Old things can still be useful.", "see rubbish", "see a bag, a hat or a kite. It is just waiting for a new job"]],
  "station-piano": [["Make the time pass more quickly.", "He hoped that music would make long waits feel a little shorter"],
    [["Mr Quang got the piano from a famous artist.", false, "found it at a market two years ago"], ["On the rainy evening, the trains were on time.", false, "when all the trains were late"],
      ["Thu learnt the piano by watching videos.", true, "she learnt to play from videos on the Internet"], ["The man who missed his train now teaches Thu.", true, "now he teaches Thu online every Saturday for free"]],
    ["He met someone with a great talent.", "stopped to listen to her for so long that he missed his train", "I found a star instead"]],
};
[...new Set(kho.filter((q) => q.topic === "Reading").map((q) => q.p))].forEach((id) => {
  const qs = kho.filter((q) => q.p === id), cc = CAN_CU[id]; assert.ok(cc && cc.length === qs.length, "chưa ghi căn cứ cho bài đọc " + id);
  const co = (q, c) => assert.equal(PSG[id].text.split(c).length, 2, `${ten.get(q)}: căn cứ “${c}” có đúng một chỗ trong bài đọc`);
  qs.forEach((q, i) => {
    if (q.type === "tf4") { assert.deepEqual(q.o.map((o, k) => [o, q.a[k]]), cc[i].map(([y, d]) => [y, d]), ten.get(q) + ": các ý, đúng hay sai như CAN_CU"); cc[i].forEach((y) => co(q, y[2])); return; }
    assert.equal(q.o[0], cc[i][0], ten.get(q) + ": đáp án như CAN_CU"); cc[i].slice(1).forEach((c) => co(q, c));
    // đáp án câu nhiều lựa chọn không chép nguyên câu của bài đọc
    assert.ok(!mot(PSG[id].text).includes(mot(q.o[0]).replace(/\.$/, "")), ten.get(q) + ": đáp án chép nguyên chữ của bài đọc");
  });
});
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length, "câu nào cũng có cách kiểm tra");

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const khoa = (q) => goc(q.q + (q.o ? q.o.join("|") : ""));
  const deBai = kho.map((q) => ({ at: ten.get(q), k: khoa(q) })).concat(KHAC10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: khoa(q) }))));
  kho.forEach((q) => { const k = khoa(q), cung = deBai.filter((e) => e.k === k).map((e) => e.at); assert.deepEqual(cung, [ten.get(q)], "đề bài trùng: " + cung.join(", ")); });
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
   Như tests/ta10-ck1.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô), trừ câu của hai đoạn đọc khác nhau (đáp án
   Cloze, Reading chỉ dò ở câu cùng đoạn và câu không có đoạn đọc; đoạn điền và bài đọc rút cùng đề: đáp án Cloze dò cả bài đọc, DOAN_CHUNG;
   đề “Ôn chủ đề” Reading, Cloze dò thêm cả đoạn khác cùng chủ đề), và mọi cặp câu cùng chủ đề của kho này với kho cuối kì I, giữa kì II,
   cuối năm (đề “Ôn chủ đề” rút chung). Chữ cần dò của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing (Rút ra N25b,
   N10): đáp án một từ ngữ pháp (NGU_PHAP) thì cụm gồm đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó;
   đáp án 2–3 từ thì cả cụm; đáp án là câu thì các chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở
   câu Pronunciation khác. Chữ của câu kia: đề bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn
   của câu này); lựa chọn sai của câu trắc nghiệm không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có
   chỗ trống, không tính chữ trong ngoặc (Rút ra N12). Lời dặn chuẩn (TU_CHUNG) cũng là chữ cùng hiện. */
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
  "Which word has the sound", "Choose the word with a different stress pattern.", "Which word is stressed on the first syllable?"];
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
    if (/___/.test(q.q) && !/“___/.test(q.q) && !DOAN.includes(q.topic) && q.topic !== "Pronunciation" && ten.has(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ").replace(/‘[^’]*’/g, " ")).map(goc1));
      raw.filter((x) => !NGU_PHAP.has(x)).map(goc1).filter((x) => de.has(x)).forEach((x) => ra.push(`${tenCau(q)} (chính đề bài): ${x}`));
    }
    qs.forEach((p2) => {
      if (p2 === q || !cungHien(q, p2)) return;
      // đáp án Cloze dò ở câu không có đoạn đọc, câu cùng đoạn và bài đọc rút cùng đề; đáp án Reading chỉ dò ở câu cùng đoạn (đề “Ôn chủ đề”: cả đoạn khác)
      const haiDoan = q.p && p2.p && (q.p !== p2.p || psgCua(q) !== psgCua(p2));
      if (!khacDoan && ((haiDoan && !(q.topic === "Cloze" && p2.topic === "Reading")) || (q.topic === "Reading" && (p2.p !== q.p || psgCua(p2) !== psgCua(q))))) return;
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
const DA_XEM = [];
assert.deepEqual(loDung.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đáp án câu điền không có ở lựa chọn sai của câu rút cùng lúc: học sinh chép được chữ đúng (Rút ra N9-gk1-ta)
kho.filter((q) => q.type === "fill").forEach((q) => kho.filter((b) => b.type === "mc").forEach((b) => b.o.forEach((o) => assert.ok(!noiTu(o).includes(noiTu(q.ans[0])), `đáp án câu điền ${ten.get(q)} có ở lựa chọn “${o}” của ${ten.get(b)}`))));
// đề “Ôn chủ đề”: câu cùng chủ đề của ba kho trước (Unit 1–3 của kho cuối kì I; Pronunciation, Cloze, Reading của cả ba kho); không trùng
// đáp án, chuỗi 6 từ của đề bài; dò lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenTruoc.get(q);
const truocCD = TRUOC.map((x) => x.q).filter((q) => TOPICS.includes(q.topic));
assert.deepEqual([...new Set(truocCD.map((q) => q.topic))].sort(), TOPICS.slice().sort(), "ba kho trước có đủ các chủ đề của kho này");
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
const loCD = TOPICS.flatMap((t) => doLo(kho.concat(truocCD).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), DOAN.includes(t))).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của ba kho trước (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của ba kho trước đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("does the ___: he puts our dirty clothes"), e = cauCua("The fruit on this farm is ___"), sua = (q, them) => { const r = Object.assign({}, q, { x: q.x + them }); if (q.p) PSG_TRUOC.set(r, psgCua(q)); return r; };
  assert.ok(doLo([a, sua(e, " My sister does the laundry.")], (q) => q.topic).some((s) => /: laundry$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("Fresh vegetables from our school garden ___");
  assert.ok(doLo([c, sua(e, " The apples are sold in the town.")], (q) => q.topic).some((s) => /: are sold$/.test(s)), "bộ dò phải bắt được đáp án câu điền ở lời giải câu khác");
  const cl = kho.find((q) => q.p === "friday-walk" && q.lv === 3), rd = kho.find((q) => q.p === "banner-bags" && q.lv === 1);
  assert.ok(doLo([cl, sua(rd, " The students used to buy bags.")], (q) => q.topic).some((s) => /: used to$/.test(s)), "bộ dò phải bắt được đáp án Cloze ở câu của bài đọc cùng đề");
  const r = kho.find((q) => q.p === "station-piano" && q.lv === 1), tr = truocCD.find((q) => q.topic === "Reading" && q.type === "mc"), gia = sua(tr, " The music made the time pass quickly.");
  assert.ok(doLo([r, gia], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: the time pas/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 9, 11, 12 (9-ta.js, 11-ta.js, 12-ta.js) và các kho Tiếng Anh 10 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
{
  const khac = BANKS.filter((b) => ["9-ta.js", "11-ta.js", "12-ta.js"].includes(b.file) || KHAC10.includes(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length)), capKhac = khac.map((o) => capCua(o.q));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o, i) => { const d = capKhac[i], chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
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
  // trang của từng Unit (Contents: Unit 1 tr. 8, Unit 2 tr. 18, Unit 3 tr. 28, Review 1 tr. 38, Unit 4 tr. 42); từ Glossary của Unit 1–3
  // (tr. 124, 125, chữ OCR lẫn cột) chép từ ảnh page-125, page-126 ở GLOSS (như tests/ta10-ck1.js)
  const BAT_DAU = { 1: 8, 2: 18, 3: 28 }, HET = { 1: 18, 2: 28, 3: 38 }, HET_REVIEW1 = 42;
  const GLOSS = { 1: "benefit bond breadwinner character cheer up damage gratitude grocery heavy lifting homemaker laundry manner responsibility routine rubbish spotlessly strengthen support truthful value washing-up",
    2: "adopt appliance awareness calculate carbon footprint chemical eco-friendly electrical emission encourage energy estimate global human issue lifestyle litter material organic public transport refillable resource sustainable",
    3: "bamboo clapper comment competition concert decoration delay eliminate judge live location moon-shaped lute musical instrument participant performance reach single social media talented trumpet upload" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f10), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
  });
  assert.ok(mucLuc.includes("| 38 | page-039 | Review 1 |") && mucLuc.includes("| 124 | page-125 | Glossary |"), "mục lục ghi Review 1, Glossary");
  const chuUnit = (u) => (trangDen(BAT_DAU[u], HET[u]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\|/g, "i").replace(/\s+/g, " ");
  // khung Remember!, Everyday English, khung luyện âm có các điểm được hỏi (chữ OCR; OCR đọc I thành |)
  const CO = { 1: ["/br/", "present simple to talk about habits", "present continuous to talk about things which are happening", "stative verbs", "need, want, know, agree", "i'm not sure about that"],
    2: ["/kl/", "/pr/", "plans which are made at the moment of", "plans which are made before the moment", "predictions based on what we think", "use the passive voice when", "suggestions for me", "how about", "if i were you", "my advice would"],
    3: ["most two-syllable nouns and adjectives have stress on the first syllable", "most two-syllable verbs have stress on the second syllable", "compound sentence consists of two", "independent clauses", "or, but",
      "decide, expect", "plan, want, promise, agree, hope", "hesitate, ask", "followed by bare infinitives", "make, let, hear", "how about", "let's"] };
  Object.entries(CO).forEach(([u, cs]) => cs.forEach((c) => assert.ok(chuUnit(+u).includes(c), `trang Unit ${u} có “${c}”`)));
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  assert.ok(chuUnit(2).includes(DANG_TU.aware[0]) && chuUnit(3).includes(DANG_TU.perform[0]), "awareness có trong Unit 2, performance có trong Unit 3");
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N, cộng GLOSS của Unit 1 đến Unit N;
  // câu Pronunciation, Cloze, Reading đến hết Review 1. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "lan nam mai minh ann phong linh khanh thu quang binh son tam long tet".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb subject object passive participle syllable syllables stress infinitive continuous comparative stative blend".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU_ = SACH.filter((f) => /lop-[456789][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU_ + " " + trangDen(1, het) + " " + [1, 2, 3].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW1, 3) }; [1, 2, 3].forEach((u) => (HOC[u] = hocDen(HET[u], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", got: "get", grew: "grow", grown: "grow", taught: "teach", said: "say", won: "win", thought: "think", felt: "feel", given: "give",
    sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose", told: "tell", met: "meet", left: "leave", taken: "take", thrown: "throw", done: "do", kept: "keep", paid: "pay", brought: "bring",
    fed: "feed", fell: "fall", bought: "buy", sold: "sell", held: "hold", heard: "hear", lost: "lose", spent: "spend", learnt: "learn", burnt: "burn", sang: "sing", ran: "run", wore: "wear", forgot: "forget", ate: "eat", began: "begin", found: "find", wrote: "write", sat: "sit", known: "know", worn: "wear" };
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
  const khac = BANKS.filter((b) => !/^ta10-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA10 GK1 OK");
