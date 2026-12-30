// Kiểm tra ngân hàng Tin học 11 và Công nghệ 11 cuối học kì I của Phiên N11-ck1-tin-congnghe (data/banks/11-tin.js, data/banks/11-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng), theo mẫu tests/lichsu-diali11-ck1.js (phần chung, bảng
// TRA có cụm chữ của sách, phép tính trong lời giải, đề bài gần trùng, dò lộ), tests/tin-congnghe11-ck2.js (sơ đồ khối xếp dọc) và
// tests/tin-congnghe12-ck2.js (mạch cổng lôgic). Số đề, số câu lấy từ danh mục.
// Câu nào của hai kho cũng khớp đúng một dòng của bảng TRA hay một mục CHECKS, nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng
// đề ghi ở id). TRA: câu hỏi sự kiện, tên gọi, cách làm (đáp án, câu đúng/sai 4 ý thì ghi dãy Đ, S; cụm chữ của sách in năm 2026 làm căn cứ, có
// OnUp-Book thì cụm đó phải có trong chữ của cuốn). CHECKS: câu có phép tính, có hình, câu sắp xếp, câu tự luận; số liệu đọc từ chữ của đề hay từ
// hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp hoặc bốn ý của câu đúng/sai; câu tự luận so với thang chấm và bài gợi ý).
// Tin học (phần chung của hai định hướng, Bài 1–9, trọng tâm Bài 6–9): phí phần mềm hai năm, bề rộng ảnh in theo dpi, thời gian tải tệp (byte, bit),
// số video vừa chỗ còn trống, số thư không còn nhãn, phép cộng nhị phân, thời gian in, mạch rơ le. Hình đọc lại bằng code: sơ đồ khối của máy tính,
// hai mạch cổng lôgic (AND, OR, NOT, XOR như Hình 4.7) rồi xét mọi bộ giá trị đầu vào, cây thư mục, bảng thông số, bảng quyền riêng tư.
// Công nghệ (Công nghệ cơ khí, Bài 1–13 trừ dự án, trọng tâm Bài 11–13): thời gian khoan, khối lượng khi đổi vật liệu, chọn phôi, thời gian tiện, lượng
// chạy dao chéo, số sản phẩm qua hai lần kiểm tra, nhịp dây chuyền, robot so với thợ, hai máy có thời gian chuẩn bị khác nhau, điện năng. Hình đọc lại:
// mặt cắt mối hàn, trục bậc có kích thước, lưu đồ có khâu kiểm tra, sơ đồ khối xếp dọc (dây chuyền, quy trình, tỉ lệ loại), bảng thử vật liệu, bảng
// nhiệt độ.
// Rồi: phép tính viết trong lời giải, chữ (số, dấu thanh kiểu sách, không cấp huyện), lời dặn (X86), môn, lịch thi và phạm vi của ck1-l11, mức độ và ma
// trận 10 – 8 – 7 (chủ đề theo tên bài, tên chương của sách, tách được ở Bài 8/9 của Tin học, Bài 9/11 của Công nghệ cho kho giữa kì I), mỗi chủ
// đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991, kiểu Đ/S không lặp, độ dài đáp án đúng, rút thử, đề
// bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của các kho cùng nội dung và mọi
// kho lớp 11, không chuỗi 8 từ nào trùng chữ OCR của sách (DO_SACH=1 in chuỗi 6 từ) hay câu của kho khác (DO_KHO=1 in chuỗi 6 từ); DO_LO=1 in các
// cụm dò lộ.
// Chạy: node tests/tin-congnghe11-ck1.js → in MATH OK.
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
   BAI: chủ đề, các bài của chủ đề, mục của mục lục (README của cuốn ở OnUp-Book) mà chủ đề ghi lại; tên chủ đề là tên mục đó, tên các bài ghép lại hoặc
   tên rút gọn (mọi từ của chủ đề có trong tên mục, theo đúng thứ tự); KHONG: bài trong phạm vi mà không có chủ đề riêng (thực hành, dự án);
   TRONG_TAM: các chủ đề của phần trọng tâm ghi ở lịch thi; RIENG: số câu riêng của đề ngẫu nhiên; TACH: hai bài kề chỗ tách cho kho giữa kì I;
   NHAC: các ý lời dặn phải có. */
const CHU_TI = ["Hệ điều hành. Phần mềm nguồn mở và phần mềm chạy trên Internet", "Bên trong máy tính. Kết nối máy tính với các thiết bị số", "Lưu trữ và chia sẻ tệp tin trên Internet",
  "Tìm kiếm thông tin trên Internet. Thư điện tử và mạng xã hội", "Giao tiếp an toàn trên Internet"];
const CHU_CN = ["Giới thiệu chung về cơ khí chế tạo", "Vật liệu cơ khí", "Các phương pháp gia công cơ khí", "Quá trình sản xuất cơ khí", "Dây chuyền sản xuất tự động với sự tham gia của robot",
  "Tự động hoá sản xuất. Cách mạng công nghiệp lần thứ 4"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-11-khoa-hoc-may-tinh", ki: "ti", PHAM_VI: "Tin học: Bài 1–9, trọng tâm Bài 6–9.", RIENG: 15, TRONG_TAM: [2, 3, 4],
    BAI: [[CHU_TI[0], [1, 3], ["Bài 1. Hệ điều hành", "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet"]], [CHU_TI[1], [4, 5], ["Bài 4. Bên trong máy tính", "Bài 5. Kết nối máy tính với các thiết bị số"]],
      [CHU_TI[2], [6], "Bài 6. " + CHU_TI[2]], [CHU_TI[3], [7, 8], ["Bài 7. Thực hành tìm kiếm thông tin trên Internet", "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội"]], [CHU_TI[4], [9], "Bài 9. " + CHU_TI[4]]],
    KHONG: { 2: /^Thực hành/ }, TACH: [8, 9], NHAC: ["Tin học 11, phần chung của hai định hướng, Bài 1–9:", "(Bài 6–9)", "Một số câu cần máy tính cầm tay.", "cơ sở dữ liệu (Bài 10–16)", "đề giữa kì II", "phần riêng của định hướng (Chủ đề 6)"] },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-11-cong-nghe-co-khi", ki: "cn", PHAM_VI: "Công nghệ: Công nghệ cơ khí Bài 1–13, trọng tâm Bài 11–13.", RIENG: 18, TRONG_TAM: [3, 4, 5],
    BAI: [[CHU_CN[0], [1, 2], "Chương I. GIỚI THIỆU CHUNG VỀ CƠ KHÍ CHẾ TẠO"], [CHU_CN[1], [3, 4, 5, 6], "Chương II. VẬT LIỆU CƠ KHÍ"], [CHU_CN[2], [7, 8, 9], "Chương III. CÁC PHƯƠNG PHÁP GIA CÔNG CƠ KHÍ"],
      [CHU_CN[3], [11], "Bài 11. " + CHU_CN[3]], [CHU_CN[4], [12], "Bài 12. " + CHU_CN[4]], [CHU_CN[5], [13], "Bài 13. Tự động hoá quá trình sản xuất dưới tác động của Cách mạng công nghiệp lần thứ 4"]],
    KHONG: { 10: /^Dự án/ }, TACH: [9, 11], NHAC: ["Công nghệ 11 – Công nghệ cơ khí, Bài 1–13:", "(Bài 11–13)", "Một số câu cần máy tính cầm tay.", "an toàn lao động (Bài 14)", "đề giữa kì II", "Công nghệ chăn nuôi"] }
];
const CUOI = "xem đề cương của trường.";
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 11 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [TI, CN] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối học kì I lớp 11, phạm vi của kì thi ghi đúng số bài, bài trọng tâm; phần
// trọng tâm chiếm quá nửa số câu mỗi đề
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck1-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l11 ghi “" + m.PHAM_VI + "”");
    const [, tu, den, tu2, den2] = /Bài (\d+)–(\d+), trọng tâm Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]), tt = m.TRONG_TAM.flatMap((k) => m.BAI[k][1]);
    // các bài có chủ đề cùng bài thực hành, bài dự án là đúng các bài của phạm vi
    assert.deepEqual(bai.concat(Object.keys(m.KHONG).map(Number)).sort((a, b) => a - b), Array.from({ length: +den - +tu + 1 }, (_, i) => +tu + i), m.ma + ": các bài đúng phạm vi ghi ở ck1-l11");
    assert.ok(tt.every((b) => b >= +tu2 && b <= +den2) && bai.filter((b) => b >= +tu2).every((b) => tt.includes(b)), m.ma + ": các bài trọng tâm thuộc chủ đề trọng tâm");
    assert.ok(sum(m.TRONG_TAM.map((k) => sum(m.M[m.BAI[k][0]]))) * 2 > m.pool.n, m.ma + ": phần trọng tâm quá nửa số câu mỗi đề");
    // kho giữa kì I (Tin học Bài 1–8, Công nghệ Bài 1–9) dùng lại chữ chủ đề: không chủ đề nào có bài ở cả hai bên chỗ tách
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
   TRA: mỗi dòng là [đề (ti1, ti2, tir, cn1, cn2, cnr), đoạn chữ của câu, đáp án đúng, các cụm chữ của sách làm căn cứ (bỏ dấu, như chữ OCR)]. BUOC_*: các
   bước của câu sắp xếp theo thứ tự ở sách (mẫu nhận ra từng ô). QUYEN: việc của người được chia sẻ và quyền vừa đủ (Bài 6, tr. 33). HO_TRO,
   CHUC_NANG: việc của hai nhóm robot trong dây chuyền (Bài 12, tr. 60). Có OnUp-Book thì các cụm ở TRA, SACH_CO phải có trong chữ của cuốn. */
