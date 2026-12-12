# Kế hoạch phát triển OnUp

> **Tìm nhanh:** tiến độ từng khối, từng mốc: bảng “Tiến độ” ở đầu mục 1 · phiên làm đề, dò sách, kĩ thuật cho đề: hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) (mở từ trên xuống) · phiên sửa lỗi: mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) · việc của chủ app: mục 2 · thứ tự các phiên: mục 3 · lời giao việc phiên giao diện, chuẩn bị bán: mục 4 · đã xong: mục 1.

> **Trạng thái (12/12/2026):** trang thật https://dunglnh.github.io/OnUp/ chạy bản đám mây từ 17/10/2026 (PR #27), chỉ dành cho gia đình được mời. Đã gộp tới PR #436 (bảng “Đã xong” ở mục 1). Phiên xong chỉ sửa ngày và số PR ở dòng này.

> **Đã chốt 18/10/2026, đổi mốc 21/10/2026:** đủ đề lớp 4–12 và rà xong trong tháng 2/2027; từ đầu tháng 3/2027 mời khách tiềm năng dùng thử miễn phí đến hết các kì thi của năm học 2026–2027 (kì cuối là thi tốt nghiệp THPT, dự kiến 11–12/6/2027); mở bán chính thức từ tháng 6/2027 nếu không vướng thủ tục hành chính (thay mốc “bán khi đủ đề lớp 4–12, khoảng cuối năm học 2028–2029” của ngày 18/10; nhịp cần, mốc kiểm tra và cách lùi khi chậm ở mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); trong thời gian dùng thử và đến lúc bán, gói Miễn phí giữ như hiện nay (5 hồ sơ, mọi đề; bảng `plans` không đổi), hạn mức hai gói lúc bán chốt sau (giữa tháng 5/2027); các phiên chuẩn bị G0, B1 làm trước khi mở dùng thử, B2, B4, G1 trước khi bán (mục 3); Supabase giữ gói Free đến khi bắt đầu thu tiền (chủ app xuất CSV hằng tuần, mở app mỗi tuần); trang công khai chỉ dành cho gia đình được mời, gia đình dùng thử cũng do chủ app tạo tài khoản (màn đăng nhập có dòng “Chưa có tài khoản?”, Phiên S1; muốn mở tự đăng kí thì đổi quyết định này trước, việc 9 ở mục 2); câu sai báo bằng nút trong app (Phiên R1), GitHub Issues chỉ còn cho chủ app; không ghi giá bán, chi phí hay so sánh đối thủ vào repo. Thiết kế gói: mục 9 của [THIET-KE-TAI-KHOAN.md](THIET-KE-TAI-KHOAN.md).

> **Bài ôn dạng trang (24/10/2026, chủ app giao PO quyết; sửa 27/11/2026):** giữ bốn bài ôn `modules/`; tính năng giao diện mới mặc định chỉ làm ở đề ngân hàng (`js/quiz.js`), bài ôn chỉ sửa nội dung, lỗi (làm cả hai khi chủ app yêu cầu rõ, như L38, L39); gộp bài ôn vào ngân hàng làm cùng đợt rà sách 2027. Ôn theo chủ đề từ ngân hàng thì không đợi 2027: ngày 27/11/2026 chủ app yêu cầu cho con ôn theo chủ đề mỗi tuần, tab Bài ôn chọn “Ôn theo chủ đề” hay “Làm đề như thi” trước (Phiên UX23). IOE là cuộc thi tự nguyện, chỉ là phần thêm cho con nào tham gia: không lên thẻ Hôm nay, không tính vào tiến độ kì thường (chủ app chốt 27/11/2026; quy tắc ở CLAUDE.md, Phiên 9aa).

> **Quy ước:** chỉ file này ghi trạng thái và lộ trình; CLAUDE.md, README và các tài liệu khác chỉ trỏ sang đây. Làm xong một phiên thì: thêm **một dòng ngắn** vào cuối bảng “Đã xong” ở mục 1 (số PR và tiêu đề Pull Request, không chép mô tả); sửa ngày và số PR ở dòng trạng thái; phiên làm đề, rà soát sửa ô của mình trong bảng “Tiến độ” ở đầu mục 1 (Quy định chung ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); xóa dòng (hay tên) của phiên ở mục 3, dòng nhóm không ghi thêm danh sách phiên đã xong; xóa lời giao việc của phiên (ở mục 4 hoặc ở file đang giữ lời giao việc đó; phiên UX, UI thì xóa sau lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), bản 3.x ở mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md), bản 4.x ở mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)). Không viết thêm vào “Tiếp theo”, trừ khi thứ tự lớn đổi; lượt PO viết lại đoạn đó khi nó đã cũ. Chi tiết của phiên để ở mô tả Pull Request; lịch sử git giữ bản cũ. Đổi quyết định thì sửa đoạn “Đã chốt” trước.

> **Tiếp theo (11/12/2026)** (tiến độ từng khối, từng mốc: bảng “Tiến độ” ở đầu mục 1):
> - Làm đề lớp 7, 8 trước 31/12/2026. Lớp 7 cuối năm xong 10/12/2026 (PR #401–#412); Phiên RS7 (PR #414) rà đề lớp 7 và bật khối 7, chủ app Merge rồi mời vài gia đình có con lớp 7 dùng thử. Lớp 8 giữa kì II xong 11/12/2026 (PR #415–#418, #421, #426). Hàng đợi (12/12/2026) 31 phiên, theo thứ tự: lớp 8 cuối năm (3), RS8 (bật khối 8); giữa kì I lớp 7 (6), lớp 8 (6); rồi lớp 10 giữa kì II (7), cuối năm (7), RS10.
> - Rồi lớp 10, 11 (mốc kiểm tra 20/1/2027, dự phòng đến 28/2/2027): giữa kì II (lượt PO 11/12/2026), cuối năm và RS10 lớp 10 (lượt PO 12/12/2026) đã ở hàng đợi, cuối kì I, giữa kì I lớp 10 và lớp 11 lượt PO sau; mỗi khối làm giữa kì II, cuối năm, rà soát (bật khối), rồi cuối kì I, giữa kì I. Phiên UX20 xong trước khi bật hai khối này.
> - Giao diện (chủ app mở phiên tay và Merge, vì sửa `js/`): UX17, UX23c, UX16, UX20 đã gộp (PR #395, #402, #403, #405) và kiểm thử thiết kế 9/12/2026, đạt (mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)). Trang thật chưa có thẻ Môn học của con lớp 12 cho tới khi chủ app chạy `supabase/cap-nhat-ux20.sql` (việc 1 ở mục 2). UX24, UX18, UX19, UX21 đã gộp (PR #409, #413, #420, #422) và kiểm thử thiết kế 11/12/2026, đạt; bốn chỗ chữ còn lệch thành Phiên UX18b (X77–X79, X91). Phiên UI3 (màu Cổ vịt, giao diện sáng mặc định, màn chờ hải cẩu; PD làm code) đã gộp (PR #424). UX18b (PR #427), UX26 (bớt vẻ “app dựng sẵn”; PR #430) đã gộp, chờ kiểm thử thiết kế. UX27 (một tên cho mỗi thứ của tài khoản gia đình; PR #431) đã gộp, chờ kiểm thử thiết kế. UX28 (báo câu sai có người nhận, có hồi âm; PR #434) đã làm, chờ chủ app Merge, chạy `supabase/cap-nhat-ux28.sql` (việc 1 ở mục 2) và kiểm thử thiết kế. Chủ app chọn ba phiên sau ngày 11/12/2026; PD đã vẽ khung và viết lời giao việc (mục 4). Không chạy cùng lúc hai phiên sửa `js/app.js` hay `js/quiz.js`. Pull Request của phiên mở tay còn mở thì lượt tự chạy làm đề nghỉ, nên Merge sớm.
> - Đề kiểm tra chung của Sở (Thông tư 89/2026): 8 tỉnh, thành đã công bố lịch cuối kì I của lớp 5, 9, 12 (Hà Nội 18/12/2026, TP.HCM 21–22/12, Hải Phòng 29/12…; bảng ở mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Lịch mặc định của app là khoảng dự kiến và máy đang dùng không tự nhận ngày mới, nên chủ app nhắn các gia đình có con lớp 5, 9, 12 sửa ngày (việc 7 ở mục 2). Lượt PO so đề chung với kho cuối năm lớp 5, 9, 12 trước 15/1/2027; phiên bổ sung (nếu lệch) xong trước 6/4/2027 (việc 12).
> - Đề thi thử vào 10 Tiếng Anh vẫn hoãn: quy chế tuyển sinh năm 2027 còn là dự thảo (chỉ thi Toán, Ngữ văn); xét lại trước 28/2/2027 (đoạn “Quyết định còn hiệu lực khi viết lời giao việc”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)).
> - Chuẩn bị dùng thử: chủ app chốt các điểm của việc 9 (mục 2) trước 31/1/2027; G0, B1 làm trong tháng 2/2027; mở dùng thử đầu tháng 3/2027.

## 1. Tình hình hiện tại

### Tiến độ (9/12/2026)

Xem nhanh tiến độ ở đây. Phiên làm đề xong thì sửa ô của khối, kì mình; phiên rà soát bật khối thì sửa cột “Bật” và cột “Rà soát” (ý cuối của Quy định chung, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Lượt PO soát lại bảng mỗi ngày và sửa hai bảng “Mốc”, “Việc khác”. Số đề, số câu từng khối, từng kì: mục 1 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md).

**Đề theo khối** (✓: đủ đề mọi môn của kì; “2/6”: số phiên đã xong trên số phiên của kì; —: khối không có kì này):

| Khối | Bật | Giữa kì I | Cuối kì I | Giữa kì II | Cuối năm | Đề thi thử | Rà soát |
|---|---|---|---|---|---|---|---|
| 4 | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ dò sách DS (25/10/2026) |
| 5 | ✓ PR #344 | ✓ | ✓ | ✓ | ✓ | — | ✓ RS5 |
| 6 | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ dò sách DS (25/10/2026) |
| 7 | ✓ PR #414 | 0/6 | ✓ | ✓ | ✓ | — | ✓ RS7 |
| 8 | chưa | 0/6 | ✓ | ✓ | 5/6 | — | RS8 chưa |
| 9 | ✓ PR #258 | ✓ | ✓ | ✓ | ✓ | vào 10: Toán ✓, Ngữ văn ✓, Tiếng Anh hoãn (0/3) | ✓ RS9 |
| 10 | chưa | 0/7 | 0/7 | 0/7 | 0/7 | — | RS10 chưa |
| 11 | chưa | 0/7 | 0/7 | 0/7 | 0/7 | — | RS11 chưa |
| 12 | ✓ PR #334 | ✓ | ✓ | ✓ | ✓ | tốt nghiệp ✓ (11 môn, 80 đề) | ✓ RS12 |

Lời giao việc: mọi phiên còn lại của lớp 7, 8 và giữa kì II, cuối năm, RS10 của lớp 10 đã ở hàng đợi (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); lượt PO 11/12, 12/12/2026); cuối kì I, giữa kì I lớp 10 và lớp 11 chưa có.

**Mốc** (nhịp đo được và cách lùi khi chậm: mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)):

| Mốc | Hạn | Tình hình |
|---|---|---|
| Lớp 9 đủ đề, bật khối | 15/11/2026 | ✓ 2/11/2026 (trừ đề thi thử vào 10 Tiếng Anh, hoãn) |
| Lớp 12, 5 đủ đề, bật khối | 10/12/2026 | ✓ 6/12/2026 |
| Lớp 7, 8 đủ đề, rà soát, bật khối | 31/12/2026 | 25/50 phiên; còn 25, giữ nhịp khoảng 2 phiên làm đề mỗi ngày thì xong khoảng 22–25/12 |
| Lớp 10, 11 đủ đề, rà soát, bật khối | 20/1/2027 (dự phòng đến 28/2/2027) | 0/58; giữ nhịp thì xong khoảng 20–25/1/2027 |
| Đủ đề lớp 4–12, rà xong (mốc chủ app) | 28/2/2027 | |
| Mở dùng thử | đầu tháng 3/2027 | trước đó G0, B1 (tháng 2/2027) |
| Mở bán | tháng 6/2027 | trước đó B2, B4, G1 (xong trước 31/5/2027) |

**Việc khác:**

| Việc | Hạn | Tình hình |
|---|---|---|
| Giao diện 4.x: UX18b, UX26, UX27, UX28 | 31/12/2026 (UX18b); 31/1/2027 (UX26, UX27); 28/2/2027 (UX28) (mục 3) | UX22, UX23a, UX23b kiểm thử 8/12/2026; UX17, UX23c, UX16, UX20 kiểm thử 9/12/2026; UX24, UX18, UX19, UX21 (PR #409, #413, #420, #422) kiểm thử 11/12/2026; UX18b (PR #427), UX26 (PR #430), UX27 (PR #431), UX28 (PR #434) chờ kiểm thử thiết kế; Phiên UI3 (màu Cổ vịt) đã gộp (PR #424); UX26–UX28 chủ app chọn 11/12/2026, khung P1, K1–K4, M1–M6 (mục 4 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)) |
| Sửa lỗi | khi có | chưa có phiên chờ làm; mã lỗi mới tiếp theo L56 ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md)) |
| So đề kiểm tra chung của Sở với kho cuối năm lớp 5, 9, 12 (lượt PO) | so trước 15/1/2027; phiên bổ sung xong trước 6/4/2027 | 8 tỉnh, thành đã công bố lịch (đến 9/12/2026); đề chung lớp 9 tự luận 90 phút, đề cuối kì của app 45 phút, chủ yếu câu chấm tự động; chưa so |
| Lịch cuối kì I của lớp 5, 9, 12 trong app | trước 18/12/2026 | lịch mặc định là khoảng dự kiến (lớp 5 từ 28/12, muộn hơn Hà Nội 18/12, TP.HCM 21–22/12); máy đang dùng không tự nhận ngày mới: chủ app nhắn các gia đình có con lớp 5, 9, 12 sửa ngày trong Khu phụ huynh (việc 7) |
| Việc của chủ app có hạn (mục 2) | 31/1/2027 | việc 9: cách mời gia đình dùng thử, ngày hết dùng thử, Supabase Pro, tên miền, khung trang Quyền riêng tư; việc 5: cuối học kì I hỏi vài gia đình, nhật ký chạy thử (mục 5) chưa ghi từ 18/10/2026 |

**Nội dung hiện có:** đề có sẵn theo bảng “Đề theo khối” ở trên; số đề, số câu từng khối, từng kì ở mục 1 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), mới nhất thì chạy `node tests/kiem-tra-de.js`. Bốn bài ôn dạng trang: giữa kì I lớp 4, lớp 6; IOE 4 (cấp trường, xã, tỉnh, quốc gia), IOE 6 (cấp trường, xã, thành phố, quốc gia).

**Đã xong** (tất cả đã gộp vào `main`; mỗi dòng là số PR và tiêu đề Pull Request, chi tiết ở mô tả PR; bản dài của bảng còn trong lịch sử git, trước PR rút gọn ngày 24/10/2026):

<details><summary>Bảng “Đã xong” (bấm để mở; dòng mới ở cuối)</summary>

