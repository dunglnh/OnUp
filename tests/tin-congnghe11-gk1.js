// Kiểm tra ngân hàng Tin học 11 và Công nghệ 11 (Công nghệ cơ khí) giữa học kì I của Phiên N11-gk1-tin-congnghe (data/banks/11-tin.js,
// data/banks/11-congnghe.js: mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/tin-congnghe10-gk1.js
// (kho không có câu riêng, bảng TRA, so với kho cuối kì I cùng môn) và tests/tin-congnghe11-ck1.js (mũi tên, sơ đồ khối, mạch lôgic, trục bậc). Số đề, số câu lấy
// từ danh mục.
// Mọi câu đều có kiểm tra: câu hỏi điều sách nêu thì tra bảng TRA (đoạn chữ của câu, đáp án, cụm chữ của sách in năm 2026 làm căn cứ); câu có phép
// tính, có hình, câu trả lời ngắn, đúng/sai 4 ý, nối cột, sắp xếp, tự luận thì ở CHECKS: số liệu đọc từ chữ của đề hay từ hình, đáp án tính lại (so
// với ans, o[0], r của câu nối cột, o của câu sắp xếp hoặc 4 ý; câu tự luận so với thang chấm và bài gợi ý).
// Tin học (Bài 1–8 trừ bài thực hành 2): phép cộng nhị phân có số chưa biết, đổi GB, megabit, thời gian chép tệp, tần số bộ xử lí, số điểm ảnh, dung lượng thư đính kèm; đầu vào của
// từng cổng lôgic, bảng chân trị của đèn cảm biến; chọn máy in, dịch vụ lưu trữ theo bảng số liệu; ô tìm kiếm của Gmail chạy thử trên năm thư. Hình đọc lại bằng code: đường đi của
// dữ liệu có mũi tên đánh số, dải liên cung tô màu, bốn cổng (nhận ra từng loại theo hình dạng), mạch lôgic, bảng.
// Công nghệ (Công nghệ cơ khí, Bài 1–9): phần vật liệu bỏ đi khi đổi loại phôi, khối lượng riêng từ hai bình chia độ, độ giãn dài của cao su, chromium của một mẻ thép, số đoạn phôi kể cả mạch cưa, số
// lượt tiện, vận tốc cắt; nhóm vật liệu, tính chất, việc máy tiện và máy phay làm được theo bảng ghi trong script. Hình đọc lại: hai bình chia độ, trục bậc có kích thước,
// mặt cắt rãnh chữ T, sơ đồ quy trình có hai bước xếp ngược (thử đổi từng cặp bước), bảng.
// Rồi: phép tính viết trong lời giải, mọi số của lời giải có nguồn; chữ (số, dấu thanh kiểu sách, không cấp huyện, tỉnh đã nhập); lời dặn (X86); môn, lịch thi, phạm vi của
// gk1-l11; ma trận 10 – 8 – 7, chủ đề đúng chữ các chủ đề đầu của kho cuối kì I và lấy từ tên bài, tên chương ở mục lục, mỗi chủ đề ít nhất 8 câu chấm tự động trong kho, 10 câu khi
// tính cả kho cuối kì I; dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, hai câu tự luận ở hai ô Vận dụng khác nhau, độ dài đáp án đúng, rút thử; câu cùng chủ
// đề không trùng đáp án câu của kho cuối kì I, đề bài không có chuỗi 6 từ trùng kho đó, không gần trùng câu của các kho Tin học lớp 6–10, 12, Công
// nghệ lớp 8, 9, 10, 12 và mọi kho lớp 11; dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (DA_XEM), giữa câu cùng chủ đề của kho này và kho cuối kì I
// (DA_XEM_CHU_DE), các chỗ lộ theo nghĩa đã gặp (LO_NGHIA); không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của
// kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/tin-congnghe11-gk1.js → in MATH OK.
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
   BAI: chủ đề (đúng chữ kho cuối kì I), các bài của chủ đề, mục của mục lục (README của cuốn ở OnUp-Book) mà chủ đề ghi lại: tên bài, tên các bài ghép lại, hay tên chương; mọi
   từ của chủ đề có trong tên mục, theo đúng thứ tự; KHONG: bài thực hành trong phạm vi, không có chủ đề riêng; NUM: số câu trả lời ngắn ít nhất của mỗi đề; DANG: dạng câu của
   môn; NHAC: các ý lời dặn phải có. */
const CHU_TI = ["Hệ điều hành. Phần mềm nguồn mở và phần mềm chạy trên Internet", "Bên trong máy tính. Kết nối máy tính với các thiết bị số", "Lưu trữ và chia sẻ tệp tin trên Internet",
  "Tìm kiếm thông tin trên Internet. Thư điện tử và mạng xã hội"];