const TRA = [
  // ---- Tin học, Đề 1 ----
  ["ti1", "Ở máy tính dùng hệ điều hành DOS", "Gõ một câu lệnh viết đúng cú pháp", ["nguoi dung phai go cac lenh", "dos thieu tinh truc quan doi hoi nguoi dung phai nho cu phap"]],
  ["ti1", "Năm 1991, Linus Torvalds viết LINUX", "UNIX", ["co nguon goc tu he dieu hanh unix", "do linus torvalds viet vao nam 1991", "duoc phat trien tu nam 1969"]],
  ["ti1", "Nồi cơm điện tử có bộ vi xử lí", "Nồi chỉ làm vài việc định sẵn, máy tính phải chạy nhiều ứng dụng", ["chi lam mot viec khong thich hop voi cac thiet bi da nang"]],
  ["ti1", "Một trường chọn phần mềm quản lí thư viện", "ĐSĐS", ["co the duoc ho tro", "kho kiem soat nhung gi duoc", "duoc cong dong phat trien theo chuan chung khong phu thuoc vao rieng ai"]],
  ["ti1", "có ghi “3,6 GHz”", "Mỗi giây đồng hồ xung tạo ra 3,6 tỉ xung", ["ghz 1 ti xung mot giay"]],
  ["ti1", "mất hết khi tắt máy tính", "RAM", ["khi tat may du lieu trong ram se bi xoa"]],
  ["ti1", "là của hãng Apple", "iCloud", ["apple voi icloud"]],
  ["ti1", "Vừa đăng kí xong một dịch vụ lưu trữ", "Một vùng nhớ trên máy chủ để cất tệp", ["se duoc cap mot khong gian nho truc tuyen"]],
  ["ti1", "Hà là chủ của tệp KeHoach", "SĐĐS", ["quyen chinh sua la quyen cao nhat", "chinh sua xoa tao moi doi ten", "thay doi che do chia se"]],
  ["ti1", "Mục Quyền riêng tư", "Chọn những ai xem được bài mình đăng", ["nhung nguoi co the xem cac bai viet cua minh"]],
  ["ti1", "mọi thư đang có dấu quan trọng", "is:important", ["is important trong gmail"]],
  ["ti1", "Phong gán cho một thư trong Gmail", "Thư biến mất ở cả hai nhãn và ở hộp thư đến", ["thu do se bi xoa khoi moi nhan dinh kem cung nhu trong hop thu den"]],
  ["ti1", "Bạn bè hay gắn thẻ Huy", "Bật mục xét duyệt bài có gắn thẻ mình", ["xet duyet bai viet co gan the ban truoc khi bai viet do xuat hien"]],
  ["ti1", "cách trả tiền nào ít rủi ro nhất", "Nhận hàng, xem hàng rồi mới trả tiền", ["nhan hang tra tien la mot giao dich an toan"]],
  ["ti1", "xưng là nhân viên điện lực", "Số tổng đài in trên hoá đơn tiền điện", ["khong su dung thong tin lien he duoc cung cap tu nguoi goi ma hay tra cuu"]],
  ["ti1", "Hải từng chia sẻ một tin bịa đặt", "Kể rõ nơi mình lấy tin và gỡ bài đã chia sẻ", ["phai chu dong phoi hop hop tac voi co quan chuc nang"]],
  ["ti1", "Bốn bạn dùng mạng xã hội theo bốn cách", "SĐSĐ", ["tim hieu va tuan thu cac dieu khoan huong dan su dung", "khong cho muon cho thue giay to ca nhan hoac the ngan hang", "muon tai khoan khong nhan chuyen khoan hay nhan tien cho nguoi khong quen"]],
  // ---- Tin học, Đề 2 ----
  ["ti2", "Cắm chuột mới vào cổng USB", "Plug & play", ["co che plug play de tu dong nhan biet thiet bi ngoai vi"]],
  ["ti2", "sửa ảnh thay cho Photoshop", "GIMP", ["photoshop cua adobe system gimp"]],
  ["ti2", "muốn ghi bản nhạc ra ổ đĩa", "Chỉ cần gọi dịch vụ ghi tệp có sẵn", ["cac ung dung muon ghi du lieu vao tep khong tu dieu khien may tinh"]],
  ["ti2", "chỉ có ở dạng mã máy", "Sai, vì người dùng không nhận được mã nguồn", ["phan mem duoc cung cap ca ma nguon"]],
  ["ti2", "cần phần mềm chia ca cho lái xe", "Đặt công ti phần mềm viết theo yêu cầu", ["duoc thiet ke chinh xac theo yeu cau ma con duoc bao hanh theo hop dong"]],
  ["ti2", "có ghi “27 inch”", "Đường chéo màn hình", ["do bang do dai duong cheo man hinh tinh theo inch"]],
  ["ti2", "in hoá đơn nhiều liên", "Máy in kim", ["chua co phuong phap nao tot hon khi phai in hoa don co nhieu lien"]],
  ["ti2", "từ ổ đĩa trực tuyến về cất trong điện thoại", "Tải xuống", ["co cho phep tai len tai xuong hay chia se"]],
  ["ti2", "vừa chia sẻ một tệp trên Google Drive cho từng bạn", "Mở Gmail rồi bấm vào tệp trong thư báo tin", ["deu nhan duoc thu dien tu thong bao"]],
  ["ti2", "Đi trại hè ở vùng núi", "Nơi cắm trại không có kết nối Internet", ["mien la co ket noi internet"]],
  ["ti2", "Đội bóng rổ của trường muốn có một trang", "Một Fanpage", ["fanpage la trang web tren facebook giup cac to chuc"]],
  ["ti2", "Gmail tự gắn dấu quan trọng", "Ai gửi và thư nào bạn hay mở, hay trả lời", ["cac dau hieu nhu nguoi gui va tan suat gui cho", "mot nguoi thu dien tu duoc mo va tra loi"]],
  ["ti2", "Tìm “hoa ban” trên máy tìm kiếm", "Chọn mục Hình ảnh ở trang kết quả", ["tim kiem thong tin dang hinh anh tin tuc hay video"]],
  ["ti2", "Mai lo việc cho câu lạc bộ sách", "ĐĐSS", ["nhap tu khoa can tim va bo sung cum tu filetype pdf", "de thay doi trang thai quan trong khong quan trong cua thu dien tu do", "ai se nhin thay noi dong nay", "cac lua chon nguoi duoc xem bai viet"]],
  ["ti2", "máy tính của bạn đang có lỗi nặng", "Giả làm người hỗ trợ kĩ thuật", ["lua dao ho tro ki thuat"]],
  ["ti2", "tài khoản mạng xã hội của mình đã bị người khác chiếm", "Báo cho người thân và nhà cung cấp dịch vụ", ["thong bao kip thoi cho co quan chuc nang"]],
  ["ti2", "Nhà không ai đặt hàng", "Không chuyển, hỏi cả nhà rồi xem lại ứng dụng mua hàng", ["khong voi thanh toan ma chua xac minh"]],
  ["ti2", "Hưng thấy quảng cáo tai nghe", "SSĐĐ", ["lua dao qua website gia mao cac trang thuong mai dien tu pho bien", "nguyen tac thu nhat hay cham lai", "nguyen tac thu hai kiem tra ngay"]],
  // ---- Tin học, câu riêng ----
  ["tir", "Muốn mở Google Docs", "Tài khoản Google", ["can co tai khoan google"]],
  ["tir", "có giấy phép GNU GPL", "ĐĐSĐ", ["quyen yeu cau tra phi cho viec chuyen giao do nhung phai thong bao ro rang ve ban quyen goc", "chi ro cac thanh phan duoc thay doi", "cung phai la phan mem nguon mo theo gpl"]],
  ["tir", "lấy trước từ bộ nhớ trong", "Bộ nhớ đệm", ["bo nho dem la mot bo nho nho chua du lieu duoc nap truoc tu bo nho trong"]],
  ["tir", "Mua tai nghe bluetooth về", "Ghép đôi điện thoại với tai nghe", ["voi thiet bi do de trao", "doi tham so ket noi", "trong khoang cach gan duoi 10 m"]],
  ["tir", "Ngồi ở máy tính của thư viện", "Đăng nhập bằng tài khoản của mình", ["dang nhap bang tai khoan google"]],
  ["tir", "Tú chuyển trường", "Bỏ quyền xem, quyền sửa đã cấp cho Tú", ["nguoi dung co the huy bo viec chia se nay"]],
  ["tir", "KHÔNG giúp tìm lại nhanh", "Đánh dấu tất cả thư là đã đọc", ["giup em tiet kiem thoi gian khi tim kiem lai cac thu"]],
  ["tir", "Nga tìm một quán cà phê sách", "“Góc Nhỏ” cà phê sách", ["dat tu khoa can tim trong dau nhay kep la mot trong nhung cach thong dung"]],
  ["tir", "dùng mạng xã hội đúng cách", "Hoa chia sẻ tin từ trang chính thức của tỉnh", ["chia se thong tin chinh thong"]],
  ["tir", "Trang đăng một câu nặng lời", "Có người đã kịp xem, chụp lại rồi gửi tiếp", ["moi tin nhan hinh anh va video dang tai len mang deu co the thu hoi"]],
  ["tir", "Một người gọi video", "Chưa chuyển; tự bấm số Minh vẫn dùng; hỏi bố mẹ", ["hay tim kiem loi khuyen tu nguoi hieu biet"]],
  ["tir", "Bánh dở, bán làm gì", "Cảm ơn bạn. Bánh chưa ngon ở chỗ nào để nhóm sửa?", ["moi hanh vi moi bieu cam moi ngon tu khi dua len mang xa hoi"]],
  // ---- Công nghệ, Đề 1 ----
  ["cn1", "do ngành cơ khí chế tạo làm ra", "Trục và bánh răng của máy xay gạo", ["phan lon san pham cua nganh co khi che tao la cac chi tiet may"]],
  ["cn1", "Ở một công ti cơ khí: chị An", "ĐSĐS", ["biet su dung cac phan mem phuc vu thiet ke", "hoat dong cua may de phat hien cac loi hoac truc trac", "ban ve lap san pham", "kiem tra kha nang lam viec cua thiet bi dinh ki thuong xuyen kiem tra may moc"]],
  ["cn1", "Tay cầm của chiếc chảo", "Nhựa nhiệt rắn", ["nhua nhiet ran khong the nong chay hay hoa tan tro lai"]],
  ["cn1", "Van xả của động cơ", "Thép hợp kim vẫn bền khi bị nung nóng", ["giu duoc do ben cao hon thep carbon o nhiet do cao"]],
  ["cn1", "sau đây tạo ra phoi", "Bào", ["thuong la tien phay bao xoc khoan doa mai"]],
  ["cn1", "Hàn xong một khung thép mỏng", "Nhiệt lúc hàn làm các vùng giãn nở không đều", ["khi han do bien dang nhiet khong deu nen chi tiet de bi cong venh"]],
  ["cn1", "đo đường kính ngoài với độ chính xác", "Panme", ["panme thuoc cap dong ho do"]],
  ["cn1", "Tôi, ram, ủ là các phương pháp", "Xử lí nhiệt", ["li nhiet nhu toi ram u"]],
  ["cn1", "Một xưởng xe đạp dùng ba cách lắp", "SĐĐS", ["do dac phan loai cac chi tiet thanh nhom", "sua chua kich thuoc cua chi tiet", "khong doi hoi trinh do cong nhan cao thuan tien cho ap dung tu dong"]],
  ["cn1", "đưa chi tiết từ máy này sang máy kế tiếp", "Băng tải", ["bang tai thuc hien chuc nang di chuyen doi tuong san xuat"]],
  ["cn1", "Máy tự động cứng làm đúng chuỗi động tác", "Cơ cấu cam", ["dien hinh la su dung ket cau cam de dieu khien hoat dong may"]],
  ["cn1", "một ví dụ của sản xuất đắp dần", "In 3D", ["dien hinh la cong nghe in 3d"]],
  ["cn1", "gắn cảm biến rung vào các máy phay", "IIoT", ["thu thap cac thong so cua cac thiet bi may moc"]],
  ["cn1", "Thợ mới đeo một loại kính", "Thực tế tăng cường (AR)", ["cho phep ket hop cac doi tuong thuc va ao"]],
  // ---- Công nghệ, Đề 2 ----
  ["cn2", "thuộc nhóm nghề gia công cơ khí", "Đứng máy phay làm rãnh trên bánh răng", ["van hanh va giam sat may cong cu thong dung"]],
  ["cn2", "Máy gặt đập liên hợp", "Làm ra máy thay sức người, tăng năng suất", ["giup cho lao dong tro nen nhe nhang nang cao nang suat lao dong"]],
  ["cn2", "Xưởng nhận làm 50 chiếc chốt", "Đọc kĩ kích thước ghi ở bản vẽ của chốt", ["buoc 1 doc ban ve chi tiet", "quy trinh che tao co khi gom 5 buoc co ban"]],
  ["cn2", "thêm vào thép để làm thép không gỉ", "Nickel", ["khong th thieu trong cac loai thep khong gi va nhieu hop kim khac"]],
  ["cn2", "tỉ lệ gốm và kim loại đổi dần", "Vật liệu có cơ tính biến thiên", ["co su thay doi lien tuc cac tinh chat cua vat lieu"]],
  ["cn2", "Khung của chiếc xe lăn thể thao", "Composite sợi carbon", ["chong an mon tot nhung co khoi luong rieng nho"]],
  ["cn2", "Khi phay, dao và phôi", "Dao quay, phôi tiến thẳng", ["chuyen dong quay tron cua dao va chuyen dong tinh tien cua phoi"]],
  ["cn2", "tạo ren ở trong một lỗ", "Mũi taro", ["co the tao ren lo bang cac"]],
  ["cn2", "đặt vào thùng gỗ, chèn xốp", "Đóng gói sản phẩm", ["bao ve san pham duoi tac dong cua cac yeu to ben ngoai"]],
  ["cn2", "thường dùng để chế tạo phôi", "Đúc, rèn, hàn", ["duc gia cong ap luc han"]],
  ["cn2", "bán thép tấm cho một xưởng dập", "Phôi, vì đó là đầu vào của xưởng", ["co tinh chat quy uoc de chi doi tuong dau vao cua mot qua trinh san xuat"]],
  ["cn2", "Một xưởng làm bánh răng cho hộp số", "SĐSĐ", ["gia cong cac chi tiet cang chinh xac thi viec lap rap cung se nhanh de dang va it sua chua", "cac phuong phap nhu may do do cung", "dam bao co tinh nhu do cung"]],
  ["cn2", "hay dùng robot phun sơn", "Hơi sơn có hại cho người đứng phun lâu", ["lam viec trong moi truong doc hai"]],
  ["cn2", "ép khít hai nửa vỏ", "Robot lắp ráp", ["robot lap rap dam nhan viec lap rap cac chi tiet khac nhau"]],
  ["cn2", "Xưởng A dùng dây chuyền tự động cứng", "SĐĐĐ", ["nang suat cao nhung do on dinh thuong khong cao bang tu dong cung do cac thiet bi thuong chua nhieu linh kien dien tu", "phi dau tu khong qua lon", "de dang thay doi chuong trinh"]],
  ["cn2", "sức tính toán qua Internet", "Điện toán đám mây", ["dien toan dam may cloud computing cung cap cac nen tang internet"]],
  ["cn2", "hạ tốc độ quay của một máy phay", "Điều khiển thông minh", ["nguoi su dung co the tat may hoac robot thong qua dien thoai thong minh"]],
  ["cn2", "Máy số 3 đột ngột hỏng", "Máy nào bận, máy nào rảnh và hạn giao từng đơn", ["trang thai may ban ranh su co"]],
  ["cn2", "bản sao ảo của máy chạy thử", "Sửa chương trình rồi cho bản ảo chạy thử lại", ["co the duoc su dung mo phong du doan ra quyet dinh"]],
  // ---- Công nghệ, câu riêng ----
  ["cnr", "Thợ tiện biến một thanh thép thành chiếc tay nắm cửa", "Đối tượng lao động", ["doi tuong lao dong cua nganh co khi che tao la cac vat lieu co khi", "cong cu lao dong cua nganh co khi che tao la cac may cong cu"]],
  ["cnr", "Chiếc máy công cụ điều khiển số đầu tiên", "Giữa thế kỉ XX", ["nam 1952 chiec may cong cu cnc dau tien ra doi", "nam 1818 eli whitney phat minh may phay", "da phat minh may bao va may tien"]],
  ["cnr", "chỉ được sai lệch vài phần trăm mi-li-mét", "Để lắp vừa khít, trục quay êm và lâu mòn", ["do chinh xac kich thuoc"]],
  ["cnr", "Tin tuyển người ghi", "Bảo dưỡng, sửa chữa máy", ["ve nguyen li hoat dong cua cac thiet bi co khi", "ki nang giao tiep tot"]],
  ["cnr", "một bu lông chưa được siết", "Cho chạy thử rồi xem lại các mối ghép", ["san pham can phai duoc kiem tra ve cac dac tinh ki thuat truoc khi dua vao hoat dong"]],
  ["cnr", "nhóm vật liệu mới", "Polymer nhớ hình", ["polymer nho hinh"]],
  ["cnr", "cứng tới mức rất khó cắt gọt", "Tính công nghệ", ["co the gia cong bang cac phuong phap duc han gia cong bang ap luc tinh tham toi tinh cat got"]],
  ["cnr", "Khi khoan trên máy khoan", "Vừa quay vừa tiến thẳng vào phôi", ["mui khoan tham gia cung mot luc hai chuyen dong do"]],
  ["cnr", "tia nước áp lực rất cao", "Tia nước hầu như không làm nóng mép cắt", ["gia cong bang tia nuoc"]],
  ["cnr", "Lắp xong hộp số", "Trục, bánh răng đã đúng vị trí chưa", ["kiem tra chat luong vi tri tuong quan giua cac chi tiet"]],
  ["cnr", "sau từng giai đoạn chứ không đợi", "Loại chi tiết lỗi sớm, đỡ tốn công làm tiếp", ["kiem tra phoi sau khi duoc che tao"]],
  ["cnr", "xe AGV tự chạy theo vạch", "Robot vận chuyển", ["robot van chuyen co nhiem vu van chuyen cac chi tiet"]],
  ["cnr", "mỗi người chỉ lắp một bộ phận", "Làm mãi một việc nên quen tay, ít nhầm", ["tri tren day chuyen co nhiem vu thuc hien mot cong doan"]],
  ["cnr", "dựa trên ba lĩnh vực chính", "Kĩ thuật số, công nghệ sinh học, vật lí", ["dua tren ba linh vuc chinh la ki thuat so cong nghe"]]
];
const BUOC_TIM = [/^Mở trang máy tìm kiếm/, /biểu tượng micro/, /^Bà đọc/, /^Xem chữ vừa hiện/, /danh sách kết quả/];
const BUOC_DUC = [/^Đặt mẫu vào hòm/, /^Rút mẫu/, /^Rót gang/, /^Đợi gang nguội/, /^Phá khuôn/];
const BUOC_DL = [/^Cảm biến đo/, /lưu lại và phân tích/, /dự đoán/, /^Thợ thay/];
const QUYEN = { "tự sửa lỗi": "chỉnh sửa", "ghi góp ý": "nhận xét", "đọc": "chỉ xem" };
const HO_TRO = [/đặt phôi/, /lấy chi tiết/], CHUC_NANG = [/sơn phủ/, /hàn/, /lắp ráp/];
const SACH_CO = {
  tin: ["khoi dong cong cu tim kiem", "nhay chuot vao bieu tuong micro canh o nhap tu khoa", "tu khoa duoc tu dong dien sau khi doc", "quyen duoc nhan xet tuc la duoc xem va nhan xet",
    "bo dieu khien control unit phoi hop dong bo cac thiet bi", "loai thuong mo chi dong mach khi duoc cap dien",
    "ton trong tuan thu phap luat 2 lanh manh 3 an toan bao mat thong tin 4 trach"],
  congnghe: ["ham luong c chiem tu 2 14 den 4 3", "lien ket chu t", "duong kinh phoi phai lon hon duong kinh lon nhat cua chi tiet", "chieu dai phoi phai lon hon chieu dai chi tiet",
    "robot ho tro nham ho tro tac vu phu nhu cap phoi lay chi tiet", "co the tao ren lo bang cac"]
};
MON.forEach((m) => {
  const f = path.join(BOOK, "lop-11", m.sach, "chu.txt"); if (!fs.existsSync(f)) return;
  const bo = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), t = " " + bo(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")) + " ";
  SACH_CO[m.ma].concat(TRA.filter((r) => r[0].startsWith(m.ki)).flatMap((r) => r[3])).forEach((c) => { assert.equal(c, bo(c), "cụm của sách viết không dấu: " + c); assert.ok(t.includes(" " + c + " "), m.sach + ": chữ của sách không có “" + c + "”"); });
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
/* Bảng: khung là hình chữ nhật, đường kẻ dọc và ngang chia ô; mỗi ô có chữ nằm trọn trong ô. Trả về mảng các hàng, mỗi ô ghép các dòng chữ. */
const docBang = (svg, at) => {
  const k = mot(tags(svg, "rect"), at + ": khung bảng"), L = doan(svg), Y = [+k.y, ...L.filter((l) => l.y1 === l.y2).map((l) => l.y1), +k.y + +k.height].sort((a, b) => a - b), X = [+k.x, ...L.filter((l) => l.x1 === l.x2).map((l) => l.x1), +k.x + +k.width].sort((a, b) => a - b), T = texts(svg);
  const o = (t) => { const h = hopChu(t), i = Y.findIndex((y) => y > t.y) - 1, j = X.findIndex((x) => x > t.x) - 1; assert.ok(h[0] >= X[j] - 0.5 && h[2] <= X[j + 1] + 0.5, at + ": chữ “" + t.t + "” nằm trong ô"); return [i, j]; };
  const ra = Y.slice(1).map(() => X.slice(1).map(() => [])); T.forEach((t) => { const [i, j] = o(t); ra[i][j].push(t); });
  assert.ok(ra.every((h) => h.every((c) => c.length)), at + ": ô nào cũng có chữ"); return xong(svg, at, ra.map((h) => h.map((c) => c.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "))));
};
// bảng có hàng đầu là tên cột, cột đầu là tên hàng: { tên cột: { tên hàng: chữ trong ô } }
const theoCot = (B) => Object.fromEntries(B[0].slice(1).map((c, j) => [c, Object.fromEntries(B.slice(1).map((h) => [h[0], h[j + 1]]))]));
/* Mũi tên: đoạn thẳng hay đường gấp khúc, cuối đường là đầu mũi tên (tam giác tô màu mực, cao 8, cùng hướng với đoạn cuối). */
const muiTen = (svg, at) => {
  const day = doan(svg).map((l) => [[l.x1, l.y1], [l.x2, l.y2]]).concat(tags(svg, "polyline").map((p) => diem(p.points))), tg = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => diem(p.points));
  assert.equal(day.length, tg.length, at + ": đường nối nào cũng có một đầu mũi tên");
  return tg.map((p) => { const goc = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], d = mot(day.filter((x) => kc(x[x.length - 1], goc) < 0.05), at + ": đường nối vào đầu mũi tên"), t = d[d.length - 2], u = [goc[0] - t[0], goc[1] - t[1]], v = [p[0][0] - goc[0], p[0][1] - goc[1]];
    assert.ok(p.length === 3 && gan(kc(p[0], goc), 8, 1e-6) && Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.05 && u[0] * v[0] + u[1] * v[1] > 0, at + ": đầu mũi tên cùng hướng với đường nối"); return { tu: d[0], den: p[0], duong: d.concat([p[0]]) }; });
};
/* Sơ đồ khối: khối là hình chữ nhật (khối kiểm tra của lưu đồ là hình thoi), chữ nằm trọn trong khối, khối lớn có thể chứa khối nhỏ; mũi tên đi từ viền
   khối này tới viền khối kia; nhãn “(k)” đứng ngoài khối là nhãn của mũi tên gần nó nhất. Trả về { khoi: [{ ten, chua: [khối con] }], mui: [{ tu, den, nhan }] }. */
const docKhoi = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height })).concat(tags(svg, "polygon").filter((p) => p.fill !== "ink").map((p) => { const d = diem(p.points), X = d.map((q) => q[0]), Y = d.map((q) => q[1]); assert.equal(d.length, 4, at + ": khối hình thoi"); return { dinh: d, x0: Math.min(...X), y0: Math.min(...Y), x1: Math.max(...X), y1: Math.max(...Y) }; }));
  const nam = (h, k) => h[0] >= k.x0 && h[1] >= k.y0 && h[2] <= k.x1 && h[3] <= k.y1, nhan = [];
  K.forEach((k) => { k.chua = K.filter((o) => o !== k && nam([o.x0, o.y0, o.x1, o.y1], k)); k.chu = []; });
  K.forEach((a, i) => K.slice(i + 1).forEach((b) => assert.ok(a.chua.includes(b) || b.chua.includes(a) || a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0, at + ": hai khối đè lên nhau")));
  texts(svg).forEach((t) => { const k = K.filter((o) => nam(hopChu(t), o)).sort((a, b) => a.chua.length - b.chua.length)[0]; (k ? k.chu : nhan).push(t); });
  K.forEach((k) => { assert.ok(k.chu.length, at + ": khối nào cũng có chữ"); k.ten = k.chu.sort((a, b) => a.y - b.y).map((t) => t.t).join(" "); });
  const trenVien = (p, k) => (k.dinh ? k.dinh.some((d) => kc(d, p) < 0.05) : p[0] >= k.x0 && p[0] <= k.x1 && p[1] >= k.y0 && p[1] <= k.y1 && (p[0] === k.x0 || p[0] === k.x1 || p[1] === k.y0 || p[1] === k.y1));
  const cua_ = (p) => mot(K.filter((k) => trenVien(p, k) && !K.some((o) => o.chua.includes(k))), at + ": mũi tên chạm viền của một khối").ten;
  const mui = muiTen(svg, at).map((m) => ({ tu: cua_(m.tu), den: cua_(m.den), duong: m.duong, nhan: "" }));
  nhan.forEach((t) => { const h = hopChu(t), g = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2], d = mui.map((m) => Math.min(...m.duong.slice(1).map((q, i) => kcDoan(g, m.duong[i], q)))), i = d.indexOf(Math.min(...d));
    assert.ok(/^\(\d\)$/.test(t.t) && d[i] < 24 && d.every((x, j) => j === i || x > 1.5 * d[i]) && !mui[i].nhan, at + ": nhãn “" + t.t + "” đứng cạnh một mũi tên"); mui[i].nhan = t.t; });
  return xong(svg, at, { khoi: K, mui });
};
// sơ đồ khối xếp dọc: mũi tên nối từng khối với khối ngay dưới; trả về chữ các khối từ trên xuống
const docDoc = (svg, at) => { const { khoi, mui } = docKhoi(svg, at), K = [...khoi].sort((a, b) => a.y0 - b.y0);
  assert.ok(K.every((k) => k.x0 === K[0].x0 && k.x1 === K[0].x1 && !k.chua.length) && mui.length === K.length - 1, at + ": các khối thẳng hàng"); K.slice(1).forEach((k, i) => mot(mui.filter((m) => m.tu === K[i].ten && m.den === k.ten), at + ": mũi tên từ “" + K[i].ten + "” xuống “" + k.ten + "”")); return K.map((k) => k.ten); };
