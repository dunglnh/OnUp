# Kế hoạch phát triển OnUp

> **Tìm nhanh:** phiên làm đề, dò sách, kĩ thuật cho đề: hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) (mở từ trên xuống) · phiên sửa lỗi: mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) · việc của chủ app: mục 2 · thứ tự các phiên: mục 3 · lời giao việc phiên giao diện, chuẩn bị bán: mục 4 · đã xong: mục 1.

> **Trạng thái (8/12/2026):** trang thật https://dunglnh.github.io/OnUp/ chạy bản đám mây từ 17/10/2026 (PR #27), chỉ dành cho gia đình được mời. Đã gộp tới PR #395 (bảng “Đã xong” ở mục 1). Phiên xong chỉ sửa ngày và số PR ở dòng này.

> **Đã chốt 18/10/2026, đổi mốc 21/10/2026:** đủ đề lớp 4–12 và rà xong trong tháng 2/2027; từ đầu tháng 3/2027 mời khách tiềm năng dùng thử miễn phí đến hết các kì thi của năm học 2026–2027 (kì cuối là thi tốt nghiệp THPT, dự kiến 11–12/6/2027); mở bán chính thức từ tháng 6/2027 nếu không vướng thủ tục hành chính (thay mốc “bán khi đủ đề lớp 4–12, khoảng cuối năm học 2028–2029” của ngày 18/10; nhịp cần, mốc kiểm tra và cách lùi khi chậm ở mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); trong thời gian dùng thử và đến lúc bán, gói Miễn phí giữ như hiện nay (5 hồ sơ, mọi đề; bảng `plans` không đổi), hạn mức hai gói lúc bán chốt sau (giữa tháng 5/2027); các phiên chuẩn bị G0, B1 làm trước khi mở dùng thử, B2, B4, G1 trước khi bán (mục 3); Supabase giữ gói Free đến khi bắt đầu thu tiền (chủ app xuất CSV hằng tuần, mở app mỗi tuần); trang công khai chỉ dành cho gia đình được mời, gia đình dùng thử cũng do chủ app tạo tài khoản (màn đăng nhập có dòng “Chưa có tài khoản?”, Phiên S1; muốn mở tự đăng kí thì đổi quyết định này trước, việc 9 ở mục 2); câu sai báo bằng nút trong app (Phiên R1), GitHub Issues chỉ còn cho chủ app; không ghi giá bán, chi phí hay so sánh đối thủ vào repo. Thiết kế gói: mục 9 của [THIET-KE-TAI-KHOAN.md](THIET-KE-TAI-KHOAN.md).

> **Bài ôn dạng trang (24/10/2026, chủ app giao PO quyết; sửa 27/11/2026):** giữ bốn bài ôn `modules/`; tính năng giao diện mới mặc định chỉ làm ở đề ngân hàng (`js/quiz.js`), bài ôn chỉ sửa nội dung, lỗi (làm cả hai khi chủ app yêu cầu rõ, như L38, L39); gộp bài ôn vào ngân hàng làm cùng đợt rà sách 2027. Ôn theo chủ đề từ ngân hàng thì không đợi 2027: ngày 27/11/2026 chủ app yêu cầu cho con ôn theo chủ đề mỗi tuần, tab Bài ôn chọn “Ôn theo chủ đề” hay “Làm đề như thi” trước (Phiên UX23). IOE là cuộc thi tự nguyện, chỉ là phần thêm cho con nào tham gia: không lên thẻ Hôm nay, không tính vào tiến độ kì thường (chủ app chốt 27/11/2026; quy tắc ở CLAUDE.md, Phiên 9aa).

> **Quy ước:** chỉ file này ghi trạng thái và lộ trình; CLAUDE.md, README và các tài liệu khác chỉ trỏ sang đây. Làm xong một phiên thì: thêm **một dòng ngắn** vào cuối bảng “Đã xong” ở mục 1 (số PR và tiêu đề Pull Request, không chép mô tả); sửa ngày và số PR ở dòng trạng thái; xóa dòng của phiên ở mục 3 và lời giao việc của phiên (ở mục 4 hoặc ở file đang giữ lời giao việc đó; phiên UX, UI thì xóa sau lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), bản 3.x ở mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md)). Không viết thêm vào “Tiếp theo”, trừ khi thứ tự lớn đổi. Chi tiết của phiên để ở mô tả Pull Request; lịch sử git giữ bản cũ. Đổi quyết định thì sửa đoạn “Đã chốt” trước.

