// Kiểm tra ngân hàng Ngữ văn 8 giữa kì I của Phiên N8-gk1-van (data/banks/8-van.js, van8-gk1-*), theo mẫu tests/van8-ck1.js,
// tests/van12-gk1.js, tests/van7-gk1.js. Kho = Đề 1 + Đề 2 (đề ngẫu nhiên không có câu riêng). Số câu, số đề lấy từ danh mục (không ghi
// cứng); ma trận 10 – 8 – 7 lớp 8 (đoạn “Chung của các phiên lớp 8” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md), đúng chữ chủ đề của kho cuối
// kì I (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho).
// Thơ Đường luật người soạn viết (bốn bài trong đoạn đọc của Bài 2 và bài tứ tuyệt trong đề bài câu Viết của Đề 2; THO): số câu (bát cú 8,
// tứ tuyệt 4), bảy tiếng mỗi câu, luật bằng hay trắc tính từ chữ thứ hai câu 1, tiếng 2, 4, 6 mỗi câu theo luật, niêm, một vần bằng ở cuối
// câu 1, 2, 4, 6, 8 (tứ tuyệt 1, 2, 4), các tiếng vần khác nhau, câu không vần tận cùng thanh trắc; đối ở hai câu thực, hai câu luận của bài
// bát cú (bảng DOI: từng cặp vế cùng số tiếng, tiếng cuối hai vế ngược thanh); nhịp 4/3 (bảng NHIP khớp từng chữ của bài).
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho; câu tiếng Việt nào cũng phải được tính lại): bố cục,
// chi tiết, vần, câu chuyển, luật, niêm, đối của các bài thơ; câu tiếng Việt theo bảng ghi trong script: biệt ngữ xã hội (BIET_NGU: biệt ngữ
// → nhóm người dùng; NGHIA_BN), từ ngữ địa phương (DIA_PHUONG: từ ngữ địa phương → từ ngữ toàn dân), từ tượng hình, từ tượng thanh
// (TUONG_HINH, TUONG_THANH; điều từ gợi tả ở GOI_TA; chọn từ hợp ngữ cảnh theo nghĩa ở NGHIA_TU, CANH), đảo ngữ (DAO: chủ ngữ, vị ngữ của từng
// câu, có đảo khi vị ngữ đứng trước chủ ngữ); điều cần biết về phạm vi, tác dụng (KIEN_THUC: đúng một lựa chọn khớp); chi tiết của câu mức
// Biết có trong đoạn đọc (CHI_TIET). Chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) phải có trong đoạn đọc.
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu hai đoạn mỗi đề, đoạn 3 câu mức 1-2-3; Bài 1 hai truyện lịch sử, Bài 2 một bài thất
// ngôn bát cú và một bài tứ tuyệt Đường luật mỗi đề), bốn chủ đề tiếng Việt (cùng kho cuối kì I đủ 10 câu chấm tự động mỗi chủ đề), câu Viết
// (chỉ tự luận, không gắn đoạn đọc, 4 điểm như kho cuối kì I, đủ hai kiểu bài Viết của Bài 1–2: kể lại chuyến tham quan một di tích ở Đề 1,
// phân tích bài thơ Đường luật ở Đề 2), lời dặn (phạm vi, ma trận, nhắc trường kiểm tra cả Bài 3; không có câu về đề chung của Sở), không hỏi
// văn bản của sách, dạng câu (đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn
// dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; gọi người làm bài
// là “bạn”; đề bài không trùng câu nào trong file; không gần trùng câu của kho Ngữ văn 7, 9 và của các kho Ngữ văn 8 khác, đoạn đọc không
// dùng lại câu văn nào của các kho đó; so với kho cuối kì I (đáp án không trùng, chuỗi 6 từ của đề bài câu cùng chủ đề, câu ví dụ trong «»);
// rút thử nhiều lần (đúng ma trận, trọn hai đoạn mỗi bài, gặp đủ kho; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ
// đề” của mọi chủ đề (đủ 10 câu); dò lộ đáp án giữa mọi cặp câu của kho (trừ hai câu Viết) và lời dặn, và giữa câu cùng chủ đề của kho này
// với kho cuối kì I: chuỗi 3 từ liền nhau của đáp án có ở câu kia; DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM.
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm, lời dặn) với chữ OCR của mọi cuốn (có Ngữ văn 8
// hai tập) sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng ở GOP thành một từ, thay cụm chung (TU_CHUNG) bằng dấu ngăn: không có chuỗi 8 từ liền
// nhau trùng sách; DO_SACH=1 in cả chuỗi 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/van8-gk1.js → in VAN8 GK1 OK.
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
const S = { de1: "van8-gk1-de1", de2: "van8-gk1-de2", pool: "van8-gk1-ngau-nhien" };
const CK1 = { de1: "van8-ck1-de1", de2: "van8-ck1-de2", pool: "van8-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);
const B1 = "Câu chuyện của lịch sử", B2 = "Vẻ đẹp cổ điển", BN = "Biệt ngữ xã hội", DP = "Từ ngữ địa phương", TH = "Từ tượng hình, từ tượng thanh",
  DN = "Đảo ngữ";

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const khongThanh = (t) => t.normalize("NFD").replace(/[\u0300\u0301\u0309\u0303\u0323]/g, "").normalize("NFC").toLowerCase();
// vần: bỏ dấu thanh (giữ mũ, trăng, móc), bỏ phụ âm đầu (“gi”, “qu” tính là phụ âm đầu)
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const van = (t) => khongThanh(t).replace(PAD, "");
const dongTho = (text) => String(text).split("\n").map((l) => l.trim()).filter(Boolean);
const cuoi = (l) => tieng(l).slice(-1)[0];

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 8); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "8-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note || ""), b.id + ": lớp 8 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages && rieng.length ? p.passages : {});
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van8-gk1-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách, tên thể thơ, tên các phần của
// bố cục bài thơ Đường luật): thay bằng dấu ngăn trước khi so với sách, với kho khác, với đề bài câu cùng chủ đề của kho cuối kì I, vì không
// phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "từng ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "từng nhận xét sau đúng hay sai",
  "ý nào đúng, ý nào sai", "đúng hay sai", "nào dưới đây", "trong câu", "có tác dụng gì", "nhằm điều gì", "Câu chuyện của lịch sử", "Vẻ đẹp cổ điển",
  "Biệt ngữ xã hội", "Từ ngữ địa phương", "Từ tượng hình, từ tượng thanh", "từ tượng hình", "từ tượng thanh", "Đảo ngữ", "thất ngôn bát cú",
  "tứ tuyệt Đường luật", "khởi – thừa – chuyển – hợp", "đề – thực – luận – kết", "từ ngữ toàn dân"];
