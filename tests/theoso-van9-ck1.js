// Kiểm tra hai đề Ngữ văn 9 cuối kì I soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/9-van.js, van9-ck1-hn2026,
// van9-ck1-hcm2026; Phiên N9-dc1-van). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo đề chung của Sở”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó (cùng DE_TAI, KHOA).
// Kiểm tra từng đề: danh mục (tên, mã đọc bằng Quiz.deptOf, khối, môn, file, 90 phút, pts 10, không pool, chỉ gắn ck1-l9, không ở from của
// đề ngẫu nhiên nào); hai phần, sáu câu tự luận, chủ đề, mức, điểm từng câu đúng như đề thật (hướng dẫn chấm của Sở); thang chấm 0,25 / 0,5 / 1,
// tổng bằng pt, thang câu viết khớp từng khối của thang thật (mở đầu 0,5 – 0,25 – 2,5 – 0,25 – 0,5; TP.HCM 0,5 – 0,5 – 2 – 1,5 – 0,5); lời dặn;
// Quiz.grade; loại, độ dài văn bản (thơ 20–24 dòng, văn bản nghị luận không quá 700 chữ), độ dài bài mẫu của câu trả lời theo số dòng, số chữ.
// Tính lại từ chữ của văn bản: luật song thất lục bát của bài thơ (số tiếng, thanh, vần lưng, vần chân; Tri thức ngữ văn Bài 2, tr. 40) rồi tên
// thể thơ, dấu hiệu, các cặp vần của gợi ý; từng hình ảnh, số lần lặp của điệp ngữ; cảnh vật, câu luận điểm, phần dẫn và cách dẫn, bằng chứng
// của văn bản nghị luận; câu thơ trích đúng bản đã đối chiếu (TRICH); chi tiết của truyện mà dàn ý nhắc tới; mọi chữ trong «» của đề bài, thang
// chấm, gợi ý có trong văn bản của phần đó (chữ không lấy từ văn bản ghi ở NGOAI).
// Rồi: không lặp đề tài của đề thật (DE_TAI), vấn đề nghị luận chưa kho nào hỏi (VAN_DE); dò lộ (mọi câu cùng hiện): ý chính của câu này (KHOA)
// không có ở lời dặn, tên văn bản, đề bài câu khác, lời giải và thang chấm câu đứng trước; DO_LO=1 in thêm chuỗi 3 từ để xem tay. Đề bài không
// chuỗi 6 từ nào trùng đề bài câu khác của 9-van.js; không chuỗi 8 từ nào trùng câu, đoạn đọc của mọi kho khác, trùng giữa hai đề, trùng chữ OCR
// của Ngữ văn 6–12, Tiếng Việt 4–5 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ); đoạn đọc không dùng lại câu văn, dòng thơ của kho nào;
// tên văn bản không có trong sách Ngữ văn 6–9. Tự thử với khung, thang chấm, câu thơ, câu trích, chỗ lộ cố ý viết sai.
// Chạy: node tests/theoso-van9-ck1.js → in VAN9 DC1 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatLoiDan, soatTenSo, docLich } = require("./de-chung.js");
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "van9-ck1", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");
const sum = (a) => a.reduce((s, v) => s + v, 0), gan = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- khung của đề thật ----------
   Hà Nội (18/12/2026): hướng dẫn chấm đăng ngày thi; TP.HCM (21/12/2026): hướng dẫn chấm Sở công bố ngày 22/12. doc: văn bản đọc hiểu (mã, loại ghi ở
   tên, giới hạn độ dài) và năm câu [chủ đề, mức, điểm]; viet: câu viết (văn bản in kèm hay không, điểm, các khối của thang thật, cụm phải có trong đề
   bài, dàn ý); dan: cụm phải có trong lời dặn. */