const CHU_CN = ["Giới thiệu chung về cơ khí chế tạo", "Vật liệu cơ khí", "Các phương pháp gia công cơ khí"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-11-khoa-hoc-may-tinh", ki: "ti", PHAM_VI: "Tin học: Bài 1–8 (trường kiểm tra cả Bài 9 thì xem đề cương của trường).", NUM: 3, DANG: ["mc", "tf4", "num", "match", "order", "essay"],
    BAI: [[CHU_TI[0], [1, 3], ["Bài 1. Hệ điều hành", "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet"]], [CHU_TI[1], [4, 5], ["Bài 4. Bên trong máy tính", "Bài 5. Kết nối máy tính với các thiết bị số"]],
      [CHU_TI[2], [6], ["Bài 6. " + CHU_TI[2]]], [CHU_TI[3], [7, 8], ["Bài 7. Thực hành tìm kiếm thông tin trên Internet", "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội"]]],
    KHONG: { 2: /^Thực hành/ }, NHAC: ["Tin học 11, phần chung của hai định hướng, Bài 1–8:", "Một số câu cần máy tính cầm tay.", "(Bài 9) thì ôn thêm đề cuối kì I", "theo đề cương của trường"] },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-11-cong-nghe-co-khi", ki: "cn", PHAM_VI: "Công nghệ: Công nghệ cơ khí Bài 1–9 (trường chỉ kiểm tra đến Bài 6 thì xem đề cương của trường).", NUM: 3, DANG: ["mc", "tf4", "num", "order", "essay"],
    BAI: [[CHU_CN[0], [1, 2], ["Chương I. GIỚI THIỆU CHUNG VỀ CƠ KHÍ CHẾ TẠO"]], [CHU_CN[1], [3, 4, 5, 6], ["Chương II. VẬT LIỆU CƠ KHÍ"]], [CHU_CN[2], [7, 8, 9], ["Chương III. CÁC PHƯƠNG PHÁP GIA CÔNG CƠ KHÍ"]]],
    KHONG: {}, NHAC: ["Công nghệ 11 – Công nghệ cơ khí, Bài 1–9:", "Một số câu cần máy tính cầm tay.", "(Bài 6) thì bỏ qua các câu về gia công", "Công nghệ chăn nuôi thì ôn theo sách đó"] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.CHU_DE = m.BAI.map((b) => b[0]);
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": đề ngẫu nhiên không có câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Giữa kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn (cả câu riêng): cùng chữ chủ đề, để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  [...p.pool.from, p.id].forEach((id, k, ds) => p.questions.filter((q) => q.src === id).forEach((q, i) => ten.set(q, "ck1-" + m.ki + (k < ds.length - 1 ? k + 1 : "r") + "#" + (i + 1))));
});
const [TI, CN] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi gk1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l11 ghi “" + m.PHAM_VI + "”");
    // các bài có chủ đề cùng các bài thực hành là đúng các bài của phạm vi
    const [, tu, den] = /Bài (\d+)–(\d+)/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b);
    assert.deepEqual(bai, Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở gk1-l11");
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
const soCoX = new Map(); // câu → các cụm của lời giải đã so ở CHECKS (số trong đó coi như có nguồn)
const coX = (q, ...cum) => cum.forEach((c) => { assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"); soCoX.set(q, (soCoX.get(q) || []).concat(c)); });
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
const thuong = (s) => String(s).normalize("NFC").toLowerCase();

/* ---------- bảng theo sách ----------
   TRA: mỗi dòng là [đề (ti1, ti2, cn1, cn2), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ, chữ lời giải phải có (nếu cần)]. Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ của
   cuốn (so sau khi bỏ dấu, gộp nguyên âm). */
const TRA = [
  // ---- Tin học, Đề 1 ----
  ["ti1", "Nút Start và thanh công việc ở cạnh dưới màn hình", "Windows 95", ["Chỉ từ phiên bản Windows 95 (1995)", "hiện nay vẫn được dùng như bảng chọn Start"], ["Windows 95 ra đời năm 1995"]],
  ["ti1", "muốn xem một thư mục có những tệp gì", "File Explorer", ["tiện ích File Explorer của Windows để quản lí tệp"]],
  ["ti1", "Đoàn trường cần làm bài trình chiếu", "Impress", ["Calc và Impress"]],
  ["ti1", "Hoa đang nhập điểm thi đua của lớp vào Google Sheets", "Bảng được tự động lưu lên mạng ngay trong lúc gõ", ["Văn bản được lưu tự động trên không gian lưu trữ"]],
  ["ti1", "chú trọng kết nối không dây hơn nhiều", "Người dùng mang điện thoại theo tới khắp nơi", ["chú trọng đến khả năng kết nối mạng không dây"]],
  ["ti1", "Vừa bấm nút nguồn, máy tính đã tự kiểm tra", "ROM", ["các chương trình kiểm tra hay khởi động máy tính"]],
  ["ti1", "Nay một loại cổng đã thay cho cả hai", "USB", ["loại bỏ nhiều cổng khác được dùng trước đây", "cổng Parallel dùng cho máy in, cổng PS/2 cho bàn phím"]],
  ["ti1", "Hình trên màn hình được vẽ lại liên tục", "Tần số quét", ["đỡ mỏi mắt"]],
  ["ti1", "Ổ đĩa trực tuyến của Vân để lẫn lộn", "Tạo các thư mục rồi chuyển tệp vào", ["tạo mới thư mục, tệp và quản lí"]],
  ["ti1", "Bốn bạn trong nhóm đều tải tệp BaoCao về máy", "Cùng mở một tệp và sửa ngay trên trình duyệt", ["mở và chỉnh sửa trực tuyến các tệp"]],
  ["ti1", "Con số 2 340 000 cho biết điều gì", "Số trang mà máy thấy hợp với từ khoá", ["Khoảng 15.200.000 kết quả"]],
  ["ti1", "Khi chưa chỉnh gì, hộp thư thường xếp", "Thư mới nhận nằm trên cùng", ["theo trình tự thời gian thư được gửi tới"]],
  ["ti1", "Muốn chắc là đã chỉnh đúng", "Nhờ một người chưa kết bạn mở trang của Nga xem", ["Kiểm thử các cài đặt vừa thiết lập"]],
  // ---- Tin học, Đề 2 ----
  ["ti2", "dùng lại phần lõi của một hệ điều hành nguồn mở", "LINUX", ["xây dựng trên lõi của LINUX"]],
  ["ti2", "Mỗi ứng dụng hiện trong một khung riêng", "Cửa sổ", ["hình chữ nhật trên màn hình dành cho một ứng dụng"]],
  ["ti2", "Giấy phép cho biết điều gì", "Người dùng được làm những gì với phần mềm", ["được phép sử dụng, thường được gọi là"]],
  ["ti2", "bạn xoay ngang máy thì ảnh cũng xoay theo", "Cảm biến nhận ra máy đang nằm ngang", ["cảm biến để tạo các giao tiếp"]],
  ["ti2", "dễ dùng là tiêu chí hàng đầu của hệ điều hành", "Phần lớn người dùng máy cá nhân không chuyên về máy tính", ["dễ sử dụng là tiêu chí quan trọng nhất"]],
  ["ti2", "Mở thân máy tính ra, bạn thấy một tấm mạch lớn", "Bảng mạch chính", ["gọi là bảng mạch chính"]],
  ["ti2", "phải cài thêm một phần mềm do hãng làm máy in cung cấp", "Trình điều khiển", ["trình điều khiển (driver) do hãng sản xuất"]],
  ["ti2", "vừa đưa được dữ liệu vào máy tính, vừa nhận", "Ổ cứng gắn ngoài", ["vừa là thiết bị vào, vừa là thiết bị ra"]],
  ["ti2", "có mục “Được chia sẻ với tôi”", "Tệp của người khác mà Nam được quyền mở", ["Kiểm tra thông tin chia sẻ của tệp"]],
  ["ti2", "danh sách kết quả toàn những trang không liên quan", "Đổi sang từ khoá nói rõ hơn điều cần tìm", ["quay lại bước 2 với từ khoá khác"]],
  ["ti2", "tự ghi nơi đăng vào mỗi bài", "Dịch vụ chia sẻ vị trí", ["dịch vụ chia sẻ vị trí"]],
  ["ti2", "Hà gõ cùng một từ khoá vào hai máy tìm kiếm", "Mỗi máy thu thập và xếp hạng trang web theo cách riêng", ["so sánh giữa các máy tìm kiếm"]],
  // ---- Công nghệ, Đề 1 ----
  ["cn1", "xưởng phải có sẵn bản vẽ và quy trình gia công", "Hồ sơ kĩ thuật", ["hồ sơ kĩ thuật gồm các bản vẽ kĩ thuật"]],
  ["cn1", "phần lớn sản phẩm của cơ khí chế tạo là loại nào", "Chi tiết để lắp vào các máy móc sản xuất", ["các chi tiết máy của các máy móc sản xuất"]],
  ["cn1", "dựa nhiều nhất vào kiến thức của những ngành nào", "Toán học, Vật lí, công nghệ vật liệu", ["kiến thức của Toán học, nguyên lí của Vật lí", "các kết quả của công nghệ vật liệu"]],
  ["cn1", "Thợ hàn, thợ rèn, thợ cắt gọt kim loại thường làm việc ở đâu", "Phân xưởng sản xuất của nhà máy", ["phân xưởng sản xuất của các nhà máy"]],
  ["cn1", "Thiết kế ghế xếp cho hội trường", "Ghế sẽ nặng và đắt hơn mà không cần thiết", ["yêu cầu kinh tế – kĩ thuật"]],
  ["cn1", "Bu lông thép mạ kẽm để ngoài trời", "Ngăn thép tiếp xúc với nước và không khí", ["Xử lí bề mặt là tạo cho sản phẩm những tính chất mới như: chống gỉ"]],
  ["cn1", "Đai truyền của máy xát gạo", "Cao su", ["cao su được dùng làm săm lốp", "đai truyền, vòng đệm"]],
  ["cn1", "Vỏ của một chiếc mũ đua xe", "Composite", ["Composite là vật liệu được tổ hợp từ hai hay nhiều loại vật liệu thành phần khác nhau"]],
  ["cn1", "Vỏ của máy khoan cầm tay chạy điện", "Nhựa cách điện, lại nhẹ nên cầm an toàn hơn", ["cách điện, cách nhiệt, chịu ăn mòn", "nhẹ, không dẫn điện"]],
  ["cn1", "Dao, kéo, mũi khoan thường làm bằng thép có nhiều carbon", "Thép nhiều carbon cứng hơn nên lưỡi lâu cùn", ["thép carbon cao được sử dụng để sản xuất dụng cụ cắt"]],
  ["cn1", "biến một tấm thép thành chiếc bát", "Dập nguội", ["đúc, rèn, dập nóng, dập nguội"]],
  ["cn1", "Trên máy tiện có một bộ phận gồm các chấu kẹp", "Mâm cặp", ["Mâm cặp"]],
  ["cn1", "lập quy trình công nghệ theo ba bước chính. Bước đầu tiên là gì", "Tìm hiểu chi tiết cần làm và số lượng", ["xác định dạng sản xuất", "Chọn phôi và phương pháp chế tạo phôi", "Xác định trình tự các bước gia công chi tiết"]],
  ["cn1", "thợ cố làm xong mọi bước làm được rồi mới tháo phôi", "Phôi bị lệch khi kẹp lại, kích thước sai đi", ["cần giữ nguyên máy tiện và", "đồng thời kẹp chặt phôi"]],
  ["cn1", "Nhà máy cần 50 000 tay nắm cửa", "Đúc áp lực trong khuôn kim loại", ["như độ nhẵn bề mặt cao như phương pháp đúc áp lực"]],
  // ---- Công nghệ, Đề 2 ----
  ["cn2", "Khung xe đạp đã hàn, mài xong", "Xử lí và bảo vệ bề mặt", ["Xử lí và bảo vệ bề mặt"]],
  ["cn2", "Máy giặt, quạt điện, máy xay sinh tố", "Giúp cuộc sống hằng ngày tiện nghi hơn", ["cuộc sống của con người trở nên tiện nghi"]],
  ["cn2", "một tổ thợ gắn động cơ, trục kim, bàn đạp vào thân máy", "Lắp ráp sản phẩm", ["tổ hợp các chi tiết thành thiết bị hoặc sản phẩm hoàn chỉnh"]],
  ["cn2", "Chọn máy, chọn dao cắt, xác định tốc độ cắt", "Gia công các chi tiết", ["chọn thiết bị, dụng cụ cắt"]],
  ["cn2", "Xưởng tiện một loạt trục giống nhau", "Dao mòn dần nên trục làm sau lệch cỡ dần", ["sử dụng các dụng cụ đo kiểm"]],
  ["cn2", "vẽ chi tiết có một lỗ cong vòng nằm sâu", "Khả năng của các máy gia công", ["tính công nghệ khi chế tạo của chi tiết"]],
  ["cn2", "trong ba sợi dây kim loại cùng cỡ", "Dùng tay uốn thử từng sợi", ["dễ uốn thì tính dẻo cao hơn"]],
  ["cn2", "gồm các hạt cỡ phần tỉ mét", "Vật liệu nano", ["lớp phủ lên các bạc trục"]],
  ["cn2", "Vỏ động cơ lớn, thân máy công nghiệp", "Gang", ["vỏ máy như vỏ động cơ", "giòn nhưng tính đúc lại tốt"]],
  ["cn2", "Ghế nhựa để ngoài sân vài năm", "Nhựa lão hoá dần vì nắng, nóng, ẩm", ["lão hoá dưới tác dụng của nhiệt độ, độ ẩm, tia cực tím"]],
  ["cn2", "Hai chiếc trục chịu được lực như nhau", "Bền hơn nên làm được máy gọn, nhẹ hơn", ["giảm nhẹ khối lượng và kích thước máy"]],
  ["cn2", "Máy in để bàn cần những bánh răng nhỏ", "Nhựa nhiệt dẻo", ["nhựa nhiệt dẻo được dùng để chế tạo bánh răng"]],
  ["cn2", "Khi hàn hồ quang tay", "Dòng điện phóng giữa que hàn và tấm thép", ["tia lửa hồ quang"]],
  ["cn2", "Xưởng dùng một chùm sáng rất mạnh", "Cắt bằng tia laser", ["gia công bằng tia nước", "gia công bằng tia laser"]],
  ["cn2", "Có cách đúc dùng mẫu bằng sáp", "Sáp gặp nóng thì chảy hết ra khỏi khuôn", ["chảy và thoát ra khỏi khuôn"]]
];
/* TOC_DO: thời gian lấy dữ liệu của từng chỗ cất, cỡ nano giây (Tin học Bài 4: thanh ghi ở trong bộ xử lí, bộ nhớ trong nhanh hơn bộ nhớ ngoài); CAP: cáp nào truyền hình, truyền tiếng (Bài 5);
   NHOM: nhóm của vật liệu kim loại (Công nghệ Bài 4); LOAI_TC: loại của từng tính chất (Bài 4); LAM_DUOC: việc máy tiện vạn năng làm được, việc phải nhờ máy phay, máy khoan (Bài 8); máy mài không tạo ra rãnh. */
const TOC_DO = [[/^Thanh ghi/, 1], [/^RAM$/, 1e2], [/^Đĩa cứng$/, 1e7], [/^Đĩa quang$/, 1e8]];
const CAP = { VGA: { hinh: true, tieng: false }, HDMI: { hinh: true, tieng: true } };
const NHOM = { Gang: "sắt", "Thép carbon": "sắt", "Thép hợp kim": "sắt", "Kẽm": "màu", "Nhôm": "màu", "Đồng": "màu" };
const LOAI_TC = [[/dẫn điện/, "vật lí"], [/lớp xanh/, "hoá học"], [/kéo rất mạnh thì/, "cơ học"], [/nặng hơn miếng nhôm cùng cỡ/, "vật lí"]];
const LAM_DUOC = { "Máy tiện": ["mặt tròn xoay", "mặt đầu", "mặt côn", "ren trong", "ren ngoài", "khoan lỗ", "kim loại", "phi kim loại"], "Máy phay": ["mặt phẳng", "rãnh chữ nhật", "rãnh chữ T", "phay định hình", "khoan, khoét, doa", "mặt cong"], "Máy khoan": ["khoan lỗ"], "Máy mài": [] };
const SACH_CO = {
  "tin-hoc-11-khoa-hoc-may-tinh": ["thực chất là các máy tính cá nhân", "hợp mảnh", "bảo vệ chống đánh cắp ý tưởng", "cung cấp cả mã nguồn để có thể sửa", "không truyền âm thanh", "truyền đồng thời cả âm thanh và hình ảnh", "các tham số kết nối mạng",
    "cho phép CPU truy cập tới với tốc độ rất nhanh", "Soạn thảo lời nhắn", "Nháy nút phải chuột vào tệp tin cần chia sẻ", "Đăng nhập vào Facebook", "Trong mục Tạo, chọn Trang", "Chọn hạng mục", "Chỉ mình tôi", "Bộ nhớ ngoài"],
  "cong-nghe-11-cong-nghe-co-khi": ["Bước 1: Đọc bản vẽ chi tiết", "phương pháp gia công bằng áp lực", "phương pháp hàn, cắt", "gọi là kim loại và hợp kim màu", "khối lượng riêng, nhiệt độ nóng chảy", "tính dẫn nhiệt, tính dẫn điện và từ tính", "Nhôm và hợp kim nhôm có tính dẫn điện", "có độ bền thấp, tính dẻo cao",
    "Nhôm có khả năng chống ăn mòn tốt", "700% đến 800%", "mối hàn có độ kín và độ bền cao", "Đường kính phôi phải lớn hơn đường kính lớn nhất của chi tiết", "Đảo đầu, tiện", "khoan lỗ và tiện được các vật liệu kim loại và phi kim loại", "tiện được các loại ren trong", "Máy phay có thể phay mặt phẳng", "rãnh chữ T"]
};
const gop1 = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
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
/* Bảng kẻ ô (như tests/tin-congnghe10-gk1.js): đường kẻ mảnh tô ink ngang hết bề rộng, dọc hết chiều cao; các hàng cao bằng nhau; mỗi ô một chữ cách mép trái ô 6, cách mép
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
/* Mũi tên, sơ đồ khối (như tests/tin-congnghe11-ck1.js): đoạn thẳng nối vào giữa đáy một tam giác tô ink cao 8, cùng hướng; mũi tên đi từ viền khối này tới viền khối kia; nhãn “(k)”
   đứng ngoài khối là nhãn của mũi tên gần nó nhất. Trả về { khoi: [{ ten }], mui: [{ tu, den, nhan }] }. */
const muiTen = (svg, at) => {
  const day = doan(svg).map(dau), tg = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points));
  assert.equal(day.length, tg.length, at + ": đường nối nào cũng có một đầu mũi tên");
  return tg.map((p) => { const goc = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], d = mot(day.filter((x) => kc(x[1], goc) < 0.05), at + ": đường nối vào đầu mũi tên"), u = [goc[0] - d[0][0], goc[1] - d[0][1]], v = [p[0][0] - goc[0], p[0][1] - goc[1]];
    assert.ok(p.length === 3 && gan(kc(p[0], goc), 8, 1e-6) && Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.05 && u[0] * v[0] + u[1] * v[1] > 0, at + ": đầu mũi tên cùng hướng với đường nối"); return { tu: d[0], den: p[0], duong: d.concat([p[0]]) }; });
};
const docKhoi = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, chu: [] })), nhan = [], nam = (h, k) => h[0] >= k.x0 && h[1] >= k.y0 && h[2] <= k.x1 && h[3] <= k.y1;
  K.forEach((a, i) => K.slice(i + 1).forEach((b) => assert.ok(a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0, at + ": hai khối đè lên nhau")));
  texts(svg).forEach((t) => { const k = K.find((o) => nam(hopChu(t), o)); (k ? k.chu : nhan).push(t); });
  K.forEach((k) => { assert.ok(k.chu.length, at + ": khối nào cũng có chữ"); k.ten = k.chu.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "); });
  const cua_ = (p) => mot(K.filter((k) => p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1 && (p[0] === k.x0 || p[0] === k.x1 || p[1] === k.y0 || p[1] === k.y1)), at + ": mũi tên chạm viền của một khối").ten;
  const mui = muiTen(svg, at).map((m) => ({ tu: cua_(m.tu), den: cua_(m.den), duong: m.duong, nhan: "" }));
  nhan.forEach((t) => { const h = hopChu(t), g = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2], d = mui.map((m) => Math.min(...m.duong.slice(1).map((q, i) => kcDoan(g, m.duong[i], q)))), i = d.indexOf(Math.min(...d));
    assert.ok(/^\(\d\)$/.test(t.t) && d[i] < 24 && d.every((x, j) => j === i || x > 1.5 * d[i]) && !mui[i].nhan, at + ": nhãn “" + t.t + "” đứng cạnh một mũi tên"); mui[i].nhan = t.t; });
  return xong(svg, at, { khoi: K, mui });
};
// sơ đồ khối xếp dọc: mũi tên nối từng khối với khối ngay dưới; trả về chữ các khối từ trên xuống
const docDoc = (svg, at) => { const { khoi, mui } = docKhoi(svg, at), K = [...khoi].sort((a, b) => a.y0 - b.y0);
  assert.ok(K.every((k) => k.x0 === K[0].x0 && k.x1 === K[0].x1) && mui.length === K.length - 1, at + ": các khối thẳng hàng"); K.slice(1).forEach((k, i) => mot(mui.filter((m) => m.tu === K[i].ten && m.den === k.ten), at + ": mũi tên từ “" + K[i].ten + "” xuống “" + k.ten + "”")); return K.map((k) => k.ten); };
