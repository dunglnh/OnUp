// Kiểm tra ngân hàng Lịch sử 10 và Địa lí 10 cuối học kì I của Phiên N10-ck1-lichsu-diali (data/banks/10-lichsu.js, data/banks/10-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/sinhhoc-ktpl10-ck1.js (phần chung,
// phép tính trong lời giải, đề bài gần trùng) và tests/lichsu-diali10-ck2.js (câu sắp xếp, gộp tên riêng khi so chữ với sách). Số đề, số câu
// lấy từ danh mục.
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận và câu hỏi tên người, mốc năm, địa danh nhận ra bằng một đoạn chữ của đề (has: đúng một
// câu trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp hoặc các
// ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm và bài gợi ý).
// Lịch sử (Bài 1–7, trọng tâm Bài 4–7): bảng niên đại bốn nền văn minh, bảng sự kiện (câu sắp xếp), bảng bốn cuộc cách mạng công nghiệp (lúc bắt
// đầu, thành tựu), người và thành tựu, loại di sản, công dụng công trình, giá trị số π, các bước sưu tầm sử liệu. Hình đọc lại bằng code: thanh
// niên đại, lược đồ bốn nền văn minh, trục thời gian dọc của bốn cuộc cách mạng công nghiệp, biểu đồ cột sản lượng thép.
// Địa lí (Bài 1–16, trọng tâm Bài 9–16): tỉ lệ bản đồ, bản đồ chấm điểm, giờ múi, giờ địa phương, đổi ngày, độ dài ngày theo vĩ độ, tốc độ tách
// mảng, nhiệt độ theo độ cao, tỉ lệ mưa, lưu lượng, độ muối, độ cao vành đai rừng; các loại gió, quá trình ngoại lực, đất, sinh quyển theo bảng.
// Hình đọc lại: đai khí áp và gió, lát cắt địa hình, biểu đồ nhiệt độ – lượng mưa (xếp kiểu khí hậu bằng số đọc được), hai mảng kiến tạo, khối
// sụt giữa hai đường đứt gãy, Mặt Trời – Mặt Trăng – Trái Đất, bảng điều kiện bốn nơi. Có OnUp-Book thì các cụm của bảng phải có trong chữ của
// sách in năm 2026.
// Rồi: phép tính viết trong lời giải, chữ (số, năm, thế kỉ, TCN, dấu thanh kiểu sách, không cấp huyện), lời dặn (X86), môn, lịch thi và phạm vi
// của ck1-l10, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài, tên chương, chủ đề của sách, tách được ở Bài 4/5 của Lịch sử, Bài 9/11 của Địa
// lí cho kho giữa kì I), mỗi chủ đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp,
// độ dài đáp án đúng, rút thử, đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng
// câu của các kho cùng nội dung và mọi kho lớp 10, không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác
// (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/lichsu-diali10-ck1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề, các bài của chủ đề, các mục của mục lục (README của cuốn ở OnUp-Book) mà tên ghép lại thành chủ đề; GON: chủ đề là một phần
   của tên bài; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; TRONG_TAM: các chủ đề của phần trọng tâm ghi ở lịch thi; RIENG: số
   câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải có. */
const CHU_LS = ["Lịch sử và Sử học. Vai trò của Sử học", "Một số nền văn minh phương Đông thời cổ – trung đại", "Một số nền văn minh phương Tây thời cổ – trung đại",
  "Các cuộc cách mạng công nghiệp thời cận đại", "Các cuộc cách mạng công nghiệp thời hiện đại"];
const CHU_DL = ["Môn Địa lí với định hướng nghề nghiệp. Sử dụng bản đồ", "Trái Đất", "Thạch quyển", "Khí quyển", "Thuỷ quyển", "Sinh quyển"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-10", ki: "ls", PHAM_VI: "Lịch sử: Bài 1–7, trọng tâm Bài 4–7.", RIENG: 14, TRONG_TAM: [1, 2, 3, 4],
    BAI: [[CHU_LS[0], [1, 2, 3], ["Chủ đề 1. LỊCH SỬ VÀ SỬ HỌC", "Chủ đề 2. VAI TRÒ CỦA SỬ HỌC"]], [CHU_LS[1], [4], ["Bài 4. Khái niệm văn minh. " + CHU_LS[1]]], [CHU_LS[2], [5], ["Bài 5. " + CHU_LS[2]]],
      [CHU_LS[3], [6], ["Bài 6. " + CHU_LS[3]]], [CHU_LS[4], [7], ["Bài 7. " + CHU_LS[4]]]],
    GON: { [CHU_LS[1]]: "Khái niệm văn minh. " + CHU_LS[1] }, KHONG: {}, TACH: [4, 5],
    NHAC: ["Lịch sử 10, Bài 1–7", "Bài 4–7", "Trường chưa học Bài 7 hay kiểm tra cả Bài 8"] },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-10", ki: "dl", PHAM_VI: "Địa lí: Bài 1–16, trọng tâm Bài 9–16.", RIENG: 14, TRONG_TAM: [3, 4, 5],
    BAI: [[CHU_DL[0], [1, 2, 3], ["Bài 1. Môn Địa lí với định hướng nghề nghiệp", "Chương 1. Sử dụng bản đồ"]], [CHU_DL[1], [4, 5], ["Chương 2. Trái Đất"]], [CHU_DL[2], [6, 7], ["Chương 3. Thạch quyển"]],
      [CHU_DL[3], [9], ["Chương 4. Khí quyển"]], [CHU_DL[4], [11, 12], ["Chương 5. Thuỷ quyển"]], [CHU_DL[5], [14, 15], ["Chương 6. Sinh quyển"]]],
    GON: {}, KHONG: { 8: /^Thực hành/, 10: /^Thực hành/, 13: /^Thực hành/, 16: /^Thực hành/ }, TACH: [9, 11],
    NHAC: ["Địa lí 10, Bài 1–16:", "Bài 9–16", "Một số câu cần máy tính cầm tay.", "vỏ địa lí (Bài 17–18)"] }
];
const CUOI = "thì xem đề cương của trường.";
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 10 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối học kì I lớp 10, phạm vi của kì thi ghi đúng số bài, bài trọng tâm; phần
// trọng tâm chiếm quá nửa số câu mỗi đề
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l10 ghi “" + m.PHAM_VI + "”");
    const [, tu, den, tu2, den2] = /Bài (\d+)–(\d+), trọng tâm Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]), tt = m.TRONG_TAM.flatMap((k) => m.BAI[k][1]);
    // các bài có chủ đề cùng các bài thực hành là đúng các bài của phạm vi
    assert.deepEqual(bai.concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b), Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở ck1-l10");
    assert.ok(tt.every((b) => b >= +tu2 && b <= +den2) && bai.filter((b) => b >= +tu2).every((b) => tt.includes(b)), m.ma + ": các bài trọng tâm thuộc chủ đề trọng tâm");
    assert.ok(sum(m.TRONG_TAM.map((k) => sum(m.M[m.BAI[k][0]]))) * 2 > m.pool.n, m.ma + ": phần trọng tâm quá nửa số câu mỗi đề");
    // kho giữa kì I (Lịch sử Bài 1–4, Địa lí Bài 1–9) dùng lại chữ chủ đề: không chủ đề nào có bài ở cả hai bên chỗ tách
    assert.ok(m.BAI.every((b) => b[1].every((k) => k <= m.TACH[0]) || b[1].every((k) => k >= m.TACH[1])), m.ma + ": chủ đề tách được giữa Bài " + m.TACH.join(" và Bài "));
  });
}
/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };

/* ---------- bảng theo sách ----------
   Lịch sử: NIEN_DAI niên đại bốn nền văn minh (Bài 4, năm âm là TCN; “cuối thiên niên kỉ IV”, “giữa thiên niên kỉ III, I”, “thế kỉ XXI” TCN đổi ra
   năm); PI giá trị số π; CMCN lúc bắt đầu và thành tựu của bốn cuộc cách mạng công nghiệp (Bài 6, 7; cách mạng thứ tự nào thuộc thời cận đại,
   hiện đại); NGUOI người và thành tựu (chữ nhận ra trong đề); SU_KIEN các sự kiện của câu sắp xếp: [chữ nhận ra, năm, cách ghi trong lời giải];
   DI_SAN loại di sản (Bài 3); CONG_DUNG công dụng của công trình (Bài 4); SUU_TAM các bước sưu tầm, xử lí sử liệu (Bài 2). Địa lí: GIO nơi đi, nơi
   đến của ba loại gió thổi thường xuyên (Bài 9); NGOAI_LUC bốn quá trình ngoại lực (Bài 7); DAT_CAO vành đai rừng. Có OnUp-Book thì các cụm ở
   SACH_CO phải có trong chữ của cuốn. */
const NIEN_DAI = { "Ai Cập": [-3200, -30], "Lưỡng Hà": [-3200, -500], "Ấn Độ": [-2500, 1857], "Trung Hoa": [-2050, 1911] };
const PI = { "Ai Cập": "3,16", "Ấn Độ": "3,1416", "Trung Hoa": "3,1415926" };
const CMCN = [
  { tu: 1750, nhan: "Nửa sau thế kỉ XVIII", thoi: "cận đại", co: ["máy kéo sợi", "máy hơi nước", "luyện sắt"] },
  { tu: 1850, nhan: "Nửa sau thế kỉ XIX", thoi: "cận đại", co: ["điện thoại", "động cơ điện", "xe hơi", "máy bay", "luyện thép của Bê-sê-mơ"] },
  { tu: 1940, nhan: "Những năm 40 của thế kỉ XX", thoi: "hiện đại", co: ["máy tính điện tử", "internet", "rô-bốt"] },
  { tu: 2000, nhan: "Đầu thế kỉ XXI", thoi: "hiện đại", co: ["in 3D", "dữ liệu lớn", "internet vạn vật", "trí tuệ nhân tạo"] }
];
const NGUOI = { "Giêm Oát": /[Mm]áy hơi nước/, "Tim Béc-nơ Li": /World Wide Web/, "A-lếch-xan-đơ Gra-ham Beo": /điện thoại đầu tiên/, "Neo Am-stroong": /bước xuống bề mặt Mặt Trăng/, "Hi-pô-crát": /Y học phương Tây/,
  "Ra-pha-en": /Trường học A-ten/, "Hô-me": /I-li-át/, "Người Phê-ni-xi": /dựa vào chữ viết Ai Cập để làm ra bảng chữ cái/, "Bà La Môn giáo": /Hin-đu giáo ở Ấn Độ hình thành/, "Chữ La-tinh": /La Mã xây dựng từ chữ viết Hy Lạp/ };
