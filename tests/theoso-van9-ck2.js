// Kiểm tra hai đề Ngữ văn 9 cuối năm soạn theo khung đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/9-van.js, van9-ck2-hn2026,
// van9-ck2-hcm2026; Phiên N9-dc2-van). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo khung đề chung cho cuối năm”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó (cùng DE_TAI, KHOA).
// Kiểm tra từng đề bằng các bước dùng chung ở tests/doc-van.js: danh mục, hai phần, sáu câu tự luận, chủ đề (đúng chữ ma trận van9-ck2-ngau-nhien), mức,
// điểm từng câu, thang bài viết như hai đề dc1 cùng nơi (Hà Nội 0,5 – 0,25 – 2,5 – 0,25 – 0,5; TP.HCM 0,5 – 0,5 – 2 – 1,5 – 0,5), lời dặn, Quiz.grade.
// Tính lại từ chữ của văn bản: thơ tám chữ (số tiếng từng dòng, vần chân, vần cách của từng khổ; Tri thức ngữ văn Bài 7, tr. 45) rồi tên thể thơ, cặp tiếng
// hiệp vần; từng chi tiết có dòng thơ làm căn cứ; hình ảnh lặp ở khổ đầu, khổ cuối; các đoạn, câu ghép và cách nối vế, thông tin có số liệu, câu bộc lộ cảm
// xúc, ý kiến trái chiều của văn bản nghị luận; chi tiết của truyện mà dàn ý nhắc tới; mọi chữ trong «» của đề bài, thang chấm, gợi ý có trong văn bản của
// phần đó (chữ không lấy từ văn bản ghi ở NGOAI).
// Rồi: không lặp đề tài của đề thật, của hai đề dc1 (DE_TAI), vấn đề nghị luận chưa kho nào hỏi (VAN_DE); dò lộ (mọi câu cùng hiện): ý chính của câu này
// (KHOA) không có ở lời dặn, tên văn bản, đề bài câu khác, lời giải và thang chấm câu đứng trước; DO_LO=1 in thêm chuỗi 3 từ để xem tay. Đề bài không
// chuỗi 6 từ nào trùng đề bài câu khác của 9-van.js; không chuỗi 8 từ nào trùng câu, đoạn đọc của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của Ngữ văn
// 6–12, Tiếng Việt 4–5 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ); đoạn đọc không dùng lại câu văn, dòng thơ của kho nào; tên văn bản, dòng
// thơ không có trong sách Ngữ văn 6–9. Tự thử với khung, thang chấm, câu thơ, câu trích, chỗ lộ cố ý viết sai.
// Chạy: node tests/theoso-van9-ck2.js → in VAN9 DC2 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatTenSo, docLich } = require("./de-chung.js");
const V = require("./doc-van.js"), { deBai, tenVB, chu, gon, trongNgoac, boChuThich, khoTho, cacDoan, cauDau, coDu, baiMau, thoDeuTieng, sum } = V;
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "van9-ck2", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");

/* ---------- khung ----------
   Hai Sở chưa công bố cấu trúc cuối kì II: số câu, điểm từng câu, thang bài viết như đề chung cuối kì I năm 2026 (KHUNG của tests/theoso-van9-ck1.js), kiến
   thức đổi sang Bài 7 (thơ tám chữ), Bài 8 (văn bản nghị luận; câu 2 của TP.HCM là câu tiếng Việt như đề thật). Cách ghi: tests/doc-van.js. */
