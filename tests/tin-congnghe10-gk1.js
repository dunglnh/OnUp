// Kiểm tra ngân hàng Tin học 10 và Công nghệ 10 giữa học kì I của Phiên N10-gk1-tin-congnghe (data/banks/10-tin.js, data/banks/10-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali10-gk1.js (kho không có
// câu riêng, bảng TRA, so với kho cuối kì I cùng môn) và tests/tin-congnghe10-ck1.js (bảng kẻ ô, sơ đồ khối có phản hồi, biểu thức lôgic). Số đề,
// số câu lấy từ danh mục.
// Mọi câu đều có kiểm tra: câu hỏi điều sách nêu thì tra bảng TRA (đoạn chữ của câu, đáp án, cụm chữ của sách in năm 2026 làm căn cứ); câu có phép
// tính, có hình, câu trả lời ngắn, đúng/sai 4 ý, nối cột, sắp xếp, tự luận thì ở CHECKS: số liệu đọc từ chữ của đề hay từ hình, đáp án tính lại (so
// với ans, o[0], r của câu nối cột, o của câu sắp xếp hoặc 4 ý; câu tự luận so với thang chấm và bài gợi ý).
// Tin học (Bài 1–11 trừ bài thực hành 7, 10): đổi GB, MB, byte, bit, thời gian tải; giá trị theo hàng của số nhị phân, đổi hai chiều, thêm bit 0, bộ quả cân
// 1, 2, 4… ứng với chữ số nhị phân; số kí tự tiếng Việt thiếu trong ASCII đếm bằng code, mã Unicode hỏi thẳng máy; dung lượng ảnh, âm thanh, hình
// quay; biểu thức lôgic thử mọi bộ giá trị; số máy nhiễm mã độc, bản ghi của cảm biến, tiền mua quyền sử dụng. Hình đọc lại bằng code: dải ô nhị phân,
// hình vuông và hình tròn (thử từng điểm của lưới với từng biểu thức), bảng chân trị có một dòng ghi sai, sơ đồ mạng của nhà kính.
// Công nghệ (Thiết kế và công nghệ, Bài 1–5): điện để bơm nước, xăng máy phát, điện của nhà máy thuỷ điện, điện gió, chiều dài dây khi thể tích không đổi, sản
// phẩm tốt của hai máy, tháng hoà vốn, điểm có hệ số; loại công nghệ, tiêu chí đánh giá, dạng biến đổi năng lượng theo bảng ghi trong script. Hình đọc
// lại: sơ đồ khối (chiều mũi tên, đường phản hồi), bảng số liệu.
// Rồi: phép tính viết trong lời giải; chữ (số, dấu thanh kiểu sách, không cấp huyện, tỉnh đã nhập); lời dặn (X86); môn, lịch thi, phạm vi của gk1-l10;
// ma trận 10 – 8 – 7, chủ đề đúng chữ các chủ đề đầu của kho cuối kì I và lấy từ tên bài ở mục lục, mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong
// kho; dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, hai câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử; câu cùng chủ
// đề không trùng đáp án câu của kho cuối kì I, đề bài không có chuỗi 6 từ trùng kho đó, không gần trùng câu của các kho Tin học lớp 6–9, 11, 12, Công
// nghệ lớp 8, 9, 11, 12 và mọi kho lớp 10; dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (DA_XEM), giữa câu cùng chủ đề của kho này và kho cuối kì I
// (DA_XEM_CHU_DE), các chỗ lộ theo nghĩa đã gặp (LO_NGHIA); không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của
// kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/tin-congnghe10-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, tên các bài đó trong mục lục (README của cuốn ở OnUp-Book): mọi từ của chủ đề có trong tên các bài, theo
   đúng thứ tự; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; NUM: số câu trả lời ngắn ít nhất của mỗi đề; DANG: dạng câu của môn; NHAC: các ý lời
   dặn phải có. */
const CHU_TI = ["Thông tin và xử lí thông tin. Thiết bị thông minh", "Dữ liệu văn bản. Hệ nhị phân và dữ liệu số nguyên", "Dữ liệu lôgic. Dữ liệu âm thanh và hình ảnh",
  "Mạng máy tính. An toàn trên không gian mạng. Tôn trọng bản quyền"];
const CHU_CN = ["Công nghệ và đời sống. Hệ thống kĩ thuật", "Công nghệ phổ biến", "Một số công nghệ mới. Đánh giá công nghệ"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-10", ki: "ti", PHAM_VI: "Tin học: Bài 1–11 (trường không kiểm tra Bài 3–6 thì xem đề cương của trường).", NUM: 4, DANG: ["mc", "tf4", "num", "match", "order", "essay"],
    BAI: [[CHU_TI[0], [1, 2], ["Bài 1. Thông tin và xử lí thông tin", "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội"]],
      [CHU_TI[1], [3, 4], ["Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản", "Bài 4. Hệ nhị phân và dữ liệu số nguyên"]], [CHU_TI[2], [5, 6], ["Bài 5. Dữ liệu lôgic", "Bài 6. Dữ liệu âm thanh và hình ảnh"]],
      [CHU_TI[3], [8, 9, 11], ["Bài 8. Mạng máy tính trong cuộc sống hiện đại", "Bài 9. An toàn trên không gian mạng", "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền"]]],
    KHONG: { 7: /^Thực hành/, 10: /^Thực hành/ }, NHAC: ["Tin học 10, Bài 1–11 (trừ bài thực hành):", "không kiểm tra Bài 3–6", "theo đề cương của trường", "Một số câu cần máy tính cầm tay."] },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-10-thiet-ke-va-cong-nghe", ki: "cn", PHAM_VI: "Công nghệ: Thiết kế và công nghệ Bài 1–5.", NUM: 3, DANG: ["mc", "tf4", "num", "essay"],
    BAI: [[CHU_CN[0], [1, 2], ["Bài 1. Công nghệ và đời sống", "Bài 2. Hệ thống kĩ thuật"]], [CHU_CN[1], [3], ["Bài 3. Công nghệ phổ biến"]], [CHU_CN[2], [4, 5], ["Bài 4. Một số công nghệ mới", "Bài 5. Đánh giá công nghệ"]]],
    KHONG: {}, NHAC: ["Công nghệ 10 – Thiết kế và công nghệ, Bài 1–5:", "chỉ kiểm tra đến Bài 4", "kiểm tra cả Bài 6–7 thì ôn thêm đề cuối kì I", "lớp bạn học sách Công nghệ trồng trọt thì ôn theo sách đó", "Một số câu cần máy tính cầm tay."] }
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
const [TI, CN] = MON;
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
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
const thuong = (s) => String(s).normalize("NFC").toLowerCase();

/* ---------- bảng theo sách ----------
   TRA: mỗi dòng là [đề (ti1, ti2, cn1, cn2), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ]. KIEU_DL: kiểu dữ liệu của từng loại thông tin (Tin học
   Bài 3, Hình 3.2, và Bài 5 với dữ liệu chỉ có hai trạng thái); AP_LUC, CAT_GOT các công nghệ gia công kim loại (Công nghệ Bài 3, tr. 16); DOI_NANG_LUONG
   thiết bị đổi điện năng thành dạng nào (Bài 3, tr. 20). Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ của cuốn. */
