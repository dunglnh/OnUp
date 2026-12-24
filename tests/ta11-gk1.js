// Kiểm tra ngân hàng Tiếng Anh 11 giữa kì I của Phiên N11-gk1-ta (data/banks/11-ta.js, ta11-gk1-*), theo mẫu tests/ta10-gk1.js,
// tests/ta11-ck1.js và các ý chung của nhóm “Trước 20/1/2027: lớp 11, giữa kì I” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng). Ma trận [Biết, Hiểu, Vận dụng]
// 10 – 8 – 7: Pronunciation [1, 1, 0], Unit 1 [3, 1, 1] (một điểm ngữ pháp), Unit 2, Unit 3 [2, 2, 2] (Unit 2 có năm ý của động từ khuyết
// thiếu, Unit 3 có hai điểm ngữ pháp), Cloze, Reading [1, 1, 1]. Hai đề cố định và phần câu riêng đều đúng ma trận. Chữ chủ đề như kho cuối
// kì I (ta11-ck1-*): đề “Ôn chủ đề” rút chung Unit 1–3 với kho đó, Pronunciation, Cloze, Reading với cả kho giữa kì II, cuối năm.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation (Book map tr. 4), mỗi câu một điều khác nhau (LOAI_PA): âm (AM_CMU), từ nhấn âm tiết thứ ba (AT), số âm tiết của dạng rút
//   gọn (Unit 2), vần của dạng rút gọn (Unit 2: phần từ nguyên âm mang trọng âm đến hết), nối phụ âm cuối với nguyên âm đầu trong một câu
//   (Unit 3: xét mọi cặp từ liền nhau của câu, đúng một cặp nối được), dạng mạnh, dạng yếu của trợ động từ trong một đoạn hội thoại (Unit 1, khung
//   tr. 9: đầu câu hỏi Yes/No là dạng yếu, cuối câu trả lời ngắn là dạng mạnh; YEU, MANH). Phiên âm CMU chép ở CMU; phiên âm IPA ở lời giải khớp nguyên âm của CMU
//   (ipaKhop); mỗi câu một bộ từ riêng, không dùng từ của bài luyện âm Units 1–3 (SACH_AM; dạng rút gọn thì được), lựa chọn không trùng lựa
//   chọn câu Pronunciation của ba kho trước, đáp án không trùng đáp án câu Pronunciation của kho nào khác.
// - Unit 1 (Remember! tr. 10): quá khứ đơn, hiện tại hoàn thành theo dấu hiệu thời gian của từng mệnh đề (u1Dung; sau since là quá khứ đơn),
//   for + khoảng thời gian (u1Nghia: việc còn tiếp diễn hay đã hết); đề nghị giúp (khung tr. 15: DE_NGHI).
// - Unit 2 (tr. 20): động từ khuyết thiếu theo ý và thời gian (DTKT), đúng dạng theo chủ ngữ (dtktDung: must không thêm to, -s; don't,
//   doesn't have to; câu hỏi với have to); xin phép (Would you mind if I + quá khứ đơn), cho phép, từ chối (khung tr. 25: XIN_PHEP, CHO_PHEP,
//   TU_CHOI); free → freedom.
// - Unit 3 (tr. 30): động từ trạng thái không dùng ở thể tiếp diễn, trừ khi chỉ hành động (have a party, think of), động từ nối + tính từ hay
//   danh từ (u3Dung); chắc chắn, không chắc chắn (khung tr. 35: CHAC, KHONG_CHAC, yChac); lí do ủng hộ hay phản đối (LI_DO).
// - Cloze: cụm từ ở chỗ trống (1) (CUM), dạng của từ ở (2) (LOAI_TU), ở (3) as + tính từ + as, neither of us, such a … that; điểm của chỗ
//   trống không là điểm của câu Unit cùng đề, không lặp trong chủ đề Cloze của kho (Rút ra RS11, diem).
// - Reading: mỗi đáp án, mỗi ý đúng/sai có câu làm căn cứ trong bài đọc (CAN_CU).
// Câu từ vựng: đáp án là từ của Unit trong TU (mỗi từ đúng một câu, chỉ ở ô Biết; có trong trang của đúng Unit cộng Glossary, GLOSS chép
// từ ảnh page-126, page-127), không là lựa chọn sai của câu nào khác trong kho, của câu cùng Unit ở kho cuối kì I; đáp án các câu cùng Unit
// của kho này và kho cuối kì I khác nhau.
// Rồi kiểm tra ma trận, đoạn điền (mỗi phần một đoạn 3 câu mức 1-2-3, 70–150 từ), bài đọc (mỗi phần một đoạn 3 câu mức 1-2-3: mc, tf4, mc;
// dài hơn mọi bài đọc của các kho lớp 9, không quá 280 từ), dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp, có cả câu 1, 2, 3 ý
// đúng; 3 câu điền, 3 câu sắp xếp, 3 câu tìm lỗi, 3 câu viết lại câu), độ dài đáp án, chữ của nhãn chủ đề như tests/ta10-gk1.js; note (X86:
// một đến ba câu) ghi Units 1–3, không câu nghe, nhắc trường không kiểm tra đủ ba Unit, không nói đề chung của Sở; ba mã gắn vào gk1-l11 và
// phạm vi Tiếng Anh của kì thi là Units 1–3; rút thử 400 lần và với lịch sử đã làm hết từng đề; dò lộ đáp án giữa mọi cặp câu của kho
// (DA_XEM) và giữa câu cùng chủ đề của kho này với ba kho trước (đề “Ôn chủ đề”; Cloze, Reading dò cả đoạn khác; DA_XEM_CHU_DE); bộ dò tự
// thử với câu cố ý viết sai. Đáp án, chuỗi 6 từ của đề bài không trùng câu cùng chủ đề của ba kho đó; đề bài không trùng, không gần trùng
// câu của 9-ta.js, 10-ta.js, 12-ta.js và các kho Tiếng Anh 11 khác. Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong
// README của cuốn (ảnh page-N là trang in N − 2) và Contents; khung Remember!, Everyday English, khung luyện âm có các điểm được hỏi; từ của
// câu từ vựng có trong trang của đúng Unit (cộng GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–10 và các trang lớp
// 11 đến hết Unit N, cộng GLOSS của Unit 1 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 1; DO_HOC=1 in hết từ chưa học); mọi
// trường chữ không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (DO_SACH=1 in chuỗi 6 từ) hay câu của các kho khác (DO_KHO=1 in chuỗi
// 5 từ và câu gần trùng). DO_LO=1 in dòng dò lộ để xem tay.
// Chạy: node tests/ta11-gk1.js → in TA11 GK1 OK.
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
const S = { de1: "ta11-gk1-de1", de2: "ta11-gk1-de2", pool: "ta11-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho, lời dặn, kì thi ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 11); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "11-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 1–3/.test(b.note), b.id + ": note ghi phạm vi Units 1–3");
  assert.ok(/does not cover all three units/.test(b.note), b.id + ": note nhắc trường không kiểm tra đủ ba Unit");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 11 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation|easy|medium|hard|\d+ questions/.test(b.note), b.id + ": lời dặn không ghi lời giải, số câu từng mức (UX24, X86)");
  assert.ok(b.note.split(/(?<=\.)\s+/).length <= 3, b.id + ": lời dặn một đến ba câu (X86)");
});
[d1, d2].forEach((b) => assert.ok(/Review 1/.test(b.note), b.id + ": note ghi Review 1"));
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta11-gk1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l11");
  assert.ok(gk1 && gk1.grades.includes(11), "có kì thi gk1-l11 của khối 11");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l11 gắn " + id));
  assert.ok(/Tiếng Anh: Units 1–3\./.test(gk1.scope), "phạm vi Tiếng Anh của gk1-l11: Units 1–3");
}
// kho cuối kì I, giữa kì II, cuối năm (làm trước, cùng file): câu cùng chủ đề rút chung ở đề “Ôn chủ đề”
const CU = /^ta11-(ck1|gk2|ck2)-/;
const TRUOC = BANKS.filter((b) => CU.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 225, "có kho Tiếng Anh 11 cuối kì I, giữa kì II, cuối năm");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });
const KHAC11 = BANKS.filter((b) => b.file === "11-ta.js" && !/^ta11-gk1-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 1: "A Long and Healthy Life", 2: "The Generation Gap", 3: "Cities of the Future" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Cloze", "Reading"]), "chủ đề: Pronunciation, Unit 1–3 theo Contents, Cloze, Reading");
{ const cu = new Set(bank("ta11-ck1-ngau-nhien").questions.map((q) => q.topic)); TOPICS.forEach((t) => assert.ok(cu.has(t), `chữ chủ đề “${t}” có ở kho cuối kì I (không thêm chủ đề mới)`)); }
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// Unit 2 (năm ý của động từ khuyết thiếu), Unit 3 (hai điểm ngữ pháp) rút nhiều câu Hiểu, Vận dụng hơn Unit 1 (một điểm)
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
const ID_KHAC = new Set(KHAC11.filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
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
// ba bài đọc, ba đoạn điền: mỗi loại đủ ba chủ đề sức khoẻ, các thế hệ, đô thị; đoạn điền và bài đọc cùng đề khác chủ đề
const CHU_DE_DOAN = { "no-lift": 1, "sunday-meeting": 2, "car-songs": 2, "green-sign": 3, "saturday-streets": 3, "breakfast-table": 1 };
const DAU_CHU_DE = { 1: /use the stairs|breakfast/i, 2: /my father and I|Their father/, 3: /city/i };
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
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 11”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
// trộn câu 1, 2, 3 ý đúng: biết hai ý không suy ra được hai ý kia (Rút ra N11-gk1-van)
assert.deepEqual([...new Set(tf4.map((q) => q.a.filter(Boolean).length))].sort(), [1, 2, 3], "số ý đúng của các câu đúng/sai 4 ý");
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
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta10-gk1.js, tests/soat-nhap.js)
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

/* ---------- Pronunciation: ngữ âm của Units 1–3 (Book map tr. 4), âm, trọng âm từ ---------- */
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet), mọi cách đọc
const CMU = { search: "S ER1 CH", heart: "HH AA1 R T", clear: "K L IH1 R", wear: "W EH1 R", hair: "HH EH1 R", "they're": "DH EH1 R", "we're": "W IY1 R | W IH1 R | W ER1",
  "you're": "Y UH1 R | Y UW1 R", "who's": "HH UW1 Z", population: "P AA2 P Y AH0 L EY1 SH AH0 N", community: "K AH0 M Y UW1 N AH0 T IY0 | K AH0 M Y UW1 N IH0 T IY0",
  environment: "IH0 N V AY1 R AH0 N M AH0 N T", technology: "T EH0 K N AA1 L AH0 JH IY0", my: "M AY1", sister: "S IH1 S T ER0", plays: "P L EY1 Z", old: "OW1 L D", songs: "S AO1 NG Z",
  "hasn't": "HH AE1 Z AH0 N T", "don't": "D OW1 N T | D OW1 N", "won't": "W OW1 N T", "you've": "Y UW1 V" };