| PR | Việc |
|---|---|
| #1 | Thêm 3 đề Toán 4 cuối học kì I (Phiên 1) |
| #3 | Phiên 2: 2 đề Tiếng Việt 4 cuối học kì I |
| #4 | Phiên 4: 4 đề cuối học kì I — Khoa học 4, Lịch sử và Địa lí 4, KHTN 6, Lịch sử và Địa lí 6 |
| #5 | Phiên 3: 2 đề Toán 6 và 2 đề Ngữ văn 6 cuối học kì I |
| #6 | Phiên 5: Đồng bộ đám mây bằng Supabase (SupabaseStore, RLS, đăng nhập email và mã gia đình + PIN) |
| #7, #9 | Canh trái nút quay lại; xưng "bạn" trong bài ôn; bỏ 2 bộ mẫu 12 câu |
| #8 | Phiên 5b: Chống máy tự động (CAPTCHA) cho bản đám mây |
| #10 | Phiên 8: rà soát câu hỏi (56 chỗ sửa), bộ chấm điền khuyết, giao diện 360px |
| #13, #14 | Phiên 10, 11: đề cuối kì I còn thiếu (Tiếng Anh, GDCD, Tin học, Công nghệ 6; Tin học và Công nghệ 4) |
| #15 | Phiên 12: báo cáo tuần cho phụ huynh |
| #16 | Phiên 13: IOE cấp tỉnh lớp 4 (Province Level) |
| #17 | Phiên 14: đề giữa kì II lớp 4 (Toán, Tiếng Việt) |
| #18 | Thiết kế khung tài khoản và trang admin (chưa làm bản trả phí) |
| #19 | Phiên A: máy chủ tài khoản tên đăng nhập + mật khẩu, hồ sơ con, gói, Edge Function admin |
| #20, #24 | Lỗi tìm được khi dùng thử ngày 16/10 và sau rà soát 17/10 ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md)) |
| #21, #22, #23 | Phiên 9a, 9b, 9c: chốt rời trang, khóa PIN, đường dẫn sai; giao diện 360px; chạy khi mất mạng, nhắc sao lưu |
| #25 | Phiên B · App: đăng nhập, chọn hồ sơ, khu phụ huynh, khối lớp chung |
| #26 | tests/supabase: không ghi cứng số đề trong paid_banks (sửa RLS FAILED trên main) |
| #27 | Set Supabase URL and anon key in config.js |
| #29 | Phiên 9d: sửa L15–L19 (lỗi phát sinh sau rà soát 17/10) |
| #30 | Phiên C: trang admin của chủ app (admin.html) |
| #31 | Docs: kế hoạch nội dung đủ đề lớp 4 và 6, rồi lớp 5, 7–12 |
| #32, #34 | Phiên N0a, N0b: đề giữa kì I lớp 6 còn thiếu; Tiếng Anh 4 cuối kì I |
| #33, #35 | Phiên U1: nút xem mật khẩu và mã PIN (lời giao việc #33, code #35; bố mẹ thử trên iPhone, Android) |
| #36 | Phiên K1: tách dữ liệu đề theo khối và môn, bộ kiểm tra đề |
| #37 | Phiên K2: dạng câu hỏi mới |
| #38 | Docs: lộ trình các phiên tiếp theo (D0 → N22) |
| #39 | Docs: đề xuất UX/UI 2.x, lời giao việc UI1, UX4–UX8 |
| #40 | Phiên UI1 · Chỉnh nhỏ chữ và màu (X15, X16) |
| #41 | Phiên D0: đồng bộ tài liệu theo quyết định 18/10/2026 |
| #42 | Lời nhắn gửi phụ huynh xuống dòng sẵn, dán vào Zalo không phải sửa |
| #43 | Phiên S1: màn hình đăng nhập cho người mới (thẻ “Chưa có tài khoản?”, nhắc dữ liệu cũ) |
| #46 | Phiên K3: đề ngẫu nhiên theo ma trận (pool) |
| #48 | Rà soát toàn app sau Phiên K3; đề Tiếng Anh 100% tiếng Anh (Phiên TA1, 9e, TA2) |
| #49 | Phiên TA1: đề Tiếng Anh 100% tiếng Anh (nội dung) |
| #50 | Phiên 9e: sửa L22–L26 (lỗi phát sinh sau K3) |
| #52 | Phiên TA2: màn làm đề Tiếng Anh bằng tiếng Anh (giao diện) |
| #53 | Phiên UX1: trang "Hôm nay" với thanh tab dưới cho học sinh; màn kết quả có lời khen, so với lần trước, ôn lại câu sai |
| #54 | Phiên UX2: Khu phụ huynh gọn lại (Các con · Lịch thi · Cài đặt), thẻ của con mở báo cáo tuần, sửa ngày thi tại chỗ |
| #56 | Phiên UX3: thẻ “Bắt đầu trong 3 bước”, nút “Chọn hồ sơ khác”, mã mở nhanh khu phụ huynh |
| #57 | Phiên 9f · L27: làm đúng ở bất kì chế độ nào thì bỏ câu khỏi "Ôn câu sai" (4 bài ôn dạng trang) |
| #59 | Phiên UX4: bước nhập PIN riêng, nút “Hiện số”, bàn phím mờ khi phải đợi, chạm hình đại diện là lưu |
| #60 | Phiên UX3b: đăng xuất hỏi mật khẩu, đặt mã PIN từ thẻ Bắt đầu về Các con, bước 2 ghi con chưa có mã, chữ ô mã mở nhanh (X17–X20) |
| #62, #108 | Phiên N1: ngân hàng Toán 4 cuối kì I (106 câu, ma trận Biết – Hiểu – Vận dụng); Phiên N1: dò ngân hàng Toán 4 cuối kì I với sách bản in năm 2026 |
| #63 | Số có nhóm hàng nghìn (“1 200”, “987 650”) không bị tách ra hai dòng ở 360px |
| #64 | Bài ôn dạng trang l4, l6: số có nhóm hàng nghìn không bị tách ra hai dòng ở 360px |
| #65 | docs: lời giao việc các phiên làm đề N2–N12b và K4 (chủ app chốt 19/10) |
| #67 | Đổi font: Lora (tiêu đề, số) thay Baloo 2, Noto Sans (chữ) thay Be Vietnam Pro |
| #68 | Phiên N2: ngân hàng Tiếng Việt 4 cuối kì I (104 câu có mức độ) |
| #71 | docs: bỏ lời giao việc của các phiên đã xong, chỉ giữ việc sắp làm |
| #72 | Phiên 9g · L28: kiểm thử chạy ở một ngày cố định, không hỏng theo ngày chạy |
| #73 | docs: bỏ hạn “N4 trước 13/11” và lí do k3.hero sau Phiên 9g |
| #74 | Phiên 9h: ô nhập số trên điện thoại (L29–L31) |
| #75 | Phiên N3b: ngân hàng Tiếng Anh 4 (76 câu) và Tin học và Công nghệ 4 (50 câu) cuối kì I |
| #77 | Phiên N3: ngân hàng Khoa học 4 (77 câu) và Lịch sử và Địa lí 4 (78 câu) cuối kì I |
| #78 | Phiên N4: ngân hàng Toán 6 cuối kì I (108 câu), sửa L33, viết lại bước K3 của tests/e2e.js |
| #79 | Câu tự luận vào lịch sử câu của đề ngẫu nhiên |
| #80 | Phiên N4b: ngân hàng Ngữ văn 6 cuối kì I (83 câu) |
| #81 | Phiên N5: ngân hàng Tiếng Anh 6, KHTN 6 cuối kì I (mỗi kho 76 câu) |
| #82 | Chữ một font, Lịch thi một lối vào, đầu báo cáo tuần gọn |
| #83 | Phiên N6: ngân hàng Lịch sử và Địa lí, GDCD, Tin học, Công nghệ 6 cuối kì I |
| #84 | Phiên K4: đề ngẫu nhiên rút giữ trọn đoạn đọc |
| #85 | Phiên 9i: phân số, hỗn số gõ có khoảng trắng (L32) |
| #87 | Phiên 9j: câu điền đáp án phân số, gõ kèm đơn vị (L34) |
| #89 | docs: lời giao việc N13–N25b; mốc mới (đủ đề 2/2027, dùng thử, mở bán 6/2027); kiểm thử grant Supabase |
| #90 | Phiên 9k: câu điền đáp án phân số âm, dấu trừ khác kiểu (L35) |
| #91 | Phiên 9l: bài ôn KHTN 6 theo đúng sách Kết nối tri thức (L36) |
| #92 | docs: sách thống nhất 2026, dự trù sách chỉnh sửa 2027; N25 thêm Bài 16 (theo PR #91) |
| #93 | Phiên N24: ngân hàng Toán 6 giữa kì I (Đề 1, Đề 2, đề ngẫu nhiên; 101 câu) |
| #94 | Phiên N24b: ngân hàng Ngữ văn 6 và GDCD 6 giữa kì I |
| #96 | Ngữ văn 6: câu về «Tia nắng hạt mưa», «Hương và Phai» theo sách in năm 2026 |
| #97 | Phiên N24,: Phiên N24: dò ngân hàng Toán 6 giữa kì I với bản PDF SGK Toán 6 tập một |
| #98 | Phiên 9l bổ sung: đối chiếu KHTN 6 với SGK ở mục “Bộ SGK thống nhất” (taphuan.nxbgd.vn) |
| #99 | Ô đang chọn: một màu xanh ở mọi môn (4 bài ôn dạng trang) |
| #101 | Kiểm thử UX5 hết lúc qua lúc không: tua đồng hồ bằng setSystemTime |
| #103 | Phiên 9m: Ngữ văn 6 theo sách in năm 2026 (L37) |
| #104, #107 | Phiên N23: ngân hàng Toán 4 giữa kì I (Bài 1–19); Phiên N23 (tiếp): dò ngân hàng Toán 4 giữa kì I với sách bản in năm 2026 |
| #106 | Phiên N23b: ngân hàng Tiếng Việt 4 giữa kì I (Bài 1–16) |
| #110 | Chữ đè lên nhau: danh sách bài của bài ôn l4, l6; kiểm thử chữ đè cho mọi màn |
| #111 | Phiên N25: ngân hàng KHTN 6 giữa kì I (77 câu), Công nghệ 6 giữa kì I (50 câu) |
| #112 | Phiên N25b: ngân hàng Tiếng Anh 6 giữa kì I (78 câu), Lịch sử và Địa lí 6, Tin học 6 giữa kì I (50 câu mỗi môn) |
| #113 | Phiên Lịch các khối mới: kì thi năm học 2026–2027 của lớp 5, 7–12; gia đình đang dùng nhận kì thi mới |
| #114 | Phiên N8: ngân hàng Toán 6 giữa kì II (Bài 23–35), 108 câu; tests/toan6-gk2.js; phạm vi 8 môn của gk2-l6 |
| #115 | Phiên N9: ngân hàng Ngữ văn 6 giữa kì II (Bài 6–7), 81 câu |
| #116 | Hình đại diện: thêm 6 hình hải cẩu vẽ riêng |
| #119 | Phiên 9n: Bỏ qua rồi quay lại, bảng số câu ở đề ngân hàng (L38, L39) |
| #121 | Phiên N10: ngân hàng Tiếng Anh 6 giữa kì II (Global Success 6, Unit 7–9), 75 câu |
| #122 | Phiên 9nb: chú thích dưới bảng số câu (X28, X29) |
| #123 | Phiên 9o: bỏ qua rồi quay lại, bảng số câu ở 4 bài ôn dạng trang (L38, L39) |
| #124 | Phiên N11: ngân hàng KHTN 6 giữa kì II (Bài 25–39, Đa dạng thế giới sống), 76 câu |
| #125 | Phiên N12: ngân hàng Lịch sử và Địa lí 6, GDCD 6 giữa kì II, 100 câu |
| #126 | Phiên N12b: ngân hàng Tin học 6, Công nghệ 6 giữa kì II (Bài 9–13; Bài 7–10), 100 câu |
| #127 | Phiên N7: ngân hàng Toán 4 giữa kì II, nâng hai đề có sẵn lên 106 câu (ma trận 10 – 8 – 7) |
| #130 | Phiên N7b: ngân hàng Tiếng Việt 4 giữa kì II, nâng hai đề có sẵn lên 100 câu (ma trận 10 – 8 – 7) |
| #132 | Phiên 9ob: bài ôn dạng trang, hai nút một hàng, một nhãn trên câu (X30, X31) |
| #133 | Phiên UI2: nút chính và phím Vào bị tắt có nền line, chữ muted (X32) |
| #134 | Phiên UX7: quản lí đề: chọn đề cho kì thi theo khối, danh sách đề, xem trước khi nhập đề (X11–X13) |
| #135 | Phiên DS1: dò bài ôn giữa kì I lớp 4, 6 với sách in năm 2026 (L40–L42, Phiên 9p, 9q) |
| #137 | Phiên 9p: bài ôn giữa kì I lớp 4 theo sách in năm 2026 (L40, L41) |
| #139 | Phiên 9q: phần Toán của bài ôn giữa kì I lớp 6 theo sách in năm 2026 (L42) |
| #143 | Phiên UX8: gửi báo cáo tuần: xem trước tin nhắn, Gửi báo cáo, Chép tin nhắn, nút In (X14) |
| #145 | Phiên N26: Toán 6 giữa kì I, Đề 3, Đề 4 theo Chương I, II, IV (trường dạy song song số và hình) |
| #146 | Phiên DS2: dò Lịch sử 6 Bài 1–6 với sách in năm 2026 |
| #147 | Phiên DS2b: dò Địa lí 6 Bài 1–8 với sách in năm 2026 |
| #148 | Phiên DS3b: dò Luyện từ và câu Tiếng Việt 4 Bài 1–16 với sách in năm 2026 |
| #149 | Phiên DS3: dò Đọc hiểu, Chính tả, Viết Tiếng Việt 4 giữa kì I với sách in năm 2026 |
| #150 | Phiên UX7b: sửa sau kiểm thử UX7, UX8 (X33–X37) |
| #151 | Phiên DS4: dò KHTN 6 Bài 1–8 với sách in năm 2026 |
| #152 | Phiên DS4b: dò KHTN 6 Bài 9–17 với sách in năm 2026 |
| #153 | Kiểm thử R1 hết lúc qua lúc không: Bin trả lời sai có chủ ý |
| #155 | Phiên DS5: dò Tiếng Anh 6 Unit 1–3 với sách in năm 2026 |
| #156 | Phiên DS6: dò Tin học 6 Bài 1–5 với sách in năm 2026 |
| #158 | Phiên DS7: dò Công nghệ 6 Bài 1–3 với sách in năm 2026 |
| #159 | Phiên DS2c: dò Lịch sử 6 Bài 7–15 với sách in năm 2026 |
| #160 | Phiên DS2d: dò Địa lí 6 Bài 10–22 với sách in năm 2026 |
| #161 | Phiên DS4c: dò KHTN 6 Bài 18–24 với sách in năm 2026 |
| #162 | Phiên DS5b: dò Tiếng Anh 6 Unit 4–6 với sách in năm 2026 |
| #163 | Phiên DS9b: dò Tiếng Anh 6 tập 2 giữa kì II với sách in năm 2026 |
| #164 | Phiên DS6b: dò Tin học 6 Bài 6–13 với sách in năm 2026 |
| #165 | Phiên DS8: dò Toán 6 Chương I–II (Bài 1–12) với sách in năm 2026 |
| #166 | Phiên DS7b: dò Công nghệ 6 Bài 4–10 với sách in năm 2026 |
| #167 | Phiên DS8b: dò Toán 6 Chương III–V (Bài 13–22) với sách in năm 2026 |
| #169 | Phiên DS9: dò GDCD 6 cuối kì I, giữa kì II với sách in năm 2026 |
| #170 | Phiên DS10: dò Lịch sử và Địa lí 4 cuối kì I (Bài 1, vùng Trung du và miền núi phía Bắc) với sách in năm 2026 |
| #171 | Phiên DS10b: dò Lịch sử và Địa lí 4 cuối kì I (vùng Đồng bằng Bắc Bộ) với sách in năm 2026 |
| #172 | Phiên DS10c: dò Khoa học 4 cuối kì I, chủ đề Chất với sách in năm 2026 |
| #173 | Phiên DS10d: dò Khoa học 4 cuối kì I, chủ đề Năng lượng, Thực vật và động vật với sách in năm 2026 |
| #174 | Phiên 9r: script bọc chạy kiểm thử như vào ngày khác với Playwright 1.63 (L43) |
| #175 | Phiên DS11: dò Tiếng Việt 4 cuối kì I (Đọc hiểu, Chính tả, Viết, Luyện từ và câu từ Bài 17) với sách in năm 2026 |
| #175 | Phiên DS11b: dò hai đề có sẵn của Tiếng Việt 4 giữa kì II với sách in năm 2026 (cùng PR với DS11) |
| #176 | Phiên DS12: dò Tiếng Anh 4 tập một cuối kì I, Unit 1–5 với sách in năm 2026 |
| #176 | Phiên DS12b: dò Tiếng Anh 4 tập một cuối kì I, Unit 6–10 và Reading với sách in năm 2026 (cùng PR với DS12) |
| #176 | Phiên DS12c: dò Tin học và Công nghệ 4 cuối kì I với sách in năm 2026 (cùng PR với DS12) |
| #178 | Phiên N18: ngân hàng Toán 6 cuối năm (Bài 23–43), 100 câu; tests/toan6-ck2.js; phạm vi 8 môn của ck2-l6 |
| #180 | Phiên 9s: bài ôn IOE 6 thêm lộ trình cấp trường (School Level, Unit 1–4) |
| #181 | Phiên N19: ngân hàng Ngữ văn 6 cuối năm (Bài 6–9), 75 câu |
| #182 | Phiên N20: ngân hàng Tiếng Anh 6 cuối năm (Unit 7–12), 75 câu |
| #183 | Phiên N-IOE: lộ trình National Level (IOE cấp quốc gia) cho bài ôn ioe-4, ioe-6 |
| #184 | Phiên N21: ngân hàng KHTN 6 cuối năm (Bài 40–55), 75 câu; tests/khtn6-ck2.js |
| #185 | Phiên DS-IOE: dò câu cũ của bài ôn ioe-4, ioe-6 với sách in năm 2026 |
| #186 | Phiên N22: ngân hàng Lịch sử và Địa lí 6, GDCD 6 cuối năm, 100 câu; tests/lsdl-gdcd6-ck2.js |
| #187 | Phiên DS-IOE (bổ sung): sửa hai câu ioe-4 trùng, lộ đáp án giữa các cấp; bảng mốc |
| #189 | Phiên N22b: ngân hàng Tin học 6, Công nghệ 6 cuối năm, 100 câu; tests/tin-congnghe6-ck2.js |
| #190 | Phiên N13: ngân hàng Toán 4 cuối năm, 100 câu; tests/toan4-ck2.js |
| #191 | Phiên N14: ngân hàng Tiếng Việt 4 cuối năm, 102 câu |
| #192 | Phiên N15: ngân hàng Tiếng Anh 4 cuối năm (Unit 11–20), 74 câu |
| #194 | Phiên N16: ngân hàng Khoa học 4 cuối năm, 75 câu; tests/khoahoc4-ck2.js |
| #195 | Phiên 9t: sửa hai kiểm thử báo lỗi giả, tests/bai-on-l6.js (L45) và câu chữ cái IOE trong tests/e2e.js (L46) |
| #196 | Phiên N17: ngân hàng Tin học và Công nghệ 4 cuối năm, 50 câu; tests/tincn4-ck2.js |
| #197 | Phiên N16b: ngân hàng Lịch sử và Địa lí 4 cuối năm, 75 câu; tests/lsdl4-ck2.js |
| #198 | Phiên K5: đề tính điểm cho đề thi thử vào 10 và tốt nghiệp THPT |
| #201 | Phiên N9-ck1-toan: ngân hàng Toán 9 cuối kì I, 100 câu; tests/toan9-ck1.js; phạm vi 8 môn của ck1-l9 |
| #202 | Phiên N9-ck1-van: ngân hàng Ngữ văn 9 cuối kì I, 75 câu; tests/van9-ck1.js |
| #204 | Phiên N9-ck1-khtn: ngân hàng KHTN 9 cuối kì I, 75 câu; tests/khtn9-ck1.js |
| #205 | Phiên N9-ck1-ta: ngân hàng Tiếng Anh 9 cuối kì I, 75 câu; tests/ta9-ck1.js |
| #207 | Phiên N9-ck1-tin-congnghe: ngân hàng Tin học 9, Công nghệ 9 cuối kì I, mỗi môn 50 câu; tests/tin-congnghe9-ck1.js |
| #208 | Phiên N9-ck1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 9, GDCD 9 cuối kì I, mỗi môn 50 câu; tests/lsdl-gdcd9-ck1.js |
| #209 | Phiên N9-gk2-toan: ngân hàng Toán 9 giữa kì II, 100 câu; tests/toan9-gk2.js |
| #210 | Phiên UX9 · Con biết mình đã ôn đến đâu (X38–X40) |
| #211 | Phiên N9-gk2-van: ngân hàng Ngữ văn 9 giữa kì II, 77 câu; tests/van9-gk2.js |
| #212 | Phiên UX11 · Bảng câu ở màn kết quả (X42) |
| #214 | Phiên UX10 · Nhắc lịch thi và giờ ôn bằng lịch của điện thoại (X41) |
| #215 | Phiên UX12 · Báo cáo các tuần trước, sửa nhỏ (X43–X45) |
| #216 | Phiên N9-gk2-ta: ngân hàng Tiếng Anh 9 giữa kì II, 75 câu; tests/ta9-gk2.js |
| #217 | Phiên N9-gk2-khtn: ngân hàng KHTN 9 giữa kì II, 75 câu; tests/khtn9-gk2.js |
| #218 | Phiên UX14 · Ôn 10 câu theo chủ đề hay sai (X48) |
| #219 | Phiên N9-gk2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 9, GDCD 9 giữa kì II, mỗi môn 50 câu; tests/lsdl-gdcd9-gk2.js |
| #221 | Phiên UX9b · Sửa sau kiểm thử UX9 (X49) |
| #222 | Phiên N9-gk2-tin-congnghe: ngân hàng Tin học 9, Công nghệ 9 giữa kì II, mỗi môn 50 câu; tests/tin-congnghe9-gk2.js |
| #224 | Phiên N9-ck2-toan: ngân hàng Toán 9 cuối năm, 100 câu; tests/toan9-ck2.js |
| #225 | Phiên N9-ck2-van: ngân hàng Ngữ văn 9 cuối năm, 77 câu; tests/van9-ck2.js |
| #226 | Phiên N9-ck2-ta: ngân hàng Tiếng Anh 9 cuối năm, 75 câu; tests/ta9-ck2.js |
| #227 | Phiên N9-ck2-khtn: ngân hàng KHTN 9 cuối năm, 75 câu; tests/khtn9-ck2.js |
| #228 | Phiên N9-ck2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 9, GDCD 9 cuối năm, mỗi môn 50 câu; tests/lsdl-gdcd9-ck2.js |
| #229 | Sửa chuỗi 8 từ trùng sách lớp 8, 10: 6 script kiểm tra đề lớp 9 xanh lại |
| #231 | Phiên N9-gk1-toan: ngân hàng Toán 9 giữa kì I, 100 câu; tests/toan9-gk1.js |
| #232 | Phiên N9-gk1-van: ngân hàng Ngữ văn 9 giữa kì I, 74 câu; tests/van9-gk1.js |
| #233 | Phiên N9-ck2-tin-congnghe: ngân hàng Tin học 9, Công nghệ 9 cuối năm, mỗi môn 50 câu; tests/tin-congnghe9-ck2.js |
| #234 | Phiên N12-ck1-toan: ngân hàng Toán 12 cuối kì I, 75 câu; tests/toan12-ck1.js |
| #235 | Phiên N12-ck1-van: ngân hàng Ngữ văn 12 cuối kì I, 53 câu; tests/van12-ck1.js |
| #236 | Phiên N12-ck1-ta: ngân hàng Tiếng Anh 12 cuối kì I, 75 câu; tests/ta12-ck1.js |
| #237 | Phiên N12-ck1-vatli-hoahoc: ngân hàng Vật lí 12, Hoá học 12 cuối kì I, 100 câu; tests/vatli-hoahoc12-ck1.js |
| #238 | Phiên N9-gk1-ta: ngân hàng Tiếng Anh 9 giữa kì I, 75 câu; tests/ta9-gk1.js |
| #239 | Phiên N9-gk1-khtn: ngân hàng KHTN 9 giữa kì I, 75 câu; tests/khtn9-gk1.js |
| #240 | Phiên N12-ck1-sinhhoc-ktpl: ngân hàng Sinh học 12, GDKT&PL 12 cuối kì I, 100 câu; tests/sinhhoc-ktpl12-ck1.js |
| #241 | Phiên N12-ck1-lichsu-diali: ngân hàng Lịch sử 12, Địa lí 12 cuối kì I, 100 câu; tests/lichsu-diali12-ck1.js |
| #242 | Phiên N12-ck1-tin-congnghe: ngân hàng Tin học 12, Công nghệ 12 cuối kì I, 100 câu; tests/tin-congnghe12-ck1.js |
| #244 | Phiên N9-vao10-van: Ngữ văn thi thử vào 10, Đề 1–2 (đề tính điểm); tests/van9-vao10.js |
| #247 | Phiên N9-vao10-toan: Toán thi thử vào 10, Đề 1–4 (đề tính điểm); tests/toan9-vao10.js |
| #249 | Sửa chuỗi 8 từ trùng sách lớp 11: 15 script kiểm tra đề lớp 9, 12 xanh lại |
| #250 | Toán 9 cuối năm: viết lại lời giải câu riêng 13 (phần còn lại của bản làm trùng PR #249) |
| #251 | Phiên N9-gk1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 9, GDCD 9 giữa kì I, mỗi môn 50 câu; tests/lsdl-gdcd9-gk1.js |
| #252 | Phiên N9-vao10-toan-b: Toán thi thử vào 10, Đề 5–7 (đề tính điểm); tests/toan9-vao10.js |
| #253 | Phiên N9-gk1-tin-congnghe: ngân hàng Tin học 9, Công nghệ 9 giữa kì I, mỗi môn 50 câu; tests/tin-congnghe9-gk1.js |
| #254 | Toán 9 giữa kì II, cuối năm: viết lại hai lời giải trùng 8 từ với đề thi thử vào 10; toan9-gk2.js, toan9-ck2.js xanh lại |
| #255 | Phiên N9-vao10-van-b: Ngữ văn thi thử vào 10, Đề 3–4 (đề tính điểm); tests/van9-vao10.js |
| #256 | Phiên N9-vao10-toan-c: Toán thi thử vào 10, Đề 8–10 (đề tính điểm); tests/toan9-vao10.js |
| #257 | Phiên N9-vao10-van-c: Ngữ văn thi thử vào 10, Đề 5–6 (đề tính điểm); tests/van9-vao10.js |
| #258 | Phiên RS9: rà soát đề lớp 9, sửa lỗi nhỏ, bật khối 9 |
| #259 | Phiên N5-ck1-toan: ngân hàng Toán 5 cuối kì I, 100 câu; tests/toan5-ck1.js |
| #261 | Phiên N5-ck1-tv: ngân hàng Tiếng Việt 5 cuối kì I, 103 câu; tests/tv5-ck1.js |
| #262 | Phiên N5-ck1-ta: ngân hàng Tiếng Anh 5 cuối kì I, 75 câu; tests/ta5-ck1.js |
| #263 | Phiên N5-ck1-khoahoc: ngân hàng Khoa học 5 cuối kì I, 75 câu; tests/khoahoc5-ck1.js |
| #264 | Phiên N5-ck1-lsdl: ngân hàng Lịch sử và Địa lí 5 cuối kì I, 75 câu; tests/lsdl5-ck1.js |
| #265 | Phiên N5-ck1-tincn: ngân hàng Tin học và Công nghệ 5 cuối kì I, 50 câu; tests/tincn5-ck1.js |
| #266 | Phiên N12-gk2-toan: ngân hàng Toán 12 giữa kì II, 75 câu; tests/toan12-gk2.js |
| #267 | Phiên N12-gk2-van: ngân hàng Ngữ văn 12 giữa kì II, 50 câu; tests/van12-gk2.js |
| #269 | Phiên N12-ck2-van: ngân hàng Ngữ văn 12 cuối năm, 52 câu; tests/van12-ck2.js |
| #270 | Phiên N12-gk2-ta: ngân hàng Tiếng Anh 12 giữa kì II, 75 câu; tests/ta12-gk2.js |
| #271 | Phiên N12-gk2-vatli-hoahoc: ngân hàng Vật lí 12, Hoá học 12 giữa kì II, 100 câu; tests/vatli-hoahoc12-gk2.js |
| #272 | Phiên N12-gk2-sinhhoc-ktpl: ngân hàng Sinh học 12, GDKT&PL 12 giữa kì II, 100 câu; tests/sinhhoc-ktpl12-gk2.js |
| #273 | Phiên UX15 · Bài chính theo môn thi, dòng IOE cuối nhóm, thứ tự môn (X50, X51) |
| #274 | Phiên N12-gk2-lichsu-diali: ngân hàng Lịch sử 12, Địa lí 12 giữa kì II, 100 câu; tests/lichsu-diali12-gk2.js |
| #275 | Phiên N12-gk2-tin-congnghe: ngân hàng Tin học 12, Công nghệ 12 giữa kì II, 100 câu; tests/tin-congnghe12-gk2.js |
| #276 | Phiên N12-ck2-toan: ngân hàng Toán 12 cuối năm, 75 câu; tests/toan12-ck2.js |
| #277 | Phiên N12-ck2-ta: ngân hàng Tiếng Anh 12 cuối năm, 75 câu; tests/ta12-ck2.js |
| #278 | Phiên N12-ck2-vatli-hoahoc: ngân hàng Vật lí 12, Hoá học 12 cuối năm, 100 câu; tests/vatli-hoahoc12-ck2.js |
| #279 | Phiên N12-ck2-sinhhoc-ktpl: ngân hàng Sinh học 12, GDKT&PL 12 cuối năm, 100 câu; tests/sinhhoc-ktpl12-ck2.js |
| #280 | Phiên N12-ck2-lichsu-diali: ngân hàng Lịch sử 12, Địa lí 12 cuối năm, 100 câu; tests/lichsu-diali12-ck2.js |
| #281 | Phiên N12-ck2-tin-congnghe: ngân hàng Tin học 12, Công nghệ 12 cuối năm, 100 câu; tests/tin-congnghe12-ck2.js |
| #283 | Phiên N12-tn-toan: 4 đề Toán thi thử tốt nghiệp (đề tính điểm, 22 câu); tests/toan12-tn.js |
| #284 | Phiên N12-tn-toan-b: 3 đề Toán thi thử tốt nghiệp, Đề 5–7 (đề tính điểm, 22 câu) |
| #285 | Phiên N12-tn-toan-c: 3 đề Toán thi thử tốt nghiệp, Đề 8–10 (đề tính điểm, 22 câu) |
| #286 | Phiên N12-tn-van: 2 đề Ngữ văn thi thử tốt nghiệp (đề tính điểm, 8 câu); tests/van12-tn.js |
| #287 | Phiên N12-tn-van-b: 2 đề Ngữ văn thi thử tốt nghiệp, Đề 3–4 (thơ tám chữ, văn bản thông tin; đề tính điểm, 8 câu) |
| #288 | Phiên N12-tn-van-c: đề Ngữ văn thi thử tốt nghiệp, Đề 5 (bài kí, tản văn; đề tính điểm, 7 câu); rà năm đề |
| #290 | Phiên N12-tn-ta: 2 đề Tiếng Anh thi thử tốt nghiệp (đề tính điểm, 40 câu); tests/ta12-tn.js |
| #291 | Phiên N12-tn-ta-b: 2 đề Tiếng Anh thi thử tốt nghiệp, Đề 3–4 (đề tính điểm, 40 câu) |
| #292 | Phiên N12-tn-vatli: 4 đề Vật lí thi thử tốt nghiệp (đề tính điểm, 28 câu); tests/vatli12-tn.js |
| #293 | Phiên N12-tn-vatli-b: 4 đề Vật lí thi thử tốt nghiệp, Đề 5–8 (đề tính điểm, 28 câu) |
| #294 | Phiên N12-tn-hoahoc: 4 đề Hoá học thi thử tốt nghiệp (đề tính điểm, 28 câu); tests/hoahoc12-tn.js |
| #295 | Phiên N12-tn-hoahoc-b: 4 đề Hoá học thi thử tốt nghiệp, Đề 5–8 (đề tính điểm, 28 câu) |
| #296 | Phiên N12-tn-ta-c: 2 đề Tiếng Anh thi thử tốt nghiệp, Đề 5–6 (đề tính điểm, 40 câu) |
| #297 | Phiên N12-tn-ta-d: 2 đề Tiếng Anh thi thử tốt nghiệp, Đề 7–8 (đề tính điểm, 40 câu) |
| #301 | Phiên N12-tn-ta-e: 2 đề Tiếng Anh thi thử tốt nghiệp, Đề 9–10 (đề tính điểm, 40 câu); rà mười đề |
| #302 | Phiên N12-tn-sinhhoc: 4 đề Sinh học thi thử tốt nghiệp (đề tính điểm, 28 câu); tests/sinhhoc12-tn.js |
| #303 | Phiên N12-tn-sinhhoc-b: 4 đề Sinh học thi thử tốt nghiệp, Đề 5–8 (đề tính điểm, 28 câu) |
| #304 | Phiên N12-tn-lichsu: 4 đề Lịch sử thi thử tốt nghiệp (đề tính điểm, 28 câu); tests/lichsu12-tn.js |
| #306 | Phiên N12-tn-lichsu-b: 4 đề Lịch sử thi thử tốt nghiệp, Đề 5–8 (đề tính điểm, 28 câu) |
| #307 | Phiên N12-tn-diali: 4 đề Địa lí thi thử tốt nghiệp (đề tính điểm, 28 câu); tests/diali12-tn.js |
| #308 | Công cụ làm đề: xem kho, soát và ghép nháp trong vài giây; script kiểm tra nhanh hơn; sửa 4 script lỗi trên main |
| #309 | Phiên N7-ck1-toan: ngân hàng Toán 7 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/toan7-ck1.js |
| #310 | Phiên N7-ck1-van: ngân hàng Ngữ văn 7 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/van7-ck1.js |
| #311 | Phiên N7-ck1-ta: ngân hàng Tiếng Anh 7 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/ta7-ck1.js |
| #312 | Phiên N7-ck1-khtn: ngân hàng KHTN 7 cuối kì I (75 câu, 2 đề + đề ngẫu nhiên); tests/khtn7-ck1.js; soat-nhap.js không báo nhầm lời dặn chuẩn |
| #313 | Phiên N7-ck1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 7, GDCD 7 cuối kì I (mỗi môn 50 câu, 2 đề + đề ngẫu nhiên); tests/lsdl-gdcd7-ck1.js; ghep-de.js không ghi mục rỗng của đề ngẫu nhiên |
| #314 | Phiên N7-ck1-tin-congnghe: ngân hàng Tin học 7, Công nghệ 7 cuối kì I (mỗi môn 50 câu, 2 đề + đề ngẫu nhiên); tests/tin-congnghe7-ck1.js; ghep-de.js ghi đề của file mới trước đề thử nghiệm |
| #315 | Phiên N12-tn-diali-b: 4 đề Địa lí thi thử tốt nghiệp, Đề 5–8 (đề tính điểm, 28 câu) |
| #316 | Phiên N12-tn-ktpl: 3 đề GDKT&PL thi thử tốt nghiệp, Đề 1–3 (đề tính điểm, 28 câu) |
| #317 | Phiên N12-tn-ktpl-b: 2 đề GDKT&PL thi thử tốt nghiệp, Đề 4–5 (đề tính điểm, 28 câu) |
| #319 | Phiên 9u: điểm của đề tính điểm có câu tự luận theo phần app chấm (L47) |
| #320 | Phiên 9v: sửa chữ đè trong hai hình, đo chữ đè trong mọi hình của đề có sẵn (L48) |
| #321 | Phiên N8-ck1-toan: ngân hàng Toán 8 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/toan8-ck1.js; phạm vi các môn của ck1-l8 |
| #322 | Phiên N8-ck1-van: ngân hàng Ngữ văn 8 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/van8-ck1.js |
| #323 | Phiên N8-ck1-ta: ngân hàng Tiếng Anh 8 cuối kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/ta8-ck1.js |
| #325 | Phiên N8-ck1-khtn: ngân hàng KHTN 8 cuối kì I (75 câu, 2 đề + đề ngẫu nhiên); tests/khtn8-ck1.js |
| #326 | Phiên N8-ck1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 8, GDCD 8 cuối kì I (mỗi môn 50 câu, 2 đề + đề ngẫu nhiên); tests/lsdl-gdcd8-ck1.js |
| #327 | Phiên N8-ck1-tin-congnghe: ngân hàng Tin học 8, Công nghệ 8 cuối kì I (mỗi môn 50 câu, 2 đề + đề ngẫu nhiên); tests/tin-congnghe8-ck1.js |
| #328 | Phiên N12-tn-tin: 3 đề Tin học thi thử tốt nghiệp, Đề 1–3 (đề tính điểm, 28 câu; Phần I đều là phần chung như đề chính thức năm 2025, 2026); tests/tin12-tn.js |
| #330 | Phiên N12-tn-tin-b: 2 đề Tin học thi thử tốt nghiệp, Đề 4–5 (định hướng Khoa học máy tính; đề tính điểm, 28 câu); tests/tin12-tn.js |
| #331 | Phiên N12-tn-congnghe: 3 đề Công nghệ thi thử tốt nghiệp, Đề 1–3 (định hướng Công nghiệp; đề tính điểm, 28 câu); tests/congnghe12-tn.js |
| #332 | Phiên N12-tn-congnghe-b: 2 đề Công nghệ thi thử tốt nghiệp, Đề 4–5 (định hướng Nông nghiệp; đề tính điểm, 28 câu); tests/congnghe12-tn.js |
| #334 | Phiên RS12: rà soát đề lớp 12, bật khối 12 |
| #335 | Phiên N5-gk2-toan: ngân hàng Toán 5 giữa kì II (100 câu, 2 đề + đề ngẫu nhiên); tests/toan5-gk2.js; phạm vi của gk2-l5 |
| #336 | Phiên N5-gk2-tv: ngân hàng Tiếng Việt 5 giữa kì II (103 câu, 2 đề + đề ngẫu nhiên); tests/tv5-gk2.js |
| #337 | Phiên N5-ck2-toan: ngân hàng Toán 5 cuối năm (100 câu, 2 đề + đề ngẫu nhiên); tests/toan5-ck2.js; phạm vi của ck2-l5 |
| #338 | Phiên N5-ck2-tv: ngân hàng Tiếng Việt 5 cuối năm (103 câu, 2 đề + đề ngẫu nhiên); tests/tv5-ck2.js |
| #339 | Phiên N5-ck2-ta: ngân hàng Tiếng Anh 5 cuối năm (75 câu, 2 đề + đề ngẫu nhiên); tests/ta5-ck2.js |
| #340 | Phiên N5-ck2-khoahoc: ngân hàng Khoa học 5 cuối năm (75 câu, 2 đề + đề ngẫu nhiên); tests/khoahoc5-ck2.js |
| #341 | Phiên N5-ck2-lsdl: ngân hàng Lịch sử và Địa lí 5 cuối năm (75 câu, 2 đề + đề ngẫu nhiên); tests/lsdl5-ck2.js |
| #343 | Phiên N5-ck2-tincn: ngân hàng Tin học và Công nghệ 5 cuối năm (50 câu, 2 đề + đề ngẫu nhiên); tests/tincn5-ck2.js |
| #344 | Phiên RS5: rà soát đề lớp 5, bật khối 5 |
| #345 | Phiên UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…” (X62–X65) |
| #346 | Phiên 9w: CSDL thử của `run.sh` mã hoá UTF8 như Supabase (L49) |
| #349 | Phiên N5-gk1-toan: ngân hàng Toán 5 giữa kì I (100 câu, 2 đề + đề ngẫu nhiên); tests/toan5-gk1.js |
| #352 | Phiên 9y: phần tô của hình chia phần đạt 3:1 (L51) |
| #353 | Phiên 9z: Toán 5 viết km/h, m/s như sách; thang chấm câu viết Ngữ văn thi thử tốt nghiệp không lộ đáp án (L52, L53) |
| #354 | Phiên D1 · Gọn CLAUDE.md (220 KB → 76 KB) |
| #355 | Phiên N5-gk1-tv: ngân hàng Tiếng Việt 5 giữa kì I (103 câu, 2 đề + đề ngẫu nhiên); tests/tv5-gk1.js |
| #358 | Phiên 9aa: IOE là phần tự chọn (L54) |
| #361 | Phiên UX23a · Bài ôn: ôn theo chủ đề hay làm đề như thi (X66–X68) |
| #362 | Phiên UX23b · Hôm nay gợi ý một chủ đề, gần thi một đề (X66, X67) |
| #363 | Phiên BS4-toan-tv: bổ sung 52 câu cho 18 chủ đề ít câu của Toán 4, Tiếng Việt 4 (học kì II) |
| #364 | Phiên BS5-toan-tv: bổ sung 70 câu cho 19 chủ đề ít câu của Toán 5, Tiếng Việt 5 (học kì II) |
| #365 | Phiên BS4-5-ta: bổ sung 69 câu cho 20 chủ đề ít câu của Tiếng Anh 4, Tiếng Anh 5 (học kì II) |
| #366 | Phiên BS9-nho: bổ sung 51 câu cho 19 chủ đề ít câu của Ngữ văn 9, Toán 9, Tiếng Anh 9, Tin học 9, Công nghệ 9 (học kì II) |
| #367 | Phiên BS12: bổ sung 27 câu cho 13 chủ đề ít câu của Ngữ văn 12, Tiếng Anh 12, Hoá học 12, Sinh học 12, Công nghệ 12 (học kì II) |
| #368 | Phiên BS6-nho: bổ sung 33 câu cho 11 chủ đề ít câu của Ngữ văn 6, Toán 6, Tiếng Anh 6, Tin học 6, Công nghệ 6 (học kì II) |
| #369 | Phiên BS6-khtn: bổ sung 52 câu cho 16 chủ đề ít câu của KHTN 6 (học kì II) |
| #370 | Phiên BS9-khtn: bổ sung 94 câu cho 22 chủ đề ít câu của KHTN 9 (học kì II) |
| #371 | Phiên BS4-5-khoahoc: bổ sung 50 câu cho 20 chủ đề ít câu của Khoa học 4, Khoa học 5 (học kì II) |
| #372 | Phiên BS4-lsdl: bổ sung 55 câu cho 13 chủ đề ít câu của Lịch sử và Địa lí 4 (học kì II) |
| #373 | Phiên BS5-lsdl: bổ sung 85 câu cho 16 chủ đề ít câu của Lịch sử và Địa lí 5 (học kì II) |
| #374 | Phiên BS6-lsdl-a: bổ sung 70 câu cho 12 chủ đề ít câu của Lịch sử và Địa lí 6 (giữa kì II) |
| #375 | Phiên BS6-lsdl-b: bổ sung 60 câu cho 11 chủ đề ít câu của Lịch sử và Địa lí 6 (cuối năm) |
| #376 | Phiên BS9-lsdl: bổ sung 62 câu cho 13 chủ đề ít câu của Lịch sử và Địa lí 9 (học kì II) |
| #377 | Phiên BS4-tincn: bổ sung 70 câu cho 12 chủ đề ít câu của Tin học và Công nghệ 4 (học kì II) |
| #378 | Phiên BS5-tincn: bổ sung 50 câu cho 10 chủ đề ít câu của Tin học và Công nghệ 5 (học kì II) |
| #380 | Phiên N12-gk1-toan: ngân hàng Toán 12 giữa kì I, 75 câu; tests/toan12-gk1.js |
| #381 | Phiên N12-gk1-van: ngân hàng Ngữ văn 12 giữa kì I, 50 câu; tests/van12-gk1.js |
| #382 | Phiên N12-gk1-ta: ngân hàng Tiếng Anh 12 giữa kì I, 75 câu; tests/ta12-gk1.js |
| #384 | Phiên N12-gk1-vatli-hoahoc: ngân hàng Vật lí 12, Hoá học 12 giữa kì I, 100 câu; tests/vatli-hoahoc12-gk1.js |
| #385 | Phiên N12-gk1-sinhhoc-ktpl: ngân hàng Sinh học 12, GDKT&PL 12 giữa kì I, 100 câu; tests/sinhhoc-ktpl12-gk1.js |
| #386 | Phiên N12-gk1-lichsu-diali: ngân hàng Lịch sử 12, Địa lí 12 giữa kì I, 100 câu; tests/lichsu-diali12-gk1.js |
| #387 | Phiên N12-gk1-tin-congnghe: ngân hàng Tin học 12, Công nghệ 12 giữa kì I, 100 câu; tests/tin-congnghe12-gk1.js |
| #388 | Phiên N7-gk2-toan: ngân hàng Toán 7 giữa kì II, 112 câu; tests/toan7-gk2.js |
| #389 | Phiên N7-gk2-van: ngân hàng Ngữ văn 7 giữa kì II, 98 câu; tests/van7-gk2.js |
| #392 | Phiên N7-gk2-ta: ngân hàng Tiếng Anh 7 giữa kì II, 100 câu; tests/ta7-gk2.js |
| #393 | Phiên 9x: nhãn khối của kì thi xếp tăng dần (L50) |
| #394 | Phiên 9ab: `tests/so-bo-cham.js` so cả câu riêng của đề ngẫu nhiên, tự kiểm số câu; ý về câu riêng trong lời giao việc B2 (L55) |
| #395 | Phiên UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ (X54, X55) |
| #397 | Phiên N7-gk2-khtn: ngân hàng KHTN 7 giữa kì II, 82 câu; tests/khtn7-gk2.js |
| #398 | Phiên N7-gk2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 7, GDCD 7 giữa kì II, 100 câu; tests/lsdl-gdcd7-gk2.js |
| #399 | Phiên N7-gk2-tin-congnghe: ngân hàng Tin học 7, Công nghệ 7 giữa kì II, 100 câu; tests/tin-congnghe7-gk2.js |
| #401 | Phiên N7-ck2-toan: ngân hàng Toán 7 cuối năm, 100 câu; tests/toan7-ck2.js |
| #402 | Phiên UX23c · Lịch thi đếm chủ đề và đề; chi tiết kì thi một nút phụ (X69, X70) |
| #403 | Phiên UX16 · Làm dở, làm tiếp; lời khen đúng việc (X52, X61) |
| #404 | Phiên N7-ck2-van: ngân hàng Ngữ văn 7 cuối năm, 93 câu; tests/van7-ck2.js |
| #405 | Phiên UX20 · Môn học của con, khối 10–12 (X59) |
| #407 | Phiên N7-ck2-ta: ngân hàng Tiếng Anh 7 cuối năm, 100 câu; tests/ta7-ck2.js |
| #409 | Phiên UX24 · Dừng mà không mất lượt; chữ trên màn đúng việc (X71, X73–X76) |
| #410 | Phiên N7-ck2-khtn: ngân hàng KHTN 7 cuối năm, 71 câu; tests/khtn7-ck2.js |
| #411 | Phiên N7-ck2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 7, GDCD 7 cuối năm, 100 câu; tests/lsdl-gdcd7-ck2.js |
| #412 | Phiên N7-ck2-tin-congnghe: ngân hàng Tin học 7, Công nghệ 7 cuối năm, 100 câu; tests/tin-congnghe7-ck2.js |
| #413 | Phiên UX18 · Đề thi thử làm ra giấy (X56) |
| #414 | Phiên RS7: rà soát đề lớp 7, bật khối 7 |
| #415 | Phiên N8-gk2-toan: ngân hàng Toán 8 giữa kì II, 112 câu; tests/toan8-gk2.js |
| #416 | Phiên N8-gk2-van: ngân hàng Ngữ văn 8 giữa kì II, 94 câu; tests/van8-gk2.js |
| #417 | Phiên N8-gk2-ta: ngân hàng Tiếng Anh 8 giữa kì II, 100 câu; tests/ta8-gk2.js |
| #418 | Phiên N8-gk2-khtn: ngân hàng KHTN 8 giữa kì II, 83 câu; tests/khtn8-gk2.js |
| #420 | Phiên UX19 · Đường tới kì thi lớn (X57, X58) |
| #421 | Phiên N8-gk2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 8, GDCD 8 giữa kì II, 100 câu; tests/lsdl-gdcd8-gk2.js |
| #422 | Phiên UX21 · Làm đề bằng bàn phím (X60) |
| #424 | Phiên UI3 · Màu Cổ vịt, giao diện sáng mặc định, công tắc Sáng/Tối/Theo máy, màn chờ hải cẩu (PD làm code, chủ app chọn 11/12/2026) |
| #426 | Phiên N8-gk2-tin-congnghe: ngân hàng Tin học 8, Công nghệ 8 giữa kì II, 100 câu; tests/tin-congnghe8-gk2.js |
| #427 | Phiên UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra (X77–X79, X91) |
| #428 | Phiên N8-ck2-toan: ngân hàng Toán 8 cuối năm, 104 câu; tests/toan8-ck2.js |
| #429 | Phiên N8-ck2-van: ngân hàng Ngữ văn 8 cuối năm, 93 câu; tests/van8-ck2.js |
| #430 | Phiên UX26 · Bớt vẻ “app dựng sẵn”: biểu tượng nét thay emoji, nhãn chữ thường, thẻ chính khi tối, “Unit N” liền (X80–X82, X87) |
| #431 | Phiên UX27 · Một tên cho mỗi thứ trong tài khoản gia đình: “Phụ huynh”, tên gia đình sửa ở trang Tài khoản, năm học theo lịch mặc định (X83) |
| #432 | Phiên N8-ck2-ta: ngân hàng Tiếng Anh 8 cuối năm, 100 câu; tests/ta8-ck2.js |
| #434 | Phiên UX28 · Báo câu sai có người nhận, có hồi âm: lời cảm ơn nói câu đi đâu, câu con báo ở thẻ và hồ sơ của con, trang admin ghi số Pull Request (X84) |
| #435 | Phiên N8-ck2-khtn: ngân hàng KHTN 8 cuối năm, 74 câu; tests/khtn8-ck2.js |
| #436 | Phiên N8-ck2-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 8, GDCD 8 cuối năm, 122 câu; tests/lsdl-gdcd8-ck2.js |