const TRA = [
  // ---- Tin học, Đề 1 ----
  ["ti1", "lưu bài hát dưới dạng dữ liệu số", "Thẻ nhớ trong điện thoại", ["các bài hát đều không dùng dữ liệu số"]],
  ["ti1", "Phát minh nào ra đời đầu những năm 1990", "World Wide Web", ["giúp phổ cập Internet"]],
  ["ti1", "Phần mềm, trò chơi bán qua mạng hầu như không tốn nguyên liệu", "Kinh tế tri thức", ["lấy tri thức làm động lực"]],
  ["ti1", "Trạm thứ nhất đo mực nước hồ", "Dữ liệu khác nhau vẫn cho được cùng một thông tin", ["Việc xử lí các bộ dữ liệu khác nhau cũng có thể", "cũng có thể đưa đến cùng một thông tin"]],
  ["ti1", "Vì sao phải số hoá âm thanh", "Bộ nhớ chỉ cất giữ được các số 0 và 1", ["thanh trong máy tính cần được lưu trữ dưới dạng số hoá"]],
  ["ti1", "có mã màu RGB là (255, 255, 255)", "Màu trắng", ["Màu trắng có mã (255, 255, 255)"]],
  ["ti1", "Một ngân hàng nối mạng các chi nhánh", "Mạng diện rộng (WAN)", ["và mạng diện rộng (Wide Area Network", "Internet là mạng diện rộng có quy mô toàn cầu", "Mạng LAN có phạm vi địa lí nhỏ như gia đình"]],
  ["ti1", "xâm phạm quyền của người khác", "Đăng số điện thoại bạn cùng lớp mà chưa hỏi", ["Công bố thông tin cá nhân hay tổ chức mà không được phép"]],
  ["ti1", "mọi tệp bị đổi đuôi lạ", "Mã độc đã mã hoá các tệp để tống tiền", ["bằng cách mã hoá toàn bộ thông tin"]],
  ["ti1", "Cửa hàng hoa của chị Thu", "Chỉ trả tiền tháng cần dùng, khỏi phải mua máy", ["chỉ trả tiền theo mức sử dụng"]],
  ["ti1", "Một virus nằm trong tệp trò chơi", "Virus chỉ hoạt động khi phần mềm chứa nó được chạy", ["Khi chạy một phần mềm đã nhiễm virus"]],
  // ---- Tin học, Đề 2 ----
  ["ti2", "Nhà Nga có bốn đồ dùng sau", "Robot hút bụi tự tránh bàn ghế, nối Wi-Fi", ["có thể hoạt động tự chủ", "tự thích ứng với hoàn cảnh", "năng kết nối với các thiết bị khác để trao"]],
  ["ti2", "Nhờ thành tựu nào của ngành Tin học", "Ngôn ngữ lập trình bậc cao", ["ra các ngôn ngữ bậc cao giúp người lập trình", "mà không cần biết đến các lệnh máy"]],
  ["ti2", "Robot lặn xuống đáy biển", "Tự động hoá công việc nguy hiểm", ["Robot là một ví dụ điển hình về thành công của tự động hoá"]],
  ["ti2", "đưa một bài phát biểu vào máy", "Đọc cho phần mềm nhận dạng tiếng nói ghi lại", ["nhận dạng âm thanh và tạo ra văn bản"]],
  ["ti2", "số hoá một bức tranh vẽ trên giấy", "Máy quét", ["tệp hình ảnh từ máy quét là dữ liệu", "Việc số hoá hình ảnh có thể thực hiện bằng các thiết bị số"]],
  ["ti2", "Xe buýt gắn thiết bị tự gửi vị trí", "Internet vạn vật (IoT)", ["còn gọi là Internet vạn vật"]],
  ["ti2", "dễ làm lộ mật khẩu nhất", "Ghi mật khẩu lên giấy dán cạnh màn hình", ["Không ghi chép thông tin cá nhân ở những nơi mà người khác có thể đọc"]],
  ["ti2", "Trong Luật Sở hữu trí tuệ của nước ta", "Quyền tác giả", ["chính thức đó là quyền tác giả"]],
  ["ti2", "Mấy tài khoản ẩn danh ghép ảnh xấu", "Chụp lại bình luận, kể với bố mẹ hoặc thầy cô", ["hãy chia sẻ với người thân hoặc thầy cô", "tranh luận với kẻ bắt nạt trên diễn đàn"]],
  ["ti2", "không vi phạm bản quyền", "Tải về ứng dụng được tác giả cho dùng miễn phí", ["không mua quyền sử dụng phần mềm"]],
  // ---- Công nghệ, Đề 1 ----
  ["cn1", "thuộc khoa học tự nhiên", "Thiên văn học", ["Vật lí, Hoá học, Sinh học, Thiên văn học"]],
  ["cn1", "Khi một công nghệ đột phá như động cơ hơi nước", "Một cuộc cách mạng công nghiệp", ["Khi có sự đột phá về công nghệ, đó là thời điểm diễn ra cách mạng công nghiệp"]],
  ["cn1", "Tấm pin mặt trời trên mái nhà cũng là một hệ thống", "Điện cho cả nhà dùng", ["Đầu ra: vật liệu; năng lượng; thông tin đã xử lí"]],
  ["cn1", "thiết bị bay chụp ảnh", "Kĩ thuật dùng lại công nghệ đã có", ["công nghệ hiện có lại là cơ sở quan trọng của kĩ thuật"]],
  ["cn1", "Nhà máy nấu chảy sắt vụn trong lò điện", "Công nghệ luyện kim", ["Công nghệ luyện kim là công nghệ điều chế kim loại, hợp kim", "các loại quặng hoặc từ các nguyên liệu khác"]],
  ["cn1", "không thuộc lĩnh vực luyện kim, cơ khí", "Truyền thông không dây", ["Công nghệ truyền thông không dây là công nghệ"]],
  ["cn1", "Ở nhà máy bánh, robot tự gắp bánh", "Điều khiển và tự động hoá", ["là các dây chuyền sản xuất tự động"]],
  ["cn1", "thợ nung sáng rực hai đầu nhưng không để chảy", "Hàn áp lực", ["nung nóng đến trạng thái dẻo thì phải dùng ngoại lực ép lại"]],
  ["cn1", "bóng đèn sợi đốt sáng một lúc", "Phần lớn điện năng bị biến thành nhiệt", ["khi dòng điện đi qua sợi đốt, điện năng"]],
  ["cn1", "100 000 nắp chai nước ngọt", "Dập bằng khuôn thép", ["là công nghệ dựa vào tính dẻo của kim loại, dùng ngoại lực"]],
  ["cn1", "cần đến công nghệ nano", "Đưa thuốc tới đúng tế bào bị bệnh", ["tiêu diệt chúng ở cấp độ tế bào"]],
  ["cn1", "Phần mềm tự xem ảnh chụp phổi", "Trí tuệ nhân tạo", ["hoạt động trí tuệ của con người bằng máy móc"]],
  ["cn1", "Một máy đóng gói chạy cả năm", "Độ tin cậy", ["đánh giá về độ chính xác, khả năng ổn định"]],
  ["cn1", "Công nghệ A rẻ nhưng xả nhiều nước thải", "Chưa xét cái hại cho sông hồ, người dân", ["đánh giá sự tác động của công nghệ"]],
  ["cn1", "Bà ngoại Nam mắt kém", "Phím to, chữ to, pin dùng được nhiều ngày", ["các tiêu chí đối với các loại sản phẩm công nghệ khác nhau cũng khác nhau"]],
  // ---- Công nghệ, Đề 2 ----
  ["cn2", "Thiết kế cầu, đập nước, hầm qua núi", "Kĩ thuật xây dựng", ["kĩ thuật cơ khí, kĩ thuật điện, kĩ thuật xây dựng, kĩ thuật hoá học"]],
  ["cn2", "Máy tính tiền ở siêu thị có đầu vào", "Mã vạch trên gói hàng", ["Đầu vào: vật liệu; năng lượng; thông tin cần xử lí", "Đầu ra: vật liệu; năng lượng; thông tin đã xử lí"]],
  ["cn2", "Cáp quang dưới biển", "Vận chuyển thông tin", ["biến đổi, vận chuyển, lưu trữ vật liệu, năng lượng, thông tin"]],
  ["cn2", "Máy hơi nước chạy đã mấy chục năm", "Kĩ thuật mở đường cho khoa học", ["kĩ thuật thúc đẩy phát triển khoa học"]],
  ["cn2", "là hệ thống kĩ thuật mạch kín", "Ô tô tự tăng, giảm ga để luôn chạy 80 km/h", ["hệ thống kĩ thuật mạch kín thường được sử dụng nhiều trong lĩnh vực điều khiển"]],
  ["cn2", "khuôn hình ống đang quay nhanh", "Đúc li tâm", ["đúc li tâm; đúc áp lực; đúc khuôn mẫu nóng chảy"]],
  ["cn2", "Xưởng dùng tia lửa điện ăn mòn", "Gia công cắt gọt", ["gia công bằng tia lửa điện, bằng tia nước"]],
  ["cn2", "Thuỷ điện, điện gió, nhiệt điện khác nhau", "Đều biến năng lượng khác thành điện năng", ["biến đổi các năng lượng khác thành điện năng"]],
  ["cn2", "Vì sao thợ rèn phải nung đỏ", "Sắt nóng dẻo hơn nên dễ đổi hình mà không nứt", ["là công nghệ dựa vào tính dẻo của kim loại, dùng ngoại lực"]],
  ["cn2", "Trạm đo mưa trên đỉnh núi", "Lắp sim 4G, gửi qua sóng di động", ["Công nghệ mạng di động"]],
  ["cn2", "Đèn, khoá cửa, điều hoà trong nhà nối mạng", "Internet vạn vật", ["trao đổi dữ liệu với nhau giữa các máy tính"]],
  ["cn2", "Kiểu dáng đẹp, màu sắc hợp với căn phòng", "Tính thẩm mĩ", ["Tính thẩm mĩ của sản phẩm công nghệ"]],
  ["cn2", "Trước khi mua máy giặt, nhà Nam so sánh", "Chọn được loại hợp với gia đình mình", ["Lựa chọn các thiết bị công nghệ phù hợp cho bản thân hoặc cho gia đình"]],
  ["cn2", "Ở một vùng rau lâu nay vẫn tưới bằng thùng", "Tưới nhỏ giọt, đất khô thì vòi tự mở", ["có giải pháp kĩ thuật phát triển hơn so với công nghệ hiện tại"]],
  ["cn2", "Tấm pin mặt trời không phát điện vào buổi tối", "Trường dùng nhiều điện nhất đúng lúc có nắng", ["năng lượng mặt trời, năng lượng địa nhiệt"]],
  ["cn2", "Một trại gà muốn quạt tự chạy", "Cảm biến nhiệt, công tắc tự động, kết nối Internet", ["khả năng gửi hoặc nhận thông tin và tự động hoạt động"]]
];
const KIEU_DL = { "Hình ảnh": /^Ảnh/, "Số": /^Cân nặng$/, "Văn bản": /^Tên/, "Lôgic": /hay chưa$/ };
const AP_LUC = ["cán", "kéo", "rèn", "dập"], CAT_GOT = ["tiện", "phay", "bào", "mài"];
const DOI_NANG_LUONG = { "chuyển động quay": /Máy khoan|[Qq]uạt/, "nhiệt": /Bàn là|Nồi cơm/, "ánh sáng": /[Đđ]èn LED/ };
const SACH_CO = {
  "tin-hoc-10": ["tiếng Việt còn có 134 nguyên âm có dấu thanh", "Các kiểu dữ liệu thường gặp là văn bản, số, hình ảnh, âm thanh và lôgic", "chữ số 1 ở vị trí thứ k kể từ phải sang trái", "với ba bit 0 bổ sung thêm bên trái cho đủ 8 bit", "giữ nguyên 128 kí tự cũ", "Mã hoá dữ liệu", "Giải mã kết quả",
    "là mệnh đề có giá trị đúng nếu cả p và q đều đúng", "chia sẻ một tin vi phạm luật cũng là vi phạm luật", "CMCN lần thứ nhất", "độ sâu màu 24 bit", "Quét nhanh (Quick scan)", "Quét hết (Full scan)", "Bước 1: Lấy mẫu", "ví dụ 256 mức", "vô hiệu hoá các biện pháp kĩ thuật do chủ sở hữu", "Ảnh xám thông dụng có độ sâu màu 8 bit"],
  "cong-nghe-10-thiet-ke-va-cong-nghe": ["Những công nghệ của gia công áp lực là cán, kéo, rèn và dập", "biến đổi điện năng thành quang năng", "biến đổi năng lượng điện sang cơ năng", "ở dạng quay đặc trưng là động cơ điện", "bị lệ thuộc vào công nghệ", "tình trạng thất nghiệp", "kim loại thành trạng thái lỏng, sau đó rót vào khuôn", "là phôi đúc", "chuyển mô hình thiết kế đến phần mềm CAM", "xử lí những vấn đề về môi trường", "sử dụng sóng điện từ trong không gian"]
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
const doan = (svg) => tags(svg, "line").map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2, w: +l["stroke-width"], stroke: l.stroke, dash: l["stroke-dasharray"] || "" }));
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const gan2 = (a, b, e = 0.03) => Math.abs(a - b) < e;
const kcDoan = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return kc(p, [a[0] + t * dx, a[1] + t * dy]); };
const dau = (l) => [[l.x1, l.y1], [l.x2, l.y2]];
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js); hình rộng không quá 340
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg); assert.ok(v[2] <= 340, at + ": hình rộng không quá 340");
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const xong = (svg, at, v) => { chuHinh(svg, at); daDoc.add(svg); return v; };
/* Bảng kẻ ô (như tests/tin-congnghe10-ck1.js): đường kẻ mảnh tô ink ngang hết bề rộng, dọc hết chiều cao; các hàng cao bằng nhau; mỗi ô một chữ cách mép trái ô 6, cách mép
   trên 18, vừa ô; hàng đầu chữ đậm. Trả về mảng các hàng. */
