// Kiểm tra ngân hàng Tiếng Anh 7 giữa kì I của Phiên N7-gk1-ta (data/banks/7-ta.js, ta7-gk1-*), theo mẫu tests/ta7-ck1.js, tests/ta7-gk2.js,
// tests/ta9-gk1.js và các ý chung của nhóm “Trước 31/12/2026: lớp 7, giữa kì I” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên (chia như một đề nữa). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// [Biết, Hiểu, Vận dụng] 10 – 8 – 7 trên Pronunciation, Unit 1–3 (tên theo Contents), Reading.
// Tính lại đáp án bằng code (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho):
// - Pronunciation: phiên âm Anh – Anh của từng lựa chọn ở IPA, tách thành âm vị; âm hỏi phải là âm của Unit 1–3 trong Book map (tr. 5:
//   /ə/, /ɜː/, /f/, /v/, đuôi -ed /t/, /d/, /ɪd/), mỗi âm có ít nhất một câu hỏi; câu “có âm”, câu “chữ … đọc là” (chữ đó có đúng một chỗ,
//   âm chỉ ở chỗ đó), câu đuôi -ed: đúng một lựa chọn hợp; lời giải ghi phiên âm của đáp án; mỗi câu một bộ từ riêng, không dùng lại từ của
//   câu Pronunciation nào trong data/banks/7-ta.js (đề “Ôn chủ đề” rút chung câu của bốn kho Tiếng Anh 7), từ của bài luyện âm (A Closer
//   Look 1 của Unit 1–3) và Review 1 của sách (SACH_AM);
// - Unit 1: hiện tại đơn theo tín hiệu thời gian và chủ ngữ (bảng dạng động từ DT, chủ ngữ ngôi thứ ba NGOI3; đuôi -es, have → has; phủ định
//   doesn't, câu hỏi Do / Does), động từ chỉ sự yêu thích + V-ing (sau enjoy không dùng to + động từ);
// - Unit 2: câu đơn (một mệnh đề; chủ ngữ, động từ theo bảng SV; hai câu cùng chủ ngữ, động từ gộp thành một câu đơn; chủ ngữ ngôi thứ ba
//   với hai động từ thì cả hai thêm -s);
// - Unit 3: quá khứ đơn (dạng quá khứ theo bảng DT, câu phủ định didn't + động từ nguyên mẫu, câu có tín hiệu quá khứ);
// - Everyday English theo bảng: nói thích, không thích (Unit 1), lời khuyên sức khoẻ (MEO, XAU; Unit 2), lời khen (KHEN; Unit 3);
// - câu sắp xếp: mảnh đầu viết hoa, mảnh cuối có dấu chấm, lời giải ghi lại cả câu, câu đúng luật; câu tìm lỗi sai: các lựa chọn là các
//   phần của câu, sửa phần sai theo luật thì thành câu ghi trong lời giải; câu đúng/sai 4 ý ngữ pháp: từng câu chấm theo luật.
// Câu từ vựng: đáp án là từ của Unit trong TU, mỗi từ đúng một câu. Ô Biết chỉ có câu từ vựng; mỗi ô Hiểu, Vận dụng của Unit rút 2 câu,
// nên mỗi đề cố định và phần câu riêng có ở ô đó đúng một câu ngữ pháp và một câu khác; đáp án một từ của các câu ngữ pháp cùng ô khác
// nhau (Rút ra N9-gk1-ta).
// Rồi kiểm tra ma trận (hai đề cố định và câu riêng đều đúng ma trận, theo thứ tự chủ đề), Reading (mỗi đề một đoạn, câu riêng một đoạn;
// đoạn 3 câu mức 1-2-3), dạng câu, kiểu Đ/S không lặp, đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở
// không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; đề bài không trùng, không gần trùng câu
// của data/banks/6-ta.js, 8-ta.js và các kho Tiếng Anh 7 khác; với kho cuối kì I (ta7-ck1-*, cùng chữ chủ đề Unit 1–3): không trùng đáp
// án, không chuỗi 6 từ nào của đề bài trùng; note không nói đề chung của Sở, ba mã gắn vào gk1-l7, rút thử 400 lần và với lịch sử đã làm
// hết từng đề, dò lộ đáp án giữa mọi cặp câu (đề ngẫu nhiên, đề “Ôn chủ đề”) và với câu cùng chủ đề của các kho Tiếng Anh 7 khác (Unit 1–3
// với kho cuối kì I; Pronunciation, Reading với cả ba kho). DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE (ghi cả dòng
// dò lộ của tests/soat-nhap.js đã xem tay).
// Có sách ở ../OnUp-Book (repo riêng tư): tên Unit theo mục lục trong README của cuốn; từ của đáp án câu từ vựng có trong trang của đúng
// Unit (cộng Glossary tr. 136); từ đã học (câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 và các trang lớp 7 đến hết Unit N,
// cộng Glossary Units 1–3; câu Pronunciation, Reading đến hết Review 1; tên riêng ở TEN, chữ gọi tên phần của câu ở META); mọi trường chữ
// (cả đoạn đọc; trừ lời dặn chuẩn và câu hỏi chung ở TU_CHUNG) không có chuỗi 8 từ liền nhau trùng chữ OCR của mọi cuốn (bỏ dấu, gộp
// nguyên âm; DO_SACH=1 in chuỗi 6 từ). So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/ta7-gk1.js → in TA7 GK1 OK.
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
const S = { de1: "ta7-gk1-de1", de2: "ta7-gk1-de2", pool: "ta7-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Tiếng Anh"); assert.equal(b.file, "7-ta.js");
  assert.ok(/No listening/.test(b.note), b.id + ": note ghi không có câu nghe");
  assert.ok(/Units 1–3/.test(b.note), b.id + ": note ghi phạm vi Units 1–3");
  assert.ok(!/Department of Education/.test(b.note), b.id + ": lớp 7 không thuộc Thông tư 89/2026, note không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("ta7-gk1-", "") + "#" + (i + 1))));
const cauCua = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l7");
  assert.ok(gk1 && gk1.grades.includes(7), "có kì thi gk1-l7 của khối 7");
  Object.values(S).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l7 gắn " + id));
  assert.ok(/Tiếng Anh: Units 1–3\./.test(gk1.scope), "phạm vi Tiếng Anh của gk1-l7: Units 1–3");
}
// các kho Tiếng Anh 7 khác cùng file: kho cuối kì I cùng chữ chủ đề Unit 1–3; Pronunciation, Reading chung với cả ba kho (đề “Ôn chủ đề”)
const KHAC7 = BANKS.filter((b) => /^ta7-/.test(b.id) && !/^ta7-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, b })));
const CK1 = KHAC7.filter(({ b }) => /^ta7-ck1-/.test(b.id));
assert.ok(CK1.length >= 75 && KHAC7.length >= 3 * 75, "có các kho Tiếng Anh 7 cuối kì I, giữa kì II, cuối năm");
const tenKhac = new Map(), PSG_KHAC = new Map();
KHAC7.forEach(({ q, b }) => { tenKhac.set(q, b.id.replace("ta7-", "") + "#" + (b.questions.filter((x) => !b.pool || x.src === b.id).indexOf(q) + 1)); if (q.p) PSG_KHAC.set(q, b.passages[q.p]); });

