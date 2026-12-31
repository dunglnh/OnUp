// Kiểm tra ngân hàng Ngữ văn 9 cuối kì I của Phiên N9-ck1-van (data/banks/9-van.js, van9-ck1-*), theo mẫu tests/tincn4-ck2.js (nay là tests/tin-congnghe4-ck2.js).
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho
// lớp 9 (đoạn “Chung của các phiên lớp 9” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại luật thơ bằng code: số tiếng mỗi dòng (song thất lục bát 7-7-6-8, lục bát 6-8, thất ngôn 7), thanh bằng – trắc và vần của
// hai bài song thất lục bát người soạn viết (luật ở Tri thức ngữ văn Bài 2, tr. 40: thất 1 tiếng 5 B, tiếng 7 T; thất 2 tiếng 3 B,
// tiếng 5 T, tiếng 7 B; lục tiếng 2 B, 4 T, 6 B; bát tiếng 2 B, 4 T, 6 B, 8 B; vần lưng ở tiếng 5 của thất 2, tiếng 6 của bát; vần
// chân), rồi tính lại đáp án các câu hỏi về luật thơ, thanh, vần (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho).
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu một đoạn mỗi đề, đoạn 3 câu mức 1-2-3), câu Viết (chỉ tự luận, 4–6 ý chấm),
// dạng câu (đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn), đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất
// hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn (Phiên RS9), đề bài không trùng,
// rút thử nhiều lần (đúng ma trận, trọn đoạn, gặp đủ kho; đã làm hết một đề cố định thì không rút lại câu của đề đó) và dò lộ đáp án
// giữa các câu rút được cùng lúc (Rút ra N19: chuỗi 3 từ liền nhau của đáp án; đáp án ngắn thì cả đáp án) ở đề bài, lựa chọn, lời
// giải, đáp án, đoạn đọc của câu kia; DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM.
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp
// nguyên âm: không có chuỗi 8 từ liền nhau trùng sách (câu thơ của tác phẩm cổ trích nguyên văn ở TRICH không tính); DO_SACH=1 in cả
// chuỗi 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Phiên BS9-hk1-van thêm 31 câu riêng (sau 25 câu riêng cũ) để sáu chủ đề chỉ có ở kho này (Bài 4, 5) đủ 10 câu chấm tự động cho đề “Ôn
// chủ đề”: đúng ô ở THEM; hai chủ đề đọc hiểu nhận mỗi chủ đề một câu lẻ tự mang ngữ liệu ngắn (app chỉ rút câu lẻ khi đã làm hết các
// đoạn của chủ đề). Câu mới tính lại bằng code: câu rút gọn, câu đặc biệt theo bảng tách câu (TACH: trạng ngữ, chủ ngữ, vị ngữ; ghép lại
// phải đúng câu, mọi câu của đoạn trong đề đều có trong bảng), cách dẫn và trích dẫn theo phần nằm trong ngoặc kép so với lời gốc của đề;
// câu không tính được thì khoá đáp án (cuối CHECKS_BS); có OnUp-Book thì các trang sách ghi ở SACH_BS phải có các cụm làm chỗ dựa. Mười câu
// của một chủ đề hiện cùng lúc, nên dò lộ đáp án mọi cặp câu cùng chủ đề của sáu chủ đề này (DA_XEM_CHU_DE).
// Chạy: node tests/van9-ck1.js → in VAN9 OK.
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
const S = { de1: "van9-ck1-de1", de2: "van9-ck1-de2", pool: "van9-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
// vần: bỏ dấu thanh (giữ mũ, trăng, móc), bỏ phụ âm đầu; “gi”, “qu” tính là phụ âm đầu (“gió” → “o”, “quà” → “a”)
const van = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase()
  .replace(/^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/, "");
const dongTho = (p) => p.text.split("\n").filter((l) => l.trim() && !/^\(/.test(l.trim())); // dòng thơ: bỏ dòng chú thích, dòng (1)…
const soTieng = (lines) => lines.map((l) => tieng(l).length);
const LUAT = [{ B: [5], T: [7] }, { B: [3, 7], T: [5] }, { B: [2, 6], T: [4] }, { B: [2, 6, 8], T: [4] }];
const kiemSTLB = (lines, at) => {
  assert.equal(lines.length % 4, 0, at + ": số dòng song thất lục bát chia hết cho 4");
  lines.forEach((l, i) => {
    const w = tieng(l), k = i % 4, L = LUAT[k];
    assert.equal(w.length, [7, 7, 6, 8][k], `${at}, dòng ${i + 1}: số tiếng`);
    L.B.forEach((x) => assert.equal(thanh(w[x - 1]), "B", `${at}, dòng ${i + 1}: tiếng ${x} («${w[x - 1]}») phải thanh bằng`));
    L.T.forEach((x) => assert.equal(thanh(w[x - 1]), "T", `${at}, dòng ${i + 1}: tiếng ${x} («${w[x - 1]}») phải thanh trắc`));
  });
  const w = lines.map(tieng), cung = (a, b, s) => assert.equal(van(a), van(b), `${at}: ${s} («${a}» – «${b}»)`);
  for (let g = 0; g < w.length; g += 4) {
    cung(w[g][6], w[g + 1][4], "vần lưng thất 1 – thất 2");
    cung(w[g + 1][6], w[g + 2][5], "vần chân thất 2 – lục");
    cung(w[g + 2][5], w[g + 3][5], "vần lưng lục – bát");
    if (g) cung(w[g - 1][7], w[g][4], "vần bát – thất 1 của khổ sau");
  }
};

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 9); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "9-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
// 25 câu riêng đầu của Phiên N9-ck1-van; câu riêng sau đó do Phiên BS9-hk1-van thêm (chủ đề|mức → số câu)
const them = rieng.slice(25);
const BAI45 = ["Khám phá vẻ đẹp văn chương", "Đối diện với nỗi đau", "Cách dẫn trực tiếp và cách dẫn gián tiếp", "Tham khảo, trích dẫn tài liệu", "Câu rút gọn", "Câu đặc biệt"];
const THEM = { "Khám phá vẻ đẹp văn chương|2": 1, "Đối diện với nỗi đau|3": 1, "Cách dẫn trực tiếp và cách dẫn gián tiếp|3": 7, "Tham khảo, trích dẫn tài liệu|1": 8, "Câu rút gọn|1": 7, "Câu đặc biệt|2": 7 };
{ const dem = {}; them.forEach((q) => { const k = q.topic + "|" + q.lv; dem[k] = (dem[k] || 0) + 1; }); assert.deepEqual(dem, THEM, "câu riêng của Phiên BS9-hk1-van đúng chủ đề, mức ghi ở THEM"); }
assert.ok(them.every((q) => !q.p), "câu riêng của Phiên BS9-hk1-van không dùng đoạn đọc chung");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van9-ck1-", "") + "#" + (i + 1))));

/* ---------- thơ: số tiếng, luật song thất lục bát ---------- */
const THO = { // mã đoạn: kiểu thơ
  "chinh-phu": "stlb-so-tieng", "nho-ba": "stlb", "chia-tay": "stlb", // song thất lục bát (đoạn «Chinh phụ ngâm» chỉ đếm tiếng: vần xưa không chỉnh)
  "chi-em-kieu": "luc-bat", "ma-giam-sinh": "luc-bat", "canh-ngay-xuan": "luc-bat", "trau-oi": "luc-bat", // lục bát
  "banh-troi": "that-ngon", "ban-den-choi": "that-ngon" // thất ngôn
};
Object.entries(THO).forEach(([id, kieu]) => {
  const ps = PSG[id]; assert.ok(ps, "không có đoạn " + id);
  const lines = dongTho(ps); // bỏ dòng chú thích, câu dẫn trong ngoặc, đoạn văn đánh số (1), (2)…: còn lại các dòng thơ
  const n = soTieng(lines);
  if (kieu === "stlb") kiemSTLB(lines, id);
  else if (kieu === "stlb-so-tieng") assert.deepEqual(n, n.map((_, i) => [7, 7, 6, 8][i % 4]), id + ": 7-7-6-8");
  else if (kieu === "luc-bat") assert.deepEqual(n, n.map((_, i) => [6, 8][i % 2]), id + ": lục bát 6-8");
  else assert.ok((n.length === 4 || n.length === 8) && n.every((x) => x === 7), id + ": bài thất ngôn bốn hoặc tám câu, mỗi câu bảy tiếng");
});

/* ---------- đáp án tính lại bằng code ---------- */
const dongCua = (id) => dongTho(PSG[id]).map(tieng);
const CHECKS = [
  { id: S.de2, has: "tiếng ___ hiệp vần lưng", right: () => { const w = dongCua("nho-ba"); assert.equal(van(w[3][5]), van(w[2][5])); return w[3][5]; } },
  { id: S.pool, has: "Đoạn thơ viết theo thể song thất lục bát. Mỗi nhận xét", right: (q) => {
    const w = dongCua("chia-tay");
    const y = [[/khó.*thanh bằng/, () => thanh(w[4][6]) === "B" && w[4][6] === "khó"], [/«nắm».*«thắm»/, () => w[1][4] === "nắm" && w[0][6] === "thắm" && van(w[1][4]) === van(w[0][6])],
      [/«câu».*«đâu»/, () => w[3][5] === "câu" && w[2][5] === "đâu" && van(w[3][5]) === van(w[2][5])], [/chia nhỏ phần quà/, () => true]];
    return q.o.map((o) => { const f = y.find(([re]) => re.test(o)); assert.ok(f, "ý chưa có cách tính: " + o); return f[1](); });
  } },
  { id: S.de1, has: "Xét đoạn thơ trên, mỗi nhận xét", right: (q) => q.o.map((o, i) => (/cặp câu bảy chữ/.test(o) ? soTieng(dongTho(PSG["chinh-phu"])).join() === "7,7,6,8,7,7,6,8,7,7,6,8" : q.a[i])) },
  { id: S.de1, has: "Sóng vỗ, đá đổ", right: (q) => { const w = tieng(/«([^»]+)»/.exec(q.q)[1]); assert.ok(/tám tiếng/.test(q.q) && w.length === 8 && w.every((t) => thanh(t) === "T"), "tám tiếng đều thanh trắc"); return q.o[0]; } },
  { id: S.de2, has: "Chiều thu mưa rơi", right: (q) => { const w = tieng(/«([^»]+)»/.exec(q.q)[1]); assert.ok(/bảy tiếng/.test(q.q) && w.length === 7 && w.every((t) => thanh(t) === "B"), "bảy tiếng đều thanh bằng"); return q.o[0]; } },
  { id: S.pool, has: "Rì rào, xì xào", right: (q) => { const w = tieng(/«([^»]+)»/.exec(q.q)[1]), ao = ["rào", "xào", "lao", "xao"]; assert.ok(/vần «ao»/.test(q.q) && ao.every((t) => w.includes(t) && van(t) === "ao") && ao.every((t) => q.x.includes("«" + t + "»")), "các tiếng lời giải nêu đều có trong câu, cùng vần ao"); return q.o[0]; } },
  { id: S.pool, has: "Văn chiêu hồn» của Nguyễn Du", right: (q) => { const l = /«(Tiết[^»]+)»/.exec(q.q)[1].split(" / "); assert.deepEqual(soTieng(l), [7, 7, 6, 8], "khổ thơ 7-7-6-8"); return null; } }
];
let n = 0;
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  if (want === null) { n++; return; }
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});