const doc = (w) => { assert.ok(CMU[w], "chưa có phiên âm CMU của " + w); return CMU[w].split(" | ").map((c) => c.split(" ")); };
const nguyenAm = (x) => /\d$/.test(x), soNA = (c) => c.filter(nguyenAm).length;
// nguyên âm mang trọng âm chính trong CMU và kí hiệu IPA (giọng Anh – Anh) ghi ở lời giải: phiên âm của lời giải phải có nguyên âm đó
const IPA_NA = { "ER": ["ɜː"], "AA R": ["ɑː"], "IH R": ["ɪə"], "IY R": ["ɪə"], "EH R": ["eə"], "UH R": ["ɔː", "ʊə"], "UW R": ["ɔː", "ʊə"], "UW": ["uː"], "OW": ["əʊ"], "EY": ["eɪ"], "AE": ["æ"] };
const ipaKhop = (w, ipa) => doc(w).some((c) => { const i = c.findIndex((x) => /1$/.test(x)), v = c[i].slice(0, -1), k = c[i + 1] === "R" ? v + " R" : v; assert.ok(IPA_NA[k], `chưa có IPA của ${k} (${w})`); return IPA_NA[k].some((s) => ipa.includes(s)); });
const ipaGiai = (q, w) => { const m = new RegExp("(?:^|[^a-z'])" + w + " /([^/]+)/", "i").exec(q.x); assert.ok(m, `lời giải ghi phiên âm của “${w}”: ` + ten.get(q)); assert.ok(ipaKhop(w, m[1]), `phiên âm /${m[1]}/ của “${w}” khác nguyên âm của từ điển CMU: ` + ten.get(q)); };
// âm hỏi ở câu “Which word has the sound …”: kí hiệu IPA và âm CMU mang trọng âm
const AM_CMU = { "ɜː": /^ER[12]$/ };
// vần: từ nguyên âm mang trọng âm chính đến hết từ
const van = (c) => c.slice(c.findIndex((x) => /1$/.test(x))).map((x) => x.replace(/\d$/, "")).join(" ");
// nối phụ âm cuối với nguyên âm đầu (Unit 3, khung tr. 29): mọi cặp từ liền nhau của câu
const noiPN = (a, b) => doc(a).every((c) => !nguyenAm(c[c.length - 1])) && doc(b).every((c) => nguyenAm(c[0]));
// âm tiết (|) và âm tiết mang trọng âm chính (số sau dấu hai chấm)
const AT = { population: "pop|u|la|tion:3", community: "com|mu|ni|ty:2", environment: "en|vi|ron|ment:2", technology: "tech|nol|o|gy:2" };
const amTiet = (w) => { const [s, k] = AT[w].split(":"); return { parts: s.split("|"), k: +k }; };
const danh = (w) => { const { parts, k } = amTiet(w); return parts.slice(0, k - 1).join("") + "ˈ" + parts.slice(k - 1).join(""); };
Object.keys(AT).forEach((w) => {
  const { parts, k } = amTiet(w); assert.equal(parts.join(""), w, "âm tiết ghép lại thành từ: " + w);
  doc(w).forEach((c) => { const v = c.filter(nguyenAm); assert.equal(v.length, parts.length, `số âm tiết của “${w}” khác từ điển CMU`); assert.equal(v.findIndex((x) => /1$/.test(x)) + 1, k, `trọng âm chính của “${w}” khác từ điển CMU`); });
});
// dạng mạnh, dạng yếu của trợ động từ (Unit 1, khung tr. 9: has /həz/ ở đầu câu hỏi, /hæz/ ở cuối câu trả lời ngắn); be phải là trợ động từ (có V-ing)
const YEU = { has: "həz" }, MANH = { has: "hæz" };
const viTriTDT = (c) => { let m; if ((m = /^(Can|Does|Have|Do|Was|Were|Could|Has) .+\?$/.exec(c))) { assert.ok(!/^(Was|Were) /.test(c) || /ing\?$/.test(c), "be là trợ động từ: " + c); return ["đầu câu hỏi", m[1].toLowerCase()]; }
  if ((m = /^(?:Yes,|No, but|Of course) (?:it|I|she|he|they|we) (can|does|have|do|was|were|could|has)\.$/.exec(c))) return ["cuối câu trả lời ngắn", m[1]]; return assert.fail("chưa biết chỗ của trợ động từ: " + c); };