// lịch thi: ba mã gắn vào kì giữa kì I lớp 8; phạm vi Ngữ văn Bài 1–2
{
  const e = EVENTS.find((x) => x.id === "gk1-l8");
  assert.ok(e && e.grades.includes(8), "có kì thi gk1-l8 của khối 8");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "gk1-l8 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–2\./.test(e.scope), "phạm vi của gk1-l8 ghi Ngữ văn Bài 1–2");
}
// lời dặn: phạm vi, ma trận, nhắc trường kiểm tra cả Bài 3
[d1, d2].forEach((b) => {
  assert.ok(/^Giữa học kì I \(Bài 1–2\), sách Kết nối tri thức, Ngữ văn 8 tập một\./.test(b.note), b.id + ": lời dặn ghi phạm vi");
  assert.ok(/10 câu mức Biết, 8 câu mức Hiểu, 7 câu mức Vận dụng/.test(b.note), b.id + ": lời dặn ghi ma trận");
  assert.ok(/Trường kiểm tra cả Bài 3 .* thì ôn thêm đề cuối kì I\./.test(b.note), b.id + ": lời dặn nhắc trường kiểm tra cả Bài 3");
  assert.ok(!/Có lời giải từng câu/.test(b.note), b.id + ": lời dặn ngắn không ghi “Có lời giải từng câu.” (UX24)");
});
// không hỏi văn bản của sách (Ngữ văn 8 tập một: văn bản đọc, Thực hành đọc, bài viết tham khảo của Bài 1–2); so tên có phân biệt hoa thường
// (Rút ra N8-gk2-van)
{
  const VB_SACH = ["Lá cờ thêu sáu chữ vàng", "Quang Trung đại phá quân Thanh", "Ta đi tới", "Minh sư", "Thu điếu", "Thiên Trường vãn vọng",
    "Ca Huế trên sông Hương", "Qua Đèo Ngang", "Hịch tướng sĩ", "Tinh thần yêu nước của nhân dân ta", "Nam quốc sơn hà", "Chiếu dời đô",
    "Lễ xướng danh khoa Đinh Dậu", "Lai Tân", "Vịnh cây vông", "Trưởng giả học làm sang", "Giá không có ruồi", "Thương vợ", "Nguyễn Du", "Tiên Điền",
    "Trần Quốc Toản", "Quang Trung"];
  const tat = kho.flatMap(chu).concat(Object.values(PSG).flatMap((x) => [x.title, x.text]), [d1.note, d2.note]).join(" | ");
  VB_SACH.forEach((v) => assert.ok(!tat.includes(v), "không dùng văn bản của sách: «" + v + "»"));
}

/* ---------- thơ Đường luật: số câu, số tiếng, luật, niêm, vần, đối, nhịp ---------- */
const trongDe = (has, re) => { const m = re.exec(cau(has).q); assert.ok(m, "đề bài có bài thơ: " + has); return m[1].split(" / ").join("\n"); };
const THO = { // mã: chữ của bài, số câu
  "ngay-mua": { nguon: () => PSG["ngay-mua"].text, cau: 8 },
  "pho-co": { nguon: () => PSG["pho-co"].text, cau: 4 },
  "truong-cu": { nguon: () => PSG["truong-cu"].text, cau: 8 },
  "trua-he": { nguon: () => PSG["trua-he"].text, cau: 4 },
  "dem-trang": { nguon: () => trongDe("«Đêm trăng quê»", /: «(Trăng thu[^»]+)»/), cau: 4 }
};
const dongCua = (id) => dongTho(THO[id].nguon());
const LUAT = { B: ["BTB", "TBT", "TBT", "BTB", "BTB", "TBT", "TBT", "BTB"], T: ["TBT", "BTB", "BTB", "TBT", "TBT", "BTB", "BTB", "TBT"] };
const luatCua = (id) => thanh(tieng(dongCua(id)[0])[1]); // "B": luật bằng, "T": luật trắc
const cauVan = (id) => (THO[id].cau === 8 ? [0, 1, 3, 5, 7] : [0, 1, 3]);
const tiengVan = (id) => cauVan(id).map((i) => cuoi(dongCua(id)[i]));
// đối ở hai câu thực (3 – 4), hai câu luận (5 – 6) của bài bát cú: các vế của câu trên, các vế tương ứng của câu dưới
const DOI = {
  "ngay-mua": [[["Liềm bạc", "đưa đều", "trên ruộng rộng"], ["Xe trâu", "chở nặng", "dưới trời quang"]], [["Sân nhà", "thơm phức", "mùi rơm rạ"], ["Ngõ xóm", "rộn ràng", "tiếng hát vang"]]],
  "truong-cu": [[["Bảng đen", "phấn trắng", "còn nguyên đó"], ["Ghế gỗ", "bàn nâu", "vẫn đợi chờ"]], [["Tiếng trống", "sân trường", "vang thuở trước"], ["Màu hoa", "cửa lớp", "thắm bây giờ"]]]
};
// ngắt nhịp từng câu (dấu “ | ” giữa hai vế)
const NHIP = {
  "ngay-mua": ["Mùa về náo nức | cả thôn làng,", "Lúa chín ngoài đồng | óng ánh vàng.", "Liềm bạc đưa đều | trên ruộng rộng,", "Xe trâu chở nặng | dưới trời quang.",
    "Sân nhà thơm phức | mùi rơm rạ,", "Ngõ xóm rộn ràng | tiếng hát vang.", "Vất vả bao ngày | nay đã bõ,", "Nhà nhà no ấm, | Tết an khang."],
  "pho-co": ["Phố cũ rêu phong | mái ngói già,", "Đèn lồng soi bóng | mặt sông xa.", "Chùa Cầu trầm mặc | bao mùa nắng,", "Níu bước chân ai | mỗi lúc qua."],
  "truong-cu": ["Trở lại trường xưa | thuở ấu thơ,", "Cây bàng đầu ngõ | bóng chưa mờ.", "Bảng đen phấn trắng | còn nguyên đó,", "Ghế gỗ bàn nâu | vẫn đợi chờ.",
    "Tiếng trống sân trường | vang thuở trước,", "Màu hoa cửa lớp | thắm bây giờ.", "Thầy cô mái tóc | như sương bạc,", "Ơn ấy chắp thêm | cánh ước mơ."],
  "trua-he": ["Trưa hè nắng lửa | rát sân phơi,", "Ra rả ve sầu | gọi khắp trời.", "Bóng mẹ ngoài đồng | còn cấy dặm,", "Mồ hôi ướt áo | chẳng hề ngơi."],
  "dem-trang": ["Trăng thu vằng vặc | chiếu bên thềm,", "Gió nhẹ hàng cau | lá rủ mềm.", "Ngoài ngõ tiếng ai | ru cháu ngủ,", "Làng quê say giấc | giữa đêm êm."]
};
const nhipCua = (id) => NHIP[id].map((x) => x.split(" | ").map((s) => tieng(s).length).join("/"));
Object.entries(THO).forEach(([id, t]) => {
  const l = dongCua(id), w = l.map(tieng), luat = luatCua(id);
  assert.equal(l.length, t.cau, `${id}: ${t.cau} câu`);
  w.forEach((x, i) => assert.equal(x.length, 7, `${id}, câu ${i + 1} («${l[i]}»): bảy tiếng`));
  w.forEach((x, i) => assert.equal([1, 3, 5].map((k) => thanh(x[k])).join(""), LUAT[luat][i], `${id}, câu ${i + 1}: tiếng 2, 4, 6 theo luật ${luat === "B" ? "bằng" : "trắc"}`));
  const niem = t.cau === 8 ? [[1, 2], [3, 4], [5, 6], [7, 0]] : [[1, 2], [3, 0]];
  niem.forEach(([a, b]) => assert.equal(thanh(w[a][1]), thanh(w[b][1]), `${id}: niêm câu ${a + 1} – câu ${b + 1}`));
  const v = tiengVan(id);
  assert.equal(new Set(v.map(van)).size, 1, `${id}: một vần ở cuối câu ${cauVan(id).map((i) => i + 1).join(", ")} (${v.join(", ")})`);
  assert.ok(v.every((x) => thanh(x) === "B"), `${id}: vần bằng (${v.join(", ")})`);
  assert.equal(new Set(v.map((x) => x.toLowerCase())).size, v.length, `${id}: các tiếng vần khác nhau`);
  l.forEach((x, i) => { if (!cauVan(id).includes(i)) assert.equal(thanh(cuoi(x)), "T", `${id}, câu ${i + 1}: câu không vần tận cùng thanh trắc`); });
  if (t.cau === 8) {
    assert.ok(DOI[id], id + ": chưa ghi đối ở DOI");
    DOI[id].forEach(([tren, duoi], k) => {
      const [a, b] = [2 + 2 * k, 3 + 2 * k], at = `${id}, câu ${a + 1} – ${b + 1}`;
      assert.equal(tieng(tren.join(" ")).join(" "), w[a].join(" "), at + ": bảng DOI khớp câu trên");
      assert.equal(tieng(duoi.join(" ")).join(" "), w[b].join(" "), at + ": bảng DOI khớp câu dưới");
      tren.forEach((x, j) => {
        assert.equal(tieng(x).length, tieng(duoi[j]).length, `${at}: vế «${x}» – «${duoi[j]}» cùng số tiếng`);
        assert.notEqual(thanh(cuoi(x)), thanh(cuoi(duoi[j])), `${at}: vế «${x}» – «${duoi[j]}» ngược thanh ở tiếng cuối`);
      });
    });
  }
  assert.ok(NHIP[id], id + ": chưa ghi nhịp ở NHIP");
  assert.deepEqual(NHIP[id].map((x) => x.replace(" | ", " ")), l, id + ": bảng NHIP khớp từng câu của bài");
  nhipCua(id).forEach((k, i) => assert.equal(k, "4/3", `${id}, câu ${i + 1}: nhịp 4/3`));
});
// đoạn đọc toàn câu bảy tiếng (bài thơ) thì phải có trong THO
Object.entries(PSG).filter(([, ps]) => dongTho(ps.text).every((x) => tieng(x).length === 7)).forEach(([id]) => assert.ok(THO[id], "bài thơ " + id + " chưa có ở THO"));
const doiCo = (id, a, b) => DOI[id].some(([tren, duoi]) => tren.some((x, j) => x === a && duoi[j] === b));

