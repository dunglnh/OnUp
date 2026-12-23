# Kế hoạch phát triển OnUp

> **Tìm nhanh:** tiến độ từng khối, từng mốc: bảng “Tiến độ” ở đầu mục 1 · phiên làm đề, dò sách, kĩ thuật cho đề: hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) (mở từ trên xuống) · phiên sửa lỗi: mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) · việc của chủ app: mục 2 · thứ tự các phiên: mục 3 · lời giao việc phiên giao diện, chuẩn bị bán: mục 4 · đã xong: mục 1.

> **Trạng thái (23/12/2026):** trang thật https://dunglnh.github.io/OnUp/ chạy bản đám mây từ 17/10/2026 (PR #27), chỉ dành cho gia đình được mời. Đã gộp tới PR #513 (bảng “Đã xong” ở mục 1). Phiên xong chỉ sửa ngày và số PR ở dòng này.

> **Đã chốt 18/10/2026, đổi mốc 21/10/2026:** đủ đề lớp 4–12 và rà xong trong tháng 2/2027; từ đầu tháng 3/2027 mời khách tiềm năng dùng thử miễn phí đến hết các kì thi của năm học 2026–2027 (kì cuối là thi tốt nghiệp THPT, dự kiến 11–12/6/2027); mở bán chính thức từ tháng 6/2027 nếu không vướng thủ tục hành chính (thay mốc “bán khi đủ đề lớp 4–12, khoảng cuối năm học 2028–2029” của ngày 18/10; nhịp cần, mốc kiểm tra và cách lùi khi chậm ở mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); trong thời gian dùng thử và đến lúc bán, gói Miễn phí giữ như hiện nay (5 hồ sơ, mọi đề; bảng `plans` không đổi); gói Miễn phí lúc bán đọc được đề nào thì chốt trước 15/3/2027 vì Phiên B2 cần biết (đổi ngày 23/12/2026), số hồ sơ con và giá của hai gói chốt giữa tháng 5/2027; các phiên chuẩn bị G0a, G0b, B1 làm trước khi mở dùng thử, B2, B4, G1 trước khi bán (mục 3); Supabase giữ gói Free đến khi bắt đầu thu tiền (chủ app xuất CSV hằng tuần, mở app mỗi tuần); trang công khai chỉ dành cho gia đình được mời, gia đình dùng thử cũng do chủ app tạo tài khoản (màn đăng nhập có dòng “Chưa có tài khoản?”, Phiên S1; muốn mở tự đăng kí thì đổi quyết định này trước, việc 9 ở mục 2); câu sai báo bằng nút trong app (Phiên R1), GitHub Issues chỉ còn cho chủ app; không ghi giá bán, chi phí hay so sánh đối thủ vào repo. Thiết kế gói: mục 9 của [THIET-KE-TAI-KHOAN.md](THIET-KE-TAI-KHOAN.md).

> **Bài ôn dạng trang (24/10/2026, chủ app giao PO quyết; sửa 27/11/2026):** giữ bốn bài ôn `modules/`; tính năng giao diện mới mặc định chỉ làm ở đề ngân hàng (`js/quiz.js`), bài ôn chỉ sửa nội dung, lỗi (làm cả hai khi chủ app yêu cầu rõ, như L38, L39); gộp bài ôn vào ngân hàng làm cùng đợt rà sách 2027. Ôn theo chủ đề từ ngân hàng thì không đợi 2027: ngày 27/11/2026 chủ app yêu cầu cho con ôn theo chủ đề mỗi tuần, tab Bài ôn chọn “Ôn theo chủ đề” hay “Làm đề như thi” trước (Phiên UX23). IOE là cuộc thi tự nguyện, chỉ là phần thêm cho con nào tham gia: không lên thẻ Hôm nay, không tính vào tiến độ kì thường (chủ app chốt 27/11/2026; quy tắc ở CLAUDE.md, Phiên 9aa).

> **Quy ước:** chỉ file này ghi trạng thái và lộ trình; CLAUDE.md, README và các tài liệu khác chỉ trỏ sang đây. Làm xong một phiên thì: thêm **một dòng ngắn** vào cuối bảng “Đã xong” ở mục 1 (số PR và tiêu đề Pull Request, không chép mô tả); sửa ngày và số PR ở dòng trạng thái; phiên làm đề, rà soát sửa ô của mình trong bảng “Tiến độ” ở đầu mục 1 (Quy định chung ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); xóa dòng (hay tên) của phiên ở mục 3, dòng nhóm không ghi thêm danh sách phiên đã xong; xóa lời giao việc của phiên (ở mục 4 hoặc ở file đang giữ lời giao việc đó; phiên UX, UI thì xóa sau lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md), bản 3.x ở mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md), bản 4.x ở mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)). Không viết thêm vào “Tiếp theo”, trừ khi thứ tự lớn đổi; lượt PO viết lại đoạn đó khi nó đã cũ. Chi tiết của phiên để ở mô tả Pull Request; lịch sử git giữ bản cũ. Đổi quyết định thì sửa đoạn “Đã chốt” trước.

