# CLAUDE.md — OnUp - Ôn luyện mỗi ngày (lớp 4–12)

Hướng dẫn cho Claude (và người) khi làm việc trong repo này. Đọc hết file này trước khi sửa code.

**Tài liệu ba tầng:** file này và các file trong `.claude/rules/` chỉ giữ quy tắc chung và tên hàm, id, khóa lưu mà phiên nào cũng có thể đụng. Mô tả chi tiết từng tính năng và lịch sử (ai duyệt ngày nào, phiên nào làm gì, ảnh ở `docs/hinh-*`) ở `docs/TINH-NANG.md`, mục 9, mỗi tính năng một mục con cùng tên với mục ở đây; các bước của `tests/e2e.js`, `tests/supabase/cloud-e2e.js` ở `tests/README.md`, mục 4 (mỗi bước có mô tả một mục con theo tên bước trong script), điều `tests/kiem-tra-de.js` kiểm tra ở mục 5 của file đó. Phiên thêm, sửa tính năng ghi chi tiết vào mục 9, bước kiểm thử vào mục 4 đó; ở đây chỉ thêm quy tắc chung và dòng trỏ, quy tắc của phần nào ghi ở file của phần đó. CLAUDE.md dưới 30 000 kí tự, mỗi file trong `.claude/rules/` dưới 40 000 kí tự (`LC_ALL=C.UTF-8 wc -m CLAUDE.md .claude/rules/*.md`; dài hơn thì phiên chỉ nhận phần đầu của file quy tắc). Tìm bằng `grep -n`, đọc theo số dòng.

## Mục nào ở file nào

Lời giao việc, tài liệu, chú thích trong code trỏ theo tên mục (“CLAUDE.md, mục …”): tra file ở bảng này.

| Mục | File | Nạp khi |
|---|---|---|
| App này là gì · Kiến trúc · Hai loại nội dung ôn · Đề có sẵn (Thêm đề có sẵn, Đề ngẫu nhiên, Đề tính điểm) · Lịch mặc định đến máy đã có dữ liệu · Quy ước chung · Nội dung câu hỏi · Chạy và kiểm tra · Triển khai · Việc tiếp theo | `CLAUDE.md` | mở phiên |
| Chạy khi mất mạng · Báo câu sai · Trang "Hôm nay" và thanh tab của học sinh · Khu phụ huynh gọn lại · Bắt đầu và chuyển máy cho con · Chọn hồ sơ và nhập PIN · Làm bài tập trung · Quản lí đề · Gửi báo cáo tuần · Con biết mình đã ôn đến đâu · Nhắc bằng lịch của điện thoại · Ôn 10 câu theo chủ đề hay sai · Thanh trên và lối vào Lịch thi · Chốt rời trang, khóa PIN · Quy ước code | `.claude/rules/giao-dien.md` | mở file trong `js/`, `css/`; `index.html`, `admin.html`, `sw.js`, `manifest.webmanifest` |
| Kho dữ liệu · Bản đám mây (Grant khi thêm bảng, cột, hàm) · Biết bài đã gửi chưa | `.claude/rules/dam-may.md` | mở file trong `supabase/`, `tests/supabase/`; `js/store*.js`, `js/config.js`, `admin.html` |
| Hợp đồng giữa bài ôn và app (Thêm bài ôn dạng trang mới) | `.claude/rules/bai-on-trang.md` | mở file trong `modules/`; `js/bridge.js`, `data/modules.js` |

File quy tắc tự nạp khi mở file khớp bằng Read, Edit, Write, hoặc `cat`, `head`, `sed -n`, `grep` (có dòng khớp) trên đúng một file, không ống dẫn; phiên mở ở thư mục chứa repo thì ghi đường dẫn đầy đủ của file. Đọc, sửa bằng script, `sed -i` thì không nạp. Cần mục nào mà chưa thấy (cả khi sửa phần đám mây của `js/app.js`, viết lời giao việc, thiết kế màn) thì đọc file quy tắc đó trước khi làm.

## App này là gì

Web app ôn thi **cả năm học** cho học sinh **lớp 4–12** (sách Kết nối tri thức, Tiếng Anh Global Success) và **phụ huynh** theo dõi con. Có ba vai trò: học sinh, phụ huynh, quản trị (thầy cô hoặc bố mẹ quản lý).

