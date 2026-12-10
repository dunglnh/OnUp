// Kiểm tra ngân hàng Tiếng Anh 7 cuối năm của Phiên N7-ck2-ta (data/banks/7-ta.js, ta7-ck2-*), theo mẫu tests/ta7-gk2.js, tests/ta7-ck1.js
// và các ý chung của nhóm “Trước 31/12/2026: lớp 7, cuối năm” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như hai đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng). Ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 7–12 (tên theo Contents), Reading; trọng tâm Unit 10–12.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị; câu “có âm” hỏi âm của Unit 7, 8 trong Book map (/aɪ/, /eɪ/,
//   /ɪə/, /eə/); câu trọng âm từ hai âm tiết (Unit 9: bảng loại từ, âm tiết nhấn TRONG_AM theo quy tắc của sách, khớp dấu nhấn của IPA) và
//   ba âm tiết (Unit 10: mọi lựa chọn ba âm tiết, âm tiết nhấn tính từ dấu nhấn của IPA; vị trí nhấn đã so với từ điển CMU). Trọng âm câu
//   (Unit 11) và ngữ điệu câu hỏi (Unit 12) không hỏi được bằng chữ (Rút ra N20). Mỗi câu một bộ từ riêng, không dùng lại từ của câu
//   Pronunciation nào trong data/banks/7-ta.js (đề “Ôn chủ đề” rút chung với kho cuối kì I, giữa kì II), từ của bài luyện âm và Review 3, 4;
// - Unit 10: thì hiện tại tiếp diễn theo tín hiệu (now, at the moment, Look!, this week, these days…) và hiện tại đơn theo tín hiệu thói quen
//   (usually, every morning…), chủ ngữ theo bảng (CHU10), dạng động từ theo bảng (DT10); câu tìm lỗi, câu đúng/sai, câu sắp xếp;
// - Unit 11: tương lai đơn will / won't + động từ nguyên mẫu theo tín hiệu tương lai; đại từ sở hữu theo người sở hữu (SO_HUU);
// - Unit 12: mạo từ a / an theo âm đầu (AM_DAU), the trước so sánh nhất, the USA, the UK, the capital of …; danh từ số ít đếm được cần mạo từ;
// - Unit 7–9 (ôn): It + khoảng cách, should + động từ nguyên mẫu, although / though, however, câu hỏi Yes / No như tests/ta7-gk2.js;
// - Everyday English theo bảng: hỏi nghĩa (What does … mean?), dự đoán (DU_DOAN), tỏ ý ngạc nhiên (NGAC_NHIEN), nhận lời, từ chối (Unit 8),
//   biển báo (BIEN), lễ hội (LE_HOI);
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa chọn là các phần
//   của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết của các Unit chỉ có câu từ vựng; mỗi ô rút 2 câu ở mức Hiểu,
// Vận dụng: mỗi đề cố định có ở ô đó đúng một câu ngữ pháp và một câu khác, câu riêng hai câu mỗi loại; đáp án một từ của câu ngữ pháp cùng
// ô khác nhau (Rút ra N9-gk1-ta, N7-gk2-ta).
// Rồi kiểm tra ma trận (hai đề cố định đúng ma trận, câu riêng gấp đôi ma trận, theo thứ tự chủ đề), Reading (mỗi đề cố định một đoạn, câu
// riêng hai đoạn; đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, độ dài đáp án như tests/ta7-gk2.js, không là lựa chọn duy nhất có chữ
// của nhãn chủ đề, đề bài không trùng, không gần trùng câu của data/banks/6-ta.js và kho Tiếng Anh 7 cuối kì I, giữa kì II; với hai kho đó:
// không chuỗi 6 từ nào của đề bài trùng, không trùng đáp án câu cùng chủ đề; note không nói đề chung của Sở, ba mã gắn vào ck2-l7, rút thử
// 400 lần và với lịch sử đã làm hết từng đề, dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên, đề “Ôn chủ đề”) và giữa câu cùng chủ đề của kho
// này với kho cuối kì I, giữa kì II (Pronunciation, Reading, Unit 7–9). DO_LO=1 in dòng dò lộ để xem tay; DA_XEM, DA_XEM_CHU_DE ghi cả dòng
// dò lộ của tests/soat-nhap.js đã xem tay.
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn; từ của đáp án câu từ vựng có trong trang của đúng Unit
// (cộng Glossary); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 và các trang lớp 7 đến hết Unit N, cộng Glossary
// Units 1–12; câu Pronunciation, Reading đến hết Review 4; tên riêng ở TEN, chữ gọi tên phần của câu ở META); mọi trường chữ (cả đoạn đọc;
// trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1
// in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/ta7-ck2.js → in TA7 CK2 OK.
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
const S = { de1: "ta7-ck2-de1", de2: "ta7-ck2-de2", pool: "ta7-ck2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "7-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 7–12/.test(b.note) && /Units 10–12/.test(b.note), b.id + ": note ghi phạm vi Units 7–12, trọng tâm Units 10–12");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 7 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta7-ck2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l7");
  assert.ok(ck2 && ck2.grades.includes(7), "có kì thi ck2-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l7 gắn " + id));
  assert.ok(/Tiếng Anh: Units 7–12, trọng tâm Units 10–12\./.test(ck2.scope), "phạm vi Tiếng Anh của ck2-l7: Units 7–12, trọng tâm Units 10–12");
}
// kho cuối kì I, giữa kì II cùng file: đề “Ôn chủ đề” Pronunciation, Reading, Unit 7–9 rút chung câu của các kho
const TRUOC = BANKS.filter((b) => /^ta7-(ck1|gk2)-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 150, "có kho Tiếng Anh 7 cuối kì I và giữa kì II");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id.replace("ta7-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 7: "Traffic", 8: "Films", 9: "Festivals around the World", 10: "Energy Sources", 11: "Travelling in the Future", 12: "English-speaking Countries" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Reading"]), "chủ đề: Pronunciation, Unit 7–12 theo Contents, Reading");
const unitOf = (q) => { const m = /^Unit (\d+) · /.exec(q.topic); return m ? +m[1] : 0; };
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// trọng tâm Unit 10–12: nhiều câu hơn hẳn phần ôn Unit 7–9
{
  const soCau = (us) => sum(us.map((u) => sum(M[`Unit ${u} · ${UNITS[u]}`])));
  assert.ok(soCau([10, 11, 12]) >= 2 * soCau([7, 8, 9]), "trọng tâm Unit 10–12 nhiều câu hơn hẳn phần ôn Unit 7–9");
}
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
  assert.ok(w >= 100 && w <= 180, `đoạn ${id}: ${w} từ (bài đọc của đề lớp 7: khoảng 100–180 từ)`);
  assert.ok(![...PSG_TRUOC.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho cuối kì I, giữa kì II`);
});

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.filter((q) => q.type === t).length >= 3, "có ít nhất 3 câu dạng " + t));
[S.de1, S.de2].forEach((id) => assert.ok(kho.some((q) => q.src === id && q.type === "fill"), id + ": mỗi đề cố định có câu trả lời ngắn (điền)"));
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the correct sentence with the same meaning: “([^”]+)”$/, DUNG = "Is each sentence grammatically correct?";
const HOI = /^Choose the correct Yes \/ No question for this sentence: “([^”]+)”$/;
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q) || HOI.test(q.q)).length >= 2, "có câu chọn câu đúng cùng nghĩa (viết lại câu)");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta7-gk2.js, tests/soat-nhap.js)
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
// câu điền: lời dặn theo bảng; câu có động từ trong ngoặc thì ngoặc ngay sau chỗ trống
// đại từ sở hữu theo người sở hữu (Unit 11)
const SO_HUU = { i: "mine", you: "yours", he: "his", she: "hers", we: "ours", they: "theirs" };
const DAN_DIEN = ["Write the correct form of the verb in brackets.", "Write the possessive pronoun for the words in brackets."];
kho.filter((q) => q.type === "fill").forEach((q) => {
  const d = DAN_DIEN.find((x) => q.q.startsWith(x + " "));
  assert.ok(d, "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "chữ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
  if (d === DAN_DIEN[1]) assert.ok(q.ans.every((a) => Object.values(SO_HUU).includes(a)), "đáp án là một đại từ sở hữu: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo phiên âm, bảng trọng âm ---------- */
// Âm trong Book map (tr. 7): Unit 7 /aɪ/, /eɪ/; Unit 8 /ɪə/, /eə/; Unit 9 trọng âm của từ hai âm tiết (danh từ, tính từ thường nhấn âm
// tiết đầu, động từ thường nhấn âm tiết sau); Unit 10 trọng âm của từ ba âm tiết (sách không nêu quy tắc: tính từ phiên âm).
const AM = ["aɪ", "eɪ", "ɪə", "eə"];
// phiên âm Anh – Anh (Cambridge, Oxford); câu trọng âm ghi dấu nhấn ˈ
const IPA = { white: "waɪt", milk: "mɪlk", rain: "reɪn", meat: "miːt", holiday: "ˈhɒlədeɪ", tomorrow: "təˈmɒrəʊ", computer: "kəmˈpjuːtə", September: "sepˈtembə",
  become: "bɪˈkʌm", picture: "ˈpɪktʃə", useful: "ˈjuːsfəl", window: "ˈwɪndəʊ", banana: "bəˈnɑːnə", family: "ˈfæməli", cinema: "ˈsɪnəmə", yesterday: "ˈjestədeɪ",
  airport: "ˈeəpɔːt", hungry: "ˈhʌŋɡri", after: "ˈɑːftə", letter: "ˈletə", Saturday: "ˈsætədeɪ", potato: "pəˈteɪtəʊ", important: "ɪmˈpɔːtənt", November: "nəʊˈvembə",
  village: "ˈvɪlɪdʒ", allow: "əˈlaʊ", describe: "dɪˈskraɪb", protect: "prəˈtekt", remember: "rɪˈmembə", interview: "ˈɪntəvjuː", excellent: "ˈeksələnt", camera: "ˈkæmərə" };
// phiên âm đáp án câu Pronunciation của kho cuối kì I, giữa kì II (chép từ IPA của tests/ta7-ck1.js, tests/ta7-gk2.js), để dò lộ ở đề “Ôn chủ đề”
const IPA_TRUOC = { third: "θɜːd", forty: "fɔːti", baked: "beɪkt", jeans: "dʒiːnz", television: "telɪvɪʒn", sure: "ʃɔː", enough: "ɪnʌf", person: "pɜːsn",
  lake: "leɪk", invite: "ɪnˈvaɪt", wearing: "ˈweərɪŋ", here: "hɪə", market: "ˈmɑːkɪt", great: "ɡreɪt", kind: "kaɪnd", pair: "peə", begin: "bɪˈɡɪn",
  yellow: "ˈjeləʊ", July: "dʒuˈlaɪ", stairs: "steəz" };
// câu trọng âm từ hai âm tiết: loại từ (n, adj, v) và âm tiết nhấn; quy tắc của sách: n, adj → 1, v → 2 (đã so vị trí nhấn với từ điển CMU)
const TRONG_AM = { become: ["v", 2], picture: ["n", 1], useful: ["adj", 1], window: ["n", 1], village: ["n", 1], allow: ["v", 2], describe: ["v", 2], protect: ["v", 2] };
// từ của bài luyện âm A Closer Look 1 (tr. 74, 84, 94, 106), câu Pronunciation của Review 3, 4 (tr. 102, 134): không dùng lại
const SACH_AM = ("cycle sail fly train fine plane sign station motorbike pavement idea nightmare pier their really share fear hair ear chair costume fireworks turkey happy " +
  "enjoy decide discuss prepare careful patient parade tonight time favourite feature clear appear helmet transport believe boring arrive energy dangerous easily " +
  "government nuclear travelling distances recycle syllables polluting environment driverless popular niagara canada natural attraction recycling plants animals " +
  "guidance visitors scotland").split(" ");
const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const NGUYEN = new Set(["ɪ", "e", "æ", "ʌ", "ɒ", "ʊ", "ə", "i", "u", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"]);
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
// âm tiết nhấn tính từ dấu ˈ: số nguyên âm đứng trước dấu nhấn + 1
const amTietNhan = (ipa) => { const i = ipa.indexOf("ˈ"); return i < 0 ? 0 : tachAm(ipa.slice(0, i)).filter((x) => NGUYEN.has(x)).length + 1; };
const soAmTiet = (ipa) => tachAm(ipa).filter((x) => NGUYEN.has(x)).length;
let n = 0;
const tuPhatAm = new Map();
kho.concat(TRUOC.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenTruoc.get(q), k = o.toLowerCase();
  assert.ok(!tuPhatAm.has(k), `từ “${o}” đã dùng ở ${tuPhatAm.get(k)}, ${at}: mỗi câu phát âm một bộ từ riêng (cả kho cuối kì I, giữa kì II)`); tuPhatAm.set(k, at);
}));
const SO = { first: 1, second: 2 };
let amTiet3 = 0;
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 3, 4 của sách: ` + ten.get(q)); });
  const am = q.o.map((o) => tachAm(IPA[o]));
  let dung, hoi;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) { hoi = /\/([^/]+)\//.exec(q.q)[1]; dung = q.o.filter((o, i) => am[i].includes(hoi)); assert.ok(AM.includes(hoi), `âm /${hoi}/ không có trong Book map Unit 7–8: ` + ten.get(q)); }
  else if (/^Which word is stressed on the (first|second) syllable\?$/.test(q.q)) {
    const k = SO[/(first|second)/.exec(q.q)[1]], so = soAmTiet(IPA[q.o[0]]);
    q.o.forEach((o) => assert.equal(soAmTiet(IPA[o]), so, `các lựa chọn cùng số âm tiết (“${o}”): ` + ten.get(q)));
    if (so === 2) {
      q.o.forEach((o) => {
        assert.ok(TRONG_AM[o], `chưa có loại từ, âm tiết nhấn của “${o}”: ` + ten.get(q));
        assert.equal(amTietNhan(IPA[o]), TRONG_AM[o][1], `dấu nhấn trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
        assert.equal(TRONG_AM[o][1], TRONG_AM[o][0] === "v" ? 2 : 1, `“${o}” theo quy tắc của sách (danh từ, tính từ nhấn âm tiết đầu, động từ nhấn âm tiết sau): ` + ten.get(q));
      });
      const loai = { n: "noun", adj: "adjective", v: "verb" }[TRONG_AM[q.o[0]][0]];
      assert.ok(new RegExp("\\b" + loai).test(q.x), "lời giải nói loại từ của đáp án: " + ten.get(q));
      assert.equal(q.lv, 1, "câu trọng âm từ hai âm tiết (quy tắc của Unit 9) là câu Biết: " + ten.get(q));
    } else {
      assert.equal(so, 3, "câu trọng âm hỏi từ hai hay ba âm tiết: " + ten.get(q));
      assert.equal(q.lv, 2, "câu trọng âm từ ba âm tiết (Unit 10) là câu Hiểu: " + ten.get(q));
      q.o.forEach((o) => assert.ok(amTietNhan(IPA[o]) >= 1 && amTietNhan(IPA[o]) <= 2, `“${o}” nhấn âm tiết thứ nhất hay thứ hai: ` + ten.get(q)));
      amTiet3++;
    }
    dung = q.o.filter((o) => amTietNhan(IPA[o]) === k);
    assert.ok(q.x.includes("/" + IPA[q.o[0]] + "/"), "lời giải ghi phiên âm có dấu nhấn của đáp án: " + ten.get(q));
    hoi = "nhấn " + k;
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.ok(q.x.replace(/[ˈˌ]/g, "").includes("/" + IPA[q.o[0]].replace(/[ˈˌ]/g, "") + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
  // lời giải chỉ nói đến từ của chính câu này
  Object.keys(IPA).concat(Object.keys(IPA_TRUOC)).filter((w) => new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.ok(q.o.includes(w), `lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  n++;
});
assert.ok(amTiet3 >= 4, "mỗi đề, mỗi nửa câu riêng có câu trọng âm từ ba âm tiết của Unit 10 (trọng tâm)");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase();
const dien = (q, o) => q.q.replace("___", o);
const cauCon = (s) => s.split(/(?<=[.!?]) (?=[A-Z])/);
// Unit 7 (như tests/ta7-gk2.js): câu chỉ khoảng cách It is (about) + số + metres / kilometres + from A to B (không there is, không between … to,
// không from … and); should, shouldn't + động từ nguyên mẫu
const KHOANG = /^It(?: is|'s) (?:about |nearly |only )?[\d,]+ (?:metres|kilometres) from ([A-Za-z' ]+) to ([A-Za-z' ]+)\.$/;
const khoangDung = (s) => { const m = KHOANG.exec(s); return !!m && ![m[1], m[2]].some((x) => /\b(and|far|between)\b/.test(x)); };
const NGUYEN_MAU = ["wear", "wait", "cross", "ride", "play", "turn", "go", "look", "use", "stop", "walk"];
const nenDung = (s) => { const m = /\bshould(?:n't)? (to )?(\w+)/.exec(s); return !!m && !m[1] && NGUYEN_MAU.includes(m[2]); };
const dungU7 = (s) => (/\bshould/.test(s) ? nenDung(s) : khoangDung(s));
// Unit 8 (như tests/ta7-gk2.js): although / though + mệnh đề, mệnh đề; However, đứng đầu câu sau; không dùng although / though cùng but, however
const noiDung = (s) => cauCon(s).every((c) => {
  const nhuong = /\b(although|though)\b/i.test(c);
  if (nhuong && /\b(but|however)\b/i.test(c)) return false;
  if (/\bhowever\b/i.test(c) && !/^However, /.test(c)) return false;
  if (/^(Although|Though) /.test(c)) return /^(Although|Though) [^,]+, (I |[a-z])/.test(c);
  return true;
});
// Unit 9 (như tests/ta7-gk2.js): câu hỏi Yes / No. Chủ ngữ: số ít ngôi thứ ba (s3), số nhiều hay you (nh); dạng động từ: nguyên mẫu, -s, -ing
const CHU = { "your cousins": "nh", "your town": "s3", "your family": "s3", they: "nh", you: "nh", he: "s3", she: "s3" };
const DT = { hold: ["holds", "holding"], go: ["goes", "going"], watch: ["watches", "watching"] };
const dangDT = (w) => (DT[w] ? "base" : Object.entries(DT).some(([, f]) => f[0] === w) ? "s3" : Object.entries(DT).some(([, f]) => f[1] === w) ? "ing" : null);
const TRO = { do: ["base", "nh"], does: ["base", "s3"], did: ["base", null], is: ["ing", "s3"], are: ["ing", "nh"], can: ["base", null], will: ["base", null] };
const cauHoiDung = (s) => {
  const w = mot(s).replace(/\?$/, "").split(" "), tro = TRO[w[0]];
  if (!tro) return false;
  const c = Object.keys(CHU).sort((a, b) => b.length - a.length).find((k) => w.slice(1).join(" ").startsWith(k + " "));
  if (!c) return false;
  const dong = w[1 + c.split(" ").length];
  return dangDT(dong) === tro[0] && (!tro[1] || tro[1] === CHU[c]);
};
// trợ động từ cần cho câu hỏi: tương lai (next …) → will; quá khứ (last …, yesterday) → did; now + V-ing → be; còn lại do / does theo chủ ngữ
const troCan = (chu, dong, cau) => (/\bnext (week|weekend|month|year)\b/.test(cau) ? "will" : /\b(last|yesterday|ago)\b/.test(cau) ? "did"
  : dangDT(dong) === "ing" ? (CHU[chu] === "s3" ? "is" : "are") : CHU[chu] === "s3" ? "does" : "do");
const troDung = (q, dong) => { const d = q.o.filter((o) => { const w = mot(o).split(" "); return w[0] === troCan(w.slice(1).join(" "), dong, q.q) && cauHoiDung(o + " " + dong + " x?"); }); assert.equal(d.length, 1, "đúng một trợ động từ hợp chủ ngữ, thì: " + ten.get(q)); return d[0]; };
// Unit 10: hiện tại tiếp diễn và hiện tại đơn. Chủ ngữ (CHU10): s3 (số ít ngôi thứ ba), nh (số nhiều, we, you, they); động từ (DT10): nguyên
// mẫu → [-s, -ing]. Tín hiệu theo từng mệnh đề (mệnh đề không có tín hiệu dùng tín hiệu của câu trước, như “Look! The sun is shining.”).
const CHU10 = { mum: "s3", he: "s3", she: "s3", lan: "s3", "my mum": "s3", "my brother": "s3", "my uncle": "s3", "the sun": "s3", people: "nh", we: "nh", "more and more people": "nh" };
const DT10 = { turn: ["turns", "turning"], wash: ["washes", "washing"], ride: ["rides", "riding"], drive: ["drives", "driving"], use: ["uses", "using"], shine: ["shines", "shining"],
  go: ["goes", "going"], save: ["saves", "saving"], watch: ["watches", "watching"], read: ["reads", "reading"] };
const TIEP_DIEN = /\b(now|right now|at the moment|this week|this month|these days|nowadays)\b|\bLook!|\bListen!|^– Where is /i;
const THUONG = /\b(usually|always|often|never|every (day|morning|evening|week)|twice a week)\b/i;
// thì cần của một mệnh đề: “td” (tiếp diễn) hay “don” (đơn); không có tín hiệu thì null
const thiCan = (s) => { const a = TIEP_DIEN.test(s), b = THUONG.test(s); assert.ok(!(a && b), "mệnh đề có cả hai loại tín hiệu: " + s); return a ? "td" : b ? "don" : null; };
// dạng đúng của động từ theo chủ ngữ, thì, khẳng định / phủ định
const dangHT = (chu, dong, thi, phu) => {
  const s3 = CHU10[chu] === "s3";
  if (thi === "td") return (s3 ? (phu ? "isn't " : "is ") : phu ? "aren't " : "are ") + DT10[dong][1];
  return phu ? (s3 ? "doesn't " : "don't ") + dong : s3 ? DT10[dong][0] : dong;
};
// động từ nguyên mẫu của một dạng (-s, -ing)
const goc10 = (w) => Object.keys(DT10).find((k) => k === w || DT10[k].includes(w));
// một mệnh đề có chủ ngữ ở CHU10 đúng thì: chủ ngữ + (am / is / are / isn't / aren't + V-ing | V | V-s | don't / doesn't + V)
const htMenhDe = (c, thi) => {
  const w = mot(c).replace(/[.!?,]/g, "").split(" "), chu = Object.keys(CHU10).sort((a, b) => b.length - a.length).find((k) => (w.join(" ") + " ").startsWith(k + " "));
  if (!chu) return null;
  const sau = w.slice(chu.split(" ").length);
  let i = 0; while (/^(usually|always|often|never|still)$/.test(sau[i])) i++;
  const hai = sau.slice(i, i + 2).join(" "), mot1 = sau[i], dong = goc10(/^(is|are|isn't|aren't|don't|doesn't)$/.test(mot1) ? sau[i + 1] : mot1);
  if (!dong || !thi) return null;
  const phu = /n't$/.test(mot1), dung = dangHT(chu, dong, thi, phu);
  return (dung.split(" ").length === 2 ? hai : mot1) === dung;
};
// cả câu đúng: mỗi mệnh đề có chủ ngữ ở bảng đều đúng thì; mệnh đề tách theo câu, “, but ”, “ because ”
const htDung = (s) => {
  let thi = null, ok = true, co = 0;
  cauCon(s).forEach((cau) => cau.split(/, but | because /).forEach((c) => {
    const t = thiCan(c) || thi; thi = t;
    const r = htMenhDe(c.replace(/^(Look|Listen)! /, "").replace(/^(this week|these days|nowadays|at the moment|right now),? /i, ""), t);
    if (r === null) return; co++; if (!r) ok = false;
  }));
  return co > 0 && ok;
};
// Unit 11: tương lai đơn will / won't + động từ nguyên mẫu (câu hỏi: Will + chủ ngữ + động từ nguyên mẫu); tín hiệu tương lai
const NM11 = ["fly", "have", "build", "do", "need", "use", "be", "travel", "stop", "carry"];
const TUONG_LAI = /\b(one day|in the future|in ten years|in 2050|next (week|weekend|year)|soon)\b/i;
const willDung = (s) => {
  if (/^Will /.test(s)) { const w = s.replace(/\?$/, "").split(" ").slice(1), v = w.find((x) => NM11.includes(x) || /s$/.test(x) && NM11.includes(x.slice(0, -1))); return !!v && NM11.includes(v); }
  const m = [...s.matchAll(/\b(will|won't)(?: not)? (\w+)/g)];
  return m.length > 0 && m.every((x) => NM11.includes(x[2]));
};
// đại từ sở hữu (SO_HUU ở trên) đứng cuối mệnh đề sau is, isn't, gave me; tính từ sở hữu (my, her…) không đứng ở chỗ đó
const soHuuDung = (s, chu) => { const m = /\b(?:is|isn't|me) (\w+('s)?)[.!?]?$/.exec(s.replace(/[.!?]$/, "")); return !!m && m[1] === SO_HUU[chu]; };
// Unit 12: mạo từ. Âm đầu của từ ngay sau a / an (AM_DAU: v nguyên âm, c phụ âm); so sánh nhất cần the; the USA, the UK, the capital of …
const AM_DAU = { interesting: "v", amazing: "v", island: "v", old: "v", artist: "v", english: "v", uniform: "c", house: "c", houses: "c", hotel: "c", usa: "c", biggest: "c", longest: "c", most: "c", map: "c" };
const SIEU = { big: "biggest", long: "longest" };
const maoTuDung = (s) => {
  const w = s.replace(/[.,!?]/g, "").split(" ");
  for (let i = 0; i < w.length; i++) {
    const t = mot(w[i]), sau = mot(w[i + 1] || "");
    if (t === "a" || t === "an") {
      if (/est$/.test(sau) || sau === "most") return false; // so sánh nhất cần the
      if (!AM_DAU[sau]) assert.fail("chưa có âm đầu của “" + sau + "”: " + s);
      if ((t === "an") !== (AM_DAU[sau] === "v")) return false;
      if (/s$/.test(mot(w[i + 2] || "")) && /^(map|house|hotel)s$/.test(mot(w[i + 2]))) return false;
      if (sau === "houses" || sau === "maps") return false;
    }
    if ((t === "usa" || t === "uk") && mot(w[i - 1] || "") !== "the") return false;
    if (t === "capital" && mot(w[i + 1] || "") === "of" && mot(w[i - 1] || "") !== "the") return false;
    if (t === "most" && SIEU[mot(w[i + 1] || "")]) return false; // most + tính từ một âm tiết (big, long)
  }
  return true;
};
// danh từ số ít đếm được (house, map) cần mạo từ đứng trước (có thể có tính từ ở giữa)
const coMaoTu = (s, dt) => new RegExp("\\b(a|an|the|my|your|his|her|our|their)( \\w+)? " + dt + "\\b", "i").test(s);
// Everyday English
const NGHIA = { "wind energy": /\bfrom the wind\b/, overheat: /^It means to make something too hot\.$/ };
const DU_DOAN = { co: ["They certainly will.", "I'm sure they will.", "Yes, certainly.", "Yes, they will."], khong: ["They probably won't.", "Probably not.", "I don't think so.", "No, they won't."] };
const duDoan = (q, co) => {
  const a = q.o.filter((o) => DU_DOAN[co ? "co" : "khong"].includes(o));
  assert.equal(a.length, 1, "đúng một lời dự đoán hợp ý câu sau: " + ten.get(q));
  return a[0];
};
const NGAC_NHIEN = ["Wow, I didn't know that!", "That's amazing!", "How amazing!"];
const NHAN_LOI = ["Sounds great!", "Good idea! Let's do it.", "That's a great idea."], TU_CHOI = ["I'm afraid I can't.", "I'm afraid not.", "Sorry, I'm busy then.", "I'd love to, but I can't."];
const motTrong = (q, ds) => { const d = q.o.filter((o) => ds.includes(o)); assert.equal(d.length, 1, "đúng một lựa chọn theo bảng: " + ten.get(q)); return d[0]; };
const BIEN = { "Hospital ahead": /^They will soon pass a hospital\.$/, "School ahead": /^Drive slowly and carefully\.$/ };
const LE_HOI = { "La Tomatina": /\bthrow tomatoes\b/ };
const theoBang = (q, re) => { const d = q.o.filter((o) => re.test(o)); assert.equal(d.length, 1, "đúng một lựa chọn theo bảng: " + ten.get(q)); return d[0]; };
// câu tìm lỗi: sửa phần sai (từ lời giải) thì câu thành đúng theo luật, câu gốc sai theo luật
const loiSua = (q, sai, sua, luat) => { const c = LOI.exec(q.q)[1], dung = c.replace(sai, sua); assert.ok(!luat(c) && luat(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải: " + ten.get(q)); return sai; };
const CHECKS = [
  // Unit 7: biển báo; It indicating distance, should + động từ nguyên mẫu
  { has: "‘Hospital ahead’", right: (q) => theoBang(q, BIEN["Hospital ahead"]) },
  { has: "‘School ahead’", right: (q) => theoBang(q, BIEN["School ahead"]) },
  { ng: 1, has: DUNG, tf4: "Cyclists should ride", right: (q) => q.o.map(dungU7) },
  { ng: 1, has: "", order: "It is", right: (q) => { assert.ok(khoangDung(q.o.join(" ")), "It is + khoảng cách + from … to …"); return null; } },
  // Unit 8: although / though, however; Everyday English (nhận lời, từ chối)
  { ng: 1, has: "Although my grandma is 80", right: (q) => {
    const [a, b] = /^Although (.+?), (.+)$/.exec(GAN.exec(q.q)[1]).slice(1), want = `${a[0].toUpperCase() + a.slice(1)}. However, ${b}`;
    assert.deepEqual(q.o.filter((o) => noiDung(o) && /However, /.test(o)), [want]); return want;
  } },
  { has: "Shall we watch the new cartoon", right: (q) => { assert.ok(/are coming for dinner\.$/.test(q.q), "có việc bận: từ chối"); assert.ok(!q.o.some((o) => o !== q.o[0] && TU_CHOI.includes(o))); return motTrong(q, TU_CHOI); } },
  { ng: 1, has: DUNG, tf4: "Although we were tired, however", right: (q) => q.o.map(noiDung) },
  { has: "How about watching a film at the cinema", right: (q) => { assert.ok(/I'm free then\.$/.test(q.q), "rảnh: nhận lời"); return motTrong(q, NHAN_LOI); } },
  // Unit 9: câu hỏi Yes / No; lễ hội
  { ng: 1, has: "watching the boat race on the river now?", right: (q) => troDung(q, "watching") },
  { ng: 1, has: "Which question is correct?", right: (q) => { const d = q.o.filter(cauHoiDung); assert.equal(d.length, 1); return d[0]; } },
  { has: "throw tomatoes", right: (q) => { const d = q.o.filter((o) => LE_HOI[o] && LE_HOI[o].test(q.q)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "go to the flower festival next weekend?", right: (q) => troDung(q, "go") },
  // Unit 10: hiện tại tiếp diễn, hiện tại đơn; Everyday English (hỏi nghĩa)
  { ng: 1, has: "Look! Mum ___ (turn)", right: (q) => dangHT("mum", "turn", thiCan(q.q), false) },
  { has: "It's energy that we get from the wind.", right: (q) => { const d = q.o.filter((o) => /^What does ‘(.+)’ mean\?$/.test(o)); assert.equal(d.length, 1); const t = /‘(.+)’/.exec(d[0])[1]; assert.ok(NGHIA[t] && NGHIA[t].test(q.q), "lời giải nghĩa hợp từ được hỏi"); return d[0]; } },
  { ng: 1, has: "He ___ the car in front of the house", right: (q) => dangHT("he", "wash", thiCan(q.q), false) },
  { ng: 1, has: "this week he rides his bike", right: (q) => loiSua(q, "he rides", "he is riding", htDung) },
  { ng: 1, has: "more and more people ___ electric bikes", right: (q) => dangHT("more and more people", "use", thiCan(q.q), false) },
  { ng: 1, has: DUNG, tf4: "Look! The sun is shining.", right: (q) => q.o.map(htDung) },
  { ng: 1, has: "", order: "My brother", right: (q) => { assert.ok(htDung(q.o.join(" ")), "is + V-ing với now"); return null; } },
  { has: "What does ‘overheat’ mean?", right: (q) => theoBang(q, NGHIA.overheat) },
  // Unit 11: tương lai đơn, đại từ sở hữu; Everyday English (dự đoán)
  { ng: 1, has: "I think cars ___ in the sky one day.", right: (q) => { assert.ok(TUONG_LAI.test(q.q), "tín hiệu tương lai"); const d = q.o.filter((o) => willDung(o)); assert.equal(d.length, 1); return d[0]; } },
  { has: "flying cars will be popular in Viet Nam soon?", right: (q) => { assert.ok(/too expensive/.test(q.q), "quá đắt: không"); return duDoan(q, false); } },
  { ng: 1, has: "No, it isn't ___. My helmet is black.", right: (q) => { assert.ok(/yours, Nam\?/.test(q.q), "người hỏi nói yours, người đáp nói về đồ của mình"); assert.ok(!q.o.slice(1).includes(SO_HUU.i)); return SO_HUU.i; } },
  { ng: 1, has: "(have) more traffic jams", right: (q) => { assert.ok(TUONG_LAI.test(q.q), "tín hiệu tương lai"); const m = /___ \((\w+)\)/.exec(q.q); assert.ok(willDung("We will " + m[1] + ".")); return "will " + m[1]; } },
  { has: "skyTrans will be popular in big cities?", right: (q) => { assert.ok(/fast and quiet/.test(q.q), "nhanh, êm: có"); return duDoan(q, true); } },
  { ng: 1, has: "so Mai gave me her", right: (q) => loiSua(q, "gave me her", "gave me " + SO_HUU.she, (s) => soHuuDung(s, "she")) },
  { ng: 1, has: "", order: "Our city", right: (q) => { const c = q.o.join(" "); assert.ok(willDung(c) && TUONG_LAI.test(c), "will + động từ nguyên mẫu, tín hiệu tương lai"); return null; } },
  { has: "Will walkcars be popular with students?", right: (q) => { assert.ok(/small, cheap and easy to use/.test(q.q), "nhỏ, rẻ, dễ dùng: có"); return duDoan(q, true); } },
  { ng: 1, has: "This is our walkcar.", right: (q) => { const want = "This walkcar is " + SO_HUU.we + "."; assert.deepEqual(q.o.filter((o) => soHuuDung(o, "we")), [want]); return want; } },
  { ng: 1, has: DUNG, tf4: "Robots will do most of the housework", right: (q) => q.o.map(willDung) },
  { has: "Will people stop using planes in the future?", right: (q) => { assert.ok(/still the fastest/.test(q.q), "máy bay vẫn nhanh nhất: không bỏ"); return duDoan(q, false); } },
  { ng: 1, has: "(Tom and Mary's car)", right: (q) => { const m = /___ \((.+)'s? (\w+)\)/.exec(q.q); assert.ok(m && / and /.test(m[1]), "của hai người: they"); return SO_HUU.they; } },
  // Unit 12: mạo từ; Everyday English (tỏ ý ngạc nhiên)
  { ng: 1, has: "The Pacific is ___ in the world.", right: (q) => { const d = q.o.filter((o) => maoTuDung(dien(q, o))); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "We had a interesting trip", right: (q) => loiSua(q, "a interesting", "an interesting", maoTuDung) },
  { has: "cars drive on the left side of the road", right: (q) => motTrong(q, NGAC_NHIEN) },
  { ng: 1, has: "My aunt has ___ near the sea", right: (q) => { const d = q.o.filter((o) => maoTuDung(dien(q, o)) && coMaoTu(dien(q, o), "house")); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: DUNG, tf4: "Students in the UK usually wear", right: (q) => q.o.map(maoTuDung) },
  { has: "Australia has more than 10 000 beaches.", right: (q) => motTrong(q, NGAC_NHIEN) },
  { ng: 1, has: "My uncle lives in ___. He works in New York.", right: (q) => { const d = q.o.filter((o) => maoTuDung(dien(q, o))); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Which sentence is correct?", right: (q) => { const d = q.o.filter((o) => maoTuDung(o) && coMaoTu(o, "artist")); assert.equal(d.length, 1); return d[0]; } },
  { has: "Some trees in California", right: (q) => motTrong(q, NGAC_NHIEN) },
  { ng: 1, has: "My grandfather bought ___ of Australia", right: (q) => { const d = q.o.filter((o) => maoTuDung(dien(q, o)) && coMaoTu(dien(q, o), "map")); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "The Thames is a longest river", right: (q) => loiSua(q, "a longest", "the longest", maoTuDung) }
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
// câu điền: các cách viết được nhận là cùng một đáp án (viết tắt; be going to cùng nghĩa tương lai với will)
const BIEN_THE = { "will have": ["are going to have", "'ll have", "'re going to have"] };
kho.filter((q) => q.type === "fill").forEach((q) => assert.deepEqual(q.ans.slice(1), BIEN_THE[q.ans[0]] || [], "cách viết khác của đáp án: " + ten.get(q)));
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 7: ["crossroads", "fine", "safety", "rush hour"], 8: ["fantasy", "science fiction film", "twins", "scene"], 9: ["prosperity", "cannes film festival", "decorations", "tulips"],
  10: ["solar", "tap", "hydro", "coal", "non-renewable", "nuclear", "bulbs", "limited"], 11: ["bamboo-copter", "driverless", "hyperloop", "fumes", "teleporter", "eco-friendly", "solowheel", "economical"],
  12: ["castle", "coastline", "tower", "local", "landscape", "penguins", "kilt", "culture", "historic"] };
// chữ tìm trong trang của Unit, Glossary (chữ OCR của Glossary hỏng ở vài từ: “aastle”, “alture”, “sdence fiction”; tìm ở trang của Unit)
const GOC = { twins: "twin", scene: "scenes", decorations: "decoration", tulips: "tulip", bulbs: "light bulb", fumes: "fume", penguins: "penguin", "rush hour": "rush hour" };
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết của các Unit chỉ có câu từ vựng; mỗi ô rút 2 câu ở mức Hiểu, Vận dụng: mỗi đề cố định một câu ngữ pháp, một câu khác; câu riêng hai câu
// mỗi loại; đáp án một từ của các câu ngữ pháp cùng ô khác nhau (Rút ra N9-gk1-ta)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  [2, 3].forEach((l) => {
    if (M[t][l - 1] === 2) [[S.de1, 1], [S.de2, 1], [S.pool, 2]].forEach(([id, k]) => {
      const o = kho.filter((q) => q.topic === t && q.lv === l && q.src === id);
      assert.equal(o.filter((q) => nguPhap.has(q)).length, k, `ô (${t}, mức ${l}) của ${id}: ${k} câu ngữ pháp`);
      assert.equal(o.filter((q) => !nguPhap.has(q)).length, k, `ô (${t}, mức ${l}) của ${id}: ${k} câu từ vựng hay Everyday English`);
    });
    const motTu = kho.filter((q) => q.topic === t && q.lv === l && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => (q.type === "mc" ? q.o[0] : q.ans[0])).filter((a) => !/ /.test(a)).map(mot);
    assert.equal(new Set(motTu).size, motTu.length, `ô (${t}, mức ${l}): đáp án một từ của câu ngữ pháp trùng nhau: ${motTu.join(", ")}`);
  });
});
// mỗi Unit trọng tâm có câu ngữ pháp ở mọi đề cố định và ở câu riêng
[10, 11, 12].forEach((u) => [S.de1, S.de2, S.pool].forEach((id) => assert.ok(kho.some((q) => unitOf(q) === u && q.src === id && nguPhap.has(q)), `Unit ${u} của ${id}: có câu ngữ pháp`)));
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(TRUOC.map(({ q }) => ({ at: tenTruoc.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
  deBai.filter((d) => !/^(ck1|gk2)-/.test(d.at)).forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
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
   Như tests/ta7-gk2.js. Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô; đề “Ôn chủ đề” rút 10 câu của một chủ đề), trừ câu
   của hai đoạn đọc khác nhau (đáp án Reading chỉ dò ở câu cùng đoạn). Chữ cần dò của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi
   -s, -ed, -ing (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP) thì cụm gồm đáp án và chữ ngay sau chỗ trống (Rút ra N9-ck1-ta); đáp án
   một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các chuỗi 3 từ liền nhau không có ở lựa chọn sai nào; đáp án câu
   Pronunciation thì chỉ dò ở câu Pronunciation khác và phiên âm của nó ở lời giải câu khác. Chữ của câu kia: đề bài, đáp án, lời giải, các ý
   của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu này); lựa chọn sai của câu trắc nghiệm không tính (Rút ra N25). Đáp án
   không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống (Rút ra N12). Đề “Ôn chủ đề” Pronunciation, Reading, Unit 7–9 rút chung câu
   của kho cuối kì I, giữa kì II (Reading: các đoạn đọc khác nhau cùng hiện): dò thêm mọi cặp câu cùng chủ đề có ít nhất một câu của kho này
   (DA_XEM_CHU_DE). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "although though however shouldn't until won't mine yours hers ours theirs").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noi = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their"]);
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_TRUOC.get(q));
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
        const am = IPA[A] || IPA_TRUOC[A];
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
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia; Phiên N7-ck2-ta): fantasy, science fiction
// film chỉ là lựa chọn sai của câu Unit 8 kho giữa kì II, documentary chỉ là lựa chọn sai của hai câu Unit 8 kho này; should, shouldn't,
// although, though, however là chữ của câu cùng điểm ngữ pháp (ý của câu đúng/sai 4 ý, lựa chọn của câu đồng nghĩa), không chỉ ra từ nào hợp
// chỗ trống của câu kia (như tests/ta7-gk2.js).
const DA_XEM = ["gk2-de1#10 → ck2-de1#5: fantasy", "gk2-de2#10 → ck2-de1#5: fantasy", "gk2-ngau-nhien#19 → ck2-de1#5: fantasy",
  "ck2-de1#6 → gk2-de1#13: however", "ck2-de1#6 → gk2-ngau-nhien#25: although", "ck2-de1#6 → gk2-ngau-nhien#31: however",
  "gk2-de1#10 → ck2-de2#5: science fiction film", "gk2-ngau-nhien#19 → ck2-de2#5: science fiction film",
  "ck2-ngau-nhien#4 → gk2-ngau-nhien#17: should", "ck2-ngau-nhien#6 → gk2-de1#13: however", "ck2-ngau-nhien#6 → gk2-de2#13: though",
  "ck2-ngau-nhien#6 → gk2-ngau-nhien#25: although", "ck2-ngau-nhien#6 → gk2-ngau-nhien#31: however",
  "ck2-de1#5 → gk2-de2#10: documentary", "ck2-de2#5 → gk2-de2#10: documentary", "ck2-ngau-nhien#4 → gk2-de1#6: shouldn't"];
assert.deepEqual(lo.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề” Pronunciation, Reading, Unit 7–9: câu cùng chủ đề của kho cuối kì I, giữa kì II; không trùng đáp án; dò lộ mọi cặp có ít nhất
// một câu của kho này
const tenCD = (q) => (ten.has(q) ? "ck2-" + ten.get(q) : tenTruoc.get(q));
const CHUNG = ["Pronunciation", "Reading", "Unit 7 · Traffic", "Unit 8 · Films", "Unit 9 · Festivals around the World"];
const truocCD = TRUOC.map((x) => x.q).filter((q) => CHUNG.includes(q.topic));
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; TRUOC.forEach(({ q: o }) => assert.ok(o.topic !== q.topic || goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenTruoc.get(o)} cùng chủ đề`)); });
}
const loCD = CHUNG.flatMap((t) => doLo(kho.concat(truocCD).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), t === "Reading"))
  .filter((s) => !lo.includes(s.replace(/ck2-/g, "")));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho cuối kì I, giữa kì II (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho cuối kì I, giữa kì II đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("Don't leave the ___ on while you are brushing"), e = cauCua("Long ago, a king and a queen");
  const gia = Object.assign({}, e, { x: e.x + " The tap in the kitchen is old." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: tap$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("My uncle lives in ___. He works in New York."), gia2 = Object.assign({}, e, { x: e.x + " Kings lived in the USA too." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: the usa$/.test(s)), "bộ dò phải bắt được đáp án mạo từ cùng chữ sau nó");
  const f = cauCua("Which word has the sound /aɪ/?"), g = cauCua("Which word has the sound /eə/?");
  const gia3 = Object.assign({}, g, { x: g.x + " White /waɪt/ has /aɪ/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("Who is Mai's family staying with in Canada?"), tr = truocCD.find((q) => q.topic === "Reading");
  const gia4 = Object.assign({}, tr, { x: tr.x + " She went there with her uncle." });
  PSG_TRUOC.set(gia4, PSG_TRUOC.get(tr));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: her uncl$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
  // bộ tính ngữ pháp bắt được câu sai
  assert.ok(!htDung("My mum is going to the market every morning.") && htDung("My mum goes to the market every morning."), "hiện tại đơn với every morning");
  assert.ok(!willDung("People will to need cars.") && willDung("People won't need cars."), "will + động từ nguyên mẫu");
  assert.ok(!maoTuDung("It is a old map.") && maoTuDung("It is an old map.") && !maoTuDung("He lives in USA."), "a / an theo âm đầu, the USA");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 6 (6-ta.js) và kho Tiếng Anh 7 cuối kì I, giữa kì II ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I, giữa kì II:
   không có chuỗi 6 từ của đề bài trùng đề bài câu nào (lời giao việc của nhóm lớp 7 cuối năm). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the sentence closest in meaning:", "Choose the correct sentence with the same meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "What is the best title for the text?", "Which word has the sound", "In which word are the letters", "In which word is the letter",
  "Which word is stressed on the first syllable?", "Which word is stressed on the second syllable?", "Write should or shouldn't to complete the sentence.",
  "Write although or however to complete the sentence.", "Write one word to complete the question.", "Write the possessive pronoun for the words in brackets.",
  "Choose the correct Yes / No question for this sentence:", "Which sentence is correct?", "Which question is correct?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta6 = BANKS.filter((b) => b.file === "6-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta6.concat(TRUOC.map(({ q, b }) => ({ id: tenTruoc.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 6-ta.js, kho cuối kì I, giữa kì II:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 6 hay kho Tiếng Anh 7 cuối kì I, giữa kì II");
  const c6 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z0-9'|]+/g, " ").split(/\s+/).filter(Boolean), r = []; for (let i = 0; i + 6 <= w.length; i++) { const c = w.slice(i, i + 6); if (!c.includes("|")) r.push(c.join(" ")); } return r; };
  const truocChuoi = new Set(TRUOC.flatMap(({ q }) => c6(q.q)));
  const trung6 = kho.flatMap((q) => c6(q.q).filter((c) => truocChuoi.has(c)).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual(trung6, [], "đề bài có chuỗi 6 từ trùng đề bài câu của kho cuối kì I, giữa kì II");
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
  const f7 = SACH.find((f) => /lop-7[\\/]tieng-anh-7[\\/]/.test(f));
  assert.ok(f7, "OnUp-Book có Tiếng Anh 7");
  const raw = fs.readFileSync(f7, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 7 tr. 72 … Unit 12 tr. 124, Review 3 tr. 102, Review 4 tr. 134, Glossary tr. 136), Glossary Units 1–12
  // tr. 136–139 (chữ OCR của trang này lẫn cột, hỏng vài từ, nên tính cả trang)
  const BAT_DAU = { 7: 72, 8: 82, 9: 92, 10: 104, 11: 114, 12: 124 }, HET = { 7: 82, 8: 92, 9: 102, 10: 114, 11: 124, 12: 134 }, HET_REVIEW4 = 136;
  const GLOSSARY = [136, 137, 138, 139].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f7), "README.md"), "utf8");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    assert.ok(trangDen(BAT_DAU[u], HET[u]).replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 102 | page-103 | Review 3 |") && mucLuc.includes("| 134 | page-135 | Review 4 |"), "mục lục ghi Review 3, trang in 102; Review 4, trang in 134");
  const chuUnit = (u) => (trangDen(BAT_DAU[u], HET[u]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 (hai tập mỗi lớp) và các trang lớp 7 đến hết Unit N, cộng Glossary
  // Units 1–12; câu Pronunciation, Reading đến hết Review 4. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "toronto french".split(" "); // thành phố, ngôn ngữ ở đoạn đọc canada-letter
  const META = "noun nouns verb verbs adjective syllable stressed base form plural continuous superlative pronoun possessive consonant vowel".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW4) }; Object.keys(UNITS).forEach((u) => (HOC[u] = hocDen(HET[u])));
  const BQT = { broke: "break", flew: "fly", taught: "teach", gave: "give", stood: "stand", went: "go", made: "make", took: "take", came: "come", bought: "buy", met: "meet", learnt: "learn", sold: "sell", showed: "show", ate: "eat", drank: "drink", sang: "sing", kept: "keep",
    held: "hold", found: "find", wore: "wear", won: "win", put: "put", told: "tell", forgot: "forget", fell: "fall", got: "get", saw: "see", thought: "think", heard: "hear", began: "begin", chose: "choose", chosen: "choose", meant: "mean", paid: "pay", born: "bear" };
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
      .filter((w) => w.length > 1 && !/^\d/.test(w) && !/^\/|[ɪəɜʃʒɒɔʊæʌθðŋːˈ]/.test(w) && !bien(w).some((b) => hoc.has(b))).forEach((w) => chuaHoc.push(`${ten.get(q)} (Unit ${u || q.topic}): ${w}`));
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
  const khac = BANKS.filter((b) => !/^ta7-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA7 CK2 OK");