> **Tiếp theo (22/12/2026)** (tiến độ từng khối, từng mốc: bảng “Tiến độ” ở đầu mục 1):
> - Lớp 7, 8 xong 14/12/2026 (bốn kì, RS7, RS8; bật khối ở PR #414, #439). Lớp 10 giữa kì II xong 15/12/2026 (PR #454–#457, #459–#461), cuối năm xong 16/12/2026 (PR #462–#464, #466–#468, #471); Phiên RS10 (PR #474) rà đề lớp 10 và bật khối 10, chủ app Merge rồi mời vài gia đình có con lớp 10 dùng thử. Lớp 11 giữa kì II xong 18/12/2026 (PR #475, #477–#480, #483, #484), cuối năm xong 19/12/2026 (PR #486–#492); Phiên RS11 (PR #493) rà đề lớp 11 và bật khối 11, chủ app Merge rồi mời vài gia đình có con lớp 11 dùng thử.
> - Lớp 10, 11 (mốc kiểm tra 20/1/2027, dự phòng đến 28/2/2027): hàng đợi theo thứ tự lớp 10 cuối kì I (kì đã thi, đề cho năm học 2027–2028; Toán, Ngữ văn, Tiếng Anh, Vật lí và Hoá học, Sinh học và GDKT&PL, Lịch sử và Địa lí xong ở PR #494–#496, #498, #500, #501); lượt PO ngày 18/12/2026 thêm lớp 10 giữa kì I (7 phiên) và lớp 11 cuối kì I Toán, Ngữ văn, Tiếng Anh, Vật lí và Hoá học, Sinh học và GDKT&PL (5 phiên) vào cuối nhóm hạn 20/1/2027; lượt PO ngày 22/12/2026 thêm lớp 11 cuối kì I Lịch sử và Địa lí, Tin học và Công nghệ (2 phiên) và giữa kì I (7 phiên): mọi phiên làm đề lớp 10, 11 đã có lời giao việc. **Chiều 22/12/2026 chủ app yêu cầu làm bảy phiên cuối kì I lớp 11 trước** (kì đang thi, đến 8/1/2027): chúng đứng đầu hàng đợi (Toán, Ngữ văn, Tiếng Anh, Vật lí và Hoá học xong ở PR #506, #508, #509, #510), rồi đến lớp 10 cuối kì I còn một phiên, giữa kì I lớp 10, lớp 11. Nhịp 14–16/12 khoảng 6 phiên mỗi ngày: lượt tự chạy chạy đều, RS10, RS11 Merge sớm thì hai khối xong khoảng cuối tháng 12/2026 – đầu tháng 1/2027, sớm hơn mốc. Phiên UX20 đã xong trước khi bật hai khối này.
> - Chốt ngày 16/12/2026 (chủ app giao PO chốt các điểm còn chờ): cuối hàng đợi, hạn 28/2/2027, có Phiên 9ac (lời dặn của đề, hai hình; L56, L57) và ba phiên BS9-hk1-toan, BS9-hk1-van, BS12-hk1 (chủ đề học kì I của môn thi vào 10, tốt nghiệp; X85). Lượt PD ngày 16/12/2026 đã kiểm thử thiết kế Phiên UI3, Phiên Logo (đạt) và vẽ khung Phiên UX29 (chủ đề ít câu, một từ cho mỗi thứ; X85, X89, gộp thêm X95, X96 của lượt đó); Phiên UX29 làm ngày 22/12/2026 (PR #507), chủ app Merge.
> - Tối 16/12/2026 chủ app yêu cầu tách Tin học, Công nghệ lớp 4, 5 thành hai môn: Phiên 9ad (L58) đã gộp ở PR #473 (16/12/2026; 12 đề “Tin học và Công nghệ” thành 24 đề “Tin học”, “Công nghệ”).
> - Chạy thử mọi vai ngày 22/12/2026 (chủ app giao PO; mục 3, 4 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)): sáu lỗi L60–L65 thành Phiên 9af (đề thi thử có tự luận: nộp bài rồi rời màn khi chưa lưu điểm tự chấm là mất bài; màn xem lại câu sai thiếu hình, bốn ý, đoạn đọc), làm cùng ngày ở phiên mở tay (PR #505), chủ app Merge. Điểm khó dùng X97–X104 thành hai phiên, chủ app chọn cả hai cùng ngày: UX30 (báo cáo, lịch thi của Phụ huynh, ôn liền mạch; làm ngày 23/12/2026, PR #511, chủ app Merge), K7 (nhập đề dán từ Word; cuối hàng đợi, hạn 28/2/2027).
> - Giao diện (chủ app mở phiên tay và Merge, vì sửa `js/`): mọi phiên UX 4.x, Phiên UI3, Phiên Logo đã gộp và kiểm thử thiết kế, đạt (mục 6 của [CAI-TIEN-UX-4X.md](CAI-TIEN-UX-4X.md)); UX29, UX30, UI3b làm ở PR #507, #511, #513, chờ kiểm thử thiết kế. Trang thật chưa có thẻ Môn học của con lớp 12, ngày “Đã sửa” và lời cảm ơn cho con khi câu con báo đã sửa cho tới khi chủ app chạy `supabase/cap-nhat-ux20.sql`, `supabase/cap-nhat-ux28.sql` (việc 1 ở mục 2). Mã X tiếp theo X105. Không chạy cùng lúc hai phiên sửa `js/app.js` hay `js/quiz.js`. Pull Request của phiên mở tay còn mở thì lượt tự chạy làm đề nghỉ, nên Merge sớm.
> - Đề kiểm tra chung của Sở (Thông tư 89/2026; lớp 5, 9, 12): Hà Nội (18/12/2026), TP.HCM (21–22/12) đã kiểm tra, đề đã đăng trên mạng; các tỉnh khác từ cuối tháng 12 đến tháng 1/2027 (bảng ở mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Ngày 22/12/2026 chủ app yêu cầu thêm đề theo đề của từng năm để năm sau con làm thử. PO đã so đề thật với kho: kiến thức khớp, dạng đề lệch (đề thật có tự luận, 35–90 phút, thang 10). Cuối hàng đợi, hạn 28/2/2027: Phiên K6 (tên, nút, dòng riêng; sửa `js/`, chủ app Merge) rồi N9-dc1-toan, N9-dc1-van, N12-dc1-toan, N12-dc1-van, N5-dc1-toan-tv: 12 đề “Theo đề Hà Nội 2026”, “Theo đề TP.HCM 2026”, soạn mới theo cấu trúc đề thật, không chép đề của Sở. Bộ cuối năm cùng khung xong trước 6/4/2027 (Hà Nội kiểm tra chung cuối kì II ngày 27/4/2027). Lịch mặc định của app là khoảng dự kiến và máy đang dùng không tự nhận ngày mới, nên gia đình ở tỉnh chưa kiểm tra tự sửa ngày (việc 7 ở mục 2; PO chốt 16/12/2026 không thêm phiên sửa `js/store.js`).
> - Đề thi thử vào 10 Tiếng Anh vẫn hoãn: quy chế tuyển sinh năm 2027 còn là dự thảo (tra lại 16/12/2026); xét lại trước 28/2/2027 (đoạn “Quyết định còn hiệu lực khi viết lời giao việc”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)).
> - Chuẩn bị dùng thử: chủ app chốt các điểm của việc 9 (mục 2) trước 31/1/2027, gồm các việc theo luật bảo vệ dữ liệu cá nhân (đồng ý của Phụ huynh, hai hồ sơ đánh giá tác động, dữ liệu lưu ở Singapore; PO tra ngày 16/12/2026); G0a (hai trang Điều khoản, Quyền riêng tư) làm đầu tháng 1/2027 để người hiểu luật có trang mà xem trước 31/1; G0b (Phụ huynh xác nhận đồng ý), B1 làm trong tháng 2/2027; mở dùng thử đầu tháng 3/2027.
> - PO rà lời giao việc ngày 23/12/2026 (chủ app giao, xem kĩ các phiên code; chủ app đồng ý cùng ngày): thêm Phiên 9ag (đề bài mất dấu xuống dòng, L66; chủ app mở tay), 9ah (kiểm thử hỏng, chập chờn, L67; hàng đợi), D2 (tách CLAUDE.md); tách G0 thành G0a, G0b; viết lại B1, B2, viết mới B4, bổ sung G1; sửa K6, K7 và Quy định chung của các phiên N.

## 1. Tình hình hiện tại

### Tiến độ (9/12/2026)

Xem nhanh tiến độ ở đây. Phiên làm đề xong thì sửa ô của khối, kì mình; phiên rà soát bật khối thì sửa cột “Bật” và cột “Rà soát” (ý cuối của Quy định chung, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Lượt PO soát lại bảng mỗi ngày và sửa hai bảng “Mốc”, “Việc khác”. Số đề, số câu từng khối, từng kì: mục 1 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md).

**Đề theo khối** (✓: đủ đề mọi môn của kì; “2/6”: số phiên đã xong trên số phiên của kì; —: khối không có kì này):

| Khối | Bật | Giữa kì I | Cuối kì I | Giữa kì II | Cuối năm | Đề thi thử | Rà soát |
|---|---|---|---|---|---|---|---|
| 4 | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ dò sách DS (25/10/2026) |
| 5 | ✓ PR #344 | ✓ | ✓ | ✓ | ✓ | — | ✓ RS5 |
| 6 | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ dò sách DS (25/10/2026) |
| 7 | ✓ PR #414 | ✓ | ✓ | ✓ | ✓ | — | ✓ RS7 |
| 8 | ✓ PR #439 | ✓ | ✓ | ✓ | ✓ | — | ✓ RS8 |
| 9 | ✓ PR #258 | ✓ | ✓ | ✓ | ✓ | vào 10: Toán ✓, Ngữ văn ✓, Tiếng Anh hoãn (0/3) | ✓ RS9 |
| 10 | ✓ PR #474 | 0/7 | 6/7 | ✓ | ✓ | — | ✓ RS10 |
| 11 | ✓ PR #493 | 0/7 | 5/7 | ✓ | ✓ | — | ✓ RS11 |
| 12 | ✓ PR #334 | ✓ | ✓ | ✓ | ✓ | tốt nghiệp ✓ (11 môn, 80 đề) | ✓ RS12 |

Lời giao việc: lớp 10 giữa kì II, cuối năm, RS10 và lớp 11 giữa kì II, cuối năm, RS11 đã xong; lớp 10 cuối kì I, giữa kì I và lớp 11 cuối kì I, giữa kì I đã ở hàng đợi (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); lượt PO 14/12, 15/12, 16/12, 18/12, 22/12/2026).

**Mốc** (nhịp đo được và cách lùi khi chậm: mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)):

| Mốc | Hạn | Tình hình |
|---|---|---|
| Lớp 9 đủ đề, bật khối | 15/11/2026 | ✓ 2/11/2026 (trừ đề thi thử vào 10 Tiếng Anh, hoãn) |
| Lớp 12, 5 đủ đề, bật khối | 10/12/2026 | ✓ 6/12/2026 |
| Lớp 7, 8 đủ đề, rà soát, bật khối | 31/12/2026 | ✓ 14/12/2026 (50/50 phiên; đã rà, bật khối ở RS7, RS8; giữa kì I lớp 7, 8 là kì đã thi, đề dùng cho năm học 2027–2028) |
| Lớp 10, 11 đủ đề, rà soát, bật khối | 20/1/2027 (dự phòng đến 28/2/2027) | 41/58 (sáng 23/12/2026); 17 phiên còn lại đều đã ở hàng đợi, lớp 11 cuối kì I làm trước (chủ app yêu cầu 22/12/2026). Nhịp ngày 20, 21, 22/12 là 2, 1, 5 phiên: xong khoảng 30/12/2026 – 8/1/2027, trước hạn |
| Đủ đề lớp 4–12, rà xong (mốc chủ app) | 28/2/2027 | |
| Mở dùng thử | đầu tháng 3/2027 | trước đó G0a (đầu tháng 1/2027), G0b, B1 (tháng 2/2027) |
| Mở bán | tháng 6/2027 | trước đó B2, B4, G1 (xong trước 31/5/2027) |

**Việc khác:**

| Việc | Hạn | Tình hình |
|---|---|---|
| Giao diện 4.x | 28/2/2027 | mọi phiên UX 4.x đã kiểm thử thiết kế, đạt: UX22, UX23a, UX23b (8/12/2026); UX17, UX23c, UX16, UX20 (9/12/2026); UX24, UX18, UX19, UX21 (11/12/2026); UX18b, UX26, UX27, UX28 (PR #427, #430, #431, #434; 12/12/2026). Phiên UI3 (màu Cổ vịt, PR #424) và Phiên Logo (PR #452) kiểm thử 16/12/2026, đạt. Phiên UX29 (chủ đề ít câu, một từ cho mỗi thứ; X85, X89, X95, X96; khung H1–H4) đã làm ở PR #507, chờ kiểm thử thiết kế. Phiên UX30 (phụ huynh đọc đúng lúc, con ôn liền mạch; X97–X100, X102–X104) đã làm ở PR #511, chờ kiểm thử thiết kế. Phiên UI3b (viền focus, viền ô nhập, biểu tượng trong manifest; X92–X94; cả bốn bài ôn dạng trang, chủ app duyệt 17/12/2026) đã làm ở PR #513, chờ kiểm thử thiết kế. Đợt UAT 22/12/2026, chủ app chọn cả hai: Phiên UX30 và Phiên K7 (X101; cuối bảng “Hàng đợi”). Mã X tiếp theo X105 |
| Sửa lỗi | ngay (9ag); 31/12/2026 (9ah); 28/2/2027 (9ac) | Phiên 9ag (đề bài lớp 10 mất dấu xuống dòng; L66) chủ app mở tay, lời giao việc ở mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); Phiên 9ah (kiểm thử hỏng, chập chờn; L67) ở bảng “Hàng đợi”; Phiên 9af (L60–L65, chạy thử mọi vai 22/12/2026) đã làm ở PR #505, chủ app Merge; Phiên 9ae (Toán 6 cuối kì I: chủ đề “Toán thực tế, suy luận”, 30 câu; L59) đã gộp ở PR #482; Phiên 9ad (L58) đã gộp ở PR #473; Phiên 9ac (lời dặn của đề, hai hình; L56, L57) ở bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); mã lỗi mới tiếp theo L68 |
| Tài liệu cho phiên Claude Code | trước Phiên K6 | Phiên D2 (tách CLAUDE.md thành phần lõi và quy tắc theo file; PO viết 23/12/2026), lời giao việc ở mục 4; chủ app mở tay khi không có phiên nào đang chạy. Chưa có phiên: cách chạy riêng một bước của `tests/e2e.js` (20–25 phút mỗi lượt; Phiên UX30, UI3b phải tự tách để chạy thử) |
| Chủ đề học kì I của môn thi vào 10, tốt nghiệp | 28/2/2027 | BS9-hk1-toan, BS9-hk1-van, BS12-hk1 (143 câu, 36 chủ đề) ở cuối hàng đợi (PO chốt 16/12/2026, X85); chủ đề học kì I khác và chủ đề của đề thi thử tốt nghiệp để đợt rà sách 2027 |
| Đề theo đề kiểm tra chung của Sở (lớp 5, 9, 12; Hà Nội, TP.HCM) | 28/2/2027 (cuối kì I); 6/4/2027 (cuối năm) | chủ app yêu cầu 22/12/2026; PO đã so đề thật cuối kì I năm 2026 với kho (mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)): kiến thức khớp, dạng đề lệch. Cuối kì I: 0/6 phiên (K6 và năm phiên N*-dc1-*, cuối bảng “Hàng đợi”). Cuối năm: PO viết lời giao việc trước 15/2/2027 |
| Lịch cuối kì I của lớp 5, 9, 12 trong app | trước ngày kiểm tra của từng tỉnh | Hà Nội, TP.HCM đã kiểm tra; tỉnh khác từ cuối tháng 12/2026 đến tháng 1/2027. Lịch mặc định là khoảng dự kiến, máy đang dùng không tự nhận ngày mới: gia đình có con lớp 5, 9, 12 ở tỉnh chưa kiểm tra sửa ngày trong Khu phụ huynh (việc 7) |
| Việc của chủ app có hạn (mục 2) | 31/1/2027 | việc 9: cách mời gia đình dùng thử, ngày hết dùng thử, Supabase Pro, tên miền, khung trang Quyền riêng tư, các việc theo luật bảo vệ dữ liệu cá nhân (hai hồ sơ đánh giá tác động, đồng ý của Phụ huynh; PO tra 16/12/2026); việc 5: cuối học kì I hỏi vài gia đình, nhật ký chạy thử (mục 5) chưa ghi từ 18/10/2026 |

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
| #438 | Phiên N8-ck2-tin-congnghe: ngân hàng Tin học 8, Công nghệ 8 cuối năm, 108 câu; tests/tin-congnghe8-ck2.js |
| #439 | Phiên RS8: rà soát đề lớp 8, bật khối 8 |
| #440 | Phiên N7-gk1-toan: ngân hàng Toán 7 giữa kì I, 100 câu; tests/toan7-gk1.js |
| #441 | Phiên N7-gk1-van: ngân hàng Ngữ văn 7 giữa kì I, 50 câu; tests/van7-gk1.js |
| #442 | Phiên N7-gk1-ta: ngân hàng Tiếng Anh 7 giữa kì I, 75 câu; tests/ta7-gk1.js |
| #443 | Phiên N7-gk1-khtn: ngân hàng KHTN 7 giữa kì I, 75 câu; tests/khtn7-gk1.js |
| #444 | Phiên N7-gk1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 7 (79 câu), GDCD 7 (50 câu) giữa kì I; tests/lsdl-gdcd7-gk1.js |
| #445 | Phiên N7-gk1-tin-congnghe: ngân hàng Tin học 7 (50 câu), Công nghệ 7 (50 câu) giữa kì I; tests/tin-congnghe7-gk1.js |
| #446 | Phiên N8-gk1-toan: ngân hàng Toán 8 giữa kì I, 100 câu; tests/toan8-gk1.js |
| #447 | Phiên N8-gk1-van: ngân hàng Ngữ văn 8 giữa kì I, 50 câu; tests/van8-gk1.js |
| #449 | Phiên N8-gk1-ta: ngân hàng Tiếng Anh 8 giữa kì I, 75 câu; tests/ta8-gk1.js |
| #450 | Phiên N8-gk1-khtn: ngân hàng KHTN 8 giữa kì I, 75 câu; tests/khtn8-gk1.js |
| #451 | Phiên N8-gk1-lsdl-gdcd: ngân hàng Lịch sử và Địa lí 8 (74 câu), GDCD 8 (50 câu) giữa kì I; tests/lsdl-gdcd8-gk1.js |
| #452 | Phiên Logo: logo Khối ghép có mũ trên thanh trên, khẩu hiệu “Ôn luyện mỗi ngày”, biểu tượng app mới |
| #453 | Phiên N8-gk1-tin-congnghe: ngân hàng Tin học 8 (50 câu), Công nghệ 8 (50 câu) giữa kì I; tests/tin-congnghe8-gk1.js |
| #454 | Phiên N10-gk2-toan: ngân hàng Toán 10 giữa kì II, 100 câu; tests/toan10-gk2.js |
| #455 | Phiên N10-gk2-van: ngân hàng Ngữ văn 10 giữa kì II, 74 câu; tests/van10-gk2.js |
| #456 | Phiên N10-gk2-ta: ngân hàng Tiếng Anh 10 giữa kì II, 75 câu; tests/ta10-gk2.js |
| #457 | Phiên N10-gk2-vatli-hoahoc: ngân hàng Vật lí 10 (50 câu), Hoá học 10 (50 câu) giữa kì II; tests/vatli-hoahoc10-gk2.js |
| #459 | Phiên N10-gk2-sinhhoc-ktpl: ngân hàng Sinh học 10 (50 câu), GDKT&PL 10 (50 câu) giữa kì II; tests/sinhhoc-ktpl10-gk2.js |
| #460 | Phiên N10-gk2-lichsu-diali: ngân hàng Lịch sử 10 (50 câu), Địa lí 10 (50 câu) giữa kì II; tests/lichsu-diali10-gk2.js |
| #461 | Phiên N10-gk2-tin-congnghe: ngân hàng Tin học 10 (50 câu), Công nghệ 10 (50 câu) giữa kì II; tests/tin-congnghe10-gk2.js |
| #462 | Phiên N10-ck2-toan: ngân hàng Toán 10 cuối năm, 98 câu; tests/toan10-ck2.js |
| #463 | Phiên N10-ck2-van: ngân hàng Ngữ văn 10 cuối năm, 76 câu; tests/van10-ck2.js |
| #464 | Phiên N10-ck2-ta: ngân hàng Tiếng Anh 10 cuối năm, 75 câu; tests/ta10-ck2.js |
| #466 | Phiên N10-ck2-vatli-hoahoc: ngân hàng Vật lí 10 (50 câu), Hoá học 10 (50 câu) cuối năm; tests/vatli-hoahoc10-ck2.js |
| #467 | Phiên N10-ck2-sinhhoc-ktpl: ngân hàng Sinh học 10 (50 câu), GDKT&PL 10 (50 câu) cuối năm; tests/sinhhoc-ktpl10-ck2.js |
| #468 | Phiên N10-ck2-lichsu-diali: ngân hàng Lịch sử 10 (50 câu), Địa lí 10 (50 câu) cuối năm; tests/lichsu-diali10-ck2.js |
| #471 | Phiên N10-ck2-tin-congnghe: ngân hàng Tin học 10 (50 câu), Công nghệ 10 (50 câu) cuối năm; tests/tin-congnghe10-ck2.js |
| #473 | Phiên 9ad: Tin học, Công nghệ lớp 4, 5 thành hai môn (L58) |
| #474 | Phiên RS10: rà soát đề lớp 10, bật khối 10 |
| #475 | Phiên N11-gk2-toan: ngân hàng Toán 11 giữa kì II, 102 câu; tests/toan11-gk2.js |
| #477 | Phiên N11-gk2-van: ngân hàng Ngữ văn 11 giữa kì II, 74 câu; tests/van11-gk2.js |
| #478 | Phiên N11-gk2-ta: ngân hàng Tiếng Anh 11 giữa kì II, 75 câu; tests/ta11-gk2.js |
| #479 | Phiên N11-gk2-vatli-hoahoc: ngân hàng Vật lí 11 (50 câu), Hoá học 11 (50 câu) giữa kì II; tests/vatli-hoahoc11-gk2.js |
| #480 | Phiên N11-gk2-sinhhoc-ktpl: ngân hàng Sinh học 11 (50 câu), GDKT&PL 11 (50 câu) giữa kì II; tests/sinhhoc-ktpl11-gk2.js |
| #482 | Phiên 9ae: Toán 6 cuối kì I, chủ đề “Toán thực tế, suy luận” (30 câu, L59) |
| #483 | Phiên N11-gk2-lichsu-diali: ngân hàng Lịch sử 11 (50 câu), Địa lí 11 (50 câu) giữa kì II; tests/lichsu-diali11-gk2.js |
| #484 | Phiên N11-gk2-tin-congnghe: ngân hàng Tin học 11 (50 câu), Công nghệ 11 (50 câu) giữa kì II; tests/tin-congnghe11-gk2.js |
| #486 | Phiên N11-ck2-toan: ngân hàng Toán 11 cuối năm, 100 câu; tests/toan11-ck2.js |
| #487 | Phiên N11-ck2-van: ngân hàng Ngữ văn 11 cuối năm, 76 câu; tests/van11-ck2.js |
| #488 | Phiên N11-ck2-ta: ngân hàng Tiếng Anh 11 cuối năm, 75 câu; tests/ta11-ck2.js |
| #489 | Phiên N11-ck2-vatli-hoahoc: ngân hàng Vật lí 11, Hoá học 11 cuối năm, 105 câu; tests/vatli-hoahoc11-ck2.js |
| #490 | Phiên N11-ck2-sinhhoc-ktpl: ngân hàng Sinh học 11, GDKT&PL 11 cuối năm, 109 câu; tests/sinhhoc-ktpl11-ck2.js |
| #491 | Phiên N11-ck2-lichsu-diali: ngân hàng Lịch sử 11, Địa lí 11 cuối năm, 102 câu; tests/lichsu-diali11-ck2.js |
| #492 | Phiên N11-ck2-tin-congnghe: ngân hàng Tin học 11 (50 câu), Công nghệ 11 (52 câu) cuối năm; tests/tin-congnghe11-ck2.js |
| #493 | Phiên RS11: rà soát đề lớp 11, bật khối 11 |
| #494 | Phiên N10-ck1-toan: ngân hàng Toán 10 cuối kì I, 100 câu; tests/toan10-ck1.js |
| #495 | Phiên N10-ck1-van: ngân hàng Ngữ văn 10 cuối kì I, 76 câu; tests/van10-ck1.js |
| #496 | Phiên N10-ck1-ta: ngân hàng Tiếng Anh 10 cuối kì I, 75 câu; tests/ta10-ck1.js |
| #498 | Phiên N10-ck1-vatli-hoahoc: ngân hàng Vật lí 10 (62 câu), Hoá học 10 (67 câu) cuối kì I; tests/vatli-hoahoc10-ck1.js |
| #500 | Phiên N10-ck1-sinhhoc-ktpl: ngân hàng Sinh học 10 (63 câu), GDKT&PL 10 (63 câu) cuối kì I; tests/sinhhoc-ktpl10-ck1.js |
| #501 | Phiên N10-ck1-lichsu-diali: ngân hàng Lịch sử 10 (64 câu), Địa lí 10 (64 câu) cuối kì I; tests/lichsu-diali10-ck1.js |
| #505 | Phiên 9af: tự chấm không mất bài; xem lại câu sai đủ hình, đủ ý; chi tiết kì thi; chữ đúng sự việc (L60–L65) |
| #506 | Phiên N11-ck1-toan: ngân hàng Toán 11 cuối kì I, 100 câu; tests/toan11-ck1.js |
| #507 | Phiên UX29: chủ đề ít câu, một từ cho mỗi thứ; đề thi thử ở các số đếm (X85, X89, X95, X96) |
| #508 | Phiên N11-ck1-van: ngân hàng Ngữ văn 11 cuối kì I, 86 câu; tests/van11-ck1.js |
| #509 | Phiên N11-ck1-ta: ngân hàng Tiếng Anh 11 cuối kì I, 75 câu; tests/ta11-ck1.js |
| #510 | Phiên N11-ck1-vatli-hoahoc: ngân hàng Vật lí 11 (64 câu), Hoá học 11 (72 câu) cuối kì I; tests/vatli-hoahoc11-ck1.js |
| #511 | Phiên UX30: phụ huynh đọc đúng lúc, con ôn liền mạch (X97–X100, X102–X104) |
| #512 | Phiên N11-ck1-sinhhoc-ktpl: ngân hàng Sinh học 11 (65 câu), GDKT&PL 11 (61 câu) cuối kì I; tests/sinhhoc-ktpl11-ck1.js |
| #513 | Phiên UI3b: viền focus, viền ô nhập từ 3:1 với nền, manifest chỉ khai biểu tượng PNG (X92–X94); tests/do-vien.js |