/* Mạch lôgic, kí hiệu theo sách Tin học 11 (Hình 4.7): cổng AND lưng thẳng, đầu nửa hình tròn; cổng OR lưng cong, đầu nhọn; cổng XOR như OR, thêm một cung
   thứ hai cách lưng 8; cổng NOT là tam giác có vòng tròn nhỏ ở đỉnh. Lối vào ở một phần tư và ba phần tư lưng cổng, lối ra ở đầu cổng. Dây nối là đoạn ngang
   hoặc dọc, nối nhau ở đầu mút; lối vào của mạch là chữ thường bên trái, lối ra là chữ R bên phải. Trả về { vao, cong: [loại], ham(giá trị) → 0, 1 }. */
const CONG = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NOT: (a) => 1 - a };
const docMach = (svg, at) => {
  const cong = [], cung = [], so_ = (m) => m.slice(1).map(Number), day = doan(svg).map((l) => [[l.x1, l.y1], [l.x2, l.y2]]), k = (p) => p[0] + "," + p[1];
  [...svg.matchAll(/<path d="([^"]*)"/g)].forEach(([, d]) => { let m;
    if ((m = /^M (\S+) (\S+) H (\S+) A (\S+) (\S+) 0 0 1 (\S+) (\S+) H (\S+) Z$/.exec(d))) { const [x, y, xm, r, r2, xm2, y2, x2] = so_(m); assert.ok(r === r2 && xm === xm2 && x2 === x && y2 === y + 2 * r && xm > x, at + ": cổng AND vẽ sai"); cong.push({ loai: "AND", x, y, r, vao: [[x, y + r / 2], [x, y + 1.5 * r]], ra: [xm + r, y + r] }); }
    else if ((m = /^M (\S+) (\S+) Q (\S+) (\S+) (\S+) (\S+) Q (\S+) (\S+) (\S+) (\S+) Q (\S+) (\S+) (\S+) (\S+) Z$/.exec(d))) { const v = so_(m), [x, y] = v, r = (v[5] - y) / 2, L = v[8] - x; assert.ok(r > 0 && L > 0 && v[2] === x + 12 && v[3] === y + r && v[4] === x && gan(v[6], x + 0.6 * L) && v[7] === y + 2 * r && v[9] === y + r && gan(v[10], x + 0.6 * L) && v[11] === y && v[12] === x && v[13] === y, at + ": cổng OR vẽ sai"); cong.push({ loai: "OR", x, y, r, vao: [[x + 4.5, y + r / 2], [x + 4.5, y + 1.5 * r]], ra: [x + L, y + r] }); }
    else if ((m = /^M (\S+) (\S+) Q (\S+) (\S+) (\S+) (\S+)$/.exec(d))) cung.push(so_(m)); else assert.fail(at + ": hình lạ trong mạch lôgic: " + d); });
  cung.forEach(([x, y, xc, yc, x2, y2]) => { const g = mot(cong.filter((c) => c.loai === "OR" && c.x === x + 8 && c.y === y), at + ": cung thứ hai của cổng XOR"); assert.ok(xc === x + 12 && yc === y + g.r && x2 === x && y2 === y + 2 * g.r, at + ": cổng XOR vẽ sai"); g.loai = "XOR"; g.vao = g.vao.map(([a, b]) => [a - 8, b]); });
  const tron = tags(svg, "circle"); tags(svg, "polygon").map((p) => diem(p.points)).forEach((p) => { assert.ok(p.length === 3 && p[0][0] === p[1][0] && p[2][1] === (p[0][1] + p[1][1]) / 2 && p[2][0] > p[0][0], at + ": tam giác của cổng NOT"); mot(tron.filter((c) => +c.r === 5 && +c.cx === p[2][0] + 5 && +c.cy === p[2][1]), at + ": vòng tròn của cổng NOT"); cong.push({ loai: "NOT", vao: [[p[0][0], p[2][1]]], ra: [p[2][0] + 10, p[2][1]] }); });
  assert.equal(tron.length, cong.filter((g) => g.loai === "NOT").length, at + ": vòng tròn chỉ ở cổng NOT"); assert.ok(day.every(([p, q]) => (p[0] === q[0]) !== (p[1] === q[1])), at + ": dây nối ngang hoặc dọc");
  day.forEach((a, i) => a.forEach((p) => day.forEach(([u, v], j) => assert.ok(i === j || k(p) === k(u) || k(p) === k(v) || kcDoan(p, u, v) > 0.05, at + ": đầu dây chạm giữa một dây khác"))));
  const cha = day.map((_, i) => i), goc = (i) => (cha[i] === i ? i : (cha[i] = goc(cha[i]))); day.forEach((a, i) => day.forEach((b, j) => { if (i < j && a.some((p) => b.some((q) => k(p) === k(q)))) cha[goc(i)] = goc(j); }));
  const luoi = (p) => { const i = day.findIndex((d) => d.some((q) => k(q) === k(p))); assert.ok(i >= 0, at + ": chân cổng có dây nối"); return goc(i); }, nguon = new Map(), chan = new Set(), vao = []; let ra = null;
  texts(svg).forEach((t) => { const trai = t.anchor === "end", d = mot(day.flat().filter((p) => p[1] === t.y - 5 && p[0] === (trai ? t.x + 6 : t.x - 6)), at + ": đầu dây cạnh chữ " + t.t); chan.add(k(d)); if (trai) { assert.ok(/^[a-z]$/.test(t.t) && !vao.includes(t.t), at + ": tên lối vào"); vao.push(t.t); nguon.set(luoi(d), { vao: t.t }); } else { assert.ok(t.t === "R" && ra === null, at + ": lối ra R"); ra = luoi(d); } });
  cong.forEach((g) => { const n_ = luoi(g.ra); assert.ok(!nguon.has(n_), at + ": một lưới dây có hai nguồn"); nguon.set(n_, { cong: g }); chan.add(k(g.ra)); g.luoi = g.vao.map((p) => { chan.add(k(p)); return luoi(p); }); });
  assert.ok(ra !== null && day.every((_, i) => nguon.has(goc(i))) && day.every((d) => d.every((p) => chan.has(k(p)) || day.filter((e) => e.some((q) => k(q) === k(p))).length >= 2)), at + ": dây nào cũng nối đủ hai đầu, có nguồn");
  const tinh = (n_, g, sau) => { assert.ok(sau < 20, at + ": mạch có vòng"); const s = nguon.get(n_); return s.vao ? g[s.vao] : CONG[s.cong.loai](...s.cong.luoi.map((m) => tinh(m, g, sau + 1))); };
  return xong(svg, at, { vao: vao.sort(), cong: cong.map((g) => g.loai).sort(), ham: (g) => tinh(ra, g, 0) });
};
// biểu thức lôgic viết bằng chữ (“(x AND y) OR (NOT z)”) → hàm; mọi bộ giá trị 0, 1 của các đầu vào
const docBieuThuc = (s) => { const t = s.match(/[()]|[A-Za-z]\w*/g); let i = 0; const hai = (k) => (k === "NOT" ? null : CONG[k]);
  const mot_ = () => { const k = t[i++]; if (k === "NOT") { const f = mot_(); return (g) => 1 - f(g); } if (k === "(") { const f = bt(); assert.equal(t[i++], ")", "biểu thức thiếu ngoặc: " + s); return f; } return (g) => { assert.ok(k in g, "biểu thức có đầu vào lạ: " + k); return g[k]; }; };
  const bt = () => { let f = mot_(); while (hai(t[i])) { const c = hai(t[i++]), a = f, b = mot_(); f = (g) => c(a(g), b(g)); } return f; }; const f = bt(); assert.equal(i, t.length, "biểu thức đọc chưa hết: " + s); return f; };
