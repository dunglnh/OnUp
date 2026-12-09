-- Cập nhật máy chủ cho Phiên UX20 (môn học của con khối 10–12). Project đã cài supabase/schema.sql trước phiên này thì chạy file này
-- MỘT LẦN: Supabase → SQL Editor → dán toàn bộ file → Run. Chạy lại cũng không sao. Project cài mới từ schema.sql bản này thì không cần.
--  profiles.subjects (text[]): môn lựa chọn con đã chọn; profiles.tn_subjects (text[]): môn thi tốt nghiệp tự chọn (lớp 12).
--  Như subjects, tnSubjects của học sinh trong js/store.js. Hồ sơ đang có nhận giá trị trống '{}' (chưa chọn môn: app hiện đủ các môn).
--  Phụ huynh thêm, sửa được hai cột (grant theo cột như các cột đang có của profiles). Chưa chạy file này thì app không cho chọn môn,
--  con khối 10–12 thấy đủ các môn như trước.
alter table profiles add column if not exists subjects text[] not null default '{}';
alter table profiles add column if not exists tn_subjects text[] not null default '{}';
alter table profiles drop constraint if exists profiles_subjects_check;
alter table profiles add constraint profiles_subjects_check
  check (cardinality(subjects) <= 10 and array_position(subjects, null) is null and char_length(array_to_string(subjects, '')) <= 400);
alter table profiles drop constraint if exists profiles_tn_subjects_check;
alter table profiles add constraint profiles_tn_subjects_check
  check (cardinality(tn_subjects) <= 10 and array_position(tn_subjects, null) is null and char_length(array_to_string(tn_subjects, '')) <= 400);
grant insert (subjects, tn_subjects), update (subjects, tn_subjects) on profiles to authenticated;
