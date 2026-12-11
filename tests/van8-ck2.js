// Kiểm tra ngân hàng Ngữ văn 8 cuối năm của Phiên N8-ck2-van (data/banks/8-van.js, van8-ck2-*), theo mẫu tests/van8-gk2.js,
// tests/van8-ck1.js, tests/van7-ck2.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng);
// ma trận 10 – 8 – 7 như mọi kho lớp 8 (đoạn “Chung của các phiên lớp 8” ở nhóm lớp 8 cuối kì I, mục 7 của docs/KE-HOACH-NOI-DUNG.md).
// Đọc hiểu: ôn Bài 6 (truyện), Bài 7 (thơ tự do) với chữ chủ đề như kho giữa kì II, mỗi đề cố định và phần câu riêng một đoạn; trọng tâm
// Bài 8 (văn bản nghị luận văn học), Bài 9 (văn bản thông tin, văn bản nghị luận về một vấn đề đời sống), mỗi phần hai đoạn; đoạn 3 câu
// mức 1-2-3, văn bản người soạn viết (MACH: mạch sự việc của từng đoạn văn của truyện; thơ tự do đếm tiếng; văn bản nghị luận, thông tin
// đánh số đoạn (1), (2)… liền nhau, câu hỏi chỉ nhắc đoạn có thật).
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho): câu tiếng Việt theo bảng ghi trong script:
// thành phần biệt lập (bietLap: tình thái TINH_THAI, cảm thán CAM_THAN, gọi – đáp, chêm xen trong ngoặc đơn hay giữa hai dấu gạch ngang;
// chức năng CHUC_NANG, độ tin cậy DO_TIN, cảm xúc CAM_XUC), kiểu câu theo mục đích nói (kieuCau: dấu kết thúc, từ nghi vấn, từ cầu khiến,
// từ cảm thán; mục đích thật MUC_DICH), câu phủ định (TU_PD; bác bỏ: BAC_BO). Câu tiếng Việt nào cũng phải được tính lại. Câu đọc hiểu:
// kiểu cốt truyện, ý của câu đúng/sai tính được từ đoạn đọc, chi tiết của câu mức Biết có trong đoạn đọc (CHI_TIET); chữ trích trong «»
// của câu có đoạn đọc có trong đoạn đọc.
// Rồi kiểm tra ma trận, câu Viết (chỉ tự luận, 4–6 ý chấm, cùng tổng điểm, đủ ba kiểu bài Viết của Bài 8–9: phân tích một tác phẩm truyện,
// thuyết minh giải thích một hiện tượng tự nhiên, văn bản kiến nghị), dạng câu (đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn),
// lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn
// duy nhất có chữ của nhãn chủ đề); đề bài không trùng câu nào trong file; không gần trùng câu của kho Ngữ văn 7, Ngữ văn 9 và kho Ngữ văn 8
// cuối kì I, giữa kì II; đoạn đọc không dùng lại câu văn nào của các kho đó; không hỏi văn bản của sách; không lặp kho cuối kì I, giữa kì II
// (đáp án, chuỗi 6 từ của đề bài; như tests/van7-ck2.js); rút thử; dò lộ đáp án giữa mọi cặp câu của kho và lời dặn, giữa câu cùng chủ đề
// của kho này và kho giữa kì II, cuối kì I (đề “Ôn chủ đề” rút chung; DO_LO=1 in ra để xem tay, đã xem ở DA_XEM).
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn (có Ngữ văn 8 hai
// tập) sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng ở GOP thành một từ: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in cả chuỗi
// 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/van8-ck2.js → in VAN8 CK2 OK.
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
const S = { de1: "van8-ck2-de1", de2: "van8-ck2-de2", pool: "van8-ck2-ngau-nhien" };
const GK2 = { de1: "van8-gk2-de1", de2: "van8-gk2-de2", pool: "van8-gk2-ngau-nhien" };
const CK1 = { de1: "van8-ck1-de1", de2: "van8-ck1-de2", pool: "van8-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);
const B6 = "Chân dung cuộc sống", B7 = "Tin yêu và ước vọng", B8 = "Nhà văn và trang viết", B9 = "Hôm nay và ngày mai";
const BL = "Thành phần biệt lập", KC = "Các kiểu câu phân loại theo mục đích nói", PD = "Câu phủ định và câu khẳng định";
const TV = [BL, KC, PD];

/* ---------- tiếng, vần ---------- */
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const khongThanh = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase();
// phụ âm đầu (“gi”, “qu” tính là phụ âm đầu) và vần (bỏ dấu thanh, giữ mũ, trăng, móc; bỏ phụ âm đầu), như tests/van8-gk2.js
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0];
const van = (t) => khongThanh(t).replace(PAD, "");
const dongTho = (text) => String(text).split("\n").map((l) => l.trim()).filter(Boolean);
const khoTho = (text) => String(text).split(/\n\s*\n/).map(dongTho).filter((k) => k.length);

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "8-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note), b.id + ": lớp 8 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
  assert.ok(/Bài 6–9/.test(b.note) && /Bài 10/.test(b.note), b.id + ": lời dặn ghi Bài 6–9, nhắc trường kiểm tra cả Bài 10");
});
[d1, d2].forEach((b) => assert.ok(/trọng tâm Bài 8–9/.test(b.note), b.id + ": lời dặn ghi trọng tâm Bài 8–9"));
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
assert.ok(rieng.length >= d1.n + d2.n - 10, "đề ngẫu nhiên có khoảng 50 câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van8-ck2-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
// lịch thi: ba mã gắn vào kì cuối năm lớp 8, phạm vi Ngữ văn Bài 6–9, trọng tâm Bài 8–9 (mặc định PO chọn, năm nguồn tra lại cùng phạm vi)
{
  const e = EVENTS.find((x) => x.id === "ck2-l8");
  assert.ok(e && e.grades.includes(8), "có kì thi ck2-l8 của khối 8");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "ck2-l8 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–9, trọng tâm Bài 8–9\./.test(e.scope), "phạm vi Ngữ văn của ck2-l8: Bài 6–9, trọng tâm Bài 8–9");
}
// không hỏi văn bản của sách: tên văn bản đọc, thực hành đọc, bài viết tham khảo của Ngữ văn 8 tập hai (mục lục; viết hoa chữ đầu như
// tên văn bản), ví dụ cũ «Bầy chim chìa vôi», các bài thơ thu của Nguyễn Khuyến bàn trong văn bản 1 của Bài 8
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
{
  const SACH_VB = /Mắt sói|Lặng lẽ Sa Pa|Bếp lửa|Chiếc lá cuối cùng|Đồng chí|Lá đỏ|Những ngôi sao xa xôi|tiểu đội xe không kính|chìa vôi|Nhà thơ của quê hương|Đọc văn – cuộc chơi|Xe đêm|Nắng mới|Miền châu thổ|Hành tinh của chúng ta|Xi-át-tơn|Dấu chân sinh thái|Gió lạnh đầu mùa|Bức tranh của em gái|Nguyễn Khuyến|Thu điếu|Thu vịnh|Thu ẩm/;
  kho.forEach((q) => assert.ok(!chu(q).concat(q.p ? [PSG[q.p].title, PSG[q.p].text] : []).some((s) => SACH_VB.test(s)), "không hỏi văn bản của sách: " + ten.get(q)));
}

/* ---------- chữ, câu ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const trichHet = (s) => [...String(s).matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };
const boDauCau = (s) => String(s).replace(/^–\s*/, "").trim();