const P1 = "Phần I. Đọc hiểu", P2 = "Phần II. Viết";
const THO = "Những cung bậc tâm trạng", NGHI = "Khám phá vẻ đẹp văn chương", DAN = "Cách dẫn trực tiếp và cách dẫn gián tiếp", VIET = "Viết";
const KHUNG = {
  "van9-ck1-hn2026": { noi: "Hà Nội", ma: "hn26",
    doc: { p: "hn26-giao-thua", loai: "thơ", dong: [20, 24], cau: [[THO, 1, 0.5], [THO, 1, 1], [THO, 2, 1.5], [THO, 2, 1.5], [THO, 3, 1.5]] },
    viet: { p: "", pt: 4, khoi: [0.5, 0.25, 2.5, 0.25, 0.5], de: ["bài văn nghị luận khoảng 400 chữ", "giải pháp"], y: ["Mở bài", "Nguyên nhân", "Giải pháp", "Kết bài"] },
    dan: ["đọc hiểu một bài thơ (6 điểm)", "bài văn nghị luận xã hội khoảng 400 chữ (4 điểm)"] },
  "van9-ck1-hcm2026": { noi: "TP.HCM", ma: "hcm26",
    doc: { p: "hcm26-lang-que", loai: "văn bản", chu: [250, 700], cau: [[NGHI, 1, 0.5], [DAN, 1, 0.5], [NGHI, 2, 1], [NGHI, 2, 1], [NGHI, 3, 2]] },
    viet: { p: "hcm26-buc-tranh", loai: "truyện", chu: [400, 900], pt: 5, khoi: [0.5, 0.5, 2, 1.5, 0.5], de: ["phân tích truyện ngắn", "chủ đề"], y: ["Mở bài", "Chủ đề", "Nghệ thuật", "Kết bài"] },
    dan: ["đọc hiểu một văn bản nghị luận văn học (5 điểm)", "bài văn phân tích một truyện ngắn (5 điểm)"] }
};
// đề tài của đề thật, không lặp lại (văn bản, đề bài)
const DE_TAI = {
  "van9-ck1-hn2026": [/quê mẹ/i, /hoà bình|hòa bình|chiến tranh|chiến dịch|lô cốt/i, /chủ động/i],
  "van9-ck1-hcm2026": [/(tình|lòng|người) mẹ|mẫu tử/i, /bà cháu|(bà|ông) (nội|ngoại)|gia đình/i, /cổ tích|quả thị/i]
};
// vấn đề nghị luận xã hội của câu viết: từ khoá có ở đề bài của đề, không có ở đề bài câu tự luận nào của các kho khác
const VAN_DE = { "van9-ck1-hn2026": [/(bài tập|làm việc|việc|học) nhóm/i] };
const DE = BANKS.filter((b) => b.file === "9-van.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ten = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
const ALL = DE.flatMap((b) => b.questions), M = POOL.pool.matrix, at = (q) => ten.get(q) || "thử";
const deBai = (q) => q.q.replace(/^Câu \d+\. /, ""), tenVB = (p) => p.title.replace(/^Phần [IVX]+\. [^:]+: /, "").replace(/ \([^()]*\)$/, "").replace(/[«»]/g, ""); // bỏ nhãn câu; tên văn bản, bỏ tên phần, loại
const chu = (q) => [q.q, q.x].concat(q.rubric.map((r) => r.c)), soChu = (s) => String(s).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/* ---------- tiếng, thanh, vần; luật song thất lục bát (như tests/van9-ck1.js) ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const van = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase()
  .replace(/^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/, "");
const khoTho = (p) => p.text.split(/\n\s*\n/).map((k) => k.split("\n").map((l) => l.trim()).filter((l) => l && !/^\(/.test(l))).filter((k) => k.length); // bỏ dòng ghi lời của ai, chú thích
const LUAT = [{ B: [5], T: [7] }, { B: [3, 7], T: [5] }, { B: [2, 6], T: [4] }, { B: [2, 6, 8], T: [4] }];
// kiểm luật từng khổ bốn dòng → các cặp tiếng hiệp vần [[a, b], …]
const songThatLucBat = (K, o) => {
  const cap = [], cung = (a, b, s) => { assert.equal(van(a), van(b), `${o}: ${s} («${a}» – «${b}»)`); assert.equal(thanh(a), thanh(b), `${o}: ${s}, thanh («${a}» – «${b}»)`); cap.push([a, b]); };
  let truoc = null;
  K.forEach((k, g) => {
    assert.equal(k.length, 4, `${o}, khổ ${g + 1}: bốn dòng`);
    const w = k.map(tieng);
    w.forEach((x, i) => {
      assert.equal(x.length, [7, 7, 6, 8][i], `${o}, khổ ${g + 1}, dòng ${i + 1}: số tiếng`);
      LUAT[i].B.forEach((v) => assert.equal(thanh(x[v - 1]), "B", `${o}, khổ ${g + 1}, dòng ${i + 1}: tiếng ${v} («${x[v - 1]}») phải thanh bằng`));
      LUAT[i].T.forEach((v) => assert.equal(thanh(x[v - 1]), "T", `${o}, khổ ${g + 1}, dòng ${i + 1}: tiếng ${v} («${x[v - 1]}») phải thanh trắc`));
    });
    if (truoc) cung(truoc, w[0][4], `khổ ${g + 1}, vần với khổ trước`);
    cung(w[0][6], w[1][4], `khổ ${g + 1}, vần lưng thất 1 – thất 2`); cung(w[1][6], w[2][5], `khổ ${g + 1}, vần chân thất 2 – lục`); cung(w[2][5], w[3][5], `khổ ${g + 1}, vần lưng lục – bát`);
    truoc = w[3][7];
  });
  return cap;
};

/* ---------- khung, thang chấm, lời dặn, độ dài văn bản ---------- */
const soatKhung = (b) => {
  const K = KHUNG[b.id], o = b.id, d = Quiz.deptOf(b), qs = b.questions;
  assert.ok(soatTenSo(b) === "" && d.subject === "Ngữ văn" && d.grade === 9 && d.term === "Cuối kì I" && d.place === K.noi && d.year === 2026, o + ": tên, mã của đề theo đề của Sở");
  assert.ok(b.grade === 9 && b.subject === "Ngữ văn" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, o + ": khối 9, môn Ngữ văn, 90 phút, pts 10, không auto, không pool");
  assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), ["ck1-l9"], o + ": chỉ gắn vào ck1-l9");
  assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), o + ": không ở from của đề ngẫu nhiên");
  const y = K.doc.cau.map(([topic, lv, pt]) => ({ part: P1, topic, lv, pt, p: K.doc.p })).concat({ part: P2, topic: VIET, lv: 3, pt: K.viet.pt, p: K.viet.p });
  assert.equal(qs.length, y.length, `${o}: ${y.length} câu như đề thật`); assert.equal(b.n, y.length, o + ": n");
  qs.forEach((q, i) => {
    const t = o + "#" + (i + 1), k = y[i];
    assert.ok(q.type === "essay" && M[q.topic], t + ": câu tự luận, chủ đề của ma trận " + POOL.id);
    ["part", "topic", "lv", "pt"].forEach((f) => assert.equal(q[f], k[f], `${t}: ${{ part: "tên phần", topic: "chủ đề", lv: "mức", pt: "điểm của câu" }[f]} như đề thật`));
    assert.equal(q.p || "", k.p, t + ": văn bản của câu");
    assert.ok(k.part === P1 ? q.q.startsWith(`Câu ${i + 1}. `) && /^\p{Lu}/u.test(deBai(q)) : !/^Câu \d/.test(q.q), `${t}: đề bài phần đọc hiểu mở đầu bằng nhãn “Câu ${i + 1}. ”, câu viết không có nhãn`);
    assert.ok(q.rubric.length >= 2 && q.rubric.every((r) => [0.25, 0.5, 1].includes(r.p) && /^\p{Lu}/u.test(r.c) && !/[.;]$/.test(r.c)) && gan(sum(q.rubric.map((r) => r.p)), q.pt), t + ": thang chấm từ hai ý, mỗi ý 0,25, 0,5 hoặc 1, tổng bằng điểm của câu");
    assert.equal(new Set(q.rubric.map((r) => r.c)).size, q.rubric.length, t + ": hai ý chấm giống nhau");
  });
  // câu viết: tổng dồn của thang chấm đi qua đúng mốc của từng khối ở thang thật; đề bài, dàn ý đủ các phần
  const v = qs[qs.length - 1], don = v.rubric.reduce((a, r) => a.concat((a[a.length - 1] || 0) + r.p), []);
  K.viet.khoi.reduce((s, x) => { assert.ok(don.some((z) => gan(z, s + x)), `${o}: thang câu viết không có mốc ${s + x} điểm (các khối ${K.viet.khoi.join(" – ")})`); return s + x; }, 0);
  K.viet.de.forEach((s) => assert.ok(v.q.includes(s), `${o}: đề bài câu viết thiếu “${s}”`));
  assert.ok(v.x.startsWith("Dàn ý gợi ý:\n") && K.viet.y.every((s) => new RegExp("\\n– " + s, "u").test(v.x)), `${o}: dàn ý có các phần ${K.viet.y.join(", ")}`);
  // văn bản: đúng các mã, loại ghi ở tên, độ dài
  assert.deepEqual(Object.keys(b.passages).sort(), [K.doc.p, K.viet.p].filter(Boolean).sort(), o + ": passages chỉ gồm văn bản của đề");
  [K.doc, K.viet].filter((x) => x.p).forEach((x) => {
    const p = b.passages[x.p]; assert.equal(p.title, `${x === K.doc ? P1 : P2}: «${tenVB(p)}» (${x.loai} người soạn viết)`, `${o}, ${x.p}: tên văn bản ghi tên phần, tên bài, loại và người soạn viết`);
    if (x.dong) { const n = khoTho(p).flat().length; assert.ok(n >= x.dong[0] && n <= x.dong[1], `${o}, ${x.p}: ${n} dòng thơ, cần ${x.dong.join("–")}`); }
    if (x.chu) { const n = soChu(p.text); assert.ok(n >= x.chu[0] && n <= x.chu[1], `${o}, ${x.p}: ${n} chữ, cần ${x.chu.join("–")}`); }
  });
  // lời dặn: soạn mới, không phải đề thật; năm sau có thể khác; các phần, cách làm
  assert.deepEqual(soatLoiDan(b.note), [], o + ": lời dặn");
  [`như đề kiểm tra chung cuối học kì I năm 2026 của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", "tự chấm từng ý theo thang", ...K.dan].forEach((s) => assert.ok(b.note.includes(s), `${o}: lời dặn thiếu “${s}”`));
  const G = Quiz.grade(qs, qs.map(() => null));
  assert.ok(G.max === 10 && G.auto === 0 && G.got === 0, o + ": Quiz.grade: tối đa 10, không có phần chấm tự động");
  assert.deepEqual(G.parts.map((p) => [p.part, p.max]), [[P1, sum(K.doc.cau.map((c) => c[2]))], [P2, K.viet.pt]], o + ": Quiz.grade: điểm từng phần");
};
DE.forEach(soatKhung);

/* ---------- đề tài: không lặp đề thật, vấn đề nghị luận chưa kho nào hỏi ---------- */
const chuThich = (s) => s.replace(/\n\n\([^\n]*\)$/, ""); // chú thích từ ngữ cuối văn bản (“thầy u: bố mẹ”) không phải đề tài
const soatDeTai = (b) => {
  const T = Object.values(b.passages).flatMap((p) => [p.title, chuThich(p.text)]).concat(b.questions.map((q) => q.q));
  DE_TAI[b.id].forEach((re) => T.forEach((t) => assert.ok(!re.test(t), `${b.id}: lặp đề tài của đề thật (${re}): ${(re.exec(t) || [])[0]}`)));
};
DE.forEach(soatDeTai);
Object.entries(VAN_DE).forEach(([id, ds]) => ds.forEach((re) => {
  assert.ok(DE.find((b) => b.id === id).questions.some((q) => q.topic === VIET && re.test(q.q)), `${id}: đề bài câu viết nói tới vấn đề ${re}`);
  BANKS.filter((b) => b.id !== id).forEach((b) => b.questions.forEach((q, i) => assert.ok(q.type !== "essay" || !re.test(q.q), `${id}: vấn đề ${re} đã có ở ${b.id}#${i + 1}`)));
}));