const SU_KIEN = [
  ["Đại hội Ô-lim-píc", -776, "năm 776 TCN"], ["Đền Pác-tê-nông", -450, "thế kỉ V TCN"], ["Cơ Đốc giáo ra đời", 50, "thế kỉ I"], ["Thần khúc", 1310, "đầu thế kỉ XIV"],
  ["luyện thép của Bê-sê-mơ", 1856, "năm 1856"], ["Điện thoại", 1876, "năm 1876"], ["Xe hơi của Các Ben", 1886, "năm 1886"], ["Máy bay chạy bằng động cơ xăng", 1903, "năm 1903"]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const DI_SAN = { "phi vật thể": ["hát xoan", "nhã nhạc cung đình huế", "đờn ca tài tử"], "vật thể": ["thành nhà hồ", "phố cổ hội an", "khu đền tháp mỹ sơn"], "thiên nhiên": ["vịnh hạ long", "động phong nha"] };
const CONG_DUNG = { "kim tự tháp": "là nơi an táng", "Vạn Lý Trường Thành": "để phòng thủ", "Ta-giơ Ma-han": "là nơi an táng" };
const SUU_TAM = [/^Chọn vấn đề/, /^Lập danh sách/, /^Đến bảo tàng/, /^So sánh các tư liệu/, /^Viết bài/];
const THEP = { 1880: { Anh: 1.3, Mỹ: 1.2, Đức: 0.7 }, 1900: { Anh: 4.9, Mỹ: 10.2, Đức: 6.4 } }; // Bài 6, Tư liệu 2, tr. 43 (đọc bằng mắt, máy đọc sót số)
const PHAT_MINH_TQ = ["giấy", "kĩ thuật in", "thuốc súng", "la bàn"];
const GIO = { "Gió Mậu dịch": ["cận chí tuyến", "Xích đạo"], "Gió Tây ôn đới": ["cận chí tuyến", "ôn đới"], "Gió Đông cực": ["ở cực", "ôn đới"] };
const NGOAI_LUC = [[/nứt vỡ, vụn ra tại chỗ/, "phong hoá"], [/cuốn mảnh vụn rời khỏi/, "bóc mòn"], [/đưa mảnh vụn đi xa/, "vận chuyển"], [/lắng xuống/, "bồi tụ"]];
const SACH_CO = {
  "lich-su-10": ["với 16 18 cọc suốt", "Giêm Oát", "Từ năm 776 TCN", "3,1416", "với giá trị 3,16", "Các Ben nhà phát minh người Đức tạo ra vào năm 1886", "đến năm 1903, hai anh em nhà Rai", "Hen ri Bê sê mơ, 1856", "Gra ham Beo, Mỹ, 1876",
    "người đầu tiên đặt chân lên Mặt Trăng (1969)", "World Wide Web", "khá muộn (khoảng năm 1830)", "dây chuyền lắp ráp hàng loạt", "Đến năm 1822, nhà ngôn ngữ học người Pháp", "máy tính điện tử đầu tiên", "chữ La tinh", "Hô me", "Trường học A ten"],
  "dia-li-10": ["Biển Đỏ có độ muối đạt tới 43", "Ban tích có độ muối chỉ dưới 10", "khi độ dày đạt trên 30 m", "Tầng chứa mùn", "Đá mẹ là nhân tố khởi đầu", "Ranh giới trên cao tiếp xúc với lớp ô dôn", "trong phạm vi nhiệt độ 0 40 C",
    "nguồn thức ăn", "khối khí xích đạo (E) nóng", "phương pháp khoanh vùng", "phương pháp chấm điểm", "nội lực và ngoại lực", "là sự dao động của nước biển theo chiều thẳng đứng", "Hoang mạc Xa ha ra", "biên độ nước dâng lớn, gọi là triều cường", "phạm vi của các đơn vị lãnh thổ đó"]
};
const gop1 = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-10", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu)
  const s = " " + gop1(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  const thieu = SACH_CO[m.sach].filter((c) => !s.includes(" " + gop1(c) + " "));
  assert.deepEqual(thieu, [], "cụm không có trong chữ của sách " + m.sach);
});

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { t: m[2], x: +a.x, y: +a.y, b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }; });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const doan = (svg, loc = () => true) => tags(svg, "line").filter(loc).map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2, stroke: l.stroke, dash: l["stroke-dasharray"] || "" }));
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const kcDoan = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return kc(p, [a[0] + t * dx, a[1] + t * dy]); };
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const xong = (svg, at, v) => { chuHinh(svg, at); daDoc.add(svg); return v; };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
// thang đo thẳng đều từ các cặp [vị trí, giá trị]: hàm đổi vị trí ra giá trị; mọi nhãn phải đặt đúng vạch (lệch dưới 0,1 đơn vị vẽ)
const thang = (P, viec) => { const s = [...P].sort((a, b) => a[1] - b[1]), a = s[0], b = s[s.length - 1], k = (b[1] - a[1]) / (b[0] - a[0]);
  assert.ok(s.length >= 3 && Number.isFinite(k) && k !== 0, viec + ": có từ ba nhãn"); s.forEach((p) => assert.ok(Math.abs(p[0] - (a[0] + (p[1] - a[1]) / k)) < 0.11, viec + ": nhãn " + p[1] + " không đặt đúng vạch"));
  const f = (x) => a[1] + (x - a[0]) * k; f.moi = Math.abs(k); return f; };
// mũi tên: đoạn thẳng và tam giác ở đầu (đỉnh tam giác viết trước): { goc, dinh }
const muiTen = (svg) => tags(svg, "polygon").map((g) => diem(g.points)).filter((P) => P.length === 3).map((P) => {
  const day = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2], l = doan(svg).map((d) => { const a = [d.x1, d.y1], b = [d.x2, d.y2]; return kc(a, day) < kc(b, day) ? [b, a] : [a, b]; }).sort((a, b) => kc(a[1], day) - kc(b[1], day))[0];
  assert.ok(l && kc(l[1], day) < 1 && kc(l[0], P[0]) > kc(l[0], day), "đầu mũi tên nằm ở đầu một đoạn thẳng"); return { goc: l[0], dinh: P[0] }; });

/* Thanh niên đại: đường dọc màu line là mốc năm (số ở dưới, dưới nữa là “TCN” khi là năm trước Công nguyên; “CN” là mốc đầu Công nguyên); mỗi nền
   văn minh một thanh ngang, tên ngay bên trái. Trả về { tên: [năm đầu, năm cuối] }. */
const docNienDai = (svg, at) => {
  const T = texts(svg), V = doan(svg, (l) => l.stroke === "line" && l.x1 === l.x2);
  const nam = V.map((l) => { const d = T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2).sort((a, b) => a.y - b.y); assert.ok(d.length >= 1 && d.length <= 2, at + ": mốc nào cũng có số ở dưới");
    assert.ok(d.length === 1 || d[1].t === "TCN", at + ": dưới số năm chỉ có “TCN”"); return [l.x1, d[0].t === "CN" ? 0 : (d.length === 2 ? -1 : 1) * +d[0].t]; });
  const f = thang(nam, at + ": trục năm"), ra = {};
  tags(svg, "rect").forEach((r) => { const t = mot(T.filter((t) => t.anchor === "end" && t.x < +r.x && t.y > +r.y && t.y < +r.y + +r.height), at + ": tên bên trái thanh"); ra[t.t] = [f(+r.x), f(+r.x + +r.width)]; });
  return xong(svg, at, ra);
};
/* Lược đồ: lưới kinh tuyến (nét đứt dọc, “k°Đ” ở dưới), vĩ tuyến (nét đứt ngang, “k°B” hay “0°” bên trái), sông là đường gấp khúc màu acc, mỗi vị trí
   một chấm có nhãn “(k)” thẳng trên, dưới hay ngay bên cạnh. Trả về { "(k)": { kinh, vi, song: khoảng cách tới sông gần nhất, tính bằng độ } }. */
const docLuocDo = (svg, at) => {
  const T = texts(svg), L = doan(svg, (l) => l.stroke === "line" && l["stroke-dasharray"]), doc = L.filter((l) => l.x1 === l.x2), ngang = L.filter((l) => l.y1 === l.y2);
  const X = thang(doc.map((l) => [l.x1, parseInt(mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2 && /^\d+°Đ$/.test(t.t)), at + ": số độ của kinh tuyến").t, 10)]), at + ": kinh tuyến");
  const Y = thang(ngang.map((l) => [l.y1, parseInt(mot(T.filter((t) => t.anchor === "end" && Math.abs(t.y - 5 - l.y1) < 0.11 && t.x < l.x1 && /^(?:\d+°B|0°)$/.test(t.t)), at + ": số độ của vĩ tuyến").t, 10)]), at + ": vĩ tuyến");
  assert.ok(X(doc[1].x1) > X(doc[0].x1) && Y(10) > Y(100), at + ": kinh độ tăng sang phải, vĩ độ tăng lên trên");
  const song = tags(svg, "polyline").filter((p) => p.stroke === "acc").map((p) => diem(p.points).map(([x, y]) => [X(x), Y(y)])), ra = {};
  tags(svg, "circle").forEach((c) => { const t = mot(T.filter((t) => /^\(\d\)$/.test(t.t) && (t.anchor !== "middle" ? Math.abs(+c.cx + (t.anchor === "end" ? -8 : 8) - t.x) < 0.11 && Math.abs(t.y - 5 - +c.cy) < 0.11 : Math.abs(t.x - +c.cx) < 0.11 && Math.abs(t.y - +c.cy) < 24)), at + ": nhãn của mỗi chấm"), p = [X(+c.cx), Y(+c.cy)];
    // nhãn không đè lên sông: mọi đoạn sông cách khung chữ
    const h = hopChu(t); tags(svg, "polyline").forEach((l) => { const P = diem(l.points); P.slice(1).forEach((q, i) => { for (let k = 0; k <= 20; k++) { const x = P[i][0] + (q[0] - P[i][0]) * k / 20, y = P[i][1] + (q[1] - P[i][1]) * k / 20; assert.ok(x < h[0] - 1 || x > h[2] + 1 || y < h[1] || y > h[3], at + ": nhãn " + t.t + " đè lên nét sông"); } }); });
    ra[t.t] = { kinh: p[0], vi: p[1], song: Math.min(...song.flatMap((s) => s.slice(1).map((q, i) => kcDoan(p, s[i], q)))) }; });
  return xong(svg, at, ra);
};
/* Trục thời gian dọc (mũi tên ở dưới: thời gian đi xuống): mỗi mốc một vạch ngang cắt trục, “(k)” bên trái, chữ chỉ thời gian bên phải. Trả về các mốc
   theo thứ tự thời gian: [{ so: "(k)", nhan }]. */