</details>

## 2. Việc của chủ app (không tốn lượt Claude)

**Đang làm (từ 18/10/2026):**
1. **Supabase:**
   - Chạy một lần, nếu chưa chạy (SQL Editor → dán → Run; xem `docs/HUONG-DAN-SUPABASE.md`): `supabase/cap-nhat-k2.sql`, `supabase/cap-nhat-r1.sql` (sau Phiên R1), `supabase/cap-nhat-lich.sql` (sau PR #113), `supabase/cap-nhat-ux20.sql` (ngay sau khi Merge Pull Request của Phiên UX20; chưa chạy thì app vẫn chạy, chỉ chưa chọn được môn học cho con lớp 10–12), `supabase/cap-nhat-ux28.sql` (ngay sau khi Merge Pull Request của Phiên UX28; chưa chạy thì app vẫn chạy, chỉ chưa có ngày “Đã sửa”, lời cảm ơn cho con khi câu con báo đã sửa, ô số Pull Request ở trang admin). Không nhớ đã chạy chưa thì xem: form hồ sơ con lớp 10–12 có ô “Môn học” là đã chạy `ux20`; trang admin, tab Câu bị báo, bấm “Đã sửa…” có ô số Pull Request là đã chạy `ux28`.
   - Giữ gói Free đến khi bắt đầu thu tiền. Gói này không có sao lưu và dự án tự tạm dừng khi cả tuần không ai dùng, nên:
     - mỗi tuần vào Table Editor xuất CSV các bảng `families`, `profiles`, `results`, `exam_events`, `question_banks`, cất vào Google Drive;
     - dịp nghỉ dài (Tết, hè) vẫn mở app ít nhất mỗi tuần một lần; bị tạm dừng thì vào Supabase bấm Restore.
2. **Liên hệ:** điền `contactText`, `contactUrl` (ví dụ link Zalo) trong `js/config.js`, để người mở trang biết hỏi ai; muốn thẻ “Chưa có tài khoản?” ghi khác (ví dụ "Nhắn Zalo cho cô Lan để được mời") thì điền thêm `signupText`, `signupUrl`. `contactUrl` còn trống (23/12/2026): điền trước Phiên G0a (đầu tháng 1/2027), vì trang Quyền riêng tư phải có cách liên hệ. `main` đang được bảo vệ: sửa trên GitHub thì chọn "Create a new branch… and start a pull request", rồi tự Merge.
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
     - ngày hết dùng thử (hết các kì thi năm học 2026–2027), để điền vào lời giao việc G0a: PO chọn 30/6/2027 (ngày 26/11/2026; sau kì thi tốt nghiệp THPT dự kiến 11–12/6, có chỗ cho lịch thi lùi), đã điền vào G0a, G1; chủ app muốn ngày khác thì báo PO;
     - có lên Supabase Pro ngay khi mở dùng thử không: gói Free không có sao lưu, dữ liệu của gia đình dùng thử chỉ còn bản CSV hằng tuần.
   - Cũng trước 31/1/2027: mua tên miền cho B1; nhờ người hiểu luật xem trước hai trang Điều khoản, Quyền riêng tư (Phiên G0a làm đầu tháng 1/2027 để kịp hạn này), vì dữ liệu là của trẻ em. Mua tên miền, lên Supabase Pro khi chưa đăng kí kinh doanh không vướng luật: đó là chi tiêu của cá nhân, không phát sinh thuế; giữ hoá đơn. PO khuyên mua tên miền trong tháng 1/2027 (B1 cần), lên Supabase Pro trước ngày mở dùng thử, để dữ liệu của các gia đình có sao lưu.
   - Luật bảo vệ dữ liệu cá nhân (PO tra ngày 16/12/2026; cần người hiểu luật xác nhận). Luật áp dụng cả khi app miễn phí và cả với cá nhân chưa đăng kí kinh doanh, nên đến trước ngày mở dùng thử, không đợi ngày bán:
     - Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP có hiệu lực từ 1/1/2026. Bên giữ dữ liệu lập hồ sơ đánh giá tác động xử lý dữ liệu cá nhân, gửi Bộ Công an trong 60 ngày kể từ ngày đầu xử lý (Điều 21). Hộ kinh doanh, doanh nghiệp siêu nhỏ không phải lập hồ sơ này, trừ khi xử lý dữ liệu nhạy cảm hoặc dữ liệu của từ 100 nghìn người (Điều 38 của Luật, Điều 41 của Nghị định); cá nhân không có trong danh sách miễn.
     - Lưu dữ liệu trên máy chủ ở nước ngoài (Supabase, Singapore) được tính là chuyển dữ liệu cá nhân ra nước ngoài (Điều 17 của Nghị định): lập hồ sơ đánh giá tác động chuyển dữ liệu, gửi trong 60 ngày kể từ lần chuyển đầu (Điều 20 của Luật). Phần miễn ở Điều 38 không nhắc hồ sơ này.
     - Dữ liệu trẻ em: Nghị định 330/2026/NĐ-CP (hiệu lực 19/8/2026) phạt việc xử lý dữ liệu của trẻ em mà không xác minh độ tuổi, không có sự đồng ý theo luật. Phiên G0b thêm bước Phụ huynh xác nhận đồng ý (lời giao việc ở mục 4).
     - Nhờ người hiểu luật xem: hai hồ sơ, lời đồng ý của Phụ huynh, trang Quyền riêng tư, và có nên đăng kí hộ kinh doanh trước khi mở dùng thử. Trang thật đã có gia đình khác (ngoài nhà chủ app) dùng thì hỏi sớm, vì hạn 60 ngày tính từ lần xử lý đầu.
   - Tháng 2/2027, trước B1: chọn lên GitHub Pro hay giữ gói Free. Repo riêng tư ở gói Free thì nhánh `main` không còn được bảo vệ. Khi làm B1: làm theo docs/HUONG-DAN-CLOUDFLARE.md của phiên, gửi các gia đình đang dùng lời nhắn chuyển sang địa chỉ mới (mẫu ở Pull Request của B1); bật CAPTCHA (việc 8).
   - **Trước 15/3/2027 (trước B2): chốt gói Miễn phí lúc bán đọc được đề nào**, và “Ôn theo chủ đề”, Đề trộn của gói đó rút câu từ đâu. PO đếm ngày 23/12/2026 (câu chấm tự động, theo khối, môn, chủ đề): cả kho có 1 672 chủ đề, 1 414 chủ đề từ 5 câu, 1 220 chủ đề từ 10 câu; nếu gói Miễn phí chỉ có “đề số 1 mỗi môn mỗi kì” thì còn 573 chủ đề từ 5 câu, 99 chủ đề từ 10 câu, trong khi app mở sẵn “Ôn theo chủ đề” và gợi ý chủ đề từ 10 câu trước.
   - Tháng 3–4/2027: hỏi kế toán về thuế hộ, cá nhân kinh doanh, hóa đơn. Điều đã biết (PO tra ngày 16/12/2026): từ năm 2026 bỏ thuế khoán; hộ, cá nhân kinh doanh có doanh thu từ 500 triệu đồng/năm trở xuống không chịu thuế GTGT, TNCN nhưng vẫn khai một lần mỗi năm (hạn 31/1 năm sau); hoá đơn điện tử bắt buộc khi doanh thu từ 1 tỉ đồng/năm (Luật số 149/2025/QH15, Nghị định 68/2026/NĐ-CP). Đăng kí hộ kinh doanh trước ngày thu tiền đầu tiên.
   - Giữa tháng 5/2027: chốt số hồ sơ con của hai gói, giá và quyền lợi của gia đình dùng thử sau khi hết dùng thử, điền số hồ sơ và quyền lợi vào lời giao việc G1 (giá điền ở bảng `plans`, không ghi vào repo).
   - Sau G1 (cuối tháng 5/2027): làm thủ tục cho website bán hàng theo Luật Thương mại điện tử 2025 và Nghị định 248/2026/NĐ-CP (cùng hiệu lực 1/7/2026; quy định cũ là thông báo website với Bộ Công Thương ở online.gov.vn, hỏi lại khi hỏi kế toán, người hiểu luật); lên Supabase Pro trước ngày mở bán nếu chưa lên.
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
   - Ngày 22/12/2026 chủ app yêu cầu thêm đề theo đề chung của từng năm, để năm sau con làm thử; trước mắt là Hà Nội, TP.HCM. Thay ý “không làm đề riêng cho cuối kì I” ở trên: kho hiện có giữ nguyên, thêm 12 đề soạn mới theo cấu trúc đề thật (bảng cấu trúc, kết quả so với kho: mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); link từng bài: mục 7 của file đó, “Nguồn đề kiểm tra chung cuối kì I năm 2026 (tra ngày 22/12/2026)”). Việc của chủ app:
     - Merge Pull Request của Phiên K6 sớm (sửa `js/`): năm phiên làm đề chờ phiên này.
     - Không bắt buộc: gửi PO ảnh hoặc PDF đề, hướng dẫn chấm của 12 bài để đưa vào repo riêng tư OnUp-Book (thư mục `de-chung/`). Nhiều trang chỉ có ảnh, công cụ của phiên không đọc được. Cần nhất: Ngữ văn 12 Hà Nội (chưa đọc được phần viết); Toán 12, Ngữ văn 9, Tiếng Việt 5 của TP.HCM (chưa có bản đề đầy đủ).
     - Có con hay người quen thi đề chung ở tỉnh khác, muốn có đề của tỉnh đó thì báo PO.

