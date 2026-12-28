// Kiểm tra bốn đề lớp 5 cuối kì I soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/5-toan.js: toan5-ck1-hn2026, toan5-ck1-hcm2026;
// data/banks/5-tv.js: tv5-ck1-hn2026, tv5-ck1-hcm2026; Phiên N5-dc1-toan-tv). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề
// theo đề chung của Sở”. Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó (cùng DE_TAI, KHOA).
// Kiểm tra từng đề: danh mục (tên, mã đọc bằng Quiz.deptOf, khối, môn, file, số phút, pts 10, auto, không pool, chỉ gắn ck1-l5, không ở from của đề ngẫu nhiên
// nào); từng câu đúng phần, dạng, chủ đề, mức, điểm ở KHUNG, gộp lại đúng số câu, điểm từng câu của đề thật (THAT; Tiếng Việt: điểm đề thật quy về phần 5
// điểm, lệch không quá 0,3), thang câu Viết đi qua đúng mốc từng khối; chủ đề đúng chữ của ma trận kho cuối kì I; lời dặn; gọi người làm bài là “bạn”.
// Toán: tính lại mọi đáp án bằng số hữu tỉ chính xác từ số liệu đọc ở đề bài, ở hình (thẻ số, đường cao, nửa hình tròn, mặt mái hình thang, bảng, hình
// thang, hình tam giác, hình tròn; số đo đúng tỉ lệ hình), lựa chọn sai không bằng đáp án; thử lại mọi đẳng thức, bất đẳng thức của lời giải, thang chấm
// (tests/doc-toan5.js). Tiếng Việt: chữ trích trong ngoặc kép có trong bài đọc, bài thơ hay trong câu; câu đọc hiểu có chỗ dựa trong bài (CU); bài thơ năm
// khổ bốn dòng, mỗi dòng năm tiếng, vần, thanh; từ đồng nghĩa, đại từ, nghĩa của từ, dấu gạch ngang đọc lại bằng bảng từ.
// Rồi: không lặp bối cảnh, đề tài của đề thật (DE_TAI); dò lộ (mọi câu cùng hiện): đáp án, ý chính của câu này không có ở lời dặn, đề bài, hình của câu khác, ở lời
// giải câu đứng trước (DO_LO=1 in các dòng); đề bài không trùng, không chuỗi 6 từ nào trùng đề bài câu khác cùng file; không chuỗi 8 từ nào trùng câu, đoạn
// đọc của mọi kho khác, trùng giữa hai đề cùng môn, trùng chữ OCR của Toán, Tiếng Việt, Ngữ văn lớp 4–7 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ);
// không trang nào của Toán 5 tập một có từ ba số liệu của một câu. Tự thử với khung, đáp án, hình, câu thơ, chỗ lộ cố ý viết sai.
// Chạy: node tests/theoso-toan-tv5-ck1.js → in TOAN TV5 DC1 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatLoiDan, soatTenSo, docLich } = require("./de-chung.js");
const D5 = require("./doc-toan5.js"), { F, add, sub, mul, div, cmp, eq, toNum, PI, fr, vn, lamTron, ev, quyDoi, dangThuc, dungChuoi, gan } = D5;
const { soChu, gon, khoTho, tieng, thanh, van, boChuThich, sum } = require("./doc-van.js");
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), POOL = { "Toán": BANKS.find((b) => b.id === "toan5-ck1-ngau-nhien"), "Tiếng Việt": BANKS.find((b) => b.id === "tv5-ck1-ngau-nhien") };

/* ---------- khung của đề thật ----------
   cau: [câu của đề thật, phần trong app, dạng, chủ đề, mức, điểm, đoạn chung]; một câu của đề thật có thể thành vài câu trong app (đúng/sai nhiều ý, bài nhiều ý). that:
   điểm từng câu của đề thật (Toán: tổng 10; Tiếng Việt: phần đọc hiểu và kiến thức, Hà Nội 7, TP.HCM 8 điểm, app quy về 5). khoi: các khối của thang câu Viết, đề
   thật 10 điểm, app 5. Nguồn: Toán TP.HCM, Tiếng Việt TP.HCM theo hướng dẫn chấm Sở công bố ngày 22/12/2026; Toán, Tiếng Việt Hà Nội theo đề ngày 18/12/2026, điểm từng
   câu theo đáp án tham khảo của iRuka (chưa thấy hướng dẫn chấm của Sở). */
const P1 = "Phần I. Trắc nghiệm", DH = "Đọc hiểu", KT = "Kiến thức tiếng Việt", VI = "Viết";
const STP = "Số thập phân", SS = "So sánh số thập phân", LT = "Làm tròn số thập phân", DT = "Đơn vị đo diện tích", NH = "Nhân số thập phân", CH = "Chia số thập phân", CT = "Cộng, trừ số thập phân", TG = "Hình tam giác", HT = "Hình thang", TR = "Hình tròn";
const KHUNG = {
  "toan5-ck1-hn2026": { noi: "Hà Nội", ma: "toán hn26", mon: "Toán", phut: 40, dan: ["Phần I trắc nghiệm 4 điểm", "bốn bài 6 điểm", "cùng bố mẹ chấm từng ý theo thang"],
    cau: [["1", P1, "mc", STP, 1, 0.5], ["2", P1, "mc", "Hỗn số", 1, 0.5], ["3", P1, "mc", LT, 1, 0.5], ["4", P1, "mc", SS, 2, 0.5], ["5", P1, "mc", TG, 1, 0.5], ["6", P1, "mc", "Cộng, trừ phân số", 2, 0.5], ["7", P1, "tf", DT, 2, 0.25],
      ["7", P1, "tf", DT, 2, 0.25], ["8", P1, "num", TR, 3, 0.5], ["Bài 1", "Bài 1. Bốn phép tính", "num", CT, 1, 0.5], ["Bài 1", "Bài 1. Bốn phép tính", "num", CT, 1, 0.5], ["Bài 1", "Bài 1. Bốn phép tính", "num", NH, 2, 0.5],
      ["Bài 1", "Bài 1. Bốn phép tính", "num", CH, 2, 0.5], ["Bài 2", "Bài 2. Mặt mái hình thang", "essay", HT, 2, 1, "hn26-mai-ngoi"], ["Bài 2", "Bài 2. Mặt mái hình thang", "essay", TG, 3, 1, "hn26-mai-ngoi"],
      ["Bài 3", "Bài 3. So sánh quãng đường", "essay", SS, 2, 1], ["Bài 4", "Bài 4. Tính giá trị biểu thức", "num", NH, 3, 1]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 0.5, 6: 0.5, 7: 0.5, 8: 0.5, "Bài 1": 2, "Bài 2": 2, "Bài 3": 1, "Bài 4": 1 } },
  "toan5-ck1-hcm2026": { noi: "TP.HCM", ma: "toán hcm26", mon: "Toán", phut: 35, dan: ["Phần I trắc nghiệm 3 điểm", "năm bài 7 điểm", "không dùng máy tính cầm tay", "cùng bố mẹ chấm từng ý theo thang"],
    cau: [["1", P1, "mc", STP, 1, 0.5], ["2", P1, "mc", SS, 1, 0.5], ["3", P1, "mc", LT, 1, 0.5], ["4", P1, "mc", DT, 2, 0.5], ["5", P1, "tf", HT, 1, 0.5], ["5", P1, "tf", STP, 1, 0.5], ["6", "Bài 1. Nhân số thập phân", "num", NH, 2, 1],
      ["7", "Bài 2. Diện tích hình tam giác", "num", TG, 1, 1], ["8", "Bài 3. Viết và tính biểu thức", "essay", NH, 2, 2], ["9", "Bài 4. Câu lạc bộ Vườn Xanh", "essay", HT, 2, 1], ["9", "Bài 4. Câu lạc bộ Vườn Xanh", "essay", CH, 3, 1],
      ["10", "Bài 5. Chọn cách nào?", "essay", TR, 3, 1]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 1, 6: 1, 7: 1, 8: 2, 9: 2, 10: 1 }, hinhHoc: 4 }, // số và phép tính 60%, hình học và đo lường 40%
  "tv5-ck1-hn2026": { noi: "Hà Nội", ma: "tv hn26", mon: "Tiếng Việt", phut: 60, dan: ["đọc hiểu và kiến thức tiếng Việt 5 điểm, viết 5 điểm", "không có đọc thành tiếng, nói và nghe", "cùng bố mẹ chấm từng ý theo thang"],
    cau: [["1", DH, "mc", DH, 1, 0.25, "hn26-thung"], ["2", DH, "mc", DH, 2, 0.25, "hn26-thung"], ["3", DH, "mc", DH, 1, 0.25, "hn26-thung"], ["4", DH, "tf", DH, 1, 0.25, "hn26-thung"], ["4", DH, "tf", DH, 2, 0.25, "hn26-thung"], ["4", DH, "tf", DH, 1, 0.25, "hn26-thung"],
      ["5", DH, "essay", DH, 3, 1, "hn26-thung"], ["6", KT, "mc", "Dấu gạch ngang", 1, 0.25], ["7", KT, "match", "Từ đồng nghĩa", 2, 1], ["8", KT, "mc", "Đại từ", 1, 0.25], ["9", KT, "tf", "Từ đa nghĩa", 1, 0.25], ["9", KT, "tf", "Từ đa nghĩa", 1, 0.25],
      ["10", KT, "essay", "Từ đa nghĩa", 3, 0.5], [VI, VI, "essay", VI, 3, 5]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 1, 5: 1.5, 6: 0.5, 7: 1, 8: 0.5, 9: 0.5, 10: 0.5 }, khoi: [0.5, 0.5, 2, 0.5, 0.5, 0.5, 0.5] },
  "tv5-ck1-hcm2026": { noi: "TP.HCM", ma: "tv hcm26", mon: "Tiếng Việt", phut: 70, dan: ["đọc hiểu và kiến thức tiếng Việt 5 điểm, viết 5 điểm", "không có đọc thành tiếng, nói và nghe", "cùng bố mẹ chấm từng ý theo thang"],
    cau: [["1", DH, "mc", DH, 1, 0.25, "hcm26-pho"], ["2", DH, "match", DH, 1, 0.5, "hcm26-pho"], ["3", DH, "fill", DH, 1, 0.25, "hcm26-pho"], ["4", DH, "mc", DH, 1, 0.25, "hcm26-pho"], ["5", DH, "essay", DH, 2, 0.5, "hcm26-pho"], ["6", DH, "essay", DH, 3, 0.75, "hcm26-pho"],
      ["7", DH, "essay", DH, 3, 0.5, "hcm26-pho"], ["8", KT, "mc", "Từ đồng nghĩa", 1, 0.25], ["9", KT, "fill", "Danh từ, động từ, tính từ", 1, 0.25], ["9", KT, "fill", "Danh từ, động từ, tính từ", 1, 0.25], ["10", KT, "essay", "Từ đa nghĩa", 2, 0.75],
      ["11", KT, "essay", "Dấu gạch ngang", 3, 0.5], [VI, VI, "essay", VI, 3, 5]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 1, 6: 1, 7: 1, 8: 0.5, 9: 0.5, 10: 1, 11: 1 }, khoi: [1, 1.5, 1.5, 0.75, 0.25] }
};
const laToan = (b) => b.subject === "Toán";
const DE = BANKS.filter((b) => /^(toan|tv)5-ck1-/.test(b.id) && soatTenSo(b) !== null).sort((a, b) => Object.keys(KHUNG).indexOf(a.id) - Object.keys(KHUNG).indexOf(b.id));
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề Toán 5, Tiếng Việt 5 theo đề của Sở trong danh mục phải có khung ở KHUNG");
const ten = new Map(), datTen = (b, ma) => b.questions.forEach((q, i) => ten.set(q, (ma || KHUNG[b.id].ma) + "#" + (i + 1)));
DE.forEach((b) => datTen(b));
const ALL = DE.flatMap((b) => b.questions), TOAN = DE.filter(laToan), TV = DE.filter((b) => !laToan(b));
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.type === "fill" ? q.ans : [], (q.rubric || []).map((r) => r.c)); // mọi trường chữ
const deBai = (q) => [q.q].concat(q.o || [], q.l || [], q.r || []), NGOAC = /“([^“”]*)”/g, trich = (s) => [...String(s).matchAll(NGOAC)].map((m) => m[1]), boTrich = (s) => String(s).replace(NGOAC, "“”");
const dung = (dk, o, s) => assert.ok(dk, o + ": " + s);

