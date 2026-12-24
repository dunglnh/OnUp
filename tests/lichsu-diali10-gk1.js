// Kiểm tra ngân hàng Lịch sử 10 và Địa lí 10 giữa học kì I của Phiên N10-gk1-lichsu-diali (data/banks/10-lichsu.js, data/banks/10-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali10-ck1.js (đọc hình, giờ,
// độ dài ngày, gộp tên riêng khi so chữ với sách), tests/sinhhoc-ktpl10-gk1.js (kho không có câu riêng, so với kho cuối kì I cùng môn) và
// tests/lichsu-diali11-ck1.js (bảng TRA). Số đề, số câu lấy từ danh mục.
// Mọi câu đều có kiểm tra: câu hỏi điều sách nêu thì tra bảng TRA (đoạn chữ của câu, đáp án, cụm chữ của sách in năm 2026 làm căn cứ); câu có phép
// tính, có hình, câu trả lời ngắn, đúng/sai 4 ý, nối cột, tự luận thì ở CHECKS: số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code
// (so với ans, o[0], r của câu nối cột hoặc 4 ý; câu tự luận so với thang chấm và bài gợi ý).
// Lịch sử (Bài 1–4): thành tựu của từng nền văn minh theo bảng THANH_TUU (chữ viết, y học, công trình, tác phẩm, phát minh), loại chữ khắc, nhóm người,
// công dụng công trình, ba thời kì của Ph. Ăng-ghen, phạm vi đối tượng của Sử học; số viết bằng kí hiệu Ai Cập, số ngày lịch lệch, số kí hiệu của
// 999, khoảng cách năm. Hình đọc lại bằng code: biểu đồ cột có mức tối đa, dãy kí hiệu số Ai Cập, bảng có hai ô ghi nhầm, trục thời gian.
// Địa lí (Bài 1–9 trừ bài thực hành): tỉ lệ bản đồ (khoảng cách, diện tích), mô hình thu nhỏ, giờ múi, đổi ngày, độ dài ngày theo vĩ độ và ngày trong năm, tốc độ quay,
// nâng lên trừ bóc mòn, nhiệt độ theo độ cao, thể tích nước mưa, trạm ở bán cầu Nam; phương pháp thể hiện, mảng kiến tạo, bóc mòn, phong hoá, khối
// khí, gió, thành phần không khí theo bảng. Hình đọc lại: bốn bản đồ nhỏ, Trái Đất nghiêng và nửa sáng, lưới kinh vĩ tuyến, hai mảng xô vào nhau,
// các đai khí áp, ba lớp của Trái Đất.
// Rồi: phép tính viết trong lời giải; chữ (số, năm, thế kỉ, TCN, dấu thanh kiểu sách, không cấp huyện, tỉnh đã nhập); lời dặn (X86), môn, lịch thi và
// phạm vi của gk1-l10; ma trận 10 – 8 – 7, chủ đề đúng chữ các chủ đề đầu của kho cuối kì I và đúng mục lục, mỗi chủ đề ít nhất 10 câu chấm tự động
// ngay trong kho; dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, hai câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử;
// câu cùng chủ đề không trùng đáp án câu của kho cuối kì I, đề bài không có chuỗi 6 từ trùng kho đó, không gần trùng câu của 6-lsdl.js, 8-lsdl.js,
// hai môn lớp 11, 12 và mọi kho lớp 10; dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (DA_XEM) và giữa câu cùng chủ đề của kho này với kho cuối
// kì I (DA_XEM_CHU_DE); không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ);
// DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/lichsu-diali10-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, các mục của mục lục (README của cuốn ở OnUp-Book) mà tên ghép lại thành chủ đề; GON:
   chủ đề là phần cuối của tên bài; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; NUM: số câu trả lời ngắn ít nhất của mỗi đề;
   NHAC: các ý lời dặn phải có. */