/* ---------- 31 câu thêm của Phiên BS9-hk1-van: bảng tách câu, lời dẫn, khoá đáp án ----------
   TACH: mỗi câu của đoạn văn, đoạn thoại, lựa chọn trong đề tách thành trạng ngữ (tn), chủ ngữ (cn), vị ngữ (vn), bổ ngữ (bn), từ nối (noi), hay từ, cụm từ đứng làm câu
   (db), ghi theo thứ tự trong câu (câu ghép: một mảng các vế); ghép lại phải đúng câu. Có cả chủ ngữ lẫn vị ngữ là câu đủ, có db là câu đặc
   biệt, còn lại là câu rút gọn (Ngữ văn 9 tập một, tr. 117, 121, 130). Đáp án các câu nhận ra kiểu câu tính từ bảng này. */
const gonChu = (x) => tieng(String(x).replace(/^–\s*/, "")).join(" ").toLowerCase();
const TACH = new Map([
  ["Cậu tìm gì thế?", { cn: "Cậu", vn: "tìm gì thế" }], ["Cái bút đỏ.", { bn: "Cái bút đỏ" }], ["Rơi ở đâu?", { vn: "Rơi", tn: "ở đâu" }], ["Gần cửa sổ.", { tn: "Gần cửa sổ" }],
  ["Mình tìm cái bút đỏ.", { cn: "Mình", vn: "tìm", bn: "cái bút đỏ" }],
  ["Bão tan.", { cn: "Bão", vn: "tan" }], ["Cây bàng đầu ngõ bật gốc.", { cn: "Cây bàng đầu ngõ", vn: "bật gốc" }], ["Rồi cây phượng.", { noi: "Rồi", cn: "cây phượng" }],
  ["Rồi cả hàng chuối nhà bác Tư.", { noi: "Rồi", cn: "cả hàng chuối nhà bác Tư" }], ["Rồi cây phượng bật gốc.", { noi: "Rồi", cn: "cây phượng", vn: "bật gốc" }],
  ["Hết rồi!", { vn: "Hết rồi" }], ["Thịt trong bát cháu hết rồi!", { cn: "Thịt trong bát cháu", vn: "hết rồi" }], ["Phở của quán nhà cháu hết rồi!", { cn: "Phở của quán nhà cháu", vn: "hết rồi" }],
  ["Giờ bán hàng hết rồi!", { cn: "Giờ bán hàng", vn: "hết rồi" }], ["Chỗ ngồi trong quán hết rồi!", { cn: "Chỗ ngồi trong quán", vn: "hết rồi" }],
  ["Chiều xuống.", { cn: "Chiều", vn: "xuống" }], ["Bà cụ chống gậy ra ngõ.", { cn: "Bà cụ", vn: "chống gậy ra ngõ" }], ["Đứng đợi.", { vn: "Đứng đợi" }], ["Gió thổi.", { cn: "Gió", vn: "thổi" }],
  ["Bóng bà đổ dài trên lối cỏ.", { cn: "Bóng bà", vn: "đổ dài trên lối cỏ" }], ["Trời mưa.", { cn: "Trời", vn: "mưa" }],
  ["Cổng phía nam mở lúc 5 giờ sáng.", { cn: "Cổng phía nam", vn: "mở", tn: "lúc 5 giờ sáng" }], ["Dắt xe qua cổng, không nổ máy.", { vn: "Dắt xe qua cổng, không nổ máy" }],
  ["Không bẻ cành, hái hoa.", { vn: "Không bẻ cành, hái hoa" }], ["Bỏ rác đúng nơi quy định.", { vn: "Bỏ rác đúng nơi quy định" }],
  ["Sáu rưỡi.", { tn: "Sáu rưỡi" }], ["Xe chạy.", { cn: "Xe", vn: "chạy" }], ["Sắp chạy.", { vn: "Sắp chạy" }], ["Chạy đúng giờ lắm.", { vn: "Chạy đúng giờ lắm" }],
  ["Sân đình làng Hạ.", { db: "Sân đình làng Hạ" }], ["Chiếu chèo trải giữa sân, trống chầu đặt một bên.", [{ cn: "Chiếu chèo", vn: "trải giữa sân" }, { cn: "trống chầu", vn: "đặt một bên" }]],
  ["Người lớn, trẻ con ngồi chật ba phía.", { cn: "Người lớn, trẻ con", vn: "ngồi chật ba phía" }],
  ["Im lặng.", { db: "Im lặng" }], ["Gió lùa qua khe cửa.", { cn: "Gió", vn: "lùa qua khe cửa" }], ["Một bóng người dừng trước sân, gọi khe khẽ:", { cn: "Một bóng người", vn: "dừng trước sân, gọi khe khẽ" }],
  ["Thầy ơi!", { db: "Thầy ơi" }], ["Ông giáo già bật dậy, châm đèn.", { cn: "Ông giáo già", vn: "bật dậy, châm đèn" }], ["Mọi vật đều im lặng.", { cn: "Mọi vật", vn: "đều im lặng" }],
  ["Màn nhung kéo lên.", { cn: "Màn nhung", vn: "kéo lên" }], ["Đèn sân khấu bật sáng.", { cn: "Đèn sân khấu", vn: "bật sáng" }], ["Những tràng pháo tay.", { db: "Những tràng pháo tay" }],
  ["Cô bé cúi chào khán giả.", { cn: "Cô bé", vn: "cúi chào khán giả" }], ["Thảo ơi!", { db: "Thảo ơi" }], ["Dạ!", { db: "Dạ" }], ["Ra đây bà nhờ chút việc.", [{ vn: "Ra đây" }, { cn: "bà", vn: "nhờ chút việc" }]],
  ["Khi những ngọn đèn ven bến cảng bật sáng.", { tn: "Khi những ngọn đèn ven bến cảng bật sáng" }], ["Em lại nhớ ngoại.", { cn: "Em", vn: "lại nhớ ngoại" }],
  ["Khi những ngọn đèn ven bến cảng bật sáng, em lại nhớ ngoại.", { tn: "Khi những ngọn đèn ven bến cảng bật sáng", cn: "em", vn: "lại nhớ ngoại" }]
]);
TACH.forEach((t, c) => assert.equal([].concat(t).map((v) => gonChu(Object.values(v).join(" "))).join(" "), gonChu(c), "bảng tách câu ghép lại phải đúng câu: " + c));
const phan = (c) => { const t = TACH.get(String(c).replace(/^–\s*/, "").trim()); assert.ok(t, "câu chưa có trong bảng tách câu: " + c); return [].concat(t); };
const kieuCau = (c) => { const v = phan(c); return v.some((x) => x.db) ? "đặc biệt" : v.every((x) => x.cn && x.vn) ? "đủ" : "rút gọn"; };
const cacCau = (doan) => (doan.match(/[^.!?:\n]+[.!?:]+/g) || []).map((c) => c.replace(/^\s*[–«]*\s*/, "").trim()); // tách đoạn thành từng câu, lời thoại
const motCau = (ds, dk, at) => { const r = ds.filter(dk); assert.equal(r.length, 1, `${at}: cần đúng một câu, có ${r.length}: ${r.join(" | ")}`); return r[0]; };
const trongNgoac = (x) => /«([^»]+)»/.exec(x)[1], boDauCau = (x) => x.replace(/[.!?]+$/, "");
// lời dẫn: phần nằm trong ngoặc kép “…”; giữ nguyên văn khi là một đoạn liền của lời gốc
const nk = (x) => [...String(x).matchAll(/“([^”]*)”/g)].map((m) => m[1]), ngoaiNk = (x) => String(x).replace(/“[^”]*”/g, " ");
const nguyenVan = (goc, d) => (" " + gonChu(goc) + " ").includes(" " + gonChu(d) + " ");
const theoY = (q, bang) => q.o.map((o) => { const f = bang.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý chưa có cách tính: " + o); return f[0][1](); });
const CHECKS_BS = [
  // nghị luận văn học: luận điểm là nhận định, bằng chứng là việc có trong tác phẩm, lí lẽ là điều đúng với mọi người (tr. 88)
  { has: "Ông lão trong bài thơ yêu dòng sông", right: (q) => {
    const c = q.q.match(/\(\d\) [^.]+\./g); assert.equal(c.length, 3);
    assert.ok(/^\(1\) .*yêu dòng sông như/.test(c[0]) && /^\(2\) Đêm nào ông cũng ra bờ, gọi sông/.test(c[1]) && /^\(3\) Người ta chỉ/.test(c[2]), "nhận định, việc làm trong bài thơ, lẽ thường");
    return motCau(q.o, (o) => /\(1\) là luận điểm/.test(o) && /\(2\) là bằng chứng/.test(o) && /\(3\) là lí lẽ/.test(o), "vai trò của ba câu");
  } },
  // cách dẫn
  { has: "Nhà phê bình Đỗ Lâm", right: (q) => { const goc = nk(q.q)[0]; return motCau(q.o, (o) => nk(o).length === 1 && nguyenVan(goc, nk(o)[0]) && /Đỗ Lâm/.test(ngoaiNk(o)), "lồng chữ nguyên văn, nêu tên người viết"); } },
  { has: "kể lại đúng mẩu đối thoại sau", right: (q) => {
    assert.ok(/chuyến phà đầu tiên/.test(q.q) && /Năm giờ sáng/.test(q.q) && /nhớ ra sớm/.test(q.q), "ba ý của mẩu đối thoại");
    return motCau(q.o, (o) => !nk(o).length && !/bác ơi|cháu|nhé|(^|\s)ạ(?=[\s;.]|$)/.test(o) && /hỏi giờ chuyến phà đầu tiên/.test(o) && /năm giờ sáng/.test(o) && /dặn Lan ra sớm/.test(o), "thuật lại đủ ba ý bằng lời người kể");
  } },
  { has: "Tối nay anh sang nhà em trả sách", right: (q) => motCau(q.o, (o) => !nk(o).length && /tối hôm ấy/.test(o) && /nhà mình/.test(o) && !/tối nay|nhà em/.test(o), "đổi thời gian, xưng hô, không ngoặc kép") },
  { has: "Uống cà phê vào buổi chiều", right: (q) => {
    assert.ok(["có thể", "một số người", "buổi chiều", "khó ngủ"].every((c) => nk(q.q)[0].includes(c)), "bốn ý của lời bác sĩ");
    return motCau(q.o, (o) => /có người/.test(o) && /có thể/.test(o) && /chiều/.test(o) && /khó ngủ/.test(o) && !/hễ|phải|suốt|buổi sáng/.test(o), "giữ đúng bốn ý ấy");
  } },
  { has: "cái hay của chữ «run rẩy»", right: (q) => { assert.ok(/Ngọn đèn dầu run rẩy/.test(q.q)); return motCau(q.o, (o) => /^Giữ nguyên từng chữ/.test(o) && !/thay/.test(o), "bàn về một chữ thì giữ nguyên câu có chữ ấy"); } },
  { has: "Nhà văn Minh Trà kể rằng", right: (q) => {
    const d = /\n«([^»]+)»\n/.exec(q.q)[1], c = d.split(/(?<=\.”?)\s+/);
    assert.equal(c.length, 3, "đoạn văn có ba câu: " + JSON.stringify(c));
    const sauRang = / rằng (.+)$/.exec(c[0])[1], loi = nk(c[1])[0]; // sau «rằng» là lời thuật lại (gọi nhà văn là «bà»), không phải nguyên văn; dẫn gián tiếp không được thêm ý («chỉ…»)
    assert.ok(loi.includes("ô cửa"));
    return theoY(q, [[/Câu cuối lồng mấy chữ nguyên văn/, () => nk(c[2]).length === 1 && !/: “/.test(c[2])], [/Thêm ngoặc kép cho phần sau chữ «rằng»/, () => !/(^|\s)bà(\s|$)/.test(sauRang)],
      [/Dẫn gián tiếp câu thứ hai thành «Bà cho rằng chỉ sách mới giúp ta hiểu đời»/, () => / chỉ | hiểu đời/.test(" " + loi + " ")], [/chỉ dùng một cách dẫn/, () => new Set(c.map((x) => nk(x).length > 0)).size === 1]]);
  } },
  // trích dẫn tài liệu
  { has: "Trong cuốn «Nói với rừng»", right: (q) => { const goc = nk(q.q)[0]; return motCau(q.o, (o) => nk(o).length === 1 && gonChu(nk(o)[0]) === gonChu(goc) && /Lê Hoài Sơn, «Nói với rừng»/.test(ngoaiNk(o)), "nguyên văn trong ngoặc kép, nêu người viết, tên sách"); } },
  { has: "lấy một con số từ bài viết trên báo điện tử", right: (q) => motCau(q.o, (o) => /^[^,«]+, «[^»]+», báo điện tử [^,]+, \d{1,2}\/\d{1,2}\/\d{4}$/.test(o), "người viết, tên bài, tên báo, ngày đăng") },
  { has: "thì bị coi là ___", right: (q) => { const w = tieng(q.ans[0]); assert.ok(w.length === 2 && w[1] === "văn" && /hai tiếng, tiếng sau là «văn»/.test(q.q)); return "đạo văn"; } },
  { has: "Khi dùng tài liệu tham khảo", right: (q) => theoY(q, [[/sửa lại cho hợp/, () => false], [/được nói mạnh thêm/, () => false], [/giữ đúng từng chữ/, () => true], [/ghi ngay tên sách, số trang/, () => true]]) },
  // câu rút gọn
  { has: "Cậu tìm gì thế?", right: (q) => {
    assert.deepEqual(q.q.split("\n").slice(1, 5).map(kieuCau), ["đủ", "rút gọn", "rút gọn", "rút gọn"]);
    assert.ok(q.x.includes("«Mình tìm cái bút đỏ.»") && kieuCau("Mình tìm cái bút đỏ.") === "đủ", "lời giải viết lại lời đáp đầu thành câu đủ");
    const v = (c) => phan(c)[0];
    return theoY(q, [[/«Cậu tìm gì thế\?» là câu rút gọn/, () => kieuCau("Cậu tìm gì thế?") === "rút gọn"], [/«Cái bút đỏ\.» lược cả chủ ngữ lẫn động từ «tìm»/, () => { const t = v("Cái bút đỏ."); return !t.cn && !t.vn && !!t.bn; }],
      [/«Rơi ở đâu\?» lược vị ngữ, chỉ còn chủ ngữ/, () => { const t = v("Rơi ở đâu?"); return !t.vn && !!t.cn; }], [/«Gần cửa sổ\.» có đủ chủ ngữ và vị ngữ/, () => kieuCau("Gần cửa sổ.") === "đủ"]]);
  } },
  { has: "Còn phở không cháu?", right: (q) => {
    assert.ok(/mải tìm miếng thịt cuối cùng trong bát của mình/.test(q.q) && /nồi phở vẫn còn đầy/.test(q.q) && kieuCau("Hết rồi!") === "rút gọn" && q.o.every((o) => kieuCau(trongNgoac(o)) === "đủ" && phan(trongNgoac(o))[0].vn === "hết rồi"), "bốn câu đủ cùng vị ngữ «hết rồi»");
    return motCau(q.o, (o) => /thịt/i.test(phan(trongNgoac(o))[0].cn), "điều cậu bé nghĩ tới");
  } },
  { has: "Chép lại câu rút gọn trong đoạn", right: (q) => boDauCau(motCau(cacCau(trongNgoac(q.q)), (c) => kieuCau(c) === "rút gọn", "câu rút gọn trong đoạn")) },
  { has: "Bốn tấm biển trong công viên", right: (q) => motCau(q.o, (o) => kieuCau(o) !== "rút gọn", "biển ghi câu đủ thành phần") },
  { has: "Mấy giờ xe chạy hả cậu?", right: (q) => motCau(q.o, (o) => kieuCau(trongNgoac(o)) === "rút gọn" && /rưỡi|giờ \d/.test(o), "câu rút gọn còn giữ giờ xe chạy") },
  // câu đặc biệt
  { has: "Sân đình làng Hạ.", right: (q) => { const c = cacCau(trongNgoac(q.q)); assert.deepEqual(c.map(kieuCau), ["đặc biệt", "đủ", "đủ"]); return motCau(q.o, (o) => /^Cho thấy nơi chốn/.test(o), "câu đặc biệt nêu nơi chốn"); } },
  { has: "Câu đặc biệt «Dạ!»", right: (q) => { assert.deepEqual(q.q.split("\n").slice(1, 4).map(kieuCau), ["đặc biệt", "đặc biệt", "rút gọn"]); return motCau(q.o, (o) => /^Đáp lại/.test(o), "câu đặc biệt dùng để đáp"); } },
  { has: "Câu «Một tiếng hát.» có mặt ở hai đoạn", right: (q) => {
    const hoi = /\(1\) – ([^?]+\?) – Một tiếng hát\./.exec(q.q)[1], du = hoi.replace("Cậu", "Mình").replace("gì thế?", "một tiếng hát."); // lời đáp ở (1) đặt vào câu hỏi thành câu đủ
    assert.ok(q.x.includes("«" + du + "»") && /\(2\) Cả xóm đã ngủ\. Một tiếng hát\./.test(q.q), "ở (1) là lời đáp rút gọn, ở (2) đứng một mình");
    return motCau(q.o, (o) => /^Ở \(2\)/.test(o), "đoạn có câu đặc biệt");
  } },
  { has: "Khi những ngọn đèn ven bến cảng bật sáng. Em lại nhớ ngoại.", right: (q) => {
    const [a, b] = cacCau(trongNgoac(q.q)); const du = boDauCau(a) + ", " + b.charAt(0).toLowerCase() + b.slice(1); assert.ok(kieuCau(du) === "đủ" && q.x.includes("«" + du + "»"), "thay dấu chấm bằng dấu phẩy thì thành một câu đủ, có ở lời giải");
    assert.ok(phan(a).length === 1 && phan(a)[0].tn && !phan(a)[0].cn, "mảnh đầu chỉ có trạng ngữ"); return motCau(q.o, (o) => /^Chưa đúng/.test(o) && /trạng ngữ/.test(o), "trạng ngữ bị ngắt khỏi câu, không phải câu đặc biệt");
  } },
  { has: "Im lặng. Gió lùa qua khe cửa.", right: (q) => {
    const c = cacCau(/\n«([^»]+)»\n/.exec(q.q)[1]); assert.deepEqual(c.map(kieuCau), ["đặc biệt", "đủ", "đủ", "đặc biệt", "đủ"]);
    return theoY(q, [[/«Im lặng\.» dựng lên/, () => kieuCau("Im lặng.") === "đặc biệt" && c.indexOf("Im lặng.") < c.indexOf("Thầy ơi!")], [/«Thầy ơi!» tuy ngắn nhưng không lược mất thành phần nào/, () => kieuCau("Thầy ơi!") === "đặc biệt"],
      [/Viết «Mọi vật đều im lặng\.» thì câu có đủ/, () => kieuCau("Mọi vật đều im lặng.") === "đủ"], [/«Gió lùa qua khe cửa\.» cũng là câu đặc biệt/, () => kieuCau("Gió lùa qua khe cửa.") === "đặc biệt"]]);
  } },
  { has: "Chép lại câu đặc biệt trong đoạn", right: (q) => boDauCau(motCau(cacCau(trongNgoac(q.q)), (c) => kieuCau(c) === "đặc biệt", "câu đặc biệt trong đoạn")) },
  // câu không tính được: khoá đáp án đã rà với sách (trang ghi ở SACH_BS)
  { has: "Người thợ đúc chuông hứa", right: () => "Ông thấy trước hiểm nguy mà vẫn chọn ở lại vì ước nguyện cao đẹp" },
  { has: "Kể lại trận cãi nhau của hai anh em", right: () => "Câu đau lòng nhất nổi lên giữa lời kể" },
  { has: "Để viết bài về nghề nuôi ong", right: () => "Hân nhìn được vấn đề từ nhiều phía" },
  { has: "cô giáo khoanh ba chỗ còn thiếu nguồn", right: (q) => motCau(q.o, (o) => /Khoa tự rút ra/.test(o) && !/nhà phê bình|trang mạng|cuốn sách/.test(o), "điều người viết tự nghĩ ra") },
  { has: "Vì sao một công trình nghiên cứu khoa học", right: () => "Vì người đọc cần kiểm chứng từng kết quả" },
  { has: "Mấy chữ «trích lại trong»", right: () => "Người viết lấy câu ấy từ sách của Vũ An, không từ bản gốc" },
  { has: "bạn nên tránh dùng câu rút gọn", right: () => "Thưa chuyện với thầy hiệu trưởng" },
  { has: "Gặp một câu rất ngắn", right: (q) => { assert.equal(kieuCau("Trời mưa."), "đủ"); return "Thử viết lại thành câu đủ nhờ các câu xung quanh"; } },
  { has: "bác bảo vệ hô to", right: () => "Chỉ mấy tiếng đã đủ làm mọi người bật dậy" }
];
assert.equal(CHECKS_BS.length, them.length, "câu nào của Phiên BS9-hk1-van cũng có cách tính lại hoặc khoá đáp án");
assert.equal(new Set(CHECKS_BS.map((c) => them.findIndex((q) => q.q.includes(c.has)))).size, them.length, "mỗi câu của Phiên BS9-hk1-van đúng một mục ở CHECKS_BS");
CHECKS_BS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  assert.ok(them.includes(q), `“${c.has}”: phải là câu của Phiên BS9-hk1-van`);
  assert.deepEqual(got, want, `${ten.get(q)} (${c.has}): đáp án ${JSON.stringify(got)}, tính được ${JSON.stringify(want)}`);
  n++;
});
// câu 23 của Đề 2 (viết lại ở Phiên RS9-2): thành phần bị lược tính từ bảng tách câu
{
  const q = kho.find((x) => x.q.includes("Câu «Rồi cây phượng.» lược thành phần nào?")), t = phan("Rồi cây phượng.")[0];
  assert.deepEqual(cacCau(trongNgoac(q.q)).map(kieuCau), ["đủ", "đủ", "rút gọn", "rút gọn"]); assert.ok(q.x.includes("«Rồi cây phượng bật gốc.»") && kieuCau("Rồi cây phượng bật gốc.") === "đủ", "lời giải viết lại thành câu đủ");
  assert.equal(q.o[0], t.cn && !t.vn ? "Vị ngữ" : t.vn && !t.cn ? "Chủ ngữ" : "?", "Đề 2, câu 23: thành phần bị lược"); n++;
}
// chỗ dựa ở sách in năm 2026 (Ngữ văn 9 tập một): trang có các cụm này (chữ OCR; khung kiến thức bên lề nào OCR không đọc được thì đã xem ảnh trang)
const SACH_BS = { 88: ["lí lẽ và bằng chứng", "đạo văn", "chuyên sâu", "từ nhiều nguồn"], 94: ["Lược bỏ dấu ngoặc kép", "trung thành với ý"], 101: ["trích lại trong"], 117: ["tự thấy trước", "gọi - đáp", "nơi chốn"], 122: ["người trên", "hiểu lầm", "khôi phục thành phần"] };