Người dùng là trẻ 9–17 tuổi và phụ huynh (persona theo cấp và nguyên tắc cân đối ba cấp ở `docs/PERSONA.md`), nên:
- Giao diện tiếng Việt, câu ngắn. Gọi người đang dùng app là "bạn" (cả học sinh, phụ huynh, quản trị); chỉ dùng "con" khi nói với phụ huynh về con của họ ("hồ sơ của con"). Không thuật ngữ kỹ thuật trên màn hình. **Tên vai** (bản đám mây, UX27): người lớn là “Phụ huynh”, khu của họ “Khu phụ huynh”, đọc qua `adultName()`, `areaName()`, không viết cứng ở từng màn; câu nói với con giữ “bố mẹ”, nói với người lớn thì xưng “bạn”, không gọi tên vai. **Một từ cho mỗi thứ** (UX29): trên màn hình, một bài ôn dạng trang là “bộ ôn” (tiếng Anh “practice set”), “bài ôn” là mọi thứ để ôn; code, tài liệu giữ tên “bài ôn dạng trang”. Chữ mới theo bảng từ ở mục 2 của `docs/CAI-TIEN-UX-4X.md`.
- Ưu tiên điện thoại (rộng 360–420px), không cuộn ngang, vùng bấm cao ≥ 44px (nút, link dạng nút, dòng `summary` của `<details>`), chữ ≥ 13px, chữ không đè lên nhau và không tràn khỏi ô chứa nó (chủ app yêu cầu 22/10/2026: không đặt chữ dài vào cột rộng cố định có `white-space:nowrap`; cột chứa chữ thì cho xuống dòng hoặc rộng theo chữ). Kiểm thử: `audit`.
- **Mỗi màn tối đa một hành động chính, một phụ, một thứ ba** (chủ app chốt 25/11/2026), để con không rối, biết bắt đầu từ đâu. Hành động là nút, link trong nội dung màn; không tính thanh trên, thanh tab, nút quay lại, nút sửa của dòng báo trạng thái tạm (bài chưa gửi). Chính là nút vàng (`.btn.main`), phụ là nút nền nhạt hoặc nút viền, thứ ba là link chữ (`.linkbtn`). Danh sách để chọn (bài ôn, kì thi, kết quả, ô số câu) là một nhóm: các mục cùng một kiểu trung tính, chỉ mục app gợi ý là nút chính. Màn mới, nút mới theo quy tắc này; màn đang có chưa theo ghi ở mục 5 của `docs/CAI-TIEN-UX-4X.md`.
- Thu thập dữ liệu tối thiểu: tên hiển thị, khối, lớp; con khối 10–12 thêm môn học lựa chọn và môn thi tốt nghiệp tự chọn. **Không** hỏi ngày sinh, số điện thoại, email, ảnh của trẻ.

## Kiến trúc

Trang tĩnh, **không có bước build**, chạy được trên GitHub Pages. Không thêm framework hay bundler nếu chưa được yêu cầu. Bản đầy đủ của danh sách dưới đây: `docs/TINH-NANG.md`, mục 9.1.

```
index.html              khung app, nạp các file theo thứ tự: data → config → store → store-supabase → quiz → app
admin.html              trang admin của chủ app (chỉ bản đám mây): tài khoản gia đình, ghi chú, nhật ký; script nằm trong file
css/app.css             toàn bộ giao diện app chính (token màu ở :root)
fonts/                  font tự lưu (Noto Sans, Lora 700), fonts.css dùng chung cho app và bài ôn; giấy phép OFL.txt
sw.js                   service worker: đệm sẵn file của app để mở lại được khi mất mạng (xem "Chạy khi mất mạng")
manifest.webmanifest    tên, màu, biểu tượng (chỉ PNG) khi thêm vào Màn hình chính; icons/ (icon.svg: chỉ là favicon chữ ô; PNG vẽ từ SVG ở Figma trang Branding); icons/avatars/ hình đại diện vẽ riêng (`ART` trong js/app.js)
js/config.js            cấu hình Supabase (URL, khóa công khai; liên hệ `contactText`, `contactUrl`, `signupText`, `signupUrl`). Trên `main` ĐÃ ĐIỀN: trang trên GitHub Pages chạy bản đám mây. Để trống hai giá trị đầu = dùng LocalStore, không tải gì từ mạng
js/store.js             kho dữ liệu (LocalStore, localStorage khóa "ontap_db_v1"). Mọi màn hình chỉ gọi Store.*
js/store-supabase.js    SupabaseStore: cùng các hàm với LocalStore, chỉ bật khi js/config.js có URL + anon key
js/app.js               định tuyến hash + tất cả màn hình (đăng nhập, trang chủ theo vai trò, báo cáo tuần, lịch, quản trị)
js/quiz.js              bộ làm bài chung cho ngân hàng câu hỏi (`Quiz.run`), `Quiz.parse` (cú pháp nhập đề), `Quiz.preview`, `Quiz.draw` (rút đề theo ma trận), `Quiz.key`, `Quiz.grade` (đề tính điểm), `Quiz.topicBank`, `Quiz.svg`, bảng chữ `Quiz.TXT`, `Quiz.lang`, `Quiz.title` (tên hiển thị)
js/bridge.js            nạp bên trong mỗi bài ôn: tách dữ liệu theo học sinh, gửi điểm về app
data/grades.js          danh sách khối lớp 1–12 (window.ONTAP_GRADES), chỉ lớp 4–12 `active`. Không viết cứng danh sách khối ở đâu khác (kiểm thử: hằng `ON`)
data/calendar-2026-2027.js  lịch thi mặc định (window.ONTAP_SEED_EVENTS; `ONTAP_SCHOOL_YEAR`: năm học ở Lịch thi bản đám mây): kì thi của khối 4–12, mốc năm học cho mọi khối (xem "Lịch mặc định đến máy đã có dữ liệu")
data/modules.js         danh mục bài ôn dạng trang riêng (window.ONTAP_MODULES; `lang: "en"` ở bài IOE: phần app bọc ngoài bài hiện tiếng Anh)
data/banks/index.js     danh mục đề có sẵn (window.ONTAP_SEED_BANKS: mã, tên, khối, môn, số phút, số câu, file; đề ngẫu nhiên có thêm `pool`), nạp lúc mở app. Bỏ một bộ thì thêm mã vào RETIRED_SEED_BANKS ở cả hai kho
data/banks/<khối>-<mã môn>.js  câu hỏi các đề của một khối, một môn (window.ONTAP_SEED_QUESTIONS), chỉ tải khi mở đề
modules/<mã>/index.html bài ôn độc lập, mỗi bài là một file HTML tự chứa (từ 4 artifact gốc)
supabase/schema.sql     bảng, chính sách RLS, trigger, hàm RPC cho bản đám mây (tài khoản = gia đình, hồ sơ con, gói)
supabase/cap-nhat-*.sql cập nhật project cài trước phiên đổi bảng (k2, r1, lich, ux20, ux28); chủ app chạy một lần
supabase/functions/admin/index.ts  Edge Function của chủ app: quản lý tài khoản
supabase/banks-to-sql.js  chuyển đề trong data/banks/ thành SQL chèn vào bảng paid_banks (chưa dùng)
tests/kiem-tra-de.js    bộ kiểm tra đề có sẵn (node, không cần trình duyệt); tests/nap-de.js nạp đề trong node cho các script khác
tests/README.md         công cụ làm đề (mục 1), cách làm một đề (mục 2), script kiểm tra của từng môn (mục 3), các bước kiểm thử (mục 4, 5)
tests/so-du-lieu-bai-on.js  so phần dữ liệu của 4 bài ôn với một commit
tests/bai-on-l4.js, bai-on-l6.js, bai-on-ioe4.js, bai-on-ioe6.js  phần dữ liệu của 4 bài ôn khi sửa nội dung (phần chung tests/ioe-chung.js, câu IOE đổi chữ tests/ioe-sua.js)
tests/supabase/         kiểm thử bản đám mây: RLS trên PostgreSQL, Edge Function trên máy chủ giả, giao diện
```