/* ---------- bảng tiếng Việt ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const trichHet = (q) => [...q.q.matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };
// biệt ngữ xã hội → nhóm người dùng; nghĩa riêng của biệt ngữ
const BIET_NGU = { "tạch": "học sinh", "cày": "học sinh", "chém gió": "giới trẻ", "đỉnh của chóp": "giới trẻ", "trẫm": "vua quan", "khanh": "vua quan",
  "ngự thiện": "vua quan" };
const NHOM = { "vua quan": "Vua và các quan trong triều đình" };
const NGHIA_BN = { "chém gió": "Nói chuyện phiếm, ba hoa không đâu vào đâu", "đỉnh của chóp": "thật tuyệt vời" };
const bietNgu = (s) => Object.keys(BIET_NGU).filter((w) => coCum(s, w));
// từ ngữ địa phương → từ ngữ toàn dân
const DIA_PHUONG = { "răng": "sao", "rứa": "thế", "trễ": "muộn", "ba": "bố", "má": "mẹ", "muỗng": "thìa", "dĩa": "đĩa", "tô": "bát to", "vá": "muôi",
  "vô": "vào", "nghen": "nhé", "mệ": "bà", "mạ": "mẹ", "o": "cô", "bọ": "bố", "đậu phộng": "lạc", "ni": "nay", "ghe": "thuyền", "vàm": "cửa sông",
  "bần": "cây bần" };
const diaPhuong = (s) => Object.keys(DIA_PHUONG).filter((w) => coCum(s, w));
// từ tượng thanh, từ tượng hình; điều từ gợi tả trong câu của đề; nghĩa của từ để chọn từ hợp ngữ cảnh
const TUONG_THANH = ["rì rầm", "lộp bộp", "thình thịch", "ríu ra ríu rít", "lanh lảnh", "thì thầm"];
const TUONG_HINH = ["lênh khênh", "rậm rạp", "lấp lánh", "lẩy bẩy", "lăn tăn", "cuồn cuộn", "chót vót", "lừ đừ", "thướt tha"];
TUONG_THANH.forEach((w) => assert.ok(!TUONG_HINH.includes(w), "một từ chỉ ở một bảng: " + w));
const GOI_TA = { "lẩy bẩy": "Cái rét buốt và dáng vẻ già yếu của ông cụ", "thướt tha": "Dáng mềm mại, uyển chuyển của tà áo trong gió" };
const NGHIA_TU = { "lăn tăn": "gợn nhỏ, đều", "cuồn cuộn": "sóng lớn, dâng mạnh", "chót vót": "rất cao", "lừ đừ": "chậm chạp, uể oải",
  "thình thịch": "tiếng nện mạnh, trầm, đều", "ríu ra ríu rít": "tiếng chim, tiếng trẻ nói cười", "lanh lảnh": "tiếng cao, trong", "thì thầm": "tiếng nói nhỏ" };
const CANH = { "Gió thổi nhẹ, mặt hồ gợn sóng ___.": "gợn nhỏ, đều", "Đêm trăng, tiếng chày giã gạo ___ vọng ra từ cuối xóm.": "tiếng nện mạnh, trầm, đều" };
// đảo ngữ: câu → { cn: chủ ngữ, vn: vị ngữ, dao: vị ngữ đứng trước chủ ngữ }
const DAO = {
  "Lặng lẽ giữa đồng một mái đình xưa.": { cn: "một mái đình xưa", vn: "lặng lẽ giữa đồng", dao: true },
  "Xôn xao trước ngõ hàng tre biếc": { cn: "hàng tre biếc", vn: "xôn xao trước ngõ", dao: true },
  "Thoang thoảng bên thềm khóm cúc vàng": { cn: "khóm cúc vàng", vn: "thoang thoảng bên thềm", dao: true },
  "Những rặng núi xanh điệp trùng nơi cuối trời.": { cn: "những rặng núi xanh", vn: "điệp trùng nơi cuối trời", dao: false },
  "Điệp trùng nơi cuối trời những rặng núi xanh.": { cn: "những rặng núi xanh", vn: "điệp trùng nơi cuối trời", dao: true },
  "Nơi cuối trời, rặng núi xanh điệp trùng.": { cn: "rặng núi xanh", vn: "điệp trùng", dao: false },
  "Những rặng núi xanh nơi cuối trời thật điệp trùng.": { cn: "những rặng núi xanh nơi cuối trời", vn: "thật điệp trùng", dao: false },
  "Những rặng núi xanh ấy vẫn điệp trùng nơi cuối trời.": { cn: "những rặng núi xanh ấy", vn: "vẫn điệp trùng nơi cuối trời", dao: false },
  "Sừng sững giữa làng cây đa cổ thụ.": { cn: "cây đa cổ thụ", vn: "sừng sững giữa làng", dao: true },
  "Cây đa cổ thụ sừng sững giữa làng.": { cn: "cây đa cổ thụ", vn: "sừng sững giữa làng", dao: false },
  "Giữa làng, cây đa cổ thụ đứng sừng sững.": { cn: "cây đa cổ thụ", vn: "đứng sừng sững", dao: false },
  "Cây đa cổ thụ giữa làng đã sống trăm năm.": { cn: "cây đa cổ thụ giữa làng", vn: "đã sống trăm năm", dao: false },
  "Lung linh trên mặt hồ những ánh đèn đêm hội.": { cn: "những ánh đèn đêm hội", vn: "lung linh trên mặt hồ", dao: true },
  "Tấp nập trên bến những chuyến đò chở hàng.": { cn: "những chuyến đò chở hàng", vn: "tấp nập trên bến", dao: true },
  "Những chuyến đò chở hàng tấp nập trên bến.": { cn: "những chuyến đò chở hàng", vn: "tấp nập trên bến", dao: false }
};
Object.entries(DAO).forEach(([c, d]) => {
  const k = chuThuong(c), i = k.indexOf(chuThuong(d.cn)), j = k.indexOf(chuThuong(d.vn));
  assert.ok(i >= 0 && j >= 0, "bảng DAO khớp chữ của câu: " + c);
  assert.equal(j < i, d.dao, "bảng DAO: vị ngữ đứng trước chủ ngữ khi và chỉ khi có đảo ngữ: " + c);
});
const daoCua = (s) => { const d = DAO[s]; assert.ok(d, "câu chưa có ở DAO: " + s); return d; };
// điều cần biết về phạm vi, tác dụng (theo khung kiến thức của sách): câu hỏi → mẫu chữ của lựa chọn đúng; đúng một lựa chọn khớp
const KIEN_THUC = {
  "đặt biệt ngữ xã hội trong ngoặc kép": /người ngoài nhóm thường không hiểu/, // biệt ngữ dùng trong phạm vi hẹp
  "Việc để nhân vật nói như vậy có tác dụng gì": /sắc thái vùng miền/, // từ ngữ địa phương trong sáng tác: tô đậm màu sắc địa phương
  "Vì sao Lan nên thay «ni» bằng «nay»": /từ nhiều vùng/ // giao tiếp với nhiều người: dùng từ ngữ toàn dân
};

/* ---------- đáp án tính lại bằng code ---------- */
const noiDung = (q, i) => q.a[i]; // ý về nội dung, cảm xúc: đọc tay
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const coTrong = (id, c) => coCum(PSG[id].text, c);
const kienThuc = (q) => { const k = Object.keys(KIEN_THUC).filter((x) => q.q.includes(x)); assert.equal(k.length, 1, "câu có ở KIEN_THUC: " + q.q); return motCai(q.o.filter((o) => KIEN_THUC[k[0]].test(o)), k[0]); };
const CHECKS = [
  // truyện lịch sử: đặc điểm thể loại nêu ở ý đúng/sai
  { id: S.de1, has: "Đọc lại truyện «Tấm áo long cổn»", right: (q) => yTf(q, [
    [/^Truyện dựng lại sự kiện có thật: Lê Hoàn lên ngôi năm 980/, () => coTrong("ao-long-con", "Năm 980, Lê Hoàn lên ngôi vua")],
    [/chép nguyên văn từ sử sách/, noiDung],
    [/^Các từ «tâu», «chúa thượng», «thần» giúp lời nhân vật/, () => ["tâu", "chúa thượng", "thần"].every((w) => coTrong("ao-long-con", w))],
    [/dùng vũ lực ép Thái hậu/, noiDung]]) },
  { id: S.de2, has: "Với truyện «Lửa trên vàm Nhật Tảo»", right: (q) => yTf(q, [
    [/^Truyện dựa trên sự kiện có thật: trận đốt tàu Ét-pê-răng tháng 12 năm 1861/, () => coTrong("nhat-tao", "Ngày 10 tháng 12 năm 1861") && coTrong("nhat-tao", "Ét-pê-răng")],
    [/^Người kể chuyện xưng tôi/, () => coTrong("nhat-tao", "tôi")],
    [/^Những từ «ghe», «vàm», «rặng bần»/, () => ["ghe", "vàm", "rặng bần"].every((w) => coTrong("nhat-tao", w)) && ["ghe", "vàm", "bần"].every((w) => DIA_PHUONG[w])],
    [/ở pháp trường/, noiDung]]) },
  // thơ Đường luật: bố cục, chi tiết, vần, câu chuyển, luật, niêm, đối
  { id: S.de1, has: "hai câu đề của bài «Ngày mùa»", right: () => { const l = dongCua("ngay-mua"); return "«" + l[0] + " / " + l[1].replace(/\.$/, "") + "»"; } },
  { id: S.de1, has: "Đọc lại bài «Ngày mùa»", right: (q) => yTf(q, [
    [/^Hai câu luận đối nhau: «Sân nhà» – «Ngõ xóm», «thơm phức» – «rộn ràng»/, () => DOI["ngay-mua"][1][0][0] === "Sân nhà" && doiCo("ngay-mua", "Sân nhà", "Ngõ xóm") && doiCo("ngay-mua", "thơm phức", "rộn ràng")],
    [/^Chữ thứ hai của câu 2 \(«chín»\) và của câu 3 \(«bạc»\) cùng thanh trắc, đúng luật niêm/, () => { const w = dongCua("ngay-mua").map(tieng); return w[1][1] === "chín" && w[2][1] === "bạc" && thanh(w[1][1]) === "T" && thanh(w[2][1]) === "T"; }],
    [/^Năm tiếng «làng», «vàng», «quang», «vang», «khang» mang năm vần khác nhau/, () => tiengVan("ngay-mua").join(",") === "làng,vàng,quang,vang,khang" && new Set(tiengVan("ngay-mua").map(van)).size === 5],
    [/than thở/, noiDung]]) },
  { id: S.de1, has: "hình ảnh nào «soi bóng mặt sông xa»", right: (q) => { const c = trichHet(q)[1], l = dongCua("pho-co").find((x) => coCum(x, c)); assert.ok(l, "bài thơ có «" + c + "»"); return tieng(l).slice(0, 2).join(" "); } },
  { id: S.de2, has: "Bài «Về thăm trường cũ» gieo vần", right: () => tiengVan("truong-cu").join(", ") },
  { id: S.de2, has: "Xét luật và tình cảm trong bài «Về thăm trường cũ»", right: (q) => yTf(q, [
    [/^Tiếng «lại» \(chữ thứ hai câu 1\) mang thanh bằng, vì vậy bài này làm theo luật bằng/, () => tieng(dongCua("truong-cu")[0])[1] === "lại" && luatCua("truong-cu") === "B"],
    [/^Câu 4 và câu 5 niêm với nhau vì chữ thứ hai \(«gỗ», «trống»\) cùng thanh trắc/, () => { const w = dongCua("truong-cu").map(tieng); return w[3][1] === "gỗ" && w[4][1] === "trống" && thanh(w[3][1]) === "T" && thanh(w[4][1]) === "T"; }],
    [/^Hai câu thực không đối nhau vì «Bảng đen» và «Ghế gỗ» khác số tiếng/, () => !(doiCo("truong-cu", "Bảng đen", "Ghế gỗ") && tieng("Bảng đen").length === tieng("Ghế gỗ").length)],
    [/lòng biết ơn thầy cô/, noiDung]]) },
  { id: S.de2, has: "câu nào giữ vai trò chuyển ý", right: () => "«" + dongCua("trua-he")[2].replace(/,$/, "") + "»" },
  { id: S.de2, has: "phân tích bài thơ Đường luật này", right: (q) => {
    const r = q.rubric.map((x) => x.c).join(" "), v = tiengVan("dem-trang");
    assert.ok(r.includes("luật " + (luatCua("dem-trang") === "B" ? "bằng" : "trắc")) && r.includes("vần «" + van(v[0]) + "» ở câu 1, 2, 4"), "thang chấm nêu đúng luật và vần của «Đêm trăng quê»");
    assert.ok(q.x.includes(v.map((t) => "«" + t + "»").join(", ")), "dàn ý nêu đúng các tiếng vần: " + v.join(", "));
    return null; } },
  // biệt ngữ xã hội
  { id: S.de1, has: "nào dưới đây có biệt ngữ của học sinh", right: (q) => { q.o.filter((o) => !bietNgu(o).length).forEach((o) => assert.ok(o.length > 0)); return motCai(q.o.filter((o) => bietNgu(o).some((w) => BIET_NGU[w] === "học sinh")), "câu có biệt ngữ học sinh"); } },
  { id: S.de1, has: "từ nào là biệt ngữ học sinh hay dùng", right: (q) => { const w = motCai(bietNgu(trich(q)), "biệt ngữ trong câu"); assert.equal(BIET_NGU[w], "học sinh"); return w; } },
  { id: S.de1, has: "đặt biệt ngữ xã hội trong ngoặc kép", right: kienThuc },
  { id: S.de2, has: "cụm từ «chém gió» được dùng với nghĩa nào", right: (q) => { const w = trichHet(q)[1]; assert.equal(BIET_NGU[w], "giới trẻ"); assert.ok(coCum(trich(q), w)); return NGHIA_BN[w]; } },
  { id: S.de2, has: "là biệt ngữ của nhóm người nào thời phong kiến", right: (q) => { const ws = trichHet(q); assert.ok(ws.every((w) => BIET_NGU[w] === "vua quan")); return NHOM["vua quan"]; } },
  { id: S.de2, has: "đỉnh của chóp", right: (q) => { const w = motCai(bietNgu(trich(q)), "biệt ngữ trong câu"); assert.equal(BIET_NGU[w], "giới trẻ"); return motCai(q.o.filter((o) => /^Nên thay bằng lời phổ thông/.test(o) && o.includes("«" + NGHIA_BN[w] + "»")), "thay biệt ngữ bằng lời phổ thông trong bài văn"); } },
  // từ ngữ địa phương
  { id: S.de1, has: "hai từ ngữ địa phương «răng», «rứa»", right: (q) => { const [c, ...ws] = trichHet(q); ws.forEach((w) => assert.ok(coCum(c, w) && DIA_PHUONG[w], "từ ngữ địa phương có trong câu: " + w)); return ws.map((w) => DIA_PHUONG[w]).join(", "); } },
  { id: S.de1, has: "Người Nam Bộ thường gọi cái thìa là gì", right: (q) => { q.o.forEach((o) => assert.ok(DIA_PHUONG[o], "phương án ở DIA_PHUONG: " + o)); return motCai(q.o.filter((o) => DIA_PHUONG[o] === "thìa"), "«thìa»"); } },
  { id: S.de1, has: "Việc để nhân vật nói như vậy có tác dụng gì", right: (q) => { ["vô", "nghen"].forEach((w) => assert.ok(diaPhuong(trich(q)).includes(w), "lời nhân vật có từ ngữ địa phương «" + w + "»")); return kienThuc(q); } },
  { id: S.de2, has: "Ở Huế, người ta gọi bà là gì", right: (q) => { q.o.forEach((o) => assert.ok(DIA_PHUONG[o], "phương án ở DIA_PHUONG: " + o)); return motCai(q.o.filter((o) => DIA_PHUONG[o] === "bà"), "«bà»"); } },
  { id: S.de2, has: "câu nào có từ ngữ chỉ dùng ở một vùng miền", right: (q) => motCai(q.o.filter((o) => diaPhuong(o).length), "câu có từ ngữ địa phương") },
  { id: S.de2, has: "Vì sao Lan nên thay «ni» bằng «nay»", right: (q) => { assert.equal(DIA_PHUONG.ni, "nay"); assert.ok(diaPhuong(trichHet(q)[0]).includes("ni")); return kienThuc(q); } },
  // từ tượng hình, từ tượng thanh
  { id: S.de1, has: "từ nào mô phỏng âm thanh", right: (q) => { q.o.forEach((o) => assert.ok(TUONG_HINH.includes(o) || TUONG_THANH.includes(o), "phương án ở bảng: " + o)); return motCai(q.o.filter((o) => TUONG_THANH.includes(o)), "từ tượng thanh"); } },
  { id: S.de1, has: "từ tượng hình «lẩy bẩy»", right: (q) => { const w = trichHet(q)[1]; assert.ok(TUONG_HINH.includes(w) && coCum(trich(q), w)); return GOI_TA[w]; } },
  { id: S.de1, has: "mặt hồ gợn sóng ___", right: (q) => { q.o.forEach((o) => assert.ok(TUONG_HINH.includes(o) && NGHIA_TU[o], "phương án là từ tượng hình có nghĩa ở NGHIA_TU: " + o)); return motCai(q.o.filter((o) => NGHIA_TU[o] === CANH[trich(q)]), "từ hợp ngữ cảnh"); } },
  { id: S.de2, has: "mô phỏng tiếng mưa? Viết từ đó", right: (q) => motCai(TUONG_THANH.filter((w) => coCum(trich(q), w)), "từ tượng thanh trong câu") },
  { id: S.de2, has: "từ «thướt tha» gợi tả điều gì", right: (q) => { const w = trichHet(q)[1]; assert.ok(TUONG_HINH.includes(w) && coCum(trich(q), w)); return GOI_TA[w]; } },
  { id: S.de2, has: "tiếng chày giã gạo ___", right: (q) => { q.o.forEach((o) => assert.ok(TUONG_THANH.includes(o) && NGHIA_TU[o], "phương án là từ tượng thanh có nghĩa ở NGHIA_TU: " + o)); return motCai(q.o.filter((o) => NGHIA_TU[o] === CANH[trich(q)]), "từ hợp ngữ cảnh"); } },
  // đảo ngữ
  { id: S.de1, has: "«Lặng lẽ giữa đồng một mái đình xưa.»", right: (q) => { const d = daoCua(trich(q)); assert.ok(d.dao); return "Vị ngữ «" + d.vn + "»"; } },
  { id: S.de1, has: "Xôn xao trước ngõ hàng tre biếc", right: (q) => { const ds = trich(q).split(" / ").map((x) => x.replace(/,$/, "")).map(daoCua); return yTf(q, [
    [/^«Hàng tre biếc» là vị ngữ/, () => ds[0].vn === "hàng tre biếc"],
    [/^Ở cả hai dòng, vị ngữ đứng trước chủ ngữ/, () => ds.every((d) => d.dao)],
    [/nhấn mạnh âm thanh của tre/, noiDung],
    [/^Viết lại theo trật tự thông thường/, noiDung]]); } },
  { id: S.de1, has: "Muốn nhấn mạnh vẻ nối tiếp nhau của núi", right: (q) => { assert.ok(!daoCua(trich(q)).dao); return motCai(q.o.filter((o) => daoCua(o).dao), "câu đảo ngữ"); } },
  { id: S.de2, has: "có chủ ngữ đứng sau vị ngữ", right: (q) => motCai(q.o.filter((o) => daoCua(o).dao), "câu đảo ngữ") },
  { id: S.de2, has: "«Lung linh trên mặt hồ những ánh đèn đêm hội.»", right: (q) => { const d = daoCua(trichHet(q)[0]); assert.ok(d.dao && trichHet(q)[1] === d.vn); return null; } },
  { id: S.de2, has: "Tấp nập trên bến những chuyến đò chở hàng", right: (q) => { const d = daoCua(trich(q)); return yTf(q, [
    [/^Hà đã đưa vị ngữ «([^»]+)» lên trước chủ ngữ/, (q2, i) => d.dao && /«([^»]+)»/.exec(q2.o[i])[1] === d.vn],
    [/^Nếu viết «([^»]+)», câu vẫn đúng nhưng không còn đảo ngữ/, (q2, i) => !daoCua(/«([^»]+)»/.exec(q2.o[i])[1]).dao],
    [/nhấn mạnh không khí đông vui/, noiDung],
    [/sai ngữ pháp/, noiDung]]); } }
];
// câu tiếng Việt nào cũng phải có ở CHECKS
const TV = [BN, DP, TH, DN];
let n = 0;
const daTinh = new Set();
CHECKS.forEach((c) => {
  const q = cau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  daTinh.add(q); n++;
  if (want === null) return;
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
});
kho.filter((q) => TV.includes(q.topic)).forEach((q) => assert.ok(daTinh.has(q), "câu tiếng Việt chưa được tính lại ở CHECKS: " + ten.get(q)));
// chi tiết của câu mức Biết về đoạn đọc: cụm then chốt của đáp án có trong đoạn đọc
const CHI_TIET = [["vì sao nhà Tống gấp rút", "vua nhỏ, triều đình rối ren"], ["vây đánh hơn một tháng mới hạ được thành nào", "Ung Châu"],
  ["Vương Thông hứa điều gì", "rút hết quân về nước"], ["nghĩa quân giả làm đoàn người nào", "đi đám cưới"]];