/* ---------- ma trận, đoạn đọc, câu Viết ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// chủ đề đọc hiểu (có đoạn đọc): mỗi đề cố định và phần câu riêng có đúng một đoạn mỗi chủ đề, mỗi đoạn 3 câu mức 1-2-3 đứng liền nhau
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.equal(docHieu.length, 5, "năm chủ đề đọc hiểu theo Bài 1–5");
// câu lẻ (không đoạn đọc) của Phiên BS9-hk1-van ở hai chủ đề Bài 4, 5
const le = them.filter((q) => docHieu.includes(q.topic));
assert.deepEqual(le.map((q) => q.topic), BAI45.slice(0, 2), "hai câu lẻ: mỗi chủ đề đọc hiểu Bài 4, 5 một câu");
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t && !le.includes(q)).every((q) => q.p), t + ": mọi câu có đoạn đọc (trừ câu lẻ của Phiên BS9-hk1-van)");
  assert.deepEqual(M[t], [1, 1, 1], t + ": ma trận [1, 1, 1]");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id && q.p), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 1, `${id}, ${t}: đúng một đoạn`);
    assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], `${id}, ${t}: đoạn 3 câu mức 1-2-3`);
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p && !le.includes(q)).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết (trừ hai câu lẻ)");
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), sum(viet[0].rubric.map((r) => r.p)), "các câu Viết cùng tổng điểm");
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
// năm kiểu bài Viết của tập một đều có: vấn đề cần giải quyết (con người – tự nhiên, đời sống học sinh), phân tích thơ song thất lục bát, truyện, kịch
[/vấn đề cần giải quyết: tình trạng/, /vấn đề của học sinh hiện nay cần tìm cách giải quyết/, /song thất lục bát/, /phân tích truyện/, /phân tích đoạn trích .* đã học ở Bài 5/].forEach((re) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, "kiểu bài Viết: " + re));

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// gọi người làm bài là «bạn», lời giải nêu ý kiến xưng «tôi» như các kho Ngữ văn 9 sau (Phiên RS9)
kho.forEach((q) => assert.ok(!/(của em|(?<![Cc]ác )em hãy|Em hãy|theo em|Theo em|em chọn)\b/.test([q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").replace(/«[^»]*»|“[^”]*”/g, "")), "gọi người làm bài là «bạn» (trừ lời dẫn trong ngoặc kép): " + ten.get(q)));
// lời giải không nói “ý thứ hai”, “phương án A”: app xáo ý, phương án
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2; ngưỡng như tests/tin-congnghe4-ck2.js); các lựa chọn không trùng nhau
kho.filter((q) => q.type === "mc").forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất (kể cả bằng nhau) ở không quá một phần ba số câu nhiều lựa chọn, như tests/van9-gk2.js
// (Phiên RS9: kho này soạn trước khi có luật, 35/58 câu đáp án dài nhất; đã kéo dài một lựa chọn sai ở 21 câu)
{
  const mc = kho.filter((q) => q.type === "mc");
  const dai = mc.filter((q) => q.o[0].length >= Math.max(...q.o.slice(1).map((o) => o.length))).length;
  const ngan = mc.filter((q) => q.o[0].length <= Math.min(...q.o.slice(1).map((o) => o.length))).length;
  assert.ok(3 * dai <= mc.length, `đáp án là lựa chọn dài nhất ở ${dai}/${mc.length} câu nhiều lựa chọn`);
  assert.ok(3 * ngan <= mc.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn`);
}

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "9-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => assert.equal(new Set(d.questions.filter((q) => q.topic === t).map((q) => q.p)).size, 1, t + ": rút trọn một đoạn"));
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
// câu lẻ của chủ đề đọc hiểu chỉ được rút khi học sinh đã làm hết các đoạn của chủ đề (js/quiz.js, draw), nên lịch sử trống thì không gặp
assert.ok(le.every((q) => !seen.has(Quiz.key(q))), "lịch sử trống: câu lẻ của chủ đề đọc hiểu không được rút trước các đoạn");
assert.equal(seen.size, kho.length - le.length, "400 lần rút thử phải gặp đủ câu của kho (trừ câu lẻ của chủ đề đọc hiểu)");
{
  const hist = (q) => (q.p ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    docHieu.forEach((t) => assert.equal(d.questions.filter((q) => q.topic === t).length, sum(M[t]), t + ": đủ số câu của ma trận"));
    le.forEach((q) => assert.ok(d.questions.some((x) => Quiz.key(x) === Quiz.key(q)), "đã làm hết các đoạn thì rút câu lẻ " + ten.get(q)));
  }
}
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
   Rút cùng lúc: khác chủ đề, hoặc cùng đoạn đọc mà khác mức. Đáp án (lựa chọn đúng, đáp án điền) tách thành các chuỗi 3 từ liền nhau
   (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa chọn, lời giải, đáp án hay đoạn đọc (khác đoạn của câu này)
   của câu kia thì in ra với DO_LO=1 để xem tay; danh sách đã xem ở DA_XEM. */