### Hai loại nội dung ôn
1. **Bài ôn dạng trang** (`modules/`): ioe-4, ioe-6, l4-giua-ki-1, l6-giua-ki-1. Mỗi bài có bộ câu hỏi, sinh câu Toán ngẫu nhiên, đề có giờ, ôn câu sai riêng. App mở trong `<iframe>` với `?u=<mã học sinh>&m=<mã bài>`.
2. **Ngân hàng câu hỏi** (đề có sẵn trong `data/banks/` + do quản trị viên nhập): chạy bằng `js/quiz.js` ngay trong app.

### Đề có sẵn (data/banks/)
- Dạng câu, trường của từng dạng, đoạn đọc (`passages`), hình (`svg`), mức độ (`lv`), đề tính điểm (`pts`, `pt`, `part`): ghi ở đầu `data/banks/index.js`. Đề mẫu đủ các dạng: `thunghiem6-dang-cau-moi` (`data/banks/6-thunghiem.js`, không gắn kì thi).
- `data/banks/index.js` là danh mục, nạp lúc mở app: trang chủ, lịch thi, nhóm bài ôn, tab Ngân hàng đề chỉ cần tên, khối, môn và số câu `n` (`qCount` trong js/app.js). Câu hỏi nằm ở `data/banks/<khối>-<mã môn>.js` (ví dụ `4-toan.js`; mã môn ghi ở đầu index.js), mỗi file ghi `"<mã đề>": { note, questions }` vào `window.ONTAP_SEED_QUESTIONS`.
- App chỉ tải file câu hỏi khi mở đề: `renderQuiz` (qua `loadQuiz`) gọi `Store.loadBank(id)` (Promise, cả hai kho; bản đám mây dùng hàm của LocalStore). Tải xong thì `Store.bank(id)` có `note`, `questions`; mỗi file tải một lần. Màn hình mới cần câu hỏi của đề có sẵn thì gọi `Store.loadBank` trước, không đọc `questions` từ `Store.banks()`.
- **Danh mục chủ đề** `window.ONTAP_SEED_TOPICS` (khối cuối `data/banks/index.js`: `{ "<file>": [[chủ đề, số câu, "mã kì"], …] }`): `tests/ghep-de.js` ghi (`--chu-de` chỉ ghi lại khối này), không sửa tay; `tests/kiem-tra-de.js` đếm lại. Tab Bài ôn đọc nó, không tải file câu hỏi.
- **Đề ngẫu nhiên** (mục danh mục có `pool: { from, matrix }`, tên `<môn> <khối> · <kì> · Đề ngẫu nhiên`): kho câu = câu riêng của pool trong file (nếu có) + câu của các đề cố định trong `from` (cùng khối, môn, file); `Store.loadBank` gộp kho, mỗi câu chép ra kèm `src` là mã đề gốc (đề cố định không đổi). `n` = tổng ma trận. Mỗi lần mở đề `Quiz.draw(bank, hist)` rút theo ma trận, ưu tiên câu chưa làm hoặc hay sai (`PoolHist`, localStorage `ontap_pool_v1`, theo `Quiz.key`), thiếu câu thì lấy bù và ghi chú; “Làm đề khác” rút bộ mới. Lịch sử câu ghi qua `opts.onMarks` của `Quiz.run` (chỉ học sinh; lượt ôn lại câu sai không ghi). Kết quả ghi `source: "bank"`, `refId` là mã pool; app hiện tên “Đề trộn”. Pool chỉ có ở đề có sẵn, không lưu lên máy chủ.
- **Đoạn đọc trong đề ngẫu nhiên:** câu chung một đoạn đọc (`p` trong `passages`) rút theo đoạn (cả đoạn; không đoạn nào vừa thì lấy một phần, nhiều nhất một đoạn), k câu của một chủ đề lấy từ không quá ⌈k/3⌉ đoạn, câu cùng đoạn đứng liền nhau; mức lệch ma trận quá 1 câu thì ghi chú cho học sinh. Phiên làm đề: mỗi đoạn đọc 3–4 câu của một chủ đề, đủ ba mức theo tỉ lệ của ô (`docs/KE-HOACH-NOI-DUNG.md` mục 3).
- **Đề tính điểm** (thi thử vào 10, tốt nghiệp THPT; ghi chú cho phiên đề thi thử ở `docs/KE-HOACH-NOI-DUNG.md` mục 3.1, đoạn “Đề tính điểm”): mục danh mục có thêm `pts` (thang điểm, 10; sau `file`); đề có cả câu chấm tự động và câu tự luận thêm `auto` sau `pts` (= tổng `pt` của câu không phải tự luận). Mỗi câu có `pt` (bội của 0,25; đúng/sai 4 ý `pt: 1`, chấm 0,1/0,25/0,5/1; tự luận `pt` bằng tổng thang chấm) và `part` (tên phần). `Quiz.grade(questions, answers)` → `{ parts, got, max, auto }`; đề tính điểm không xáo thứ tự câu. Lưu `r` = điểm phần chấm tự động, `t` = `pts` (cột `t` của máy chủ là số nguyên); mọi chỗ cộng `r`, `t` trong js/app.js đi qua `rtOf(r)`. Tên `<môn> <khối> · Thi thử vào 10 · Đề N` (mã `<mã môn><khối>-vao10-de<N>`), `<môn> <khối> · Thi thử tốt nghiệp · Đề N` (mã `<mã môn><khối>-tn-de<N>`). Chưa có: đề ngẫu nhiên tính điểm (`pts` không đi với `pool`), dòng “Điểm:” trong cú pháp nhập đề.
- Chi tiết: `docs/TINH-NANG.md`, mục 9.2; kiểm thử: `tests/README.md`, mục 4.7, 4.24, 4.25, 4.68.