/* ---------- tên chủ đề theo Contents của sách, ma trận ---------- */
const UNITS = { 1: "Hobbies", 2: "Healthy Living", 3: "Community Service" };
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
assert.deepEqual(TOPICS, ["Pronunciation"].concat(Object.entries(UNITS).map(([u, t]) => `Unit ${u} · ${t}`), ["Reading"]), "chủ đề: Pronunciation, Unit 1–3 theo Contents, Reading");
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
// Reading: mỗi đề cố định một đoạn, câu riêng một đoạn; mỗi đoạn 3 câu mức 1-2-3 (mc, tf4, mc) đứng liền nhau; câu khác không có đoạn đọc
assert.ok(kho.filter((q) => q.topic === "Reading").every((q) => q.p) && kho.filter((q) => q.topic !== "Reading").every((q) => !q.p), "chỉ câu Reading có đoạn đọc");
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(new Set(kho.filter((q) => q.topic === "Reading" && q.src === id).map((q) => q.p)).size, 1, id + ": 1 đoạn đọc"));
Object.entries(PSG).forEach(([id, ps]) => {
  const qs = kho.filter((q) => q.p === id);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu mức 1-2-3");
  assert.deepEqual(qs.map((q) => q.type), ["mc", "tf4", "mc"], "đoạn " + id + ": câu hỏi chi tiết, đúng/sai 4 ý, câu suy luận");
  assert.equal(ps.title, "Read the text. Then answer the questions.", "lời dặn của đoạn " + id);
  const w = ps.text.split(/\s+/).length;
  assert.ok(w >= 100 && w <= 180, `đoạn ${id}: ${w} từ (bài đọc của đề lớp 7: khoảng 100–180 từ)`);
  assert.ok(![...PSG_KHAC.keys()].some((q) => q.p === id), `mã đoạn ${id} trùng mã đoạn của kho Tiếng Anh 7 khác`);
});

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai: " + ten.get(q)); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "order"].includes(q.type)), "chỉ dùng trắc nghiệm, đúng/sai 4 ý, trả lời ngắn (điền), sắp xếp");
["fill", "order"].forEach((t) => assert.ok(kho.filter((q) => q.type === t).length >= 3, "có ít nhất 3 câu dạng " + t));
const LOI = /^Which part of the sentence is wrong\? “([^”]+)”$/, CUNG = /^Choose the correct sentence with the same meaning: “([^”]+)”$/;
const QK = /^Choose the correct sentence in the past simple: “([^”]+)”$/, DUNG = "Is each sentence grammatically correct?";
const SV_HOI = /^What is the (subject|verb) (?:of|in) this simple sentence\? “([^”]+)”$/;
assert.ok(kho.filter((q) => LOI.test(q.q)).length >= 3, "có câu tìm lỗi sai");
assert.ok(kho.filter((q) => CUNG.test(q.q) || QK.test(q.q)).length >= 3, "có câu chọn câu cùng nghĩa, câu đổi sang quá khứ đơn (viết lại câu)");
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
// câu điền: lời dặn; động từ trong ngoặc ngay sau chỗ trống
kho.filter((q) => q.type === "fill").forEach((q) => {
  assert.ok(q.q.startsWith("Write the correct form of the verb in brackets. "), "lời dặn câu điền: " + ten.get(q));
  assert.ok(/___ \(([^)]+)\)/.test(q.q), "động từ trong ngoặc ngay sau chỗ trống: " + ten.get(q));
});

