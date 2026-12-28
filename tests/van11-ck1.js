// Kiểm tra ngân hàng Ngữ văn 11 cuối kì I của Phiên N11-ck1-van (data/banks/11-van.js, van11-ck1-*), theo mẫu tests/van10-ck1.js,
// tests/van11-ck2.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của
// kho Ngữ văn lớp 10, 11.
// Nguồn ngữ liệu (tra ngày 22/12/2026; chữ nguyên văn khoá bằng mã băm ở bảng BAM: sửa chữ thì đối chiếu lại nguồn rồi mới đổi mã):
// – «Cô hàng xén» (Thạch Lam): Wikisource, hoatieu.vn; «Mua nhà» (Nam Cao): Wikisource, isach.info (dị bản «đã xong / đã gỡ xong rồi», «con bé / con
//   bé con», câu cuối «mà chẳng thiệt gì đến ai!… / mà chẳng thiệt đến ai?»);
// – «Những bóng người trên sân ga», «Cô lái đò» (Nguyễn Bính): Wikisource, thivien.net; dị bản ở «Sân ga»: hai cô bé / hai cô gái, Hai người bạn
//   cũ / Hai chàng tôi thấy, sân toa / trên toa, chia tay / đưa nhau, về đâu / vì đâu, nhìn / tìm, xiêu xiêu / liêu xiêu (DI_BAN: không hỏi vào đó); chép theo
//   bản in tám khổ, hai trang này có thêm khổ thứ chín «Tôi đã từng chờ những chuyến xe…» (chú thích của đoạn ghi rõ);
// – «Phạm Tải – Ngọc Hoa»: chỉ có một nguồn là thivien.net (bài «Ngọc Hoa gặp Phạm Tải»), lược bốn câu bằng […];
// – «Thề non nước» (Tản Đà) thivien.net; hai câu «Tự tình» của Hồ Xuân Hương theo bản phổ biến (có bản chép «Xuyên ngang», không ảnh hưởng câu hỏi);
// – người soạn tự dịch: «Cánh buồm» (Léc-môn-tốp, ru.wikisource), cây thông (Hai-nơ, «Ein Fichtenbaum steht einsam»), «Ăng-ti-gôn» (Xô-phô-clơ, từ
//   bản tiếng Anh của Jebb), «Vua Lia» (Sếch-xpia, Project Gutenberg);
// – thí nghiệm chép danh bạ trong «Khi chẳng có gì để làm»: Mann, Cadman, Creativity Research Journal 26(2), 2014.
// Đọc lại bằng code:
// – thơ: số khổ, số dòng, số chữ, chữ cuối dòng ba thanh trắc, vần dòng hai – dòng bốn của hai bài Nguyễn Bính; luật lục bát của «Phạm Tải – Ngọc
//   Hoa» (6 – 8 chữ, tiếng 2, 4, 6 bằng – trắc – bằng, tiếng 8 bằng, vần chính hay vần thông ở VAN_THONG);
// – ngôi kể tính từ đại từ của người kể trong lời kể (bỏ lời dẫn trong ngoặc, lời sau dấu gạch đầu dòng, chữ trong «»; NGOI);
// – chữ trích trong «» ở đề bài, lựa chọn, lời giải của câu có đoạn đọc phải có trong đoạn đọc.
// Rồi CHECKS tính lại đáp án từng câu chấm tự động (mỗi câu khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý); câu tiếng Việt theo
// bảng trong script: dấu hiệu của ngôn ngữ nói (KHAU_NGU, từ địa phương DIA_PHUONG), phương tiện của lời nói và của bài viết (PHUONG_TIEN); hiện
// tượng phá vỡ quy tắc (ghép từ trái lẽ thường DUNG_VOI, GHEP_LA, danh từ dùng như động từ, đảo trật tự, dấu hai chấm); thành phần câu (TP: mỗi câu
// tách thành trạng ngữ, chủ ngữ, vị ngữ, phần chêm xen, quan hệ từ, ghép lại phải đúng câu; câu đủ là câu có chủ ngữ trước vị ngữ).
// Kiểm tra ma trận (năm chủ đề đọc hiểu theo tên Bài 1–5, mỗi chủ đề [1, 1, 1]; mỗi đề cố định đúng hai đoạn đọc 3 câu mức 1-2-3, một đoạn của Bài 1–2,
// một đoạn của Bài 3–5, ba chủ đề đọc hiểu còn lại mỗi chủ đề ba câu lẻ mức 1-2-3; câu riêng mỗi bài một đoạn, Bài 5 hai đoạn; ba chủ đề tiếng Việt
// theo các mục Thực hành tiếng Việt của Bài 1–4; mỗi chủ đề từ 10 câu chấm tự động ngay trong kho này; Viết chỉ có tự luận, đủ bốn kiểu bài Viết của tập
// một), ngữ liệu (không dùng văn bản đọc, thực hành đọc của sách; tác giả đã mất trên 50 năm; không đơn vị hành chính cũ), note, lịch thi, dạng câu
// (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và
// cộng lại không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử (đúng ma trận,
// trọn đoạn; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề”, dò lộ đáp án giữa mọi cặp câu của kho, lời dặn và giữa câu cùng
// chủ đề của kho này với các kho Ngữ văn 11 khác, so với kho Ngữ văn 9, 10, 12 và các kho Ngữ văn 11 khác (đề bài không gần trùng, đoạn
// đọc không dùng lại câu văn), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với
// câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van11-ck1.js → in VAN11 CK1 OK.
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
const S = { de1: "van11-ck1-de1", de2: "van11-ck1-de2", pool: "van11-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
// vần: bỏ dấu thanh (giữ dấu mũ, dấu trăng, dấu móc), bỏ phụ âm đầu
const van = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC")
  .replace(/^(ngh|ng|nh|ch|gh|gi(?=[aăâeêoôơuư])|kh|ph|th|tr|qu|[bcdđghklmnpqrstvx])/, "");
const VAN_THONG = [["ơi", "ôi", "ươi", "ui", "ai"], ["inh", "anh"], ["oa", "a"], ["ang", "ương"], ["ay", "ây"], ["ia", "ê"], ["uân", "ân"], ["au", "âu"], ["yêu", "iêu"]];
const hopVan = (a, b) => van(a) === van(b) || VAN_THONG.some((n) => n.includes(van(a)) && n.includes(van(b)));

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 11); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "11-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van11-ck1-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const khongCo = (id, ...s) => { s.forEach((x) => assert.ok(!doan(id).includes(x), `đoạn ${id} không được có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
const tf = (q, rules) => q.o.map((o) => { const r = rules.filter(([re]) => re.test(o)); assert.equal(r.length, 1, "ý cần khớp đúng một cách tính: " + o); return r[0][1](); });
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const dem = (s, x) => String(s).split(x).length - 1;
const thuong = (s) => tieng(String(s).toLowerCase()).join(" ");
// chữ trong «»; các dòng của đoạn thơ trích trong đề bài (ngăn bằng « / », hết khổ « // »): app không hiện dấu xuống dòng trong đề bài (.qtext), chỉ
// đoạn đọc mới giữ dòng
const trongNgoac = (s) => [...String(s).matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const dongTho = (q) => { const t = trongNgoac(q.q).find((x) => / \/ /.test(x)); assert.ok(t, "đề bài có đoạn thơ: " + q.q.slice(0, 50)); return t.split(/ \/\/? /); };
kho.forEach((q) => [q.q].concat(q.o || []).forEach((s) => assert.ok(!/\n/.test(s), `${ten.get(q)}: đề bài, lựa chọn có dấu xuống dòng, app không hiện`)));
const cauVan = (s) => String(s).split(/(?<=[.!?…])\s+/).filter((x) => x.trim());

/* ---------- ngữ liệu ngoài sách: chữ khoá bằng mã băm, tác giả đã mất trên 50 năm ---------- */
const BAM = { "co-hang-xen": "801b124e62359b8c", "mua-nha": "b857a0d339f56b50", "san-ga": "ab64a1390ebf82ee", "co-lai-do": "b097adafd958d3d7", "pham-tai": "c228af61bf84275e" };
// nguyên văn: bỏ lời dẫn, chú thích của người soạn (dòng trong ngoặc đơn)
const nguyenVan = (id) => doan(id).split("\n").filter((l) => !/^\(/.test(l)).join("\n").trim();
const bam = (t) => crypto.createHash("sha256").update(t.normalize("NFC")).digest("hex").slice(0, 16);
Object.entries(BAM).forEach(([id, h]) => assert.equal(bam(nguyenVan(id)), h, `đoạn ${id}: chữ đã đổi so với bản đối chiếu nguồn (đối chiếu lại rồi sửa BAM)`));
const MAT = { "Thạch Lam": 1942, "Nam Cao": 1951, "Nguyễn Bính": 1966, "Tản Đà": 1939, "Hồ Xuân Hương": 1822, "Hai-nơ": 1856, "Léc-môn-tốp": 1841, "Xô-phô-clơ": -406, "Sếch-xpia": 1616 };
Object.values(MAT).forEach((n) => assert.ok(2026 - n > 50, "tác giả đã mất trên 50 năm"));
Object.entries(PSG).forEach(([id, x]) => assert.ok(Object.keys(MAT).some((t) => x.title.includes(t)) || /người soạn viết/.test(x.title) || /khuyết danh/.test(x.title), `đoạn ${id}: tên đoạn ghi tác giả đã mất trên 50 năm, khuyết danh hoặc người soạn viết`));
["Thạch Lam", "Nam Cao", "Nguyễn Bính"].forEach((t) => assert.ok(Object.values(PSG).some((x) => x.title.includes(t)), "có văn bản của " + t));
const DI_BAN = ["sân toa", "về đâu", "bóng xiêu xiêu", "nhìn đôi mắt", "Hai người bạn cũ tiễn", "Thèn thẹn chia tay"];
kho.filter((q) => q.p === "san-ga").forEach((q) => DI_BAN.forEach((x) => assert.ok(![q.q, (q.o || [""])[0]].join(" ").includes(x), `${ten.get(q)}: hỏi vào chỗ có dị bản «${x}»`)));

/* ---------- thơ ---------- */
const khoTho = (id) => doan(id).split("\n\n").map((k) => k.split("\n").filter((l) => l.trim() && !/^\(/.test(l)));
["san-ga", "co-lai-do"].forEach((id) => khoTho(id).forEach((k, i) => {
  const c = k.map((l) => tieng(l).pop());
  assert.ok(k.length === 4 && k.every((l) => tieng(l).length === 7), `${id}, khổ ${i + 1}: bốn dòng bảy chữ`);
  assert.ok(thanh(c[2]) === "T" && thanh(c[1]) === "B" && thanh(c[3]) === "B" && hopVan(c[1], c[3]), `${id}, khổ ${i + 1}: dòng hai, dòng bốn hiệp vần bằng, dòng ba thanh trắc`);
}));
assert.equal(khoTho("san-ga").length, 8, "«Những bóng người trên sân ga»: tám khổ"); assert.equal(khoTho("co-lai-do").length, 4, "«Cô lái đò»: bốn khổ");
assert.ok(khoTho("canh-buom").length === 3 && khoTho("canh-buom").every((k) => k.length === 4), "«Cánh buồm»: ba khổ bốn dòng");
// lục bát: 6 – 8 chữ, tiếng 2, 4, 6 bằng – trắc – bằng, tiếng 8 bằng; vần (chính, thông) giữa hai dòng, trừ chỗ lược bằng […]
const lucBat = (ls) => ls.every((l, i) => {
  if (l === "[…]") return true;
  const w = tieng(l), tam = w.length === 8, tr = ls[i - 1];
  if (!(tam || w.length === 6) || thanh(w[1]) !== "B" || thanh(w[3]) !== "T" || thanh(w[5]) !== "B" || (tam && thanh(w[7]) !== "B")) return false;
  if (i === 0 || tr === "[…]") return !tam;
  return tieng(tr).length === (tam ? 6 : 8) && hopVan(tieng(tr).pop(), w[5]);
});
const PHAM_TAI = doan("pham-tai").split("\n").filter((l) => l.trim() && !/^\(/.test(l));
assert.ok(PHAM_TAI.length === 33 && lucBat(PHAM_TAI), "«Phạm Tải – Ngọc Hoa»: 32 câu lục bát, một chỗ lược");

/* ---------- truyện, kịch: người kể, lời nhân vật ---------- */
// lời kể: bỏ lời dẫn, chú thích trong ngoặc đơn đầu dòng, dòng lời thoại sau dấu gạch, chữ trong «»
const loiKe = (s) => String(s).split("\n").filter((l) => !/^[–(]/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoi = (s) => (/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(loiKe(s)) ? 1 : 3);
const NGOI = { "co-hang-xen": 3, "mua-nha": 1 };
Object.entries(NGOI).forEach(([id, n]) => assert.equal(ngoi(doan(id)), n, `đoạn ${id}: người kể ngôi thứ ${n}`));
assert.equal(ngoi(PHAM_TAI.join("\n").replace(/«[^»]*»/gs, " ")), 3, "«Phạm Tải – Ngọc Hoa»: người kể ngôi thứ ba");
const loiThoai = (id, ai) => doan(id).split("\n").filter((l) => l.startsWith(ai + ":")).map((l) => l.slice(ai.length + 2));
[["ang-ti-gon", ["CRÊ-ÔNG", "ĂNG-TI-GÔN"]], ["vua-lia", ["LIA", "COÓC-ĐÊ-LI-A", "BÁ TƯỚC KEN"]]].forEach(([id, ds]) => {
  assert.ok(/^\(/.test(doan(id)), `đoạn ${id} có lời dẫn`);
  assert.equal(sum(ds.map((a) => loiThoai(id, a).length)), doan(id).split("\n").length - 1, `đoạn ${id}: dòng nào sau lời dẫn cũng là lời thoại của nhân vật đã nêu`);
});

/* ---------- bảng tiếng Việt ---------- */
// ngôn ngữ nói: tiếng đệm, từ ngữ dùng khi trò chuyện; từ địa phương và từ toàn dân; phương tiện của lời nói, của bài viết in
const KHAU_NGU = ["ờ thì", "cái đã", "phết", "đấy", "hay ơi là hay", "mê tít", "luôn á", "trời ơi", "quá trời luôn", "á", "ấy mà"];
const coTu = (s, w) => new RegExp(`(^|[^\\p{L}])${w}([^\\p{L}]|$)`, "iu").test(s);
const khauNgu = (s) => KHAU_NGU.filter((w) => coTu(s, w));
const DIA_PHUONG = { "dìa": "về", "má": "mẹ", "nghen": "nhé" };
const PHUONG_TIEN = { "nét mặt": "nói", "cử chỉ": "nói", "giọng nói": "nói", "chia đoạn": "viết", "xuống dòng": "viết", "đề mục": "viết", "dấu câu": "viết", "in đậm": "viết", "in nghiêng": "viết",
  "bảng biểu": "viết", "hình vẽ": "viết", "chú thích": "viết" };
const loaiPT = (o) => [...new Set(Object.keys(PHUONG_TIEN).filter((k) => coTu(o, k)).map((k) => PHUONG_TIEN[k]))].join("+");
// phá vỡ quy tắc: tính từ chỉ màu, độ vang và danh từ chỉ âm thanh; ghép màu với âm thanh là trái lẽ thường
const GHEP_LA = { "vàng hoe": "màu", "vang xa": "âm thanh" };
const DUNG_VOI = { "tưới": ["nước"] }; // động từ và thứ thường dùng để làm việc ấy
const LOAI_VB = { "tuỳ bút": "văn chương", "bản tin": "thông tin", "hướng dẫn": "thông tin", "báo cáo": "thông tin" };
const loaiVB = (o) => { const k = Object.keys(LOAI_VB).filter((x) => coTu(o, x)); assert.equal(k.length, 1, "lựa chọn nêu đúng một loại văn bản: " + o); return LOAI_VB[k[0]]; };
// thành phần câu: tn trạng ngữ, cn chủ ngữ, vn vị ngữ, cx phần chêm xen, qh quan hệ từ, cdt cụm danh từ đứng một mình
const TP = {
  "Qua bộ phim ấy cho ta thấy một tình bạn trong sáng.": [["tn", "Qua bộ phim ấy"], ["vn", "cho ta thấy một tình bạn trong sáng"]],
  "Qua bộ phim ấy, ta thấy một tình bạn trong sáng.": [["tn", "Qua bộ phim ấy"], ["cn", "ta"], ["vn", "thấy một tình bạn trong sáng"]],
  "Bộ phim ấy cho ta thấy một tình bạn trong sáng.": [["cn", "Bộ phim ấy"], ["vn", "cho ta thấy một tình bạn trong sáng"]],
  "Một tình bạn trong sáng hiện lên qua bộ phim ấy.": [["cn", "Một tình bạn trong sáng"], ["vn", "hiện lên qua bộ phim ấy"]],
  "Những lá thư mà anh viết vội trong đêm hành quân ấy.": [["cdt", "Những lá thư mà anh viết vội trong đêm hành quân ấy"]],
  "Những lá thư ấy được anh viết vội trong đêm hành quân.": [["cn", "Những lá thư ấy"], ["vn", "được anh viết vội trong đêm hành quân"]],
  "Đêm hành quân ấy, anh viết vội những lá thư.": [["tn", "Đêm hành quân ấy"], ["cn", "anh"], ["vn", "viết vội những lá thư"]],
  "Anh viết những lá thư ấy rất vội trong đêm hành quân.": [["cn", "Anh"], ["vn", "viết những lá thư ấy rất vội trong đêm hành quân"]],
  "Sông Hương, dòng sông chảy giữa lòng thành phố Huế.": [["cn", "Sông Hương"], ["cx", "dòng sông chảy giữa lòng thành phố Huế"]],
  "Đang bơi giữa hồ một đàn vịt trời.": [["vn", "Đang bơi giữa hồ"], ["cn", "một đàn vịt trời"]],
  "Một đàn vịt trời đang bơi giữa hồ.": [["cn", "Một đàn vịt trời"], ["vn", "đang bơi giữa hồ"]],
  "Trống tan trường vừa điểm, lũ trẻ đã ùa ra sân.": [["cn", "Trống tan trường"], ["vn", "vừa điểm"], ["cn", "lũ trẻ"], ["vn", "đã ùa ra sân"]],
  "Với tiếng trống tan trường vang khắp mấy dãy lớp.": [["tn", "Với tiếng trống tan trường vang khắp mấy dãy lớp"]],
  "Những đứa trẻ mà cô giáo vừa dắt ra sân trường ấy.": [["cdt", "Những đứa trẻ mà cô giáo vừa dắt ra sân trường ấy"]],
  "Trong tiếng trống rộn rã của một buổi chiều cuối tuần.": [["tn", "Trong tiếng trống rộn rã của một buổi chiều cuối tuần"]],
  "Cả đội ngồi bệt xuống cỏ.": [["cn", "Cả đội"], ["vn", "ngồi bệt xuống cỏ"]],
  "Mệt.": [["vn", "Mệt"]],
  "Nhưng vui.": [["qh", "Nhưng"], ["vn", "vui"]],
  "Khi cơn lũ đi qua, cả xóm lại ra đồng dọn bùn.": [["tn", "Khi cơn lũ đi qua"], ["cn", "cả xóm"], ["vn", "lại ra đồng dọn bùn"]],
  "Khi cơn lũ đi qua.": [["tn", "Khi cơn lũ đi qua"]],
  "Cả xóm lại ra đồng dọn bùn.": [["cn", "Cả xóm"], ["vn", "lại ra đồng dọn bùn"]],
  "Và cả xóm lại ra đồng dọn bùn.": [["qh", "Và"], ["cn", "cả xóm"], ["vn", "lại ra đồng dọn bùn"]],
  "Khi cơn lũ đi qua cả xóm.": [["tn", "Khi cơn lũ đi qua cả xóm"]],
  "Lại ra đồng dọn bùn.": [["vn", "Lại ra đồng dọn bùn"]],
  "Cơn lũ.": [["cdt", "Cơn lũ"]],
  "Khi đi qua, cả xóm lại ra đồng dọn bùn.": [["tn", "Khi đi qua"], ["cn", "cả xóm"], ["vn", "lại ra đồng dọn bùn"]],
  "Để các bạn vùng lũ có sách vở đến trường.": [["tn", "Để các bạn vùng lũ có sách vở đến trường"]],
  "Để các bạn vùng lũ có sách vở đến trường, lớp em đã gom ba thùng sách cũ.": [["tn", "Để các bạn vùng lũ có sách vở đến trường"], ["cn", "lớp em"], ["vn", "đã gom ba thùng sách cũ"]],
  "Trong căn bếp nhỏ thơm mùi bánh mới của bà.": [["tn", "Trong căn bếp nhỏ thơm mùi bánh mới của bà"]],
  "Trong căn bếp nhỏ thơm mùi bánh mới của bà, cả nhà quây quần chờ mẻ bánh đầu tiên.": [["tn", "Trong căn bếp nhỏ thơm mùi bánh mới của bà"], ["cn", "cả nhà"], ["vn", "quây quần chờ mẻ bánh đầu tiên"]],
  "Căn bếp nhỏ lúc nào cũng thơm mùi bánh mới của bà.": [["cn", "Căn bếp nhỏ"], ["vn", "lúc nào cũng thơm mùi bánh mới của bà"]],
  "Ông tưới khu vườn bằng một bài hát cũ.": [["cn", "Ông"], ["vn", "tưới khu vườn bằng một bài hát cũ"]],
  "Mấy mái nhà thấp thoáng sau mưa.": [["cn", "Mấy mái nhà"], ["vn", "thấp thoáng sau mưa"]],
  "Sau mưa, thấp thoáng mấy mái nhà.": [["tn", "Sau mưa"], ["vn", "thấp thoáng"], ["cn", "mấy mái nhà"]],
  "Thấp thoáng mấy mái nhà sau mưa.": [["vn", "Thấp thoáng"], ["cn", "mấy mái nhà"], ["tn", "sau mưa"]],
  "Thấp thoáng sau mưa mấy mái nhà.": [["vn", "Thấp thoáng sau mưa"], ["cn", "mấy mái nhà"]],
  "Sau mấy mái nhà, mưa thấp thoáng.": [["tn", "Sau mấy mái nhà"], ["cn", "mưa"], ["vn", "thấp thoáng"]],
};
Object.entries(TP).forEach(([s, t]) => assert.equal(thuong(t.map(([, x]) => x).join(" ")), thuong(s), "các phần ghép lại đúng câu: " + s));
const phan = (s) => { const t = TP[s.trim()]; assert.ok(t, "câu chưa có trong bảng TP: " + s); return t; };
const khung = (s) => phan(s).map(([k]) => k);
const thieu = (s) => ["cn", "vn"].filter((k) => !khung(s).includes(k)).join("+");
const duCau = (s) => !thieu(s) && khung(s).indexOf("cn") < khung(s).indexOf("vn");
const chuNgu = (s) => (phan(s).find(([k]) => k === "cn") || [])[1];
// kiểu kết thúc của vở kịch, câu chuyện (Đề 1): bi kịch, hài kịch, chuyện cổ kết thúc có hậu
const KET_THUC = { "Người anh hùng giữ trọn lời thề nhưng mất tất cả những gì mình yêu quý": "bi kịch", "Kẻ khoe khoang bị lật tẩy, cả làng được một trận cười rồi vui vẻ ra về": "hài kịch",
  "Đôi bạn trẻ gỡ xong hiểu lầm, nắm tay nhau trong đám cưới linh đình": "có hậu", "Chàng ngốc nhặt được hũ vàng, từ đó sống sung sướng đến già": "có hậu" };

/* ---------- đáp án tính lại bằng code ---------- */
const GA = [/^Những cuộc chia lìa/, /hai cô bé/, /một người yêu\nTiễn một người yêu/, /^Hai người bạn cũ/, /vợ chồng ai/, /một bà già\nĐưa tiễn con/, /một người đi\n/, /Những bàn tay vẫy những bàn tay/]; // mỗi khổ một cảnh
const BUOM = [[/cánh buồm trắng/, /màn sương/, /^Buồm tìm gì/, /^Buồm bỏ lại gì/], [/^Sóng đùa giỡn, gió rít/, /^Cột buồm cong xuống, kêu cọt kẹt/, /không đi tìm hạnh phúc/, /chẳng chạy trốn hạnh phúc/],
  [/dòng nước sáng/, /tia nắng vàng/, /lại cầu xin bão tố/, /mới có bình yên/]]; // hai dòng cảnh, hai dòng nỗi niềm
const CAP_HINH = { "Ngọn núi và dòng nước": ["non", "nước"], "Vầng trăng và ngôi sao": ["trăng", "sao"], "Con thuyền và bến đò": ["thuyền", "đò"], "Đám mây và cơn gió": ["mây", "gió"] };
const CHECKS = [
  // Bài 1: truyện kể
  { has: "đoạn trích «Cô hàng xén» được kể theo ngôi thứ ba", right: (q) => { assert.ok(ngoi(doan("co-hang-xen")) === 3 && /Cô Tâm bớt mệt/.test(loiKe(doan("co-hang-xen")))); return motLuaChon(q, /không xưng «tôi»$/); } },
  { has: "Tiếng lá tre, mùi bèo, mùi rạ ướt", right: (q) => coTrong("co-hang-xen", "Cô thấy chắc dạ và ấm cúng trong lòng", "Chân cô dẫm lên lá tre khô và tai nghe tiếng xao xác đã quen; mùi bèo ở dưới ao và mùi rạ ướt", "cô thấy ánh sáng đèn chiếu qua rào")
    && motLuaChon(q, /^Qua cô Tâm:.*yên lòng/) },
  { has: "về cách kể trong đoạn trích «Cô hàng xén»", right: (q) => tf(q, [[/^Câu «Đây là nhà rồi\.»/, () => loiKe(doan("co-hang-xen")).trim().endsWith("Đây là nhà rồi.")],
    [/«để lại ở ngoài»/, () => coTrong("co-hang-xen", "Tất cả cái tối tăm rét mướt, và cánh đồng hoang vắng cô để lại ở ngoài.")],
    [/con Liên được thuật lại gián tiếp/, () => !trongNgoac(doan("co-hang-xen")).some((s) => /con Liên/.test(s) && /mình/.test(s))],
    [/«nhẹ đi» chỉ vì/, () => !/Cô sắp về đến nhà rồi, gánh hàng trên vai nhẹ đi/.test(doan("co-hang-xen"))]]) },
  { has: "được kể theo điểm nhìn bên trong nhân vật", right: (q) => motLuaChonF(q, (o) => /thấy lòng|nhớ nhà/.test(o)) },
  { has: "cảnh bà cụ ngồi xâu kim dưới ngọn đèn", right: (q) => { assert.ok(/rồi kể ngược về thời bà còn là cô thợ thêu trẻ, cuối cùng trở lại ngọn đèn ban đầu/.test(q.q)); return motLuaChon(q, /^Quá khứ hiện về/); } },
  { has: "Khang nhìn tờ giấy báo điểm", right: (q) => { const t = trongNgoac(q.q)[0], cs = cauVan(t);
    return tf(q, [[/Người kể chuyện là Khang/, () => ngoi(t) === 1], [/cho ta nghe thấy ý nghĩ của Khang/, () => t.includes("Thế là hết. Mẹ sẽ nói gì đây?") && !/Khang (nghĩ|tự hỏi)/.test(t)],
      [/^Câu cuối chuyển cái nhìn ra ngoài sân/, () => /^Ngoài sân, bà Lành .*chẳng hay biết gì\.$/.test(cs[cs.length - 1])], [/thư thái, chẳng bận tâm/, () => !(/Thế là hết/.test(t) && cs.filter((c) => tieng(c).length <= 4).length >= 2)]]); } },
  { has: "Trong đoạn trích «Mua nhà», ai là người kể chuyện", right: (q) => { assert.ok(ngoi(doan("mua-nha")) === 1 && dem(doan("mua-nha"), "anh Kim") >= 3); return motLuaChon(q, /^Người mua nhà, tự xưng «tôi»/); } },
  { has: "Những câu hỏi dồn dập ở cuối đoạn trích", right: (q) => coTrong("mua-nha", "Tôi ác quá! Tôi ác quá!", "Đâu phải tôi muốn tệ? Nhưng biết làm sao được?") && motLuaChon(q, /^Day dứt/) },
  { has: "kể theo điểm nhìn của đứa con gái", right: (q) => coTrong("mua-nha", "đứa con gái lân la gần tôi, xem dỡ nhà", "Người thợ mộc bắt đầu tháo gỗ. Tiếng dùi đục kêu chan chát.", "– Mẹ ơi!…", "tôi không lẩn trốn những ý nghĩ của tôi được nữa") && motLuaChonF(q, (o) => /ý nghĩ/.test(o) && !/[Cc]ảnh|[Tt]iếng/.test(o)) },
  { has: "Hai mươi năm sau, ngồi trong căn phòng có lò sưởi", right: (q) => { assert.ok(/Hai mươi năm sau.*tôi mới hiểu/.test(q.q)); return motLuaChon(q, /^Từ hiện tại ngoái về/); } },
  // Bài 2: thơ trữ tình
  { has: "Mạch triển khai của đoạn thơ", right: (q) => { assert.deepEqual(dongTho(q).map((l) => tieng(l)[0]), ["Sáng", "Trưa", "Chiều", "Đêm"]); return motLuaChon(q, /^Các buổi nối tiếp trong một ngày/); } },
  { has: "Đọc bài thơ hai khổ của Hai-nơ", right: (q) => { assert.ok(dongTho(q).length === 8 && dem(q.q, " // ") === 1, "hai khổ bốn dòng"); ["đứng lẻ loi", "phương Bắc", "Cây mơ về một cây cọ", "phương Đông", "Cũng một mình"].forEach((x) => assert.ok(q.q.includes(x), "bài thơ có «" + x + "»")); return motLuaChon(q, /^Hai nỗi cô đơn ở hai miền/); } },
  { has: "khiến hình ảnh ấy có thêm một tầng nghĩa", right: (q) => { assert.ok(q.o.every((o) => boNgoac(o).split(" / ").every((l) => tieng(l).length === 7)), "lựa chọn nào cũng là hai dòng bảy chữ"); return motLuaChon(q, /chìa mở chính lòng mình/); } },
  { has: "Nhiều khổ thơ trong bài cùng mở đầu bằng cụm từ nào", right: (q) => { const so = (o) => khoTho("san-ga").filter((k) => k[0].startsWith(boNgoac(o))).length, dung = motLuaChonF(q, (o) => so(o) >= 2);
    assert.ok(so(dung) === 5 && /^Năm khổ/.test(q.x), "năm khổ mở đầu bằng cụm từ ấy"); return dung; } },
  { has: "phát triển ý tưởng từ đầu đến cuối bài", right: (q) => { khoTho("san-ga").forEach((k, i) => assert.ok(GA[i].test(k.join("\n")), `«Sân ga», khổ ${i + 1}: đúng cảnh ghi ở GA`)); return motLuaChon(q, /^Ghép nhiều cuộc tiễn đưa/); } },
  { has: "«Một mình làm cả cuộc phân li»", right: (q) => { const k = khoTho("san-ga"); assert.ok(/^Năm khổ liền trước/.test(q.q) && GA.slice(1, 6).every((re, i) => re.test(k[i + 1].join("\n"))) && k[k.length - 2].includes("Một mình làm cả cuộc phân li.") && k[k.length - 2].includes("Chân bước hững hờ theo bóng lẻ")); return motLuaChon(q, /không ai tiễn/); } },
  { has: "Khổ thơ thứ hai cho thấy cánh buồm", right: (q) => { khoTho("canh-buom").forEach((k, i) => k.forEach((l, j) => assert.ok(BUOM[i][j].test(l), `«Cánh buồm», khổ ${i + 1}, dòng ${j + 1}`))); return motLuaChon(q, /^Sóng xô, gió rít, cột buồm/); } },
  { has: "Ba khổ thơ của bài «Cánh buồm» giống nhau", right: (q) => { khoTho("canh-buom").forEach((k, i) => assert.ok(k.every((l, j) => BUOM[i][j].test(l)))); return motLuaChon(q, /^Hai dòng đầu là cảnh biển, hai dòng sau là suy tư về cánh buồm$/); } },
  { has: "gần với lời nói nào nhất", right: (q) => coTrong("canh-buom", "kẻ không chịu yên, lại cầu xin bão tố", "Như thể trong bão tố mới có bình yên!") && motLuaChonF(q, (o) => /khó nhất/.test(o) && /thử sức/.test(o)) },
  { has: "Bài «Thề non nước» của Tản Đà mở đầu", right: (q) => { const ls = dongTho(q), t = thuong(ls.join(" "));
    assert.deepEqual(ls, ["Nước non nặng một lời thề,", "Nước đi, đi mãi không về cùng non.", "Nhớ lời nguyện nước thề non,", "Nước đi chưa lại, non còn đứng không."]); assert.ok(lucBat(ls), "bốn câu lục bát");
    return motLuaChonF(q, (o) => CAP_HINH[o].every((w) => tieng(t).filter((x) => x === w).length === 4)); } },
  // Bài 3: văn nghị luận
  { has: "Một bài nghị luận về bữa cơm gia đình có đoạn", right: (q) => { const t = trongNgoac(q.q)[0]; assert.ok(/mâm cơm bốc khói/.test(t) && /ba chiếc bát không ai để ý/.test(t) && !/hãy|nên /i.test(t)); return motLuaChon(q, /^Miêu tả,/); } },
  { has: "Thành phố cần thêm nhiều chỗ ngồi công cộng", right: (q) => motLuaChonF(q, (o) => !/chỗ nghỉ|nơi nghỉ|ghế/.test(o)) },
  { has: "ta hay khen kết quả mà quên khen nỗ lực", right: (q) => { const y = q.q.slice(q.q.indexOf("ba ý:")).split(". ")[0].split(";"); assert.ok(y.length === 3 && y.every((x) => /khen/.test(x)), "ba ý đều nói về lời khen"); return motLuaChonF(q, (o) => /người được khen/.test(o)); } },
  { has: "Câu nào nêu ý kiến bao trùm cả văn bản (luận đề)", right: (q) => { q.o.forEach((o) => coTrong("chang-co-gi-de-lam", boNgoac(o))); return motLuaChonF(q, (o) => /tôi tin rằng/.test(o) && doan("chang-co-gi-de-lam").split("\n")[0].endsWith(boNgoac(o))); } },
  { has: "mở đầu bài nghị luận bằng câu chuyện tối mất điện", right: (q) => { assert.ok(/^Tối mất điện hôm ấy/.test(doan("chang-co-gi-de-lam"))); return motLuaChon(q, /^Để ý kiến nảy ra từ một trải nghiệm có thật/); } },
  { has: "Người viết «Khi chẳng có gì để làm» đã thuyết phục ta", right: (q) => tf(q, [[/^Hai luận điểm/, () => coTrong("chang-co-gi-de-lam", "\nTrước hết, buồn chán là một lời nhắc.", "\nSau nữa, buồn chán mở cửa cho trí tưởng tượng.")],
    [/«Dĩ nhiên là không»/, () => coTrong("chang-co-gi-de-lam", "«Vậy cứ ngồi chán cả ngày thì tốt à?». Dĩ nhiên là không.")], [/càng chán nản lâu thì càng có ích/, () => !/Chán nản kéo dài khiến ta mệt mỏi/.test(doan("chang-co-gi-de-lam"))],
    [/ví buồn chán với cơn đói/, () => coTrong("chang-co-gi-de-lam", "Nó giống như cơn đói")]]) },
  { has: "Bài phát biểu «Một chiếc ghế trống» hướng tới người nghe nào", right: (q) => coTrong("ghe-trong", "Thưa các bạn,", "Căng tin trường mình") && motLuaChon(q, /^Các bạn học sinh cùng trường/) },
  { has: "«Chừa chỗ cho người khác cũng không làm ta mất chỗ» quan hệ", right: (q) => coTrong("ghe-trong", "\nVì ai trong chúng ta cũng từng là người đến sau.", "\nChừa chỗ cho người khác cũng không làm ta mất chỗ.", "một tập thể tốt đâu chỉ là tập thể đông vui")
    && motLuaChon(q, /^Cùng nêu lí do/) },
  { has: "Cách thuyết phục của bài phát biểu «Một chiếc ghế trống»", right: (q) => tf(q, [[/«nép sau lưng mẹ», «ngồi cuối ghế»/, () => coTrong("ghe-trong", "đứa trẻ nép sau lưng mẹ", "cầu thủ dự bị ngồi cuối ghế")],
    [/gạt bỏ hoàn toàn/, () => !/Đúng, người mới cần can đảm/.test(doan("ghe-trong"))], [/«vì chúng ta đang đợi một người»/, () => doan("ghe-trong").endsWith("mà vì chúng ta đang đợi một người.")],
    [/số liệu thống kê/, () => /%|\d{2,} (học sinh|bạn)/.test(doan("ghe-trong"))]]) },
  { has: "Ta khen một bức ảnh đẹp chỉ trong một giây", right: (q) => { assert.ok(/Tiếc thay!.*người biết dừng lại/.test(q.q)); return motLuaChon(q, /^Nuối tiếc/); } },
  // Bài 4: truyện thơ dân gian, thơ trữ tình có yếu tố tự sự
  { has: "Phạm Tải có hoàn cảnh như thế nào", right: (q) => coTrong("pham-tai", "Xuân huyên sớm đã suối vàng ra chơi.", "Ngày ngày hành khất phương dân,\nSớm chuyên nấu sử, tối cần sôi kinh.", "xuân huyên: cha mẹ; suối vàng: cõi chết") && motLuaChon(q, /^Cha mẹ mất sớm, phải đi xin ăn/) },
  { has: "Mở màn lần cửa bước ra trông chàng", right: (q) => coTrong("pham-tai", "Sang hèn chẳng kể chi là,\nMở màn lần cửa bước ra trông chàng.") && motLuaChon(q, /không phân biệt giàu nghèo$/) },
  { has: "Xét cách kể chuyện trong đoạn trích «Phạm Tải", right: (q) => tf(q, [[/kể bằng thơ lục bát/, () => lucBat(PHAM_TAI) && trongNgoac(PHAM_TAI.join("\n")).length === 4], [/Ngọc Hoa xưng «tôi» kể lại/, () => /(^|[^\p{L}])tôi([^\p{L}]|$)/iu.test(PHAM_TAI.join(" ").replace(/«[^»]*»/g, " "))],
    [/«Khuyên chàng học tập nghiệp nho chuyên cần»/, () => coTrong("pham-tai", "«Khuyên chàng học tập nghiệp nho chuyên cần.")], [/khoảng cách sang hèn/, () => coTrong("pham-tai", "Sang hèn chẳng kể chi là", "Đôi ta sẽ được Tấn Tần cùng nhau")]]) },
  { has: "Dòng nào là lời nhân vật?", right: (q) => { const ls = dongTho(q), a = ls.findIndex((l) => /^Nàng rằng:/.test(l)), b = ls.findIndex((l) => /^Dứt lời/.test(l));
    assert.ok(a === 0 && b === 2 && lucBat(ls), "bốn câu lục bát, lời nhân vật từ «Nàng rằng» tới trước «Dứt lời»"); return motLuaChonF(q, (o) => ls.slice(a, b).includes(boNgoac(o))); } },
  { has: "Chàng mồ côi thổi khèn trên nương vắng", right: (q) => { assert.ok(/quên gặm cỏ non/.test(q.q) && /dừng tay bên khung cửi/.test(q.q)); return motLuaChon(q, /^Tả tiếng khèn hay đến mức lay động/); } },
  { has: "Bạn Hà muốn viết một bài thơ ngắn", right: (q) => motLuaChonF(q, (o) => /nắm xôi/.test(o) && /nỗi nhớ/.test(o)) },
  { has: "Câu chuyện trong bài thơ «Cô lái đò» gồm những sự việc nào", right: (q) => { const v = ["đã nặng thề", "Đi biệt không về", "mỏi mòn trông", "lỗi ước", "đi lấy chồng"].map((x) => doan("co-lai-do").indexOf(x));
    assert.ok(v.every((x, i) => x > (i ? v[i - 1] : 0)), "các sự việc theo thứ tự của bài thơ"); return motLuaChonF(q, (o) => o.indexOf("Thề hẹn") === 0 && /trông ngóng/.test(o) && /đi lấy chồng$/.test(o)); } },
  { has: "Đốm lửa tình duyên tắt nguội dần", right: (q) => coTrong("co-lai-do", "Xuân này đến nữa đã ba xuân,\nĐốm lửa tình duyên tắt nguội dần.") && motLuaChon(q, /^Niềm hi vọng của cô gái lụi tắt/) },
  { has: "Về sự kết hợp giữa kể chuyện và bộc lộ cảm xúc", right: (q) => tf(q, [[/nghiêm khắc lên án/, () => !/Chẳng lẽ ôm lòng chờ đợi mãi,\nCô đành lỗi ước/.test(doan("co-lai-do"))],
    [/không nêu tên cô gái hay lí do/, () => coTrong("co-lai-do", "cô gái ở bến sông kia", "Đi biệt không về") && khongCo("co-lai-do", " vì ", "bởi", " tên ")],
    [/^Ba chữ «bỏ»/, () => tieng(khoTho("co-lai-do")[3][0].toLowerCase()).filter((x) => x === "bỏ").length === 3], [/những người qua sông/, () => coTrong("co-lai-do", "Để buồn cho những khách sang sông")]]) },
  { has: "yếu tố tự sự thể hiện rõ nhất ở dòng nào", right: (q) => motLuaChonF(q, (o) => /^Sáng ấy/.test(o) && /dắt/.test(o) && /gửi/.test(o)) },
  // Bài 5: bi kịch
  { has: "Kết thúc nào dưới đây hợp nhất với một vở bi kịch", right: (q) => { q.o.forEach((o) => assert.ok(KET_THUC[o], "kết thúc chưa có trong bảng KET_THUC: " + o)); return motLuaChonF(q, (o) => KET_THUC[o] === "bi kịch"); } },
  { has: "Mình khóc vì thương nhân vật", right: (q) => { assert.ok(/thanh lọc/.test(q.x)); return motLuaChon(q, /^Cùng xót xa với nhân vật/); } },
  { has: "người thầy thuốc chỉ còn một thang thuốc", right: (q) => motLuaChonF(q, (o) => /giữ được con, nhưng/.test(o) && /còn là thầy thuốc không\?/.test(o)) },
  { has: "Lời của nàng công chúa thuộc loại nào", right: (q) => { assert.ok(/CÔNG CHÚA \(một mình/.test(q.q)); return motLuaChon(q, /^Độc thoại/); } },
  { has: "nhà thiên văn tính ra Trái Đất quay quanh Mặt Trời", right: (q) => { assert.ok(/chối bỏ điều ấy/.test(q.q)); return motLuaChonF(q, (o) => /sự thật/.test(o) && /thời đại/.test(o)); } },
  { has: "Nhân vật bi kịch chết thì mọi điều họ theo đuổi", right: (q) => motLuaChon(q, /^Không hẳn:.*vẫn sống trong lòng người xem$/) },
  { has: "Ăng-ti-gôn bị giải đến trước vua Crê-ông vì", right: (q) => coTrong("ang-ti-gon", "không ai được chôn cất kẻ đánh thành", "Ăng-ti-gôn vẫn rắc đất lên thi hài anh") && motLuaChon(q, /^Phủ đất lên thi hài/) },
  { has: "«những luật lệ không viết thành lời»", right: (q) => coTrong("ang-ti-gon", "lệnh ấy không phải do thần linh ban ra", "Kính trọng người ruột thịt") && motLuaChon(q, /^Luật trời, tình ruột thịt/) },
  { has: "Các nhận định sau về nhân vật Ăng-ti-gôn", right: (q) => { const l = loiThoai("ang-ti-gon", "ĂNG-TI-GÔN");
    return tf(q, [[/tự chọn việc mình làm/, () => /Lệnh ấy ai cũng nghe/.test(l[1]) && coTrong("ang-ti-gon", "trái lệnh thì phải chết")], [/rụt rè, vòng vo/, () => l[0] !== "Tôi nhận. Tôi không chối."],
      [/nhận lỗi và xin được tha mạng/, () => l.some((x) => /tha (cho|mạng|tội)|có lỗi|nhận lỗi/.test(x))], [/«Tôi sinh ra để chia sẻ tình thương»/, () => /^Tôi sinh ra để chia sẻ tình thương/.test(l[l.length - 1])]]); } },
  { has: "Vua Lia định chia phần đất cho ba con gái", right: (q) => coTrong("vua-lia", "ai nói yêu cha nhiều nhất sẽ được phần đất lớn nhất") && motLuaChon(q, /^Lời mỗi người con nói về tình yêu với cha$/) },
  { has: "Vì sao Coóc-đê-li-a chỉ đáp «Không có gì»", right: (q) => coTrong("vua-lia", "con không sao đưa được trái tim lên đầu lưỡi", "Trẻ thế nhưng chân thật") && motLuaChon(q, /lời đường mật/) },
  { has: "có thể nhận xét gì về vua Lia theo đặc điểm", right: (q) => coTrong("vua-lia", "ta không còn là cha của ngươi nữa!", "Khi quyền uy cúi đầu trước lời xu nịnh", "Im đi, Ken!") && motLuaChonF(q, (o) => /tự chọn sai/.test(o) && /mở đầu tai hoạ/.test(o)) },
  // Tiếng Việt: ngôn ngữ nói, ngôn ngữ viết (Bài 1, Bài 3)
  { has: "Câu nào dưới đây mang dấu hiệu của ngôn ngữ nói rõ nhất", right: (q) => { assert.equal(q.o.filter((o) => khauNgu(o).length).length, 1, "chỉ một câu có khẩu ngữ"); return motLuaChonF(q, (o) => khauNgu(o).length >= 3); } },
  { has: "Trường hợp nào dưới đây là ngôn ngữ viết", right: (q) => motLuaChonF(q, (o) => /đã soạn sẵn/.test(o)) },
  { has: "Bài phân tích của bạn Dũng có câu", right: (q) => { assert.ok(khauNgu(trongNgoac(q.q)[0]).length >= 3); return motLuaChon(q, /suồng sã, trong khi bài viết cần chuẩn mực/); } },
  { has: "Phương tiện nào chỉ hỗ trợ cho lời nói trực tiếp", right: (q) => { assert.ok(q.o.every((o) => ["nói", "viết"].includes(loaiPT(o))), "mỗi lựa chọn chỉ gồm phương tiện của một phía"); return motLuaChonF(q, (o) => loaiPT(o) === "nói"); } },
  { has: "mang màu sắc địa phương", right: (q) => { const co = Object.keys(DIA_PHUONG).filter((w) => coTu(trongNgoac(q.q)[0], w));
    co.forEach((w) => assert.ok(new RegExp(`«${w}» \\(${DIA_PHUONG[w]}\\)`, "i").test(q.x), "lời giải nêu từ toàn dân của " + w)); return motLuaChonF(q, (o) => { const w = trongNgoac(o); return w.length === co.length && w.every((x) => co.includes(x)); }); } },
  { has: "Trong một truyện ngắn có lời thoại", right: (q) => { const t = trongNgoac(q.q)[0], giong = /^– Giời ơi, bác Cả!/.test(t) && /mới… /.test(t) && dem(t, "vào đây") === 2, truyen = /^Trong một truyện ngắn/.test(q.q);
    return tf(q, [[/ghi lại y nguyên/, () => !truyen], [/phải đủ chủ ngữ, vị ngữ mới đúng/, () => !giong], [/tiếng gọi, câu bỏ lửng, chỗ lặp lại/, () => giong], [/mô phỏng lời ăn tiếng nói/, () => truyen && giong]]); } },
  { has: "ghi âm buổi trò chuyện với một bác thợ rèn", right: (q) => { assert.ok(/đúng từng tiếng, giữ cả chỗ ngập ngừng, nói lặp/.test(q.q)); return motLuaChon(q, /^Lời nói hằng ngày/); } },
  { has: "Bình đáp: «Rồi.»", right: (q) => { const [hoi, dap] = trongNgoac(q.q); assert.ok(/\?$/.test(hoi) && tieng(dap).length === 1); return motLuaChon(q, /^Lược bớt từ ngữ/); } },
  { has: "Muốn đưa lời kể «Hôm qua á, cả lớp kéo nhau lên đồi", right: (q) => { const viet = trongNgoac(q.x).find((x) => tieng(x).length > 5); assert.ok(khauNgu(trongNgoac(q.q)[0]).length >= 3 && viet && khauNgu(viet).length === 0, "câu gốc có khẩu ngữ, câu viết lại không còn"); return motLuaChon(q, /^Bỏ những tiếng đệm/); } },
  { has: "Cái cậu ấy ấy mà", right: (q) => { const w = tieng(trongNgoac(q.q)[0].toLowerCase()), viet = tieng(trongNgoac(q.x).pop().toLowerCase());
    assert.ok(w.filter((x) => x === "ấy").length >= 3 && w.filter((x) => x === "tốt").length === 2 && new Set(viet).size === viet.length, "câu nói lặp từ, câu viết lại không lặp"); return motLuaChon(q, /là tự nhiên/); } },
  // Tiếng Việt: phá vỡ quy tắc ngôn ngữ (Bài 2)
  { has: "Ông tưới khu vườn bằng một bài hát cũ", right: (q) => { const s = trongNgoac(q.q)[0], voi = /tưới .* bằng một (\S+ \S+)/.exec(s)[1]; assert.ok(duCau(s) && !/[,;:]/.test(s) && !DUNG_VOI["tưới"].includes(voi), "trật tự, dấu câu như thường; chỉ cách ghép từ là lạ"); return motLuaChonF(q, (o) => o.startsWith(`Ghép «tưới» với «${voi}»`)); } },
  { has: "chữ «chiều» ở cuối dòng thứ hai", right: (q) => { const ls = dongTho(q); assert.ok(lucBat(ls) && /không còn chiều\.$/.test(ls[1])); return motLuaChon(q, /^Nỗi vắng vẻ, hiu hắt/); } },
  { has: "vốn gọi tên sự vật nhưng lại được dùng để chỉ hoạt động", right: (q) => { const m = /cũng (\S+ \S+) với/.exec(trongNgoac(q.q)[0]); assert.ok(m, "từ đứng sau «cũng», trước «với» làm vị ngữ"); return motLuaChonF(q, (o) => boNgoac(o) === m[1]); } },
  { has: "Cách nói «nghe mùa thu chín»", right: (q) => motLuaChon(q, /nhiều giác quan/) },
  { has: "của Hồ Xuân Hương sắp xếp từ ngữ", right: (q) => { const ls = dongTho(q); assert.deepEqual(ls, ["Xiên ngang mặt đất, rêu từng đám,", "Đâm toạc chân mây, đá mấy hòn."]);
    [["Xiên ngang", "rêu từng đám"], ["Đâm toạc", "đá mấy hòn"]].forEach(([hd, sv], i) => assert.ok(ls[i].startsWith(hd) && thuong(ls[i]).endsWith(sv), "hành động đứng đầu dòng, sự vật đứng cuối dòng")); return motLuaChon(q, /^Đưa hành động lên trước, tên sự vật xuống sau$/); } },
  { has: "Viết lại dòng thơ «Thấp thoáng sau mưa mấy mái nhà.»", right: (q) => { const g = trongNgoac(q.q)[0]; assert.ok(!duCau(g) && !thieu(g), "dòng thơ đủ chủ ngữ, vị ngữ nhưng vị ngữ đứng trước"); return motLuaChonF(q, (o) => duCau(o) && thuong(chuNgu(o)) === thuong(chuNgu(g))); } },
  { has: "Nắng rót mật xuống những mái phố", right: (q) => motLuaChonF(q, (o) => loaiVB(o) === "văn chương") },
  { has: "Cụm «một nắm gió đồng»", right: (q) => { assert.ok(/gói cho tôi một nắm gió đồng/.test(q.q)); return motLuaChon(q, /^Chút hơi thở quê nhà/); } },
  { has: "Dấu hai chấm trong dòng thơ «Cửa khép: trăng còn lại ngoài sân.»", right: (q) => { const sau = trongNgoac(q.q)[0].split(":")[1]; assert.ok(!/[,“"–]| là | nghĩa /.test(sau), "sau dấu hai chấm không phải lời nói, phần liệt kê, lời giải thích"); return motLuaChon(q, /^Khiến ta ngừng một nhịp/); } },
  { has: "vừa đảo trật tự từ ngữ, vừa ghép những từ ngữ trái lẽ thường", right: (q) => { const dao = (o) => !/^Một tiếng gà trưa/.test(o), la = (o) => Object.keys(GHEP_LA).some((k) => coTu(o, k) && GHEP_LA[k] !== "âm thanh");
    assert.equal(new Set(q.o.map((o) => [dao(o), la(o)].join())).size, 4, "bốn câu là bốn trường hợp đảo – không đảo, ghép lạ – ghép thường"); return motLuaChonF(q, (o) => dao(o) && la(o)); } },
  // Tiếng Việt: lỗi về thành phần câu (Bài 4)
  { has: "Câu nào dưới đây thiếu chủ ngữ", right: (q) => { assert.equal(q.o.filter(duCau).length, 3); return motLuaChonF(q, (o) => thieu(o) === "cn"); } },
  { has: "mới chỉ là một cụm từ, chưa phải là câu", right: (q) => { assert.equal(q.o.filter(duCau).length, 3); return motLuaChonF(q, (o) => thieu(o) === "cn+vn"); } },
  { has: "mắc lỗi vì người viết nhầm lẫn điều gì", right: (q) => { const s = trongNgoac(q.q)[0]; assert.ok(thieu(s) === "vn" && khung(s).includes("cx"), "câu có chủ ngữ, phần chêm xen, thiếu vị ngữ"); return motLuaChonF(q, (o) => o.includes(`«${chuNgu(s)}» đã là vị ngữ`)); } },
  { has: "Đọc sách không chỉ cho ta thêm hiểu biết.» chưa trọn vẹn", right: (q) => motLuaChonF(q, (o) => /không chỉ .+ mà còn /.test(o)) },
  { has: "Đang bơi giữa hồ một đàn vịt trời", right: (q) => { const s = trongNgoac(q.q)[0], sua = trongNgoac(q.x)[0]; assert.ok(!thieu(s) && !duCau(s) && duCau(sua) && thuong(chuNgu(sua)) === thuong(chuNgu(s)), "đủ thành phần nhưng vị ngữ đứng trước; câu sửa giữ chủ ngữ"); return motLuaChon(q, /^Nêu hoạt động trước, gọi tên con vật sau/); } },
  { has: "đã là một câu đủ chủ ngữ, vị ngữ", right: (q) => motLuaChonF(q, duCau) },
  { has: "Cả đội ngồi bệt xuống cỏ. Mệt. Nhưng vui.", right: (q) => { const cs = cauVan(trongNgoac(q.q)[0]); assert.ok(cs.length === 3 && duCau(cs[0]) && cs.slice(1).every((c) => thieu(c) === "cn"), "câu đầu đủ, hai câu sau thiếu chủ ngữ"); return motLuaChon(q, /^Câu trước đã cho biết ai mệt, ai vui/); } },
  { has: "Hai câu sau bị ngắt sai", right: (q) => { const cs = cauVan(trongNgoac(q.q)[0]); assert.ok(thieu(cs[0]) === "cn+vn" && duCau(cs[1])); return motLuaChonF(q, (o) => cauVan(o).every(duCau)); } },
  { has: "Để các bạn vùng lũ có sách vở đến trường", right: (q) => { const s = trongNgoac(q.q)[0], them = trongNgoac(q.x).find((x) => /^…,/.test(x)); assert.ok(thieu(s) === "cn+vn" && duCau(s.replace(/\.$/, "") + them.slice(1)), "dòng chỉ có trạng ngữ; viết tiếp như lời giải thì đủ câu"); return motLuaChon(q, /^Mục đích của một việc, chưa rõ ai làm và làm gì$/); } },
  { has: "Về dòng «Trong căn bếp nhỏ thơm mùi bánh mới của bà.»", right: (q) => { const s = trongNgoac(q.q)[0], them = trongNgoac(q.o[1])[0];
    return tf(q, [[/^Đây mới chỉ là phần chỉ nơi chốn/, () => khung(s).join() === "tn"], [/^Có thể viết tiếp cho thành câu/, () => duCau(s.replace(/\.$/, "") + them.slice(1))],
      [/^Bỏ chữ «Trong», thêm «lúc nào cũng» trước «thơm»/, () => { const c = s.replace(/^Trong /, "").replace("thơm", "lúc nào cũng thơm"); return duCau(c[0].toUpperCase() + c.slice(1)); }], [/^Thay dấu chấm bằng dấu chấm than/, () => duCau(s)]]); } },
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
// chữ trích trong «» ở đề bài, lựa chọn, lời giải của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ) hoặc trong chính câu ấy; câu thơ ngăn bằng « / »
const NGOAI = ["hiệu ứng thanh lọc"];
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ").toLowerCase();
  [q.q].concat(q.o || [], q.x).forEach((s) => trongNgoac(s).map((x) => x.replace(/…$/, "").replace(/^…/, "")).filter((x) => tieng(x).length > 1 && !NGOAI.includes(x))
    .forEach((x) => x.split(" / ").forEach((y) => assert.ok(t.includes(y.trim().toLowerCase().replace(/[.,]$/, "")), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
});

/* ---------- ma trận, đoạn đọc, chủ đề, câu Viết, note ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const demLv = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = demLv(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// câu riêng chỉ ở ô có rút (không ô nào chỉ để lấy bù)
rieng.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + ten.get(q)));
// năm chủ đề đọc hiểu theo tên Bài 1–5 (mục lục của sách in năm 2026), mỗi chủ đề [1, 1, 1]
const BAI = ["Câu chuyện và điểm nhìn trong truyện kể", "Cấu tứ và hình ảnh trong thơ trữ tình", "Cấu trúc của văn bản nghị luận", "Tự sự trong truyện thơ dân gian và trong thơ trữ tình", "Nhân vật và xung đột trong bi kịch"];
assert.deepEqual(TOPICS.slice(0, 5), BAI, "năm chủ đề đọc hiểu theo tên Bài 1–5, đứng đầu ma trận");
BAI.forEach((t) => assert.deepEqual(M[t], [1, 1, 1], t + ": ma trận [1, 1, 1]"));
Object.keys(PSG).forEach((id) => {
  const qs = kho.filter((q) => q.p === id && q.type !== "essay");
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu chấm tự động mức 1-2-3");
  assert.ok(qs.every((q) => q.topic === qs[0].topic && BAI.includes(q.topic)), "đoạn " + id + ": câu cùng một chủ đề đọc hiểu");
});
assert.deepEqual(kho.filter((q) => q.p && q.type === "essay").map((q) => q.src + " " + q.p), [S.de2 + " san-ga"], "chỉ câu Viết của Đề 2 (phân tích bài thơ) gắn đoạn đọc");
// mỗi đề cố định đúng hai đoạn đọc: một đoạn của Bài 1–2, một đoạn của Bài 3–5; chủ đề đọc hiểu không có đoạn trong đề: ba câu lẻ mức 1-2-3
[d1, d2].forEach((b, i) => {
  const ps = [...new Set(b.questions.filter((q) => q.p).map((q) => q.p))], bai = ps.map((pp) => BAI.indexOf(b.questions.find((q) => q.p === pp).topic));
  assert.equal(ps.length, 2, `Đề ${i + 1}: hai đoạn đọc`);
  assert.ok(bai[0] >= 0 && bai[0] <= 1 && bai[1] >= 2, `Đề ${i + 1}: một đoạn của Bài 1–2, một đoạn của Bài 3–5`);
  BAI.filter((_, k) => !bai.includes(k)).forEach((t) => assert.deepEqual(b.questions.filter((q) => q.topic === t && !q.p).map((q) => q.lv), [1, 2, 3], `Đề ${i + 1}, ${t}: ba câu lẻ mức 1-2-3`));
});
// câu riêng: mỗi bài một đoạn đọc, Bài 5 hai đoạn; mỗi bài khác thêm một câu lẻ
{
  const psR = (t) => [...new Set(rieng.filter((q) => q.topic === t && q.p).map((q) => q.p))];
  BAI.forEach((t, k) => assert.equal(psR(t).length, k === 4 ? 2 : 1, `câu riêng, ${t}: ${k === 4 ? 2 : 1} đoạn`));
  BAI.forEach((t, k) => assert.equal(rieng.filter((q) => q.topic === t && !q.p).length, k === 4 ? 0 : 1, `câu riêng, ${t}: ${k === 4 ? 0 : 1} câu lẻ`));
}
// câu lẻ đọc hiểu: tự có đoạn trích ngắn trong đề bài hay hỏi điều không phụ thuộc đoạn nào (không trỏ tới «đoạn trích», «văn bản trên»)
kho.filter((q) => BAI.includes(q.topic) && !q.p).forEach((q) => assert.ok(!/(đoạn trích|văn bản trên|bài thơ trên|trong bài cùng)/.test(q.q), "câu lẻ trỏ tới đoạn đọc: " + ten.get(q)));
// ngữ liệu: Bài 1 truyện ngắn, Bài 2 thơ trữ tình (một bài Việt Nam, một bài nước ngoài), Bài 3 văn bản nghị luận, bài phát biểu, Bài 4 truyện thơ Nôm và thơ trữ
// tình có yếu tố tự sự, Bài 5 hai trích đoạn bi kịch
const loai = (id) => { const tt = PSG[id].title; return /truyện ngắn/.test(tt) ? "truyện ngắn" : /truyện thơ Nôm/.test(tt) ? "truyện thơ" : /bi kịch của/.test(tt) ? "bi kịch" : /– thơ /.test(tt) ? "thơ" : /nghị luận|bài phát biểu/.test(tt) ? "nghị luận" : null; };
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t) => kho.filter((q) => q.topic === t && q.p).map((q) => q.p).filter((x, i, a) => a.indexOf(x) === i).map(loai).sort().join(", ");
assert.deepEqual(BAI.map(loaiCua), ["truyện ngắn, truyện ngắn", "thơ, thơ", "nghị luận, nghị luận", "thơ, truyện thơ", "bi kịch, bi kịch"], "loại văn bản của từng bài");
// không dùng văn bản đọc, thực hành đọc của tập một
const VB_SACH = ["Vợ nhặt", "Chí Phèo", "Cải ơi", "Nhớ đồng", "Tràng giang", "Con đường mùa đông", "«Thời gian»", "Cầu hiền chiếu", "Chiếu cầu hiền", "Tôi có một ước mơ", "Một thời đại trong thi ca", "Tiếp xúc với tác phẩm",
  "Tiếp xúc với nghệ thuật", "Lời tiễn dặn", "Tiễn dặn người yêu", "Dương phụ hành", "Thuyền và biển", "Nàng Ờm", "Sống, hay không sống", "Hăm-lét", "Cửu Trùng Đài", "Vũ Như Tô", "Prô-mê-tê"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách: ${v}`)));
// tiếng Việt: ba chủ đề theo mục Thực hành tiếng Việt của Bài 1 và Bài 3 (ngôn ngữ nói, ngôn ngữ viết), Bài 2 (phá vỡ quy tắc), Bài 4 (lỗi về thành phần câu)
const NN = "Đặc điểm cơ bản của ngôn ngữ nói và ngôn ngữ viết", PV = "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường", TPC = "Lỗi về thành phần câu và cách sửa";
assert.deepEqual(TOPICS.slice(5), [NN, PV, TPC, "Viết"], "ba chủ đề tiếng Việt rồi Viết");
assert.ok(kho.filter((q) => [NN, PV, TPC].includes(q.topic)).every((q) => !q.p), "câu tiếng Việt không có đoạn đọc");
// chủ đề đủ câu để ôn riêng: mỗi chủ đề của ma trận (trừ Viết) từ 10 câu chấm tự động ngay trong kho này
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động trong kho này"));
const VAN11 = BANKS.filter((b) => b.file === "11-van.js");
const cauVan11 = VAN11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
// câu Viết: chỉ tự luận, tự chấm 4 điểm, đủ bốn kiểu bài Viết của tập một (Đề 1 Bài 3–4, Đề 2 Bài 2, hai câu riêng Bài 1 và Bài 5)
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 2) === r.p * 2 && r.p > 0), "điểm từng ý là bội của 0,5 để khi tự chấm có mức «Một phần» (levels của js/quiz.js): " + q.q.slice(0, 50));
  assert.ok(/khoảng 600 chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
const KIEU = [[1, /một bài nghị luận .*chọn một truyện ngắn .*phân tích nét riêng trong cách kể/], [2, /Bài thơ .* có nét gì độc đáo về cấu tứ và hình ảnh\? Hãy phân tích/],
  [3, /Quan tâm, kết nối với những người sống quanh mình.*một bài nghị luận/], [5, /một báo cáo nghiên cứu .*số liệu bạn tự thu thập.*trích dẫn ghi rõ nguồn/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.equal(viet.length, 4, "bốn câu Viết");
const kieuCua = (q) => KIEU.find(([, re]) => re.test(q.q))[0];
assert.deepEqual([S.de1, S.de2].map((id) => kieuCua(viet.find((q) => q.src === id))), [3, 2], "câu Viết của hai đề cố định: Bài 3 (vấn đề xã hội), Bài 2 (tác phẩm thơ)");
assert.deepEqual(viet.filter((q) => q.src === S.pool).map(kieuCua).sort(), [1, 5], "hai câu Viết riêng: Bài 1 (tác phẩm truyện), Bài 5 (báo cáo nghiên cứu)");
// note (X86, 16/12/2026): phạm vi, trọng tâm, nhắc trường kiểm tra khác; không số câu từng mức, không «Có lời giải từng câu», không câu về đề chung của Sở
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 11 tập một, Bài 1–5/.test(b.note) && /trọng tâm Bài 3–5/.test(b.note) && /Trường kiểm tra khác thì xem đề cương của trường\.$/.test(b.note), b.id + ": note ghi phạm vi, trọng tâm, nhắc đề cương");
  assert.ok(!/câu mức|Có lời giải|Sở GD&ĐT|ma trận|chủ đề ghi theo/.test(b.note), b.id + ": note không ghi số câu từng mức, lời giải, đề chung của Sở");
});
assert.ok(p.note.length < d1.note.length, "note của đề ngẫu nhiên ngắn");
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "ck1-l11");
  assert.ok(k, "có kì thi ck1-l11");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "ck1-l11 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–5, trọng tâm Bài 3–5\./.test(k.scope), "phạm vi của ck1-l11 ghi Ngữ văn Bài 1–5, trọng tâm Bài 3–5");
}
// không hỏi quê quán, nơi ở của tác giả; không viết theo đơn vị hành chính cũ (sách in năm 2026 sửa các chú thích địa danh)
kho.forEach((q) => { const t = [q.q, q.x].concat(q.o || [], q.p ? [PSG[q.p].title, PSG[q.p].text] : []).join(" ");
  assert.ok(!/(^|[^\p{L}])(huyện|quận|tỉnh|thị xã)([^\p{L}]|$)|63 tỉnh|quê ở|quê của/u.test(t), "quê quán, đơn vị hành chính: " + ten.get(q)); });

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.every((q) => ["mc", "tf4", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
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
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = VAN11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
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
    assert.ok(ps.length <= 1, t + ": nhiều nhất một đoạn");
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
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 11; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc đi trọn
// (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN11, t, { id: "chu-de", title: t });
  const co = cauVan11.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 11 có ${co} câu`);
  assert.equal(tb.n, Math.min(co, Quiz.TOPIC_N), `Ôn chủ đề «${t}»: rút ${Math.min(co, Quiz.TOPIC_N)} câu`);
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
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề; đề “Ôn chủ đề” rút chung câu cùng chủ đề), lời dặn của ba đề, và mọi cặp câu cùng chủ đề
   của kho này với các kho Ngữ văn 11 khác (đề “Ôn chủ đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở
   xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay
   đoạn đọc (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type !== "mc") return [];
  const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " ");
  return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2);
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van11-ck1-", "") + " lời dặn", loi: b.note }));
const doanKhac = new Map(); // đoạn đọc của câu ở kho khác
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const pb = b.p ? doanKhac.get(b) || PSG[b.p] : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(pb && b.p !== a.p ? [pb.title + " " + pb.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
// câu cùng chủ đề ở các kho Ngữ văn 11 khác («phá vỡ quy tắc»: kho giữa kì II, cuối năm; kho làm sau dùng lại chữ chủ đề thì tự được dò)
const tenKhac = new Map(), cauKhac = VAN11.filter((b) => !/^van11-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => { tenKhac.set(q, b.id + "#" + (i + 1)); if (q.p) doanKhac.set(q, b.passages[q.p]); return q; }));
const CHUNG = TOPICS.filter((t) => t !== "Viết" && cauKhac.some((q) => q.topic === t)), tenAll = (q) => ten.get(q) || tenKhac.get(q);
assert.ok(CHUNG.includes(PV) && cauKhac.filter((q) => q.topic === PV).length >= 20, "kho giữa kì II, cuối năm có câu cùng chủ đề «phá vỡ quy tắc»");
const lo = doLo(kho, tenAll, LOI_DAN).concat(CHUNG.flatMap((t) => doLo(kho.concat(cauKhac).filter((q) => q.topic === t), tenAll).filter((x) => /van11-/.test(x))));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("Vì sao Coóc-đê-li-a chỉ đáp"), b = motCau("Mình khóc vì thương nhân vật");
  const gia = Object.assign({}, b, { x: b.x + " Có người chẳng thèm dùng lời đường mật." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: dùng lời đường"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 10, 12 và các kho Ngữ văn 11 khác: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|10|12)-van\.js$/.test(b.file) || (b.file === "11-van.js" && !/^van11-ck1-/.test(b.id))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  ["van9-", "van10-", "van12-", "van11-gk2-", "van11-ck2-"].forEach((x) => assert.ok(khac.some((o) => o.id.startsWith(x)), "có kho " + x));
  // gần trùng (Rút ra N25; như tests/van10-ck2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "người soạn dịch nghĩa", "dưới đây", "đoạn trích", "đoạn thơ", "đoạn văn", "người viết", "người kể chuyện", "nhân vật trữ tình", "truyện ngắn",
    "bài thơ", "văn bản nghị luận", "bài nghị luận", "luận đề", "luận điểm", "bằng chứng", "yếu tố tự sự", "truyện thơ dân gian", "bi kịch", "ngôn ngữ nói", "ngôn ngữ viết", "thành phần câu",
    "chủ ngữ", "vị ngữ", "trạng ngữ", "trật tự từ", "khoảng 600 chữ", "báo cáo nghiên cứu", "cấu tứ", "hình ảnh"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 10, 12, kho Ngữ văn 11 khác");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 10, 12, kho Ngữ văn 11 khác: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Thạch Lam", "Nam Cao", "Nguyễn Bính", "Phạm Tải", "Ngọc Hoa", "Tản Đà", "Hồ Xuân Hương", "Léc-môn-tốp", "Hai-nơ", "Xô-phô-clơ", "Ăng-ti-gôn", "Crê-ông", "Te-bơ", "Vua Lia", "Coóc-đê-li-a",
  "Gô-nơ-rin", "Ri-gân", "Uy-li-am Sếch-xpia", "Sông Hương", "Ban Giám hiệu", "bác cả Sĩ", "anh Kim", "Trái Đất", "Mặt Trời", "Sơn Tây"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn
// Bài 1–5): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "người soạn dịch nghĩa", "người soạn dịch", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "có tác dụng gì", "Câu chuyện và điểm nhìn trong truyện kể",
  "Cấu tứ và hình ảnh trong thơ trữ tình", "Cấu trúc của văn bản nghị luận", "Tự sự trong truyện thơ dân gian và trong thơ trữ tình", "Nhân vật và xung đột trong bi kịch",
  "Lỗi về thành phần câu và cách sửa", "hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường", "ngôn ngữ nói", "ngôn ngữ viết", "truyện thơ dân gian", "thơ trữ tình", "người kể chuyện",
  "điểm nhìn bên trong", "nhân vật trữ tình", "bài văn nghị luận", "báo cáo nghiên cứu", "dài khoảng 600 chữ"];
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
  assert.ok(SACH.some((f) => /ngu-van-11-tap-1/.test(f)) && SACH.some((f) => /ngu-van-11-tap-2/.test(f)), "OnUp-Book có Ngữ văn 11 hai tập");
  // Ngữ văn 11 hai tập trước tiên, rồi mọi cuốn
  const doc = (fs2) => " " + fs2.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const nv11 = doc(SACH.filter((f) => /ngu-van-11-tap-/.test(f))), sach = doc(SACH);
  const bao = (k, s) => kho.flatMap((q) => truong(q).flatMap((x) => chuoi(x, k).filter((c) => traChu.co(s, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6, sach))].join("\n"));
  assert.deepEqual([...new Set(bao(8, nv11))], [], "chuỗi 8 từ trùng chữ của Ngữ văn 11");
  assert.deepEqual([...new Set(bao(8, sach))], [], "chuỗi 8 từ trùng chữ của sách");
  // ngữ liệu không có trong sách nào ở OnUp-Book (tìm câu đặc trưng sau khi bỏ dấu)
  const thoSach = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Cô Tâm bớt mệt hẳn đi", "hạnh phúc cũng chỉ là một cái chăn hẹp", "Có lần tôi thấy hai cô", "Xuân đã đem mong nhớ trở về", "Cô lái đò kia đi lấy chồng", "Sang hèn chẳng kể chi là", "Nước đi đi mãi không về cùng non",
    "Xiên ngang mặt đất", "Một cánh buồm trắng lẻ loi", "Một cây thông đứng lẻ loi", "chia sẻ tình thương không phải để chia sẻ hận thù", "đưa được trái tim lên đầu lưỡi"]
    .forEach((c) => assert.ok(!thoSach.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van11-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN11 CK1 OK");