const docBang = (svg, at) => {
  const L = doan(svg), T = texts(svg); assert.ok(L.length && L.every((l) => l.stroke === "ink" && l.w === 1 && !l.dash), at + ": đường kẻ mảnh tô ink");
  const N = L.filter((l) => l.y1 === l.y2), D = L.filter((l) => l.x1 === l.x2), Y = N.map((l) => l.y1).sort((a, b) => a - b), X = D.map((l) => l.x1).sort((a, b) => a - b);
  assert.ok(N.length + D.length === L.length && N.every((l) => l.x1 === X[0] && l.x2 === X[X.length - 1]) && D.every((l) => l.y1 === Y[0] && l.y2 === Y[Y.length - 1]) && Y.every((y, i) => i < 1 || y - Y[i - 1] === Y[1] - Y[0]), at + ": kẻ hết bề rộng, chiều cao, các hàng đều nhau");
  const o = Y.slice(1).map(() => X.slice(1).map(() => null));
  T.forEach((t) => { const c = X.findIndex((x) => gan2(t.x, x + 6)), r = Y.findIndex((y) => gan2(t.y, y + 18)); assert.ok(c >= 0 && r >= 0 && c < X.length - 1 && r < Y.length - 1 && o[r][c] === null && hopChu(t)[2] <= X[c + 1] - 2, at + ": chữ “" + t.t + "” trong một ô, vừa ô"); assert.equal(t.b, r === 0, at + ": chữ đậm chỉ ở hàng đầu"); o[r][c] = t.t; });
  assert.ok(o.every((h) => h.every((c) => c !== null)), at + ": ô nào cũng có chữ"); return xong(svg, at, o);
};
// bảng có hàng đầu là tên cột, cột đầu là tên hàng: { tên cột: { tên hàng: chữ trong ô } }
const theoCot = (B) => { [B[0], B.map((h) => h[0])].forEach((t) => assert.equal(new Set(t).size, t.length, "tên cột, tên hàng không trùng nhau")); return Object.fromEntries(B[0].slice(1).map((c, j) => [c, Object.fromEntries(B.slice(1).map((h) => [h[0], h[j + 1]]))])); };
/* Các dải ô nhị phân: mỗi dải một hàng ô vuông bằng nhau, cách đều, tên dải ở bên trái; ô tô acc (0,6) là 1, ô nền surface là 0; các dải thẳng hàng ở mép phải (hàng đơn vị).
   Trả về { tên dải: "1100" }. */
const docDaiO = (svg, at) => {
  const O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, bit: r.fill === "acc" && r["fill-opacity"] === "0.6" ? "1" : r.fill === "surface" ? "0" : assert.fail(at + ": ô tô acc hay để nền") })), Y = [...new Set(O.map((o) => o.y))];
  assert.ok(O.every((o) => o.w === O[0].w && o.h === o.w), at + ": các ô vuông bằng nhau"); const ra = {}, phai = Math.max(...O.map((o) => o.x));
  Y.forEach((y) => { const H = O.filter((o) => o.y === y).sort((a, b) => a.x - b.x), ten_ = mot(texts(svg).filter((t) => t.y > y && t.y < y + H[0].h && hopChu(t)[2] < H[0].x), at + ": tên dải");
    assert.ok(H.every((o, i) => i < 1 || o.x - H[i - 1].x === H[1].x - H[0].x) && H[H.length - 1].x === phai, at + ": các ô cách đều, thẳng hàng đơn vị"); ra[ten_.t] = H.map((o) => o.bit).join(""); });
  assert.equal(Object.keys(ra).length, texts(svg).length, at + ": mỗi dải một tên"); return xong(svg, at, ra);
};
/* Hình vuông và hình tròn cắt nhau: tô vẽ theo thứ tự (hình vuông tô acc 0,6, hình tròn nền surface đè lên, viền hình vuông vẽ lại). Trả về ba hàm (x, y) → có hay không: trong hình
   vuông, trong hình tròn, ở phần tô màu; cùng khung để rải lưới điểm. */
const docVuongTron = (svg, at) => {
  const R = tags(svg, "rect"), C = mot(tags(svg, "circle"), at + ": một hình tròn"), nenV = mot(R.filter((r) => r.fill === "acc" && r["fill-opacity"] === "0.6"), at + ": phần tô"), vien = mot(R.filter((r) => r.fill === "none" && r.stroke === "ink"), at + ": viền hình vuông");
  assert.ok(["x", "y", "width", "height"].every((k) => nenV[k] === vien[k]) && nenV.width === nenV.height && C.fill === "surface" && C.stroke === "ink" && svg.indexOf('fill="acc"') < svg.indexOf("<circle") && svg.indexOf("<circle") < svg.indexOf('fill="none"'), at + ": hình vuông tô màu, hình tròn che lên, viền hình vuông vẽ sau");
  const V = (x, y) => x > +vien.x && x < +vien.x + +vien.width && y > +vien.y && y < +vien.y + +vien.height, T = (x, y) => Math.hypot(x - +C.cx, y - +C.cy) < +C.r;
  return xong(svg, at, { V, T, to: (x, y) => (T(x, y) ? false : V(x, y)), khung: /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number) });
};
/* Sơ đồ khối (như docPhanHoi của tests/tin-congnghe10-ck1.js): khối là hình chữ nhật (chữ bên trong), nhãn cột ở trên; mũi tên đi từ viền một khối tới viền khối khác hay tới giữa
   một mũi tên khác. Trả về { khoi: [tên], ten(tên cột) → tên khối đứng dưới nhãn đó, day: [{ tu, den }] }, den là tên khối hay “→ tên khối” khi mũi tên nhập vào đường đi tới khối đó. */
const docKhoi = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, chu: [] })), nhan = []; texts(svg).forEach((t) => { const h = hopChu(t), k = K.find((o) => h[0] >= o.x0 && h[2] <= o.x1 && h[1] >= o.y0 && h[3] <= o.y1); if (k) k.chu.push(t); else nhan.push(t); });
  K.forEach((k) => { assert.ok(k.chu.length, at + ": khối nào cũng có chữ"); k.ten = k.chu.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "); }); const vien = (p) => K.find((k) => p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1 && (p[0] === k.x0 || p[0] === k.x1 || p[1] === k.y0 || p[1] === k.y1));
  const D = doan(svg).map(dau).concat(tags(svg, "polyline").map((p) => diem(p.points))), tg = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points)); assert.equal(D.length, tg.length, at + ": đường nào cũng có một đầu mũi tên");
  const M = tg.map((p) => { const day = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], d = mot(D.filter((x) => kc(x[x.length - 1], day) < 0.05), at + ": đường nối vào đầu mũi tên"), tu = vien(d[0]); assert.ok(tu, at + ": mũi tên đi từ viền một khối"); return { tu: tu.ten, dinh: p[0], duong: d.concat([p[0]]) }; });
  M.forEach((m) => { const k = vien(m.dinh); if (k) { m.den = k.ten; return; } const n_ = mot(M.filter((o) => o !== m && vien(o.dinh) && o.duong.slice(1).some((q, i) => kcDoan(m.dinh, o.duong[i], q) < 0.05)), at + ": mũi tên nhập vào một đường"); m.den = "→ " + vien(n_.dinh).ten; });
  const cot = (n_) => { const t = mot(nhan.filter((x) => x.t === n_), at + ": nhãn " + n_); return mot(K.filter((k) => gan2((k.x0 + k.x1) / 2, t.x, 3) && k.y0 > t.y && k.y0 < t.y + 20), at + ": khối dưới nhãn " + n_).ten; };
  return xong(svg, at, { khoi: K.map((k) => k.ten), ten: cot, day: M.map(({ tu, den }) => ({ tu, den })) });
};
/* Sơ đồ mạng của nhà kính: khung nét đứt có tên ở trên, thiết bị là hình chữ nhật có một dòng chữ, Internet là hình elip; dây nối đi từ viền này tới viền kia. Trả về
   { trong: [tên thiết bị trong khung], ngoai: [...], noi(tên) → các tên nối với nó }. */
const docMang = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, dash: !!r["stroke-dasharray"] })), E = mot(tags(svg, "ellipse").map((e) => ({ cx: +e.cx, cy: +e.cy, rx: +e.rx, ry: +e.ry })), at + ": hình elip"), T = texts(svg);
  const vung = mot(K.filter((k) => k.dash), at + ": khung nét đứt"), TB = K.filter((k) => !k.dash), trongO = (h, k) => h[0] >= k.x0 && h[2] <= k.x1 && h[1] >= k.y0 && h[3] <= k.y1;
  TB.forEach((k) => { k.ten = mot(T.filter((t) => trongO(hopChu(t), k)), at + ": tên thiết bị").t; k.trong = k.x0 >= vung.x0 && k.x1 <= vung.x1 && k.y0 >= vung.y0 && k.y1 <= vung.y1; assert.ok(k.trong || k.x0 >= vung.x1, at + ": thiết bị ở hẳn trong hay hẳn ngoài khung"); });
  const mang = mot(T.filter((t) => Math.abs(t.x - E.cx) < 1 && Math.abs(t.y - E.cy) < 8), at + ": chữ trong hình elip").t; assert.ok(T.length === TB.length + 2 && E.cx - E.rx >= vung.x1, at + ": Internet ở ngoài khung");
  const cua = (p) => { const k = TB.find((o) => p[0] >= o.x0 && p[0] <= o.x1 && p[1] >= o.y0 && p[1] <= o.y1 && (p[0] === o.x0 || p[0] === o.x1 || p[1] === o.y0 || p[1] === o.y1)); if (k) return k.ten; assert.ok(gan2(((p[0] - E.cx) / E.rx) ** 2 + ((p[1] - E.cy) / E.ry) ** 2, 1), at + ": đầu dây chạm viền một thiết bị"); return mang; };
  const day = doan(svg).map((l) => dau(l).map(cua)); assert.ok(day.every(([a, b]) => a !== b), at + ": dây nối hai thiết bị khác nhau");
  return xong(svg, at, { trong: TB.filter((k) => k.trong).map((k) => k.ten), ngoai: TB.filter((k) => !k.trong).map((k) => k.ten).concat([mang]), noi: (t) => day.filter((d) => d.includes(t)).map((d) => d.find((x) => x !== t)).sort() });
};