## 3. Lộ trình khi làm tiếp

Mỗi dòng là **một phiên Claude Code riêng** (mở claude.ai/code, chọn repo `dunglnh/OnUp`, dán lời giao việc, xem Pull Request rồi Merge). Lời giao việc chỉ giữ cho phiên chưa làm: **phiên làm đề, dò sách, kĩ thuật cho đề ở hàng đợi, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): mở từ trên xuống**; phiên sửa lỗi ở mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); phiên khác ở mục 4 dưới đây. Phiên giao diện (UX, UI) có lượt kiểm thử thiết kế ở mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md) (bản 3.x: mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md)); chỗ lệch thành phiên sửa ngắn “b” (như UX3b, 9nb, 9ob). Thiết kế ở file Figma [OnUp](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=70-2) (bản 3.x: trang [Master 3.x](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=329-2)).

Đã xong (từng khối ở bảng “Tiến độ”, mục 1; từng Pull Request ở bảng “Đã xong”): lớp 4, 6 (27/10/2026); lớp 9 (2/11/2026, bật khối ở PR #258); lớp 12, 5 (6/12/2026, bật khối ở PR #334, #344); lớp 7, 8 (14/12/2026, bật khối ở PR #414, #439); 16 phiên BS bổ sung câu cho chủ đề ít câu (4/12/2026). Thứ tự các phiên còn lại:

| Thứ tự | Hạn | Phiên | Cần trước | Ghi chú |
|---|---|---|---|---|
| 1 | 20/1/2027 (dự phòng đến 28/2/2027) | Lớp 10, 11 (mỗi khối 28 phiên làm đề); RS10, RS11; sửa lỗi các phiên rà soát tìm ra. Mỗi khối giữa kì II, cuối năm, rà soát, rồi cuối kì I, giữa kì I. Đã xong 41/58 (bảng “Tiến độ” ở mục 1). Hàng đợi (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), mở từ trên xuống): N11-ck1-lichsu-diali, -tin-congnghe (chủ app yêu cầu làm trước, 22/12/2026), N10-ck1-tin-congnghe, N10-gk1-* (7), N11-gk1-* (7) | UX20 (trước khi bật khối) | xong là đủ đề lớp 4–12 và rà xong; phần dự phòng cho sửa lỗi, rà đề, nghỉ Tết |
| 2 | 15/1/2027 (G0a); 28/2/2027 (G0b, B1) | **G0a · Trang Điều khoản, Quyền riêng tư** → **G0b · Phụ huynh xác nhận đồng ý** → **B1 · Chuyển hosting sang Cloudflare, repo riêng tư** | G0a: chủ app điền `contactUrl`; G0b: người hiểu luật đã xem lời hai trang | trước khi mở dùng thử (đầu tháng 3/2027); lời giao việc ở mục 4 |
| 3 | 31/5/2027 | **B2 · Đề trả phí chỉ gói còn hạn mới tải được** → **B4 · Bớt tải dữ liệu** → **G1 · Kích hoạt gói, màn hình Nâng cấp** | B1; B2: chủ app chốt gói Miễn phí đọc đề nào trước 15/3/2027 (việc 9 ở mục 2); G1: khung PD | trong thời gian dùng thử, xong trước khi mở bán (tháng 6/2027); lời giao việc ở mục 4 |
| 4 | 31/8/2027 | Rà đề theo sách chỉnh sửa năm 2027 (dự trù khoảng 15 phiên, theo danh mục Bộ công bố); Lịch 2027–2028 (khi Bộ, Sở công bố khung năm học); gộp bài ôn dạng trang vào ngân hàng | | trước năm học 2027–2028: khách mua từ tháng 6/2027 dùng đề cho năm học đó (mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md), đoạn “Sách”) |
| — | xét lại trước 28/2/2027 | **Đề thi thử vào 10 Tiếng Anh** (3 phiên N9-vao10-ta, hoãn) | | quy chế tuyển sinh năm 2027 (hay kế hoạch tuyển sinh của TP.HCM) còn môn Tiếng Anh thì lượt PO viết lời giao việc, xong trước 30/4/2027; bỏ môn thứ ba thì bỏ ba phiên (đoạn “Quyết định còn hiệu lực khi viết lời giao việc”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)) |
| — | 28/2/2027 (cuối kì I); 6/4/2027 (cuối năm) | **Đề theo đề kiểm tra chung của Sở, lớp 5, 9, 12** (Hà Nội, TP.HCM; chủ app yêu cầu 22/12/2026): K6, rồi N9-dc1-toan, N9-dc1-van, N12-dc1-toan, N12-dc1-van, N5-dc1-toan-tv (cuối bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); bộ cuối năm cùng khung | K6: không có phiên nào khác đang sửa `js/`; nên sau Phiên D2 | K6 sửa `js/quiz.js`, `js/app.js` nên chủ app Merge; năm phiên làm đề lượt tự chạy tự gộp. PO viết lời giao việc bộ cuối năm trước 15/2/2027 (Hà Nội kiểm tra chung cuối kì II ngày 27/4/2027; việc 12 ở mục 2) |
| — | 31/1/2027 | **Phiên UX29 · Chủ đề ít câu; một từ cho mỗi thứ** (X85, X89, X95, X96; PO chọn 16/12/2026, PD vẽ khung H1–H4 cùng ngày) | 9ad | đã làm ở PR #507, chờ kiểm thử thiết kế; chủ app Merge |
| — | 28/2/2027 (không gấp) | **Phiên UI3b · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG** (X92–X94; PD tìm ra khi kiểm thử thiết kế UI3, Logo, 16/12/2026) | UX29 | đã làm ở PR #513, chờ kiểm thử thiết kế; chủ app Merge |
| — | 28/2/2027 | **Phiên UX30 · Phụ huynh đọc đúng lúc, con ôn liền mạch** (X97–X100, X102–X104; chủ app chọn 22/12/2026) | UX29 | đã làm ở PR #511, chờ kiểm thử thiết kế; chủ app Merge |
| — | 28/2/2027 | **Phiên K7 · Nhập đề dán từ Word** (X101; chủ app chọn 22/12/2026) | không có phiên nào khác đang sửa `js/` | lời giao việc ở cuối bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); sửa `js/` nên chủ app Merge |
| — | ngay (lớp 10 đang thi cuối kì I đến 8/1/2027) | **Phiên 9ag · Đề bài giữ dấu xuống dòng** (L66; PO ghi 23/12/2026) | | lời giao việc ở mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); sửa `css/` nên chủ app mở tay và Merge |
| — | 31/12/2026 | **Phiên 9ah · Kiểm thử hỏng, chập chờn** (L67; PO ghi 23/12/2026) | N11-ck1-tin-congnghe | ở bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); chỉ sửa `tests/`, lượt tự chạy tự gộp |
| — | trước K6 | **Phiên D2 · Tách CLAUDE.md thành phần lõi và quy tắc theo file** (PO viết 23/12/2026) | không có phiên nào đang chạy | lời giao việc ở mục 4; chỉ sửa tài liệu; chủ app mở tay và Merge |
| — | khi có | **Sửa lỗi từ góp ý chạy thử**: QC ghi mã lỗi (tiếp theo L68) và lời giao việc phiên 9 + chữ cái ở [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) | | chen vào bất cứ lúc nào; gấp thì ghi chữ “gấp” ở câu “Phiên chờ làm”, mục 3 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md) |

