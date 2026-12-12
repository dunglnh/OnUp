// Kiểm tra ngân hàng Tiếng Anh 8 giữa kì II của Phiên N8-gk2-ta (data/banks/8-ta.js, ta8-gk2-*), theo mẫu tests/ta8-ck1.js, tests/ta7-gk2.js
// và các ý chung của nhóm “Trước 31/12/2026: lớp 8, giữa kì II” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như hai đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 7–9 (tên theo Contents), Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị; âm hỏi phải là âm của Unit 7, 8 trong Book map (tr. 7:
//   /bl/, /kl/, /sp/, /st/; hai âm vị liền nhau); câu “có âm”: đúng một lựa chọn hợp; câu Biết hỏi đủ bốn âm, lựa chọn sai có phụ âm đôi
//   khác (nhìn chữ là thấy); câu Hiểu hỏi chỗ chữ không khớp âm (cả bốn lựa chọn có chữ st, chỉ một từ đọc /st/: t câm) hay trọng âm của
//   từ tận cùng -al, -ous (Unit 9): bảng số âm tiết, âm tiết nhấn (TRONG_AM, đã so với từ điển CMU), khớp dấu nhấn của IPA, ba lựa chọn
//   sai cùng số âm tiết và âm tiết nhấn, đáp án nhấn âm tiết khác; lời giải ghi phiên âm của đáp án; mỗi câu một bộ từ riêng, không dùng
//   lại từ của câu Pronunciation nào trong data/banks/8-ta.js (đề “Ôn chủ đề” rút chung với kho cuối kì I), từ của bài luyện âm (A Closer
//   Look 1) và Review 3 của sách;
// - Unit 7 (tr. 75): câu phức có mệnh đề trạng ngữ chỉ thời gian: từ nối theo quan hệ thời gian (tín hiệu trong câu: việc đang diễn ra →
//   while; giữ … đến khi đủ → until; tắt … trước khi rời đi → before); mệnh đề thời gian nói về tương lai dùng hiện tại đơn, không will
//   (câu điền, câu tìm lỗi, câu sắp xếp, câu đúng/sai 4 ý); câu đồng nghĩa “A. Then B.” → “After A, B.”; hỏi lại cho rõ nghĩa (What do
//   you mean by …? / What does … mean?; Oh, I get it now; giải thích nghĩa theo bảng);
// - Unit 8 (tr. 85): trạng từ chỉ tần suất đứng sau be, trước động từ thường (tsDung; câu chọn câu đúng, câu tìm lỗi, câu sắp xếp); nghĩa
//   theo tín hiệu (every → always; chỉ đi ngày thường → never ở cuối tuần); hiện tại đơn cho sự việc theo lịch, có giờ (câu điền), will
//   cho quyết định lúc nói; phàn nàn (I'm calling to make a complaint about …, I'm not happy with …) và đáp lời phàn nàn;
// - Unit 9 (tr. 95): quá khứ tiếp diễn was / were + V-ing theo chủ ngữ (bảng CHU, DT); hành động chen ngang sau when dùng quá khứ đơn;
//   câu hỏi Were / Was + chủ ngữ + V-ing; báo tin xấu và đáp lời (I'm sorry to hear that; That's awful; Oh no! I hope …);
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm hay dấu hỏi, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa
//   chọn là các phần của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của Unit rút 2 câu,
// nên mỗi đề cố định có ở ô đó đúng một câu ngữ pháp và một câu khác, câu riêng hai câu mỗi loại; đáp án một từ của các câu ngữ pháp cùng
// ô khác nhau (Rút ra N9-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định đúng ma trận, câu riêng gấp đôi ma trận, theo thứ tự chủ đề), Reading (mỗi đề một đoạn, câu riêng
// hai đoạn; đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay
// ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, đề bài không trùng, không
// gần trùng câu của data/banks/7-ta.js, 9-ta.js và kho cuối kì I (ta8-ck1-*); với kho cuối kì I: không trùng đề bài, chuỗi 6 từ của đề
// bài, đáp án; note không nói đề chung của Sở (lớp 8 không thuộc Thông tư 89/2026), ba mã gắn vào gk2-l8, rút thử 400 lần và với lịch sử
// đã làm hết từng đề, dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên, đề “Ôn chủ đề”; Pronunciation, Reading cả với câu của kho cuối kì I)
// như tests/ta7-gk2.js. DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE (ghi cả dòng dò lộ của tests/soat-nhap.js đã
// xem tay).
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 2); từ của đáp án câu
// từ vựng có trong trang của đúng Unit (cộng Glossary); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6, 7 và các
// trang lớp 8 đến hết Unit N, cộng Glossary tr. 136–139; câu Pronunciation, Reading đến hết Review 3; tên riêng ở TEN, chữ gọi tên phần
// của câu ở META); mọi trường chữ (cả đoạn đọc; trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ
// OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng;
// DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/ta8-gk2.js → in TA8 GK2 OK.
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
const S = { de1: "ta8-gk2-de1", de2: "ta8-gk2-de2", pool: "ta8-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "8-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 7–9/.test(b.note), b.id + ": note ghi phạm vi Units 7–9");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 8 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta8-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l8");
  assert.ok(gk2 && gk2.grades.includes(8), "có kì thi gk2-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l8 gắn " + id));
  assert.ok(/Tiếng Anh: Units 7–9\./.test(gk2.scope), "phạm vi Tiếng Anh của gk2-l8: Units 7–9");
}
// kho cuối kì I cùng file: đề “Ôn chủ đề” Pronunciation, Reading rút chung câu của hai kho
const CK1 = BANKS.filter((b) => /^ta8-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(CK1.length >= 75, "có kho Tiếng Anh 8 cuối kì I");
const tenCK1 = new Map(), PSG_CK1 = new Map();
CK1.forEach(({ q, b }) => { tenCK1.set(q, b.id.replace("ta8-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_CK1.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 7: "Environmental Protection", 8: "Shopping", 9: "Natural Disasters" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Reading"]), "chủ đề: Pronunciation, Unit 7–9 theo Contents, Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
[[d1.questions, "Đề 1", 1], [d2.questions, "Đề 2", 1], [rieng, "câu riêng", 2]].forEach(([d, at, k]) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v.map((x) => k * x), `${at}: ${k === 1 ? "đúng" : "gấp đôi"} ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// Reading: mỗi đề cố định một đoạn, câu riêng hai đoạn; mỗi đoạn 3 câu mức 1-2-3 (mc, tf4, mc) đứng liền nhau; câu khác không có đoạn đọc
assert.ok(kho.filter((q) => q.topic === "Reading").every((q) => q.p) && kho.filter((q) => q.topic !== "Reading").every((q) => !q.p), "chỉ câu Reading có đoạn đọc");
[[S.de1, 1], [S.de2, 1], [S.pool, 2]].forEach(([id, k]) => {
  const ps = [...new Set(kho.filter((q) => q.topic === "Reading" && q.src === id).map((q) => q.p))];
  assert.equal(ps.length, k, id + `: ${k} đoạn đọc`);
});
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu mức 1-2-3");
  assert.deepEqual(qs.map((q) => q.type), ["mc", "tf4", "mc"], "đoạn " + id + ": câu hỏi chi tiết, đúng/sai 4 ý, câu suy luận");
  assert.equal(ps.title, "Read the text. Then answer the questions.", "lời dặn của đoạn " + id);
  const w = ps.text.split(/\s+/).length;
  assert.ok(w >= 120 && w <= 200, `đoạn ${id}: ${w} từ (bài đọc của đề lớp 8: khoảng 120–200 từ)`);
  assert.ok(![...PSG_CK1.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho cuối kì I`);
});

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.filter((q) => q.type === t).length >= 3, "có ít nhất 3 câu dạng " + t));
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/, DUNG = "Is each sentence grammatically correct?";
const HOI = /^Choose the correct Yes \/ No question for this sentence: “([^”]+)”$/;
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q) || HOI.test(q.q)).length >= 3, "có câu chọn câu đồng nghĩa, câu đổi sang câu hỏi (viết lại câu)");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta8-ck1.js, tests/soat-nhap.js)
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
// câu sắp xếp: lời dặn, mảnh đầu viết hoa, mảnh cuối có dấu chấm hay dấu hỏi, các mảnh khác viết thường, lời giải ghi lại cả câu
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.equal(q.q, "Put the words in the correct order.", "lời dặn câu sắp xếp: " + ten.get(q));
  assert.ok(q.o.length >= 4, "câu sắp xếp có ít nhất 4 mảnh: " + ten.get(q));
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^[a-z]/.test(o)), "chỉ mảnh đầu viết hoa: " + ten.get(q));
  assert.ok(/[.?]$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm, dấu hỏi: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn chuẩn, động từ trong ngoặc ngay sau chỗ trống
const DAN_DIEN = "Write the correct form of the verb in brackets.";
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(q.q.startsWith(DAN_DIEN + " "), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(\w+\)/.test(q.q), "động từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo phiên âm, bảng trọng âm ---------- */
// Âm trong Book map (tr. 7): Unit 7 /bl/, /kl/; Unit 8 /sp/, /st/; Unit 9 trọng âm của từ tận cùng -al, -ous. Phụ âm đôi viết đúng chữ
// (bl, cl, sp, st) nên câu Biết hỏi âm với lựa chọn sai có phụ âm đôi khác (/br/, /pl/, /ɡl/, /sl/, /sm/…); câu Hiểu hỏi chữ st không
// đọc /st/ (t câm: listen, castle, Christmas) hay từ có trọng âm khác (sách chỉ cho nghe, không nêu quy tắc: âm tiết nhấn tính từ dấu
// nhấn của IPA, đã so với từ điển CMU).
const AM = ["bl", "kl", "sp", "st"];
// phiên âm Anh – Anh (Cambridge, Oxford); câu trọng âm ghi dấu nhấn ˈ; phụ âm thành âm tiết ghi /əl/, /ən/ để đếm đủ âm tiết
const IPA = { blind: "blaɪnd", brain: "breɪn", play: "pleɪ", glasses: "ˈɡlɑːsɪz", spell: "spel", slow: "sləʊ", snow: "snəʊ", swim: "swɪm",
  delicious: "dɪˈlɪʃəs", magical: "ˈmædʒɪkəl", physical: "ˈfɪzɪkəl", digital: "ˈdɪdʒɪtəl", climb: "klaɪm", crowd: "kraʊd", glass: "ɡlɑːs",
  plenty: "ˈplenti", stamp: "stæmp", spot: "spɒt", sleep: "sliːp", smiling: "ˈsmaɪlɪŋ", original: "əˈrɪdʒənəl", carnival: "ˈkɑːnɪvəl",
  mineral: "ˈmɪnərəl", capital: "ˈkæpɪtəl", public: "ˈpʌblɪk", playground: "ˈpleɪɡraʊnd", bread: "bred", flower: "ˈflaʊə",
  include: "ɪnˈkluːd", increase: "ɪnˈkriːs", England: "ˈɪŋɡlənd", complete: "kəmˈpliːt", display: "dɪˈspleɪ", distance: "ˈdɪstəns",
  describe: "dɪˈskraɪb", discuss: "dɪˈskʌs", breakfast: "ˈbrekfəst", brush: "brʌʃ", bridge: "brɪdʒ", bright: "braɪt",
  classical: "ˈklæsɪkəl", traditional: "trəˈdɪʃənəl", additional: "əˈdɪʃənəl", professional: "prəˈfeʃənəl",
  forest: "ˈfɒrɪst", listen: "ˈlɪsən", castle: "ˈkɑːsəl", Christmas: "ˈkrɪsməs" };
// phiên âm đáp án câu Pronunciation của kho cuối kì I (chép từ IPA của tests/ta8-ck1.js), để dò lộ ở đề “Ôn chủ đề” Pronunciation
const IPA_CK1 = { food: "fuːd", message: "mesɪdʒ", during: "djʊərɪŋ", corn: "kɔːn", milk: "mɪlk", toy: "tɔɪ", wooden: "wʊdn", monkey: "mʌŋki" };
// câu trọng âm: [số âm tiết, âm tiết nhấn] (đã so với từ điển CMU, cmudict.dict)
const TRONG_AM = { delicious: [3, 2], magical: [3, 1], physical: [3, 1], digital: [3, 1], original: [4, 2], carnival: [3, 1], mineral: [3, 1],
  capital: [3, 1], classical: [3, 1], traditional: [4, 2], additional: [4, 2], professional: [4, 2] };
// từ của bài luyện âm A Closer Look 1 (tr. 74, 84, 94: bảng từ và câu) và câu Pronunciation của Review 3 (tr. 102): không dùng lại
const SACH_AM = ("block blast blanket black problem clean clown club class clear clouds blocked classroom blue blew clock cleaned " +
  "spend speciality space respect clasp stall staff outstanding honest waste storey sports assistant special customers restaurant spicy spent store " +
  "musical national personal dangerous practical marvellous humorous poisonous numerous tropical natural mountainous " +
  "speaker honesty local specialities tremendous generous animal arrival typical festival cultural ambitious").split(" ");
const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const NGUYEN = new Set(["ɪ", "e", "æ", "ʌ", "ɒ", "ʊ", "ə", "i", "u", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"]);
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
// cụm phụ âm: hai âm vị liền nhau (tʃ, dʒ là một âm vị, nên /stʃ/ không tính là /st/)
const coCum = (ipa, cum) => { const a = tachAm(ipa); return a.some((x, i) => x + (a[i + 1] || "") === cum && x.length === 1 && (a[i + 1] || "").length === 1); };
// âm tiết nhấn tính từ dấu ˈ: số nguyên âm đứng trước dấu nhấn + 1
const amTietNhan = (ipa) => { const i = ipa.indexOf("ˈ"); return i < 0 ? 0 : tachAm(ipa.slice(0, i)).filter((x) => NGUYEN.has(x)).length + 1; };
const soAmTiet = (ipa) => tachAm(ipa).filter((x) => NGUYEN.has(x)).length;
let n = 0;
const tuPhatAm = new Map();
kho.concat(CK1.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenCK1.get(q);
  assert.ok(!tuPhatAm.has(o), `từ “${o}” đã dùng ở ${tuPhatAm.get(o)}, ${at}: mỗi câu phát âm một bộ từ riêng (cả kho cuối kì I)`); tuPhatAm.set(o, at);
}));
const STRESS = "Choose the word with a different stress pattern.";
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 3 của sách: ` + ten.get(q)); });
  let dung;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) {
    const hoi = /\/([^/]+)\//.exec(q.q)[1];
    assert.ok(AM.includes(hoi), `âm /${hoi}/ không có trong Book map Unit 7–8: ` + ten.get(q));
    dung = q.o.filter((o) => coCum(IPA[o], hoi));
    if (q.lv === 1) {
      // Biết: lựa chọn sai có phụ âm đôi (hai phụ âm liền nhau) khác
      q.o.slice(1).forEach((o) => assert.ok(tachAm(IPA[o]).some((x, i, a) => !NGUYEN.has(x) && a[i + 1] && !NGUYEN.has(a[i + 1])), `“${o}” không có phụ âm đôi: ` + ten.get(q)));
    } else {
      // Hiểu: cả bốn lựa chọn có chữ của âm, chỉ đáp án đọc đúng âm đó (chữ không khớp âm)
      q.o.forEach((o) => assert.ok(o.toLowerCase().includes(hoi), `“${o}” không có chữ ${hoi}: ` + ten.get(q)));
    }
  } else if (q.q === STRESS) {
    q.o.forEach((o) => {
      assert.ok(/(al|ous)$/.test(o), `“${o}” không tận cùng -al, -ous (Unit 9): ` + ten.get(q));
      assert.ok(TRONG_AM[o], `chưa có số âm tiết, âm tiết nhấn của “${o}”: ` + ten.get(q));
      assert.equal(soAmTiet(IPA[o]), TRONG_AM[o][0], `số âm tiết trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
      assert.equal(amTietNhan(IPA[o]), TRONG_AM[o][1], `dấu nhấn trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
    });
    const sai = q.o.slice(1).map((o) => TRONG_AM[o].join("-"));
    assert.equal(new Set(sai).size, 1, "ba lựa chọn sai cùng số âm tiết, cùng âm tiết nhấn: " + ten.get(q));
    dung = q.o.filter((o) => TRONG_AM[o][1] !== TRONG_AM[q.o[1]][1]);
    assert.equal(q.lv, 2, "câu trọng âm ở mức Hiểu: " + ten.get(q));
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.ok(q.x.includes("/" + IPA[q.o[0]] + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
  // lời giải chỉ nói đến từ của chính câu này
  Object.keys(IPA).filter((w) => new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.ok(q.o.includes(w), `lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  n++;
});
assert.ok(AM.every((a) => kho.some((q) => q.lv === 1 && q.q === `Which word has the sound /${a}/?`)), "câu Biết hỏi đủ bốn âm /bl/, /kl/, /sp/, /st/ của Unit 7, 8");
assert.ok(kho.filter((q) => q.q === STRESS).length >= 3, "mỗi đề cố định, câu riêng có câu trọng âm của Unit 9");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase();
// chủ ngữ: số ít ngôi thứ ba (s3), số nhiều hay you, we (nh); dạng động từ: -s, V-ing, quá khứ đơn
const CHU = { "my sister": "s3", "my dad": "s3", "the big sale": "s3", "the book fair": "s3", "the earthquake": "s3", "my brother and i": "nh",
  "the villagers": "nh", "the farmers": "nh", "your parents": "nh", you: "nh", we: "nh", they: "nh", i: "i", he: "s3", she: "s3" };
const DT = { get: ["gets", "getting", "got"], end: ["ends", "ending", "ended"], close: ["closes", "closing", "closed"], drive: ["drives", "driving", "drove"],
  help: ["helps", "helping", "helped"], play: ["plays", "playing", "played"], happen: ["happens", "happening", "happened"], pay: ["pays", "paying", "paid"],
  do: ["does", "doing", "did"], work: ["works", "working", "worked"], watch: ["watches", "watching", "watched"], sleep: ["sleeps", "sleeping", "slept"], sit: ["sits", "sitting", "sat"] };
const ing = (w) => Object.values(DT).some((f) => f[1] === w);
// Unit 7: mệnh đề thời gian (as soon as, before, after, when, while, until) nói về tương lai: hiện tại đơn, không will, 'll, won't
const menhDeTG = (s) => { const r = [], re = /\b(as soon as|before|after|when|while|until|till)\b([^,.!?]*)/gi; let m; while ((m = re.exec(s))) r.push(m[2]); return r; };
const tgDung = (s) => { const c = menhDeTG(s); return c.length > 0 && c.every((x) => !/\b(will|won't)\b|'ll\b/i.test(x)); };
// từ nối theo quan hệ thời gian, tín hiệu ngay sau chỗ trống: việc đang diễn ra (be + V-ing) → cùng lúc; giữ … đến khi đủ (keep, enough) →
// đến khi; tắt … rồi mới rời đi (turn off, leave) → trước khi
const QUAN_TG = { "cung-luc": ["while"], "den-khi": ["until", "till"], truoc: ["before"] };
const quanHe = (s) => {
  const sau = s.split("___")[1];
  if (/^ (you|we|they|i|he|she) (are|is|am) \w+ing\b/i.test(sau)) return "cung-luc";
  if (/\bkeep\b/.test(s) && /\benough\b/.test(sau)) return "den-khi";
  if (/\bturn off\b/.test(s) && /^ (you|we) leave\b/.test(sau)) return "truoc";
  return null;
};
const noiTheoQuan = (q) => {
  const k = quanHe(q.q); assert.ok(k, "tín hiệu quan hệ thời gian: " + ten.get(q));
  const d = q.o.filter((o) => QUAN_TG[k].includes(mot(o))); assert.equal(d.length, 1, "đúng một từ nối hợp nghĩa: " + ten.get(q));
  return d[0];
};
// động từ trong mệnh đề thời gian nói về tương lai (mệnh đề chính có will, 'll): hiện tại đơn theo chủ ngữ
const htdTG = (q) => {
  const m = /\b(when|as soon as|before|after|until) ([a-z ]+?) ___ \((\w+)\)/i.exec(q.q);
  assert.ok(m && /\bwill\b|'ll\b/.test(q.q.split(m[1])[0]), "mệnh đề thời gian, mệnh đề chính ở tương lai: " + ten.get(q));
  const c = CHU[mot(m[2])]; assert.ok(c, "chủ ngữ “" + m[2] + "”: " + ten.get(q));
  return c === "s3" ? DT[m[3]][0] : m[3];
};
// Unit 8: trạng từ chỉ tần suất đứng sau be, trước động từ thường; không đứng đầu câu (các câu ở đây), không trước be
const TAN = ["always", "usually", "often", "sometimes", "rarely", "never"], BE = ["am", "is", "are", "was", "were"];
const DONG_TU = ["go", "goes", "play", "plays", "shop", "shops", "buy", "buys"];
const tsDung = (s) => {
  const w = mot(s).replace(/[.?!,]/g, "").split(" "), i = w.findIndex((x) => TAN.includes(x));
  if (i <= 0) return false;
  const truoc = w[i - 1], sau = w[i + 1];
  if (BE.includes(truoc)) return !BE.includes(sau) && !DONG_TU.includes(sau);
  if (BE.includes(sau)) return false;
  return DONG_TU.includes(sau);
};
// nghĩa theo tín hiệu: chỉ đi vào ngày thường → không bao giờ đi cuối tuần
const TAN_NGHIA = [[/\bonly goes there on weekdays\b/, "never"]];
// hiện tại đơn cho sự việc theo lịch có giờ (sale, hội chợ); will cho quyết định lúc nói (It's OK. I ___ …)
const LICH = /\bat (\d+ ?(a\.m\.|p\.m\.)|(six|seven|eight|nine|ten) o'clock)/i;
const htdLich = (q) => {
  const m = /(?:^|[.!] )(The [a-z ]+?) ___ \((\w+)\)/.exec(q.q.replace(DAN_DIEN + " ", ""));
  assert.ok(m && LICH.test(q.q), "sự việc theo lịch, có giờ: " + ten.get(q));
  assert.equal(CHU[mot(m[1])], "s3", "chủ ngữ số ít: " + ten.get(q));
  return DT[m[2]][0];
};
// Unit 9: quá khứ tiếp diễn was / were + V-ing theo chủ ngữ
const qktd = (chu, dong) => (CHU[mot(chu)] === "nh" ? "were " : "was ") + DT[dong][1];
const qkDung = (s) => [...s.matchAll(/\b(was|were) (\w+)/gi)].every((m) => ing(mot(m[2])));
// Everyday English
const HOI_RO = /^What (do you mean by ‘[^’]+’|does ‘[^’]+’ mean)\?$/, HIEU_ROI = ["Oh, I get it now. Thanks."];
const GIAI_NGHIA = { reuse: /^It means using something again\b/ };
const PHAN_NAN = /\bI'm (calling to make a complaint about|not happy with)\b/, XIN_LOI = ["I'm sorry about that."], DAP_PHAN_NAN = /^I'm sorry\. We'll /;
const DAP_TIN_BUON = /^(I'm sorry to hear that\.|That's awful\.|Oh no! I hope)/, TIN_BUON = /\b(knocked down|destroyed|damaged|flooded)\b/;
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q)); return d[0]; };
const CHECKS = [
  // Unit 7: mệnh đề thời gian; hỏi lại cho rõ nghĩa
  { has: "Our club is starting a ‘zero waste’ week", right: (q) => motLuaChon(q, (o) => HOI_RO.test(o)) },
  { ng: 1, has: "Please turn off the tap ___", right: noiTheoQuan },
  { ng: 1, has: "", order: "We will plant", right: (q) => { const c = q.o.join(" "); assert.ok(tgDung(c) && /\bwill\b/.test(c.split("as soon as")[0]), "mệnh đề chính will, mệnh đề thời gian hiện tại đơn"); return null; } },
  { ng: 1, has: "We will keep the young plants in small pots ___", right: noiTheoQuan },
  { has: "You don't know what ‘Earth Hour’ is.", right: (q) => motLuaChon(q, (o) => HOI_RO.test(o)) },
  { ng: 1, has: "We must put out the fire before we will leave", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("will leave", "leave"); assert.ok(!tgDung(c) && tgDung(dung) && q.x.includes(dung)); return "will leave"; } },
  { has: "What are green products?", right: (q) => { assert.ok(/– They are products that /.test(q.q), "đã giải thích nghĩa"); return motLuaChon(q, (o) => HIEU_ROI.includes(o)); } },
  { ng: 1, has: "Remember to turn off the fans and lights ___", right: noiTheoQuan },
  { ng: 1, has: "photos of our clean-up day when my sister ___ (get)", right: htdTG },
  { ng: 1, has: DUNG, tf4: "We will go home as soon as", right: (q) => q.o.map(tgDung) },
  { has: "Can you explain ‘reuse’?", right: (q) => motLuaChon(q, (o) => GIAI_NGHIA.reuse.test(o)) },
  { ng: 1, has: "We picked up all the rubbish in the park. Then we went home.", right: (q) => {
    const [a, b] = /^(.+)\. Then (.+)\.$/.exec(GAN.exec(q.q)[1]).slice(1), want = `After ${mot(a[0]) + a.slice(1)}, ${b}.`;
    assert.deepEqual(q.o.filter((o) => o === want), [want]); return want;
  } },
  // Unit 8: trạng từ chỉ tần suất, hiện tại đơn cho sự việc theo lịch; phàn nàn
  { ng: 1, has: "Which sentence is correct?", right: (q) => motLuaChon(q, tsDung) },
  { has: "You ordered a lamp online, but it doesn't work.", right: (q) => motLuaChon(q, (o) => PHAN_NAN.test(o)) },
  { ng: 1, has: "The big sale ___ (end)", right: htdLich },
  { has: "The rice cooker I bought here last week doesn't work.", right: (q) => motLuaChon(q, (o) => XIN_LOI.includes(o)) },
  { ng: 1, has: "He ___ goes to the shopping centre at the weekend.", right: (q) => { const t = TAN_NGHIA.find(([re]) => re.test(q.q)); assert.ok(t); assert.ok(q.o.every((o) => TAN.includes(o))); return motLuaChon(q, (o) => o === t[1]); } },
  { ng: 1, has: "My sister goes often to the bookshop", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("goes often", "often goes"); assert.ok(!tsDung(c) && tsDung(dung) && q.x.includes(dung)); return "goes often"; } },
  { ng: 1, has: "It's OK. I ___ for the drinks.", right: (q) => motLuaChon(q, (o) => /^will \w+$/.test(o)) },
  { has: "The jeans I ordered are too long.", right: (q) => motLuaChon(q, (o) => DAP_PHAN_NAN.test(o)) },
  { ng: 1, has: "The book fair ___ (close)", right: htdLich },
  { has: "Which sentence is a complaint?", right: (q) => motLuaChon(q, (o) => PHAN_NAN.test(o)) },
  { ng: 1, has: "Mai's mother goes to the farmers' market every Sunday.", right: (q) => {
    const c = GAN.exec(q.q)[1], want = c.replace(" goes ", " always goes ").replace(/ every (\w+)\.$/, " on $1s.");
    assert.ok(q.o.every(tsDung), "mọi lựa chọn đúng vị trí trạng từ, chỉ khác nghĩa"); return motLuaChon(q, (o) => o === want);
  } },
  { ng: 1, has: "", order: "The shop assistants", right: (q) => { assert.ok(tsDung(q.o.join(" ")), "trạng từ sau be"); return null; } },
  // Unit 9: quá khứ tiếp diễn; báo tin xấu, đáp lời
  { has: "Heavy rain flooded my cousin's school yesterday", right: (q) => motLuaChon(q, (o) => DAP_TIN_BUON.test(o)) },
  { ng: 1, has: "my brother and I ___ chess when the lights suddenly went out", right: (q) => { assert.ok(/^At seven o'clock yesterday evening, /.test(q.q), "một lúc trong quá khứ"); return qktd("my brother and I", "play"); } },
  { ng: 1, has: "When the storm started, my dad ___ (drive)", right: (q) => { assert.ok(/^When the storm started, /.test(q.q.replace(DAN_DIEN + " ", ""))); return qktd("my dad", "drive"); } },
  { ng: 1, has: "What were you ___ at nine o'clock last night?", right: (q) => motLuaChon(q, (o) => ing(o)) },
  { has: "You look worried, Minh. What's wrong?", right: (q) => { assert.ok(/I'm so sorry\. I hope /.test(q.q), "lời đáp tin xấu"); return motLuaChon(q, (o) => TIN_BUON.test(o)); } },
  { ng: 1, has: "the farmers were work in their rice fields", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("were work", "were working"); assert.ok(!qkDung(c) && qkDung(dung) && q.x.includes(dung)); return "were work"; } },
  { has: "a big storm hit my uncle's village", right: (q) => motLuaChon(q, (o) => DAP_TIN_BUON.test(o)) },
  { ng: 1, has: "When the earthquake ___, we were sitting", right: (q) => { assert.ok(/, we were sitting\b/.test(q.q), "việc đang diễn ra ở mệnh đề chính"); return motLuaChon(q, (o) => o === DT.happen[2]); } },
  { ng: 1, has: "the villagers ___ (help)", right: (q) => qktd("the villagers", "help") },
  { ng: 1, has: "Your parents were watching the weather news at six o'clock.", right: (q) => {
    const [, chu, be, v, rest] = /^(.+?) (was|were) (\w+ing) (.+)\.$/.exec(HOI.exec(q.q)[1]), want = `${be[0].toUpperCase() + be.slice(1)} ${mot(chu[0]) + chu.slice(1)} ${v} ${rest}?`;
    assert.equal(be, qktd(chu, "watch").split(" ")[0]); return motLuaChon(q, (o) => o === want);
  } },
  { has: "heavy rain destroyed his family's rice field", right: (q) => motLuaChon(q, (o) => DAP_TIN_BUON.test(o)) },
  { ng: 1, has: "", order: "Were", right: (q) => { const c = q.o.join(" "), m = /^(Was|Were) (\w+) (\w+ing) when .+ hit .+\?$/.exec(c); assert.ok(m && ing(m[3]) && mot(m[1]) === (CHU[m[2]] === "nh" ? "were" : "was"), "Were + chủ ngữ + V-ing … when + quá khứ đơn"); return null; } },
];
const daTinh = new Set(), nguPhap = new Set();
CHECKS.forEach((c) => {
  const q = c.order ? (() => { const m = kho.filter((x) => x.type === "order" && x.o[0] === c.order); assert.equal(m.length, 1, "câu sắp xếp mở đầu “" + c.order + "”"); return m[0]; })()
    : c.tf4 ? (() => { const m = kho.filter((x) => x.type === "tf4" && x.q === c.has && x.o[0].startsWith(c.tf4)); assert.equal(m.length, 1, "câu đúng/sai mở đầu “" + c.tf4 + "”"); return m[0]; })() : cauCua(c.has);
  const want = c.right(q), at = ten.get(q) + " (" + (c.has || c.order) + ")";
  assert.ok(!daTinh.has(q), "hai mục CHECKS cùng một câu: " + at);
  daTinh.add(q); n++;
  if (c.ng) nguPhap.add(q);
  if (want === null) return;
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
});
kho.filter((q) => q.type === "fill").forEach((q) => assert.equal(q.ans.length, 1, "câu điền một cách viết: " + ten.get(q)));
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 7: ["habitat", "campfire", "ecosystem", "littering", "carbon dioxide", "marine", "absorb", "toxic", "carbon footprint", "extinction", "renewable", "single-use"],
  8: ["bargain", "price tag", "shopaholic", "browsing", "on sale", "home-grown", "discount shop", "convenience store", "credit card", "open-air market", "vouchers", "offline",
    "internet access", "fixed prices", "speciality shop", "shuttle bus"],
  9: ["tornado", "emergency kit", "landslide", "victims", "tsunami", "property", "volcanic eruption", "rescue workers", "predict", "warning", "strengthen", "local authorities"] };
// bảng tr. 84 (A Closer Look 1) chữ OCR mất; tr. 86 tiêu đề cột “Discount shop” tách dòng nên chỉ tìm được “discount”
const GOC = { "discount shop": "discount" };
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của một Unit: mỗi đề cố định một câu ngữ pháp, một câu khác; câu riêng hai câu mỗi loại;
// đáp án một từ của các câu ngữ pháp cùng ô khác nhau (Rút ra N9-gk1-ta)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  [2, 3].forEach((l) => {
    [[S.de1, 1], [S.de2, 1], [S.pool, 2]].forEach(([id, k]) => {
      const o = kho.filter((q) => q.topic === t && q.lv === l && q.src === id);
      assert.equal(o.filter((q) => nguPhap.has(q)).length, k, `ô (${t}, mức ${l}) của ${id}: ${k} câu ngữ pháp`);
      assert.equal(o.filter((q) => !nguPhap.has(q)).length, k, `ô (${t}, mức ${l}) của ${id}: ${k} câu từ vựng hay Everyday English`);
    });
    const motTu = kho.filter((q) => q.topic === t && q.lv === l && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => (q.type === "mc" ? q.o[0] : q.ans[0])).filter((a) => !/ /.test(a)).map(mot);
    assert.equal(new Set(motTu).size, motTu.length, `ô (${t}, mức ${l}): đáp án một từ của câu ngữ pháp trùng nhau: ${motTu.join(", ")}`);
  });
});
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(CK1.map(({ q }) => ({ at: tenCK1.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
  deBai.filter((d) => !/^ck1-/.test(d.at)).forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  assert.equal(new Set(d.questions.filter((q) => q.topic === "Reading").map((q) => q.p)).size, 1, "Reading: rút trọn một đoạn");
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
   khác nhau (đáp án Reading chỉ dò ở câu cùng đoạn). Chữ cần dò của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing
   (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP: giới từ, trợ động từ, từ nối…) thì cụm gồm đáp án và chữ ngay sau chỗ trống
   (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các chuỗi 3 từ liền nhau không có ở lựa
   chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác và phiên âm của nó ở lời giải câu khác. Chữ của câu kia: đề
   bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu này); lựa chọn sai của câu trắc nghiệm
   không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống (Rút ra N12). Đề “Ôn chủ đề”
   Pronunciation, Reading rút chung câu của kho cuối kì I (các đoạn đọc khác nhau cùng hiện): dò thêm mọi cặp câu cùng chủ đề có ít nhất
   một câu của kho này (DA_XEM_CHU_DE). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "although though however until till always usually often sometimes rarely").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noi = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their"]);
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_CK1.get(q));
const chuCua = (q, coDoan) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.ans || [], coDoan && q.p ? [psgCua(q).text] : []);
// cungHien(a, b): hai câu có thể hiện cùng lúc; khacDoan: đáp án Reading dò cả câu, đoạn đọc của đoạn khác (đề “Ôn chủ đề” Reading)
const doLo = (qs, tenCau, cungHien = () => true, khacDoan = false) => {
  const ra = [];
  qs.forEach((q) => {
    if (q.type !== "mc" && q.type !== "fill") return;
    const A = q.type === "mc" ? q.o[0] : q.ans[0], raw = tu(A), w = raw.map(goc1), sai = q.type === "mc" ? q.o.slice(1).map(noi) : [];
    let can;
    if (raw.length === 1 && NGU_PHAP.has(raw[0]) && /___/.test(q.q)) {
      const sau = tu(q.q.split("___")[1]), them = sau.slice(0, XAC_DINH.has(sau[0]) || ["you", "your"].includes(sau[0]) ? 2 : 1);
      can = [w.concat(them.map(goc1)).join(" ")];
    } else can = w.length >= 4 ? [...new Set(w.slice(0, -2).map((_, i) => w.slice(i, i + 3).join(" ")))].filter((c) => !sai.some((s) => s.includes(" " + c + " "))) : [w.join(" ")];
    // (trừ câu hội thoại có chỗ trống là cả lời đáp: lời đáp nhắc lại chữ của câu hỏi, như các lựa chọn sai)
    if (/___/.test(q.q) && !/– ___/.test(q.q) && q.topic !== "Reading" && q.topic !== "Pronunciation" && tenCau(q) && ten.has(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ")).map(goc1));
      raw.filter((x) => !NGU_PHAP.has(x)).map(goc1).filter((x) => de.has(x)).forEach((x) => ra.push(`${tenCau(q)} (chính đề bài): ${x}`));
    }
    qs.forEach((p2) => {
      if (p2 === q || !cungHien(q, p2)) return;
      if (!khacDoan && ((q.p && p2.p && q.p !== p2.p) || (q.topic === "Reading" && p2.p !== q.p))) return;
      if (q.topic === "Pronunciation") {
        if (p2.topic === "Pronunciation") can.filter((c) => noi(chuCua(p2, false).join(" | ")).includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
        const am = IPA[A] || IPA_CK1[A];
        assert.ok(am, "chưa có phiên âm của đáp án “" + A + "”: " + tenCau(q));
        if (p2.x.replace(/[ˈˌ]/g, "").includes("/" + am.replace(/[ˈˌ]/g, "") + "/")) ra.push(`${tenCau(p2)} → ${tenCau(q)}: /${am}/`);
        return;
      }
      const T = chuCua(p2, p2.p !== q.p || psgCua(p2) !== psgCua(q)).map(noi).join("|");
      can.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng hiện (xem tay):\n" + lo.join("\n"));
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia; Phiên N8-gk2-ta): while, until, before,
// never là lựa chọn sai của câu cùng điểm ngữ pháp, ý sai của câu đúng/sai 4 ý, lựa chọn sai của câu đồng nghĩa, hay chữ của câu khác
// không đi với chữ ngay sau chỗ trống (before the storm, before we will leave); bộ dò của script này so đáp án một từ ngữ pháp cùng chữ ngay
// sau chỗ trống (while you are, until they, before you, never goes) nên không báo các dòng này.
const DA_XEM = ["ta8-gk2-ngau-nhien#16 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-ngau-nhien#18 → ta8-gk2-ngau-nhien#12: before",
  "ta8-gk2-ngau-nhien#39 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-ngau-nhien#41 → ta8-gk2-ngau-nhien#12: before",
  "ta8-gk2-ngau-nhien#42 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-ngau-nhien#45 → ta8-gk2-ngau-nhien#12: before",
  "ta8-gk2-ngau-nhien#47 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-ngau-nhien#48 → ta8-gk2-ngau-nhien#12: before",
  "ta8-gk2-ngau-nhien#49 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-ngau-nhien#50 → ta8-gk2-ngau-nhien#12: before",
  "ta8-gk2-de2#9 → ta8-gk2-ngau-nhien#12: before", "ta8-gk2-de2#7 → ta8-gk2-de1#7: while", "ta8-gk2-ngau-nhien#18 → ta8-gk2-de1#7: while",
  "ta8-gk2-de1#7 → ta8-gk2-de2#7: until", "ta8-gk2-ngau-nhien#12 → ta8-gk2-de2#7: until", "ta8-gk2-ngau-nhien#16 → ta8-gk2-de2#7: until",
  "ta8-gk2-ngau-nhien#18 → ta8-gk2-de2#7: until", "ta8-gk2-ngau-nhien#30 → ta8-gk2-de2#14: never"];
assert.deepEqual(lo.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề” Pronunciation, Reading: câu cùng chủ đề của kho cuối kì I; không trùng đáp án; dò lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenCK1.get(q);
const ck1CD = CK1.map((x) => x.q).filter((q) => q.topic === "Pronunciation" || q.topic === "Reading");
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; CK1.forEach(({ q: o }) => assert.ok(goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenCK1.get(o)} của kho cuối kì I`)); });
}
const loCD = ["Pronunciation", "Reading"].flatMap((t) => doLo(kho.concat(ck1CD).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), t === "Reading")).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("Cars and factories send a lot of ___"), c = cauCua("Please turn off the tap ___"), e = cauCua("Dolphins, sea turtles and corals");
  const gia = Object.assign({}, e, { x: e.x + " Cars send carbon dioxide into the air." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: carbon dioxid$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const gia2 = Object.assign({}, e, { x: e.x + " Don't talk while you are eating." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: whil you are$/.test(s)), "bộ dò phải bắt được đáp án một từ ngữ pháp cùng chữ sau nó");
  const f = kho.find((q) => q.o && q.o[0] === "blind"), g = kho.find((q) => q.o && q.o[0] === "spell");
  const gia3 = Object.assign({}, g, { x: g.x + " Blind /blaɪnd/ has /bl/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("What did the writer's mum do before the storm?"), ck = ck1CD.find((q) => q.topic === "Reading");
  const gia4 = Object.assign({}, ck, { x: ck.x + " He washed the bowls with clean water." });
  PSG_CK1.set(gia4, PSG_CK1.get(ck));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: with clean water$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 7, 9 (7-ta.js, 9-ta.js) và kho Tiếng Anh 8 cuối kì I ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I: không
   có chuỗi 6 từ của đề bài trùng đề bài câu nào (lời giao việc của nhóm lớp 8 giữa kì II). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the sentence closest in meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "What is the best title for the text?", "Which word has the sound", "Choose the word with a different stress pattern.", "Choose the correct Yes / No question for this sentence:",
  "Which sentence is correct?", "Which sentence is a complaint?", "What can we learn from the text?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta79 = BANKS.filter((b) => b.file === "7-ta.js" || b.file === "9-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta79.concat(CK1.map(({ q, b }) => ({ id: tenCK1.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 7-ta.js, 9-ta.js, kho cuối kì I:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 7, 9 hay kho Tiếng Anh 8 cuối kì I");
  const c6 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z0-9'|]+/g, " ").split(/\s+/).filter(Boolean), r = []; for (let i = 0; i + 6 <= w.length; i++) { const c = w.slice(i, i + 6); if (!c.includes("|")) r.push(c.join(" ")); } return r; };
  const ck1Chuoi = new Set(CK1.flatMap(({ q }) => c6(q.q)));
  const trung6 = kho.flatMap((q) => c6(q.q).filter((c) => ck1Chuoi.has(c)).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual(trung6, [], "đề bài có chuỗi 6 từ trùng đề bài câu của kho cuối kì I");
}

/* ---------- sách: tên Unit, từ của Unit, từ đã học, không chép sách (chữ OCR, bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/ta7-gk2.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  const f8 = SACH.find((f) => /lop-8[\\/]tieng-anh-8[\\/]/.test(f));
  assert.ok(f8, "OnUp-Book có Tiếng Anh 8");
  const raw = fs.readFileSync(f8, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 7 tr. 72, Unit 8 tr. 82, Unit 9 tr. 92, Review 3 tr. 102, Unit 10 tr. 104), Glossary tr. 136–139
  // (chữ OCR của trang này lẫn cột, nên tính cả trang)
  const BAT_DAU = { 7: 72, 8: 82, 9: 92, 10: 102 }, HET_REVIEW3 = 104, GLOSSARY = [136, 137, 138, 139].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f8), "README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    let s = ""; for (let k = BAT_DAU[u]; k < BAT_DAU[+u + 1]; k++) s += trang[k] || "";
    assert.ok(s.replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 102 | page-104 | Review 3 |"), "mục lục ghi Review 3, trang in 102");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6, 7 (hai tập mỗi lớp 4–6) và các trang lớp 8 đến hết Unit N, cộng
  // Glossary; câu Pronunciation, Reading đến hết Review 3. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = [];
  const META = "clause clauses noun nouns verb verbs adjective adjectives adverb adverbs syllable syllables stressed pronounced letters letter base form plural subject continuous".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[4567][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW3) }; [7, 8, 9].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1])));
  const BQT = { flew: "fly", drove: "drive", went: "go", took: "take", grew: "grow", did: "do", spent: "spend", swam: "swim", made: "make", came: "come", taught: "teach", showed: "show", sang: "sing",
    gave: "give", learnt: "learn", told: "tell", sold: "sell", bought: "buy", wore: "wear", sat: "sit", ate: "eat", left: "leave", felt: "feel", built: "build", won: "win", wrote: "write",
    broke: "break", stood: "stand", met: "meet", kept: "keep", held: "hold", found: "find", put: "put", forgot: "forget", fell: "fall", got: "get", saw: "see", thought: "think", heard: "hear",
    began: "begin", chose: "choose", meant: "mean", ran: "run", hit: "hit", lost: "lose", slept: "sleep", brought: "bring", caught: "catch", paid: "pay", hung: "hang", cut: "cut" };
  const bien = (w) => { const r = [w];
    if (/n't$/.test(w)) r.push(w === "can't" ? "can" : w === "won't" ? "will" : w.replace(/n't$/, ""), "not");
    if (/'(s|m|re|d|ll|ve)$/.test(w)) r.push(w.replace(/'(s|m|re|d|ll|ve)$/, ""));
    [["ies", "y"], ["ied", "y"], ["ier", "y"], ["es", ""], ["s", ""], ["ed", ""], ["d", ""], ["ing", ""], ["ing", "e"], ["ly", ""], ["er", ""]].forEach(([d, t]) => { if (w.endsWith(d) && w.length - d.length >= 2) { const g = w.slice(0, -d.length) + t; r.push(g); if (/(.)\1$/.test(g)) r.push(g.slice(0, -1)); } });
    r.slice().forEach((g) => { ["s", "es", "d", "ed", "ing"].forEach((d) => r.push(g + d)); if (/e$/.test(g)) r.push(g.slice(0, -1) + "ing"); if (/[^aeiou]y$/.test(g)) r.push(g.slice(0, -1) + "ies"); });
    if (BQT[w]) r.push(BQT[w]);
    return r; };
  const chuaHoc = [];
  kho.forEach((q) => {
    const u = unitOf(q), hoc = HOC[u];
    [...tuSach(boChung([q.q, q.x].concat(q.o || [], q.ans || [], q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].text] : []).join(" | ")).replace(/\/[^/\s]+\//g, " "))]
      .filter((w) => w.length > 1 && !/^\d/.test(w) && !/^\/|[ɪəɜʃʒɒɔʊæʌθðŋːˈɡ]/.test(w) && !bien(w).some((b) => hoc.has(b))).forEach((w) => chuaHoc.push(`${ten.get(q)} (Unit ${u || q.topic}): ${w}`));
  });
  assert.deepEqual(chuaHoc, [], "từ chưa học đến Unit của câu");
  // không chép sách: chuỗi 8 từ liền nhau của mọi trường chữ không có trong chữ OCR của mọi cuốn
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta8-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA8 GK2 OK");
