// Kiểm tra ngân hàng Tiếng Anh 8 cuối năm của Phiên N8-ck2-ta (data/banks/8-ta.js, ta8-ck2-*), theo mẫu tests/ta8-gk2.js, tests/ta8-ck1.js,
// tests/ta7-ck2.js và các ý chung của nhóm “Trước 31/12/2026: lớp 8, cuối năm” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như hai đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng). Ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 7–12 (tên theo Contents), Reading; trọng tâm Unit 10–12.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị; câu “có âm” (mức Biết) hỏi phụ âm đôi của Unit 7, 8 trong
//   Book map (tr. 7: /bl/, /kl/, /sp/, /st/; hai âm vị liền nhau), lựa chọn sai có phụ âm đôi khác; câu trọng âm (mức Hiểu) theo bảng
//   TRONG_AM (số âm tiết, âm tiết nhấn khớp dấu nhấn của IPA, đã so với từ điển CMU): từ tận cùng -ee của Unit 10 (Remember! tr. 106: từ
//   tận cùng -ese, -ee thường nhấn âm tiết cuối; đáp án là từ -ee nhấn âm tiết cuối, ba lựa chọn sai cùng số âm tiết, cùng âm tiết nhấn
//   khác) hay từ tận cùng -al, -ous của Unit 9 (bốn lựa chọn tận cùng -al, -ous, ba lựa chọn sai cùng số âm tiết, cùng âm tiết nhấn, đáp
//   án nhấn âm tiết khác). Trọng âm câu (Unit 11), ngữ điệu khi liệt kê (Unit 12) không hỏi được bằng chữ. Mỗi câu một bộ từ riêng, không
//   dùng lại từ của câu Pronunciation nào trong data/banks/8-ta.js (đề “Ôn chủ đề” rút chung với kho cuối kì I, giữa kì II), từ của bài
//   luyện âm (A Closer Look 1 Unit 7–10) và Review 3, 4 của sách (SACH_AM);
// - Unit 10 (tr. 107–108): giới từ chỉ thời gian theo Remember! tr. 107 (in + khoảng thời gian chỉ tương lai, for + khoảng thời gian chỉ bao
//   lâu, by + thời điểm: không muộn hơn; at + giờ, on + ngày): gtDung; đại từ sở hữu sau of (a friend of mine): soHuuDung, SO_HUU; ngắt lời
//   lịch sự (Hold on. / Sorry for interrupting, but …);
// - Unit 11 (tr. 117): câu tường thuật (câu kể): baoCau đổi động từ lùi một thì (hiện tại đơn → quá khứ đơn, hiện tại tiếp diễn → quá khứ
//   tiếp diễn, will → would, bảng QK), đại từ theo người nói (bảng truyền vào), trạng từ thời gian, nơi chốn (DOI_TG: now → then, today →
//   that day, tomorrow → the next day, this week → that week, here → there, ago → before); câu đúng/sai 4 ý, câu sắp xếp: baoCauDung; báo,
//   đáp lời tin vui (Great news for us! … / Great! / Congratulations!);
// - Unit 12 (tr. 127): câu hỏi tường thuật: baoHoi đổi câu hỏi có từ để hỏi sang trật tự câu kể, lùi thì, đổi đại từ; hoiDung (sau từ để
//   hỏi không có trợ động từ đứng trước chủ ngữ, không dấu hỏi); tỏ ý không chắc chắn (I'm not sure about it. / I doubt it.);
// - Unit 7–9 (ôn): luật của tests/ta8-gk2.js: mệnh đề thời gian nói về tương lai dùng hiện tại đơn, không will (tgDung, htdTG); trạng từ chỉ
//   tần suất sau be, trước động từ thường (tsDung); hiện tại đơn cho sự việc theo lịch (htdLich); quá khứ tiếp diễn was / were + V-ing (qktd);
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa chọn là các
//   phần của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết của các Unit chỉ có câu từ vựng; mỗi ô rút 2 câu ở mức Hiểu,
// Vận dụng: mỗi đề cố định có ở ô đó đúng một câu ngữ pháp và một câu khác, câu riêng hai câu mỗi loại; đáp án một từ của câu ngữ pháp cùng
// ô khác nhau (Rút ra N9-gk1-ta, N7-gk2-ta); mỗi Unit trọng tâm có câu ngữ pháp ở mọi đề cố định và ở câu riêng.
// Rồi kiểm tra ma trận (hai đề cố định đúng ma trận, câu riêng gấp đôi ma trận, theo thứ tự chủ đề), Reading (mỗi đề cố định một đoạn, câu
// riêng hai đoạn; đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, độ dài đáp án như tests/ta8-gk2.js, không là lựa chọn duy nhất có chữ
// của nhãn chủ đề, đề bài không trùng, không gần trùng câu của data/banks/7-ta.js, 9-ta.js và kho Tiếng Anh 8 cuối kì I, giữa kì II; với hai
// kho đó: không chuỗi 6 từ nào của đề bài trùng, không trùng đáp án câu cùng chủ đề; note không nói đề chung của Sở (lớp 8 không thuộc
// Thông tư 89/2026), ba mã gắn vào ck2-l8, rút thử 400 lần và với lịch sử đã làm hết từng đề, dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên,
// đề “Ôn chủ đề”) và giữa câu cùng chủ đề của kho này với kho cuối kì I, giữa kì II (Pronunciation, Reading, Unit 7–9). DO_LO=1 in dòng dò
// lộ để xem tay; DA_XEM, DA_XEM_CHU_DE ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay.
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 2); từ của đáp án câu từ
// vựng có trong trang của đúng Unit (cộng Glossary); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6, 7 và các trang
// lớp 8 đến hết Unit N, cộng Glossary tr. 136–139; câu Pronunciation, Reading đến hết Review 4; tên riêng ở TEN, chữ gọi tên phần của câu ở
// META); mọi trường chữ (cả đoạn đọc; trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi
// cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in
// chuỗi 5 từ.
// Chạy: node tests/ta8-ck2.js → in TA8 CK2 OK.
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
const S = { de1: "ta8-ck2-de1", de2: "ta8-ck2-de2", pool: "ta8-ck2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "8-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 7–12/.test(b.note) && /Units 10–12/.test(b.note), b.id + ": note ghi phạm vi Units 7–12, trọng tâm Units 10–12");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 8 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta8-ck2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l8");
  assert.ok(ck2 && ck2.grades.includes(8), "có kì thi ck2-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l8 gắn " + id));
  assert.ok(/Tiếng Anh: Units 7–12, trọng tâm Units 10–12\./.test(ck2.scope), "phạm vi Tiếng Anh của ck2-l8: Units 7–12, trọng tâm Units 10–12");
}
// kho cuối kì I, giữa kì II cùng file: đề “Ôn chủ đề” Pronunciation, Reading, Unit 7–9 rút chung câu của các kho
const TRUOC = BANKS.filter((b) => /^ta8-(ck1|gk2)-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(TRUOC.length >= 150, "có kho Tiếng Anh 8 cuối kì I và giữa kì II");
const tenTruoc = new Map(), PSG_TRUOC = new Map();
TRUOC.forEach(({ q, b }) => { tenTruoc.set(q, b.id.replace("ta8-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_TRUOC.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 7: "Environmental Protection", 8: "Shopping", 9: "Natural Disasters", 10: "Communication in the Future", 11: "Science and Technology", 12: "Life on Other Planets" };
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
  assert.ok(w >= 120 && w <= 200, `đoạn ${id}: ${w} từ (bài đọc của đề lớp 8: khoảng 120–200 từ)`);
  assert.ok(![...PSG_TRUOC.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho cuối kì I, giữa kì II`);
});

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.filter((q) => q.type === t).length >= 3, "có ít nhất 3 câu dạng " + t));
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, CUNG = /^Choose the correct sentence with the same meaning: “([^”]+)” (.+)\.$/, DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => CUNG.test(q.q)).length >= 2, "có câu viết lại câu (câu tường thuật cùng nghĩa)");
// lời giải không nói “option A”, “the second sentence”: app xáo phương án
kho.forEach((q) => assert.ok(!/\b(option|answer|sentence|statement)s? [A-D]\b|\bthe (first|second|third|fourth|last) (option|answer|sentence|statement|one)\b/i.test(q.x), "lời giải nhắc vị trí: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đúng một chỗ trống; đáp án đúng là lựa chọn
// dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn; dài hơn hẳn mọi lựa chọn sai hay ngắn hơn hẳn
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta8-gk2.js, tests/soat-nhap.js)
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
// câu sắp xếp: lời dặn, mảnh đầu viết hoa, mảnh cuối có dấu chấm, các mảnh khác viết thường, lời giải ghi lại cả câu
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
// Âm trong Book map (tr. 7): Unit 7 /bl/, /kl/; Unit 8 /sp/, /st/; Unit 9 trọng âm của từ tận cùng -al, -ous; Unit 10 trọng âm của từ tận
// cùng -ese, -ee. Phụ âm đôi viết đúng chữ (bl, cl, sp, st) nên câu Biết hỏi âm với lựa chọn sai có phụ âm đôi khác.
const AM = ["bl", "kl", "sp", "st"];
// phiên âm Anh – Anh (Cambridge, Oxford); câu trọng âm ghi dấu nhấn ˈ; phụ âm thành âm tiết ghi /əl/, /ən/ để đếm đủ âm tiết
const IPA = { blog: "blɒɡ", brown: "braʊn", plant: "plɑːnt", fly: "flaɪ", clever: "ˈklevə", cream: "kriːm", please: "pliːz", friendly: "ˈfrendli",
  speed: "spiːd", skirt: "skɜːt", snacks: "snæks", stay: "steɪ", station: "ˈsteɪʃən", sky: "skaɪ", sweet: "swiːt", skateboard: "ˈskeɪtbɔːd",
  disagree: "ˌdɪsəˈɡriː", computer: "kəmˈpjuːtə", banana: "bəˈnɑːnə", important: "ɪmˈpɔːtənt",
  official: "əˈfɪʃəl", hospital: "ˈhɒspɪtəl", general: "ˈdʒenərəl", chemical: "ˈkemɪkəl",
  previous: "ˈpriːviəs", informal: "ɪnˈfɔːməl", parental: "pəˈrentəl", cathedral: "kəˈθiːdrəl",
  ornamental: "ˌɔːnəˈmentəl", electrical: "ɪˈlektrɪkəl", historical: "hɪˈstɒrɪkəl", industrial: "ɪnˈdʌstriəl" };
// phiên âm đáp án câu Pronunciation của kho cuối kì I, giữa kì II (chép từ IPA của tests/ta8-ck1.js, tests/ta8-gk2.js), để dò lộ ở đề
// “Ôn chủ đề” Pronunciation
const IPA_TRUOC = { food: "fuːd", message: "mesɪdʒ", during: "djʊərɪŋ", corn: "kɔːn", milk: "mɪlk", toy: "tɔɪ", wooden: "wʊdn", monkey: "mʌŋki",
  blind: "blaɪnd", spell: "spel", delicious: "dɪˈlɪʃəs", climb: "klaɪm", stamp: "stæmp", original: "əˈrɪdʒənəl", public: "ˈpʌblɪk", include: "ɪnˈkluːd",
  display: "dɪˈspleɪ", breakfast: "ˈbrekfəst", classical: "ˈklæsɪkəl", forest: "ˈfɒrɪst" };
// câu trọng âm: [số âm tiết, âm tiết nhấn] (đã so với từ điển CMU, cmudict.dict)
const TRONG_AM = { disagree: [3, 3], computer: [3, 2], banana: [3, 2], important: [3, 2], official: [3, 2], hospital: [3, 1], general: [3, 1],
  chemical: [3, 1], previous: [3, 1], informal: [3, 2], parental: [3, 2], cathedral: [3, 2], ornamental: [4, 3], electrical: [4, 2],
  historical: [4, 2], industrial: [4, 2] };
// từ của bài luyện âm A Closer Look 1 (Unit 7–10: tr. 74, 84, 94, 106–107) và câu Pronunciation của Review 3, 4 (tr. 102, 134): không dùng lại
const SACH_AM = ("block blast blanket black problem clean clown club class clear clouds blocked classroom blue blew clock cleaned " +
  "spend speciality space respect clasp stall staff outstanding honest waste storey sports assistant special customers restaurant spicy spent store " +
  "musical national personal dangerous practical marvellous humorous poisonous numerous tropical natural mountainous " +
  "speaker honesty local specialities tremendous generous animal arrival typical festival cultural ambitious " +
  "chinese bhutanese japanese taiwanese vietnamese agree trainee awardee interviewee guarantee interviewees agrees degree absentees " +
  "referee amazing historic invention digital conference difficult").split(" ");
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
kho.concat(TRUOC.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenTruoc.get(q);
  assert.ok(!tuPhatAm.has(o), `từ “${o}” đã dùng ở ${tuPhatAm.get(o)}, ${at}: mỗi câu phát âm một bộ từ riêng (cả kho cuối kì I, giữa kì II)`); tuPhatAm.set(o, at);
}));
const STRESS = "Choose the word with a different stress pattern.";
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 3, 4 của sách: ` + ten.get(q)); });
  let dung;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) {
    const hoi = /\/([^/]+)\//.exec(q.q)[1];
    assert.ok(AM.includes(hoi), `âm /${hoi}/ không có trong Book map Unit 7–8: ` + ten.get(q));
    assert.equal(q.lv, 1, "câu hỏi âm ở mức Biết: " + ten.get(q));
    dung = q.o.filter((o) => coCum(IPA[o], hoi));
    // lựa chọn sai có phụ âm đôi (hai phụ âm liền nhau) khác
    q.o.slice(1).forEach((o) => assert.ok(tachAm(IPA[o]).some((x, i, a) => !NGUYEN.has(x) && a[i + 1] && !NGUYEN.has(a[i + 1])), `“${o}” không có phụ âm đôi: ` + ten.get(q)));
  } else if (q.q === STRESS) {
    q.o.forEach((o) => {
      assert.ok(TRONG_AM[o], `chưa có số âm tiết, âm tiết nhấn của “${o}”: ` + ten.get(q));
      assert.equal(soAmTiet(IPA[o]), TRONG_AM[o][0], `số âm tiết trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
      assert.equal(amTietNhan(IPA[o]), TRONG_AM[o][1], `dấu nhấn trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
    });
    const sai = q.o.slice(1).map((o) => TRONG_AM[o].join("-"));
    assert.equal(new Set(sai).size, 1, "ba lựa chọn sai cùng số âm tiết, cùng âm tiết nhấn: " + ten.get(q));
    if (/(ese|ee)$/.test(q.o[0])) {
      // Unit 10: đáp án tận cùng -ese, -ee nhấn âm tiết cuối (Remember! tr. 106); lựa chọn sai không tận cùng -ese, -ee, cùng số âm tiết
      assert.equal(TRONG_AM[q.o[0]][1], TRONG_AM[q.o[0]][0], "từ tận cùng -ese, -ee nhấn âm tiết cuối: " + ten.get(q));
      q.o.slice(1).forEach((o) => { assert.ok(!/(ese|ee)$/.test(o), `“${o}” tận cùng -ese, -ee: ` + ten.get(q)); assert.equal(TRONG_AM[o][0], TRONG_AM[q.o[0]][0], `“${o}” khác số âm tiết: ` + ten.get(q)); });
    } else q.o.forEach((o) => assert.ok(/(al|ous)$/.test(o), `“${o}” không tận cùng -al, -ous (Unit 9): ` + ten.get(q)));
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
assert.ok(kho.some((q) => q.q === STRESS && /(ese|ee)$/.test(q.o[0])), "có câu trọng âm từ tận cùng -ese, -ee của Unit 10");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase();
const motLuaChon = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn hợp: " + ten.get(q)); return d[0]; };
// chủ ngữ: số ít ngôi thứ ba (s3), số nhiều hay you, we (nh); dạng động từ: -s, V-ing, quá khứ đơn
const CHU = { "my mum": "s3", "my cousin": "s3", "the bus": "s3", it: "s3", "my sister and i": "nh", we: "nh", they: "nh", you: "nh", i: "i", he: "s3", she: "s3" };
const DT = { reach: ["reaches", "reaching", "reached"], begin: ["begins", "beginning", "began"], work: ["works", "working", "worked"], clean: ["cleans", "cleaning", "cleaned"], study: ["studies", "studying", "studied"] };
const ing = (w) => Object.values(DT).some((f) => f[1] === w);
// Unit 7 (ôn): mệnh đề thời gian (as soon as, before, after, when, while, until) nói về tương lai: hiện tại đơn, không will, 'll, won't
const menhDeTG = (s) => { const r = [], re = /\b(as soon as|before|after|when|while|until|till)\b([^,.!?]*)/gi; let m; while ((m = re.exec(s))) r.push(m[2]); return r; };
const tgDung = (s) => { const c = menhDeTG(s); return c.length > 0 && c.every((x) => !/\b(will|won't)\b|'ll\b/i.test(x)); };
// … và động từ của mệnh đề thời gian ở hiện tại đơn (không quá khứ: finished, was, did)
const tgHtd = (s) => tgDung(s) && menhDeTG(s).every((x) => !/\b(\w+ed|was|were|did)\b/i.test(x));
// động từ trong mệnh đề thời gian đứng đầu câu, mệnh đề chính ở tương lai (we will …): hiện tại đơn theo chủ ngữ
const htdTG = (q) => {
  const m = /\b(As soon as|When|After|Before) ([a-z ]+?) ___ \((\w+)\)[^,]*, (we|I|you|they) will\b/.exec(q.q);
  assert.ok(m, "mệnh đề thời gian đứng đầu, mệnh đề chính ở tương lai: " + ten.get(q));
  const c = CHU[mot(m[2])]; assert.ok(c, "chủ ngữ “" + m[2] + "”: " + ten.get(q));
  return c === "s3" ? DT[m[3]][0] : m[3];
};
// Unit 8 (ôn): trạng từ chỉ tần suất đứng sau be, trước động từ thường
const TAN = ["always", "usually", "often", "sometimes", "rarely", "never"], BE = ["am", "is", "are", "was", "were"];
const DONG_TU = ["go", "goes", "shop", "shops", "buy", "buys"];
const tsDung = (s) => {
  const w = mot(s).replace(/[.?!,]/g, "").split(" "), i = w.findIndex((x) => TAN.includes(x));
  if (i <= 0) return false;
  const truoc = w[i - 1], sau = w[i + 1];
  if (BE.includes(truoc)) return !BE.includes(sau) && !DONG_TU.includes(sau);
  if (BE.includes(sau)) return false;
  return DONG_TU.includes(sau);
};
// hiện tại đơn cho sự việc theo lịch có giờ (cuộc thi, buổi học bắt đầu lúc …), kể cả ngày mai
const LICH = /\bat \d+ ?(a\.m\.|p\.m\.)/i;
// Unit 9 (ôn): quá khứ tiếp diễn was / were + V-ing theo chủ ngữ
const qktd = (chu, dong) => (CHU[mot(chu)] === "nh" ? "were " : "was ") + DT[dong][1];
// Unit 10: giới từ chỉ thời gian (Remember! tr. 107; A Closer Look 2 bài 2): in + khoảng thời gian chỉ tương lai (câu có will …), for +
// khoảng thời gian chỉ bao lâu, by + thời điểm (ngày, giờ: không muộn hơn); at + giờ; on + ngày. Mỗi cụm giới từ + thời gian trong câu
// phải đúng luật.
const KHOANG = /\b(in|for|by|at|on) (an? |one |two |three |four |five |ten |twenty |thirty |fifty |\d+ )(hours?|minutes?|days?|weeks?|months?|years?)\b/gi;
const GIO = /\b(in|for|by|at|on) \d{1,2}(:\d{2})? ?(a\.m\.|p\.m\.)/gi;
const THU = /\b(in|for|by|at|on) (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g;
const TUONG_LAI = /\b(will|won't)\b|'ll\b|\bgoing to\b/i;
const gtDung = (s) => {
  const ra = [];
  for (const m of s.matchAll(KHOANG)) ra.push(mot(m[1]) === "for" || (mot(m[1]) === "in" && TUONG_LAI.test(s)));
  for (const m of s.matchAll(GIO)) ra.push(mot(m[1]) === "at" || mot(m[1]) === "by");
  for (const m of s.matchAll(THU)) ra.push(mot(m[1]) === "on" || mot(m[1]) === "by");
  return ra.length > 0 && ra.every(Boolean);
};
// Unit 10: đại từ sở hữu sau of (Remember! tr. 108: Mi is a friend of mine): a + danh từ chỉ người + of + đại từ sở hữu
const SO_HUU = { my: "mine", your: "yours", his: "his", her: "hers", our: "ours", their: "theirs" };
const NGUOI = "friend|classmate|cousin|neighbour|teacher";
const soHuuDung = (s) => { const m = [...s.matchAll(new RegExp(`\\ban? (?:[a-z]+ )?(?:${NGUOI}) of (\\w+)`, "gi"))]; return m.length > 0 && m.every((x) => Object.values(SO_HUU).includes(mot(x[1]))); };
// Unit 11: câu tường thuật (Remember! tr. 117): lùi thì (QK: hiện tại đơn → quá khứ đơn; am / is → was, are → were; will → would; can → could;
// don't, doesn't → didn't), đổi đại từ theo người nói (bảng truyền vào), đổi trạng từ thời gian, nơi chốn (DOI_TG)
const QK = { am: "was", is: "was", are: "were", will: "would", can: "could", "don't": "didn't", "doesn't": "didn't", have: "had", has: "had",
  want: "wanted", wants: "wanted", like: "liked", likes: "liked", love: "loved", loves: "loved", feel: "felt", play: "played", live: "lived" };
const DOI_TG = [["this week", "that week"], ["tomorrow", "the next day"], ["today", "that day"], ["now", "then"], ["here", "there"], ["ago", "before"]];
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
// câu tường thuật đúng: sau said that không còn động từ ở hiện tại, will, can, trạng từ chưa đổi (now, today, tomorrow, here, this week)
const HIEN_TAI = /\b(am|is|are|will|can|don't|doesn't|has|have|wants|likes|loves)\b|\b(now|today|tomorrow|here|this week)\b/i;
const baoCauDung = (s) => { const m = /\bsaid that (.+)$/.exec(s); return !!m && !HIEN_TAI.test(m[1]) && /\b(was|were|would|could|had|didn't|\w+ed)\b/.test(m[1]); };
// Unit 12: câu hỏi tường thuật (Remember! tr. 127): trật tự câu kể, bỏ dấu hỏi, lùi thì, đổi đại từ
const TU_HOI = /^(What time|What|Where|When|Why|Who|How big|How)\b/;
const baoHoi = (cauHoi, dai) => {
  const s = cauHoi.replace(/\?$/, ""), wh = TU_HOI.exec(s)[1], sau = s.slice(wh.length).trim().split(" "), tro = mot(sau[0]), doi = (w) => (Object.prototype.hasOwnProperty.call(dai, w) ? dai[w] : w);
  const QK_DT = { live: "lived", want: "wanted", start: "started", work: "worked" };
  if (tro === "do" || tro === "does") { const chu = []; let i = 1; while (i < sau.length && !QK_DT[sau[i]]) chu.push(doi(sau[i++])); assert.ok(i < sau.length, "chưa có dạng quá khứ của động từ: " + cauHoi); return [mot(wh), ...chu, QK_DT[sau[i]], ...sau.slice(i + 1).map(doi)].join(" "); }
  if (tro === "are" || tro === "is" || tro === "am") { const chu = doi(sau[1]), be = CHU[mot(chu)] === "nh" ? "were" : "was"; return [mot(wh), chu, be, ...sau.slice(2).map(doi)].join(" "); }
  return assert.fail("câu hỏi chưa có cách đổi: " + cauHoi);
};
// câu hỏi tường thuật đúng: sau asked … / wanted to know / wondered + từ để hỏi không có trợ động từ đứng trước chủ ngữ, không dấu hỏi
const TRO = ["am", "is", "are", "was", "were", "do", "does", "did", "can", "could", "will", "would"];
const hoiDung = (s) => {
  const m = /\b(?:asked(?: (?:me|us|him|her|them))?|wanted to know|wondered) (what time|how big|what|where|when|why|who|how)\b (\w+)/i.exec(s);
  return !!m && !TRO.includes(mot(m[2])) && !/\?$/.test(s);
};
// Everyday English
const CHEN_NGANG = /^(Hold on\. Can you repeat that, please\?|Sorry for interrupting, but )/;
const TIN_VUI = /^Great news for (us|you)! /, DAP_TIN_VUI = ["Congratulations!", "Great! I can't wait."];
const KHONG_CHAC = /^(I'm not sure about it\.|I doubt it\.)/;
// câu có chỗ trống điền lựa chọn: thay ___ bằng lựa chọn
const dien = (q, o) => q.q.replace("___", o);
const CHECKS = [
  // Unit 7 (ôn): mệnh đề thời gian
  { ng: 1, has: "Which sentence is correct?", right: (q) => { assert.ok(q.o.every((o) => / after /.test(o)), "mọi lựa chọn có mệnh đề after"); return motLuaChon(q, tgHtd); } },
  { ng: 1, has: "As soon as the bus ___ (reach)", right: htdTG },
  // Unit 8 (ôn): trạng từ chỉ tần suất, hiện tại đơn cho sự việc theo lịch
  { ng: 1, has: "", order: "My grandma", right: (q) => { assert.ok(tsDung(q.o.join(" ")), "trạng từ trước động từ thường"); return null; } },
  { ng: 1, has: "It ___ at 3 p.m. tomorrow", right: (q) => { assert.ok(/\btomorrow\b/.test(q.q) && LICH.test(q.q), "sự việc theo lịch, có giờ"); assert.equal(CHU.it, "s3"); return motLuaChon(q, (o) => o === DT.begin[0]); } },
  { ng: 1, has: DUNG, tf4: "We go sometimes", right: (q) => q.o.map(tsDung) },
  // Unit 9 (ôn): quá khứ tiếp diễn
  { ng: 1, has: "While my cousin ___ her room", right: () => qktd("my cousin", "clean") },
  { ng: 1, has: "my sister and I ___ (study)", right: (q) => { assert.ok(/^At half past eight yesterday evening, .+ when the strong wind broke /.test(q.q.replace(DAN_DIEN + " ", "")), "một lúc trong quá khứ, việc chen ngang"); return qktd("my sister and i", "study"); } },
  // Unit 10: giới từ chỉ thời gian, đại từ sở hữu sau of; ngắt lời lịch sự
  { ng: 1, has: "I think robots will cook our meals ___.", right: (q) => motLuaChon(q, (o) => gtDung(dien(q, o))) },
  { ng: 1, has: DUNG, tf4: "We waited for the bus", right: (q) => q.o.map(gtDung) },
  { ng: 1, has: "Nam is a close friend of me", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("of me", "of mine"); assert.ok(!soHuuDung(c) && soHuuDung(dung) && q.x.includes(dung)); return "of me"; } },
  { ng: 1, has: "He is an old friend ___.", right: (q) => { assert.ok(/^My parents know /.test(q.q), "người sở hữu: my parents → their"); return motLuaChon(q, (o) => soHuuDung(dien(q, o)) && o === "of " + SO_HUU.their); } },
  { has: "she is talking very fast and you don't understand", right: (q) => motLuaChon(q, (o) => CHEN_NGANG.test(o) && /^Hold on/.test(o)) },
  { has: "You want to suggest an earlier time.", right: (q) => motLuaChon(q, (o) => CHEN_NGANG.test(o) && /^Sorry for interrupting/.test(o)) },
  // Unit 11: câu tường thuật; tin vui
  { ng: 1, has: "“I am building a robot for the science fair,” said Tom.", right: (q) => motLuaChon(q, (o) => `Tom said that he ${o} a robot for the science fair.` === baoCau("Tom", "I am building a robot for the science fair", { I: "he" })) },
  { ng: 1, has: "“I will finish my science project tomorrow,” Lan said.", right: (q) => motLuaChon(q, (o) => o === baoCau("Lan", "I will finish my science project tomorrow", { I: "she", my: "her" })) },
  { ng: 1, has: "“We are testing a new app,” the students said.", right: (q) => { const r = baoCau("The students", "We are testing a new app", { We: "they" }); return /^The students said that they (\w+ \w+) a new app\.$/.exec(r)[1]; } },
  { ng: 1, has: "Mai said that she is writing a story about robots then.", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("is writing", "was writing"); assert.equal(dung, baoCau("Mai", "I am writing a story about robots now", { I: "she" })); assert.ok(!baoCauDung(c) && baoCauDung(dung) && q.x.includes(dung)); return "is writing"; } },
  { ng: 1, has: "“I have a science test today,” said Minh.", right: (q) => motLuaChon(q, (o) => `Minh said that he had a science test ${o}.` === baoCau("Minh", "I have a science test today", { I: "he" })) },
  { ng: 1, has: "“My sister wants a new laptop,” Nick said.", right: (q) => motLuaChon(q, (o) => `Nick said that ${o} wanted a new laptop.` === baoCau("Nick", "My sister wants a new laptop", { My: "his" })) },
  { ng: 1, has: "", order: "Minh", right: (q) => { const c = q.o.join(" "); assert.equal(c, baoCau("Minh", "We are designing a robot", { We: "they" })); assert.ok(baoCauDung(c)); return null; } },
  // RS8: mỗi ý là một câu nói và câu tường thuật của nó; đúng khi trùng câu tường thuật dựng lại bằng baoCau (lùi thì, đổi đại từ, now → then)
  { ng: 1, has: "Each sentence reports what someone said. Is each report correct?", right: (q) => q.o.map((o) => {
    const m = /^“(.+),” said (Hoa|Nam|Ann|the twins)\. → (.+)$/.exec(o); assert.ok(m, "ý dạng “…,” said X. → …: " + o);
    const ai = m[2] === "the twins" ? "The twins" : m[2], dai = m[2] === "the twins" ? { We: "they" } : { I: { Hoa: "she", Ann: "she", Nam: "he" }[m[2]] };
    return m[3] === baoCau(ai, m[1], dai); }) },
  { has: "I won first prize in the school drawing contest!", right: (q) => motLuaChon(q, (o) => DAP_TIN_VUI.includes(o)) },
  { has: "You want to tell your friend. What should you say?", right: (q) => motLuaChon(q, (o) => TIN_VUI.test(o) && / will sell ice cream next week\.$/.test(o)) },
  { has: "Our class will go to the science museum next Friday.", right: (q) => { assert.ok(/^– Great news, /.test(q.q), "đã báo tin vui"); return motLuaChon(q, (o) => DAP_TIN_VUI.includes(o)); } },
  // Unit 12: câu hỏi tường thuật; tỏ ý không chắc chắn
  { ng: 1, has: "“Where do you live?” the new student asked me.", right: (q) => motLuaChon(q, (o) => `where ${o}` === baoHoi("Where do you live?", { you: "I" })) },
  { ng: 1, has: "“Why are you laughing?” my mum asked me.", right: (q) => motLuaChon(q, (o) => o === `My mum asked me ${baoHoi("Why are you laughing?", { you: "I" })}.`) },
  { ng: 1, has: "My cousin asked me what did I want for my birthday.", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("what did I want", "what I wanted"); assert.equal(dung, `My cousin asked me ${baoHoi("What do you want for your birthday?", { you: "I", your: "my" })}.`); assert.ok(!hoiDung(c.replace("what did I want", "what did I")) && hoiDung(dung) && q.x.includes(dung)); return "what did I want"; } },
  { ng: 1, has: "“What are you making?” Dad asked me.", right: (q) => /^what I (\w+ \w+)$/.exec(baoHoi("What are you making?", { you: "I" }))[1] },
  { ng: 1, has: "", order: "My aunt", right: (q) => { const c = q.o.join(" "); assert.equal(c, `My aunt asked me ${baoHoi("What time does the film start?", {})}.`, "câu hỏi tường thuật"); assert.ok(hoiDung(c)); return null; } },
  { ng: 1, has: DUNG, tf4: "She asked me where", right: (q) => q.o.map(hoiDung) },
  { has: "Do you think people will build cities under the sea one day?", right: (q) => motLuaChon(q, (o) => KHONG_CHAC.test(o)) },
  { has: "You think it won't rain because the sky is very clear today.", right: (q) => motLuaChon(q, (o) => KHONG_CHAC.test(o) && /^I doubt it/.test(o)) },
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
// bộ tính ngữ pháp bắt được câu cố ý viết sai
assert.ok(!tgHtd("I'll call you after I finished it.") && tgHtd("I'll call you after I finish it."), "tgHtd");
assert.ok(!gtDung("The film starts on 8 p.m.") && gtDung("The film starts at 8 p.m.") && !gtDung("We stayed there in two days.") && gtDung("We will be there in two days."), "gtDung");
assert.ok(!soHuuDung("Lan is a cousin of her.") && soHuuDung("Lan is a cousin of hers."), "soHuuDung");
assert.ok(!baoCauDung("He said that he is tired now.") && baoCauDung("He said that he was tired then.") && !baoCauDung("She said that she will come tomorrow."), "baoCauDung");
assert.ok(!hoiDung("He asked me where did I live.") && hoiDung("He asked me where I lived.") && !hoiDung("She wondered why was he late."), "hoiDung");
assert.equal(baoCau("Ann", "I am watching a film here now", { I: "she" }), "Ann said that she was watching a film there then.", "baoCau");
assert.equal(baoHoi("Where does your brother work?", { your: "my" }), "where my brother worked", "baoHoi");
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 7: ["endangered", "participated", "residents", "wildlife", "release", "harm"],
  8: ["addicted", "dollar store", "items", "advertisement", "well-lit"],
  9: ["richter scale", "shake", "lightning", "frightened", "fortunately", "broadcast"],
  10: ["video conference", "emojis", "webcam", "telepathy", "holography", "social network", "voice message", "carrier pigeon", "language barrier", "instantly"],
  11: ["invented", "experiment", "attendance", "contact lenses", "feedback", "breakout rooms", "platform", "fingerprint", "epidemic"],
  12: ["telescope", "aliens", "crater", "rocket", "gravity", "ufo", "habitable", "creatures", "possibility", "promising", "commander", "opposed"] };
// chữ tìm trong trang của Unit, Glossary (chữ OCR mất “carrier” ở tr. 110 và Glossary tr. 138: tìm theo “pigeon”)
const GOC = { participated: "participate", residents: "resident", items: "item", "richter scale": "richter", "carrier pigeon": "pigeon", emojis: "emoji", invented: "invent",
  "contact lenses": "contact lens", "breakout rooms": "breakout room", aliens: "alien", creatures: "creature", opposed: "oppose" };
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
   Cùng hiện: mọi cặp câu của kho (đề ngẫu nhiên rút câu của mọi ô; đề “Ôn chủ đề” rút 10 câu của một chủ đề), trừ câu của hai đoạn đọc
   khác nhau (đáp án Reading chỉ dò ở câu cùng đoạn). Chữ cần dò của đáp án (lựa chọn đúng, đáp án điền), so cả từ, bỏ đuôi -s, -ed, -ing
   (Rút ra N25b, N10): đáp án một từ ngữ pháp (NGU_PHAP: giới từ, trợ động từ, từ nối…) thì cụm gồm đáp án và chữ ngay sau chỗ trống
   (Rút ra N9-ck1-ta); đáp án một từ khác thì từ đó; đáp án 2–3 từ thì cả cụm; đáp án là câu thì các chuỗi 3 từ liền nhau không có ở lựa
   chọn sai nào; đáp án câu Pronunciation thì chỉ dò ở câu Pronunciation khác và phiên âm của nó ở lời giải câu khác. Chữ của câu kia: đề
   bài, đáp án, lời giải, các ý của câu đúng/sai, mảnh của câu sắp xếp, đoạn đọc (khác đoạn của câu này); lựa chọn sai của câu trắc nghiệm
   không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống (Rút ra N12). Đề “Ôn chủ đề”
   Pronunciation, Reading, Unit 7–9 rút chung câu của kho cuối kì I, giữa kì II: dò thêm mọi cặp câu cùng chủ đề có ít nhất một câu của kho
   này (DA_XEM_CHU_DE). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "although though however until till always usually often sometimes rarely").split(" "));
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
    // (trừ câu hội thoại có chỗ trống là cả lời đáp: lời đáp nhắc lại chữ của câu hỏi, như các lựa chọn sai; không tính động từ trong ngoặc
    // và lời nói trực tiếp “…” của câu tường thuật: đó là dữ kiện để đổi)
    if (/___/.test(q.q) && !/– ___/.test(q.q) && q.topic !== "Reading" && q.topic !== "Pronunciation" && tenCau(q) && ten.has(q)) {
      const de = new Set(tu(q.q.replace(/\([^)]*\)/g, " ").replace(/“[^”]*”/g, " ")).map(goc1));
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
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia)
const DA_XEM = [];
assert.deepEqual(lo.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề” Pronunciation, Reading, Unit 7–9: câu cùng chủ đề của kho cuối kì I, giữa kì II; không trùng đáp án; dò lộ mọi cặp có ít
// nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenTruoc.get(q);
const CHU_DE_CHUNG = ["Pronunciation", "Reading", 7, 8, 9].map((u) => (typeof u === "number" ? `Unit ${u} · ${UNITS[u]}` : u));
const truocCD = TRUOC.map((x) => x.q).filter((q) => CHU_DE_CHUNG.includes(q.topic));
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; truocCD.filter((o) => o.topic === q.topic).forEach((o) => assert.ok(goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenTruoc.get(o)} cùng chủ đề`)); });
}
const loCD = CHU_DE_CHUNG.flatMap((t) => doLo(kho.concat(truocCD).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), t === "Reading")).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của kho cuối kì I, giữa kì II (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
const DA_XEM_CHU_DE = [];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho cuối kì I, giữa kì II đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("Earth is the only ___ planet"), e = cauCua("In the story, strange ___ with three eyes");
  const gia = Object.assign({}, e, { x: e.x + " They live on a habitable planet." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: habitabl$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const f = kho.find((q) => q.o && q.o[0] === "blog"), g = kho.find((q) => q.o && q.o[0] === "speed");
  const gia3 = Object.assign({}, g, { x: g.x + " Blog /blɒɡ/ has /bl/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("What does Linh's machine do when the soil is too dry?"), tr = truocCD.find((q) => q.topic === "Reading");
  const gia4 = Object.assign({}, tr, { x: tr.x + " She waters the plants every day." });
  PSG_TRUOC.set(gia4, PSG_TRUOC.get(tr));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: it water the$|: water the plant$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 7, 9 (7-ta.js, 9-ta.js) và kho Tiếng Anh 8 cuối kì I, giữa kì II ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I, giữa
   kì II: không có chuỗi 6 từ của đề bài trùng đề bài câu nào (lời giao việc của nhóm lớp 8 cuối năm). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the correct sentence with the same meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "Which word has the sound", "Choose the word with a different stress pattern.", "Which sentence is correct?", "What should you say?", "What is the best answer?",
  "What can we learn from the text?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta79 = BANKS.filter((b) => b.file === "7-ta.js" || b.file === "9-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta79.concat(TRUOC.map(({ q, b }) => ({ id: tenTruoc.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 7-ta.js, 9-ta.js, kho cuối kì I, giữa kì II:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 7, 9 hay kho Tiếng Anh 8 cuối kì I, giữa kì II");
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
  const f8 = SACH.find((f) => /lop-8[\\/]tieng-anh-8[\\/]/.test(f));
  assert.ok(f8, "OnUp-Book có Tiếng Anh 8");
  const raw = fs.readFileSync(f8, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 7 tr. 72, Unit 8 tr. 82, Unit 9 tr. 92, Review 3 tr. 102, Unit 10 tr. 104, Unit 11 tr. 114, Unit 12
  // tr. 124, Review 4 tr. 134, Glossary tr. 136), Glossary tr. 136–139 (chữ OCR của trang này lẫn cột, nên tính cả trang)
  const BAT_DAU = { 7: 72, 8: 82, 9: 92, 10: 104, 11: 114, 12: 124, 13: 134 }, HET_REVIEW4 = 136, GLOSSARY = [136, 137, 138, 139].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f8), "README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    let s = ""; for (let k = BAT_DAU[u]; k < BAT_DAU[+u + 1]; k++) s += trang[k] || "";
    assert.ok(s.replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 102 | page-104 | Review 3 |") && mucLuc.includes("| 134 | page-136 | Review 4 |"), "mục lục ghi Review 3, trang in 102; Review 4, trang in 134");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6, 7 (hai tập mỗi lớp 4–6) và các trang lớp 8 đến hết Unit N, cộng
  // Glossary; câu Pronunciation, Reading đến hết Review 4. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = [];
  const META = "clause clauses noun nouns verb verbs adjective adjectives adverb adverbs syllable syllables stressed pronounced letters letter base form plural subject continuous possessive pronoun pronouns reported tense statement".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[4567][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW4) }; [7, 8, 9, 10, 11, 12].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1])));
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
  const khac = BANKS.filter((b) => !/^ta8-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA8 CK2 OK");