Đến trưa 23/12/2026 còn khoảng 47 phiên trong kế hoạch: 17 phiên làm đề lớp 10, 11 (đều đã có lời giao việc); Phiên 9ag, 9ah, D2 (PO lập 23/12/2026); Phiên 9ac và 3 phiên BS học kì I (PO chốt 16/12/2026); 6 phiên đề theo đề chung cuối kì I và khoảng 5 phiên cuối năm cùng khung (chủ app yêu cầu 22/12/2026); đề thi thử vào 10 Tiếng Anh (3, hoãn); Lịch 2027–2028, gộp bài ôn dạng trang, G0a, G0b, B1, B2, B4, G1; Phiên K7 (mục 2 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)). Số này không tính phiên giao diện khác, phiên sửa lỗi khác, lượt kiểm thử thiết kế (chen vào theo nhu cầu, không có trong bảng mốc) và khoảng 15 phiên rà đề theo sách 2027. Cột Hạn là mốc kiểm tra theo nhịp (hạn theo kì thi trong ngoặc); nhịp đo được và cách lùi khi chậm ở mục 4 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md): chậm hơn mốc quá một tuần thì PO báo chủ app. Phiên rà soát của mỗi khối không bỏ khi chậm.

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

<details><summary>Phiên UX29 · Chủ đề ít câu; một từ cho mỗi thứ (PO chọn 16/12/2026; PD vẽ khung H1–H4; sau Phiên 9ad, trước 31/1/2027)</summary>