/* ---------- câu trích ----------
   TRICH: câu thơ của Nguyễn Bính, chữ theo bản mà ít nhất hai nguồn cùng ghi, so ngày 28/12/2026: «Người hàng xóm» (Wikisource, in năm 1940; Thi Viện
   ghi “mùng tơi”), «Tương tư» (Thi Viện, các trang phân tích), «Chân quê» (Thi Viện, Wikipedia; Wikisource ghi bản in khác “ở vườn chanh”).
   NGOAI: chữ trong «» không lấy từ văn bản: ý kiến nêu trong đề bài, bài mẫu, lời nói thường ngày làm ví dụ ở dàn ý. */
const TRICH = {
  "Người hàng xóm": "Nhà nàng ở cạnh nhà tôi, / Cách nhau cái giậu mồng tơi xanh rờn",
  "Tương tư": "Thôn Đoài ngồi nhớ thôn Đông, / Một người chín nhớ mười mong một người",
  "Chân quê": "Hoa chanh nở giữa vườn chanh, / Thầy u mình với chúng mình chân quê"
};
const NGOAI = { "hn26#5": [/^Đêm bão, /], "hn26#6": [/^ừ$/, /^sao cũng được$/], "hcm26#5": [/^Làng quê bây giờ khác rồi, /, /^Tôi không nghĩ như bạn\. /] };
const gon = (s) => " " + String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
const trongNgoac = (s) => [...String(s).matchAll(/«([^«»]+)»/g)].map((m) => m[1]);
let soTrich = 0;
const soatTrich = (b) => b.questions.forEach((q, i) => {
  const ma = KHUNG[b.id].ma + "#" + (i + 1), p = q.p ? b.passages[q.p] : null, T = p ? gon(tenVB(p) + " | " + p.text) : " ", bo = NGOAI[ma] || [];
  chu(q).flatMap(trongNgoac).filter((s) => !bo.some((re) => re.test(s))).forEach((s) => { assert.ok(T.includes(gon(s)), `${ma}: «${s}» không có trong văn bản`); soTrich++; });
});
DE.forEach(soatTrich);

