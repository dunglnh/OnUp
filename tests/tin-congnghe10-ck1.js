// Kiểm tra ngân hàng Tin học 10 và Công nghệ 10 cuối học kì I của Phiên N10-ck1-tin-congnghe (data/banks/10-tin.js, data/banks/10-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/tin-congnghe11-ck1.js (phần chung, bảng
// TRA có cụm chữ của sách, phép tính trong lời giải, đề bài gần trùng, dò lộ) và tests/tin-congnghe10-gk2.js (khung mã Python, bảng kẻ ô, ghi kích
// thước). Số đề, số câu lấy từ danh mục.
// Câu nào của hai kho cũng khớp đúng một dòng của bảng TRA hay một mục CHECKS, nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng
// đề ghi ở id). TRA: câu hỏi sự kiện, tên gọi, cách làm (đáp án, câu đúng/sai 4 ý thì ghi dãy Đ, S; cụm chữ của sách in năm 2026 làm căn cứ, có
// OnUp-Book thì cụm đó phải có trong chữ của cuốn). CHECKS: câu có phép tính, có hình, có mã Python, câu sắp xếp, câu tự luận; số liệu đọc từ chữ
// của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp hoặc bốn ý của câu đúng/sai; câu tự luận so với thang chấm và bài
// gợi ý).
// Tin học (Bài 1–19 trừ bài thực hành, trọng tâm Bài 12–19): đổi cơ số, cộng số nhị phân, bit dấu, dung lượng (ảnh, âm thanh, văn bản, tệp), bảng
// chân lí của biểu thức lôgic tính lại bằng code. Mọi đoạn mã ở hình, đề bài, lựa chọn, ý đúng/sai, bài gợi ý chạy bằng python3 (dữ liệu gõ vào cho
// sẵn, nhiều giá trị một lượt); lựa chọn là điều kiện, biểu thức thì thử với mọi giá trị trong một khoảng; chỉ dùng lệnh của Bài 16–19 (không range,
// không vòng lặp). Hình đọc lại: dãy đèn nhị phân, sơ đồ mạng (thiết bị nằm giữa mạng của trường và Internet), phép ghép hai hình và ba hình của phần
// mềm đồ hoạ (thử từng phép hợp, giao, hiệu, hiệu đối xứng trên lưới điểm), bảng chân lí.
// Công nghệ (Thiết kế và công nghệ, Bài 1–10, trọng tâm Bài 6–10): khổ giấy chia từ A0, tỉ lệ của Bảng 8.2, loại nét của Bảng 8.3, năm của các phát minh
// theo bảng ghi trong script đúng chữ sách. Vật thể ghép từ khối lập phương đơn vị (VAT): hình chiếu trục đo so với kết quả dò tia từ mắt nhìn tới từng
// tam giác của lưới, ba hình chiếu so với các cạnh của vật (cạnh bị che thì nét đứt), hình cắt so với nửa vật còn lại và phần đặc trên mặt phẳng cắt;
// vị trí hình chiếu cho biết phương pháp góc thứ nhất hay thứ ba; tìm hình chiếu cạnh thì dựng vật từ từng hình cho chọn rồi so hai hình chiếu đã cho;
// kích thước ghi cùng một tỉ lệ; sơ đồ khối có đường phản hồi; bảng số liệu.
// Rồi: phép tính viết trong lời giải, chữ (số, dấu thanh kiểu sách, không cấp huyện), lời dặn (X86), môn, lịch thi và phạm vi của ck1-l10, mức độ và ma
// trận 10 – 8 – 7 (chủ đề theo tên bài của sách, tách được ở Bài 11/12 của Tin học, Bài 5/6 của Công nghệ cho kho giữa kì I), mỗi chủ đề ít nhất 10 câu
// chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, độ dài đáp án đúng, rút thử, đề bài không trùng, dò lộ
// đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của các kho cùng nội dung (Tin học lớp 6–12, Công nghệ
// lớp 8–12) và mọi kho lớp 10, không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ);
// DO_LO=1 in các cụm dò lộ.
// Chạy: node tests/tin-congnghe10-ck1.js → in MATH OK (cần python3; biến môi trường PYTHON đổi lệnh chạy).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề, các bài của chủ đề, mục của mục lục (README của cuốn ở OnUp-Book) mà chủ đề ghi lại: tên chủ đề là tên các bài ghép lại hoặc rút gọn (mọi
   từ của chủ đề có trong tên các bài, theo đúng thứ tự); KHONG: bài trong phạm vi mà không có chủ đề riêng (thực hành); TRONG_TAM: các chủ đề của phần
   trọng tâm ghi ở lịch thi; RIENG: số câu riêng của đề ngẫu nhiên; TACH: hai bài kề chỗ tách cho kho giữa kì I; NHAC: các ý lời dặn phải có. */
const CHU_TI = ["Thông tin và xử lí thông tin. Thiết bị thông minh", "Dữ liệu văn bản. Hệ nhị phân và dữ liệu số nguyên", "Dữ liệu lôgic. Dữ liệu âm thanh và hình ảnh",
  "Mạng máy tính. An toàn trên không gian mạng. Tôn trọng bản quyền", "Phần mềm thiết kế đồ hoạ", "Ngôn ngữ lập trình bậc cao và Python. Biến và lệnh gán", "Các lệnh vào ra đơn giản. Câu lệnh rẽ nhánh if"];
const CHU_CN = ["Công nghệ và đời sống. Hệ thống kĩ thuật", "Công nghệ phổ biến", "Một số công nghệ mới. Đánh giá công nghệ", "Cách mạng công nghiệp. Ngành nghề kĩ thuật, công nghệ",
  "Bản vẽ kĩ thuật và tiêu chuẩn trình bày bản vẽ kĩ thuật", "Hình chiếu vuông góc. Hình cắt và mặt cắt"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-10", ki: "ti", PHAM_VI: "Tin học: Bài 1–19, trọng tâm Bài 12–19.", RIENG: 22, TRONG_TAM: [4, 5, 6],
    BAI: [[CHU_TI[0], [1, 2], ["Bài 1. Thông tin và xử lí thông tin", "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội"]],
      [CHU_TI[1], [3, 4], ["Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản", "Bài 4. Hệ nhị phân và dữ liệu số nguyên"]], [CHU_TI[2], [5, 6], ["Bài 5. Dữ liệu lôgic", "Bài 6. Dữ liệu âm thanh và hình ảnh"]],
      [CHU_TI[3], [8, 9, 11], ["Bài 8. Mạng máy tính trong cuộc sống hiện đại", "Bài 9. An toàn trên không gian mạng", "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền"]],
      [CHU_TI[4], [12, 13, 14, 15], ["Bài 12. Phần mềm thiết kế đồ hoạ", "Bài 13. Bổ sung các đối tượng đồ hoạ", "Bài 14. Làm việc với đối tượng đường và văn bản", "Bài 15. Hoàn thiện hình ảnh đồ hoạ"]],
      [CHU_TI[5], [16, 17], ["Bài 16. Ngôn ngữ lập trình bậc cao và Python", "Bài 17. Biến và lệnh gán"]], [CHU_TI[6], [18, 19], ["Bài 18. Các lệnh vào ra đơn giản", "Bài 19. Câu lệnh rẽ nhánh if"]]],
    KHONG: { 7: /^Thực hành/, 10: /^Thực hành/ }, TACH: [11, 12], NHAC: ["Tin học 10, Bài 1–19:", "(Bài 12–19)", "Một số câu cần máy tính cầm tay.", "chưa học Python hay không học đồ hoạ", "câu lệnh for (Bài 20)", "đề giữa kì II"] },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-10-thiet-ke-va-cong-nghe", ki: "cn", PHAM_VI: "Công nghệ: Thiết kế và công nghệ Bài 1–10, trọng tâm Bài 6–10.", RIENG: 14, TRONG_TAM: [3, 4, 5],
    BAI: [[CHU_CN[0], [1, 2], ["Bài 1. Công nghệ và đời sống", "Bài 2. Hệ thống kĩ thuật"]], [CHU_CN[1], [3], ["Bài 3. " + CHU_CN[1]]], [CHU_CN[2], [4, 5], ["Bài 4. Một số công nghệ mới", "Bài 5. Đánh giá công nghệ"]],
      [CHU_CN[3], [6, 7], ["Bài 6. Cách mạng công nghiệp", "Bài 7. Ngành nghề kĩ thuật, công nghệ"]], [CHU_CN[4], [8], ["Bài 8. " + CHU_CN[4]]], [CHU_CN[5], [9, 10], ["Bài 9. Hình chiếu vuông góc", "Bài 10. Hình cắt và mặt cắt"]]],
    KHONG: {}, TACH: [5, 6], NHAC: ["Công nghệ 10 – Thiết kế và công nghệ, Bài 1–10:", "(Bài 6–10)", "Câu tự luận cần giấy, bút chì và thước để vẽ.", "hình chiếu trục đo (Bài 11)", "đề giữa kì II", "Công nghệ trồng trọt"] }
];
const CUOI = "xem đề cương của trường.";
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
const [TI, CN] = MON;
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
    // các bài có chủ đề cùng bài thực hành là đúng các bài của phạm vi
    assert.deepEqual(bai.concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b), Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở ck1-l10");
    assert.ok(tt.every((b) => b >= +tu2 && b <= +den2) && bai.filter((b) => b >= +tu2).every((b) => tt.includes(b)), m.ma + ": các bài trọng tâm thuộc chủ đề trọng tâm");
    assert.ok(sum(m.TRONG_TAM.map((k) => sum(m.M[m.BAI[k][0]]))) * 2 > m.pool.n, m.ma + ": phần trọng tâm quá nửa số câu mỗi đề");
    // kho giữa kì I (Tin học Bài 1–11, Công nghệ Bài 1–5) dùng lại chữ chủ đề: không chủ đề nào có bài ở cả hai bên chỗ tách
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
   TRA: mỗi dòng là [đề (ti1, ti2, tir, cn1, cn2, cnr), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ (bỏ dấu, như chữ OCR: chỗ máy đọc
   sai giữ nguyên như chu.txt)]. BUOC_*: các bước của câu sắp xếp theo thứ tự ở sách (mẫu nhận ra từng ô). NET_VE: loại nét và chỗ dùng (Công nghệ, Bảng
   8.3, tr. 49; nét cắt ở tr. 59). TI_LE: các tỉ lệ thu nhỏ ưu tiên (Bảng 8.2, tr. 48). DON_VI_DL: đơn vị đo dữ liệu từ nhỏ đến lớn (Tin học, Bảng 1.1,
   tr. 8). PHAT_MINH: phát minh theo thứ tự thời gian (Công nghệ, tr. 34–36; năm có ở sách, riêng bóng bán dẫn sách chỉ nói có trước mạng internet của những
   năm 90). Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ của cuốn. */