const THO = "Hồn thơ muôn điệu", NGHI = "Tiếng nói của lương tri", GHEP = "Các kiểu câu ghép", VIET = "Viết";
const DAN = ["Đề soạn mới cho học kì II, ", "Cuối học kì II Sở có thể ra đề khác"];
const KHUNG = {
  "van9-ck2-hn2026": { noi: "Hà Nội", ma: "ck2-hn26",
    doc: { p: "ck2-hn26-san-bong", loai: "thơ", dong: [20, 24], cau: [[THO, 1, 0.5], [THO, 1, 1], [THO, 2, 1.5], [THO, 2, 1.5], [THO, 3, 1.5]] },
    viet: { p: "", pt: 4, khoi: [0.5, 0.25, 2.5, 0.25, 0.5], de: ["bài nghị luận chừng 400 chữ", "giải pháp"], y: ["Mở bài", "Thực trạng", "Nguyên nhân", "Tác hại", "Ý kiến trái chiều", "Giải pháp", "Kết bài"] },
    dan: DAN.concat("đọc hiểu một bài thơ (6 điểm)", "bài văn nghị luận xã hội khoảng 400 chữ (4 điểm)") },
  "van9-ck2-hcm2026": { noi: "TP.HCM", ma: "ck2-hcm26",
    doc: { p: "ck2-hcm26-bong-toi", loai: "văn bản", chu: [250, 700], cau: [[NGHI, 1, 0.5], [GHEP, 1, 0.5], [NGHI, 2, 1], [NGHI, 2, 1], [NGHI, 3, 2]] },
    viet: { p: "ck2-hcm26-cua-so", loai: "truyện", chu: [400, 900], pt: 5, khoi: [0.5, 0.5, 2, 1.5, 0.5], de: ["phân tích truyện ngắn", "chủ đề"], y: ["Mở bài", "Chủ đề", "Nghệ thuật", "Kết bài"] },
    dan: DAN.concat("đọc hiểu một văn bản nghị luận xã hội (5 điểm)", "bài văn phân tích một truyện ngắn (5 điểm)") }
};
// đề tài không lặp lại (văn bản, đề bài): của đề thật cuối kì I năm 2026 (như tests/theoso-van9-ck1.js), rồi của đề dc1 cùng nơi
const DE_TAI = {
  "van9-ck2-hn2026": [/quê mẹ/i, /hoà bình|hòa bình|chiến tranh|chiến dịch|lô cốt/i, /chủ động/i, /giao thừa|bệnh viện|phòng bệnh/i, /(bài tập|làm việc|việc|học) nhóm/i],
  "van9-ck2-hcm2026": [/(tình|lòng|người) mẹ|mẫu tử/i, /bà cháu|(bà|ông) (nội|ngoại)|gia đình/i, /cổ tích|quả thị/i, /Nguyễn Bính|làng quê/i, /vé số|chân dung|bức tranh/i]
};
// vấn đề nghị luận xã hội của câu viết: từ khoá có ở đề bài của đề, không có ở đề bài câu tự luận nào của các kho khác
const VAN_DE = { "van9-ck2-hn2026": [/karaoke/i, /xóm giềng/i] };
const DE = BANKS.filter((b) => b.file === "9-van.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ten = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
const ALL = DE.flatMap((b) => b.questions);
const { soatKhung, soatDeTai, soatTrich, doLo, xemLo } = V.choKi({ Quiz, BANKS, EVENTS, KHUNG, POOL, khoi: 9, suKien: "ck2-l9", tenKi: "Cuối năm", nam: 2026, dot: "cuối học kì I năm 2026" });
DE.forEach(soatKhung);

/* ---------- đề tài: không lặp đề thật, đề dc1; vấn đề nghị luận chưa kho nào hỏi ---------- */
const deTai = (b) => soatDeTai(b, DE_TAI[b.id]);
DE.forEach(deTai);
Object.entries(VAN_DE).forEach(([id, ds]) => ds.forEach((re) => {
  assert.ok(DE.find((b) => b.id === id).questions.some((q) => q.topic === VIET && re.test(q.q)), `${id}: đề bài câu viết nói tới vấn đề ${re}`);
  BANKS.filter((b) => b.id !== id).forEach((b) => b.questions.forEach((q, i) => assert.ok(q.type !== "essay" || !re.test(q.q), `${id}: vấn đề ${re} đã có ở ${b.id}#${i + 1}`)));
}));

/* ---------- câu trích ----------
   NGOAI: chữ trong «» không lấy từ văn bản: bài mẫu, lời nói thường ngày làm ví dụ ở dàn ý, cặp kết từ viết rút gọn, nút «Một phần» của màn tự chấm. */
const NGOAI = { "ck2-hn26#4": [/^Một phần$/], "ck2-hn26#5": [/^Hồi tiểu học, /], "ck2-hn26#6": [/^nhà mình, mình hát$/, /^lâu lâu mới vui một bữa, hàng xóm phải thông cảm$/], "ck2-hcm26#2": [/^Vì … nên …$/], "ck2-hcm26#5": [/^Điều ấy đúng cả với /] };
const trich = (b) => soatTrich(b, NGOAI), soTrich = sum(DE.map(trich));

/* ---------- tính lại từ chữ của văn bản ---------- */
const SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám"], boDau = (s) => s.replace(/[.,:;]$/, ""), cauVan = (d) => d.replace(/^\(\d\) /, "").split(/(?<=[.!?]) /);
const RIENG = {
  "van9-ck2-hn2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, K = khoTho(b.passages["ck2-hn26-san-bong"]), D = K.flat(), cuoi = K[K.length - 1];
    /* Câu 1: thể thơ tính từ số tiếng; mọi khổ gieo vần cách; cặp tiếng nêu ở thang chấm, gợi ý đúng là các cặp hiệp vần của khổ đầu */
    const VAN = thoDeuTieng(K, 8, "ck2-hn26, bài thơ"); assert.ok(VAN.every((v) => v.kieu === "cách" && v.cap.length === 2), "ck2-hn26: khổ nào cũng có hai cặp vần cách");
    assert.ok(q1.rubric[0].c.endsWith(": thơ tám chữ") && q1.x.startsWith("Thể thơ tám chữ: dòng nào cũng có tám tiếng.\n") && /\(vần chân\)/.test(q1.x) && /\(vần cách\)/.test(q1.x), "ck2-hn26#1: tên thể thơ, cách gieo vần");
    assert.ok(![b.note, ...Object.values(b.passages).flatMap((p) => [p.title, p.text]), ...b.questions.map((q) => q.q)].some((s) => /tám (chữ|tiếng)/i.test(s)), "ck2-hn26#1: tên thể thơ không có ở lời dặn, văn bản, đề bài");
    assert.equal(q1.rubric[1].c, "Ghi đúng một cặp tiếng hiệp vần: " + VAN[0].cap.map(([a, c]) => `«${a}» – «${c}»`).join(", hoặc "), "ck2-hn26#1: các cặp tiếng hiệp vần của khổ đầu");
    VAN[0].cap.forEach(([a, c, i, j]) => assert.ok(q1.x.includes(`«${a}» (dòng ${i}) hiệp vần với «${c}» (dòng ${j})`), `ck2-hn26#1: gợi ý nêu cặp «${a}» – «${c}» đúng dòng`));
    /* Câu 2: chi tiết nêu ở gợi ý → dòng thơ làm căn cứ */
    const THIEU = { "bãi đất trống ở cuối ngõ": "Bãi đất trống nằm cuối con ngõ nhỏ", "cỏ mọc lưa thưa": "Cỏ lưa thưa, mấy hòn gạch chơ vơ", "còn mấy hòn gạch chơ vơ": "Cỏ lưa thưa, mấy hòn gạch chơ vơ", "hai đôi dép làm cầu môn": "Hai đôi dép làm cầu môn bỏ ngỏ",
      "quả bóng cũ vá ba lần vẫn méo": "Quả bóng cũ vá ba lần vẫn méo", "trọng tài ngậm lá thay còi": "Trọng tài bé ngậm lá thay còi réo", "mưa xuống thì sân hoá thành ao": "Sân hoá ao, bóng thành vịt lang thang" };
    const y2 = q2.x.split("\n").filter((l) => l.startsWith("– ")); assert.equal(y2.length, Object.keys(THIEU).length, "ck2-hn26#2: số chi tiết ở gợi ý");
    assert.ok(/Tìm bốn chi tiết/.test(q2.q) && q2.x.startsWith(`Nêu bốn trong ${SO[y2.length]} chi tiết sau`) && q2.rubric.every((r) => /hai chi tiết/.test(r.c) && /mỗi chi tiết 0,25 điểm/.test(r.c)), "ck2-hn26#2: bốn chi tiết, mỗi chi tiết 0,25 điểm");
    const ct = y2.map((l) => { const k = Object.keys(THIEU).find((s) => l.includes(s)); assert.ok(k && D.some((x) => boDau(x) === THIEU[k]), "ck2-hn26#2: không thấy dòng thơ của chi tiết “" + l + "”"); return k; });
    assert.equal(new Set(ct).size, y2.length, "ck2-hn26#2: các chi tiết khác nhau");
    /* Câu 3: dòng thơ có phép nhân hoá ở khổ hai; chữ «cố ý trêu ngươi» nằm trong dòng ấy */
    const nh = trongNgoac(q3.q)[0]; assert.ok(K[1].map(boDau).includes(nh) && /cố ý trêu ngươi$/.test(nh) && q3.x.startsWith("Biện pháp nhân hoá nằm ở chữ «cố ý trêu ngươi»") && /khổ thơ thứ hai/.test(q3.q) && /biện pháp tu từ nhân hoá/.test(q3.q), "ck2-hn26#3: dòng thơ có phép nhân hoá ở khổ hai");
    assert.ok(["Gợi hình", "Nội dung", "Cảm xúc, giọng điệu"].every((s) => q3.x.includes("\n– " + s + ": ")) && q3.rubric.length === 3 && q3.x.includes("Làm rõ ba tác dụng"), "ck2-hn26#3: ba tác dụng");
    /* Câu 4: các căn cứ: mạch cảm xúc theo thứ tự khổ, hình ảnh lặp ở khổ đầu và khổ cuối, dòng kết, lời xin ở khổ bốn */
    const o = (s) => K.map((k, g) => (gon(k.join(" ")).includes(gon(s)) ? g + 1 : 0)).filter(Boolean);
    assert.deepEqual([o("hai đôi dép"), o("vẫn đủ"), o("một quả nữa rồi thôi"), o("máy xúc về đào móng"), o("bóng lăn đến chân tôi")], [[1, 6], [6], [4], [5], [6]], "ck2-hn26#4: hình ảnh, lời xin, sự việc đúng khổ thơ");
    assert.ok(q4.x.includes(`dòng thơ «${boDau(cuoi[3])}»`) && cuoi[3].endsWith("chưa thôi.") && q4.x.includes("«chưa thôi»") && /vui nhộn ở bốn khổ đầu/.test(q4.x), "ck2-hn26#4: dòng thơ kết, mạch cảm xúc");
    const cc = q4.x.split("\n").filter((l) => l.startsWith("+ ")); ["Nhan đề", "Mạch cảm xúc", "Hình ảnh", "Cách kết thúc"].forEach((s, i) => assert.ok(cc[i].startsWith("+ " + s) && gon(q4.q).includes(gon(s === "Hình ảnh" ? "một hình ảnh" : s)), "ck2-hn26#4: căn cứ «" + s + "» có ở gợi ý và ở đề bài"));
    assert.ok(/chủ đề gì/.test(q4.q) && /Nêu hai căn cứ/.test(q4.q) && /làm rõ mỗi căn cứ bằng từ ngữ, hình ảnh trong bài/.test(q4.q) && /làm rõ bằng từ ngữ, hình ảnh/.test(q4.rubric[1].c) && /^Nêu được chủ đề/.test(q4.rubric[0].c) && q4.rubric.length === 3, "ck2-hn26#4: chủ đề và hai căn cứ");
    /* Câu 5: khoảng 5–7 dòng */
    assert.ok(/khoảng 5–7 dòng/.test(q5.q) && q5.rubric.some((r) => /5–7 dòng/.test(r.c)) && /có ý nghĩa gì với bạn/.test(q5.q) && /ý nghĩa của kỉ niệm/.test(q5.rubric[1].c), "ck2-hn26#5: khoảng 5–7 dòng, đề bài hỏi đủ điều thang chấm cho điểm"); baiMau("ck2-hn26#5", q5.x, 60, 100);
    /* Câu 6: kiểu bài của Bài 8 (Viết, tr. 79–83): có ý kiến trái chiều, từ hai giải pháp trở lên nói rõ ai làm */
    const gp = q6.x.slice(q6.x.indexOf("\n– Giải pháp"), q6.x.indexOf("\n– Kết bài")).split("\n").filter((l) => l.startsWith("+ ")); assert.ok(gp.length >= 3 && gp.every((l) => /^\+ [^:]+: /.test(l)) && q6.rubric.filter((r) => /giải pháp/.test(r.c)).length === 2 && /ý kiến trái chiều/.test(q6.rubric[q6.rubric.length - 1].c), "ck2-hn26#6: các giải pháp nói rõ ai làm, ý kiến trái chiều");
  },
  "van9-ck2-hcm2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, T = boChuThich(b.passages["ck2-hcm26-bong-toi"].text), D = cacDoan(T), tr = b.passages["ck2-hcm26-cua-so"].text;
    assert.ok(D.length === 4 && D.join("\n") === T && D.every((d, i) => d.startsWith(`(${i + 1}) `)), "ck2-hcm26: bốn đoạn đánh số");
    /* dữ kiện có nguồn (tra ngày 29/12/2026): Kyba và cộng sự, “Citizen scientists report global rapid reductions in the visibility of stars from 2011 to 2022”, Science 379 (2023), 51 351 lượt
       quan sát, trời sáng thêm 7–10% mỗi năm, 250 ngôi sao còn khoảng 100 sau 18 năm (thông cáo của GFZ Potsdam); rùa biển con bò về phía sáng nhất, trên bãi biển tự nhiên là mặt nước (Florida Fish and
       Wildlife Conservation Commission, “Artificial Lighting and Sea Turtle Hatchling Behavior”) */
    coDu("ck2-hcm26: dữ kiện của đoạn (2)", D[1], ["«Science» năm 2023", "hơn 51 000 lượt quan sát", "giai đoạn 2011–2022", "khoảng 7 đến 10%", "250 ngôi sao", "năm 18 tuổi", "khoảng 100"]);
    /* 18 năm, mỗi năm sáng thêm 7–10%: trời sáng gấp 3,4–5,6 lần; số sao thấy được giảm chừng đó mũ 0,5–0,75 → 250 ngôi còn khoảng 70–135 */
    const con = [[1.07, 0.5], [1.1, 0.75]].map(([r, m]) => 250 / Math.pow(Math.pow(r, 18), m)); assert.ok(con[1] < 100 && 100 < con[0], "ck2-hcm26: 250 ngôi sao còn khoảng 100 hợp với tốc độ sáng thêm");
    /* Câu 1: ba đối tượng bị hại, mỗi đối tượng làm chủ ngữ một câu của đoạn (2) */
    const hai = cauVan(D[1]).filter((s) => /^(Rùa biển con|Chim di cư|Chính con người) /.test(s)); assert.ok(hai.length === 3 && /Theo đoạn \(2\)/.test(q1.q), "ck2-hcm26#1: ba đối tượng ở đoạn (2)");
    ["rùa biển con", "chim di cư", "con người"].forEach((s) => assert.ok(q1.rubric[0].c.includes(s) && q1.x.includes(s), `ck2-hcm26#1: thiếu «${s}»`)); assert.ok(/hai trong ba/.test(q1.rubric[0].c) && /cả ba/.test(q1.rubric[1].c), "ck2-hcm26#1: thang chấm");
    /* Câu 2: câu văn có ở đoạn (2), hai vế nối bằng cặp kết từ «Vì … nên …» → câu ghép chính phụ, quan hệ nguyên nhân – kết quả (tr. 15) */
    const cau2 = trongNgoac(q2.q)[0], ve = /^Vì (.+) nên (.+)\.$/.exec(cau2); assert.ok(cauVan(D[1]).includes(cau2) && ve, "ck2-hcm26#2: câu văn có ở đoạn (2), có cặp «Vì … nên …»");
    assert.ok(q2.rubric[0].c.endsWith(": câu ghép chính phụ") && q2.rubric[1].c.endsWith(": cặp kết từ «Vì … nên …»") && q2.x.includes(`Vế phụ «${ve[1]}» nêu nguyên nhân, vế chính «${ve[2]}» nêu kết quả`), "ck2-hcm26#2: kiểu câu, phương tiện nối, hai vế");
    /* Câu 3: thông tin khách quan có số liệu, có nguồn; ý kiến chủ quan có từ ngữ bộc lộ cảm xúc (tr. 67) */
    const cq = trongNgoac(q3.x).find((s) => /^Thật đáng buồn/.test(s)); assert.ok(cauVan(D[1]).pop() === cq && /đoạn \(2\)/i.test(q3.q) && /thông tin khách quan/.test(q3.q) && /ý kiến chủ quan/.test(q3.q), "ck2-hcm26#3: câu bộc lộ cảm xúc đứng cuối đoạn (2)");
    assert.ok(cauVan(D[1]).some((s) => /\d+%/.test(s) && /nghiên cứu/.test(s)) && q3.x.includes("mỗi năm bầu trời đêm sáng thêm khoảng 7 đến 10%") && /một dấu hiệu .*số liệu/.test(q3.rubric[2].c) && /một dấu hiệu .*cảm xúc/.test(q3.rubric[3].c), "ck2-hcm26#3: thông tin có số liệu, có nguồn; dấu hiệu nhận ra");
    assert.ok(!/thật đáng|đáng buồn|tôi (nghĩ|tin)|theo tôi/i.test(cauVan(D[1]).slice(0, -1).join(" ")), "ck2-hcm26#3: chỉ câu cuối đoạn (2) có từ ngữ bộc lộ cảm xúc");
    ["Bóng tối đang mất đi nhanh hơn ta tưởng.", "Cái mất không chỉ là một cảnh đẹp."].forEach((s) => assert.ok(cauVan(D[1]).includes(s) && q3.x.includes(`«${boDau(s)}»`), "ck2-hcm26#3: gợi ý xếp loại cả câu “" + s + "”"));
    /* Câu 4: ý kiến trái chiều mở đầu đoạn (3), rồi «Đúng là…», «Nhưng…» */
    const c4 = cauVan(D[2]); assert.ok(/^Có người sẽ nói: đèn càng sáng thì càng an toàn, tối đi thì còn gì là thành phố văn minh\?$/.test(c4[0]) && /^Đúng là /.test(c4[1]) && /^Nhưng /.test(c4[2]) && /^Ở đoạn \(3\), /.test(deBai(q4)) && /hai lợi ích/.test(q4.q) && q4.rubric.filter((r) => /lợi ích/.test(r.c)).length === 2, "ck2-hcm26#4: ý kiến trái chiều, cách đáp lại ở đoạn (3), hai lợi ích");
    assert.ok(q4.rubric[0].c.includes("đèn càng sáng thì càng an toàn") && q4.rubric[0].c.includes("văn minh") && c4[2].includes("đèn chiếu đúng chỗ chứ không cần đèn chói") && /đúng chỗ chứ không cần đèn chói/.test(q4.rubric[1].c), "ck2-hcm26#4: thang chấm");
    [["ngọn đèn có chụp", "ổ gà"], ["hai giờ sáng"], ["lúc nào nên tắt"]].forEach((ds) => ds.forEach((s) => assert.ok(D[2].includes(s) && q4.x.includes(s), "ck2-hcm26#4: gợi ý có chữ “" + s + "” của đoạn (3)"))); assert.ok(q4.x.includes(`(«${boDau(c4[1])}»)`), "ck2-hcm26#4: chỗ người viết thừa nhận");
    /* Câu 5: khoảng 100 chữ */
    assert.ok(/khoảng 100 chữ/.test(q5.q) && q5.rubric.some((r) => /chừng 100 chữ/.test(r.c)) && /Chọn một thứ khác/.test(q5.q) && /^Chọn được một thứ/.test(q5.rubric[0].c) && !/nhiều hơn/.test(T), "ck2-hcm26#5: khoảng 100 chữ; văn bản không nói sẵn điều được hỏi"); baiMau("ck2-hcm26#5", q5.x, 85, 115);
    /* Câu 6: chi tiết dàn ý, thang chấm nhắc tới có trong truyện, đúng thứ tự */
    const CHI_TIET = [["kéo kín rèm, chúi vào điện thoại", "tôi kéo kín rèm, cắm tai nghe, chúi vào điện thoại."], ["ngồi thẳng lưng", "riêng nó ngồi thẳng lưng"], ["thấy bạn nhoài người ba lần thì chỉ «bực mình»", "Đến lần thứ ba, tôi bực mình:"], ["cả xe cười cái tên của Hải", "Cả xe cười ầm, cô phải nhắc mới im."], ["tấm rèm chính tay mình đã kéo kín", "tấm rèm mà chính tay mình đã kéo kín"],
      ["không nói thẳng «Bạn vô trong ngồi đi»", "Tôi định bảo: «Bạn vô trong ngồi đi.»"], ["sợ nghe như thương hại", "nghe chẳng khác gì thương hại"], ["giả vờ say xe", "– Hải ơi, mình say xe quá."], ["chịu để Vy trêu", "Vy ở ghế trên quay xuống:"], ["ngậm lát gừng cay xè", "Tôi ngậm lát gừng cay xè"], ["tấm rèm khép rồi mở", "Tấm rèm đã được vén lên, buộc lại gọn gàng."],
      ["khúc cua", "Xe vòng qua khúc cua cuối đèo."], ["«Rộng quá»", "– Rộng quá."], ["nhoài người qua vai Hải", "nhoài người qua vai nó mà nhìn"], ["bốn lần trước mình bỏ lỡ", "Bốn lần đi biển, lần nào tới khúc cua này tôi cũng đang ngủ"], ["chiếc vỏ ốc", "một chiếc vỏ ốc, trong miệng ốc nhét mẩu giấy cuộn tròn"], ["dòng chữ «Cảm ơn bạn đã say xe.»", "tôi đọc được đúng một dòng:\n«Cảm ơn bạn đã say xe.»"], ["không biết Hải ngủ thật hay giả vờ", "Tôi không biết nó ngủ thật, hay cũng đang giả vờ, như tôi hồi sáng."]];
    let truoc = -1; CHI_TIET.forEach(([y, s]) => { const i = tr.indexOf(s); assert.ok(q6.x.includes(y), "ck2-hcm26#6: dàn ý thiếu “" + y + "”"); assert.ok(i >= 0, "ck2-hcm26#6: truyện không có “" + s + "”"); assert.ok(i > truoc, "ck2-hcm26#6: sự việc sai thứ tự: “" + s + "”"); truoc = i; });
    const nhoai = [...tr.matchAll(/(nó|tôi)?[^.]*?nhoài người[^.]*\./gi)].map((m) => m[0]); assert.ok(nhoai.length === 2 && /nó khẽ nhoài người, nhìn qua vai tôi/.test(nhoai[0]) && /Tôi quên cả say xe, nhoài người qua vai nó/.test(nhoai[1]) && q6.x.includes("động tác nhoài người qua vai bạn trở lại ở cuối đèo (trước là Hải, sau là «tôi»)"), "ck2-hcm26#6: hai lần nhoài người");
    assert.ok(tr.includes("«Nguyễn Đại Hải»") && tr.includes("tên nghĩa là «biển lớn» mà nó chưa thấy biển bao giờ") && q6.x.includes("Cái tên Đại Hải («biển lớn»)"), "ck2-hcm26#6: cái tên Đại Hải"); assert.ok(/nghệ thuật nào đặc sắc/.test(q6.q) && /gợi cho bạn suy nghĩ gì/.test(q6.q) && /suy nghĩ của riêng bạn/.test(q6.rubric[5].c) && [3, 4].every((i) => /một căn cứ.*\(ví dụ: /.test(q6.rubric[i].c)), "ck2-hcm26#6: đề bài hỏi đủ điều thang chấm cho điểm, căn cứ để mở"); assert.ok(tr.includes("tôi đi biển bốn lần rồi") && /^Năm giờ sáng, /.test(tr) && tr.includes("suốt hai tiếng đồng hồ"), "ck2-hcm26: các mốc thời gian, số lần đi biển");
    const loiKe = tr.replace(/\n– [^\n]*/g, "").replace(/«[^»]*»/g, " "), ho = new Set([...loiKe.matchAll(/(?<=[\p{Ll},] )\p{Lu}\p{L}+/gu)].map((m) => m[0])); assert.deepEqual([...ho], ["Hải"], "ck2-hcm26: tên riêng trong lời kể"); assert.ok(/(^|[^\p{L}])tôi(?![\p{L}])/iu.test(loiKe) && q6.x.includes("Người kể xưng «tôi»") && tr.endsWith("như tôi hồi sáng."), "ck2-hcm26: người kể xưng «tôi», câu kết");
  }
};
const tinhLai = (b) => { trich(b); RIENG[b.id](b); };
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG"); DE.forEach(tinhLai);