const docTrucDoc = (svg, at) => {
  const T = texts(svg), L = doan(svg), tr = mot(L.filter((l) => l.x1 === l.x2), at + ": trục dọc"), mui = diem(mot(tags(svg, "polygon"), at + ": mũi tên của trục").points);
  assert.ok(Math.max(...mui.map((p) => p[1])) > tr.y2 && mui.some((p) => p[0] === tr.x1), at + ": mũi tên ở đầu dưới của trục");
  const ra = L.filter((l) => l.y1 === l.y2).sort((a, b) => a.y1 - b.y1).map((l) => { assert.ok(l.x1 < tr.x1 && l.x2 > tr.x1, at + ": vạch cắt trục"); const h = T.filter((t) => Math.abs(t.y - 5 - l.y1) < 0.11);
    return { so: mot(h.filter((t) => t.anchor === "end" && t.x < l.x1), at + ": số bên trái vạch").t, nhan: mot(h.filter((t) => t.anchor === "start" && t.x > l.x2), at + ": chữ bên phải vạch").t }; });
  assert.equal(T.length, 2 * ra.length, at + ": mọi chữ là nhãn của một vạch"); return xong(svg, at, ra);
};
/* Biểu đồ cột nhiều dãy: số ở đầu trái mỗi đường lưới; mỗi cột một số ngay trên đỉnh; ô chú giải ở dưới cùng màu cột, tên bên phải; năm ở dưới nhóm
   cột. Trả về { năm: { tên dãy: giá trị } }. */
const docCot = (svg, donVi, at) => {
  const T = texts(svg), lu = doan(svg, (l) => l.stroke === "line"), day = Math.max(...lu.map((l) => l.y1)), x0 = Math.min(...lu.map((l) => l.x1));
  const f = thang(lu.map((l) => [l.y1, val(mot(T.filter((t) => t.anchor === "end" && t.x < x0 && Math.abs(t.y - 5 - l.y1) < 0.11), at + ": số của đường lưới").t)]), at + ": trục số");
  assert.ok(Math.abs(f(day)) < 1e-9 && T.some((t) => t.t === donVi && t.y < Math.min(...lu.map((l) => l.y1))), at + ": số 0 ở đường đáy, trục ghi đơn vị");
  const hcn = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill })), cg = hcn.filter((r) => r.y > day).map((r) => ({ fill: r.fill, ten: mot(T.filter((t) => t.anchor === "start" && t.x > r.x + r.w && t.x < r.x + r.w + 12 && t.y > r.y && t.y <= r.y + r.h), at + ": tên ở chú giải").t }));
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, at + ": mỗi dãy một màu");
  const nam = T.filter((t) => /^\d{4}$/.test(t.t) && t.y > day), ra = {};
  hcn.filter((r) => r.y <= day).forEach((r) => { const cx = r.x + r.w / 2, v = val(mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - cx) < 0.11 && Math.abs(t.y - (r.y - 6)) < 0.11), at + ": số ngay trên đỉnh cột").t);
    assert.ok(Math.abs(r.y + r.h - day) < 0.11 && Math.abs(f(r.y) - v) <= 0.06 * f.moi, at + ": số " + v + " khớp bề cao cột"); const n = [...nam].sort((a, b) => Math.abs(a.x - cx) - Math.abs(b.x - cx))[0].t, d = mot(cg.filter((c) => c.fill === r.fill), at + ": màu cột có trong chú giải").ten;
    ra[n] = ra[n] || {}; assert.ok(!(d in ra[n]), at + ": mỗi năm một cột của mỗi dãy"); ra[n][d] = v; });
  Object.values(ra).forEach((g) => assert.deepEqual(Object.keys(g).sort(), cg.map((c) => c.ten).sort(), at + ": năm nào cũng đủ các dãy")); return xong(svg, at, ra);
};
/* Đai khí áp ở bán cầu Bắc: bốn dải ngang, tên ở giữa, vĩ độ bên trái, từ cực (trên) xuống Xích đạo; giữa hai dải kề nhau có hai mũi tên và một số
   “(k)”. Trả về { "(k)": { tu, den } } (tên dải); gió phải đi từ dải áp cao sang dải áp thấp và lệch về bên phải hướng đi. */
const docDaiKhiAp = (svg, at) => {
  const T = texts(svg), D = tags(svg, "rect").map((r) => { const y = +r.y, h = +r.height, trong = T.filter((t) => t.y > y && t.y < y + h); return { y, h, ten: mot(trong.filter((t) => t.anchor === "middle" && t.x > +r.x), at + ": tên dải").t, vi: parseInt(mot(trong.filter((t) => t.anchor === "end" && t.x < +r.x), at + ": vĩ độ").t, 10) }; }).sort((a, b) => a.y - b.y);
  assert.deepEqual(D.map((d) => d.vi), [90, 60, 30, 0], at + ": bốn dải từ cực đến Xích đạo"); D.forEach((d, i) => assert.ok(/^Áp (cao|thấp) /.test(d.ten) && (!i || d.ten.slice(3, 6) !== D[i - 1].ten.slice(3, 6)), at + ": áp cao, áp thấp xen kẽ"));
  const M = muiTen(svg).filter((m) => m.goc[0] < 281), ra = {};
  T.filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => {
    const i = D.findIndex((d) => d.y > t.y), [bac, nam] = [D[i - 1], D[i]], g = M.filter((m) => Math.min(m.goc[1], m.dinh[1]) > bac.y + bac.h - 1 && Math.max(m.goc[1], m.dinh[1]) < nam.y + 1); assert.equal(g.length, 2, at + ": mỗi loại gió hai mũi tên");
    const xuong = g[0].dinh[1] > g[0].goc[1]; g.forEach((m) => { assert.equal(m.dinh[1] > m.goc[1], xuong, at + ": hai mũi tên cùng chiều"); assert.equal(m.dinh[0] < m.goc[0], xuong, at + ": gió ở bán cầu Bắc lệch về bên phải"); });
    const [tu, den] = xuong ? [bac, nam] : [nam, bac]; assert.ok(tu.ten.startsWith("Áp cao") && den.ten.startsWith("Áp thấp"), at + ": gió đi từ áp cao tới áp thấp"); ra[t.t] = { tu: tu.ten, den: den.ten };
  });
  return xong(svg, at, ra);
};
/* Lát cắt địa hình: đường lưới ngang có số độ cao (m) bên trái; đa giác tô là sườn núi; mỗi điểm một chấm nằm trên đường viền, tên ngay trên. */
const docLatCat = (svg, at) => {
  const T = texts(svg), lu = doan(svg, (l) => l.stroke === "line"), f = thang(lu.map((l) => [l.y1, val(mot(T.filter((t) => t.anchor === "end" && t.x < l.x1 && Math.abs(t.y - 5 - l.y1) < 0.11), at + ": số của đường lưới").t)]), at + ": trục độ cao");
  assert.ok(T.some((t) => t.t === "Độ cao (m)"), at + ": trục ghi đơn vị"); const P = diem(mot(tags(svg, "polygon"), at + ": đường viền sườn núi").points), ra = {};
  tags(svg, "circle").forEach((c) => { const p = [+c.cx, +c.cy]; assert.ok(P.some((q) => kc(p, q) < 0.11), at + ": điểm nằm trên sườn núi"); ra[mot(T.filter((t) => t.b && Math.abs(t.x - p[0]) < 9 && p[1] - t.y > 0 && p[1] - t.y < 14), at + ": tên điểm").t] = Math.round(f(p[1])); });
  return xong(svg, at, ra);
};
/* Biểu đồ nhiệt độ, lượng mưa (khuôn của tests/lsdl-gdcd6-gk2.js): đường lưới có số mm bên trái, số °C bên phải; cột tô acc-soft là lượng mưa, chấm màu
   bad nối bằng đường gấp khúc là nhiệt độ. Trả về { mua, nhiet } từ tháng 1 đến tháng 12. */
const docNhietMua = (svg, at) => {
  const T = texts(svg), lu = doan(svg, (l) => l.stroke === "line"), day = Math.max(...lu.map((l) => l.y1)), so_ = (phia) => lu.map((l) => [l.y1, val(mot(T.filter((t) => Math.abs(t.y - 5 - l.y1) < 0.11 && (phia ? t.x > l.x2 : t.anchor === "end" && t.x < l.x1)), at + ": số ở đầu đường lưới").t)]);
  const fm = thang(so_(0), at + ": trục lượng mưa"), ft = thang(so_(1), at + ": trục nhiệt độ"); assert.ok(fm(day) === 0 && ft(day) === 0 && ["Lượng mưa (mm)", "Nhiệt độ (°C)"].every((c) => T.some((t) => t.t === c)), at + ": số 0 ở đáy, chú giải ghi đơn vị");
  const dau = Math.min(...lu.map((l) => l.y1)); assert.ok(T.some((t) => t.t === "mm" && t.anchor === "end" && t.x < lu[0].x1 && t.y < dau) && T.some((t) => t.t === "°C" && t.x > lu[0].x2 && t.y < dau), at + ": đầu mỗi trục ghi đơn vị");
  const th = T.filter((t) => /^\d+$/.test(t.t) && t.anchor === "middle" && t.y > day); assert.deepEqual(th.map((t) => +t.t), Array.from({ length: 12 }, (_, i) => i + 1), at + ": tháng 1–12 dưới đáy");
  const cua = (x) => +mot(th.filter((t) => Math.abs(t.x - x) < 0.6), at + ": cột, chấm đứng thẳng trên số tháng").t - 1, mua = Array(12).fill(null), nhiet = Array(12).fill(null);
  tags(svg, "rect").filter((r) => Math.abs(+r.y + +r.height - day) < 0.11).forEach((r) => { mua[cua(+r.x + +r.width / 2)] = Math.round(fm(+r.y) * 100) / 100; });
  const ch = tags(svg, "circle").filter((c) => +c.cy > Math.min(...lu.map((l) => l.y1)) - 1); ch.forEach((c) => { nhiet[cua(+c.cx)] = Math.round(ft(+c.cy) * 100) / 100; });
  assert.ok(mua.concat(nhiet).every((v) => v !== null), at + ": đủ 12 cột, 12 chấm"); assert.deepEqual(diem(mot(tags(svg, "polyline"), at + ": đường nhiệt độ").points), ch.map((c) => [+c.cx, +c.cy]), at + ": đường nối đúng các chấm"); return xong(svg, at, { mua, nhiet });
};
/* Hai mảng kiến tạo: “Mảng 1” bên trái, “Mảng 2” bên phải, “(X)” ở giữa; hai mũi tên ở trên: ra xa (X) là tách rời, vào (X) là xô vào nhau. */
const docHaiMang = (svg, at) => {
  const T = texts(svg), x = (t) => mot(T.filter((k) => k.t === t), at + ": chữ " + t).x, g = x("(X)"), M = muiTen(svg).sort((a, b) => a.goc[0] - b.goc[0]); assert.ok(x("Mảng 1") < g && g < x("Mảng 2") && M.length === 2, at + ": hai mảng ở hai bên (X), hai mũi tên");
  const xa = M.map((m) => Math.abs(m.dinh[0] - g) > Math.abs(m.goc[0] - g)); assert.ok(M[0].goc[0] < g && M[1].goc[0] > g && xa[0] === xa[1], at + ": mỗi mảng một mũi tên, cùng ra hay cùng vào"); return xong(svg, at, xa[0] ? "tách rời" : "xô vào nhau");
};
/* Khối đất đá giữa hai đường đứt gãy: ba khối (đa giác bốn đỉnh), hai nét màu bad là đường đứt gãy; “(X)” nằm trong khối giữa. Mặt trên của khối giữa thấp hơn
   hai khối bên là sụt xuống, cao hơn là trồi lên; các lớp đất đá của khối giữa lệch đúng bấy nhiêu. */