const TRA = [
  // ---- Tin học, Đề 1 ----
  ["ti1", "Ở cổng ga tàu điện, đầu đọc quét mã", "Tiếp nhận dữ liệu", ["buoc 1 tiep nhan du lieu", "tu cac thiet bi vi du tep hinh anh tu may quet"]],
  ["ti1", "Trong bảng tính của nhà trường có một ô", "ĐSĐS", ["du lieu la thong tin da duoc dua vao may tinh de may tinh co the nhan biet va xu li duoc", "neu thieu du lieu thi co the lam thong tin bi sai hoac khong xac dinh duoc", "thong tin va du lieu co tinh doc lap tuong doi"]],
  ["ti1", "cần lưu số điện thoại của phụ huynh", "Văn bản, vì phải giữ số 0 ở đầu và không cần tính toán", ["so can cuoc cong dan co kieu so hay kieu van ban", "van ban thi co the tach ghep so sanh"]],
  ["ti1", "Để tai nghe phát ra tiếng", "DAC", ["mach dien tu goi la dac digital to analog converter co chuc nang tao lai tin hieu tuong tu tu tin hieu so"]],
  ["ti1", "lặng lẽ ghi lại mọi phím bạn gõ", "Keylogger", ["keylogger la mot loai spyware ngam ghi hoat dong cua ban phim va chuot", "backdoor tao mot tai khoan bi mat giong nhu cua sau"]],
  ["ti1", "quyền sử dụng một phần mềm vẽ kĩ thuật cho 20 máy", "SĐSĐ", ["neu chi mua quyen su dung thi chi duoc su dung", "neu mua quyen su dung cho mot may roi lai cai dat cho may thu hai la vi pham ban quyen", "khi mua ban quyen thi nguoi mua co quyen thuc hien cac hoat dong kinh doanh"]],
  ["ti1", "chuyên tạo và chỉnh sửa hình vectơ", "CorelDRAW", ["tao chinh sua hinh vecto adobe illustrator coreidraw inkscape phan mom xu li anh bitmap adobe photoshop gimp"]],
  ["ti1", "Vẽ xong, bạn chọn File/Save trong Inkscape", ".svg", ["duoi dang tep hinh vecto co phan mo rong la svg"]],
  ["ti1", "Máy tính chỉ hiểu ngôn ngữ máy", "Chương trình dịch", ["can duoc dich sang ngon ngu may nho mot chuong trinh chuyen dung duoc goi la chuong trinh dich"]],
  // ---- Tin học, Đề 2 ----
  ["ti2", "Năm 1983, Internet thống nhất dùng một bộ quy tắc", "TCP/IP", ["cac quy tac trao doi du lieu duoc biet den voi ten goi la giao thuc tcp ip vao nam 1983"]],
  ["ti2", "Đèn đường loại A bật, tắt theo giờ hẹn sẵn", "Nó tự thích ứng với hoàn cảnh, tự gửi dữ liệu đi nơi khác", ["tu thich ung voi hoan canh va co kha nang ket noi voi cac thiet bi khac de trao doi du lieu"]],
  ["ti2", "ghi chiều cao của Lan là 1,62", "Số thực", ["kieu so thuc thuong dung de bieu dien cac so co phan thap phan"]],
  ["ti2", "thuê một phần mềm họp trực tuyến theo tháng", "SaaS", ["viec cho thue phan mem ung dung duoc viet tat la saas", "viec cho thue nen tang duoc viet tat la paas"]],
  ["ti2", "của tác giả một bài thơ thuộc nhóm quyền nhân thân", "Đặt tên cho bài thơ", ["quyen nhan than bao gom cac quyen dat ten cho tac pham", "cong bo tac pham hoac cho phep", "quyen tai san bao gom cac quyen lam tac pham phai sinh sao chep tac pham truyen dat tac pham den cong chung"]],
  ["ti2", "đang dùng wifi miễn phí ở bến xe", "Nhiều trạm wifi công cộng không mã hoá dữ liệu khi truyền", ["hau het nhung tram wifi cong cong khong ma hoa thong tin khi truyen"]],
  ["ti2", "Muốn vẽ ngôi sao 8 cánh", "Corners", ["corners so dinh cua da giac hoac so canh cua hinh sao", "rounded do cong tai cac dinh cua hinh", "randomized tham so lam meo hinh ngau nhien"]],
  ["ti2", "cần uốn theo một đường cong đã vẽ sẵn", "Put on Path", ["chon lenh text put on path", "chon lenh text remove from path", "chon lenh text remove manual kerns", "path object to path"]],
  ["ti2", "một vòng tròn chỉ có viền đỏ", "Màu tô: không màu; màu vẽ: đỏ", ["can xac dinh mau to fill color va mau ve stroke color"]],
  ["ti2", "Câu lạc bộ cần một logo", "ĐĐSS", ["co dan ma khong bi vo hinh", "co the xuat ra tep dang do hoa diem anh", "file export png image", "co the bi nhoe vo hinh khi phong to"]],
  ["ti2", "Trong cửa sổ Python, dấu >>>", "Python đang chờ bạn gõ lệnh trực tiếp", ["co the go lenh truc tiep sau dau nhac va nhan phim enter de thuc hien lenh", "la vi tri bat dau dong chu thich"]],
  // ---- Tin học, câu riêng ----
  ["tir", "Từ cùng một bảng điểm danh", "Cùng dữ liệu, xử lí khác nhau có thể cho thông tin khác", ["voi cung mot bo du lieu cach xu li khac nhau co the dem lai nhung thong tin khac nhau"]],
  ["tir", "chuyển 20 000 cuốn sách giấy thành sách điện tử", "SSĐĐ", ["luu tru thong tin tren thiet bi so con giup cho viec tim kiem thong tin de dang va nhanh chong", "can khoi luong du lieu khoang 50 mb", "co the luu tru mot luong thong tin rat lon trong mot thiet bi nho gon"]],
  ["tir", "chuẩn bị ảnh và nhạc cho trang web của lớp", "SĐĐS", ["jpeg la anh da duoc nen co mat mat chat luong nhung co tep dung luong kha nho", "mp3 co the lam giam kich thuoc tep khoang 10 lan so voi dinh dang wav", "dinh dang am thanh khong mat mat lossless"]],
  ["tir", "Hàng nghìn máy tính nhiễm mã độc", "Tấn công từ chối dịch vụ", ["hinh thuc tan cong nay goi la tan cong tu choi dich vu denial of service dos rat kho chong"]],
  ["tir", "Mạng Internet thuộc quyền sở hữu của ai", "Không của riêng ai", ["khong co mot co quan quan li tap trung nao", "lan la so huu cua moi ca nhan gia dinh hay"]],
  ["tir", "đường truyền Internet của trường bị đứt", "Vẫn chép được, vì các máy nối với nhau trong mạng LAN", ["bo chuyen mach chi chuyen tiep du lieu trong noi bo lan"]],
  ["tir", "Minh dịch một cuốn truyện tranh nước ngoài", "Vi phạm, vì dịch và đăng tác phẩm khi chưa được cho phép", ["khi tu tac pham goc nguoi ta tao ra cac bien the vi du mot cuon sach duoc dich sang mot ngon ngu khac"]],
  ["tir", "bị gãy nhọn ở giữa thân lá", "Đổi điểm neo ở đó từ neo góc sang neo trơn", ["diem neo tron co hai duong chi huong luon cung phuong voi nhau"]],
  // ---- Công nghệ, Đề 1 ----
  ["cn1", "Việc nào sau đây là nghiên cứu khoa học", "Thả nhiều vật rơi, đo thời gian để tìm ra quy luật", ["khoa hoc la he thong tri thuc ve moi quy luat va su van dong cua vat chat"]],
  ["cn1", "Nhờ máy giải trình tự gene", "Công nghệ thúc đẩy khoa học phát triển", ["cong nghe thuc day khoa hoc", "su phat trien cua cong nghe tao dieu kien thuc day khoa hoc phat trien"]],
  ["cn1", "Bình đun A chạy đúng 10 phút", "ĐSĐĐ", ["dau vao vat lieu nang luong thong tin can xu li", "he thong ki thuat mach ho va he thong ki thuat mach kin"]],
  ["cn1", "Nhôm, đồng, kẽm được điều chế từ quặng", "Luyện kim màu", ["cong nghe luyen kim den tao ra gang va thep va cong nghe luyen kim mau tao ra nhom dong vang chi kem"]],
  ["cn1", "Ngồi trên xe khách không có Wi-Fi", "Mạng di động và Bluetooth", ["truyen thong khong day chia thanh cac loai cong nghe wi fi cong nghe bluetooth cong nghe mang di dong"]],
  ["cn1", "Vì sao in 3D làm được những vật có khoang rỗng kín", "Vật được đắp dần từng lớp mỏng, chỗ rỗng thì không đắp", ["cong nghe phan tach mo hinh 3d thanh cac lop 2d xep chong len nhau", "cac lop vat lieu se duoc dap chong len nhau mot cach tuan tu"]],
  ["cn1", "Cuộc cách mạng công nghiệp lần thứ nhất bắt đầu từ nước nào", "Anh", ["cach mang cong nghiep lan thu nhat bat dau tu cuoi the ki xviii bat dau tu nuoc anh"]],
  ["cn1", "Bộ điều khiển logic có thể lập trình (PLC)", "Lần thứ ba", ["cach mang cong nghiep lan thu ba ra doi", "bo dieu khien logic co the lap trinh plc sang che nay cung voi su phat trien cua cong nghiep robot da tao ra ki nguyen tu dong hoa"]],
  ["cn1", "Nghề nào sau đây thuộc ngành cơ khí", "Chế tạo khuôn mẫu", ["mot so nghe thuoc nganh nay nhu sua chua co khi che tao che tao khuon mau han", "van hanh nha may dien gio"]],
  ["cn1", "người ta dùng ba mặt phẳng hình chiếu", "Đôi một tạo với nhau góc 90°", ["mat phang hinh chieu canh p3 vuong goc voi nhau tung doi mot"]],
  ["cn1", "nửa bên trái cho thấy mặt ngoài", "Hình cắt bán phần", ["hinh cat ban phan la hinh bieu dien voi mot nua la hinh chieu mot nua doi xung kia la hinh cat duoc su dung khi vat the doi xung"]],
  // ---- Công nghệ, Đề 2 ----
  ["cn2", "được gọi theo lĩnh vực khoa học", "Công nghệ sinh học", ["theo linh vuc khoa hoc co cong nghe hoa hoc cong nghe sinh hoc cong nghe thong tin", "theo doi tuong ap dung co cong nghe o to"]],
  ["cn2", "Ban ngày pin sạc dự phòng được nạp điện", "Lưu trữ năng lượng", ["gom bien doi van chuyen luu tru vat lieu nang luong thong tin", "bo nho ngoai may tinh thuc hien chuc nang luu tru thong tin"]],
  ["cn2", "Muốn có dây thép nhỏ và dài", "Kéo", ["keo kim loai la su keo dai phoi qua lo khuon", "can kim loai la cho phoi di qua khe ho giua hai truc can"]],
  ["cn2", "Khoá cửa điện từ: có điện thì chốt sắt", "Điện – cơ, dạng tịnh tiến", ["cong nghe bien doi nang luong dien co o dang tinh tien duoc ung dung trong doi song nhu van dien tu"]],
  ["cn2", "người ta đo khói bụi và tiếng ồn", "Môi trường", ["tieu chi ve moi truong danh gia su tac dong cua cong nghe den moi truong xung quanh khong khi nuoc tieng on"]],
  ["cn2", "Robot kiểu cũ hàn đúng những điểm", "Nhận ra tấm thép bị lệch rồi tự chỉnh đường hàn", ["su dung tri tue nhan tao duoc cai thien ve kha nang nhan thuc ra quyet dinh"]],
  ["cn2", "Tên gọi “Công nghiệp 4.0”", "Đức", ["nam 2011 thuat ngu cong nghiep 4 0 lan dau tien duoc su dung tai duc", "nam 2016 dien dan kinh te the gioi voi chu de lam chu cach mang cong nghiep lan thu tu"]],
  ["cn2", "thay cho sức người, sức trâu ngựa", "Động cơ hơi nước", ["james watt scotland sang che dong co hoi nuoc", "suc nguoi suc keo cua dong vat"]],
  ["cn2", "Yêu cầu nào đúng với cả nghề cơ khí", "Giữ đúng mọi quy định về an toàn", ["tuan thu tuyet doi an toan lao dong nganh co khi", "tuan thu tuyet doi an toan lao dong su phat trien cua cac thiet bi dien"]],
  ["cn2", "dùng dây chuyền sản xuất hàng loạt", "Mỗi chiếc xe tốn ít thời gian và công lao động hơn", ["nang luong dien va day chuyen san xuat hang loat quy mo lon"]],
  ["cn2", "Tú biết mình khéo tay", "Học ở đâu, rèn kĩ năng gì để làm được nghề hàn?", ["khi quyet dinh chon nghe em can tra loi ba cau hoi sau", "lam sao de di den noi em muon toi"]],
  ["cn2", "phải ghi trong khung tên của bản vẽ", "Vật liệu làm ra vật thể", ["1 ten goi cua vat the 8 ngay lap ban ve 2 ten vat lieu 7 chu ki cua nguoi kiem tra 3 ti le cua ban ve"]],
  ["cn2", "có khổ chữ 5 mm nghĩa là gì", "Chữ hoa cao 5 mm", ["kho chu duoc xac dinh bang chieu cao h cua chu hoa tinh bang mm"]],
  ["cn2", "đặt luôn mặt cắt của thanh ngay tại chỗ cắt", "Mặt cắt chập", ["mat cat chap la mat cat duoc ve ngay tren hinh chieu", "mat cat roi la mat cat ve o ngoai hinh chieu"]],
  // ---- Công nghệ, câu riêng ----
  ["cnr", "Coi máy giặt là một hệ thống kĩ thuật", "Quần áo sạch và nước bẩn", ["dau ra vat lieu nang luong thong tin da xu li"]],
  ["cnr", "Máy hút cát công suất lớn", "Công nghệ khai thác quá mức làm hại tự nhiên", ["cong nghe phat trien giup con nguoi khai thac nhung cung lam can kiet tai nguyen"]],
  ["cnr", "một số vật liệu đổi điện trở khi nóng lên", "SĐĐS", ["ki thuat la viec ung dung cac nguyen li khoa hoc vao viec thiet ke", "cong nghe la giai phap quy trinh bi quyet ki thuat", "cong nghe co tinh chuyen giao"]],
  ["cnr", "Trong đèn ống huỳnh quang", "Tia tử ngoại", ["su phong dien xay ra se tao ra tia tu ngoai tac dung vao lop bot huynh quang"]],
  ["cnr", "Thân máy bơm bằng gang có nhiều hốc", "Gang lỏng chảy vào khuôn nên tạo được hình phức tạp", ["cong nghe duc co the tao duoc cac chi tiet phuc tap nhu than may cong cu"]],
  ["cnr", "Xưởng làm cổng sắt qua các việc", "ĐSSĐ", ["thanh mot khoi khong the thao roi duoc bang cach nung nong cho noi den trang thai han chay hoac deo", "viec lay di mot phan kim loai cua phoi duoi dang phoi nho cac dung cu cat"]],
  ["cnr", "không phải là năng lượng tái tạo", "Than đá", ["cac nguon nang luong lien tuc vo han it tac dong tieu cuc den moi truong nhu nang luong gio nang luong mat troi nang luong dia nhiet"]],
  ["cnr", "Một xã đảo nắng gần quanh năm", "Điện mặt trời kèm bộ ắc quy lưu trữ", ["tu nang luong mat troi dien mat troi"]]
];
const BUOC_KHUYEN = [/^Vẽ hình tròn lớn$/, /^Vẽ hình tròn nhỏ nằm giữa/, /^Chọn cả hai/, /^Chọn lệnh Path\/Difference$/, /^Tô màu/];
const BUOC_TRUC = [/^Luyện quặng thành gang/, /^Cán thép nóng/, /^Cắt thanh thép/, /^Tiện phôi/, /^Mài trục/];
const BUOC_VE = [/^Tách giá đỡ thành các khối đơn giản$/, /^Vẽ mờ ba hình chiếu của hình hộp bao ngoài/, /^Vẽ mờ từng khối/, /^Tô lại các nét/, /^Ghi kích thước/];
const BUOC_CNC = [/^Dựng mô hình/, /^Chọn dao, tính đường chạy dao/, /^Nạp chương trình gia công/, /^Máy tự cắt/];
const NET_VE = { "đường bao thấy": "Nét liền đậm", "đường kích thước": "Nét liền mảnh", "đường gạch gạch": "Nét liền mảnh", "đường bao khuất": "Nét đứt mảnh", "đường giới hạn hình": "Nét lượn sóng", "đường tâm": "Nét gạch dài chấm mảnh", "vị trí mặt phẳng cắt": "Nét gạch dài chấm đậm" };
const TI_LE = [2, 5, 10, 20, 50, 100, 200, 500, 1000];
const DON_VI_DL = ["Byte (B)", "Kilobyte (KB)", "Megabyte (MB)", "Gigabyte (GB)", "Terabyte (TB)", "Petabyte (PB)", "Exabyte (EB)", "Zettabyte (ZB)", "Yottabyte (YB)"];
const PHAT_MINH = [["Tàu thuỷ chạy bằng hơi nước", 1807], ["Nhà máy điện của Edison", 1882], ["Xe hơi của Karl Benz", 1885], ["Máy bay", 1903], ["Bóng bán dẫn", 1947], ["Mạng internet", 1990]];
const LAN_CM = { "thứ nhất": [1760, 1869], "thứ hai": [1870, 1914], "thứ ba": [1970, 2010], "thứ tư": [2011, 2100] };
const SACH_CO = {
  tin: ["khoang 2 tb", "terabyte 210gb", "zettabyte zb 210eb", "cho phep ma hoa 256 ki tu", "mot bit tan cung ben trai de ma hoa dau dau duoc ma hoa boi bit 0 dau duoc ma hoa boi bit 1", "deu duoc bieu dien bang 2 byte",
    "do sau mau 24 bit", "ma mau cang nho thi do mau giam di", "chu ki lay mau cang nho", "menh de co gia tri sai khi ca p va q deu sai", "p xor q la menh de co gia tri sai khi p va q co gia tri nhu nhau", "anh den trang chi co hai sac do mau la den va trang",
    "neu dia chi noi nhan cua du lieu khong co trong lan thi no gui theo cong internet", "phep hieu difference nhan to hop phim ctrl la phan thuoc hinh lop duoi nhung khong thuoc hinh lop tren",
    "phep hieu doi xung exclusion nhan to hop phim ctrl la phan hinh thuoc cac hinh tru phan giao nhau", "chon lenh path difference", "phep luy thua co uu tien cao nhat", "phan biet chu hoa va chu thuong", "phep n lap n lan xau goc",
    "khong duoc phep dat ten bien", "cho ket qua la mot xau ki tu", "lenh type dung de nhan biet kieu", "bien input dong thong bao", "lenh int khong chuyen doi duoc xau int 123", "sau dieu kien can co dau ha hai cham khoi lenh nhom khoi lenh tiep theo can viet lui vao"],
  congnghe: ["1189 x 841 841x594 594 x 420 420x297 297x210", "dat o goc phai phia duoi ban ve", "net lien manh", "net dut manh duong bao khuat", "net gach dai cham manh duong tam", "vi tri mat phang cat ve bang net gach dai cham dam net cat huong chieu la hai mui ten",
    "dila chieu rong net ve dam", "cac gach thuong lay khoang 12d cac khe ho lay khoang 3d", "kich thuoc ghi tren ban ve la kich thuoc thuc khong phu thuoc ti le", "dung milimet lam don vi do kich thuoc dai", "moi kich thuoc chi ghi mot lan tren ban ve",
    "truoc con so ghi kich thuoc duong kinh cua duong tron ghi ki hieu", "ban kinh cua cung tron ghi ki hieu r", "thuong co kich thuoc tu 1 den 100 nano met", "huong chieu la hai mui ten ve vuong goc voi net cat", "hinh cat mot nua", "nam 1807 robert fulton my che tao tau thuy chay bang hoi nuoc", "khai truong nha may dien dau tien tren the gioi nam 1882", "nam 1885 chiec xe hoi dau tien",
    "nam 1903 wilbur va orville wright my che tao may bay", "mang internet vao nhung nam 90 cua the ki xx truoc do la viec phat minh ra bong ban dan", "cong nghe su dung phan mem cad computer aided design de thiet ke chi tiet sau do chuyen mo hinh thiet ke den phan mem cam",
    "bo di phan vat the giua nguoi quan sat va mat phang cat", "hinh bieu dien phan vat the nam tren mat phang cat goi la mat cat", "buoc 1 phan tich vat the thanh cac hinh don gian va chon cac huong chieu", "buoc 3 ve cac bo phan cua vat the bang net lien manh", "buoc 4 hoan thien cac net ve theo dung tieu chuan ghi kich thuoc", "duoc ghep voi hinh chieu cua phan con lai bang net luon song manh"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-10", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  const bo = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), t = " " + bo(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  SACH_CO[m.ma].concat(TRA.filter((r) => r[0].startsWith(m.ki)).flatMap((r) => r[3])).forEach((c) => { assert.equal(c, bo(c), "cụm của sách viết không dấu: " + c); assert.ok(t.includes(" " + c + " "), m.sach + ": chữ của sách không có “" + c + "”"); });
});

/* ---------- Python (Tin học 10, Bài 16–19): chạy bằng python3 ----------
   chay(viec): viec = [{ ma, nhap: [các dòng gõ vào] }], chạy cả danh sách trong một lần gọi python3, trả về [{ out, err, dong }] (out bỏ dấu xuống dòng cuối;
   err: tên lỗi Python báo, dong: dòng báo lỗi). Các bài này chưa học vòng lặp nên chương trình nào cũng dừng. */
const PY = process.env.PYTHON || "python3";
const BOC = ["import sys, json, io, contextlib, traceback", "viec = json.load(sys.stdin); kq = []", "for v in viec:", "    nhap = list(v['nhap']); r = io.StringIO(); k = {}",
  "    def go(p='', nhap=nhap):", "        print(p, end=''); return nhap.pop(0)", "    try:", "        code = compile(v['ma'], '<ma>', 'exec')", "        with contextlib.redirect_stdout(r):",
  "            exec(code, {'__name__': '__main__', 'input': go})", "    except SyntaxError as e:", "        k = {'err': type(e).__name__, 'dong': e.lineno}", "    except Exception as e:",
  "        tb = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == '<ma>']", "        k = {'err': type(e).__name__, 'dong': tb[-1].lineno if tb else 0}", "    kq.append(dict(k, out=r.getvalue().rstrip('\\n')))",
  "json.dump(kq, sys.stdout)"].join("\n");
let soDoanMa = 0;
const chay = (viec) => { soDoanMa += viec.length; let s; const vao = JSON.stringify(viec.map((v) => ({ ma: v.ma, nhap: (v.nhap || []).map(String) })));
  try { s = execFileSync(PY, ["-I", "-c", BOC], { input: vao, encoding: "utf8", timeout: 60000, maxBuffer: 1 << 26, stdio: ["pipe", "pipe", "pipe"] }); } catch (e) { assert.fail("cần python3 để chạy mã Python của đề: " + e.message); }
  return JSON.parse(s); };
const chayMot = (ma, ...nhap) => chay([{ ma, nhap }])[0];
const inRa = (ma, ...nhap) => { const r = chayMot(ma, ...nhap); assert.ok(r.err === undefined, "mã Python lỗi (" + r.err + "):\n" + ma); return r.out; };
// chạy một chương trình với từng giá trị gõ vào: trả về chữ in ra của từng lần
const chayVoi = (ma, ds) => chay(ds.map((v) => ({ ma, nhap: [v] }))).map((r, i) => { assert.ok(r.err === undefined, "mã Python lỗi khi nhập " + ds[i] + " (" + r.err + "):\n" + ma); return r.out; });
// giá trị của các biểu thức viết trong đề (chuỗi in ra, hoặc “lỗi <tên>”)
const giaTri = (bt, truoc = "") => chay(bt.map((b) => ({ ma: truoc + "print(" + b + ")" }))).map((r) => (r.err ? "lỗi " + r.err : r.out));
const tuDen = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// chỉ dùng lệnh sách dạy ở Bài 16–19: vào ra, đổi kiểu, type; chưa có range, vòng lặp, hàm tự viết
const LENH_SACH = new Set(["print", "input", "int", "float", "str", "bool", "type"]);
const kiemLenh = (ma, at) => { const k = ma.replace(/"[^"]*"/g, '""');
  [...k.matchAll(/([A-Za-z_]\w*)\(/g)].forEach((x) => assert.ok(LENH_SACH.has(x[1]) || /^(?:if|and|or|not)$/.test(x[1]), at + ": lệnh “" + x[1] + "” sách chưa dạy ở Bài 16–19"));
  assert.ok(!/\b(?:for|while|def|elif|import|lambda)\b|\[/.test(k), at + ": chỉ dùng cấu trúc của Bài 16–19: " + ma); };
// mã trong bài gợi ý của câu tự luận: các dòng giữa hai dòng chữ (thụt lề bằng khoảng trắng không ngắt, mỗi bậc 4)
const maGoiY = (x) => { const ra = []; let k = null; x.split("\n").forEach((d) => { const s = d.replace(/\u00a0/g, " "); if (/^(?:Một chương trình đúng|[a-d]\)|Khi n = )/.test(s)) { k = null; return; } if (!k) ra.push(k = []); k.push(s); });
  return ra.map((d) => { d.forEach((s) => assert.ok(/^ */.exec(s)[0].length % 4 === 0, "mã trong bài gợi ý lùi mỗi bậc 4: " + s)); return d.join("\n"); }); };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const giaiMa = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return { t: giaiMa(m[2]), x: +a.x, y: +a.y, b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start", xoay: a.transform ? (assert.equal(a.transform, `rotate(-90 ${a.x} ${a.y})`, "chữ xoay dọc quanh chỗ đặt chữ"), true) : false }; });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const doan = (svg) => tags(svg, "line").map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2, w: +l["stroke-width"], stroke: l.stroke, dash: l["stroke-dasharray"] || "" }));
const kc = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const gan2 = (a, b, e = 0.03) => Math.abs(a - b) < e;
const kcDoan = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return kc(p, [a[0] + t * dx, a[1] + t * dy]); };
const dau = (l) => [[l.x1, l.y1], [l.x2, l.y2]];
const mot = (a, viec) => { assert.equal(a.length, 1, viec + ": cần đúng một, có " + a.length); return a[0]; };
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.x - w / 2 : t.anchor === "end" ? t.x - w : t.x; if (t.xoay) return [t.x - 0.75 * t.fs, t.y - w / 2, t.x + 0.25 * t.fs, t.y + w / 2]; return [x0, t.y - 0.75 * t.fs, x0 + w, t.y + 0.25 * t.fs]; };
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg); assert.ok(v[2] <= 340, at + ": hình rộng không quá 340");
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set(), LOAI_HINH = new Map();
const xong = (svg, at, loai, v) => { chuHinh(svg, at); daDoc.add(svg); LOAI_HINH.set(svg, loai); return v; };
/* Khung mã Python (như data/banks/10-tin.js): nền bg viền line; mỗi dòng một chữ cỡ 14 căn trái, cách đều 20; lùi 16 mỗi bậc: dòng đầu không lùi, dòng sau
   dòng kết thúc bằng “:” lùi thêm đúng một bậc, dòng khác không lùi thêm; dòng vừa khung. Trả về mã (mỗi bậc 4 dấu cách), đã kiểm tra cú pháp. */
