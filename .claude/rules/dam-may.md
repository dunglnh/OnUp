---
paths:
  - "supabase/**"
  - "js/store*.js"
  - "js/config.js"
  - "admin.html"
  - "tests/supabase/**"
---

# Quy tắc kho dữ liệu, bản đám mây

Tách từ CLAUDE.md (Phiên D2). Quyền RLS, khóa bí mật, thêm trường mới vào dữ liệu ở “Quy ước chung” của CLAUDE.md.

### Biết bài đã gửi chưa (bản đám mây)
- `Store.pendingResults(userId?)`, `Store.sendPending()` (cả hai kho; LocalStore trả 0 và `Promise.resolve()`); `sendPending()` không bao giờ lỗi; hộp gửi của gia đình khác trên cùng máy không tính. `sendOutbox` chỉ gọi `changed()` khi số bài chưa gửi đổi. Phiên đăng nhập hết thì app không hiện toast riêng (giữ lời nhắc “Bố mẹ đăng nhập lại…” của kho); máy chủ từ chối vì gửi quá nhiều thì vẫn báo.
- Màn kết quả có chỗ trống `#qzSaved`; `whenSent` chờ tối đa `SEND_WAIT` = 4 giây rồi `savedLine` ghi “Đã lưu và gửi cho bố mẹ.” hoặc “Đã lưu trên máy này. Sẽ gửi cho bố mẹ khi có mạng.” (chỉ khi chỗ đó còn trên trang). Dòng “N bài chưa gửi” (`unsentBar`, `#unsent`, nút `#sendNow`) ở trang chính của con và mục Các con.
- Chi tiết: `docs/TINH-NANG.md`, mục 9.13; kiểm thử: `tests/README.md`, mục 4.40.

### Kho dữ liệu
`Store` (js/store.js) là ranh giới duy nhất với dữ liệu. Cấu trúc:
- `users`: `{id, role, name, avatar, salt, pinHash, pinLen, grade?, className?, parentIds?, subjects?, tnSubjects?}` — quan hệ phụ huynh–con lưu ở `parentIds` của học sinh. `avatar`: một emoji hoặc mã hình vẽ riêng (xem “Hình đại diện”). `pinLen`: độ dài PIN (4–6); dữ liệu cũ đọc vào là 0, đăng nhập đúng thì ghi lại. `subjects`, `tnSubjects` (UX20): mảng tên môn, dữ liệu cũ đọc vào là `[]`; `Store.subjectsReady()` (cả hai kho).
- `events`: kì thi, xem chú thích đầu `data/calendar-2026-2027.js`. **Không đổi `id`** của kì thi đã có.
- `banks`: ngân hàng do quản trị viên nhập (giữ cả văn bản gốc ở `src` để sửa lại; `passages` khi có đoạn đọc dùng chung). `Store.banks(khối?)`, `Store.bank(id)` trả bản chép của đề có sẵn và đề tự nhập (`_bankList`, `_bankOf`, chung hai kho); đề chỉ góp câu (`topicOnly`, K8) chỉ có khi gọi `Store.banks(khối, true)`.
- `results`: `{userId, source:"module"|"bank", refId, subject, label, mode, r, t, s, at, wrongTopics?}`. `r` lẻ đến 0,01 (hiển thị bằng `nf()`: 8,75/13); đề tính điểm: `r` là điểm phần chấm tự động, `t` = 10. `mode: "self"`: điểm tự chấm phần tự luận, lưu thành kết quả riêng; `"part"`: lượt ôn luyện dừng giữa chừng (`isPart`); điểm trung bình, độ sẵn sàng lọc bằng `graded()`; số bài, ngày ôn, số phút lọc bằng `counted()` (UX29: thêm kết quả tự chấm của đề chỉ có tự luận, `essayOnly`).
- `settings`: `{schoolName, schoolYear, createdAt, lastBackupAt}` (`lastBackupAt`: lần sao lưu gần nhất, dữ liệu cũ là `null`; `backupNow`, nhắc sao lưu `backupDue`).
- `seedBanksSeen`: mã các ngân hàng có sẵn máy này đã xét (`linkSeedBanks`; bộ quản trị viên đã bỏ gắn thì không gắn lại). `seedEventsSeen`: xem “Lịch mặc định đến máy đã có dữ liệu”.

Khối lớp: `data/grades.js` là chỗ duy nhất (`gradeList()` trong js/app.js; `shownGrades()`: khối đang bật + khối đang có học sinh, kì thi của khối khác không hiện ở đâu). Hồ sơ học sinh mới chỉ chọn được khối `active` (sửa hồ sơ thì giữ được khối đang có). Thêm lớp mới: thêm nội dung, qua phiên rà soát, rồi đổi `active` thành `true`, thêm khối vào hằng `ON` ở đầu `tests/e2e.js` và `tests/supabase/cloud-e2e.js`, sửa câu báo lỗi khối trong `tests/supabase/store-test.mjs`.

