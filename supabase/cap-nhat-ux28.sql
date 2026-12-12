-- Cập nhật máy chủ cho Phiên UX28 (báo câu sai có người nhận, có hồi âm). Project đã cài supabase/schema.sql trước phiên này thì chạy
-- file này MỘT LẦN, sau supabase/cap-nhat-r1.sql (bảng question_reports): Supabase → SQL Editor → dán toàn bộ file → Run. Chạy lại cũng
-- không sao. Project cài mới từ schema.sql bản này thì không cần.
--  question_reports.fixed_pr (số nguyên, trống hoặc > 0): số Pull Request đã sửa câu, chủ app ghi ở trang admin khi bấm "Đã sửa…".
--  question_reports.status_at: lúc trạng thái đổi lần gần nhất; trigger ghi khi status đổi, không ai ghi tay. Câu đã xử lí trước khi
--  chạy file này có status_at trống: gia đình thấy "Đã sửa" không kèm ngày, con không được báo.
--  Chủ app đổi được status, fixed_pr (grant theo cột; chính sách qr_update vẫn chỉ cho chủ app); gia đình đọc được hai cột của câu nhà
--  mình, không ghi được. Chưa chạy file này thì app vẫn chạy: không có ngày "Đã sửa", con không được báo khi câu đã sửa, trang admin
--  không có ô số Pull Request.
do $$ begin
  if to_regclass('public.question_reports') is null then
    raise exception 'Chưa có bảng question_reports: chạy supabase/cap-nhat-r1.sql trước, rồi chạy lại file này.';
  end if;
end $$;
alter table question_reports add column if not exists fixed_pr integer;
alter table question_reports add column if not exists status_at timestamptz;
alter table question_reports drop constraint if exists question_reports_fixed_pr_check;
alter table question_reports add constraint question_reports_fixed_pr_check check (fixed_pr is null or fixed_pr > 0);

-- Như question_reports_before_update trong schema.sql: status_at chỉ trigger ghi; fixed_pr chỉ giữ khi status = 'fixed'.
create or replace function question_reports_before_update() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.status_at := case when new.status is distinct from old.status then now() else old.status_at end;
  if new.status <> 'fixed' then new.fixed_pr := null; end if;
  return new;
end $$;
drop trigger if exists question_reports_before_update on question_reports;
create trigger question_reports_before_update before update on question_reports for each row execute function question_reports_before_update();
revoke execute on function question_reports_before_update() from public, anon, authenticated;
grant execute on function question_reports_before_update() to service_role;

grant update (status, fixed_pr) on question_reports to authenticated;