const rongKt = (c) => { const g = c.normalize("NFD")[0]; return (/[il|.,:;'!]/.test(g) ? 0.3 : /[tf ]/.test(g) ? 0.35 : /[r/"\-1]/.test(g) ? 0.47 : /[mwMW]/.test(g) ? 0.9 : /[A-ZĐ]/.test(g) ? 0.76 : /[<>=+]/.test(g) ? 0.66 : /[aceksvxyz]/.test(g) ? 0.58 : 0.62) * 14; };
const docKhungPy = (svg, at) => {
  const [, , W, H] = khung(svg), T = texts(svg), n_ = mot(tags(svg, "rect"), at + ": khung mã một hình chữ nhật");
  assert.ok(W === 320 && n_.fill === "bg" && n_.stroke === "line" && +n_.x === 1 && +n_.y === 1 && +n_.width === W - 2 && +n_.height === H - 2, at + ": khung mã nền bg, viền line");
  assert.ok(T.length >= 2 && T.every((t, k) => t.fs === 14 && t.anchor === "start" && t.y === 26 + 20 * k) && H === 26 + 20 * (T.length - 1) + 16, at + ": khung mã mỗi dòng một chữ cỡ 14, cách đều 20");
  const bac = T.map((t) => (t.x - 12) / 16);
  bac.forEach((b, k) => { assert.ok(Number.isInteger(b) && b >= 0, at + ": lùi đầu dòng 16 mỗi bậc: " + T[k].t); assert.ok(T[k].x + sum([...T[k].t].map(rongKt)) <= W - 8, at + ": dòng vừa khung: " + T[k].t);
    if (k === 0) assert.equal(b, 0, at + ": dòng đầu không lùi"); else if (/:$/.test(T[k - 1].t)) assert.equal(b, bac[k - 1] + 1, at + ": sau dòng kết thúc bằng “:” lùi thêm một bậc: " + T[k].t);
    else assert.ok(b <= bac[k - 1], at + ": dòng không mở khối lệnh thì dòng sau không lùi thêm: " + T[k].t); });
  const ma = T.map((t, k) => "    ".repeat(bac[k]) + t.t).join("\n"), r = chayMot("import ast\nast.parse(" + JSON.stringify(ma) + ")"); assert.ok(r.err === undefined, at + ": mã Python viết sai: " + r.err);
  kiemLenh(ma, at); return xong(svg, at, "khung mã", ma);
};
const maCua = (q) => docKhungPy(q.svg, ten.get(q) || "thử");
/* Bảng kẻ ô (như tests/tin-congnghe10-gk2.js): đường kẻ mảnh tô ink ngang hết bề rộng, dọc hết chiều cao; các hàng cao bằng nhau; mỗi ô một chữ cách mép trái ô 6,
   cách mép trên 18, vừa ô; hàng đầu chữ đậm. Trả về mảng các hàng. */
const docBang = (svg, at) => {
  const L = doan(svg), T = texts(svg); assert.ok(L.length && L.every((l) => l.stroke === "ink" && l.w === 1 && !l.dash), at + ": đường kẻ mảnh tô ink");
  const N = L.filter((l) => l.y1 === l.y2), D = L.filter((l) => l.x1 === l.x2), Y = N.map((l) => l.y1).sort((a, b) => a - b), X = D.map((l) => l.x1).sort((a, b) => a - b);
  assert.ok(N.length + D.length === L.length && N.every((l) => l.x1 === X[0] && l.x2 === X[X.length - 1]) && D.every((l) => l.y1 === Y[0] && l.y2 === Y[Y.length - 1]) && Y.every((y, i) => i < 1 || y - Y[i - 1] === Y[1] - Y[0]), at + ": kẻ hết bề rộng, chiều cao, các hàng đều nhau");
  const o = Y.slice(1).map(() => X.slice(1).map(() => null));
  T.forEach((t) => { const c = X.findIndex((x) => gan2(t.x, x + 6)), r = Y.findIndex((y) => gan2(t.y, y + 18)); assert.ok(c >= 0 && r >= 0 && c < X.length - 1 && r < Y.length - 1 && o[r][c] === null && hopChu(t)[2] <= X[c + 1] - 2, at + ": chữ “" + t.t + "” trong một ô, vừa ô"); assert.equal(t.b, r === 0, at + ": chữ đậm chỉ ở hàng đầu"); o[r][c] = t.t; });
  assert.ok(o.every((h) => h.every((c) => c !== null)), at + ": ô nào cũng có chữ"); return xong(svg, at, "bảng", o);
};
// bảng có hàng đầu là tên cột, cột đầu là tên hàng: { tên cột: { tên hàng: chữ trong ô } }
const theoCot = (B) => Object.fromEntries(B[0].slice(1).map((c, j) => [c, Object.fromEntries(B.slice(1).map((h) => [h[0], h[j + 1]]))]));
/* Dãy đèn: các hình tròn bằng nhau, cùng hàng, cách đều; tô acc (0,6) là đèn sáng, nền surface là đèn tắt. Trả về [1, 0, …] từ trái sang phải. */
const docDen = (svg, at) => { const C = tags(svg, "circle").sort((a, b) => a.cx - b.cx); assert.ok(C.length >= 2 && C.every((c, i) => c.cy === C[0].cy && c.r === C[0].r && (i < 2 || gan2(c.cx - C[i - 1].cx, C[1].cx - C[0].cx)) && (c.fill === "surface" || (c.fill === "acc" && c["fill-opacity"] === "0.6"))), at + ": các đèn đều nhau, sáng thì tô màu");
  return xong(svg, at, "dãy đèn", C.map((c) => +(c.fill === "acc"))); };
/* Sơ đồ mạng: thiết bị là hình chữ nhật (có chữ bên trong), Internet là hình elip, khung nét đứt là mạng của trường; dây nối đi từ viền thiết bị này tới viền thiết bị
   kia. Trả về { trong: [tên thiết bị trong khung], noi(ten) → các tên nối với nó }. */
const docMang = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, dash: !!r["stroke-dasharray"] })), E = mot(tags(svg, "ellipse").map((e) => ({ cx: +e.cx, cy: +e.cy, rx: +e.rx, ry: +e.ry })), at + ": hình elip"), T = texts(svg);
  const vung = mot(K.filter((k) => k.dash), at + ": khung mạng của trường"), TB = K.filter((k) => !k.dash), trongO = (h, k) => h[0] >= k.x0 && h[2] <= k.x1 && h[1] >= k.y0 && h[3] <= k.y1;
  TB.forEach((k) => { k.ten = mot(T.filter((t) => trongO(hopChu(t), k)), at + ": tên thiết bị").t; assert.ok(k.x0 >= vung.x0 && k.x1 <= vung.x1 && k.y0 >= vung.y0 && k.y1 <= vung.y1, at + ": thiết bị nằm trong khung"); });
  const mang = mot(T.filter((t) => Math.abs(t.x - E.cx) < 1 && Math.abs(t.y - E.cy) < 8), at + ": chữ trong hình elip").t; assert.ok(T.length === TB.length + 2 && E.cx - E.rx >= vung.x1, at + ": Internet ở ngoài khung");
  const cua = (p) => { const k = TB.find((o) => p[0] >= o.x0 && p[0] <= o.x1 && p[1] >= o.y0 && p[1] <= o.y1 && (p[0] === o.x0 || p[0] === o.x1 || p[1] === o.y0 || p[1] === o.y1)); if (k) return k.ten; assert.ok(gan2(((p[0] - E.cx) / E.rx) ** 2 + ((p[1] - E.cy) / E.ry) ** 2, 1), at + ": đầu dây chạm viền một thiết bị"); return mang; };
  const day = doan(svg).map((l) => dau(l).map(cua)); assert.ok(day.every(([a, b]) => a !== b), at + ": dây nối hai thiết bị khác nhau");
  return xong(svg, at, "sơ đồ mạng", { trong: TB.map((k) => k.ten), noi: (t) => day.filter((d) => d.includes(t)).map((d) => d.find((x) => x !== t)).sort() });
};
/* Phép ghép hình của phần mềm đồ hoạ: hình là hàm (x, y) → có hay không; PHEP làm trên hai hình (a ở lớp dưới, b ở lớp trên, theo Bài 13). Hai hình bằng nhau khi giống nhau ở
   mọi điểm của lưới cách 1,5 (tránh điểm nằm sát biên). */
const PHEP = { "Hợp": (a, b) => a || b, "Giao": (a, b) => a && b, "Hiệu": (a, b) => a && !b, "Hiệu đối xứng": (a, b) => a !== b };
const trongDaGiac = (P) => (x, y) => { let k = false; P.forEach(([x1, y1], i) => { const [x2, y2] = P[(i + 1) % P.length]; if ((y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) k = !k; }); return k; };
const hinhCN = (r) => (x, y) => x > +r.x && x < +r.x + +r.width && y > +r.y && y < +r.y + +r.height, hinhTron = (c, dx = 0) => (x, y) => Math.hypot(x - +c.cx + dx, y - +c.cy) < +c.r;
const giongNhau = (f, g, x0, y0, x1, y1) => { let coDiem = 0; for (let x = x0 + 0.37; x < x1; x += 1.5) for (let y = y0 + 0.41; y < y1; y += 1.5) { const a = f(x, y); if (a) coDiem++; if (a !== g(x, y)) return false; } return coDiem > 20; };
const docGhep = (svg, at) => { // hai hình chữ nhật (vẽ trước ở lớp dưới), mũi tên, kết quả là các đa giác tô màu; trả về tên phép ghép
  const [d, t] = tags(svg, "rect"), P = tags(svg, "polygon").filter((p) => p.fill !== "ink").map((p) => trongDaGiac(diem(p.points))), dx = texts(svg).find((x) => x.t === "Sau khi ghép").x - texts(svg).find((x) => x.t === "Trước khi ghép").x; assert.ok(tags(svg, "rect").length === 2 && P.length, at + ": hai hình trước khi ghép, có kết quả");
  const a = hinhCN(d), b = hinhCN(t), sau = (x, y) => P.some((p) => p(x + dx, y)); return xong(svg, at, "phép ghép", mot(Object.keys(PHEP).filter((k) => giongNhau((x, y) => PHEP[k](a(x, y), b(x, y)), sau, 0, 22, 150, 130)), at + ": phép ghép khớp hình")); };
const docThe = (svg, at) => { // ba hình đã xếp (chữ nhật, tròn lớn, tròn nhỏ), tấm thẻ: đường viền có một cung nửa vòng, trừ lỗ tròn tô nền
  const r = mot(tags(svg, "rect"), at + ": hình chữ nhật"), C = tags(svg, "circle"), lo = mot(C.filter((c) => c.fill === "surface"), at + ": lỗ của tấm thẻ"), [n_, l] = C.filter((c) => c !== lo).sort((a, b) => a.r - b.r), T = texts(svg), dx = T.find((x) => x.t === "Tấm thẻ").x - T.find((x) => x.t === "Ba hình đã xếp").x;
  const m = /^M (\S+) (\S+) H (\S+) A (\S+) (\S+) 0 0 1 (\S+) (\S+) H (\S+) Z$/.exec(mot(tags(svg, "path"), at + ": viền tấm thẻ").d); assert.ok(m && C.length === 3, at + ": viền tấm thẻ là hai cạnh ngang và một cung tròn"); const [x0, y0, x1, R1, R2, x2, y2, x3] = m.slice(1).map(Number); assert.ok(R1 === R2 && x1 === x2 && x0 === x3 && gan2(y2 - y0, 2 * R1), at + ": cung nửa vòng");
  const the = (x, y) => { const X = x + dx; return ((X > x0 && X <= x1 && y > y0 && y < y2) || (X > x1 && Math.hypot(X - x1, y - y0 - R1) < R1)) && !hinhTron(lo)(X, y); };
  return xong(svg, at, "ba hình", { "hình chữ nhật": hinhCN(r), "hình tròn lớn": hinhTron(l), "hình tròn nhỏ": hinhTron(n_), dung: (f) => giongNhau(f, the, 0, 26, 130, 90) }); };
/* ---------- vật thể ghép từ khối lập phương đơn vị (cạnh 10 mm) và hình biểu diễn ----------
   vat(them, bo): các hộp [x0, x1, y0, y1, z0, z1] thêm vào, khoét đi; x từ trái sang phải, y từ trước ra sau, z từ dưới lên trên. */
const vat = (them, bo = []) => { const trong = (B, x, y, z) => x >= B[0] && x < B[1] && y >= B[2] && y < B[3] && z >= B[4] && z < B[5], [X, Y, Z] = [1, 3, 5].map((k) => Math.max(...them.map((b) => b[k])));
  return { X, Y, Z, co: (x, y, z) => them.some((b) => trong(b, x, y, z)) && !bo.some((b) => trong(b, x, y, z)) }; };
const VAT = {
  bac: vat([[0, 6, 0, 4, 0, 1], [0, 4, 0, 4, 1, 2], [0, 2, 0, 4, 2, 3]]), L: vat([[0, 6, 0, 4, 0, 2], [0, 2, 0, 4, 2, 4]]), lo: vat([[0, 8, 0, 4, 0, 4]], [[2, 6, 1, 3, 2, 4], [3, 5, 1, 3, 0, 2]]),
  khuyet: vat([[0, 7, 0, 2, 0, 2], [0, 7, 2, 4, 0, 4]], [[2, 5, 0, 2, 0, 2]]), goc: vat([[0, 7, 0, 3, 0, 2], [5, 7, 0, 3, 2, 5]]), ranh: vat([[0, 6, 0, 4, 0, 3]], [[0, 6, 1, 3, 2, 3]]),
  de: vat([[0, 8, 0, 4, 0, 2], [2, 6, 0, 4, 2, 4]], [[3, 5, 1, 3, 0, 4]]), khoi: vat([[0, 6, 0, 3, 0, 2], [2, 4, 0, 3, 2, 4]]), tuong: vat([[0, 6, 0, 4, 0, 2], [0, 6, 3, 4, 2, 5]])
};
/* Hình chiếu tính từ các cạnh của vật: hướng nhìn đổi (u sang phải, v lên trên, d từ gần ra xa) thành ô của vật. Đoạn đơn vị “n u v” (ngang), “d u v” (đứng) là cạnh khi
   bốn ô quanh nó có một, ba ô đặc hay hai ô đặc chéo nhau; cạnh khuất khi cả hai cột ở hai bên đều có ô đặc đứng trước. Trả về { U, W, thay, khuat }. */
const HUONG = { "đứng": (V) => [V.X, V.Z, V.Y, (u, v, d) => V.co(u, d, v)], "bằng": (V) => [V.X, V.Y, V.Z, (u, v, d) => V.co(u, v, V.Z - 1 - d)], "cạnh": (V) => [V.Y, V.Z, V.X, (u, v, d) => V.co(d, V.Y - 1 - u, v)] };
const chieu = (V, h) => {
  const [U, W, D, o] = HUONG[h](V), co = (u, v, d) => u >= 0 && u < U && v >= 0 && v < W && d >= 0 && d < D && o(u, v, d), che = (u, v, d) => { for (let k = 0; k < d; k++) if (co(u, v, k)) return true; return false; }, thay = new Set(), khuat = new Set();
  const xet = (A, B, d, ma) => { const c = [co(...A, d - 1), co(...B, d - 1), co(...A, d), co(...B, d)], n_ = c.filter(Boolean).length; if (n_ === 1 || n_ === 3 || (n_ === 2 && c[0] === c[3])) (che(...A, d) && che(...B, d) ? khuat : thay).add(ma); };
  for (let u = 0; u <= U; u++) for (let v = 0; v <= W; v++) for (let d = 0; d <= D; d++) { if (v < W) xet([u - 1, v], [u, v], d, `d ${u} ${v}`); if (u < U) xet([u, v - 1], [u, v], d, `n ${u} ${v}`); }
  thay.forEach((k) => khuat.delete(k)); return { U, W, thay, khuat };
};
const guong = (V, k) => ({ X: V.X, Y: V.Y, Z: V.Z, co: (x, y, z) => V.co(k === "x" ? V.X - 1 - x : x, k === "y" ? V.Y - 1 - y : y, k === "z" ? V.Z - 1 - z : z) });
/* Loại nét trong hình: bề rộng và kiểu đứt. */
const loaiNet = (l) => { const k = l.stroke === "ink" ? { "2|": "Nét liền đậm", "1|": "Nét liền mảnh", "1|5 3": "Nét đứt mảnh", "1|12 3 2 3": "Nét gạch dài chấm mảnh", "2|12 3 3 3": "Nét gạch dài chấm đậm" }[l.w + "|" + l.dash] : ""; return k || ""; };
const laThay = (l) => loaiNet(l) === NET_VE["đường bao thấy"], laKhuat = (l) => loaiNet(l) === NET_VE["đường bao khuất"], xien = (l) => !gan2(l.x1, l.x2) && !gan2(l.y1, l.y2);
// các nét chạm nhau (đầu nét này nằm trên nét kia) là một hình, cụm nét nằm trọn bên trong khung bao của cụm khác thuộc hình đó; trả về các hình, xếp từ trên xuống rồi từ
// trái sang phải
const cacHinh = (L) => {
  const cha = L.map((_, i) => i), goc = (i) => (cha[i] === i ? i : (cha[i] = goc(cha[i]))), cham = (a, b) => dau(a).some((p) => kcDoan(p, ...dau(b)) < 0.05) || dau(b).some((p) => kcDoan(p, ...dau(a)) < 0.05);
  L.forEach((a, i) => L.forEach((b, j) => { if (j < i && cham(a, b)) cha[goc(i)] = goc(j); })); const nhom = new Map(); L.forEach((l, i) => (nhom.get(goc(i)) || nhom.set(goc(i), []).get(goc(i))).push(l));
  const H = [...nhom.values()].map((ds) => { const X = ds.flatMap((l) => [l.x1, l.x2]), Y = ds.flatMap((l) => [l.y1, l.y2]); return { L: ds, x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y) }; }), trongLong = (a, b) => a !== b && a.x0 > b.x0 && a.x1 < b.x1 && a.y0 > b.y0 && a.y1 < b.y1;
  H.forEach((a) => { const b = H.find((k) => trongLong(a, k) && !H.some((o) => trongLong(k, o))); if (b) { b.L.push(...a.L); a.gop = true; } });
  return H.filter((h) => !h.gop).sort((a, b) => (gan2(a.y1, b.y1) ? a.x0 - b.x0 : a.y1 - b.y1)); };
// đổi một hình (các nét ngang, đứng) sang đơn vị s: { U, W, thay, khuat } như chieu(); null khi có nét không khớp lưới
const donVi = (h, s) => {
  const ng = (x) => { const k = Math.round(x / s); return Math.abs(x / s - k) < 0.02 ? k : NaN; }, ra = { U: ng(h.x1 - h.x0), W: ng(h.y1 - h.y0), thay: new Set(), khuat: new Set() };
  for (const l of h.L) { const [a, b, c, d] = [ng(l.x1 - h.x0), ng(h.y1 - l.y1), ng(l.x2 - h.x0), ng(h.y1 - l.y2)], S = laThay(l) ? ra.thay : ra.khuat; if ([a, b, c, d].some(Number.isNaN) || (a !== c && b !== d)) return null;
    if (b === d) for (let u = Math.min(a, c); u < Math.max(a, c); u++) S.add(`n ${u} ${b}`); else for (let v = Math.min(b, d); v < Math.max(b, d); v++) S.add(`d ${a} ${v}`); }
  return Number.isNaN(ra.U) || Number.isNaN(ra.W) ? null : ra; };
