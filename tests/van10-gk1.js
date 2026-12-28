// Kiểm tra ngân hàng Ngữ văn 10 giữa kì I của Phiên N10-gk1-van (data/banks/10-van.js, van10-gk1-*), theo mẫu tests/van10-ck1.js,
// tests/van12-gk1.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho
// lớp 10 (đoạn “Chung của các phiên lớp 10” của docs/KE-HOACH-NOI-DUNG.md), đúng chữ chủ đề của kho cuối kì I cho Bài 1–2.
// Nguồn ngữ liệu (tra ngày 24/12/2026; chữ nguyên văn khoá bằng mã băm ở bảng BAM: sửa chữ thì đối chiếu lại nguồn rồi mới đổi mã):
// – «Cuốn sách bỏ quên» của Thạch Lam (1938), từ «Thành có cảm tưởng như đã mất…» đến hết truyện, lược một câu ở chỗ […]:
//   vi.wikisource.org, chimviet.free.fr, tiengsonghuong.wordpress.com, isach.info (bốn bản giống nhau từng chữ);
// – «Chùa Hương» của Nguyễn Nhược Pháp (1934), năm khổ: vi.wikisource.org, thivien.net (khác nhau ở chính tả «dải / giải», «giàu / giầu»);
// – «Đà Lạt trăng mờ» của Hàn Mặc Tử: thivien.net (bản Wikisource có lỗi gõ); dị bản «cảnh thực / cảnh thật», «xem trời / xem người»;
// – «Xuân về» của Nguyễn Bính (1937; câu Viết của Đề 2): vi.wikisource.org, thivien.net; dị bản «xun xoe / xum xoe», «nhành non / ngành non»,
//   «dân gian / nhân gian», «nam mô / nam vô»; không câu nào hỏi vào chỗ có dị bản (DI_BAN);
// – hai dòng «Tỳ bà» của Bích Khê (câu lẻ của Đề 1): thivien.net;
// – thơ chữ Hán «Sơn cư thu minh» (Vương Duy; zh.wikisource.org), «Nguyệt», «Xuân hiểu» (Trần Nhân Tông; thivien.net): nguyên văn ở bảng HAN, phiên âm
//   đối chiếu từng chữ với bảng AM, lời dịch nghĩa của người soạn có ý của từng câu (Y);
// – thơ hai-cư người soạn dịch từ nguyên văn: Ba-sô «夏草や兵どもが夢の跡», Bu-sôn «春雨やものがたりゆく蓑と傘», «釣鐘にとまりて眠る胡蝶かな», Si-ki
//   «いくたびも雪の深さを尋ねけり», Ít-sa «雪とけて村いっぱいの子どもかな»;
// – truyện nữ thần Mặt Trời ẩn trong hang đá kể lại theo Kojiki (bản tóm tắt ở nippon.com, bản trích của Đại học Texas); truyện Ma-u-i kể lại theo thần
//   thoại Ma-ô-ri (Te Ara, Wikipedia); «Kiện ở Long cung» phỏng theo «Chuyện đối tụng ở Long cung», tập «Truyền kì mạn lục».
// Đọc lại bằng code: thể ngũ ngôn bát cú của «Sơn cư thu minh» (số câu, số chữ, tiếng 2 và 4 đổi thanh, niêm, đối ở câu 3–4, 5–6 theo bảng DOI), thể thất
// ngôn tuyệt cú của «Nguyệt»; số khổ, số chữ từng dòng của ba bài thơ mới; ba bài hai-cư mỗi bài ba dòng; bốn cặp câu thơ người soạn viết (bảy chữ, tiếng 2,
// 4, 6 ngược thanh, nghĩa trái nhau theo bảng TRAI); thanh điệu của hai dòng thơ Bích Khê; vần ở dòng 1, 2, 4 từng khổ «Chùa Hương» (VAN_THONG); ngôi kể của bốn đoạn truyện (NGOI).
// Rồi CHECKS tính lại đáp án từng câu chấm tự động (mỗi câu khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý); câu tiếng Việt theo bảng
// trong script: nghĩa của yếu tố Hán Việt cùng âm (YEU_TO), nghĩa từ (NGHIA), từ dùng sai và từ đúng (DUNG_SAI), từ dùng đúng bị sửa nhầm (DUNG_DUNG), từ đã có sẵn nghĩa «lại» (TAI), từ ngữ suồng sã
// (SUONG_SA), thành ngữ (THANH_NGU), trật tự cụm danh từ (CUM_DT), thành phần câu (TP), câu sửa giữ đủ tiếng của câu gốc.
// Kiểm tra ma trận (hai chủ đề đọc hiểu theo tên Bài 1, 2, mỗi chủ đề [2, 2, 2]; chủ đề tiếng Việt [6, 4, 2]: mỗi phần 6 câu từ Hán Việt, 6 câu lỗi dùng từ,
// trật tự từ; Viết [0, 0, 1]); mỗi đề cố định đúng hai đoạn đọc 3 câu mức 1-2-3 (một đoạn truyện, một đoạn thơ) và ba câu lẻ mức 1-2-3 mỗi chủ đề đọc hiểu;
// phần câu riêng bốn đoạn; đủ thần thoại, truyền kì, truyện ngắn, thơ hai-cư, thơ Đường luật, thơ mới; Viết chỉ có tự luận, hai kiểu bài Viết của Bài 1–2),
// ngữ liệu (không dùng văn bản đọc, thực hành đọc, bài viết tham khảo của sách; tác giả đã mất trên 50 năm ở MAT; không đơn vị hành chính cũ), note, lịch
// thi, dạng câu (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần
// ba và cộng lại không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử (đúng ma
// trận, trọn đoạn; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề”, dò lộ đáp án giữa mọi cặp câu của kho, lời dặn, và giữa mọi cặp
// câu cùng chủ đề của kho này với kho cuối kì I; so với kho cuối kì I (đáp án, chuỗi 6 từ của đề bài, câu ví dụ, câu văn của đoạn đọc không trùng), với kho
// Ngữ văn 9, 11, 12 và các kho Ngữ văn 10 khác (đề bài không gần trùng); có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào
// trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van10-gk1.js → in VAN10 GK1 OK.
"use strict";
const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const S = { de1: "van10-gk1-de1", de2: "van10-gk1-de2", pool: "van10-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "10-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van10-gk1-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}: ${JSON.stringify(ok)}`); return ok[0]; };
const motLuaChon = (q, re, at) => motLuaChonF(q, (o) => re.test(o), at);
const tf = (q, rules) => q.o.map((o) => { const r = rules.filter(([re]) => re.test(o)); assert.equal(r.length, 1, "mỗi ý khớp đúng một cách tính: " + o); return r[0][1](o); });
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const dem = (s, x) => String(s).split(x).length - 1;
const trich = (s, k) => { const m = [...String(s).matchAll(/«([^»]+)»/g)].map((x) => x[1]); assert.ok(m.length > (k || 0), "thiếu chữ trong «»: " + s); return m[k || 0]; };

/* ---------- chữ nguyên văn: khoá bằng mã băm ---------- */
// phần nguyên văn của đoạn đọc: bỏ lời dẫn trong ngoặc ở đầu, Chú thích, dấu lược […]
const nguyenVan = (id) => doan(id).split("\n").filter((l) => !/^Chú thích/.test(l) && !/^\(/.test(l) && l.trim() !== "[…]").join("\n").replace(/\s*\[…\]/g, "").trim();
const bam = (s) => crypto.createHash("sha256").update(String(s).normalize("NFC").replace(/\s+/g, " ").trim()).digest("hex").slice(0, 16);
const vietXuan = motCau("XUÂN VỀ (Nguyễn Bính, 1937)");
const XUAN_VE = vietXuan.q.slice(vietXuan.q.indexOf("1937)\n") + 6).split("\n\nChú thích:")[0];
const BAM = { "sach-bo-quen": "93bb6175d46d5ec6", "chua-huong": "c1e41a98490437e0", "da-lat-trang-mo": "b6e56151965f13a6", "xuan-ve": "1d5f997a237fedbd" };
[["sach-bo-quen", nguyenVan("sach-bo-quen")], ["chua-huong", nguyenVan("chua-huong")], ["da-lat-trang-mo", nguyenVan("da-lat-trang-mo")], ["xuan-ve", XUAN_VE]].forEach(([id, s]) =>
  assert.equal(bam(s), BAM[id], `${id}: chữ đã đổi so với bản đối chiếu nguồn (đối chiếu lại rồi sửa BAM), mã nay là ${bam(s)}`));
// tác giả đã mất trên 50 năm (năm mất): Thạch Lam, Nguyễn Nhược Pháp, Hàn Mặc Tử, Nguyễn Bính, Bích Khê và các tác giả trung đại
const MAT = { "Thạch Lam": 1942, "Nguyễn Nhược Pháp": 1938, "Hàn Mặc Tử": 1940, "Nguyễn Bính": 1966, "Bích Khê": 1946, "Vương Duy": 761, "Trần Nhân Tông": 1308, "Nguyễn Dữ": 1600, "Si-ki": 1902, "Ít-sa": 1828, "Bu-sôn": 1784, "Ba-sô": 1694 };
Object.entries(MAT).forEach(([t, n]) => { assert.ok(n < 1976, t + " mất trên 50 năm"); assert.ok(kho.some((q) => (q.q + (q.p ? PSG[q.p].title + PSG[q.p].text : "")).includes(t)), "có tác phẩm của " + t); });
// không hỏi vào chỗ có dị bản
const DI_BAN = ["cảnh thực", "giải nghĩa yêu", "xun xoe", "nhành non", "dân gian nghỉ", "miệng nam mô"];
kho.filter((q) => q.type !== "essay").forEach((q) => DI_BAN.forEach((x) => assert.ok(![q.q, q.x].concat(q.o || []).join(" ").includes(x), `${ten.get(q)}: hỏi vào chỗ có dị bản «${x}»`)));

/* ---------- thơ chữ Hán: nguyên văn, âm Hán Việt, thể thơ, lời dịch ---------- */
const HAN = { "son-cu-thu-minh": ["空山新雨後", "天氣晚來秋", "明月松間照", "清泉石上流", "竹喧歸浣女", "蓮動下漁舟", "隨意春芳歇", "王孫自可留"],
  "nguyet": ["半窗燈影滿床書", "露滴秋庭夜氣虛", "睡起砧聲無覓處", "木樨花上月來初"] };
const AM = { "空": "không", "山": "sơn", "新": "tân", "雨": "vũ", "後": "hậu", "天": "thiên", "氣": "khí", "晚": "vãn", "來": "lai", "秋": "thu", "明": "minh", "月": "nguyệt", "松": "tùng", "間": "gian", "照": "chiếu",
  "清": "thanh", "泉": "tuyền", "石": "thạch", "上": "thượng", "流": "lưu", "竹": "trúc", "喧": "huyên", "歸": "quy", "浣": "hoán", "女": "nữ", "蓮": "liên", "動": "động", "下": "há", "漁": "ngư", "舟": "chu",
  "隨": "tuỳ", "意": "ý", "春": "xuân", "芳": "phương", "歇": "yết", "王": "vương", "孫": "tôn", "自": "tự", "可": "khả", "留": "lưu", "半": "bán", "窗": "song", "燈": "đăng", "影": "ảnh", "滿": "mãn", "床": "sàng",
  "書": "thư", "露": "lộ", "滴": "trích", "庭": "đình", "夜": "dạ", "虛": "hư", "睡": "thuỵ", "起": "khởi", "砧": "châm", "聲": "thanh", "無": "vô", "覓": "mịch", "處": "xứ", "木": "mộc", "樨": "tê", "花": "hoa", "初": "sơ" };
const vietNguyet = motCau("Đọc bài thơ «Nguyệt» (Trăng) của Trần Nhân Tông");
const khoi = (s, mo, ket) => { const a = s.indexOf(mo); assert.ok(a >= 0, "có phần " + mo); const b = ket ? s.indexOf(ket, a) : s.length; return s.slice(a + mo.length, b).split("\n").map((l) => l.trim()).filter(Boolean); };
const PHIEN = { "son-cu-thu-minh": khoi(doan("son-cu-thu-minh"), "Phiên âm:", "Dịch nghĩa:"), "nguyet": khoi(vietNguyet.q, "Phiên âm:", "Dịch nghĩa") };
const DICH = { "son-cu-thu-minh": khoi(doan("son-cu-thu-minh"), "Dịch nghĩa:", "Chú thích:"), "nguyet": khoi(vietNguyet.q, "Dịch nghĩa (người soạn):", "Chú thích:") };
Object.entries(HAN).forEach(([id, ls]) => {
  assert.equal(PHIEN[id].length, ls.length, id + ": số câu phiên âm");
  ls.forEach((l, i) => assert.deepEqual(tieng(PHIEN[id][i].toLowerCase()), [...l].map((c) => { assert.ok(AM[c], "chữ Hán chưa có âm: " + c); return AM[c]; }), `${id} câu ${i + 1}: phiên âm khớp nguyên văn`));
  assert.equal(DICH[id].length, ls.length, id + ": mỗi câu thơ một câu dịch nghĩa");
});
// ý của từng câu phải có trong lời dịch nghĩa
const Y = { "son-cu-thu-minh": [["Núi", "mưa"], ["chiều", "thu"], ["Trăng", "rừng thông"], ["Suối", "đá"], ["trúc", "giặt áo", "về"], ["sen", "thuyền chài", "xuôi"], ["mùa xuân", "tàn"], ["vương tôn", "ở lại"]],
  "nguyet": [["đèn", "cửa sổ", "sách", "giường"], ["Sương", "sân thu", "đêm"], ["Tỉnh giấc", "tiếng chày"], ["hoa mộc", "trăng"]] };
Object.entries(Y).forEach(([id, ys]) => ys.forEach((y, i) => y.forEach((x) => assert.ok(DICH[id][i].includes(x), `${id} câu ${i + 1}: lời dịch có ý «${x}»`))));
const thePhien = (id) => { const w = PHIEN[id].map(tieng), c = new Set(w.map((x) => x.length)); assert.equal(c.size, 1); return [[...c][0], w.length]; };
assert.deepEqual(thePhien("son-cu-thu-minh"), [5, 8], "«Sơn cư thu minh»: ngũ ngôn bát cú"); assert.deepEqual(thePhien("nguyet"), [7, 4], "«Nguyệt»: thất ngôn tuyệt cú");
{ // luật: tiếng 2, 4 đổi thanh trong câu; niêm câu 2–3, 4–5, 6–7, 8–1
  const w = PHIEN["son-cu-thu-minh"].map(tieng);
  assert.ok(w.every((x) => thanh(x[1]) !== thanh(x[3])), "luật: tiếng 2 và 4 đổi thanh");
  assert.ok([[1, 2], [3, 4], [5, 6], [7, 0]].every(([a, b]) => thanh(w[a][1]) === thanh(w[b][1])), "niêm");
}
// đối: mỗi cặp đứng cùng vị trí (tiếng thứ mấy) trong hai câu
const viTri = (w, t) => w.findIndex((_, k) => t.every((x, j) => (w[k + j] || "").toLowerCase() === x));
const doiCau = (a, b, cap) => { const wa = tieng(a), wb = tieng(b); return wa.length === wb.length && sum(cap.map(([x]) => tieng(x).length)) === wa.length
  && cap.every(([x, y]) => { const tx = tieng(x.toLowerCase()), ty = tieng(y.toLowerCase()), i = viTri(wa, tx); return i >= 0 && i === viTri(wb, ty) && tx.length === ty.length; }); };
const DOI = { 2: [["minh nguyệt", "thanh tuyền"], ["tùng gian", "thạch thượng"], ["chiếu", "lưu"]], 4: [["trúc huyên", "liên động"], ["quy", "há"], ["hoán nữ", "ngư chu"]] };
const doiSC = (i) => !!DOI[i] && doiCau(PHIEN["son-cu-thu-minh"][i], PHIEN["son-cu-thu-minh"][i + 1], DOI[i]);
assert.ok(doiSC(2) && doiSC(4) && !doiSC(0) && !doiSC(6), "«Sơn cư thu minh»: đối ở câu 3–4 và 5–6");
// «Xuân hiểu» (câu lẻ của Đề 1): 春曉 睡起啟窗扉 不知春已歸 一雙白蝴蝶 拍拍趁花飛; lời dịch nghĩa bốn câu
const XUAN_HIEU = ["Ngủ dậy mở cửa sổ", "Chẳng hay xuân đã về", "một đôi bướm trắng", "bay tới hoa"];

/* ---------- thơ mới, thơ hai-cư ---------- */
const kho4 = (s) => s.split(/\n\s*\n|\n\[…\]\n/).map((k) => k.split("\n").map((l) => l.trim()).filter((l) => l && !/^Chú thích|^\(/.test(l))).filter((k) => k.length);
[["chua-huong", doan("chua-huong"), 5, 5], ["da-lat-trang-mo", doan("da-lat-trang-mo"), 4, 7], ["xuan-ve", XUAN_VE, 4, 7]].forEach(([id, s, soKho, soChu]) => {
  const k = kho4(s); assert.equal(k.length, soKho, `${id}: ${soKho} khổ`); assert.ok(k.every((x) => x.length === 4 && x.every((l) => tieng(l).length === soChu)), `${id}: khổ bốn dòng, mỗi dòng ${soChu} chữ`); });
const haiCu = () => doan("ba-mua").split(/\n\d\.\n|^\d\.\n/).map((b) => b.split("\n").filter((l) => l.trim() && !/^\(|^Chú thích/.test(l))).filter((b) => b.length);
assert.deepEqual(haiCu().map((b) => b.length), [3, 3, 3], "ba bài hai-cư, mỗi bài ba dòng");

// vần của tiếng cuối hai dòng: bỏ dấu thanh, âm đầu; vần thông thường gặp ở thơ mới ghi ở VAN_THONG
const VAN_THONG = [["ơi", "ôi", "ươi"], ["ương", "ông", "ong"], ["ung", "ông", "ong"]];
const vanCua = (l) => tieng(l.toLowerCase()).pop().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC").replace(/^(ngh|ng|nh|gh|gi|kh|ph|th|tr|ch|qu|[bcdđghklmnprstvx])/, "");
const hiepVan = (a, b) => { const x = vanCua(a), y = vanCua(b); return x === y || VAN_THONG.some((v) => v.includes(x) && v.includes(y)); };

/* ---------- đoạn truyện: ngôi kể theo đại từ của người kể ---------- */
const loiKe = (s) => String(s).split("\n").filter((l) => !/^–/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoi = (s) => (/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(loiKe(s)) ? 1 : 3);
const NGOI = { "sach-bo-quen": 3, "hang-da-troi": 3, "kien-long-cung": 3, "ma-u-i": 3 };
Object.entries(NGOI).forEach(([id, n]) => assert.equal(ngoi(doan(id)), n, `đoạn ${id}: người kể ngôi thứ ${n}`));

/* ---------- bảng tiếng Việt ---------- */
// yếu tố Hán Việt cùng âm: từ → nghĩa của yếu tố trong từ ấy
const YEU_TO = {
  "cổ": { "cổ vũ": "cái trống", "cổ điển": "xưa", "cổ truyền": "xưa", "đồ cổ": "xưa" },
  "minh": { "liên minh": "lời thề", "bình minh": "sáng", "thông minh": "sáng", "minh mẫn": "sáng" },
  "mục": { "mục kích": "mắt", "mục đồng": "chăn nuôi", "hoà mục": "thuận hoà", "mục sư": "chăn nuôi" },
  "tân": { "lễ tân": "khách", "tân binh": "mới", "tân sinh viên": "mới" },
  "quan": { "quan sát": "xem", "hải quan": "cửa ải" },
  "viễn": { "viễn thị": "xa", "viễn dương": "xa", "viễn du": "xa" },
};
const NGHIA = { "trường kì": "Kéo dài nhiều năm", "hàn huyên": "Hỏi han, trò chuyện thân tình", "hồi hương": "Trở về quê", "nguyên quán": "Quê gốc của gia đình", "vị tha": "Hết lòng vì người khác" };
const GAN_NGHIA = { "độ lượng": "bao dung" };
const LANH_DOI = { "ẩn dật": true, "ẩn dụ": false, "ẩn hiện": false, "ẩn ý": false };
const DUNG_SAI = { "đề bạt": "đề xuất", "truyền tụng": "truyền thụ", "phản bội": "phản ánh", "sống sót": "sống động" };
const DUNG_DUNG = ["khắc hoạ nhân vật"]; // từ kết hợp dùng đúng: khắc hoạ là vẽ nên cho rõ nét, khắc ghi là nhớ sâu
const TAI = ["tái phát"]; // từ có yếu tố «tái» (một lần nữa): thêm «lại» là thừa
const SUONG_SA = ["ngầu hết sảy", "mê tới đó", "siêu hay", "phê cực", "cày một mạch", "nha.", "là xong luôn"];
const suongSa = (s) => SUONG_SA.some((x) => s.toLowerCase().includes(x));
const THANH_NGU = { "như hai giọt nước": ["giống nhau", true], "chó cắn áo rách": ["rất giàu", false], "ồn như vỡ chợ": ["im phăng phắc", false], "cưỡi ngựa xem hoa": ["cẩn thận", false] }; // hợp với ý của câu hay không
// từ Hán Việt tách yếu tố: nghĩa yếu tố đúng
const TACH = { "hoả xa": ["lửa", "xe"], "cường quốc": ["mạnh", "nước"], "tiền tuyến": ["phía trước", "đường"], "song ca": ["đôi", "hát"] };
// trật tự cụm danh từ: từ chỉ lượng – danh từ – từ nêu đặc điểm – từ để trỏ
const CUM_DT = ["cả ba", "quyển truyện", "cũ", "ấy"];
const cungTieng = (a, b) => tieng(a.toLowerCase()).sort().join(" ") === tieng(b.toLowerCase()).sort().join(" ");
// lỗi lặp: cụm hai tiếng nhắc lại trong một câu (trừ điệp ngữ có dụng ý ở DIEP)
const DIEP = ["còn một"];
const lapCum = (s) => { const w = tieng(s.toLowerCase()), c = w.slice(1).map((x, i) => w[i] + " " + x); return [...new Set(c.filter((x, i) => c.indexOf(x) !== i))]; };
// cặp câu thơ người soạn viết: bảy chữ, tiếng 2, 4, 6 ngược thanh; TRAI: các cặp từ trái nghĩa đứng cùng vị trí
const TRAI = [["đi", "lại"], ["vắng", "vui"]];
const capTho = (o) => boNgoac(o).split(" / ").map((l) => tieng(l.toLowerCase()));
const doiThanh = ([a, b]) => a.length === 7 && b.length === 7 && [1, 3, 5].every((i) => thanh(a[i]) !== thanh(b[i]));
const doiChoi = ([a, b]) => TRAI.every(([x, y]) => a.indexOf(x) >= 0 && a.indexOf(x) === b.indexOf(y));

/* ---------- đáp án tính lại bằng code ---------- */
const dongDich = (i) => DICH["son-cu-thu-minh"][i];
const CHECKS = [
  // Bài 1: truyện
  { has: "điều Thành tự hỏi trong lòng", right: (q) => { q.o.forEach((o) => coTrong("sach-bo-quen", boNgoac(o))); return motLuaChonF(q, (o) => /\?»$/.test(o)); } },
  { has: "Cuốn sách nằm lại trên ghế có vai trò gì", right: (q) => coTrong("sach-bo-quen", "ngộ không phải là thiếu nữ bỏ quên chăng?", "một chút đầm ấm", "Những ý nghĩ ngờ vực đó") && motLuaChon(q, /hiểu được hai cách/) },
  { has: "bốn nhận xét về phần kết truyện", right: (q) => tf(q, [[/chẳng bận lòng đến việc bạn đọc/, () => !/như có mũi kim xuyên thẳng vào tim chàng/.test(doan("sach-bo-quen"))],
    [/^Tia nắng/, () => coTrong("sach-bo-quen", "trong trẻo và mong manh quá như sắp tắt", "cái vui trong lòng chàng cũng trong sáng và mong manh như thế")],
    [/chuyển biến trong lòng/, () => ["buồn nản", "đầm ấm", "ngờ vực", "mơ màng"].every((x) => doan("sach-bo-quen").includes(x))],
    [/đã chán ghét cuốn truyện/, () => !(/khe khẽ khép cuốn sách lại, và ngồi yên lặng như mơ màng/.test(doan("sach-bo-quen")))]]) },
  { has: "kiểu thời gian và nhân vật quen thuộc của thần thoại", right: (q) => motLuaChonF(q, (o) => /^Thuở/.test(o) && /thần/.test(o)) },
  { has: "Chi tiết chiếc ấn nặng lên rồi nhẹ đi", right: (q) => { assert.ok(/xử oan cho người đánh cá/.test(q.q) && /trả lại chiếc thuyền, ấn mới nhẹ như cũ/.test(q.q)); return motLuaChon(q, /^Khát vọng lẽ phải/); } },
  { has: "hai ông cháu bán hoa đêm giáp Tết", right: (q) => motLuaChonF(q, (o) => !/thương/.test(o)) },
  { has: "Điều gì khiến A-ma-tê-ra-xư hé cửa hang", right: (q) => coTrong("hang-da-troi", "cười vang, rung cả thiên giới", "sao các vị lại vui cười?") && motLuaChon(q, /tiếng cười/) },
  { has: "Vị thần ấy thật ra là ai", right: (q) => coTrong("hang-da-troi", "một vị thần còn rực rỡ hơn nàng", "A-ma-tê-ra-xư thấy trong gương một gương mặt chói ngời") && motLuaChon(q, /^Chính nữ thần Mặt Trời/) },
  { has: "Truyện cho ta biết gì về cách người xưa nhìn thế giới", right: (q) => tf(q, [[/^Bờ ruộng, mương nước, nhà dệt/, () => coTrong("hang-da-troi", "phá bờ ruộng, lấp mương nước", "nhà dệt")],
    [/lúa không trổ bông/, () => coTrong("hang-da-troi", "chìm trong bóng tối. Lúa không trổ bông")], [/lúc nào cũng bình thản/, () => !/Vừa giận vừa sợ|lấy làm lạ/.test(doan("hang-da-troi"))],
    [/nhiều vị thần cùng góp sức/, () => ["Thần Trí Tuệ", "U-dư-mê", "Thần Sức Mạnh", "Một vị thần khác"].every((x) => doan("hang-da-troi").includes(x))]]) },
  { has: "Tập «Truyền kì mạn lục» của Nguyễn Dữ", right: (q) => motLuaChonF(q, (o) => /^Văn xuôi/.test(o) && /chữ Hán/.test(o)) },
  { has: "Sự việc nào tạo ra bước ngoặt", right: (q) => { const [a, b, c] = ["không nói với nhau", "cây mít già đổ", "uống chung một bát nước"].map((x) => q.q.indexOf(x)); assert.ok(a > 0 && a < b && b < c, "trước, sau cây mít đổ"); return motLuaChon(q, /^Cây mít già đổ/); } },
  { has: "nghe được giọng nói của hai bà cháu", right: (q) => motLuaChonF(q, (o) => dem(o, "– ") === 2 && /^– Bà ơi/.test(o)) },
  { has: "Ông Trịnh mang theo những gì để làm chứng", right: (q) => coTrong("kien-long-cung", "Nàng mang chiếc trâm của ông Trịnh", "gửi trả chiếc trâm kèm một phong thư", "Ông Trịnh dâng cả hai vật ấy lên Long vương") && motLuaChonF(q, (o) => /trâm/.test(o) && /thư/.test(o)) },
  { has: "Lời viên quan tâu với Long vương", right: (q) => coTrong("kien-long-cung", "Đang cơn giận mà định án thì dễ quá tay", "chỉ giam thần Thuồng luồng vào ngục") && motLuaChon(q, /cơn giận/) },
  { has: "Từng ý sau bàn về truyện «Kiện ở Long cung»", right: (q) => tf(q, [[/ra tay đánh bại thần Thuồng luồng/, () => /Bạch Long hầu[^.]*(đánh|bắt)/.test(doan("kien-long-cung"))],
    [/^Đời vua, tên đất có thật/, () => coTrong("kien-long-cung", "Đời Trần Minh Tông", "Hồng Châu")], [/khác hẳn việc xử kiện của con người/, () => !/kiện|định án|ngục/.test(doan("kien-long-cung"))],
    [/^Cảnh đền đổ, bia gãy/, () => coTrong("kien-long-cung", "đền xưa đổ nát, rêu phủ bia gãy")]]) },
  { has: "mấy anh em Ma-u-i chỉ đi vào ban đêm", right: (q) => coTrong("ma-u-i", "ngày nghỉ, đêm đi, để Mặt Trời khỏi trông thấy") && motLuaChon(q, /không nhìn thấy họ/) },
  { has: "truyện Ma-u-i thuộc nhóm ấy", right: (q) => { coTrong("ma-u-i", "bện thành những sợi dây thật chắc", "giăng thòng lọng", "Từ nay hãy đi thong thả!"); assert.ok(!/cầu xin|lễ vật|sinh ra/.test(doan("ma-u-i"))); return motLuaChon(q, /^Con người bày mưu, chung sức/); } },
  { has: "tiếp nối rõ nhất ước mơ gửi trong hình tượng Ma-u-i", right: (q) => coTrong("ma-u-i", "con người không đủ ánh sáng mà sống", "ngày dài ra cho mọi người làm lụng") && motLuaChon(q, /đèn điện/) },
  // Bài 2: thơ
  { has: "Cặp câu nào dưới đây đối nhau", right: (q) => motLuaChonF(q, (o) => { const c = boNgoac(o).split(" / "); if (c.length !== 2) return false; const i = PHIEN["son-cu-thu-minh"].indexOf(c[0]); assert.ok(i >= 0 && PHIEN["son-cu-thu-minh"][i + 1] === c[1], "hai câu liền nhau của bài: " + o); return doiSC(i); }) },
  { has: "Ở câu 5 và câu 6, nhà thơ làm cách nào", right: (q) => { assert.ok(/^Khóm trúc xôn xao: .*các cô/.test(dongDich(4)) && /^Lá sen lay động: .*thuyền chài/.test(dongDich(5)), "dấu hiệu đứng trước, người đứng sau"); return motLuaChon(q, /^Gợi từ dấu hiệu/); } },
  { has: "Từng nhận định dưới đây về bài «Sơn cư thu minh»", right: (q) => tf(q, [[/trong trẻo, tươi mát/, () => /Trăng sáng/.test(dongDich(2)) && /Suối trong/.test(dongDich(3))],
    [/làm mất vẻ yên tĩnh/, () => !/^Núi vắng/.test(dongDich(0))], [/nóng lòng rời núi/, () => !/vẫn có thể ở lại/.test(dongDich(7))], [/hoà hợp với thiên nhiên/, () => /vẫn có thể ở lại nơi này/.test(dongDich(7))]]) },
  { has: "Đọc bài thơ hai-cư của Ít-sa", right: (q) => { assert.ok(/Tuyết tan rồi,\n.*\ntrẻ con!/.test(q.q)); return motLuaChonF(q, (o) => /trẻ/.test(o) && /mùa đông vừa qua/.test(o)); } },
  { has: "Hai dòng thơ của Bích Khê", right: (q) => { const w = tieng(trich(q.q).replace(" / ", " ")); assert.equal(w.length, 14); assert.ok(/^Mười bốn tiếng/.test(q.x)); return motLuaChon(q, w.every((t) => thanh(t) === "B") ? /^Tiếng nào cũng mang thanh bằng/ : /^$/); } },
  { has: "So sánh hai bài thơ (người soạn dịch nghĩa)", right: (q) => { XUAN_HIEU.forEach((x) => assert.ok(q.q.includes(x), "«Xuân hiểu» có ý " + x)); assert.ok(/quả chuông chùa/.test(q.q) && /bướm/.test(q.q)); return motLuaChon(q, /phút giây nhỏ của thiên nhiên/); } },
  { has: "nhân vật trữ tình của bài thơ «Chùa Hương» là ai", right: (q) => coTrong("chua-huong", "Thiên ký sự của một cô bé ngày xưa", "Cùng thầy me em dậy") && motLuaChon(q, /^Một cô gái nhỏ/) },
  { has: "Bốn dòng thơ bắt đầu bằng «Em đi, chàng theo sau.»", right: (q) => coTrong("chua-huong", "Em đi, chàng theo sau.\nEm không dám đi mau,\nNgại chàng chê hấp tấp,") && motLuaChon(q, /^Đã để ý đến chàng/) },
  { has: "Về câu chữ và giọng điệu của đoạn trích «Chùa Hương»", right: (q) => tf(q, [[/^Các dòng thơ không có vần/, () => !kho4(doan("chua-huong")).every((k) => hiepVan(k[0], k[1]) && hiepVan(k[1], k[3]))], [/^Dòng thơ năm chữ/, () => kho4(doan("chua-huong")).every((k) => k.every((l) => tieng(l).length === 5))],
    [/^Khăn, yếm, áo the, nón quai thao/, () => coTrong("chua-huong", "Khăn nhỏ", "yếm đào", "áo the", "nón quai thao")], [/nhật kí/, () => coTrong("chua-huong", "Viết thế thôi!\nKẻo ai mà xem thấy")]]) },
  { has: "có bốn câu, mỗi câu bảy chữ thuộc thể nào", right: (q) => { const chu7 = { 5: "Ngũ ngôn", 7: "Thất ngôn" }, cau = { 4: "tuyệt cú", 8: "bát cú" }; const [c, l] = thePhien("nguyet"); assert.deepEqual([c, l], [7, 4]); return motLuaChonF(q, (o) => o.startsWith(chu7[c] + " " + cau[l])); } },
  { has: "là đối chọi, tức là hai câu trái ngược nhau về ý", right: (q) => { q.o.forEach((o) => assert.ok(doiThanh(capTho(o)), "cặp câu bảy chữ, tiếng 2, 4, 6 ngược thanh: " + o)); return motLuaChonF(q, (o) => doiChoi(capTho(o))); } },
  { has: "tập viết thơ hai-cư về sân trường buổi sớm", right: (q) => { q.o.forEach((o) => assert.equal(o.split(" / ").length, 3, "ba dòng: " + o)); return motLuaChonF(q, (o) => !/(^|[^\p{L}])(em|bạn|mẹ)([^\p{L}]|$)|!/iu.test(o)); } },
  { has: "Ba bài thơ lần lượt gợi ra những mùa nào", right: (q) => { const mua = haiCu().map((b) => { const s = b.join(" "); return /mùa hè/.test(s) ? "hạ" : /xuân/.test(s) ? "xuân" : /tuyết/.test(s) ? "đông" : "?"; }).join(", "); return motLuaChonF(q, (o) => o.toLowerCase() === mua); } },
  { has: "«áo tơi và ô» trò chuyện với nhau", right: (q) => coTrong("ba-mua", "áo tơi và ô\nvừa đi vừa trò chuyện.") && motLuaChon(q, /^Hai người thong thả sóng bước/) },
  { has: "Đọc lại ba bài thơ về ba mùa", right: (q) => tf(q, [[/giấc mơ đã mất của người xưa/, () => coTrong("ba-mua", "Cỏ mùa hè!\nGiấc mơ của bao chiến binh\nchỉ còn lại thế.")], [/ca ngợi một trận thắng/, () => !/chỉ còn lại thế/.test(doan("ba-mua"))],
    [/hỏi đi hỏi lại/, () => coTrong("ba-mua", "Biết bao nhiêu lần\ntôi cứ hỏi tuyết ngoài kia")], [/gọi thẳng tên cảm xúc/, () => haiCu().every((b) => /buồn|vui|nhớ|thương|sầu|mừng/.test(b.join(" ")))]]) },
  { has: "Hai dòng thơ nào mở đầu giống nhau", right: (q) => motLuaChonF(q, (o) => { const c = boNgoac(o).split(" / "); coTrong("da-lat-trang-mo", c.join("\n")); const [a, b] = c.map((l) => tieng(l.toLowerCase())); return a[0] === b[0] && a[1] === b[1]; }) },
  { has: "Ai hãy làm thinh chớ nói nhiều", right: (q) => coTrong("da-lat-trang-mo", "Ai hãy làm thinh chớ nói nhiều,\nĐể nghe") && motLuaChon(q, /^Mong manh, phải thật yên lặng/) },
  { has: "Nét độc đáo của câu thơ «Dẫu là tiếng vỡ của sao băng…»", right: (q) => coTrong("da-lat-trang-mo", "Không một tiếng gì nghe động chạm,\nDẫu là tiếng vỡ của sao băng…") && motLuaChonF(q, (o) => /âm thanh/.test(o) && /im lặng/.test(o)) },
  // Tiếng Việt: từ Hán Việt
  { has: "Yếu tố «cổ» của từ nào sau đây", right: (q) => motLuaChonF(q, (o) => YEU_TO["cổ"][boNgoac(o)] === "cái trống") },
  { has: "«Cuộc kháng chiến trường kì»", right: (q) => motLuaChonF(q, (o) => o === NGHIA["trường kì"]) },
  { has: "chỉ lối sống lánh đời, tìm về nơi vắng vẻ", right: (q) => { q.o.forEach((o) => assert.ok(boNgoac(o) in LANH_DOI, "từ chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => LANH_DOI[boNgoac(o)]); } },
  { has: "ngồi hàn huyên đến tận khuya", right: (q) => motLuaChonF(q, (o) => o === NGHIA["hàn huyên"]) },
  { has: "Trên bia ở nghĩa trang có khắc dòng", right: (q) => motLuaChon(q, /^Vẻ trang nghiêm, lòng kính trọng/) },
  { has: "nên đoán «hải quan» là «ngắm biển»", right: (q) => { assert.notEqual(YEU_TO["quan"]["hải quan"], YEU_TO["quan"]["quan sát"]); return motLuaChonF(q, (o) => o.includes("«quan» này nghĩa là " + YEU_TO["quan"]["hải quan"])); } },
  { has: "Ba trong bốn từ sau có yếu tố «minh»", right: (q) => { assert.equal(q.o.filter((o) => YEU_TO["minh"][boNgoac(o)] === "sáng").length, 3); return motLuaChonF(q, (o) => YEU_TO["minh"][boNgoac(o)] !== "sáng"); } },
  { has: "do yếu tố «viễn» đem lại", right: (q) => { Object.entries(YEU_TO["viễn"]).forEach(([t, n]) => { assert.equal(n, "xa"); assert.ok(q.q.includes(`«${t}»`)); }); return motLuaChon(q, / xa$/); } },
  { has: "ông Hai quyết định hồi hương", right: (q) => motLuaChonF(q, (o) => o === NGHIA["hồi hương"]) },
  { has: "Từ «độ lượng» trong câu", right: (q) => motLuaChonF(q, (o) => boNgoac(o) === GAN_NGHIA["độ lượng"]) },
  { has: "Muôn tâu bệ hạ, thần xin dâng kế sách giữ thành", right: (q) => motLuaChon(q, /vua tôi bàn việc nước$/) },
  { has: "Bốn bạn đoán nghĩa từ Hán Việt", right: (q) => q.o.map((o) => { const m = /^«([^»]+)» – «([^»]+)»: ([^,]+), «([^»]+)»: ([^.]+)\. Vậy «\1» là [^.]+\.$/iu.exec(o); assert.ok(m && TACH[m[1].toLowerCase()], "lời đoán đúng khuôn, từ có trong bảng: " + o);
    assert.equal(m[1].toLowerCase(), m[2] + " " + m[4], "tách đúng hai yếu tố"); const [a, b] = TACH[m[1].toLowerCase()]; return m[3] === a && m[5] === b; }) },
  { has: "từ nào có «mục» là mắt", right: (q) => motLuaChonF(q, (o) => { assert.ok(YEU_TO["mục"][boNgoac(o)]); return YEU_TO["mục"][boNgoac(o)] === "mắt"; }) },
  { has: "ô «nguyên quán» yêu cầu bạn ghi điều gì", right: (q) => motLuaChonF(q, (o) => o === NGHIA["nguyên quán"]) },
  { has: "«Tân» trong «lễ tân» nghĩa là gì", right: (q) => { assert.equal(YEU_TO["tân"]["lễ tân"], "khách"); assert.equal(YEU_TO["tân"]["tân binh"], "mới"); return motLuaChon(q, /^Khách/); } },
  { has: "Bác Ba sống vị tha", right: (q) => motLuaChonF(q, (o) => o === NGHIA["vị tha"]) },
  { has: "Dùng «xuất huyết» thay cho «chảy máu»", right: (q) => motLuaChonF(q, (o) => /ngành y/.test(o) && /tránh gợi/.test(o)) },
  { has: "Hai đội thi đấu bất phân thắng bại", right: (q) => { assert.ok(/thắng 3 – 0/.test(q.q)); return motLuaChonF(q, (o) => /thắng 3 – 0/.test(o) && !/bất phân thắng bại|không ai thắng ai/.test(o)); } },
  // Tiếng Việt: lỗi dùng từ, lỗi về trật tự từ
  { has: "bệnh cũ của ông không tái phát lại nữa", right: (q) => { assert.ok(TAI.some((t) => q.q.includes(t + " lại")), "từ có «tái» rồi lại thêm «lại»"); return motLuaChon(q, /^«lại»/); } },
  { has: "Câu nào dùng lời nói suồng sã", right: (q) => motLuaChonF(q, suongSa) },
  { has: "Cụm từ nào sắp xếp đúng trật tự thông thường", right: (q) => { q.o.forEach((o) => assert.ok(cungTieng(o, CUM_DT.join(" ")), "các cụm cùng một bộ tiếng: " + o)); return motLuaChonF(q, (o) => o === CUM_DT.join(" ")); } },
  { has: "Lớp tôi đề bạt ý kiến", right: (q) => { assert.ok(q.x.includes(`«${DUNG_SAI["đề bạt"]}»`)); return motLuaChon(q, /^«Đề bạt» dùng cho người được cử giữ chức cao hơn/); } },
  { has: "khen các bạn dọn vườn trường trong giờ chào cờ", right: (q) => motLuaChon(q, /^Các bạn dọn vườn đúng vào giờ chào cờ$/) },
  { has: "Bạn Mai soát lỗi bốn câu", right: (q) => tf(q, [[/phản bội xã hội/, (o) => /dùng từ đúng/.test(o) && !DUNG_SAI["phản bội"]], [/khắc hoạ nhân vật/, (o) => { assert.ok(/thay «khắc hoạ» bằng «khắc ghi»\.$/.test(o)); return !DUNG_DUNG.includes("khắc hoạ nhân vật"); }],
    [/và truyện có cái kết/, (o) => /lặp từ/.test(o) && lapCum(trich(o, 0)).length > 0 && lapCum(trich(o, 1)).length === 0],
    [/giọng trìu mến lúa chín/, (o) => /đặt sai chỗ «lúa chín»/.test(o) && !/cánh đồng lúa chín/.test(trich(o)) && /cánh đồng lúa chín bằng giọng trìu mến/.test(q.x)]]) },
  { has: "Câu nào cố ý lặp từ để nhấn mạnh", right: (q) => { q.o.forEach((o) => assert.ok(lapCum(o).length > 0, "câu nào cũng có cụm lặp: " + o)); return motLuaChonF(q, (o) => lapCum(o).every((c) => DIEP.includes(c))); } },
  { has: "truyền tụng kiến thức cho từng học trò", right: (q) => motLuaChonF(q, (o) => DUNG_SAI[boNgoac(o)] !== undefined) },
  { has: "Cùng một ý, câu nào dưới đây sai trật tự từ", right: (q) => { q.o.forEach((o) => assert.ok(cungTieng(o, q.o[1]), "các câu cùng một bộ tiếng: " + o)); return motLuaChonF(q, (o) => !/đã viết/.test(o)); } },
  { has: "trừ người đang nói, không ai khác biết chuyện", right: (q) => motLuaChon(q, /^Chỉ tôi /) },
  { has: "Chiếc cầu được dựng bởi những người thợ bằng tre", right: (q) => motLuaChon(q, /như thợ làm bằng tre$/) },
  { has: "trở nên sống sót.» có một lỗi trật tự từ và một lỗi dùng từ", right: (q) => motLuaChonF(q, (o) => /bút pháp miêu tả tinh tế, nhà văn làm cho nhân vật/.test(o) && o.includes(DUNG_SAI["sống sót"])) },
  { has: "Muốn khỏi lặp «con đê»", right: (q) => motLuaChonF(q, (o) => / ra đó thả diều/.test(o)) },
  { has: "Câu nào dùng thành ngữ đúng nghĩa", right: (q) => motLuaChonF(q, (o) => { const k = Object.keys(THANH_NGU).filter((t) => o.includes(t)); assert.equal(k.length, 1, "mỗi câu một thành ngữ: " + o); assert.ok(o.includes(THANH_NGU[k[0]][0]), "ý của câu: " + o); return THANH_NGU[k[0]][1]; }) },
  { has: "Ghép các cụm «mẹ», «gửi cho tôi», «một thùng xoài», «từ quê»", right: (q) => { q.o.forEach((o) => assert.ok(cungTieng(o, "từ quê mẹ gửi cho tôi một thùng xoài"), "dùng đủ bốn cụm: " + o)); return motLuaChonF(q, (o) => /mẹ gửi cho tôi một thùng xoài/.test(o)); } },
  { has: "lên đường tìm cha, lớn lên rồi được sinh ra", right: (q) => motLuaChon(q, /không theo đúng thứ tự trước sau$/) },
  { has: "những cây cổ thụ mới trồng còn non xanh mơn mởn", right: (q) => motLuaChon(q, /^«Cổ thụ» chỉ cây to sống lâu năm, trái với «mới trồng»$/) },
  { has: "Bạn Nam mở bài", right: (q) => motLuaChonF(q, (o) => !suongSa(o) && dem(o.toLowerCase(), "truyện ngắn") <= 1) },
];

let n = 0;
kho.filter((q) => q.type !== "essay").forEach((q) => {
  const cs = CHECKS.filter((c) => q.q.includes(c.has));
  assert.equal(cs.length, 1, `${ten.get(q)}: cần khớp đúng một mục kiểm tra, có ${cs.length}`);
  const c = cs[0], at = ten.get(q) + ": " + c.has, want = c.right(q);
  assert.equal(motCau(c.has), q);
  const got = q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) { assert.ok(want.every((w) => typeof w === "boolean"), at + ": chưa tính được ý nào"); assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want)); }
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});
assert.equal(n, CHECKS.length, "mỗi mục kiểm tra khớp một câu");
// chữ trích trong «» ở đề bài, lựa chọn, lời giải của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ); câu thơ ngăn bằng « / »; từ của phiên âm
// không phân biệt hoa thường; chữ người soạn đặt trong «» mà không phải trích ghi ở KHONG_TRICH
const KHONG_TRICH = ["biết đâu", "Để nghe"];
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ").toLowerCase();
  [q.q, q.x].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1 && !KHONG_TRICH.includes(x))
    .forEach((x) => x.split(" / ").forEach((y) => assert.ok(t.includes(y.trim().toLowerCase()), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
});

/* ---------- ma trận, đoạn đọc, chủ đề, câu Viết, note ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const demLv = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// đúng chữ chủ đề của kho cuối kì I cho Bài 1–2 (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho)
const BAI = ["Sức hấp dẫn của truyện kể", "Vẻ đẹp của thơ ca"], TV = "Từ Hán Việt. Lỗi dùng từ, lỗi về trật tự từ";
assert.deepEqual(TOPICS, BAI.concat([TV, "Viết"]), "hai chủ đề đọc hiểu theo tên Bài 1, 2, chủ đề tiếng Việt, rồi Viết");
const K1 = ["van10-ck1-de1", "van10-ck1-de2", "van10-ck1-ngau-nhien"].map(bank);
assert.ok(K1.every(Boolean), "có kho cuối kì I");
TOPICS.forEach((t) => assert.ok(Object.keys(K1[2].pool.matrix).includes(t), "chủ đề không có ở kho cuối kì I: " + t));
assert.deepEqual(Object.values(M), [[2, 2, 2], [2, 2, 2], [6, 4, 2], [0, 0, 1]], "ma trận từng chủ đề");
// hai đề cố định và phần câu riêng đều đúng ma trận: ô nào cũng có gấp ba số câu ô đó rút
const PHAN = [[S.de1, "Đề 1"], [S.de2, "Đề 2"], [S.pool, "phần câu riêng"]].map(([id, at]) => [kho.filter((q) => q.src === id), at]);
PHAN.forEach(([qs, at]) => {
  assert.deepEqual([...new Set(qs.map((q) => q.topic))], TOPICS, `${at}: đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(qs, t, l)), v, `${at}: đúng ma trận ở chủ đề ${t}`));
});
Object.keys(PSG).forEach((id) => {
  const qs = kho.filter((q) => q.p === id);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu mức 1-2-3");
  assert.ok(qs.every((q) => q.topic === qs[0].topic && BAI.includes(q.topic) && q.src === qs[0].src), "đoạn " + id + ": câu cùng một chủ đề đọc hiểu, cùng đề");
});
// mỗi đề cố định hai đoạn đọc (một đoạn truyện, một đoạn thơ) và ba câu lẻ mức 1-2-3 mỗi chủ đề đọc hiểu; phần câu riêng hai đoạn mỗi chủ đề, không câu lẻ
PHAN.forEach(([qs, at], i) => BAI.forEach((t) => {
  const ps = [...new Set(qs.filter((q) => q.topic === t && q.p).map((q) => q.p))], le = qs.filter((q) => q.topic === t && !q.p).map((q) => q.lv);
  assert.equal(ps.length, i < 2 ? 1 : 2, `${at}, ${t}: số đoạn đọc`); assert.deepEqual(le, i < 2 ? [1, 2, 3] : [], `${at}, ${t}: câu lẻ`);
}));
// câu lẻ đọc hiểu: tự có đoạn trích ngắn trong đề bài hay hỏi điều không phụ thuộc đoạn nào
kho.filter((q) => BAI.includes(q.topic) && !q.p).forEach((q) => assert.ok(!/(đoạn trích trên|văn bản trên|bài thơ trên|đoạn kể trên|truyện trên)/.test(q.q), "câu lẻ trỏ tới đoạn đọc: " + ten.get(q)));
// ngữ liệu đủ các thể loại của Bài 1 (thần thoại, truyện truyền kì, truyện ngắn) và Bài 2 (thơ hai-cư, thơ Đường luật, thơ mới)
const loai = (id) => { const tt = PSG[id].title; return /truyện ngắn/.test(tt) ? "truyện ngắn" : /thần thoại/.test(tt) ? "thần thoại" : /truyền kì/.test(tt) ? "truyền kì"
  : /thơ chữ Hán/.test(tt) ? "Đường luật" : /hai-cư/.test(tt) ? "hai-cư" : /Nguyễn Nhược Pháp|Hàn Mặc Tử/.test(tt) ? "thơ mới" : null; };
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t, qs) => [...new Set((qs || kho).filter((q) => q.topic === t && q.p).map((q) => loai(q.p)))].sort().join(", ");
assert.equal(loaiCua(BAI[0]), "thần thoại, truyền kì, truyện ngắn"); assert.equal(loaiCua(BAI[1]), "hai-cư, thơ mới, Đường luật");
// câu lẻ của mỗi đề cố định nói về các thể loại còn lại của bài
const LE = { "truyện ngắn": /truyện ngắn|Đọc đoạn truyện sau \(người soạn viết\)|lời người kể chuyện/, "thần thoại": /thần thoại/, "truyền kì": /[Tt]ruyền kì/, "hai-cư": /hai-cư/, "Đường luật": /Đường luật|đối chọi/, "thơ mới": /Bích Khê/ };
[[0, BAI[0]], [0, BAI[1]], [1, BAI[0]], [1, BAI[1]]].forEach(([i, t]) => { const qs = PHAN[i][0], le = qs.filter((q) => q.topic === t && !q.p), co = Object.keys(LE).filter((l) => le.some((q) => LE[l].test(q.q)));
  assert.equal(new Set(co.concat(loaiCua(t, qs).split(", "))).size >= 3, true, `${PHAN[i][1]}, ${t}: đoạn đọc và câu lẻ đủ ba thể loại, có ${co.concat(loaiCua(t, qs))}`); });