const CHU_LS = ["Lịch sử và Sử học. Vai trò của Sử học", "Một số nền văn minh phương Đông thời cổ – trung đại"];
const CHU_DL = ["Môn Địa lí với định hướng nghề nghiệp. Sử dụng bản đồ", "Trái Đất", "Thạch quyển", "Khí quyển"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-10", ki: "ls", PHAM_VI: "Lịch sử: Bài 1–4 (trường kiểm tra cả Bài 5 thì xem đề cương của trường).", NUM: 0,
    BAI: [[CHU_LS[0], [1, 2, 3], ["Chủ đề 1. LỊCH SỬ VÀ SỬ HỌC", "Chủ đề 2. VAI TRÒ CỦA SỬ HỌC"]], [CHU_LS[1], [4], ["Bài 4. Khái niệm văn minh. " + CHU_LS[1]]]],
    GON: { [CHU_LS[1]]: "Khái niệm văn minh. " + CHU_LS[1] }, KHONG: {},
    NHAC: ["Lịch sử 10, Bài 1–4:", "Trường kiểm tra cả Bài 5", "ôn thêm đề cuối kì I", "trường kiểm tra khác thì xem đề cương"] },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-10", ki: "dl", PHAM_VI: "Địa lí: Bài 1–9.", NUM: 4,
    BAI: [[CHU_DL[0], [1, 2, 3], ["Bài 1. Môn Địa lí với định hướng nghề nghiệp", "Chương 1. Sử dụng bản đồ"]], [CHU_DL[1], [4, 5], ["Chương 2. Trái Đất"]], [CHU_DL[2], [6, 7], ["Chương 3. Thạch quyển"]], [CHU_DL[3], [9], ["Chương 4. Khí quyển"]]],
    GON: {}, KHONG: { 8: /^Thực hành/ },
    NHAC: ["Địa lí 10, Bài 1–9 (trừ bài thực hành):", "chỉ kiểm tra đến Bài 7 thì bỏ qua các câu thuộc chủ đề “" + CHU_DL[3] + "”", "trường kiểm tra khác thì xem đề cương", "Một số câu cần máy tính cầm tay."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.CHU_DE = m.BAI.map((b) => b[0]);
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi gk1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l10 ghi “" + m.PHAM_VI + "”");
    // các bài có chủ đề cùng các bài thực hành là đúng các bài của phạm vi
    const [, tu, den] = /Bài (\d+)–(\d+)/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b);
    assert.deepEqual(bai, Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở gk1-l10");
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
// năm (viết liền, không ngăn hàng nghìn): soNam(s, "từ năm # đến") → [năm]
const soNam = (s, mau) => { const m = new RegExp(mau.split("#").map(escRe).join("(\\d{3,4})"), "u").exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(Number); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
// số âm trong phép tính viết trong ngoặc: 7 − (−8)
const am = (x) => (x < 0 ? "(" + vn(x) + ")" : vn(x));
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
const thuong = (s) => String(s).normalize("NFC").toLowerCase();

/* ---------- bảng theo sách ----------
   TRA: mỗi dòng là [đề (ls1, ls2, dl1, dl2), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ]. THANH_TUU: thành tựu, tên người, tên
   công trình của từng nền văn minh (Bài 4; “phương Tây” là các lựa chọn sai lấy ở Bài 5, 8); KHAC_TREN chất liệu của hai loại chữ cổ Trung Hoa; NHOM người
   Trung Hoa theo việc làm; CONG_DUNG công dụng của công trình (Bài 4); THOI_KI ba thời kì theo Ph. Ăng-ghen (Bài 4, tr. 22); PHAM_VI_SU phạm vi đối tượng
   nghiên cứu của Sử học (Bài 1, tr. 9). Địa lí: PHUONG_PHAP dấu hiệu của đối tượng ứng với từng phương pháp thể hiện (Bài 2); MANG hai mảng xô vào nhau ở
   mỗi dãy núi (Bài 6); NHOM_DA dấu hiệu của hai nhóm đá (Bài 4); BOC_MON, PHONG_HOA tên quá trình theo tác nhân (Bài 7); KHONG_KHI thành phần không khí (%, Bài 9); LOP ba lớp của Trái Đất từ ngoài
   vào trong (Bài 4); XICH_VI vĩ độ (bắc dương) có Mặt Trời ở đỉnh đầu vào bốn ngày đầu mùa. Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ
   của cuốn. */
const TRA = [
  // ---- Lịch sử, Đề 1 ----
  ["ls1", "biết ơn người đi trước và sống có trách nhiệm hơn", "Chức năng xã hội", ["Tóm tắt một số chức năng, nhiệm vụ cơ bản của Sử học"]], // Hình 8, tr. 9 (đọc bằng mắt): giáo dục tư tưởng, tình cảm, đạo đức
  ["ls1", "Ôn cố, tri tân", "Ôn lại điều cũ để hiểu điều mới", ["Ôn cũ, biết mới"]],
  ["ls1", "gồm hai nhiệm vụ cơ bản nào", "Sưu tầm tư liệu, xử lí thông tin", ["hai nhiệm vụ cơ bản của công tác chuẩn bị sử liệu"]],
  ["ls1", "Khi chưa có chữ viết, người xưa lưu lại kinh nghiệm", "Khắc hình lên đá, hát kể sử thi", ["khắc hoạ trên vách đá, đồ vật; gửi gắm trong sử thi"]],
  ["ls1", "lấy ý tưởng từ tri thức lịch sử, văn hoá", "Làm phim, thiết kế trò chơi", ["ngành công nghiệp văn hoá"]],
  ["ls1", "Với di sản thiên nhiên như rừng, hang động", "Giữ gìn sự đa dạng của các loài", ["góp phần phát triển đa dạng sinh học"]],
  ["ls1", "Đâu là lịch sử được con người nhận thức", "Bộ phim tài liệu về trận Ngọc Hồi – Đống Đa", ["Hiện thực lịch sử là tất cả những gì đã diễn ra trong quá khứ"]],
  ["ls1", "người dân gặp nhiều cọc gỗ lớn", "Đo lượng các-bon phóng xạ còn trong gỗ", ["khoa học có tính liên ngành"]],
  ["ls1", "lại giúp kinh tế địa phương phát triển", "Khách tới tham quan, người dân có thêm việc làm", ["góp phần phát triển kinh tế – xã hội địa phương"]],
  ["ls1", "Các nền văn minh sớm nhất của loài người", "Đông Bắc châu Phi và Tây Á", ["TCN ở khu vực Đông Bắc châu Phi và Tây Á"]],
  ["ls1", "Săm-pô-li-ông đọc được chữ Ai Cập", "Tấm bia đá Rô-sét-ta", ["các văn tự ghi trên tấm bia đá"]],
  ["ls1", "hàng nghìn con dấu nhỏ khắc hình", "Họ đã trao đổi hàng hoá với nhiều nơi", ["dấu này được cho là dùng để đóng lên"]],
  ["ls1", "một nhóm người săn bắt biết đeo vòng bằng vỏ sò", "Đã có văn hoá nhưng chưa tới thời văn minh", ["còn văn minh chỉ được con người", "trạng thái phát triển cao của nền văn hoá"]],
  ["ls1", "chỉ dùng vài nét mực để gợi núi", "Ước lệ", ["phong cách ước lệ, dùng các đường nét"]],
  // ---- Lịch sử, Đề 2 ----
  ["ls2", "Khi dựng lại một sự kiện, nhà sử học phải bảo đảm", "Khách quan, trung thực, đủ các mặt", ["khách quan, trung thực, toàn diện và cụ thể"]],
  ["ls2", "Các sử quan thời Lê", "Răn dạy con cháu về sau", ["làm gương răn cho đời sau"]],
  ["ls2", "dựa chủ yếu vào di tích, lễ hội", "Du lịch văn hoá", ["Tài nguyên du lịch văn hoá bao gồm di tích lịch sử"]],
  ["ls2", "Một nghề dệt cổ truyền chỉ còn vài người già", "Mời các cụ truyền nghề cho lớp trẻ", ["lưu giữ, truyền dạy, trình diễn"]],
  ["ls2", "Trong thời kì hội nhập", "Tôn trọng khác biệt, tiếp thu có chọn lọc", ["chủ động tiếp thu có chọn lọc những thành tựu"]],
  ["ls2", "người Việt biết đến thời Hùng Vương chủ yếu qua đâu", "Truyền thuyết và ngày giỗ Tổ", ["thông qua các truyền thuyết dân gian"]],
  ["ls2", "so sánh kinh thành Thăng Long thời Lý", "Đồng đại", ["trong các mối liên hệ lịch đại và đồng đại"]],
  ["ls2", "“Thái Bình hưng bảo”", "Nhà nước Đại Cồ Việt đã tự đúc tiền", ["Hình ảnh một tờ tiền của Việt Nam"]],
  ["ls2", "ngày khởi công một ngôi trường xây năm 1935", "Sổ ghi việc xây trường, lập năm 1935", ["xác định tính xác thực, độ tin cậy"]],
  ["ls2", "Một xã ven biển có bến thuyền cổ", "Mời nghệ nhân kể chuyện nghề, cho khách làm thử", ["Nhu cầu tham quan, tìm hiểu, trải nghiệm của du khách"]],
  ["ls2", "Cựu binh của hai nước từng đánh nhau", "Biết khoan dung, cùng hàn gắn vết thương cũ", ["lòng khoan dung, nhân ái"]],
  ["ls2", "Cây cột sắt ở Đê-li", "Họ luyện kim giỏi, biết chống ăn mòn kim loại", ["cách để bảo vệ kim loại không bị ăn mòn"]],
  ["ls2", "sớm quan sát bầu trời và làm ra lịch", "Để biết trước mùa nước sông Nin dâng", ["làm lịch dựa trên chu kì vận động của Mặt Trời"]],
  // ---- Địa lí, Đề 1 ----
  ["dl1", "Hiểu biết về khí hậu, đất, nguồn nước", "Kĩ sư trồng trọt", ["hoạt động của ngành nông nghiệp như trồng trọt"]],
  ["dl1", "chức năng định vị toàn cầu tương tự GPS", "GALILEO", ["chức năng tương tự như: GALILEO, GLONASS, BEIDOU"]],
  ["dl1", "Trái Đất và các hành tinh trong hệ Mặt Trời được hình thành từ đâu", "Mây khí và bụi ngưng tụ lại", ["khí và bụi chuyển động quanh Mặt Trời"]],
  ["dl1", "hai bờ biển nào có thể ghép khít", "Bờ đông Nam Mỹ và bờ tây châu Phi", ["của Nam Mỹ và bờ phía tây của châu Phi"]],
  ["dl1", "có nơi được nâng lên từ từ, có nơi hạ thấp dần xuống", "Biển tiến, biển thoái", ["dẫn tới hiện tượng biển tiến và biển thoái"]],
  ["dl1", "người dân đào giếng thì gặp lớp vỏ sò", "Nơi này từng là biển rồi dần thành đất liền", ["quá trình tích tụ các vật liệu"]],
  ["dl1", "Trong khí quyển, frông là gì", "Mặt tiếp xúc giữa hai khối khí khác nhau", ["khác nhau và khác biệt về tính chất vật lí"]],
  // ---- Địa lí, Đề 2 ----
  ["dl2", "môn Địa lí được xếp vào nhóm môn nào", "Khoa học xã hội", ["môn học thuộc nhóm môn khoa học xã hội"]],
  ["dl2", "Bạn Khoa định đạp xe", "Bản đồ giao thông của địa phương", ["Chọn bản đồ phù hợp với nội dung cần tìm hiểu"]],
  ["dl2", "So với bản đồ giấy, bản đồ số", "Dễ lưu trữ, chỉnh sửa và cập nhật", ["Bản đồ số rất thuận lợi trong sử dụng, lưu trữ và chỉnh sửa"]],
  ["dl2", "rộng gấp ba mũi tên", "Người từ M đến N đông hơn người từ M đến P", ["thông qua màu sắc, độ rộng và hướng của mũi tên"]],
  ["dl2", "để thể hiện dân cư ở nông thôn", "Dân cư sống rải rác, chỗ dày, chỗ thưa", ["các đối tượng phân tán nhỏ lẻ trên lãnh thổ"]],
  ["dl2", "Nhờ đâu mà các mảng kiến tạo xê dịch được", "Trượt trên lớp quánh dẻo của manti", ["mà dịch chuyển trên lớp quánh dẻo của manti"]],
  ["dl2", "Những tảng đá, hòn cuội to", "Lăn dọc theo đáy sông", ["có kích thước lớn thì lăn theo đáy sông"]],
  ["dl2", "Nhà bác Tư trồng chè", "Trồng chè theo hàng ngang sườn dốc, giữ cỏ giữa hàng", ["quá trình xâm thực (do nước chảy)"]],
  ["dl2", "Dải hội tụ nhiệt đới hình thành ở nơi tiếp xúc", "Chí tuyến và xích đạo", ["và khối khí xích đạo khi tiếp xúc với nhau"]],
  ["dl2", "Gió Đông cực thổi từ vùng cực", "Rất lạnh và khô", ["bán cầu Nam, rất lạnh và khô"]],
  ["dl2", "sườn phơi nắng thường ấm hơn", "Sườn phơi nắng được chiếu với góc lớn hơn", ["góc chiếu của tia sáng mặt trời tới bề mặt đất"]],
];
const THANH_TUU = {
  "Ai Cập": ["chữ tượng hình", "kim tự tháp", "ướp xác", "nê-phéc-ti-ti", "tu-tan-kha-mun", "nhân sư"],
  "Ấn Độ": ["chữ kha-rốt-thi", "bra-mi", "phạn", "ma-ha-bha-ra-ta", "ra-ma-y-a-na", "vê-đa", "sơ-kun-tơ-la", "ta-giơ ma-han", "thuyết nguyên tử", "trái đất hút mọi vật", "mổ lấy sỏi thận"],
  "Trung Hoa": ["giáp cốt", "kim văn", "thuốc súng", "kĩ thuật in", "châm cứu", "di hoà viên", "tam quốc diễn nghĩa", "thuỷ hử", "tần thuỷ hoàng"],
  "phương Tây": ["i-li-át", "ô-đi-xê", "mi-lô", "mi-ken-lăng-giơ"]
};
const SU_THI = ["Ma-ha-bha-ra-ta", "Ra-ma-y-a-na", "I-li-át", "Ô-đi-xê"];
const KHAC_TREN = { "Kim văn": /trên đồ đồng/, "Giáp cốt": /trên mai rùa/ };
const NHOM = { "nhà thơ": ["Lý Bạch", "Đỗ Phủ", "Bạch Cư Dị"], "nhà tư tưởng": ["Khổng Tử", "Lão Tử", "Mặc Tử"], "nhà sử học, thầy thuốc": ["Tư Mã Thiên", "Hoa Đà", "Trương Trọng Cảnh"], "nhà viết tiểu thuyết": ["La Quán Trung", "Thi Nại Am", "Tào Tuyết Cần"] };
const CONG_DUNG = { "Tử Cấm Thành": "cung điện", "Hang Mạc Cao": "nơi thờ Phật", "Vạn Lý Trường Thành": "phòng thủ", "Thập Tam Lăng": "lăng mộ" };
const THOI_KI = ["Mông muội", "Dã man", "Văn minh"];
const PHAM_VI_SU = [[/^Cuộc đời vua /, "Một cá nhân"], [/^Phường đúc đồng /, "Một cộng đồng nghề"], [/^Nước Đại Việt /, "Một quốc gia"], [/^Các vương quốc cổ Đông Nam Á$/, "Một khu vực"]];
const PHUONG_PHAP = { "kí hiệu": [/nhà ga, bến cảng/i], "đường chuyển động": [/đường đi của cơn bão/i], "khoanh vùng": [/^vùng trồng/i], "bản đồ – biểu đồ": [/sản lượng .* mỗi tỉnh/i] };
const MANG = { "Hi-ma-lay-a": ["Ấn Độ – Ô-xtrây-li-a", "Âu – Á"], "An-đét": ["Na-xca", "Nam Mỹ"] };
const NHOM_DA = { "macma": /dung nham đã nguội/, "biến chất": /vốn là một loại đá khác, bị nóng và ép mạnh/ };
const BOC_MON = { "Thổi mòn": /bóc mòn do gió/, "Mài mòn": /bóc mòn do sóng biển/, "Xâm thực": /bóc mòn do nước chảy/ };
const PHONG_HOA = { "Phong hoá hoá học": /Nước mưa có khí các-bo-nic .* hoà tan dần đá/, "Phong hoá vật lí": /nứt vỡ/, "Phong hoá sinh học": /rễ cây/ };
const KHONG_KHI = { "ni-tơ": 78.1, "o-xy": 20.9, "ác-gông": 0.93, "hơi nước": 0.8, "các-bo-nic": 0.04 };
const LOP = ["vỏ", "manti", "nhân"];
const XICH_VI = { "21 – 3": 0, "22 – 6": 23.44, "23 – 9": 0, "22 – 12": -23.44 };
const SACH_CO = {
  "lich-su-10": ["thời kì mông muội", "kì dã man và thời đại văn minh", "tượng bán thân của", "nắp quan tài bằng vàng của pha", "các tác phẩm của Ca", "xuất hiện chữ Kha", "đã nêu ra thuyết nguyên tử", "thuật in, thuốc súng và la bàn", "lấy sỏi thận", "châm cứu, giải phẫu",
    "trên đồ đồng (kim văn)", "xương thú", "Lý Bạch, Đỗ Phủ và Bạch Cư Dị", "Hoa Đà", "Tử Cấm Thành, Di Hoà Viên", "Phật giáo hình thành từ giữa thiên niên", "Chữ Hán ngày nay", "một cá nhân, một nhóm người", "Tượng binh sĩ bằng đất nung", "Bảng chữ số của người Ai Cập cổ đại",
    "về lực hấp dẫn của Trái Đất", "Loại hình di sản văn hoá phi vật thể", "Hoàng Hà và Trường Giang"],
  "dia-li-10": ["dùng để thể hiện sự di chuyển của các đối tượng", "chủ yếu là ni tơ (78,1%), o xy (20,9%)", "ngoài cùng là vỏ Trái Đất, tiếp đến là manti", "gọi là mặt Mô hô", "trừ hai ngày 21 3 và 23 9", "Riêng ở hai cực có sáu tháng ngày", "mỗi múi rộng 15 độ kinh tuyến", "quá trình ngưng kết (nguội lạnh)", "sâu sắc do tác động của nhiệt, áp suất",
    "quá trình thổi mòn (do gió)", "quá trình mài mòn (do sóng biển và băng hà)", "dãy Hi ma lay a do hai mảng", "bị hút chìm dưới vỏ lục địa", "phong hoá hoá học và phong hoá sinh học", "trung bình giảm đi 0,6 C khi độ cao tăng lên 100 m", "phân bố xen kẽ và đối xứng",
    "Vùng có gió Mậu dịch hoạt động mưa ít", "nhưng tới một độ cao nào đó", "lại chỉ dùng một giờ chung cho cả nước", "đường chuyển ngày quốc tế", "áp cao không khí bị nén xuống không bốc lên cao", "Vùng áp thấp hút gió và đẩy không khí ẩm lên"]
};
const gop1 = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-10", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  // so sau khi bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu)
  const s = " " + gop1(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  const thieu = SACH_CO[m.sach].concat(TRA.filter((r) => r[0].startsWith(m.ki)).flatMap((r) => r[3])).filter((c) => !s.includes(" " + gop1(c) + " "));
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
// thang đo thẳng đều từ các cặp [vị trí, giá trị]: hàm đổi vị trí ra giá trị; mọi nhãn phải đặt đúng vạch (lệch dưới 0,11 đơn vị vẽ)
const thang = (P, viec) => { const s = [...P].sort((a, b) => a[1] - b[1]), a = s[0], b = s[s.length - 1], k = (b[1] - a[1]) / (b[0] - a[0]);
  assert.ok(s.length >= 3 && Number.isFinite(k) && k !== 0, viec + ": có từ ba nhãn"); s.forEach((p) => assert.ok(Math.abs(p[0] - (a[0] + (p[1] - a[1]) / k)) < 0.11, viec + ": nhãn " + p[1] + " không đặt đúng vạch"));
  return (x) => a[1] + (x - a[0]) * k; };
// mũi tên: đoạn thẳng và tam giác ở đầu (đỉnh tam giác viết trước): { goc, dinh }
const muiTen = (svg) => tags(svg, "polygon").map((g) => diem(g.points)).filter((P) => P.length === 3).map((P) => {
  const day = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2], l = doan(svg).map((d) => { const a = [d.x1, d.y1], b = [d.x2, d.y2]; return kc(a, day) < kc(b, day) ? [b, a] : [a, b]; }).sort((a, b) => kc(a[1], day) - kc(b[1], day))[0];
  assert.ok(l && kc(l[1], day) < 1 && kc(l[0], P[0]) > kc(l[0], day), "đầu mũi tên nằm ở đầu một đoạn thẳng"); return { goc: l[0], dinh: P[0] }; });
const trongDaGiac = (p, P) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < ((P[j][0] - P[i][0]) * (p[1] - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
const hop = (P) => [0, 1].map((k) => [Math.min(...P.map((p) => p[k])), Math.max(...P.map((p) => p[k]))]);

/* Biểu đồ cột có mức tối đa: số ở đầu trái mỗi đường lưới, năm ở dưới mỗi cột, đường nét đứt màu bad chạy ngang mọi cột. Trả { muc, cot: { năm: số } }. */
const docCotMuc = (svg, at) => {
  const T = texts(svg), L = doan(svg), lu = L.filter((l) => l.stroke === "line"), day = Math.max(...lu.map((l) => l.y1)), x0 = lu[0].x1, x1 = lu[0].x2, cot = {};
  const f = thang(lu.map((l) => [l.y1, val(mot(T.filter((t) => t.anchor === "end" && t.x < x0 && Math.abs(t.y - 5 - l.y1) < 0.11), at + ": số của đường lưới").t)]), at + ": trục số"); assert.ok(Math.abs(f(day)) < 1e-9, at + ": số 0 ở đường đáy");
  tags(svg, "rect").forEach((r) => { const cx = +r.x + +r.width / 2; assert.ok(Math.abs(+r.y + +r.height - day) < 0.11 && +r.x > x0 && +r.x + +r.width < x1, at + ": cột đứng trên đường đáy"); cot[mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - cx) < 0.11 && t.y > day), at + ": năm dưới cột").t] = Math.round(f(+r.y)); });
  const muc = mot(L.filter((l) => l.stroke === "bad" && l.dash && l.y1 === l.y2), at + ": một đường nét đứt"); assert.ok(muc.x1 <= x0 && muc.x2 >= x1, at + ": đường mức chạy ngang mọi cột"); return xong(svg, at, { muc: Math.round(f(muc.y1)), cot });
};
/* Số Ai Cập: ngoài khung (dòng trên) mỗi kí hiệu một hình kèm chữ “là N” ngay bên phải; trong khung là các kí hiệu của số cần đọc. Kí hiệu nhận ra bằng
   cách vẽ: vạch là line, vòm là path, cuộn dây là polyline. Trả { gia: { kí hiệu: giá trị }, dem: { kí hiệu: số lần vẽ trong khung } }. */
const docSoAiCap = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung"), T = texts(svg), gia = {}, dem = {}, trong = (p) => p[0] > +k.x && p[0] < +k.x + +k.width && p[1] > +k.y && p[1] < +k.y + +k.height;
  const vi = { vạch: doan(svg).map((l) => [l.x1, l.y1]), vòm: tags(svg, "path").map((p) => p.d.match(/-?\d+(?:\.\d+)?/g).slice(0, 2).map(Number)), cuộn: tags(svg, "polyline").map((p) => diem(p.points)[0]) };
  Object.entries(vi).forEach(([n_, P]) => { const c = mot(P.filter((p) => !trong(p)), at + ": một " + n_ + " ở dòng giải thích"), t = T.filter((x) => x.x > c[0]).sort((a, b) => a.x - b.x)[0]; assert.ok(c[1] < +k.y && t.x - c[0] < 40, at + ": chữ giải thích sát kí hiệu"); gia[n_] = +/^là (\d+)$/.exec(t.t)[1]; dem[n_] = P.length - 1; });
  return xong(svg, at, { gia, dem });
};
// bảng kẻ ô: khung ngoài và các đường ngang, dọc; mỗi ô nối các dòng chữ bằng khoảng trắng; chỉ ô đầu được để trống
const docBang = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung bảng"), L = doan(svg), Y = [+k.y, ...L.filter((l) => l.y1 === l.y2).map((l) => l.y1), +k.y + +k.height].sort((a, b) => a - b), X = [+k.x, ...L.filter((l) => l.x1 === l.x2).map((l) => l.x1), +k.x + +k.width].sort((a, b) => a - b);
  const ra = Y.slice(1).map(() => X.slice(1).map(() => [])); texts(svg).forEach((t) => { const h = hopChu(t), i = Y.findIndex((y) => y > t.y) - 1, j = X.findIndex((x) => x > t.x) - 1; assert.ok(h[0] >= X[j] - 0.5 && h[2] <= X[j + 1] + 0.5, at + ": chữ “" + t.t + "” nằm trong ô"); ra[i][j].push(t); });
  assert.ok(ra.every((h, i) => h.every((c, j) => (i + j === 0) !== c.length > 0)), at + ": ô nào cũng có chữ, trừ ô đầu"); return xong(svg, at, ra.map((h) => h.map((c) => c.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "))));
};
/* Trục thời gian ngang (mũi tên bên phải): mốc năm là vạch đứng, số ở dưới, dưới nữa “TCN” là năm trước Công nguyên, “sau CN” là sau Công nguyên, “CN” là đầu Công nguyên; mỗi mốc
   cần đọc một chấm tròn, “(k)” ở trên. Trả { "(k)": năm } (âm là TCN). */
const docTruc = (svg, at) => {
  const T = texts(svg), L = doan(svg), tr = mot(L.filter((l) => l.y1 === l.y2), at + ": trục ngang"), mui = diem(mot(tags(svg, "polygon"), at + ": mũi tên của trục").points), ra = {}; assert.ok(Math.max(...mui.map((p) => p[0])) > tr.x2, at + ": thời gian đi sang phải");
  const f = thang(L.filter((l) => l.x1 === l.x2).map((l) => { const d = T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2).sort((a, b) => a.y - b.y); assert.ok(d[0].t === "CN" ? d.length === 1 : d.length === 2 && ["TCN", "sau CN"].includes(d[1].t), at + ": số dưới vạch"); return [l.x1, d[0].t === "CN" ? 0 : (d[1].t === "TCN" ? -1 : 1) * +d[0].t]; }), at + ": trục năm");
  tags(svg, "circle").forEach((c) => { assert.equal(+c.cy, tr.y1, at + ": mốc nằm trên trục"); ra[mot(T.filter((t) => /^\(\d\)$/.test(t.t) && Math.abs(t.x - +c.cx) < 0.11), at + ": nhãn của mốc").t] = Math.round(f(+c.cx)); });
  return xong(svg, at, ra);
};
/* Bốn bản đồ nhỏ: mỗi bản đồ một đa giác nền (surface), một đường ranh giới chia hai tỉnh, “(k)” ở dưới; bên trong chỉ có một loại hình: mũi tên, chấm
   tròn, cột (mỗi tỉnh hai cột) hay vùng viền nét đứt. Trả { "(k)": phương pháp }. */
const docBonBanDo = (svg, at) => {
  const T = texts(svg), P = tags(svg, "polygon").map((g) => ({ g, P: diem(g.points) })), ranh = tags(svg, "polyline").map((l) => diem(l.points)), ra = {};
  P.filter((g) => g.g.fill === "surface").forEach((v) => {
    const [X, Y] = hop(v.P), trong = (p) => trongDaGiac(p, v.P), r = mot(ranh.filter((q) => q.every((p) => p[0] > X[0] && p[0] < X[1] && p[1] >= Y[0] && p[1] <= Y[1])), at + ": một ranh giới hai tỉnh"), n_ = mot(T.filter((t) => t.anchor === "middle" && t.x > X[0] && t.x < X[1] && t.y > Y[1] && t.y < Y[1] + 25), at + ": số của bản đồ").t;
    const cot = tags(svg, "rect").map((c) => [+c.x + +c.width / 2, +c.y + +c.height]).filter(trong), giua = sum(r.map((p) => p[0])) / r.length, co = { "đường chuyển động": P.filter((g) => g.P.length === 3 && g.P.every(trong)).length, "chấm điểm": tags(svg, "circle").filter((c) => trong([+c.cx, +c.cy])).length, "bản đồ – biểu đồ": cot.length, "khoanh vùng": P.filter((g) => g.g["stroke-dasharray"] && g.P.every(trong)).length };
    assert.ok([0, 2].includes(cot.filter((c) => c[0] < giua).length) && cot.filter((c) => c[0] < giua).length * 2 === cot.length, at + ": mỗi tỉnh hai cột"); ra[n_] = mot(Object.keys(co).filter((x) => co[x]), at + ": bản đồ " + n_ + " dùng một phương pháp");
  });
  return xong(svg, at, ra);
};
/* Trái Đất nghiêng: vòng tròn lớn (nét ink, không tô), đường phân chia sáng tối là đường thẳng đứng qua tâm, trục là đường màu muted có “Cực Bắc”, “Cực Nam” ở
   hai đầu, mỗi vĩ tuyến một nét đứt vuông góc với trục, mỗi điểm một chấm trên một nét đứt, tên ở gần. Ba mũi tên từ trái sang là tia sáng. Trả { nghieng, tên
   điểm: { vi: vĩ độ (bắc dương), kieu: "ngày" (cả nét đứt ở nửa sáng), "đêm", "cả hai" } }. */
const docNghieng = (svg, at) => {
  const T = texts(svg), L = doan(svg), C = mot(tags(svg, "circle").filter((c) => c.fill === "none"), at + ": hình tròn"), t0 = [+C.cx, +C.cy], r = +C.r, M = muiTen(svg), pt = tags(svg, "path"), ra = {};
  assert.ok(M.length === 3 && M.every((m) => m.goc[1] === m.dinh[1] && m.goc[0] < m.dinh[0] && m.dinh[0] < t0[0] - r + 40), at + ": tia sáng đi từ trái sang");
  assert.ok(pt.length === 2 && / 0 0 0 /.test(mot(pt.filter((p) => p.fill === "sun"), at + ": nửa sáng").d) && / 0 0 1 /.test(mot(pt.filter((p) => p.fill === "muted"), at + ": nửa tối").d) && L.some((l) => l.x1 === t0[0] && l.x2 === t0[0]), at + ": nửa trái sáng, nửa phải tối");
  assert.ok(T.find((t) => t.t === "Ngày").x < t0[0] && T.find((t) => t.t === "Đêm").x > t0[0], at + ": chữ Ngày, Đêm đúng bên");
  const tr = mot(L.filter((l) => l.stroke === "muted"), at + ": trục"), cuc = (s) => T.find((t) => t.t === s), dau = [[tr.x1, tr.y1], [tr.x2, tr.y2]].sort((a, b) => kc(a, [cuc("Cực Bắc").x, cuc("Cực Bắc").y]) - kc(b, [cuc("Cực Bắc").x, cuc("Cực Bắc").y])), n = [(dau[0][0] - dau[1][0]) / kc(...dau), (dau[0][1] - dau[1][1]) / kc(...dau)];
  assert.ok(kcDoan(t0, ...dau) < 0.2 && kc(dau[1], [cuc("Cực Nam").x, cuc("Cực Nam").y]) < 25, at + ": trục đi qua tâm"); ra.nghieng = Math.round((Math.asin(Math.abs(n[0])) * 1800) / Math.PI) / 10;
  const V = L.filter((l) => l.dash).map((l) => { const a = [l.x1, l.y1], b = [l.x2, l.y2]; assert.ok(Math.abs((b[0] - a[0]) * n[0] + (b[1] - a[1]) * n[1]) < 0.3 && [a, b].every((p) => Math.abs(kc(p, t0) - r) < 0.2), at + ": vĩ tuyến vuông góc với trục, hai đầu ở trên vòng tròn"); return { a, b, vi: Math.round((Math.asin(((a[0] - t0[0]) * n[0] + (a[1] - t0[1]) * n[1]) / r) * 1800) / Math.PI) / 10 }; });
  tags(svg, "circle").filter((c) => c !== C && +c.r < 6).forEach((c) => { const p = [+c.cx, +c.cy], v = mot(V.filter((x) => kcDoan(p, x.a, x.b) < 0.2), at + ": điểm nằm trên một vĩ tuyến"), t = T.filter((x) => x.b).sort((x, y) => kc([x.x, x.y - 5], p) - kc([y.x, y.y - 5], p))[0]; assert.ok(kc([t.x, t.y - 5], p) < 25 && !(t.t in ra), at + ": tên điểm ở gần chấm");
    const sang = [v.a, v.b].map((q) => q[0] < t0[0]); ra[t.t] = { vi: v.vi, kieu: sang[0] && sang[1] ? "ngày" : !sang[0] && !sang[1] ? "đêm" : "cả hai" }; });
  return xong(svg, at, ra);
};
/* Lưới kinh, vĩ tuyến: kinh tuyến nét liền có số độ ở dưới (T là âm), nét đứt cách đều; đường ngang nét liền là Xích đạo; mỗi điểm một chấm, tên bên
   trái. Trả { buoc: độ giữa hai kinh tuyến liền nhau, tên: { kinh, bac } }. */
const docKinhVi = (svg, at) => {
  const T = texts(svg), L = doan(svg), D = L.filter((l) => l.x1 === l.x2), xd = mot(L.filter((l) => l.y1 === l.y2 && !l.dash), at + ": Xích đạo nét liền"), ra = {};
  const f = thang(D.filter((l) => !l.dash).map((l) => { const s = mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - l.x1) < 0.11 && t.y > l.y2), at + ": số độ của kinh tuyến").t, m = /^(\d+)°([TĐ]?)$/.exec(s); return [l.x1, (m[2] === "T" ? -1 : 1) * +m[1]]; }), at + ": kinh tuyến");
  const K = D.map((l) => f(l.x1)).sort((a, b) => a - b), buoc = Math.round(K[1] - K[0]); K.slice(1).forEach((k, i) => assert.ok(Math.abs(k - K[i] - buoc) < 0.2, at + ": kinh tuyến cách đều " + buoc + "°")); ra.buoc = buoc;
  tags(svg, "circle").forEach((c) => { ra[mot(T.filter((t) => t.b && t.anchor === "end" && Math.abs(t.x + 8 - +c.cx) < 0.11 && Math.abs(t.y - 5 - +c.cy) < 0.11), at + ": tên điểm").t] = { kinh: Math.round(f(+c.cx) * 10) / 10, bac: +c.cy < xd.y1 }; });
  return xong(svg, at, ra);
};
/* Hai mảng: mỗi mảng một đa giác nền surface có tên bên trong; hai mũi tên ngang ở trên: chỉ vào nhau là xô vào nhau. Mảng có đáy sâu hơn, chỗ sâu nhất nằm
   dưới mảng kia là mảng chìm. Trả { chieu, chim, nui: mảng có đỉnh cao hơn mặt nước }. */
