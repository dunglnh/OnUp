// Kiểm tra ngân hàng Tiếng Anh 12 giữa kì I của Phiên N12-gk1-ta (data/banks/12-ta.js, ta12-gk1-*), theo mẫu tests/ta12-ck1.js (cấu
// trúc, bộ kiểm tra ngữ pháp Unit 1–3), tests/ta12-gk2.js (so với kho khác cùng file), tests/ta9-gk1.js (ba Unit, ô của Unit rút 2 câu).
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho lớp 12
// (đoạn “Chung của các phiên lớp 12” của docs/KE-HOACH-NOI-DUNG.md): Pronunciation [2, 0, 0], Unit 1 [2, 2, 2], Unit 2 [2, 2, 1], Unit 3
// [2, 2, 2], Cloze [1, 1, 1], Reading [1, 1, 1]. Ô Biết của Unit chỉ có từ vựng; ô Hiểu, Vận dụng của Unit có mỗi đề (và phần câu riêng)
// một câu ngữ pháp và một câu khác (Everyday English, nghĩa của từ, dạng của từ, sắp xếp câu); mỗi câu ngữ pháp một đáp án riêng (Rút ra
// N9-gk1-ta); Unit 2 chỉ một câu Vận dụng (ngữ pháp).
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm của từng lựa chọn ghi ở IPA (Anh – Anh; đối chiếu từ điển CMU lúc soạn), âm hỏi là nguyên âm đôi của Unit 1–3
//   trong Book map; đúng một lựa chọn có âm đó (hay khác âm), lời giải ghi đúng phiên âm của đáp án; mỗi câu một bộ từ riêng trong mọi câu
//   Pronunciation của data/banks/12-ta.js (cả từ trong lời giải), không dùng từ luyện âm của sách (tr. 9, 21, 33);
// - quá khứ đơn, quá khứ tiếp diễn (Unit 1, khung Remember! tr. 10): hành động ngắn chỉ ở quá khứ đơn, mệnh đề while ở quá khứ tiếp diễn,
//   hành động dài bị when + hành động ngắn cắt ngang ở quá khứ tiếp diễn, không có thì hiện tại (loiQK); câu nối, câu đồng nghĩa giữ vai
//   của hai hành động;
// - mạo từ (Unit 2, khung Remember! tr. 22) theo bảng tên riêng, danh từ: the với nước có tên số nhiều, dãy núi, vật duy nhất, nhạc cụ, vật
//   đã nhắc; không mạo từ với danh từ không đếm được dùng chung chung; danh từ đếm được số ít chưa xác định cần a (loiMaoTu);
// - động từ + giới từ, phrasal verb theo khung tr. 34 (Unit 3; tân ngữ hay trạng từ đứng giữa vẫn tính), mệnh đề which chỉ cả câu đứng trước (động từ số
//   ít, không dùng that, what, who); Everyday English theo khung của sách (Unit 1 tr. 17 bày tỏ niềm vui và đáp lời, Unit 2 tr. 28 giới
//   thiệu và đáp lời, Unit 3 tr. 39 dự đoán); dạng của từ, nghĩa của từ theo bảng; câu sắp xếp câu thành đoạn văn, thư.
// Rồi kiểm tra ma trận, tên chủ đề theo Contents của sách, Cloze (mỗi đề và phần câu riêng một đoạn điền 3 chỗ trống mức 1-2-3), Reading
// (một bài đọc 3 câu mức 1-2-3, dài hơn mọi bài đọc của các kho lớp 9), dạng câu (ít nhất 6 câu đúng/sai 4 ý, không lặp kiểu Đ/S), đáp án
// đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không lặp chữ
// của nhãn chủ đề, đề bài không trùng, note (không câu nghe, không câu về đề chung của Sở: Thông tư 89/2026 chỉ áp dụng cuối kì), kì gk1-l12,
// rút thử nhiều lần (đúng ma trận, trọn đoạn, gặp đủ kho; đã làm hết một đề cố định thì không rút lại câu của đề đó) và dò lộ đáp án giữa
// các câu rút được cùng lúc (DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM).
// Đề “Ôn chủ đề” rút chung câu cùng chủ đề của mọi kho Tiếng Anh 12: Unit 1–3 chung với kho cuối kì I, Pronunciation với kho cuối kì I,
// giữa kì II, cuối năm, Cloze và Reading với cả các đề thi thử (kho mới so với mọi kho cùng file, Rút ra N12-ck2-ta): đáp án không trùng câu
// cùng chủ đề, dò lộ giữa mọi cặp câu cùng chủ đề có ít nhất một câu của kho này (DA_XEM_CHU_DE), đề bài không gần trùng câu của các kho đó.
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo Contents và mục lục trong README; từ của đáp án câu từ vựng, cụm Everyday English,
// động từ + giới từ có trong trang của đúng Unit (cộng Glossary); mọi trường chữ (cả đoạn đọc; trừ lời dặn chuẩn) không có chuỗi 8 từ trùng
// chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với câu của mọi kho khác: không chuỗi 8 từ trùng (DO_KHO=1
// in chuỗi 5 từ).
// Chạy: node tests/ta12-gk1.js → in TA12 GK1 OK.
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
const S = { de1: "ta12-gk1-de1", de2: "ta12-gk1-de2", pool: "ta12-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho, note, kì thi ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 12); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "12-ta.js");
  assert.ok(/Units 1–3/.test(b.note) && /No listening/.test(b.note), b.id + ": note ghi Units 1–3, không có câu nghe");
  assert.ok(!/Department of Education|common end-of-term test/.test(b.note), b.id + ": giữa kì không có câu về đề chung của Sở");
});
assert.ok(/Review 1/.test(d1.note) && /Review 1/.test(d2.note), "note của đề cố định ghi Review 1");
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), m = /id: "gk1-l12"[\s\S]*?banks: \[([^\]]*)\]/.exec(lich);
  assert.ok(m, "có kì gk1-l12");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(m[1].includes(`"${id}"`), "gk1-l12 gắn " + id));
  assert.ok(/id: "gk1-l12"[^\n]*\n[^\n]*\n\s*scope: "[^"]*Tiếng Anh: Units 1–3\./.test(lich), "phạm vi Tiếng Anh của gk1-l12: Units 1–3");
}
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta12-gk1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has) || (q.type === "order" && q.o[0].includes(has))); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const trongNgoac = (s) => /“([^”]+)”/.exec(s)[1];

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = ["Life Stories We Admire", "A Multicultural World", "Green Living"];
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(UNITS.map((u, i) => `Unit ${i + 1} · ${u}`), ["Cloze", "Reading"]),
  "chủ đề: Pronunciation, Unit 1–3 theo Contents (như kho cuối kì I), Cloze (đoạn điền), Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// câu của từng đề lấy từ kho của đề ngẫu nhiên (bản chép có src), để so cùng đối tượng với các bước sau