/* Dải ô liền nhau (liên cung của đĩa cứng): ô bằng nhau, chung cạnh; ô tô acc (0,6) là có, ô nền surface là không; hai số ở dưới là số của ô đầu và ô cuối. Trả về mảng
   đúng, sai theo thứ tự ô. */
const docDai = (svg, at) => {
  const O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, co: r.fill === "acc" && r["fill-opacity"] === "0.6" ? true : r.fill === "surface" ? false : assert.fail(at + ": ô tô acc hay để nền") })).sort((a, b) => a.x - b.x), T = texts(svg).sort((a, b) => a.x - b.x);
  assert.ok(O.every((o, i) => o.y === O[0].y && o.w === O[0].w && o.h === O[0].h && (!i || o.x === O[i - 1].x + O[i - 1].w)), at + ": các ô bằng nhau, liền nhau"); const giua = (o) => o.x + o.w / 2;
  assert.ok(T.length === 2 && T[0].t === "1" && +T[1].t === O.length && gan2(T[0].x, giua(O[0])) && gan2(T[1].x, giua(O[O.length - 1])), at + ": số của ô đầu, ô cuối"); return xong(svg, at, O.map((o) => o.co));
};
/* Bốn cổng ở cạnh máy tính, nhận ra theo hình dạng: VGA hình thang có nhiều lỗ tròn; USB hình chữ nhật có lưỡi ở giữa; cổng mạng gần vuông, trong có khe và một hàng tiếp điểm; HDMI
   dẹt, vát hai góc dưới, có lưỡi ở giữa. Trả về { tên ghi dưới cổng: loại }. */
const docCong = (svg, at) => {
  const PG = tags(svg, "polygon").map((p) => diem(p.points)), RC = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, fill: r.fill })), LO = tags(svg, "circle").map((c) => [+c.cx, +c.cy]), D = doan(svg);
  const hop = (P) => ({ x0: Math.min(...P.map((p) => p[0])), y0: Math.min(...P.map((p) => p[1])), x1: Math.max(...P.map((p) => p[0])), y1: Math.max(...P.map((p) => p[1])) }), trong = (a, b) => a.x0 > b.x0 && a.x1 < b.x1 && a.y0 > b.y0 && a.y1 < b.y1;
  const ngoai_ = PG.map((p) => Object.assign(hop(p), { p })).concat(RC.filter((r) => r.fill === "surface")), VO = ngoai_.filter((a) => !ngoai_.some((b) => b !== a && trong(a, b))), LUOI = RC.filter((r) => r.fill === "ink");
  const loai = (v) => { const lo_ = LO.filter((c) => c[0] > v.x0 && c[0] < v.x1 && c[1] > v.y0 && c[1] < v.y1).length, luoi = LUOI.filter((r) => trong(r, v)).length, td = D.filter((l) => l.x1 === l.x2 && l.x1 > v.x0 && l.x1 < v.x1 && l.y1 > v.y0 && l.y2 < v.y1).length, w = v.x1 - v.x0, h = v.y1 - v.y0;
    if (v.p && v.p.length === 4 && lo_ >= 12 && !luoi) return "VGA"; if (v.p && v.p.length === 6 && luoi === 1 && w > 2 * h && v.p.filter((p) => p[1] === v.y0).length === 2) return "HDMI";
    if (!v.p && luoi === 1 && w > 1.5 * h) return "USB"; if (!v.p && td === 8 && Math.abs(w - h) <= 0.2 * w && ngoai_.some((b) => b.p && b.p.length === 8 && trong(b, v))) return "mạng"; return assert.fail(at + ": cổng có hình dạng lạ"); };
  const T = texts(svg); assert.equal(VO.length, T.length, at + ": mỗi cổng một tên"); return xong(svg, at, Object.fromEntries(T.map((t) => [t.t, loai(mot(VO.filter((v) => gan2((v.x0 + v.x1) / 2, t.x) && v.y1 < t.y), at + ": cổng ở trên chữ “" + t.t + "”"))])));
};
/* Mạch lôgic (như tests/tin-congnghe11-ck1.js, kí hiệu theo sách Hình 4.7): cổng AND lưng thẳng, đầu nửa hình tròn; cổng NOT là tam giác có vòng tròn nhỏ ở đỉnh; dây nối ngang
   hoặc dọc, nối nhau ở đầu mút; lối vào là chữ thường bên trái, lối ra là chữ R bên phải. Trả về { vao, cong: [loại], ham(giá trị) → 0, 1 }. */
const docMach = (svg, at) => {
  const cong = [], day = doan(svg).map(dau), k = (p) => p[0] + "," + p[1];
  [...svg.matchAll(/<path d="([^"]*)"/g)].forEach(([, d]) => { const m = /^M (\S+) (\S+) H (\S+) A (\S+) (\S+) 0 0 1 (\S+) (\S+) H (\S+) Z$/.exec(d); assert.ok(m, at + ": hình lạ trong mạch lôgic: " + d); const [x, y, xm, r, r2, xm2, y2, x2] = m.slice(1).map(Number);
    assert.ok(r === r2 && xm === xm2 && x2 === x && y2 === y + 2 * r && xm > x, at + ": cổng AND vẽ sai"); cong.push({ loai: "AND", vao: [[x, y + r / 2], [x, y + 1.5 * r]], ra: [xm + r, y + r] }); });
  const tron = tags(svg, "circle"); tags(svg, "polygon").map((p) => diem(p.points)).forEach((p) => { assert.ok(p.length === 3 && p[0][0] === p[1][0] && p[2][1] === (p[0][1] + p[1][1]) / 2 && p[2][0] > p[0][0], at + ": tam giác của cổng NOT");
    mot(tron.filter((c) => +c.r === 5 && +c.cx === p[2][0] + 5 && +c.cy === p[2][1]), at + ": vòng tròn của cổng NOT"); cong.push({ loai: "NOT", vao: [[p[0][0], p[2][1]]], ra: [p[2][0] + 10, p[2][1]] }); });
  assert.equal(tron.length, cong.filter((g) => g.loai === "NOT").length, at + ": vòng tròn chỉ ở cổng NOT"); assert.ok(day.every(([p, q]) => (p[0] === q[0]) !== (p[1] === q[1])), at + ": dây nối ngang hoặc dọc");
  const cha = day.map((_, i) => i), goc = (i) => (cha[i] === i ? i : (cha[i] = goc(cha[i]))); day.forEach((a, i) => day.forEach((b, j) => { if (i < j && a.some((p) => b.some((q) => k(p) === k(q)))) cha[goc(i)] = goc(j); }));
  const luoi = (p) => { const i = day.findIndex((d) => d.some((q) => k(q) === k(p))); assert.ok(i >= 0, at + ": chân cổng có dây nối"); return goc(i); }, nguon = new Map(), chan = new Set(), vao = []; let ra = null;
  texts(svg).forEach((t) => { const trai = t.anchor === "end", d = mot(day.flat().filter((p) => p[1] === t.y - 5 && p[0] === (trai ? t.x + 6 : t.x - 6)), at + ": đầu dây cạnh chữ " + t.t); chan.add(k(d)); if (trai) { assert.ok(/^[a-z]$/.test(t.t) && !vao.includes(t.t), at + ": tên lối vào"); vao.push(t.t); nguon.set(luoi(d), { vao: t.t }); } else { assert.ok(t.t === "R" && ra === null, at + ": lối ra R"); ra = luoi(d); } });
  cong.forEach((g) => { const n_ = luoi(g.ra); assert.ok(!nguon.has(n_), at + ": một lưới dây có hai nguồn"); nguon.set(n_, { cong: g }); chan.add(k(g.ra)); g.luoi = g.vao.map((p) => { chan.add(k(p)); return luoi(p); }); });
  assert.ok(ra !== null && day.every((_, i) => nguon.has(goc(i))) && day.every((d) => d.every((p) => chan.has(k(p)) || day.filter((e) => e.some((q) => k(q) === k(p))).length >= 2)), at + ": dây nào cũng nối đủ hai đầu, có nguồn");
  const tinh = (n_, g, sau) => { assert.ok(sau < 20, at + ": mạch có vòng"); const s = nguon.get(n_); return s.vao ? g[s.vao] : CONG[s.cong.loai](...s.cong.luoi.map((m) => tinh(m, g, sau + 1))); };
  return xong(svg, at, { vao: vao.sort(), cong: cong.map((g) => g.loai).sort(), ham: (g) => tinh(ra, g, 0) });
};
/* Hai bình chia độ đứng cạnh nhau: thành bình là hình chữ nhật không tô, nước tô acc-soft từ đáy lên, có vạch đậm ở mặt nước; vạch chia cách đều, vạch dài hơn có số ở bên trái; tên bình ở dưới. Vật
   thả vào là đa giác nằm trên đáy, chìm hẳn. Trả về { tên bình: { V: số chỉ, vat: số vật,
   co: phần bình bị vật chiếm trên hình vẽ, tính bằng cm³ } }. */
const docBinh = (svg, at) => {
  const R = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, fill: r.fill })), T = texts(svg), L = doan(svg), VAT = tags(svg, "polygon").map((p) => diem(p.points)), ra = {};
  R.filter((r) => r.fill === "none").forEach((b) => { const nuoc = mot(R.filter((r) => r.fill === "acc-soft" && r.x0 === b.x0 && r.x1 === b.x1 && r.y1 === b.y1), at + ": nước trong bình"), mat = mot(L.filter((l) => l.w === 2 && l.x1 === b.x0 && l.x2 === b.x1), at + ": vạch mặt nước"); assert.equal(mat.y1, nuoc.y0, at + ": vạch mặt nước ở mép trên của nước");
    const VC = L.filter((l) => l.w === 1 && l.x1 === b.x0 && l.x2 < b.x1).sort((p, q) => q.y1 - p.y1), SO = T.filter((t) => t.anchor === "end" && gan2(t.x, b.x0 - 5)).map((t) => ({ y: t.y - 5, v: val(t.t) })).sort((p, q) => q.y - p.y), buoc = b.y1 - VC[0].y1;
    assert.ok(VC.length >= 10 && VC.every((l, i) => gan2(b.y1 - l.y1, buoc * (i + 1))) && SO[0].v === 0 && gan2(SO[0].y, b.y1), at + ": vạch chia cách đều, vạch 0 ở đáy");
    const moi = SO[1].v / Math.round((b.y1 - SO[1].y) / buoc); assert.ok(SO.slice(1).every((s) => { const l = VC.find((x) => gan2(x.y1, s.y)); return l && l.x2 - l.x1 === 16 && gan2((b.y1 - s.y) / buoc, s.v / moi); }) && VC.filter((l) => l.x2 - l.x1 === 16).length === SO.length - 1, at + ": số ghi ở vạch dài, đúng tỉ lệ");
    const V = ((b.y1 - nuoc.y0) / buoc) * moi, vat = VAT.filter((p) => p.every((d) => d[0] > b.x0 && d[0] < b.x1)); assert.ok(gan2(V, Math.round(V)) && VC.some((l) => gan2(l.y1, nuoc.y0)), at + ": mặt nước ở đúng một vạch");
    vat.forEach((p) => assert.ok(Math.max(...p.map((d) => d[1])) === b.y1 && p.every((d) => d[1] > nuoc.y0), at + ": vật nằm ở đáy, chìm hẳn")); const cm3 = (p) => (Math.abs(sum(p.map((d, i) => { const e = p[(i + 1) % p.length]; return d[0] * e[1] - e[0] * d[1]; }))) / 2 / (b.x1 - b.x0) / buoc) * moi; assert.ok(T.some((t) => t.t === "cm³" && t.x > b.x1 && t.x < b.x1 + 20), at + ": đơn vị cạnh bình");
    ra[mot(T.filter((t) => t.anchor === "middle" && gan2(t.x, (b.x0 + b.x1) / 2) && t.y > b.y1), at + ": tên bình").t] = { V: Math.round(V), vat: vat.length, co: sum(vat.map(cm3)) }; });
  return xong(svg, at, ra);
};
/* Trục bậc nhìn ngang (như tests/tin-congnghe11-ck1.js): mỗi đoạn trục là một hình chữ nhật, chung đường tâm nét đứt; đường kích thước có mũi tên ở hai đầu, chữ “Øk” cạnh đường dọc, số ở
   trên đường ngang. Kích thước ghi phải khớp hình (mọi số đo cùng một tỉ lệ). Trả về [{ d, l }] từ trái sang phải. */