`Store.can(feature)` (cả hai kho): chỗ duy nhất hỏi quyền theo gói (`"addChild"`, `"bank:<mã>"`…). Bản lưu trên máy luôn trả `true`; bản đám mây hôm nay chỉ giới hạn `"addChild"` theo `max_children` của gói. Sau này bật gói trả phí chỉ sửa hàm này và bảng `plans`.

Mã PIN ở chế độ cục bộ chỉ để phân biệt người trong nhà/lớp, **không phải bảo mật thật**. Đừng mô tả nó là an toàn trên giao diện. Chi tiết: `docs/TINH-NANG.md`, mục 9.20.

### Bản đám mây (SupabaseStore)
Bật khi `js/config.js` có `supabaseUrl` + `supabaseAnonKey`; khi đó `window.Store` là SupabaseStore (`Store.cloud === true`), LocalStore còn ở `window.LocalStore` để đọc dữ liệu cũ khi chuyển lên. Hướng dẫn cài: `docs/HUONG-DAN-SUPABASE.md`. Thiết kế: `docs/THIET-KE-TAI-KHOAN.md`.

Máy chủ (`supabase/schema.sql`, Edge Function `admin`):
- Một tài khoản = một gia đình (`families`), do phụ huynh giữ; đăng nhập bằng tên đăng nhập + mật khẩu (Supabase Auth lưu dạng email nội bộ `<tên>@users.onup.invalid`, không gửi thư). Con là hồ sơ (`profiles`, khối 1–12) trong tài khoản, dùng phiên của bố mẹ; `pin_hash` chỉ là khóa trên giao diện, app tự băm.
- Chủ app: người dùng trong `app_owners`. Mọi thao tác quản lý tài khoản đi qua Edge Function `admin` (khóa bí mật, tự kiểm tra owner, ghi `admin_log`; đổi gói ghi thêm `plan_log`). Chủ app đọc `families`, `admin_notes`, nhật ký; không đọc hồ sơ con, kết quả.
- Phụ huynh: đọc/ghi hồ sơ con, kết quả, lịch thi, ngân hàng tự nhập của gia đình mình; chỉ sửa `display_name, school_year, seed_banks_seen, seed_events_seen` của `families`. RPC: `touch()`, `password_changed()`, `import_local(data)`, `plan_active(family_id)`. Tài khoản `status = 'locked'`: chỉ đọc được dòng `families` của mình, Edge Function còn cấm đăng nhập.
- Gói: bảng `plans` (`max_children`, `all_banks`); hôm nay `free` = 5 hồ sơ, mọi đề. Gói trả phí còn hạn khi `plan <> 'free'` và `plan_until >= hôm nay` (giờ Việt Nam); hết hạn thì về hạn mức `free`, hồ sơ vượt hạn mức có `locked = true` (không ghi kết quả mới). Trigger chặn thêm hồ sơ quá hạn mức. `paid_banks` chưa dùng: app vẫn đọc đề từ `data/banks/`.
- Đổi bảng của project đang chạy thì thêm file `supabase/cap-nhat-<phiên>.sql` chạy lại được (như các file ở danh sách Kiến trúc), sửa cả `schema.sql`; chủ app chạy, chưa chạy thì app vẫn phải chạy (từng file, cách app nhận ra file chưa chạy: `docs/TINH-NANG.md`, mục 9.21); `tests/supabase/run.sh` chạy file cập nhật sau `schema.sql`, mỗi file hai lần.
- **Grant khi thêm bảng, cột, hàm.** Từ 30/10/2026 Supabase không tự cấp quyền select, insert, update, delete cho `anon`, `authenticated`, `service_role` trên bảng mới trong `public`; thiếu grant thì Data API báo lỗi `42501`. Bảng mới viết ở `schema.sql` và ở file `supabase/cap-nhat-<phiên>.sql`, theo mẫu `cap-nhat-r1.sql`, đủ các bước trong cùng một file: `alter table … enable row level security`; `revoke all on … from public, anon, authenticated`; grant cho `authenticated` đúng phần app cần (theo cột nếu app chỉ ghi vài cột); `grant all on … to service_role` (dòng grant ở cuối `schema.sql` không phủ bảng thêm sau); rồi chính sách RLS. Khóa tự tăng dùng `generated always as identity` như `plan_log`, không dùng `serial`. View cũng phải grant. Hàm RPC mới: `revoke execute … from public, anon, authenticated`, rồi grant cho `authenticated` (hàm app gọi) và `service_role`. Thêm cột mà app ghi vào bảng grant theo cột (`families`, `profiles`, `results`, `question_reports`) thì thêm cột đó vào lệnh grant. Quên grant cho `service_role` thì chỉ `run.sh` bắt được (máy chủ giả bỏ qua grant). Lí do từng bước: `docs/TINH-NANG.md`, mục 9.21.
- Tối đa 2000 kết quả mỗi hồ sơ và 60 kết quả mỗi 10 phút; 500 kì thi, 100 ngân hàng tự nhập mỗi tài khoản (trigger).