const docHaiMang = (svg, at) => {
  const T = texts(svg), P = tags(svg, "polygon").map((g) => ({ g, P: diem(g.points) })), M = P.filter((g) => g.g.fill === "surface").map((g) => ({ P: g.P, ten: mot(T.filter((t) => trongDaGiac([t.x, t.y - 5], g.P)), at + ": tên trong mỗi mảng").t })); assert.equal(M.length, 2, at + ": hai mảng");
  const m = muiTen(svg).sort((a, b) => a.goc[0] - b.goc[0]), chieu = m.map((x) => Math.sign(x.dinh[0] - x.goc[0])).join(), nuoc = hop(mot(P.filter((g) => g.g.fill === "acc-soft"), at + ": lớp nước").P)[1][0]; assert.ok(m.length === 2 && ["1,-1", "-1,1"].includes(chieu), at + ": hai mũi tên ngược chiều");
  const s = [...M].sort((a, b) => hop(b.P)[1][1] - hop(a.P)[1][1]), sau = s[0].P.filter((p) => p[1] > hop(s[1].P)[1][1]), X = hop(s[1].P)[0]; assert.ok(sau.length >= 2 && sau.every((p) => p[0] > X[0] && p[0] < X[1]), at + ": đáy của mảng chìm nằm dưới mảng kia");
  return xong(svg, at, { chieu: chieu === "1,-1" ? "xô vào nhau" : "tách xa nhau", chim: s[0].ten, nui: M.filter((x) => hop(x.P)[1][0] < nuoc).map((x) => x.ten).join() });
};
// các đai khí áp: mỗi đai một khung ngang, tên ở giữa, vĩ độ bên trái; từ cực Bắc xuống cực Nam. Trả [[vĩ độ, tên]]
const docDai = (svg, at) => {
  const T = texts(svg), D = tags(svg, "rect").sort((a, b) => a.y - b.y).map((r) => { const tr = T.filter((t) => t.y > +r.y && t.y < +r.y + +r.height), v = mot(tr.filter((t) => t.anchor === "end" && t.x < +r.x), at + ": vĩ độ của đai").t, t = mot(tr.filter((x) => x.anchor === "middle"), at + ": tên đai").t; assert.equal(Boolean(r["stroke-dasharray"]), t[0] === "(", at + ": chỉ đai cần điền có viền nét đứt"); return [v, t]; });
  assert.deepEqual(D.map((d) => d[0]), ["90°B", "60°B", "30°B", "0°", "30°N", "60°N", "90°N"], at + ": bảy đai từ cực Bắc đến cực Nam"); return xong(svg, at, D);
};
/* Ba lớp đồng tâm: mỗi lớp một hình tròn (vẽ từ ngoài vào); mỗi nhãn “Lớp (k)” một đường dẫn, đầu kia là một chấm nằm trong lớp. Trả { "(k)": tên lớp theo LOP }. */
const docLop = (svg, at) => {
  const C = tags(svg, "circle"), V = C.filter((c) => +c.r > 10).sort((a, b) => b.r - a.r), T = texts(svg), ra = {}; assert.ok(V.length === 3 && V.every((v) => v.cx === V[0].cx && v.cy === V[0].cy), at + ": ba hình tròn đồng tâm"); assert.ok(V[0].r - V[1].r < V[1].r - V[2].r, at + ": lớp ngoài cùng mỏng nhất");
  doan(svg).forEach((l) => { const c = mot(C.filter((x) => +x.r < 5 && kc([+x.cx, +x.cy], [l.x1, l.y1]) < 0.11), at + ": chấm ở đầu đường dẫn"), d = kc([+c.cx, +c.cy], [+V[0].cx, +V[0].cy]), n_ = mot(T.filter((t) => Math.abs(t.x - 8 - l.x2) < 0.11 && Math.abs(t.y - 5 - l.y2) < 0.11), at + ": nhãn của đường dẫn").t; ra[/^Lớp (\(\d\))$/.exec(n_)[1]] = LOP[V.filter((v) => d < +v.r - 1).length - 1]; });
  return xong(svg, at, ra);
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: ls1, ls2 (Lịch sử Đề 1, Đề 2), dl1, dl2 (Địa lí); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa chọn đúng, mảng các ô
   phải của câu nối cột, hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai (tính
   được thì tính); essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => thuong(o) === thuong(chu_)), "lựa chọn “" + chu_ + "”");