/* ---------- đoạn đọc: loại văn bản theo tên đoạn ---------- */
const LOAI = { truyen: /\(truyện người soạn viết\)$/, tho: /\(thơ tự do người soạn viết\)$/, nlvh: /\(văn bản nghị luận văn học người soạn viết\)$/,
  thongTin: /\(văn bản thông tin người soạn viết\)$/, nghiLuan: /\(văn bản nghị luận người soạn viết\)$/, phim: /\(văn bản người soạn viết giới thiệu một bộ phim tưởng tượng\)$/ };
const loai = (id) => { const k = Object.keys(LOAI).filter((x) => LOAI[x].test(PSG[id].title)); assert.equal(k.length, 1, "tên đoạn ghi đúng loại văn bản: " + PSG[id].title); return k[0]; };
Object.keys(PSG).forEach(loai);
// truyện (Bài 6): A, B hai mạch (truyện đa tuyến), C đoạn hai mạch gặp nhau; truyện đơn tuyến chỉ có A
const MACH = { "c2-cup": "AAAAA", "c2-qua": "ABABC", "c2-baivan": "AAAA" };
const TRUYEN = Object.keys(PSG).filter((id) => loai(id) === "truyen"), THO = Object.keys(PSG).filter((id) => loai(id) === "tho");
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
assert.ok(TRUYEN.some(daTuyen) && TRUYEN.some((id) => !daTuyen(id)), "có truyện đơn tuyến và truyện đa tuyến");
// thơ tự do: số tiếng các dòng không theo khuôn (từ ba độ dài khác nhau), số dòng các khổ không đều
const tuDo = (kho1) => { const dong = kho1.flat(), n = new Set(dong.map((l) => tieng(l).length)); return n.size >= 3 && (kho1.length < 2 || new Set(kho1.map((k) => k.length)).size >= 2); };
THO.forEach((id) => assert.ok(tuDo(khoTho(PSG[id].text)), id + ": thơ tự do, dòng dài ngắn khác nhau, khổ không đều"));
// văn bản nghị luận, thông tin, giới thiệu phim: các đoạn đánh số (1), (2)… liền nhau; câu hỏi chỉ nhắc đoạn có thật
const doanSo = (id, k) => { const d = doanVan(id)[k - 1]; assert.ok(d && d.startsWith("(" + k + ") "), id + ": có đoạn (" + k + ")"); return d.slice(String(k).length + 3); };
Object.keys(PSG).filter((id) => !["truyen", "tho"].includes(loai(id))).forEach((id) => {
  const dv = doanVan(id);
  assert.ok(dv.length >= 4 && dv.every((x, i) => x.startsWith("(" + (i + 1) + ") ")), id + ": các đoạn đánh số liền nhau");
  kho.filter((q) => q.p === id).forEach((q) => chu(q).forEach((s) => [...s.matchAll(/[Đđ]oạn \((\d+)\)/g)].forEach((m) => assert.ok(+m[1] <= dv.length, ten.get(q) + ": nhắc đoạn (" + m[1] + ") không có"))));
});