</details>

## 2. Việc của chủ app (không tốn lượt Claude)

**Đang làm (từ 18/10/2026):**
1. **Supabase:**
   - Chạy một lần, nếu chưa chạy (SQL Editor → dán → Run; xem `docs/HUONG-DAN-SUPABASE.md`): `supabase/cap-nhat-k2.sql`, `supabase/cap-nhat-r1.sql` (sau Phiên R1), `supabase/cap-nhat-lich.sql` (sau PR #113), `supabase/cap-nhat-ux20.sql` (ngay sau khi Merge Pull Request của Phiên UX20; chưa chạy thì app vẫn chạy, chỉ chưa chọn được môn học cho con lớp 10–12), `supabase/cap-nhat-ux28.sql` (ngay sau khi Merge Pull Request của Phiên UX28; chưa chạy thì app vẫn chạy, chỉ chưa có ngày “Đã sửa”, lời cảm ơn cho con khi câu con báo đã sửa, ô số Pull Request ở trang admin).
   - Giữ gói Free đến khi bắt đầu thu tiền. Gói này không có sao lưu và dự án tự tạm dừng khi cả tuần không ai dùng, nên:
     - mỗi tuần vào Table Editor xuất CSV các bảng `families`, `profiles`, `results`, `exam_events`, `question_banks`, cất vào Google Drive;
     - dịp nghỉ dài (Tết, hè) vẫn mở app ít nhất mỗi tuần một lần; bị tạm dừng thì vào Supabase bấm Restore.
2. **Liên hệ:** điền `contactText`, `contactUrl` (ví dụ link Zalo) trong `js/config.js`, để người mở trang biết hỏi ai; muốn thẻ “Chưa có tài khoản?” ghi khác (ví dụ "Nhắn Zalo cho cô Lan để được mời") thì điền thêm `signupText`, `signupUrl`. `main` đang được bảo vệ: sửa trên GitHub thì chọn "Create a new branch… and start a pull request", rồi tự Merge.
3. **Ghi chỗ khó dùng** khi các con dùng thật, ghi tiếp đến khi mở dùng thử. Mỗi chỗ một dòng: ai dùng · màn hình · định làm gì · vướng ở đâu · khó chịu hay không làm được. Ghi chép đến 25/10 đã dùng cho UX1–UX8; ghi chép mới PD dùng cho các phiên UX tiếp theo (mục 4, 5 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md); đề xuất X50, X51 của PO ngày 1/11/2026 đã thành Phiên UX15). Bản rà giao diện ngày 18/10 ([CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), ảnh 1.x và 2.x đặt cạnh nhau) đã có đề xuất cho từng màn: khi ghi, xem con có vướng đúng những chỗ đó không, và thêm những chỗ khác.
4. **Đổi quyết định:** báo PO; PO sửa đoạn “Đã chốt” ở đầu file này rồi đồng bộ các tài liệu khác (như Phiên D0, PR #89).
5. **Theo dõi chạy thử:** tháng 6/2027 đã mở bán, nên đo ngay từ bây giờ xem gia đình có thật sự dùng: số gia đình được mời (từ tháng 3/2027 tính cả gia đình dùng thử), số lượt làm bài mỗi tuần, gia đình còn dùng sau 4 tuần. Cuối học kì I hỏi vài gia đình đang dùng, rồi trong tháng 4–5/2027 hỏi các gia đình dùng thử "app có đáng trả tiền không, khoảng bao nhiêu" (câu trả lời cất ở tài liệu riêng, không ghi số tiền vào repo). Ghi vào mục 5 "Nhật ký chạy thử" ở cuối file này.

**Thường xuyên:**

6. Rà đề mới: cho con làm thử; câu sai thì bấm “Báo câu này sai” ngay trong app (Phiên R1). Chủ app xem và xử lí ở trang admin → tab Câu bị báo (bản lưu trên máy: Quản trị → Dữ liệu → Chép để gửi). GitHub Issues chỉ còn cho chủ app.
   - Nếu chưa thử: L27 trên máy đang dùng (làm lại một đề đúng hết thì “Ôn câu sai” không còn câu của đề đó, PR #57); L29–L31 trên iPhone thật (PR #74; các bước ở mục 2 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md), Phiên 9h).
7. Trường báo lịch chính thức thì sửa ngày trong Khu phụ huynh → Lịch thi.
   - Cuối kì I năm nay (tra ngày 9/12/2026): lớp 5, 9, 12 kiểm tra Toán, Ngữ văn (lớp 5: Tiếng Việt) theo đề chung của Sở, ví dụ Hà Nội 18/12, TP.HCM 21–22/12, Hải Phòng 29/12 (bảng ở mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Lịch mặc định của app là khoảng dự kiến (lớp 5 từ 28/12/2026) và máy đang dùng không tự nhận ngày mới: nhắn các gia đình có con lớp 5, 9, 12 sửa ngày của kì “Kiểm tra cuối học kì I” theo thông báo của Sở và trường.
8. Trước khi mở dùng thử (cuối tháng 2/2027, sau B1): bật CAPTCHA (bước 8 của `docs/HUONG-DAN-SUPABASE.md`; Hostnames là tên miền mới).

**Chuẩn bị dùng thử (đầu tháng 3/2027) và bán (tháng 6/2027):**

9. Theo mốc ở đầu file; vì sao cần từng việc: mục 5 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md).
   - Trước 31/1/2027, chốt và báo PO:
     - cách mời gia đình dùng thử: mặc định chủ app tạo tài khoản ở `admin.html` như bây giờ, hợp với vài chục gia đình; muốn mở tự đăng kí thì đổi quyết định ở đầu file, cần thêm một phiên kĩ thuật (PO chốt 26/11/2026: giữ cách này);
     - ngày hết dùng thử (hết các kì thi năm học 2026–2027), để điền vào lời giao việc G0: PO chọn 30/6/2027 (ngày 26/11/2026; sau kì thi tốt nghiệp THPT dự kiến 11–12/6, có chỗ cho lịch thi lùi), đã điền vào G0, G1; chủ app muốn ngày khác thì báo PO;
     - có lên Supabase Pro ngay khi mở dùng thử không: gói Free không có sao lưu, dữ liệu của gia đình dùng thử chỉ còn bản CSV hằng tuần.
   - Cũng trước 31/1/2027: mua tên miền cho B1; nhờ người hiểu luật xem trước khung trang Quyền riêng tư (G0), vì dữ liệu là của trẻ em.
   - Tháng 2/2027, khi làm B1: gửi các gia đình đang dùng lời nhắn chuyển sang địa chỉ mới (mẫu ở Pull Request của B1); bật CAPTCHA (việc 8).
   - Tháng 3–4/2027: hỏi kế toán về thuế hộ, cá nhân kinh doanh, hóa đơn.
   - Giữa tháng 5/2027: chốt hạn mức gói Miễn phí, gói Gia đình và quyền lợi của gia đình dùng thử sau khi hết dùng thử, điền vào lời giao việc G1.
   - Sau G1 (cuối tháng 5/2027): thông báo website với Bộ Công Thương (online.gov.vn); lên Supabase Pro trước ngày mở bán.
   - Việc hành chính nào chưa xong thì lùi ngày mở bán; dùng thử vẫn chạy đến hết kì thi.

**Sách giáo khoa** (bộ Kết nối tri thức dùng thống nhất từ năm học 2026–2027; cách mở bản PDF và link từng cuốn: mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”):

10. Dò sách in năm 2026 là việc của các phiên DS (hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)), không phải của chủ app (chủ app yêu cầu 23/10/2026). Phiên làm đề không mở được sách thì ghi mã đề vào dòng “Đề chờ dò sách” ở mục 7, PO lập phiên DS. Từ 24/10/2026 chủ app tải file “SGK …” (mục “Phiên bản sách điện tử” của trang sách) của các cuốn ở bảng “Sách và link của từng phiên” chưa có trong repo riêng tư OnUp-Book, theo thứ tự hàng đợi, rồi gửi PO; PO đưa lên repo đó, các phiên đọc sách ở đó (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách đã tải sẵn”). Một phiên DS hai lần không mở được sách thì ghi một dòng ngay dưới đây (phiên, sách, lỗi, ngày) để chủ app tải cuốn đó trước.
    - OnUp-Book đã có sách lớp 4–12 (108 cuốn, đủ từ 1/11/2026; bảng “Sách đã có” trong README của OnUp-Book). Ba cuốn lớp 4, 6 thiếu nửa sau đã bù (25–26/10/2026).
11. Theo dõi danh mục sách chỉnh sửa cho năm học 2027–2028 (lần trước Bộ công bố ngày 26/12/2025); có danh mục thì báo PO để lập các phiên rà đề (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”). Phiên nào cần mục lục bản mới thì chủ app chép mục lục vào lời giao việc.

**Quy định kiểm tra:**

12. Theo dõi thông báo của Sở GD&ĐT (tỉnh mình; Hà Nội, TP.HCM) về đề kiểm tra định kì chung lớp 5, 9, 12 (Thông tư 89/2026/TT-BGDĐT, từ 1/12/2026): môn nào, cấu trúc đề, ngày kiểm tra cuối kì I (tháng 12/2026–1/2027). Có thì báo PO để ghi vào lời giao việc các khối đó (mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)).
   - PO tra ngày 26/11/2026: Thông tư 89 kí ngày 16/10/2026; Bộ đang lấy ý kiến dự thảo công văn hướng dẫn: Sở chọn không quá 3 môn mỗi khối mỗi đợt, năm học 2026–2027 khuyến khích lớp 5 Toán, Tiếng Việt, lớp 9 và 12 Toán, Ngữ văn, Ngoại ngữ 1 (Tiếng Việt, Ngoại ngữ chỉ phần viết), cuối kì I năm nay Sở báo trước ít nhất 2 tuần ([Giáo dục Việt Nam, 24/11/2026](https://giaoduc.net.vn/kiem-tra-theo-de-chung-voi-hoc-sinh-lop-5-9-12-du-kien-so-gddt-lua-chon-toi-da-3-mon-dot-post264246.gd)). TP.HCM: một hiệu trưởng THCS cho biết lớp 9 có đề chung Ngữ văn, Toán, Tiếng Anh, Khoa học tự nhiên; kiểm tra cuối kì I trong tháng 12/2026; lớp 5, 12 chưa rõ môn ([Công dân và Khuyến học, 7/11/2026](https://congdankhuyenhoc.vn/hoc-sinh-lop-5-9-12-thanh-pho-ho-chi-minh-kiem-tra-cuoi-hoc-ky-1-theo-de-chung-cua-so-17926110711495328.htm)).
   - PO quyết (chủ app giao chốt): giữ kho hiện có, theo ma trận của Công văn 7991; không làm đề riêng cho cuối kì I. Sở công bố ma trận đề chung thì chủ app gửi PO (lượt PO cũng tự tra); PO so với kho cuối năm lớp 5, 9, 12 trước 31/3/2027 và lập phiên bổ sung nếu lệch. Hà Nội, TP.HCM đã công bố (dòng dưới): việc so đã đến lượt PO. Ngày 9/12/2026 PO dời sớm hạn: so trước 15/1/2027, phiên bổ sung (nếu có) xong trước 6/4/2027 (3 tuần trước đợt kiểm tra chung cuối kì II của Hà Nội, 27/4/2027).
   - PO tra ngày 9/12/2026: Công văn 8677/BGDĐT-GDPT ngày 2/12/2026 bỏ giới hạn 3 môn, Sở tự quyết số môn. 8 tỉnh, thành đã công bố lịch kiểm tra chung cuối kì I: Hà Nội 18/12/2026, TP.HCM 21/12 (Tiếng Việt, Ngữ văn) và 22/12 (Toán), Hải Phòng 29/12, Đồng Nai 22–30/12, Thanh Hóa 5/1/2027, An Giang 8–9/1/2027, Lâm Đồng tháng 1/2027, Hà Tĩnh báo sau. Hà Nội, TP.HCM: lớp 9 Toán, Ngữ văn tự luận 90 phút; lớp 12 Toán trắc nghiệm, Ngữ văn tự luận 90 phút; lớp 5 Toán, Tiếng Việt có trắc nghiệm và tự luận. Cuối kì II: Hà Nội 27/4/2027; TP.HCM báo trong tháng 3/2027, thêm Tiếng Anh lớp 9, 12. Bảng, nguồn và chỗ lệch với kho của app: mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md).

## 3. Lộ trình khi làm tiếp

Mỗi dòng là **một phiên Claude Code riêng** (mở claude.ai/code, chọn repo `dunglnh/OnUp`, dán lời giao việc, xem Pull Request rồi Merge). Lời giao việc chỉ giữ cho phiên chưa làm: **phiên làm đề, dò sách, kĩ thuật cho đề ở hàng đợi, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): mở từ trên xuống**; phiên sửa lỗi ở mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); phiên khác ở mục 4 dưới đây. Phiên giao diện (UX, UI) có lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md) (bản 3.x: mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md)); chỗ lệch thành phiên sửa ngắn “b” (như UX3b, 9nb, 9ob). Thiết kế ở file Figma [OnUp](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=70-2) (bản 3.x: trang [Master 3.x](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=329-2)).

