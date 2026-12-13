// Kiểm tra ngân hàng Ngữ văn 8 giữa kì II của Phiên N8-gk2-van (data/banks/8-van.js, van8-gk2-*), theo mẫu tests/van8-ck1.js,
// tests/van7-gk2.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7
// như mọi kho lớp 8 (đoạn “Chung của các phiên lớp 8” ở nhóm lớp 8 cuối kì I, mục 7 của docs/KE-HOACH-NOI-DUNG.md).
// Đoạn đọc người soạn viết: Bài 6 là truyện (bảng MACH: mỗi đoạn văn của truyện thuộc mạch nào; cốt truyện đơn tuyến một mạch, đa tuyến
// hai mạch kể xen kẽ, mỗi mạch từ hai đoạn, đoạn cuối hai mạch gặp nhau; mỗi đề cố định và phần câu riêng có một truyện đơn tuyến, một
// truyện đa tuyến); Bài 7 là thơ tự do (số tiếng các dòng không theo khuôn: từ ba độ dài khác nhau, số dòng các khổ không đều). Bài thơ
// trong đề bài câu Viết cũng đếm tiếng như vậy.
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho): hình thức, vần của bài thơ (đếm tiếng, so vần),
// kiểu cốt truyện, chỗ hai mạch gặp nhau, chi tiết của câu mức Biết có trong đoạn đọc (CHI_TIET); câu tiếng Việt theo bảng ghi trong script:
// trợ từ (TRO: mỗi câu ví dụ ghi đủ trợ từ và các từ trông giống trợ từ mà không phải, DANH_GIA), thán từ (THAN_TU: loại, nhận ra ở đầu câu;
// CAM_XUC), biện pháp tu từ (BPTT: so sánh phải có từ so sánh, điệp ngữ phải có từ ngữ lặp lại, liệt kê phải có từ ba vế, nhân hoá phải có
// từ ngữ chỉ người ghi ở NHAN_HOA), nghĩa của từ ngữ (DONG_NGHIA, TRAI_NGHIA, từ láy tính bằng âm đầu, vần; Y_NGHIA), lựa chọn cấu trúc
// câu (bộ phận đứng đầu câu tính bằng code: tâm trạng, nơi chốn, thời gian, nguyên nhân; cùng các từ ngữ khi chỉ đổi trật tự). Câu tiếng
// Việt nào cũng phải được tính lại. Chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) phải có trong đoạn đọc.
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu hai đoạn mỗi đề, đoạn 3 câu mức 1-2-3), câu Viết (chỉ tự luận, 4–6 ý chấm, cùng
// tổng điểm, đủ hai kiểu bài Viết của Bài 6–7), dạng câu (đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn), đáp án đúng không dài hơn
// hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề; đề bài không trùng câu nào trong file; không gần trùng câu của kho Ngữ văn 7, Ngữ văn 9 và kho Ngữ văn 8 cuối kì I, đoạn đọc
// không dùng lại câu văn nào của các kho đó; không hỏi văn bản của sách (tên văn bản ở mục lục Ngữ văn 8 tập hai); không lặp kho cuối kì I
// (đề bài, chuỗi 6 từ của đề bài, đáp án; như tests/van7-gk2.js); rút thử; dò lộ đáp án giữa mọi cặp câu của kho và lời dặn (DO_LO=1 in ra
// để xem tay, danh sách đã xem ở DA_XEM).
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn (có Ngữ văn 8 hai
// tập) sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng ở GOP thành một từ: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in cả chuỗi
// 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/van8-gk2.js → in VAN8 GK2 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, EVENTS = ctx.window.ONTAP_SEED_EVENTS;
const S = { de1: "van8-gk2-de1", de2: "van8-gk2-de2", pool: "van8-gk2-ngau-nhien" };
const CK1 = { de1: "van8-ck1-de1", de2: "van8-ck1-de2", pool: "van8-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, vần ---------- */
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const khongThanh = (t) => t.normalize("NFD").replace(/[\u0300\u0301\u0309\u0303\u0323]/g, "").normalize("NFC").toLowerCase();
// phụ âm đầu (“gi”, “qu” tính là phụ âm đầu) và vần (bỏ dấu thanh, giữ mũ, trăng, móc; bỏ phụ âm đầu), như tests/van7-gk2.js
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0];
const van = (t) => khongThanh(t).replace(PAD, "");
const dongTho = (text) => String(text).split("\n").map((l) => l.trim()).filter(Boolean);
const khoTho = (text) => String(text).split(/\n\s*\n/).map(dongTho).filter((k) => k.length);
const cuoi = (l) => tieng(l).slice(-1)[0];
const SO = { hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, bảy: 7, tám: 8, chín: 9, mười: 10 };

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "8-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note), b.id + ": lớp 8 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
  assert.ok(/Bài 6–7/.test(b.note) && /đến hết Bài 6 thì bỏ qua các câu về thơ tự do/.test(b.note), b.id + ": lời dặn ghi Bài 6–7, nhắc trường chỉ kiểm tra đến hết Bài 6");
});
[d1, d2].forEach((b) => assert.ok(/cả Bài 8 thì ôn thêm/.test(b.note), b.id + ": lời dặn nhắc trường kiểm tra cả Bài 8 thì ôn thêm"));
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
assert.ok(rieng.length >= d1.n + d2.n - 10, "đề ngẫu nhiên có khoảng 50 câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van8-gk2-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
// lịch thi: ba mã gắn vào kì giữa kì II lớp 8, phạm vi Ngữ văn Bài 6–7 (mặc định PO chọn, năm nguồn tra lại cùng phạm vi)
{
  const e = EVENTS.find((x) => x.id === "gk2-l8");
  assert.ok(e && e.grades.includes(8), "có kì thi gk2-l8 của khối 8");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "gk2-l8 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–7\./.test(e.scope), "phạm vi Ngữ văn của gk2-l8: Bài 6–7");
}
// không hỏi văn bản của sách: tên văn bản đọc, thực hành đọc của Bài 6–7 (mục lục Ngữ văn 8 tập hai) và ví dụ cũ «Bầy chim chìa vôi»
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
{
  const SACH_VB = /Mắt sói|Lặng lẽ Sa Pa|Bếp lửa|Chiếc lá cuối cùng|Đồng chí|Lá đỏ|Những ngôi sao xa xôi|tiểu đội xe không kính|chìa vôi/; // tên văn bản viết hoa chữ đầu
  kho.forEach((q) => assert.ok(!chu(q).concat(q.p ? [PSG[q.p].title, PSG[q.p].text] : []).some((s) => SACH_VB.test(s)), "không hỏi văn bản của sách: " + ten.get(q)));
}

/* ---------- chữ, câu ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const demCum = (s, c) => (" " + chuThuong(s) + " ").split(" " + chuThuong(c) + " ").length - 1;
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const trichHet = (s) => [...String(s).matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };
const boDauCau = (s) => String(s).replace(/^–\s*/, "").trim();
const dauCau = (s) => { const t = boDauCau(s), i = t.indexOf(","); return i > 0 ? t.slice(0, i).trim() : ""; }; // bộ phận đứng trước dấu phẩy đầu tiên
const tuSapXep = (s) => chuThuong(s).split(" ").filter(Boolean).sort().join(" ");

