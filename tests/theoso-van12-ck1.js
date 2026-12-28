// Kiểm tra hai đề Ngữ văn 12 cuối kì I soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/12-van.js, van12-ck1-hn2026,
// van12-ck1-hcm2026; Phiên N12-dc1-van). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo đề chung của Sở”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó (cùng DE_TAI, KHOA).
// Kiểm tra từng đề bằng các bước dùng chung ở tests/doc-van.js: danh mục, hai phần, sáu câu tự luận, chủ đề, mức, điểm từng câu như đề thật, thang chấm
// (thang câu viết khớp từng khối: Hà Nội 0,25 – 0,5 – 4,25 – 0,5 – 0,5; TP.HCM 0,25 – 0,25 – 1,5 – 1,5 – 0,5 – 0,5 – 0,5), lời dặn, Quiz.grade.
// Tính lại từ chữ của văn bản: thơ tự do (số tiếng từng dòng, số dòng từng khổ, dòng ngắn nhất, dài nhất); chi tiết sau bờ rào; khuôn câu lặp mở đầu cả
// năm khổ; bốn dòng thơ hỏi ở Câu 4; đoạn trích «Dừa ơi»; hai lí do ở đoạn (3), cách bác bỏ ở đoạn (2), câu mở đầu đoạn (4) của văn bản nghị luận;
// luật thất ngôn tứ tuyệt, số chữ, câu kết của «Cúc hoa», «Hồn cúc», khoảng cách thế kỉ giữa hai nhà thơ; thơ trích đúng bản đã đối chiếu (TRICH); mọi
// chữ trong «» của đề bài, thang chấm, gợi ý có trong văn bản của câu đó (chữ không lấy từ văn bản ghi ở NGOAI).
// Rồi: không lặp đề tài của đề thật (DE_TAI), vấn đề nghị luận, hai bài thơ chưa kho nào hỏi (VAN_DE); dò lộ (mọi câu cùng hiện): ý chính của câu này
// (KHOA) không có ở lời dặn, tên văn bản, đề bài câu khác, lời giải và thang chấm câu đứng trước; DO_LO=1 in thêm chuỗi 3 từ để xem tay. Đề bài không
// chuỗi 6 từ nào trùng đề bài câu khác của 12-van.js; không chuỗi 8 từ nào trùng câu, đoạn đọc của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của
// Ngữ văn 6–12, Tiếng Việt 4–5 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ); đoạn đọc không dùng lại câu văn, dòng thơ của kho nào; văn bản, dòng
// thơ không có trong sách Ngữ văn 6–12. Tự thử với khung, thang chấm, câu thơ, câu trích, chỗ lộ cố ý viết sai.
// Chạy: node tests/theoso-van12-ck1.js → in VAN12 DC1 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatTenSo, docLich } = require("./de-chung.js");
const V = require("./doc-van.js"), { deBai, tenVB, chu, gon, trongNgoac, boChuThich, khoTho, cacDoan, cauDau, coDu, baiMau, tieng, van, tuTuyet, sum, gan } = V;
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "van12-ck1", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");

/* ---------- khung của đề thật ----------
   Hà Nội (18/12/2026): điểm từng câu in trong đề; chưa thấy hướng dẫn chấm của Sở, thang câu viết theo đáp án tham khảo của Soạn đề thi (bố cục 0,25,
   vấn đề 0,5, triển khai 4,25, diễn đạt 0,5, sáng tạo 0,5). TP.HCM (21/12/2026): hướng dẫn chấm Sở công bố ngày 22/12 (bố cục 0,25, vấn đề 0,25, tương đồng
   1,5, khác biệt 1,5, lí giải 0,5, đánh giá 0,5, diễn đạt 0,5; chỉ phân tích riêng từng bài thì phần 4 điểm được nhiều nhất 2,5). Cách ghi KHUNG:
   tests/doc-van.js. Độ dài văn bản: Hà Nội không quá 1 000 chữ, TP.HCM không quá 700 chữ. */