const docTrucBac = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })).sort((a, b) => a.x - b.x), T = texts(svg), D = tags(svg, "polygon").map((p) => diem(p.points)[0]), KT = doan(svg).filter((l) => !l.dash && dau(l).every((p) => D.some((q) => kc(p, q) < 0.05)));
  const tam = mot(doan(svg).filter((l) => l.dash), at + ": đường tâm"); assert.ok(K.every((k, i) => Math.abs(k.y + k.h / 2 - tam.y1) < 0.05 && (!i || Math.abs(K[i - 1].x + K[i - 1].w - k.x) < 0.05)) && T.length === 2 * K.length && KT.length === 2 * K.length, at + ": các đoạn trục nối tiếp, chung đường tâm, đủ kích thước");
  const ra = K.map((k) => { const doc = mot(KT.filter((l) => l.x1 === l.x2 && Math.abs(l.y1 - k.y) < 0.05 && Math.abs(l.y2 - k.y - k.h) < 0.05), at + ": đường kích thước của đường kính"), ngang = mot(KT.filter((l) => l.y1 === l.y2 && Math.abs(l.x1 - k.x) < 0.05 && Math.abs(l.x2 - k.x - k.w) < 0.05), at + ": đường kích thước của chiều dài");
    const td = mot(T.filter((t) => /^Ø/.test(t.t) && Math.abs(t.y - 5 - tam.y1) < 0.05 && Math.abs(Math.abs(t.x - doc.x1) - 6) < 0.05), at + ": số đường kính"), tl = mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - (ngang.x1 + ngang.x2) / 2) < 0.05 && t.y < ngang.y1 && ngang.y1 - t.y < 10), at + ": số chiều dài"); return { d: val(td.t.slice(1)), l: val(tl.t), kd: k.h, kl: k.w }; });
  const tl = ra[0].kd / ra[0].d; ra.forEach((r) => assert.ok(gan(r.kd / r.d, tl, 0.002) && gan(r.kl / r.l, tl, 0.002), at + ": kích thước ghi khớp hình vẽ")); return xong(svg, at, ra.map(({ d, l }) => ({ d, l })));
};
/* Mặt cắt tấm có rãnh mở lên trên: một đa giác, mọi cạnh ngang hoặc dọc. Trả về { mieng, day }: bề rộng phần trống ở miệng rãnh và ở đáy rãnh. */
const docRanh = (svg, at) => {
  const P = diem(mot(tags(svg, "polygon"), at + ": một đa giác").points), canh = P.map((p, i) => [p, P[(i + 1) % P.length]]), tren = Math.min(...P.map((p) => p[1])), duoi = Math.max(...P.map((p) => p[1])); assert.ok(canh.every(([a, b]) => (a[0] === b[0]) !== (a[1] === b[1])), at + ": cạnh ngang hoặc dọc");
  const dac = (y) => { const X = canh.filter(([a, b]) => a[0] === b[0] && Math.min(a[1], b[1]) < y && y < Math.max(a[1], b[1])).map(([a]) => a[0]).sort((a, b) => a - b); return X.slice(1, -1); }, rong = (y) => { const X = dac(y); return X.length === 2 ? X[1] - X[0] : X.length ? assert.fail(at + ": nhiều hơn một rãnh") : 0; };
  const Y = Array.from({ length: Math.floor(duoi - tren) }, (_, i) => tren + i + 0.5).filter((y) => rong(y) > 0); assert.ok(Y.length && rong(tren + 0.5) > 0, at + ": rãnh mở ở mặt trên"); return xong(svg, at, { mieng: rong(tren + 0.5), day: rong(Y[Y.length - 1]) });
};