const giongHinh = (A, B) => !!A && A.U === B.U && A.W === B.W && ["thay", "khuat"].every((k) => A[k].size === B[k].size && [...A[k]].every((x) => B[k].has(x)));
// hình h có đúng là hình chiếu của vật V theo hướng đã cho không (đơn vị lấy theo chiều cao của hình)
const laHinhChieu = (h, V, huong) => { const c = chieu(V, huong); return giongHinh(donVi(h, (h.y1 - h.y0) / c.W), c); };
const chuDuoi = (h, T, at) => mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - (h.x0 + h.x1) / 2) < 1 && t.y > h.y1 && t.y < h.y1 + 24), at + ": chữ dưới hình").t;
/* Hình chiếu trục đo vuông góc đều nhìn từ phía trước, bên trái, bên trên: điểm (x, y, z) vẽ ở a = x − y (sang phải, mỗi đơn vị cos 30°), b = (x + y)/2 + z (lên trên). tiaNhin: tia nhìn
   qua điểm (a, b) gặp mặt nào của vật trước tiên (“x k” mặt bên trái, “y k” mặt trước, “z k” mặt trên). trucDo: với từng tam giác của lưới, dò tia qua trọng tâm; cạnh lưới giữa hai mặt
   khác nhau (hay giữa vật và nền) vẽ đậm; cạnh giữa hai tam giác cùng một mặt là đường kẻ ô (mảnh), trừ đường chéo của ô vuông. */
const C30 = Math.sqrt(3) / 2;
const tiaNhin = (V, a, b) => { // trên tia: x = s, y = s − a, z = b + a/2 − s; s tăng là đi vào vật
  const M = [...tuDen(0, V.X).map((k) => ({ s: k, ten: "x " + k })), ...tuDen(0, V.Y).map((k) => ({ s: k + a, ten: "y " + k })), ...tuDen(0, V.Z).map((k) => ({ s: b + a / 2 - k, ten: "z " + k }))].sort((p, q) => p.s - q.s);
  for (let i = 0; i + 1 < M.length; i++) { const s = (M[i].s + M[i + 1].s) / 2; if (V.co(...[s, s - a, b + a / 2 - s].map(Math.floor))) return M[i].ten; } return null; };
const khoaCanh = (p, q) => ((p[0] + q[0]) / 2).toFixed(2) + "|" + ((p[1] + q[1]) / 2).toFixed(2) + "|" + (gan2(p[0], q[0]) ? "z" : (q[0] - p[0]) * (q[1] - p[1]) > 0 ? "x" : "y");
const trucDo = (V) => {
  const canh = new Map(), them = (P) => { const mat = tiaNhin(V, (P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3); [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => { const k = khoaCanh(P[i], P[j]); (canh.get(k) || canh.set(k, []).get(k)).push(mat); }); };
  for (let i = -V.Y - 2; i <= V.X + 1; i++) for (let b = -2; b <= (V.X + V.Y) / 2 + V.Z + 2; b++) { const le = Math.abs(i % 2) / 2, c = b + le, e = b + 0.5 - le; them([[i, c], [i, c + 1], [i + 1, c + 0.5]]); them([[i + 1, e], [i + 1, e + 1], [i, e + 0.5]]); }
  const dam = new Set(), manh = new Set(); canh.forEach((m, k) => { if (m.length < 2) return; if (m[0] !== m[1]) dam.add(k); else if (m[0] && m[0][0] !== k.slice(-1)) manh.add(k); }); return { dam, manh };
};
// đọc hình trục đo trong svg (các nét đậm nối với nét xiên, đường kẻ ô màu muted), so với vật V; trả về các hình chiếu vẽ kèm (các nét đậm còn lại)
const docTrucDo = (svg, V, at) => {
  const L = doan(svg), H = cacHinh(L.filter(laThay).concat(L.filter(laKhuat))), h = mot(H.filter((k) => k.L.some(xien)), at + ": hình trục đo"), ke = L.filter((l) => l.stroke === "muted" && l.w === 0.75), s = (h.x1 - h.x0) / ((V.X + V.Y) * C30), ox = h.x0 + V.Y * C30 * s, oy = h.y1;
  const nho = (ds) => { const ra = new Set(); ds.forEach((l) => { const P = dau(l).map(([x, y]) => [(x - ox) / (s * C30), (oy - y) / s]), d = [P[1][0] - P[0][0], P[1][1] - P[0][1]], n_ = Math.round(gan2(d[0], 0) ? Math.abs(d[1]) : Math.abs(d[0])), u = [d[0] / n_, d[1] / n_];
    assert.ok(n_ >= 1 && ((gan2(u[0], 0) && gan2(Math.abs(u[1]), 1)) || (gan2(Math.abs(u[0]), 1) && gan2(Math.abs(u[1]), 0.5))), at + ": nét song song với một trục, dài số nguyên đơn vị"); for (let i = 0; i < n_; i++) ra.add(khoaCanh([P[0][0] + i * u[0], P[0][1] + i * u[1]], [P[0][0] + (i + 1) * u[0], P[0][1] + (i + 1) * u[1]])); }); return [...ra].map((k) => k.replace(/-0\.00/g, "0.00")).sort(); };
  const dung = trucDo(V), sua = (S) => [...S].map((k) => k.replace(/-0\.00/g, "0.00")).sort(); assert.deepEqual(nho(h.L), sua(dung.dam), at + ": các cạnh thấy của hình trục đo đúng với vật"); assert.deepEqual(nho(ke), sua(dung.manh), at + ": đường kẻ ô trên các mặt đúng với vật");
  // mũi tên “Từ trước” song song với trục y, đi từ trước ra sau
  const t = mot(texts(svg).filter((x) => x.t === "Từ trước"), at + ": chữ Từ trước"), m = mot(L.filter((l) => l.w === 1.5), at + ": mũi tên hướng nhìn"), d = [m.x2 - m.x1, m.y2 - m.y1], n_ = Math.hypot(...d); assert.ok(gan2(d[0] / n_, -C30) && gan2(d[1] / n_, -0.5) && kc([m.x1, m.y1], [t.x, t.y]) < 16, at + ": mũi tên hướng nhìn từ trước");
  const g = mot(tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points)[0]), at + ": đầu mũi tên"); assert.ok(gan2((g[0] - m.x2) / kc(g, [m.x2, m.y2]), -C30) && gan2(kc(g, [m.x2, m.y2]), 8, 0.1), at + ": đầu mũi tên cùng hướng");
  return xong(svg, at, "hình trục đo", H.filter((k) => k !== h));
};
/* Ghi kích thước (như tests/tin-congnghe10-gk2.js): đường kích thước, đường gióng nét liền mảnh; hai mũi tên ở hai đầu; đường gióng vượt quá 3; số ở giữa phía trên, số của kích
   thước đứng xoay dọc ở bên trái (Hình 8.10, tr. 51); đường gióng đi ra từ một nét của hình; cùng một tỉ lệ. Trả về { mm: số mi-li-mét của một đơn vị vẽ, kt: [{ v, ngang, a, b }] }. */
const docKichThuoc = (svg, at) => {
  const M = doan(svg).filter((l) => loaiNet(l) === "Nét liền mảnh" && !xien(l)), T = texts(svg), mui = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => { const d = diem(p.points); return d.find((q, k) => { const [u, v] = d.filter((_, j) => j !== k); return gan2(kc(u, q), kc(v, q), 0.05) && kc(u, v) < 6; }); }), la = (p, q) => gan2(p[0], q[0]) && gan2(p[1], q[1]);
  const NETHINH = doan(svg).filter(laThay).map(dau).concat(tags(svg, "rect").flatMap((r) => { const [x, y, X, Y] = [+r.x, +r.y, +r.x + +r.width, +r.y + +r.height]; return [[[x, y], [X, y]], [[X, y], [X, Y]], [[X, Y], [x, Y]], [[x, Y], [x, y]]]; }));
  const dk = M.filter((l) => dau(l).every((p) => mui.some((q) => la(p, q)))), dung = new Set(dk);
  const kt = dk.map((l) => { const ngang = gan2(l.y1, l.y2), [p, q] = dau(l), t = mot(T.filter((x) => (ngang ? x.anchor === "middle" && gan2(x.x, (p[0] + q[0]) / 2) && gan2(x.y, p[1] - 4) : x.anchor === "middle" && x.xoay && gan2(x.x, p[0] - 4) && gan2(x.y, (p[1] + q[1]) / 2))), at + ": số của đường kích thước");
    [p, q].forEach((e) => { const g = mot(M.filter((k) => !dk.includes(k) && (ngang ? gan2(k.x1, e[0]) && gan2(k.x2, e[0]) : gan2(k.y1, e[1]) && gan2(k.y2, e[1])) && kcDoan(e, ...dau(k)) < 0.05), at + ": đường gióng ở đầu đường kích thước " + t.t); const [xa, gan_] = dau(g).sort((a, b) => kc(b, e) - kc(a, e)); assert.ok(gan2(kc(gan_, e), 3), at + ": đường gióng vượt quá 3"); assert.ok(NETHINH.some((k) => kcDoan(xa, ...k) < 0.05), at + ": đường gióng đi ra từ một nét của hình: " + t.t); dung.add(g); }); return { v: val(t.t), ngang, a: p, b: q }; });
  assert.ok(kt.length && M.length === dung.size && mui.length === 2 * kt.length, at + ": không có nét mảnh, mũi tên thừa"); const mm = kt[0].v / kc(kt[0].a, kt[0].b); kt.forEach((k) => assert.ok(gan(k.v / kc(k.a, k.b), mm, 1e-4), at + ": các kích thước cùng một tỉ lệ: " + k.v)); return { mm, kt };
};
// nét cắt của hình chiếu bằng h (đơn vị s), vẽ như Hình 10.3, 10.16: nét gạch dài chấm đậm chạy suốt qua hình, hai đầu là gạch dài; mũi tên ở phía người nhìn, mũi chạm nét cắt, chỉ
// hướng chiếu từ trước ra sau; chữ A ở phía ngoài mỗi mũi tên. Trả về mặt phẳng cắt cách mặt trước của vật bao nhiêu đơn vị
const docNetCat = (svg, h, s, at) => {
  const L = doan(svg), n_ = mot(L.filter((l) => loaiNet(l) === NET_VE["vị trí mặt phẳng cắt"]), at + ": nét cắt"), dai = n_.x2 - n_.x1; assert.ok(n_.y1 === n_.y2 && n_.x1 < h.x0 - 12 && n_.x2 > h.x1 + 12 && gan2((dai - 12) % 21, 0), at + ": nét cắt chạy suốt qua hình chiếu bằng, hai đầu là gạch dài");
  const M = L.filter((k) => k.w === 1.5 && gan2(k.x1, k.x2)).sort((a, b) => a.x1 - b.x1), T = texts(svg).filter((t) => t.t === "A").sort((a, b) => a.x - b.x); assert.ok(M.length === 2 && T.length === 2, at + ": hai mũi tên, hai chữ A");
  M.forEach((m, i) => { const d = mot(tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points)).filter((p) => gan2(p[0][0], m.x1)), at + ": đầu mũi tên"); assert.ok(d[0][1] - n_.y1 >= 0 && d[0][1] - n_.y1 <= 1.05 && d[1][1] > d[0][1] && Math.max(m.y1, m.y2) > d[1][1] && (i ? m.x1 > h.x1 && m.x1 < n_.x2 : m.x1 < h.x0 && m.x1 > n_.x1), at + ": mũi tên ở phía người nhìn, chỉ ra phía sau, mũi chạm nét cắt ở ngoài hình");
    assert.ok(T[i].anchor === (i ? "start" : "end") && Math.abs(T[i].x - m.x1) < 10 && T[i].y > n_.y1 && T[i].y < n_.y1 + 26, at + ": chữ A ở phía ngoài mũi tên"); });
  const c = (h.y1 - n_.y1) / s; assert.ok(gan2(c, Math.round(c)), at + ": mặt phẳng cắt nằm trên lưới"); return Math.round(c); };
/* Hình cắt A–A và hình chiếu bằng có nét cắt của vật V. Trả về { giong: hình phía trên đúng là hình cắt (nửa vật còn lại, gạch gạch ở phần đặc trên mặt phẳng cắt), matCat: chỉ có phần
   nằm trên mặt phẳng cắt, dac: các ô đặc bị gạch gạch }. */
const nuaSau = (V, c) => ({ X: V.X, Y: V.Y - c, Z: V.Z, co: (x, y, z) => y >= 0 && V.co(x, y + c, z) });
const docHinhCat = (svg, V, at) => {
  const L = doan(svg), H = cacHinh(L.filter((l) => laThay(l) || laKhuat(l))); assert.equal(H.length, 2, at + ": hai hình"); const [tren, duoi] = H, s = (duoi.y1 - duoi.y0) / V.Y; assert.ok(laHinhChieu(duoi, V, "bằng") && gan2(tren.x0, duoi.x0) && gan2(tren.x1, duoi.x1), at + ": hình chiếu bằng đúng với vật, hai hình gióng thẳng");
  const c = docNetCat(svg, duoi, s, at); mot(texts(svg).filter((t) => t.t === "A–A" && gan2(t.x, (tren.x0 + tren.x1) / 2) && t.y < tren.y0), at + ": tên hình A–A"); const g = L.filter((l) => loaiNet(l) === "Nét liền mảnh" && xien(l)); assert.ok(g.length > 6 && g.every((l) => gan2(Math.abs(l.x2 - l.x1), Math.abs(l.y2 - l.y1)) && (l.x2 - l.x1) * (l.y2 - l.y1) < 0), at + ": đường gạch gạch nghiêng 45°, cùng chiều");
  // mỗi đường gạch gạch nằm trọn trong phần đặc; ô nào của phần đặc cũng có đường gạch gạch
  const o = (p) => [Math.floor((p[0] - tren.x0) / s), Math.floor((tren.y1 - p[1]) / s)], coGach = new Set(); g.forEach((l) => { for (let k = 0.02; k < 1; k += 0.02) { const [x, z] = o([l.x1 + k * (l.x2 - l.x1), l.y1 + k * (l.y2 - l.y1)]); assert.ok(V.co(x, c, z), at + ": gạch gạch ở chỗ không có vật liệu"); coGach.add(x + " " + z); } });
  const dac = []; for (let x = 0; x < V.X; x++) for (let z = 0; z < V.Z; z++) if (V.co(x, c, z)) dac.push(x + " " + z); assert.deepEqual([...coGach].sort(), dac.sort(), at + ": ô nào của phần đặc cũng gạch gạch");
  const hinh = donVi(tren, s), nua = chieu(nuaSau(V, c), "đứng"), mc = chieu({ X: V.X, Y: 1, Z: V.Z, co: (x, y, z) => y === 0 && V.co(x, c, z) }, "đứng"), boKhuat = (k) => Object.assign({}, k, { khuat: new Set() });
  return xong(svg, at, "hình cắt", { giong: giongHinh(hinh, boKhuat(nua)), matCat: giongHinh(hinh, boKhuat(mc)), dac: new Set(dac), c });
};
/* Hình chiếu đứng của khối hộp có lỗ trụ thẳng đứng, bốn đường có đánh số: đường dẫn đi từ số tới một chấm nằm trên đường đó. Trả về { số: { viec, net } } (viec: công dụng của đường ở
   Bảng 8.3, net: loại nét đang vẽ). */
const docNetVe = (svg, at) => {
  const L = doan(svg), r = mot(tags(svg, "rect"), at + ": đường bao"), T = texts(svg), cham = tags(svg, "circle").filter((c) => +c.r === 2), x0 = +r.x, x1 = x0 + +r.width, y0 = +r.y, y1 = y0 + +r.height; assert.ok(r.stroke === "ink" && r.fill === "none", at + ": đường bao tô ink");
  const { kt } = docKichThuoc(svg, at), trong = L.filter((l) => gan2(l.x1, l.x2) && gan2(Math.min(l.y1, l.y2), y0) && gan2(Math.max(l.y1, l.y2), y1) && l.x1 > x0 + 1 && l.x1 < x1 - 1), tam = mot(L.filter((l) => gan2(l.x1, l.x2) && Math.min(l.y1, l.y2) < y0 && Math.max(l.y1, l.y2) > y1), at + ": đường tâm");
  assert.ok(trong.length === 2 && gan2(trong[0].x1 + trong[1].x1, 2 * tam.x1) && gan2(tam.x1, (x0 + x1) / 2), at + ": hai đường thành lỗ đối xứng qua đường tâm"); assert.equal(loaiNet(trong[0]), loaiNet(trong[1]), at + ": hai thành lỗ cùng một loại nét");
  const LOAI = [["đường bao thấy", loaiNet({ stroke: r.stroke, w: +r["stroke-width"], dash: "" }), [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]]], ["đường bao khuất", loaiNet(trong[0]), trong.map(dau)], ["đường tâm", loaiNet(tam), [dau(tam)]], ["đường kích thước", "Nét liền mảnh", kt.map((k) => [k.a, k.b])]], ra = {};
  T.filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => { const d = mot(L.filter((l) => xien(l) && cham.some((c) => gan2(+c.cx, l.x2) && gan2(+c.cy, l.y2)) && Math.abs(l.y1 - (t.y - 4.5)) < 0.1 && Math.abs(l.x1 - t.x) < 5), at + ": đường dẫn của " + t.t), p = [d.x2, d.y2], k = mot(LOAI.filter((x) => x[2].some(([a, b]) => kcDoan(p, a, b) < 0.05)), at + ": đường dẫn của " + t.t + " chạm một loại đường"); ra[t.t] = { viec: k[0], net: k[1] }; });
  assert.equal(cham.length, Object.keys(ra).length, at + ": chấm nào cũng có số"); return xong(svg, at, "bản vẽ có đánh số", ra);
};
/* Sơ đồ khối có đường phản hồi: khối là hình chữ nhật (chữ bên trong), mũi tên (đoạn thẳng, đường gấp khúc) đi từ viền một khối tới viền khối khác hay tới giữa một mũi tên khác; nhãn “(k)” cạnh mũi
   tên. Trả về [{ tu, den, nhan }], den là tên khối hay “→ tên khối” khi mũi tên nhập vào đường đi tới khối đó. */