const THO = "Những thế giới thơ", TU = "Biện pháp tu từ trong thơ", LAP = "Lập luận trong văn bản nghị luận", VIET = "Viết";
const KHUNG = {
  "van12-ck1-hn2026": { noi: "Hà Nội", ma: "hn26",
    doc: { p: "hn26-dat-da", loai: "thơ", dong: [24, 34], cau: [[THO, 1, 0.5], [THO, 1, 0.5], [TU, 2, 1], [THO, 2, 1], [THO, 3, 1]] },
    viet: { p: "", pt: 6, khoi: [0.25, 0.5, 4.25, 0.5, 0.5], de: ["Có ý kiến cho rằng: ", "bài văn nghị luận chừng 600 chữ"], y: ["Mở bài", "Giải thích", "Bàn luận", "Nhìn từ nhiều phía", "Bài học", "Kết bài"] },
    dan: ["đọc hiểu một bài thơ (4 điểm)", "bài văn nghị luận xã hội khoảng 600 chữ (6 điểm)"] },
  "van12-ck1-hcm2026": { noi: "TP.HCM", ma: "hcm26",
    doc: { p: "hcm26-nhin-lau", loai: "văn bản", chu: [400, 700], cau: [[LAP, 1, 0.5], [LAP, 1, 0.5], [LAP, 2, 1], [LAP, 2, 1], [LAP, 3, 2]] },
    viet: { p: "hcm26-hoa-cuc", ten: "«Cúc hoa» (Huyền Quang) và «Hồn cúc» (Hàn Mặc Tử)", pt: 5, khoi: [0.25, 0.25, 1.5, 1.5, 0.5, 0.5, 0.5], de: ["bài văn chừng 600 chữ", "so sánh và đánh giá hai tác phẩm"], y: ["Mở bài", "Điểm tương đồng", "Điểm khác biệt", "Lí giải", "Đánh giá", "Kết bài"] },
    dan: ["đọc hiểu một văn bản nghị luận (5 điểm)", "bài văn so sánh, đánh giá hai bài thơ (5 điểm)"] }
};
// đề tài, tác giả của đề thật, không lặp lại (văn bản, đề bài)
const DE_TAI = {
  "van12-ck1-hn2026": [/liệt sĩ|vô danh|hi sinh|người lính|chiến tranh|hoà bình|hòa bình/i, /ánh sáng|toả sáng|tỏa sáng/i, /Văn Hiền|Nguyễn Khoa Điềm/],
  "van12-ck1-hcm2026": [/kí ức|ký ức|lãng quên|quá khứ/i, /dòng sông|con sông|gọi đò|thuỷ lợi|thủy lợi/i, /Tế Xương|Yến Lan/]
};
// điều hỏi ở câu viết: từ khoá có ở đề bài của đề, không có ở đề bài câu tự luận nào của các kho khác
const VAN_DE = { "van12-ck1-hn2026": [/đủ đầy/i, /bắt đầu từ (chính )?những gì/i], "van12-ck1-hcm2026": [/«Cúc hoa»/, /«Hồn cúc»/] };
const DE = BANKS.filter((b) => b.file === "12-van.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ten = new Map();
DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
const ALL = DE.flatMap((b) => b.questions);
const { soatKhung, soatDeTai, soatTrich, doLo, xemLo } = V.choKi({ Quiz, BANKS, EVENTS, KHUNG, POOL, khoi: 12, suKien: "ck1-l12", tenKi: "Cuối kì I", nam: 2026, dot: "cuối học kì I năm 2026" });
DE.forEach(soatKhung);

/* ---------- đề tài: không lặp đề thật, điều hỏi ở câu viết chưa kho nào hỏi ---------- */
const deTai = (b) => soatDeTai(b, DE_TAI[b.id]);
DE.forEach(deTai);
Object.entries(VAN_DE).forEach(([id, ds]) => ds.forEach((re) => {
  assert.ok(DE.find((b) => b.id === id).questions.some((q) => q.topic === VIET && re.test(q.q)), `${id}: đề bài câu viết nói tới ${re}`);
  BANKS.filter((b) => b.id !== id).forEach((b) => b.questions.forEach((q, i) => assert.ok(q.type !== "essay" || !re.test(q.q), `${id}: ${re} đã có ở ${b.id}#${i + 1}`)));
}));

/* ---------- câu trích ----------
   TRICH: chữ theo bản mà ít nhất hai nguồn cùng ghi, so ngày 29/12/2026.
   «Dừa ơi» (1/1966): Lê Anh Xuân (Ca Lê Hiến, 1940 – 1968); Thi Viện, thohay.vn. «Cúc hoa», bài 5: Huyền Quang (1254 – 1334); Thi Viện (theo «Thơ văn Lý –
   Trần», tập II), Wikipedia. «Hồn cúc» («Lệ Thanh thi tập»): Hàn Mặc Tử (1912 – 1940); Thi Viện, hai trang chép lại tập thơ, ghi giống nhau; bài «Mơ hoa»
   (Wikisource) có hai câu gần giống («Xiêm áo hôm nay tề chỉnh quá / Dám ôm hồn cúc ở trong sương») nhưng là bài khác.
   NGOAI: chữ trong «» không lấy từ văn bản: cách nói khác của câu trả lời, bài mẫu, lời hẹn thường ngày, nút «Một phần» của màn tự chấm. */
const TRICH = {
  "Dừa ơi": ["Dừa vẫn đứng hiên ngang cao vút", "Lá vẫn xanh rất mực dịu dàng", "Rễ dừa bám sâu vào lòng đất", "Như dân làng bám chặt quê hương."],
  "Cúc hoa": ["Hoa tại trung đình, nhân tại lâu,", "Phần hương độc toạ tự vong ưu.", "Chủ nhân dữ vật hồn vô cạnh,", "Hoa hướng quần phương xuất nhất đầu."],
  "Hồn cúc": ["Bấy lâu sát ngõ, chẳng ngăn tường", "Không dám sờ tay sợ lấm hương", "Xiêm áo đêm nay tề chỉnh quá", "Muốn ôm hồn cúc ở trong sương."]
};
const NGOAI = { "hn26#5": [/^Dừa ơi$/], "hn26#6": [/^khi nào (rảnh|giỏi hơn)$/, /^Một phần$/], "hcm26#1": [/^vì sao chúng ta cần tập nhìn kĩ những điều quanh mình$/, /^chuyện xem tranh ở bảo tàng$/], "hcm26#5": [/^Với tôi, đó là /], "hcm26#6": [/^Một phần$/] };
const trich = (b) => soatTrich(b, NGOAI, { "hn26#5": TRICH["Dừa ơi"].join(" ") }), soTrich = sum(DE.map(trich));

/* ---------- tính lại từ chữ của văn bản ---------- */
const SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"], boDau = (s) => s.replace(/[.,:;]$/, "");
const khopDong = (o, s, ds) => assert.deepEqual(s.split("\n"), ds, o + ": chép đúng từng dòng");
const RIENG = {
  "van12-ck1-hn2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, K = khoTho(b.passages["hn26-dat-da"]), D = K.flat(), cuoi = K[K.length - 1];
    /* Câu 1: thơ tự do: dòng dài ngắn khác nhau, khổ không đều; dòng ngắn nhất, dài nhất, số dòng từng khổ nêu ở gợi ý */
    const n = D.map((l) => tieng(l).length), it = Math.min(...n), nhieu = Math.max(...n), dong = (k) => D.filter((l, i) => n[i] === k).map(boDau);
    assert.ok(new Set(n).size >= 5 && new Set(K.map((k) => k.length)).size >= 3, "hn26#1: thơ tự do: số tiếng từng dòng, số dòng từng khổ không đều");
    assert.ok(q1.rubric[0].c.endsWith(": thơ tự do") && q1.x.startsWith("Thể thơ tự do.\n"), "hn26#1: tên thể thơ");
    assert.ok(dong(it).length === 1 && q1.x.includes(`có dòng chỉ ${SO[it]} tiếng: «${dong(it)[0]}»`), "hn26#1: dòng ngắn nhất"); assert.ok(dong(nhieu).some((l) => q1.x.includes(`có dòng tới ${SO[nhieu]} tiếng: «${l}»`)), "hn26#1: dòng dài nhất");
    assert.ok(q1.x.includes(`${SO[K.length]} khổ có số dòng khác nhau (${K.map((k) => k.length).join(", ")} dòng)`), "hn26#1: số dòng từng khổ");
    K.forEach((k, g) => { const c = k.map((l) => van(tieng(l).pop())); assert.ok(!(c.length % 2 === 0 && c.every((x, i) => x === c[i % 2 ? i - 1 : i + 1])), `hn26#1: khổ ${g + 1} không gieo vần liền đều đặn`); });
    /* Câu 2: các chi tiết là những dòng đứng sau «Sau bờ rào» ở khổ hai */
    const sau = K[1].slice(K[1].indexOf("Sau bờ rào") + 1).map(boDau), y2 = q2.x.split("\n").filter((l) => l.startsWith("– ")).map((l) => boDau(l.slice(2)));
    assert.ok(K[1].includes("Sau bờ rào") && /Khổ thơ thứ hai/.test(q2.q) && /phía sau bờ rào đá/.test(q2.q), "hn26#2: hỏi khổ thơ thứ hai"); assert.deepEqual(y2, sau, "hn26#2: chi tiết ở gợi ý là các dòng thơ sau «Sau bờ rào»");
    assert.ok(/Chỉ ra hai chi tiết/.test(q2.q) && q2.x.startsWith(`Chọn hai trong ${SO[sau.length]} chi tiết:`) && q2.rubric.length === 2, "hn26#2: hai chi tiết"); assert.ok(K[1].indexOf("hòn méo đỡ hòn nghiêng") < K[1].indexOf("Sau bờ rào"), "hn26#2: «hòn méo đỡ hòn nghiêng» tả bờ rào");
    /* Câu 3: khuôn câu lặp ở hai dòng đầu mọi khổ, không ở chỗ khác; việc làm kể ở gợi ý theo thứ tự các khổ */
    const lap = "Ở nơi đất ít hơn đá,", ta = "người ta "; K.forEach((k, g) => assert.ok(k[0] === lap && k[1].startsWith(ta), `hn26#3: khổ ${g + 1} mở đầu bằng khuôn câu «${lap} / ${ta}…»`));
    assert.ok(D.filter((l) => l === lap).length === K.length && D.filter((l) => l.startsWith(ta)).length === K.length, "hn26#3: khuôn câu không có ở chỗ khác");
    assert.ok(q3.rubric[0].c.includes(`«${lap} / người ta…»`) && q3.x.startsWith(`Cả ${SO[K.length]} khổ thơ đều mở ra bằng một khuôn câu: «${lap} / người ta…»`) && q3.x.includes(`${SO[K.length]} lần nhắc «đất ít hơn đá» là ${SO[K.length]} lần`), "hn26#3: số lần lặp");
    const viec = /rồi tới điều con người làm: ([^.]+)\./.exec(q3.x)[1].split(", "); assert.ok(viec.length === K.length && viec.slice(0, 4).every((v, g) => K[g][1].startsWith(ta + v)) && /ít nhắc chuyện rời đi/.test(K[4][1]) && viec[4] === "ở lại", "hn26#3: việc làm theo thứ tự các khổ");
    /* Câu 4: bốn dòng liền nhau của khổ ba */
    const hoi = trongNgoac(q4.q)[0].split("\n"), dau = K[2].indexOf(hoi[0]); assert.ok(hoi.length === 4 && dau >= 0, "hn26#4: bốn dòng của khổ ba"); assert.deepEqual(K[2].slice(dau, dau + 4), hoi, "hn26#4: chép đúng bốn dòng liền nhau");
    assert.ok(q4.x.includes(`«${hoi[0]}» chỉ ${SO[tieng(hoi[0]).length]} tiếng`), "hn26#4: số tiếng của dòng đầu"); [q4.x].concat(q4.rubric.map((r) => r.c)).flatMap(trongNgoac).forEach((s) => assert.ok(gon(hoi.join(" ")).includes(gon(s)), `hn26#4: «${s}» không có ở bốn dòng thơ`));
    /* Câu 5: đoạn trích đúng bản đã đối chiếu; chữ trích ở gợi ý lấy từ khổ thơ cuối hoặc đoạn trích, có cả hai */
    khopDong("hn26#5, «Dừa ơi»", trongNgoac(q5.q)[0], TRICH["Dừa ơi"]); assert.ok(q5.q.endsWith("\n(Trích «Dừa ơi», Lê Anh Xuân; bài thơ viết tháng 1/1966, khi rặng dừa quê ông còn hằn vết đạn)") && /khổ thơ cuối/.test(q5.q) && /^Về nội dung/.test(deBai(q5)), "hn26#5: hỏi về nội dung, khổ thơ cuối, ghi nguồn đoạn trích");
    const A = gon(cuoi.join(" ")), B = gon(TRICH["Dừa ơi"].join(" ")), tr5 = trongNgoac(q5.x).map(gon); tr5.forEach((s) => assert.ok(A.includes(s) || B.includes(s), `hn26#5: «${s.trim()}» không có ở khổ thơ cuối, đoạn trích`)); assert.ok(tr5.filter((s) => A.includes(s)).length >= 3 && tr5.filter((s) => B.includes(s)).length >= 2, "hn26#5: trích cả hai đoạn");
    assert.equal(q5.x.split("«vẫn»").length, B.split(" vẫn ").length, "hn26#5: gợi ý nhắc đủ các chữ «vẫn» của đoạn trích");
    /* Câu 6: chữ trích là chữ của ý kiến; dàn ý trở về hình ảnh có trong bài thơ */
    const yk = /Có ý kiến cho rằng: ([^\n]+)\n/.exec(q6.q)[1]; trongNgoac([q6.x].concat(q6.rubric.map((r) => r.c)).join(" ")).filter((s) => !NGOAI["hn26#6"].some((re) => re.test(s))).forEach((s) => assert.ok(gon(yk).includes(gon(s)), `hn26#6: «${s}» không có trong ý kiến`));
    ["hốc đá", "đôi hạt ngô"].forEach((s) => assert.ok(D.join(" ").includes(s) && q6.x.includes(s), `hn26#6: dàn ý nhắc «${s}» của bài thơ`)); coDu("hn26#6", q6.x, ["Nguyễn Ngọc Ký", "(William Kamkwamba)"]);
  },
  "van12-ck1-hcm2026": (b) => {
    const [q1, q2, q3, q4, q5, q6] = b.questions, T = boChuThich(b.passages["hcm26-nhin-lau"].text), D = cacDoan(T), P = b.passages["hcm26-hoa-cuc"].text;
    assert.ok(D.length === 5 && D.join("\n") === T && D.every((d, i) => d.startsWith(`(${i + 1}) `)), "hcm26: năm đoạn đánh số");
    /* dữ kiện có nguồn: khách xem tranh ở Viện Nghệ thuật Chi-ca-gô dừng trung bình 28,63 giây một bức, tính cả lúc đọc biển (Smith, Smith, Tinio, 2017); bài tập ba giờ, phút 9,
       phút 45, bức «A Boy with a Flying Squirrel» của Copley (Jennifer L. Roberts, “The Power of Patience”, Harvard Magazine, 11–12/2013) */
    coDu("hcm26: dữ kiện của đoạn (1)", D[0], ["chưa tới nửa phút, tính cả lúc đọc tấm biển"]); coDu("hcm26: dữ kiện của đoạn (3)", D[2], ["đủ ba giờ", "phút thứ chín", "vành tai cậu bé", "con sóc", "phút thứ bốn mươi lăm", "tấm rèm"]);
    /* Câu 1: vấn đề nghị luận: từ khoá có ở nhan đề và ở câu mở đầu đoạn (3), (4) */
    assert.ok(/nhìn lâu/i.test(tenVB(b.passages["hcm26-nhin-lau"])) && [D[2], D[3]].every((d) => /nhìn lâu/i.test(cauDau(d))) && /nhìn lâu/.test(q1.rubric[0].c) && q1.x.startsWith("Vấn đề nghị luận: giá trị của việc nhìn chậm, nhìn lâu"), "hcm26#1: vấn đề nghị luận");
    /* Câu 2: đoạn (3) có đúng hai câu mở bằng «Cần nhìn lâu», mỗi câu một lí do */
    const cau3 = D[2].slice(4).split(/(?<=[.!?]) /), li = cau3.filter((s) => s.startsWith("Cần nhìn lâu")); assert.ok(li.length === 2 && /trước hết vì/.test(li[0]) && /còn vì/.test(li[1]) && /^Ở đoạn \(3\), /.test(deBai(q2)), "hcm26#2: hai lí do ở đoạn (3)");
    [["bày ra hết trong cái nhìn đầu tiên"], ["kịp ngạc nhiên", "kịp tự hỏi", "có liên quan đến mình"]].forEach((ds, i) => { coDu(`hcm26#2: lí do ${i + 1}`, li[i], ds); coDu(`hcm26#2, ý chấm ${i + 1}`, q2.rubric[i].c, ds.slice(0, 2)); coDu("hcm26#2, gợi ý", q2.x, ds); });
    /* Câu 3: đoạn (2) nêu ý kiến của người khác rồi bác bỏ bằng câu hỏi, cái hại, hình ảnh so sánh; đoạn (3) nói vì sao cần nhìn lâu */
    const yk = /^\(2\) Có người cho rằng (?:thời nay )?([^.]+)\. Thoạt nghe có lí\. Nhưng /.exec(D[1]); assert.ok(yk && q3.rubric[0].c.endsWith(": " + yk[1]) && q3.x.startsWith(`– Ý kiến bị bác bỏ: «${yk[1]}».`), "hcm26#3: ý kiến bị bác bỏ");
    assert.ok(/\?/.test(D[1]) && D[1].includes("«mình biết rồi»") && /cũng như đi ngang trăm ngôi nhà/.test(D[1]) && /đoạn \(2\)/.test(q3.q) && /tác dụng/.test(q3.q) && /bằng cách nào/.test(q3.q), "hcm26#3: cách bác bỏ ở đoạn (2)"); coDu("hcm26#3, gợi ý", q3.x, ["«thoạt nghe có lí»", "«mình biết rồi»", "trăm ngôi nhà", "cánh cổng", "đoạn (3)"]);
    /* Câu 4: câu mở đầu đoạn (4), hai vế «không… mà…» */
    const cau4 = trongNgoac(q4.q)[0]; assert.ok(cauDau(D[3]) === cau4 && /câu văn mở đầu đoạn \(4\)/.test(q4.q) && /^.+ không .+, mà .+\.$/.test(cau4) && q4.rubric.length === 2 && /^Hiểu đúng vế đầu/.test(q4.rubric[0].c) && /^Hiểu đúng vế sau/.test(q4.rubric[1].c), "hcm26#4: câu mở đầu đoạn (4), hai vế");
    /* Câu 5: khoảng 100 chữ */
    assert.ok(/khoảng 100 chữ/.test(q5.q) && q5.rubric.some((r) => /chừng 100 chữ/.test(r.c)), "hcm26#5: khoảng 100 chữ"); baiMau("hcm26#5", q5.x, 90, 115);
    /* Câu 6: hai bài thơ đúng bản đã đối chiếu, đúng luật thất ngôn tứ tuyệt, số chữ, không từ chỉ màu, câu kết dành cho hoa cúc */
    const bai = (dau, k) => { const w = P.split("\n"), i = w.indexOf(dau); assert.ok(i >= 0, `hcm26#6: không thấy dòng “${dau}”`); return w.slice(i + 1, i + 1 + k); };
    const ch = bai("Phiên âm:", 4), nghia = bai("Dịch nghĩa (Hoa cúc):", 4), hc = bai("Bài (2): «Hồn cúc», Hàn Mặc Tử", 4);
    khopDong("hcm26#6, «Cúc hoa»", ch.join("\n"), TRICH["Cúc hoa"]); khopDong("hcm26#6, «Hồn cúc»", hc.join("\n"), TRICH["Hồn cúc"]); assert.ok(P.startsWith("Bài (1): «Cúc hoa», Huyền Quang\nPhiên âm:\n"), "hcm26#6: tên bài (1)");
    tuTuyet(ch, "hcm26#6, «Cúc hoa»"); const v = tuTuyet(hc, "hcm26#6, «Hồn cúc»").map(van); assert.equal(new Set(v).size, 1, "hcm26#6: «Hồn cúc» một vần"); assert.ok([ch, hc].every((x) => tieng(x.join(" ")).length === 28) && q6.x.includes("thể thất ngôn tứ tuyệt, mỗi bài chỉ hai mươi tám chữ"), "hcm26#6: 28 chữ mỗi bài");
    assert.ok(!/vàng|trắng|đỏ|tím|hồng|xanh/i.test(nghia.concat(hc).join(" ")) && q6.x.includes("hầu như không tả màu sắc"), "hcm26#6: hai bài không tả màu hoa"); assert.ok(/hoa cúc/.test(nghia[3]) && !/hoa cúc/.test(nghia.slice(0, 3).join(" ")) && /cúc/.test(hc[3]) && !/cúc/.test(hc.slice(0, 3).join(" ")) && q6.x.includes("câu kết đều dành cho hoa cúc"), "hcm26#6: câu kết dành cho hoa cúc");
    const nam = ["Huyền Quang", "Hàn Mặc Tử"].map((s) => { const m = new RegExp(s + ", (\\d{4}) – (\\d{4}):").exec(P); return (+m[1] + +m[2]) / 2; }), cach = Math.round((nam[1] - nam[0]) / 100); assert.ok(q6.x.includes(`Cách nhau chừng ${SO[cach]} thế kỉ`), "hcm26#6: khoảng cách thế kỉ");
    /* mức trần của hướng dẫn chấm: chỉ phân tích riêng từng bài thì phần 4 điểm được nhiều nhất 2,5 = các ý so sánh chọn «Một phần» (nửa điểm) + lí giải + đánh giá */
    const giua = q6.rubric.slice(2, 10), ss = giua.filter((r) => /^(Tương đồng|Khác biệt) /.test(r.c)), con = giua.filter((r) => !ss.includes(r)); assert.ok(gan(sum(giua.map((r) => r.p)), 4) && ["Tương đồng", "Khác biệt"].every((s) => ss.filter((r) => r.c.startsWith(s)).length === 3), "hcm26#6: phần giữa của thang 4 điểm, ba ý tương đồng, ba ý khác biệt");
    assert.ok(ss.every((r) => r.p === 0.5) && gan(sum(ss.map((r) => r.p / 2)) + sum(con.map((r) => r.p)), 2.5) && q6.x.endsWith(`nếu chỉ phân tích từng bài mà chưa so sánh thì ${SO[ss.length]} ý tương đồng, khác biệt chỉ chọn «Một phần».`), "hcm26#6: chỉ phân tích từng bài thì phần giữa được nhiều nhất 2,5 điểm");
    coDu("hcm26#6, chú thích", P, ["vị tổ thứ ba của thiền phái Trúc Lâm", "người soạn dịch nghĩa", "không phải linh hồn", "bút danh Lệ Thanh", "Lấm: dính bẩn"]);
  }
};
const tinhLai = (b) => { trich(b); RIENG[b.id](b); };
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG"); DE.forEach(tinhLai);