/* ---------- các câu cần tính, cần đọc hình, cần đối chiếu ----------
   id: ti1, ti2 (Tin học Đề 1, Đề 2), cn1, cn2 (Công nghệ); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa chọn đúng, mảng các ô phải của câu
   nối cột, các ô đúng thứ tự của câu sắp xếp, hoặc mảng 4 ý của câu đúng/sai); y4: từng ý của câu đúng/sai đúng với mẫu chữ ghi ở đây, kèm nhận định đúng hay sai (tính được thì
   tính); essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => thuong(o) === thuong(chu_)), "lựa chọn “" + chu_ + "”");
const motLuaChon = (q, f) => mot(q.o.filter(f), "lựa chọn thoả điều kiện");
const y4 = (q, ...Y) => { assert.equal(q.o.length, Y.length); Y.forEach(([r], i) => assert.ok(r.test(q.o[i]), "ý " + "abcd"[i] + " đổi chữ, xem lại nhận định: " + q.o[i])); return Y.map((y) => y[1]); };
// xếp các ô theo dãy bước ghi bằng mẫu chữ, mỗi mẫu hợp đúng một ô
const theoBuoc = (q, B) => { assert.equal(q.o.length, B.length, "đủ các bước"); return B.map((r) => mot(q.o.filter((o) => r.test(o)), "ô của bước " + r)); };
const bin = (n_) => n_.toString(2), dec = (s) => { assert.ok(/^[01]+$/.test(s), "số nhị phân: " + s); return parseInt(s, 2); };
// bốn cổng lôgic, mỗi cổng là một hàm có đúng số đầu vào của cổng đó; mọi bộ giá trị 0, 1 của các đầu vào
const CONG = { NOT: (a) => 1 - a, AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b };
const boGiaTri = (ten_) => ten_.reduce((r, t) => r.flatMap((g) => [0, 1].map((v) => Object.assign({}, g, { [t]: v }))), [{}]);
const CHECKS = TRA.map(([id, has, dung, , giai]) => ({ id, has, right: (q) => { coX(q, ...(giai || [])); return luaChon(q, dung); } })).concat([
  // ---- Tin học, Đề 1 ----
  { id: "ti1", has: "Nhà Hân có một máy tính để bàn chạy Windows", right: (q) => { assert.ok(/một điện thoại chạy Android/.test(q.q)); coX(q, "đó là hai hệ điều hành khác nhau"); return y4(q, [/^Điện thoại thực chất cũng là một máy tính cá nhân/, true], [/^Chép tệp cài đặt trò chơi của máy tính sang điện thoại thì điện thoại cài được luôn/, false], [/^Cả hai máy đều cần hệ điều hành thì các ứng dụng mới dùng được phần cứng/, true], [/^Cập nhật Windows trên máy tính thì Android trên điện thoại cũng được cập nhật theo/, false]); } },
  { id: "ti1", has: "Xã bạn được tặng 6 máy tính cũ", essay: (q) => { assert.ok(/chưa cài phần mềm nào/.test(q.q) && /Kinh phí rất ít/.test(q.q)); coThang(q, "Ubuntu, Windows", "phần mềm nguồn mở hay thương mại", "Hai lí do đúng", "Một khó khăn có thật và một cách xử lí"); coX(q, "Hệ điều hành: Ubuntu. Soạn thảo văn bản: Writer. Cả hai đều là phần mềm nguồn mở", "Không tốn tiền giấy phép", "viết một tờ hướng dẫn", "Google Docs thì mất mạng là khó soạn tiếp"); } },
  { id: "ti1", has: "Trong bốn cổng lôgic sau", right: (q) => (coX(q, "đổi 0 thành 1, đổi 1 thành 0"), motLuaChon(q, (o) => CONG[/^Cổng (\S+)$/.exec(o)[1]].length === 1)) },
  { id: "ti1", has: "Hình vẽ đường đi của dữ liệu trong máy tính", right: (q) => { const { mui } = docKhoi(q.svg, "đường đi của dữ liệu"), di = (a, b) => mot(mui.filter((m) => m.tu === a && m.den === b), a + " → " + b); assert.ok(/đã cài trong ổ cứng/.test(q.q) && q.x.includes("Ổ cứng là bộ nhớ ngoài") && mui.filter((m) => m.nhan).length === 4);
    assert.deepEqual([di("Thiết bị vào", "Bộ nhớ trong"), di("Bộ nhớ ngoài", "Bộ nhớ trong"), di("Bộ nhớ trong", "Bộ nhớ ngoài"), di("Bộ nhớ trong", "Thiết bị ra")].map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"]); assert.ok(di("Bộ nhớ trong", "Bộ xử lí") && di("Bộ xử lí", "Bộ nhớ trong")); coX(q, "Mũi tên (3) đi ngược lại"); return luaChon(q, "Mũi tên " + di("Bộ nhớ ngoài", "Bộ nhớ trong").nhan); } },
  { id: "ti1", has: "Đèn cầu thang tự sáng khi trời tối", right: (q) => { assert.ok(/s = 1 khi có ánh sáng trời chiếu vào, .* n = 1 khi có người\. Đèn sáng thì R = 1/.test(q.q)); const B = boGiaTri(["s", "n"]), sang = (g) => (1 - g.s) & g.n; coX(q, "s = 1 là trời còn sáng nên đèn không bật, dù n = 0 hay n = 1", "bị che kín thì cảm biến cho s = 0 như ban đêm", "khi s = 0 mà n = 1");
    return y4(q, [/^Khi s = 1 thì đèn tắt, dù có người hay không/, B.filter((g) => g.s === 1).every((g) => !sang(g))], [/^Dùng một cổng NOT và một cổng AND là lắp được mạch này/, B.every((g) => CONG.AND(CONG.NOT(g.s), g.n) === sang(g))], [/^Nếu cảm biến ánh sáng bị che kín thì giữa trưa có người đi qua, đèn vẫn sáng/, sang({ s: 0, n: 1 }) === 1], [/^Trong bốn trường hợp của s và n, có hai trường hợp đèn sáng/, B.length === 4 && B.filter(sang).length === 2]); } },
  { id: "ti1", has: "cả ba số viết ở hệ nhị phân", right: (q) => { const [, a, b] = /Cho x \+ ([01]+) = ([01]+), cả ba số/.exec(q.q), x = dec(b) - dec(a), cong = (s) => [...s].map((c, i) => (c === "1" ? 2 ** (s.length - 1 - i) : 0)).filter(Boolean).join(" + "); coX(q, `Số ${a} có giá trị ${cong(a)} = ${dec(a)}`, `số ${b} có giá trị ${cong(b)} = ${dec(b)}`, `viết ở hệ nhị phân là ${bin(x)}`); return x; } },
  { id: "ti1", has: "Một bộ xử lí chạy ở tần số", right: (q) => { const [f1, t] = so(q.q, "chạy ở tần số # GHz thì nén xong một đoạn phim trong # phút"), [f2] = so(q.q, "bộ xử lí đó chạy ở # GHz thì"); assert.ok(/thời gian nén chỉ phụ thuộc vào tần số/.test(q.q)); return (t * f1) / f2; } },
  { id: "ti1", has: "Bảng ghi bốn máy in đang bán", right: (q) => { const C = theoCot(docBang(q.svg, "bảng máy in")), M_ = Object.keys(C["dpi"]), [tr, ph, d] = so(q.q, "in # trang hết không quá # phút, độ phân giải từ # dpi trở lên"), v = (c, m) => val(C[c][m]), nhanh = M_.filter((m) => tr / v("Trang/phút", m) <= ph), dat = nhanh.filter((m) => v("dpi", m) >= d); assert.ok(/giá càng thấp càng tốt/.test(q.q));
    assert.deepEqual(M_.filter((m) => !nhanh.includes(m)), ["1"]); assert.deepEqual(nhanh.filter((m) => !dat.includes(m)), ["4"]); assert.deepEqual(dat, ["2", "3"]); coX(q, "nên máy 1 không đạt", "Máy 4 in nhanh nhưng chữ kém nét, chỉ " + C["dpi"]["4"] + " dpi", "Máy 2 và máy 3 đều đạt, máy 2 rẻ hơn"); return luaChon(q, "Máy " + mot(dat.filter((m) => dat.every((u) => u === m || v("Triệu đồng", m) < v("Triệu đồng", u))), "máy rẻ nhất")); } },
  { id: "ti1", has: "Nhà Hương cất toàn bộ ảnh gia đình", right: (q) => { assert.ok(/không chép thêm bản nào/.test(q.q)); return y4(q, [/^Điện thoại đã chụp những ảnh đó bị mất thì nhà Hương vẫn xem lại được ảnh/, true], [/^Ảnh đã đưa lên Internet nên ai dùng máy tìm kiếm cũng thấy được/, false], [/^Kẻ xấu ở xa mà lấy được mật khẩu thì có thể vào xem ảnh/, true], [/^Nên chép thêm một bản ảnh sang ổ cứng, phòng khi dịch vụ ngừng hoạt động/, true]); } },
  { id: "ti1", has: "Thầy gửi bài giảng nặng", right: (q) => { const [v, n_] = so(q.q, "nặng # MB cho # học sinh"), [n2] = so(q.q, "cho cả # bạn"); assert.ok(n_ === n2 && /Cách 1: đính kèm vào thư, .* Cách 2: để một bản trên ổ đĩa trực tuyến .* Không tính hộp thư của thầy, cách 1 chiếm nhiều chỗ hơn cách 2 bao nhiêu/.test(q.q)); coX(q, "Cách 1 có " + n_ + " bản", "Cách 2 chỉ cất một bản: " + v + " MB"); return v * n_ - v; } },
  { id: "ti1", has: "Minh xem lại trang cá nhân trên mạng xã hội", right: (q) => y4(q, [/^Để một bài ở chế độ “Chỉ mình tôi” thì bạn bè không thấy bài đó/, true], [/^Bài đã đăng rồi thì không đổi được người xem nữa/, false], [/^Chỉnh người xem cho các bài sắp đăng thì mọi bài cũ cũng tự đổi theo/, false], [/^Mỗi bài đăng có thể chọn người xem khác nhau/, true]) },
  { id: "ti1", has: "Hình ghi năm thư trong hộp thư của Lan", right: (q) => { assert.ok(/chỉ hiện các thư có đủ mọi từ đã gõ/.test(q.q)); const B = docBang(q.svg, "bảng năm thư"), can = [.../chỉ còn thư (\d) và thư (\d)/.exec(q.q)].slice(1), tu = (s) => thuong(s).split(/\s+/); assert.deepEqual(B[0], ["Thư", "Người gửi", "Tiêu đề"]);
    const tim = (o) => B.slice(1).filter((h) => tu(o).every((w) => tu(h[1] + " " + h[2]).includes(w))).map((h) => h[0]), them = (o, s) => assert.deepEqual(tim(o).filter((t) => !can.includes(t)), s), bot = (o, s) => assert.deepEqual(can.filter((t) => !tim(o).includes(t)), s);
    them("cô mai", ["3"]); them("trại hè", ["2"]); bot("lịch trại hè", ["4"]); coX(q, "Thư 1 và thư 4 đều do cô Mai gửi, tiêu đề đều có “trại hè”", "Chỉ gõ “cô mai” thì hiện thêm thư 3, chỉ gõ “trại hè” thì hiện thêm thư 2; gõ “lịch trại hè” thì mất thư 4"); return motLuaChon(q, (o) => tim(o).join() === can.join()); } },
  // ---- Tin học, Đề 2 ----
  { id: "ti2", has: "Bốn phần mềm được phát hành theo bốn cách", right: (q) => { const P = Object.fromEntries([...q.q.matchAll(/P(\d): ([^.]+)\./g)].map((m) => ["P" + m[1], { nguon: /kèm mã nguồn/.test(m[2]), sua: /ai cũng được sửa/.test(m[2]), cai: !/không cài vào máy/.test(m[2]), may: /chỉ (?:giao|có) mã máy/.test(m[2]) }])); assert.equal(Object.keys(P).length, 4); assert.ok(P.P1.may && P.P2.may && P.P3.nguon && !P.P4.cai); coX(q, "P1 đã cài trong máy nên vẫn chạy, chỉ P4 cần có mạng", "ai tải P3 cũng có đủ thứ để sửa");
    return y4(q, [/^Ai biết lập trình cũng tự thêm được chức năng mới vào P2/, P.P2.nguon], [/^Tác giả của P3 bỏ dở thì người khác vẫn có thể phát triển tiếp/, P.P3.nguon && P.P3.sua], [/^Mất kết nối Internet thì cả P1 và P4 đều không dùng được/, !P.P1.cai && !P.P4.cai], [/^Chỉ giao mã máy thì hãng làm P1 khó bị chép mất ý tưởng/, P.P1.may && !P.P1.nguon]); } },
  { id: "ti2", has: "liên cung liền nhau trên một đĩa cứng", right: (q) => { const O = docDai(q.svg, "dải liên cung"), [n_] = so(q.q, "Hình vẽ # liên cung"), [d] = so(q.q, "Đọc một liên cung mất # mili giây"), [nh] = so(q.q, "đầu đọc mất thêm # mili giây"), to = O.filter(Boolean).length, cum = O.filter((c, i) => c && !O[i - 1]).length; assert.ok(O.length === n_ && /Tính từ lúc đầu đọc đã ở ô được tô màu đầu tiên/.test(q.q));
    coX(q, `Tệp nằm ở ${to} ô, chia thành ${cum} đoạn`, `Nhảy ${cum - 1} lần`, `thì chỉ còn ${to * d} mili giây`); return to * d + (cum - 1) * nh; } },
  { id: "ti2", has: "Hình vẽ bốn cổng ở cạnh một máy tính", right: (q) => { const C = docCong(q.svg, "bốn cổng"), so_ = (l) => mot(Object.keys(C).filter((t) => C[t] === l), "cổng " + l); assert.ok(/bằng dây cáp mạng/.test(q.q)); coX(q, so_("VGA") + " có nhiều lỗ tròn là VGA", so_("USB").toLowerCase() + " hình chữ nhật, bên trong có một lưỡi dẹt, là USB", so_("HDMI").toLowerCase() + " dẹt, vát hai góc dưới, là HDMI"); return luaChon(q, so_("mạng")); } },
  { id: "ti2", has: "Lớp 11A chuẩn bị buổi chiếu phim", right: (q) => y4(q, [/^Máy chiếu là một thiết bị vào, giống như bàn phím/, false], [/^Nối máy tính với máy chiếu bằng một dây cáp VGA, không nối gì thêm, thì loa có sẵn của máy chiếu không phát ra tiếng của phim/, CAP.VGA.hinh && !CAP.VGA.tieng], [/^Máy in nối qua wifi thì có thể phải chỉnh thêm tham số kết nối mạng/, true], [/^Cáp HDMI truyền được hình nhưng phải nối thêm một dây nữa mới có tiếng/, CAP.HDMI.hinh && !CAP.HDMI.tieng]) },
  { id: "ti2", has: "thì bộ xử lí lấy được nhanh chậm khác nhau", right: (q) => { assert.ok(/từ nhanh nhất đến chậm nhất/.test(q.q)); const t = (o) => mot(TOC_DO.filter(([r]) => r.test(o)), "chỗ cất “" + o + "”")[1]; return [...q.o].sort((a, b) => t(a) - t(b)); } },
  { id: "ti2", has: "Thư mục ảnh nặng", right: (q) => { const [g] = so(q.q, "nặng # GB"), [b, c] = so(q.q, "Bluetooth truyền được # megabit mỗi giây, dây cáp truyền được # megabit mỗi giây"); assert.deepEqual(so(q.q, "(1 GB = # MB, 1 MB = # megabit)"), [1024, 8]); const mb = g * 1024 * 8; return (mb / b - mb / c) / 60; } },
  { id: "ti2", has: "Hình vẽ một mạch lôgic nhận a, b", right: (q) => { const m = docMach(q.svg, "mạch lôgic"), B = boGiaTri(m.vao); assert.deepEqual([m.vao, m.cong], [["a", "b"], ["AND", "NOT", "NOT", "NOT"]]); coX(q, "Với a = 0, b = 0: hai cổng NOT đầu cho 1 và 1, cổng AND cho 1, cổng NOT cuối cho R = " + m.ham({ a: 0, b: 0 }), "ba trường hợp còn lại đều cho R = 1"); assert.equal(B.filter((g) => m.ham(g) === 1).length, 3);
    return motLuaChon(q, (o) => { const f = CONG[/^Cổng (\S+)$/.exec(o)[1]]; return f.length === 2 && B.every((g) => f(g.a, g.b) === m.ham(g)); }); } },
  { id: "ti2", has: "Màn hình cũ có độ phân giải", right: (q) => { const [a, b] = so(q.q, "độ phân giải # × # điểm ảnh"), [c, d] = so(q.q, "màn hình mới # × # điểm ảnh"); return (c * d) / (a * b); } },
  { id: "ti2", has: "phải gửi video dự thi cho ban tổ chức", right: (q) => theoBuoc(q, [/^Nén video trên máy tính/, /^Đưa bản đã nén lên ổ đĩa trực tuyến/, /^Nháy nút phải chuột vào video trên ổ đĩa đó, chọn Chia sẻ$/, /^Nhập địa chỉ thư .* rồi gửi$/, /^Mở danh sách người đã được cấp quyền/]) },
  { id: "ti2", has: "Nối mỗi nhu cầu với nơi cất tệp", right: (q) => { const GB = (s) => { const m = /(\d+) (TB|GB|MB)/.exec(s); return m ? +m[1] * { TB: 1024, GB: 1, MB: 1 / 1024 }[m[2]] : 0; }; // mỗi nhu cầu chọn nơi vừa đủ chỗ nhỏ nhất: nhiều nhà cùng góp thì phải qua mạng, đem ra máy lạ hay tệp quá lớn thì mang theo, cất tại nhà
    const noi = (l) => (/cùng góp/.test(l) ? mot(q.r.filter((r) => /^Thư mục chia sẻ/.test(r)), "chỗ chung") : q.r.filter((r) => GB(r) >= GB(l) && GB(r) > 0).sort((a, b) => GB(a) - GB(b))[0]); assert.ok(q.l.filter((l) => /cùng góp/.test(l)).length === 1 && /^Đem tệp .* ra tiệm in, không muốn đăng nhập tài khoản ở máy lạ$/.test(q.l[1]) && /^Ổ cứng 512 GB trong một máy tính để bàn/.test(q.r[3])); const [mb] = so(q.l[1], "# MB"), [tb] = so(q.r[2], "Ổ cứng # TB"); coX(q, `Tệp ${mb} MB rất nhẹ, bỏ vào USB mang đi là đủ`, `nên cất vào ổ cứng ${tb} TB`, "Phim 3 TB mà để trên mạng", "không mang theo được, cũng không đủ chỗ cho 3 TB"); return q.l.map(noi); } },
  { id: "ti2", has: "Bảng so sánh ba dịch vụ cho cất tệp", right: (q) => { const C = theoCot(docBang(q.svg, "bảng dịch vụ")), v = (c, d) => +/^(\d+)/.exec(C[c][d])[1], [n_, mb] = so(q.o[0], "Cất # ảnh, mỗi ảnh # MB"), [vd] = so(q.o[1], "video nặng # GB"), [tl] = so(q.o[2], "Nhóm có # GB"), [chenh] = so(q.o[3], "dịch vụ 3 rẻ hơn dịch vụ 2 là # nghìn đồng"), th = v("Thuê thêm", "2") - v("Thuê thêm", "3"); assert.deepEqual(so(q.q, "1 GB = # MB"), [1024]);
    coX(q, `${n_} × ${mb} = ${vn(n_ * mb)}`, `${v("Miễn phí", "1")} × 1 024 = ${vn(v("Miễn phí", "1") * 1024)}`, `chỉ nhận mỗi tệp tới ${v("Tệp to nhất", "2")} GB`, `${tl} GB nằm gọn trong ${v("Miễn phí", "2")} GB miễn phí`, `${th} × 12 = ${th * 12}`);
    return y4(q, [/^Cất 450 ảnh.* thì phần miễn phí của dịch vụ 1 là đủ/, n_ * mb <= v("Miễn phí", "1") * 1024], [/lên dịch vụ 2 vì dịch vụ này còn trống 15 GB/, vd <= v("Tệp to nhất", "2")], [/gồm toàn tệp nhỏ thì dùng dịch vụ 2 là không mất tiền/, tl <= v("Miễn phí", "2")], [/^Thuê thêm 100 GB trong một năm, dịch vụ 3 rẻ hơn dịch vụ 2/, th * 12 === chenh]); } },
  { id: "ti2", has: "có một trang riêng trên Facebook", right: (q) => theoBuoc(q, [/^Đăng nhập vào tài khoản Facebook$/, /^Mở Menu, ở mục Tạo chọn Trang$/, /^Nhập tên trang, hạng mục/, /^Nháy nút Tạo Trang ở dưới phần vừa nhập$/, /^Đăng ảnh bánh, mời mọi người/]) },
  { id: "ti2", has: "Lớp bạn tổ chức ngày hội đổi đồ cũ", essay: (q) => { const cum = /có nguyên cụm từ: ([^;]+);/.exec(q.q)[1]; assert.ok(q.x.startsWith(`a) Gõ cả dấu nháy kép: “${cum}” filetype:pdf\nb) `)); coThang(q, "dấu nháy kép", "filetype:pdf", "tạo nhãn rồi gán", "dấu sao", "để công khai", "số điện thoại là thông tin riêng"); coX(q, "Tạo nhãn", "gắn dấu sao", "để công khai", "số điện thoại là thông tin riêng"); } },
  // ---- Công nghệ, Đề 1 ----
  { id: "cn1", has: "Xưởng làm một loạt xe đẩy hàng", right: (q) => theoBuoc(q, [/^Đọc bản vẽ/, /^Cắt cây thép ống thành từng đoạn/, /^Uốn cong, khoan lỗ/, /^Sơn chống gỉ/, /^Bắt vít, ghép/]) },
  { id: "cn1", has: "Một ống lót trục làm xong nặng", right: (q) => { const [m] = so(q.q, "làm xong nặng # kg"), [d] = so(q.q, "thanh thép tròn đặc thì phôi nặng # kg"), [o] = so(q.q, "thép ống có sẵn thì phôi chỉ nặng # kg"); return Math.round(((d - m - (o - m)) / (d - m)) * 1e6) / 1e4; } },
  { id: "cn1", has: "Vật liệu nào sau đây thuộc nhóm kim loại và hợp kim màu", right: (q) => motLuaChon(q, (o) => { assert.ok(o in NHOM, "vật liệu lạ: " + o); return NHOM[o] === "màu"; }) },
  { id: "cn1", has: "Nhóm của Phúc ghi bốn nhận xét về một miếng đồng", right: (q) => q.o.map((o) => mot(LOAI_TC.filter(([r]) => r.test(o)), "tính chất ở ý “" + o + "”")[1] === /là nói về tính chất (vật lí|hoá học|cơ học)\.$/.exec(o)[1]) },
  { id: "cn1", has: "Hình vẽ mực nước trong bình chia độ", right: (q) => { const [m] = so(q.q, "nặng # g"), B = docBinh(q.svg, "hai bình chia độ"), V = B["Sau"].V - B["Trước"].V; assert.ok(!B["Trước"].vat && B["Sau"].vat === 1 && /trước và sau khi thả chìm mẫu/.test(q.q)); assert.ok(!q.o.some((o) => /^(?:Gang|Đồng),/.test(o)), "kho cuối kì I hỏi mẫu nặng 7,2 g/cm³, 8,9 g/cm³ có phải gang, đồng không: không ghi hai số đó ở lựa chọn"); assert.ok(Math.abs(B["Sau"].co - V) < 0.12 * V, "mẫu vẽ to đúng bằng phần nước dâng lên: " + B["Sau"].co); coX(q, `Nước dâng từ ${B["Trước"].V} cm³ lên ${B["Sau"].V} cm³`, `${m} : ${V} = ${vn(m / V)}`); return motLuaChon(q, (o) => gan(so(o, ", # g/cm³")[0], m / V)); } },
  { id: "cn1", has: "Một dải cao su dài", right: (q) => { const [l, p] = so(q.q, "dài # cm có độ giãn dài tới lúc đứt là #%"); assert.ok(p >= 700 && p <= 800 && q.q.includes(`phần dài thêm bằng ${p}% chiều dài ban đầu`)); coX(q, `gấp ${1 + p / 100} lần lúc đầu`); return l * (1 + p / 100); } },
  { id: "cn1", has: "làm nắp che ống xả xe máy", right: (q) => { const C = theoCot(docBang(q.svg, "bảng bốn vật liệu")), VL = Object.keys(C["g/cm³"]), D = (k) => val(C["g/cm³"][k]), nong = (k) => so(C["Chịu được"][k], "# °C")[0], gia = (k) => val(C["Nghìn đồng/kg"][k]), [t1] = so(q.o[0], "nóng tới # °C"), [v] = so(q.o[2], "thể tích # cm³"), [t2] = so(q.o[3], "chịu được # °C"), tien = (k) => ((v * D(k)) / 1000) * gia(k), chiu = VL.filter((k) => nong(k) >= t2);
    coX(q, `vật liệu 1 chịu được tới ${nong("1")} °C`, `vật liệu 3 cần ${vn(v * D("3"))} g`, `${vn((v * D("3")) / 1000)} × ${gia("3")} = ${vn(tien("3"))} (nghìn đồng)`, `vật liệu 2 cần ${vn(v * D("2"))} g`, `${vn((v * D("2")) / 1000)} × ${gia("2")} = ${vn(tien("2"))} (nghìn đồng)`, `chịu được ${t2} °C có vật liệu ${chiu.join(" và vật liệu ")}`); const ti = D("2") / D("3");
    return y4(q, [/thì không dùng được vật liệu 1\.$/, nong("1") < t1], [/nắp bằng vật liệu 2 nặng gần gấp ba nắp bằng vật liệu 3/, ti > 2.8 && ti < 3], [/mua vật liệu 3 tốn ít tiền hơn mua vật liệu 2/, tien("3") < tien("2")], [/càng nhẹ càng tốt thì nên chọn vật liệu 4/, chiu.every((k) => k === "4" || D("4") < D(k)) && chiu.includes("4")]); } },
  { id: "cn1", has: "Xưởng làm thùng chứa nước bằng thép carbon tấm", right: (q) => y4(q, [/^Mối hàn kín nên thùng ít bị rò nước/, true], [/thì thùng hàn dễ tháo hơn/, false], [/^Hàn xong thì chỗ hàn không bị gỉ nữa nên khỏi phải sơn/, false], [/^Hàn được cả khi các tấm thép có hình dạng khác nhau/, true]) },
  { id: "cn1", has: "Hình vẽ một chiếc chốt bằng thép", essay: (q) => { const T = docTrucBac(q.svg, "chiếc chốt"), D = Math.max(...T.map((t) => t.d)), L = sum(T.map((t) => t.l)); const [d1, d2] = so(q.rubric[0].c, "Đường kính phôi khoảng #–# mm"), [l1, l2] = so(q.rubric[0].c, "chiều dài phôi khoảng #–# mm"); assert.ok(d1 > D && d2 <= D + 6 && l1 > L && l2 <= L + 10, "khoảng phôi chấp nhận được: lớn hơn chi tiết một chút"); coThang(q, "chừa kim loại để cắt gọt", "Chọn máy tiện", `tiện trụ Ø${T[0].d}; đảo đầu rồi tiện trụ Ø${T[1].d}`, "như: dùng máy CNC, máy chạy tự động; dập, rèn phôi có sẵn hai bậc", "như: nhanh hơn, chiếc nào cũng như nhau, đỡ phí thép"); assert.ok(/cần làm 20 chiếc từ thép tròn/.test(q.q) && /nếu phải làm 20 000 chiếc chứ không phải 20 chiếc thì nên đổi máy hay cách làm thế nào, vì sao/.test(q.q)); const [pd, pl] = so(q.x, "Phôi thép tròn Ø#, dài # mm"); assert.ok(pd >= d1 && pd <= d2 && pl >= l1 && pl <= l2, "phôi gợi ý nằm trong khoảng của thang chấm");
    coX(q, `${T[0].l} + ${T[1].l} = ${L} (mm)`, `chỗ to nhất Ø${D}`, `tiện trụ Ø${T[0].d}`, `cho đủ chiều dài ${L} mm rồi tiện trụ Ø${T[1].d} dài ${T[1].l} mm`); } },
  { id: "cn1", has: "Cưa một cây thép tròn", right: (q) => { const [L, a, k] = so(q.q, "dài # m thành các đoạn phôi dài # mm, mỗi mạch cưa mất # mm"); const n_ = Math.floor((L * 1000 + k) / (a + k)); assert.equal(n_, Math.floor((L * 1000) / (a + k)), "tính cả mạch cưa cuối hay không đều như nhau"); coX(q, `cây thép dài ${vn(L * 1000)} mm`); return n_; } },
  // ---- Công nghệ, Đề 2 ----
  { id: "cn2", has: "Một xưởng làm 200 chiếc cờ lê", right: (q) => y4(q, [/^Rèn thanh thép thành dáng cờ lê là bước chế tạo phôi/, true], [/^Thép làm cờ lê càng mềm càng tốt/, false], [/^Phay miệng sau khi rèn là để cỡ miệng thật đúng kích thước/, true], [/^Thép mua về đã đạt chuẩn thì cờ lê làm xong không cần kiểm tra nữa/, false]) },
  { id: "cn2", has: "Bảng ghi điểm thử việc", right: (q) => { const C = theoCot(docBang(q.svg, "bảng điểm thử việc")), N = Object.keys(C["Vẽ 3D"]), tk = (a) => val(C["Vẽ 3D"][a]), dm = (b) => val(C["Vận hành máy"][b]), CAP_ = N.flatMap((a) => N.filter((b) => b !== a).map((b) => ({ a, b, t: tk(a) + dm(b) }))).sort((x, y) => y.t - x.t); assert.ok(/một người thiết kế và một người đứng máy phay CNC, mỗi người một việc\. Xếp thế nào để tổng điểm của hai người ở đúng việc được giao là cao nhất/.test(q.q)); const [m1, m2] = CAP_; assert.ok(m1.t > m2.t, "một cách xếp hơn hẳn");
    const gioi = (f) => N.filter((n_) => N.every((u) => f(u) <= f(n_))); assert.deepEqual([gioi(tk), gioi(dm)], [["3"], ["3"]]); coX(q, "Thiết kế thì xem điểm vẽ 3D", "Người 3 giỏi nhất ở cả hai việc", `Người ${m1.a} thiết kế, người ${m1.b} đứng máy: ${tk(m1.a)} + ${dm(m1.b)} = ${m1.t} (điểm)`, `người ${m2.b}: ${tk(m2.a)} + ${dm(m2.b)} = ${m2.t} (điểm)`); assert.equal(m2.a, "3"); return luaChon(q, `Người ${m1.a} thiết kế, người ${m1.b} đứng máy`); } },
  { id: "cn2", has: "Nhà Hà thay cánh cổng sắt cũ bằng cổng nhôm", right: (q) => { assert.ok(/cùng kích thước, cùng kiểu/.test(q.q)); const NHOM_ = 2.7, SAT = 7.8; assert.ok(Math.abs(NHOM_ / SAT - 1 / 3) < 0.03); return y4(q, [/^Bị xe tông mạnh, cổng nhôm sẽ vỡ vụn như thuỷ tinh/, false], [/^Cổng nhôm nhẹ hơn/, NHOM_ < SAT], [/^Nhôm dẫn điện kém/, false], [/^Cổng nhôm không bị gỉ nâu/, true]); } },
  { id: "cn2", has: "Nhóm của bạn thiết kế một chiếc thuyền nhỏ", essay: (q) => { assert.ok(/khác nhôm và nhựa nhiệt dẻo/.test(q.q)); coThang(q, "như composite, nhựa nhiệt rắn, gỗ", "như nhẹ, không thấm nước, không gỉ", "như thép không gỉ, thép hợp kim, composite", "như bền, cứng, khó bị ăn mòn", "Một nhược điểm có thật và một cách khắc phục"); coX(q, "composite sợi thuỷ tinh, vì nhẹ", "ngâm nước lâu không gỉ", "thép không gỉ, vì cứng, chịu xoắn tốt và không bị nước hồ ăn mòn", "Composite va đập mạnh thì nứt: gắn đệm cao su"); } },
  { id: "cn2", has: "Một mẻ thép không gỉ nặng", right: (q) => { const [m, p] = so(q.q, "nặng # kg cần chứa #% chromium"), [m2, p2] = so(q.q, "# kg thép phế liệu có #% chromium"); assert.ok(/các thứ khác cho thêm đều không có chromium/.test(q.q)); return Math.round((m * p - m2 * p2) * 1e6) / 1e8; } },
  { id: "cn2", has: "Tấm thép có một rãnh chạy suốt chiều dài", right: (q) => { const r = docRanh(q.svg, "mặt cắt rãnh"), loai = r.day > r.mieng ? "rãnh chữ T" : "rãnh chữ nhật"; assert.equal(loai, "rãnh chữ T"); assert.ok(q.o.every((o) => o in LAM_DUOC)); coX(q, "dao hình chữ T khoét rộng phần đáy", "máy tiện không cắt được rãnh thẳng chạy suốt tấm"); return motLuaChon(q, (o) => LAM_DUOC[o].includes(loai)); } },
  { id: "cn2", has: "một máy tiện vạn năng và một máy phay CNC", right: (q) => { const T = LAM_DUOC["Máy tiện"], P = LAM_DUOC["Máy phay"]; return y4(q, [/^Lòng khuôn đúc dép nhựa có mặt cong uốn lượn, làm trên máy tiện dễ hơn trên máy phay CNC/, !P.includes("mặt cong")], [/^Máy tiện khoan được lỗ nằm đúng giữa đầu một trục tròn/, T.includes("khoan lỗ")], [/^Ren trong lỗ của một đai ốc to có thể cắt trên máy tiện/, T.includes("ren trong")], [/^Gỗ và nhựa mềm hơn thép nên không đưa lên máy tiện được/, !T.includes("phi kim loại")]); } },
  { id: "cn2", has: "Tiện một trục từ đường kính", right: (q) => { const [a, b] = so(q.q, "từ đường kính # mm xuống còn # mm"), [s] = so(q.q, "dao ăn sâu # mm vào phôi (tính theo bán kính)"); coX(q, `${a - b} : ${vn(s)} = ${(a - b) / s} (lượt)`); return (a - b) / 2 / s; } },
  { id: "cn2", has: "Vận tốc cắt khi tiện", right: (q) => { const [d, n_] = so(q.q, "đường kính # mm quay # vòng mỗi phút"), [pi] = so(q.q, "Lấy π = #"); assert.ok(pi === 3.14 && /quãng đường một điểm trên mặt phôi đi được trong một phút/.test(q.q)); return Math.round(pi * d * n_) / 1000; } },
  { id: "cn2", has: "Có hai bước bị xếp ngược", right: (q) => { const B = docDoc(q.svg, "sơ đồ quy trình"), [m] = so(q.q, "ren ngoài M# "), [d] = so(q.q, "(đường kính ren # mm)"); assert.ok(m === d && B.every((b, i) => b.startsWith(i + 1 + ". "))); const viec = [/Cưa phôi/, /Kẹp phôi lên máy/, new RegExp("Tiện trụ xuống Ø" + d + "$"), new RegExp("Cắt ren M" + m + "$"), new RegExp("Thử bằng đai ốc M" + m + "$")];
    const dungThuTu = (X) => X.every((b, i) => viec[i].test(b)); assert.ok(so(B[0], "Ø#")[0] > d && !dungThuTu(B)); coX(q, `Phải tiện đầu trục từ Ø${so(B[0], "Ø#")[0]} xuống Ø${d}`); return motLuaChon(q, (o) => { const [i, j] = so(o, "Đổi chỗ bước # và bước #"), X = [...B]; [X[i - 1], X[j - 1]] = [X[j - 1], X[i - 1]]; return dungThuTu(X); }); } }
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
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); assert.ok(new RegExp("(?<![\\d,])" + vn(q.ans) + "(?!\\d|,\\d| \\d{3})").test(q.x), "lời giải ghi đáp án " + vn(q.ans));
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
// bộ đọc hình bắt được chỗ cố ý viết sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); }, nem = (f, r) => assert.throws(f, r);
  const doiNhan = (s, a, b) => doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<").replace(">§<", ">" + b + "<"), tt = "thử";
  const dd = hinh("Hình vẽ đường đi của dữ liệu"), dl = hinh("liên cung liền nhau trên một đĩa cứng"), cg = hinh("Hình vẽ bốn cổng"), ml = hinh("Hình vẽ một mạch lôgic nhận a, b"), mi = hinh("Bảng ghi bốn máy in"), bc = hinh("trong bình chia độ"), tr = hinh("Hình vẽ một chiếc chốt"), rt = hinh("Tấm thép có một rãnh"), qt = hinh("Có hai bước bị xếp ngược");
  assert.equal(docKhoi(doiNhan(dd, "(2)", "(3)"), tt).mui.find((m) => m.nhan === "(3)").den, "Bộ nhớ trong"); nem(() => docKhoi(doi(dd, 'x1="68" y1="104"', 'x1="72" y1="104"'), tt), /chạm viền/); nem(() => docKhoi(doi(dd, ">(4)<", ">Đọc<"), tt), /đứng cạnh một mũi tên/);
  assert.equal(docDai(doi(dl, 'fill="acc" fill-opacity="0.6"', 'fill="surface"'), tt).filter(Boolean).length, docDai(dl, tt).filter(Boolean).length - 1); nem(() => docDai(doi(dl, ">20<", ">21<"), tt), /số của ô đầu, ô cuối/); nem(() => docDai(doi(dl, 'x="17" y="1" width="16"', 'x="17" y="1" width="15"'), tt), /liền nhau/);
  assert.equal(docCong(doiNhan(cg, "Cổng 1", "Cổng 3"), tt)["Cổng 1"], "mạng"); nem(() => docCong(cg.replace(/<circle[^>]*>/g, ""), tt), /hình dạng lạ/); nem(() => docCong(doi(cg, 'x="92" y="22" width="56"', 'x="92" y="22" width="40"'), tt), /hình dạng lạ|ở trên chữ/);
  assert.equal(docMach(ml, tt).ham({ a: 0, b: 0 }), 0); nem(() => docMach(ml.replace(/<circle[^>]*>/, ""), tt), /vòng tròn của cổng NOT/); nem(() => docMach(doi(ml, 'x1="26" y1="30"', 'x1="30" y1="30"'), tt), /đầu dây cạnh chữ/);
  assert.equal(theoCot(docBang(doiNhan(mi, "4,6", "7,2"), tt))["Triệu đồng"]["2"], "7,2"); nem(() => docBang(doi(mi, ">Laser<", ">Laser đen trắng<"), tt), /vừa ô/); nem(() => docBang(doi(mi, 'x1="1" y1="27"', 'x1="1" y1="30"'), tt), /kẻ hết|đều nhau|vừa ô/);
  { const B = docBinh(bc, tt); assert.ok(B["Trước"].V === 120 && B["Sau"].V === 170); assert.equal(docBinh(doiNhan(bc, "Trước", "Sau"), tt)["Trước"].vat, 1); nem(() => docBinh(doi(bc, ">150<", ">160<"), tt), /đúng tỉ lệ/); nem(() => docBinh(bc.replace(/(<rect x="60" y=")86(" width="60" height=")96/, "$183$299"), tt), /mặt nước ở mép|mép trên của nước/); }
  nem(() => docTrucBac(doi(tr, ">Ø36<", ">Ø30<"), tt), /khớp hình vẽ/); nem(() => docTrucBac(doiNhan(tr, "30", "40"), tt), /khớp hình vẽ/);
  { const r = docRanh(rt, tt); assert.ok(r.day > r.mieng && r.mieng === 50); const hep = docRanh(doi(rt, "125,46 95,46 95,76 205,76 205,46 175,46", "125,76 175,76"), tt); assert.equal(hep.day, hep.mieng); nem(() => docRanh(doi(rt, "125,46 95,46", "125,46 95,48"), tt), /cạnh ngang hoặc dọc/); }
  assert.deepEqual(docDoc(doiNhan(qt, "3. Cắt ren M16", "4. Tiện trụ xuống Ø16"), tt).slice(2, 4), ["4. Tiện trụ xuống Ø16", "3. Cắt ren M16"]); nem(() => docDoc(doi(qt, '<rect x="10" y="51"', '<rect x="4" y="51"'), tt), /chạm viền|thẳng hàng/);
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
const boDonVi = (s) => s.replace(/ \((?:nghìn đồng|mili giây|megabit|điểm ảnh|g\/cm³|cm³|chiếc|lượt|đoạn|trang|MB|GB|giây|phút|lần|kg|g|mm|cm|m)\)/g, "").replace(/\u00a0/g, " ");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 40, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
/* Mọi số viết trong lời giải phải có nguồn (như tests/sinhhoc-ktpl11-gk1.js): có trong đề bài, lựa chọn, ô nối, đáp số, số ghi ở hình, là kết quả viết sau dấu “=”, “≈” của lời
   giải (đã tính lại ở trên), có trong cụm CHECKS đã so với số tính được (coX), hay là số của kiến thức ghi ở HANG: 60 giây trong một phút,
   chia 2 để có bán kính. */