const docKhoi = (svg, at) => {
  const T = texts(svg), K = tags(svg, "polygon").map((p) => diem(p.points)).filter((P) => P.length === 4).map((P) => ({ x: sum(P.map((p) => p[0])) / 4, tren: Math.min(...P.map((p) => p[1])) })).sort((a, b) => a.x - b.x);
  assert.equal(K.length, 3, at + ": ba khối"); assert.equal(K[0].tren, K[2].tren, at + ": hai khối bên cao bằng nhau"); assert.equal(doan(svg, (l) => l.stroke === "bad").length, 2, at + ": hai đường đứt gãy");
  const X = mot(T.filter((t) => t.t === "(X)"), at + ": chữ (X)"), lech = K[1].tren - K[0].tren, lop = doan(svg, (l) => l.stroke === "muted"), ben = lop.filter((l) => l.x1 < 11).map((l) => l.y1), giua = lop.filter((l) => l.x1 > 11 && l.x2 < 309).map((l) => l.y1);
  assert.ok(Math.abs(X.x - K[1].x) < 1 && X.y > K[1].tren, at + ": (X) nằm trong khối giữa"); assert.deepEqual(giua, ben.map((y) => y + lech), at + ": các lớp ở khối giữa lệch như mặt trên");
  return xong(svg, at, lech > 0 ? "sụt xuống" : "trồi lên");
};
/* Mặt Trời, Mặt Trăng, Trái Đất: ba hình tròn, tên ở dưới; tâm ba hình cùng nằm trên nét đứt là thẳng hàng. */
const docBaThienThe = (svg, at) => {
  const T = texts(svg), C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], ten: mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - +c.cx) < 0.11), at + ": tên của mỗi hình tròn").t })); assert.deepEqual(C.map((c) => c.ten).sort(), ["Mặt Trăng", "Mặt Trời", "Trái Đất"].sort(), at + ": ba thiên thể");
  const [a, b, c] = C.map((x) => x.p), lech = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / kc(a, c); return xong(svg, at, { thang: lech < 0.5, thu_tu: C.sort((x, y) => x.p[0] - y.p[0]).map((x) => x.ten) });
};
/* Bảng kẻ ô: các đường ngang, dọc chia khung; mỗi ô một hay nhiều dòng chữ. Trả về mảng hàng, mỗi hàng là mảng chữ (các dòng nối bằng khoảng trắng). */
const docBang = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung bảng"), L = doan(svg), Y = [+k.y, ...L.filter((l) => l.y1 === l.y2).map((l) => l.y1), +k.y + +k.height].sort((a, b) => a - b), X = [+k.x, ...L.filter((l) => l.x1 === l.x2).map((l) => l.x1), +k.x + +k.width].sort((a, b) => a - b), T = texts(svg);
  const o = (t) => { const h = hopChu(t), i = Y.findIndex((y) => y > t.y) - 1, j = X.findIndex((x) => x > t.x) - 1; assert.ok(h[0] >= X[j] - 0.5 && h[2] <= X[j + 1] + 0.5, at + ": chữ “" + t.t + "” nằm trong ô"); return [i, j]; };
  const ra = Y.slice(1).map(() => X.slice(1).map(() => [])); T.forEach((t) => { const [i, j] = o(t); ra[i][j].push(t); });
  assert.ok(ra.every((h) => h.every((c) => c.length)), at + ": ô nào cũng có chữ"); return xong(svg, at, ra.map((h) => h.map((c) => c.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "))));
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: ls1, ls2, lsr (Lịch sử Đề 1, Đề 2, câu riêng), dl1, dl2, dlr (Địa lí); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const tuBang = (bang, s) => { const k = Object.keys(bang).filter((x) => bang[x].test(s)); assert.equal(k.length, 1, "đề ứng với đúng một mục của bảng: " + k); return k[0]; };
const luaChon = (q, chu_) => mot(q.o.filter((o) => o.toLowerCase() === String(chu_).toLowerCase()), "lựa chọn “" + chu_ + "”");
// xét từng lựa chọn bằng số đọc được: luat là các cặp [mẫu chữ, hàm trả đúng hay sai]; mỗi lựa chọn hợp đúng một mẫu, đúng một lựa chọn đúng
const xet = (q, luat) => mot(q.o.filter((o) => { const [, f] = mot(luat.filter(([r]) => r.test(o)), "mẫu xét “" + o + "”"); return f(r_(o, luat)); }), "lựa chọn đúng");
const r_ = (o, luat) => luat.map(([r]) => r.exec(o)).find(Boolean);
const nguoi = (q) => { const t = tuBang(NGUOI, q.q); return luaChon(q, t); };
const theoThoiGian = (q) => { q.o.forEach((o) => coX(q, suKien(o)[2])); assert.equal(new Set(q.o.map((o) => suKien(o)[1])).size, q.o.length, "mỗi sự kiện một thời điểm"); return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]); };
const theoBuoc = (q, B) => { const vt = (o) => B.findIndex((r) => (r instanceof RegExp ? r : r[0]).test(o)); assert.deepEqual([...q.o].map(vt).sort((a, b) => a - b), B.map((_, i) => i), "mỗi ô một bước của bảng"); return [...q.o].sort((a, b) => vt(a) - vt(b)); };
// giờ: số giờ (kể cả sang ngày khác) → [giờ trong ngày, số ngày lệch]
const gio = (h) => [((h % 24) + 24) % 24, Math.floor(h / 24)];
// độ dài ngày (giờ) ở vĩ độ v khi xích vĩ của Mặt Trời là d (độ; bắc dương)
const doDaiNgay = (v, d) => { const r = Math.PI / 180, c = -Math.tan(v * r) * Math.tan(d * r); return c >= 1 ? 0 : c <= -1 ? 24 : (24 / Math.PI) * Math.acos(c); };
const viDo = (s) => { const m = /(\d+)°([BN])/.exec(s); return m ? (m[2] === "B" ? 1 : -1) * +m[1] : /Xích đạo/.test(s) ? 0 : assert.fail("không thấy vĩ độ trong: " + s); };
// kiểu khí hậu của bốn lựa chọn, xét bằng nhiệt độ và lượng mưa từng tháng (bán cầu Bắc; ngưỡng theo mô tả các kiểu khí hậu ở Hình 10.2)
const KIEU_KH = {
  "Ôn đới hải dương": (h) => h.min > 0 && h.max < 20 && h.max - h.min < 16 && h.mua.every((v) => v >= 50),
  "Ôn đới lục địa": (h) => h.min < 0 && h.max - h.min > 20,
  "Nhiệt đới gió mùa": (h) => h.min >= 13 && h.max >= 25 && Math.max(...h.mua) >= 5 * Math.min(...h.mua),
  "Cận nhiệt địa trung hải": (h) => h.max >= 20 && h.min > 3 && h.mua.slice(5, 8).every((v) => v < 40) && sum(h.mua.slice(5, 8)) * 3 < sum([0, 1, 11].map((i) => h.mua[i]))
};
const CHECKS = [
  // ---- Lịch sử, Đề 1 ----
  { id: "ls1", has: "Nhóm của Hà muốn viết bài về lịch sử nghề gốm", right: (q) => theoBuoc(q, SUU_TAM) },
  { id: "ls1", has: "Cư dân nào đã dựa vào chữ viết Ai Cập", right: nguoi },
  { id: "ls1", has: "Hình vẽ thời gian tồn tại của bốn nền văn minh lớn", right: (q) => { const h = docNienDai(q.svg, "thanh niên đại"); assert.deepEqual(Object.keys(h).sort(), Object.keys(NIEN_DAI).sort());
    Object.entries(NIEN_DAI).forEach(([t, v]) => v.forEach((y, i) => assert.ok(Math.abs(h[t][i] - y) < 5, "thanh " + t + " từ " + v.join(" đến ") + ", đọc được " + h[t].map(Math.round)))); assert.ok(h["Ấn Độ"][1] > 1800 && h["Trung Hoa"][1] > 1800); coX(q, "thêm hơn 1 800 năm");
    return xet(q, [[/^Ấn Độ, Trung Hoa kéo dài nhiều thế kỉ sau mốc CN$/, () => ["Ấn Độ", "Trung Hoa"].every((t) => h[t][1] > 300)], [/^Trung Hoa hình thành sớm hơn Ai Cập và Lưỡng Hà$/, () => ["Ai Cập", "Lưỡng Hà"].every((t) => h["Trung Hoa"][0] < h[t][0])],
      [/^Ai Cập cổ đại tồn tại đến tận thế kỉ XIX$/, () => h["Ai Cập"][1] > 1800], [/^Lưỡng Hà cổ đại là nền văn minh kết thúc muộn nhất/, () => Object.values(h).every((v) => v[1] <= h["Lưỡng Hà"][1])]]); } },
  { id: "ls1", has: "Khi tính số π", right: (q) => { const [p] = so(q.q, "gần bằng #)"); assert.ok(Math.abs(p - Math.PI) < 1e-8); const xa = Object.entries(PI).map(([t, v]) => { assert.ok(q.q.includes(v + (t === "Trung Hoa" ? "." : ";")) && new RegExp("người " + t + "[^;.]*" + v).test(q.q), t + " tính được " + v); return [t, Math.abs(val(v) - Math.PI)]; }).sort((a, b) => a[1] - b[1]);
    const lech = Object.fromEntries(xa); assert.ok(Math.abs(lech["Ai Cập"] - 0.02) < 0.005 && lech["Ấn Độ"] < 0.00001 && lech["Ấn Độ"] > 0.000005 && lech["Trung Hoa"] < 1e-7); return luaChon(q, `Người ${xa[0][0]} tính sát nhất, rồi đến người ${xa[1][0]}`); } },
  { id: "ls1", has: "Nam viết chú thích cho ba bức ảnh", right: (q) => { const c = [...q.q.matchAll(/\((\d)\) ([^,(.]+)/g)].map((m) => [m[1], mot(Object.keys(CONG_DUNG).filter((k) => m[2].includes(k)), "công trình")]), nhom = (d) => c.filter((x) => CONG_DUNG[x[1]] === d).map((x) => "(" + x[0] + ")").join(" và ");
    assert.equal(c.length, 3); return luaChon(q, nhom("là nơi an táng") + " là nơi an táng, " + nhom("để phòng thủ") + " để phòng thủ"); } },
  { id: "ls1", has: "Loại chữ nào do người La Mã xây dựng", right: nguoi },
  { id: "ls1", has: "Thầy thuốc Hy Lạp cổ đại nào", right: nguoi },
  { id: "ls1", has: "Theo cách tính của người La Mã, mỗi năm dài 365 và 1/4 ngày", right: (q) => { const [n_] = so(q.q, "thì sau # năm"); assert.ok(/chỉ tính tròn 365 ngày/.test(q.q)); return n_ / 4; } },
  { id: "ls1", has: "Máy hơi nước, nguồn động lực mới", right: nguoi },
  { id: "ls1", has: "biểu đồ sản lượng thép", right: (q) => { const h = docCot(q.svg, "Triệu tấn", "cột thép"), n8 = h[1880], n0 = h[1900], ten3 = Object.keys(n8), nhat = (g) => ten3.reduce((a, b) => (g[b] > g[a] ? b : a)), cuoi = (g) => ten3.reduce((a, b) => (g[b] < g[a] ? b : a)), tang = (t) => n0[t] / n8[t];
    assert.deepEqual(h, THEP, "số liệu khớp bảng của sách"); coX(q, "Anh dẫn đầu với " + vn(n8["Anh"]), "Mỹ đạt " + vn(n0["Mỹ"]), "Đức (" + vn(n0["Đức"]) + ")", "Anh (" + vn(n0["Anh"]) + ")", "Anh gấp khoảng " + vn(tang("Anh"), 1) + " lần", "Mỹ gấp " + vn(tang("Mỹ"), 2) + " lần", "Đức gấp hơn 9 lần"); assert.ok(tang("Đức") > 9 && tang("Đức") < 9.5);
    return xet(q, [[/^Năm 1900, (Mỹ) sản xuất nhiều thép nhất trong ba nước$/, (m) => nhat(n0) === m[1]], [/^Cả hai năm, nước (Anh) đều đứng đầu ba nước$/, (m) => nhat(n8) === m[1] && nhat(n0) === m[1]], [/^Cả hai năm, nước (Đức) đều đứng cuối ba nước$/, (m) => cuoi(n8) === m[1] && cuoi(n0) === m[1]],
      [/^Từ năm 1880 đến năm 1900, thép của (Anh) tăng nhanh nhất$/, (m) => ten3.every((t) => tang(t) <= tang(m[1]))]]); } },
  { id: "ls1", has: "Đọc đoạn kể về một xưởng dệt ở Anh", right: (q) => { const [a, b] = so(q.q, "mở cửa từ # giờ sáng đến # giờ tối"), [k] = so(q.o[0], "Xưởng hoạt động # giờ mỗi ngày"); coX(q, `từ ${a} giờ đến ${b + 12} giờ là ${b + 12 - a} giờ`); return [k === b + 12 - a, null, null, null]; } },
  { id: "ls1", has: "Trục thời gian ghi lúc bắt đầu của bốn cuộc cách mạng công nghiệp", right: (q) => { const h = docTrucDoc(q.svg, "trục bốn cuộc cách mạng"); assert.deepEqual(h.map((x) => x.nhan), CMCN.map((c) => c.nhan)); assert.deepEqual(h.map((x) => x.so), ["(1)", "(2)", "(3)", "(4)"]);
    const c = mot(CMCN.filter((k) => ["in 3D", "dữ liệu lớn"].every((t) => q.q.includes(t) && k.co.includes(t))), "cuộc cách mạng có in 3D, dữ liệu lớn"); coX(q, "thế kỉ XXI"); return luaChon(q, h.find((x) => x.nhan === c.nhan).so); } },
  { id: "ls1", has: "Máy móc càng thông minh thì con người càng thất nghiệp", essay: (q) => coThang(q, "a) ", "b) ", "c) ") },
  // ---- Lịch sử, Đề 2 ----
  { id: "ls2", has: "Nhóm nào sau đây gồm toàn di sản văn hoá phi vật thể", right: (q) => { const loai = (o) => o.toLowerCase().split(", ").map((t) => mot(Object.keys(DI_SAN).filter((k) => DI_SAN[k].includes(t)), "loại của " + t)); return mot(q.o.filter((o) => loai(o).every((l) => l === "phi vật thể")), "nhóm toàn di sản phi vật thể"); } },
  { id: "ls2", has: "Một làng cổ đón", right: (q) => { const [l] = so(q.q, "đón # lượt khách"), [v] = so(q.q, "mỗi lượt khách mua một vé # đồng"), [p] = so(q.q, "Làng dành #% tiền vé"), T = l * v / 1e6, sua = T * p / 100;
    coX(q, vn(l) + " × " + vn(v) + " = " + vn(l * v), "các hộ được " + vn(T - sua) + " triệu đồng"); return xet(q, [[/^Du lịch góp (\d+) triệu đồng cho việc tu sửa nhà cổ$/, (m) => +m[1] === sua], [/^Các hộ đón khách được chia (\d+) triệu đồng$/, (m) => +m[1] === T - sua], [/^Toàn bộ tiền vé đều dùng để tu sửa nhà cổ$/, () => T === sua], [/^Du lịch không đóng góp gì/, () => sua === 0]]); } },
  { id: "ls2", has: "Lược đồ vẽ lưới kinh tuyến, vĩ tuyến", right: (q) => { const h = docLuocDo(q.svg, "lược đồ bốn nền văn minh"), VUNG = { "Ai Cập": [[25, 35], [22, 32]], "Lưỡng Hà": [[42, 48], [30, 36]], "Ấn Độ": [[67, 90], [20, 33]], "Trung Hoa": [[103, 121], [27, 41]] };
    const la = Object.fromEntries(Object.entries(h).map(([k, p]) => { assert.ok(p.song < 6, k + " ở gần một con sông lớn: " + p.song); return [k, mot(Object.keys(VUNG).filter((t) => p.kinh >= VUNG[t][0][0] && p.kinh <= VUNG[t][0][1] && p.vi >= VUNG[t][1][0] && p.vi <= VUNG[t][1][1]), "nơi của " + k)]; }));
    assert.deepEqual(Object.keys(la), ["(1)", "(2)", "(3)", "(4)"]); assert.equal(new Set(Object.values(la)).size, 4); coX(q, "Vị trí (1) là " + la["(1)"], "(3) là " + la["(3)"], "(4) là " + la["(4)"]); return luaChon(q, la[/Vị trí (\(\d\)) là nền văn minh nào/.exec(q.q)[1]]); } },
  { id: "ls2", has: "bốn phát minh lớn về kĩ thuật của người Trung Hoa", right: (q) => { PHAT_MINH_TQ.forEach((p) => coX(q, p === "la bàn" ? "La bàn" : p)); return mot(q.o.filter((o) => PHAT_MINH_TQ.includes(o.toLowerCase())), "phát minh của người Trung Hoa"); } },
  { id: "ls2", has: "Trường học A-ten", right: nguoi },
  { id: "ls2", has: "I-li-át", right: nguoi },
  { id: "ls2", has: "Hãy xếp bốn sự kiện của văn minh phương Tây", right: theoThoiGian },
  { id: "ls2", has: "Chiếc điện thoại đầu tiên", right: nguoi },
  { id: "ls2", has: "Bốn thành tựu dưới đây đều ra đời trong Cách mạng công nghiệp lần thứ hai", right: (q) => { q.o.forEach((o) => assert.ok(suKien(o)[1] >= CMCN[1].tu && suKien(o)[1] < 1914, o + " thuộc cách mạng lần thứ hai")); return theoThoiGian(q); } },
  { id: "ls2", has: "Máy kéo sợi Gien-ni có", right: (q) => { const [c] = so(q.q, "Gien-ni có # cọc suốt, mỗi cọc kéo một sợi"), [s] = so(q.q, "kéo cùng lúc # sợi"); coX(q, vn(s) + " : " + vn(c) + " = " + vn(s / c)); assert.ok(Number.isInteger(s / c)); return s - s / c; } },
  { id: "ls2", has: "so sánh Cách mạng công nghiệp lần thứ nhất với Cách mạng công nghiệp lần thứ ba", essay: (q) => { coThang(q, "máy hơi nước", "máy tính điện tử", "internet"); assert.ok(CMCN[0].co.includes("máy hơi nước") && CMCN[2].co.includes("máy tính điện tử") && CMCN[2].co.includes("internet")); } },
  // ---- Lịch sử, câu riêng ----
  { id: "lsr", has: "Hin-đu giáo ở Ấn Độ hình thành", right: nguoi },
  { id: "lsr", has: "World Wide Web", right: nguoi },
  { id: "lsr", has: "Nhà du hành nào bước xuống bề mặt Mặt Trăng", right: nguoi },
  { id: "lsr", has: "Một xưởng may lắp máy cắt vải tự động", right: (q) => { const [a, b] = so(q.q, "giảm từ # xuống còn # người"), [hoc] = so(q.q, "# người được học"), [k] = so(q.o[0], "gấp # lần trước"), [tim] = so(q.o[1], "Có # người phải tìm việc khác"); assert.ok(/lượng vải cắt được tăng gấp đôi/.test(q.q)); const g = 2 / (b / a); coX(q, "gấp " + vn(g) + " lần", `${a} − ${b} − ${hoc} = ${a - b - hoc}`); return [k === g, tim === a - b - hoc, null, null]; } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "đường mòn từ trạm kiểm lâm đến thác nước", right: (q) => { const [m] = so(q.q, "tỉ lệ 1 : #"), [d] = so(q.q, "dài # cm"), [v] = so(q.q, "tốc độ trung bình # km/h"), km = d * m / 1e5; coX(q, vn(d) + " × " + vn(m) + " = " + vn(d * m), "= " + vn(km) + " (km)"); return km / v * 60; } },
  { id: "dl1", has: "Ngày 22 – 6, ban ngày ở nơi nào sau đây dài nhất", right: (q) => q.o.reduce((a, b) => (doDaiNgay(viDo(b), 23.44) > doDaiNgay(viDo(a), 23.44) ? b : a)) },
  { id: "dl1", has: "Một máy bay rời Hà Nội", right: (q) => { const [z1, h] = so(q.q, "Hà Nội (múi giờ số #) lúc # giờ sáng"), [bay, z2] = so(q.q, "bay # giờ thì tới Pa-ri (múi giờ số #)"); const [g, ng] = gio(h + bay + z2 - z1); assert.equal(ng, 0, "cùng ngày"); coX(q, `${h} + ${bay} = ${h + bay}`, `${z1} − ${z2} = ${z1 - z2}`); return g; } },
  { id: "dl1", has: "Hình vẽ các đai khí áp ở bán cầu Bắc", right: (q) => { const h = docDaiKhiAp(q.svg, "đai khí áp"), k = /số (\(\d\)) là gió nào/.exec(q.q)[1], den = Object.values(h).map((g) => g.den); assert.deepEqual(Object.keys(h).sort(), ["(1)", "(2)", "(3)"]); assert.equal(den.filter((t) => t === "Áp thấp ôn đới").length, 2);
    return luaChon(q, mot(Object.keys(GIO).filter((g) => h[k].tu.toLowerCase().includes(GIO[g][0].replace("ở ", "").toLowerCase()) && h[k].den.toLowerCase().includes(GIO[g][1].toLowerCase())), "loại gió " + k)); } },
  { id: "dl1", has: "Lát cắt địa hình cho biết độ cao của điểm A ở sườn núi và điểm B ở đỉnh núi", right: (q) => { const h = docLatCat(q.svg, "lát cắt"), [t] = so(q.q, "ở A đang là #°C"), [m, g] = so(q.q, "Lên cao # m, nhiệt độ không khí giảm #°C"), d = h.B - h.A; coX(q, "A cao " + vn(h.A) + " m, B cao " + vn(h.B) + " m", vn(d) + " : " + vn(m) + " × " + vn(g) + " = " + vn(d / m * g)); return t - d / m * g; } },
  { id: "dl1", has: "K thuộc kiểu khí hậu nào", right: (q) => { const h = docNhietMua(q.svg, "biểu đồ K"), d = { min: Math.min(...h.nhiet), max: Math.max(...h.nhiet), mua: h.mua }; assert.deepEqual([...q.o].sort(), Object.keys(KIEU_KH).sort(), "mỗi lựa chọn là một kiểu khí hậu của bảng"); return luaChon(q, mot(Object.keys(KIEU_KH).filter((k) => KIEU_KH[k](d)), "kiểu khí hậu của K")); } },
  { id: "dl1", has: "Mặt Trời, Mặt Trăng và Trái Đất ở vị trí như hình vẽ", right: (q) => { const h = docBaThienThe(q.svg, "ba thiên thể"); assert.ok(h.thang, "ba thiên thể thẳng hàng"); coX(q, "thẳng hàng", "triều cường"); return luaChon(q, h.thang ? "Mực nước lên, xuống chênh nhau nhiều" : "Mực nước lên, xuống chênh nhau rất ít"); } },
  { id: "dl1", has: "Một tỉnh ven biển có bãi tắm đẹp", essay: (q) => { ["bãi tắm đẹp", "nhiều cá tôm", "gió mạnh"].forEach((t) => { assert.ok(q.q.includes(t)); coThang(q, t[0].toUpperCase() + t.slice(1)); }); coThang(q, "du lịch", "điện gió", "có hạn"); } },
  { id: "dl1", has: "Một giống hoa ưa đất chua", right: (q) => { const [p] = so(q.q, "pH dưới #"), [t1, t2] = so(q.q, "từ #°C đến #°C"), [r] = so(q.q, "lượng mưa trên # mm/năm"), [dau, ...h] = docBang(q.svg, "bảng bốn nơi"); assert.deepEqual(dau, ["Nơi", "pH của đất", "Nhiệt độ trung bình năm (°C)", "Lượng mưa (mm/năm)"]);
    const hop = h.map(([n_, a, b, c]) => ({ n_, ph: val(a), t: val(b), m: val(c) })), ok = (x) => [x.ph < p, x.t >= t1 && x.t <= t2, x.m > r]; hop.forEach((x) => assert.ok(ok(x).filter(Boolean).length >= 2, x.n_ + " hợp ít nhất hai điều kiện")); return luaChon(q, "Nơi " + mot(hop.filter((x) => ok(x).every(Boolean)), "nơi đủ ba điều kiện").n_); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "Trên bản đồ dân cư của một tỉnh", right: (q) => { const [c] = so(q.q, "mỗi chấm ứng với # người"), [a] = so(q.q, "đồng bằng có # chấm"), [b] = so(q.q, "vùng núi có # chấm"); assert.ok(/bao nhiêu nghìn người/.test(q.q)); coX(q, vn(a - b) + " × " + vn(c) + " = " + vn((a - b) * c)); return (a - b) * c / 1000; } },
  { id: "dl2", has: "giờ địa phương (giờ mặt trời) chênh nhau", right: (q) => { const [ph] = so(q.q, "chênh nhau # phút"), [a] = so(q.q, "Thành phố A ở #°Đ"), [b] = so(q.q, "thành phố B ở #°Đ"); assert.equal(ph, 24 * 60 / 360, "1° ứng với 4 phút"); assert.ok(b > a, "B ở phía đông, giờ sớm hơn"); return (b - a) * ph; } },
  { id: "dl2", has: "Hình vẽ hai mảng kiến tạo dưới đáy đại dương", right: (q) => { assert.equal(docHaiMang(q.svg, "hai mảng"), "tách rời"); return luaChon(q, "sống núi ngầm dọc theo vết nứt"); } },
  { id: "dl2", has: "Hai mảng kiến tạo tách xa nhau với tốc độ", right: (q) => { const [v] = so(q.q, "trung bình # cm mỗi năm"), [t] = so(q.q, "sau # triệu năm"); coX(q, vn(v) + " × " + vn(t * 1e6) + " = " + vn(v * t * 1e6)); return v * t * 1e6 / 1e5; } },
  { id: "dl2", has: "Gió Mậu dịch thổi từ đâu đến đâu", right: (q) => mot(q.o.filter((o) => { const [a, b] = o.split(" về "); return a.includes(GIO["Gió Mậu dịch"][0]) && b === GIO["Gió Mậu dịch"][1]; }), "nơi đi, nơi đến của gió Mậu dịch") },
  { id: "dl2", has: "thuyền buồm thường ra khơi lúc gần sáng", right: (q) => { const theo = { "gió đất": "từ đất ra biển", "gió biển": "từ biển vào đất" }, luc = { dem: "gió đất", ngay: "gió biển" }; assert.ok(/ra khơi lúc gần sáng và về bến vào buổi chiều/.test(q.q) && theo[luc.dem] === "từ đất ra biển"); return luaChon(q, `Đi nhờ ${luc.dem}, về nhờ ${luc.ngay}`); } },
  { id: "dl2", has: "Lượng mưa trung bình (mm) của từng tháng ở trạm S", right: (q) => { const m = /là: ([\d, ]+) \(/.exec(q.q)[1].split(", ").map(Number), [a, b] = so(q.q, "từ tháng # đến hết tháng #"), mua = sum(m.slice(a - 1, b)), ca = sum(m); assert.equal(m.length, 12); coX(q, vn(ca) + " mm", "= " + vn(mua) + " (mm)", vn(mua) + " : " + vn(ca) + " × 100 = " + vn(mua / ca * 100)); return mua / ca * 100; } },
  { id: "dl2", has: "Sông A và sông B dài gần bằng nhau", essay: (q) => coThang(q, "Sông A có lũ lên nhanh", "Độ dốc", "Rừng và hồ", "Phụ lưu") },
  { id: "dl2", has: "rừng lá kim bắt đầu mọc từ nơi có nhiệt độ trung bình năm", right: (q) => { const [t] = so(q.q, "nhiệt độ trung bình năm #°C"), [h] = so(q.q, "chân núi (độ cao # m)"), [t0, m, g] = so(q.q, "trung bình năm là #°C; lên cao # m, nhiệt độ giảm #°C"), d = (t0 - t) / g * m; coX(q, vn(t0) + " − " + vn(t) + " = " + vn(t0 - t), vn(h) + " + " + vn(d) + " = " + vn(h + d)); return h + d; } },
  // ---- Địa lí, câu riêng ----
  { id: "dlr", has: "Hai thành phố cách nhau 90 km theo đường chim bay", right: (q) => { const [k] = so(q.q, "cách nhau # km"), [c] = so(q.q, "chỉ cách nhau # cm"); return luaChon(q, "1 : " + vn(k * 1e5 / c)); } },
  { id: "dlr", has: "nhiều người ở Xít-ni", right: (q) => { const v = viDo(q.q), dai = doDaiNgay(v, -23.4); assert.ok(v < 0 && dai > 13, "ngày dài hơn đêm ở nam bán cầu cuối tháng 12"); return luaChon(q, "Bán cầu Nam lúc đó đang là mùa hạ"); } },
  { id: "dlr", has: "Một tàu hàng đi từ Nhật Bản sang Hoa Kỳ", right: (q) => { const [ng, th] = so(q.q, "vào ngày # – #"); coX(q, "về phía đông"); return luaChon(q, `Lùi lại thành ngày ${ng - 1} – ${th}`); } },
  { id: "dlr", has: "Cho các múi giờ: Luân Đôn", right: (q) => { const Z = Object.fromEntries([...q.q.matchAll(/(Luân Đôn|Hà Nội|Tô-ky-ô|Niu Oóc) số (−?\d+)/g)].map((m) => [m[1], val(m[2])])), doi = (h, a, b) => gio(h + Z[b] - Z[a]); assert.equal(Object.keys(Z).length, 4);
    const [h1] = so(q.o[0], "Luân Đôn là # giờ sáng"), [d] = so(q.o[1], "chênh nhau # giờ"), [h3, k3] = so(q.o[2], "Luân Đôn là # giờ trưa thì ở Hà Nội là # giờ"), [h4, n4, , k4, m4] = so(q.o[3], "Niu Oóc là # giờ ngày # – # thì ở Tô-ky-ô là # giờ ngày # – #"), [g4, ng4] = doi(h4, "Niu Oóc", "Tô-ky-ô");
    coX(q, `${h1} + ${Z["Tô-ky-ô"]} = ${doi(h1, "Luân Đôn", "Tô-ky-ô")[0]}`); return [doi(h1, "Luân Đôn", "Tô-ky-ô")[0] < 9, Math.abs(Z["Hà Nội"] - Z["Niu Oóc"]) === d, doi(h3, "Luân Đôn", "Hà Nội")[0] === k3, g4 === k4 && n4 + ng4 === m4]; } },
  { id: "dlr", has: "khối (X) ở giữa sụt xuống thấp hơn hai bên", right: (q) => luaChon(q, { "sụt xuống": "Địa hào", "trồi lên": "Địa luỹ" }[docKhoi(q.svg, "khối đứt gãy")]) },
  { id: "dlr", has: "Một tảng đá trên sườn núi sau rất nhiều năm", right: (q) => theoBuoc(q, NGOAI_LUC) },
  { id: "dlr", has: "Lưu lượng nước của một con sông tại trạm đo", right: (q) => { const [l] = so(q.q, "là # m³/s"); assert.ok(/Trong một giờ, có bao nhiêu triệu mét khối/.test(q.q)); coX(q, vn(l) + " × 3 600 = " + vn(l * 3600)); return l * 3600 / 1e6; } },
  { id: "dlr", has: "Nước biển có độ muối", right: (q) => { const [p, g, m] = so(q.q, "độ muối #‰, tức là cứ # g nước biển có # g muối"), [k] = so(q.q, "thu được # kg muối"); assert.ok(p === m && g === 1000 && /bao nhiêu tấn/.test(q.q)); coX(q, vn(k) + " : " + vn(m) + " × 1 000 = " + vn(k / m * 1000)); return k / m; } }
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(q.x.startsWith("Bài gợi ý: a) ") && y.length >= 3 && y.every((k) => q.x.includes(k + ") ") && q.rubric.some((r) => r.c.startsWith(k + ") "))), "bài gợi ý, thang chấm đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 4).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => s.replace(">" + a + "<", ">§<").replace(">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const nd = hinh("Hình vẽ thời gian tồn tại"), ld = hinh("Lược đồ vẽ lưới kinh tuyến"), tr = hinh("Trục thời gian ghi lúc bắt đầu"), ct = hinh("biểu đồ sản lượng thép");
  assert.ok(docNienDai(doiNhan(nd, "Ai Cập", "Ấn Độ"), "thử")["Ấn Độ"][1] < 0); assert.throws(() => docNienDai(doi(nd, ">2000<", ">2500<"), "thử"), /không đặt đúng vạch/);
  assert.ok(docLuocDo(doiNhan(ld, "(1)", "(2)"), "thử")["(2)"].kinh < 30); assert.throws(() => docLuocDo(doi(ld, ">60°Đ<", ">70°Đ<"), "thử"), /không đặt đúng vạch/);
  assert.equal(docTrucDoc(doiNhan(tr, "(3)", "(4)"), "thử")[2].so, "(4)"); assert.throws(() => docCot(doi(ct, ">10,2<", ">9,2<"), "Triệu tấn", "thử"), /khớp bề cao/);
  const kh = hinh("Hình vẽ các đai khí áp"), lc = hinh("Lát cắt địa hình cho biết"), bd = hinh("K thuộc kiểu khí hậu nào"), hm = hinh("Hình vẽ hai mảng kiến tạo"), kd = hinh("khối (X) ở giữa sụt xuống"), tt = hinh("Mặt Trời, Mặt Trăng và Trái Đất ở vị trí"), bn = hinh("Một giống hoa ưa đất chua");
  assert.equal(docDaiKhiAp(doiNhan(kh, "(1)", "(2)"), "thử")["(1)"].den, "Áp thấp ôn đới"); assert.throws(() => docDaiKhiAp(doiNhan(kh, "Áp cao cực", "Áp thấp ôn đới"), "thử"), /xen kẽ|từ áp cao/);
  assert.equal(docLatCat(doiNhan(lc, "A", "B"), "thử").A, 2000); assert.throws(() => docNhietMua(doi(bd, ">150<", ">160<"), "thử"), /không đặt đúng vạch/);
  assert.throws(() => docHaiMang(doiNhan(hm, "Mảng 1", "Mảng 2"), "thử"), /hai bên/); assert.throws(() => docKhoi(kd.replace(/stroke="bad"/, 'stroke="ink"'), "thử"), /hai đường đứt gãy/);
  assert.equal(docBaThienThe(tt.replace(/cy="62"( r="9")/, 'cy="30"$1'), "thử").thang, false); assert.equal(docBang(doi(bn, ">5,4<", ">7,1<"), "thử")[3][1], "7,1");
  assert.throws(() => chuHinh(doi(bn, ">Nơi<", ">Nơi trồng hoa đang xét<"), "thử"), /tràn|đè/);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − × : / ( ) % thì tính lại: “=” phải đúng, “≈” đúng đến chữ số cuối đã
   viết. Vế chỉ đổi đơn vị (350 000 cm = 3,5 km) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[()%+−×÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (t[i] === "%") { i++; v = v / 100; }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["×", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "×" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s()%+−×÷/,])([\d ,()%+−×÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^[\d(]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[×+−÷/]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
const boDonVi = (s) => s.replace(/ \((?:cm|km|m|mm|m³|triệu m³|kg|tấn|phút|giờ|ngày|người|chấm|đồng|°C|%|độ kinh tuyến)\)/g, "");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 25, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).map((s) => s.replace(/Cách mạng (?:công nghiệp )?4\.0/g, "")).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1764, 1946; “Cách mạng 4.0” là tên gọi)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình Dương/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ VII, 22 – 6): " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
}));
// Lịch sử: trước Công nguyên viết tắt “TCN” như sách, trừ câu có hình giải thích chữ viết tắt
LS.kho.forEach((q) => assert.ok(!chu(q).some((s) => /trước Công nguyên/.test(s)) || /TCN: trước Công nguyên/.test(q.q), ten.get(q) + ": viết “TCN”"));
// số liệu người soạn đặt ra thì đề ghi rõ
MON.forEach((m) => m.kho.forEach((q) => { if (/Lượng mưa trung bình \(mm\) của từng tháng|K thuộc kiểu khí hậu|Đọc bản tin/.test(q.q)) assert.ok(/số liệu tự đặt/.test(q.q), ten.get(q) + ": ghi “số liệu tự đặt”"); if (/Đọc đoạn/.test(q.q)) assert.ok(/người soạn viết/.test(q.q), ten.get(q) + ": ghi “người soạn viết”"); }));

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề”)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi (như của hai đề cố định); câu riêng chỉ ở ô có rút, không là tự luận
  assert.equal(bank(m.pool.id).note, bank(m.DE[0]).note, m.pool.id + ": lời dặn của đề ngẫu nhiên");
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  // chủ đề ghép từ tên bài, tên chương, chủ đề của mục lục (README của cuốn ở OnUp-Book); các bài của chủ đề đúng là các bài thuộc các mục đó
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Chủ đề|Chương|Bài) \d+\. /, "");
  m.BAI.forEach(([t, , muc]) => { const g = muc.map(boSo).join(". ").toLowerCase(); assert.equal(g, (m.GON[t] || t).toLowerCase(), m.ma + ": chủ đề ghép từ các mục của mục lục: " + t); assert.ok((m.GON[t] || t).endsWith(t), "tên rút gọn là phần cuối của tên bài"); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else if (/^(?:Chủ đề|Chương) \d+\. /.test(s)) muc = s; else muc = ""; }); });
    m.BAI.forEach(([t, bai, cac]) => {
      const thuoc = Object.keys(BL).map(Number).filter((k) => cac.includes(BL[k].muc) || cac.includes("Bài " + k + ". " + BL[k].ten)).filter((k) => !m.KHONG[k]);
      assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục");
      cac.forEach((x) => assert.ok(Object.entries(BL).some(([k, v]) => v.muc === x || "Bài " + k + ". " + v.ten === x), m.ma + ": “" + x + "” có trong mục lục"));
    });
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; thêm câu sắp xếp
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "order", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === DL) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn có đáp án là số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1 && qs.some((q) => q.svg), id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận, có câu có hình"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở một ô Vận dụng, ô đó còn câu dạng khác; ô rút nhiều câu thì chỉ có một câu tự luận: mỗi lần rút nhiều nhất 1 câu tự luận
  const TL = m.kho.filter((q) => q.type === "essay");
  assert.ok(TL.every((q) => q.topic === TL[0].topic && q.lv === 3) && (TL.length === 1 || M[TL[0].topic][2] === 1) && m.kho.some((q) => q.topic === TL[0].topic && q.lv === 3 && q.type !== "essay"), m.ma + ": chỗ của câu tự luận");
  TL.forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận gọi người học là bạn: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length && le.length * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
  m.le = le.length + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 1);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = file.map((q) => ({ q, k: goc(q.q) }));
  m.kho.forEach((q) => { const cung = deBai.filter((e) => e.k === goc(q.q)); assert.equal(cung.length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)); });
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 6-lsdl.js,
   8-lsdl.js, 11-lichsu.js, 11-diali.js, 12-lichsu.js, 12-diali.js (cả câu “Lớp 10 · …” của đề thi thử) hay của mọi kho lớp 10 khác, và số cặp chung
   từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3%
   số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["ý nào đúng, ý nào sai", "mỗi ý sau đúng hay sai", "nhận xét nào đúng", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "các ý sau nói về"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-lsdl.js", "8-lsdl.js", "11-lichsu.js", "11-diali.js", "12-lichsu.js", "12-diali.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^10-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  // đã xem: câu của kho lớp 6 hỏi loại gió ở đới lạnh, câu này đọc hai mũi tên giữa hai đai khí áp; câu của kho lớp 11 hỏi khí hậu của một bán đảo, câu
  // này đọc biểu đồ; chỉ chung tên các loại gió, tên các kiểu khí hậu ở lựa chọn
  const GAN_DA_XEM = ["dl1#11 ~ lsdl6-gk2-ngau-nhien", "dl1#15 ~ diali11-gk2-de1"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["các công trình", "hy lạp cổ", "lạp cổ đại", "của con người", "giá trị của", "đầu thế kỉ", "ấn độ trung", "độ trung hoa", "người trung hoa", "người ấn độ", "vỏ trái đất", "mảng kiến tạo", "xích đạo về", "đạo về phía"]);
// đã xem (Phiên N10-ck1-lichsu-diali): câu kia chỉ dùng cùng chữ, không cho biết đáp án: “còn ảnh hưởng” (Nho giáo; kiến trúc Hy Lạp), “máy tính điện
// tử” (thang chấm nêu thành tựu; câu kia hỏi vị trí của ENIAC), “Lưỡng Hà” (tên ở thanh niên đại; vị trí trên lược đồ), “nhiều và rẻ” (xe hơi; sách),
// “nông nghiệp” (tác động của cách mạng thời cận đại; Cách mạng xanh), “đá trầm tích” (ý sai về đá granit; nhóm của đá vôi), “nước ngầm” (nguồn bổ
// sung, sụt lún; nguồn cấp nước ổn định cho sông), “vùng chí tuyến” (lượng mưa; độ muối), “lớp ô-dôn” (tầng khí quyển; giới hạn sinh quyển), “con người” (ô
// nhiễm biển; cây cao su).
const DA_XEM = ["ls1#9 → lsr#6: còn ảnh hưởng", "ls2#25 → ls1#22: máy tính điện", "ls2#25 → ls1#22: tính điện tử", "ls1#8 → ls2#6: lưỡng hà", "lsr#8 → ls2#10: nhiều và rẻ", "ls1#19 → ls2#22: nông nghiệp", "dl2#5 → dlr#5: đá trầm tích", "dl1#18 → dl1#16: nước ngầm",
  "dl2#13 → dl1#17: vùng chí tuyến", "dl2#10 → dl1#22: lớp ô dôn", "dl1#20 → dl2#23: con người"];
// tên riêng nhiều chữ (người, nơi chốn, tôn giáo, công trình, tác phẩm, loại gió): mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = [
  // Lịch sử
  "Ai Cập", "Lưỡng Hà", "Ấn Độ", "Trung Hoa", "Hy Lạp", "La Mã", "Hy Lạp – La Mã", "Tây Âu", "Đông Nam Á", "I-ta-li-a", "Bà La Môn", "Hin-đu", "Phật giáo", "Nho giáo", "Đạo giáo", "Hồi giáo", "Cơ Đốc giáo", "Phê-ni-xi", "Khơ-me",
  "Giêm Oát", "Giêm Ha-gri-vơ", "Ri-chác Ác-rai", "Ét-mơn Các-rai", "Hen-ri Bê-sê-mơ", "Hen-ri Pho", "Các Ben", "Tim Béc-nơ Li", "Pôn A-len", "Giôn Mau-li", "Giôn Su-li-van", "Neo Am-stroong", "I-u-ri Ga-ga-rin", "Va-len-ti-na Tê-rê-xcô-va",
  "A-lếch-xan-đơ Gra-ham Beo", "Gu-li-ê-li-nô Mác-cô-ni", "Tô-mát Ê-đi-xơn", "Mai-cơn Pha-ra-đây", "Hi-pô-crát", "Ác-si-mét", "Hê-rô-đốt", "Xô-phô-clơ", "Hô-me", "Pla-tôn", "Ơ-ri-pít", "Ta-lét", "Ô-lim-pi-a", "Ô-lim-píc", "Pác-tê-nông",
  "Ác-cô-pô-lít", "Đan-tê", "Thần khúc", "Ra-pha-en", "Lê-ô-na đờ Vanh-xi", "Mi-ken-lăng-giơ", "Nàng Mô-na Li-sa", "Trường học A-ten", "Sếch-xpia", "Hăm-lét", "Cô-péc-ních", "Ptô-lê-mê", "Săm-pô-li-ông", "Ghi-da", "Vạn Lý Trường Thành", "Ta-giơ Ma-han",
  "World Wide Web", "Gien-ni", "Mô-đen T", "nhã nhạc cung đình Huế", "đờn ca tài tử", "hát Xoan", "thành nhà Hồ", "phố cổ Hội An", "vịnh Hạ Long", "Phong Nha", "Mỹ Sơn",
  // Địa lí
  "Trái Đất", "Mặt Trời", "Mặt Trăng", "Xích đạo", "bán cầu Bắc", "bán cầu Nam", "Luân Đôn", "Hà Nội", "Tô-ky-ô", "Niu Oóc", "Pa-ri", "Nhật Bản", "Hoa Kỳ", "Việt Nam", "Liên bang Nga", "Ô-xtrây-li-a", "Xít-ni", "Nam Mỹ", "A-ma-dôn", "Biển Đông",
  "Biển Đỏ", "Ban-tích", "Bai-can", "Âu – Á", "gió Mậu dịch", "gió Tây ôn đới", "gió Đông cực", "ki-lô-mét", "sông Hồng"
];
// cụm từ chung của môn: tên chủ đề, tên bài, tên chương, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_LS, ...CHU_DL, "mỗi ý sau đúng hay sai", "ý nào đúng ý nào sai", "số liệu tự đặt", "một số câu cần máy tính cầm tay", CUOI,
  // Lịch sử: tên bài, thuật ngữ như sách in năm 2026
  "hiện thực lịch sử và lịch sử được con người nhận thức", "lịch sử được con người nhận thức", "tri thức lịch sử và cuộc sống", "khái niệm văn minh", "Cách mạng công nghiệp lần thứ nhất", "Cách mạng công nghiệp lần thứ hai",
  "Cách mạng công nghiệp lần thứ ba", "Cách mạng công nghiệp lần thứ tư", "các cuộc cách mạng công nghiệp", "di sản văn hoá phi vật thể", "di sản văn hoá vật thể", "di sản thiên nhiên", "trí tuệ nhân tạo",
  // Địa lí: tên bài, tên chương, thuật ngữ như sách in năm 2026
  "phương pháp khoanh vùng", "phương pháp chấm điểm", "phương pháp bản đồ – biểu đồ", "kí hiệu đường chuyển động", "nội lực và ngoại lực", "đai áp cao cận chí tuyến", "đai áp thấp ôn đới", "đai áp thấp xích đạo", "nhiệt độ trung bình năm",
  "lượng mưa trung bình", "ôn đới hải dương", "ôn đới lục địa", "nhiệt đới gió mùa", "cận nhiệt địa trung hải", "rừng lá rộng ôn đới", "vỏ Trái Đất"];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG; đáp án chỉ có số hay “(k)” thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Câu sắp xếp: hai ô liền nhau đúng thứ tự ở câu
   sắp xếp kia, hay năm của sự kiện (cách ghi trong SU_KIEN) có ở câu kia. */