const motLuaChon = (q, f) => mot(q.o.filter(f), "lựa chọn thoả điều kiện");
const y4 = (q, ...Y) => { Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
const tuBang = (bang, s) => mot(Object.keys(bang).filter((x) => bang[x].test(s)), "đề ứng với một mục của bảng");
// nền văn minh của một thành tựu theo bảng THANH_TUU
const nen = (s) => mot(Object.keys(THANH_TUU).filter((k) => THANH_TUU[k].some((t) => thuong(s).includes(t))), "nền văn minh của “" + s + "”");
// giờ: số giờ (kể cả sang ngày khác) → [giờ trong ngày, số ngày lệch]; múi giờ của một kinh độ (đông dương)
const gio = (h) => [((h % 24) + 24) % 24, Math.floor(h / 24)], mui = (k) => Math.round(k / 15);
// độ dài ngày (giờ) ở vĩ độ v khi xích vĩ của Mặt Trời là d (độ; bắc dương)
const doDaiNgay = (v, d) => { const r = Math.PI / 180, c = -Math.tan(v * r) * Math.tan(d * r); return c >= 1 ? 0 : c <= -1 ? 24 : (24 / Math.PI) * Math.acos(c); };
const viDo = (s) => { const m = /(\d+)°([BN])/.exec(s); return m ? (m[2] === "B" ? 1 : -1) * +m[1] : /Xích đạo/i.test(s) ? 0 : assert.fail("không thấy vĩ độ trong: " + s); };
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => luaChon(q, dung) })).concat([
  // ---- Lịch sử, Đề 1 ----
  { id: "ls1", has: "Về việc giữ gìn di sản văn hoá", right: (q) => y4(q, [/^Quay phim, ghi âm nghệ nhân biểu diễn là một cách lưu giữ/, true], [/không có hình khối nên không thể bị mai một/, false], [/^Nhà cổ bằng gỗ, tre dễ xuống cấp/, true], [/^Du khách có thể vô tình làm hỏng/, true]) },
  { id: "ls1", has: "Để viết về trận lụt lớn", right: (q) => { const [a] = soNam(q.q, "trận lụt lớn năm # ở làng"), [b] = soNam(q.q, "đăng trên mạng năm #"); coX(q, "bài viết sau " + (b - a) + " năm"); assert.ok(b - a > 50 && /không ghi tên người viết và nguồn tin/.test(q.q)); return y4(q, [/^Nguồn \(2\) cho biết nước từng dâng cao đến đâu/, true], [/^Nguồn \(4\) đáng tin nhất vì được viết gần đây nhất/, false], [/^Nguồn \(1\) và nguồn \(3\) có thể bổ sung cho nhau/, true], [/thì phải bỏ hẳn nguồn \(3\)/, false]); } },
  { id: "ls1", has: "số lượt khách trung bình mỗi ngày ở một khu nhà cổ", right: (q) => { const h = docCotMuc(q.svg, "lượt khách"), nam = Object.keys(h.cot).sort(), qua = nam.filter((n_) => h.cot[n_] > h.muc); assert.ok(qua.length === 2 && qua.join() === nam.slice(-2).join(), "vượt mức ở hai năm cuối"); coX(q, "dưới mức " + vn(h.muc) + " lượt", ...qua.map((n_) => "năm " + n_ + " khoảng " + vn(h.cot[n_]) + " lượt"));
    return motLuaChon(q, (o) => { const m = /^Quá tải từ năm (\d{4}), nên (.+)$/.exec(o); return m && m[1] === qua[0] && /^giới hạn số vé mỗi ngày$/.test(m[2]); }); } },
  { id: "ls1", has: "Ngô Quyền (năm 938) rồi Trần Quốc Tuấn", right: (q) => { const [a, b] = [soNam(q.q, "Ngô Quyền (năm #)")[0], soNam(q.q, "Trần Quốc Tuấn (năm #)")[0]]; assert.deepEqual([a, b], [938, 1288]); return luaChon(q, "Cho kinh nghiệm để giải quyết việc trước mắt"); } },
  { id: "ls1", has: "Làng của bạn Thư có ngôi đình", essay: (q) => { coThang(q, "Không đồng ý", "phá đi thì không làm lại được", "đình bê tông mới không có giá trị ấy", "Một việc để cứu đình", "Một việc để khách hiểu đình"); coX(q, "không đồng ý", "không cách nào làm lại được", "mời người có chuyên môn", "đặt bảng giới thiệu"); } },
  { id: "ls1", has: "Hai bộ sử thi lớn của Ấn Độ cổ đại", right: (q) => motLuaChon(q, (o) => o.split(" và ").every((x) => SU_THI.includes(x) && nen(x) === "Ấn Độ")) },
  { id: "ls1", has: "Chữ cổ được khắc trên đồ đồng", right: (q) => { const c = tuBang(KHAC_TREN, q.q); assert.equal(nen(c), "Trung Hoa"); assert.ok(q.o.slice(2).every((o) => nen(o) === "Ấn Độ")); return luaChon(q, c); } },
  { id: "ls1", has: "Về thành tựu khoa học, kĩ thuật của phương Đông", right: (q) => y4(q, [/^Thuốc súng, kĩ thuật in là phát minh của người Ấn Độ/, nen("thuốc súng") === "Ấn Độ" && nen("kĩ thuật in") === "Ấn Độ"], [/^Xây được kim tự tháp chứng tỏ người Ai Cập/, nen("kim tự tháp") === "Ai Cập"], [/^Người Ấn Độ từ sớm đã cho rằng Trái Đất hút mọi vật về phía mình/, nen("Trái Đất hút mọi vật") === "Ấn Độ"], [/^Người Ai Cập cổ đại là tác giả của thuyết nguyên tử/, nen("thuyết nguyên tử") === "Ai Cập"]) },
  { id: "ls1", has: "Người Ai Cập cổ đại ghi số bằng cách vẽ lặp lại", right: (q) => { const h = docSoAiCap(q.svg, "số Ai Cập"), d = h.dem; assert.deepEqual(h.gia, { vạch: 1, vòm: 10, cuộn: 100 }); assert.ok(Object.values(d).every((x) => x > 0 && x < 10)); coX(q, `có ${d.cuộn} cuộn dây, ${d.vòm} vòm, ${d.vạch} vạch`, `${d.cuộn} × 100 + ${d.vòm} × 10 + ${d.vạch}`); const s = sum(Object.keys(d).map((k) => d[k] * h.gia[k])), doi = [...String(2 * s)].map(Number); assert.ok(/gấp đôi số đó/.test(q.q)); coX(q, `= ${s}. Số gấp đôi là ${s} × 2 = ${2 * s}`, `${doi.join(" + ")} = ${sum(doi)}`); return sum(doi); } },
  { id: "ls1", has: "Bạn Minh lập bảng thành tựu", right: (q) => { const B = docBang(q.svg, "bảng thành tựu"), cot = B[0].slice(1), sai = B.slice(1).flatMap((r) => r.slice(1).map((o, j) => ({ hang: r[0], o, dung: nen(o), ghi: cot[j] }))).filter((x) => x.dung !== x.ghi); assert.ok(sai.length === 2 && sai[0].hang === sai[1].hang && sai[0].dung === sai[1].ghi && sai[1].dung === sai[0].ghi, "đúng hai ô ghi nhầm cho nhau trong một hàng");
    coX(q, sai[1].o + " là của người " + sai[1].dung, thuong(sai[0].o).replace("trung", "Trung") + " là của người " + sai[0].dung); return luaChon(q, `${sai[0].hang}: ô ${sai[0].ghi}, ô ${sai[1].ghi}`); } },
  { id: "ls1", has: "Lịch của người Ai Cập cổ đại có 12 tháng", right: (q) => { const [t, n_, c] = so(q.q, "có # tháng, mỗi tháng # ngày, cuối năm thêm # ngày"), [mt] = so(q.q, "dài khoảng # ngày"), [l] = so(q.q, "thì lịch này lệch # ngày"), nam = t * n_ + c; coX(q, `${t} × ${n_} + ${c} = ${nam}`, vn(mt) + " − " + nam + " = " + vn(mt - nam), l + " : " + vn(mt - nam)); return l / (mt - nam); } },
  // ---- Lịch sử, Đề 2 ----
  { id: "ls2", has: "Nối mỗi công trình nghiên cứu", right: (q) => q.l.map((l) => mot(PHAM_VI_SU.filter(([r]) => r.test(l)), "phạm vi của “" + l + "”")[1]) },
  { id: "ls2", has: "Cột cờ Hà Nội xây xong năm 1812", right: (q) => { const [y] = soNam(q.q, "xây xong năm #"); assert.ok(2026 - y > 200 && 2026 - y < 300); coX(q, "năm 1954"); return luaChon(q, "Nó gắn với nhiều sự việc trong hơn hai thế kỉ"); } },
  { id: "ls2", has: "Đọc hai đoạn viết về cùng một cây cầu", right: (q) => { assert.ok(/niềm kiêu hãnh của kĩ thuật/.test(q.q) && /bao phu làm cầu bỏ mạng/.test(q.q)); return y4(q, [/^Hai người viết khác nhau vì vị trí, thái độ của họ khác nhau/, true], [/^Đọc cả hai đoạn thì hiểu việc xây cầu đầy đủ hơn/, true], [/nên phải có một đoạn là bịa đặt/, false], [/không giúp gì cho người nghiên cứu/, false]); } },
  { id: "ls2", has: "Theo cách chia của Ph. Ăng-ghen", right: (q) => { assert.ok(/ngay trước thời đại văn minh/.test(q.q)); return luaChon(q, THOI_KI[THOI_KI.indexOf("Văn minh") - 1]); } },
  { id: "ls2", has: "Tác phẩm điêu khắc nào sau đây do người Ai Cập", right: (q) => motLuaChon(q, (o) => nen(o) === "Ai Cập") },
  { id: "ls2", has: "Ba nhà thơ nổi tiếng nhất của Trung Hoa thời Đường", right: (q) => { q.o.forEach((o) => assert.ok(Object.values(NHOM).some((n_) => n_.join(", ") === o), "nhóm người có trong NHOM: " + o)); return luaChon(q, NHOM["nhà thơ"].join(", ")); } },
  { id: "ls2", has: "từng là cung điện, nơi hoàng đế sống và làm việc", right: (q) => motLuaChon(q, (o) => CONG_DUNG[o] === "cung điện") },
  { id: "ls2", has: "Phật giáo ra đời ở Ấn Độ vào khoảng giữa thiên niên kỉ I TCN", right: (q) => { const h = docTruc(q.svg, "trục thời gian"), giua = -500, gan_ = Object.keys(h).sort((a, b) => Math.abs(h[a] - giua) - Math.abs(h[b] - giua)); assert.ok(Math.abs(h[gan_[0]] - giua) < 20 && Math.abs(h[gan_[1]] - giua) > 900, "chỉ một mốc ở gần năm 500 TCN"); coX(q, "quanh năm 500 TCN, ứng với mốc " + gan_[0]); return luaChon(q, "Mốc " + gan_[0]); } },
  { id: "ls2", has: "ảnh hưởng của văn minh Ấn Độ và Trung Hoa ra bên ngoài", right: (q) => y4(q, [/^Người Nhật Bản, người Việt từng dựa vào chữ Hán để tạo chữ viết riêng/, true], [/^Truyện trong sử thi Ấn Độ được diễn thành kịch, múa ở nhiều nước Đông Nam Á/, true], [/đọc từng chữ y như người Trung Hoa/, false], [/^Nhà sư, thương nhân góp phần đưa các thành tựu đi xa/, true]) },
  { id: "ls2", has: "mấy nông dân Thiểm Tây đào giếng", right: (q) => { ["đào giếng thì gặp những mảnh tượng", "Các nhà khảo cổ khai quật tiếp", "to như người thật", "mỗi pho một nét mặt", "cạnh lăng Tần Thuỷ Hoàng"].forEach((c) => assert.ok(q.q.includes(c), "tư liệu có “" + c + "”")); assert.equal(nen("Tượng binh sĩ ở lăng Tần Thuỷ Hoàng"), "Trung Hoa"); return y4(q, [/^Những mảnh tượng đầu tiên được tìm thấy nhờ một cuộc khai quật có kế hoạch/, false], [/^Pho tượng là sử liệu cho biết quân lính nhà Tần/, true], [/chỉ dùng một khuôn mặt cho cả đội quân/, false], [/^Chỉ cần đội tượng này là đủ biết đời sống của nông dân thời Tần/, false]); } },
  { id: "ls2", has: "Muốn ghi số 999, người Ai Cập", right: (q) => { const [s, k] = so(q.q, "ghi số #, người Ai Cập cổ đại phải vẽ # kí hiệu"), cs = [...String(s)].map(Number); assert.equal(sum(cs), k, "số kí hiệu bằng tổng các chữ số"); assert.ok(q.q.includes("chỉ cần viết " + ["", "một", "hai", "ba"][cs.length] + " chữ số")); coX(q, cs.join(" + ") + " = " + k); return luaChon(q, "Giá trị của chữ số thay đổi theo vị trí"); } },
  { id: "ls2", has: "Hạnh thấy văn minh Ai Cập nằm bên sông Nin", essay: (q) => { coThang(q, "phù sa làm đất màu mỡ", "có nước ăn uống, tưới ruộng", "lũ lụt vào mùa nước lên", "đắp đê, đào kênh", "không vứt rác xuống sông"); coX(q, "phù sa", "tưới ruộng", "lũ có thể cuốn trôi", "cùng đắp đê, đào kênh", "không vứt rác"); } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "Phương pháp kí hiệu thường dùng để vẽ", right: (q) => { const pp = (o) => mot(Object.keys(PHUONG_PHAP).filter((k) => PHUONG_PHAP[k].some((r) => r.test(o))), "phương pháp của “" + o + "”"); assert.equal(new Set(q.o.map(pp)).size, 4); return motLuaChon(q, (o) => pp(o) === "kí hiệu"); } },
  { id: "dl1", has: "Bốn bản đồ nhỏ vẽ cùng một vùng", right: (q) => { const h = docBonBanDo(q.svg, "bốn bản đồ"); assert.equal(new Set(Object.values(h)).size, 4); const k = Object.keys(h).find((x) => h[x] === "bản đồ – biểu đồ"); assert.ok(/so sánh sản lượng của hai loại nông sản ở từng tỉnh/.test(q.q)); coX(q, "Ở bản đồ " + k + ", mỗi tỉnh có một biểu đồ gồm hai cột", "Bản đồ " + Object.keys(h).find((x) => h[x] === "đường chuyển động") + " vẽ sự di chuyển"); return luaChon(q, "Bản đồ " + k); } },
  { id: "dl1", has: "Nhóm bạn An đi leo núi", right: (q) => y4(q, [/^Tải sẵn bản đồ về máy thì ở nơi mất sóng điện thoại vẫn xem được/, true], [/không cần biết tỉ lệ, kí hiệu bản đồ nữa/, false], [/^Khi có người bị thương ở nơi có sóng điện thoại, nhóm có thể gửi vị trí của mình cho đội cứu hộ/, true], [/phải trả tiền cho nước quản lí GPS/, false]) },
  { id: "dl1", has: "Bản đồ M có tỉ lệ", right: (q) => { const [t1, m] = so(q.q, "Bản đồ M có tỉ lệ # : #"), [t2, n_] = so(q.q, "bản đồ N có tỉ lệ # : #"), [d] = so(q.q, "cách nhau # cm ở bản đồ M"); assert.ok(t1 === 1 && t2 === 1); coX(q, `${vn(d)} × ${vn(m)} = ${vn(d * m)}`, "tức " + vn(d * m / 100000) + " km", `${vn(d * m)} : ${vn(n_)} = ${vn(d * m / n_)}`); return d * m / n_; } },
  { id: "dl1", has: "khắp nơi trên Trái Đất có ngày dài bằng đêm", right: (q) => motLuaChon(q, (o) => o.split(" và ").every((n_) => [-60, -20, 0, 20, 60].every((v) => Math.abs(doDaiNgay(v, XICH_VI[n_]) - 12) < 1e-9))) },
  { id: "dl1", has: "Câu lạc bộ Địa lí sưu tầm hai mẫu đá", right: (q) => luaChon(q, [1, 2].map((k) => "mẫu " + k + " " + tuBang(NHOM_DA, new RegExp("Mẫu " + k + " ([^.]+)\\.").exec(q.q)[1])).join(", ")) },
  { id: "dl1", has: "điểm nào được chiếu sáng suốt 24 giờ", right: (q) => { const h = docNghieng(q.svg, "Trái Đất nghiêng"); assert.ok(Math.abs(h.nghieng - 23.5) < 0.3, "trục nghiêng 23,5°, đọc được " + h.nghieng); assert.deepEqual([h.M.kieu, h.N.kieu, h.P.kieu, h.Q.kieu], ["ngày", "cả hai", "cả hai", "đêm"]);
    // đối chiếu với độ dài ngày tính theo vĩ độ đọc được, ngày 22 – 6
    ["M", "N", "P", "Q"].forEach((k) => { const g = doDaiNgay(h[k].vi, h.nghieng); assert.equal(g === 24 ? "ngày" : g === 0 ? "đêm" : "cả hai", h[k].kieu, "điểm " + k); }); return luaChon(q, "Điểm " + Object.keys(h).find((k) => h[k].kieu === "ngày")); } },
  { id: "dl1", has: "Trên lưới kinh, vĩ tuyến", right: (q) => { const h = docKinhVi(q.svg, "lưới kinh vĩ tuyến"), [b] = so(q.q, "cách nhau #° kinh độ"), [g, d, th] = so(q.q, "Khi ở điểm H là # giờ ngày # – #"), [mH, mK] = [mui(h.H.kinh), mui(h.K.kinh)]; assert.ok(h.buoc === b && h.H.kinh === 15 * mH && h.K.kinh === 15 * mK && d === 31 && th === 12); const [gK, lech] = gio(g + mK - mH); assert.equal(lech, 1, "sang ngày 1 – 1"); assert.ok(q.q.includes("mấy giờ ngày 1 – 1"));
    coX(q, `H ở ${-h.H.kinh}°T, thuộc múi giờ số ${vn(mH)}`, `K ở ${h.K.kinh}°Đ, thuộc múi giờ số ${mK}`, `${mK} − ${am(mH)} = ${mK - mH}`); return gK; } },
  { id: "dl1", has: "Nhóm của Hà làm một mô hình Trái Đất", right: (q) => { const [bk] = so(q.q, "Bán kính Trái Đất khoảng # km"), [vo] = so(q.q, "chỗ dày nhất khoảng # km"), [mh] = so(q.q, "bán kính # cm"), k = bk / (mh * 10); assert.ok(/đúng tỉ lệ/.test(q.q)); coX(q, "Bán kính mô hình là " + vn(mh * 10) + " mm", `${vn(bk)} : ${vn(mh * 10)} = ${vn(k)}`, `${vo} : ${vn(k)} = ${vn(vo / k)}`); return vo / k; } },
  { id: "dl1", has: "Mai ở Hà Nội", essay: (q) => { const [g, d] = so(q.q, "Lúc # giờ ngày # – 12"), [a] = so(q.q, "múi giờ số #) gọi điện"), [b] = so(q.q, "dùng giờ của múi số #)"), [h, l] = gio(g - a + b), v = viDo(q.q.slice(q.q.indexOf("Ác-hen-ti-na"))); assert.ok(l === 0 && v < 0 && doDaiNgay(v, XICH_VI["22 – 12"]) > 13, "cùng ngày; ngày dài hơn đêm ở bán cầu Nam");
    coThang(q, `${a} − ${am(b)} = ${a - b} (giờ)`, `${g} − ${a - b} = ${h} (giờ), cùng ngày ${d} – 12`, "Mùa hạ, ngày dài hơn đêm", "bán cầu Nam ngả về phía Mặt Trời"); coX(q, `${a} − ${am(b)} = ${a - b}`, `${g} − ${a - b} = ${h}`, "mùa hạ, ngày dài hơn đêm", "trục nghiêng không đổi hướng"); } },
  { id: "dl1", has: "Quá trình bóc mòn do gió", right: (q) => luaChon(q, tuBang(BOC_MON, q.q)) },
  { id: "dl1", has: "Hình vẽ một mảng đại dương và một mảng lục địa", right: (q) => { const h = docHaiMang(q.svg, "hai mảng"); assert.deepEqual(MANG["An-đét"], ["Na-xca", "Nam Mỹ"]); return y4(q, [/^Hai mảng trong hình đang rời xa nhau/, h.chieu === "tách xa nhau"], [/^Mảng đại dương bị hút chìm xuống dưới mảng lục địa/, h.chim === "Mảng đại dương" && h.chieu === "xô vào nhau"], [/do gió và mưa bồi đắp nên/, h.nui !== "Mảng lục địa"], [/^Dãy An-đét ở Nam Mỹ được tạo thành theo kiểu này/, h.chieu === "xô vào nhau"]); } },
  { id: "dl1", has: "Một dãy núi trẻ được nội lực nâng lên", right: (q) => { const [a] = so(q.q, "nâng lên # mm mỗi năm"), [b] = so(q.q, "bào mòn # mm mỗi năm"), [t] = so(q.q, "Sau # năm"); assert.ok(/giả định/.test(q.q)); coX(q, `${a} − ${b} = ${a - b}`, `${a - b} × ${vn(t)} = ${vn((a - b) * t)}`); return ((a - b) * t) / 1000; } },
  { id: "dl1", has: "Hai chất khí nào chiếm gần hết không khí", right: (q) => { const t = (o) => sum(thuong(o).split(" và ").map((k) => { assert.ok(k in KHONG_KHI, "chất khí có trong KHONG_KHI: " + k); return KHONG_KHI[k]; })); assert.ok(t(q.o[0]) > 95); return q.o.reduce((a, b) => (t(b) > t(a) ? b : a)); } },
  { id: "dl1", has: "Sơ đồ ghi các đai khí áp từ cực Bắc", right: (q) => { const D = docDai(q.svg, "đai khí áp"), loai = (t) => (/^Áp (cao|thấp)/.exec(t) || [])[1]; const thieu = ["(X)", "(Y)"].map((k) => { const i = D.findIndex((d) => d[1] === k), v = loai(D[D.length - 1 - i][1]); assert.ok(v, "đai đối xứng có tên"); return v; });
    const du = D.map((d) => loai(d[1]) || thieu[d[1] === "(X)" ? 0 : 1]); assert.ok(du.every((v, i) => !i || v !== du[i - 1]), "áp cao, áp thấp xen kẽ"); return luaChon(q, `Áp ${thieu[0]} và áp ${thieu[1]}`); } },
  { id: "dl1", has: "Về gió mùa ở Nam Á và Đông Nam Á", right: (q) => y4(q, [/^Mùa hạ, gió thổi từ biển vào đất liền, mang theo nhiều hơi ẩm/, true], [/^Mùa hạ, khí áp trên lục địa châu Á cao hơn trên đại dương/, false], [/^Mùa đông, gió thổi từ lục địa châu Á ra thường lạnh, ít mưa/, true], [/chia thành mùa mưa và mùa khô/, true]) },
  { id: "dl1", has: "Một trận mưa đo được 60 mm", right: (q) => { const [h] = so(q.q, "Một trận mưa đo được # mm"), [s] = so(q.q, "trên diện tích # m²"); coX(q, `${h} mm = ${vn(h / 1000)} m`, `${vn(h / 1000)} × ${s} = ${vn((h * s) / 1000)}`); return (h * s) / 1000; } },
  { id: "dl1", has: "Trạm nào chắc chắn nằm ở bán cầu Nam", right: (q) => { const T_ = Object.fromEntries([...q.q.matchAll(/trạm ([MNPQ]) (−?\d+)°C và (−?\d+)°C/g)].map((m) => [m[1], [val(m[2]), val(m[3])]])); assert.equal(Object.keys(T_).length, 4); const k = mot(Object.keys(T_).filter((x) => T_[x][0] > T_[x][1]), "trạm có tháng 1 nóng hơn tháng 7"); assert.ok(Math.abs(T_.N[0] - T_.N[1]) <= 2 && T_.M[1] - T_.M[0] > 10 && T_.Q[1] - T_.Q[0] > 10, "N nóng đều, M và Q có tháng 7 nóng hơn hẳn"); coX(q, "Ở " + k + ", tháng 1 nóng hơn tháng 7", "N nóng đều quanh năm"); return luaChon(q, "Trạm " + k); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "một hồ nước trên đó chiếm diện tích", right: (q) => { const [t1, m] = so(q.q, "có tỉ lệ # : #"), [s] = so(q.q, "chiếm diện tích # cm²"), k = m / 100000; assert.equal(t1, 1); coX(q, `${vn(m)} cm = ${vn(k)} km`, `${vn(k)} × ${vn(k)} = ${vn(k * k)}`, `${s} × ${vn(k * k)} = ${vn(s * k * k)}`); return s * k * k; } },
  { id: "dl2", has: "Mặt Mô-hô nằm ở đâu", right: (q) => { const h = docLop(q.svg, "ba lớp"); assert.deepEqual(h, { "(1)": LOP[0], "(2)": LOP[1], "(3)": LOP[2] }); coX(q, "Lớp (1) là vỏ, lớp (2) là manti, lớp (3) là nhân"); const k = (t) => Object.keys(h).find((x) => h[x] === t); return luaChon(q, `Giữa lớp ${k("vỏ")} và lớp ${k("manti")}`); } },
  { id: "dl2", has: "sáu tháng liền là ngày, sáu tháng liền là đêm", right: (q) => { const V = { "hai điểm cực": 89.999, "hai chí tuyến": 23.44, "xích đạo": 0, "các vùng ôn đới": 50 };
    // số ngày trong năm có Mặt Trời không lặn, xích vĩ đổi theo hình sin trong 365 ngày
    const dem = (v) => Array.from({ length: 365 }, (_, i) => doDaiNgay(v, 23.44 * Math.sin((2 * Math.PI * (i + 0.5)) / 365))).filter((g) => g === 24).length; return motLuaChon(q, (o) => { assert.ok(thuong(o) in V, "nơi có trong bảng: " + o); return dem(V[thuong(o)]) > 180; }); } },
  { id: "dl2", has: "Về giờ và ngày trên Trái Đất", right: (q) => y4(q, [/^Đường chuyển ngày quốc tế chạy qua giữa châu Âu/, false], [/^Một nước trải rộng qua nhiều múi giờ vẫn có thể dùng chung một giờ/, true], [/^Nơi ở phía tây thường đón bình minh trước nơi ở phía đông/, false], [/ranh giới các múi giờ là những đường kinh tuyến thẳng tắp/, false]) },
  { id: "dl2", has: "để ngắm “đêm trắng”", right: (q) => { const v = viDo(q.q); assert.ok(v > 55 && doDaiNgay(v, XICH_VI["22 – 6"]) > 18, "ngày rất dài ở vĩ độ cao đầu mùa hạ"); return luaChon(q, "Vĩ độ cao nên ngày mùa hạ ở đây rất dài"); } },
  { id: "dl2", has: "một thành phố trên kinh tuyến 97°Đ", right: (q) => { const [n_] = so(q.q, "thành # múi giờ"), [k] = so(q.q, "trên kinh tuyến #°Đ"), r = 360 / n_, m = Math.round(k / r); assert.ok(Math.floor(k / r) + 1 !== m && Math.abs(k - m * r) < r / 2); coX(q, `360 : ${n_} = ${r}`, `${m} × ${r} = ${m * r}`, `từ ${vn(m * r - r / 2)}°Đ đến ${vn(m * r + r / 2)}°Đ`); return m; } },
  { id: "dl2", has: "Vào một ngày trong năm, ban ngày dài", right: (q) => { const D = [...q.q.matchAll(/([\d,]+) giờ ở (Xích đạo|\d+°[BN])/g)].map((m) => [viDo(m[2]), val(m[1])]); assert.equal(D.length, 4); const lech = (o) => Math.max(...D.map(([v, g]) => Math.abs(doDaiNgay(v, XICH_VI[o]) - g))), s = [...q.o].sort((a, b) => lech(a) - lech(b)); assert.ok(lech(s[0]) < 0.15 && lech(s[1]) > 3, "số giờ khớp đúng một ngày: " + q.o.map((o) => o + " " + lech(o).toFixed(2))); return s[0]; } },
  { id: "dl2", has: "Đường Xích đạo dài khoảng", right: (q) => { const [s] = so(q.q, "dài khoảng # km"), [t] = so(q.q, "hết một vòng trong # giờ"); coX(q, `${vn(s)} : ${t} = ${vn(s / t)}`); return s / t; } },
  { id: "dl2", has: "Dãy Hi-ma-lay-a được tạo nên khi hai mảng", right: (q) => luaChon(q, MANG["Hi-ma-lay-a"].join(" và ")) },
  { id: "dl2", has: "Nước mưa có khí các-bo-nic thấm qua núi đá vôi", right: (q) => luaChon(q, tuBang(PHONG_HOA, q.q)) },
  { id: "dl2", has: "Dãy U-ran hình thành cách đây hơn", right: (q) => { const [a] = so(q.q, "cách đây hơn # triệu năm"), [b] = so(q.q, "cách đây khoảng # triệu năm"); assert.ok(a > 4 * b && /nay vẫn cao thêm/.test(q.q)); return y4(q, [/^Cả hai dãy núi đều do nội lực nâng lên/, true], [/^U-ran thấp, đỉnh tròn vì đã bị gió, mưa, băng bào mòn rất lâu/, a > b], [/băng hà vẫn đang phá và mài đá/, true], [/chứng tỏ các mảng ở đó đã ngừng di chuyển/, false]); } },
  { id: "dl2", has: "Về những nhân tố ảnh hưởng đến lượng mưa", right: (q) => y4(q, [/^Vùng nằm sâu trong lục địa mà gió từ đại dương không thổi tới được thì thường khô hạn/, true], [/^Vùng có gió Mậu dịch thổi quanh năm là nơi mưa nhiều nhất/, false], [/càng lên cao mưa càng nhiều, cao đến đâu cũng vậy/, false], [/^Sườn núi khuất gió thường khô hơn sườn đón gió/, true]) },
  { id: "dl2", has: "Trạm khí tượng cao hơn bản làng khoảng bao nhiêu mét", right: (q) => { const [a, b] = so(q.q, "chân núi là #°C, ở trạm khí tượng gần đỉnh núi là #°C"), [k, h] = so(q.q, "giảm #°C khi lên cao thêm # m"); coX(q, `${a} − ${b} = ${a - b}`, `${a - b} : ${vn(k)} × ${h} = ${vn(((a - b) / k) * h)}`); return Math.round(((a - b) / k) * h * 1e6) / 1e6; } },
  { id: "dl2", has: "Xin-ga-po nằm gần Xích đạo, trong vùng áp thấp", essay: (q) => { const [a, b] = [so(q.q, "mỗi năm mưa hơn # mm")[0], so(q.q, "chỉ mưa khoảng # mm")[0]]; assert.ok(a > 50 * b && viDo(q.q.slice(q.q.indexOf("Cai-rô"))) === 30); coThang(q, "Vùng áp thấp: không khí nóng ẩm bốc lên cao", "hơi nước ngưng tụ thành mây", "Vùng áp cao: không khí nặng, bị ép xuống", "Gió chỉ thổi ra ngoài", "lấy nước sông Nin", "tưới nhỏ giọt"); coX(q, "bốc lên cao", "ngưng lại thành mây", "bị ép xuống sát mặt đất", "dẫn nước sông Nin", "tưới nhỏ giọt"); } },
]);
/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src); assert.ok(!daKiem.has(q), "mỗi câu một mục kiểm tra");
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(y.length >= 2 && q.x.startsWith("Bài gợi ý: a) ") && y.every((k) => q.x.includes(k + ") ") && q.rubric.some((r) => r.c.startsWith(k + ") "))), "thang chấm, bài gợi ý đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "match") {
        assert.deepEqual(q.r.slice(0, q.l.length), want, "ô phải nối đúng theo thứ tự ô trái"); assert.ok(new Set(q.r).size === q.r.length && q.r.length >= q.l.length, "ô phải không trùng nhau");
      } else {
        assert.equal(q.type, "mc"); assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
MON.forEach((m) => m.kho.forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg) && !Quiz.svg(q.svg).problems.length, "hình chưa được đọc lại, hay app bỏ bớt chi tiết: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<");
  const kh = hinh("mỗi ngày ở một khu nhà cổ"), ac = hinh("cổ đại ghi số bằng cách"), bg = hinh("Bạn Minh lập bảng"), tr = hinh("giữa thiên niên kỉ I TCN"), bb = hinh("Bốn bản đồ nhỏ"), ng = hinh("chiếu sáng suốt 24 giờ"), kv = hinh("Trên lưới kinh, vĩ tuyến"), hm = hinh("một mảng đại dương và một mảng lục địa"), da = hinh("Sơ đồ ghi các đai khí áp"), lp = hinh("Mặt Mô-hô nằm ở đâu");
  assert.throws(() => docCotMuc(doi(kh, ">3 000<", ">3 500<"), "thử"), /không đặt đúng vạch/); assert.deepEqual(Object.keys(docCotMuc(doiNhan(kh, "2022", "2025"), "thử").cot).sort(), ["2022", "2023", "2024", "2025"]); assert.equal(docCotMuc(doiNhan(kh, "2022", "2025"), "thử").cot[2022], 4500);
  assert.equal(docSoAiCap(doi(ac, ">là 10<", ">là 20<"), "thử").gia.vòm, 20); assert.equal(docBang(doiNhan(bg, "Ướp xác", "Châm cứu"), "thử")[2][1], "Châm cứu"); assert.throws(() => docBang(doi(bg, ">Ướp xác<", ">Kĩ thuật ướp xác<"), "thử"), /nằm trong ô/);
  assert.throws(() => docTruc(doi(tr, ">sau CN<", ">TCN<"), "thử"), /không đặt đúng vạch/); assert.equal(docTruc(doiNhan(tr, "(3)", "(4)"), "thử")["(3)"], 500);
  assert.equal(docBonBanDo(doiNhan(bb, "(1)", "(3)"), "thử")["(1)"], "bản đồ – biểu đồ"); assert.equal(docNghieng(doiNhan(ng, "M", "Q"), "thử").M.kieu, "đêm"); assert.throws(() => docNghieng(doiNhan(ng, "Ngày", "Đêm"), "thử"), /đúng bên/);
  assert.throws(() => docKinhVi(doi(kv, ">120°Đ<", ">90°Đ<"), "thử"), /không đặt đúng vạch/); assert.equal(docKinhVi(doiNhan(kv, "H", "K"), "thử").H.kinh, 105); assert.equal(docHaiMang(doiNhan(hm, "Mảng đại dương", "Mảng lục địa"), "thử").chim, "Mảng lục địa");
  assert.throws(() => docDai(doi(da, ">30°N<", ">45°N<"), "thử"), /bảy đai/); assert.equal(docLop(doiNhan(lp, "Lớp (1)", "Lớp (2)"), "thử")["(1)"], "manti"); assert.throws(() => chuHinh(doi(da, ">Áp cao cực<", ">Áp cao cực ở vùng băng tuyết quanh năm<"), "thử"), /tràn/);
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
const boDonVi = (s) => s.replace(/ \((?:cm|km|m|mm|m³|km²|km\/h|giờ|ngày|năm|độ|°C|%)\)/g, "");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 25, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay); niên hiệu Thái Bình, đồng tiền Thái Bình hưng bảo thời Đinh là tên riêng khác
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1288, 1974)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, toà
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s.replace(/[Qq]u[yýỳỷỹỵ]/gu, "")), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình (?:Dương|hưng bảo)|niên hiệu Thái Bình/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ XI, 22 – 6): " + s);
    // tên gọi như sách: Trung Hoa cho nền văn minh cổ; bán cầu Bắc, bán cầu Nam; các-bo-nic, o-xy, ni-tơ
    assert.ok(!/bắc bán cầu|nam bán cầu|cacbonic|cacbon|ôxi|oxi(?![\p{L}])|nitơ|khí hậu trái đất/iu.test(s), at + ": tên gọi khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
  // số liệu, tư liệu người soạn đặt ra thì đề ghi rõ
  if (/Biểu đồ cột|Bốn trạm khí tượng/.test(q.q)) assert.ok(/số liệu tự đặt/.test(q.q), at + ": ghi “số liệu tự đặt”");
  if (/^Đọc (?:hai đoạn|tư liệu)/.test(q.q)) assert.ok(/người soạn viết/.test(q.q), at + ": ghi “người soạn viết”");
}));
// Lịch sử: trước Công nguyên viết tắt “TCN” như sách, trừ câu có hình giải thích chữ viết tắt
LS.kho.forEach((q) => assert.ok(!chu(q).some((s) => /trước Công nguyên/.test(s)) || /TCN: trước Công nguyên/.test(q.q), ten.get(q) + ": viết “TCN”"));

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE;
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  // đúng chữ các chủ đề đầu của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  assert.deepEqual(Object.keys(m.ck1M).slice(0, CHU_DE.length), CHU_DE, m.ma + ": chữ chủ đề như kho cuối kì I");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề” rút 10 câu)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.split(/(?<=\.) /).length <= 3 && note.length <= 400, id + ": lời dặn một đến ba câu");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  assert.ok(!m.pool.note, m.ma + ": đề ngẫu nhiên không có câu riêng thì không ghi lời dặn vào file");
  // chủ đề ghép từ tên bài, tên chương, chủ đề của mục lục (README của cuốn ở OnUp-Book); các bài của chủ đề đúng là các bài thuộc các mục đó
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Chủ đề|Chương|Bài) \d+\. /, "");
  m.BAI.forEach(([t, , muc]) => { const g = muc.map(boSo).join(". ").toLowerCase(); assert.equal(g, (m.GON[t] || t).toLowerCase(), m.ma + ": chủ đề ghép từ các mục của mục lục: " + t); assert.ok((m.GON[t] || t).endsWith(t), "tên rút gọn là phần cuối của tên bài"); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else if (/^(?:Chủ đề|Chương) \d+\. /.test(s)) muc = s; else muc = ""; }); });
    m.BAI.forEach(([t, bai, cac]) => {
      const thuoc = Object.keys(BL).map(Number).filter((k) => cac.includes(BL[k].muc) || cac.includes("Bài " + k + ". " + BL[k].ten)).filter((k) => !m.KHONG[k] && !(m === DL && k === 10));
      assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục");
      cac.forEach((x) => assert.ok(Object.entries(BL).some(([k, v]) => v.muc === x || "Bài " + k + ". " + v.ten === x), m.ma + ": “" + x + "” có trong mục lục"));
    });
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
    // Bài 10 (sau phạm vi) cùng Chương 4 nhưng cũng là bài thực hành
    if (m === DL) assert.ok(/^Thực hành/.test(BL[10].ten) && BL[10].muc === "Chương 4. Khí quyển", "Bài 10 Địa lí là bài thực hành của Chương 4");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Lịch sử thêm câu nối cột
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].concat(m === LS ? "match" : []).includes(q.type)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id), d = (t) => qs.filter((q) => q.type === t).length; assert.ok(d("tf4") >= 3 && d("num") >= m.NUM && d("essay") === 1 && qs.some((q) => q.svg), id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận, có câu có hình"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // hai câu tự luận ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận (như tests/toan10-gk1.js)
  const TL = m.kho.filter((q) => q.type === "essay"), oTL = [...new Set(TL.map((q) => q.topic))];
  assert.ok(TL.length === 2 && oTL.length === 2 && TL.every((q) => q.lv === 3 && m.kho.some((p) => p.topic === q.topic && p.lv === 3 && p.type !== "essay")), m.ma + ": câu tự luận ở hai ô Vận dụng khác nhau: " + oTL);
  TL.forEach((q) => assert.ok(m === LS ? /^Bạn hãy đọc tình huống và trả lời câu hỏi\. /.test(q.q) : /^Trình bày lời giải\. /.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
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
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= oTL.length);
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/lichsu-diali10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 6-lsdl.js, 8-lsdl.js,
   11-lichsu.js, 11-diali.js, 12-lichsu.js, 12-diali.js (cả câu “Lớp 10 · …” của đề thi thử) hay của mọi kho lớp 10 khác, và số cặp chung từ một nửa số
   cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các
   file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["ý nào đúng, ý nào sai", "mỗi ý sau đúng hay sai", "nhận xét nào đúng", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy đọc tình huống và trả lời câu hỏi", "trình bày lời giải"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-lsdl.js", "8-lsdl.js", "11-lichsu.js", "11-diali.js", "12-lichsu.js", "12-diali.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^10-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["người trung hoa", "người ấn độ", "giá trị của", "các mảng kiến", "mảng kiến tạo", "vỏ trái đất"]);
// đã xem tay (Phiên N10-gk1-lichsu-diali): câu về dải hội tụ nhiệt đới nói “hai khối khí này không khác nhau nhiều”, không nhắc frông
const DA_XEM = ["dl2#20 → dl1#21: hai khối khí"];
// với kho cuối kì I: không có dòng nào
const DA_XEM_CHU_DE = [];
// tên riêng nhiều chữ (người, nơi chốn, công trình, tác phẩm): mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = [
  // Lịch sử
  "Ai Cập", "Ấn Độ", "Trung Hoa", "Trung Quốc", "Hy Lạp", "Hà Nội", "Thăng Long", "Đông Nam Á", "Ngô Quyền", "Trần Quốc Tuấn", "Bạch Đằng", "Đinh Tiên Hoàng", "Tần Thuỷ Hoàng", "Thái Bình hưng bảo", "Tử Cấm Thành", "Thập Tam Lăng", "Vạn Lý Trường Thành", "Di Hoà Viên",
  "Lý Bạch", "Đỗ Phủ", "Bạch Cư Dị", "Khổng Tử", "Lão Tử", "Mặc Tử", "Tư Mã Thiên", "Hoa Đà", "Trương Trọng Cảnh", "La Quán Trung", "Thi Nại Am", "Tào Tuyết Cần", "Tam quốc diễn nghĩa", "Thuỷ hử", "Ma-ha-bha-ra-ta", "Ra-ma-y-a-na", "I-li-át", "Ô-đi-xê", "Sơ-kun-tơ-la", "Vê-đa",
  "Rô-sét-ta", "Săm-pô-li-ông", "Tu-tan-kha-mun", "Nê-phéc-ti-ti", "Ghi-da", "Mi-lô", "Kha-rốt-thi", "Bra-mi", "Ta-giơ Ma-han", "Ph. Ăng-ghen", "Mi-ken-lăng-giơ",
  // Địa lí
  "Trái Đất", "Mặt Trời", "Mặt Trăng", "Xích đạo", "bán cầu Bắc", "bán cầu Nam", "Thái Bình Dương", "Nam Mỹ", "Bắc Mỹ", "Âu – Á", "Ấn Độ – Ô-xtrây-li-a", "Nam Cực", "Na-xca", "Hi-ma-lay-a", "U-ran", "An-đét", "Ác-hen-ti-na", "Xanh Pê-téc-bua",
  "Xin-ga-po", "Cai-rô", "gió Mậu dịch", "gió Đông cực", "Mô-hô", "Nam Á"
];
// cụm từ chung của môn: tên chủ đề, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_LS, ...CHU_DL, "mỗi ý sau đúng hay sai", "bạn hãy đọc tình huống và trả lời câu hỏi", "trình bày lời giải", "số liệu tự đặt", "người soạn viết", "một số câu cần máy tính cầm tay", "trường kiểm tra khác thì xem đề cương",
  "lịch sử được con người nhận thức", "di sản văn hoá phi vật thể", "Giáo dục kinh tế và pháp luật", "đường chuyển ngày quốc tế", "dải hội tụ nhiệt đới", "áp cao cận chí tuyến", "áp thấp xích đạo", "áp thấp ôn đới", "múi giờ số"];

// chuẩn hoá chữ để so: bỏ dấu, gộp nguyên âm (chữ OCR hay sai dấu); tên riêng nhiều chữ (GOP) tính là một từ; cụm chung (TU_CHUNG) thay bằng dấu ngăn.
// Chuỗi so phải có ít nhất 5 từ có chữ
const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = [...new Set(GOP.map(boDau))].sort((a, b) => b.length - a.length), TU_CHUNG_ = [...new Set(TU_CHUNG.map((p) => " " + boDau(p) + " "))].sort((a, b) => b.length - a.length);
const nho = new Map();
const khongDau = (s) => { const k = String(s); let v = nho.get(k); if (v !== undefined) return v; let t = " " + boDau(k) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  v = t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim(); nho.set(k, v); return v; };
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };

