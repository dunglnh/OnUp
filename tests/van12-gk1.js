// Kiểm tra ngân hàng Ngữ văn 12 giữa kì I của Phiên N12-gk1-van (data/banks/12-van.js, van12-gk1-*), theo mẫu tests/van12-gk2.js,
// tests/van12-ck2.js. Kho = Đề 1 + Đề 2 (đề ngẫu nhiên không có câu riêng). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// 10 – 8 – 7 của kho lớp 12 (đoạn “Chung của các phiên lớp 12” của docs/KE-HOACH-NOI-DUNG.md), đúng chữ chủ đề của kho cuối kì I.
// Đọc lại bằng code: bài thất ngôn bát cú người soạn viết (bảy tiếng mỗi câu; tiếng 2, 4, 6 theo luật bằng; niêm; một vần bằng ở cuối
// câu 1, 2, 4, 6, 8, câu không vần tận cùng thanh trắc; đối ở hai câu thực, hai câu luận theo bảng DOI; nhịp 4/3 theo bảng NHIP), bài
// thơ tám chữ (tám tiếng mỗi dòng, vần liền từng cặp dòng), bài thơ năm chữ (năm tiếng mỗi dòng, dòng 2 và 4 mỗi khổ cùng vần bằng),
// bài thơ tự do (số tiếng mỗi dòng không đều), các câu thơ trong câu tiếng Việt (cặp câu có đối: cùng số tiếng, thanh ngược nhau ở tiếng
// 2, 4, 6, 7; cụm từ lặp ở đầu dòng); rồi tính lại đáp án các câu hỏi chi tiết (đối chiếu chữ của đoạn đọc), các câu đúng/sai 4 ý, các
// câu tiếng Việt (CHECKS: nhận câu bằng một đoạn chữ của đề, đúng một câu trong kho; chỉ một lựa chọn có dấu hiệu được hỏi: lối nói
// lịch sự quá mức, yếu tố nhại, giọng trang trọng cho việc vặt, lời khen ngược; cụm từ ghép hai nghĩa đối chọi theo bảng DOI_NGHIA;
// từ ngữ chỉ hoạt động của người gán cho vật; cặp câu đối).
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu hai đoạn mỗi đề cố định, đoạn 3 câu mức 1-2-3; Bài 1: bốn đoạn văn theo lối tiểu
// thuyết; Bài 2: Đề 1 một bài thất ngôn bát cú và một bài thơ tám chữ, Đề 2 một bài thơ năm chữ và một bài thơ tự do; không dùng văn
// bản của sách), ba chủ đề tiếng Việt đủ 10 câu chấm tự động cùng kho cuối kì I, câu Viết (chỉ tự luận, tự chấm, tổng 4 điểm, hai kiểu
// bài Viết của Bài 1, 2; tác phẩm đem so sánh khác kho cuối kì I và khác các cặp tác phẩm sách gợi ý), note (phạm vi, nhắc trường
// kiểm tra cả Bài 3; không có câu về đề chung của Sở), dạng câu (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn),
// đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không
// là lựa chọn duy nhất có chữ của nhãn chủ đề, gọi người làm bài là “bạn”, đề bài không trùng, rút thử nhiều lần (đúng ma trận, trọn hai
// đoạn mỗi bài, gặp đủ câu; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề” rút chung câu cùng chủ đề của mọi
// kho Ngữ văn 12, dò lộ đáp án giữa các câu rút được cùng lúc (chuỗi 3 từ liền nhau của đáp án; đáp án ngắn thì cả đáp án) ở đề bài,
// lựa chọn, lời giải, đáp án, đoạn đọc của câu kia: mọi cặp câu của kho này trừ hai câu Viết, và mọi cặp câu cùng chủ đề của kho này với
// kho cuối kì I (đề “Ôn chủ đề” rút chung); DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM. So với kho cuối kì I: đề bài không gần
// trùng, không trùng chuỗi 6 từ của đề bài câu cùng chủ đề, đáp án không trùng, đoạn đọc không dùng lại câu văn, dòng thơ.
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp
// nguyên âm: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in cả chuỗi 6 từ. So thêm với mọi câu của các kho khác, cả câu riêng
// của các đề ngẫu nhiên: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/van12-gk1.js → in VAN12 GK1 OK.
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
const S = { de1: "van12-gk1-de1", de2: "van12-gk1-de2", pool: "van12-gk1-ngau-nhien" };
const CK1 = { de1: "van12-ck1-de1", de2: "van12-ck1-de2", pool: "van12-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
// vần: bỏ dấu thanh (giữ mũ, trăng, móc), bỏ phụ âm đầu; “gi”, “qu” tính là phụ âm đầu
const van = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase()
  .replace(/^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/, "");
const cuoi = (l) => { const w = tieng(l); return w[w.length - 1]; };
// hai dòng bảy tiếng đối nhau: cùng số tiếng, thanh ngược nhau ở tiếng 2, 4, 6 và tiếng cuối
const doiNhau = (a, b) => { const x = tieng(a), y = tieng(b); return x.length === 7 && y.length === 7 && [1, 3, 5, 6].every((k) => thanh(x[k]) !== thanh(y[k])); };

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 12); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "12-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(rieng.length, 0, "đề ngẫu nhiên không có câu riêng (hai đề cố định có đủ hai kiểu bài Viết)");
assert.equal(kho.length, d1.n + d2.n, "kho = hai đề cố định");
const PSG = Object.assign({}, d1.passages, d2.passages);
const ten = new Map();
[S.de1, S.de2].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van12-gk1-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const dongTho = (id) => doan(id).split("\n").filter((l) => l.trim());
const kho0 = (id) => doan(id).split(/\n\s*\n/).map((k) => k.split("\n").filter((l) => l.trim()));
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const trongNgoac = (q) => /«([^»]+)»/.exec(q.q)[1];
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);