Đã xong (từng khối ở bảng “Tiến độ”, mục 1; từng Pull Request ở bảng “Đã xong”): lớp 4, 6 (27/10/2026); lớp 9 (2/11/2026, bật khối ở PR #258); lớp 12, 5 (6/12/2026, bật khối ở PR #334, #344); 16 phiên BS bổ sung câu cho chủ đề ít câu (4/12/2026). Thứ tự các phiên còn lại:

| Thứ tự | Hạn | Phiên | Cần trước | Ghi chú |
|---|---|---|---|---|
| 1 | 31/12/2026 | Lớp 7, 8 (mỗi khối 24 phiên làm đề); RS8. Đã xong 36/50 (bảng “Tiến độ” ở mục 1). Hàng đợi (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), mở từ trên xuống): N8-ck2-tin-congnghe (1), RS8, N7-gk1-* (6), N8-gk1-toan, -van, -ta, -khtn, -lsdl-gdcd, -tin-congnghe | | thứ tự khối, thứ tự kì trong mỗi khối và mốc kiểm tra: mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); các bước trước khi bật một khối: mục 7 (“Lớp 5, 7–12”) |
| 2 | 20/1/2027 (dự phòng đến 28/2/2027) | Lớp 10, 11 (mỗi khối 28 phiên làm đề); RS10, RS11; sửa lỗi các phiên rà soát tìm ra. Mỗi khối giữa kì II, cuối năm, rà soát, rồi cuối kì I, giữa kì I. Hàng đợi (sau các phiên lớp 7, 8): N10-gk2-* (7, lượt PO 11/12/2026), N10-ck2-* (7), RS10 (lượt PO 12/12/2026). Chưa có lời giao việc: lớp 10 cuối kì I, giữa kì I; lớp 11 (lượt PO sau) | UX20 (trước khi bật khối) | xong là đủ đề lớp 4–12 và rà xong; phần dự phòng cho sửa lỗi, rà đề, nghỉ Tết |
| 3 | 28/2/2027 | **G0 · Chuẩn bị dùng thử** → **B1 · Chuyển hosting sang Cloudflare Pages, repo riêng tư** | | trước khi mở dùng thử (đầu tháng 3/2027); lời giao việc ở mục 4 |
| 4 | 31/5/2027 | **B2 · Đề trả phí lên máy chủ** → B4 (bớt tải dữ liệu) → **G1 · Kích hoạt gói, màn hình Nâng cấp** | B1 | trong thời gian dùng thử, xong trước khi mở bán (tháng 6/2027); lời giao việc ở mục 4, B4 ở [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) mục 5 |
| 5 | 31/8/2027 | Rà đề theo sách chỉnh sửa năm 2027 (dự trù khoảng 15 phiên, theo danh mục Bộ công bố); Lịch 2027–2028 (khi Bộ, Sở công bố khung năm học); gộp bài ôn dạng trang vào ngân hàng | | trước năm học 2027–2028: khách mua từ tháng 6/2027 dùng đề cho năm học đó (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”) |
| — | trước 31/12/2026 | **Phiên UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra** (X77–X79, X91; PD tìm ra khi kiểm thử thiết kế UX18, UX19, UX21, 11/12/2026; đã làm ở PR #427, 11/12/2026, chờ kiểm thử thiết kế) | | lời giao việc ở mục 4 (PD viết 11/12/2026); đề xuất ở mục 4 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md), đoạn “Đợt UAT 11/12/2026”; chỉ đổi chữ, cách đếm; sửa `js/` nên chủ app Merge |
| — | trước 31/1/2027 | **Phiên UX26 · Bớt vẻ “app dựng sẵn”** (X80–X82, X87; chủ app chọn 11/12/2026; đã làm ở PR #430, 12/12/2026, chờ kiểm thử thiết kế) | UX18b | lời giao việc ở mục 4 (PD viết 11/12/2026); khung P1, P1b ở Figma; sửa `js/`, `css/` nên chủ app Merge |
| — | trước 31/1/2027 | **Phiên UX27 · Một tên cho mỗi thứ trong tài khoản gia đình** (X83; chủ app chọn 11/12/2026: vai ghi “Phụ huynh”; đã làm ở PR #431, 12/12/2026, chờ kiểm thử thiết kế) | UX26 | lời giao việc ở mục 4; khung K1–K4 ở Figma; chỉ bản đám mây; sửa `js/`, `admin.html` nên chủ app Merge |
| — | trước 28/2/2027 | **Phiên UX28 · Báo câu sai có người nhận, có hồi âm** (X84; chủ app chọn 11/12/2026, cả năm ý; đã làm ở PR #434, 12/12/2026, chờ kiểm thử thiết kế) | UX27 | lời giao việc ở mục 4; khung M1–M6 ở Figma; thêm cột ở `question_reports`: chủ app chạy `supabase/cap-nhat-ux28.sql` sau khi Merge |
| — | xét lại trước 28/2/2027 | **Đề thi thử vào 10 Tiếng Anh** (3 phiên N9-vao10-ta, hoãn) | | quy chế tuyển sinh năm 2027 (hay kế hoạch tuyển sinh của TP.HCM) còn môn Tiếng Anh thì lượt PO viết lời giao việc, xong trước 30/4/2027; bỏ môn thứ ba thì bỏ ba phiên (đoạn “Quyết định còn hiệu lực khi viết lời giao việc”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) |
| — | 15/1/2027 (so); 6/4/2027 (phiên bổ sung xong) | **So đề kiểm tra chung của Sở với kho cuối năm lớp 5, 9, 12** (lượt PO; phiên bổ sung nếu lệch) | | 8 tỉnh, thành đã công bố lịch, Hà Nội, TP.HCM có cấu trúc đề; Hà Nội kiểm tra chung cuối kì II ngày 27/4/2027 (việc 12 ở mục 2; mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) |
| — | khi có | **Sửa lỗi từ góp ý chạy thử**: QC ghi mã lỗi (tiếp theo L56) và lời giao việc phiên 9 + chữ cái ở [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) | | chen vào bất cứ lúc nào; gấp thì xếp vào bảng “Làm ngay” |

Đến 9/12/2026 còn khoảng 100 phiên trong kế hoạch: 89 phiên làm đề (lớp 7: 12, lớp 8: 18, lớp 10, 11: 56, đề thi thử vào 10 Tiếng Anh: 3, hoãn), 4 phiên rà soát, Lịch 2027–2028, gộp bài ôn dạng trang, G0, B1, B2, B4, G1 (mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Số này không tính phiên giao diện, phiên sửa lỗi, lượt kiểm thử thiết kế (chen vào theo nhu cầu, không có trong bảng mốc), phiên bổ sung theo đề chung của Sở (nếu có) và khoảng 15 phiên rà đề theo sách 2027. Cột Hạn là mốc kiểm tra theo nhịp (hạn theo kì thi trong ngoặc); nhịp đo được và cách lùi khi chậm ở mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): chậm hơn mốc quá một tuần thì PO báo chủ app. Phiên rà soát của mỗi khối không bỏ khi chậm.

Lưu ý: đến B1 (tháng 2/2027) repo vẫn công khai, ai cũng tải được trọn bộ đề (chủ app chấp nhận 18/10/2026); giữ đề thật sự cần B2, làm trước khi bán.

Không chạy cùng lúc hai phiên cùng sửa `js/app.js` hoặc `js/quiz.js`; các phiên N chỉ sửa file đề nên chạy xen được.

**Để sau, chỉ làm khi có nhu cầu thật:** nhập đề từ Excel (Phiên 6 cũ); tự đăng ký (xem lại khi chủ app chốt cách mời gia đình dùng thử, việc 9 ở mục 2); email để tự lấy lại mật khẩu; tài khoản giáo viên, lớp học (mục 7 của [THIET-KE-TAI-KHOAN.md](THIET-KE-TAI-KHOAN.md)).

**Mẹo tiết kiệm lượt dùng gói Pro:**
- Một phiên một việc, giao việc rõ ràng. Phiên càng dài càng tốn, vì mỗi lượt Claude đọc lại toàn bộ cuộc trò chuyện.
- Chỉ yêu cầu **một vòng** tự rà soát; nhiều vòng rà soát và phiên “điều phối” nhiều trợ lý là phần tốn nhất trước đây.
- Mỗi việc lớn mở một cuộc trò chuyện mới thay vì nói tiếp trong cuộc cũ.
- Xem mức “This week” ở Settings → Usage trước khi mở phiên; giới hạn tuần làm mới mỗi thứ Sáu khoảng 13:00.
- Merge từng Pull Request trước khi mở phiên sửa cùng file.
- Phiên cloud dùng chung giới hạn tuần của gói Pro với phần chat (credit cloud đã hết từ 16/10/2026). Phiên tự chạy và phiên mở tay chạy cùng lúc thì hết lượt nhanh hơn.
- Tài liệu càng dài thì phiên càng tốn, vì mỗi lượt gửi lại những gì đã đọc: phiên đọc theo đoạn (Quy định chung của các phiên N ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)), file này giữ ngắn (quy ước ở đầu file), CLAUDE.md giữ dưới 80 KB (mô tả chi tiết ở mục 9 của [TINH-NANG.md](TINH-NANG.md), các bước kiểm thử ở mục 4 của `tests/README.md`; Phiên D1).

## 4. Lời giao việc (dán nguyên vào phiên mới)

Chỉ giữ lời giao việc của phiên chưa làm (phiên UX, UI đã xong thì giữ đến khi kiểm thử thiết kế xong, mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), bản 3.x mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md), bản 4.x mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)). Phiên làm đề: mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); phiên sửa lỗi: mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md). Các phiên dưới đây theo thứ tự ở mục 3; bấm tên phiên để mở lời giao việc.