> **Tiếp theo (27/11/2026):**
> - Đã xong: dò sách DS1–DS12c (25/10/2026, PR #135–#176); lớp 4, 6 đủ đề cả năm (cuối năm xong 27/10); lớp 9 cuối kì I (28/10), giữa kì II (29/10), cuối năm (31/10), giữa kì I (1/11), đề thi thử vào 10 Toán, Ngữ văn (1–2/11), rà soát RS9 và bật khối 9 (2/11, PR #258); lớp 12 cuối kì I (1/11), giữa kì II (4/11), cuối năm (5/11), đề thi thử tốt nghiệp 11 môn (5–20/11), rà soát RS12 và bật khối 12 (PR #334); lớp 8 cuối kì I (19/11); lớp 5 giữa kì II, cuối năm (23–25/11), rà soát RS5 và bật khối 5 (PR #344).
> - Hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): 16 phiên BS bổ sung câu cho chủ đề ít câu (đầu hàng đợi từ 27/11/2026, hạn 10/1/2027; lượt PO 27/11/2026), lớp 12 giữa kì I (7 phiên N12-gk1-*, kì đã thi, cuối nhóm 10/12; lượt PO 19/11/2026), lớp 7 giữa kì II (6 phiên N7-gk2-*, mốc 31/12; lượt PO 16/11/2026; lớp 7 cuối kì I đã xong 15/11), lớp 7 cuối năm (6 phiên N7-ck2-*, mốc 31/12; lượt PO 19/11, 26/11/2026), RS7 (mốc 31/12; lượt PO 26/11/2026), lớp 8 giữa kì II (6 phiên N8-gk2-*, mốc 31/12; lượt PO 26/11/2026), lớp 8 cuối năm (4 phiên N8-ck2-toan, -van, -ta, -khtn, mốc 31/12; lượt PO 26/11/2026); chưa có lời giao việc: giữa kì I lớp 7, Lịch sử và Địa lí, GDCD, Tin học, Công nghệ 8 cuối năm, RS8, giữa kì I lớp 8 (lượt PO sau); rồi phần còn lại của lớp 12, 5, lớp 7, 8 (31/12), lớp 10, 11 (20/1/2027); đề thi thử vào 10 Tiếng Anh hoãn.
> - 9ob, UI2, UX7, UX8, UX7b đã kiểm thử thiết kế (24/10/2026, mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md)); UX9, UX11, UX10, UX12, UX14 cũng vậy (29/10/2026, mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md)); UX9b (X49, PR #221) đã kiểm thử thiết kế 1/11/2026. Đề xuất X50, X51 của PO (1/11/2026) đã làm ở Phiên UX15 (PR #273, 3/11/2026), kiểm thử thiết kế 11/11/2026. Đợt UAT định kì ngày 11/11/2026 theo persona ba cấp ([PERSONA.md](PERSONA.md)): đề xuất 4.x (X52–X61, phiên UX16–UX21) ở [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md): ngày 26/11/2026 PO chọn cả sáu phiên (chủ app giao chốt), thứ tự và hạn ở mục 3; ngày 25/11/2026 chủ app góp ý màn Hôm nay và tab Bài ôn: Phiên UX22 (X62–X65, gộp X53) đã làm (PR #345, 26/11/2026), chờ kiểm thử thiết kế; UX20 (môn học của con khối 10–12, lưu trên máy chủ) chưa làm: khối 12 bật trước (PR #334), con lớp 12 thấy đủ 11 môn như các khối khác đến khi UX20 xong (trước 20/1/2027, trước khi bật khối 10, 11).
> - Ngày 26/11/2026 chủ app giao PO chốt các điểm còn chờ (mục “Chỗ chủ app nên xem” trong Pull Request của các phiên, PR #249–#345; mặc định PO chọn còn treo): quyết định ghi ở đoạn “Quyết định còn hiệu lực khi viết lời giao việc” (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) và ở việc 9, 12 (mục 2); lỗi phải sửa đề thành L51–L53 (Phiên 9y, 9z, gấp: lượt tự chạy làm trước hàng đợi); mục 3 thêm Phiên D1 (gọn CLAUDE.md) và sáu phiên UX theo thứ tự UX17 → UX16 → UX20 → UX18 → UX19 → UX21.
> - Ngày 27/11/2026 chủ app yêu cầu hai việc, PO chốt cách làm cùng ngày (đoạn “Bài ôn dạng trang” ở đầu file): (1) con ôn theo chủ đề mỗi tuần, tab Bài ôn chọn “Ôn theo chủ đề” hay “Làm đề như thi” trước: Phiên UX23 (X66–X68, mục UX23 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md); lượt PD xong 27/11/2026: hai phiên code UX23a trước 3/12/2026, UX23b trước 6/12/2026, lời giao việc ở mục 4), kèm đợt bổ sung câu cho chủ đề ít câu của học kì II ở các khối đang bật (16 phiên BS, trước 10/1/2027; lượt PO viết lời giao việc tối 27/11/2026, chủ app xếp đầu hàng đợi; số liệu ở đoạn “Quyết định còn hiệu lực” ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); (2) IOE là phần tự chọn, không lên thẻ Hôm nay: Phiên 9aa (L54, gấp; sửa `js/app.js` nên chủ app Merge). Chủ app tạm dừng lượt làm đề tự chạy chiều 27/11/2026 để làm giao diện trước (9aa, lượt PD xong cùng ngày, PR #358, #357); tối 27/11 chủ app bật lại sau khi PO viết xong lời giao việc 16 phiên BS, làm trước các phiên làm đề đang có. UX23a, UX23b do chủ app mở phiên tay; khi Pull Request của chúng (tiêu đề có chữ “Phiên”) còn mở thì lượt tự chạy nghỉ, nên chủ app Merge sớm. Thứ tự các phiên sửa `js/`: 9aa (đã gộp, PR #358) → UX23a → UX23b → 9x → UX17 (trước 15/12/2026, chủ app giữ hạn này) → UX16 → UX20 → UX18 → UX19 → UX21; lời giao việc của sáu phiên UX17–UX21 ở mục 4 (PD viết 27/11/2026, đã rà lại theo UX23).
> - Mốc: đủ đề lớp 4–12, rà xong trong tháng 2/2027; dùng thử từ tháng 3/2027; mở bán từ tháng 6/2027 (đoạn “Đã chốt”).

## 1. Tình hình hiện tại

**Nội dung hiện có** (8/12/2026, `node tests/kiem-tra-de.js`: 418 đề cố định, 159 đề ngẫu nhiên, 14 278 câu): lớp 4 và 6 đủ đề cả năm (giữa kì I, cuối kì I, giữa kì II, cuối năm; ngân hàng câu có mức độ, đề cố định, đề ngẫu nhiên theo ma trận); lớp 9 (bật từ 2/11/2026, Phiên RS9, PR #258) có bốn kì 8 môn, đề thi thử vào 10 Toán 10 đề, Ngữ văn 6 đề; lớp 12 (bật khi Merge PR #334, Phiên RS12) có bốn kì 11 môn, đề thi thử tốt nghiệp 80 đề của 11 môn; lớp 5 (bật khi Merge PR #344, Phiên RS5) có cuối kì I, cuối năm môn Toán, Tiếng Việt, Tiếng Anh, Khoa học, Lịch sử và Địa lí, Tin học và Công nghệ, giữa kì I, giữa kì II Toán, Tiếng Việt; lớp 7 (cuối kì I, giữa kì II Toán, Ngữ văn, Tiếng Anh), lớp 8 (cuối kì I) chưa bật (mục 1 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Bốn bài ôn dạng trang: giữa kì I lớp 4, lớp 6; IOE 4 (cấp trường, xã, tỉnh, quốc gia), IOE 6 (cấp trường, xã, thành phố, quốc gia). Danh sách đề và số câu từng đề: chạy `node tests/kiem-tra-de.js`.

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

</details>

## 2. Việc của chủ app (không tốn lượt Claude)

**Đang làm (từ 18/10/2026):**
1. **Supabase:**
   - Chạy một lần, nếu chưa chạy (SQL Editor → dán → Run; xem `docs/HUONG-DAN-SUPABASE.md`): `supabase/cap-nhat-k2.sql`, `supabase/cap-nhat-r1.sql` (sau Phiên R1), `supabase/cap-nhat-lich.sql` (sau PR #113).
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
    - Ba cuốn lớp 4, 6 thiếu nửa sau đã đủ (25–26/10/2026).
    - Sách lớp 9 đã có (26/10/2026; PO đã viết lời giao việc cuối kì I, giữa kì II lớp 9). Việc định kì “OnUp-Book · Lấy sách lớp 7, 8, 10–12” đã lấy lớp 12, 7, 8, 10 (26–29/10/2026) và đủ 15 cuốn lớp 11 (1/11/2026, README của OnUp-Book). Lớp 5 đã có.
11. Theo dõi danh mục sách chỉnh sửa cho năm học 2027–2028 (lần trước Bộ công bố ngày 26/12/2025); có danh mục thì báo PO để lập các phiên rà đề (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”). Phiên nào cần mục lục bản mới thì chủ app chép mục lục vào lời giao việc.

**Quy định kiểm tra:**

12. Theo dõi thông báo của Sở GD&ĐT (tỉnh mình; Hà Nội, TP.HCM) về đề kiểm tra định kì chung lớp 5, 9, 12 (Thông tư 89/2026/TT-BGDĐT, từ 1/12/2026): môn nào, cấu trúc đề, ngày kiểm tra cuối kì I (tháng 12/2026–1/2027). Có thì báo PO để ghi vào lời giao việc các khối đó (mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)).
   - PO tra ngày 26/11/2026: Thông tư 89 kí ngày 16/10/2026; Bộ đang lấy ý kiến dự thảo công văn hướng dẫn: Sở chọn không quá 3 môn mỗi khối mỗi đợt, năm học 2026–2027 khuyến khích lớp 5 Toán, Tiếng Việt, lớp 9 và 12 Toán, Ngữ văn, Ngoại ngữ 1 (Tiếng Việt, Ngoại ngữ chỉ phần viết), cuối kì I năm nay Sở báo trước ít nhất 2 tuần ([Giáo dục Việt Nam, 24/11/2026](https://giaoduc.net.vn/kiem-tra-theo-de-chung-voi-hoc-sinh-lop-5-9-12-du-kien-so-gddt-lua-chon-toi-da-3-mon-dot-post264246.gd)). TP.HCM: một hiệu trưởng THCS cho biết lớp 9 có đề chung Ngữ văn, Toán, Tiếng Anh, Khoa học tự nhiên; kiểm tra cuối kì I trong tháng 12/2026; lớp 5, 12 chưa rõ môn ([Công dân và Khuyến học, 7/11/2026](https://congdankhuyenhoc.vn/hoc-sinh-lop-5-9-12-thanh-pho-ho-chi-minh-kiem-tra-cuoi-hoc-ky-1-theo-de-chung-cua-so-17926110711495328.htm)).
   - PO quyết (chủ app giao chốt): giữ kho hiện có, theo ma trận của Công văn 7991; không làm đề riêng cho cuối kì I. Sở công bố ma trận đề chung thì chủ app gửi PO (lượt PO cũng tự tra); PO so với kho cuối năm lớp 5, 9, 12 trước 31/3/2027 và lập phiên bổ sung nếu lệch.

## 3. Lộ trình khi làm tiếp

Mỗi dòng là **một phiên Claude Code riêng** (mở claude.ai/code, chọn repo `dunglnh/OnUp`, dán lời giao việc, xem Pull Request rồi Merge). Lời giao việc chỉ giữ cho phiên chưa làm: **phiên làm đề, dò sách, kĩ thuật cho đề ở hàng đợi, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): mở từ trên xuống**; phiên sửa lỗi ở mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); phiên khác ở mục 4 dưới đây. Phiên giao diện (UX, UI) có lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md) (bản 3.x: mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md)); chỗ lệch thành phiên sửa ngắn “b” (như UX3b, 9nb, 9ob). Thiết kế ở file Figma [OnUp](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=70-2) (bản 3.x: trang [Master 3.x](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=329-2)).

Thứ tự các phiên:

| Thứ tự | Hạn | Phiên | Cần trước | Ghi chú |
|---|---|---|---|---|
| 1 | 15/11/2026 | Lớp 9 (33 phiên, có 9 phiên đề thi thử vào 10); phiên rà soát lớp 9. Đã xong 30 phiên: cuối kì I (28/10/2026), giữa kì II (29/10), cuối năm (31/10), giữa kì I (1/11), đề thi thử vào 10 Toán Đề 1–10, Ngữ văn Đề 1–6 (1–2/11); rà soát RS9 xong, khối 9 bật 2/11/2026 (PR #258). Còn: đề thi thử vào 10 Tiếng Anh hoãn (3 phiên) | K5 (đã xong 27/10/2026, PR #198) | thứ tự khối, thứ tự kì trong mỗi khối và mốc kiểm tra: mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); các bước trước khi bật một khối: mục 7 (“Lớp 5, 7–12”) |
| 2 | 10/12/2026 | Lớp 12 (53 phiên, có 25 phiên đề thi thử tốt nghiệp), lớp 5 (16); mỗi khối một phiên rà soát. Đã xong: cuối kì I lớp 12 (7 phiên, 1/11/2026), cuối kì I lớp 5 (6 phiên, 3/11/2026), giữa kì II lớp 12 (7 phiên, 3–4/11/2026), cuối năm lớp 12 (7 phiên, 3–5/11/2026, PR #269, #276–#280, #281), đề thi thử tốt nghiệp Toán Đề 1–4 (5/11/2026, PR #283), Đề 5–7 (5/11/2026, PR #284), Đề 8–10 (5/11/2026, PR #285), Ngữ văn Đề 1–2 (6/11/2026, PR #286), Đề 3–4 (6/11/2026, PR #287), Đề 5 (6/11/2026, PR #288; đủ 5 đề Ngữ văn), Tiếng Anh Đề 1–2 (7/11/2026, PR #290), Đề 3–4 (7/11/2026, PR #291), Đề 5–6 (8/11/2026, PR #296), Đề 7–8 (11/11/2026, PR #297), Đề 9–10 (11/11/2026, PR #301; đủ 10 đề Tiếng Anh), Vật lí Đề 1–4 (7/11/2026, PR #292), Đề 5–8 (7/11/2026, PR #293), Hoá học Đề 1–4 (7/11/2026, PR #294), Đề 5–8 (8/11/2026, PR #295), Sinh học Đề 1–4 (11/11/2026, PR #302), Đề 5–8 (11/11/2026, PR #303), Lịch sử Đề 1–4 (12/11/2026, PR #304), Đề 5–8 (12/11/2026, PR #306), Địa lí Đề 1–4 (12/11/2026, PR #307), Đề 5–8 (15/11/2026, PR #315), GDKT&PL Đề 1–5 (16/11/2026, PR #316, #317), Tin học Đề 1–5 (19–20/11/2026, PR #328, #330), Công nghệ Đề 1–5 (20/11/2026, PR #331, #332; đủ đề thi thử tốt nghiệp 11 môn, 27 phiên); rà soát RS12 xong, khối 12 bật khi Merge PR #334; giữa kì II lớp 5 (2 phiên, 23/11/2026, PR #335, #336), Toán 5 cuối năm (23/11/2026, PR #337), Tiếng Việt 5 cuối năm (23/11/2026, PR #338), Tiếng Anh 5 cuối năm (23/11/2026, PR #339), Khoa học 5 cuối năm (24/11/2026, PR #340), Lịch sử và Địa lí 5 cuối năm (24/11/2026, PR #341), Tin học và Công nghệ 5 cuối năm (25/11/2026, PR #343; đủ giữa kì II, cuối năm lớp 5); rà soát RS5 xong, khối 5 bật khi Merge PR #344; Toán 5 giữa kì I (26/11/2026, PR #349), Tiếng Việt 5 giữa kì I (27/11/2026, PR #355; đủ giữa kì I lớp 5); Toán 12 giữa kì I (4/12/2026, PR #380; phạm vi `gk1-l12` bảy khối), Ngữ văn 12 giữa kì I (4/12/2026, PR #381), Tiếng Anh 12 giữa kì I (5/12/2026, PR #382), Vật lí 12, Hoá học 12 giữa kì I (5/12/2026, PR #384), Sinh học 12, GDKT&PL 12 giữa kì I (5/12/2026, PR #385), Lịch sử 12, Địa lí 12 giữa kì I (5/12/2026, PR #386), Tin học 12, Công nghệ 12 giữa kì I (6/12/2026, PR #387; đủ giữa kì I lớp 12, xong mọi phiên của dòng này) | | cuối kì I lớp 12 đã xong 1/11/2026, trước hạn 23/11 (thi từ 14/12); cuối kì I lớp 5 (thi từ 28/12) xong trước 7/12, làm trước các kì khác của lớp 5 và giữa kì II lớp 12 |
| 3 | 31/12/2026 | Lớp 7, 8 (mỗi khối 24 phiên); mỗi khối một phiên rà soát. Đã xong: Toán 7 cuối kì I (12/11/2026, PR #309), Ngữ văn 7 cuối kì I (12/11/2026, PR #310), Tiếng Anh 7 cuối kì I (12/11/2026, PR #311), KHTN 7 cuối kì I (13/11/2026, PR #312), Lịch sử và Địa lí 7, GDCD 7 cuối kì I (15/11/2026, PR #313), Tin học 7, Công nghệ 7 cuối kì I (15/11/2026, PR #314), lớp 8 cuối kì I (6 phiên, 18–19/11/2026, PR #321–#323, #325–#327), Toán 7 giữa kì II (6/12/2026, PR #388), Ngữ văn 7 giữa kì II (8/12/2026, PR #389), Tiếng Anh 7 giữa kì II (8/12/2026, PR #392). Trong hàng đợi (8/12/2026): lớp 7 giữa kì II (3 phiên N7-gk2-khtn, -lsdl-gdcd, -tin-congnghe), cuối năm (6 phiên N7-ck2-*), RS7; lớp 8 giữa kì II (6 phiên N8-gk2-*), cuối năm (6 phiên N8-ck2-*), RS8; giữa kì I lớp 7 (6 phiên N7-gk1-*) và lớp 8 Toán, Ngữ văn, Tiếng Anh (3 phiên N8-gk1-toan, -van, -ta), sau RS8 (lượt PO 8/12/2026). Chưa có lời giao việc: giữa kì I lớp 8 KHTN, Lịch sử và Địa lí, GDCD, Tin học, Công nghệ (3 phiên N8-gk1-khtn, -lsdl-gdcd, -tin-congnghe; lượt PO sau) | | |
| 4 | 20/1/2027 (dự phòng đến 28/2/2027) | Lớp 10, 11 (mỗi khối 28 phiên); mỗi khối một phiên rà soát; sửa lỗi các phiên rà soát tìm ra | | xong là đủ đề lớp 4–12 và rà xong; phần dự phòng cho sửa lỗi, rà đề, nghỉ Tết |
| 5 | 28/2/2027 | **G0 · Chuẩn bị dùng thử** → **B1 · Chuyển hosting sang Cloudflare Pages, repo riêng tư** | | trước khi mở dùng thử (đầu tháng 3/2027); lời giao việc ở mục 4 |
| 6 | 31/5/2027 | **B2 · Đề trả phí lên máy chủ** → B4 (bớt tải dữ liệu) → **G1 · Kích hoạt gói, màn hình Nâng cấp** | B1 | trong thời gian dùng thử, xong trước khi mở bán (tháng 6/2027); lời giao việc ở mục 4, B4 ở [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) mục 5 |
| 7 | 31/8/2027 | Rà đề theo sách chỉnh sửa năm 2027 (dự trù khoảng 15 phiên, theo danh mục Bộ công bố); Lịch 2027–2028 (khi Bộ, Sở công bố khung năm học); gộp bài ôn dạng trang vào ngân hàng | | trước năm học 2027–2028: khách mua từ tháng 6/2027 dùng đề cho năm học đó (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”) |
| — | sớm, trước khi mời dùng thử | **Phiên UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…”** (X62–X65; chủ app góp ý và chọn 25/11/2026; đã làm ở PR #345, 26/11/2026, chờ kiểm thử thiết kế): thẻ Hôm nay có nút Ôn luyện, Làm như thi, chạm là vào câu 1; bỏ nút Bắt đầu, bài phụ, link và hai mục trùng tab; tab Bài ôn một nút vàng, “Bài ôn 1, 2”, “Ôn tổng hợp”; đề xuất ở mục UX22 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md), lời giao việc ở mục 4 | | sửa `js/app.js`, `js/quiz.js`, `css/app.css`: không chạy cùng lúc với phiên khác sửa hai file JS đó; các phiên N chạy xen được. Kiểm thử thiết kế ở mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md) |
| — | trước 3/12/2026 | **Phiên UX23a · Bài ôn: ôn theo chủ đề hay làm đề như thi** (X66–X68; chủ app yêu cầu 27/11/2026; lượt PD xong 27/11/2026; đã làm ở PR #361, 27/11/2026, chờ kiểm thử thiết kế): tab Bài ôn có hai nút “Ôn theo chủ đề” (kì → môn → chủ đề theo thứ tự sách, chạm là vào câu 1) và “Làm đề như thi” (“Đề 1, 2, Đề trộn”, chạm là làm như thi); danh mục chủ đề `ONTAP_SEED_TOPICS` trong `data/banks/index.js` (công cụ ghi, kiểm); lượt Ôn chủ đề dừng giữa chừng lưu `mode: "part"`; Đề trộn hỏi trước câu con chưa gặp khi ôn chủ đề; đề xuất ở mục UX23 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md), lời giao việc ở mục 4 | 9aa | sửa `js/`, `css/`, `data/banks/index.js` (khối do công cụ ghi), `tests/ghep-de.js`, `tests/kiem-tra-de.js` nên chủ app Merge; không chạy cùng lúc với phiên khác sửa `js/app.js`, `js/quiz.js`; phiên N chạy sau khi Merge (ghép đề ghi thêm khối chủ đề); kiểm thử thiết kế ở mục 6 của file đó |
| — | trước 6/12/2026 | **Phiên UX23b · Hôm nay gợi ý một chủ đề, gần thi một đề** (X66, X67; đã làm ở PR #362, 27/11/2026, chờ kiểm thử thiết kế): thẻ Hôm nay gợi ý một chủ đề (lượt dừng trước, xoay vòng môn), 14 ngày trước kì thi gợi ý đề trộn làm như thi; tiến độ, huy hiệu “Hết bài ôn”, thẻ kì thi, báo cáo tuần tính chủ đề đã ôn | UX23a | như UX23a; kiểm thử thiết kế UX23a, UX23b cùng một lượt |
| — | trước 15/12/2026 (chủ app giữ hạn này ngày 27/11/2026) | **Phiên UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ** (X54, X55; PO chọn 26/11/2026; đã làm ở PR #395, 8/12/2026, chờ kiểm thử thiết kế) | UX23b, 9x | lời giao việc ở mục 4 (PD viết 27/11/2026; đề xuất, đoạn rà lại ở mục UX17 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md), khung T1–T3 ở Figma); sửa `js/`, `css/` nên chủ app Merge; các phiên 4.x chạy lần lượt, kiểm thử thiết kế ở mục 6 của file đó |
| — | trước 31/12/2026 | **Phiên UX16 · Làm dở, làm tiếp; lời khen đúng việc** (X52, X61; PO chọn 26/11/2026) | UX23b, UX17 | như UX17 (khung U1–U5); PD đã rà lại X52 theo UX23 ngày 27/11/2026: lượt ôn luyện dừng giữa chừng lưu `mode: "part"`, bỏ “Làm tiếp” của lượt đã dừng, thêm giữ lượt bị ngắt (đóng app, tải lại) để làm tiếp, nhất là đề thi thử |
| — | trước 20/1/2027 | **Phiên UX20 · Môn học của con, khối 10–12** (X59; PO chọn 26/11/2026; lưu trên máy chủ, cột `profiles.subjects`, `profiles.tn_subjects`) | UX16 | như UX17 (khung V1–V3); `run.sh` chạy lại được từ PR #346; có file `supabase/cap-nhat-ux20.sql` chủ app chạy sau khi Merge; xong trước khi bật khối 10, 11 |
| — | trước 10/2/2027 | **Phiên UX18 · Đề thi thử làm ra giấy** (X56; PO chọn 26/11/2026) | UX20 | như UX17 (khung W1–W3); trước khi mở dùng thử (lớp 9, 12 luyện đề thi thử) |
| — | trước 20/2/2027 | **Phiên UX19 · Đường tới kì thi lớn** (X57, X58; PO chọn 26/11/2026) | UX18 | như UX17 (khung Y1, Y2); thẻ `#bigExam` chỉ để xem (PD rà lại 27/11/2026) |
| — | trước 28/2/2027 | **Phiên UX21 · Làm đề bằng bàn phím** (X60; PO chọn 26/11/2026) | UX19 | như UX17 (khung Z1); không kịp thì làm sau khi mở dùng thử |
| — | khi có | **Sửa lỗi từ góp ý chạy thử**: QC ghi mã lỗi (tiếp theo L56) và lời giao việc phiên 9 + chữ cái ở [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) | | chen vào bất cứ lúc nào; gấp thì xếp vào bảng “Làm ngay” |

Từ 25/10/2026 còn khoảng 232 phiên (217 phiên làm đề, K5, 7 phiên rà soát, Lịch 2027–2028, gộp bài ôn dạng trang, G0, B1, B2, B4, G1; mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Số này không tính phiên giao diện (UX9–UX14 xong 28/10/2026, UX9b 29/10, PR #210–#221; UX15 3/11, PR #273), phiên sửa lỗi và lượt kiểm thử thiết kế: các phiên đó chen vào theo nhu cầu, không có trong bảng mốc. Đến 1/11/2026 còn khoảng 189 phiên (đếm theo khối ở mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); 26/10–1/11 xong khoảng 6 phiên làm đề mỗi ngày, nhanh hơn nhịp 3 phiên mỗi ngày mà cột Hạn dùng. Ngày 20–25/10/2026 xong khoảng 9 phiên của kế hoạch mỗi ngày (cả phiên dò sách); cột Hạn tính với 3 phiên mỗi ngày cho các khối mới, nên đủ đề lớp 4–12 khoảng giữa tháng 1/2027, sớm hơn mốc tháng 2/2027 khoảng 6 tuần (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Cột Hạn là mốc kiểm tra theo nhịp (hạn theo kì thi trong ngoặc); chậm hơn mốc quá một tuần thì PO báo chủ app và lùi theo mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md). Phiên rà soát của mỗi khối không bỏ khi chậm.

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

<details><summary>Phiên UX23a · Bài ôn: ôn theo chủ đề hay làm đề như thi (chủ app yêu cầu 27/11/2026; PD thiết kế 27/11/2026; trước 3/12/2026, sau 9aa; đã làm ở PR #361, chờ kiểm thử thiết kế)</summary>

**Phiên UX23a · Bài ôn: ôn theo chủ đề hay làm đề như thi** (X66–X68; chủ app yêu cầu 27/11/2026)
> Đọc CLAUDE.md (quy tắc “Mỗi màn tối đa một hành động chính, một phụ, một thứ ba”, câu “IOE là phần tự chọn”), mục 2 và mục “Phiên UX23” của docs/CAI-TIEN-UX-4X.md (X66–X68, bảng “Các điểm PO để PD chọn”, “Đề xuất · UX23a”, “Xong khi (UX23a)”; ảnh docs/hinh-ux-4x/ux23-bai-on.jpg), khung S1, S2 ở section UX23 của trang Master 4.x trong Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=421-658). Làm đúng phần UX23a cho cả hai bản (bản lưu trên máy, bản đám mây):
> - **Danh mục chủ đề:** khối `window.ONTAP_SEED_TOPICS` cuối `data/banks/index.js` (mỗi file câu hỏi: chủ đề có câu chấm tự động, số câu như `Quiz.topicBank`, mã kì), do `tests/ghep-de.js` ghi (lệnh `--chu-de` chỉ ghi khối), `tests/kiem-tra-de.js` kiểm; không sửa câu hỏi, tên đề, mã đề.
> - **Tab Bài ôn:** nhóm nút `#pMode` “Ôn theo chủ đề” | “Làm đề như thi” (nhớ ở `ontap_cach_v1`, `?cach=`); bên chủ đề: kì → môn (`details.tsub`) → chủ đề (`a.item.trow`, “10 câu”, ✓ “Đã ôn · đúng 9/10”, “lần trước dừng ở câu 4”), chạm là vào câu 1 (`#/chu-de/…?cach=on-luyen`); bên đề: “Đề 1, 2, Đề trộn”, chạm là vào lượt làm như thi (`?cach=thi`; đề thi thử, đề không có số phút, bố mẹ xem thử tới màn mở đề); tiến độ mỗi bên một dòng. “Bài ôn của <tên>” cùng hai bên; chi tiết kì thi của học sinh có dòng tiến độ và nút “Ôn cho kì này”.
> - **Tên hiển thị:** `Quiz.title` trả lại “Đề N” ở kì kiểm tra định kì, đề ngẫu nhiên là “Đề trộn” (“Test N”, “Mixed test”); dữ liệu, `label` đã lưu không đổi.
> - **Lượt Ôn chủ đề dừng giữa chừng** lưu `mode: "part"` (không đổi bảng, SQL), không tính là đã ôn; **Đề trộn** đọc thêm lịch sử câu của các lượt Ôn chủ đề cùng khối, môn (X68).
>
> Hôm nay giữ như UX22 (UX23b làm sau). Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.2, 9.7, 9.15, 9.17), bước kiểm thử vào mục 4 của tests/README.md (và mục 5 cho kiem-tra-de.js); CLAUDE.md chỉ thêm quy tắc và dòng trỏ (danh mục chủ đề do công cụ ghi; tên “Đề N”, “Đề trộn”; `mode: "part"`), giữ dưới 80 KB. Chạy `node tests/kiem-tra-de.js`, `node tests/ghep-de.js --chu-de` (không đổi file), `tests/e2e.js` (bước mới và các bước cũ đọc chữ đã đổi), `tests/supabase/store-test.mjs`, `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux23/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng UX23a ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX23b · Hôm nay gợi ý một chủ đề, gần thi một đề (trước 6/12/2026, sau UX23a; đã làm ở PR #362, chờ kiểm thử thiết kế)</summary>

**Phiên UX23b · Hôm nay gợi ý một chủ đề, gần thi một đề** (X66, X67; chủ app yêu cầu 27/11/2026)
> Đọc CLAUDE.md (quy tắc một chính, một phụ, một thứ ba), mục “Phiên UX23” của docs/CAI-TIEN-UX-4X.md (bảng “Các điểm PO để PD chọn”, “Đề xuất · UX23b”, “Xong khi (UX23b)”; ảnh docs/hinh-ux-4x/ux23-hom-nay.jpg, ux23-gan-thi.jpg), khung S3–S5 ở section UX23 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=421-658). Dùng lại hàm của UX23a (`topicsOf`, `topicState`, `progBoth`). Làm cho cả hai bản:
> - **Bài chính** (`todayPick`): không gần thi thì một chủ đề (lượt dừng giữa chừng trong 7 ngày trước; rồi môn lâu chưa ôn chủ đề nhất; trong môn: chưa ôn theo thứ tự sách, rồi đúng dưới 80%, rồi lâu nhất). Từ 14 ngày trước kì thi đến hết kì thì là đề trộn làm như thi của môn chưa làm như thi trong 14 ngày; kì chỉ có đề thi thử thì “Mở đề thi thử” như UX22.
> - **Thẻ Hôm nay:** chủ đề: nút chính `#todayTopic` “Ôn 10 câu”, link `#todayOther` “Chọn chủ đề khác →”; gần thi: nút chính `#todayExam` “Làm như thi · 40 phút”, nút phụ `#todayTopic` “Ôn chủ đề”; đã ôn: “Làm thêm: <môn> · <chủ đề> (…)”. Bỏ `#todayPractice`. Nút vàng ở tab Bài ôn là bài chính.
> - **Tiến độ, huy hiệu, báo cáo:** thẻ kì thi “Đã ôn 3/70 chủ đề · làm 1/13 đề”; huy hiệu “Hết bài ôn” đạt khi ôn hết chủ đề hoặc làm hết đề của kì, dòng “Ôn 3/70 chủ đề hoặc làm 1/13 đề”; gợi ý tuần và tin nhắn “Chủ đề chưa ôn của <kì>: …” thay “Bài ôn chưa làm”.
>
> Ghi chi tiết vào mục 9.7, 9.15, 9.14 của docs/TINH-NANG.md, bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ sửa dòng trỏ, câu tóm tắt của mục “Trang "Hôm nay"…”, “Con biết mình đã ôn đến đâu”, giữ dưới 80 KB. Chạy `node tests/kiem-tra-de.js`, `tests/e2e.js`, `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux23/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng UX23b ở mục 3.

</details>

<details><summary>Phiên UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ (PO chọn 26/11/2026; PD thiết kế 27/11/2026; trước 15/12/2026, sau UX23b, 9x; đã làm ở PR #395, chờ kiểm thử thiết kế)</summary>

**Phiên UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ (X54, X55)**
> Đọc CLAUDE.md (quy tắc “Mỗi màn tối đa một hành động chính, một phụ, một thứ ba”; bảng chữ `TXT` của js/quiz.js), mục 2 và mục “Phiên UX17” của docs/CAI-TIEN-UX-4X.md (X54, X55, đoạn “Rà lại ngày 27/11/2026”, “Xong khi”; ảnh docs/hinh-ux-4x/ux17-*.jpg), khung T1–T3 ở section UX17 của trang Master 4.x trong Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-157). Làm cho cả hai bản (bản lưu trên máy, bản đám mây):
> - **Màn mở đề** (`quizScreen`): `.hero p` chỉ còn một dòng app dựng, ví dụ “28 câu · 50 phút · chấm thang 10 điểm như đề thật.” (`appCount`, `appMin`, `appScoredLine` hoặc `appSol`). Lời dặn của đề (`b.note`) dài hơn 40 chữ chuyển vào `details.panel.note-more#qNote` ngay sau `.modes`, `summary` cao ≥ 44px (“Lời dặn của đề” · “Cấu trúc, phạm vi, cách chấm”). Lời dặn ngắn vẫn ở `.hero p`. Đề trộn, đề “Ôn chủ đề” giữ dòng giới thiệu của chúng.
> - **Nhãn có chữ lấy từ dữ liệu** (nhãn trên câu: môn · chủ đề · cách làm; nhãn đầu màn kết quả: tên đề · cách làm) dùng lớp `.label.as-is` (`text-transform:none; letter-spacing:0`), giữ cỡ, màu, độ đậm. Nhãn cố định của giao diện vẫn viết hoa.
> - Chữ mới ở cả hai cột `TXT` (`appMin`, `appSol`, `appScoredLine`, `appNoteHead`, `appNoteSub`); đề Tiếng Anh không có chữ cái tiếng Việt.
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.11), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js` (bước mới theo “Xong khi”; các bước đọc `.hero p`, nhãn trên câu thì sửa), `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux17/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX16 · Làm dở, làm tiếp; lời khen đúng việc (PO chọn 26/11/2026; PD rà lại theo UX23 và thiết kế 27/11/2026; trước 31/12/2026, sau UX17)</summary>

**Phiên UX16 · Làm dở, làm tiếp; lời khen đúng việc (X52, X61)**
> Đọc CLAUDE.md (quy tắc một chính, một phụ, một thứ ba; “Chốt rời trang”; mọi đọc/ghi localStorage bọc try/catch), mục “Phiên UX16” của docs/CAI-TIEN-UX-4X.md (đoạn “Rà lại ngày 27/11/2026”: đề xuất ngày 11/11 về “Làm tiếp” của lượt ôn luyện đã dừng **không làm nữa**; X52, X61, “Xong khi”), mục UX23 (lượt `mode: "part"` của UX23a, thẻ Hôm nay của UX23b), khung U1–U5 ở section UX16 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-188). Làm cho cả hai bản:
> - **Lượt dừng giữa chừng:** mọi lượt ôn luyện kết thúc trước câu cuối của lượt lưu `mode: "part"` (như lượt Ôn chủ đề của UX23a): không tính là đã làm (✓, tiến độ, huy hiệu, bài chính), thẻ “Hôm nay đã ôn” chỉ khi hôm nay có kết quả không phải `part`, `self`; vẫn tính số bài, chuỗi ngày, điểm.
> - **Giữ lượt bị ngắt để làm tiếp:** `Quiz.run` nhận `opts.resume`, gọi `opts.onSave(state)` (sau mỗi câu trả lời, mỗi 15 giây khi làm như thi, khi trang ẩn); app lưu ở localStorage khóa `ontap_resume_v1` theo mã học sinh, mã đề (mã câu `Quiz.key`, thứ tự phương án, câu trả lời, câu đang mở, số giây đã làm); đồng hồ chỉ chạy khi trang mở; giữ 7 ngày; lượt kết thúc thì xóa. Màn mở đề có thẻ chính `#qResume` “Làm tiếp · còn 38 phút”, bắt đầu lại phải hỏi (`#qRestart`); `?cach=tiep` vào thẳng câu đang dở, `?cach=on-luyen`/`thi` không bắt đầu lượt mới khi có lượt dở; Hôm nay đặt lượt dở lên đầu (`#todayResume` “Làm tiếp”); tab Bài ôn có “◐” (đề làm dở là bài chính nên là nút vàng), dòng chủ đề “Đang làm dở 3/10 câu”.
> - **Lời khen đúng việc (X61):** thẻ đã ôn ghi “Hôm nay bạn đã ôn xong.”, hình là hình đại diện của chính con (64px).
> - Chữ mới ở cả hai cột `TXT` (`appResume`, `appResumeNote`, `appRestart`).
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.7, 9.11, 9.15), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js` (bước mới “unfinished attempts: stop, interrupt, continue (UX16)”; các bước UX9, UX22, UX23b đọc thẻ đã ôn), `tests/supabase/store-test.mjs`, `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux16/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX20 · Môn học của con, khối 10–12 (PO chọn 26/11/2026, lưu trên máy chủ; PD thiết kế 27/11/2026; trước 20/1/2027, sau UX16)</summary>

**Phiên UX20 · Môn học của con, khối 10–12 (X59)**
> Đọc CLAUDE.md (mục “Bản đám mây”, nhất là “Grant khi thêm bảng, cột, hàm”; “Kho dữ liệu”: thêm trường thì có giá trị mặc định khi đọc dữ liệu cũ), mục “Phiên UX20” của docs/CAI-TIEN-UX-4X.md (X59, “Rà lại ngày 27/11/2026”, PO quyết lưu trên máy chủ, “Xong khi”), docs/PERSONA.md (Linh, Mẹ Thu), khung V1–V3 ở section UX20 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-222). Làm cho cả hai bản:
> - **Lưu:** học sinh có `subjects` (môn lựa chọn), `tnSubjects` (môn thi tốt nghiệp tự chọn), dữ liệu cũ đọc vào là `[]`; bản đám mây thêm cột `profiles.subjects text[]`, `profiles.tn_subjects text[]` bằng `supabase/cap-nhat-ux20.sql` (chạy lại được, grant theo cột như các cột đang có của `profiles`; sửa cả `schema.sql`), máy chủ chưa chạy file đó thì app giữ như nay; thêm kiểm tra vào `tests/supabase/rls-test.sql`, sửa `tests/supabase/fake-backend.js`; hàm mới của kho có ở cả hai kho.
> - **Chọn môn:** thẻ `#subjBox` (nhóm `div.subj-pick` gồm nút `button[aria-pressed]` cao ≥ 44px, đã chọn có “✓”; không dùng lớp `.chip`) ở trang Tài khoản của con (chạm là lưu) và form hồ sơ của bố mẹ; tab Bài ôn của con khối 10–12 chưa chọn môn có dòng nhắc `#subjHint` (link “Chọn môn →”, nút “Thôi” nhớ ở `ontap_subj_hint_v1`).
> - **Dùng ở:** tab Bài ôn cả hai bên (môn không học gom vào `details.tsub.more` “Môn khác · 3 môn”), tiến độ, huy hiệu, Hôm nay, thẻ của con, gợi ý tuần, chi tiết kì thi, nhóm thi tốt nghiệp.
> - Sửa câu “Thu thập dữ liệu tối thiểu” ở đầu CLAUDE.md thành “tên hiển thị, khối, lớp; con khối 10–12 thêm môn học lựa chọn và môn thi tốt nghiệp tự chọn”.
> - Trong Pull Request ghi rõ việc của chủ app: chạy `supabase/cap-nhat-ux20.sql` một lần sau khi Merge (thêm dòng vào mục 2 của file này).
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.7, 9.8, 9.15, 9.20, 9.21), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `node tests/kiem-tra-de.js`, `tests/e2e.js` (bước mới, khối 12 đã bật), `node tests/supabase/admin-test.mjs`, `node tests/supabase/store-test.mjs`, `tests/supabase/cloud-e2e.js`, và `sh tests/supabase/run.sh` (in `RLS OK`; máy không có PostgreSQL thì ghi rõ trong Pull Request) đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux20/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX18 · Đề thi thử làm ra giấy (PO chọn 26/11/2026; PD thiết kế 27/11/2026; trước 10/2/2027, sau UX20)</summary>

**Phiên UX18 · Đề thi thử làm ra giấy (X56)**
> Đọc CLAUDE.md (bảng chữ `TXT`; đề tính điểm `pts`, `pt`, `part`, `auto`; “Làm bài tập trung”), mục “Phiên UX18” của docs/CAI-TIEN-UX-4X.md (X56, “Rà lại ngày 27/11/2026”, “Xong khi”; ảnh docs/hinh-ux-4x/ux18-lam-ra-giay.jpg), khung W1–W3 ở section UX18 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-254). Chỉ sửa `js/quiz.js`, `css/app.css`; cả hai bản:
> - **Trang cả đề:** đề tính điểm có câu tự luận, làm như thi: nút “Xem cả đề” (`#qzAll`) trong bảng số câu mở trang đọc cả đề (đoạn chung, hình, các ý; không có ô trả lời), cuối trang `#qzAllBack` “Về câu đang làm”; đề mà mọi câu tự chấm mở thẳng trang này khi bắt đầu, cuối trang là nút chính `#qzAllDone` “Làm xong, chấm bài”. Lượt dở của UX16 giữ được cả khi đang ở trang này.
> - **Lời hỏi khi nộp:** đếm riêng câu chấm tự động còn trống (“… sẽ tính là sai”) và câu tự luận (“bạn chấm ngay sau khi nộp”).
> - **Chấm từng bài:** màn kết quả của đề tính điểm có câu tự luận mở đầu bằng `section.panel#qzMark` (“Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài”, thanh tiến độ, các ý của bài, nút “Bài 2 →”); bài là `part` của câu, không có thì theo đoạn chung `p`, rồi từng câu; chấm xong thì thu thành “Đã chấm 7/7 bài”.
> - Chữ mới ở cả hai cột `TXT` (`allBtn`, `allIntro`, `allDone`, `allBack`, `essayLeft`, `markHead`, `markHint`, `markNext`, `markDone`). Cách chấm, cách lưu điểm, `onMarks` không đổi.
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.11), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js` (bước mới theo “Xong khi”; bước L47, K5 vẫn qua), `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux18/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX19 · Đường tới kì thi lớn (PO chọn 26/11/2026; PD thiết kế 27/11/2026; trước 20/2/2027, sau UX18)</summary>

**Phiên UX19 · Đường tới kì thi lớn (X57, X58)**
> Đọc CLAUDE.md (quy tắc một chính, một phụ, một thứ ba; “Con biết mình đã ôn đến đâu”), mục “Phiên UX19” của docs/CAI-TIEN-UX-4X.md (X57, X58, “Rà lại ngày 27/11/2026”: thẻ chỉ để xem, “Xong khi”; ảnh docs/hinh-ux-4x/ux19-ki-thi-lon.jpg chụp trước khi rà lại), khung Y1, Y2 ở section UX19 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-287). Làm cho cả hai bản:
> - **Hôm nay:** khối có kì thi lớn (`kind: "thi-khac"`) chưa qua mà không phải kì của bài chính thì thêm `section.panel.big-ex#bigExam` ngay sau thẻ bài chính: tên kì · còn N ngày, ngày · môn thi, “Đề thi thử đã làm 0/16” (`progressOf`, sau UX20 chỉ môn thi của con) và thanh, “ · gần nhất 6,5/10” khi có điểm. Thẻ không có nút, link.
> - **Thẻ của con** (`kidCard`): dòng `.kid-ev` thứ hai có icon/target: “Thi vào 10 còn 175 ngày · đề thi thử 2/16 · gần nhất 6,5/10”.
> - **Tin nhắn tuần** (`reportMsg`): đã làm ít nhất một đề thi thử thì thêm dòng “• Thi thử vào 10: 2/16 đề, gần nhất 6,5/10.”; **gợi ý tuần** (`weekTips`, X58) cho đề tính điểm ghi theo điểm: “Vật lí thi thử 6,5/10 điểm: xem lại các câu sai rồi làm một đề thi thử khác.”.
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.7, 9.8, 9.14), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js` (bước mới “the big exam on Today and the child card (UX19)”; bước UX8, UX23b đọc tin nhắn, gợi ý), `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux19/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX21 · Làm đề bằng bàn phím (PO chọn 26/11/2026; PD thiết kế 27/11/2026; trước 28/2/2027, sau UX19; không kịp thì sau khi mở dùng thử)</summary>