// nguồn ghi ở tên đoạn: đoạn trích ghi tác giả; đoạn kể lại, dịch nghĩa, phỏng theo ghi người soạn
Object.entries(PSG).forEach(([id, x]) => assert.ok(id === "da-lat-trang-mo" ? /thơ Hàn Mặc Tử/.test(x.title) : /người soạn/.test(x.title), id + ": ghi phần của người soạn"));
// không dùng văn bản đọc, thực hành đọc, bài viết tham khảo của sách (Ngữ văn 10 tập một Bài 1–2, Ôn tập học kì I); «Mùa xuân chín» chỉ được nhắc ở dàn ý
// câu Viết về «Xuân về» (gợi ý liên hệ)
const VB_SACH = ["Truyện về các vị thần sáng tạo thế giới", "Thần Trụ Trời", "Thần Sét", "Thần Gió", "Tản Viên", "Tử Văn", "Chữ người tử tù", "Huấn Cao", "Tê-dê", "Quà Giáng sinh", "triêu nhan", "Phu-gi", "cánh quạ",
  "Thu hứng", "Mùa xuân chín", "Tiếng thu", "Mùa xuân xanh", "Ngân Hoa", "Thiên Trường vãn vọng", "Thơ duyên"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q].concat(q.o || [], (q.rubric || []).map((r) => r.c), v === "Mùa xuân chín" && q === vietXuan ? [] : [q.x]).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách: ${v}`)));
// tiếng Việt: mỗi phần 6 câu của Thực hành tiếng Việt Bài 1 (từ Hán Việt) rồi 6 câu của Bài 2 (lỗi dùng từ, lỗi về trật tự từ), mỗi nửa mức 3 – 2 – 1
PHAN.forEach(([qs, at]) => { const tv = qs.filter((q) => q.topic === TV); assert.ok(tv.every((q) => !q.p), at + ": câu tiếng Việt không có đoạn đọc");
  assert.deepEqual(tv.map((q) => q.lv), [1, 1, 1, 2, 2, 3, 1, 1, 1, 2, 2, 3], at + ": 6 câu từ Hán Việt, 6 câu lỗi dùng từ, trật tự từ, mỗi nửa mức 3 – 2 – 1"); });
// chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động
const VAN10 = BANKS.filter((b) => b.file === "10-van.js");
const cauVan10 = VAN10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động trong kho này"));
// câu Viết: chỉ tự luận, tự chấm 4 điểm, hai kiểu bài Viết của Bài 1–2: Đề 1 một truyện, Đề 2 một bài thơ mới, câu riêng một bài thơ Đường luật
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 2) === r.p * 2 && r.p > 0), "điểm từng ý là bội của 0,5 (khi tự chấm có mức “Một phần”)");
  assert.ok(/(khoảng|chừng) 600 chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
const KIEU = [[S.de1, /QUÁN NƯỚC ĐẦU DỐC \(người soạn viết\)/], [S.de2, /XUÂN VỀ \(Nguyễn Bính, 1937\)/], [S.pool, /bài thơ «Nguyệt» \(Trăng\) của Trần Nhân Tông/]];
assert.equal(viet.length, KIEU.length, "ba câu Viết"); KIEU.forEach(([id, re]) => assert.ok(re.test(viet.find((q) => q.src === id).q), `câu Viết của ${id}: ${re}`));
// note (X86, 16/12/2026): phạm vi, nhắc trường kiểm tra cả Bài 3 và trường kiểm tra khác; không số câu từng mức, không «Có lời giải từng câu», không câu về đề chung của Sở
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 10 tập một, Bài 1–2/.test(b.note) && /Trường kiểm tra cả Bài 3 thì ôn thêm đề cuối kì I; trường kiểm tra khác thì xem đề cương\.$/.test(b.note), b.id + ": note ghi phạm vi, nhắc Bài 3, đề cương");
  assert.ok(!/câu mức|Có lời giải|Sở GD&ĐT|ma trận|chủ đề ghi theo/.test(b.note), b.id + ": note không ghi số câu từng mức, lời giải, đề chung của Sở");
});
assert.ok(p.note.length < d1.note.length, "note của đề ngẫu nhiên ngắn");
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "gk1-l10");
  assert.ok(k, "có kì thi gk1-l10");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "gk1-l10 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–2\./.test(k.scope), "phạm vi của gk1-l10 ghi Ngữ văn Bài 1–2");
}
// không viết theo đơn vị hành chính cũ
kho.forEach((q) => assert.ok(!/(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh/u.test([q.q, q.x].concat(q.o || [], q.p ? [PSG[q.p].text] : []).join(" ")), "đơn vị hành chính cũ: " + ten.get(q)));

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.every((q) => ["mc", "tf4", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b|(cách|lựa chọn|phương án) (đầu|cuối)([^\p{L}]|$)/u.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại (mỗi đề và cả kho), hai loại cộng lại không ít hơn một phần sáu
const hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNgan = (qs) => [qs.filter((q) => hon(q, (a, b) => a > b)).length, qs.filter((q) => hon(q, (a, b) => a < b)).length];
const [dai, ngan] = daiNgan(mc);
[[mc, "kho"], ...[S.de1, S.de2, S.pool].map((id) => [mc.filter((q) => q.src === id), id])].forEach(([qs, at]) => {
  const [a, b] = daiNgan(qs);
  assert.ok(a <= qs.length / 3 && b <= qs.length / 3, `${at}: đáp án là lựa chọn dài nhất ở ${a}, ngắn nhất ở ${b}/${qs.length} câu nhiều lựa chọn`);
  assert.ok(a + b >= qs.length / 6, `${at}: đáp án là lựa chọn dài nhất hay ngắn nhất ở dưới một phần sáu (${a + b}/${qs.length}) số câu nhiều lựa chọn`);
});
// nhãn chủ đề hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6)
const khongDau0 = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
mc.forEach((q) => {
  const w = khongDau0(q.topic).split(/[^a-z0-9]+/).filter((x) => x.length > 1), cap = [];
  for (let i = 0; i + 1 < w.length; i++) cap.push(w[i] + " " + w[i + 1]);
  cap.forEach((c) => { const co = q.o.map((o) => " " + khongDau0(o).replace(/[^a-z0-9]+/g, " ") + " ").map((o) => o.includes(" " + c + " ")); assert.ok(!(co[0] && co.filter(Boolean).length === 1), `chỉ đáp án có chữ «${c}» của nhãn chủ đề: ${ten.get(q)}`); });
});
// ba lựa chọn sai cùng mở đầu bằng một chữ mà đáp án đúng không có
mc.forEach((q) => { const dau = (o) => tieng(o.toLowerCase())[0], sai = q.o.slice(1).map(dau); assert.ok(!(new Set(sai).size === 1 && dau(q.o[0]) !== sai[0]), "ba lựa chọn sai cùng mở đầu: " + ten.get(q)); });

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
{
  const deBai = VAN10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 500; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  BAI.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.filter((q) => q.p).map((q) => q.p))];
    assert.equal(ps.length, 2, t + ": hai đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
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
// học sinh đã làm hết mọi đoạn đọc thì câu lẻ đọc hiểu được rút, đúng ma trận, không ghi chú
{
  const hist = (q) => (q.p ? { done: 2, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0, "rút câu lẻ có ghi chú: " + d.notes.join("; "));
    BAI.forEach((t) => assert.ok(d.questions.filter((q) => q.topic === t).every((q) => !q.p), t + ": đã làm hết các đoạn thì rút câu lẻ"));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
}
assert.equal(seen.size, kho.length, "rút thử phải gặp đủ câu của kho");
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 10, 10 câu, đoạn đọc đi trọn (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN10, t, { id: "chu-de", title: t });
  const co = cauVan10.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 10 có ${co} câu`);
  assert.equal(tb.n, Quiz.TOPIC_N, `Ôn chủ đề «${t}»: rút ${Quiz.TOPIC_N} câu`);
  for (let k = 0; k < 40; k++) {
    const d = Quiz.draw(tb);
    assert.equal(d.notes.length, 0, `Ôn chủ đề «${t}»: rút có ghi chú`);
    assert.equal(d.questions.length, tb.n);
    const ps = [...new Set(d.questions.filter((q) => q.p).map((q) => q.p))];
    const motPhan = ps.filter((pp) => d.questions.filter((q) => q.p === pp).length < tb.questions.filter((q) => q.p === pp).length);
    assert.ok(motPhan.length <= 1 && ps.length <= Math.ceil(Quiz.TOPIC_N / 3), `Ôn chủ đề «${t}»: ${ps.length} đoạn, ${motPhan.length} đoạn lấy một phần`);
  }
});

