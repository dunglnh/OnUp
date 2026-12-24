---
paths:
  - "modules/**"
  - "js/bridge.js"
  - "data/modules.js"
---

# Quy tắc bài ôn dạng trang

Tách từ CLAUDE.md (Phiên D2). Màu, chữ, viền của app chính ở “Quy ước code”, `.claude/rules/giao-dien.md`.

### Hợp đồng giữa bài ôn và app (không được phá)
Mỗi file `modules/*/index.html` có ba chỗ nối với app so với artifact gốc:
- `<script src="../../js/bridge.js"></script>` ngay trước thẻ `<script>` chính.
- `const PFX=(window.ONTAP_NS||"")+...` — khóa localStorage có tiền tố theo học sinh.
- Sau dòng lưu lịch sử trong `finish()`: `window.ontapReport&&ontapReport({label,mode,subject,r,t,s})`.
  `subject` là mã môn (`toan`, `tv`, `van`, `khtn`, `ta`) và phải có trong `subjects` của bài đó ở `data/modules.js`.

App chỉ nhận tin nhắn khi `event.source` là đúng iframe đang mở và cùng origin, và chỉ lưu điểm khi người đang đăng nhập là học sinh.

App còn **đọc** (không ghi) DOM của khung để biết học sinh đang làm dở (chốt rời trang, `renderPlay` trong js/app.js): đang làm một lượt thì trang bài ôn có nút `#endBtn` (“Nộp bài sớm”, “Dừng luyện”, “Finish test now”…) hoặc hộp hỏi lại `#yesEnd` của nút đó; trang đầu và trang kết quả không có; bảng số câu và màn “Xem lại bài làm” của bài ôn vẫn thuộc lượt đang làm nên vẫn có `#endBtn` (chính là nút nộp của màn đó). Bài ôn mới phải theo đúng như vậy.