const HANG = { "ti2#14": [60], "cn2#23": [2] };
{
  const soCua = (s) => [...String(s).matchAll(new RegExp("(?<![\\d,])" + NUM.replace("[−-]?", "") + "(?![\\d])", "gu"))].map((x) => val(x[0])), thieu = [], thua = [];
  MON.forEach((m) => m.kho.filter((q) => q.type !== "essay").forEach((q) => {
    const co = new Set([q.q].concat(q.o || [], q.l || [], q.r || [], soCoX.get(q) || [], q.svg ? texts(q.svg).map((t) => t.t) : []).flatMap(soCua).concat(q.type === "num" ? [q.ans] : [], [...q.x.matchAll(new RegExp("[=≈] (" + NUM + ")", "gu"))].map((x) => val(x[1])))), hang = HANG[ten.get(q)] || [], can = [...new Set(soCua(q.x.replace(/[Nn]ăm (?:19|20)\d\d/g, "")))].filter((v) => !co.has(v));
    can.filter((v) => !hang.includes(v)).forEach((v) => thieu.push(ten.get(q) + ": " + vn(v))); hang.filter((v) => !can.includes(v)).forEach((v) => thua.push(ten.get(q) + ": " + vn(v)));
  }));
  assert.deepEqual(thieu, [], "số trong lời giải không rõ nguồn"); assert.deepEqual(thua, [], "số ghi ở HANG không còn cần");
}
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// chỗ viết liền đúng cách: số nhị phân, chỉ ở câu nói tới hệ nhị phân
const VIET_LIEN = [[/\b[01]{4,}\b/g, /nhị phân/]];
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
  if (/(?:triệu|nghìn) đồng|ghi điểm thử việc không có/.test([q.q].concat(q.svg ? texts(q.svg).map((t) => t.t) : []).join(" "))) assert.ok(/số liệu tự đặt/.test(q.q), at + ": ghi “số liệu tự đặt”");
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
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 8 câu chấm tự động ngay trong kho này, từ 10 câu khi tính cả kho cuối kì I (đề “Ôn chủ đề” rút chung hai kho)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), tuDong = (ds, t) => ds.filter((q) => q.topic === t && q.type !== "essay").length;
  CHU_DE.forEach((t) => assert.ok(tuDong(m.kho, t) >= 8 && tuDong(m.kho.concat(m.ck1), t) >= 10, m.ma + ": chủ đề ít câu chấm tự động: " + t));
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
  // chủ đề là tên bài, tên chương của mục lục (README của cuốn ở OnUp-Book) hay tên hai bài ghép lại; các bài của chủ đề đúng là các bài thuộc mục đó
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Bài \d+|Chương [IVX]+)\. /u, ""), tuTen = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  m.BAI.forEach(([t, , muc]) => { const a = tuTen(t), b = tuTen(muc.map(boSo).join(" ")); let k = 0; b.forEach((w) => { if (w === a[k]) k++; }); assert.equal(k, a.length, m.ma + ": chủ đề lấy chữ của mục trong mục lục, theo thứ tự: " + t); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else muc = s; }); });
    m.BAI.forEach(([t, bai, x]) => { const thuoc = Object.keys(BL).map(Number).filter((k) => x.some((y) => BL[k].muc === y || "Bài " + k + ". " + BL[k].ten === y) && !m.KHONG[k] && !/^Dự án/.test(BL[k].ten)); assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục"); });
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/tin-congnghe10-ck1.js): đề bài cùng các lựa chọn, ô nối có từ 4 cặp chung với một câu của các kho Tin học lớp 6–10,
   12, Công nghệ lớp 8, 9, 10, 12 (cả đề thi thử) hay của mọi kho lớp 11 khác (cả kho cuối kì I cùng môn), và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không
   tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "cho đúng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-tin.js", "7-tin.js", "8-tin.js", "9-tin.js", "10-tin.js", "12-tin.js", "8-congnghe.js", "9-congnghe.js", "10-congnghe.js", "12-congnghe.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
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
const CUM_CHUNG = new Set([]);
// đã xem tay (Phiên N11-gk1-tin-congnghe): tên vật liệu, tên máy, tên cổng nêu ở câu khác nhưng không nói điều câu này hỏi
const DA_XEM = ["ti1#13 → ti1#9: cổng not", "ti2#15 → ti1#9: cổng not", "ti2#9 → ti1#10: usb", "ti2#19 → ti1#10: usb", "ti2#11 → ti1#20: mở một tệp", "ti1#7 → ti2#3: với phần mềm", "cn1#7 → cn1#9: kẽm", "cn1#16 → cn1#10: cao su", "cn2#15 → cn1#10: cao su",
  "cn2#15 → cn1#11: composite", "cn1#9 → cn2#11: gang", "cn1#11 → cn2#17: nhựa nhiệt dẻo", "cn2#15 → cn2#17: nhựa nhiệt dẻo", "cn2#8 → cn2#20: máy phay", "cn2#22 → cn2#20: máy phay"];
const DA_XEM_CHU_DE = ["ck1-ti1#2 → ti2#1: linux", "ck1-ti2#12 → ti2#17: của người khác", "ti2#8 → ck1-ti1#7: ram", "ti2#13 → ck1-ti1#7: ram", "ck1-cn2#4 → cn1#9: kẽm", "ck1-cnr#6 → cn1#10: cao su", "ck1-cn2#7 → cn1#10: cao su", "ck1-cnr#8 → cn1#11: composite",
  "ck1-cn2#7 → cn1#11: composite", "ck1-cnr#8 → cn1#15: 7 8 g", "ck1-cnr#8 → cn1#15: 8 g cm³", "ck1-cn1#7 → cn1#15: thép 7 8", "ck1-cn1#7 → cn1#15: 7 8 g", "ck1-cn1#7 → cn1#15: 8 g cm³", "ck1-cn1#2 → cn2#4: các chi tiết",
  "ck1-cn1#4 → cn2#11: gang", "ck1-cn2#6 → cn2#11: gang", "ck1-cn2#7 → cn2#11: gang", "ck1-cnr#6 → cn2#17: nhựa nhiệt dẻo", "ck1-cn1#5 → cn2#17: nhựa nhiệt dẻo", "ck1-cn2#8 → cn2#20: máy phay", "cn2#13 → ck1-cn1#6: thép hợp kim",
  "cn2#8 → ck1-cn2#1: đứng máy phay", "cn1#5 → ck1-cn2#3: bản vẽ của"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Google Drive", "Google Docs", "File Explorer", "Windows 95"];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_TI, ...CHU_CN, "mỗi ý sau đúng hay sai", "số liệu tự đặt", "hãy xếp các việc sau theo", "một số câu cần máy tính cầm tay", "Công nghệ 11 – Công nghệ cơ khí"];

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
const DON_VI = "(?:triệu đồng|nghìn đồng|mili giây|megabit|GHz|chiếc|điểm ảnh|MB|GB|TB|byte|bit|vòng|phút|giờ|giây|m\\/phút|năm|máy|ảnh|đoạn|lượt|lần|thư|bộ|kg|g\\/cm³|cm³|cm|mm\\/vòng|mm|m|g|%)";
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
  const thu_ = tim("Thầy gửi bài giảng nặng"), ds = tim("Khi chưa chỉnh gì, hộp thư"), quet = tim("Hình trên màn hình được vẽ lại"), coc = tim("Vừa bấm nút nguồn"), vat = tim("Bu lông thép mạ kẽm"), may = tim("Thiết kế ghế xếp cho hội trường");
  assert.deepEqual(thuLo([thu_, gia(ds, "Cả lớp hết = 702 MB.")]), ["702 MB"]);
  assert.deepEqual(thuLo([thu_, gia(ds, "Cả lớp hết = 702 giây.")]), []);
  assert.deepEqual(thuLo([quet, gia(coc, "Màn hình có tần số quét cao.")]), ["tần số quét"]);
  assert.deepEqual(thuLo([quet, Object.assign({}, coc, { o: [coc.o[0], "Tần số quét", "Thanh ghi", "Đĩa quang"] })]), []);
  assert.ok(thuLo([vat, gia(may, "Sơn ngăn thép tiếp xúc với nước.")]).includes("ngăn thép tiếp"));
}

/* ---------- lộ theo nghĩa ----------
   Bộ dò ở trên chỉ so chữ của đáp án. LO_NGHIA ghi các chỗ đã gặp khi soạn và rà tay: [câu bị lộ (đoạn chữ của đề; ở kho này hay kho cuối kì I), mẫu chữ không được có ở đề bài, lời
   giải, lựa chọn đúng, ô nối hay chữ trong hình của câu khác trong kho (câu bị lộ ở kho cuối kì I thì chỉ xét câu cùng chủ đề), chỗ lộ đã sửa]: câu khác kể sẵn điều câu này hỏi. */
const LO_NGHIA = [
  // ---- Tin học ----
  ["Trong bốn cổng lôgic sau", /qua cổng NOT|NOT s(?![\p{L}])/u, "mạch phải đổi s qua cổng NOT rồi mới ghép với n"],
  ["Lớp bạn tổ chức ngày hội đổi đồ cũ", /[Gg]ắn dấu sao|đánh dấu, phân loại/, "Tệp Nam đã gắn dấu sao để dễ tìm lại"],
  ["Xã bạn được tặng 6 máy tính cũ", /Google Docs|Ubuntu|Writer/, "Google Docs chạy trên Internet: gõ tới đâu, chữ được cất tới đó"],
  ["Hình vẽ đường đi của dữ liệu trong máy tính", /(?:chép|nạp|đưa)[^.|]{0,15} vào (?:RAM|bộ nhớ trong)/, "Hệ điều hành nằm ở đĩa cứng, lát sau mới được chép vào RAM"],
  // câu của kho cuối kì I
  ["Mục Quyền riêng tư trong phần cài đặt", /cài đặt[^.|]{0,40}xem được bài/, "Nga vừa chỉnh cài đặt để từ nay chỉ bạn bè xem được bài mình đăng"],
  ["Dữ liệu trong thiết bị nào mất hết khi tắt máy tính", /RAM[^.|]{0,40}(?:không giữ|mất|xoá)|(?:mất điện|tắt máy)[^.|]{0,30}RAM/, "RAM không giữ được gì khi mất điện"],
  ["Trên hộp một bộ xử lí có ghi", /tỉ xung|tỉ lần/, "2,4 GHz là 2,4 tỉ xung, tức 2 400 triệu xung mỗi giây"],
  ["Trên hộp một bộ xử lí có ghi", /Hz là \d+ lần/, "số lần màn hình hiện lại hình trong một giây: 75 Hz là 75 lần"],
  ["Bảng trong hình ghi thông số của hai máy tính xách tay", /SSD|thể rắn|RAM là bộ nhớ trong/, "đĩa thể rắn không có bộ phận quay nên nhanh nhất, đĩa cứng chậm hơn"],
  ["muốn dùng một phần mềm nguồn mở để sửa ảnh", /Calc|MySQL/, "Calc cùng bộ nhưng để làm bảng tính, MySQL để quản trị cơ sở dữ liệu"],
  ["Đi trại hè ở vùng núi, Duy nhớ đúng mật khẩu", /không có (?:kết nối )?Internet|mất mạng/, "Mang bài trình chiếu 20 MB tới hội trường không có Internet"],
  ["Một trường chọn phần mềm quản lí thư viện", /cộng đồng người dùng|cài cắm/, "nhiều người xem được mã nguồn nên đỡ lo bị cài cắm thứ lạ"],
  ["Một ứng dụng đọc truyện cho mọi người tải về", /P3 là phần mềm nguồn mở|nguồn mở[^.|]{0,20}(?:phải|có) (?:giao|kèm)/, "P3 là phần mềm nguồn mở. | người dùng có mã nguồn và được quyền sửa"],
  // ---- Công nghệ ----
  ["Một xưởng làm 200 chiếc cờ lê", /(?:[Đđ]úc, rèn|[Rr]èn)[^.|]{0,20}(?:có|chế tạo) phôi/, "Đúc, rèn để có phôi là bước trước đó, chưa cần dao cắt"],
  ["Hình vẽ một chiếc chốt bằng thép", /[Tt]iện (?:xong )?mặt đầu/, "Tiện xong mặt đầu và mặt trụ, thợ vát mép luôn chứ không tháo phôi ra"],
  ["Xưởng làm một loạt xe đẩy hàng", /[Đđ]ọc bản vẽ, [^.|]{0,40}(?:mạ|sơn)/, "theo thứ tự: đọc bản vẽ, rèn, phay miệng, mạ, kiểm tra"],
  ["biến một tấm thép thành chiếc bát", /bằng cách dập|[Dd]ập nguội/, "Làm nắp hộp bằng cách dập thì phải chi 24 triệu đồng làm khuôn"],
  ["một máy tiện vạn năng và một máy phay CNC", /máy tiện làm các mặt tròn xoay|[Rr]en trong/, "máy tiện làm các mặt tròn xoay, máy cán ép mỏng tấm thép"],
  ["trong ba sợi dây kim loại cùng cỡ", /dẻo[^.|]{0,20}uốn/, "Thép nhiều carbon dẻo hơn nên dễ uốn cong"],
  // câu của kho cuối kì I
  ["Sản phẩm nào sau đây do ngành cơ khí chế tạo làm ra", /[Bb]ánh răng, trục|trục, bánh răng/, "Bánh răng, trục, ổ đỡ, bu lông… là chi tiết máy, chiếm phần lớn sản lượng của ngành"],
  ["Công việc nào sau đây thuộc nhóm nghề gia công cơ khí", /(?:[Cc]ắt|khoan|tiện|phay)[^.|]{0,40} là gia công/, "Cắt, khoan, tiện để làm ra từng bộ phận là gia công"],
  ["Xưởng nhận làm 50 chiếc chốt", /[Bb]ản vẽ[^.|]{0,70}(?:cùng sai|sai (?:giống|như) nhau)/, "Bản vẽ ghi sai cỡ miệng mà không ai phát hiện thì cả 200 chiếc cùng sai"],
  ["Xưởng nhận làm 50 chiếc chốt", /[Hh]iểu bản vẽ|cắt đúng chiều dài/, "Hiểu bản vẽ thì mới cắt đúng chiều dài"],
  ["Công việc nào sau đây thuộc nhóm nghề gia công cơ khí", /động cơ vào khung/, "một tổ thợ đặt động cơ vào khung, bắt yên, nối dây phanh"],
  ["Khung của chiếc xe lăn thể thao", /sợi carbon/, "gồm nhiều lớp vải sợi carbon, được nhựa gắn chặt lại thành một khối"],
  ["Khi phay, dao và phôi chuyển động thế nào", /máy tiện[^.|]{0,10}phôi quay tròn/, "trên máy tiện phôi quay tròn nên không cắt được rãnh thẳng"],
  ["Tin tuyển người ghi", /[Tt]ìm lỗi[^.|]{0,40}bảo dưỡng/, "Tìm lỗi máy giỏi như người 2 thì hợp với việc bảo dưỡng"]
];
LO_NGHIA.forEach(([has, r, cu]) => { assert.ok(r.test(cu), "mẫu LO_NGHIA bắt được chỗ lộ cũ: " + cu); const [m, lo_] = mot(MON.flatMap((x) => x.kho.concat(x.ck1).filter((q) => q.q.includes(has)).map((q) => [x, q])), "câu “" + has + "”");
  m.kho.filter((q) => q !== lo_ && (m.kho.includes(lo_) || q.topic === lo_.topic)).forEach((q) => { const s = [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : q.o || [], q.l || [], q.r || [], q.svg ? texts(q.svg).map((t) => t.t) : []).join(" | "); assert.ok(!r.test(s), ten.get(q) + " làm lộ câu “" + has + "”: " + (r.exec(s) || [])[0]); }); });

/* ---------- không chép sách: so với chữ OCR của mọi cuốn, nếu có OnUp-Book ---------- */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho), CO = process.env.DO_SACH || process.env.DO_KHO ? [8, 6] : [8];
// mọi chuỗi k từ của hai kho (cả lời dặn, mỗi lời dặn một lần) → các chỗ có chuỗi đó
const cua = new Map(); CO.forEach((k) => { const m = new Map(); tatCa.concat(NOTES).forEach((q) => chu(q).forEach((s) => chuoi(s, k).forEach((c) => m.set(c, (m.get(c) || new Set()).add(ten.get(q)))))); cua.set(k, m); });
const trung = (chuKhac, k) => { const w = chuKhac.split(" "), m = cua.get(k), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (m.has(c)) ra.push(...[...m.get(c)].map((t) => t + ": " + c)); } return ra; };
// tự thử: chính đề bài của một câu, viết không dấu và sai dấu thanh, vẫn bị bắt
{ const q = tatCa.find((x) => chuoi(x.q, 8).length), kd = q.q.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); assert.ok(trung(khongDau("Trang này chép: " + kd), 8).some((c) => c.startsWith(ten.get(q) + ": "))); }
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-11", m.sach))), "OnUp-Book có " + m.sach));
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "match").length} câu nối cột, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; ` +
  `đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + m.CHU_DE.map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