const tu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tu(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const cungLuc = (a, b) => a !== b && (a.topic !== b.topic || (a.p && a.p === b.p && a.lv !== b.lv));
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const doLo = (qs, tenCau, cung = cungLuc) => {
  const ra = [];
  qs.forEach((q) => {
    const dap = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; // câu điền: đáp án chính (các đáp án sau là cách viết khác)
    const C = [...new Set(dap.flatMap(cum))];
    if (!C.length) return;
    qs.forEach((p2) => {
      if (!cung(q, p2)) return;
      const T = " " + chu(p2).concat(p2.p && p2.p !== q.p ? [PSG[p2.p].text] : []).map((s) => tu(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + lo.join("\n"));
// đã xem (Phiên N9-ck1-van): chữ chung, không làm lộ đáp án. “của người viết”, “cho thấy người”, “nhân vật qua”, “người phụ nữ”,
// “số phận người”, “ở cõi tiên”, “tên tướng giặc”: cụm từ thường gặp, câu kia không nói tới điều câu này hỏi; “tớ”: «Trước thầy sau
// tớ» (người hầu) trong đoạn trích «Truyện Kiều», không phải từ xưng hô; “hán”: chữ «Hán Việt» của câu, nhãn chủ đề yếu tố Hán Việt,
// không nói gì về chữ Nôm. Phiên RS9-2: “vị ngữ” là tên gọi chung, các câu về câu đặc biệt nhắc tới, không nói câu «Rồi cây phượng.» lược gì.
const DA_XEM = [
  "de1#21 → ngau-nhien#11: của người viết", "de2#24 → ngau-nhien#11: của người viết", "de1#5 → ngau-nhien#12: cho thấy người",
  "de2#7 → ngau-nhien#21: tớ", "de2#8 → ngau-nhien#21: tớ", "de2#9 → ngau-nhien#21: tớ", "de1#3 → de1#1: tên tướng giặc",
  "ngau-nhien#25 → de1#2: nhân vật qua", "de1#11 → de1#10: người phụ nữ", "de1#12 → de1#10: người phụ nữ", "de2#25 → de1#10: người phụ nữ",
  "de1#10 → de1#11: người phụ nữ", "de1#12 → de1#11: người phụ nữ", "de2#25 → de1#11: số phận người", "de2#25 → de1#11: người phụ nữ",
  "de1#17 → de1#20: hán", "de2#3 → de2#2: ở cõi tiên", "ngau-nhien#22 → de2#23: vị ngữ", "ngau-nhien#53 → de2#23: vị ngữ",
  "ngau-nhien#54 → de2#23: vị ngữ", "ngau-nhien#55 → de2#23: vị ngữ", "ngau-nhien#56 → de2#23: vị ngữ", "de1#24 → de2#23: vị ngữ",
  "de2#24 → de2#23: vị ngữ"
];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
/* Đề “Ôn chủ đề” hỏi mười câu chấm tự động của một chủ đề, lời giải hiện ngay sau từng câu khi ôn luyện. Sáu chủ đề Bài 4, 5 chỉ có ở kho này
   (tám chủ đề kia tests/van9-gk1.js dò), mỗi chủ đề vừa đủ mười câu: dò mọi cặp câu cùng chủ đề (Phiên BS9-hk1-van). */
const tuDong = BANKS.filter((b) => b.file === "9-van.js").flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.type !== "essay"));
TOPICS.filter((t) => t !== "Viết").forEach((t) => { const k = new Set(tuDong.filter((q) => q.topic === t).map((q) => Quiz.key(q))).size; assert.ok(k >= 10, `chủ đề “${t}” chỉ có ${k} câu chấm tự động`); });
BAI45.forEach((t) => assert.ok(tuDong.filter((q) => q.topic === t).every((q) => /^van9-ck1-/.test(q.src || "van9-ck1-") && kho.some((o) => Quiz.key(o) === Quiz.key(q))), t + ": chỉ có ở kho này"));
const loCD = BAI45.flatMap((t) => doLo(kho.filter((q) => q.topic === t), (q) => ten.get(q), (a, b) => a !== b)).filter((x) => !lo.includes(x));
if (process.env.DO_LO) console.log("Đáp án có ở câu cùng chủ đề (xem tay):\n" + loCD.join("\n"));
// đã xem: chỉ có cặp câu cũ với nhau (hai đề cố định, 25 câu riêng cũ; không sửa chữ câu cũ), không cặp nào có câu của Phiên BS9-hk1-van.
// “cho thấy người”, “ấy cho thấy”, “bằng chứng cho”, “để làm rõ”, “hai người bạn”, “giằng xé giữa”: cụm thường gặp, câu kia nói về bài thơ,
// cảnh kịch khác. de2#24 → de1#24: «Xác định
// thời gian diễn ra sự việc» là một lựa chọn sai của câu kia (Rút ra N25). “vị ngữ” (de2#23, Phiên RS9-2): tên gọi chung, câu nào cũng nhắc.
const DA_XEM_CHU_DE = [
  "de1#10 → ngau-nhien#12: cho thấy người", "de1#11 → ngau-nhien#12: cho thấy người", "de1#12 → ngau-nhien#12: cho thấy người",
  "de2#10 → ngau-nhien#12: ấy cho thấy", "de2#11 → ngau-nhien#12: ấy cho thấy", "de2#12 → ngau-nhien#12: ấy cho thấy", "de2#11 → de1#11: bằng chứng cho",
  "de1#12 → de2#11: để làm rõ", "ngau-nhien#10 → de2#12: hai người bạn", "ngau-nhien#14 → de1#14: giằng xé giữa", "ngau-nhien#43 → de2#23: vị ngữ",
  "ngau-nhien#46 → de2#23: vị ngữ", "ngau-nhien#47 → de2#23: vị ngữ", "ngau-nhien#48 → de2#23: vị ngữ", "ngau-nhien#49 → de2#23: vị ngữ",
  "de1#23 → de2#23: vị ngữ", "de2#24 → de1#24: xác định thời", "de2#24 → de1#24: định thời gian", "de2#24 → de1#24: thời gian diễn",
  "de2#24 → de1#24: gian diễn ra", "de2#24 → de1#24: diễn ra sự", "de2#24 → de1#24: ra sự việc"
];
assert.deepEqual(loCD, DA_XEM_CHU_DE, "đáp án có ở câu cùng chủ đề đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = kho.find((q) => q.q.includes("Mị Châu hứa sẽ làm gì")), b = kho.find((q) => q.q.includes("Câu «Rồi cây phượng.» lược thành phần nào"));
  const gia = Object.assign({}, b, { x: b.x + " Mị Châu hứa rắc lông ngỗng trên đường." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => / rắc lông ngỗng$/.test(s)), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
  const c = them.find((q) => q.type === "fill" && q.topic === "Câu đặc biệt"), d = them.find((q) => q.topic === "Câu đặc biệt" && q !== c);
  assert.ok(doLo([c, Object.assign({}, d, { x: d.x + " Ví dụ khác: «Những tràng pháo tay.»" })], (q) => q.type, (x, y) => x !== y).some((s) => /: (những tràng pháo|tràng pháo tay)$/.test(s)), "bộ dò phải bắt được đáp án nằm trong lời giải câu cùng chủ đề");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// câu thơ trích nguyên văn của tác phẩm cổ (sách cũng dẫn) không tính là chép sách: «Cỏ non xanh tận chân trời…» (Truyện Kiều,
// Nguyễn Du) ở đoạn đọc canh-ngay-xuan và câu 9 của đề ngẫu nhiên, Ngữ văn 10 tập một dẫn làm ví dụ đảo ngữ
const TRICH = ["Cỏ non xanh tận chân trời", "Cành lê trắng điểm một vài bông hoa"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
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
const khongDau = nhoChuoi((s) => TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC")).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-9-tap-1/.test(f)), "OnUp-Book có Ngữ văn 9 tập một");
  assert.ok(TRICH.every((c) => kho.some((q) => truong(q).some((s) => s.normalize("NFC").includes(c)))), "câu trích ở TRICH phải có trong kho");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · trang in \d+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  { const v9 = fs.readFileSync(SACH.find((f) => /ngu-van-9-tap-1/.test(f)), "utf8").split(/=== page-\d+ · trang in ([^=]*) ===/), trang = {};
    v9.forEach((x, i) => { if (i % 2) trang[x.trim()] = v9[i + 1].replace(/\s+/g, " "); });
    Object.entries(SACH_BS).forEach(([t, ds]) => ds.forEach((c) => assert.ok((trang[t] || "").includes(c), `Ngữ văn 9 tập một, trang ${t} không có “${c}”`))); }
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác ---------- */
{
  const khac = BANKS.filter((b) => !b.pool && !/^van9-ck1-/.test(b.id)).flatMap((b) => b.questions.map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề.");
console.log("VAN9 OK");