// từ của bài luyện âm Units 1–3 (tr. 9, 19, 29), Looking back (tr. 16, 26, 36), Review 1 (tr. 38): không dùng lại (trừ dạng rút gọn, my)
const SACH_AM = ("started working grandfather taught exercise eating healthily eat vegetables get early examined routine talk generation gap right avoid daily arguments good point continue discussion topic live grandparents sure next presenter speak rude parents listen homework " +
  "lives city centre future exciting new building west people come walk across famous bridge traffic jams biggest problem especially rush hour most beautiful visited like guided tour afternoon fine art museum built urban area last year many young want busy street great shops restaurants " +
  "government build smart south country apartment expensive afford living skyscraper enjoy best views sofa balcony huge windows").split(" ");
const tuPhatAm = new Map(), dungTu = (q, w) => { assert.ok(!tuPhatAm.has(w), `từ “${w}” đã dùng ở ${tuPhatAm.get(w)}, ${ten.get(q)}: mỗi câu một bộ từ riêng`); tuPhatAm.set(w, ten.get(q)); assert.ok(!SACH_AM.includes(w), `“${w}” là từ của bài luyện âm của sách: ` + ten.get(q)); };
// lựa chọn không trùng lựa chọn câu Pronunciation của ba kho trước; đáp án không trùng đáp án câu Pronunciation của kho nào khác
const luaChonPron = new Map();
TRUOC.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => q.o.forEach((o) => luaChonPron.set(o.toLowerCase(), tenTruoc.get(q))));
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta11-gk1-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
const motPA = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q) + " → " + d.join(" | ")); return d[0]; };
const LOAI_PA = [
  ["âm", /^Which word has the sound \/([^/]+)\/\?$/, (q, m) => { assert.ok(AM_CMU[m[1]], "chưa có âm CMU của /" + m[1] + "/"); q.o.forEach((o) => { dungTu(q, o); ipaGiai(q, o); }); return motPA(q, (o) => doc(o).some((c) => c.some((x) => AM_CMU[m[1]].test(x)))); }],
  ["trọng âm từ", /^Which word is stressed on the (first|second|third) syllable\?$/, (q, m) => {
    const k = { first: 1, second: 2, third: 3 }[m[1]]; q.o.forEach((o) => { dungTu(q, o); assert.ok(AT[o] && q.x.includes(danh(o)), `lời giải ghi dấu trọng âm của “${o}” (${AT[o] && danh(o)}): ` + ten.get(q)); });
    assert.equal(new Set(q.o.map((o) => amTiet(o).parts.length)).size, 1, "bốn từ cùng số âm tiết: " + ten.get(q)); return motPA(q, (o) => amTiet(o).k === k); }],
  ["số âm tiết", /^Which contracted form has two syllables\?$/, (q) => { q.o.forEach((o) => { dungTu(q, o); ipaGiai(q, o); assert.ok(/'/.test(o), "lựa chọn là dạng rút gọn: " + o); assert.equal(new Set(doc(o).map(soNA)).size, 1, "các cách đọc trong CMU cùng số âm tiết: " + o); }); return motPA(q, (o) => soNA(doc(o)[0]) === 2); }],
  ["vần", /^Which contracted form rhymes with the word ([a-z]+)\?$/, (q, m) => { const v = doc(m[1]).map(van); dungTu(q, m[1]); ipaGiai(q, m[1]); q.o.forEach((o) => { dungTu(q, o); ipaGiai(q, o); assert.ok(/'/.test(o), "lựa chọn là dạng rút gọn: " + o); }); return motPA(q, (o) => doc(o).some((c) => v.includes(van(c)))); }],
  ["nối âm", /^Which two words do we usually link when we say this sentence naturally\? “([^”]+)\.”$/, (q, m) => {
    const w = m[1].toLowerCase().split(" "), cap = w.slice(1).map((x, i) => [w[i], x]); w.forEach((x) => dungTu(q, x));
    q.o.forEach((o) => assert.ok(cap.some((c) => c.join(" ") === o), `“${o}” là hai từ liền nhau của câu: ` + ten.get(q)));
    const noi = cap.filter(([a, b]) => noiPN(a, b)).map((c) => c.join(" ")); assert.equal(noi.length, 1, "đúng một chỗ nối phụ âm với nguyên âm trong câu: " + noi.join(", ")); return noi[0]; }],
  ["dạng mạnh, dạng yếu", /^How do we usually say ([a-z]+) in this conversation\? “([^”]+\?)” – “([^”]+\.)”$/, (q, m) => {
    const t = m[1], y = `/${YEU[t]}/`, h = `/${MANH[t]}/`; assert.deepEqual([viTriTDT(m[2]), viTriTDT(m[3])], [["đầu câu hỏi", t], ["cuối câu trả lời ngắn", t]], "cùng một trợ động từ ở đầu câu hỏi, cuối câu trả lời ngắn: " + ten.get(q));
    const want = `${y} in the question, ${h} in the answer`; assert.deepEqual(q.o.slice().sort(), [want, `${h} in the question, ${y} in the answer`, `${y} in both sentences`, `${h} in both sentences`].sort(), "đủ bốn cách ghép dạng mạnh, dạng yếu: " + ten.get(q)); return want; }],
];
const UNIT_PA = { "dạng mạnh, dạng yếu": 1, "số âm tiết": 2, "vần": 2, "nối âm": 3 }, MUC_PA = { "âm": 1, "trọng âm từ": 1, "số âm tiết": 1, "vần": 2, "nối âm": 2, "dạng mạnh, dạng yếu": 2 }, loaiPA = new Map();
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => assert.ok(!luaChonPron.has(o.toLowerCase()), `lựa chọn “${o}” đã dùng ở ${luaChonPron.get(o.toLowerCase())}: ` + ten.get(q)));
  const l = LOAI_PA.find(([, re]) => re.test(q.q)); assert.ok(l, "câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.equal(q.o[0], l[2](q, l[1].exec(q.q)), "đáp án câu Pronunciation: " + ten.get(q));
  assert.equal(q.lv, MUC_PA[l[0]], `câu hỏi ${l[0]} ở mức ${MUC_PA[l[0]]}: ` + ten.get(q));
  loaiPA.set(q, l[0]); n++;
});
assert.equal(new Set(loaiPA.values()).size, PRON.length, "mỗi câu Pronunciation hỏi một điều khác nhau");
assert.deepEqual([...new Set([...loaiPA.values()].map((l) => UNIT_PA[l]).filter(Boolean))].sort(), [1, 2, 3], "câu Pronunciation của kho có đủ phần ngữ âm của Units 1–3");
{ // bộ tính tự thử
  assert.ok(noiPN("plays", "old") && !noiPN("my", "sister") && !noiPN("sister", "plays") && !noiPN("old", "songs") && van(doc("they're")[0]) === "EH R" && van(doc("you're")[0]) !== "EH R" && ipaKhop("heart", "hɑːt") && !ipaKhop("heart", "hɜːt")
    && viTriTDT("Of course she does.")[0] === "cuối câu trả lời ngắn" && viTriTDT("Has it rained?")[0] === "đầu câu hỏi", "bộ tính ngữ âm tự thử");
}

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q) + " → " + d.join(" | ")); return d[0]; };
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const tron = (q) => q.q.replace(/^Write the correct form of the (word|verb) in brackets\. /, "");
// Unit 1 (Remember! tr. 10): [quá khứ đơn, quá khứ phân từ]; thì của một mệnh đề; dấu hiệu thời gian; sau since + mệnh đề là quá khứ đơn
const DT1 = { throw: ["threw", "thrown"], call: ["called", "called"], play: ["played", "played"], move: ["moved", "moved"], have: ["had", "had"], stop: ["stopped", "stopped"], sleep: ["slept", "slept"], clean: ["cleaned", "cleaned"], hurt: ["hurt", "hurt"] };
const QK1 = new Set(Object.values(DT1).map((v) => v[0])), PP1 = new Set(Object.values(DT1).map((v) => v[1]));
const thiU1 = (c) => { const w = tuOf(c).filter((x) => !["just", "not", "you"].includes(x)), i = w.findIndex((x) => ["have", "has", "haven't", "hasn't"].includes(x));
  if (i >= 0 && PP1.has(w[i + 1])) return "hoàn thành";
  const j = w.findIndex((x) => x === "did" || x === "didn't"); if (j >= 0) return DT1[w[j + 1]] ? "đơn" : null;
  return i < 0 && w.some((x) => QK1.has(x) || x === "was" || x === "were") ? "đơn" : null; };
const DAU_DON = /\b(last (spring|year|month|night)|in (19|20)\d\d|ago)\b/i, DAU_HT = /\b(just|since then|so far)\b/i;
// [mệnh đề, thì cần dùng] của câu
const veU1 = (s) => { const t = s.replace(/[.?]$/, ""); let m;
  if ((m = /^(When (?:we|I|they) were younger), (.+)$/.exec(t))) return [[m[1], "đơn"], [m[2], "đơn"]];
  if ((m = /^(.+?) since ((?:he|she|we|they|I) .+)$/.exec(t))) return [[m[1], "hoàn thành"], [m[2], "đơn"]];
  return t.split(/, and (?=(?:I|he|she|we|they)\b)/).map((c) => [c, /^When (did|have|has) /.test(c) || DAU_DON.test(c) ? "đơn" : DAU_HT.test(c) ? "hoàn thành" : assert.fail("chưa thấy dấu hiệu thời gian: " + c)]); };
const u1Dung = (s) => veU1(s).every(([c, can]) => thiU1(c) === can);
assert.ok(u1Dung("The dentist has just called my name.") && !u1Dung("He has just threw it away.") && !u1Dung("My back hasn't hurt since I have thrown it away.") && !u1Dung("When have you had your last check?") && !u1Dung("We have moved here in 2001."), "u1Dung tự thử");
// việc bắt đầu trong quá khứ và nay vẫn còn: hiện tại hoàn thành với for + khoảng thời gian (không có ago), since + mốc
const u1Nghia = (s) => (/\bfor [a-z]+ years ago\b|\bsince [a-z]+ years\b/.test(s) ? "sai luật" : /\bhas been\b/.test(s) ? "còn tiếp diễn" : /\bwas\b/.test(s) ? "đã hết" : "sai luật");
const DE_NGHI = /^(Is there anything else I can do|Can I help you|Let me help you|Can I give you a hand)\b/; // khung tr. 15
// Unit 2 (Remember! tr. 20): ý và thời gian của động từ khuyết thiếu; đúng dạng theo chủ ngữ (3: ngôi thứ ba số ít, n: I, we, you, they, số nhiều)
const DTKT = { must: ["cần", "hiện tại"], "needs to": ["cần", "hiện tại"], "have to": ["cần", "hiện tại"], "has to": ["cần", "hiện tại"], "mustn't": ["cấm", "hiện tại"], "don't have to": ["không cần", "hiện tại"], "doesn't have to": ["không cần", "hiện tại"],
  should: ["nên", "hiện tại"], "shouldn't": ["không nên", "hiện tại"], "had to": ["cần", "quá khứ"] };
const DTKT_RE = /\b(doesn't have to|don't have to|mustn't|must|shouldn't|should|needs to|had to|have to|has to)\b/;
const dtkt = (s) => { const m = DTKT_RE.exec(mot(s)); assert.ok(m, "không có động từ khuyết thiếu: " + s); return DTKT[m[1]]; };
const CHU2 = { "my father": "3", "my brother": "3", "my sister": "3", "my grandmother": "3", i: "n", we: "n", "my cousins": "n", "your parents": "n", you: "n", teenagers: "n" };
const GOC2 = new Set(["cook", "work", "be", "finish", "tell", "try", "take", "call"]);
const dtktDung = (s) => { const t = mot(s).replace(/[.?]$/, ""); let m;
  if ((m = /^(do|does|did) (.+?) have to ([a-z]+)\b/.exec(t))) { assert.ok(CHU2[m[2]], "chưa có chủ ngữ: " + m[2]); return (m[1] === "did" || (m[1] === "does") === (CHU2[m[2]] === "3")) && GOC2.has(m[3]); }
  const k = Object.keys(CHU2).filter((x) => t.startsWith(x + " ")).sort((a, b) => b.length - a.length)[0]; if (!k) return false;
  const con = t.slice(k.length + 1);
  if ((m = /^(must|mustn't|should|shouldn't) ([a-z]+)\b/.exec(con))) return GOC2.has(m[2]); // không có to, không thêm -s (musts)
  if ((m = /^(have|has|don't have|doesn't have|had) to ([a-z]+)\b/.exec(con))) return (m[1] === "had" || /^(has|doesn't)/.test(m[1]) === (CHU2[k] === "3")) && GOC2.has(m[2]);
  return false; };
assert.ok(!dtktDung("My father don't have to cook.") && dtktDung("My father doesn't have to cook.") && !dtktDung("You must to be quiet.") && !dtktDung("My brother musts finish it.") && dtktDung("Did your parents have to work?") && !dtktDung("Does I have to take it?") && !dtktDung("Do I must take it?"), "dtktDung tự thử");
// xin phép (Would you mind if I + quá khứ đơn, Do you mind if I + hiện tại đơn), cho phép, từ chối (khung tr. 25)
const XIN_PHEP = /^(Would you mind if I used|Do you mind if I use)$/, CHO_PHEP = /^No, not at all\b/, TU_CHOI = /^(I'm afraid that's not possible\. |No, please don't|Yes, I do mind|Sorry, it's too cold)\b/;
const DANG_TU = { free: "freedom" };
// Unit 3 (Remember! tr. 30): động từ trạng thái không dùng ở thể tiếp diễn, trừ khi chỉ hành động (HANH_DONG); động từ nối + tính từ (TT_NOI)
const TRANG_THAI = { preferring: "prefer", owning: "own", having: "have", seeming: "seem", smelling: "smell", sounding: "sound", thinking: "think", looking: "look", knowing: "know" }, HANH_DONG = /^(having a party|thinking of|looking (for|at))\b/;
const NOI_V = /\b(looks?|sounds?|smells?|seems?|becomes?) ((?:(?:very|really) )*)([a-z]+)/, TT_NOI = new Set(["modern", "pleasant", "quiet", "great", "dangerous", "strange"]);
const u3Dung = (s) => { const t = mot(s); let co = false;
  for (const m of t.matchAll(/\b(?:am|is|are|'m|'re|'s) (?:you |we |they |he |she |it )?([a-z]+ing)\b((?: [a-z]+){0,2})/g)) if (TRANG_THAI[m[1]]) { if (!HANH_DONG.test(m[1] + m[2])) return false; co = true; }
  if (/\b(do|does) (you|we|they|he|she|it) [a-z]+ing\b/.test(t)) return false;
  const k = NOI_V.exec(t); if (k) return TT_NOI.has(k[3]);
  assert.ok(co || /\b(prefer|own|have|belong|need|like|know)s?\b/.test(t), "chưa có điểm ngữ pháp của Unit 3: " + s); return true; };
assert.ok(!u3Dung("We are owning a flat, but we are looking for a house.") && u3Dung("We own a flat, but we are looking for a house.") && !u3Dung("Your flat looks like very modern.") && !u3Dung("The tower seems dangerously.") && u3Dung("They are having a party.") && !u3Dung("The flats are having two rooms.") && !u3Dung("Why are you preferring it?") && !u3Dung("Why do you preferring it?"), "u3Dung tự thử");
// chắc chắn, không chắc chắn (khung tr. 35); ý của câu nói về một việc sẽ xảy ra; lí do ủng hộ hay phản đối: ý “không ai còn dùng tiền giấy”, việc mượn tấm bản đồ
const CHAC = /\b(absolutely sure|completely sure|everyone knows that|it is certain that)\b/i, KHONG_CHAC = /\b(not sure (this|that)|don't know for sure|some doubt in my mind)\b/i;
const yChac = (s) => (KHONG_CHAC.test(s) || /^I think that\b.*\bmay not\b/.test(s) ? "không chắc" : /\bsure that\b.*\bwon't\b/.test(s) ? "chắc là không" : CHAC.test(s) ? "chắc là có" : /^I know when\b/.test(s) ? "biết rõ" : assert.fail("chưa biết ý của câu: " + s));
const LI_DO = { "pay for everything in cash": "phản đối", "take bank cards": "ủng hộ", "hasn't used any notes or coins": "ủng hộ", "quick and easy": "ủng hộ",
  "the only copy": "phản đối", "bring it back": "ủng hộ", "two more of them": "ủng hộ", "a bag to keep it dry": "ủng hộ" };
const liDo = (o) => { const k = Object.keys(LI_DO).filter((x) => o.includes(x)); assert.equal(k.length, 1, "chưa có lí do trong LI_DO: " + o); return LI_DO[k[0]]; };
// Cloze: cụm từ ở chỗ trống (1); loại từ ở (2); ở (3): as + tính từ + as, neither of us (hai người, động từ số ít, ý phủ định), such a + danh từ + that
const CUM = { "no-lift": [/^On the first Monday, Mum's legs hurt so much that she had to take a ___ on every floor\.$/, "rest"], "car-songs": [/^I thought we had nothing in ___\.$/, "common"], "saturday-streets": [/^At first, many shop owners were ___ the plan, because they were afraid of losing customers\.$/, "against"] };
const LOAI_TU = { quickly: "trạng từ", quick: "tính từ", quicker: "tính từ so sánh hơn", quickest: "tính từ so sánh nhất", suggestion: "danh từ", suggest: "động từ", suggested: "động từ quá khứ", suggesting: "V-ing",
  cyclists: "danh từ chỉ người", cycling: "danh từ chỉ hoạt động", cycled: "động từ quá khứ", motorcycles: "danh từ chỉ xe" };
const DAI_TU = { neither: ["hai", "số ít", "phủ định"], either: ["hai", "số ít", "khẳng định"], both: ["hai", "số nhiều", "khẳng định"], all: ["từ ba", "số nhiều", "khẳng định"] };
const loaiTu = (q, l) => { q.o.forEach((o) => assert.ok(LOAI_TU[o], `chưa có loại từ của “${o}”: ` + ten.get(q))); return motLuaChon(q, (o) => LOAI_TU[o] === l); };
// câu tìm lỗi: câu trong đề sai luật, câu sửa đúng luật và có trong lời giải
const suaLoi = (q, a, b, f) => { const c = LOI.exec(q.q)[1], dung = c.replace(a, b); assert.ok(c !== dung && !f(c) && f(dung) && q.x.includes(dung.replace(/\.$/, "")), "câu trong đề sai luật, câu sửa đúng luật và có trong lời giải: " + dung); return a; };
const CHECKS = [
  // Unit 1: quá khứ đơn, hiện tại hoàn thành; đề nghị giúp
  { ng: 1, diem: "thi", has: "Dad's back hasn't hurt at all since he ___ (throw)", right: (q) => { const c = tron(q), want = DT1.throw[0]; assert.ok(u1Dung(c.replace("___ (throw)", want)) && !u1Dung(c.replace("___ (throw)", "has thrown")), "sau since + mệnh đề: quá khứ đơn"); return want; } },
  { ng: 1, diem: "thi", has: DUNG, tf4: "The dentist has just called", right: (q) => q.o.map(u1Dung) },
  { has: "Nurse: “Here is your medicine. ___”", right: (q) => { assert.ok(/Phong: “No, that's everything\. Thanks for your help\.”/.test(q.q), "Phong không cần gì thêm và cảm ơn"); return motLuaChon(q, (o) => DE_NGHI.test(o)); } },
  { ng: 1, diem: "thi", has: "Minh joined the judo club two years ago", right: (q) => { const m = /^(\w+) joined (the judo club) two years ago, and he is still a member\.$/.exec(GAN.exec(q.q)[1]), want = `${m[1]} has been a member of ${m[2]} for two years.`;
    assert.deepEqual(q.o.filter((o) => u1Nghia(o) === "còn tiếp diễn"), [want], "đúng một câu nói Minh vẫn là thành viên, đúng luật for, since"); return want; } },
  { ng: 1, diem: "thi", has: "Trainer: “Not yet, sorry. I ___ it, and it's still wet.”", right: (q) => motLuaChon(q, (o) => /^have just /.test(o) && u1Dung(`I ${o} it.`)) },
  { ng: 1, diem: "thi", has: "My mother has stopped drinking coffee two weeks ago", right: (q) => suaLoi(q, "has stopped", "stopped", u1Dung) },
  // Unit 2: must, have to, should; xin phép, cho phép, từ chối; dạng của từ
  { ng: 2, diem: "dtkt", has: "I haven't phoned Grandma for two weeks", right: (q) => { assert.ok(/^I haven't .+, and I really miss her\. I ___ her tonight\.$/.test(q.q), "người nói tự thấy cần gọi, tối nay"); q.o.forEach((o) => assert.ok(dtktDung(`I ${o} her tonight.`), "lựa chọn nào cũng đúng dạng: " + o)); return motLuaChon(q, (o) => dtkt(o).join() === "cần,hiện tại"); } },
  { has: "Linh: “___ your umbrella?", right: (q) => { assert.ok(/Nam: “No problem\./.test(q.q), "Nam cho phép"); return motLuaChon(q, (o) => XIN_PHEP.test(o)); } },
  { ng: 2, diem: "dtkt", has: "it was necessary for Grandpa to cross the river by boat", right: (q) => { const m = /^Before the bridge was built, it was necessary for (Grandpa) to (cross the river by boat)\.$/.exec(GAN.exec(q.q)[1]), want = `${m[1]} had to ${m[2]} before the bridge was built.`;
    assert.deepEqual(q.o.filter((o) => dtkt(o).join() === "cần,quá khứ"), [want], "đúng một câu nói việc cần làm trong quá khứ"); return want; } },
  { ng: 2, diem: "dtkt", has: "", order: "Teenagers", right: (q) => { const c = q.o.join(" "); assert.ok(dtktDung(c) && dtkt(c)[0] === "nên"); return null; } },
  { ng: 2, diem: "dtkt", has: "It isn't her choice: it's Grandpa's rule.", right: (q) => { assert.ok(/\bevery evening\./.test(q.q), "việc hiện nay"); q.o.forEach((o) => assert.ok(dtktDung(`My sister ${o} her drum practice.`), "lựa chọn nào cũng đúng dạng: " + o)); return motLuaChon(q, (o) => dtkt(o).join() === "cần,hiện tại"); } },
  { has: "Nam: “Can I take this old map home tonight?”", right: (q) => { assert.ok(TU_CHOI.test(/teacher: “([^”]+)”/.exec(q.q)[1]), "thầy cô từ chối: câu sau là lí do"); return motLuaChon(q, (o) => liDo(o) === "phản đối"); } },
  { ng: 2, diem: "dtkt", has: DUNG, tf4: "My father don't have to", right: (q) => q.o.map(dtktDung) },
  { ng: 2, diem: "dtkt", has: "It is wrong for parents to read their children's messages in secret.", right: (q) => { const m = /^It is wrong for (parents) to (.+)\.$/.exec(GAN.exec(q.q)[1]), want = `${hoa(m[1])} shouldn't ${m[2]}.`;
    assert.deepEqual(q.o.filter((o) => dtkt(o)[0] === "không nên"), [want], "đúng một câu nói việc không nên làm"); return want; } },
  { ng: 2, diem: "dtkt", has: "Phong: “___ my shoes off before I go in?”", right: (q) => { assert.ok(/Grandma: “No, keep them on\. The floor is wet\.”$/.test(q.q), "Phong hỏi có cần không"); return motLuaChon(q, (o) => dtktDung(o + " my shoes off?")); } },
  { has: "Lan: “Do you mind if I open the window?”", right: (q) => { assert.ok(/It's really hot in here\.”$/.test(q.q), "bà cũng thấy nóng: cho phép"); q.o.slice(1).forEach((o) => assert.ok(TU_CHOI.test(o), "lựa chọn sai không cho: " + o)); return motLuaChon(q, (o) => CHO_PHEP.test(o)); } },
  { ng: 2, diem: "dang-tu", has: "Young people today have more ___ (free) to choose", right: (q) => { assert.ok(/\bmore ___ \(free\) to choose their own jobs than their grandparents did\./.test(q.q), "sau more, trước to choose: danh từ"); return DANG_TU.free; } },
  { ng: 2, diem: "dtkt", has: "", order: "My cousins", right: (q) => { const c = q.o.join(" "); assert.ok(dtktDung(c) && dtkt(c)[0] === "cần" && /\bwhere they are going\b/.test(c), "have to; câu hỏi gián tiếp giữ trật tự câu kể"); return null; } },
  // Unit 3: động từ trạng thái, động từ nối; chắc chắn, không chắc chắn
  { ng: 3, diem: "trang-thai", has: "the underground to the bus?", right: (q) => motLuaChon(q, (o) => /^do you /.test(o) && u3Dung(`Why ${o} the underground?`)) },
  { has: "nobody here will use paper money by 2040", right: (q) => { assert.ok(CHAC.test(/Nam: “([^”]+)”/.exec(q.q)[1]) && KHONG_CHAC.test(/Hoa: “([^”]+)”/.exec(q.q)[1]), "Nam chắc chắn, Hoa không chắc: cần lí do phản đối"); return motLuaChon(q, (o) => liDo(o) === "phản đối"); } },
  { ng: 3, diem: "noi", has: "Your new flat looks like very modern", right: (q) => suaLoi(q, "looks like", "looks", u3Dung) },
  { ng: 3, diem: "trang-thai", has: "My aunt is thinking of opening a café on her roof.", right: (q) => { assert.ok(u3Dung(GAN.exec(q.q)[1]), "think of + V-ing: đang có ý định"); return motLuaChon(q, (o) => /\bmight open\b.*\bhasn't decided yet\b/.test(o)); } },
  { ng: 3, diem: "noi", has: "Something in this lift ___ (smell)", right: (q) => { const c = tron(q).split(/(?<=\.) /)[0], want = "smells"; assert.ok(u3Dung(c.replace("___ (smell)", want)) && !u3Dung(c.replace("___ (smell)", "is smelling"))); return want; } },
  { has: "There's some doubt in my mind that the new tram will open in May.", right: (q) => { const y = yChac(GAN.exec(q.q)[1]); assert.equal(y, "không chắc"); return motLuaChon(q, (o) => yChac(o) === y); } },
  { ng: 3, diem: "noi", has: "", order: "Life near a noisy airport", right: (q) => { assert.ok(u3Dung(q.o.join(" "))); return null; } },
  { ng: 3, diem: "trang-thai", has: "My parents are knowing all our neighbours", right: (q) => suaLoi(q, "are knowing", "know", u3Dung) },
  { ng: 3, diem: "noi", has: "Guide: “It ___ a popular place for young artists.”", right: (q) => { assert.ok(/“How has your town changed\?”/.test(q.q), "hỏi bằng hiện tại hoàn thành"); return "has " + "become"; } }, // become – became – become
  { has: "Which speaker is NOT certain about the future?", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(CHAC.test(o), "lựa chọn sai tỏ ý chắc chắn: " + o)); return motLuaChon(q, (o) => KHONG_CHAC.test(o)); } },
  { ng: 3, diem: "trang-thai", has: DUNG, tf4: "Most flats in this building", right: (q) => q.o.map(u3Dung) },
  { ng: 3, diem: "noi", has: "It seems that the old tower is dangerous.", right: (q) => { const m = /^It seems that (the old tower) is (dangerous)\.$/.exec(GAN.exec(q.q)[1]), want = `${hoa(m[1])} seems ${m[2]}.`; assert.deepEqual(q.o.filter(u3Dung), [want], "đúng một câu đúng luật"); return want; } },
  // Cloze
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cum.test(cauTrong(q)), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { diem: "trang-tu", has: "", p: "no-lift", k: 2, right: (q) => { assert.ok(/\bshe could climb all twelve floors quite ___\.$/.test(cauTrong(q)), "sau động từ climb và tân ngữ: trạng từ"); return loaiTu(q, "trạng từ"); } },
  { diem: "so-sanh-bang", has: "", p: "no-lift", k: 3, right: (q) => { assert.ok(/^Best of all, Mum says that she feels ___ she did ten years ago\.$/.test(cauTrong(q)), "tin vui (Best of all): không yếu hơn trước; as + tính từ + as"); return motLuaChon(q, (o) => /^as [a-z]+ as$/.test(o)); } },
  { diem: "danh-tu", has: "", p: "car-songs", k: 2, right: (q) => { assert.ok(/\bshe made a ___\.$/.test(cauTrong(q)), "sau a, cuối câu: danh từ"); return loaiTu(q, "danh từ"); } },
  { diem: "neither", has: "", p: "car-songs", k: 3, right: (q) => { assert.ok(/^Dad and I still play it in the car today, and ___ of us wants to turn it off\.$/.test(cauTrong(q)), "hai người, động từ số ít (wants), không ai muốn tắt"); return motLuaChon(q, (o) => DAI_TU[o].join() === "hai,số ít,phủ định"); } },
  { diem: "danh-tu-nguoi", has: "", p: "saturday-streets", k: 2, right: (q) => { assert.ok(/\bpopular with ___, who can ride there safely\.$/.test(cauTrong(q)), "who: danh từ chỉ người"); return loaiTu(q, "danh từ chỉ người"); } },
  { diem: "such-that", has: "", p: "saturday-streets", k: 3, right: (q) => { assert.ok(/^The first month was ___ that the council\b/.test(cauTrong(q)), "… that chỉ kết quả, trước đó là cụm danh từ đếm được số ít"); return motLuaChon(q, (o) => /^such an? [a-z]+$/.test(o)); } },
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
  // mỗi phần có đủ các điểm ngữ pháp của Units 1–3: quá khứ đơn, hiện tại hoàn thành; động từ khuyết thiếu; động từ trạng thái; động từ nối
  const co = new Set(qs.filter((q) => nguPhap.has(q)).map((q) => diem.get(q)));
  ["thi", "dtkt", "trang-thai", "noi"].forEach((d) => assert.ok(co.has(d), `${id}: thiếu điểm ngữ pháp “${d}”`));
});
{ const cl = kho.filter((q) => q.topic === "Cloze" && diem.has(q)).map((q) => diem.get(q)); assert.equal(new Set(cl).size, cl.length, "điểm của các chỗ trống đoạn điền trùng nhau"); }
// câu Everyday English đặt đúng Unit theo khung của sách
[[DE_NGHI, 1], [XIN_PHEP, 2], [CHO_PHEP, 2], [TU_CHOI, 2], [CHAC, 3], [KHONG_CHAC, 3]].forEach(([re, u]) => kho.filter((q) => q.type === "mc" && re.test(q.o[0]) && !q.p).forEach((q) => assert.equal(unitOf(q), u, `câu Everyday English của Unit ${u}: ` + ten.get(q))));

/* ---------- câu từ vựng: từ của Unit (sách kiểm tra ở dưới) ---------- */
const TU = { 1: ["examines", "balanced", "food poisoning", "life expectancy", "antibiotics", "properly", "germs", "fitness", "give up"],
  2: ["extended families", "screen time", "digital native", "adapt", "conflicts", "honesty"], 3: ["skyscraper", "infrastructure", "city dwellers", "operate", "interact", "sense of community"] };
const GOC = { examines: "examine", antibiotics: "antibiotic", germs: "germ", "extended families": "extended family", conflicts: "conflict", "city dwellers": "city dweller" }; // chữ tìm trong trang sách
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
  "sunday-meeting": [["An old diary", "Mr Thanh found his old school diary in a box under the stairs"],
    [["Phones are not allowed at the family meetings.", true, "Nobody may touch a phone"], ["A new idea becomes a rule as soon as someone asks for it.", false, "The family tries each new idea for two weeks before making a decision"],
      ["The children asked their father to change one of his habits.", true, "His children asked him to stop reading work emails at the dinner table"], ["Chi's mother still decides what Chi wears on some special days.", true, "her mother still chooses what she wears at weddings"]],
    ["Both sides have learnt to hear each other's reasons.", "now my parents tell me why they say no, and I tell them why I ask", "Sometimes they change their minds. Sometimes I do."]],
  "green-sign": [["She can't climb high steps easily.", "walks with a stick, and one high step is enough to keep her outside"],
    [["All the groups in Vy's class visited shops for the project.", false, "Most groups drew flying cars and glass towers"], ["Most of the sixty places did not pass the test at first.", true, "Only four places passed the test"],
      ["The baker paid a company to make the slope for his shop.", false, "A baker spent one weekend building a small wooden slope"], ["There are now similar projects in some other towns.", true, "students in three other towns are asking the same questions on their own streets"]],
    ["Changes for one group of people often help other groups, too.", "People like Vy's grandmother are not the only ones who use the slopes", "a door that is easy for her is easy for everyone"]],
  "breakfast-table": [["She asked students who came to her room.", "she started to ask each of them the same question"],
    [["Ms Tam became a school nurse two years ago.", false, "has worked as the school nurse at Hoa Binh High School for twelve years"], ["She gave the students a long talk about healthy food.", false, "Ms Tam did not give them a long talk about health"],
      ["All the eggs were sold on the first morning.", false, "On the first day, most of the eggs were still there when lessons started"], ["Some families gave food to the project.", true, "Parents also brought eggs and fruit from their gardens"]],
    ["They paid even when nobody was watching.", "Nobody stood behind the table", "there was always the right amount of money in the box"]],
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
  const deBai = kho.map((q) => ({ at: ten.get(q), k: khoa(q) })).concat(KHAC11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: khoa(q) }))));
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
   Như tests/ta10-gk1.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô), trừ câu của hai đoạn đọc khác nhau (đáp án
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
  "Which word has the sound", "Which word is stressed on the third syllable?"];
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
// đã xem tay: dòng của tests/soat-nhap.js (đếm cả lựa chọn sai); hai cụm chắc chắn, không chắc chắn này là lựa chọn sai của câu kia
const DA_XEM_CHU_DE = ["ta11-ck1-de2#10 → ta11-gk1-de2#17: there can't be", "ta11-ck1-de2#10 → ta11-gk1-de2#17: can't be any", "ta11-ck1-de2#10 → ta11-gk1-de2#17: be any doubt",
  "ta11-ck1-ngau-nhien#14 → ta11-gk1-ngau-nhien#17: i don't know", "ta11-ck1-ngau-nhien#14 → ta11-gk1-ngau-nhien#17: don't know for", "ta11-ck1-ngau-nhien#14 → ta11-gk1-ngau-nhien#17: know for sure"];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của ba kho trước đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("a nurse ___ our eyes, ears and teeth"), e = cauCua("Warm up ___ before you run"), sua = (q, them) => { const r = Object.assign({}, q, { x: q.x + them }); if (q.p) PSG_TRUOC.set(r, psgCua(q)); return r; };
  assert.ok(doLo([a, sua(e, " The doctor examined me.")], (q) => q.topic).some((s) => /: examin$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("Dad's back hasn't hurt at all since he ___");
  assert.ok(doLo([c, sua(e, " She threw the ball.")], (q) => q.topic).some((s) => /: threw$/.test(s)), "bộ dò phải bắt được đáp án câu điền ở lời giải câu khác");
  const cl = kho.find((q) => q.p === "no-lift" && q.lv === 3), rd = kho.find((q) => q.p === "sunday-meeting" && q.lv === 1);
  assert.ok(doLo([cl, sua(rd, " He is as strong as his son.")], (q) => q.topic).some((s) => /: as strong as$/.test(s)), "bộ dò phải bắt được đáp án Cloze ở câu của bài đọc cùng đề");
  const r = kho.find((q) => q.p === "breakfast-table" && q.lv === 1), tr = truocCD.find((q) => q.topic === "Reading" && q.type === "mc"), gia = sua(tr, " She asked students in the class.");
  assert.ok(doLo([r, gia], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: she asked student$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 9, 10, 12 (9-ta.js, 10-ta.js, 12-ta.js) và các kho Tiếng Anh 11 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
{
  const khac = BANKS.filter((b) => ["9-ta.js", "10-ta.js", "12-ta.js"].includes(b.file) || KHAC11.includes(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length)), capKhac = khac.map((o) => capCua(o.q));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o, i) => { const d = capKhac[i], chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 9-ta.js, 10-ta.js, 12-ta.js, các kho Tiếng Anh 11 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 9, 10, 12 hay kho Tiếng Anh 11 khác");
}

/* ---------- sách: tên Unit, khung Remember!, Everyday English, luyện âm, từ của Unit, từ đã học, không chép sách, nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/ta10-gk1.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  // trang của từng Unit (Contents: Unit 1 tr. 8, Unit 2 tr. 18, Unit 3 tr. 28, Review 1 tr. 38, Unit 4 tr. 42); từ Glossary của Unit 1–3
  // (tr. 124, 125, chữ OCR lẫn cột) chép từ ảnh page-126, page-127 ở GLOSS (như tests/ta11-ck1.js)
  const BAT_DAU = { 1: 8, 2: 18, 3: 28 }, HET = { 1: 18, 2: 28, 3: 38 }, HET_REVIEW1 = 42;
  const GLOSS = { 1: "antibiotic bacteria balanced cut down on diameter disease energy examine fitness food poisoning germ give up illness infection ingredient life expectancy muscle nutrient organism press-up properly recipe regular spread star jump strength suffer treatment tuberculosis virus work out",
    2: "adapt argument characteristic conflict curious digital native experience extended family freedom generation gap hire honesty individualism influence limit nuclear family screen time social media value view",
    3: "article card reader city dweller cycle path efficiently high-rise infrastructure interact liveable neighbourhood operate pedestrian privacy roof garden sense of community sensor skyscraper smart city sustainable traffic jam urban centre" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f11), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
  });
  assert.ok(mucLuc.includes("| 38 | page-040 | Review 1 |") && mucLuc.includes("| 124 | page-126 | Glossary |"), "mục lục ghi Review 1, Glossary");
  const chuUnit = (u) => (trangDen(BAT_DAU[u], HET[u]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\|/g, "i").replace(/\s+/g, " ");
  // khung Remember!, Everyday English, khung luyện âm có các điểm được hỏi (chữ OCR; OCR đọc I thành |, dính chữ ở khung tr. 25)
  const CO = { 1: ["strong and weak forms of", "do not receive stress and are", "at the end of short answers", "something that started and finished in", "often used with since, for", "often used with just or recently", "is there anything (else) i can do for you"],
    2: ["contracted forms", "say it is necessary to do something at present", "obligations in the past or in the future", "when the speaker decides what is necessary, we use must", "that something is not necessary", "to give advice", "would you mind if i (went)", "that's not possible", "i'm afraid not", "freedom, honesty"],
    3: ["linking final consonants to", "a word beginning with a vowel sound", "stative verbs describe a state", "hate, love, prefer", "used in the continuous form to describe", "a linking verb is used to link the subject with", "there can't be any doubt that", "i'm not sure this is true", "i don't know for sure that"] };
  Object.entries(CO).forEach(([u, cs]) => cs.forEach((c) => assert.ok(chuUnit(+u).includes(c), `trang Unit ${u} có “${c}”`)));
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–10 và các trang lớp 11 đến hết Unit N, cộng GLOSS của Unit 1 đến Unit N;
  // câu Pronunciation, Cloze, Reading đến hết Review 1. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "nam linh mai lan phong hoa minh bin quan chi vy le tam tet binh".split(" ");
  const META = "noun nouns verb verbs adjective adverb singular continuous infinitive syllable syllables stressed auxiliary contracted consonant vowel perfect".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU_ = SACH.filter((f) => /lop-([456789]|10)[\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU_ + " " + trangDen(1, het) + " " + [1, 2, 3].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW1, 3) }; [1, 2, 3].forEach((u) => (HOC[u] = hocDen(HET[u], u)));
  const BQT = { went: "go", gone: "go", made: "make", took: "take", taken: "take", came: "come", gave: "give", given: "give", saw: "see", spoke: "speak", wrote: "write", written: "write", got: "get", grew: "grow", grown: "grow", taught: "teach", said: "say", won: "win", thought: "think",
    felt: "feel", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose", told: "tell", met: "meet", left: "leave", done: "do", kept: "keep", paid: "pay", brought: "bring", fed: "feed", fell: "fall", bought: "buy", sold: "sell", held: "hold", heard: "hear",
    lost: "lose", spent: "spend", learnt: "learn", sang: "sing", ran: "run", wore: "wear", worn: "wear", forgot: "forget", ate: "eat", began: "begin", begun: "begin", found: "find", sat: "sit", stood: "stand", known: "know", drew: "draw", became: "become", threw: "throw", thrown: "throw", slept: "sleep", hurt: "hurt" };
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
  const khac = BANKS.filter((b) => !/^ta11-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA11 GK1 OK");