const docPhanHoi = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, chu: [] })), nhan = []; texts(svg).forEach((t) => { const h = hopChu(t), k = K.find((o) => h[0] >= o.x0 && h[2] <= o.x1 && h[1] >= o.y0 && h[3] <= o.y1); if (k) k.chu.push(t); else nhan.push(t); });
  K.forEach((k) => { assert.ok(k.chu.length, at + ": khối nào cũng có chữ"); k.ten = k.chu.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "); }); const vien = (p) => K.find((k) => p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1 && (p[0] === k.x0 || p[0] === k.x1 || p[1] === k.y0 || p[1] === k.y1));
  const D = doan(svg).map(dau).concat(tags(svg, "polyline").map((p) => diem(p.points))), tg = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points)); assert.equal(D.length, tg.length, at + ": đường nào cũng có một đầu mũi tên");
  const M = tg.map((p) => { const day = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], d = mot(D.filter((x) => kc(x[x.length - 1], day) < 0.05), at + ": đường nối vào đầu mũi tên"), tu = vien(d[0]); assert.ok(tu, at + ": mũi tên đi từ viền một khối"); return { tu: tu.ten, dinh: p[0], duong: d.concat([p[0]]), nhan: "" }; });
  M.forEach((m) => { const k = vien(m.dinh); if (k) { m.den = k.ten; return; } const n_ = mot(M.filter((o) => o !== m && vien(o.dinh) && o.duong.slice(1).some((q, i) => kcDoan(m.dinh, o.duong[i], q) < 0.05)), at + ": mũi tên nhập vào một đường"); m.den = "→ " + vien(n_.dinh).ten; });
  nhan.filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => { const h = hopChu(t), g = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2], d = M.map((m) => Math.min(...m.duong.slice(1).map((q, i) => kcDoan(g, m.duong[i], q)))), i = d.indexOf(Math.min(...d)); assert.ok(d[i] < 24 && d.every((x, j) => j === i || x > 1.5 * d[i]), at + ": nhãn đứng cạnh một mũi tên"); M[i].nhan = t.t; });
  return xong(svg, at, "sơ đồ khối", M.map(({ tu, den, nhan: k }) => ({ tu, den, nhan: k })));
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: ti1, ti2, tir (Tin học Đề 1, Đề 2, câu riêng), cn1, cn2, cnr (Công nghệ); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng, hoặc mảng 4 ý của câu đúng/sai); essay(q) kiểm tra câu tự luận. */
const luaChon = (q, chu_) => mot(q.o.filter((o) => o.toLowerCase() === String(chu_).toLowerCase()), "lựa chọn “" + chu_ + "”");
// xét từng lựa chọn: luat là các cặp [mẫu chữ, hàm trả đúng hay sai]; mỗi lựa chọn hợp đúng một mẫu, đúng một lựa chọn đúng
const xet = (q, luat) => mot(q.o.filter((o) => { const [r, f] = mot(luat.filter(([r]) => r.test(o)), "mẫu xét “" + o + "”"); return f(r.exec(o)); }), "lựa chọn đúng");
// xét bốn ý của câu đúng/sai, mỗi ý hợp đúng một mẫu
const xetY = (q, luat) => q.o.map((o) => { const [r, f] = mot(luat.filter(([r]) => r.test(o)), "mẫu xét ý “" + o + "”"); return !!f(r.exec(o)); });
// xếp các ô theo dãy bước ở bảng
const theoBuoc = (q, B) => { assert.equal(q.o.length, B.length, "đủ các bước"); return B.map((r) => mot(q.o.filter((o) => r.test(o)), "ô của bước " + r)); };
// lựa chọn là biểu thức Python: thử biểu thức với từng giá trị của biến (dsTruoc: các đoạn gán), so với giá trị cần có; đúng một lựa chọn khớp mọi lần
const thuBieuThuc = (q, dsTruoc, can) => { const v = q.o.map((o) => ({ o, r: chay(dsTruoc.map((t) => ({ ma: t + "print(bool(" + o + "))" }))) })); return mot(v.filter(({ r }) => r.every((x, i) => !x.err && x.out === (can[i] ? "True" : "False"))), "biểu thức đúng với mọi giá trị").o; };
// biểu thức lôgic viết bằng chữ (“(p OR q) AND NOT r”; NOT làm trước, có ngoặc như sách) → hàm; mọi bộ giá trị 0, 1 của các đầu vào
const CONG = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b };
const docBieuThuc = (s) => { const t = s.match(/[()]|[A-Za-z]\w*/g); let i = 0;
  const don = () => { const k = t[i++]; if (k === "NOT") { const f = don(); return (g) => 1 - f(g); } if (k === "(") { const f = bt(); assert.equal(t[i++], ")", "biểu thức thiếu ngoặc: " + s); return f; } return (g) => { assert.ok(k in g, "biểu thức có đầu vào lạ: " + k); return g[k]; }; };
  const bt = () => { let f = don(), truoc = null; while (CONG[t[i]]) { assert.ok(truoc === null || truoc === t[i], "hai phép khác nhau liền nhau thì phải có ngoặc: " + s); truoc = t[i]; const c = CONG[t[i++]], a = f, b = don(); f = (g) => c(a(g), b(g)); } return f; }; const f = bt(); assert.equal(i, t.length, "biểu thức đọc chưa hết: " + s); return f; };