**Ghi tài liệu (Phiên D1, 26/11/2026; áp dụng cho mọi phiên, cả lời giao việc viết trước đó ghi “Sửa CLAUDE.md, mục …”):** phiên thêm, sửa tính năng ghi mô tả chi tiết vào mục 9 “Chi tiết cho người làm code” của [TINH-NANG.md](TINH-NANG.md) (mỗi tính năng một mục con cùng tên với mục ở CLAUDE.md), các bước kiểm thử của `tests/e2e.js`, `tests/supabase/cloud-e2e.js` vào mục 4 của `tests/README.md` (mỗi bước một mục con theo tên bước trong script); CLAUDE.md chỉ thêm quy tắc chung và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`).

<details><summary>Phiên UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra (PD tìm ra khi kiểm thử thiết kế 11/12/2026; trước 31/12/2026; đã làm ở PR #427, chờ kiểm thử thiết kế)</summary>

**Phiên UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra (X77–X79, X91)**
> Đọc CLAUDE.md (bảng chữ `TXT`; “Làm bài tập trung”, nhất là lượt dở và trang cả đề của đề tính điểm; “Chốt rời trang”; “Con biết mình đã ôn đến đâu”), mục 4 của docs/CAI-TIEN-UX-4X.md, đoạn “Đợt UAT 11/12/2026” (X77–X79, X91), và mục 6 của file đó (kiểm thử UX18, UX19, UX21 ngày 11/12/2026). Làm:
> - **X77:** lượt dở của đề làm ra giấy (trang cả đề, lượt dở `all: true`) ghi ở thẻ làm tiếp `#todayResume` của Hôm nay và thẻ `#qResume` của màn mở đề: “Bạn đang làm đề ra giấy, còn 120 phút.” (không đếm câu; không có giờ thì chỉ “Bạn đang làm đề ra giấy.”). Chữ mới ở cả hai cột `TXT`.
> - **X78:** hộp rời đề `#leaveBox` khi làm như thi đề tính điểm có câu tự luận đếm như hộp nộp bài (`essayLeft`): còn câu chấm tự động trống thì giữ “Câu chưa làm tính là sai.”; chỉ còn câu tự luận thì “Bạn chấm N câu tự luận ngay sau khi nộp.”. Link “Để sau” (`#leaveLater`) giữ nguyên.
> - **X79:** “gần nhất” của thẻ `#bigExam`, dòng `.kid-ev.big` ở thẻ của con và dòng thi thử của tin nhắn tuần (`reportMsg`) lấy cả kết quả tự chấm: đề có cả hai phần thì cộng như màn kết quả; đề chỉ có tự luận thì lấy điểm tự chấm và ghi “(tự chấm)”, ví dụ “gần nhất 7,5/10 (tự chấm)”.
> - **X91:** ôn luyện, sau Kiểm tra (`S.checked`) không vẽ dòng phím `#qzKeys` (lúc đó phím số không đổi được đáp án; Enter vẫn sang câu tiếp). Làm như thi giữ như cũ.
> - Không đổi cách lưu kết quả, khóa lưu, dữ liệu.
>
> Xong khi:
> - An làm như thi “Toán 9 · Thi thử vào 10 · Đề 1” rồi bỏ dở: Hôm nay và màn mở đề ghi “Bạn đang làm đề ra giấy, còn … phút.”, không còn “0/15 câu”;
> - rời đề đó bằng link: hộp ghi “Bạn chấm 15 câu tự luận ngay sau khi nộp.”; đề còn câu chấm tự động trống thì vẫn có “Câu chưa làm tính là sai.”;
> - An tự chấm xong đề đó: `#bigExam`, thẻ của con, tin nhắn tuần có “gần nhất …/10 (tự chấm)”; Linh (Vật lí 12, 6,5/10) giữ như cũ;
> - máy tính 1366 × 768, ôn luyện: gõ 2 rồi Enter thì không còn `#qzKeys`; sang câu sau, gõ phím lại thấy dòng;
> - `tests/e2e.js`: thêm kiểm tra vào bước UX18, UX19, UX21 (mục 4.50, 4.51, 4.52 của tests/README.md); bước UX16, UX24 vẫn qua; `tests/supabase/cloud-e2e.js` in CLOUD E2E OK;
> - 360px sáng, tối: `audit` sạch.
>
> Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.7, 9.11, 9.14), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id mới nếu có. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái và dòng của phiên ở mục 3 (“đã làm ở PR #…, chờ kiểm thử thiết kế”).

</details>

<details><summary>Phiên UX26 · Bớt vẻ “app dựng sẵn” (chủ app chọn 11/12/2026; PD vẽ khung P1, P1b; sau UX18b, trước 31/1/2027; đã làm ở PR #430, chờ kiểm thử thiết kế)</summary>

**Phiên UX26 · Bớt vẻ “app dựng sẵn” (X80–X82, X87)**
> Đọc CLAUDE.md (“Quy ước code”: màu chỉ dùng token, đoạn chữ và `.label`, `nb()`; “Trang "Hôm nay" và thanh tab của học sinh”), mục “Phiên UX26” của docs/CAI-TIEN-UX-4X.md (X80–X82, X87, “Chủ app chọn 11/12/2026”, “Xong khi”), khung P1, P1b ở section UX26 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=475-5479). Sửa `css/app.css`, `js/app.js`, `js/quiz.js`; cả hai bản:
> - **X80, biểu tượng nét thay emoji:** vẽ bằng `ICO()` như `P_TARGET` (UX19). Thêm `P_FLAME = '<path d="M12 21a6 6 0 0 0 6-6c0-3.5-2.5-5.5-3.5-8.5-1.5 2-2.5 3-3.5 3 .5-2.5-.5-4.5-2-6.5 0 4-3 6.5-3 12a6 6 0 0 0 6 6z"/>'` và `P_AWARD = '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>'` (đường vẽ của icon/flame, icon/award ở Figma). Chuỗi ngày (`streakPanel`, `.fire`): ngọn lửa 24px màu `--sun` thay 🔥. Huy hiệu (`badges`, `badgePanel`): mục tiêu “Hết bài ôn” dùng `P_TARGET`, huy hiệu chuỗi dùng `P_AWARD` (thay 🎯, 🏅, 🏆), 24px màu `--muted` ở `.bdg-ic`; chip “Đã có” (`.badge.on`) biểu tượng 16px theo màu chữ; `#newBadge` bỏ 🎉, đầu dòng là `P_AWARD` 20px. Trường `icon` của huy hiệu thành tên biểu tượng; mã huy hiệu (`streak3`, `exam:<mã kì thi>`), tên, khóa `ontap_badges_v1` giữ nguyên. Emoji chỉ còn ở hình đại diện, lời chào.
> - **X81, nhãn chữ thường:** `.label` 14px (.875rem), đậm 600, `--muted`, bỏ `text-transform`, `letter-spacing`. Chữ của nhãn trong code đã viết thường đầu câu: không đổi chữ. `.label.as-is` không còn tác dụng (bỏ lớp ở các chỗ đang dùng hay giữ đều được). Màu nhãn trong `.hero` theo ý dưới.
> - **X82, thẻ chính ở chế độ tối:** chỉ hai khối tối của `:root` (nên thêm token như `--hero-bg`, `--hero-ink`, `--hero-line`, `--hero-accent`): mọi `.hero` (thẻ bài chính `#today`, màn mở đề, “Chào mừng”…) nền `--brand-soft`, viền 1px `--brand`, chữ `--ink`; nhãn, link (`.linkbtn`), biểu tượng của nút, viền nút viền (`.btn.ghost`) màu `--brand`; nút chính vàng giữ nguyên. Chế độ sáng, bản in, `.hero.done` không đổi.
> - **X87:** `nb()` (bản giống nhau ở js/app.js, js/quiz.js) giữ liền “Unit N” như “Đề N”: khoảng trắng sau “Unit” thành khoảng trắng không ngắt khi theo sau là số.
>
> Xong khi: theo “Xong khi” ở docs/CAI-TIEN-UX-4X.md. Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.7, 9.15, 9.22), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md sửa câu “`.label` viết hoa chỉ chữ cố định…” theo quy tắc mới, thêm quy tắc “biểu tượng vẽ bằng `ICO()`, không dùng emoji làm biểu tượng (emoji chỉ ở hình đại diện, lời chào)”, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js`, `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối (Hôm nay, chuỗi ngày, huy hiệu, màn mở đề), chép sang docs/hinh-ux26/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái, dòng của phiên ở mục 3 và khối này (“đã làm ở PR #…, chờ kiểm thử thiết kế”).

</details>

<details><summary>Phiên UX27 · Một tên cho mỗi thứ trong tài khoản gia đình (chủ app chọn 11/12/2026; PD vẽ khung K1–K4; sau UX26, trước 31/1/2027; đã làm ở PR #431, chờ kiểm thử thiết kế)</summary>

**Phiên UX27 · Một tên cho mỗi thứ trong tài khoản gia đình (X83)**
> Đọc CLAUDE.md (“Bản đám mây (SupabaseStore)”, “Chọn hồ sơ và nhập PIN”, “Khu phụ huynh gọn lại”, “Bắt đầu và chuyển máy cho con”; gọi người đang dùng app là “bạn”), mục “Phiên UX27” của docs/CAI-TIEN-UX-4X.md (X83, “Chủ app chọn 11/12/2026”, “Xong khi”), khung K1–K4 ở section UX27 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=488-5782). Chỉ bản đám mây, bản lưu trên máy giữ như cũ; sửa `js/app.js`, `admin.html`, có thể thêm một hằng năm học ở `data/calendar-2026-2027.js`. Không đổi máy chủ, dữ liệu (`families.display_name`, `school_year` giữ nguyên):
> - **Tên vai:** người lớn ghi “Phụ huynh” ở mọi chỗ (ô ở “Ai đang học?”, tiêu đề bước nhập, trang Tài khoản, “Khu phụ huynh”), đọc từ tên của người dùng ảo `Phụ huynh`, không viết cứng ở từng màn, để sau này thêm vai “Giáo viên” cùng kiểu. Ô “Mật khẩu của bố mẹ” (bước nhập `#pwIn`, hộp đăng xuất `#outPw`) thành “Mật khẩu”; “Nhập mật khẩu của bố mẹ để xác nhận…” thành “Nhập mật khẩu để xác nhận…”. Câu nói với con giữ “bố mẹ”. Câu nói với người lớn xưng “bạn”, không gọi tên vai: “Chưa có hồ sơ con. Chọn “Phụ huynh” để thêm hồ sơ cho con.”; thẻ Hồ sơ con “…thì giữ kín mật khẩu đăng nhập.”; màn đăng nhập “Đăng nhập bằng tài khoản OnUp cấp cho gia đình. Sau đó con chọn hồ sơ của mình để học.”
> - **K1, “Ai đang học?” (`renderLogin`):** bỏ nhãn nhóm “Bố mẹ”; ô Phụ huynh đứng riêng, cách nhóm Con 24px; giữ nhãn “Con”.
> - **K2, bước nhập (`renderEnter`):** dòng dưới “Phụ huynh” chỉ còn tên gia đình (trống thì không có dòng), bỏ tên đăng nhập. Ô `username` ẩn cho trình quản lí mật khẩu giữ nguyên.
> - **K3, trang Tài khoản (`renderCloudAccount`):** dòng dưới “Phụ huynh” là tên gia đình. Thẻ mới `section.panel#famBox` “Tài khoản gia đình” ngay sau đầu trang: “Tên đăng nhập” chỉ để xem (`Store.username()`) kèm dòng “OnUp tạo khi mời gia đình, không đổi được.”; ô `#famName` “Tên gia đình” (tối đa 80 kí tự, gợi ý “Ví dụ: Nhà Bin”), dòng “Hiện ở “Ai đang học?” và đầu Khu phụ huynh.”, nút thường `#famSave` “Lưu” (`Store.setSettings({ schoolName })`, toast “Đã lưu”). Các thẻ sau giữ nguyên.
> - **K4, Cài đặt (`renderAdmin`, tab Cài đặt):** bỏ thẻ `#infoBox` “Thông tin chung”; dòng Tài khoản ghi “Tên gia đình, mật khẩu, mã mở nhanh, đăng xuất khỏi máy này”. Lịch thi của bản đám mây ghi năm học theo lịch mặc định (một hằng, ví dụ ở đầu data/calendar-2026-2027.js), không đọc `school_year`.
> - **admin.html:** nhãn “Tên hiển thị (không bắt buộc)” thành “Tên gia đình (phụ huynh sửa được)”; “Chưa có tên hiển thị” thành “Chưa có tên gia đình”; chỗ khác nói về `display_name` cũng gọi “tên gia đình”.
>
> Xong khi: theo “Xong khi” ở docs/CAI-TIEN-UX-4X.md. Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.8, 9.9, 9.10, 9.21), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md sửa câu về người dùng ảo `Phụ huynh` (“trên giao diện gọi là “Khu phụ huynh””) cho khớp, thêm quy tắc tên vai, giữ dưới 80 KB. Chạy `node tests/supabase/admin-test.mjs`, `node tests/supabase/store-test.mjs`, `node tests/supabase/cloud-e2e.js`, `node tests/e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux27/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái, dòng của phiên ở mục 3 và khối này.

</details>

<details><summary>Phiên UX28 · Báo câu sai có người nhận, có hồi âm (chủ app chọn 11/12/2026, cả năm ý; PD vẽ khung M1–M6; sau UX27, trước 28/2/2027; đã làm ở PR #434, chờ kiểm thử thiết kế)</summary>

**Phiên UX28 · Báo câu sai có người nhận, có hồi âm (X84)**
> Đọc CLAUDE.md (“Báo câu sai”, “Bản đám mây (SupabaseStore)”, nhất là đoạn “Grant khi thêm bảng, cột, hàm”; bảng chữ `TXT`), mục “Phiên UX28” của docs/CAI-TIEN-UX-4X.md (X84, “Chủ app chọn 11/12/2026”, “Xong khi”), khung M1–M6 ở section UX28 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=490-6104). Sửa `js/app.js`, `js/quiz.js` (`TXT`), `js/store-supabase.js`, `admin.html`, `supabase/`; ý M2–M5 chỉ bản đám mây:
> - **Máy chủ:** file `supabase/cap-nhat-ux28.sql` (chạy lại được), sửa cả `schema.sql`: `question_reports` thêm `fixed_pr integer` (trống hoặc > 0) và `status_at timestamptz` (trigger `before update` ghi `now()` khi `status` đổi); `grant update (status, fixed_pr)` cho `authenticated`, chính sách `qr_update` vẫn chỉ cho chủ app (gia đình không ghi được hai cột này). Thêm kiểm tra vào `tests/supabase/rls-test.sql`, sửa `tests/supabase/fake-backend.js` cho khớp; `js/store-supabase.js` đọc hai cột vào `Store.reports()` (`fixedPr`, `statusAt`). Chủ app chưa chạy file thì app vẫn chạy: không có ngày “Đã sửa”, không có dòng cho con, trang admin không có ô số PR.
> - **M1, lời cảm ơn:** gửi xong ghi “Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong.”; bản lưu trên máy “Cảm ơn bạn! Nhờ bố mẹ hoặc thầy cô gửi câu này cho OnUp.”; cả hai cột `TXT` (tiếng Anh: “Thanks! OnUp will check this question and tell your parents when it is fixed.”, “Thanks! Ask your parents or teacher to send this question to OnUp.”).
> - **M2, thẻ của con ở Các con (`kidCard`):** dòng nhỏ `span.kid-rp` có lá cờ: “An báo 2 câu sai · OnUp đã sửa 1” (chưa sửa câu nào: “· OnUp đang xem”; sửa hết: “· OnUp đã sửa cả 2”), khi con còn câu “Mới” hoặc có câu đổi trạng thái trong 14 ngày. Chỉ để xem: chạm thẻ vẫn mở hồ sơ của con.
> - **M3, hồ sơ của con (`renderReport`):** mục `section.panel#rpReports` “Câu An báo sai” (không in) sau “Gợi ý ôn tuần sau”: mỗi câu tên đề (`bankName`), câu (tối đa hai dòng), lí do và ngày báo, nhãn “Chờ xem” / “Đã sửa 11/12” (ngày từ `status_at`; chưa có thì “Đã sửa”) / “Giữ nguyên”; dòng cuối “OnUp xem từng câu. Câu sửa xong thì An thấy lời cảm ơn khi mở app. Câu đúng rồi thì ghi “Giữ nguyên”.” Cài đặt › Chuyển dữ liệu và sao lưu chỉ còn câu Phụ huynh tự báo khi xem thử (không có câu nào thì không có mục, dòng tóm tắt bỏ “xem câu đã báo sai”).
> - **M4, Hôm nay của con (`renderToday`):** câu con báo có `status = fixed`, có `status_at`, mà máy này chưa báo thì sau lời chào có `div.fb.ok#fixedNote`: một câu “Câu bạn báo ở <tên đề> đã được sửa. Cảm ơn bạn!”, nhiều câu “N câu bạn báo đã được sửa. Cảm ơn bạn!”. Hiện một lần (localStorage `ontap_fixed_seen_v1`: mã con → mã báo cáo đã hiện; bọc try/catch). Câu “Giữ nguyên” không báo cho con.
> - **M5, admin.html, tab Câu bị báo:** nút chính “Chép cho phiên sửa đề” (chép mọi câu đang lọc có trạng thái Mới; mỗi câu: mã đề, file, mã câu, số lượt báo, lí do, ghi chú, chữ câu; toast “Đã chép N câu”); mỗi câu “Đã sửa…” (nút thường) mở hộp: ô “Số Pull Request đã gộp vào main” (số, không bắt buộc), dòng “Gia đình thấy “Đã sửa <ngày>”; con thấy lời cảm ơn khi mở app.”, nút “Ghi đã sửa”, “Thôi”; “Bỏ qua” đổi chữ thành “Giữ nguyên” (nút viền; trạng thái vẫn `rejected`). Câu đã sửa ghi “Đã sửa · PR #… · <ngày>”. Lời dặn đầu tab theo khung M5.
> - **M6, bản lưu trên máy, Quản trị › Dữ liệu:** dòng “Các câu học sinh đã báo trên máy này. Chép rồi gửi cho OnUp:” rồi link `contactText` (`contactUrl` của js/config.js); văn bản chép có dòng liên hệ. Không có cách liên hệ thì “Chép rồi gửi cho người làm đề (Zalo, tin nhắn).”
>
> Xong khi: theo “Xong khi” ở docs/CAI-TIEN-UX-4X.md. Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.6, 9.7, 9.8, 9.21), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md sửa đoạn “Báo câu sai” (cột mới, `#rpReports`, `#fixedNote`, khóa `ontap_fixed_seen_v1`) và danh sách `supabase/cap-nhat-*.sql`, giữ dưới 80 KB. Chạy `sh tests/supabase/run.sh` (máy không có PostgreSQL thì ghi rõ trong Pull Request), `node tests/supabase/admin-test.mjs`, `store-test.mjs`, `cloud-e2e.js`, `node tests/e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux28/. Việc của chủ app sau khi Merge: chạy `supabase/cap-nhat-ux28.sql` (ghi vào mục 2 và mô tả Pull Request). Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái, dòng của phiên ở mục 3 và khối này.

</details>


<details><summary>Phiên G0 · Chuẩn bị dùng thử: Điều khoản, Quyền riêng tư, dòng dùng thử (tháng 2/2027, trước B1; xong trước khi mở dùng thử)</summary>

**Phiên G0 · Chuẩn bị dùng thử: Điều khoản, Quyền riêng tư, dòng dùng thử** (tháng 2/2027, trước B1; xong trước khi mở dùng thử)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Dùng thử miễn phí đến: 30/6/2027 (PO chọn ngày 26/11/2026, sau kì thi tốt nghiệp THPT; chủ app muốn ngày khác thì sửa trước khi dán). Không đổi gói, bảng plans, Store.can.
> - **Trang tĩnh** dieu-khoan.html và quyen-rieng-tu.html: nội dung khung theo Luật Bảo vệ dữ liệu cá nhân 2025 (hiệu lực 1/1/2026), để chủ app sửa lời trước khi Merge:
>   - app chỉ thu những gì ở mục “Bảo mật và quyền riêng tư” của docs/HUONG-DAN-SUPABASE.md: tên đăng nhập, tên hiển thị của gia đình; tên, hình, khối, lớp của hồ sơ con do phụ huynh tạo (con lớp 10–12 thêm môn học lựa chọn, môn thi tốt nghiệp tự chọn: Phiên UX20); kết quả làm bài; câu bị báo sai; ghi chú của chủ app về tài khoản (ví dụ cách liên lạc); không có email, số điện thoại, ngày sinh, ảnh của trẻ;
>   - dùng để con ôn và để bố mẹ theo dõi; lưu trên Supabase (Singapore); chủ app không xem bài làm của các con;
>   - phụ huynh xóa hồ sơ con trong Khu phụ huynh, nhờ chủ app xóa cả tài khoản; liên hệ theo contactText, contactUrl của js/config.js;
>   - dùng thử miễn phí đến ngày ở trên, sau đó có gói trả phí (không ghi giá).
> - Hai trang dùng css/app.css và fonts/, mở được khi chưa đăng nhập, có link về trang chính (có vào FILES của sw.js hay không theo mục “Chạy khi mất mạng” của CLAUDE.md; có thì tăng VERSION). Link tới hai trang ở màn đăng nhập (dưới thẻ “Chưa có tài khoản?”), Khu phụ huynh → Cài đặt, và cuối lời nhắn gửi phụ huynh ở trang admin (shareText).
> - **Dòng dùng thử:** js/config.js thêm trialText; có chữ thì mục Các con và Cài đặt của Khu phụ huynh hiện một dòng nhỏ (ví dụ "Bạn đang dùng thử miễn phí đến hết các kì thi năm học 2026–2027."), để trống thì không hiện. Học sinh không thấy dòng này.
>
> Chạy tests/e2e.js, tests/supabase/admin-test.mjs, store-test.mjs, cloud-e2e.js đến khi in OK, chụp ảnh 360px sáng/tối, chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm sau khi Merge (điền trialText, sửa lời hai trang).

</details>

<details><summary>Phiên B1 · Chuyển hosting sang Cloudflare Pages, repo riêng tư (tháng 2/2027, sau G0; xong trước khi mở dùng thử)</summary>

**Phiên B1 · Chuyển hosting sang Cloudflare Pages, repo riêng tư** (tháng 2/2027, sau G0; xong trước khi mở dùng thử)
> Đọc CLAUDE.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Viết docs/HUONG-DAN-CLOUDFLARE.md từng bước cho chủ app:
> 1. Tạo Cloudflare Pages từ repo (không có bước build, thư mục gốc).
> 2. Gắn tên miền riêng.
> 3. Chuyển repo OnUp sang riêng tư.
> 4. Tạo một repo công khai nhỏ cùng tên đường dẫn cũ, chỉ có trang báo "OnUp đã chuyển sang <địa chỉ mới>" và tự chuyển hướng, để gia đình mở địa chỉ cũ vẫn tìm được. Trang này gỡ service worker cũ trên máy học sinh.
> 5. Nếu đã bật CAPTCHA: thêm tên miền mới vào Hostnames của Turnstile (bước 8 của docs/HUONG-DAN-SUPABASE.md).
> 6. Lời nhắn mẫu để chủ app gửi các gia đình đang dùng, trước ngày chuyển: mở app một lần khi có mạng để bài làm gửi hết lên máy chủ; sau ngày chuyển thì mở địa chỉ mới, đăng nhập lại (chọn lại “Ghi nhớ trên máy này”), đặt lại mã mở nhanh, thêm lại vào Màn hình chính. Kết quả đã gửi lên máy chủ vẫn còn; những gì chỉ lưu trên máy (đăng nhập ghi nhớ, mã mở nhanh, lịch sử câu của đề ngẫu nhiên) không theo sang địa chỉ mới.
>
> Kiểm tra trong code: mọi đường dẫn đều tương đối; phạm vi của sw.js, start_url của manifest, admin.html chạy đúng ở tên miền mới; Supabase không cần đổi gì (nếu cần thì ghi rõ). Sửa mục "Triển khai" của CLAUDE.md. Chạy tests/e2e.js và tests/supabase/cloud-e2e.js, chỉ tự rà soát một vòng, rồi mở Pull Request.

</details>

<details><summary>Phiên B2 · Đề trả phí lên máy chủ (tháng 3–4/2027, sau B1, trong thời gian dùng thử; xong trước G1)</summary>

**Phiên B2 · Đề trả phí lên máy chủ** (tháng 3–4/2027, sau B1, trong thời gian dùng thử; xong trước G1)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Sau khi B1 đã gộp và repo đã riêng tư.
> - Đề thử (cờ free_trial: đề số 1 mỗi môn mỗi kì, hoặc theo hạn mức chốt lúc bán) và bài ôn dạng trang vẫn là file tĩnh trong data/ và modules/. Câu hỏi của các đề còn lại chỉ nằm trong bảng paid_banks (supabase/banks-to-sql.js sinh SQL, chủ app chạy).
> - Danh mục đề (tên, số câu) vẫn công khai để vẽ danh sách và nút Nâng cấp. Câu hỏi đề trả phí tải từ paid_banks khi mở (RLS theo gói, Store.can("bank:<mã>")), lưu lại trên máy cho lần sau, mất mạng vẫn làm được đề đã tải.
> - Trong thời gian dùng thử gói Miễn phí vẫn đọc được mọi đề (plans.all_banks), nên gia đình dùng thử chỉ thấy đề tải từ máy chủ, không mất đề nào; G1 mới đổi hạn mức.
> - Bản lưu trên máy chỉ có đề thử.
> - Gỡ câu hỏi đề trả phí khỏi data/; tests/kiem-tra-de.js kiểm cả SQL sinh ra.
> - Đề ngẫu nhiên có câu riêng, chỉ ghi ở mục của đề ngẫu nhiên trong file câu hỏi: 3 620 câu ở 92 đề ngày 4/12/2026; phiên BS, nhiều phiên N chỉ thêm câu riêng, nên số này còn tăng (L55 ở mục 1 của docs/SUA-LOI-CHAY-THU.md). supabase/banks-to-sql.js hiện bỏ mọi đề ngẫu nhiên, cả câu riêng (chú thích “app tự gộp từ các đề cố định” đã cũ từ Phiên N1): gỡ câu hỏi khỏi data/ theo SQL đó thì đề trộn chỉ còn câu của đề cố định, “Ôn chủ đề” mất hơn nửa số chủ đề đủ 10 câu. Đưa cả câu riêng lên máy chủ, ví dụ mỗi đề ngẫu nhiên có câu riêng là một dòng paid_banks chỉ chứa câu riêng, app gộp với các đề trong from như Store.loadBank. Kiểm tra SQL sinh ra đếm đủ mọi câu của data/banks/ (câu của đề cố định và câu riêng của đề ngẫu nhiên), trừ đề thử còn để ở data/.
> - Sửa mục “Thêm đề có sẵn” của CLAUDE.md và Quy định chung của các phiên N (mục 7 của docs/KE-HOACH-NOI-DUNG.md) theo cách thêm đề sau B2, để các phiên làm đề còn lại (đề lùi sang tháng 3–8/2027 theo cách lùi ở mục 4 của file đó, Lịch 2027–2028) vẫn chạy được.
>
> Chạy đủ các bộ kiểm thử, chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm.

</details>

<details><summary>Phiên G1 · Kích hoạt gói, màn hình Nâng cấp (tháng 5/2027, sau B2, B4; xong trước khi mở bán tháng 6/2027)</summary>

**Phiên G1 · Kích hoạt gói, màn hình Nâng cấp** (tháng 5/2027, sau B2, B4; xong trước khi mở bán tháng 6/2027)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Hạn mức gói Miễn phí và gói Gia đình lúc bán: […] (chủ app điền trước khi dán).
> - **Trang admin**, phần xem nhanh tài khoản: khối "Gói" (gói hiện tại, hạn, lịch sử từ plan_log) và nút "Kích hoạt gói" (chọn gói; hạn mặc định 31/8 cuối năm học, mua từ tháng 6 trở đi thì là 31/8 năm sau, vì bán từ tháng 6 là bán cho năm học mới; số tiền, ghi chú) gọi thao tác set_plan có sẵn.
> - **App, Khu phụ huynh:** màn hình "Nâng cấp" gồm quyền lợi theo bảng plans; giá đọc từ plans, không viết cứng trong code; ảnh QR chuyển khoản do chủ app đặt vào repo, cùng số tài khoản, tên người nhận, nội dung "ONUP <tên đăng nhập>" lấy từ js/config.js; nút nhắn Zalo soạn sẵn tin. Hiện hạn gói và nhắc trước 14 ngày. Không gọi dịch vụ bên ngoài để tạo QR.
> - **Hạn mức:** Store.can và bảng plans theo hạn mức ở trên. Gia đình dùng thử và gia đình đã dùng từ trước giữ mọi quyền lợi hiện có đến hết thời gian dùng thử (ngày 30/6/2027, PO chọn 26/11/2026; ví dụ kích hoạt gói Gia đình đến ngày đó cho các tài khoản đã có, có ghi plan_log), sau đó […] (chủ app điền). Cập nhật supabase/schema.sql, viết supabase/cap-nhat-g1.sql nếu đổi dữ liệu plans (theo quy tắc grant ở CLAUDE.md).
> - **Điều khoản** (dieu-khoan.html, có từ Phiên G0): thêm phần gói, hạn, gia hạn, chuyển khoản.
>
> Chạy đủ các bộ kiểm thử (e2e, admin-test, store-test, cloud-e2e, run.sh), chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm sau khi Merge (kể cả sửa hoặc xóa trialText trong js/config.js khi hết dùng thử).

</details>

---

---

## 5. Nhật ký chạy thử

Chủ app tự điền, mỗi tuần một dòng, không tốn lượt Claude. Nguồn số liệu: trang admin (số tài khoản, số tài khoản dùng trong 7 ngày, số hồ sơ con theo khối); Supabase → **Table Editor → `results`**, đếm dòng có `at` trong tuần (hoặc đếm từ file CSV xuất hằng tuần). Góp ý ghi nguyên lời của phụ huynh, học sinh; chỗ khó dùng thì chuyển sang ghi chép ở mục 2 (việc 3) để các phiên UX dùng. Không ghi tên thật của trẻ, không ghi số tiền.

| Tuần (từ ngày) | Gia đình được mời | Gia đình có dùng trong tuần | Lượt làm bài trong tuần | Còn dùng sau 4 tuần | Góp ý thật (ai · nói gì) | Đã xử lí (phiên / issue) |
|---|---|---|---|---|---|---|
| 18/10/2026 | | | | | Chủ app dùng thử · đề Tiếng Anh lẫn tiếng Việt; môn Tiếng Anh mọi khối phải 100% tiếng Anh. 19/10, học sinh lớp 6 · bài ôn giữa kì I, Ngữ văn Đề 1 đúng 20/20 mà "Ôn câu sai" vẫn còn 1 câu, làm lại thì app báo đúng | L21 · Phiên TA1, TA2; L27 · Phiên 9f ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md)) |
| | | | | | | |
| | | | | | | |

Mốc cần nhìn lại: **cuối học kì I (tháng 1/2027)**, hỏi vài gia đình đang dùng app có đáng trả tiền không; **từ khi mở dùng thử (tháng 3/2027)**, mỗi tuần ghi cả gia đình dùng thử; **giữa tháng 5/2027**, xem số gia đình dùng thử còn dùng sau 4 tuần và câu trả lời “có đáng trả tiền không”, để chốt hạn mức hai gói trước G1.