CHI_TIET.forEach(([has, c]) => {
  const q = cau(has); assert.ok(q.p, "câu chi tiết có đoạn đọc: " + has);
  assert.ok(coCum(PSG[q.p].text, c), `${ten.get(q)}: đoạn đọc có «${c}»`);
  assert.ok(coCum(q.o[0], c) || coCum(q.x, c), `${ten.get(q)}: đáp án hay lời giải dựa vào «${c}»`);
  q.o.slice(1).forEach((o) => assert.ok(!coCum(o, c), `${ten.get(q)}: lựa chọn sai không có «${c}»`));
  n++;
});
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) có trong đoạn đọc (hay tên đoạn đọc); « / » ngăn hai câu thơ;
// «ơ», «ang»: vần của một tiếng trong đoạn
const NGOAI_DOAN = [];
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.type === "tf4" ? q.o : []).forEach((s) => [...String(s).matchAll(/«([^»]+)»/g)].forEach((m) => {
      const c = m[1].replace(/ \/ /g, " ");
      const laVan = /^\S+$/.test(c) && tieng(PSG[q.p].text).some((t) => van(t) === khongThanh(c));
      if (!T.includes(" " + chuThuong(c) + " ") && !laVan && !NGOAI_DOAN.includes(`${ten.get(q)}: «${c}»`)) thieu.push(`${ten.get(q)}: «${c}»`);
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
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung)
const k1 = [bank(CK1.de1), bank(CK1.de2), bank(CK1.pool)];
assert.ok(k1.every(Boolean), "có kho Ngữ văn 8 cuối kì I");
const M1 = Object.keys(k1[2].pool.matrix);
TOPICS.forEach((t) => assert.ok(M1.includes(t), "chủ đề có trong ma trận kho cuối kì I: " + t));
const BAI = [B1, B2];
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
// Bài 1: hai truyện lịch sử mỗi đề; Bài 2: một bài thất ngôn bát cú và một bài tứ tuyệt Đường luật mỗi đề
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
[S.de1, S.de2].forEach((id) => {
  doanCua(id, B1).forEach((pp) => assert.ok(/ \(truyện lịch sử người soạn viết\)$/.test(PSG[pp].title) && !THO[pp] && PSG[pp].text.length > 900 && /\d{3,4}/.test(PSG[pp].text), `${id}: Bài 1 là truyện lịch sử có mốc năm (${pp})`));
  const b2 = doanCua(id, B2);
  b2.forEach((pp) => assert.ok(/ \(thơ người soạn viết\)$/.test(PSG[pp].title) && THO[pp], `${id}: Bài 2 là thơ Đường luật đã kiểm luật (${pp})`));
  assert.deepEqual(b2.map((pp) => THO[pp].cau).sort(), [4, 8], id + ": Bài 2 có một bài bát cú và một bài tứ tuyệt");
});
assert.deepEqual([S.de1, S.de2].map((id) => doanCua(id, B2).map(luatCua).sort().join("")), ["BT", "BT"], "mỗi đề có một bài luật bằng, một bài luật trắc");
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
// tiếng Việt theo các mục Thực hành tiếng Việt Bài 1, 2; mỗi chủ đề 3 câu mỗi đề, cùng câu của kho cuối kì I đủ 10 câu chấm tự động
const MA_TV = { [BN]: [2, 1, 0], [DP]: [2, 1, 0], [TH]: [1, 1, 1], [DN]: [1, 1, 1] };
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), Object.keys(MA_TV), "bốn chủ đề tiếng Việt, đúng chữ chủ đề của kho cuối kì I");
Object.entries(MA_TV).forEach(([t, v]) => {
  assert.deepEqual(M[t], v, t + ": ô của ma trận");
  const co = kho.concat(k1[2].questions).filter((q) => q.topic === t && q.type !== "essay").length;
  assert.ok(co >= 10, `${t}: ${co} câu chấm tự động cùng kho cuối kì I (cần từ 10)`);
});
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm như kho cuối kì I: " + ten.get(q));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25: " + ten.get(q));
  assert.ok(/^Dàn ý gợi ý/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý gợi ý: " + ten.get(q));
});
// hai kiểu bài Viết của Bài 1–2: kể lại chuyến tham quan một di tích (Đề 1), phân tích bài thơ Đường luật (Đề 2, bài tứ tuyệt trong đề bài)
const KIEU = [/kể về lần bạn được đi thăm một khu di tích/, /phân tích bài thơ Đường luật/];
assert.deepEqual([S.de1, S.de2].map((id) => KIEU.findIndex((re) => re.test(viet.find((q) => q.src === id).q))), [0, 1], "câu Viết của Đề 1 là kể lại chuyến tham quan, của Đề 2 là phân tích bài thơ Đường luật");
assert.ok(/thể tứ tuyệt/.test(viet.find((q) => q.src === S.de2).q) && THO["dem-trang"].cau === 4, "bài thơ của câu Viết Đề 2 là tứ tuyệt");

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// gọi người làm bài là «bạn» (trừ lời dẫn trong ngoặc), lời giải không nói “ý thứ hai”, “phương án A” (app xáo ý, phương án)
kho.forEach((q) => assert.ok(!/(của em|(?<![Cc]ác )em hãy|Em hãy|theo em|Theo em|em chọn|(^|[\s(])em (có|nên|cần)\b)/.test([q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").replace(/«[^»]*»|“[^”]*”/g, "")), "gọi người làm bài là «bạn»: " + ten.get(q)));
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|đáp án) [A-D]\b/i.test([q.x].concat(q.o || []).join(" ")), "nhắc vị trí của ý, phương án: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai; các lựa chọn không trùng nhau; ba lựa chọn sai không cùng mở đầu một chữ mà đáp án thì không
const mcs = kho.filter((q) => q.type === "mc");
mcs.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length)), dau = q.o.map((o) => o.split(" ")[0]);
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  assert.ok(!(q.o.length >= 4 && dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu một chữ: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất (hơn hẳn mọi lựa chọn sai): mỗi kiểu không quá một phần ba, cả hai kiểu cộng lại từ một
// phần sáu số câu nhiều lựa chọn (để người làm không đoán theo độ dài)
let dai, ngan;
{
  const khac = mcs.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  dai = khac.filter((q) => hon(q, (a, b) => a > b)).length; ngan = khac.filter((q) => hon(q, (a, b) => a < b)).length;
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

/* ---------- đề bài không trùng câu nào khác trong file ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "8-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 7, Ngữ văn 9 và các kho Ngữ văn 8 khác ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì
   báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu của các file. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của các kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "mỗi nhận xét sau", "từng nhận xét sau", "đúng hay sai", "câu nào dưới đây", "dưới đây",
    "có tác dụng gì", "trong câu", "từ ngữ địa phương", "biệt ngữ xã hội", "từ tượng hình", "từ tượng thanh", "đảo ngữ", "theo văn bản", "theo bạn",
    "bài thơ", "văn bản", "người viết", "nhân vật", "đoạn văn", "vị ngữ", "chủ ngữ"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const khac = BANKS.filter((b) => b.file === "7-van.js" || b.file === "9-van.js" || (b.file === "8-van.js" && !/^van8-gk1-/.test(b.id)));
  assert.ok(["7-van.js", "8-van.js", "9-van.js"].every((f) => khac.some((b) => b.file === f)), "có kho Ngữ văn 7, 9 và các kho Ngữ văn 8 khác");
  const cu = khac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => Object.assign({}, q, { kho: b.id })));
  const ca = cu.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const P = cu.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return P.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.kho}: ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 7, 9, Ngữ văn 8 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 khác");
  const chuCu = " " + khac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuCu.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 7, 9 hay kho Ngữ văn 8 khác: ${c}`)));
}

/* ---------- so với kho cuối kì I cùng môn (như tests/van7-gk1.js) ---------- */
const kho1 = k1[2].questions;
const ten1 = new Map(kho1.map((q) => [q, "ck1:" + q.src.replace("van8-ck1-", "") + "#" + (kho1.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
{
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const cu = new Set(kho1.map(dap).filter(Boolean));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), "đáp án trùng một câu của kho cuối kì I: " + ten.get(q)));
  // đề bài câu cùng chủ đề không trùng chuỗi 6 từ (bỏ cách hỏi chung ở TU_CHUNG, như tests/soat-nhap.js)
  const c6 = (s) => { let t = " " + tuDL(s).join(" ") + " "; TU_CHUNG.forEach((c) => { t = t.split(" " + tuDL(c).join(" ") + " ").join(" | "); }); const w = t.split(" ").filter(Boolean), r = new Set(); for (let i = 0; i + 6 <= w.length; i++) { const c = w.slice(i, i + 6); if (!c.includes("|")) r.add(c.join(" ")); } return r; };
  kho.forEach((q) => kho1.filter((o) => o.topic === q.topic).forEach((o) => {
    const chung = [...c6(q.q)].filter((x) => c6(o.q).has(x));
    assert.deepEqual(chung, [], `chuỗi 6 từ của đề bài trùng câu cùng chủ đề của kho cuối kì I: ${ten.get(q)} ~ ${ten1.get(o)}`);
  }));
  // câu ví dụ trong «» của câu tiếng Việt không dùng lại ví dụ của kho cuối kì I
  const vd = (q) => (q.q.match(/«[^»]{12,}»/g) || []).concat(q.o || []).map(gocChu).filter((s) => s.length >= 12);
  const cuVd = new Set(kho1.flatMap(vd));
  kho.filter((q) => !q.p).forEach((q) => vd(q).forEach((s) => assert.ok(!cuVd.has(s), "câu ví dụ dùng lại của kho cuối kì I: " + ten.get(q))));
  // từ, ví dụ của câu tiếng Việt khác từ, ví dụ của kho cuối kì I
  ["tạch", "cày", "chém gió", "đỉnh của chóp", "trẫm", "muỗng", "đậu phộng", "răng", "rứa", "mệ", "rì rầm", "lộp bộp", "lẩy bẩy", "thướt tha", "lăn tăn", "thình thịch"]
    .forEach((w) => kho1.filter((q) => TV.includes(q.topic)).forEach((q) => assert.ok(!chu(q).some((s) => coCum(s, w)), `từ «${w}» đã có ở câu ${ten1.get(q)} của kho cuối kì I`)));
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, t + ": rút hai đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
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
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 8; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc
// đi trọn (nhiều nhất một đoạn lấy một phần, không quá ⌈10/3⌉ đoạn)
const VAN8 = BANKS.filter((b) => b.file === "8-van.js");
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN8, t, { id: "chu-de", title: t });
  const co = VAN8.flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === t && q.type !== "essay")).length;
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
   Rút cùng lúc: đề ngẫu nhiên rút hai đoạn mỗi bài và các câu tiếng Việt của những ô rút từ 2 câu (ô rút 1 câu thì câu của đề kia), đề
   “Ôn chủ đề” rút chung cả chủ đề (cả câu cùng chủ đề của kho cuối kì I), nên mọi cặp câu khác nhau của kho đều có thể ra cùng lúc, trừ
   hai câu Viết (ô rút 1 câu, đề “Ôn chủ đề” bỏ câu tự luận); thêm lời dặn của hai đề (hiện ở màn mở đề). Đáp án (lựa chọn đúng, đáp án
   điền) tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như
   tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì
   in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "); return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const PSG1 = Object.assign({}, k1[0].passages, k1[1].passages, k1[2].passages);
const psgCua = (q) => (/^van8-ck1-/.test(q.src) ? PSG1[q.p] : PSG[q.p]);
const cungLuc = (a, b) => a !== b && !(a.topic === "Viết" && b.topic === "Viết");
const LOI_DAN = [d1, d2].map((b) => ({ ten: b.id.replace("van8-gk1-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (!b.loi && !cungLuc(a, b)) return;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(b.p && (b.p !== a.p || b.src !== a.src) && psgCua(b) ? [psgCua(b).title + " " + psgCua(b).text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const tenAll = (q) => ten.get(q) || ten1.get(q);
const lo = doLo(kho, tenAll, LOI_DAN);
// cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề” rút chung): chỉ giữ cặp có một câu của kho này
const loCK1 = TOPICS.filter((t) => t !== "Viết").flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(kho1.filter((q) => q.topic === t)), tenAll))
  .filter((s) => s.includes("ck1:") && !/^ck1:\S+ → ck1:/.test(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + lo.concat(loCK1).map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án
const DA_XEM = [];
assert.deepEqual(lo.concat(loCK1), DA_XEM, "đáp án có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("từ nào là biệt ngữ học sinh hay dùng"), b = cau("đặt biệt ngữ xã hội trong ngoặc kép");
  const gia = Object.assign({}, b, { x: b.x + " Học sinh hay nói «cày đề» khi làm nhiều bài." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: cày"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Đinh Tiên Hoàng", "Đinh Liễn", "Đinh Toàn", "Dương Vân Nga", "Lê Hoàn", "Hầu Nhân Bảo", "Bạch Đằng", "Hoa Lư", "Lý Thường Kiệt", "Khâm Châu",
  "Liêm Châu", "Ung Châu", "Như Nguyệt", "Thăng Long", "Đại Việt", "Lê Lợi", "Vương Thông", "Nguyễn Trãi", "Đông Quan", "Chi Lăng", "Xương Giang",
  "Lam Sơn", "Nguyễn Trung Trực", "Nhật Tảo", "Ét-pê-răng", "Gia Định", "Nam Kì", "Pác Bó", "Cốc Bó", "Cao Bằng", "Chùa Cầu", "Các Mác", "Lê-nin"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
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
// chuỗi k từ (không qua dấu ngăn), ít nhất 5 từ có chữ cái (số như “4/3” của nhịp thơ không tính là từ)
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
const LOI_DAN_CHU = [{ ten: "lời dặn", s: [d1.note, d2.note] }];
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-8-tap-1/.test(f)) && SACH.some((f) => /ngu-van-8-tap-2/.test(f)), "OnUp-Book có Ngữ văn 8 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN_CHU.flatMap((l) => l.s.flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${l.ten}: ${c}`))));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van8-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại, đối chiếu bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, "
  + Object.keys(THO).length + " bài thơ Đường luật đã kiểm luật, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở "
  + dai + ", ngắn nhất ở " + ngan + "/" + mcs.length + " câu nhiều lựa chọn.");
console.log("VAN8 GK1 OK");