**Phiên UX29 · Chủ đề ít câu; một từ cho mỗi thứ (X85, X89, X95, X96)**
> Đọc CLAUDE.md (“Trang "Hôm nay" và thanh tab của học sinh”, “Con biết mình đã ôn đến đâu”, “Ôn 10 câu theo chủ đề hay sai”, “Làm bài tập trung”, “Quy ước code”: bảng chữ `TXT`, `nb()`), mục “Phiên UX29” của docs/CAI-TIEN-UX-4X.md (yêu cầu của PO, “PD chọn 16/12/2026” ý 1–7, X95, X96, “Xong khi”), bảng từ ở mục 2 của file đó, khung H1–H4 ở section UX29 của Figma (https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=665-6735). Mở khi Phiên 9ad (Tin học, Công nghệ lớp 4, 5 thành hai môn; đã gộp, PR #473) và Phiên 9af (L60–L65) đã gộp: hai phiên đó cũng sửa `js/app.js`, số trong “Xong khi” tính theo hai môn mới, và X96 cần số giây mà Phiên 9af lưu. Sửa `js/app.js`, `js/quiz.js`, `css/app.css`; cả hai bản:
> - **Chủ đề ít câu (X85):** `Quiz.TOPIC_MIN = 5` đặt cạnh `Quiz.TOPIC_N`. Chủ đề dưới 5 câu chấm tự động (số thứ hai của mục `ONTAP_SEED_TOPICS`) không có dòng riêng ở bên “Ôn theo chủ đề”; cuối môn một dòng `p.small.muted.t-few` “3 chủ đề ít câu, ôn trong đề: A; B; C.” (quá 3 tên: 3 tên đầu và “và N chủ đề khác”); môn chỉ còn chủ đề ít câu vào dòng `noTopicNote`; `#pModeTxt` “Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu.”. Mọi chỗ đếm (dòng ngày của nhóm, dòng môn, `topicProgress`, `examProg`, huy hiệu “Hết bài ôn”, `evCountTxt`, báo cáo tuần, tin nhắn) đọc danh sách đã lọc của `topicsOf`. Gợi ý (`topicQueue`, `todayPick`, nút vàng): chủ đề từ 10 câu; kì không có thì 5–9 câu; không còn chủ đề có dòng riêng thì `ux22Pick`. Kì chỉ có đề thi thử giữ bên chủ đề. `renderTopic` không đổi; nút ghi số câu thật (`TXT.topicGo(t, n)` “Ôn 3 câu: …”, `#weakTopics` “Ôn 3 câu”, `#weakMore` “Mỗi lần tối đa 10 câu …”).
> - **Một từ cho mỗi thứ (X89):** bài ôn dạng trang trên màn hình là “bộ ôn” (tiếng Anh “practice set”), ở đúng các chuỗi của ý 6: đếm “1 bộ ôn”, Quản trị › sửa kì thi, `renderPlay`, `TXT.appOpening`, `TXT.appLeavePlay`, dòng của tab Kết quả; lí do của `ux22Pick`: “Đề này 25 câu, bạn chưa làm.”, “Bộ ôn này bạn chưa làm.”, “Mỗi lần 25 câu khác, câu bạn hay sai được hỏi lại.”. Giữ các chữ ghi ở mục “Giữ” của ý 6. Không đổi mã huy hiệu, khóa lưu, `refId`, `label` đã lưu, `data/modules.js`.
> - **X95:** làm như thi, dòng của `#qzRecap` ghép `recapLeft(a)` và `essayLeft(e)` như `leftAsk` (a = 0 thì chỉ `essayLeft(e)`); nút “Làm tiếp N câu” giữ N là mọi câu còn trống; ôn luyện như cũ.
> - **X96:** `weekStats` tính một lần làm đề có giờ tối đa bằng số phút của đề khi lớn hơn 90 (`max(MAX_SECS, minutes × 60)`); thẻ đã ôn của Hôm nay có đề tính điểm thì ghi “đề thi thử ” và chữ của `bigLast` (“đề thi thử 7/10”, “đề thi thử 7,5/10 (tự chấm)”); kết quả tự chấm của đề chỉ có tự luận tính là đã ôn (`did`, chuỗi ngày, hàng T2–CN, `bestStreak`, số ngày ôn của báo cáo tuần), không vào điểm trung bình (`graded` giữ nguyên). Kết quả đó cũng tính là một bài ở mọi chỗ đếm số bài (ý 4 của X96, thêm 22/12/2026): thẻ của con ở khu phụ huynh, báo cáo tuần, tin nhắn, “Số bài từng ngày”, “bài trong 7 ngày” của tab Kết quả; số phút lấy từ `s` của kết quả tự chấm (Phiên 9af lưu; `s: 0` thì không ghi phút).
> - **Lời dặn:** `nb()` (hai bản, js/app.js và js/quiz.js) giữ liền “Bài N”, “Lớp N” và khoảng số “1–37” (U+2060 sau gạch nối nằm giữa hai số); dùng thêm cho lời dặn ở màn mở đề và dòng “Phạm vi:” của chi tiết kì thi.
> - Không đổi dữ liệu đề, `topic`, kết quả cũ.
>
> Xong khi: đủ các ý ở đoạn “Xong khi” của Phiên UX29 (mục 4 của docs/CAI-TIEN-UX-4X.md): bước mới “few-question topics, one word per thing (UX29)” của `tests/e2e.js` (Bin lớp 4: 55 chủ đề, dòng `.t-few`, “Công nghệ chỉ có ở Làm đề như thi.”, “1 bộ ôn”, thẻ kì thi “55 chủ đề · 15 đề”; gợi ý ba bậc; “Ôn 3 câu”; chữ của X89; X95; X96; “Bài 1–37” liền một dòng ở 360px); các bước cũ sửa theo chữ, số mới; 360px sáng, tối `audit` sạch; `tests/supabase/cloud-e2e.js` in CLOUD E2E OK.
>
> Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.7, 9.11, 9.15, 9.17, 9.22), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md thêm `Quiz.TOPIC_MIN`, quy tắc “bộ ôn” (trỏ bảng từ), `nb()` mới (kiểm thử đọc chữ bỏ U+2060). Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái và dòng của phiên ở mục 3 (“đã làm ở PR #…, chờ kiểm thử thiết kế”).

</details>

<details><summary>Phiên UX30 · Phụ huynh đọc đúng lúc, con ôn liền mạch (PO chọn việc từ đợt chạy thử mọi vai, chủ app chọn 22/12/2026; sau UX29, trước 28/2/2027)</summary>

**Phiên UX30 · Phụ huynh đọc đúng lúc, con ôn liền mạch (X97–X100, X102–X104)**
> Đọc CLAUDE.md (“Trang "Hôm nay" và thanh tab của học sinh”, “Gửi báo cáo tuần”, “Khu phụ huynh gọn lại”, “Ôn 10 câu theo chủ đề hay sai”, “Con biết mình đã ôn đến đâu”, “Quy ước code”: bảng chữ `TXT`, `nbNum()`), mục “Phiên UX30” ở mục 4 của docs/CAI-TIEN-UX-4X.md (X97–X104; đoạn “PO chốt ngày 22/12/2026” ý 1–7, số đo, “Xong khi”; hai ảnh `docs/hinh-ux-4x/ux30-de-xuat-phu-huynh.jpg`, `ux30-de-xuat-con.jpg`). Mở khi Phiên 9af và UX29 đã gộp (cùng sửa màn kết quả, `weekStats`, `topicsOf`). Sửa `js/app.js`, `js/quiz.js`, `css/app.css`; cả hai bản:
> - **X97 (`weekTips`):** gần thi thì “Sắp thi: mỗi môn làm ít nhất một đề như thi. Môn chưa làm: …, còn N môn nữa.” (đang thi: “Đang thi: …”; đủ môn: “Làm thêm một đề …”), cùng cách chọn với `nearPick`; xa thi “Chủ đề nên ôn tiếp: A; B; C.” theo `topicQueue`. Không ghi “và N chủ đề khác”. Gần thi thì câu về ngày ôn bỏ “mỗi ngày 20–30 phút”.
> - **X98 (`weakTopicsOf`, `WEAK_MIN = 2`):** chủ đề hay sai từ 2 câu sai; một lượt “Ôn chủ đề” đạt 80% làm sau lần sai thì các câu sai trước đó không tính nữa, nhãn “Đã ôn lại ✓” chỉ khi đã ôn lại thật. Báo cáo, tin nhắn dùng cùng danh sách.
> - **X99:** `details#pastEv` “Đã qua · N mục” ở Lịch thi của Khu phụ huynh, lịch cả năm và danh sách kì thi của bản lưu trên máy; chữ đủ tương phản, không có “Dự kiến”, “Trường đã báo lịch?”.
> - **X100:** màn kết quả của lượt “Ôn chủ đề” có `#qzNext` “Ôn tiếp: <chủ đề>” (`opts.nextTopic()`), `location.replace`; tab Bài ôn mở sẵn môn vừa ôn. Mỗi màn vẫn một nút chính, một phụ, một link.
> - **X102 (`nbNum`):** giữ liền số với đơn vị, khoảng và toạ độ ngắn; “F_ms” thành `<sub>`; không đụng kiểu gen, tên biến, `___`, dữ liệu, `Quiz.key`, `Quiz.text`.
> - **X103, X104:** `#rmAdd`, “+ Nhập đề” ở Cài đặt không phải nút vàng; ô Khối của hồ sơ mới mở ở “Chọn khối”.
> - Không đổi dữ liệu đề, kết quả đã lưu, cột trên máy chủ, khóa localStorage.
>
> Xong khi: đủ các ý ở đoạn “Xong khi” của Phiên UX30 trong docs/CAI-TIEN-UX-4X.md; Pull Request có ảnh 360px sáng, tối của các chỗ như hai ảnh đề xuất.
>
> Ghi chi tiết vào mục 9 của docs/TINH-NANG.md (9.7, 9.8, 9.14, 9.15, 9.17, 9.22), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md sát 80 KB: chỉ sửa câu đã đổi (`WEAK_MIN`, `#pastEv`, `#qzNext`, `nbNum` và hai bài ôn l4, l6), rút chữ khác để file vẫn dưới 80 KB. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái và dòng của phiên ở mục 3 (“đã làm ở PR #…, chờ kiểm thử thiết kế”).

</details>

<details><summary>Phiên UI3b · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG (PD tìm ra khi kiểm thử thiết kế UI3, Logo, 16/12/2026; cả bốn bài ôn dạng trang, chủ app duyệt 17/12/2026; sau UX29, trước 28/2/2027)</summary>

**Phiên UI3b · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG (X92–X94)**
> Đọc CLAUDE.md (“Quy ước code”: màu chỉ dùng token; “Chạy khi mất mạng”; “Hợp đồng giữa bài ôn và app”), mục “Phiên UI3b” của docs/CAI-TIEN-UX-4X.md (X92–X94, đoạn “Bốn bài ôn dạng trang”, “Xong khi”) và mục 6 của file đó (kiểm thử UI3, Logo ngày 16/12/2026, bảng tương phản), mục 9.4 của docs/TINH-NANG.md. Sửa `css/app.css`, `manifest.webmanifest`, bốn file `modules/*/index.html` (chủ app duyệt sửa bài ôn dạng trang ngày 17/12/2026; chỉ phần CSS), `tests/`; không đổi `sw.js`:
> - **X92:** token `--focus`: sáng `var(--ink)` ở `:root`, tối `var(--sun)` ở hai khối tối (`@media (prefers-color-scheme:dark)` và `:root[data-theme="dark"]`); `.hero{--focus:var(--sun)}` ở cả hai giao diện; luật `:focus-visible` dùng `var(--focus)`, giữ 3px, cách 2px. Bản in không đổi.
> - **X93:** token `--field` cho viền `input`, `select`, `textarea`: sáng #8a8377, tối #6b7876; `--line` giữ cho đường kẻ, viền thẻ, viền nút.
> - **X94:** bỏ mục `icons/icon.svg` khỏi `icons` của `manifest.webmanifest`; `<link rel="icon">` trong `index.html` và `FILES` của `sw.js` giữ nguyên.
> - **Bốn bài ôn dạng trang:** mỗi bài thêm `--focus` (sáng `var(--ink)`, tối `var(--sun)`; trong `.hero` là `var(--on-sea)` ở ioe-4, ioe-6, `var(--on-acc)` ở l4, l6, cả hai giao diện) cho luật `:focus-visible` đang có, và `--field` cho viền `textarea` (sáng / tối: ioe-4 #7b8f8e / #607774, ioe-6 #828ba0 / #647089, l4, l6 #838b95 / #666f78). Không đổi gì khác; `node tests/so-du-lieu-bai-on.js` in `DU LIEU BAI ON OK`.
>
> Xong khi: đủ các ý ở đoạn “Xong khi” của Phiên UI3b (mục 4 của docs/CAI-TIEN-UX-4X.md): viền focus, viền ô nhập từ 3:1 với nền ở 360px sáng, tối (kiểm bằng script); manifest chỉ có biểu tượng PNG; ảnh Đổi mã PIN, màn mở đề, trang admin; bốn bài ôn dạng trang trong khung (thẻ đầu ở mọi màu môn, ô viết) cũng đạt 3:1; `audit` sạch; `tests/e2e.js` in E2E OK, `tests/supabase/cloud-e2e.js` in CLOUD E2E OK.
>
> Ghi hai token vào CLAUDE.md (“Quy ước code”) và quy tắc viền của bài ôn vào “Hợp đồng giữa bài ôn và app”, chi tiết vào mục 9.22, 9.4 của docs/TINH-NANG.md, bước kiểm thử vào mục 4 của tests/README.md. Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge). Làm xong thì cập nhật bảng “Đã xong”, dòng trạng thái và dòng của phiên ở mục 3 (“đã làm ở PR #…, chờ kiểm thử thiết kế”).

</details>

<details><summary>Phiên D2 · Tách CLAUDE.md thành phần lõi và quy tắc theo file (PO viết 23/12/2026; khi không có phiên nào đang chạy, trước K6)</summary>

**Phiên D2 · Tách CLAUDE.md thành phần lõi và quy tắc theo file** (chỉ sửa tài liệu; chủ app mở tay và Merge; khi không có phiên nào đang chạy, trước K6)
> CLAUDE.md đã sát 80 KB (66 nghìn kí tự, 297 dòng): phiên giao diện nào cũng phải rút chữ cũ để thêm chữ mới, còn phiên làm đề chỉ cần khoảng 40% file. Claude Code đọc thêm `.claude/rules/*.md`; file có `paths:` ở phần đầu (YAML) chỉ nạp khi phiên mở file khớp đường dẫn. File quá dài thì phiên chỉ nhận phần đầu (cửa sổ 200 nghìn token: 40 000 kí tự mỗi file). Đọc lại https://code.claude.com/docs/en/memory trước khi làm. Tách như sau:
> - **CLAUDE.md dưới 30 000 kí tự** (`wc -m`), giữ: App này là gì; Kiến trúc; Hai loại nội dung ôn; Đề có sẵn; Lịch mặc định đến máy đã có dữ liệu; Nội dung câu hỏi; Chạy và kiểm tra; Triển khai; Việc tiếp theo; các quy ước phiên nào cũng gặp (tiếng Việt câu ngắn, `esc()`, `Quiz.svg`, giữ dữ liệu cũ, không ghi giá, không đưa khóa bí mật). Thêm bảng “mục → file”, vì lời giao việc trỏ theo tên mục.
> - **`.claude/rules/giao-dien.md`**, `paths`: `js/**`, `css/**`, `index.html`, `admin.html`, `sw.js`, `manifest.webmanifest`. Gồm các mục từ “Báo câu sai” đến “Chốt rời trang, khóa PIN” (trừ “Biết bài đã gửi chưa”), “Chạy khi mất mạng”, “Quy ước code”.
> - **`.claude/rules/dam-may.md`**, `paths`: `supabase/**`, `js/store*.js`, `js/config.js`, `admin.html`, `tests/supabase/**`. Gồm “Kho dữ liệu”, “Bản đám mây”, “Biết bài đã gửi chưa”.
> - **`.claude/rules/bai-on-trang.md`**, `paths`: `modules/**`, `js/bridge.js`, `data/modules.js`. Gồm “Hợp đồng giữa bài ôn và app”.
> - Chuyển nguyên văn, không viết lại quy tắc nào. Kiểm bằng script ở thư mục nháp: mỗi dòng của CLAUDE.md cũ có mặt đúng một lần ở các file mới.
> - Thay mọi chỗ ghi ngưỡng “dưới 80 KB”, “sát 80 KB” (CLAUDE.md, Quy định chung ở mục 7 của docs/KE-HOACH-NOI-DUNG.md, mục 3, 4 của file này, K6, K7) bằng: quy tắc của phần nào ghi ở file của phần đó; CLAUDE.md dưới 30 000 kí tự, mỗi file trong `.claude/rules/` dưới 40 000 kí tự.
>
> Xong khi: `wc -m` đúng ngưỡng; script so dòng không thiếu, không trùng; một phiên thử chưa mở `js/app.js` thì không biết quy tắc chỉ có ở `giao-dien.md`, mở rồi thì trả lời đúng (ghi kết quả vào Pull Request); `node tests/kiem-tra-de.js` in DE OK. Không cần chạy e2e (không đổi code). Chỉ tự rà soát một vòng, rồi mở Pull Request (không Merge).

</details>

<details><summary>Phiên G0a · Trang Điều khoản, Quyền riêng tư; dòng dùng thử (đầu tháng 1/2027; để người hiểu luật xem hai trang trước 31/1/2027)</summary>

**Phiên G0a · Trang Điều khoản, Quyền riêng tư; dòng dùng thử** (đầu tháng 1/2027; sửa `js/`, chủ app Merge)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của docs/KE-HOACH-NOI-DUNG.md). `contactUrl` ở js/config.js còn trống thì hỏi chủ app trước: hai trang lấy cách liên hệ ở đó. Dùng thử miễn phí đến: 30/6/2027 (PO chọn ngày 26/11/2026, sau kì thi tốt nghiệp THPT; chủ app muốn ngày khác thì sửa trước khi dán). Không sửa `supabase/`, bảng plans, Store.can.
> - **Trang tĩnh** dieu-khoan.html và quyen-rieng-tu.html: nội dung khung theo Luật Bảo vệ dữ liệu cá nhân 2025 và Nghị định 356/2025/NĐ-CP (hiệu lực 1/1/2026), để chủ app và người hiểu luật sửa lời:
>   - app chỉ thu những gì ở mục “Bảo mật và quyền riêng tư” của docs/HUONG-DAN-SUPABASE.md: tên đăng nhập, tên hiển thị của gia đình; tên, hình, khối, lớp của hồ sơ con do phụ huynh tạo (con lớp 10–12 thêm môn học lựa chọn, môn thi tốt nghiệp tự chọn: Phiên UX20); kết quả làm bài; câu bị báo sai; ghi chú của chủ app về tài khoản (ví dụ cách liên lạc); không có email, số điện thoại, ngày sinh, ảnh của trẻ;
>   - dùng để con ôn và để bố mẹ theo dõi; lưu trên máy chủ Supabase ở Singapore (là chuyển dữ liệu ra nước ngoài); chủ app không xem bài làm của các con;
>   - phụ huynh xóa hồ sơ con trong Khu phụ huynh, nhờ chủ app xóa cả tài khoản; liên hệ theo contactText, contactUrl của js/config.js;
>   - quyền của Phụ huynh với dữ liệu của mình và của con: xem, sửa, xóa, rút lại đồng ý; báo cho Phụ huynh khi có sự cố lộ dữ liệu;
>   - dùng thử miễn phí đến ngày ở trên, sau đó có gói trả phí (không ghi giá);
>   - đầu trang ghi “Bản ngày …” và một mã phiên bản ngắn, để Phiên G0b lưu cùng lời đồng ý.
> - Hai trang dùng css/app.css và fonts/, mở được khi chưa đăng nhập, có link về trang chính; không vào `FILES` của sw.js, không tăng `VERSION`. Link tới hai trang ở màn đăng nhập (dưới thẻ “Chưa có tài khoản?”), Khu phụ huynh → Cài đặt, và cuối lời nhắn gửi phụ huynh ở trang admin (shareText).
> - **Dòng dùng thử:** js/config.js thêm trialText; có chữ thì mục Các con và Cài đặt của Khu phụ huynh hiện một dòng nhỏ (ví dụ "Bạn đang dùng thử miễn phí đến hết các kì thi năm học 2026–2027."), để trống thì không hiện. Học sinh không thấy dòng này.
>
> Xong khi: hai trang mở được khi chưa đăng nhập, 360px sáng và tối `audit` sạch; ba chỗ có link, bấm ra đúng trang; trialText trống và có chữ đều đúng, học sinh không thấy; tests/e2e.js in E2E OK, tests/supabase/cloud-e2e.js in CLOUD E2E OK. Ghi chi tiết vào mục 9 của docs/TINH-NANG.md, bước kiểm thử vào mục 4 của tests/README.md. Chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm: gửi hai trang cho người hiểu luật trước 31/1/2027, điền trialText khi mở dùng thử.

</details>

<details><summary>Phiên G0b · Phụ huynh xác nhận đồng ý (tháng 2/2027, sau khi lời hai trang của G0a đã được xem; trước B1)</summary>

**Phiên G0b · Phụ huynh xác nhận đồng ý** (tháng 2/2027, sau khi lời hai trang của G0a đã được xem; trước B1; sửa `js/`, `supabase/`, chủ app Merge)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md, việc 9 ở mục 2 của file này. Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của docs/KE-HOACH-NOI-DUNG.md). Chỉ bản đám mây; bản lưu trên máy không có bước này.
> - **Hộp xác nhận** (theo Luật Bảo vệ dữ liệu cá nhân và Nghị định 330/2026/NĐ-CP về dữ liệu trẻ em): trước khi thêm hồ sơ con đầu tiên, Khu phụ huynh hiện hộp, ví dụ “Tôi là cha mẹ hoặc người giám hộ của con. Tôi đồng ý cho OnUp lưu tên, hình đại diện, khối, lớp, môn học và kết quả làm bài của con để con ôn bài và để tôi theo dõi, theo trang Quyền riêng tư.”, có link tới trang đó và nút “Đồng ý”. Chưa đồng ý thì chưa thêm được hồ sơ con.
> - Tài khoản đã có hồ sơ con: con vẫn học bình thường, hộp hiện một lần khi Phụ huynh vào Khu phụ huynh lần tới. Trang Quyền riêng tư đổi mã phiên bản thì hỏi lại một lần.
> - Lưu thời điểm đồng ý và mã phiên bản trang ở cột mới của `families` (`supabase/schema.sql` và `supabase/cap-nhat-g0.sql`, theo quy tắc grant ở CLAUDE.md). Chưa chạy file cập nhật thì app vẫn chạy và không hỏi, như các file cập nhật trước. Trang admin hiện ngày đồng ý ở phần xem nhanh tài khoản. Sửa luôn ví dụ SQL ở đầu `supabase/schema.sql`: đổi con số giá thành số giữ chỗ (không ghi giá vào repo).
> - Hai hồ sơ đánh giá tác động là việc của chủ app (việc 9), không làm trong code.
>
> Xong khi: `tests/supabase/cloud-e2e.js` thử đủ tài khoản mới, tài khoản đã có con, đổi mã phiên bản, máy chủ chưa chạy `cap-nhat-g0.sql`; tests/e2e.js, tests/supabase/admin-test.mjs, store-test.mjs, cloud-e2e.js và sh tests/supabase/run.sh in OK; ảnh 360px sáng, tối. Chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm sau khi Merge (chạy supabase/cap-nhat-g0.sql).

</details>

<details><summary>Phiên B1 · Chuyển hosting sang Cloudflare, repo riêng tư (tháng 2/2027, sau G0b; xong trước khi mở dùng thử; PO viết lại 23/12/2026)</summary>

**Phiên B1 · Chuyển hosting sang Cloudflare, repo riêng tư** (tháng 2/2027, sau G0b; xong trước khi mở dùng thử; sửa `js/`, `sw.js`, chủ app Merge)
Chủ app chọn trước: tên miền; lên GitHub Pro hay giữ gói Free (repo riêng tư ở gói Free thì nhánh `main` không còn được bảo vệ).
> Đọc CLAUDE.md (“Chạy khi mất mạng”, “Hợp đồng giữa bài ôn và app”, “Triển khai”) và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của file đó). Dùng Cloudflare Workers (Static Assets, Workers Builds), không dùng Cloudflare Pages: Workers đặt được cách xử lí địa chỉ `.html` và Phiên B2 cần Worker. Tra lại tài liệu Cloudflare trước khi viết.
>
> **Trong code:**
> - **Bản phát chỉ có file app cần.** Script `cong-cu/phat-hanh.js` chép sang thư mục `phat-hanh/` (không commit): index.html, admin.html, hai trang của G0a, sw.js, manifest.webmanifest, css/, js/, data/, fonts/, icons/, modules/. Không có docs/, tests/, supabase/, .claude/, CLAUDE.md, README.md: phát cả thư mục gốc thì tài liệu, kiểm thử vẫn ai cũng tải được dù repo riêng tư. `wrangler.jsonc` trỏ `assets.directory` vào `phat-hanh/`, lệnh build là `node cong-cu/phat-hanh.js`.
> - **Địa chỉ trang.** Cloudflare mặc định đổi `/x/index.html` thành `/x/`, `/admin.html` thành `/admin` (mã 307). PO thử ngày 23/12/2026 với máy chủ mô phỏng: bài ôn dạng trang mở khi mất mạng thì hỏng, vì sw.js trả lại bản đã bị chuyển địa chỉ. Sửa: `FILES` của sw.js và `path` ở data/modules.js dùng `modules/<mã>/` thay `modules/<mã>/index.html` (PO đã thử: chạy ở cả GitHub Pages lẫn kiểu Cloudflare); chỗ bỏ qua trang admin của sw.js nhận cả `admin`; tăng `VERSION`. Thêm một lượt mất mạng trong tests/e2e.js với máy chủ đổi địa chỉ như Cloudflare.
> - **Báo chuyển nhà.** js/config.js thêm `moveUrl`: có địa chỉ và app đang chạy ở `dunglnh.github.io` thì hiện một dòng “OnUp chuyển sang <địa chỉ mới>” ở màn đăng nhập, “Ai đang học?”, Các con; còn bài chưa gửi (`Store.pendingResults()`) thì nhắc mở app khi có mạng trước khi chuyển.
> - Mọi đường dẫn đều tương đối; phạm vi của sw.js, start_url của manifest, admin.html chạy đúng ở tên miền mới. Supabase không phải đổi gì (Edge Function nhận mọi nguồn, không dùng Site URL).
>
> **Viết docs/HUONG-DAN-CLOUDFLARE.md từng bước cho chủ app, đúng thứ tự này:**
> 1. Tạo Worker từ repo; chỉ build nhánh `main`, tắt build các nhánh khác (lượt tự chạy đẩy nhiều commit mỗi ngày).
> 2. Gắn tên miền riêng. Đã bật CAPTCHA thì thêm tên miền vào Hostnames của Turnstile (bước 8 của docs/HUONG-DAN-SUPABASE.md).
> 3. Chạy song song hai địa chỉ ít nhất hai tuần: điền `moveUrl`, gửi các gia đình lời nhắn mẫu. Lời nhắn: mở app một lần khi có mạng để bài làm gửi hết lên máy chủ; rồi mở địa chỉ mới, đăng nhập lại (chọn lại “Ghi nhớ trên máy này”), đặt lại mã mở nhanh, thêm lại vào Màn hình chính. Kết quả đã gửi lên máy chủ vẫn còn; những gì chỉ lưu trên máy (đăng nhập ghi nhớ, mã mở nhanh, lượt làm dở, lịch sử câu của đề ngẫu nhiên) không theo sang địa chỉ mới.
> 4. Tạo repo công khai `dunglnh.github.io` có thư mục `OnUp/`: `index.html` báo địa chỉ mới (máy còn `ontap_cloud_outbox` thì báo còn bài chưa gửi); `sw.js` xóa đệm `onup-*`, tự gỡ rồi tải lại trang, để máy cũ không mở mãi bản trong đệm. Thử trước ở một thư mục tên khác. Không đổi tên repo `OnUp`: lịch tự chạy, tài liệu, lời giao việc đều trỏ `dunglnh/OnUp`.
> 5. Chuyển repo `OnUp` sang riêng tư (GitHub Pages của repo tự gỡ), mở lại địa chỉ cũ xem trang báo.
> 6. Chạy thử một lượt “Phiên làm đề tự chạy”: còn vào được repo, còn tự gộp được.
>
> Xong khi: `phat-hanh/` không có file ngoài danh sách; tests/e2e.js chạy trên `phat-hanh/` in E2E OK, tests/supabase/cloud-e2e.js in CLOUD E2E OK; bài ôn dạng trang mở được khi mất mạng ở cả hai kiểu máy chủ; hướng dẫn đủ sáu bước. Sửa mục “Triển khai”, “Chạy khi mất mạng” của CLAUDE.md. Chỉ tự rà soát một vòng, rồi mở Pull Request.