/* ---------- truyện (Bài 6): mạch sự việc của từng đoạn văn ---------- */
// A, B: hai mạch (truyện đa tuyến), C: đoạn hai mạch gặp nhau; truyện đơn tuyến chỉ có A
const MACH = { "g2-xoi": "AAAAA", "g2-bao": "ABABC", "g2-thu": "ABABC", "g2-co": "AAAA", "g2-sach": "AAAA", "g2-banh": "ABABC" };
const TRUYEN = Object.keys(PSG).filter((id) => /\(truyện người soạn viết\)$/.test(PSG[id].title));
const THO = Object.keys(PSG).filter((id) => /\(thơ tự do người soạn viết\)$/.test(PSG[id].title));
assert.deepEqual([...TRUYEN].sort(), Object.keys(MACH).sort(), "MACH ghi đủ các truyện");
const doanVan = (id) => String(PSG[id].text).split("\n").map((x) => x.trim()).filter(Boolean);
const daTuyen = (id) => /B/.test(MACH[id]);
TRUYEN.forEach((id) => {
  const m = MACH[id], dv = doanVan(id);
  assert.equal(dv.length, m.length, id + ": MACH ghi đủ các đoạn văn");
  assert.ok(dv.every((x) => tieng(x).length >= 10), id + ": truyện viết thành đoạn văn");
  if (daTuyen(id)) {
    assert.ok(/^[AB]+C$/.test(m) && (m.match(/A/g) || []).length >= 2 && (m.match(/B/g) || []).length >= 2, id + ": hai mạch kể xen kẽ, mỗi mạch từ hai đoạn, đoạn cuối hai mạch gặp nhau");
    assert.ok(!/AA|BB/.test(m), id + ": hai mạch kể luân phiên");
  } else assert.ok(/^A+$/.test(m), id + ": truyện đơn tuyến chỉ một mạch");
});
// thơ tự do: số tiếng các dòng không theo khuôn (từ ba độ dài khác nhau), số dòng các khổ không đều
const tuDo = (kho1) => { const dong = kho1.flat(), n = new Set(dong.map((l) => tieng(l).length)); return n.size >= 3 && (kho1.length < 2 || new Set(kho1.map((k) => k.length)).size >= 2); };
THO.forEach((id) => assert.ok(tuDo(khoTho(PSG[id].text)), id + ": thơ tự do, dòng dài ngắn khác nhau, khổ không đều"));
assert.equal(TRUYEN.length + THO.length, Object.keys(PSG).length, "đoạn đọc là truyện hay thơ tự do");

/* ---------- bảng tiếng Việt ---------- */
// trợ từ: câu ví dụ → các trợ từ trong câu ([từ, "N" nhấn mạnh | "D" biểu thị thái độ đánh giá]) và các từ trông giống trợ từ mà không
// phải (KHONG: từ → vai trò). Mọi từ của TU_TRO có trong câu phải được ghi ở một trong hai chỗ.
const TU_TRO = ["cả", "ngay", "chính", "đích", "những", "có", "chỉ", "mỗi", "đến", "tận"];
const TRO = {
  "Chính bạn Hoà đã nhặt được chiếc ví và trả lại cho cô bán rau.": { tro: [["chính", "N"]] },
  "Cổng chính của trường mở ra một con đường lát gạch đỏ.": { khong: { chính: "tính từ" } },
  "Mẹ mua cho tôi một chiếc cặp màu xanh lá cây để vào năm học mới.": {},
  "Buổi sáng, sương mù phủ kín cánh đồng.": {},
  "Bé Na uống liền những ba cốc nước cam.": { tro: [["những", "D"]] },
  "Những cánh diều bay cao trên bãi cỏ ven đê.": { khong: { những: "chỉ số nhiều" } },
  "Bà kể cho tôi nghe những truyện cổ tích.": { khong: { những: "chỉ số nhiều" } },
  "Trong vườn, những bông cúc đã nở vàng.": { khong: { những: "chỉ số nhiều" } },
  "Cả bác bảo vệ khó tính nhất trường cũng bật cười trước tiết mục của lớp tôi.": { tro: [["cả", "N"]] },
  "Buổi chiều, bà ngồi vá lại tấm áo bên cửa sổ.": {},
  "Bạn Minh chỉ đọc lướt vài trang đã gấp sách lại.": { tro: [["chỉ", "D"]] },
  "Chính chiếc xe đạp cũ ấy đã theo bố suốt ba năm học.": { tro: [["chính", "N"]] },
  "Ngay trong buổi sáng, bác thợ đã sửa xong chiếc quạt.": { tro: [["ngay", "N"]] },
  "Ngồi suốt buổi chiều, tôi chỉ giải được có hai bài toán.": { tro: [["chỉ", "D"], ["có", "D"]] },
  "Suốt học kì, nó gọi về nhà có một lần.": { tro: [["có", "D"]] },
  "Nhà bà ngoại có một cây khế rất sai quả.": { khong: { có: "động từ" } },
  "Trên bàn học có một lọ hoa cúc vàng.": { khong: { có: "động từ" } },
  "Lớp tôi có ba mươi hai bạn học sinh.": { khong: { có: "động từ" } },
  "Bức tranh treo giữa lớp do chính tay cô giáo vẽ.": { tro: [["chính", "N"]] },
  "Ông chỉ đường cho hai vị khách lạc lối.": { khong: { chỉ: "động từ" } },
  "Những chùm phượng đỏ rực trên cành cây.": { khong: { những: "chỉ số nhiều" } },
  "Trên cành cây trước sân, đôi chim sẻ ríu rít gọi nhau.": {},
  "Con cá bố câu được nặng đến năm cân.": { tro: [["đến", "D"]] },
  "Mùa hoa sữa đã đến với phố phường.": { khong: { đến: "động từ" } },
  "Chúng tôi đi bộ đến thư viện của trường.": { khong: { đến: "chỉ nơi hướng tới" } },
  "Sáng mai, cô giáo mới sẽ đến lớp.": { khong: { đến: "động từ" } },
  "Chính những người thợ điện lặng lẽ ấy đã giữ cho khu phố sáng đèn mỗi đêm.": { tro: [["chính", "N"]], khong: { những: "chỉ số nhiều", mỗi: "chỉ từng đêm" } },
  "Những đám mây trôi chầm chậm.": { khong: { những: "chỉ số nhiều" } },
  "Cô bé ăn những hai bát chè.": { tro: [["những", "D"]] },
  "Tôi chỉ còn một nghìn đồng.": { tro: [["chỉ", "D"]] },
  "Trận mưa đổ xuống ngay giữa giờ tan học.": { tro: [["ngay", "N"]] }
};
const DANH_GIA = { những: "nhiều", đến: "nhiều", có: "ít", chỉ: "ít", mỗi: "ít" };
Object.entries(TRO).forEach(([s, v]) => {
  const t = tieng(s.toLowerCase());
  TU_TRO.filter((w) => t.includes(w)).forEach((w) => assert.ok((v.tro || []).some(([x]) => x === w) || (v.khong || {})[w], `TRO: «${w}» trong «${s}» phải ghi là trợ từ hay ở khong`));
  (v.tro || []).concat(Object.keys(v.khong || {}).map((w) => [w])).forEach(([w]) => assert.ok(t.includes(w), `TRO: «${w}» không có trong «${s}»`));
  (v.tro || []).forEach(([w, l]) => assert.ok(l === "N" || (l === "D" && DANH_GIA[w]), `TRO: «${w}» ghi loại N hay D (có ở DANH_GIA)`));
});
const troCua = (s) => { const v = TRO[s]; assert.ok(v, "câu chưa có ở TRO: " + s); return v.tro || []; };
// thán từ: từ → loại (C bộc lộ cảm xúc, G gọi, Đ đáp); thán từ đứng đầu câu, trước dấu phẩy hay dấu chấm than
const THAN_TU = { "ôi": "C", "chao ôi": "C", "ồ": "C", "chà": "C", "ô hay": "C", "ối": "C", "á": "C", "eo ôi": "C", "ơ kìa": "C", "trời ơi": "C",
  "than ôi": "C", "dạ": "Đ", "vâng": "Đ", "ừ": "Đ", "này": "G" };