/* ---------- tính lại từ chữ của văn bản ---------- */
const coDu = (o, s, ds) => ds.forEach((x) => assert.ok(s.includes(x), `${o}: thiếu “${x}”`));
const baiMau = (o, x, a, z) => { const m = /Một cách trả lời[^\n]*:\n«([^»]+)»/.exec(x); assert.ok(m, o + ": gợi ý cần một bài mẫu"); const n = soChu(m[1]); assert.ok(n >= a && n <= z, `${o}: bài mẫu ${n} chữ, cần ${a}–${z}`); };
const cauDau = (doan) => /^\(\d\) (.+?[.!?])(?= |$)/.exec(doan)[1];
const RIENG = {
  "van9-ck1-hn2026": (b) => {
    const [q1, q2, q3, q4, q5] = b.questions, K = khoTho(b.passages["hn26-giao-thua"]), D = K.flat();
    /* Câu 1: thể thơ tính từ số tiếng, thanh, vần; các dòng, cặp vần nêu ở gợi ý đúng là dấu hiệu của thể thơ */
    const cap = songThatLucBat(K, "hn26, bài thơ"), hiep = (a, c) => cap.some(([x, y]) => gon(x) === gon(a) && gon(y) === gon(c));
    assert.ok(q1.rubric[0].c.endsWith(": song thất lục bát") && q1.x.startsWith("Thể thơ song thất lục bát.\n"), "hn26#1: tên thể thơ");
    assert.ok(![b.note, ...Object.values(b.passages).flatMap((p) => [p.title, p.text]), ...b.questions.map((q) => q.q)].some((s) => /song thất|lục bát/i.test(s)), "hn26#1: tên thể thơ không có ở lời dặn, văn bản, đề bài");
    assert.ok(K.some((k) => q1.x.includes(`hai dòng bảy tiếng («${k[0]} / ${k[1].replace(/\.$/, "")}»)`) && q1.x.includes(`cặp dòng sáu tiếng – tám tiếng («${k[2]} / ${k[3].replace(/\.$/, "")}»)`)), "hn26#1: gợi ý trích trọn một khổ, đúng cặp dòng bảy tiếng, cặp dòng sáu – tám tiếng");
    const vanX = [...q1.x.matchAll(/«(\p{L}+)»((?: – «\p{L}+»)+)/gu)].map((m) => [m[1]].concat(trongNgoac(m[2])));
    assert.ok(vanX.length >= 2, "hn26#1: gợi ý nêu ít nhất hai nhóm vần");
    vanX.forEach((v) => v.slice(1).forEach((x, i) => assert.ok(hiep(v[i], x), `hn26#1: «${v[i]}» – «${x}» không phải cặp vần theo luật`)));
    const SO = ["một", "hai", "ba", "bốn", "năm", "sáu"], noi = /«(\p{L}+)» ở cuối khổ (\p{L}+) lại vần với «(\p{L}+)» ở khổ (\p{L}+)/u.exec(q1.x), g = noi && SO.indexOf(noi[2]);
    assert.ok(noi && g >= 0 && SO.indexOf(noi[4]) === g + 1 && gon(tieng(K[g][3])[7]) === gon(noi[1]) && gon(tieng(K[g + 1][0])[4]) === gon(noi[3]), "hn26#1: cặp vần nối hai khổ liền nhau");
    /* Câu 2: chi tiết nêu ở gợi ý → dòng thơ làm căn cứ */
    const TET = { "phố tất bật, nhà nhà đỏ lửa": "Phố tất bật, nhà nhà đỏ lửa", "Tết gọi rộn ràng": "Ngoài kia Tết gọi rộn ràng", "cơm tất niên": "Cơm tất niên đã nguội trên khay", "đồng hồ điểm đủ mười hai tiếng": "Đồng hồ điểm đủ mười hai tiếng",
      "bánh chưng xanh từng miếng sẻ chia": "Bánh chưng xanh từng miếng sẻ chia", "pháo hoa bừng sáng, hắt sắc màu qua ô kính": "Pháo hoa bừng sáng đằng kia", "lời chúc trao nhau ấm áp": "Lời chúc khẽ trao nhau ấm áp" };
    const y2 = q2.x.split("\n").filter((l) => l.startsWith("– "));
    assert.equal(y2.length, Object.keys(TET).length, "hn26#2: số chi tiết ở gợi ý");
    assert.ok(/^Tìm bốn chi tiết/.test(deBai(q2)) && y2.length >= 4 && q2.rubric.every((r) => /hai chi tiết/.test(r.c) && /mỗi chi tiết 0,25 điểm/.test(r.c)), "hn26#2: bốn chi tiết, mỗi chi tiết 0,25 điểm");
    const dong = y2.map((l) => { const k = Object.keys(TET).find((s) => l.includes(s)); assert.ok(k && D.some((x) => x.replace(/[,.]$/, "") === TET[k]), "hn26#2: không thấy dòng thơ của chi tiết “" + l + "”"); return TET[k]; });
    assert.equal(new Set(dong).size, y2.length, "hn26#2: mỗi chi tiết một dòng thơ");
    /* Câu 3: điệp ngữ đứng đầu bốn dòng của khổ hai, khổ ba, không ở chỗ khác */
    const diep = /điệp ngữ «([^»]+)» ở khổ thơ thứ hai và khổ thơ thứ ba/.exec(q3.q)[1], lap = K.map((k) => k.filter((l) => l.startsWith(diep + " ")).length);
    assert.deepEqual(lap, [0, 2, 2, 0, 0, 0], "hn26#3: điệp ngữ đứng đầu hai dòng ở khổ hai, hai dòng ở khổ ba"); assert.equal(D.join("\n").split(diep).length - 1, 4, "hn26#3: điệp ngữ không có ở chỗ khác");
    assert.ok(q3.x.startsWith(`«${diep}» đứng đầu bốn dòng thơ (hai dòng ở khổ hai, hai dòng ở khổ ba).`) && ["Nhịp điệu", "Nội dung", "Cảm xúc"].every((s) => q3.x.includes("\n– " + s + ": ")) && q3.rubric.length === 3, "hn26#3: ba tác dụng, số lần lặp");
    /* Câu 4: chữ trích ở thang chấm, gợi ý nằm trong khổ thơ cuối */
    const cuoi = gon(K[K.length - 1].join(" ")); assert.ok(/từ ngữ, hình ảnh ở khổ thơ cuối/.test(q4.q) && /Có dẫn từ ngữ, hình ảnh/.test(q4.rubric[2].c), "hn26#4: hỏi khổ thơ cuối, đề bài yêu cầu dẫn từ ngữ, hình ảnh");
    const tr4 = [q4.x].concat(q4.rubric.map((r) => r.c)).flatMap(trongNgoac); assert.ok(tr4.length >= 6, "hn26#4: có trích khổ thơ cuối"); tr4.forEach((s) => assert.ok(cuoi.includes(gon(s)), `hn26#4: «${s}» không có ở khổ thơ cuối`));
    /* Câu 5: khoảng 5–7 dòng */
    assert.ok(/khoảng 5–7 dòng/.test(q5.q) && q5.rubric.some((r) => /5–7 dòng/.test(r.c)) && /giúp bạn hiểu thêm điều gì/.test(q5.q) && /giúp bạn hiểu thêm/.test(q5.rubric[2].c), "hn26#5: khoảng 5–7 dòng, đề bài hỏi đủ điều thang chấm cho điểm"); baiMau("hn26#5", q5.x, 60, 100);
  },
  "van9-ck1-hcm2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, T = b.passages["hcm26-lang-que"].text, D = T.split("\n").filter((l) => /^\(\d\) /.test(l)), tr = b.passages["hcm26-buc-tranh"].text;
    assert.ok(D.length === 3 && D.every((d, i) => d.startsWith(`(${i + 1}) `)), "hcm26: ba đoạn đánh số");
    /* câu thơ trích trong văn bản đúng bản đã đối chiếu, đứng cạnh tên bài */
    const tho = trongNgoac(T).filter((s) => s.includes(" / "));
    assert.deepEqual(tho, Object.values(TRICH), "hcm26: câu thơ trích trong văn bản");
    Object.entries(TRICH).forEach(([bai, s]) => { const d = D.find((x) => x.includes(`«${s}»`)); assert.ok(d.includes(`«${s}» («${bai}»)`) || new RegExp(`bài «${bai}»[^«]*«`, "u").test(d.slice(0, d.indexOf(s))), `hcm26: câu thơ của bài «${bai}» đứng cạnh tên bài`); });
    /* Câu 1: các cảnh vật kể ở gợi ý có ở đoạn (1), ngoài câu thơ; giậu mồng tơi ở trong câu thơ */
    const ke = /^Đoạn \(1\) nhắc tới ([^;]+); trong hai câu thơ được dẫn còn có ([^.]+)\./.exec(q1.x), ngoai = D[0].replace(/«[^»]*»/g, " ");
    assert.ok(ke && ke[1].split(", ").length >= 4 && ke[1].split(", ").every((s) => ngoai.includes(s)) && TRICH["Người hàng xóm"].includes(ke[2].replace(/^giậu/, "giậu")), "hcm26#1: cảnh vật ở đoạn (1)");
    assert.ok(/^Kể ra ít nhất ba cảnh vật/.test(deBai(q1)) && q1.q.includes("đoạn (1)") && /hai cảnh vật/.test(q1.rubric[0].c) && /thêm ít nhất một cảnh vật/.test(q1.rubric[1].c), "hcm26#1: ít nhất ba cảnh vật ở đoạn (1)");
    /* Câu 2: câu văn có ở đoạn (3); phần sau “cho rằng” là phần dẫn, không nằm trong ngoặc kép → gián tiếp */
    const cau2 = trongNgoac(q2.q)[0], dan = /^(.+?) cho rằng (.+)\.$/.exec(cau2); assert.ok(dan && gon(D[2]).includes(gon(cau2)) && D[2].includes(dan[2]) && /ở đoạn \(3\)/.test(q2.q), "hcm26#2: câu văn có ở đoạn (3)");
    const cho = D[2].indexOf(dan[2]), kep = D[2].slice(0, cho).split("«").length > D[2].slice(0, cho).split("»").length || D[2][cho - 1] === "«";
    assert.equal(q2.rubric[0].c, `Chỉ ra đúng phần dẫn: «${dan[2]}»`, "hcm26#2: phần dẫn"); assert.equal(q2.rubric[1].c, "Nêu đúng cách dẫn: " + (kep ? "trực tiếp" : "gián tiếp"), "hcm26#2: cách dẫn");
    assert.ok(q2.x.includes(`«${dan[2]}»`) && new RegExp(`Đây là cách dẫn ${kep ? "trực" : "gián"} tiếp`).test(q2.x), "hcm26#2: gợi ý");
    /* Câu 3: luận điểm là câu mở đầu đoạn (1), (2) */
    const LD = [["cảnh vật quen thuộc của làng quê"], ["hồn quê", "nếp nghĩ", "lối nói của người dân quê"]];
    LD.forEach((ds, i) => { coDu(`hcm26: câu mở đầu đoạn (${i + 1})`, cauDau(D[i]), ds); coDu(`hcm26#3, luận điểm của đoạn (${i + 1})`, q3.rubric[i].c, [`đoạn (${i + 1})`].concat(ds)); });
    assert.ok(D[1].startsWith("(2) Nhưng cảnh vật mới chỉ là phần dễ thấy") && q3.x.includes("«Nhưng cảnh vật mới chỉ là phần dễ thấy»") && /đi sâu hơn/.test(q3.rubric[2].c), "hcm26#3: quan hệ giữa hai luận điểm");
    /* Câu 4: bằng chứng của đoạn (2) */
    const bc = Object.keys(TRICH).filter((k) => D[1].includes(`«${TRICH[k]}»`)); assert.deepEqual(bc, ["Tương tư", "Chân quê"], "hcm26#4: hai bằng chứng của đoạn (2)");
    bc.forEach((k) => assert.ok(q4.x.includes(`«${TRICH[k]}»`) && q4.rubric[1].c.includes(`«${k}»`), `hcm26#4: bằng chứng của bài «${k}»`)); assert.ok(deBai(q4).startsWith("Ở đoạn (2)"), "hcm26#4: hỏi đoạn (2)");
    [["kín đáo", "xóm làng"], ["mộc mạc"]].forEach((ds) => ds.forEach((s) => assert.ok(D[1].includes(s) && q4.x.includes(s), "hcm26#4: lí lẽ có chữ “" + s + "”")));
    /* Câu 5: khoảng 100 chữ */
    assert.ok(/khoảng 100 chữ/.test(q5.q) && q5.rubric.some((r) => /khoảng 100 chữ/.test(r.c)), "hcm26#5: khoảng 100 chữ"); baiMau("hcm26#5", q5.x, 85, 115);
    /* Câu 6: chi tiết dàn ý, thang chấm nhắc tới có trong truyện; mốc thời gian theo thứ tự; nhân vật thằng bé không có tên */
    const CHI_TIET = [["được vẽ không mất tiền", "Bữa nay ế, không lấy tiền."], ["Lời xin rụt rè", "nó mới rụt rè:\n– Ông ơi, ông vẽ thêm cho con cái cặp được không ông?"], ["quai khâu chỉ trắng", "một bên quai đứt đã được khâu lại bằng chỉ trắng"], ["cây bút chì dừng lại", "Cây bút chì trong tay ông Khiêm dừng lại."],
      ["kĩ hơn cả khuôn mặt", "vẽ kĩ hơn cả lúc vẽ khuôn mặt"], ["trả giá cao gấp ba", "trả giá cao gấp ba những bức khác"], ["hai lớp ni lông", "bọc hai lớp ni lông"], ["lớp học buổi tối", "Học buổi tối, không tốn tiền."], ["chưa biết tên", "Ông quên chưa hỏi tên nó."], ["hai lần ông Khiêm sực nhớ mình chưa hỏi", "Ông sực nhớ chưa hỏi tên thì nó đã khuất sau dòng người."], ["bức tranh không còn nói dối", "Đem về thì nó thành bức tranh nói dối."],
      ["vẽ thêm ở cuối truyện", "tỉ mẩn vẽ thêm lên quai cặp mấy mũi chỉ"], ["ông không biết em đi đâu suốt mùa hè", "Hết tháng Bảy vẫn chẳng thấy bóng nó đâu."], ["câu ghi trong sổ", "viết vào sổ: «Một em trai, có cặp.»"], ["em tự tay viết tên mình", "nắn nót tự viết lấy tên mình."]];
    CHI_TIET.forEach(([y, s]) => { assert.ok(q6.x.includes(y), "hcm26#6: dàn ý thiếu “" + y + "”"); assert.ok(tr.includes(s), "hcm26#6: truyện không có “" + s + "”"); });
    const thang = ["tháng Sáu", "tháng Bảy", "tháng Tám", "tháng Mười"].map((s) => tr.indexOf(s)); assert.ok(thang.every((x, i) => x > (i ? thang[i - 1] : 0)), "hcm26: các mốc tháng theo thứ tự"); assert.ok(/tháng Mười, em trở lại/.test(q6.x), "hcm26#6: tháng trở lại");
    assert.equal(tr.split("mũi dài mũi ngắn").length - 1, 2, "hcm26: «mũi dài mũi ngắn» có ở chiếc cặp thật và ở nét vẽ thêm"); assert.ok(tr.endsWith("nắn nót tự viết lấy tên mình."), "hcm26: câu kết");
    const rieng_ = new Set([...tr.matchAll(/(?<=[\p{Ll},] )\p{Lu}\p{L}+/gu)].map((m) => m[0]).filter((x) => !/^(Sáu|Bảy|Tám|Mười)$/.test(x))); assert.deepEqual([...rieng_], ["Khiêm"], "hcm26: chỉ ông Khiêm có tên, thằng bé không có tên");
    ["chiếc cặp đi suốt truyện, trong lời xin, trong tranh, trong sổ của cô giáo, rồi trên vai em", "ngôi thứ ba"].forEach((s) => assert.ok(q6.x.includes(s), "hcm26#6: dàn ý thiếu “" + s + "”")); assert.ok(!/(^|[^\p{L}])tôi(?![\p{L}])/iu.test(tr.replace(/\n– [^\n]*/g, "")), "hcm26: người kể không xưng «tôi»");
  }
};
const tinhLai = (b) => { soatTrich(b); RIENG[b.id](b); };
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG"); DE.forEach(tinhLai);

