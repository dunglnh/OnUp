// Kiểm tra ngân hàng Ngữ văn 11 giữa kì I của Phiên N11-gk1-van (data/banks/11-van.js, van11-gk1-*), theo mẫu tests/van10-gk1.js,
// tests/van11-ck1.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho
// lớp 11 (đoạn “Chung của các phiên lớp 11” của docs/KE-HOACH-NOI-DUNG.md), đúng chữ chủ đề của kho cuối kì I cho Bài 1–2.
// Nguồn ngữ liệu (tra ngày 25/12/2026; chữ nguyên văn khoá bằng mã băm ở bảng BAM: sửa chữ thì đối chiếu lại nguồn rồi mới đổi mã):
// – «Một đám cưới» của Nam Cao (1942): vi.wikisource.org, isach.info (đoạn trích giống nhau từng chữ), lược bằng […];
// – «Vọng hải đài» của Phạm Hầu: vi.wikisource.org, thivien.net; dị bản «ghi / ghé», «Thềm son / Thềm tim», «Giây phút / Một phút», «hoa nhài / hoa lài»,
//   «hỡi ôi / hỡi ơi» (DI_BAN: không câu nào hỏi vào đó);
// – «Sương rơi» của Nguyễn Vỹ (1935): thivien.net; khổ đầu đối chiếu bài của Trần Hoài Anh (Tạp chí Khoa học Đại học Văn Hiến, tập 6 số 3, 2019);
// – «Cuốc kêu cảm hứng» của Nguyễn Khuyến: vi.wikisource.org, thivien.net (có bản chép «sầu đưa» ở câu 1: không hỏi vào đó);
// – câu thơ trích trong đề bài: «Gió thu» (Tản Đà), «Tương tư» (Nguyễn Bính), «Tống biệt hành» (Thâm Tâm), «Huyền ảo», «Bẽn lẽn» (Hàn Mặc Tử): thivien.net;
//   «Dáng đứng Việt Nam» (Lê Anh Xuân): vi.wikisource.org;
// – người soạn tự dịch: «Ca-stan-ca» (Sê-khốp, ru.wikisource.org, «Каштанка», 1887), «Con báo» (Rin-cơ, de.wikisource.org, «Der Panther»), câu thơ của Ta-go
//   («Stray Birds», bài 6, Project Gutenberg). Từng cụm của nguyên văn đi với chữ của lời dịch ở bảng DICH.
// Đọc lại bằng code: số khổ, số dòng, số chữ của ba bài thơ; thể thất ngôn bát cú của «Cuốc kêu cảm hứng» (vần bằng ở câu 1, 2, 4, 6, 8, đối ở câu 3–4, 5–6);
// chỗ khác nhau giữa hai khổ «Gió thu»; ngôi kể của bốn truyện (NGOI); trật tự kể và trật tự thời gian của «Chiếc ghế nhựa xanh», truyện ông Bảy.
// Rồi CHECKS tính lại đáp án từng câu chấm tự động (mỗi câu khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý); câu tiếng Việt theo bảng
// trong script: tiếng của lời nói hằng ngày (KHAU_NGU, KHEN_MIENG), tiếng thừa (THUA), từ ngữ chỉ rõ nghĩa tại chỗ (CHI_TRO), giọng của từng kiểu người (GIONG), từ vốn dùng cho
// người (CUA_NGUOI), hai phần đứng liền nhau trong câu nói xuôi mà bị tách ra ở dòng thơ (lienNhau), những thứ người ta vẫn ủ (U_THAT), từ chỉ ý nghĩ trong đầu (BEN_TRONG).
// Kiểm tra ma trận (hai chủ đề đọc hiểu theo tên Bài 1, 2, mỗi chủ đề [2, 2, 2]; hai chủ đề tiếng Việt theo mục Thực hành tiếng Việt của Bài 1, 2, mỗi chủ đề
// [3, 2, 1]; Viết [0, 0, 1]); mỗi đề cố định đúng hai đoạn đọc 3 câu mức 1-2-3 (một truyện, một bài thơ) và ba câu lẻ mức 1-2-3 mỗi chủ đề đọc hiểu; phần câu
// riêng bốn đoạn; Viết chỉ có tự luận, đủ hai kiểu bài Viết của Bài 1–2), ngữ liệu (không dùng văn bản đọc, thực hành đọc, bài viết tham khảo của sách; tác giả đã
// mất trên 50 năm ở MAT; không đơn vị hành chính cũ), note, lịch thi, dạng câu (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn
// hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và cộng lại không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề), đề bài không trùng, rút thử (đúng ma trận, trọn đoạn; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề”, dò lộ đáp án
// giữa mọi cặp câu của kho, lời dặn, và giữa mọi cặp câu cùng chủ đề của kho này với các kho Ngữ văn 11 khác; so với kho cuối kì I (đáp án, chuỗi 6 từ của đề
// bài, câu ví dụ không trùng), với kho Ngữ văn 9, 10, 12 và các kho Ngữ văn 11 khác (đề bài không gần trùng, đoạn đọc không dùng lại câu văn); có OnUp-Book thì so
// mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in
// dòng dò lộ. Chạy: node tests/van11-gk1.js → in VAN11 GK1 OK.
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
const S = { de1: "van11-gk1-de1", de2: "van11-gk1-de2", pool: "van11-gk1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const van = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC").replace(/^(ngh|ng|nh|gh|gi|kh|ph|th|tr|ch|qu|[bcdđghklmnprstvx])/, "");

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
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van11-gk1-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const khongCo = (id, ...s) => { s.forEach((x) => assert.ok(!doan(id).includes(x), `đoạn ${id} không được có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}: ${JSON.stringify(ok)}`); return ok[0]; };
const motLuaChon = (q, re, at) => motLuaChonF(q, (o) => re.test(o), at);
const tf = (q, rules) => q.o.map((o) => { const r = rules.filter(([re]) => re.test(o)); assert.equal(r.length, 1, "mỗi ý khớp đúng một cách tính: " + o); return r[0][1](o); });
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const trongNgoac = (s) => [...String(s).matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const coTu = (s, w) => new RegExp(`(^|[^\\p{L}])${w}([^\\p{L}]|$)`, "iu").test(s);
const thuTu = (s, ...xs) => { const v = xs.map((x) => s.indexOf(x)); assert.ok(v.every((x) => x >= 0), "thiếu một trong: " + xs.join(" | ")); return v.every((x, i) => i === 0 || x > v[i - 1]); };
// câu lựa chọn (đáp án đứng đầu mảng) không được viết xuống dòng; đề bài thì được (L66: app giữ dấu xuống dòng của đề bài)
kho.forEach((q) => (q.o || []).forEach((o) => assert.ok(!/\n/.test(o), `${ten.get(q)}: lựa chọn có dấu xuống dòng`)));

/* ---------- chữ nguyên văn: khoá bằng mã băm ---------- */
// phần nguyên văn của đoạn đọc: bỏ lời dẫn, chú thích trong ngoặc đơn đầu dòng, dấu lược […]
const nguyenVan = (id) => doan(id).split("\n").filter((l) => !/^\(/.test(l) && l.trim() !== "[…]").join("\n").replace(/\s*\[…\]/g, "").trim();
const bam = (s) => crypto.createHash("sha256").update(String(s).normalize("NFC").replace(/\s+/g, " ").trim()).digest("hex").slice(0, 16);
const gioThu = motCau("Bài «Gió thu» của Tản Đà");
const GIO_THU = gioThu.q.split("\n\n").slice(1, 3).map((k) => k.split("\n"));
const BAM = { "mot-dam-cuoi": "90882689cd5084a7", "vong-hai-dai": "1d99bf75f26340ee", "suong-roi": "2da2bff06fcaa805", "cuoc-keu": "7b51aa00d6c02305", "gio-thu": "d872daf3130f3930" };
[["mot-dam-cuoi", nguyenVan("mot-dam-cuoi")], ["vong-hai-dai", nguyenVan("vong-hai-dai")], ["suong-roi", nguyenVan("suong-roi")], ["cuoc-keu", nguyenVan("cuoc-keu")], ["gio-thu", GIO_THU.flat().join("\n")]].forEach(([id, s]) =>
  assert.equal(bam(s), BAM[id], `${id}: chữ đã đổi so với bản đối chiếu nguồn (đối chiếu lại rồi sửa BAM), mã nay là ${bam(s)}`));
// tác giả đã mất trên 50 năm (năm mất), có mặt ở tên đoạn hay đề bài
const MAT = { "Nam Cao": 1951, "Phạm Hầu": 1944, "Nguyễn Vỹ": 1971, "Nguyễn Khuyến": 1909, "Sê-khốp": 1904, "Rin-cơ": 1926, "Tản Đà": 1939, "Hàn Mặc Tử": 1940, "Nguyễn Bính": 1966, "Thâm Tâm": 1950, "Lê Anh Xuân": 1968, "Ta-go": 1941 };
Object.entries(MAT).forEach(([t, n]) => { assert.ok(n < 1976, t + " mất trên 50 năm"); assert.ok(kho.some((q) => (q.q + (q.p ? PSG[q.p].title : "")).includes(t)), "có tác phẩm của " + t); });
Object.entries(PSG).forEach(([id, x]) => assert.ok(Object.keys(MAT).some((t) => x.title.includes(t)) || /người soạn viết/.test(x.title), `đoạn ${id}: tên đoạn ghi tác giả đã mất trên 50 năm hoặc người soạn viết`));
// không hỏi vào chỗ có dị bản
const DI_BAN = ["ghi những ai", "Thềm son", "Giây phút", "giây phút", "hoa nhài", "Hỡi ôi", "đưa sầu"];
kho.filter((q) => q.type !== "essay").forEach((q) => DI_BAN.forEach((x) => assert.ok(![q.q, q.x].concat(q.o || []).join(" ").includes(x), `${ten.get(q)}: hỏi vào chỗ có dị bản «${x}»`)));
// câu thơ trích trong đề bài đúng chữ nguồn
[["Nguyễn Bính viết", "Thôn Đoài ngồi nhớ thôn Đông"], ["Thâm Tâm viết", "Bóng chiều không thắm, không vàng vọt, / Sao đầy hoàng hôn trong mắt trong?"], ["Trong bài «Huyền ảo»", "Tôi cũng trăng mà nàng cũng trăng."],
  ["Trăng nằm", "Trăng nằm sóng soải trên cành liễu"], ["Lê Anh Xuân", "Chỉ để lại cái dáng-đứng-Việt-Nam tạc vào thế kỷ"]].forEach(([has, t]) => assert.ok(motCau(has).q.includes(t), "câu thơ trích đúng nguồn: " + t));

/* ---------- lời dịch của người soạn: cụm của nguyên văn và chữ phải có trong lời dịch ---------- */
const DICH = {
  "con-bao": [["Sein Blick", "Ánh mắt nó"], ["vom Vorübergehn der Stäbe", "những chấn song cứ lướt qua"], ["so müd geworden, daß er nichts mehr hält", "đã mỏi đến mức chẳng giữ lại được gì"], ["als ob es tausend Stäbe gäbe", "như có cả nghìn chấn song"],
    ["hinter tausend Stäben keine Welt", "sau nghìn chấn song, không còn thế giới"], ["im allerkleinsten Kreise dreht", "xoay trong vòng tròn bé nhất"], ["ein Tanz von Kraft um eine Mitte", "điệu múa của sức lực quanh một tâm điểm"],
    ["betäubt ein großer Wille steht", "một ý chí lớn đứng sững, tê dại"], ["Nur manchmal schiebt der Vorhang der Pupille", "Chỉ đôi khi, bức màn của con ngươi"], ["Dann geht ein Bild hinein", "Khi ấy một hình ảnh đi vào"], ["der Glieder angespannte Stille", "sự im lìm căng cứng của tứ chi"],
    ["hört im Herzen auf zu sein", "tắt hẳn trong tim"]],
  "ca-stan-ca": [["на две очень неравные части: на хозяев и на заказчиков", "hai phần rất không đều nhau: chủ và khách hàng"], ["первые имели право бить её", "loại thứ nhất có quyền đánh nó"], ["вторых она сама имела право хватать за икры", "chính nó có quyền đớp vào bắp chân"],
    ["завиляла хвостом", "ve vẩy đuôi"], ["где лучше — у незнакомца или у столяра?", "ở đâu tốt hơn, nhà người lạ hay nhà bác thợ mộc?"], ["обстановка бедная и некрасивая", "bày biện nghèo nàn, xấu xí"], ["кроме кресел, дивана, лампы и ковров, у него нет ничего", "ngoài mấy chiếc ghế bành, cái đi văng, cây đèn và những tấm thảm, ông chẳng có gì cả"],
    ["комната кажется пустою", "căn phòng cứ như bỏ trống"], ["вся квартира битком набита вещами", "chật ních đồ đạc"], ["куча стружек", "đống vỏ bào"], ["не пахнет ничем", "chẳng có mùi gì"], ["всегда стоит туман", "lúc nào cũng mù mịt"], ["пахнет клеем, лаком и стружками", "mùi keo, mùi sơn, mùi vỏ bào"], ["он даёт много есть", "ông cho ăn nhiều"],
    ["ни разу не ударил её, не затопал ногами", "không đánh nó lấy một cái, không giậm chân"], ["ею овладела грусть", "một nỗi buồn ập đến"], ["уютное местечко под верстаком", "cái góc ấm cúng dưới gầm ghế bào"]],
};
Object.entries(DICH).forEach(([id, cap]) => { assert.ok(thuTu(doan(id), ...cap.map((c) => c[1])), `${id}: các cụm của lời dịch theo thứ tự nguyên văn`); });

/* ---------- thơ ---------- */
const khoTho = (id) => doan(id).split("\n\n").map((k) => k.split("\n").filter((l) => l.trim() && !/^\(/.test(l)));
assert.ok(khoTho("vong-hai-dai").length === 4 && khoTho("vong-hai-dai").every((k) => k.length === 4 && k.every((l) => tieng(l).length === 7)), "«Vọng hải đài»: bốn khổ, mỗi khổ bốn dòng bảy chữ");
assert.ok(khoTho("suong-roi").length === 3 && khoTho("suong-roi").flat().every((l) => tieng(l).length === 2), "«Sương rơi»: ba khổ, dòng nào cũng hai chữ");
assert.ok(khoTho("con-bao").length === 3 && khoTho("con-bao").every((k) => k.length === 4), "«Con báo»: ba khổ, mỗi khổ bốn dòng như nguyên văn");
const CUOC = khoTho("cuoc-keu").flat();
{ // thất ngôn bát cú: tám câu bảy chữ, vần bằng cuối câu 1, 2, 4, 6, 8, tiếng 2 – 4 – 6 đổi thanh, đối ở câu 3–4, 5–6
  assert.ok(CUOC.length === 8 && CUOC.every((l) => tieng(l).length === 7), "«Cuốc kêu cảm hứng»: tám câu bảy chữ");
  const cuoi = [0, 1, 3, 5, 7].map((i) => tieng(CUOC[i]).pop()); assert.ok(cuoi.every((t) => thanh(t) === "B" && van(t) === van(cuoi[0])), "vần bằng: " + cuoi.join(", "));
  assert.ok(CUOC.every((l) => { const w = tieng(l).map(thanh); return w[1] !== w[3] && w[3] !== w[5]; }), "tiếng 2, 4, 6 đổi thanh");
  const cap = (i, xs) => { const a = tieng(CUOC[i].toLowerCase()).join(" "), b = tieng(CUOC[i + 1].toLowerCase()).join(" "); return xs.every(([x, y]) => a.split(x)[0].split(" ").length === b.split(y)[0].split(" ").length && a.includes(x) && b.includes(y)); };
  assert.ok(cap(2, [["năm canh", "sáu khắc"], ["máu chảy", "hồn tan"], ["đêm hè", "bóng nguyệt"], ["vắng", "mờ"]]) && cap(4, [["có phải", "hay là"], ["tiếc xuân", "nhớ nước"], ["đứng gọi", "nằm mơ"]]), "đối ở câu 3–4 và 5–6");
}
// «Gió thu»: hai khổ bốn dòng bảy chữ, dòng nào cũng ứng với một dòng của khổ kia
assert.ok(GIO_THU.length === 2 && GIO_THU.every((k) => k.length === 4 && k.every((l) => tieng(l).length === 7)), "«Gió thu»: hai khổ bốn dòng bảy chữ");

/* ---------- truyện: ngôi kể theo đại từ của người kể trong lời kể ---------- */
const loiKe = (s) => String(s).split("\n").filter((l) => !/^[–(]/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoi = (s) => (coTu(loiKe(s), "tôi") || coTu(loiKe(s), "mình") ? 1 : 3);
const NGOI = { "bat-thu-hai": 1, "ca-stan-ca": 3, "hai-trang": 1 };
Object.entries(NGOI).forEach(([id, n]) => assert.equal(ngoi(doan(id).replace(/khắp mình/g, "khắp người")), n, `đoạn ${id}: người kể ngôi thứ ${n}`));
assert.ok(!coTu(loiKe(doan("mot-dam-cuoi")), "tôi") && /ông buồn lắm/.test(doan("mot-dam-cuoi")) && /Bà vui vẻ/.test(doan("mot-dam-cuoi")), "«Một đám cưới»: người kể ngôi thứ ba, gọi nhân vật là «ông», «bà»");

/* ---------- bảng tiếng Việt ---------- */
// tiếng gọi đáp, tiếng đệm của lời nói hằng ngày
const KHAU_NGU = ["hả", "trời ơi", "ừ thì", "đấy", "nào", "đó", "ờ", "nha"];
const khauNgu = (s) => KHAU_NGU.filter((w) => coTu(s, w));
const KHEN_MIENG = ["xịn sò", "hết sảy", "bá cháy", "oách xà lách"]; // tiếng khen buột miệng
const TRANG_TRONG = ["kính thưa", "đề nghị", "xem xét", "bổ sung"];
const DUA_DAY = ["ờ", "nói chung là", "à mà"];
const THUA = [/^Cái \p{Lu}\p{Ll}+ nó /u, /(hát) thì nó \1/];
const CHI_TRO = ["cái này", "đây", "cái kia"];
const GIONG = { "thối đất": "người nhà nông", "vượt mức trung bình": "báo cáo", "chơi lại ván mới": "trò chơi", "Hỡi cơn mưa": "thơ" };
const CUA_NGUOI = ["ngồi", "nhớ"]; // hoạt động của người, không nói về làng xóm
const GHEP_LA = [/^Mưa đếm/, /^Tháng Chạp rón rén/, /ru buổi trưa/]; // chủ thể không làm được việc ấy
const BEN_TRONG = ["thầm", "nhớ", "Lòng ông"]; // điều diễn ra trong đầu, trong lòng: máy quay không ghi được
const U_THAT = ["ấm chè", "rơm", "giá đỗ"]; // những thứ người ta vẫn ủ
const GIAC_QUAN = { "tiếng": "nghe", "ngân": "nghe", "xanh": "nhìn", "bóng": "nhìn", "lả": "nhìn", "hương": "ngửi" };
const giacQuan = (o) => new Set(Object.keys(GIAC_QUAN).filter((w) => coTu(o, w)).map((w) => GIAC_QUAN[w]));
const cungTieng = (a, b) => tieng(a.toLowerCase()).sort().join(" ") === tieng(b.toLowerCase()).sort().join(" ");
// hai phần trong «» của lựa chọn đứng liền nhau trong dòng thơ hay không
const lienNhau = (dong, o) => { const w = tieng(dong.toLowerCase()), [a, b] = trongNgoac(o).map((x) => tieng(x.toLowerCase())); const at = (t) => w.findIndex((_, i) => t.every((x, j) => w[i + j] === x)); assert.ok(at(a) >= 0 && at(b) >= 0, "có trong dòng thơ: " + o); return at(a) + a.length === at(b); };

/* ---------- đáp án tính lại bằng code ---------- */
const [VHD_DAU, VHD_CUOI] = (() => { const l = khoTho("vong-hai-dai").flat(); return [l[0], l[l.length - 1]]; })();
const [NHIM, BO] = doan("hai-trang").split("\n\n");
const CHECKS = [
  // Bài 1: truyện
  { has: "lần lượt bước vào ý nghĩ của hai nhân vật nào", right: (q) => { assert.ok(thuTu(doan("mot-dam-cuoi"), "Bởi vì ông buồn lắm", "Bà vui vẻ", "Lấy một con vợ cho con, có dễ đâu?")); return motLuaChon(q, /^Bố Dần, rồi bà thông gia$/); } },
  { has: "Một người đáp «ngắn ngủn», một người «nói luôn»", right: (q) => coTrong("mot-dam-cuoi", "Nhà sẽ vắng ngắt vắng ngơ", "mười phần xong đến chín phần rồi") && motLuaChon(q, /^Cùng một lễ cưới, nhà này thấy mất mát, nhà kia thấy nhẹ nhõm$/) },
  { has: "Bốn bạn bàn về cách Nam Cao kể đám cưới của Dần", right: (q) => tf(q, [[/^«Chao ôi!/, () => coTrong("mot-dam-cuoi", "Chao ôi! Buồn biết mấy?…") && !/[«–]\s*Chao ôi/.test(doan("mot-dam-cuoi"))],
    [/lời ngọt của bà mẹ chồng có tính toán/, () => coTrong("mot-dam-cuoi", "mười phần xong đến chín phần rồi", "Tội gì không ngọt ngào với người ta cho yên ổn cả")], [/^Hình ảnh «gia đình xẩm»/, () => coTrong("mot-dam-cuoi", "đi lủi thủi trong sương lạnh và bóng tối như một gia đình xẩm lẳng lặng dắt díu nhau đi tìm chỗ ngủ")],
    [/^Đến đoạn rước dâu, lời kể vẫn đi theo ý nghĩ của bố Dần/, () => { const c = doan("mot-dam-cuoi").split("\n").find((l) => /^Đến tối, đám cưới/.test(l)); return /buồn|Chao ôi|\?/i.test(c) || !/thằng bé thì ông bố cõng/.test(c); }]]) },
  { has: "tả cảnh nhìn từ trên cao xuống", right: (q) => motLuaChonF(q, (o) => /^Từ sân thượng/.test(o) && /chỉ còn là/.test(o)) },
  { has: "Ai chẳng biết cụ Hàn thương người nghèo", right: (q) => { assert.ok(/mốc xanh, cụ vẫn nhất định không cho vay/.test(q.q)); return motLuaChon(q, /^Giễu cợt: mượn lời khen/); } },
  { has: "giọng sốt ruột của anh Tân tràn vào lời kể", right: (q) => motLuaChonF(q, (o) => /^Anh Tân /.test(o) && !coTu(o, "tôi") && !/«/.test(o) && /[!?]/.test(o)) },
  { has: "người kể chuyện không biết cái bát thứ hai dành cho ai", right: (q) => coTrong("bat-thu-hai", "bên cửa sổ tầng ba", "Nó nằm dưới gầm bàn, cháu ở trên ấy làm sao trông thấy!") && motLuaChon(q, /không nhìn thấy gầm bàn$/) },
  { has: "báo trước rằng phỏng đoán ấy có chỗ hở", right: (q) => { assert.ok(thuTu(doan("bat-thu-hai"), "hai cái bát, một đôi đũa", "Chắc ông đợi ai mãi không thấy về", "À, của thằng Vện đấy")); return motLuaChon(q, /hai cái bát mà chỉ một đôi đũa/); } },
  { has: "viết lại sáu tuần ấy bằng lời ông Tường", right: (q) => motLuaChonF(q, (o) => coTu(o, "tôi") && !/ông Tường/i.test(o) && !/tin rằng|nghĩ/.test(o) && !/chân bó bột/.test(o)) },
  { has: "ông Bảy đốt một lá thư cũ", right: (q) => { assert.ok(/hôm nay, ông Bảy đốt/.test(q.q) && /năm hai mươi tuổi, ông nhận/.test(q.q) && /tro vừa nguội, ông ra vườn/.test(q.q)); return motLuaChon(q, /nhận lá thư/); } },
  { has: "thang máy kẹt giữa hai tầng", right: (q) => { assert.ok(/chỉ gói trong mười phút/.test(q.q) && /ba năm không nhìn mặt nhau/.test(q.q)); return motLuaChon(q, /phải đối diện/); } },
  { has: "Muốn chỉ kể điều nhìn thấy được", right: (q) => motLuaChonF(q, (o) => !BEN_TRONG.some((w) => o.includes(w))) },
  { has: "Theo cách Ca-stan-ca chia loài người", right: (q) => coTrong("ca-stan-ca", "loại thứ nhất có quyền đánh nó, còn loại thứ hai thì chính nó có quyền đớp vào bắp chân") && motLuaChon(q, /đớp vào bắp chân họ$/) },
  { has: "chê là «nghèo nàn, xấu xí»", right: (q) => coTrong("ca-stan-ca", "nào ghế bào, nào đống vỏ bào", "Nhà người lạ chẳng có mùi gì") && motLuaChon(q, /theo mắt mũi con chó/) },
  { has: "tả siêu thị đúng như một con mèo đi lạc cảm nhận", right: (q) => motLuaChonF(q, (o) => /cá/.test(o) && /chuột/.test(o) && !/[Mm]èo/.test(o)) },
  { has: "Ai kể câu chuyện tối sinh nhật, và kể theo thứ tự nào", right: (q) => { assert.ok(/^TRANG THỨ NHẤT – nhật kí của Nhím/.test(NHIM) && /^TRANG THỨ HAI – .*chữ của bố/.test(BO)); return motLuaChon(q, /^Con gái kể trước, bố kể sau$/); } },
  { has: "ta biết thêm điều gì mà lúc tắt đèn Nhím chưa biết", right: (q) => { assert.ok(/Định nói với nó một câu/.test(BO) && /khăn len mua từ thứ Hai/.test(BO)); return motLuaChon(q, /^Bố nhớ ngày sinh/); } },
  { has: "Bàn về cách kể bằng hai trang viết", right: (q) => tf(q, [[/^Đổi cho bố kể trước/, () => !/khăn len mua từ thứ Hai/.test(BO)], [/mới biết Nhím còn thức mà vờ ngủ/, () => /Nó vờ ngủ/.test(BO) && !/vờ|còn thức/.test(NHIM) && /Thôi, tắt đèn\.$/.test(NHIM.trim())], [/^Bỏ trang thứ hai đi/, () => /Chắc bố quên/.test(NHIM) && !/khăn/.test(NHIM)],
    [/đều giấu điều mình đang nghĩ/, () => /Nó vờ ngủ\. Mình cũng vờ không biết\.$/.test(BO.trim())]]) },
  // Bài 2: thơ
  { has: "Dòng mở đầu và dòng khép lại bài «Vọng hải đài»", right: (q) => { assert.ok([VHD_DAU, VHD_CUOI].every((l) => /^Chẳng biết .*\?$/.test(l) && !/khách|hoa|gió/.test(l))); return motLuaChon(q, /«Chẳng biết»$/); } },
  { has: "Đầu bài nói «trong lòng», cuối bài nói «xa lòng»", right: (q) => { assert.ok(VHD_DAU.includes("trong lòng") && VHD_CUOI.includes("xa lòng") && coTrong("vong-hai-dai", "Đưa tay ta vẫy ngoài vô tận")); return motLuaChon(q, /^Từ nỗi trống vắng trong mình/); } },
  { has: "Bàn về bài thơ «Vọng hải đài»", right: (q) => tf(q, [[/^Một con thuyền đang ra khơi cũng chở được trọn ý thơ/, () => !coTrong("vong-hai-dai", "Giây phút dừng chân vọng hải đài", "Trống trải trên đài du khách qua")], [/^Đài đón hết lượt khách/, () => coTrong("vong-hai-dai", "Người chỉ là du khách", "Trống trải trên đài du khách qua")],
    [/đã thôi chờ đợi/, () => !/Đưa tay ta vẫy ngoài vô tận/.test(doan("vong-hai-dai"))], [/«tương tư», «lòng xiêu xiêu»/, () => coTrong("vong-hai-dai", "đi rước tương tư lại", "Lòng xiêu xiêu")]]) },
  { has: "trộn cảm nhận của hai giác quan", right: (q) => { assert.ok(q.o.every((o) => giacQuan(o).size >= 1), "lựa chọn nào cũng gợi ít nhất một giác quan"); return motLuaChonF(q, (o) => giacQuan(o).size === 2); } },
  { has: "Bài «Gió thu» của Tản Đà", right: (q) => { const [a, b] = GIO_THU; assert.ok(/năm già nửa/.test(a[2]) && /năm hồ hết/.test(b[2]) && /vẫn đứng không!$/.test(b[3]) && a[0].replace("vàng", "hồng") === b[0]); return motLuaChon(q, /^Thời gian cạn dần/); } },
  { has: "Thảo định làm bài thơ về tuổi mười bảy", right: (q) => { assert.ok(/phải rời chỗ quen/.test(q.q)); return motLuaChonF(q, (o) => /buông.*đi tìm/.test(o) && !/đứng yên|nằm|ngày nào cũng/.test(o)); } },
  { has: "Nhìn vào cách trình bày, bài «Sương rơi»", right: (q) => { assert.ok(khoTho("suong-roi").flat().every((l) => tieng(l).length === 2)); return motLuaChon(q, /chỉ có hai chữ$/); } },
  { has: "Khổ đầu mở ra với hạt sương trên cành liễu", right: (q) => { const k = khoTho("suong-roi")[0].join(" "); assert.ok(thuTu(k, "Sương rơi", "Trên cành Dương liễu", "Gió bấc", "Thấm vào", "Trong lòng", "Vết thương")); return motLuaChon(q, /hoá thành nỗi đau$/); } },
  { has: "chép lại bài thơ thành ba dòng thật dài", right: (q) => { assert.ok(/giữ nguyên mọi chữ, mọi dấu câu/.test(q.q)); const t = doan("suong-roi").toLowerCase(); ["sương", "liễu", "gió bấc", "mồ", "nặng trĩu", "điêu tàn"].forEach((x) => assert.ok(t.includes(x), "chữ vẫn còn trong bản chép: " + x)); assert.ok(t.split("em ơi").length - 1 === 3, "«Em ơi» ba lần"); return motLuaChon(q, /^Nhịp rơi từng giọt/); } },
  { has: "Qua hai dòng ấy, người và trăng hiện ra thế nào", right: (q) => { assert.ok(/Không gian dày đặc toàn trăng cả/.test(q.q) && /Tôi cũng trăng mà nàng cũng trăng/.test(q.q)); return motLuaChon(q, /^Hoà làm một/); } },
  { has: "Ta-go có câu thơ", right: (q) => { assert.ok(/khóc vì lỡ mất mặt trời, bạn sẽ lỡ luôn cả những vì sao/.test(q.q)); return motLuaChon(q, /^Điều đẹp đã đi qua/); } },
  { has: "Vì sao đoạn (2) có tứ thơ rõ hơn", right: (q) => { const [, a, b] = /\(1\) ([^(]+)\n\n\(2\) ([^?]+)\n\n/.exec(q.q), l1 = a.split("\n"), l2 = b.split("\n"); assert.ok(l1.length === 4 && l1.every((l) => /^Áo \S+ màu \S+$/.test(l)), "đoạn (1): bốn dòng cùng một khuôn, đổi chỗ được");
    assert.ok(l2.length === 4 && thuTu(b, "rộng quá", "chóng vừa", "vừa vai, cha không còn nữa", "khoác cha")); assert.ok(new Set(l2.map((l) => van(tieng(l).pop()))).size === 4, "đoạn (2) không gieo vần đều"); return motLuaChon(q, /^Vì dòng nào cũng đẩy một ý đi tới/); } },
  { has: "hình ảnh lọt vào mắt con báo rồi ra sao", right: (q) => { const k = khoTho("con-bao")[2].join(" "); assert.ok(thuTu(k, "Khi ấy một hình ảnh đi vào", "tứ chi", "rồi tắt hẳn trong tim")); return motLuaChon(q, /tắt hẳn trong tim$/); } },
  { has: "Với con báo, «sau nghìn chấn song, không còn thế giới»", right: (q) => coTrong("con-bao", "đã mỏi đến mức chẳng giữ lại được gì") && motLuaChon(q, /^Bị giam quá lâu/) },
  { has: "Nếu xem con báo là hình ảnh tượng trưng", right: (q) => coTrong("con-bao", "một ý chí lớn đứng sững, tê dại") && motLuaChonF(q, (o) => /phải ngồi/.test(o) && /quên cảm giác/.test(o)) },
  { has: "Tiếng cuốc trong bài thơ vang lên giữa khung cảnh nào", right: (q) => { assert.ok(/đêm hè vắng/.test(CUOC[2]) && /bóng nguyệt mờ/.test(CUOC[3])); return motLuaChonF(q, (o) => /^Đêm hè/.test(o) && /trăng mờ/.test(o)); } },
  { has: "Nhà thơ hỏi con cuốc", right: (q) => { assert.ok(q.q.includes(CUOC[4] + " / " + CUOC[5])); return motLuaChon(q, /nỗi lòng của chính mình$/); } },
  { has: "Có thể đọc tiếng cuốc trong bài như một hình ảnh tượng trưng", right: (q) => tf(q, [[/vừa là một con chim có thật/, () => coTrong("cuoc-keu", "đêm hè vắng", "mất ngôi, mất nước")], [/^Thay con cuốc bằng con sáo.*không còn/, () => /mất nước, chết hoá thành chim đỗ quyên/.test(doan("cuoc-keu"))], [/^«Năm canh», «sáu khắc», «thâu đêm» nối nhau/, () => /^Năm canh/.test(CUOC[2]) && /^Sáu khắc/.test(CUOC[3]) && /^Thâu đêm ròng rã/.test(CUOC[6])],
    [/đi dần từ lòng người đang nghe ra tới tiếng chim/, () => !(/giọng/.test(CUOC[0]) && /khách giang hồ dạ ngẩn ngơ/.test(CUOC[7]))]]) },
  // ngôn ngữ nói, ngôn ngữ viết
  { has: "anh mõ (người rao tin) phải đi khắp các ngõ", right: (q) => motLuaChon(q, /chỉ tới tai những người ở đủ gần$/) },
  { has: "Vì sao lời nói lúc chuyện trò thường không trau chuốt bằng", right: (q) => motLuaChon(q, /^Vì phải đáp lời ngay/) },
  { has: "câu nào giống câu trong bài báo", right: (q) => motLuaChonF(q, (o) => khauNgu(o).length === 0) },
  { has: "Giữa bữa cơm, Khoa nói", right: (q) => { assert.ok(TRANG_TRONG.every((w) => coTu(q.q, w))); return motLuaChon(q, /^Khoa đem lối nói của đơn từ, hội họp/); } },
  { has: "Loa của tổ dân phố đọc giờ họp hai lần", right: (q) => motLuaChonF(q, (o) => /nghe xong là mất/.test(o) && /xem lại được/.test(o)) },
  { has: "bà trách cháu: «Giỏi nhỉ!»", right: (q) => motLuaChonF(q, (o) => /đặt phịch/.test(o) && /bình vỡ/.test(o)) },
  { has: "Người khiếm thị đọc sách chữ nổi", right: (q) => motLuaChonF(q, (o) => /ghi lời bằng kí hiệu chữ$/.test(o)) },
  { has: "Những tiếng nào chỉ để đưa đẩy", right: (q) => { const c = trongNgoac(q.q)[0]; DUA_DAY.forEach((w) => assert.ok(coTu(c, w), "lời đáp có " + w)); return motLuaChonF(q, (o) => trongNgoac(o).every((w) => DUA_DAY.includes(w))); } },
  { has: "bị bom ba đơn liền", right: (q) => motLuaChon(q, /^Biệt ngữ/) },
  { has: "Có hai cách giới thiệu cùng một chiếc áo", right: (q) => { const [moi, bien] = trongNgoac(q.q); assert.ok(khauNgu(moi).length >= 1 && khauNgu(bien).length === 0); return tf(q, [[/mời «sờ thử» được/, () => /em ơi/.test(moi) && /[Ss]ờ thử/.test(moi)], [/vẫn có ích lúc cô bán hàng đi vắng/, () => /Áo vải lanh/.test(bien) && /Giá: 300 000 đồng/.test(bien)],
    [/lược bớt chữ mà người mua vẫn hiểu/, () => /Ba trăm/.test(moi) && /hai trăm rưởi/.test(moi) && !/nghìn|đồng/.test(moi) && /300 000 đồng/.test(bien)], [/chỉ cần chép nguyên lời mời/, () => /áo/i.test(moi)]]); } },
  { has: "Khi in lời chào này vào kỉ yếu của trường", right: (q) => { const g = /\(([^)]+)\)/.exec(q.q)[1]; assert.ok(!/[«»]/.test(g) && trongNgoac(q.q)[0].includes("(" + g + ")"), "ghi chú nằm trong ngoặc đơn"); return motLuaChonF(q, (o) => trongNgoac(o)[0] === g); } },
  { has: "Tâm định gửi thư điện tử hỏi cô chủ nhiệm", right: (q) => motLuaChonF(q, (o) => /^Thưa cô/.test(o) && /em là Tâm/.test(o) && /hạn nộp/.test(o)) },
  { has: "mặt đối mặt mà không có ở một bức thư tay", right: (q) => motLuaChon(q, /hỏi lại được ngay$/) },
  { has: "Cùng khen bạn Lan, câu nào có những tiếng thừa ra", right: (q) => motLuaChonF(q, (o) => THUA.every((re) => re.test(o))) },
  { has: "nên thay «xịn sò» bằng từ nào", right: (q) => { assert.ok(/bản tin của trường/.test(q.q) && coTu(q.q, "xịn sò")); return motLuaChonF(q, (o) => !KHEN_MIENG.includes(o)); } },
  { has: "Được mời ăn cơm, hai nhân vật từ chối", right: (q) => { const l = q.q.split("\n").filter((x) => /^– /.test(x)); assert.ok(l.length === 2 && l.every((x) => /ăn rồi/i.test(x)) && /Dạ/.test(l[0]) && /ạ/.test(l[0]) && !/[Dd]ạ|ạ,/.test(l[1])); return motLuaChon(q, /^Tính nết, thái độ/); } },
  { has: "chị đứng ở phòng bên gọi với sang", right: (q) => { const c = trongNgoac(q.q)[0]; assert.ok(CHI_TRO.every((w) => coTu(c, w)) && !CHI_TRO.some((w) => coTu(trongNgoac(q.x).pop(), w)), "lời dặn chỉ có tiếng để trỏ, lời viết lại gọi tên đồ vật"); return motLuaChon(q, /^Khuất bức tường, Bình chẳng rõ/); } },
  { has: "một câu nói cho bà cụ bán rau", right: (q) => motLuaChonF(q, (o) => { const k = Object.keys(GIONG).filter((x) => o.includes(x)); assert.equal(k.length, 1, "mỗi câu một giọng: " + o); return GIONG[k[0]] === "người nhà nông"; }) },
  // phá vỡ quy tắc ngôn ngữ thông thường
  { has: "Nguyễn Bính viết", right: (q) => { const tho = trongNgoac(q.q)[0]; assert.ok(thuTu(tho, "Thôn Đoài", ...CUA_NGUOI, "thôn Đông"), "hành động đứng sau tên một thôn"); return motLuaChonF(q, (o) => /^Cho một thôn làm việc của người: /.test(o) && tieng(o.split(": ")[1]).every((t) => CUA_NGUOI.includes(t))); } },
  { has: "Vài chiếc bên thềm lá rụng khuya", right: (q) => { const tho = trongNgoac(q.q)[0], xuoi = trongNgoac(q.x)[0]; assert.ok(cungTieng(tho + " lúc", xuoi), "câu nói xuôi dùng lại chữ của dòng thơ"); return motLuaChonF(q, (o) => !lienNhau(tho, o) && lienNhau(xuoi, o)); } },
  { has: "gợi bước chân mệt lử", right: (q) => motLuaChonF(q, (o) => boNgoac(o).split(" / ").every((l) => tieng(l).length <= 2 && /\.$/.test(l))) },
  { has: "nỗi nhớ của mẹ vẫn còn mới tinh", right: (q) => { assert.ok(/đã mười năm/.test(q.q)); return motLuaChon(q, /^Còn nguyên vẹn như ngày đầu/); } },
  { has: "Thâm Tâm viết", right: (q) => motLuaChon(q, /^Nỗi buồn chia tay/) },
  { has: "đến cuối câu mới biết đó là mùi của thứ gì", right: (q) => { q.o.forEach((o) => ["ngai ngái", "rơm mới", "quanh sân"].forEach((w) => assert.ok(o.toLowerCase().includes(w), "bốn câu cùng một bộ chữ: " + o))); return motLuaChonF(q, (o) => /^Ngai ngái/.test(o) && /mùi rơm mới\.$/.test(o)); } },
  { has: "một từ vốn để gọi người thân như một từ chỉ hương vị", right: (q) => motLuaChonF(q, (o) => /rất mẹ!$/.test(o)) },
  { has: "mẹ khâu lại những ngày sứt chỉ", right: (q) => { const m = /khâu lại (.+?) của/.exec(q.q); return motLuaChonF(q, (o) => boNgoac(o) === m[1]); } },
  { has: "Nam mở đầu bài thơ của mình như sau", right: (q) => { const l = q.q.split("\n\n")[1].split("\n"); assert.ok(l.length === 4 && l.every((x) => !/[.,;:!?…]/.test(x) && x[0] === x[0].toLowerCase()), "các dòng thơ không dấu câu, không viết hoa đầu dòng"); return motLuaChonF(q, (o) => /Dấu câu/.test(o) && /chữ hoa/.test(o)); } },
  { has: "Lê Anh Xuân kết tinh", right: (q) => { assert.equal((/dáng(-\S+)+/.exec(q.q)[0].match(/-/g) || []).length, 3, "ba dấu gạch nối, bốn tiếng"); return motLuaChon(q, /^Gắn bốn tiếng thành một khối/); } },
  { has: "Đường về ngoại dài đúng bằng một bài hát của ba", right: (q) => motLuaChon(q, /^Vui quá nên thấy đường ngắn/) },
  { has: "Bốn bạn bình về bốn câu văn", right: (q) => tf(q, [[/^«Mưa to nên sân trường khô ráo\.» \(bản tin của lớp\)/, (o) => !/bản tin hay hơn/.test(o)], [/^«Chiếc cặp cũ còn thở mùi phấn trắng\.»/, (o) => /vẫn sống/.test(o)], [/^«Im\. Chỉ còn tiếng lá\.»/, (o) => tieng(trongNgoac(o)[0].split(".")[0]).length === 1 && /quãng lặng/.test(o)],
    [/^«Ngoài sân, nắng đã lên\.»/, (o) => !/là sai trật tự/.test(o)]]) },
  { has: "Trăng nằm sóng soải trên cành liễu", right: (q) => motLuaChon(q, /^Một con người nằm duỗi dài$/) },
  { has: "ba câu có chỗ ghép từ khác lạ", right: (q) => { GHEP_LA.forEach((re) => assert.equal(q.o.filter((o) => re.test(o)).length, 1)); return motLuaChonF(q, (o) => !GHEP_LA.some((re) => re.test(o))); } },
  { has: "dùng «ủ» theo một nét nghĩa mới", right: (q) => { assert.ok(q.o.every((o) => coTu(o, "ủ"))); return motLuaChonF(q, (o) => !U_THAT.some((w) => o.includes("ủ " + w) || o.includes("ủ mẻ " + w))); } },
  { has: "Gầy lắm, đôi vai mẹ", right: (q) => { assert.ok(cungTieng(trongNgoac(q.q)[0], trongNgoac(q.x)[0]) && /^Gầy lắm, đôi vai mẹ\.$/.test(trongNgoac(q.q)[0])); return motLuaChon(q, /^Vẻ gầy bật ra trước/); } },
  { has: "Bữa cơm tất niên đủ mặt cả nhà", right: (q) => { assert.ok(/\(chỉ chiếc ghế của ông để trống\)/.test(q.q)); return motLuaChon(q, /^Nhắc thật khẽ rằng nhà thiếu ông/); } },
  { has: "Bà đi rồi vườn vẫn xanh", right: (q) => { q.o.forEach((o) => assert.ok(cungTieng(o.replace(/\//g, " "), "bà đi rồi vườn vẫn xanh"), "cùng sáu tiếng: " + o)); return motLuaChonF(q, (o) => /rồi\. \/ /.test(o) && o.split(" / ").length === 3); } },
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
const KHONG_TRICH = ["ông nghĩ"];
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ").toLowerCase();
  [q.q, q.x].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1 && !KHONG_TRICH.includes(x))
    .forEach((x) => x.split(/ \/ |…/).map((y) => y.replace(/^[\s.,]+|[\s.,?!]+$/g, "")).filter(Boolean).forEach((y) => assert.ok(t.includes(y.toLowerCase()), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
});
/* ---------- ma trận, đoạn đọc, chủ đề, câu Viết, note ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const demLv = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
// đúng chữ chủ đề của kho cuối kì I cho Bài 1–2 (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho)
const BAI = ["Câu chuyện và điểm nhìn trong truyện kể", "Cấu tứ và hình ảnh trong thơ trữ tình"];
const TV = ["Đặc điểm cơ bản của ngôn ngữ nói và ngôn ngữ viết", "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường"];
assert.deepEqual(TOPICS, BAI.concat(TV, ["Viết"]), "hai chủ đề đọc hiểu theo tên Bài 1, 2, hai mục Thực hành tiếng Việt của Bài 1, 2, rồi Viết");
const K1 = ["van11-ck1-de1", "van11-ck1-de2", "van11-ck1-ngau-nhien"].map(bank);
assert.ok(K1.every(Boolean), "có kho cuối kì I");
TOPICS.forEach((t) => assert.ok(Object.keys(K1[2].pool.matrix).includes(t), "chủ đề không có ở kho cuối kì I: " + t));
assert.deepEqual(Object.values(M), [[2, 2, 2], [2, 2, 2], [3, 2, 1], [3, 2, 1], [0, 0, 1]], "ma trận từng chủ đề");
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
// mỗi đề cố định hai đoạn đọc (một truyện, một bài thơ) và ba câu lẻ mức 1-2-3 mỗi chủ đề đọc hiểu; phần câu riêng hai đoạn mỗi chủ đề, không câu lẻ
PHAN.forEach(([qs, at], i) => BAI.forEach((t) => {
  const ps = [...new Set(qs.filter((q) => q.topic === t && q.p).map((q) => q.p))], le = qs.filter((q) => q.topic === t && !q.p).map((q) => q.lv);
  assert.equal(ps.length, i < 2 ? 1 : 2, `${at}, ${t}: số đoạn đọc`); assert.deepEqual(le, i < 2 ? [1, 2, 3] : [], `${at}, ${t}: câu lẻ`);
}));
PHAN.forEach(([qs, at]) => TV.forEach((t) => assert.ok(qs.filter((q) => q.topic === t).every((q) => !q.p), `${at}: câu tiếng Việt không có đoạn đọc`)));
// câu lẻ đọc hiểu: tự có đoạn trích ngắn trong đề bài hay hỏi điều không phụ thuộc đoạn nào
kho.filter((q) => BAI.includes(q.topic) && !q.p).forEach((q) => assert.ok(!/(đoạn trích trên|văn bản trên|bài thơ trên|đoạn kể trên|truyện trên)/.test(q.q), "câu lẻ trỏ tới đoạn đọc: " + ten.get(q)));
// ngữ liệu: Bài 1 truyện ngắn (hai trích đoạn của nhà văn, hai truyện người soạn viết), Bài 2 thơ trữ tình (hai bài Thơ mới, một bài Đường luật chữ Nôm, một bài nước ngoài)
const loai = (id) => { const tt = PSG[id].title; return /^Trích .*truyện/.test(tt) ? "truyện của nhà văn" : /truyện.*người soạn viết/.test(tt) ? "truyện người soạn viết" : /thơ Nôm/.test(tt) ? "Đường luật" : /tiếng Đức/.test(tt) ? "thơ nước ngoài" : /– thơ (Phạm Hầu|Nguyễn Vỹ)/.test(tt) ? "thơ mới" : null; };
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t) => [...new Set(kho.filter((q) => q.topic === t && q.p).map((q) => q.p))].map(loai).sort().join(", ");
assert.equal(loaiCua(BAI[0]), "truyện của nhà văn, truyện của nhà văn, truyện người soạn viết, truyện người soạn viết"); assert.equal(loaiCua(BAI[1]), "thơ mới, thơ mới, thơ nước ngoài, Đường luật");
Object.entries(PSG).forEach(([id, x]) => assert.ok(/người soạn/.test(x.title), id + ": ghi phần của người soạn (viết, dịch, lời dẫn, chú thích)"));
// không dùng văn bản đọc, thực hành đọc, bài viết tham khảo của sách (Ngữ văn 11 tập một Bài 1–2), văn bản của kho cuối kì I
const VB_SACH = ["Vợ nhặt", "Chí Phèo", "Cải ơi", "Nhớ đồng", "Tràng giang", "Con đường mùa đông", "Đời thừa", "Tĩnh dạ tứ", "Chữ người tử tù", "Vội vàng", "Giăng sáng", "Buồn trăng", "Thu rừng", "Đèo Ba Dội", "Thu vịnh", "Sân ga chiều em đi", "Chiều Bích Câu",
  "Cô hàng xén", "Mua nhà", "Những bóng người trên sân ga", "Cô lái đò", "Cánh buồm", "Thề non nước"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách, của kho cuối kì I: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách, của kho cuối kì I: ${v}`)));
// mỗi chủ đề (trừ Viết) có ít nhất 10 câu chấm tự động trong các kho Ngữ văn 11 (lời giao việc: con ôn theo chủ đề mỗi tuần)
const VAN11 = BANKS.filter((b) => b.file === "11-van.js");
const cauVan11 = VAN11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
TOPICS.filter((t) => t !== "Viết").forEach((t) => { const co = cauVan11.filter((q) => q.topic === t && q.type !== "essay").length; assert.ok(co >= 10, `chủ đề «${t}» có ${co} câu chấm tự động`); });
// câu Viết: hai kiểu bài của Bài 1–2 (nghệ thuật kể chuyện của một truyện; cấu tứ, hình ảnh của một bài thơ)
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 2) === r.p * 2 && r.p > 0), "điểm từng ý là bội của 0,5 (khi tự chấm có mức “Một phần”)");
  assert.ok(/(khoảng|chừng) 600 chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
const KIEU = [[S.de1, /CHIẾC GHẾ NHỰA XANH \(người soạn viết\)/], [S.de2, /CÁI CÂN CỦA MẸ \(người soạn viết\)/], [S.pool, /chọn một bài thơ ngắn chưa học trên lớp/]];
assert.equal(viet.length, KIEU.length, "ba câu Viết"); KIEU.forEach(([id, re]) => assert.ok(re.test(viet.find((q) => q.src === id).q), `câu Viết của ${id}: ${re}`));
// «Chiếc ghế nhựa xanh»: truyện mở và kết ở «sáng nay», chuyện năm năm trước ở giữa; dàn ý, thang chấm nói đúng trật tự ấy và chữ trích có trong truyện
{
  const g = viet.find((q) => q.src === S.de1), t = g.q.slice(g.q.indexOf("CHIẾC GHẾ")), c = viet.find((q) => q.src === S.de2), th = c.q.slice(c.q.indexOf("CÁI CÂN"));
  assert.ok(/^Sáng nay/m.test(t) && thuTu(t, "Sáng nay người ta mang", "Năm năm trước", "Từ đó chiếc ghế ở lại bến", "Sáng nay, hai người thợ"), "trật tự kể của truyện");
  assert.ok(/bắt đầu từ hiện tại, ngược về năm năm trước rồi quay lại/.test(g.rubric.map((r) => r.c).join(" ")));
  [[g, t], [c, th]].forEach(([q, vb]) => trongNgoac([q.x].concat(q.rubric.map((r) => r.c)).join(" ")).filter((x) => tieng(x).length > 1 && !/^chiếc ghế$/.test(x)).forEach((x) => x.split(" / ").forEach((y) => assert.ok(vb.toLowerCase().replace(/\n/g, " ").includes(y.toLowerCase().trim()), `${ten.get(q)}: chữ trích «${y}» không có trong văn bản`))));
}
// note (X86, 16/12/2026): phạm vi, nhắc trường kiểm tra cả Bài 3 và trường kiểm tra khác; không số câu từng mức, không «Có lời giải từng câu», không câu về đề chung của Sở
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 11 tập một, Bài 1–2/.test(b.note) && /Trường kiểm tra cả Bài 3 thì ôn thêm đề cuối kì I; .*thì xem đề cương\.$/.test(b.note), b.id + ": note ghi phạm vi, nhắc Bài 3, đề cương");
  assert.ok(!/câu mức|Có lời giải|Sở GD&ĐT|ma trận|chủ đề ghi theo/.test(b.note), b.id + ": note không ghi số câu từng mức, lời giải, đề chung của Sở");
});
assert.ok(p.note.length < d1.note.length, "note của đề ngẫu nhiên ngắn");
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "gk1-l11");
  assert.ok(k, "có kì thi gk1-l11");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "gk1-l11 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–2\./.test(k.scope), "phạm vi của gk1-l11 ghi Ngữ văn Bài 1–2");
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
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 11, 10 câu, đoạn đọc đi trọn (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN11, t, { id: "chu-de", title: t });
  const co = cauVan11.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 11 có ${co} câu`);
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
// câu của các kho Ngữ văn 11 khác (cuối kì I, giữa kì II, cuối năm), đoạn đọc của câu
const KHO_KHAC = VAN11.filter((b) => !/^van11-gk1-/.test(b.id)), ten1 = new Map(), psg1 = new Map();
KHO_KHAC.forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q, i) => { ten1.set(q, b.id.replace("van11-", "") + "#" + (i + 1)); if (q.p) psg1.set(q, b.passages[q.p]); }));
const kho1 = [...ten1.keys()], cuoiKi1 = kho1.filter((q) => /^ck1-/.test(ten1.get(q)));
assert.ok(cuoiKi1.length > 0, "có câu của kho cuối kì I");
const tenAll = (q) => ten.get(q) || ten1.get(q);
const psgCua = (q) => (q.p ? (ten.has(q) ? PSG[q.p] : psg1.get(q)) : null);
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van11-gk1-", "") + " lời dặn", loi: b.note }));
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
const KHAC_ = /^(ck1|gk2|ck2)-/, loKhac = TOPICS.filter((t) => t !== "Viết").flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(kho1.filter((q) => q.topic === t)), tenAll))
  .filter((s) => { const [b, a] = s.split(" → "); return KHAC_.test(b) !== KHAC_.test(a); });
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + lo.concat(loKhac).map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual(lo.concat(loKhac), DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai, trong kho và với kho cuối kì I
{
  const a = motCau("nỗi nhớ của mẹ vẫn còn mới tinh"), b = motCau("đến cuối câu mới biết đó là mùi của thứ gì"), c = cuoiKi1.find((q) => q.topic === a.topic);
  const gia = (q) => Object.assign({}, q, { x: q.x + " Nỗi nhớ còn nguyên vẹn như ngày đầu." }), ten2 = (q) => (q === a ? "A" : "B");
  assert.ok(doLo([a, gia(b)], ten2).includes("B → A: còn nguyên vẹn") && doLo([a, gia(c)], ten2).includes("B → A: còn nguyên vẹn"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho cuối kì I và các kho Ngữ văn 11 khác ---------- */
{
  // đáp án không trùng đáp án câu nào; đề bài câu cùng chủ đề không trùng chuỗi 6 từ; câu ví dụ trong «» không dùng lại
  const dap = (q) => (q.type === "mc" ? goc(q.o[0]) : null), cu = new Set(kho1.map(dap).filter(Boolean));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), "đáp án trùng một câu của kho Ngữ văn 11 khác: " + ten.get(q)));
  const c6 = (s) => { const w = tuDL(s), r = new Set(); for (let i = 0; i + 6 <= w.length; i++) r.add(w.slice(i, i + 6).join(" ")); return r; };
  assert.deepEqual(kho.flatMap((q) => kho1.filter((o) => o.topic === q.topic).flatMap((o) => [...c6(q.q)].filter((x) => c6(o.q).has(x)).map((c) => `${ten.get(q)} ~ ${ten1.get(o)}: ${c}`))), [], "chuỗi 6 từ của đề bài trùng câu cùng chủ đề của kho Ngữ văn 11 khác");
  const vd = (q) => (q.q.match(/«[^»]{12,}»/g) || []).concat(q.o || []).map(goc).filter((s) => s.length >= 12), cuVd = new Set(kho1.flatMap(vd));
  kho.filter((q) => !q.p).forEach((q) => vd(q).forEach((s) => assert.ok(!cuVd.has(s), "câu ví dụ dùng lại của kho Ngữ văn 11 khác: " + ten.get(q))));
}

/* ---------- so với kho Ngữ văn 9, 10, 12 và các kho Ngữ văn 11 khác: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|10|12)-van\.js$/.test(b.file) || (b.file === "11-van.js" && !/^van11-gk1-/.test(b.id))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  ["van9-", "van10-", "van12-", "van11-ck1-", "van11-gk2-", "van11-ck2-"].forEach((x) => assert.ok(khac.some((o) => o.id.startsWith(x)), "có kho " + x));
  // gần trùng (Rút ra N25; như tests/van10-ck1.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "người soạn dịch", "dưới đây", "đoạn trích", "đoạn thơ", "dòng thơ", "câu thơ", "bài thơ", "người viết", "người đọc", "người kể chuyện",
    "xuống dòng", "ngôn ngữ nói", "ngôn ngữ viết", "lời nói", "khoảng 600 chữ", "chừng 600 chữ", "bài văn", "nghị luận"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const khacCap = khac.map((o) => capAm(o.q));
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o, i) => { const d = khacCap[i], chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 10, 12, kho Ngữ văn 11 khác");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 10, 12, kho Ngữ văn 11 khác: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// câu trích nguyên văn được phép trùng sách, trùng kho khác: hai dòng «Tống biệt hành» (Thâm Tâm) ở đề 1, câu 23; đề van12-ck2-hcm2026 in cả đoạn thơ có hai dòng này
const TRICH = ["Bóng chiều không thắm, không vàng vọt", "Sao đầy hoàng hôn trong mắt trong"];
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Nam Cao", "Phạm Hầu", "Nguyễn Vỹ", "Nguyễn Khuyến", "Sê-khốp", "Ca-stan-ca", "Rin-cơ", "Tản Đà", "Hàn Mặc Tử", "Nguyễn Bính", "Thâm Tâm", "Lê Anh Xuân", "Ta-go", "Vọng hải đài", "Cuốc kêu cảm hứng",
  "Vườn Bách thảo Pa-ri", "Một đám cưới"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn Bài 1–2):
// thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "người soạn dịch", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "Câu chuyện và điểm nhìn trong truyện kể", "Cấu tứ và hình ảnh trong thơ trữ tình",
  "Đặc điểm cơ bản của ngôn ngữ nói và ngôn ngữ viết", "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường", "ngôn ngữ nói và ngôn ngữ viết", "cấu tứ và hình ảnh", "người kể chuyện"];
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
  const chuSach = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Rồi ông ngồi lử thử", "Chẳng biết xa lòng có những ai", "Trên nấm Mồ hoang", "Năm canh máu chảy đêm hè vắng", "Trận gió thu phong rụng lá vàng", "đớp vào bắp chân", "sau nghìn chấn song", "Thôn Đoài ngồi nhớ thôn Đông",
    "Sao đầy hoàng hôn trong mắt trong", "Tôi cũng trăng mà nàng cũng trăng", "Trăng nằm sóng soải trên cành liễu", "tạc vào thế kỷ", "lỡ luôn cả những vì sao"]
    .forEach((c) => assert.ok(!chuSach.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van11-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN11 GK1 OK");