const thanTu = (s) => { const m = /^([^,!?.]+)[,!]/.exec(boDauCau(s)); const w = m && m[1].trim().toLowerCase(); return w && THAN_TU[w] ? w : null; };
// cảm xúc mà thán từ bộc lộ trong câu (chữ có trong ý đúng)
const CAM_XUC = {
  "Chao ôi, con đường làng tuổi thơ giờ đã khác xưa nhiều quá!": /bồi hồi|xúc động/i, "Ối, con bé trượt chân xuống mương rồi!": /hốt hoảng/i,
  "Ơ kìa, chậu lan nở hoa từ lúc nào thế nhỉ?": /bất ngờ|vui/i, "Trời ơi, bức tranh này đẹp quá!": /trầm trồ|thán phục/i,
  "Than ôi, khu vườn của ông giờ chỉ còn cỏ dại!": /buồn|tiếc/i
};
// biện pháp tu từ: câu → các biện pháp; nhân hoá ghi từ ngữ chỉ người dùng cho vật (NHAN_HOA)
const BPTT = {
  "Hàng phi lao đứng gác ven biển, ngày đêm thì thầm cùng sóng.": ["nhân hoá"],
  "Tiếng ve râm ran như một bản nhạc không bao giờ dứt.": ["so sánh"],
  "Thuyền về bến, cá đầy khoang, người vui.": [],
  "Thuyền về, thuyền về, thuyền chở bình minh, chở cá tôm, chở tiếng cười về bến.": ["điệp ngữ"],
  "Mặt trời như quả cam chín / Lăn dần xuống núi phía tây": ["so sánh"],
  "Cây bàng già trầm ngâm nhìn lũ trẻ tan trường.": ["nhân hoá"],
  "Lúa chín vàng như tấm thảm, gió qua, bông lúa khẽ cúi đầu chào.": ["so sánh", "nhân hoá"],
  "Lúa chín vàng như tấm thảm trải dài tới chân đê.": ["so sánh"],
  "lan can trắng như dải mây": ["so sánh"],
  "Lúa chín vàng, bông trĩu hạt, cánh đồng thơm mùi rơm mới.": [],
  "Gió qua, bông lúa khẽ cúi đầu chào người đi gặt.": ["nhân hoá"],
  "Mưa rơi, mưa rơi, mưa rơi mãi trên mái ngói rêu phong.": ["điệp ngữ"],
  "Giỏ quà Tết có bánh chưng, có mứt gừng, có hạt dưa, có cành đào nhỏ.": ["liệt kê", "điệp ngữ"],
  "Ngọn đèn bàn thức cùng tôi suốt những đêm ôn thi.": ["nhân hoá"],
  "Những ngày đông giá, bàn tay mẹ là chiếc lá chắn gió cho con.": ["so sánh"],
  "Ông trăng nhô lên, tò mò ngó qua khe cửa.": ["nhân hoá"],
  "Hạt sương trong veo như những viên ngọc nhỏ.": ["so sánh"],
  "Đường lên bản quanh co, dốc đứng, gập ghềnh, trơn trượt.": ["liệt kê"],
  "Biển xanh, biển hiền, biển hát ru đêm đêm.": ["điệp ngữ", "nhân hoá"]
};
const NHAN_HOA = { "Hàng phi lao": ["đứng gác", "thì thầm"], "Cây bàng già": ["trầm ngâm", "nhìn"], "bông lúa khẽ": ["cúi đầu chào"], "Ngọn đèn bàn": ["thức cùng tôi"],
  "Ông trăng": ["tò mò", "ngó"], "Biển xanh": ["hát ru"] };
const TU_SO_SANH = /(^|\s)(như|tựa|giống|là)(?=\s)/i;
const HU_TU = ["về", "và", "của", "những", "các", "một", "cho", "với", "đã", "là", "trên", "ở", "trong", "như"];
const lapLai = (s) => { const w = tieng(s.toLowerCase()).filter((x) => !HU_TU.includes(x)); return [...new Set(w.filter((x, i) => w.indexOf(x) !== i))]; };
const lietKe = (s) => Math.max(...String(s).split(/[.;!?]/).map((c) => c.split(",").length));
Object.entries(BPTT).forEach(([s, bp]) => {
  bp.forEach((b) => assert.ok(["so sánh", "nhân hoá", "điệp ngữ", "liệt kê"].includes(b), "BPTT: biện pháp lạ " + b));
  assert.equal(bp.includes("so sánh"), TU_SO_SANH.test(" " + s + " "), `BPTT: «${s}» có từ so sánh khi và chỉ khi có phép so sánh`);
  if (bp.includes("điệp ngữ")) assert.ok(lapLai(s).length, `BPTT: «${s}» có điệp ngữ thì phải có từ ngữ lặp lại`);
  if (bp.includes("liệt kê")) assert.ok(lietKe(s) >= 4, `BPTT: «${s}» có liệt kê thì phải có từ ba vế nối nhau`);
  const nh = Object.keys(NHAN_HOA).filter((k) => s.includes(k));
  assert.equal(bp.includes("nhân hoá"), nh.length > 0, `BPTT: «${s}» có nhân hoá khi và chỉ khi NHAN_HOA ghi sự vật của câu`);
  nh.forEach((k) => NHAN_HOA[k].forEach((w) => assert.ok(coCum(s, w), `NHAN_HOA: «${w}» không có trong «${s}»`)));
});
const bpCua = (s) => { const v = BPTT[s]; assert.ok(v, "câu chưa có ở BPTT: " + s); return v; };
const tenBP = (o) => { const m = /^(so sánh|nhân hoá|điệp ngữ|liệt kê|nói quá)/i.exec(o); assert.ok(m, "lựa chọn mở đầu bằng tên biện pháp: " + o); return m[1].toLowerCase(); };
// nghĩa của từ ngữ: nhóm đồng nghĩa, cặp trái nghĩa; từ láy hai tiếng: cùng âm đầu hay cùng vần (tiếng đầu không có âm đầu thì không tính)
const DONG_NGHIA = [["kiên trì", "bền bỉ"], ["dũng cảm", "can đảm"], ["chăm chỉ", "siêng năng", "cần cù"]];
const TRAI_NGHIA = [["kiên trì", "lười biếng"], ["dũng cảm", "nhút nhát"], ["nhanh nhẹn", "chậm chạp"], ["rộng lớn", "nhỏ bé"], ["bao la", "nhỏ bé"],
  ["hiền lành", "dữ tợn"], ["ôn hoà", "dữ tợn"], ["thăm thẳm", "nông cạn"]];
const dongNghia = (a, b) => DONG_NGHIA.some((g) => g.includes(a) && g.includes(b));
const traiNghia = (a, b) => TRAI_NGHIA.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const tuLay = (w) => { const t = tieng(w.toLowerCase()), [a, b] = t.map(amDau); return t.length === 2 && !!a && !!b && (a === b || van(t[0]) === van(t[1])); };
// ý nghĩa của từ ngữ trong câu (chữ có trong ý đúng; ý sai không có)
const Y_NGHIA = { "len lỏi": /luồn lách/, "chân lấm tay bùn": /vất vả/, "chênh vênh": /chỗ cao|nghiêng/, "tảo tần": /chịu thương chịu khó/,
  "bát ngát": /rộng lớn/, "long lanh": /trong sáng/ };
// lựa chọn cấu trúc câu: bộ phận đứng đầu câu (trước dấu phẩy đầu tiên)
const TAM_TRANG = ["hồi hộp", "mệt nhoài", "lo lắng"];
const NOI_CHON = /^(giữa|trên|dưới|ở|trong|bên)\s/i;
const THOI_GIAN = /^(sáng|chiều|tối|đêm|trưa|hôm|năm|mùa|ngày|tháng|lúc|khi|gần|suốt)\s/i;