</details>

<details><summary>Phiên B2 · Đề trả phí chỉ gói còn hạn mới tải được (tháng 3–4/2027, sau B1, trong thời gian dùng thử; xong trước G1; PO viết lại 23/12/2026)</summary>

**Phiên B2 · Đề trả phí chỉ gói còn hạn mới tải được** (tháng 3–4/2027, sau B1, trong thời gian dùng thử; xong trước G1; sửa `js/`, chủ app Merge)
Chủ app chốt trước (hạn 15/3/2027, việc 9 ở mục 2): gói Miễn phí lúc bán đọc được đề nào: […]; “Ôn theo chủ đề”, Đề trộn của gói đó rút câu từ đâu: […].
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Sau khi B1 đã gộp và repo đã riêng tư. Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của docs/KE-HOACH-NOI-DUNG.md).
> `data/banks/` giữ nguyên trong repo riêng tư: kiểm thử, công cụ làm đề, phiên làm đề và cách tự gộp của lượt tự chạy không đổi. Chỉ bản phát đổi:
> - **Bản phát.** `cong-cu/phat-hanh.js` (từ B1) tách câu hỏi: đề của gói Miễn phí và bài ôn dạng trang vẫn là file tĩnh; đề trả phí, cả câu riêng của đề ngẫu nhiên (5 480 câu ở 155 đề ngày 23/12/2026, còn tăng), thành từng file ở `de/`. Danh mục đề (tên, số câu, chủ đề) vẫn công khai để vẽ danh sách và nút Nâng cấp. Script đếm: tổng số câu ở bản phát bằng `data/banks/`.
> - **Worker chỉ chạy cho `/de/*`.** Nhận mã đăng nhập Supabase của gia đình, gọi hàm `can_read_all_banks()` đang có (đã cấp cho người đăng nhập); còn quyền thì trả file, không thì 403. Không có khóa bí mật nào trong Worker.
> - **App.** `Store.can("bank:<mã>")` theo gói; `Store.loadBank` tải đề trả phí từ `de/`, lưu bằng Cache API (không dùng localStorage, chỉ khoảng 5 MB); mất mạng vẫn làm được đề đã tải; đăng xuất thì xóa. Ôn chủ đề và Đề trộn chỉ gộp các đề mà gói đọc được. Bản lưu trên máy chỉ có đề của gói Miễn phí.
> - Trong thời gian dùng thử gói Miễn phí vẫn đọc được mọi đề (`plans.all_banks`), nên gia đình dùng thử không mất đề nào; G1 mới đổi hạn mức.
> - **Làm thử một môn trước:** đo thời gian mở đề, mở một chủ đề (gộp nhiều đề), số lượt gọi Worker; ghi vào Pull Request rồi mới làm hết. Không ổn thì dùng cách dự phòng: bảng `paid_banks` (RLS theo gói đã có từ Phiên A), đồng bộ bằng GitHub Action khi `main` đổi `data/banks/`. Không bắt chủ app dán SQL: supabase/banks-to-sql.js nay sinh gần 14 MB, quá lớn cho SQL Editor, và còn bỏ câu riêng của đề ngẫu nhiên (L55 ở mục 1 của docs/SUA-LOI-CHAY-THU.md).
>
> Xong khi: chưa đăng nhập, gói không có quyền thì `/de/…` trả 403; đủ quyền thì mở được mọi đề, chủ đề, Đề trộn như trước; tổng số câu khớp; các bộ kiểm thử (e2e, store-test, cloud-e2e, run.sh, kiem-tra-de, chay-mon) in OK; phiên làm đề vẫn tự gộp được. Sửa mục “Thêm đề có sẵn” của CLAUDE.md nếu cách thêm đề đổi. Chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm.