**Thêm đề có sẵn** (cách làm có hệ thống và công cụ: `tests/README.md`, mục 1–2; viết đề thành file nháp, soát bằng `node tests/soat-nhap.js`, ghép bằng `node tests/ghep-de.js` thì công cụ làm bước 1–3 và ghi lại danh mục chủ đề):
1. Thêm một dòng vào `data/banks/index.js`: `{ id, title, grade, subject, minutes, n, file }` (đề tính điểm thêm `pts` ở cuối; đề tính điểm có cả câu chấm tự động và câu tự luận thêm `auto` sau `pts`; `tests/ghep-de.js` tự ghi). Mã mới, không trùng, không dùng lại mã trong `RETIRED_SEED_BANKS`; mã đã có thì không đổi. Tên dạng `<môn> <khối> · <kì> · Đề N` (app hiện “Đề N”, đề ngẫu nhiên “Đề trộn” qua `Quiz.title`); đề soạn theo đề kiểm tra chung của Sở: `<môn> <khối> · <kì> · Theo đề Hà Nội 2026`, mã `<mã môn><khối>-<kì>-hn2026`, luôn có `pts`, không `pool` (nơi, mã nơi ở `Quiz.PLACES`). `n` bằng số câu trong file. Tên, môn, ghi chú tối đa 200, 60, 2 000 kí tự (`tests/kiem-tra-de.js` báo); lời dặn một đến ba câu theo ý “Lời dặn” ở Quy định chung (mục 7 của `docs/KE-HOACH-NOI-DUNG.md`), không có “ma trận”, “cấu trúc đề”, số câu từng mức, “Có lời giải từng câu.” (script báo lỗi).
2. Thêm `"<mã đề>": { note, questions }` (có đoạn đọc dùng chung: `{ note, passages, questions }`) vào `data/banks/<khối>-<mã môn>.js`. Môn chưa có file thì tạo file mới như các file đang có (cùng một mã môn cho mọi khối). File câu hỏi không vào `FILES` của `sw.js`, không phải tăng `VERSION`.
3. Gắn mã đề vào `banks` của kì thi trong `data/calendar-2026-2027.js` (máy đã có dữ liệu tự gắn qua `seedBanksSeen`; đề chỉ được ghi là đã xét khi đã gắn được, kì thi máy chưa có thì chờ kì thi đến, xem "Lịch mặc định đến máy đã có dữ liệu").
4. Chạy `node tests/kiem-tra-de.js` (phải in `DE OK`) và script kiểm tra của môn (mỗi kho một script trong `tests/`: tính lại đáp án, ma trận, dò lộ đáp án, so với sách và với mọi kho khác; danh sách ở `tests/README.md`, mục 3; script mới thì thêm một mục ở đó, không ghi vào file này). Đề mới có thể làm script của môn khác báo lỗi: `node tests/soat-nhap.js` báo trước (mục “Kho khác”), `node tests/chay-mon.js` chạy mọi script kiểm tra đề; rồi `tests/e2e.js` (hình mới có nhãn phải qua bước “figures: no overlapping labels (L48)”). Câu riêng thêm vào đề ngẫu nhiên cuối kì I lớp 4 thì viết sau câu cũ, giữ chữ và thứ tự câu cũ (`deLop4Cu` của `tests/e2e.js` cắt kho theo số câu cũ; `tests/README.md`, mục 4.1). Kho `toan6-ck1-ngau-nhien` (bước K3 của `tests/e2e.js`) phải còn câu tự luận.
5. Đề cố định mới (trừ đề theo đề của Sở) cùng môn, cùng kì với một đề ngẫu nhiên thì thêm mã vào `from` của pool đó và chỉnh `matrix` (tổng bằng `n`, chủ đề đúng chữ `topic`). Môn, kì chưa có pool: thêm một mục `pool` (bước 1 kèm `pool: { from, matrix }`; có câu riêng thì ghi `"<mã pool>": { note, questions }` vào file, không có thì không ghi), gắn vào kì thi như đề thường. Ngân hàng ~100 câu của các phiên N: câu riêng của pool + 1–2 đề cố định trong `from`.