/* ---------- so với kho cuối kì I cùng môn ----------
   Câu cùng chủ đề không trùng đề bài, không trùng đáp án (kể cả đáp án số cùng đơn vị); đề bài không có chuỗi 6 từ nào trùng đề bài của kho
   cuối kì I (Rút ra N9-gk1-toan). */
{
  const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), trung_ = [];
  MON.forEach((m) => m.kho.forEach((q) => {
    m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung_.push(at + "đề bài trùng");
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung_.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trung_.push(at + "đáp án số trùng");
    });
    m.ck1.forEach((p) => { const s = " " + khongDau(p.q) + " ", c6 = chuoi(q.q, 6).filter((c) => s.includes(" " + c + " ")); if (c6.length) trung_.push(ten.get(q) + " ~ " + ten.get(p) + ": chuỗi 6 từ của đề bài: " + c6.join(" | ")); });
  }));
  assert.deepEqual(trung_, [], "câu trùng câu của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có câu
   tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét. Đề “Ôn chủ đề” rút chung câu cùng chủ đề của kho này và kho
   cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở
   vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án
   bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và
   chuỗi chung của môn CUM_CHUNG; đáp án chỉ có số thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:km²|km\\/h|m³|m²|km|cm|mm|°C|năm|giờ|ngày|triệu|lượt|người|m|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const NOTES = MON.map((m) => { const o = { q: m.ki + "-note", x: bank(m.DE[0]).note, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; });
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /\p{L}{2}/u.test(q.o[0])) { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], p.l || [], p.r || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = new Set(m.kho), on = m.kho.concat(m.ck1.filter((q) => m.CHU_DE.includes(q.topic))).filter((q) => q.type !== "essay");
  const r2 = doLo(on, Object.assign({}, m.ck1M, m.M), (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay.has(p) !== cuaKhoNay.has(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLoCD.join("\n") + "\nĐáp án bằng số:\n" + lo.concat(loCD).join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const ls = tim("Các nền văn minh sớm nhất của loài người"), dl = tim("môn Địa lí được xếp vào nhóm môn nào");
  assert.deepEqual(thuLo([tim("Bản đồ M có tỉ lệ"), gia(dl, "Hai nơi cách nhau trên giấy là 17,5 cm.")]), ["17,5 cm"]);
  assert.deepEqual(thuLo([tim("Bản đồ M có tỉ lệ"), gia(dl, "Hai nơi cách nhau là 17,5 km.")]), []);
  assert.deepEqual(thuLo([tim("Chữ cổ được khắc trên đồ đồng"), gia(ls, "Người Trung Hoa có kim văn.")]), ["kim văn"]);
  assert.ok(thuLo([tim("dựa chủ yếu vào di tích, lễ hội"), gia(ls, "Du lịch văn hoá đưa khách tới đây.")]).includes("du lịch văn"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn, nếu có OnUp-Book ---------- */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho), CO = process.env.DO_SACH || process.env.DO_KHO ? [8, 6] : [8];
// mọi chuỗi k từ của hai kho (cả lời dặn, mỗi lời dặn một lần) → các chỗ có chuỗi đó
const cua = new Map(); CO.forEach((k) => { const m = new Map(); tatCa.concat(NOTES).forEach((q) => chu(q).forEach((s) => chuoi(s, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add(ten.get(q)))))); cua.set(k, m); });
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
MON.forEach((m) => console.log(`${m.ten} 10 giữa học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "match").length} câu nối cột, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; ` +
  `đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