/* ---------- các câu cần tính, cần đọc hình, cần đối chiếu ----------
   id: ti1, ti2 (Tin học Đề 1, Đề 2), cn1, cn2 (Công nghệ); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa chọn đúng, mảng các ô phải của câu
   nối cột, các ô đúng thứ tự của câu sắp xếp, hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai (tính được thì
   tính); essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => thuong(o) === thuong(chu_)), "lựa chọn “" + chu_ + "”");
const motLuaChon = (q, f) => mot(q.o.filter(f), "lựa chọn thoả điều kiện");
const y4 = (q, ...Y) => { Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
const tuBang = (bang, s) => mot(Object.keys(bang).filter((x) => bang[x].test(s)), "“" + s + "” ứng với một mục của bảng");
const bin = (n_) => n_.toString(2), dec = (s) => { assert.ok(/^[01]+$/.test(s), "số nhị phân: " + s); return parseInt(s, 2); };
// biểu thức lôgic viết bằng chữ (NOT làm trước, hai phép khác nhau liền nhau thì phải có ngoặc, như sách) → hàm; mọi bộ giá trị 0, 1 của các đầu vào
const CONG = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b };
const docBieuThuc = (s) => { const t = s.match(/[()]|[A-Za-z]\w*/g); let i = 0;
  const don = () => { const k = t[i++]; if (k === "NOT") { const f = don(); return (g) => 1 - f(g); } if (k === "(") { const f = bt(); assert.equal(t[i++], ")", "biểu thức thiếu ngoặc: " + s); return f; } return (g) => { assert.ok(k in g, "biểu thức có đầu vào lạ: " + k); return g[k]; }; };
  const bt = () => { let f = don(), truoc = null; while (CONG[t[i]]) { assert.ok(truoc === null || truoc === t[i], "hai phép khác nhau liền nhau thì phải có ngoặc: " + s); truoc = t[i]; const c = CONG[t[i++]], a = f, b = don(); f = (g) => c(a(g), b(g)); } return f; }; const f = bt(); assert.equal(i, t.length, "biểu thức đọc chưa hết: " + s); return f; };