const BO = [[kho.filter((q) => q.src === S.de1), "Đề 1", S.de1], [kho.filter((q) => q.src === S.de2), "Đề 2", S.de2], [rieng, "câu riêng", S.pool]];
BO.forEach(([d, at]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `${at}: đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// ba Unit khoảng 18 câu mỗi đề (lời giao việc), Unit 2 ít hơn Unit 1, 3 một câu Vận dụng
assert.deepEqual(UNITS.map((u, i) => sum(M[`Unit ${i + 1} · ${u}`])), [6, 5, 6], "Unit 1, 2, 3: 6, 5, 6 câu mỗi đề");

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
const ID_KHAC = new Set(BANKS.filter((b) => b.file === "12-ta.js" && !/^ta12-gk1-/.test(b.id) && b.passages).flatMap((b) => Object.keys(b.passages)));
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id), w = soTu(ps.text);
  assert.ok(!ID_KHAC.has(id), "mã đoạn trùng kho khác cùng file: " + id);
  assert.equal(qs.length, 3, "đoạn " + id + " có 3 câu");
  if (qs[0].topic === "Cloze") {
    assert.equal(ps.title, LD_CLOZE, "lời dặn của đoạn điền " + id);
    assert.deepEqual(ps.text.match(/\(\d\) ___/g), ["(1) ___", "(2) ___", "(3) ___"], `đoạn điền ${id}: chỗ trống (1), (2), (3) theo thứ tự`);
    qs.forEach((q, i) => assert.equal(q.q, `Choose the best option for blank (${i + 1}).`, `đoạn điền ${id}: câu ${i + 1} hỏi chỗ trống (${i + 1})`));
    assert.ok(w >= 60 && w <= 150, `đoạn điền ${id}: ${w} từ (60–150)`);
  } else {
    assert.equal(ps.title, LD_READ, "lời dặn của bài đọc " + id);
    assert.ok(!/___/.test(ps.text), "bài đọc không có chỗ trống: " + id);
    assert.ok(w > dai9 && w <= 320, `bài đọc ${id}: ${w} từ, phải dài hơn mọi bài đọc của các kho lớp 9 (${dai9} từ) và không quá 320 từ`);
  }
});
// câu của chỗ trống (k): câu trong đoạn có “(k) ___”
const cauTrong = (q) => { const k = /\((\d)\)/.exec(q.q)[1]; return PSG[q.p].text.split(/\n|(?<=[.!?])\s+/).find((c) => c.includes(`(${k}) ___`)).replace(`(${k}) ___`, "___"); };

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 12”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.some((q) => q.type === t), "có câu dạng " + t));
const LOI = /^Which part of the sentence is wrong\?/, GAN = /^Choose the sentence closest in meaning:/, NOI = /^Choose the sentence that best combines the two sentences:/;
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q)).length >= 2, "có câu chọn câu đồng nghĩa (viết lại câu)");
assert.ok(kho.filter((q) => NOI.test(q.q)).length >= 2, "có câu nối hai câu");
// sắp xếp câu thành đoạn văn, thư (dạng câu của đề thi tốt nghiệp): mỗi đề cố định và phần câu riêng đúng một câu, ở ô Vận dụng
const SX_CAU = /^Put the sentences in the correct order to make a (paragraph|letter)\.$/;
[S.de1, S.de2, S.pool].forEach((id) => {
  const qs = kho.filter((q) => q.src === id && q.type === "order" && SX_CAU.test(q.q));
  assert.equal(qs.length, 1, id + ": đúng một câu sắp xếp câu thành đoạn văn, thư"); assert.equal(qs[0].lv, 3, id + ": câu sắp xếp câu ở mức Vận dụng");
});
// lời giải không nói “option A”, “the second sentence”: app xáo phương án, xáo các mảnh
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; một chỗ trống, hay hai chỗ trống mà lựa
// chọn nào cũng ghi hai phần “… / …”
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  const n = q.q.split("___").length - 1;
  assert.ok(n <= 2, "nhiều nhất hai chỗ trống: " + ten.get(q));
  if (n === 2) assert.ok(q.o.every((o) => o.split(" / ").length === 2), "câu hai chỗ trống: lựa chọn ghi “… / …”: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn (tính cả khi bằng lựa chọn sai dài nhất,
// ngắn nhất), và không dưới một phần sáu (Rút ra N12-tn-ta: loại hai lựa chọn ở hai đầu cũng là đoán được)
const dai = mc.filter((q) => q.o[0].length >= Math.max(...q.o.slice(1).map((o) => o.length))).length;
const ngan = mc.filter((q) => q.o[0].length <= Math.min(...q.o.slice(1).map((o) => o.length))).length;
assert.ok(3 * dai <= mc.length && 6 * dai >= mc.length, `đáp án là lựa chọn dài nhất ở ${dai}/${mc.length} câu nhiều lựa chọn (cần từ một phần sáu đến một phần ba)`);
assert.ok(3 * ngan <= mc.length && 6 * ngan >= mc.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn (cần từ một phần sáu đến một phần ba)`);
// nhãn “môn · chủ đề” hiện trên câu: đáp án không lặp chữ của nhãn (Rút ra N6), trừ khi mọi lựa chọn cùng có chữ đó
const nhan = (t) => t.toLowerCase().replace(/^unit \d+ · /, "").split(/[^a-z]+/).filter((w) => w.length > 3);
kho.filter((q) => q.type === "mc" || q.type === "fill").forEach((q) => {
  const da = String(q.type === "mc" ? q.o[0] : q.ans[0]).toLowerCase();
  nhan(q.topic).map((w) => w.replace(/es$/, "")).filter((w) => da.includes(w)).forEach((w) =>
    assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(w)), `đáp án lặp chữ “${w}” của nhãn chủ đề: ` + ten.get(q)));
});
// câu sắp xếp câu: mỗi mảnh là một câu (chữ hoa đầu, dấu chấm cuối; lời chào của thư: dấu phẩy; lời kết của thư: tên người viết); năm theo
// thứ tự thời gian; mảnh mở đầu bằng từ nối không đứng đầu; mảnh mở đầu bằng từ chỉ thời gian đứng đúng chỗ của nó
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.ok(SX_CAU.test(q.q), "kho này chỉ có câu sắp xếp câu: " + ten.get(q));
  assert.ok(q.o.length >= 4 && q.o.length <= 8, "câu sắp xếp có 4–8 mảnh: " + ten.get(q));
  const thu = /letter/.test(q.q), cuoi = q.o.length - 1;
  q.o.forEach((o, i) => assert.ok(/^[A-Z]/.test(o) && (/\.$/.test(o) || (thu && i === 0 && /,$/.test(o)) || (thu && i === cuoi)), "mỗi mảnh là một câu: " + ten.get(q) + " → " + o));
  const nam = q.o.map((o) => (/\b(1[89]\d\d|20\d\d)\b/.exec(o) || [])[1]).filter(Boolean).map(Number);
  assert.deepEqual(nam, nam.slice().sort((a, b) => a - b), "năm theo thứ tự thời gian: " + ten.get(q));
  assert.ok(!/^(After|Moreover|Then|Finally|However|Next|Instead|Soon|Now|Today|At first)\b/.test(q.o[0]), "mảnh đầu không mở bằng từ nối: " + ten.get(q));
  const MOC = ["At first", "Soon", "Now", "Today"], viTri = MOC.map((m) => q.o.findIndex((o) => o.startsWith(m + ","))).filter((i) => i >= 0);
  assert.deepEqual(viTri, viTri.slice().sort((a, b) => a - b), "mốc thời gian (At first, Soon, Now, Today) theo thứ tự: " + ten.get(q));
  if (/^(Now|Today)\b/.test(q.o[cuoi]) || !thu) assert.ok(!q.o.slice(0, -1).some((o) => /^(Now|Today)\b/.test(o)), "Now, Today ở mảnh cuối: " + ten.get(q));
  if (thu) {
    assert.ok(/^Dear /.test(q.o[0]) && /^Yours (sincerely|faithfully), [A-Z]/.test(q.o[cuoi]), "thư mở bằng lời chào, kết bằng lời kết và tên: " + ten.get(q));
    assert.ok(/^I am writing to\b/.test(q.o[1]) && /^I hope\b/.test(q.o[cuoi - 1]), "thư: lí do viết ngay sau lời chào, lời mong ngay trước lời kết: " + ten.get(q));
    assert.ok(/\bthis problem\b/.test(q.o[3]) && !/\bproblem\b/.test(q.o[2]), "thư: câu nêu giải pháp nhắc lại vấn đề (this problem) ở câu ngay trước: " + ten.get(q));
  }
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = trongNgoac(q.q); q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: chia động từ (động từ trong ngoặc ngay sau chỗ trống, đáp án là dạng của động từ đó) hay dạng của từ (bảng TU_LOAI)
const TU_LOAI = { determine: { ans: "determination", loai: "danh từ sau her" }, recycle: { ans: "recyclable", loai: "tính từ trước danh từ materials" }, inspire: { ans: "inspiring", them: ["inspirational"], loai: "tính từ sau very" } };
const fills = kho.filter((q) => q.type === "fill");
fills.forEach((q) => {
  assert.equal(q.q.split("___").length, 2, "câu điền có đúng một chỗ trống: " + ten.get(q));
  const m = /___ \(([^)]+)\)/.exec(q.q); assert.ok(m, "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
  if (/^Write the correct form of the word in brackets\./.test(q.q)) {
    assert.ok(TU_LOAI[m[1]], "dạng của từ chưa có trong TU_LOAI: " + m[1]);
    assert.deepEqual(q.ans, [TU_LOAI[m[1]].ans].concat(TU_LOAI[m[1]].them || []), `dạng của “${m[1]}” (${TU_LOAI[m[1]].loai}): ` + ten.get(q));
    const sau = q.q.split("___")[1], truoc = q.q.split("___")[0];
    if (/danh từ sau her/.test(TU_LOAI[m[1]].loai)) assert.ok(/\bher $/.test(truoc), "chỗ trống sau her: " + ten.get(q));
    if (/sau very/.test(TU_LOAI[m[1]].loai)) assert.ok(/\bvery $/.test(truoc), "chỗ trống sau very: " + ten.get(q));
    if (/trước danh từ/.test(TU_LOAI[m[1]].loai)) assert.ok(/^ \([a-z]+\) materials\b/.test(sau), "chỗ trống trước danh từ: " + ten.get(q));
    return;
  }
  assert.ok(/^Write the correct form of the verb in brackets\./.test(q.q), "lời dặn câu điền: " + ten.get(q));
  q.ans.forEach((a) => assert.ok(a.includes(m[1].replace(/e$/, "").slice(0, 4)), `đáp án “${a}” không phải dạng của “${m[1]}”: ` + ten.get(q)));
});
assert.deepEqual(Object.keys(TU_LOAI).sort(), fills.filter((q) => /of the word in brackets/.test(q.q)).map((q) => /___ \(([^)]+)\)/.exec(q.q)[1]).sort(), "mỗi dạng của từ trong TU_LOAI đúng một câu");