Phía trình duyệt (`js/store-supabase.js`, phần đám mây của `js/app.js`):
- Giao diện giống hệt LocalStore: hàm đọc đồng bộ (đọc từ bộ nhớ đệm tải lúc đăng nhập), `createUser`/`updateUser`/`checkPin` async; hàm ghi cập nhật bộ nhớ đệm ngay rồi đẩy lên máy chủ theo hàng đợi, lỗi thì gọi `Store.onError` và tải lại dữ liệu thật. **Thêm hàm mới vào Store thì thêm ở cả hai kho**; `tests/supabase/store-test.mjs` so danh sách hàm.
- Hàm chỉ có ở bản đám mây: `init, refresh, flush, authState ("signed-out"|"change-password"|"locked"|"no-family"|"ready"), signIn(tên, mật khẩu, ghi nhớ), signOut, checkPassword(mật khẩu, chỗ đặt ô CAPTCHA?), changePassword(mới, hiện tại?), parentUnlocked, quickCodeLen, setQuickCode(mã | null), checkQuickCode(mã), rememberLogin, username, plan ({id, name, maxChildren, until}), localData, migrate, migratedAt`.
- Người dùng ảo `Phụ huynh` (mã `phu-huynh`, vai trò `admin` của app; tên là tên vai, khu “Khu phụ huynh”: xem “Tên vai”) và mỗi hồ sơ con là một học sinh (`parentIds: ["phu-huynh"]`, thêm `hasPin`, `locked`). Luồng (`route()`): chưa đăng nhập → `renderCloudLogin`; mật khẩu tạm → `renderNewPassword`; bị khóa, không có gia đình → `renderCloudBlocked`; chưa chọn ai → “Ai đang học?” (`renderLogin`). Phụ huynh nhập lại mật khẩu (`checkPassword`, sai cũng tính vào `PinLock`) hoặc mã mở nhanh, vừa nhập trong 5 phút thì không hỏi lại (`parentUnlocked`; `setSession` của Phụ huynh cũng kiểm tra). Chỉ Phụ huynh đăng xuất được. Bản đám mây chỉ thêm, sửa, xóa hồ sơ con; tài khoản của bố mẹ do chủ app quản lý.
- Lưu trên máy: sessionStorage `ontap_cloud_who` (hồ sơ đang dùng), localStorage `ontap_cloud_last` (hồ sơ con chọn gần nhất), `ontap_cloud_quick` (mã mở nhanh), `ontap_cloud_outbox` (hộp gửi kết quả, chỉ xóa khi máy chủ đã nhận; gửi kết quả của mọi hồ sơ con của tài khoản đang đăng nhập, để lại kết quả của tài khoản khác); phiên Supabase `ontap_sb_auth` (sessionStorage, “Ghi nhớ” thì localStorage). PIN hồ sơ con băm trên máy như `hashPin`, `pin_hash = "<muối>$<mã băm>"`, muối bắt đầu bằng `<độ dài>.`;
- Tài khoản mới chưa có kì thi: lần mở đầu app chép lịch mặc định lên máy chủ. Đề có sẵn không lưu lên máy chủ; `seed_banks_seen`, `seed_events_seen` của family làm việc như `seedBanksSeen`, `seedEventsSeen`. CAPTCHA (Cloudflare Turnstile) tùy chọn: `turnstileSiteKey` trong `js/config.js`, không có khóa thì không tải script của Cloudflare.

Trang admin (`admin.html`): một file tự chứa, không nằm trong `FILES` của `sw.js`; `js/config.js` để trống thì không tải gì từ mạng; phiên ở sessionStorage `onup_admin_auth`. Mật khẩu tạm gợi ý cùng bảng chữ với `tempPassword` của Edge Function; `LIB` (supabase-js, mã SRI) chép từ `js/store-supabase.js`: đổi thì sửa cả hai (`cloud-e2e.js` so `LIB`). Chi tiết: `docs/TINH-NANG.md`, mục 9.21.