const boGiaTri = (ten_) => ten_.reduce((r, t) => r.flatMap((g) => [0, 1].map((v) => Object.assign({}, g, { [t]: v }))), [{}]);
/* Cây thư mục: thư mục gốc ở trên, một đường dọc từ đáy gốc, mỗi thư mục con nối vào đường dọc bằng một đoạn ngang; tên các tệp viết bên phải thư mục chứa. */
const docCay = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height })).sort((a, b) => a.y0 - b.y0), T = texts(svg), L = doan(svg), truc = mot(L.filter((l) => l.x1 === l.x2), at + ": đường dọc"), ngang = L.filter((l) => l.y1 === l.y2), trongO = (k) => mot(T.filter((t) => { const h = hopChu(t); return h[0] >= k.x0 && h[2] <= k.x1 && h[1] >= k.y0 && h[3] <= k.y1; }), at + ": tên thư mục").t;
  const [goc, ...con] = K, ra = { goc: trongO(goc), con: {} }; assert.ok(truc.y1 === goc.y1 && truc.x1 > goc.x0 && truc.x1 < goc.x1 && ngang.length === con.length && truc.y2 === Math.max(...ngang.map((l) => l.y1)), at + ": đường dọc đi từ thư mục gốc");
  con.forEach((k) => { mot(ngang.filter((l) => l.x1 === truc.x1 && l.x2 === k.x0 && l.y1 === (k.y0 + k.y1) / 2), at + ": nhánh của thư mục con"); ra.con[trongO(k)] = mot(T.filter((t) => t.x > k.x1 && t.x - k.x1 < 16 && t.y > k.y0 && t.y < k.y1), at + ": tệp trong thư mục").t.split(", "); });
  assert.equal(T.length, 1 + 2 * con.length, at + ": không có chữ thừa"); return xong(svg, at, ra);
};
/* Mặt cắt hai tấm hàn với nhau: hai hình chữ nhật là hai tấm, tam giác tô màu là mối hàn. Trả về kiểu liên kết: chữ T (tấm đứng đặt vào giữa mặt tấm nằm), góc (đặt
   ở mép), chồng (hai tấm nằm đè mép lên nhau), giáp mối (hai tấm cùng một mặt phẳng). */