/* ---------- Pronunciation: tính lại đáp án theo phiên âm ---------- */
// Âm trong Book map (tr. 4): Unit 1 /eɪ/, /əʊ/; Unit 2 /ɔɪ/, /aɪ/, /aʊ/; Unit 3 /ɪə/, /eə/, /ʊə/. Phiên âm Anh – Anh, đã so từng từ với từ
// điển CMU lúc soạn (AY /aɪ/, EY /eɪ/, OW /əʊ/, AW /aʊ/; IH R /ɪə/, EH R /eə/, UH R /ʊə/ của bản Mỹ là nguyên âm đôi của bản Anh).
const AM = ["eɪ", "əʊ", "ɔɪ", "aɪ", "aʊ", "ɪə", "eə", "ʊə"];
const IPA = { height: "haɪt", weight: "weɪt", heat: "hiːt", hint: "hɪnt", rural: "rʊərəl", rumour: "ruːmə", ruler: "ruːlə", rubber: "rʌbə",
  throat: "θrəʊt", thought: "θɔːt", threat: "θret", through: "θruː", beard: "bɪəd", breadth: "bredθ", bird: "bɜːd", board: "bɔːd",
  doubt: "daʊt", dust: "dʌst", dirt: "dɜːt", dart: "dɑːt", nowhere: "nəʊweə", severe: "sɪvɪə", sincere: "sɪnsɪə", atmosphere: "ætməsfɪə" };
const NGUYEN_AM = /[æɑɒɔəɜeɪiʊuʌaː]+/g;
// phiên âm của từng từ trong từ điển CMU (cmusphinx/cmudict, chép lúc soạn; rumour tra theo cách viết Mỹ rumor): nguyên âm của CMU đổi
// sang IPA Anh – Anh phải khớp bảng IPA: nguyên âm đầu tiên ở từ nhấn âm tiết đầu; nguyên âm cuối ở các từ “-ere” (câu hỏi âm của “ere”)
const CMU = { height: "HH AY1 T", weight: "W EY1 T", heat: "HH IY1 T", hint: "HH IH1 N T", rural: "R UH1 R AH0 L", rumour: "R UW1 M ER0",
  ruler: "R UW1 L ER0", rubber: "R AH1 B ER0", throat: "TH R OW1 T", thought: "TH AO1 T", threat: "TH R EH1 T", through: "TH R UW1",
  beard: "B IH1 R D", breadth: "B R EH1 D TH", bird: "B ER1 D", board: "B AO1 R D", doubt: "D AW1 T", dust: "D AH1 S T", dirt: "D ER1 T",
  dart: "D AA1 R T", nowhere: "N OW1 W EH2 R", severe: "S AH0 V IH1 R", sincere: "S IH0 N S IH1 R", atmosphere: "AE1 T M AH0 S F IH2 R" };
const CMU_IPA = { AY: "aɪ", EY: "eɪ", OW: "əʊ", OY: "ɔɪ", AW: "aʊ", IY: "iː", IH: "ɪ", EH: "e", AE: "æ", AH: "ʌ", AO: "ɔː", UW: "uː", UH: "ʊ", ER: "ɜː",
  "IH R": "ɪə", "EH R": "eə", "UH R": "ʊə", "AA R": "ɑː", "AO R": "ɔː" };
const amCMU = (s, re = /\b([A-Z]{2})1( R)?\b/) => { const m = re.exec(s); return CMU_IPA[m[1] + (m[2] || "")] || CMU_IPA[m[1]]; };
const EAR = ["nowhere", "severe", "sincere", "atmosphere"], amCuoi = (w) => IPA[w].match(NGUYEN_AM).pop();
assert.deepEqual(Object.keys(CMU).sort(), Object.keys(IPA).sort(), "mỗi từ của bảng IPA có phiên âm CMU");
Object.keys(IPA).filter((w) => !EAR.includes(w)).forEach((w) => assert.equal(IPA[w].match(NGUYEN_AM)[0], amCMU(CMU[w]), `nguyên âm mang trọng âm của “${w}” khác từ điển CMU`));
EAR.forEach((w) => assert.equal(amCuoi(w), amCMU(CMU[w], /\b([A-Z]{2})[12]( R)$/), `nguyên âm cuối của “${w}” khác từ điển CMU`));
// từ luyện âm của sách (tr. 9, 21, 33: bảng từ và câu luyện): không dùng
const TU_SACH_AM = ["age", "saved", "translated", "against", "soldier", "wrote", "hero", "shows", "join", "enjoy", "spicy", "buy", "crowded",
  "around", "idea", "years", "awareness", "sure", "ecotour", "joyce", "proud", "designer", "identity", "destroyed", "noisy", "crowd", "appeared",
  "volunteers", "here", "clear", "aware", "ecotourism"];