const boGiaTri = (ten_) => ten_.reduce((r, t) => r.flatMap((g) => [0, 1].map((v) => Object.assign({}, g, { [t]: v }))), [{}]);
const KIEU = { str: "Xâu kí tự", int: "Số nguyên", float: "Số thực", bool: "Lôgic" };
const khoGiay = (k) => { let [a, b] = [1189, 841]; for (let i = 0; i < k; i++) [a, b] = [b, Math.floor(a / 2)]; return [a, b]; }; // khổ A0 chia đôi k lần
const nhan10 = (k) => k * 10; // một đơn vị của vật là 10 mm
const trongHinh = (c, loai) => [...c.thay].filter((k) => { const [n_, u, v] = k.split(" "); return n_ === loai && (loai === "n" ? +v > 0 && +v < c.W : +u > 0 && +u < c.U); }).map((k) => k.split(" ").slice(1).map(Number)); // đoạn thấy nằm trong khung bao
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => (q.type === "tf4" ? [...dung].map((k) => k === "Đ") : luaChon(q, dung)) })).concat([
  // ---- Tin học, Đề 1 ----
  { id: "ti1", has: "Trường chụp lại 2 048 bài thi", right: (q) => { const [n_] = so(q.q, "chụp lại # bài thi"), [t, k] = so(q.q, "Mỗi bài có # trang, ảnh mỗi trang nặng # KB"), [a, b] = so(q.q, "1 GB = # MB, 1 MB = # KB"); assert.deepEqual([a, b], [1024, 1024]); return (n_ * t * k) / a / b; } },
  { id: "ti1", has: "Bảng mã ASCII mở rộng dành 8 bit", right: (q) => { const [b] = so(q.q, "dành # bit cho mỗi kí tự"); coX(q, "chỉ dùng 7 bit", "= " + 2 ** b); return luaChon(q, vn(2 ** b)); } },
  { id: "ti1", has: "Bảng điều khiển có 8 đèn như hình", right: (q) => { const d = docDen(q.svg, "dãy đèn"), [n_] = so(q.q, "có # đèn"), [, tt] = /Bật thêm đèn thứ (hai|ba|tư|năm) tính từ trái sang/.exec(q.q), i = ["hai", "ba", "tư", "năm"].indexOf(tt) + 1; assert.ok(d.length === n_ && d[i] === 0 && /đèn ngoài cùng bên phải là hàng đơn vị/.test(q.q), "đèn sắp bật đang tắt"); d[i] = 1; coX(q, "dãy đèn là " + d.join("")); return parseInt(d.join(""), 2); } },
  { id: "ti1", has: "màu (0, 0, 255) là xanh dương", right: (q) => { const [a, b] = [...q.q.matchAll(/\((\d+), (\d+), (\d+)\)/g)].map((m) => m.slice(1).map(Number)); assert.ok(a[0] === 0 && a[1] === 0); const cung = b[0] === 0 && b[1] === 0; return xet(q, [[/^Vẫn là xanh dương nhưng (tối|sáng) hơn$/, (m) => cung && m[1] === (b[2] < a[2] ? "tối" : "sáng")], [/^Ngả (?:dần )?sang màu/, () => !cung]]); } },
  { id: "ti1", has: "Một ảnh màu rộng 3 072 điểm ảnh", right: (q) => { const [w, h, d] = so(q.q, "rộng # điểm ảnh, cao # điểm ảnh, độ sâu màu # bit"), [a, b] = so(q.q, "1 MB = # × # byte"); assert.deepEqual([a, b], [1024, 1024]); return (w * h * d) / 8 / a / b; } },
  { id: "ti1", has: "Hình vẽ mạng của một trường học", right: (q) => { const m = docMang(q.svg, "mạng của trường"), [, may, tb] = /Vy ngồi ở (máy tính \d) mở một trang web nước ngoài, thiết bị (\(\d\)) chuyển yêu cầu ra Internet/.exec(q.q);
    // thiết bị chuyển ra ngoài: nối thẳng với Internet và với thiết bị (1) của mạng trong; máy của Vy, máy khác chỉ nối vào (1)
    assert.deepEqual(m.noi(tb), ["(1)", "Internet"]); assert.ok(m.trong.includes("M" + may.slice(1)) && m.trong.filter((t) => !/^\(/.test(t)).every((t) => m.noi(t).join() === "(1)"), "các máy nối vào thiết bị (1)"); assert.deepEqual(m.noi("Internet"), [tb]); return luaChon(q, "Bộ định tuyến (router)"); } },
  { id: "ti1", has: "Bên trái là hai hình chữ nhật xếp đè lên nhau", right: (q) => { const k = docGhep(q.svg, "phép ghép hai hình"); return xet(q, [[/^(Hiệu đối xứng|Hiệu|Giao|Hợp) \((?:Exclusion|Difference|Intersection|Union)\)$/, (m) => m[1] === k]]); } },
  { id: "ti1", has: "Vẽ một vành khuyên", right: (q) => theoBuoc(q, BUOC_KHUYEN) },
  { id: "ti1", has: "Biến a trong hình được gán hai lần", right: (q) => luaChon(q, inRa(maCua(q))) },
  { id: "ti1", has: "Python tính 7 + 45 // 6 * 2 - 3 ** 2", right: (q) => +inRa("print(" + /Python tính (.+) theo đúng thứ tự ưu tiên/.exec(q.q)[1] + ")") },
  { id: "ti1", has: "dùng phép // và phép % nhiều lần", right: (q) => { const ma = maCua(q); assert.ok((ma.match(/\/\//g) || []).length >= 2 && (ma.match(/%/g) || []).length >= 2);
    // lời giải: đếm số tờ 50, 20, 5 nghìn đồng ít nhất cho đủ số tiền
    const [t] = [...ma.matchAll(/^t = (\d+)$/gm)].map((m) => +m[1]); let c = t, to = 0; [50, 20, 5].forEach((m) => { to += Math.floor(c / m); c %= m; }); assert.ok(c === 0 && to === +inRa(ma), "nghĩa của chương trình ở lời giải"); return +inRa(ma); } },
  { id: "ti1", has: "Khi chạy lệnh x = input(), bạn gõ 2026", right: (q) => { const [, ma, v] = /chạy lệnh (x = input\(\)), bạn gõ (\d+) rồi/.exec(q.q), k = /'(\w+)'/.exec(inRa(ma + "\nprint(type(x))", v))[1]; return luaChon(q, KIEU[k]); } },
  { id: "ti1", has: "Muốn kiểm tra a khác b", right: (q) => { const C = [[1, 2], [2, 2], [3, 1], [0, 0], [5, -5]]; return thuBieuThuc(q, C.map(([a, b]) => `a = ${a}\nb = ${b}\n`), C.map(([a, b]) => a !== b)); } },
  { id: "ti1", has: "nhập một số nguyên n rồi thay đổi n", right: (q) => { const ma = maCua(q), dem = ma.replace(/^( {4}n = .*)$/gm, '$1\n    print("khối")'); assert.equal((dem.match(/print\("khối"\)/g) || []).length, 2);
    return xetY(q, [[/^Nhập (\d+) thì chương trình in ra (\d+)\.$/, (m) => inRa(ma, m[1]) === m[2]], [/^Nhập (\d+) thì cả hai khối lệnh dưới if đều được chạy\.$/, (m) => (inRa(dem, m[1]).match(/khối/g) || []).length === 2]]); } },
  { id: "ti1", has: "Thư viện chỉ cho mượn thêm khi bạn đang giữ", right: (q) => { const [k] = so(q.q, "đang giữ ít hơn # cuốn"), C = tuDen(0, k + 3).flatMap((a) => tuDen(0, 4).map((b) => [a, b])); assert.ok(/ và không có cuốn nào quá hạn\. Biến giu là số cuốn đang giữ, tre là số cuốn quá hạn\./.test(q.q)); coX(q, `Viết giu <= ${k} thì người đang giữ đủ ${k} cuốn vẫn mượn thêm được`); return thuBieuThuc(q, C.map(([a, b]) => `giu = ${a}\ntre = ${b}\n`), C.map(([a, b]) => a < k && b === 0)); } },
  { id: "ti1", has: "Hiệu ảnh in 10 tấm đầu", essay: (q) => { const [k, a] = so(q.q, "in # tấm đầu với giá # nghìn đồng mỗi tấm"), [k1, b] = so(q.q, "từ tấm thứ # chỉ lấy # nghìn đồng"), [n1, n2] = so(q.q, "Với n = # và n = #"), tien = (n_) => Math.min(n_, k) * a + Math.max(0, n_ - k) * b, ma = mot(maGoiY(q.x), "chương trình gợi ý"), N = tuDen(1, 60);
    assert.ok(k1 === k + 1 && n1 < k && n2 > k, "hai giá trị thử ở hai nhánh"); kiemLenh(ma, "bài gợi ý"); [ma, `n = int(input())\nif n > ${k}:\n    t = ${k} * ${a} + (n - ${k}) * ${b}\nelse:\n    t = n * ${a}\nprint(t)`, `n = int(input())\nt = n * ${a}\nif n > ${k}:\n    t = ${k} * ${a} + (n - ${k}) * ${b}\nprint(t)`].forEach((m_) => assert.deepEqual(chayVoi(m_, N), N.map((n_) => String(tien(n_))), "chương trình đúng với mọi n (cả ba cách viết thang chấm cho điểm đủ)")); coThang(q, `n = ${n1} in ra ${tien(n1)}, n = ${n2} in ra ${tien(n2)}`, `ở mốc ${k} tấm (n <= ${k}, n > ${k}…; không dùng else mà kết quả đúng cũng được)`, `n * ${a} và ${k} * ${a} + (n - ${k}) * ${b}`, "int(input())"); coX(q, `Khi n = ${n1}: ${n1} × ${a} = ${tien(n1)}`, `= ${tien(n2)}`); } },
  // ---- Tin học, Đề 2 ----
  { id: "ti2", has: "Siêu máy tính X thực hiện 432 triệu tỉ", right: (q) => { const [x] = so(q.q, "Siêu máy tính X thực hiện # triệu tỉ phép tính mỗi giây"), [y] = so(q.q, "máy tính để bàn Y thực hiện # tỉ phép tính mỗi giây"); assert.ok(/X làm xong trong 1 giây/.test(q.q) && /số liệu tự đặt/.test(q.q)); return (x * 1e6) / y / (24 * 3600); } },
  { id: "ti2", has: "bit ngoài cùng bên trái là bit dấu", right: (q) => { const [b] = so(q.q, "bằng # bit"); return xet(q, [[/^[01]+$/, (m) => { assert.equal(m[0].length, b); return m[0][0] === "1"; }]]); } },
  { id: "ti2", has: "Thư viện đánh mã cho 1 500 cuốn sách", right: (q) => { const [n_] = so(q.q, "đánh mã cho # cuốn sách"); let b = 0; while (2 ** b < n_) b++; coX(q, "= " + vn(2 ** (b - 1)), "= " + vn(2 ** b)); return b; } },
  { id: "ti2", has: "Mệnh đề p OR q nhận giá trị Sai khi nào", right: (q) => { const B = [[0, 0], [0, 1], [1, 0], [1, 1]], sai = B.filter(([p, r]) => !(p || r)).join(";"); return xet(q, [[/^Cả hai mệnh đề đều (sai|đúng)$/, (m) => sai === (m[1] === "sai" ? "0,0" : "1,1")], [/^Chỉ ([pq]) sai, còn ([pq]) đúng$/, (m) => { assert.ok(m[1] !== m[2]); return sai === (m[1] === "p" ? "0,1" : "1,0"); }]]); } },
  { id: "ti2", has: "An và Bình cùng thu một bài hát", right: (q) => { const [a] = so(q.q, "An lấy mẫu # lần mỗi giây"), [b] = so(q.q, "Bình lấy mẫu # lần mỗi giây"); assert.ok(/Thang giá trị mẫu như nhau, đều không nén/.test(q.q) && a / b === 3); coX(q, "gấp ba lần"); return xet(q, [[/^Nghe (kém )?trung thực hơn, tệp (lớn|nhỏ) hơn$/, (m) => !m[1] === a > b && m[2] === (a > b ? "lớn" : "nhỏ")]]); } },
  { id: "ti2", has: "Siêu thị giảm giá cho khách có thẻ thành viên hoặc", right: (q) => { const B = boGiaTri(["p", "q", "r"]); assert.ok(/có giá trị Đúng khi khách được giảm giá, Sai khi khách không được giảm/.test(q.q) && /có thẻ thành viên hoặc có hoá đơn/.test(q.q) && /Riêng ngày lễ thì không giảm cho ai/.test(q.q) && /r: “hôm nay là ngày lễ”/.test(q.q)); return mot(q.o.filter((o) => { const f = docBieuThuc(o); return B.every((g) => f(g) === +((g.p || g.q) && !g.r)); }), "biểu thức đúng với mọi trường hợp"); } },
  { id: "ti2", has: 'Lệnh print("5" * 3, 5 * 3)', right: (q) => { const ma = /Lệnh (print\(.*\)) in ra gì/.exec(q.q)[1]; kiemLenh(ma, "đề bài"); return luaChon(q, inRa(ma)); } },
  { id: "ti2", has: "Hai biến x, y trong hình được tính lần lượt", right: (q) => +inRa(maCua(q)) },
  { id: "ti2", has: 'Đã chạy hai lệnh a = "12" và b = 5', right: (q) => { const [, a, b] = /hai lệnh (a = "\d+") và (b = \d+)\./.exec(q.q), truoc = a + "\n" + b + "\n", ra = (s) => { const r = chayMot(truoc + s); return r.err ? "lỗi" : r.out; };
    return xetY(q, [[/^Lệnh (print\(.*\)) in ra (.+)\.$/, (m) => { kiemLenh(m[1], "ý của câu"); return ra(m[1]) === m[2]; }], [/^Chạy tiếp lệnh (a, b = b, a) thì a là số (\d+)\.$/, (m) => ra(m[1] + "\nprint(a)\nprint(type(a))") === m[2] + "\n<class 'int'>"]]); } },
  { id: "ti2", has: "biến diem đang chứa dữ liệu kiểu gì", right: (q) => mot(q.o.filter((o) => { kiemLenh(o, "lựa chọn"); return ["8.5", '"8.5"', "8", "True"].every((v, i) => /^<class '(\w+)'>/.exec(inRa("diem = " + v + "\nprint(" + o + ")").split("\n").pop())?.[1] === ["float", "str", "int", "bool"][i] && !/None/.test(inRa("diem = " + v + "\nprint(" + o + ")"))); }), "lệnh cho biết kiểu") },
  { id: "ti2", has: 'Trong lệnh x = input("Nhập tuổi: ")', right: (q) => { const [, ma, loi] = /lệnh (x = input\("([^"]+)"\)), dòng chữ/.exec(q.q), r = inRa(ma + "\nprint(type(x), x)", "15"); assert.ok(r.startsWith(loi) && r.endsWith("<class 'str'> 15"), "lệnh in lời nhắc, x là chữ vừa gõ, chưa thành số"); return luaChon(q, "Hiện ra màn hình để nhắc người dùng gõ tuổi"); } },
  { id: "ti2", has: "x = int(input()). Bạn gõ 3.7", right: (q) => { const [, ma, v] = /lệnh (x = int\(input\(\)\))\. Bạn gõ (\S+) thì/.exec(q.q), r = chayMot(ma + "\nprint(x)", v); coX(q, "float(input())"); assert.equal(inRa("x = float(input())\nprint(x)", v), v); assert.equal(inRa('print(int("37"))'), "37"); return luaChon(q, r.err ? "Chương trình báo lỗi" : "x nhận giá trị " + r.out); } },
  { id: "ti2", has: "nhập nhiệt độ ngoài trời", right: (q) => { const ma = maCua(q); assert.ok(/là một số nguyên/.test(q.q), "đề nói rõ nhập số nguyên (gõ 25.5 thì int báo lỗi)"); return xetY(q, [[/^Nhập (\d+) thì chỉ in ra một dòng: (.+)\.$/, (m) => inRa(ma, m[1]) === m[2]], [/^Nhập (\d+) thì in ra (.+)\.$/, (m) => inRa(ma, m[1]).split("\n").includes(m[2])], [/^Nhập số nguyên nào cũng có ít nhất một dòng được in ra\.$/, () => chayVoi(ma, tuDen(-20, 60)).every((s) => s.length > 0)]]); } },
  { id: "ti2", has: "Vé xem phim giá 80 nghìn đồng", essay: (q) => { const [g] = so(q.q, "giá # nghìn đồng"), [a, b] = so(q.q, "khách dưới # tuổi hoặc trên # tuổi được giảm một nửa"), T = tuDen(0, 100), dung = T.map((t) => String(t < a || t > b ? g / 2 : g)), M_ = maGoiY(q.x); assert.equal(M_.length, 2, "hai chương trình gợi ý");
    M_.forEach((ma, i) => { kiemLenh(ma, "bài gợi ý"); assert.deepEqual(chayVoi(ma, T), dung, "chương trình " + "ab"[i] + " đúng với mọi tuổi"); }); assert.ok(/ or /.test(M_[0]) && !/ and /.test(M_[0]) && / and /.test(M_[1]) && !/ or /.test(M_[1]), "chương trình b đổi or thành and"); [`if not (tuoi >= ${a} and tuoi <= ${b}):\n    print(${g / 2})\nelse:\n    print(${g})`, `gia = ${g}\nif tuoi < ${a} or tuoi > ${b}:\n    gia = ${g / 2}\nprint(gia)`].forEach((m_) => assert.deepEqual(chayVoi("tuoi = int(input())\n" + m_, T), dung, "cách viết khác mà thang chấm cho điểm đủ")); assert.ok(/trong điều kiện có dùng or hoặc and/.test(q.q)); coThang(q, `tuoi < ${a} or tuoi > ${b}`, `tuoi >= ${a} and tuoi <= ${b}`, `(có else hay không đều được), in ra đúng ${g / 2} và ${g}`, "dùng not (…) thì không phải đổi chỗ"); coX(q, `tuổi từ ${a} đến ${b}`); } },
  // ---- Tin học, câu riêng ----
  { id: "tir", has: "đo dung lượng bằng petabyte (PB)", right: (q) => { const i = DON_VI_DL.indexOf("Petabyte (PB)"); assert.ok(q.o.every((o) => DON_VI_DL.includes(o)) && /lớn gấp 1 024 lần petabyte/.test(q.q)); coX(q, DON_VI_DL.slice(3, 8).map((d) => /\((\w+)\)/.exec(d)[1]).join(", ")); return DON_VI_DL[i + 1]; } },
  { id: "tir", has: "Trạm đo thời tiết cứ mỗi phút gửi về", right: (q) => { const [b] = so(q.q, "bản ghi dài # byte"), [k] = so(q.q, "1 KB = # byte"); assert.ok(/một ngày đêm/.test(q.q) && k === 1024); return (24 * 60 * b) / k; } },
  { id: "tir", has: "phép cộng 1 + 1 cho kết quả viết thế nào", right: (q) => luaChon(q, (1 + 1).toString(2)) },
  { id: "tir", has: "Đổi số 90 sang hệ nhị phân", right: (q) => { const [n_] = so(q.q, "Đổi số # sang hệ nhị phân"), b = n_.toString(2), sai = q.o.slice(1); coX(q, ...sai.map((o) => `ãy ${o} là số ${parseInt(o, 2)}`)); return luaChon(q, b); } },
  { id: "tir", has: "Một tệp văn bản gồm 48 dòng", right: (q) => { const [d, k] = so(q.q, "gồm # dòng, mỗi dòng # kí tự"), [b, bit] = so(q.q, "lưu bằng # byte theo bộ mã # bit"), [kb] = so(q.q, "1 KB = # byte"); assert.ok(b * 8 === bit && kb === 1024); return (d * k * b) / kb; } },
  { id: "tir", has: "Cho hai số nhị phân a = 110101 và b = 10111", right: (q) => { const [, a, b] = /a = ([01]+) và b = ([01]+)\./.exec(q.q), S = { a, b }, v = (s) => parseInt(s, 2); return xetY(q, [[/^Đổi sang hệ thập phân, ([ab]) là (\d+)\.$/, (m) => v(S[m[1]]) === +m[2]], [/^a \+ b = ([01]+)\.$/, (m) => (v(a) + v(b)).toString(2) === m[1]], [/^Viết thêm một chữ số 0 vào cuối ([ab]) thì được số gấp đôi ([ab])\.$/, (m) => v(S[m[1]] + "0") === 2 * v(S[m[2]])], [/^Trong hệ thập phân, hiệu a − b là (\d+)\.$/, (m) => v(a) - v(b) === +m[1]]]); } },
  { id: "tir", has: "Ảnh đen trắng chỉ có hai màu", right: (q) => xet(q, [[/^(\d+) bit$/, (m) => 2 ** +m[1] === 2]]) },
  { id: "tir", has: "Bảng cho giá trị của biểu thức E", right: (q) => { const [h, ...B] = docBang(q.svg, "bảng chân lí"); assert.deepEqual(h, ["p", "q", "E"]); assert.equal(new Set(B.map((r) => r[0] + r[1])).size, 4, "đủ bốn cặp giá trị"); return mot(q.o.filter((o) => { const f = docBieuThuc(o); return B.every(([p, r, e]) => f({ p: +p, q: +r }) === +e); }), "biểu thức khớp cả bảng"); } },
  { id: "tir", has: "Nghe nhạc trực tuyến ở tốc độ bit 320 Kb/s", right: (q) => { const [v, t] = so(q.q, "tốc độ bit # Kb/s liên tục # phút"), [b, k] = so(q.q, "1 byte = # bit, 1 MB = # KB"); assert.deepEqual([b, k], [8, 1024]); return ((v / b) * t * 60) / k; } },
  { id: "tir", has: "Ba hình ở bên trái đã xếp đúng chỗ", right: (q) => { const H = docThe(q.svg, "tấm thẻ"), hai = { "Hợp": "Hợp", "hợp": "Hợp", "Giao": "Giao", "Trừ": "Hiệu", "trừ": "Hiệu" }, h = (t) => { const k = "hình " + t.replace(/^hình /, ""); assert.ok(H[k], "hình “" + k + "”"); return H[k]; };
    return mot(q.o.filter((o) => { if (o === "Hợp cả ba hình trong một lần") return H.dung((x, y) => H["hình chữ nhật"](x, y) || H["hình tròn lớn"](x, y) || H["hình tròn nhỏ"](x, y));
      let m = /^(Hợp|Giao) (hình .+) với (hình .+), rồi (trừ|hợp) (hình .+)$/.exec(o) || /^(Trừ) (hình .+) khỏi (hình .+), rồi (hợp|trừ) (hình .+)$/.exec(o); assert.ok(m, "cách ghép: " + o); const [a, b] = m[1] === "Trừ" ? [h(m[3]), h(m[2])] : [h(m[2]), h(m[3])], c = h(m[5]); return H.dung((x, y) => PHEP[hai[m[4]]](PHEP[hai[m[1]]](a(x, y), b(x, y)), c(x, y))); }), "cách ghép cho đúng tấm thẻ"); } },
  { id: "tir", has: "không được dùng làm tên biến vì là từ khoá", right: (q) => { const r = chay(q.o.map((o) => ({ ma: `import keyword\nprint(keyword.iskeyword("${o}"), "${o}".isidentifier())` }))).map((x) => x.out); assert.ok(r.every((x, i) => i === 0 || x === "False True"), "các tên kia đặt được"); return mot(q.o.filter((_, i) => r[i] === "True True"), "từ khoá"); } },
  { id: "tir", has: "Chương trình trong hình báo lỗi ở dòng cuối", right: (q) => { const ma = maCua(q), r = chayMot(ma), sua = ma.replace("Rong", "rong"); assert.ok(r.err === "NameError" && r.dong === ma.split("\n").length && sua !== ma, "tên Rong chưa được gán"); coX(q, "in ra " + inRa(sua)); return luaChon(q, "Rong và rong là hai tên khác nhau"); } },
  { id: "tir", has: "Gõ một số tự nhiên vào chương trình trong hình", right: (q) => { const [k] = so(q.q, "màn hình hiện #"), N = tuDen(0, 400), r = chayVoi(maCua(q), N); return mot(N.filter((n_, i) => r[i] === String(k)), "số cho kết quả " + k); } },
  { id: "tir", has: "chữ số đầu tiên của n giống chữ số cuối cùng", right: (q) => { const [d, c] = so(q.q, "n là số nguyên từ # đến #"), N = tuDen(d, c); return thuBieuThuc(q, N.map((n_) => `n = ${n_}\n`), N.map((n_) => String(n_)[0] === String(n_)[2])); } },
  // ---- Công nghệ, Đề 1 ----
  { id: "cn1", has: "Từ quặng sắt đến một trục thép tròn", right: (q) => theoBuoc(q, BUOC_TRUC) },
  { id: "cn1", has: "đủ nhỏ để được gọi là vật liệu nano", right: (q) => xet(q, [[/^Hạt .+ (\d{1,3}(?: \d{3})*) nm$/, (m) => val(m[1]) >= 1 && val(m[1]) <= 100]]) },
  { id: "cn1", has: "Làm vỏ hộp bằng cách ép nhựa", right: (q) => { const [k, a] = so(q.q, "tốn # triệu đồng làm khuôn, sau đó mỗi vỏ hết # nghìn đồng"), [b] = so(q.q, "không cần khuôn, mỗi vỏ hết # nghìn đồng"); assert.ok(/số liệu tự đặt/.test(q.q)); return (k * 1000) / (b - a); } },
  { id: "cn1", has: "Về các phát minh trong các cuộc cách mạng công nghiệp", right: (q) => { const nam = (t) => { const k = t[0].toUpperCase() + t.slice(1), p = PHAT_MINH.find((x) => x[0] === k); assert.ok(p, "phát minh “" + k + "”"); return p[1]; };
    coX(q, ...PHAT_MINH.slice(0, 4).map((p) => "năm " + p[1])); return xetY(q, [[/^(.+) ra đời trong cuộc cách mạng công nghiệp lần (thứ \S+)\.$/, (m) => nam(m[1]) >= LAN_CM[m[2]][0] && nam(m[1]) <= LAN_CM[m[2]][1]], [/^(.+) có trước (.+)\.$/, (m) => nam(m[1]) < nam(m[2])]]); } },
  { id: "cn1", has: "một khu công nghiệp cần tuyển 800 thợ cơ khí", right: (q) => { const [n_] = so(q.q, "cần tuyển # thợ cơ khí"), [p] = so(q.q, "cần tuyển nhiều hơn #%"), [t] = so(q.q, "mỗi năm có # thợ tốt nghiệp"); assert.ok(/số liệu tự đặt/.test(q.q)); return (n_ * (100 + p)) / 100 - t; } },
  { id: "cn1", has: "khổ A2 có kích thước nào", right: (q) => { const [, k] = /khổ A(\d) có kích thước/.exec(q.q), K = [1, 3, 4].map((i) => khoGiay(i).join(" × ")); assert.deepEqual(q.o.slice(1), K, "ba kích thước kia là của khổ A1, A3, A4"); [1, 3, 4].forEach((i) => coX(q, `hổ ${khoGiay(i).join(" × ")} là A${i}`)); return luaChon(q, khoGiay(+k).join(" × ")); } },
    { id: "cn1", has: "có ghi kích thước Ø30", right: (q) => { const [d] = so(q.q, "kích thước Ø#"); return xet(q, [[/^(Đường kính|Bán kính) của đường tròn là (\d+)$/, (m) => m[1] === "Đường kính" && +m[2] === d], [/^Nắp chai cao|^Góc vát ở mép/, () => false]]); } },
  { id: "cn1", has: "có lỗ trụ xuyên từ trên xuống dưới. Một loại đường đã bị vẽ sai nét", right: (q) => { const S = docNetVe(q.svg, "bản vẽ có đánh số"), sai = Object.keys(S).filter((k) => S[k].net !== NET_VE[S[k].viec]); assert.deepEqual(Object.keys(S).sort(), [...q.o].sort()); assert.equal(S[sai[0]].viec, "đường bao khuất"); coX(q, "đường " + sai[0] + " là đường khuất", ...Object.keys(S).filter((k) => k !== sai[0]).map((k) => ({ "đường bao thấy": "Đường bao ", "đường tâm": "đường tâm ", "đường kích thước": "đường kích thước " })[S[k].viec] + k)); return luaChon(q, mot(sai, "đường vẽ sai nét")); } },
  { id: "cn1", has: "Một tờ giấy vẽ dài 420 mm đặt nằm ngang", right: (q) => { const [L] = so(q.q, "Một tờ giấy vẽ dài # mm"), [t, k] = so(q.q, "cách mép trái # mm, cách ba mép còn lại # mm"), [n_] = so(q.q, "Khung tên dài # mm nằm sát góc phải phía dưới"); assert.ok(L === khoGiay(3)[0] && t === 20 && k === 10 && n_ === 140, "khung vẽ, khung tên như Hình 8.5, 8.6"); return L - t - k - n_; } },
  { id: "cn1", has: "Cần vẽ mặt bên của cây cầu dài 45 m", right: (q) => { const [m_] = so(q.q, "cây cầu dài # m"), [g] = so(q.q, "chỗ trống cho hình vẽ dài nhất # mm"), S = q.o.map((o) => ({ o, k: +/^1 : (\d+)$/.exec(o)[1] })); assert.ok(g < khoGiay(1)[0] && S.every((s) => TI_LE.includes(s.k)), "tỉ lệ có ở Bảng 8.2"); return S.filter((s) => (m_ * 1000) / s.k <= g).sort((a, b) => a.k - b.k)[0].o; } },
  { id: "cn1", has: "Bản vẽ trong hình gửi từ một công ti Nhật Bản", right: (q) => { const T = texts(q.svg), H = Object.fromEntries(cacHinh(doan(q.svg).filter((l) => laThay(l) || laKhuat(l))).map((h) => [chuDuoi(h, T, "ba hình chiếu"), h])), d = H["Hình chiếu đứng"], b = H["Hình chiếu bằng"], c = H["Hình chiếu cạnh"]; assert.ok(d && b && c && laHinhChieu(d, VAT.bac, "đứng") && laHinhChieu(b, VAT.bac, "bằng") && laHinhChieu(c, VAT.bac, "cạnh"), "ba hình đúng là ba hình chiếu của một vật"); assert.ok(gan2(b.x0, d.x0) && gan2(c.y1, d.y1), "các hình gióng thẳng"); xong(q.svg, "ba hình chiếu", "hình chiếu");
    const tren = b.y1 < d.y0, trai = c.x1 < d.x0; assert.equal(tren, trai, "hai hình đặt theo cùng một phương pháp"); const pp = tren ? "ba" : "nhất";
    return xet(q, [[/^Góc thứ (ba|nhất), vì hình chiếu bằng nằm phía trên hình chiếu đứng$/, (m) => m[1] === pp && tren], [/^Góc thứ (ba|nhất), vì (?:hình chiếu đứng lớn hơn hình chiếu cạnh|hình chiếu nào cũng có ghi tên)$/, () => false]]); } },
  { id: "cn1", has: "Nhìn vật thể theo mũi tên “Từ trước”", right: (q) => { const T = texts(q.svg), V = VAT.L, H = docTrucDo(q.svg, V, "khối chữ L").map((h) => ({ h, so: chuDuoi(h, T, "hình để chọn") })), la = (W, h) => H.filter((k) => laHinhChieu(k.h, W, h)).map((k) => k.so); assert.deepEqual(H.map((k) => k.so), ["(1)", "(2)", "(3)", "(4)"]); assert.equal(new Set(H.map((k) => (k.h.y1 - k.h.y0) / 4)).size, 1, "bốn hình cùng tỉ lệ");
    assert.deepEqual([la(guong(V, "x"), "đứng"), la(V, "bằng"), la(V, "cạnh")], [["(1)"], ["(2)"], ["(4)"]], "lời giải nói đúng về ba hình kia"); coX(q, "Hình (1) bị lật ngược trái phải", "hình (2) là hình nhìn từ trên xuống", "hình (4) là hình nhìn từ trái sang"); return luaChon(q, mot(la(V, "đứng"), "hình chiếu đứng")); } },
  { id: "cn1", has: "Hình vẽ hình A–A và hình chiếu bằng có nét cắt", right: (q) => { const V = VAT.lo, k = docHinhCat(q.svg, V, "hình cắt A–A"); assert.ok(k.giong !== k.matCat, "hình A–A là hình cắt hay mặt cắt");
    const thong = tuDen(0, V.X - 1).some((x) => tuDen(0, V.Z - 1).every((z) => !V.co(x, k.c, z))), rong = (z) => tuDen(0, V.X - 1).filter((x) => !V.co(x, k.c, z)).length; assert.ok(rong(V.Z - 1) > rong(0)); coX(q, "trên rộng dưới hẹp");
    return xetY(q, [[/^Phần gạch gạch là chỗ mặt phẳng cắt đi qua vật liệu\.$/, () => k.dac.size > 0], [/^Lỗ ở giữa thông từ mặt trên xuống mặt dưới\.$/, () => thong], [/^Hình A–A là mặt cắt chứ không phải hình cắt\.$/, () => k.matCat && !k.giong], [/^Hai mũi tên ở nét cắt cho biết hướng chiếu\.$/, () => true]]); } },
  { id: "cn1", has: "vẽ ra giấy ba hình chiếu vuông góc của vật thể theo phương pháp chiếu góc thứ nhất", essay: (q) => { const V = VAT.khuyet; assert.equal(docTrucDo(q.svg, V, "khối khuyết").length, 0); assert.ok(/Mỗi ô vuông trên mặt vật thể trong hình có cạnh 10 mm/.test(q.q)); const D = chieu(V, "đứng"), B = chieu(V, "bằng"), C = chieu(V, "cạnh"), r = q.rubric.map((x) => x.c);
    assert.ok(/hình chiếu bằng ở dưới hình chiếu đứng, hình chiếu cạnh ở bên phải hình chiếu đứng/.test(r[0]), "chỗ đặt theo góc thứ nhất");
    // hình chiếu đứng: khung W × H; các đoạn thấy bên trong: hai đoạn ngang ở độ cao h (mỗi bên dài a), hai đoạn đứng từ đáy lên
    const [w, h] = so(r[1], "hình chữ nhật # × #"), [cao, ben] = so(r[1], "hai đoạn ngang ở độ cao # (mỗi bên dài #)"); assert.deepEqual([w, h], [D.U, D.W].map(nhan10)); assert.deepEqual(trongHinh(D, "n"), [...tuDen(0, ben / 10 - 1), ...tuDen(D.U - ben / 10, D.U - 1)].map((u) => [u, cao / 10]), "hai đoạn ngang"); assert.deepEqual(trongHinh(D, "d").map(String).sort(), [ben / 10, D.U - ben / 10].flatMap((u) => tuDen(0, cao / 10 - 1).map((v) => u + "," + v)).sort(), "hai đoạn đứng"); assert.equal(D.khuat.size, 0);
    // hình chiếu bằng: khuyết một hình chữ nhật k1 × k2 ở giữa cạnh dưới, một đường ngang suốt chiều dài
    const [bw, bs, k1, k2] = so(r[2], "dài #, rộng #, ở giữa cạnh phía dưới khuyết một hình chữ nhật # × #"), [cach] = so(r[2], "cách cạnh trên #"), coO = (u, v) => tuDen(0, V.Z - 1).some((z) => V.co(u, v, z)), trong_ = []; for (let u = 0; u < B.U; u++) for (let v = 0; v < B.W; v++) if (!coO(u, v)) trong_.push(u + "," + v); assert.ok(bw === B.U * 10 && bs === B.W * 10 && trong_.length === (k1 * k2) / 100); assert.deepEqual(trong_, tuDen((bw - k1) / 20, (bw + k1) / 20 - 1).flatMap((u) => tuDen(0, k2 / 10 - 1).map((v) => u + "," + v)), "chỗ khuyết ở giữa cạnh dưới"); assert.ok(tuDen(0, B.U - 1).every((u) => B.thay.has(`n ${u} ${B.W - cach / 10}`)) && B.khuat.size === 0, "đường ngang suốt chiều dài");
    // hình chiếu cạnh: chữ L, bên trái (phía sau của vật) cao, bên phải thấp; một nét đứt đứng ở chỗ khuyết
    const [ct, cp, cd, cm] = so(r[3], "cao # ở bên trái và cao # ở bên phải; có một nét đứt thẳng đứng cao #, từ đáy lên, cách mép trái #"), caoCot = tuDen(0, C.U - 1).map((u) => Math.max(...tuDen(0, V.X - 1).flatMap((x) => tuDen(0, V.Z - 1).filter((z) => V.co(x, V.Y - 1 - u, z)).map((z) => z + 1)))); assert.deepEqual(caoCot.map(nhan10), caoCot.map((_, u) => (u < C.U / 2 ? ct : cp)), "hai phần của hình chiếu cạnh"); assert.deepEqual([...C.khuat].sort(), tuDen(0, cd / 10 - 1).map((v) => `d ${cm / 10} ${v}`), "một nét đứt đứng");
    coX(q, `dài ${w} mm, cao ${h} mm`, `dài ${bw} mm, rộng ${bs} mm`, `một hình chữ nhật ${k1} mm × ${k2} mm`, `bên trái cao ${ct} mm, bên phải cao ${cp} mm`, `một nét đứt thẳng đứng cao ${cd} mm, cách mép trái ${cm} mm`); } },
  // ---- Công nghệ, Đề 2 ----
  { id: "cn2", has: "Đưa 500 kg thóc vào máy xát A", right: (q) => { const [a, ga] = so(q.q, "Đưa # kg thóc vào máy xát A thì được # kg gạo"), [b, gb] = so(q.q, "đưa # kg thóc vào máy xát B thì được # kg gạo"), [t] = so(q.q, "Xát # tấn thóc"); return Math.round(Math.abs((gb * 1000 * t) / b - (ga * 1000 * t) / a) * 1e6) / 1e6; } },
  { id: "cn2", has: "Phôi thép dày 36 mm", right: (q) => { const [h, l] = so(q.q, "Phôi thép dày # mm, dài # m"), [h2] = so(q.q, "cán nóng còn dày # mm"); assert.ok(/bề rộng và thể tích của phôi không đổi/.test(q.q)); return (h * l) / h2; } },
  { id: "cn2", has: "Bảng so sánh hai loại ắc quy", right: (q) => { const C = theoCot(docBang(q.svg, "bảng ắc quy")), g = (l, k) => val(C[l][k]), khac = (l) => (l === "A" ? "B" : "A"), GIA = "Giá (triệu đồng)", LAN = "Số lần sạc được", KL = "Khối lượng (kg)", TG = "Thời gian sạc (giờ)"; assert.ok(/số liệu tự đặt/.test(q.q)); coX(q, `4,2 − 1,8 = ${vn(g("B", GIA) - g("A", GIA))}`);
    // giá, khối lượng, thời gian sạc: càng nhỏ càng tốt; số lần sạc: càng lớn càng tốt
    const tot = (l, k) => (k === LAN ? g(l, k) > g(khac(l), k) : g(l, k) < g(khac(l), k)), moiLan = (l) => g(l, GIA) / g(l, LAN);
    return xetY(q, [[/^Xét số tiền bỏ ra lúc mua thì loại ([AB]) có lợi hơn\.$/, (m) => tot(m[1], GIA)], [/^Lấy giá mua chia cho số lần sạc được thì loại ([AB]) rẻ hơn\.$/, (m) => moiLan(m[1]) < moiLan(khac(m[1]))], [/^Người hay phải xách ắc quy lên gác nên chọn loại ([AB])\.$/, (m) => tot(m[1], KL)], [/^Cả bốn tiêu chí trong bảng đều cho thấy loại ([AB]) tốt hơn\.$/, (m) => [GIA, LAN, KL, TG].every((k) => tot(m[1], k))]]); } },
  { id: "cn2", has: "Hình chiếu đứng của một chi tiết vẽ theo tỉ lệ 1 : 2", right: (q) => { const [k] = so(q.q, "tỉ lệ 1 : #"); return xetY(q, [[/^Số \d+ có đơn vị là (.+)\.$/, (m) => m[1] === "mi-li-mét"], [/^Đo trên giấy, cạnh ghi số (\d+) dài (\d+) mm\.$/, (m) => { assert.ok(q.q.includes(" " + m[1] + ",")); return +m[1] / k === +m[2]; }], [/^R(\d+) chỉ một cung tròn có đường kính (\d+) mm\.$/, (m) => 2 * m[1] === +m[2]], [/^Đã ghi Ø\d+ ở hình chiếu đứng thì không ghi lại ở hình chiếu khác\.$/, () => true]]); } },
  { id: "cn2", has: "Lớp cần 70 tờ giấy khổ A4", right: (q) => { const [n_] = so(q.q, "Lớp cần # tờ giấy khổ A4"), [, a] = /mua giấy khổ A(\d) rồi cắt dần thành A4/.exec(q.q), mt = 2 ** (4 - +a); assert.deepEqual(khoGiay(4), [297, 210]); coX(q, `= ${mt} (tờ A4)`); return Math.ceil(n_ / mt); } },
  { id: "cn2", has: "Nét đậm của bản vẽ này rộng 0,5 mm", right: (q) => { const [d] = so(q.q, "Nét đậm của bản vẽ này rộng # mm"), [, g, k] = /mỗi gạch dài (\d+)d, khe giữa hai gạch là (\d+)d, với d là bề rộng nét đậm/.exec(q.q), [L] = so(q.q, "Một đường vẽ bằng nét đứt dài # mm, có gạch ở cả hai đầu"), n_ = (L + k * d) / ((+g + +k) * d); assert.ok(+g === 12 && +k === 3 && Number.isInteger(n_), "gạch 12d, khe 3d như Bảng 8.3; vừa đủ gạch"); return n_; } },
  { id: "cn2", has: "Ở hình cắt cục bộ, chỗ được cắt ra ngăn với phần còn lại", right: (q) => { assert.ok(q.o.every((o) => Object.values(NET_VE).includes(o))); return NET_VE["đường giới hạn hình"]; } },
  { id: "cn2", has: "Hình chiếu cạnh của vật nằm vừa khít trong hình chữ nhật nào", right: (q) => { const { mm } = docKichThuoc(q.svg, "giá góc"), H = cacHinh(doan(q.svg).filter((l) => laThay(l) || laKhuat(l))); assert.equal(H.length, 2); const [d, b] = H; xong(q.svg, "giá góc", "hình chiếu"); assert.ok(laHinhChieu(d, VAT.goc, "đứng") && laHinhChieu(b, VAT.goc, "bằng") && gan2(d.x0, b.x0) && b.y0 > d.y1, "hai hình chiếu của một vật, đặt theo góc thứ nhất"); const c = chieu(VAT.goc, "cạnh"), R_ = [Math.round((b.y1 - b.y0) * mm), Math.round((d.y1 - d.y0) * mm)]; assert.deepEqual(R_, [c.U, c.W].map(nhan10)); return luaChon(q, `Rộng ${R_[0]}, cao ${R_[1]}`); } },
  { id: "cn2", has: "Quân vẽ ba hình chiếu của một giá đỡ", right: (q) => theoBuoc(q, BUOC_VE) },
  { id: "cn2", has: "có một rãnh chạy suốt chiều dài ở mặt trên", right: (q) => { const V = VAT.ranh; assert.equal(docTrucDo(q.svg, V, "khối có rãnh").length, 0); assert.ok(/kẻ ô vuông cạnh 10 mm/.test(q.q)); const D = chieu(V, "đứng"), B = chieu(V, "bằng"), day = tuDen(0, V.Z - 1).find((z) => !V.co(0, 1, z)), cotR = tuDen(0, V.Y - 1).filter((y) => !V.co(0, y, V.Z - 1)), cao = tuDen(0, V.Y - 1).map((y) => tuDen(0, V.Z - 1).filter((z) => V.co(0, y, z)).length);
    return xetY(q, [[/^Hình chiếu cạnh \(nhìn từ trái\) có dạng chữ U\.$/, () => cao[0] === V.Z && cao[V.Y - 1] === V.Z && Math.min(...cao) > 0 && Math.min(...cao) < V.Z && cotR.length > 0], [/^Trên hình chiếu đứng, đáy rãnh được vẽ bằng nét liền đậm\.$/, () => { const co = tuDen(0, D.U - 1).every((u) => D.thay.has(`n ${u} ${day}`)); assert.ok(co || tuDen(0, D.U - 1).every((u) => D.khuat.has(`n ${u} ${day}`))); return co; }],
      [/^Hình chiếu bằng có hai đường liền đậm nằm bên trong đường bao\.$/, () => new Set(trongHinh(B, "n").map((k) => k[1])).size === 2 && trongHinh(B, "n").length === 2 * B.U && !trongHinh(B, "d").length], [/^Rãnh rộng (\d+) mm và sâu (\d+) mm\.$/, (m) => +m[1] === cotR.length * 10 && +m[2] === (V.Z - day) * 10]]); } },
  { id: "cn2", has: "hình chiếu bằng của một tấm đế", essay: (q) => { const V = VAT.de, L = doan(q.svg), H = cacHinh(L.filter((l) => laThay(l) || laKhuat(l))), T = "tấm đế"; assert.equal(H.length, 2); const [d, b] = H, s = (d.y1 - d.y0) / V.Z; assert.ok(laHinhChieu(d, V, "đứng") && laHinhChieu(b, V, "bằng") && gan2(d.x0, b.x0), "hai hình chiếu của tấm đế"); const lu = L.filter((l) => (l.stroke === "muted" && l.w === 0.75) || l.dash), kh = (h) => tuDen(0, Math.round((h.x1 - h.x0) / s)).every((i) => lu.some((l) => gan2(l.x1, h.x0 + i * s) && gan2(l.x2, l.x1) && l.y1 <= h.y0 + 0.03 && l.y2 >= h.y1 - 0.03)) && tuDen(0, Math.round((h.y1 - h.y0) / s)).every((i) => lu.some((l) => gan2(l.y1, h.y0 + i * s) && gan2(l.y2, l.y1) && l.x1 <= h.x0 + 0.03 && l.x2 >= h.x1 - 0.03)); // lưới: chỗ trùng nét khuất, đường tâm, nét cắt thì chỉ có nét đó assert.ok(kh(d) && kh(b) && /mỗi ô lưới ứng với 10 mm/.test(q.q), "lưới ô đúng một đơn vị");
    const tam = mot(L.filter((l) => loaiNet(l) === NET_VE["đường tâm"]), "đường tâm"), c = docNetCat(q.svg, b, s, T); assert.ok(gan2(tam.x1, (d.x0 + d.x1) / 2) && c === V.Y / 2, "đường tâm, mặt phẳng cắt đi qua giữa"); xong(q.svg, T, "hình chiếu");
    // phần đặc, phần trống trên mặt phẳng cắt; hình cắt = nửa vật phía sau
    const hang = (z) => tuDen(0, V.X - 1).filter((x) => V.co(x, 0, z)).length * 10, lo_ = tuDen(0, V.X - 1).filter((x) => tuDen(0, V.Z - 1).every((z) => !V.co(x, c, z)) && V.co(x, 0, 0)), N = chieu(nuaSau(V, c), "đứng"), tren = tuDen(0, V.Z - 1).filter((z) => hang(z) === hang(V.Z - 1)).length * 10, duoi = tuDen(0, V.Z - 1).filter((z) => hang(z) === hang(0)).length * 10;
    const [w1, h1, w2, h2] = so(q.rubric[0].c, "liền cả ở mép trên và mép dưới của lỗ: đáy dài #, cao #; phần trên ở giữa dài #, cao thêm #"), [lr] = so(q.rubric[1].c, "Lỗ ở giữa, bề ngang # mm"); assert.deepEqual([w1, h1, w2, h2, lr], [hang(0), duoi, hang(V.Z - 1), tren, lo_.length * 10]); coX(q, `đáy dài ${w1} mm, cao ${h1} mm; phần trên ở giữa dài ${w2} mm, cao thêm ${h2} mm. Lỗ ở chính giữa, bề ngang ${lr} mm`);
    // hai thành lỗ thành nét thấy; mép trên, mép dưới của lỗ có đoạn ngang của thành phía sau; không còn đoạn nào khác bên trong
    assert.ok([lo_[0], lo_[lo_.length - 1] + 1].every((u) => tuDen(0, V.Z - 1).every((v) => N.thay.has(`d ${u} ${v}`))) && lo_.every((u) => N.thay.has(`n ${u} 0`) && N.thay.has(`n ${u} ${V.Z}`)), "hình cắt của tấm đế"); coX(q, "Mép trên và mép dưới của lỗ có một đoạn ngang nối hai bên", "chỉ có hai phần gạch gạch hai bên lỗ"); coThang(q, "Chỉ vẽ hai phần đặc hai bên lỗ", "hình cắt có thêm phần vật nằm sau mặt phẳng cắt"); } },
  // ---- Công nghệ, câu riêng ----
  { id: "cnr", has: "Hình vẽ sơ đồ khối của hệ thống tự động bơm nước", right: (q) => { const M_ = docPhanHoi(q.svg, "sơ đồ bơm nước"), xl = "Bộ điều khiển, máy bơm", ra = "Nước trong bể", do_ = "Phao đo mức"; assert.deepEqual(M_.map((m) => `${m.nhan}${m.tu} > ${m.den}`).sort(), [`(1)${do_} > → ${xl}`, `Mức nước cần giữ > ${xl}`, `${ra} > ${do_}`, `${xl} > ${ra}`].sort(), "đường (1) đưa số đo ở đầu ra về trước bộ phận xử lí"); return luaChon(q, "Máy bơm không biết bể đã đầy nên nước tràn ra ngoài"); } },
  { id: "cnr", has: "Trước đây 12 công nhân đóng được 960 thùng", right: (q) => { const [n1, t1] = so(q.q, "Trước đây # công nhân đóng được # thùng hàng mỗi ca"), [n2, t2] = so(q.q, "# người trông máy đóng được # thùng mỗi ca"); return t2 / n2 / (t1 / n1); } },
  { id: "cnr", has: "Làm một chiếc khuôn bánh bằng kim loại", right: (q) => theoBuoc(q, BUOC_CNC) },
  { id: "cnr", has: "Một mái nhà gắn 12 tấm pin mặt trời", right: (q) => { const [n_, p] = so(q.q, "gắn # tấm pin mặt trời loại # kW"), [t] = so(q.q, "chạy hết công suất trong # giờ"), [d] = so(q.q, "dùng # kWh mỗi ngày"), [k] = so(q.q, "Sau # ngày"); assert.ok(/số liệu tự đặt/.test(q.q) && n_ * p * t > d); return (n_ * p * t - d) * k; } },
  { id: "cnr", has: "Ba hình chiếu của một vật thể được ghi kích thước theo tiêu chuẩn", right: (q) => { const { mm } = docKichThuoc(q.svg, "ba hình chiếu có kích thước"), V = VAT.khoi, H = cacHinh(doan(q.svg).filter((l) => laThay(l) || laKhuat(l))); assert.equal(H.length, 3); const [d, c, b] = H; xong(q.svg, "ba hình chiếu có kích thước", "hình chiếu"); assert.ok(laHinhChieu(d, V, "đứng") && laHinhChieu(c, V, "cạnh") && laHinhChieu(b, V, "bằng") && c.x0 > d.x1 && b.y0 > d.y1, "ba hình chiếu của một vật, đặt theo góc thứ nhất"); const k = ((d.y1 - d.y0) / V.Z) * mm; assert.ok(gan(k, 10, 1e-6), "một đơn vị là 10 mm: " + k);
    let n_ = 0; for (let x = 0; x < V.X; x++) for (let y = 0; y < V.Y; y++) for (let z = 0; z < V.Z; z++) if (V.co(x, y, z)) n_++; return (n_ * 10 ** 3) / 1000; } },
  { id: "cnr", has: "Hai hình phía trên là hai hình chiếu của một vật thể", right: (q) => { const T = texts(q.svg), V = VAT.tuong, H = cacHinh(doan(q.svg).filter((l) => laThay(l) || laKhuat(l))), cho = H.filter((h) => /^Hình chiếu/.test(chuDuoi(h, T, "hình"))), ds = H.filter((h) => !cho.includes(h)); assert.ok(cho.length === 2 && ds.length === 4); const [d, b] = cho; assert.deepEqual([d, b].map((h) => chuDuoi(h, T, "hình")), ["Hình chiếu đứng", "Hình chiếu bằng"]); assert.ok(laHinhChieu(d, V, "đứng") && laHinhChieu(b, V, "bằng") && b.y0 > d.y1 && ds.every((h) => gan2(h.y1 - h.y0, d.y1 - d.y0)), "hai hình chiếu đã cho; bốn hình để chọn cùng tỉ lệ"); coX(q, "Hình (1) là hình nhìn từ phải sang"); assert.ok(laHinhChieu(ds[0], guong(V, "y"), "cạnh") && chuDuoi(ds[0], T, "hình") === "(1)", "hình (1) là hình nhìn từ phải sang"); xong(q.svg, "tìm hình chiếu cạnh", "hình chiếu");
    // dựng vật từ từng hình cho chọn: hình là mặt nhìn từ trái, kéo dài suốt bề rộng; vật nào có hình chiếu đứng, hình chiếu bằng đúng như đã cho thì hình đó là hình chiếu cạnh
    const sd = (d.y1 - d.y0) / V.Z, cd = donVi(d, sd), cb = donVi(b, sd); return luaChon(q, mot(ds.filter((h) => { const s = (h.y1 - h.y0) / V.Z, c = donVi(h, s), oTrong = (u, v) => { let k = 0; for (let i = 0; i <= u; i++) if (c.thay.has(`d ${i} ${v}`)) k++; return k % 2 === 1; }, W = { X: V.X, Y: c.U, Z: c.W, co: (x, y, z) => x >= 0 && x < V.X && y >= 0 && y < c.U && z >= 0 && z < c.W && oTrong(c.U - 1 - y, z) }; assert.ok(giongHinh(chieu(W, "cạnh"), c), "hình cho chọn là một hình chiếu cạnh"); return giongHinh(chieu(W, "đứng"), cd) && giongHinh(chieu(W, "bằng"), cb); }), "hình cho đúng hai hình chiếu đã cho") && chuDuoi(ds.find((h) => laHinhChieu(h, V, "cạnh")), T, "hình chiếu cạnh")); } }
]);

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src); assert.ok(!daKiem.has(q), "câu đã có mục kiểm tra khác");
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      const y = [...q.q.matchAll(/^([a-d])\) /gm)].map((x) => x[1]); assert.ok(!/^\s*(?:bài )?gợi ý/i.test(q.x), "app đã ghi “Gợi ý:” trước lời giải câu tự luận, lời giải không mở đầu bằng chữ đó"); assert.ok(y.every((k) => new RegExp("^" + k + "\\) ", "m").test(q.x) && q.rubric.some((r) => r.c.startsWith(k + ") "))) && (!y.length || q.rubric.every((r) => y.includes(r.c[0]) && r.c[1] === ")")), "bài gợi ý, thang chấm đủ các ý " + y);
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 4).join("\n")); }
  daKiem.add(q); n++;
});
// câu nào cũng phải được tính lại, đọc lại hay đối chiếu với bảng ở trên
MON.forEach((m) => m.kho.forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); }, tt = "thử", nem = (f, r) => assert.throws(f, r);
  const doiNhan = (s, a, b) => doi(doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<"), ">§<", ">" + b + "<");
  const den = hinh("Bảng điều khiển có 8 đèn"), mg = hinh("Hình vẽ mạng của một trường học"), gh = hinh("Bên trái là hai hình chữ nhật"), th = hinh("Ba hình ở bên trái đã xếp"), ma = hinh("nhập một số nguyên n rồi thay đổi n"), E = hinh("Bảng cho giá trị của biểu thức E");
  assert.deepEqual(docDen(doi(den, 'fill="acc" fill-opacity="0.6"', 'fill="surface"'), tt), [0, 0, 0, 0, 0, 1, 1, 0]); nem(() => docDen(doi(den, 'cx="62"', 'cx="66"'), tt), /đều nhau/);
  assert.deepEqual(docMang(doiNhan(mg, "(1)", "(2)"), tt).noi("(1)"), ["(2)", "Internet"]); nem(() => docMang(doi(mg, 'x2="232" y2="109"', 'x2="226" y2="109"'), tt), /đầu dây chạm viền/);
  { const P = [...gh.matchAll(/<polygon points="[^"]*" fill="acc-soft"[^>]*>/g)].map((x) => x[0]); assert.equal(P.length, 2); assert.equal(docGhep(gh.replace(P[1], ""), tt), "Hiệu"); nem(() => docGhep(gh.replace(P[0], ""), tt), /phép ghép khớp hình/); }
  { const lo_ = mot([...th.matchAll(/<circle [^>]*fill="surface"[^>]*>/g)].map((x) => x[0]), "lỗ"), H = docThe(th.replace(lo_, lo_.replace('cx="', 'cx="4')), tt); assert.ok(!H.dung((x, y) => (H["hình chữ nhật"](x, y) || H["hình tròn lớn"](x, y)) && !H["hình tròn nhỏ"](x, y)) && H.dung((x, y) => H["hình chữ nhật"](x, y) || H["hình tròn lớn"](x, y)), "lỗ lệch chỗ thì tấm thẻ là phép hợp"); }
  nem(() => docKhungPy(doi(ma, '<text x="28" y="66"', '<text x="12" y="66"'), tt), /lùi thêm một bậc/); nem(() => docKhungPy(doi(ma, ">if n &gt; 10:<", ">if n &gt; 10<"), tt), /không lùi thêm|viết sai/); nem(() => kiemLenh("for i in range(3):\n    print(i)", tt), /chưa dạy|chỉ dùng/); nem(() => kiemLenh("print(len(\"ab\"))", tt), /chưa dạy/);
  assert.equal(docBang(doi(E, ">0<", ">1<"), tt)[1][2], "1"); nem(() => docBang(doi(E, 'x1="1" y1="27"', 'x1="1" y1="30"'), tt), /kẻ hết|đều nhau|vừa ô/);
  nem(() => docBieuThuc("(p AND q")({ p: 1, q: 1 }), /thiếu ngoặc/); nem(() => docBieuThuc("p OR q AND r"), /phải có ngoặc/); assert.equal(docBieuThuc("NOT p AND q")({ p: 0, q: 0 }), 0);
  assert.equal(chayMot("x = 1\nprint(y)").dong, 2); assert.equal(chayMot("if True\n    print(1)").err, "SyntaxError"); assert.equal(inRa("a = input()\nprint(int(a) + 1)", 4), "5");
  // hình chiếu: vật khác thì không khớp; bỏ một nét, thêm một nét thì không khớp
  const td = hinh("có một rãnh chạy suốt chiều dài"), ct = hinh("Hình vẽ hình A–A và hình chiếu bằng"), c1 = hinh("Nhìn vật thể theo mũi tên"), ne = hinh("Một loại đường đã bị vẽ sai nét"), gc = hinh("nằm vừa khít trong hình chữ nhật nào"), ph = hinh("Hình vẽ sơ đồ khối của hệ thống tự động");
  nem(() => docTrucDo(td, VAT.khuyet, tt), /dài số nguyên đơn vị/); nem(() => docTrucDo(td, vat([[0, 6, 0, 4, 0, 3]], [[0, 6, 0, 2, 2, 3]]), tt), /đúng với vật/); { const dam = [...td.matchAll(/<line [^>]*stroke-width="2"\/>/g)].map((x) => x[0]), kd = (l) => { const a = attrs(l); return kc([+a.x1, +a.y1], [+a.x2, +a.y2]); }, ngan = dam.sort((a, b) => kd(a) - kd(b))[0]; nem(() => docTrucDo(td.replace(ngan, ""), VAT.ranh, tt), /cạnh thấy|hình trục đo/); }
  nem(() => docTrucDo(c1.replace(/<line [^>]*stroke="muted"[^>]*>/, ""), VAT.L, tt), /kẻ ô/); nem(() => docHinhCat(ct, VAT.de, tt), /đúng với vật/); { const g = [...ct.matchAll(/<line [^>]*stroke-width="1"\/>/g)].map((x) => x[0]); assert.ok(g.length > 10); const xa = g.find((l) => { const a = attrs(l); return Math.abs(+a.x1 - +a.x2) > 6; }); nem(() => docHinhCat(ct.replace(xa, xa.replace(/x1="([\d.]+)"/, (_, v) => `x1="${+v + 60}"`).replace(/x2="([\d.]+)"/, (_, v) => `x2="${+v + 60}"`)), VAT.lo, tt), /gạch gạch/); }
  assert.ok(!laHinhChieu(cacHinh(doan(gc).filter(laThay))[0], guong(VAT.goc, "x"), "đứng")); nem(() => docKichThuoc(doi(gc, ">50<", ">60<"), tt), /cùng một tỉ lệ/); nem(() => docKichThuoc(doi(gc, ">30<", ">3x<"), tt), /số của đường kích thước|không đọc được/);
  { const k = [...ne.matchAll(/<line [^>]*stroke-width="2"\/>/g)].map((x) => x[0]); assert.equal(k.length, 2); const dung_ = k.reduce((s, l) => s.replace(l, l.replace('stroke-width="2"', 'stroke-width="1" stroke-dasharray="5 3"')), ne), S = docNetVe(dung_, tt); assert.ok(Object.values(S).every((x) => x.net === NET_VE[x.viec]), "sửa thành nét đứt thì mọi đường đúng nét"); }
  { const M_ = docPhanHoi(doiNhan(ph, "Phao đo mức", "Nước"), tt); assert.ok(M_.some((m) => m.nhan === "(1)" && m.tu !== "Phao đo mức")); nem(() => docPhanHoi(doi(ph, "94,148 94,64", "94,148 94,70"), tt), /đường nối vào đầu mũi tên/); }
  // hai cách tính cạnh: hình chiếu từ các cạnh của vật trùng với chỗ đổi độ sâu khi nhìn từng cột
  Object.values(VAT).forEach((V) => Object.keys(HUONG).forEach((h) => { const [U, W, D, o] = HUONG[h](V), c = chieu(V, h), sau = (u, v) => { if (u < 0 || v < 0 || u >= U || v >= W) return -1; for (let d = 0; d < D; d++) if (o(u, v, d)) return d; return -1; }, S = []; for (let u = 0; u <= U; u++) for (let v = 0; v <= W; v++) { if (v < W && sau(u - 1, v) !== sau(u, v)) S.push(`d ${u} ${v}`); if (u < U && sau(u, v - 1) !== sau(u, v)) S.push(`n ${u} ${v}`); } assert.deepEqual([...c.thay].sort(), S.sort()); }));
}
/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − × : / ( ) % thì tính lại: “=” phải đúng, “≈” đúng đến chữ số cuối đã
   viết. Căn bậc hai, bình phương không tính ở đây, câu đó đã tính lại ở CHECKS. */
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
const boDonVi = (s) => s.replace(/ \((?:nghìn đồng|triệu đồng|kWh|kW|KB|MB|GB|byte|kí tự|lần|giây|phút|giờ|ngày|mm|mm²|mm³|m|kg|thợ|thùng|lớp|vỏ|gạch|tờ A4)\)/g, "").replace(/\u00a0/g, " ");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 60, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// chỗ viết liền hay có dấu chấm đúng cách: số nhị phân, số gõ vào chương trình Python, số điện thoại, tên gọi “Công nghiệp 4.0”
const VIET_LIEN = [[/\b[01]{4,}\b/g, /nhị phân|bit dấu|đèn/], [/(?<=gõ )2026|"2026"/g, /x = input\(\)/], [/(?<=gõ )3\.7|(?<=trị )3\.7|"3\.7"/g, /int\(input\(\)\)/], [/0912…/g, /số điện thoại/], [/Công nghiệp 4\.0/g, /Công nghiệp 4\.0/]];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).map((s) => VIET_LIEN.reduce((x, [r, k]) => (k.test(q.q) ? x.replace(r, "") : x), s)).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1983, 2011; số nhị phân, số gõ vào chương trình ở VIET_LIEN)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?!\d)/.test(s.replace(/(?<=[Nn]ăm )(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: hoá, khoẻ, uỷ, tuỳ, khoá, xoá
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không cấp huyện, không tỉnh đã nhập
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => assert.ok(!s.replace(/Thái Bình Dương/g, "").includes(t), at + ": tên tỉnh đã nhập năm 2025: " + t));
    // thế kỉ viết bằng số La Mã; ngày viết “22 – 6” như sách
    assert.ok(!/thế kỉ \d|(?<![\d,])\d{1,2}\/\d{1,2}\/\d|\b\d{1,2}-\d{1,2}-\d{4}\b/.test(s) && !/\b(?:30|31|[12]\d|[1-9])-(?:1[0-2]|[1-9])\b/.test(s), at + ": thế kỉ, ngày viết như sách (thế kỉ VII, 22 – 6): " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
}));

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
  // chủ đề là tên các bài của mục lục (README của cuốn ở OnUp-Book) ghép lại hay rút gọn; tên bài ghi ở BAI đúng chữ mục lục
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), boSo = (s) => s.replace(/^Bài \d+\. /u, "").toLowerCase(), tuTen = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  m.BAI.forEach(([t, , muc]) => { const a = tuTen(t), b = tuTen([].concat(muc).map(boSo).join(" ")); let k = 0; b.forEach((w) => { if (w === a[k]) k++; }); assert.equal(k, a.length, m.ma + ": chủ đề lấy chữ của mục trong mục lục, theo thứ tự: " + t); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {};
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2] }; }); });
    m.BAI.forEach(([t, bai, x]) => assert.deepEqual(bai.map((k) => "Bài " + k + ". " + BL[k].ten), x, m.ma + ": tên các bài của chủ đề “" + t + "” theo mục lục"));
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; thêm câu sắp xếp
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "order", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn có đáp án là số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length === 1 && qs.filter((q) => q.svg).length >= 2, id + ": đủ đúng/sai 4 ý, một câu tự luận, có câu có hình"); });
  if (m === TI) m.DE.forEach((id) => assert.ok(m.kho.filter((q) => q.src === id && (LOAI_HINH.get(q.svg) === "khung mã" || /(?:print|input|type)\(|\bif\b|Python/.test([q.q].concat(q.o || []).join(" ")))).length >= 7, id + ": đủ câu đọc, viết chương trình Python"));
  if (m === CN) m.DE.forEach((id) => assert.ok(m.kho.filter((q) => q.src === id && ["hình chiếu", "hình trục đo", "hình cắt"].includes(LOAI_HINH.get(q.svg))).length >= 3, id + ": đủ câu đọc bản vẽ"));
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
  // “ba … kia lần lượt là” cũng dựa vào thứ tự phương án
  m.kho.forEach((q) => assert.ok(!/kia[^.]*lần lượt|lần lượt[^.]*kia|kia là (?:các|những) (?:số|khổ)/.test(q.x), "lời giải dựa vào thứ tự phương án: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của các kho Tin học
   lớp 6–9, 11, 12, Công nghệ lớp 8, 9, 11, 12 (cả đề thi thử) hay của mọi kho lớp 10 khác, và số cặp chung từ một nửa số cặp của câu ít
   cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "cho đúng thứ tự"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/\p{L}+(?:-\p{L}+)+/gu, (x) => x.replace(/-/g, "")).replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-tin.js", "7-tin.js", "8-tin.js", "9-tin.js", "11-tin.js", "12-tin.js", "8-congnghe.js", "9-congnghe.js", "11-congnghe.js", "12-congnghe.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^10-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["hình chiếu bằng", "trên hình chiếu"]);
// đã xem (Phiên N10-ck1-tin-congnghe): các cặp “đáp án có ở câu kia” mà không lộ
const DA_XEM = [];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["James Watt", "Diễn đàn Kinh tế thế giới", "Karl Benz"];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_TI, ...CHU_CN, "mỗi ý sau đúng hay sai", "chương trình in ra số nào", "chương trình in ra gì", "số liệu tự đặt", "hãy xếp các việc sau cho đúng thứ tự", "một số câu cần máy tính cầm tay",
  "Công nghệ 10 – Thiết kế và công nghệ", "ngành điện, điện tử và viễn thông", "nghề điện, điện tử và viễn thông", "cuộc cách mạng công nghiệp lần thứ", "phương pháp chiếu góc thứ", "bộ điều khiển logic có thể lập trình", "hình chiếu vuông góc", "hình chiếu đứng", "hình chiếu bằng", "hình chiếu cạnh", CUOI];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính dấu “>=”, “==” của mã Python, số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG; đáp án chỉ có số hay “(k)” thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Câu sắp xếp: hai ô liền nhau đúng thứ tự ở câu
   sắp xếp kia. */