/* ---------- dò lộ đáp án trong một đề (mọi câu cùng hiện) ----------
   KHOA: ý chính của từng câu đọc hiểu; không có ở lời dặn, tên văn bản, đề bài của câu khác, ở thang chấm, gợi ý của câu đứng trước (khi ôn luyện, gợi ý
   hiện ngay sau mỗi câu). Văn bản không tính: đọc văn bản để tìm ra các ý ấy chính là việc của câu hỏi. */
const KHOA = {
  "van12-ck1-hn2026": [[/tự do/i, /dài ngắn khác nhau|dòng ngắn/i], [/hoa vàng|vạt cải/i, /nhặt nắng|gà mẹ/i, /mèn mén|gian bếp/i], [/khuôn câu|«Ở nơi đất ít hơn đá/i, /điệp khúc/i, /khắc nghiệt/i], [/mong manh|mảnh mai/i, /bền bỉ|bền gan/i, /gắng sức/i], [/gắn bó/i, /kiên cường/i, /bám rễ/i]],
  "van12-ck1-hcm2026": [[/lướt vội/i, /chú tâm/i], [/bày ra hết/i, /kịp (ngạc nhiên|tự hỏi)/i], [/thật nhanh, thật nhiều/i, /cánh cổng/i, /sức thuyết phục/i], [/vốn có|có sẵn/i, /hiểu sâu hơn/i, /phong phú hơn/i]]
};
const lo = DE.flatMap((b) => doLo(b, KHOA[b.id]).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Chuỗi 3 từ của thang chấm có ở lời dặn, đề bài câu khác (xem tay):\n" + xemLo(DE).join("\n"));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const nho = new Map();
const khongDau = (s) => { if (!nho.has(s)) nho.set(s, String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); return nho.get(s); };
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
// trường chữ của các đề: [mã câu, chữ]; văn bản là một trường riêng (dòng thơ trích ở TRICH bỏ ra: đề khác có thể cùng trích)
const boThoTrich = (s) => Object.values(TRICH).flat().reduce((t, x) => t.split(boDau(x)).join(" | "), s);
const truong = (chiDe) => DE.flatMap((b) => (chiDe ? [] : Object.entries(b.passages).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, boThoTrich(p.text)])).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), boThoTrich(s)]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
const tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter((s) => s !== undefined);
const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id);
{
  const KHAC = BANKS.filter((b) => !DE.includes(b));
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 12-van.js
  const van12 = KHAC.filter((b) => b.file === "12-van.js"), cu12 = new Set(van12.flatMap((b) => b.questions.map((q) => goc(q.q))));
  ALL.forEach((q) => assert.ok(!cu12.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  assert.deepEqual(tim(truong(true), van12.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 12-van.js");
  // câu, đoạn đọc của mọi kho khác, cả kho cuối kì I (tests/van12-ck1.js bỏ qua mọi mã van12-ck1-…)
  const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(nguon.length > 20000 && nguon.some((x) => x.id.startsWith(POOL.id + "#")) && nguon.some((x) => /^van12-ck1-de1#/.test(x.id)), "so với mọi kho, cả kho cuối kì I");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong(), nguon, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([o]) => o.startsWith(KHUNG[d.id].ma));
    assert.deepEqual(tim(cua(b), cua(c).map(([o, s]) => ({ id: o, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
{
  // từng câu văn, dòng thơ của đoạn đọc, cả câu ngắn dưới 8 từ
  const khac = BANKS.filter((b) => !/^van12-ck1-(hn|hcm)\d{4}$/.test(b.id)).flatMap((b) => [{ id: b.id, psg: b.passages || {} }]), PSG = Object.assign({}, ...DE.map((b) => b.passages));
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn, dòng thơ của kho khác: ${s}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).filter((c) => /^(ngu-van|tieng-viet)-/.test(c)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), cuon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  assert.ok([10, 11, 12].every((k) => [1, 2].every((t) => cuon.some((x) => x.id === `ngu-van-${k}-tap-${t}`))), "OnUp-Book có Ngữ văn 10–12");
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), cuon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), cuon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  // ngữ liệu ngoài sách giáo khoa: tên văn bản người soạn viết, từng dòng thơ, câu thơ trích không có trong sách Ngữ văn 6–12
  const nv = cuon.filter((x) => /^ngu-van-/.test(x.id)).map((x) => " " + x.w.join(" ") + " "), coSach = (s) => nv.some((t) => t.includes(" " + khongDau(s).join(" ") + " "));
  assert.ok(coSach("Tây Tiến đoàn binh không mọc tóc") && coSach("Trong làn nắng ửng khói mơ tan"), "bước tìm trong sách nhận ra câu thơ có trong Ngữ văn 12, Ngữ văn 10");
  DE.forEach((b) => assert.ok(!coSach(tenVB(b.passages[KHUNG[b.id].doc.p])), `${b.id}: tên văn bản đọc hiểu có trong sách Ngữ văn`));
  khoTho(DE[0].passages["hn26-dat-da"]).flat().filter((l) => tieng(l).length >= 5).concat(Object.values(TRICH).flat()).forEach((s) => assert.ok(!coSach(s), `câu thơ «${s}» có trong sách Ngữ văn`));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Ngữ văn, Tiếng Việt (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
let soThu = 0;
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { passages: JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => Object.assign({}, q, { rubric: q.rubric.map((r) => Object.assign({}, r)) })) }); f(c); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); };
  const hong = (ham, b, re, f) => { const c = chep(b, f); assert.throws(() => ham(c), re, "tự thử phải báo " + re); soThu++; };
  const p1 = (c) => c.passages["hn26-dat-da"], p2 = (c) => c.passages["hcm26-nhin-lau"], p3 = (c) => c.passages["hcm26-hoa-cuc"];
  // khung, thang chấm, lời dặn, độ dài, đề tài
  hong(soatKhung, hn, /điểm của câu/, (c) => { c.questions[2].pt = 0.5; }); hong(soatKhung, hn, /chủ đề/, (c) => { c.questions[2].topic = THO; }); hong(soatKhung, hcm, /tổng bằng điểm/, (c) => { c.questions[3].rubric[0].p = 0.25; }); hong(soatKhung, hcm, /90 phút/, (c) => { c.minutes = 120; });
  hong(soatKhung, hcm, /không có mốc/, (c) => { const r = c.questions[5].rubric; r[0].p = 0.5; r[10].p = 0.25; }); hong(soatKhung, hn, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); }); hong(soatKhung, hn, /dòng thơ/, (c) => { p1(c).text = p1(c).text.split("\n\n").slice(0, 3).join("\n\n"); });
  hong(soatKhung, hcm, /chữ, cần/, (c) => { p2(c).text += " " + p2(c).text; }); hong(soatKhung, hcm, /tên văn bản/, (c) => { thay(p3(c), "title", " (Huyền Quang)", ""); }); hong(deTai, hcm, /lặp đề tài/, (c) => { thay(p2(c), "text", "một cái cây bất kì", "một mảnh kí ức bất kì"); }); hong(deTai, hn, /lặp đề tài/, (c) => { c.questions[5].q += " Hãy là ánh sáng."; });
  // bài thơ tự do: dòng, khổ, chi tiết, khuôn câu, dòng hỏi, đoạn trích
  hong(tinhLai, hn, /dòng ngắn nhất/, (c) => { thay(p1(c), "text", "\nngẩng lên\n", "\nngẩng lên nhìn\n"); }); hong(tinhLai, hn, /dòng dài nhất/, (c) => { thay(c.questions[0], "x", "tới tám tiếng", "tới chín tiếng"); }); hong(tinhLai, hn, /số dòng từng khổ/, (c) => { thay(c.questions[0], "x", "(5, 9, 6, 7, 7 dòng)", "(5, 8, 6, 7, 7 dòng)"); });
  hong(tinhLai, hn, /chi tiết ở gợi ý/, (c) => { thay(p1(c), "text", "gà mẹ dắt con", "đàn vịt dắt con"); }); hong(tinhLai, hn, /mở đầu bằng khuôn câu/, (c) => { thay(p1(c), "text", "người ta xếp đá", "họ xếp đá"); }); hong(tinhLai, hn, /không có ở chỗ khác/, (c) => { thay(p1(c), "text", "Cây bén rễ trong khe đá", "người ta bén rễ trong khe đá"); });
  hong(tinhLai, hn, /theo thứ tự các khổ/, (c) => { thay(c.questions[2], "x", "gùi đất, xếp đá", "xếp đá, gùi đất"); }); hong(tinhLai, hn, /bốn dòng/, (c) => { thay(c.questions[3], "q", "«Mưa về muộn.\n", "«"); }); hong(tinhLai, hn, /không có trong văn bản|chép đúng từng dòng/, (c) => { thay(c.questions[4], "q", "Lá vẫn xanh rất mực", "Lá vẫn xanh hết mực"); });
  hong(tinhLai, hn, /không có trong văn bản/, (c) => { thay(c.questions[4], "x", "«người ta ít nhắc chuyện rời đi»", "«người ta không nhắc chuyện rời đi»"); }); hong(tinhLai, hn, /đủ các chữ «vẫn»/, (c) => { thay(c.questions[4], "x", "lá «vẫn» xanh", "lá còn xanh"); }); hong(tinhLai, hn, /không có trong (ý kiến|văn bản)/, (c) => { thay(c.questions[5], "x", "«Đợi cho đủ đầy»", "«Đợi cho đủ tiền»"); });
  // văn bản nghị luận
  hong(tinhLai, hcm, /hai lí do/, (c) => { thay(p2(c), "text", "Cần nhìn lâu còn vì", "Hơn nữa, vì"); }); hong(tinhLai, hcm, /ý kiến bị bác bỏ/, (c) => { thay(p2(c), "text", "Thoạt nghe có lí. Nhưng", "Thoạt nghe có lí, vì"); }); hong(tinhLai, hcm, /câu mở đầu đoạn \(4\)/, (c) => { thay(p2(c), "text", "(4) Nhìn lâu", "(4) Nhìn lâu là việc khó. Nhìn lâu"); }); hong(tinhLai, hcm, /thiếu “phút thứ chín”/, (c) => { thay(p2(c), "text", "phút thứ chín", "phút thứ mười"); });
  hong(tinhLai, hcm, /bài mẫu/, (c) => { thay(c.questions[4], "x", "Bài vở còn bù được, ", "Bài vở còn bù được, ".repeat(9)); }); hong(tinhLai, hcm, /không có trong văn bản/, (c) => { thay(c.questions[2], "x", "«mình biết rồi»", "«mình hiểu rồi»"); });
  // hai bài thơ
  hong(tinhLai, hcm, /chép đúng từng dòng/, (c) => { thay(p3(c), "text", "Bấy lâu sát ngõ", "Bấy nay sát ngõ"); }); const luat = (re, i, dong) => { assert.throws(() => tuTuyet(TRICH["Hồn cúc"].map((l, k) => (k === i ? dong : l)), "thử"), re, "tự thử phải báo " + re); soThu++; };
  luat(/bảy tiếng/, 2, "Xiêm áo đêm nay tề chỉnh"); luat(/theo luật bằng trắc/, 3, "Muốn ôm hồn hoa ở trong sương"); luat(/thanh bằng/, 1, "Không dám sờ tay sợ lấm áo"); hong(tinhLai, hcm, /khoảng cách thế kỉ/, (c) => { thay(c.questions[5], "x", "chừng sáu thế kỉ", "chừng bốn thế kỉ"); });
  hong(tinhLai, hcm, /nhiều nhất 2,5 điểm/, (c) => { thay(c.questions[5], "x", "thì sáu ý tương đồng", "thì ba ý tương đồng"); }); hong(tinhLai, hcm, /nhiều nhất 2,5 điểm/, (c) => { const r = c.questions[5].rubric; r[7].p = 0.25; r[8].p = 0.75; }); hong(tinhLai, hcm, /không tả màu hoa/, (c) => { thay(p3(c), "text", "Giữa muôn loài hoa, hoa cúc", "Giữa muôn loài hoa, hoa cúc vàng"); });
  // dò lộ: ý chính ở lời dặn, ở đề bài câu khác, ở gợi ý câu đứng trước
  const lo2 = (b, f) => { soThu++; return doLo(chep(b, f), KHOA[b.id]); };
  assert.deepEqual(lo2(hn, (c) => { c.note += " Bài thơ viết theo thể tự do."; }), ["lời dặn → #1: tự do"]); assert.deepEqual(lo2(hn, (c) => { c.questions[0].x += " Khổ hai có vạt cải."; }), ["#1 → #2: vạt cải"]); assert.deepEqual(lo2(hn, (c) => { c.questions[3].x += " Đó là lòng gắn bó."; }), ["#4 → #5: gắn bó"]);
  assert.deepEqual(lo2(hcm, (c) => { c.questions[4].q += " Đừng lướt vội."; }), ["#5 → #1: lướt vội"]); assert.deepEqual(lo2(hcm, (c) => { c.questions[2].q += " Có phải vì sự vật chưa bày ra hết?"; }), ["#3 → #2: bày ra hết"]);
}
console.log(`${DE.length} đề, ${ALL.length} câu tự luận; thơ ${khoTho(DE[0].passages["hn26-dat-da"]).flat().length} dòng, hai bài thất ngôn tứ tuyệt đúng luật, ${soTrich} chữ trích đối chiếu văn bản, ${soThu} lỗi tự thử đều bị bắt.`);
console.log("VAN12 DC1 OK");
