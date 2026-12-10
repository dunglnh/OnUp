// Kiểm tra ngân hàng Tiếng Anh 7 giữa kì II của Phiên N7-gk2-ta (data/banks/7-ta.js, ta7-gk2-*), theo mẫu tests/ta7-ck1.js, tests/ta9-gk1.js
// và các ý chung của nhóm “Trước 31/12/2026: lớp 7, giữa kì II” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như hai đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 7–9 (tên theo Contents), Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị; âm hỏi phải là âm của Unit 7, 8 trong Book map (tr. 7:
//   /aɪ/, /eɪ/, /ɪə/, /eə/); câu “có âm”, câu “chữ … đọc là” (chữ đó có đúng một chỗ, âm chỉ ở chỗ đó): đúng một lựa chọn hợp; câu trọng
//   âm từ hai âm tiết (Unit 9): bảng loại từ, âm tiết nhấn (TRONG_AM) theo quy tắc của sách (danh từ, tính từ nhấn âm tiết đầu, động từ
//   nhấn âm tiết sau), khớp dấu nhấn của IPA, mọi lựa chọn hai âm tiết, đúng một lựa chọn hợp; lời giải ghi phiên âm của đáp án; mỗi câu
//   một bộ từ riêng, không dùng lại từ của câu Pronunciation nào trong data/banks/7-ta.js (đề “Ôn chủ đề” rút chung với kho cuối kì I), từ
//   của bài luyện âm (A Closer Look 1) và Review 3 của sách;
// - Unit 7: câu chỉ khoảng cách It is + khoảng cách + from … to … (câu đồng nghĩa tính lại từ “The distance from … to … is …”, câu tìm lỗi,
//   câu chọn câu đúng), How far, should / shouldn't theo tín hiệu trong câu (NEN), should / shouldn't + động từ nguyên mẫu;
// - Unit 8: although / though + mệnh đề, However, ở đầu câu sau (có dấu phẩy), không dùng although / though cùng but, however; đáp án
//   theo vị trí chỗ trống; câu đồng nghĩa “A, but B.” → “Although A, B.”;
// - Unit 9: câu hỏi Yes / No: trợ động từ, động từ khuyết thiếu theo chủ ngữ và dạng động từ (bảng chủ ngữ CHU, dạng động từ DT), câu đổi
//   câu kể có can sang câu hỏi tính lại;
// - Everyday English theo bảng (hỏi, đáp về phương tiện; nhận lời, từ chối lời rủ; tỏ ý thất vọng), biển báo, lễ hội theo hoạt động;
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm hay dấu hỏi, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa
//   chọn là các phần của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của Unit rút 2 câu,
// nên mỗi đề cố định có ở ô đó đúng một câu ngữ pháp và một câu khác, câu riêng hai câu mỗi loại; đáp án một từ của các câu ngữ pháp cùng
// ô khác nhau (Rút ra N9-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định đúng ma trận, câu riêng gấp đôi ma trận, theo thứ tự chủ đề), Reading (mỗi đề một đoạn, câu riêng
// hai đoạn; đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay
// ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, đề bài không trùng, không
// gần trùng câu của data/banks/6-ta.js và kho cuối kì I (ta7-ck1-*); với kho cuối kì I: không trùng đề bài, chuỗi 6 từ của đề bài, đáp án;
// note không nói đề chung của Sở, ba mã gắn vào gk2-l7, rút thử 400 lần và với lịch sử đã làm hết từng đề, dò lộ đáp án giữa mọi cặp câu
// (đề ngẫu nhiên, đề “Ôn chủ đề”; Pronunciation, Reading cả với câu của kho cuối kì I) như tests/ta7-ck1.js. DO_LO=1 in ra để xem tay,
// danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE (ghi cả dòng dò lộ của tests/soat-nhap.js đã xem tay).
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn; từ của đáp án câu từ vựng có trong trang của đúng
// Unit (cộng Glossary); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 và các trang lớp 7 đến hết Unit N, cộng
// Glossary Units 1–9; câu Pronunciation, Reading đến hết Review 3; tên riêng ở TEN, chữ gọi tên phần của câu ở META); mọi trường chữ
// (cả đoạn đọc; trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp
// nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/ta7-gk2.js → in TA7 GK2 OK.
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
const S = { de1: "ta7-gk2-de1", de2: "ta7-gk2-de2", pool: "ta7-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "7-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 7–9/.test(b.note), b.id + ": note ghi phạm vi Units 7–9");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 7 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta7-gk2-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l7");
  assert.ok(gk2 && gk2.grades.includes(7), "có kì thi gk2-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l7 gắn " + id));
  assert.ok(/Tiếng Anh: Units 7–9\./.test(gk2.scope), "phạm vi Tiếng Anh của gk2-l7: Units 7–9");
}
// kho cuối kì I cùng file: đề “Ôn chủ đề” Pronunciation, Reading rút chung câu của hai kho
const CK1 = BANKS.filter((b) => /^ta7-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
assert.ok(CK1.length >= 75, "có kho Tiếng Anh 7 cuối kì I");
const tenCK1 = new Map(), PSG_CK1 = new Map();
CK1.forEach(({ q, b }) => { tenCK1.set(q, b.id.replace("ta7-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_CK1.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 7: "Traffic", 8: "Films", 9: "Festivals around the World" };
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
  assert.ok(w >= 100 && w <= 180, `đoạn ${id}: ${w} từ (bài đọc của đề lớp 7: khoảng 100–180 từ)`);
  assert.ok(!PSG_CK1.size || ![...PSG_CK1.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho cuối kì I`);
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
// mọi lựa chọn sai ở từ một phần sáu số câu nhiều lựa chọn có lựa chọn khác độ dài (như tests/ta7-ck1.js, tests/soat-nhap.js)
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
const DAN_DIEN = ["Write the correct form of the verb in brackets.", "Write should or shouldn't to complete the sentence.", "Write although or however to complete the sentence.", "Write one word to complete the question."];
kho.filter((q) => q.type === "fill").forEach((q) => {
  const d = DAN_DIEN.find((x) => q.q.startsWith(x + " "));
  assert.ok(d, "lời dặn câu điền: " + ten.get(q));
  if (d === DAN_DIEN[0]) assert.ok(/___ \(([^)]+)\)/.test(q.q), "động từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
  else if (d === DAN_DIEN[3]) assert.ok(q.ans.every((a) => !/\s/.test(a)) && /\?/.test(q.q), "câu điền một từ vào câu hỏi: " + ten.get(q));
  else { const ds = d.replace(/^Write | to complete the sentence\.$/g, "").split(" or "); assert.ok(q.ans.every((a) => ds.includes(a.toLowerCase().replace(" not", "n't"))), "đáp án là một từ của lời dặn: " + ten.get(q)); }
});

/* ---------- Pronunciation: tính lại đáp án theo phiên âm, bảng trọng âm ---------- */
// Âm trong Book map (tr. 7): Unit 7 /aɪ/, /eɪ/; Unit 8 /ɪə/, /eə/; Unit 9 trọng âm của từ hai âm tiết (danh từ, tính từ thường nhấn âm
// tiết đầu, động từ thường nhấn âm tiết sau: costume, happy; enjoy, prepare). Nguyên âm đôi nhìn chữ khó đoán (ea, ear, ai, y), nên câu
// Hiểu hỏi chỗ chữ đọc khác cách thường gặp (ear đọc /eə/, ea đọc /eɪ/, y đọc /aɪ/, ai đọc /eə/).
const AM = ["aɪ", "eɪ", "ɪə", "eə"];
// phiên âm Anh – Anh (Cambridge, Oxford); câu trọng âm ghi dấu nhấn ˈ
const IPA = { lake: "leɪk", black: "blæk", garden: "ˈɡɑːdən", watch: "wɒtʃ", invite: "ɪnˈvaɪt", student: "ˈstjuːdənt", pretty: "ˈprɪti", sofa: "ˈsəʊfə",
  wearing: "ˈweərɪŋ", hear: "hɪə", learning: "ˈlɜːnɪŋ", nearby: "ˌnɪəˈbaɪ", here: "hɪə", there: "ðeə", nurse: "nɜːs", world: "wɜːld", market: "ˈmɑːkɪt",
  relax: "rɪˈlæks", explain: "ɪkˈspleɪn", repeat: "rɪˈpiːt", great: "ɡreɪt", bread: "bred", tea: "tiː", breakfast: "ˈbrekfəst", kind: "kaɪnd",
  big: "bɪɡ", shirt: "ʃɜːt", chicken: "ˈtʃɪkɪn", pair: "peə", smart: "smɑːt", paper: "ˈpeɪpə", party: "ˈpɑːti", begin: "bɪˈɡɪn", doctor: "ˈdɒktə",
  baby: "ˈbeɪbi", funny: "ˈfʌni", yellow: "ˈjeləʊ", forget: "fəˈɡet", complete: "kəmˈpliːt", agree: "əˈɡriː", July: "dʒuˈlaɪ", busy: "ˈbɪzi",
  young: "jʌŋ", gym: "dʒɪm", stairs: "steəz", paint: "peɪnt", said: "sed", mountain: "ˈmaʊntən" };
// phiên âm đáp án câu Pronunciation của kho cuối kì I (chép từ IPA của tests/ta7-ck1.js), để dò lộ ở đề “Ôn chủ đề” Pronunciation
const IPA_CK1 = { third: "θɜːd", forty: "fɔːti", baked: "beɪkt", jeans: "dʒiːnz", television: "telɪvɪʒn", sure: "ʃɔː", enough: "ɪnʌf", person: "pɜːsn" };
// câu trọng âm: loại từ (n, adj, v) và âm tiết nhấn; quy tắc của sách: n, adj → 1, v → 2 (đã so vị trí nhấn với từ điển CMU)
const TRONG_AM = { invite: ["v", 2], student: ["n", 1], pretty: ["adj", 1], sofa: ["n", 1], market: ["n", 1], relax: ["v", 2], explain: ["v", 2],
  repeat: ["v", 2], begin: ["v", 2], doctor: ["n", 1], baby: ["n", 1], funny: ["adj", 1], yellow: ["adj", 1], forget: ["v", 2], complete: ["v", 2], agree: ["v", 2] };
// từ của bài luyện âm A Closer Look 1 (tr. 74, 84, 94) và câu Pronunciation của Review 3 (tr. 102): không dùng lại
const SACH_AM = "cycle sail fly train fine plane sign station motorbike pavement idea nightmare pier their really share fear hair ear chair costume fireworks turkey happy enjoy decide discuss prepare careful patient parade tonight time favourite feature clear appear helmet transport believe boring arrive".split(" ");
const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const NGUYEN = new Set(["ɪ", "e", "æ", "ʌ", "ɒ", "ʊ", "ə", "i", "u", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"]);
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
// âm tiết nhấn tính từ dấu ˈ: số nguyên âm đứng trước dấu nhấn + 1
const amTietNhan = (ipa) => { const i = ipa.indexOf("ˈ"); return i < 0 ? 0 : tachAm(ipa.slice(0, i)).filter((x) => NGUYEN.has(x)).length + 1; };
const soAmTiet = (ipa) => tachAm(ipa).filter((x) => NGUYEN.has(x)).length;
let n = 0;
const tuPhatAm = new Map();
kho.concat(CK1.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenCK1.get(q);
  assert.ok(!tuPhatAm.has(o), `từ “${o}” đã dùng ở ${tuPhatAm.get(o)}, ${at}: mỗi câu phát âm một bộ từ riêng (cả kho cuối kì I)`); tuPhatAm.set(o, at);
}));
const SO = { first: 1, second: 2 };
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 3 của sách: ` + ten.get(q)); });
  const am = q.o.map((o) => tachAm(IPA[o]));
  let dung, hoi;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) { hoi = /\/([^/]+)\//.exec(q.q)[1]; dung = q.o.filter((o, i) => am[i].includes(hoi)); }
  else if (/^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.test(q.q)) {
    const [, chu, a] = /^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.exec(q.q); hoi = a;
    q.o.forEach((o) => assert.equal(o.toLowerCase().split(chu).length, 2, `“${o}” có đúng một chỗ chữ ${chu}: ` + ten.get(q)));
    dung = q.o.filter((o, i) => am[i].includes(hoi));
    if (dung.length === 1) assert.equal(am[q.o.indexOf(dung[0])].filter((x) => x === hoi).length, 1, "âm /" + hoi + "/ chỉ có ở chỗ chữ " + chu + ": " + ten.get(q));
  } else if (/^Which word is stressed on the (first|second) syllable\?$/.test(q.q)) {
    const k = SO[/(first|second)/.exec(q.q)[1]];
    q.o.forEach((o) => {
      assert.ok(TRONG_AM[o], `chưa có loại từ, âm tiết nhấn của “${o}”: ` + ten.get(q));
      assert.equal(soAmTiet(IPA[o]), 2, `“${o}” có hai âm tiết: ` + ten.get(q));
      assert.equal(amTietNhan(IPA[o]), TRONG_AM[o][1], `dấu nhấn trong phiên âm của “${o}” khớp bảng: ` + ten.get(q));
      assert.equal(TRONG_AM[o][1], TRONG_AM[o][0] === "v" ? 2 : 1, `“${o}” theo quy tắc của sách (danh từ, tính từ nhấn âm tiết đầu, động từ nhấn âm tiết sau): ` + ten.get(q));
    });
    dung = q.o.filter((o) => TRONG_AM[o][1] === k);
    assert.ok(q.x.includes("/" + IPA[q.o[0]] + "/"), "lời giải ghi phiên âm có dấu nhấn của đáp án: " + ten.get(q));
    const loai = { n: "noun", adj: "adjective", v: "verb" }[TRONG_AM[q.o[0]][0]];
    assert.ok(new RegExp("\\b" + loai).test(q.x), "lời giải nói loại từ của đáp án: " + ten.get(q));
    hoi = "nhấn " + k;
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.ok(AM.includes(hoi) || /^nhấn/.test(hoi), `âm /${hoi}/ không có trong Book map Unit 7–8: ` + ten.get(q));
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.ok(q.x.replace(/[ˈˌ]/g, "").includes("/" + IPA[q.o[0]].replace(/[ˈˌ]/g, "") + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
  // lời giải chỉ nói đến từ của chính câu này
  Object.keys(IPA).filter((w) => new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.ok(q.o.includes(w), `lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  n++;
});
assert.ok(["aɪ", "eɪ", "ɪə", "eə"].every((a) => kho.some((q) => q.q === `Which word has the sound /${a}/?`)), "câu Biết hỏi đủ bốn nguyên âm đôi của Unit 7, 8");
assert.ok(kho.filter((q) => /stressed on the/.test(q.q)).length >= 4, "mỗi đề, mỗi nửa câu riêng có câu trọng âm của Unit 9");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase();
const dien = (q, o) => q.q.replace("___", o);
// Unit 7: câu chỉ khoảng cách: It is (about) + số + metres / kilometres + from A to B (không there is, không between … to, không from … and,
// không far sau khoảng cách)
const KHOANG = /^It(?: is|'s) (?:about |nearly |only )?[\d,]+ (?:metres|kilometres) from ([a-z' ]+) to ([a-z' ]+)\.$/;
const khoangDung = (s) => { const m = KHOANG.exec(s); return !!m && ![m[1], m[2]].some((x) => /\b(and|far|between)\b/.test(x)); };
// should / shouldn't theo tín hiệu trong câu: việc nguy hiểm, không nên thì shouldn't; việc tốt cho an toàn thì should
const NEN = { khong: /\b(lots of cars|busy roads?|dangerous|alone)\b/i, nen: /\b(getting dark|turn on the lights)\b/i };
const nenGi = (s) => { const a = NEN.khong.test(s), b = NEN.nen.test(s); assert.ok(a !== b, "tín hiệu should / shouldn't: " + s); return a ? "shouldn't" : "should"; };
// should, shouldn't + động từ nguyên mẫu (không to, không -s, -ing)
const NGUYEN_MAU = ["wear", "wait", "cross", "ride", "play", "turn", "go", "look", "use", "stop", "walk"];
const nenDung = (s) => { const m = /\bshould(?:n't)? (to )?(\w+)/.exec(s); return !!m && !m[1] && NGUYEN_MAU.includes(m[2]); };
// câu đúng/sai của Unit 7: câu có should theo nenDung, câu bắt đầu bằng It / There theo khoangDung
const dungU7 = (s) => (/\bshould/.test(s) ? nenDung(s) : khoangDung(s));
// Unit 8: although / though + mệnh đề, mệnh đề (hay mệnh đề + although / though + mệnh đề); However, đứng đầu câu sau; không dùng
// although / though cùng but hay however trong một câu
const cauCon = (s) => s.split(/(?<=[.!?]) (?=[A-Z])/);
const noiDung = (s) => cauCon(s).every((c) => {
  const nhuong = /\b(although|though)\b/i.test(c);
  if (nhuong && /\b(but|however)\b/i.test(c)) return false;
  if (/\bhowever\b/i.test(c) && !/^However, /.test(c)) return false;
  if (/^(Although|Though) /.test(c)) return /^(Although|Though) [^,]+, (I |[a-z])/.test(c);
  return true;
});
// chỗ trống nối hai ý tương phản: đáp án theo vị trí của chỗ trống
const TUONG_PHAN = ["although", "though", "however"];
const noiTheoViTri = (q) => {
  const [truoc, sau] = q.q.split("___");
  const viTri = /^\s*$/.test(truoc) && /^ [^,]+, (I |[a-z])/.test(sau) ? "dau" : /[.!?] $/.test(truoc) && /^, /.test(sau) ? "cau-sau" : /[a-z] $/.test(truoc) && /^ [a-z]/.test(sau) && !/,/.test(sau) ? "giua" : null;
  assert.ok(viTri, "vị trí chỗ trống: " + ten.get(q));
  const hop = { dau: ["although", "though"], "cau-sau": ["however"], giua: ["although", "though"] }[viTri];
  const d = q.o.filter((o) => hop.includes(mot(o)));
  assert.equal(d.length, 1, "đúng một từ nối hợp vị trí: " + ten.get(q));
  q.o.forEach((o) => assert.ok(o === d[0] || !TUONG_PHAN.includes(mot(o)) || !hop.includes(mot(o)), "lựa chọn sai không là từ nối tương phản hợp vị trí: " + ten.get(q)));
  return d[0];
};
// Unit 9: câu hỏi Yes / No. Chủ ngữ: số ít ngôi thứ ba (s3), số nhiều hay you (nh); dạng động từ: nguyên mẫu, -s, -ing
const CHU = { they: "nh", you: "nh", "your parents": "nh", "your cousins": "nh", "your sister": "s3", "your grandma": "s3", lan: "s3", "your class": "s3", "your english teacher": "s3", "your family": "s3", "your brother": "s3", he: "s3", she: "s3" };
const DT = { buy: ["buys", "buying"], watch: ["watches", "watching"], visit: ["visits", "visiting"], like: ["likes", "liking"], make: ["makes", "making"], go: ["goes", "going"],
  cook: ["cooks", "cooking"], celebrate: ["celebrates", "celebrating"] };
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
// trợ động từ cần cho câu hỏi: thì theo tín hiệu (last …, yesterday → did; now + V-ing → be), chủ ngữ theo bảng
const troCan = (chu, dong, cau) => (/\b(last|yesterday|ago)\b/.test(cau) ? "did" : dangDT(dong) === "ing" ? (CHU[chu] === "s3" ? "is" : "are") : CHU[chu] === "s3" ? "does" : "do");
// Everyday English, từ vựng theo tình huống
const PHUONG_TIEN = /\bby (car|bus|bike|motorbike|train|plane)\b|\b(walk|walks|take the train)\b/;
const NHAN_LOI = ["That's a great idea."], TU_CHOI = ["I'd love to, but I can't."];
const BIEN = { "No cycling": /^You can't ride a bike\b/ };
const LE_HOI = { Easter: /\bpaint eggs\b.*\bchocolate eggs\b/, "Mid-Autumn Festival": /\blanterns\b.*\bmoon cakes\b/ };
const MON_LE = { Thanksgiving: "turkey" };
const CHECKS = [
  // Unit 7: It indicating distance, How far, should / shouldn't; Everyday English (phương tiện), biển báo
  { ng: 1, has: "Children ___ play football here", right: (q) => nenGi(q.q) },
  { has: "How do your parents travel to work?", right: (q) => { const d = q.o.filter((o) => PHUONG_TIEN.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "The distance from our school to the bus station", right: (q) => {
    const m = /^The distance from (.+) to (.+) is (.+)\.$/.exec(GAN.exec(q.q)[1]); const want = `It is ${m[3]} from ${m[1]} to ${m[2]}.`;
    assert.deepEqual(q.o.filter(khoangDung), [want], "đúng một lựa chọn theo luật"); return want;
  } },
  { has: "‘No cycling’ sign", right: (q) => { const d = q.o.filter((o) => BIEN["No cycling"].test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "How ___ is it from your house to the swimming pool?", right: (q) => { assert.ok(/It's about [\d,]+ (metres|kilometres)\.$/.test(q.q), "câu trả lời là khoảng cách"); return "far"; } },
  { ng: 1, has: "house and the post office", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("and the post office", "to the post office"); assert.ok(!khoangDung(c) && khoangDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "and the post office"; } },
  { has: "She usually goes by bus. Sometimes she walks.", right: (q) => { const d = q.o.filter((o) => /^How (do|does) /.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Which sentence is correct?", right: (q) => { const d = q.o.filter(khoangDung); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: DUNG, tf4: "You shouldn't to cross", right: (q) => q.o.map(dungU7) },
  { ng: 1, has: "", order: "Children", right: (q) => { const c = q.o.join(" "); assert.ok(nenDung(c) && c.split(" ")[1] === "should", "should + động từ nguyên mẫu"); return null; } },
  { has: "By motorbike. My dad takes me there", right: (q) => { const d = q.o.filter((o) => /^How (do|does) /.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "It's getting dark. You ___ turn on the lights", right: (q) => nenGi(q.q) },
  { has: "How do your grandparents travel to Hue?", right: (q) => { const d = q.o.filter((o) => PHUONG_TIEN.test(o)); assert.equal(d.length, 1); return d[0]; } },
  // Unit 8: although / though, however; Everyday English (nhận lời, từ chối)
  { ng: 1, has: "I don't usually like cartoons", right: noiTheoViTri },
  { has: "Let's go to the cinema this Saturday!", right: (q) => { assert.ok(/What time shall we meet\?$/.test(q.q), "hỏi giờ hẹn: nhận lời"); const d = q.o.filter((o) => NHAN_LOI.includes(o)); assert.equal(d.length, 1); assert.ok(!q.o.some((o) => TU_CHOI.includes(o))); return d[0]; } },
  { ng: 1, has: "Though the tickets were quite expensive, but", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("but we bought", "we bought"); assert.ok(!noiDung(c) && noiDung(dung) && q.x.includes(dung)); return "but we bought"; } },
  { has: "How about playing badminton after school?", right: (q) => { assert.ok(/I have to /.test(q.q), "có việc phải làm: từ chối"); const d = q.o.filter((o) => TU_CHOI.includes(o)); assert.equal(d.length, 1); assert.ok(!q.o.some((o) => NHAN_LOI.includes(o))); return d[0]; } },
  { ng: 1, has: "The new cartoon is very popular.", right: noiTheoViTri },
  { ng: 1, has: "", order: "We", right: (q) => { const c = q.o.join(" "); assert.ok(noiDung(c) && / although [a-z]/.test(c), "mệnh đề + although + mệnh đề"); return null; } },
  { ng: 1, has: "My brother still went to the cinema", right: noiTheoViTri },
  { ng: 1, has: DUNG, tf4: "Although the actors were famous", right: (q) => q.o.map(noiDung) },
  { ng: 1, has: "The film was quite long, but we didn't feel bored.", right: (q) => {
    const [a, b] = /^(.+), but (.+)$/.exec(GAN.exec(q.q)[1]).slice(1), want = `Although ${mot(a[0]) + a.slice(1)}, ${b}`;
    assert.deepEqual(q.o.filter((o) => noiDung(o) && /^Although /.test(o)), [want]); return want;
  } },
  { ng: 1, has: "Nam is afraid of scary films. ___,", right: (q) => noiTheoViTri(Object.assign({}, q, { o: ["However", "Although"] })) },
  // Unit 9: câu hỏi Yes / No; Everyday English (tỏ ý thất vọng), lễ hội
  { ng: 1, has: "watch the lion dance at the festival last night?", right: (q) => { const d = q.o.filter((o) => { const w = mot(o).split(" "); return w[0] === troCan(w.slice(1).join(" "), "watch", q.q); }); assert.equal(d.length, 1); return d[0]; } },
  { has: "Which festival is it?", right: (q) => { const d = q.o.filter((o) => LE_HOI[o] && LE_HOI[o].test(q.q)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Does your parents make banh chung", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace(/^Does/, "Do"); assert.ok(!cauHoiDung(c) && cauHoiDung(dung) && q.x.includes(dung)); return "Does your parents"; } },
  { has: "How was the flower festival?", right: (q) => { const d = q.o.filter((o) => /disappoint/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "cooking a special dish for the festival now?", right: (q) => { const d = q.o.filter((o) => { const w = mot(o).split(" "); return w[0] === troCan(w.slice(1).join(" "), "cooking", q.q); }); assert.equal(d.length, 1); return d[0]; } },
  { has: "carry lanterns and eat moon cakes", right: (q) => { const d = q.o.filter((o) => LE_HOI[o] && LE_HOI[o].test(q.q)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Lan can make paper lanterns for the festival.", right: (q) => {
    const m = /^(\w+) (can) (\w+) (.+)\.$/.exec(HOI.exec(q.q)[1]), want = `Can ${m[1]} ${m[3]} ${m[4]}?`;
    assert.deepEqual(q.o.filter(cauHoiDung), [want]); return want;
  } },
  { has: "but there was no wind, so the kites couldn't fly", right: (q) => { const d = q.o.filter((o) => /disappoint/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Which question is correct?", right: (q) => { const d = q.o.filter(cauHoiDung); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: DUNG, tf4: "Are they watching the lion dance now?", right: (q) => q.o.map(cauHoiDung) },
  { has: "On Thanksgiving Day", right: (q) => { assert.ok(q.o.includes(MON_LE.Thanksgiving)); return MON_LE.Thanksgiving; } },
  { ng: 1, has: "", order: "Did", right: (q) => { assert.ok(cauHoiDung(q.o.join(" ")), "Did + chủ ngữ + động từ nguyên mẫu"); return null; } },
  { has: "How was the dragon dance at the festival?", right: (q) => { const d = q.o.filter((o) => /disappoint/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "Does your English teacher ___ (celebrate)", right: (q) => { const m = /\((\w+)\)/.exec(q.q); assert.ok(/\. – Does [^?]* ___ \(\w+\)/.test(q.q) && DT[m[1]], "sau Does là động từ nguyên mẫu"); return m[1]; } },
  { has: "How was the Tet flower market yesterday?", right: (q) => { const d = q.o.filter((o) => /disappoint/.test(o)); assert.equal(d.length, 1); return d[0]; } }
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
// câu điền: các cách viết được nhận là cùng một đáp án (viết tắt, viết đủ)
kho.filter((q) => q.type === "fill").forEach((q) => q.ans.slice(1).forEach((a) => assert.equal(a.replace("should not", "shouldn't"), q.ans[0], "cách viết khác của đáp án: " + ten.get(q))));
// câu nào cũng đã tính lại, trừ câu từ vựng (kiểm tra theo từ của sách ở dưới), câu Reading
const TU = { 7: ["pedestrians", "seatbelt", "passengers", "traffic jam", "bumpy", "zebra crossing", "vehicles", "handlebars", "pavement", "travel by air", "obey"],
  8: ["comedy", "violent", "gripping", "documentary", "wizard", "director", "shocking", "frightening", "horror film", "series", "confusing", "moving", "dull", "reviews", "must-see", "enjoyable", "stars", "acting"],
  9: ["parade", "costume", "fireworks display", "feast", "floats", "folk dances", "symbol", "decorate", "take part in"] };
const GOC = { pedestrians: "pedestrian", passengers: "passenger", vehicles: "vehicle", "travel by air": "by air", reviews: "review", stars: "star", floats: "float", "folk dances": "folk dance", "zebra crossing": "zebra crossing", "take part in": "takepartin" }; // Glossary tr. 138: chữ OCR dính liền “takepartin”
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
  "although though however shouldn't until").split(" "));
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
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia; Phiên N7-gk2-ta): should, shouldn't,
// although, though, however là chữ của câu khác cùng điểm ngữ pháp (lời dặn câu điền nêu cả hai từ để chọn, ý sai của câu đúng/sai 4 ý,
// lựa chọn sai, câu sắp xếp, câu tìm lỗi, câu đồng nghĩa), không chỉ ra từ nào hợp chỗ trống của câu kia; bộ dò của script này so đáp án
// một từ ngữ pháp cùng chữ ngay sau chỗ trống nên không báo các dòng này.
const DA_XEM = ["gk2-ngau-nhien#13 → gk2-ngau-nhien#17: should", "gk2-ngau-nhien#15 → gk2-ngau-nhien#17: should", "gk2-de1#6 → gk2-ngau-nhien#17: should",
  "gk2-ngau-nhien#13 → gk2-de1#6: shouldn't", "gk2-ngau-nhien#17 → gk2-de1#6: shouldn't", "gk2-ngau-nhien#27 → gk2-ngau-nhien#25: although",
  "gk2-ngau-nhien#29 → gk2-ngau-nhien#25: although", "gk2-ngau-nhien#31 → gk2-ngau-nhien#25: although", "gk2-de2#15 → gk2-ngau-nhien#25: although",
  "gk2-de1#15 → gk2-de2#13: though", "gk2-ngau-nhien#27 → gk2-ngau-nhien#31: however", "gk2-de1#13 → gk2-ngau-nhien#31: however",
  "gk2-ngau-nhien#27 → gk2-de1#13: however", "gk2-ngau-nhien#31 → gk2-de1#13: however"];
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
  const a = cauCua("Our school bus can carry 30");
  const c = cauCua("Children ___ play football here"), e = cauCua("The ___ of a film tells the actors");
  const gia = Object.assign({}, e, { x: e.x + " The passengers wait for the bus." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: passenger$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const gia2 = Object.assign({}, e, { x: e.x + " Children shouldn't play near the road." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: shouldn't play$/.test(s)), "bộ dò phải bắt được đáp án một từ ngữ pháp cùng chữ sau nó");
  const f = cauCua("Which word has the sound /eɪ/?"), g = cauCua("Which word has the sound /ɪə/?");
  const gia3 = Object.assign({}, g, { x: g.x + " Lake /leɪk/ has /eɪ/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("Where do people hold the lantern festival?"), ck = ck1CD.find((q) => q.topic === "Reading");
  const gia4 = Object.assign({}, ck, { x: ck.x + " They met on the river." });
  PSG_CK1.set(gia4, PSG_CK1.get(ck));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: on the river$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 6 (6-ta.js) và kho Tiếng Anh 7 cuối kì I ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của hai kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I: không
   có chuỗi 6 từ của đề bài trùng đề bài câu nào (lời giao việc của nhóm lớp 7 giữa kì II). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the sentence closest in meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "What is the best title for the text?", "Which word has the sound", "In which word are the letters", "In which word is the letter",
  "Which word is stressed on the first syllable?", "Which word is stressed on the second syllable?", "Write should or shouldn't to complete the sentence.",
  "Write although or however to complete the sentence.", "Write one word to complete the question.", "Choose the correct Yes / No question for this sentence:", "Which sentence is correct?",
  "Which question is correct?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta6 = BANKS.filter((b) => b.file === "6-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta6.concat(CK1.map(({ q, b }) => ({ id: tenCK1.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 6-ta.js, kho cuối kì I:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 6 hay kho Tiếng Anh 7 cuối kì I");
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
// tra nhanh chuỗi k từ (như tests/ta7-ck1.js): băm mọi chuỗi k từ của chữ một lần, chỉ so thật khi băm có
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
  // trang của từng Unit (Contents: Unit 7 tr. 72, Unit 8 tr. 82, Unit 9 tr. 92, Review 3 tr. 102, Unit 10 tr. 104), Glossary Units 1–9
  // tr. 136–138 (chữ OCR của trang này lẫn cột, nên tính cả trang)
  const BAT_DAU = { 7: 72, 8: 82, 9: 92, 10: 102 }, HET_REVIEW3 = 104, GLOSSARY = [136, 137, 138].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f7), "README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    let s = ""; for (let k = BAT_DAU[u]; k < BAT_DAU[+u + 1]; k++) s += trang[k] || "";
    assert.ok(s.replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 102 | page-103 | Review 3 |"), "mục lục ghi Review 3, trang in 102");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 (hai tập mỗi lớp) và các trang lớp 7 đến hết Unit N, cộng Glossary
  // Units 1–9; câu Pronunciation, Reading đến hết Review 3. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "mexico kimonos samba robo".split(" "); // tên nước, trang phục, điệu nhạc của đoạn đọc international-day; tên phim tự đặt (lost-robot)
  const META = "clause clauses noun nouns verb verbs adjective adjectives syllable syllables stressed pronounced letters letter base form plural modal subject continuous".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW3) }; [7, 8, 9].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1])));
  const BQT = { broke: "break", flew: "fly", taught: "teach", gave: "give", stood: "stand", went: "go", made: "make", took: "take", came: "come", bought: "buy", met: "meet", learnt: "learn", sold: "sell", showed: "show", ate: "eat", drank: "drink", sang: "sing", kept: "keep",
    held: "hold", found: "find", wore: "wear", won: "win", put: "put", told: "tell", forgot: "forget", fell: "fall", got: "get", saw: "see", thought: "think", heard: "hear", began: "begin", chose: "choose", chosen: "choose", meant: "mean" };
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
  const khac = BANKS.filter((b) => !/^ta7-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA7 GK2 OK");