</details>

<details><summary>Phiên B4 · Bớt tải dữ liệu (tháng 4–5/2027, sau B2, trước G1; PO viết 23/12/2026)</summary>

**Phiên B4 · Bớt tải dữ liệu** (tháng 4–5/2027, sau B2, trước G1; sửa `js/`, chủ app Merge)
> Đọc CLAUDE.md (“Kho dữ liệu”, “Bản đám mây”, “Con biết mình đã ôn đến đâu”) và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của file đó). Không cắt kết quả cũ hơn 90 ngày như ý ban đầu: `doneMap`, `progressOf`, `topicState`, `examProg`, `bestStreak`, huy hiệu, `todayPick`, `topicQueue`, `bigLast` đọc mọi kết quả của con.
> - **Đo trước, ghi bảng vào Pull Request:** dung lượng tải và thời gian đến khi thấy Hôm nay, lần mở đầu và lần sau, mạng 4G chậm giả lập; nhà hai con, mỗi con 300 rồi 2 000 kết quả (mức tối đa của máy chủ). Chỉ sửa phần đo thấy chậm, ghi rõ phần không sửa vì đã đủ nhanh.
> - **Kết quả:** lưu bản sao trên máy theo tài khoản, lần sau chỉ tải kết quả mới hơn lần trước; máy chủ có kết quả bị xóa hay sửa thì tải lại hết. Đăng xuất, đổi tài khoản thì xóa bản sao.
> - **Danh mục đề** `data/banks/index.js` (khoảng 655 KB, nén còn khoảng 111 KB ngày 23/12/2026) tải lại mỗi khi có bản mới: cân nhắc tách theo khối, mở app chỉ tải khối của các con.
>
> Xong khi: bảng đo trước, sau; với nhà có kết quả một năm, dấu ✓, tiến độ kì, chủ đề đã ôn, huy hiệu, chuỗi ngày, bài gợi ý giống hệt trước khi sửa (so bằng script); mất mạng, đổi tài khoản, hai máy cùng ghi vẫn đúng; e2e, store-test, cloud-e2e in OK. Ghi chi tiết vào mục 9.20, 9.21 của docs/TINH-NANG.md. Chỉ tự rà soát một vòng, rồi mở Pull Request.

</details>

<details><summary>Phiên G1 · Kích hoạt gói, màn hình Nâng cấp (tháng 5/2027, sau B2, B4 và khung của PD; xong trước khi mở bán tháng 6/2027)</summary>

**Phiên G1 · Kích hoạt gói, màn hình Nâng cấp** (tháng 5/2027, sau B2, B4; xong trước khi mở bán tháng 6/2027)
> Đọc CLAUDE.md, mục 9 của docs/THIET-KE-TAI-KHOAN.md và mục 5 của docs/KE-HOACH-NOI-DUNG.md. Gói Miễn phí đọc được đề nào: như đã chốt ở Phiên B2. Số hồ sơ con của gói Miễn phí và gói Gia đình lúc bán: […] (chủ app điền trước khi dán). Trước khi tạo nhánh, làm ý “Phiên sửa `js/`” ở Quy định chung (mục 7 của docs/KE-HOACH-NOI-DUNG.md).
> - **Khung PD vẽ trước khi mở phiên** (thêm ngày 23/12/2026): đề bị khóa ở tab Bài ôn (cả hai bên) và “Bài ôn của <tên>”; màn con thấy khi chạm vào đề khóa (không nói chuyện tiền với con, chỉ bảo hỏi bố mẹ); màn Nâng cấp, hạn gói, lời nhắc trước 14 ngày của Phụ huynh; hồ sơ con vượt hạn mức. Hôm nay, “Ôn tiếp”, gợi ý báo cáo không bao giờ đưa đề, chủ đề mà gói không mở được.
> - **Trang admin**, phần xem nhanh tài khoản: khối "Gói" (gói hiện tại, hạn, lịch sử từ plan_log) và nút "Kích hoạt gói" (chọn gói; hạn mặc định 31/8 cuối năm học, mua từ tháng 6 trở đi thì là 31/8 năm sau, vì bán từ tháng 6 là bán cho năm học mới; số tiền, ghi chú) gọi thao tác set_plan có sẵn.
> - **App, Khu phụ huynh:** màn hình "Nâng cấp" gồm quyền lợi theo bảng plans; giá đọc từ plans, không viết cứng trong code; ảnh QR chuyển khoản do chủ app đặt vào repo, cùng số tài khoản, tên người nhận, nội dung "ONUP <tên đăng nhập>" lấy từ js/config.js; nút nhắn Zalo soạn sẵn tin. Hiện hạn gói và nhắc trước 14 ngày. Không gọi dịch vụ bên ngoài để tạo QR.
> - **Hạn mức:** Store.can và bảng plans theo hạn mức ở trên. Gia đình dùng thử và gia đình đã dùng từ trước giữ mọi quyền lợi hiện có đến hết thời gian dùng thử (ngày 30/6/2027, PO chọn 26/11/2026; ví dụ kích hoạt gói Gia đình đến ngày đó cho các tài khoản đã có, có ghi plan_log), sau đó […] (chủ app điền). Cập nhật supabase/schema.sql, viết supabase/cap-nhat-g1.sql nếu đổi dữ liệu plans (theo quy tắc grant ở CLAUDE.md).
> - **Điều khoản** (dieu-khoan.html, có từ Phiên G0a): thêm phần gói, hạn, gia hạn, chuyển khoản.
>
> Xong khi: có bước kiểm thử cho gói hết hạn giữa lúc con đang làm bài (bài vẫn nộp, vẫn lưu), hết hạn rồi gia hạn (kết quả cũ còn đủ), hồ sơ vượt hạn mức, đề khóa không lên gợi ý. Chạy đủ các bộ kiểm thử (e2e, admin-test, store-test, cloud-e2e, run.sh), chỉ tự rà soát một vòng, rồi mở Pull Request ghi việc chủ app cần làm sau khi Merge (kể cả sửa hoặc xóa trialText trong js/config.js khi hết dùng thử).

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