**Phiên UX21 · Làm đề bằng bàn phím (X60)**
> Đọc CLAUDE.md (bảng chữ `TXT`; “Dạng câu mới phải làm được bằng chạm”), mục “Phiên UX21” của docs/CAI-TIEN-UX-4X.md (X60, “Rà lại ngày 27/11/2026”, “Xong khi”), khung Z1 ở section UX21 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-319). Chỉ sửa `js/quiz.js`, `css/app.css`; cả hai bản:
> - Câu nhiều lựa chọn: phím 1–4 hoặc A–D chọn lựa chọn theo thứ tự đang hiện; Enter bấm nút chính của câu (Kiểm tra, Trả lời, Câu tiếp); không bắt phím khi con đang gõ trong ô nhập, khi hộp hỏi lại đang mở, ở trang cả đề của UX18.
> - Sau lần gõ phím đầu tiên, dưới câu có dòng nhỏ `keyHint` “Phím 1–4 chọn đáp án, Enter để tiếp” (máy cảm ứng không thấy); chữ ở cả hai cột `TXT`.
>
> Ghi chi tiết tính năng vào mục 9 của docs/TINH-NANG.md (9.11), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md chỉ thêm quy tắc chung, tên hàm, id, khóa lưu mới và dòng trỏ, giữ dưới 80 KB (`wc -c CLAUDE.md`). Chạy `tests/e2e.js` (bước mới ở 1366 × 768 và 360px theo “Xong khi”), `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux21/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge); làm xong thì cập nhật bảng “Đã xong”, dòng của phiên ở mục 3, và khối này ghi “đã làm, chờ kiểm thử thiết kế”.

</details>

<details><summary>Phiên UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…” (chủ app chọn 25/11/2026; làm sớm, trước các phiên 4.x khác)</summary>

**Phiên UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…”** (chủ app chọn 25/11/2026)
> Đọc CLAUDE.md (nhất là quy tắc “Mỗi màn tối đa một hành động chính, một phụ, một thứ ba”), mục 2 và mục “Phiên UX22” của docs/CAI-TIEN-UX-4X.md (vấn đề X62–X65, đề xuất, “Xong khi”, ảnh docs/hinh-ux-4x/ux22-hom-nay.jpg, ux22-bai-on.jpg), khung R1–R3 ở section UX22 của trang Master 4.x trong Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=380-63). Làm đúng đề xuất đó cho cả hai bản (bản lưu trên máy, bản đám mây). Không đổi tên đề trong data/banks/, kết quả đã lưu, cách chấm, cách lưu:
> - **Hôm nay:** thẻ bài chính có tên ngắn (“Toán · Bài ôn 1”), một dòng lí do, nút chính Ôn luyện và nút phụ Làm như thi · <số phút>. Chạm là vào câu 1 (`#/quiz/<mã>?cach=on-luyen|thi`, rồi `history.replaceState` về `#/quiz/<mã>`). Đề thi thử có một nút “Mở đề thi thử”, bài ôn dạng trang một nút “Vào ôn”. Thẻ đã ôn: Ôn luyện là nút phụ, Làm như thi là link. Bỏ nút Bắt đầu, link “Tất cả bài ôn…”, bài phụ, Kết quả gần đây, Kì thi tiếp theo.
> - **Tab Bài ôn:** một nút vàng (bài chính của Hôm nay), còn lại nền nhạt hoặc viền có ✓. Ở kì kiểm tra định kì gọi “Bài ôn 1, 2”, “Ôn tổng hợp” (cuối hàng); đề thi thử giữ “Đề N”. Dòng môn “Mỗi bài 25 câu”; dòng dưới tiêu đề “Bấm vào một bài để bắt đầu. Bài màu vàng nên làm trước.”; nút căn trái ở 360px.
> - **Tên hiển thị một chỗ:** `Quiz.title` đổi cả tiếng Việt và tiếng Anh (“Review N”, “Mixed review”), dùng ở mọi màn hiện tên đề hoặc `label`; “Bài ôn N”, “Ôn tổng hợp” không tách dòng; ô tìm đề nhận cả tên cũ; huy hiệu “Hết bài ôn”.
>
> Sửa CLAUDE.md, docs/TINH-NANG.md theo “Xong khi”. Chạy `node tests/kiem-tra-de.js`, `tests/e2e.js` (bước mới và các bước cũ đọc chữ đã đổi), `tests/supabase/store-test.mjs`, `tests/supabase/cloud-e2e.js` đến khi in OK. Chụp ảnh 360px sáng/tối, chép sang docs/hinh-ux22/. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge).