/* ---------- Pronunciation: tính lại đáp án theo phiên âm ---------- */
// Âm trong Book map (tr. 5): Unit 1 /ə/, /ɜː/; Unit 2 /f/, /v/; Unit 3 /t/, /d/, /ɪd/ (đuôi -ed). Phụ âm /f/, /v/ nhìn chữ là thấy, nên câu
// Hiểu hỏi chỗ chữ không khớp âm (or đọc /ɜː/, o, a đọc /ə/; Rút ra N7-ck1-ta); gh đọc /f/ đã hỏi ở kho cuối kì I.
const AM = ["ə", "ɜː", "f", "v", "t", "d", "ɪd"];
// phiên âm Anh – Anh (Cambridge, Oxford), đối chiếu từ điển CMU lúc soạn (cmusphinx/cmudict): ER /ɜː/ (skirt, homework), AH0 /ə/ (carrot,
// pizza), F, V, đuôi T, D, IH D / AH D; từ đọc khác nhau giữa Anh – Anh và Anh – Mỹ (park, wanted) chỉ là lựa chọn sai hay ở câu đuôi -ed
const IPA = { skirt: "skɜːt", bed: "bed", balloon: "bəˈluːn", boat: "bəʊt", wanted: "ˈwɒntɪd", cried: "kraɪd", jumped: "dʒʌmpt", finished: "ˈfɪnɪʃt",
  homework: "ˈhəʊmwɜːk", morning: "ˈmɔːnɪŋ", sport: "spɔːt", story: "ˈstɔːri", move: "muːv", phone: "fəʊn", wet: "wet", coffee: "ˈkɒfi",
  stayed: "steɪd", stopped: "stɒpt", visited: "ˈvɪzɪtɪd", touched: "tʌtʃt", carrot: "ˈkærət", hot: "hɒt", nose: "nəʊz", two: "tuː",
  photo: "ˈfəʊtəʊ", travel: "ˈtrævl", pen: "pen", hotel: "həʊˈtel", talked: "tɔːkt", lived: "lɪvd", rained: "reɪnd", started: "ˈstɑːtɪd",
  pizza: "ˈpiːtsə", hand: "hænd", cake: "keɪk", park: "pɑːk" };
// từ của bài luyện âm A Closer Look 1 (tr. 11, 20, 30–31) và câu Pronunciation của Review 1 (tr. 38): không dùng lại
const SACH_AM = ("amazing learn yoga surf collect work column thirteen collecting dolls jogging thursday cousin early thirty violin activity vitamin avoid food active " +
  "breakfast affect fit vegetables favourite never fish for cooked watered collected passed cleaned donated helped volunteered provided soup proverb together " +
  "exercise earn hear decided listened watched laugh ghost rough").split(" ");