### Lịch mặc định đến máy đã có dữ liệu
- `data/calendar-2026-2027.js` có kì kiểm tra định kì của khối 4–12 (`gk1-l<khối>`, `ck1-l<khối>`, `gk2-l<khối>`, `ck2-l<khối>`), thi vào 10 (`vao10-2027`), thi tốt nghiệp THPT (`tn-thpt-2027`), IOE (khối 4, 6) và mốc năm học cho mọi khối 1–12.
- `seedEventsSeen` (LocalStore), `families.seed_events_seen` (bản đám mây): khóa `"<mã kì thi>:<khối>"` đã xét. Hàm thuần `Store._mergeSeedEvents(events, seen)` chạy mỗi lần mở app: kì thi mới thì chép, kì dùng chung có khối mới thì chỉ thêm khối (ngày, bài ôn bố mẹ đã sửa giữ nguyên), kì bố mẹ đã xóa không chép lại. Dữ liệu cũ chưa có `seedEventsSeen` coi như đã xét lịch khối 4, 6 ban đầu (`SEED_EVENTS_V1`); “Khôi phục lịch mặc định” (`resetEvents`) ghi đủ khóa; `import_local` gộp `seedEventsSeen` của file sao lưu. `Store._linkSeedBanks` chỉ ghi đề là đã xét khi đã gắn được. Form kì thi (`renderEventForm`) chỉ có ô của các khối đang hiện và giữ nguyên khối ẩn khi lưu (`hiddenGrades`). `grades` đã lưu có thể không tăng dần (khối mới nối vào cuối): chữ “Lớp …”, nút theo khối của kì thi xếp tăng dần (`gradesTxt`, `evGrades`; L50).
- **Thêm kì thi mới:** thêm một mục vào `data/calendar-2026-2027.js` (mã mới, không dùng lại mã đã bỏ, `tentative: true` khi chưa có lịch chính thức); máy đã có dữ liệu tự nhận ở lần mở sau, không phải sửa code. Thêm khối vào kì dùng chung: chỉ thêm số khối vào `grades`. Bỏ một kì thi: thêm mã vào `RETIRED_EVENTS` của js/store.js (bản đám mây hiện không xóa). Đổi ngày mặc định của một mốc: `SEED_DATE_FIXES` (js/store.js; chỉ đổi khi máy còn đúng ngày cũ). `node tests/kiem-tra-de.js` kiểm tra mã, khối, ngày, đề và bài ôn gắn đúng khối.
- Chi tiết: `docs/TINH-NANG.md`, mục 9.3; kiểm thử: `tests/README.md`, mục 4.4.

## Quy ước chung

Phiên nào cũng gặp, kể cả phiên làm đề không mở `js/`. Phần còn lại của “Quy ước code”, “Kho dữ liệu”, “Bản đám mây” ở file quy tắc.

