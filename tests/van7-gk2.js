// Kiểm tra ngân hàng Ngữ văn 7 giữa kì II của Phiên N7-gk2-van (data/banks/7-van.js, van7-gk2-*), theo mẫu tests/van7-ck1.js.
// Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 như mọi kho
// lớp 7 (đoạn “Chung của các phiên lớp 7” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md).
// Chùm câu viết theo lối tục ngữ (đoạn đọc Bài 6, người soạn viết): mỗi câu hai vế cùng số tiếng, tiếng cuối vế đầu hiệp vần với một
// tiếng ở vế sau (vần lưng).
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho): cặp vần, số tiếng, hình ảnh so sánh của câu
// trong chùm câu; thành ngữ (bảng THANH_NGU: nghĩa, cảnh dùng đúng nghĩa; câu có thành ngữ, câu dùng sai nghĩa); nói quá (bảng NOI_QUA:
// cụm phóng đại và điều được nhấn mạnh; NOI_KHOAC); công dụng của dấu chấm lửng (mọi câu của chủ đề: loại dấu tính bằng code theo vị trí
// dấu, dấu phẩy liệt kê, lời nhân vật; ý của phương án theo bảng CONG_DUNG); phép liên kết (từ ngữ nối NOI, đại từ DAI_TU, cụm từ lặp lại
// tính bằng code, thứ tự câu theo từ chỉ trình tự TRINH_TU, chủ ngữ câu trước). Câu tiếng Việt nào cũng phải được tính lại. Chữ trích
// trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) phải có trong đoạn đọc.
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu hai đoạn mỗi đề, đoạn 3 câu mức 1-2-3; Bài 6 có một truyện ngụ ngôn, một chùm
// câu), câu Viết (chỉ tự luận, 4–6 ý chấm, đủ hai kiểu bài Viết của Bài 6–7), dạng câu, lựa chọn (như tests/van7-ck1.js), đề bài không
// trùng câu nào trong file; không gần trùng câu của kho Ngữ văn 6 và kho Ngữ văn 7 cuối kì I, đoạn đọc không dùng lại câu văn nào của hai
// kho đó; không lặp kho cuối kì I (đề bài, chuỗi 6 từ của đề bài, đáp án; như tests/van12-gk2.js); rút thử; dò lộ đáp án giữa mọi cặp
// câu của kho và lời dặn (DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM).
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn (có Ngữ văn 7 hai
// tập) sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng ở GOP thành một từ: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in cả chuỗi
// 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/van7-gk2.js → in VAN7 GK2 OK.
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
const S = { de1: "van7-gk2-de1", de2: "van7-gk2-de2", pool: "van7-gk2-ngau-nhien" };
const CK1 = { de1: "van7-ck1-de1", de2: "van7-ck1-de2", pool: "van7-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, vần ---------- */
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const khongThanh = (t) => t.normalize("NFD").replace(/[\u0300\u0301\u0309\u0303\u0323]/g, "").normalize("NFC").toLowerCase();
// phụ âm đầu (“gi”, “qu” tính là phụ âm đầu) và vần (bỏ dấu thanh, giữ mũ, trăng, móc; bỏ phụ âm đầu), như tests/van7-ck1.js
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0];
const van = (t) => khongThanh(t).replace(PAD, "");

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "7-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note), b.id + ": lớp 7 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
  assert.ok(/Bài 6–7/.test(b.note) && /cả Bài 8 .*ôn thêm/.test(b.note), b.id + ": lời dặn ghi Bài 6–7, nhắc trường kiểm tra cả Bài 8 thì ôn thêm");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
assert.ok(rieng.length >= d1.n + d2.n - 10, "đề ngẫu nhiên có khoảng 50 câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van7-gk2-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
// lịch thi: ba mã gắn vào kì giữa kì II lớp 7, phạm vi Ngữ văn Bài 6–7 (mặc định PO chọn)
{
  const e = EVENTS.find((x) => x.id === "gk2-l7");
  assert.ok(e && e.grades.includes(7), "có kì thi gk2-l7 của khối 7");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "gk2-l7 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–7\./.test(e.scope), "phạm vi Ngữ văn của gk2-l7: Bài 6–7");
}
// không hỏi văn bản cũ «Đường vào trung tâm vũ trụ» (sách in năm 2026 đã thay bằng «Du hành tới tương lai»)
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
kho.forEach((q) => assert.ok(!chu(q).concat(q.p ? [PSG[q.p].title, PSG[q.p].text] : []).some((s) => /trung tâm vũ trụ/i.test(s)), "không hỏi «Đường vào trung tâm vũ trụ»: " + ten.get(q)));

/* ---------- chữ, câu ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const tachCau = (s) => String(s).split(/(?<=[.!?])\s+/).filter(Boolean);
const cauSo = (s) => [...String(s).replace(/\n/g, " ").matchAll(/\((\d)\) ([^(]+?)(?= \(\d\)|$)/g)].map((m) => m[2].trim()); // “(1) … (2) …”
const SO_SANH = /(^|[\s,])(như|tựa|giống)(?=[\s,.]|$)/i;
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };

/* ---------- chùm câu theo lối tục ngữ: hai vế cùng số tiếng, vần lưng ---------- */
const CHUM = Object.keys(PSG).filter((id) => /theo lối tục ngữ/.test(PSG[id].title));
const cauChum = (id) => cauSo(PSG[id].text);
const veCua = (c) => c.replace(/[.!?]$/, "").split(", ");
const vanLung = (c) => { const [a, b] = veCua(c).map(tieng), x = a[a.length - 1].toLowerCase(), y = b.find((t) => van(t) === van(x)); return y ? x + " – " + y.toLowerCase() : null; };
CHUM.forEach((id) => {
  const cs = cauChum(id);
  assert.ok(cs.length >= 3 && cs.join(" ").length + cs.length * 4 >= PSG[id].text.replace(/\n/g, " ").length - 2, id + ": chùm câu chỉ gồm các câu đánh số (1), (2)…");
  cs.forEach((c) => {
    const v = veCua(c);
    assert.equal(v.length, 2, `${id}: «${c}» có hai vế`);
    const [a, b] = v.map(tieng);
    assert.ok(a.length === b.length && a.length >= 3, `${id}: «${c}» hai vế cùng số tiếng (${a.length} – ${b.length})`);
    assert.ok(vanLung(c), `${id}: «${c}» tiếng cuối vế đầu hiệp vần với một tiếng ở vế sau`);
  });
});
// câu hỏi chọn một câu trong chùm: bốn phương án là bốn câu của chùm
const chonCau = (q, re) => { assert.deepEqual([...q.o].sort(), [...cauChum(q.p)].sort(), ten.get(q) + ": phương án là các câu của chùm"); return motCai(q.o.filter((o) => re.test(o)), ten.get(q)); };

/* ---------- bảng tiếng Việt ---------- */
// thành ngữ: y = chữ có trong lời giải nghĩa đúng, dung = dấu hiệu trong câu cho thấy thành ngữ được dùng đúng nghĩa
const THANH_NGU = {
  "cưỡi ngựa xem hoa": {}, "đầu voi đuôi chuột": {}, "nước chảy đá mòn": { y: /[Kk]iên trì/ }, "được voi đòi tiên": { dung: /đòi thêm/ },
  "thuận buồm xuôi gió": { dung: /[Cc]huyến đi|sớm hơn dự kiến/ }, "nước sôi lửa bỏng": { dung: /cấp bách|nguy cấp/ }, "chuột chạy cùng sào": { dung: /cùng đường|bế tắc/ },
  "kề vai sát cánh": {}, "lúng túng như gà mắc tóc": {}, "ăn cháo đá bát": { y: /[Vv]ô ơn/ }, "thắt lưng buộc bụng": { dung: /mất mùa|để dành/ },
  "chín người mười ý": {}, "ngựa quen đường cũ": { y: /thói xấu/ }, "dầm mưa dãi nắng": {}, "nói có sách, mách có chứng": {}, "mừng như bắt được vàng": {},
  "ruột để ngoài da": { y: /[Xx]uề xoà|dễ quên/ }, "lên thác xuống ghềnh": { y: /gian nan|vất vả/ }, "chậm như rùa": { y: /rất chậm/ },
  "mẹ tròn con vuông": { y: /sinh nở/ }, "ba hoa chích choè": { y: /khoe khoang|nói nhiều/, dung: /khoe/ }, "gậy ông đập lưng ông": { y: /hại chính mình/ },
  "vụng chèo khéo chống": { dung: /chối|chống chế/ }, "tai vách mạch rừng": { dung: /nói nhỏ|nghe lén/ }, "một mất một còn": { dung: /quyết liệt|sống còn/ },
  "nửa tin nửa ngờ": { dung: /chưa tin|ngờ vực/ }, "ăn xổi ở thì": { dung: /tạm bợ|trước mắt/ }, "tiền mất tật mang": { dung: /thuốc giả|mua phải/ }
};
const tnTrong = (s) => Object.keys(THANH_NGU).filter((k) => coCum(s, k));
const coTN = (s) => tnTrong(s).length > 0;
const tnHoi = (q) => /[Tt]hành ngữ «([^»]+)»/.exec(q.q)[1];
const nghiaTN = (q) => motCai(q.o.filter((o) => THANH_NGU[tnHoi(q)].y.test(o)), ten.get(q) + ": nghĩa của thành ngữ");
const chonTN = (q, canh) => { q.o.forEach((o) => assert.ok(THANH_NGU[o] && THANH_NGU[o].dung, "phương án ở THANH_NGU (có dung): " + o)); return motCai(q.o.filter((o) => THANH_NGU[o].dung.test(canh)), ten.get(q) + ": thành ngữ hợp cảnh"); };
// nói quá: cụm phóng đại → chữ có trong ý nêu điều được nhấn mạnh; nói khoác: nói sai sự thật để khoe, không phải biện pháp tu từ
const NOI_QUA = {
  "chất cao như núi": /nhiều/, "muốn bay lên tận trời": /vui/, "quả trứng để ngoài sân cũng chín": /nóng gay gắt/, "dài cả cổ": /lâu/,
  "vang dậy cả đất trời": /to/, "rung cả mái tôn": /tiếng cười to/, "ăn hết cả một con voi": /đói/, "cao ngang nóc tủ": /nhiều/,
  "cả một rừng hoa": /nhiều hoa/, "vác được cả quả núi": /khoẻ/, "hai chân như muốn rời ra": /mỏi/, "mòn con mắt": /mong nhớ/,
  "chọc trời": /ấn tượng mạnh về chiều cao/, "thâm như mắt gấu trúc": /phóng to/, "dài như cả năm": /nhớ/, "đông cứng lại thành băng": /rét/,
  "xé toang cả bầu trời": /inh ỏi/
};
const NOI_KHOAC = ["bơi qua sông trong một phút"];
const coNQ = (s) => Object.keys(NOI_QUA).filter((c) => coCum(s, c));
const yNQ = (q) => { const c = motCai([...q.q.matchAll(/«([^»]+)»/g)].flatMap((m) => coNQ(m[1])), ten.get(q) + ": cụm nói quá trong câu trích"); return motCai(q.o.filter((o) => NOI_QUA[c].test(o)), ten.get(q) + ": điều được nhấn mạnh"); };
// dấu chấm lửng: L liệt kê chưa hết (dấu cuối câu, trước đó từ hai dấu phẩy), N lời nói ngập ngừng, bỏ dở (lời nhân vật mở đầu bằng
// “–”), G giãn nhịp để tạo bất ngờ, gây cười (dấu giữa câu kể)
const loaiCL = (s) => {
  const t = String(s).trim();
  if (!t.includes("…")) return null;
  if (/…[.!?]?$/.test(t) && (t.slice(0, t.lastIndexOf("…")).match(/,/g) || []).length >= 2) return "L";
  return /^–/.test(t) ? "N" : "G";
};
const CONG_DUNG = { L: /chưa (kể|nêu|nói) (ra|hết)|chưa hết|còn nhiều|còn .*khác/, N: /ngập ngừng|đứt quãng|bỏ dở|ngắt quãng|lúng túng|ngại|ấp úng/,
  G: /bất ngờ|nhịp|quãng ngừng|gây cười|buồn cười/ };
const yCL = (s) => { const k = Object.keys(CONG_DUNG).filter((x) => CONG_DUNG[x].test(s)); return k.length === 1 ? k[0] : k.length ? "?" : null; };
// liên kết câu
const NOI = ["Tuy vậy", "Vì thế", "Vì vậy", "Trong khi đó", "Đầu tiên", "Sau đó", "Cuối cùng"];
const TRINH_TU = ["Đầu tiên", "Sau đó", "Cuối cùng"];
const DAI_TU = ["nó", "chúng", "họ", "tôi", "mình", "ta"], DAI_TU_THE = ["nó", "chúng", "họ"];
const KHONG_TINH = ["một", "những", "các", "của", "và", "là", "có", "cũng", "đã", "rất", "lại", "thì", "mà", "ở", "trong", "với", "cho", "được", "không", "ấy", "này", "đó", "nào"];
const noiDau = (c) => NOI.find((n) => new RegExp("^" + n + "[ ,]").test(c));
const lapLai = (a, b) => { // cụm từ dài nhất của câu a có lại ở câu b (bỏ cụm chỉ gồm hư từ)
  const w = chuThuong(a).split(" "), B = " " + chuThuong(b) + " ";
  for (let k = w.length; k >= 1; k--) for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.every((x) => KHONG_TINH.includes(x)) && B.includes(" " + c.join(" ") + " ")) return c.join(" "); }
  return "";
};
const lienQuan = (s, truoc) => chuThuong(s).split(" ").some((t) => t.length >= 2 && !KHONG_TINH.includes(t) && truoc.some((x) => coCum(x, t)));
const phepLK = (s) => { const c = tachCau(s), r = new Set(); c.slice(1).forEach((x, k) => { if (lapLai(c[k], x)) r.add("lặp"); if (noiDau(x)) r.add("nối"); if (tieng(x.toLowerCase()).some((t) => DAI_TU_THE.includes(t))) r.add("thế"); }); return r; };
const phepO = (o) => new Set([["lặp", /phép lặp/i], ["nối", /phép nối/i], ["thế", /phép thế/i]].filter(([, re]) => re.test(o)).map(([k]) => k));
const cungTap = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
const chuNgu = (c) => { const w = c.split(" "), i = w.findIndex((x) => ["nằm", "ngồi", "đứng", "là", "có"].includes(x)); return w.slice(0, i).join(" "); };
const LAC_DE = { "vườn rau": /rau|đất|hạt giống|luống|cải|trồng/ }; // chữ về đề tài của đoạn văn có một câu lạc đề
const TRUOC_MUA = /gió|mây đen/; // câu nối “trời tối sầm” với “mưa đổ xuống”

