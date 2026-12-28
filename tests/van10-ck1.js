// Kiểm tra ngân hàng Ngữ văn 10 cuối kì I của Phiên N10-ck1-van (data/banks/10-van.js, van10-ck1-*), theo mẫu tests/van10-ck2.js,
// tests/van12-ck1.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho
// lớp 10 (đoạn “Chung của các phiên lớp 10” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại bằng code:
// – bài thơ Nôm «Thăng Long thành hoài cổ» (Bà Huyện Thanh Quan): chữ đúng bản Wikisource (THO_GOC; dị bản «xe ngựa / xa mã» ở câu 3 không được hỏi),
//   thể thất ngôn bát cú Đường luật tính từ số câu, số chữ, vần bằng ở câu 1, 2, 4, 6, 8, chữ cuối câu 3, 5, 7 thanh trắc, luật bằng trắc ở tiếng 2, 4, 6,
//   niêm; đối ở câu 3–4, 5–6 theo bảng DOI (từng cặp đứng cùng vị trí trong hai câu);
// – bốn câu Mõ hát trong đoạn chèo: luật lục bát (tiếng 2, 4, 6 bằng – trắc – bằng, tiếng 8 dòng tám thanh bằng, tiếng 6 và 8 dòng tám một ngang một
//   huyền, vần lục – bát, bát – lục);
// – ba bài hai-cư: mỗi bài ba dòng; lời nói lối của lão tướng trong đoạn tuồng: câu bốn chữ;
// – đoạn truyện, đoạn kể: ngôi kể tính từ đại từ của người kể trong lời kể (bỏ lời nhân vật sau dấu gạch đầu dòng, chữ trong «»; NGOI), lời nhân vật
//   là chữ trong «» hay sau dấu gạch đầu dòng.
// Rồi CHECKS tính lại đáp án từng câu chấm tự động (mỗi câu khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý); câu tiếng Việt theo
// bảng trong script: từ Hán Việt, thuần Việt (HV_TU, THUAN), nghĩa từ (NGHIA), từ dùng sai và từ đúng (DUNG_SAI), từ nối (TU_NOI), lỗi lặp từ (cụm
// hai tiếng lặp lại trong một câu, trừ điệp ngữ ở DIEP), câu sửa trật tự từ giữ đủ các tiếng của câu gốc. Kiểm tra ma trận (năm chủ đề đọc hiểu theo
// tên Bài 1–5, mỗi chủ đề [1, 1, 1]; mỗi đề cố định đúng hai đoạn đọc 3 câu mức 1-2-3, một đoạn của Bài 1–2, một đoạn của Bài 3–5, ba chủ đề đọc
// hiểu còn lại mỗi chủ đề ba câu lẻ mức 1-2-3; câu riêng mỗi bài một đoạn, Bài 3 hai đoạn, mỗi đoạn 3 câu mức 1-2-3; hai chủ đề tiếng Việt gộp các mục
// Thực hành tiếng Việt của Bài 1–2, Bài 3–4; mỗi chủ đề từ 10 câu chấm tự động ngay trong kho này; Viết chỉ có tự luận, đủ bốn kiểu bài Viết của tập
// một), ngữ liệu (không dùng văn bản đọc, thực hành đọc của sách; không đơn vị hành chính cũ), note, lịch thi, dạng câu (ít nhất 6 câu đúng/sai 4 ý
// không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và cộng lại không dưới một phần
// sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử (đúng ma trận, trọn đoạn; đã làm hết một
// đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề”, dò lộ đáp án giữa mọi cặp câu của kho và lời dặn, so với kho Ngữ văn 9, 11, 12 và các
// kho Ngữ văn 10 khác (đề bài không gần trùng, đoạn đọc không dùng lại câu văn), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không
// chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van10-ck1.js → in VAN10 CK1 OK.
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
const S = { de1: "van10-ck1-de1", de2: "van10-ck1-de2", pool: "van10-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const huyen = (t) => /\u0300/.test(t.normalize("NFD"));
// vần: bỏ dấu thanh (giữ dấu mũ, dấu trăng, dấu móc), bỏ phụ âm đầu
const van = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC")
  .replace(/^(ngh|ng|nh|ch|gh|gi(?=[aăâeêoôơuư])|kh|ph|th|tr|qu|[bcdđghklmnpqrstvx])/, "");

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
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van10-ck1-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const khongCo = (id, ...s) => { s.forEach((x) => assert.ok(!doan(id).includes(x), `đoạn ${id} không được có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
const tf = (q, rules) => q.o.map((o) => { const r = rules.find(([re]) => re.test(o)); assert.ok(r, "ý chưa có cách tính: " + o); return r[1](); });
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const dem = (s, x) => String(s).split(x).length - 1;
// chữ đặt sau dòng đầu của đề bài (đoạn trích ngắn trong đề bài của câu lẻ)
const trichDeBai = (q) => q.q.slice(q.q.indexOf("\n") + 1);

/* ---------- thơ Nôm «Thăng Long thành hoài cổ»: chữ đối chiếu Wikisource ---------- */
// https://vi.wikisource.org/wiki/Thăng_Long_thành_hoài_cổ (tra ngày 20/12/2026; dị bản «xe ngựa / xa mã» ở câu 3; «Tạo hóa» viết lại «Tạo hoá» như sách)
const THO_GOC = ["Tạo hoá gây chi cuộc hí trường,", "Đến nay thấm thoắt mấy tinh sương.", "Lối xưa xe ngựa hồn thu thảo,", "Nền cũ lâu đài bóng tịch dương.",
  "Đá vẫn trơ gan cùng tuế nguyệt,", "Nước còn cau mặt với tang thương.", "Nghìn năm gương cũ soi kim cổ,", "Cảnh đấy người đây luống đoạn trường."];
const DI_BAN = ["xe ngựa", "xa mã"];
const tho = (id) => doan(id).split("\n").filter((l) => l.trim() && !/^Chú thích/.test(l));
const chuThich = (id) => (doan(id).split("\n").find((l) => /^Chú thích/.test(l)) || "");
// thất ngôn bát cú Đường luật: 8 câu × 7 chữ; vần bằng ở câu 1, 2, 4, 6, 8; chữ cuối câu 3, 5, 7 thanh trắc; tiếng 2, 4, 6 đổi thanh trong câu; niêm
const duongLuat = (ls) => {
  const w = ls.map(tieng);
  if (w.length !== 8 || !w.every((x) => x.length === 7)) return false;
  const cuoi = w.map((x) => x[6]), vanChan = [0, 1, 3, 5, 7].map((i) => cuoi[i]);
  if (!vanChan.every((t) => thanh(t) === "B" && van(t) === van(vanChan[0]))) return false;
  if (![2, 4, 6].every((i) => thanh(cuoi[i]) === "T")) return false;
  if (!w.every((x) => thanh(x[1]) !== thanh(x[3]) && thanh(x[3]) !== thanh(x[5]))) return false;
  return [[1, 2], [3, 4], [5, 6], [7, 0]].every(([a, b]) => thanh(w[a][1]) === thanh(w[b][1]));
};
// đối: mỗi cặp đứng cùng vị trí (tiếng thứ mấy) trong hai câu
const doiCau = (a, b, cap) => cap.every(([x, y]) => { const wa = tieng(a), wb = tieng(b), tx = tieng(x), ty = tieng(y);
  const i = wa.findIndex((_, k) => tx.every((t, j) => wa[k + j] === t)), j = wb.findIndex((_, k) => ty.every((t, m) => wb[k + m] === t));
  return i >= 0 && i === j && tx.length === ty.length; });
const DOI = { "thang-long-hoai-co": [[2, [["Lối xưa", "Nền cũ"], ["hồn thu thảo", "bóng tịch dương"]]], [4, [["Đá", "Nước"], ["trơ gan", "cau mặt"], ["tuế nguyệt", "tang thương"]]]] };
{
  const ls = tho("thang-long-hoai-co");
  assert.deepEqual(ls, THO_GOC, "chữ bài thơ đúng bản đối chiếu");
  assert.ok(duongLuat(ls), "«Thăng Long thành hoài cổ»: thất ngôn bát cú Đường luật (số chữ, vần, luật, niêm)");
  DOI["thang-long-hoai-co"].forEach(([i, cap]) => assert.ok(doiCau(ls[i], ls[i + 1], cap), `câu ${i + 1}–${i + 2} đối theo bảng`));
  kho.forEach((q) => DI_BAN.forEach((x) => assert.ok(![q.q, q.x].concat(q.o || []).join(" ").includes(x), `${ten.get(q)}: không hỏi vào chỗ có dị bản «${x}»`)));
}

/* ---------- lục bát (câu Mõ hát), nói lối (đoạn tuồng), hai-cư ---------- */
const dongSau = (id, mo) => { const ls = doan(id).split("\n"), i = ls.findIndex((l) => l === mo); assert.ok(i >= 0, `đoạn ${id} có dòng «${mo}»`);
  const r = []; for (let k = i + 1; k < ls.length && !/^(\(|[A-ZĐ][A-ZĐÀ-Ỹ ]+:|[A-ZĐ][A-ZĐÀ-Ỹ ]+ \()/u.test(ls[k]); k++) r.push(ls[k]); return r; };
const lucBat = (ls) => {
  const w = ls.map(tieng);
  return w.every((x, i) => {
    if (x.length !== (i % 2 ? 8 : 6)) return false;
    if (thanh(x[1]) !== "B" || thanh(x[3]) !== "T" || thanh(x[5]) !== "B") return false;
    if (i % 2) { if (thanh(x[7]) !== "B" || huyen(x[5]) === huyen(x[7])) return false; if (van(x[5]) !== van(w[i - 1][5])) return false; }
    else if (i > 0 && van(x[5]) !== van(w[i - 1][7])) return false;
    return true;
  });
};
const HAT_MO = dongSau("ong-ly-di-cho", "MÕ (hát):");
assert.equal(HAT_MO.length, 4, "Mõ hát bốn câu");
const NOI_LOI = dongSau("lao-tuong", "(Nói lối)");
const haiCu = () => doan("hai-cu").split(/\n\d\.\n|^\d\.\n/).map((b) => b.split("\n").filter((l) => l.trim() && !/^\(|^Chú thích/.test(l))).filter((b) => b.length);
assert.equal(haiCu().length, 3, "ba bài hai-cư");

/* ---------- đoạn truyện, đoạn kể: ngôi kể theo đại từ của người kể ---------- */
const loiKe = (s) => String(s).split("\n").filter((l) => !/^–/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoi = (s) => (/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(loiKe(s)) ? 1 : 3);
const NGOI = { "so-chep-tho": 3, "uy-lit-xo": 3, "de-me-te": 3, "ac-giu-na": 3 };
Object.entries(NGOI).forEach(([id, n]) => assert.equal(ngoi(doan(id)), n, `đoạn ${id}: người kể ngôi thứ ${n}`));
const ngoiCua = (id) => ngoi(doan(id));
const trichNV = (id) => [...doan(id).matchAll(/«([^»]+)»/g)].map((m) => m[1]);

/* ---------- bảng tiếng Việt ---------- */
const HV_TU = new Set(["thanh bạch", "cần mẫn", "khảng khái", "đồng môn", "đồng hương", "đồng nghiệp", "đồng niên", "tuế nguyệt", "tang thương", "kim cổ", "tham quan", "bàng quan"]);
const THUAN = new Set(["thật thà", "khéo léo", "chịu thương chịu khó"]);
const NGHIA = { "cần mẫn": "Siêng năng, chịu khó", "khảng khái": "Cứng cỏi, có khí phách, không chịu luồn cúi", "đồng môn": "cùng học một thầy, một trường",
  "đồng hương": "cùng quê", "đồng nghiệp": "cùng nghề", "đồng niên": "cùng tuổi" };
const DUNG_SAI = { "tham quan": "thăm", "bàng quang": "bàng quan" };
const TU_NOI = { "Vì vậy": "nhân quả", "Tuy vậy": "tương phản", "Dù vậy": "tương phản" };
const DIEP = ["nhớ sao tiếng"]; // lặp có chủ ý (điệp ngữ «Nhớ sao tiếng…, nhớ sao tiếng…»), không phải lỗi lặp từ
const lapTu = (s) => { const w = tieng(s.toLowerCase()), c = w.slice(1).map((x, i) => w[i] + " " + x); return [...new Set(c.filter((x, i) => c.indexOf(x) !== i))].filter((x) => !DIEP.some((d) => d.includes(x))); };
const cungTieng = (a, b) => tieng(a.toLowerCase()).sort().join(" ") === tieng(b.toLowerCase()).sort().join(" ");
const VAI = { "Cô đào lẳng lơ, bỏ chồng để theo người giàu sang": "lệch", "Người vợ hiền thảo, một lòng chờ chồng đi thi về": "chín",
  "Chàng thư sinh chăm học, hiếu thảo với mẹ già": "chín", "Bà mẹ nghèo tần tảo nuôi con ăn học thành tài": "chín" };
const BO_CUC = ["đề", "đề", "thực", "thực", "luận", "luận", "kết", "kết"];

/* ---------- đáp án tính lại bằng code ---------- */
const CHECKS = [
  // Bài 1: truyện
  { has: "Câu chuyện trong đoạn trích diễn ra vào khoảng thời gian nào", right: (q) => coTrong("so-chep-tho", "Chiều cuối tháng Chạp", "Ra Giêng quay lại", "Mồng mười tháng Giêng", "Rằm tháng Giêng")
    && khongCo("so-chep-tho", "nghỉ hè", "năm học mới", "mưa bão") && motLuaChon(q, /^Cuối tháng Chạp và tháng Giêng$/) },
  { has: "Sổ mà không ai mở thì giấy mục", right: (q) => coTrong("so-chep-tho", "Sổ mà không ai mở thì giấy mục, người mà không ai nhắc thì cũng phai.", "giỗ đầu ông cháu") && motLuaChon(q, /người đã khuất/) },
  { has: "Mỗi nhận xét sau về ông Khiêm và cuốn sổ chép thơ", right: (q) => tf(q, [[/nhận lời vì thấy cuốn sổ là kỉ vật/, () => coTrong("so-chep-tho", "ngón tay vân vê mép bìa. Ông nhìn cô bé một lúc rồi bảo")],
    [/«đi chậm như sợ làm đau cuốn sổ»/, () => coTrong("so-chep-tho", "mũi kim đi chậm như sợ làm đau cuốn sổ")], [/xưng «tôi» và chính là cô bé Hạnh/, () => ngoiCua("so-chep-tho") === 1],
    [/chỉ để tả thời tiết/, () => !/vàng như mật/.test(doan("so-chep-tho"))]]) },
  { has: "Đoạn kể sau (người soạn viết theo lối thần thoại)", right: (q) => { const t = trichDeBai(q); assert.ok(/^«Thuở ấy/.test(t) && /Nàng Mây/.test(t) && /Từ đó/.test(t)); return motLuaChon(q, /^Dùng chuyện thần linh để giải thích nguồn gốc/); } },
  { has: "Năm Hồng Đức thứ mười", right: (q) => { const t = trichDeBai(q); assert.ok(/Năm Hồng Đức thứ mười/.test(t) && /sông Đáy/.test(t) && /từ bức tranh treo tường bước ra/.test(t)); return motLuaChon(q, /^Chi tiết đời thực \(niên hiệu, dòng sông\) đan xen với chi tiết kì ảo$/); } },
  { has: "Chiều nào bà Năm cũng ra đứng ở cổng làng", right: (q) => { const ls = trichDeBai(q).replace(/^«|»$/g, "").split("\n"), i = ls.findIndex((l) => /^– Bà ơi, về thôi/.test(l));
    const noi = /cháu/.test(ls[i - 1]) ? "đứa cháu" : "bà Năm";
    return tf(q, [[/Câu mở đầu là lời người kể chuyện ngôi thứ ba/, () => !/^–/.test(ls[0]) && ngoi(ls[0]) === 3], [/là lời của bà Năm/, () => noi === "bà Năm"],
      [/vẫn còn hi vọng người con trở về/, () => /^– Ừ.*Biết đâu chuyến xe cuối có chú Út về\.$/.test(ls[i + 1])], [/Câu cuối là lời người kể chuyện/, () => !/^–/.test(ls[ls.length - 1]) && /chưa một lần về thăm nhà/.test(ls[ls.length - 1])]]); } },
  { has: "vì sao Pê-xê-phôn phải trở lại âm phủ mỗi năm", right: (q) => coTrong("de-me-te", "hắn mời nàng ăn mấy hạt lựu", "ai đã ăn thức ăn dưới âm phủ thì phải trở lại nơi ấy") && motLuaChon(q, /hạt lựu/) },
  { has: "Câu chuyện về Đê-mê-tê và Pê-xê-phôn giải thích hiện tượng nào", right: (q) => coTrong("de-me-te", "đất đai đâm chồi nảy lộc", "ấy là mùa đông") && motLuaChon(q, /các mùa trong năm/) },
  { has: "Về truyện nữ thần Đê-mê-tê tìm con", right: (q) => tf(q, [[/ghi rõ bằng năm, tháng cụ thể/, () => /(năm|tháng) \d/.test(doan("de-me-te"))],
    [/vừa là thần linh, vừa mang nỗi đau rất người/, () => coTrong("de-me-te", "nữ thần Đê-mê-tê", "khoác áo tang, cầm đuốc đi tìm")],
    [/ở lại âm phủ mãi mãi/, () => !/mỗi năm Pê-xê-phôn ở với mẹ một thời gian/.test(doan("de-me-te"))],
    [/thiên nhiên có tình cảm như con người/, () => coTrong("de-me-te", "Lòng mẹ đau đến đâu, đất trời héo úa đến đó")]]) },
  { has: "Ông lão bán nước chè ở đầu cầu", right: (q) => { assert.ok(/tự rót cho những vị khách không ai nhìn thấy mặt/.test(trichDeBai(q))); return motLuaChon(q, /^Không khí huyền bí/); } },
  // Bài 2: thơ
  { has: "Hai dòng thơ sau (người soạn viết) được tổ chức theo cách nào", right: (q) => { const [a, b] = trichDeBai(q).split("\n");
    assert.ok(tieng(a).length === 7 && tieng(b).length === 7 && tieng(a)[0] !== tieng(b)[0], "hai dòng bảy chữ, không lặp từ đầu dòng");
    assert.ok(doiCau(a, b, [["Sông dài", "Núi thẳm"], ["ôm", "giữ"], ["bóng trăng thu lạnh", "hồn gió cổ xưa"]]), "hai dòng đối"); return motLuaChon(q, /^Đối:/); } },
  { has: "Cảm xúc chủ đạo của nhân vật trữ tình trong đoạn thơ sau", right: (q) => { const t = trichDeBai(q); assert.ok(/^Con đi xa/.test(t) && dem(t.toLowerCase(), "nhớ") >= 2, "nhân vật trữ tình là người con đi xa, nhắc lại «nhớ»"); return motLuaChon(q, /^Nỗi nhớ quê, nhớ mẹ/); } },
  { has: "Ba-sô viết khi ốm nặng trên đường đi xa", right: (q) => { const ls = q.q.split("\n").slice(1, 4); assert.deepEqual(ls, ["Ốm giữa đường xa", "giấc mơ còn rong ruổi", "trên cánh đồng khô."]); return motLuaChon(q, /^Bài thơ ngắn mà gợi cả một đời lữ hành/); } },
  { has: "Những tiếng nào được dùng để gieo vần trong bài thơ?", right: (q) => { const c = tho("thang-long-hoai-co").map((l) => tieng(l)[6]); return motLuaChonF(q, (o) => o === [0, 1, 3, 5, 7].map((i) => c[i]).join(", ")); } },
  { has: "Đá vẫn trơ gan cùng tuế nguyệt", right: (q) => coTrong("thang-long-hoai-co", "Đá vẫn trơ gan cùng tuế nguyệt,\nNước còn cau mặt với tang thương.") && /tang thương: .*đổi thay/.test(chuThich("thang-long-hoai-co")) && motLuaChon(q, /^Cảnh vật như cũng có nỗi niềm/) },
  { has: "Xét bài thơ «Thăng Long thành hoài cổ»", right: (q) => { const ls = tho("thang-long-hoai-co");
    return tf(q, [[/đang sầm uất, đông vui/, () => !/hồn thu thảo|bóng tịch dương/.test(doan("thang-long-hoai-co"))], [/Câu 3 và câu 4 đối nhau/, () => doiCau(ls[2], ls[3], [["Lối xưa", "Nền cũ"], ["hồn thu thảo", "bóng tịch dương"]])],
      [/lòng đau xót trước cảnh đổi thay/, () => /luống đoạn trường/.test(ls[7]) && /đoạn trường: đứt ruột/.test(chuThich("thang-long-hoai-co"))], [/suồng sã, thân mật/, () => !["tuế nguyệt", "tang thương", "kim cổ"].every((w) => HV_TU.has(w))]]); } },
  { has: "Ba bài thơ trên có chung đặc điểm hình thức nào", right: (q) => { assert.ok(haiCu().every((b) => b.length === 3), "mỗi bài ba dòng"); return motLuaChon(q, /^Mỗi bài chỉ có ba dòng ngắn$/); } },
  { has: "Bài thơ của Ba-sô gợi cảm nhận gì", right: (q) => coTrong("hai-cu", "Lặng làm sao!\nTiếng ve sầu thấm\nvào lòng đá núi.") && motLuaChon(q, /^Núi lặng đến mức/) },
  { has: "Ba bài thơ hai-cư trên gợi ra những ý dưới đây", right: (q) => tf(q, [[/Bu-sôn đặt trăng mọc và mặt trời lặn/, () => coTrong("hai-cu", "Phía đông vầng trăng mọc,\nphía tây mặt trời lặn.")],
    [/Ít-sa cho thấy lòng thương cảm/, () => coTrong("hai-cu", "Ếch gầy ơi,\nđừng chịu thua nhé!")], [/giải thích cặn kẽ cảm xúc/, () => haiCu().some((b) => b.length > 3)],
    [/lấy từ thiên nhiên/, () => ["hoa cải", "trăng", "ve sầu", "đá núi", "Ếch"].every((x) => doan("hai-cu").includes(x))]]) },
  { has: "Trong bài thơ Đường luật tám câu, mỗi câu bảy chữ, câu 3 và câu 4", right: (q) => motLuaChon(q, new RegExp("^Hai câu " + BO_CUC[2] + "$")) },
  // Bài 3: văn nghị luận
  { has: "Nhan đề nào dưới đây cho biết ngay vấn đề và ý kiến", right: (q) => motLuaChonF(q, (o) => /(^| )cần( |$)/.test(o)) },
  { has: "bàn về sức mạnh của những thói quen nhỏ, câu nào dưới đây đóng vai trò bằng chứng", right: (q) => { assert.ok(5 * 365 > 1700 && 5 * 365 < 2000, "năm từ mỗi ngày, một năm gần hai nghìn từ");
    return motLuaChonF(q, (o) => /năm từ mới/.test(o) && /gần hai nghìn từ/.test(o)); } },
  { has: "mang bình nước riêng thay cho chai nhựa", right: (q) => motLuaChonF(q, (o) => /hàng trăm chai nhựa/.test(o) && /bình riêng/.test(o) && !/thiếu ý thức|không cần|tự hiểu/.test(o)) },
  { has: "Bạn Minh viết một đoạn văn về việc học sinh góp sức giữ gìn môi trường", right: (q) => motLuaChon(q, /^Có người cho rằng/) },
  { has: "Người ta sẵn sàng xếp hàng cả buổi", right: (q) => { assert.ok(/\?» Câu hỏi ở cuối/.test(q.q), "đoạn văn kết bằng câu hỏi"); return motLuaChon(q, /^Khơi gợi suy nghĩ/); } },
  { has: "bàn về lợi ích của cây xanh trong sân trường nhưng còn thiếu bằng chứng", right: (q) => motLuaChonF(q, (o) => /hai hàng phượng/.test(o) && /bóng mát/.test(o)) },
  { has: "Câu nào trong văn bản nêu rõ ý kiến của người viết về câu hỏi đặt ra", right: (q) => coTrong("cay-but", "Vậy chép tay có còn cần thiết?\nTheo tôi, chép tay vẫn là một thói quen đáng giữ.") && motLuaChon(q, /^Theo tôi/) },
  { has: "Câu chuyện người bạn chụp ba mươi trang bảng", right: (q) => coTrong("cay-but", "ta buộc phải chọn lọc", "ba mươi trang bảng", "chép tóm tắt mỗi bài") && motLuaChon(q, /^Làm bằng chứng cho lí lẽ/) },
  { has: "Văn bản «Cây bút trong thời của bàn phím» được đánh giá như sau", right: (q) => tf(q, [[/nên bỏ hẳn máy tính/, () => !/không ai bảo phải bỏ bàn phím/.test(doan("cay-but"))],
    [/không nhắc tới mặt mạnh nào của bàn phím/, () => !/máy tính nhanh và tiện hơn/.test(doan("cay-but"))], [/thừa nhận lợi ích của máy tính/, () => coTrong("cay-but", "Tất nhiên, không ai bảo phải bỏ bàn phím", "máy tính nhanh và tiện hơn nhiều")],
    [/Lời kêu gọi ở cuối văn bản cụ thể/, () => coTrong("cay-but", "một cuốn sổ nhỏ ghi điều mới học, một lá thư tay gửi người thân")]]) },
  { has: "Luận đề của văn bản «Giữ nghề", right: (q) => coTrong("giu-nghe", "giữ nghề còn là việc của cả những người không trực tiếp làm nghề") && motLuaChon(q, /^Giữ nghề truyền thống là việc của cả những người không làm nghề$/) },
  { has: "nhóm học sinh lập trang mạng giới thiệu cách đan giỏ", right: (q) => coTrong("giu-nghe", "Nghề cũng chỉ sống được khi có người kể về nó. Ở làng mây tre Phú Lâm") && motLuaChon(q, /có người kể/) },
  { has: "cách người viết thuyết phục người đọc trong văn bản trên", right: (q) => coTrong("giu-nghe", "Có người bảo nghề cũ không theo kịp thời đại", "Nhưng nghề cũ không đứng yên") && khongCo("giu-nghe", "%") && motLuaChon(q, /đáp lại cả người nghĩ khác/) },
  // Bài 4: sử thi
  { has: "cụm từ nào được nhắc lại để khắc hoạ một nét cố định", right: (q) => motLuaChonF(q, (o) => dem(q.q, boNgoac(o)) >= 3) },
  { has: "cả buôn mổ trâu, đánh chiêng", right: (q) => motLuaChon(q, /vinh quang chung của cả buôn làng/) },
  { has: "kể lại trận chung kết bóng đá của lớp mình theo «giọng sử thi»", right: (q) => motLuaChonF(q, (o) => /như sóng biển/.test(o) && /dậy đất|rung chuyển/.test(o)) },
  { has: "Câu nào dưới đây trong đoạn kể là lời nhân vật", right: (q) => { const nv = trichNV("uy-lit-xo"), ke = loiKe(doan("uy-lit-xo"));
    q.o.map(boNgoac).forEach((o) => assert.ok(nv.includes(o) || ke.includes(o), "lựa chọn phải là câu của đoạn kể: " + o)); return motLuaChonF(q, (o) => nv.includes(boNgoac(o)) && !ke.includes(boNgoac(o))); } },
  { has: "xưng tên là «Không Ai» cho thấy điều gì", right: (q) => coTrong("uy-lit-xo", "Tên tôi là Không Ai", "Không Ai hại ta!", "Chúng bỏ về") && motLuaChon(q, /^Trí tuệ tỉnh táo/) },
  { has: "Đọc lại đoạn kể về Uy-lít-xơ trong hang người khổng lồ", right: (q) => tf(q, [[/«Uy-lít-xơ mưu trí»/, () => coTrong("uy-lit-xo", "Uy-lít-xơ mưu trí")],
    [/chỉ lo thoát thân một mình/, () => !/mỗi người bám dưới bụng/.test(doan("uy-lit-xo"))], [/chính là Uy-lít-xơ, xưng «tôi»/, () => ngoiCua("uy-lit-xo") === 1],
    [/quá khứ xa xưa/, () => coTrong("uy-lit-xo", "thành Tơ-roa", "con trai thần Biển", "thần linh trừng phạt")]]) },
  { has: "Ác-giu-na bước ra từ đâu", right: (q) => coTrong("ac-giu-na", "Ác-giu-na lặng lẽ bước ra từ hàng các tu sĩ nghèo, áo vải bạc màu") && motLuaChon(q, /^Từ hàng các tu sĩ nghèo/) },
  { has: "Việc kể nhiều người thất bại trước khi Ác-giu-na bước ra", right: (q) => coTrong("ac-giu-na", "Có người nâng cung không nổi", "nhẹ như cầm một cành sậy") && motLuaChon(q, /^Tô đậm tài năng vượt trội/) },
  { has: "Những ý dưới đây nói về đoạn kể Ác-giu-na giương cung", right: (q) => tf(q, [[/Không gian hội kén rể rộng lớn/, () => coTrong("ac-giu-na", "Vua chúa, tướng lĩnh khắp các xứ kéo về")],
    [/«đông như kiến cỏ», «như sao sa»/, () => coTrong("ac-giu-na", "đông như kiến cỏ", "như sao sa")], [/cúi chào cây cung/, () => coTrong("ac-giu-na", "Chàng cúi chào cây cung như chào một bậc thầy")],
    [/Đám đông thờ ơ/, () => !/nín thở|reo hò/.test(doan("ac-giu-na"))]]) },
  { has: "gợi được không gian kì vĩ, rộng lớn quen thuộc của sử thi", right: (q) => motLuaChonF(q, (o) => /đỉnh núi/.test(o) && /chín ngọn đồi, mười con suối/.test(o)) },
  // Bài 5: chèo, tuồng
  { has: "Thế ai chẳng có gì bán thì nộp cái gì?", right: (q) => coTrong("ong-ly-di-cho", "TIẾNG ĐẾ: Thế ai chẳng có gì bán thì nộp cái gì?") && motLuaChon(q, /\(tiếng đế\)$/) },
  { has: "Thiếu… cái lòng thương dân ạ!", right: (q) => coTrong("ong-ly-di-cho", "MÕ: Thiếu… cái lòng thương dân ạ!", "Dạ, con đâu dám") && motLuaChon(q, /^Mượn lời đùa/) },
  { has: "Đoạn chèo «Ông lý đi chợ» được nhận xét như sau", right: (q) => tf(q, [[/tự giới thiệu mình bằng lời nói lối/, () => /^LÝ TRƯỞNG \(nói lối\):\nTa đây lý trưởng/m.test(doan("ong-ly-di-cho"))],
    [/Mõ giữ giọng nghiêm trang/, () => !/một mớ ạ|nộp tiếng cười/.test(doan("ong-ly-di-cho"))], [/viết theo thể lục bát/, () => lucBat(HAT_MO)],
    [/nhắm vào những người dân nghèo/, () => !/bụng phệ/.test(HAT_MO[0])]]) },
  { has: "Vì sao cùng một tích chèo, mỗi gánh chèo", right: (q) => motLuaChon(q, /truyền miệng/) },
  { has: "Bệnh gì ta cũng chữa được tuốt!", right: (q) => { assert.ok(/\(quay ra, nói nhỏ\) Có điều… ta chưa chữa khỏi cho ai bao giờ!/.test(q.q)); return motLuaChon(q, /^Thói khoác lác, bịp bợm$/); } },
  { has: "dựng lại một cảnh chèo cho buổi ngoại khoá", right: (q) => motLuaChon(q, /^Diễn trên chiếu, vừa nói vừa hát, múa/) },
  { has: "Nhân vật nào trong đoạn tuồng đại diện cho lòng trung nghĩa", right: (q) => coTrong("lao-tuong", "Thành còn, ta còn,\nThành mất, ta mất!", "kẻ bán nước") && motLuaChon(q, /^Lão tướng Đinh Cương$/) },
  { has: "Hai câu xướng «Gió bấc lạnh lùng thổi rát mặt", right: (q) => coTrong("lao-tuong", "(Xướng)\nGió bấc lạnh lùng thổi rát mặt,\nGươm trung vẫn sáng giữa đêm dày.") && motLuaChon(q, /không lay chuyển/) },
  { has: "Với đoạn tuồng «Lão tướng giữ thành»", right: (q) => tf(q, [[/Sứ giặc là nhân vật được người viết ngợi ca/, () => !/vênh váo|run run/.test(doan("lao-tuong"))],
    [/Lời nói lối của lão tướng gồm những câu ngắn/, () => NOI_LOI.length === 4 && NOI_LOI.every((l) => tieng(l).length === 4)], [/mua chuộc, phản bội/, () => coTrong("lao-tuong", "Vàng bạc đầy rương", "kẻ bán nước")],
    [/Tiếng trống trận ở cuối đoạn/, () => /Trống trận nổi lên dồn dập\.\)$/.test(doan("lao-tuong"))]]) },
  { has: "nhân vật được chia thành vai chín và vai lệch", right: (q) => { q.o.forEach((o) => assert.ok(VAI[o], "nhân vật chưa có trong bảng VAI: " + o)); return motLuaChonF(q, (o) => VAI[o] === "lệch"); } },
  // Tiếng Việt Bài 1–2
  { has: "Từ nào dưới đây là từ Hán Việt?", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(THUAN.has(boNgoac(o)), "lựa chọn sai là từ thuần Việt: " + o)); return motLuaChonF(q, (o) => HV_TU.has(boNgoac(o))); } },
  { has: "Câu nào dưới đây mắc lỗi lặp từ?", right: (q) => motLuaChonF(q, (o) => lapTu(o).length > 0) },
  { has: "Từ «cần mẫn» trong câu", right: (q) => motLuaChonF(q, (o) => o === NGHIA["cần mẫn"]) },
  { has: "đi tham quan cô giáo chủ nhiệm vừa ốm dậy", right: (q) => { assert.equal(DUNG_SAI["tham quan"], "thăm"); return motLuaChon(q, /«tham quan» không hợp/); } },
  { has: "mẹ đã đan cho tôi suốt mùa đông năm ngoái tỉ mỉ", right: (q) => { const goc = /«([^»]+)»/.exec(q.q)[1];
    q.o.forEach((o) => assert.ok(cungTieng(o.replace(/,/g, ""), goc), "câu sửa giữ đủ các tiếng của câu gốc: " + o)); return motLuaChonF(q, (o) => /tỉ mỉ đan/.test(o)); } },
  { has: "Câu nào dưới đây mắc lỗi về trật tự từ?", right: (q) => { q.o.forEach((o) => assert.ok(cungTieng(o, q.o[1]) || /Em được mẹ/.test(o), "các câu cùng nói một ý")); return motLuaChonF(q, (o) => /chiếc mới cặp sách/.test(o)); } },
  { has: "chỉ những người cùng học một thầy hay một trường", right: (q) => motLuaChonF(q, (o) => NGHIA[o] === "cùng học một thầy, một trường") },
  { has: "Từ «khảng khái» trong câu", right: (q) => motLuaChonF(q, (o) => o === NGHIA["khảng khái"]) },
  { has: "Xào xạc rơi đầy lá cuối thu", right: (q) => motLuaChon(q, /^Đó là phép đảo ngữ/) },
  { has: "Cậu ấy rất bàng quang", right: (q) => motLuaChonF(q, (o) => o === `Thay «bàng quang» bằng «${DUNG_SAI["bàng quang"]}»`) },
  // Tiếng Việt Bài 3–4
  { has: "Chạy bộ buổi sáng mang lại nhiều lợi ích", right: (q) => { q.o.forEach((o) => assert.ok(q.q.includes(o), "lựa chọn là câu của đoạn văn: " + o)); return motLuaChonF(q, (o) => !/chạy|tim, phổi|sức khoẻ/i.test(o)); } },
  { has: "đưa lời của người khác vào bài theo cách trích dẫn trực tiếp", right: (q) => motLuaChonF(q, (o) => /: «[^»]+»$/.test(o)) },
  { has: "ở giữa đoạn trích có kí hiệu […]", right: (q) => motLuaChon(q, /lược bớt/) },
  { has: "Trời mưa rất to suốt buổi chiều. Vì vậy", right: (q) => { assert.ok(/vẫn ra sân/.test(q.q) && TU_NOI["Vì vậy"] === "nhân quả", "hai câu tương phản mà dùng từ nối chỉ nhân quả"); return motLuaChon(q, /^«Vì vậy» chỉ quan hệ nhân quả/); } },
  { has: "Bà tôi chăm một mảnh vườn bên hiên nhà. Họ trồng", right: (q) => motLuaChon(q, /^Đại từ «họ» không thay thế đúng/) },
  { has: "dòng nào dưới đây là một cước chú", right: (q) => motLuaChonF(q, (o) => /^⁽[\u00b9\u00b2\u00b3\u2070-\u2079]⁾ /.test(o)) },
  { has: "câu thứ hai nối với câu đầu nhờ từ ngữ nào", right: (q) => { const c2 = /\. ([^.]+)\.»$/.exec(q.q)[1]; return motLuaChonF(q, (o) => / ấy$/.test(boNgoac(o)) && c2.startsWith(boNgoac(o))); } },
  { has: "Cuối cùng, Nam đã đứng đầu cuộc thi hùng biện", right: (q) => { const t = trichDeBai(q); assert.ok(t.indexOf("Cuối cùng") < t.indexOf("Lúc đầu"), "câu có «Cuối cùng» đứng trước câu có «Lúc đầu»"); return motLuaChon(q, /^Kết quả lại đứng trước quá trình/); } },
  { has: "mắc lỗi gì khi trích dẫn?", right: (q) => { assert.ok(/Có người từng nói: «/.test(q.q), "lời trích không ghi người nói"); return motLuaChon(q, /không ghi rõ lời ấy của ai/); } },
  { has: "chín đoạn chỉ chép lại ý kiến của các nhà nghiên cứu", right: (q) => motLuaChon(q, /^Thiếu tiếng nói riêng$/) },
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
// chữ trích trong «» ở đề bài, lựa chọn của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ); câu thơ ngăn bằng « / »
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ");
  [q.q].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1)
    .forEach((x) => x.split(" / ").forEach((y) => assert.ok(t.includes(y.trim()), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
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
const BAI = ["Sức hấp dẫn của truyện kể", "Vẻ đẹp của thơ ca", "Nghệ thuật thuyết phục trong văn nghị luận", "Sức sống của sử thi", "Tích trò sân khấu dân gian"];
assert.deepEqual(TOPICS.slice(0, 5), BAI, "năm chủ đề đọc hiểu theo tên Bài 1–5, đứng đầu ma trận");
BAI.forEach((t) => assert.deepEqual(M[t], [1, 1, 1], t + ": ma trận [1, 1, 1]"));
Object.keys(PSG).forEach((id) => {
  const qs = kho.filter((q) => q.p === id);
  assert.deepEqual(qs.map((q) => q.lv), [1, 2, 3], "đoạn " + id + ": 3 câu mức 1-2-3");
  assert.ok(qs.every((q) => q.topic === qs[0].topic && BAI.includes(q.topic)), "đoạn " + id + ": câu cùng một chủ đề đọc hiểu");
});
// mỗi đề cố định đúng hai đoạn đọc: một đoạn của Bài 1–2, một đoạn của Bài 3–5; chủ đề đọc hiểu không có đoạn trong đề: ba câu lẻ mức 1-2-3
[d1, d2].forEach((b, i) => {
  const ps = [...new Set(b.questions.filter((q) => q.p).map((q) => q.p))], bai = ps.map((pp) => BAI.indexOf(b.questions.find((q) => q.p === pp).topic));
  assert.equal(ps.length, 2, `Đề ${i + 1}: hai đoạn đọc`);
  assert.ok(bai[0] <= 1 && bai[1] >= 2, `Đề ${i + 1}: một đoạn của Bài 1–2, một đoạn của Bài 3–5`);
  BAI.filter((_, k) => !bai.includes(k)).forEach((t) => assert.deepEqual(b.questions.filter((q) => q.topic === t && !q.p).map((q) => q.lv), [1, 2, 3], `Đề ${i + 1}, ${t}: ba câu lẻ mức 1-2-3`));
});
// câu riêng: mỗi bài một đoạn đọc, Bài 3 hai đoạn; mỗi bài khác thêm một câu lẻ
{
  const psR = (t) => [...new Set(rieng.filter((q) => q.topic === t && q.p).map((q) => q.p))];
  BAI.forEach((t, k) => assert.equal(psR(t).length, k === 2 ? 2 : 1, `câu riêng, ${t}: ${k === 2 ? 2 : 1} đoạn`));
  BAI.forEach((t, k) => assert.equal(rieng.filter((q) => q.topic === t && !q.p).length, k === 2 ? 0 : 1, `câu riêng, ${t}: ${k === 2 ? 0 : 1} câu lẻ`));
}
// câu lẻ đọc hiểu: tự có đoạn trích ngắn trong đề bài hay hỏi điều không phụ thuộc đoạn nào (không trỏ tới «đoạn trích», «văn bản trên»)
kho.filter((q) => BAI.includes(q.topic) && !q.p).forEach((q) => assert.ok(!/(đoạn trích|văn bản trên|bài thơ trên|đoạn kể trên)/.test(q.q), "câu lẻ trỏ tới đoạn đọc: " + ten.get(q)));
// ngữ liệu: truyện (Bài 1) có truyện ngắn và thần thoại; thơ (Bài 2) có thơ Đường luật và hai-cư; Bài 3 hai văn bản nghị luận; Bài 4 hai đoạn sử thi
// kể lại; Bài 5 có chèo và tuồng
const loai = (id) => { const tt = PSG[id].title; return /truyện ngắn/.test(tt) ? "truyện ngắn" : /thần thoại/.test(tt) ? "thần thoại" : /thơ Nôm/.test(tt) ? "thơ Đường luật" : /hai-cư/.test(tt) ? "hai-cư"
  : /nghị luận/.test(tt) ? "nghị luận" : /sử thi/.test(tt) ? "sử thi" : /đoạn chèo/.test(tt) ? "chèo" : /đoạn tuồng/.test(tt) ? "tuồng" : null; };
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t) => [...new Set(kho.filter((q) => q.topic === t && q.p).map((q) => loai(q.p)))].sort().join(", ");
assert.equal(loaiCua(BAI[0]), "thần thoại, truyện ngắn"); assert.equal(loaiCua(BAI[1]), "hai-cư, thơ Đường luật"); assert.equal(loaiCua(BAI[2]), "nghị luận");
assert.equal(loaiCua(BAI[3]), "sử thi"); assert.equal(loaiCua(BAI[4]), "chèo, tuồng");
// đoạn người soạn viết, người soạn kể lại, người soạn dịch nghĩa; bài thơ Nôm của tác giả đã mất trên 50 năm (Bà Huyện Thanh Quan, thế kỉ XIX)
Object.entries(PSG).forEach(([id, x]) => assert.ok(/người soạn (viết|kể lại|dịch nghĩa)/.test(x.title) || id === "thang-long-hoai-co", id + ": ghi người soạn viết, kể lại hay dịch nghĩa"));
assert.ok(/Bà Huyện Thanh Quan/.test(PSG["thang-long-hoai-co"].title));
["giu-nghe", "lao-tuong"].forEach((id) => assert.ok(/tự đặt/.test(PSG[id].title), id + ": ghi tên tự đặt"));
// không dùng văn bản đọc, thực hành đọc của sách (Ngữ văn 10 tập một Bài 1–5)
const VB_SACH = ["Truyện về các vị thần sáng tạo thế giới", "Thần Trụ Trời", "Tản Viên", "Chữ người tử tù", "Huấn Cao", "Tê-dê", "triêu nhan", "Phu-gi", "cánh quạ", "Thu hứng",
  "Mùa xuân chín", "Tiếng thu", "Ngân Hoa", "Hiền tài là nguyên khí", "Thân Nhân Trung", "Yêu và đồng cảm", "Phong Tử Khải", "Chữ bầu lên nhà thơ", "Lê Đạt", "Thế giới mạng",
  "Héc-to", "Ăng-đrô-mác", "Đăm Săn", "Nữ Thần Mặt Trời", "Ra-ma", "Xuý Vân", "Kim Nham", "Huyện đường", "Nghêu, Sò, Ốc, Hến", "Múa rối nước", "Hồn thiêng đưa đường", "Sơn Hậu"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách: ${v}`)));
// tiếng Việt: hai chủ đề gộp các mục Thực hành tiếng Việt của Bài 1–2 (từ Hán Việt; lỗi dùng từ, lỗi về trật tự từ) và Bài 3–4 (lỗi về mạch lạc và
// liên kết; trích dẫn, cước chú, phần bị tỉnh lược); Bài 5 không có mục Thực hành tiếng Việt
const TV = ["Từ Hán Việt. Lỗi dùng từ, lỗi về trật tự từ", "Mạch lạc và liên kết. Trích dẫn, cước chú, tỉnh lược"];
assert.deepEqual(TOPICS.slice(5), TV.concat(["Viết"]), "hai chủ đề tiếng Việt rồi Viết");
assert.ok(kho.filter((q) => TV.includes(q.topic)).every((q) => !q.p), "câu tiếng Việt không có đoạn đọc");
// chủ đề đủ câu để ôn riêng: mỗi chủ đề của ma trận (trừ Viết) từ 10 câu chấm tự động ngay trong kho này (phạm vi học kì I chưa có ở kho nào khác)
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động trong kho này"));
const VAN10 = BANKS.filter((b) => b.file === "10-van.js");
const cauVan10 = VAN10.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
// câu Viết: chỉ tự luận, tự chấm 4 điểm, đủ bốn kiểu bài Viết của tập một (Đề 1 Bài 3, Đề 2 Bài 2, hai câu riêng Bài 1 và Bài 4–5)
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25");
  assert.ok(/khoảng 600 chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
const KIEU = [[1, /phân tích chủ đề và đánh giá nét đặc sắc trong nghệ thuật kể chuyện/], [2, /phân tích, đánh giá bài thơ: chủ đề, cảm xúc của nhân vật trữ tình/],
  [3, /bài luận khoảng 600 chữ để thuyết phục bạn ấy thay đổi thói quen/], [4, /viết một bản báo cáo \(khoảng 600 chữ\)/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.equal(viet.length, 4, "bốn câu Viết");
const kieuCua = (q) => KIEU.find(([, re]) => re.test(q.q))[0];
assert.deepEqual([S.de1, S.de2].map((id) => kieuCua(viet.find((q) => q.src === id))), [3, 2], "câu Viết của hai đề cố định: Bài 3, Bài 2");
assert.deepEqual(viet.filter((q) => q.src === S.pool).map(kieuCua).sort(), [1, 4], "hai câu Viết riêng: Bài 1, Bài 4–5");
// đề tài Viết không trùng các đề Viết đã có của kho Ngữ văn 10 và đề Viết của kho khác đã biết (thức khuya, trì hoãn, trí tuệ nhân tạo, túi ni lông)
["thức khuya", "trì hoãn", "trí tuệ nhân tạo", "túi ni lông", "hoạt động vì cộng đồng"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.includes(k), "đề Viết trùng đề tài: " + k)));
// note (X86, 16/12/2026): phạm vi, trọng tâm, nhắc trường kiểm tra khác; không số câu từng mức, không «Có lời giải từng câu», không câu về đề chung của Sở
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 10 tập một, Bài 1–5/.test(b.note) && /trọng tâm Bài 3–5/.test(b.note) && /Trường kiểm tra khác thì xem đề cương của trường\.$/.test(b.note), b.id + ": note ghi phạm vi, trọng tâm, nhắc đề cương");
  assert.ok(!/câu mức|Có lời giải|Sở GD&ĐT|ma trận|chủ đề ghi theo/.test(b.note), b.id + ": note không ghi số câu từng mức, lời giải, đề chung của Sở");
});
assert.ok(p.note.length < d1.note.length, "note của đề ngẫu nhiên ngắn");
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "ck1-l10");
  assert.ok(k, "có kì thi ck1-l10");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "ck1-l10 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–5, trọng tâm Bài 3–5\./.test(k.scope), "phạm vi của ck1-l10 ghi Ngữ văn Bài 1–5, trọng tâm Bài 3–5");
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
    assert.ok(ps.length <= 1, t + ": nhiều nhất một đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
// lần rút đầu (chưa làm câu nào) luôn lấy trọn một đoạn của mỗi chủ đề đọc hiểu; câu lẻ ra khi đã làm các đoạn
assert.ok(BAI.every((t) => [...seen].length > 0), "đã rút");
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
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 10; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc đi trọn
// (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN10, t, { id: "chu-de", title: t });
  const co = cauVan10.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 10 có ${co} câu`);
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
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề; đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề. Đáp án tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như tests/soat-nhap.js; chuỗi có trong đề bài,
   lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type !== "mc") return [];
  const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " ");
  return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2);
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van10-ck1-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const pb = b.p ? PSG[b.p] : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(pb && b.p !== a.p ? [pb.title + " " + pb.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q), LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("Từ «cần mẫn» trong câu"), b = motCau("Cậu ấy rất bàng quang");
  const gia = Object.assign({}, b, { x: b.x + " Người siêng năng, chịu khó thì chẳng bao giờ thờ ơ." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: siêng năng chịu"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 11, 12 và các kho Ngữ văn 10 khác: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|11|12)-van\.js$/.test(b.file) || (b.file === "10-van.js" && !/^van10-ck1-/.test(b.id))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  ["van9-", "van11-", "van12-", "van10-gk2-", "van10-ck2-"].forEach((x) => assert.ok(khac.some((o) => o.id.startsWith(x)), "có kho " + x));
  // gần trùng (Rút ra N25; như tests/van10-ck2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "người soạn kể lại", "người soạn dịch nghĩa", "dưới đây", "đoạn trích", "đoạn truyện", "đoạn kể", "người viết", "người kể chuyện",
    "nhân vật trữ tình", "từ hán việt", "trật tự từ", "lỗi dùng từ", "mạch lạc", "liên kết", "trích dẫn", "cước chú", "tỉnh lược", "thơ hai-cư", "đường luật", "lục bát", "thể thơ",
    "sử thi", "tiếng đế", "nói lối", "khoảng 600 chữ", "bài văn", "bài luận", "báo cáo nghiên cứu"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 11, 12, kho Ngữ văn 10 khác");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 11, 12, kho Ngữ văn 10 khác: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Uy-lít-xơ", "Pô-li-phem", "Tơ-roa", "I-tha-ca", "Ô-đi-xê", "Hô-me-rơ", "Ác-giu-na", "Đru-pa-đa", "Đơ-rau-pa-đi", "Ma-ha-bha-ra-ta", "Đê-mê-tê", "Pê-xê-phôn",
  "Ha-đét", "Héc-mét", "Ô-lim-pơ", "Bu-sôn", "Ba-sô", "Ít-sa", "Bà Huyện Thanh Quan", "Thăng Long", "Đinh Cương", "Đông Ải", "Y Đôn", "Hồng Đức", "Phú Lâm"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn
// Bài 1–5): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "người soạn kể lại", "người soạn dịch nghĩa", "truyện ngắn người soạn viết", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "có tác dụng gì",
  "Sức hấp dẫn của truyện kể", "Vẻ đẹp của thơ ca", "Nghệ thuật thuyết phục trong văn nghị luận", "Sức sống của sử thi", "Tích trò sân khấu dân gian", "Từ Hán Việt",
  "Lỗi dùng từ, lỗi về trật tự từ", "Mạch lạc và liên kết", "Trích dẫn, cước chú, tỉnh lược", "nhân vật trữ tình", "thơ hai-cư", "thất ngôn bát cú Đường luật",
  "lời người kể chuyện", "lời nhân vật", "trích dẫn trực tiếp", "vai chín", "vai lệch", "tiếng đế", "nói lối", "báo cáo nghiên cứu", "bài viết đủ ba phần"];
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
  // bài thơ Nôm và các bài hai-cư người soạn dịch không có trong sách nào ở OnUp-Book (tìm câu thơ đặc trưng sau khi bỏ dấu)
  const thoSach = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Tạo hoá gây chi cuộc hí trường", "Đá vẫn trơ gan cùng tuế nguyệt", "Tiếng ve sầu thấm", "Ếch gầy ơi", "Phía đông vầng trăng mọc"].forEach((c) => assert.ok(!thoSach.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van10-ck1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN10 CK1 OK");