- Mọi chuỗi từ người dùng hoặc dữ liệu đi vào HTML phải qua `esc()`.
- Số trong chữ của câu hỏi ngăn hàng nghìn bằng khoảng trắng (“1 200”). Khi hiện ra, chữ đi qua `nbNum()` (js/quiz.js) sau `esc()`: khoảng trắng giữa hai nhóm số thành khoảng trắng không ngắt; từ UX30 cũng giữ liền số với đơn vị, khoảng và toạ độ ngắn, “F_ms” thành `<sub>` (gán bằng `innerHTML`; trong ô flex thì bọc một `<span>`; không dùng lookbehind). Không dùng cho `aria-label`, hình; dữ liệu, `Quiz.key`, `Quiz.text` giữ nguyên; cách chấm (`fillRight`, `numVals`) coi U+00A0 như khoảng trắng thường. Chỗ mới in đề bài bọc chữ trong `.q-txt` để giữ dấu xuống dòng (L66). Hai bài ôn l4-giua-ki-1, l6-giua-ki-1 có bản `nbNum` riêng, chỉ có biểu thức nhóm số: đổi biểu thức đó thì sửa cả ba chỗ.
- Câu hỏi trắc nghiệm trong dữ liệu: đáp án đúng đứng đầu mảng. Sắp xếp: viết các ô theo thứ tự đúng; nối cột: `l[i]` nối với `r[i]`, ô thừa ở cuối `r`. App tự xáo.
- Hình trong dữ liệu chỉ là chuỗi SVG, luôn vẽ qua `Quiz.svg` (dựng lại từ danh sách thẻ, thuộc tính vẽ an toàn; bỏ script, `on…`, `href`, `style`, `url()`). Màu `fill`, `stroke` ghi bằng tên token (`ink`, `acc`, `ok-soft`…), không ghi mã màu. **Phần tô của hình chia phần** (phân số, tỉ số, phần trăm, xác suất…; cả “phần tô màu” mà câu hỏi nhắc tới) dùng `fill="acc"` `fill-opacity="0.6"`, không dùng `acc-soft` (tương phản quá thấp); không đặt chữ trong phần tô. `tests/kiem-tra-de.js` báo phần tô tương phản dưới 3:1 với phần không tô (hình có phần tô nhạt mà không phải dữ kiện ghi ở `TO_DA_XEM` kèm lí do). **Biểu đồ nhiều phần** (tròn, miền, cột nhiều dãy) tô theo bộ màu ở mục 3.2 của `docs/KE-HOACH-NOI-DUNG.md`: `sun-soft`, `acc-soft`, rồi `ok`, `moc`, `sun` với `fill-opacity="0.45"` (L70; script này báo hai màu khó phân biệt). Dạng câu mới phải làm được bằng chạm (không kéo thả bắt buộc), nút cao ≥ 44px ở 360px. Kiểm thử: `tests/README.md`, mục 4.26, 4.27.
- Quyền do RLS và quyền theo cột (grant) quyết định (khóa anon là công khai). Đổi bảng hoặc chính sách thì chạy `sh tests/supabase/run.sh`, thêm kiểm tra vào `tests/supabase/rls-test.sql`, và sửa máy chủ giả `tests/supabase/fake-backend.js` cho khớp. Không bao giờ đưa khóa service_role/secret vào code phía trình duyệt.

Khi thêm trường mới: thêm giá trị mặc định khi đọc dữ liệu cũ, vì người dùng đã có dữ liệu trên máy. Nếu đổi cấu trúc không tương thích, tăng `SCHEMA_VERSION` và viết hàm chuyển đổi trong `load()`.