/* ---------- đáp án tính lại bằng code ---------- */
const noiDung = (q, i) => q.a[i]; // ý về nội dung: đọc tay
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const CHECKS = [
  // chùm câu theo lối tục ngữ
  { id: S.de1, has: "Trong câu (1) của chùm câu, cặp tiếng nào hiệp vần", right: (q) => vanLung(cauChum(q.p)[0]) },
  { id: S.de1, has: "Người làm ruộng được khuyên điều gì", right: (q) => { assert.ok(cauChum(q.p).includes(trich(q))); return motCai(q.o.filter((o) => /trước khi mưa/.test(o)), "gặt trước khi mưa"); } },
  { id: S.de1, has: "nhắc cả đội giữ bình tĩnh", right: (q) => chonCau(q, /vội/) },
  { id: S.de2, has: "Câu (1) của chùm câu có những đặc điểm hình thức nào", right: (q) => {
    const c = cauChum(q.p)[0], [a, b] = veCua(c).map(tieng);
    assert.equal(a.length, b.length, "hai vế cân đối");
    return motCai(q.o.filter((o) => /hai vế cân đối/.test(o) && o.includes("«" + vanLung(c) + "»")), "hai vế cân đối, cặp vần"); } },
  { id: S.de2, has: "Hiểu thế nào cho đúng câu", right: (q) => { assert.ok(cauChum(q.p).includes(trich(q))); return null; } },
  { id: S.de2, has: "nhắc Nam đúng nhất", right: (q) => chonCau(q, /[Hh]ứa/) },
  { id: S.pool, has: "đúc kết kinh nghiệm về thời tiết", right: (q) => chonCau(q, /sương|nắng|mưa|gió|mây/i) },
  { id: S.pool, has: "Xét chùm câu về sương nắng, tình người", right: (q) => { const c = cauChum(q.p); return yTf(q, [
    [/khuyên người ta nên ăn thật nhiều cơm/, noiDung],
    [/^Câu \(1\) có cặp tiếng «\S+ – \S+» hiệp vần/, (q2, i) => q2.o[i].includes("«" + vanLung(c[0]) + "»")],
    [/^Câu \(2\) chia hai vế bốn tiếng, cách đặt câu của hai vế giống nhau/, () => { const [a, b] = veCua(c[1]).map(tieng); return a.length === 4 && b.length === 4 && a.filter((t, k) => t.toLowerCase() === b[k].toLowerCase()).length >= 2; }],
    [/^Câu \(4\) không có hình ảnh so sánh/, () => !SO_SANH.test(c[3])]]); } },
  { id: S.pool, has: "Dựa vào câu (4) của chùm câu", right: (q) => { assert.ok(/chào/.test(cauChum(q.p)[3])); return motCai(q.o.filter((o) => /chào/.test(o)), "câu (4) nói về lời chào"); } },
  // thành ngữ
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây có dùng thành ngữ?", right: (q) => motCai(q.o.filter(coTN), "câu có thành ngữ") },
  { id: S.de1, has: "Thành ngữ có trong câu (người soạn viết)", right: (q) => motCai(tnTrong(trich(q)), "thành ngữ trong câu") },
  { id: S.de1, has: "Thành ngữ «nước chảy đá mòn»", right: nghiaTN },
  { id: S.de1, has: "Chọn thành ngữ phù hợp với chỗ trống", right: (q) => chonTN(q, trich(q)) },
  { id: S.de2, has: "Trong các câu (người soạn viết) dưới đây, câu nào có thành ngữ?", right: (q) => motCai(q.o.filter(coTN), "câu có thành ngữ") },
  { id: S.de2, has: "như gà mắc tóc.» có thành ngữ nào", right: (q) => { q.o.forEach((o) => assert.ok(coCum(trich(q), o), "phương án là cụm từ của câu: " + o)); return motCai(q.o.filter((o) => THANH_NGU[o.toLowerCase()]), "thành ngữ"); } },
  { id: S.de2, has: "Thành ngữ «ăn cháo đá bát»", right: nghiaTN },
  { id: S.de2, has: "dùng thành ngữ «thắt lưng buộc bụng» đúng nghĩa", right: (q) => { const k = tnHoi(q); q.o.forEach((o) => assert.ok(coCum(o, k))); return motCai(q.o.filter((o) => THANH_NGU[k].dung.test(o)), "dùng đúng nghĩa"); } },
  { id: S.pool, has: "Dòng nào dưới đây là một thành ngữ?", right: (q) => motCai(q.o.filter((o) => THANH_NGU[o]), "thành ngữ") },
  { id: S.pool, has: "Thành ngữ bốn tiếng mở đầu bằng tiếng", right: (q) => motCai(Object.keys(THANH_NGU).filter((k) => tieng(k).length === 4 && tieng(k)[0] === trich(q) && THANH_NGU[k].y && THANH_NGU[k].y.test(q.q)), "thành ngữ bốn tiếng") },
  { id: S.pool, has: "Câu (người soạn viết) nào dưới đây không có thành ngữ?", right: (q) => motCai(q.o.filter((o) => !coTN(o)), "câu không có thành ngữ") },
  { id: S.pool, has: "Thành ngữ «ruột để ngoài da»", right: nghiaTN },
  { id: S.pool, has: "thành ngữ «lên thác xuống ghềnh»", right: nghiaTN },
  { id: S.pool, has: "Bạn Lan ghi lại bốn nhận xét về thành ngữ", right: (q) => q.o.map((o) => {
    const k = /«([^»]+)»/.exec(o)[1].toLowerCase();
    assert.ok(THANH_NGU[k] && THANH_NGU[k].y, "thành ngữ ở THANH_NGU (có y): " + k);
    return THANH_NGU[k].y.test(o) && (!/so sánh/.test(o) || SO_SANH.test(k)); }) },
  { id: S.pool, has: "Thành ngữ nào nói đúng cách Tâm chống chế", right: (q) => chonTN(q, q.q) },
  { id: S.pool, has: "dùng thành ngữ chưa đúng nghĩa", right: (q) => motCai(q.o.filter((o) => { const k = motCai(tnTrong(o), "một thành ngữ trong câu «" + o + "»"); return !THANH_NGU[k].dung.test(o); }), "câu dùng sai nghĩa") },
  // nói quá
  { id: S.de1, has: "Câu (người soạn viết) nào dưới đây có dùng biện pháp nói quá?", right: (q) => motCai(q.o.filter((o) => coNQ(o).length), "câu nói quá") },
  { id: S.de1, has: "cụm từ nào phóng đại niềm vui", right: (q) => motCai(coNQ(trich(q)), "cụm nói quá") },
  { id: S.de1, has: "quả trứng để ngoài sân cũng chín", right: yNQ },
  { id: S.de2, has: "cố ý phóng đại sự việc để nhấn mạnh", right: (q) => motCai(q.o.filter((o) => coNQ(o).length), "câu nói quá") },
  { id: S.de2, has: "Cụm từ nói quá trong câu (người soạn viết)", right: (q) => motCai(coNQ(trich(q)), "cụm nói quá") },
  { id: S.de2, has: "cười rung cả mái tôn", right: yNQ },
  { id: S.pool, has: "có cách nói phóng đại (nói quá)", right: (q) => motCai(q.o.filter((o) => coNQ(o).length), "câu nói quá") },
  { id: S.pool, has: "Đống quần áo chưa gấp", right: (q) => motCai(coNQ(trich(q)), "cụm nói quá") },
  { id: S.pool, has: "Mỗi ý sau nói về một câu (người soạn viết)", right: (q) => q.o.map((o) => { assert.ok(/có dùng biện pháp nói quá\.$/.test(o)); return coNQ(/«([^»]+)»/.exec(o)[1]).length > 0; }) },
  { id: S.pool, has: "Leo hết hai trăm bậc đá", right: (q) => motCai(coNQ(trich(q)), "cụm nói quá") },
  { id: S.pool, has: "đến mòn con mắt", right: yNQ },
  { id: S.pool, has: "cao chọc trời", right: (q) => { assert.equal(coNQ(trich(q)).length, 0, "câu đem so không nói quá"); return yNQ(q); } },
  { id: S.pool, has: "là nói khoác chứ không phải nói quá", right: (q) => {
    const kh = (o) => NOI_KHOAC.some((c) => coCum(o, c)) && !coNQ(o).length;
    q.o.filter((o) => !kh(o)).forEach((o) => assert.ok(coNQ(o).length, "phương án còn lại là câu nói quá: " + o));
    return motCai(q.o.filter(kh), "câu nói khoác"); } },
  { id: S.pool, has: "thâm như mắt gấu trúc", right: yNQ },
  // mạch lạc và liên kết
  { id: S.pool, has: "từ ngữ nào nối câu sau với câu trước", right: (q) => noiDau(tachCau(trich(q))[1]) },
  { id: S.pool, has: "liên kết với nhau nhờ cụm từ được lặp lại", right: (q) => { const [a, b] = tachCau(trich(q)); return lapLai(a, b); } },
  { id: S.pool, has: "dùng từ ngữ nối để gắn câu thứ hai với câu thứ nhất", right: (q) => motCai(q.o.filter((o) => noiDau(tachCau(o)[1])), "đoạn có từ ngữ nối") },
  { id: S.pool, has: "dùng những cách liên kết câu nào", right: (q) => { const co = phepLK(trich(q)); return motCai(q.o.filter((o) => cungTap(phepO(o), co)), "các phép liên kết: " + [...co].join(", ")); } },
  { id: S.pool, has: "sắp xếp các câu (người soạn viết) sau thành đoạn văn mạch lạc", right: (q) => {
    const c = cauSo(q.q).map((s, i) => ({ n: i + 1, s })), dau = c.filter((x) => !TRINH_TU.some((t) => x.s.startsWith(t)));
    assert.equal(dau.length, 1, "một câu không có từ chỉ trình tự (câu mở đoạn)");
    const sau = c.filter((x) => !dau.includes(x)).sort((a, b) => TRINH_TU.findIndex((t) => a.s.startsWith(t)) - TRINH_TU.findIndex((t) => b.s.startsWith(t)));
    return dau.concat(sau).map((x) => "(" + x.n + ")").join(" – "); } },
  { id: S.pool, has: "được xem là mạch lạc?", right: (q) => { assert.ok(tachCau(trich(q)).every((x) => coCum(x, "bà")), "mọi câu cùng nói về bà"); return motCai(q.o.filter((o) => coCum(o, "bà")), "cùng nói về bà"); } },
  { id: S.pool, has: "vừa giữ mạch văn vừa dùng đại từ để liên kết", right: (q) => motCai(q.o.filter((o) => tieng(o.toLowerCase()).some((t) => DAI_TU.includes(t))), "câu có đại từ") },
  { id: S.pool, has: "nhắc lại một tên gọi quá nhiều lần", right: (q) => {
    const c = tachCau(trich(q)), m = /thay «([^»]+)» ở hai câu sau bằng «([^»]+)», «([^»]+)»/.exec(q.o[0]);
    assert.ok(m && c.length === 3 && c.every((x) => x.includes(m[1])) && chuThuong(m[1]) === lapLai(c[0], c[1]), "tên gọi lặp ở cả ba câu");
    const sua = [c[0], c[1].replace(m[1], m[2]), c[2].replace(m[1], m[3])].join(" ");
    assert.equal(sua.split(m[1]).length - 1, 1, "sửa xong chỉ còn một lần tên gọi"); return null; } },
  { id: S.de1, has: "Câu sau nối ý với câu trước nhờ nhắc lại từ ngữ nào", right: (q) => { const [a, b] = tachCau(trich(q)); return lapLai(a, b); } },
  { id: S.de1, has: "có một câu làm đứt mạch nội dung", right: (q) => {
    assert.deepEqual([...q.o].sort(), cauSo(trich(q)).sort(), "bốn phương án là bốn câu của đoạn");
    return motCai(q.o.filter((o) => !LAC_DE["vườn rau"].test(o)), "câu lạc đề"); } },
  { id: S.de1, has: "thiếu một câu. Chọn câu đặt vào chỗ trống", right: (q) => motCai(q.o.filter((o) => TRUOC_MUA.test(o)), "câu nối hai câu của đoạn") },
  { id: S.de2, has: "đại từ «nó» chỉ đối tượng nào ở câu trước", right: (q) => { const [a, b] = tachCau(trich(q)); assert.ok(coCum(b, "nó")); return chuNgu(a).toLowerCase(); } },
  { id: S.de2, has: "cụm từ «người thợ già ấy» có tác dụng gì", right: (q) => {
    const [a, b] = tachCau(trich(q)), k = /cụm từ «([^»]+)»/.exec(q.q)[1];
    assert.ok(coCum(b, k) && / ấy$/.test(k) && !coCum(a, k), "cụm từ thay thế nằm ở câu sau");
    return motCai(q.o.filter((o) => /^Chỉ chính/.test(o) && coCum(o, chuNgu(a).replace(/ tôi$/, ""))), "phép thế"); } },
  { id: S.de2, has: "Xét đoạn văn (người soạn viết) dưới đây và đánh giá từng nhận xét", right: (q) => { const c = cauSo(trich(q)); return yTf(q, [
    [/mất mạch lạc vì câu \(4\)/, () => !lienQuan(c[3], c.slice(0, 3))],
    [/^Cụm từ «giàn mướp» lặp lại ở câu \(1\) và câu \(2\)/, () => coCum(c[0], "giàn mướp") && coCum(c[1], "giàn mướp")],
    [/^Từ «mướp» ở câu \(4\) là từ đồng nghĩa/, () => !c.slice(0, 3).some((x) => coCum(x, "mướp"))],
    [/^«Vì thế» là từ ngữ nối, giúp câu \(3\) gắn với câu \(2\)/, () => noiDau(c[2]) === "Vì thế"]]); } }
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
// dấu chấm lửng: mọi câu của chủ đề. Câu đúng/sai: loại dấu của câu trích so với công dụng ý đó nêu; câu hỏi công dụng của dấu trong một
// câu trích: phương án nêu đúng công dụng; câu hỏi tìm câu: phương án có loại dấu đề bài hỏi
kho.filter((q) => q.topic === "Dấu chấm lửng").forEach((q) => {
  const at = ten.get(q) + " (dấu chấm lửng)";
  let want;
  if (q.type === "tf4") want = q.o.map((o) => { const m = /^Trong câu «([^»]+)», dấu chấm lửng (.+)$/.exec(o); assert.ok(m && loaiCL(m[1]) && /^[LNG]$/.test(yCL(m[2])), at + ": ý «" + o + "»"); return loaiCL(m[1]) === yCL(m[2]); });
  else {
    const t = [...q.q.matchAll(/«([^»]+)»/g)].map((m) => m[1]).filter((s) => s.includes("…"));
    if (t.length) { assert.equal(t.length, 1, at); const l = loaiCL(t[0]); want = motCai(q.o.filter((o) => yCL(o) === l), at + ": công dụng " + l); }
    else { const l = yCL(q.q); assert.ok(/^[LNG]$/.test(l), at + ": đề bài hỏi một công dụng"); want = motCai(q.o.filter((o) => loaiCL(o) === l), at + ": câu có dấu loại " + l); }
  }
  soDapAn(q, want, at);
  n++; daTinh.add(q);
});
const TV = ["Thành ngữ", "Nói quá", "Mạch lạc và liên kết", "Dấu chấm lửng"];
assert.deepEqual(kho.filter((q) => TV.includes(q.topic) && !daTinh.has(q)).map((q) => ten.get(q)), [], "câu tiếng Việt chưa tính lại đáp án");
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) có trong đoạn đọc (hay tên đoạn đọc)
const NGOAI_DOAN = [];
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.type === "tf4" ? q.o : []).forEach((s) => [...String(s).matchAll(/«([^»]+)»/g)].forEach((m) => {
      // «tây – đầy»: cặp tiếng (vần), mỗi tiếng có trong đoạn; «ây»: vần của một tiếng trong đoạn
      const phan = /^\S+ – \S+$/.test(m[1]) ? m[1].split(" – ") : [m[1]];
      const laVan = (c) => /^\S+$/.test(c) && tieng(PSG[q.p].text).some((t) => van(t) === khongThanh(c) && amDau(t));
      phan.filter((c) => !T.includes(" " + chuThuong(c) + " ") && !laVan(c) && !NGOAI_DOAN.includes(`${ten.get(q)}: «${c}»`)).forEach((c) => thieu.push(`${ten.get(q)}: «${c}»`));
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
assert.deepEqual(docHieu, ["Bài học cuộc sống", "Thế giới viễn tưởng"], "hai chủ đề đọc hiểu theo tên Bài 6, Bài 7");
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
// Bài 6: mỗi đề cố định và phần câu riêng có một truyện ngụ ngôn và một chùm câu theo lối tục ngữ (không dùng câu tục ngữ của sách)
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(doanCua(id, "Bài học cuộc sống").filter((x) => CHUM.includes(x)).length, 1, id + ": Bài 6 có một chùm câu theo lối tục ngữ"));
assert.ok(CHUM.every((x) => kho.some((q) => q.p === x && q.topic === "Bài học cuộc sống")), "chùm câu theo lối tục ngữ chỉ ở Bài 6");
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
Object.values(PSG).forEach((x) => assert.ok(/\(người soạn viết/.test(x.title), "đoạn đọc do người soạn viết: " + x.title));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), sum(viet[0].rubric.map((r) => r.p)), "các câu Viết cùng tổng điểm: " + ten.get(q));
  assert.ok(/^Dàn ý gợi ý/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý gợi ý: " + ten.get(q));
});
// hai kiểu bài Viết của Bài 6–7: nghị luận trình bày ý kiến tán thành; kể lại sự việc có thật liên quan đến một nhân vật lịch sử
const NHAN_VAT_LS = ["Lý Công Uẩn", "Ngô Quyền", "Nguyễn Tất Thành"];
const kieuViet = (q) => (/ý kiến/.test(q.q) && /tán thành|đồng tình/.test(q.q) ? "nghị luận" : /[Kk]ể lại/.test(q.q) && NHAN_VAT_LS.some((x) => q.q.includes(x)) ? "kể lại" : null);
viet.forEach((q) => assert.ok(kieuViet(q), "câu Viết thuộc một trong hai kiểu bài: " + ten.get(q)));
assert.deepEqual([...new Set(viet.map(kieuViet))].sort(), ["kể lại", "nghị luận"], "đủ hai kiểu bài Viết");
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
  const deBai = BANKS.filter((b) => b.file === "7-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 6 (data/banks/6-van.js) và kho Ngữ văn 7 cuối kì I ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của hai kho đó và số cặp chung từ một nửa số cặp của câu ít cặp hơn
   thì báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của hai kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "đúng hay sai", "câu nào dưới đây", "dưới đây", "có tác dụng gì", "trong câu", "theo lối tục ngữ",
    "theo văn bản", "theo bạn", "văn bản", "người viết", "nhân vật", "thành ngữ", "nói quá", "dấu chấm lửng", "liên kết", "mạch lạc"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const banKhac = BANKS.filter((b) => b.file === "6-van.js" || /^van7-ck1-/.test(b.id));
  assert.ok(banKhac.some((b) => b.file === "6-van.js") && banKhac.some((b) => b.id === CK1.pool), "có kho Ngữ văn 6 và kho Ngữ văn 7 cuối kì I");
  const khac = banKhac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.src || ""} ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 6, kho Ngữ văn 7 cuối kì I:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 6 hay kho Ngữ văn 7 cuối kì I");
  const chuKhac = " " + banKhac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuKhac.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 6 hay kho Ngữ văn 7 cuối kì I: ${c}`)));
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
   tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như
   tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì
   in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "); return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van7-gk2-", "") + " lời dặn", loi: b.note }));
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
const DA_XEM = [];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("Thành ngữ bốn tiếng mở đầu bằng tiếng"), b = cau("Dòng nào dưới đây là một thành ngữ?");
  const gia = Object.assign({}, b, { x: b.x + " Người bỏ được thói xấu rồi lại mắc lại thì bị chê là «" + a.ans[0] + "»." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: " + a.ans[0]), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ (tên đoạn đọc người soạn viết, nhân vật, địa danh lịch sử của câu Viết): gộp thành một từ trước khi so
const GOP = ["San Hô", "Sao Mai", "Lý Công Uẩn", "Lý Thái Tổ", "Hoa Lư", "Đại La", "Thăng Long", "Lam Ngọc", "Bình Minh", "Thỏ Xám", "Cánh Cò", "Ngô Quyền",
  "Bạch Đằng", "Lưu Hoằng Tháo", "Nguyễn Tất Thành", "Nhà Rồng", "Hồ Gươm"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách): thay bằng dấu ngăn trước
// khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "nào dưới đây", "trong câu", "có tác dụng gì", "nhằm điều gì", "theo lối tục ngữ", "Dàn ý gợi ý",
  "Bài học cuộc sống", "Thế giới viễn tưởng", "Thành ngữ", "Nói quá", "Mạch lạc và liên kết", "Dấu chấm lửng"];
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
  assert.ok(SACH.some((f) => /ngu-van-7-tap-1/.test(f)) && SACH.some((f) => /ngu-van-7-tap-2/.test(f)), "OnUp-Book có Ngữ văn 7 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- không lặp kho Ngữ văn 7 cuối kì I (như tests/van12-gk2.js): đáp án không trùng đáp án câu nào của kho đó, đề bài không có
   chuỗi 6 từ (chuẩn hoá như bước so sách) trùng đề bài câu nào của kho đó ---------- */
{
  const k1 = [bank(CK1.de1), bank(CK1.de2), bank(CK1.pool)];
  assert.ok(k1.every(Boolean), "có kho Ngữ văn 7 cuối kì I");
  const kho1 = k1[2].questions;
  const ten1 = new Map(kho1.map((q) => [q, "ck1:" + q.src.replace("van7-ck1-", "") + "#" + (kho1.filter((x) => x.src === q.src).indexOf(q) + 1)]));
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const cu = new Map(kho1.map((q) => [dap(q), q]).filter(([k]) => k));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), `đáp án trùng câu ${cu.has(dap(q)) ? ten1.get(cu.get(dap(q))) : ""} của kho cuối kì I: ${ten.get(q)}`));
  const de1k = kho1.map((q) => ({ id: ten1.get(q), s: " " + khongDau(q.q) + " " }));
  const trung = kho.flatMap((q) => [...new Set(chuoi(q.q, 6))].flatMap((c) => traChu.loc(de1k, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I");
}
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van7-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc ("
  + CHUM.length + " chùm câu theo lối tục ngữ), ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề.");
console.log("VAN7 GK2 OK");