</details>

<details><summary>Phiên G0 · Chuẩn bị dùng thử: Điều khoản, Quyền riêng tư, dòng dùng thử (tháng 2/2027, trước B1; xong trước khi mở dùng thử)</summary>

**Phiên G0 · Chuẩn bị dùng thử: Điều khoản, Quyền riêng tư, dòng dùng thử** (tháng 2/2027, trước B1; xong trước khi mở dùng thử)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Dùng thử miễn phí đến: 30/6/2027 (PO chọn ngày 26/11/2026, sau kì thi tốt nghiệp THPT; chủ app muốn ngày khác thì sửa trước khi dán). Không đổi gói, bảng plans, Store.can.
> - **Trang tĩnh** dieu-khoan.html và quyen-rieng-tu.html: nội dung khung theo Luật Bảo vệ dữ liệu cá nhân 2025 (hiệu lực 1/1/2026), để chủ app sửa lời trước khi Merge:
>   - app chỉ thu những gì ở mục “Bảo mật và quyền riêng tư” của docs/HUONG-DAN-SUPABASE.md: tên đăng nhập, tên hiển thị của gia đình; tên, hình, khối, lớp của hồ sơ con do phụ huynh tạo; kết quả làm bài; câu bị báo sai; ghi chú của chủ app về tài khoản (ví dụ cách liên lạc); không có email, số điện thoại, ngày sinh, ảnh của trẻ;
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
