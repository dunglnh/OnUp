// Kiểm tra ngân hàng Tiếng Anh 10 cuối năm của Phiên N10-ck2-ta (data/banks/10-ta.js, ta10-ck2-*), theo mẫu tests/ta10-gk2.js,
// tests/ta8-ck2.js, tests/ta12-ck2.js và các ý chung của nhóm “Lớp 10, cuối năm: đã xong 16/12/2026” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận [Biết,
// Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 6–10 (tên theo Contents), Cloze, Reading; Unit 9–10 là trọng tâm (nhiều câu hơn).
// Pronunciation, Unit 6–8, Cloze, Reading cùng chữ chủ đề với kho giữa kì II (ta10-gk2-*): đề “Ôn chủ đề” rút chung.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: Book map tr. 6 dạy nhịp điệu (Unit 9) và ngữ điệu (Unit 10; tr. 111: câu kể, câu hỏi Wh- xuống giọng ở cuối, câu hỏi
//   Yes-No lên giọng). Câu ngữ điệu: loại câu đọc từ chữ của câu (loaiCau), đúng một lựa chọn có ngữ điệu cuối câu như đề hỏi. Câu nhịp điệu:
//   từ nào trong câu cũng có loại từ ở LOAI_CAU (từ nội dung được nhấn: động từ chính, danh từ, tính từ, trạng từ; từ chức năng không nhấn),
//   đáp án là đúng các từ nội dung theo thứ tự trong câu, lựa chọn sai có từ chức năng; lời giải gọi tên mọi từ của câu được hỏi. Mỗi đề
//   một câu ngữ điệu (Biết) và một câu nhịp điệu (Hiểu); lựa chọn không trùng lựa chọn câu Pronunciation nào của kho giữa kì II.
// - Unit 6–8 (phần ôn): bị động với động từ khuyết thiếu (bdDung), so sánh (ssDung, TINH_TU), mệnh đề quan hệ (qhDung), lời mời và đáp lời
//   (NHAN_LOI, TU_CHOI, khung tr. 83), như tests/ta10-gk2.js.
// - Unit 9 (Remember! tr. 102): câu tường thuật: baoCau lùi thì (QK), đổi đại từ (bảng truyền vào), đổi trạng từ thời gian (DOI_TG: now →
//   then, next Sunday → the following Sunday…); baoHoi: câu hỏi Wh- giữ từ để hỏi, câu hỏi Yes-No dùng if, trật tự câu kể, lùi thì; xin lỗi
//   và đáp lời xin lỗi theo khung tr. 107 (XIN_LOI, DAP_XIN_LOI).
// - Unit 10 (Remember! tr. 112): câu điều kiện loại 1 (If + hiện tại đơn, … will …), loại 2 (If + quá khứ đơn, … would …): dkDung; hỏi và cho
//   lời khuyên theo khung tr. 117 (HOI_KHUYEN, KHUYEN).
// - Cloze: cụm từ cố định ở chỗ trống (1) (CUM), dạng của từ (LOAI_TU), ngữ pháp của Units 6–10, từ nối theo quan hệ ý (NOI).
// Câu từ vựng: đáp án là từ của Unit trong TU (mỗi từ đúng một câu, chỉ ở ô Biết), không trùng đáp án câu cùng Unit của kho giữa kì II.
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận; Unit 9, 10 mỗi Unit từ 10 câu chấm tự động ngay trong kho; chủ đề chung
// đếm cả kho giữa kì II), Cloze (mỗi phần một đoạn 4 câu mức 1-2-3-3), Reading (mỗi phần một đoạn 4 câu mức 1-2-2-3: mc, tf4, mc, mc; dài
// hơn mọi bài đọc của các kho lớp 9), dạng câu (ít nhất 6 câu đúng/sai 4 ý, kiểu Đ/S không lặp), độ dài đáp án, chữ của nhãn chủ đề như
// tests/ta10-gk2.js; note ghi Units 6–10, nhiều câu Units 9–10, không câu nghe, nhắc trường chỉ kiểm tra một phần, không nói đề chung của Sở;
// ba mã gắn vào ck2-l10 và phạm vi Tiếng Anh của kì thi là Units 6–10, trọng tâm Units 9–10; rút thử 400 lần và với lịch sử đã làm hết từng
// đề; dò lộ đáp án giữa mọi cặp câu của kho (DA_XEM) và giữa câu cùng chủ đề của kho này với kho giữa kì II (đề “Ôn chủ đề”, DA_XEM_CHU_DE);
// bộ dò tự thử với câu cố ý viết sai. Câu chủ đề chung không trùng đáp án, chuỗi 6 từ của đề bài câu cùng chủ đề của kho giữa kì II. Đề bài
// không trùng, không gần trùng câu của 9-ta.js, 12-ta.js và kho giữa kì II. Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục
// trong README của cuốn (ảnh page-N là trang in N − 1) và Contents; khung Remember!, Everyday English có các điểm được hỏi; từ của đáp án
// câu từ vựng có trong trang của đúng Unit (cộng Glossary, GLOSS); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và
// các trang lớp 10 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết
// Review 4; DO_HOC=1 in hết từ chưa học); mọi trường chữ không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (DO_SACH=1 in chuỗi 6 từ)
// hay câu của các kho khác (DO_KHO=1 in chuỗi 5 từ và câu gần trùng). DO_LO=1 in dòng dò lộ để xem tay.
// Chạy: node tests/ta10-ck2.js → in TA10 CK2 OK.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const S = { de1: "ta10-ck2-de1", de2: "ta10-ck2-de2", pool: "ta10-ck2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "10-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 6–10/.test(b.note), b.id + ": note ghi phạm vi Units 6–10");
  assert.ok(/more questions on Units 9–10/.test(b.note), b.id + ": note ghi trọng tâm Units 9–10");
  assert.ok(/covers only some of these units/.test(b.note), b.id + ": note nhắc trường chỉ kiểm tra một phần");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 10 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
  assert.ok(!/Every question has an explanation/.test(b.note), b.id + ": lời dặn ngắn không ghi “Có lời giải từng câu” (UX24)");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta10-ck2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l10");
  assert.ok(ck2 && ck2.grades.includes(10), "có kì thi ck2-l10 của khối 10");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l10 gắn " + id));
  assert.ok(/Tiếng Anh: Units 6–10, trọng tâm Units 9–10\./.test(ck2.scope), "phạm vi Tiếng Anh của ck2-l10: Units 6–10, trọng tâm Units 9–10");
}
// kho giữa kì II (làm trước, cùng file): chủ đề chung, đề “Ôn chủ đề” rút chung
const TRUOC = BANKS.filter((b) => /^ta10-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 75, "có kho Tiếng Anh 10 giữa kì II");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });
// kho khác cùng file làm sau kho này (chưa có): so như kho giữa kì II
const KHAC10 = BANKS.filter((b) => b.file === "10-ta.js" && !/^ta10-(gk2|ck2)-/.test(b.id));

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 6: "Gender Equality", 7: "Viet Nam and International Organisations", 8: "New Ways to Learn", 9: "Protecting the Environment", 10: "Ecotourism" };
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
[9, 10].forEach((u) => assert.ok(kho.filter((q) => unitOf(q) === u).length >= 10, `Unit ${u}: dưới 10 câu ngay trong kho (chưa kho nào có Unit này)`));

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
const ID_KHAC = new Set(KHAC10.concat(BANKS.filter((b) => /^ta10-gk2-/.test(b.id))).filter((b) => b.passages).flatMap((b) => Object.keys(b.passages)));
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
// Cloze, Reading của Unit 9–10: chủ đề môi trường, du lịch sinh thái (lời giao việc)
Object.entries(PSG).forEach(([id, ps]) => assert.ok(/plastic|rubbish|litter|energy|turtle|nature|forest|eco-friendly|green|air|smoke/i.test(ps.text), `đoạn ${id}: về chủ đề Unit 9–10 (môi trường, du lịch sinh thái)`));
// đoạn đọc của một câu (kho này hay kho giữa kì II), câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_TRUOC.get(q));
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return psgCua(q).text.split(/\n|(?<=[.!?])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 10”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, điền, sắp xếp (không có câu nghe, câu tự luận)");
assert.ok(kho.filter((q) => q.type === "fill").length >= 3, "có ít nhất 3 câu điền");
assert.ok(kho.filter((q) => q.type === "order").length >= 3, "có ít nhất 3 câu sắp xếp");
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/, GOP_CAU = /^Choose the sentence that best combines the two sentences: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?", DUNG_TT = "Is each reported sentence correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có ít nhất 3 câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q) || GOP_CAU.test(q.q)).length >= 3, "có câu chọn câu đồng nghĩa, câu nối hai câu (viết lại câu)");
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
// câu điền: lời dặn (dạng của từ, của tính từ, của động từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the correct form of the (word|adjective|verb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: ngữ điệu (Unit 10), nhịp điệu (Unit 9) ---------- */
let n = 0;
const PRON = kho.filter((q) => q.topic === "Pronunciation");
// ngữ điệu (tr. 111): câu kể, câu hỏi Wh- xuống giọng ở cuối; câu hỏi Yes-No lên giọng
const loaiCau = (c) => (!/\?$/.test(c) ? "câu kể" : /^(What|Where|When|Why|Who|Whose|Which|How)\b/.test(c) ? "Wh" : /^(Are|Is|Am|Do|Does|Did|Have|Has|Can|Could|Will|Would|Should)\b/.test(c) ? "Yes-No" : assert.fail("chưa phân loại được câu: " + c));
const CUOI = { "câu kể": "xuống", Wh: "xuống", "Yes-No": "lên" };
assert.equal(loaiCau("Where are you?"), "Wh"); assert.equal(loaiCau("Are you there?"), "Yes-No"); assert.equal(loaiCau("We are here."), "câu kể");
// nhịp điệu (tr. 101, 108): từ nội dung được nhấn, từ chức năng không nhấn; loại từ ghi trong lời giải
const LOAI_CAU = { children: ["nội dung", "noun"], planted: ["nội dung", "main verb"], trees: ["nội dung", "noun"], river: ["nội dung", "noun"],
  volunteers: ["nội dung", "noun"], cleaned: ["nội dung", "main verb"], beach: ["nội dung", "noun"], storm: ["nội dung", "noun"],
  farmers: ["nội dung", "noun"], grow: ["nội dung", "main verb"], vegetables: ["nội dung", "noun"], hills: ["nội dung", "noun"],
  the: ["chức năng", "article"], near: ["chức năng", "preposition"], after: ["chức năng", "preposition"], on: ["chức năng", "preposition"] };