/* ---------- bảng tiếng Việt ---------- */
// thành phần biệt lập (Bài 8, tr. 66, 69): nhận ra trong câu ví dụ → [[loại, chữ]]: TT tình thái (từ ngữ ở TINH_THAI đứng đầu câu), CT cảm
// thán (từ ngữ ở CAM_THAN đứng đầu câu, trước dấu phẩy hay dấu chấm than), GD gọi – đáp (lời gọi có «ơi», lời bắt đầu bằng «thưa», «dạ»,
// «vâng», đứng trước dấu phẩy đầu tiên), CX chêm xen (trong ngoặc đơn, hay giữa hai dấu gạch ngang)
const TINH_THAI = ["có vẻ như", "có lẽ", "dường như", "chắc chắn", "hình như", "chắc hẳn"];
const CAM_THAN = ["chao ôi", "than ôi", "trời ơi", "ôi"];
const bietLap = (s) => {
  const t = boDauCau(s), ra = [];
  const tt = TINH_THAI.find((w) => new RegExp("^" + w + "(?=[\\s,])", "i").test(t)); if (tt) ra.push(["TT", tt]);
  const ct = CAM_THAN.find((w) => new RegExp("^" + w + "(?=[,!])", "i").test(t)); if (ct) ra.push(["CT", ct]);
  const gd = /^((?:thưa|dạ|vâng)(?: [^,]+)?|[^,]+ ơi),/i.exec(t); if (gd && !ct) ra.push(["GD", gd[1]]);
  const cx = /\(([^)]+)\)| – ([^–]+) – /.exec(t); if (cx) ra.push(["CX", (cx[1] || cx[2]).trim()]);
  return ra;
};
const coBL = (s, k) => bietLap(s).some(([x]) => x === k);
const TEN_BL = { TT: "tình thái", CT: "cảm thán", GD: "gọi – đáp", CX: "chêm xen" };
// chức năng của từng loại (lựa chọn mở đầu bằng cách nói ấy), độ tin cậy của từ ngữ tình thái, cảm xúc của từ ngữ cảm thán
const CHUC_NANG = { CX: /^(Giới thiệu thêm|Cho biết thêm|Bổ sung)/, CT: /^Bộc lộ/, TT: /chắc chắn|phân vân/, GD: /(^|\s)gọi(\s|$)/ };
const DO_TIN = { "chắc chắn": /hoàn toàn tin/, "có lẽ": /phỏng đoán|chưa chắc/, "dường như": /chưa chắc/, "có vẻ như": /phỏng đoán/ };
const CAM_XUC = { "than ôi": /xót xa|tiếc thương/ };
// kiểu câu theo mục đích nói (Bài 9, tr. 93): dấu kết thúc câu và từ ngữ đặc thù
const TU_CAM = /(^|\s)(ôi|chao|chà|trời ơi|than ôi|biết bao|quá|thật|thế không biết)(?=[\s,.!?]|$)/i;
const TU_KHIEN = /((^|\s)(hãy|đừng|chớ)\s)|(\s(đi|thôi|nào|nhé)[.!]$)/i;
const kieuCau = (s) => { const t = boDauCau(s).trim(); if (/\?$/.test(t)) return "hỏi"; if (/!$/.test(t) && TU_CAM.test(t)) return "cảm"; if (TU_KHIEN.test(t)) return "khiến"; return "kể"; };
// mục đích thật của câu trong tình huống (mượn hình thức của kiểu câu khác): hình thức → lựa chọn đúng mở đầu bằng cách nói ấy
const MUC_DICH = { "Cậu đóng giúp tớ cái cửa sổ được không?": ["hỏi", /^Nhờ/], "Bao giờ mới đến kì nghỉ hè nhỉ?": ["hỏi", /^Bộc lộ/],
  "Con định ngồi đến bao giờ nữa?": ["hỏi", /^Nhắc/], "Ngoài trời đang mưa to lắm đấy.": ["kể", /^Đừng/] };
// câu phủ định (Bài 9, tr. 101): có từ ngữ phủ định; câu phủ định bác bỏ: phản bác một ý kiến (ghi ở BAC_BO, đọc tay theo tình huống)
const TU_PD = ["không phải", "chẳng phải", "đâu phải", "đâu có", "không", "chẳng", "chả", "chưa"];
const phuDinh = (s) => TU_PD.filter((w) => new RegExp("(^|[\\s,–])" + w + "(?=[\\s,.!?]|$)", "i").test(boDauCau(s)));
const laPD = (s) => phuDinh(s).length > 0;
const BAC_BO = new Set(["Không phải đâu, hôm nay vẫn học như mọi ngày mà.", "– Cây bàng chết rồi ư? – Chưa chết, nó đang thay lá thôi.",
  "Đọc sách giấy đâu phải là chuyện lỗi thời!", "Tớ chưa thua đâu, trận đấu còn dài!"]);
BAC_BO.forEach((s) => assert.ok(laPD(s), "câu ở BAC_BO là câu phủ định: " + s));