const docHan = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x0: +r.x, y0: +r.y, x1: +r.x + +r.width, y1: +r.y + +r.height, w: +r.width, h: +r.height })), M = tags(svg, "polygon").map((p) => { assert.equal(p.fill, "acc", at + ": mối hàn tô màu"); return diem(p.points); }); assert.ok(K.length === 2 && M.length >= 1, at + ": hai tấm, có mối hàn");
  const nam = K.filter((k) => k.w > k.h), dung = K.filter((k) => k.h > k.w); if (nam.length === 2) return xong(svg, at, nam[0].y0 === nam[1].y0 ? "giáp mối" : "chồng");
  const a = mot(nam, at + ": tấm nằm"), b = mot(dung, at + ": tấm đứng"); assert.equal(b.y1, a.y0, at + ": tấm đứng đặt lên mặt tấm nằm");
  M.forEach((p) => assert.ok(p.some((d) => d[1] === a.y0 && (d[0] === b.x0 || d[0] === b.x1)) && p.some((d) => d[1] < a.y0 && (d[0] === b.x0 || d[0] === b.x1)) && p.some((d) => d[1] === a.y0 && (d[0] < b.x0 || d[0] > b.x1)), at + ": mối hàn nằm ở góc giữa hai tấm"));
  const giua = (b.x0 + b.x1) / 2, le = Math.min(giua - a.x0, a.x1 - giua) / a.w; assert.ok(b.x0 >= a.x0 && b.x1 <= a.x1, at + ": tấm đứng nằm trên tấm kia"); return xong(svg, at, le > 0.3 ? "chữ T" : "góc");
};
/* Trục bậc nhìn ngang: mỗi đoạn trục là một hình chữ nhật, chung đường tâm (nét đứt); đường kích thước có mũi tên ở hai đầu, chữ “Øk” ở đường dọc, số ở đường ngang.
   Kích thước ghi phải khớp hình (mọi số đo cùng một tỉ lệ). Trả về [{ d, l }] từ trái sang phải. */