const soatKhung = (b) => {
  const K = KHUNG[b.id], o = b.id, d = Quiz.deptOf(b), qs = b.questions, M = POOL[K.mon].pool.matrix;
  dung(soatTenSo(b) === "" && d.subject === K.mon && d.grade === 5 && d.term === "Cuối kì I" && d.place === K.noi && d.year === 2026, o, "tên, mã của đề theo đề của Sở");
  dung(b.grade === 5 && b.subject === K.mon && b.minutes === K.phut && b.pts === 10 && !b.pool && b.file === POOL[K.mon].file, o, `khối 5, ${K.phut} phút, pts 10, không pool`);
  assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), ["ck1-l5"], o + ": chỉ gắn vào ck1-l5"); dung(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), o, "không ở from của đề ngẫu nhiên");
  assert.equal(qs.length, K.cau.length, o + ": số câu"); assert.equal(b.n, qs.length, o + ": n");
  qs.forEach((q, i) => {
    const [, part, type, topic, lv, pt, p] = K.cau[i], t = o + "#" + (i + 1);
    Object.entries({ part: ["tên phần", part], type: ["dạng câu", type], topic: ["chủ đề", topic], lv: ["mức", lv], pt: ["điểm của câu", pt], p: ["đoạn chung", p] }).forEach(([f, [n, v]]) => assert.equal(q[f], v, `${t}: ${n} như khung`));
    dung(M[q.topic], t, "chủ đề có trong ma trận " + POOL[K.mon].id);
    if (type === "essay") dung(q.rubric.length >= 2 && q.rubric.every((r) => [0.25, 0.5].includes(r.p) && /^\p{Lu}/u.test(r.c) && !/[.;]$/.test(r.c)) && gan(sum(q.rubric.map((r) => r.p)), pt) && new Set(q.rubric.map((r) => r.c)).size === q.rubric.length, t, "thang chấm từ hai ý, mỗi ý 0,25 hoặc 0,5, tổng bằng điểm của câu");
    dung(type !== "tf" || /^Đúng hay sai\? /.test(q.q), t, "câu đúng/sai có lời hỏi, vì trang cả đề không hiện hai nút");
    chu(q).forEach((s) => { dung(!/[«»]/.test(s), t, "lớp 5 dùng ngoặc kép “”"); dung(!/(^|[^\p{L}])em(?![\p{L}])/iu.test(boTrich(s)), t, "gọi người làm bài là “bạn”: " + s); });
  });
  dung(b.auto === sum(qs.map((q) => (q.type === "essay" ? 0 : q.pt))) && b.auto < 10, o, "auto là điểm phần app chấm");
  // gộp các câu trong app thành câu của đề thật
  const T = Object.values(K.that), quy = laToan(b) ? 1 : 5 / sum(T), gop = {}; qs.forEach((q, i) => { gop[K.cau[i][0]] = (gop[K.cau[i][0]] || 0) + q.pt; });
  assert.deepEqual(Object.keys(gop), Object.keys(K.that).concat(K.khoi ? [VI] : []), o + ": đủ các câu của đề thật, đúng thứ tự"); assert.equal(sum(T), laToan(b) ? 10 : K.noi === "Hà Nội" ? 7 : 8, o + ": tổng điểm của đề thật");
  Object.entries(K.that).forEach(([c, v]) => dung(Math.abs(gop[c] - v * quy) <= (laToan(b) ? 1e-9 : 0.3), o, `câu ${c} của đề thật ${v} điểm, trong app ${gop[c]}`));
  if (K.hinhHoc) assert.equal(sum(qs.filter((q) => [DT, TG, HT, TR].includes(q.topic)).map((q) => q.pt)), K.hinhHoc, o + ": điểm phần hình học và đo lường");
  if (K.khoi) {
    const v = qs[qs.length - 1], don = v.rubric.reduce((a, r) => a.concat((a[a.length - 1] || 0) + r.p), []); assert.equal(sum(K.khoi), 5, o + ": các khối của câu Viết");
    K.khoi.reduce((s, x) => { dung(don.some((z) => gan(z, s + x)), o, `thang câu Viết không có mốc ${s + x} điểm`); return s + x; }, 0);
    dung(/\nĐề 1: .+\nĐề 2: /.test(v.q) && v.x.startsWith("Dàn ý gợi ý:\n– Đề 1 ") && /\n– Đề 2 /.test(v.x) && [["Mở đầu", "Triển khai", "Kết thúc"], K.noi === "Hà Nội" ? ["Mở đầu", "Triển khai", "Kết thúc"] : ["Mở bài", "Thân bài", "Kết bài"]].every((ds, k) => { const x = v.x.split(/\n– Đề 2 /)[k]; return ds.every((s) => x.includes("\n+ " + s + ": ")); }), o, "câu Viết ghi cả hai đề, gợi ý có dàn ý của cả hai");
    assert.equal(sum(qs.filter((q) => q.topic !== VI).map((q) => q.pt)), 5, o + ": phần đọc 5 điểm");
  }
  assert.deepEqual(Object.keys(b.passages || {}), [...new Set(qs.map((q) => q.p).filter(Boolean))], o + ": passages chỉ gồm đoạn của đề");
  assert.deepEqual(soatLoiDan(b.note), [], o + ": lời dặn");
  if (laToan(b)) { const phan = [...new Set(qs.map((q) => q.part))].filter((p) => !qs.some((q) => q.part === p && q.type === "essay")).map((p) => p.split(".")[0]); dung(b.note.includes(`; app chấm ${phan.join(", ")}, còn `), o, "lời dặn kể đúng các phần app chấm: " + phan.join(", ")); }
  ["Đề soạn mới, có số câu, dạng câu", `như đề kiểm tra chung cuối học kì I năm 2026 của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", ...K.dan].forEach((s) => dung(b.note.includes(s), o, `lời dặn thiếu “${s}”`));
  const G = Quiz.grade(qs, qs.map((q) => (q.type === "mc" ? 0 : q.type === "tf" ? q.a : q.type === "num" ? String(q.ans).replace(".", ",") : q.type === "fill" ? q.ans[0] : q.type === "match" ? q.l.map((_, k) => k) : null)));
  dung(G.max === 10 && gan(G.got, b.auto) && G.auto === b.auto, o, "Quiz.grade: làm đúng hết phần app chấm được đủ điểm phần đó");
};
DE.forEach(soatKhung);

/* ---------- không lặp bối cảnh, đề tài của đề thật ---------- */
const DE_TAI = {
  "toan5-ck1-hn2026": [/vườn hoa|khu nhà|sân vườn|trồng cỏ|bể nước|vòi nước|Rô-bốt|chiều cao của bốn/i, /diện tích của Thủ đô|bác Hoà|Nam chạy/i], "toan5-ck1-hcm2026": [/bật xa|thể thao|túi gạo|đóng gạo|Sách trao tay|quyển sách|thùng|bồn hoa/i, /Lan viết|Mai cho rằng/i],
  "tv5-ck1-hn2026": [/nghề mộc|thợ mộc|dùi đục|chạm khắc|pho tượng|ngôi chùa|bảo vật|Chàng Sơn|Tây Phương/i], "tv5-ck1-hcm2026": [/khu rừng|rừng xanh|rừng thông|tiếng suối|chim chóc|ngựa|con nai|khúc (ca|hát|nhạc)/i]
};
const deTai = (b) => Object.values(b.passages || {}).flatMap((p) => [p.title, p.text]).concat(b.questions.flatMap(deBai)).forEach((s) => DE_TAI[b.id].forEach((re) => dung(!re.test(s), b.id, `lặp bối cảnh của đề thật (${re}): ${(re.exec(s) || [])[0]}`)));
DE.forEach(deTai);

/* ---------- Toán: tính lại đáp án ----------
   Mỗi hàm nhận câu, đọc số liệu bằng biểu thức chính quy trên đề bài hay từ hình. la(q, v): đáp án của câu trả lời bằng số; mot(q, f): đúng một lựa chọn thoả f, là o[0]. */
const daKiem = new Set(), hinhDaDoc = new Set();
const lay = (q, re) => { const m = re.exec(q.q); assert.ok(m, `${ten.get(q)}: đề bài không khớp ${re}`); return m.slice(1); };
const la = (q, v) => { assert.equal(vn(F(Math.round(q.ans * 100), 100)), vn(v), ten.get(q) + ": đáp án"); };
const mot = (q, f) => assert.deepEqual(q.o.filter(f), [q.o[0]], ten.get(q) + ": đúng một lựa chọn thoả, đứng đầu mảng");
const soO = (o) => fr(o.replace(/ [^\d\s/]+$/u, "")); // “2,08 m” → 2,08
const mc = (q, v) => { mot(q, (o) => eq(soO(o), v)); assert.equal(new Set(q.o.map((o) => vnF(soO(o)))).size, q.o.length, ten.get(q) + ": hai lựa chọn bằng nhau"); };
const vnF = (a) => a.n + "/" + a.d;
const hinh = (q, s) => { const svg = s || q.svg; assert.ok(svg, ten.get(q) + ": cần hình"); D5.soatChuHinh(svg, ten.get(q)); hinhDaDoc.add(svg); return svg; };
const dapSo = (q, s) => dung(q.x.includes("\nĐáp số: " + s), ten.get(q), "đáp số " + s);
const co = (q, i, ds) => ds.forEach((s) => dung(q.rubric[i].c.includes(s), ten.get(q), `ý chấm ${i + 1} thiếu “${s}”`));
const thuTu = (a) => { const r = []; const f = (x, con) => { if (!con.length) r.push(x); con.forEach((c, i) => f(x.concat(c), con.filter((_, k) => k !== i))); }; f([], a); return r; };
const coChuoi = (q) => { let n = 0; [q.x].concat((q.rubric || []).map((r) => r.c), q.type === "tf" ? [] : [q.q]).forEach((s) => dangThuc(s).forEach((c) => { n++; dung(dungChuoi(c), ten.get(q), "sai “" + c.join(" ") + "”"); })); return n; };
const RIENG = {
  "toan5-ck1-hn2026": (b) => {
    const Q = b.questions;
    { const v = lay(Q[0], /^Số gồm (\d) chục, (\d) đơn vị, (\d) phần mười, (\d) phần trăm và (\d) phần nghìn là/).map(Number); mc(Q[0], [10, 1, 0.1, 0.01, 0.001].reduce((s, h, i) => add(s, mul(F(v[i]), F(Math.round(h * 1000), 1000))), F(0))); }
    { const [s] = lay(Q[1], /dài (\d+ \d+\/\d+) m\./); mc(Q[1], fr(s)); dung(/^\d+ \d\/100$/.test(s) && Q[1].o.includes(vn(add(F(+s[0]), F(+s.split(" ")[1].split("/")[0], 10))) + " m"), ten.get(Q[1]), "có lựa chọn viết nhầm sang hàng phần mười"); }
    mc(Q[2], lamTron(fr(lay(Q[2], /dài ([\d,]+) m\. .*số tự nhiên gần nhất/)[0]), 0));
    { const the = D5.chu(hinh(Q[3])).sort((x, y) => x.at[0] - y.at[0]).map((t) => t.t), so = the.filter((t) => t !== ","); dung(the.length === 4 && so.length === 3 && D5.chuNhat(Q[3].svg).length === 4 && /hai chữ số ở phần thập phân/.test(Q[3].q), ten.get(Q[3]), "ba thẻ số, một thẻ dấu phẩy");
      const [m] = lay(Q[3], /bao nhiêu số bé hơn (\d)\?/), ra = thuTu(so).map((p) => p[0] + "," + p[1] + p[2]).filter((s) => cmp(fr(s), F(+m)) < 0).sort(); mot(Q[3], (o) => +o.split(" ")[0] === ra.length); dung(Q[3].x.includes(ra.join("; ") + "."), ten.get(Q[3]), "lời giải kể đủ " + ra.join("; ")); }
    { const s = hinh(Q[4]), P = D5.diem(s, "RSTUV"), [day] = lay(Q[4], /đáy ([A-Z]{2}) là/), dinh = [..."RST"].find((n) => !day.includes(n)), r = D5.ve(P[day[0]], P[day[1]]); assert.equal(D5.daGiac(s).length, 1); dung(["R", "S", "T"].every((n) => D5.daGiac(s)[0].some((p) => D5.trung(p, P[n]))), ten.get(Q[4]), "tam giác RST");
      mot(Q[4], (o) => o.includes(dinh) && D5.vuong(D5.ve(P[o[0]], P[o[1]]), r) && D5.coNet(s, P[o[0]], P[o[1]])); D5.kiHieuVuong(s, P.U, P.S, P.T, P.R); D5.kiHieuVuong(s, P.V, P.T, P.S); dung(D5.vuong(D5.ve(P.T, P.V), D5.ve(P.R, P.S)) && P.V[0] > P.S[0], ten.get(Q[4]), "TV là đường cao ứng với đáy RS, ở ngoài tam giác"); }
    mc(Q[5], sub(F(1), fr(lay(Q[5], /gấp được (\d+\/\d+) số hạc/)[0])));
    [6, 7].forEach((i) => { const [a, u, c, w] = lay(Q[i], /\? ([\d,]+) (\S+) = ([\d,]+) (\S+)$/); assert.equal(eq(quyDoi(fr(a), u, w), fr(c)), Q[i].a, ten.get(Q[i]) + ": đáp án"); dung(dangThuc(Q[i].x).some((x) => x.join(" ").startsWith(`${a} ${u} =`)), ten.get(Q[i]), "lời giải đổi đúng số đo"); });
    { const s = hinh(Q[8]), m = /<path d="M ([\d.]+) ([\d.]+) A ([\d.]+) \3 0 0 1 ([\d.]+) \2 Z"/.exec(s), t = D5.chu(s), [n] = lay(Q[8], /có (\d+) chiếc quạt dạng nửa hình tròn, .*quanh mép từng chiếc quạt/); dung(m && gan(+m[4] - +m[1], 2 * m[3]) && t.length === 1 && / dm$/.test(t[0].t), ten.get(Q[8]), "nửa hình tròn, một số đo ở đường kính");
      const d = fr(t[0].t.replace(" dm", "")), cong = div(mul(PI, d), F(2)); la(Q[8], mul(add(cong, d), F(+n))); dung(Q[8].unit === "dm" && Q[8].x.includes(`Ra ${vn(mul(cong, F(+n)))} là do quên cộng đường kính.`), ten.get(Q[8]), "lời giải chỉ đúng lỗi quên đường kính"); }
    [9, 10, 11, 12, 16].forEach((i) => { const [bt] = lay(Q[i], /(?:Đặt tính rồi tính: |thuận tiện:\n)(.+)$/); la(Q[i], ev(bt)); }); assert.deepEqual([9, 10, 11, 12].map((i) => /[+−×:]/.exec(Q[i].q.split("tính: ")[1])[0]), ["+", "−", "×", ":"], "Bài 1: đủ bốn phép tính"); assert.deepEqual([9, 10, 11, 12].map((i) => Q[i].q.slice(0, 3)), ["a) ", "b) ", "c) ", "d) "]);
    dung(/ : 0,1 /.test(Q[16].q), ten.get(Q[16]), "biểu thức có phép chia cho 0,1");
    { const s = hinh(Q[13], b.passages["hn26-mai-ngoi"].svg), g = D5.daGiac(s)[0], [A, B, C, D] = g, [m, n] = D5.doan(s).filter((l) => l.a[0] === l.b[0] && D5.dai(l.a, l.b) > 40).map((l) => [l.a, l.b]).sort((x, y) => x[0][0] - y[0][0]);
      dung(g.length === 4 && D5.song(D5.ve(A, B), D5.ve(D, C)) && D5.trung(m[0], A) && D5.trung(n[0], B) && gan(m[1][0] - D[0], C[0] - n[1][0]) && gan(m[1][1], D[1]), ten.get(Q[13]), "hình thang gồm hình chữ nhật và hai tam giác bằng nhau"); D5.kiHieuVuong(s, m[1], m[0], n[1]); D5.kiHieuVuong(s, n[1], n[0], m[1]);
      const { so, u } = D5.soDo(s, { be: [A, B], lon: [[D[0], D[1] + 14], [C[0], C[1] + 14]], cao: m }), dt = div(mul(add(so.be, so.lon), so.cao), F(2)), dai = sub(so.lon, so.be), tg = div(mul(dai, so.cao), F(2)), [v] = lay(Q[14], /Cứ 1 m² mái dùng hết (\d+) viên ngói/), ngoi = mul(tg, F(+v)); assert.equal(u, "m");
      co(Q[13], 0, [`(${vn(so.be)} + ${vn(so.lon)}) × ${vn(so.cao)} : 2`, `${vn(so.be)} × ${vn(so.cao)} + ${vn(dai)} × ${vn(so.cao)} : 2`]); co(Q[13], 1, [vn(dt) + " m²"]); dapSo(Q[13], vn(dt) + " m².");
      co(Q[14], 0, [`= ${vn(dai)} (m)`, `= ${vn(sub(dt, tg))} (m²)`]); co(Q[14], 1, [`= ${vn(tg)} (m²)`, `${vn(dt)} − ${vn(sub(dt, tg))} = ${vn(tg)} (m²)`]); co(Q[14], 2, [`= ${vn(ngoi)} (viên)`]); dapSo(Q[14], vn(ngoi) + " viên ngói."); }
    { const B4 = D5.bang(hinh(Q[15])).map(([t, s]) => [t, fr(s), s]).sort((x, y) => cmp(x[1], y[1])), tt = B4.map((x) => x[0]).join(", "); dung(new Set(B4.map((x) => toNum(x[1]))).size === 4 && B4.some((x) => /^\d,\d$/.test(x[2])), ten.get(Q[15]), "bốn số khác nhau, có số chỉ một chữ số ở phần thập phân"); lay(Q[15], /từ người ở gần trường nhất đến người ở xa trường nhất/); co(Q[15], 0, [": " + tt]); const met = B4.map((x) => vn(mul(x[1], F(1000)))); dung(Q[15].x.startsWith(`Thứ tự từ gần đến xa: ${tt}.`) && Q[15].x.includes(`Vậy ${B4.map((x) => x[2]).join(" < ")}.`) && Q[15].x.endsWith(met.join(" < ") + "."), ten.get(Q[15]), "thứ tự ở lời giải"); co(Q[15], 1, [B4[0][0], B4[0][2], met[0] + " m"]); co(Q[15], 2, [met.slice(1).join(" < ")]); }
  },
  "toan5-ck1-hcm2026": (b) => {
    const Q = b.questions;
    mc(Q[0], fr(lay(Q[0], /phân số thập phân (\d+\/\d+)\?/)[0]));
    { const C = D5.bang(hinh(Q[1])).map(([t, s]) => [t, fr(s)]).sort((x, y) => cmp(y[1], x[1])); lay(Q[1], /nặng nhất\?$/); dung(cmp(C[0][1], C[1][1]) > 0, ten.get(Q[1]), "một số lớn nhất"); mot(Q[1], (o) => o === C[0][0]); assert.deepEqual(Q[1].o.slice().sort(), C.map((x) => x[0]).sort(), "lựa chọn là tên trong bảng"); }
    mc(Q[2], lamTron(fr(lay(Q[2], /^Số ([\d,]+) làm tròn đến hàng phần trăm/)[0]), 2)); mc(Q[3], quyDoi(fr(lay(Q[3], /rộng ([\d,]+) ha\. .*mét vuông/)[0]), "ha", "m²"));
    { const s = hinh(Q[4]), P = D5.diem(s, "MNPQH"), [d1, d2] = lay(Q[4], /hai đáy là ([A-Z]{2}) và ([A-Z]{2})\.$/), sg = (c) => D5.ve(P[c[0]], P[c[1]]); dung(D5.song(sg("MN"), sg("QP")) && !D5.song(sg("MQ"), sg("NP")), ten.get(Q[4]), "hình thang MNPQ"); assert.equal(D5.song(sg(d1), sg(d2)), Q[4].a, ten.get(Q[4]) + ": đáp án"); D5.kiHieuVuong(s, P.H, P.M, P.P); }
    { const [s, c, h] = lay(Q[5], /Trong số ([\d,]+), chữ số (\d) đứng ở hàng phần (mười|trăm|nghìn)\.$/), i = s.split(",")[1].indexOf(c); dung(i >= 0 && s.split(c).length === 2, ten.get(Q[5]), "chữ số có đúng một lần"); assert.equal(["mười", "trăm", "nghìn"][i] === h, Q[5].a, ten.get(Q[5]) + ": đáp án"); }
    la(Q[6], ev(lay(Q[6], /^Đặt tính rồi tính: (.+)$/)[0]));
    { const s = hinh(Q[7]), g = D5.daGiac(s)[0], [T, A, B] = g, cao = D5.doan(s)[0], { so, u } = D5.soDo(s, { day: [A, B], cao: [cao.a, cao.b] }); dung(g.length === 3 && D5.trung(cao.a, T) && D5.vuong(D5.ve(cao.a, cao.b), D5.ve(A, B)) && gan(cao.b[1], A[1]), ten.get(Q[7]), "đường cao của tam giác"); D5.kiHieuVuong(s, cao.b, T, B, A); la(Q[7], div(mul(so.day, so.cao), F(2))); assert.equal(Q[7].unit, u + "²"); }
    { const [m, a, c] = lay(Q[8], /hết ([\d,]+) m vải\. Tầng Một cần (\d+) bộ, tầng Hai cần (\d+) bộ\./), t = mul(fr(m), F(+a + +c)); lay(Q[8], new RegExp(`\\n(${m} × … \\+ ${m} × …)\\n`)); co(Q[8], 0, [`${m} × ${a} + ${m} × ${c}`]); co(Q[8], 1, [`${m} × (${a} + ${c})`]); co(Q[8], 2, ["kết quả: " + vn(t)]); lay(Q[8], /Cả hai tầng cần bao nhiêu mét vải\?$/); co(Q[8], 3, [vn(t) + " m vải"]); dapSo(Q[8], vn(t) + " m vải.");
      dung(Q[8].x.includes(`(${vn(mul(fr(m), F(+a)))} và ${vn(mul(fr(m), F(+c)))})`), ten.get(Q[8]), "hai tích riêng"); }
    { const [be, hon, h] = lay(Q[9], /đáy bé dài (\d+) dm, đáy lớn dài hơn đáy bé (\d+) dm, chiều cao (\d+) dm/).map(Number), dt = div(F((2 * be + hon) * h), F(2)); co(Q[9], 0, [`= ${be + hon} (dm)`]); co(Q[9], 1, [`= ${vn(dt)} (dm²)`]); dapSo(Q[9], vn(dt) + " dm²."); }
    { const [t, m, c] = lay(Q[10], /mua ([\d,]+) kg đất .* nhiều nhất ([\d,]+) kg\. Hiện các bạn mới có (\d+) chậu\./), con = sub(fr(t), mul(fr(m), F(+c))), k = Math.ceil(toNum(div(con, fr(m))) - 1e-9), het = Math.ceil(toNum(div(fr(t), fr(m))) - 1e-9); assert.equal(het - +c, k); lay(Q[10], /thêm ít nhất mấy chậu/);
      co(Q[10], 0, [`thêm ít nhất ${k} chậu`]); co(Q[10], 1, [`còn ${vn(con)} kg`, `${k - 1} chậu nữa chỉ đựng ${vn(mul(fr(m), F(k - 1)))} kg`, `được ${het - 1} và còn dư nên cần ${het} chậu`]); dung(Q[10].x.includes(`Vậy cần thêm ít nhất ${k} chậu.`) && k * toNum(fr(m)) > toNum(con) && toNum(con) > 0, ten.get(Q[10]), "kết luận"); }
    { const s = hinh(Q[11]), H = D5.hinhTron(s).sort((x, y) => x.c[0] - y.c[0]), kinh = H.map((h) => { const t = D5.chu(s).filter((x) => / cm$/.test(x.t) && Math.abs(x.at[0] - h.c[0]) < 2); assert.equal(t.length, 1, "mỗi hình tròn một số đo"); dung(D5.doan(s).some((l) => D5.dai(l.a, l.b) > 2 * h.r - 1 && D5.trung([(l.a[0] + l.b[0]) / 2, l.a[1]], h.c)), ten.get(Q[11]), "có vẽ đường kính"); return +t[0].t.replace(" cm", ""); }), k = H.map((h, i) => h.r / kinh[i]);
      dung(H.length === 3 && k.every((x) => gan(x, k[0], 0.01)) && kinh[0] === kinh[1], ten.get(Q[11]), "hai bánh nhỏ, một bánh to, đúng tỉ lệ"); const S = (d) => mul(PI, mul(F(d, 2), F(d, 2))), c1 = mul(S(kinh[0]), F(2)), c2 = S(kinh[2]); lay(Q[11], new RegExp(`hai chiếc bánh tròn đường kính ${kinh[0]} cm, .* một chiếc bánh tròn đường kính ${kinh[2]} cm .*${kinh[0]} \\+ ${kinh[1]} = ${2 * kinh[0]}, lớn hơn (${kinh[2]})\\.” .*lượng bánh nhiều hơn\\?`));
      dung(cmp(c1, c2) < 0, ten.get(Q[11]), "cách 2 nhiều hơn"); co(Q[11], 0, ["không đồng ý", "cách 2"]); co(Q[11], 1, [`${vn(c1)} cm² < ${vn(c2)} cm²`, `${vn(div(c1, PI))} < ${vn(div(c2, PI))}`]); }
  }
};

/* ---------- Tiếng Việt ----------
   CU: chỗ dựa trong bài của từng câu đọc hiểu; KHAC_BAI: chữ của lựa chọn sai không có trong bài (lựa chọn sai có trong bài thì phải là chi tiết của việc khác). */
const CU = {
  "tv5-ck1-hn2026": ["sống bằng nghề đan thuyền thúng", "nan co lại, thúng sẽ hở", "quét lên nhiều lượt dầu rái", "mất chừng mười ngày", "bà con đi lại giữa thuyền với bờ đều nhờ chiếc thúng nhỏ này", "Khánh vừa sợ vừa thích", "đâu dám làm ẩu một nút buộc nào"],
  "tv5-ck1-hcm2026": ["Xe buýt vừa lăn bánh", "Cây cầu đeo chuỗi ngọc", "Chổi đưa đều xạc xào", "Thấy thành phố dịu hiền", "Bao nhiêu người vẫn thức", "Cây cầu đeo chuỗi ngọc", "Cả thành phố nở hoa"]
};
const KHAC_BAI = { "tv5-ck1-hn2026": [["Vá lưới", "chiếu cói", "nước mắm"], ["mối mọt", "nhẹ đi"], ["Sơn", "vôi", "Mật"]], "tv5-ck1-hcm2026": [["cửa sổ nhà mình"], [], [], ["Ồn ào", "Xa lạ", "Vắng vẻ"]] };
const DONG_NGHIA = [["tỉ mỉ", "kĩ lưỡng"], ["sửng sốt", "kinh ngạc"], ["bồng bềnh", "dập dềnh"], ["ẩu", "cẩu thả"], ["cẩn thận", "thận trọng"]];
const DAI_TU = ["thế", "vậy", "đó", "ấy", "này", "kia", "nó", "họ", "chúng", "tôi", "tớ", "mình", "ta", "ai", "gì", "nào", "sao", "đâu", "mấy", "bao nhiêu"];
const MAU = /(?:Một cách (?:viết|trả lời)|Ví dụ|Hoặc): “[^“”]*(?:“[^“”]*”[^“”]*)*”/g; // bài mẫu của học sinh, xưng “em”
const vanGoc = (t) => van(t).replace(/^o(?=a)/, "").replace(/^y(?=ê)/, "i"); // “nhà – hoa”, “hiền – yên” hiệp vần
const bai = (b) => boChuThich(Object.values(b.passages)[0].text), dong = (b) => khoTho(Object.values(b.passages)[0]).flat();
const coCau = (b, s, o) => dung(gon(bai(b)).includes(gon(s)), o, `“${s}” không đúng chữ của bài`); // không kể dấu câu, chữ hoa đầu câu trích
// mọi chữ trong ngoặc kép của câu, trừ bài mẫu và ví dụ gạch đầu dòng, có trong bài (cả câu bỏ phần chú thích giữa hai dấu gạch ngang) hay trong chính câu đó
const soatTrich = (b) => sum(b.questions.map((q) => {
  const T = gon(Object.values(b.passages)[0].title + " | " + bai(b)) + gon(bai(b).replace(/ – [^–\n]+ – /g, " ")) + gon(deBai(q).join(" | ")), ds = chu(q).flatMap((s, i) => trich(i === 0 ? s : s.replace(MAU, "").replace(/\n– [^\n]*/g, ""))).filter((s) => s !== "Một phần");
  ds.forEach((s) => dung(T.includes(gon(s)), ten.get(q), `“${s}” không có trong bài`)); return ds.length;
}));
const docTV = (b) => {
  const Q = b.questions; Q.filter((q) => q.p).forEach((q, i) => coCau(b, CU[b.id][i], ten.get(q) + ", chỗ dựa")); assert.equal(Q.filter((q) => q.p).length, CU[b.id].length, b.id + ": mỗi câu đọc hiểu một chỗ dựa ở CU");
  KHAC_BAI[b.id].forEach((ds, i) => ds.forEach((s) => { dung(Q[i].o.slice(1).some((o) => o.includes(s)) && !gon(bai(b)).includes(gon(s)), ten.get(Q[i]), `lựa chọn sai “${s}” không được có trong bài`); }));
};
const nhomDN = (w) => DONG_NGHIA.findIndex((g) => g.includes(w));
RIENG["tv5-ck1-hn2026"] = (b) => {
  const Q = b.questions, t = bai(b), n = soChu(t); docTV(b); dung(n >= 250 && n <= 350, b.id, `bài đọc ${n} chữ, cần 250–350 như văn bản của Sở`);
  assert.deepEqual([3, 4, 5].map((i) => Q[i].a), [false, true, true], "ba ý đúng/sai"); assert.equal(Q[1].o[0], "Để thúng đan xong không bị hở"); dung(/^Theo lời bác Tư/.test(Q[1].q) && t.split("\n").some((l) => l.startsWith("– Nan phải phơi đủ nắng")), ten.get(Q[1]), "lời bác Tư");
  { const [c] = trich(Q[7].q); coCau(b, c, ten.get(Q[7])); dung(c.split(" – ").length === 3 && /^Bác Tư – người [^–]+ – /.test(c) && Q[7].x.includes(c.split(" – ")[1]) && Q[7].x.includes(c.replace(/ – [^–]+ – /, " ")), ten.get(Q[7]), "hai dấu gạch ngang kẹp phần chú thích, bỏ phần đó câu vẫn đủ"); mot(Q[7], (o) => /nêu rõ thêm người đó là ai/.test(o)); }
  Q[8].l.forEach((l, i) => { dung(gon(t).includes(gon(l)), ten.get(Q[8]), `“${l}” có trong bài`); assert.deepEqual(Q[8].r.filter((r) => nhomDN(r) === nhomDN(l)), [Q[8].r[i]], ten.get(Q[8]) + ": cặp của “" + l + "”"); });
  Q[9].o.forEach((o) => dung(bai(b).split(/\n|(?<=[.!?])\s+/).includes(o), ten.get(Q[9]), `“${o}” là một câu trọn vẹn của bài`)); mot(Q[9], (o) => tieng(o).some((w) => DAI_TU.includes(w.toLowerCase()))); dung(trich(Q[9].x).some((s) => DAI_TU.includes(s) && gon(Q[9].o[0]).includes(gon(s))), ten.get(Q[9]), "lời giải chỉ đúng đại từ");
  [10, 11].forEach((i) => { const [c, w] = trich(Q[i].q); coCau(b, c, ten.get(Q[i])); dung(w === "chân" && gon(c).split(" chân ").length === 2, ten.get(Q[i]), "một chữ “chân” trong câu"); assert.equal(!/(hai|bàn) chân/.test(c), Q[i].a, ten.get(Q[i]) + ": nghĩa của “chân”"); });
  dung(Q[12].x.split("\n– ").slice(1).every((s) => /(^| )chân /i.test(s) && !/bàn chân|đôi chân/.test(s)) && !Q[12].x.includes("rặng dừa"), ten.get(Q[12]), "ví dụ dùng “chân” với nghĩa chuyển, khác câu của đề"); dung(/khoảng 10 đến 12 câu/.test(Q[13].q) && Q[13].rubric[0].c.includes("khoảng 10 đến 12 câu"), ten.get(Q[13]), "độ dài đoạn văn");
};
RIENG["tv5-ck1-hcm2026"] = (b) => {
  const Q = b.questions, K = khoTho(b.passages["hcm26-pho"]), D = dong(b); docTV(b); dung(K.length === 5 && K.every((k) => k.length === 4), b.id, "bài thơ năm khổ, mỗi khổ bốn dòng");
  K.forEach((k, g) => { const w = k.map(tieng), o = `${b.id}, khổ ${g + 1}`; w.forEach((x, i) => { assert.equal(x.length, 5, `${o}, dòng ${i + 1}: năm tiếng`); dung(thanh(x[1]) !== thanh(x[3]), `${o}, dòng ${i + 1}`, "tiếng 2, tiếng 4 khác thanh bằng trắc"); assert.equal(thanh(x[4]), i % 2 ? "B" : "T", `${o}, dòng ${i + 1}: thanh của tiếng cuối`); }); assert.equal(vanGoc(w[1][4]), vanGoc(w[3][4]), `${o}: vần của dòng 2 và dòng 4 («${w[1][4]}» – «${w[3][4]}»)`); });
  Q[1].l.forEach((l, i) => { const k = D.join("\n").toLowerCase(), a = k.indexOf(l.toLowerCase()), z = k.replace(/\n/g, " ").indexOf(Q[1].r[i].replace("bạn nhỏ", "con")); dung(a >= 0 && z > a && z - a < 45 && k.split(l.toLowerCase()).length === 2, ten.get(Q[1]), `“${l}” được tả bằng “${Q[1].r[i]}”`); });
  dung(D.some((l) => /^Chổi /.test(l) && l.endsWith(Q[2].ans[0])) && K[3][0].startsWith("Cô lao công"), ten.get(Q[2]), "từ tả tiếng chổi"); dung(K[4].join(" ").includes("vai mẹ Thấy thành phố dịu hiền") && Q[3].o[0] === "Dịu hiền", ten.get(Q[3]), "cảm nhận của bạn nhỏ"); assert.equal(trich(Q[4].q)[0], K[4].slice(2).join(" / ").replace(/\.$/, ""), "hai dòng thơ cuối");
  { const [c, w] = trich(Q[7].q); dung(D.includes(c) && c.endsWith(w), ten.get(Q[7]), "dòng thơ có từ được hỏi"); mot(Q[7], (o) => nhomDN(o) === nhomDN(w) && nhomDN(o) >= 0); }
  [8, 9].forEach((i, k) => { const [c] = trich(Q[i].q); assert.equal(c, K[1].slice(2 * k, 2 * k + 2).join(" / ").replace(/\.$/, ""), ten.get(Q[i]) + ": hai dòng của khổ thứ hai"); dung(Q[i].ans.length === 1 && c.includes(Q[i].ans[0]), ten.get(Q[i]), "đáp án ở trong hai dòng thơ"); });
  dung(D[3] === "Cả thành phố nở hoa." && trich(Q[10].q)[0] + "." === D[3] && /nghĩa chuyển$/.test(Q[10].rubric[0].c) && Q[10].x.split("\n– ").length === 4 && Q[10].x.split("\n– ").slice(1).every((s) => /hoa/.test(s)), ten.get(Q[10]), "từ “hoa”"); ["cô lao công", "chú thợ điện", "bác tài"].forEach((s) => dung(gon(bai(b)).includes(gon(s)) && Q[11].q.includes(s), ten.get(Q[11]), s));
  dung(trich(Q[11].x).length === 2 && trich(Q[11].x).every((s) => /^(Bác tài|Cô lao công) – [^–]+ – /.test(s) && s.split("–").length === 3), ten.get(Q[11]), "ví dụ có hai dấu gạch ngang"); dung(Q[12].q.includes("“Phố lên đèn” (xem lại ở câu 1)") && /Đề 2: Viết bài văn tả một đêm trăng/.test(Q[12].q), ten.get(Q[12]), "hai đề viết");
};
const tinhLai = (b) => { RIENG[b.id](b); if (laToan(b)) { const n = sum(b.questions.map(coChuoi)); b.questions.forEach((q) => { daKiem.add(q); dung(!/\d\.\d|(^|[\s(])[−-]\d|dam²|hm²|\b\d{4,}\b/.test(chu(q).join("\n").replace(/\d+\/\d+/g, "")), ten.get(q), "cách viết số như sách, không số âm"); }); return n; } b.questions.forEach((q) => daKiem.add(q)); return soatTrich(b); };
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG");
const dem = DE.map(tinhLai); assert.ok(ALL.every((q) => daKiem.has(q)) && dem.every((n) => n > 10), "mọi câu đã kiểm tra: " + dem);
const HINH = DE.flatMap((b) => Object.values(b.passages || {}).map((p) => p.svg).concat(b.questions.map((q) => q.svg))).filter(Boolean);
assert.ok(HINH.every((s) => hinhDaDoc.has(s)), "hình chưa được đọc lại");

/* ---------- dò lộ trong một đề (mọi câu cùng hiện) ----------
   Toán: đáp án của câu (lựa chọn đúng, đáp số) ở vị trí kết quả, hay số có đơn vị, số thập phân; Tiếng Việt: ý chính ở KHOA. Không được có ở lời dặn, đề bài chung, đề bài và hình
   của câu khác, lời giải và thang chấm của câu đứng trước. Bài đọc, bài thơ, câu của bài trích lại ở đề bài không tính: tìm ra ý trong bài chính là việc của câu hỏi. */
const KHOA = {
  "tv5-ck1-hn2026": [[/đan thuyền thúng/i], [/co lại|bị hở/i], [/dầu rái/i], [/mười ngày/i], [/nhờ chiếc thúng/i], [/vừa sợ vừa thích, /i], [/kĩ tính|có trách nhiệm|yêu nghề/i], [/lâu năm nhất xóm” cho|nêu rõ thêm/i], [/kĩ lưỡng|kinh ngạc|dập dềnh|cẩu thả/i], [/“thế”|thấy thế/i], [/phần dưới cùng/i], [/chân của bác/i], [/chân (đồi|tủ|trời|núi|bàn)/i]],
  "tv5-ck1-hcm2026": [[/xe buýt/i], [/thắp bao ô|đeo chuỗi|nhìn theo|tận trời sao/i], [/xạc xào/i], [/dịu hiền/i], [/làm việc trong đêm|biết ơn|yên giấc/i], [], [], [/thận trọng/i], [/^chót vót$/i], [/^mênh mang$/i], [/ánh đèn bừng|pháo hoa|hoa lửa/i], [/người cầm lái|sạch đẹp – /i]]
};
const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được|Ra))\\s+", thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const dapAn = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "num" ? [vn(F(Math.round(q.ans * 100), 100)) + (q.unit ? " " + q.unit : "")] : q.type === "essay" ? [...q.x.matchAll(/Đáp số: ([\d ,]+ [^\s.]+)/g)].map((m) => m[1]) : []);
const coDA = (t, a) => { const s = a.replace(/ [^\d\s/]+$/u, ""); return new RegExp(`(?<![\\d,\\p{L}/])${thoat(a)}(?![\\d/\\p{L}]|,\\d| \\d{3})`, "u").test(t) || (/\d/.test(s) && new RegExp(KQ + thoat(s) + "(?![\\d/]|,\\d| \\d{3})", "u").test(t)); };
const doLo = (b) => { const Q = b.questions, T = (q) => D5.chu(q.svg || "").map((t) => t.t), dau = [["lời dặn", b.note]].concat(laToan(b) ? Object.values(b.passages || {}).flatMap((p) => [p.text].concat(D5.chu(p.svg || "").map((t) => t.t)).map((s) => ["đề bài chung", s])) : []);
  const de = (q) => (laToan(b) ? deBai(q) : deBai(q).map((s) => s.replace(NGOAC, (m, c) => (gon(bai(b)).includes(gon(c)) ? "“”" : m)))), kia = (i) => dau.concat(Q.flatMap((p, j) => (j === i ? [] : de(p).concat(j < i ? chu(p).filter((s) => !deBai(p).includes(s)) : [], T(p)).map((s) => ["#" + (j + 1), s]))));
  return Q.flatMap((q, i) => (laToan(b) ? dapAn(q).flatMap((a) => kia(i).filter(([o, s]) => coDA(s, a) && !(b.questions[i].p && o === "đề bài chung")).map(([o]) => `${o} → #${i + 1}: ${a}`)) : (KHOA[b.id][i] || []).flatMap((re) => kia(i).filter(([, s]) => re.test(s)).map(([o, s]) => `${o} → #${i + 1}: ${re.exec(s)[0]}`)))); };
const lo = DE.flatMap((b) => doLo(b).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Đáp án, ý chính có ở câu khác (xem tay):\n" + lo.join("\n") + "\nĐáp án Toán đem dò: " + TOAN.flatMap((b) => b.questions.map((q) => ten.get(q) + " " + dapAn(q).join(" | "))).join("; "));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem, không lộ thật: tên đơn vị có sẵn ở đề bài; “4 số” là kết quả đếm của một câu khác. Công cụ còn in các dòng “chót vót”, “mênh mang”
// (hcm2026#9, #10), “thấy thế khánh…” (hn2026#10): từ, câu được hỏi lấy từ chính bài thơ, bài đọc của đề nên câu đọc hiểu nào cũng có
const DA_XEM = ["toan5-ck1-ngau-nhien#16 → toan5-ck1-hn2026#4: 4 số", "toan5-ck1-hn2026#8 → toan5-gk1-ngau-nhien#45: km²", "toan5-ck1-hn2026#8 → toan5-gk1-ngau-nhien#46: ha", "toan5-ck1-hcm2026#4 → toan5-gk1-ngau-nhien#46: ha"];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.includes(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ----------
   TU_CHUNG: cụm chung của khung đề, tên bài, cách hỏi chuẩn, thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["đến số tự nhiên gần nhất", "đến hàng phần trăm", "chữ số ở phần thập phân", "đặt tính rồi tính", "tính bằng cách thuận tiện", "viết số đo này dưới dạng số thập phân", "phân số thập phân", "ở cột trái", "ở cột phải", "có dấu kết thúc câu"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const CUM_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length), nho = new Map();
const khongDau = (s) => {
  if (!nho.has(s)) { let t = " " + boDau(s) + " "; CUM_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); nho.set(s, t.replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); }
  return nho.get(s);
};
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
// trường chữ của các đề: [mã câu, chữ]; đoạn chung là một trường riêng
const truong = (ds, chiDe) => ds.flatMap((b) => Object.entries(b.passages || {}).filter(() => !chiDe || laToan(b)).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, p.text]).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), s]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id), tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter(Boolean);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), KHAC = BANKS.filter((b) => !DE.includes(b));
{
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 5-toan.js, 5-tv.js
  [TOAN, TV].forEach((ds) => {
    const cung = KHAC.filter((b) => b.file === ds[0].file), cu = new Set(cung.flatMap((b) => b.questions.map((q) => goc(q.q)))); ds.flatMap((b) => b.questions).forEach((q) => assert.ok(!cu.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
    assert.deepEqual(tim(truong(ds, true), cung.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của " + ds[0].file);
    // giữa hai đề cùng môn
    assert.deepEqual(tim(truong([ds[0]]), truong([ds[1]]).map(([o, s]) => ({ id: o, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${ds[0].id} và ${ds[1].id}`);
  });
  // câu, đoạn đọc của mọi kho khác, cả kho cuối kì I
  const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(nguon.length > 20000 && ["toan5-ck1-ngau-nhien#1", "tv5-ck1-de1#1"].every((id) => nguon.some((x) => x.id === id)), "so với mọi kho, cả kho cuối kì I");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(DE), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong(DE), nguon, 8), [], "chuỗi 8 từ trùng câu của kho khác");
}
{
  // từng câu văn, dòng thơ của bài đọc, bài thơ, cả câu ngắn dưới 8 từ
  const cau = (t) => t.split(/\n|(?<=[.!?…”])\s+/).map(goc).filter((s) => s.length >= 12), cu = new Set(KHAC.flatMap((b) => Object.values(b.passages || {}).flatMap((p) => cau(p.text || ""))));
  TV.forEach((b) => cau(bai(b)).forEach((s) => assert.ok(!cu.has(s), `${b.id}: dùng lại câu văn, dòng thơ của kho khác: ${s}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = [4, 5, 6, 7].flatMap((l) => { const d = path.join(BOOK, "lop-" + l); return fs.existsSync(d) ? fs.readdirSync(d).filter((c) => /^(toan|tieng-viet|ngu-van)-/.test(c)).map((c) => path.join(d, c, "chu.txt")) : []; }).filter((f) => fs.existsSync(f));
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), cuon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  assert.ok(["toan-5-tap-1", "tieng-viet-5-tap-1"].every((c) => cuon.some((x) => x.id === c)), "OnUp-Book có Toán 5, Tiếng Việt 5 tập một");
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong(DE).concat(dan), cuon, 6).join("\n"));
  assert.deepEqual(tim(truong(DE).concat(dan), cuon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  // tên bài đọc, bài thơ không có trong sách Tiếng Việt (văn bản ngoài sách giáo khoa)
  TV.forEach((b) => { const s = " " + khongDau(trich(Object.values(b.passages)[0].title)[0]).join(" ") + " "; cuon.filter((x) => /tieng-viet/.test(x.id)).forEach((x) => assert.ok(!(" " + x.w.join(" ") + " ").includes(s), `${b.id}: tên bài có trong ${x.id}`)); });
  // số liệu riêng của từng câu Toán so với từng trang của Toán 5 tập một (như tests/toan5-ck1.js)
  const trang = fs.readFileSync(SACH.find((f) => /toan-5-tap-1/.test(f)), "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  const soRieng = (q) => [...new Set((chu(q).concat(D5.chu(q.svg || "").map((t) => t.t)).join(" ").replace(/\d+ \d+\/\d+|\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) ? x !== "3,14" : +x > 10 && ![100, 1000, 10000].includes(+x))))].sort((x, y) => parseFloat(x.replace(",", ".")) - parseFloat(y.replace(",", ".")));
  const chung = TOAN.flatMap((b) => b.questions).flatMap((q) => { const s = soRieng(q); return trang.slice(4).map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 3).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")} (câu có ${s.length} số)`); });
  // đã xem: trang 12 là phép tính phân số, trang 96 là diện tích hình tam giác; chỉ trùng vài số tròn với câu so diện tích hai cách chọn bánh
  const SO_XEM = ["toán hcm26#12 ~ trang 12: 20; 30; 40", "toán hcm26#12 ~ trang 96: 15; 20; 40"];
  assert.deepEqual(chung.map((s) => s.replace(/ \(câu có \d+ số\)$/, "")), SO_XEM, "trang sách có từ ba số liệu chung với một câu, khác danh sách đã xem");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Toán, Tiếng Việt, Ngữ văn lớp 4–7 (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
let soThu = 0;
{
  const [tHN, tHCM, vHN, vHCM] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: b.passages && JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => JSON.parse(JSON.stringify(q))) }); f(c, c.questions); datTen(c, "thử"); return c; };
  const thay = (o, k, a, c) => { assert.ok(String(o[k]).includes(a), "tự thử: không có “" + a + "”"); o[k] = o[k].replace(a, c); };
  const truot = [], hong = (ham, b, re, f) => { const c = chep(b, f); let bao = "không báo lỗi"; try { ham(c); } catch (e) { bao = e.message; } soThu++; if (!re.test(bao)) truot.push(`${b.id}, lỗi ${soThu}: cần ${re}, được: ${bao.slice(0, 160)}`); };
  // khung, điểm, lời dặn, xưng hô, đề tài
  hong(soatKhung, tHN, /điểm của câu/, (c, q) => { q[8].pt = 0.25; }); hong(soatKhung, tHCM, /tên phần/, (c, q) => { [q[6], q[8]] = [q[8], q[6]]; }); hong(soatKhung, tHCM, /dạng câu/, (c, q) => { [q[4], q[5]] = [q[5], q[4]]; q[4].type = "mc"; }); hong(soatKhung, tHN, /40 phút/, (c) => { c.minutes = 35; }); hong(soatKhung, vHN, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); }); hong(soatKhung, tHCM, /thang chấm/, (c, q) => { q[11].rubric[0].p = 0.25; });
  hong(soatKhung, vHCM, /không có mốc/, (c, q) => { const r = q[12].rubric; [r[1].p, r[8].p] = [0.25, 0.5]; }); hong(soatKhung, vHN, /dàn ý của cả hai/, (c, q) => { thay(q[13], "x", "\n– Đề 2 ", "\n"); }); hong(soatKhung, vHCM, /“bạn”/, (c, q) => { thay(q[5], "q", "bạn chọn vẽ", "em chọn vẽ"); }); hong(soatKhung, tHN, /có lời hỏi/, (c, q) => { thay(q[6], "q", "Đúng hay sai? ", ""); });
  hong(deTai, tHCM, /lặp bối cảnh/, (c, q) => { thay(q[11], "q", "tiệm bánh", "người trồng bồn hoa"); }); hong(deTai, vHCM, /lặp bối cảnh/, (c) => { thay(c.passages["hcm26-pho"], "text", "Cô lao công quét lá", "Cả khu rừng rung lá"); });
  // Toán: số liệu, lựa chọn, lời giải, thang chấm, hình
  hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[0], "q", "5 phần mười", "1 phần mười"); }); hong(tinhLai, tHN, /hai lựa chọn bằng nhau/, (c, q) => { q[1].o[3] = "2,80 m"; }); hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[3], "q", "bé hơn 5", "bé hơn 3"); }); hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[4], "q", "đáy RT", "đáy RS"); });
  hong(tinhLai, tHN, /đáp án/, (c, q) => { thay(q[7], "q", "25 ha", "250 ha"); }); hong(tinhLai, tHN, /quên đường kính|đáp án/, (c, q) => { thay(q[8], "x", "Ra 47,1", "Ra 57,1"); }); hong(tinhLai, tHN, /đáp án/, (c, q) => { q[12].ans = 5.8; }); hong(tinhLai, tHN, /ý chấm 1/, (c, q) => { thay(q[14].rubric[0], "c", "= 5 (m)", "= 6 (m)"); }); hong(tinhLai, tHN, /sai “5 × 6 : 2 = 16/, (c, q) => { thay(q[14], "x", "5 × 6 : 2 = 15", "5 × 6 : 2 = 16"); });
  hong(tinhLai, tHN, /ý chấm 1/, (c, q) => { q[15].svg = q[15].svg.replace(">2,43<", ">2,38<"); }); hong(tinhLai, tHN, /đúng tỉ lệ|ý chấm/, (c) => { const p = c.passages["hn26-mai-ngoi"]; p.svg = p.svg.replace(">9 m<", ">10 m<"); }); hong(tinhLai, tHN, /góc vuông/, (c, q) => { q[4].svg = q[4].svg.replace(/<polyline [^>]*>/, ""); }); hong(tinhLai, tHN, /đè lên|tràn/, (c, q) => { q[4].svg = q[4].svg.replace('x="120" y="108"', 'x="30" y="172"'); });
  hong(tinhLai, tHCM, /đúng một lựa chọn/, (c, q) => { q[1].svg = q[1].svg.replace(">2,78<", ">2,87<"); }); hong(tinhLai, tHCM, /đáp án/, (c, q) => { q[4].a = true; }); hong(tinhLai, tHCM, /đáp án/, (c, q) => { thay(q[5], "q", "hàng phần trăm", "hàng phần mười"); }); hong(tinhLai, tHCM, /ý chấm 4|ý chấm 3/, (c, q) => { thay(q[8], "q", "13 bộ", "23 bộ"); q[8].rubric[0].c = "Điền đúng: 3,6 × 17 + 3,6 × 23"; q[8].rubric[1].c = "Đưa được về 3,6 × (17 + 23)"; });
  hong(tinhLai, tHCM, /ý chấm 1/, (c, q) => { thay(q[10], "q", "65,2 kg", "63,9 kg"); }); hong(tinhLai, tHCM, /đúng tỉ lệ/, (c, q) => { q[11].svg = q[11].svg.replace('r="48"', 'r="40"'); }); hong(tinhLai, tHCM, /như sách/, (c, q) => { q[6].x += " Viết 31.08 là sai."; });
  // Tiếng Việt: chữ của bài, từ được hỏi, luật thơ
  hong(tinhLai, vHN, /chỗ dựa/, (c) => { thay(c.passages["hn26-thung"], "text", "chừng mười ngày", "chừng chín ngày"); }); hong(tinhLai, vHN, /không có trong bài/, (c, q) => { thay(q[0], "x", "đan thuyền thúng”", "đan thúng tre”"); }); hong(tinhLai, vHN, /cặp của/, (c, q) => { [q[8].r[0], q[8].r[1]] = [q[8].r[1], q[8].r[0]]; }); hong(tinhLai, vHN, /đúng một lựa chọn/, (c, q) => { q[9].o[1] = "Trong mỗi chấm tròn ấy có công sức của những đôi bàn tay sạm nắng ở xóm Cồn."; });
  hong(tinhLai, vHN, /nghĩa của “chân”/, (c, q) => { q[10].a = false; }); hong(tinhLai, vHN, /bài đọc \d+ chữ/, (c) => { c.passages["hn26-thung"].text = c.passages["hn26-thung"].text.replace("\n\n(", " " + bai(c).slice(0, 400) + "\n\n("); }); hong(tinhLai, vHN, /chữ của bài/, (c, q) => { thay(q[7], "q", "lâu năm nhất", "giỏi nhất"); });
  hong(tinhLai, vHCM, /năm tiếng/, (c) => { thay(c.passages["hcm26-pho"], "text", "Tinh nghịch nhìn theo con", "Tinh nghịch nhìn theo"); }); hong(tinhLai, vHCM, /vần của dòng 2/, (c) => { thay(c.passages["hcm26-pho"], "text", "Hai mẹ con về nhà", "Hai mẹ con về làng"); }); hong(tinhLai, vHCM, /thanh bằng trắc/, (c) => { thay(c.passages["hcm26-pho"], "text", "Bác tài luôn cẩn thận", "Bác tài luôn luôn cẩn"); }); hong(tinhLai, vHCM, /được tả bằng/, (c, q) => { [q[1].r[0], q[1].r[1]] = [q[1].r[1], q[1].r[0]]; });
  hong(tinhLai, vHCM, /đúng một lựa chọn/, (c, q) => { q[7].o[1] = "thận trọng"; }); hong(tinhLai, vHCM, /hai dòng/, (c, q) => { thay(q[8], "q", "Thắp bao ô cửa vàng", "Thắp muôn ô cửa vàng"); });
  assert.deepEqual(truot, [], "lỗi cố ý mà script không bắt đúng");
  // dò lộ
  const lo2 = (b, f) => { soThu++; const x = chep(b, f), K = KHUNG[b.id]; assert.ok(K); return doLo(x); };
  assert.deepEqual(lo2(tHN, (c, q) => { q[0].x += " Chẳng hạn mặt mái rộng 69 m²."; }), ["#1 → #14: 69 m²"]); assert.deepEqual(lo2(tHCM, (c, q) => { q[9].q += " Đừng nhầm với 450 cm²."; }), ["#10 → #8: 450 cm²"]); assert.deepEqual(lo2(vHCM, (c, q) => { thay(q[6], "q", "Bạn có muốn sống ở một thành phố", "Bạn có muốn đi xe buýt trong một thành phố"); }), ["#7 → #1: xe buýt"]); assert.deepEqual(lo2(vHN, (c) => { c.note += " Bác thợ rất kĩ tính."; }), ["lời dặn → #7: kĩ tính"]);
  // bộ đọc số, đẳng thức
  assert.ok(dangThuc("Nhân cả hai số với 10: 26,22 : 4,6 = 262,2 : 46 = 5,7.").map((c) => c.join(" ")).join() === "26,22 : 4,6 = 262,2 : 46 = 5,7" && dungChuoi(["2 8/100 m", "=", "2,08 m"]) && !dungChuoi(["2,5 km²", "=", "25 ha"]) && !dungChuoi(["2,37", "<", "2,4", "<", "2,40"]) && vn(ev("7,25 × 78 + 7,25 : 0,1 + 7,25 × 12")) === "725" && vn(lamTron(fr("149,72"), 0)) === "150" && vn(fr("7 500")) === "7 500");
}
console.log(`${DE.length} đề, ${ALL.length} câu: Toán ${TOAN.map((b) => b.questions.length).join(" + ")} câu tính lại đáp án, ${dem[0] + dem[1]} đẳng thức của lời giải, thang chấm thử lại, ${HINH.length} hình đọc lại; Tiếng Việt ${TV.map((b) => b.questions.length).join(" + ")} câu, ${dem[2] + dem[3]} chữ trích đối chiếu, bài đọc ${soChu(bai(TV[0]))} chữ, bài thơ ${dong(TV[1]).length} dòng; ${soThu} lỗi tự thử đều bị bắt.`);
console.log("TOAN TV5 DC1 OK");
