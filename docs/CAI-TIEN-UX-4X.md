# Đề xuất giao diện 4.x (11/11/2026; thêm Phiên UX22 ngày 25/11/2026, Phiên UX23 ngày 27/11/2026; kiểm thử thiết kế UX22, UX23 ngày 8/12/2026; kiểm thử thiết kế UX17, UX23c, UX16, UX20, đợt UAT và Phiên UX24 ngày 9/12/2026; kiểm thử thiết kế UX24, UX18, UX19, UX21, đợt UAT, các phiên UX18b, UX26–UX28 và khung của UX26–UX28 ngày 11/12/2026; kiểm thử thiết kế UI3, Logo, khung Phiên UX29 và Phiên UI3b ngày 16/12/2026; chủ app chốt đề mẫu “Thử nghiệm”, phạm vi UI3b ngày 17/12/2026; đợt UAT mọi vai, Phiên UX30, K7 ngày 22/12/2026; kiểm thử thiết kế UI3d, K6, 9af, K5, đợt UAT, các phiên UX31–UX33, K8 ngày 28/12/2026)

Bản 3.x đã làm xong UX9–UX15; UX13 không làm. Kiểm thử thiết kế ghi ở mục 6 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md). Bản 4.x là kết quả đợt UAT định kì đầu tiên, chạy theo bộ persona ba cấp ở [PERSONA.md](PERSONA.md). Đợt này trả lời ba câu hỏi:
- một giao diện có hợp cả con 9 tuổi lẫn con 17 tuổi không;
- chỗ nào làm một persona khó dùng, đo được bao nhiêu;
- sửa thế nào để không persona nào bị thiệt.

**Figma:** trang [🚧 Master 4.x · Persona và đề xuất](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-2). Trang có ba khung persona, rồi mỗi phiên một section có ghi chú. Khung màn hình của phiên chỉ vẽ khi chủ app chọn phiên đó, như cách làm của bản 3.x. Phiên UX22 có khung ở section [UX22](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=380-63), ngay dưới persona; UX23 ở section [UX23](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=421-658). Sáu phiên UX17, UX16, UX20, UX18, UX19, UX21 có khung từ ngày 27/11/2026, trong section của từng phiên. UX23c có section riêng (khung S6, vẽ theo code ngày 9/12/2026), ngay dưới UX23. UX24 có section [UX24](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=461-4487) (khung Q1–Q5, vẽ ngày 9/12/2026), ngay dưới UX20, vì làm trước UX18. UX26, UX27, UX28 có section riêng ở cuối trang, dưới UI3 (khung P1, P1b; K1–K4; M1–M6, vẽ ngày 11/12/2026). UX29 có section [UX29](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=665-6735) dưới UX28 (khung H1–H4, vẽ ngày 16/12/2026). UI3b không có khung: ảnh đề xuất chụp app có chèn thử CSS.

File này giữ cách chạy UAT, kết quả đo, vấn đề (mã X52–X117, nối tiếp bản 3.x), đề xuất theo phiên, ảnh và “Xong khi”. Các phiên UX16–UX21 là phiên ứng viên; **ngày 26/11/2026 PO đã chọn cả sáu** (chủ app giao PO chốt các điểm còn chờ), thứ tự và hạn ở cột “Gợi ý” của bảng dưới. Phiên UX22 (X62–X65) đến từ góp ý của chủ app ngày 25/11/2026 và **đã được chọn**. Phiên UX23 (X66–X68) đến từ yêu cầu của chủ app ngày 27/11/2026 và **đã được chọn**: PO viết vấn đề và yêu cầu; lượt PD (27/11/2026) vẽ khung, viết đề xuất chi tiết, “Xong khi” và lời giao việc của hai phiên code UX23a, UX23b. Phiên đã chọn thì PD vẽ khung ở Figma và viết lời giao việc ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md); dòng của sáu phiên ở mục 3 của file đó (PO thêm ngày 26/11/2026). Ngày 27/11/2026 PD đã rà lại đề xuất của sáu phiên theo UX22, UX23 (đoạn “Rà lại ngày 27/11/2026” ở đầu mỗi phiên), vẽ khung và viết lời giao việc. Ngày 8/12/2026 PD kiểm thử thiết kế UX22, UX23a, UX23b (mục 6) và vẽ lại khung theo code; hai chỗ mới X69, X70 thành Phiên UX23c. Ngày 9/12/2026 chủ app chọn Phiên UX24 từ đợt UAT cùng ngày (gộp phiên ứng viên UX25 vào, bỏ X72); PD vẽ khung, viết lời giao việc. Trạng thái chỉ ghi ở file đó.

## 1. Tóm tắt

| Phiên | Vấn đề | Persona được lợi nhiều nhất | Cỡ | Gợi ý |
|---|---|---|---|---|
| **UX22** · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…” | X62–X65 (gộp cả X53) | mọi cấp, nhất là Bin | vừa | **chủ app chọn 25/11/2026**; làm trước các phiên dưới |
| **UX23** · Ôn theo chủ đề mỗi tuần; chọn cách ôn trước | X66–X68 | mọi cấp, nhất là Bin | lớn | **chủ app yêu cầu 27/11/2026**; thứ 1 (sau Phiên 9aa sửa IOE); lượt PD xong 27/11/2026, chia hai phiên code: UX23a trước 3/12/2026, UX23b trước 6/12/2026 |
| **UX23c** · Lịch thi đếm chủ đề và đề; chi tiết kì thi một nút phụ | X69, X70 | Bin, Mẹ Hạnh | nhỏ | PD tìm ra khi kiểm thử thiết kế UX23 (8/12/2026), như UX9b của bản 3.x; sau UX17, trước 31/12/2026 |
| **UX17** · Màn mở đề gọn, nhãn câu giữ đúng chữ | X54, X55 | Linh, An; lớp 5 | nhỏ | **PO chọn 26/11/2026**; thứ 2 (sau UX23, 9x), trước 15/12/2026 (chủ app giữ hạn này ngày 27/11/2026): nhỏ, cả ba cấp được lợi |
| **UX16** · Làm dở, làm tiếp; lời khen đúng việc | X52, X61 (X53 gộp vào UX22) | Bin, Mẹ Hạnh; cả An, Linh | vừa | **PO chọn 26/11/2026**; thứ 3, trước 31/12/2026; PD đã rà lại X52 theo cách ôn mới của UX23 (27/11/2026) |
| **UX20** · Môn học của con, khối 10–12 | X59 | Linh, Mẹ Thu | lớn; lưu trên máy chủ (PO quyết 26/11/2026) | **PO chọn 26/11/2026**; thứ 4, trước 20/1/2027 (trước khi bật khối 10, 11; khối 12 đã bật khi Merge PR #334; `run.sh` chạy lại được từ PR #346) |
| **UX24** · Dừng mà không mất lượt; chữ trên màn đúng việc | X71, X73–X76 (X72 bỏ) | Bin, Mẹ Hạnh; An, Linh (đề thi thử dài); con lớp 4, 5 | vừa | **chủ app chọn 9/12/2026** (đợt UAT cùng ngày; gộp phiên ứng viên UX25, bỏ X72); làm ngay, trước UX18: trước 31/12/2026, vì con ôn nhiều nhất trong hai tuần trước kì thi cuối kì I |
| **UX18** · Đề thi thử làm ra giấy | X56 | An; Linh (Ngữ văn) | lớn | **PO chọn 26/11/2026**; thứ 5, trước 10/2/2027 (9u đã xong) |
| **UX19** · Đường tới kì thi lớn | X57, X58 | An, Linh, Bố Tuấn, Mẹ Thu | vừa | **PO chọn 26/11/2026**; thứ 6, trước 20/2/2027; PD rà lại 27/11/2026: thẻ `#bigExam` chỉ để xem |
| **UX21** · Làm đề bằng bàn phím | X60 | Linh | nhỏ | **PO chọn 26/11/2026**; đã làm ở PR #422, kiểm thử thiết kế 11/12/2026: đạt (mục 6) |
| **UX18b** · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra | X77–X79, X91 | An, Linh, Mẹ Hạnh | nhỏ | PD tìm ra khi kiểm thử thiết kế UX18, UX19, UX21 (11/12/2026); đã làm ở PR #427, kiểm thử thiết kế 12/12/2026: đạt (mục 6) |
| **UX26** · Bớt vẻ “app dựng sẵn” | X80–X82, X87 | mọi cấp | vừa | **chủ app chọn 11/12/2026**, làm theo khung P1, P1b; đã làm ở PR #430, kiểm thử thiết kế 12/12/2026: đạt (mục 6) |
| **UX27** · Một tên cho mỗi thứ trong tài khoản gia đình | X83 | Mẹ Hạnh, chủ app | nhỏ | **chủ app chọn 11/12/2026**: vai ghi “Phụ huynh”, sau này có thể thêm “Giáo viên”; khung K1–K4; đã làm ở PR #431, kiểm thử thiết kế 12/12/2026: đạt (mục 6) |
| **UX28** · Báo câu sai có người nhận, có hồi âm | X84 | con, bố mẹ, chủ app | vừa | **chủ app chọn 11/12/2026**, cả năm ý; khung M1–M6; đã làm ở PR #434, kiểm thử thiết kế 12/12/2026: đạt (mục 6); chủ app chạy `supabase/cap-nhat-ux28.sql` |
| **UX29** · Chủ đề ít câu; một từ cho mỗi thứ | X85, X89; X95, X96 (từ kiểm thử UI3, Logo) | mọi cấp; An, Linh (đề thi thử) | vừa | **PO chọn 16/12/2026** (chủ app giao chốt các điểm còn chờ), làm theo khung H1–H4; đã làm ở PR #507, kiểm thử thiết kế 23/12/2026: đạt (mục 6) |
| **UI3b** · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG | X92–X94 | Linh, An (bàn phím); Mẹ Hạnh, Bố Tuấn (ô nhập) | nhỏ | PD tìm ra khi kiểm thử thiết kế UI3, Logo (16/12/2026); sửa cả bốn bài ôn dạng trang (chủ app duyệt 17/12/2026); đã làm ở PR #513, kiểm thử thiết kế 23/12/2026: đạt (mục 6); viền focus bị khung cắt (có từ trước) thành X105, Phiên UI3c |
| **UX30** · Phụ huynh đọc đúng lúc, con ôn liền mạch | X97–X100, X102–X104 | Mẹ Hạnh, Bố Tuấn; mọi con (X98, X100) | vừa | **chủ app chọn 22/12/2026**; đã làm ở PR #511, kiểm thử thiết kế 23/12/2026: đạt (mục 6); PD vẽ khung G1, G2 theo code |
| **K7** · Nhập đề dán từ Word | X101 | Mẹ Hạnh, thầy cô | vừa | **chủ app chọn 22/12/2026**; đã làm ở PR #592, kiểm thử thiết kế 30/12/2026: đạt (mục 6) |
| **UI3c** · Viền focus vẽ vào trong ở dòng của danh sách, nhóm | X105 | Linh, An (bàn phím trên máy tính); Mẹ Hạnh, quản trị | nhỏ | PD tìm ra khi kiểm thử thiết kế UI3b (23/12/2026; có từ trước UI3b); **chủ app chọn 23/12/2026**, duyệt sửa cả hai bài ôn l4, l6; đã làm ở PR #520, kiểm thử thiết kế 24/12/2026: đạt (mục 6); hai ghi nhận của phiên thành X106, X107, Phiên UI3d |
| **UI3d** · Nút đang focus không khuất sau thanh dính; khung đoạn đọc có viền focus | X106, X107 | Linh, An (bàn phím trên máy tính); Mẹ Hạnh, quản trị | nhỏ | PD tìm ra khi kiểm thử thiết kế UI3c (24/12/2026; Phiên UI3c ghi ở mục 5, có từ trước); **chủ app chọn 24/12/2026**, duyệt sửa cả bốn bài ôn dạng trang; đã làm ở PR #530, kiểm thử thiết kế 28/12/2026: đạt (mục 6) |
| **UX32** · Kì đã qua có nhóm riêng ở tab Bài ôn | X113 | mọi cấp; nhất là Khoa, Duy, Linh | nhỏ | PD tìm ra ở đợt UAT 28/12/2026; chủ app giao lên lời giao việc luôn; đã làm ở PR #588, kiểm thử thiết kế 30/12/2026: đạt (mục 6) |
| **UX31** · Đề theo đề của Sở được tính; phạm vi thi, ô điền, trang chấm dễ đọc | X108–X112, X116 (kèm L79, L80) | An, Linh; Mẹ Hạnh, Mẹ Thu | vừa | PD tìm ra ở đợt UAT 28/12/2026; chủ app giao lên lời giao việc luôn; đã làm ở PR #589, kiểm thử thiết kế 30/12/2026: đạt (mục 6) |
| **K8** · Chủ đề gộp: ôn đủ câu cho mọi chủ đề của kì thi tốt nghiệp | X114 | Linh, Mẹ Thu | vừa | PD tìm ra ở đợt UAT 28/12/2026; chủ app giao lên lời giao việc luôn; đã làm ở PR #590, kiểm thử thiết kế 30/12/2026: đạt (mục 6); thứ tự chủ đề nhắc lại thành X117, Phiên K8b |
| **K8b** · Chủ đề nhắc lại lớp 10, 11 xếp theo lớp, theo sách | X117 | Linh, Mẹ Thu | nhỏ; chỉ danh mục chủ đề, `tests/` | PD tìm ra khi kiểm thử thiết kế K8 (30/12/2026); đã làm ở PR #596, chờ kiểm thử thiết kế |
| **UX33** · Nghỉ hè, lên lớp mới, lịch năm học sau | X115 | Mẹ Hạnh, mọi con; khách mua từ tháng 6/2027 | lớn; thêm một cột ở máy chủ | phiên ứng viên của đợt UAT 28/12/2026, chờ chủ app chọn; trước 14/5/2027; lời giao việc ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md) |

Không cần sửa (đo đạt ở cả ba cấp, ngày 11/11/2026):
- Hôm nay của Bin, An, Linh cùng bố cục; nút Bắt đầu nằm trong màn đầu. Ngày 25/11/2026 chủ app muốn bỏ bước Bắt đầu và bớt hành động: Phiên UX22.
- Từ “Xin chào!” tới câu 1 mất 7 chạm: chọn hồ sơ, 4 số PIN, Bắt đầu, Ôn luyện. Sau UX22 còn 6 chạm.
- Chữ câu hỏi 18,4px, ô lựa chọn cao 53px, chữ 16px: đủ cho Bin, không chậm với Linh.
- Không màn nào cuộn ngang, có nút dưới 44px, chữ dưới 13px, chữ đè, lỗi JavaScript.
- Tin nhắn tuần ngắn, khớp số liệu.
- Phiên UX15 xếp bài chính và thứ tự môn đúng ở cả ba cấp (kiểm thử thiết kế ở mục 6 của 3X).

## 2. Nguyên tắc giữ nguyên

Mọi phiên 4.x giữ các quy tắc của CLAUDE.md và mục 2 của [CAI-TIEN-UX-3X.md](CAI-TIEN-UX-3X.md). Thêm các nguyên tắc cân đối ba cấp ở mục 3 của [PERSONA.md](PERSONA.md), tóm tắt như sau:
- một bộ màn, khác nhau theo dữ liệu (số môn, kì thi lớn, độ dài đề, lựa chọn của con), không theo nhãn tuổi;
- tiến độ trung thực;
- lời nói đúng việc;
- mỗi đề xuất ghi persona nào được lợi;
- **mỗi màn tối đa một hành động chính, một phụ, một thứ ba** (chủ app chốt 25/11/2026, ghi ở CLAUDE.md):
  - hành động là nút, link trong nội dung màn; không tính thanh trên, thanh tab, nút quay lại;
  - chính là nút vàng (`.btn.main`); phụ là nút nền nhạt hoặc nút viền; thứ ba là link chữ (`.linkbtn`);
  - danh sách để chọn (bài ôn, kì thi, kết quả, ô số câu) là một nhóm: các mục cùng một kiểu trung tính, chỉ mục app gợi ý là nút chính;
  - dòng báo trạng thái tạm (bài chưa gửi) có nút sửa riêng, không tính;
  - màn chưa theo quy tắc ghi ở mục 5.

**Bảng từ** (X89; PD lập 16/12/2026, Phiên UX29 đổi chữ theo bảng): mỗi thứ một tên trên màn hình. Tài liệu và code giữ tên kĩ thuật (“bài ôn dạng trang”, `modules/`, `MODULES`).

| Từ trên màn | Là gì | Ví dụ | Không dùng cho |
|---|---|---|---|
| Bài ôn | mọi thứ để ôn của một kì, một con: đề, chủ đề, bộ ôn | tab “Bài ôn”, “Bài ôn lớp 4”, “Bài ôn của An”, huy hiệu “Hết bài ôn”, “Sửa ngày, bài ôn”, “Bài ôn chưa làm”, “Chưa có bài ôn cho lớp 4”, số đếm chung “13 bài ôn” | một bài ôn dạng trang |
| Bộ ôn (từ UX29) | một bài ôn dạng trang (ioe-4, ioe-6, l4-giua-ki-1, l6-giua-ki-1) | “1 bộ ôn”, “Bộ ôn và đề cho kì này”, “Đang mở bộ ôn…”, “Rời bộ ôn?”; tiếng Anh “practice set” | đề, chủ đề; nhóm câu của đề trộn (“Mỗi lần 25 câu khác”) |
| Chủ đề | câu cùng `topic` của một khối, một môn, từ 5 câu chấm tự động | “55 chủ đề”, “Đã ôn 3/55 chủ đề”, “Tin học · 1 chủ đề” | chủ đề dưới 5 câu (“3 chủ đề ít câu, ôn trong đề: …”) |
| Ôn theo chủ đề · Làm đề như thi | hai bên của tab Bài ôn (`#pMode`) | “Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu.” | hai cách làm một đề |
| Ôn chủ đề | làm một chủ đề, 5–10 câu (đề “Ôn chủ đề”) | nút “Ôn chủ đề” ở Hôm nay; “Ôn 10 câu”, “Ôn 3 câu: Ô nhiễm không khí” | cả bên chủ đề |
| Đề | đề cố định, đề trộn, đề thi thử, đề theo đề của Sở | “Đề 1”, “Đề trộn”, “Đề thi thử 1”, “Đề này 25 câu, bạn chưa làm.” | bộ ôn |
| Đề theo đề của Sở (từ K6) | đề soạn theo đề kiểm tra chung cuối kì của một Sở GD&ĐT | “Toán · theo đề của Sở”, nút “Hà Nội 2026”, “đề theo đề của Sở 7/10” | đề thi thử vào 10, tốt nghiệp |
| Ôn luyện · Làm như thi | hai cách làm một đề | thẻ cách làm ở màn mở đề, ở Hôm nay | hai bên của tab Bài ôn |
| bài (khi đếm) | một lần làm đã lưu | “Hôm nay: 1 bài · 118 phút”, báo cáo tuần “5 bài” | — |
| Bài N | bài trong sách | “Toàn bộ chương trình học kì I (Bài 1–37)” | — |

## 3. Cách chạy UAT (11/11/2026)

- Chạy `main` `f49a98a` (sau PR #297), bản lưu trên máy, 360 × 740 sáng và tối. Bin chạy thêm ở 768 × 1024 (máy tính bảng), Linh thêm ở 1366 × 768 (máy tính).
- Khối 5, 12 bật giả bằng `route` của Playwright cho `data/grades.js`, như lúc khối 12 sẽ bật; repo không đổi.
- Gia đình mẫu “Nhà Hạnh”: Mẹ Hạnh (phụ huynh), Bin lớp 4, Na lớp 6, An lớp 9, Linh lớp 12. Bốn con trong một tài khoản để so các thẻ cạnh nhau, vì gia đình có con ở nhiều cấp cũng là chuyện thường. Kết quả mẫu:
  - Bin 3 bài trong 7 ngày (Toán, Tiếng Việt, Tiếng Anh 4 · Cuối kì I · Đề 1);
  - An 2 bài (Toán, KHTN 9 · Cuối kì I · Đề 1);
  - Linh 2 bài (Toán 12 · Cuối kì I · Đề 1; Vật lí 12 · Thi thử tốt nghiệp · Đề 1, 6,5/10 điểm);
  - Na 2 bài giữa kì I.
- Ngày giả lập:
  - 8/12/2026 19:30: cuối kì I lớp 9, 12 còn 6 ngày; lớp 4 còn 20 ngày;
  - 20/5/2027 19:30: thi vào 10 còn 12 ngày, thi tốt nghiệp còn 22 ngày;
  - riêng kiểm thử UX15: 14/11 và 20/12/2026.
- Đo trong trang bằng Playwright:
  - số màn (chiều cao trang chia 740), số chữ, số chữ trong màn đầu, số nút;
  - cuộn ngang, nút dưới 44px, chữ dưới 13px, lỗi JavaScript;
  - số chạm từ “Xin chào!” tới câu 1;
  - phím trên máy tính.

  Script để trong thư mục nháp của PD, không vào repo. Kịch bản U1–U11 ở mục 4 của [PERSONA.md](PERSONA.md).
- Kiểm thử tự động trên cùng commit: `node tests/kiem-tra-de.js` DE OK; `tests/e2e.js` E2E OK (60 bước); `tests/supabase/cloud-e2e.js` CLOUD E2E OK (174 mục).

**Số đo (360px, 8/12/2026):**

| Màn | Bin, lớp 4 | An, lớp 9 | Linh, lớp 12 |
|---|---|---|---|
| Hôm nay: số màn · chữ · chữ màn đầu | 2,5 · 262 · 95 | 2,4 · 240 · 93 | 2,4 · 253 · 93 |
| Bài ôn: số màn · nút | 2,5 · 61 | 2,4 · 117 | 2,8 · 142 (mở hết các nhóm: 8 màn, 138 nút đề) |
| Lịch thi: số màn · số kì thi | 1,9 · 6 | 1,6 · 4 | 1,7 · 4 |
| Kết quả: số màn | 1,3 | 1,2 | 1,0 |
| Màn mở đề: chữ ở khối giới thiệu (cả màn) | 33 (71), Toán 4 · Cuối kì I · Đề 2 | 152 (190), Toán 9 · Thi thử vào 10 · Đề 1 | 288 (326), Vật lí 12 · Thi thử tốt nghiệp · Đề 2; cuộn 1,9 màn mới tới nút cách làm |

Lời dặn của đề (`note`), số chữ trung vị theo khối:
- lớp 4: 49;
- lớp 5: 109;
- lớp 6: 65;
- lớp 9: 106 (đề tính điểm: 119);
- lớp 12: 125 (đề tính điểm: 209, dài nhất 258).

**Đợt UAT 9/12/2026** (chủ app giao PD: “Xem lại 1 vòng app hiện tại, tiếp tục rút ra các điểm UX UI khó sử dụng”):
- Trang thật https://dunglnh.github.io/OnUp/, tài khoản gia đình thử của chủ app: năm hồ sơ con lớp 4, 5, 6, 9, 12, chưa có kết quả. Chrome, khung 360 × 740, chế độ tối. PD chỉ xem: không làm bài, không đổi cài đặt; mở câu 1 của một đề Ôn chủ đề rồi thoát khi chưa trả lời, không lưu gì. Không vào Khu phụ huynh (phải nhập mật khẩu; PD không gõ mật khẩu vào trang thật).
- `main` `309e49a`, bản lưu trên máy, 360 × 740 sáng và tối: dữ liệu như mục 6 (Bin ngày 8/12 có lượt dở, Linh chọn môn), thêm Na lớp 6 và An lớp 9 mới dùng app ngày 9/12/2026; đi lại các luồng dừng, làm tiếp, chọn môn.
- Trang thật chạy đúng code của UX16, UX17, UX20, UX23c. Thẻ Môn học chưa có vì máy chủ chưa chạy `supabase/cap-nhat-ux20.sql`: hồ sơ lớp 12 thấy đủ 11 môn, huy hiệu “Ôn 0/119 chủ đề hoặc làm 0/22 đề”.
- Chỗ khó dùng mới: X71–X76, gom thành hai phiên ứng viên UX24, UX25. Chủ app chọn cùng ngày: gộp thành một Phiên UX24, bỏ X72 (mục 4). Hai ghi nhận chưa cần phiên ở mục 5.

**Đợt UAT 11/12/2026** (chủ app giao PD: “Xem lại 1 vòng app hiện tại, tiếp tục rút ra các điểm UX UI khó sử dụng”; thêm trong ngày: “Chạy đủ các role nhé. Xem UX của content luôn”, tên gọi của tài khoản gia đình, đường đi của câu bị báo sai):
- `main` `7aea30c` (sau PR #420), bản lưu trên máy, 360 × 740 sáng, ngày giả lập 11/12/2026 19:30. Gia đình mẫu “Nhà Hạnh”: Mẹ Hạnh (phụ huynh), Cô Lan (quản trị), sáu con Bin lớp 4, Mây lớp 5, Na lớp 6, Mai lớp 7, An lớp 9, Linh lớp 12 (Bin hai kết quả, Linh một đề thi thử). Bản đám mây đi lại bằng ảnh của `tests/supabase/cloud-e2e.js` (máy chủ giả, cùng commit).
- 49 màn, `audit` sạch, không lỗi JavaScript. Đo số màn (chiều cao trang chia 740px) và số hành động: tab Bài ôn bên chủ đề 4,1–4,2 màn (Mai 21 hành động); Quản trị › Lịch thi 4,2 màn, 42 hành động; Quản trị › Tổng quan 4,1 màn; báo cáo tuần 4,1 màn; Tài khoản của Linh 40 hành động.
- Nội dung (quét `data/banks/`): 591 đề, 1 227 chủ đề, 22 211 câu chấm tự động, không câu nào thiếu lời giải; lời dặn dài nhất 364 chữ.
- Chỗ khó dùng mới X77–X90, gom thành bốn phiên ứng viên UX18b, UX26, UX27, UX28 và vài ghi nhận cho lượt PO (mục 4, đoạn “Đợt UAT 11/12/2026”). Cùng ngày chủ app chọn màu Cổ vịt, giao diện sáng mặc định và màn chờ hải cẩu (Phiên UI3, PD làm code; ảnh UAT chụp màu cũ).

**Đợt UAT 22/12/2026** (chủ app giao PO: “UAT App ở tất cả các role, ghi lỗi và điểm khó sử dụng”; đợt PO hẹn sau RS11, khi khối 7, 8, 10, 11 đã bật):
- `main` `d425df7` (sau PR #501), ngày giả lập 22/12/2026 19:30, Chromium, 360 × 740; màn chính thêm 320 × 568, 768 × 1024 tối, 1366 × 768. Không đăng nhập trang thật; chỉ xem file `data/grades.js` ở đó: đã bật khối 4–12.
- Bản lưu trên máy, “Nhà Hạnh”: Mẹ Hạnh, Cô Lan, chín con lớp 4–12 (thêm Khoa lớp 8, Vy lớp 10, Duy lớp 11). Đi các luồng: PIN; làm như thi, bỏ qua, xem lại, nộp; ôn chủ đề, “Để sau”, làm tiếp; ôn lại câu sai; báo câu sai; chọn môn; hai đề thi thử vào 10, ba đề thi thử tốt nghiệp; báo cáo tuần, bản in; lịch thi; năm tab quản trị; nhập đề.
- Bản đám mây trên máy chủ giả của `tests/supabase/`: chủ app tạo tài khoản, đọc câu bị báo; Phụ huynh đổi mật khẩu tạm, thêm ba con, “Cho con học”, đọc báo cáo, sửa ngày thi, cài đặt; con làm bài, đóng app rồi mở lại.
- Số đo:
  - không lỗi JavaScript; `audit` sạch ở mọi màn, kể cả 320px, và ở chín con × năm màn × mười ngày từ 28/12/2026 đến 6/9/2027;
  - 15 348 câu của 622 đề cố định vẽ ở 360px sáng, tối: không câu nào tràn, đè chữ;
  - 261 đề trộn, mỗi đề rút sáu lần: đủ câu, không trùng, không ghi chú thiếu;
  - con có 600 kết quả: màn nào cũng mở dưới 0,2 giây;
  - đọc 57 câu của 17 đề lớp 10 cuối kì I (mới gộp 20–22/12): không thấy câu sai;
  - axe-core (WCAG 2.1 A, AA; khoảng 80 màn sáng, tối): tương phản chỉ thiếu ở kì đã qua của Lịch thi Phụ huynh (X99); còn hai ghi nhận nhẹ ở mục 5;
  - `admin-test`, `store-test`, `cloud-e2e`, `run.sh`, `kiem-tra-de.js` in OK.
- Lỗi: L60–L65, Phiên 9af ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md), nhóm AB). Chỗ khó dùng mới: X97–X104 (mục 4, “Đợt UAT 22/12/2026”), gom thành Phiên UX30 và Phiên K7; chủ app chọn cả hai cùng ngày. X96 thêm phần khu phụ huynh, làm trong Phiên UX29.

**Đợt UAT 28/12/2026** (chủ app giao PD: “Còn thiếu phần kiểm thử UX UI nào nữa không? Làm nốt luôn”; đợt còn nợ của lớp 10, 11 sau khi hai khối đủ đề ngày 25/12/2026):
- `main` `9a1ae98`, bản lưu trên máy, 360 × 740 sáng và tối, trình duyệt giả lập. Nhà Hạnh sáu con: Bin lớp 4, Na lớp 6, An lớp 9, Khoa lớp 10, Duy lớp 11, Linh lớp 12; Mẹ Hạnh, Quản trị. Ngày giả lập 28/12/2026 19:30: mọi khối đang thi cuối kì I.
- Khoa, Duy đi hết đường của con: từ “Ai đang học?” tới câu 1 mất 6 chạm (chọn hồ sơ, 4 số PIN, “Làm như thi”); tab Bài ôn hai bên, chưa chọn và đã chọn bốn môn; một lượt “Ôn chủ đề”; Lịch thi, chi tiết kì thi. Đã chọn môn thì bên đề còn 2,4 màn (chưa chọn: 3,0), “Môn khác · 3 môn” thu gọn. `audit` sạch, không lỗi JavaScript.
- An làm trọn đề “Theo đề Hà Nội 2026” (Phiên K6), tự chấm; Mẹ Hạnh đọc báo cáo sau đó.
- Tua ngày cho cả sáu con và mẹ: 12/1, 10/3, 20/4, 25/5, 5/6, 20/6, 15/7, 6/9/2027. Trong năm học, Hôm nay chọn đúng: xa thi một chủ đề, từ 14 ngày một đề như thi, gần thi vào 10, thi tốt nghiệp thì đề thi thử. Từ khi hết kì thi cuối (15/5 với lớp 4–8, 10, 11) tới năm học sau, app không có gì cho hè và năm học mới.
- Lỗi các phiên khác ghi ở mô tả Pull Request #505–#576 mà chưa có mã: PD chạy lại từng lỗi trên `main`, thành L73–L80 ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md), nhóm AF).
- PD đối chiếu mọi lần gộp có đổi `js/`, `css/`, `admin.html`, `modules/` từ 9/12/2026 với mục 6: còn hai phiên chưa có kết quả (9af, 9ad) và Phiên K5 (đề tính điểm, tháng 10) chưa kiểm thử màn. Kiểm nốt cùng ngày: đạt cả ba (mục 6).
- Chỗ khó dùng mới: X108–X116 (mục 4, “Đợt UAT 28/12/2026”), gom thành Phiên UX31, UX32, K8 (hàng đợi) và phiên ứng viên UX33 (chủ app chọn).

## 4. Vấn đề và đề xuất theo phiên

Ảnh ở [hinh-ux-4x/](hinh-ux-4x/) là app thật của `main`, phần đề xuất chèn vào trang bằng các lớp đang có của `css/app.css` cộng vài lớp mới ghi ở từng mục. Ảnh là hướng làm, không bắt giống từng điểm ảnh. Tên lớp, id mới đã tra trong `css/app.css`, `js/app.js`, `js/quiz.js` để không trùng. Mức: **Cao** là sai thông tin hoặc mất việc con đã làm; **Vừa** là tốn thời gian, dễ hiểu sai; **Thấp** là đánh bóng.

### Phiên UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…” (X62–X65; chủ app chọn 25/11/2026)

Từ góp ý của chủ app ngày 25/11/2026, kèm ảnh màn Hôm nay và tab Bài ôn của một học sinh lớp 9 ở chế độ tối:
- **Hôm nay:** bỏ bước Bắt đầu, cho chọn cách làm bài ôn 1 ngay; bỏ thẻ “chưa làm trong 7 ngày”; bớt hành động để con không rối, không biết bắt đầu từ đâu. Mỗi màn tối đa 1 hành động chính, 1 phụ, 1 thứ ba.
- **Tab Bài ôn:** chữ khó hiểu. Gọi “Bài ôn 1, 2, 3…” thay cho “Đề 1”, “Đề ngẫu nhiên”. Dòng phụ viết lại ngắn, ví dụ “các bài ôn gồm 25 câu, bấm chọn bài ôn”.

Sửa `js/app.js`, `js/quiz.js`, `css/app.css`; cả hai bản. Không đổi dữ liệu (tên đề trong `data/banks/`, `label` của kết quả đã lưu, mã đề), cách chấm, cách lưu. Figma: section [UX22](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=380-63), khung R1 (Hôm nay chưa ôn), R2 (đã ôn), R3 (Bài ôn lớp 9), sáng và tối.

![Hôm nay: trước và sau, chưa ôn và đã ôn](hinh-ux-4x/ux22-hom-nay.jpg)

![Tab Bài ôn và tên mới ở tab Kết quả: trước và sau](hinh-ux-4x/ux22-bai-on.jpg)

**Đo** (`main` `40771df`, bản lưu trên máy, 360 × 740). An lớp 9, ngày 25/11/2026 21:40: đã làm 5 đề giữa kì I, chưa làm đề nào của cuối kì I (còn 19 ngày). Cột “Sau” là đề xuất chèn vào trang như các ảnh khác của bản 4.x.

| | Trước | Sau |
|---|---|---|
| Hôm nay chưa ôn: hành động · chữ · màn | 5 · 253 · 2,5 | 2 · 131 · 1,6 |
| Hôm nay đã ôn: hành động · chữ · màn | 5 · 267 · 2,6 | 2 · 138 · 1,7 |
| Chạm từ “Xin chào!” tới câu 1 | 7 | 6 |
| Tab Bài ôn: nút vàng trong nhóm đang mở | 24 (23 khi đã làm một đề) | 1 |

Hành động là nút, link trong nội dung màn, không tính thanh trên, thanh tab. Màn là chiều cao trang chia 740, tính cả chú thích lịch thi cuối trang.

**X62. Hôm nay: phải bấm “Bắt đầu” rồi mới chọn cách làm (Vừa; mọi cấp).**
- Nút “Bắt đầu” (`#todayGo`) dẫn sang màn mở đề. Ở đó con đọc lại tên đề và lời dặn (đề Toán 9 cuối kì I: 114 chữ), rồi mới chọn Ôn luyện hay Làm như thi.
- Lời giới thiệu bài chính ghi “Làm khoảng 20 phút, xem đáp án sau mỗi câu.” cho mọi đề (X53). Đề 25 câu lớp 9 làm như thi là 45 phút.

**X63. Hôm nay có 5 hành động, con không biết bắt đầu từ đâu (Vừa; mọi cấp, nhất là Bin).**
- Ngoài “Bắt đầu” còn bốn hành động:
  - link “Tất cả bài ôn cho kì này · 16 bài ôn →” (`#toBanks`);
  - bài phụ “Môn chưa làm trong 7 ngày qua” có nút “Làm” (`#todayMore`);
  - “Xem tất cả →” của Kết quả gần đây (`#recent`);
  - thẻ Kì thi tiếp theo, bấm để mở (`#nextEvent`).
- Bài phụ kéo con sang môn khác khi chưa làm bài chính.
- Link, Kết quả gần đây và Kì thi tiếp theo trùng với tab Bài ôn, Kết quả, Lịch thi ngay dưới màn. Tên kì thi và số ngày còn lại đã có ở dòng đầu của thẻ.

**X64. Tab Bài ôn: mọi nút chưa làm đều vàng (Vừa; mọi cấp).**
- Nhóm cuối kì I lớp 9 có 24 nút vàng: “Đề ngẫu nhiên”, “Đề 1”, “Đề 2” của 8 môn. Trong `practiceList`, nút chưa làm và đề ngẫu nhiên đều là `btn main sm`.
- Vàng là màu của nút chính, nên cả màn là nút chính.

**X65. Bốn cách gọi một thứ (Vừa; mọi cấp).**
- Đầu nhóm ghi “16 bài ôn”. Dòng môn ghi “2 đề · 25 câu mỗi đề · đề ngẫu nhiên 25 câu”. Nút ghi “Đề ngẫu nhiên”, “Đề 1”. Huy hiệu ghi “Hết đề”.
- Con không biết “bài ôn” và “đề” có phải một không, “đề ngẫu nhiên” là gì, sao 16 bài ôn mà có 24 nút.

**Đề xuất**

*Hôm nay* (`renderToday`, `todayPicks`; khung R1, R2):
- **Thẻ bài chính, hôm nay chưa ôn** (`#today`, `.hero.today`):
  - nhãn “Hôm nay ôn gì?” giữ nguyên;
  - `h1` là tên ngắn: môn · chữ trên nút của bài đó ở tab Bài ôn. Ví dụ “Toán · Bài ôn 1”, “Toán · Ôn tổng hợp”. Bài ôn dạng trang giữ tên bài (“Ôn giữa kì I · Lớp 4”);
  - một dòng `p`: “<kì thi> còn N ngày.” (đang diễn ra: “<kì thi> đang diễn ra.”), rồi lí do:
    - chưa làm: “Bài này 25 câu, bạn chưa làm.”;
    - đúng dưới 90%: “Lần trước bạn đúng 64%, làm lại để lên điểm.”;
    - ôn tổng hợp: “Mỗi lần một bộ 25 câu khác, câu bạn hay sai được hỏi lại.”;
    - làm tốt cả kì: “Bạn đã làm tốt cả kì này, làm lại một bài để nhớ lâu hơn.”;
  - bỏ câu “Làm khoảng 20 phút, xem đáp án sau mỗi câu.” (X53): hai nút đã nói cách làm và số phút;
  - nhóm `div.go-modes` (`role="group"`, `aria-label` “Chọn cách làm”) thay cho `#todayGo`:
    - nút chính `a.btn.main.go#todayPractice`: biểu tượng sách như thẻ Ôn luyện của màn mở đề, dòng đậm “Ôn luyện”, dòng nhỏ “Xem đáp án sau mỗi câu”; tới `#/quiz/<mã>?cach=on-luyen`;
    - nút phụ `a.btn.ghost.go#todayExam`: biểu tượng đồng hồ, “Làm như thi · 45 phút” (số phút của đề), dòng nhỏ “Tính giờ, chấm điểm khi nộp bài”; tới `#/quiz/<mã>?cach=thi`. Đề không có số phút thì không có nút này;
    - `.btn.go`: căn trái, rộng hết thẻ, cao ≥ 60px, cách nhau 10px, dòng nhỏ 14px;
  - bỏ link `#toBanks`.
- **Bài chính là đề thi thử** (đề có `pts`): một nút chính `#todayGo` “Mở đề thi thử” tới màn mở đề như nay. Đề thi thử có lời dặn dài, làm 90–120 phút, nên con cần đọc cấu trúc đề trước khi bấm giờ. Tên ngắn: “Toán · Đề thi thử 1”.
- **Bài chính là bài ôn dạng trang:** một nút chính `#todayGo` “Vào ôn” tới `#/play/<mã>`; dòng `p` dùng `intro` như nay.
- **Đã ôn hôm nay** (`.hero.done`, X40):
  - đầu thẻ và dòng `#todayDone` giữ nguyên;
  - `.done-tip` thành “Làm thêm: <tên ngắn> (<ghi chú>).”, ví dụ “Làm thêm: Toán · Bài ôn 2 (bạn chưa làm).”;
  - `#todayPractice` là nút phụ: `btn ghost go`, nền `surface`, viền `line`, chữ `ink`, biểu tượng `acc`;
  - “Làm như thi · 45 phút →” là link (thứ ba): `a.linkbtn#todayExam`;
  - đề thi thử, bài ôn dạng trang: `#todayGo` là nút viền như nay (“Mở đề thi thử”, “Vào ôn”);
  - bỏ `#toBanks`.
- **Bỏ khỏi Hôm nay:**
  - bài phụ `#todayMore`, cả “Ôn 10 câu: <chủ đề>” của UX14. Lối vào Ôn 10 câu ở tab Kết quả và màn kết quả đề giữ nguyên;
  - Kết quả gần đây (`#recent`): có ở tab Kết quả;
  - Kì thi tiếp theo (`#nextEvent`): có ở tab Lịch thi; tiến độ kì đã có ở huy hiệu “Hết bài ôn”.
- **Giữ:** lời chào, dòng bài chưa gửi (bản đám mây), thông báo hồ sơ khóa, thẻ bài chính, chuỗi ngày ôn, huy hiệu, chú thích lịch thi cuối trang.
- `todayPicks` chỉ còn trả bài chính (bỏ phần bài phụ).

*Vào thẳng câu 1* (`route`, `renderQuiz`, `quizScreen`):
- `#/quiz/<mã>?cach=on-luyen` hoặc `?cach=thi`: vẽ màn mở đề rồi bắt đầu ngay lượt theo cách đó, như bấm thẻ cách làm. `cach=thi` mà đề không có số phút thì chỉ vẽ màn mở đề.
- Ngay sau khi bắt đầu, `history.replaceState` về `#/quiz/<mã>` và đặt `shownHash` theo. Nhờ vậy tải lại trang thì về màn mở đề, không tự làm lại; nút Back về Hôm nay, đang làm thì hỏi như nay.
- Đề chưa tải câu hỏi: màn tải đề, tải xong thì bắt đầu (`loadQuiz` gọi lại với cùng `cach`).
- Các lối vào khác (tab Bài ôn, chi tiết kì thi, Ôn 10 câu, bố mẹ xem thử) vẫn tới màn mở đề.

*Tab Bài ôn và các danh sách bài ôn* (`practiceList`, `practiceGroups`, `renderPractice`, `openEvent`; khung R3):
- Dòng dưới “Bài ôn lớp 9”: “Bấm vào một bài để bắt đầu. Bài màu vàng nên làm trước.” Dòng này thay “Gom theo kì thi. Bấm tên kì để mở hoặc thu gọn.”. “Bài ôn của <tên>” của bố mẹ giữ dòng của nó.
- **Một nút vàng.** Chỉ bài chính của Hôm nay (`todayPicks`) là `btn main sm`, `aria-label` thêm “, nên làm trước”. Chỉ khi học sinh xem: tab Bài ôn, chi tiết kì thi mở từ Lịch thi của học sinh. Còn lại:
  - bài chưa làm và Ôn tổng hợp: `btn sm` (nền `acc-soft`);
  - bài đã làm: `btn sm done` có ✓ như nay (X38).
- **Chữ trên nút** (`bankLabels`), ở kì kiểm tra định kì (Giữa kì I, Cuối kì I, Giữa kì II, Cuối năm):
  - “Đề N” → “Bài ôn N”; “Đề ngẫu nhiên” → “Ôn tổng hợp”;
  - nhóm “Bài ôn khác”: “Giữa kì I · Bài ôn 1”, “Giữa kì I · Ôn tổng hợp”;
  - đề thi thử (“Thi thử vào 10”, “Thi thử tốt nghiệp”) giữ “Đề N”: đó là đề thi, chấm như đề thật;
  - đề tự soạn giữ tên.
- **Thứ tự trong một kì** (`bankOrder`): Bài ôn 1, 2… trước, Ôn tổng hợp sau, đúng thứ tự gợi ý của `todayPicks` (bài chưa làm trước, ôn tổng hợp sau). Áp cho mọi màn dùng hàm này: tab Bài ôn, chi tiết kì thi, Sửa kì thi, Đề có sẵn của app. Trước đây đề ngẫu nhiên đứng đầu (Phiên K3, X51).
- **Dòng môn:**
  - “Mỗi bài 25 câu”; đã làm: “Đã làm 1/2 bài · mỗi bài 25 câu”;
  - các bài khác số câu: “2 bài”, “Đã làm 1/2 bài”; chỉ có Ôn tổng hợp: “Mỗi lần 25 câu”;
  - đề thi thử: “Mỗi đề 120 phút”, “Đã làm 2/10 đề · mỗi đề 120 phút”.
- **Đầu nhóm:** “… · 16 bài ôn” giữ nguyên. Nhóm chỉ có đề thi thử (mọi đề cố định của nhóm có `pts`) ghi “… · 16 đề thi thử” và dòng tiến độ “Đã làm 2/16 đề” (`progTxt` nhận chữ “bài” hay “đề”).
- **Ở 360px** nút của dòng môn căn trái dưới tên môn: `@media (max-width:520px){.subj .des{margin-left:0}}`. Dòng xuống hàng vẫn đọc từ trái sang: 1, 2, Ôn tổng hợp. Từ 521px giữ như nay (bên phải tên môn).

*Tên hiển thị ở mọi màn* (một hàm; dữ liệu không đổi):
- `Quiz.title(bank, lang)` (js/quiz.js) đổi cả tiếng Việt. Tên chuẩn “<môn> <khối> · <kì định kì> · Đề N” → “… · Bài ôn N”; “… · Đề ngẫu nhiên” → “… · Ôn tổng hợp”. Tiếng Anh: “Review N”, “Mixed review” (thay “Test N”, “Random test”). Kì thi thử, “Ôn chủ đề”, tên tự đặt giữ như nay.
- Dùng ở mọi chỗ hiện tên một đề có sẵn hoặc `label` của kết quả:
  - Hôm nay, màn mở đề, màn làm đề và màn kết quả (`Quiz.run`);
  - tab Kết quả; báo cáo tuần (bài đã làm, “Bài ôn chưa làm: …”, “Ôn tiếp “…””); tin nhắn báo cáo;
  - chi tiết kì thi; Sửa kì thi, Đề có sẵn của app, Ngân hàng đề (để bố mẹ thấy cùng tên với con); danh sách câu bị báo; thông báo; `aria-label`.
- Trong chữ hiện ra, “Bài ôn N” và “Ôn tổng hợp” không tách dòng (khoảng trắng không ngắt, như `nb()`). `aria-label`, dữ liệu lưu, `Quiz.text` giữ khoảng trắng thường.
- Ô tìm đề (`findKey`, `data-k`) ghi cả tên hiển thị và tên trong danh mục: “toan de 2” và “toan bai on 2” đều tìm được.
- Chữ ở bảng `TXT`:
  - `appRandom`: “Ôn tổng hợp” / “Mixed review”;
  - `appPoolIntro`: “Mỗi lần một bộ câu khác: 25 câu rút từ 100 câu của các bài ôn, ưu tiên câu bạn chưa làm hoặc hay sai” / “A new set every time: 25 questions from the 100 in the reviews, more of the ones you haven't done or often get wrong” (bỏ chữ “ma trận đề”).
- Huy hiệu “Hết đề · <kì thi>” → “Hết bài ôn · <kì thi>”, cả `#badgeHint`. Mã `exam:<mã kì thi>` giữ nguyên.
- Không đổi: tên trong `data/banks/index.js` và quy ước tên ở CLAUDE.md, `tests/kiem-tra-de.js` (các phiên làm đề vẫn đặt tên “Đề N”); `label` đã lưu; `refId`.

**Persona:**
- Bin: Hôm nay từ 5 xuống 2 hành động; tab Bài ôn chỉ một nút vàng, đúng bài mẹ thấy ở “Làm thêm”.
- An, Linh: tới câu 1 bớt một chạm. Đề thi thử vẫn qua màn mở đề nên không mất lời dặn.
- Bố mẹ: thấy cùng tên “Bài ôn 1” ở báo cáo tuần và trong tab của con.

**Xong khi:**
- Bước mới của `tests/e2e.js` (“today: choose a mode on the card, review names (UX22)”). 360 × 740 sáng và tối, ngày giả lập 25/11/2026 21:40. Học sinh lớp 9 (thêm trong bước như An của L47) đã làm vài đề giữa kì I.
  - Hôm nay:
    - `#today h1` là “Toán · Bài ôn 1”;
    - có `#todayPractice` (`.btn.main`) và `#todayExam` (không phải `.btn.main`);
    - không có `#todayGo`, `#toBanks`, `#todayMore`, `#recent`, `#nextEvent`, chữ “Làm khoảng 20 phút”;
    - trong `#view` đúng 2 nút, link.
  - Chạm `#todayPractice`: câu 1 hiện ngay (`#qzProg` “Câu 1/25”); địa chỉ là `#/quiz/<mã>`, không còn `?cach`. Tải lại trang thì là màn mở đề. Back thì hỏi rời bài; đồng ý thì về Hôm nay. Chạm `#todayExam`: đồng hồ “Còn 45:00”.
  - Làm xong một bài: thẻ `.hero.done`; `#todayPractice` không phải `.btn.main`; `#todayExam` là `.linkbtn`; `.done-tip` có “Bài ôn 2”.
  - Tab Bài ôn:
    - nhóm đang mở có đúng 1 `.btn.main`, đúng bài chính của Hôm nay;
    - nút đọc “Bài ôn 1”, “Bài ôn 2”, “Ôn tổng hợp”, Ôn tổng hợp cuối hàng;
    - nhóm kì định kì không có chữ “Đề ngẫu nhiên”, “Đề 1”; dòng môn “Mỗi bài 25 câu”;
    - nhóm thi vào 10 ghi “đề thi thử”, nút “Đề 1”.
  - Tab Kết quả và báo cáo tuần của bố mẹ ghi “… · Cuối kì I · Bài ôn 1”, “… · Giữa kì I · Ôn tổng hợp”; “Bài ôn 1” không tách dòng ở 360px.
  - Ngày 20/5/2027 (bài chính là đề thi thử vào 10): một nút “Mở đề thi thử” tới màn mở đề.
  - `audit` mọi màn của bước.
- Sửa các bước cũ đọc chữ, nút, thứ tự đã đổi: UX1 (bài phụ, `#recent`, `#nextEvent`, “Bắt đầu”), UX9 (thẻ kì thi ở Hôm nay sang tab Lịch thi, `#toBanks`, “Hết bài ôn”), UX10 (mở chi tiết kì thi từ tab Lịch thi), UX14 (bài phụ “Ôn 10 câu”), UX15 (bài phụ; Ôn tổng hợp cuối hàng), K3 (nút `.rnd` không còn vàng, cuối hàng), UX7, UX7b (thứ tự đề; tìm “toan de 2” vẫn ra), TA2 (tên “Review N”, “Mixed review”). Ảnh `tests/screenshots/ux22/`, bản ghép `<tên>.jpg`, chép sang `docs/hinh-ux22/`.
- `tests/supabase/cloud-e2e.js` in OK (sửa kiểm tra đọc chữ cũ); `node tests/kiem-tra-de.js` in DE OK.
- Sửa CLAUDE.md: các mục “Trang "Hôm nay" và thanh tab của học sinh”, “Con biết mình đã ôn đến đâu”, “Đề ngẫu nhiên” (tên hiển thị, thứ tự), “Ôn 10 câu theo chủ đề hay sai” (bỏ lối vào ở Hôm nay), “Quy ước code” (tên hiển thị qua `Quiz.title`). Sửa `docs/TINH-NANG.md` tương ứng.

### Phiên UX23 · Ôn theo chủ đề mỗi tuần; chọn cách ôn trước (X66–X68; chủ app yêu cầu 27/11/2026)

Chủ app ngày 27/11/2026: mỗi tuần con ôn theo chủ đề, có ngay năm nay, không đợi đến 2027; tab Bài ôn cho chọn ôn theo chủ đề hay làm đề như thi trước, thay vì chọn đề rồi mới chọn Ôn luyện hay Làm như thi. Quyết định ngày 24/10/2026 để ôn theo bài từ ngân hàng đến đợt rà sách 2027 nay bỏ (đoạn “Bài ôn dạng trang” ở đầu [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md)); gộp bài ôn dạng trang vào ngân hàng vẫn để 2027.

PO viết vấn đề X66–X68 dưới đây (đo trên `main` `3ce8728`). Lượt PD (27/11/2026) chốt cách làm, vẽ khung ở Figma và chia phiên code làm hai: UX23a (tab Bài ôn, danh mục chủ đề, tên đề, lịch sử câu) và UX23b (Hôm nay, huy hiệu, báo cáo tuần). Hai phiên làm sau Phiên 9aa (IOE là phần tự chọn, L54 ở [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md)), trước UX17 và UX16.

**X66. Không có chỗ ôn chủ đề vừa học trong tuần (Cao; mọi cấp, nhất là Bin).**
- Tab Bài ôn chỉ có đề 25 câu trộn mọi chủ đề của kì. Con chọn đề trước, rồi mới chọn Ôn luyện hay Làm như thi ở màn mở đề (ở Hôm nay thì chọn ngay, UX22).
- Lượt “Ôn chủ đề” 10 câu (UX14, `renderTopic`) đã có, nhưng chỉ mở từ chủ đề hay sai (tab Kết quả, màn kết quả đề). Con vừa học “Danh từ” trên lớp không có chỗ chọn chủ đề đó.
- Ôn theo bài học chỉ có ở hai bài ôn dạng trang giữa kì I lớp 4, 6 (“Ôn theo bài”), nay nằm ở nhóm “Bài ôn khác”.

**X67. Tiến độ, bài chính, huy hiệu, báo cáo chỉ đếm đề (Cao khi làm X66).**
- Lượt Ôn chủ đề lưu `refId` `chu-de:<khối>:<mã môn>:<chủ đề>`, không thuộc kì thi nào. `progressOf`, `todayPick`, `badges`, `badgePanel`, `weekTips` (“Bài ôn chưa làm”) không tính các lượt này.
- Con ôn hết chủ đề của kì vẫn thấy “Đã làm 0/13 bài”, Hôm nay vẫn gợi ý đề chưa làm, báo cáo tuần ghi “Bài ôn chưa làm: …”, không có huy hiệu “Hết bài ôn”.
- Dừng giữa lượt Ôn chủ đề cũng lưu kết quả (như X52). Tính lượt ôn vào tiến độ thì lượt làm dở phải không tính.

**X68. Làm đề như thi sau khi ôn chủ đề toàn câu đã gặp (Vừa; mọi cấp).**
- Lượt Ôn chủ đề rút câu từ chính các đề cố định và câu riêng của đề ngẫu nhiên. Đề cố định (Bài ôn 1, 2) làm sau đó toàn câu đã gặp.
- Ôn tổng hợp (đề ngẫu nhiên) ưu tiên câu chưa làm theo `poolHist`. Hàm này chỉ đọc `PoolHist` của chính đề đó và kết quả các đề cố định, không đọc `PoolHist` của các lượt Ôn chủ đề (ngược lại `topicHist` có đọc của đề ngẫu nhiên). Đề rút không biết câu nào con đã gặp khi ôn chủ đề.

**Số câu theo chủ đề** (câu chấm tự động, gộp mọi kì của khối, PO đếm ngày 27/11/2026; số liệu đủ ở đoạn “Quyết định còn hiệu lực” ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)):
- Lớp 4 cuối kì I: Tiếng Việt “Danh từ” 27 câu, “Động từ” 33, “Tính từ” 14; Toán 11/13 chủ đề đủ 10 câu; Tiếng Anh mỗi Unit 5–8 câu; Khoa học 3–10 câu mỗi chủ đề.
- Phạm vi cuối kì I của lớp 4, 5, 6, 9, 12: 195/439 chủ đề đủ 10 câu. Chủ đề ít câu thì lượt ôn ngắn hơn (ví dụ 6 câu) đến khi các phiên bổ sung (BS) thêm câu.
- Kì chỉ có đề thi thử: Toán 9 thi vào 10 toàn câu tự luận (không có chủ đề để ôn nhanh); Ngữ văn 9 thi vào 10 có 5 chủ đề, 40 câu chấm tự động; Toán 12 thi tốt nghiệp có 34 chủ đề, 220 câu.

**Lượt PD (27/11/2026).** PD dựng lại trạng thái thật trên `main` `6d12d9e` (bản lưu trên máy, 360 × 740, sáng và tối), chốt các điểm PO để PD chọn, chèn đề xuất vào trang thật để chụp ảnh và vẽ khung S1–S5 ở Figma: section [UX23](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=421-658), sáng và tối. Phiên chia làm hai phiên code:
- **UX23a:** tab Bài ôn có hai bên, danh mục chủ đề, tên “Đề N”, “Đề trộn”, lượt dừng giữa chừng, lịch sử câu (X68);
- **UX23b:** Hôm nay, huy hiệu, thẻ kì thi, báo cáo tuần.

Yêu cầu của PO (chủ app gửi ngày 27/11/2026) nằm trong lịch sử git của file này. Dưới đây là đề xuất đã chốt.

![Tab Bài ôn: trước, Ôn theo chủ đề, Làm đề như thi](hinh-ux-4x/ux23-bai-on.jpg)

![Hôm nay: trước, giữa học kì, đã ôn, gần thi](hinh-ux-4x/ux23-hom-nay.jpg)

![Gần thi ở lớp 9, lớp 12: trước và sau](hinh-ux-4x/ux23-gan-thi.jpg)

**Đo.** Bản đo là `main` `6d12d9e`, trước Phiên 9aa. Dữ liệu mẫu:
- Bin lớp 4, ngày 8/12/2026 19:30, cuối kì I còn 20 ngày. Bin đã ôn ba chủ đề (Tiếng Việt “Danh từ” 8/10, “Danh từ chung, danh từ riêng” 6/10, Toán “Số có nhiều chữ số” 9/10). Hôm qua Bin dừng “Làm tròn số” ở câu 4. Bin đã làm Toán · Bài ôn 1.
- Bin ngày 16/12/2026, cuối kì I còn 12 ngày.
- An lớp 9 và Linh lớp 12 ngày 8/12/2026, cuối kì I còn 6 ngày.

Cột “Sau” là đề xuất chèn vào trang thật.

| | Trước | Sau |
|---|---|---|
| Hôm nay giữa kì (Bin 8/12): hành động · chữ · màn | 2 · 138 · 1,7 | 2 · 151 · 1,8 |
| Hôm nay gần thi (Bin 16/12; An, Linh 8/12) | 2 · 133–138 · 1,7 | 2 · 159–162 · 1,8–1,9 |
| Tab Bài ôn (Bin 8/12): nút vàng · hành động · chữ · màn | 1 · 20 · 231 · 2,6 | Ôn theo chủ đề (Toán mở sẵn): 1 · 16 · 227 · 3,3. Làm đề như thi: 0 · 21 · 158 · 2,2 |
| Chạm từ “Xin chào!” tới câu 1 của chủ đề gợi ý | không có. Chủ đề hay sai: 8 chạm (hồ sơ, 4 số PIN, tab Kết quả, Ôn 10 câu, Ôn luyện) | 6 chạm (hồ sơ, 4 số PIN, Ôn 10 câu) |
| Chạm tới câu 1 của chủ đề khác | không có | 7–8 chạm (tab Bài ôn, mở môn nếu môn đó đang thu gọn, chủ đề) |
| Tải thêm để biết chủ đề và số câu | — | 0 KB. Danh mục có sẵn; tải file câu hỏi thì lớp 9 cuối kì I phải tải 8 file, 2,3 MB |

Hành động là nút, link trong nội dung màn. Không tính thanh trên, thanh tab, nút bật của `#pMode`. Danh sách chủ đề, đề để chọn là một nhóm. Màn là chiều cao trang chia 740, tính cả chú thích lịch thi cuối trang. Không màn nào cuộn ngang, có nút dưới 44px.

**Các điểm PO để PD chọn**

| Điểm | PD chọn | Lí do, persona |
|---|---|---|
| Chữ hai nút chọn cách ôn | Giữ “Ôn theo chủ đề” · “Làm đề như thi”. Dòng dưới đổi theo bên: “Mỗi chủ đề 10 câu, xem đáp án sau mỗi câu. Chủ đề màu vàng nên ôn trước.” · “Mỗi đề tính giờ, chấm điểm khi nộp bài như đề thi thật.” | Chữ nói đúng việc, hai nút vừa một hàng ở 360px (đo). Bin đọc dòng dưới là biết bấm vào đâu. |
| Dòng chủ đề | Cả dòng là link. Chữ đậm là tên chủ đề. Dòng nhỏ: “10 câu” (chủ đề ít câu ghi số thật: “5 câu”), “10 câu · lần trước dừng ở câu 4”, hoặc “Đã ôn · đúng 9/10”. Bên phải: dấu “›”, ✓ khi đã ôn, nút vàng nhỏ “Ôn” khi là chủ đề gợi ý. Không ghi chữ “ít câu”. | Bin chạm cả dòng, không phải tìm nút. Số câu thật nên con không bất ngờ khi lượt ngắn. Chữ “ít câu” không giúp con chọn chủ đề. |
| Tên đề rút ngẫu nhiên | “Đề trộn”, tiếng Anh “Mixed test”. Dòng môn và Hôm nay nói thêm: “Câu bạn chưa gặp được hỏi trước.” | Ở trường, “đề trộn” là chữ quen. Chữ ngắn, vừa nút. “Ôn tổng hợp” không hợp ở bên làm như thi. |
| Số ngày “gần thi” | 14 ngày trước ngày đầu kì, đến hết kì | Trùng mốc “Sắp thi” của báo cáo tuần (`weekTips`). An, Linh còn 6 ngày, Bin còn 12 ngày: cả ba được gợi ý đề. |
| Đề gợi ý khi gần thi | Đề trộn của môn đầu tiên (theo ô “Môn thi” của kì) chưa có lượt làm như thi trong 14 ngày. Môn không có đề trộn thì lấy đề cố định chưa làm đầu tiên. Mọi môn đã làm như thi thì lấy môn có lượt làm như thi gần nhất đúng thấp nhất. | Đề trộn hỏi câu chưa gặp trước (X68). Linh đã làm Toán, Vật lí như thi thì được gợi ý Ngữ văn. |
| Chủ đề gợi ý (khác yêu cầu của PO, chủ app quyết) | Lượt dừng giữa chừng trong 7 ngày đứng trước. Rồi môn lâu chưa ôn chủ đề nhất (môn chưa ôn lần nào theo thứ tự môn của kì). Trong môn đó lấy theo thứ tự của PO: chủ đề chưa ôn đầu tiên theo thứ tự sách, rồi chủ đề có lượt gần nhất đúng dưới 80%, rồi chủ đề lâu chưa ôn nhất. | Theo đúng thứ tự của PO thì Bin ôn hết 13 chủ đề Toán rồi mới tới Tiếng Việt. Xoay vòng môn thì mỗi tuần Bin gặp nhiều môn. Lượt dừng hôm qua nên làm nốt trước. |
| Chữ tiến độ | Mỗi bên một dòng: “Đã ôn 3/70 chủ đề · đúng 77%” và “Đã làm 1/13 đề · đúng 80%”. Thẻ kì thi ở Lịch thi, chi tiết kì thi: “Đã ôn 3/70 chủ đề · làm 1/13 đề”. Huy hiệu: dòng nhỏ “Ôn 3/70 chủ đề hoặc làm 1/13 đề”, thanh theo phần nhiều hơn. | Mỗi bên đếm đúng thứ của nó. Bố mẹ thấy cả hai số ở một dòng. |
| Đếm số câu chủ đề | Ghi vào danh mục: `window.ONTAP_SEED_TOPICS` cuối `data/banks/index.js` (chi tiết ở UX23a). `tests/ghep-de.js` ghi, `tests/kiem-tra-de.js` kiểm. | Muốn đếm lúc xem thì lớp 9 cuối kì I phải tải 2,3 MB. Danh mục đã nằm trong đệm, nên vẽ được cả khi mất mạng. Hôm nay biết ngay chủ đề “Viết” không có câu chấm tự động. Danh mục nặng thêm khoảng 60 KB (nay 334 KB). |
| Màn dùng chung | “Bài ôn của <tên>” (bố mẹ) có cùng hai bên: không có nút vàng, chạm là xem thử (màn mở đề). Chi tiết kì thi mở từ Lịch thi của học sinh: dòng tiến độ và một nút `#evPractice` “Ôn cho kì này” tới `#/practice?ki=<mã kì thi>`. Bố mẹ, quản trị xem chi tiết kì thi thì giữ danh sách đề như nay. | Chi tiết kì thi nằm trong thẻ lịch, đã có nút “Thêm vào lịch điện thoại”. Thêm hai bên ở đó là quá ba hành động. |
| Kì chỉ có đề thi thử | Bên Ôn theo chủ đề lấy chủ đề có trong các đề của kì (cột thứ ba của danh mục). Môn không có câu chấm tự động (Toán 9 thi vào 10) không có dòng; cuối nhóm ghi “Toán chỉ có ở Làm đề như thi.”. Hôm nay: xa thi thì gợi ý chủ đề của kì đó, gần thi thì như UX22 (“Mở đề thi thử”). | An, Linh ôn chủ đề yếu từ tháng 3, đến tháng 5 làm đề thi thử. |
| Tách phiên | UX23a trước 3/12/2026, UX23b trước 6/12/2026 | Mỗi phiên sửa nhiều bước kiểm thử cũ. Sau UX23a, Hôm nay vẫn gợi ý đề như UX22 (tên “Toán · Đề 2”). Như vậy vẫn đúng, chỉ chưa gợi ý chủ đề. |

**Đề xuất · UX23a (tab Bài ôn, danh mục chủ đề, tên đề, lượt dừng giữa chừng, lịch sử câu)**

*Danh mục chủ đề* (`data/banks/index.js`, `tests/ghep-de.js`, `tests/kiem-tra-de.js`):
- Cuối file, sau `ONTAP_SEED_BANKS`, có thêm khối do công cụ ghi:
  ```
  window.ONTAP_SEED_TOPICS = { "4-toan.js": [["Số có nhiều chữ số", 31, "gk1 ck1"], …], … };
  ```
  Đầu khối có lời chú thích “do tests/ghep-de.js ghi, không sửa tay”.
- Mỗi file câu hỏi là một danh sách chủ đề theo thứ tự gặp (đề trong danh mục, câu trong đề). Mỗi mục có ba phần:
  - chữ `topic`, đã gộp khoảng trắng như `topicKey`;
  - số câu chấm tự động không trùng (`Quiz.key`) mà `Quiz.topicBank` rút được (đề ngẫu nhiên chỉ góp câu riêng);
  - mã các kì có câu của chủ đề (`gk1`, `ck1`, `gk2`, `ck2`, `vao10`, `tn`, lấy từ mã đề).
- Chủ đề toàn câu tự luận (Viết) không có trong danh sách.
- Khối nặng khoảng 60 KB (đo bằng bản thử, 56 file, 1 252 chủ đề).
- `tests/ghep-de.js` ghi lại khối mỗi lần ghép. Lệnh `node tests/ghep-de.js --chu-de` chỉ ghi lại khối.
- `tests/kiem-tra-de.js` báo lỗi khi khối khác với số đếm lại (như `Quiz.topicBank`), và khi một chủ đề trong `pool.matrix` không có trong danh sách của file đó mà có câu chấm tự động.
- `sw.js` không đổi (`data/banks/index.js` đã có trong `FILES`).

*Chủ đề của một kì* (`topicsOf(e, grade)` trong js/app.js):
- Kết quả là mỗi môn một mục `{ subject, file, code, list: [{ t, n, ref, href }] }`. Môn theo thứ tự của `examItems` (ô “Môn thi” của kì, rồi lịch thi của khối).
- Môn có đề ngẫu nhiên trong kì: chủ đề theo thứ tự `pool.matrix`, chỉ những chủ đề có trong danh mục.
- Môn không có đề ngẫu nhiên: chủ đề trong danh mục của file có mã kì của kì đó, theo thứ tự trong danh mục.
- `n` = min(`Quiz.TOPIC_N`, số câu). `ref` = `topicRef`. `href` = `topicHref`.

*Trạng thái một chủ đề* (`topicState(results, ref)`):
- `full`: kết quả gần nhất có `refId` = `ref` mà `mode` không phải `"part"` và không phải `"self"`.
- `part`: kết quả gần nhất có `mode: "part"`, chỉ khi nó mới hơn `full`.
- Đã ôn = có `full`, lúc nào trong năm học cũng được. Chủ đề có ở hai kì thì tính cho cả hai, vì cùng `refId`.
- Kết quả “Ôn chủ đề” lưu trước UX23 không phân biệt được lượt dừng giữa chừng, nên tính là đã ôn.

*Lượt dừng giữa chừng* (`quizScreen`, chỉ lượt “Ôn chủ đề”):
- Lượt ôn luyện kết thúc khi `res.t` nhỏ hơn số câu của lượt: `onFinish` lưu `mode: "part"`. Cột `mode` của máy chủ nhận chuỗi tới 20 kí tự, nên không đổi bảng, SQL.
- Lượt dừng vẫn tính vào số bài hôm nay, chuỗi ngày, điểm (như nay). Nó không tính là đã ôn chủ đề.
- `Quiz.TXT`: thêm `appPrevMode.part` “dừng giữa chừng” / “stopped early”. Dòng bài ở tab Kết quả, báo cáo tuần ghi “ · dừng giữa chừng”.
- Phiên UX16 dùng lại cách đánh dấu này cho đề cố định.

*Tab Bài ôn* (`renderPractice`, `practiceGroups`, `practiceList`; khung S1, S2):
- Dưới “Bài ôn lớp 4” là nhóm nút bật `div.tabs#pMode` (`role="group"`, `aria-label` “Cách ôn”), dùng lớp `.tabs` có sẵn:
  - `button[data-cach="chu-de"]` “Ôn theo chủ đề”, mặc định;
  - `button[data-cach="thi"]` “Làm đề như thi”;
  - `aria-pressed` theo bên đang chọn.
- Dưới nhóm nút là dòng `p.muted#pModeTxt` theo bên (chữ ở bảng trên).
- Bên đang chọn:
  - `?cach=chu-de` hoặc `?cach=thi` mở sẵn một bên;
  - không có thì lấy lựa chọn gần nhất ở localStorage khóa `ontap_cach_v1` (`{ <mã học sinh>: "chu-de" | "thi" }`, bọc try/catch);
  - chưa có thì “chu-de”.
- Đổi bên thì vẽ lại `#allPractice`, giữ nhóm kì thi đang mở. Không đổi hash.
- `?ki=<mã kì thi>` vẫn mở sẵn và cuộn tới nhóm đó.
- **Bên Ôn theo chủ đề:**
  - Nhóm theo kì (`details.grp`) như nay, kì gần nhất mở sẵn (sau 9aa: kì thường, IOE cuối, “Tự chọn”).
  - Dòng tóm tắt: “28/12 – 8/1/2027 · 70 chủ đề”, rồi `progBox`: “Đã ôn **3/70** chủ đề · đúng 77%” (tỉ lệ câu đúng của lượt làm hết gần nhất của mỗi chủ đề đã ôn).
  - Trong `.list`:
    - dòng bài ôn dạng trang thường như nay;
    - mỗi môn một `details.tsub` (lớp mới). `summary` có tên môn đậm và dòng nhỏ “13 chủ đề” hoặc “Đã ôn 1/13 chủ đề”, cao ≥ 52px, chữ V xoay như `.grp>summary`. Chỉ môn có chủ đề gợi ý mở sẵn;
    - mỗi chủ đề một `a.item.trow` (lớp mới; lề trái 28px, cao ≥ 56px). Học sinh: tới `href + "?cach=on-luyen"`. Bố mẹ: tới `href` (màn mở đề, xem thử). Có `aria-label` “Làm tròn số, 10 câu, lần trước dừng ở câu 4, nên ôn trước”;
    - dòng nhỏ của chủ đề: có `full` thì “Đã ôn · đúng 9/10” (theo `full`, kể cả khi có lượt dừng mới hơn); chỉ có `part` thì “10 câu · lần trước dừng ở câu 4” (4 là số câu đã làm, `part.t`); chưa có gì thì “10 câu”;
    - bên phải dòng chủ đề: `span.chev` “›” (`muted`); đã ôn thì `span.done-ic` ✓; chủ đề gợi ý thì `span.btn.main.sm` “Ôn” (`aria-hidden`, cả dòng là link). Ô bên phải rộng 44px;
    - dòng bài ôn IOE cuối nhóm như 9aa.
  - Kì chỉ có đề thi thử, môn không có chủ đề: dòng `p.small.muted` cuối nhóm “Toán chỉ có ở Làm đề như thi.”.
  - Nhóm cuối “Chủ đề khác” (thu gọn): chủ đề của khối không thuộc kì nào đang hiện, theo môn, kèm bài ôn dạng trang không thuộc kì nào.
  - Một nút vàng: chủ đề gợi ý của Hôm nay (UX23b). Ở UX23a chưa có chủ đề gợi ý, nên bên này chưa có nút vàng.
- **Bên Làm đề như thi:**
  - Nhóm theo kì, chỉ có đề (không có bài ôn dạng trang, IOE).
  - Tóm tắt: “28/12 – 8/1/2027 · 13 đề”, rồi “Đã làm **1/13** đề · đúng 80%” (`progressOf` như nay, chỉ đề cố định).
  - Dòng môn: “Mỗi đề 25 câu, 40 phút”, đã làm “Đã làm 1/3 đề · mỗi đề 25 câu, 40 phút”. Các đề khác số câu, số phút thì ghi “3 đề”. Đề thi thử như UX22 (“Mỗi đề 120 phút”).
  - Nút theo `bankOrder`: “Đề 1”, “Đề 2”, “Đề 3”, rồi “Đề trộn” (`.rnd`) cuối hàng. Đề đã làm là `btn sm done` có ✓, như nay.
  - Học sinh chạm đề có số phút, không phải đề thi thử: tới `#/quiz/<mã>?cach=thi` (vào thẳng lượt làm như thi, UX22). Đề thi thử, đề không có số phút, bố mẹ xem thử: tới `#/quiz/<mã>` (màn mở đề).
  - Nhóm cuối “Đề khác”: đề của kì đã qua, đề chưa gắn kì, như “Bài ôn khác” nay, nút ghi kèm tên kì (“Giữa kì I · Đề 1”).
  - Nút vàng: bài chính của Hôm nay khi bài đó là đề.
- Ở 360px: hai nút của `#pMode` một hàng, mỗi nút ≥ 44px; dòng chủ đề dài (“Đường thẳng vuông góc, song song”) xuống dòng trong ô, không đè ô bên phải.

*Tên hiển thị* (`Quiz.title`, `bankLabels`, `TXT`; dữ liệu không đổi):
- Kì kiểm tra định kì:
  - “· Đề N” hiện là “· Đề N” (bỏ “Bài ôn N” của UX22);
  - “· Đề ngẫu nhiên” hiện là “· Đề trộn”;
  - tiếng Anh: “Test N”, “Mixed test”.
- Đề thi thử, “Ôn chủ đề”, tên tự đặt giữ như nay. “Đề trộn” và “Đề N” không tách dòng (`nb()`).
- `TXT.appRandom`: “Đề trộn” / “Mixed test”.
- `TXT.appPoolIntro`: “Mỗi lần một đề khác: 25 câu rút từ 100 câu của các đề, câu bạn chưa gặp đứng trước” / “A new test every time: 25 questions from the 100 in the tests, ones you haven't seen first”.
- Ô tìm đề (`bankKeys`) ghi tên trong danh mục và tên hiển thị: “toan de tron”, “toan de ngau nhien” đều ra.
- Huy hiệu vẫn tên “Hết bài ôn”. Tab vẫn tên “Bài ôn”.

*Vào thẳng câu 1 của một chủ đề* (`route`, `renderTopic(u, g, code, enc, cach)`):
- `#/chu-de/<khối>/<mã môn>/<chủ đề>?cach=on-luyen` vẽ màn mở đề rồi bắt đầu ngay lượt ôn luyện, như `?cach=` của UX22.
- Ngay sau đó `history.replaceState` về địa chỉ không có `?cach`. Tải lại trang thì là màn mở đề.
- Chủ đề chưa tải câu hỏi: màn tải đề, tải xong thì bắt đầu.

*Lịch sử câu (X68)* (`poolHist`, `PoolHist`):
- `poolHist(u, b)` cộng thêm `PoolHist` của mọi đề “Ôn chủ đề” cùng khối, môn (mã bắt đầu bằng `chu-de:<khối>:<mã môn>:`), theo `Quiz.key`. Cách này như `topicHist` đọc `PoolHist` của đề ngẫu nhiên.
- `PoolHist` thêm hàm liệt kê mã đề có lịch sử của một học sinh theo tiền tố (`PoolHist.ids(uid, prefix)`).
- Nhờ vậy Đề trộn hỏi trước câu con chưa gặp khi ôn chủ đề.

*Chi tiết kì thi* (`openEvent`):
- Học sinh: thay danh sách bài ôn bằng dòng tiến độ “Đã ôn 3/70 chủ đề · làm 1/13 đề” (`progBoth`, dùng chung với UX23b) và nút `a.btn.sm#evPractice` “Ôn cho kì này” tới `#/practice?ki=<mã kì thi>`.
- Bố mẹ, quản trị: danh sách đề như nay, tên mới.
- Nút “Thêm vào lịch điện thoại” giữ nguyên.

*“Bài ôn của <tên>”* (`renderChildPractice`): cùng `#pMode` và hai bên, không nút vàng, chạm là xem thử. Lựa chọn bên của bố mẹ nhớ theo mã của con xem.

**Đề xuất · UX23b (Hôm nay, huy hiệu, thẻ kì thi, báo cáo tuần)**

*Bài chính* (`todayPick(s, results)` → `{ ev, main }`; `main.kind` thêm `"topic"`):
- Kì: `practiceEvent(s)` như nay (sau 9aa không có kì IOE).
- **Gần thi** (`near`: kì đang diễn ra, hoặc còn ≤ 14 ngày):
  - bài chính là đề (`kind: "bank"`), chọn như ở bảng trên;
  - kì chỉ có đề thi thử thì như UX22 (`kind: "mock"`).
- **Không gần thi:** bài chính là chủ đề (`kind: "topic"`), chọn như ở bảng trên.
- Kì không có chủ đề nào (khối chỉ có đề tự soạn): như UX22.
- Bài ôn dạng trang không lên thẻ, trừ khi kì chỉ có bài ôn dạng trang.

*Thẻ “Hôm nay ôn gì?”* (`renderToday`, `goModes`; khung S3, S4; một chính, một phụ, một thứ ba):
- **Chủ đề:**
  - `h1`: “<môn> · <chủ đề>”, ví dụ “Toán · Làm tròn số”.
  - `p`: “<kì thi> còn N ngày.” (đang diễn ra: “<kì thi> đang diễn ra.”), rồi một lí do:
    - dừng giữa chừng: “Lần trước bạn dừng ở câu 4. Ôn lại 10 câu, xem đáp án sau mỗi câu.”;
    - chưa ôn: “10 câu, bạn chưa ôn chủ đề này.”;
    - đúng dưới 80%: “Lần trước bạn đúng 6/10, ôn lại để chắc hơn.”;
    - lâu nhất: “Bạn ôn chủ đề này lâu nhất rồi, ôn lại để nhớ lâu.”.
  - Trong `div.go-modes` (`aria-label` “Bắt đầu ôn”):
    - nút chính `a.btn.main.go#todayTopic`: biểu tượng sách, “Ôn 10 câu” (chủ đề ít câu: “Ôn 5 câu”), dòng nhỏ “Xem đáp án sau mỗi câu”; tới `href + "?cach=on-luyen"`;
    - link thứ ba `a.linkbtn#todayOther` “Chọn chủ đề khác →” tới `#/practice?cach=chu-de`. Trong thẻ xanh, link màu `on-acc`.
- **Gần thi, đề:**
  - `h1`: “Toán · Đề trộn” (đề cố định: “Toán · Đề 2”).
  - `p`: “<kì thi> còn 12 ngày. Gần thi rồi: làm một đề như thi, 25 câu, 40 phút. Câu bạn chưa gặp được hỏi trước.” Đề cố định thì bỏ câu cuối.
  - Nút chính `a.btn.main.go#todayExam`: đồng hồ, “Làm như thi · 40 phút”, dòng nhỏ “Tính giờ, chấm điểm khi nộp bài”; tới `?cach=thi`.
  - Nút phụ `a.btn.ghost.go#todayTopic`: sách, “Ôn chủ đề”, dòng nhỏ “<môn> · <chủ đề>”; tới chủ đề gợi ý (như không gần thi).
- **Đã ôn hôm nay** (`.hero.done`; khung S5):
  - `.done-tip`: “Làm thêm: Toán · Làm tròn số (lần trước dừng ở câu 4).”. Ghi chú khác: “bạn chưa ôn”, “lần trước đúng 6/10”, “ôn lâu nhất rồi”.
  - `#todayTopic` là nút phụ (`btn ghost go`), “Ôn 10 câu”.
  - `#todayOther` là link.
  - Gần thi: “Làm thêm: Toán · Đề trộn (gần thi).”; `#todayExam` là nút phụ, `#todayTopic` là link “Ôn chủ đề: Toán · Làm tròn số →”.
- Bỏ `#todayPractice` (Ôn luyện một đề) ở Hôm nay. Ôn luyện một đề vẫn có ở màn mở đề.

*Tab Bài ôn:* nút vàng là bài chính. Chủ đề gợi ý có `span.btn.main.sm` “Ôn” ở bên Ôn theo chủ đề; đề gợi ý là nút vàng ở bên Làm đề như thi. Nhóm môn chứa chủ đề gợi ý mở sẵn.

*Tiến độ, huy hiệu* (`progressOf` giữ cho đề; thêm `topicProgress(e, s, results)` → `{ done, total, p }`, `progBoth`):
- Thẻ kì thi (`.ready`, Lịch thi của con, báo cáo tuần), chi tiết kì thi: “Đã ôn 3/70 chủ đề · làm 1/13 đề”. Bên nào là 0 thì bỏ bên đó. Cả hai là 0 thì không có dòng. Ôn hết hoặc làm hết thì `.good`.
- Huy hiệu `exam:<mã kì thi>` (`badges`): đạt khi ôn hết chủ đề của kì hoặc làm hết đề của kì. Con đã có huy hiệu vẫn giữ (`ontap_badges_v1` như nay). Tên “Hết bài ôn · <kì>”.
- Mục tiêu ở `badgePanel`:
  - tên “Hết bài ôn · <kì>”;
  - bỏ số bên phải, thay bằng dòng nhỏ `span.small.muted.bdg-sub` “Ôn 3/70 chủ đề hoặc làm 1/13 đề”;
  - thanh theo phần lớn hơn của hai tỉ lệ.
- `#badgeHint`: “Ôn hết chủ đề hoặc làm hết đề của kì này là có “Hết bài ôn”.”.
- Kì chỉ có đề thi thử, không có chủ đề: như nay (“2/16 đề”).

*Báo cáo tuần, tin nhắn, thẻ của con* (`weekTips`, `reportMsg`, `kidCard`):
- Gợi ý `k: "later"` “Bài ôn chưa làm: …” đổi thành “Chủ đề chưa ôn của <kì>: Toán · Làm tròn số; Tiếng Anh · Unit 1 · My Friends; Tiếng Việt · Đọc hiểu và 64 chủ đề khác.”:
  - tối đa 3 tên theo thứ tự gợi ý của Hôm nay, ngăn bằng “; ”;
  - tin nhắn dùng cùng câu, cắt theo `MSG_MAX`.
- Kết quả Ôn chủ đề đã có trong báo cáo: giữ nguyên, lượt dừng ghi “ · dừng giữa chừng”.
- Thẻ của con: “chưa ôn <môn>” tính như nay (đã tính lượt Ôn chủ đề).

**Persona:**
- Bin: mỗi tối Hôm nay gợi ý một chủ đề 10 câu (khoảng 5 phút), xoay qua các môn. Tuần học “Danh từ” trên lớp thì chọn được đúng “Danh từ” ở tab Bài ôn. Mẹ thấy “Đã ôn 3/70 chủ đề” và “Chủ đề chưa ôn: …” trong báo cáo tuần.
- An, Linh: ôn chủ đề yếu trong tuần; hai tuần trước kì thi, Hôm nay chuyển sang một đề trộn làm như thi mỗi ngày, mỗi môn một lần.
- Bố mẹ: tiến độ đúng với việc con làm. Lượt dừng giữa chừng không được tính là đã ôn.

**Xong khi (UX23a):**
- `node tests/kiem-tra-de.js` in `DE OK`:
  - khối `ONTAP_SEED_TOPICS` khớp số đếm lại;
  - tự thử với một khối cố ý sai số câu (phải báo lỗi).
- `node tests/ghep-de.js --chu-de` không đổi file.
- Bước mới của `tests/e2e.js` (“practice tab: by topic or exam-style tests (UX23a)”), 360 × 740 sáng và tối:
  - **Dữ liệu:** Bin lớp 4 ngày 8/12/2026 19:30, kết quả như ở phần Đo. Lượt “Làm tròn số” lưu `mode: "part"`, `t` 4.
  - **Bên Ôn theo chủ đề:**
    - `#pMode` có hai nút, “Ôn theo chủ đề” đang bật;
    - nhóm cuối kì I mở, ghi “70 chủ đề” và “Đã ôn 3/70 chủ đề”;
    - môn Toán có 13 dòng theo thứ tự `pool.matrix`;
    - “Làm tròn số” ghi “10 câu · lần trước dừng ở câu 4”, không có ✓;
    - “Số có nhiều chữ số” có ✓ và “Đã ôn · đúng 9/10”;
    - “Tính chất phép cộng” ghi “5 câu”;
    - Tiếng Việt không có dòng “Viết”.
  - **Chạm “Danh từ”:** “Câu 1/10” hiện ngay; địa chỉ là `#/chu-de/4/tv/<chủ đề>`, không có `?cach`; tải lại trang thì là màn mở đề.
  - **Làm 3 câu rồi “← Thoát”, Dừng:** kết quả có `mode: "part"`; dòng “Danh từ” vẫn ✓ (lượt cũ làm hết), ghi “Đã ôn · đúng 8/10”.
  - **Bên Làm đề như thi:**
    - nút “Đề 1” có ✓, rồi “Đề 2”, “Đề 3”, “Đề trộn” (cuối hàng), không có chữ “Bài ôn 1”, “Ôn tổng hợp”;
    - nhóm ghi “13 đề”, “Đã làm 1/13 đề”;
    - chạm “Đề 2” thì “Còn 40:00” hiện ngay.
  - **Nhớ bên:** tải lại `#/practice` vẫn là bên Làm đề như thi; `#/practice?cach=chu-de` mở bên chủ đề.
  - **Đề trộn (X68):** ôn hết 10 câu “Danh từ” rồi mở “Tiếng Việt 4 · Cuối kì I · Đề trộn”. Nếu kho còn câu “Danh từ” chưa gặp thì câu “Danh từ” rút được không có câu nào trong 10 câu vừa ôn (`Quiz.key`).
  - **Chi tiết kì thi** mở từ Lịch thi của Bin có `#evPractice` và dòng “Đã ôn … chủ đề · làm … đề”.
  - **“Bài ôn của Bin”** (Mẹ Bin xem) có `#pMode`, không có `.btn.main`, link chủ đề không có `?cach`.
  - **An ngày 20/5/2027** (thi vào 10): bên chủ đề có Ngữ văn, có dòng “Toán chỉ có ở Làm đề như thi.”.
  - `audit` mọi màn của bước.
  - Ảnh ở `tests/screenshots/ux23a/`, bản ghép `<tên>.jpg`, chép sang `docs/hinh-ux23/`.
- Sửa các bước cũ đọc tab Bài ôn, tên đề:
  - UX7, UX7b: thứ tự đề, tìm “toan de 2”;
  - UX9: nút đề đã làm, dòng môn, nhóm kì thi;
  - UX15: thứ tự nhóm;
  - UX22: tab Bài ôn, “Bài ôn 1”, “Ôn tổng hợp”;
  - K3: nút `.rnd` “Đề trộn”;
  - TA2: “Test N”, “Mixed test”;
  - UX14: dòng chủ đề, lượt dừng;
  - L54: nhóm IOE ở bên chủ đề.
- `tests/supabase/cloud-e2e.js` in OK. Sửa các kiểm tra “UX1”, “L18”, “K3”, “TA2”, “UX7b (X34)” đọc tên, thứ tự.

**Xong khi (UX23b):**
- Bước mới của `tests/e2e.js` (“today: a topic, an exam-style test near the exam (UX23b)”), 360 × 740 sáng và tối, dữ liệu như UX23a:
  - **Bin 8/12 19:30:**
    - `#today h1` là “Toán · Làm tròn số”;
    - có `#todayTopic` (`.btn.main`) và `#todayOther` (`.linkbtn`), đúng 2 hành động, không có `#todayPractice`;
    - chạm `#todayTopic` thì “Câu 1/10”;
    - tab Bài ôn: dòng “Làm tròn số” có `.btn.main` “Ôn”, nhóm Toán mở sẵn, đúng 1 `.btn.main`.
  - **Bin làm xong một chủ đề:** thẻ `.hero.done`, `.done-tip` có “Làm thêm:”, `#todayTopic` không phải `.btn.main`.
  - **Bin 16/12:**
    - `#today h1` là “Toán · Đề trộn”;
    - `#todayExam` là `.btn.main`, `#todayTopic` là nút phụ;
    - chạm `#todayExam` thì “Còn 40:00”.
  - **An, Linh 8/12:** bài chính là đề trộn của môn chưa làm như thi trong 14 ngày (Linh: Ngữ văn).
  - **An 20/5/2027:** một nút “Mở đề thi thử”.
  - **Huy hiệu:**
    - dòng `.bdg-sub` “Ôn 3/70 chủ đề hoặc làm 1/13 đề”;
    - ghi kết quả làm hết cho mọi chủ đề của kì thì có huy hiệu “Hết bài ôn · Kiểm tra cuối học kì I”, kể cả khi chưa làm đề nào.
  - **Lịch thi:** thẻ kì thi `.ready` ghi “Đã ôn 3/70 chủ đề · làm 1/13 đề”.
  - **Báo cáo tuần** của Mẹ Bin và `#rpMsgText` có “Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · Làm tròn số”.
  - `audit` mọi màn của bước.
  - Ảnh `tests/screenshots/ux23b/`, chép sang `docs/hinh-ux23/`.
- Sửa các bước cũ đọc thẻ Hôm nay, bài chính, huy hiệu, gợi ý tuần: UX1, UX9, UX10, UX14, UX15, UX22, L47, L54, UX8 (gợi ý trong tin nhắn).
- `tests/supabase/cloud-e2e.js` in OK.

### Phiên UX23c · Lịch thi đếm chủ đề và đề; chi tiết kì thi một nút phụ (X69, X70; kiểm thử thiết kế 8/12/2026)

Hai chỗ tìm ra khi kiểm thử thiết kế UX23 (mục 6). Đặc tả UX23 không nhắc hai chỗ này, nên code làm đúng đặc tả. Cỡ nhỏ: một dòng chữ trên thẻ, một lớp của nút. Không vẽ khung mới: ảnh hiện tại ở mục 6, chữ mong đợi ghi dưới đây.

**X69. Thẻ kì thi gọi một số bằng hai tên (Thấp; Bin, Mẹ Hạnh).**
- Thẻ cuối kì I lớp 4 ở Lịch thi có tag “13 bài ôn” (`countTxt`: bài ôn dạng trang cộng đề cố định), ngay trên dòng “Đã ôn 3/70 chủ đề · làm 1/13 đề”. Cùng số 13, hai cách gọi.
- Tab Bài ôn ghi “70 chủ đề” (bên chủ đề) và “13 đề” (bên đề). Kì chưa làm gì chỉ có tag: giữa kì II ghi “4 bài ôn”, tab ghi “23 chủ đề”, “4 đề”.

**X70. Chi tiết kì thi có hai nút phụ (Thấp; Bin).**
- Chi tiết kì thi của học sinh có “Thêm vào lịch điện thoại” (nút nền nhạt, cả hàng) và `#evPractice` “Ôn cho kì này” (nút nền nhạt nhỏ, UX23a). Quy tắc chỉ cho một nút phụ.
- Nút lịch to hơn nút ôn, nên Bin thấy việc thêm lịch trước việc ôn.

**Đề xuất:**
- Thẻ kì thi (`eventRow`, khi biết khối): tag đếm như nhóm ở tab Bài ôn, nối bằng “ · ”:
  - kì có chủ đề: “70 chủ đề · 13 đề”; có bài ôn dạng trang thì thêm “1 bài ôn · ” ở đầu;
  - kì không có chủ đề: “13 đề”; kì chỉ có đề thi thử: “16 đề thi thử”, có chủ đề thì “5 chủ đề · 16 đề thi thử”;
  - kì IOE (“1 bài ôn”), “N bài ôn tự chọn”: như nay;
  - đếm chủ đề bằng hàm của tab Bài ôn (`topicsOf`), để hai chỗ luôn cùng số.
- Không biết khối (danh sách kì thi ở trang quản trị): giữ “N bài ôn”.
- Chi tiết kì thi của học sinh (`openEvent`): `#evPractice` thành link thứ ba `a.linkbtn` “Ôn cho kì này →”, ngay dưới dòng `#evProg`. “Thêm vào lịch điện thoại” giữ là nút phụ. Bố mẹ, quản trị không đổi.

**Persona:**
- Bin: một số một tên ở Lịch thi và tab Bài ôn; mở chi tiết kì thi thấy link ôn ngay dưới tiến độ.
- Mẹ Hạnh: thẻ kì thi ở lịch của mẹ cùng chữ với tab Bài ôn của con.

**Xong khi:**
- Bước mới của `tests/e2e.js` (“calendar: topics and tests on exam cards (UX23c)”), 360 × 740 sáng và tối, dữ liệu như bước UX23a (Bin lớp 4 ngày 8/12/2026 19:30):
  - thẻ cuối kì I có tag “70 chủ đề · 13 đề”, trên thẻ không còn chữ “bài ôn”; thẻ giữa kì II “23 chủ đề · 4 đề”; thẻ IOE cấp xã/phường “1 bài ôn”;
  - An ngày 20/5/2027: thẻ thi vào 10 “5 chủ đề · 16 đề thi thử”;
  - chi tiết kì cuối kì I: `#evPractice` là `a.linkbtn`, chữ “Ôn cho kì này →”, tới `#/practice?ki=ck1-l4`; trong hộp chi tiết chỉ một nút nền nhạt;
  - `audit` các màn của bước.
- Sửa các bước cũ đọc tag “… bài ôn” của thẻ kì thi. `tests/supabase/cloud-e2e.js` in OK.

### Phiên UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ (X54, X55)

Sửa `js/app.js`, `js/quiz.js`, `css/app.css`; cả hai bản; không đổi dữ liệu.

**Rà lại ngày 27/11/2026 (PD).**
- Sau UX22, UX23 học sinh vào thẳng câu 1 khi chọn bài ở Hôm nay và tab Bài ôn. Màn mở đề còn là cửa vào chính của:
  - đề thi thử (Hôm nay “Mở đề thi thử”, tab Bài ôn bên Làm đề như thi);
  - lượt dở (UX16);
  - bố mẹ xem thử.
- Vì vậy X54 nặng nhất đúng ở đề thi thử lớp 9, 12 như đã đo. Đề xuất giữ nguyên, thêm chữ cho dòng tóm tắt (ở dưới).
- Đề ngẫu nhiên (“Đề trộn” sau UX23a) và đề “Ôn chủ đề” giữ dòng giới thiệu của chúng (`appPoolIntro`, `appTopicIntro`).
- Khung T1–T3 ở [section UX17](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-157) của trang Master 4.x: T1 là màn mở đề “Vật lí 12 · Thi thử tốt nghiệp · Đề 2”, T2 là `#qNote` đang mở, T3 là nhãn trên một câu trắc nghiệm của “Toán 9 · Giữa kì II · Đề 1”: “Toán · Hàm số y = ax² (a ≠ 0)”. Khung có cả bản sáng và tối.

![Màn mở đề thi thử: trước và sau](hinh-ux-4x/ux17-mo-de.jpg)

![Nhãn trên câu: trước và sau](hinh-ux-4x/ux17-nhan.jpg)

**X54. Lời dặn dài của đề đẩy hai thẻ cách làm xuống dưới màn đầu (Vừa; Linh, An, con lớp 5).**
- Đo: Linh mở “Vật lí 12 · Thi thử tốt nghiệp · Đề 2”: khối giới thiệu có 288 chữ, cả màn đầu là chữ, cuộn 1,9 màn mới tới “Làm như thi · 50 phút”. An mở đề thi thử Toán vào 10: 152 chữ. Bin mở đề lớp 4: 33 chữ, cả màn vừa một màn. Lời dặn dài lên theo khối (mục 3); lớp 5 đã dài gấp đôi lớp 4.
- Vì sao: `.hero p` của màn mở đề (`quizScreen`, js/app.js) ghép số câu, cách chấm và cả `b.note`.
- Đề xuất:
  - `.hero p` chỉ giữ một dòng do app dựng, ngăn bằng “ · ”: số câu, số phút (`b.minutes`), cách chấm. Ví dụ “28 câu · 50 phút · chấm thang 10 điểm như đề thật.” hay “25 câu · 40 phút · có lời giải từng câu.”. Câu “(15 câu tự luận tự chấm)” giữ như nay.
    - Chữ mới ở hai cột `TXT`: `appMin(m)` (“50 phút” / “50 minutes”), `appSol` (“có lời giải từng câu” / “worked solutions for every question”), `appScoredLine(m)` (“chấm thang 10 điểm như đề thật” / “marked out of 10 like the real exam”).
    - `appScored` (câu dài cũ) không dùng nữa.
  - `b.note` dài hơn 40 chữ chuyển vào `details.panel.note-more#qNote` ngay sau `.modes`:
    - `summary` cao ≥ 44px, gồm dòng đậm “Lời dặn của đề” và dòng nhỏ “Cấu trúc, phạm vi, cách chấm”;
    - mở ra là cả đoạn lời dặn;
    - lời dặn từ 40 chữ trở xuống vẫn ở `.hero p`, như đa số đề lớp 4.
  - Chữ ở hai cột `TXT`: `appNoteHead` (“Lời dặn của đề” / “Test notes”), `appNoteSub` (“Cấu trúc, phạm vi, cách chấm” / “Structure, scope, marking”).
- Xong khi:
  - Bước mới của `tests/e2e.js`, ở 360 × 740 sáng và tối, học sinh chưa làm đề. Mở màn mở đề của các đề sau: đề có lời dặn dài nhất của mỗi khối có đề, mọi đề tính điểm, một đề Tiếng Anh. Với mỗi đề: `#qPractice` (và `#qExam` nếu có) nằm trọn trong màn đầu; `#qNote` có `summary` cao ≥ 44px; mở ra thì đúng chữ của `note`.
  - Đề lớp 4 có lời dặn ngắn vẫn hiện lời dặn trong `.hero`. Đề Tiếng Anh không có chữ cái tiếng Việt.
  - `audit` không báo gì.

**X55. Nhãn trên câu viết hoa làm sai kí hiệu toán, khó đọc với con nhỏ (Vừa; mọi cấp).**
- Đo: `.label` có `text-transform: uppercase` (css/app.css). Nhãn “môn · chủ đề · cách làm” trên câu (js/quiz.js) thành “TOÁN · HÀM SỐ Y = AX² (A ≠ 0) · TỰ LUẬN · TỰ CHẤM”.
  - Đã có 40 câu lớp 9 bị như vậy. Lớp 10, 11 sẽ có nhiều chủ đề có kí hiệu (hàm số, lôgarit…).
  - Nhãn đầu màn kết quả cũng viết hoa tên đề: “TOÁN 9 · THI THỬ VÀO 10 · ĐỀ 1 · LÀM NHƯ THI”.
  - Chữ hoa có dấu khó đọc hơn với con lớp 4.
- Đề xuất:
  - Nhãn có chữ lấy từ dữ liệu dùng lớp mới `.label.as-is` (`text-transform:none; letter-spacing:0`), giữ cỡ, màu, độ đậm. Chữ lấy từ dữ liệu là tên đề, môn, chủ đề, tên phần.
  - Áp cho hai chỗ: nhãn trên câu (dòng có `subj`, `q.topic`, `INSTR` trong `Quiz.run`) và nhãn đầu màn kết quả (tên đề · cách làm).
  - Nhãn cố định của giao diện vẫn viết hoa như nay: “BẢNG CÂU”, “THEO PHẦN”, “HÔM NAY ÔN GÌ?”.
- Xong khi:
  - `tests/e2e.js` mở một câu chủ đề “Hàm số y = ax² (a ≠ 0)” (lớp 9) và một câu đề lớp 4. Nhãn đọc bằng `innerText` (có tính `text-transform`) đúng chữ thường của dữ liệu.
  - Nhãn đầu màn kết quả đúng tên đề.
  - Bước TA2 vẫn qua.

### Phiên UX16 · Làm dở, làm tiếp; lời khen đúng việc (X52, X61; X53 gộp vào UX22)

Sửa `js/app.js`, `js/quiz.js`, `css/app.css`; cả hai bản. Không đổi bảng, SQL. Làm sau UX23b, UX17.

**Rà lại ngày 27/11/2026 (PD, theo yêu cầu của PO ở mục 3 của KE-HOACH).** Sau UX23, con ôn chủ đề 10 câu (ôn luyện) và làm đề như thi. Ôn luyện cả một đề 25 câu chỉ còn ở màn mở đề. Vì vậy:
- Lượt dừng giữa chừng: UX23a lưu `mode: "part"` cho lượt Ôn chủ đề. UX16 làm như vậy cho mọi lượt ôn luyện (đề cố định, Đề trộn, đề tự soạn).
- “Làm tiếp 20 câu” của một lượt ôn luyện đã bấm dừng (đề xuất ngày 11/11) bỏ. Chủ đề dừng giữa chừng thì ôn lại chủ đề đó: Hôm nay gợi ý trước (UX23b), câu đã làm xếp sau.
- “Làm tiếp” dùng cho lượt bị ngắt mà con không bấm dừng hay nộp: đóng app, tải lại trang, máy tắt, iPhone đóng app chạy nền. Hiện nay lượt đó mất hẳn (đo ở dưới). Nặng nhất là đề thi thử 90–120 phút của An, Linh.
- Ảnh `ux16-*.jpg` chụp ngày 11/11 theo đề xuất cũ. Bản đúng là khung U1–U5 ở [section UX16](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-188) của trang Master 4.x.

![Đề xuất ngày 11/11 (cũ): dừng ở câu 5/25, Hôm nay và màn mở đề](hinh-ux-4x/ux16-lam-tiep.jpg)

![Đề xuất ngày 11/11 (cũ): nút đề làm dở; lời giới thiệu theo đề](hinh-ux-4x/ux16-nut-de.jpg)

**X52. Dừng giữa chừng vẫn tính là đã làm; lượt bị ngắt thì mất (Cao; Bin, Mẹ Hạnh, An, Linh).**
- Tái hiện:
  - Bin ôn luyện “Toán 4 · Cuối kì I · Đề 2” từ màn mở đề, làm 5 câu, bấm “← Thoát” rồi “Dừng”. Kết quả lưu `t` = 5. Sau đó:
    - nút “Đề 2” có ✓;
    - tiến độ kì tính đề đó;
    - thẻ Hôm nay thành “Bạn đã ôn rồi. Giỏi lắm!” với “đúng 0/5 câu”.
  - Linh làm như thi “Toán 12 · Thi thử tốt nghiệp · Đề 1” (90 phút), trả lời 10 câu rồi tải lại trang (hoặc iPhone đóng app chạy nền). Mở lại thì ra màn mở đề: không có kết quả, không làm tiếp được, 10 câu đã làm mất hết.
- Vì sao:
  - `doneMap` (`progressOf`), `todayPick`, `practiceList` coi mọi kết quả là đã làm.
  - `Quiz.run` giữ lượt trong bộ nhớ của trang. `beforeunload` chỉ hỏi lại, không lưu gì.
- Đề xuất:
  - **Lượt dừng giữa chừng** (`quizScreen`, `onFinish`): lượt ôn luyện kết thúc khi `res.t` nhỏ hơn số câu của lượt thì lưu `mode: "part"`, như lượt Ôn chủ đề ở UX23a. Lượt làm như thi nộp bài như nay (câu trống tính sai) và không phải `part`.
    - Không tính là đã làm: nút ✓, tiến độ kì (`progressOf`, tiến độ chủ đề của UX23), huy hiệu “Hết bài ôn”, bài chính (`todayPick` coi như chưa làm).
    - Thẻ “Hôm nay đã ôn” (X40) chỉ hiện khi hôm nay có ít nhất một kết quả không phải `part`, không phải `self`.
    - Vẫn tính vào số bài, chuỗi ngày, điểm như nay. Tab Kết quả, báo cáo tuần ghi “ · dừng giữa chừng” (UX23a).
  - **Giữ lượt đang làm** (`Quiz.run`, `quizScreen`; localStorage khóa `ontap_resume_v1`):
    - Học sinh đang làm một lượt (ôn luyện hay làm như thi; đề có sẵn, đề tự soạn, chủ đề; không tính lượt “Ôn lại câu sai”) thì app lưu lượt đó trên máy, bọc try/catch:
      ```
      { <mã học sinh>: { <mã đề>: { mode, keys, order, ans, idx, used, at } } }
      ```
      `keys` là mã câu (`Quiz.key`) theo thứ tự của lượt; `order` là thứ tự phương án đã xáo; `ans` là câu trả lời đã ghi (cả câu đã Kiểm tra khi ôn luyện); `idx` là câu đang mở; `used` là số giây đã làm; `at` là lúc lưu.
    - `Quiz.run` nhận `opts.resume` (lượt đã lưu) và gọi `opts.onSave(state)` sau mỗi câu trả lời, mỗi 15 giây khi làm như thi, và khi trang ẩn (`visibilitychange`, `pagehide`).
    - Lượt kết thúc thì xóa mục của lượt: nộp bài, dừng, ra màn kết quả, thoát khi chưa làm câu nào, bắt đầu lại.
    - Đồng hồ chỉ chạy khi trang đang mở. Làm tiếp thì “Còn 27:00” bằng số phút của đề trừ `used`. Lí do: con ở nhà bị gọi đi ăn cơm thì không nên mất giờ; app không phải phòng thi.
    - Lượt dở giữ 7 ngày. Bỏ lượt dở, không lưu kết quả, khi quá 7 ngày, hoặc khi có câu trong `keys` không còn trong đề (phiên làm đề đã sửa câu).
    - Lượt dở chỉ có trên máy đang làm, cả ở bản đám mây.
  - **Màn mở đề có lượt dở** (khung U1, U2; Bin làm như thi “Toán 4 · Cuối kì I · Đề 3”, 40 phút, đã trả lời 6 câu):
    - Đầu nhóm `.modes` là thẻ `#qResume` (`.mode.main`, biểu tượng play): “Làm tiếp · còn 38 phút” (lượt ôn luyện: “Làm tiếp · còn 17 câu”), dòng nhỏ “Đã làm 6/25 câu. Câu trả lời lưu trên máy này.”.
    - `#qPractice`, `#qExam` vẫn có nhưng không còn là thẻ chính. Bấm một trong hai thì hỏi lại ngay dưới `.modes`: hộp `.confirm#qRestart` “Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ bị bỏ.”, nút `button.btn.danger#qRestartYes` “Bắt đầu lại”, nút `button.btn.ghost#qRestartNo` “Thôi” (như các hộp `.confirm` khác; khung U2).
    - `#qPrev` (thẻ “Lần trước”) giữ như nay.
    - Địa chỉ `?cach=tiep` vào thẳng câu đang dở. Đề đang có lượt dở thì `?cach=on-luyen`, `?cach=thi` không bắt đầu lượt mới mà vẽ màn mở đề có `#qResume`, để một chạm ở tab Bài ôn không làm mất lượt dở.
    - `.modes` là nhóm để chọn, nên chỉ thẻ được gợi ý (`#qResume`) là thẻ chính.
  - **Hôm nay** (khung U3; `todayPick`): lượt dở trong 7 ngày đứng trước mọi bài chính khác.
    - `h1` là tên ngắn của đề hoặc chủ đề (“Toán · Đề 3”, “Tiếng Việt · Danh từ”).
    - `p`: “Bạn đang làm dở: 6/25 câu, còn 38 phút.” (lượt ôn luyện: “Bạn đang làm dở: 3/10 câu.”).
    - Nút chính `#todayResume` (biểu tượng play) “Làm tiếp”, dòng nhỏ “còn 38 phút” hoặc “còn 7 câu”. Nút tới `#/quiz/<mã>?cach=tiep` (chủ đề: `#/chu-de/…?cach=tiep`).
    - Link thứ ba như UX23b: `#todayOther` “Chọn chủ đề khác →”.
  - **Tab Bài ôn** (khung U4):
    - Nút đề có lượt dở có `span.part-ic` “◐” (`aria-hidden`) trước chữ, và `aria-label` thêm “, đang làm dở 6 trên 25 câu”. Lượt dở là bài chính của Hôm nay (ở trên), nên nút đó là nút vàng `btn main sm`, như bài chính ở UX23b.
    - Dòng chủ đề có lượt dở ghi “Đang làm dở 3/10 câu”.
    - Chạm thì tới màn mở đề có `#qResume`.
  - **Chữ mới ở hai cột `TXT`:**
    - `appResume`: “Làm tiếp · còn 38 phút”, “Làm tiếp · còn 17 câu” / “Continue · 38 minutes left”, “Continue · 17 left”.
    - `appResumeNote`: “Đã làm 6/25 câu. Câu trả lời lưu trên máy này.” / “6 of 25 done. Your answers are saved on this device.”.
    - `appRestart`: “Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ bị bỏ.”, “Bắt đầu lại”, “Thôi” / “Start again from question 1? Your unfinished attempt (6 of 25) will be dropped.”, “Start again”, “Cancel”.
    - `appPrevMode.part`: “dừng giữa chừng” / “stopped early” (đã có từ UX23a).
- Xong khi:
  - Bước mới của `tests/e2e.js` (“unfinished attempts: stop, interrupt, continue (UX16)”), 360 × 740 sáng và tối, Bin ngày 8/12/2026 19:45:
    - **Dừng:** ôn luyện Toán 4 · Cuối kì I · Đề 2 từ màn mở đề, làm 5 câu, “← Thoát”, Dừng. Kết quả có `mode: "part"`; nút Đề 2 không có ✓; tiến độ kì không đổi; Hôm nay không có `.hero.done`.
    - **Bị ngắt:** làm như thi Đề 3, trả lời 6 câu, để trang mở 2 phút (đồng hồ giả lập), tải lại trang. Hôm nay có `#todayResume`, `h1` “Toán · Đề 3” và “còn 38 phút”. Chạm vào thì tới câu đang mở, 6 câu cũ giữ câu trả lời. Nộp bài thì kết quả có `t` = 25 và `ontap_resume_v1` không còn mục của đề đó.
    - **Tab Bài ôn:** đề đang dở có “◐”. Chạm thì ra màn mở đề có `#qResume`. Bấm `#qExam` thì hỏi lại trong `#qRestart`; “Thôi” giữ lượt dở.
    - **Chủ đề:** lượt “Danh từ” bị ngắt ở câu 3 thì dòng chủ đề ghi “Đang làm dở 3/10 câu” và Hôm nay làm tiếp được.
    - **Bỏ:** lượt dở 8 ngày trước bị bỏ; lượt “Ôn lại câu sai” không được lưu.
    - **Tiếng Anh:** `#qResume` của đề Tiếng Anh không có chữ cái tiếng Việt.
    - `audit` mọi màn của bước.
  - Bước UX9 đọc tiêu đề mới của thẻ đã ôn (X61).
  - `tests/supabase/cloud-e2e.js` in OK: lượt dở nằm trên máy đó, kết quả gửi lên như thường.

**X53. Lời giới thiệu bài chính ghi “khoảng 20 phút, xem đáp án sau mỗi câu” cho mọi đề (Vừa; mọi cấp). Đã gộp vào Phiên UX22 (25/11/2026).**
- Đo:
  - Toán 4 Đề 2 (25 câu, đề thật 40 phút) và đề lớp 9, 12 (25 câu, 45 phút) đều ghi “khoảng 20 phút”.
  - Ngày 20/5/2027 An được giao “Toán 9 · Thi thử vào 10 · Đề 1” (15 ý tự luận làm ra giấy, 120 phút) và Linh được giao “Toán 12 · Thi thử tốt nghiệp · Đề 1” (90 phút, tính điểm). Cả hai cùng nhận câu đó.
- Vì sao: `how(x)` trong `todayPicks` chỉ xét `intro` của bài ôn dạng trang.
- Cách sửa ở UX22: thẻ Hôm nay bỏ câu này; số phút thật ở nút “Làm như thi · 45 phút”; bài chính là đề thi thử thì chỉ có nút “Mở đề thi thử” tới màn mở đề. UX16 không còn làm X53.

**X61. Lời khen chung chung; hình hải cẩu cố định ở thẻ “Hôm nay đã ôn” (Thấp; Linh, Bin).**
- Đo: thẻ X40 ghi “Bạn đã ôn rồi. Giỏi lắm!” cả khi con dừng ở câu 5, đúng 0/5. Hình là hải cẩu tung bóng cho mọi con, kể cả Linh lớp 12 có hình đại diện 🌻. Chủ đề “quá trẻ con” với tuổi teen: [PERSONA.md](PERSONA.md), nguồn NN/g.
- Đề xuất (khung U5, Linh):
  - Tiêu đề thẻ đổi thành “Hôm nay bạn đã ôn xong.”; dòng `#todayDone` giữ số bài, số phút, số câu đúng như nay.
  - Hình là hình đại diện của chính con (`avatar(s, true)`, 64px): Bin vẫn thấy hải cẩu, Linh thấy 🌻.
  - Lời khen ở màn kết quả giữ nguyên, vì đã theo điểm.
- Xong khi: bước UX9 của `tests/e2e.js` đọc chữ mới. Học sinh có hình đại diện emoji thì thẻ có emoji đó, không có `img` hải cẩu tung bóng.

### Phiên UX20 · Môn học của con, khối 10–12 (X59)

Sửa `js/store.js`, `js/store-supabase.js`, `supabase/` (cột mới), `js/app.js`, `css/app.css`.

![Bài ôn và thẻ của Linh: 11 môn và 8 môn của Linh](hinh-ux-4x/ux20-mon-hoc.jpg)

**X59. Lớp 10–12: mọi màn liệt kê 11 môn, còn con học 8 môn và thi tốt nghiệp 4 môn (Cao khi bật khối 12; Linh, Mẹ Thu).**
- Đo (khối 12 bật giả, ngày 8/12/2026):
  - Bài ôn của Linh: nhóm cuối kì I có 11 môn × 3 nút (33 nút); nhóm thi tốt nghiệp có 39 đề; mở hết các nhóm thì 8 màn, 138 nút đề.
  - Thẻ của Linh ở Các con: “chưa ôn Ngữ văn, Tiếng Anh, Lịch sử và 6 môn khác”.
  - Gợi ý trong báo cáo tuần: “Tuần này chưa ôn Ngữ văn, Tiếng Anh, Lịch sử, Hóa học, Sinh học, Địa lí, GDKT&PL, Tin học, Công nghệ cho kì thi sắp tới.”
  - Bài phụ ở Hôm nay có thể là môn Linh không học.
- Vì sao: kì thi lớp 10–12 ghi đủ 11 môn có đề. Theo Thông tư 13/2022, con học 4 môn bắt buộc có điểm (Toán, Ngữ văn, Tiếng Anh, Lịch sử) và chọn 4 môn lựa chọn; 7 trong các môn lựa chọn có đề trong app (Vật lí, Hóa học, Sinh học, Địa lí, GDKT&PL, Tin học, Công nghệ). Thi tốt nghiệp gồm Toán, Ngữ văn và 2 môn tự chọn trong các môn đã học ở lớp 12. Nguồn ở [PERSONA.md](PERSONA.md).
- Đề xuất:
  - **Rà lại ngày 27/11/2026 (PD), sau UX22, UX23:** Hôm nay không còn bài phụ; tab Bài ôn có hai bên (chủ đề, đề). Lời nhắc chọn môn chuyển từ Hôm nay sang đầu tab Bài ôn, vì thẻ Hôm nay đã đủ một hành động chính và một hành động thứ ba (UX23b). Khung V1–V3 ở [section UX20](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-222) của trang Master 4.x, sáng và tối. Ảnh `ux20-mon-hoc.jpg` chụp trước UX22, UX23.
  - **Chọn môn** (khung V1):
    - Hồ sơ khối 10–12 có thẻ “Môn học” (`section.panel#subjBox`):
      - dòng đầu: “Môn bắt buộc: Toán, Ngữ văn, Tiếng Anh, Lịch sử.”;
      - nhóm “Môn lựa chọn · tối đa 4”: Vật lí, Hóa học, Sinh học, Địa lí, GDKT&PL, Tin học, Công nghệ. Đây là các môn lựa chọn có đề trong app; con học Âm nhạc, Mĩ thuật thì chọn ít hơn 4.
    - Hồ sơ lớp 12 có thêm nhóm “Môn thi tốt nghiệp tự chọn · 2 môn”. Nút của nhóm này là Tiếng Anh, Lịch sử và các môn lựa chọn đã chọn.
    - Mỗi nhóm là `div.subj-pick` (`role="group"`, `aria-labelledby` tên nhóm), mỗi môn một nút `button[aria-pressed]` (lớp mới; không dùng `.chip`, vì `.chip` đang là nhãn nhỏ không bấm, như đồng hồ “Còn 12:30”):
      - như `.day-pick button` của UX10: cao ≥ 44px, viền 2px `line`, bo 10px, chữ đậm `ink`; xuống hàng ở 360px;
      - đã chọn: viền `acc`, nền `acc-soft`, chữ `acc`, có “✓ ” (`aria-hidden`) trước tên môn, để không chỉ dựa vào màu;
      - đủ số môn thì nút chưa chọn tắt (`disabled`, mờ như nút tắt khác), kèm dòng nhỏ “Đã chọn đủ 4 môn. Bỏ một môn để chọn môn khác.” (nhóm môn thi: “Đã chọn đủ 2 môn. …”).
    - Thẻ có ở hai chỗ:
      - trang Tài khoản của con, dưới thẻ hình đại diện: chạm là lưu, như hình đại diện; toast “Đã lưu môn học”;
      - form hồ sơ của bố mẹ (`renderUserForm`): lưu cùng nút Lưu.
    - Chưa chọn thì app như nay (đủ 11 môn).
    - Tab Bài ôn của con khối 10–12 chưa chọn môn có dòng nhắc `div.notice#subjHint` ở đầu trang (khung V3):
      - chữ: “Bạn học 8 môn? Chọn môn để danh sách gọn hơn.”;
      - link `a.linkbtn` “Chọn môn →” tới `#/account`, cuộn tới `#subjBox`;
      - nút `button.linkbtn#subjHintNo` “Thôi” (chữ `muted`) ẩn dòng trên máy này (localStorage khóa `ontap_subj_hint_v1`, bọc try/catch).
  - **Dùng ở** (khung V2):
    - Tab Bài ôn, cả hai bên (UX23a): trong nhóm kì, môn con không học gom vào `details.tsub.more` “Môn khác · 3 môn”, đặt cuối nhóm, thu gọn sẵn.
    - Tiến độ kì (đề và chủ đề), huy hiệu “Hết bài ôn”: chỉ đếm môn con học (“Đã làm 1/16 đề”).
    - Hôm nay (`todayPick`): chủ đề, đề gợi ý chỉ trong môn của con.
    - Thẻ của con (`kidCard`), gợi ý tuần (`weekTips`: chủ đề chưa ôn, môn chưa ôn), chi tiết kì thi.
    - Nhóm thi tốt nghiệp: Toán, Ngữ văn và 2 môn thi tự chọn. Chưa chọn môn thi thì như nay.
  - **Lưu:**
    - Bản lưu trên máy: trường `subjects` (mảng tên môn) và `tnSubjects` của học sinh. Dữ liệu cũ đọc vào là `[]`.
    - Bản đám mây: cột `profiles.subjects text[]`, `profiles.tn_subjects text[]`, thêm bằng file `supabase/cap-nhat-<phiên>.sql`, grant theo cột như các cột đang có của `profiles` (mục “Grant khi thêm bảng, cột, hàm” của CLAUDE.md). Máy chủ chưa cập nhật thì app giữ như nay.
  - **PO quyết ngày 26/11/2026** (chủ app giao chốt): lưu trên máy chủ như đề xuất ở trên. Bố mẹ và con thường dùng hai máy, mà thẻ của con, báo cáo tuần trên máy bố mẹ cần biết môn của con; lưu riêng từng máy thì phải chọn lại trên mỗi máy. Đây là thông tin học tập, không định danh trẻ. Phiên UX20 sửa câu “Thu thập dữ liệu tối thiểu” ở đầu CLAUDE.md thành “tên hiển thị, khối, lớp; con khối 10–12 thêm môn học lựa chọn và môn thi tốt nghiệp tự chọn”; trang Quyền riêng tư (Phiên G0) liệt kê hai trường này.
- Xong khi:
  - Bước mới của `tests/e2e.js` (khối 12 bật giả trong bước), chọn 4 môn cho Linh. Khi đó:
    - Bài ôn: ở cả hai bên, nhóm cuối kì I có 8 môn và dòng “Môn khác · 3 môn” thu gọn; bên đề ghi “Đã làm 1/16 đề”;
    - chưa chọn môn thì tab Bài ôn có `#subjHint`; “Thôi” thì không còn, kể cả khi tải lại trang;
    - nút thứ năm của “Môn lựa chọn” tắt khi đã chọn 4 môn;
    - thẻ của Linh và gợi ý tuần chỉ nhắc môn của Linh;
    - nhóm thi tốt nghiệp chỉ có 4 môn thi;
    - chưa chọn môn thì như nay.
  - `tests/supabase/store-test.mjs`, `cloud-e2e.js` in OK; `sh tests/supabase/run.sh` in RLS OK, có kiểm tra cột mới.
- Thời điểm: khối 12 đã bật khi Merge PR #334 (chủ app chọn bật trước, con lớp 12 thấy đủ 11 môn đến khi có phiên này). UX20 xong trước 20/1/2027, trước khi bật khối 10, 11; `run.sh` (kiểm thử RLS cho cột mới) chạy lại được từ PR #346 (Phiên 9w).

### Phiên UX18 · Đề thi thử làm ra giấy (X56)

Sửa `js/quiz.js`, `css/app.css`; cả hai bản. Làm sau Phiên 9u (L47), vì cùng phần điểm của đề có câu tự chấm.

**Rà lại ngày 27/11/2026 (PD).**
- Sau UX23, đề thi thử mở từ tab Bài ôn (bên Làm đề như thi), qua màn mở đề đã gọn ở UX17. Làm sau UX16, để lượt dở giữ được cả khi con đang ở trang cả đề.
- Hành động trên trang cả đề:
  - Đề mà mọi câu tự chấm: trang cả đề là màn làm bài. Hàng trên cùng có đồng hồ và “Nộp bài” (`#qzSubmit`). Cuối trang là nút chính `#qzAllDone` “Làm xong, chấm bài” (cùng việc với nộp bài).
  - Đề có cả câu chấm tự động: trang cả đề mở từ nút “Xem cả đề” (`#qzAll`) trong bảng số câu. Cuối trang là nút chính `#qzAllBack` “Về câu đang làm”.
- Khung W1–W3 ở [section UX18](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-254) của trang Master 4.x, sáng và tối: W1 là trang cả đề “Toán 9 · Thi thử vào 10 · Đề 1”, W2 là lời hỏi khi nộp “Ngữ văn 9 · Thi thử vào 10 · Đề 1”, W3 là khối chấm từng bài ở màn kết quả.

![Đề thi thử Toán vào 10: câu 1, lời hỏi khi nộp, màn kết quả; sau: chấm từng bài](hinh-ux-4x/ux18-lam-ra-giay.jpg)

**X56. Đề thi thử làm ra giấy đi theo luồng của đề làm trên máy (Cao với lớp 9; An, Linh).**
- Đo với “Toán 9 · Thi thử vào 10 · Đề 1” (15 ý tự luận, 120 phút; cả 10 đề Toán thi thử vào 10 như vậy), làm như thi:
  - mỗi ý một màn; muốn tới “Nộp bài” phải bấm “Trả lời” hoặc “Bỏ qua” ở từng ý; không xem được cả đề một lúc, trong khi đọc cả đề trước là kĩ năng làm bài thi;
  - bấm “Nộp bài” sau câu 1 thì app hỏi “Nộp bài ngay? Còn 14 câu chưa làm, sẽ tính là sai.”, nhưng câu tự luận không bị tính sai, vì con tự chấm sau khi nộp;
  - màn kết quả mở đầu bằng “Lượt này chỉ có câu tự luận… Tổng tạm tính: 0/10 điểm”; 15 ý tự chấm nằm dưới bảng câu và mục “Theo phần”, cả trang dài 18,6 màn.
- Đề xuất:
  - **Trang cả đề.** Đề tính điểm có câu tự luận, khi làm như thi, có nút “Xem cả đề” (`#qzAll`) trong bảng số câu.
    - Nút mở trang đọc cả đề theo thứ tự: đoạn chung, hình, các ý; không có ô trả lời. Trang có đồng hồ ở hàng trên cùng và hai nút “Về câu đang làm”, “Nộp bài”.
    - Đề mà mọi câu tự chấm (làm ra giấy) mở thẳng trang này khi bắt đầu.
    - Bố cục (khung W1): đầu trang là `.label.as-is` tên đề và dòng “7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài.”; mỗi bài một thẻ `section.all-part`: tiêu đề của đoạn chung (“Bài 1 (1,5 điểm)”) đậm, đoạn chung, hình, rồi từng ý kèm điểm của ý (“(1 điểm)”, chữ nhỏ `muted`). Đề không có đoạn chung thì mỗi câu một thẻ, tiêu đề là tên phần (`part`).
  - **Lời hỏi khi nộp** (khung W2): đếm riêng hai loại câu còn trống, cùng một hộp `.confirm` như nay.
    - Câu chấm tự động: “… sẽ tính là sai”.
    - Câu tự luận: “15 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.”
    - Chữ ở hai cột `TXT`.
  - **Chấm từng bài** (khung W3). Màn kết quả của đề tính điểm có câu tự luận mở đầu bằng khối `section.panel#qzMark`.
    - Khối gồm: “Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài”, thanh tiến độ, dòng “Đặt bài làm trên giấy cạnh máy. Chọn mức đúng với bài của bạn ở từng ý.”, các ý của bài (thang tự chấm như nay), nút “Bài 2 →”.
    - Bài là `part` của câu; đề không có `part` thì theo đoạn chung `p`, rồi từng câu.
    - Chấm xong mọi bài thì khối thu thành dòng “Đã chấm 7/7 bài”; điểm to là điểm cả đề.
    - Điểm to, bảng câu, mục “Theo phần” đứng sau khối chấm.
  - **Chữ mới ở hai cột `TXT`** (tên bài lấy từ dữ liệu: `title` của đoạn chung bỏ phần điểm trong ngoặc, hoặc tên phần):
    - `allBtn` “Xem cả đề” / “See the whole test”; `allIntro(n, pts)` “7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài.” / “7 parts, 10 points. Work on paper, then mark each part after you finish.”;
    - `allDone` “Làm xong, chấm bài” / “Finish and mark”; `allBack` “Về câu đang làm” / “Back to the question”;
    - `essayLeft(n)` “4 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.” / “4 writing questions: you mark them right after you finish, using the guide for each point.”;
    - `markHead(bài, i, n)` “Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài” / “Mark your work: Part 1 (1.5 points) · 1 of 7”; `markHint` “Đặt bài làm trên giấy cạnh máy. Chọn mức đúng với bài của bạn ở từng ý.” / “Put your paper next to the screen. Choose the level that matches your work for each point.”; `markNext(bài)` “Bài 2 →” / “Part 2 →”; `markDone(n)` “Đã chấm 7/7 bài” / “Marked all 7 parts”.
- Xong khi:
  - Bước mới của `tests/e2e.js`: An, 360px sáng và tối, làm như thi “Toán 9 · Thi thử vào 10 · Đề 1”.
    - Bắt đầu là trang cả đề.
    - Nộp ngay thì lời hỏi không có “sẽ tính là sai”.
    - Khối chấm 1/7 đứng đầu màn kết quả; chấm hết 7 bài thì điểm to là tổng điểm tự chấm.
  - “Ngữ văn 9 · Thi thử vào 10 · Đề 1” (vừa chấm tự động vừa tự luận): lời hỏi đếm hai loại câu.
  - `audit` không báo gì; `tests/supabase/cloud-e2e.js` in OK.

### Phiên UX19 · Đường tới kì thi lớn (X57, X58)

Sửa `js/app.js`, `css/app.css`; cả hai bản. Làm sau 9u, để điểm của đề tính điểm ghi cùng một cách.

![Hôm nay và thẻ của An: thẻ kì thi lớn](hinh-ux-4x/ux19-ki-thi-lon.jpg)

**X57. Lớp 9, 12 không thấy đường tới kì thi lớn ở Hôm nay và thẻ của con (Vừa; An, Linh, Bố Tuấn, Mẹ Thu).**
- Đo: ngày 8/12, Hôm nay của An, Linh chỉ nói “Kiểm tra cuối học kì I còn 6 ngày”. 16 đề thi thử vào 10 và 39 đề thi thử tốt nghiệp chỉ có ở tab Bài ôn (nhóm thu gọn) và Lịch thi. Thẻ của An, Linh ở Các con cũng chỉ có kì gần nhất.
- Đề xuất:
  - **Rà lại ngày 27/11/2026 (PD):** `#bigExam` chỉ để xem, không có nút, link. Sau UX23b, thẻ bài chính có một nút chính và link “Chọn chủ đề khác →”; gần thi thì có một nút chính và một nút phụ. Thêm link “Xem đề thi thử →” thì thành link thứ hai hoặc hành động thứ tư. Đề thi thử ở tab Bài ôn, bên Làm đề như thi (UX23a nhớ bên đã chọn). Khung Y1, Y2 ở [section UX19](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-287) của trang Master 4.x, sáng và tối.
  - **Hôm nay** (khung Y1): khối có kì thi `kind: "thi-khac"` chưa qua (thi vào 10, tốt nghiệp), mà kì đó không phải kì của bài chính, thì thêm `section.panel.big-ex#bigExam` ngay sau thẻ bài chính. Thẻ gồm:
    - biểu tượng icon/target và dòng đậm “Thi tuyển sinh vào lớp 10 · còn 175 ngày”;
    - dòng nhỏ “1/6/2027 (dự kiến) · Toán, Ngữ văn, Tiếng Anh” (ngày đã chính thức thì không có “(dự kiến)”);
    - “Đề thi thử đã làm 0/16” (đề cố định của kì, tính bằng `progressOf`; sau UX20 chỉ đếm môn thi của con) và thanh `.bar`; có điểm thì thêm “ · gần nhất 6,5/10”.

    Khi kì thi lớn đã là kì của bài chính thì không có thẻ, vì bài chính đã là đề của kì đó.
  - **Thẻ của con** (`kidCard`, khung Y2): thêm dòng `.kid-ev` thứ hai, có biểu tượng icon/target: “Thi vào 10 còn 175 ngày · đề thi thử 2/16 · gần nhất 6,5/10”.
  - **Tin nhắn tuần:** khi đã làm ít nhất một đề thi thử, thêm dòng “• Thi thử vào 10: 2/16 đề, gần nhất 6,5/10.”.
- Xong khi:
  - Bước mới của `tests/e2e.js` (“the big exam on Today and the child card (UX19)”): An ngày 8/12/2026 có `#bigExam` ghi “còn 175 ngày”, “0/16”. `#bigExam` không có `a`, `button`, và Hôm nay có đúng số hành động như ở bước UX23b. Làm một đề thi thử thì thẻ ghi “1/16” và điểm.
  - Ngày 20/5/2027 An không có `#bigExam`. Bin không có thẻ này.
  - Thẻ của An có dòng thứ hai. Linh (khối 12 bật giả trong bước) có thẻ của thi tốt nghiệp.
  - `tests/supabase/cloud-e2e.js` in OK.

**X58. Gợi ý tuần cho đề tính điểm nói theo phần trăm (Thấp; Linh, Mẹ Thu).**
- Đo: báo cáo tuần của Linh ghi “Gợi ý: Vật lí mới đúng 65%: xem lại lời giải các câu sai rồi làm lại đề đó.” cho một đề thi thử được 6,5/10 điểm.
- Đề xuất: khi môn có điểm thấp nhất là đề tính điểm (`scoredRes`), gợi ý ghi theo điểm: “Vật lí thi thử 6,5/10 điểm: xem lại các câu sai rồi làm một đề thi thử khác.” (`weekTips`).
- Xong khi: bước mới của UX19 đọc gợi ý theo điểm.

### Phiên UX21 · Làm đề bằng bàn phím (X60)

Sửa `js/quiz.js`, `css/app.css`.

**Rà lại ngày 27/11/2026 (PD).**
- Đề xuất giữ nguyên.
- Phím dùng ở mọi màn có câu hỏi của `Quiz.run`. Trang cả đề của UX18 không có ô chọn, nên ở đó phím số không làm gì.
- Khung Z1 ở [section UX21](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=376-319) của trang Master 4.x: câu ở 1366 × 768 (cột app 720px), dòng “Phím 1–4 chọn đáp án, Enter để tiếp”.
- Chữ ở hai cột `TXT`: `keyHint` “Phím 1–4 chọn đáp án, Enter để tiếp” / “Press 1–4 to choose, Enter to go on”.

**X60. Làm đề trên máy tính không có phím chọn đáp án (Thấp; Linh).**
- Đo ở 1366 × 768: cột app rộng 720px, lựa chọn xếp 2 cột. Phím 1, a, A không chọn được đáp án. Phải bấm Tab 3 lần mới tới lựa chọn đầu; phím cách chọn được; viền focus 3px, rõ. Năm 2027 thí điểm thi tốt nghiệp trên máy tính, nên Linh muốn tập trên máy tính.
- Đề xuất:
  - Câu nhiều lựa chọn: phím 1–4 hoặc A–D chọn lựa chọn theo thứ tự đang hiện.
  - Enter bấm nút chính (Kiểm tra, Trả lời, Câu tiếp).
  - Không bắt phím khi con đang gõ trong ô nhập.
  - Sau lần gõ phím đầu tiên, dưới câu có dòng nhỏ “Phím 1–4 chọn đáp án, Enter để tiếp”. Máy cảm ứng không thấy dòng này. Chữ ở hai cột `TXT`.
- Xong khi:
  - `tests/e2e.js` ở 1366 × 768: phím 2 chọn lựa chọn thứ hai, Enter kiểm tra, Enter nữa sang câu tiếp.
  - Ở 360px không có dòng phím; gõ trong ô điền không bị bắt phím.

### Phiên UX24 · Dừng mà không mất lượt; chữ trên màn đúng việc (X71, X73–X76; chủ app chọn 9/12/2026)

Đợt UAT 9/12/2026 tìm ra X71–X76 và chia thành hai phiên ứng viên UX24, UX25. Cùng ngày chủ app chọn: gộp UX25 vào UX24 thành một phiên, bỏ X72. PD vẽ khung Q1–Q5 ở section [UX24](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=461-4487) và viết lời giao việc ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md). Phiên sửa `js/quiz.js`, `js/app.js` và lời dặn của 15 đề ở `data/banks/`, cho cả hai bản. Làm sau UX16, vì dùng lượt dở `ontap_resume_v1` và `resumePick`.

![Đợt UAT 9/12/2026: X71–X76, trước khi sửa](hinh-ux-4x/uat-9-12.jpg)

![Đề xuất UX24: khung Q1–Q5 dựng trong app thật bằng lớp có sẵn](hinh-ux-4x/ux24-de-xuat.jpg)

**X71. Bấm “← Thoát” là mất lượt, dù app giữ được lượt dở (Vừa; Bin, Mẹ Hạnh, An, Linh).**
- Tái hiện (`main` `309e49a`): Bin ôn luyện Toán 4 · Cuối kì I · Đề 2. Làm 5 câu thì bị gọi đi ăn cơm, Bin bấm “← Thoát”.
  - Hộp hỏi “Dừng ôn và xem kết quả?” chỉ có “Dừng” và “Làm tiếp”.
  - Chọn “Dừng” thì app lưu kết quả `part` 5 câu, lần sau làm lại từ câu 1.
  - Nếu Bin đóng app thay vì bấm Thoát thì Hôm nay có “Làm tiếp” (UX16).
- Làm như thi: rời đề bằng link hay nút Back thì app hỏi “Nộp bài và rời trang? Câu chưa làm tính là sai.”, không có cách để dở. Nặng nhất với đề thi thử 90–120 phút của An, Linh.
- Vì sao: đặc tả UX16 (PD) xếp “dừng” và rời trang bằng link vào các cách kết thúc lượt. Chỉ khi đóng app, tải lại trang thì lượt mới được giữ.
- Đề xuất, khung Q1 (hộp hỏi khi bấm “← Thoát” lúc ôn luyện; `confirmExit`, `#qzFb`):
  - Câu hỏi ghi số câu đã làm: “Dừng ôn và xem kết quả? Bạn đã làm 5/25 câu.”.
  - Dưới hàng “Dừng”, “Làm tiếp” thêm `button.linkbtn#qzLater` “Để sau, lần tới làm tiếp →”, là hành động thứ ba của hộp.
  - Chạm link thì app giữ lượt dở trong `ontap_resume_v1` như khi đóng app (`stop()` đã lưu), không lưu kết quả, bỏ chế độ tập trung (`onEnd`), rồi gọi `opts.onExit` để về Hôm nay. Hôm nay có `#todayResume`, màn mở đề có `#qResume`.
  - “Dừng” giữ như nay (lưu `part`).
- Đề xuất, khung Q2 (hộp hỏi khi rời đề bằng link, nút Back, cả lúc ôn luyện lẫn làm như thi; `askLeave`, `#leaveBox`):
  - Chốt rời trang của đề ngân hàng có thêm `later()`. Có `later()` thì hộp có `button.linkbtn#leaveLater` cùng chữ, dưới hàng “Nộp bài”, “Làm tiếp” (ôn luyện: “Dừng ôn”, “Ôn tiếp”).
  - Chạm link thì app lưu lượt, dừng đồng hồ, không nộp, rồi đi tới chỗ con vừa chạm (`go(to)` hay lùi lịch sử).
  - Id khác `#qzLater` vì hai hộp có thể cùng mở, mà `audit` bắt id trùng.
- Không có link “Để sau” khi:
  - lượt chưa trả lời câu nào (“Thoát đề?”);
  - “Ôn lại câu sai” (lượt này không lưu);
  - bài ôn trong khung (không có lượt dở);
  - con bấm “Nộp bài” lúc làm như thi (con muốn nộp).
- Chữ ở hai cột `TXT`:
  - `later`: “Để sau, lần tới làm tiếp →” / “Save and finish later →”;
  - `exPractice` nhận số câu: “End practice and see your results? You've answered 5/25 questions.”.
- Persona:
  - Bin: 1 chạm “Để sau”, buổi tối 1 chạm “Làm tiếp”, không mất 5 câu;
  - An, Linh: đề 120 phút làm hai buổi.
- Xong khi (bước mới của `tests/e2e.js`, 360 × 740 sáng và tối):
  - Ôn luyện Toán 4 · Cuối kì I · Đề 2, làm 5 câu, bấm “← Thoát”, chạm `#qzLater`: về Hôm nay; `#todayResume` ghi còn 20 câu; không có kết quả mới; mở lại thì vào câu 6.
  - Làm như thi Toán 4 · Cuối kì I · Đề 1, trả lời 6 câu, chạm chữ OnUp: hộp hỏi có `#leaveLater`. Chạm link thì tới Hôm nay, lượt còn, số giây đã làm không tăng sau khi rời đề.
  - Nút Back lúc đang ôn luyện: hộp hỏi có `#leaveLater`.
  - “Ôn lại câu sai” và lượt chưa trả lời câu nào không có link.
  - Đề Tiếng Anh: chữ tiếng Anh.
  - `audit` không báo id trùng.

**X72. Con mới dùng app lúc gần thi: bài đầu tiên là đề 45 phút (bỏ).** Chủ app chốt 9/12/2026: gần ngày thi (≤ 14 ngày, `isNear`, UX23b), Hôm nay phải gợi ý đề làm như thi để con làm thử, kể cả với con mới dùng app. Giữ như nay; khung Q3 vẽ đúng điều này.

**X73. Con chưa ôn ngày nào thấy “🔥 0 ngày liền” (Thấp; Bin, Na).**
- Đo: mọi hồ sơ mới (trên trang thật là cả năm hồ sơ) và con vừa đứt chuỗi đều thấy dòng đầu khối chuỗi ngày “0 ngày liền” to, đậm, kèm ngọn lửa. Số 0 là chữ to nhất khối, đọc như bị chê.
- Đề xuất (khung Q3; `streakPanel`), khi chuỗi 0 ngày:
  - không có `.fire`;
  - dòng đậm cỡ thường (`<b>`, không có `.big`): “Chưa có chuỗi ngày ôn”; con đã có kết quả trước đó thì “Bắt đầu lại chuỗi ngày ôn”;
  - dòng nhỏ: “Ôn hôm nay là có chuỗi 1 ngày.”;
  - `#goalTxt` chỉ còn câu đầu (“Tuần này bạn ôn 0/5 ngày.”), vì dòng nhỏ đã nhắc ôn hôm nay;
  - ở 360px, tag “Mục tiêu 5 ngày/tuần” xuống hàng dưới dòng nhỏ (`.row` vẫn xuống dòng như nay): giữ như vậy.
  - Chuỗi từ 1 ngày trở lên giữ như nay.
- Xong khi: e2e đọc chữ mới ở hồ sơ mới và khi chuỗi đứt (có kết quả 3 ngày trước); chuỗi 1 ngày như nay; `audit` qua.

**X74. Tên đề ngắt dòng giữa tên kì (Thấp; Bin, con lớp 5).**
- Đo ở 360px, `h1` 28px trong `.hero` của màn mở đề (`text-wrap: balance`):
  - “Toán 4 · Cuối / kì I · Đề 1”;
  - đặt lần lượt 665 tên hiển thị (598 đề; tiếng Việt và tiếng Anh) vào `h1` đó thì 397 tên ngắt giữa tên kì;
  - `nb()` giữ “· Đề 1” liền, nhưng không giữ tên kì;
  - tên tiếng Anh còn ngắt sau gạch nối: “English 4 · End-of- / term 1 · Test 1”.
- Đề xuất (khung Q4): `nb()` (bản giống nhau ở js/app.js, js/quiz.js) giữ liền tám tên kì ngắn:
  - tiếng Việt: “Giữa kì I”, “Giữa kì II”, “Cuối kì I”, “Cuối năm”, khoảng trắng thành U+00A0;
  - tiếng Anh, theo `TERMS`: “Mid-term 1”, “Mid-term 2”, “End-of-term 1”, “End-of-year”, khoảng trắng thành U+00A0, gạch nối thành U+2011 (gạch nối không ngắt);
  - nhờ vậy dòng ngắt ở “·”: “Toán 4 · / Cuối kì I · Đề 1”.
- Đo lại sau khi giữ liền:
  - không tên nào ngắt giữa tám tên kì, không dòng nào tràn;
  - 33 tên tiếng Anh thành ba dòng (“English 4 · / End-of-term 1 · / Mixed test”), vẫn dễ đọc hơn ngắt sau gạch nối;
  - còn 106 tên ngắt trong “Thi thử vào 10”, “Thi thử tốt nghiệp”, “Mock Graduation Exam”. Giữ như vậy, vì cụm dài (“Thi thử tốt nghiệp ·” rộng 270 trên 288px, tên tiếng Anh rộng hơn cả dòng), và “Thi thử / tốt nghiệp” vẫn đọc tự nhiên.
- Không dùng cho `aria-label`, dữ liệu lưu. Kiểm thử đọc chữ thì đổi U+2011 về “-”.
- Xong khi: bước mới của `tests/e2e.js` đặt lần lượt tên hiển thị (tiếng Việt, tiếng Anh) của mọi đề có sẵn vào `h1` màn mở đề ở 360px. Không dòng nào bắt đầu giữa tám tên kì, không tràn (`audit`).

**X75. Lời dặn ngắn lặp ý của dòng tóm tắt (Thấp; Bin).**
- Đo: 28/43 lời dặn ngắn có câu “Có lời giải từng câu.”.
  - Ở 15 đề cố định, dòng tóm tắt ngay trên đã ghi “có lời giải từng câu” (UX17): khoahoc4-ck1-de1; toan4-gk1-de1, -de2; toan4-ck1-de1, -de2; tv4-ck1-de1, -de2; tv4-gk2-de1, -de2; toan6-gk1-de1, -de2; toan6-ck1-de1, -de2; toan6-gk2-de1, -de2.
  - 13 lời dặn còn lại là của đề trộn: dòng tóm tắt của đề trộn không ghi câu đó, nên không lặp.
- Đề xuất (khung Q4):
  - Bỏ câu “Có lời giải từng câu.” khỏi lời dặn của 15 đề trên, ở `data/banks/4-khoahoc.js`, `4-toan.js`, `4-tv.js`, `6-toan.js`. Đề trộn và lời dặn dài (thu gọn trong `#qNote`) giữ nguyên.
  - Thêm vào `tests/kiem-tra-de.js` một kiểm tra để phiên làm đề sau không lặp lại: lời dặn ngắn của đề cố định không tính điểm, có mọi câu có lời giải, thì không ghi “lời giải từng câu”. Lời dặn ngắn là lời dặn không quá `NOTE_WORDS` chữ và `NOTE_CHARS` kí tự của js/app.js.
- Xong khi:
  - `node tests/kiem-tra-de.js` in DE OK, `node tests/chay-mon.js` in OK;
  - màn mở đề của 15 đề không còn hai lần “lời giải từng câu”.

**X76. Dòng môn ở bên “Làm đề như thi” chỉ ghi “2 đề” (Thấp; Bin, Mẹ Hạnh).**
- Đo: ba nhóm có đề khác số phút.
  - Tiếng Việt 4, cuối kì I và giữa kì II: Đề 1, Đề 2 25 câu, 35 phút; Đề trộn 25 câu, 40 phút. Dòng môn chỉ ghi “2 đề”.
  - Toán 6 giữa kì I: hai đề 45 phút, hai đề 60 phút, Đề trộn 45 phút. Dòng môn chỉ ghi “4 đề”.
  - Các môn khác ghi “Mỗi đề 25 câu, 35 phút”.
- Vì sao: dòng môn (`bankRows`) chỉ ghi số câu, số phút khi mọi đề, cả Đề trộn, giống nhau.
- Đề xuất (khung Q5): số câu hay số phút khác nhau thì ghi khoảng, nối bằng “–”.
  - Ví dụ: “Mỗi đề 25 câu, 35–40 phút”, “Mỗi đề 25–30 câu, 40 phút”.
  - Đã làm: “Đã làm 1/2 đề · mỗi đề 25 câu, 35–40 phút”.
  - Đề thi thử: “Mỗi đề 90–120 phút”.
  - Có đề không ghi số phút thì chỉ ghi số câu.
  - PO xem Đề trộn Tiếng Việt 4 (40 phút) có cần bằng hai đề cố định (35 phút) không.
- Xong khi: e2e đọc dòng Tiếng Việt 4 cuối kì I “Mỗi đề 25 câu, 35–40 phút” và dòng Toán 6 giữa kì I “Mỗi đề 25 câu, 45–60 phút”; `audit` qua.

### Đợt UAT 11/12/2026 · X77–X91 (Phiên UX18b, UX26, UX27, UX28)

Cách chạy ở mục 3 (đoạn “Đợt UAT 11/12/2026”). Ảnh chụp màu cũ (trước Phiên UI3).

![Hôm nay của sáu con lớp 4–12](hinh-ux-4x/uat-11-12-hom-nay.jpg)

![Tab Bài ôn, bên chủ đề](hinh-ux-4x/uat-11-12-chu-de.jpg)

![Phụ huynh, quản trị (bản lưu trên máy)](hinh-ux-4x/uat-11-12-vai-tro.jpg)

![Lịch thi, Kết quả](hinh-ux-4x/uat-11-12-lich-ket-qua.jpg)

#### Phiên UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra (X77–X79, X91)

Bốn chỗ còn lệch sau UX18, UX19, UX21 (kiểm thử thiết kế 11/12/2026, mục 6). Chỉ đổi chữ và cách đếm, không cần khung mới. PD đề xuất làm sớm, trước 31/12/2026.

**X77. Thẻ làm tiếp của đề làm ra giấy đếm câu (Nhẹ; An, Linh).**
- Tái hiện: An làm như thi “Toán 9 · Thi thử vào 10 · Đề 1” (15 câu tự luận, trang cả đề `#qzAll`), bỏ dở rồi mở Hôm nay. Thẻ bài chính ghi “Bạn đang làm dở: 0/15 câu, còn 120 phút.”
- Vì sao: đề giấy không có câu trả lời trong app, nên luôn là 0/15.
- Đề xuất: lượt dở có `all: true` (trang cả đề) ghi “Bạn đang làm đề ra giấy, còn 120 phút.” ở thẻ làm tiếp `#todayResume` và màn mở đề `#qResume` (hai cột `TXT`); không đếm câu.

**X78. Hộp rời đề nói “Câu chưa làm tính là sai.” khi chỉ còn câu tự luận (Nhẹ).**
- Tái hiện: đang làm đề trên, An chạm link “← Trang chính”: hộp `#leaveBox` ghi “Nộp bài và rời trang? Câu chưa làm tính là sai.”
- Hộp nộp bài của UX18 đã tách hai loại câu (“15 câu tự luận: bạn chấm ngay sau khi nộp…”).
- Đề xuất: hộp rời đề đếm như hộp nộp bài (`essayLeft`): chỉ còn tự luận thì “Nộp bài và rời trang? Bạn chấm 15 câu tự luận ngay sau khi nộp.”; còn câu chấm tự động thì giữ câu cũ.

**X79. “Gần nhất” của kì thi lớn bỏ qua đề chỉ có tự luận (Nhẹ; An, Mẹ Hạnh).**
- Thẻ `#bigExam`, dòng `.kid-ev.big` và tin nhắn tuần (UX19) lấy điểm gần nhất từ kết quả chấm tự động. Đề Toán 9 thi thử vào 10 chỉ có kết quả `self` (tự chấm), nên An làm xong vẫn không có “gần nhất”.
- Đề xuất: lấy cả điểm tự chấm và ghi rõ: “gần nhất 7,5/10 (tự chấm)”.

**X91. Sau Kiểm tra, dòng phím vẫn ghi “Phím 1–4 chọn đáp án” (Thấp; Linh; kiểm thử thiết kế UX21).**
- Tái hiện: máy tính 1366 × 768, Linh ôn luyện “Toán 12 · Cuối kì I · Đề 1”, gõ 2 rồi Enter. Câu đã chấm, lựa chọn đã khóa; dòng `#qzKeys` vẫn ghi “Phím 1–4 chọn đáp án, Enter để tiếp”. Gõ 1 không làm gì.
- Đề xuất: sau Kiểm tra không vẽ dòng phím; Enter vẫn sang câu tiếp, nút “Câu tiếp” đã nói việc đó. Làm như thi giữ như cũ (còn đổi được đáp án).

Phạm vi: js/app.js (thẻ làm tiếp, `askLeave`, `bigExamCard`, `kidCard`, `reportMsg`), js/quiz.js (`TXT`, dòng `#qzKeys`). Kiểm thử: thêm vào bước UX18, UX19, UX21 của `tests/e2e.js`.

#### Phiên UX26 · Bớt vẻ “app dựng sẵn” (X80–X82, X87; chủ app yêu cầu và chọn 11/12/2026: phiên riêng, PD vẽ khung)

Chủ app thấy app “nhìn là biết làm bằng AI”. Màu Cổ vịt (Phiên UI3) đã đổi phần màu. Ba dấu hiệu còn lại:

**X80. Emoji làm biểu tượng (Vừa).** 🔥 ở chuỗi ngày ôn, 🎯, 🏅 ở huy hiệu. Emoji vẽ khác nhau trên Android, iPhone, máy tính, không theo màu của app, và là dấu hiệu quen của mẫu dựng sẵn. Đề xuất: biểu tượng nét cùng bộ với thanh tab (24px, `--brand`, `--sun`): ngọn lửa, đích, huy chương. Emoji chỉ còn ở hình đại diện, lời chào.

**X81. Nhãn chữ hoa giãn chữ (Vừa).** “HÔM NAY ÔN GÌ?”, “HUY HIỆU”, “CHỌN CÁCH LÀM”, “THEO MÔN · 30 NGÀY”, “CHỦ ĐỀ HAY SAI · 30 NGÀY”, “TIN NHẮN SẼ GỬI”, “SỐ BÀI TỪNG NGÀY”, “ĐIỂM THEO MÔN”. Con 9 tuổi đọc chữ hoa có dấu chậm hơn; nhãn chữ hoa giãn là kiểu quen của mẫu dựng sẵn. Đề xuất: `.label` viết thường đầu câu (“Hôm nay ôn gì?”), đậm 600, 14px, `--muted`; `.label.as-is` (UX17) thôi cần.

**X82. Thẻ bài chính ở chế độ tối là khối màu nhạt (Vừa).** Nền `--brand` của chế độ tối (#7ccbd6) với chữ tối: thẻ sáng chói giữa trang tối, khác mọi thẻ khác. Đề xuất: chế độ tối dùng nền `--brand-soft`, viền 1px `--brand`, chữ `--ink`, nhãn `--brand`; nút chính vẫn vàng.

**X87. “Unit 1 · My Friends” ngắt “Unit / 1” (Nhẹ).** Tên chủ đề Tiếng Anh ở tiêu đề thẻ bài chính xuống dòng giữa “Unit” và số. Đề xuất: `nb()` giữ “Unit N” liền như “Đề N”.

**Chủ app chọn 11/12/2026: làm theo khung.** Khung P1 (Hôm nay sáng, tối: nhãn chữ thường, thẻ chính nền đậm khi tối) và P1b (cuộn xuống: chuỗi ngày, huy hiệu với biểu tượng nét) ở section [UX26](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=475-5479). Lúc mới vẽ, khung P1 mang mã V1, trùng mã khung của UX20; nay đổi thành P1.

![Khung P1, P1b của UX26](hinh-ux-4x/ux26-khung.jpg)

Chi tiết (PD, 11/12/2026; lời giao việc đã bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md) sau kiểm thử thiết kế ngày 12/12/2026, lịch sử git còn giữ):
- X80: biểu tượng nét 24px vẽ bằng `ICO()` như `P_TARGET` của UX19. Ngọn lửa (`icon/flame`, màu `--sun`) thay 🔥 ở chuỗi ngày; đích (`P_TARGET`) thay 🎯, huy chương (`icon/award`) thay 🏅, 🏆 ở Huy hiệu, màu `--muted` ở mục tiêu chưa đạt; chip “Đã có” có biểu tượng 16px theo màu chữ; `#newBadge` bỏ 🎉, đầu dòng là huy chương 20px. Mã, tên huy hiệu giữ nguyên.
- X81: `.label` 14px, đậm 600, `--muted`, không viết hoa, không giãn chữ. Chữ của nhãn trong code đã viết thường đầu câu nên không phải đổi chữ; `.label.as-is` (UX17) không còn tác dụng.
- X82: chỉ chế độ tối, mọi `.hero` (thẻ bài chính, màn mở đề, “Chào mừng”): nền `--brand-soft`, viền 1px `--brand`, chữ `--ink`; nhãn, link, biểu tượng, viền nút viền màu `--brand`; nút chính vàng giữ nguyên. Chế độ sáng, bản in, `.hero.done` không đổi.
- X87: `nb()` (js/app.js, js/quiz.js) giữ liền “Unit N” như “Đề N”.

Xong khi:
- `tests/e2e.js` có bước mới ở 360px sáng và tối: Hôm nay của một con có chuỗi ngày và huy hiệu (có cả huy hiệu đã đạt, lời chúc mừng `#newBadge`) không có emoji ngoài hình đại diện và lời chào; `.fire svg` 24px màu `--sun`; `.bdg-ic svg` màu `--muted`; `.label` có `text-transform: none`, 14px, 600; chế độ tối `#today` nền `--brand-soft`, viền 1px `--brand`, nút chính vẫn vàng; chế độ sáng `#today` không đổi; h1 có chủ đề Tiếng Anh “Unit 1 · …” có khoảng trắng không ngắt sau “Unit”; `audit` sạch.
- Bước cũ nào đọc chữ `.label` bằng `innerText` (ra chữ hoa) thì sửa theo chữ thường; `tests/supabase/cloud-e2e.js` in CLOUD E2E OK.

#### Phiên UX27 · Một tên cho mỗi thứ trong tài khoản gia đình (X83; chủ app hỏi và chọn 11/12/2026)

![Tên, nhãn của tài khoản gia đình ở bản đám mây](hinh-ux-4x/ten-goi-11-12.jpg)

**X83. Một người, ba tên; tên gia đình sửa một chỗ, hiện ba chỗ; tên đăng nhập không sửa được mà hiện khắp nơi (Vừa; Mẹ Hạnh, chủ app).**

| Chỗ (bản đám mây) | Đang ghi | Ai tạo, ai sửa |
|---|---|---|
| Đăng nhập | “Tên đăng nhập”, “Mật khẩu” | Chủ app tạo; bố mẹ đổi mật khẩu |
| “Ai đang học?” | dòng phụ “Nhà Bin”; nhóm “CON”, “BỐ MẸ”; ô “Phụ huynh · Nhập mật khẩu” | |
| Bước vào khu của bố mẹ | tiêu đề “Phụ huynh”, dòng “Nhà Bin · nha.bin”, ô “Mật khẩu của bố mẹ”, nút “Vào khu phụ huynh” | |
| Đầu khu của bố mẹ | “Khu phụ huynh”, dòng “Nhà Bin” | |
| Cài đặt › Thông tin chung | ô “Tên gia đình”, ô “Năm học”, nút Lưu | Bố mẹ sửa |
| Tài khoản | tiêu đề “Phụ huynh”, “Tên đăng nhập: nha.bin” | Chủ app tạo, không đổi được |
| Trang admin | “Tên hiển thị (không bắt buộc)” (chính là tên gia đình), “Tên đăng nhập” | Chủ app |

- Một người mang ba tên: “Phụ huynh”, “Bố mẹ”, “Khu phụ huynh”. Nhãn nhóm “BỐ MẸ” và tên ô “Phụ huynh” nói cùng một người.
- Tên gia đình sửa ở Cài đặt, hiện ở “Ai đang học?”, đầu khu, bước nhập mật khẩu; trang admin gọi là “Tên hiển thị”.
- Tên đăng nhập (chủ app tạo, không đổi được) hiện ở bước nhập mật khẩu, Cài đặt, Tài khoản.
- Ô “Năm học” sửa được nhưng app chỉ dùng làm chữ ở đầu Lịch thi.

Đề xuất (chủ app chọn ý 1 trước khi PD vẽ khung):
1. Một từ cho bố mẹ trên màn hình. PD đề xuất “Bố mẹ” (con gọi vậy; app đã có “Cho con học”, “Mật khẩu của bố mẹ”): ô ở “Ai đang học?”, tiêu đề bước nhập mật khẩu, trang Tài khoản; “Khu phụ huynh” thành “Khu bố mẹ”. Cách khác: giữ “Phụ huynh” ở mọi chỗ.
2. Bỏ nhãn nhóm “BỐ MẸ” (ô đã ghi); giữ “CON” khi có từ hai hồ sơ.
3. Tên gia đình sửa ở một chỗ: trang Tài khoản, ngay dưới tên đăng nhập; bỏ thẻ Thông tin chung ở Cài đặt; bỏ ô Năm học (lấy từ lịch thi). Trang admin đổi nhãn thành “Tên gia đình (bố mẹ sửa được)”.
4. Tên đăng nhập chỉ hiện ở trang Tài khoản, một dòng: “Tên đăng nhập: nha.bin · OnUp tạo, không đổi được”. Bỏ ở bước nhập mật khẩu và dòng Tài khoản của Cài đặt.
5. Bản lưu trên máy giữ như cũ: Học sinh, Phụ huynh, Quản trị là ba vai thật; ô “Tên trường hoặc gia đình”.

Phạm vi: js/app.js (`renderLogin`, bước nhập mật khẩu, đầu `renderAdmin`, Cài đặt, `renderAccount`), admin.html (nhãn). Dữ liệu giữ nguyên (`families.display_name`, `school_year`).

**Chủ app chọn 11/12/2026:** vai của người lớn ghi “Phụ huynh” (cách khác của ý 1); sau này có thể có thêm vai “Giáo viên”. Ý 2–5 giữ như đề xuất, sửa theo từ đã chọn (khung K1–K4):
1. “Phụ huynh” là tên vai ở mọi chỗ: ô ở “Ai đang học?”, tiêu đề bước nhập, trang Tài khoản, “Khu phụ huynh”. Ô “Mật khẩu của bố mẹ” (bước nhập, hộp đăng xuất) thành “Mật khẩu”. Câu nói với con giữ “bố mẹ” (“Đã lưu và gửi cho bố mẹ.”, “Quên mã PIN? Nhờ bố mẹ đặt lại…”). Câu nói với người lớn xưng “bạn”, không gọi tên vai: “Chưa có hồ sơ con. Chọn “Phụ huynh” để thêm hồ sơ cho con.”; “…thì giữ kín mật khẩu đăng nhập.”; màn đăng nhập “Đăng nhập bằng tài khoản OnUp cấp cho gia đình. Sau đó con chọn hồ sơ của mình để học.”
2. K1 · “Ai đang học?”: bỏ nhãn nhóm “Bố mẹ”; ô Phụ huynh đứng riêng, cách nhóm Con 24px; giữ nhãn “Con”.
3. K3 · Tên gia đình sửa ở trang Tài khoản, thẻ “Tài khoản gia đình” ngay dưới đầu trang (ô “Tên gia đình”, nút Lưu). K4 · Cài đặt bỏ thẻ Thông tin chung; bản đám mây không còn ô Năm học, Lịch thi ghi năm học theo lịch mặc định. Trang admin: “Tên gia đình (phụ huynh sửa được)”.
4. K2, K3 · Tên đăng nhập chỉ hiện ở thẻ “Tài khoản gia đình”, chỉ để xem, kèm dòng “OnUp tạo khi mời gia đình, không đổi được.” Bước nhập mật khẩu, đầu trang Tài khoản ghi tên gia đình thay cho tên đăng nhập; dòng Tài khoản ở Cài đặt không ghi tên đăng nhập.
5. Bản lưu trên máy giữ như cũ.

Để sau này thêm vai Giáo viên đứng ngang hàng: tên vai đọc từ một chỗ (tên của người dùng ảo `Phụ huynh`), không viết cứng ở từng màn.

Khung K1–K4 (sáng, tối) ở section [UX27](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=488-5782).

![Khung K1–K4 của UX27](hinh-ux-4x/ux27-khung.jpg)

Xong khi:
- `tests/supabase/cloud-e2e.js`: “Ai đang học?” chỉ có nhãn nhóm “Con”, ô Phụ huynh vẫn vào được; bước nhập ghi tên gia đình, không có tên đăng nhập, ô “Mật khẩu”; trang Tài khoản có thẻ `#famBox` (tên đăng nhập chỉ để xem; sửa tên gia đình, Lưu thì “Ai đang học?” và đầu Khu phụ huynh đổi theo); Cài đặt không còn `#infoBox`, dòng Tài khoản không có tên đăng nhập; Lịch thi ghi “Năm học 2026–2027”; hộp đăng xuất ô “Mật khẩu”; `audit` 360px sáng, tối.
- `tests/supabase/admin-test.mjs`: nhãn “Tên gia đình”; `tests/e2e.js` (bản lưu trên máy) qua, không đổi.

#### Phiên UX28 · Báo câu sai có người nhận, có hồi âm (X84; chủ app hỏi và chọn 11/12/2026)

![Báo câu sai hôm nay: con, bố mẹ, chủ app](hinh-ux-4x/bao-cau-sai-11-12.jpg)

**X84. Câu con báo sai không tới ai rõ ràng, không có hồi âm (Vừa; con, bố mẹ, chủ app).**
- Con: link “Báo câu này sai” dưới lời giải (ôn luyện) và ở màn kết quả; chọn lí do, ghi chú; gửi xong: “Cảm ơn bạn! Người làm đề sẽ xem lại câu này.” Không nói “người làm đề” là ai, không hứa báo lại.
- Bố mẹ (bản đám mây): danh sách nằm ở Cài đặt › Chuyển dữ liệu và sao lưu, sau phần chuyển máy; chip Mới, Đã sửa, Bỏ qua. Các con, báo cáo tuần không nhắc gì; bố mẹ không làm gì được ở đây.
- Bản lưu trên máy: Quản trị › Dữ liệu, “Chép để gửi” rồi “dán vào Zalo gửi người làm đề”, không có địa chỉ gửi.
- Chủ app: trang admin, tab Câu bị báo, gom theo câu, nút “Đã sửa”, “Bỏ qua”. Không có bước chuyển câu sang phiên sửa đề. Bấm “Đã sửa” trước khi bản sửa lên `main` thì gia đình thấy “Đã sửa” mà câu vẫn sai.

Đề xuất (chủ app chọn trước khi PD vẽ khung):
1. Lời cảm ơn nói rõ việc tiếp theo. Bản đám mây: “Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong.” Bản lưu trên máy: “… Nhờ bố mẹ, thầy cô gửi cho OnUp ở mục Dữ liệu.”
2. Bố mẹ thấy ở chỗ hay xem: thẻ của con ở Các con có dòng “2 câu Bin báo sai · 1 đã sửa”, mở danh sách; báo cáo tuần có một dòng. Danh sách chuyển từ Dữ liệu về trang của con.
3. Con được hồi âm: câu đã sửa thì lần sau mở app, Kết quả (hoặc Hôm nay) có một dòng “Câu bạn báo ở Toán 4 · Đề 1 đã được sửa. Cảm ơn bạn!” (hiện một lần; localStorage).
4. Chủ app: nút “Chép cho phiên sửa đề” (mã đề, file, `qKey`, câu, lí do, ghi chú) để dán vào lượt PO, QC. “Đã sửa” bấm khi PR sửa đề đã gộp, kèm số PR; gia đình thấy “Đã sửa (11/12)”.
5. Bản lưu trên máy: “Chép để gửi” kèm cách liên hệ (`contactText`, `contactUrl` của js/config.js).

Phạm vi: js/app.js, js/quiz.js (`TXT`), admin.html. Ghi số PR thì thêm cột ở `question_reports` (file `supabase/cap-nhat-ux28.sql`, grant theo cột).

**Chủ app chọn 11/12/2026: làm cả năm ý.** PD chỉnh chữ, vị trí như sau (khung M1–M6):
1. M1 · Gửi xong: bản đám mây “Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong.”; bản lưu trên máy “Cảm ơn bạn! Nhờ bố mẹ hoặc thầy cô gửi câu này cho OnUp.” Cả hai cột `TXT`.
2. M2 · Thẻ của con ở Các con (bản đám mây): dòng nhỏ có lá cờ “An báo 2 câu sai · OnUp đã sửa 1” (chưa sửa câu nào: “· OnUp đang xem”; sửa hết: “· OnUp đã sửa cả 2”), khi con còn câu chờ xem hoặc có câu đổi trạng thái trong 14 ngày. Dòng chỉ để xem; chạm thẻ vẫn mở hồ sơ của con.
   M3 · Hồ sơ của con (báo cáo tuần): mục `#rpReports` “Câu An báo sai” sau “Gợi ý ôn tuần sau”, không in. Mỗi câu: tên đề, câu (tối đa hai dòng), lí do và ngày báo, nhãn “Chờ xem” · “Đã sửa 11/12” · “Giữ nguyên”. Dòng cuối: “OnUp xem từng câu. Câu sửa xong thì An thấy lời cảm ơn khi mở app. Câu đúng rồi thì ghi “Giữ nguyên”.” Cài đặt › Chuyển dữ liệu và sao lưu chỉ còn câu Phụ huynh tự báo khi xem thử.
3. M4 · Hôm nay của con (bản đám mây): câu con báo vừa được ghi “Đã sửa” thì sau lời chào có một dòng `#fixedNote`: “Câu bạn báo ở Toán 9 · Cuối kì I · Đề 2 đã được sửa. Cảm ơn bạn!” (nhiều câu: “3 câu bạn báo đã được sửa. Cảm ơn bạn!”). Mỗi máy hiện một lần (localStorage). Câu “Giữ nguyên” không báo cho con.
4. M5 · Trang admin, tab Câu bị báo: nút chính “Chép cho phiên sửa đề” (chép mọi câu Mới đang lọc: mã đề, file, mã câu, số lượt báo, lí do, ghi chú, chữ câu); mỗi câu “Đã sửa…” (nút thường) hỏi số Pull Request đã gộp vào main (không bắt buộc), rồi “Ghi đã sửa”; “Bỏ qua” đổi chữ thành “Giữ nguyên”. Gia đình thấy ngày đổi trạng thái (“Đã sửa 11/12”), nên chỉ bấm “Đã sửa” khi bản sửa đã lên `main`.
5. M6 · Bản lưu trên máy, Quản trị › Dữ liệu: “Chép rồi gửi cho OnUp:” kèm link `contactText` (`contactUrl` của js/config.js); văn bản chép có dòng liên hệ. Không có cách liên hệ thì “Chép rồi gửi cho người làm đề (Zalo, tin nhắn).”

Máy chủ: `supabase/cap-nhat-ux28.sql` (chạy lại được), sửa cả `schema.sql`: `question_reports` thêm `fixed_pr` (chủ app ghi) và `status_at` (trigger ghi khi `status` đổi; không ai ghi tay); grant `update (status, fixed_pr)` cho `authenticated`, chính sách `qr_update` vẫn chỉ cho chủ app. Chủ app chưa chạy file thì app vẫn chạy: không có ngày “Đã sửa”, không có dòng cho con, trang admin không có ô số PR.

Khung M1–M6 (sáng, tối) ở section [UX28](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=490-6104).

![Khung M1–M6 của UX28](hinh-ux-4x/ux28-khung.jpg)

Xong khi:
- `sh tests/supabase/run.sh` in RLS OK: gia đình không ghi được `fixed_pr`, `status_at`; chủ app ghi được `status`, `fixed_pr`; `status_at` tự ghi khi đổi trạng thái; file cập nhật chạy hai lần không lỗi.
- `tests/supabase/cloud-e2e.js`: con báo một câu, thấy lời cảm ơn mới; trang admin “Chép cho phiên sửa đề” chép đủ các ý; “Đã sửa…” ghi số PR; thẻ của con có dòng “… báo 1 câu sai · OnUp đã sửa 1”; hồ sơ của con có `#rpReports` với nhãn “Đã sửa <ngày>”; con mở lại app thấy `#fixedNote` một lần, lần sau không thấy; `audit` 360px sáng, tối.
- `tests/supabase/admin-test.mjs`, `store-test.mjs` in OK; `tests/e2e.js`: lời cảm ơn của bản lưu trên máy, dòng liên hệ ở Dữ liệu.

#### Ghi nhận khác của đợt 11/12/2026 (lượt PO, nội dung; chưa cần phiên UX)

- **X85. Chủ đề quá ít câu cho “Ôn 10 câu” (Vừa; nội dung).** Tab Bài ôn và thẻ bài chính hiện chủ đề 1–4 câu (“Ôn 4 câu”, “1 câu”). Đếm `ONTAP_SEED_TOPICS` của khối đang bật: lớp 7 cuối kì I có 97 chủ đề, 45 dưới 5 câu; lớp 12 thi tốt nghiệp 149 chủ đề, 117 dưới 5 câu, 48 chỉ 1 câu; lớp 9 cuối kì I 42 chủ đề, 29 dưới 5 câu; lớp 4, 5, 6 cuối kì I: 15, 19, 15 chủ đề dưới 5 câu. Hướng: lượt PO xếp phiên bổ sung câu như 16 phiên BS ngày 4/12/2026, hoặc gộp chủ đề nhỏ vào chủ đề lớn hơn khi ghi `topic`. **PO chốt 16/12/2026:** Phiên UX29 (đoạn dưới); ba phiên BS học kì I cho Toán 9, Ngữ văn 9, lớp 12 (hàng đợi ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); chủ đề học kì I khác và chủ đề của đề thi thử tốt nghiệp để đợt rà sách 2027.
- **X86. Lời dặn của đề có chữ viết cho người làm đề, cho bố mẹ (Nhẹ; nội dung).** Ví dụ `toan7-ck1-de1`: “Chủ đề ghi theo tên bài; Bài 5, Bài 13 ghi gọn.” Thuật ngữ: “cấu trúc đề” ở 196 lời dặn, “vận dụng” 200, “ma trận” 54. Lời dặn Tiếng Anh còn “Every question has an explanation.” (UX24 đã bỏ câu tiếng Việt tương ứng). 10 đề trộn chưa có lời dặn. Hướng: lượt PO thêm vào Quy định chung của các phiên N; một phiên sửa lời dặn đã có. **PO chốt 16/12/2026:** ý “Lời dặn” ở Quy định chung của các phiên N; L56, Phiên 9ac ([SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md)), đã sửa ngày 25/12/2026 (PR #544).
- **X88. Đề trộn làm như thi rút câu tự luận (Vừa).** Đề trộn Toán 7 có câu chứng minh hình học: làm như thi trên điện thoại phải gõ cả bài chứng minh. Hướng: làm như thi thì câu tự luận theo cách làm ra giấy của UX18, hoặc đề trộn không rút tự luận. **PO chốt 16/12/2026:** không thêm phiên; làm như thi đã cho viết câu tự luận ra giấy, tự chấm sau khi nộp (UX18, UX18b); PD xác nhận ở lượt kiểm thử UI3, Logo. **PD xác nhận 16/12/2026** (mục 6): con không phải gõ bài; màn “Xem lại bài làm” còn đếm câu tự luận là câu chưa làm: X95, gộp vào UX29.
- **X89. Một từ cho nhiều thứ (Nhẹ).** “Bài ôn” là tên tab, tên bài ôn dạng trang, trong huy hiệu “Hết bài ôn”; “Ôn luyện”, “Ôn chủ đề”, “Ôn theo chủ đề” là ba cách nói gần nhau. Hướng: chọn khi làm UX26, UX27. **PO chốt 16/12/2026:** gộp vào Phiên UX29 (PD lập bảng từ ở mục 2, ngày 16/12/2026).
- **X90. Màn dài (Nhẹ).** Thẻ kì thi có bốn chip trên hai, ba dòng, thêm dòng tiến độ và danh sách môn; Quản trị › Lịch thi (bản lưu trên máy) 42 hành động một màn. Hướng: nhóm chip, lọc theo khối khi làm phiên Lịch thi sau. **PO chốt 16/12/2026:** chưa làm; xem lại ở đợt UAT sau, khi có phiên Lịch thi. **Xem lại 22/12/2026:** gộp vào X99 (Phiên UX30): gom kì đã qua thì Lịch thi ngắn đi, bớt hành động; bốn chip giữ như cũ.

#### Phiên UX29 · Chủ đề ít câu; một từ cho mỗi thứ (X85, X89, X95, X96; PO chọn 16/12/2026; khung H1–H4)

Ngày 16/12/2026 chủ app giao PO chốt các điểm còn chờ; PO chọn làm phần giao diện của X85 và X89 trong một phiên. PO đếm `ONTAP_SEED_TOPICS` trên `main` `3f2d108`: giữa kì II, cuối năm của khối 4–10, 12 đủ; cuối kì I của khối 4–9, 12 còn 287 chủ đề dưới 10 câu chấm tự động, 126 chủ đề dưới 5 câu; đề thi thử tốt nghiệp có 152 trong 336 chủ đề dưới 10 câu, 117 dưới 5 câu, 48 chủ đề chỉ 1 câu. Ba phiên BS học kì I chỉ bù Toán 9, Ngữ văn 9 và lớp 12 (mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md)); phần còn lại chờ đợt rà sách 2027, nên app phải tự xử lí chủ đề ít câu. PD vẽ khung, viết “Xong khi” và lời giao việc ngày 16/12/2026, trong lượt kiểm thử thiết kế UI3, Logo (mục 6), và gộp thêm hai chỗ lệch của lượt đó (X95, X96); lời giao việc ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md). Phiên sửa `js/`, `css/`; chủ app mở tay sau Phiên 9ad (cũng sửa `js/app.js`) và Merge trước 31/1/2027.

Yêu cầu của PO:
1. Bên “Ôn theo chủ đề” (tab Bài ôn, “Bài ôn của <tên>”): chủ đề dưới 5 câu chấm tự động không có dòng riêng. PD chọn gộp thành một dòng thu gọn cuối nhóm môn (ví dụ “3 chủ đề ít câu, ôn trong đề”) hay không hiện.
2. Chủ đề gợi ý (thẻ Hôm nay, nút vàng của tab Bài ôn; `topicQueue`, `todayPick`): chỉ chủ đề từ 10 câu; kì không còn chủ đề như vậy thì chủ đề 5–9 câu; không còn nữa thì như kì không có chủ đề (`ux22Pick`).
3. Tiến độ và huy hiệu (`topicProgress`, `examProg`, “Hết bài ôn”, thẻ kì thi ở Lịch thi, báo cáo tuần, tin nhắn) chỉ đếm chủ đề có dòng riêng; con đã có huy hiệu vẫn giữ.
4. Kì chỉ có đề thi thử (vào 10, tốt nghiệp; `mockOnly`): PD chọn chỉ có bên “Làm đề như thi” (chủ đề của đề thi thử là bài lẻ của nhiều lớp) hay giữ bên chủ đề theo ý 1–3.
5. Ngưỡng 5 và 10 ghi một chỗ (như `Quiz.TOPIC_N`). Tab Bài ôn vẫn chỉ đọc `ONTAP_SEED_TOPICS`, không tải file câu hỏi. Đề “Ôn chủ đề” mở bằng đường dẫn cũ (`#/chu-de/…`, `#weakTopics`, `#qzTopics`) vẫn làm được với chủ đề ít câu.
6. X89: PD lập bảng từ ở mục 2 (“Bài ôn” là tab; tên gọi bài ôn dạng trang; “Ôn luyện”, “Làm như thi” là cách làm đề; “Ôn chủ đề”, “Ôn theo chủ đề”; huy hiệu “Hết bài ôn”) và chỉ đổi chữ ở chỗ hai thứ khác nhau đang dùng một tên. Không đổi mã huy hiệu (`exam:<mã kì thi>`), khóa lưu, `refId`.
7. Gộp vào phiên này các chỗ lệch PD còn thấy ở lượt kiểm thử UI3, Logo (thẻ “Bạn đã ôn rồi” của đề thi thử 120 phút, lời dặn ngắt sau “Bài 1–”; mục 5) nếu cùng file và không gấp.
8. Không đổi dữ liệu đề, `topic`, kết quả cũ. Chạy cả `tests/supabase/cloud-e2e.js` (báo cáo tuần, thẻ của con).

**PD chọn 16/12/2026** (khung H1–H4; số đếm trên `main` `ac4a71b`; khung vẽ theo hai môn Tin học, Công nghệ của lớp 4, 5 sau Phiên 9ad, phiên đó không đổi số chủ đề):
1. **Ý 1 · Chủ đề dưới 5 câu không có dòng riêng** (H1, H1b). Số câu của một chủ đề là số câu chấm tự động trong cả file câu hỏi của khối, môn (số thứ hai của mục `ONTAP_SEED_TOPICS`, bằng số câu của đề “Ôn chủ đề”), không tính theo từng kì. Ở bên “Ôn theo chủ đề” (tab Bài ôn, “Bài ôn của <tên>”, cả nhóm “Chủ đề khác”, “Môn khác”), cuối mỗi môn (`details.tsub`, sau dòng chủ đề cuối) có một dòng nhỏ không bấm được `p.small.muted.t-few`: “3 chủ đề ít câu, ôn trong đề: Ô nhiễm không khí; Động vật cần gì để sống; Chăm sóc cây trồng, vật nuôi.” Quá 3 tên thì ghi 3 tên đầu (thứ tự danh mục) và “và 3 chủ đề khác”; tên ngăn bằng “; ” (tên có dấu phẩy). `.t-few` như `.t-note` nhưng lề trái 28px như dòng chủ đề, trên 10px, dưới 12px, viền trên `--line`, chữ 14px `--muted`. Môn chỉ còn chủ đề ít câu thì không có `details.tsub`, tên môn vào dòng có sẵn `noTopicNote` (“Công nghệ chỉ có ở Làm đề như thi.”). Dòng `#pModeTxt` của bên chủ đề: “Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu.” (câu “Chủ đề màu vàng nên ôn trước.” giữ như cũ).
2. **Ý 2 · Chủ đề gợi ý.** `topicQueue` chỉ xếp chủ đề có dòng riêng. Gợi ý của Hôm nay và nút vàng “Ôn” là chủ đề đầu hàng trong các chủ đề từ `Quiz.TOPIC_N` (10) câu; kì không có chủ đề như vậy thì chủ đề đầu hàng (5–9 câu); kì không còn chủ đề có dòng riêng thì như kì không có chủ đề (`ux22Pick`). Gần thi giữ `nearPick`. Gợi ý của báo cáo tuần (`weekTips`) đọc cùng hàng.
3. **Ý 3 · Đếm.** Mọi chỗ đếm đọc danh sách đã lọc của `topicsOf` (dòng ngày của nhóm, dòng môn, `topicProgress`, `examProg`, huy hiệu “Hết bài ôn”, `evCountTxt` của thẻ kì thi, báo cáo tuần, tin nhắn), nên luôn cùng số. Cuối kì I: Bin lớp 4 từ 70 còn 55 chủ đề, Na lớp 6 77 còn 62, Mai lớp 7 99 còn 79, An lớp 9 100 còn 67, Linh lớp 12 119 còn 116. Huy hiệu đã có giữ nguyên (`ontap_badges_v1`, mã `exam:<mã kì thi>`).
4. **Ý 4 · Kì chỉ có đề thi thử giữ bên chủ đề theo ý 1–3.** Thi tốt nghiệp còn 219 trong 336 chủ đề (184 chủ đề từ 10 câu); con lớp 12 chỉ thấy môn mình thi (UX20). Thi vào 10 còn 5 chủ đề Ngữ văn (5–9 câu). Gần thi Hôm nay vẫn gợi ý đề thi thử (`ux22Pick`).
5. **Ý 5 · Ngưỡng, link cũ.** `Quiz.TOPIC_MIN = 5` đặt cạnh `Quiz.TOPIC_N` (js/quiz.js). Tab Bài ôn vẫn chỉ đọc `ONTAP_SEED_TOPICS`. `renderTopic` không đổi: `#/chu-de/…` của chủ đề ít câu vẫn mở được (từ `#weakTopics`, `#qzTopics`, link đã lưu). Nút ghi số câu thật, n = min(10, số câu của chủ đề): `TXT.topicGo(t, n)` “Ôn 3 câu: Ô nhiễm không khí” (tiếng Anh “Practise 3 questions: …”), nút của `#weakTopics` “Ôn 3 câu”; dòng `#weakMore` “Mỗi lần tối đa 10 câu của chủ đề đó, …”.
6. **Ý 6 · X89, đổi chữ theo bảng từ ở mục 2.**
   - Bài ôn dạng trang là “bộ ôn”: dòng ngày của nhóm “1 bộ ôn” (`topicGroups`), `evCountTxt` “1 bộ ôn · …”, `countTxt` “1 bộ ôn tự chọn”; Quản trị › sửa kì thi (`pickBoxHTML`, `wirePickBox`): nhóm “Bộ ôn”, tiêu đề “Bộ ôn và đề cho kì này”, ô tìm “Tìm bộ ôn, đề”, `#ePickScope` “Đang hiện bộ ôn và đề của …”, `#eNone` “Không có bộ ôn hay đề nào khớp …”, “Chưa có bộ ôn hay đề nào cho khối này.”; `renderPlay` “Không tìm thấy bộ ôn”, “Bộ ôn này không có trong app, hoặc đã được bỏ đi.”; `TXT.appOpening` “Đang mở bộ ôn…” (“Opening the practice set…”), câu hỏi của `TXT.appLeavePlay` “Rời bộ ôn?” (“Leave this practice set?”); dòng của tab Kết quả “Bộ ôn IOE và bộ ôn giữa kì I chỉ gửi về điểm tổng.”
   - Lí do của `ux22Pick`: mọi đề “Đề này 25 câu, bạn chưa làm.”; bộ ôn “Bộ ôn này bạn chưa làm.”; đề trộn “Mỗi lần 25 câu khác, câu bạn hay sai được hỏi lại.” (bỏ chữ “bộ”).
   - Giữ: “Bài ôn” của tab, “Bài ôn lớp 4”, “Bài ôn của <tên>”, “Hết bài ôn”, “Sửa ngày, bài ôn”, “Bài ôn chưa làm”, “Chưa có bài ôn…”, số đếm chung “13 bài ôn”; “Ôn theo chủ đề”, “Ôn chủ đề”, “Ôn luyện”, “Làm như thi”. Không đổi mã huy hiệu, khóa lưu, `refId`, `label` đã lưu, tên trong `data/modules.js`.
7. **Ý 7 · Gộp từ kiểm thử UI3, Logo** (mục 6): X95, X96 dưới đây, và lời dặn ngắt sau “Bài 1–” (ghi ở mục 5 từ 9/12/2026, lượt này còn thấy): `nb()` giữ liền “Bài N” (khoảng trắng không ngắt trước số) và khoảng số “1–37” (U+2060 sau gạch nối nằm giữa hai số), sửa cả hai bản (js/app.js, js/quiz.js), dùng cho lời dặn ở màn mở đề (đoạn trong `.hero` và `#qNote`) và dòng “Phạm vi:” của chi tiết kì thi. Ở 360px lời dặn của “Toán 4 · Cuối kì I · Đề 1” xuống dòng trước “(Bài 1–37)” (H4); ở 390px không đổi. `nbNum` và hai bản của bài ôn l4, l6 không đổi.

**X95. “Xem lại bài làm” đếm câu tự luận là câu chưa làm (Nhẹ; An, Linh; đề trộn, đề thi thử có tự luận).** Làm như thi “Toán 7 · Cuối kì I · Đề trộn”, còn 3 câu chấm tự động và 2 câu tự luận trống: `#qzRecap` ghi “Bạn còn 5 câu chưa làm.”, còn hộp nộp bài ghi “Còn 3 câu chưa làm, sẽ tính là sai. 2 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.” (UX18, X56). Con tưởng phải viết đủ 5 câu. Sửa: làm như thi, dòng của `#qzRecap` ghép như `leftAsk`: `recapLeft(a)` (a: câu chấm tự động còn trống) rồi `essayLeft(e)`; a = 0 thì chỉ có `essayLeft(e)`; nút “Làm tiếp N câu” giữ N là mọi câu còn trống (vòng làm tiếp vẫn qua câu tự luận để con viết nếu muốn). Ôn luyện giữ như cũ. Chữ có sẵn ở hai cột `TXT`. Khung H3.

**X96. Thẻ “Hôm nay bạn đã ôn xong.” với đề thi thử (Vừa; An, Linh, Mẹ Hạnh).** Ghi ở mục 5 từ 8/12/2026; lượt này dò lại trên `ac4a71b`. An làm như thi “Ngữ văn 9 · Thi thử vào 10 · Đề 1” hết 118 phút (phần app chấm 2,5/3, tự chấm 4,5): thẻ ghi “Hôm nay: 1 bài · 90 phút · đúng 83%”, tin nhắn tuần “90 phút” nhưng “gần nhất 7/10”. An làm ra giấy “Toán 9 · Thi thử vào 10 · Đề 1” (chỉ có kết quả tự chấm, 7,5/10): Hôm nay vẫn “Hôm nay ôn gì?”, chuỗi ngày ôn không tính ngày đó, dù con làm cả đề 120 phút. Sửa (khung H2):
1. Số phút (`weekStats`: Hôm nay, báo cáo tuần, tin nhắn): một lần làm đề có giờ tính tối đa bằng số phút của đề, nếu lớn hơn 90 (`max(MAX_SECS, minutes × 60)`); còn lại giữ 90 phút.
2. Điểm: hôm nay có đề tính điểm thì phần điểm của thẻ là “đề thi thử ” và chữ của `bigLast` cho các đề tính điểm làm hôm nay: “đề thi thử 7/10”, “đề thi thử 7,5/10 (tự chấm)”, chưa tự chấm “đề thi thử 2,5/3 điểm phần app chấm”. Không có thì như cũ.
3. Đề chỉ có tự luận: kết quả tự chấm tính là đã ôn ở thẻ đã ôn (`did`) và mọi chỗ đếm ngày ôn (chuỗi ngày ở Hôm nay và Kết quả, hàng T2–CN, huy hiệu chuỗi `bestStreak`, số ngày ôn của báo cáo tuần). Điểm trung bình, số bài đúng không đổi (`graded` giữ nguyên).
4. (thêm ngày 22/12/2026, đợt UAT mọi vai) Khu phụ huynh cũng vậy. An làm trọn đề Toán ở trên, lưu điểm tự chấm 7/10: thẻ của An ghi “0 bài hôm nay”; tin nhắn tuần ghi “Chưa làm bài nào trong 7 ngày qua.” ngay trên dòng “Thi thử vào 10: 1/16 đề, gần nhất 7/10 (tự chấm).”; gợi ý ghi “bắt đầu lại nhẹ nhàng”; tab Kết quả ghi “1 bài đã làm”, “0 bài trong 7 ngày”. Đề chỉ có tự luận tính là một bài ở mọi chỗ đếm số bài: thẻ của con, `weekStats` (báo cáo, tin nhắn, “Số bài từng ngày”), “bài trong 7 ngày”. Số phút lấy từ `s` của kết quả tự chấm (Phiên 9af lưu; kết quả cũ `s: 0` thì không ghi phút).

Khung H1–H4 (sáng, tối) ở section [UX29](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=665-6735): H1 tab Bài ôn của Bin, đầu nhóm và dòng môn chỉ đếm chủ đề từ 5 câu; H1b mở Khoa học, Tin học: dòng “… chủ đề ít câu, ôn trong đề”, “Công nghệ chỉ có ở Làm đề như thi.”, “1 bộ ôn”; H2 Hôm nay của Linh sau đề thi thử 120 phút (X96); H3 “Xem lại bài làm” đếm riêng câu tự luận (X95); H4 màn mở đề ở 360px (lời dặn). Thẻ ghi chú cạnh khung tóm tắt các ý PD chọn và bảng từ.

![Khung H1b, H2, H3, H4 của UX29 (sáng, tối)](hinh-ux-4x/ux29-khung.jpg)

Xong khi:
- `tests/e2e.js` có bước mới “few-question topics, one word per thing (UX29)” (mục 4 của tests/README.md), chạy sau Phiên 9ad:
  - Bin lớp 4, tab Bài ôn, bên chủ đề, nhóm cuối kì I: không còn dòng chủ đề dưới 5 câu; dòng ngày “… · 55 chủ đề”, tiến độ “…/55 chủ đề”; Khoa học “9 chủ đề” với dòng `.t-few` như ý 1; Tin học “1 chủ đề” với “6 chủ đề ít câu, ôn trong đề: Phần cứng và phần mềm; Gõ bàn phím đúng cách; Thông tin trên trang web và 3 chủ đề khác.”; “Công nghệ chỉ có ở Làm đề như thi.”; nhóm “Chủ đề khác” ghi “1 bộ ôn”; ba nhóm IOE “Tự chọn” ghi “· 1 bộ ôn”.
  - Lịch thi của Bin: thẻ cuối kì I “55 chủ đề · 15 đề”; huy hiệu “Hết bài ôn” ghi “Ôn …/55 chủ đề hoặc làm …/15 đề”; báo cáo tuần của Bin cũng đếm 55. Bin ôn hết 55 chủ đề có dòng thì có huy hiệu “Hết bài ôn” của kì (chúc mừng một lần); huy hiệu đã có không mất.
  - Gợi ý: nhóm cuối kì I của Bin gợi ý chủ đề từ 10 câu. Kì tự tạo ở Quản trị › Lịch thi chỉ gắn hai đề Tin học 4 cuối kì I: Hôm nay gợi ý “Bài trình chiếu” (6 câu, nút “Ôn 6 câu”); chỉ gắn hai đề Công nghệ 4 cuối kì I: Hôm nay gợi ý một đề (“Đề này 12 câu, bạn chưa làm.”).
  - `#/chu-de/4/khoahoc/Ô nhiễm không khí` mở đề 3 câu; `#weakTopics`, `#qzTopics` có “Ôn 3 câu”, “Ôn 3 câu: Ô nhiễm không khí”.
  - X89: các chữ ở ý 6 (Quản trị › sửa kì thi; bộ ôn trong khung lúc mở và hộp rời; lí do của `ux22Pick`); `grep` chuỗi hiện ra trong js/ không còn “Bài ôn dạng trang”, “Bài này … câu”, “một bộ … câu”.
  - X95: con lớp 7 làm như thi “Toán 7 · Cuối kì I · Đề trộn”, để trống vài câu chấm tự động và câu tự luận: `#qzRecap` ghi số câu chấm tự động còn trống và số câu tự luận, cùng số với hộp nộp bài; đề tính điểm có tự luận (bước UX18) cũng vậy.
  - X96: An làm ra giấy “Toán 9 · Thi thử vào 10 · Đề 1”, tự chấm 7,5/10 sau 115 phút: “Hôm nay bạn đã ôn xong.”, “Hôm nay: 1 bài · 115 phút · đề thi thử 7,5/10 (tự chấm).”, chuỗi ngày ở Hôm nay, Kết quả có ngày đó; tab Kết quả “1 bài trong 7 ngày”; khu phụ huynh: thẻ của An “1 bài hôm nay”, tin nhắn “Làm 1 bài, ôn 1/7 ngày, 115 phút.”, không có “Chưa làm bài nào”. An làm như thi “Ngữ văn 9 · Thi thử vào 10 · Đề 1” hết 118 phút, tự chấm 4,5: “Hôm nay: 1 bài · 118 phút · đề thi thử 7/10.”; báo cáo tuần, tin nhắn ghi 118 phút. Một lần làm đề 40 phút để quên 3 giờ vẫn tính 90 phút.
  - Lời dặn: ở 360px “Bài 1–37” trong lời dặn của “Toán 4 · Cuối kì I · Đề 1” nằm trên một dòng (đo bằng `getClientRects` của đoạn chữ đó); “Phạm vi:” của chi tiết kì thi cũng vậy.
- Các bước đang có của `tests/e2e.js` đếm chủ đề, ghi “bài ôn” cho bộ ôn, đọc dòng `#qzRecap` hay thẻ đã ôn sửa theo chữ, số mới; 360px sáng, tối `audit` sạch; `tests/supabase/cloud-e2e.js` in CLOUD E2E OK (báo cáo tuần, thẻ của con).
- Chi tiết vào mục 9 của docs/TINH-NANG.md (9.7, 9.11, 9.15, 9.17, 9.22), bước kiểm thử vào mục 4 của tests/README.md; CLAUDE.md thêm `Quiz.TOPIC_MIN`, quy tắc “bộ ôn” (trỏ bảng từ ở mục 2 của file này), `nb()` giữ liền “Bài N” và khoảng số (kiểm thử đọc chữ bỏ U+2060).

#### Phiên UI3b · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG (X92–X94; PD tìm ra khi kiểm thử thiết kế UI3, Logo, 16/12/2026; cả bốn bài ôn dạng trang, chủ app duyệt 17/12/2026)

Đo trên `main` `ac4a71b` (mục 6). Ba chỗ có từ trước UI3 (màu cũ cũng khoảng 1,7–1,9:1 và 1,3:1), UI3 giữ nguyên; không gấp, làm trước khi mời gia đình dùng thử (tháng 3/2027). Ngày 17/12/2026 chủ app duyệt sửa cả bốn bài ôn dạng trang (`modules/`) trong phiên này (đoạn “Bốn bài ôn dạng trang” dưới X93).

**X92. Viền focus vàng khó thấy ở giao diện sáng (Vừa; Linh, An dùng bàn phím trên máy tính; Mẹ Hạnh).** Viền `:focus-visible` 3px `--sun` #f2a900 trên nền giấy #f4f1ea là 1,78:1, trên thẻ trắng 2,01:1 (WCAG 2.2, tiêu chí 1.4.11, 2.4.13: từ 3:1). Trong thẻ chính nền `--brand` đạt 4,76:1; giao diện tối đạt 7,97–11,19:1. Đề xuất: token mới `--focus` cho màu viền: sáng `var(--ink)` (14,6:1 trên giấy, 16,5:1 trên thẻ trắng), tối `var(--sun)`; trong `.hero` ở cả hai giao diện `--focus: var(--sun)` (4,76:1 trên `--brand`, 7,97:1 trên `--brand-soft`). Giữ 3px, cách 2px. Chủ app muốn giữ màu vàng thì làm viền hai lớp: vàng 3px, ngoài thêm `box-shadow` 2px `--ink`.

**X93. Viền ô nhập quá nhạt (Vừa; Mẹ Hạnh, Bố Tuấn: đọc ngoài nắng, mắt kém; Linh).** `input`, `select`, `textarea` viền 1px `--line`: sáng 1,37:1 trên thẻ trắng, tối 1,31:1 (cần từ 3:1 để thấy đâu là ô gõ, tiêu chí 1.4.11). Gặp ở đăng nhập, Tài khoản, Quản trị, ô tìm đề, hộp báo câu sai, trang admin. Đề xuất: token mới `--field` cho viền ô nhập: sáng #8a8377 (3,75:1 trên trắng, 3,33:1 trên giấy), tối #6b7876 (3,61:1 trên `--surface`, 4,01:1 trên `--bg`). `--line` giữ cho đường kẻ, viền thẻ, viền nút (trang trí, nút đã có chữ).

**Bốn bài ôn dạng trang (X92, X93; chủ app duyệt 17/12/2026; đo trên `main` `5ea2aff`).** Mỗi bài có bộ màu riêng trong `<style>` (`:root`, hai khối tối), nên mỗi bài thêm hai token như app:
- **Viền focus:** luật `:focus-visible` của `button`, `textarea`, `input` (l4, l6 thêm `summary`; ioe-6 thêm `select`; ioe thêm `label.btn:focus-within`) dùng 3px `--sun` #f5b700: giao diện sáng 1,65–1,67:1 trên nền, 1,80:1 trên thẻ trắng. Trong thẻ đầu `.hero` (nền màu của bài: `--sea` ở ioe-4, ioe-6; `--acc` theo môn đang chọn ở l4, l6) sáng 2,99–5,55:1 (thấp nhất ở môn Khoa học), tối 1,10–1,34:1, gần như không thấy vì thẻ đầu ở giao diện tối có nền sáng. Đề xuất: `--focus` sáng `var(--ink)` (13,0–16,5:1), tối `var(--sun)` (11,8–12,0:1); trong `.hero` `--focus` là màu chữ của thẻ ở cả hai giao diện, `var(--on-sea)` (ioe) hay `var(--on-acc)` (l4, l6): sáng 5,38–9,99:1, tối 8,87–10,80:1.
- **Viền ô viết đoạn văn** (`textarea` của mục `writing`): `--line` 1,30–1,32:1 (sáng), 1,47–1,62:1 (tối). Đề xuất `--field` theo tông của từng bài (lấy từ `--muted` của bài), sáng / tối: ioe-4 #7b8f8e / #607774, ioe-6 #828ba0 / #647089, l4, l6 #838b95 / #666f78 (sáng từ 3,41:1 trên thẻ trắng, 3,15:1 trên nền; tối từ 3,21:1 trên thẻ, 3,59:1 trên nền). Ô điền `.blank` (viền dưới 3px `--pick`) giữ nguyên.
- Chỉ đổi CSS: phần dữ liệu của bài giữ nguyên (`node tests/so-du-lieu-bai-on.js` in `DU LIEU BAI ON OK`).

**X94. Manifest khai chữ ô là biểu tượng app (Nhẹ; gia đình cài app lên máy).** `manifest.webmanifest` có ba PNG (192, 512, maskable 512) và `icons/icon.svg` (`sizes: "any"`, `purpose: "any"`). Chữ ô là favicon, theo trang Branding chỉ dùng dưới 32px (khung 07); trình duyệt máy tính, Android có thể chọn SVG “any” làm biểu tượng khi cài, nên màn hình chính, danh sách ứng dụng có thể hiện chữ ô thay cho logo đầy đủ. Đề xuất: bỏ mục `icon.svg` khỏi `icons` của manifest. Favicon giữ qua `<link rel="icon">` trong `index.html`; file giữ trong `FILES` của `sw.js`, không phải tăng `VERSION` (manifest lấy theo nguồn của trang).

![X92, X93 hiện nay và đề xuất (chèn thử CSS vào app, chưa sửa code)](hinh-ux-4x/ui3b-de-xuat.jpg)

Xong khi:
- Bước offline của `tests/e2e.js` (hoặc bước mới “focus ring and field borders (UI3b)”, mục 4 của tests/README.md) kiểm ở 360px sáng và tối: màu viền focus khi Tab tới nút, link, ô nhập có tương phản từ 3:1 với nền ngay sau nó (nền giấy, thẻ trắng, thẻ chính); viền của `input`, `select`, `textarea` từ 3:1 với nền thẻ; `manifest.webmanifest` chỉ có biểu tượng PNG.
- Ảnh 360px sáng, tối: Tài khoản › Đổi mã PIN (ô đang focus), màn mở đề (thẻ cách làm đang focus); trang admin 1366 × 768 (ô tìm); `audit` sạch; `tests/supabase/cloud-e2e.js` in CLOUD E2E OK (trang admin dùng chung css/app.css).
- Bốn bài ôn dạng trang, mở trong khung của app ở 360px sáng và tối: viền focus của nút trong thẻ đầu `.hero` (mọi màu môn của l4, l6), nút ngoài thẻ và ô viết đoạn văn từ 3:1 với nền ngay sau nó; viền ô viết từ 3:1; `node tests/so-du-lieu-bai-on.js` in `DU LIEU BAI ON OK`; các bước của bài ôn (mục 4.11, 4.12, 4.19–4.21 của tests/README.md) vẫn OK.
- CLAUDE.md ghi hai token mới ở “Quy ước code” và quy tắc viền của bài ôn ở “Hợp đồng giữa bài ôn và app”; chi tiết vào mục 9.22, 9.4 của docs/TINH-NANG.md.

### Đợt UAT 22/12/2026 · X97–X104 (Phiên UX30, K7; chủ app chọn cả hai 22/12/2026)

Cách chạy ở mục 3 (đoạn “Đợt UAT 22/12/2026”). Mỗi vấn đề có đề xuất ban đầu; cách làm đã chốt, ảnh đề xuất và “Xong khi” ở đoạn “PO chốt ngày 22/12/2026” cuối mỗi phiên. Không có khung Figma: ảnh đề xuất chụp từ bản nháp của PO, chữ và số đúng như phần chốt. Lời giao việc: UX30 ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md), K7 ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md).

![Phụ huynh: thẻ của con, tin nhắn tuần, lịch thi, nhập đề](hinh-ux-4x/uat-22-12-phu-huynh.jpg)

![Con: kết quả một chủ đề, chủ đề hay sai, câu nối cột, công thức tách dòng](hinh-ux-4x/uat-22-12-con.jpg)

#### Phiên UX30 · Phụ huynh đọc đúng lúc, con ôn liền mạch (X97–X100, X102–X104)

Hạn: sau UX29, trước 28/2/2027 (trước khi mời gia đình dùng thử). Sửa `js/app.js`, `js/quiz.js`, `css/app.css`: chủ app mở tay và Merge.

**X97. Gợi ý của báo cáo tuần không theo lúc gần thi (Vừa; Mẹ Hạnh, Bố Tuấn).**
- Ngày 22/12 kì cuối kì I của An đang diễn ra. Hôm nay của An ghi “Làm một đề như thi”. Tin nhắn gửi bố mẹ lại ghi “Chủ đề chưa ôn của Kiểm tra cuối học kì I: …; …; … và 97 chủ đề khác.” Bin còn 6 ngày: “… và 66 chủ đề khác”; Linh: 116.
- Con đã làm hết 16 đề của kì vẫn “… và 83 chủ đề khác”, vì chỉ lượt “Ôn chủ đề” mới tính.
- Câu “Sắp thi: làm ít nhất một đề …” có sẵn, nhưng đứng cuối và chỉ hiện khi kì chưa bắt đầu, nên không vào tin nhắn (`weekTips`, `reportMsg`).
- Đề xuất: kì đang diễn ra hoặc còn từ 14 ngày trở xuống (`isNear`) thì gợi ý một đề như thi của môn chưa làm đề nào, cùng bài với Hôm nay (`nearPick`), rồi chủ đề hay sai. Xa thi thì ba chủ đề kế tiếp (đầu hàng `topicQueue`), không ghi số chủ đề còn lại.

**X98. “Chủ đề hay sai” gồm cả chủ đề chỉ sai một câu (Vừa; mọi cấp, Phụ huynh).**
- Vy ôn “Mệnh đề và tập hợp” lần đầu, đúng 9/10, được khen “Xuất sắc”. Tab Kết quả xếp chủ đề đó vào “Chủ đề hay sai · 1 câu sai”, kèm nhãn “Đã ôn lại ✓” dù chưa ôn lại lần nào. Bin làm Tiếng Việt đúng 24/25: tin nhắn gửi bố mẹ ghi “Chủ đề hay sai: Đơn vị đo; Chính tả; …”.
- Lí do: `weakTopicsOf`, `wrongTopics` đếm từ một câu; `redone` nhận cả chính lượt có câu sai đó.
- Đề xuất: sai từ 2 câu trong khoảng đang xem mới gọi là hay sai. Đã đạt 80% ở một lượt làm sau lần sai gần nhất thì bỏ khỏi báo cáo, ở tab Kết quả xuống cuối với nhãn “Đã ôn lại ✓”. Không còn chủ đề nào thì “Chưa có chủ đề nào sai từ 2 câu.”

**X99. Lịch thi của Phụ huynh mở ra ở tháng 9 (Vừa; Mẹ Hạnh).**
- Nhà ba con, 360 × 740: kì chưa qua đầu tiên cách đầu trang 2,1 màn ngày 22/12/2026, 4,2 màn ngày 10/3/2027, 6,5 màn ngày 20/5/2027; cả trang 8 màn. Kì đã qua vẫn có “Trường đã báo lịch? Sửa ngày”, chữ mờ 2,47:1. Lịch thi của con đã ẩn kì đã qua.
- Đây là màn gia đình có con lớp 5, 9, 12 vào sửa ngày theo đề chung của Sở.
- Đề xuất: kì đã qua gom vào một dòng thu gọn ở đầu, “Đã qua · 5 kì”; trong đó chỉ có link “Sửa”, chữ đủ tương phản. Làm cả lịch cả năm của phụ huynh, quản trị bản lưu trên máy (`renderCalendar`; nhà chín con ở chín khối dài 12,9 màn). Việc này cũng bớt số hành động mà X90 ghi.

**X100. Ôn xong một chủ đề không có đường sang chủ đề kế tiếp (Vừa; mọi cấp).**
- Mai ôn “Nguyên tố hoá học” (KHTN 7), đúng 10/10: nút vàng duy nhất là “Làm lại”. Sang chủ đề kế tiếp của môn mất 4 chạm: “Về trang chính”, tab Bài ôn, mở KHTN, chọn chủ đề. Bấm Back về tab Bài ôn thì KHTN đã thu lại, Toán đang mở.
- Từ 9/1/2027 khối nào cũng xa thi, ôn chủ đề là việc hằng ngày.
- Đề xuất, màn kết quả của lượt “Ôn chủ đề”: đúng hết thì nút chính “Ôn tiếp: <chủ đề>”; có câu sai thì nút chính giữ “Ôn lại N câu sai”, nút phụ là “Ôn tiếp: <chủ đề>”. “Làm đề khác”, “Làm lại” thành link “10 câu khác của chủ đề này”. Chủ đề kế tiếp: chủ đề chưa ôn đứng sau trong cùng môn, cùng kì; hết môn thì đầu hàng `topicQueue`. Tab Bài ôn nhớ môn vừa mở trong lần mở app.

**X102. Số và đơn vị, khoảng, toạ độ bị tách hai dòng; chỉ số dưới viết bằng gạch dưới (Nhẹ; lớp 9–12).**
- Đo ở 360px: 542 chỗ số đứng cuối dòng, đơn vị xuống dòng sau (“6” rồi “cm”), 124 chỗ khoảng, toạ độ bị tách (“(−∞;” rồi “2]”), ở 545 câu (3,6%), nhiều nhất lớp 12 (180 câu). 68 câu Vật lí, Hoá học, Sinh học, Công nghệ ghi “F_ms”, “U_AB”, “m_A”.
- Đề xuất: `nbNum` giữ liền số với đơn vị ngay sau và giữ liền khoảng, toạ độ ngắn (tới 16 kí tự); khi hiện ra, “F_ms” thành chữ nhỏ dưới dòng (`<sub>`, sau `esc()`). Dữ liệu, `Quiz.key`, `Quiz.text`, `aria-label` giữ nguyên.

**X103. Hai màn còn hai nút vàng (Nhẹ; Phụ huynh).** Cài đặt của Khu phụ huynh: “Thêm vào lịch điện thoại”, “+ Nhập đề”. Trang chính của phụ huynh bản lưu trên máy: “Tải file sao lưu”, “Thêm vào lịch điện thoại”. Đề xuất: Cài đặt không có nút vàng (các việc đều tùy chọn); trang chính giữ “Tải file sao lưu”.

**X104. Form thêm hồ sơ con chọn sẵn “Lớp 4” (Nhẹ; Mẹ Hạnh).** Con lớp 9 mà quên đổi ô Khối thì hồ sơ thành lớp 4, con vào app thấy bài lớp 4. Đề xuất: ô Khối để “Chọn khối”; chưa chọn mà bấm “Tạo hồ sơ” thì nhắc.

**PO chốt ngày 22/12/2026** (chủ app chọn phiên này; PO dựng thử trên một bản nháp ngoài repo để đo và chụp; chỗ nào khác đề xuất ở trên thì theo phần này):

![Đề xuất UX30, phụ huynh: gợi ý lúc sắp thi, kì đã qua gom một dòng, ô Khối](hinh-ux-4x/ux30-de-xuat-phu-huynh.jpg)

![Đề xuất UX30, con: ôn tiếp chủ đề kế tiếp, môn vừa ôn còn mở, đã ôn lại](hinh-ux-4x/ux30-de-xuat-con.jpg)

1. **X97 · Gợi ý theo lúc** (`weekTips`; dùng cho tin nhắn và mục “Gợi ý ôn tuần sau”).
   - Gần thi (`isNear` của kì gần nhất) và kì có đề làm như thi (`nearPick` khác null): một câu thay cho “Chủ đề chưa ôn của …”: “Sắp thi: mỗi môn làm ít nhất một đề như thi. Môn chưa làm: Toán, Tiếng Anh, Lịch sử và Địa lí, còn 3 môn nữa.” (kì đang diễn ra: “Đang thi: …”; `ms` với 3, 2, 1 tên môn). Môn chưa làm là môn chưa có lượt `exam` trong 14 ngày, đúng điều kiện, thứ tự của `nearPick`: tách phần tính theo môn của `nearPick` thành một hàm dùng chung.
   - Môn nào cũng đã làm: “Sắp thi: môn nào cũng đã làm đề như thi. Làm thêm một đề Tiếng Anh, lần gần nhất đúng 64%.” (môn `nearPick` chọn).
   - Đã có câu trên thì bỏ “Tuần này chưa ôn …”, “Sắp thi: làm ít nhất một đề ở chế độ …”; câu về ngày ôn bỏ số phút: “Cố gắng ôn ít nhất 5 ngày một tuần, thay vì làm dồn một buổi.”
   - Xa thi: “Chủ đề nên ôn tiếp: Toán · Làm tròn số; Tiếng Anh · Unit 1 · My Friends; Khoa học · …”: ba chủ đề kế tiếp theo đúng cách chọn của Hôm nay (`topicQueue`, sau UX29), không ghi số chủ đề còn lại.
   - Kì chỉ có đề thi thử (thi vào 10, thi tốt nghiệp) giữ như cũ.
2. **X98 · Hay sai từ 2 câu** (`weakTopicsOf`, hằng `WEAK_MIN = 2`).
   - Xét các câu sai của một chủ đề trong khoảng đang xem (30 ngày ở tab Kết quả, 7 ngày ở báo cáo). “Lượt đạt” là lượt “Ôn chủ đề” làm hết của chủ đề đó, đúng từ 80%, làm sau lần sai đầu tiên; lấy lượt gần nhất.
   - Sau lượt đạt còn từ 2 câu sai (không có lượt đạt: có từ 2 câu sai): là chủ đề hay sai, ghi số câu đó.
   - Không thì: trước lượt đạt có từ 2 câu sai và lượt đạt trong 7 ngày qua thì tab Kết quả xếp cuối, nhãn “Đã ôn lại ✓”. Còn lại không hiện.
   - Báo cáo tuần (`#rpTopics`, gợi ý “Ôn lại chủ đề hay sai”) và tin nhắn dùng cùng danh sách, chỉ lấy chủ đề hay sai. Không có thì `#rpTopics` ghi “Không có chủ đề nào sai từ 2 câu trở lên.”, tin nhắn bỏ dòng đó. `#qzTopics` ở màn kết quả giữ như cũ.
3. **X99 · Kì đã qua gom một dòng** (`parentCalendar`; `renderCalendar` của phụ huynh, quản trị bản lưu trên máy; danh sách ở tab Lịch thi của quản trị bản lưu trên máy).
   - `details.grp#pastEv` đứng đầu, thu gọn: “Đã qua · 5 mục” (cả mốc năm học). Thẻ trong đó không có nhãn “Dự kiến”, không có “Trường đã báo lịch? Sửa ngày”; ở Khu phụ huynh dưới thẻ chỉ có link “Sửa”.
   - Chữ của kì đã qua dùng `--muted`, không làm mờ cả thẻ (bỏ `opacity` của `.ev.past`), tương phản từ 4,5:1. Không có kì đã qua thì không có dòng này. Lịch thi của con giữ như cũ.
4. **X100 · Ôn tiếp** (màn kết quả của lượt “Ôn chủ đề” làm hết, chỉ học sinh).
   - App đưa cho `Quiz.run` hàm `opts.nextTopic()` → `{ href, t }` hoặc null, gọi sau khi đã lưu lượt vừa làm. Chủ đề kế tiếp: ở kì của bài chính Hôm nay nếu kì đó có chủ đề này (không thì kì chưa qua đầu tiên có nó), cùng môn: chủ đề chưa ôn đầu tiên đứng sau, hết thì quay lại từ đầu môn. Môn đã ôn hết thì đầu hàng `topicQueue`, tên kèm môn (“Toán · Làm tròn số”). Không còn chủ đề nào thì null, các nút như cũ.
   - Đúng hết: nút chính `a#qzNext` “Ôn tiếp: Nguyên tử”, link `#qzAgain` “10 câu khác của chủ đề này” (kho chỉ có từng ấy câu: “Làm lại”). Có câu sai: nút chính `#qzRetry` “Ôn lại 2 câu sai”, nút phụ `#qzNext`, link `#qzAgain`. Lượt “Ôn lại câu sai” của chủ đề đó cũng vậy. Lượt dừng giữa chừng giữ nút như cũ.
   - Tiếng Anh: “Next: Unit 2 · …”, “10 more questions on this topic”.
   - `#qzNext` vào thẳng câu 1 và thay mục lịch sử (`location.replace`), nên Back về màn trước lượt đầu tiên (tab Bài ôn, Hôm nay).
   - Tab Bài ôn nhớ nhóm kì và môn của dòng chủ đề vừa chạm (trong bộ nhớ, đến khi đóng app): môn đó mở sẵn, trang cuộn tới tên môn. Môn có nút vàng vẫn mở như cũ.
5. **X102 · Giữ liền số và đơn vị** (`nbNum` của js/quiz.js; thêm ba việc, chạy sau `esc()`).
   - Số và đơn vị ngay sau nó (cm, m², kg, giờ, phút, °C, V, Ω, N, J, W, Pa, Hz, mol, GB, đồng, %…): khoảng trắng không ngắt, khi sau đơn vị không còn chữ hay số.
   - Khoảng, toạ độ trong ngoặc có dấu “;”, dài tới 16 kí tự: các khoảng trắng bên trong không ngắt.
   - “F_ms”, “U_vào1”, “qV_M” hiện chữ nhỏ dưới dòng (`<sub>`, cỡ `max(13px, .75em)`, không làm cao dòng): một chữ cái Latinh hay Hi Lạp (có thể thêm một chữ hoa hoặc “đ”), gạch dưới, một đến năm chữ, số. Không đổi kiểu gen (“A_B_”, “A_bb”), tên biến (“so_ban”, “ma_lop”), chỗ trống `___`.
   - Hai chỗ gán bằng `textContent` (`.mt-to` của câu nối cột) đổi sang `innerHTML` sau `esc()`. Dữ liệu, `Quiz.key`, `Quiz.text`, `aria-label`, cách chấm giữ nguyên. Hai bài ôn l4, l6 giữ biểu thức cũ (sửa câu “đổi biểu thức thì sửa cả ba chỗ” ở CLAUDE.md).
6. **X103 · Một nút vàng.** `#rmAdd` “Thêm vào lịch điện thoại” là nút nền nhạt ở mọi chỗ; “+ Nhập đề” ở Cài đặt là `btn sm`.
7. **X104 · Chọn khối.** Hồ sơ mới (cả hai bản): ô Khối mở ở “Chọn khối” (`required`, không chọn lại được). Sửa hồ sơ như cũ.

Đo trên bản nháp: kì chưa qua đầu tiên của Lịch thi Phụ huynh nằm trong màn đầu (542px) ở cả ba ngày 22/12/2026, 10/3/2027, 20/5/2027; số tách khỏi đơn vị từ 542 chỗ còn 0, khoảng, toạ độ bị tách từ 124 chỗ còn 7 (dài hơn 16 kí tự); 15 348 câu ở 360px không câu nào tràn, đè chữ.

**Xong khi:**
- Bước mới “advice near exams, past exams folded, next topic (UX30)” của `tests/e2e.js`, bản lưu trên máy, 360 × 740 sáng và tối, ngày đặt bằng `setSystemTime`:
  - X97: Bin lớp 4, ngày 22/12/2026, đã làm như thi Tiếng Việt: tin nhắn có đúng câu “Sắp thi: …” ở ý 1, không có “chủ đề khác”, “20–30 phút”; ngày 30/12: “Đang thi: …”; đủ bảy môn đã làm như thi: “Làm thêm một đề …”; ngày 20/1/2027: “Chủ đề nên ôn tiếp: …”, chủ đề đầu là chủ đề Hôm nay gợi ý; tin nhắn không quá 600 kí tự.
  - X98: một lượt “Ôn chủ đề” 9/10 thì chủ đề không vào danh sách; 8/10 thì “2 câu sai”, không có nhãn; ôn lại 9/10 thì nhãn “Đã ôn lại ✓”, báo cáo không ghi; sai thêm 2 câu thì lại vào danh sách, hết nhãn.
  - X99: phụ huynh, quản trị, ngày 10/3/2027: `#pastEv` thu gọn, kì chưa qua đầu tiên nằm trong 740px đầu; mở ra không có “Dự kiến”; tương phản chữ từ 4,5:1.
  - X100: đúng 10/10 rồi `#qzNext` vào thẳng câu 1 của chủ đề kế tiếp; làm sai 2 câu: ba nút đúng vai; Back về `#/practice`, môn vừa ôn mở và nằm trong màn; lượt dừng giữa chừng không có `#qzNext`; đề Tiếng Anh ghi “Next: …”; ôn hết một môn thì sang môn khác, có tên môn.
  - X102: các câu có “6 cm”, “(−∞; 2]”, “F_ms”, “U_vào1” không tách dòng ở 360px (đo bằng `getClientRects`), `<sub>` đúng chỗ; “A_B_”, “A_bb”, “so_ban”, `___` giữ nguyên; `Quiz.key`, `Quiz.text` của mọi câu có sẵn giống `main`.
  - X103, X104: Cài đặt (bản đám mây) không có nút vàng, trang chính phụ huynh bản lưu trên máy chỉ có một; tạo hồ sơ mà chưa chọn khối thì không lưu.
- `tests/supabase/cloud-e2e.js`: Lịch thi Khu phụ huynh có `#pastEv`, trong đó không có “Trường đã báo lịch?”, link “Sửa” mở form kì thi; sửa ngày một kì chưa qua vẫn như cũ.
- Bước cũ đọc chữ đã đổi (UX8, UX12, UX14, UX22, UX23b, UX25: “và … chủ đề khác”, “Chủ đề chưa ôn của …”, chủ đề sai 1 câu, `#qzAgain`) sửa theo. `audit` sạch. `node tests/e2e.js` in E2E OK, `cloud-e2e.js` in CLOUD E2E OK, `node tests/so-bo-cham.js` không có chỗ khác.

#### Phiên K7 · Nhập đề dán từ Word (X101)

**X101. Dán đề kiểu “A. B. C. D.” thì app nhận 0 câu (Vừa; Mẹ Hạnh, thầy cô tự nhập đề).**
- Thử năm kiểu hay gặp: “A. B. C. D.” kèm “Đáp án: B”; “a) b) c) d)” trên một dòng; bảng đáp án “1A, 2B” ở cuối đề; tự luận không có thang điểm; điền vào “……”. App không nhận câu nào. App chỉ đọc mẫu riêng (`*` trước đáp án đúng, `-` trước đáp án sai).
- “Cách viết câu hỏi” có chữ kĩ thuật: `<svg viewBox="…">`, tên màu “ink, acc, ok, bad”.
- Đề xuất: `Quiz.parse` nhận thêm lựa chọn “A.”, “a)” (mỗi lựa chọn một dòng hay bốn lựa chọn trên một dòng), đáp án ở dòng “Đáp án: B”, ở bảng cuối đề, hay ở lựa chọn có dấu `*`; bỏ “Câu 1.” ở đầu câu. Câu thiếu đáp án thì ở phần xem trước cho chạm chọn đáp án đúng. Hướng dẫn chỉ còn các dạng hay dùng, phần hình vẽ để riêng.
- Sửa `js/quiz.js`, `js/app.js`: chủ app Merge. Hạn 28/2/2027, trước khi mở dùng thử. Lời hứa “dán từ Word” trên màn sửa trước ở Phiên 9af (L65, ý g), phiên này viết lại theo việc app đã làm được.

**PO chốt ngày 22/12/2026** (chủ app chọn phiên này; PO viết thử bộ nhận dạng ngoài repo: 17 mẫu dưới đây đều đọc đúng, mẫu cũ của app cho kết quả giống hệt trước):

![Đề xuất K7: dán từ Word, câu chưa có đáp án, chạm để chọn, đúng/sai 4 ý](hinh-ux-4x/k7-de-xuat.jpg)

1. **Đọc chữ dán từ Word.** `Quiz.parse` thêm bước đầu (hàm riêng) đổi chữ kiểu Word sang mẫu của app, rồi đọc như cũ. Bước này chỉ chạy khi có dòng bắt đầu bằng “Câu N”, “Bài N”, “Question N”, hoặc có lựa chọn “A.”, “B.” ở đầu dòng, hoặc “a) … b) …” trên một dòng. Chữ viết theo mẫu của app, kể cả câu có “Câu 1.” ở đầu, đọc như trước.
   - **Tách câu:** ở “Câu 1.”, “Câu 1:”, “Câu 1 (0,5 điểm)”, “Bài 2.”, “Question 3.”; không có chữ “Câu” thì ở “1.” khi trước số kế tiếp có ít nhất hai lựa chọn. Dòng trống bên trong không tách câu. Bỏ phần đánh số ở đầu câu; “(NB)”, “[TH]”, “(VD)” thành mức độ.
   - **Lựa chọn:** nhãn liên tiếp A, B, C, D (tới H) hoặc a), b), c), d); mỗi lựa chọn một dòng hay nhiều lựa chọn trên một dòng (cách nhau bằng dấu cách, tab); chữ xuống dòng nối vào lựa chọn trước.
   - **Đáp án:** “Đáp án: B”, “Đáp án đúng là B”, “Key: B”, “=> Chọn B” ở dòng riêng, cuối dòng hay trong lời giải; dấu `*` trước nhãn; bảng cuối đề (“1B 2C”, “1.B 2.C”, “Câu 1: B”, hoặc hai hàng số câu và chữ). Đề đánh số lại theo phần thì bảng cũng đọc theo phần.
   - **Đúng/sai 4 ý:** bốn ý a, b, c, d mỗi ý một dòng, đáp án “Đ S Đ S” (hoặc Đúng, Sai).
   - **Không có lựa chọn:** có “……” và đáp án thì là câu điền; đáp án là số (có thể kèm đơn vị) thì trả lời bằng số; đáp án là chữ thì câu điền, chỗ trống ở cuối câu. Phần tự luận, “Bài N”, hay câu ghi “(1,5 điểm)” mà không có đáp án ngắn thì là tự luận, một ý chấm đúng số điểm đó (không ghi thì 1 điểm).
   - “Lời giải:”, “Giải thích:”, “Hướng dẫn giải:” thành lời giải. “Đọc đoạn văn sau …”, “Read the passage …” và các dòng sau nó thành đoạn đọc chung của các câu sau, đến phần kế tiếp.
   - Dòng tên phần (“PHẦN I …”, “II. TỰ LUẬN …”) và các dòng trước câu đầu tiên (tên trường, họ tên, “Khoanh vào …”) không thành câu. App không bỏ im lặng: dưới dòng tóm tắt có `details` “Bỏ qua 6 dòng không phải câu hỏi”, mở ra xem được.
2. **Chưa có đáp án thì chạm để chọn.** `parse` trả thêm `asks` (câu, loại, chỗ thêm dòng). Thẻ xem trước của câu đó có nhãn “Chưa có đáp án”:
   - trắc nghiệm: “Chạm vào đáp án đúng.”, các lựa chọn là nút;
   - đúng/sai 4 ý: “Chọn Đúng hay Sai cho từng ý.”, hai nút dưới chữ của mỗi ý;
   - câu khác: ô “Đáp án”, nút “Thêm đáp án”, link “Đây là câu tự luận”.
   Chọn xong, app thêm dòng “Đáp án: B” vào đúng câu đó trong ô chữ `#bSrc`, đọc lại, giữ chỗ đang xem. Nhờ vậy văn bản gốc (`src`) luôn khớp với câu đã lưu.
3. **Xem trước** giữ thứ tự A, B, C, D của đề gốc, ✓ ở đáp án đúng (thứ tự trả riêng, không lưu vào đề). Dòng tóm tắt: “Nhận được 18 câu: 16 trắc nghiệm, 2 tự luận. 3 câu chưa có đáp án: chạm để chọn ở các thẻ viền đỏ.” Lưu khi còn câu như vậy thì hỏi lại như cũ.
4. **Hướng dẫn.** “Cách viết câu hỏi” mở đầu bằng cách dán từ Word: một câu mẫu “Câu 1. … A. … B. … Đáp án: B”, và lời dặn “Chữ đậm, gạch chân, màu trong Word không dán theo được: ghi “Đáp án: B”, hoặc chạm để chọn.” Mẫu riêng của app, hình `<svg>` vào `details` “Các dạng khác”. “Xem ví dụ” cho ví dụ kiểu Word (trắc nghiệm, đúng/sai 4 ý, điền, tự luận); ví dụ đủ dạng cũ là link trong “Các dạng khác”.
5. **Chữ hứa** ở Cài đặt › Đề tự soạn và đầu trang Đề tự soạn: “Dán đề từ Word: trắc nghiệm A, B, C, D, đúng/sai, điền, tự luận. Câu nào chưa có đáp án thì bạn chạm để chọn.”

Mẫu thử (chữ tự soạn; phiên viết đủ trong script kiểm thử):

| Mẫu | Kết quả |
|---|---|
| “Câu 1.”, “Câu 2:”, A–D mỗi dòng, “Đáp án: B” | 2 trắc nghiệm |
| “PHẦN I”, A–D trên một dòng (tab, nhiều dấu cách), “BẢNG ĐÁP ÁN 1B 2C 3B” | 3 trắc nghiệm |
| bảng hai hàng dán từ bảng Word | 2 trắc nghiệm |
| a) b) c) d) một dòng, “Lời giải: … Chọn C” | 1 trắc nghiệm, có lời giải |
| không có chữ “Câu”: “1.”, “2.” và “Key: B” | 2 trắc nghiệm |
| bốn ý a–d, “Đáp án: Đ S Đ S” | 1 đúng/sai 4 ý |
| “5 tấn 30 kg = …… kg”, “Đáp án: 40 cm²”, “Đáp án: Pa-ri” | điền, số có đơn vị, điền |
| “II. TỰ LUẬN”, “Bài 1. (2 điểm) …”, “Bài 2 (1,5 điểm): …” có lời giải | 2 tự luận, 2 và 1,5 điểm |
| “Câu 1 (NB).”, “Câu 2 [VD].”, dấu `*` trước nhãn đúng | 2 trắc nghiệm, mức Biết, Vận dụng |
| không có đáp án: A–D; bốn ý; “……” | 3 câu hỏi đáp án |
| mẫu của app; mẫu của app có “Câu 1.” | như trước phiên |
| Phần I, II, III đánh số lại, bảng theo phần | 1 trắc nghiệm, 1 đúng/sai 4 ý, 1 số |
| lựa chọn xuống dòng, dòng trống ở giữa, “Đáp án đúng là B. …” | 1 trắc nghiệm |
| đầu đề có tên trường, họ tên, “Khoanh vào …” | 1 trắc nghiệm, 6 dòng bỏ qua |
| “Đọc đoạn văn sau …”, hai câu, rồi “PHẦN II” | 2 câu đầu có đoạn đọc, câu ở Phần II không có |
| “… D. 36 => Chọn B”, “… D. 36. Đáp án: C” | 2 trắc nghiệm |

**Xong khi:**
- `node tests/nhap-word.js` (mới, không cần trình duyệt; thêm vào danh sách của `tests/chay-mon.js`) in NHAP OK: mọi mẫu ở bảng đúng dạng, đáp án, lời giải, mức; `BANK_SAMPLE`, các mẫu nhập đề của `tests/e2e.js`, `tests/kiem-tra-de.js` cho kết quả giống hệt `main` trước phiên.
- Bước mới “paste a test from Word (K7)” của `tests/e2e.js`, 360 × 740 sáng, tối: dán đề năm câu, thấy ba thẻ “Chưa có đáp án”; chạm B, chọn Đ S Đ S, gõ 205; ô chữ có đúng ba dòng “Đáp án: …” ở đúng câu; lưu; con làm đề, điểm chấm đúng; mở sửa lại thì đọc ra cùng năm câu. `audit` sạch, nút cao từ 44px.
- `node tests/kiem-tra-de.js` in DE OK, `node tests/e2e.js` in E2E OK, `node tests/supabase/cloud-e2e.js` in CLOUD E2E OK.

Chưa làm ở phiên này: đọc màu, chữ đậm, gạch chân của Word (sự kiện dán có HTML), hình, bảng, công thức Equation. Có gia đình hay thầy cô cần thì PO xét tiếp.

**Khác đề xuất, chỗ bản chốt chưa nói** (PR #592; ảnh 360px sáng, tối: [hinh-k7/](hinh-k7/)):
- Bảng đáp án chỉ ghép khi chắc. Đề không đánh số mà bảng nhiều hay ít hơn số câu đọc được, dòng đáp án thiếu ô, số phần của đề và của bảng khác nhau thì app hỏi lại từng câu, không ghép theo thứ tự: ghép lệch một câu là chấm sai cả đề mà bố mẹ khó thấy. Thử với 4 000 đề có nhiễu ở mỗi lần chạy `tests/nhap-word.js`.
- App xáo lựa chọn khi làm bài, nên chữ cái của đề gốc sẽ chỉ nhầm chỗ. “Cả A, B, C đều đúng”, “Cả ba ý trên” đổi thành “Tất cả các đáp án còn lại đều đúng”, “Cả ba ý còn lại”; “Cả A và C” chép nội dung hai lựa chọn; bỏ “Chọn C” khỏi lời giải; lời giải nhắc “A sai vì …” thì thêm dòng thứ tự trong đề gốc.
- Ở phần “Trắc nghiệm”, câu ghi điểm hay “Bài 3” mà không có đáp án thì app hỏi đáp án; bản chốt cho là tự luận ở mọi phần. Câu hỏi mở (“Kể tên …”, “Vì sao …”) có đáp án bằng lời là tự luận, đáp án thành gợi ý: app không so chữ được.
- Câu có nhiều chỗ trống mà chỉ có đáp án chung là tự luận, đáp án là gợi ý, vì câu điền của app chỉ có một chỗ trống. Đáp án là số âm luôn là câu trả lời bằng số, như quy tắc của đề có sẵn.
- Đọc thêm ngoài bảng mẫu: câu không đánh số, câu con a), b) có lựa chọn riêng, đáp án bằng chữ ở mục đáp án (“6. is singing”), hướng dẫn chấm thành gợi ý, mã câu của trang ôn thi, True/False, chữ dán lạ của Word và máy Mac.
- Đúng/sai có hai, ba hay năm ý chưa nhận được: app chỉ có dạng bốn ý. Thẻ của câu ghi rõ lí do.
- “Các dạng khác” là danh sách thay cho khối chữ có mũi tên, vì khối đó vỡ dòng ở 360px.

#### Phiên UI3c · Viền focus vẽ vào trong ở dòng của danh sách, nhóm (X105; PD tìm ra khi kiểm thử thiết kế UI3b, 23/12/2026; chủ app chọn cùng ngày, cả hai bài ôn l4, l6)

**X105. Viền focus bị khung cắt (Nhẹ; Linh, An dùng bàn phím trên máy tính; Mẹ Hạnh, quản trị).** Phiên UI3b ghi ở mục 5; PD đo lại trên `main` `7062523`. Khung `.list`, `.grp` có `overflow: hidden` (để bo góc), còn viền focus (3px, cách 2px) nằm ngoài phần tử. Đi bằng phím Tab:
- nhóm đang gập (`details.grp > summary`: nhóm kì thi ở tab Bài ôn, “Đã qua · N mục” của Lịch thi, nhóm môn ở Đề có sẵn): không thấy cạnh nào; nhóm đang mở chỉ thấy cạnh dưới;
- dòng trong danh sách (`.list > .item`, dòng chủ đề `a.trow`, dòng môn `details.tsub > summary`; Các con, Lịch thi, Đề, Tài khoản của quản trị bản lưu trên máy; Hồ sơ con của Khu phụ huynh): chỉ thấy nét trên và nét dưới, giống đường kẻ giữa hai dòng; dòng đầu, dòng cuối một nét; danh sách một dòng không thấy gì.

Đếm ở 360px, mở mọi nhóm: tab Bài ôn của Bin bên chủ đề 150 điểm dừng chỉ thấy một hay hai cạnh; Đề có sẵn của quản trị 62; Lịch thi của quản trị 47. Hôm nay, Kết quả, Lịch thi của con, Tài khoản, báo cáo tuần, màn làm đề không bị. Có từ trước UI3b (WCAG 2.2, tiêu chí 2.4.7, 2.4.13).

Đề xuất: các dòng đó vẽ viền vào trong (`outline-offset: -3px`): viền nằm sát mép trong của dòng nên không bị cắt, màu và độ dày như cũ (sáng `--ink` 16,47:1 trên thẻ trắng, tối `--sun` 10,06:1). Nút `.btn` trong nhóm (nút đề, nút “Ôn”) giữ cách 2px, vì viền vào trong trùng nền nút vàng ở giao diện tối. Hai bài ôn l4, l6: dòng “Ôn theo bài” (`.lrow` trong `.lessons`, cũng `overflow: hidden`) như vậy (sửa `modules/`: chủ app duyệt 23/12/2026).

![X105 hiện nay và đề xuất: nhóm gập, dòng chủ đề, “Đã qua” khi đang focus (chèn thử CSS, chưa sửa code)](hinh-ux-4x/ui3c-de-xuat.jpg)

**Xong khi:**
- Bước “focus ring and field borders (UI3b)” của `tests/e2e.js` đo thêm, 360px sáng và tối: tab Bài ôn (hai bên, mở mọi nhóm), Lịch thi của phụ huynh và của quản trị, các tab của Quản trị (bản lưu trên máy): mọi điểm dừng bằng Tab thấy đủ bốn cạnh của viền focus, không cạnh nào bị khung cắt, tương phản từ 3:1 với nền ngay sau nó. `tests/do-vien.js` đếm cả chỗ bị cắt một phần.
- `tests/supabase/cloud-e2e.js`: Các con, Lịch thi, Cài đặt của Khu phụ huynh và các danh sách của trang admin như trên.
- Hai bài ôn l4, l6: dòng “Ôn theo bài” thấy đủ bốn cạnh; `node tests/so-du-lieu-bai-on.js` in `DU LIEU BAI ON OK`.
- `audit` sạch; `node tests/e2e.js` in E2E OK, `cloud-e2e.js` in CLOUD E2E OK.
- Chủ app thêm ngày 23/12/2026 (cùng Pull Request): thanh trên của app không che cạnh trên của viền ở link, nút hàng đầu trang. Thanh trên bớt 5px ở đáy (cao 65px), `#view` chừa 5px ở đầu; nội dung mọi màn giữ nguyên chỗ, bản in không đổi. Ảnh trước, sau: [thanh-tren.jpg](hinh-ui3c/thanh-tren.jpg).
- Chủ app duyệt thêm ngày 23/12/2026 (cùng Pull Request): thanh trên của bốn bài ôn làm như vậy (nút số câu, nút quay lại đủ bốn cạnh), viền logo của bài nằm gọn trong thanh trên; nội dung giữ nguyên chỗ, phần dữ liệu không đổi. Ảnh trước, sau: [bai-on-thanh-tren.jpg](hinh-ui3c/bai-on-thanh-tren.jpg).

#### Phiên UI3d · Nút đang focus không khuất sau thanh dính; khung đoạn đọc có viền focus như mọi chỗ (X106, X107; PD tìm ra khi kiểm thử thiết kế UI3c, 24/12/2026; chủ app chọn cùng ngày, cả bốn bài ôn dạng trang)

**X106. Nút đang focus khuất sau thanh dính (Vừa; Linh, An dùng bàn phím trên máy tính; Mẹ Hạnh, quản trị).** Phiên UI3c ghi ở mục 5; PD đo lại trên `main` `4497bea`, 360 × 740, sáng và tối như nhau. Trang cuộn dưới thanh trên dính (app 65px; bài ôn dạng trang có thanh trên riêng) và thanh tab dưới (học sinh). Bấm Tab tới một nút đã nằm trong màn hình nhưng ở sau thanh dính thì trình duyệt không cuộn, nên không thấy chỗ đang focus; bấm Shift+Tab thì trình duyệt cuộn nút lên sát mép trên, vào ngay sau thanh trên. Số chỗ dừng khuất hẳn khi đi tới · khi đi lùi (khuất một phần trong ngoặc):
- Tab Bài ôn bên đề, lúc mới mở: Bin 6 · 4 trên 28 chỗ dừng; Linh 6 (4) · 9 trên 42. Bên chủ đề: Bin 0 (9) · 1 (7) trên 29.
- Lịch thi của Bin: 0 (3) · 0 (2). Lịch thi của Mẹ Hạnh, đi lùi: 1 (15) trên 47 (“← Trang chính” khuất sau thanh trên). Đề có sẵn của quản trị, đi lùi: 2 (1) trên 23.
- Bài ôn dạng trang (mở riêng), trang đầu, đi lùi: IOE lớp 6 21 (11) trên 107, IOE lớp 4 8 (10) trên 63, lớp 4 1 (3), lớp 6 0 (5); trang bài học có đoạn đọc: khung đoạn đọc khuất một phần.
- Bài ôn dạng trang trong khung của app, là cách con dùng (màn 360 × 740 thì khung 328 × 612; đo thêm sáng 24/12/2026), trang đầu, đi lùi: IOE lớp 6 0 (32) trên 107, IOE lớp 4 0 (22) trên 63, lớp 4 0 (7) trên 32, lớp 6 1 (3) trên 28. Số đổi theo chỗ đang cuộn lúc bắt đầu: bài lớp 6 đi lùi từ cuối trang thì 10 trên 28 khuất hẳn (sáu nút đề, “Làm Đề 1”, ba nút môn).

WCAG 2.2, tiêu chí 2.4.11 (mức AA): chỗ đang focus không được khuất hẳn sau nội dung của trang.

**X107. Khung đoạn đọc còn viền focus mặc định của trình duyệt (Nhẹ).** Đoạn đọc dài cuộn trong khung (`.psg-body` của đề ngân hàng, `.ptext` của bài ôn lớp 4, lớp 6), nên Chrome cho phím Tab dừng ở khung để cuộn bằng phím mũi tên. Luật viền focus chỉ kể nút, link, ô nhập, `summary`, nên khung dùng viền mặc định: 1px, đen ở giao diện sáng, xám nhạt ở tối, cách 0 (ở `.ptext` sát chữ). Đủ bốn cạnh nhưng mảnh, khác mọi chỗ còn lại. Hai bài IOE không có khung đoạn đọc.

Đề xuất (chèn thử CSS, chưa sửa code):
- X106: `scroll-padding` cho trang: đầu bằng thanh trên + 8px (73px), cuối bằng thanh tab + 8px (76px) khi có thanh tab, 8px khi không có; tính cả `env(safe-area-inset-*)` như hai thanh. Bài ôn dạng trang (chủ app duyệt sửa cả bốn bài 24/12/2026): thanh trên của bài cao 53–54px ở mọi bề rộng, nên đầu 62px, cuối 8px, cộng `env(safe-area-inset-*)`. Trình duyệt cuộn chỗ đang focus ra khỏi phần bị thanh che, cả khi đi tới lẫn đi lùi: mọi chỗ đếm ở trên còn 0, kể cả bốn bài ôn trong khung của app. Các `scroll-margin` đang có (`#evDetail`, `.grp`, `.tsub`, `.rv`, `.qz-peek`, `#subjBox`) cộng vào `scroll-padding` khi cuộn tới: bớt phần trùng để chỗ cuộn tới không lệch so với hiện nay.
- X107: `:is(.psg-body, .ptext):focus-visible { outline: 3px solid var(--focus); outline-offset: 2px }` (bài ôn dùng `--focus` của bài): đủ bốn cạnh, không bị khung cắt, từ 3:1 với nền như các viền khác.

![X106, X107 hiện nay và đề xuất (chèn thử CSS, chưa sửa code)](hinh-ux-4x/ui3d-de-xuat.jpg)

**Xong khi:**
- Bước “focus ring and field borders (UI3b)” của `tests/e2e.js` đi bằng Tab và Shift+Tab, để trình duyệt tự cuộn (không cuộn từng nút vào giữa màn hình), ở tab Bài ôn (hai bên, Bin và Linh), Lịch thi của con, của phụ huynh, của quản trị, Đề có sẵn, trang đầu và trang bài học của bốn bài ôn dạng trang trong khung của app (đi lùi thì bắt đầu từ cuối trang), 360 × 740 sáng và tối: không chỗ dừng nào khuất hẳn hay khuất một phần sau thanh trên, thanh tab. `tests/supabase/cloud-e2e.js`: Các con, Lịch thi, Cài đặt của Khu phụ huynh như vậy.
- Câu có đoạn đọc (đề ngân hàng có `passages`, bài ôn lớp 4, lớp 6): khung đoạn đọc đang focus có viền 3px `--focus`, cách 2px, đủ bốn cạnh, từ 3:1 với nền.
- Các chỗ cuộn tới đang có (mở môn vừa ôn, bảng câu tới câu sai, chi tiết kì thi, thẻ Môn học) dừng đúng chỗ như trước (so ảnh trước, sau).
- Bốn bài ôn: `node tests/so-du-lieu-bai-on.js` in `DU LIEU BAI ON OK`; `audit` sạch; `node tests/e2e.js` in E2E OK, `cloud-e2e.js` in CLOUD E2E OK.

**Khác đề xuất** (PR #530):
- Cuối trang khi có thanh tab chừa 71px, không phải 76px: thanh tab cao 63px, thêm 8px. Chỗ đếm ở trên vẫn về 0.
- Khung đoạn đọc và dòng tiêu đề của thẻ (`.psg-body`, `.psg > summary`) lùi 5px ở bên trái, chữ giữ nguyên chỗ: để như cũ thì cạnh trái của viền nằm trên vạch màu của thẻ, chỉ 1,72:1 (sáng), 1,12:1 (tối). Dòng tiêu đề bị như vậy từ trước.
- Ô ngày, ô giờ cần thêm một luật: trình duyệt chỉ cuộn ô con (ngày, tháng, năm, nút lịch) ra khỏi thanh trên, nên bấm Shift+Tab thì mép trên của ô còn khuất 10px. Ô con chừa thêm 15px thì thấy trọn cả ô.
- Chỗ cuộn tới chưa từng chừa thanh trên nay hiện trọn: tiêu đề thẻ tự chấm khi bấm sang bài kế tiếp, câu có lỗi đầu tiên ở bản xem trước khi nhập đề. Các chỗ cuộn tới khác dừng đúng như trước.
- Ảnh trước, sau: [nút đề ở tab Bài ôn](hinh-ui3d/nut-de.jpg), [nút đề, nút môn của bài ôn lớp 6](hinh-ui3d/bai-on-lop-6.jpg), [khung đoạn đọc của đề ngân hàng](hinh-ui3d/doan-doc.jpg), [của bài ôn lớp 4](hinh-ui3d/doan-doc-lop-4.jpg), [chấm bài kế tiếp](hinh-ui3d/cham-bai.jpg).

### Đợt UAT 28/12/2026 · X108–X116 (Phiên UX31, UX32, K8; phiên ứng viên UX33)

Cách chạy ở mục 3 (đoạn “Đợt UAT 28/12/2026”). Chủ app giao cùng ngày: “Còn thiếu lời giao việc cho task nào thì lên thêm luôn”, nên UX31, UX32, K8 vào thẳng bảng “Hàng đợi”, mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md) (sửa `js/`, chủ app Merge). UX33 lớn, đổi dữ liệu của hồ sơ, nên chờ chủ app chọn; lời giao việc ở mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md). Ảnh đề xuất chụp từ bản PD sửa thử ngoài repo, chữ và số đúng như phần chốt. Khung Figma: section [UX31–UX33](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=686-7889), J1, J2 (UX32), E1, E2 (UX31), F1, F2 (UX33); K8 không có khung.

#### Phiên UX32 · Kì đã qua có nhóm riêng ở tab Bài ôn (X113)

Hạn: trước 31/1/2027. Từ 9/1/2027 khối nào cũng có hai kì đã qua. Sửa `js/app.js`: chủ app Merge.

**X113. Đề, chủ đề của kì đã qua dồn vào một nhóm “Đề khác”, “Chủ đề khác” (Vừa; mọi cấp, nhất là Khoa, Duy, Linh).**
- Bên “Làm đề như thi”: mỗi kì qua đi, đề của kì đó vào “Đề khác”, nút phải ghi kèm tên kì và xếp theo chữ cái: “Cuối kì I · Đề 1”, “Cuối năm · Đề 1”, “Giữa kì I · Đề 1”… Hết năm học, mỗi môn 12 nút như vậy. Ngày 20/6/2027 tab dài 7,9 màn (Khoa), 7,7 (An), 13,4 (Linh).
- Bên “Ôn theo chủ đề”: “Chủ đề khác · 150 chủ đề” (An 205, Linh 253), xếp theo thứ tự thêm đề vào danh mục, nên học kì II đứng trước. Với Khoa, chủ đề Hôm nay gợi ý (nút vàng “Ôn”) ở dòng thứ 14 của môn Toán, dưới màn thứ hai.
- “Khác” không nói đó là gì: thật ra là học kì I.

![X113 hiện nay và đề xuất: Khoa lớp 10, hè 2027; Bin lớp 4, ngày 12/1/2027](hinh-ux-4x/ux32-de-xuat.jpg)

**PD chốt ngày 28/12/2026:**
1. **Bên “Ôn theo chủ đề”.** Chủ đề không thuộc kì nào đang hiện chia theo mã kì trong danh mục chủ đề (cột 3 của `ONTAP_SEED_TOPICS`): có `gk1` hay `ck1` thì vào nhóm “Học kì I”; không thì `gk2`, `ck2` vào “Học kì II”; chỉ có `vao10`, `tn` vào “Đề thi thử”; không có mã nào thì “Chủ đề khác”.
   - Thứ tự: các kì sắp tới, rồi Học kì I, Học kì II, Đề thi thử, Chủ đề khác, cuối cùng là IOE. Trong một môn, chủ đề xếp theo kì đầu tiên của nó (`gk1`, `ck1`, `gk2`, `ck2`), rồi theo danh mục.
   - Dòng nhỏ: “Đã thi · 66 chủ đề”; khối không còn kì nào sắp tới thì chỉ “69 chủ đề”. Bài ôn dạng trang giữa kì I (lớp 4, 6) vào “Học kì I”: “Đã thi · 1 bộ ôn · 59 chủ đề”.
2. **Bên “Làm đề như thi”.** Mỗi kì định kì, kì thi lớn đã qua mà có đề là một nhóm: tên kì, dòng nhỏ “Đã thi 21/12 – 8/1/2027 · 22 đề”, tiến độ, nút “Đề 1”, “Đề 2”, “Đề trộn” và dòng “… · theo đề của Sở” như kì sắp tới. Còn kì sắp tới thì kì mới qua đứng trước; hết kì thì theo thứ tự trong năm. “Đề khác” chỉ còn đề không gắn kì nào.
3. **Nhóm mở sẵn.** Còn kì sắp tới: như nay. Hết kì: nhóm có chủ đề, đề Hôm nay gợi ý mở sẵn, để nút vàng nằm trong màn đầu. `?ki=<mã>` mở được cả nhóm kì đã qua.
4. **Hôm nay khi hết kì thi:** lí do ghi “Đã hết các kì thi năm nay. Ôn lại 10 câu để khỏi quên.” (chủ đề đã ôn giữ câu “Lần trước bạn đúng …”).
5. “Bài ôn của <tên>” của phụ huynh theo cùng cách. Kèm ghi nhận “Tên đọc và tiêu đề trang” ở mục 5: tab Bài ôn, Kết quả có `h1`; `aria-label` của dòng chủ đề, thẻ con mở đầu bằng đúng chữ đang hiện.

Đo trên bản sửa thử, ngày 20/6/2027: bên đề còn 3,0 màn (Khoa), 2,4 (An), 3,1 (Linh); bên chủ đề 3,1, 3,8, 3,3 (trước: 4,5, 5,4, 5,1). `audit` sạch ở cả hai giao diện.

**Xong khi:**
- Bước mới “past terms have their own groups (UX32)” của `tests/e2e.js`, bản lưu trên máy, 360 × 740 sáng và tối, ngày đặt bằng `setSystemTime`:
  - 12/1/2027, Bin và Khoa: bên chủ đề có “Học kì I”, không có “Chủ đề khác”; bên đề có hai nhóm “Đã thi …”, nút ghi “Đề 1”, không ghi tên kì; bốn đề, bốn chủ đề bất kì của hai nhóm mở đúng bài.
  - 20/6/2027, Khoa, An, Linh: thứ tự nhóm như trên; nút vàng “Ôn” nằm trong 740px đầu; bên đề không quá 3,5 màn; mỗi đề, mỗi chủ đề của khối có ở đúng một nhóm (so với danh mục).
  - `?ki=ck1-l10` mở nhóm kì đã qua; kì bố mẹ tự thêm, đề tự soạn không gắn kì vẫn ở “Đề khác”; lượt dở của một đề kì đã qua hiện “◐” ở nhóm của kì đó.
- Bước cũ đọc chữ “Đề khác”, “Chủ đề khác” (L18, UX23a, UX29, K6…) sửa theo. `audit` sạch; `node tests/e2e.js` in E2E OK, `node tests/supabase/cloud-e2e.js` in CLOUD E2E OK.

**Khác đề xuất, chỗ bản chốt chưa nói** (PR #588):
- Kì bố mẹ tự thêm đã qua không có nhóm, đề chỉ gắn kì đó ở “Đề khác” (theo “Xong khi”), nên “Đề khác” không chỉ có đề không gắn kì nào.
- Bộ ôn IOE khi hết các kì IOE (lớp 4, 6 từ 3/4/2027): nhóm “IOE” cuối cùng, thu gọn, “Tự chọn 1 bộ ôn”; không để một mình trong “Chủ đề khác”.
- Nhóm học kì có chủ đề mà kì của nó chưa thi thì không ghi “Đã thi”. Quét mọi khối, 13 ngày của năm học: chưa có nhóm nào như vậy.
- Đề gắn hai kì (bố mẹ sửa lịch) chỉ ở một nhóm: kì chưa qua, không thì kì sớm hơn; số đề, tiến độ của nhóm kia bớt theo.
- “Đã hết các kì thi năm nay.” chỉ ghi khi mọi kì thi của khối, cả kì IOE, đã qua; đứng trước mọi lí do, như tên kì trong năm học.
- `?ki=` của kì đã qua khi đang ở bên chủ đề thì sang bên đề (nơi có nhóm của kì đó); ghi rõ `?cach=chu-de` thì mở nhóm học kì.
- Thẻ con bỏ hẳn `aria-label`: tên đọc là mọi chữ trên thẻ rồi “mở báo cáo tuần”, nên trình đọc màn hình đọc được cả số bài, điểm.
- Số đo ngày 20/6/2027, con chưa chọn môn: bên đề 3,0 (Khoa), 2,4 (An), 3,1 màn (Linh); bên chủ đề 3,1, 3,8, 3,3. Ảnh trước, sau: [hinh-ux32/](hinh-ux32/) (Khoa, Linh ở ảnh đã chọn môn nên trang ngắn hơn số đo này).

#### Phiên UX31 · Đề theo đề của Sở được tính; phạm vi thi, ô điền, trang chấm dễ đọc (X108–X112, X116; kèm L79, L80)

Hạn: trước 15/2/2027 (trước giữa kì II, trước khi mời gia đình dùng thử). Sửa `js/app.js`, `js/quiz.js`, `js/store.js`, `css/app.css`: chủ app Merge.

**X108. Làm đề theo đề của Sở xong, app vẫn coi là chưa làm môn đó (Vừa; An, Mẹ Hạnh).**
- An làm như thi Toán “Theo đề Hà Nội 2026”, tự chấm 9,5/10. Cùng ngày, báo cáo của mẹ ghi “Môn chưa làm: Toán, Ngữ văn, Tiếng Anh, còn 5 môn nữa.”; Hôm nay của An ghi “Làm thêm: Toán · Đề trộn (gần thi)”. Tin nhắn chỉ ghi “Làm 1 bài”, không có điểm.
- Lí do: `examRows` bỏ mọi đề tính điểm; tin nhắn chỉ có điểm app chấm.
- Tuần con chưa làm bài nào mà sắp thi, báo cáo khuyên hai việc khác nhau: “Tuần sau bắt đầu nhẹ nhàng: mỗi ngày ôn một chủ đề 10 câu.” và “Đang thi: mỗi môn làm ít nhất một đề như thi.” (PR #511).

![X108: tin nhắn, gợi ý ôn tuần sau; hiện nay và đề xuất](hinh-ux-4x/kt-28-12-bao-cao.jpg)

**X109. Phạm vi thi là một đoạn chữ dài, có cả môn con không học (Vừa; Khoa, Duy, Mẹ Thu).**
- Lớp 10–12: 11 môn dồn thành 12 dòng chữ nhỏ. Khoa đã chọn bốn môn, dòng “Môn:” còn 8 môn, nhưng “Phạm vi” vẫn đủ 11. Một hộp có cả “Hóa học” và “Hoá học”. File lịch điện thoại cũng ghi mọi môn (PR #505).
- Máy, tài khoản có lịch từ trước giữ phạm vi cũ (L79): tài khoản tạo trước 10/11/2026 có 16 kì chưa thi còn ghi “Toàn bộ chương trình học kì I.”, “Nửa đầu học kì II.”.

**X110. Ô điền chỉ thấy khoảng 13 kí tự (Vừa; An, lớp 6–11).** Ô rộng cố định 8em (147px). 58 câu có đáp án dài hơn: 28 câu ở đề thi thử vào 10 Tiếng Anh (viết lại câu, tới 36 kí tự), còn lại rải ở 23 kho. Gõ “plays more carefully than” thì chỉ thấy “carefully than”, không soát lại được (PR #547, #550).

**X111. Đề tự luận: chữ thừa, tiêu đề không đều, đoạn thơ nằm sai chỗ, không về lại được bài vừa chấm (Vừa; An, Linh).**
- Màn mở đề: “12 câu (12 câu tự luận tự chấm) · 90” rồi “phút” xuống dòng. “Theo phần” lặp “gồm phần tự luận tự chấm” ở cả năm phần.
- Trang cả đề: thẻ có đoạn chung ghi “Bài I (2 điểm)”, thẻ khác ghi “Bài II. Phương trình, …” không có điểm. Mười ba đề Ngữ văn thi thử chỉ ghi tên văn bản, không ghi phần, không ghi số câu, nên con không biết ghi câu mấy vào giấy (PR #576).
- Chấm phần Viết của Ngữ văn tốt nghiệp Đề 6, 7: bài thơ của câu 8 nằm trên câu 7 (PR #549).
- Bấm “Bài III →” là không về lại Bài II để sửa mức đã chọn (PR #505).

**X112. Chữ nhỏ trên màn làm đề (Nhẹ).** Đề định kì cũng ghi “Lời dặn của đề · Cấu trúc, phạm vi, cách chấm” dù lời dặn chỉ có phạm vi (PR #544). Dấu nhân đứng đầu dòng (“A” rồi “· B = A”), “(0,25” tách khỏi “điểm)”, mũi tên của “Ôn chủ đề: … →” rơi một mình xuống dòng (PR #507), từ tiếng Anh bị ngắt ngay trước dấu trọng âm (“ar” rồi “ˈrive”; 53 câu, PR #526). Ở “Câu cần xem lại”, nhãn “Vận dụng” ngắt đôi thành hai mảnh (4 trong 142 nhãn ở tám đề, PR #505), câu bỏ trống ghi “(bỏ trống)” mà gạch đỏ như câu trả lời sai.

**X116. Làm như thi một đề thi thử: màn câu hỏi ghi tên chủ đề, không ghi phần, điểm (Nhẹ; Linh, An).** Câu 17 của Toán tốt nghiệp ghi “Toán · Lớp 11 · Quan hệ vuông góc trong không gian”. Đề thật không ghi chủ đề, mà chữ này gợi ý cách làm. Ngược lại, con không biết câu đang làm thuộc phần nào, được mấy điểm (Phần I 0,25, Phần II 1, Phần III 0,5) để chia thời gian. 2 514 câu của 94 đề có thang điểm.

![Màn mở đề, phạm vi thi: hiện nay và đề xuất](hinh-ux-4x/ux31-de-xuat-1.jpg)

![Ô điền, chấm phần Viết, về bài trước: hiện nay và đề xuất](hinh-ux-4x/ux31-de-xuat-2.jpg)

![Trang cả đề, Theo phần: hiện nay và đề xuất](hinh-ux-4x/ux31-de-xuat-3.jpg)

![Nhãn câu của đề thi thử: hiện nay và đề xuất; nhãn mức độ bị ngắt đôi](hinh-ux-4x/ux31-de-xuat-4.jpg)

**PD chốt ngày 28/12/2026:**
1. **X108.**
   - `examRows`: lượt gần nhất của một môn tính cả đề theo đề của Sở (`deptOf`) cùng môn trong kì, kể cả kết quả tự chấm; lượt dừng giữa chừng không tính. Hôm nay, “Làm thêm”, “Môn chưa làm” cùng đọc hàm này.
   - Môn nào cũng đã làm, lượt gần nhất là đề tính điểm: “Làm thêm một đề Toán, lần gần nhất 9,5/10 (tự chấm).”
   - Tin nhắn thêm dòng “• Đề theo đề của Sở: Toán 9,5/10 (tự chấm); Ngữ văn 7/10 (tự chấm).”: lượt gần nhất của mỗi môn trong tuần đang xem, tối đa ba môn, tin vẫn trong `MSG_MAX`.
   - Tuần chưa làm bài nào mà gần thi: “An chưa làm bài nào trong 7 ngày qua. Mỗi ngày làm một đề của môn thi trước.”, bỏ câu “bắt đầu nhẹ nhàng”.
2. **X109.** `#evDetail` có nhãn “Phạm vi” và danh sách theo môn: tên môn đậm bên trái, bài bên phải, “Trọng tâm …” chữ mờ ở dòng dưới; con đã chọn môn thì chỉ có môn của con (`evSubjs`). Tách `scope` ở “<tên môn>:”, so tên môn không phân biệt hoa thường, dấu (“Hoá học” là “Hóa học”), hiện tên theo môn của kì. Câu đứng trước môn đầu tiên giữ thành một dòng; bỏ “Sách Kết nối tri thức với cuộc sống.”. Có danh sách thì bỏ dòng “Môn: …”. Tách được dưới hai môn (bố mẹ tự gõ) thì hiện như cũ. File lịch điện thoại của con chỉ ghi môn của con.
3. **L79.** `Store._mergeSeedEvents`: kì có sẵn mà `scope` trùng nguyên một bản cũ của lịch mặc định thì đổi sang bản mới; bố mẹ đã sửa thì giữ. Danh sách bản cũ lấy từ lịch sử git của `data/calendar-2026-2027.js`, ghi thành bảng cạnh `SEED_DATE_FIXES`.
4. **X110.** Ô điền rộng theo chữ con đã gõ, không theo đáp án (không lộ độ dài): ít nhất 8em như nay, nhiều nhất hết hàng. `field-sizing: content`, trình duyệt chưa có thì đo chữ bằng JS.
5. **X111.**
   - Đề toàn tự luận: màn mở đề ghi “12 câu tự luận tự chấm · 90 phút · …”; “Theo phần” không lặp dòng nhỏ.
   - Trang cả đề, tiêu đề mọi thẻ: tên phần, rồi “(2 điểm)” chữ mờ, là tổng điểm cả phần; phần nối sang thẻ sau ghi “(tiếp)”; tên văn bản ở dòng dưới. Câu chưa tự có số thì thêm “Câu 7.”, đúng số ở bảng câu. “N bài” đếm theo phần.
   - Chấm từng bài: đoạn chung nằm ngay trên câu đầu tiên dùng nó. Thêm nút viền “← Bài I” (`#qzMarkPrev`) bên trái “Bài III →”, bên trái “Lưu điểm tự chấm” ở bài cuối; mức đã chọn còn nguyên.
6. **X112, L80.** Đề định kì ghi “Phạm vi và điều cần biết” (“Scope and what to know”), đề thi thử và đề theo đề của Sở giữ câu cũ. `nbNum` giữ dấu “·” liền chữ trước nó và nối liền dấu trọng âm với chữ trước; “(0,25 điểm)”, chữ cuối và “→” không tách. Đáp án số âm in dấu trừ “−” như đề bài (L80). Dòng “Đáp án” ngắt được chuỗi dài. Nhãn mức độ không ngắt đôi (`white-space: nowrap`); “(bỏ trống)” là chữ mờ, không gạch.
7. **X116.** Đề tính điểm, làm như thi: nhãn câu ghi phần và điểm của câu thay môn và chủ đề, rồi lời nhắc của dạng câu: “Phần III · 0,5 điểm”, “Phần II · 1 điểm · Đúng hay sai? Chọn cho từng ý”; tiếng Anh “Part 2 · 0.25 points”. Tên phần lấy chữ trước dấu chấm đầu tiên của `part`. Ôn luyện, ôn lại câu sai, đề định kì giữ môn và chủ đề. Màn kết quả không đổi.

**Xong khi:**
- Bước mới “Department tests count, scope list, wider blanks, marking back (UX31)” của `tests/e2e.js`, 360 × 740 sáng và tối:
  - X108: An chấm xong một đề theo đề của Sở: “Môn chưa làm” không còn Toán, tin nhắn có đúng dòng điểm, “Làm thêm” sang môn khác; An chưa làm bài nào: một câu khuyên.
  - X109: Khoa đã chọn bốn môn: tám dòng, không có Địa lí, GDKT&PL, Công nghệ; Na: tám dòng; kì có phạm vi tự gõ giữ nguyên chữ; file lịch của Khoa ghi tám môn. L79: lịch cũ (bản 10/11/2026) nhận phạm vi mới, kì đã sửa thì không; `store-test.mjs` có ca tương tự.
  - X110: gõ 36 kí tự thấy đủ, ô không ra ngoài thẻ; ô trống rộng như nhau ở mọi câu.
  - X111: tiêu đề thẻ của mọi đề làm ra giấy và 13 đề Ngữ văn thi thử đủ tên phần, điểm (tổng bằng `pts`), số câu; Đề 6 Ngữ văn tốt nghiệp: bài thơ nằm sau câu 7; về bài trước rồi sang bài sau, điểm không đổi.
  - X116: Toán, Ngữ văn tốt nghiệp, Tiếng Anh vào 10: nhãn đúng phần, đúng điểm ở câu đầu mỗi phần; làm như thi không có chữ chủ đề, ôn luyện vẫn có.
  - X112, L80: đo bằng `getClientRects` như bước UX30 (cả nhãn mức độ); `Quiz.key`, `Quiz.text` của mọi câu giống `main`.
- `node tests/so-bo-cham.js` không có chỗ khác; `node tests/e2e.js` in E2E OK, `store-test.mjs`, `cloud-e2e.js` in OK.

**Khác đề xuất, chỗ bản chốt chưa nói** (PR #589; ảnh trước, sau: [hinh-ux31/](hinh-ux31/)):
- Ô điền là ô xuống dòng được (`textarea` một hàng), không phải ô một hàng kéo rộng: 36 kí tự đậm rộng 302–347px, một hàng ở màn 360px chỉ có 290px. Gõ dài thì ô rộng hết hàng rồi thêm hàng. Enter vẫn là nút chính.
- Đề theo đề của Sở là “đã làm” khi làm hết một lượt, cả ôn luyện, không chỉ làm như thi.
- Gần thi mà cả tuần chưa làm bài nào: bỏ cả câu “Sắp thi: mỗi môn làm ít nhất một đề…”, “Chủ đề nên ôn tiếp: …” của tuần đó, để báo cáo chỉ khuyên một việc. Kì chỉ có đề thi thử cũng vậy.
- Tin nhắn không đủ chỗ thì bớt môn ở dòng “Đề theo đề của Sở” (ba, hai, một) để còn chỗ cho gợi ý đầu.
- Danh sách phạm vi thiếu một môn thi của kì thì vẫn có dòng “Môn: …”. Lời dặn dài trong ngoặc (“trường kiểm tra cả Bài 5 thì…”) là dòng chữ nhỏ riêng, để đọc lướt thấy ngay các bài.
- Bảng phạm vi cũ ghi mã băm, không ghi cả chữ. Thêm `tests/pham-vi-cu.js` và một dòng “Nhắc:” ở `tests/kiem-tra-de.js` cho lần sau đổi phạm vi.
- Bài chỉ có một câu (“Bài 6. Toán thực tế”) không thêm “Câu 12.”: số bài đã là số của câu trong đề thật.
- Đề theo đề của Sở giữ dòng nhỏ “Cấu trúc, phạm vi, cách chấm” như chữ chốt ở ý 6 (ảnh đề xuất thứ nhất ghi câu kia).
- Nhãn ghi phần và điểm (X116) có cả ở 12 đề theo đề của Sở có câu app chấm (200 câu), ngoài 94 đề thi thử, 2 514 câu đã nêu.

#### Phiên K8 · Chủ đề gộp: ôn đủ câu cho mọi chủ đề của kì thi tốt nghiệp (X114)

Hạn: trước 28/2/2027; sau UX31, UX32. Sửa `js/`: chủ app Merge.

**X114. 137 trong 336 chủ đề của kì thi tốt nghiệp chưa đủ 10 câu (Vừa; Linh, Mẹ Thu).**
- 117 chủ đề dưới 5 câu không có dòng riêng ở tab Bài ôn (UX29), nên Linh không ôn riêng được. 100 trong 137 chủ đề là phần nhắc lại “Lớp 10 · …”, “Lớp 11 · …”: đề thi thử chỉ có 1–8 câu mỗi chủ đề.
- Kho lớp 10, 11 xong ngày 25/12/2026 có đủ câu cho hầu hết các chủ đề đó (Toán, Hoá học, Địa lí, GDKT&PL, Lịch sử, Sinh học, Tin học, phần công nghiệp của Công nghệ: khoảng 80 chủ đề), nhưng app chỉ rút câu trong file của lớp 12. Viết mới thì cần khoảng 700 câu, bảy phiên.

**PD chốt ngày 28/12/2026:** một chủ đề hiện ra có thể lấy câu của nhiều chủ đề, kể cả ở file của lớp dưới.
1. `data/banks/index.js` thêm bảng viết tay `window.ONTAP_TOPIC_GROUPS`: `{ "12-hoahoc.js": [{ t: "Lớp 11 · Nitrogen – Sulfur", from: [["11-hoahoc.js", "Nitrogen. Ammonia. Một số hợp chất của nitrogen với oxygen"], ["11-hoahoc.js", "Sulfur và sulfur dioxide. Sulfuric acid và muối sulfate"]] }, …] }`. Câu mang đúng chữ `t` trong file tự góp. `t` cũng có thể là tên mới gộp vài chủ đề nhỏ kề nhau (27 chủ đề “Lâm nghiệp – Thuỷ sản · …” theo chương); chủ đề đã vào nhóm thì không có dòng riêng. Chữ `topic` của câu không đổi.
2. Đề “Ôn chủ đề” rút câu từ mọi nguồn (`Quiz.topicBank`), mỗi câu giữ mã đề gốc để báo câu sai, để đếm câu đã làm; màn kết quả, “Chủ đề hay sai”, tiến độ ghi một tên `t`. Tên chủ đề cũ trong kết quả đã lưu tính vào nhóm của nó.
3. Mục danh mục có `topicOnly: true`: đề chỉ góp câu cho “Ôn chủ đề”, không hiện ở danh sách đề, lịch thi, số đề. Phiên BS12-tn dùng để thêm câu.
4. `tests/nap-de.js` (`chuDe`), `tests/ghep-de.js`, `tests/kiem-tra-de.js`, `tests/xem-chu-de.js` đếm theo nhóm; `kiem-tra-de.js` báo lỗi khi nguồn không có, hai nhóm trùng tên, chủ đề nằm ở hai nhóm.

**Xong khi:** mọi chủ đề “Lớp 10 · …”, “Lớp 11 · …” của tám môn trên có từ 10 câu, trừ chủ đề ghi rõ lí do trong Pull Request; Linh thấy dòng của chúng, ôn một chủ đề lấy câu từ file lớp 11, báo câu sai ghi đúng mã đề lớp 11; mất mạng thì mở được khi file đã tải; bước mới của `tests/e2e.js`, `kiem-tra-de.js` in DE OK, e2e, cloud-e2e in OK.

**Khác đề xuất, chỗ bản chốt chưa nói** (PR #590; ảnh trước, sau: [hinh-k8/](hinh-k8/)):
- Chủ đề của kì thi tốt nghiệp: 336 còn 295, dưới 10 câu 137 còn 16, không có dòng riêng 117 còn 5. Phần nhắc lại lớp 10, 11: 92 chủ đề, 4 chủ đề dưới 10 câu vì kho lớp 10, 11 không có phần đó (trồng trọt, chăn nuôi của Công nghệ 8 câu mỗi nhóm; “Ô-xtrây-li-a. Cộng hoà Nam Phi” của Địa lí, “Kĩ thuật lập trình” của Tin học 3 câu mỗi chủ đề).
- Công nghệ: mỗi chương của sách chỉ có 1–6 câu, nên gộp thêm chương kề nhau để nhóm nào cũng từ 5 câu, có dòng riêng: 10 chương Lâm nghiệp, Thuỷ sản thành sáu nhóm, trồng trọt lớp 10 một nhóm, chăn nuôi lớp 11 một nhóm (tên hai cuốn sách).
- Tin học: một chủ đề của kho lớp 10, một của kho lớp 11 gồm hai chương, mà một chủ đề chỉ vào một nhóm, nên hai chủ đề lớp 12 ứng với hai chương đó gộp làm một.
- Lượt đầu lấy hết câu của đề lớp 12 rồi mới đến câu lớp dưới. Màn mở đề ghi “rút từ 45 câu trong các đề lớp 11 và 12”.
- Lượt dở, lịch sử câu, địa chỉ đã lưu của chủ đề cũ cũng tính cho nhóm, không chỉ kết quả. Dòng bài đã làm ở tab Kết quả giữ tên cũ như lúc làm.
- Bộ lọc đề `topicOnly` làm Hôm nay chậm thêm 0,2 giây (máy chậm 4 lần) vì `Store.bank()` chép cả danh mục mỗi lần gọi, có từ trước. Hai hàm đọc đề nay chỉ chép đề cần: Hôm nay 1 094 còn 292 ms, tab Bài ôn 450 còn 248 ms.
- Thêm vào công cụ: `tests/soat-nhap.js` dò lộ đáp án giữa các chủ đề cùng nhóm (mục Xem); `tests/xem-chu-de.js` in các nhóm, chủ đề còn dưới 10 câu.

#### Phiên K8b · Chủ đề nhắc lại lớp 10, 11 xếp theo lớp, theo sách (X117; PD tìm ra khi kiểm thử thiết kế K8, 30/12/2026)

Hạn: trước 28/2/2027 (trước khi mời dùng thử). Chỉ đổi `tests/` và khối danh mục chủ đề của `data/banks/index.js`, không sửa `js/`: lượt tự chạy làm và tự gộp như phiên làm đề.

**X117. Chủ đề nhắc lại lớp 10, 11 ở nhóm “Thi tốt nghiệp THPT” không theo lớp, không theo sách (Nhẹ; Linh, Mẹ Thu).**
- Sau các chủ đề lớp 12, dòng “Lớp 10 · …”, “Lớp 11 · …” đứng theo thứ tự gặp lần đầu trong đề thi thử (cách ghi danh mục chủ đề, `chuDe` của `tests/nap-de.js`). Cả 8 môn có phần nhắc lại đều khác thứ tự của sách; 6 môn còn xen kẽ lớp 10, 11 (Công nghệ, Địa lí, Hóa học, GDKT&PL, Tin học, Toán). Hóa học: “Lớp 10 · Cấu tạo nguyên tử” (chương đầu của sách lớp 10) ở dòng 30 trên 34, sau “Lớp 11 · Hydrocarbon”; Toán: “Lớp 11 · Hàm số mũ và hàm số lôgarit” đứng trước “Lớp 11 · Hàm số lượng giác và phương trình lượng giác”.
- “Ôn tiếp: …” ở màn kết quả lấy chủ đề chưa ôn kế tiếp trong danh sách đó, nên nhảy cách chương: ôn xong “Lớp 11 · Nitrogen – Sulfur” thì app mời “Lớp 11 · Dẫn xuất halogen – Alcohol – Phenol”, bỏ qua “Đại cương về hoá học hữu cơ”, “Hydrocarbon”.
- Bảng nhóm `ONTAP_TOPIC_GROUPS` (viết tay ở Phiên K8) đã theo lớp và theo chương của sách (Công nghệ: hướng công nghiệp rồi nông nghiệp); danh mục chỉ chưa đi theo bảng.

![X117: Linh lớp 12, Hóa học ở nhóm “Thi tốt nghiệp THPT”: hiện nay và đề xuất](hinh-ux-4x/x117-de-xuat.jpg)

**PD chốt ngày 30/12/2026:**
1. Trong danh mục chủ đề của một file, chủ đề là tên nhóm đứng theo thứ tự của bảng nhóm của file đó, ở đúng các chỗ mà chủ đề nhóm đang đứng; chủ đề khác giữ nguyên chỗ. Ảnh đề xuất chụp từ bản thử đổi danh mục như vậy, không sửa code.
2. Bảng nhóm giữ nguyên thứ tự; nhóm thêm sau này viết đúng chỗ của nó trong bảng (theo lớp, theo chương).
3. Không đổi `js/`, câu hỏi, số câu, mã kì, tên chủ đề, `topic` của câu, nguồn của nhóm. “Ôn tiếp”, chủ đề gợi ý của Hôm nay đi theo danh mục nên tự đổi theo.

**Xong khi:**
- `tests/kiem-tra-de.js` báo lỗi khi chủ đề nhóm trong danh mục không theo thứ tự của bảng nhóm (thử với danh mục hiện nay: báo đủ 8 file 12-congnghe.js, 12-diali.js, 12-hoahoc.js, 12-ktpl.js, 12-lichsu.js, 12-sinhhoc.js, 12-tin.js, 12-toan.js).
- `node tests/ghep-de.js --chu-de` ghi lại khối danh mục: so khối cũ và mới bằng code, cùng các mục, cùng số câu, cùng mã kì, chỉ thứ tự chủ đề nhóm đổi.
- Linh, ngày 28/12/2026, nhóm “Thi tốt nghiệp THPT”: Hóa học có “Lớp 10 · Cấu tạo nguyên tử” đứng đầu phần nhắc lại; ôn xong “Lớp 11 · Nitrogen – Sulfur” thì “Ôn tiếp: Lớp 11 · Đại cương về hoá học hữu cơ”.
- `node tests/kiem-tra-de.js` in DE OK, `node tests/thu-cong-cu.js` in CONG CU OK, `node tests/e2e.js` in E2E OK (bước nào ghi cứng tên chủ đề kế tiếp thì tính từ danh mục).

**Khác đề xuất, chỗ bản chốt chưa nói** (PR #596):
- Không bước nào của `tests/e2e.js` ghi cứng tên chủ đề kế tiếp. Bước K8 thêm một phép so: trên màn, các nhóm của mỗi môn đứng theo thứ tự của bảng nhóm.
- Chú thích ngay trên bảng nhóm thêm một câu: thứ tự trong bảng là thứ tự hiện ra. Bảng không đổi.
- Chủ đề lớp 12 giữ chỗ (ý 1) nên ở năm môn vẫn có chủ đề lớp 12 đứng xen giữa phần nhắc lại: Công nghệ 4, Địa lí 2, GDKT&PL 5, Lịch sử 5, Sinh học 3. Ví dụ Địa lí: “Lớp 10 · Địa lí dân cư”, rồi “Phát triển kinh tế – xã hội ở Đông Nam Bộ”, “Sử dụng hợp lí tự nhiên ở Đồng bằng sông Cửu Long”, rồi “Lớp 10 · Địa lí ngành công nghiệp”.

#### Phiên UX33 · Nghỉ hè, lên lớp mới, lịch năm học sau (X115; phiên ứng viên, chủ app chọn)

Hạn: trước 14/5/2027, sau B1, trước G1. Sửa `js/`, `data/`, thêm một cột ở máy chủ (chủ app chạy SQL): chủ app Merge.

**X115. Hết kì thi thì app hết việc; không có đường lên lớp mới (Nặng khi mở bán; mọi vai).**
- Từ 15/5/2027 Lịch thi của lớp 4–8, 10, 11 ghi “Không còn kì thi nào”, tab Bài ôn không có kì sắp tới. Khách mua từ tháng 6/2027 (bán cho năm học mới) mở app lần đầu sẽ thấy đúng màn đó.
- Ngày 6/9/2027 Bin vẫn ở lớp 4. App không nhắc gì; bố mẹ phải tự tìm “Sửa hồ sơ”, đổi ô Khối cho từng con. Đổi xong, lịch của lớp 5 vẫn là lịch năm cũ, đã qua hết.

![Đề xuất UX33: Khu phụ huynh sau kì thi cuối; con đã lên lớp 5, lịch dự kiến năm học 2027–2028](hinh-ux-4x/ux33-de-xuat.jpg)

**Đề xuất:**
1. **Thẻ “Các con lên lớp mới?”** ở đầu Khu phụ huynh, từ ngày sau kì thi cuối của con (lớp 9: sau thi vào 10; lớp 12 không có dòng) đến khi mọi con đã chọn. Mỗi con một dòng có ô chọn sẵn: “Lớp 4 → lớp 5 · 5A”; bỏ chọn thì “Giữ lớp 4, hè này ôn lại”. Một nút chính “Lên lớp cho 2 con”, một link “Để sau” (hiện lại ngày 1/8). Tên lớp đổi số khối theo (4A thành 5A); sang trường mới (lớp 5 lên 6, 9 lên 10) thì để trống. Lên lớp 10: app mời chọn môn như UX20.
2. **Năm học của hồ sơ:** thêm trường `year` (“2027–2028”), ghi khi tạo hồ sơ hay lên lớp từ ngày 1/6; hồ sơ cũ là “2026–2027”. Con chỉ thấy kì thi của năm học đó, nên con giữ lớp cũ để ôn hè không bị nhắc “giữa kì I còn 134 ngày”. Kết quả, chuỗi ngày, huy hiệu giữ nguyên; “Chủ đề hay sai” chỉ xét chủ đề của khối đang học.
3. **Lịch 2027–2028:** file `data/calendar-2027-2028.js`, mã kì mới, gắn cùng đề; ngày dự kiến lấy theo lịch năm nay dời 364 ngày. Bộ, Sở công bố thì lượt PO sửa ngày. Kì của năm học trước không hiện ở Lịch thi, tab Bài ôn của năm học sau.
4. Khách tạo hồ sơ từ 1/6: chọn khối là lớp con sẽ học, thấy ngay lịch dự kiến và chủ đề đầu năm.

Không làm: tự động lên lớp không hỏi; bản riêng cho hè; đổi ngày kì thi đã sửa tay.

## 5. Ghi nhận khác, chưa cần phiên

- **Máy riêng của con lớn** (An, Linh): mỗi lần mở app phải chọn lại hồ sơ ở “Ai đang học?”, vì hồ sơ đang dùng giữ trong sessionStorage. Lựa chọn “Máy này của Linh” có thể bớt 1–5 chạm mỗi lần. Chờ ghi chép dùng thử.
- **Tab Kết quả với con lớp 4:** “Điểm trung bình tháng”, “Theo môn · 30 ngày” trừu tượng với con 9 tuổi, nhưng Bin thường xem cùng mẹ. Chờ ghi chép dùng thử.
- **L47** (Phiên 9u; cách sửa ở mục 2 của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md), đoạn “Phiên 9u”) đã ghi điểm của đề tính điểm có câu tự luận. UX18, UX19 làm sau 9u.
- Lịch thi của phụ huynh bản lưu trên máy có tab “Mọi khối” dài 7,9 màn khi nhà có 4 con ở 4 khối. Bản đám mây (UX2) đã chia tab theo con, nên không cần sửa.
- **Màn chưa theo quy tắc “tối đa một hành động chính, một phụ, một thứ ba”** (mục 2; ghi ngày 25/11/2026, chưa có phiên). Hai màn này dùng lúc xem lại, không phải lúc bắt đầu, nên UX22 chưa sửa. PD rà các màn còn lại ở đợt UAT sau.
  - Màn kết quả đề: nút chính “Ôn lại N câu sai”, nút phụ “Làm lại cả đề”, thêm “Làm đề khác” (đề ngẫu nhiên), tối đa ba nút “Ôn 10 câu: <chủ đề>”, link “Báo câu này sai” trong từng câu.
  - Báo cáo tuần của bố mẹ: nút chính “Gửi báo cáo”, thêm “Chép tin nhắn”, “In”, “Sửa hồ sơ”, hai nút chọn tuần, link “Xem cả năm →”, “Bài ôn của <tên> →”.
- **“Ai đang học?” với năm hồ sơ con** (trang thật, 9/12/2026): ở 360 × 740 ô Phụ huynh nằm dưới màn đầu; hồ sơ xếp theo lúc tạo (lớp 4, 6, 9, 12, 5), không theo khối. Gói Miễn phí cho tối đa 5 hồ sơ, nên chỉ gặp ở nhà đông con. Chờ ghi chép dùng thử.
- **Chi tiết kì thi của con chưa ôn gì** (UX23c, 9/12/2026): không có dòng tiến độ; link “Ôn cho kì này →” là dòng cuối của hộp, dưới nút lịch điện thoại, môn và phạm vi, nên ở 360 × 740 nằm dưới màn đầu. Đợt UAT 22/12/2026 xem lại: link nằm đúng sau thanh tab, thành L63 (Phiên 9af, chuyển link lên trên nút lịch).
- Hai ghi nhận cũ đã chuyển vào Phiên UX29 ngày 16/12/2026: đề tính điểm ở thẻ “Bạn đã ôn rồi” (ghi 8/12/2026; nay là X96) và khoảng số trong lời dặn ngắt sau gạch nối (ghi 9/12/2026; ý 7 của UX29).
- **Đề mẫu “Thử nghiệm” hiện với con lớp 6** (kiểm thử 16/12/2026): đề `thunghiem6-dang-cau-moi` (“Đề thử nghiệm · Các dạng câu mới”, không gắn kì thi; CLAUDE.md gọi là đề mẫu đủ các dạng câu) nằm ở nhóm “Đề khác” bên đề và thành môn “Thử nghiệm” (7 chủ đề) ở nhóm “Chủ đề khác” của Na. Con có thể nghĩ đây là đề của trường. Lượt PO quyết: ẩn với học sinh (chỉ Quản trị, Phụ huynh xem thử) hay giữ làm bài làm quen các dạng câu. **Chủ app chốt 17/12/2026: giữ** (bài làm quen các dạng câu); không thêm việc.
- **Viền focus, viền ô nhập của bốn bài ôn dạng trang** (X92, X93; kiểm thử 16/12/2026): cùng hai chỗ như app, viền focus `--sun` #f5b700 1,65–1,80:1 ở giao diện sáng, viền ô nhập 1,3:1. **Chủ app duyệt 17/12/2026: gộp vào UI3b** (mục 4, đoạn “Bốn bài ôn dạng trang”).
- **Kì đang thi mà app chưa có đề** (22/12/2026): Hôm nay của Duy lớp 11 ghi “Kiểm tra giữa học kì II còn 83 ngày”, không nhắc kì cuối kì I đang diễn ra, vì `practiceEvent` chỉ nhận kì có bài. Hết khi các phiên N11-ck1-* xong (hạn 20/1/2027); chưa thêm phiên. Hết từ 23/12/2026 (N11-ck1-* xong): ngày 28/12 Hôm nay của Duy đã gợi ý đề của kì đang thi.
- **Tên đọc và tiêu đề trang** (axe-core, 22/12/2026): `aria-label` của dòng chủ đề (tab Bài ôn), của thẻ con khác chữ đang hiện (WCAG 2.5.3: người điều khiển bằng giọng nói đọc chữ trên màn thì không trúng); nhiều màn không có `h1` (tab Bài ôn, Kết quả, màn làm bài). Nhẹ, làm khi có phiên đụng tới các màn đó. Từ 28/12/2026: phần của tab Bài ôn, tab Kết quả, thẻ con ở Phiên UX32 (đã làm ở PR #588); còn màn làm bài, trang chính của phụ huynh chưa có `h1`; nút chọn ngày “T2”… “CN” của thẻ “Nhắc con ôn bài” có tên đọc “Thứ hai”…, khác chữ đang hiện.
- Ba ghi nhận ngày 22–23/12/2026 đã xử lí ở lượt kiểm thử thiết kế 23/12/2026 (mục 6): “Lớp N” tách dòng ở Lịch thi “Mọi khối” (UX29 đã sửa); viền focus bị khung `.list`, `.grp` cắt (X105, Phiên UI3c ở mục 4); ô số câu đang mở giống ô đang focus ở giao diện sáng (chấp nhận).
- Hai ghi nhận của Phiên UI3c (23/12/2026) đã xử lí ở lượt kiểm thử thiết kế 24/12/2026 (mục 6): nút đang focus khuất sau thanh dính (X106), khung đoạn đọc còn viền focus mặc định (X107); cả hai thành Phiên UI3d (mục 4); chủ app chọn cùng ngày, duyệt sửa cả bốn bài ôn dạng trang.
- **Viền vàng của thẻ kì đang diễn ra lộ hai bên thanh trên** (kiểm thử thiết kế 30/12/2026): thẻ `.ev.now` có vòng `box-shadow: 0 0 0 1px var(--sun)` rộng hơn thẻ 1px mỗi bên, còn thanh trên dính `.top` chỉ rộng bằng cột nội dung (328px ở máy 360px). Chạm thẻ kì đang thi ở Lịch thi thì hộp chi tiết cuộn lên, thẻ nằm dưới thanh trên, hai vạch vàng 1px hiện ở hai mép thanh trên, cạnh logo và hình đại diện (sáng và tối). Có từ trước, nhẹ: sửa khi có phiên đụng tới `css/app.css` (vòng vẽ vào trong bằng `inset`, hoặc thanh trên phủ cả lề).

## 6. Kiểm thử thiết kế sau khi gộp

Như mục 5 của [CAI-TIEN-UX-2X.md](CAI-TIEN-UX-2X.md). Kết quả của các phiên 4.x ghi vào mục này. Chỗ lệch thành mã X mới, nối tiếp mã lớn nhất, và một phiên sửa ngắn.

UX32, UX31, K8, K7 và hình của Phiên 9al kiểm thử ngày 30/12/2026 trên `main` `09f3d6b` (sau PR #593), bản lưu trên máy, 360 × 740 sáng và tối; ngày đặt bằng đồng hồ của Playwright: 28/12/2026, 12/1/2027, 20/6/2027 (19:30). Gia đình mẫu ở mục 3, “Đợt UAT 28/12/2026”, thêm một hồ sơ Khoa đã chọn bốn môn (Vật lí, Hóa học, Sinh học, Tin học). `node tests/kiem-tra-de.js` in DE OK, `node tests/e2e.js` in E2E OK (91 bước), `cloud-e2e.js` in CLOUD E2E OK (210 kiểm tra). `audit` sạch ở 42 màn PD tự chụp. Đi Tab hết các màn mới (`quetVien`, 538 chỗ dừng): viền focus không bị khung cắt, mọi cặp màu từ 3:1; đi Tab, Shift+Tab (`quetChe`, 916 chỗ dừng): không chỗ nào khuất sau thanh dính, trừ ô chữ của màn nhập đề (đoạn K7).

![UX32, UX31 với khung J1, J2, E1, E2: sáng, tối](hinh-ux-4x/kt-30-12.jpg)

### UX32 · Kì đã qua có nhóm riêng ở tab Bài ôn · PR #588 · kiểm thử 30/12/2026

**Kết luận:** đạt, sáng và tối; khớp khung J1, J2.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| 12/1/2027, Bin, Khoa | Khớp | bên đề: hai kì sắp tới, rồi “Kiểm tra cuối học kì I · Đã thi 28/12 – 8/1/2027 · 15 đề”, “Kiểm tra giữa học kì I · Đã thi 2/11 – 13/11/2026 · 4 đề” (Bin), nút “Đề 1”, “Đề 2”, “Đề trộn”, không ghi tên kì; bên chủ đề “Học kì I · Đã thi · 1 bộ ôn · 44 chủ đề”, không còn “Chủ đề khác” |
| 20/6/2027, Khoa, An, Linh | Khớp | Hôm nay “Đã hết các kì thi năm nay. Ôn lại 10 câu để khỏi quên.”; bên đề 3,0, 2,4, 3,1 màn (mốc 3,5), bên chủ đề 3,1, 3,8, 3,3 màn; nút vàng “Ôn” ở 584, 486, 596px, trên thanh tab (677px) |
| Lượt dở, đề tự soạn, kì tự thêm | Khớp | “◐ Đề 3” là nút vàng ở nhóm cuối kì I; “Đề khác” chỉ còn đề tự soạn và đề của kì tự thêm đã qua (ảnh `lam-do`, `de-khac` của bước UX32) |
| `h1`, tên đọc | Khớp | mỗi tab một `h1` (“Bài ôn lớp 10”); tên đọc của dòng chủ đề, thẻ con mở đầu bằng chữ đang hiện (bước UX32) |
| Viền focus, chỗ dừng | Khớp | Bin 12/1 hai bên (cả khi mở hết các nhóm), Khoa (bốn môn) 20/6 hai bên: 356 chỗ dừng, không chỗ nào bị cắt hay khuất |

**Khác nhưng chấp nhận:** tám ý ở “Khác đề xuất” của phiên (mục 4), đúng như đã ghi. Code còn hiện thẻ “Bạn học 8 môn? Chọn môn để danh sách gọn hơn.” (UX20) ở đầu tab khi con lớp 10–12 chưa chọn môn; khung J2 không vẽ thẻ này, nút vàng vẫn nằm trong màn đầu.

### UX31 · Đề theo đề của Sở được tính; phạm vi thi, ô điền, trang chấm dễ đọc · PR #589 · kiểm thử 30/12/2026

**Kết luận:** đạt, sáng và tối; khớp khung E1, E2.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| X108 · đề của Sở được tính | Khớp | An chấm “Toán 9 · Cuối kì I · Theo đề Hà Nội 2026” 9,5/10: báo cáo “Môn chưa làm: Ngữ văn, Tiếng Anh, KHTN, còn 4 môn nữa.”, tin nhắn có “• Đề theo đề của Sở: Toán 9,5/10 (tự chấm).”, Hôm nay “Làm thêm: Ngữ văn · Đề trộn (gần thi).” |
| X109 · phạm vi theo môn | Khớp | Khoa (bốn môn): tám dòng Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh học, Lịch sử, Tin học, “Trọng tâm …” chữ mờ, không còn dòng “Môn: …”; Na: tám dòng. L79: bước UX31 (lịch ngày 10/11/2026) |
| X110 · ô điền | Khớp | gõ 41 kí tự: ô rộng 286px, hai dòng, mép phải ở 323px, trong thẻ (344px) |
| X111 · trang cả đề, chấm từng bài | Khớp | tiêu đề thẻ “Bài II. Phương trình, … (3,5 điểm)”, điểm chữ mờ; “← Bài I” nút viền bên trái “Bài III →” (rộng 93, 105px, cao 51px); về bài trước rồi sang lại, mức còn nguyên |
| X116 · nhãn câu | Khớp | Toán 12 tốt nghiệp, làm như thi: “Phần II · 1 điểm · Đúng hay sai? Chọn cho từng ý” |
| X112, L80 | Khớp | bước UX31 đo bằng `getClientRects` |

**Khác nhưng chấp nhận:** chín ý ở “Khác đề xuất” của phiên. Thêm hai chỗ PD thấy: tiêu đề chấm bài ghi đủ tên bài của đề theo đề của Sở (“Chấm bài: Bài II. Phương trình, bất phương trình, hệ phương trình (3,5 điểm) · 2/5 bài”, bốn dòng, cao 108px; 22 tên bài dài hơn 30 kí tự ở 10 đề), cùng chữ với trang cả đề, còn nút dùng tên ngắn; ô điền hai dòng vẫn căn giữa như ô một dòng. Khung E2 vẽ đề minh họa (“Bài 2 (1,5 điểm) · 2/7 bài”); code ghi tên, điểm của bài theo từng đề: không vẽ lại.

### K8 · Chủ đề gộp cho kì thi tốt nghiệp · PR #590 · kiểm thử 30/12/2026

**Kết luận:** đạt, sáng và tối. Thứ tự chủ đề nhắc lại thành X117 (Phiên K8b, mục 4).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Linh thấy dòng của chủ đề nhắc lại | Khớp | nhóm “Thi tốt nghiệp THPT · 11/6 – 12/6/2027 · 295 chủ đề”; Hóa học 34 dòng, Công nghệ 40, mỗi dòng 10 câu |
| Ôn một chủ đề lấy câu lớp 11 | Khớp | màn mở đề “10 câu của chủ đề này, rút từ 45 câu trong các đề lớp 11 và 12, …”; màn kết quả, “Chủ đề hay sai · 30 ngày” ghi “Lớp 11 · Nitrogen – Sulfur” |
| Báo câu sai, mất mạng | Khớp | bước K8 (mã đề lớp 11; đề mở được khi file đã tải) |
| Thứ tự trong môn | **Lệch nhẹ** | X117: chủ đề nhắc lại không theo lớp, theo sách; “Ôn tiếp” nhảy cách chương |

**Khác nhưng chấp nhận:** bảy ý ở “Khác đề xuất” của phiên.

### K7 · Nhập đề dán từ Word · PR #592 · kiểm thử 30/12/2026

**Kết luận:** đạt, sáng và tối. Phiên không có khung; so với ảnh đề xuất `k7-de-xuat.jpg`.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Dán đề năm câu | Khớp | “Nhận được 2 câu: 1 trắc nghiệm, 1 tự luận. 3 câu chưa có đáp án: chạm để chọn ở các thẻ viền đỏ.”, “Bỏ qua 5 dòng không phải câu hỏi”, ba thẻ viền đỏ “Chưa có đáp án” |
| Chạm để chọn | Khớp | lựa chọn A–D là nút; Đúng, Sai cho từng ý; ô “Đáp án”, nút “Thêm đáp án”, link “Đây là câu tự luận”; nút cao từ 44px |
| Hướng dẫn | Khớp | mở đầu bằng câu mẫu kiểu Word; mẫu riêng của app, `<svg>` ở “Các dạng khác” |
| Viền focus | Khớp | 64 chỗ dừng (sáng, tối), viền từ 3:1 |

**Khác nhưng chấp nhận:** bảy ý ở “Khác đề xuất” của phiên. Nút Đúng, Sai chia đôi hàng như màn làm bài (ảnh đề xuất vẽ nút nhỏ). Đi lùi bằng Shift+Tab tới ô chữ `#bSrc` (cao 200px, chữ đã dán dài hơn ô): phần đầu ô khuất 160px sau thanh trên, vì trình duyệt chỉ cuộn tới con trỏ ở cuối chữ, như ô viết nhiều dòng thò xuống đáy màn hình mà `quetChe` đã không tính.

### Hình của Phiên 9al · PR #579 · kiểm thử 30/12/2026

**Kết luận:** đạt. Tám biểu đồ của L75 và phả hệ `sinhhoc12-ck1-de1` câu 21 (L74), vẽ trong thẻ câu hỏi ở 360px, sáng và tối: số nằm trọn trong phần của nó hay đứng ngoài, có chấm và vạch nối; không số nào bị đường ranh cắt; “hình tô kín” đúng ở cả hai giao diện (giao diện tối: người mắc bệnh là hình tô sáng).

![Ba trong chín hình của Phiên 9al: sáng, tối](hinh-ux-4x/kt-30-12-9al.jpg)

### Chung (30/12/2026)

- Mã X mới: X117 (Phiên K8b, mục 4), đầu bảng “Hàng đợi” ở mục 7 của [KE-HOACH-NOI-DUNG.md](KE-HOACH-NOI-DUNG.md); chỉ đổi `tests/` và danh mục chủ đề nên lượt tự chạy làm và tự gộp. Mã X tiếp theo X118.
- Ghi nhận mới ở mục 5: viền vàng của thẻ kì đang diễn ra lộ hai bên thanh trên.
- Lời giao việc của UX32, UX31, K8, K7 bỏ khỏi mục 7 của KE-HOACH-NOI-DUNG.md. Đến đây mọi phiên giao diện đã gộp đều đã kiểm thử thiết kế; UX33 vẫn chờ chủ app chọn.
- Figma: section [UX31–UX33](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=686-7889): J1, J2, E1, E2 khớp code, không vẽ lại; tag “Đã làm · PR #588, #589, #590 · kiểm thử 30/12/2026”, ghi chú thêm mục kiểm thử, chú thích, tên khung ghi số PR; F1, F2 vẫn là đề xuất.

UI3d, K6, K5 và phần giao diện của các phiên 9af, 9ad, 9ag, 9ac, 9ak, 9ai kiểm thử ngày 28/12/2026 trên `main` `9a1ae98` (sau PR #576), bản lưu trên máy, 360 × 740 sáng và tối; bốn bài ôn dạng trang mở trong khung của app; Khu phụ huynh, màn đăng nhập bản đám mây qua ảnh và số đo của `tests/supabase/cloud-e2e.js`. Gia đình mẫu ở mục 3, “Đợt UAT 28/12/2026”. `node tests/kiem-tra-de.js` in DE OK, `node tests/e2e.js` in E2E OK (87 bước), `cloud-e2e.js` in CLOUD E2E OK (208 kiểm tra). Đến đây mọi phiên giao diện đã gộp đều đã kiểm thử thiết kế.

![K6 với đề thật: tab Bài ôn sáng, tối, đang làm dở, Hôm nay sau khi chấm, màn mở đề](hinh-ux-4x/kt-28-12-k6.jpg)

### UI3d · Nút đang focus không khuất sau thanh dính; khung đoạn đọc có viền focus · PR #530 · kiểm thử 28/12/2026

**Kết luận:** đạt, sáng và tối.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| X106 · app | Khớp | 708 chỗ dừng bằng Tab và Shift+Tab (Bin, Linh, Mẹ Hạnh, Quản trị; tab Bài ôn hai bên, Lịch thi, Đề có sẵn, Các con): không chỗ nào khuất hẳn hay khuất một phần sau thanh trên, thanh tab |
| X106 · bốn bài ôn dạng trang | Khớp | đo trong khung của app, trang đầu, trang bài học, luyện tập, câu có đoạn đọc; bài lớp 6 đi lùi từ cuối trang (trước: 10 trên 28 khuất hẳn) còn 0 |
| X107 · khung đoạn đọc | Khớp | viền 3px, cách 2px, đủ bốn cạnh; tối là vàng `--sun` (ảnh `hinh-ui3d/doan-doc.jpg`) |
| Các chỗ cuộn tới đang có | Khớp | các bước tự động có sẵn (UX20, UX30, L63) in OK: thẻ Môn học, môn vừa ôn, chi tiết kì thi dừng đúng chỗ |

**Khác nhưng chấp nhận** (phiên ghi ở mục 4): cuối trang chừa 71px thay 76px vì thanh tab cao 63px; thêm luật cho ô ngày, ô giờ; khung đoạn đọc lùi 5px ở bên trái để cạnh trái của viền không nằm trên vạch màu. Hai chú thích trong `js/app.js` (dòng 1308, 2220) còn nhắc `scroll-margin` cũ, sửa khi có phiên đụng tới.

### K6 · Đề theo đề kiểm tra chung của Sở · PR #574; đề thật ở PR #575, #576 · kiểm thử 28/12/2026

**Kết luận:** đạt, sáng và tối. Phiên K6 làm bằng dữ liệu giả; lượt này đi bằng hai bộ đề thật (Toán 9, Ngữ văn 9). Chỗ khó dùng còn lại thành X108, X111 (Phiên UX31).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Dòng riêng của môn | Khớp | “Toán · theo đề của Sở”, “Mỗi đề 90 phút”, nút “Hà Nội 2026”, “TP.HCM 2026”; làm xong một đề: ✓, “Đã làm 1/2 đề · mỗi đề 90 phút” |
| Tên đề ở mọi chỗ | Khớp | màn mở đề, trang cả đề, kết quả “Toán 9 · Cuối kì I · Theo đề Hà Nội 2026”; thẻ làm tiếp “Toán · Theo đề Hà Nội 2026” |
| Hôm nay sau khi chấm | Khớp | “đề theo đề của Sở 9,5/10 (tự chấm)” |
| Kì đã qua | Khớp | nhóm “Đề khác” ghi “Cuối kì I · Hà Nội 2026” (Phiên UX32 đưa về nhóm của kì) |
| Không lẫn với đề thi thử | Khớp | thẻ “Thi tuyển sinh vào lớp 10” vẫn “đã làm 0/22”; không chỗ nào gọi là đề thi thử |
| Hôm nay, báo cáo tuần coi là đã làm môn đó | **Lệch** | X108: “Môn chưa làm: Toán, …”, “Làm thêm: Toán · Đề trộn”; tin nhắn không có điểm |
| Chữ gọn ở màn mở đề, trang cả đề, Theo phần | **Lệch nhẹ** | X111 |

### K5 · Đề tính điểm (thi thử vào 10, tốt nghiệp) · PR #198 · kiểm thử 28/12/2026

**Kết luận:** đạt, sáng và tối. Phiên tháng 10 chưa có lượt kiểm thử màn riêng; lượt này Linh làm trọn “Toán 12 · Thi thử tốt nghiệp · Đề 1” (22 câu) và “Ngữ văn 12 · Thi thử tốt nghiệp · Đề 1” (8 câu).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Màn mở đề, thứ tự phần | Khớp | “22 câu · 90 phút · chấm thang 10 điểm như đề thật.”; câu đi đúng Phần I, II, III |
| Điểm của đề, Theo phần | Khớp | “2,85/10”, 1/3 · 1,85/4 · 0/3; câu 4 ý tính theo từng ý; bảng câu 5 đúng, 17 chưa đúng |
| Đề có phần tự luận | Khớp | nộp xong chấm Phần I, Phần II trước; “1,5/3 · Điểm phần app chấm”, “Tổng tạm tính: 1,5/10 điểm, còn phần tự luận chưa tự chấm.” |
| Nhãn câu lúc làm như thi | **Lệch nhẹ** | X116: ghi chủ đề, không ghi phần, điểm |

### Phần giao diện của các phiên sửa lỗi · 9af (PR #505), 9ad (PR #473), 9ag (PR #518), 9ac (PR #544), 9ak (PR #545), 9ai (PR #573) · kiểm thử 28/12/2026

**Kết luận:** đạt cả sáu, sáng và tối.

| Phiên | Kết quả | Ghi chú |
|---|---|---|
| 9af · chấm dở thì giữ lại (L60) | Khớp | An nộp “Theo đề Hà Nội 2026”, chấm 2/5 bài rồi rời màn: Hôm nay “Chấm tiếp · còn 3 bài”, nút đề có “◐”, màn mở đề có thẻ “Chấm tiếp”; mở lại đúng Bài III, tổng tạm tính 5,5/10 như trước; “Làm như thi”, “Làm lại cả đề” hỏi trước khi bỏ |
| 9af · chi tiết kì thi (L62, L63) | Khớp | link “Ôn cho kì này →” ở 225–377px, thanh tab bắt đầu từ 677px; kì chưa có bài ghi “Chưa có bài ôn cho kì này.” |
| 9af · xem lại câu, chữ trên màn, trang admin (L61, L64, L65) | Khớp | hình, đoạn đọc, bốn ý, từng cặp có đủ, đánh dấu đúng ý sai; tab “Câu bị báo” các khối cách nhau. Còn nhãn “Vận dụng” ngắt đôi, “(bỏ trống)” bị gạch: X112 |
| 9ad · Tin học, Công nghệ lớp 4, 5 (L58) | Khớp | hai môn riêng ở tab Bài ôn hai bên, 7 và 6 chủ đề; kết quả cũ của môn gộp vẫn đọc được ở tab Kết quả, báo cáo |
| 9ag · dấu xuống dòng trong đề bài (L66) | Khớp | bài hai-cư ba dòng (`van10-ck1-de1` câu 6), hai ý a, b (`toan10-ck1-de2` câu 15) xuống dòng đúng chỗ |
| 9ac · lời dặn, hai hình mà màu là dữ kiện (L56, L57) | Khớp | Mặt Trăng nửa tối có gạch chéo; sơ đồ giáo dục mỗi phần một kí hiệu ●, ■, ▲ kèm màu: đọc được ở hai giao diện và khi mù màu |
| 9ak · biểu đồ (L70, L71) | Khớp | các phần của tám biểu đồ phân biệt được ở hai giao diện; cột không còn che số. Đường ranh cắt số ở phần mỏng (có từ trước): L75 |
| 9ai · nhãn “Gợi ý:”, link liên hệ (L68, L72) | Khớp | không còn “Gợi ý: Gợi ý:”; “Quên mật khẩu?” có link bấm được, cao từ 44px |

### Chung (28/12/2026)

- Mã X mới: X108–X116 (mục 4, “Đợt UAT 28/12/2026”): UX32 (X113), UX31 (X108–X112, X116), K8 (X114) ở bảng “Hàng đợi”; UX33 (X115) chờ chủ app chọn. Mã X tiếp theo X117.
- Lỗi mới L73–L80 ở nhóm AF của [SUA-LOI-CHAY-THU.md](SUA-LOI-CHAY-THU.md); mã lỗi tiếp theo L81.
- Chữ trong hình 12,7px ở máy rộng 360px (PR #571: 866 trong 1 638 hình vẽ cỡ 14 trên khung 320): chấp nhận, kém mức 13px 0,3px và phóng to được; hình mới dùng cỡ 15.
- Lời giao việc của UI3d bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md).
- Figma: ghi chú section UI3 thêm mục kiểm thử UI3d; section [UX31–UX33](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=686-7889) mới, sáu khung đề xuất, mỗi khung sáng và tối (J1, J2: UX32; E1, E2: UX31; F1, F2: UX33). Vẽ lại theo code: S6 (link “Ôn cho kì này →” ngay dưới ngày thi), W3 (dòng “Chấm sau cũng được: …”), 68 nhãn chữ hoa trong các khung vẽ trước UX26 thành chữ thường.

UI3c kiểm thử ngày 24/12/2026 trên `main` `4497bea` (sau PR #520 và các phiên gộp tới sáng 24/12: D2, làm đề lớp 10, 11), bản lưu trên máy, 360 × 740 sáng và tối; bốn bài ôn dạng trang mở riêng; Khu phụ huynh, trang admin qua ảnh và số đo của `tests/supabase/cloud-e2e.js`. Gia đình mẫu như lượt 23/12. `node tests/kiem-tra-de.js` in DE OK, `node tests/e2e.js` in E2E OK (85 bước), `cloud-e2e.js` in CLOUD E2E OK (206 kiểm tra).

![Ảnh của Phiên UI3c: nhóm gập, dòng chủ đề, “Đã qua · N mục” trước và sau](hinh-ui3c/truoc-sau.jpg)

### UI3c · Viền focus vẽ vào trong ở dòng của danh sách, nhóm; thanh trên không che viền · PR #520 · kiểm thử 24/12/2026

**Kết luận:** đạt, sáng và tối, đúng ảnh đề xuất `ui3c-de-xuat.jpg`. Hai ghi nhận của phiên (mục 5) có từ trước: X106, X107 thành Phiên UI3d (mục 4).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| X105 · dòng chạm mép khung | Khớp | đi bằng Tab hết các chỗ dừng (mở mọi nhóm) ở tab Bài ôn của Bin (hai bên), của Linh (bên chủ đề), Lịch thi của Mẹ Hạnh (mở “Đã qua”), bốn tab của quản trị; đo viền thật theo `outline-offset` lúc focus: không chỗ nào bị khung `.list`, `.grp` cắt; nhóm gập, dòng môn, dòng chủ đề, “Đã qua · N mục” có viền 3px vào trong, đủ bốn cạnh |
| Nút trong nhóm | Khớp | nút đề, nút “Ôn” vẫn cách 2px |
| Thanh trên của app (chủ app thêm 23/12) | Khớp | link, nút hàng đầu trang (“← Trang chính”, “Sửa hồ sơ”…) đủ cạnh trên; thanh trên 65px, nội dung chừa 5px, không màn nào dời chỗ (ảnh `hinh-ui3c/thanh-tren.jpg`) |
| Bài ôn dạng trang (chủ app duyệt 23/12) | Khớp | “Ôn theo bài” của lớp 4, lớp 6 viền vào trong; nút số câu, nút quay lại, logo của bốn bài đủ bốn cạnh, nằm gọn trong thanh trên (ảnh `hinh-ui3c/bai-on-thanh-tren.jpg`); phần dữ liệu không đổi |
| Kiểm thử của phiên | Khớp | bước UI3b của e2e đo khoảng 1 570 chỗ dừng mỗi giao diện; `quetVien` báo cả chỗ bị cắt một phần, chỗ bị thanh trên che |

**Khác nhưng chấp nhận:** ở góc bo của khung, viền vẽ vào trong hở 2–3px (như ảnh đề xuất). Figma: component `.top` vẫn cao 70, code là thanh 65px cộng 5px đầu nội dung, nhìn như nhau, không sửa các khung.

**Lệch có từ trước (phiên ghi ở mục 5):**
- X106: bấm Tab tới nút nằm sau thanh trên, thanh tab thì trình duyệt không cuộn: Bin, tab Bài ôn bên đề, 6/28 chỗ dừng khuất hẳn khi đi tới, 4/28 khi đi lùi; trang đầu IOE lớp 6, đi lùi, 21/107. Mức AA (2.4.11).
- X107: khung đoạn đọc dài (đề ngân hàng; bài ôn lớp 4, lớp 6) dùng viền mặc định 1px của trình duyệt.

### Chung (24/12/2026)

- Mã X mới: X106, X107 thành Phiên UI3d (mục 4): chủ app chọn cùng ngày, duyệt sửa cả bốn bài ôn dạng trang. Mã X tiếp theo X108.
- Lời giao việc của UI3c bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md); mục 3, mục 4 của file đó có dòng và lời giao việc của Phiên UI3d.
- Figma: phiên chỉ đổi CSS, không vẽ khung mới; ghi chú section UI3 thêm mục kiểm thử UI3c; section UX19→UX21, UX21→UI3 cách lại 200px, các section dưới dời xuống.

UX29, UX30, UI3b kiểm thử ngày 23/12/2026 trên `main` `7062523` (sau PR #513), bản lưu trên máy, 360 × 740 sáng và tối; Khu phụ huynh bản đám mây, trang admin xem ở ảnh và số đo của `tests/supabase/cloud-e2e.js`. Gia đình mẫu “Nhà Hạnh”: Mẹ Hạnh phụ huynh, Quản trị; Bin lớp 4, Na lớp 6, Mai lớp 7, An lớp 9, Linh lớp 12; ngày giả lập 23/12/2026 19:30 (kì cuối kì I của lớp 4 còn 5 ngày, lớp 6–12 đang thi). Bin đã ôn ba chủ đề (9/10, 8/10, 10/10) và làm như thi một đề Toán; An làm ra giấy đề thi thử Toán 9, tự chấm 7,5/10 sau 115 phút. `node tests/kiem-tra-de.js` in DE OK, `node tests/e2e.js` in E2E OK (84 bước), `cloud-e2e.js` in CLOUD E2E OK.

![Kiểm thử UX29 (23/12/2026): H1b app và Figma, H2 tự chấm, H3 tối, H4 ở 360px](hinh-ux-4x/kt-ux29-23-12.jpg)

![Kiểm thử UX30 (23/12/2026): lịch thi của phụ huynh, gợi ý ôn tuần sau, chủ đề hay sai, Ôn tiếp, Chọn khối](hinh-ux-4x/kt-ux30-23-12.jpg)

![Kiểm thử UI3b (23/12/2026): viền focus trong thẻ chính, ô PIN đang focus; sáng, tối](hinh-ux-4x/kt-ui3b-23-12.jpg)

### UX29 · Chủ đề ít câu; một từ cho mỗi thứ · PR #507 · kiểm thử 23/12/2026

**Kết luận:** đạt, sáng và tối. Khung H1–H4 khớp code; số trong khung là dữ liệu mẫu (đúng 77%, Linh lớp 12).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| H1 · đầu nhóm, môn chỉ đếm chủ đề từ 5 câu (X85) | Khớp | Bin: “Kiểm tra cuối học kì I · 28/12 – 8/1/2027 · 55 chủ đề”, “Đã ôn 3/55 chủ đề · đúng 90%”; giữa kì II 23, cuối năm 79 chủ đề; Toán 13 dòng, Tiếng Việt 10, Tiếng Anh 11, Lịch sử và Địa lí 11, Khoa học 9, Tin học 1; dòng giới thiệu “Mỗi chủ đề 5–10 câu, xem đáp án sau mỗi câu. Chủ đề màu vàng nên ôn trước.” |
| H1b · chủ đề ít câu | Khớp | cuối Khoa học “3 chủ đề ít câu, ôn trong đề: Ô nhiễm không khí; Động vật cần gì để sống; Chăm sóc cây trồng, vật nuôi.”; Tin học “6 chủ đề ít câu, ôn trong đề: …; Thông tin trên trang web và 3 chủ đề khác.”; sau thẻ IOE “Công nghệ chỉ có ở Làm đề như thi.” |
| Một từ cho mỗi thứ (X89) | Khớp | “Chủ đề khác · 1 bộ ôn”, ba nhóm IOE “Tự chọn · … · 1 bộ ôn”; thẻ kì thi ở Lịch thi “55 chủ đề · 15 đề”, “1 bộ ôn” |
| Hôm nay, huy hiệu | Khớp | gần thi: “Tiếng Việt · Đề trộn”, nút chính “Làm như thi · 40 phút”, phụ “Ôn chủ đề · Toán · Số chẵn, số lẻ” (chủ đề 10 câu); huy hiệu “Ôn 3/55 chủ đề hoặc làm 1/15 đề” |
| H2 · đề thi thử ở thẻ đã ôn (X96) | Khớp | An: “Hôm nay bạn đã ôn xong.”, “Hôm nay: 1 bài · 115 phút · đề thi thử 7,5/10 (tự chấm).”, “1 ngày liền”; tab Kết quả “1 bài trong 7 ngày”. H2 vẽ đề có phần app chấm (“6,5/10”, không có “(tự chấm)”), cùng mẫu chữ |
| H3 · “Xem lại bài làm” đếm riêng tự luận (X95) | Khớp | Mai, Toán 7 · Đề trộn làm như thi, 2 câu tự luận: “Bạn còn 7 câu chưa làm. 2 câu tự luận: bạn chấm ngay sau khi nộp, theo thang điểm của từng ý.”, “Bỏ qua (9)”, nút chính “Làm tiếp 9 câu”, phụ “Nộp bài”; hộp nộp bài cùng số |
| H4 · lời dặn | Khớp | 360px: “(Bài 1–37), sách Kết nối tri thức.” liền một dòng (U+2060 sau gạch nối) |
| “Lớp N” liền một dòng (mục 5, 22/12) | Khớp | Lịch thi “Mọi khối” của Mẹ Hạnh, danh sách kì thi của quản trị: 46 chỗ “Lớp N” trong tên kì đều có khoảng trắng không ngắt, không chỗ nào tách dòng |

### UX30 · Phụ huynh đọc đúng lúc, con ôn liền mạch · PR #511 · kiểm thử 23/12/2026

**Kết luận:** đạt, sáng và tối, đúng phần PO chốt 22/12/2026. Phiên không có khung trước: PD vẽ G1 (Lịch thi Khu phụ huynh), G2 (kết quả Ôn chủ đề) theo code.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| X97 · gợi ý theo lúc | Khớp | báo cáo tuần của Bin (23/12): “Sắp thi: mỗi môn làm ít nhất một đề như thi. Môn chưa làm: Tiếng Việt, Tiếng Anh, Lịch sử và Địa lí, còn 3 môn nữa.”; câu ngày ôn không ghi số phút; không còn “… chủ đề khác”; tin nhắn 444 kí tự |
| X98 · hay sai từ 2 câu | Khớp | “Làm tròn số” (8/10) vào tab Kết quả “Toán · 2 câu sai · Ôn 10 câu”, `#rpTopics`, tin nhắn; “Số có nhiều chữ số” (9/10) không vào; nhãn “Đã ôn lại ✓” ở bước của e2e |
| X99 · kì đã qua gom một dòng | Khớp | Mẹ Hạnh (chín khối): `#pastEv` “Đã qua · 11 mục” thu gọn dưới tab khối, kì đang thi đầu tiên cách đầu trang 523px (màn đầu); mở ra: không “Dự kiến”, chữ `--muted`, thẻ không mờ; quản trị: nhóm đứng đầu danh sách; Khu phụ huynh (ảnh cloud-e2e): “Đã qua · 2 mục”, dưới thẻ chỉ có link “Sửa” |
| X100 · Ôn tiếp | Khớp | ảnh của e2e (KHTN 6): đúng 10/10 thì nút chính “Ôn tiếp: An toàn trong phòng thực hành”, link “10 câu khác của chủ đề này”; sai 2 câu: chính “Ôn lại 2 câu sai”, phụ “Ôn tiếp: Kính lúp, kính hiển vi”; về tab Bài ôn: KHTN mở sẵn |
| X102 · giữ liền số, đơn vị | Khớp | ảnh của e2e: “2 cm + 4 cm”, “F<sub>ms</sub> max” không tách dòng; chữ có thẻ HTML hiện nguyên (`esc()` trước) |
| X103 · một nút vàng | Khớp | trang chính của Mẹ Hạnh và của quản trị (bản lưu trên máy): một nút vàng “Tải file sao lưu”; Cài đặt Khu phụ huynh (ảnh cloud-e2e): không có nút vàng |
| X104 · Chọn khối | Khớp | Thêm học sinh: ô Khối “Chọn khối”, `required`; bản đám mây ở cloud-e2e |

### UI3b · Viền focus, viền ô nhập đủ tương phản; manifest chỉ khai biểu tượng PNG · PR #513 · kiểm thử 23/12/2026

**Kết luận:** đạt, sáng và tối. Hai ghi nhận của phiên (mục 5): viền focus bị khung `.list`, `.grp` cắt (có từ trước) thành X105, Phiên UI3c (mục 4); ô số câu đang mở giống ô đang focus ở giao diện sáng: chấp nhận (dưới).

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| X92 · viền focus | Khớp | 3px, cách 2px. Sáng `--ink`: 14,60:1 trên giấy, 16,47:1 trên thẻ; tối `--sun`: 11,19:1, 10,06:1; trong thẻ chính `--sun`: 4,76:1 (sáng), 7,97:1 (tối). 74 điểm dừng ở Tài khoản, Hôm nay, Thêm học sinh |
| X93 · viền ô nhập | Khớp | `--field` #8a8377 trên thẻ trắng 3,75:1; tối #6b7876 trên #182021 3,61:1 |
| X94 · manifest | Khớp | chỉ `icon-192`, `icon-512` (any), `icon-maskable-512` (maskable) |
| Bốn bài ôn dạng trang | Khớp | ảnh của e2e: viền focus trong `.hero` là màu chữ của thẻ, ở mọi màu môn; ô viết đoạn văn viền theo tông của bài |
| Trang admin 1366 × 768 | Khớp | ảnh, số đo của cloud-e2e (dùng chung css/app.css) |

**Lệch có từ trước:** viền focus bị khung cắt: nhóm đang gập không thấy viền, dòng giữa danh sách chỉ thấy nét trên, dưới (X105, Phiên UI3c, mục 4).

**Khác nhưng chấp nhận:** ô số câu đang mở (vòng 2px `--ink`, cách 2px) và ô đang focus (viền 3px `--ink`, cách 2px) giống nhau ở giao diện sáng; ở tối khác màu (`--ink` sáng và `--sun`). Chỉ gặp khi đi bằng phím trong bảng số câu; viền focus dày hơn và đi theo phím Tab, ô đang mở đứng yên ở câu đang làm. Đổi dấu ô đang mở thì phải đổi chú thích “Đang làm”, các khung và bốn bài ôn. Xem lại khi ghi chép dùng thử có người dùng bàn phím nhầm.

### Chung cho ba phiên (23/12/2026)

- Mã X mới: X105 thành Phiên UI3c (mục 4); chủ app chọn cùng ngày, duyệt sửa cả hai bài ôn l4, l6. Mã X tiếp theo X106.
- Lời giao việc của UX29, UX30, UI3b bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md); mục 3, mục 4 của file đó có dòng và lời giao việc của Phiên UI3c.
- Figma, bộ biến `OnUp/Color`: thêm `focus` (sáng = ink, tối = sun) và `field` (#8a8377 / #6b7876); component `.field`: viền ô gắn `field`, trạng thái focus là vòng 3px `focus`; viền focus của Z1 gắn `focus`.
- Figma, trang 4.x: section UX29 có nhãn “Đã làm · PR #507 · kiểm thử 23/12/2026” và mục kiểm thử trong ghi chú; section UI3 thêm khung UI3e (viền focus trong thẻ chính, sáng, tối) và mục kiểm thử UI3b, cao thêm, các section dưới dời xuống; section UX30 mới ở cuối trang (G1, G2 sáng, tối; ghi chú). Nút “Chọn hồ sơ khác” ở Y2, K4, M2 đổi sang nút viền (`btn ghost sm`) như code.

UI3, Logo kiểm thử ngày 16/12/2026 trên `main` `ac4a71b` (sau PR #469), bản lưu trên máy, 360 × 740 ở Sáng, Tối, “Theo máy” (máy sáng và máy tối), thêm máy để tối mà chưa chọn giao diện; trang admin thêm 1366 × 768. Gia đình mẫu “Nhà Hạnh”: Mẹ Hạnh phụ huynh; Bin lớp 4, Na lớp 6, Mai lớp 7, An lớp 9, Linh lớp 12; ngày giả lập 16/12/2026. 32 màn mỗi giao diện, của ba vai: thiết lập lần đầu, “Ai đang học?”, nhập PIN; Hôm nay, Bài ôn hai bên, Lịch thi, Kết quả; mở đề, làm đề, bảng số câu, “Xem lại bài làm”, kết quả, Ôn chủ đề, trang cả đề của đề làm ra giấy (UX18); 4 bài ôn dạng trang; Khu phụ huynh, Tài khoản › Giao diện, báo cáo tuần và bản in; màn chờ hải cẩu. Bản đám mây: `tests/supabase/cloud-e2e.js` trên cùng commit in CLOUD E2E OK (có kiểm tra “Logo: trang admin có logo SVG cao 40px”, sáng, tối); trang admin (đăng nhập, danh sách, xem nhanh, Câu bị báo) chạy thêm trên máy chủ giả ở 1366 × 768. `tests/e2e.js` in E2E OK. Mọi màn `audit` sạch, không lỗi JavaScript. So với Figma: trang “🎨 Branding · OnUp” (khung 07, 08, 10), khung UI3a–d và các khung 4.x. Script để trong thư mục nháp của PD, không vào repo.

![Kiểm thử thiết kế UI3, Logo (16/12/2026): “Ai đang học?”, Hôm nay, màn mở đề, Giao diện; tối: bài ôn l6, màn chờ hải cẩu](hinh-ux-4x/kt-16-12-a.jpg)

![Trang admin 1366 × 768 sáng, tối; biểu tượng app, favicon; X92, X93 hiện nay và đề xuất (16/12/2026)](hinh-ux-4x/kt-16-12-b.jpg)

### UI3 · Màu Cổ vịt, giao diện sáng mặc định, công tắc Sáng/Tối/Theo máy, màn chờ hải cẩu · PR #424 · kiểm thử 16/12/2026

**Kết luận:** đạt, sáng và tối. Mọi cặp chữ đạt từ 4,5:1. Hai chỗ thành phần dưới 3:1 có từ trước UI3: viền focus ở giao diện sáng (X92) và viền ô nhập (X93); cùng X94 thành Phiên UI3b (mục 4), không gấp.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Màu ở mọi màn | Khớp | giấy #f4f1ea, thẻ #fff, chữ #172120, `--brand`, `--acc` #094c5b, nút chính `--sun` #f2a900 chữ #352400; tối #0f1516, #182021, #e6edeb, #7ccbd6, #ffbf33; như khung UI3a–d và các khung 4.x |
| Sáng mặc định | Khớp | máy để tối, chưa chọn: app sáng (`data-theme="light"`, hai `meta theme-color` #f4f1ea), ảnh giống hệt khi chọn Sáng (0 điểm ảnh khác) |
| “Theo máy” | Khớp | máy tối: không có `data-theme`, nền #0f1516, ảnh giống hệt khi chọn Tối; máy sáng: giống hệt Sáng |
| Bài ôn dạng trang | Khớp | theo giao diện của app (js/bridge.js); ioe-4 ở “Theo máy”, máy tối: nền #0b1817 |
| Màn chờ hải cẩu | Khớp | logo, khẩu hiệu, hải cẩu và “Đang mở OnUp…”, sáng và tối |
| Bản in báo cáo tuần | Khớp | màu in như nhau khi app sáng hay tối, không in thanh trên; đầu trang “OnUp · Báo cáo tuần · Nhà Hạnh” |
| Tương phản chữ | Khớp | bảng dưới |
| Tương phản thành phần | Lệch, có từ trước | viền focus 1,78:1 trên giấy, 2,01:1 trên thẻ (X92); viền ô nhập 1,37:1 sáng, 1,31:1 tối (X93) |

| Cặp màu | Sáng | Tối | Dùng ở |
|---|---|---|---|
| `--ink` trên `--bg`; trên `--surface` | 14,60; 16,47 | 15,52; 13,95 | chữ thường |
| `--muted` trên `--bg`; trên `--surface` | 5,44; 6,14 | 7,48; 6,73 | dòng nhạt, `.label`, khẩu hiệu |
| `--brand` trên `--bg`; trên `--surface` | 8,48; 9,56 | 9,98; 8,97 | link, `.linkbtn` |
| `--brand` trên `--brand-soft` | 7,85 | 7,11 | nút thường, `.tag`, tab dưới đang mở |
| `--on-brand` trên `--brand` (nhãn mờ .85) | 9,56 (7,39) | 9,98 (7,44) | thẻ chính (sáng), tab đang chọn |
| `--ink` trên `--brand-soft` | 13,52 | 11,05 | thẻ chính (tối) |
| `--sun-ink` trên `--sun` | 7,44 | 9,97 | nút chính |
| `--ok`, `--bad`, `--ioe`, `--moc` trên nền nhạt của nó | 4,73; 5,11; 5,94; 4,90 | 7,91; 6,81; 7,37; 7,84 | nhãn, dòng phản hồi |
| viền ô đang chọn `--acc` trên `--surface` | 9,56 | 8,97 | thành phần |
| viền focus `--sun` trên `--bg`; trên `--surface` | **1,78; 2,01** | 11,19; 10,06 | thành phần (X92) |
| viền focus trong thẻ chính | 4,76 | 7,97 | thành phần |
| viền ô nhập `--line` trên `--surface` | **1,37** | **1,31** | thành phần (X93) |

Không tính: logo (chữ o và mũ `--sun` 1,78:1 trên giấy; logo được miễn), hải cẩu màn chờ (hình trang trí), đường kẻ và viền thẻ `--line` (trang trí), nút chính bị tắt (`--muted` trên `--line` 4,49:1, được miễn), thanh tiến độ vàng trên `--line` (1,47:1, có số đi kèm).

**Khác nhưng chấp nhận:** bốn bài ôn dạng trang giữ nền riêng (#f2f7f6, #f3f5f7, #f3f6fb) và nhãn viết hoa trong khung có viền (bài ôn chỉ đổi phần đã duyệt); trang admin không có công tắc giao diện, theo cài đặt của máy (chủ app dùng trên máy của mình).

### Logo · Logo Khối ghép có mũ, khẩu hiệu “Ôn luyện mỗi ngày”, biểu tượng app · PR #452 · kiểm thử 16/12/2026

**Kết luận:** đạt, sáng và tối. Manifest còn khai chữ ô là biểu tượng app (X94, Phiên UI3b). Figma sửa theo code: tên app ở khung 10, khẩu hiệu trong thanh trên của các khung 4.x, 2.x.

| Yêu cầu | Kết quả | Ghi chú |
|---|---|---|
| Logo trên thanh trên | Khớp | SVG cao 40px, tô `--brand`, `--sun`; thanh trên cao 70px ở mọi màn của ba vai và trang admin, sáng và tối |
| Khẩu hiệu | Khớp | “Ôn luyện mỗi ngày” sau vạch chỉ ở màn chưa chọn người học (thiết lập lần đầu, “Ai đang học?”, nhập PIN, màn chờ); trang admin ghi “Trang admin”; vào hồ sơ thì chỉ còn logo |
| Lúc làm bài | Khớp | `body.quizzing`: thanh trên chỉ có logo |
| Khung 08 | Khớp | khung vẽ gấp đôi (logo 144 × 80, chữ 26px, vạch 2 × 48), bằng đúng app (72 × 40, 13px, 1 × 24) |
| Biểu tượng | Khớp | icon-192, icon-512 bo góc, nền `--brand`; maskable 512 có logo trong vòng an toàn (cắt tròn còn đủ chữ và mũ); apple-touch-icon 180; favicon chữ ô 32, 16px rõ trên tab sáng, tối (khung 07) |
| Tên app | Khớp | `name` “OnUp - Ôn luyện mỗi ngày” (gạch nối, PO chốt 16/12/2026), `short_name` “OnUp” dưới biểu tượng |
| Manifest | Lệch | còn khai `icons/icon.svg` (chữ ô, `sizes: "any"`) là biểu tượng app (X94) |

Thử trên điện thoại: các bước cho chủ app (iPhone: Safari, Thêm vào Màn hình chính, còn biểu tượng cũ thì xóa rồi thêm lại; Android: biểu tượng tròn của bản maskable; máy tính: biểu tượng khi cài app, để xác nhận X94) ghi ở PR #472.

### Ba ghi nhận PO nhờ xem lại (16/12/2026)

- Thẻ “Bạn đã ôn rồi” với đề thi thử 120 phút: còn lệch, và đề làm ra giấy không được tính là đã ôn: X96, gộp vào UX29.
- Lời dặn ngắt sau “Bài 1–” ở 360px: còn (“(Bài 1–” / “37), sách…”). Chèn thử `nb()` mới thì xuống dòng trước “(Bài 1–37)”, ở 390px không đổi: ý 7 của UX29.
- X88, đề trộn làm như thi có câu tự luận: đạt, con không phải gõ bài. Ô viết ghi “Viết bài làm ở đây, hoặc viết ra giấy.”, dòng nhắc “Phần tự luận không tính vào điểm trung bình. Nộp bài xong, bạn xem gợi ý và tự chấm.”; “Bỏ qua” được; hộp nộp bài đếm riêng câu tự luận; màn kết quả có “Tự luận · tự chấm (2 câu)” với thang điểm. Chỉ màn “Xem lại bài làm” còn đếm câu tự luận là câu chưa làm: X95, gộp vào UX29.

### Chung cho hai phiên (16/12/2026)

- Mã X mới: X92–X94 thành Phiên UI3b; X95, X96 gộp vào UX29 (mục 4). Mã X tiếp theo X97.
- Lời giao việc của lượt PD bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md); mục 3, mục 4 của file đó có dòng và lời giao việc của Phiên UX29, UI3b.
- Figma, trang “🎨 Branding · OnUp”: tên app ở khung 10 “OnUp - Ôn luyện mỗi ngày” (gạch nối như code), thêm “tên ngắn dưới biểu tượng là “OnUp””; khung 07 thêm “Manifest chỉ khai PNG (192, 512, maskable 512); chữ ô (icon.svg) chỉ làm favicon.”; tên section ghi “code PR #452 · kiểm thử 16/12/2026”.
- Figma, trang 4.x: khẩu hiệu trong thanh trên (16 chỗ, cả K2) đổi “Ôn Luyện Mỗi Ngày” thành “Ôn luyện mỗi ngày” như code; 14 khung làm bài (T3, W1, W2, Z1, Q1, Q2, M1; sáng, tối) chỉ còn logo, như `body.quizzing`; section UI3 có nhãn “Đã làm · PR #424 (UI3), #452 (Logo) · kiểm thử 16/12/2026” và mục kiểm thử trong ghi chú, cao thêm cho vừa; section UX29 mới ở cuối trang (khung H1–H4 sáng, tối, ghi chú); UX26, UX27, UX28 dời xuống. Trang 2.x: 17 khẩu hiệu sửa như trên.

UX18b, UX26, UX27, UX28 kiểm thử ngày 12/12/2026 trên `main` `aa9dcf5` (sau PR #435), 360 × 740 sáng và tối; bàn phím ở 1366 × 768. Bản lưu trên máy: An lớp 9 ngày 8/12/2026 19:45 (chuỗi 2 ngày, rồi 3 ngày), Bin lớp 4, Mẹ Hạnh quản trị, Bố Nam phụ huynh. Bản đám mây: `tests/supabase/cloud-e2e.js` trên cùng commit in CLOUD E2E OK, ảnh của script (“Nhà Bin”) dùng cho K1–K4, M1–M5; `sh tests/supabase/run.sh` in RLS OK (252 kiểm tra). Mọi màn `audit` sạch, không lỗi JavaScript. Không có chỗ lệch mới, mã X tiếp theo vẫn là X92. Script để trong thư mục nháp của PD, không vào repo.

![Kiểm thử thiết kế UX18b, UX26 (12/12/2026)](hinh-ux-4x/kt-12-12-a.jpg)

![Kiểm thử thiết kế UX27, UX28 (12/12/2026)](hinh-ux-4x/kt-12-12-b.jpg)

### UX18b · Đề làm ra giấy: chữ đúng ở thẻ làm tiếp, hộp rời đề, điểm gần nhất; dòng phím sau Kiểm tra · PR #427 · kiểm thử 12/12/2026

**Kết luận:** đạt, sáng và tối. X77–X79, X91 đã sửa.

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| X77: thẻ làm tiếp ở Hôm nay | Khớp | An bỏ dở “Toán 9 · Thi thử vào 10 · Đề 1” (làm như thi): “Toán · Đề thi thử 1”, “Bạn đang làm đề ra giấy, còn 120 phút.”, nút “Làm tiếp · còn 120 phút”; không còn “0/15 câu” |
| X77: thẻ `#qResume` ở màn mở đề | Khớp | “Làm tiếp · còn 120 phút”, dòng “Bạn đang làm đề ra giấy, còn 120 phút.” |
| X78: rời đề khi chỉ còn câu tự luận | Khớp | “Nộp bài và rời trang? Bạn chấm 15 câu tự luận ngay sau khi nộp.”; “Nộp bài”, “Làm tiếp”, link “Để sau, lần tới làm tiếp →” |
| X78: còn câu chấm tự động trống | Khớp | giữ “Câu chưa làm tính là sai.” (bước UX18 của `tests/e2e.js`, Ngữ văn 9) |
| X79: đề chỉ có tự luận | Khớp | `#bigExam`, dòng `.kid-ev.big` ở thẻ của con, tin nhắn tuần: “gần nhất 7,5/10 (tự chấm)” |
| X79: đề có hai phần | Khớp | “Ngữ văn 9 · Thi thử vào 10 · Đề 1”: phần app chấm 2,5, tự chấm 4 → “gần nhất 6,5/10” |
| X91: 1366 × 768, ôn luyện | Khớp | gõ 2 rồi Enter: không còn `#qzKeys`; sang câu sau, gõ phím lại thấy dòng |

**Figma:** khung W1–W3, Y1, Y2, Z1 không đổi. Ghi chú của UX18, UX19, UX21 có mục “Kiểm thử UX18b 12/12/2026”, nhãn ghi thêm PR #427. Mục kiểm thử ngày 11/12 ở ghi chú UX18, UX19 chuyển xuống cuối thẻ (trước đó nằm giữa tiêu đề “Code, dữ liệu, ảnh” và dòng code).

### UX26 · Bớt vẻ “app dựng sẵn” · PR #430 · kiểm thử 12/12/2026

**Kết luận:** đạt, sáng và tối. P1 khớp code; P1b vẽ lại hàng “Hết bài ôn” cho khớp code.

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| X80: emoji | Khớp | chỉ còn ở hình đại diện, lời chào: Hôm nay, chuỗi ngày, huy hiệu, lời chúc mừng, màn mở đề, Kết quả |
| X80: ngọn lửa | Khớp | `.fire svg` 24px, màu `--sun` (sáng #f2a900, tối #ffbf33) |
| X80: biểu tượng huy hiệu | Khớp | đích, huy chương 24px màu `--muted`; chip “Đã có” 16px theo màu chữ; `#newBadge` “Bạn vừa nhận huy hiệu “Chuỗi 3 ngày”!” mở đầu bằng huy chương 20px |
| X81: `.label` | Khớp | “Hôm nay ôn gì?”, “Huy hiệu”, “Chọn cách làm”, “Theo môn · 30 ngày”: 14px, 600, `--muted`, không viết hoa; trong thẻ chính: sáng màu trắng, tối màu `--brand` |
| X82: thẻ chính khi tối | Khớp | `#today`, màn mở đề: nền #14353a (`--brand-soft`), viền 1px #7ccbd6 (`--brand`), chữ #e6edeb; nút chính vẫn vàng. Sáng không đổi |
| X87: “Unit N” | Khớp | `nb()` của js/app.js, js/quiz.js giữ liền “Unit 1” |
| 360px | Khớp | `audit` sạch. Chip “Mục tiêu 5 ngày/tuần” xuống dòng dưới “2 ngày liền” (ở 390px một hàng như khung) |

**Khác Figma, vẽ lại theo code:** hàng “Hết bài ôn” của P1b ghi dòng nhỏ “Ôn 3/70 chủ đề hoặc làm 1/13 đề” dưới tên, không có số bên phải (cách của UX23b; khung vẽ nhầm); lời nhắc khi chuỗi 2 ngày là “Ôn hôm nay là có “Chuỗi 3 ngày”…”; số bên phải của huy hiệu chuỗi đậm 400 như `.bdg-n` (sửa ở thành phần `.bdg`, mọi khung dùng thành phần đổi theo). **Figma:** P1b sáng, tối vẽ lại; ghi chú có mục “Kiểm thử thiết kế 12/12/2026”, nhãn “Đã làm · PR #430”.

### UX27 · Một tên cho mỗi thứ trong tài khoản gia đình · PR #431 · kiểm thử 12/12/2026

**Kết luận:** đạt, bản đám mây sáng và tối; bản lưu trên máy giữ như cũ.

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Màn đăng nhập | Khớp | “Đăng nhập bằng tài khoản OnUp cấp cho gia đình. Sau đó con chọn hồ sơ của mình để học.” |
| K1: “Ai đang học?” | Khớp | dòng phụ “Nhà Bin”; chỉ nhãn “Con”; ô Phụ huynh đứng riêng, cách nhóm 24px, “Nhập mật khẩu”; chưa có con: “Chưa có hồ sơ con. Chọn “Phụ huynh” để thêm hồ sơ cho con.” |
| K2: bước nhập | Khớp | “Phụ huynh”, dòng phụ “Nhà Bin”, không có tên đăng nhập; ô “Mật khẩu” |
| K3: trang Tài khoản | Khớp | đầu trang “Phụ huynh”, “Nhà Bin”; thẻ `#famBox` “Tài khoản gia đình”: tên đăng nhập chỉ để xem, “OnUp tạo khi mời gia đình, không đổi được.”, ô Tên gia đình, nút “Lưu” |
| Hộp đăng xuất | Khớp | “Nhập mật khẩu để xác nhận. Mã mở nhanh không dùng được ở đây.”, ô “Mật khẩu” |
| K4: Cài đặt | Khớp | không còn `#infoBox`; dòng Tài khoản “Tên gia đình, mật khẩu, mã mở nhanh, đăng xuất khỏi máy này” |
| Lịch thi | Khớp | “Năm học 2026–2027” (`ONTAP_SCHOOL_YEAR`) |
| Trang admin | Khớp | “Tên gia đình (phụ huynh sửa được)”, “Chưa có tên gia đình” |

**Khác Figma nhưng chấp nhận:** ô mật khẩu ở K2 tự focus nên có viền vàng (kiểu focus chung); khung vẽ lúc đã gõ. **Figma:** K4 sáng, tối ẩn thẻ “Thông tin chung” đã bỏ; dòng “Chuyển dữ liệu và sao lưu” bỏ “xem câu đã báo sai” (UX28 chuyển câu con báo sang hồ sơ của con); ghi chú có mục “Kiểm thử thiết kế 12/12/2026”, nhãn “Đã làm · PR #431”.

### UX28 · Báo câu sai có người nhận, có hồi âm · PR #434 · kiểm thử 12/12/2026

**Kết luận:** đạt, sáng và tối. Trên trang thật, ngày “Đã sửa”, dòng ở thẻ của con và `#fixedNote` chỉ có sau khi chủ app chạy `supabase/cap-nhat-ux28.sql` (việc 1 ở mục 2 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md)).

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Máy chủ | Khớp | `run.sh`: gia đình không ghi được `fixed_pr`, `status_at`; file cập nhật chạy hai lần không lỗi |
| M1: lời cảm ơn, bản đám mây | Khớp | “Cảm ơn bạn! OnUp sẽ xem lại câu này và báo cho bố mẹ khi sửa xong.” |
| M1: bản lưu trên máy | Khớp | “Cảm ơn bạn! Nhờ bố mẹ hoặc thầy cô gửi câu này cho OnUp.” |
| M2: thẻ của con | Khớp | lá cờ, “Bin báo 1 câu sai · OnUp đã sửa 1”, chữ 14px `--muted`; chạm thẻ vẫn mở hồ sơ của con |
| M3: hồ sơ của con | Khớp | `#rpReports` “Câu Bin báo sai”; nhãn “Đã sửa 21/10”, “Giữ nguyên”; câu tối đa hai dòng; dòng cuối như khung |
| M4: Hôm nay của con | Khớp | `#fixedNote` “Câu bạn báo ở Toán 4 · Cuối kì I · Đề 1 đã được sửa. Cảm ơn bạn!” trên thẻ bài chính, một lần trên mỗi máy |
| M5: trang admin | Khớp | nút chính “Chép cho phiên sửa đề”, “2 câu mới”; “Đã sửa…” mở hộp: ô “Số Pull Request đã gộp vào main”, “Gia đình thấy “Đã sửa 21/10”; con thấy lời cảm ơn khi mở app.”, “Ghi đã sửa”, “Thôi”; “Giữ nguyên” là nút viền |
| M6: bản lưu trên máy, Dữ liệu | Khớp | có cách liên hệ: “Chép rồi gửi cho OnUp:” và link; không có: “Chép rồi gửi cho người làm đề (Zalo, tin nhắn).” (`js/config.js` trên `main` chưa có `contactUrl`, việc 2 ở mục 2 của KE-HOACH) |
| Cài đặt › Chuyển dữ liệu và sao lưu | Khớp | dòng tóm tắt không còn “xem câu đã báo sai”; câu con báo không còn ở đây |

**Khác Figma nhưng chấp nhận:** ở 360px, tên đề ở M3 xuống hai dòng cạnh nhãn trạng thái (“Toán 4 · Cuối kì I ·” / “Đề 1”); khung rộng 390px nên một dòng. **Figma:** M5 sáng, tối thêm dòng “2 câu” (`#rpCount`) và nút “Tải lại” (`#rpReload`) như trang admin; ghi chú có mục “Kiểm thử thiết kế 12/12/2026”, nhãn “Đã làm · PR #434”.

### Chung cho bốn phiên (12/12/2026)

- Lời giao việc của UX18b, UX26, UX27, UX28 bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md), dòng của bốn phiên bỏ khỏi mục 3. Chưa có phiên giao diện 4.x chờ làm.
- Figma: section UX19, UX21, UX26, UX27, UX28 cao thêm cho vừa ghi chú; UX27, UX28 dời xuống.

UX21 kiểm thử ngày 11/12/2026 trên `main` `46a10db` (sau PR #424: màu Cổ vịt), bản lưu trên máy. Linh lớp 12 ôn luyện “Toán 12 · Cuối kì I · Đề 1” và làm như thi “Tiếng Anh 12 · Cuối kì I · Đề 1”, ở ba cỡ màn, mỗi cỡ sáng và tối: máy tính 1366 × 768 không cảm ứng, cửa sổ 360px không cảm ứng, điện thoại 360 × 740 cảm ứng. `audit` sạch ở mọi màn (cả sau Kiểm tra và đề Tiếng Anh), không lỗi JavaScript.

![Kiểm thử thiết kế UX21 (11/12/2026)](hinh-ux-4x/kt-ux21-11-12.jpg)

### UX21 · Làm đề bằng bàn phím · PR #422 · kiểm thử 11/12/2026

**Kết luận:** đạt, sáng và tối. Một chỗ chữ sau Kiểm tra thành X91, gộp vào Phiên UX18b (mục 4).

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Z1: 1366 × 768, cột app 720px | Khớp | lựa chọn hai cột |
| Phím 2 chọn lựa chọn thứ hai | Khớp | ô B viền `--acc`, nền `--acc-soft`, được focus |
| Dòng phím sau lần gõ đầu | Khớp | trước khi gõ: ẩn; sau: “Phím 1–4 chọn đáp án, Enter để tiếp”, 14px, `--muted`, cách lựa chọn cuối 10px |
| Enter kiểm tra, Enter nữa sang câu tiếp | Khớp | “Kiểm tra” → “Câu tiếp” → câu sau |
| Đề Tiếng Anh, làm như thi | Khớp | “Press 1–4 to choose, Enter to go on”; Enter là “Answer”, sang câu sau ngay |
| Cửa sổ 360px không cảm ứng | Khớp | lựa chọn một cột, có dòng phím |
| Điện thoại 360px | Khớp | bàn phím rời vẫn chọn được; không có dòng phím |
| Gõ trong ô nhập | Khớp | gõ “2a1” vào ô: ô ghi “2a1”, không ô lựa chọn nào đổi |
| Sau Kiểm tra | Lệch (X91) | dòng phím vẫn ghi “Phím 1–4 chọn đáp án” dù lúc đó phím số không đổi được đáp án |

**Khác Figma nhưng chấp nhận** (PR #422 đã ghi): chọn bằng phím thì ô được focus nên có thêm viền focus vàng 3px, cách ô 2px (`:focus-visible` của app), để Tab, phím cách, trình đọc màn hình biết đang ở ô nào; câu đúng/sai ghi “Phím 1–2 …”; đúng/sai 4 ý, nối cột, sắp xếp chưa có phím chọn. **Figma:** Z1 sáng, tối vẽ thêm viền focus; ghi chú có mục “Kiểm thử thiết kế 11/12/2026”, nhãn “Đã làm · PR #422”. Lời giao việc của UX21 bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md).

UX24, UX18, UX19 kiểm thử ngày 11/12/2026 trên `main` `7aea30c` (sau PR #420), bản lưu trên máy, 360 × 740 sáng và tối. Dữ liệu: Bin lớp 4 ôn luyện “Toán 4 · Cuối kì I · Đề 2” tới câu 5; Cốm lớp 6 mới dùng app (16/12/2026); An lớp 9, Linh lớp 12 (Vật lí 12 thi thử 6,5/10), Mẹ Hạnh; ngày 8/12/2026 19:30. Mọi màn `audit` sạch, không lỗi JavaScript; `tests/supabase/cloud-e2e.js` trên cùng commit in CLOUD E2E OK. Ảnh chụp màu cũ (Phiên UI3 đổi màu cùng ngày; khung Figma đổi theo biến).

![Kiểm thử thiết kế UX24, UX18, UX19 (11/12/2026)](hinh-ux-4x/kt-11-12.jpg)

### UX24 · Dừng mà không mất lượt; chữ trên màn đúng việc · PR #409 · kiểm thử 11/12/2026

**Kết luận:** đạt, sáng và tối. Khung Q1–Q5 khớp code.

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Q1: hộp “← Thoát” lúc ôn luyện ghi số câu đã làm, có `#qzLater` | Khớp | “Dừng ôn và xem kết quả? Bạn đã làm 5/25 câu.”; `#qzYes` “Dừng”, `#qzNo` “Làm tiếp”, link nằm trong thẻ câu |
| “Để sau” giữ lượt dở, không lưu kết quả | Khớp | Hôm nay: “Làm tiếp · còn 20 câu”; không có kết quả mới; mở lại vào “Câu 6/25” |
| Q2: hộp rời đề có `#leaveLater` | Khớp | Làm như thi, “Để sau” rồi về Hôm nay: “Làm tiếp · còn 40 phút” |
| Hai hộp cùng mở không trùng id | Khớp | `#qzLater`, `#leaveLater` |
| Q3: con mới, chuỗi 0 ngày | Khớp | Cốm lớp 6: “Toán · Đề trộn”, `#todayExam`, `#todayTopic`; “Chưa có chuỗi ngày ôn”, không có 🔥; huy hiệu 0/70, 0/3. Bin bỏ chuỗi: “Bắt đầu lại chuỗi ngày ôn” |
| Q4: tên đề ở màn mở đề | Khớp | h1 28px, line-height 37,8px, hai dòng; tóm tắt “25 câu · 40 phút · có lời giải từng câu.”, lời dặn không lặp câu đó |
| Q5: dòng môn ghi khoảng số phút | Khớp | “Tiếng Việt · Mỗi đề 25 câu, 35–40 phút” |
| Tên đề ở 360px | Khớp | 701 tên: 643 hai dòng, 58 ba dòng; không tên nào ngắt giữa tên kì, không tràn |

**Figma:** Q1–Q5 giữ, ghi “Đã làm · PR #409”.

### UX18 · Đề thi thử làm ra giấy · PR #413 · kiểm thử 11/12/2026

**Kết luận:** đạt phần chính. Hai chỗ chữ lệch thành X77, X78 (Phiên UX18b, mục 4).

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| W1: trang cả đề `#qzAll` | Khớp | “7 bài, 10 điểm. Bạn làm ra giấy; nộp bài xong thì tự chấm từng bài.”; 7 phần, 15 câu, không ô nhập; nút “Làm xong, chấm bài” |
| W1: hỏi khi nộp | Khớp | “Nộp bài ngay? 15 câu tự luận: bạn chấm ngay sau khi nộp…” |
| W2: hỏi khi còn câu chấm tự động | Khớp | “Nộp bài ngay? Còn 5 câu chưa làm, sẽ tính là sai. 4 câu tự luận: …” |
| W3: chấm từng bài `#qzMark` | Khớp | Mở đầu màn kết quả: “Chấm bài: Bài 1 (1,5 điểm) · 1/7 bài”, thanh tiến độ, gợi ý, “Bài 2 →”, một nút chính |
| Thẻ làm tiếp của đề giấy | Lệch (X77) | “Bạn đang làm dở: 0/15 câu, còn 120 phút.” |
| Hộp rời đề giấy | Lệch (X78) | “Câu chưa làm tính là sai.” khi chỉ còn câu tự luận |

**Khác Figma nhưng chấp nhận:** W3 trong code có “Xem gợi ý” thu gọn, không có “← Về trang chính” ở đầu; W2 trong khung là màn “Xem lại bài làm”, code hỏi ở hộp nộp bài. **Figma:** W3 vẽ lại theo code.

### UX19 · Đường tới kì thi lớn · PR #420 · kiểm thử 11/12/2026

**Kết luận:** đạt. Một chỗ thiếu thành X79 (Phiên UX18b).

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Y1: `#bigExam` của An | Khớp | “Thi tuyển sinh vào lớp 10 · còn 175 ngày”; “1/6/2027 (dự kiến) · Toán, Ngữ văn, Tiếng Anh”; “Đề thi thử đã làm 0/16”; biểu tượng 24 × 24; trong thẻ không có gì bấm được |
| Y1: Linh | Khớp | “Thi tốt nghiệp THPT · còn 185 ngày”; “… Toán, Ngữ văn, Vật lí, Hóa học”; “1/31 · gần nhất 6,5/10” |
| Y2: thẻ của con | Khớp | dòng `.kid-ev.big` “Thi vào 10 còn 175 ngày · đề thi thử 0/16” |
| Gợi ý tuần, tin nhắn | Khớp | “Vật lí thi thử 6,5/10 điểm: …”; “• Thi thử tốt nghiệp: 1/31 đề, gần nhất 6,5/10.” |
| Điểm gần nhất của đề chỉ tự chấm | Thiếu (X79) | Toán 9 thi thử vào 10 làm ra giấy chỉ có kết quả `self` |

**Khác Figma nhưng chấp nhận** (PR #420 đã ghi): `.kid-ev` trong code padding 8px 12px, biểu tượng 18px, chữ 500 (khung: 10px 12px, 19,2px, 400). **Figma:** Y2 vẽ lại theo code.

### Chung cho ba phiên (11/12/2026)

- Lời giao việc của UX24, UX18, UX19 bỏ khỏi mục 4 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md); X77–X79 thành Phiên UX18b.
- h1 của khung T1, U1, U2 (UX16, UX17) sửa 24px thành 28px như code.

UX17, UX23c, UX16, UX20 kiểm thử ngày 9/12/2026 trên `main` `309e49a` (sau PR #405), bản lưu trên máy, 360 × 740 sáng và tối. Dữ liệu như lượt ngày 8/12 (đoạn dưới): Bin lớp 4 ngày 8/12/2026 19:45 có các kết quả ôn chủ đề, Đề 1 20/25, “Làm tròn số” dừng ở câu 4; Linh lớp 12 làm Toán 12 · Cuối kì I · Đề 1 20/25 (5/12); An lớp 9 ngày 8/12 và 20/5/2027. Đo như ngày 8/12, ở 22 màn, mỗi màn sáng và tối: không cuộn ngang, không nút dưới 44px, không chữ dưới 13px, không chữ đè, không id trùng, không lỗi JavaScript. Kèm một vòng trang thật (mục 3, đợt UAT 9/12/2026). Script để trong thư mục nháp của PD, không vào repo.

### UX17 · Màn mở đề gọn, nhãn câu giữ đúng chữ · PR #395 · kiểm thử 9/12/2026

**Kết luận:** đạt. Mọi ý của “Xong khi” khớp, cả sáng và tối. Không có chỗ lệch. T2 vẽ lại theo code; phần `.hero` của U1, U2 (khung của UX16) vẽ lại theo UX17.

**Cách kiểm:**
- Linh mở “Vật lí 12 · Thi thử tốt nghiệp · Đề 2” (T1), mở `#qNote` (T2). An làm như thi “Toán 9 · Giữa kì II · Đề 1” tới câu 5 (T3). Bin mở “Toán 4 · Cuối kì I · Đề 1” (lời dặn ngắn, có thẻ “Lần trước”).
- Mở màn mở đề của cả 598 đề có sẵn (học sinh mỗi khối đang bật; lớp 7, 8 bằng phụ huynh, có dòng “Chế độ xem thử”), đo đáy hai thẻ cách làm và dòng `summary`.

![T1 sáng, tối và Figma; nhãn trên câu T3](hinh-ux-4x/kt-ux17.jpg)

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| `.hero p` một dòng do app dựng: số câu · số phút · cách chấm | Khớp | T1: “28 câu · 50 phút · chấm thang 10 điểm như đề thật.”. Tương phản 10 (sáng), 9,3 (tối). |
| Lời dặn dài ở `details#qNote` sau `.modes`, đóng sẵn, `summary` ≥ 44px; mở ra đúng chữ của `note` | Khớp | 489/598 đề có `#qNote`, `summary` cao 72px. Dòng đậm tương phản 16,5 và 13,9; dòng nhỏ 5,8 và 6,6. T2: 258 chữ, cỡ 16px, màu `ink`. |
| `#qPractice`, `#qExam` nằm trọn trong màn đầu | Khớp | Đề cố định: đáy thấp nhất 693px. 8 đề trộn thiếu 3px (đáy 743px), như PR #395 đã ghi. |
| Lời dặn ngắn vẫn ở `.hero` | Khớp | 43 đề. Bin có thẻ “Lần trước”: đáy “Làm như thi” 740px, vừa màn đầu. |
| Đề Tiếng Anh không có chữ cái tiếng Việt | Khớp | 67 đề; bước TA2 của e2e. |
| Nhãn trên câu, nhãn đầu màn kết quả giữ chữ của dữ liệu | Khớp | T3: “Toán · Hàm số y = ax² (a ≠ 0)”, lớp `label as-is`, `text-transform: none`. |
| 360px sáng/tối | Khớp | |

**Khác Figma nhưng chấp nhận** (PR #395 đã ghi): ngưỡng 170 kí tự cho lời dặn tiếng Anh; “(15 câu tự luận tự chấm)” ở đề thi thử vào 10 môn Toán; 8 đề trộn thiếu 3px ở mép dưới (con vào đề trộn thẳng từ Hôm nay, tab Bài ôn).

**Ghi nhận:** 28/43 lời dặn ngắn có câu “Có lời giải từng câu.”; ở 15 đề cố định, dòng tóm tắt ngay trên cũng ghi “có lời giải từng câu” (X75, Phiên UX24).

**Figma:** T2 mở ra là cả lời dặn, chữ 16px màu `ink` (trước: 14px, cắt “…”); khung cao 1394px, section UX17 cao 1634px. Bản tối dựng lại.

### UX23c · Lịch thi đếm chủ đề và đề; chi tiết kì thi một nút phụ · PR #402 · kiểm thử 9/12/2026

**Kết luận:** đạt. Phiên này không có khung đề xuất; PD vẽ khung S6 theo code ở section mới.

**Cách kiểm:** Lịch thi và chi tiết kì cuối kì I của Bin ngày 8/12; Lịch thi của An ngày 20/5/2027; trang thật, hồ sơ lớp 4 của tài khoản thử (mục 3).

![Lịch thi của Bin, chi tiết kì cuối kì I: app sáng, tối và Figma S6](hinh-ux-4x/kt-ux23c.jpg)

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Thẻ cuối kì I “70 chủ đề · 13 đề”, trên thẻ không còn chữ “bài ôn”; giữa kì II “23 chủ đề · 4 đề”; IOE “1 bài ôn” | Khớp | Cuối năm “79 chủ đề · 12 đề”. Trang thật cùng chữ. |
| An ngày 20/5/2027: thi vào 10 “5 chủ đề · 16 đề thi thử” | Khớp | |
| Chi tiết cuối kì I: `#evPractice` là `a.linkbtn` “Ôn cho kì này →”, ngay dưới `#evProg`, tới `#/practice?ki=ck1-l4`; một nút nền nhạt | Khớp | Trong hộp: “Đóng ✕”, “Thêm vào lịch điện thoại”, link. Link tương phản 10 (sáng), 8,3 (tối). |
| 360px sáng/tối | Khớp | |

**Khác Figma nhưng chấp nhận** (PR #402 đã ghi): tab “Mọi khối” của bố mẹ cũng đếm theo khối của kì; báo cáo tuần, trang quản trị dùng cùng nhãn.

**Ghi nhận:** con chưa ôn gì thì hộp chi tiết không có dòng tiến độ; link ôn là dòng cuối, dưới nút lịch điện thoại, môn và phạm vi. Ở trang thật (hồ sơ lớp 4 chưa có kết quả) link nằm dưới màn đầu. Ghi ở mục 5, chưa cần phiên.

**Figma:** section mới “4.x · UX23c” ngay dưới UX23 (y 6741, cao 1398; sáu section bên dưới dời xuống). Ghi chú; khung S6 “Lịch thi của Bin” (390 × 1158), dựng từ 3.x-L1 theo code: “Lịch thi lớp 4”, nhãn tháng, thẻ cuối kì I có tag “70 chủ đề · 13 đề” và dòng tiến độ, hộp chi tiết của con, thẻ IOE, thanh tab; bản tối.

### UX16 · Làm dở, làm tiếp; lời khen đúng việc · PR #403 · kiểm thử 9/12/2026

**Kết luận:** đạt. Một chỗ mới ngoài đặc tả: X71 (Phiên UX24).

**Cách kiểm:** Bin ngày 8/12/2026 19:45: ôn luyện Toán 4 · Cuối kì I · Đề 2, làm 5 câu rồi “← Thoát”, “Dừng”; làm như thi Đề 3, trả lời 6 câu, sang 3 phút sau, tải lại. Linh làm xong một đề hôm nay.

![Màn mở đề có lượt dở, Hôm nay (tối), tab Bài ôn và Figma U4](hinh-ux-4x/kt-ux16.jpg)

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Dừng: kết quả `part`; nút Đề 2 không có ✓; Hôm nay không có `.hero.done` | Khớp | `toan4-ck1-de2 · part · 5 câu`. |
| Bị ngắt, tải lại: `#qResume` là thẻ chính, “Làm tiếp · còn 37 phút”, “Đã làm 6/25 câu. Câu trả lời lưu trên máy này.” | Khớp | 37 phút vì PD tua 3 phút. Dòng đậm tương phản 16,5 và 13,9; dòng nhỏ 5,8 và 6,6. |
| Bấm `#qExam`: hộp `#qRestart`; “Thôi” giữ lượt dở | Khớp | “Bắt đầu lại từ câu 1? Lượt đang làm dở (6/25 câu) sẽ bị bỏ.” |
| Hôm nay: `h1` “Toán · Đề 3”, `#todayResume` “Làm tiếp / còn 37 phút”, `#todayOther`; đúng 2 hành động | Khớp | Chữ tương phản 10 và 9,3; nút 7,7 và 10,5. |
| Tab Bài ôn: “◐ Đề 3” là nút vàng duy nhất | Khớp | `aria-label` “Toán 4 · Cuối kì I · Đề 3, đang làm dở 6 trên 25 câu, nên làm trước”. |
| Thẻ đã ôn: “Hôm nay bạn đã ôn xong.”, hình của chính con | Khớp | Linh: 🌻, 64px. |
| 360px sáng/tối | Khớp | |

**Khác Figma nhưng chấp nhận** (PR #403 đã ghi): rời đề bằng link, nút Back vẫn kết thúc lượt; thời gian làm chỉ tính lúc trang hiện; thẻ đã ôn không hiện khi hôm nay chỉ có điểm tự chấm hay lượt dừng; giữ 7 ngày tính từ lần lưu gần nhất; có lượt dở thì từ tab Bài ôn thêm một chạm.

**Chỗ mới** (đặc tả UX16 của PD chưa tính tới; Phiên UX24 ở mục 4): **X71**. Khi ôn luyện, “← Thoát” chỉ hỏi “Dừng ôn và xem kết quả?” với “Dừng”, “Làm tiếp”. Con muốn để dở làm sau thì phải đóng app; bấm Thoát là mất lượt.

**Figma:**
- U1, U2: `.hero` có hai đoạn (dòng tóm tắt, lời dặn ngắn) như UX17.
- U3: chuỗi ngày, huy hiệu lấy từ S5 (“4 ngày liền”, “Ôn 3/70 chủ đề hoặc làm 1/13 đề”, “Đã có: Chuỗi 3 ngày”).
- U4: số trong dòng tiến độ đậm; Tiếng Việt “2 đề”; số đề của các nhóm; thêm nhóm “Đề khác · 4 đề”.
- U5: Linh ngày 8/12 còn 6 ngày tới thi, nên “Làm thêm: Ngữ văn · Đề trộn (gần thi).”, nút viền “Làm như thi · 45 phút”, link “Ôn chủ đề: Toán · Tính đơn điệu và cực trị của hàm số →” hai dòng; chuỗi ngày như S5.
- Link trong thẻ Hôm nay (`.hero .linkbtn`) gạch chân, đậm 600 như code, ở S3, S5, U3, U5 (cả bản tối).
- Bản tối của U1–U5 dựng lại.

### UX20 · Môn học của con, khối 10–12 · PR #405 · kiểm thử 9/12/2026

**Kết luận:** đạt trên bản lưu trên máy. Trang thật chưa có thẻ Môn học, vì máy chủ chưa chạy `supabase/cap-nhat-ux20.sql` (`Store.subjectsReady()` trả `false`; việc 1 ở mục 2 của [KE-HOACH-PHAT-TRIEN-ONUP.md](KE-HOACH-PHAT-TRIEN-ONUP.md)).

**Cách kiểm:** Linh ngày 8/12/2026 19:45: tab Bài ôn khi chưa chọn môn; ở trang Tài khoản chọn Vật lí, Hóa học, Sinh học, Tin học và hai môn thi Vật lí, Hóa học; tab Bài ôn hai bên; Hôm nay.

![Dòng nhắc, thẻ Môn học, Bài ôn của Linh (tối) và Figma V2](hinh-ux-4x/kt-ux20.jpg)

| Yêu cầu (“Xong khi”) | Kết quả | Ghi chú |
|---|---|---|
| Chưa chọn môn: `#subjHint` đầu tab Bài ôn, “Chọn môn →”, “Thôi” | Khớp | Chữ tương phản 14,6 và 11,1; link 8,8 và 6,6; “Thôi” 5,1 và 5,3. |
| Nút môn cao ≥ 44px, “✓” khi chọn, nút thứ năm tắt; nhóm môn thi có Tiếng Anh, Lịch sử và môn đã chọn | Khớp | 13 nút cao 44px; nút đã chọn tương phản 8,3 và 7. |
| Bài ôn: nhóm cuối kì I 8 môn và “Môn khác · 3 môn” (Địa lí, GDKT&PL, Công nghệ) thu gọn; “Đã làm 1/16 đề” | Khớp | Hai bên. Nhóm giữa kì II, cuối năm “16 đề”; thi tốt nghiệp “31 đề thi thử”; “Đề khác · 16 đề”. |
| Hôm nay chỉ gợi ý môn của con | Khớp | “Ngữ văn · Đề trộn”. |
| 360px sáng/tối | Khớp | |

**Khác Figma nhưng chấp nhận** (PR #405 đã ghi): nhóm thi tốt nghiệp theo 8 môn con học khi chưa chọn môn thi; đề tự soạn luôn tính; lịch thi của bố mẹ đủ môn; chuyển dữ liệu lên tài khoản chưa mang môn đã chọn.

**Figma:** V2, V3: số đậm trong dòng tiến độ, số đề của từng nhóm, “31 đề thi thử” (V3: “80 đề thi thử”), nhóm “Đề khác”; V3: “Chọn môn →” gạch chân (`a.linkbtn`). V1 không đổi. Bản tối dựng lại.

### Chung cho bốn phiên (9/12/2026)

**Kiểm thử tự động trên `main` `309e49a`:**
- `tests/e2e.js`: E2E OK (71 bước, `ERRORS: []`, không request ra ngoài).
- `tests/supabase/cloud-e2e.js`: CLOUD E2E OK.
- `node tests/kiem-tra-de.js`: DE OK.
- Không chạy `store-test.mjs`, `admin-test.mjs`, `run.sh`: Pull Request kiểm thử chỉ đổi tài liệu và ảnh.

**Figma, trang Master 4.x:**
- Tag ở ghi chú: “Đã làm · PR #395 · Phiên UX17”, “Đã làm · PR #402 · Phiên UX23c”, “Đã làm · PR #403 · Phiên UX16”, “Đã làm · PR #405 · Phiên UX20”. Mỗi ghi chú có đoạn “Kiểm thử thiết kế (9/12/2026)”; chú thích khung ghi số PR.
- Section UX17, UX16, UX20 cao thêm; section UX23c chen vào dưới UX23.
- Khác nhưng chấp nhận, như từ bản 3.x: Figma vẽ biểu tượng nét (ngọn lửa, đích, huy chương) ở chuỗi ngày và huy hiệu, app dùng emoji 🔥 🎯 🏅.

UX22, UX23a, UX23b kiểm thử ngày 8/12/2026 trên `main` `ca84abe` (sau PR #394), bản lưu trên máy, 360 × 740 sáng và tối. Kèm phần IOE tự chọn của Phiên 9aa (PR #358, L54), vì khung S1 vẽ phần đó. Dữ liệu như phần Đo của UX23 và bước UX23a của `tests/e2e.js`:
- Bin lớp 4 ôn chủ đề Tiếng Việt “Danh từ” 8/10 (1/12), “Danh từ chung, danh từ riêng” 6/10 (3/12), Toán “Số có nhiều chữ số” 9/10 (5/12); làm Toán 4 · Cuối kì I · Đề 1 20/25 (6/12); dừng “Làm tròn số” ở câu 4 (7/12). Ngày giả lập 8/12/2026 19:30. Trạng thái “đã ôn”: thêm “Động từ” 9/10 lúc 19:10.
- Bin ngày 16/12/2026 19:30, ôn thêm “Động từ” (14/12), “Số chẵn, số lẻ” (15/12). Trạng thái “đã ôn”: thêm Toán 4 · Cuối kì I · Đề trộn làm như thi lúc 18:30.
- An lớp 9, Linh lớp 12 ngày 8/12/2026 21:30, kết quả như mục 3. An ngày 20/5/2027 20:00 đã làm Toán 9, Ngữ văn 9 · Thi thử vào 10 · Đề 1. Trạng thái “đã ôn”: thêm Toán 9 · Thi thử vào 10 · Đề 2 lúc 19:30.
- Mẹ Bin xem “Bài ôn của Bin” và báo cáo tuần.

Ở mỗi màn đo bằng `getBoundingClientRect`, `getComputedStyle` và tỉ lệ tương phản WCAG; quét cuộn ngang, nút dưới 44px, chữ dưới 13px, id trùng, số hành động, số nút vàng. 21 màn, mỗi màn sáng và tối: không cuộn ngang, không nút dưới 44px, không chữ dưới 13px, không id trùng, không lỗi JavaScript. Ảnh so sánh đặt app cạnh khung Figma đã vẽ lại theo code. Script để trong thư mục nháp của PD, không vào repo.

### UX23a · Bài ôn: ôn theo chủ đề hay làm đề như thi · PR #361 · kiểm thử 8/12/2026

**Kết luận:** đạt. Hai bên của tab Bài ôn, danh mục chủ đề, lượt dừng giữa chừng, tên “Đề N”, “Đề trộn” làm đúng “Xong khi (UX23a)” và khung S1, S2, cả sáng và tối. Không có chỗ lệch. S1, S2 vẽ lại vài chỗ theo code (đoạn Figma bên dưới).

**Cách kiểm:**
- Bin 8/12: hai bên của tab Bài ôn; “Bài ôn của Bin” của Mẹ Bin; Lịch thi và chi tiết kì cuối kì I.
- Bin 16/12; An, Linh 8/12; An 20/5/2027: hai bên.
- Đọc số đo và ảnh bước UX23a của `tests/e2e.js`: chạm chủ đề, dừng giữa chừng, nhớ bên, Đề trộn (X68).
- Đặt cạnh S1, S2 của section [UX23](https://www.figma.com/design/9mkNYX0ZOczNDMwlKo5F4e/OnUp?node-id=421-658).

![Bên Ôn theo chủ đề: app sáng, tối và Figma S1](hinh-ux-4x/kt-ux23-chu-de.jpg)

| Yêu cầu (“Xong khi (UX23a)”) | Kết quả | Ghi chú |
|---|---|---|
| `#pMode` hai nút, “Ôn theo chủ đề” bật sẵn; dòng `#pModeTxt` theo bên | Khớp | Hai nút một hàng, cao 44px. Tương phản: nút đang bật 10 (sáng), 9,3 (tối); nút kia 5,8 và 6,6; dòng dưới 5,3 và 7,4. |
| Nhóm cuối kì I mở, “70 chủ đề”, “Đã ôn 3/70 chủ đề · đúng 77%”; Toán 13 dòng theo ma trận | Khớp | Dòng tóm tắt của môn cao 72px, dòng chủ đề 73px. |
| “Làm tròn số” ghi “10 câu · lần trước dừng ở câu 4”, không ✓; “Số có nhiều chữ số” có ✓, “Đã ôn · đúng 9/10”; “Tính chất phép cộng” “5 câu”; Tiếng Việt không có dòng “Viết” | Khớp | “Làm tròn số” có nút vàng “Ôn” cao 44px (chủ đề gợi ý của UX23b). Dấu ✓ tương phản 5,4 và 9,4. |
| Chạm chủ đề: “Câu 1/10” hiện ngay, địa chỉ không có `?cach`, tải lại là màn mở đề; dừng giữa chừng lưu `mode: "part"`, dòng vẫn ✓ | Khớp | Bước UX23a của e2e. |
| Bên Làm đề như thi: “✓ Đề 1”, “Đề 2”, “Đề 3”, “Đề trộn” cuối hàng; “13 đề”, “Đã làm 1/13 đề”; chạm “Đề 2” là “Còn 40:00” | Khớp | Ngày 8/12 bài chính là chủ đề, nên bên này không có nút vàng. Ngày 16/12 “Đề trộn” của Toán vàng. |
| Nhớ bên; `?cach=chu-de` mở bên chủ đề | Khớp | e2e. |
| Đề trộn không rút câu vừa ôn khi kho còn câu chưa gặp (X68) | Khớp | e2e. |
| Chi tiết kì thi: dòng “Đã ôn 3/70 chủ đề · làm 1/13 đề”, nút `#evPractice` | Khớp | Nút cao 44px. Hộp chi tiết có hai nút nền nhạt: X70 ở đoạn UX23b. |
| “Bài ôn của Bin”: có `#pMode`, không nút vàng, link không có `?cach` | Khớp | |
| An 20/5/2027: bên chủ đề có Ngữ văn, dòng “Toán chỉ có ở Làm đề như thi.” | Khớp | Mọi kì thường đã qua nên nhóm “Chủ đề khác” có 195 chủ đề, thu gọn. |
| IOE tự chọn (Phiên 9aa, L54): nhóm IOE cuối danh sách, thu gọn, nhãn “Tự chọn”; dòng IOE ở nhóm kì thường cũng có “Tự chọn” | Khớp | Nhãn tương phản 6,2 và 7,2. IOE không bao giờ là bài chính ở 8 trạng thái Hôm nay. |
| 360px sáng/tối | Khớp | |

![Bên Làm đề như thi: app sáng, tối và Figma S2](hinh-ux-4x/kt-ux23-de.jpg)

**Khác Figma nhưng chấp nhận** (PR #361 đã ghi):
- câu thứ hai của `#pModeTxt` (“Chủ đề màu vàng nên ôn trước.”) chỉ hiện khi có chủ đề gợi ý;
- bố mẹ đổi bên ở “Bài ôn của <tên>” thì app nhớ theo mã của con, nên con mở tab thấy bên bố mẹ chọn gần nhất;
- nhóm “Chủ đề khác” có thể chỉ có bài ôn dạng trang (“1 bài ôn”);
- dòng IOE: nhãn “Tự chọn” và mô tả chảy chung một dòng; Figma đặt nhãn thành cột riêng vì không vẽ được chữ chảy quanh nhãn.

**Figma:**
- S1: dòng IOE có nhãn “Tự chọn” đầu dòng mô tả, mô tả đủ như `data/modules.js`; nhóm giữa kì II “23 chủ đề”; nhóm cuối năm “79 chủ đề”, “Đã ôn 2/79 chủ đề · đúng 85%”; thêm nhóm “Chủ đề khác · 1 bài ôn” và ba nhóm IOE tự chọn; số trong dòng tiến độ đậm.
- S2: thêm nhóm “Đề khác · 4 đề”; nhóm giữa kì II “4 đề”, cuối năm “12 đề”; Tiếng Việt “2 đề” (hai đề khác số phút).
- Bản tối của S1, S2 dựng lại từ bản sáng.

### UX23b · Hôm nay gợi ý một chủ đề, gần thi một đề · PR #362 · kiểm thử 8/12/2026

**Kết luận:** đạt. Bài chính, thẻ Hôm nay, huy hiệu, thẻ kì thi, báo cáo tuần làm đúng “Xong khi (UX23b)” và khung S3–S5. Chuỗi ngày và huy hiệu của S3–S5 vẽ lại theo code. Hai chỗ mới ở Lịch thi (X69, X70): đặc tả UX23 của PD chưa nhắc, nên giao Phiên UX23c (mục 4).

**Cách kiểm:**
- Hôm nay của Bin 8/12 (chưa ôn, đã ôn), 16/12 (chưa ôn, đã làm đề trộn); An, Linh 8/12; An 20/5/2027 (chưa ôn, đã ôn).
- Lịch thi và chi tiết kì cuối kì I của Bin; báo cáo tuần và tin nhắn của Mẹ Bin.
- Đọc bước UX23b của `tests/e2e.js` (huy hiệu “Hết bài ôn” khi ôn hết chủ đề).
- Đặt cạnh S3–S5.

![Hôm nay giữa kì: app sáng, tối và Figma S3](hinh-ux-4x/kt-ux23-hom-nay.jpg)

| Yêu cầu (“Xong khi (UX23b)”) | Kết quả | Ghi chú |
|---|---|---|
| Bin 8/12: “Toán · Làm tròn số”; `#todayTopic` (`.btn.main`) và `#todayOther` (`.linkbtn`), đúng 2 hành động; chạm `#todayTopic` là “Câu 1/10” | Khớp | Lí do: “Kiểm tra cuối học kì I còn 20 ngày. Lần trước bạn dừng ở câu 4. Ôn lại 10 câu, xem đáp án sau mỗi câu.” Chữ trong thẻ tương phản 10 (sáng), 9,3 (tối); nút 7,7 và 10,5. |
| Tab Bài ôn: dòng “Làm tròn số” có nút vàng “Ôn”, nhóm Toán mở sẵn, đúng 1 nút vàng | Khớp | |
| Bin làm xong một chủ đề: `.hero.done`, `.done-tip` có “Làm thêm:”, `#todayTopic` không còn vàng | Khớp | “Hôm nay: 1 bài · 5 phút · đúng 9/10 câu.”; “Làm thêm: Toán · Làm tròn số (lần trước dừng ở câu 4).” tương phản 5,0 và 5,6; link 8,7 và 7,0. |
| Bin 16/12: “Toán · Đề trộn”; `#todayExam` là nút chính, `#todayTopic` là nút phụ; chạm `#todayExam` là “Còn 40:00” | Khớp | Nút phụ “Ôn chủ đề / Tiếng Anh · Unit 1 · My Friends”: lượt dừng 7/12 đã quá 7 ngày. Đã làm đề trộn: “Làm thêm: Tiếng Việt · Đề trộn (gần thi).”, nút viền “Làm như thi · 40 phút”, link “Ôn chủ đề: Tiếng Anh · Unit 1 · My Friends →”. |
| An, Linh 8/12: đề trộn của môn chưa làm như thi trong 14 ngày (Linh: Ngữ văn) | Khớp | An “Toán · Đề trộn” (Đề 1 làm ở chế độ ôn luyện), Linh “Ngữ văn · Đề trộn”. Nút phụ là chủ đề Toán dài, xuống hai dòng trong nút, không tràn. |
| An 20/5/2027: một nút “Mở đề thi thử” | Khớp | Xem đoạn UX22. |
| Huy hiệu: `.bdg-sub` “Ôn 3/70 chủ đề hoặc làm 1/13 đề”, không số bên phải; ôn hết chủ đề là có “Hết bài ôn” | Khớp | Dòng nhỏ tương phản 5,8 và 6,6; hàng “Đã có:” 14,6 và 11,1. Ôn hết chủ đề: bước UX23b của e2e. |
| Lịch thi: thẻ kì thi `.ready` “Đã ôn 3/70 chủ đề · làm 1/13 đề” | Khớp | Thẻ cuối năm “Đã ôn 2/79 chủ đề” (chủ đề có ở cả hai kì). Tag “13 bài ôn” ngay trên dòng này: X69. |
| Báo cáo tuần và `#rpMsgText`: “Chủ đề chưa ôn của Kiểm tra cuối học kì I: Toán · Làm tròn số; …” | Khớp | “…; Tiếng Anh · Unit 1 · My Friends; Lịch sử và Địa lí · Phương tiện học tập và 64 chủ đề khác.” |
| 360px sáng/tối | Khớp | |

![Hôm nay gần thi: app sáng, tối và Figma S4](hinh-ux-4x/kt-ux23-gan-thi.jpg)

![Hôm nay đã ôn: app sáng, tối và Figma S5](hinh-ux-4x/kt-ux23-da-on.jpg)

**Khác Figma nhưng chấp nhận** (PR #362 đã ghi):
- gần thi, mỗi bên của tab Bài ôn có một nút vàng (bên đề: đề trộn của Hôm nay; bên chủ đề: chủ đề của nút phụ); hai bên không hiện cùng lúc;
- nút phụ ngày 16/12 và thứ tự “Chủ đề chưa ôn …” theo đúng quy tắc chọn chủ đề, nên khác chữ của ảnh minh họa;
- kì đang diễn ra ghi “<kì> đang diễn ra. …”; thẻ kì thi không có “· đúng 80%”.

**Chỗ mới** (đặc tả UX23 chưa nhắc; giao Phiên UX23c ở mục 4):
- **X69** (Thấp): thẻ kì thi ở Lịch thi còn tag “13 bài ôn” ngay trên dòng “Đã ôn 3/70 chủ đề · làm 1/13 đề”. Cùng số 13, hai cách gọi; tab Bài ôn ghi “70 chủ đề”, “13 đề”.
- **X70** (Thấp): chi tiết kì thi của học sinh có hai nút nền nhạt: “Thêm vào lịch điện thoại” (cả hàng) và “Ôn cho kì này” (nhỏ). Quy tắc chỉ cho một nút phụ.

![Lịch thi của Bin: tag “13 bài ôn”, hai nút nền nhạt ở chi tiết kì thi (X69, X70)](hinh-ux-4x/kt-ux23c-lich-thi.jpg)

**Figma:** S3–S5 vẽ lại theo code:
- nhãn “Mục tiêu 5 ngày/tuần” xuống dòng dưới tên chuỗi, như app ở 360px;
- hàng ngày đúng thứ: 8/12 là thứ ba (S3: T2 có ôn, T3 hôm nay; S5: T3 hôm nay đã ôn), 16/12 là thứ tư (S4: T2, T3 có ôn, T4 hôm nay);
- chuỗi “3 ngày liền” (S3), “2 ngày liền” (S4), “4 ngày liền” (S5), dòng “Tuần này bạn ôn …” theo code;
- huy hiệu: “Hết bài ôn” có dòng nhỏ, không số; mục thứ hai “Chuỗi 7 ngày” (3/7, 2/7, 4/7 ngày); thêm hàng “Đã có: Chuỗi 3 ngày”; `#badgeHint` theo code;
- S4: nút phụ “Ôn chủ đề / Tiếng Anh · Unit 1 · My Friends”;
- component `.bdg` thêm dòng `.bdg-sub` (thuộc tính “Sub”, bật bằng “Show sub”) và “Show count” để tắt số;
- bản tối của S3–S5 dựng lại từ bản sáng.

### UX22 · Hôm nay chọn cách làm ngay; gọi “Bài ôn 1, 2…” · PR #345 · kiểm thử 8/12/2026

**Kết luận:** đạt, ở phần UX22 còn hiệu lực. Ngày 27/11/2026 chủ app yêu cầu UX23, nên UX23a, UX23b đã thay hai phần theo thiết kế:
- thẻ Hôm nay giữa kì là một chủ đề, gần thi là đề trộn (thay hai nút “Ôn luyện”, “Làm như thi”);
- tên hiển thị trở lại “Đề N”, “Đề trộn”; trên thẻ Hôm nay đề thi thử là “Đề thi thử N” (thay “Bài ôn N”, “Ôn tổng hợp”).

Phần còn giữ làm đúng. Không có chỗ lệch.

| Yêu cầu (“Xong khi” của UX22) | Kết quả | Ghi chú |
|---|---|---|
| Hôm nay không có `#toBanks`, `#todayMore`, `#recent`, `#nextEvent`, chữ “Làm khoảng 20 phút”; tối đa 2 hành động | Khớp | 8 trạng thái Hôm nay đều có 1–2 hành động; chưa ôn thì đúng 1 nút vàng, đã ôn thì không có. |
| `?cach=` vào thẳng câu 1, rồi địa chỉ về `#/quiz/<mã>`; tải lại là màn mở đề | Khớp | Nay dùng cho `#todayTopic`, `#todayExam` và nút đề ở tab Bài ôn (e2e). |
| Đã ôn: nút chính thành nút phụ, nút phụ thành link | Khớp | |
| Tab Bài ôn: đúng 1 nút vàng, là bài chính của Hôm nay | Khớp | Bên chủ đề: chủ đề gợi ý; bên đề: đề gợi ý, hoặc không có. |
| Tên “Bài ôn N”, “Ôn tổng hợp”; dòng môn “Mỗi bài 25 câu” | Đã thay (UX23a) | “Đề N”, “Đề trộn”; “Mỗi đề 25 câu, 35 phút”. |
| Nhóm thi vào 10 ghi “đề thi thử”, nút “Đề 1” | Khớp | “1/6 – 2/6/2027 · 16 đề thi thử”, “Đã làm 2/16 đề · đúng 74%”; Toán “Đã làm 1/10 đề · mỗi đề 120 phút”, nút vàng “Đề 2”. |
| Ngày 20/5/2027: một nút “Mở đề thi thử” tới màn mở đề | Khớp | “Toán · Đề thi thử 2”, lí do “Thi tuyển sinh vào lớp 10 còn 12 ngày. Đề này 15 câu, bạn chưa làm.”, nút cả hàng cao 57px. Đã ôn: nút viền nền `surface`, rộng theo chữ (148px, cao 51px); “Làm thêm: Toán · Đề thi thử 3 (bạn chưa làm).” |
| Huy hiệu “Hết bài ôn” | Khớp | “Hết bài ôn · Thi tuyển sinh vào lớp 10”, “Ôn 0/5 chủ đề hoặc làm 2/16 đề”. |
| 360px sáng/tối | Khớp | |

![Đề thi thử gần thi: app và Figma R1, R2](hinh-ux-4x/kt-ux22-thi-thu.jpg)

![Bài ôn lớp 9, bên Làm đề như thi: app sáng, tối và Figma R3](hinh-ux-4x/kt-ux22-bai-on-9.jpg)

**Ghi nhận** (có từ trước UX22, ngoài phạm vi ba phiên; ghi ở mục 5): đề thi thử 120 phút ở thẻ “Bạn đã ôn rồi” ghi “90 phút · đúng 73%”.

**Figma:** R1–R3 vẽ lại theo code ở đường UX22 còn giữ, An lớp 9 ngày 20/5/2027 (đường chủ đề, đề trộn đã có ở S3–S5):
- R1 “Hôm nay · đề thi thử gần thi”: một nút vàng “Mở đề thi thử” cả hàng;
- R2 “Đã ôn · đề thi thử”: nút viền nền `surface`, rộng theo chữ, không có link;
- R3 “Bài ôn lớp 9 · Làm đề như thi”: nhóm thi vào 10 mở, Toán 10 đề, Ngữ văn 6 đề, nhóm “Đề khác · 64 đề”;
- chuỗi ngày, huy hiệu theo code; bản tối dựng lại từ bản sáng.

### Chung cho ba phiên

**Kiểm thử tự động trên `main` `ca84abe`** (8/12/2026):
- `tests/e2e.js`: E2E OK (67 bước, có các bước UX22, L54, UX23a, UX23b, cả sáng và tối).
- `tests/supabase/cloud-e2e.js`: CLOUD E2E OK (176 mục).
- `node tests/kiem-tra-de.js`: DE OK (418 đề, 14 278 câu).
- Không chạy `store-test.mjs`, `admin-test.mjs`, `run.sh`: Pull Request kiểm thử chỉ đổi tài liệu và ảnh.

**Figma, trang Master 4.x:**
- Chú thích của mỗi khung ghi số PR.
- Tag ở ghi chú: “Đã làm · PR #345 · Phiên UX22”, “Đã làm · PR #361, #362 · Phiên UX23a, UX23b”. Mỗi ghi chú có thêm đoạn “Kiểm thử thiết kế (8/12/2026)”.
- Section UX22, UX23 cao thêm; các section bên dưới dời xuống 427px.
