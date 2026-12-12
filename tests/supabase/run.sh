#!/bin/sh
# Chạy supabase/schema.sql, nạp đề từ supabase/banks-to-sql.js và kiểm thử RLS trên một PostgreSQL tạm
# (cần PostgreSQL 15+ và Node đã cài trong máy).
# Dùng: sh tests/supabase/run.sh
set -e
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$HERE/../.." && pwd)
BIN=${PG_BIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}
TMP=$(mktemp -d); chmod 777 "$TMP"
AS=""; [ "$(id -u)" = 0 ] && AS="runuser -u postgres --"
cleanup() { $AS "$BIN/pg_ctl" -D "$TMP/db" stop -m immediate >/dev/null 2>&1 || true; rm -rf "$TMP"; }
trap cleanup EXIT
# CSDL mã hoá UTF8 như Supabase để char_length đếm kí tự (không ghi thì máy locale C, POSIX ra SQL_ASCII, đếm byte: L49); locale C có ở mọi máy
$AS "$BIN/initdb" -D "$TMP/db" -U postgres --auth=trust -E UTF8 --locale=C >/dev/null
$AS "$BIN/pg_ctl" -D "$TMP/db" -o "-k $TMP -c listen_addresses=''" -l "$TMP/log" start -w >/dev/null
PSQL="$AS $BIN/psql -h $TMP -U postgres -d postgres -v ON_ERROR_STOP=1 -q -t -A -o /dev/null"
$PSQL < "$HERE/auth-stub.sql"
$PSQL < "$ROOT/supabase/schema.sql"
echo "schema.sql: OK"
$PSQL < "$ROOT/supabase/cap-nhat-k2.sql"   # file cập nhật cho project cũ: chạy trên bản mới cũng không lỗi, không đổi gì
echo "cap-nhat-k2.sql: OK"
$PSQL < "$ROOT/supabase/cap-nhat-r1.sql"
$PSQL < "$ROOT/supabase/cap-nhat-r1.sql"   # chạy lại lần hai cũng không lỗi
echo "cap-nhat-r1.sql: OK"
$PSQL < "$ROOT/supabase/cap-nhat-lich.sql"
$PSQL < "$ROOT/supabase/cap-nhat-lich.sql"   # chạy lại lần hai cũng không lỗi
echo "cap-nhat-lich.sql: OK"
$PSQL < "$ROOT/supabase/cap-nhat-ux20.sql"
$PSQL < "$ROOT/supabase/cap-nhat-ux20.sql"   # chạy lại lần hai cũng không lỗi
echo "cap-nhat-ux20.sql: OK"
$PSQL < "$ROOT/supabase/cap-nhat-ux28.sql"
$PSQL < "$ROOT/supabase/cap-nhat-ux28.sql"   # chạy lại lần hai cũng không lỗi
echo "cap-nhat-ux28.sql: OK"
node "$ROOT/supabase/banks-to-sql.js" > "$TMP/paid-banks.sql"
$PSQL < "$TMP/paid-banks.sql"
$PSQL < "$TMP/paid-banks.sql"   # chạy lại lần hai không lỗi, không trùng
echo "banks-to-sql.js: OK"
# Số đề cố định trong danh mục data/banks/index.js (đề ngẫu nhiên có pool không lưu lên máy chủ), đếm thẳng từ file
# (không qua banks-to-sql.js): rls-test.sql so với số này.
BANKS=$(node -e 'const c={window:{}};require("vm").runInNewContext(require("fs").readFileSync(process.argv[1],"utf8"),c);console.log(c.window.ONTAP_SEED_BANKS.filter((b)=>!b.pool).length)' "$ROOT/data/banks/index.js")
if $PSQL -v banks="$BANKS" < "$HERE/rls-test.sql" > "$TMP/out" 2>&1; then OK=1; else OK=0; fi
sed "s/^psql:[^ ]* NOTICE:  //" "$TMP/out"
[ $OK = 1 ] || { echo "RLS FAILED"; exit 1; }
echo "RLS OK: $(grep -c "ok  " "$TMP/out") kiểm tra"