let n = 0;
const daTinh = new Set();
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  daTinh.add(q); n++;
  q.o.forEach((o) => assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)));
  q.o.forEach((o) => assert.ok(!TU_SACH_AM.includes(o), `“${o}” là từ luyện âm của sách: ` + ten.get(q)));
  const ph = q.o.map((o) => IPA[o]);
  let dung, am;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) { am = /\/([^/]+)\//.exec(q.q)[1]; dung = q.o.filter((o, i) => ph[i].includes(am)); }
  else if (q.q === "Which word has a different vowel sound?") {
    const v = ph.map((x) => x.match(NGUYEN_AM).join(""));
    assert.ok(q.o.every((o, i) => ph[i].match(NGUYEN_AM).length === 1), "từ một âm tiết: " + ten.get(q));
    dung = q.o.filter((o, i) => v.filter((x) => x === v[i]).length === 1);
    [...new Set(v)].forEach((a) => assert.ok(AM.includes(a), `âm /${a}/ không có trong Book map: ` + ten.get(q)));
    am = v[q.o.indexOf(dung[0])];
  } else if (/^In which word are the letters “ere” pronounced differently\?$/.test(q.q)) {
    // âm của nhóm chữ “ere” ở cuối từ
    assert.ok(q.o.every((o) => /ere$/.test(o)), "từ nào cũng kết thúc bằng “ere”: " + ten.get(q));
    dung = q.o.filter((o) => q.o.filter((x) => amCuoi(x) === amCuoi(o)).length === 1); am = amCuoi(dung[0]);
    [...new Set(q.o.map(amCuoi))].forEach((a) => assert.ok(AM.includes(a) && q.x.includes("/" + a + "/"), `âm /${a}/ có trong Book map và trong lời giải: ` + ten.get(q)));
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.ok(AM.includes(am), `âm /${am}/ không có trong Book map Unit 1–3: ` + ten.get(q));
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.ok(q.x.replace(/[ˈˌ]/g, "").includes("/" + IPA[q.o[0]] + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
});
// mỗi câu một bộ từ riêng (Rút ra N10), kể cả từ trong lời giải, giữa mọi câu Pronunciation của data/banks/12-ta.js; âm hỏi khác nhau
{
  const tuCua = (q) => [...new Set(q.o.concat(q.x.toLowerCase().match(/[a-z]+/g)).map((w) => w.toLowerCase()).filter((w) => IPA[w] || q.o.includes(w)))];
  const cua = kho.filter((q) => q.topic === "Pronunciation"), da = new Map();
  cua.forEach((q) => tuCua(q).forEach((w) => { assert.ok(!da.has(w), `từ “${w}” có ở hai câu Pronunciation: ${da.get(w)}, ${ten.get(q)}`); da.set(w, ten.get(q)); }));
  const khac = BANKS.filter((b) => b.file === "12-ta.js" && !/^ta12-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === "Pronunciation"));
  const tuKhac = new Set(khac.flatMap((q) => q.o.concat(q.q, q.x).join(" ").toLowerCase().match(/[a-z]+/g)));
  [...da.keys()].forEach((w) => assert.ok(!tuKhac.has(w), `từ “${w}” đã có ở câu Pronunciation của kho Tiếng Anh 12 khác`));
  const amHoi = cua.filter((q) => /has the sound/.test(q.q)).map((q) => /\/([^/]+)\//.exec(q.q)[1]);
  assert.equal(new Set(amHoi).size, amHoi.length, "mỗi câu hỏi một nguyên âm đôi khác nhau");
}

/* ---------- ngữ pháp: bộ kiểm tra ---------- */
const coCum = (s, c) => (" " + s.toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ").includes(" " + c.toLowerCase() + " ");
const dien = (q, o) => q.q.replace(/^[^.]*\. (?=[A-Z])/, (m) => (/^(Write|Fill)/.test(m) ? "" : m)).replace("___", o);
// Unit 1: quá khứ đơn, quá khứ tiếp diễn (khung Remember! tr. 10). Hành động ngắn (NGAN) chỉ ở quá khứ đơn; mệnh đề while (hành động dài)
// ở quá khứ tiếp diễn; when + hành động ngắn ở quá khứ đơn cắt ngang hành động dài (DAI) thì hành động dài ở quá khứ tiếp diễn; câu kể việc
// đã qua không có thì hiện tại (hiện tại đơn, hiện tại tiếp diễn, hiện tại hoàn thành).
const QKD = { "went off": "go off", dropped: "drop", slipped: "slip", saw: "see", heard: "hear", reached: "reach", started: "start", "fell asleep": "fall asleep",
  finished: "finish", drove: "drive", repaired: "repair", had: "have", visited: "visit", hit: "hit", played: "play", watched: "watch",
  carried: "carry", taught: "teach", worked: "work", sang: "sing", set: "set", flew: "fly", hurt: "hurt", landed: "land", arrived: "arrive",
  "woke up": "wake up", "got married": "get married" };
const ING = { having: "have", carrying: "carry", slipping: "slip", cleaning: "clean", ironing: "iron", hurting: "hurt", "getting dark": "get dark",
  blowing: "blow", hearing: "hear", driving: "drive", seeing: "see", setting: "set", flying: "fly", "falling asleep": "fall asleep",
  playing: "play", watching: "watch", repairing: "repair", teaching: "teach", working: "work", singing: "sing", landing: "land", beating: "beat",
  dancing: "dance", "getting married": "get married" };
// Mốc giờ cụ thể (At this time yesterday…) dùng quá khứ tiếp diễn; việc đã xong có năm (in 1965) dùng quá khứ đơn.
const NGAN = ["go off", "drop", "slip", "see", "hurt", "hear", "reach", "start", "fall asleep", "finish", "visit", "hit", "land", "arrive", "wake up", "get married"];
const DAI = ["have", "carry", "clean", "iron", "get dark", "blow", "drive", "set", "fly", "play", "watch", "repair", "teach", "work", "sing", "beat", "dance"];
const HIEN_TAI = /\b(has had|is having|teaches|has taught|is teaching|sets|sing|have been singing|are singing|works|has worked|is working|have flown|are flying)\b/;
const menhDe = (s) => s.replace(/[.!?]$/, "").split(/,\s*| (?=(?:when|while|before|after|and then|and the) )/i).map((c) => c.trim()).filter(Boolean);
const dongTu = (c) => {
  const m = /\b(was|were) (getting dark|getting married|falling asleep|still playing|\w+ing)\b/.exec(c);
  if (m) { const v = m[2].replace(/^still /, ""); return { thi: "QKTD", v: ING[v] || v }; }
  if (HIEN_TAI.test(c)) return { thi: "HT", v: "" };
  const f = Object.keys(QKD).find((k) => coCum(c, k));
  return f ? { thi: "QKD", v: QKD[f] } : null;
};
const loiQK = (s) => {
  const loi = [], cs = menhDe(s).map((c) => ({ c, d: dongTu(c) })).filter((x) => x.d);
  cs.forEach(({ c, d }) => {
    if (d.thi === "HT") loi.push("thì hiện tại trong câu kể việc đã qua: " + c);
    if (d.thi === "QKTD" && NGAN.includes(d.v)) loi.push("hành động ngắn dùng quá khứ đơn: " + c);
    if (/^while\b/i.test(c) && d.thi !== "QKTD") loi.push("mệnh đề while (hành động dài) dùng quá khứ tiếp diễn: " + c);
    if (/\bin (1[89]|20)\d\d\b/.test(c) && d.thi === "QKTD") loi.push("việc đã xong, có năm: quá khứ đơn: " + c);
  });
  if (/^At this time (yesterday|last)\b/.test(s)) cs.filter((x) => DAI.includes(x.d.v) && x.d.thi !== "QKTD").forEach((x) => loi.push("mốc giờ cụ thể: quá khứ tiếp diễn: " + x.c));
  const ngan = cs.find((x) => /^when\b/i.test(x.c) && NGAN.includes(x.d.v) && x.d.thi === "QKD");
  if (ngan) cs.filter((x) => x !== ngan && DAI.includes(x.d.v) && x.d.thi !== "QKTD").forEach((x) => loi.push("hành động dài bị cắt ngang: quá khứ tiếp diễn: " + x.c));
  return loi;
};
const vai = (s) => { const r = {}; menhDe(s).forEach((c) => { const d = dongTu(c); if (d) r[d.v] = d.thi; }); return r; };
// Unit 2: mạo từ (khung Remember! tr. 22): the với nước có tên số nhiều, dãy núi, vật duy nhất (sky, sea trong ngữ cảnh), nhạc cụ sau play,
// vật đã nhắc lần trước; không mạo từ với danh từ không đếm được dùng chung chung (rice), tên nước khác, thành phố, châu lục; danh
// từ đếm được số ít chưa xác định (doctor: bệnh viện lớn có nhiều bác sĩ) cần a / an, theo âm đầu (AM_DAU, không đoán theo chữ cái).
// “US” (nước Mỹ) viết hoa nên đổi thành usa trước khi viết thường, để khác đại từ us.
const TEN = ["south america", "dan bau", "big hospital"];
const THE = ["andes", "sky", "usa", "maldives", "sea", "dan_bau"];
const ZERO = ["rice", "china", "korea", "london", "south_america", "thailand"];
const BAT_DINH = ["doctor"];
const AM_DAU = { honest: "nguyên âm", hour: "nguyên âm", university: "phụ âm", european: "phụ âm" };
const tachTu = (s) => TEN.reduce((a, t) => a.split(" " + t.replace(/^the /, "") + " ").join(" " + t.replace(/^the /, "").replace(" ", "_") + " "), " " + s.replace(/\bUS\b/g, "usa").toLowerCase().replace(/[“”".,;:!?()]/g, " ").replace(/\s+/g, " ") + " ").split(/\s+/).filter(Boolean);
const loiMaoTu = (s) => {
  const t = tachTu(s), loi = [];
  t.forEach((x, i) => {
    if (THE.includes(x) && t[i - 1] !== "the") loi.push("cần the trước " + x);
    if (ZERO.includes(x) && ["the", "a", "an"].includes(t[i - 1])) loi.push(x + " không có mạo từ");
    if (BAT_DINH.includes(x) && !["a", "an"].includes(t[i - 1])) loi.push("cần a / an trước " + x);
    if (x === "a" || x === "an") {
      const sau = t[i + 1], am = AM_DAU[sau] || (/^[aeiou]/.test(sau || "") ? "nguyên âm" : "phụ âm");
      if ((x === "an") !== (am === "nguyên âm")) loi.push(`${x} ${sau}: dùng ${am === "nguyên âm" ? "an" : "a"}`);
    }
  });
  return loi;
};
// Unit 3: động từ + giới từ, phrasal verb (khung Remember! tr. 34: cụm có nghĩa riêng, nên đáp án theo nghĩa của câu); tân ngữ (me, us…)
// hay trạng từ (quickly, carefully) có thể đứng giữa
const PV = { "carry out": /___ a survey to see how many/, "look up": /___ the nearest collection point in the city's app/ };
const VP = { listen: "to", talking: "about", talk: "about", think: "about", ask: "about", introduced: "to", introduce: "to", responded: "to", respond: "to" };
const GIOI_TU = ["to", "at", "about", "for", "on", "in", "with", "by", "from", "of"];
const loiGioiTu = (s) => {
  const t = tachTu(s), loi = [];
  t.forEach((x, i) => {
    if (!VP[x]) return;
    const gt = t.slice(i + 1, i + 4).find((w) => GIOI_TU.includes(w));
    if (gt !== VP[x]) loi.push(`${x} ${VP[x]}, không phải ${x} ${gt || "(không giới từ)"}`);
  });
  return loi;
};
// Unit 3: mệnh đề quan hệ chỉ cả câu đứng trước (tr. 35): dấu phẩy + which + động từ số ít; không dùng that, what, who
const whichCaCau = (s) => /, which (means|saves|keeps|helps|makes|is)\b/.test(s) && !/, (that|what|who|and which) /.test(s);
// Everyday English theo khung của sách: Unit 1 (tr. 17) bày tỏ niềm vui, đáp lời; Unit 2 (tr. 28) giới thiệu, đáp lời; Unit 3 (tr. 39) dự đoán
const VUI = ["is amazing", "was amazing", "was wonderful", "was great", "such a pleasure", "so pleased to", "on top of the world", "on cloud nine", "over the moon"];
const DAP_VUI = ["wow!", "so happy for you", "so excited for you", "good for you", "that's fantastic", "that's amazing", "that's great", "pleased to hear"];
const GIOI_THIEU = ["i'd like you to meet", "i'd like to introduce", "i'd like to present", "it's a pleasure to introduce", "may i introduce", "may i present",
  "this is", "i want you to meet", "let me introduce you to", "please meet", "have you met"];
const DAP_GT = ["nice to meet you", "how nice to meet you", "a pleasure to meet you", "how do you do", "great to meet you", "pleased to meet you", "happy to meet you"];
const DU_DOAN = ["i guess", "i think", "i expect", "it's likely that", "it's unlikely that", "is going to", "it's going to", "it's hard to predict", "it's hard to say", " will "];
const co = (o, ds) => ds.some((c) => (" " + o.toLowerCase() + " ").includes(c));
const motCum = (q, ds, ten2, cam = ds) => { assert.ok(co(q.o[0], ds), `đáp án không có cụm ${ten2} của sách: ` + ten.get(q)); q.o.slice(1).forEach((o) => assert.ok(!co(o, cam), `lựa chọn sai có cụm ${ten2}: ${o} (${ten.get(q)})`)); return q.o[0]; };
// liên từ của chỗ trống (3) trong đoạn điền theo quan hệ ý, có tín hiệu trong đoạn (liên từ, câu phức là ngữ pháp Unit 5, ngoài phạm vi,
// nên chỉ hỏi ở đoạn điền như các kho Tiếng Anh 12 khác)
const QH = { "for example": "ví dụ", "even so": "trái ngược", "by then": "thời gian", "in the end": "kết thúc", "thanks to": "nguyên nhân + danh từ",
  "in spite of": "trái ngược + danh từ", "except for": "ngoại trừ + danh từ", "regardless of": "không kể + danh từ", "that's why": "kết quả",
  "by contrast": "trái ngược", "in the same way": "giống nhau", consequently: "kết quả" };
// tự thử các bộ kiểm tra với câu cố ý viết sai
assert.ok(loiQK("When the alarm went off, I was having breakfast.").length === 0 && loiQK("When the alarm went off, I had breakfast.").length && loiQK("While I was walking home, I was seeing a cat.".replace("walking", "driving")).length, "loiQK tự thử");
assert.ok(loiMaoTu("We climbed in the Andes.").length === 0 && loiMaoTu("We visited the China.").length && loiMaoTu("She is the doctor.").length, "loiMaoTu tự thử");
assert.ok(loiGioiTu("Please listen at me.").length && !loiGioiTu("Please listen to me.").length && !loiGioiTu("She introduced me to Lan.").length, "loiGioiTu tự thử");
assert.ok(!whichCaCau("He came late, that means we waited.") && whichCaCau("He came late, which means we waited."), "whichCaCau tự thử");

/* ---------- ngữ pháp và các câu khác: tính lại đáp án ---------- */
// câu tìm lỗi: câu gốc sai theo bộ kiểm tra; sửa phần sai (o[0]) thành `sua` thì câu đúng, câu đã sửa có trong lời giải, mọi phần khác giữ
// nguyên trong câu đã sửa (phần sai là phần duy nhất phải sửa)
const kiemLoi = (q, loi, sua) => {
  const c = trongNgoac(q.q), moi = c.replace(q.o[0], sua);
  assert.ok(loi(c).length, "câu gốc phải sai: " + ten.get(q));
  assert.deepEqual(loi(moi), [], "câu đã sửa phải đúng: " + ten.get(q) + " → " + moi);
  q.o.slice(1).forEach((o) => assert.ok(moi.includes(o), `phần “${o}” không phải sửa: ` + ten.get(q)));
  assert.ok(q.x.includes(moi), "lời giải ghi câu đã sửa: " + ten.get(q));
  return q.o[0];
};
const motLuaChon = (q, ok, at) => { const d = q.o.filter(ok); assert.equal(d.length, 1, (at || "đúng một lựa chọn đúng") + ": " + ten.get(q) + " → " + JSON.stringify(d)); return d[0]; };
const quanHe = (q, tinHieu, qh) => {
  assert.ok(tinHieu.test(PSG[q.p].text), "tín hiệu của quan hệ " + qh + ": " + ten.get(q));
  q.o.forEach((o) => assert.ok(QH[o.toLowerCase()], "lựa chọn không có trong bảng liên từ: " + o));
  return motLuaChon(q, (o) => QH[o.toLowerCase()] === qh, "đúng một liên từ chỉ quan hệ " + qh);
};
// nghĩa của từ trong câu (bảng; từ được hỏi là từ của Unit, đáp án gần nghĩa), câu từ vựng: từ của Unit (TU)
const NGHIA = { account: "description", captivated: "fascinated", "work out": "calculate" };
const phrasal = (q) => { const d = Object.keys(PV).filter((v) => PV[v].test(q.q)); assert.equal(d.length, 1, "câu hỏi một phrasal verb của khung tr. 34: " + ten.get(q)); q.o.forEach((o) => assert.ok(o.startsWith(d[0].split(" ")[0] + " "), "lựa chọn cùng động từ: " + ten.get(q))); return d[0]; };
const NGU_PHAP_CAU = new Set();
const CHECKS = [
  // Unit 1
  { has: "Linh ___ a video call", np: 1, right: (q) => motLuaChon(q, (o) => !loiQK(dien(q, o)).length) },
  { has: "he was slipping on the wet floor", np: 1, right: (q) => kiemLoi(q, loiQK, "slipped") },
  { has: "Is each sentence grammatically correct?", unit: 1, np: 1, right: (q) => q.o.map((o) => !loiQK(o).length) },
  { has: "We were having lunch on the balcony. A green parrot", np: 1, right: (q) => {
    assert.deepEqual(vai(trongNgoac(q.q).replace(". A", ", a")), { have: "QKTD", land: "QKD" }, "câu gốc: ăn trưa là hành động dài");
    return motLuaChon(q, (o) => !loiQK(o).length && /^While\b/.test(o) && JSON.stringify(vai(o)) === JSON.stringify({ have: "QKTD", land: "QKD" }));
  } },
  { has: "At this time yesterday, we ___ (fly)", np: 1, right: (q) => {
    const c = (o) => dien(q, o).replace(" (fly)", "");
    assert.deepEqual(loiQK(c(q.ans[0])), []); ["flew", "have flown", "are flying"].forEach((f) => assert.ok(loiQK(c(f)).length, "dạng khác phải sai: " + f));
    return q.ans[0];
  } },
  { has: "Mai fell asleep in the middle of the film", np: 1, right: (q) => motLuaChon(q, (o) => !loiQK(o).length && /\bwhile\b/.test(o) && JSON.stringify(vai(o)) === JSON.stringify({ "fall asleep": "QKD", play: "QKTD" })) },
  { has: "Our team's robot came second", right: (q) => motCum(q, DAP_VUI, "đáp lời niềm vui", DAP_VUI.concat(VUI)) },
  { has: "What might she say to express her pleasure?", right: (q) => motCum(q, VUI, "bày tỏ niềm vui", VUI.concat(DAP_VUI)) },
  { has: "“account”", right: (q) => NGHIA.account },
  { has: "", order: "The person I admire most is Le Minh Hieu", right: () => null },
  { has: "because of her ___ (determine)", right: (q) => q.ans[0] },
  { has: "very ___ (inspire)", right: (q) => q.ans[0] },
  // Unit 2
  { has: "Is each sentence grammatically correct?", unit: 2, np: 1, right: (q) => q.o.map((o) => !loiMaoTu(o).length) },
  { has: "is doctor at a big children's hospital", np: 1, right: (q) => kiemLoi(q, loiMaoTu, "is a doctor") },
  { has: "gave me ___ silk scarf", np: 1, right: (q) => {
    // lần đầu nhắc: a (chưa biết chiếc nào); lần sau nhắc lại cùng danh từ: the
    assert.ok(/gave me ___ silk scarf\. Sadly, I left ___ scarf/.test(q.q), "cùng danh từ nhắc hai lần");
    return motLuaChon(q, (o) => { const [a, b] = o.split(" / "); return a === "a" && b === "the"; });
  } },
  { has: "in ___ Maldives, we swam in ___ sea", np: 1, right: (q) => motLuaChon(q, (o) => { const [a, b] = o.split(" / ").map((x) => (x === "–" ? "" : x)); return !loiMaoTu(trongNgoac(q.q).replace("___", a).replace("___", b)).length; }) },
  { has: "a student from our school opened the evening", np: 1, right: (q) => motLuaChon(q, (o) => !loiMaoTu(o).length && /^playing (the )?dan bau$/.test(o)) },
  { has: "an European tourist was learning", np: 1, right: (q) => kiemLoi(q, loiMaoTu, "a European tourist") },
  { has: "Minh is standing with his cousin Lan", right: (q) => motCum(q, GIOI_THIEU, "giới thiệu") },
  { has: "let me introduce you to Mr Lee", right: (q) => motCum(q, DAP_GT, "đáp lời giới thiệu") },
  { has: "“captivated”", right: (q) => NGHIA.captivated },
  // Unit 3
  { has: "our class will ___ a survey", np: 1, right: phrasal },
  { has: "please ___ the nearest collection point", np: 1, right: phrasal },
  { has: "Is each sentence grammatically correct?", unit: 3, np: 1, right: (q) => q.o.map((o) => !loiGioiTu(o).length) },
  { has: "gives away unsold bread at the end of each day. This", np: 1, right: (q) => motLuaChon(q, whichCaCau) },
  { has: "grow their own vegetables, which means", np: 1, right: (q) => {
    // which thay cho cả mệnh đề trước: việc tự trồng rau là nguyên nhân của việc mua ít đồ bọc nhựa
    assert.ok(whichCaCau(trongNgoac(q.q)), "câu gốc dùng , which chỉ cả câu");
    return motLuaChon(q, (o) => /buy fewer things wrapped in plastic because they grow their own vegetables\.$/.test(o));
  } },
  { has: "which keep the air in our town cleaner", np: 1, right: (q) => kiemLoi(q, (s) => (/, which keeps\b/.test(s) ? [] : ["which chỉ cả câu: động từ số ít"]), "which keeps") },
  { has: "Black clouds are covering the sky", right: (q) => { assert.ok(/Black clouds/.test(q.q) && /very sure/.test(q.q), "có dấu hiệu chắc chắn: dùng is going to"); return motLuaChon(q, (o) => /\bIt's going to\b/.test(o) && !/\b(not sure|might|hard to say|if)\b/.test(o)); } },
  { has: "Which sentence makes a prediction?", right: (q) => motLuaChon(q, (o) => co(o, DU_DOAN)) },
  { has: "“work out”", right: (q) => NGHIA["work out"] },
  { has: "___ (recycle) materials", right: (q) => q.ans[0] },
  { has: "", order: "Dear Mrs Hanh,", right: () => null },
  { has: "", order: "Last year, my grandmother discovered a box", right: () => null },
  // Cloze
  { has: "", p: "story-contest", k: 1, right: (q) => { assert.ok(/Write a short \(1\) ___ of that person/.test(PSG[q.p].text), "viết về đời một người: biography"); return "biography"; } },
  // devote your life to + V-ing: to là giới từ
  { has: "", p: "story-contest", k: 2, right: (q) => { assert.ok(/\bdevoted her whole life to ___ poor children/.test(cauTrong(q)), "devote … to + V-ing"); return motLuaChon(q, (o) => /^[a-z]+ing$/.test(o)); } },
  { has: "", p: "story-contest", k: 3, right: (q) => quanHe(q, /does not have to be famous\. \(3\) ___, you could write about a teacher/, "ví dụ") },
  { has: "", p: "friendship-club", k: 1, right: (q) => { assert.ok(/\(1\) ___ dishes from home/.test(PSG[q.p].text), "món ăn quê nhà: traditional"); return "traditional"; } },
  // buổi gặp được người ta tổ chức: bị động, chủ ngữ số nhiều
  { has: "", p: "friendship-club", k: 2, right: (q) => { assert.ok(/^All our meetings ___ in English/.test(cauTrong(q)), "chủ ngữ meetings"); return motLuaChon(q, (o) => /^are (held|\w+ed)$/.test(o)); } },
  { has: "", p: "friendship-club", k: 3, right: (q) => quanHe(q, /were shy when they first joined\. \(3\) ___ the club, they now have friends/, "nguyên nhân + danh từ") },
  { has: "", p: "repair-cafe", k: 1, right: (q) => { assert.ok(/Bring your \(1\) ___ things, and our volunteers will show you how to fix them/.test(PSG[q.p].text), "đồ cần sửa: broken"); return "broken"; } },
  // việc ở nhà máy đã thôi từ lâu: used to + động từ nguyên mẫu
  { has: "", p: "repair-cafe", k: 2, right: (q) => { assert.ok(/___ in a radio factory in the 1980s/.test(cauTrong(q)), "việc đã qua, có mốc 1980s"); return motLuaChon(q, (o) => /^used to (?!\w+ing$)[a-z]+$/.test(o)); } },
  { has: "", p: "repair-cafe", k: 3, right: (q) => quanHe(q, /we fixed more than 600 [^.]+\. \(3\) ___, much less rubbish/, "kết quả") }
];
CHECKS.forEach((c) => {
  let q;
  if (c.order) { const m = kho.filter((x) => x.type === "order" && x.o[0].startsWith(c.order)); assert.equal(m.length, 1, "câu sắp xếp mở đầu “" + c.order + "”"); q = m[0]; }
  else if (c.p) { const m = kho.filter((x) => x.p === c.p && x.q === `Choose the best option for blank (${c.k}).`); assert.equal(m.length, 1, `chỗ trống (${c.k}) của ${c.p}`); q = m[0]; }
  else if (c.unit) { const m = kho.filter((x) => x.q.includes(c.has) && unitOf(x) === c.unit); assert.equal(m.length, 1, `“${c.has}” ở Unit ${c.unit}`); q = m[0]; }
  else q = cauCua(c.has);
  const want = c.right(q), at = ten.get(q) + " (" + (c.has || c.order || c.p + " " + c.k) + ")";
  assert.ok(!daTinh.has(q), "câu được tính hai lần: " + at);
  daTinh.add(q); n++;
  if (c.np) NGU_PHAP_CAU.add(q);
  if (want === null) return;
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
});
// câu nào cũng đã tính lại, trừ câu từ vựng mức Biết của Unit (kiểm tra theo từ của sách ở dưới) và câu Reading
const TU = { 1: ["dropped out of", "passed away", "founded", "resigned", "adopted", "youth"], 2: ["popularity", "festivities", "origin", "appreciate", "keep up with", "extracurricular"],
  3: ["carbon footprint", "leftovers", "household waste", "cardboard", "clean up", "in the long run"] };
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc" && q.lv === 1, "câu chưa tính lại đáp án (chỉ câu từ vựng mức Biết được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => q.o[0].toLowerCase() === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && q.o[0].toLowerCase() === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
assert.equal(kho.filter((q) => q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);
// ô Biết của Unit chỉ có câu từ vựng; ô Hiểu, Vận dụng của Unit: mỗi đề (và phần câu riêng) một câu ngữ pháp, các câu còn lại không phải
// ngữ pháp; mỗi câu ngữ pháp một đáp án riêng (Rút ra N9-gk1-ta)
BO.forEach(([d, at]) => [1, 2, 3].forEach((u) => {
  const t = TOPICS[u];
  assert.ok(d.filter((q) => q.topic === t && q.lv === 1).every((q) => tuVung.includes(q)), `${at}: ô Biết của Unit ${u} chỉ có từ vựng`);
  [2, 3].forEach((l) => { const qs = d.filter((q) => q.topic === t && q.lv === l); if (qs.length) assert.equal(qs.filter((q) => NGU_PHAP_CAU.has(q)).length, 1, `${at}: ô (Unit ${u}, mức ${l}) có đúng một câu ngữ pháp`); });
}));
{ const da = [...NGU_PHAP_CAU].map((q) => String(q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.o.join(" ") : q.o[0]).toLowerCase()); assert.equal(new Set(da).size, da.length, "mỗi câu ngữ pháp một đáp án riêng"); }
// ô rút 2 câu không lấy đáp án của câu này làm lựa chọn sai của câu kia (Rút ra N12-ck1-ta)
Object.entries(M).forEach(([t, v]) => v.forEach((k, l) => {
  if (k < 2) return;
  const qs = kho.filter((q) => q.topic === t && q.lv === l + 1 && q.type === "mc"), da = qs.map((q) => q.o[0].toLowerCase());
  qs.forEach((q) => q.o.slice(1).forEach((o) => assert.ok(!da.includes(o.toLowerCase()), `ô (${t}, mức ${l + 1}): lựa chọn sai “${o}” của ${ten.get(q)} là đáp án câu khác cùng ô`)));
}));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const k = (q) => goc(q.q + (q.o ? q.o.join("|") : ""));
  const caFile = BANKS.filter((b) => b.file === "12-ta.js" && !/^ta12-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ at: b.id, k: k(q) }))).concat(kho.map((q) => ({ at: ten.get(q), k: k(q) })));
  kho.forEach((q) => { const cung = caFile.filter((e) => e.k === k(q)).map((e) => e.at); assert.deepEqual(cung, [ten.get(q)], "đề bài trùng: " + cung.join(", ")); });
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

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Như tests/ta12-ck1.js, tests/ta12-gk2.js. Rút cùng lúc: khác chủ đề, cùng chủ đề khác mức, hoặc cùng ô mà ô rút từ 2 câu (ô Biết của
   Pronunciation, mọi ô của Unit 1, 3, ô Biết, Hiểu của Unit 2: so cả cặp cùng ô); câu của hai đoạn khác nhau không bao giờ rút cùng lúc.
   Chữ cần dò của đáp án: đáp án một từ thì từ đó (từ ngữ pháp như to, about, the chỉ dò ở câu cùng chủ đề); đáp án 2–3 từ thì cả cụm; đáp
   án là câu thì các chuỗi 3 từ liền nhau không có ở lựa chọn sai nào. Đáp án câu Reading chỉ dò ở câu cùng đoạn; câu Pronunciation không dò
   (thấy từ ở câu khác không lộ cách đọc); câu hai chỗ trống (“a / the”) không dò. Chữ của câu kia: đề bài, đáp án, lời giải, ý của câu
   đúng/sai, mảnh của câu sắp xếp, đoạn đọc (lựa chọn sai của câu trắc nghiệm không tính). Đáp án không lặp từ (trừ từ ngữ pháp) của chính
   đề bài câu có chỗ trống (Rút ra N12). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after " +
  "is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who whose how which why yet since ago already " +
  "ever never just very too more most all some any one every each other also up out down off around away into over whether like much").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noi = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const chuCua = (q, doan) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], doan ? [doan.text] : []);
const cungLuc = (a, b) => a !== b && !(a.p && b.p && a.p !== b.p) && (a.topic !== b.topic || a.lv !== b.lv || M[a.topic][a.lv - 1] >= 2);
const canDo = (q) => {
  const raw = tu(q.type === "mc" ? q.o[0] : q.ans[0]), w = raw.map(goc1), sai = q.type === "mc" ? q.o.slice(1).map(noi) : [];
  return { raw, can: w.length >= 4 ? [...new Set(w.slice(0, -2).map((_, i) => w.slice(i, i + 3).join(" ")))].filter((c) => !sai.some((s) => s.includes(" " + c + " "))) : [w.join(" ")], nguPhap: raw.length === 1 && NGU_PHAP.has(raw[0]) };
};
// caDoan: đề “Ôn chủ đề” rút chung câu của các đoạn khác nhau (đáp án là từ ngữ pháp thì chỉ dò trong cùng đoạn)
const doLo = (qs, tenCau, cungLucFn = cungLuc, doanCua = (q) => PSG[q.p], caDoan = false) => {
  const ra = [];
  qs.forEach((q) => {
    if ((q.type !== "mc" && q.type !== "fill") || q.topic === "Pronunciation" || (q.type === "mc" && / \/ /.test(q.o[0]))) return;
    const { raw, can, nguPhap } = canDo(q);
    if (/___/.test(q.q) && q.topic !== "Reading" && tenCau(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ")).map(goc1));
      raw.filter((x) => !NGU_PHAP.has(x)).map(goc1).filter((x) => de.has(x)).forEach((x) => ra.push(`${tenCau(q)} (chính đề bài): ${x}`));
    }
    qs.forEach((p2) => {
      if (!cungLucFn(q, p2) || (nguPhap && q.topic !== p2.topic) || (nguPhap && q.p && p2.p && q.p !== p2.p) || (!caDoan && q.topic === "Reading" && p2.p !== q.p)) return;
      const T = chuCua(p2, p2.p && p2.p !== q.p ? doanCua(p2) : null).map(noi).join("|");
      can.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + lo.join("\n"));
const DA_XEM = [];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đáp án câu điền (trừ từ ngữ pháp) không có ở lựa chọn, kể cả lựa chọn sai, của câu rút được cùng lúc: học sinh chép được chữ đúng
// (Phiên N9-gk1-ta)
fills.filter((q) => !canDo(q).nguPhap).forEach((q) => { const a = noi(q.ans[0]); kho.filter((o) => cungLuc(q, o) && o.o).forEach((o) => o.o.forEach((x) => assert.ok(!noi(x).includes(a), `lựa chọn “${x}” của ${ten.get(o)} có đáp án câu điền ${ten.get(q)}`))); });
// lời dặn (note) hiện ở màn mở đề (Rút ra RS9): không có đáp án câu nào
{
  const N = [d1.note, d2.note, p.note].map(noi).join("|");
  kho.filter((q) => (q.type === "mc" || q.type === "fill") && q.topic !== "Pronunciation").forEach((q) => { const { can, nguPhap } = canDo(q); if (!nguPhap) can.filter((c) => N.includes(" " + c + " ")).forEach((c) => assert.fail(`note có đáp án của ${ten.get(q)}: ${c}`)); });
}
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("My mum never throws away ___"), b = cauCua("The song's ___ surprised even the singer");
  const gia = Object.assign({}, b, { x: b.x + " We keep the leftover rice." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: leftover$/.test(s)), "bộ dò phải bắt được đáp án (dạng khác) nằm trong lời giải câu khác");
  const c = cauCua("our class will ___ a survey"), e = cauCua("please ___ the nearest collection point");
  const gia2 = Object.assign({}, e, { x: e.x + " Then we carry out the plan." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: carry out$/.test(s)), "bộ dò phải bắt được cụm động từ + giới từ ở câu cùng Unit");
  const f = cauCua("Mai fell asleep in the middle of the film"), g = cauCua("the whole village came to his funeral");
  const gia3 = Object.assign({}, g, { x: "He fell asleep while his son was reading to him." });
  assert.ok(doLo([f, gia3], (q) => q.topic).some((s) => /: fell asleep whil$/.test(s)), "bộ dò phải bắt được một đoạn của đáp án là câu");
}

/* ---------- đề “Ôn chủ đề”: câu cùng chủ đề của mọi kho Tiếng Anh 12 khác ----------
   Đề “Ôn chủ đề” (Phiên UX14) rút 10 câu của một chủ đề từ mọi đề Tiếng Anh 12 có sẵn, có lời giải sau mỗi câu: Unit 1–3 chung với kho
   cuối kì I; Pronunciation chung với kho cuối kì I, giữa kì II, cuối năm; Cloze, Reading chung với các kho đó và các đề thi thử (đoạn nào
   cũng có thể rút cùng nhau). Kho mới so với mọi kho cùng file (Rút ra N12-ck2-ta). Đáp án không trùng đáp án câu cùng chủ đề của các kho
   đó; dò lộ như trên giữa mọi cặp câu cùng chủ đề có ít nhất một câu của kho này (cả câu của các đoạn khác nhau; đáp án là từ ngữ pháp chỉ
   dò trong cùng đoạn); chỗ đã xem ghi ở DA_XEM_CHU_DE. */
const khoKhac = BANKS.filter((b) => b.file === "12-ta.js" && !/^ta12-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
const ten1 = new Map(), PSG_KHAC = new Map();
khoKhac.forEach(({ q, b }) => { ten1.set(q, b.id.replace("ta12-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_KHAC.set(q, b.passages[q.p]); });
const cungCD = khoKhac.map((x) => x.q).filter((q) => TOPICS.includes(q.topic));
assert.deepEqual([...new Set(cungCD.map((q) => q.topic))].sort(), ["Cloze", "Pronunciation", "Reading"].concat(UNITS.map((u, i) => `Unit ${i + 1} · ${u}`)).sort(), "chủ đề chung với các kho khác: Pronunciation, Unit 1–3, Cloze, Reading");
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; cungCD.filter((o) => o.topic === q.topic && goc(daAn(o) || "") === goc(a)).forEach((o) => assert.fail(`${ten.get(q)} trùng đáp án “${a}” với ${ten1.get(o)}`)); });
}
const tenCD = (q) => ten.get(q) || ten1.get(q);
const loCD = TOPICS.flatMap((t) => doLo(kho.concat(cungCD).filter((q) => q.topic === t), tenCD, (a, b) => a !== b && (ten.has(a) || ten.has(b)),
  (q) => (ten.has(q) ? PSG[q.p] : PSG_KHAC.get(q)), true)).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề rút chung ở đề “Ôn chủ đề” (xem tay):\n" + loCD.join("\n"));
// “an European tourist” là chỗ sai của câu tìm lỗi, lời giải chữa thành “a”; “kept for later” không nói tới apologise
const DA_XEM_CHU_DE = ["ngau-nhien#13 → ck1-de2#7: an", "de1#15 → ck1-de1#10: for"];
assert.deepEqual(loCD, DA_XEM_CHU_DE, "đáp án có ở câu cùng chủ đề đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// gần trùng (Rút ra N25; như tests/ta12-gk2.js): đề bài cùng lựa chọn, mảnh sắp xếp có từ 4 cặp hai từ liền nhau chung với một câu của
// kho Tiếng Anh 12 khác (mọi chủ đề) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn, cặp của nhãn
// chủ đề và cặp có ở từ 3% số câu đem so.
const LOI_DAN = ["Write the correct form of the verb in brackets.", "Write the correct form of the word in brackets.", "Put the sentences in the correct order to make a paragraph.",
  "Put the sentences in the correct order to make a letter.", LD_READ, LD_CLOZE, "Read the text again. Is each sentence true or false?",
  "Which part of the sentence is wrong?", "Choose the sentence closest in meaning:", "Choose the sentence that best combines the two sentences:",
  "Is each sentence grammatically correct?", "Choose the best option for blank (1).", "Choose the best option for blank (2).", "Choose the best option for blank (3).",
  "Choose the best answer to complete the sentence (– means no article):", "Which word has the sound", "Which word has a different vowel sound?",
  "Choose the answer closest in meaning to", "in this sentence:", "Which sentence makes a prediction?"];
const boLoiDan = (s) => LOI_DAN.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const cap2 = (s) => { const w = boLoiDan(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const cu = khoKhac.map((x) => x.q), tatCa = kho.concat(cu), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => { const nh = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nh.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const gan = kho.flatMap((q) => { const c = capCua(q); return cu.map((o) => { const d = capCua(o), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${ten1.get(o)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 12 khác");
}

/* ---------- từ của sách, không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const truong = (q) => [boLoiDan(q.q), q.x].concat(q.o || [], q.ans || [], q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].text] : []);
// tra bằng tập chuỗi (như tests/ta12-tn.js): gom mọi chuỗi k từ của các câu, rồi đi qua chữ của từng cuốn (từng trường của kho khác) một lần
const TRUONG = new Map(); kho.forEach((q) => TRUONG.set(q, truong(q)));
if (SACH.length) {
  const f12 = SACH.find((f) => /lop-12[\\/]tieng-anh-12[\\/]/.test(f));
  assert.ok(f12, "OnUp-Book có Tiếng Anh 12");
  const raw = fs.readFileSync(f12, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // tên Unit theo Contents (trang in 2) và mục lục trong README của cuốn (người đã soát)
  const mucLuc = fs.readFileSync(path.join(path.dirname(f12), "README.md"), "utf8");
  UNITS.forEach((t, i) => {
    assert.ok(trang[2].toUpperCase().includes(`: ${t.toUpperCase()}`), `Contents ghi ${t}`);
    assert.ok(mucLuc.includes(`| Unit ${i + 1}: ${t} |`), `mục lục ghi Unit ${i + 1}: ${t}`);
  });
  // trang của từng Unit theo Contents, cộng Glossary (tr. 147–155; chữ OCR của Glossary lẫn hai cột, nên tìm từ trong cả Glossary)
  const TRANG = { 1: [8, 19], 2: [20, 31], 3: [32, 43] }, gl = raw.slice(raw.indexOf("GLOSSARY")).toLowerCase().replace(/\s+/g, " ");
  const chuUnit = (u) => { let s = ""; for (let t = TRANG[u][0]; t <= TRANG[u][1]; t++) s += " " + (trang[t] || ""); return s.toLowerCase().replace(/[’]/g, "'").replace(/-\n/g, "").replace(/\s+/g, " "); };
  const coTrong = (u, t) => chuUnit(u).includes(t) || gl.includes(t);
  // dạng gốc của từ trong sách (đáp án có thể ở thì quá khứ, số nhiều)
  const GOC_SACH = { "dropped out of": "drop out", "passed away": "pass away", founded: "found", resigned: "resign", adopted: "adopt", festivities: "festivit",
    leftovers: "leftover" };
  Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.ok(coTrong(+u, GOC_SACH[t] || t), `từ “${t}” không có trong trang của Unit ${u}`)));
  // từ được hỏi nghĩa, dạng của từ, đáp án Cloze là từ của Unit (biography, traditional) có trong trang của Unit
  [[1, "account"], [2, "captivat"], [3, "work out"], [1, "determination"], [3, "recyclable"], [1, "inspiring"], [1, "biography"], [2, "traditional"]].forEach(([u, t]) => assert.ok(coTrong(u, t), `“${t}” không có trong trang của Unit ${u}`));
  // cụm Everyday English của câu có trong khung của Unit (tr. 17, 28, 39)
  [[1, "so happy/excited for you"], [1, "over the moon"], [2, "i'd like you to meet"], [2, "pleased/happy to meet you"], [3, "is going to"], [3, "it's likely/unlikely that"]].forEach(([u, t]) => assert.ok(chuUnit(u).includes(t), `cụm “${t}” không có trong khung Everyday English của Unit ${u}`));
  // động từ + giới từ của câu Unit 3 có trong khung Remember! (tr. 34)
  ["think about", "ask about", "introduce to", "respond to", "carry out", "look up"].forEach((c) => assert.ok(chuUnit(3).includes(c), `“${c}” không có trong trang của Unit 3`));
  const sachTu = SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")).split(" ").filter(Boolean));
  const coSach = (k) => { const can = new Set(kho.flatMap((q) => TRUONG.get(q).flatMap((s) => chuoi(s, k)))), ra = new Set(); sachTu.forEach((w) => { for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (can.has(c)) ra.add(c); } }); return ra; };
  const bao = (k) => { const coC = coSach(k); return kho.flatMap((q) => TRUONG.get(q).flatMap((s) => chuoi(s, k).filter((c) => coC.has(c)).map((c) => `${ten.get(q)}: ${c}`))); };
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, từ của đáp án câu từ vựng, cụm Everyday English, động từ + giới từ có trong trang của Unit.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác ---------- */
{
  // đề cố định và câu riêng của các đề ngẫu nhiên (câu của đề cố định trong kho đề ngẫu nhiên chỉ tính một lần)
  const khac = BANKS.filter((b) => !/^ta12-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, s: [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []) })));
  const bao = (k) => {
    const can = new Set(kho.flatMap((q) => TRUONG.get(q).flatMap((s) => chuoi(s, k)))), coC = new Map();
    khac.forEach((o) => o.s.forEach((s) => chuoi(s, k).filter((c) => can.has(c)).forEach((c) => (coC.get(c) || coC.set(c, new Set()).get(c)).add(o.id))));
    return kho.flatMap((q) => [...new Set(TRUONG.get(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => [...(coC.get(c) || [])].map((id) => `${ten.get(q)} ~ ${id}: ${c}`)));
  };
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn (đoạn điền, bài đọc), ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn; " + tf4.length + " câu đúng/sai 4 ý.");
console.log("TA12 GK1 OK");