/* ---------- thơ: luật, vần, số tiếng ---------- */
// thất ngôn bát cú luật bằng: tiếng 2, 4, 6 từng câu; niêm câu 2 – 3, 4 – 5, 6 – 7, 8 – 1; vần bằng ở câu 1, 2, 4, 6, 8
const LUAT_B = ["BTB", "TBT", "TBT", "BTB", "BTB", "TBT", "TBT", "BTB"];
const DOI = { "tham-thay": [[["Tóc bạc", "như sương", "thêm mấy độ"], ["Lòng trong", "như nước", "chẳng vơi đầy"]], [["Sớm gieo", "luống cải", "bên hiên vắng"], ["Chiều đọc", "trang thơ", "dưới gốc cây"]]] };
const NHIP = { "tham-thay": ["Mười năm xa cách | lại thăm thầy,", "Ngõ trúc quanh co | phủ bóng mây.", "Tóc bạc như sương | thêm mấy độ,", "Lòng trong như nước | chẳng vơi đầy.",
  "Sớm gieo luống cải | bên hiên vắng,", "Chiều đọc trang thơ | dưới gốc cây.", "Tiễn bước ra về | trăng đã tỏ,", "Lời thầy năm ấy | vẫn còn đây."] };
const kiemBatCu = (id) => {
  const l = dongTho(id), w = l.map(tieng);
  assert.equal(l.length, 8, id + ": tám câu");
  w.forEach((x, i) => { assert.equal(x.length, 7, `${id}, câu ${i + 1}: bảy tiếng`); assert.equal([1, 3, 5].map((k) => thanh(x[k])).join(""), LUAT_B[i], `${id}, câu ${i + 1}: tiếng 2, 4, 6 theo luật bằng`); });
  [[1, 2], [3, 4], [5, 6], [7, 0]].forEach(([a, b]) => assert.equal(thanh(w[a][1]), thanh(w[b][1]), `${id}: niêm câu ${a + 1} – câu ${b + 1}`));
  const v = [0, 1, 3, 5, 7].map((i) => cuoi(l[i]));
  assert.equal(new Set(v.map(van)).size, 1, `${id}: một vần ở cuối câu 1, 2, 4, 6, 8 (${v.join(", ")})`);
  assert.ok(v.every((x) => thanh(x) === "B") && new Set(v).size === 5, `${id}: vần bằng, các tiếng vần khác nhau`);
  [2, 4, 6].forEach((i) => assert.equal(thanh(cuoi(l[i])), "T", `${id}, câu ${i + 1}: câu không vần tận cùng thanh trắc`));
  DOI[id].forEach(([tren, duoi], k) => {
    const [a, b] = [2 + 2 * k, 3 + 2 * k], at = `${id}, câu ${a + 1} – ${b + 1}`;
    assert.equal(tieng(tren.join(" ")).join(" "), w[a].join(" "), at + ": bảng DOI khớp câu trên");
    assert.equal(tieng(duoi.join(" ")).join(" "), w[b].join(" "), at + ": bảng DOI khớp câu dưới");
    tren.forEach((x, j) => { assert.equal(tieng(x).length, tieng(duoi[j]).length, `${at}: vế «${x}» – «${duoi[j]}» cùng số tiếng`); assert.notEqual(thanh(cuoi(x)), thanh(cuoi(duoi[j])), `${at}: vế «${x}» – «${duoi[j]}» ngược thanh`); });
  });
  assert.deepEqual(NHIP[id].map((x) => x.replace(" | ", " ")), l, id + ": bảng NHIP khớp từng câu");
  NHIP[id].forEach((x, i) => assert.equal(x.split(" | ").map((s) => tieng(s).length).join("/"), "4/3", `${id}, câu ${i + 1}: nhịp 4/3`));
  return w;
};
kiemBatCu("tham-thay");
// thơ tám chữ: tám tiếng mỗi dòng, vần liền (dòng 1 – 2, 3 – 4 mỗi khổ cùng vần)
const kiemTamChu = (id) => {
  const ks = kho0(id);
  ks.forEach((k, j) => {
    assert.equal(k.length, 4, `${id}, khổ ${j + 1}: bốn dòng`);
    k.forEach((l, i) => assert.equal(tieng(l).length, 8, `${id}, khổ ${j + 1}, dòng ${i + 1}: tám tiếng`));
    [[0, 1], [2, 3]].forEach(([a, b]) => assert.equal(van(cuoi(k[a])), van(cuoi(k[b])), `${id}, khổ ${j + 1}: dòng ${a + 1} – ${b + 1} cùng vần`));
  });
  return ks;
};
// thơ năm chữ: năm tiếng mỗi dòng, dòng 2 và 4 mỗi khổ cùng vần bằng, dòng 1 và 3 tận cùng thanh trắc
const kiemNamChu = (id) => {
  const ks = kho0(id);
  ks.forEach((k, j) => {
    assert.equal(k.length, 4, `${id}, khổ ${j + 1}: bốn dòng`);
    k.forEach((l, i) => assert.equal(tieng(l).length, 5, `${id}, khổ ${j + 1}, dòng ${i + 1}: năm tiếng`));
    assert.equal(van(cuoi(k[1])), van(cuoi(k[3])), `${id}, khổ ${j + 1}: dòng 2 – 4 cùng vần`);
    assert.ok(thanh(cuoi(k[1])) === "B" && thanh(cuoi(k[3])) === "B" && thanh(cuoi(k[0])) === "T" && thanh(cuoi(k[2])) === "T", `${id}, khổ ${j + 1}: vần bằng ở dòng 2, 4`);
  });
  return ks;
};
const loaiTho = (id) => {
  const l = dongTho(id), n = l.map((x) => tieng(x).length);
  if (l.length === 8 && n.every((x) => x === 7)) return "bát cú";
  if (n.every((x) => x === 8)) return "tám chữ";
  if (n.every((x) => x === 5)) return "năm chữ";
  return new Set(n).size >= 3 ? "tự do" : null;
};
const bienGoi = kiemTamChu("bien-goi"), hatMuoi = kiemNamChu("hat-muoi");
assert.equal(loaiTho("giac-mo-ve-lang"), "tự do", "giac-mo-ve-lang: thơ tự do, số tiếng mỗi dòng không đều");