const DON_VI = "(?:triệu m³|nghìn người|nghìn|triệu|tấn|kg|km|cm|mm|°C|người|phút|giờ|ngày|m|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const cungLuc_ = (M, chap) => (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g) + "(?![\\dIVXL])").test(s);
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = cungLuc_(M, chap);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /\p{L}{2}/u.test(q.o[0])) { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") {
        if (p.type === "order") q.o.slice(1).forEach((o, i) => { const j = p.o.indexOf(q.o[i]); if (j >= 0 && p.o[j + 1] === o) lo.push(at + q.o[i] + " → " + o); });
        q.o.flatMap((o) => SU_KIEN.filter(([k]) => o.includes(k)).map((s) => s[2])).filter((g) => /\d/.test(g) && chu(p).some((s) => coNgay(s, g))).forEach((g) => lo.push(at + g));
      }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ, năm của sự kiện trong câu sắp xếp, hai ô liền nhau ở câu
// sắp xếp kia; khác đơn vị thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const ls = tim("Thầy thuốc Hy Lạp cổ đại nào"), dl = tim("Hồ Bai-can ở Liên bang Nga"), xep = tim("Bốn thành tựu dưới đây đều ra đời");
  assert.deepEqual(thuLo([tim("Máy kéo sợi Gien-ni có"), gia(ls, "Số thợ giảm được là 225 người.")]), ["225 người"]);
  assert.deepEqual(thuLo([tim("Trên bản đồ dân cư của một tỉnh"), gia(dl, "Chênh lệch là 320 nghìn người.")]), ["320 nghìn người"]);
  assert.deepEqual(thuLo([tim("Trên bản đồ dân cư của một tỉnh"), gia(dl, "Hồ dài là 320 km.")]), []);
  assert.deepEqual(thuLo([tim("Ngoại lực (gió, mưa, sóng"), gia(dl, "Nhờ bức xạ mặt trời, nước hồ ấm lên.")]), ["bức xạ mặt", "xạ mặt trời"]);
  assert.deepEqual(thuLo([xep, gia(ls, "Từ năm 1876, có điện thoại.")]), ["năm 1876"]);
  assert.deepEqual(thuLo([xep, Object.assign({}, xep, { q: "Bản thử. " + xep.q, x: "", o: [xep.o[1], xep.o[2], xep.o[0], xep.o[3]] })]).slice(0, 1), [xep.o[1] + " → " + xep.o[2]]);
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn. Chuỗi so phải có ít nhất 5 từ có chữ. */
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const GOP_ = [...new Set(GOP.map(boDau))].sort((a, b) => b.length - a.length), TU_CHUNG_ = [...new Set(TU_CHUNG.map((p) => " " + boDau(p) + " "))].sort((a, b) => b.length - a.length);
const nho = new Map();
const khongDau = (s) => { const k = String(s); let v = nho.get(k); if (v !== undefined) return v; let t = " " + boDau(k) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  v = t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim(); nho.set(k, v); return v; };
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho), CO = process.env.DO_SACH || process.env.DO_KHO ? [8, 6] : [8];
// mọi chuỗi k từ của hai kho (cả lời dặn, mỗi lời dặn một lần) → các chỗ có chuỗi đó
const cua = new Map(); CO.forEach((k) => { const m = new Map(); tatCa.forEach((q) => chu(q).forEach((s) => chuoi(s, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add(ten.get(q)))))); MON.forEach((x) => chuoi(x.pool.note, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add("lời dặn " + x.ma)))); cua.set(k, m); });
const trung = (chuKhac, k) => { const w = chuKhac.split(" "), m = cua.get(k), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (m.has(c)) ra.push(...[...m.get(c)].map((t) => t + ": " + c)); } return ra; };
// tự thử: chính đề bài của một câu, viết không dấu và sai dấu thanh, vẫn bị bắt
{ const q = tatCa.find((x) => chuoi(x.q, 8).length), kd = q.q.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); assert.ok(trung(khongDau("Trang này chép: " + kd), 8).some((c) => c.startsWith(ten.get(q) + ": "))); }
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-10", m.sach))), "OnUp-Book có " + m.sach));
  const r = Object.fromEntries(CO.map((k) => [k, []])); SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); CO.forEach((k) => r[k].push(...trung(t, k).map((c) => c + " (" + path.basename(path.dirname(f)) + ")"))); });
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(r[6])].join("\n"));
  assert.deepEqual([...new Set(r[8])], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const r = Object.fromEntries(CO.map((k) => [k, []]));
  BANKS.filter(ngoai).forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q) => chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).forEach((s) => { const t = khongDau(s); CO.forEach((k) => r[k].push(...trung(t, k).map((c) => c + " (" + b.id + ")"))); })));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(r[6])].join("\n"));
  assert.deepEqual([...new Set(r[8])], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 10 cuối học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ` +
  `${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