const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
// phiên âm đáp án câu Pronunciation của các kho Tiếng Anh 7 khác (đọc trong lời giải của câu đó: “<Từ> /…/”), để dò lộ ở đề “Ôn chủ đề”
const IPA_KHAC = {};
KHAC7.filter(({ q }) => q.topic === "Pronunciation").forEach(({ q }) => { const m = new RegExp("\\b" + q.o[0] + " /([^/]+)/", "i").exec(q.x); assert.ok(m, "lời giải câu Pronunciation của kho khác ghi phiên âm của đáp án: " + tenKhac.get(q)); IPA_KHAC[q.o[0]] = m[1]; });
let n = 0;
const tuPhatAm = new Map();
kho.concat(KHAC7.map((x) => x.q)).filter((q) => q.topic === "Pronunciation").forEach((q) => q.o.forEach((o) => {
  const at = ten.get(q) || tenKhac.get(q);
  assert.ok(!tuPhatAm.has(o.toLowerCase()), `từ “${o}” đã dùng ở ${tuPhatAm.get(o.toLowerCase())}, ${at}: mỗi câu phát âm một bộ từ riêng (cả các kho Tiếng Anh 7 khác)`); tuPhatAm.set(o.toLowerCase(), at);
}));
const daHoi = new Set();
kho.filter((q) => q.topic === "Pronunciation").forEach((q) => {
  assert.equal(q.type, "mc", "câu Pronunciation là trắc nghiệm: " + ten.get(q));
  q.o.forEach((o) => { assert.ok(IPA[o], "chưa có phiên âm của “" + o + "”: " + ten.get(q)); assert.ok(!SACH_AM.includes(o.toLowerCase()), `“${o}” là từ của bài luyện âm, Review 1 của sách: ` + ten.get(q)); });
  const am = q.o.map((o) => tachAm(IPA[o]));
  let dung, hoi;
  if (/^Which word has the sound \/([^/]+)\/\?$/.test(q.q)) { hoi = /\/([^/]+)\//.exec(q.q)[1]; dung = q.o.filter((o, i) => am[i].includes(hoi)); }
  else if (/^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.test(q.q)) {
    const [, chu, a] = /^In which word (?:is the letter|are the letters) (\w+) pronounced \/([^/]+)\/\?$/.exec(q.q); hoi = a;
    q.o.forEach((o) => assert.equal(o.toLowerCase().split(chu).length, 2, `“${o}” có đúng một chỗ chữ ${chu}: ` + ten.get(q)));
    dung = q.o.filter((o, i) => am[i].includes(hoi));
    if (dung.length === 1) assert.equal(am[q.o.indexOf(dung[0])].filter((x) => x === hoi).length, 1, "âm /" + hoi + "/ chỉ có ở chỗ chữ " + chu + ": " + ten.get(q));
  } else if (/^Which word has the ending -ed pronounced \/(t|d|ɪd)\/\?$/.test(q.q)) {
    hoi = /\/([^/]+)\//.exec(q.q)[1];
    q.o.forEach((o) => assert.ok(/ed$/.test(o), `“${o}” tận cùng bằng -ed: ` + ten.get(q)));
    const duoi = (a) => (a.slice(-2).join("") === "ɪd" ? "ɪd" : a[a.length - 1]);
    dung = q.o.filter((o, i) => duoi(am[i]) === hoi);
  } else assert.fail("câu Pronunciation chưa có cách tính: " + ten.get(q));
  assert.ok(AM.includes(hoi), `âm /${hoi}/ không có trong Book map Unit 1–3: ` + ten.get(q));
  daHoi.add(hoi);
  assert.deepEqual(dung, [q.o[0]], "đáp án tính lại khác: " + ten.get(q) + " → " + dung.join(", "));
  assert.ok(q.x.replace(/[ˈˌ]/g, "").includes("/" + IPA[q.o[0]].replace(/[ˈˌ]/g, "") + "/"), "lời giải ghi phiên âm của đáp án: " + ten.get(q));
  // lời giải chỉ nói đến từ của chính câu này
  Object.keys(IPA).filter((w) => new RegExp("\\b" + w + "\\b", "i").test(q.x)).forEach((w) => assert.ok(q.o.includes(w), `lời giải nhắc “${w}” của câu khác: ` + ten.get(q)));
  n++;
});
assert.deepEqual(AM.filter((a) => !daHoi.has(a)), [], "mỗi âm của Book map Unit 1–3 có ít nhất một câu hỏi");

/* ---------- ngữ pháp: tính lại đáp án ---------- */
const mot = (s) => s.toLowerCase();
// động từ: nguyên mẫu → [ngôi thứ ba số ít, quá khứ, V-ing]
const DT = { wash: ["washes", "washed", "washing"], cook: ["cooks", "cooked", "cooking"], have: ["has", "had", "having"], play: ["plays", "played", "playing"],
  shop: ["shops", "shopped", "shopping"], watch: ["watches", "watched", "watching"], read: ["reads", "read", "reading"], open: ["opens", "opened", "opening"],
  like: ["likes", "liked", "liking"], walk: ["walks", "walked", "walking"], swim: ["swims", "swam", "swimming"], dance: ["dances", "danced", "dancing"],
  exercise: ["exercises", "exercised", "exercising"], water: ["waters", "watered", "watering"], feed: ["feeds", "fed", "feeding"], send: ["sends", "sent", "sending"],
  pick: ["picks", "picked", "picking"], put: ["puts", "put", "putting"], bring: ["brings", "brought", "bringing"], work: ["works", "worked", "working"],
  come: ["comes", "came", "coming"], eat: ["eats", "ate", "eating"], fix: ["fixes", "fixed", "fixing"], take: ["takes", "took", "taking"], grow: ["grows", "grew", "growing"], go: ["goes", "went", "going"], make: ["makes", "made", "making"], help: ["helps", "helped", "helping"], clean: ["cleans", "cleaned", "cleaning"] };
const DANG = new Map();
Object.entries(DT).forEach(([v, [s3, qk, ing]]) => { DANG.set(v, [v, "base"]); DANG.set(s3, [v, "s3"]); if (!DANG.has(qk)) DANG.set(qk, [v, "past"]); DANG.set(ing, [v, "ing"]); });
// chủ ngữ: ngôi thứ ba số ít (s3) hay số nhiều, you, I (nh)
const CHU = { "my dad": "s3", lan: "s3", minh: "s3", "my best friend": "s3", "my cousin": "s3", "mr nam": "s3", "the library": "s3", "my grandma": "s3",
  "my grandmother": "s3", "our school": "s3", "my brother": "s3", "my uncle": "s3", "my brothers": "nh", "your parents": "nh", "many parents": "nh",
  "my dad and i": "nh", "my aunt and uncle": "nh", we: "nh", they: "nh", i: "nh", "many old people in our neighbourhood": "nh", nam: "s3", tom: "s3", "our class": "s3",
  "your friends": "nh", "our club": "s3" };
const NGOI3 = (sub) => CHU[mot(sub)] === "s3";
const QUA_KHU = /\b(last (summer|winter|week|month|year|weekend|night|sunday|saturday|friday)|yesterday|ago)\b/i;
const HIEN_TAI = /\b(every|usually|often|always|sometimes|never|on (mondays|tuesdays|wednesdays|thursdays|fridays|saturdays|sundays|weekdays|school days))\b/i;
const thi = (s) => (QUA_KHU.test(s) ? "qk" : HIEN_TAI.test(s) ? "ht" : null);
const chia = (v, sub, t) => { assert.ok(DT[v] && t && CHU[mot(sub)], `chưa có động từ, thì, chủ ngữ trong bảng: ${v}, ${t}, ${sub}`); return t === "qk" ? DT[v][1] : NGOI3(sub) ? DT[v][0] : v; };
const phuDinh = (v, sub, t) => (t === "qk" ? "didn't " : NGOI3(sub) ? "doesn't " : "don't ") + v;
const tachTu = (s) => mot(s).replace(/[^a-z' -]+/g, " ").split(/\s+/).filter(Boolean);
const chuNgu = (s) => Object.keys(CHU).sort((a, b) => b.length - a.length).find((k) => (" " + tachTu(s).join(" ") + " ").startsWith(" " + k + " "));
// câu hiện tại đơn (Unit 1): chủ ngữ theo bảng CHU; Do / Does + chủ ngữ + nguyên mẫu; don't / doesn't + nguyên mẫu; động từ chia theo chủ ngữ
const hienTaiDung = (s) => {
  const w = tachTu(s);
  if (w[0] === "do" || w[0] === "does") { const c = chuNgu(w.slice(1).join(" ")); if (!c) return false; const v = w[1 + c.split(" ").length]; return (w[0] === "does") === (CHU[c] === "s3") && DANG.has(v) && DANG.get(v)[1] === "base"; }
  const c = chuNgu(s); assert.ok(c, "chưa có chủ ngữ trong bảng CHU: " + s);
  const i = c.split(" ").length, x = w[i];
  if (x === "don't" || x === "doesn't") return (x === "doesn't") === (CHU[c] === "s3") && DANG.has(w[i + 1]) && DANG.get(w[i + 1])[1] === "base";
  return DANG.has(x) && DANG.get(x)[1] === (CHU[c] === "s3" ? "s3" : "base");
};
// động từ chỉ sự yêu thích + V-ing (Unit 1, tr. 10: like, love, enjoy, hate thường đi với -ing): sau enjoy không có to + động từ
const thichDung = (s) => !/\benjoy(s|ed)? to\b/i.test(s) && /\b(like|love|enjoy|hate)(s|d|ed)? \w+ing\b/i.test(s);
// câu đơn (Unit 2): một mệnh đề; hai mệnh đề nối bằng “, and / but / so / or” hay because, when… thì không phải câu đơn
const cauDon = (s) => !/, (and|but|so|or) /.test(s) && !/\b(because|when|while|if)\b/i.test(s);
// câu đơn có chủ ngữ ngôi thứ ba và nhiều động từ (Unit 2): mọi động từ chính chia theo chủ ngữ
const dongTuDung = (s) => { const c = chuNgu(s.replace(/^Every morning, /, "")); assert.ok(c, "chưa có chủ ngữ: " + s); const vs = tachTu(s).filter((x) => DANG.has(x) && DANG.get(x)[1] !== "ing"); return vs.length > 0 && vs.every((x) => DANG.get(x)[1] === (CHU[c] === "s3" ? "s3" : "base")); };
// chủ ngữ, động từ của câu đơn hỏi trong đề (đọc tay theo sách: chủ ngữ là người, vật làm việc; động từ chỉ việc làm)
const SV = { "Every morning, my grandma walks around the lake.": { subject: "my grandma", verb: "walks" },
  "Many old people in our neighbourhood dance in the park every evening.": { subject: "many old people in our neighbourhood", verb: "dance" } };
// câu quá khứ đơn đúng (Unit 3): sau did / didn't là nguyên mẫu; dạng quá khứ theo bảng DT (không có sended, worked sau didn't); có tín hiệu
// quá khứ thì động từ chính đầu tiên ở quá khứ
const quaKhuDung = (s) => {
  const w = tachTu(s);
  if (w.some((x) => /ed$/.test(x) && !DANG.has(x) && DT[x.slice(0, -2)])) return false;
  const iDid = w.findIndex((x) => x === "did" || x === "didn't");
  if (iDid >= 0) { const v = w.slice(iDid + 1).find((x) => DANG.has(x)); return !!v && DANG.get(v)[1] === "base"; }
  const v = w.find((x) => DANG.has(x));
  return !!v && DANG.get(v)[1] === "past";
};
// Everyday English
const MEO = { headache: /^You should rest in a quiet room\.$/, sleep: /^You shouldn't use your phone in bed\.$/, toothache: /^You can see a dentist\.$/ };
const XAU = /\b(loud music|computer games all evening|stay up late|cup of coffee after dinner|play games until late|watch TV in your bedroom|eat sweets|shouldn't brush your teeth|drink soft drinks)\b/;
const KHEN = ["Sounds like great work!", "That's fantastic!", "Great job!", "Well done!", "That's wonderful!"];
const KHONG_KHEN = ["I'm sorry.", "You're welcome.", "Never mind.", "Good luck!", "Take care!", "Good night!", "Me too!", "Thanks a lot!"];
const khen = (q) => { const d = q.o.filter((o) => KHEN.includes(o)); assert.equal(d.length, 1, "đúng một lời khen"); q.o.filter((o) => o !== d[0]).forEach((o) => assert.ok(KHONG_KHEN.includes(o), "lựa chọn sai không là lời khen: " + o)); return d[0]; };
const meo = (k) => (q) => { const d = q.o.filter((o) => MEO[k].test(o)); assert.equal(d.length, 1, "đúng một lời khuyên hợp"); assert.ok(!XAU.test(d[0])); q.o.filter((o) => o !== d[0]).forEach((o) => assert.ok(XAU.test(o), "lựa chọn sai là lời khuyên có hại: " + o)); return d[0]; };
const CHECKS = [
  // Unit 1: hiện tại đơn, động từ chỉ sự yêu thích + V-ing, Everyday English (nói thích, không thích)
  { ng: 1, has: "his car in front of our house every Sunday morning", right: (q) => { q.o.forEach((o) => assert.ok(/^(is )?wash/.test(o), "lựa chọn là dạng của wash")); return chia("wash", "My dad", thi(q.q)); } },
  { has: "– Do you like painting? –", right: (q) => { assert.ok(/I paint pictures/.test(q.q), "lời sau cho biết người nói thích: đáp lời khẳng định"); const d = q.o.filter((o) => /^Yes, (I do|I love it|very much)\.$/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "enjoys to cook", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("enjoys to cook", "enjoys " + DT.cook[2]); assert.ok(!thichDung(c) && thichDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "enjoys to cook"; } },
  { ng: 1, has: "Lan's piano lesson is at 5 p.m. every Friday.", right: (q) => { const want = `Lan ${chia("have", "Lan", thi(q.q))} a piano lesson at 5 p.m. every Friday.`; assert.deepEqual(q.o.filter((o) => hienTaiDung(o) && thi(o) === "ht"), [want], "đúng một câu đúng luật"); return want; } },
  { has: "What do you like doing at the weekend?", right: (q) => { const d = q.o.filter((o) => /^I like \w+ing\b/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: "", order: "How often", right: (q) => {
    const [, tro, chu, v] = /^How often (do|does) (.+?) (\w+) fishing\?$/.exec(q.o.join(" "));
    assert.ok((tro === "does") === NGOI3(chu) && DANG.get(v)[1] === "base", "câu hỏi hiện tại đơn: do / does theo chủ ngữ, động từ nguyên mẫu"); return null;
  } },
  { ng: 1, has: "(shop) at the night market", right: (q) => {
    assert.ok(/loves ___ \(shop\)/.test(q.q) && thichDung(q.q.replace(/___ \(shop\)/, DT.shop[2])), "sau love là V-ing");
    assert.deepEqual(q.ans.slice(1), ["to shop"], "sau love cũng dùng được to + động từ (sách tr. 10: thường dùng -ing): nhận cả to shop"); return DT.shop[2];
  } },
  { has: "How much time do you spend on your hobby every day?", right: (q) => { const d = q.o.filter((o) => /^About \w+ (hours?|minutes)\.$/.test(o)); assert.equal(d.length, 1); return d[0]; } },
  { ng: 1, has: DUNG, tf4: "My brothers doesn't eat", right: (q) => q.o.map(hienTaiDung) },
  // Unit 2: câu đơn, Everyday English (lời khuyên sức khoẻ)
  { ng: 1, has: "What is the subject of this simple sentence?", right: (q) => { const c = SV_HOI.exec(q.q)[2]; assert.ok(cauDon(c) && SV[c] && mot(chuNgu(c.replace(/^Every morning, /, ""))) === SV[c].subject, "câu đơn, chủ ngữ theo bảng CHU"); return SV[c].subject; } },
  { has: "– I have a headache. –", right: meo("headache") },
  { ng: 1, has: "", order: "My dad and I", right: (q) => { const c = q.o.join(" "); assert.ok(cauDon(c) && dongTuDung(c) && / swim and play tennis /.test(c), "câu đơn: một chủ ngữ, hai động từ nối bằng and"); return null; } },
  { ng: 1, has: "What is the verb in this simple sentence?", right: (q) => { const c = SV_HOI.exec(q.q)[2]; assert.ok(cauDon(c) && SV[c] && DANG.has(SV[c].verb) && hienTaiDung(c), "câu đơn, động từ theo bảng DT"); return SV[c].verb; } },
  { ng: 1, has: "Nam exercises in the morning. He also exercises", right: (q) => {
    const [, a, v, x, y] = /^(\w+) (\w+) (.+)\. He also \2 (.+)\.$/.exec(CUNG.exec(q.q)[1]), want = `${a} ${v} ${x} and ${y}.`;
    assert.ok(cauDon(want) && dongTuDung(want), "câu gộp là câu đơn, động từ chia theo chủ ngữ");
    assert.deepEqual(q.o.filter((o) => dongTuDung(o) && / and in the /.test(o)), [want], "đúng một câu gộp đúng nghĩa, đúng luật"); return want;
  } },
  { has: "– I can't sleep well at night. –", right: (q) => { assert.ok(/leave my phone in the living room/.test(q.q), "lời đáp sau nói về điện thoại"); return meo("sleep")(q); } },
  { ng: 1, has: "Which of these is a simple sentence?", right: (q) => { const d = q.o.filter(cauDon); assert.equal(d.length, 1); return d[0]; } },
  { has: "– I have a toothache. –", right: meo("toothache") },
  { ng: 1, has: "feed her chickens", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("feed her chickens", "feeds her chickens"); assert.ok(cauDon(c) && !dongTuDung(c) && dongTuDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "feed her chickens"; } },
  // Unit 3: quá khứ đơn, Everyday English (lời khen)
  { ng: 1, has: "200 warm coats", right: (q) => chia("send", "our school", thi(q.q)) },
  { has: "– Our class made a big poster about saving water", right: khen },
  { ng: 1, has: "our class fix the broken desks", right: (q) => { const c = LOI.exec(q.q)[1], dung = c.replace("our class fix", "our class " + chia("fix", "our class", thi(c))); assert.ok(!quaKhuDung(c) && quaKhuDung(dung) && q.x.includes(dung), "câu sửa đúng luật, có trong lời giải"); return "fix"; } },
  { ng: 1, has: "(bring) his old books", right: (q) => chia("bring", "my brother", thi(q.q)) },
  { ng: 1, has: "Choose the correct sentence in the past simple:", right: (q) => {
    const c = QK.exec(q.q)[1], [, a, v, x] = /^(Our club) (\w+) (.+) every month\.$/.exec(c);
    assert.ok(thi(c) === "ht" && DANG.get(v)[1] === "s3", "câu cho là câu hiện tại đơn có every month");
    const want = `${a} ${chia(DANG.get(v)[0], a, "qk")} ${x} last month.`;
    assert.deepEqual(q.o.filter((o) => quaKhuDung(o) && thi(o) === "qk"), [want], "đúng một câu quá khứ đơn đúng luật"); return want;
  } },
  { has: "– We cooked a big lunch for the people who clean our streets.", right: (q) => { assert.ok(/– Thank you\./.test(q.q), "lời đáp sau là cảm ơn: lời khen"); return khen(q); } },
  { ng: 1, has: "(come) to school to help us", right: (q) => chia("come", "many parents", thi(q.q)) },
  { ng: 1, has: "", order: "Who", right: (q) => { const c = q.o.join(" "); assert.ok(quaKhuDung(c) && thi(c) === "qk" && /^Who took /.test(c), "câu hỏi quá khứ đơn với Who làm chủ ngữ: động từ ở dạng quá khứ"); return null; } },
  { has: "– Our families built a small playground", right: (q) => { assert.ok(/– Thank you\./.test(q.q), "lời đáp sau là cảm ơn: lời khen"); return khen(q); } }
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
const TU = { 1: ["gardening", "glue", "insects", "take on", "dollhouse", "horse riding", "outdoor", "benefits", "yoga", "cardboard", "sets", "belong to"],
  2: ["suncream", "dim", "active", "lip balm", "viruses", "protein", "mask", "crowds", "indoors"],
  3: ["litter", "tutors", "proud", "elderly", "rural", "exchange", "clean-up", "mountainous", "provides"] };
const GOC = { benefits: "benefit", sets: "set", "belong to": "belongs to", tutors: "tutor", provides: "provide" }; // chữ tìm trong trang sách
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
  const deBai = kho.map((q) => ({ at: ten.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })).concat(KHAC7.map(({ q }) => ({ at: tenKhac.get(q), k: goc(q.q + (q.o ? q.o.join("|") : "")) })));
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
   câu cùng chủ đề của các kho Tiếng Anh 7 khác (Unit 1–3: kho cuối kì I; Pronunciation, Reading: cả ba kho; các đoạn đọc khác nhau cùng
   hiện): dò thêm mọi cặp câu cùng chủ đề có ít nhất một câu của kho này (DA_XEM_CHU_DE). */
const NGU_PHAP = new Set(("a an the of to in on at for from with by about and or but so than as if when while because before after is are was were be been am have has had do does did will would can could should must might may not no i you he she it we they me " +
  "him her us them my your his its our their this that these those there here what where who how which why yet since ago already ever never just very too more most all some any one every each other also up out down off around away into over like much many few little lot lots").split(" "));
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
// đã xem tay; cả dòng của tests/soat-nhap.js (dò mọi từ của đáp án, cả lựa chọn sai của câu kia; Phiên N7-gk1-ta)
const DA_XEM = [];
assert.deepEqual(lo.filter((s) => !DA_XEM.includes(s)), [], "đáp án có ở câu cùng hiện đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// đề “Ôn chủ đề”: câu cùng chủ đề của các kho Tiếng Anh 7 khác; không trùng đáp án; dò lộ mọi cặp có ít nhất một câu của kho này
const tenCD = (q) => ten.get(q) || tenKhac.get(q);
const chungCD = (t) => (/^Unit /.test(t) ? CK1 : KHAC7).map((x) => x.q).filter((q) => q.topic === t);
{
  const daAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : null);
  kho.forEach((q) => { const a = daAn(q); if (a === null) return; CK1.map((x) => x.q).concat(chungCD("Pronunciation"), chungCD("Reading")).forEach((o) => assert.ok(goc(daAn(o) || "") !== goc(a), `${ten.get(q)} trùng đáp án “${a}” với ${tenKhac.get(o)}`)); });
}
const loCD = TOPICS.flatMap((t) => doLo(kho.concat(chungCD(t)).filter((q) => q.topic === t), tenCD, (a, b) => ten.has(a) || ten.has(b), t === "Reading")).filter((s) => !lo.includes(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề của các kho Tiếng Anh 7 khác (đề “Ôn chủ đề”, xem tay):\n" + loCD.join("\n"));
// dòng của tests/soat-nhap.js (dò cả lựa chọn sai của câu kia) đã xem tay: “feel active” chỉ là lựa chọn sai của câu put on weight ở kho cuối
// kì I, không chỉ ra từ nào hợp chỗ trống của câu active; bộ dò của script này không tính lựa chọn sai nên không báo dòng này.
const DA_XEM_CHU_DE = ["ta7-ck1-ngau-nhien#13 → ta7-gk1-de1#16: active"];
assert.deepEqual(loCD.filter((s) => !DA_XEM_CHU_DE.includes(s)), [], "đáp án có ở câu cùng chủ đề của kho khác đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cauCua("collecting pictures of ___ like bees and ants."), e = cauCua("My grandpa enjoys ___ very much.");
  const gia = Object.assign({}, e, { x: e.x + " Many small insects live in a garden." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => /: insect$/.test(s)), "bộ dò phải bắt được đáp án từ vựng ở lời giải câu khác");
  const c = cauCua("his car in front of our house every Sunday morning");
  const gia2 = Object.assign({}, e, { x: e.x + " My grandpa washes his car on Sundays." });
  assert.ok(doLo([c, gia2], (q) => q.topic).some((s) => /: wash$/.test(s)), "bộ dò phải bắt được đáp án là động từ (bỏ đuôi -es) ở lời giải câu khác");
  const hoi = { topic: "Unit 1 · Hobbies", type: "mc", q: "– ___ your parents like gardening? – Yes, they do.", o: ["Do", "Does", "Is", "Are"], x: "Your parents = they, so we use Do.", lv: 2 };
  const gia2b = Object.assign({}, e, { x: e.x + " Do your parents grow vegetables?" });
  assert.ok(doLo([hoi, gia2b], (q) => q.topic).some((s) => /: do your parent$/.test(s)), "bộ dò phải bắt được đáp án một từ ngữ pháp cùng chữ sau nó");
  const f = cauCua("Which word has the sound /ɜː/?"), g = cauCua("Which word has the sound /v/?");
  const gia3 = Object.assign({}, g, { x: g.x + " Skirt /skɜːt/ has /ɜː/." });
  assert.ok(doLo([f, gia3], (q) => q.topic).length >= 1, "bộ dò phải bắt được từ, phiên âm của đáp án câu phát âm");
  const r = cauCua("How long does it take Vy to finish one story?"), ck = chungCD("Reading").find((q) => !ten.has(q));
  const gia4 = Object.assign({}, ck, { x: ck.x + " It took about two weeks." });
  PSG_KHAC.set(gia4, PSG_KHAC.get(ck));
  assert.ok(doLo([r, gia4], tenCD, (x, y) => ten.has(x) || ten.has(y), true).some((s) => /: about two week$/.test(s)), "bộ dò phải bắt được đáp án Reading ở câu của đoạn khác (đề “Ôn chủ đề”)");
  const u = cauCua("There is a lot of ___ on the beach"), ck2 = CK1.map((x) => x.q).find((q) => q.topic === "Unit 3 · Community Service");
  const gia5 = Object.assign({}, ck2, { x: ck2.x + " There was a lot of litter." });
  assert.ok(doLo([u, gia5], tenCD, (x, y) => ten.has(x) || ten.has(y)).some((s) => /: litter$/.test(s)), "bộ dò phải bắt được đáp án Unit ở câu cùng chủ đề của kho cuối kì I");
}

/* ---------- không gần trùng câu của kho Tiếng Anh 6, 8 (6-ta.js, 8-ta.js) và các kho Tiếng Anh 7 khác ----------
   Đề bài cùng lựa chọn (mảnh sắp xếp, ý đúng/sai) có từ 4 cặp hai từ liền nhau chung với một câu của các kho đó và số cặp chung từ một
   nửa số cặp của câu ít cặp hơn thì báo. Không tính lời dặn chuẩn (TU_CHUNG) và cặp có ở từ 3% số câu đem so. Với kho cuối kì I: không
   có chuỗi 6 từ của đề bài trùng đề bài câu nào (đoạn đầu nhóm lớp 7 giữa kì I). */
const TU_CHUNG = ["Read the text. Then answer the questions.", "Read the text again. Is each sentence true or false?", "Which part of the sentence is wrong?",
  "Choose the sentence closest in meaning:", "Put the words in the correct order.", "Is each sentence grammatically correct?", "Write the correct form of the verb in brackets.",
  "What is the best title for the text?", "Which word has the sound", "In which word are the letters", "In which word is the letter", "Which word has the ending -ed pronounced",
  "Choose the correct sentence with the same meaning:", "Choose the correct negative sentence:", "What is the subject of this simple sentence?",
  "What is the verb in this simple sentence?", "Which of these is a simple sentence?"];
const boChung = (s) => TU_CHUNG.reduce((a, l) => a.split(l).join(" | "), String(s));
{
  const ta68 = BANKS.filter((b) => b.file === "6-ta.js" || b.file === "8-ta.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q })));
  const khac = ta68.concat(KHAC7.map(({ q, b }) => ({ id: tenKhac.get(q) || b.id, q })));
  const cap2 = (s) => { const w = boChung(s).toLowerCase().replace(/[^a-z'|]+/g, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const chu = (q) => [q.q].concat(q.o || []).join(" | ");
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(chu(q))).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capCua = (q) => new Set(cap2(chu(q)).filter((c) => (df[c] || 0) < 0.03 * tatCa.length));
  const gan = kho.flatMap((q) => { const c = capCua(q); return khac.map((o) => { const d = capCua(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng câu của 6-ta.js, 8-ta.js, các kho Tiếng Anh 7 khác:\n" + gan.join("\n"));
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Tiếng Anh 6, 8 hay kho Tiếng Anh 7 khác");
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
  const f7 = SACH.find((f) => /lop-7[\\/]tieng-anh-7[\\/]/.test(f));
  assert.ok(f7, "OnUp-Book có Tiếng Anh 7");
  const raw = fs.readFileSync(f7, "utf8"), parts = raw.split(/=== page-\d+ · ([^=]+) ===/), trang = {};
  for (let i = 1; i < parts.length; i += 2) { const m = /trang in (\d+)/.exec(parts[i]); if (m) trang[+m[1]] = (trang[+m[1]] || "") + parts[i + 1]; }
  // trang của từng Unit (Contents: Unit 1 tr. 8, Unit 2 tr. 18, Unit 3 tr. 28, Review 1 tr. 38, Unit 4 tr. 40), Glossary Units 1–3 tr. 136
  // (chữ OCR của trang này lẫn cột, nên tính cả trang)
  const BAT_DAU = { 1: 8, 2: 18, 3: 28, 4: 38 }, HET_REVIEW1 = 40, GLOSSARY = [136].map((t) => trang[t] || "").join(" ");
  const mucLuc = fs.readFileSync(path.join(path.dirname(f7), "README.md"), "utf8");
  Object.entries(UNITS).forEach(([u, t]) => {
    assert.ok(mucLuc.includes(`| ${BAT_DAU[u]} | page-${String(BAT_DAU[u] + 1).padStart(3, "0")} | Unit ${u}: ${t} |`), `mục lục ghi Unit ${u}: ${t}, trang in ${BAT_DAU[u]}`);
    let s = ""; for (let k = BAT_DAU[u]; k < BAT_DAU[+u + 1]; k++) s += trang[k] || "";
    assert.ok(s.replace(/\s+/g, "").toUpperCase().includes(t.replace(/\s+/g, "").toUpperCase()), `trang của Unit ${u} ghi tên ${t}`);
  });
  assert.ok(mucLuc.includes("| 38 | page-039 | Review 1 |"), "mục lục ghi Review 1, trang in 38");
  const trangDen = (a, b) => { let s = ""; for (let t = a; t < b; t++) s += " " + (trang[t] || ""); return s; };
  const chuUnit = (u) => (trangDen(BAT_DAU[u], BAT_DAU[u + 1]) + " " + GLOSSARY).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  Object.entries(TU).forEach(([u, ws]) => { const c = chuUnit(+u); ws.forEach((t) => assert.ok(c.includes(GOC[t] || t), `từ “${GOC[t] || t}” không có trong trang của Unit ${u}`)); });
  // từ đã học: câu của Unit N chỉ dùng từ có trong sách Tiếng Anh 4, 5, 6 (hai tập mỗi lớp) và các trang lớp 7 đến hết Unit N, cộng Glossary
  // Units 1–3; câu Pronunciation, Reading đến hết Review 1. TEN: tên riêng; META: chữ lời giải dùng để gọi tên phần của câu.
  const TEN = "vy linh lucy".split(" ");
  const META = "clause clauses noun nouns verb verbs adjective adjectives syllable syllables stressed pronounced letters letter base form plural subject".split(" ");
  const tuSach = (s) => new Set(s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' -]+/g, " ").split(/[\s-]+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  const CU = SACH.filter((f) => /lop-[456][\\/]tieng-anh-/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join(" ");
  const hocDen = (het) => { const s = tuSach(CU + " " + trangDen(1, het) + " " + GLOSSARY); TEN.concat(META).forEach((w) => s.add(w)); return s; };
  const HOC = { 0: hocDen(HET_REVIEW1) }; [1, 2, 3].forEach((u) => (HOC[u] = hocDen(BAT_DAU[u + 1])));
  const BQT = { broke: "break", flew: "fly", taught: "teach", gave: "give", stood: "stand", went: "go", made: "make", took: "take", came: "come", bought: "buy", met: "meet", learnt: "learn", sold: "sell", showed: "show", ate: "eat", drank: "drink", sang: "sing", kept: "keep",
    held: "hold", found: "find", wore: "wear", won: "win", put: "put", told: "tell", forgot: "forget", fell: "fall", got: "get", saw: "see", thought: "think", heard: "hear", began: "begin", chose: "choose", chosen: "choose", meant: "mean",
    sent: "send", brought: "bring", grew: "grow", spent: "spend", wrote: "write", read: "read", fed: "feed", felt: "feel", left: "leave", built: "build" };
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
  const khac = BANKS.filter((b) => !/^ta7-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + [q.q, q.x].concat(q.o || [], q.ans || [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, " + tf4.length + " câu đúng/sai 4 ý, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("TA7 GK1 OK");