const NHIP = /^Which words are stressed when you say this sentence with a natural rhythm\? “([^”]+)”$/, NGU_DIEU = /^Which sentence usually has a (rising|falling) tone at the end\?$/;
const loaiPA = new Map();
const luaChonPron = new Map();
TRUOC.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => q.o.forEach((o) => luaChonPron.set(o.toLowerCase(), tenTruoc.get(q))));
// đáp án không trùng đáp án câu Pronunciation của kho nào khác (mọi lớp; như tests/soat-nhap.js)
const dapAnPron = new Map();
BANKS.filter((b) => !/^ta10-ck2-/.test(b.id)).forEach((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation" && q.type === "mc").forEach((q) => dapAnPron.set(q.o[0].toLowerCase(), b.id)));
PRON.forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  assert.ok(!dapAnPron.has(q.o[0].toLowerCase()), `đáp án “${q.o[0]}” trùng đáp án câu Pronunciation của ${dapAnPron.get(q.o[0].toLowerCase())}: ` + ten.get(q));
  q.o.forEach((o) => { assert.ok(!luaChonPron.has(o.toLowerCase()), `lựa chọn “${o}” đã dùng ở ${luaChonPron.get(o.toLowerCase())}: ` + ten.get(q)); luaChonPron.set(o.toLowerCase(), ten.get(q)); });
  const nd = NGU_DIEU.exec(q.q), nh = NHIP.exec(q.q);
  if (nd) {
    const huong = nd[1] === "rising" ? "lên" : "xuống";
    assert.deepEqual(q.o.filter((o) => CUOI[loaiCau(o)] === huong), [q.o[0]], "đúng một câu có ngữ điệu cuối câu như đề hỏi: " + ten.get(q));
    // lời giải gọi tên loại câu của đáp án
    assert.ok(new RegExp({ "câu kể": "statement", Wh: "Wh-question", "Yes-No": "Yes-No question" }[loaiCau(q.o[0])]).test(q.x), "lời giải gọi tên loại câu của đáp án: " + ten.get(q));
    loaiPA.set(q, "ngữ điệu");
  } else if (nh) {
    const w = nh[1].toLowerCase().replace(/[.,!?]/g, "").split(" ");
    w.forEach((x) => assert.ok(LOAI_CAU[x], `chưa có loại từ của “${x}”: ` + ten.get(q)));
    const noiDung = w.filter((x) => LOAI_CAU[x][0] === "nội dung");
    assert.equal(q.o[0], noiDung.join(", "), "đáp án là đúng các từ nội dung theo thứ tự trong câu: " + ten.get(q));
    q.o.slice(1).forEach((o) => {
      const ws = o.split(", ");
      assert.ok(ws.some((x) => LOAI_CAU[x] && LOAI_CAU[x][0] === "chức năng"), `lựa chọn sai “${o}” phải có từ chức năng: ` + ten.get(q));
      let k = -1; ws.forEach((x) => { const i = w.indexOf(x, k + 1); assert.ok(i > k, `“${o}”: các từ theo thứ tự trong câu: ` + ten.get(q)); k = i; });
    });
    [...new Set(w)].forEach((x) => assert.ok(new RegExp("\\b" + x + "\\b", "i").test(q.x), `lời giải gọi tên “${x}”: ` + ten.get(q)));
    assert.ok([...new Set(w.map((x) => LOAI_CAU[x][1]))].every((l) => q.x.includes(l)), "lời giải ghi loại của từng từ: " + ten.get(q));
    loaiPA.set(q, "nhịp điệu");
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  n++;
});
NGUON.forEach(([d, at]) => {
  const qs = d.filter((q) => q.topic === "Pronunciation");
  assert.deepEqual(qs.map((q) => q.lv), [1, 2], at + ": Pronunciation Biết, Hiểu");
  assert.deepEqual(qs.map((q) => loaiPA.get(q)), ["ngữ điệu", "nhịp điệu"], at + ": câu Biết hỏi ngữ điệu (Unit 10), câu Hiểu hỏi nhịp điệu (Unit 9)");
});
assert.deepEqual([...new Set(PRON.filter((q) => loaiPA.get(q) === "ngữ điệu").map((q) => loaiCau(q.o[0])))].sort(), ["Wh", "Yes-No", "câu kể"].sort(), "đáp án câu ngữ điệu có đủ câu kể, câu hỏi Wh-, câu hỏi Yes-No");

/* ---------- ngữ pháp, Everyday English, Cloze: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
const tuOf = (s) => mot(s).replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
// Unit 6 (Remember! tr. 68): modal + be + quá khứ phân từ; chủ ngữ là vật, người nhận hành động
const PP = { give: "given", teach: "taught", choose: "chosen", keep: "kept", put: "put" };
const PP_SET = new Set(Object.values(PP));
const MODAL = ["can", "could", "may", "might", "must", "should", "ought to"];
// mọi cụm modal (not) X Y trong câu: X Y phải là be + quá khứ phân từ (câu có chủ ngữ nhận hành động)
const bdDung = (s) => { const w = tuOf(s); let co = false;
  for (let i = 0; i < w.length; i++) { const md = MODAL.find((m) => w.slice(i, i + m.split(" ").length).join(" ") === m); if (!md) continue;
    let j = i + md.split(" ").length; if (w[j] === "not") j++; co = true; if (w[j] !== "be" || !PP_SET.has(w[j + 1])) return false; }
  return co; };
assert.ok(bdDung("Old books can be given away.") && !bdDung("Old books can be give away.") && !bdDung("Old books can give away."), "bdDung tự thử");
// Unit 7 (tr. 78): dạng so sánh hơn, so sánh nhất
const TINH_TU = { important: ["more important", "the most important"], successful: ["more successful", "the most successful"] };
const HON = new Map(), NHAT = new Map();
Object.entries(TINH_TU).forEach(([a, [h, nh]]) => { HON.set(h, a); NHAT.set(nh, a); });
const ssDung = (s) => { const w = tuOf(s);
  for (let i = 0; i < w.length; i++) {
    if ((w[i] === "more" || w[i] === "most") && /(er|est)$/.test(w[i + 1] || "")) return false;
    if (w[i] === "than" && !["more", "less"].includes(w[i - 1]) && !HON.has(w[i - 1]) && !HON.has(w[i - 2] + " " + w[i - 1])) return false;
    if (w[i] === "the" && (w[i + 1] === "most" ? !NHAT.has(w.slice(i, i + 3).join(" ")) : /est$/.test(w[i + 1] || "") && !NHAT.has(w.slice(i, i + 2).join(" ")))) return false;
  }
  return true; };
// lời mời và đáp lời (Unit 7, khung Useful expressions tr. 83)
const NHAN_LOI = ["Sure. I'll be there.", "Yes, I'd love to.", "I would be delighted.", "Thank you very much for inviting me."];
const TU_CHOI = /^(I'm sorry, but I can't\.|Sorry, maybe next time\.|Oh, I'd love to, but |That's very kind of you, but )/;
// năm thành lập, năm Việt Nam gia nhập của các tổ chức (như tests/ta10-gk2.js, sách tr. 76–77, 79, 84)
const TO_CHUC = { "United Nations": [1945, 1977], UN: [1945, 1977], UNICEF: [1946, 1975], UNDP: [1965], WTO: [1995, 2007], FAO: [1945, 1978] };
// Unit 8 (Remember! tr. 88): who chỉ người, which chỉ vật, that chỉ người hay vật ở mệnh đề xác định (không sau dấu phẩy), whose + danh từ
const NGUOI = new Set(["girl", "boy", "man", "woman", "students", "student", "cousin", "teacher", "people"]);
const DANH_SAU = new Set(["bike", "university"]);
const qhDung = (s) => { const t = mot(s), w = tuOf(s);
  if (/, that\b/.test(t)) return false;
  for (let i = 0; i < w.length; i++) {
    if (!["who", "which", "whose"].includes(w[i])) continue;
    if (w[i] === "who" && !NGUOI.has(w[i - 1])) return false;
    if (w[i] === "which" && NGUOI.has(w[i - 1])) return false;
    if (w[i] === "whose" && !DANH_SAU.has(w[i + 1])) return false;
  }
  // không lặp đại từ: chủ ngữ hay tân ngữ (… which my sister uses it …)
  if (/\b(who|which|that|whose \w+) [a-z ,]*?\b(he|she|it|they) (is|are|was|were|has|have)\b/.test(t)) return false;
  if (/\b(which|that) (\w+ ){1,3}(it|him|her|them)\b/.test(t)) return false;
  return true; };
assert.ok(qhDung("The girl who sings is my sister.") && !qhDung("The girl which sings is my sister.") && !qhDung("Hue, that is old, is nice.") && !qhDung("The app which I use it is free."), "qhDung tự thử");
// Unit 9 (Remember! tr. 102): câu tường thuật lùi thì (QK), đổi đại từ (bảng truyền vào), đổi trạng từ thời gian (DOI_TG); câu hỏi: Wh- giữ
// từ để hỏi, Yes-No dùng if, trật tự câu kể, bỏ dấu hỏi
const QK = { am: "was", is: "was", are: "were", will: "would", can: "could", recycle: "recycled", want: "wanted", clean: "cleaned", have: "had" };
const DOI_TG = [["next Sunday", "the following Sunday"], ["next week", "the following week"], ["tomorrow", "the following day"], ["yesterday", "the previous day"], ["today", "that day"], ["now", "then"], ["here", "there"], ["this", "that"]];
const doiCau = (cau, dai) => {
  let s = " " + cau.replace(/[.?!]$/, "") + " ";
  DOI_TG.forEach(([a, b]) => { s = s.replace(new RegExp(` ${a} `, "g"), ` ${b} `); });
  let lui = false;
  return s.trim().split(" ").map((w) => {
    if (Object.prototype.hasOwnProperty.call(dai, w)) return dai[w];
    if (!lui && QK[mot(w)]) { lui = true; return QK[mot(w)]; }
    return w;
  }).join(" ");
};
const baoCau = (nguoi, cau, dai) => `${nguoi} said that ${doiCau(cau, dai)}.`;
const CHU_BE = { I: "was", he: "was", she: "was", we: "were", they: "were", you: "were" };
const baoHoi = (cauHoi, dai) => {
  const s = cauHoi.replace(/\?$/, ""), w = s.split(" "), doi = (x) => (Object.prototype.hasOwnProperty.call(dai, x) ? dai[x] : x);
  const wh = /^(What|Where|When|Why|Who|How)$/.test(w[0]);
  const tro = mot(w[wh ? 1 : 0]), chu = doi(w[wh ? 2 : 1]), sau = w.slice(wh ? 3 : 2);
  let than;
  if (["are", "is", "am"].includes(tro)) than = [chu, CHU_BE[chu], ...sau.map(doi)];
  else if (["do", "does"].includes(tro)) { assert.ok(QK[sau[0]], "chưa có dạng quá khứ của " + sau[0]); than = [chu, QK[sau[0]], ...sau.slice(1).map(doi)]; }
  else assert.fail("câu hỏi chưa có cách đổi: " + cauHoi);
  return [wh ? mot(w[0]) : "if", ...than].join(" ");
};
assert.equal(baoCau("Ann", "I am reading here now", { I: "she" }), "Ann said that she was reading there then.", "baoCau tự thử");
assert.equal(baoHoi("Where are you going?", { you: "I" }), "where I was going", "baoHoi tự thử");
assert.equal(baoHoi("Do you want a pen?", { you: "I" }), "if I wanted a pen", "baoHoi tự thử");
// xin lỗi và đáp lời xin lỗi (Unit 9, khung Useful expressions tr. 107)
const XIN_LOI = /^((I hope you'll )?excuse me for|Excuse me for|Sorry for|I'm sorry to|I'd like to apologise for|Please accept my apology for)\b/;
const DAP_XIN_LOI = ["Don't mention it.", "Never mind.", "That's all right.", "Don't worry about it."];
// Unit 10 (Remember! tr. 112): câu điều kiện loại 1, 2. Mệnh đề If có will, would là sai; mệnh đề kết quả có will (may, can) thì If + hiện
// tại đơn; có would thì If + quá khứ đơn; không có will, would là sai
const HIEN_TAI = new Set(["use", "feed", "stay", "rains", "agrees", "gives", "don't", "is", "are", "am", "have", "has"]);
const QUA_KHU = new Set(["were", "was", "had", "fed", "stayed", "rained", "agreed", "gave"]);
const dkDung = (s) => {
  const m = /^If (.+?), (.+)$/.exec(s.trim()); if (!m) return false;
  const a = tuOf(m[1]), b = tuOf(m[2]);
  if (a.some((x) => ["will", "would", "won't"].includes(x))) return false;
  if (b.some((x) => ["will", "won't", "may", "can"].includes(x))) return a.some((x) => HIEN_TAI.has(x)) && !a.some((x) => QUA_KHU.has(x));
  if (b.includes("would")) return a.some((x) => QUA_KHU.has(x));
  return false; };
assert.ok(dkDung("If it rains, we will stay home.") && dkDung("If I were rich, I would travel.") && !dkDung("If it will rain, we will stay home.") && !dkDung("If I had time, I will help you.") && !dkDung("If we use it, we miss it."), "dkDung tự thử");
// hỏi và cho lời khuyên (Unit 10, khung Useful expressions tr. 117)
const HOI_KHUYEN = /^(Can you help me with|I have a problem and I need your|Should I|What do you think I should)\b/;
const KHUYEN = /^(You should|You ought to|You had better|You'd better|It's a good idea|It'll be a good idea|If I were you, I would|If I were you, I'd|What about|How about|Why don't you|I'd recommend)\b/;
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q) + " → " + d.join(" | ")); return d[0]; };
// Cloze: cụm từ cố định ở chỗ trống (1); dạng của từ; từ nối: quan hệ ý và từ loại theo sau
const CUM = { "beach-day": ["hope to ___ a difference", "make"], "camping-trip": ["must not ___ litter behind", "leave"], "green-week": ["asked to ___ off the lights", "turn"] };
const LOAI_TU = { dangerous: "tính từ", danger: "danh từ", dangerously: "trạng từ", endanger: "động từ",
  environmental: "tính từ", environment: "danh từ", environmentally: "trạng từ", environments: "danh từ" };
const NOI = { while: ["tương phản", "mệnh đề"], before: ["thời gian: trước khi", "mệnh đề"], after: ["thời gian: sau khi", "mệnh đề"], since: ["nguyên nhân", "mệnh đề"],
  unless: ["điều kiện phủ định", "mệnh đề"], although: ["tương phản", "mệnh đề"], so: ["kết quả", "mệnh đề"], if: ["điều kiện", "mệnh đề"], "in case": ["phòng khi", "mệnh đề"] };
const noi = (q, y, sau) => { q.o.forEach((o) => assert.ok(NOI[o.toLowerCase()], `chưa có từ nối “${o}” trong NOI: ` + ten.get(q)));
  const d = q.o.filter((o) => NOI[o.toLowerCase()][0] === y && (!sau || NOI[o.toLowerCase()][1] === sau));
  assert.equal(d.length, 1, `đúng một từ nối chỉ quan hệ “${y}”` + (sau ? ` và đứng trước ${sau}` : "") + ": " + ten.get(q)); return d[0]; };
const CHECKS = [
  // Unit 6: bị động với động từ khuyết thiếu (tìm lỗi, câu đồng nghĩa, sắp xếp)
  { ng: 6, has: "Women should be give the same chances", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("be give", "be given"); assert.ok(!bdDung(c) && bdDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "be give"; } },
  { ng: 6, has: "Schools should teach both boys and girls how to cook", right: (q) => {
    const m = /^(Schools) (should) (teach) (both boys and girls) (how to cook)\.$/.exec(GAN.exec(q.q)[1]);
    const want = `${m[4][0].toUpperCase()}${m[4].slice(1)} ${m[2]} be ${PP[m[3]]} ${m[5]}.`; assert.ok(bdDung(want));
    q.o.filter((o) => o !== want).forEach((o) => assert.ok(!bdDung(o) || /^Schools should be taught/.test(o), "lựa chọn sai sai luật hay sai người nhận hành động: " + o)); return want; } },
  { ng: 6, has: "", order: "Both men and women", right: (q) => { const c = q.o.join(" "); assert.ok(bdDung(c) && / can be chosen /.test(c), "can + be + quá khứ phân từ"); return null; } },
  // Unit 7: so sánh hơn, so sánh nhất; nhận lời mời
  { ng: 7, has: "its trade with other countries has become much ___ than before", right: (q) => motLuaChon(q, (o) => ssDung(q.q.replace("___", o))) },
  { ng: 7, has: "the charity concert was the ___ (successful)", right: (q) => { assert.ok(/^Of all /.test(q.q.replace(/^Write the correct form of the adjective in brackets\. /, "")), "of all: so sánh nhất"); return TINH_TU.successful[1].replace(/^the /, ""); } },
  { has: "Would you like to join us?", right: (q) => {
    assert.ok(/___ What should I prepare\?/.test(q.q), "lời sau chỗ trống hỏi cần chuẩn bị gì: nhận lời");
    q.o.filter((o) => !NHAN_LOI.includes(o)).forEach((o) => assert.ok(TU_CHOI.test(o), "lựa chọn sai là lời từ chối của sách: " + o));
    return motLuaChon(q, (o) => NHAN_LOI.includes(o)); } },
  // Unit 8: mệnh đề quan hệ (nối câu, tìm lỗi, câu đúng/sai 4 ý)
  { ng: 8, has: "My cousin studies at a university in Ha Noi", right: (q) => {
    const [s1, s2] = GOP_CAU.exec(q.q)[1].split(/(?<=\.) /), m1 = /^(My cousin) (studies at a university in Ha Noi)\.$/.exec(s1), m2 = /^He (takes most of his classes online)\.$/.exec(s2);
    const want = `${m1[1]}, who ${m1[2]}, ${m2[1]}.`;
    assert.ok(qhDung(want)); q.o.filter((o) => o !== want).forEach((o) => assert.ok(!qhDung(o) || !/^My cousin, /.test(o), "lựa chọn sai sai luật hay mệnh đề quan hệ không đứng sau My cousin: " + o)); return want; } },
  { ng: 8, has: "The students which joined the online course", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("which joined", "who joined"); assert.ok(!qhDung(c) && qhDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "which joined"; } },
  { ng: 8, has: DUNG, tf4: "The woman who runs the bookshop", right: (q) => q.o.map(qhDung) },
  // Unit 9: câu tường thuật (câu đồng nghĩa, câu điền, câu đúng/sai 4 ý, câu sắp xếp); xin lỗi, đáp lời xin lỗi
  { ng: 9, has: "‘I will plant some trees in my garden next Sunday,’ Minh said.", right: (q) => baoCau("Minh", "I will plant some trees in my garden next Sunday", { I: "he", my: "his" }) },
  { ng: 9, has: "‘I am cleaning the beach with my club now,’ Mai said.", right: (q) => {
    const want = baoCau("Mai", "I am cleaning the beach with my club now", { I: "she", my: "her" }), [truoc, sau] = /→ (.+)$/.exec(q.q)[1].split(/___ \([a-z]+\)/);
    assert.ok(want.startsWith(truoc) && want.endsWith(sau), "câu tường thuật của đề khớp câu dựng lại: " + want); return want.slice(truoc.length, want.length - sau.length); } },
  { ng: 9, has: DUNG_TT, tf4: "‘I clean this beach every month,’", right: (q) => q.o.map((o) => {
    let m = /^‘(.+),’ (.+) said\. → (.+)$/.exec(o);
    if (m) { const ai = m[2][0].toUpperCase() + m[2].slice(1), dai = /^the /.test(m[2]) ? { We: "they", our: "their" } : { I: { Lan: "she", Hoa: "she" }[m[2]], my: { Lan: "her", Hoa: "her" }[m[2]] }; return m[3] === baoCau(ai, m[1], dai); }
    m = /^‘(.+\?)’ (\w+) asked me\. → (.+)$/.exec(o); assert.ok(m, "ý dạng ‘…,’ X said. → … hay ‘…?’ X asked me. → …: " + o);
    return m[3] === `${m[2]} asked me ${baoHoi(m[1], { you: "I" })}.`; }) },
  { ng: 9, has: "", order: "My friend", right: (q) => { const c = q.o.join(" "); assert.equal(c, `My friend asked me ${baoHoi("Do you want to join the Green Club?", { you: "I" })}.`, "câu hỏi Yes-No tường thuật với if"); return null; } },
  { has: "I'd like to apologise for losing the pen", right: (q) => {
    assert.ok(XIN_LOI.test(/^Lan: “([^”]+)”/.exec(q.q)[1]), "Lan xin lỗi bằng câu của sách");
    return motLuaChon(q, (o) => DAP_XIN_LOI.includes(o)); } },
  { has: "but he forgot. What should he say to his friend today?", right: (q) => { q.o.forEach((o) => assert.ok(XIN_LOI.test(o) || !DAP_XIN_LOI.every((d) => !o.startsWith(d.replace(/\.$/, ""))) || /^Thanks for /.test(o), "lựa chọn là lời xin lỗi, đáp lời xin lỗi hay cảm ơn: " + o)); return motLuaChon(q, (o) => XIN_LOI.test(o)); } },
  // Unit 10: câu điều kiện loại 1, 2 (câu chọn, câu điền, tìm lỗi, câu đúng/sai 4 ý, sắp xếp); hỏi và cho lời khuyên
  { ng: 10, has: "If visitors ___ the wild monkeys", right: (q) => motLuaChon(q, (o) => dkDung(q.q.replace("___", o))) },
  { ng: 10, has: "If the island were bigger, the government ___", right: (q) => motLuaChon(q, (o) => dkDung(q.q.replace("___", o))) },
  { ng: 10, has: "If it will rain this afternoon", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("will rain", "rains"); assert.ok(!dkDung(c) && dkDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "will rain"; } },
  { ng: 10, has: "If the guide ___ (agree)", right: (q) => { const want = "agrees", c = q.q.replace(/^Write the correct form of the verb in brackets\. /, "").replace("___ (agree)", want); assert.ok(dkDung(c) && !dkDung(c.replace(want, "will agree")), "loại 1: If + hiện tại đơn (the guide: ngôi thứ ba số ít)"); return want; } },
  { ng: 10, has: DUNG, tf4: "If we use less plastic", right: (q) => q.o.map(dkDung) },
  { ng: 10, has: "", order: "If we", right: (q) => { const c = q.o.join(" "); assert.ok(dkDung(c) && / would /.test(c), "loại 2: If + quá khứ đơn, … would …"); return null; } },
  { has: "What do you think I should bring?", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!KHUYEN.test(o) && !HOI_KHUYEN.test(o), "lựa chọn sai không là lời khuyên: " + o)); return motLuaChon(q, (o) => KHUYEN.test(o)); } },
  { has: "She wants some advice from her teacher. What can she say?", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!HOI_KHUYEN.test(o) && !KHUYEN.test(o), "lựa chọn sai không là lời hỏi, lời cho lời khuyên: " + o)); return motLuaChon(q, (o) => HOI_KHUYEN.test(o)); } },
  { has: "I'm worried that I'll feel sick.", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!KHUYEN.test(o) && !HOI_KHUYEN.test(o), "lựa chọn sai không là lời khuyên: " + o)); return motLuaChon(q, (o) => KHUYEN.test(o)); } },
  // Cloze: chỗ trống (1) là cụm từ cố định; dạng của từ; ngữ pháp; từ nối
  ...Object.entries(CUM).map(([pp, [cum, dap]]) => ({ has: "", p: pp, k: 1, right: (q) => { assert.ok(cauTrong(q).includes(cum), `chỗ trống (1) của ${pp}: ${cum}`); return dap; } })),
  { has: "", p: "beach-day", k: 2, right: (q) => { assert.ok(/is very ___ for sea animals/.test(cauTrong(q)), "sau very, trước for: tính từ"); return motLuaChon(q, (o) => LOAI_TU[o] === "tính từ"); } },
  { has: "", p: "beach-day", k: 3, right: (q) => { assert.ok(/^Before that day, our leader, Mr Tuan, said that the club ___ gloves/.test(cauTrong(q)), "lời hứa nói trước buổi năm ngoái, tường thuật sau said that: will lùi thành would"); return motLuaChon(q, (o) => o === `${QK.will} provide`); } },
  { has: "", p: "beach-day", k: 4, right: (q) => { assert.ok(/^___ the work is hard, it is also a lot of fun/.test(cauTrong(q)), "vất vả mà vẫn vui: tương phản"); return noi(q, "tương phản", "mệnh đề"); } },
  { has: "", p: "camping-trip", k: 2, right: (q) => motLuaChon(q, (o) => dkDung(cauTrong(q).replace("___", o))) },
  { has: "", p: "camping-trip", k: 3, right: (q) => { const c = cauTrong(q).replace(/, or .*$/, "."); return motLuaChon(q, (o) => bdDung(c.replace("___", o))); } },
  { has: "", p: "camping-trip", k: 4, right: (q) => {
    const sau = " enough warm clothes for the trip", r = baoHoi("Do you have" + sau + "?", { you: "I" });
    assert.ok(/^My mum asked me ___ enough warm clothes for the trip/.test(cauTrong(q)) && r.endsWith(sau), "câu hỏi Yes-No tường thuật: if + chủ ngữ + động từ lùi thì");
    return motLuaChon(q, (o) => o === r.slice(0, -sau.length)); } },
  { has: "", p: "green-week", k: 2, right: (q) => { assert.ok(/posters about ___ problems/.test(cauTrong(q)), "trước danh từ problems: tính từ"); return motLuaChon(q, (o) => LOAI_TU[o] === "tính từ"); } },
  { has: "", p: "green-week", k: 3, right: (q) => { const c = cauTrong(q).replace(/, as .*$/, "."); return motLuaChon(q, (o) => bdDung(c.replace("___", o))); } },
  { has: "", p: "green-week", k: 4, right: (q) => motLuaChon(q, (o) => dkDung(cauTrong(q).replace("___", o))) }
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
// năm của các tổ chức quốc tế trong mọi chữ của kho: câu nào có tên tổ chức và năm thì năm đúng bảng
{
  const chu = kho.flatMap((q) => [q.q, q.x].concat(q.o || [], q.ans || [])).concat(Object.values(PSG).map((ps) => ps.text));
  chu.forEach((s) => s.split(/\n|(?<=[.!?])\s+/).forEach((c) => {
    const nam = (c.match(/\b(19|20)\d\d\b/g) || []).map(Number); if (!nam.length) return;
    Object.keys(TO_CHUC).filter((t) => new RegExp("\\b" + t + "\\b").test(c)).forEach((t) => nam.forEach((y) => assert.ok(TO_CHUC[t].includes(y), `năm ${y} không đúng với ${t} theo sách: “${c}”`)));
  }));
}
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 6: ["skilful", "officer", "patients"], 7: ["experts", "technical", "regional"], 8: ["digital", "schedule", "teamwork"],
  9: ["habitat", "biodiversity", "ecosystem", "deforestation", "heatwave", "practical"], 10: ["souvenirs", "profit", "aware", "crafts", "responsible", "brochure"] };
const GOC = { patients: "patient", experts: "expert", souvenirs: "souvenir", crafts: "craft" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết của Unit chỉ có câu từ vựng; ô rút 2 câu không lấy đáp án câu này làm lựa chọn sai của câu kia; đáp án của các câu ngữ pháp cùng
// Unit khác nhau (mỗi điểm ngữ pháp một đáp án riêng)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  kho.filter((q) => q.topic === t && q.lv > 1).forEach((q) => assert.ok(!tuVung.includes(q), `câu từ vựng chỉ ở ô Biết: ${ten.get(q)}`));
  [1, 2, 3].filter((l) => M[t][l - 1] >= 2).forEach((l) => { const qs = kho.filter((q) => q.topic === t && q.lv === l && q.type === "mc");
    qs.forEach((a) => qs.filter((b) => b !== a).forEach((b) => assert.ok(!b.o.slice(1).some((o) => mot(o) === mot(a.o[0])), `ô (${t}, mức ${l}) rút ${M[t][l - 1]} câu: đáp án của ${ten.get(a)} là lựa chọn sai của ${ten.get(b)}`))); });
  const dap = kho.filter((q) => q.topic === t && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => mot(q.type === "mc" ? q.o[0] : q.ans[0]));
  assert.equal(new Set(dap).size, dap.length, `${t}: đáp án của câu ngữ pháp trùng nhau: ${dap.join(", ")}`);
});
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
   Như tests/ta10-gk2.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô), trừ câu của hai đoạn đọc khác nhau (đáp án
   Cloze, Reading chỉ dò ở câu cùng đoạn và câu không có đoạn đọc; đề “Ôn chủ đề” Reading, Cloze dò thêm cả đoạn khác cùng chủ đề), và mọi
   cặp câu cùng chủ đề của kho này với kho giữa kì II (đề “Ôn chủ đề” rút chung Pronunciation, Unit 6–8, Cloze, Reading). Chữ cần dò của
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
  "Put the words in the correct order.", "Is each sentence grammatically correct?", "Is each reported sentence correct?", "Write the correct form of the word in brackets.",
  "Write the correct form of the adjective in brackets.", "Write the correct form of the verb in brackets.", "Which sentence usually has a rising tone at the end?",
  "Which sentence usually has a falling tone at the end?", "Which words are stressed when you say this sentence with a natural rhythm?"];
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
  const a = cauCua("lost their ___ when the forest"), e = cauCua("This national park has rich ___");
  const gia = Object.assign({}, e, { x: e.x + " Many animals live in this habitat." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: habitat$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("If the island were bigger"), gia2 = Object.assign({}, e, { x: e.x + " The town would build a new school." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: would build$/.test(s)), "bộ dò phải bắt được đáp án hai từ ở lời giải câu khác");
  const r = kho.find((q) => q.p === "lung-village" && q.lv === 1), tr = truocCD.find((q) => q.topic === "Reading" && q.type === "mc");
  const gia4 = Object.assign({}, tr, { x: tr.x + " They left to find jobs in the cities." });
  PSG_TRUOC.set(gia4, PSG_TRUOC.get(tr));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: they left to$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 9, 12 (9-ta.js, 12-ta.js) và các kho Tiếng Anh 10 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. */
{
  const khac = BANKS.filter((b) => b.file === "9-ta.js" || b.file === "12-ta.js" || b.file === "10-ta.js" && !/^ta10-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 9-ta.js, 12-ta.js, các kho Tiếng Anh 10 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 9, 12 hay kho Tiếng Anh 10 khác");
}

/* ---------- sách: tên Unit, khung Remember!, Everyday English, từ của Unit, từ đã học, không chép sách, nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/ta10-gk2.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  // trang của từng Unit (Contents: Unit 6 tr. 66, Unit 7 tr. 76, Unit 8 tr. 86, Review 3 tr. 96, Unit 9 tr. 100, Unit 10 tr. 110, Review 4
  // tr. 120, Glossary tr. 124); Glossary Units 1–5 tr. 124–127 (chữ OCR lẫn cột); từ Glossary của Unit 6–10 (tr. 128–131) chép ở GLOSS
  const BAT_DAU = { 6: 66, 7: 76, 8: 86, 9: 100, 10: 110 }, HET = { 6: 76, 7: 86, 8: 96, 9: 110, 10: 120 }, HET_REVIEW4 = 124;
  const GLOSSARY = [124, 125, 126, 127].map((t) => trang[t] || "").join(" ");
  const GLOSS = { 6: "cosmonaut domestic violence equal equality eyesight firefighter kindergarten mental officer operation parachute parachutist patient physical pilot shop assistant skilful Soviet surgeon uneducated victim",
    7: "aim commit competitive economic economy enter essential expert harm invest peacekeeping poverty promote quality regional relation respect technical trade vaccinate welcome",
    8: "blended learning communicate control digital distraction exchange face-to-face flow chart focus high-speed immediately online learning original real-world schedule strategy teamwork voice recorder",
    9: "balance biodiversity climate change consequence deforestation ecosystem endangered environmental protection extreme giant gorilla habitat heatwave ice melting panda practical respiratory tortoise upset wildlife",
    10: "aware brochure craft crowd culture ecotourism explore floating market follow host hunt impact local mass path profit protect responsible souvenir stalactite trail waste weave" };
  const mucLuc = fs.readFileSync(path.join(path.dirname(f10), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const GLOSS_TRANG = [128, 129, 130, 131].map((t) => trang[t] || "").join(" ");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok((trang[2] || "").replace(/\s+/g, "").toUpperCase().includes(`UNIT${u}:${t}`.replace(/\s+/g, "").toUpperCase()), `Contents ghi Unit ${u}: ${t}`);
    GLOSS[u].split(" ").filter((w) => w.length > 3 && !/^(learning|violence|assistant|chart|recorder|change|protection|melting|market)$/.test(w)).forEach((w) => assert.ok(new RegExp(w.replace(/(e|y)$/, "").replace(/-/g, "\\W?"), "i").test(trangDen(BAT_DAU[u], HET[u]) + GLOSS_TRANG), `từ Glossary “${w}” có trong trang của Unit ${u} hay Glossary`));
  });
  assert.ok(mucLuc.includes("| 96 | page-097 | Review 3 |") && mucLuc.includes("| 120 | page-121 | Review 4 |") && mucLuc.includes("| 124 | page-125 | Glossary |"), "mục lục ghi Review 3, Review 4, Glossary");
  const chuUnit = (u) => (trangDen(BAT_DAU[u], HET[u]) + " " + GLOSS[u]).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  // khung Remember!, Everyday English có các điểm được hỏi (chữ OCR)
  ["we use reported speech", "change personal pronouns, tenses of verbs, and adverbs of time", "the word order for statements", "i'd like to apologise", "don't worry about it", "never mind", "please accept my"]
    .forEach((c) => assert.ok(chuUnit(9).includes(c), `trang Unit 9 có “${c}”`));
  ["statements often have a falling tone", "wh-questions often have a falling tone", "yes-no questions often have a rising tone", "conditional sentences type 2", "if + past simple", "were instead of was", "if i were you", "why don't you", "i'd recommend", "had better (do sth)", "can you help"]
    .forEach((c) => assert.ok(chuUnit(10).includes(c), `trang Unit 10 có “${c}”`));
  ["sure. i'll be there", "yes, i'd love to", "would be delighted", "for inviting me", "sorry, maybe next time", "that's very kind of you, but"].forEach((c) => assert.ok(chuUnit(7).replace(/\|/g, "i").replace(/i'msorry/g, "i'm sorry").includes(c), `khung lời mời Unit 7 có “${c}”`));
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4–9 và các trang lớp 10 đến hết Unit N, cộng Glossary Units 1–5 và GLOSS
  // của Unit 6 đến Unit N; câu Pronunciation, Cloze, Reading đến hết Review 4. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "linh ngoc mai lan hoa nam minh phong hai tet duc tuan pao lung tam lucy fao wto un mekong".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb adverbs comparative superlative subject pronoun relative defining non-defining passive modal participle syllable syllables stressed stress article auxiliary preposition infinitive wh conditional".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456789][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het, u) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY + " " + [6, 7, 8, 9, 10].filter((x) => x <= u).map((x) => GLOSS[x]).join(" ")); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW4, 10) }; [6, 7, 8, 9, 10].forEach((u) => (HOC[u] = hocDen(HET[u], u)));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", spoke: "speak", wrote: "write", got: "get", grew: "grow", taught: "teach",
    said: "say", won: "win", thought: "think", felt: "feel", read: "read", given: "give", sent: "send", built: "build", broke: "break", broken: "break", chose: "choose", chosen: "choose",
    told: "tell", lent: "lend", met: "meet", left: "leave", taken: "take", done: "do", kept: "keep", paid: "pay", brought: "bring", ran: "run", fed: "feed", drew: "draw", stolen: "steal", lay: "lie" };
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
    // chỉ cách viết đầu của đáp án câu điền, dấu ˈ bỏ trước khi tách từ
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
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, khung Remember!, Everyday English, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta10-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA10 CK2 OK");