const DON_VI = "(?:nghìn đồng|triệu đồng|kWh|kW|cm³|mm³|mm²|kí tự|byte|bit|ngày|phút|giờ|giây|thợ|thùng|lớp|gạch|lần|vỏ|tờ|KB|MB|GB|TB|kg|cm|mm|m|%)";
const KQ = new RegExp("(?:(?<![<>=!])=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const cungLuc_ = (M, chap) => (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
      if (q.type === "order" && p.type === "order") q.o.slice(1).forEach((o, i) => { const j = p.o.indexOf(q.o[i]); if (j >= 0 && p.o[j + 1] === o) lo.push(at + q.o[i] + " → " + o); });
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
// bộ dò bắt được chỗ lộ cố ý viết sai: số ở vị trí kết quả cùng đơn vị, cụm của đáp án bằng chữ, hai ô liền nhau ở câu sắp xếp kia; khác đơn vị, chỉ có ở lựa
// chọn sai thì không tính
{
  const tim = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, TI.M, CN.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  const ra = tim("Trong cửa sổ Python, dấu >>>"), xep = tim("Vẽ một vành khuyên"), anh = tim("Một ảnh màu rộng 3 072 điểm ảnh"), nghe = tim("Để tai nghe phát ra tiếng");
  assert.deepEqual(thuLo([anh, gia(ra, "Tệp ảnh nặng = 18 MB.")]), ["18 MB"]);
  assert.deepEqual(thuLo([anh, gia(ra, "Tệp ảnh nặng = 18 KB.")]), []);
  assert.deepEqual(thuLo([nghe, gia(ra, "Mạch đổi tín hiệu là DAC.")]), ["dac"]);
  assert.deepEqual(thuLo([nghe, Object.assign({}, ra, { o: [ra.o[0], "DAC", "ADC", "PCM"] })]), []);
  assert.deepEqual(thuLo([xep, Object.assign({}, xep, { q: "Bản thử. " + xep.q, x: "", o: [xep.o[1], xep.o[2], xep.o[0], xep.o[4], xep.o[3]] })]).slice(0, 1), [xep.o[1] + " → " + xep.o[2]]);
}

/* ---------- lộ theo nghĩa ----------
   Bộ dò ở trên chỉ so chữ của đáp án. LO_NGHIA ghi các chỗ đã gặp khi rà tay: [câu bị lộ (đoạn chữ của đề), mẫu chữ không được có ở đề bài, lựa chọn hay chữ trong hình của câu khác
   cùng môn, chỗ lộ đã sửa]: đề của câu tính, câu có hình hay kể sẵn điều câu kia hỏi. */
const LO_NGHIA = [
  ["Bảng mã ASCII mở rộng dành 8 bit", /(?<!\d)256(?!\d)/, "8 bit dành cho ảnh xám có 256 mức"],
  ["khổ A2 có kích thước nào", /A3[^.]{0,20}420|A1[^.]{0,40}8\d\d mm/, "Tờ A3 dài 420 mm đặt nằm ngang"],
  ["Một loại đường đã bị vẽ sai nét", /khuất[^.]{0,30}nét đứt|[Nn]ét đứt[^.]{0,40}khuất/, "Đường khuất vẽ bằng nét đứt"],
  ["Vì sao in 3D làm được những vật có khoang rỗng kín", /đắp (?:mỗi|từng|dần)|(?:mỗi|từng) lớp|không cần khuôn rỗng/, "Máy in 3D đắp mỗi lớp dày 0,2 mm"],
  ["Bản vẽ trong hình gửi từ một công ti Nhật Bản", /góc thứ (?:nhất|ba)(?!, tỉ lệ)/, "vẽ theo phương pháp chiếu góc thứ nhất"],
  ["trên đó có ghi các kích thước 80, Ø24 và R10", /đơn vị:? mm|theo mi-li-mét/, "hình chiếu bằng của một vật thể (đơn vị mm)"],
  ["Ở hình cắt cục bộ, chỗ được cắt ra", /lượn sóng[^.]{0,30}(?:giới hạn|cục bộ)/, "nét lượn sóng vẽ giới hạn hình cắt cục bộ"]
];
LO_NGHIA.forEach(([has, r, cu]) => { assert.ok(r.test(cu), "mẫu LO_NGHIA bắt được chỗ lộ cũ: " + cu); const m = mot(MON.filter((x) => x.kho.some((q) => q.q.includes(has))), "môn của câu " + has);
  m.kho.filter((q) => !q.q.includes(has)).forEach((q) => { const s = [q.q].concat(q.o || [], q.svg ? texts(q.svg).map((t) => t.t) : []).join(" | "); assert.ok(!r.test(s), ten.get(q) + " làm lộ câu “" + has + "”: " + (r.exec(s) || [])[0]); }); });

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