/* ---------- đáp án tính lại bằng code ---------- */
const noiDung = (q, i) => q.a[i]; // ý về nội dung, cảm xúc: đọc tay
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const soTiengDong = (id) => dongTho(PSG[id].text).map((l) => tieng(l).length);
const mot = (s) => motCai(s, "?");
const CHECKS = [
  // truyện: kiểu cốt truyện, chỗ hai mạch gặp nhau, ý về cách kể
  { id: S.de1, has: "Vì sao có thể xếp truyện «Mẻ xôi đầu ngày» vào kiểu cốt truyện đơn tuyến", right: (q) => { assert.ok(!daTuyen(q.p)); assert.ok(/một chuỗi sự việc/.test(q.o[0]) && q.o.slice(1).every((o) => !/một chuỗi/.test(o))); return null; } },
  { id: S.de1, has: "Truyện «Hai phía cơn bão» được tổ chức theo kiểu cốt truyện nào", right: (q) => {
    const kieu = daTuyen(q.p) ? "Đa tuyến" : "Đơn tuyến";
    assert.ok(q.o[0].startsWith(kieu + ":"), "đáp án ghi đúng kiểu cốt truyện"); assert.ok(q.o.some((o, i) => i && o.startsWith(kieu)), "có lựa chọn sai cùng kiểu, sai lí do"); return null; } },
  { id: S.de1, has: "Xét cách kể của truyện «Hai phía cơn bão»", right: (q) => { const dv = doanVan(q.p), m = MACH[q.p]; return yTf(q, [
    [/^Những cụm từ như «Cùng lúc ấy», «Ngoài đảo»/, (q2, i) => trichHet(q2.o[i]).every((c) => dv.some((d, k) => m[k] === "B" && d.startsWith(c)))],
    [/^Người kể chuyện là một bạn chài cùng tàu/, () => /(^|\s)tôi(\s|$)/i.test(chuThuong(PSG[q.p].text))],
    [/^Hai mạch sự việc gặp nhau khi tàu của bố/, () => /cập bến/.test(dv[m.indexOf("C")])],
    // RS8: ý c cũ (“hai mạch sự việc”) cho biết đáp án câu kiểu cốt truyện cùng đoạn; ý mới: chi tiết trích có ở đoạn cuối của truyện
    [/^Truyện kết thúc bằng một chi tiết gợi cảm giác \(«[^»]+»\)/, (q2, i) => dv[dv.length - 1].includes(/«([^»]+)»/.exec(q2.o[i])[1])],
    [/^Lời của bác lạ mặt/, noiDung]]); } },
  { id: S.de2, has: "Vì sao có thể nói truyện «Người đưa thư lên bản» có cốt truyện đa tuyến", right: (q) => {
    assert.ok(daTuyen(q.p)); const dv = doanVan(q.p), m = MACH[q.p];
    ["chị Hiên", "ông Thào"].forEach((n, k) => assert.ok(coCum(q.o[0], n) && coCum(dv[m.indexOf("AB"[k])], n), "đáp án nêu nhân vật của mạch " + "AB"[k])); return null; } },
  { id: S.de2, has: "Xét truyện «Con cò bị thương»", right: (q) => yTf(q, [
    [/^Mọi sự việc trong truyện nối nhau theo một mạch/, () => !daTuyen(q.p)],
    [/^Người kể chuyện là Tùng, kể lại chuyện của chính mình/, () => /(^|\s)tôi(\s|$)/i.test(chuThuong(PSG[q.p].text))],
    [/^Khi thả con cò, Tùng chỉ thấy vui/, noiDung], [/^«Một nỗi buồn nhẹ nhõm»/, noiDung]]) },
  { id: S.pool, has: "Hai mạch sự việc của truyện «Cô Hạnh và chiếc bánh» gặp nhau ở chi tiết nào", right: (q) => {
    assert.ok(daTuyen(q.p)); const dv = doanVan(q.p), m = MACH[q.p], cuoiDoan = dv[m.indexOf("C")];
    return motCai(q.o.filter((o) => ["Cô Hạnh", "Tú"].every((n) => coCum(o, n) && coCum(cuoiDoan, n))), "chi tiết ở đoạn hai mạch gặp nhau"); } },
  { id: S.pool, has: "Đọc lại truyện «Cô Hạnh và chiếc bánh»", right: (q) => yTf(q, [
    [/^Cô Hạnh đến lớp muộn vì quên/, noiDung], [/^Truyện có hai mạch sự việc xảy ra cùng một lúc/, () => daTuyen(q.p)],
    [/^Chi tiết Tú hát vang/, noiDung], [/^Việc cô mang vở/, noiDung]]) },
  // thơ tự do: hình thức, vần, phép lặp, số dòng mỗi khổ
  { id: S.de1, has: "nhận xét nào đúng về hình thức bài thơ «Gửi người lính đảo»", right: (q) => {
    const n = soTiengDong(q.p), lo = Math.min(...n), hi = Math.max(...n);
    return motCai(q.o.filter((o) => { const a = /ngắn nhất (\S+) tiếng/.exec(o), b = /dài nhất (\S+) tiếng/.exec(o); return a && b && SO[a[1]] === lo && SO[b[1]] === hi; }), "số tiếng ít nhất, nhiều nhất"); } },
  { id: S.de2, has: "Hai dòng thơ nào dưới đây có tiếng cuối hiệp vần với nhau", right: (q) => {
    const dong = dongTho(PSG[q.p].text);
    q.o.forEach((o) => trichHet(o).forEach((c) => assert.ok(dong.includes(c) || dong.includes(c + ".") || dong.includes(c + ","), "lựa chọn trích đúng dòng thơ: " + c)));
    return motCai(q.o.filter((o) => { const [a, b] = trichHet(o); return van(cuoi(a)) === van(cuoi(b)); }), "cặp dòng hiệp vần"); } },
  { id: S.de2, has: "Đọc lại bài thơ «Cây cầu mới»", right: (q) => yTf(q, [
    [/^Mạch cảm xúc đi từ niềm vui hôm nay/, noiDung],
    // RS8: ý a cũ (mạch cảm xúc) bị đáp án, lời giải câu trước cùng đoạn trả lời sẵn; ý mới hỏi biện pháp tu từ của một hình ảnh trích từ bài
    [/^Hình ảnh «[^»]+» dùng phép (so sánh|nhân hoá)\.$/, (q2, i) => { const m = /^Hình ảnh «([^»]+)» dùng phép (so sánh|nhân hoá)\.$/.exec(q2.o[i]); assert.ok(PSG[q2.p].text.includes(m[1]), "hình ảnh trích từ bài thơ"); return bpCua(m[1]).includes(m[2]); }], [/^Các dòng thơ dài ngắn khác nhau/, () => new Set(soTiengDong(q.p)).size >= 3],
    [/^Hình ảnh «nhịp cầu»/, noiDung], [/^Dòng «mà lòng vẫn nghe/, noiDung]]) },
  { id: S.de2, has: "Xét bài thơ «Tấm ảnh ố vàng»", right: (q) => yTf(q, [
    [/^Cụm từ «đây là» được lặp lại ba lần/, () => dongTho(PSG[q.p].text).filter((l) => /^đây là /i.test(l)).length === 3],
    [/^Dòng «như có làn mây» so sánh/, () => dongTho(PSG[q.p].text).includes("như có làn mây")],
    [/^Khổ cuối đặt cảnh sân nhà/, noiDung], [/^Mạch cảm xúc đi từ niềm vui hoà bình/, noiDung]]) },
  { id: S.pool, has: "Xét bài thơ «Thư gửi bạn vùng lũ»", right: (q) => yTf(q, [
    [/^Dòng «mai này đồng lại xanh/, noiDung], [/^Hình ảnh «con lợn đất»/, noiDung],
    [/^Bài thơ mở đầu bằng lời gọi bạn/, () => /^Bạn ơi,/.test(dongTho(PSG[q.p].text)[0])], [/^Mạch cảm xúc đi từ lo lắng/, noiDung]]) },
  { id: S.pool, has: "Đọc lại bài thơ «Lớp học trên mây»", right: (q) => { const k = khoTho(PSG[q.p].text), n = soTiengDong(q.p); return yTf(q, [
    [/^Hai dòng cuối đảo ngược vai/, noiDung], [/^Cảm hứng chủ đạo là niềm tin/, noiDung],
    [/^Bài thơ viết theo thể lục bát, các khổ đều có hai dòng/, () => k.every((x) => x.length === 2) && n.every((x, i) => x === (i % 2 ? 8 : 6))],
    [/^Khổ đầu gợi một ngôi trường cao, lạnh/, noiDung]]); } },
  // trợ từ
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây có trợ từ?", right: (q) => motCai(q.o.filter((o) => troCua(o).length), "câu có trợ từ") },
  { id: S.de1, has: "Ở câu (người soạn viết) nào dưới đây, từ «những» là trợ từ", right: (q) => { const w = trich(q); q.o.forEach((o) => assert.ok(tieng(o.toLowerCase()).includes(w))); return motCai(q.o.filter((o) => troCua(o).some(([x]) => x === w)), "câu có trợ từ «" + w + "»"); } },
  { id: S.de1, has: "Trợ từ «cả» trong câu (người soạn viết)", right: (q) => { const [w, s] = trichHet(q.q); assert.deepEqual(troCua(s), [[w, "N"]]); return motCai(q.o.filter((o) => /người khó cười nhất/.test(o)), "điều được nhấn mạnh"); } },
  { id: S.de2, has: "Dòng nào dưới đây gồm những từ thường được dùng làm trợ từ", right: (q) => motCai(q.o.filter((o) => o.split(", ").every((w) => TU_TRO.includes(w))), "dòng toàn trợ từ") },
  { id: S.de2, has: "Trong bốn câu (người soạn viết) sau, câu nào không có trợ từ", right: (q) => motCai(q.o.filter((o) => !troCua(o).length), "câu không có trợ từ") },
  { id: S.de2, has: "hai từ «chỉ», «có» cho thấy người nói nghĩ gì", right: (q) => { const s = trichHet(q.q)[0], t = troCua(s); ["chỉ", "có"].forEach((w) => assert.ok(t.some(([x, l]) => x === w && l === "D"), "«" + w + "» là trợ từ đánh giá"));
    return motCai(q.o.filter((o) => new RegExp(DANH_GIA.chỉ).test(o)), "cho là ít"); } },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây dùng «có» làm trợ từ", right: (q) => motCai(q.o.filter((o) => troCua(o).some(([x]) => x === "có")), "câu có trợ từ «có»") },
  { id: S.pool, has: "Đâu là câu (người soạn viết) có trợ từ dùng để nhấn mạnh", right: (q) => motCai(q.o.filter((o) => troCua(o).some(([, l]) => l === "N")), "câu có trợ từ nhấn mạnh") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây có từ «đến» được dùng làm trợ từ", right: (q) => { q.o.forEach((o) => assert.ok(tieng(o.toLowerCase()).includes("đến"))); return motCai(q.o.filter((o) => troCua(o).some(([x]) => x === "đến")), "câu có trợ từ «đến»"); } },
  { id: S.pool, has: "Người viết dùng trợ từ «chính» trong câu", right: (q) => { const s = trichHet(q.q)[1]; assert.ok(troCua(s).some(([x, l]) => x === "chính" && l === "N")); return motCai(q.o.filter((o) => /^Nhấn mạnh/.test(o)), "nhấn mạnh"); } },
  { id: S.pool, has: "Mỗi ý sau nói về một từ trong câu (người soạn viết) được trích", right: (q) => q.o.map((o) => {
    const m = /^Trong câu «([^»]+)», «([^»]+)» là trợ từ(?:, biểu thị ý cho là (nhiều|ít)|, nhấn mạnh [^.]+)?\.$/.exec(o);
    assert.ok(m, "ý viết theo mẫu: " + o);
    const t = troCua(m[1]).find(([x]) => x === m[2]);
    if (!t) return false;
    if (m[3]) return t[1] === "D" && DANH_GIA[m[2]] === m[3];
    return /nhấn mạnh/.test(o) ? t[1] === "N" : true; }) },
  // thán từ
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây có thán từ dùng để gọi hoặc đáp lời", right: (q) => motCai(q.o.filter((o) => thanTu(o) && THAN_TU[thanTu(o)] !== "C"), "thán từ gọi, đáp") },
  { id: S.de1, has: "Thán từ «chao ôi» trong câu", right: (q) => { const s = trichHet(q.q)[1]; assert.equal(thanTu(s), "chao ôi"); return motCai(q.o.filter((o) => CAM_XUC[s].test(o)), "cảm xúc"); } },
  { id: S.de2, has: "Trong các câu (người soạn viết) sau, câu nào không có thán từ", right: (q) => motCai(q.o.filter((o) => !thanTu(o)), "câu không có thán từ") },
  { id: S.de2, has: "thán từ «ừ» được dùng để làm gì", right: (q) => { const dap = trichHet(q.q)[0].split(" – ")[1]; assert.equal(THAN_TU[thanTu(dap)], "Đ"); return motCai(q.o.filter((o) => /^Đáp/.test(o)), "dùng để đáp"); } },
  { id: S.pool, has: "Ô hay, sao hôm nay con mèo", right: (q) => thanTu(trich(q)) },
  { id: S.pool, has: "Ba thán từ ở dòng nào dưới đây cùng thuộc loại bộc lộ cảm xúc", right: (q) => motCai(q.o.filter((o) => o.split(", ").every((w) => THAN_TU[w] === "C")), "dòng toàn thán từ cảm xúc") },
  { id: S.pool, has: "Đâu là câu (người soạn viết) có thán từ dùng để đáp lời", right: (q) => motCai(q.o.filter((o) => thanTu(o) && THAN_TU[thanTu(o)] === "Đ"), "thán từ đáp") },
  { id: S.pool, has: "Thán từ «ối» trong câu", right: (q) => { const s = trichHet(q.q)[1]; assert.equal(thanTu(s), "ối"); return motCai(q.o.filter((o) => CAM_XUC[s].test(o)), "cảm xúc"); } },
  { id: S.pool, has: "thán từ «ơ kìa» bộc lộ cảm xúc gì", right: (q) => { const s = trichHet(q.q)[0]; assert.equal(thanTu(s), "ơ kìa"); return motCai(q.o.filter((o) => CAM_XUC[s].test(o)), "cảm xúc"); } },
  { id: S.pool, has: "Mỗi ý sau nhận xét về thán từ trong một câu", right: (q) => q.o.map((o) => {
    const m = /^Trong câu «([^»]+)», «([^»]+)» bộc lộ (.+)\.$/.exec(o);
    assert.ok(m && thanTu(m[1]) === m[2], "ý viết theo mẫu, đúng thán từ của câu: " + o);
    return THAN_TU[m[2]] === "C" && !!CAM_XUC[m[1]] && CAM_XUC[m[1]].test(m[3]); }) },
  // biện pháp tu từ
  { id: S.de1, has: "Hàng phi lao đứng gác ven biển", right: (q) => motCai(q.o.filter((o) => bpCua(trich(q)).includes(tenBP(o))), "biện pháp của câu") },
  { id: S.de1, has: "như một bản nhạc không bao giờ dứt» trong câu", right: (q) => { assert.ok(bpCua(trichHet(q.q)[1]).includes("so sánh")); return motCai(q.o.filter((o) => /rộn rã/.test(o)), "tác dụng"); } },
  { id: S.de1, has: "cùng kể cảnh làng chài buổi sớm", right: (q) => {
    const [a, b] = trichHet(q.q);
    const dung = { "Điệp ngữ": () => bpCua(b).includes("điệp ngữ") && !bpCua(a).includes("điệp ngữ"), "Ngắn gọn hơn": () => tieng(b).length < tieng(a).length,
      "So sánh": () => bpCua(b).includes("so sánh"), "Kể ít sự việc hơn": () => lietKe(b) < lietKe(a) };
    return motCai(q.o.filter((o) => { const k = Object.keys(dung).filter((x) => o.startsWith(x)); assert.equal(k.length, 1, "lựa chọn có cách tính: " + o); return dung[k[0]](); }), "nhận xét đúng"); } },
  { id: S.de2, has: "Mặt trời như quả cam chín", right: (q) => motCai(q.o.filter((o) => bpCua(trich(q)).includes(tenBP(o))), "biện pháp của câu") },
  { id: S.de2, has: "Cây bàng già trầm ngâm", right: (q) => { assert.deepEqual(bpCua(trich(q)), ["nhân hoá"]); return motCai(q.o.filter((o) => /ông lão/.test(o)), "tác dụng"); } },
  { id: S.de2, has: "vừa có phép so sánh vừa có phép nhân hoá", right: (q) => motCai(q.o.filter((o) => ["so sánh", "nhân hoá"].every((b) => bpCua(o).includes(b))), "câu có cả hai biện pháp") },
  { id: S.pool, has: "Mưa rơi, mưa rơi", right: (q) => { const s = trich(q); assert.ok(demCum(s, "mưa rơi") >= 2); return motCai(q.o.filter((o) => bpCua(s).includes(tenBP(o))), "biện pháp nổi bật"); } },
  { id: S.pool, has: "phép liệt kê kể ra những gì", right: (q) => {
    const s = trich(q); assert.ok(bpCua(s).includes("liệt kê"));
    const ve = s.replace(/^.*? có /, "có ").replace(/\.$/, "").split(", ").map((x) => x.replace(/^có /, ""));
    return motCai(q.o.filter((o) => ve.every((v) => coCum(o, v)) && chuThuong(o).split(" ").length <= chuThuong(ve.join(" ")).split(" ").length + 1), "đủ các vế liệt kê"); } },
  { id: S.pool, has: "Ngọn đèn bàn thức cùng tôi", right: (q) => { assert.deepEqual(bpCua(trich(q)), ["nhân hoá"]); return motCai(q.o.filter((o) => /người bạn/.test(o)), "tác dụng"); } },
  { id: S.pool, has: "bàn tay mẹ là chiếc lá chắn gió» trong câu", right: (q) => { assert.ok(bpCua(trichHet(q.q)[1]).includes("so sánh")); return motCai(q.o.filter((o) => /che chở/.test(o)), "tác dụng"); } },
  { id: S.pool, has: "Bạn Nam nhận xét về bốn câu", right: (q) => q.o.map((o) => {
    const m = /^Câu «([^»]+)» (?:dùng phép (so sánh|nhân hoá|liệt kê|điệp ngữ)|(không dùng phép tu từ nào))/.exec(o);
    assert.ok(m, "ý viết theo mẫu: " + o);
    return m[3] ? !bpCua(m[1]).length : bpCua(m[1]).includes(m[2]); }) },
  // nghĩa của từ ngữ
  { id: S.de1, has: "Mặt hồ lấp lánh ánh trăng", right: (q) => motCai(tieng(trich(q).toLowerCase()).slice(1).map((t, i, a) => tieng(trich(q).toLowerCase())[i] + " " + t).filter(tuLay), "một từ láy hai tiếng trong câu") },
  { id: S.de1, has: "từ «len lỏi» gợi được điều gì", right: (q) => motCai(q.o.filter((o) => Y_NGHIA["len lỏi"].test(o)), "nghĩa trong câu") },
  { id: S.de2, has: "từ «kiên trì» gần nghĩa nhất với từ nào", right: (q) => motCai(q.o.filter((o) => dongNghia("kiên trì", o)), "từ đồng nghĩa") },
  { id: S.de2, has: "có nét chung nào về nghĩa", right: (q) => motCai(q.o.filter((o) => Y_NGHIA["chân lấm tay bùn"].test(o)), "nét chung về nghĩa") },
  { id: S.pool, has: "có thể thay «dũng cảm» bằng từ nào", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(!dongNghia("dũng cảm", o))); return motCai(q.o.filter((o) => dongNghia("dũng cảm", o)), "từ đồng nghĩa"); } },
  { id: S.pool, has: "Con thuyền nhỏ chòng chành giữa dòng", right: (q) => { const t = tieng(trich(q).toLowerCase()); return motCai(t.slice(1).map((x, i) => t[i] + " " + x).filter(tuLay), "một từ láy hai tiếng trong dòng thơ"); } },
  { id: S.pool, has: "Ba từ ở nhóm nào sau đây đồng nghĩa với nhau", right: (q) => motCai(q.o.filter((o) => { const w = o.split(", "); return w.every((a) => w.every((b) => a === b || dongNghia(a, b))); }), "nhóm đồng nghĩa") },
  { id: S.pool, has: "Từ «chênh vênh» trong câu", right: (q) => motCai(q.o.filter((o) => Y_NGHIA["chênh vênh"].test(o)), "nghĩa trong câu") },
  { id: S.pool, has: "từ «tảo tần» khác từ gần nghĩa «vất vả»", right: (q) => motCai(q.o.filter((o) => Y_NGHIA["tảo tần"].test(o)), "sắc thái nghĩa") },
  { id: S.pool, has: "Mỗi ý sau nhận xét về nghĩa của một từ", right: (q) => yTf(q, [
    [/^«Bát ngát»/, (q2, i) => Y_NGHIA["bát ngát"].test(q2.o[i])],
    [/^«Thăm thẳm» và «nông cạn» là hai từ đồng nghĩa/, () => dongNghia("thăm thẳm", "nông cạn") && !traiNghia("thăm thẳm", "nông cạn")],
    [/^«Khúc khuỷu» trong câu .* là từ ghép/, () => !tuLay("khúc khuỷu")],
    [/^«Long lanh»/, (q2, i) => Y_NGHIA["long lanh"].test(q2.o[i])]]) },
  // lựa chọn cấu trúc câu
  { id: S.de1, has: "đưa từ ngữ chỉ tâm trạng lên đầu câu", right: (q) => motCai(q.o.filter((o) => TAM_TRANG.includes(dauCau(o).toLowerCase())), "tâm trạng đứng đầu câu") },
  { id: S.de1, has: "Muốn nhấn mạnh nơi diễn ra sự việc", right: (q) => { const boLa = (s) => tuSapXep(String(s).replace(/\slà\s/g, " ")); q.o.forEach((o) => assert.equal(boLa(o), boLa(q.o[0]), "lựa chọn chỉ đổi trật tự: " + o)); return motCai(q.o.filter((o) => NOI_CHON.test(dauCau(o))), "nơi chốn đứng đầu câu"); } },
  { id: S.de2, has: "Vì trời mưa to, trận bóng phải hoãn lại", right: (q) => { assert.ok(/^Vì\s/.test(dauCau(trich(q)))); return motCai(q.o.filter((o) => /^Nguyên nhân/.test(o)), "nguyên nhân đứng trước"); } },
  { id: S.de2, has: "Muốn nhấn mạnh lí do khiến mình chạy ra cổng", right: (q) => {
    const goc = trich(q), li = /vì (.+)\.$/.exec(goc)[1];
    return motCai(q.o.filter((o) => chuThuong(dauCau(o)) === chuThuong(li) && tuSapXep(o) === tuSapXep(goc.replace(" vì ", " "))), "lí do đứng đầu câu, giữ đủ từ ngữ"); } },
  { id: S.pool, has: "có bộ phận chỉ thời gian đứng ở đầu câu", right: (q) => motCai(q.o.filter((o) => THOI_GIAN.test(dauCau(o))), "thời gian đứng đầu câu") },
  { id: S.pool, has: "Mệt nhoài, bác nông dân", right: (q) => motCai(q.o.filter((o) => trichHet(o)[0] === dauCau(trich(q))), "bộ phận đứng đầu câu") },
  { id: S.pool, has: "bằng cách đổi trật tự mà vẫn giữ nguyên ý", right: (q) => motCai(q.o.filter((o) => tuSapXep(o) === tuSapXep(trich(q))), "cùng các từ ngữ") },
  { id: S.pool, has: "chú ý ngay đến số sách quyên góp được", right: (q) => { const so = /(hai trăm cuốn sách)/.exec(trich(q))[1]; return motCai(q.o.filter((o) => chuThuong(o).startsWith(so)), "con số đứng đầu câu"); } },
  { id: S.pool, has: "bất ngờ khi biết ai đã giúp mình ở cuối câu", right: (q) => motCai(q.o.filter((o) => / là thầy hiệu trưởng\.$/.test(o)), "người giúp ở cuối câu, sau «là»") },
  { id: S.pool, has: "Bạn Linh so sánh hai câu", right: (q) => { const [a, b] = trichHet(q.q); return yTf(q, [
    [/^Hai câu nói về hai sự việc khác nhau/, () => tuSapXep(a) !== tuSapXep(b)],
    [/^Câu \(2\) không còn cho biết ai sống/, () => !coCum(b, "bà nội tôi")],
    [/^Câu \(1\) đặt khoảng thời gian lên đầu câu/, () => THOI_GIAN.test(dauCau(a))],
    [/^Câu \(2\) đưa khoảng thời gian lên đầu/, () => THOI_GIAN.test(dauCau(b))]]); } }
];
let n = 0;
const daTinh = new Set();
const soDapAn = (q, want, at) => {
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
};
CHECKS.forEach((c) => {
  const q = cau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  n++; daTinh.add(q);
  if (want !== null) soDapAn(q, want, at);
});
const TV = ["Trợ từ", "Thán từ", "Biện pháp tu từ", "Nghĩa của từ ngữ", "Lựa chọn cấu trúc câu"];
assert.deepEqual(kho.filter((q) => TV.includes(q.topic) && !daTinh.has(q)).map((q) => ten.get(q)), [], "câu tiếng Việt chưa tính lại đáp án");
// chi tiết của câu mức Biết về đoạn đọc: cụm then chốt của đáp án có trong đoạn đọc
const CHI_TIET = [["vì sao bà không lấy tiền", "cho cả xóm"], ["bố Khang đang ở đâu", "hòn đảo"], ["ba lô của bố nặng những gì", "lá thư chưa kịp gửi"],
  ["ông Thào làm gì vào sáng hôm ấy", "tảng đá"], ["Tùng chữa cánh cho con cò", "vải màn cũ"],
  ["mải đọc đến tối mịt", "đọc nốt"], ["Vì sao Tú nghỉ học", "chăm mẹ"], ["thầy giáo mang theo những gì", "hộp phấn, cây đàn"]];