const docTrucBac = (svg, at) => {
  const K = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })).sort((a, b) => a.x - b.x), T = texts(svg), D = tags(svg, "polygon").map((p) => diem(p.points)[0]), KT = doan(svg, (l) => !l["stroke-dasharray"]).filter((l) => [[l.x1, l.y1], [l.x2, l.y2]].every((p) => D.some((q) => kc(p, q) < 0.05)));
  const tam = mot(doan(svg, (l) => l["stroke-dasharray"]), at + ": đường tâm"); assert.ok(K.every((k, i) => Math.abs(k.y + k.h / 2 - tam.y1) < 0.05 && (!i || Math.abs(K[i - 1].x + K[i - 1].w - k.x) < 0.05)) && T.length === 2 * K.length && KT.length === 2 * K.length, at + ": các đoạn trục nối tiếp, chung đường tâm, đủ kích thước");
  const ra = K.map((k) => { const doc = mot(KT.filter((l) => l.x1 === l.x2 && Math.abs(l.y1 - k.y) < 0.05 && Math.abs(l.y2 - k.y - k.h) < 0.05), at + ": đường kích thước của đường kính"), ngang = mot(KT.filter((l) => l.y1 === l.y2 && Math.abs(l.x1 - k.x) < 0.05 && Math.abs(l.x2 - k.x - k.w) < 0.05), at + ": đường kích thước của chiều dài");
    const td = mot(T.filter((t) => /^Ø/.test(t.t) && Math.abs(t.y - 5 - tam.y1) < 0.05 && Math.abs(Math.abs(t.x - doc.x1) - 6) < 0.05), at + ": số đường kính"), tl = mot(T.filter((t) => t.anchor === "middle" && Math.abs(t.x - (ngang.x1 + ngang.x2) / 2) < 0.05 && t.y > ngang.y1 && t.y - ngang.y1 < 20), at + ": số chiều dài"); return { d: val(td.t.slice(1)), l: val(tl.t), kd: k.h, kl: k.w }; });
  const tl = ra[0].kd / ra[0].d; ra.forEach((r) => assert.ok(gan(r.kd / r.d, tl, 0.002) && gan(r.kl / r.l, tl, 0.002), at + ": kích thước ghi khớp hình vẽ")); return xong(svg, at, ra.map(({ d, l }) => ({ d, l })));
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
// thang chấm có “mỗi … 0,25 điểm”: số ý × 0,25 bằng điểm của dòng
const moiY = (q, ...SO) => { const d = q.rubric.filter((r) => /mỗi [^()]*0,25 điểm/.test(r.c)); assert.equal(d.length, SO.length, "số dòng thang chấm chia theo ý"); d.forEach((r, i) => assert.equal(r.p, SO[i] * 0.25, "điểm của dòng “" + r.c.slice(0, 40) + "”")); };
const BO_XU_LI = ["Bộ số học và lôgic", "Bộ điều khiển"], VIEC_KHOI = { "Bộ điều khiển": /^Điều phối các bộ phận/, "Bộ số học và lôgic": /^Cộng, trừ, so sánh/, "Thiết bị ra": /^Đưa kết quả tính được ra màn hình/, "Thiết bị vào": /^Nhận dữ liệu từ bàn phím/ };
const DUONG_DU_LIEU = ["Bộ nhớ ngoài → Bộ nhớ trong", "Bộ nhớ trong → Bộ nhớ ngoài", "Bộ nhớ trong → Bộ xử lí", "Bộ xử lí → Bộ nhớ trong", "Bộ xử lí → Thiết bị ra", "Thiết bị vào → Bộ xử lí"];
// màu, thử đập búa, khối lượng riêng (g/cm³) của gang xám, đồng (Bài 4)
const VAT_LIEU = { gang: { mau: "xám", dap: "vỡ", D: [6.8, 7.4] }, "đồng": { mau: "đỏ", dap: "bẹp", D: [8.7, 9] } }, GANG_C = 2.14;
const CHECKS = TRA.map(([id, has, dung]) => ({ id, has, right: (q) => (q.type === "tf4" ? [...dung].map((k) => k === "Đ") : luaChon(q, dung)) })).concat([
  // ---- Tin học, Đề 1 ----
  { id: "ti1", has: "phần mềm văn phòng cho 40 máy tính", right: (q) => { const [n_, k] = so(q.q, "phần mềm văn phòng cho # máy tính, năm sau thêm # máy nữa"), [g] = so(q.q, "mỗi máy một giấy phép giá # triệu đồng"), [p] = so(q.q, "cài đặt và hướng dẫn một lần hết # triệu đồng"); assert.ok(/số liệu tự đặt/.test(q.q) && /Tính cả hai năm/.test(q.q)); return (n_ + k) * g - p; } },
  { id: "ti1", has: "Hình vẽ sơ đồ khối của máy tính", right: (q) => { const { khoi, mui } = docKhoi(q.svg, "sơ đồ máy tính"), xl = mot(khoi.filter((k) => k.chua.length), "khối chứa khối khác"), con = xl.chua.map((k) => k.ten); assert.equal(xl.ten, "Bộ xử lí"); assert.deepEqual(mui.map((m) => m.tu + " → " + m.den).sort(), DUONG_DU_LIEU);
    const thieu = mot(BO_XU_LI.filter((t) => !con.includes(t)), "phần còn thiếu của bộ xử lí"); assert.deepEqual(con.sort(), ["(?)", ...BO_XU_LI.filter((t) => t !== thieu)]); coX(q, thieu.toLowerCase()); return xet(q, Object.keys(VIEC_KHOI).map((k) => [VIEC_KHOI[k], () => k === thieu])); } },
  { id: "ti1", has: "có ba đầu vào x, y, z", right: (q) => { const m = docMach(q.svg, "mạch lôgic ba đầu vào"), f = docBieuThuc(/R = (.*?)\. /.exec(q.x)[1]), B = boGiaTri(m.vao); assert.deepEqual([m.vao, m.cong], [["x", "y", "z"], ["AND", "NOT", "OR"]]); assert.ok(B.every((g) => f(g) === m.ham(g)), "biểu thức ở lời giải đúng với hình"); return B.filter((g) => m.ham(g)).length; } },
  { id: "ti1", has: "được in ở độ phân giải 300 dpi", right: (q) => { const [n_, d] = so(q.q, "rộng # điểm ảnh được in ở độ phân giải # dpi"), [i] = so(q.q, "1 inch = # cm"); assert.equal(i, 2.54); return (n_ / d) * i; } },
  { id: "ti1", has: "Video của nhóm nặng 900 MB", right: (q) => { const [m] = so(q.q, "nặng # MB"), [v] = so(q.q, "gửi đi được # megabit mỗi giây"), [b] = so(q.q, "1 byte = # bit"); assert.equal(b, 8); return (m * b) / v / 60; } },
  { id: "ti1", has: "Hình vẽ cây thư mục của Bình", right: (q) => { const c = docCay(q.svg, "cây thư mục"), nop = Object.values(c.con).flat().filter((t) => /^BaiNop/.test(t)).sort(); assert.ok(nop.length === 2 && /xem được hai bài đã nộp mà không thấy bản nháp và nhật kí/.test(q.q));
    // làm theo từng lựa chọn (chuyển một tệp sang thư mục khác, rồi chia sẻ các thư mục) → các tệp cô giáo xem được
    const xem = (o) => { const [, tep, den, cs] = /^(?:Chuyển (\S+) sang (\S+)|Không chuyển tệp nào), chia sẻ (.+)$/.exec(o), con = Object.fromEntries(Object.entries(c.con).map(([k, v]) => [k, v.filter((t) => t !== tep)])); if (tep) { assert.ok(con[den] && Object.values(c.con).flat().includes(tep), "tệp, thư mục có trong hình: " + o); con[den].push(tep); }
      return cs.split(" và ").flatMap((t) => { assert.ok(t === c.goc || con[t], "thư mục có trong hình: " + t); return t === c.goc ? Object.values(con).flat() : con[t]; }).sort().join(", "); }; return mot(q.o.filter((o) => xem(o) === nop.join(", ")), "cách làm chỉ cho xem hai bài đã nộp"); } },
  { id: "ti1", has: "Hộp thư của Lan có 130 thư", right: (q) => { const [t] = so(q.q, "Hộp thư của Lan có # thư"), [a, b, c] = so(q.q, "“Học tập” gán cho # thư, “Gia đình” gán cho # thư, trong đó có # thư mang cùng lúc hai nhãn"); assert.ok(c < Math.min(a, b) && /chỉ dùng hai nhãn/.test(q.q) && /xoá nhãn “Gia đình” \(chỉ xoá nhãn, thư vẫn còn\)/.test(q.q)); return t - (a + b - c) + (b - c); } },
  { id: "ti1", has: "Mẹ bạn nhận được tin nhắn", essay: (q) => { const [a] = so(q.q, "Chuyển trước # đồng phí vận chuyển"), [b] = so(q.q, "dù # đồng nhỏ hơn giá chiếc xe"), [c] = so(q.x, "chuyển xong là mất # đồng"), [d] = so(q.x, "rồi đòi chuyển # đồng"); assert.ok(a === b && a === c && a === d, "số tiền ghi giống nhau"); moiY(q, 2, 2, 2); assert.ok(/không tham gia/.test(q.x) && /nộp phí rồi mới giao/.test(q.x), "bài gợi ý nêu hai dấu hiệu"); } },
  // ---- Tin học, Đề 2 ----
  { id: "ti2", has: "Bảng trong hình ghi thông số của hai máy tính", right: (q) => { const C = theoCot(docBang(q.svg, "bảng hai máy tính")), M_ = (t) => { const m = C["Máy " + t], o = /^(HDD|SSD), (\d+) (GB|TB)$/.exec(m["Ổ lưu trữ"]); return { ghz: so(m["Bộ xử lí"], "# GHz")[0], loi: so(m["Bộ xử lí"], "GHz, # lõi")[0], ram: so(m.RAM, "# GB")[0], ssd: o[1] === "SSD", o: +o[2] * (o[3] === "TB" ? 1024 : 1) }; };
    assert.equal(M_("A").ghz, M_("B").ghz, "hai máy cùng tần số"); return xetY(q, [[/^Máy (\w) có nhiều đơn vị xử lí hơn máy (\w)\.$/, (m) => M_(m[1]).loi > M_(m[2]).loi], [/^Máy (\w) có bộ nhớ trong lớn hơn máy (\w)\.$/, (m) => M_(m[1]).ram > M_(m[2]).ram], [/^Máy (\w) đọc tệp trong ổ lưu trữ nhanh hơn máy (\w)\.$/, (m) => M_(m[1]).ssd && !M_(m[2]).ssd], [/^Máy (\w) cất được nhiều tệp lâu dài hơn máy (\w)\.$/, (m) => M_(m[1]).o > M_(m[2]).o]]); } },
  { id: "ti2", has: "Cộng hai số nhị phân", right: (q) => { const [, a, b] = /số nhị phân ([01]+) và ([01]+) rồi/.exec(q.q), t = parseInt(a, 2) + parseInt(b, 2); coX(q, "được " + t.toString(2) + ",", `= ${parseInt(a, 2)}, số ${b}`, `= ${parseInt(b, 2)}.`, `${parseInt(a, 2)} + ${parseInt(b, 2)}`); return t; } },
  { id: "ti2", has: "Cho mạch lôgic như hình", right: (q) => { const m = docMach(q.svg, "mạch XOR, AND"), B = boGiaTri(m.vao); assert.deepEqual([m.vao, m.cong], [["a", "b", "c"], ["AND", "XOR"]]); return xet(q, [[/^a (khác|giống) b và c = ([01])$/, (k) => B.every((g) => m.ham(g) === +((k[1] === "khác") === (g.a !== g.b) && g.c === +k[2]))]]); } },
  { id: "ti2", has: "Ổ đĩa trực tuyến miễn phí của Mai", right: (q) => { const [t, d] = so(q.q, "có # GB, đã dùng # GB"), [v] = so(q.q, "mỗi video # MB"), [k] = so(q.q, "1 GB = # MB"), x = Math.round((t - d) * k * 1e6) / 1e6; assert.equal(k, 1024); coX(q, vn(x) + " (MB)", "≈ " + vn(x / v, 2)); return Math.floor(x / v); } },
  { id: "ti2", has: "Nhóm trưởng để bài thuyết trình trên Google Drive", right: (q) => { const [, a, b, c] = /cô giáo (tự sửa lỗi) ngay trong bài, nhóm phản biện chỉ (ghi góp ý) bên lề, các lớp khác chỉ (đọc)\./.exec(q.q); return luaChon(q, `Cô giáo: ${QUYEN[a]}; phản biện: ${QUYEN[b]}; lớp khác: ${QUYEN[c]}`); } },
  { id: "ti2", has: "tìm cách nấu canh cua bằng giọng nói", right: (q) => theoBuoc(q, BUOC_TIM) },
  { id: "ti2", has: "Nhóm chat của lớp bạn vừa có hai bài đăng", essay: (q) => { moiY(q, 2, 2, 2); coThang(q, "lành mạnh", "trách nhiệm", "tôn trọng, tuân thủ pháp luật"); coX(q, "vi phạm quy tắc lành mạnh", "vi phạm quy tắc trách nhiệm"); assert.ok(q.q.includes("bốn quy tắc ứng xử: tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm."), "bốn quy tắc đúng tên ở sách"); const c = / c\) (.*)$/.exec(q.x)[1].split(/(?<=[.!?]) /); assert.ok(c.length >= 2 && c.length <= 4, "lời nhắn gợi ý ngắn"); } },
  // ---- Tin học, câu riêng ----
  { id: "tir", has: "Máy in laser in được 20 trang mỗi phút", right: (q) => { const [v] = so(q.q, "in được # trang mỗi phút"), [n_, t] = so(q.q, "in đề cho # học sinh, mỗi đề gồm # tờ in hai mặt"); return (n_ * t * 2) / v; } },
  { id: "tir", has: "Đèn mắc nối tiếp với hai rơ le", right: (q) => { const loai = Object.fromEntries([...q.q.matchAll(/(K\d) loại (thường đóng|thường mở)/g)].map((m) => [m[1], m[2]])), sang = (g) => +Object.keys(loai).every((k) => (loai[k] === "thường đóng" ? g[k] === 0 : g[k] === 1)), B = boGiaTri(Object.keys(loai)), f = docBieuThuc(/Mạch này tính (.*?)\.$/.exec(q.x)[1]);
    assert.ok(/được cấp điện là 1, không được cấp điện là 0/.test(q.q) && B.length === 4 && B.every((g) => f(g) === sang(g)), "biểu thức ở lời giải đúng với mạch"); return xet(q, [[/^K1 = ([01]) và K2 = ([01])$/, (m) => sang({ K1: +m[1], K2: +m[2] }) === 1]]); } },
  { id: "tir", has: "Bảng ghi cài đặt trang cá nhân của Khôi", right: (q) => { const C = theoCot(docBang(q.svg, "bảng quyền riêng tư"))["Ai được làm"]; assert.ok(Object.values(C).every((m) => ["Công khai", "Bạn bè", "Chỉ mình tôi"].includes(m)), "mức của từng mục"); assert.ok(/người lạ cũng nhắn tin được cho mình, còn những bài sẽ đăng thì chỉ bạn bè xem được/.test(q.q));
    // điều Khôi muốn → mức cần đặt; mục nào đang khác mức đó thì phải đổi
    const CAN = { "Nhắn tin cho Khôi": "Công khai", "Xem bài sẽ đăng": "Bạn bè" }, MUC = { "xem bài": "Xem bài sẽ đăng", "nhắn tin": "Nhắn tin cho Khôi", "đăng bài": "Đăng bài lên trang cá nhân" }, doi = Object.keys(CAN).filter((k) => C[k] !== CAN[k]).sort().join(", ");
    return mot(q.o.filter((o) => o.toLowerCase().replace(/^riêng /, "").split(" và ").map((s) => { const m = MUC[s.replace(/^mục /, "")]; assert.ok(m in C, "mục có trong bảng: " + s); return m; }).sort().join(", ") === doi), "các mục phải đổi"); } },
  // ---- Công nghệ, Đề 1 ----
  { id: "cn1", has: "Khoan bằng khoan tay, mỗi tấm thép", right: (q) => { const [a] = so(q.q, "mỗi tấm thép mất # phút"), [b] = so(q.q, "mỗi tấm chỉ mất # giây"), [n_] = so(q.q, "Khoan # tấm bằng máy"); return (n_ * (a - b / 60)) / 60; } },
  { id: "cn1", has: "hợp kim nào là gang", right: (q) => { coX(q, vn(GANG_C) + "% carbon"); return xet(q, [[/^Loại có (\S+)% carbon$/, (m) => val(m[1]) > GANG_C]]); } },
  { id: "cn1", has: "Một giá đỡ có thể tích 500 cm³", right: (q) => { const [v] = so(q.q, "có thể tích # cm³"), [a] = so(q.q, "bằng thép (# g/cm³)"), [b] = so(q.q, "hợp kim nhôm (# g/cm³)"); assert.deepEqual([a, b], [7.8, 2.7]); return (v * (a - b)) / 1000; } },
  { id: "cn1", has: "Hình vẽ mặt cắt hai tấm thép đã hàn", right: (q) => luaChon(q, "Liên kết " + docHan(q.svg, "mặt cắt mối hàn")) },
  { id: "cn1", has: "Hình vẽ một trục bậc cần tiện", right: (q) => { const t = docTrucBac(q.svg, "trục bậc"), D = Math.max(...t.map((d) => d.d)), L = sum(t.map((d) => d.l)); coX(q, `hơn ${D} mm`, `${t[0].l} + ${t[1].l} = ${L} (mm)`);
    // phôi phải lớn hơn chi tiết ở cả hai chiều; trong các phôi đủ lớn, phôi ít thép nhất là hợp lí nhất
    const P = q.o.map((o) => { const [d, l] = so(o, "Ø#, dài #"); return { o, d, l, v: d * d * l }; }), du = P.filter((p) => p.d > D && p.l > L).sort((a, b) => a.v - b.v); assert.ok(du.length === 2 && du[1].v > 2 * du[0].v && P.some((p) => p.d === D && p.l === L), "có phôi vừa đủ, phôi quá lớn và phôi bằng đúng chi tiết"); return du[0].o; } },
  { id: "cn1", has: "Đường kính trục còn lớn hơn bản vẽ 0,3 mm", right: (q) => { const { mui } = docKhoi(q.svg, "lưu đồ kiểm tra"), M_ = Object.fromEntries(mui.map((m) => [m.nhan, m.tu + " → " + m.den])); assert.deepEqual(M_, { "": "Gia công tạo hình → Kiểm tra", "(1)": "Kiểm tra → Gia công tạo hình", "(2)": "Kiểm tra → Phế phẩm", "(3)": "Kiểm tra → Xử lí bề mặt" });
    // trục còn to hơn bản vẽ: còn kim loại để cắt, nên quay lại gia công
    const di = "Kiểm tra → Gia công tạo hình"; return xet(q, [[/^Mũi tên (\(\d\)), (.+)$/, (m) => { assert.ok({ "Gia công tạo hình": /tiện thêm/, "Phế phẩm": /phế phẩm/, "Xử lí bề mặt": /xử lí bề mặt/ }[M_[m[1]].split(" → ")[1]].test(m[2]), "chữ của lựa chọn đúng với hình"); return M_[m[1]] === di; }], [/^Không theo mũi tên nào/, () => false]]); } },
  { id: "cn1", has: "làm 20 chiếc ghế băng khung thép", essay: (q) => { const GD = ["chế tạo phôi", "gia công tạo hình", "xử lí bề mặt", "lắp ráp"]; moiY(q, 4, 2, 2); GD.forEach((g) => assert.ok(q.q.includes(g) && q.x.toLowerCase().includes(g + ": "), "bài gợi ý có việc của giai đoạn " + g)); assert.ok(q.q.indexOf(GD[0]) < q.q.indexOf(GD[1]) && q.q.indexOf(GD[2]) < q.q.indexOf(GD[3]), "các giai đoạn theo thứ tự của sách"); } },
  { id: "cn1", has: "Những robot nào là robot hỗ trợ", right: (q) => { const K = docDoc(q.svg, "sơ đồ dây chuyền").filter((t) => /^R\d: /.test(t)), nhom = (t) => { const h = HO_TRO.some((r) => r.test(t)), c = CHUC_NANG.some((r) => r.test(t)); assert.ok(h !== c, "nhóm của “" + t + "”"); return h; }, ht = K.filter(nhom).map((t) => t.slice(0, 2)); assert.equal(K.length, 3); assert.ok(ht.length === 2, "hai robot hỗ trợ"); return luaChon(q, ht.join(" và ")); } },
  { id: "cn1", has: "Một dây chuyền có ba trạm nối tiếp", right: (q) => { const t = so(q.q, "tiện # giây, khoan # giây, sơn # giây"); coX(q, `cứ ${Math.max(...t)} giây`); return 3600 / Math.max(...t); } },
  { id: "cn1", has: "Hệ thống giám sát ghi nhiệt độ ổ trục", right: (q) => { const C = theoCot(docBang(q.svg, "bảng nhiệt độ")), [ng] = so(q.q, "báo động khi nhiệt độ quá # °C"), T_ = (may, gio) => val(C["Máy " + may][gio + " giờ"]), may = Object.keys(C).map((k) => k.slice(-1)), gio = Object.keys(C["Máy 1"]).map((g) => +g.split(" ")[0]); assert.ok(/số liệu tự đặt/.test(q.q));
    return xetY(q, [[/^Hệ thống đã báo động ở máy (\d) lúc (\d+) giờ\.$/, (m) => T_(m[1], m[2]) > ng], [/^Lúc (\d+) giờ, máy (\d) là máy nóng nhất\.$/, (m) => may.every((k) => k === m[2] || T_(k, m[1]) < T_(m[2], m[1]))], [/^Từ (\d+) giờ đến (\d+) giờ, ổ trục máy (\d) nóng thêm (\d+) °C\.$/, (m) => T_(m[3], m[2]) - T_(m[3], m[1]) === +m[4]],
      // tăng ở mọi lần đo tính đến lúc đó và tăng tiếp như lần đo trước thì lần sau vượt ngưỡng
      [/^Nhìn đà tăng, ngay từ (\d+) giờ đã nên cho thợ kiểm tra máy (\d)\.$/, (m) => { const g = gio.filter((x) => x <= +m[1]), v = g.map((x) => T_(m[2], x)); return v.slice(1).every((x, i) => x > v[i]) && v[v.length - 1] * 2 - v[v.length - 2] > ng; }]]); } },
  { id: "cn1", has: "máy nén khí chạy không tải", right: (q) => { const [t] = so(q.q, "chạy không tải # giờ mỗi ngày"), [p] = so(q.q, "tốn công suất # kW"), [n_] = so(q.q, "Trong # ngày"); return p * t * n_; } },
  // ---- Công nghệ, Đề 2 ----
  { id: "cn2", has: "Bảng ghi kết quả thử bốn mẫu vật liệu", right: (q) => { const B = docBang(q.svg, "bảng thử vật liệu"); assert.deepEqual(B[0], ["Mẫu", "Màu", "Khi đập búa", "g/cm³"]); const M_ = Object.fromEntries(B.slice(1).map((r) => [r[0], { mau: r[1], dap: r[2], D: val(r[3]) }])), hop = (m, v) => m.mau === v.mau && m.dap === v.dap && m.D >= v.D[0] && m.D <= v.D[1];
    return xetY(q, [[/^Mẫu (\d) giòn hơn mẫu (\d)\.$/, (m) => M_[m[1]].dap === "vỡ" && M_[m[2]].dap === "bẹp"], [/^Mẫu (\d) là một kim loại nhẹ\.$/, (m) => M_[m[1]].mau !== "trong suốt" && M_[m[1]].dap === "bẹp" && M_[m[1]].D < 5], [/^Mẫu (\d) có thể là (gang|đồng)\.$/, (m) => hop(M_[m[1]], VAT_LIEU[m[2]])]]); } },
  { id: "cn2", has: "nắp cống bằng gang trong khuôn cát", right: (q) => theoBuoc(q, BUOC_DUC) },
  { id: "cn2", has: "Tiện dọc một trục dài 180 mm", right: (q) => { const [l] = so(q.q, "trục dài # mm"), [n_] = so(q.q, "quay # vòng/phút"), [f] = so(q.q, "mỗi vòng dao tiến được # mm"); return l / (n_ * f); } },
  { id: "cn2", has: "tỉ lệ bị loại ở hai lần kiểm tra", right: (q) => { const K = docDoc(q.svg, "sơ đồ tỉ lệ loại"), [p] = so(K[0], "# phôi"), [p2] = so(q.q, "Đưa vào # phôi"), loai = K.filter((t) => /^Kiểm tra lần/.test(t)).map((t) => so(t, ": loại #%")[0]), [k] = so(K[K.length - 1], "Lắp # chiếc thành 1 bộ"); assert.ok(p === p2 && loai.length === 2 && K.length === 5 && K[2] === "Gia công tạo hình" && /số liệu tự đặt/.test(q.q)); const con = loai.reduce((x, l) => { const y = Math.round(x * (100 - l)) / 100; assert.ok(Number.isInteger(y), "số chiếc còn lại là số nguyên"); return y; }, p); return con / k; } },
  { id: "cn2", has: "Robot hàn xong một khung trong 3 phút", right: (q) => { const [a, h] = so(q.q, "Robot hàn xong một khung trong # phút và chạy # giờ mỗi ngày"), [b, g] = so(q.q, "Một thợ hàn xong một khung trong # phút và làm # giờ mỗi ngày"); return ((h * 60) / a) / ((g * 60) / b); } },
  { id: "cn2", has: "Nhà máy muốn biết trước lúc nào ổ trục", right: (q) => theoBuoc(q, BUOC_DL) },
  // ---- Công nghệ, câu riêng ----
  { id: "cnr", has: "Vỏ hộp bằng thép nặng 4,68 kg", right: (q) => { const [m] = so(q.q, "nặng # kg"), [a] = so(q.q, "Thép có khối lượng riêng # g/cm³"), [b] = so(q.q, "composite có khối lượng riêng # g/cm³"); return Math.round(((m * 1000) / a) * b * 1e6) / 1e9; } },
  { id: "cnr", has: "Tiện mặt côn cần kết hợp hai chuyển động", right: (q) => { const [n_, d] = so(q.q, "chạy dao ngang # mm/vòng và chạy dao dọc # mm/vòng"); assert.ok(/hai chuyển động vuông góc/.test(q.q)); return Math.hypot(n_, d); } },
  { id: "cnr", has: "làm một lỗ ren cho bu lông M8", right: (q) => { const K = docDoc(q.svg, "sơ đồ làm lỗ ren"), [, m] = /bu lông M(\d+) .*đường kính ren (\d+) mm/.exec(q.q); assert.ok(new RegExp("đường kính ren " + m + " mm").test(q.q)); assert.deepEqual(K, ["Lấy dấu tâm lỗ", "(?)", "Cắt ren trong lỗ", "Vặn thử bu lông"]);
    // ren cắt vào thành lỗ: lỗ khoan phải nhỏ hơn đường kính ren
    return xet(q, [[/^Khoan lỗ (nhỏ|to) hơn (\d+) mm một chút$/, (k) => { assert.equal(k[2], m); return k[1] === "nhỏ"; }], [/^Khoan lỗ đúng bằng (\d+) mm$/, (k) => { assert.equal(k[1], m); return false; }], [/^Mài nhẵn mặt sau/, () => false]]); } },
  { id: "cnr", has: "Xưởng nhận đơn 600 chi tiết mẫu mới", right: (q) => { const [n_] = so(q.q, "nhận đơn # chi tiết"), [a, b] = so(q.q, "Máy thứ nhất mất # phút chuẩn bị rồi làm # giây mỗi chi tiết"), [c, d] = so(q.q, "Máy thứ hai mất # phút chuẩn bị rồi làm # giây mỗi chi tiết"), x = a + (n_ * b) / 60, y = c + (n_ * d) / 60; assert.ok(y < x, "máy thứ hai xong trước"); return x - y; } }
]);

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
// câu nào cũng phải được tính lại, đọc lại hay đối chiếu với bảng ở trên
MON.forEach((m) => m.kho.forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => mot(MON.flatMap((m) => m.kho).filter((q) => q.q.includes(has)), has).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const doiNhan = (s, a, b) => doi(doi(doi(s, ">" + a + "<", ">§<"), ">" + b + "<", ">" + a + "<"), ">§<", ">" + b + "<");
  const mt = hinh("Hình vẽ sơ đồ khối của máy tính"), m1 = hinh("có ba đầu vào x, y, z"), m2 = hinh("Cho mạch lôgic như hình"), ct = hinh("Hình vẽ cây thư mục của Bình"), hn = hinh("Hình vẽ mặt cắt hai tấm thép"), tb = hinh("Hình vẽ một trục bậc"), ld = hinh("Đường kính trục còn lớn hơn bản vẽ"), sd = hinh("tỉ lệ bị loại ở hai lần kiểm tra"), nd = hinh("Hệ thống giám sát ghi nhiệt độ");
  assert.ok(docKhoi(doiNhan(mt, "vào", "ra"), "thử").mui.some((m) => m.tu === "Thiết bị ra" && m.den === "Bộ xử lí")); assert.throws(() => docKhoi(doi(mt, 'x2="90" y2="66"', 'x2="84" y2="66"'), "thử"), /đường nối vào đầu mũi tên/); assert.throws(() => docKhoi(doi(mt, 'points="98,66 90,62 90,70"', 'points="98,66 90,58 90,74"') + '<line x1="0" y1="0" x2="1" y2="1" stroke="ink"/>', "thử"), /đường nối nào cũng có một đầu mũi tên/);
  assert.equal(docKhoi(doiNhan(ld, "(1)", "(2)"), "thử").mui.find((m) => m.nhan === "(1)").den, "Phế phẩm"); assert.throws(() => docKhoi(doi(ld, '<text x="110" y="94"', '<text x="40" y="60"'), "thử"), /đứng cạnh một mũi tên/);
  assert.deepEqual(docDoc(doiNhan(sd, "500 phôi", "Gia công tạo hình"), "thử").slice(0, 3), ["Gia công tạo hình", "Kiểm tra lần 1: loại 4%", "500 phôi"]); assert.throws(() => docDoc(doi(sd, '<rect x="10" y="51"', '<rect x="4" y="51"'), "thử"), /thẳng hàng|tràn|mũi tên/);
  assert.equal(docMach(m1, "thử").ham({ x: 0, y: 0, z: 1 }), 0); assert.equal(docMach(doiNhan(m1, "x", "z"), "thử").ham({ x: 0, y: 0, z: 1 }), 1); assert.throws(() => docMach(m1.replace(/<circle[^>]*>/, ""), "thử"), /vòng tròn của cổng NOT/); assert.throws(() => docMach(m2.replace(/<path d="M 92 [^>]*>/, ""), "thử"), /chân cổng có dây nối/); assert.throws(() => docMach(doi(m2, 'x2="184" y2="52.5"', 'x2="184" y2="50"'), "thử"), /dây nối|đầu dây|nối đủ/);
  assert.equal(docBieuThuc("(a XOR b) AND c")({ a: 1, b: 0, c: 1 }), 1); assert.equal(docBieuThuc("NOT a OR b")({ a: 1, b: 0 }), 0); assert.throws(() => docBieuThuc("(a AND b")({ a: 1, b: 1 }), /thiếu ngoặc/);
  assert.deepEqual(docCay(doiNhan(ct, "Thang9", "Rieng"), "thử").con.Rieng, ["BaiNop1"]); assert.throws(() => docCay(doi(ct, 'x1="26" y1="58" x2="50"', 'x1="26" y1="58" x2="44"'), "thử"), /nhánh của thư mục con/);
  assert.equal(docHan(doi(hn, 'x="50" y="104" width="200"', 'x="137" y="104" width="113"'), "thử"), "góc"); assert.equal(docHan(doi(hn, 'x="137" y="14" width="26" height="90"', 'x="137" y="78" width="160" height="26"'), "thử"), "chồng"); assert.throws(() => docHan(doi(hn, 'x="137" y="14" width="26" height="90"', 'x="137" y="14" width="26" height="80"'), "thử"), /đặt lên mặt tấm nằm/);
  assert.throws(() => docTrucBac(doi(tb, ">Ø40<", ">Ø45<"), "thử"), /khớp hình vẽ/); assert.throws(() => docTrucBac(doiNhan(tb, "30", "50"), "thử"), /khớp hình vẽ/);
  assert.equal(docBang(doi(nd, ">82<", ">62<"), "thử")[4][2], "62"); assert.throws(() => chuHinh(doi(nd, ">Máy 1<", ">Nhiệt độ ổ trục máy 1<"), "thử"), /tràn|đè/);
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
const boDonVi = (s) => s.replace(/ \((?:triệu đồng|inch|cm|mm|cm³|megabit|MB|GB|trang|thư|giây|phút|giờ|chiếc|bộ|khung|chi tiết|kWh|kg|g|°C)\)/g, "");
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(boDonVi(s), ten.get(q)); })));
assert.ok(soPhep >= 40, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
["14 × 25 000 = 340 000", "240 : 16 = 25", "7 − (−5) = 2"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình", "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông",
  "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).map((s) => (/nhị phân/.test(q.q) ? s.replace(/\b[01]{4,}\b/g, "") : s)).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1969, 1991; số nhị phân viết liền)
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
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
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
  // chủ đề là tên bài, tên chương của mục lục (README của cuốn ở OnUp-Book), tên hai bài ghép lại hay tên rút gọn; các bài của chủ đề đúng là các bài thuộc mục đó
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md"), boSo = (s) => s.replace(/^(?:Bài \d+|Chương [IVX]+)\. /u, "").toLowerCase(), tuTen = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  m.BAI.forEach(([t, , muc]) => { const a = tuTen(t), b = tuTen([].concat(muc).map(boSo).join(" ")); let k = 0; b.forEach((w) => { if (w === a[k]) k++; }); assert.equal(k, a.length, m.ma + ": chủ đề lấy chữ của mục trong mục lục, theo thứ tự: " + t); });
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), BL = {}; let muc = "";
    md.slice(md.indexOf("## Mục lục")).split("\n").forEach((d) => { const c = d.split("|").map((x) => x.trim()); if (!/^page-\d+$/.test(c[2] || "")) return;
      c[3].split(" · ").forEach((x) => { const s = x.replace(/\*\*/g, ""), b = /^Bài (\d+)\. (.+)$/.exec(s); if (b) BL[b[1]] = { ten: b[2], muc }; else muc = s; }); });
    m.BAI.forEach(([t, bai, x]) => { const thuoc = Object.keys(BL).map(Number).filter((k) => [].concat(x).some((y) => BL[k].muc === y || "Bài " + k + ". " + BL[k].ten === y) && !m.KHONG[k]); assert.deepEqual(thuoc, bai, m.ma + ": các bài của chủ đề “" + t + "” theo mục lục"); });
    Object.entries(m.KHONG).forEach(([k, r]) => assert.ok(BL[k] && r.test(BL[k].ten), m.ma + ": Bài " + k + " là bài không có chủ đề riêng"));
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; thêm câu sắp xếp
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "order", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn có đáp án là số");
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck1.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của các kho Tin học
   lớp 6–10, 12, Công nghệ lớp 8–10, 12 (cả câu “Lớp 11 · …” của đề thi thử) hay của mọi kho lớp 11 khác, và số cặp chung từ một nửa số cặp của câu ít
   cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
{
  const CUM = ["mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "bao nhiêu", "sau đây", "số liệu tự đặt", "bạn hãy", "cho đúng thứ tự"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/\p{L}+(?:-\p{L}+)+/gu, (x) => x.replace(/-/g, "")).replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-tin.js", "7-tin.js", "8-tin.js", "9-tin.js", "10-tin.js", "12-tin.js", "8-congnghe.js", "9-congnghe.js", "10-congnghe.js", "12-congnghe.js"].concat([...new Set(BANKS.map((b) => b.file))].filter((f) => /^11-/.test(f)));
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && !(df[c] >= 0.03 * tat.length))); };
  const gan_ = [], khac = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); khac.forEach((p) => { let k = 0; for (const x of c) if (p.c.has(x)) k++; if (k >= 4 && k >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${[...c].filter((x) => p.c.has(x)).join(", ")}`); }); }));
  // đã xem (Phiên BS12-tn): hai câu cũ cùng cộng hai số nhị phân nhưng khác số, một câu hỏi kết quả ở hệ thập phân; thêm câu ôn thêm của Tin học, Công nghệ 12 làm
  // cặp “cộng hai”, “số nhị”… xuống dưới 3% số câu đem so nên cặp câu này mới bị báo
  const GAN_DA_XEM = ["ti2#9 ~ tin12-tn-de2"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["bạn nhận được", "người hỗ trợ", "hỗ trợ kĩ", "trợ kĩ thuật", "nhà cung cấp", "cung cấp dịch", "cấp dịch vụ", "bản vẽ và", "điều khiển số", "kiểm tra máy", "bị nung nóng"]);
// đã xem (Phiên N11-ck1-tin-congnghe): bảng thông số chỉ nói dung lượng RAM của hai máy, không nói dữ liệu trong RAM mất khi tắt máy
const DA_XEM = ["ti2#8 → ti1#7: ram"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Linus Torvalds", "Google Drive", "Google Docs", "Internet of Things"];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_TI, ...CHU_CN, "mỗi ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "số liệu tự đặt", "xếp lại các việc sau cho đúng thứ tự", "một số câu cần máy tính cầm tay", CUOI];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các
   chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG; đáp án chỉ có số hay “(k)” thì bỏ); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của
   câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Câu sắp xếp: hai ô liền nhau đúng thứ tự ở câu
   sắp xếp kia. */
// unit ghi đủ “triệu đồng” (L73), chữ của câu kia bắt được “triệu”: coi là cùng đơn vị
const DON_VI = "(?:mm\\/vòng|cm³|chi tiết|triệu|video|kWh|megabit|trang|phút|giờ|giây|thợ|thư|bộ|khung|chiếc|inch|GHz|GB|MB|kg|cm|mm|g|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[+−×:/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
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
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u || d.u.startsWith(yy.u + " ")))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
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
  const ra = tim("mất hết khi tắt máy tính"), bt = tim("đưa chi tiết từ máy này sang máy kế tiếp"), xep = tim("nắp cống bằng gang trong khuôn cát");
  assert.deepEqual(thuLo([tim("Hộp thư của Lan có 130 thư"), gia(ra, "Số thư còn lại là 85 thư.")]), ["85 thư"]);
  assert.deepEqual(thuLo([tim("Một giá đỡ có thể tích 500 cm³"), gia(bt, "Chi tiết nhẹ đi = 2,55 kg.")]), ["2,55 kg"]);
  assert.deepEqual(thuLo([tim("Một giá đỡ có thể tích 500 cm³"), gia(bt, "Băng tải dài = 2,55 mm.")]), []);
  assert.deepEqual(thuLo([tim("là của hãng Apple"), gia(ra, "Ảnh cất ở iCloud thì không mất.")]), ["icloud"]);
  assert.deepEqual(thuLo([tim("là của hãng Apple"), Object.assign({}, ra, { o: ["RAM", "ROM", "iCloud", "Đĩa SSD"] })]), []);
  assert.deepEqual(thuLo([xep, Object.assign({}, xep, { q: "Bản thử. " + xep.q, x: "", o: [xep.o[1], xep.o[2], xep.o[0], xep.o[4], xep.o[3]] })]).slice(0, 1), [xep.o[1] + " → " + xep.o[2]]);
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
MON.forEach((m) => console.log(`${m.ten} 11 cuối học kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ` +
  `${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soPhep + " phép tính trong lời giải.");
console.log("MATH OK");