/* ---------- dò lộ đáp án trong một đề (mọi câu cùng hiện) ----------
   KHOA: ý chính của từng câu đọc hiểu; không có ở lời dặn, tên văn bản, đề bài của câu khác, ở thang chấm, gợi ý của câu đứng trước (khi ôn luyện, gợi ý
   hiện ngay sau mỗi câu). Văn bản không tính: đọc văn bản để tìm ra các ý ấy chính là việc của câu hỏi. */
const KHOA = {
  "van9-ck2-hn2026": [[/tám (chữ|tiếng)/i, /vần (chân|cách|liền)/i, /chơ vơ|bỏ ngỏ/i], [/đất trống/i, /lưa thưa|hòn gạch/i, /đôi dép/i, /vá ba lần|vẫn méo/i, /ngậm lá/i, /thành ao/i], [/tinh nghịch|nghịch ngợm/i, /hóm hỉnh|trách yêu/i, /trò vui/i], [/trong trẻo/i, /còn mãi/i, /tiếp nối/i, /hụt hẫng/i, /cái (mất|còn)/i]],
  "van9-ck2-hcm2026": [[/rùa/i, /chim di cư/i, /ngủ sâu|khó ngủ/i], [/cặp (kết|quan hệ) từ/i, /nguyên nhân/i, /vế (phụ|chính)/i], [/số liệu/i, /đáng buồn/i, /7 đến 10%/i, /bộc lộ cảm xúc/i], [/an toàn/i, /văn minh/i, /đèn chói/i, /chừng mực/i, /chặt chẽ/i]]
};
const lo = DE.flatMap((b) => doLo(b, KHOA[b.id]).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Chuỗi 3 từ của thang chấm có ở lời dặn, đề bài câu khác (xem tay):\n" + xemLo(DE).join("\n"));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem: hai đề toàn tự luận, đề “Ôn chủ đề” chỉ rút câu chấm tự động nên không câu nào của kho hiện cùng hai đề này
const DA_XEM = ["van9-ck2-hn2026#3 → van9-gk2-de1#8: bao", "van9-ck2-hn2026#4 → van9-gk2-de1#10: mạch cảm xúc", "van9-ck2-hn2026#4 → van9-gk2-de1#10: ở khổ cuối", "van9-ck2-hcm2026#2 → van9-gk2-de2#15: câu ghép đẳng", "van9-ck2-hcm2026#2 → van9-gk2-de2#15: ghép đẳng lập",
  "van9-ck2-hcm2026#2 → van9-ck2-de1#18: câu ghép đẳng", "van9-ck2-hcm2026#2 → van9-ck2-de1#18: ghép đẳng lập", "van9-ck2-hcm2026#2 → van9-ck2-de1#18: hai vế nối", "van9-ck2-hcm2026#2 → van9-ck2-de2#18: câu ghép chính", "van9-ck2-hcm2026#2 → van9-ck2-de2#18: ghép chính phụ",
  "van9-ck2-hcm2026#2 → van9-ck2-ngau-nhien#18: câu ghép đẳng", "van9-ck2-hcm2026#2 → van9-ck2-ngau-nhien#18: ghép đẳng lập", "van9-ck2-hcm2026#2 → van9-ck2-ngau-nhien#18: hai vế nối"];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.startsWith(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const nho = new Map();
const khongDau = (s) => { if (!nho.has(s)) nho.set(s, String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); return nho.get(s); };
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
// trường chữ của các đề: [mã câu, chữ]; văn bản là một trường riêng
const truong = (chiDe) => DE.flatMap((b) => (chiDe ? [] : Object.entries(b.passages).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, p.text])).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), s]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
const tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter((s) => s !== undefined);
const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id);
{
  const KHAC = BANKS.filter((b) => !DE.includes(b));
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 9-van.js (cả hai đề dc1)
  const van9 = KHAC.filter((b) => b.file === "9-van.js"), cu9 = new Set(van9.flatMap((b) => b.questions.map((q) => goc(q.q))));
  ALL.forEach((q) => assert.ok(!cu9.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  assert.deepEqual(tim(truong(true), van9.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 9-van.js");
  // câu, đoạn đọc của mọi kho khác, cả kho cuối năm (tests/van9-ck2.js chỉ so các đề của kho đó)
  const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(nguon.length > 20000 && nguon.some((x) => x.id.startsWith(POOL.id + "#")) && ["van9-ck2-de1", "van9-ck1-hn2026", "van9-ck1-hcm2026"].every((id) => nguon.some((x) => x.id.startsWith(id + "#"))), "so với mọi kho, cả kho cuối năm, hai đề dc1");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong(), nguon, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([o]) => o.startsWith(KHUNG[d.id].ma));
    assert.deepEqual(tim(cua(b), cua(c).map(([o, s]) => ({ id: o, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
{
  // từng câu văn, dòng thơ của đoạn đọc, cả câu ngắn dưới 8 từ
  const khac = BANKS.filter((b) => !/^van9-ck2-(hn|hcm)\d{4}$/.test(b.id)).flatMap((b) => [{ id: b.id, psg: b.passages || {} }]), PSG = Object.assign({}, ...DE.map((b) => b.passages));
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
  // ngữ liệu ngoài sách giáo khoa: tên văn bản, từng dòng thơ không có trong sách Ngữ văn 6–9
  const s69 = cuon.filter((x) => /^ngu-van-[6-9]-/.test(x.id)).map((x) => " " + x.w.join(" ") + " "), coSach = (s) => s69.some((t) => t.includes(" " + khongDau(s).join(" ") + " "));
  assert.ok(coSach("Ngoài đê nắng một ông già xuống huyện") || coSach("Trong quán nước ăn hàng bên rặng ruối") || coSach("Tiếng cha dặn khi vun cành nhóm lửa"), "bước tìm trong sách nhận ra câu thơ có trong Ngữ văn 9 tập hai");
  DE.forEach((b) => Object.values(b.passages).forEach((p) => assert.ok(!coSach(tenVB(p)), `${b.id}: «${tenVB(p)}» có trong sách Ngữ văn 6–9`)));
  khoTho(DE[0].passages["ck2-hn26-san-bong"]).flat().forEach((s) => assert.ok(!coSach(s), `câu thơ «${s}» có trong sách Ngữ văn 6–9`));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Ngữ văn, Tiếng Việt (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
let soThu = 0;
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); };
  const hong = (ham, b, re, f) => { const c = chep(b, f); assert.throws(() => ham(c), re, "tự thử phải báo " + re); soThu++; };
  const tho = (c) => c.passages["ck2-hn26-san-bong"], nl = (c) => c.passages["ck2-hcm26-bong-toi"], tr = (c) => c.passages["ck2-hcm26-cua-so"];
  // khung, thang chấm, lời dặn, độ dài, đề tài
  hong(soatKhung, hn, /điểm của câu/, (c) => { c.questions[2].pt = 1; }); hong(soatKhung, hcm, /chủ đề/, (c) => { c.questions[1].topic = NGHI; }); hong(soatKhung, hn, /tổng bằng điểm/, (c) => { c.questions[3].rubric[0].p = 0.25; }); hong(soatKhung, hcm, /90 phút/, (c) => { c.minutes = 120; });
  hong(soatKhung, hcm, /không có mốc/, (c) => { const r = c.questions[5].rubric; r[0].p = 1; r[1].p = 0.25; r[2].p = 0.25; }); hong(soatKhung, hn, /đề bài câu viết thiếu/, (c) => { thay(c.questions[5], "q", "giải pháp", "cách"); }); hong(soatKhung, hn, /lời dặn thiếu/, (c) => { thay(c, "note", "Cuối học kì II Sở", "Năm sau Sở"); }); hong(soatKhung, hcm, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); });
  hong(soatKhung, hn, /dòng thơ/, (c) => { tho(c).text = tho(c).text.split("\n\n").slice(0, 4).join("\n\n"); }); hong(soatKhung, hcm, /chữ, cần/, (c) => { nl(c).text += " " + nl(c).text; }); hong(deTai, hn, /lặp đề tài/, (c) => { tho(c).title = tho(c).title.replace("Sân bóng cuối ngõ", "Sân bóng đêm giao thừa"); }); hong(deTai, hcm, /lặp đề tài/, (c) => { tr(c).text += " Tôi nhớ thằng bé bán vé số."; });
  // thơ: số tiếng, vần, chi tiết, phép nhân hoá, hình ảnh lặp, dòng kết, bài mẫu
  hong(tinhLai, hn, /số tiếng/, (c) => { thay(tho(c), "text", "Thắng hay thua cũng lăn", "Thắng hay là thua cũng lăn"); }); hong(tinhLai, hn, /hai cặp vần cách/, (c) => { thay(tho(c), "text", "ngậm lá thay còi réo", "ngậm lá thay còi thổi"); }); hong(tinhLai, hn, /cặp tiếng hiệp vần của khổ đầu/, (c) => { thay(c.questions[0].rubric[1], "c", "«nhỏ» – «ngỏ»", "«nhỏ» – «thơ»"); });
  hong(tinhLai, hn, /không thấy dòng thơ/, (c) => { thay(tho(c), "text", "Quả bóng cũ vá ba lần", "Quả bóng cũ vá năm lần"); }); hong(tinhLai, hn, /phép nhân hoá/, (c) => { thay(tho(c), "text", "Lăn vòng vèo như cố ý trêu ngươi.", "Lăn vòng vèo như muốn cố trêu ngươi."); thay(c.questions[2], "q", "«Lăn vòng vèo như cố ý trêu ngươi»", "«Trọng tài bé ngậm lá thay còi réo»"); thay(c.questions[2], "x", "«cố ý trêu ngươi»", "«cố trêu ngươi»"); });
  hong(tinhLai, hn, /đúng khổ thơ/, (c) => { thay(tho(c), "text", "Hai đôi dép, hai cầu môn, vẫn đủ:", "Hai hòn gạch, hai cầu môn, vẫn đủ:"); }); hong(tinhLai, hn, /dòng thơ kết/, (c) => { thay(c.questions[3], "x", "dòng thơ «Sân mất rồi, mà trận đấu chưa thôi»", "dòng thơ «trận đấu chưa thôi»"); }); hong(tinhLai, hn, /không có trong văn bản/, (c) => { thay(c.questions[2], "x", "«vòng vèo»", "«ngoằn ngoèo»"); });
  hong(tinhLai, hn, /chủ đề và hai căn cứ/, (c) => { thay(c.questions[3], "q", ", làm rõ mỗi căn cứ bằng từ ngữ, hình ảnh trong bài", ""); }); hong(tinhLai, hn, /bài mẫu/, (c) => { const m = /«(Hồi tiểu học, [^»]+)»/.exec(c.questions[4].x)[1]; thay(c.questions[4], "x", m, m + " " + m.replace("Hồi tiểu học", "Hồi ấy")); }); hong(tinhLai, hn, /các giải pháp nói rõ ai làm/, (c) => { thay(c.questions[5], "x", "\n+ Người hát: ", "\n+ Nên "); });
  // văn bản nghị luận: dữ kiện, ba đối tượng, câu ghép, câu bộc lộ cảm xúc, ý kiến trái chiều
  hong(tinhLai, hcm, /dữ kiện của đoạn \(2\)/, (c) => { thay(nl(c), "text", "250 ngôi sao", "500 ngôi sao"); }); hong(tinhLai, hcm, /bốn đoạn/, (c) => { thay(nl(c), "text", "\n(4) ", " "); }); hong(tinhLai, hcm, /ba đối tượng/, (c) => { thay(nl(c), "text", "Chim di cư ban đêm", "Cả chim di cư ban đêm"); });
  hong(tinhLai, hcm, /kiểu câu, phương tiện nối/, (c) => { thay(c.questions[1].rubric[0], "c", "chính phụ", "đẳng lập"); }); hong(tinhLai, hcm, /không có trong văn bản/, (c) => { thay(nl(c), "text", "Vì đèn trên bờ sáng hơn mặt nước nên", "Đèn trên bờ sáng hơn mặt nước,"); }); hong(tinhLai, hcm, /chỉ câu cuối đoạn/, (c) => { thay(nl(c), "text", "Cái mất không chỉ là", "Theo tôi, cái mất không chỉ là"); });
  hong(tinhLai, hcm, /xếp loại cả câu/, (c) => { thay(c.questions[2], "x", "Hai câu «Bóng tối đang mất đi nhanh hơn ta tưởng», «Cái mất", "Câu «Cái mất"); });
  hong(tinhLai, hcm, /ý kiến trái chiều/, (c) => { thay(nl(c), "text", "Có người sẽ nói: đèn", "Ai cũng biết: đèn"); }); hong(tinhLai, hcm, /gợi ý có chữ/, (c) => { thay(nl(c), "text", "hai giờ sáng", "mười giờ đêm"); });
  // truyện: chi tiết, thứ tự sự việc, hai lần nhoài người, tên riêng, số lần đi biển
  hong(tinhLai, hcm, /truyện không có/, (c) => { thay(tr(c), "text", "Tôi ngậm lát gừng cay xè", "Tôi nhai lát gừng cay xè"); }); hong(tinhLai, hcm, /sai thứ tự/, (c) => { thay(tr(c), "text", "cô phải nhắc mới im.", "cô phải nhắc mới im.\n– Rộng quá."); }); hong(tinhLai, hcm, /hai lần nhoài người/, (c) => { thay(tr(c), "text", "nó khẽ nhoài người", "nó khẽ nghiêng người"); });
  hong(tinhLai, hcm, /đề bài hỏi đủ điều thang chấm/, (c) => { thay(c.questions[5], "q", " và gợi cho bạn suy nghĩ gì", ""); });
  hong(tinhLai, hcm, /tên riêng/, (c) => { thay(tr(c), "text", "Bác tài báo", "Bác tài Long báo"); }); hong(tinhLai, hcm, /số lần đi biển/, (c) => { thay(tr(c), "text", "tôi đi biển bốn lần rồi", "tôi đi biển năm lần rồi"); });
  // dò lộ: ý chính ở lời dặn, ở đề bài câu khác (nháp đầu trích cả dòng thơ «Quả bóng cũ vá ba lần vẫn méo» ở Câu 3), ở gợi ý câu đứng trước
  const lo2 = (b, f) => { soThu++; return doLo(chep(b, f), KHOA[b.id]); };
  assert.deepEqual(lo2(hn, (c) => { c.note += " Bài thơ viết theo thể tám chữ."; }), ["lời dặn → #1: tám chữ"]); assert.deepEqual(lo2(hn, (c) => { thay(c.questions[2], "q", "«Lăn", "«Quả bóng cũ vá ba lần vẫn méo, / Lăn"); }), ["#3 → #2: vá ba lần"]); assert.deepEqual(lo2(hn, (c) => { c.questions[2].x += " Niềm vui ấy còn mãi."; }), ["#3 → #4: còn mãi"]);
  assert.deepEqual(lo2(hcm, (c) => { thay(c.questions[1], "q", "nhiều con bò", "nhiều rùa con bò"); }), ["#2 → #1: rùa"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[4].q += " Đèn chói có làm ta thấy rõ hơn không?"; }), ["#5 → #4: Đèn chói"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[0].x += " Người viết dẫn số liệu."; }), ["#1 → #3: số liệu"]);
}
console.log(`${DE.length} đề, ${ALL.length} câu tự luận; thơ ${khoTho(DE[0].passages["ck2-hn26-san-bong"]).flat().length} dòng tám chữ, vần cách, ${soTrich} chữ trích đối chiếu văn bản, ${soThu} lỗi tự thử đều bị bắt.`);
console.log("VAN9 DC2 OK");
