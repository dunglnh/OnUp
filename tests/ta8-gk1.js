// Kiểm tra ngân hàng Tiếng Anh 8 giữa kì I của Phiên N8-gk1-ta (data/banks/8-ta.js, ta8-gk1-*), theo mẫu tests/ta8-ck1.js, tests/ta9-gk1.js,
// tests/ta7-gk1.js và các ý chung của nhóm “Trước 31/12/2026: lớp 8, giữa kì I” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 1–3 (tên theo Contents), Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị, và phiên âm của từ điển CMU (cmusphinx/cmudict, chép vào
//   CMU): âm hỏi phải là âm của Unit 1–3 trong Book map (tr. 5: /ʊ/, /uː/ của Unit 1, /ə/, /ɪ/ của Unit 2, /ʊə/, /ɔɪ/ của Unit 3; Book map
//   Units 1–3 không dạy trọng âm), mỗi âm có ít nhất một câu hỏi; câu “có âm”, câu “chữ … đọc là” (chữ đó có đúng một chỗ, âm chỉ ở chỗ
//   đó): đúng một lựa chọn hợp, theo IPA và theo CMU; lời giải ghi phiên âm của đáp án; mỗi câu một bộ từ riêng, không dùng lại từ của câu
//   Pronunciation nào trong data/banks/8-ta.js (đề “Ôn chủ đề” rút chung câu của bốn kho Tiếng Anh 8), từ của bài luyện âm (A Closer Look 1
//   của Unit 1–3) và Review 1 của sách (SACH_AM);
// - Unit 1 (tr. 11): động từ chỉ sự yêu thích chỉ đi với V-ing (CHI_ING: dislike, enjoy, detest, fancy) hay đi được với cả V-ing và to V
//   (CA_HAI: love, like, hate, prefer), sau be into, keen on, interested in là V-ing; mỗi câu một động từ, một cụm, không trùng động từ mà
//   lời giải của kho cuối kì I đã nêu luật (enjoy, detest, dislike, fancy, hate, crazy about, would like); nhận lời mời (Communication tr. 12);
// - Unit 2 (tr. 21): so sánh hơn của trạng từ theo bảng SSA (more carefully; late → later, soon → sooner, long → longer; well → better,
//   much → more, little → less), cần trạng từ, không dùng tính từ (TINH_TU: more quiet là sai; ssThan chấm câu tìm lỗi, câu sắp xếp, câu
//   đúng/sai 4 ý); mỗi câu một trạng từ; khen (mọi lựa chọn là lời khen, chỉ một hợp chi tiết của lời đáp), đáp lời khen (lời đáp khiêm tốn
//   KHIEM_TON, vì người khen nói lại “I mean it”) (Communication tr. 22);
// - Unit 3 (tr. 31): câu đơn (một mệnh đề), câu ghép (hai mệnh đề nối bằng “, and / but / or / so / for” hay “; however, / therefore, /
//   otherwise,”), or nối hai lựa chọn, for nêu lí do (LY_DO), gộp hai câu thành câu đơn hay câu ghép theo quan hệ ý (QUAN); lời đề nghị
//   Can / Could you …, please? (lời đáp Here you are: nhờ đưa ngay một vật) và đáp lời đề nghị (Communication tr. 32);
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa chọn là các
//   phần của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của Unit rút 2 câu,
// nên mỗi đề cố định và phần câu riêng có ở ô đó đúng một câu ngữ pháp và một câu khác (từ vựng hay Everyday English); đáp án một từ của
// các câu ngữ pháp cùng ô khác nhau (Rút ra N9-gk1-ta, N7-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận, theo thứ tự chủ đề), Reading (mỗi đề một đoạn, câu riêng một đoạn;
// đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở
// không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; đề bài không trùng, không gần trùng câu
// của data/banks/7-ta.js, 9-ta.js và các kho Tiếng Anh 8 khác; với kho cuối kì I (ta8-ck1-*, cùng chữ chủ đề Unit 1–3): không trùng đáp
// án, không chuỗi 6 từ nào của đề bài trùng; note ghi Units 1–3, không câu nghe, không nói đề chung của Sở (lớp 8 không thuộc Thông tư
// 89/2026), ba mã gắn vào gk1-l8, rút thử 400 lần và với lịch sử đã làm hết từng đề, dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên, đề
// “Ôn chủ đề”) và với câu cùng chủ đề của các kho Tiếng Anh 8 khác (Unit 1–3 với kho cuối kì I; Pronunciation, Reading với cả ba kho).
// DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE (ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay).
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn (ảnh page-N là trang in N − 2); từ của đáp án câu từ
// vựng có trong trang của đúng Unit (cộng Glossary Units 1–3, tr. 136); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5,
// 6, 7 và các trang lớp 8 đến hết Unit N, cộng Glossary Units 1–3; câu Pronunciation, Reading đến hết Review 1; tên riêng ở TEN, chữ gọi
// tên phần của câu ở META); mọi trường chữ (cả đoạn đọc; trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng
// chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng;
// DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/ta8-gk1.js → in TA8 GK1 OK.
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
const S = { de1: "ta8-gk1-de1", de2: "ta8-gk1-de2", pool: "ta8-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "8-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 1–3/.test(b.note), b.id + ": note ghi phạm vi Units 1–3");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 8 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta8-gk1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l8");
  assert.ok(gk1 && gk1.grades.includes(8), "có kì thi gk1-l8 của khối 8");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l8 gắn " + id));
  assert.ok(/Tiếng Anh: Units 1–3\./.test(gk1.scope), "phạm vi Tiếng Anh của gk1-l8: Units 1–3");
}
// các kho Tiếng Anh 8 khác cùng file: kho cuối kì I cùng chữ chủ đề Unit 1–3; Pronunciation, Reading chung với cả ba kho (đề “Ôn chủ đề”)
const KHAC8 = BANKS.filter((b) => /^ta8-/.test(b.id) && !/^ta8-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
const CK1 = KHAC8.filter(({ b }) => /^ta8-ck1-/.test(b.id));
assert.ok(CK1.length >= 75 && KHAC8.length >= 3 * 75, "có các kho Tiếng Anh 8 cuối kì I, giữa kì II, cuối năm");
const tenKhac = new Map(), PSG_KHAC = new Map();
KHAC8.forEach(({ q, b }) => { tenKhac.set(q, b.id.replace("ta8-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_KHAC.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 1: "Leisure Time", 2: "Life in the Countryside", 3: "Teenagers" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Reading"]), "chủ đề: Pronunciation, Unit 1–3 theo Contents, Reading");
assert.ok(Object.keys(UNITS).every((u) => CK1.some(({ q }) => q.topic === `Unit ${u} · ${UNITS[u]}`)), "chữ chủ đề Unit 1–3 cùng chữ với kho cuối kì I");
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
// chủ đề đủ câu để ôn riêng (Quy định chung của các phiên N): mỗi chủ đề của ma trận cùng các kho Tiếng Anh 8 khác có ít nhất 10 câu chấm tự động
TOPICS.forEach((t) => assert.ok(kho.concat(KHAC8.map((x) => x.q)).filter((q) => q.topic === t && q.type !== "essay").length >= 10, `chủ đề ${t}: dưới 10 câu chấm tự động`));
// Reading: mỗi đề cố định một đoạn, câu riêng một đoạn; mỗi đoạn 3 câu mức 1-2-3 (mc, tf4, mc) đứng liền nhau; câu khác không có đoạn đọc
assert.ok(kho.filter((q) => q.topic === "Reading").every((q) => q.p) && kho.filter((q) => q.topic !== "Reading").every((q) => !q.p), "chỉ câu Reading có đoạn đọc");
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(new Set(kho.filter((q) => q.topic === "Reading" && q.src === id).map((q) => q.p)).size, 1, id + ": 1 đoạn đọc"));
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu mức 1-2-3");
  assert.deepEqual(qs.map((q) => q.type), ["mc", "tf4", "mc"], "đoạn " + id + ": câu hỏi chi tiết, đúng/sai 4 ý, câu suy luận");
  assert.equal(ps.title, "Read the text. Then answer the questions.", "lời dặn của đoạn " + id);
  const w = ps.text.split(/\s+/).length;
  assert.ok(w >= 120 && w <= 200, `đoạn ${id}: ${w} từ (bài đọc của đề THCS: khoảng 120–200 từ)`);
  assert.ok(![...PSG_KHAC.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho Tiếng Anh 8 khác`);
});

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.filter((q) => q.type === t).length >= 3, "có ít nhất 3 câu dạng " + t));
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, GAN = /^Choose the sentence closest in meaning: “([^”]+)”$/;
const DUNG = "Is each sentence grammatically correct?";
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => GAN.test(q.q)).length >= 3, "có câu chọn câu đồng nghĩa (viết lại câu)");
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
// câu sắp xếp: lời dặn, mảnh đầu viết hoa, mảnh cuối có dấu chấm, các mảnh khác viết thường, lời giải ghi lại cả câu
kho.filter((q) => q.type === "order").forEach((q) => {
  assert.equal(q.q, "Put the words in the correct order.", "lời dặn câu sắp xếp: " + ten.get(q));
  assert.ok(q.o.length >= 4, "câu sắp xếp có ít nhất 4 mảnh: " + ten.get(q));
  assert.ok(/^[A-Z]/.test(q.o[0]) && q.o.slice(1).every((o) => /^[a-z]/.test(o)), "chỉ mảnh đầu viết hoa: " + ten.get(q));
  assert.ok(/\.$/.test(q.o[q.o.length - 1]) && q.o.slice(0, -1).every((o) => !/[.?!]$/.test(o)), "chỉ mảnh cuối có dấu chấm: " + ten.get(q));
  assert.ok(q.x.includes(q.o.join(" ")), "lời giải ghi lại cả câu: " + ten.get(q));
});
// câu tìm lỗi sai: các lựa chọn là các phần của câu trong ngoặc
kho.filter((q) => LOI.test(q.q)).forEach((q) => { const c = LOI.exec(q.q)[1]; q.o.forEach((o) => assert.ok(c.includes(o), `“${o}” không phải phần của câu: ` + ten.get(q))); });
// câu điền: lời dặn (dạng của động từ; dạng so sánh hơn của trạng từ), từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(/^Write the (correct form of the verb|comparative form of the adverb) in brackets\. /.test(q.q), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo phiên âm ---------- */
// Âm trong Book map (tr. 5): Unit 1 /ʊ/, /uː/; Unit 2 /ə/, /ɪ/; Unit 3 /ʊə/, /ɔɪ/. Câu Hiểu hỏi chỗ chữ không khớp âm (e đọc /ɪ/, ur đọc
// /ʊə/, u đọc /ʊ/; Rút ra N7-ck1-ta).
const AM = ["ʊ", "uː", "ə", "ɪ", "ʊə", "ɔɪ"];
// phiên âm Anh – Anh (Cambridge, Oxford); không dùng từ đọc khác nguyên âm giữa Anh – Anh và Anh – Mỹ làm đáp án (Rút ra N9-gk1-ta)
const IPA = { fruit: "fruːt", front: "frʌnt", fresh: "freʃ", free: "friː", point: "pɔɪnt", paint: "peɪnt", pond: "pɒnd", pink: "pɪŋk",
  relax: "rɪˈlæks", desk: "desk", he: "hiː", they: "ðeɪ", look: "lʊk", lake: "leɪk", lock: "lɒk", luck: "lʌk", sofa: "ˈsəʊfə", sun: "sʌn",
  sing: "sɪŋ", sand: "sænd", security: "sɪˈkjʊərəti", turn: "tɜːn", hurry: "ˈhʌri", nurse: "nɜːs", gift: "ɡɪft", gold: "ɡəʊld", great: "ɡreɪt",
  girl: "ɡɜːl", plural: "ˈplʊərəl", player: "ˈpleɪə", planet: "ˈplænɪt", plastic: "ˈplæstɪk", full: "fʊl", fun: "fʌn", huge: "hjuːdʒ", lucky: "ˈlʌki" };
// phiên âm của từ điển CMU (cmusphinx/cmudict, cmudict.dict; Anh – Mỹ, ARPAbet): âm hỏi phải có ở đúng đáp án theo cả hai phiên âm
const CMU = { fruit: "F R UW1 T", front: "F R AH1 N T", fresh: "F R EH1 SH", free: "F R IY1", point: "P OY1 N T", paint: "P EY1 N T", pond: "P AA1 N D",
  pink: "P IH1 NG K", relax: "R IH0 L AE1 K S", desk: "D EH1 S K", he: "HH IY1", they: "DH EY1", look: "L UH1 K", lake: "L EY1 K", lock: "L AA1 K",
  luck: "L AH1 K", sofa: "S OW1 F AH0", sun: "S AH1 N", sing: "S IH1 NG", sand: "S AE1 N D", security: "S IH0 K Y UH1 R AH0 T IY0", turn: "T ER1 N",
  hurry: "HH ER1 IY0", nurse: "N ER1 S", gift: "G IH1 F T", gold: "G OW1 L D", great: "G R EY1 T", girl: "G ER1 L", plural: "P L UH1 R AH0 L",
  player: "P L EY1 ER0", planet: "P L AE1 N AH0 T", plastic: "P L AE1 S T IH0 K", full: "F UH1 L", fun: "F AH1 N", huge: "HH Y UW1 JH", lucky: "L AH1 K IY0" };
const CMU_AM = { "uː": /\bUW\d/, "ʊ": /\bUH\d(?! R\b)/, "ʊə": /\bUH\d R\b/, "ɔɪ": /\bOY\d/, "ɪ": /\bIH\d/, "ə": /\b(AH0|ER0)\b/ };
// từ của bài luyện âm A Closer Look 1 (tr. 10, 20, 30) và câu Pronunciation của Review 1 (tr. 38): không dùng lại
const SACH_AM = ("cook group push june school would woman move books pool cool football drew puddings soup sugar cartoon wolf " +
  "activity hospitable garden picturesque collect pick village harvest busy cottage water farmers hard-working picking orchard gather milk pasta " +
  "boy tourist toy ensure avoid choice sure tournament noisy curious joined tour enjoyable voices mature annoy " +
  "good foot rude truth put buffalo shortage insure picture surely doing join").split(" ");
const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
// phiên âm đáp án câu Pronunciation của các kho Tiếng Anh 8 khác (đọc trong lời giải của câu đó: “<Từ> /…/”), để dò lộ ở đề “Ôn chủ đề”
const IPA_KHAC = {};
KHAC8.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => { const m = new RegExp("\\b" + q.o[0] + " /([^/]+)/", "i").exec(q.x); assert.ok(m, "lời giải câu Pronunciation của kho khác ghi phiên âm của đáp án: " + tenKhac.get(q)); IPA_KHAC[q.o[0]] = m[1]; });
let n = 0;
const tuPhatAm = new Map();
kho.concat(KHAC8.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenKhac.get(q);
  assert.ok(!tuPhatAm.has(o.toLowerCase()), `từ “${o}” đã dùng ở ${tuPhatAm.get(o.toLowerCase())}, ${at}: mỗi câu phát âm một bộ từ riêng (cả các kho Tiếng Anh 8 khác)`); tuPhatAm.set(o.toLowerCase(), at);
}));
const daHoi = new Set();
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o] && CMU[o], "chưa có phiên âm IPA, CMU của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 1 của sách: ` + ten.get(q)); });
  const am = q.o.map((o) => tachAm(IPA[o]));
  let dung, hoi;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) { hoi = /\/([^/]+)\//.exec(q.q)[1]; dung = q.o.filter((o, i) => am[i].includes(hoi)); }
  else if (/^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.test(q.q)) {
    const [, chu, a] = /^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.exec(q.q); hoi = a;
    q.o.forEach((o) => assert.equal(o.toLowerCase().split(chu).length, 2, `“${o}” có đúng một chỗ chữ ${chu}: ` + ten.get(q)));
    dung = q.o.filter((o, i) => am[i].includes(hoi));
    if (dung.length === 1) assert.equal(am[q.o.indexOf(dung[0])].filter((x) => x === hoi).length, 1, "âm /" + hoi + "/ chỉ có ở chỗ chữ " + chu + ": " + ten.get(q));
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.ok(AM.includes(hoi), `âm /${hoi}/ không có trong Book map Unit 1–3: ` + ten.get(q));
  daHoi.add(hoi);
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.deepEqual(q.o.filter((o) => CMU_AM[hoi].test(CMU[o])), [q.o[0]], "theo từ điển CMU, âm /" + hoi + "/ không chỉ có ở đáp án: " + ten.get(q));
  assert.ok(q.x.replace(/[ˈˌ]/g, "").includes("/" + IPA[q.o[0]].replace(/[ˈˌ]/g, "") + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
  // lời giải chỉ nói đến từ của chính câu này
  Object.keys(IPA).filter((w) => new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.ok(q.o.includes(w), `lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  n++;
});
assert.deepEqual(AM.filter((a) => !daHoi.has(a)), [], "mỗi âm của Book map Unit 1–3 có ít nhất một câu hỏi");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase().replace(/[’]/g, "'");
// động từ: nguyên mẫu → [ngôi thứ ba số ít, quá khứ, V-ing]
const DT = { dance: ["dances", "danced", "dancing"], go: ["goes", "went", "going"], stay: ["stays", "stayed", "staying"], grow: ["grows", "grew", "growing"],
  walk: ["walks", "walked", "walking"], make: ["makes", "made", "making"], read: ["reads", "read", "reading"], play: ["plays", "played", "playing"],
  watch: ["watches", "watched", "watching"], cook: ["cooks", "cooked", "cooking"], sing: ["sings", "sang", "singing"], bake: ["bakes", "baked", "baking"], take: ["takes", "took", "taking"],
  fix: ["fixes", "fixed", "fixing"], travel: ["travels", "travelled", "travelling"], learn: ["learns", "learned", "learning"] };
const DANG = new Map();
Object.entries(DT).forEach(([v, [s3, qk, ing]]) => { DANG.set(v, [v, "base"]); DANG.set(s3, [v, "s3"]); if (!DANG.has(qk)) DANG.set(qk, [v, "past"]); DANG.set(ing, [v, "ing"]); });
// Unit 1 (tr. 11): động từ chỉ sự yêu thích chỉ đi với V-ing, hay đi được với cả V-ing và to V; giới từ + V-ing
const CHI_ING = ["dislike", "enjoy", "detest", "fancy"], CA_HAI = ["love", "like", "hate", "prefer"];
const gocThich = (w) => { const g = [w, w.replace(/ies$/, "y"), w.replace(/s$/, ""), w.replace(/d$/, ""), w.replace(/ed$/, "")]; return CHI_ING.concat(CA_HAI).find((v) => g.includes(v)); };
const thichDung = (s) => {
  const w = mot(s).replace(/[^a-z' -]+/g, " ").split(/\s+/).filter(Boolean);
  return w.every((x, i) => {
    const v = gocThich(x), sau = w[i + 1] || "";
    if (v && !(x === "like" && w[i - 1] === "would")) {
      if (sau === "to") return CA_HAI.includes(v) && DANG.has(w[i + 2]) && DANG.get(w[i + 2])[1] === "base";
      if (DANG.has(sau)) return DANG.get(sau)[1] === "ing";
    }
    if (["about", "of", "in", "on", "into"].includes(x) && DANG.has(sau)) return DANG.get(sau)[1] === "ing";
    return true;
  });
};
// nhận lời mời (Communication, tr. 12)
const NHAN_LOI = /^(Yes, I'd love to\.|That's great\. Thanks\.|Sounds great!)$/;
const nhanLoi = (q) => { const d = q.o.filter((o) => NHAN_LOI.test(o)); assert.equal(d.length, 1, "đúng một lời nhận lời mời: " + ten.get(q)); return d[0]; };
// Unit 2 (tr. 21): so sánh hơn của trạng từ; tính từ không thay được trạng từ
const SSA = { well: "better", badly: "worse", much: "more", little: "less", late: "later", high: "higher", soon: "sooner", long: "longer", fast: "faster",
  hard: "harder", early: "earlier", carefully: "more carefully", frequently: "more frequently", quietly: "more quietly", slowly: "more slowly", quickly: "more quickly" };
const SS = Object.values(SSA), TINH_TU = { quiet: "quietly" };
// câu có so sánh hơn của trạng từ: hai chữ đứng trước than: “… more than”, “… less than” (much → more, little → less); “more X than” thì
// more X phải là dạng trong bảng; “Xer than” thì Xer phải là dạng trong bảng (không có more soon, more much, more quiet, littler)
const ssThan = (s) => { const m = /\b([a-z']+) ([a-z']+) than\b/.exec(mot(s)); if (!m) return true; const [, a, b] = m;
  if (b === "more" || b === "less") return a !== "more";
  if (a === "more") return SS.includes("more " + b);
  return !/er$/.test(b) || SS.includes(b); };
const KHEN = /^What an? [a-z ]+!$/, DAP_KHEN = /^(Oh, )?(thank you|thanks)\b/i, KHIEM_TON = /\bnot that good\b/;
// Unit 3 (tr. 31): câu ghép: hai mệnh đề độc lập nối bằng liên từ (for, and, but, or, so) sau dấu phẩy, hay trạng từ liên kết (however,
// therefore, otherwise) sau dấu chấm phẩy; câu đơn: một mệnh đề (không câu ghép, không mệnh đề phụ)
const ghep = (s) => /, (and|but|or|so|for) /.test(s) || /; (however|therefore|otherwise), /.test(s);
const cauDon = (s) => !ghep(s) && !/\b(because|when|while|if|unless)\b/i.test(s);
const QUAN = { "tương phản": ["but", "however"], "kết quả": ["so", "therefore"], "nếu không": ["or", "otherwise"], "lựa chọn": ["or", null], "lí do": ["for", null] };
// vế sau là lí do của vế trước (đọc tay)
const LY_DO = { "Nam put on his coat": "it was very cold outside" };
const DE_NGHI = /^(Could|Can) you [a-z]+ .+, please\?$/, DAP_DE_NGHI = /^(Certainly|Sure|Of course)\.$/;
const CHECKS = [
  // Unit 1: mỗi câu một động từ, một cụm chỉ sự yêu thích (like, love, prefer; be into, keen on, interested in), không trùng động từ mà lời
  // giải của kho cuối kì I đã nêu luật (enjoy, detest, dislike, fancy, hate, crazy about, would like; lượt rà độc lập của Phiên N8-gk1-ta)
  { ng: 1, has: "My cousins like ___ (bake)", right: (q) => { assert.ok(CA_HAI.includes(gocThich(/(\w+) ___/.exec(q.q)[1])), "động từ đi được với cả V-ing và to V"); assert.deepEqual(q.ans, [DT.bake[2], "to bake"], "nhận cả hai cách viết"); return DT.bake[2]; } },
  { has: "Would you like to play chess with me", right: nhanLoi },
  { ng: 1, has: "My brother is keen on fix", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("keen on fix", "keen on " + DT.fix[2]); assert.ok(!thichDung(c) && thichDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "keen on fix"; } },
  { ng: 1, has: "My little sister loves ___ to music", right: (q) => { const d = q.o.filter((o) => thichDung(q.q.replace("___", o))); assert.equal(d.length, 1, "đúng một lựa chọn đúng luật"); return d[0]; } },
  { ng: 1, has: "", order: "Our family", right: (q) => { const c = q.o.join(" "); assert.ok(thichDung(c) && /\bprefers to travel\b/.test(c), "prefer + to V đúng luật"); return null; } },
  { has: "Would you like to watch the football match", right: (q) => { assert.ok(/What time should I come\?/.test(q.q), "lời sau hỏi giờ: đã nhận lời"); return nhanLoi(q); } },
  { ng: 1, has: "Nam thinks taking photos is boring", right: (q) => { const d = q.o.filter((o) => thichDung(o) && /\bisn't into\b/.test(o)); assert.equal(d.length, 1, "đúng một câu cùng nghĩa (không thích), đúng luật"); return d[0]; } },
  { ng: 1, has: "My sister is interested in learn", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("interested in learn", "interested in " + DT.learn[2]); assert.ok(!thichDung(c) && thichDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "interested in learn"; } },
  // Unit 2: mỗi câu một trạng từ (well, late, little; carefully, quietly; soon, much, long); khen, đáp lời khen
  { ng: 1, has: "my grandma sleeps ___ (well)", right: (q) => SSA[/\((\w+)\)/.exec(q.q)[1]] },
  { has: "Thanks! I made it from an old T-shirt.", right: (q) => { q.o.forEach((o) => assert.ok(KHEN.test(o), "mọi lựa chọn là lời khen: " + o)); const d = q.o.filter((o) => /\b(bag|hat|dress|scarf)\b/.test(o)); assert.equal(d.length, 1, "chỉ một thứ làm được từ áo phông cũ"); return d[0]; } },
  { ng: 1, has: "", order: "My grandmother", right: (q) => { const c = q.o.join(" "); assert.ok(ssThan(c) && c.includes(" " + SSA.carefully + " than "), "so sánh hơn của trạng từ dài: more + trạng từ"); return null; } },
  { ng: 1, has: "the sun goes down ___ than in winter", right: (q) => { assert.deepEqual(q.o.filter((o) => SS.includes(o)), [SSA.late], "đúng một dạng so sánh hơn trong bảng"); return SSA.late; } },
  { ng: 1, has: "more quiet than their parents", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("more quiet than", SSA[TINH_TU.quiet] + " than"); assert.ok(!ssThan(c) && ssThan(dung) && q.x.includes(dung), "cần trạng từ; câu sửa có trong lời giải"); return "more quiet"; } },
  { has: "You sing really well, Mai!", right: (q) => { assert.ok(/I mean it\./.test(q.q), "người khen nói lại: người được khen đã khiêm tốn"); q.o.forEach((o) => assert.ok(DAP_KHEN.test(o), "mọi lựa chọn mở đầu bằng lời cảm ơn: " + o)); const d = q.o.filter((o) => KHIEM_TON.test(o)); assert.equal(d.length, 1, "đúng một lời đáp khiêm tốn"); return d[0]; } },
  { ng: 1, has: "she uses her car ___ (little)", right: (q) => SSA[/\((\w+)\)/.exec(q.q)[1]] },
  { ng: 1, has: DUNG, tf4: "The rain stopped", right: (q) => q.o.map(ssThan) },
  // Unit 3: câu đơn, câu ghép; or (lựa chọn), for (lí do), so (kết quả); đề nghị, đáp lời đề nghị
  { ng: 1, has: "Which sentence is a simple sentence?", right: (q) => { const d = q.o.filter(cauDon); assert.equal(d.length, 1, "đúng một câu đơn"); return d[0]; } },
  { has: "Could you turn down the music, please?", right: (q) => { const d = q.o.filter((o) => DAP_DE_NGHI.test(o)); assert.equal(d.length, 1, "đúng một lời nhận lời đề nghị"); return d[0]; } },
  { ng: 1, has: "", order: "My cousin", right: (q) => { const c = q.o.join(" "); assert.ok(ghep(c) && /, and she /.test(c), "câu ghép: hai mệnh đề nối bằng and"); return null; } },
  { ng: 1, has: "Which sentence gives a choice between two things?", right: (q) => { const d = q.o.filter((o) => ghep(o) && o.includes(", " + QUAN["lựa chọn"][0] + " ")); assert.equal(d.length, 1, "đúng một câu ghép nối hai lựa chọn bằng or"); return d[0]; } },
  { ng: 1, has: "Nam put on his coat, ___ it was very cold outside.", right: (q) => { const [a, b] = q.q.replace(/\.$/, "").split(", ___ "); assert.equal(LY_DO[a], b, "vế sau là lí do của vế trước (bảng LY_DO)"); return QUAN["lí do"][0]; } },
  { has: "Sure. Here you are.", right: (q) => { assert.ok(q.o.every((o) => /, please\?$/.test(o)), "mọi lựa chọn là câu hỏi lịch sự"); const d = q.o.filter((o) => DE_NGHI.test(o) && /^(Could|Can) you (pass|give|hand) me\b/.test(o)); assert.equal(d.length, 1, "đúng một lời nhờ đưa ngay một vật (Here you are)"); return d[0]; } },
  { ng: 1, has: "Phong joined the science club. His best friend joined it too.", right: (q) => {
    const m = /^(\w+) joined the (.+)\. His best friend joined it too\.$/.exec(GAN.exec(q.q)[1]), want = `${m[1]} and his best friend joined the ${m[2]}.`;
    assert.ok(cauDon(want), "hai người cùng làm một việc: gộp thành câu đơn có chủ ngữ ghép"); return want;
  } },
  { ng: 1, has: "Minh has a lot of homework tonight. He can't go", right: (q) => {
    const [a, b] = GAN.exec(q.q)[1].split(/(?<=\.) /), want = `${a.replace(/\.$/, "")}, ${QUAN["kết quả"][0]} ${b.replace(/^He /, "he ")}`;
    assert.ok(ghep(want), "vế sau là kết quả của vế trước: câu ghép với so"); return want;
  } }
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
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 1: ["recipes", "comedy", "mental", "creativity", "ingredients", "contest", "occasions", "physical", "memory", "relatives", "paper flowers", "save money", "patient"],
  2: ["cattle", "poultry", "cultivate", "paddy fields", "vast", "unloaded", "surrounded", "dry", "peaceful", "herd"],
  3: ["log on", "talkative", "mature", "participate", "social media", "peers", "comment", "sensitive", "schoolwork", "tolerant"] };
const GOC = { "paddy fields": "paddy" }; // chữ tìm trong trang sách
const tuVung = kho.filter((q) => unitOf(q) && !daTinh.has(q));
tuVung.forEach((q) => {
  assert.ok(q.type === "mc", "câu chưa tính lại đáp án (chỉ câu từ vựng trắc nghiệm được bỏ qua): " + ten.get(q));
  assert.equal(TU[unitOf(q)].filter((t) => mot(q.o[0]) === t).length, 1, "đáp án câu từ vựng là từ của Unit trong TU: " + ten.get(q));
});
Object.entries(TU).forEach(([u, ws]) => ws.forEach((t) => assert.equal(tuVung.filter((q) => unitOf(q) === +u && mot(q.o[0]) === t).length, 1, `từ “${t}” của Unit ${u}: đúng một câu`)));
// ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của một Unit: mỗi đề cố định và phần câu riêng một câu ngữ pháp, một câu khác; đáp án
// một từ của các câu ngữ pháp cùng ô khác nhau (Rút ra N9-gk1-ta)
Object.keys(UNITS).forEach((u) => {
  const t = `Unit ${u} · ${UNITS[u]}`;
  kho.filter((q) => q.topic === t && q.lv === 1).forEach((q) => assert.ok(tuVung.includes(q), `ô (${t}, Biết) chỉ đặt câu từ vựng: ${ten.get(q)}`));
  [2, 3].forEach((l) => {
    [S.de1, S.de2, S.pool].forEach((id) => {
      const o = kho.filter((q) => q.topic === t && q.lv === l && q.src === id);
      assert.equal(o.filter((q) => nguPhap.has(q)).length, 1, `ô (${t}, mức ${l}) của ${id}: 1 câu ngữ pháp`);
      assert.equal(o.filter((q) => !nguPhap.has(q)).length, 1, `ô (${t}, mức ${l}) của ${id}: 1 câu từ vựng hay Everyday English`);
    });
    const motTu = kho.filter((q) => q.topic === t && q.lv === l && nguPhap.has(q) && (q.type === "mc" || q.type === "fill")).map((q) => (q.type === "mc" ? q.o[0] : q.ans[0])).filter((a) => !/ /.test(a)).map(mot);
    assert.equal(new Set(motTu).size, motTu.length, `ô (${t}, mức ${l}): đáp án một từ của câu ngữ pháp trùng nhau: ${motTu.join(", ")}`);
  });
});
assert.equal(kho.filter((q) => q.topic === "Pronunciation" || q.topic === "Reading" || daTinh.has(q) || tuVung.includes(q)).length, kho.length);

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
{
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(KHAC8.map(({ q }) => ({ at: tenKhac.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
  kho.forEach((q) => { const k = goc(q.q + (q.o ? q.o.join("|") : "")), cung = deBai.filter((e) => e.k === k).map((e) => e.at); assert.deepEqual(cung, [ten.get(q)], "đề bài trùng: " + cung.join(", ")); });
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
   không tính (Rút ra N25). Đáp án không lặp từ (trừ từ ngữ pháp) của chính đề bài câu có chỗ trống (Rút ra N12). Đề “Ôn chủ đề” rút chung
   câu cùng chủ đề của các kho Tiếng Anh 8 khác (Unit 1–3: kho cuối kì I; Pronunciation, Reading: cả ba kho; các đoạn đọc khác nhau cùng
   hiện): dò thêm mọi cặp câu cùng chủ đề có ít nhất một câu của kho này (DA_XEM_CHU_DE). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots " +
  "however therefore otherwise unless").split(" "));
const tu = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/'s$/, ""));
const goc1 = (w) => { w = w.replace(/ies$/, "y"); const d = ["ing", "ed", "es", "s", "e"].find((x) => w.endsWith(x) && w.length - x.length >= 4 && !/ss$/.test(w)); return d ? w.slice(0, -d.length) : w; };
const noi = (s) => " " + tu(s).map(goc1).join(" ") + " ";
const XAC_DINH = new Set(["the", "a", "an", "my", "our", "your", "his", "her", "their"]);
const psgCua = (q) => (ten.has(q) ? PSG[q.p] : PSG_KHAC.get(q));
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
        const am = IPA[A] || IPA_KHAC[A];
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
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia; Phiên N8-gk1-ta)
const DA_XEM = [];
assert.deepEqual(lo.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề”: câu cùng chủ đề của các kho Tiếng Anh 8 khác; không trùng đáp án; dò lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenKhac.get(q);
const chungCD = (t) => (/^Unit /.test(t) ? CK1 : KHAC8).map((x) => x.q).filter((q) => q.topic === t);
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; CK1.map((x) => x.q).concat(chungCD("Pronunciation"), chungCD("Reading")).forEach((o) => assert.ok(goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenKhac.get(o)}`)); });
}
const loCD = TOPICS.flatMap((t) => doLo(kho.concat(chungCD(t)).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), t === "Reading")).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của các kho Tiếng Anh 8 khác (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
// dòng của tests/soat-nhap.js (dò đáp án một từ ngữ pháp ở mọi chữ, cả lựa chọn sai của câu kia) đã xem tay: đáp án for (liên từ nêu lí do) của
// câu Unit 3 có ở câu kho cuối kì I chỉ là giới từ (ask … for advice, use my calculator for the test, late for the concert) hay là lựa chọn
// sai của câu chọn liên từ but; bộ dò của script này dò cụm “for it” nên không báo các dòng này.
const DA_XEM_CHU_DE = ["ta8-ck1-de1#10 → ta8-gk1-de2#21: for", "ta8-ck1-de1#11 → ta8-gk1-de2#21: for", "ta8-ck1-ngau-nhien#22 → ta8-gk1-de2#21: for",
  "ta8-ck1-ngau-nhien#23 → ta8-gk1-de2#21: for"];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("Grandma keeps all her ___"), e = cauCua("We saw a ___ and laughed");
  const gia = Object.assign({}, e, { x: e.x + " My grandma writes her recipes in a notebook." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: recip$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("My cousins like ___ (bake)"), gia2 = Object.assign({}, e, { x: e.x + " After the film, we went home and started baking." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: baking$/.test(s)), "bộ dò phải bắt được đáp án là động từ dạng -ing ở lời giải câu khác");
  const hoi = { topic: "Unit 3 · Teenagers", type: "mc", q: "Hoa was very tired, ___ she went to bed early.", o: ["so", "but", "or", "for"], x: "Going to bed early is the result, so we use so.", lv: 2 };
  const gia2b = Object.assign({}, e, { x: e.x + " It rained, so she stayed at home." });
  assert.ok(doLo([hoi, gia2b], (q) => q.topic).some((s) => /: so she$/.test(s)), "bộ dò phải bắt được đáp án một từ ngữ pháp cùng chữ sau nó");
  const f = cauCua("Which word has the sound /uː/?"), g = cauCua("Which word has the sound /ɔɪ/?");
  const gia3 = Object.assign({}, g, { x: g.x + " Fruit /fruːt/ has /uː/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("What do the villagers make their kites from?"), ck = chungCD("Reading").find((q) => !ten.has(q));
  const gia4 = Object.assign({}, ck, { x: ck.x + " They used bamboo and paper." });
  PSG_KHAC.set(gia4, PSG_KHAC.get(ck));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: bamboo and paper$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
  const u = cauCua("My uncle has a big farm with a lot of ___"), ck2 = CK1.map((x) => x.q).find((q) => q.topic === "Unit 2 · Life in the Countryside");
  const gia5 = Object.assign({}, ck2, { x: ck2.x + " The farmers keep cattle too." });
  assert.ok(doLo([u, gia5], tenCD, (x, y) => ten.has(x) || ten.has(y)).some((s) => /: cattl$/.test(s)), "bộ dò phải bắt được đáp án Unit ở câu cùng chủ đề của kho cuối kì I");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 7, 9 (7-ta.js, 9-ta.js) và các kho Tiếng Anh 8 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I: không
   có chuỗi 6 từ của đề bài trùng đề bài câu nào (đoạn đầu nhóm lớp 8 giữa kì I). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the sentence closest in meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "Write the comparative form of the adverb in brackets.", "What is the best title for the text?", "Which word has the sound", "In which word are the letters",
  "In which word is the letter", "Which sentence is a compound sentence?", "Is each sentence a compound sentence?", "Which sentence is a simple sentence?",
  "Which sentence best describes the text?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta79 = BANKS.filter((b) => b.file === "7-ta.js" || b.file === "9-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta79.concat(KHAC8.map(({ q, b }) => ({ id: tenKhac.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 7-ta.js, 9-ta.js, các kho Tiếng Anh 8 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 7, 9 hay kho Tiếng Anh 8 khác");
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
// tra nhanh chuỗi k từ (như tests/ta8-ck1.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  // trang của từng Unit (Contents: Unit 1 tr. 8, Unit 2 tr. 18, Unit 3 tr. 28, Review 1 tr. 38, Unit 4 tr. 40), Glossary Units 1–3 tr. 136
  // (chữ OCR của trang này lẫn cột, nên tính cả trang)
  const BAT_DAU = { 1: 8, 2: 18, 3: 28, 4: 38 }, HET_REVIEW1 = 40, GLOSSARY = [136].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f8), "README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 2).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    let s = ""; for (let k = BAT_DAU[u]; k < BAT_DAU[+u + 1]; k++) s += trang[k] || "";
    assert.ok(s.replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 38 | page-040 | Review 1 |"), "mục lục ghi Review 1, trang in 38");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 (hai tập mỗi lớp), 7 và các trang lớp 8 đến hết Unit N, cộng
  // Glossary Units 1–3; câu Pronunciation, Reading đến hết Review 1. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "linh ngoc mai lan hoa nam minh phong hai tet".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adverb adverbs comparative subject compliment pronounced letters letter ending base form gerund infinitive compound simple request invitation".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[4567][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW1) }; [1, 2, 3].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1])));
  const BQT = { went: "go", made: "make", took: "take", came: "come", gave: "give", saw: "see", shook: "shake", spoke: "speak", wrote: "write", rose: "rise",
    got: "get", grew: "grow", taught: "teach", said: "say", sang: "sing", won: "win", thought: "think", forgot: "forget", felt: "feel", read: "read" };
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
  if (process.env.DO_HOC) console.log("Từ chưa học:\n" + chuaHoc.join("\n"));
  assert.deepEqual(chuaHoc, [], "từ chưa học đến Unit của câu (DO_HOC=1 in hết)");
  // không chép sách: chuỗi 8 từ liền nhau của mọi trường chữ không có trong chữ OCR của mọi cuốn
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book); tên Unit, từ của đáp án câu từ vựng có trong trang của Unit, câu chỉ dùng từ đã học.");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^ta8-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA8 GK1 OK");
