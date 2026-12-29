# Sửa lỗi cơ bản sau khi dùng thử (16/10/2026)

Bốn phiên sửa đầu (9a, 9b, 9c: L1–L14, PR #21, #22, #23; 9d: L15–L19, lỗi phát sinh khi rà soát lại ngày 17/10, PR #29) đã gộp vào `main`; ảnh 360px sau Phiên 9b: [hinh-360/](hinh-360/). Lần rà soát thứ ba (18/10/2026, sau Phiên K3) tìm thêm L20–L26 (nhóm E, Phiên 9e, TA1, TA2); trong đó L21 là yêu cầu của chủ app: **đề môn Tiếng Anh của mọi khối phải 100% tiếng Anh**. Góp ý chạy thử ngày 19/10/2026: L27 (nhóm F, Phiên 9f). Rà lời giao việc N2–N12 cùng ngày: L28 (kiểm thử hỏng theo ngày chạy), L29–L31 (ô nhập số trên điện thoại) (nhóm G, Phiên 9g, 9h). Kiểm thử định kì ngày 20/10/2026, sau Phiên 9g, 9h: L32 (gõ phân số, hỗn số có khoảng trắng), L33 (câu điền về số âm lộ dấu của đáp án) (nhóm H, Phiên 9i; L33 sửa trong Phiên N4). Chủ app báo ngày 21/10/2026, sau Phiên 9i: L34 (câu điền đáp án phân số, gõ kèm đơn vị bị chấm sai) (nhóm I, Phiên 9j); sau Phiên 9j: L35 (câu điền đáp án phân số âm viết bằng dấu trừ chữ in) (nhóm J, Phiên 9k); bài ôn KHTN giữa kì I lớp 6 đánh số bài theo bộ sách khác: L36 (nhóm K, Phiên 9l). Phiên N24b ghi ngày 21/10/2026 (PO ghi mã): đề và bài ôn Ngữ văn 6 còn câu về hai văn bản sách in năm 2026 đã thay: L37 (nhóm L, Phiên 9m). Phiên DS1 dò bài ôn giữa kì I lớp 4, 6 với sách in năm 2026 ngày 23/10/2026: L40, L41 (bài ôn lớp 4), L42 (phần Toán của bài ôn lớp 6) (nhóm N, Phiên 9p, 9q). Các nhóm sau (O đến AE) ở mục 1. Trạng thái và việc còn chờ (bố mẹ thử L17 và L29–L31 trên iPhone thật) chỉ ghi ở [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md). File này giữ phần mô tả lỗi, cách sửa và lời giao việc (mục 3).

**Cách đã thử:** chạy mã nhánh `main` (commit `5866b72`, giống bản đang đăng trên GitHub Pages) bằng Chromium tự động, màn hình điện thoại 360×740, rồi thêm chế độ tối và màn hình 1280px. Đi hết các luồng:
- thiết lập lần đầu và các tab quản trị;
- thêm học sinh, đăng nhập bằng PIN;
- làm đề ngân hàng (cả "Làm như thi");
- mở đủ 4 bài ôn trong khung;
- trang lịch, trang tài khoản.

**Phần đã tốt (giữ nguyên):**
- `tests/e2e.js` in `E2E OK`.
- Không có lỗi JavaScript.
- Không màn nào bị tràn ngang.
- Ô nhập nào cũng có nhãn.
- Bản lưu trên máy không gọi mạng ngoài, trừ Google Fonts.

---

## 1. Danh sách lỗi

Mã lỗi (L1, L2…) dùng trong lời giao việc và trong commit.

### Nhóm A · Mất bài, mất dữ liệu, khóa PIN (Phiên 9a)

**L1. Đang làm bài mà rời trang là mất bài, không hỏi lại.**
- Trong đề ngân hàng, nút "← Thoát" có hỏi xác nhận (`confirmExit` trong `js/quiz.js`).
- Nhưng nút Back của trình duyệt, nút "Lịch thi" và hình đại diện trên thanh đầu (`drawWho` trong `js/app.js`) đổi hash ngay. `route()` gọi `quizRun.stop()`, nên bài bị hủy và điểm không được lưu.
- Đã thử: làm như thi, trả lời câu 1, bấm Back → về trang chủ, không có kết quả nào được lưu.
- Bài ôn trong khung (`#/play/<mã>`) cũng vậy: rời trang khi đang làm đề có giờ thì mất bài, không hỏi.
- Tải lại trang hay đóng tab cũng không có cảnh báo.

**L2. Khóa PIN sau 5 lần sai bị vượt qua bằng cách tải lại trang.**
- Biến `lock` trong `renderLogin` (`js/app.js`) chỉ nằm trong bộ nhớ.
- Đã thử: sai 6 lần thì app báo "Đợi 30 giây". Tải lại trang thì nhập tiếp được ngay.
- Khóa dùng chung cho mọi người, không tính riêng từng tài khoản.
- PIN 4 số chỉ có 10.000 tổ hợp, nên anh chị em trong nhà dễ đoán PIN của nhau, kể cả PIN của quản trị.
- CLAUDE.md đã ghi PIN cục bộ không phải bảo mật thật. Mục tiêu ở đây chỉ là làm việc đoán mò tốn thời gian, không phải mã hóa.

**L3. Đường dẫn sai, đề sai khối: app không báo gì.**
- Gõ `#/khongcotrang` thì app lặng lẽ hiện trang chủ (`default:` trong `route()`).
- Học sinh lớp 6 mở được đề lớp 4 bằng cách gõ `#/quiz/toan4-ck1-de1`, và kết quả được lưu vào hồ sơ lớp 6.
- `#/play/<mã>` cũng không kiểm tra khối.

### Nhóm B · Giao diện điện thoại 360px (Phiên 9b)

**L4. Bài ôn trong khung bị cuộn hai lớp.**
- `.player iframe` có `height: calc(100dvh - 130px)`, nhưng khung bắt đầu ở 164px vì thanh đầu và hàng "← Trang chính" + dòng chú thích xuống 2 dòng. Bên dưới khung còn dòng chú thích `.foot`.
- Nội dung bài ôn dài 2.500–4.000px, nên học sinh phải cuộn trong khung rồi cuộn cả trang.
- Ảnh tham khảo: ioe-4 ở 360px chỉ thấy khoảng 4 unit trong một khung bo góc, trang ngoài vẫn cuộn được.

**L5. Tab quản trị bị che ở 360px.**
- `.tabs` có `overflow-x:auto` nhưng không có dấu hiệu cuộn: chỉ thấy "Tổng quan · Tài khoản · Lịch thi · N…".
- Hai tab "Ngân hàng đề" và "Dữ liệu" nằm ngoài màn hình.

**L6. Nút và link nhỏ so với tay trẻ.**
- `.linkbtn` ("← Trang chính", "← Quay lại", "← Thoát", "Cả năm →") cao 33px.
- `.btn.sm` ("Vào ôn", "Làm bài", "+ Thêm", "Lưu", "Tải file sao lưu") cao 36px.
- Nên tối thiểu 44×44px vùng bấm; chữ có thể giữ cỡ cũ, chỉ tăng padding hoặc min-height.

**L7. Chữ quá nhỏ.** `.tag`, `.ev .d small`, `.stat small`, `.rp-day span/small` đặt `.72rem` (11,5px), ví dụ "Còn 17 ngày", "Dự kiến", "đến 13/11". Nên tối thiểu `.8125rem` (13px).

**L8. Hàng thống kê 3 ô bị vỡ thành 2 + 1.** Dưới 520px, `.stats` chuyển sang 2 cột, nên hàng 3 ô ở trang chủ học sinh và quản trị bị lệch. `.stats.four` thì 2 + 2 là đúng.

**L9. Trang chủ học sinh quá dài.**
- Học sinh lớp 6 có trang chủ dài khoảng 3.500px: 2 bài ôn và 12 thẻ đề cuối kì giống hệt nhau xếp dọc.
- "Kết quả gần đây" bị đẩy xuống tận cuối trang.

**L10. Bàn phím PIN chỉ tự vào khi đủ 6 số.** `wirePinBox` chỉ gọi `submit` khi `pin.length === 6`. PIN 4 số (đa số) nhập xong không có gì xảy ra cho đến khi bấm "Vào", nên trẻ dễ tưởng app bị đứng.

**L11. Dòng chú thích lịch thi (`.foot`) hiện ở mọi màn hình,** kể cả lúc làm bài thi và trong bài ôn, gây rối mắt và chiếm chỗ.

### Nhóm C · Không cần mạng, không mất dữ liệu (Phiên 9c)

**L12. Font Google chặn hiển thị.**
- `index.html` nạp `fonts.googleapis.com` bằng `<link rel="stylesheet">` trong `<head>`.
- Khi mạng chậm hoặc chặn Google (đã gặp khi thử: `ERR_TUNNEL_CONNECTION_FAILED`), trang trắng cho đến khi hết thời gian chờ.
- README nói bản lưu trên máy "chạy được cả khi không có mạng", nên font cần nằm trong repo.

**L13. Không mở lại được khi mất mạng.** Không có service worker và không có web app manifest: mất mạng mà tải lại hoặc mở lại trang là không vào được, dù dữ liệu vẫn còn trong localStorage.

**L14. Nguy cơ mất dữ liệu bản lưu trên máy.**
- Safari trên iPhone/iPad có thể xóa dữ liệu của trang không được mở trong 7 ngày, trừ khi trang đã được thêm vào Màn hình chính. Xóa lịch sử trình duyệt cũng làm mất hết.
- Hiện app chỉ nhắc sao lưu bằng một dòng chữ nhỏ ở màn hình thiết lập và trong Quản trị → Dữ liệu.
- App không biết lần sao lưu cuối là khi nào.

### Nhóm D · Phát sinh sau Phiên 9a–9c (Phiên 9d)

**Lần rà soát thứ hai (17/10/2026):** chạy bản `main` commit `b651567` (đã gộp PR #21, #22, #23).
- Bốn bộ kiểm thử đều in OK: `tests/e2e.js`, `tests/supabase/admin-test.mjs`, `store-test.mjs`, `cloud-e2e.js`.
- Thử thêm bằng Chromium ở 360×740, có chạm như điện thoại, sáng và tối. Giả lập ngày 1/4/2027 bằng `page.clock.install`.
- L1–L14 đã sửa đúng. Các lỗi dưới đây là lỗi mới, hoặc lỗi cũ nay gặp thường hơn.

**L15. Vào "Làm như thi" rồi rời ngay, chưa làm câu nào, vẫn bị lưu điểm 0/25.**
- Đã thử: mở đề Toán 4, bấm "Làm như thi", rồi bấm "Lịch thi" trên thanh đầu. Hộp hỏi chỉ có "Nộp bài" và "Làm tiếp"; chọn "Nộp bài" thì lưu kết quả 0/25. Nút "← Thoát" trong đề cũng vậy (`confirmExit` → `finish` trong `js/quiz.js`).
- `finish()` điền mọi câu chưa làm thành sai rồi gọi `onFinish` khi `total > 0`, nên lượt thi chưa trả lời câu nào vẫn được lưu.
- Hậu quả thấy được sau 2 lần thoát như vậy:
  - Phụ huynh thấy "TB 30 ngày 0/10".
  - "Chủ đề hay sai" đầy đủ 25 chủ đề của đề.
  - "Bài trong 7 ngày" và "ngày ôn liên tiếp" vẫn tăng.
- Trước Phiên 9a, bấm Back là bỏ bài mà không lưu. Giờ mọi đường rời trang đều đi qua "Nộp bài", nên lỗi này gặp thường hơn.

**L16. Bài ôn trong khung hỏi "Bài đang làm dở sẽ không được lưu" dù chưa làm gì.**
- Chốt bật khi có `pointerdown` ở bất kỳ đâu trong trang bài ôn (`renderPlay` trong `js/app.js`). Vuốt cuộn danh sách Unit trên điện thoại cũng sinh `pointerdown`.
- Đã thử: chạm vào lề trống của ioe-4 rồi bấm "← Trang chính" thì hộp hỏi hiện ra. Làm xong một đề (điểm đã gửi về) rồi bấm xem lại câu sai thì cũng bị hỏi.
- Bị hỏi nhầm nhiều lần thì trẻ quen tay bấm "Rời bài", và hộp hỏi mất tác dụng khi bài đang làm dở thật.

**L17. iPhone, iPad: mở app từ Màn hình chính không thấy dữ liệu đã có trong Safari.**
- Trên iOS, app mở từ biểu tượng ở Màn hình chính có kho dữ liệu riêng, không dùng chung localStorage với Safari ([WebKit bug 181849](https://bugs.webkit.org/show_bug.cgi?id=181849)).
- Phiên 9c khuyên "Thêm vào Màn hình chính" (Quản trị → Dữ liệu), nhưng không nói điều này. Gia đình đã dùng OnUp trong Safari, bấm biểu tượng mới sẽ thấy màn hình thiết lập trống. Dễ có người tạo lại từ đầu, và dữ liệu nằm lại trong Safari, nơi iOS có thể xóa sau 7 ngày không mở.
- `backupNow()` ghi `lastBackupAt` ngay lúc bấm nút, trước khi biết file có thật sự tải về hay không. Khi mở app từ Màn hình chính trên iOS, tải file bằng `<a download>` có thể không lưu được file ra máy. Khi đó thẻ nhắc vẫn biến mất dù chưa có bản sao lưu nào.
- Chưa thử được trên iPhone thật (máy thử không có iOS). Phần này dựa trên cách iOS hoạt động, cần bố mẹ thử lại (mục 2, Phiên 9d).
- Đã sửa ở PR #29 chỉ cho bản lưu trên máy. Bản đám mây (trang thật từ 17/10) giữ dữ liệu trên máy chủ, chỉ thêm dòng nhắc chuyển dữ liệu trong Safari ở ô "Chuyển dữ liệu máy này lên đám mây".

**L18. Đánh số đề sai trong nhóm "Bài ôn khác" và khi kì thi chỉ gắn một phần đề.**
- `practiceList` ghi nút "Đề 1, Đề 2…" theo thứ tự trong hàng, không theo số đề thật.
- Đã thử với ngày giả lập 1/4/2027 (giữa kì II đã qua): mọi đề lớp 4 dồn vào nhóm "Bài ôn khác". Hàng Toán hiện "Đề 1 … Đề 5", trong đó "Đề 4" là "Toán 4 · Giữa kì II · Đề 1". Hàng Tiếng Việt cũng lệch như vậy.
- Kì thi chỉ gắn "Đề 2" và "Đề 3" của một môn thì nút ghi "Đề 1, Đề 2".

**L19. Rủi ro: service worker có thể trộn file cũ và file mới trên mạng chậm (chưa gặp).**
- `networkFirst` trong `sw.js` quyết định riêng từng file: file nào tải quá `SLOW_MS` (4 giây) thì lấy bản trong đệm, file nào nhanh thì lấy bản mới.
- Ngay sau một lần cập nhật, trên mạng chậm, trang có thể chạy `js/app.js` cũ cùng `js/store.js` mới (hoặc ngược lại). Nếu hai bản không khớp nhau thì app lỗi.
- Chưa tái hiện được; ghi lại để chặn trước khi Phiên B sửa nhiều `js/store-supabase.js` và `js/app.js` cùng lúc.

### Nhóm E · Phát sinh sau Phiên K3 (Phiên 9e, TA1, TA2)

**Lần rà soát thứ ba (18/10/2026):** chạy bản `main` commit `ae79a2e` (đã gộp PR #46, Phiên K3).
- Bộ kiểm thử:
  - `node tests/kiem-tra-de.js` in `DE OK` (29 đề, 715 câu, 6 đề ngẫu nhiên);
  - `tests/e2e.js` in `E2E OK`;
  - `admin-test.mjs` in `ADMIN OK`, `store-test.mjs` in `SUPABASE STORE OK` (mỗi bộ 93 kiểm tra);
  - `cloud-e2e.js` in `CLOUD E2E OK` cả 3 lần chạy liền (không còn chập chờn ở bước service worker);
  - riêng `sh tests/supabase/run.sh` (PostgreSQL 16) in `RLS FAILED` (L20).
- Thử thêm bằng Chromium ở 360×740, sáng và tối (script tạm, không đưa vào repo):
  - làm hết 35 mục của danh mục (29 đề cố định, 6 đề ngẫu nhiên) ở chế độ ôn luyện, trả lời bằng đáp án trong dữ liệu: đề nào cũng 10/10 và lưu đủ số câu, nghĩa là đáp án trong dữ liệu và bộ chấm khớp nhau; không lỗi JS; màn mở đề, câu đầu, màn kết quả không tràn ngang, nút ≥ 44px, chữ ≥ 13px;
  - đề ngẫu nhiên "Làm như thi": hết giờ thì tự nộp; "Làm đề khác" rút bộ mới và đặt lại đồng hồ; rời trang khi chưa trả lời câu nào thì hỏi "Thoát đề?";
  - 8 ngày giả lập từ 18/10/2026 đến 2/6/2027, học sinh lớp 4 và lớp 6: trang chủ, nhóm bài ôn theo kì, lịch thi;
  - khu quản trị: mọi tab, sửa kì thi, nhập đề, hồ sơ con, báo cáo tuần có đề ngẫu nhiên, xem thử đề ngẫu nhiên; 4 bài ôn dạng trang;
  - bản đám mây trên máy chủ giả: tài khoản tạo trước K3 (`seed_banks_seen` chưa có đề ngẫu nhiên) mở bản mới thì 6 đề ngẫu nhiên tự gắn vào kì thi và được ghi lên máy chủ;
  - trang thật https://dunglnh.github.io/OnUp/ đã có 6 đề ngẫu nhiên trong `data/banks/index.js`.
- Phần K3 chạy đúng: rút đủ 25 câu theo ma trận, ưu tiên câu chưa làm hoặc hay sai, ghi lịch sử từng câu; báo cáo tuần và "Chủ đề hay sai" tính đề ngẫu nhiên như đề thường. Các mục dưới đây là lỗi mới, riêng L21 là yêu cầu mới của chủ app.

**L20. `sh tests/supabase/run.sh` báo `RLS FAILED` sau K3.**
- K3 sửa `supabase/banks-to-sql.js` để bỏ đề ngẫu nhiên (pool không lưu lên máy chủ), nên SQL sinh ra chỉ còn 29 đề.
- `run.sh` vẫn đếm mọi mục của `data/banks/index.js` (35, kể cả 6 đề ngẫu nhiên) rồi truyền vào `rls-test.sql`, nên kiểm tra "banks-to-sql.js: đủ 35 đề có sẵn (data/banks/), đã đăng" sai.
- App không lỗi, nhưng bộ kiểm thử bắt buộc khi sửa `supabase/` không qua được. Phiên R1 (thêm bảng `question_reports`) sẽ vướng ngay.
- K3 sửa `supabase/banks-to-sql.js` mà chưa chạy `run.sh`; Pull Request #46 cũng không ghi là chưa chạy.
- Phiên R1 (PR #47, mở cùng ngày) gặp lỗi này khi chạy kiểm thử và đã sửa luôn trong PR đó: `run.sh` chỉ đếm đề cố định.

**L21. Đề Tiếng Anh lẫn tiếng Việt (yêu cầu của chủ app: môn Tiếng Anh mọi khối 100% tiếng Anh).**
- Chủ app dùng thử thấy đề Tiếng Anh có chữ tiếng Việt. Rà bằng script: cả 75/75 câu của 3 đề Tiếng Anh có chữ tiếng Việt (`ta4-ck1-de1` trong `data/banks/4-ta.js`; `ta6-gk1-de1`, `ta6-ck1-de1` trong `data/banks/6-ta.js`):
  - lời giải `x`: 75 câu, phần lớn là dịch nghĩa ("“compass” là cái com-pa…", "(Bạn ăn trưa lúc mấy giờ?)");
  - lời dặn, đề bài: 37 câu ("Điền một từ:", "Chọn từ khác loại:", "Viết dạng đúng của động từ trong ngoặc:", "Đọc đoạn văn rồi trả lời:"…), có câu chú thích nghĩa trong ngoặc ("(phòng ngủ của chị gái tôi)");
  - chủ đề "Phát âm", "Đọc hiểu" (15 câu); `note` của cả 3 đề.
- Đoạn đọc chép lại trong từng câu, trong ngoặc «…», câu cần xét đúng/sai nằm ngay sau đoạn văn (10 câu, 3 đoạn), chưa dùng đoạn đọc dùng chung (`passages`) của K2.
- Giao diện làm đề (chung cho mọi môn) toàn tiếng Việt: tên đề "Tiếng Anh 4 · Cuối kì I · Đề 1", "Ôn luyện", "Làm như thi", nhãn dạng câu ("Điền vào chỗ trống", "Chọn đáp án đúng"), "Đúng"/"Sai", "Kiểm tra", "Bỏ qua", "Câu tiếp", "Chưa đúng. Đáp án:", màn kết quả, hộp hỏi khi rời đề, thông báo lưu điểm.
- Bài ôn IOE 4, IOE 6 (`modules/`) đã toàn tiếng Anh, nhưng phần app bọc ngoài vẫn tiếng Việt: nút "← Trang chính", dòng "Điểm được lưu", hộp hỏi "Rời bài ôn?", thông báo "Đã lưu kết quả: …".
- Phiên R1 (PR #47) thêm vào màn làm đề link "Báo câu này sai" và hộp chọn lí do, cũng bằng tiếng Việt.
- Đề thử nghiệm `thunghiem6-dang-cau-moi` có 3 câu Tiếng Anh: câu nối cột nối từ tiếng Anh với nghĩa tiếng Việt, câu đúng/sai 4 ý có lời giải tiếng Việt.
- Ảnh (360px, trước khi sửa): [hinh-ra-soat-k3/l21-de-tieng-anh.jpg](hinh-ra-soat-k3/l21-de-tieng-anh.jpg): màn mở đề, câu điền sau khi Kiểm tra, câu đọc hiểu đúng/sai, hộp hỏi khi thoát.
- Ảnh sau Phiên TA1 (360px, sáng/tối; nội dung đề đã 100% tiếng Anh, giao diện làm đề còn tiếng Việt đến Phiên TA2): [hinh-ra-soat-k3/l21-ta1-doc-hieu.jpg](hinh-ra-soat-k3/l21-ta1-doc-hieu.jpg) câu đọc hiểu với đoạn đọc dùng chung; [hinh-ra-soat-k3/l21-ta1-dien-tu.jpg](hinh-ra-soat-k3/l21-ta1-dien-tu.jpg) câu điền sau khi bấm Kiểm tra.
- Ảnh sau Phiên TA2 (360px; giao diện làm đề Tiếng Anh bằng tiếng Anh, cùng bốn màn như ảnh trước khi sửa): [hinh-ra-soat-k3/l21-ta2-de-tieng-anh.jpg](hinh-ra-soat-k3/l21-ta2-de-tieng-anh.jpg) (sáng), [hinh-ra-soat-k3/l21-ta2-de-tieng-anh-toi.jpg](hinh-ra-soat-k3/l21-ta2-de-tieng-anh-toi.jpg) (tối): màn mở đề, câu điền sau khi bấm Check, câu đọc hiểu, hộp hỏi khi bấm Exit; [hinh-ra-soat-k3/l21-ta2-ket-qua.jpg](hinh-ra-soat-k3/l21-ta2-ket-qua.jpg): màn kết quả sáng/tối, hộp "Report a problem" và sau khi gửi; [hinh-ra-soat-k3/l21-ta2-roi-de.jpg](hinh-ra-soat-k3/l21-ta2-roi-de.jpg): hộp hỏi khi rời trang (chưa làm, đã làm, làm như thi) và khi rời bài ôn IOE 4. Đủ các màn ở `tests/screenshots/tieng-anh/ta2-*.jpg` sau khi chạy `tests/e2e.js`.

**L22. Đề "Tin học và Công nghệ 4 · Cuối kì I" không có số đề nên nút chỉ ghi "Đề".**
- Tên trong `data/banks/index.js` thiếu "· Đề 1", khác quy ước `<môn> <khối> · <kì> · Đề N` của CLAUDE.md. `bankLabels` lấy số đề từ tên, nên hàng "Tin học và Công nghệ" trên trang chủ lớp 4 có một nút chỉ ghi chữ "Đề".
- `tests/kiem-tra-de.js` chưa kiểm tra quy ước tên đề. Đây là đề duy nhất sai quy ước (trừ đề thử nghiệm).

**L23. Nút "Cách viết câu hỏi" ở màn nhập đề cao 22px.**
- Quản trị (Khu phụ huynh) → Ngân hàng đề → Thêm: `<details class="small"><summary>` không có `min-height`, nên ở 360px vùng bấm chỉ cao 22px (sáng và tối).
- Hàm kiểm tra 360px (`audit`) của `tests/e2e.js` và `cloud-e2e.js` chỉ đo `button, a.btn, .linkbtn`, không đo `summary`, nên không thấy.

**L24. Nhóm "Bài ôn khác" ghi "Đề 1" mà không kèm tên kì.**
- L18 (Phiên 9d) chỉ ghi tên kì lên nút khi một hàng có đề của nhiều kì. Trong nhóm "Bài ôn khác", hàng chỉ có đề của một kì vẫn ghi "Đề 1".
- Ngày giả lập 21/12/2026, học sinh lớp 6: nhóm "Kiểm tra cuối học kì I" có hàng "Tiếng Anh · Đề 1" (đề cuối kì I); nhóm "Bài ôn khác" cũng có "Tiếng Anh · Đề 1", nhưng là đề giữa kì I đã qua. Lịch sử và Địa lí, GDCD, Tin học, Công nghệ cũng vậy.
- Ngày 20/1/2027, học sinh lớp 4: "Bài ôn khác" có hàng Toán "Đề ngẫu nhiên · Đề 1 · Đề 2 · Đề 3" của cuối kì I, ngay dưới nhóm giữa kì II cũng ghi "Đề ngẫu nhiên · Đề 1 · Đề 2". Trẻ không biết hai nút "Đề 1" là hai đề khác nhau.

**L25. Số bài ôn tính cả đề ngẫu nhiên, lệch với nút "Đề ôn".**
- Từ K3, nút trên thẻ kì thi chỉ đếm đề cố định ("Đề ôn · 9 đề" cho cuối kì I lớp 4). Nhãn "12 bài ôn" trên lịch thi và ở đầu nhóm bài ôn của cùng kì đếm cả bài IOE 4 và 2 đề ngẫu nhiên. Trên cùng một màn, phụ huynh cộng 9 đề với 1 bài IOE ra 10, không ra 12.
- Đề ngẫu nhiên là một cách làm lại các đề cố định, không phải thêm đề mới.

**L26. Tên đề xuống dòng bắt đầu bằng dấu "·".**
- Ở 360px, tiêu đề màn mở đề "Toán 6 · Cuối kì I · Đề ngẫu nhiên" xuống dòng thành "Toán 6 · Cuối kì I" và "· Đề ngẫu nhiên" (ảnh `tests/screenshots/19-de-ngau-nhien.png` của `tests/e2e.js`). Gặp ở mọi tên có " · " khi dòng ngắt ngay trước dấu chấm giữa.

### Nhóm F · Góp ý chạy thử 19/10 (Phiên 9f)

**L27. Bài ôn dạng trang: làm đúng hết đề mà "Ôn câu sai" vẫn còn câu.**
- Chủ app báo ngày 19/10/2026 (bản đám mây, học sinh lớp 6, bài ôn "Ôn giữa kì · Lớp 6", môn Ngữ văn): làm "Đề 1" đúng 20/20, nhưng "Ôn câu sai" vẫn có 1 câu. Vào ôn, chọn đúng đáp án như lần trước thì app báo đúng. Báo cáo tuần ghi "Ngữ văn · Đề 1 · 20/20 · làm như thi" và "Ngữ văn · Ôn câu sai · 1/1".
- Tái hiện (bản lưu trên máy, Chromium 360px, `main` commit `ea4dc6a`):
  1. Ngữ văn, Đề 1, chọn sai câu thứ 4: 19/20, câu đó vào danh sách câu sai.
  2. Làm lại Đề 1 (đề cố định, cùng 20 câu), đúng hết: 20/20, không có mục "Câu cần xem lại", nhưng màn kết quả vẫn có nút "Ôn câu sai (1)" và danh sách vẫn giữ câu đó.
  3. Bấm "Ôn câu sai (1)": gặp đúng câu thứ 4 của lần đầu; chọn đáp án đúng thì app báo "Chính xác!", kết quả 1/1, danh sách trống.
  - Báo cáo tuần có ba dòng như của chủ app (thêm dòng 19/20 của lần đầu).
  - Ảnh: [hinh-ra-soat-k3/l27-on-cau-sai.jpg](hinh-ra-soat-k3/l27-on-cau-sai.jpg) (kết quả 20/20 còn nút "Ôn câu sai (1)" · câu đó khi ôn · kết quả 1/1).
  - Ảnh sau Phiên 9f (360px sáng/tối, Chromium): [hinh-ra-soat-k3/l27-9f-ket-qua-l6.jpg](hinh-ra-soat-k3/l27-9f-ket-qua-l6.jpg) (làm lại Đề 1 đúng hết khi danh sách còn một câu từ lần trước: dòng "Lần này bạn không sai câu nào…" ngay trên nút "Ôn câu sai (1)"; làm lại mà danh sách chỉ có câu của Đề 1 thì nút này không còn), [hinh-ra-soat-k3/l27-9f-trang-dau-l6.jpg](hinh-ra-soat-k3/l27-9f-trang-dau-l6.jpg) (chữ giải thích luật mới ở trang đầu), [hinh-ra-soat-k3/l27-9f-ket-qua-ioe-6.jpg](hinh-ra-soat-k3/l27-9f-ket-qua-ioe-6.jpg) (IOE 6: Review mistakes làm đúng một câu rồi End practice, dòng "No mistakes this time…").
- Nguyên nhân: hàm `record()` của cả 4 bài ôn chỉ bỏ câu khỏi danh sách khi làm đúng ở chế độ ôn luyện: `if(ok){if(S.mode!=="exam")w.delete(wkey(q))}else w.add(wkey(q));` (`l4-giua-ki-1`, `l6-giua-ki-1`; `ioe-4`, `ioe-6` viết giống vậy với `wrongIds`).
  - Câu vào danh sách khi làm sai hoặc bấm "Bỏ qua" ở bất kì đâu (ôn theo bài, đề thi thử, ôn câu sai), và khi nộp đề còn câu chưa làm.
  - Làm đúng trong đề thi thử thì câu không được bỏ ra.
- Vì sao dễ gặp:
  - Đề thi thử cố định ("làm lại vẫn ra đúng các câu đó"), nên trẻ hay làm lại cho được 10 điểm. Câu sai ở lần trước vẫn bị giữ dù lần sau làm đúng.
  - Nút "Ôn câu sai (N)" ở màn kết quả đếm cả danh sách của môn (gồm câu từ các bài, các đề khác) và đứng ngay dưới điểm 10/10, nên trông như đề vừa làm còn câu sai.
  - Luật bỏ câu chỉ ghi ở trang đầu bài ôn ("Làm đúng khi ôn thì câu đó được bỏ khỏi danh sách"), màn kết quả không nói.
- Không sai đáp án, không mất điểm, nhưng trẻ tưởng app chấm sai và phải làm lại câu đã biết. Bài ôn giữa kì I lớp 4, lớp 6 đang được dùng để ôn cho kì thi từ 2/11.

### Nhóm G · Rà lời giao việc N2–N12 ngày 19/10 (Phiên 9g, 9h)

PO rà lời giao việc các phiên làm đề N2–N12 ngày 19/10/2026 (sau PR #62, #63) và giao QC ghi mã hai việc: kiểm thử tự động sẽ hỏng theo ngày chạy (L28), ô nhập số trên iPhone không gõ được phân số (L29). QC thử lại trên `main` commit `9d44883`, rồi chạy lại các ngày chính trên `5ef6475` (sau PR #65: lời giao việc N2–N12b vào repo; PR #66: UX6), và tìm thêm L30, L31 ở cùng ô nhập số. Số dòng trong mục này theo `5ef6475`.

**L28. Kiểm thử tự động hỏng theo ngày chạy, dù không ai sửa gì.**
- Cách thử: chạy nguyên hai script (không sửa file) với giờ giả lập ở cả node và trình duyệt, bằng script bọc ở cuối mục này. Ở ngày thật (19/10/2026) cả hai in OK.
- Kết quả:

| Ngày giả lập | `tests/e2e.js` | `tests/supabase/cloud-e2e.js` |
|---|---|---|
| 19/10/2026 (ngày thật) | `E2E OK` | `CLOUD E2E OK` |
| 22/10/2026 | `E2E OK` | |
| 1/11/2026 | | `CLOUD E2E OK` |
| 2/11/2026 | các kiểm tra theo ngày đều qua; lượt này `ux5OK` sai vì kiểm tra chập chờn (nguyên nhân 7) | sai "UX2: tab Các con…" (nguyên nhân 2): thẻ của con ghi "Kiểm tra giữa học kì I đang diễn ra · chưa ôn Toán, Tiếng Việt" |
| 13/11/2026 | `E2E OK` | |
| 14/11/2026 | `E2E FAILED: k3OK` (nguyên nhân 1): link ghi "Tất cả bài ôn cho kì này · 1 bài ôn →" | sai UX2: "IOE cấp trường còn 12 ngày · chưa ôn Tiếng Anh" |
| 29/11/2026 | | sai UX2: "Kiểm tra cuối học kì I còn 29 ngày · …" |
| 21–22/12/2026 | `E2E FAILED: k3OK, ux5OK` (link ghi "· 11 bài ôn →"; `ux5OK`: nguyên nhân 6 và 7) | sai UX2 |
| 8/1/2027 | `E2E FAILED: k3OK, ux5OK` (`ux5OK`: nguyên nhân 6) | sai UX2 |
| 9/1/2027 | dừng giữa chừng sau 55 giây, ở bước "leave guard: bank exam, one answer (L1)" (nguyên nhân 3) | sai UX2 và "L18: nút đề ghi số đề theo tên đề; K3: đề ngẫu nhiên đứng trước" (nguyên nhân 4) |
| 10/1/2027, 27/3/2027 | dừng như 9/1 | sai như 9/1 |
| 7/3/2027, 14/5/2027 | | sai như 9/1 |
| 15/5/2027 | | dừng giữa chừng sau 25 giây, ở dòng 459 (`TypeError`, nguyên nhân 5) |
| 1/6/2027 | dừng như 9/1 | dừng như 15/5 |

- Nguyên nhân (đánh số để lời giao việc dẫn lại). Từ 1 đến 5: bước không tự cài đồng hồ giả lập thì chạy theo ngày thật, nhưng chữ mong đợi lại ghi theo lịch thi ở ngày viết kiểm thử.
  1. `tests/e2e.js`, bước K3: dòng `k3.hero` mong "Tất cả bài ôn cho kì này · 7 bài ôn →". Đó là kì giữa kì I lớp 6 (2 bài ôn dạng trang, 5 đề), thi đến hết 13/11. Từ 14/11, kì gần nhất có bài ôn của lớp 6 là IOE cấp trường, nên link ghi "· 1 bài ôn →".
  2. `tests/supabase/cloud-e2e.js`, kiểm tra "UX2: tab Các con…": thẻ của hai con mong "Kiểm tra giữa học kì I còn N ngày · chưa ôn …". Từ 2/11 kì đang diễn ra nên thẻ ghi "Kiểm tra giữa học kì I đang diễn ra · chưa ôn Toán, Tiếng Việt". Từ 14/11 thẻ ghi "IOE cấp trường còn 12 ngày · chưa ôn Tiếng Anh".
  3. Lịch thi của học sinh chỉ hiện kì thi chưa qua. `tests/e2e.js` bấm `[data-ev='ck1-l4']` ở bước thiết lập (dòng 266) và ở bước 360px (dòng 606). Từ 9/1/2027 kì cuối kì I lớp 4 đã qua, `page.click` chờ hết 30 giây rồi script dừng. Cũng ở bước 360px, điều kiện `evs.length > 3` sẽ sai từ 7/3/2027 (lớp 4 chỉ còn 3 kì thi chưa qua); QC chưa chạy tới vì script dừng trước đó.
  4. `cloud-e2e.js`, kiểm tra "L18: nút đề…": mong tab Bài ôn có nhóm "Kiểm tra cuối học kì I" và "Kiểm tra giữa học kì II". Từ 9/1/2027 kì cuối kì I đã qua, nên đề của kì đó chuyển sang nhóm "Bài ôn khác".
  5. `cloud-e2e.js`, dòng 459, đọc dòng kì thi trên thẻ của con bằng `(k.querySelector(".kid-ev") || {}).textContent.replace(…)`. Từ 15/5/2027 lớp 4 không còn kì thi nào, thẻ không có dòng này, `textContent` là `undefined` nên script dừng.
  6. Bước tự cài đồng hồ ở một ngày sớm hơn ngày chạy thì gặp dữ liệu "ở tương lai", vì dữ liệu của các bước đầu (`state`) ghi theo ngày thật. Bước UX5 (ngày giả lập 14/12/2026) lấy kết quả vừa nộp bằng `Store.resultsFor(…)[0]`, tức kết quả mới nhất theo giờ. Chạy sau 14/12/2026 thì đó là kết quả của một bước trước, nên dòng mong đợi của thẻ "Lần trước" (`prev.want`) lấy nhầm điểm. Hai điểm khác nhau thì `ux5OK` sai (gặp ở 22/12/2026 và 8/1/2027).
  7. Không theo ngày, nhưng cũng làm kết quả lúc qua lúc không: kiểm tra `submitSeen` của bước UX5 (hộp "Nộp bài ngay?" nằm trong màn hình). Đề như thi xáo câu. Câu thứ 4 mà là câu dài "Hai ngày đầu, mỗi ngày đội công nhân sửa được 1 250 m đường…" (`toan4-ck1-de3`) thì hộp được cuộn sát mép dưới, `bottom` = 740,125 lớn hơn `innerHeight` = 740. Hộp vẫn hiện đủ, app không sai. QC gặp ở 3 trong 8 lượt chạy đủ.
- Vì sao phải sửa trước 1/11 (đã sửa 20/10/2026, Phiên 9g, PR #72):
  - Pull Request nào cũng phải có `tests/e2e.js` in `E2E OK` (CLAUDE.md); phiên sửa bản đám mây còn phải có `CLOUD E2E OK`.
  - Từ 2/11, phiên nào chạy `cloud-e2e.js` cũng thấy FAILED; từ 14/11 thì cả `e2e.js`, dù phiên đó không sửa gì. Phiên dễ sửa nhầm app cho khớp kiểm thử, hoặc tốn lượt đi tìm lỗi không có.
  - "Quy định chung của các phiên N" (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) có dặn phiên tự sửa `tests/e2e.js` khi hỏng chỉ vì ngày. Nhưng mỗi phiên có thể sửa một kiểu, và các phiên N không chạy `cloud-e2e.js`. Phiên nào sửa bản đám mây sau 1/11 cũng gặp ngay (UX6 xong trước đó, PR #66).
- Script bọc QC dùng để thử (Phiên 9g chép vào `tests/chay-theo-ngay.js`). Script lệch `Date` của node (script kiểm thử, máy chủ giả, Edge Function admin) và cài đồng hồ Playwright ở cùng giờ cho mọi context; bước nào tự cài đồng hồ thì vẫn đè lên như cũ. Riêng đồng hồ của Playwright (`server/clock.js`) phải đọc giờ thật: nó ghi `Date.now()` của node vào nhật kí để trang dựng lại giờ, nếu cũng lệch thì giờ trong trang bị trừ mất khoảng lệch. Chạy: `FAKE_NOW=2026-11-14T10:00:00Z NODE_PATH=… node chay-theo-ngay.js tests/e2e.js` (máy chủ `python3 -m http.server 8000` đang chạy).

```js
// chay-theo-ngay.js: chạy một bộ kiểm thử như thể hôm nay là FAKE_NOW, không sửa file kiểm thử
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = "1";
const FAKE = process.env.FAKE_NOW;
if (FAKE) {
  const Real = Date, OFF = new Real(FAKE).getTime() - Real.now();
  const pwClock = () => /playwright-core[\\/]lib[\\/]server[\\/]clock/.test(new Error().stack);
  const now = () => (pwClock() ? Real.now() : Real.now() + OFF);
  class D extends Real { constructor(...a) { if (a.length) super(...a); else super(now()); } static now() { return now(); } }
  global.Date = D;
}
const pw = require("playwright"), launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async (...args) => {
  const b = await launch(...args), nc = b.newContext.bind(b);
  b.newContext = async (...o) => { const c = await nc(...o); if (FAKE) await c.clock.install({ time: new Date() }); return c; };
  return b;
};
require(require("path").resolve(process.argv[2]));
```

**L29. Câu trả lời bằng số: trên iPhone không gõ được phân số.**
- Ô `#qzNum` (dạng `num` trong `js/quiz.js`) có `inputmode="decimal"`. Trên iPhone (trình duyệt nào cũng chạy bằng WebKit), ô này mở bàn phím số thập phân ([`UIKeyboardType.decimalPad`](https://developer.apple.com/documentation/uikit/uikeyboardtype/decimalpad): chữ số, một dấu thập phân, nút xóa). Bàn phím này không có "/" (cũng không có "-"; số âm đã có nút ±, xem [WebKit bug 193825](https://bugs.webkit.org/show_bug.cgi?id=193825)).
- Bộ chấm thì nhận phân số: `numVals` đọc "3/4" thành 0,75. Thử bằng `Quiz.score` (node, không cần trình duyệt):
  - đáp án 0,75: gõ "3/4" hay "0,75" đều đúng. Nhưng lớp 4 chưa học số thập phân (lớp 5), lớp 6 học phân số (chương VI) trước số thập phân (chương VII). Trên iPhone con không gõ được cách viết đã học.
  - đáp án 1/3: chỉ "1/3" đúng, "0,33" và "0,333" đều sai. Trên iPhone không làm được câu này.
- Chỗ hiện đáp án cũng chưa hợp với phân số: `correctText` làm tròn 2 chữ số (`fmtN`). Câu đáp án 2/3 hiện "0,67", mà gõ "0,67" thì bị chấm sai.
- Dòng nhắc dưới ô chỉ nói số thập phân: "Số thập phân viết bằng dấu phẩy, ví dụ 2,5."
- Ngân hàng tự nhập còn đọc sai đáp án phân số mà không báo lỗi. Thử `Quiz.parse` với câu "1/2 + 1/4 = ?" và dòng "Đáp số: 3/4": ra câu trả lời bằng số có đáp án 3 và đơn vị "/4" (ô nhập có chữ "/4" đứng sau). Gõ "3/4" hay "0,75" thì bị chấm sai, gõ "3" mới đúng.
- Đề có sẵn chưa có câu nào như vậy: có 10 câu trả lời bằng số, đáp án đều là số nguyên, trừ một câu 7,5 cm. Nhưng hai phiên Toán sắp tới, N7 (Toán 4 giữa kì II) và N8 (Toán 6 giữa kì II), đều có chương phân số. Khung đề lớp 6 (Công văn 7991) lại có phần trả lời ngắn. Lời giao việc N7, N8 (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) đã dặn không dùng dạng câu này cho đáp án phân số, chờ sửa.

**L30. Câu điền có đáp án là số âm: trên iPhone không gõ được dấu trừ.**
- Hàm `body()` của `js/quiz.js` đặt `inputmode="decimal"` cho ô `#qzFill` khi mọi đáp án là số. Số âm cũng được tính là số (`isNum("-7")`). Bàn phím số thập phân của iPhone không có "-", câu điền lại không có nút ± như câu trả lời bằng số. Con không gõ được "-7", cũng không gõ được "(-7)".
- Thử ở 360px (Chromium, câu dựng bằng `Quiz.run`): câu "(-3) + (-4) = ___" (đáp án -7) có ô `inputmode="decimal"` và không có nút ±. Bộ chấm nhận "-7" và "(-7)".
- Bài ôn dạng trang (`l4-giua-ki-1`, `l6-giua-ki-1`) đã tránh lỗi này: đáp án có số âm thì ô dùng bàn phím thường và nhắc "Số âm: gõ dấu trừ phía trước, ví dụ -12."
- Đề có sẵn chưa có câu nào như vậy (QC quét 83 câu điền có đáp án là số). Nhưng ngân hàng phụ huynh, thầy cô tự nhập gặp ngay: viết "(−3) · 4 = [-12]" là ra câu điền như vậy (cũng là một câu mẫu trong `tests/so-bo-cham.js`). Toán 6 cuối kì I (Phiên N4) lại có chương số nguyên.

**L31. Câu điền số thập phân: gõ dấu chấm thì bị chấm sai.**
- `fillRight` so số bằng `numKey`: bỏ mọi dấu chấm (coi là dấu ngăn hàng nghìn) rồi đổi dấu phẩy thành dấu chấm. Thử bằng `Quiz.score`:
  - đáp án "1,25": gõ "1,25" đúng; gõ "1.25" (đọc thành 125) sai;
  - đáp án "25": gõ "2.5" lại được tính đúng.
- Câu trả lời bằng số không bị lỗi này: `numVals` nhận cả hai cách viết.
- Dấu thập phân trên bàn phím số của iPhone đi theo vùng và bàn phím đặt trên máy: có máy hiện dấu phẩy, có máy hiện dấu chấm ([Apple Developer Forums](https://developer.apple.com/forums/thread/107269)). Máy chỉ có dấu chấm thì không làm được câu điền có đáp án thập phân. Phần này chưa thử trên iPhone thật, cần bố mẹ xem lại (mục 2, Phiên 9h).
- Đề có sẵn chưa có câu điền đáp án thập phân. Số thập phân là chương VII của Toán 6 (giữa kì II, Phiên N8), và ngân hàng tự nhập viết được ngay ("1 250 g = [1,25] kg").

### Nhóm H · Kiểm thử định kì sau Phiên 9g, 9h ngày 20/10 (Phiên 9i, N4)

QC chạy lại mọi bộ kiểm thử trên `main` commit `def0de1` (sau PR #72: Phiên 9g, PR #74: Phiên 9h). Tất cả in OK, kể cả khi chạy như vào các ngày 2/11/2026, 14/11/2026, 22/12/2026, 10/1/2027 và 1/6/2027 bằng `tests/chay-theo-ngay.js` (`cloud-e2e.js` thêm ngày 15/5/2027): L28 đã sửa xong. QC thử thêm bộ chấm bằng `Quiz.score` trong node (khoảng 90 cách gõ) và quét câu điền của đề có sẵn, tìm thêm hai chỗ dưới đây.

**L32. Gõ phân số, hỗn số có khoảng trắng: chấm sai hoặc đọc nhầm.**
- Câu trả lời bằng số: `numVals` (`js/quiz.js`) bỏ mọi khoảng trắng trước khi đọc, để "1 200" thành 1200. Nên hỗn số "1 1/2" (một và một phần hai, tức 1,5) bị đọc thành "11/2", tức 5,5. Thử bằng `Quiz.score`:
  - đáp án "3/2" (hay 1,5): gõ "1 1/2" bị chấm sai, dù đúng giá trị;
  - đáp án "11/2" (hay 5,5): gõ "1 1/2" lại được chấm đúng;
  - "2 3/4" cũng bị đọc thành "23/4".
- Câu điền có đáp án là phân số (đề bắt viết phân số tối giản thì so chữ; lời giao việc N7, N8 dùng cách này): gõ "3 / 4" hay "3/ 4" bị chấm sai với đáp án "3/4". Câu trả lời bằng số thì nhận "2 / 3".
- Bàn phím số thập phân của iPhone không có phím cách, nên ở câu trả lời bằng số, trên iPhone không gõ được hỗn số. Bàn phím máy tính và một số bàn phím Android thì gõ được; câu điền mở bàn phím chữ, gõ được khoảng trắng ở mọi máy.
- Đọc nhầm hỗn số có từ trước Phiên 9h (đáp án số 5,5 cũng nhận "1 1/2"). Nay ô có nút "/" ở mọi câu, và lớp 6 học hỗn số dương ở Bài 24, nằm trong ngân hàng Toán 6 giữa kì II (Phiên N8), nên dễ gặp hơn. Đề có sẵn chưa có câu nào có đáp án là phân số.

**L33. Câu điền về số âm lộ dấu của đáp án.**
- Từ Phiên 9h (L30), câu điền có đáp án âm hiện dòng nhắc "Số âm: gõ dấu trừ phía trước, ví dụ -12." dưới câu. Câu điền mà mọi đáp án là số không âm thì mở bàn phím số, bàn phím này trên iPhone không có dấu trừ. Câu hỏi về dấu của kết quả (cộng, trừ, nhân, chia số nguyên) vì thế lộ đáp án: có dòng nhắc là đáp án âm, không gõ được dấu trừ là đáp án không âm (dòng nhắc: ảnh [hinh-9h/dien-so-am.jpg](hinh-9h/dien-so-am.jpg)). Cách sửa L30 do QC đề xuất đã không lường trước chỗ này.
- Ghi chú của Phiên 9h ở mục 3 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) đã dặn câu như vậy dùng câu trả lời bằng số hoặc trắc nghiệm. Nhưng 5 câu của hai đề Toán 6 cuối kì I có sẵn vẫn là câu điền, và lời giao việc N4 dặn giữ nguyên câu của hai đề:
  - có dòng nhắc số âm, con biết trước đáp án âm: `toan6-ck1-de1` "Tính nhanh: (135 − 49) − (135 + 51) = ___" (−100) và "(−72) : 8 = ___" (−9); `toan6-ck1-de2` "(−38) + (−62) = ___" (−100);
  - bàn phím số không có dấu trừ, con tính ra số âm thì không gõ được: `toan6-ck1-de1` "(−25) + 17 − (−8) = ___" (0); `toan6-ck1-de2` "(−7) · 4 − 6 · (−5) = ___" (2).
- QC chép nguyên 5 câu vào một đề thử, làm ở chế độ ôn luyện ở 360px: đúng như trên (3 câu có dòng nhắc và bàn phím thường; 2 câu có `inputmode="decimal"`, không có dòng nhắc).
- Đề ngẫu nhiên Toán 6 cuối kì I rút cả 5 câu này. `tests/kiem-tra-de.js` chưa kiểm tra điều này, nên các phiên làm đề sau vẫn có thể viết câu như vậy.

### Nhóm I · Chủ app báo sau Phiên 9i ngày 21/10 (Phiên 9j)

Lỗi có từ trước Phiên 9i, chưa sửa vì ngoài phạm vi phiên đó. QC tái hiện bằng `Quiz.score` trong node trên `main` commit `4bc49f6` (sau PR #85).

**L34. Câu điền có đáp án là phân số: gõ kèm đơn vị bị chấm sai.**
- Đề in đơn vị ngay sau chỗ trống, như "1/2 kg + 1/4 kg = ___ kg", đáp án "3/4". Gõ "3/4" thì đúng; gõ "3/4 kg", "3/4kg", "3 / 4 kg", "3/4 KG" đều bị chấm sai.
- Đáp án là số thì gõ kèm đơn vị vẫn đúng: "5 tấn 30 kg = ___ kg" nhận "5030 kg", "5 030 kg"; "1/2 giờ = ___ phút" nhận "30 phút". Học sinh quen gõ kèm đơn vị ở các câu đó, sang câu phân số thì bị chấm sai dù đúng.
- Cùng lỗi với hỗn số ("3 1/2 m") và đơn vị có số mũ ("___ m²" gõ "3/4 m²").
- Nguyên nhân: `fillRight` (`js/quiz.js`) chỉ bỏ đơn vị ở cuối chữ gõ khi phần còn lại là một số (`isNum(rest)`), hoặc chỗ trống là số lượng viết bằng chữ khi đáp án là số. "3/4" không phải `isNum`, nên chỉ còn chữ gõ nguyên "3/4 kg" để so với đáp án "3/4". So phân số (`isFrac`, `fracT`, L32) chỉ áp cho chữ gõ nguyên.
- Câu trả lời bằng số không bị lỗi này: `numVals` bỏ đơn vị của câu (`q.unit`) trước khi đọc phân số.
- Đề có sẵn chưa có câu điền nào có đáp án là phân số. Ngân hàng Toán giữa kì II (N8 lớp 6, N7 lớp 4) có chương phân số, và lời giao việc dặn dùng câu điền khi đề bắt viết phân số tối giản; đề phụ huynh tự nhập cũng viết được câu như vậy.

### Nhóm J · Chủ app báo sau Phiên 9j ngày 21/10 (Phiên 9k)

Lỗi có từ Phiên 9i (L32), khi câu điền có đáp án là phân số bắt đầu so chữ riêng. QC tái hiện bằng `Quiz.score` trong node trên `main` commit `bd26bb0` (sau PR #87).

**L35. Câu điền có đáp án là phân số âm: dấu trừ khác kiểu thì bị chấm sai.**
- Đề phụ huynh tự nhập ghi đáp án bằng dấu trừ chữ in "−" (U+2212) hay gạch "–" (U+2013), như "Đáp án: −3/4". Dấu này hay có khi dán từ Word, PDF. Bàn phím chỉ gõ được "-", nên con gõ "-3/4" bị chấm sai. Gõ "-3/4 kg" (L34) cũng sai.
- Đáp án "-3/4" (gạch thường) thì ngược lại: con dán "−3/4" bị chấm sai. Gõ "- 3/4" (có khoảng trắng sau dấu trừ) sai với mọi kiểu dấu trừ, cả "-3/4".
- Cùng lỗi với hỗn số âm: đáp án "−1 1/2", gõ "-1 1/2" bị chấm sai.
- Đáp án là số thì không bị: "−7" nhận "-7", "−2,5" nhận "-2,5" (`numKey`, `numVals` đổi "−", "–" thành "-"). Câu trả lời bằng số cũng không bị: đáp án "−3/4" nhận "-3/4".
- Nguyên nhân: `fracT` (`js/quiz.js`, L32) chỉ bỏ khoảng trắng quanh "/" rồi so chữ, không đổi "−", "–" thành "-", không bỏ khoảng trắng sau dấu trừ. `isFrac` thì nhận cả ba kiểu dấu trừ và khoảng trắng đó, nên câu vẫn đi vào nhánh so phân số.
- Đề có sẵn không gặp: câu điền về số âm bị `tests/kiem-tra-de.js` cấm từ L33. Chỉ đề phụ huynh, thầy cô tự nhập bị (dòng nhắc số âm của L30 vẫn hiện cho các câu đó, nên con biết phải gõ dấu trừ, gõ đúng mà vẫn bị chấm sai).

### Nhóm K · Chủ app báo ngày 21/10 (Phiên 9l)

QC đối chiếu `modules/l6-giua-ki-1/index.html` trên `main` commit `bd26bb0` với mục lục sách Khoa học tự nhiên 6 của hai bộ sách. Bài ôn Ngữ văn (Bài 1–3), Toán (Bài 1–17) của cùng trang và bài ôn lớp 4 đánh số đúng sách Kết nối tri thức.

**L36. Bài ôn KHTN giữa kì I lớp 6 đánh số và đặt tên bài theo sách Chân trời sáng tạo.**
- Trang ghi "Sách Khoa học tự nhiên 6 Kết nối tri thức với cuộc sống", nhưng 20 bài trong `lessons` của môn KHTN (`k1`–`k15`, `k17`–`k19`, `k35`, `k36`) theo đúng số bài và tên bài của sách Chân trời sáng tạo: "Bài 9 · Oxygen", "Bài 2 · Các lĩnh vực chủ yếu của Khoa học tự nhiên", "Bài 7 · Thang nhiệt độ Celsius. Đo nhiệt độ", "Bài 17 · Tế bào", "Bài 35 · Lực và biểu diễn lực"…
- Sách Kết nối tri thức (sách của app) đánh số khác, ví dụ: Bài 2 An toàn trong phòng thực hành, Bài 3 Sử dụng kính lúp, Bài 4 Sử dụng kính hiển vi quang học, Bài 8 Đo nhiệt độ, Bài 11 Oxygen. Không khí, Bài 16 Hỗn hợp các chất, Bài 17 Tách chất ra khỏi hỗn hợp, Bài 18 Tế bào – đơn vị cơ bản của sự sống, Bài 40 Lực là gì.
- Con và bố mẹ thấy số bài sai ở nhiều chỗ: danh sách bài ở trang môn KHTN, dòng phạm vi "Trường dạy cuốn chiếu: Bài 1–15. Trường dạy song song: Bài 1–9, 17–19, 35–36", nút chọn phạm vi đề thi thử ("Bài 1–15", "Bài 1–9, 17–19, 35–36"), nhãn trên câu, mục "Theo bài" ở màn kết quả, tên lượt ôn ("KHTN · Bài 9") lưu vào kết quả và báo cáo tuần. Con đối chiếu với sách, đề cương của trường thì không khớp, nhất là với phạm vi "song song".
- Nội dung câu hỏi (110 câu) phần lớn vẫn hợp với sách Kết nối tri thức, vì hai bộ sách cùng chương trình. Lỗi là ở số bài, tên bài, tên chủ đề, cách chia phạm vi.
- Kì thi giữa kì I lớp 6 dự kiến từ 2/11/2026 (`gk1-l6`), nên cần sửa trước đó.
- Ngân hàng KHTN 6 cuối kì I (`data/banks/6-khtn.js`, Phiên N5) ghi chủ đề không kèm số bài, không bị lỗi này.

### Nhóm L · Phiên N24b ghi ngày 21/10 (PO ghi mã, Phiên 9m)

Phiên N24b đối chiếu bản PDF Ngữ văn 6 tập một, sách in năm 2026 (mã G1HH6V001h26, ĐKXB 7-2026; PR #94, mục “Chỗ chủ app nên xem”, ý 2). PO dò lại trên `main` commit `9af28fb`.

**L37. Đề và bài ôn Ngữ văn 6 còn câu về hai văn bản sách in năm 2026 đã thay.**
- Sách in năm 2026 đổi văn bản 3 của hai bài: Bài 1 «Tia nắng hạt mưa» (Lệ Bình, tr. 27) thay «Bắt nạt» (Nguyễn Thế Hoàng Linh); Bài 2 «Hương và Phai» (trích, Nguyễn Minh Châu, tr. 48) thay «Bức tranh của em gái tôi» (Tạ Duy Anh).
- Bài ôn `modules/l6-giua-ki-1/index.html` (kì giữa kì I lớp 6, `gk1-l6`):
  - Ghi nhớ của Bài 1 (`v1`) và Bài 2 (`v2`) còn một ý về mỗi văn bản cũ.
  - 6 câu hỏi thẳng về hai văn bản cũ (dòng 330, 331, 342–345 ở commit `9af28fb`; câu thứ 10, 11, 21–24 của môn Ngữ văn trong `items`): tác giả và lời nhắn của «Bắt nạt»; ngôi kể, tác giả, tên cô em gái của «Bức tranh của em gái tôi»; tâm trạng người anh trước bức tranh (câu này không ghi tên văn bản).
  - Năm câu khác lấy tên tác giả, nhân vật của hai văn bản cũ làm lựa chọn sai (“Tạ Duy Anh”, “Nguyễn Thế Hoàng Linh”, “Kiều Phương, người anh”).
- Ngân hàng `van6-ck1` (`data/banks/6-van.js`, kì cuối kì I lớp 6): `van6-ck1-de2` câu 1 (“Bắt nạt” thuộc thể loại nào) và câu 9 (đúng/sai: người kể chuyện của “Bức tranh của em gái tôi”); hai câu này cũng ở kho của `van6-ck1-ngau-nhien`. Một câu khác của Đề 2 lấy “Tạ Duy Anh” làm lựa chọn sai.
- Học sinh học sách in năm 2026 không học hai văn bản cũ, nên gặp câu lạ, dễ làm sai, và “chủ đề hay sai” của Bài 1, Bài 2 bị lệch.
- Kì kiểm tra giữa kì I lớp 6 dự kiến từ 2/11/2026, cuối kì I từ 21/12/2026.
- Phiên N24b chỉ đối chiếu Bài 1–3. Bài 4, Bài 5 của sách in năm 2026 (thuộc phạm vi cuối kì I) chưa ai dò.
- Ghi chú của Phiên 9m: số dòng, chữ cũ ở trên là của bản trước PR #96. PR #96 (Merge ở commit `9af28fb`) đã viết lại Ghi nhớ, 6 câu của bài ôn và câu 1, câu 9 của Đề 2 theo hai văn bản mới; 5 lựa chọn sai thay tên cũ là tên có trong Bài 1–2 (Lệ Bình, Nguyễn Minh Châu, “Hương, Phai, anh Định”). Phiên 9m đối chiếu lại với sách, đổi 5 lựa chọn sai đó sang tên không có trong Bài 1–3 và dò Bài 4, Bài 5 (không văn bản nào bị thay).

### Nhóm M · Chủ app báo ngày 22/10 (Phiên 9n, 9o)

**L38. Bấm “Bỏ qua” thì không quay lại câu đó được.**
- Đề ngân hàng (`Quiz.run` trong `js/quiz.js`, cả ôn luyện lẫn làm như thi): `#qzSkip` ghi câu là chưa làm (`g: null`) rồi sang câu sau; hết câu cuối là ra màn kết quả ngay. Làm như thi cũng không có đường về câu đã bỏ qua trước khi nộp.
- Bài ôn dạng trang (`l4-giua-ki-1`, `l6-giua-ki-1`, `ioe-4`, `ioe-6`): `#skipBtn` gọi `record(q, null)` (câu vào “Ôn câu sai”) rồi `next()`; hết câu là `finish()`.
- Con lỡ tay bấm, hoặc muốn để câu khó lại làm sau, thì câu đó tính là sai mà không được làm. Làm bài trên giấy thì học sinh quay lại câu bỏ trống được trước khi nộp.

**L39. Không có bảng số câu: không nhảy tới câu bất kì, làm như thi không sửa được câu đã trả lời.**
- Đề ngân hàng và bài ôn dạng trang chỉ đi lần lượt từng câu. Làm như thi, bấm “Trả lời” là sang câu sau; câu đã trả lời không mở lại để xem hay sửa trước khi nộp.
- Chủ app muốn có bảng số câu như khi làm bài kiểm tra trên máy tính: nhảy tới câu bất kì, sửa câu trả lời trước khi nộp (22/10/2026).

### Nhóm N · Phiên DS1 ghi ngày 23/10 (Phiên 9p, 9q)

Phiên DS1 dò `modules/l4-giua-ki-1/index.html` (Toán Bài 1–19, Tiếng Việt tuần 1–8) và phần Toán của `modules/l6-giua-ki-1/index.html` (Chương I–III) trên `main` commit `6314d28` với bản PDF sách in năm 2026: Toán 4 tập một (mã G1HH4T001h26), Tiếng Việt 4 tập một (G1HH4V001h26), Toán 6 tập một (G1HH6T001h26), số ĐKXB 7-2026 (PR #135). Tên bài, tên chủ đề, chủ điểm và phạm vi khớp mục lục. Số trang dưới đây là trang in. Kì kiểm tra giữa kì I lớp 4 và lớp 6 dự kiến từ 2/11/2026 (`gk1-l4`, `gk1-l6`).

**L40. Phần Toán của bài ôn giữa kì I lớp 4: một Ghi nhớ dễ hiểu sai, vài câu lệch bài, 17 câu quá gần sách.**
- Ghi nhớ Bài 1 (`b1`), ý thứ ba: “Số liền sau hơn số liền trước 1 đơn vị.” Câu này dễ hiểu sai. Sách cho câu “Số liền trước của một số bé hơn số liền sau của số đó 2 đơn vị” là Đúng (Bài 15, tr. 50, HĐ1d); khung tr. 50 nói hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị.
- Bài 2 (`b2`): hai câu “Tìm x, biết: x + 2 450 = 10 000”, “Tìm x, biết: x × 4 = 3 600” và hai ý Ghi nhớ về tìm số hạng, thừa số chưa biết. Bài 2 của sách (tr. 9–11) chỉ ôn tính nhẩm, đặt tính, tính giá trị biểu thức và bài toán có lời. Bài 1–19 không dùng chữ x cho số chưa biết.
- Bài 3 (`b3`): câu đúng/sai “Tổng của hai số lẻ là một số chẵn.” là điều sách không dạy (tr. 12–13). Ghi nhớ định nghĩa số chẵn, số lẻ bằng chữ số tận cùng; sách định nghĩa số chẵn là số chia hết cho 2, số lẻ là số không chia hết cho 2, còn chữ số tận cùng là phần nhận xét (tr. 12).
- Bài 5 (`b5`, “Giải bài toán có ba bước tính”): câu cố định “Một đội có 3 xe, mỗi xe chở 2 450 kg hàng và 1 xe chở 1 800 kg hàng…” chỉ có hai bước tính. Bối cảnh xe chở hàng gần bài tập 3 tr. 10 (4 xe chở gạo).
- Bài 11, Bài 12 (`b11`, `b12`): sách dạy lớp triệu, mười triệu, một trăm triệu ở Bài 11 (tr. 38). Bài 12 (tr. 41–44) dạy đọc, viết số đến lớp triệu và số 1 000 000 000 (một tỉ). Bài ôn để Ghi nhớ về lớp triệu và câu “Số mười triệu viết là:” ở Bài 12; Ghi nhớ Bài 11 không có lớp triệu, cả hai bài không có “một tỉ”.
- 17 câu cố định quá gần sách: câu khái niệm của khung kiến thức thành câu hỏi, cùng số liệu, hoặc cùng khung chỉ đổi số với bài tập (Rút ra N23 và “Rút ra khi dò `toan4-ck1`” ở mục 3 của `docs/KE-HOACH-NOI-DUNG.md`):
  - `b3`: “Từ 1 đến 20 có bao nhiêu số lẻ?” (tr. 13, HĐ3: từ 10 đến 31).
  - `b7`: “Đơn vị đo góc là:”, “Khi đo góc, ta đặt tâm của thước đo góc trùng với:” (khung tr. 23).
  - `b8`: “Góc bẹt bằng mấy góc vuông?”, đúng/sai “Góc tù bé hơn góc vuông.” (khung tr. 26); “Lúc 3 giờ đúng…”, “Lúc 6 giờ đúng, kim giờ và kim phút tạo thành:” (tr. 25, 28, 121).
  - `b11`: “Lớp nghìn gồm những hàng nào?” (khung tr. 37). `b12`: “Số mười triệu viết là:” (khung tr. 38).
  - `b15`: “Số tự nhiên bé nhất là:”, đúng/sai “Có số tự nhiên lớn nhất.” (khung và HĐ1 tr. 50); “Số tự nhiên liền trước của 100 000 là:” (tr. 51).
  - `b17`: “1 tấn bằng bao nhiêu tạ?” (khung tr. 56, tr. 125); “Một con voi trưởng thành có thể nặng khoảng:” 5 tấn (tr. 56, HĐ1: voi 4 tấn).
  - `b18`: “Diện tích một phòng học khoảng:” 50 m² (tr. 62–63, HĐ2, HĐ3); “1 m² = ___ cm²” (tr. 126).
  - `b19`: “1 thế kỉ = ___ năm” (khung tr. 66, tr. 67, tr. 126).
  PR #108 đã soạn lại các câu cùng loại ở `toan4-ck1` (voi nặng mấy tấn, góc của hai kim lúc 3 giờ và 6 giờ, tâm thước đo góc, số tự nhiên bé nhất).
- Ghi nhớ của các bài 4, 8, 11, 13, 14, 15, 17, 18, 19 chép gần nguyên văn khung kiến thức của sách; kiến thức đúng, phần lớn là định nghĩa, quy tắc (Bài 4 có thêm câu mô tả “Mỗi lần thay chữ bằng số…” của khung tr. 14). Câu sinh ngẫu nhiên (ngoài phạm vi dò của DS1, ghi để phiên sửa xem): lời dẫn của `perim` ghi công thức chu vi của khung (tr. 15–16); `step3` có hai bối cảnh gần bài tập của sách (cửa hàng bán hai buổi, buổi sau gấp mấy lần, hỏi còn lại: tr. 20, bài tập 2; mua hàng, đưa tiền, hỏi tiền trả lại: tr. 22, bài tập 3).

**L41. Phần Tiếng Việt của bài ôn giữa kì I lớp 4: nội dung ngoài tuần 1–8, hai kiểu bài Viết lệch sách.**
- Sách tuần 1–8 (Bài 1–16), Luyện từ và câu: Danh từ (tr. 9), Danh từ chung, danh từ riêng (tr. 18), Luyện tập về danh từ (tr. 24), Quy tắc viết tên cơ quan, tổ chức (tr. 32), Động từ (tr. 41), Luyện tập về động từ (tr. 49, tr. 57), Cách dùng và công dụng của từ điển (tr. 64). Viết: đoạn văn nêu ý kiến (Bài 2–5), báo cáo thảo luận nhóm (Bài 6–8), bài văn thuật lại một sự việc (Bài 9–11), bài văn kể lại một câu chuyện (Bài 12–16). Ghi nhớ về danh từ, danh từ chung và riêng, tên cơ quan, hai ý đầu của Ghi nhớ về động từ, hai kiểu bài Viết thứ ba, thứ tư và 6 bài đọc tự soạn của bài ôn khớp sách; không câu nào nhắc văn bản, tác giả, nhân vật của sách.
- Bài “Động từ” (`n4`): Ghi nhớ có ý “Các từ đã, đang, sẽ đứng trước động từ để cho biết thời gian của hoạt động” và ba câu chọn từ điền “sẽ” (“Ngày mai, lớp em ___ đi tham quan.”), “đã” (“Em ___ làm xong bài tập từ tối qua.”), “đang” (“Lúc này, mẹ ___ nấu cơm dưới bếp.”). Tuần 1–8 chỉ dạy động từ chỉ hoạt động, trạng thái (tr. 41), động từ chỉ hoạt động di chuyển (tr. 50), động từ thể hiện tình cảm, cảm xúc (tr. 57); không có đã, đang, sẽ.
- Kiểu bài Viết thứ nhất (`writing[0]`, “Viết đoạn văn nêu ý kiến”): đề và dàn ý nêu ý kiến về một nhân vật em yêu thích. Sách tuần 1–4 dạy đoạn văn nêu ý kiến về **một câu chuyện** đã đọc hoặc đã nghe: nói rõ thích hay không thích câu chuyện và nêu rõ lí do (Ghi nhớ tr. 15); dàn ý Mở đầu (tên câu chuyện, ý kiến chung), Triển khai (lí do, dẫn chứng), Kết thúc (khẳng định lại ý kiến) (tr. 19).
- Kiểu bài Viết thứ hai (`writing[1]`, “Viết báo cáo thảo luận nhóm”): dàn ý ghi phần đầu là tên báo cáo, nhóm, lớp, thời gian; phần cuối là người viết ghi tên; bảng kiểm không có quốc hiệu, tiêu ngữ, người nhận, chữ kí. Ghi nhớ tr. 29: báo cáo gồm phần đầu (quốc hiệu và tiêu ngữ, địa điểm và thời gian viết báo cáo), phần chính (tiêu đề, người nhận, nội dung báo cáo), phần cuối (chữ kí, họ và tên của người viết báo cáo); nội dung sắp xếp theo mục (mẫu tr. 28, dàn ý tr. 33, mỗi kết quả đánh dấu bằng dấu gạch ngang tr. 36).
- Chỗ nhỏ:
  - Ghi nhớ bài “Từ điển” (`n5`) và câu đúng/sai “Từ điển giúp em kiểm tra một từ viết đúng hay sai chính tả.” nói từ điển giúp kiểm tra chính tả. Sách nêu công dụng là cho biết từ loại, cách dùng từ qua ví dụ và nghĩa của từ (tr. 65, bài tập 3).
  - Câu đúng/sai “Khi viết tên cơ quan, tổ chức, ta viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên đó.” (`n3`) chép gần nguyên khung Ghi nhớ tr. 32 thành câu hỏi.
  - Câu “Trong câu “Mùa hè, em được về quê ngoại ở Nam Định thăm bà.”, danh từ riêng là:” (`n2`) dùng tên tỉnh đã sáp nhập năm 2025 (CLAUDE.md: không dựa vào đơn vị hành chính cũ; Rút ra N3).

**L42. Phần Toán của bài ôn giữa kì I lớp 6: hai Ghi nhớ lệch sách, số đối đặt ở Bài 13, 12 câu quá gần sách.**
- Tên ba chương, tên 17 bài (mục lục tr. 4), `scopeText` và hai phạm vi đề thi thử (Chương I–III: Bài 1–17; Chương I–II: Bài 1–12) khớp sách. Phần lớn Ghi nhớ đúng kiến thức; bài ôn dùng “phần số tự nhiên” như sách, không dùng “giá trị tuyệt đối”.
- Ghi nhớ Bài 2 (`b2`): “Chữ số nhỏ đứng trước chữ số lớn thì trừ: IV = 4, IX = 9.” Sách viết số La Mã không quá 30 bằng năm thành phần I, V, X, IV, IX; giá trị mỗi thành phần không đổi dù đứng ở đâu, số La Mã biểu diễn tổng giá trị các thành phần (XXIV = X + X + IV); sách không dạy quy tắc trừ (tr. 11; Em có biết tr. 12). Lời giải của câu sinh ngẫu nhiên `roman` có cùng câu đó.
- Ghi nhớ Bài 5 (`b5`): “Phép chia có dư: a = b · q + r với 0 < r < b. Nếu r = 0 thì a chia hết cho b.” Câu tự mâu thuẫn: đã ghi 0 < r rồi lại xét r = 0. Sách: a = bq + r với 0 ≤ r < b; r = 0 là phép chia hết, r ≠ 0 là phép chia có dư (khung tr. 18).
- Bài 13, Bài 14 (`b13`, `b14`): sách dạy số đối ở Bài 14 (“Hai số đối nhau”, tr. 63); Bài 13 (tr. 57–61) chỉ có số nguyên dương, số nguyên âm, tập ℤ, trục số, so sánh hai số nguyên. Bài ôn để ý Ghi nhớ “Số đối của a là −a…”, câu “Số đối của −8 là:” và câu sinh ngẫu nhiên `opp` ở Bài 13.
- Tên gọi: Ghi nhớ Bài 1 (`b1`) “Hai cách cho tập hợp: … hoặc chỉ ra tính chất đặc trưng”; sách gọi là hai cách mô tả một tập hợp, cách thứ hai là nêu dấu hiệu đặc trưng cho các phần tử (tr. 6). Câu “Các ước nguyên của 4 là:” (`b17`): sách viết “các ước của 4” (tr. 74), không dùng chữ “ước nguyên”, dễ nhầm với “ước nguyên tố” của Bài 10.
- 12 câu cố định quá gần sách:
  - `b1`: “Tập hợp các chữ cái trong cụm từ “NHA TRANG” là:” (tr. 7, “?”; lựa chọn sai chép đúng cách viết của bạn Nam trong sách); “Cách viết nào đúng?” với {x ∈ ℕ | x < 4} = {0; 1; 2; 3} (hai ví dụ của khung tr. 14 là đáp án và một lựa chọn sai).
  - `b2`: “Số La Mã XIV có giá trị là:” (tr. 11, “?”; tr. 12, bài tập 1.8).
  - `b3`: “Số tự nhiên nào không có số liền trước?” (tr. 13, Chú ý; tr. 28, bài tập 1.55).
  - `b6`: “Giá trị của 2⁵ là:” (tr. 24, bài tập 1.38).
  - `b7`: “Giá trị của 20 − 2 · 3² là:” (ví dụ của khung tr. 25 và bài tập tr. 26, 27 đều có 2 · 3²).
  - `b8`: “Tập hợp các ước của 12 là:” (tr. 31, HĐ1); “Các bội của 6 nhỏ hơn 30 là:” (tr. 31, Ví dụ 2b: trùng cả câu và đáp án).
  - `b11`: “Cô giáo có 24 quyển vở và 36 chiếc bút… Số phần quà nhiều nhất là” (tr. 45, Vận dụng 1; tr. 56, bài tập 2.58).
  - `b12`: “An cứ 4 ngày trực nhật một lần, Bình cứ 6 ngày…” (tr. 53, bài tập 2.42 cùng khung; BCNN(4, 6) là ví dụ tr. 49–50).
  - `b17`: “Các ước nguyên của 4 là:” (tr. 74, Ví dụ 3); “(−36) : 9 bằng:” (tr. 73, Luyện tập 1: (−63) : 9).
- Ghi nhớ lấy ví dụ trùng sách: `b1` ({x ∈ ℕ | x < 4} = {0; 1; 2; 3}, tr. 14), `b10` (60 = 2² · 3 · 5, đáp án của “?” tr. 40), `b17` (các ước của 6, tr. 74, Ví dụ 3).

### Nhóm O · Kiểm thử định kì ngày 24/10 (Phiên 9r)

QC chạy mọi bộ kiểm thử trên `main` commit `cc0c041`. Ở ngày thật tất cả in OK: `kiem-tra-de.js`, `so-bo-cham.js` (0, 0, 0), `admin-test.mjs`, `store-test.mjs`, `run.sh` (221 kiểm tra), `e2e.js` (khoảng 11 phút), `cloud-e2e.js` (khoảng 3,5 phút), và 2 527 câu chấm tự động của đề có sẵn đều được 1 điểm. Qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-02-21T10:00:00Z` thì `cloud-e2e.js` in OK, còn `e2e.js` hỏng (hai lần chạy như nhau).

**L43. `tests/chay-theo-ngay.js` không còn đúng với Playwright 1.63: `e2e.js` hỏng khi chạy như vào ngày khác.**
- Hiện tượng: `FAKE_NOW=2027-02-21T10:00:00Z node tests/chay-theo-ngay.js tests/e2e.js` in `E2E FAILED: backupOK, pinLockOK, ta1OK`. Hai lần chạy cùng kết quả. Cùng commit, chạy thẳng `node tests/e2e.js` thì in `E2E OK`.
  - Bước L2 (khóa PIN): tải lại trang ghi “Đợi 56 giây” thay vì 29–30 giây.
  - Bước L14 (sao lưu): `lastBackupAt` là `07:00:00.477`, tức giờ trong trang gần như không đi từ lúc tạo context (chạy thường: `07:00:31`); bản sao lưu lùi 8 ngày chỉ hiện “Đã 7 ngày chưa sao lưu”.
  - Bước TA1: đề `ta6-ck1-de1` không lưu kết quả (`lưu false`).
  - Cả ba là giờ trong trang bị lùi lại sau khi tải lại trang.
- Nguyên nhân: máy chạy kiểm thử đã lên Playwright 1.63.0 (cài ngày 23/10/2026; CLAUDE.md và Phiên 9g thử với 1.56). Từ bản này mã của Playwright gộp vào một file `playwright-core/lib/coreBundle.js`, không còn `lib/server/clock.js`. Script bọc nhận ra lời gọi `Date.now()` của đồng hồ Playwright bằng `/playwright-core[\\/]lib[\\/]server[\\/]clock/` trên stack, nên nay không nhận ra nữa: đồng hồ ghi vào nhật kí giờ đã lệch (`FAKE_NOW`), trang tải lại dựng giờ từ nhật kí đó bằng giờ thật, giờ trong trang bị lùi (chú thích đầu `tests/chay-theo-ngay.js` đã nói trước điều này). Lỗi ở script bọc, không ở app hay ở `e2e.js`. `cloud-e2e.js` vẫn qua vì các bước tải lại trang của nó không so giờ chặt như vậy.
- QC thử bản sửa trong thư mục tạm: đổi biểu thức thành `/playwright-core[\\/]lib[\\/](server[\\/]clock|coreBundle)/` thì `e2e.js` qua script bọc với cùng `FAKE_NOW` in `E2E OK` (khóa PIN “Đợi 30 giây”, “Đã 8 ngày chưa sao lưu”, `lastBackupAt` `07:00:31`).
- Hệ quả: kiểm tra L28 (kiểm thử không hỏng theo ngày chạy) của QC hằng ngày báo lỗi giả. Lần sau Playwright đổi cách đóng gói thì script bọc lại hỏng lặng lẽ như vậy, chỉ thấy qua vài kiểm tra về giờ.
- Đã sửa ở PR #174 (Phiên 9r), không dùng biểu thức QC thử ở trên. Biểu thức đó xét mọi dòng của stack, mà ở 1.63 hàm gọi lại của kiểm thử (máy chủ giả của `cloud-e2e.js` chạy qua `exposeFunction`; `route`) cũng có `coreBundle.js` ở các dòng dưới, nên lấy giờ thật: `cloud-e2e.js` qua script bọc với `FAKE_NOW=2027-02-22T10:00:00Z` in `CLOUD E2E FAILED` (“admin: số liệu nhanh…”, “admin: xem nhanh…”). Script bọc nay chỉ xét chỗ gọi `Date` (dòng đầu tiên của stack không thuộc script bọc), và dừng ngay khi cài đồng hồ mà không nhận ra lời gọi nào của Playwright.

### Nhóm P · Chủ app báo ngày 25/10 (Phiên 9s)

Chủ app yêu cầu ngày 25/10/2026: bài ôn IOE 6 phải có cấp trường như bài ôn IOE 4, làm gấp trước IOE cấp trường.

**L44. Bài ôn IOE 6 không có lộ trình cấp trường.**
- Hiện tượng: IOE cấp trường 26–28/11/2026 có lớp 6, kì thi `ioe-truong` trong `data/calendar-2026-2027.js` gắn bài ôn `ioe-6`. Nhưng `modules/ioe-6/index.html` chỉ có hai lộ trình: Ward Level (Units 1–6, từ 12/10/2026, 13 tuần, thi 7–9/1/2027) và City Level (Units 1–9, từ 11/1/2027). Bài ôn `ioe-4` có đủ School Level, Ward Level, Province Level. Học sinh lớp 6 ôn thi cấp trường chỉ có đề cấp xã/phường, Unit 1–6, trong khi lúc thi cấp trường lớp mới học xong Unit 4.
- Nguyên nhân: bài ôn IOE 6 soạn từ artifact gốc chỉ có hai vòng. Phạm vi lớp 6 của `ioe-truong` (“Unit 1–6”) cũng chưa đúng với lớp 6.
- Phạm vi cấp trường lớp 6: kế hoạch dạy học Tiếng Anh 6 Global Success (3 tiết mỗi tuần) dạy Unit 4 ở tuần 9–11, Unit 5 ở tuần 11–13, Unit 6 từ tuần 14 ([hoatieu.vn](https://hoatieu.vn/ke-hoach-giao-duc-tieng-anh-6-global-success-225730), tra ngày 25/10/2026). Năm học khai giảng 5/9/2026, nên 26–28/11 rơi vào tuần 12: lớp 6 đã học xong Unit 1–4, đang học Unit 5. Ngày thi IOE 2026–2027 (cấp trường 26–28/11/2026, cấp xã/phường 7–9/1/2027, cấp tỉnh/thành phố 4–6/3/2027) khớp với chú thích đầu `data/calendar-2026-2027.js` ([FPT Shop](https://fptshop.com.vn/tin-tuc/for-gamers/ioe-lop-3-197754), tra ngày 25/10/2026).
- Đã sửa ở PR #180 (Phiên 9s): lộ trình School Level (Units 1–4, 49 đề), ngân hàng `SCHOOL` 180 câu và `SCHOOL_L` 30 câu nghe; scope lớp 6 của `ioe-truong` là “Unit 1–4”.

### Nhóm Q · Kiểm thử định kì ngày 26/10 (Phiên 9t)

QC chạy mọi bộ kiểm thử trên `main` commit `a9379d5` (sau PR #192), Playwright 1.63.0. Ở ngày thật: `kiem-tra-de.js` (94 đề, 3 390 câu), `so-bo-cham.js` (0, 0, 0), `admin-test.mjs`, `store-test.mjs`, `run.sh` (221 kiểm tra), `cloud-e2e.js` (khoảng 4 phút) in OK, 3 310 câu chấm tự động của đề có sẵn đều được 1 điểm; `e2e.js` (khoảng 14,5 phút) lượt đầu in `E2E FAILED: l38OK`, chạy lại in `E2E OK`. Qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-02-23T10:00:00Z`: `cloud-e2e.js` in OK; `e2e.js` lượt đầu dừng giữa chừng ở bước N-IOE (L46), chạy lại in `E2E OK`. QC chạy thêm 20 script tính lại đáp án theo môn (`tests/toan4-ck2.js`, `tests/khtn6-ck2.js`…) và các script của bài ôn dạng trang: tất cả in OK, trừ `tests/bai-on-l6.js` (L45).

Chỗ chập chờn (lần đầu gặp, chưa tìm ra nguyên nhân, chưa ghi mã): lượt `E2E FAILED: l38OK` ở trên. Trong bước L38, L39, lượt sáng, chỉ ý `r.exRecap.ticks` sai: đồng hồ của màn “Xem lại bài làm” (đề `thunghiem6-dang-cau-moi`, làm như thi, đã làm hết 15 câu) vẫn ghi “Còn 29:57” sau khi kiểm tra chữ đè, chụp ảnh và đợi 1,2 giây (`tests/e2e.js` dòng 2864). Ba lượt `e2e.js` khác trong ngày (cả hai lượt ngày giả lập) đồng hồ chạy ở cả sáng và tối. Gặp lại ở lượt sau thì ghi mã.

**L45. `tests/bai-on-l6.js` in `BAI ON L6 SAI` trên `main` chưa sửa gì.**
- Hiện tượng: `node tests/bai-on-l6.js` (so với mặc định `origin/main`) in `✗ toan: hàm sinh câu đổi khác dự kiến: ` (sau dấu hai chấm không có gì), rồi `BAI ON L6 SAI`, mã thoát 1. Hai lần chạy như nhau. So với `HEAD` hay với commit gộp PR #139 (`39186fd`) cũng vậy; chỉ so với commit trước Phiên 9q (`39186fd^1`) mới in `BAI ON L6 OK`. `modules/l6-giua-ki-1/index.html` không đổi từ PR #139 (24/10/2026). Các script cùng loại chạy không tham số đều in OK: `bai-on-l4.js`, `bai-on-ioe4.js`, `bai-on-ioe6.js`, `so-du-lieu-bai-on.js`.
- Nguyên nhân: Phiên 9q viết script cho lần so với commit trước phiên. Nhánh “chỉ hai câu sinh ngẫu nhiên đổi hàm” (dòng 38–40) nhận ra commit trước 9q bằng điều kiện `old.APP.gen.opp && gens(ob).includes("opp,")`. Từ PR #139, câu sinh ngẫu nhiên thứ ba của Bài 14 dùng `opp`, nên điều kiện vẫn đúng với mọi commit sau đó. Hai bên giống nhau thì chuỗi khác biệt `d` rỗng, khác `"b13:opp→intcmp b14:intadd→opp"`, nên script báo lỗi. Nhánh `else` (hàm sinh câu phải giống commit đem so) không bao giờ chạy. Lỗi ở script, không ở bài ôn.
- Hệ quả: phiên sau sửa nội dung, lỗi của l6-giua-ki-1 (bài ôn dạng trang vẫn được sửa nội dung và lỗi) chạy script như CLAUDE.md dặn sẽ thấy `SAI` khi chưa sửa gì: dễ mất công tìm lỗi không có, hoặc quen bỏ qua dòng `SAI` rồi để lọt lỗi thật. Bộ kiểm thử hằng ngày của QC không có script này, nên lỗi có từ 24/10 mà chưa ai thấy.
- QC thử bản sửa trong thư mục tạm: đổi điều kiện thành “Bài 13 của commit đem so còn câu sinh ngẫu nhiên `opp`” (`ob.items.some((it) => it.l === "b13" && it.g === "opp")`) thì so với `origin/main`, `HEAD`, `39186fd`, `39186fd^1` đều in `BAI ON L6 OK`. Tạm đổi câu sinh ngẫu nhiên đầu tiên của Bài 13 trong bài ôn từ `intcmp` thành `opp` thì bản sửa vẫn báo `toan: hàm sinh câu khác origin/main` và `BAI ON L6 SAI`.
- Đã sửa ở PR #195 (Phiên 9t): nhánh “chỉ hai câu sinh ngẫu nhiên đổi hàm” chỉ chạy khi Bài 13 của commit đem so còn câu `opp` (commit trước Phiên 9q); từ PR #139 trở đi hàm sinh câu phải giống hệt. So với `origin/main`, `HEAD`, `39186fd`, `39186fd^1` đều in `BAI ON L6 OK`; tạm đổi câu sinh ngẫu nhiên đầu tiên của Bài 13 thành `opp` hay `intadd` thì in `BAI ON L6 SAI`.

**L46. `tests/e2e.js` thỉnh thoảng hỏng ở câu điền chữ cái của bài ôn IOE: chữ thứ hai không vào ô.**
- Hiện tượng: lượt `e2e.js` đầu tiên qua script bọc (ngày giả lập) dừng giữa chừng ở bước “IOE National Level track (N-IOE)”, IOE 6, màu sáng: `frame.waitForSelector: Timeout 30000ms exceeded … waiting for locator('#resBtns')` (`tests/e2e.js:3430`), không in `E2E OK` hay `E2E FAILED`. Chạy lại thì in `E2E OK`. QC tách phần dựng dữ liệu và bước N-IOE ra script tạm, chạy 4 lần với ngày giả lập: lần thứ hai hỏng y như vậy, kèm `n-ioe · ioe-6 · light: câu 3 mà trang ở câu 2`. Lúc đó trang ở câu 2/30, câu điền chữ cái (“delicious”, thiếu hai chữ), có dòng “Answer the question first, or tap Skip.”, mới 1 câu được ghi; nút `#endBtn` mở hộp hỏi “29 questions are not done…” nên không ra màn kết quả. Lỗi không do ngày giả lập: chỉ là hai việc chạy chen nhau.
- Nguyên nhân: với câu dạng `l`, hàm `wireQ` của `modules/ioe-4/index.html`, `modules/ioe-6/index.html` đặt con trỏ vào ô đầu sau 50 ms: `setTimeout(()=>ins[0].focus({preventScroll:true}),50)`. Kiểm thử gõ từng ô bằng `fr.fill('input.letter[data-m="j"]', …)` ngay khi câu hiện ra. `fill` của Playwright đặt con trỏ vào ô, rồi gõ chữ vào ô đang có con trỏ. Lần đặt con trỏ sau 50 ms mà chạy đúng giữa hai việc đó ở ô thứ hai thì chữ thứ hai bị gõ vào ô đầu (đã có chữ, `maxlength="1"`) và mất; ô thứ hai trống, câu bị coi là chưa trả lời. Timer 50 ms của trang có thể chạy muộn (trang bận; đồng hồ giả lập của Playwright chạy timer của trang theo từng nhịp), nên lúc gặp lúc không. Cùng cách gõ ở bốn chỗ: bước L27 (`answerIoe`, dòng 1829), 9o (dòng 3039), 9s (dòng 3252), N-IOE (dòng 3391). Ở bước N-IOE, vòng trả lời dừng, `waitForSelector("#resBtns")` hết 30 giây mà không được bắt lỗi, nên cả script dừng.
- QC kiểm chứng bằng script tạm mở riêng `modules/ioe-6/index.html`, câu `N55` (“convenient”, thiếu hai chữ): đặt con trỏ vào ô thứ hai, cho ô đầu nhận con trỏ (như timer 50 ms), rồi gõ chữ. Ô thứ hai trống; bấm nút thì hiện “Answer the question first, or tap Skip.”. Gõ như thường thì câu được ghi, sang câu sau.
- Học sinh gần như không gặp (phải chạm và gõ ô thứ hai ngay khi câu vừa hiện), nên chỉ sửa kiểm thử, không sửa bài ôn.
- Đã sửa ở PR #195 (Phiên 9t): hàm `fillLetters` của `tests/e2e.js` (đợi con trỏ ở ô đầu, gõ từng ô, đọc lại, gõ lại một lần, vẫn sai thì ghi lỗi của bước) dùng ở bước L27, 9o, 9s, N-IOE; bước N-IOE không ra màn kết quả thì ghi vào `nq.problems` rồi chạy tiếp. Script tạm gõ 300 câu chữ cái của `ioe-6` sau 35–65 ms kể từ lúc câu hiện, ở trang mở riêng và trong khung: cách gõ cũ mỗi bên 7 câu mất chữ, `fillLetters` không câu nào.

### Nhóm R · Kiểm thử định kì ngày 6/11 (Phiên 9u)

QC chạy mọi bộ kiểm thử trên `main` commit `5b1fcf4` (sau PR #288), Playwright 1.63.0. Tất cả in OK: `kiem-tra-de.js` (273 đề, 8 444 câu, 119 đề ngẫu nhiên), `so-bo-cham.js` (0, 0, 0), `admin-test.mjs`, `store-test.mjs`, `run.sh` (221 kiểm tra), `e2e.js` (khoảng 14 phút), `cloud-e2e.js` (khoảng 3,5 phút); qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-03-06T10:00:00Z` hai script đó cũng in OK. 8 080 câu chấm tự động của đề có sẵn đều được 1 điểm. 83 script khác trong `tests/` (tính lại đáp án theo môn, bài ôn dạng trang) đều in OK. Chỗ chập chờn của nhóm Q (`r.exRecap.ticks`) không gặp lại.

Ngoài các bộ trên, QC dò tay bằng script Playwright tạm (không vào repo): học sinh lớp 9 (khối bật từ 2/11/2026, PR #258) ở ngày thật, 360px sáng và tối. Đi Hôm nay, tab Bài ôn (mở mọi nhóm), Lịch thi (chi tiết `ck1-l9`, `vao10-2027`), Kết quả; làm như thi “Toán 9 · Thi thử vào 10 · Đề 1” rồi tự chấm, ôn luyện “Ngữ văn 9 · Thi thử vào 10 · Đề 1”; rồi phụ huynh xem trang chủ, báo cáo tuần. `audit` của `tests/e2e.js` không báo chữ đè, chữ tràn, nút thấp nào. Tìm được L47.

**L47. Đề tính điểm có câu tự luận: làm đúng hết phần app chấm vẫn bị ghi “đúng 30%”, báo cáo tuần bảo xem lại câu sai.**
- Hiện tượng (bản lưu trên máy, đồng hồ 6/11/2026 18:00 giờ Việt Nam, 360px; sáng và tối như nhau, chạy hai lượt như nhau): học sinh lớp 9 ôn luyện “Ngữ văn 9 · Thi thử vào 10 · Đề 1”, trả lời đúng cả 6 câu chấm tự động (3 điểm), tự chấm “Đủ” mọi ý của 4 câu tự luận (7 điểm).
  - Màn kết quả: lời khen “Chưa sao, An. Xem lại lời giải rồi thử lại nhé.”, điểm to “3/10”, ngay dưới là “Tổng tạm tính, gồm phần tự luận tự chấm: 10/10 điểm.”; mục “Câu cần xem lại” không có câu nào.
  - Kết quả lưu `r` 3, `t` 10 (kết quả tự chấm lưu riêng, 28/28 phần tư điểm).
  - Hôm nay: “Hôm nay: 1 bài · đúng 30%.” Nhóm “Thi tuyển sinh vào lớp 10” ở tab Bài ôn và thẻ kì thi ở Lịch thi: “Đã làm 1/16 bài · đúng 30%”. Tab Kết quả: ô “Điểm trung bình tháng” là 3, dòng bài “3/10 điểm”. Mở lại đề: thẻ “Lần trước: 3/10 điểm”.
  - Phụ huynh: thẻ của con “3 điểm hôm nay”. Báo cáo tuần: điểm TB 3, dòng môn “1 đề tính điểm: 3/10 điểm”, gợi ý “Ngữ văn mới đúng 30%: xem lại lời giải các câu sai rồi làm lại đề đó.”. Tin nhắn gửi bố mẹ có “Điểm trung bình 3/10” và gợi ý đó.
- Đề bị ảnh hưởng: đề tính điểm có cả câu chấm tự động và câu tự luận. Đó là 6 đề Ngữ văn thi thử vào 10 (phần app chấm 3 hoặc 3,5 điểm; khối 9 đang bật nên gia đình có con lớp 9 gặp ngay) và 5 đề Ngữ văn thi thử tốt nghiệp (3 điểm; khối 12 chưa bật). Làm đúng hết phần app chấm thì điểm lưu nhiều nhất 3/10 hoặc 3,5/10. Đề toàn tự luận (Toán thi thử vào 10) không lưu kết quả chấm tự động nên không gặp. Đề Toán thi thử tốt nghiệp không có tự luận nên đúng.
- Nguyên nhân: Phiên K5 (PR #198, commit `b094b34`) lưu phần chấm tự động với `t` là thang điểm của đề: `onFinish({ r: G ? G.got : right, t: G ? PTS : total, … })` trong `js/quiz.js`. Phần tự luận lưu riêng, không vào điểm trung bình, nhưng điểm của nó vẫn nằm trong mẫu số. Mọi chỗ tính phần trăm, điểm trung bình trong `js/app.js` lấy Σr/Σt (`sumRT`, `bySubject`): `progressOf`, `weekStats`, `weekTips` (gợi ý “mới đúng …%” khi dưới 70%), thẻ của con, ô “Điểm trung bình tháng”, dòng Hôm nay. Lời khen ở màn kết quả theo `G.got / PTS` (`d10n`). Lúc làm K5 chỉ có đề thử không có tự luận (Toán) hoặc ít tự luận (Tiếng Anh, 2/10 điểm). Đề thật có tự luận đầu tiên là Ngữ văn thi thử vào 10 (PR #244, 1/11/2026). Phiên N9-vao10-van đã ghi chỗ này trong mô tả PR #244 (“lỗi app, ngoài phạm vi phiên”) và ở mục 3.5 của `docs/KE-HOACH-NOI-DUNG.md` (ý “Rút ra từ Phiên N9-vao10-van”), nhưng chưa có mã lỗi, chưa có phiên sửa; Phiên RS9 bật khối 9 ngày 2/11.
- Hệ quả: con làm tốt mà app và tin nhắn gửi bố mẹ nói ngược lại (đúng 30%, xem lại câu sai không có). Điểm trung bình của con lớp 9 bị kéo xuống mỗi lần làm đề Ngữ văn thi thử.
- QC thử bản sửa trong thư mục tạm (không đẩy lên): thêm `auto` (điểm phần app chấm, tổng `pt` của câu không phải tự luận) vào 11 mục danh mục đó; trong `js/app.js` quy phần app chấm về thang của đề khi cộng (`r × pts / auto`, `t` giữ nguyên) ở `sumRT`, `bySubject`; lời khen theo `G.got / G.auto`. Cùng kịch bản: Hôm nay, tab Bài ôn, Lịch thi ghi “đúng 100%”, điểm trung bình 10, thẻ của con 10, không còn gợi ý “mới đúng 30%”, lời khen “Xuất sắc, An!”. Nhưng dòng “1 đề tính điểm” của báo cáo tuần thành “10/10 điểm”, trong khi tab Kết quả, thẻ “Lần trước”, điểm to vẫn ghi “3/10”. Vậy chỗ ghi điểm của một lần làm phải ghi rõ phần app chấm (mục 2, Phiên 9u).
- Đã sửa ở PR #319 (Phiên 9u): 11 mục danh mục có thêm `auto` (điểm tối đa của phần app chấm; `tests/kiem-tra-de.js` kiểm tra, `tests/ghep-de.js` tự ghi); `js/app.js` quy phần app chấm về thang của đề khi cộng (`rtOf`: `r × t / auto`) ở mọi chỗ cộng `r`, `t`; dòng bài ghi “… · phần app chấm” · “3/3 điểm”, thẻ “Lần trước” “3/3 điểm phần app chấm”, dòng môn của báo cáo tuần “1 đề tính điểm: 3/3 điểm phần app chấm”; màn kết quả “Xuất sắc, An!”, “3/3”. Cùng kịch bản: Hôm nay, tab Bài ôn, Lịch thi “đúng 100%”, điểm trung bình 10, thẻ của con 10, tin nhắn “Điểm trung bình 10/10”, không còn gợi ý “mới đúng 30%”. Kiểm thử: bước L47 của `tests/e2e.js`, kiểm tra “L47” của `tests/supabase/cloud-e2e.js`; ảnh trước, sau ở `docs/hinh-9u/`.

### Nhóm S · Kiểm thử định kì ngày 11/11 (Phiên 9v)

QC chạy mọi bộ kiểm thử trên `main` commit `f49a98a` (sau PR #297), Playwright 1.63.0. Tất cả in OK: `kiem-tra-de.js` (297 đề cố định, 119 đề ngẫu nhiên, 9 212 câu), `so-bo-cham.js` (0, 0, 0), `admin-test.mjs`, `store-test.mjs`, `run.sh` (221 kiểm tra), `e2e.js` (khoảng 14 phút), `cloud-e2e.js` (khoảng 3,5 phút); qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-03-11T10:00:00Z` hai script đó cũng in OK. 8 848 câu chấm tự động của đề có sẵn đều được 1 điểm. Không có Pull Request nào đang mở. L47 (Phiên 9u) vẫn chờ phiên sửa.

Ngoài các bộ trên, QC dò thêm bằng script Playwright tạm (không vào repo), bản lưu trên máy, 360px:
- Quản trị xem thử, ôn luyện mọi đề cố định (297 đề, 7 276 câu) và câu riêng của 60 đề ngẫu nhiên (1 936 câu, dựng thành đề tạm như bước L29 của `tests/e2e.js`), trả lời đúng theo dữ liệu, chạy `audit` của `tests/e2e.js` sau mỗi câu đã Kiểm tra và ở màn kết quả. Câu nào cũng được chấm đúng, không có lỗi trang. `audit` báo chữ đè ở ba câu: hai câu của L48 và câu 15/25 của `diali12-ck2-de2` (biểu đồ tròn, “8%” và “10%”). Câu 15 chỉ có hộp dòng chạm nhau, nét chữ cách nhau, nên không tính.
- Học sinh lớp 4, 6, 9 và phụ huynh ở ngày thật (11/11/2026, giữa kì kiểm tra giữa học kì I): Hôm nay, Bài ôn (mở mọi nhóm), Lịch thi, Kết quả, một đề của lớp 9, báo cáo tuần. `audit` không báo gì.
- Mọi hình SVG của đề có sẵn (534 hình) vẽ qua `Quiz.svg` với font của app, đo phần nét của từng kí tự (cách đo ở ý cuối của L48): chỉ hai hình của L48 có chữ đè.

**L48. Hai hình của đề có sẵn có chữ đè lên nhau; không kiểm thử nào xem hết hình của các đề.**
- Hiện tượng (bản lưu trên máy, 360px, sáng và tối như nhau):
  - `diali12-gk2-de2` (Địa lí 12 · Giữa kì II · Đề 2), câu 20/25, đúng/sai 4 ý, chủ đề “Phát triển kinh tế – xã hội ở Đồng bằng sông Hồng” (`data/banks/12-diali.js` dòng 330). Hình là biểu đồ kết hợp: cột là giá trị sản xuất công nghiệp của tỉnh B, đường là tỉ trọng của tỉnh trong vùng.
    - Năm 2024, nhãn cột “450” (toạ độ vẽ x 241, y 50) và nhãn điểm của đường “18” (x 241, y 48) trùng chỗ, đọc thành “4[18]0”. Lí do: 450/500 và 18/20 cùng là 90% chiều cao của hai trục.
    - Năm 2021, chấm tròn của đường (187; 72) nằm trên chữ số “6” của nhãn cột “360”; đường cũng đi qua nhãn này.
    - Bốn ý cần đúng các số đó (450 : 180, 12% → 18%, 450 : 18 × 100, mức tăng 80, 100, 90).
    - Khối 12 chưa bật nên gia đình chưa gặp. Câu còn được rút ở `diali12-gk2-ngau-nhien` và đề “Ôn chủ đề”.
  - Câu riêng 1/50 của `toan9-ck2-ngau-nhien` (Toán 9 · Cuối năm · Đề ngẫu nhiên), trắc nghiệm mức 1, chủ đề “Hàm số y = ax² (a ≠ 0)” (`data/banks/9-toan.js` dòng 808). Hình có bốn parabol.
    - Chữ “y” của trục tung (172; 18, chữ nghiêng) và nhãn “(P₁)” (180; 30, chữ đậm) chạm nhau: đuôi chữ y đè lên dấu “(” và chữ “P” (phần nét chồng khoảng 5 × 3 đơn vị vẽ).
    - Vẫn đọc được, nhưng trái quy định chữ không đè lên nhau.
    - Khối 9 đang bật. Ô (chủ đề này, mức 1) của đề ngẫu nhiên rút 1 trong 4 câu, nên học sinh lớp 9 gặp hình này khoảng một lần trong bốn lần làm. Đề “Ôn chủ đề” của chủ đề này cũng rút câu này.
- Cách tái hiện:
  - Quản trị bản lưu trên máy mở `#/quiz/diali12-gk2-de2`, Ôn luyện, đi tới câu có biểu đồ tỉnh B (đề không tính điểm nên thứ tự câu được xáo). `audit` của `tests/e2e.js` ở 360px báo `chữ đè lên nhau: "450" và "18"`.
  - Mở `#/quiz/toan9-ck2-ngau-nhien`, bấm “Làm đề khác” đến khi rút được câu “Bốn đường cong (P₁), (P₂), (P₃), (P₄)…”. `audit` báo `chữ đè lên nhau: "y" và "(P₁)"`.
- Nguyên nhân:
  - Hình do phiên làm đề tự vẽ: biểu đồ của PR #274 (Phiên N12-gk2-lichsu-diali, commit `61a5c1a`), hình parabol của PR #224 (Phiên N9-ck2-toan, commit `0d380d0`).
  - Script kiểm tra đề của từng môn đọc lại hình theo luật vị trí, không đo chữ chồng nhau. Bộ đọc biểu đồ kết hợp (`docKetHop` của `tests/lichsu-diali12-gk2.js`; cùng bộ ở `-ck1.js`, `-ck2.js`) chỉ đòi số của cột ngay trên đỉnh cột (y − 6) và số của đường ngay trên chấm tròn (y − 8); hai số trùng chỗ thì không bắt. `docParabol` của `tests/toan9-ck2.js` chỉ xét số ghi trên trục không bị đường cong đè. Trên `main`, hai script in `MATH OK`.
  - `audit` của `tests/e2e.js` bắt được, nhưng `e2e.js` chỉ mở vài đề, không đi qua hình của mọi đề.
- Hệ quả: học sinh không đọc được số cần để làm bài (Địa lí 12), hoặc thấy chữ đè nhau (Toán 9). Các phiên làm đề vẫn vẽ thêm biểu đồ, đồ thị, sơ đồ có nhãn mỗi ngày, nên lỗi này có thể lặp lại mà không ai thấy.
- QC thử cách kiểm tra (script tạm, không đẩy lên):
  - Vẽ mọi hình SVG của đề có sẵn qua `Quiz.svg` trong ô `.qfig` của trang app, sau khi `document.fonts.ready`.
  - Mỗi kí tự của mỗi thẻ `<text>` lấy một hộp nét chữ: điểm bắt đầu `getStartPositionOfChar(i)`, cộng phần nét `actualBoundingBoxLeft`, `Right`, `Ascent`, `Descent` của `measureText` trên canvas, với đúng font đã tính của thẻ đó. Hình hiện nay không có `<tspan>`, `<g>`, `transform`, nên toạ độ của thẻ là toạ độ của hình.
  - Báo khi hai kí tự của hai thẻ khác nhau có hộp nét chồng nhau quá 0,5 đơn vị vẽ theo cả hai chiều, hoặc khi một chấm tròn (bán kính ≤ 6) cách hộp nét của một kí tự chưa tới bán kính trừ 0,5.
  - Trên 534 hình hiện có, cách này chỉ báo đúng hai hình trên, chạy khoảng 2 giây. Đo theo hộp của cả chuỗi chữ thì báo nhầm thêm câu 8 của `diali12-gk2-de2`: đuôi chữ g của “Nghìn thuê bao” nằm xa số “980”, chữ “thuê” không chạm số đó. Vì vậy phải đo theo từng kí tự.
- Đã sửa ở PR #320 (Phiên 9v): biểu đồ của `diali12-gk2-de2` câu 20 ghi số của cột trong lòng cột, sát đỉnh (số liệu, đường, chấm tròn, số của đường giữ nguyên); nhãn “(P₁)” của hình bốn parabol dời xuống 8 đơn vị vẽ. `docKetHop` của `tests/lichsu-diali12-gk2.js`, `-ck1.js`, `-ck2.js` nhận số của cột ngay trên đỉnh hoặc trong lòng cột, và báo số của cột chồng số của đường, chấm tròn nằm trên số của cột (tự thử với hai chỗ đặt cũ). Bước mới “figures: no overlapping labels (L48)” của `tests/e2e.js` đo như QC ở trên mọi hình của đề có sẵn (cả hình của đoạn đọc, câu riêng của đề ngẫu nhiên; đổi toạ độ của `<g transform>`, `<tspan>`, không đo được thì báo); trên `main` trước khi sửa bước báo đúng hai hình này, sau khi sửa không báo gì. Ảnh trước, sau ở `docs/hinh-9v/`.

### Nhóm T · Kiểm thử định kì ngày 19/11 (Phiên 9w)

QC chạy mọi bộ kiểm thử trên `main` commit `91959aa` (sau PR #328), Playwright 1.63.0, PostgreSQL 16, máy có locale POSIX. In OK: `kiem-tra-de.js` (363 đề cố định, 135 đề ngẫu nhiên, 11 338 câu), `so-bo-cham.js` (0, 0, 0), `admin-test.mjs`, `store-test.mjs`, `e2e.js` (khoảng 13 phút), `cloud-e2e.js` (khoảng 3,5 phút); qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-03-19T10:00:00Z` hai script đó cũng in OK. 10 950 câu chấm tự động của đề có sẵn đều được 1 điểm. Không có lỗi chập chờn, không có Pull Request nào đang mở. Riêng `sh tests/supabase/run.sh` dừng ở bước nạp đề, hai lần như nhau (L49).

**L49. `sh tests/supabase/run.sh` dừng ở bước nạp đề từ PR #328: CSDL thử đếm byte, Supabase đếm kí tự.**
- Hiện tượng: trên `main` commit `91959aa`, `run.sh` in `schema.sql: OK` và ba dòng OK của các file cập nhật, rồi dừng khi nạp đề do `supabase/banks-to-sql.js` sinh ra: `ERROR: new row for relation "paid_banks" violates check constraint "paid_banks_note_check"`, ở đề `tin12-tn-de1` (Tin học 12 · Thi thử tốt nghiệp · Đề 1). Mã thoát 3, không in `RLS OK` hay `RLS FAILED`: 221 kiểm tra của `tests/supabase/rls-test.sql` không chạy. Hai lần chạy như nhau. Trên commit ngay trước PR #328 (`aaac801`), `run.sh` in `RLS OK: 221 kiểm tra`.
- Cách tái hiện: máy có locale C hoặc POSIX (máy của các phiên Claude Code: lệnh `locale` in `POSIX`), PostgreSQL 16: `sh tests/supabase/run.sh`.
- Nguyên nhân:
  - Cột `note` của bảng `paid_banks` có `check (char_length(note) <= 2000)` (`supabase/schema.sql`).
  - `run.sh` tạo CSDL thử bằng `initdb -D "$TMP/db" -U postgres --auth=trust`, không ghi mã hoá, nên mã hoá theo locale của máy. Locale C hoặc POSIX thì CSDL là `SQL_ASCII` (initdb in “The default database encoding has accordingly been set to "SQL_ASCII"”). Ở `SQL_ASCII`, `char_length` đếm byte. Supabase dùng `UTF8`, `char_length` đếm kí tự.
  - PR #328 (Phiên N12-tn-tin, commit `83e6cd6`) thêm 3 đề có ghi chú dài 1 556, 1 550, 1 507 kí tự, tức 2 010, 2 001, 1 947 byte UTF-8. Hai đề đầu quá 2 000 byte. Trước PR đó, ghi chú dài nhất là của `diali12-tn-de1`…`de8` (1 351 kí tự, 1 784 byte).
  - Trên Supabase thật, hai ghi chú này hợp lệ (dưới 2 000 kí tự); `banks-to-sql.js` cũng chưa dùng (để dành cho Phiên B2). App và máy chủ không lỗi: chỉ CSDL thử khác Supabase.
  - Phiên làm đề không chạy `run.sh`: CLAUDE.md chỉ bắt chạy khi sửa `supabase/`, `js/store-supabase.js`, `admin.html`…; PR #328 ghi đã chạy `kiem-tra-de.js`, `chay-mon.js`, `e2e.js`. `tests/kiem-tra-de.js` không kiểm tra độ dài ghi chú theo giới hạn cột của `paid_banks`. Vì vậy đề làm hỏng `run.sh` chỉ lộ ra khi QC hay phiên sửa phần đám mây chạy nó.
- Hệ quả: 221 kiểm tra RLS (quyền của từng vai trò, grant, trigger, hạn mức) không chạy được trên `main`. Phiên sau sửa `supabase/`, `js/store-supabase.js`, `admin.html` (G0, B1, B2, G1…) gặp lỗi không do mình gây ra. Các phiên đề thi thử tốt nghiệp còn trong hàng đợi cũng viết ghi chú dài như vậy, nên chỉ rút gọn ghi chú của ba đề này thì lỗi sẽ quay lại.
- QC thử bản sửa trong thư mục tạm (không đẩy lên): chép `run.sh`, thêm `-E UTF8 --locale=C` vào lệnh `initdb`. Trên `main` bản chép in `banks-to-sql.js: OK` và `RLS OK: 221 kiểm tra`, chạy thường hay với `LC_ALL=C.UTF-8` cũng vậy. Đếm theo kí tự, ở các đề cố định: ghi chú dài nhất 1 556 kí tự (giới hạn 2 000), tên dài nhất 41 (giới hạn 200), môn dài nhất 20 (giới hạn 60).
- Chạy tạm trước khi có Phiên 9w: `LC_ALL=C.UTF-8 sh tests/supabase/run.sh` (không sửa gì; initdb chọn UTF8 theo locale) in `RLS OK: 221 kiểm tra` trên `main`. Phiên nào phải chạy `run.sh` trước khi 9w gộp thì chạy như vậy và ghi vào Pull Request.

### Nhóm U · Phiên RS5 ghi ngày 26/11 (Phiên 9x)

Phiên RS5 bật khối 5 rồi chạy `tests/e2e.js`: một bước lỗi, do app ghi thứ tự khối theo dữ liệu đã lưu. Phiên RS5 không sửa `js/` (lời giao việc), nên ghi mã lỗi; lỗi của app không chặn việc bật khối.

**L50. Nhãn khối của mốc năm học trên máy có lịch cũ không xếp theo thứ tự: “Lớp 4, 6, 5, 9, 12”.**
- Hiện tượng: từ khi bật lớp 5 (Phiên RS5), trên máy hay tài khoản có lịch từ trước Phiên Lịch các khối mới, chữ “Lớp …” của kì thi dùng chung nhiều khối (mốc năm học Khai giảng, Kết thúc học kì I, Tết, Kết thúc năm học) ghi “Lớp 4, 6, 5, 9, 12”: trên thẻ kì thi ở tab “Mọi khối” của Lịch thi, ở chi tiết kì thi, ở danh sách kì thi của quản trị. Bước “default calendar reaches old data” của `tests/e2e.js` bắt được (máy có lịch cũ mở bản mới: `cal.ui.kg` là “Khai giảng năm học 2026–2027 · Lớp 4, 6, 5, 9, 12”, `cal.ui.detail` cũng vậy).
- Nguyên nhân: `gradesTxt` (js/app.js) nối các khối đang hiện theo thứ tự trong `grades` của kì thi. Lịch cũ có `grades: [4, 6]`; `Store._mergeSeedEvents` thêm khối mới vào cuối (`[4, 6, 1, 2, 3, 5, 7, 8, 9, 10, 11, 12]`). Khi đang bật lớp 4, 6, 9, 12, các khối hiện ra tình cờ vẫn tăng dần (4, 6, 9, 12); bật thêm lớp 5 thì lộ ra. Máy, tài khoản mới chép lịch mặc định (`grades: ALL`, tăng dần) nên không bị; form kì thi lưu khối đang hiện theo thứ tự tăng dần nên kì thi đã sửa qua form cũng không bị.
- Hệ quả: chỉ là thứ tự chữ; dữ liệu, cách lọc kì thi theo khối không sai.
- Tạm thời đến Phiên 9x: bước đó của `tests/e2e.js` so tập khối của ba nhãn (`gradesAre`), không so thứ tự (chú thích ghi L50).

### Nhóm V · PO chốt ghi chú của các phiên ngày 26/11 (Phiên 9y, 9z)

Ngày 26/11/2026 chủ app giao PO chốt các điểm các phiên ghi ở “Chỗ chủ app nên xem” (PR #249–#345). Điểm chỉ để biết thì giữ (đoạn “Quyết định còn hiệu lực khi viết lời giao việc”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); điểm phải sửa đề ghi thành mã lỗi dưới đây. PO dò lại trên `main` commit `f95e937`.

**L51. Phần tô của hình chia phần quá nhạt: phần tô và phần không tô chỉ khác nhau 1,2:1.**
- Hiện tượng: hình chia phần (phân số, hỗn số, tỉ số, phần trăm, xác suất…) tô phần được lấy bằng `fill="acc-soft"`, phần còn lại không tô. Chế độ sáng `acc-soft` (#e3eafb) trên nền trắng tương phản 1,2:1; chế độ tối #1f2c4f trên `surface` #1a2028 cũng 1,2:1. Thành phần đồ hoạ cần để hiểu nội dung phải đạt 3:1 (WCAG 2.2, tiêu chí 1.4.11). Con nhìn điện thoại ngoài trời, để độ sáng thấp hay khó phân biệt màu thì khó đếm đúng số phần tô. Phiên RS5 ghi ở PR #344, ví dụ `toan5-ck1-ngau-nhien` câu riêng 3 (11 ô tô, 1 ô trắng).
- Phạm vi: 342 hình của đề có sẵn có `fill="acc-soft"`, ở nhiều môn; phần lớn là cột biểu đồ, khối có viền `ink`, nhận ra bằng viền nên không phải đổi. Lỗi ở hình mà phần tô và phần không tô của cùng một hình là dữ kiện của câu hỏi.
- Nguyên nhân: quy ước hình (CLAUDE.md, câu “Hình trong dữ liệu…”; mục 3.2 của KE-HOACH-NOI-DUNG.md) chỉ dặn dùng tên token, không nói độ tương phản của phần tô; `acc-soft` là màu nền nhạt của nút, thẻ.
- PO quyết ngày 26/11/2026: phần tô dùng `fill="acc"` với `fill-opacity="0.6"`, không thêm token, không sửa `css/`, `js/` (`Quiz.svg` đã nhận `fill-opacity`). Tính từ token của `css/app.css`: sáng #798abc, 3,4:1 với nền trắng, 3,3:1 với `bg`, 4,8:1 với nét `ink`; tối #697ba9, 3,9:1 với `surface`, 3,6:1 với nét `ink`.

**L52. Toán 5 cuối năm viết đơn vị vận tốc khác sách: km/giờ, m/giây, m/phút.**
- Hiện tượng: kho `toan5-ck2-*` (PR #337) có 25 câu viết “km/giờ”, 6 câu “m/giây”, 3 câu “m/phút”, theo lời giao việc. Sách Toán 5 tập hai in năm 2026 giới thiệu “km/h (km/giờ)”, “m/s (m/giây)” ở Bài 59 rồi viết km/h, m/s ở các bài sau: chữ OCR ở OnUp-Book có km/h 35 lần, m/s 20 lần, km/giờ, m/giây mỗi chữ 1 lần, không có m/phút. Phiên N5-ck2-toan ghi ở “Chỗ chủ app nên xem” của PR #337.
- Hệ quả: chữ trên đề khác chữ con đọc trong sách và đề của trường. Khối 5 bật khi Merge PR #344 (26/11/2026), lịch sử câu của học sinh mới bắt đầu, nên đổi chữ câu bây giờ ít ảnh hưởng (`Quiz.key` đổi theo chữ câu hỏi).

**L53. Ngữ văn thi thử tốt nghiệp Đề 1, Đề 2: thang chấm câu viết nói ra đáp án ý đúng/sai của cùng đề.**
- Hiện tượng: `van12-tn-de1` câu 7 (đoạn văn phân tích nhân vật ông ngoại, 2 điểm): thang chấm, gợi ý nêu ông không mắng, chuyện năm mười sáu tuổi do ông kể, chiếc bình được trao lại, là các ý của câu 4 (đúng/sai 4 ý). `van12-tn-de2` câu 7 (đoạn văn đánh giá sức thuyết phục, 2 điểm) nêu người viết đối thoại công bằng với ý kiến trái chiều, là ý của một câu đúng/sai của đề đó. Ôn luyện mà mở câu 7 trước, bấm “Xem gợi ý”, rồi làm câu đúng/sai thì biết đáp án. Phiên N12-tn-van-c ghi ở PR #288; Đề 3–5 đã tránh.

### Nhóm W · Chủ app báo ngày 27/11 (Phiên 9aa)

Chủ app ngày 27/11/2026: IOE là cuộc thi tự nguyện, chỉ là phần thêm cho con nào tham gia; không đưa lên đầu, các đợt thi IOE không lên khung “Hôm nay ôn gì?”. PO dò trên `main` commit `3ce8728`: bản lưu trên máy, 360 × 740, con lớp 4 và lớp 6 mới tạo, chưa làm bài nào, đổi ngày bằng đồng hồ giả lập của Playwright.

**L54. Kì thi IOE lên thẻ “Hôm nay ôn gì?” và được tính như kì kiểm tra định kì.**
- Hiện tượng:
  - Ngày 27/11/2026 (IOE cấp trường 26–28/11 đang diễn ra): thẻ Hôm nay của con lớp 4 là “IOE · Global Success 4”, “IOE cấp trường đang diễn ra. Bài này bạn chưa làm…”, nút “Vào ôn”; lớp 6 là “IOE · Global Success 6”. Mục tiêu huy hiệu là “Hết bài ôn · IOE cấp trường”. Tab Bài ôn mở sẵn nhóm IOE cấp trường; nhóm Kiểm tra cuối học kì I thu gọn bên dưới.
  - Lặp lại ở các đợt IOE sau: ngày 9/1/2027 (IOE cấp xã/phường; cuối kì I hết ngày 8/1); từ 10/1 đến 6/3/2027, vì IOE cấp tỉnh/thành phố đứng trước giữa kì II của lớp 4, 6 (15/3): gần hai tháng thẻ chỉ gợi ý IOE, ngày 20/1 thẻ ghi “IOE cấp tỉnh/thành phố còn 43 ngày”; ngày 30/3/2027 (IOE cấp quốc gia).
  - Ngày 20/1/2027, “Kì thi tiếp theo · Lớp 4”, “· Lớp 6” ở trang quản trị là IOE cấp tỉnh/thành phố; tin nhắn báo cáo tuần của con lớp 4 ghi “Sắp tới: IOE cấp tỉnh/thành phố…”, báo cáo tuần ghi “Bài ôn chưa làm: IOE · Global Success 4.”.
  - Kì kiểm tra định kì có gắn bài ôn IOE (`gk1-l6`, `ck1-l6` có `ioe-6`; `ck1-l4` có `ioe-4`): đầu nhóm ghi “14 bài ôn” (lớp 4), “17 bài ôn” (lớp 6), có tính bài ôn IOE. Theo code: tiến độ và huy hiệu “Hết bài ôn · Kiểm tra cuối học kì I” cần cả bài ôn IOE; khi các đề của kì đã làm hết, `todayPick` đưa bài ôn IOE lên làm bài chính trước đề đúng dưới 90%; thẻ của con ở khu phụ huynh (`kidCard`, bản đám mây) dùng cùng `nextEvent`, `examSubjects`.
- Nguyên nhân: `practiceEvent` (kì gần nhất có bài ôn) và `nextEvent` không phân biệt loại kì; ở kì IOE, bài ôn IOE là bài ôn thường (`examItems`); `practiceFor`, `practiceCount` đếm mọi bài ôn của kì; `todayPick`, `weekTips`, `examSubjects` lấy cả `it.ioe`; `practiceGroups` xếp nhóm theo ngày và mở nhóm đầu.
- Hệ quả: con không thi IOE bị kéo sang IOE nhiều tuần liền, không bao giờ “đã làm hết” kì thường; bố mẹ được nhắc về IOE như một kì thi.

### Nhóm X · Kiểm thử định kì ngày 4/12 (Phiên 9ab)

QC chạy mọi bộ kiểm thử trên `main` commit `d1ba7fe` (sau PR #378), Playwright 1.63.0, PostgreSQL 16, máy có locale POSIX. Tất cả in OK: `kiem-tra-de.js` (390 đề cố định, 145 đề ngẫu nhiên, 13 368 câu), `so-bo-cham.js` (0, 0, 0), `admin-test.mjs` (106 kiểm tra), `store-test.mjs`, `run.sh` (224 kiểm tra), `e2e.js` (khoảng 15 phút), `cloud-e2e.js` (khoảng 3,5 phút); qua `tests/chay-theo-ngay.js` với `FAKE_NOW=2027-04-03T10:00:00Z` hai script đó cũng in OK. 12 959 câu chấm tự động của đề có sẵn đều được 1 điểm. Chạy thêm `node tests/chay-mon.js`: 110/110 script OK. Không có lỗi chập chờn, không có Pull Request nào đang mở. `so-bo-cham.js` đếm 374 câu điền của đề có sẵn, còn `kiem-tra-de.js` đếm 536: soát chỗ lệch thì thấy L55.

**L55. Hai công cụ bỏ qua câu riêng của đề ngẫu nhiên: `tests/so-bo-cham.js` không so 162 câu điền, `supabase/banks-to-sql.js` không có 3 620 câu.**
- Hiện tượng:
  - `tests/so-bo-cham.js` so bộ chấm câu điền bản cũ với bản mới; CLAUDE.md bắt chạy khi sửa cách chấm câu điền. Đầu file ghi là so “trên mọi câu điền khuyết của đề có sẵn”, nhưng script chỉ lấy câu của đề cố định. Trên `d1ba7fe` script in “Số câu điền khuyết: 393 (trong đó 19 câu chữ kiểu quản trị viên nhập)”, tức 374 câu của đề có sẵn; `kiem-tra-de.js` đếm 536. 162 câu điền riêng của 50 đề ngẫu nhiên (30%) không được so. Lúc đặt bản mặc định `c66061e` (Phiên 9k, 21/10/2026) mới thiếu 17 câu.
  - `supabase/banks-to-sql.js` sinh SQL cho bảng `paid_banks`: `run.sh` nạp SQL này để thử giới hạn cột; Phiên B2 sẽ dùng nó để đưa đề trả phí lên máy chủ. Script bỏ mọi đề ngẫu nhiên, cả câu riêng: dòng đầu SQL ghi “390 đề từ data/banks/”. 3 620 câu riêng của 92 trong 145 đề ngẫu nhiên (27% của 13 368 câu) không có trong SQL. Mục 5 của [THIET-KE-TAI-KHOAN.md](THIET-KE-TAI-KHOAN.md) lại ghi script “chuyển mọi đề trong `data/banks/` thành SQL”.
- Cách tái hiện: `node tests/so-bo-cham.js` (dòng đầu), `node tests/kiem-tra-de.js` (“536 điền khuyết”), `node supabase/banks-to-sql.js | head -1`. Đếm bằng `tests/nap-de.js`: câu của đề ngẫu nhiên có `q.src === b.id` là câu riêng.
- Nguyên nhân: Phiên K3 (commit `69ad297`, 18/10/2026) thêm đề ngẫu nhiên và cho cả hai script lọc `filter(b => !b.pool)`, vì kho câu của đề ngẫu nhiên gộp từ các đề cố định trong `from`. Chú thích còn ghi như vậy: “đề ngẫu nhiên chỉ gộp câu của đề cố định” (`so-bo-cham.js`), “app tự gộp từ các đề cố định” (`banks-to-sql.js`). Từ Phiên N1 (commit `bef0fcf`, 19/10/2026) đề ngẫu nhiên có câu riêng, chỉ ghi ở mục của đề ngẫu nhiên trong file câu hỏi; hai script không sửa theo. Phiên BS chỉ thêm câu riêng, nhiều phiên N cũng vậy, nên phần bị bỏ tăng dần. `tests/de-chung.js` (`cacCau`, dùng ở mục “Kho khác” của `tests/soat-nhap.js`), `tests/nap-de.js` (đếm chủ đề), `tests/ghep-de.js` đã lấy câu riêng (`!b.pool || q.src === b.id`).
- Hệ quả:
  - Hôm nay chưa sai gì. QC chạy bản chép của `so-bo-cham.js` có lấy câu riêng (thư mục tạm, không đẩy lên): 536 câu của đề có sẵn và 19 câu kiểu quản trị viên nhập, 30 517 cách gõ; ba dòng cuối đều 0. Lượt kiểm thử định kì đã thử đáp án đúng của mọi câu riêng.
  - Phiên sau sửa cách chấm câu điền không thấy chỗ khác ở 30% câu điền (phần này còn tăng), nhất là gõ sai mà được điểm: kiểm thử định kì chỉ thử đáp án đúng.
  - Lời giao việc B2 (mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md)) ghi “Câu hỏi của các đề còn lại chỉ nằm trong bảng paid_banks (supabase/banks-to-sql.js sinh SQL…)” và “Gỡ câu hỏi đề trả phí khỏi data/”, không nhắc đề ngẫu nhiên. Làm đúng như vậy thì mất 3 620 câu riêng: đề trộn chỉ còn câu của đề cố định; số chủ đề “Ôn chủ đề” đủ 10 câu giảm từ 669 còn 314 (QC đếm bằng `Quiz.topicBank`, bỏ câu riêng).

### Nhóm Y · PO chốt ghi nhận nội dung ngày 16/12 (Phiên 9ac)

Ngày 16/12/2026 chủ app giao PO chốt các điểm còn chờ: ghi nhận nội dung X86 của đợt UAT 11/12/2026 (mục 4 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)) và hai hình Phiên 9y ghi “PO xem có cần mã lỗi mới” (PR #352). PO đếm trên `main` commit `3f2d108`. Phiên 9ac đã sửa ngày 25/12/2026 (PR #544; cách sửa ở mục 2).

**L56. Lời dặn của đề viết cho người làm đề, có thuật ngữ.**
- Hiện tượng: 674 đề có lời dặn (`note`). 355 lời dặn còn “Có lời giải từng câu.” (UX24 chỉ bỏ ở 15 đề); 72 lời dặn tiếng Anh còn “Every question has an explanation.”; 242 lời dặn ghi số câu từng mức (“Đề có 10 câu mức Biết, 8 câu mức Hiểu, 7 câu mức Vận dụng.”); “cấu trúc đề” ở 196, “ma trận” ở 55 lời dặn (ví dụ `tin12-ck1-de1`: “Phạm vi cuối học kì I theo ma trận đề tra được: Chủ đề 1 … 4 câu; …”); 49 lời dặn có chữ dặn người làm đề (ví dụ `toan7-ck1-de1`: “Chủ đề ghi theo tên bài; Bài 5, Bài 13 ghi gọn.”).
- Hệ quả: lời dặn dài nằm trong `details#qNote` ở màn mở đề (UX17). Con, bố mẹ mở ra thì đọc thấy chữ của người làm đề, thuật ngữ và câu thừa (app đã hiện số câu, số phút, lời giải).
- Nguyên nhân: Quy định chung của các phiên N chưa nói về lời dặn; các phiên chép phạm vi, ma trận của lời giao việc vào `note`.
- PO quyết: thêm ý “Lời dặn” ở Quy định chung; Phiên 9ac sửa lời dặn đã có và thêm kiểm tra vào `tests/kiem-tra-de.js`.

**L57. Hai hình mà màu là dữ kiện có tương phản thấp.**
- `khtn6-ck2-de1` câu 18: Mặt Trăng, nửa sáng `fill="sun"`, nửa tối `fill="line"`; câu hỏi ghi “phần màu vàng là phần sáng”. Ở giao diện sáng hai nửa chỉ khác nhau 1,4:1 (Phiên 9y đo); thành phần cần để hiểu nội dung phải từ 3:1 (WCAG 2.2, tiêu chí 1.4.11).
- `congnghe9-ck1-de1` câu 8: sơ đồ hệ thống giáo dục quốc dân, “màu của ô cho biết ô thuộc phần nào (xem chú thích)”; ba màu nhạt `acc-soft`, `ok-soft`, `sun-soft` gần cùng độ sáng, chỉ khác sắc màu (WCAG 2.2, tiêu chí 1.4.1: không dùng màu là cách duy nhất).
- Nguyên nhân: kiểm tra phần tô của L51 chỉ xét hình chia phần; Phiên 9y ghi hai hình này để PO xem.
- PO quyết: Phiên 9ac sửa hai hình; không thêm kiểm tra chung (hai hình riêng lẻ).

### Nhóm Z · Chủ app yêu cầu ngày 16/12 (Phiên 9ad)

Tối 16/12/2026 chủ app yêu cầu tách Tin học và Công nghệ thành hai môn riêng (“hiện không hiểu sao lại chung nhau”). PO dò trên `main` commit `ac4a71b`.

**L58. Lớp 4, 5: Tin học và Công nghệ là một môn, mỗi đề có cả hai phần.**
- Hiện tượng:
  - Lớp 4, 5 có môn “Tin học và Công nghệ” (mã `tincn`; `data/banks/4-tincn.js`, `5-tincn.js`). 8 đề cố định (cuối kì I, cuối năm), mỗi đề 25 câu, 35 phút: câu 1–13 là Tin học, câu 14–25 là Công nghệ. 4 đề ngẫu nhiên, ma trận rút 13 câu Tin học và 12 câu Công nghệ. Câu riêng của đề ngẫu nhiên cuối năm: lớp 4 có 34 câu Tin học, 36 câu Công nghệ; lớp 5 có 44 câu Tin học, 6 câu Công nghệ. Đề ngẫu nhiên cuối kì I không có câu riêng.
  - Tab Bài ôn có một hàng “Tin học và Công nghệ”. Làm đề như thi thì con ôn Tin học cũng phải làm 12 câu Công nghệ, và ngược lại. Bên “Ôn theo chủ đề”, chủ đề có tiền tố “Tin học · ”, “Công nghệ · ”.
  - Lớp 6–12 đã là hai môn “Tin học” (`tin`), “Công nghệ” (`congnghe`).
- Căn cứ: chương trình 2018 có một môn “Tin học và Công nghệ” ở tiểu học, nhưng sách là hai cuốn riêng (Tin học 4, Công nghệ 4). Quyết định 2904/QĐ-BGDĐT ngày 7/10/2022 đính chính Phụ lục 1, 2 của Thông tư 27/2020/TT-BGDĐT: học bạ và bảng tổng hợp chia môn này thành hai dòng “Tin học và Công nghệ (Tin học)”, “Tin học và Công nghệ (Công nghệ)”, mỗi dòng có mức đạt được và điểm kiểm tra định kì riêng. Ở trường, con làm hai bài kiểm tra riêng.
- Nguyên nhân: đề Tin học và Công nghệ 4 đầu tiên (PR #13, #14) đặt theo tên môn của chương trình; các phiên sau và lớp 5 làm theo (đoạn “Chung của các phiên lớp 5”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): “mã môn như lớp 4”).
- PO quyết: Phiên 9ad chia lại câu đã có thành hai môn. Gấp: kì “Kiểm tra cuối học kì I” của lớp 4, 5 trong lịch mặc định bắt đầu 28/12/2026.

### Nhóm AA · Chủ app yêu cầu ngày 17/12 (Phiên 9ae)

Tối 17/12/2026 chủ app yêu cầu gấp thêm dạng ôn bài toán suy luận, thực tế cho Toán 6 cuối kì I, kèm câu mẫu: “Lớp 45 bạn đi dã ngoại, 5 bạn bị ốm không tham gia được. Các bạn tham gia đóng thêm mỗi bạn 30 000, hỏi tổng chi phí của buổi dã ngoại.” PO dò trên `main` commit `7dea5f3`.

**L59. Toán 6 cuối kì I chưa có chủ đề bài toán thực tế cần suy luận nhiều bước.**
- Hiện tượng: kho Toán 6 cuối kì I (`toan6-ck1-de1`, `-de2` và 58 câu riêng của `toan6-ck1-ngau-nhien`) có 104 câu chấm tự động, chia theo 9 chủ đề theo bài (từ “Tập hợp các số tự nhiên” đến “Tính đối xứng”). Chỉ một số câu có bối cảnh đời sống (PO đếm thô khoảng 17 câu), rải ở các chủ đề, phần lớn một, hai bước. Bên “Ôn theo chủ đề” của tab Bài ôn không có dòng nào để con luyện riêng bài toán có lời văn cần suy luận như câu mẫu (tìm tổng từ phần chênh lệch).
- PO quyết: Phiên 9ae thêm chủ đề mới “Toán thực tế, suy luận” (30 câu riêng của `toan6-ck1-ngau-nhien`) và đưa chủ đề vào ma trận đề trộn. Gấp: kì “Kiểm tra cuối học kì I” của lớp 6 trong lịch mặc định bắt đầu 21/12/2026.

### Nhóm AB · Chạy thử mọi vai ngày 22/12 (Phiên 9af)

Chủ app giao ngày 22/12/2026: “UAT App ở tất cả các role, ghi lỗi và điểm khó sử dụng”. PO chạy trên `main` commit `d425df7`, ngày giả lập 22/12/2026 19:30, điện thoại 360 × 740. Bản lưu trên máy: quản trị, phụ huynh, chín con lớp 4–12. Bản đám mây trên máy chủ giả: chủ app, Phụ huynh, con. Cách chạy, số đo và điểm khó dùng (X97–X104): đoạn “Đợt UAT 22/12/2026” ở mục 3, 4 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md). Lỗi nào cũng tái hiện ít nhất hai lần.

![L60, L63, L64](hinh-ux-4x/uat-22-12-loi.jpg)

**L60. Đề thi thử có tự luận: nộp bài rồi mà chưa bấm “Lưu điểm tự chấm” thì rời màn là mất. Nặng.**
- Hiện tượng:
  - An (lớp 9) làm như thi “Toán 9 · Thi thử vào 10 · Đề 1” (15 câu tự luận, làm ra giấy) hơn 100 phút, nộp bài, tự chấm tới “Bài 6 · 6/7 bài”, tổng tạm tính 6/10. Bấm Back, “Về trang chính”, logo, tải lại trang, hay đóng app rồi mở lại: app không hỏi gì. Tab Kết quả ghi “Chưa có bài nào”, Hôm nay không có “Làm tiếp”, chuỗi ngày và báo cáo của Phụ huynh không có buổi làm bài đó. Bản đám mây cũng vậy, máy chủ không nhận kết quả nào.
  - “Ngữ văn 9 · Thi thử vào 10 · Đề 2”: phần app chấm đã lưu, phần tự chấm mất, không hỏi.
  - Ảnh hưởng 21 đề (10 Toán vào 10, 6 Ngữ văn vào 10, 5 Ngữ văn tốt nghiệp) và 12 đề theo đề chung của Sở sắp làm (sau Phiên K6). Con cũng không để bài đó tối chấm cùng bố mẹ được.
- Nguyên nhân (js/quiz.js, `finish()`): nộp bài thì `drop()` bỏ lượt dở và `S.done = true`. Đề không có câu app chấm (`total` = 0) thì `opts.onFinish` không chạy. Mức đã chọn chỉ nằm trong `S.self`, chỉ lưu khi bấm `#qzSelfSave` ở bài cuối. `h.busy()` đọc `!S.done` nên chốt rời trang của app không hỏi.

**L61. Trang admin, tab “Câu bị báo”: các khối dính sát nhau. Nhẹ.**
- Số liệu, ô lọc, nút “Chép cho phiên sửa đề”, danh sách, nút “Tải lại” cách nhau 0px, đo ở 360px và 1 366px. Các tab khác cách 14px.
- Nguyên nhân (admin.html): phần thân vẽ vào `<div id="rpBody">` không có lớp `stack`.

**L62. Kì thi chưa có bài ôn vẫn có link “Ôn cho kì này →”, mở ra bài của kì khác. Vừa.**
- Duy (lớp 11) mở chi tiết “Kiểm tra cuối học kì I” (đang diễn ra, app chưa có đề kì này) rồi chạm link: tab Bài ôn mở nhóm “Kiểm tra giữa học kì II”, không có lời nào. Kì bố mẹ tự thêm mà không gắn bài (“Kiểm tra 15 phút Toán”) cũng vậy.
- Nguyên nhân (js/app.js, `openEvent`): với học sinh, link luôn có, không xét kì có bài hay không. Phụ huynh, quản trị mở hộp này thì thấy “Chưa có bài ôn cho mục này.”

**L63. Chi tiết kì thi: link “Ôn cho kì này →” nằm đúng sau thanh tab. Vừa.**
- Ở 360 × 740, link nằm ở 679–723px mà thanh tab bắt đầu từ 677px: bị che hết, ở cả bốn kì đã thử (lớp 4, 10, 12). 390 × 844 cũng che cả bốn kì; 412 × 915 che ba, 768 × 1024 che hai. Con chỉ thấy nút “Thêm vào lịch điện thoại”.
- Nguyên nhân (js/app.js, `openEvent`): `box.scrollIntoView({ block: "nearest" })` đưa đáy hộp `#evDetail` về mép dưới màn hình, chỗ có thanh tab cố định cao 63px. Đây là lí do của ghi nhận “link nằm dưới màn đầu” ngày 9/12/2026 (UX23c, mục 5 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)).

**L64. Xem lại câu sai ở màn kết quả: thiếu hình, bốn ý, đoạn đọc; câu đúng một phần bị gạch cả dòng. Vừa.**
- Làm như thi thì con chỉ xem đáp án, lời giải được ở màn này. Mở câu sai ở “Câu cần xem lại” (`#qzReview`):
  - câu có hình thì không có hình, ví dụ `vatli10-ck1-de1`: “… đang đứng yên như hình bên. Lực căng của dây (1) có độ lớn bao nhiêu niutơn?”;
  - câu đúng/sai 4 ý chỉ có “Mỗi ý sau đúng hay sai?” và “a) Sai; b) Đúng; c) Đúng; d) Đúng”, không có chữ của bốn ý;
  - câu có đoạn đọc thì không có đoạn đọc;
  - câu nối cột, đúng/sai 4 ý, sắp xếp mà đúng một phần: cả dòng “Bạn trả lời” bị gạch đỏ, kể cả cặp đúng, ý đúng. Con phải tự so hai dòng để biết sai ở đâu.
- Hộp xem câu đúng (`#qzPeek`) có hình, nhưng cũng không có bốn ý, đoạn đọc.
- Quy mô: 3 773 trong 14 947 câu app chấm của các đề cố định (25%; lớp 12: 30%) cần hình, đoạn đọc hoặc bốn ý mới hiểu.
- Cách tránh tạm: “Ôn lại N câu sai” hiện đủ câu.
- Nguyên nhân (js/quiz.js, `finish()`): `reviewPanel` chỉ vẽ câu hỏi, `givenText` (trong thẻ `<s>`), `correctText`, lời giải; `peekHtml` thêm hình.

**L65. Bảy chỗ chữ trên màn không đúng sự việc. Vừa (ý a), còn lại nhẹ.**
- a) Thẻ của con ở khu phụ huynh (cả hai bản): “Kiểm tra cuối học kì I đang diễn ra · chưa ôn Toán, Tiếng Anh, …”, trong khi An đã làm “Toán 9 · Cuối kì I · Đề 1” 8 ngày trước, đúng 18/25. `kidCard` đếm trong 7 ngày mà chữ không nói; báo cáo tuần ghi đúng “Tuần này chưa ôn …”.
- b) Báo cáo tuần của con chưa làm bài nào từ trước tới nay: “Tuần sau bắt đầu lại nhẹ nhàng: mỗi ngày một đề ngắn 20–30 phút.” (`weekTips`). Con mới dùng thì chưa có gì để “lại”; phần lớn đề dài 35–120 phút, bài ngắn của app là chủ đề 10 câu.
- c) “Không có câu sai nào được ghi theo chủ đề. Bài ôn IOE và ôn giữa kì I chỉ gửi về điểm tổng.” hiện cả ở báo cáo của con lớp 9, 12; bài ôn dạng trang chỉ có ở lớp 4, 6 (`renderReport`).
- d) Quản trị › Tổng quan (bản lưu trên máy): “Sắp tới: Kiểm tra cuối học kì I · 14/12 – 2/1/2027” khi kì đang diễn ra.
- e) Linh đã chọn môn: thẻ kì thi ở Lịch thi ghi “85 chủ đề · 16 đề” (đúng môn của con) nhưng vẫn liệt kê đủ 11 môn. Chi tiết kì thi thì chỉ ghi môn của con (`openEvent` lọc theo `studySet`, `eventRow` thì không).
- f) Câu nối cột: “Đã nối đủ. Chạm một ô bên trái để đổi.”, “Bạn nối hết các ô bên trái” (`TXT`, cả hai cột chữ), mà hai nhóm ô xếp trên dưới ở mọi cỡ màn. 98 trong 359 câu nối cột ghi “ở cột trái … ở cột phải”, trên màn không có gì cho biết đâu là cột trái.
- g) Hai chỗ của phần nhập đề (Cài đặt › Đề tự soạn, đầu trang Đề tự soạn): “Dán câu hỏi từ Word, Zalo, sách bài tập. App tự nhận dạng trắc nghiệm, …”. App chỉ nhận đề viết theo mẫu riêng (`*` trước đáp án đúng, `-` trước đáp án sai); dán đề kiểu “A. B. C. D. … Đáp án: B” thì nhận 0 câu, lời báo “Chưa nhận ra dạng câu” không nói cách sửa. Nhận luôn kiểu đề đó là X101.

### Nhóm AC · PO rà lời giao việc ngày 23/12 (Phiên 9ag, 9ah)

Ngày 23/12/2026 chủ app giao PO rà các lời giao việc, xem kĩ các phiên code. PO đọc lại mô tả Pull Request của các phiên gần đây, chạy trên `main` commit `33aa9d1` và thấy hai lỗi các phiên đã ghi mà chưa có mã.

**L66. Đề bài mất dấu xuống dòng. Vừa.**
- Hiện tượng: 20 câu của kho lớp 10 cuối kì I có dấu xuống dòng trong đề bài: Ngữ văn 15 câu (`van10-ck1-*`), Vật lí 2, Hoá học 2, Toán 1. App dồn thành một đoạn: khổ thơ, lời thoại, các ý a, b, c dính liền. Ví dụ `van10-ck1-de1` câu 6: bài hai-cư ba dòng hiện thành một dòng rồi nối luôn vào câu hỏi. Lớp 10 đang thi kì này đến 8/1/2027.
- Nguyên nhân: `.qtext` ở css/app.css không có `white-space: pre-line`; đoạn đọc (`.psg-text`) và báo cáo (`.rp-q`) thì có. Phiên N11-ck1-van ghi ở Pull Request (PR #508).
- PO đo ở 360px, thêm `white-space: pre-line` cho `.qtext`: trong 21 178 câu chỉ 20 câu này đổi chiều cao hay cách ngắt dòng.

**L67. Kiểm thử hỏng, chập chờn. Nhẹ (không ảnh hưởng người dùng).**
- a) `node tests/thu-cong-cu.js` không in CONG CU OK (có từ trước PR #473). Lỗi thứ nhất: hàm `chuScript` của tests/soat-nhap.js không thấy script giữ kho `lichsu12-tn`, vì script đang soát (`--mon`) bị loại khỏi danh sách; nó lấy nhầm tests/lichsu-diali10-ck2.js (file đó có chữ `lichsu12-tn-de4` ở `GAN_DA_XEM`) rồi báo 6 lỗi “kho khác” giả. PO sửa thử chỗ này thì lộ lỗi thứ hai: `ta7-ck1-de1` câu 10 có đáp án “any” của câu 18.
- b) `node tests/toan12-tn.js` báo lỗi trên máy không có `../OnUp-Book` (192 script kia của `tests/chay-mon.js` vẫn OK): danh sách cụm bỏ qua `TU_CHUNG` lấy tên chương từ README của sách. PO thử thêm cụm “đạo hàm” thì in MATH OK.
- c) Bước UX24 của tests/e2e.js: điều kiện `/^Còn 39:\d\d$/` hỏng khi lượt thi rời đề ngay trong giây đầu, đồng hồ còn “40:00” (PR #480).
- d) Bước UX30 của tests/e2e.js: mở link có `?cach=on-luyen` rồi `reload()` ngay; app có lúc đã bỏ `?cach=` khỏi địa chỉ nên trang tải lại chỉ có màn mở đề (PR #513).

**Ghi nhận khác của các phiên, chưa lập mã** (PO gom từ mô tả Pull Request, xét ở lượt sau; viền focus bị khung cắt của PR #513 đã ghi ở mục 5 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)):
- PR #511: tuần con chưa làm bài nào mà sắp thi, báo cáo có hai câu khuyên hai việc khác nhau (“Tuần sau bắt đầu nhẹ nhàng: …” và “Sắp thi: …”). (28/12/2026: X108, Phiên UX31)
- PR #507: Tiếng Anh 4 cuối kì I mỗi Unit chỉ 6–8 câu nên Hôm nay luôn gợi ý môn khác trước; ở 360px, link “Ôn chủ đề: … →” có tên dài thì mũi tên rơi xuống một dòng riêng. (28/12/2026: số câu đã đủ từ Phiên BS4-5-hk1-*; mũi tên ở X112, Phiên UX31)
- PR #505: khối tự chấm không có nút về bài trước, bỏ qua một bài là không chấm lại được; file lịch điện thoại (`.ics`) ghi mọi môn của kì, cả khi con lớp 10–12 đã chọn môn. (28/12/2026: X111, X109, Phiên UX31)
- PR #473: câu bị báo trước Phiên 9ad hiện mã đề thô “tincn4-ck1-de1”; kho Tin học, Công nghệ 4 cuối kì I có 7 cặp câu lộ đáp án (`LO_CHU_CU` của tests/tin-congnghe4-ck1.js). (28/12/2026: cặp câu ở Phiên RS4-4)

### Nhóm AD · Lượt PO tự chạy ngày 24/12 đọc Pull Request #515–#524 (Phiên 9ai, 9aj)

Lượt PO tự chạy ngày 24/12/2026 đọc “Chỗ chủ app nên xem” của các Pull Request gộp từ lượt PO trước (#515–#524), chạy lại trên `main` commit `e2c0bd5`. Phiên 9ai đã sửa L68 ngày 28/12/2026 (PR #573; cách sửa ở mục 2).

**L68. Lời giải tự luận lặp nhãn “Gợi ý:”. Nhẹ.**
- Hiện tượng: ở màn làm bài, màn xem lại và khối tự chấm, app luôn in nhãn “Gợi ý:” trước lời giải câu tự luận (`L.guide` ở `js/quiz.js`, ba chỗ: phản hồi sau câu, câu xem lại, khối tự chấm). Lời giải của nhiều câu cũ cũng mở đầu bằng nhãn, nên con đọc “Gợi ý: Gợi ý: …”. PO đếm trên `e2c0bd5` (câu tự luận của đề có sẵn, mỗi câu một lần): mở đầu bằng “Dàn ý gợi ý:” 108 câu, “Bài gợi ý:” 57, “Gợi ý:” 47, “Bài tóm tắt gợi ý:” 1, “Bài hướng dẫn cần:” 1. Không ảnh hưởng điểm.
- Màn xem trước của quản trị đã bỏ nhãn khi lời giải tự ghi “Gợi ý:”, “Lời giải:”, “Giải:” (`js/quiz.js`, dòng 819). Phiên N10-ck1-tin-congnghe ghi ở Pull Request (PR #522).

**L69. Công cụ làm đề báo thiếu, chạy chậm. Nhẹ (không ảnh hưởng người dùng).**
- a) `node tests/tim.js "<cụm chữ>" --kho <tên>`: tên không khớp kho nào vẫn in “Kho: 0 chỗ”, như đã tìm mà không thấy (PR #523). PO thử `--kho khongco.js`: in “Kho: 0 chỗ”.
- b) `tests/soat-nhap.js` không báo khi một dòng của đoạn đọc mới trùng đoạn đọc của kho khác cùng môn; chỉ script của môn (`tests/van10-ck1.js`) báo, nên phải chạy hết `tests/chay-mon.js` mới biết (PR #524).
- c) `tests/chay-mon.js` chậm dần theo số đề: năm script `tests/tin-congnghe10-gk2.js`, `tests/tin-congnghe10-ck2.js`, `tests/tin-congnghe11-gk2.js`, `tests/tin-congnghe11-ck2.js`, `tests/toan7-ck1.js` còn tra từng chuỗi 8 từ bằng `includes` trên mọi câu của kho khác, mỗi script khoảng 2 phút (PR #519; mục 3 của tests/README.md dặn dùng `traChu` hay `timChuoi`).

### Nhóm AE · Chủ app giao ngày 24/12 (Phiên 9ak, 9ai)

Ngày 24/12/2026 chủ app đọc ghi chú của Phiên RS10 (PR #474: biểu đồ tròn tô hai màu gần trùng) và giao PO ghi lỗi; cùng ngày hỏi vì sao cứ bị nhắc điền `contactUrl`. PO vẽ lại cả 1 472 hình của đề có sẵn trên `main` commit `7c73e63`, đo màu bằng code (ΔE là độ khác nhau của hai màu, CIE76: số càng nhỏ càng giống) và xem ảnh ở hai giao diện. Phiên 9ak đã sửa L70, L71 ngày 25/12/2026 (PR #545), Phiên 9ai đã sửa L72 ngày 28/12/2026 (PR #573); cách sửa ở mục 2.

**L70. Biểu đồ nhiều phần tô màu gần như trùng nhau. Vừa.**
- Hiện tượng: 48 biểu đồ có hai phần khó phân biệt bằng mắt. Phần nào của ai chỉ biết qua màu ở chú giải, mà câu hỏi hỏi đúng điều đó, nên con đoán. Gồm 34 biểu đồ tròn (lớp 5: 12, lớp 7: 5, lớp 8: 2, lớp 9: 8, lớp 12: 7) và 14 biểu đồ cột, miền Địa lí 10, 12. PR #474 đếm 33 biểu đồ tròn, thiếu `toan9-vao10-de9` câu 7.
- Đo ở giao diện sáng: `acc-soft` cạnh `ok-soft` (44 hình) ΔE 7,1, tương phản 1,06:1; `ok-soft` cạnh `bad-soft` 13,8 (2 hình); `ok-soft` cạnh `sun-soft` 17,9 (1 hình). Ở giao diện tối: `bad-soft` cạnh `sun-soft` 13,8 (1 hình).
- Mắt mù màu đỏ – lục: 5 biểu đồ tròn lớp 10, 11 tô `ok` với `bad` (bộ màu RS10) chỉ còn ΔE 6,7.
- Nguyên nhân: Phiên UI3 đổi màu chính sang Cổ vịt, `acc-soft` từ xanh lam nhạt thành xanh cổ vịt nhạt, gần xanh lá của `ok-soft` (ΔE từ 15,7 xuống 7,1). Kiểm tra phần tô của L51 chỉ xét hình chia phần, không xét biểu đồ.

**L71. Hai biểu đồ cột có cột đè lên nhau, che số. Vừa.**
- `diali12-gk1-de2` câu 21: cột của năm sau che một phần số 105, 140, 176 của năm trước. `diali12-gk1-de1` câu 25: cột đè nhau, số 372, 445, 520 nằm trên cột khác.
- Nguyên nhân: mỗi nhóm hai cột rộng 72 đơn vị, mà hai nhóm chỉ cách nhau 63. Bước L48 của `tests/e2e.js` chỉ dò chữ đè chữ. PO dò cả kho: chỉ hai hình này (`tin7-gk2-de1` câu 22 che chữ là chủ ý của câu hỏi).

**L72. Dòng “Quên mật khẩu?” không có chỗ bấm để liên hệ. Vừa.**
- Hiện tượng: ở màn đăng nhập của trang thật, dòng “Quên mật khẩu?”, “Cần mở khóa?” chỉ có chữ “Liên hệ người cấp tài khoản.”, không bấm được, không nói liên hệ ở đâu.
- Nguyên nhân: `js/config.js` có hai ô liên hệ. `signupUrl` (thẻ “Chưa có tài khoản?”) đã có link Telegram. `contactUrl` (hai dòng trên và nút “Chép để gửi” câu bị báo) còn trống. Thẻ “Chưa có tài khoản?” thiếu link thì lấy `contactUrl`, chiều ngược lại thì không.
- Vì sao chủ app chưa tự điền được: điền vào thì `tests/e2e.js` báo lỗi, vì bước R1 đòi `js/config.js` thật không có `contactUrl`.
- PO chọn: Phiên 9ai điền đúng link Telegram đã công khai ở `signupUrl` và sửa kiểm thử. Chủ app không phải điền; muốn dùng Zalo hay số điện thoại thì nhắn PO trước khi Merge.

### Nhóm AF · Lượt PD ngày 28/12 gom lỗi chưa có mã từ Pull Request #505–#576 (Phiên 9al, 9am, UX31)

Ngày 28/12/2026 chủ app giao PD kiểm thử nốt phần giao diện và lên lời giao việc còn thiếu. PD đọc “Chỗ chủ app nên xem” của các Pull Request #505–#576, chạy lại từng lỗi trên `main` commit `9a1ae98`. Lỗi nội dung vào Phiên 9al, lỗi công cụ kiểm thử vào Phiên 9am (cách sửa ở mục 2, lời giao việc ở bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); L79, L80 sửa `js/` nên vào Phiên UX31. Phiên 9al đã sửa L73–L76 (PR #579), Phiên 9am đã sửa L77, L78 (PR #580), đều trong ngày 28/12/2026.

**L73. Gõ đủ “1,3 triệu đồng” thì bị chấm sai. Vừa.**
- Hiện tượng: 23 câu trả lời bằng số có đơn vị chỉ ghi “nghìn”, “triệu”, “tỉ”, còn đề hỏi “bao nhiêu triệu đồng?”, “bao nhiêu nghìn người?”. Gõ “1,3” hay “1,3 triệu” thì đúng, gõ “1,3 triệu đồng” thì sai (thử bằng `Quiz.score`). Đơn vị in cạnh ô nhập nên ít gặp, nhưng con làm đúng mà mất điểm. 14 câu ở kho cuối kì I đang thi.
- Các câu (`#` là số câu; kho `-ngau-nhien` đếm trong câu riêng): `toan6-gk1-ngau-nhien` 40; `lsdl5-ck1-de2` 11; `lsdl5-ck1-ngau-nhien` 32; `toan7-ck1-ngau-nhien` 73, 81; `lsdl7-ck1-ngau-nhien` 38; `toan8-ck1-ngau-nhien` 86; `ktpl10-ck1-de1` 11, 20; `ktpl10-ck1-de2` 20; `ktpl10-ck1-ngau-nhien` 9; `ktpl10-gk1-de1` 15; `ktpl10-gk1-de2` 8, 16, 24; `ktpl11-ck1-de1` 25; `ktpl11-ck1-de2` 3, 12; `diali11-gk2-de1` 12; `diali11-ck2-de1` 8; `diali11-ck2-de2` 3; `tin11-gk2-de2` 19; `tin11-ck1-de1` 5. PR #540 đếm 18 câu.

**L74. Ở giao diện tối, “hình tô đậm” đọc ngược. Vừa.**
- Sáu câu phả hệ Sinh học 12 ghi người mắc bệnh là “hình tô đậm”, “tô màu đậm”. Hình tô bằng màu chữ (`ink`), giao diện tối thì thành trắng, còn người không bệnh lại tối: con dễ hiểu ngược và làm sai cả câu. `sinhhoc12-ck1-de1` 21; `sinhhoc12-tn-de1` 20, `-de3` 19, `-de4` 20, `-de5` 20, `-de7` 20 (PR #542). Cùng cách nói: `vatli11-ck1-de2` 20 (“mỗi vạch tô đậm là một vân sáng”), `khtn9-ck2-de1` 20 (chấm tròn tô đậm).

![L74: phả hệ ở giao diện sáng, tối; L75: đường ranh cắt số](hinh-ux-4x/l74-l75.jpg)

**L75. Đường ranh cắt ngang số trong phần mỏng của biểu đồ. Vừa.**
- PD đo hộp chữ thật của số trên cả 1 720 hình: tám biểu đồ có số bị đường ranh giữa hai phần cắt qua. Khó đọc nhất: `diali12-tn-de8` 17 (6, 4, 4, 4 nằm trong dải chỉ cao bằng nửa chữ), `diali11-ck2-de1` 18 (5,6), `diali12-gk2-de1` 25 (6). Cắt mép số: `diali12-gk2-de1` 17 (6%), `diali12-tn-de1` 17 (10%), `diali12-tn-de8` 20 (6%, 7%), `diali12-ck2-de2` 15 (7%), `diali10-ck2-de1` 23 (10%). PR #545 thấy ba hình.

**L76. Năm câu lệch sách hay lệch cách viết, phạm vi thi chưa ghi bài. Vừa.**
- `lsdl4-ck1-de1` 13: lời giải ghi đê sông Hồng “dài hơn 4 000 km”; sách in “hơn 1 000 km” (Lịch sử và Địa lí 4, tr. 45; chữ OCR đọc nhầm, PR #572). Ghi chú lớp 4 ở mục 3.4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) sai theo.
- `lsdl4-ck1-de1` 2: lời giải “trước hết cần đọc bảng chú giải”; sách bắt đầu bằng đọc tên bản đồ (tr. 8).
- `lsdl5-ck1-de2` 10: lời giải “giữa năm 2023 đạt 100 triệu người”; sách ghi giữa tháng 4 – 2023.
- `diali12-ck1-de1` 3: “đai ôn đới … chỉ có ở dãy núi nào?”, lựa chọn sai “Trường Sơn Bắc” có đỉnh cao 2 711 m (Pu Xai Lai Leng), trên mốc 2 600 m của chính câu hỏi.
- `van12-ck1-de2` 23 viết “Hi Lạp”, 44 câu khác viết “Hy Lạp”.
- Phạm vi của `ck1-l4`, `ck1-l6` còn ghi “Toàn bộ chương trình học kì I.” trong khi mọi kì khác ghi rõ bài từng môn.
- Chú thích đầu `data/banks/index.js` còn câu “Khối 9 chưa bật”.

**L77. Công cụ làm đề còn báo thiếu; hai script chập chờn. Nhẹ (không ảnh hưởng người dùng).**
- a) `tests/soat-nhap.js` không báo trước ba chỗ mà script môn sẽ báo: câu ví dụ, đáp án Ngữ văn dùng lại của kho khác (PR #543); chuỗi 6 từ trùng đề bài Toán 10, 11 (PR #546). Ngược lại, báo thừa cụm mà `tests/toan9-vao10.js` bỏ qua, vì script đó đặt tên hằng là `CUM_CHUNG` (PR #575).
- b) Phép so “gần trùng” viết `df[c] < …` ở 49 script: cặp từ chỉ có trong lựa chọn cho `undefined`, nên bị bỏ qua (PR #548 thấy ở 21 script lớp 12); các script khác viết `(df[c] || 0)`. Sửa thử thì lộ `tin12-ck2-de2` 5 gần trùng `tin12-gk2-de2` 9, 10 (cùng về màu HSL).
- c) `tests/lsdl-gdcd6-gk2.js` (khoảng 1 trong 550 lượt), `tests/lsdl-gdcd6-ck2.js` (1 trong 360) báo lỗi dù đề đúng: script đòi lần rút nào của học sinh đã làm hết một đề cũng có câu của đề kia, mà kho nay nhiều câu riêng (PR #561, #567).
- d) Bước “figures: no overlapping labels (L48)” của `tests/e2e.js` chưa đo đường ranh cắt số (L75).

**L78. Muốn chạy thử một bước của `tests/e2e.js` thì phải chạy cả script, 20–25 phút. Nhẹ (không ảnh hưởng người dùng).**
- Phiên UX30, UI3b, K6 phải tự tách bước ra file tạm. Phần dựng dữ liệu (tới bước 360px) chỉ mất khoảng một phút rưỡi; 55 trong 61 bước sau đó tự mở trang riêng từ `state`; sáu bước còn lại (UX30, UI3b, L66, L68, K6, “admin page in local mode”) dùng trang hay hàm của bước khác.

**L79. Máy, tài khoản có lịch từ trước giữ phạm vi thi cũ. Vừa.**
- `Store._mergeSeedEvents` chỉ chép kì mới, thêm khối, đổi ngày theo `SEED_DATE_FIXES`; chữ `scope` sửa trong lịch mặc định không tới máy đã có dữ liệu. PD so ba bản cũ của `data/calendar-2026-2027.js` với bản nay: tài khoản tạo trước 10/11/2026 có 16 kì chưa thi mang phạm vi cũ (“Toàn bộ chương trình học kì I.”, “Nửa đầu học kì II.”), trước 1/12 có 13 kì.

**L80. Đáp án số âm in dấu gạch nối. Nhẹ.**
- 76 câu có đáp án là số âm: dòng “Đáp án” in “-2,5 m/s²”, đề bài và lời giải viết “−2,5” (`Quiz.fmtN`; PR #529, #539). Không sai cách chấm. Cùng chỗ đó, chuỗi dài không có khoảng trắng (từ khoảng 30 kí tự) làm màn 360px cuộn ngang; đề có sẵn chưa câu nào bị, đề tự soạn thì có thể (PR #548).

Đã xét, không lập mã: câu bị báo trước Phiên 9ad hiện mã đề thô “tincn4-ck1-de1” (PR #473; chỉ còn ở câu báo cũ); chữ trong hình 12,7px ở máy 360px (PR #571; chấp nhận, mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)); các cặp câu lộ đáp án, đáp án dài hơn hẳn của kho lớp 4, 5, 6 (`LO_CHU_CU`, `DAI_CU` trong script môn, PR #473, #557, #569): Phiên rà soát đợt 2 (RS4-*, RS5-*, RS6-*).

---

## 2. Cách sửa gợi ý và điều kiện xong

### Phiên 9a

**L1 · Chặn rời trang khi đang làm bài.**
- Thêm vào `js/app.js` một "chốt rời trang" dùng chung, ví dụ `leaveGuard = { active: () => bool, message }`.
- Chốt bật khi:
  - đang làm đề ngân hàng và chưa nộp: `Quiz.run` trả thêm `busy()`;
  - đang ở `#/play/<mã>` và học sinh đã chạm vào bài trong khung. Khung cùng origin, nên app gắn `pointerdown`/`keydown` vào `contentDocument` khi khung tải xong. Tắt chốt khi nhận `ontap:result`.
- **Không đổi ba chỗ nối của bài ôn với app.**
- `hashchange` không hủy được. Khi chốt đang bật:
  1. ghi hash đích;
  2. đặt lại hash cũ, không vẽ lại màn hình;
  3. hiện hộp xác nhận ngay trong trang (kiểu `.confirm` đang có). Đề thi: "Nộp bài và rời trang?"; bài ôn: "Rời bài ôn? Bài đang làm dở sẽ không được lưu.";
  4. đồng ý thì đi tới hash đích. Với đề ngân hàng thì **nộp bài** (lưu điểm như bấm Nộp) trước khi đi.
- Thêm `beforeunload` khi chốt bật.
- Trong lúc làm như thi, ẩn link "Lịch thi" và nút tài khoản ở thanh đầu, hoặc để chúng đi qua cùng chốt.

**L2 · Khóa PIN lưu lại và tính riêng từng người.**
- Lưu `{fails, until}` theo mã người dùng trong localStorage (khóa riêng, ví dụ `ontap_pinlock_v1`, bọc try/catch).
- Thời gian chờ tăng dần: 30 giây, 1 phút, 5 phút, rồi 15 phút cho mỗi 5 lần sai tiếp.
- Đăng nhập đúng thì xóa bộ đếm của người đó. Thông báo có đếm ngược.
- Không mô tả là "an toàn" trên giao diện.
- Chỉ sửa luồng đăng nhập bản lưu trên máy. Bản đám mây sẽ được viết lại ở Phiên B. Nên viết thành hàm nhỏ dùng lại được, vì Phiên B cần PIN 4 số cho hồ sơ con.

**L3 · Báo trang không có, chặn đề sai khối.**
- Đường dẫn lạ thì hiện panel "Không tìm thấy trang" + nút về trang chính.
- Học sinh mở `#/quiz/<mã>` hoặc `#/play/<mã>` khác khối của mình thì hiện "Bài này dành cho lớp X" + nút về trang chính, không cho làm và không lưu điểm.
- Phụ huynh và quản trị vẫn xem thử được mọi khối như hiện nay.

**Xong khi:** `tests/e2e.js` có thêm các bước sau và vẫn in `E2E OK`:
- làm như thi 1 câu, bấm Back thì hiện hộp xác nhận; chọn ở lại thì vẫn đúng câu đó; chọn rời thì có 1 kết quả mới;
- sai PIN 5 lần, tải lại trang thì vẫn bị khóa, và người dùng khác vẫn đăng nhập được;
- `#/khongcotrang` hiện "Không tìm thấy";
- học sinh lớp 6 mở đề lớp 4 bị chặn.

### Phiên 9b

**L4.**
- Khi ở `#/play`, thêm class trên `body` (ví dụ `playing`) để ẩn `.foot` và rút gọn hàng trên khung còn 1 dòng (dòng chú thích dài bỏ vào `title` hoặc rút còn "Điểm được lưu" / "Xem thử").
- Khung cao đúng phần còn lại của màn hình, tính bằng `100dvh` trừ chiều cao thực của phần phía trên (CSS hoặc đo bằng JS khi `resize`), để **chỉ còn một lớp cuộn** (cuộn trong khung).

**L5.** Trên màn hẹp, cho `.tabs` xuống dòng (`flex-wrap:wrap`) hoặc xếp lưới 3 cột, để thấy đủ 5 tab mà không cần cuộn ngang.

**L6.** `.btn.sm`, `.linkbtn`, `.tabs button`, nút trong `.pad` có `min-height:44px`, và `.linkbtn` có `min-width:44px`. Kiểm tra lại bố cục không vỡ ở 360px.

**L7.** Mọi chữ phụ tối thiểu `.8125rem`. Kiểm tra độ tương phản `--muted` trên `--surface` vẫn đạt 4,5:1 ở cả sáng và tối.

**L8.** Hàng 3 ô giữ 3 cột ở mọi bề rộng: thu cỡ chữ `.stat b`, cho chữ nhãn xuống dòng. Chỉ `.stats.four` mới về 2 cột.

**L9.**
- Trang chủ học sinh: "Kết quả gần đây" (tối đa 3 dòng) đưa lên ngay dưới hàng thống kê.
- "Tất cả bài ôn" gom theo kì thi: kì thi gần nhất mở sẵn, các kì sau thu gọn (`<details>`). Trong mỗi kì, đề ngân hàng gom theo môn thành một dòng có các nút "Đề 1 · Đề 2 · Đề 3".
- Không bỏ đề nào.

**L10.** Khi chọn người, app biết độ dài PIN của người đó. Bản lưu trên máy:
- thêm trường `pinLen` khi tạo hoặc đổi PIN;
- với dữ liệu cũ chưa có `pinLen`: thử đăng nhập khi đủ 4 số. Nếu sai thì **không tính là một lần sai** mà chờ nhập tiếp đến 6 số hoặc bấm "Vào".
- Theo quy ước CLAUDE.md: trường mới có giá trị mặc định khi đọc dữ liệu cũ.

**L11.** `.foot` chỉ hiện ở trang chủ và trang Lịch thi.

**Xong khi:**
- `tests/e2e.js` in `E2E OK`.
- Có thêm kiểm tra tự động ở 360px: không tràn ngang; mọi `button`, `a.btn`, `.linkbtn` hiện trên màn hình cao ≥ 44px; không có chữ nhỏ hơn 13px.
- Ảnh chụp 360px sáng/tối của: trang chủ học sinh, bài ôn trong khung, tab quản trị, đăng nhập. Đính kèm vào Pull Request.

### Phiên 9c

**L12.**
- Tự lưu font trong repo, ví dụ thư mục `fonts/` có các file woff2 subset Latin và tiếng Việt, kèm `@font-face` trong `css/app.css` với `font-display:swap`.
- Bỏ link Google Fonts ở `index.html` và trong 4 file `modules/*/index.html` nếu có.
- Lấy font từ gói npm `@fontsource/baloo-2` và `@fontsource/be-vietnam-pro` (giấy phép SIL OFL, ghi chú giấy phép trong `fonts/`).

**L13.**
- Thêm `manifest.webmanifest` (tên OnUp, màu nền và màu chủ đạo theo token, biểu tượng 192/512 vẽ từ biểu tượng hiện có) và `sw.js` ở thư mục gốc.
- Cách lưu đệm:
  - Mạng trước, đệm sau cho HTML, JS, CSS và `data/`, để bản mới lên Pages là học sinh có ngay.
  - Đệm trước cho font và biểu tượng.
- Có hằng số phiên bản đệm và xóa đệm cũ khi kích hoạt.
- **Không** lưu đệm request đến Supabase, Cloudflare hay CDN.
- Đăng kí service worker trong `js/app.js`, bọc try/catch. Bỏ qua khi mở bằng `file://`.
- Ghi vào CLAUDE.md: khi đổi danh sách file cần lưu đệm thì tăng phiên bản đệm.

**L14.**
- Lưu `lastBackupAt` khi tải file sao lưu (Store, có giá trị mặc định cho dữ liệu cũ).
- Bản lưu trên máy: khi quản trị hoặc phụ huynh vào trang chủ mà đã quá 7 ngày chưa sao lưu (hoặc chưa sao lưu lần nào và đã có kết quả), hiện thẻ nhắc có nút "Tải file sao lưu".
- Thêm mục "Thêm vào Màn hình chính" ngắn trong Quản trị → Dữ liệu (iPhone: nút Chia sẻ → Thêm vào MH chính; Android: menu ⋮ → Thêm vào màn hình chính).
- Bản đám mây không cần nhắc.

**Xong khi:**
- `tests/e2e.js` in `E2E OK` và không có request nào ra ngoài `localhost` ở bản lưu trên máy (sửa phần kiểm tra `cloudReqs` cho chặt hơn: mọi host khác localhost).
- Thêm bước kiểm tra trong e2e: tải trang một lần, cho trình duyệt offline (`context.setOffline(true)`), tải lại thì vẫn vào được trang đăng nhập và mở được một đề ngân hàng.
- `node tests/supabase/cloud-e2e.js` vẫn in `CLOUD E2E OK`, nghĩa là service worker không làm hỏng bản đám mây.

### Phiên 9d

**L15 · Lượt thi chưa trả lời câu nào thì không lưu điểm.**
- `js/quiz.js`:
  - Đối tượng trả về từ `Quiz.run` có thêm `answered()`: số câu đã trả lời (không tính câu bấm "Bỏ qua").
  - Trong `finish()`, làm như thi mà `answered() === 0` thì không gọi `onFinish`. Màn kết quả thay bằng một dòng "Bạn chưa làm câu nào nên không lưu điểm." và hai nút "Làm lại", "Về trang chính".
  - Quy tắc này áp dụng cả khi hết giờ mà chưa trả lời câu nào.
- Hỏi lại khi rời trang (cả `confirmExit` trong quiz.js lẫn chốt trong `js/app.js`) đổi chữ theo trạng thái:
  - Chưa trả lời câu nào: "Thoát đề?" · "Bạn chưa làm câu nào nên không lưu điểm." · nút "Thoát" / "Làm tiếp". Chọn "Thoát" thì dừng đề (`stop()`), không nộp.
  - Đã trả lời ít nhất một câu: giữ như hiện nay ("Nộp bài và rời trang?" · "Câu chưa làm tính là sai.").
- Chốt cần đọc chữ lúc hỏi chứ không phải lúc vào đề: cho phép `guard.ask`, `note`, `yes`, `no`, `leave` là hàm, hoặc thêm `guard.text()` trả về các chữ đó. `askLeave` đọc khi mở hộp.
- Lượt thi đã trả lời ít nhất một câu: giữ quy tắc "câu chưa làm tính là sai".
- Không tự xóa kết quả 0 điểm đã lưu trên máy của người dùng.

**L16 · Bài ôn trong khung: chỉ hỏi khi đang có một lượt làm bài.**
- Cả bốn bài ôn đều vẽ nút `#endBtn` ("Nộp bài sớm" / "Dừng luyện" / "Finish test now" / "End practice") trong `#endArea` khi đang làm một lượt (hàm `drawEnd()`). Nút này không có ở trang đầu và trang kết quả. Đã kiểm tra bằng Chromium cho cả ioe-4, ioe-6, l4-giua-ki-1, l6-giua-ki-1.
- Đổi `guard.busy` của `renderPlay` thành: đọc được `contentDocument` của khung (cùng origin) và trong đó có `#endBtn`. Bỏ việc theo dõi `pointerdown`, `keydown` và `saved()`.
- **Không sửa file nào trong `modules/`, không đổi ba chỗ nối.** App chỉ đọc DOM của bài ôn, không ghi.
- Ghi vào CLAUDE.md, mục "Hợp đồng giữa bài ôn và app": app đọc (không ghi) `#endBtn` trong khung để biết học sinh đang làm dở. Bài ôn mới phải có nút này khi đang làm một lượt và bỏ nút khi xong. Nếu không có, app không hỏi lại, nhưng bài vẫn chạy.
- Mở bằng `file://` hoặc không đọc được `contentDocument` thì không hỏi (như hiện nay).

**L17 · iPhone, iPad: chuyển dữ liệu sang app ở Màn hình chính, sao lưu chắc chắn.**
- Quản trị → Dữ liệu, mục "Thêm vào Màn hình chính":
  - Thêm dòng in đậm: "Trên iPhone, iPad, app ở Màn hình chính **không dùng chung dữ liệu** với Safari."
  - Thêm các bước:
    1. Trong Safari, bấm "Tải file sao lưu" và cất file vào ứng dụng Tệp hoặc Zalo.
    2. Thêm vào Màn hình chính.
    3. Mở app từ biểu tượng mới, chọn "Khôi phục từ file sao lưu".
    4. Dùng app ở Màn hình chính từ đó về sau.
  - Android không cần các bước này (dùng chung dữ liệu với Chrome); ghi rõ để phụ huynh khỏi lo.
- Màn hình thiết lập lần đầu (`renderSetup`): khi `standalone()` đúng (mở từ Màn hình chính), hiện thêm một thẻ ngắn phía trên form: "Đã dùng OnUp trong Safari? Dữ liệu ở đó không tự sang đây. Mở OnUp trong Safari → Quản trị → Dữ liệu → Tải file sao lưu, rồi quay lại đây chọn Khôi phục từ file sao lưu." Thẻ có nút làm nổi bật "Khôi phục từ file sao lưu".
- Sao lưu (`backupNow`):
  - Nếu `navigator.canShare && navigator.canShare({ files: [file] })` thì dùng `navigator.share({ files: [file], title })` để mở bảng chia sẻ (lưu vào Tệp, gửi Zalo…). Chỉ ghi `lastBackupAt` khi `share()` thành công. Người dùng hủy (`AbortError`) thì không ghi và không báo lỗi.
  - Không có `share` thì tải file như hiện nay, ghi `lastBackupAt` như hiện nay.
  - Gọi `share()` ngay trong sự kiện bấm nút (không đợi việc gì khác trước), vì trình duyệt chỉ cho chia sẻ trong lúc người dùng đang bấm.
  - Dùng chung cho thẻ nhắc sao lưu và nút trong Quản trị → Dữ liệu.
- Không đổi định dạng file sao lưu.

**L18 · Nút đề ghi đúng số đề và tên kì.**
- Trong `practiceList`, chữ trên nút lấy từ tên đề, không lấy theo thứ tự trong hàng:
  - Mọi đề trong hàng cùng một kì (phần giữa tên, ví dụ "Cuối kì I") thì ghi "Đề N", với N lấy từ tên (`/Đề\s*(\d+)/`). Tên không có số thì ghi "Đề".
  - Đề trong hàng thuộc nhiều kì khác nhau (nhóm "Bài ôn khác") thì ghi tên đề bỏ phần môn và khối ở đầu, ví dụ "Cuối kì I · Đề 1", "Giữa kì II · Đề 1". Nút dài thì xuống dòng, không tràn ngang.
  - Ngân hàng do quản trị viên nhập, tên tự do: không đoán được phần kì thì ghi nguyên tên đề.
- `aria-label` giữ tên đề đầy đủ như hiện nay.

**L19 · Service worker: mỗi lần mở trang dùng một bộ file thống nhất.**
- Trong `sw.js`:
  - Khi trả một request điều hướng (`req.mode === "navigate"`, gồm cả trang bài ôn trong khung), ghi lại trang đó lấy từ mạng hay từ đệm, theo `e.resultingClientId`, trong một `Map` (bỏ mục cũ khi Map lớn).
  - Các request khác của trang đó (`e.clientId`):
    - Trang lấy từ **đệm**: lấy file từ đệm trước, để cả trang là bản cũ thống nhất.
    - Trang lấy từ **mạng**: lấy file từ mạng, không chạy đua 4 giây; chỉ dùng đệm khi mạng lỗi hẳn.
- Font, biểu tượng: giữ đệm trước như hiện nay.
- Tăng `VERSION` (theo quy tắc trong CLAUDE.md), cập nhật chú thích đầu `sw.js`.

**Xong khi:**
- `tests/e2e.js` in `E2E OK`, có thêm các bước sau:
  - **L15:** vào "Làm như thi", bấm Back khi chưa trả lời câu nào: hộp hỏi ghi "Thoát đề?". Chọn "Thoát" thì số kết quả không đổi. Bấm "← Thoát" khi chưa trả lời: cũng không lưu. Trả lời 1 câu rồi rời: lưu 1 kết quả (giữ bước kiểm tra cũ).
  - **L16:** mở ioe-4, chạm vào trang đầu của bài (chỗ không phải nút bắt đầu) rồi bấm "← Trang chính": đi luôn, không hỏi. Bắt đầu một lượt (có `#endBtn`) rồi bấm "← Trang chính": có hỏi. Sửa bước "leave guard: module in frame (L1)" hiện đang `click("#playerFrame")` cho khớp cách mới.
  - **L17:** giả lập mở từ Màn hình chính bằng `page.addInitScript(() => Object.defineProperty(navigator, "standalone", { get: () => true }))` trên máy chưa có dữ liệu: màn hình thiết lập có thẻ hướng dẫn khôi phục. Giả lập `navigator.canShare`/`navigator.share` trả lỗi `AbortError`: `lastBackupAt` không đổi. Giả lập `share` thành công: `lastBackupAt` được ghi.
  - **L18:** `page.clock.install` ngày 1/4/2027, đăng nhập học sinh lớp 4: trong "Bài ôn khác", hàng Toán có nút "Cuối kì I · Đề 1" và "Giữa kì II · Đề 1", không có nút "Đề 4".
  - **L19:** sau khi service worker đã cài, làm chậm mọi file của app 6 giây và tải lại: trang vẫn hiện trong dưới 6 giây và không lỗi JS. Làm chậm riêng `js/app.js` và đổi nội dung `js/store.js` (thêm một dòng đánh dấu): không được có lúc chạy `app.js` cũ cùng `store.js` mới. Nếu `page.route` không chặn được request do service worker gửi, chạy một máy chủ tĩnh nhỏ bằng Node ngay trong bài kiểm thử, làm chậm được từng đường dẫn.
- `node tests/supabase/cloud-e2e.js` vẫn in `CLOUD E2E OK`.
- Bố mẹ thử trên iPhone thật sau khi Merge (không tốn lượt Claude), ghi kết quả vào GitHub Issue:
  1. Trong Safari, tải file sao lưu: có bảng chia sẻ, lưu được vào Tệp.
  2. Thêm vào Màn hình chính, mở biểu tượng: thấy thẻ hướng dẫn khôi phục.
  3. Khôi phục từ file vừa lưu: thấy đủ tài khoản và kết quả.
  4. Trong app ở Màn hình chính, bấm "Tải file sao lưu": có bảng chia sẻ, lưu được.

### Phiên 9e

**L20 · `run.sh` đếm đúng số đề lưu lên máy chủ.**
- PR #47 (Phiên R1) đã sửa: `BANKS` trong `tests/supabase/run.sh` chỉ đếm các mục **không có** `pool`, cùng điều kiện với `supabase/banks-to-sql.js`. Khi `main` đã có bản sửa đó thì 9e chỉ chạy lại `run.sh` cho chắc.
- `main` chưa có bản sửa (PR #47 chưa gộp) thì sửa như vậy, kèm chú thích trong `run.sh` và chữ của kiểm tra trong `rls-test.sql`: "đủ N đề cố định (đề ngẫu nhiên không lưu lên máy chủ)".
- Ghi vào CLAUDE.md, mục "Chạy và kiểm tra": máy không có PostgreSQL thì ghi rõ trong Pull Request là chưa chạy `run.sh`, để chủ app biết mà chạy.

**L22 · Tên đề đúng quy ước.**
- Đổi tên `tincn4-ck1-de1` thành "Tin học và Công nghệ 4 · Cuối kì I · Đề 1". Giữ mã đề; kết quả đã lưu giữ nhãn cũ, không sửa.
- `tests/kiem-tra-de.js`: tên đề có sẵn phải đúng dạng `<môn> <khối> · <Giữa kì I | Cuối kì I | Giữa kì II | Cuối năm> · Đề <số>` (đề ngẫu nhiên: `· Đề ngẫu nhiên`, đã kiểm tra), trừ đề thử nghiệm (môn "Thử nghiệm"). Ghi thêm điều này vào mô tả script trong CLAUDE.md.

**L23 · Mọi `summary` có vùng bấm ≥ 44px.**
- `css/app.css`: `details.small>summary` (hoặc mọi `summary` chưa có lớp riêng) có `min-height:44px`, chữ căn giữa theo chiều dọc. Giữ `.grp>summary`, `.psg>summary` như cũ.
- Thêm `summary` vào bộ chọn của hàm `audit` trong `tests/e2e.js` và `tests/supabase/cloud-e2e.js`; bước 360px của `tests/e2e.js` mở thêm màn nhập đề (`#/admin/bank/new`).

**L24 · Nhóm "Bài ôn khác" luôn ghi tên kì.**
- `practiceList` nhận thêm cờ cho nhóm "Bài ôn khác" (`practiceGroups` biết nhóm nào không có kì thi). Khi bật, `bankLabels` luôn ghi dạng dài: "Giữa kì I · Đề 1", "Cuối kì I · Đề ngẫu nhiên". Tên tự đặt (ngân hàng quản trị viên nhập) vẫn ghi nguyên tên.
- Nhóm theo kì thi và ô chi tiết kì thi (`openEvent`) giữ "Đề N" như cũ.

**L25 · Đếm bài ôn không tính đề ngẫu nhiên.**
- Nhãn "N bài ôn" (thẻ kì thi ở lịch thi, đầu mỗi nhóm trong "Tất cả bài ôn") đếm bài ôn dạng trang và đề cố định, không đếm đề ngẫu nhiên, để khớp với nút "Đề ôn · N đề". Dòng tóm tắt của hàng môn ("2 đề · 25 câu mỗi đề · đề ngẫu nhiên 25 câu") giữ như cũ.

**L26 · Tên không xuống dòng ngay trước dấu "·".**
- Một hàm nhỏ dùng chung trong `js/app.js` (dùng sau `esc()`): thay khoảng trắng ngay trước " · " bằng khoảng trắng không ngắt (`&nbsp;`), để dấu "·" ở cuối dòng trên. Dùng cho tên đề, tên kì thi ở tiêu đề (`h1`, `h2`) và trên các thẻ. Không đổi dữ liệu, không đổi `aria-label`.

**Xong khi:**
- `sh tests/supabase/run.sh` in `RLS OK`.
- `node tests/kiem-tra-de.js` in `DE OK`; thử đổi tạm một tên đề sai quy ước thì script báo lỗi (thử xong trả lại).
- `tests/e2e.js` in `E2E OK`, có thêm:
  - **L22:** ngày giả lập 21/12/2026, học sinh lớp 4: hàng "Tin học và Công nghệ" có nút "Đề 1";
  - **L23:** `audit` đo cả `summary`; màn nhập đề qua kiểm tra 360px sáng và tối;
  - **L24:** ngày giả lập 21/12/2026, học sinh lớp 6: hàng Tiếng Anh của nhóm "Bài ôn khác" có nút "Giữa kì I · Đề 1", nhóm cuối kì I vẫn ghi "Đề 1"; bước L18 vẫn qua;
  - **L25:** kì cuối kì I lớp 4 ghi "10 bài ôn" (1 bài IOE, 9 đề cố định) ở cả lịch thi và đầu nhóm;
  - **L26:** tiêu đề màn mở đề `toan6-ck1-ngau-nhien` có khoảng trắng không ngắt trước mỗi dấu "·".
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.

### Phiên TA1 · Nội dung đề Tiếng Anh

**L21, phần dữ liệu đề.** Cách viết chung (lời dặn, lời giải, chủ đề, tên riêng) ở [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) mục 3, phần "Đề Tiếng Anh: 100% tiếng Anh".
- Viết lại 3 đề `ta4-ck1-de1` (`data/banks/4-ta.js`), `ta6-gk1-de1`, `ta6-ck1-de1` (`data/banks/6-ta.js`), và 3 câu Tiếng Anh của đề thử nghiệm (`data/banks/6-thunghiem.js`: đoạn đọc `lan`, câu đúng/sai 4 ý, câu nối cột).
- **Giữ:** mã đề, 25 câu mỗi đề, dạng câu, phạm vi Unit, đáp án đúng và các lựa chọn nhiễu (lựa chọn hiện đã là tiếng Anh). Chỉ đổi câu khi bản tiếng Anh không còn hợp lí (ví dụ câu chỉ có nghĩa khi dịch).
- **Mọi trường chữ bằng tiếng Anh:** `note`, `topic`, `q` (lời dặn và đề bài), `o`, `ans`, `l`, `r`, `x`, đoạn đọc. Lời dặn theo mẫu; bỏ chú thích tiếng Việt trong ngoặc; lời giải tiếng Anh đơn giản, giải thích nghĩa bằng tiếng Anh, không dịch sang tiếng Việt.
- **Chủ đề:** giữ "Unit N · <tên Unit>"; "Phát âm" thành "Pronunciation", "Đọc hiểu" thành "Reading". Kết quả cũ còn chủ đề tiếng Việt trong "Chủ đề hay sai" đến khi hết 30 ngày; không sửa kết quả cũ.
- **Mức độ:** thêm `lv` (1 Biết, 2 Hiểu, 3 Vận dụng) cho từng câu, để sau này gộp thành đề ngẫu nhiên (Phiên N5 và các phiên Tiếng Anh sau).
- **Đoạn đọc:** chuyển sang `passages` của đề (`{ note, passages, questions }`, câu ghi `p`), tên đoạn "Read the text. Then answer the questions." Câu hỏi chỉ còn phần hỏi; câu đúng/sai thì đề bài là câu cần xét.
- **Đề thử nghiệm:** câu nối cột nối từ với nghĩa tiếng Anh (ví dụ "compass" → "You use it to draw circles."); lời giải câu đúng/sai 4 ý bằng tiếng Anh; chủ đề "English · Reading", "English · Vocabulary". Sửa đầu câu "Nối mỗi từ chỉ đồ dùng" trong `KE_HOACH` của bước K2 ở `tests/e2e.js` cho khớp.
- **`tests/kiem-tra-de.js`, kiểm tra "đề Tiếng Anh 100% tiếng Anh":**
  - áp dụng cho đề có môn Tiếng Anh (cả đề sau này của mọi khối) và cho câu có `topic` bắt đầu bằng "English" trong đề khác;
  - mọi trường chữ (`note`, tên và chữ của đoạn đọc, `topic`, `q`, `o`, `ans`, `l`, `r`, `x`, `rubric[].c`) không có chữ cái tiếng Việt (nguyên âm mang dấu thanh, ă, â, ê, ô, ơ, ư, đ); vài từ tiếng Anh có dấu được phép (café, cafés…) ghi thành danh sách trong script;
  - lỗi ghi rõ mã đề, số câu, trường và đoạn chữ tiếng Việt; script tự thử với một câu cố ý viết sai;
  - ghi điều script kiểm tra thêm vào CLAUDE.md, mục "Chạy và kiểm tra".
- **`tests/e2e.js`:** thêm bước làm 3 đề Tiếng Anh ở chế độ ôn luyện bằng đáp án trong dữ liệu (như bước K3), mỗi đề được 10/10.
- Không sửa giao diện làm đề: phần đó ở Phiên TA2.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`, với kiểm tra mới; không còn chữ tiếng Việt trong 3 đề Tiếng Anh và 3 câu tiếng Anh của đề thử nghiệm.
- `tests/e2e.js` in `E2E OK`: 3 đề Tiếng Anh làm đúng hết được 10/10; bước K2 vẫn qua.
- Ảnh 360px sáng/tối: một câu đọc hiểu có đoạn đọc dùng chung, một câu điền sau khi bấm Kiểm tra.

### Phiên TA2 · Màn làm đề Tiếng Anh bằng tiếng Anh

**L21, phần giao diện.**
- **Phạm vi:** mọi chữ học sinh thấy từ lúc mở một đề Tiếng Anh đến hết màn kết quả: màn tải đề, màn mở đề, màn làm bài, màn kết quả, hộp hỏi khi rời đề, thông báo lưu điểm, tên đề, tên mức độ, link "Báo câu này sai" và hộp chọn lí do (Phiên R1; lỗi tiếng Việt do kho trả về thì thay bằng một câu chung tiếng Anh). Áp dụng cho mọi khối và cả ngân hàng phụ huynh tự nhập có môn Tiếng Anh. Cả phần app bọc ngoài bài ôn IOE 4, IOE 6: nút quay lại, dòng "Điểm được lưu", hộp hỏi khi rời bài, thông báo lưu điểm.
- **Giữ tiếng Việt:** thanh trên cùng của app, trang chủ, lịch thi, báo cáo, khu phụ huynh, trang "Không tìm thấy", "Bài này dành cho lớp X", và các dòng chỉ phụ huynh thấy ("Chế độ xem thử: điểm không được lưu.", "Xem thử, không lưu điểm"). Tên đề trong danh mục và nhãn kết quả đã lưu (`label`) không đổi, nên trang chủ, báo cáo vẫn ghi tên tiếng Việt. Đề các môn khác giữ nguyên.
- **`js/quiz.js`:**
  - bảng chữ `TXT = { vi: {…}, en: {…} }` cho mọi chữ của màn làm bài, màn kết quả, hộp hỏi, thang tự chấm, đoạn đọc, gợi ý của nối cột và sắp xếp, `aria-label`, tên mức độ (`LV`), "Đúng"/"Sai"; ghi chú của `Quiz.draw` cũng theo ngôn ngữ;
  - `Quiz.lang(bank)` trả `"en"` khi môn là Tiếng Anh (so sau khi bỏ dấu, chữ thường: "tieng anh", "english"), còn lại `"vi"`. `Quiz.run` đọc `opts.lang`, mặc định `Quiz.lang(bank)`;
  - `Quiz.title(bank, lang)`: tên đề tiếng Anh dựng từ tên chuẩn ("Tiếng Anh 4 · Cuối kì I · Đề 1" → "English 4 · End-of-term 1 · Test 1"; Giữa kì I → Mid-term 1, Giữa kì II → Mid-term 2, Cuối năm → End-of-year, Đề ngẫu nhiên → Random test). Tên tự đặt giữ nguyên;
  - số thập phân trong phần tiếng Anh dùng dấu chấm (9.5/10, 0.25);
  - khung làm bài có `lang="en"`, để trình đọc màn hình đọc đúng giọng.
- **`js/app.js`:** màn mở đề (`renderQuiz`), màn tải đề (`loadQuiz`), chữ hỏi khi rời đề (`guard.text`), thông báo lưu điểm (`toast`), thông báo khi "Làm đề khác" thiếu câu; `renderPlay` với bài ôn chỉ có môn `ta` (thêm `lang: "en"` vào mục của bài trong `data/modules.js`, hoặc suy ra từ `subjects`). Không sửa file nào trong `modules/`, không đổi ba chỗ nối.
- **Bảng chữ gợi ý** (theo cách nói của bài ôn IOE, để dùng thống nhất):

| Tiếng Việt | Tiếng Anh |
|---|---|
| Lớp 4 · Tiếng Anh · Đề ngẫu nhiên | Grade 4 · English · Random test |
| 25 câu · Mỗi lần làm là một đề khác: 25 câu rút từ kho 75 câu (3 đề)… | 25 questions · A new test every time: 25 questions from a bank of 75 (3 tests), more of the ones you haven't done or often get wrong. |
| Ôn luyện (xem đáp án từng câu) · Làm như thi · 35 phút | Practice (see the answer after each question) · Test mode · 35 minutes |
| ← Trang chính · ← Thoát | ← Home · ← Exit |
| Đang tải đề… · Chưa tải được đề này… · Thử lại | Loading the test… · Can't load this test. Check your internet and tap Try again. · Try again |
| Chọn đáp án đúng · Đúng hay sai? · Điền vào chỗ trống | Choose the best answer · True or false? · Fill in the blank |
| Nối cột · Sắp xếp thứ tự · Thứ tự của bạn · Đúng hay sai? Chọn cho từng ý | Match · Put in order · Your order · True or false? Choose for each sentence |
| Đúng · Sai | True · False |
| Kiểm tra · Trả lời · Bỏ qua · Câu tiếp · Xem kết quả | Check · Answer · Skip · Next question · See results |
| Bạn trả lời trước, hoặc bấm Bỏ qua nhé. | Answer the question first, or tap Skip. |
| Đúng rồi! · Chưa đúng. · Đáp án: · Thứ tự đúng: | Correct! · Not quite. · Answer: · Correct order: |
| Đúng cả 4 ý! · Đúng 3/4 ý · được 0,5/1 điểm. | All 4 correct! · 3/4 correct · 0.5/1 point. |
| Nối đúng hết! · Chọn ô nối với ô 2 · Chưa nối | All matched! · Choose a match for item 2 · Not matched yet |
| Đọc kĩ rồi trả lời · Dùng chung cho 3 câu · Thu gọn · Mở ra | Read and answer · For 3 questions · Hide · Show |
| Thoát đề? Bạn chưa làm câu nào nên không lưu điểm. · Thoát | Exit the test? You haven't answered any questions, so no score is saved. · Exit |
| Nộp bài ngay? Câu chưa làm tính là sai. · Nộp bài | Finish test now? Unanswered questions count as wrong. · Finish test |
| Dừng ôn và xem kết quả? · Dừng · Làm tiếp | End practice and see your results? · End practice · Keep going |
| Nộp bài và rời trang? · Dừng ôn và rời trang? · Kết quả các câu đã làm được lưu lại. · Ôn tiếp | Finish the test and leave? · End practice and leave? · Your answers so far will be saved. · Keep practising |
| Kho còn thiếu câu, lần này: … | Not enough questions in the bank this time: … |
| Ôn luyện · Làm như thi (trên màn kết quả) | Practice · Test mode |
| 24/25 câu đúng · Thời gian: | 24/25 correct · Time: |
| Theo chủ đề · Theo mức độ · Biết · Hiểu · Vận dụng | By topic · By level · Know · Understand · Apply |
| Câu cần xem lại · Bạn trả lời: · (bỏ trống) | Review mistakes · Your answer: · (no answer) |
| Làm lại · Làm đề khác · Về trang chính | Try again · New test · Go to home |
| Đã lưu kết quả · Đã lưu điểm tự chấm | Result saved · Self-check score saved |
| Rời bài ôn? · Bài đang làm dở sẽ không được lưu. · Rời bài · Ở lại | Leave this practice? · Your unfinished work won't be saved. · Leave · Stay |
| Điểm được lưu · Đã lưu kết quả: 24/30 câu đúng | Score saved · Result saved: 24/30 correct |
| Tự luận · tự chấm · Gợi ý: · Chưa có · Một phần · Đủ · Lưu điểm tự chấm | Writing · self-check · Guide: · Not yet · Partly · Fully · Save my score |
| Báo câu này sai · Đã báo câu này · Câu này sai ở đâu? · Lí do | Report a problem · Reported · What's wrong with this question? · Reason |
| Đáp án sai · Câu hỏi khó hiểu · Lỗi chính tả · Khác | Wrong answer · Confusing question · Spelling mistake · Other |
| Ghi chú (không bắt buộc, tối đa 200 kí tự) · Viết thêm nếu muốn | Note (optional, up to 200 characters) · Write more if you like |
| Gửi · Thôi · Bạn chọn một lí do nhé. | Send · Cancel · Please choose a reason. |
| Cảm ơn bạn! Người làm đề sẽ xem lại câu này. · Chưa gửi được. Thử lại nhé. | Thank you! We will check this question. · Couldn't send. Please try again. |

- Ghi vào CLAUDE.md, mục "Quy ước code": chữ trên màn làm đề, màn kết quả lấy từ bảng chữ; phiên sau thêm chữ mới ở đó (UX1, UX5, UX6…) thì thêm cả bản tiếng Anh. Cập nhật `docs/TINH-NANG.md`.

**Xong khi:**
- `tests/e2e.js` in `E2E OK`, có thêm bước "đề Tiếng Anh toàn tiếng Anh" ở 360px sáng và tối:
  - học sinh lớp 4 làm `ta4-ck1-de1`, học sinh lớp 6 làm `ta6-gk1-de1`, ở cả ôn luyện và làm như thi: màn mở đề, câu trắc nghiệm, câu điền, câu đúng/sai và câu có đoạn đọc (trước và sau Kiểm tra), hộp hỏi khi bấm "← Exit" và khi bấm Back (chưa trả lời; đã trả lời), hộp "Report a problem" (mở ra, gửi xong), màn kết quả có câu sai, thông báo lưu điểm. Mọi chữ hiện trong `#view`, `#leaveBox`, `#toast` không có chữ cái tiếng Việt (cùng biểu thức với `tests/kiem-tra-de.js`);
  - mở `ioe-4` trong khung: nút quay lại, dòng ghi chú, hộp hỏi khi rời bài đang làm, thông báo lưu điểm bằng tiếng Anh;
  - phụ huynh xem thử một đề Tiếng Anh: dòng "Chế độ xem thử" vẫn tiếng Việt;
  - đề Toán 4 vẫn toàn tiếng Việt (các bước cũ vẫn qua).
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`, có thêm một kiểm tra như trên với một đề Tiếng Anh.
- `node tests/kiem-tra-de.js` in `DE OK` (có sửa `js/quiz.js`).
- Ảnh 360px sáng/tối các màn trên. Pull Request đặt ảnh trước ([hinh-ra-soat-k3/l21-de-tieng-anh.jpg](hinh-ra-soat-k3/l21-de-tieng-anh.jpg)) cạnh ảnh sau.

### Phiên 9f

**L27 · Làm đúng ở đâu cũng bỏ câu khỏi "Ôn câu sai".**
- `record()` trong 4 file `modules/l4-giua-ki-1/index.html`, `modules/l6-giua-ki-1/index.html`, `modules/ioe-4/index.html`, `modules/ioe-6/index.html`:
  - làm đúng ở mọi chế độ (cả đề thi thử) thì bỏ câu khỏi danh sách;
  - làm sai, bấm "Bỏ qua", nộp đề còn câu chưa làm thì thêm vào như cũ;
  - câu sinh số ngẫu nhiên (`it.g` ở Toán) vẫn tính theo mã câu gốc như cũ.
  - Đã thử trên máy khi rà soát (không đưa vào Pull Request): sửa dòng đó của `l6-giua-ki-1` thành `if(ok)w.delete(wkey(q));else w.add(wkey(q));` thì làm lại Đề 1 đúng hết, danh sách trống, màn kết quả chỉ còn nút "Làm Đề 2" và "Trang chủ".
- Chữ ở trang đầu bài ôn, mục "Ôn câu sai":
  - l4, l6: "Làm đúng câu đó ở bất kì phần nào (ôn theo bài, đề thi thử hay ôn câu sai) thì câu được bỏ khỏi danh sách."
  - IOE 4, IOE 6 (giữ 100% tiếng Anh): "Answer it correctly in any practice or test and it leaves the list."
- Màn kết quả: lượt vừa làm không sai câu nào mà danh sách vẫn còn câu (từ bài khác hoặc lần trước) thì thêm một dòng ngay trên các nút: "Lần này bạn không sai câu nào. Danh sách Ôn câu sai còn N câu từ các lần làm trước." IOE: "No mistakes this time. Your review list still has N questions from earlier." Lượt có câu sai thì giữ như cũ.
- Không xóa danh sách câu sai đang có trên máy học sinh: không biết câu nào đã được làm đúng trong đề trước đây. Câu thừa tự ra khỏi danh sách khi làm đúng ở bất kì đâu.
- Giữ ba chỗ nối với app và nút `#endBtn` (CLAUDE.md, mục "Hợp đồng giữa bài ôn và app"). Câu "Mỗi file `modules/*/index.html` có ba chỗ nối với app so với artifact gốc (ngoài ra chỉ sửa lời…)" của CLAUDE.md thêm việc sửa L27. Chỉ sửa nội dung HTML nên không tăng `VERSION` của `sw.js`.

**Xong khi:**
- `tests/e2e.js` in `E2E OK`, có thêm bước "L27" ở 360px:
  - Học sinh lớp 6 mở `l6-giua-ki-1` trong khung, Ngữ văn, Đề 1:
    - chọn sai một câu thì câu đó vào danh sách (localStorage khóa `u_<mã học sinh>__gk1-l6-v1_wrong_van`);
    - làm lại Đề 1 đúng hết: 20/20, danh sách trống, màn kết quả không có nút "Ôn câu sai";
    - đáp án đọc trong khung bằng `buildTest("van", "all", 0)`: hàm ở cấp ngoài cùng của script bài ôn, câu trên màn hình theo đúng thứ tự hàm trả về; câu trắc nghiệm bấm `.opt[data-o="<a>"]`, câu điền gõ `ans[0]`.
  - Ghi sẵn vào danh sách một mã câu không có trong Đề 1, rồi làm Đề 1 đúng hết: màn kết quả có dòng "Lần này bạn không sai câu nào…" và nút "Ôn câu sai (1)"; màn đó qua kiểm tra 360px (không tràn ngang, nút ≥ 44px, chữ ≥ 13px) sáng và tối.
  - `l4-giua-ki-1`: một môn, như trên (khóa `…gk1-l4-v1_wrong_<mã môn>`).
  - `ioe-4`, `ioe-6`: đề IOE có câu nghe, câu xếp chữ, nên chỉ cần một câu: ghi sẵn vào danh sách (khóa `…ioe4v1_wrong`, `…ioe6v2_wrong`) mã của câu trắc nghiệm đầu tiên trong một đề (`buildTest` của khung), bắt đầu đề đó, bấm "Skip" đến câu đó, trả lời đúng, rồi "Finish test now": câu đó ra khỏi danh sách, các câu bỏ qua và chưa làm thì vào danh sách.
  - Bước cũ "leave guard: module in frame (L1, L16)" vẫn qua.
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK` (bản đám mây không đổi; chạy để chắc bài ôn trong khung vẫn gửi điểm).
- Ảnh 360px sáng/tối màn kết quả có dòng mới. Pull Request đặt ảnh trước ([hinh-ra-soat-k3/l27-on-cau-sai.jpg](hinh-ra-soat-k3/l27-on-cau-sai.jpg)) cạnh ảnh sau.
- Bố mẹ thử lại trên máy đang dùng: làm lại một đề đúng hết thì "Ôn câu sai" không còn câu của đề đó.

### Phiên 9g

**L28 · Hai script kiểm thử chạy ở một ngày cố định.** Chỉ sửa `tests/e2e.js`, `tests/supabase/cloud-e2e.js` và CLAUDE.md, không sửa app.
- `tests/e2e.js`:
  - Thêm hằng `TODAY` ở đầu file, ví dụ `"2026-10-21T08:00:00"`, và một hàm tạo context dùng chung: gọi `browser.newContext(opts)` rồi `ctx.clock.install({ time: new Date(TODAY) })`.
    - `TODAY` không được muộn hơn ngày giả lập sớm nhất của các bước tự cài đồng hồ (21/10/2026 của UX1, UX2), để không bước nào gặp dữ liệu "ở tương lai" (nguyên nhân 6).
    - Ngày 21/10/2026 là ngày các chữ mong đợi đang đúng: `k3.hero` vẫn là "· 7 bài ôn →", lớp 4 có 8 kì thi chưa qua (nguyên nhân 1, 3).
  - Mọi chỗ tạo context đi qua hàm này: 20 chỗ `browser.newContext` ở `main` hôm nay, kể cả context đầu tiên của bước thiết lập. Như vậy dữ liệu của các bước đầu (`state`) cũng ghi ở `TODAY`. Trang ghép ảnh (`browser.newPage` cho `gp`) không mở app nên giữ nguyên.
  - Bước tự cài đồng hồ giữ như cũ: L18 (1/4/2027), 9e (21/12/2026), UX1 (21/10 rồi 1/12), UX2 (21/10), UX5 (14/12). Cài lại đè lên `TODAY` được: QC đã thử với Playwright 1.56, cả khi tải lại trang và sau `setSystemTime`.
  - Bước UX5 lấy kết quả vừa nộp theo đề và cách làm (`refId` là `toan4-ck1-de3`, `mode` là `"exam"`), không lấy phần tử đầu của `Store.resultsFor(…)` (nguyên nhân 6).
  - Chỗ so giờ ở node thì so với giờ trong trang. Hiện có một chỗ: `fresh` của bước L14 (sao lưu) so `lastBackupAt` với `Date.now()` của node. Bước service worker (L19) đo thời gian bằng giờ node, giữ như cũ.
  - Chữ mong đợi đang ghi (`k3.hero`, lịch thi của học sinh) giữ nguyên, vì đúng ở `TODAY`. Phiên N4 viết lại bước K3 thì giữ `TODAY`.
  - Kiểm tra `submitSeen` của bước UX5 cho sai lệch 1px: `b.bottom <= innerHeight + 1` (nguyên nhân 7).
- `tests/supabase/cloud-e2e.js`:
  - `device()` là chỗ duy nhất tạo context của trang học và trang admin: cài đồng hồ ở `TODAY` ở đó (nguyên nhân 2, 4).
  - Máy chủ giả và Edge Function admin dùng cùng giờ đó: đặt `be.clock = new Date(TODAY) - Date.now()` ngay sau `createBackend()`, và tạo `createHandler({ …, now: () => new Date(Date.now() + be.clock) })` như `tests/supabase/store-test.mjs`.
    - Không thì máy chủ giả vẫn theo giờ thật. Nó ghi `at` của kết quả là giờ sớm hơn trong hai giờ (giờ gửi, giờ máy chủ), nên chạy trước `TODAY` thì "2 bài hôm nay" thành 0. "Dùng trong 7 ngày" của trang admin cũng tính theo giờ thật.
  - Dòng 459 đọc dòng kì thi trên thẻ của con sao cho thẻ không có dòng đó thì kiểm tra báo sai, không làm script dừng (nguyên nhân 5).
- CLAUDE.md, mục "Chạy và kiểm tra": hai script chạy ở một ngày cố định (`TODAY` ở đầu file); bước nào cần ngày khác thì tự cài đồng hồ; bước mới tạo context bằng hàm dùng chung. Có thể thêm script bọc ở mục 1 (L28) vào `tests/` để lần sau thử lại theo ngày.

**Xong khi:**
- `tests/e2e.js` in `E2E OK` và `tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`:
  - ở ngày thật;
  - và qua script bọc ở mục 1 (L28) với `FAKE_NOW` là 2/11/2026, 14/11/2026, 22/12/2026, 10/1/2027 và 1/6/2027. Bản đã sửa thì đồng hồ của script đè lên giờ của script bọc, nên kết quả không đổi theo ngày.
- Không còn `browser.newContext` nào ngoài hàm dùng chung (trang ghép ảnh dùng `browser.newPage` thì được).
- Pull Request ghi các ngày đã thử.

### Phiên 9h

**L29 · Câu trả lời bằng số nhận phân số trên mọi máy.**
- Thêm nút "/" cạnh nút ± ở hàng `.num-row` (ví dụ `#qzSlash`, cao ≥ 44px ở 360px).
  - Bấm thì thêm "/" vào chỗ con trỏ trong ô; ô đã có "/" thì không thêm nữa. Rồi trả focus về ô như nút ±.
  - Nút hiện ở mọi câu trả lời bằng số, không tùy đáp án, để không lộ ra đáp án là phân số.
  - Giữ `inputmode="decimal"`.
- Dữ liệu ghi được đáp án phân số, ví dụ `ans: "2/3"` (chuỗi a/b, có thể có dấu trừ). Số nguyên, số thập phân vẫn ghi dạng số như cũ.
  - Chấm: đổi ra giá trị bằng `numVals`, sai số `tol` như cũ.
  - Chỗ hiện đáp án (`correctText`, cũng là bản chụp `Quiz.text` khi báo câu sai) ghi đúng "2/3", không làm tròn.
  - Câu trả lời bằng số so giá trị, nên 6/8 cũng đúng với đáp án 3/4. Đề bắt viết phân số tối giản thì vẫn dùng câu điền (so chữ), như lời giao việc N7, N8.
- Chữ mới (bảng chữ `TXT`, cả cột `vi` và `en`):
  - dòng nhắc dưới ô: "Phân số viết a/b, ví dụ 3/4. Số thập phân viết bằng dấu phẩy, ví dụ 2,5." / "Write a fraction as a/b, for example 3/4. Use a decimal point, for example 2.5.";
  - tên đọc của nút: "Thêm dấu phân số" / "Add a fraction bar".
- `Quiz.parse`: "Đáp số: 3/4" (và "-3/4") thành câu trả lời bằng số có đáp án "3/4", không còn đọc thành đáp án 3 với đơn vị "/4". Dòng "Cách viết câu hỏi" thêm ví dụ này.
- `tests/kiem-tra-de.js`: câu `num` có `ans` là chuỗi thì phải đúng dạng a/b, b khác 0. Ghi cách viết này vào chú thích dạng câu ở đầu `data/banks/index.js`.

**L30 · Câu điền có đáp án âm mở bàn phím có dấu trừ.**
- Làm như bài ôn dạng trang. Đáp án có số âm thì ô `#qzFill` không đặt `inputmode="decimal"`, để điện thoại mở bàn phím thường (có "-").
- Dưới câu thêm dòng nhắc "Số âm: gõ dấu trừ phía trước, ví dụ -12." / "For a negative number, type the minus sign first, for example -12."
- Đáp án toàn số không âm thì giữ `inputmode="decimal"` như UX1.

**L31 · Câu điền số so theo giá trị.**
- Trong `fillRight`, khi đáp án và chữ gõ đều là số thì so giá trị như `numVals`, thay cho so chuỗi `numKey`.
  - Chữ viết mơ hồ như "1.200" có hai cách đọc; trùng một cách là đúng.
  - "1.25" và "1,25" đều đúng với đáp án 1,25; "2.5" không còn đúng với đáp án 25.
  - Vẫn như cũ: "1 200", "1200", "1.200" đúng với đáp án "1 200"; "(-7)" đúng với -7; số gõ kèm đơn vị.
- Chạy `CHI_TIET=1 node tests/so-bo-cham.js` (so bộ chấm câu điền bản cũ với bản mới).
  - Chỗ khác nhau chỉ được thuộc hai loại trên: gõ dấu chấm thập phân nay đúng; gõ "2.5" cho đáp án "25" nay sai.
  - Ghi danh sách vào Pull Request, rồi đổi bản so mặc định của script sang commit của phiên, để lần sau script lại in 0.

**Chung:**
- Chỉ sửa:
  - `js/quiz.js` (cả hai cột của `TXT`);
  - `css/app.css` nếu nút mới cần;
  - `tests/`;
  - chú thích ở đầu `data/banks/index.js`;
  - tài liệu.
- Không sửa `modules/`. Không đổi câu, đáp án của đề có sẵn: `Quiz.key` của câu cũ giữ nguyên.
- CLAUDE.md:
  - câu "câu điền mà mọi đáp án là số có `inputmode="decimal"`" (mục "Trang Hôm nay", UX1) thêm "trừ khi có đáp án âm";
  - ghi nút "/" và đáp án phân số của dạng `num`.
- `docs/KE-HOACH-NOI-DUNG.md` mục 3, phần ghi chú cho các phiên làm đề:
  - câu trả lời bằng số dùng được cho phân số (`ans: "a/b"`), số âm, số thập phân;
  - câu điền dùng được cho số âm, số thập phân.
- `docs/KE-HOACH-NOI-DUNG.md` mục 7:
  - lời giao việc N7, N8: thay câu dặn "không dùng câu trả lời bằng số" cho đáp án phân số bằng cách viết mới (`ans: "a/b"`; đề bắt viết phân số tối giản thì dùng câu điền);
  - "Quy định chung của các phiên N": bỏ câu dặn tạm về số âm, số thập phân (L30, L31).

**Xong khi:**
- `tests/e2e.js` in `E2E OK`, có thêm bước "L29–L31" ở 360px, sáng và tối. Bước này dùng một đề thử thêm vào danh mục lúc chạy, như pool giả ở bước K3:
  - câu trả lời bằng số đáp án "2/3":
    - có nút "/" (≥ 44px) cạnh nút ±;
    - gõ 2, bấm nút "/", gõ 3 (chỉ gõ chữ số, dấu bằng nút), Kiểm tra: đúng;
    - gõ "0,67": sai, phần đáp án hiện "2/3";
  - câu đáp án "-3/4", dùng nút ± và nút "/": đúng;
  - câu điền đáp án "-7": ô không có `inputmode="decimal"`, có dòng nhắc số âm, gõ "-7" đúng;
  - câu điền đáp án "1,25": ô có `inputmode="decimal"`, gõ "1.25" đúng;
  - câu điền đáp án "25": gõ "2.5" sai;
  - màn đó qua kiểm tra 360px (không tràn ngang, nút ≥ 44px, chữ ≥ 13px);
  - `Quiz.TXT.en` có đủ chữ mới, không có chữ cái tiếng Việt;
  - bước TA2 vẫn qua.
- `node tests/kiem-tra-de.js` in `DE OK`. Script tự thử:
  - câu `num` với `ans: "2/3"` qua; `ans: "2/0"` và `ans: "hai phần ba"` bị báo lỗi;
  - `Quiz.parse` đọc "Đáp số: 3/4" thành đáp án "3/4", không có đơn vị.
- `CHI_TIET=1 node tests/so-bo-cham.js`: chỉ khác như ở L31.
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`: màn làm đề dùng chung cho bản đám mây, kể cả màn làm đề Tiếng Anh (`c8e`–`c8g`).
- Bố mẹ thử trên iPhone thật một đề tự nhập (Khu phụ huynh → Cài đặt → + Nhập đề) có ba câu:
  ```
  1/2 + 1/4 = ?
  Đáp số: 3/4

  (−3) · 4 = [-12]

  1 250 g = [1,25] kg
  ```
  Làm ở chế độ ôn luyện:
  - câu 1 gõ được "3/4" nhờ nút "/";
  - câu 2 bàn phím có dấu trừ;
  - câu 3 gõ được bằng dấu thập phân trên bàn phím của máy, dấu phẩy hay dấu chấm đều được chấm đúng.

### Phiên 9i

**L32 · Phân số, hỗn số gõ có khoảng trắng.** Chỉ sửa `js/quiz.js`, `tests/` và tài liệu; không đổi đề có sẵn, không sửa `modules/`.
- Câu trả lời bằng số (`numVals`): chữ gõ có dạng hỗn số "a b/c" (số tự nhiên, khoảng trắng, phân số; có thể có dấu trừ phía trước, có thể nằm trong ngoặc) thì đọc là a + b/c, dấu trừ áp cho cả số ("-1 1/2" là −1,5). Đọc hỗn số trước bước bỏ khoảng trắng; c bằng 0 thì không đọc được.
  - "1 1/2" đúng với đáp án "3/2" và 1,5, không còn đúng với "11/2".
  - Các cách đọc khác giữ nguyên: "1 200" vẫn là 1200; "11/2", "2 / 3", "3/4 kg" như cũ.
  - Chữ đọc được hai cách ("1 200/3": hỗn số, hay 1 200 phần 3) thì nhận cả hai, như `numVals` đang làm với "1.000".
- Câu điền (`fillRight`): đáp án là phân số hoặc hỗn số ("3/4", "-3/4", "3 1/2") thì bỏ khoảng trắng quanh dấu "/" ở cả đáp án và chữ gõ rồi mới so chữ. Vẫn so chữ, nên "6/8" vẫn sai với "3/4" (câu bắt viết phân số tối giản).
- Không đổi dòng nhắc dưới ô: trên iPhone con đổi hỗn số ra phân số như sách. `Quiz.parse` vẫn báo lỗi dòng "Đáp số: 1 1/2" và dặn viết 3/2.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`. Phần tự thử câu trả lời bằng số thử thêm bằng `Quiz.score`:
  - "1 1/2" đúng với "3/2" và với 1,5, sai với "11/2"; "-1 1/2" đúng với "-3/2"; "2 3/4" đúng với "11/4", sai với "23/4"; "1 1/0" sai;
  - vẫn như cũ: "1 200" đúng với 1200, "2 / 3" đúng với "2/3";
  - câu điền đáp án "3/4": "3 / 4" và "3/ 4" đúng, "6/8" sai; đáp án "3 1/2": "3 1 / 2" đúng.
- `CHI_TIET=1 node tests/so-bo-cham.js`: thêm một câu đáp án "3/4" vào nhóm câu kiểu quản trị viên nhập của script; chỗ khác so với bản mặc định chỉ được là gõ có khoảng trắng quanh "/". Ghi danh sách vào Pull Request, rồi đổi bản so mặc định sang commit của phiên.
- `tests/e2e.js` in `E2E OK`, `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.
- CLAUDE.md, mục "Nội dung câu hỏi": hỗn số "1 1/2" đọc là 1,5; câu điền phân số không tính khoảng trắng quanh "/".

**L33 · Câu về số âm không dùng câu điền.** Sửa trong Phiên N4 (PR #78), vì N4 làm lại ngân hàng Toán 6 cuối kì I từ đúng hai đề này. Sửa câu và thêm kiểm tra trong cùng một phiên, để `DE OK` không hỏng ở giữa.
- Đổi 5 câu ở L33 sang câu trả lời bằng số: `type: "num"`, `ans` là số (−100, −9, −100, 0, 2), đề bỏ "___" (ví dụ "(−72) : 8 = ?"); giữ chủ đề, lời giải, thêm `lv` như các câu khác.
  - `Quiz.key` của 5 câu đổi theo, nên lịch sử từng câu của đề ngẫu nhiên (`PoolHist`) với 5 câu này bắt đầu lại. Điểm đã lưu và "chủ đề hay sai" không đổi.
- `tests/kiem-tra-de.js` báo lỗi câu điền có đáp án là số âm, hoặc câu điền mà mọi đáp án là số và đề có số âm: "câu về số âm dùng câu trả lời bằng số hoặc trắc nghiệm (L33)".
  - Số âm trong đề là dấu trừ ("−" hoặc "-") đứng liền trước chữ số, và đứng đầu câu, sau khoảng trắng hoặc sau dấu mở ngoặc, như "(−25)", "−5". Dấu trừ của phép trừ có khoảng trắng hai bên, như "862 450 − 315 270", nên không tính; gạch nối khoảng như "Bài 1–22" cũng không tính.
  - Script tự thử với hai câu cố ý viết sai: "(−72) : 8 = ___" đáp án "-9"; "(−25) + 30 = ___" đáp án "5".
  - Đề phụ huynh tự nhập không qua script này. Dòng nhắc số âm của L30 vẫn dùng cho các đề đó.
- CLAUDE.md, đoạn về `tests/kiem-tra-de.js` ở mục "Chạy và kiểm tra": ghi kiểm tra mới.

**Xong khi** (cùng với điều kiện xong của N4): `node tests/kiem-tra-de.js` in `DE OK` với dữ liệu mới, và báo lỗi hai câu tự thử; không câu điền nào của đề có sẵn hiện dòng nhắc số âm.

### Phiên 9j

**L34 · Câu điền đáp án phân số, gõ kèm đơn vị.** Chỉ sửa `js/quiz.js`, `tests/` và tài liệu; không đổi đề có sẵn, không sửa `modules/`.
- `fillRight`: khi chữ gõ có đơn vị của câu ở cuối (`tail`, như hôm nay), phần còn lại là phân số hoặc hỗn số (`isFrac(rest)`) thì cũng đưa vào `cands`, như với số. Sau đó so như L32: bỏ khoảng trắng quanh "/" rồi so chữ.
  - "3/4 kg", "3/4kg", "3 / 4 kg", "3/4 KG" đúng. Chỉ bỏ đơn vị in sau chỗ trống, kể cả gõ không dấu hay "m2" thay "m²" như hôm nay; đơn vị khác ("3/4 g") vẫn sai.
  - Vẫn so chữ: "6/8 kg" vẫn sai với "3/4"; "0,75 kg" vẫn sai (câu điền phân số bắt viết phân số).
  - "3 1/2 m" đúng với đáp án "3 1/2"; "3/4 m²", "3/4 m2" đúng với "___ m²".
- Không đổi cách chấm câu có đáp án là số, câu trả lời bằng số và câu chữ.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`; phần tự thử câu điền thêm bằng `Quiz.score`: câu "1/2 kg + 1/4 kg = ___ kg" đáp án "3/4": "3/4 kg", "3/4kg", "3 / 4 kg" đúng, "6/8 kg", "0,75 kg", "3/4 g" sai; câu "___ m" đáp án "3 1/2": "3 1/2 m" đúng; câu "___ m²" đáp án "3/4": "3/4 m²", "3/4 m2" đúng.
- `CHI_TIET=1 node tests/so-bo-cham.js`: thêm câu "1/2 kg + 1/4 kg = ___ kg" đáp án "3/4" vào nhóm câu kiểu quản trị viên nhập, với các cách gõ trên. Chỗ khác so với bản mặc định (`74b7645`) chỉ được là phân số gõ kèm đơn vị của câu. Ghi danh sách vào Pull Request, rồi đổi bản so mặc định sang commit của phiên.
- `tests/e2e.js` in `E2E OK`, `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.
- CLAUDE.md, mục "Nội dung câu hỏi": câu điền đáp án phân số nhận chữ gõ kèm đơn vị in sau chỗ trống.

### Phiên 9k

**L35 · Câu điền đáp án phân số âm, dấu trừ khác kiểu.** Chỉ sửa `js/quiz.js`, `tests/` và tài liệu; không đổi đề có sẵn, không sửa `modules/`.
- `fracT`: trước khi so, đổi "−" (U+2212), "–" (U+2013) thành "-" và bỏ khoảng trắng ngay sau dấu trừ đầu chữ, ở cả đáp án và chữ gõ (như `numKey`, `numVals` đang làm với số).
  - Đáp án "−3/4", "–3/4" hay "-3/4": "-3/4", "−3/4", "- 3/4", "-3/4 kg" (câu "___ kg", L34) đều đúng.
  - Đáp án "−1 1/2": "-1 1/2" đúng.
  - Vẫn so chữ: "3/4" sai với "−3/4", "-6/8" sai với "−3/4", "-3/4" sai với "3/4".
- Không đổi cách chấm câu có đáp án là số, câu trả lời bằng số và câu chữ. Không đổi `isFrac`, dòng nhắc số âm, `Quiz.parse` (đáp án vẫn lưu như phụ huynh viết).

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`; phần tự thử câu điền thêm bằng `Quiz.score` các cách gõ ở trên (đúng và sai).
- `CHI_TIET=1 node tests/so-bo-cham.js`: thêm câu đáp án "−3/4" (dấu trừ chữ in) và câu đáp án "-3/4" vào nhóm câu kiểu quản trị viên nhập, với các cách gõ trên. Chỗ khác so với bản mặc định (`fe01877`) chỉ được là phân số âm gõ bằng dấu trừ khác kiểu hoặc có khoảng trắng sau dấu trừ. Ghi danh sách vào Pull Request, rồi đổi bản so mặc định sang commit của phiên.
- `tests/e2e.js` in `E2E OK`, `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.
- CLAUDE.md, mục "Nội dung câu hỏi": câu điền đáp án phân số không phân biệt kiểu dấu trừ ("−3/4" đúng với "-3/4").

### Phiên 9l

**L36 · Bài ôn KHTN 6 theo đúng sách Kết nối tri thức.** Chỉ sửa phần KHTN 6 trong `modules/l6-giua-ki-1/index.html` (khối `/* KHTN 6 */`), `tests/` và tài liệu.
- Đối chiếu từng bài với mục lục sách Khoa học tự nhiên 6 Kết nối tri thức (tìm mục lục trên mạng, so ít nhất hai nguồn). Sửa `short`, `name` của từng bài, tên chủ đề `K1`–`K6` (theo tên chương của sách), `scopeText` và `note`, `name` của hai phạm vi đề thi thử.
  - QC đối chiếu sơ bộ (phiên sửa kiểm lại): `k1`, `k2` → Bài 1; `k3` → Bài 2–4; `k4`–`k7` → Bài 5–8; `k8` → Bài 9–10; `k9`, `k10` → Bài 11; `k11` → Bài 12; `k13` → Bài 13; `k12` → Bài 14; `k14` → Bài 15; `k15` → Bài 16–17; `k17` → Bài 18–19; `k18` → Bài 21; `k19` → Bài 22–23; `k35`, `k36` → Bài 40–41.
  - Bài nào gộp nhiều bài sách thì `short` ghi khoảng ("Bài 2–4"); hai bài của trang cùng một bài sách thì ghi cùng số và tên bài phân biệt nội dung ("Bài 11 · Oxygen", "Bài 11 · Không khí"). Có thể gộp hai bài đó thành một nếu giữ nguyên `id` của câu.
  - Phạm vi viết lại theo số bài Kết nối tri thức (ví dụ cuốn chiếu Bài 1–17; song song Bài 1–11, 18–23, 40–41). Thêm `k10` vào phạm vi song song nếu `k9` có mặt (cùng Bài 11).
- Không đổi `id` của bài (`k1`…`k36`), không chèn, xóa hay đổi thứ tự câu trong `items`: kết quả theo bài (`lres`) lưu theo `id` bài, danh sách "Ôn câu sai" lưu theo số thứ tự câu trong môn (`wkey`). Đổi thứ tự hiện của bài trong `lessons` theo sách thì được.
- Sửa câu nào nói theo cách của sách Chân trời sáng tạo mà sách Kết nối tri thức không có (nếu có); giữ số câu. Không đổi phần Toán, Ngữ văn và ba chỗ nối với app (hợp đồng ở CLAUDE.md).
- Kết quả cũ đã lưu giữ tên cũ ("KHTN · Bài 9"); không cần sửa.

**Xong khi:**
- Mọi `short`, `name`, chủ đề, phạm vi của KHTN khớp mục lục sách Kết nối tri thức; Pull Request có bảng đối chiếu (bài của trang → bài sách) và nguồn mục lục.
- Không còn chữ "Bài 35", "Bài 36", "Thang nhiệt độ Celsius" trong phần KHTN.
- Câu và `id` không đổi: script nhỏ so `items` của KHTN trước và sau (cùng số câu, cùng `l`, cùng `q`, trừ câu cố ý sửa ghi trong Pull Request).
- `tests/e2e.js` in `E2E OK` (bước "lesson pages l4, l6").
- `docs/TINH-NANG.md`, `docs/KE-HOACH-NOI-DUNG.md` nếu có ghi số bài KHTN 6 theo sách cũ thì sửa theo.

### Phiên 9m

**L37 · Ngữ văn 6 theo sách in năm 2026.** Chỉ sửa phần Ngữ văn của `modules/l6-giua-ki-1/index.html`, các đề `van6-ck1-*` trong `data/banks/6-van.js`, `tests/` và tài liệu.
- Mở bản PDF Ngữ văn 6 tập một: link ở bảng “Sách và link của từng phiên”, cách mở ở đoạn “Sách” ngay trên bảng (mục 4 của `docs/KE-HOACH-NOI-DUNG.md`). Xem trang cuối (năm in 2026), đọc «Tia nắng hạt mưa» (tr. 27), «Hương và Phai» (tr. 48) và mục lục Bài 4, Bài 5 (tr. 6–7).
- Bài ôn `l6-giua-ki-1`:
  - Ghi nhớ của `v1`, `v2`: thay ý về văn bản cũ bằng ý về văn bản thay thế (tên, tác giả, thể loại, nội dung chính), viết bằng lời của mình.
  - 6 câu về hai văn bản cũ: viết lại thành câu về văn bản thay thế, cùng bài (`l`), cùng dạng câu, cùng số lựa chọn. Câu tự soạn, không chép nguyên văn đoạn dài của sách.
  - Lựa chọn sai là tên tác giả, nhân vật của văn bản cũ: đổi sang tên khác không có trong Bài 1–3.
  - Không đổi `id` của bài, không chèn, xóa hay đổi thứ tự câu trong `items`: kết quả theo bài (`lres`) lưu theo `id` bài, “Ôn câu sai” lưu theo số thứ tự câu trong môn (`wkey`), như Phiên 9l. Không đổi phần Toán, KHTN và ba chỗ nối với app (hợp đồng ở CLAUDE.md).
- `van6-ck1-de2`: viết lại câu 1, câu 9 thành câu về văn bản thay thế, giữ chủ đề (“Tôi và các bạn”, “Gõ cửa trái tim”), dạng câu, `lv` và vị trí trong đề; đổi lựa chọn sai “Tạ Duy Anh”. Ma trận của `van6-ck1-ngau-nhien` không đổi.
- Bài 4, Bài 5: so văn bản trong mục lục sách in năm 2026 với note và câu của `van6-ck1`. Văn bản nào đã thay thì sửa câu theo cách trên; ghi kết quả dò vào Pull Request.
- Không mở được bản PDF: không viết câu về hai văn bản mới. Viết lại các câu đó thành câu về phần không đổi của cùng bài (văn bản 1, 2, Tri thức ngữ văn, Thực hành tiếng Việt, Viết; mục lục ở PR #94), Ghi nhớ bỏ ý về văn bản cũ, và ghi rõ trong Pull Request để chủ app dò lại.
- Câu viết lại có `Quiz.key` mới (khóa tính từ chữ của câu), nên lịch sử của câu cũ trong đề ngẫu nhiên không còn dùng, câu mới được rút như câu chưa làm. Kết quả đã lưu giữ nguyên, không cần chuyển.

**Xong khi:**
- Không còn “Bắt nạt”, “Bức tranh của em gái tôi”, “Nguyễn Thế Hoàng Linh”, “Tạ Duy Anh”, “Kiều Phương” trong phần Ngữ văn của `modules/l6-giua-ki-1/index.html` và trong `data/banks/6-van.js`.
- Câu và `id` của bài ôn không đổi ngoài các câu cố ý sửa: script nhỏ so `items` của Ngữ văn trước và sau (cùng số câu, cùng `l`; chỉ khác `q`, `o` ở các câu ghi trong Pull Request).
- `node tests/kiem-tra-de.js` in `DE OK`, không còn dòng “Nhắc:” về `van6-ck1`; dò lộ đáp án bằng code (Rút ra N5, mục 3 của `docs/KE-HOACH-NOI-DUNG.md`) với các câu mới của Đề 2.
- `tests/e2e.js` in `E2E OK` (bước "lesson pages l4, l6").
- CLAUDE.md, đoạn “Hợp đồng giữa bài ôn và app”: thêm một ý (Phiên 9m, L37) như ý của Phiên 9l. Pull Request ghi trang sách đã đọc cho từng câu mới và kết quả dò Bài 4, Bài 5.

### Phiên 9n

**L38, L39 · Bỏ qua rồi quay lại, bảng số câu: đề ngân hàng.** Chỉ sửa `js/quiz.js`, `css/app.css` (nếu cần), `tests/` và tài liệu. Phiên lớn: làm L38 (bỏ qua, màn “Xem lại bài làm”) trước rồi L39 (bảng số câu).

Flow (chủ app yêu cầu 22/10/2026; Phiên 9o dùng lại cho bài ôn dạng trang). Thiết kế (ảnh 360px, id, class, chữ, và bảy chỗ flow chưa rõ X21–X27, đã chốt vào các ý dưới đây): [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), mục 3, “Phiên 9n, 9o”. Mỗi câu của lượt ở một trong bốn trạng thái: chưa làm (chưa mở, hoặc mở rồi rời đi mà chưa trả lời), đã bỏ qua, đã trả lời (làm như thi) hoặc đã Kiểm tra (ôn luyện; câu tự luận là đã Xem gợi ý). “Câu còn trống” là câu chưa làm hoặc đã bỏ qua.
1. **Bỏ qua** như bây giờ: câu thành đã bỏ qua, sang câu sau. Câu đã Kiểm tra thì không còn nút “Bỏ qua” (X8); câu đã trả lời (làm như thi) mở lại cũng không có, vì “Bỏ qua” để trống câu (X23).
2. **Bảng số câu (L39):**
   - `#qzProg` (“Câu 9/25”) ở thanh trên thành nút mở, đóng bảng (`aria-expanded`). Bảng mở ngay dưới thanh trên, không phải hộp nổi.
   - Mỗi câu một ô số, cao ≥ 44px, 5 ô mỗi hàng ở 360px.
   - Ô ghi trạng thái bằng màu token kèm dấu, không chỉ dựa vào màu: câu đang làm có viền đậm; đã trả lời có nền nhạt; đã bỏ qua có dấu “–”; chưa làm để trống; ôn luyện thì câu đã Kiểm tra có ✓ hoặc ✗. Dưới bảng có một dòng chú thích.
   - Bấm ô thì tới câu đó, bảng đóng lại. Ở lượt đầu, “Trả lời”, “Câu tiếp” và “Bỏ qua” vẫn đi tới câu sau theo số câu. Câu mở từ màn “Xem lại bài làm” thì xong câu đó là về lại màn đó, không đi qua các câu sau (X22).
   - Làm như thi: mở lại câu đã trả lời thì thấy câu trả lời cũ và sửa được; bấm “Trả lời” thì ghi câu trả lời mới. Chỉ chấm khi nộp. Rời câu bằng bảng số câu mà lựa chọn đã đủ thì ghi như bấm “Trả lời” (không đi tiếp), chưa đủ thì giữ câu trả lời cũ; nộp bài (cả hết giờ, rời trang) thì ghi lựa chọn đã đủ của câu đang mở trước khi chấm (X23).
   - Ôn luyện: mở lại câu đã Kiểm tra thì chỉ xem lại (câu trả lời, đáp án, lời giải như ngay sau Kiểm tra), không làm lại. Câu còn trống thì làm như thường. Rời câu bằng bảng thì bỏ lựa chọn chưa Kiểm tra.
3. **Màn “Xem lại bài làm”** (`#qzRecap`; không dùng `#qzReview`, id đó là mục “Câu cần xem lại” của màn kết quả, X21) vẫn thuộc lượt đang làm: đồng hồ vẫn chạy, chế độ tập trung giữ nguyên, rời trang vẫn hỏi lại. Bảng số câu hiện sẵn trên màn này; bấm ô nào thì tới câu đó.
   - Hiện khi đi qua câu cuối (bấm nút đi tiếp sau Kiểm tra, “Trả lời” hay “Bỏ qua” ở câu cuối) mà còn câu còn trống. Làm như thi thì hiện cả khi đã làm hết, trước khi nộp. Ôn luyện mà không còn câu trống thì ra kết quả như bây giờ.
   - Ôn luyện, sau Kiểm tra, nút đi tiếp ghi tên màn sẽ tới: “Câu tiếp”, “Xem lại bài làm” hoặc “Xem kết quả”; ở câu cuối không ghi “Xem kết quả” khi màn này sẽ hiện (X25).
   - Còn câu trống: dòng đầu “Bạn còn 3 câu chưa làm.” Nút chính “Làm tiếp 3 câu”. Nút phụ: ôn luyện “Xem kết quả”, làm như thi “Nộp bài”. Bấm nút phụ thì hỏi lại ngay trong trang như X6: “Còn 3 câu chưa làm, sẽ tính là sai.” Chưa trả lời câu nào thì hỏi như bây giờ (“Thoát đề?…”, không lưu điểm; X24).
   - Màn này không có “← Thoát”, nút mở bảng, “Nộp bài” ở hàng trên (làm như thi hàng trên chỉ còn đồng hồ): nút cuối màn là lối ra duy nhất (X24).
   - Làm như thi, đã làm hết: dòng đầu “Bạn đã làm hết 25 câu. Xem lại hoặc nộp bài.” Nút chính “Nộp bài”, không hỏi lại.
4. **Vòng làm tiếp** chỉ gồm các câu còn trống, theo số câu.
   - Câu hiện như lần đầu; câu có đoạn đọc chung thì đoạn đọc hiện lại.
   - Trên thẻ câu có dòng nhỏ “Câu còn trống 2/3”.
   - Câu sau là câu kế tiếp trong danh sách câu còn trống lúc bấm “Làm tiếp”, theo số câu.
   - Bỏ qua lần nữa thì câu vẫn còn trống. Hết vòng thì về màn “Xem lại bài làm”. Không giới hạn số vòng.
5. **Nộp, thoát:** làm như thi, “Nộp bài” ở thanh trên bấm lúc nào cũng được (ở màn “Xem lại bài làm” là nút cuối màn), lời hỏi lại ghi số câu còn trống; hết giờ thì nộp ngay như bây giờ. Ôn luyện: “← Thoát” như bây giờ (câu bỏ qua tính sai, câu chưa làm không tính); “Xem kết quả” ở màn “Xem lại bài làm” tính mọi câu còn trống là sai, đúng như lời hỏi lại (X24).
6. **Chấm và lưu không đổi:**
   - Câu đã trả lời chấm theo câu trả lời cuối cùng; câu còn trống lúc nộp tính như bây giờ (câu chấm tự động tính sai).
   - Lịch sử câu của đề ngẫu nhiên (`opts.onMarks`) ghi theo câu trả lời cuối cùng của mỗi câu.
   - Lượt chưa trả lời câu nào thì như bây giờ (“chưa làm câu nào”, không lưu).
   - Câu tự luận theo cùng flow.
   - Mọi lượt đều như vậy: đề cố định, đề ngẫu nhiên, “Làm lại”, “Ôn lại N câu sai”.
7. **Đề Tiếng Anh và bài ôn IOE:** chữ mới có bản tiếng Anh trong bảng `TXT` (ví dụ “You have 3 questions left.”, “Do the 3 left”, “You have answered all 25 questions. Review or finish the test.”, “See results”, “Finish test”; đủ các khóa ở bảng chữ của mục thiết kế).

**Xong khi:**
- `tests/e2e.js` có bước L38, L39 mới, ở 360px sáng/tối, dùng một đề có đoạn đọc:
  - ôn luyện: bỏ qua 2 câu, đi hết đề thì thấy màn “Xem lại bài làm” ghi còn 2 câu; bảng số câu đúng trạng thái (ô ≥ 44px, có dấu, không chỉ màu); “Làm tiếp” rồi làm đúng một câu thì còn 1 câu; mở lại câu đã Kiểm tra từ bảng thì chỉ xem lại; “Xem kết quả” hỏi lại rồi ra kết quả, câu còn trống tính sai;
  - làm như thi: trả lời một câu, mở lại từ bảng, sửa câu trả lời, nộp: điểm tính theo câu trả lời cuối; đã làm hết vẫn thấy màn “Xem lại bài làm” trước khi nộp; đồng hồ vẫn chạy ở màn này, tua hết giờ thì nộp;
  - rời trang khi đang ở màn “Xem lại bài làm” thì vẫn hỏi lại;
  - đề Tiếng Anh không có chữ cái tiếng Việt (như bước TA2).
- Các bước đang đi hết đề bằng “Bỏ qua” hay “Trả lời” (K3, K4, 9e, TA2, UX5, L29–L31…) đi qua màn mới mà không bỏ kiểm tra nào. `tests/supabase/cloud-e2e.js` cũng vậy.
- `node tests/kiem-tra-de.js`, `tests/e2e.js`, `tests/supabase/store-test.mjs`, `tests/supabase/cloud-e2e.js` đều in OK.
- Có các kiểm tra thêm ở mục thiết kế ([CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), mục 3, “Phiên 9n, 9o”): hàng trên cùng một hàng ở 360px từ câu 10, X21–X25.
- Ảnh 360px sáng/tối (bảng số câu; màn “Xem lại bài làm” khi còn câu trống và khi đã làm hết) chép sang `docs/hinh-9n/`.
- CLAUDE.md ghi flow mới vào mô tả `Quiz.run` và mục “Làm bài tập trung”.

### Phiên 9o

**L38, L39 · Bỏ qua rồi quay lại, bảng số câu: bài ôn dạng trang.** Làm sau Phiên 9n. Chỉ sửa phần làm bài của `modules/l4-giua-ki-1`, `l6-giua-ki-1`, `ioe-4`, `ioe-6` (`index.html`), `tests/` và tài liệu.
- Cùng flow như Phiên 9n (bảng số câu, màn “Xem lại bài làm”, vòng làm tiếp), ở mọi lượt làm của trang (luyện theo bài, đề thi thử, ôn câu sai). Chữ như 9n (IOE viết tiếng Anh), trình bày theo token của trang. Thiết kế: [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), mục 3, “Phiên 9n, 9o” (ảnh `9o-bai-on`).
- Thanh trên của trang ở 360px đã kín (X26): chip “10 / 20” rời thanh trên, xuống hàng đầu của màn làm bài thành nút mở bảng (cạnh thanh tiến độ).
- Ô và chú thích như đề ngân hàng sau Phiên 9nb: mẫu ô ở chú thích có dấu đứng, cùng màu với dấu trong ô (X28); chú thích không ghi mục 0 câu, kể cả “Chưa làm” (X29). Số đo và Figma C5–C8: [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), mục 3.
- Bảng số câu và màn “Xem lại bài làm” thuộc lượt đang làm, nên `#endArea` vẫn có `#endBtn` (“Nộp bài sớm”, “Dừng luyện tập”, “Finish test now”…) để app hỏi lại khi rời bài (hợp đồng ở CLAUDE.md). Trên màn “Xem lại bài làm”, `#endBtn` chính là nút “Nộp bài”/“Xem kết quả” của màn (không thêm nút nộp thứ hai), hỏi lại bằng `#yesEnd`, `#noEnd`. Màn kết quả của trang giữ như cũ.
- Bỏ qua vẫn gọi `record(q, null)`, nên câu vào “Ôn câu sai”. Trả lời (cả khi sửa câu trả lời ở đề thi thử) thì `record` theo câu trả lời mới; làm đúng thì câu ra khỏi “Ôn câu sai” (L27).
- `finish()` và `ontapReport` vẫn chỉ gọi một lần, khi ra màn kết quả. Câu nghe của IOE phát lại được; lượt nghe còn lại giữ theo từng câu. Máy không phát được tiếng thì `soundFailed()` thay mọi câu nghe chưa trả lời ở mọi vị trí, không bỏ câu khỏi `S.qs` (`S.ans` ghi theo vị trí; X27).
- Không đổi dữ liệu câu, `id` của bài, thứ tự câu trong `items`, `wkey`, khóa localStorage và ba chỗ nối với app.

**Xong khi:**
- Bước “lesson pages l4, l6” và bước bài ôn IOE của `tests/e2e.js` (360px, chạy trong khung): mỗi bài một lượt luyện tập (bỏ qua 2 câu → màn “Xem lại bài làm” → làm tiếp → kết quả) và một lượt đề thi thử (sửa một câu đã trả lời từ bảng số câu rồi nộp). Kiểm tra thêm:
  - ở bảng số câu và màn “Xem lại bài làm” trang có `#endBtn`, và app hỏi lại khi rời bài;
  - `ontapReport` chỉ gọi một lần;
  - “Ôn câu sai” đúng;
  - IOE không có chữ cái tiếng Việt;
  - thanh trên của trang một hàng ở 360px;
  - chú thích dưới bảng không có mục 0 câu, dấu trong mẫu ô cùng màu với dấu trong ô (X28, X29).
- Script nhỏ so `items` của 4 bài trước và sau khi sửa: không đổi.
- CLAUDE.md, đoạn “Hợp đồng giữa bài ôn và app”, thêm một ý: Phiên 9o, L38, L39, chủ app duyệt 22/10/2026.
- Ảnh 360px sáng/tối chép sang `docs/hinh-9o/`.

### Phiên 9p

**L40, L41 · Bài ôn giữa kì I lớp 4 theo sách in năm 2026.** Chỉ sửa phần dữ liệu của `modules/l4-giua-ki-1/index.html` (khối `/* TOÁN 4 */`, khối `/* TIẾNG VIỆT 4 */`, hai hàm `perim`, `step3` trong `gen`), `tests/` và tài liệu.
- Mở bản PDF Toán 4 tập một và Tiếng Việt 4 tập một: link ở bảng “Sách và link của từng phiên”, cách mở ở đoạn “Sách” ngay trên bảng (mục 4 của `docs/KE-HOACH-NOI-DUNG.md`); cả hai cuốn ảnh page-N là trang in N − 2. Đọc các trang ghi ở L40, L41.
- Toán (L40):
  - Ghi nhớ `b1`: viết lại ý thứ ba cho không hiểu sai được (số liền sau của một số hơn số đó 1 đơn vị; số liền trước kém số đó 1 đơn vị).
  - `b2`: hai câu “Tìm x” và hai ý Ghi nhớ về tìm số hạng, thừa số chưa biết đổi sang nội dung của Bài 2 (tính nhẩm, đặt tính, tính giá trị biểu thức, bài toán có lời trong phạm vi 100 000; phép tính theo Rút ra N23).
  - `b3`: câu đúng/sai về tổng hai số lẻ đổi sang câu trong Bài 3; Ghi nhớ nêu định nghĩa của sách (số chia hết cho 2 là số chẵn…) rồi cách nhận ra bằng chữ số tận cùng.
  - `b5`: câu cố định thành bài toán có đúng ba bước tính, bối cảnh khác bài tập của Bài 2, Bài 5, Bài 6.
  - `b11`, `b12`: Ghi nhớ theo bài của sách: lớp triệu, mười triệu, một trăm triệu ở `b11`; đọc, viết số đến lớp triệu và số 1 000 000 000 (một tỉ) ở `b12`. Câu “Số mười triệu viết là:” đổi thành câu đọc hoặc viết số đến lớp triệu (vẫn `l: "b12"`).
  - 17 câu quá gần sách: soạn lại như Rút ra N23 và “Rút ra khi dò `toan4-ck1`”: điều trong khung kiến thức hỏi qua ví dụ bằng số hoặc tình huống; bài tập của sách thì đổi bối cảnh, không chỉ đổi số. Xem cách PR #108 soạn lại các câu cùng loại.
  - Ghi nhớ chép gần nguyên văn khung (bài 4, 8, 11, 13, 14, 15, 17, 18, 19): định nghĩa, quy tắc, tính chất, quy tắc đổi đơn vị, công thức giữ được (như Toán 6, L42); câu chép nguyên một đoạn mô tả hay ví dụ của sách thì viết lại bằng lời của mình, đổi ví dụ.
  - `perim`: lời dẫn không ghi sẵn công thức chu vi. `step3`: đổi hai bối cảnh gần sách (cửa hàng bán hai buổi; mua hàng, đưa tiền, hỏi tiền trả lại). Đáp án vẫn tính bằng code trong hàm.
- Tiếng Việt (L41):
  - `n4`: thay ý Ghi nhớ “đã, đang, sẽ” bằng một ý của tuần 1–8 (động từ chỉ hoạt động di chuyển, hoặc động từ thể hiện tình cảm, cảm xúc), viết bằng lời của mình. Ba câu “sẽ”, “đã”, “đang” viết lại thành câu về động từ trong phạm vi đó, cùng dạng trắc nghiệm 4 lựa chọn; không dùng câu, đoạn văn, tục ngữ, từ ngữ của bài tập trong sách (tr. 41, 49–50, 57).
  - `writing[0]`: đề, dàn ý, bảng kiểm theo đoạn văn nêu ý kiến về một câu chuyện đã đọc hoặc đã nghe (nói rõ thích hay không thích và lí do; Mở đầu – Triển khai – Kết thúc; tr. 15, 19). Đề tự soạn, khác hai đề tr. 19 (câu chuyện về tình cảm gia đình, về các con vật). Giữ tên mục.
  - `writing[1]`: dàn ý, bảng kiểm theo bố cục ba phần của sách (tr. 29): quốc hiệu, tiêu ngữ, địa điểm và thời gian viết báo cáo; tiêu đề, người nhận, nội dung sắp theo mục, mỗi kết quả một dòng có dấu gạch ngang; chữ kí, họ và tên người viết. Chủ đề khác hai chủ đề của sách (tr. 33, 36).
  - Chỗ nhỏ: Ghi nhớ `n5` nêu công dụng theo sách (nghĩa, từ loại, cách dùng từ qua ví dụ); câu đúng/sai về chính tả đổi thành câu về một công dụng sách nêu. Câu đúng/sai của `n3` hỏi qua một tên cơ quan, tổ chức cụ thể (tên khác các tên trong sách tr. 32). Câu có “Nam Định” (`n2`) đổi sang tên tỉnh, thành phố còn giữ sau năm 2025 (Rút ra N3: Hà Nội, Phú Thọ, Lào Cai, Bắc Ninh, Thái Nguyên…); đáp án vẫn là danh từ riêng của câu.
- Không đổi `id` của bài, không chèn, xóa hay đổi thứ tự câu trong `items`: kết quả theo bài (`lres`) lưu theo `id` bài, “Ôn câu sai” lưu theo số thứ tự câu trong môn (`wkey`), như Phiên 9l, 9m. Giữ 4 mục `writing` đúng thứ tự, bảng kiểm mỗi mục 5 dòng (bản nháp `wdraft_`, ô đã tích `wchk_` lưu theo số thứ tự). Câu sửa giữ bài (`l`), dạng câu, số lựa chọn. Câu tự soạn, không chép nguyên văn sách, không đưa tệp hay ảnh trang sách vào repo. Không sửa ba chỗ nối với app (hợp đồng ở CLAUDE.md), `js/`, `css/`, `data/`.
- Kết quả đã lưu và danh sách “Ôn câu sai” giữ theo `id` bài, số thứ tự câu, nên không cần chuyển dữ liệu.

**Xong khi:**
- Phần dữ liệu của `l4-giua-ki-1` không còn “Tìm x”, “Tổng của hai số lẻ”, “Nam Định”, không còn “đã, đang, sẽ” ở bài `n4`; `writing[0]` là đoạn văn nêu ý kiến về một câu chuyện; dàn ý và bảng kiểm của `writing[1]` có quốc hiệu, tiêu ngữ, người nhận, chữ kí.
- Đáp án Toán mới tính lại bằng code. Script nhỏ so `lessons`, `items`, `writing` của hai môn trước và sau: cùng số câu, cùng `l`, cùng dạng câu; chỉ khác ở các câu, Ghi nhớ, mục Viết ghi trong Pull Request. `node tests/so-du-lieu-bai-on.js` báo `l6-giua-ki-1`, `ioe-4`, `ioe-6` không đổi.
- Dò lộ đáp án bằng code giữa các câu cố định của cùng môn (đề thi thử rút câu từ mọi bài; Rút ra N5).
- `tests/e2e.js` in `E2E OK` (bước “lesson pages l4, l6”: chữ không đè ở 360px, 720px; thêm kiểm tra Ghi nhớ `n4` không còn “đã, đang, sẽ” và dàn ý `writing[1]` có quốc hiệu, như kiểm tra L37 của Phiên 9m).
- CLAUDE.md, đoạn “Hợp đồng giữa bài ôn và app”: thêm một ý (Phiên 9p, L40, L41) như ý của Phiên 9l, 9m. Pull Request ghi trang sách đã đọc cho từng chỗ sửa.

### Phiên 9q

**L42 · Phần Toán của bài ôn giữa kì I lớp 6 theo sách in năm 2026.** Chỉ sửa phần Toán 6 của `modules/l6-giua-ki-1/index.html` (khối `/* TOÁN 6 */` và hai hàm `roman`, `opp` trong `gen`), `tests/` và tài liệu.
- Mở bản PDF Toán 6 tập một: link ở bảng “Sách và link của từng phiên”, cách mở ở đoạn “Sách” ngay trên bảng (mục 4 của `docs/KE-HOACH-NOI-DUNG.md`); ảnh page-N là trang in N − 1. Đọc các trang ghi ở L42.
- Ghi nhớ `b2`: viết số La Mã theo cách của sách (năm thành phần I, V, X, IV, IX; giá trị không đổi dù đứng ở đâu; số La Mã bằng tổng giá trị các thành phần), bỏ quy tắc trừ; lời giải của `roman` viết theo cùng cách.
- Ghi nhớ `b5`: phép chia a cho b (b khác 0) có a = b · q + r với 0 ≤ r < b; r = 0 là phép chia hết, r khác 0 là phép chia có dư.
- Số đối: chuyển ý Ghi nhớ về số đối sang `b14` (Bài 14, tr. 63); `b13` thay bằng một ý của Bài 13 (trục số, so sánh hai số nguyên). Câu “Số đối của −8 là:” viết lại thành câu của Bài 13 (vẫn `l: "b13"`); câu sinh ngẫu nhiên `{l:"b13",g:"opp"}` đổi sang hàm sinh câu của Bài 13 đã có (`intcmp`) ở đúng chỗ đó trong `items`, hàm `opp` để lại hoặc dùng ở `b14` nếu không phải chèn câu.
- Tên gọi: Ghi nhớ `b1` dùng chữ của sách (hai cách mô tả một tập hợp; nêu dấu hiệu đặc trưng cho các phần tử). Bỏ chữ “ước nguyên” ở `b17` (sách: “các ước của …”).
- 12 câu quá gần sách: soạn lại như Rút ra N23, “Rút ra khi dò `toan4-ck1`” và “Rút ra khi dò Phiên N24” (mục 3 của `docs/KE-HOACH-NOI-DUNG.md`): đổi bối cảnh, không chỉ đổi số; điều trong khung hỏi qua ví dụ khác ví dụ của sách. Ghi nhớ đổi ví dụ trùng sách (`b1`, `b10`, `b17`).
- Không đổi `id` của bài, không chèn, xóa hay đổi thứ tự câu trong `items` (như Phiên 9l, 9m); câu sửa giữ bài (`l`), dạng câu, số lựa chọn, trừ câu sinh ngẫu nhiên ở trên đổi hàm sinh câu. Câu tự soạn, không chép nguyên văn sách, không đưa tệp hay ảnh trang sách vào repo. Không sửa phần Ngữ văn, KHTN, ba chỗ nối với app (hợp đồng ở CLAUDE.md), `js/`, `css/`, `data/`.

**Xong khi:**
- Phần Toán 6 không còn “thì trừ”, “0 < r”, “ước nguyên của”, “NHA TRANG”, “Các bội của 6 nhỏ hơn 30”; Ghi nhớ `b13` không có số đối, Ghi nhớ `b14` có.
- Đáp án mới tính lại bằng code. Script nhỏ so `lessons`, `items` của Toán 6 trước và sau: cùng số câu, cùng `l`; chỉ khác ở các câu, Ghi nhớ ghi trong Pull Request. `node tests/so-du-lieu-bai-on.js` báo `l4-giua-ki-1`, `ioe-4`, `ioe-6` không đổi.
- Dò lộ đáp án bằng code giữa các câu cố định của Toán 6 (đề thi thử rút câu từ mọi bài; Rút ra N5).
- `tests/e2e.js` in `E2E OK` (bước “lesson pages l4, l6”: chữ không đè ở 360px, 720px; thêm kiểm tra Ghi nhớ `b2` không còn quy tắc trừ, Ghi nhớ `b5` có “0 ≤ r”).
- CLAUDE.md, đoạn “Hợp đồng giữa bài ôn và app”: thêm một ý (Phiên 9q, L42) như ý của Phiên 9l, 9m. Pull Request ghi trang sách đã đọc cho từng chỗ sửa.

### Phiên 9r

**L43 · Script bọc `tests/chay-theo-ngay.js` với Playwright 1.63.** Chỉ sửa `tests/chay-theo-ngay.js` và tài liệu, không sửa app, không sửa `tests/e2e.js`, `tests/supabase/cloud-e2e.js`.
- `pwClock`: nhận ra lời gọi từ đồng hồ của Playwright ở cả bản cũ và bản gộp một file, ví dụ `/playwright-core[\\/]lib[\\/](server[\\/]clock|coreBundle)/`. Với bản gộp, mọi lời gọi `Date.now()` trong mã của Playwright đều lấy giờ thật; như vậy không sao, vì giờ của Playwright chỉ dùng cho thời gian chờ và nhật kí đồng hồ. Muốn chặt hơn thì nhận theo tên hàm trên stack (lời gọi nằm trong các hàm `install`, `fastForward`, `pauseAt`, `resume`… của lớp đồng hồ, chỗ ghi `globalThis.__pwClock.controller.log(...)`), nhưng phải thử lại với bản đang cài. (Phiên 9r: biểu thức này xét cả stack nên làm hỏng `cloud-e2e.js`; bản sửa chỉ xét chỗ gọi `Date`, xem L43 ở mục 1.)
- Tự kiểm tra: khi có `FAKE_NOW`, sau lần `clock.install` đầu tiên của wrapper, nếu `pwClock` chưa khớp lần nào thì dừng ngay với lời báo rõ (ví dụ “Không nhận ra mã đồng hồ của Playwright <phiên bản>: sửa pwClock”), để lần sau Playwright đổi cách đóng gói thì thấy ngay, không ra lỗi giả ở các bước về giờ.
- Sửa chú thích đầu file cho khớp (tên file của Playwright). CLAUDE.md, mục “Chạy và kiểm tra”: chỗ ghi “đồng hồ giả lập của Playwright (1.56)” thêm là đã thử lại với 1.63.

**Xong khi:**
- `FAKE_NOW=<hôm nay + 120 ngày>T10:00:00Z node tests/chay-theo-ngay.js tests/e2e.js` in `E2E OK`, cùng lệnh với `tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`; thêm một ngày nữa, ví dụ `2026-11-14T10:00:00Z`.
- Chạy thẳng hai script (không qua script bọc) vẫn in OK.
- Thử tự kiểm tra: tạm đổi biểu thức thành chuỗi không khớp thì script bọc dừng với lời báo, không chạy tiếp (không đưa thay đổi thử này vào commit).
- Pull Request ghi phiên bản Playwright đã thử và các ngày đã thử.

### Phiên 9s

**L44 · Thêm lộ trình School Level vào bài ôn IOE 6.** Chủ app yêu cầu rõ ngày 25/10/2026, nên được sửa bài ôn dạng trang (đoạn “Tính năng mới” ở CLAUDE.md). Chỉ sửa `modules/ioe-6/index.html`, `data/modules.js`, mục `ioe-truong` của `data/calendar-2026-2027.js`, `tests/` và tài liệu. Làm theo School Level của `modules/ioe-4/index.html`.
- **Ngân hàng mới:** `SCHOOL` khoảng 180 câu (Unit 1–4, khoảng 45 câu mỗi unit) và `SCHOOL_L` khoảng 30 câu nghe (7–8 câu mỗi unit). Dòng viết như `WARD`, `WARD_L`: dạng m, o, p, s, f, l, r và h, hf; khoảng một nửa là m, như `WARD`. Mức cấp trường dễ hơn cấp xã/phường: từ và mẫu câu của Unit 1–4, không có câu tìm lỗi sai (e). Mã câu `S0`, `S1`… (`toQ` với lv "S", `BANKS.S`). Đặt `SCHOOL` trước `WARD`, `SCHOOL_L` trước `WARD_L` như ioe-4.
- **Giữ nguyên dữ liệu cũ:** không sửa chữ, không chèn câu vào giữa `UNITS`, `WARD`, `WARD_L`, `CITY`, `CITY_L`. Mã câu W…, C… tính theo vị trí trong mảng, “Review Mistakes” lưu theo mã câu; đề Ward Level, City Level học sinh đã làm phải giữ đúng câu.
- **Câu theo sách in năm 2026:** Tiếng Anh 6 tập 1 trong OnUp-Book (`lop-6/tieng-anh-6-tap-1`): Book Map trang in 4–5, Unit 1 trang 6, Unit 2 trang 16, Unit 3 trang 26, Review 1 trang 36, Unit 4 trang 38–47, Glossary trang 70; ảnh page-N là trang in N − 1. Đọc `chu.txt` trước, chỉ mở ảnh trang khi cần (ý “Đọc sách cho nhẹ” ở mục 7 của KE-HOACH-NOI-DUNG.md). Theo ghi chú Tiếng Anh 6 ở mục 3.4 của KE-HOACH-NOI-DUNG.md: Unit 2 năm phòng (không attic), đuôi -s chỉ /s/, /z/; Unit 3 tính từ tính cách theo khung từ (không talkative, generous, patient, curious, lazy), thì hiện tại tiếp diễn chỉ việc đang xảy ra, không dùng chỉ kế hoạch; Unit 4 so sánh hơn. Tên tỉnh theo bản in năm 2026 (Bac Ninh, Ninh Binh, Dak Lak, Quang Tri, “the centre of Ho Chi Minh City”), không dùng Bac Giang, Nam Dinh, Phu Yen, Quang Binh, “District 1” (bảng “Cập nhật năm 2026” trong README của cuốn). Câu tự soạn, không chép bài tập, hội thoại của sách (mục 3.3). Chữ 100% tiếng Anh. Không trùng câu của `WARD`, `CITY` (so sau khi bỏ dấu câu, khoảng trắng, chữ thường). Thấy câu Unit 1–4 của `WARD` lệch sách in năm 2026 thì ghi vào Pull Request, không sửa (bài ôn IOE chưa dò sách).
- **Lộ trình:** `TRACKS.S = {key:"S", name:"School Level", units:"Units 1–4", start:new Date(2026,9,12), weeks:7, exam:new Date(2026,10,26), examText:"26–28 Nov 2026", pools:[["S",30]], mins:20}`. Giữ nguyên `TRACKS.W`, `TRACKS.C` (start, weeks, pools). Thêm `TRACK_ORDER=["S","W","C"]`, dùng ở hàng chọn lộ trình (`.seg` ba cột như ioe-4, vừa khung ở 360px) và mọi chỗ đang viết `["W","C"]`, để N-IOE thêm National Level sau.
- **`defaultTrack()`:** School Level đến hết 29/11/2026 (như ioe-4: Ward Level từ 30/11), Ward Level đến trước `TRACKS.C.start`, rồi City Level. Không dùng cách của ioe-4 (lộ trình bắt đầu muộn nhất), vì School Level và Ward Level cùng bắt đầu 12/10. Khóa `tab` giữ như cũ.
- **Phần khác của trang:** “Practise by Unit” của Unit 1–4 có thêm câu School Level (`allQ()` gồm `BANKS.S`). Mất tiếng thì `soundFailed()` (X27) thay câu nghe còn trống bằng câu đọc của cùng lộ trình: thử với School Level. Kết quả lưu khóa `S1`… (`resKey`), tên lượt “School Level · Test N” gửi về app như ioe-4.
- **Dữ liệu app, tài liệu:** `data/modules.js`, desc của ioe-6: “Luyện đề IOE cấp trường, cấp xã/phường và cấp thành phố, có câu nghe. 7 đề mỗi tuần.” `ioe-truong` trong `data/calendar-2026-2027.js`: scope “Lớp 4: Unit 1–6. Lớp 6: Unit 1–4.” (máy, tài khoản đã có lịch giữ chữ cũ; ghi trong Pull Request). CLAUDE.md: thêm một ý cuối đoạn ngoặc của “Hợp đồng giữa bài ôn và app” như các phiên trước, và dòng của script mới trong cây thư mục. `docs/TINH-NANG.md`: dòng IOE · Global Success 6. Mục 1 của `docs/KE-HOACH-NOI-DUNG.md`: dòng IOE ghi “bài ôn `ioe-6` (cấp trường, xã, thành phố)”.
- **Script `tests/bai-on-ioe6.js`** (node, không cần trình duyệt; tách phần dữ liệu và phần “Test plan” của trang như `tests/so-du-lieu-bai-on.js`, chạy trong `vm`): `UNITS`, `WARD`, `WARD_L`, `CITY`, `CITY_L` giống hệt một commit (mặc định `origin/main`); `SCHOOL`, `SCHOOL_L` chỉ Unit 1–4, in số câu theo unit và dạng; m, h có 4 lựa chọn khác nhau; o, p, s có 4 từ; f, hf có đúng một `___` và đáp án; l chỉ có chữ cái; r ít nhất 3 mảnh; không chữ cái tiếng Việt; không trùng câu trong `SCHOOL` và với `WARD`, `CITY`; không có từ cấm ở ý trên (attic, talkative, generous, patient, curious, lazy, Bac Giang, Nam Dinh, Phu Yen, Quang Binh, District 1); `buildTest("S", k)` với k = 0–48 ra đủ 30 câu, có câu nghe, mọi câu của `SCHOOL`, `SCHOOL_L` có mặt ít nhất một lần; đáp án của câu f, l, hf có trong chữ câu khác cùng unit thì in ra để xem (lộ đáp án, mục 3.3). In `BAI ON IOE6 OK`.
- **Bước mới của `tests/e2e.js`** (360px sáng, tối; Na mở IOE 6 trong khung ở ngày `TODAY`): hero ghi School Level, Units 1–4, “26–28 Nov 2026”; ba nút lộ trình, School Level đang chọn khi máy chưa lưu khóa `tab`, “49 tests”; làm một đề School Level (30 câu, mọi câu mã `S…`, unit ≤ 4), nộp thì `ontapReport` gọi một lần, label “School Level · Test N”; cài đồng hồ trong bước sang 30/11/2026 thì hero là Ward Level, sang 11/1/2027 là City Level (giờ sau `TODAY`, như các bước UX1, UX5). Ảnh ở `tests/screenshots/9s/`.

**Xong khi:**
- `node tests/bai-on-ioe6.js` in `BAI ON IOE6 OK`.
- `node tests/so-du-lieu-bai-on.js`: l4-giua-ki-1, l6-giua-ki-1, ioe-4 không đổi (ioe-6 khác vì có ngân hàng mới; phần cũ so bằng `tests/bai-on-ioe6.js`).
- `node tests/kiem-tra-de.js` in `DE OK`; `node tests/e2e.js` in `E2E OK` (bước mới, bước “lesson pages” với IOE 6 ở 360px và 720px có `audit`, bước 9o, “selected answer”, chốt rời trang).
- Ảnh 360px sáng, tối (trang đầu IOE 6 có ba nút lộ trình, một câu School Level, màn kết quả) chép sang `docs/hinh-9s/`.
- Pull Request ghi trang sách đã đọc, số câu theo unit và dạng, câu `WARD` lệch sách (nếu có), chỗ chủ app nên xem.

### Phiên 9t

Hai kiểm thử báo lỗi giả. Chỉ sửa `tests/bai-on-l6.js`, `tests/e2e.js` và tài liệu; không sửa app, bài ôn, kiểm thử khác.

**L45 · Điều kiện so hàm sinh câu của `tests/bai-on-l6.js`.**
- Nhánh dành cho lần so với commit trước Phiên 9q (chỉ `b13:opp→intcmp`, `b14:intadd→opp` được đổi hàm) chỉ chạy khi commit đem so còn câu sinh ngẫu nhiên `opp` ở Bài 13, ví dụ `ob.items.some((it) => it.l === "b13" && it.g === "opp")`; không dựa vào `gens(ob).includes("opp,")`. Commit từ PR #139 trở đi đi vào nhánh `else`: hàm sinh câu phải giống hệt commit đem so.
- Sửa chú thích đầu file (ý 1) cho rõ hai trường hợp: so với commit trước Phiên 9q thì chỉ hai câu sinh ngẫu nhiên kia được đổi hàm; so với commit sau đó thì hàm sinh câu phải giống hệt.
- Giữ nguyên các kiểm tra khác (Ngữ văn, KHTN giống commit đem so; bài, số câu, dạng từng câu; đáp án, phép tính; nội dung L42).

**L46 · Gõ ô chữ cái của bài ôn IOE trong `tests/e2e.js`.**
- Một hàm dùng chung gõ các ô chữ cái của câu đang hiện, dùng ở cả bốn chỗ (bước L27, 9o, 9s, N-IOE): gõ từng ô bằng `fill`, rồi đọc lại giá trị mọi `input.letter`; sai (con trỏ bị kéo về ô đầu) thì gõ lại một lần (mỗi lần vẽ câu, timer 50 ms chỉ chạy một lần); vẫn sai thì ghi vào danh sách lỗi của bước. Có thể thêm: trước khi gõ, đợi con trỏ đã ở ô đầu (có hạn chờ ngắn), vì câu ôn luyện mở lại (`reopen`) không tự đặt con trỏ.
- Bước 9o đang đọc lại giá trị các ô (dòng 3047): giữ kiểm tra đó, chỉ đổi phần gõ sang hàm chung.
- Bước N-IOE: chờ `#resBtns` không thấy thì ghi vào `nq.problems` (kèm câu đang hiện, chữ của `#endArea`) thay vì để `TimeoutError` dừng cả script; script vẫn in `E2E FAILED: nIoeOK`.

**Xong khi:**
- `node tests/bai-on-l6.js` (mặc định `origin/main`) và `node tests/bai-on-l6.js HEAD` in `BAI ON L6 OK`; `node tests/bai-on-l6.js 39186fd^1` (commit trước Phiên 9q) vẫn in `BAI ON L6 OK`.
- `bai-on-l6.js` còn bắt lỗi: tạm đổi `{l:"b13",g:"intcmp"}` đầu tiên trong `modules/l6-giua-ki-1/index.html` thành `{l:"b13",g:"opp"}` thì script in `toan: hàm sinh câu khác origin/main` và `BAI ON L6 SAI`; không đưa thay đổi thử này vào commit.
- Hàm gõ ô chữ cái chịu được lần kéo con trỏ: script tạm (không commit) mở `modules/ioe-6/index.html`, câu chữ cái thiếu ít nhất hai chữ, kéo con trỏ về ô đầu ngay trước khi gõ ô thứ hai (như QC làm ở L46, mục 1), các ô vẫn đúng chữ và bấm nút thì sang câu sau.
- `node tests/e2e.js` in `E2E OK`; `FAKE_NOW=<hôm nay + 120 ngày>T10:00:00Z node tests/chay-theo-ngay.js tests/e2e.js` in `E2E OK`.
- Pull Request ghi các lệnh đã chạy và kết quả.

### Phiên 9u

**L47 · Điểm của đề tính điểm có câu tự luận.** Chỉ sửa `js/app.js`, `js/quiz.js`, `data/banks/index.js` (thêm một trường vào mục danh mục, không đổi câu hỏi), `tests/` và tài liệu. Không đổi bảng, SQL của máy chủ, không sửa `modules/`. Cách ghi điểm dưới đây là mặc định QC đề xuất (gần với hướng PO được báo ở PR #244); PO, chủ app muốn khác thì sửa đoạn này trước khi mở phiên.
- **Không đổi dữ liệu đã lưu.** Kết quả vẫn lưu `r` là điểm phần app chấm, `t` là `pts`, như K5. Cột `t` của bảng `results` là số nguyên (`r <= t`), nên không lưu được `t` = 3,5. Kết quả cũ, cả trên máy chủ, tự đúng khi app đọc theo cách mới.
- **Danh mục:** mục của đề tính điểm có cả câu chấm tự động và câu tự luận ghi thêm `auto` (tổng `pt` của các câu không phải tự luận, ví dụ `auto: 3`), để app biết khi chưa tải file câu hỏi, như `pts`. `tests/kiem-tra-de.js` kiểm tra: có `auto` khi và chỉ khi 0 < tổng đó < `pts`, và `auto` bằng tổng đó. Ghi cách viết ở đầu `data/banks/index.js` và ở bước “Thêm đề có sẵn” của CLAUDE.md.
- **Điểm trung bình, phần trăm, gợi ý:** một hàm dùng chung trong `js/app.js` trả cặp (điểm, thang) của một kết quả để cộng. Kết quả đề tính điểm có `auto` thì quy phần app chấm về thang của đề (`r × pts / auto`, thang `t`); kết quả khác giữ `r`, `t`. Dùng ở mọi chỗ đang cộng `r`, `t` (`sumRT`, `bySubject`…): tiến độ kì thi, Hôm nay, tab Kết quả, thẻ của con, báo cáo tuần và tin nhắn, gợi ý “mới đúng …%”, “Ôn tiếp … đang đúng …%”, ghi chú “lần trước đúng …%” của Hôm nay. Một đề thi thử vẫn nặng như 10 câu trong điểm trung bình (mặc định của K5).
- **Chỗ ghi điểm của một lần làm** (dòng bài ở tab Kết quả và báo cáo tuần, thẻ “Lần trước”, dòng so với lần trước, dòng “… đề tính điểm: …” của mục Điểm theo môn): đề có `auto` thì ghi điểm phần app chấm trên thang của phần đó và nói rõ, ví dụ “3/3 điểm phần app chấm”, không ghi “3/10 điểm”. Dòng “… đề tính điểm” không cộng điểm đã quy đổi (bản thử của QC ra “10/10 điểm”). Đề tính điểm không có tự luận ghi như cũ (“6,35/10 điểm”).
- **Màn kết quả** (`js/quiz.js`): đề có cả câu tự luận và câu chấm tự động thì lời khen theo phần app chấm (`G.got / G.auto`), điểm to ghi phần app chấm cùng thang với lời khen (ví dụ “3/3” kèm nhãn “điểm phần app chấm”), rồi dòng “Tổng tạm tính” như cũ. Không để “Xuất sắc” cạnh “3/10”, hay “Chưa sao… Xem lại lời giải” khi đúng hết. Chữ mới ở cả hai cột `vi`, `en` của `TXT`.
- Đề toàn tự luận (Toán thi thử vào 10) và đề không có tự luận giữ như cũ.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`; phần tự thử: đề thử có tự luận mà thiếu `auto` hoặc `auto` sai thì script báo lỗi.
- `node tests/e2e.js` in `E2E OK`. Bước K5: đề thử Tiếng Anh (câu tự luận 2 điểm) có `auto: 8`; sửa chữ mong đợi theo cách ghi mới. Thêm một bước (360px sáng, tối; học sinh lớp 9; ngày giả lập trong bước, giờ sau `TODAY`): ôn luyện “Ngữ văn 9 · Thi thử vào 10 · Đề 1”, đúng hết câu chấm tự động, tự chấm đủ. Lời khen không là mức thấp nhất; Hôm nay “đúng 100%”; nhóm kì thi vào 10 ở tab Bài ôn và thẻ kì thi “đúng 100%”; tab Kết quả điểm trung bình 10, dòng bài ghi phần app chấm; báo cáo tuần của phụ huynh điểm TB 10, không có gợi ý “mới đúng”, tin nhắn có “Điểm trung bình 10/10”. Làm lại đề, sai một câu 0,5 điểm: các chỗ đó theo 2,5/3 (83%). `audit` mọi màn. Ảnh trước, sau chép sang `docs/hinh-9u/`.
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK` (cùng code tính điểm; thêm một kiểm tra như trên nếu gọn), `node tests/supabase/store-test.mjs` in `SUPABASE STORE OK`.
- CLAUDE.md, đoạn “Đề tính điểm” (K5): trường `auto`, cách tính điểm trung bình, chữ “phần app chấm”. Ý “Điểm lưu …” ở đoạn “Đề tính điểm” của mục 3.1 `docs/KE-HOACH-NOI-DUNG.md` sửa theo cách mới. `docs/TINH-NANG.md`, dòng Đề tính điểm: một câu cho phụ huynh.
- Pull Request ghi ảnh trước, sau của màn kết quả và báo cáo tuần, các lệnh đã chạy.

### Phiên 9v

**L48 · Chữ đè lên nhau trong hình của đề có sẵn.** Chỉ sửa hai hình trong `data/banks/12-diali.js`, `data/banks/9-toan.js` (không đổi số liệu, đáp án, lời giải, câu hỏi), `tests/e2e.js`, bộ đọc hình của `tests/lichsu-diali12-gk2.js` và `tests/toan9-ck2.js` khi chỗ đặt nhãn mới cần, CLAUDE.md và tài liệu. Không sửa `js/`, `css/`, `modules/`.
- **Biểu đồ kết hợp** của `diali12-gk2-de2` câu 20: số của đường và số của cột không chồng nhau; chấm tròn và đường không đè lên số của cột. Ví dụ: ghi số của đường ở bên phải chấm tròn hoặc ngay dưới đường, hoặc ghi số của cột trong lòng cột. Giữ trục, số liệu, chú giải.
  - Sửa `docKetHop` của `tests/lichsu-diali12-gk2.js` cho nhận chỗ đặt mới: vẫn mỗi cột một số, mỗi điểm một số, đọc lại khớp trục.
  - Thêm luật vào bộ đọc đó: hộp chữ ước theo cỡ 15 của số cột và số của đường không chồng nhau, chấm tròn không nằm trên số cột.
  - `tests/lichsu-diali12-ck1.js`, `-ck2.js` có cùng bộ đọc: thêm cùng luật nếu gọn (hình của hai kho đó hiện không đè).
- **Hình bốn parabol** (câu riêng 1 của `toan9-ck2-ngau-nhien`): dời nhãn “(P₁)” hoặc chữ “y” của trục để hai chữ cách nhau. `docParabol` của `tests/toan9-ck2.js` đòi mỗi nhãn cách một đầu của đường cong của nó không quá 30 đơn vị vẽ và gần đầu đó hơn mọi đầu của đường khác: chỗ đặt mới phải giữ luật này.
- **Bước mới của `tests/e2e.js`** (ví dụ “figures: no overlapping labels (L48)”):
  - Đọc mọi đề có sẵn bằng `tests/nap-de.js`, cả hình của đoạn đọc và câu riêng của đề ngẫu nhiên.
  - Vẽ từng hình qua `Quiz.svg` trong `.qfig` của trang app ở 360px, đo như QC ở ý cuối của L48: từng kí tự; hai thẻ `<text>` khác nhau chồng nhau quá 0,5 đơn vị vẽ theo cả hai chiều; chấm tròn bán kính ≤ 6 đè lên kí tự.
  - Báo mã đề, số câu (hoặc mã đoạn đọc) và chữ của hai nhãn.
  - Tự thử với hai hình cũ (chép chuỗi SVG hiện nay vào bước) và một hình cố ý vẽ sai, để chắc bước vẫn bắt được.
  - Hình sau này có `<tspan>`, `<g>`, `transform` thì đổi toạ độ theo `getCTM()` hoặc báo là chưa đo được, không bỏ qua lặng lẽ.
- **CLAUDE.md:** ghi bước mới ở mục “Chạy và kiểm tra”, và ở bước 4 của “Thêm đề có sẵn” (hình mới của mọi môn được đo chữ đè khi chạy `tests/e2e.js`), để phiên làm đề sau biết.

**Xong khi:**
- Bước mới chạy trên `main` trước khi sửa thì báo đúng hai hình (ghi kết quả trong Pull Request); sau khi sửa không báo gì; phần tự thử vẫn bắt được hình cố ý vẽ sai.
- `node tests/e2e.js` in `E2E OK`; `node tests/kiem-tra-de.js` in `DE OK`.
- `node tests/lichsu-diali12-gk2.js` và `node tests/toan9-ck2.js` in `MATH OK`; sửa bộ đọc chung thì chạy cả `tests/lichsu-diali12-ck1.js`, `tests/lichsu-diali12-ck2.js`.
- Ảnh trước, sau của hai hình (360px, sáng và tối) chép sang `docs/hinh-9v/`.
- Pull Request ghi các lệnh đã chạy và kết quả.

### Phiên 9w

**L49 · CSDL thử của `run.sh` mã hoá UTF8 như Supabase.** Chỉ sửa `tests/supabase/run.sh`, `tests/supabase/rls-test.sql`, `tests/kiem-tra-de.js`, CLAUDE.md và tài liệu. Không sửa `supabase/` (schema, file cập nhật, `banks-to-sql.js`), file đề, `js/`.
- **`run.sh`:** lệnh `initdb` thêm `-E UTF8 --locale=C`. CSDL thử mã hoá UTF8 như Supabase, nên `char_length` đếm kí tự. Locale C có ở mọi máy, nên kết quả không phụ thuộc locale của máy chạy. Thêm một dòng chú thích lí do.
- **`rls-test.sql`:**
  - Đầu phần kiểm tra: `current_setting('server_encoding') = 'UTF8'` (“CSDL thử mã hoá UTF8 như Supabase”). Lần sau CSDL sai mã hoá thì báo rõ, không thành lỗi khó hiểu ở bước khác.
  - Cạnh kiểm tra “owner đăng, thêm, xóa đề”: chủ app thêm đề có ghi chú 2 000 kí tự có dấu (ví dụ `repeat('ệ', 2000)`, 6 000 byte) thì được, 2 001 kí tự thì bị chặn. Xóa đề thử ngay sau đó, để số đề ở các kiểm tra sau không đổi.
- **`kiem-tra-de.js`:**
  - Mỗi đề không dài quá giới hạn cột của `paid_banks`: tên 200 kí tự, môn 60 (trong danh mục), ghi chú 2 000 (trong file câu hỏi). Đếm theo kí tự như `char_length` của CSDL UTF8 (`[...s].length`), không theo byte.
  - Ghi ba số trong một hằng, chú thích trỏ về bảng `paid_banks` của `supabase/schema.sql` (đổi giới hạn ở schema thì sửa cả hằng).
  - Tự thử: đề giả có ghi chú 2 001 kí tự thì báo lỗi; 2 000 kí tự có dấu (quá 2 000 byte) thì không.
  - Phiên làm đề chạy script này, nên ghi chú quá dài lộ ra ngay lúc làm đề, không phải chờ `run.sh`.
- **CLAUDE.md**, mục “Chạy và kiểm tra”: đoạn về `run.sh` ghi CSDL thử mã hoá UTF8 như Supabase; đoạn liệt kê điều `kiem-tra-de.js` kiểm tra thêm “tên, môn, ghi chú không dài quá giới hạn cột của bảng `paid_banks`”.

**Xong khi:**
- `sh tests/supabase/run.sh` in `RLS OK` (221 kiểm tra cũ cộng các kiểm tra mới), cả khi chạy thường (locale POSIX của máy phiên) và khi chạy với `LC_ALL=C.UTF-8`.
- Tạm bỏ `-E UTF8 --locale=C` khỏi `run.sh` (không commit) rồi chạy thường trên máy locale POSIX thì `run.sh` không in `RLS OK`.
- `node tests/kiem-tra-de.js` in `DE OK`; phần tự thử bắt được ghi chú 2 001 kí tự.
- Pull Request ghi các lệnh đã chạy và kết quả.

### Phiên 9x

**L50 · Nhãn khối xếp tăng dần.** Chỉ sửa `js/app.js`, `tests/e2e.js`, tài liệu. Không đổi dữ liệu đã lưu (thứ tự `grades` trong kho, `Store._mergeSeedEvents` giữ nguyên).
- `gradesTxt`: xếp các khối tăng dần trước khi nối chữ (cả nhánh dự phòng khi kì thi không có khối nào đang hiện).
- Rà các chỗ khác ghi danh sách khối từ `grades` của kì thi (chữ “Lớp …” trên thẻ, chi tiết kì thi, danh sách kì thi của quản trị, nút “Thêm vào lịch · Lớp 6” của `icsGrades`, tab khối): cùng đi qua `gradesTxt` hoặc cũng xếp tăng dần.
- `tests/e2e.js`, bước “default calendar reaches old data”: bỏ `gradesAre` (Phiên RS5), so lại đúng chữ: `cal.ui.kg === "Khai giảng năm học 2026–2027 · Lớp " + ON.join(", ")`, `cal.ui.tet` với `ON.filter((g) => g !== 6).join(", ")`, `cal.ui.detail.endsWith("· Lớp " + ON.join(", "))`. Máy có lịch cũ vẫn có `grades` không tăng dần (`cal.first.kg` giữ nguyên), nên bước này kiểm tra được bản sửa.

**Xong khi:**
- `node tests/e2e.js` in `E2E OK`, bước đó so đúng chữ như trên.
- `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.
- Pull Request ghi các lệnh đã chạy và kết quả.

### Phiên 9y

**L51 · Phần tô đạt 3:1.** Chỉ sửa `data/banks/`, `tests/`, tài liệu. Không sửa `js/`, `css/`, `modules/`; không đổi chữ câu hỏi, lựa chọn (`Quiz.key` giữ nguyên).
- **Tìm hình có phần tô:** script tạm đọc mọi hình của đề có sẵn (`tests/nap-de.js`), tìm hình có từ hai hình con cùng loại, cùng cỡ (ô `rect` cùng `width`, `height`; hình quạt cùng tâm, cùng bán kính; đoạn cùng độ dài…) mà có cái tô `acc-soft`, có cái không tô (không có `fill`, hoặc `none`, `surface`, `bg`). Xem tay từng hình, bỏ hình mà phần tô không phải dữ kiện. Câu có đáp án dựa vào số phần tô (phân số, tỉ số, phần trăm…) phải nằm trong danh sách.
- **Đổi phần tô** của các hình đó thành `fill="acc"` `fill-opacity="0.6"`; giữ nét `ink`, toạ độ, số ô, chữ trong hình. Pull Request ghi danh sách (mã đề, số câu hay câu riêng N, số phần tô và không tô).
- **`tests/kiem-tra-de.js`:** báo lỗi khi một hình có các hình con cùng loại, cùng cỡ mà có cái tô màu tương phản dưới 3:1 với nền (tính từ token của `css/app.css` ở cả sáng và tối, có tính `fill-opacity`), có cái không tô. Kèm tự thử: hình cũ của `toan5-ck1-ngau-nhien` câu riêng 3 phải bị báo, hình đã sửa thì không.
- **`tests/e2e.js`:** trong bước “figures: no overlapping labels (L48)” hay một bước mới, đo màu đã vẽ của phần tô, phần không tô và nét kẻ ở ba hình mẫu (lớp 4, 5, 6), 360px, sáng và tối (màu tính theo `fill-opacity` trên nền của ô hình): tương phản từ 3:1 trở lên. Chụp ba hình trước, sau, chép sang `docs/hinh-9y/`.
- **Tài liệu:** quy tắc “phần tô của hình chia phần dùng `fill="acc"` `fill-opacity="0.6"`, không dùng `acc-soft`” ghi vào câu “Hình trong dữ liệu…” của CLAUDE.md và mục 3.2 của docs/KE-HOACH-NOI-DUNG.md; sửa script môn thì ghi ở mục 3 của tests/README.md.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`; phần tự thử bắt được hình cũ.
- `node tests/chay-mon.js` in OK mọi script (script môn có thể đọc màu của hình).
- `node tests/e2e.js` in `E2E OK`, có phần đo tương phản.
- Pull Request ghi danh sách hình đã đổi, ảnh trước, sau.

### Phiên 9z

Chỉ sửa `data/banks/`, `tests/`, tài liệu. Không sửa `js/`, `css/`, `modules/`. Tính lại bằng code mọi đáp án có đổi.

**L52 · Toán 5 cuối năm viết km/h, m/s như sách.**
- Trong mọi câu của `toan5-ck2-de1`, `-de2`, `-ngau-nhien` (đề bài, lựa chọn, đáp án, đơn vị in sau chỗ trống, lời giải, chữ trong hình): “km/giờ” → “km/h”, “m/giây” → “m/s”. Câu dùng “m/phút” (sách không dùng): đổi số liệu sang m/s hay km/h (ví dụ 60 m/phút = 1 m/s, 250 m/phút = 15 km/h), tính lại đáp án; số không đẹp thì đổi số liệu của câu, giữ ý hỏi, chủ đề, mức.
- `tests/toan5-ck2.js`: luật “không km/h, m/s” đổi thành cấm “km/giờ”, “m/giây”, “m/phút”; phần tính lại đáp án theo đơn vị mới.
- Đổi chữ câu hỏi làm `Quiz.key` đổi: ghi trong Pull Request.

**L53 · Thang chấm câu viết không nói ra đáp án ý đúng/sai.**
- `van12-tn-de1` câu 7, `van12-tn-de2` câu 7 (và câu 8 nếu cũng vậy): viết lại thang chấm (`rubric`) và gợi ý (`x`) cho chung hơn: nêu khía cạnh cần phân tích (cách ông ngoại dạy cháu, cách người viết lập luận…), không nêu chi tiết là đáp án một ý đúng/sai của đề. Giữ `pt`, số ý chấm, điểm từng ý, chữ đề bài.
- `tests/van12-tn.js`: kiểm tra thêm mỗi ý của câu đúng/sai 4 ý không có chuỗi 4 từ chung với thang chấm, gợi ý của câu tự luận cùng đề (bỏ qua tên nhân vật, tên văn bản); kèm tự thử với chữ cũ của Đề 1 câu 7.

**Chỉnh thêm (PO chốt cùng ngày, không phải lỗi):**
- `toan9-vao10-de5` câu 11 (Bài 5b, chi phí lát mặt lối đi): thang chấm nhận cả 6 409 000 đồng (giữ 8,16π đến bước cuối) và 6 410 000 đồng (dùng diện tích đã làm tròn 25,64 m² ở câu a); ghi rõ ở ý chấm cuối. Gợi ý `x` đã nhắc hai cách.
- `toan12-tn-de10` câu 21 (khối gỗ hình nêm, trả lời ngắn): thêm hình (`svg`) khối trụ, mặt phẳng cắt đi qua một đường kính của đáy, nghiêng 45° với đáy; phần nêm tô theo quy tắc của L51. Hình qua `Quiz.svg` không bị bỏ gì, chữ không đè (bước L48 của `tests/e2e.js`). Không đổi chữ câu hỏi, đáp án.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`.
- `node tests/toan5-ck2.js`, `node tests/van12-tn.js`, `node tests/toan9-vao10.js`, `node tests/toan12-tn.js` in OK; `node tests/chay-mon.js` in OK.
- `node tests/e2e.js` in `E2E OK`.
- Pull Request ghi các câu đã đổi (chữ cũ → chữ mới), đáp án tính lại, các lệnh đã chạy và kết quả.

### Phiên 9aa

**L54 · IOE là phần tự chọn.** Sửa `js/app.js` (và `css/app.css` nếu cần), `tests/e2e.js`, `tests/supabase/cloud-e2e.js` khi bước cũ đọc chữ đã đổi, tài liệu. Không đổi dữ liệu (lịch mặc định, `modules` của `gk1-l6`, `ck1-l6`, `ck1-l4`, `data/modules.js`), `modules/`, cách lưu.
- `practiceEvent`, `nextEvent`: bỏ kì `kind: "ioe"`. Thẻ Hôm nay, mục tiêu huy hiệu (`badgePanel`), thẻ của con, “Kì thi tiếp theo” của trang quản trị, gợi ý tuần, tin nhắn báo cáo theo kì thường gần nhất. Khối không còn kì thường nào có bài ôn: như nay (mọi bài ôn của khối), bài ôn IOE vẫn không là bài chính.
- `todayPick`: không lấy `it.ioe`. Bài ôn IOE không bao giờ là bài chính hay bài “Làm thêm”.
- Kì thường có gắn bài ôn IOE: `practiceCount` (đầu nhóm “N bài ôn”), `progressOf` (tiến độ, huy hiệu “Hết bài ôn”), `examSubjects` (môn chưa ôn), `weekTips` (“Bài ôn chưa làm”) không tính bài ôn IOE. Bài ôn IOE vẫn liệt kê cuối nhóm như nay (`examItems`), có chữ “Tự chọn” (dòng mô tả hay nhãn `tag ioe`).
- Kì IOE: tiến độ, huy hiệu của chính kì đó giữ như nay (con thi IOE vẫn thấy mình đã ôn đến đâu); chi tiết kì thi, Lịch thi giữ như nay.
- `practiceGroups` (tab Bài ôn, “Bài ôn của <tên>”): nhóm kì IOE đứng sau mọi nhóm khác, kể cả “Bài ôn khác”; luôn thu gọn, trừ khi là nhóm duy nhất hoặc được mở bằng `?ki=<mã kì IOE>`; dòng tóm tắt có chữ “Tự chọn”. Nhóm mở sẵn là kì thường gần nhất.
- Quy tắc đã ghi ở CLAUDE.md (mục “Con biết mình đã ôn đến đâu”, PO ghi ngày 27/11/2026); tên hàm khác thì sửa câu đó. Chi tiết ghi vào mục 9.7, 9.15 của docs/TINH-NANG.md (viết lại câu “ở kì IOE mọi bài ôn là bài ôn thường…” của 9.7).

**Xong khi:**
- Bước mới của `tests/e2e.js` (“IOE is optional, never today's pick (L54)”), bản lưu trên máy, 360 × 740 sáng và tối, con lớp 4 và lớp 6 mới tạo:
  - 27/11/2026 9:00: `#today` không có chữ “IOE”, có “Kiểm tra cuối học kì I”; mục tiêu huy hiệu là “Hết bài ôn · Kiểm tra cuối học kì I”; tab Bài ôn: nhóm mở sẵn là cuối kì I, các nhóm IOE đứng cuối, thu gọn, có chữ “Tự chọn”; đầu nhóm cuối kì I ghi “13 bài ôn” (lớp 4), “16 bài ôn” (lớp 6).
  - 20/1/2027 9:00: `#today` là Kiểm tra giữa học kì II; “Kì thi tiếp theo · Lớp 4” ở trang quản trị là giữa kì II; báo cáo tuần và `#rpMsgText` của con lớp 4 không có chữ “IOE”.
  - Giả lập kết quả cho mọi đề cố định của `ck1-l4`, không làm `ioe-4` (ngày 27/11/2026): nhóm cuối kì I đã làm hết (13/13), có huy hiệu “Hết bài ôn · Kiểm tra cuối học kì I”, bài chính của Hôm nay không phải bài ôn IOE.
  - `audit` các màn của bước.
- Sửa các bước cũ đọc thứ tự nhóm, số bài ôn, bài chính có IOE (tìm “IOE”, `ioe-4`, `ioe-6` trong `tests/e2e.js`, `tests/supabase/cloud-e2e.js`).
- `node tests/e2e.js` in `E2E OK`; `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`.
- Pull Request ghi các lệnh đã chạy và kết quả; bước mới ghi vào mục 4 của tests/README.md.

### Phiên 9ab

**L55 · Công cụ không bỏ câu riêng của đề ngẫu nhiên.** Chỉ sửa `tests/so-bo-cham.js` và tài liệu. Không sửa `supabase/` (cả `banks-to-sql.js`: Phiên B2 làm lại script này), `js/`, file đề, `tests/nap-de.js`.
- **`tests/so-bo-cham.js`:**
  - Lấy câu điền của đề cố định và câu điền riêng của đề ngẫu nhiên (`!b.pool || q.src === b.id`, như `tests/de-chung.js`). Sửa chú thích ở đầu file và ở dòng lọc.
  - Dòng đầu in thêm số câu riêng, ví dụ “Số câu điền khuyết: 555 (trong đó 162 câu riêng của đề ngẫu nhiên, 19 câu chữ kiểu quản trị viên nhập)”.
  - Tự kiểm: nạp lại `data/banks/index.js` và các file câu hỏi trong một `vm` riêng (như đầu hàm `napDe` của `tests/nap-de.js`), đếm câu `type: "fill"` trong mọi mục của `window.ONTAP_SEED_QUESTIONS`. Số này phải bằng số câu của đề có sẵn script đã so; khác thì in lỗi, thoát mã 1. Lần sau có cách ghi đề mới, script không lặng lẽ bỏ sót.
  - Giữ bản mặc định `c66061e`: tính cả câu riêng, QC đã thử ra 0 chỗ khác (nhóm X).
- **Lời giao việc Phiên B2** (mục 4 của docs/KE-HOACH-PHAT-TRIEN-ONUP.md), thêm một ý:
  - Đề ngẫu nhiên có câu riêng, chỉ ghi ở file câu hỏi: 3 620 câu ở 92 đề ngày 4/12/2026; phiên BS, nhiều phiên N chỉ thêm câu riêng.
  - `supabase/banks-to-sql.js` hiện bỏ mọi đề ngẫu nhiên; chú thích “app tự gộp từ các đề cố định” đã cũ từ Phiên N1.
  - B2 đưa cả câu riêng lên máy chủ, ví dụ mỗi đề ngẫu nhiên có câu riêng là một dòng `paid_banks` chỉ chứa câu riêng, app gộp với các đề trong `from` như `Store.loadBank`.
  - Kiểm tra SQL sinh ra đếm đủ mọi câu của `data/banks/` (đề cố định và câu riêng), trừ đề thử còn để ở `data/`.
- **docs/THIET-KE-TAI-KHOAN.md**, mục 5, câu về `paid_banks`: ghi đúng phạm vi hiện nay (chỉ đề cố định; câu riêng của đề ngẫu nhiên chưa có, B2 làm).

**Xong khi:**
- `node tests/so-bo-cham.js`: số câu của đề có sẵn bằng số câu điền `node tests/kiem-tra-de.js` in (536 ngày 4/12/2026, tăng khi có đề mới); ba dòng cuối là 0.
- Tạm đổi bộ lọc về `filter(b=>!b.pool)` (không commit): phần tự kiểm báo lỗi, thoát mã 1.
- `node tests/e2e.js` in `E2E OK` (bắt buộc trước mỗi Pull Request).
- Lời giao việc B2 có ý về câu riêng; mục 5 của docs/THIET-KE-TAI-KHOAN.md ghi đúng phạm vi.
- Pull Request ghi các lệnh đã chạy và kết quả.

### Phiên 9ac

Chỉ sửa `note` và hai `svg` trong `data/banks/`, `tests/`, tài liệu. Lượt tự chạy ngày 25/12/2026 làm ở PR #544.

**L56 · Lời dặn.** Lúc làm có 859 đề có lời dặn; kiểm tra mới báo 637 lời dặn: “Có lời giải từng câu.” 344, “Every question has an explanation.” 72, số câu từng mức 259, “cấu trúc đề” 192, “ma trận” 55, chữ dặn người làm đề 47, dài hơn ba câu 541 (một lời dặn có thể phạm nhiều điều).
- Viết lại 675 lời dặn theo ý “Lời dặn” ở Quy định chung: 637 lời dặn trên và 38 lời dặn cùng kì, cùng môn cho thống nhất. Tổng chữ của mọi lời dặn từ 394 000 còn 239 000 kí tự. Không sửa câu hỏi, chủ đề, mã, tên đề.
- `soatLoiDan` ở `tests/de-chung.js` báo lỗi thuật ngữ, chữ dặn người làm đề, câu thừa, số câu từng mức; thêm một điều ngoài lời giao việc: dài hơn ba câu (đúng ý “một đến ba câu”). `tests/kiem-tra-de.js` xét mọi đề, có phép tự thử; `tests/soat-nhap.js` xét đề nháp.
- 82 script của môn so nguyên văn lời dặn cũ: sửa theo, giữ các phép kiểm tra phạm vi, câu nhắc trường kiểm tra khác, câu về đề chung của Sở, các phần của đề thi thử.

**L57 · Hai hình.** Chữ câu hỏi, ô, lựa chọn giữ nguyên.
- `khtn6-ck2-de1` câu 18: nửa sáng `sun`; nửa tối nền `line`, thêm gạch chéo `muted`. Không màu nào của hình đạt 3:1 với `sun` ở cả hai giao diện (sáng, tối: `line` 1,47 và 7,67; `muted` 3,06 và 1,50; `ink` 8,20 và 1,39), nên ở giao diện sáng nét gạch khác nửa sáng 3,06:1, ở giao diện tối nền khác 7,67:1; gạch chéo còn cho biết nửa tối mà không cần màu.
- `congnghe9-ck1-de1` câu 8: ba phần đổi từ ba màu nhạt sang nền trắng, `acc` với `fill-opacity="0.6"`, `ink`; hai phần bất kì khác nhau từ 3,3:1 ở cả hai giao diện. Mỗi ô và chú giải thêm kí hiệu ●, ▲, ■.

### Phiên 9ad

**L58 · Tin học, Công nghệ lớp 4, 5 thành hai môn.** Chỉ chia lại câu đã có. Không viết câu mới; không sửa chữ câu hỏi, lựa chọn, đáp án, lời giải, hình, `lv`; giữ thứ tự câu. Sửa `data/banks/`, `data/calendar-2026-2027.js`, hai hằng `RETIRED_SEED_BANKS` (js/store.js, js/store-supabase.js), hàm `topicSrc` (js/app.js), `tests/`, tài liệu. Không sửa `modules/`, `sw.js`, cách lưu, kết quả đã lưu.
- **Đề mới** (24 mục danh mục thay 12 mục `tincn`):
  - Đề cố định `tincn<k>-<kì>-de<N>` (k là 4, 5; kì là ck1, ck2; N là 1, 2) thành hai đề: `tin<k>-<kì>-de<N>` là câu 1–13 của đề cũ (n 13), `congnghe<k>-<kì>-de<N>` là câu 14–25 (n 12). Tên “Tin học 4 · Cuối kì I · Đề 1”, “Công nghệ 5 · Cuối năm · Đề 2”…; môn “Tin học”, “Công nghệ” như lớp 6–12; 20 phút (đề cũ 25 câu 35 phút); file `data/banks/4-tin.js`, `4-congnghe.js`, `5-tin.js`, `5-congnghe.js`.
  - Đề ngẫu nhiên `tincn<k>-<kì>-ngau-nhien` thành `tin<k>-<kì>-ngau-nhien` (n 13) và `congnghe<k>-<kì>-ngau-nhien` (n 12), 20 phút: `from` là hai đề cố định mới cùng môn; `matrix` là các ô chủ đề của môn đó trong ma trận cũ (tổng đã là 13, 12); câu riêng chia theo môn.
  - Chủ đề bỏ tiền tố “Tin học · ”, “Công nghệ · ” (“Tin học · Bài trình chiếu” thành “Bài trình chiếu”). Viết lại khối `window.ONTAP_SEED_TOPICS` bằng `node tests/ghep-de.js --chu-de`.
  - Lời dặn (`note`) mới cho từng đề theo ý “Lời dặn” ở Quy định chung (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)): một đến ba câu về phạm vi của môn đó. Chú thích trước các mục ở danh mục viết lại cho từng môn.
- **Bỏ mã cũ:** 12 mã `tincn4-*`, `tincn5-*` vào `RETIRED_SEED_BANKS` của js/store.js và js/store-supabase.js (hai danh sách giống nhau); xóa `data/banks/4-tincn.js`, `5-tincn.js`. Chú thích “Mã môn” ở đầu `data/banks/index.js` ghi `tincn` đã bỏ (lớp 4, 5 dùng `tin`, `congnghe`), không dùng lại.
- **Lịch mặc định:** `MON_TH_CK` có “Tin học”, “Công nghệ” thay “Tin học và Công nghệ”. `banks` của `ck1-l4`, `ck1-l5`, `ck2-l4`, `ck2-l5` thay 12 mã cũ bằng 24 mã mới. Phạm vi viết “Tin học: Bài 1–9. Công nghệ: Bài 1–6.” thay “Tin học và Công nghệ: Tin học Bài 1–9, Công nghệ Bài 1–6” (giữ số bài; cuối năm cũng vậy). Máy đã có dữ liệu: đề mới tự gắn (`linkSeedBanks`), mã cũ tự gỡ (`dropRetiredBanks`). Ô Môn thi, Phạm vi đã chép về máy giữ chữ cũ (tên chính thức của môn ở tiểu học vẫn là “Tin học và Công nghệ”); không sửa `mergeSeedEvents` để đổi chữ này.
- **Dữ liệu cũ dùng tiếp được:**
  - Kết quả của mã cũ vẫn hiện ở Kết quả, báo cáo tuần với tên đã lưu (`label`) và môn cũ. Không sửa kết quả đã lưu (cả bản đám mây).
  - Lượt dở của đề cũ, chủ đề cũ không lên Hôm nay, tab Bài ôn. `resumePick` đã bỏ qua lượt của đề, chủ đề không còn: thử lại bằng bước mới.
  - “Chủ đề hay sai” từ kết quả “Ôn chủ đề” cũ (`chu-de:4:tincn:…`, `chu-de:5:tincn:…`) không dẫn tới trang “Không tìm thấy”: `topicSrc` chỉ trả khối, mã môn khi khối đó còn đề có sẵn của mã môn đó. Không còn thì chủ đề hiện không có link, như chủ đề của đề tự soạn.
  - Không chuyển “đã làm”, “đã ôn” của mã cũ sang đề, chủ đề mới (PO chấp nhận). Tiến độ, huy hiệu “Hết bài ôn” của kì cuối kì I, cuối năm lớp 4, 5 tính theo đề mới.
- **Kiểm thử:**
  - Script của môn: `tests/tincn4-ck2.js`, `tincn5-ck1.js`, `tincn5-ck2.js` đổi tên thành `tests/tin-congnghe4-ck2.js`, `tin-congnghe5-ck1.js`, `tin-congnghe5-ck2.js` (như `tests/tin-congnghe9-ck1.js`) và kiểm các đề mới; thêm `tests/tin-congnghe4-ck1.js` (kho này chưa có script). Sửa mọi chỗ nhắc tên cũ (`grep -rn tincn tests/`), ví dụ chú thích “ngưỡng như tests/tincn4-ck2.js” ở các script khác, dòng lọc `/^tincn/` của `tests/tin-congnghe9-ck1.js`.
  - `tests/kiem-tra-de.js`: khóa của `TO_DA_XEM` theo mã và số câu mới (câu 19 của `tincn5-ck1-de1` là câu 6 của `congnghe5-ck1-de1`; câu 16 của `tincn5-ck2-de1` là câu 3 của `congnghe5-ck2-de1`).
  - `tests/e2e.js`: bước 9e (L22) đọc hai hàng “Tin học”, “Công nghệ” của nhóm `ck1-l4`, mỗi hàng “Đề 1, Đề 2, Đề trộn”; L25 “13 đề” thành “15 đề” (đề ngẫu nhiên 6 thành 7); `SUBJ4`; các bước khác đếm đề, môn của kì cuối kì I, cuối năm lớp 4, 5 (tìm “Tin học và Công nghệ”, `tincn`, “13 đề”, “13/13”). `tests/supabase/cloud-e2e.js`: `S4`.
  - Bước mới “Tin học and Công nghệ are two subjects in grades 4, 5 (L58)” của `tests/e2e.js` (xem “Xong khi”).
- **Tài liệu:** [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) mục 1 (bảng kho: lớp 4, 5 cuối kì I, cuối năm có 7 môn; câu “Môn: lớp 4, 5 …”; câu “Môn và kì kiểm tra …”), mục 2 (dòng Tiểu học: “Tin học 2 · Công nghệ 2”, đề 12–13 câu), đoạn “Chung của các phiên lớp 5” ở mục 7 (mã môn `tin`, `congnghe`); [TINH-NANG.md](TINH-NANG.md) (môn thi của lớp 4, 5; thứ tự môn lớp 4 ở “Danh sách đề”; chi tiết vào mục 9.2); mục 3, mục 4 của tests/README.md.

**Xong khi:**
- `node tests/kiem-tra-de.js` in `DE OK`: có 24 đề mới, không còn mục `tincn`, số câu cả kho không đổi.
- Một lệnh so câu, ghi vào Pull Request: mọi câu của 12 đề cũ (`git show <commit trước phiên>:data/banks/4-tincn.js`, `5-tincn.js`) có ở đúng một đề mới cùng môn, cùng `Quiz.key`, cùng thứ tự; đề mới không có câu nào khác.
- `node tests/chay-mon.js` in OK cho mọi script.
- Bước mới của `tests/e2e.js`, bản lưu trên máy, 360 × 740 sáng và tối:
  - Con lớp 4 mới tạo: tab Bài ôn, nhóm cuối kì I. Bên “Làm đề như thi” có hai hàng “Tin học”, “Công nghệ”, mỗi hàng “Đề 1, Đề 2, Đề trộn”. Bên “Ôn theo chủ đề” có hai môn, chủ đề không có tiền tố. Trang không còn chữ “Tin học và Công nghệ”. Màn mở đề `tin4-ck1-de1` ghi 13 câu, làm như thi 20 phút. Mở một chủ đề Công nghệ (`#/chu-de/4/congnghe/…?cach=on-luyen`) thì vào câu 1.
  - Dữ liệu cũ giả lập (máy cài trước Phiên 9ad): `ck1-l4` còn `tincn4-ck1-de1`, chưa có mã mới; có kết quả `tincn4-ck1-de1` và kết quả “Ôn chủ đề” `chu-de:4:tincn:Tin học · Bài trình chiếu`, cả hai có `wrongTopics`; có lượt dở (`ontap_resume_v1`) của `tincn4-ck2-de1` và của một chủ đề `chu-de:4:tincn:…`. Tải lại thì không có lỗi JavaScript; `ck1-l4` không còn mã `tincn`, có đủ 6 mã mới của cuối kì I; Kết quả có hai kết quả cũ; Hôm nay, tab Bài ôn không có link tới `#/quiz/tincn…`, `#/chu-de/4/tincn/…`; `#weakTopics` không có link tới `/tincn/`.
  - `audit` các màn của bước.
- `node tests/e2e.js` in `E2E OK`; `node tests/supabase/store-test.mjs` in `SUPABASE STORE OK`; `node tests/supabase/admin-test.mjs` in `ADMIN OK`; `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`; máy có PostgreSQL thì `sh tests/supabase/run.sh` in `RLS OK` (không có thì ghi trong Pull Request).
- Pull Request ghi các lệnh đã chạy và kết quả. “Chỗ chủ app nên xem”: máy đã có dữ liệu giữ chữ “Tin học và Công nghệ” ở ô Môn thi, Phạm vi của kì; kết quả cũ hiện môn cũ; tiến độ, huy hiệu của kì tính lại theo đề mới.

### Phiên 9ae

**L59 · Chủ đề “Toán thực tế, suy luận” cho Toán 6 cuối kì I.** Thêm 30 câu riêng vào cuối `questions` của `toan6-ck1-ngau-nhien` (`data/banks/6-toan.js`), mọi câu có `topic: "Toán thực tế, suy luận"`. Làm theo đoạn chung của nhóm “Bổ sung câu cho chủ đề ít câu: đã xong 4/12/2026” (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): cách thêm bằng `node tests/ghep-de.js --xuat`, nháp, `soat-nhap.js`; nội dung; script; danh mục chủ đề), trừ chỗ đổi ma trận dưới đây. Chỉ sửa `data/banks/6-toan.js`, `data/banks/index.js` (ma trận và chú thích của đề trộn; khối `ONTAP_SEED_TOPICS` do `ghep-de.js` ghi), `tests/`, tài liệu. Không sửa đề cố định, câu riêng cũ, chữ chủ đề cũ, mã đề, tên đề, `n` (25), số phút (45), `from`, lịch thi, `js/`, `css/`, `modules/`.
- **Phạm vi:** kiến thức học kì I của Toán 6 (Kết nối tri thức, tập một, Chương I–V, Bài 1–22; OnUp-Book `lop-6/toan-6-tap-1`): số tự nhiên và các phép tính, lũy thừa, thứ tự thực hiện phép tính, phép chia có dư; dấu hiệu chia hết, số nguyên tố; ước chung, bội chung, ƯCLN, BCNN; số nguyên (cộng, trừ, nhân, chia, quy tắc dấu ngoặc); chu vi, diện tích hình vuông, hình chữ nhật, hình thoi, hình bình hành, hình thang cân, tam giác đều, lục giác đều. Không dùng phân số, số thập phân, tỉ số phần trăm (học kì II). Đáp số là số tự nhiên hoặc số nguyên.
- **Mức:** Hiểu là bài hai bước trong bối cảnh quen; Vận dụng là bài từ ba bước, suy ngược (biết phần chênh lệch, tìm tổng) hoặc phải chọn cách giải. Không câu Biết, vì ô Biết của chủ đề trong ma trận là 0.
- **Sáu dạng, 30 câu** (15 Hiểu, 15 Vận dụng):
  - Chia đều, góp tiền khi số người thay đổi (như câu mẫu): 6 câu (2 Hiểu, 4 Vận dụng).
  - Tính tiền nhiều bước, chọn cách mua có lợi (mua theo lốc, theo gói, “mua 3 tặng 1”, tiền thừa): 5 câu (3, 2).
  - ƯCLN, BCNN trong đời sống (chia quà đều được nhiều phần nhất, xếp hàng thừa thiếu, hai việc lặp lại trùng ngày, cắt tấm bìa thành ô vuông lớn nhất): 6 câu (3, 3).
  - Số nguyên trong đời sống (nhiệt độ lên xuống, độ cao so với mực nước biển, lãi lỗ, thang máy có tầng hầm, điểm cộng trừ của trò chơi): 4 câu (2, 2).
  - Chu vi, diện tích trong đời sống (rào vườn chừa cổng, lát nền bằng gạch, trồng cây quanh vườn, sơn tường trừ cửa): 5 câu (3, 2).
  - Suy luận (trồng cây cách đều, đánh số trang sách, thứ trong tuần sau nhiều ngày, quy luật của dãy): 4 câu (2, 2).
- **Câu mẫu của chủ app** (đưa vào, mức Vận dụng): “Lớp 6A có 45 bạn dự định đi dã ngoại, chi phí chia đều cho mọi bạn. Đến ngày đi, 5 bạn bị ốm không tham gia được nên mỗi bạn đi phải đóng thêm 30 000 đồng, tổng chi phí không đổi. Hỏi tổng chi phí của buổi dã ngoại là bao nhiêu đồng?” Đáp số 10 800 000 đồng. Lời giải: có 45 − 5 = 40 bạn đi; phần tiền của 5 bạn vắng do 40 bạn góp thêm: 40 × 30 000 = 1 200 000 đồng; mỗi phần là 1 200 000 : 5 = 240 000 đồng; tổng chi phí là 45 × 240 000 = 10 800 000 đồng. Các câu cùng dạng đổi bối cảnh, số liệu và chiều suy luận (tìm số người, tìm phần mỗi người, có thêm người tham gia thì mỗi người đóng ít đi).
- **Dạng câu:** ít nhất 15 câu trả lời bằng số (`num`); tiền ghi `unit: "đồng"` hoặc hỏi theo nghìn đồng, đáp số không quá 8 chữ số (con gõ “10 800 000” hay “10800000” đều được chấm đúng). Còn lại trắc nghiệm (`mc`), lựa chọn sai lấy từ lỗi hay gặp (câu mẫu: 1 200 000 là chỉ phần của 5 bạn vắng, 270 000 là số tiền mỗi bạn đi đóng, 1 350 000 là 45 × 30 000); nhiều nhất 4 câu đúng/sai 4 ý (`tf4`), bốn ý về cùng một tình huống. Không câu tự luận (lượt “Ôn chủ đề” chỉ lấy câu chấm tự động), không câu điền có đáp số âm (CLAUDE.md, “Nội dung câu hỏi”). Số ngăn hàng nghìn bằng khoảng trắng (“30 000”).
- **Viết câu:** tự soạn, không chép sách hay đề có bản quyền; bối cảnh gần với con 11–12 tuổi (lớp học, nhà, chợ, siêu thị, thể thao, dã ngoại), số liệu tự đặt, hợp lí với giá năm 2026; không dùng số liệu thống kê thật, tên đơn vị hành chính, tên hãng. Đề nêu rõ điều cần tìm và đơn vị, không lộ đáp số. Lời giải (`x`) viết từng bước ngắn như câu mẫu. Mọi đáp số tính lại bằng code.
- **Ma trận của `toan6-ck1-ngau-nhien`** (ngoại lệ của ý “Không đổi” ở đoạn chung): thêm `"Toán thực tế, suy luận": [0, 1, 1]` ở cuối `matrix`; “Hình phẳng” `[2, 0, 0]` thành `[1, 0, 0]`; “Tính chia hết, số nguyên tố” `[1, 1, 1]` thành `[1, 0, 1]` (ô Hiểu của chủ đề này không có câu riêng nên không sinh dòng nhắc). `n` vẫn 25, ma trận 9 – 8 – 8; mỗi đề trộn có 2 câu thực tế. Sửa chú thích trước mục đề trộn ở `data/banks/index.js` cho khớp. Lời dặn của đề trộn viết lại theo ý “Lời dặn” ở Quy định chung (bỏ câu đếm số câu từng mức và “Có lời giải từng câu.”), có nhắc bài toán thực tế.
- **Script:** `tests/toan6-ck1.js` thêm phần kiểm tra 30 câu mới như câu riêng cũ (bảng số liệu từng câu, tính lại đáp số, lựa chọn sai khác đáp số); sửa số câu ghi cứng (58 câu riêng thành 88) và phần kiểm tra ma trận nếu có. Bước nào của `tests/e2e.js` ghi cứng ma trận, số câu riêng hay số chủ đề của kì cuối kì I lớp 6 thì sửa (bước K3 tính từ dữ liệu).

**Xong khi:**
- `node tests/xem-chu-de.js 6-toan.js` có “Toán thực tế, suy luận” với 30 câu chấm tự động, kì ck1.
- `node tests/kiem-tra-de.js` in `DE OK`, không có dòng “Nhắc:” về `toan6-ck1-ngau-nhien`; `node tests/toan6-ck1.js` in OK; nháp hết Lỗi ở `node tests/soat-nhap.js` (cả mục “Kho khác”); `node tests/chay-mon.js` không có script lỗi.
- `node tests/e2e.js` in `E2E OK`.
- Pull Request (tiêu đề “Phiên 9ae: …”) ghi bảng 30 câu theo dạng × mức, ba câu ví dụ kèm lời giải, ảnh 360px dòng chủ đề mới ở tab Bài ôn của con lớp 6 và một câu của lượt “Ôn chủ đề”.

### Phiên 9af

Sáu lỗi của đợt chạy thử 22/12/2026, một Pull Request. Sửa `js/quiz.js`, `js/app.js`, `css/app.css`, `admin.html`, `tests/`, tài liệu. Không sửa `data/banks/`, `modules/`, `sw.js`, cách chấm, kết quả đã lưu, cột trên máy chủ. Chữ mới ở màn làm đề, màn kết quả ghi ở cả hai cột `TXT`.

**L60 · Đang tự chấm thì giữ lại, lần sau chấm tiếp.** Đề tính điểm có câu tự luận, làm như thi (`marking` trong `finish()`):
- Nộp bài: phần app chấm lưu như nay (`onFinish`, `onMarks`). Lượt dở không bỏ mà lưu lại thành lượt đang chấm: `onSave` nhận trạng thái như `snap()` thêm bài đang chấm (ví dụ `mark: 5`), kèm mức đã chọn (`self`) của mọi câu tự luận, cả câu không có chữ trong app (làm ra giấy). Lưu lại mỗi lần chọn mức, mỗi lần sang bài. Bấm “Lưu điểm tự chấm” xong thì mới `onSave(null)`.
- Mở lại lượt đang chấm (`opts.resume` có `mark`): vẽ thẳng màn kết quả, khối `#qzMark` ở bài đang chấm, mức đã chọn còn nguyên. Không gọi lại `onFinish`, `onMarks` của lúc nộp, không chạy đồng hồ, không bật chế độ tập trung.
- App: `Resume` giữ như lượt dở (trên máy, 7 ngày). Hôm nay (`resumePick`, thẻ `#today`): tên đề, dòng “Bạn đã nộp bài, còn 2/7 bài chưa chấm.”, nút chính `#todayResume` “Chấm tiếp”. Màn mở đề: thẻ `#qResume` “Chấm tiếp”; bấm “Ôn luyện”, “Làm như thi” thì hỏi như đang có lượt dở (`#qRestart`). Tab Bài ôn: nút đề có “◐” như đề làm dở.
- Dòng nhỏ dưới nút của khối `#qzMark`: “Chấm sau cũng được: app giữ bài này 7 ngày trên máy này.” Vì không mất gì, rời màn không phải hỏi.
- “Làm lại cả đề” khi chưa lưu điểm tự chấm: hỏi lại một lần (kiểu `.confirm`), đồng ý thì bỏ lượt đang chấm.
- Kết quả tự chấm của đề không có câu app chấm (Toán vào 10) lưu `s` là số giây đã làm (nay là 0), để Phiên UX29 (X96) ghi được số phút. Đề có phần app chấm giữ `s: 0`, vì số giây đã ở kết quả `exam`.
- Giữ như cũ: đề thường có câu tự luận (`#qzSelf`), ôn luyện, `saveSelf`, `mode: "self"`.

**L61 · Trang admin.** `<div id="rpBody" class="stack">`; các khối của tab “Câu bị báo” cách nhau như tab khác.

**L62, L63 · Chi tiết kì thi của học sinh** (`openEvent`):
- Kì có bài cho con (`practiceFor`: bài ôn, đề, cả phần `ioe`, `other`) thì có link; không có thì dòng `p.small.muted#evNone` “Chưa có bài ôn cho kì này.”, không có link.
- Dòng tiến độ `#evProg` và link `#evPractice` chuyển lên ngay dưới dòng ngày thi, trên nút lịch điện thoại, để con thấy việc cần làm trước.
- Mở hộp: không phần nào của đầu hộp nằm dưới thanh trên, link không nằm dưới thanh tab. Hộp thấp hơn phần nhìn thấy thì hiện trọn (`scroll-margin` của `#evDetail` tính cả thanh trên và, khi `body.tabbed`, thanh tab); hộp cao hơn thì cuộn tới đầu hộp.
- Phụ huynh, quản trị giữ danh sách bài như cũ.

**L64 · Xem lại câu ở màn kết quả.** Một hàm vẽ chung cho thân `.rv` (câu sai) và `#qzPeek` (câu đúng):
- Đoạn đọc: `details.psg` đóng sẵn, có tên đoạn. Hình: như màn làm bài (`fig`).
- Đúng/sai 4 ý: bốn dòng, mỗi dòng có chữ của ý, “Đáp án: Đúng” hay “Sai”; ý con chọn khác thì có ✗ và “bạn chọn Sai”, ý đúng có ✓.
- Nối cột: từng cặp đúng “trái → phải”; cặp con nối sai có ✗ và “bạn nối: …”. Sắp xếp: danh sách đánh số theo thứ tự đúng, dưới là thứ tự của bạn, ô sai chỗ có ✗.
- Dạng khác giữ “Đáp án: …”. Lời giải, link báo câu sai như cũ.
- Dòng tóm tắt (`summary`): ba dạng trên ghi “Đúng 2/4 ý · được 0,25/1 điểm · bấm để xem”, không chép và gạch cả câu trả lời (sắp xếp: “Chưa đúng thứ tự · bấm để xem”). Trắc nghiệm, điền, trả lời bằng số giữ như cũ.

**L65 · Chữ đúng sự việc.**
- a) “Kiểm tra cuối học kì I đang diễn ra · tuần này chưa ôn Toán, …”.
- b) Con chưa có kết quả nào: “Tuần sau bắt đầu nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.” Đã từng làm: “Tuần sau bắt đầu lại nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.”
- c) Câu “Bài ôn IOE và ôn giữa kì I …” chỉ hiện khi khối của con có bài ôn dạng trang (`MODULES`).
- d) Kì đang diễn ra thì “Đang diễn ra: …”.
- e) `eventRow` ghi môn như `openEvent` khi có học sinh (`studySet`): Lịch thi của con, hồ sơ của con.
- f) Hai nhóm ô của câu nối cột có nhãn nhỏ “Cột trái”, “Cột phải” (tiếng Anh “Left column”, “Right column”); “Đã nối đủ. Chạm một ô ở cột trái để đổi.”, “Bạn nối hết các ô ở cột trái” (tiếng Anh “… in the left column”). Không sửa chữ của câu hỏi.
- g) “Viết câu hỏi theo mẫu: dấu * trước đáp án đúng, dấu - trước đáp án sai. Bấm “Xem ví dụ” để xem đủ các dạng câu.” Câu chưa nhận ra dạng mà có các dòng bắt đầu bằng “A.”, “B.” (hay “a)”, “b)”) thì lời báo thêm: “Đổi A., B., C., D. thành dấu -, riêng đáp án đúng thành dấu *.”
- Đã làm ở PR #505. Khác cách sửa ở trên hai chỗ. L60: con bỏ qua bài 2, 3 mà các bài sau đã chấm hết thì mở lại ở bài 2, vì khối chấm chỉ có nút sang bài sau. L65 g: câu hướng dẫn có thêm bước bấm nút (“Bấm “Nhập đề” rồi “Xem ví dụ” …”), vì “Xem ví dụ” chỉ có ở màn nhập đề.

**Xong khi:**
- Bước mới “UAT 22/12: marking kept, exam box, review shows figures (L60, L62–L65)” của `tests/e2e.js`, bản lưu trên máy, 360 × 740 sáng và tối:
  - L60: An làm như thi `toan9-vao10-de1`, nộp, chấm 5 bài. Lần lượt Back, `#qzHome`, tải lại: Hôm nay có “Chấm tiếp”, còn 2/7 bài; mở lại thì ở “6/7 bài”, tổng tạm tính như trước. Chấm nốt, “Lưu điểm tự chấm”: một kết quả `self` (điểm nhân 4 như cũ, `t` là 40), `s` lớn hơn 0; không còn lượt dở; Hôm nay không còn “Chấm tiếp”. `van9-vao10-de2`: phần app chấm chỉ lưu một lần dù mở lại hai lần. “Làm lại cả đề” khi chưa lưu thì hỏi.
  - L62: con lớp 4, kì tự thêm không gắn bài: có `#evNone`, không có `#evPractice`. L63: ở 360 × 740, 390 × 844, mở chi tiết của `ck1-l4`, `ck2-l4`, `ck1-l10`, `tn-thpt-2027`: `document.elementFromPoint` ở giữa link là chính link, đầu hộp ở dưới thanh trên.
  - L64: đề có câu hình, 4 ý, nối cột, sắp xếp, đoạn đọc, làm sai một phần: thân `.rv` có `svg`, có chữ của bốn ý, có tên đoạn đọc, đánh dấu đúng ý sai, cặp sai; dòng tóm tắt không có thẻ `<s>` ở ba dạng đó; `#qzPeek` cũng vậy.
  - L65: từng chữ a–g; màn làm đề Tiếng Anh không có chữ tiếng Việt.
  - `audit` các màn của bước; không lỗi JavaScript.
- `tests/supabase/cloud-e2e.js`: tab “Câu bị báo” có khoảng cách giữa các khối từ 10px; thẻ của con ghi “tuần này chưa ôn”; đóng trang khi đang tự chấm rồi mở lại, con “Chấm tiếp” được.
- Các bước cũ đọc chữ, thứ tự đã đổi (UX18, UX23c, UX11, L46…) sửa theo. `node tests/e2e.js` in `E2E OK`; `node tests/supabase/cloud-e2e.js` in `CLOUD E2E OK`; `node tests/supabase/store-test.mjs`, `admin-test.mjs` in OK; `node tests/so-bo-cham.js` không có chỗ khác (không đổi cách chấm).
- Chi tiết vào mục 9 của [TINH-NANG.md](TINH-NANG.md) (9.6, 9.11, 9.15, 9.21), bước kiểm thử vào mục 4 của tests/README.md. Pull Request có ảnh 360px: “Chấm tiếp” ở Hôm nay, chi tiết kì thi, một câu 4 ý và một câu có hình ở “Câu cần xem lại”.

---

### Phiên 9ag

**L66 · Đề bài giữ dấu xuống dòng.** Sửa `css/app.css`, `tests/`, tài liệu. Không sửa chữ câu trong `data/banks/`: đổi chữ là đổi mã câu, con mất lịch sử “Ôn câu sai”.
- Thêm `white-space: pre-line` cho `.qtext`. Làm cùng cách ở các chỗ khác in đề bài: khối tự chấm (`.self-q > b`), trang cả đề (`.all-q > p`), ô xem trước (`.pv-q`), câu xem lại ở màn kết quả. Chỉ đặt cho phần tử chứa đúng chữ đề bài, để dấu xuống dòng của mẫu HTML không thành dòng trống.
- Câu không có dấu xuống dòng hiện y như cũ.

Xong khi:
- Bước mới “line breaks in question text (L66)” của `tests/e2e.js`, 360px sáng và tối: `van10-ck1-de1` câu 6 có ba dòng thơ riêng; `toan10-ck1-de2` câu 15 các ý a, b ở dòng riêng, cả ở khối tự chấm; `audit` sạch.
- `tests/e2e.js` in E2E OK, `tests/supabase/cloud-e2e.js` in CLOUD E2E OK.
- Đã làm ở PR #518. Câu xem lại ở màn kết quả (dòng tóm tắt của “Câu cần xem lại”, hộp của bảng câu) cần bọc chữ đề bài trong một thẻ riêng `.q-txt` (`js/quiz.js`), vì phần tử cũ có cả số câu, nhãn mức độ. Hai chỗ rút gọn giữ như cũ: 60 chữ cái đầu của câu tự luận ở màn kết quả ôn luyện, danh sách câu đã báo.

### Phiên 9ah

**L67 · Kiểm thử hỏng, chập chờn.** Chỉ sửa `tests/`, tài liệu. Lượt tự chạy ngày 23/12/2026 làm ở PR #519:
- a) `tests/soat-nhap.js` tìm script giữ kho chỉ theo tên file (`scriptSoKho` của `tests/de-chung.js`; tên của cả 173 script so chuỗi 8 từ đều cho ra đúng mã kho). Bỏ phép đoán theo mã đề có trong chữ của script: phép này đoán ra tám kho lớp 4, 6 và lần nào cũng sai script. Kho của chính script ở `--mon` thì bỏ qua. Lỗi thứ hai: “any” trong “We didn't ask for any money.” (câu 10 `ta7-ck1-de1`) là từ ngữ pháp của câu dẫn, đi với money; câu 18 hỏi “any bananas”. Không lộ đáp án, nên giữ câu và ghi vào `DA_XEM` của `tests/ta7-ck1.js`.
- b) `tests/toan12-tn.js` ghi sẵn tên 18 chương Toán 10, 11 (`TEN_CHUONG`), có sách thì so lại với mục lục.
- c) Bước UX24 đợi đồng hồ chạy khỏi “Còn 40:00” rồi mới rời đề. Dựng lại được lỗi cũ: rời đề trong nửa giây đầu thì số giây lưu là 0, làm tiếp vẫn thấy “Còn 40:00”.
- d) Hàm `t.open` dùng chung của các bước UX29, UX30, UI3b, L66 mở trang trống rồi vào link. Dựng lại được lỗi cũ: tải lại chậm 0,4 giây sau khi mở link `?cach=on-luyen` thì chỉ còn màn mở đề.
- `tests/chay-mon.js` chạy thêm `tests/thu-cong-cu.js` (196 script).

### Phiên 9ai

Sửa `js/quiz.js`, `js/config.js`, `tests/`, tài liệu. Lượt tự chạy ngày 28/12/2026 làm ở PR #573, chủ app Merge; ảnh trước, sau ở [hinh-9ai/](hinh-9ai/).

**L68 · Lời giải tự luận không lặp nhãn.** Lời giải đã tự mở đầu bằng nhãn (“Gợi ý:”, “Bài gợi ý:”, “Dàn ý gợi ý:”…) thì app không thêm “Gợi ý:”. Không sửa chữ lời giải trong `data/banks/`.
- Ba chỗ in nhãn dùng chung `guideHtml`, nhận nhãn bằng `Quiz.ownLabel` (js/quiz.js; cách nhận ở mục 9.22 của [TINH-NANG.md](TINH-NANG.md)). Màn xem trước dùng cùng hàm, thay phép dò cũ chỉ biết “Gợi ý:”, “Lời giải:”, “Giải:”.
- Đếm trên `main` commit `d8dd101`: 604 câu tự luận, 240 câu tự có nhãn: “Dàn ý gợi ý:” 114, “Bài gợi ý:” 69, “Gợi ý:” 47, “Bài tóm tắt gợi ý:” 1, “Bài hướng dẫn cần:” 1, và 8 câu có ngoặc đơn sau nhãn (“Dàn ý gợi ý (…):” 6, “Bài tóm tắt gợi ý (…):” 1, “Bài thơ gợi ý (…):” 1). Không câu nào bị nhận nhầm.
- “giải” không tính là nhãn khi đi với chữ khác, khác lời giao việc một chút: chỉ cần có chữ “giải” thì sáu câu trắc nghiệm bị nhận nhầm ở màn xem trước (“Văn bản giải thích: …”, “Đọc bảng chú giải: …”), và sau này là “Giải phương trình: …”.
- `Quiz.text` (bản chụp câu bị báo) giữ “· Gợi ý: …” trước lời giải, vì là dữ liệu cho người làm đề.

**L72 · Link liên hệ.** `js/config.js` điền `contactText` “Nhắn Telegram cho người cấp tài khoản”, `contactUrl` là đúng link Telegram đã công khai ở `signupUrl`. `LOCAL_CONFIG` của `tests/e2e.js` đặt hai khóa đó về giá trị cố định, để kiểm thử không phụ thuộc cấu hình thật; `tests/supabase/cloud-e2e.js` có thêm kiểm tra “L72: …” đọc hai khóa thật.

### Phiên 9aj

**L69 · Công cụ làm đề.** Chỉ sửa `tests/`, tài liệu. Lượt tự chạy ngày 25/12/2026 làm ở PR #543:
- a) `tests/tim.js`: tên ở `--kho`, `--sach` không khớp gì thì báo “Không có kho nào tên …” kèm vài tên gần đúng, thoát với mã 1. `tests/phu-sach.js` cũng im lặng khi tên kho sai (in độ phủ 0% với “0 đề”): sửa cùng cách.
- b) `tests/soat-nhap.js`: dòng của PR #524 lọt qua vì mục “Kho khác” chỉ so chuỗi 8 từ, còn `tests/van10-ck1.js` báo ở một bước khác: một dòng của đoạn đọc trùng nguyên dòng với đoạn đọc của kho khác, dòng từ 12 kí tự là đủ. 21 script có bước này (Ngữ văn 7–12, Tiếng Anh 9 giữa kì I), viết theo hai cách. Công cụ nay đọc bước đó ngay trong từng script, so cả hai chiều. Đã cài thử 89 dòng vào kho trong bộ nhớ rồi chạy cả script thật lẫn công cụ: 79 dòng hai bên khớp nhau, 10 dòng script thật dừng sớm hơn ở một bước khác nên không so được.
- c) Năm script tra chuỗi bằng `timChuoi` của `tests/de-chung.js`: mỗi script từ 106–137 giây còn 4–13 giây, chữ in ra như cũ.
- Tìm thêm khi thử: `soat-nhap.js` và `ghep-de.js --xuat` gọi `process.exit` ngay sau khi in, nên chữ dài qua ống dẫn (`| grep`, `| tail`) bị cắt ở 64 KB, có lúc mất lỗi của đề cuối; `soat-nhap.js` soát riêng một đề cố định thì báo nhầm mã đoạn đọc trùng bản gộp ở đề ngẫu nhiên của chính kho đó; `--sach` gõ sai tên cuốn thì bỏ qua bước so với sách mà không báo. Đã sửa cả ba.

### Phiên 9ak

Chỉ sửa `svg` trong `data/banks/`, `tests/`, tài liệu. Lượt tự chạy ngày 25/12/2026 làm ở PR #545; ảnh trước, sau ở [hinh-9ak/](hinh-9ak/).

**L70 · Màu của biểu đồ.** Bộ màu chung ở mục 3.2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Màu của biểu đồ nhiều phần”. PO đã thử trên tám hình: hai phần bất kì khác nhau ΔE từ 22 (mắt thường), từ 18 (giả lập mù màu đỏ – lục), chữ số trên phần tô từ 4,5:1, ở cả hai giao diện.
- Đổi ở cả phần vẽ và ô chú giải: `ok-soft` thành `ok` với `fill-opacity="0.45"`; `moc-soft` thành `moc` với `fill-opacity="0.45"`; `bad-soft` thành `moc` 0,45, hình không có `ok` thì thành `ok` 0,45. `acc-soft`, `sun-soft` giữ nguyên, nên script đọc cột `acc-soft` không phải sửa. Viền giữ nguyên, nên cột “Nhập khẩu” của hai hình (`diali12-gk2-de2` câu 13, `diali12-tn-de2` câu 17) tô tím nhạt mà viền vẫn cam.
- Đổi bằng script, rồi so từng hình với `main`: chỉ khác `fill`, `fill-opacity` (hai hình L71 khác thêm `x`, `width` của cột và `x` của số). Phép kiểm tra mới chạy trên hình cũ báo đúng 53 hình dưới đây, không thiếu, không thừa.
- 48 hình: `toan5-ck2-de1` câu 21–23; `toan5-ck2-de2` câu 21–23; `toan5-ck2-ngau-nhien` câu riêng 41–46; `toan7-ck1-de1` câu 24; `toan7-ck1-de2` câu 24; `toan7-ck1-ngau-nhien` câu riêng 47, 48; `lsdl7-ck1-de2` câu 14; `toan8-ck1-de2` câu 24; `lsdl8-gk2-de1` câu 20; `toan9-ck2-de1` câu 9; `toan9-ck2-de2` câu 7; `toan9-ck2-ngau-nhien` câu riêng 17; `toan9-vao10-de4` đoạn `bai3`; `toan9-vao10-de9` câu 7; `lsdl9-gk1-de1` câu 25; `lsdl9-ck1-de1` câu 15; `lsdl9-gk2-de1` câu 24; `diali10-gk2-de1` câu 25; `diali12-gk1-de1` câu 21, 25; `diali12-gk1-de2` câu 21; `diali12-ck1-de1` câu 9, 12, 15; `diali12-gk2-de1` câu 17, 25; `diali12-gk2-de2` câu 13; `diali12-ck2-de2` câu 15, 21; `diali12-tn-de1` câu 17; `diali12-tn-de2` câu 17, 22; `diali12-tn-de4` câu 16, 17, 22; `diali12-tn-de6` câu 17; `diali12-tn-de8` câu 17, 20. Không câu nào nhắc tên màu.
- 5 hình đổi `bad` thành `moc`: `van10-ck2-de1` câu 22; `van10-ck2-ngau-nhien` đoạn `khao-sat-doc` và câu riêng 22; `van11-ck2-de2` câu 22; `van11-ck2-ngau-nhien` câu riêng 15.

**L71 · Cột không đè nhau.** Cột rộng 26 (trước: 34), hai cột của một nhóm cách nhau 2, hai nhóm cách nhau 9 đơn vị; số ở đỉnh cột nằm trọn trên cột của nó. Số liệu, trục, năm, chú giải giữ nguyên.

**Kiểm tra mới.** `tests/kiem-tra-de.js`: trong một hình, các màu của ô chú giải và của hình quạt cùng tâm khác nhau từng đôi ΔE từ 18 (mắt thường), từ 14 (giả lập mù màu đỏ, mù màu lục), ở cả hai giao diện; cách đo ở mục 5 của [tests/README.md](../tests/README.md). Bước L48 của `tests/e2e.js`: thêm chữ bị khung tô vẽ sau che, cột cùng chân đè nhau; cách đo ở mục 4.26 của file đó. Hai phép đo này chạy trên dữ liệu cũ báo đúng hai hình của L71.

### Phiên 9al

Chỉ sửa `data/banks/`, `data/calendar-2026-2027.js`, `tests/`, tài liệu. Lượt tự chạy ngày 28/12/2026 làm ở PR #579; ảnh trước, sau ở [hinh-9al/](hinh-9al/). Mã đề, số câu, ma trận, `lv`, dạng câu, chủ đề, đáp án giữ nguyên.

**L73 · Đơn vị ghi đủ.** 23 câu đã kể ghi đủ đơn vị theo câu hỏi; dò cả kho không còn câu nào khác. `Quiz.key` không tính đơn vị, nên lịch sử câu của con giữ nguyên.
- `toan8-ck1-ngau-nhien` 86 ghi “nghìn lượt” như chữ của biểu đồ, không ghi “nghìn lượt xem”: đơn vị đứng cùng hàng với ô nhập, dài 14 kí tự thì ô nhập ở máy 360px chỉ còn 39px, gõ “43” không thấy đủ số. “triệu đồng” còn 78px, “triệu người” 71px, “nghìn người” 63px.
- Vì sao có đơn vị cụt: nhiều script môn có luật “đơn vị ngắn” (từ 5 hay 9 kí tự trở xuống), nên người soạn cắt “triệu đồng” thành “triệu”. Nâng lên 10, 11 kí tự ở năm script có các câu này.
- `soatDonVi` (`tests/de-chung.js`) báo lỗi khi `unit` chỉ gồm “chục”, “trăm”, “nghìn”, “vạn”, “triệu”, “tỉ”; `kiem-tra-de.js`, `soat-nhap.js` cùng gọi. `kiem-tra-de.js` còn gõ thử đáp án kèm đơn vị ở mọi câu trả lời bằng số.

**L74 · Không tả hình là “tô đậm”.** Sáu phả hệ viết “người mắc bệnh là hình tô kín, người không mắc bệnh là hình để trống”; vân sáng viết “mỗi vạch tô màu”; tâm động viết “chấm tròn”. Không đổi nét vẽ.
- Sáu câu ngoài danh sách: `khtn9-gk2-de1` 25, `sinhhoc12-ck1-de2` 18 (“chấm tròn đậm”); `sinhhoc11-ck1-de1` 17, `vatli10-gk1-de2` 13 (“tô đậm”); `khtn7-ck1-ngau-nhien` 60 (title “kim ngắn (màu đậm)”); `sinhhoc11-gk2-de1` 22 (“lớp gỗ đậm màu”: ở giao diện tối vòng vẽ thành màu sáng, con dễ đếm 10 khoảng tối thay cho 9 vòng).
- `soatToDam` (`tests/de-chung.js`) báo “tô đậm”, “tô màu đậm”, “tô đen”, “chấm (tròn) đậm” ở câu, đoạn đọc có hình, và “màu đậm” khi hình có chỗ tô `ink`. Chữ đậm của phông chữ, “nét liền đậm” của bản vẽ thì không.
- 13 câu đổi chữ đề (và `diali12-ck1-de1` 3 đổi một lựa chọn sai) nên mã câu đổi: đề trộn coi như con chưa làm các câu này.

**L75 · Số không bị đường ranh cắt.** Số liệu, màu, chú giải giữ nguyên.
- Biểu đồ miền: dải dưới cùng của `diali12-tn-de8` 17, dải trên cùng của `diali11-ck2-de1` 18 quá mỏng nên số đứng ngoài hình, có chấm tròn trong dải và vạch nối; `diali12-gk2-de1` 25 có dải mỏng ở giữa nên vẽ cao 240 đơn vị thay cho 160.
- Biểu đồ tròn: phần 6%, 7% ở đỉnh (`diali12-gk2-de1` 17, `diali12-tn-de8` 20) thì số đứng ngoài, có chấm và vạch nối; phần 7–10% (`diali12-ck2-de2` 15, `diali12-tn-de1` 17, `diali10-ck2-de1` 23) thì số cỡ 13, dời ra gần vành, nằm trọn trong phần.
- Năm hình ngoài danh sách: `lsdl8-gk2-de1` 20 (6%), `diali12-tn-de4` 16 (11%), `toan12-ck2-de1` 13 và `toan12-ck2-ngau-nhien` 14 (đường tròn cắt số của vạch chia), `toan9-vao10-de8` đoạn `bai5` (“1,5 m” trên cạnh mái lều).
- Phép đo ở bước L48 của `tests/e2e.js`: chữ có chữ số mà cạnh của một hình có tô đi qua hộp nét của một kí tự (mục 4.26 của [tests/README.md](../tests/README.md)). Chạy trên dữ liệu cũ ra đúng tám biểu đồ đã kể và năm hình trên; trên dữ liệu mới không còn hình nào.
- **Nét kẻ gạch qua số, 14 hình ngoài danh sách** (thấy khi soát ảnh; trục, đường gióng, đồ thị, cạnh góc đi qua chữ số): `toan8-ck1-de1` 13; `toan8-gk1-ngau-nhien` 31; `toan8-ck2-de2` 7, 8, 25; `toan9-gk2-de1` 3; `toan9-gk2-ngau-nhien` 31; `toan9-ck2-de2` 17; `toan12-ck2-de1` 13; `toan12-tn-de2` 15 (“−1” có vạch đứng đi qua, đọc thành “+1”); `toan12-tn-de4` 1; `diali12-ck2-de1` 2, 15; `diali12-tn-de5` 22. Dời nhãn sang chỗ trống, đường gióng dừng trước số ghi trên trục. Hai hình trục toạ độ của `toan8-ck2-de2` còn có nhãn “−1” dính nhãn “O”, đọc thành “−10”: dời “O”. Bước L48 cũng báo loại này: dữ liệu cũ 15 hình (một hình là túp lều của `toan9-vao10-de8` ở trên), dữ liệu mới không còn hình nào.
- Script môn đọc số đứng ngoài bằng `choSo` của `tests/doc-hinh.js`: số thuộc về phần có chấm tròn của vạch nối.

**L76 · Câu lệch sách, phạm vi thi.** Đã mở ảnh trang sách trong OnUp-Book (lớp 4, tr. 8, 45; lớp 5, tr. 20).
- `lsdl4-ck1-de1` 13: “dài hơn 1 000 km”; `lsdl4-ck1-de1` 2: đọc tên bản đồ trước, sau đó xem bảng chú giải; `lsdl5-ck1-de2` 10: “giữa tháng 4 năm 2023”; `van12-ck1-de2` 23: “Hy Lạp”. Ghi chú lớp 4 ở mục 3.4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) sửa theo.
- `diali12-ck1-de1` 3: “Trường Sơn Bắc” thành “Tam Đảo”. Ba lựa chọn sai đều thấp hơn 2 600 m: Tam Đảo 1 592 m, Bạch Mã 1 450 m, Pu Sam Sao khoảng 1 925 m.
- `scope` của `ck1-l4`, `ck1-l6` ghi bài từng môn, lấy từ lời dặn của các đề cùng kì. Máy đã có dữ liệu giữ chữ cũ đến Phiên UX31 (L79).
- Bỏ câu “Khối … chưa bật nên đề chưa hiện với gia đình.” ở 164 chỗ trong chú thích của `data/banks/index.js`, `9-toan.js`, `12-ta.js`: khối 4–12 đã bật cả.

### Phiên 9am

Chỉ sửa `tests/`, tài liệu và một câu Tin học 12; app không đổi. Cách dùng các công cụ: mục 1, 4.1 của [tests/README.md](../tests/README.md).

**L77 a) · `soat-nhap.js` báo đúng như script môn.** Công cụ không tự so theo cách của mình nữa: nó lấy chính các bước so trùng trong script môn ra chạy, trên kho đã cài nháp trong bộ nhớ (`tests/doc-script.js`), rồi in đúng lời báo của script.
- Không đọc thêm từng bước như Phiên 9aj, vì mỗi script viết bước này một kiểu (câu nào đem so, cụm nào bỏ, chuẩn hoá ra sao). Đọc riêng từng kiểu thì script mới lại sót. Phần đọc riêng bước “trùng nguyên dòng” của Phiên 9aj nay bỏ, cách mới đã gồm cả nó.
- Cụm bỏ qua, tên gộp nhận theo việc làm trong hai hàm `chuoi`, `khongDau` của script, không theo tên hằng: `CUM_CHUNG` của `tests/toan9-vao10.js`, `CUM` của `tests/theoso-toan12-ck1.js`, tên chủ đề lấy từ ma trận đều được bỏ qua đúng.
- `tests/thu-cong-cu.js` cài vào năm đề các mảnh dưới 8 từ lấy từ kho khác rồi so từng dòng với năm script thật, cả hai chiều. Với cùng nháp đó, bản cũ bỏ sót bốn script và báo thừa một cụm. Script này còn chạy bước so trùng của mọi script trên kho đang có: không bước nào hỏng, không bước nào báo.
- Đối chiếu một lần cho cả 203 script có bước so trùng, mỗi script vài đề nháp cài câu trùng ngẫu nhiên: công cụ in đúng các dòng script thật in, khoảng 18 000 dòng.
- Thêm `tests/moc-kho.js`: chạy cả script thật trên kho đã cài nháp, không ghi vào `data/banks/`.

**L77 b) · So gần trùng.** Cả 49 script viết `(df[c] || 0)`. Lộ ra 13 cặp ở chín script, xem tay từng cặp:
- `tin12-ck2-de2` 5 trùng ý thật với `tin12-gk2-de2` 9, 10 (đọc màu của `hsl()`): viết lại thành câu tìm giá trị màu viết sai cú pháp, cùng chủ đề, cùng mức. Mã câu đổi, nên đề trộn coi như con chưa làm câu này.
- Các cặp còn lại chỉ chung cách hỏi, tên riêng hay kí hiệu, đáp án khác nhau: ghi vào danh sách đã xem kèm lí do (`tests/van11-gk2.js`: thêm hai cụm chung “thơ tự do”, “được viết theo”).

**L77 c) · Hai script chập chờn.** Trong 60 lần rút phải có ít nhất một lần có câu của đề kia, thay cho “lần nào cũng có”. Ba script Tin học, Công nghệ (`tin-congnghe6-gk2.js`, `tin-congnghe6-ck2.js`, `tin-congnghe9-ck2.js`) viết cùng điều kiện: nay chưa hỏng vì kho ít câu riêng, thêm câu là hỏng, nên sửa luôn.

**L78 · Chạy riêng một bước.** `BUOC="UX30" node tests/e2e.js` chạy phần dựng dữ liệu rồi chỉ chạy bước có chữ đó trong tên, in `E2E MOT PHAN OK`.
- Các bước dùng nhờ trang, hàm của bước khác nay dùng đồ ở một khối chung đặt trước bước 360px, nên không bước nào phải chạy kèm bước khác. Bảng `BUOC_KEM` ở đầu file để trống, dành cho bước sau này cần.
- Mỗi bước in thời gian; cuối lượt in năm bước lâu nhất.
- `cloud-e2e.js` không tách được: cả script là một mạch trên cùng một máy chủ giả, phần sau dùng dữ liệu của phần trước, mọi kiểm tra tính một lần ở cuối.

**Công cụ cho các phiên rà soát đợt 2.** `tests/cau-chua-ra.js` so `Quiz.key` với dữ liệu ở commit Merge phiên rà của từng khối (bảng `DA_RA` đầu file). Chạy trên `9a1ae98` ra 10 921 trên 24 497 câu, đúng số script thử của PD đếm. Bản dùng chính không tính đề theo đề của Sở và đề thử nghiệm: còn 10 883 trên 24 447 câu. Phiên rà soát xong thì thêm một dòng vào `DA_RA`.

### Phiên UX31 (L79, L80)

Hai lỗi này sửa cùng Phiên UX31 (thiết kế ở [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md), mục “Phiên UX31”).

**L79 · Phạm vi mới của lịch mặc định đến được máy đã có lịch.** `Store._mergeSeedEvents` (js/store.js, hai kho dùng chung) đổi `scope` của kì đang lưu sang chữ hiện nay khi chữ đó trùng nguyên một bản cũ của lịch mặc định. Bố mẹ sửa một chữ thì giữ; ngày, môn, ghi chú, bài ôn không đổi. Bản đám mây ghi kì đã đổi lên máy chủ như khi đổi ngày.
- Bảng `SEED_SCOPES_OLD` cạnh `SEED_DATE_FIXES`, lấy từ mọi commit có đổi `data/calendar-2026-2027.js`: 38 kì, 74 bản cũ. Bảng ghi mã băm bảy kí tự của từng bản, không ghi cả chữ (hơn 13 000 kí tự).
- Lần sau đổi `scope`: `node tests/pham-vi-cu.js` in mã cần thêm; `tests/kiem-tra-de.js` in dòng “Nhắc:” khi quên.
- Thử: máy có lịch ngày 10/11/2026 (`tests/lich-10-11.js`) mở app là mọi kì có phạm vi mới, trừ kì bố mẹ đã sửa, đã xóa (bước UX31 của `tests/e2e.js`, `tests/supabase/store-test.mjs`).

**L80 · Dấu trừ của đáp án.** `Quiz.fmtN` in số âm bằng “−” như đề bài, lời giải; đáp án phân số âm cũng vậy (“−3/4”). `Quiz.text` giữ “-” để bản chụp câu bị báo, cũ và mới, giống nhau. Con gõ “-”, “−”, “–” đều được chấm như trước: đã so `Quiz.key`, `Quiz.text` và cách chấm của mọi câu có sẵn với `main`, không câu nào khác.
- Chuỗi dài không có khoảng trắng ở ô phản hồi (`.fb`) tự xuống dòng (`overflow-wrap: anywhere`), màn 360px không cuộn ngang.

## 3. Các phiên Claude Code

Làm theo thứ tự, mỗi phiên một cuộc trò chuyện mới, Merge xong mới mở phiên sau. Chỉ giữ lời giao việc của phiên chưa làm; 9a–9m, TA1, TA2 đã xong (PR #21, #22, #23, #29, #49, #50, #52, #57, #72, #74, #85, #87, #90, #91, #103), lời giao việc cũ còn trong lịch sử git. 9n, 9nb, 9o, 9ob, 9p, 9q, 9r, 9s, 9t, 9u, 9v, 9w, 9y, 9z, 9aa, 9x, 9ab, 9ad, 9ae, 9af, 9ag, 9ah, 9aj, 9ac, 9ak, 9ai, 9al, 9am đã xong (PR #119, #122, #123, #132, #137, #139, #174, #180, #195, #319, #320, #346, #352, #353, #358, #393, #394, #473, #482, #505, #518, #519, #543, #544, #545, #573, #579, #580). Phiên chờ làm: không có; L79, L80 ở Phiên UX31 (bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Lỗi mới thì QC ghi mã (tiếp theo L81) ở mục 1, cách sửa ở mục 2 và lời giao việc ở đây. Mục 1, 2 vẫn giữ mô tả lỗi và cách sửa của mọi mã lỗi.