## Nội dung câu hỏi
- Câu hỏi phải đúng chương trình và đúng đáp án. Với Toán, tự tính lại mọi đáp án (chạy bằng code nếu cần) trước khi thêm.
- Sách: bộ Kết nối tri thức với cuộc sống, dùng thống nhất toàn quốc từ năm học 2026–2027; số bài, tên bài theo bản đang dùng năm nay (sách điện tử năm nay, bản PDF: https://taphuan.nxbgd.vn/tap-huan?grade=all, mục “Bộ SGK thống nhất”, không dùng mục “SGK khác” (bộ khác), cách mở và link từng cuốn ở mục 4 của `docs/KE-HOACH-NOI-DUNG.md` (đoạn “Sách”, bảng “Sách và link của từng phiên”); sách chỉnh sửa năm 2026 và cách đối chiếu khi không mở được trang này: Quy định chung ở mục 7 của file đó). Không viết câu dựa vào đơn vị hành chính, số liệu cũ (63 tỉnh, cấp huyện…).
- Không chép nguyên văn đề của sách, nhà xuất bản hay đề thi có bản quyền; tự soạn câu tương tự.
- Dùng dạng câu hợp với môn (`docs/KE-HOACH-NOI-DUNG.md` mục 3), ghi mức độ `lv` cho câu mới. Trả lời bằng số: `ans` là số (tính lại bằng code), `tol` khi đáp án là số đo, ước lượng; đáp án phân số ghi `ans: "a/b"` (chuỗi, mẫu số khác 0), chấm theo giá trị (6/8, 0,75 cũng đúng với `"3/4"`); đề bắt viết phân số tối giản thì dùng câu điền (so chữ). Hỗn số gõ “1 1/2” đọc là 1,5. Câu điền có đáp án là phân số, hỗn số thì so chữ; đáp án là số: chữ gõ có dấu chấm hoặc dấu phẩy thì so theo giá trị, chỉ có chữ số thì so chữ. Sửa cách chấm câu điền thì chạy `CHI_TIET=1 node tests/so-bo-cham.js` (so với bản mặc định ghi ở đầu file), ghi các chỗ khác vào Pull Request rồi đổi bản mặc định sang commit của phiên. **Câu về số âm** (đáp án là số âm, hoặc đề có số âm như “(−25) + 17”) dùng câu trả lời bằng số (nút ± ở mọi câu) hoặc trắc nghiệm, không dùng câu điền: câu điền lộ dấu của đáp án (`tests/kiem-tra-de.js` báo lỗi). Ngân hàng tự nhập viết “Đáp số: 3/4”. Tự luận: thang chấm từng ý (điểm chia hết cho 0,25), `x` là đáp án gợi ý. Chi tiết cách chấm: `docs/TINH-NANG.md`, mục 9.23; kiểm thử ô nhập số: `tests/README.md`, mục 4.23.
- **Môn Tiếng Anh (mọi khối): 100% tiếng Anh.** Mọi chữ của đề và câu Tiếng Anh viết bằng tiếng Anh: `note`, `topic`, lời dặn và đề bài, lựa chọn, đáp án, lời giải `x`, đoạn đọc, thang tự chấm. Không dịch nghĩa hay chú thích tiếng Việt; tên riêng Việt Nam viết không dấu như sách Global Success (Viet Nam, Ha Noi). Câu tiếng Anh trong đề nhiều môn cũng vậy. Giao diện làm đề Tiếng Anh, từ màn mở đề đến hết màn kết quả, cũng bằng tiếng Anh (bảng chữ `TXT` trong js/quiz.js, xem “Quy ước code”). Lời dặn mẫu, cách viết lời giải: `docs/KE-HOACH-NOI-DUNG.md` mục 3.
- Ngày thi lấy từ nguồn chính thức. Ngày chưa công bố thì để `tentative: true`.

## Chạy và kiểm tra
```bash
python3 -m http.server 8000      # rồi mở http://localhost:8000
```
Thử bài ôn trong khung qua http (file:// chặn localStorage).

**Bắt buộc trước mỗi Pull Request:** `python3 -m http.server 8000 &` rồi `node tests/e2e.js` (cần `npm i -D playwright`, phiên bản khớp Chromium đã cài). Script luôn chạy bản lưu trên máy (trả về `js/config.js` đã xóa `supabaseUrl`, `supabaseAnonKey`) và phải in `E2E OK`; ảnh ở `tests/screenshots/` (360px sáng/tối ở `tests/screenshots/360/`).

**Đề có sẵn:** Pull Request có thêm hoặc sửa đề chạy thêm `node tests/kiem-tra-de.js` (không cần trình duyệt, in `DE OK`) và `node tests/chay-mon.js` (mọi script kiểm tra đề, 12–20 phút). Thêm dạng câu mới thì thêm kiểm tra vào `kiem-tra-de.js`.

**Bản đám mây:** khi sửa `js/store-supabase.js`, `js/app.js` (phần đám mây), `admin.html`, `supabase/`, chạy thêm `node tests/supabase/admin-test.mjs` (in `ADMIN OK`), `node tests/supabase/store-test.mjs` (in `SUPABASE STORE OK`), `node tests/supabase/cloud-e2e.js` (in `CLOUD E2E OK`, ảnh ở `tests/screenshots/cloud/`), và nếu máy có PostgreSQL thì `sh tests/supabase/run.sh` (in `RLS OK`); máy không có PostgreSQL thì ghi rõ trong Pull Request là chưa chạy `run.sh`.

**Viết bước kiểm thử mới** (`tests/e2e.js`, `tests/supabase/cloud-e2e.js`; tả bước ở `tests/README.md`, mục 4):
- Hai script chạy ở một ngày “hôm nay” cố định: hằng `TODAY` ở đầu mỗi file (21/10/2026 7:00). Mọi context đi qua hàm dùng chung (`newContext` của e2e.js, `device()` của cloud-e2e.js), hàm này cài đồng hồ giả lập của Playwright ở `TODAY` cộng thời gian đã chạy; máy chủ giả, Edge Function chạy cùng giờ (`be.clock`). Chữ mong đợi theo kì thi gần nhất ghi theo `TODAY`.
- Bước mới không gọi `browser.newContext` (trang ghép ảnh dùng `browser.newPage` thì được); so giờ ở node thì so với giờ trong trang (`nowIn`), không với `Date.now()` của node.
- Bước cần ngày khác thì tự cài đồng hồ trong bước (`page.clock.install`, `setSystemTime`), ở giờ sau `TODAY` để dữ liệu các bước trước không nằm ở “tương lai”. Tua giờ khi trang đang chạy cũng dùng `setSystemTime` rồi chờ trang tự cập nhật, không dùng `clock.fastForward`, `runFor`, `pauseAt` (có lúc kéo giờ lùi). Đồng hồ của trang còn chạy thì chờ chữ đổi (`waitForFunction`), không chờ cố định.
- Màn mới kiểm tra ở 360px sáng và tối bằng `audit` (chữ đè, chữ tràn khỏi ô, chữ đè ô nhập, hình; id trùng), bản giống nhau ở hai script; thẻ nền, ô nhập, khung `overflow` mới đo viền bằng `quetVien`, màn có thanh dính đo chỗ dừng bị che bằng `quetChe` (tests/do-vien.js); ảnh ghép `<tên>.jpg`, ảnh đưa vào tài liệu chép sang `docs/hinh-<phiên>/`.
- Câu điền chữ cái của bài ôn IOE gõ bằng `fillLetters`, không `fill` từng ô. Đi hết đề bằng “Bỏ qua” hay làm như thi thì qua màn “Xem lại bài làm” bằng `endRecap(pg)` (đề ngân hàng), `endRecapMod(fr)` (bài ôn trong khung). Chữ trên nút đề thì bỏ dấu ✓ đầu chữ.
- Thử như chạy vào ngày khác: `FAKE_NOW=2026-11-14T10:00:00Z node tests/chay-theo-ngay.js tests/e2e.js` (cloud-e2e.js cũng vậy), phải in OK; script bọc không nhận ra đồng hồ của Playwright thì sửa `PW_CLOCK` trong file đó.

Thử tay, chạy tay thêm (390px, sáng và tối): cuối mục 4.1 của `tests/README.md`.

## Triển khai
GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root. File `.nojekyll` đã có.

## Việc tiếp theo

**Trạng thái, thứ tự các phiên và lời giao việc chỉ ghi ở một chỗ: `docs/KE-HOACH-PHAT-TRIEN-ONUP.md`** (đầu file: trạng thái và quy ước; mục 1: bảng “Tiến độ” từng khối, từng mốc và bảng các PR đã xong; mục 2: việc của chủ app; mục 3: thứ tự các phiên chưa làm; mục 4: lời giao việc; mục 5: nhật ký chạy thử). Tài liệu khác (file này, README.md, các file trong `docs/`) chỉ trỏ sang đó, không ghi lại “đã làm / chưa làm”. Làm xong một phiên thì cập nhật file đó (và phần mô tả code trong file này nếu có thay đổi). Lời giao việc chỉ giữ cho các phiên chưa làm: phiên làm đề và kĩ thuật cho đề ở `docs/KE-HOACH-NOI-DUNG.md` mục 7, phiên sửa lỗi ở `docs/SUA-LOI-CHAY-THU.md` mục 3, các phiên khác ở mục 4 của `docs/KE-HOACH-PHAT-TRIEN-ONUP.md`. Làm xong một phiên thì xóa lời giao việc của nó (phiên UX: sau lượt kiểm thử thiết kế).

**Phiên làm đề** (Quy định chung của các phiên N ở mục 7 của `docs/KE-HOACH-NOI-DUNG.md`; cách làm và công cụ ở `tests/README.md`): soát đề nháp bằng `node tests/soat-nhap.js <nháp> --mon tests/<script môn>.js` đến khi hết Lỗi rồi mới ghép.

**Quyết định của chủ app (18/10/2026; mốc dùng thử và bán đổi ngày 21/10/2026), áp dụng cho mọi phiên:**
- **Chưa làm bản trả phí.** Mốc chủ app chốt 21/10/2026: đủ đề lớp 4–12 và rà xong trong tháng 2/2027; từ đầu tháng 3/2027 mời khách tiềm năng dùng thử miễn phí đến hết các kì thi của năm học 2026–2027; mở bán chính thức từ tháng 6/2027 nếu không vướng thủ tục hành chính. Đến lúc bán gói Miễn phí giữ như hiện nay: 5 hồ sơ con, mọi đề; bảng `plans` không đổi; `Store.can()` chỉ giới hạn `"addChild"`. Hạn mức gói Miễn phí và gói Gia đình lúc bán sẽ chốt sau (chủ app điền vào lời giao việc Phiên G1). Các phiên chuẩn bị làm đúng mốc ở mục 3 của `docs/KE-HOACH-PHAT-TRIEN-ONUP.md` (G0, B1 trước khi mở dùng thử; B2, B4, G1 trước khi bán), không làm sớm hơn. Hướng đi: `docs/THIET-KE-TAI-KHOAN.md` mục 9, `docs/KE-HOACH-NOI-DUNG.md` mục 4, 5.
- **Không ghi giá bán, chi phí hay so sánh đối thủ vào repo** (repo công khai). Ví dụ SQL về gói dùng số giữ chỗ.
- **Supabase giữ gói Free** đến khi bắt đầu thu tiền (lên Pro trước ngày mở bán). Trước đó chủ app xuất CSV các bảng hằng tuần và mở app ít nhất mỗi tuần một lần (`docs/HUONG-DAN-SUPABASE.md`, mục “Gói và đề trả phí”).
- **Báo câu sai bằng nút trong app** (Phiên R1). GitHub Issues chỉ còn cho chủ app; không hướng dẫn phụ huynh, học sinh dùng GitHub trên giao diện hay trong tài liệu dành cho họ.
- **Trang công khai https://dunglnh.github.io/OnUp/ chỉ dành cho gia đình được mời:** không tự đăng ký; chủ app tạo tài khoản ở `admin.html`, kể cả cho gia đình dùng thử từ tháng 3/2027. Màn đăng nhập có thẻ “Chưa có tài khoản?” kèm cách liên hệ (đọc `signupText`, `signupUrl` từ `js/config.js`). Không làm đăng nhập email, mã mời, mã gia đình (`docs/THIET-KE-TAI-KHOAN.md` mục 1, 2).
- **Lượt tự chạy làm đề tự gộp Pull Request của mình** (12/11/2026): lượt tự chạy theo lịch được dùng `merge_pull_request` gộp vào `main` Pull Request do lượt tự chạy mở (nhánh `claude/tu-chay-…`), dù chưa có ai xem lại hay duyệt (approve), khi đủ các điều kiện ở bước 6 của lời giao việc lịch tự chạy: không phải bản nháp; chỉ đổi `data/banks/`, `data/calendar-2026-2027.js`, `tests/`, `docs/`, `CLAUDE.md`, `README.md`; không có việc chủ app phải làm trước hay sau khi Merge; kiểm thử ở “Xong khi” in OK sau khi gộp `main` mới nhất; GitHub ghi `mergeable_state: clean`; chủ app chưa bình luận hay review. Phiên mở tay, phiên sửa `js/`, `css/`, `modules/`, phiên rà soát vẫn do chủ app Merge.