Ngoài ba chỗ nối, bài ôn chỉ khác artifact gốc ở các chỗ ghi từng lần ở `docs/TINH-NANG.md`, mục 9.4. Sửa thêm thì ghi quy tắc vào đây, chi tiết vào mục 9.4; phiên làm đề, dò sách chỉ ghi mã lỗi, sửa `modules/` phải có chủ app duyệt (Quyết định còn hiệu lực, mục 7 của `docs/KE-HOACH-NOI-DUNG.md`). Quy tắc đang áp dụng:
- Xưng “bạn” với học sinh; font qua `../../fonts/fonts.css` như css/app.css (chỉ `.score` dùng `var(--display)`, h1–h3 line-height 1.35, không `tabular-nums`); chỗ ghi `font-weight:800` cũ giữ nguyên (ngoại lệ của “không ghi 800”).
- Ô đang chọn `.opt.sel`, ô điền `.blank` (cả 4 bài), viền lời giải `.expl`, ô tích `.check input` (l4, l6) dùng `--pick`, `--pick-soft`, không theo màu của môn hay `--sea` của IOE; phần còn lại của trang giữ màu của môn.
- Viền focus dùng `--focus` (trong `.hero` là màu chữ của thẻ: `--on-sea` ở IOE, `--on-acc` ở l4, l6), viền `textarea` dùng `--field` theo tông của bài; từ 3:1 với nền, sáng và tối (UI3b). Dòng `.lrow` của l4, l6 (khung `.lessons`) vẽ viền vào trong; thanh trên như css/app.css (`.top` đáy 5px, `#view` chừa 5px), viền logo `.brand` cách -5px (UI3c). Khung đoạn đọc `.ptext` (l4, l6) có viền focus như nút; thanh trên dính nên `html{scroll-padding}` đặt ngay sau `.top` (đầu 62px là thanh trên + 8px, cuối 8px, cộng `env(safe-area-inset-*)`), để bấm Tab, Shift+Tab không có nút nào khuất sau thanh; đổi chiều cao `.top` thì đổi cả số này (UI3d).
- `record()` bỏ câu khỏi “Ôn câu sai” khi làm đúng ở bất kì chế độ nào, cả đề thi thử; “Bỏ qua” gọi `record(q,null)`; màn kết quả có `#wrongNote` khi lượt vừa làm không sai câu nào mà danh sách còn câu cũ.
- Làm bài theo flow của đề ngân hàng: `#gridBtn` mở bảng `#grid` (ô `button.qz-cell` lớp `st-blank|skip|ans|ok|bad`), màn `#recap` “Xem lại bài làm” (`#moreBtn` “Làm tiếp N câu”, `#endBtn` nộp, còn câu trống thì hỏi lại bằng `#yesEnd`, `#noEnd` trong `#endArea`; hai nút luôn một hàng ở 360px); đề thi thử sửa được câu đã trả lời (`leaveCur`), luyện tập mở lại câu đã Kiểm tra chỉ xem lại; `finish()`, `ontapReport` chỉ gọi một lần khi ra màn kết quả; lượt luyện theo bài, theo unit chỉ một nhãn trên câu (`.qhead`).
- l4, l6: `nbNum` ngay sau `esc()` (chỉ biểu thức nhóm số của js/quiz.js), cách chấm coi U+00A0 như khoảng trắng; “Ôn theo bài” chỉ có cột số khi tên ngắn là số bài (`numbered(l)`; còn lại `.lrow.plain`). IOE: lượt nghe tính theo từng câu (`S.plays[i]`), `soundFailed()` đổi câu nghe còn trống thành câu đọc cùng unit, không bỏ câu khỏi `S.qs`; lộ trình theo `TRACK_ORDER` (ioe-4: S, W, P, N; ioe-6: S, W, C, N), `defaultTrack()` theo ngày.
- **Dữ liệu cũ phải dùng tiếp được:** giữ `id` bài, số câu, bài (`l`), dạng và thứ tự câu trong `items` (`lres` lưu theo `id` bài, “Ôn câu sai” theo số thứ tự câu), tên, thứ tự và 5 dòng bảng kiểm của các mục `writing` (`wdraft_`, `wchk_` theo số thứ tự mục), `label` của lượt (lưu trong lịch sử, gửi về app), `wkey`, khóa localStorage; IOE: chữ, thứ tự của `UNITS` và các ngân hàng cũ (mã câu tính theo vị trí; chỉ đổi chữ câu ghi ở `tests/ioe-sua.js`, giữ vị trí, dạng, unit, số ô), `TRACKS` cũ, ngân hàng mới đặt sau ngân hàng cũ cùng loại với tiền tố mã câu riêng (`S0`, `N0`…). Phiên chỉ sửa phần làm bài: `node tests/so-du-lieu-bai-on.js [commit]` phải in `DU LIEU BAI ON OK` (phần dữ liệu giống hệt). Phiên sửa nội dung: `node tests/bai-on-l4.js`, `node tests/bai-on-l6.js` (so bài, dạng từng câu với một commit, tính lại đáp án Toán), `node tests/bai-on-ioe4.js [commit]`, `node tests/bai-on-ioe6.js [commit]` (in OK); đọc trước mục 9.4 (điều đã đổi theo sách in năm 2026).
- Kiểm thử: `tests/README.md`, mục 4.11, 4.12, 4.19, 4.20, 4.21, 4.64.

**Thêm bài ôn dạng trang mới:** tạo `modules/<mã>/index.html`, làm ba chỗ sửa trên, font, màu ô trả lời, viền, thanh trên theo các quy tắc ở trên, khai báo trong `data/modules.js`, gắn mã vào `modules` của các kì thi trong `data/calendar-2026-2027.js`, rồi thêm file vào `FILES` trong `sw.js` và tăng `VERSION`.

**Tính năng mới** (từ 24/10/2026, chủ app giao PO quyết; đoạn “Bài ôn dạng trang” ở đầu `docs/KE-HOACH-PHAT-TRIEN-ONUP.md`): mặc định chỉ làm ở đề ngân hàng (`js/quiz.js`); bài ôn dạng trang chỉ sửa nội dung và lỗi, làm cả hai chỉ khi chủ app yêu cầu rõ.