/* ---------- dò lộ đáp án trong một đề (mọi câu cùng hiện) ----------
   KHOA: ý chính của từng câu đọc hiểu; không có ở lời dặn, tên văn bản, đề bài của câu khác, ở thang chấm, gợi ý của câu đứng trước (khi ôn luyện, gợi ý
   hiện ngay sau mỗi câu). Văn bản không tính: đọc văn bản để tìm ra các ý ấy chính là việc của câu hỏi. */
const KHOA = {
  "van9-ck1-hn2026": [[/song thất|lục bát/i, /(bảy|sáu|tám) tiếng/i], [/đỏ lửa/i, /rộn ràng/i, /tất niên/i, /mười hai tiếng/i, /bánh chưng/i, /pháo hoa/i, /lời chúc/i], [/nhịp điệu|nhịp đều/i, /thức vì người khác/i, /quý trọng|thương mến/i], [/xoa dịu|bớt đau/i, /biết ơn|cảm phục/i, /sum họp|đoàn viên/i, /nằm viện/i]],
  "van9-ck1-hcm2026": [[/hàng cau/i, /giàn trầu/i, /vườn chanh/i, /con đê|bến nước|con đò/i, /mồng tơi/i], [/làm thức dậy con người nhà quê/i], [/hồn quê/i, /cảnh vật quen thuộc|lưu lại (những )?cảnh vật/i, /đi sâu hơn/i], [/kín đáo/i, /mộc mạc/i, /sức thuyết phục|đáng tin/i]]
};
const doLo = (b) => KHOA[b.id].flatMap((ds, i) => ds.flatMap((re) => [["lời dặn", b.note]].concat(Object.values(b.passages).map((p) => ["tên văn bản", p.title]), b.questions.flatMap((q, j) => (j === i ? [] : (j < i ? chu(q) : [q.q]).map((s) => ["#" + (j + 1), s]))))
  .filter(([, s]) => re.test(s)).map(([o, s]) => `${o} → #${i + 1}: ${re.exec(s)[0]}`)));