CHI_TIET.forEach(([has, c]) => { const q = cau(has); assert.ok(coCum(q.o[0], c) && coCum(PSG[q.p].text, c), `«${c}» có ở đáp án và đoạn đọc: ${has}`); assert.ok(q.o.slice(1).every((o) => !coCum(o, c)), "lựa chọn sai không có " + c); daTinh.add(q); });
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) có trong đoạn đọc (hay tên đoạn đọc); «un»: vần của một tiếng
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.type === "tf4" ? q.o : [], q.type === "mc" && q.topic !== "Viết" ? q.o : []).forEach((s) => trichHet(s).forEach((c) => {
      const laVan = /^\S+$/.test(c) && tieng(PSG[q.p].text).some((t) => van(t) === khongThanh(c) && amDau(t));
      if (!T.includes(" " + chuThuong(c) + " ") && !laVan) thieu.push(`${ten.get(q)}: «${c}»`);
    }));
  });
  assert.deepEqual(thieu, [], "chữ trích không có trong đoạn đọc");
}

/* ---------- ma trận, đoạn đọc, câu Viết ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
assert.deepEqual(TOPICS.slice(2, -1), TV, "các chủ đề tiếng Việt theo các mục Thực hành tiếng Việt Bài 6–7");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
TOPICS.forEach((t) => assert.ok(t === "Viết" || kho.filter((q) => q.topic === t).length >= 10, t + ": từ 10 câu chấm tự động (đề “Ôn chủ đề”)"));
// hai chủ đề đọc hiểu theo tên Bài 6, Bài 7: mỗi đề cố định và phần câu riêng có hai đoạn mỗi chủ đề, đoạn 3 câu mức 1-2-3
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, ["Chân dung cuộc sống", "Tin yêu và ước vọng"], "hai chủ đề đọc hiểu theo tên Bài 6, Bài 7");
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [2, 2, 2], t + ": ma trận [2, 2, 2]");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const ps = doanCua(id, t);
    assert.equal(ps.length, 2, `${id}, ${t}: hai đoạn`);
    ps.forEach((x) => assert.deepEqual(kho.filter((q) => q.p === x).map((q) => q.lv), [1, 2, 3], `${id}, ${x}: đoạn 3 câu mức 1-2-3`));
  });
});
// Bài 6 toàn truyện (một truyện đơn tuyến, một truyện đa tuyến mỗi phần), Bài 7 toàn thơ tự do
[S.de1, S.de2, S.pool].forEach((id) => {
  const b6 = doanCua(id, "Chân dung cuộc sống");
  assert.ok(b6.every((x) => TRUYEN.includes(x)) && b6.filter(daTuyen).length === 1, id + ": Bài 6 có một truyện đơn tuyến, một truyện đa tuyến");
  assert.ok(doanCua(id, "Tin yêu và ước vọng").every((x) => THO.includes(x)), id + ": Bài 7 là thơ tự do");
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), sum(viet[0].rubric.map((r) => r.p)), "các câu Viết cùng tổng điểm: " + ten.get(q));
  assert.ok(/^Dàn ý gợi ý/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý gợi ý: " + ten.get(q));
});
// hai kiểu bài Viết của Bài 6–7: bài văn phân tích một tác phẩm truyện (truyện người soạn viết trong đề bài); đoạn văn ghi lại cảm nghĩ về
// một bài thơ tự do (bài thơ người soạn viết trong đề bài, đếm tiếng như đoạn đọc)
const kieuViet = (q) => (/[Pp]hân tích/.test(q.q) && /truyện/.test(q.q) ? "truyện" : /đoạn văn/.test(q.q) && /cảm nghĩ/.test(q.q) && /thơ tự do/.test(q.q) ? "thơ" : null);
viet.forEach((q) => {
  const k = kieuViet(q), vb = trichHet(q.q).sort((a, b) => b.length - a.length)[0];
  assert.ok(k && /\(người soạn viết\)/.test(q.q), "câu Viết thuộc một trong hai kiểu bài, văn bản người soạn viết: " + ten.get(q));
  if (k === "truyện") assert.ok(tieng(vb).length >= 100, "truyện trong đề bài đủ dài: " + ten.get(q));
  else assert.ok(tuDo(vb.split(" // ").map((x) => x.split(" / "))), "bài thơ trong đề bài là thơ tự do: " + ten.get(q));
});
assert.deepEqual([...new Set(viet.map(kieuViet))].sort(), ["thơ", "truyện"], "đủ hai kiểu bài Viết");
assert.notEqual(kieuViet(d1.questions.find((q) => q.topic === "Viết")), kieuViet(d2.questions.find((q) => q.topic === "Viết")), "hai đề cố định khác kiểu bài Viết");

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
kho.filter((q) => q.type === "fill").forEach((q) => assert.equal((q.q.match(/___/g) || []).length, 1, "câu điền có một chỗ trống ___: " + ten.get(q)));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// gọi người làm bài là «bạn» (trừ lời dẫn trong ngoặc kép), lời giải không nói “ý thứ hai”, “phương án A” (app xáo ý, phương án)
kho.forEach((q) => assert.ok(!/(của em|(?<![Cc]ác )em hãy|Em hãy|theo em|Theo em|em chọn)\b/.test([q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").replace(/«[^»]*»|“[^”]*”/g, "")), "gọi người làm bài là «bạn»: " + ten.get(q)));
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|đáp án) [A-D]\b/i.test([q.x].concat(q.o || []).join(" ")), "nhắc vị trí của ý, phương án: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai; các lựa chọn không trùng nhau; ba lựa chọn sai không cùng mở đầu một chữ mà đáp án thì không
const mcs = kho.filter((q) => q.type === "mc");
mcs.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length)), dau = q.o.map((o) => o.split(" ")[0]);
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  assert.ok(!(q.o.length >= 4 && dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu một chữ: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba, cả hai kiểu cộng lại từ một phần sáu số câu nhiều lựa chọn
{
  const khac = mcs.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const dai = khac.filter((q) => hon(q, (a, b) => a > b)).length, ngan = khac.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(3 * dai <= khac.length, `đáp án là lựa chọn dài nhất ở ${dai}/${khac.length} câu nhiều lựa chọn`);
  assert.ok(3 * ngan <= khac.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${khac.length} câu nhiều lựa chọn`);
  assert.ok(6 * (dai + ngan) >= khac.length, `đáp án là lựa chọn dài nhất hay ngắn nhất chỉ ở ${dai + ngan}/${khac.length} câu`);
}
// đáp án không là lựa chọn duy nhất có chữ (cặp hai chữ) của nhãn chủ đề, như tests/soat-nhap.js
mcs.forEach((q) => {
  const c = chuThuong(q.topic).split(" ");
  const tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|lên|giữa|từ|đến|năm|nay|sau)( |$)/u.test(w));
  tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o) + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `${ten.get(q)}: chỉ đáp án có chữ “${w}” của nhãn chủ đề`); });
});

/* ---------- đề bài không trùng câu nào khác trong file (cả kho cuối kì I) ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "8-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 7, Ngữ văn 9 (data/banks/7-van.js, 9-van.js) và kho Ngữ văn 8 cuối kì I ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ một nửa số cặp của câu ít cặp hơn
   thì báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của các kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "đúng hay sai", "câu nào dưới đây", "dưới đây", "có tác dụng gì",
    "trong câu", "theo văn bản", "theo bạn", "văn bản", "người viết", "nhân vật", "bài thơ", "khổ thơ", "dòng thơ", "trợ từ", "thán từ", "biện pháp tu từ",
    "so sánh", "nhân hoá", "điệp ngữ", "liệt kê", "từ láy", "đồng nghĩa", "đầu câu", "cốt truyện", "đơn tuyến", "đa tuyến", "thơ tự do", "cảm nghĩ", "đoạn văn"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const banKhac = BANKS.filter((b) => b.file === "7-van.js" || b.file === "9-van.js" || /^van8-ck1-/.test(b.id));
  assert.ok(banKhac.some((b) => b.file === "7-van.js") && banKhac.some((b) => b.file === "9-van.js") && banKhac.some((b) => b.id === CK1.pool), "có kho Ngữ văn 7, 9 và kho Ngữ văn 8 cuối kì I");
  const khac = banKhac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.src || ""} ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 7, 9, kho Ngữ văn 8 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 cuối kì I");
  const chuKhac = " " + banKhac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuKhac.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 cuối kì I: ${c}`)));
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => { const ps = new Set(d.questions.filter((q) => q.topic === t).map((q) => q.p)); assert.equal(ps.size, M[t][0], t + ": rút trọn " + M[t][0] + " đoạn");
    ps.forEach((x) => assert.equal(d.questions.filter((q) => q.p === x).length, 3, x + ": rút trọn đoạn")); });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "400 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});

/* ---------- dò lộ đáp án giữa hai câu hiện cùng lúc ----------
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề. Đáp án
   tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai, bỏ chuỗi 3 từ chung
   ở CUM_CHUNG khi đáp án dài hơn 3 từ), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc
   (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const CUM_CHUNG = new Set([]);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "), c3 = cum(q.o[0]);
    return [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van8-gk2-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(b.p && b.p !== a.p ? [PSG[b.p].title + " " + PSG[b.p].text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q), LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + lo.map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("Con thuyền nhỏ chòng chành giữa dòng"), b = cau("Mặt hồ lấp lánh ánh trăng");
  const gia = Object.assign({}, b, { x: b.x + " Cũng như «" + a.ans[0] + "» là từ láy." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: " + a.ans[0]), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ (địa danh, tên đoạn đọc người soạn viết): gộp thành một từ trước khi so
const GOP = ["Hoa Mận", "Trường Sơn"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách, tên khái niệm của Tri thức
// ngữ văn Bài 6–7): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "ý nào đúng, ý nào sai", "nào dưới đây", "trong câu",
  "có tác dụng gì", "nhằm điều gì", "Dàn ý gợi ý", "Chân dung cuộc sống", "Tin yêu và ước vọng", "Trợ từ", "Thán từ", "Biện pháp tu từ", "Nghĩa của từ ngữ",
  "Lựa chọn cấu trúc câu", "thơ tự do", "cốt truyện đơn tuyến", "cốt truyện đa tuyến", "mạch cảm xúc", "cảm hứng chủ đạo"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), m = Math.max(0, w.length - k + 1), H = new Float64Array(m);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < m; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((c) => " " + boDau(c) + " ").sort((a, b) => b.length - a.length);
// bỏ dấu, bỏ câu trích, thay cụm chung bằng dấu ngăn, gộp tên riêng nhiều chữ thành một từ, gộp nguyên âm (chữ OCR hay đọc sai dấu, nguyên âm)
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((c) => { while (t.includes(c)) t = t.replace(c, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
// chuỗi k từ (không qua dấu ngăn), ít nhất 5 từ có chữ cái
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-8-tap-1/.test(f)) && SACH.some((f) => /ngu-van-8-tap-2/.test(f)), "OnUp-Book có Ngữ văn 8 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- không lặp kho Ngữ văn 8 cuối kì I (như tests/van7-gk2.js): đáp án không trùng đáp án câu nào của kho đó, đề bài không có
   chuỗi 6 từ (chuẩn hoá như bước so sách) trùng đề bài câu nào của kho đó ---------- */
{
  const k1 = [bank(CK1.de1), bank(CK1.de2), bank(CK1.pool)];
  assert.ok(k1.every(Boolean), "có kho Ngữ văn 8 cuối kì I");
  const kho1 = k1[2].questions;
  const ten1 = new Map(kho1.map((q) => [q, "ck1:" + q.src.replace("van8-ck1-", "") + "#" + (kho1.filter((x) => x.src === q.src).indexOf(q) + 1)]));
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const cu = new Map(kho1.map((q) => [dap(q), q]).filter(([k]) => k));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), `đáp án trùng câu ${cu.has(dap(q)) ? ten1.get(cu.get(dap(q))) : ""} của kho cuối kì I: ${ten.get(q)}`));
  const de1k = kho1.map((q) => ({ id: ten1.get(q), s: " " + khongDau(q.q) + " " }));
  const trung = kho.flatMap((q) => [...new Set(chuoi(q.q, 6))].flatMap((c) => traChu.loc(de1k, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I");
}
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van8-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc ("
  + TRUYEN.length + " truyện, " + THO.length + " bài thơ tự do), ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề.");
console.log("VAN8 GK2 OK");