/* ---------- đáp án tính lại bằng code, đối chiếu chữ của đoạn đọc, của câu ví dụ ---------- */
const coTrong = (id, s) => { assert.ok(doan(id).includes(s), `đoạn ${id} phải có «${s}»`); return true; };
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o.toLowerCase())); assert.equal(ok.length, 1, `${at}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
// cặp từ ngữ nghĩa đối chọi (nghịch ngữ): một lựa chọn duy nhất có cả hai vế trong cùng cụm «…»
const DOI_NGHIA = [["khổng lồ", "bé nhỏ"], ["thất bại", "vinh quang"], ["buồn", "tươi sáng"], ["đám đông", "cô độc"], ["cái chết", "bất tử"], ["nói dối", "thành thật"], ["kẻ thù", "thân thiết"], ["người lạ", "quen thuộc"], ["chia tay", "hạnh phúc"], ["thông thái", "ít chữ"]];
const coNghich = (s) => (String(s).match(/«[^»]+»/g) || [String(s)]).some((c) => DOI_NGHIA.some(([a, b]) => c.toLowerCase().includes(a) && c.toLowerCase().includes(b)));
const motNghich = (q, at) => { const ok = q.o.filter(coNghich); assert.equal(ok.length, 1, `${at}: đúng một lựa chọn có cặp nghĩa đối chọi, có ${ok.length}`); return ok[0]; };
// từ ngữ chỉ hoạt động, tâm trạng của người
const NGUOI = /(thì thầm|kể chuyện|thương|thức|ngóng|khóc)/;
// cụm từ lặp ở đầu mọi dòng
const lapDau = (dong) => { const w = dong.map((l) => tieng(l.toLowerCase())); let k = 0; while (w.every((x) => x[k] && x[k] === w[0][k])) k++; return w[0].slice(0, k).join(" "); };
const dongTrong = (q) => trongNgoac(q).split(" / ");
const CHECKS = [
  /* ---- Đề 1 ---- */
  { id: S.de1, has: "khi con hỏi chủ nhật có về không", right: (q) => coTrong("ca-dem", "Mẹ về sớm, mua cho con đôi giày mới.") && motLuaChon(q, /về sớm.*đôi giày mới/, "lời Huệ hứa với con") },
  { id: S.de1, has: "Huệ tháo đường may lệch rồi may lại", right: (q) => coTrong("ca-dem", "chậm hơn, kĩ hơn") && coTrong("ca-dem", "chị mới giật mình") && motLuaChon(q, /rối lòng/, "tâm trạng của Huệ") },
  { id: S.de1, has: "cách xây dựng nhân vật Huệ", right: () => {
    const t = doan("ca-dem");
    // người kể ngôi thứ ba (không xưng «tôi») mà thuật lại ý nghĩ của Huệ; không có lời chê trách; cảnh nhà chỉ thoáng hiện quanh cuộc gọi; chuyện thường ngày
    return [!/(^|[\s,.])tôi[\s,.]/i.test(t) && /Chị nghĩ đến/.test(t), /(đáng trách|đáng lẽ|lẽ ra|sao nỡ)/.test(t), /gọi video về quê/.test(t) && /gian bếp dột/.test(t) && /tiền thuốc tháng này của bà/.test(t), false];
  } },
  { id: S.de1, has: "mỗi em còn nhận được một thùng", right: () => /một chiếc cặp sách và một thùng (\S+?)\./.exec(doan("trao-qua"))[1] },
  { id: S.de1, has: "Thật ra ông chỉ vượt một con dốc trải nhựa", right: (q) => coTrong("trao-qua", "vượt núi cao, vượt suối sâu") && coTrong("trao-qua", "một con dốc trải nhựa") && motLuaChon(q, /^lật tẩy/, "giễu lời ca ngợi") },
  { id: S.de1, has: "câu hỏi của cậu bé lớp ba", right: (q) => coTrong("trao-qua", "chụp ảnh xong rồi, chúng con về được chưa ạ?") && motLuaChon(q, /^cái nhìn trẻ thơ.*buổi chụp ảnh$/, "chi tiết cuối đoạn") },
  { id: S.de1, has: "Theo hai câu luận", right: (q) => {
    const [l5, l6] = dongTho("tham-thay").slice(4, 6);
    assert.ok(/^Sớm gieo luống cải bên hiên/.test(l5) && /^Chiều đọc trang thơ dưới gốc cây/.test(l6), "hai câu luận của «Thăm thầy»");
    return motLuaChon(q, /^sớm gieo cải bên hiên, chiều đọc thơ dưới gốc cây$/, "việc buổi sớm, buổi chiều");
  } },
  { id: S.de1, has: "Hai câu thực «Tóc bạc như sương", right: (q) => { const [l3, l4] = dongTho("tham-thay").slice(2, 4); assert.ok(/^Tóc bạc/.test(l3) && /chẳng vơi đầy/.test(l4), "hai câu thực"); return motLuaChon(q, /bạc tóc, không làm phai/, "tóc đổi, lòng không đổi"); } },
  { id: S.de1, has: "Nhóm dấu hiệu nào trong bài cho thấy rõ nhất điều đó", right: (q) => { assert.equal(loaiTho("tham-thay"), "bát cú"); return motLuaChon(q, /^niêm luật chặt, hai cặp câu đối nhau; có ngõ trúc/, "nét cổ điển của bài bát cú"); } },
  { id: S.de1, has: "căn gác trọ được so sánh với hình ảnh nào", right: (q) => { const m = /^Căn gác trọ chật như (.+?),$/.exec(bienGoi[0][0]); assert.ok(m, "câu đầu «Biển gọi»"); return q.o.find((o) => o.toLowerCase() === m[1]); } },
  { id: S.de1, has: "Tôi đếm đời bằng tiếng kim đồng hồ", right: (q) => trongNgoac(q).split(" / ").every((l) => coTrong("bien-goi", l.replace(/[,.]$/, ""))) && motLuaChon(q, /đơn điệu.*tàn lụi/, "ngày đều đều, giấc mơ héo dần") },
  { id: S.de1, has: "phong cách của bài thơ «Biển gọi» đúng hay sai", right: () => {
    const t = doan("bien-goi");
    // c) bài thơ dồn vào cảm xúc (có lời gọi, dấu chấm than), không nghiêng về hiện thực; d) «Tôi vẫn ra khơi»: không cam chịu
    return [/chật như lòng bàn tay/.test(t) && /rời chốn ngục tù/.test(t), /uống cạn chân trời/.test(t) && /gối đầu lên bão tố/.test(t), !/!/.test(t), !/Tôi vẫn ra khơi/.test(t)];
  } },
  { id: S.de1, has: "Bạn Khoa đến buổi họp nhóm muộn", right: (q) => { const ok = q.o.filter((o) => /^Kính chào/.test(o) && /mới .* có .* thôi/.test(o)); assert.equal(ok.length, 1, "lời lịch sự quá mức: một lựa chọn"); return ok[0]; } },
  { id: S.de1, has: "Tớ là người sống có kế hoạch", right: (q) => { const nhai = /«([^»]+)\.»/.exec(q.q)[1].replace(/^Tớ là /, ""); const ok = q.o.filter((o) => o.includes(nhai)); assert.equal(ok.length, 1, "yếu tố nhại: một lựa chọn nhắc lại lời của Long"); return ok[0]; } },
  { id: S.de1, has: "Bài văn ba dòng của cậu", right: (q) => motLuaChon(q, /^chê bài văn quá ngắn/, "hàm ý chê bài viết sơ sài") },
  { id: S.de1, has: "chuyên mục «Cười mà ngẫm»", right: (q) => motLuaChon(q, /thế kia.*phí quá!$/, "giả vờ đồng tình để châm biếm") },
  { id: S.de1, has: "cụm từ đặt trong ngoặc kép là nghịch ngữ", right: (q) => motNghich(q, "nghịch ngữ trong ngoặc") },
  { id: S.de1, has: "một thất bại vinh quang", right: (q) => { const c = trongNgoac(q).toLowerCase(); q.o.forEach((o) => assert.ok(c.includes(o.slice(1, -1).toLowerCase()), "lựa chọn là cụm từ có trong câu: " + o)); return motNghich(q, "cụm từ là nghịch ngữ"); } },
  { id: S.de1, has: "nỗi buồn tươi sáng", right: (q) => motLuaChon(q, /^buồn mà ấm áp/, "tác dụng của nghịch ngữ") },
  { id: S.de1, has: "Nhan đề nào dưới đây dùng nghịch ngữ", right: (q) => motNghich(q, "nhan đề có nghịch ngữ") },
  { id: S.de1, has: "gán cho sự vật hành động của con người", right: (q) => { const ok = q.o.filter((o) => NGUOI.test(o) && !/ như /.test(o)); assert.equal(ok.length, 1, "nhân hoá: một dòng"); return ok[0]; } },
  { id: S.de1, has: "Hai dòng thơ nào (người soạn viết) có điệp ngữ", right: (q) => { // cặp lục bát có từ hai tiếng trở lên lặp lại ở cả hai dòng
    const lap = (o) => { const [a, b] = o.replace(/[«»]/g, "").split(" / ").map((l) => tieng(l.toLowerCase())); assert.deepEqual([a.length, b.length], [6, 8], "cặp lục bát: " + o); return new Set(a.filter((w) => b.includes(w))).size; };
    const ok = q.o.filter((o) => lap(o) >= 2); assert.ok(ok.length === 1 && q.o.filter((o) => lap(o) >= 1).length === 1, "điệp ngữ: một cặp"); return ok[0]; } },
  { id: S.de1, has: "hình ảnh «bóng râm» gợi điều gì", right: (q) => motLuaChon(q, /thế hệ trước.*thế hệ sau/, "ẩn dụ bóng râm") },
  { id: S.de1, has: "Mưa rơi trên mái phố", right: (q) => {
    const l = dongTrong(q);
    return [l.filter((x) => /^Mưa rơi trên/.test(x)).length === 2, doiNhau(l[2], l[3]), false, l.some((x) => /thương/.test(x))];
  } },
  /* ---- Đề 2 ---- */
  { id: S.de2, has: "Ai là người kể lại bữa cơm", right: (q) => coTrong("bua-com-thu-bay", "Tôi mười bốn tuổi") && motLuaChon(q, /mười bốn tuổi.*«tôi»/, "người kể") },
  { id: S.de2, has: "bố, anh và chú mỗi người nói một kiểu", right: (q) => coTrong("bua-com-thu-bay", "Nhất nghệ tinh, nhất thân vinh") && coTrong("bua-com-thu-bay", "«Kết nối», «đầu ra»") && motLuaChon(q, /quan niệm sống/, "nhiều bè ngôn ngữ") },
  { id: S.de2, has: "cách chọn người kể của đoạn trích", right: () => {
    const t = doan("bua-com-thu-bay");
    return [/tay mẹ run/.test(t) && /rửa rất lâu/.test(t), !/hiểu được chừng một nửa/.test(t), true, /không biết mình nên đứng về phía ai\.$/.test(t)];
  } },
  { id: S.de2, has: "ông Phúc cho bà cụ cầm chiếc chăn bông lấy bao nhiêu tiền", right: (q) => {
    const t = doan("hieu-cam-do"), xin = /cho tôi cầm (\S+) hào/.exec(t)[1], tra = /«Chăn bông cũ, rách, ẩm: (\S+) hào\.»/.exec(t)[1];
    const SO = { hai: 2, ba: 3, bốn: 4, năm: 5 };
    assert.ok(SO[tra] < SO[xin], "ông Phúc trả ít hơn số tiền bà cụ xin");
    return q.o.find((o) => o.toLowerCase().startsWith(tra + " hào, ít hơn"));
  } },
  { id: S.de2, has: "đã định nói «thôi thì năm hào»", right: (q) => coTrong("hieu-cam-do", "Ông đã định nói «thôi thì năm hào»") && coTrong("hieu-cam-do", "– Ba hào.") && motLuaChon(q, /trắc ẩn.*nhường chỗ/, "lòng trắc ẩn thua nỗi lo lời lỗ") },
  { id: S.de2, has: "chất hiện thực của đoạn trích", right: () => {
    const t = doan("hieu-cam-do");
    // a) lời kể không than thở, bình luận; c) bà cụ nói rồi bỏ lửng, ông Phúc đáp gọn; d) ông nhìn đúng chỗ bà cụ đã đứng
    return [/(thương thay|tội nghiệp|đáng thương|xót xa|than ôi|độc ác|nhẫn tâm)/i.test(t), /Lũ cuốn mất/.test(t), /nhà tôi còn ba đứa cháu…\n/.test(t) && /\n– Ba hào\. Lấy thì lấy, không thì thôi, cụ ạ\./.test(t), !/nhìn mãi ra cửa, chỗ lúc trưa bà cụ đã đứng/.test(t)];
  } },
  { id: S.de2, has: "Ở khổ thơ thứ ba, người con đang ở đâu, vào lúc nào", right: (q) => { assert.ok(/Chiều phố lạ mưa rơi/.test(hatMuoi[2][1]) && /Chấm miếng cơm với muối/.test(hatMuoi[2][2]), "khổ ba: chiều mưa phố lạ, cơm chấm muối"); return motLuaChon(q, /^nơi phố lạ, vào một chiều mưa rơi$/, "cảnh của khổ ba"); } },
  { id: S.de2, has: "«hạt muối» dần gợi đến điều gì", right: (q) => coTrong("hat-muoi", "Mà mặn suốt đời con.") && motLuaChon(q, /lặng thầm của cha/, "ý nghĩa biểu tượng") },
  { id: S.de2, has: "có thể thay cho «Hạt muối»", right: (q) => { const ok = q.o.filter((o) => /(mặn|muối)/.test(o.toLowerCase()) && /cha/.test(o.toLowerCase())); assert.equal(ok.length, 1, "nhan đề giữ hình ảnh trung tâm và người cha: một lựa chọn"); return ok[0]; } },
  { id: S.de2, has: "mẹ lấy sợi ___ vá lại bầu trời", right: () => /lấy sợi (.+?) vá lại bầu trời/.exec(doan("giac-mo-ve-lang"))[1] },
  { id: S.de2, has: "đường làng «chảy qua phòng tôi»", right: (q) => coTrong("giac-mo-ve-lang", "Con đường làng chảy qua phòng tôi") && coTrong("giac-mo-ve-lang", "rơi lộp độp trên kính cửa sổ") && motLuaChon(q, /^nhớ làng/, "nỗi nhớ làng trong giấc mơ") },
  { id: S.de2, has: "bài thơ «Giấc mơ về làng» đúng hay sai", right: () => {
    const l = dongTho("giac-mo-ve-lang");
    return [!/^Tôi tỉnh dậy/.test(l[l.length - 2]), /chiếc lá vàng\.$/.test(l[l.length - 1]), loaiTho("giac-mo-ve-lang") !== "tự do", /gấp cả mùa thu bỏ vào túi áo tôi/.test(l.join("\n"))];
  } },
  { id: S.de2, has: "Câu văn nào dưới đây có hàm ý mỉa mai", right: (q) => { const ok = q.o.filter((o) => /ngài/.test(o) && /quyết định lịch sử/.test(o) && /năm phút/.test(o)); assert.equal(ok.length, 1, "giọng trang trọng cho việc vặt: một lựa chọn"); return ok[0]; } },
  { id: S.de2, has: "thật ra là lời chê người nghe", right: (q) => motLuaChon(q, /^quý hoá quá, cả năm học mới/, "lời khen ngược") },
  { id: S.de2, has: "Cảm ơn con đã nhớ đường về nhà", right: (q) => { assert.ok(/nửa đêm/.test(q.q), "hoàn cảnh: con về lúc nửa đêm"); return motLuaChon(q, /^lời trách con đi quá khuya/, "phần hàm ngôn"); } },
  { id: S.de2, has: "Cẩn thận như Mai thì cả lớp yên tâm quá", right: (q) => motLuaChon(q, /^ngoài khen mà trong chê; lỗi nhỏ/, "khen ngược một sơ suất nhỏ") },
  { id: S.de2, has: "mà không tạo thành nghịch ngữ", right: (q) => { const ok = q.o.filter((o) => !coNghich(o)); assert.ok(ok.length === 1 && /lạnh buốt.*ấm sực/.test(ok[0]), "ba câu có nghịch ngữ, một câu chỉ tương phản"); return ok[0]; } },
  { id: S.de2, has: "Câu nào dưới đây có một nghịch ngữ", right: (q) => motNghich(q, "câu có nghịch ngữ") },
  { id: S.de2, has: "chia tay hạnh phúc", right: (q) => motLuaChon(q, /buồn.*niềm vui/, "tâm trạng hai mặt") },
  { id: S.de2, has: "cả đời chưa học hết lớp ba", right: (q) => motNghich(q, "nghịch ngữ hợp với câu") },
  { id: S.de2, has: "có phép đối giữa hai dòng", right: (q) => { const ok = q.o.filter((o) => { const [a, b] = o.replace(/[«»]/g, "").split(" / "); return doiNhau(a, b); }); assert.equal(ok.length, 1, "cặp câu đối nhau: một lựa chọn"); return ok[0]; } },
  { id: S.de2, has: "Cả đời mẹ gánh bao mùa giông bão", right: (q) => { assert.ok(/hình ảnh «giông bão» dùng biện pháp tu từ nào/.test(q.q) && !/(như|tựa|tựa như)\s/.test(trongNgoac(q)), "hai dòng thơ không có từ so sánh"); return q.o.find((o) => o === "Ẩn dụ"); } },
  { id: S.de2, has: "Nhà nghèo, mái lá mưa còn dột", right: (q) => { const [a, b] = dongTrong(q); assert.ok(doiNhau(a, b), "hai câu đối nhau"); return motLuaChon(q, /chí học/, "tác dụng của phép đối"); } },
  { id: S.de2, has: "Những ngọn đèn biển thức suốt đêm dài", right: (q) => {
    const l = dongTrong(q);
    return [l.filter((x) => /^Những ngọn đèn/.test(x)).length === 2, l.some((x) => / thức /.test(x)), l.some((x) => /không cần ai biết tên/.test(x)), !l.some((x) => /^Chỉ mong thuyền ai cũng thấy đường về/.test(x))];
  } }
];
let n = 0;
CHECKS.forEach((c) => {
  const q = motCau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});

/* ---------- ma trận, đoạn đọc, câu Viết, note ---------- */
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
// đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung): hai chủ đề đọc hiểu theo tên Bài 1, 2, ba chủ đề tiếng Việt của Bài 1, 2
const k1 = [bank(CK1.de1), bank(CK1.de2), bank(CK1.pool)];
assert.ok(k1.every(Boolean), "có kho Ngữ văn 12 cuối kì I");
const M1 = Object.keys(k1[2].pool.matrix);
TOPICS.forEach((t) => assert.ok(M1.includes(t), "chủ đề có trong ma trận kho cuối kì I: " + t));
const BAI = ["Khả năng lớn lao của tiểu thuyết", "Những thế giới thơ"];
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, BAI, "hai chủ đề đọc hiểu theo tên Bài 1, 2, đứng đầu ma trận");
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [2, 2, 2], t + ": ma trận [2, 2, 2]");
  [S.de1, S.de2].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, `${id}, ${t}: hai đoạn`);
    ps.forEach((pp) => assert.deepEqual(qs.filter((q) => q.p === pp).map((q) => q.lv), [1, 2, 3], `${id}, ${t}, đoạn ${pp}: 3 câu mức 1-2-3`));
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
// Bài 1: bốn đoạn văn người soạn viết theo lối tiểu thuyết; Bài 2: Đề 1 một bài bát cú (phong cách cổ điển) và một bài thơ tám chữ
// (phong cách lãng mạn), Đề 2 một bài thơ năm chữ (hình ảnh biểu tượng) và một bài thơ tự do (yếu tố siêu thực)
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
[S.de1, S.de2].forEach((id) => doanCua(id, BAI[0]).forEach((pp) => assert.ok(/\(người soạn viết theo lối tiểu thuyết\)$/.test(PSG[pp].title), pp + ": đoạn văn người soạn viết theo lối tiểu thuyết")));
assert.deepEqual(doanCua(S.de1, BAI[1]).map(loaiTho), ["bát cú", "tám chữ"], "Đề 1, Bài 2: một bài thất ngôn bát cú và một bài thơ tám chữ");
assert.deepEqual(doanCua(S.de2, BAI[1]).map(loaiTho), ["năm chữ", "tự do"], "Đề 2, Bài 2: một bài thơ năm chữ và một bài thơ tự do");
[S.de1, S.de2].forEach((id) => doanCua(id, BAI[1]).forEach((pp) => assert.ok(/\(thơ người soạn viết\)$/.test(PSG[pp].title), pp + ": thơ người soạn viết")));
// không dùng văn bản của sách (Ngữ văn 12 tập một, Bài 1–2: văn bản đọc, Thực hành đọc, bài viết tham khảo)
{
  const VB_SACH = ["Xuân Tóc Đỏ cứu quốc", "Mùa lá rụng trong vườn", "Trên xuồng cứu nạn", "Cuộc đời của Pi", "Cảm hoài", "Tây Tiến", "Đàn ghi ta của Lor-ca", "Bài thơ số 28",
    "Mảnh trăng cuối rừng", "Những đứa con trong gia đình", "Thu vịnh", "Đây mùa thu tới"];
  const tat = kho.flatMap(chu).concat(Object.values(PSG).flatMap((x) => [x.title, x.text])).join(" | ").toLowerCase();
  VB_SACH.forEach((v) => assert.ok(!tat.includes(v.toLowerCase()), "không dùng văn bản của sách: «" + v + "»"));
}
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
// tiếng Việt theo hai mục Thực hành tiếng Việt của Bài 1, 2; mỗi chủ đề 4 câu mỗi đề, cùng câu của kho cuối kì I đủ 10 câu chấm tự động
const TV = { "Nói mỉa": [2, 1, 1], "Nghịch ngữ": [2, 1, 1], "Biện pháp tu từ trong thơ": [2, 2, 0] };
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), Object.keys(TV), "chủ đề tiếng Việt theo hai mục Thực hành tiếng Việt Bài 1, 2");
Object.entries(TV).forEach(([t, v]) => {
  assert.deepEqual(M[t], v, t + ": ô của ma trận");
  const co = kho.concat(k1[2].questions).filter((q) => q.topic === t && q.type !== "essay").length;
  assert.ok(co >= 10, `${t}: ${co} câu chấm tự động cùng kho cuối kì I (cần từ 10)`);
});
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm như câu bài văn của đề tốt nghiệp: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25");
  assert.ok(/khoảng 600 chữ/.test(q.q), "câu Viết khoảng 600 chữ: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
// hai kiểu bài Viết của Bài 1, 2: so sánh, đánh giá hai tác phẩm truyện (Đề 1), hai tác phẩm thơ (Đề 2)
const KIEU = [[1, /^Hãy so sánh, đánh giá hai tiểu thuyết «[^»]+» \([^)]+\) và «[^»]+» \([^)]+\)/], [2, /^So sánh, đánh giá .* hai bài thơ đã học: «[^»]+» \([^)]+\) và «[^»]+» \([^)]+\)/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.deepEqual([S.de1, S.de2].map((id) => KIEU.find(([, re]) => re.test(viet.find((q) => q.src === id).q))[0]), [1, 2], "câu Viết của hai đề cố định: Bài 1, Bài 2");
// tác phẩm đem so sánh: khác các tác phẩm câu Viết của kho cuối kì I và các cặp sách gợi ý ở mục Viết của Bài 1, 2 (tr. 32, 56)
{
  const tp = (q) => (q.q.match(/«[^»]+»/g) || []).map((s) => s.slice(1, -1));
  const cu = new Set(k1[2].questions.filter((q) => q.topic === "Viết").flatMap(tp));
  const GOI_Y = ["Hoàng tử bé", "Vừa nhắm mắt vừa mở cửa sổ", "Những ngày thơ ấu", "Thời thơ ấu", "Chí Phèo", "Lão Hạc", "Vợ nhặt", "Vợ chồng A Phủ", "Độc Tiểu Thanh kí",
    "Đất nước", "Việt Bắc", "Đồng chí", "Tự tình", "Thuyền và biển", "Tiếng hát con tàu"];
  viet.forEach((q) => tp(q).forEach((t) => { assert.ok(!cu.has(t), "tác phẩm đã có ở câu Viết của kho cuối kì I: " + t); assert.ok(!GOI_Y.includes(t), "tác phẩm sách gợi ý: " + t); }));
}
// từ khoá vấn đề nghị luận xã hội của các đề thi thử vào 10 (VAN_DE ở tests/van9-vao10.js) không có ở đề bài câu Viết
["so sánh bản thân", "nghệ thuật truyền thống", "nhận lỗi", "khuyết tật", "giữ lời hứa", "thức khuya"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.toLowerCase().includes(k), "đề Viết trùng vấn đề của đề thi thử vào 10: " + k)));
// note: phạm vi, nhắc trường kiểm tra cả Bài 3; không có câu về đề chung của Sở (Thông tư 89/2026 chỉ ở cuối kì)
[d1, d2].forEach((b) => {
  assert.ok(/^Ngữ văn 12 tập một, Bài 1–2: /.test(b.note), b.id + ": note ghi phạm vi");
  assert.ok(/Trường kiểm tra cả Bài 3 .* thì ôn thêm đề cuối kì I\./.test(b.note), b.id + ": note nhắc trường kiểm tra cả Bài 3");
  assert.ok(!/Sở GD&ĐT/.test(b.note), b.id + ": giữa kì I không có câu về đề chung của Sở");
});
{
  // lịch thi mặc định: đọc file như tests/van9-vao10.js
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "gk1-l12");
  assert.ok(k, "có kì thi gk1-l12");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "gk1-l12 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–2\./.test(k.scope), "phạm vi của gk1-l12 ghi Ngữ văn Bài 1–2");
}

/* ---------- dạng câu ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý (đoạn “Chung của các phiên lớp 12”)");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// lời giải không nói “ý thứ hai”, “phương án A”, “dòng thứ hai”: app xáo ý, phương án
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|dòng|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2); các lựa chọn không trùng nhau; đáp án đúng là lựa chọn dài nhất hay
// ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn (Phiên N9-ck1-lsdl-gdcd)
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
});
const dai = mc.filter((q) => q.o[0].length >= Math.max(...q.o.slice(1).map((o) => o.length))).length;
const ngan = mc.filter((q) => q.o[0].length <= Math.min(...q.o.slice(1).map((o) => o.length))).length;
assert.ok(3 * dai <= mc.length, `đáp án là lựa chọn dài nhất ở ${dai}/${mc.length} câu nhiều lựa chọn`);
assert.ok(3 * ngan <= mc.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn`);
// nhãn chủ đề hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6)
const khongDau0 = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
mc.forEach((q) => {
  const w = khongDau0(q.topic).split(/[^a-z0-9]+/).filter((x) => x.length > 1), cap = [];
  for (let i = 0; i + 1 < w.length; i++) cap.push(w[i] + " " + w[i + 1]);
  cap.forEach((c) => { const co = q.o.map((o) => khongDau0(o).replace(/[^a-z0-9]+/g, " ").includes(c)); assert.ok(!(co[0] && co.filter(Boolean).length === 1), `chỉ đáp án có chữ «${c}» của nhãn chủ đề: ${ten.get(q)}`); });
});
// gọi người làm bài là “bạn” (Rút ra RS9)
kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/(^|[\s(])em (hãy|có|nên|cần)\b/i.test(s), "gọi người làm bài là «bạn»: " + ten.get(q))));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "12-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, t + ": rút hai đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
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
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 12; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn
// đọc đi trọn (nhiều nhất một đoạn lấy một phần, không quá ⌈10/3⌉ đoạn)
const VAN12 = BANKS.filter((b) => b.file === "12-van.js");
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN12, t, { id: "chu-de", title: t });
  const co = VAN12.flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === t && q.type !== "essay")).length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho có ${co} câu`);
  assert.ok(co >= Quiz.TOPIC_N, `Ôn chủ đề «${t}»: có ${co} câu, cần từ ${Quiz.TOPIC_N}`);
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

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Rút cùng lúc: đề “Ôn chủ đề” rút chung cả chủ đề (cả câu của hai đề và của kho cuối kì I cùng chủ đề), đề ngẫu nhiên rút hai đoạn mỗi
   bài và các câu tiếng Việt của những ô rút từ 2 câu, nên mọi cặp câu khác nhau của kho đều có thể ra cùng lúc, trừ hai câu Viết (ô rút
   1 câu, đề “Ôn chủ đề” bỏ câu tự luận). Đáp án (lựa chọn đúng, đáp án điền) tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống
   thì lấy cả đáp án); chuỗi có trong đề bài, lựa chọn, lời giải, đáp án hay đoạn đọc (khác đoạn của câu này) của câu kia thì in ra với
   DO_LO=1 để xem tay; danh sách đã xem ở DA_XEM. */
const tu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tu(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const cungLuc = (a, b) => a !== b && !(a.topic === "Viết" && b.topic === "Viết");
const PSG1 = Object.assign({}, k1[0].passages, k1[1].passages, k1[2].passages);
const psgCua = (q) => (/^van12-ck1-/.test(q.src) ? PSG1[q.p] : PSG[q.p]);
const doLo = (qs, tenCau) => {
  const ra = [];
  qs.forEach((q) => {
    const dap = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? [q.ans[0]] : []; // câu điền: đáp án chính (các đáp án sau là cách viết khác)
    const C = [...new Set(dap.flatMap(cum))];
    if (!C.length) return;
    qs.forEach((p2) => {
      if (!cungLuc(q, p2)) return;
      const T = " " + chu(p2).concat(p2.p && (p2.p !== q.p || p2.src !== q.src) && psgCua(p2) ? [psgCua(p2).text] : []).map((s) => tu(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${tenCau(p2)} → ${tenCau(q)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const kho1 = k1[2].questions;
const ten1 = new Map(kho1.map((q) => [q, "ck1:" + q.src.replace("van12-ck1-", "") + "#" + (kho1.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tenAll = (q) => ten.get(q) || ten1.get(q);
const lo = doLo(kho, tenAll);
// cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề” rút chung): chỉ giữ cặp có một câu của kho này
const loCK1 = TOPICS.filter((t) => t !== "Viết").flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(kho1.filter((q) => q.topic === t)), tenAll))
  .filter((s) => s.includes("ck1:") && !/^ck1:\S+ → ck1:/.test(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + lo.concat(loCK1).join("\n"));
const DA_XEM = [];
assert.deepEqual(lo.concat(loCK1), DA_XEM, "đáp án có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("ông Phúc cho bà cụ cầm chiếc chăn bông lấy bao nhiêu tiền"), b = motCau("Câu văn nào dưới đây có hàm ý mỉa mai");
  const gia = Object.assign({}, b, { x: b.x + " Hiệu cầm đồ trả ba hào, ít hơn số tiền bà cụ xin cầm." });
  assert.ok(doLo([a, gia], (q) => q.topic).some((s) => / ba hào ít$| bà cụ xin$/.test(s)), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho cuối kì I cùng môn ---------- */
// đáp án không trùng đáp án câu nào của kho cuối kì I; đề bài câu cùng chủ đề không trùng chuỗi 6 từ (như tests/van12-ck2.js)
{
  const dap = (q) => (q.type === "mc" ? goc(q.o[0]) : q.type === "fill" ? goc(q.ans[0]) : null);
  const cu = new Set(kho1.map(dap).filter(Boolean));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), "đáp án trùng một câu của kho cuối kì I: " + ten.get(q)));
  const c6 = (s) => { const w = tu(s), r = new Set(); for (let i = 0; i + 6 <= w.length; i++) r.add(w.slice(i, i + 6).join(" ")); return r; };
  kho.forEach((q) => kho1.filter((o) => o.topic === q.topic).forEach((o) => {
    const chung = [...c6(q.q)].filter((x) => c6(o.q).has(x));
    assert.deepEqual(chung, [], `chuỗi 6 từ của đề bài trùng câu cùng chủ đề của kho cuối kì I: ${ten.get(q)} ~ ${ten1.get(o)}`);
  }));
  // câu ví dụ trong «» của câu tiếng Việt không dùng lại ví dụ của kho cuối kì I
  const vd = (q) => (q.q.match(/«[^»]{12,}»/g) || []).concat(q.o || []).map(goc).filter((s) => s.length >= 12);
  const cuVd = new Set(kho1.flatMap(vd));
  kho.filter((q) => !q.p).forEach((q) => vd(q).forEach((s) => assert.ok(!cuVd.has(s), "câu ví dụ dùng lại của kho cuối kì I: " + ten.get(q))));
}
// gần trùng (Rút ra N25; như tests/van12-gk2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho cuối
// kì I và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cụm chung của đề Ngữ văn (CUM), cặp có số hay chữ đơn,
// cặp của nhãn chủ đề và cặp có ở từ 3% số câu của data/banks/12-van.js.
{
  const CUM = ["mỗi nhận xét sau", "đúng hay sai", "người soạn viết", "dưới đây", "trong các câu sau", "biện pháp tu từ", "đoạn trích", "người viết", "khoảng 600 chữ"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const deVan12 = VAN12.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), df = {};
  deVan12.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * deVan12.length)); };
  const gan = kho.flatMap((q) => { const c = capAm(q); return kho1.map((o) => { const d = capAm(o), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${ten1.get(o)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho cuối kì I");
}
// ngữ liệu không dùng lại của kho cuối kì I: không dòng thơ, câu văn nào của đoạn đọc trùng đoạn đọc của kho đó
{
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(Object.values(PSG1).flatMap((x) => cau(x.text)));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu của kho cuối kì I: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => String(s).normalize("NFC").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const boChuoi = (texts, k) => { const set = new Set(); texts.forEach((t) => chuoi(t, k).forEach((c) => set.add(c))); return set; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-12-tap-1/.test(f)), "OnUp-Book có Ngữ văn 12 tập một");
  const texts = SACH.map((f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]* ===/g, " "));
  const bao = (k) => { const set = boChuoi(texts, k); return kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => set.has(c)).map((c) => `${ten.get(q)}: ${c}`))); };
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const khac = BANKS.filter((b) => !/^van12-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).join(" | ")));
  const bao = (k) => { const set = boChuoi(khac, k); return kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].filter((c) => set.has(c)).map((c) => `${ten.get(q)}: ${c}`)); };
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại, đối chiếu bằng code; kho " + kho.length + " câu, " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + "/" + mc.length + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN12 GK1 OK");