/* ---------- đáp án tính lại bằng code ---------- */
const noiDung = (q, i) => q.a[i]; // ý về nội dung, cảm xúc: đọc tay
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const kieuLuaChon = (q, s) => motCai(q.o.filter((o) => o.startsWith("Câu " + kieuCau(s) + ",")), "lựa chọn ghi đúng kiểu câu");
const CHECKS = [
  // truyện
  { id: S.de1, has: "Đọc lại truyện «Chiếc cúp giấy»", right: (q) => yTf(q, [
    [/^Lời xin lỗi và lời hứa/, noiDung], [/^Truyện có hai mạch sự việc/, () => daTuyen(q.p)],
    [/^Chi tiết cuối truyện/, () => /Mỗi lần thua một ván/.test(doanVan(q.p).slice(-1)[0])], [/^Người kể chuyện là Bin, xưng «tôi»/, () => / tôi /.test(" " + chuThuong(PSG[q.p].text) + " ")]]) },
  { id: S.de2, has: "Nhận xét nào đúng về cách sắp xếp các sự việc trong truyện «Hai món quà»", right: (q) => { assert.ok(daTuyen(q.p));
    return motCai(q.o.filter((o) => /xen kẽ/.test(o) && /gặp nhau/.test(o)), "hai mạch kể xen kẽ rồi gặp nhau"); } },
  { id: S.de2, has: "Đọc lại truyện «Hai món quà»", right: (q) => yTf(q, [
    [/^Cả hai món quà đều được làm vội/, () => !/lần thứ năm/.test(PSG[q.p].text)], [/^Lời ông bảo đường xa/, noiDung],
    [/^Hai ông cháu đều dồn tâm sức/, () => /lần thứ năm/.test(PSG[q.p].text) && /hết lần này đến lần khác/.test(PSG[q.p].text)], [/^Câu nói của ông ở cuối truyện/, noiDung]]) },
  { id: S.pool, has: "Đọc lại truyện «Bài văn điểm bảy»", right: (q) => yTf(q, [
    [/^Người kể chuyện là cô Thu/, () => !/ tôi /.test(" " + chuThuong(PSG[q.p].text) + " ")], [/^Bài văn viết lại được nộp cho cô/, () => !/không phải để lấy điểm/.test(PSG[q.p].text)],
    [/^Lời phê của cô giúp người kể/, noiDung], [/^Truyện gợi một điều về cách viết/, noiDung]]) },
  // văn bản nghị luận văn học
  { id: S.de1, has: "Xét cách lập luận của văn bản «Con cò trong ca dao»", right: (q) => yTf(q, [
    [/^Các luận điểm đi từ nét quen thuộc nhất/, noiDung], [/^Đoạn \(4\) bổ sung một nét mới/, () => doanSo(q.p, 4).startsWith("Thế nhưng")],
    [/^Người viết chỉ nêu cảm nghĩ, không dẫn câu ca dao nào/, () => !/“[^”]+”/.test(PSG[q.p].text)], [/^Đoạn \(5\) nêu một luận đề mới/, () => !doanSo(q.p, 5).startsWith("Như vậy")]]) },
  { id: S.de2, has: "Xét cách lập luận của văn bản bàn về «Sự tích dưa hấu»", right: (q) => yTf(q, [
    [/^Luận đề được nêu ngay ở đoạn mở đầu/, () => /ngợi ca/.test(doanSo(q.p, 1))], [/^Chi tiết khắc tên lên quả dưa/, () => /khắc tên/.test(doanSo(q.p, 4)) && /thành quả lao động/.test(doanSo(q.p, 4))],
    [/^Người viết chỉ tóm tắt truyện/, () => !/đáng quý nhất|đặc sắc/.test(PSG[q.p].text)], [/^Theo người viết, kết thúc có hậu/, () => /chăm chỉ, kiên trì/.test(doanSo(q.p, 5))]]) },
  { id: S.pool, has: "Xét cách triển khai văn bản «Chàng Bờm khờ hay khôn?»", right: (q) => yTf(q, [
    [/^Đoạn \(2\) nêu một cách hiểu phổ biến/, () => /nhiều người cho rằng Bờm khờ/.test(doanSo(q.p, 2)) && /cái khôn của Bờm/.test(doanSo(q.p, 3))],
    [/^Người viết khẳng định chỉ có một cách hiểu/, () => !/Mỗi cách hiểu một vẻ/.test(PSG[q.p].text)],
    [/^Lí lẽ «Nắm xôi thì nhỏ, nhưng có thật»/, () => doanSo(q.p, 3).includes("Nắm xôi thì nhỏ, nhưng có thật")], [/^Câu «Theo tôi, Bờm không khờ»/, () => doanSo(q.p, 5).startsWith("Theo tôi, Bờm không khờ")]]) },
  { id: S.pool, has: "Vì sao người viết nêu thêm một cách hiểu khác ở đoạn (4)", right: (q) => { assert.ok(/Mỗi cách hiểu một vẻ/.test(doanSo(q.p, 4))); return motCai(q.o.filter((o) => /nhiều cách hiểu/.test(o)), "nhiều cách hiểu"); } },
  // văn bản thông tin, nghị luận về vấn đề đời sống, giới thiệu phim
  { id: S.de1, has: "Ở đoạn (3), người viết bác bỏ ý kiến nào", right: (q) => { assert.ok(/chẳng thay đổi được gì\. Nghĩ như vậy là chưa đúng/.test(doanSo(q.p, 3)));
    return motCai(q.o.filter((o) => /chẳng thay đổi được gì/.test(o)), "ý kiến bị bác bỏ"); } },
  { id: S.de1, has: "Dựa vào văn bản, mỗi việc làm sau của người trồng rau", right: (q) => { const d5 = doanSo(q.p, 5); return yTf(q, [
    [/^Phủ rơm rạ hoặc ni lông/, () => /rơm rạ/.test(d5)], [/^Để trâu bò ở ngoài đồi qua đêm/, () => !/chuồng kín gió/.test(d5)],
    [/^Chờ đến trưa mới ra vườn/, () => !/thiệt hại/.test(PSG[q.p].text)], [/^Tưới nước rửa lớp băng trên lá vào sáng sớm/, () => /tưới nước rửa sạch lớp băng/.test(d5)]]); } },
  { id: S.de2, has: "Một nhóm bạn đang đi học về thì gặp mưa đá", right: (q) => { const d5 = doanSo(q.p, 5); return yTf(q, [
    [/^Đứng nép dưới gốc cây to/, () => !/không trú dưới gốc cây to/.test(d5)], [/^Chạy nhanh vào trú trong một ngôi nhà kiên cố/, () => /trú trong nhà kiên cố/.test(d5)],
    [/^Trú dưới cột điện/, () => !/cột điện/.test(d5)], [/^Khi đã vào trong nhà, đứng tránh xa/, () => /tránh xa cửa kính/.test(d5)]]); } },
  { id: S.de2, has: "câu chữ nào dưới đây là ý kiến đánh giá chủ quan", right: (q) => { q.o.forEach((o) => trichHet(o).forEach((c) => assert.ok(coCum(PSG[q.p].text, c), "trích đúng văn bản: " + c)));
    return motCai(q.o.filter((o) => / nên /.test(" " + chuThuong(o) + " ")), "lời khuyên, đánh giá của người viết"); } },
  { id: S.pool, has: "Trời nồm, bạn Minh định làm những việc sau", right: (q) => { const d4 = doanSo(q.p, 4); return yTf(q, [
    [/^Mở toang cửa/, () => !/đóng kín cửa/.test(d4)], [/^Lau sàn nhà bằng khăn khô/, () => /lau sàn bằng khăn khô/.test(d4)],
    [/^Đóng kín cửa phía đón gió, dùng máy hút ẩm/, () => /đóng kín cửa/.test(d4) && /máy hút ẩm/.test(d4)], [/^Kiểm tra ổ điện/, () => /kiểm tra ổ điện/.test(d4)]]); } },
  { id: S.pool, has: "người viết nhìn nhận ý kiến cho rằng tắt đèn một giờ", right: (q) => { assert.ok(/có phần đúng/.test(doanSo(q.p, 2))); return motCai(q.o.filter((o) => /có phần đúng/.test(o)), "thừa nhận một phần"); } },
  // thành phần biệt lập
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây có thành phần tình thái", right: (q) => motCai(q.o.filter((o) => coBL(o, "TT")), "câu có thành phần tình thái") },
  { id: S.de1, has: "Thưa bác, mẹ cháu đi chợ vẫn chưa về ạ.", right: (q) => bietLap(trich(q)).find(([k]) => k === "GD")[1] },
  { id: S.de1, has: "Phần nằm giữa hai dấu gạch ngang ở câu (người soạn viết)", right: (q) => { const b = bietLap(trich(q)); assert.deepEqual(b.map(([k]) => k), ["CX"]);
    assert.ok(/thợ rèn/.test(b[0][1])); q.o.slice(1).forEach((o) => assert.ok(["CT", "TT", "GD"].some((k) => CHUC_NANG[k].test(o)), "lựa chọn sai là chức năng của loại khác: " + o));
    return motCai(q.o.filter((o) => CHUC_NANG.CX.test(o)), "chức năng của thành phần chêm xen"); } },
  { id: S.de2, has: "Câu (người soạn viết) nào dưới đây có thành phần cảm thán", right: (q) => motCai(q.o.filter((o) => coBL(o, "CT")), "câu có thành phần cảm thán") },
  { id: S.de2, has: "Dường như cơn mưa đã tạnh từ lúc nửa đêm.", right: (q) => { const w = bietLap(trich(q)).find(([k]) => k === "TT")[1]; assert.equal(q.ans[0].toLowerCase(), w); return q.ans[0]; } },
  { id: S.de2, has: "Từ ngữ «chắc chắn» trong câu (người soạn viết)", right: (q) => { const [w, s] = trichHet(q.q); assert.deepEqual(bietLap(s), [["TT", w]]); return motCai(q.o.filter((o) => DO_TIN[w].test(o)), "độ tin cậy"); } },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây có thành phần chêm xen", right: (q) => motCai(q.o.filter((o) => coBL(o, "CX")), "câu có thành phần chêm xen") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây có thành phần gọi – đáp", right: (q) => motCai(q.o.filter((o) => coBL(o, "GD")), "câu có thành phần gọi – đáp") },
  { id: S.pool, has: "Xét thành phần biệt lập trong các câu (người soạn viết) dưới đây", right: (q) => q.o.map((o) => {
    const m = /^Trong câu «([^»]+)», (?:«([^»]+)»|phần giữa hai dấu gạch ngang) là thành phần (tình thái|cảm thán|gọi – đáp|chêm xen)\.$/.exec(o);
    assert.ok(m, "ý viết theo mẫu: " + o);
    const b = bietLap(m[1]), k = Object.keys(TEN_BL).find((x) => TEN_BL[x] === m[3]);
    return m[2] ? b.some(([x, w]) => x === k && w.toLowerCase() === m[2].toLowerCase()) : b.some(([x]) => x === "CX") && k === "CX"; }) },
  { id: S.pool, has: "Thành phần cảm thán «than ôi» trong câu", right: (q) => { const [w, s] = trichHet(q.q); assert.deepEqual(bietLap(s), [["CT", w]]); return motCai(q.o.filter((o) => CAM_XUC[w].test(o)), "cảm xúc"); } },
  { id: S.pool, has: "Phần trong ngoặc đơn ở câu (người soạn viết)", right: (q) => { const b = bietLap(trich(q)); assert.deepEqual(b.map(([k]) => k), ["CX"]);
    q.o.slice(1).forEach((o) => assert.ok(["CT", "TT", "GD"].some((k) => CHUC_NANG[k].test(o)), "lựa chọn sai là chức năng của loại khác: " + o));
    return motCai(q.o.filter((o) => CHUC_NANG.CX.test(o)), "chức năng của thành phần chêm xen"); } },
  // các kiểu câu phân loại theo mục đích nói
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây là câu cảm", right: (q) => motCai(q.o.filter((o) => kieuCau(o) === "cảm"), "câu cảm") },
  { id: S.de2, has: "Câu (người soạn viết) nào dưới đây là câu khiến", right: (q) => motCai(q.o.filter((o) => kieuCau(o) === "khiến"), "câu khiến") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây là câu hỏi", right: (q) => motCai(q.o.filter((o) => kieuCau(o) === "hỏi"), "câu hỏi") },
  { id: S.pool, has: "Sáng nay, cô giáo dẫn cả lớp đi thăm bảo tàng.", right: (q) => kieuLuaChon(q, trich(q)) },
  { id: S.pool, has: "Sao hôm nay trời đẹp thế không biết!", right: (q) => { assert.ok(/(^|\s)sao(\s|$)/i.test(trich(q))); return kieuLuaChon(q, trich(q)); } },
  { id: S.pool, has: "Các con chớ ra sông tắm", right: (q) => { const m = /(^|\s)(hãy|đừng|chớ)\s/i.exec(trich(q)); assert.ok(m && kieuCau(trich(q)) === "khiến"); return m[2]; } },
  { id: S.pool, has: "Xét kiểu câu của các câu (người soạn viết) dưới đây", right: (q) => q.o.map((o) => {
    const m = /^«([^»]+)» là câu (hỏi|khiến|cảm|kể)\.$/.exec(o); assert.ok(m, "ý viết theo mẫu: " + o); return kieuCau(m[1]) === m[2]; }) },
  ...Object.keys(MUC_DICH).map((s) => ({ id: s === "Cậu đóng giúp tớ cái cửa sổ được không?" ? S.de1 : s === "Bao giờ mới đến kì nghỉ hè nhỉ?" ? S.de2 : S.pool, has: s, right: (q) => {
    const [hinh, re] = MUC_DICH[s]; assert.equal(kieuCau(s), hinh, "hình thức của câu: " + s); return motCai(q.o.filter((o) => re.test(o)), "mục đích thật"); } })),
  // câu phủ định và câu khẳng định
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây là câu phủ định?", right: (q) => motCai(q.o.filter(laPD), "câu phủ định") },
  { id: S.de2, has: "Trong các câu (người soạn viết) dưới đây, câu nào là câu khẳng định", right: (q) => motCai(q.o.filter((o) => !laPD(o)), "câu khẳng định") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây là câu khẳng định?", right: (q) => motCai(q.o.filter((o) => !laPD(o)), "câu khẳng định") },
  { id: S.pool, has: "Đêm qua, con mèo nhà tôi chả chịu về.", right: (q) => motCai(phuDinh(trich(q)), "một từ ngữ phủ định") },
  { id: S.pool, has: "Cậu ấy đâu có quên lời hứa", right: (q) => motCai(phuDinh(trich(q)), "một từ ngữ phủ định") },
  { id: S.pool, has: "Câu đáp (người soạn viết) nào dưới đây là câu phủ định bác bỏ", right: (q) => motCai(q.o.filter((o) => laPD(o) && BAC_BO.has(o)), "câu phủ định bác bỏ") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây là câu phủ định miêu tả", right: (q) => motCai(q.o.filter((o) => laPD(o) && !BAC_BO.has(o)), "câu phủ định miêu tả") },
  { id: S.pool, has: "dùng để phản bác ý kiến «Đọc sách giấy đã lỗi thời rồi»", right: (q) => motCai(q.o.filter((o) => laPD(o) && BAC_BO.has(o) && /lỗi thời/.test(o)), "câu phủ định bác bỏ ý kiến") },
  { id: S.pool, has: "Từ ngữ nào dưới đây thường được dùng để tạo câu phủ định", right: (q) => motCai(q.o.filter((o) => TU_PD.includes(o)), "từ ngữ phủ định") },
  { id: S.pool, has: "Mỗi câu (người soạn viết) dưới đây đã được nhận xét đúng chưa", right: (q) => q.o.map((o) => {
    const m = /^«([^»]+)» là câu (phủ định|khẳng định)(?:, vì .+)?\.$/.exec(o); assert.ok(m, "ý viết theo mẫu: " + o); return laPD(m[1]) === (m[2] === "phủ định"); }) },
  { id: S.pool, has: "Xét các câu phủ định, câu khẳng định (người soạn viết) dưới đây", right: (q) => q.o.map((o) => {
    const m = /«([^»]+)»(?:\.)? (?:Câu đáp của Nam )?là câu (phủ định bác bỏ|phủ định|khẳng định)\.$/.exec(o); assert.ok(m, "ý viết theo mẫu: " + o);
    const s = trichHet(o).slice(-1)[0];
    return m[2] === "khẳng định" ? !laPD(s) : m[2] === "phủ định" ? laPD(s) : laPD(s) && BAC_BO.has(s); }) },
];
let n = 0;
const daTinh = new Set();
const soDapAn = (q, want, at) => {
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(String(got).toLowerCase(), String(want).toLowerCase(), at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
};
CHECKS.forEach((c) => {
  const q = cau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  n++; daTinh.add(q);
  if (want !== null) soDapAn(q, want, at);
});
assert.deepEqual(kho.filter((q) => TV.includes(q.topic) && !daTinh.has(q)).map((q) => ten.get(q)), [], "câu tiếng Việt chưa tính lại đáp án");
// câu ví dụ của tiếng Việt: câu nào cũng ghi «người soạn viết»; kiểu câu, phủ định nhận ra được ở mọi lựa chọn của câu trắc nghiệm
kho.filter((q) => TV.includes(q.topic) && !/\(người soạn viết\)/.test(q.q)).forEach((q) => assert.ok(q.q.startsWith("Từ ngữ nào") || /^(Lan nói|Thấy con|Một bạn)/.test(q.q), "câu tiếng Việt ghi ví dụ người soạn viết: " + ten.get(q)));
// chi tiết của câu mức Biết về đoạn đọc: cụm then chốt của đáp án có trong đoạn đọc, không có ở lựa chọn sai
const CHI_TIET = [["Bin đã dùng thứ gì", "vỏ hộp bánh"], ["người viết đang trò chuyện với ai", "hai mươi tuổi"], ["Văn bản «Con cò trong ca dao» bàn về", "hình ảnh con cò"],
  ["thuở nhỏ ta thường đến với truyện cổ tích", "tò mò"], ["sương muối thường hình thành", "lặng gió"], ["ở nhà máy nước", "khử trùng"],
  ["Ông nội đã làm món quà gì", "cây sáo"], ["gió trên đồi cát đã làm gì", "rát mặt"], ["truyện còn ngợi ca điều gì", "ý chí tự lập"],
  ["cóc đã rủ những con vật nào", "cua, ong, cáo, gấu, cọp"], ["mưa đá thường xảy ra", "giao mùa"], ["bộ phim ra mắt khán giả vào dịp nào", "Ngày Đại dương thế giới"],
  ["Cô Thu đã phê", "chưa thấy mẹ em"], ["mồ hôi của bố rơi xuống ruộng", "hạt muối"], ["một con chuột đã đề nghị", "đeo nhạc"],
  ["những người cho rằng Bờm khờ", "nắm xôi"], ["dấu hiệu nào cho biết trời đang nồm", "sàn nhà ướt"], ["Giờ Trái Đất là sự kiện gì", "không cần thiết"]];
CHI_TIET.forEach(([has, c]) => { const q = cau(has); assert.ok(q.lv === 1 && coCum(q.o[0], c) && coCum(PSG[q.p].text, c), `«${c}» có ở đáp án và đoạn đọc: ${has}`); assert.ok(q.o.slice(1).every((o) => !coCum(o, c)), "lựa chọn sai không có " + c); daTinh.add(q); });
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai, lựa chọn) có trong đoạn đọc (hay tên đoạn đọc)
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.o || []).forEach((s) => trichHet(s).forEach((c) => { if (!T.includes(" " + chuThuong(c) + " ")) thieu.push(`${ten.get(q)}: «${c}»`); }));
  });
  assert.deepEqual(thieu, [], "chữ trích không có trong đoạn đọc");
}