/* ---------- dò lộ đáp án giữa hai câu hiện cùng lúc ----------
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề), lời dặn của ba đề, và mọi cặp câu cùng chủ đề của kho này với kho cuối kì I (đề “Ôn chủ
   đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như
   tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1
   để xem tay; đã xem ở DA_XEM. */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type !== "mc") return [];
  const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " ");
  return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2);
};
const kho1 = K1[2].questions, PSG1 = Object.assign({}, ...K1.map((b) => b.passages || {}));
const ten1 = new Map(["van10-ck1-de1", "van10-ck1-de2", "van10-ck1-ngau-nhien"].flatMap((id) => kho1.filter((q) => q.src === id).map((q, i) => [q, "ck1:" + id.replace("van10-ck1-", "") + "#" + (i + 1)])));
const tenAll = (q) => ten.get(q) || ten1.get(q);
const psgCua = (q) => (q.p ? (/^van10-ck1-/.test(q.src) ? PSG1[q.p] : PSG[q.p]) : null);
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van10-gk1-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const pb = b.loi ? null : psgCua(b);
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(pb && pb !== psgCua(a) ? [pb.title + " " + pb.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, tenAll, LOI_DAN);
const loCK1 = TOPICS.filter((t) => t !== "Viết").flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(kho1.filter((q) => q.topic === t)), tenAll)).filter((s) => /ck1:/.test(s) && !/^ck1:\S+ → ck1:/.test(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + lo.concat(loCK1).map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual(lo.concat(loCK1), DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai, trong kho và với kho cuối kì I
{
  const a = motCau("ngồi hàn huyên đến tận khuya"), b = motCau("Từ «độ lượng» trong câu"), c = kho1.find((q) => /Từ «cần mẫn» trong câu/.test(q.q));
  const gia = (q) => Object.assign({}, q, { x: q.x + " Hai cụ hỏi han, trò chuyện mãi." }), ten2 = (q) => (q === a ? "A" : "B");
  assert.ok(doLo([a, gia(b)], ten2).includes("B → A: hỏi han trò") && doLo([a, gia(c)], ten2).includes("B → A: hỏi han trò"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho cuối kì I cùng môn ---------- */
{
  // đáp án không trùng đáp án câu nào; đề bài câu cùng chủ đề không trùng chuỗi 6 từ; câu ví dụ trong «» không dùng lại
  const dap = (q) => (q.type === "mc" ? goc(q.o[0]) : null), cu = new Set(kho1.map(dap).filter(Boolean));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), "đáp án trùng một câu của kho cuối kì I: " + ten.get(q)));
  const c6 = (s) => { const w = tuDL(s), r = new Set(); for (let i = 0; i + 6 <= w.length; i++) r.add(w.slice(i, i + 6).join(" ")); return r; };
  assert.deepEqual(kho.flatMap((q) => kho1.filter((o) => o.topic === q.topic).flatMap((o) => [...c6(q.q)].filter((x) => c6(o.q).has(x)).map((c) => `${ten.get(q)} ~ ${ten1.get(o)}: ${c}`))), [], "chuỗi 6 từ của đề bài trùng câu cùng chủ đề của kho cuối kì I");
  const vd = (q) => (q.q.match(/«[^»]{12,}»/g) || []).concat(q.o || []).map(goc).filter((s) => s.length >= 12), cuVd = new Set(kho1.flatMap(vd));
  kho.filter((q) => !q.p).forEach((q) => vd(q).forEach((s) => assert.ok(!cuVd.has(s), "câu ví dụ dùng lại của kho cuối kì I: " + ten.get(q))));
  // từ được hỏi nghĩa, hỏi lỗi ở kho cuối kì I không hỏi lại
  ["thanh bạch", "cần mẫn", "khảng khái", "đồng môn", "bàng quan", "tham quan"].forEach((t) => kho.filter((q) => q.topic === TV).forEach((q) => assert.ok(![q.q].concat(q.o || []).join(" ").includes(t), `${ten.get(q)}: hỏi lại từ «${t}» của kho cuối kì I`)));
}

/* ---------- so với kho Ngữ văn 9, 11, 12 và các kho Ngữ văn 10 khác: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|11|12)-van\.js$/.test(b.file) || (b.file === "10-van.js" && !/^van10-gk1-/.test(b.id))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  ["van9-", "van11-", "van12-", "van10-ck1-", "van10-gk2-", "van10-ck2-"].forEach((x) => assert.ok(khac.some((o) => o.id.startsWith(x)), "có kho " + x));
  // gần trùng (Rút ra N25; như tests/van10-ck1.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "người soạn kể lại", "người soạn dịch nghĩa", "dưới đây", "đoạn trích", "đoạn truyện", "đoạn kể", "người viết", "người kể chuyện",
    "nhân vật trữ tình", "từ hán việt", "trật tự từ", "lỗi dùng từ", "thơ hai-cư", "đường luật", "thể thơ", "khoảng 600 chữ", "bài văn"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const khacCap = khac.map((o) => capAm(o.q));
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o, i) => { const d = khacCap[i], chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 11, 12, kho Ngữ văn 10 khác");
  // dòng ghi tên, năm sinh năm mất của tác giả thơ hai-cư không phải câu văn
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).filter((l) => !/^\([^()]* – [^()]*\d{4}\)$/.test(l.trim())).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 11, 12, kho Ngữ văn 10 khác: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Thạch Lam", "Vương Duy", "Bu-sôn", "Ba-sô", "Ít-sa", "Si-ki", "Trần Nhân Tông", "Trần Minh Tông", "Bích Khê", "Nguyễn Dữ", "Truyền kì mạn lục", "Nguyễn Nhược Pháp", "Hàn Mặc Tử", "Nguyễn Bính",
  "A-ma-tê-ra-xư", "Xư-xa-nô-ô", "U-dư-mê", "Ma-u-i", "Ma-ô-ri", "Bạch Long hầu", "Dương thị", "Đà Lạt trăng mờ", "Sơn cư thu minh", "Xuân hiểu", "Lê Thánh Tông"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn Bài 1–2):
// thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "người soạn kể lại", "người soạn dịch nghĩa", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "có tác dụng gì",
  "Sức hấp dẫn của truyện kể", "Vẻ đẹp của thơ ca", "Từ Hán Việt", "Lỗi dùng từ, lỗi về trật tự từ", "nhân vật trữ tình", "thơ hai-cư", "lời người kể chuyện"];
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
  assert.ok(SACH.some((f) => /ngu-van-10-tap-1/.test(f)) && SACH.some((f) => /ngu-van-10-tap-2/.test(f)), "OnUp-Book có Ngữ văn 10 hai tập");
  // Ngữ văn 10 hai tập trước tiên, rồi mọi cuốn
  const doc = (fs2) => " " + fs2.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const nv10 = doc(SACH.filter((f) => /ngu-van-10-tap-/.test(f))), sach = doc(SACH);
  const bao = (k, s) => kho.flatMap((q) => truong(q).flatMap((x) => chuoi(x, k).filter((c) => traChu.co(s, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6, sach))].join("\n"));
  assert.deepEqual([...new Set(bao(8, nv10))], [], "chuỗi 8 từ trùng chữ của Ngữ văn 10");
  assert.deepEqual([...new Set(bao(8, sach))], [], "chuỗi 8 từ trùng chữ của sách");
  // ngữ liệu không có trong sách nào ở OnUp-Book (tìm câu đặc trưng sau khi bỏ dấu)
  const chuSach = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Thành gieo mình xuống ghế", "Minh nguyệt tùng gian chiếu", "Em vấn đầu soi gương", "Hàng thông lấp loáng đứng trong im", "Ngước mắt nhìn giời", "Mộc tê hoa thượng", "Sương lam phơi màu thu", "áo tơi và ô", "Giấc mơ của bao chiến binh"]
    .forEach((c) => assert.ok(!chuSach.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van10-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN10 GK1 OK");