const lo = DE.flatMap((b) => doLo(b).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) {
  const cum = (s) => { const w = gon(s).trim().split(" "), r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
  console.log("Chuỗi 3 từ của thang chấm có ở lời dặn, đề bài câu khác (xem tay):\n" + [...new Set(DE.flatMap((b) => b.questions.flatMap((q, i) => q.rubric.flatMap((r) => cum(r.c)).flatMap((c) => [["lời dặn", b.note]].concat(b.questions.map((k, j) => ["#" + (j + 1), k.q]).filter((x, j) => j !== i)).filter(([, s]) => gon(s).includes(" " + c + " ")).map(([o]) => `${KHUNG[b.id].ma} ${o} → #${i + 1}: ${c}`)))))].join("\n"));
}
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem: hai đề toàn tự luận, đề “Ôn chủ đề” chỉ rút câu chấm tự động nên không câu nào của kho hiện cùng hai đề này
const DA_XEM = ["van9-ck1-hn2026#4 → van9-gk1-de2#7: đến", "van9-ck1-hn2026#2 → van9-gk1-ngau-nhien#8: mỗi chi tiết", "van9-ck1-hcm2026#3 → van9-ck1-ngau-nhien#26: luận điểm 2"];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.startsWith(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const nho = new Map();
const khongDau = (s) => { if (!nho.has(s)) nho.set(s, String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); return nho.get(s); };
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
// trường chữ của các đề: [mã câu, chữ]; văn bản là một trường riêng (câu thơ trích ở TRICH bỏ ra: các bài bàn về thơ Nguyễn Bính có thể cùng trích)
const boThoTrich = (s) => Object.values(TRICH).reduce((t, x) => t.split(x).join(" | "), s);
const truong = (chiDe) => DE.flatMap((b) => (chiDe ? [] : Object.entries(b.passages).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, boThoTrich(p.text)])).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), boThoTrich(s)]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
const tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter((s) => s !== undefined);
const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id);
{
  const KHAC = BANKS.filter((b) => !DE.includes(b));
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 9-van.js
  const van9 = KHAC.filter((b) => b.file === "9-van.js"), cu9 = new Set(van9.flatMap((b) => b.questions.map((q) => goc(q.q))));
  ALL.forEach((q) => assert.ok(!cu9.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  assert.deepEqual(tim(truong(true), van9.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 9-van.js");
  // câu, đoạn đọc của mọi kho khác, cả kho cuối kì I (tests/van9-ck1.js bỏ qua mọi mã van9-ck1-…)
  const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(nguon.length > 20000 && nguon.some((x) => x.id.startsWith(POOL.id + "#")) && nguon.some((x) => /^van9-ck1-de1#/.test(x.id)), "so với mọi kho, cả kho cuối kì I");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong(), nguon, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([o]) => o.startsWith(KHUNG[d.id].ma));
    assert.deepEqual(tim(cua(b), cua(c).map(([o, s]) => ({ id: o, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
{
  // từng câu văn, dòng thơ của đoạn đọc, cả câu ngắn dưới 8 từ
  const khac = BANKS.filter((b) => !/^van9-ck1-(hn|hcm)\d{4}$/.test(b.id)).flatMap((b) => [{ id: b.id, psg: b.passages || {} }]), PSG = Object.assign({}, ...DE.map((b) => b.passages));
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn, dòng thơ của kho khác: ${s}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).filter((c) => /^(ngu-van|tieng-viet)-/.test(c)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), cuon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  assert.ok(["ngu-van-6-tap-1", "ngu-van-7-tap-1", "ngu-van-8-tap-1", "ngu-van-9-tap-1", "ngu-van-9-tap-2"].every((c) => cuon.some((x) => x.id === c)), "OnUp-Book có Ngữ văn 6–9");
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), cuon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), cuon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  // ngữ liệu ngoài sách giáo khoa: tên văn bản, từng dòng thơ, câu thơ trích không có trong sách Ngữ văn 6–9
  const s69 = cuon.filter((x) => /^ngu-van-[6-9]-/.test(x.id)).map((x) => " " + x.w.join(" ") + " "), coSach = (s) => s69.some((t) => t.includes(" " + khongDau(s).join(" ") + " "));
  assert.ok(coSach("Khách má hồng nhiều nỗi truân chuyên") || coSach("Thuở trời đất nổi cơn gió bụi"), "bước tìm trong sách nhận ra câu thơ có trong Ngữ văn 9 tập một");
  DE.forEach((b) => Object.values(b.passages).forEach((p) => assert.ok(!coSach(tenVB(p)), `${b.id}: «${tenVB(p)}» có trong sách Ngữ văn 6–9`)));
  khoTho(DE[0].passages["hn26-giao-thua"]).flat().concat(Object.values(TRICH).flatMap((s) => s.split(" / "))).forEach((s) => assert.ok(!coSach(s), `câu thơ «${s}» có trong sách Ngữ văn 6–9`));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Ngữ văn, Tiếng Việt (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
let soThu = 0;
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); };
  const hong = (ham, b, re, f) => { const c = chep(b, f); assert.throws(() => ham(c), re, "tự thử phải báo " + re); soThu++; };
  const p1 = (c) => c.passages["hn26-giao-thua"], p2 = (c) => c.passages["hcm26-lang-que"], p3 = (c) => c.passages["hcm26-buc-tranh"];
  // khung, thang chấm, lời dặn, độ dài
  hong(soatKhung, hn, /điểm của câu/, (c) => { c.questions[2].pt = 1; }); hong(soatKhung, hcm, /chủ đề/, (c) => { c.questions[1].topic = NGHI; }); hong(soatKhung, hn, /tổng bằng điểm/, (c) => { c.questions[3].rubric[0].p = 0.25; }); hong(soatKhung, hcm, /90 phút/, (c) => { c.minutes = 120; });
  hong(soatKhung, hcm, /không có mốc/, (c) => { const r = c.questions[5].rubric; r[0].p = 1; r[1].p = 0.25; r[2].p = 0.25; }); hong(soatKhung, hn, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); }); hong(soatKhung, hn, /dòng thơ/, (c) => { p1(c).text = p1(c).text.split("\n\n").slice(0, 4).join("\n\n"); });
  hong(soatKhung, hcm, /chữ, cần/, (c) => { p2(c).text += " " + p2(c).text; }); hong(soatDeTai, hcm, /lặp đề tài/, (c) => { p3(c).text += " Nó nhớ lòng mẹ."; }); hong(soatDeTai, hn, /lặp đề tài/, (c) => { c.questions[5].q += " Học sinh cần chủ động."; });
  // luật thơ, dấu hiệu, hình ảnh, điệp ngữ, khổ cuối
  hong(tinhLai, hn, /số tiếng/, (c) => { thay(p1(c), "text", "Cơm tất niên đã nguội trên khay.", "Bữa cơm tất niên đã nguội trên khay."); }); hong(tinhLai, hn, /vần lưng lục – bát/, (c) => { thay(p1(c), "text", "sợ lay giấc người", "sợ làm giấc người"); }); hong(tinhLai, hn, /thanh trắc/, (c) => { thay(p1(c), "text", "Pháo hoa bừng sáng", "Pháo hoa bừng tươi"); });
  hong(tinhLai, hn, /không phải cặp vần/, (c) => { thay(c.questions[0], "x", "«lạ» – «má»", "«lạ» – «áo»"); }); hong(tinhLai, hn, /không thấy dòng thơ/, (c) => { thay(p1(c), "text", "Bánh chưng xanh từng miếng", "Bánh chưng thơm từng miếng"); }); hong(tinhLai, hn, /điệp ngữ đứng đầu/, (c) => { thay(p1(c), "text", "Có người cây chổi trong tay", "Bàn tay cây chổi trong tay"); });
  hong(tinhLai, hn, /không có ở khổ thơ cuối/, (c) => { thay(c.questions[3], "x", "«thầm hẹn»", "«áo trắng»"); }); hong(tinhLai, hn, /không có trong văn bản/, (c) => { thay(c.questions[3], "x", "«thầm hẹn»", "«thầm hứa»"); }); hong(tinhLai, hn, /bài mẫu/, (c) => { thay(c.questions[4], "x", "khu tôi mất điện. ", "khu tôi mất điện. ".repeat(8)); });
  // văn bản nghị luận, truyện
  hong(tinhLai, hcm, /câu thơ trích/, (c) => { thay(p2(c), "text", "Hoa chanh nở giữa vườn chanh", "Hoa chanh nở ở vườn chanh"); thay(c.questions[3], "x", "Hoa chanh nở giữa vườn chanh", "Hoa chanh nở ở vườn chanh"); }); hong(tinhLai, hcm, /cảnh vật ở đoạn/, (c) => { thay(c.questions[0], "x", "vườn chanh", "vườn cam"); });
  hong(tinhLai, hcm, /cách dẫn/, (c) => { thay(p2(c), "text", "cho rằng thơ ông", "cho rằng «thơ ông"); thay(p2(c), "text", "mỗi chúng ta (", "mỗi chúng ta» ("); }); hong(tinhLai, hcm, /phần dẫn/, (c) => { c.questions[1].rubric[0].c = "Chỉ ra đúng phần dẫn: «làm thức dậy con người nhà quê»"; }); hong(tinhLai, hcm, /câu mở đầu đoạn/, (c) => { thay(p2(c), "text", "(2) Nhưng", "(2) Đọc kĩ mới thấy. Nhưng"); });
  hong(tinhLai, hcm, /truyện không có/, (c) => { thay(p3(c), "text", "trả giá cao gấp ba", "trả giá cao gấp đôi"); }); hong(tinhLai, hcm, /không có tên/, (c) => { thay(p3(c), "text", "Thằng bé không trả lời.", "Thằng bé Phúc không trả lời."); }); hong(tinhLai, hcm, /mốc tháng/, (c) => { thay(p3(c), "text", "gần cuối tháng Tám", "gần cuối tháng Mười"); });
  // dò lộ: ý chính ở lời dặn, ở đề bài câu khác, ở gợi ý câu đứng trước
  const lo2 = (b, f) => { soThu++; return doLo(chep(b, f)); };
  assert.deepEqual(lo2(hn, (c) => { c.note += " Bài thơ viết theo thể song thất lục bát."; }), ["lời dặn → #1: song thất"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[4].q += " Bạn ấy chưa thấy giàn trầu."; }), ["#5 → #1: giàn trầu"]); assert.deepEqual(lo2(hn, (c) => { c.questions[0].x += " Khổ một: «nhà nhà đỏ lửa»."; }), ["#1 → #2: đỏ lửa"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[0].x += " Đó là hồn quê."; }), ["#1 → #3: hồn quê"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[0].q = "Thơ Nguyễn Bính lưu lại những cảnh vật nào của làng quê?"; }), ["#1 → #3: lưu lại những cảnh vật"]);
}
console.log(`${DE.length} đề, ${ALL.length} câu tự luận; thơ ${khoTho(DE[0].passages["hn26-giao-thua"]).flat().length} dòng đúng luật, ${soTrich / 2} chữ trích đối chiếu văn bản, ${soThu} lỗi tự thử đều bị bắt.`);
console.log("VAN9 DC1 OK");