/* ---------- ma trận, đoạn đọc, câu Viết ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.deepEqual(TOPICS, [B6, B7, B8, B9].concat(TV, ["Viết"]), "chủ đề: đọc hiểu Bài 6–9, tiếng Việt theo các mục Thực hành tiếng Việt Bài 8–9, Viết cuối cùng");
{
  const g = bank(GK2.pool);
  assert.ok(g && [B6, B7].every((t) => t in g.pool.matrix), "chữ chủ đề ôn Bài 6, Bài 7 như kho giữa kì II");
}
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// đề “Ôn chủ đề”: mỗi chủ đề từ 10 câu chấm tự động trong các đề có sẵn của khối 8, môn Ngữ văn (đếm cả kho cuối kì I, giữa kì II)
{
  const moi = BANKS.filter((b) => b.file === "8-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  TOPICS.filter((t) => t !== "Viết").forEach((t) => { const c = moi.filter((q) => q.topic === t && q.type !== "essay").length; assert.ok(c >= 10, t + ": từ 10 câu chấm tự động (đề “Ôn chủ đề”), có " + c); });
  TV.forEach((t) => assert.ok(kho.filter((q) => q.topic === t).length >= 10, t + ": kho này có từ 10 câu"));
}
// đọc hiểu theo tên bài: ôn Bài 6, 7 mỗi đề cố định và phần câu riêng một đoạn, trọng tâm Bài 8, 9 hai đoạn; đoạn 3 câu mức 1-2-3
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, [B6, B7, B8, B9], "bốn chủ đề đọc hiểu theo tên Bài 6–9");
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
const LOAI_BAI = { [B6]: ["truyen"], [B7]: ["tho"], [B8]: ["nlvh"], [B9]: ["thongTin", "nghiLuan", "phim"] };
docHieu.forEach((t) => {
  const k = [B8, B9].includes(t) ? 2 : 1;
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [k, k, k], `${t}: ma trận [${k}, ${k}, ${k}]`);
  [S.de1, S.de2, S.pool].forEach((id) => {
    const ps = doanCua(id, t);
    assert.equal(ps.length, k, `${id}, ${t}: ${k} đoạn`);
    ps.forEach((x) => { assert.deepEqual(kho.filter((q) => q.p === x).map((q) => q.lv), [1, 2, 3], `${id}, ${x}: đoạn 3 câu mức 1-2-3`);
      assert.ok(LOAI_BAI[t].includes(loai(x)), `${x}: loại văn bản đúng bài của chủ đề ${t}`); });
  });
});
// Bài 9: văn bản giải thích một hiện tượng tự nhiên ở mỗi phần; có văn bản giới thiệu phim và văn bản nghị luận về một vấn đề đời sống
[S.de1, S.de2, S.pool].forEach((id) => assert.ok(doanCua(id, B9).some((x) => loai(x) === "thongTin"), id + ": có văn bản giải thích một hiện tượng tự nhiên"));
assert.ok(["phim", "nghiLuan"].every((k) => Object.keys(PSG).some((x) => loai(x) === k)), "Bài 9 có văn bản giới thiệu phim, văn bản nghị luận về vấn đề đời sống");
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), sum(viet[0].rubric.map((r) => r.p)), "các câu Viết cùng tổng điểm: " + ten.get(q));
  assert.ok(/^Dàn ý gợi ý/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý gợi ý: " + ten.get(q));
});
// ba kiểu bài Viết của Bài 8–9: bài văn phân tích một tác phẩm truyện (truyện người soạn viết trong đề bài), bài văn thuyết minh giải thích
// một hiện tượng tự nhiên, văn bản kiến nghị về một vấn đề của đời sống
const kieuViet = (q) => (/[Pp]hân tích/.test(q.q) && /truyện/.test(q.q) ? "truyện" : /thuyết minh/.test(q.q) && /giải thích hiện tượng/.test(q.q) ? "thuyết minh" : /văn bản kiến nghị/.test(q.q) ? "kiến nghị" : null);
viet.forEach((q) => {
  const k = kieuViet(q);
  assert.ok(k, "câu Viết thuộc một trong ba kiểu bài: " + ten.get(q));
  if (k === "truyện") { const vb = trichHet(q.q).sort((a, b) => b.length - a.length)[0]; assert.ok(/\(người soạn viết\)/.test(q.q) && tieng(vb).length >= 100, "truyện người soạn viết trong đề bài, đủ dài: " + ten.get(q)); }
  if (k === "kiến nghị") assert.ok(q.rubric.some((r) => /quốc hiệu, tiêu ngữ/.test(r.c)) && /Kính gửi/.test(q.x), "văn bản kiến nghị chấm cả thể thức: " + ten.get(q));
});
assert.deepEqual([...new Set(viet.map(kieuViet))].sort(), ["kiến nghị", "thuyết minh", "truyện"], "đủ ba kiểu bài Viết");
assert.notEqual(kieuViet(d1.questions.find((q) => q.topic === "Viết")), kieuViet(d2.questions.find((q) => q.topic === "Viết")), "hai đề cố định khác kiểu bài Viết");

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.some((q) => q.type === "fill") && [d1, d2].every((b) => b.questions.some((q) => q.type === "fill")), "có câu trả lời ngắn (điền) ở mỗi đề cố định");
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

/* ---------- đề bài không trùng câu nào khác trong file (cả kho cuối kì I, giữa kì II) ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "8-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 7, Ngữ văn 9 (data/banks/7-van.js, 9-van.js) và kho Ngữ văn 8 cuối kì I, giữa kì II ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của các kho đó và số cặp chung từ một nửa số cặp của câu ít cặp hơn
   thì báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của các kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "đúng hay sai", "câu nào dưới đây", "dưới đây", "có tác dụng gì",
    "trong câu", "theo văn bản", "theo bạn", "văn bản", "người viết", "nhân vật", "bài thơ", "khổ thơ", "dòng thơ", "cốt truyện", "đơn tuyến", "đa tuyến",
    "thơ tự do", "luận đề", "luận điểm", "lí lẽ", "bằng chứng", "thành phần", "tình thái", "cảm thán", "gọi – đáp", "chêm xen", "câu phủ định", "câu khẳng định",
    "câu hỏi", "câu khiến", "câu cảm", "câu kể", "đoạn văn", "bài văn", "kiến nghị", "thuyết minh"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const banKhac = BANKS.filter((b) => b.file === "7-van.js" || b.file === "9-van.js" || /^van8-(ck1|gk2)-/.test(b.id));
  assert.ok(banKhac.some((b) => b.file === "7-van.js") && banKhac.some((b) => b.file === "9-van.js") && banKhac.some((b) => b.id === CK1.pool) && banKhac.some((b) => b.id === GK2.pool), "có kho Ngữ văn 7, 9 và kho Ngữ văn 8 cuối kì I, giữa kì II");
  const khac = banKhac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.src || ""} ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 7, 9, kho Ngữ văn 8 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 cuối kì I, giữa kì II");
  const chuKhac = " " + banKhac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuKhac.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 cuối kì I, giữa kì II: ${c}`)));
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
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề; cặp câu
   cùng chủ đề của kho này và kho giữa kì II, cuối kì I (đề “Ôn chủ đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án
   từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai, bỏ chuỗi 3 từ chung ở CUM_CHUNG khi đáp án dài hơn 3 từ), như
   tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì
   in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const CUM_CHUNG = new Set([]);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "), c3 = cum(q.o[0]);
    return [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van8-ck2-", "") + " lời dặn", loi: b.note }));
// đoạn đọc của một câu: tìm ở đề gốc của câu (câu của đề ngẫu nhiên kho cũ mang src là mã đề cố định)
const doanCuaCau = (q) => { if (!q.p) return null; const b = bank(q.src); return (b && b.passages && b.passages[q.p]) || PSG[q.p] || null; };
const doLo = (qs, tenCau, notes, cap) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a || (cap && !cap(a, b))) return;
      const ps = b.p && b.p !== a.p ? doanCuaCau(b) : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(ps ? [ps.title + " " + ps.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const khoCuCung = [bank(GK2.pool), bank(CK1.pool)].flatMap((b) => b.questions);
const cuCung = khoCuCung.filter((q) => kho.some((x) => x.topic === q.topic));
const tenCu = new Map(cuCung.map((q) => [q, q.src.replace("van8-", "") + "#" + (khoCuCung.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tenCa = (q) => ten.get(q) || tenCu.get(q);
const lo = doLo(kho, tenCa, LOI_DAN).concat(doLo(kho.concat(cuCung), tenCa, null, (a, b) => a.topic === b.topic && (kho.includes(a) !== kho.includes(b))));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("Đêm qua, con mèo nhà tôi chả chịu về."), b = cau("Cậu ấy đâu có quên lời hứa");
  const gia = Object.assign({}, b, { x: b.x + " Cũng như «" + a.ans[0] + "» là từ ngữ phủ định." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: " + a.ans[0]), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ (địa danh, tên truyện dân gian, tên ngày lễ, tên phim người soạn viết): gộp thành một từ trước khi so
const GOP = ["Hạ Long", "Mai An Tiêm", "Sự tích dưa hấu", "Cóc kiện trời", "Sự tích chú Cuội", "Đeo nhạc cho mèo", "Giờ Trái Đất", "Ngày Đại dương thế giới",
  "Ngày Môi trường thế giới", "Ngày Trái Đất", "Ngày Quốc tế Thiếu nhi", "Khu vườn dưới đáy biển", "Mặt Trời"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách, tên khái niệm của Tri thức
// ngữ văn Bài 6–9): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "đúng hay sai", "ý nào đúng, ý nào sai", "nào dưới đây", "trong câu",
  "có tác dụng gì", "nhằm điều gì", "Dàn ý gợi ý", "Chân dung cuộc sống", "Tin yêu và ước vọng", "Nhà văn và trang viết", "Hôm nay và ngày mai", "Thành phần biệt lập",
  "Các kiểu câu phân loại theo mục đích nói", "Câu phủ định và câu khẳng định", "thành phần tình thái", "thành phần cảm thán", "thành phần gọi – đáp",
  "thành phần chêm xen", "câu phủ định bác bỏ", "câu phủ định miêu tả", "từ ngữ phủ định", "từ cầu khiến", "thơ tự do", "cốt truyện đơn tuyến", "cốt truyện đa tuyến",
  "văn bản nghị luận văn học", "văn bản thông tin", "văn bản kiến nghị", "quốc hiệu, tiêu ngữ"];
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
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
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

/* ---------- không lặp kho Ngữ văn 8 cuối kì I, giữa kì II (như tests/van7-ck2.js): đáp án không trùng đáp án câu nào của hai kho đó,
   đề bài không có chuỗi 6 từ (chuẩn hoá như bước so sách) trùng đề bài câu nào của hai kho đó ---------- */
{
  const cu = [CK1, GK2].map((K) => bank(K.pool));
  assert.ok(cu.every(Boolean), "có kho Ngữ văn 8 cuối kì I, giữa kì II");
  const khoCu = cu.flatMap((b) => b.questions);
  const tenCuoi = new Map(khoCu.map((q) => [q, q.src.replace("van8-", "") + "#" + (khoCu.filter((x) => x.src === q.src).indexOf(q) + 1)]));
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const daCo = new Map(khoCu.map((q) => [dap(q), q]).filter(([k]) => k));
  kho.forEach((q) => assert.ok(!daCo.has(dap(q)), `đáp án trùng câu ${daCo.has(dap(q)) ? tenCuoi.get(daCo.get(dap(q))) : ""} của kho cuối kì I, giữa kì II: ${ten.get(q)}`));
  const deCu = khoCu.map((q) => ({ id: tenCuoi.get(q), s: " " + khongDau(q.q) + " " }));
  const trung = kho.flatMap((q) => [...new Set(chuoi(q.q, 6))].flatMap((c) => traChu.loc(deCu, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I, giữa kì II");
}
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van8-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc ("
  + TRUYEN.length + " truyện, " + THO.length + " bài thơ tự do, " + Object.keys(PSG).filter((x) => loai(x) === "nlvh").length + " văn bản nghị luận văn học), ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề.");
console.log("VAN8 CK2 OK");