const boGiaTri = (ten_) => ten_.reduce((r, t) => r.flatMap((g) => [0, 1].map((v) => Object.assign({}, g, { [t]: v }))), [{}]);
// số kí tự tiếng Việt không có trong ASCII: nguyên âm có dấu mũ, móc, trăng, dấu thanh và chữ đ, cả hoa lẫn thường
const CHU_VIET = [..."aăâeêioôơuưy"].flatMap((c) => ["", "\u0300", "\u0301", "\u0303", "\u0309", "\u0323"].map((d) => (c + d).normalize("NFC"))).concat("đ").flatMap((c) => [c, c.toUpperCase()]).filter((c) => c.charCodeAt(0) > 127);
const THU = { ba: 3, tư: 4, năm: 5, sáu: 6, bảy: 7 };
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => luaChon(q, dung) })).concat([
  // ---- Tin học, Đề 1 ----
  { id: "ti1", has: "Một nhà máy sữa chua gắn cảm biến", right: (q) => { assert.ok(/gắn cảm biến nối mạng vào mọi máy, dùng phần mềm đoán trước/.test(q.q)); return y4(q, [/^Số liệu của từng máy được thu thập tự động/, true], [/^Chạy thử trên máy tính trước khi lắp thật là kết hợp thế giới số với thế giới thực/, true], [/thành tựu của cuộc cách mạng công nghiệp lần thứ nhất/, false], [/^Biết trước máy sắp hỏng thì nhà máy đỡ phải dừng sản xuất đột ngột/, true]); } },
  { id: "ti1", has: "Thẻ nhớ của một camera còn trống", right: (q) => { const [g] = so(q.q, "còn trống # GB"), [p] = so(q.q, "mỗi phút tốn # MB"), [k] = so(q.q, "1 GB = # MB"); assert.equal(k, 1024); return (g * k) / p; } },
  { id: "ti1", has: "Gói Internet nhà Hà", right: (q) => { const [v] = so(q.q, "ghi # Mb/s"), [b] = so(q.q, "mỗi giây tải được # triệu bit"), [d] = so(q.q, "nặng # triệu byte"); assert.equal(v, b); return (d * 8) / b / 60; } },
  { id: "ti1", has: "Phòng khám thú y lập hồ sơ", right: (q) => q.l.map((l) => tuBang(KIEU_DL, l)) },
  { id: "ti1", has: "chữ số 1 ở vị trí thứ", right: (q) => { const k = THU[/vị trí thứ (\S+) tính từ phải sang/.exec(q.q)[1]]; return luaChon(q, String(dec("1" + "0".repeat(k - 1)))); } },
  { id: "ti1", has: "Bảng mã ASCII mở rộng chừa", right: (q) => { const cho = 256 - 128; assert.ok(CHU_VIET.length === new Set(CHU_VIET).size && CHU_VIET.length === 134 && CHU_VIET.length > cho); coX(q, `còn ${cho} chỗ trống`, `cần thêm ${CHU_VIET.length} kí tự`); return motLuaChon(q, (o) => /^Mỗi chữ cái có dấu, cả hoa lẫn thường, cần một chỗ riêng$/.test(o)); } },
  { id: "ti1", has: "theo trình tự nào? Hãy xếp các việc", right: (q) => { const [a, b] = so(q.q, "Máy tính làm phép cộng # + #"); return [`Đổi ${a} và ${b} sang hệ nhị phân: ${bin(a)} và ${bin(b)}`, `Cộng hai số vừa đổi, được ${bin(a + b)}`, `Đổi ${bin(a + b)} ngược lại sang hệ thập phân`, `Hiện số ${a + b} lên màn hình`]; } },
  { id: "ti1", has: "Mỗi dải ô trong hình ghi một số nhị phân", right: (q) => { assert.ok(/ô được tô màu là 1, ô để trống là 0, hàng đơn vị ở ngoài cùng bên phải/.test(q.q)); const D = docDaiO(q.svg, "hai dải ô"), v = Object.values(D).map(dec); assert.equal(v.length, 2); Object.keys(D).forEach((t, i) => assert.ok(q.x.includes(`${t} là ${D[t]}`) && new RegExp(`${D[t]}, đổi ra [\\d +]+ = ${v[i]}\\.`).test(q.x), "lời giải ghi đúng " + t)); return v[0] * v[1]; } },
  { id: "ti1", has: "được lưu thành hai tệp không nén", right: (q) => { const [r, c] = so(q.q, "rộng # điểm ảnh, cao # điểm ảnh"), [m, x] = so(q.q, "ảnh màu # bit và ảnh xám # bit"), by = (b) => (r * c * b) / 8, [tr] = so(q.o[3], "nặng # triệu byte"); return y4(q, [/^Tệp ảnh màu nặng gấp ba lần tệp ảnh xám/, by(m) === 3 * by(x)], [/^Ảnh xám có ít điểm ảnh hơn ảnh màu/, false], [/máy tính lấy lại được đúng các màu ban đầu/, 2 ** x >= 2 ** m], [/^Tệp ảnh xám nặng/, by(x) === tr * 1e6]); } },
  { id: "ti1", has: "Micro trong phòng thu", right: (q) => { const [f, b] = so(q.q, "gửi về máy tính # mẫu mỗi giây, mỗi mẫu chiếm # byte, không nén"), [k] = so(q.q, "1 KB = # byte"), [t] = so(q.q, "thu # giây"); assert.equal(k, 1024); return (f * b * t) / k; } },
  { id: "ti1", has: "điểm M nằm trong hình vuông", right: (q) => { assert.ok(/V là mệnh đề “điểm M nằm trong hình vuông”, T là mệnh đề “điểm M nằm trong hình tròn”/.test(q.q)); const H = docVuongTron(q.svg, "hình vuông, hình tròn"), D = [], bo = new Set(); for (let x = 1; x < H.khung[2]; x += 3) for (let y = 1; y < H.khung[3]; y += 3) { const g = { V: +H.V(x, y), T: +H.T(x, y) }; bo.add(g.V + "" + g.T); D.push([g, +H.to(x, y)]); }
    assert.equal(bo.size, 4, "hình có đủ bốn vùng"); return motLuaChon(q, (o) => { const f = docBieuThuc(o); return D.every(([g, t]) => f(g) === t); }); } },
  { id: "ti1", has: "Nhóm chat của xóm bạn", right: (q) => { assert.ok(/không ghi ai kể, không có hình/.test(q.q)); return y4(q, [/^Nên xem báo chính thống hoặc hỏi công an xã, phường trước khi chia sẻ tiếp/, true], [/^Chỉ chia sẻ lại thì không phải chịu trách nhiệm/, false], [/^Nếu tin sai mà nhiều người tin theo thì cả xóm có thể hoang mang/, true], [/^Tin đăng trong nhóm chat kín thì không thể lan ra ngoài/, false]); } },
  { id: "ti1", has: "Một loại mã độc lây rất nhanh", right: (q) => { const [m] = so(q.q, "lây sang thêm # máy khác"), [h1, n0] = so(q.q, "Lúc # giờ có # máy bị nhiễm"), [h2] = so(q.q, "đến # giờ có tất cả"); let v = n0; for (let h_ = h1; h_ < h2; h_++) v += v * m; coX(q, "gấp " + (m + 1) + " lần"); return v; } },
  { id: "ti1", has: "Lớp bạn làm lịch treo tường", essay: (q) => { assert.ok(/ảnh của một nhiếp ảnh gia đăng trên mạng/.test(q.q) && /phần mềm dàn trang đã bị bẻ khoá/.test(q.q)); coThang(q, "in ra để bán mà chưa được phép (bán gây quỹ cũng phải xin phép)", "không mua quyền sử dụng, hoặc phá khoá là làm vô hiệu cách bảo vệ", "gắn mã độc", "xin phép hoặc mua ảnh của tác giả", "mua quyền sử dụng"); coX(q, "không xin phép", "mã độc", "xin phép nhiếp ảnh gia", "mua quyền sử dụng"); } },
  // ---- Tin học, Đề 2 ----
  { id: "ti2", has: "Xưởng may của cô Hoa", right: (q) => y4(q, [/^Mỗi lần cắt một tấm vải, cô Hoa phải viết lại chương trình/, false], [/^Sửa mẫu áo trên phần mềm nhanh hơn vẽ lại từ đầu trên giấy/, true], [/^Phần mềm cộng tiền cả trăm đơn hàng nhanh và ít nhầm hơn cộng tay/, true], [/gửi được tệp mẫu trong vài phút/, true]) },
  { id: "ti2", has: "Tệp nào nặng nhất mà Khoa vẫn tải về được", right: (q) => { const [tr] = so(q.q, "còn trống # MB"), k = so(q.q, "1 GB = # MB, 1 MB = # KB"), D = { GB: 1024, MB: 1, KB: 1 / 1024 }, nang = (o) => { const m = /nặng (.+) (GB|MB|KB)$/.exec(o); return val(m[1]) * D[m[2]]; }; assert.deepEqual(k, [1024, 1024]); q.o.forEach((o) => assert.ok(/ MB$/.test(o) || q.x.includes(vn(nang(o), 1) + " MB"), "lời giải đổi ra MB: " + o)); const vua = q.o.filter((o) => nang(o) <= tr); assert.equal(vua.length, 3); return motLuaChon(q, (o) => vua.includes(o) && vua.every((u) => u === o || nang(u) < nang(o))); } },
  { id: "ti2", has: "Một cuốn truyện tiếng Anh dày", right: (q) => { const [t, k, b] = so(q.q, "dày # trang, mỗi trang có # kí tự, mỗi kí tự chiếm # byte"), [g] = so(q.q, "bộ phim nặng # GB"); assert.deepEqual(so(q.q, "1 GB = # MB, 1 MB = # KB, 1 KB = # byte"), [1024, 1024, 1024]); assert.equal(t * k * b, 1024 * 1024, "một cuốn nặng đúng 1 MB"); return (g * 1024 ** 3) / (t * k * b); } },
  { id: "ti2", has: "Thư viện trường bạn cho mượn sách", essay: (q) => { assert.ok(/Mỗi lần mượn hay trả, học sinh đưa thẻ và cuốn sách qua đầu đọc mã; máy ghi lại ai, cuốn nào, ngày nào/.test(q.q)); coThang(q, "mã trên thẻ học sinh và mã của cuốn sách", "tính ngày phải trả", "ngày phải trả hiện trên màn hình", "đếm lượt mượn từng cuốn", "quá ngày mà chưa có lượt trả"); coX(q, "mã trên thẻ và mã của cuốn sách", "ngày phải trả", "Đếm số lượt mượn của từng cuốn", "đã quá ngày phải trả mà chưa có lượt trả"); } },
  { id: "ti2", has: "viết trong hệ nhị phân là 11010", right: (q) => { const [s] = so(q.q, "Số # viết trong hệ nhị phân là"), b = /hệ nhị phân là ([01]+)/.exec(q.q)[1]; assert.equal(dec(b), s); const them = (o) => { const m = /^(Một|Hai|Ba|Bốn) bit ([01]) vào bên (trái|phải)$/.exec(o), t = m[2].repeat({ Một: 1, Hai: 2, Ba: 3, Bốn: 4 }[m[1]]); return m[3] === "trái" ? t + b : b + t; }; const dung = motLuaChon(q, (o) => them(o).length === 8 && dec(them(o)) === s); coX(q, them(dung), "ở cuối thì thành " + them("Ba bit 0 vào bên phải") + ", tức là " + dec(them("Ba bit 0 vào bên phải"))); return dung; } },
  { id: "ti2", has: "Số nào lớn nhất", right: (q) => { q.o.forEach((o) => coX(q, `${o} là ${dec(o)}`)); return motLuaChon(q, (o) => q.o.every((u) => u === o || dec(u) < dec(o))); } },
  { id: "ti2", has: "Nhóm của An làm trang web giới thiệu món ăn", right: (q) => { return y4(q, [/^Đổi phông chữ cho tên món thì mã của từng kí tự cũng đổi theo/, false], [/^Chữ A trong tên món tiếng Việt có mã khác hẳn chữ A của bảng mã ASCII/, "A".codePointAt(0) !== 65], [/^Trên cùng một trang hiện được cả ba thứ chữ/, true], [/theo một bảng mã khác thì chữ có thể hiện sai/, Buffer.from("ở", "utf8").toString("latin1") !== "ở"]); } },
  { id: "ti2", has: "Có sáu quả cân nặng", right: (q) => { const Q = [.../nặng ((?:\d+ g(?:, )?)+), mỗi loại một quả/.exec(q.q)[1].matchAll(/(\d+) g/g)].map((m) => +m[1]), [v] = so(q.q, "một vật nặng # g"); assert.ok(Q.length === 6 && Q.every((x, i) => x === 2 ** i)); const cach = boGiaTri(Q.map((x) => "c" + x)).map((g) => Q.filter((x) => g["c" + x])).filter((c) => sum(c) === v); const c = mot(cach, "cách đặt quả cân"); assert.equal([...bin(v)].filter((x) => x === "1").length, c.length); coX(q, `${v} = ${[...c].reverse().join(" + ")}`, "được " + bin(v)); return c.length; } },
  { id: "ti2", has: "Thang máy chỉ được chạy khi", right: (q) => { assert.ok(/chỉ được chạy khi cửa đã đóng và đã có người bấm chọn tầng/.test(q.q) && /C là “cửa đã đóng”, T là “đã có người chọn tầng”/.test(q.q)); return motLuaChon(q, (o) => { const f = docBieuThuc(o); return boGiaTri(["C", "T"]).every((g) => f(g) === (g.C && g.T ? 1 : 0)); }); } },
  { id: "ti2", has: "Điện thoại ghi âm một tiếng sáo", right: (q) => { const [, m] = /thang có (\d+) mức/.exec(q.o.join(" | ")), [, b] = /số nhị phân (\d+) bit/.exec(q.o.join(" | ")); assert.equal(2 ** +b, +m, "số bit vừa đủ số mức"); return [/^Đo biên độ sóng âm ở những lúc cách đều nhau$/, /^Làm tròn từng số đo theo thang/, /^Viết mỗi mức thành số nhị phân/, /^Ghi dãy số nhị phân vào tệp$/].map((r) => mot(q.o.filter((o) => r.test(o)), "ô của bước " + r)); } },
  { id: "ti2", has: "Camera ban đêm ghi hình xám", right: (q) => { const [r, c, b] = so(q.q, "rộng # điểm ảnh, cao # điểm ảnh, mỗi điểm ảnh ghi bằng # bit"), [n_] = so(q.q, "Mỗi giây camera ghi # khung hình"), [k] = so(q.q, "1 KB = # byte"); assert.equal(k, 1024); return (((r * c * b) / 8) * n_) / k; } },
  { id: "ti2", has: "Két sắt có ba công tắc", right: (q) => { const [h, ...B] = docBang(q.svg, "bảng chân trị"); assert.ok(/bật là 1, tắt là 0\. Bảng ghi đủ mọi cách đặt công tắc, cột cuối ghi 1 khi két mở/.test(q.q) && h.join() === "a,b,c,Két mở" && B.length === 8 && new Set(B.map((r) => r.slice(0, 3).join(""))).size === 8, "đủ tám bộ giá trị"); return motLuaChon(q, (o) => { const f = docBieuThuc(o); return B.every((r) => f({ a: +r[0], b: +r[1], c: +r[2] }) === +r[3]); }); } },
  { id: "ti2", has: "có cài phần mềm chống virus", right: (q) => y4(q, [/^Đã có phần mềm này thì mở tệp nào cũng an toàn/, false], [/^Cần cập nhật phần mềm thường xuyên vì mã độc mới xuất hiện liên tục/, true], [/^Thư gửi từ hộp thư của bạn thân vẫn có thể chứa đường link độc hại/, true], [/^Chọn quét nhanh \(Quick scan\) là phần mềm kiểm tra hết mọi ổ đĩa/, false]) },
  { id: "ti2", has: "hệ thống tưới của một nhà kính", right: (q) => { const M_ = docMang(q.svg, "sơ đồ nhà kính"), cb = mot(M_.trong.filter((t) => / cảm biến$/.test(t)), "cảm biến"), [n_] = so(cb, "# cảm biến"), [ph] = so(q.q, "Cứ # phút, mỗi cảm biến gửi về máy chủ một bản ghi độ ẩm đất"), moi = (p) => n_ * (60 / p) * 24, ban = moi(ph), [y2] = so(q.o[1], "nhận # bản ghi"), [p2] = so(q.o[2], "Đổi thành # phút gửi một lần");
    assert.ok(M_.trong.includes("Máy chủ") && M_.ngoai.includes("Internet") && M_.ngoai.includes("Điện thoại") && M_.noi("Vòi tưới").join() === "Máy chủ" && M_.noi(cb).join() === "Máy chủ"); coX(q, `${n_} × ${60 / ph} × 24 = ${vn(ban)}`, `gửi ${60 / p2} lần thay cho ${60 / ph} lần`);
    return y4(q, [/^Điện thoại của chủ vườn thuộc mạng cục bộ của nhà kính/, M_.trong.includes("Điện thoại")], [/^Mỗi ngày đêm máy chủ nhận/, ban === y2], [/thì số bản ghi chỉ còn một nửa/, moi(p2) * 2 === ban], [/^Chủ vườn ở xa vẫn xem được độ ẩm đất trên điện thoại/, M_.noi("Máy chủ").includes("Internet") && M_.noi("Điện thoại").includes("Internet")]); } },
  { id: "ti2", has: "Một hãng bán quyền sử dụng phần mềm thiết kế", right: (q) => { const [g] = so(q.q, "với giá # nghìn đồng cho mỗi máy"), [tr] = so(q.q, "gói trường học giá # triệu đồng"); assert.ok(/cài bao nhiêu máy cũng được/.test(q.q) && /^.*Phải cài ít nhất bao nhiêu máy thì mua gói trường học rẻ hơn\?$/s.test(q.q)); let m = 1; while (m * g <= tr * 1000) m++; coX(q, `${m - 1} × ${g} = ${vn((m - 1) * g)}`, `${m} × ${g} = ${vn(m * g)}`); return m; } },
  // ---- Công nghệ, Đề 1 ----
  { id: "cn1", has: "Một nhà máy giày thay nhiều máy cũ", right: (q) => { assert.ok(/bằng robot và lắp thêm hệ thống lọc khí thải/.test(q.q)); return y4(q, [/^Số giày làm ra trong một giờ có thể tăng lên nhiều/, true], [/^Một số thợ có thể mất việc hoặc phải học nghề khác/, true], [/^Hệ thống lọc khí là một mặt trái của công nghệ/, false], [/^Robot tự chạy nên nhà máy không cần ai lập trình, bảo trì nữa/, false]); } },
  { id: "cn1", has: "Máy sấy tóc được vẽ thành sơ đồ khối", right: (q) => { const K = docKhoi(q.svg, "sơ đồ máy sấy tóc"), [v, x, r] = ["Đầu vào", "Bộ phận xử lí", "Đầu ra"].map(K.ten); assert.ok(x === "(?)" && v === "Điện năng, khí nguội" && r === "Luồng khí nóng" && K.day.length === 2 && K.day.some((d) => d.tu === v && d.den === x) && K.day.some((d) => d.tu === x && d.den === r)); return motLuaChon(q, (o) => /quạt/i.test(o) && /đốt nóng/.test(o)); } },
  { id: "cn1", has: "Dây chuyền đóng chai có ba máy nối tiếp nhau", right: (q) => { const V = so(q.q, "máy rửa làm được # chai mỗi giờ, máy rót # chai mỗi giờ, máy dán nhãn # chai mỗi giờ"), [t] = so(q.q, "Chạy # giờ"), cham = Math.min(...V); assert.ok(new Set(V).size === 3 && V.indexOf(cham) === 1 && /máy chậm nhất là máy rót/.test(q.x)); return cham * t; } },
  { id: "cn1", has: "sơ đồ hoạt động của một máy ấp trứng", right: (q) => { const K = docKhoi(q.svg, "sơ đồ máy ấp trứng"), [v, x, r, cb] = ["Nhiệt độ đã đặt", "Bộ điều khiển, bộ sưởi", "Nhiệt độ trong máy", "Cảm biến nhiệt"]; assert.deepEqual([...K.khoi].sort(), [v, x, r, cb].sort(), "bốn khối"); assert.deepEqual(K.day.map((d) => d.tu + " ⇒ " + d.den).sort(), [v + " ⇒ " + x, x + " ⇒ " + r, r + " ⇒ " + cb, cb + " ⇒ → " + x].sort(), "mũi tên của sơ đồ có phản hồi"); assert.ok(/không khí trong máy nguội bớt/.test(q.q)); return motLuaChon(q, (o) => /báo số đo thấp/.test(o) && /bộ sưởi chạy mạnh hơn/.test(o)); } },
  { id: "cn1", has: "Xưởng làm lư đồng qua ba bước", right: (q) => { assert.ok(/nấu chảy đồng để đổ khuôn, dùng đục nhỏ khắc thêm hoa văn, rồi mài cho sáng bóng/.test(q.q)); return y4(q, [/^Khắc và mài đều làm cho chiếc lư nhẹ đi/, CAT_GOT.includes("mài")], [/^Đổ đồng vào khuôn là gia công áp lực/, AP_LUC.includes("đúc")], [/^Vừa lấy ra khỏi khuôn đã có ngay chiếc lư hoàn chỉnh/, !/dùng đục nhỏ khắc thêm hoa văn, rồi mài/.test(q.q)], [/^Muốn làm lư có hình khác hẳn thì phải thay khuôn/, true]); } },
  { id: "cn1", has: "Một nhà máy thuỷ điện nhỏ có", right: (q) => { const [t, p, h] = so(q.q, "có # tổ máy, mỗi tổ # kW, trung bình chạy hết công suất # giờ mỗi ngày"), [d] = so(q.q, "Mỗi hộ dân dùng # kWh mỗi ngày"); return (t * p * h) / d; } },
  { id: "cn1", has: "Công ti cấp nước thay đồng hồ nước cũ", right: (q) => { assert.ok(/tự gửi số liệu về qua Internet mỗi giờ một lần/.test(q.q)); return y4(q, [/^Nhà nào rò rỉ nước ban đêm thì công ti có thể phát hiện sớm/, true], [/^Mất kết nối mạng thì số liệu vẫn về tới công ti ngay/, false], [/^Nhân viên không phải đến từng nhà ghi số hằng tháng/, true], [/chỉ có ích cho công ti, không có ích cho các hộ dân/, false]); } },
  { id: "cn1", has: "Một trạm điện gió có", right: (q) => { const [t, p] = so(q.q, "có # tua bin, mỗi tua bin công suất # MW"), [k] = so(q.q, "chỉ phát được #% công suất"); return Math.round(((t * p * k) / 100) * 24 * 1e6) / 1e6; } },
  { id: "cn1", has: "bản thiết kế trên máy tính ghi sai đường kính", right: (q) => { const [n_] = so(q.q, "Xưởng làm # chi tiết giống nhau"); assert.ok(/Chiếc đầu tiên có lỗ khoan nhỏ hơn/.test(q.q)); coX(q, `còn ${n_ - 1} chiếc sau`); return motLuaChon(q, (o) => /^CAD, rồi làm lại CAM/.test(o)); } },
  { id: "cn1", has: "hai loại bình nước nóng", essay: (q) => { const C = theoCot(docBang(q.svg, "bảng bình nước nóng")), g = (l, k) => val(C[l][k]), GIA = "Giá mua (triệu đồng)", DIEN = "Tiền điện (nghìn đồng/tháng)", BEN = "Độ bền (năm)", D = "Điện", M_ = "Mặt trời"; assert.deepEqual(Object.keys(C), [D, M_]);
    const them = g(M_, GIA) - g(D, GIA), do_ = g(D, DIEN) - g(M_, DIEN), t = (them * 1000) / do_; assert.ok(them > 0 && do_ > 0 && Number.isInteger(t) && t < g(M_, BEN) * 12 && g(M_, BEN) > g(D, BEN) && C[D]["Khi trời âm u"] === "Nóng" && C[M_]["Khi trời âm u"] === "Kém nóng"); assert.ok(/so sánh hai loại bình theo ba trong bốn tiêu chí của bảng/.test(q.q) && Object.keys(C[D]).length === 4);
    coThang(q, "bình mặt trời đắt hơn lúc mua, tốn ít tiền điện hơn", "bình mặt trời bền hơn, bình điện vẫn nóng khi trời âm u", `${g(M_, GIA)} − ${g(D, GIA)} = ${them} (triệu đồng)`, `${g(D, DIEN)} − ${g(M_, DIEN)} = ${do_} (nghìn đồng)`, `${vn(them * 1000)} : ${do_} = ${t} (tháng)`); coX(q, "bình mặt trời đắt gấp ba bình điện", `${vn(them * 1000)} : ${do_} = ${t} (tháng), tức ${t / 12} năm`, "dùng được " + g(M_, BEN) + " năm"); assert.ok(g(M_, GIA) === 3 * g(D, GIA) && Math.abs(g(M_, BEN) / g(D, BEN) - 1.9) < 0.1 && /bền gần gấp đôi/.test(q.x)); } },
  // ---- Công nghệ, Đề 2 ----
  { id: "cn2", has: "tìm đường bằng bản đồ trên điện thoại", right: (q) => y4(q, [/^Đi tới nơi lạ dễ dàng hơn, tức là đời sống tiện nghi hơn/, true], [/đó là dấu hiệu lệ thuộc vào công nghệ/, true], [/thì biển chỉ đường trở nên thừa/, false], [/^Quán ăn nhỏ trong ngõ được nhiều khách biết tới hơn, kinh tế cũng có lợi/, true]) },
  { id: "cn2", has: "một quán ăn dùng máy phát chạy xăng", right: (q) => { const [l] = so(q.q, "mỗi lít xăng phát được # kWh"), [a, b] = so(q.q, "có công suất # kW, các bóng đèn tổng cộng # kW"), [t] = so(q.q, "liên tục # giờ"); return Math.round((((a + b) * t) / l) * 1e6) / 1e6; } },
  { id: "cn2", has: "Hãy xét chiếc tủ lạnh ở nhà bạn", essay: (q) => { coThang(q, "điện năng, mức lạnh đã chọn, thực phẩm cần làm lạnh", "khí lạnh trong tủ", "máy nén nghỉ mãi, trong tủ ấm dần lên", "bộ điều khiển dựa vào số đo báo ngược về để cho máy chạy hay nghỉ", "thực phẩm để được lâu hơn", "tốn điện"); coX(q, "điện năng và mức lạnh đã chọn", "là hệ thống mạch kín", "máy nghỉ mãi, tủ ấm dần lên", "để được lâu", "tốn điện"); } },
  { id: "cn2", has: "biến điện năng thành chuyển động quay", right: (q) => { q.o.forEach((o) => tuBang(DOI_NANG_LUONG, o)); return motLuaChon(q, (o) => tuBang(DOI_NANG_LUONG, o) === "chuyển động quay"); } },
  { id: "cn2", has: "Phòng khách nhà Vy có quạt điện", right: (q) => { assert.ok(/nhận nhạc từ điện thoại qua Bluetooth/.test(q.q)); return y4(q, [/^Quạt điện là sản phẩm của công nghệ điện – quang/, tuBang(DOI_NANG_LUONG, "Quạt điện") === "ánh sáng"], [/^Loa nhận được nhạc dù không có dây nối là nhờ sóng điện từ/, true], [/^Đèn LED là sản phẩm của công nghệ điện – cơ/, tuBang(DOI_NANG_LUONG, "Đèn LED") === "chuyển động quay"], [/^Nhờ Bluetooth, loa lấy luôn được điện của điện thoại để chạy/, false]); } },
  { id: "cn2", has: "Một đoạn dây đồng có đường kính", right: (q) => { const [d1, l] = so(q.q, "có đường kính # mm, dài # m"), [d2] = so(q.q, "nhỏ dần đến đường kính # mm"); assert.ok(/thể tích dây không đổi/.test(q.q)); return (l * d1 * d1) / (d2 * d2); } },
  { id: "cn2", has: "Một cửa hàng sách trên mạng", right: (q) => { assert.ok(/biết tự học từ dữ liệu/.test(q.q)); return y4(q, [/^Gợi ý không hợp ý khách nghĩa là phần mềm bị hỏng/, false], [/dựa vào những lần khách xem, mua trước đây để đoán sở thích/, true], [/^Dữ liệu ban đầu bị sai thì gợi ý cũng dễ sai theo/, true], [/^Phần mềm này là một robot thông minh/, false]); } },
  { id: "cn2", has: "sản phẩm mỗi giờ nhưng", right: (q) => { const [a, ha] = so(q.q, "Máy A làm được # sản phẩm mỗi giờ nhưng #% bị hỏng"), [b, hb] = so(q.q, "Máy B làm được # sản phẩm mỗi giờ, #% bị hỏng"), [t] = so(q.q, "Sau một ca # giờ"), tot = [a * (100 - ha), b * (100 - hb)].map((x) => x / 100); coX(q, `${a} × ${100 - ha}% = ${tot[0]}`, `${b} × ${100 - hb}% = ${tot[1]}`); return Math.abs(tot[0] - tot[1]) * t; } },
  { id: "cn2", has: "bốn loại xe đạp trẻ em", right: (q) => { const C = theoCot(docBang(q.svg, "bảng điểm xe đạp")), L = Object.keys(C); assert.ok(/nhân đôi điểm an toàn rồi cộng với điểm của hai tiêu chí kia/.test(q.q)); const d = (l, k) => k * val(C[l]["An toàn"]) + val(C[l]["Giá thành"]) + val(C[l]["Nhẹ, dễ đạp"]), nhat = (k) => mot(L.filter((l) => L.every((u) => u === l || d(u, k) < d(l, k))), "loại cao điểm nhất");
    L.forEach((l) => coX(q, `Loại ${l}: ${C[l]["An toàn"]} × 2 + ${C[l]["Giá thành"]} + ${C[l]["Nhẹ, dễ đạp"]} = ${d(l, 2)}`)); assert.ok(nhat(1) !== nhat(2) && q.x.includes(`không nhân đôi thì loại ${nhat(1)} lại đứng đầu`)); return luaChon(q, "Loại " + nhat(2)); } }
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
      const y = [...q.q.matchAll(/(?<![\p{L}])([a-d])\) /gu)].map((x) => x[1]); assert.ok(y.length >= 2 && q.x.startsWith("a) ") && y.every((k) => q.x.includes(k + ") ") && q.rubric.some((r) => r.c.startsWith(k + ") "))), "thang chấm, bài gợi ý đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); assert.ok(new RegExp("(?<![\\d,])" + vn(q.ans) + "(?![\\d,]| \\d{3})").test(q.x), "lời giải ghi đáp án " + vn(q.ans));
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "match") {
        assert.deepEqual(q.r.slice(0, q.l.length), want, "ô phải nối đúng theo thứ tự ô trái"); assert.ok(new Set(q.r).size === q.r.length && q.r.length > q.l.length, "ô phải không trùng nhau, có ô thừa");
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "các ô viết theo thứ tự đúng"); assert.equal(new Set(q.o).size, q.o.length, "các ô không trùng nhau");
      } else {
        assert.equal(q.type, "mc"); assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
MON.forEach((m) => m.kho.forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg) && !Quiz.svg(q.svg).problems.length, "hình chưa được đọc lại, hay app bỏ bớt chi tiết: " + ten.get(q))));
// bộ đọc hình, bộ tính biểu thức lôgic bắt được chỗ cố ý viết sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); }, nem = (f, r) => assert.throws(f, r);
  const doiNhan = (s, a, b) => doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<"), tt = "thử";
  const dai = hinh("Mỗi dải ô trong hình"), vt = hinh("điểm M nằm trong hình vuông"), bang = hinh("Két sắt có ba công tắc"), nk = hinh("hệ thống tưới của một nhà kính"), sk = hinh("Máy sấy tóc được vẽ"), pk = hinh("máy ấp trứng"), bn = hinh("hai loại bình nước nóng"), bq = hinh("bốn loại xe đạp trẻ em");
  const D = docDaiO(dai, tt), d2 = docDaiO(doiNhan(dai, "Dải A", "Dải B"), tt); assert.ok(d2["Dải A"] === D["Dải B"] && d2["Dải B"] === D["Dải A"]); assert.equal(dec(docDaiO(doi(dai, 'fill="acc" fill-opacity="0.6"', 'fill="surface"'), tt)["Dải A"]), dec(D["Dải A"]) - 2 ** (D["Dải A"].length - 1)); nem(() => docDaiO(doi(dai, 'width="30"', 'width="26"'), tt), /vuông bằng nhau/);
  nem(() => docVuongTron(doi(vt, 'fill="surface"', 'fill="none"'), tt), /hình tròn che lên/); { const H = docVuongTron(doi(vt, 'cx="152"', 'cx="400"'), tt); assert.ok(!H.T(152, 84) && H.to(140, 84)); }
  assert.equal(docBang(doiNhan(bang, "a", "b"), tt)[0][0], "b"); nem(() => docBang(doi(bang, ">Két mở<", ">Két sắt đã mở<"), tt), /vừa ô/); nem(() => docBang(doi(bang, 'x1="1" y1="27"', 'x1="1" y1="30"'), tt), /kẻ hết|đều nhau|vừa ô/);
  nem(() => docMang(doi(nk, 'x1="100" y1="61"', 'x1="96" y1="61"'), tt), /chạm viền/); assert.ok(docMang(doiNhan(nk, "Vòi tưới", "Điện thoại"), tt).ngoai.includes("Vòi tưới")); nem(() => docMang(doi(nk, ">Điện thoại<", ">Điện thoại của chủ vườn<"), tt), /tên thiết bị|tràn/);
  assert.equal(docKhoi(doiNhan(sk, "Đầu vào", "Đầu ra"), tt).ten("Đầu vào"), "Luồng khí nóng"); nem(() => docKhoi(doi(sk, 'x1="88"', 'x1="96"'), tt), /đi từ viền/); nem(() => docKhoi(doi(pk, "94,125 94,44", "94,125 94,50"), tt), /đầu mũi tên/);
  assert.ok(docKhoi(doi(pk, "276,64 276,125", "44,64 44,125"), tt).day.some((d) => d.tu === "Nhiệt độ đã đặt" && d.den === "Cảm biến nhiệt")); assert.equal(theoCot(docBang(doiNhan(bn, "3", "9"), tt))["Điện"]["Giá mua (triệu đồng)"], "9"); assert.equal(theoCot(docBang(doiNhan(bq, "1", "2"), tt))["2"]["An toàn"], "6");
  nem(() => docBieuThuc("(p AND q")({ p: 1, q: 1 }), /thiếu ngoặc/); nem(() => docBieuThuc("p OR q AND r"), /phải có ngoặc/); assert.equal(docBieuThuc("NOT p AND q")({ p: 0, q: 0 }), 0); assert.equal(docBieuThuc("NOT (p AND q)")({ p: 0, q: 0 }), 1);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − × : / ( ) % thì tính lại: “=” phải đúng, “≈” đúng đến chữ số cuối đã
   viết. */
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
const boDonVi = (s) => s.replace(/ \((?:triệu đồng|nghìn đồng|triệu bit|bản ghi|điểm ảnh|chiếc không hỏng|chiếc|chai|MWh|kWh|MW|KB|MB|GB|byte|giây|phút|tháng|máy|hộ|ảnh|cách|lần|lít|m|%)\)/g, "").replace(/\u00a0/g, " ");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 40, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// chỗ viết liền đúng cách: số nhị phân, chỉ ở câu nói tới hệ nhị phân
const VIET_LIEN = [[/\b[01]{4,}\b/g, /nhị phân|quả cân|9 \+ 5/]];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).map((s) => VIET_LIEN.reduce((x, [r, k]) => (k.test(q.q) ? x.replace(r, "") : x), s)).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1990, 2017)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?!\d)/.test(s.replace(/(?<=[Nn]ăm )(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, uỷ, tuỳ, khoá, xoá
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình Dương/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ VII, 22 – 6): " + s);
    // chính tả của bộ sách: kĩ, lí, mĩ, tỉ lệ (không kỹ, lý, mỹ); thuật ngữ như sách: lôgic, máy quét, đường phản hồi
    assert.ok(!/(?<![\p{L}])(?:kỹ|lý|mỹ|kỳ|kỷ|tỷ|sỹ|hy sinh)(?![\p{L}])|logic|máy scan|feedback/iu.test(s), at + ": chính tả, thuật ngữ khác sách: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
  // số liệu về giá tiền, mức dùng điện là số người soạn đặt ra: đề ghi rõ
  if (/(?:triệu|nghìn) đồng|hộ dân dùng/.test([q.q].concat(q.svg ? texts(q.svg).map((t) => t.t) : []).join(" "))) assert.ok(/số liệu tự đặt/.test(q.q), at + ": ghi “số liệu tự đặt”");
}));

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
  // chủ đề là tên các bài của mục lục (README của cuốn ở OnUp-Book) ghép lại hay rút gọn; tên bài ghi ở BAI đúng chữ mục lục
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), boSo = (s) => s.replace(/^Bài \d+\. /u, ""), tuTen = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  m.BAI.forEach(([t, bai, muc]) => { const a = tuTen(t), b = tuTen(muc.map(boSo).join(" ")); let k = 0; b.forEach((w) => { if (w === a[k]) k++; }); assert.equal(k, a.length, m.ma + ": chủ đề lấy chữ của tên bài, theo thứ tự: " + t); assert.deepEqual(muc.map((x) => +/^Bài (\d+)\./.exec(x)[1]), bai); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {};
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2] }; }); });
    m.BAI.forEach(([t, bai, x]) => assert.deepEqual(bai.map((k) => "Bài " + k + ". " + BL[k].ten), x, m.ma + ": tên các bài của chủ đề “" + t + "” theo mục lục"));
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Tin học thêm câu nối cột, câu sắp xếp
  assert.ok(m.kho.every((q) => m.DANG.includes(q.type)) && m.DANG.every((t) => m.kho.some((q) => q.type === t)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id), d = (t) => qs.filter((q) => q.type === t).length; assert.ok(d("tf4") >= 3 && d("num") >= m.NUM && d("essay") === 1 && qs.filter((q) => q.svg).length >= 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận, có câu có hình"); });
  assert.ok(m.kho.filter((q) => q.svg).length >= 4, m.ma + ": ít nhất bốn hình");
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // hai câu tự luận ở hai ô Vận dụng khác nhau, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận (như tests/toan10-gk1.js)
  const TL = m.kho.filter((q) => q.type === "essay"), oTL = [...new Set(TL.map((q) => q.topic))];
  assert.ok(TL.length === 2 && oTL.length === 2 && TL.every((q) => q.lv === 3 && m.kho.some((p) => p.topic === q.topic && p.lv === 3 && p.type !== "essay")), m.ma + ": câu tự luận ở hai ô Vận dụng khác nhau: " + oTL);
  TL.forEach((q) => assert.ok(/\nBạn hãy:\na\) /.test(q.q), "câu tự luận gọi người học là bạn, mỗi ý một dòng: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án; “ba … kia lần lượt là” cũng dựa vào thứ tự phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b|kia[^.]*lần lượt|lần lượt[^.]*kia|kia là (?:các|những) (?:số|khổ)/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/tin-congnghe10-ck1.js): đề bài cùng các lựa chọn, ô nối có từ 4 cặp chung với một câu của các kho Tin học lớp 6–9, 11,
   12, Công nghệ lớp 8, 9, 11, 12 (cả đề thi thử) hay của mọi kho lớp 10 khác (cả kho cuối kì I cùng môn), và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không
   tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "cho đúng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-tin.js", "7-tin.js", "8-tin.js", "9-tin.js", "11-tin.js", "12-tin.js", "8-congnghe.js", "9-congnghe.js", "11-congnghe.js", "12-congnghe.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^10-/.test(f)));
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
const CUM_CHUNG = new Set(["gia công cắt", "công cắt gọt"]);
// đã xem tay (Phiên N10-gk1-tin-congnghe): không có dòng nào
const DA_XEM = [];
// với kho cuối kì I (đề “Ôn chủ đề” rút chung): lời giải câu TCP/IP chỉ kể tên một ngôn ngữ lập trình, không nói nó giúp gì cho người viết phần mềm; lời giải câu robot hàn chỉ nói robot
// dùng trí tuệ nhân tạo, không nói tới phần mềm xem ảnh chụp
const DA_XEM_CHU_DE = ["ck1-ti2#1 → ti2#2: ngôn ngữ lập", "ck1-ti2#1 → ti2#2: ngữ lập trình", "ck1-cn2#8 → cn1#18: trí tuệ nhân", "ck1-cn2#8 → cn1#18: tuệ nhân tạo"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["World Wide Web", "Mặt Trời"];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_TI, ...CHU_CN, "mỗi ý sau đúng hay sai", "số liệu tự đặt", "hãy xếp các việc sau cho đúng", "một số câu cần máy tính cầm tay", "Công nghệ 10 – Thiết kế và công nghệ", "cuộc cách mạng công nghiệp lần thứ"];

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
const DON_VI = "(?:triệu đồng|nghìn đồng|triệu bit|triệu byte|chiếc|chai|cuốn|bản ghi|điểm ảnh|kí tự|MWh|kWh|MW|kW|KB|MB|GB|byte|bit|ngày|phút|giờ|giây|tháng|năm|máy|ảnh|quả|cách|hộ|lần|lít|mm|m³|m|%)";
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
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ; khác đơn vị, chỉ có ở lựa chọn sai thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, TI.M, CN.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const quet = tim("Thiết bị nào giúp số hoá một bức tranh"), lan = tim("nối mạng các chi nhánh"), camera = tim("Camera ban đêm ghi hình xám"), tn = tim("Phần mềm tự xem ảnh chụp phổi"), hang = tim("Máy tính tiền ở siêu thị");
  assert.deepEqual(thuLo([camera, gia(lan, "Mỗi giây có = 3 000 KB.")]), ["3 000 KB"]);
  assert.deepEqual(thuLo([camera, gia(lan, "Mỗi giây có = 3 000 byte.")]), []);
  assert.deepEqual(thuLo([quet, gia(lan, "Tranh đưa qua máy quét.")]), ["máy quét"]);
  assert.deepEqual(thuLo([quet, Object.assign({}, lan, { o: [lan.o[0], "Máy quét", "Mạng xã hội", "Mạng điện thoại cố định"] })]), []);
  assert.ok(thuLo([tn, gia(hang, "Máy có trí tuệ nhân tạo.")]).includes("trí tuệ nhân"));
}

/* ---------- lộ theo nghĩa ----------
   Bộ dò ở trên chỉ so chữ của đáp án. LO_NGHIA ghi các chỗ đã gặp khi soạn và rà tay: [câu bị lộ (đoạn chữ của đề; ở kho này hay kho cuối kì I), mẫu chữ không được có ở đề bài, lựa chọn
   đúng, ô nối hay chữ trong hình của câu khác trong kho (câu bị lộ ở kho cuối kì I thì chỉ xét câu cùng chủ đề), chỗ lộ đã sửa]: đề của câu khác kể sẵn điều câu này hỏi. */
const LO_NGHIA = [
  ["Vì sao thợ rèn phải nung đỏ thanh sắt rồi mới đập", /mềm ra|dẻo/, "Thợ rèn nung hai đầu thanh sắt cho đỏ và mềm ra nhưng chưa chảy"],
  ["Mỗi ngày nhà máy cần 100 000 nắp chai", /dập (?:tấm|thép|nhôm)|tấm[^.]{0,30}dập/, "dập tấm trong khuôn thành thân xoong"],
  ["Máy sấy tóc được vẽ thành sơ đồ khối", /dây đốt|dây nóng/, "Hình máy ấp trứng: Bộ phận xử lí | Bộ điều khiển, | dây đốt"],
  ["Kiểu dáng đẹp, màu sắc hợp với căn phòng", /thẩm mĩ/i, "Loại quạt | An toàn | Giá thành | Thẩm mĩ"],
  ["Gang lỏng được rót vào một khuôn hình ống", /li tâm|khuôn quay/, "khuôn quay nhanh làm gang văng ra"],
  ["Nhà Nga có bốn đồ dùng sau", /tự quyết định|tự nhận (?:ra|biết)|tự chủ|robot[^.|]{0,20}thông minh/i, "thiết bị thông minh tự nhận biết rồi tự quyết định"],
  ["Trạm thứ nhất đo mực nước hồ", /cùng một (?:thông tin|kết luận)/, "hai trạm cùng kết luận | cùng một kết luận"],
  ["Dải ô trong hình".toLowerCase(), /(?<![01])110(?![01])|(?<![01])1101(?![01])/, "Đổi 13 và 6 sang hệ nhị phân: 1101 và 110"],
  ["Có cài phần mềm chống virus".toLowerCase(), /không (?:cần )?nối (?:mạng|Internet)[^.|]{0,40}nhiễm/, "Máy không nối Internet thì không thể nhiễm mã độc"],
  // câu của kho cuối kì I
  ["Muốn có dây thép nhỏ và dài, người ta cho phôi đi qua lỗ", /(?<![\p{L}])kéo (?:dây|sợi|đồng|thép|dài|thành)/iu, "Xưởng kéo dây đồng cho nhỏ dần"],
  ["Vì sao in 3D làm được những vật có khoang rỗng kín", /đắp (?:mỗi|từng|dần)|(?:mỗi|từng) lớp/, "Máy in 3D đắp nhựa từng lớp thành chiếc răng"],
  ["Bảng mã ASCII mở rộng dành 8 bit", /(?<!\d)256(?!\d)/, "bảng có 256 chỗ, chừa 128 chỗ"],
  ["Hình vẽ mạng của một trường học", /router|bộ định tuyến/i, "Máy chủ | Router | Internet"],
  ["Nhôm, đồng, kẽm được điều chế từ quặng", /luyện kim (?:màu|đen)/i, "Nhà máy nấu quặng sắt | Luyện kim đen"],
  ["Khi đánh giá một công nghệ, người ta đo khói bụi", /môi trường/i, "Chưa xét tác động đến môi trường"]
];
LO_NGHIA.forEach(([has, r, cu]) => { assert.ok(r.test(cu), "mẫu LO_NGHIA bắt được chỗ lộ cũ: " + cu); const [m, lo_] = mot(MON.flatMap((x) => x.kho.concat(x.ck1).filter((q) => q.q.includes(has)).map((q) => [x, q])), "câu “" + has + "”");
  m.kho.filter((q) => q !== lo_ && (m.kho.includes(lo_) || q.topic === lo_.topic)).forEach((q) => { const s = [q.q].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.l || [], q.svg ? texts(q.svg).map((t) => t.t) : []).join(" | "); assert.ok(!r.test(s), ten.get(q) + " làm lộ câu “" + has + "”: " + (r.exec(s) || [])[0]); }); });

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
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "match").length} câu nối cột, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; ` +
  `đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
