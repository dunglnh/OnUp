/* Kiểm tra bộ đọc đề dán từ Word (Quiz.parse, js/quiz.js; Phiên K7, X101). Không cần trình duyệt.
   node tests/nhap-word.js [--chi-tiet] [<phần tên mẫu>]   → dòng cuối NHAP OK; có tên thì chỉ chạy các mẫu có chữ đó, --chi-tiet in cả kết quả đọc được.
   Script kiểm tra:
   1. MAU: đề mẫu tự soạn theo các cách gõ hay gặp trong Word. Mỗi mẫu ghi đủ câu, dạng, đáp án, lời giải, mức độ mong đợi, số dòng bỏ qua, câu
      app phải hỏi đáp án. Cách ghi câu mong đợi ở hàm gon ngay dưới.
   2. Mẫu nhập đề của app (tests/nhap-word-cu.json: BANK_SAMPLE của js/app.js, chữ nhập đề của tests/e2e.js, tests/supabase/cloud-e2e.js,
      tests/kiem-tra-de.js, cả khi đầu câu có “Câu 1.”): questions, passages, errors, issues giống hệt bản trước Phiên K7 (main 10eedd6).
   3. Câu chưa có đáp án (asks): chèn dòng “Đáp án: …” bằng Quiz.putAnswer như khi chạm ở ô xem trước thì đúng câu đó có đáp án, các câu khác giữ nguyên.
   4. Vòng đi về: lấy câu có sẵn trong data/banks/, viết lại thành đề kiểu Word theo nhiều cách trình bày, đọc lại phải ra đúng câu, đúng đáp án.
   5. Đề 200 câu đọc dưới 300 ms. */
"use strict";
const fs = require("fs"), path = require("path");
const { napDe, napQuiz } = require("./nap-de.js");
const Quiz = napQuiz(), thamSo = process.argv.slice(2), CHI_TIET = thamSo.includes("--chi-tiet"), LOC = thamSo.filter((x) => !x.startsWith("--"));
let loi = 0, soMau = 0;
const err = (ten, m) => { loi++; console.log(`LỖI  ${ten}: ${m}`); };
const J = (x) => JSON.stringify(x);

/* gon(res): kết quả của Quiz.parse → danh sách câu theo thứ tự trong văn bản, mỗi câu một chuỗi:
     "mc | đề bài | A | *B | C | D"           lựa chọn theo thứ tự của đề gốc (res.orders), * trước đáp án đúng
     "tf4 | đề bài | ý Đ | ý S | ý Đ | ý S"
     "num | đề bài | 40 cm²" · "fill | đề bài có ___ | đáp án 1 / đáp án 2" · "tf | câu | Đ" · "essay | đề bài | 1,5đ"
     "match | đề bài | trái → phải …" · "order | đề bài | ô 1 > ô 2 …"
     "?mc | đề bài | A | B | C | D" · "?tf4 | đề bài | ý | ý | ý | ý" · "?text | đề bài"   câu chưa có đáp án (res.asks)
     "! lời báo"                               câu bị bỏ hẳn vì lỗi khác
   Sau đó, nếu có: " # lời giải", " @2" (mức độ), " ~d1" (mã đoạn đọc). Xuống dòng trong chữ ghi là "⏎". */
const N = (x) => (typeof x === "number" ? Quiz.fmtN(x) : String(x));
function gon(res) {
  const total = res.questions.length + new Set(res.issues.filter((x) => x.n && x.dropped).map((x) => x.n)).size, ra = [];
  let qi = 0;
  const duoi = (q) => (q.x ? " # " + q.x : "") + (q.lv ? " @" + q.lv : "") + (q.p ? " ~" + q.p : "");
  for (let n = 1; n <= total; n++) {
    const a = (res.asks || []).find((x) => x.n === n), d = res.issues.find((x) => x.n === n && x.dropped);
    if (a) { ra.push([`?${a.type}`, a.q.q].concat(a.q.o || []).join(" | ") + duoi(a.q)); continue; }
    if (d) { ra.push("! " + d.msg); continue; }
    const q = res.questions[qi], od = (res.orders || [])[qi++];
    ra.push((q.type === "mc" ? ["mc", q.q].concat((od || q.o.map((_, i) => i)).map((i) => (i ? "" : "*") + q.o[i]))
      : q.type === "tf4" ? ["tf4", q.q].concat(q.o.map((o, i) => o + (q.a[i] ? " Đ" : " S")))
      : q.type === "tf" ? ["tf", q.q, q.a ? "Đ" : "S"]
      : q.type === "num" ? ["num", q.q, N(q.ans) + (q.tol ? " ± " + N(q.tol) : "") + (q.unit ? " " + q.unit : "")]
      : q.type === "fill" ? ["fill", q.q, q.ans.join(" / ")]
      : q.type === "essay" ? ["essay", q.q, q.rubric.map((r) => N(r.p) + "đ").join("+")]
      : q.type === "match" ? ["match", q.q, q.l.map((l, i) => l + " → " + q.r[i]).join(", ")]
      : ["order", q.q, q.o.join(" > ")]).join(" | ") + duoi(q));
  }
  return ra.map((s) => s.replace(/\n/g, "⏎"));
}

/* ---------- 1. đề mẫu ----------
   [tên, chữ dán vào, câu mong đợi, { boQua: số dòng bỏ qua (mặc định 0) hoặc các dòng đó, doan: các đoạn đọc "tên | chữ", loi: lời báo của câu vẫn
   lưu được }] */
const MAU = [];
const mau = (ten, src, cau, them) => MAU.push([ten, src, cau, them || {}]);

mau("Câu 1., Câu 2:, A–D mỗi dòng, Đáp án: B", `Câu 1. Số nào lớn nhất trong các số sau?
A. 12
B. 15
C. 9
D. 7
Đáp án: B
Câu 2: Số liền sau của 99 là số nào?
A. 98
B. 90
C. 100
D. 101
Đáp án: C`, ["mc | Số nào lớn nhất trong các số sau? | 12 | *15 | 9 | 7", "mc | Số liền sau của 99 là số nào? | 98 | 90 | *100 | 101"]);

mau("PHẦN I, A–D trên một dòng, bảng đáp án một dòng", `PHẦN I. TRẮC NGHIỆM (3 điểm)
Câu 1. 25 × 4 bằng bao nhiêu?
A. 90\tB. 100\tC. 110\tD. 120
Câu 2. Hình vuông có mấy góc vuông?
A. 1     B. 2     C. 4     D. 3
Câu 3. Số nào chia hết cho 5?
A. 12 B. 25 C. 31 D. 44
BẢNG ĐÁP ÁN 1B 2C 3B`, ["mc | 25 × 4 bằng bao nhiêu? | 90 | *100 | 110 | 120", "mc | Hình vuông có mấy góc vuông? | 1 | 2 | *4 | 3", "mc | Số nào chia hết cho 5? | 12 | *25 | 31 | 44"], { boQua: 1 });

mau("bảng đáp án ở dòng riêng, 1.B 2.C, có dấu phẩy, dấu gạch", `Câu 1. 25 × 4 bằng bao nhiêu?
A. 90\tB. 100\tC. 110\tD. 120
Câu 2. Hình vuông có mấy góc vuông?
A. 1     B. 2
C. 4     D. 3
Câu 3. Số nào chia hết cho 5?
A. 12 B. 25 C. 31 D. 44

ĐÁP ÁN
1.B, 2.C
3-B`, ["mc | 25 × 4 bằng bao nhiêu? | 90 | *100 | 110 | 120", "mc | Hình vuông có mấy góc vuông? | 1 | 2 | *4 | 3", "mc | Số nào chia hết cho 5? | 12 | *25 | 31 | 44"]);

mau("bảng hai hàng dán từ bảng Word", `Câu 1. Một thế kỉ bằng bao nhiêu năm?
A. 10
B. 50
C. 60
D. 100
Câu 2. 1 giờ bằng bao nhiêu phút?
A. 60
B. 24
C. 100
D. 30
Câu\t1\t2
Đáp án\tD\tA`, ["mc | Một thế kỉ bằng bao nhiêu năm? | 10 | 50 | 60 | *100", "mc | 1 giờ bằng bao nhiêu phút? | *60 | 24 | 100 | 30"]);

mau("a) b) c) d) một dòng, Lời giải: … Chọn C", `Câu 1: Một ngày có bao nhiêu giờ?
a) 12 giờ   b) 20 giờ   c) 24 giờ   d) 60 giờ
Lời giải: Ban ngày 12 giờ, ban đêm 12 giờ, 12 + 12 = 24. Chọn C`, ["mc | Một ngày có bao nhiêu giờ? | 12 giờ | 20 giờ | *24 giờ | 60 giờ # Ban ngày 12 giờ, ban đêm 12 giờ, 12 + 12 = 24."]);

mau("không có chữ Câu, Key: B", `1. My sister ___ to school every day.
A. go
B. goes
C. going
D. gone
Key: B
2. They ___ football at the moment.
A. are playing
B. plays
C. play
D. played
Key: A`, ["mc | My sister ___ to school every day. | go | *goes | going | gone", "mc | They ___ football at the moment. | *are playing | plays | play | played"]);

mau("bốn ý a–d, Đáp án: Đ S Đ S", `Câu 1. Cho hình vuông cạnh 4 cm.
a) Chu vi là 16 cm.
b) Diện tích là 8 cm².
c) Hình có 4 góc vuông.
d) Hai đường chéo dài 4 cm.
Đáp án: Đ S Đ S`, ["tf4 | Cho hình vuông cạnh 4 cm. | Chu vi là 16 cm. Đ | Diện tích là 8 cm². S | Hình có 4 góc vuông. Đ | Hai đường chéo dài 4 cm. S"]);

mau("điền, số có đơn vị, đáp án là chữ", `Câu 1. 5 tấn 30 kg = …… kg
Đáp án: 5030
Câu 2. Hình chữ nhật dài 8 cm, rộng 5 cm có diện tích bao nhiêu?
Đáp án: 40 cm²
Câu 3. Thủ đô của nước Pháp là thành phố nào?
Đáp án: Pa-ri`, ["fill | 5 tấn 30 kg = ___ kg | 5030", "num | Hình chữ nhật dài 8 cm, rộng 5 cm có diện tích bao nhiêu? | 40 cm²", "fill | Thủ đô của nước Pháp là thành phố nào? ___ | Pa-ri"]);

mau("II. TỰ LUẬN, Bài 1. (2 điểm), Bài 2 (1,5 điểm): có lời giải", `II. TỰ LUẬN (3,5 điểm)
Bài 1. (2 điểm) Đặt tính rồi tính:
a) 45 278 + 9 306
b) 60 000 − 1 234
Bài 2 (1,5 điểm): Một cửa hàng có 240 kg gạo, đã bán một phần ba số gạo đó. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?
Lời giải:
Số gạo đã bán là: 240 : 3 = 80 (kg)
Số gạo còn lại là: 240 − 80 = 160 (kg)
Đáp số: 160 kg gạo`, ["essay | Đặt tính rồi tính:⏎a) 45 278 + 9 306⏎b) 60 000 − 1 234 | 2đ",
  "essay | Một cửa hàng có 240 kg gạo, đã bán một phần ba số gạo đó. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo? | 1,5đ # Số gạo đã bán là: 240 : 3 = 80 (kg)⏎Số gạo còn lại là: 240 − 80 = 160 (kg)⏎Đáp số: 160 kg gạo"], { boQua: 1 });

mau("mức độ, dấu * trước nhãn đúng", `Câu 1 (NB). Từ nào là danh từ?
A. chạy
*B. bàn
C. đẹp
D. nhanh
Câu 2 [VD]. Câu nào có trạng ngữ chỉ thời gian?
A. Bé hát rất hay.
B. Mẹ em là bác sĩ.
C. Trên cây, chim hót.
* D. Sáng nay, trời đổ mưa.`, ["mc | Từ nào là danh từ? | chạy | *bàn | đẹp | nhanh @1", "mc | Câu nào có trạng ngữ chỉ thời gian? | Bé hát rất hay. | Mẹ em là bác sĩ. | Trên cây, chim hót. | *Sáng nay, trời đổ mưa. @3"]);

mau("không có đáp án: A–D, bốn ý, chỗ chấm", `Câu 1. 25 × 4 bằng bao nhiêu?
A. 90
B. 100
C. 110
D. 120
Câu 2. Cho hình vuông cạnh 4 cm.
a) Chu vi là 16 cm.
b) Diện tích là 8 cm².
c) Hình có 4 góc vuông.
d) Hai đường chéo dài 4 cm.
Câu 3. Viết số: hai trăm linh năm: ……`, ["?mc | 25 × 4 bằng bao nhiêu? | 90 | 100 | 110 | 120", "?tf4 | Cho hình vuông cạnh 4 cm. | Chu vi là 16 cm. | Diện tích là 8 cm². | Hình có 4 góc vuông. | Hai đường chéo dài 4 cm.", "?text | Viết số: hai trăm linh năm: ……"]);

mau("Phần I, II, III đánh số lại, bảng theo phần", `PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời câu 1. Mỗi câu hỏi thí sinh chỉ chọn một phương án.
Câu 1. Đạo hàm của hàm số y = x² là
A. 2.     B. x.     C. x²/2.     D. 2x.
PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời câu 1. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.
Câu 1. Cho hàm số y = x³ − 3x.
a) Hàm số có đạo hàm y′ = 3x² − 3.
b) Hàm số đồng biến trên khoảng (−1; 1).
c) Hàm số đạt cực tiểu tại x = −1.
d) Đồ thị đi qua gốc toạ độ.
PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời câu 1.
Câu 1. Một vật rơi tự do sau 5 giây đi được bao nhiêu mét, lấy g = 9,8 m/s²?
-------- HẾT --------
ĐÁP ÁN
PHẦN I
1D
PHẦN II
1. a) Đ b) S c) S d) Đ
PHẦN III
1. 122,5`, ["mc | Đạo hàm của hàm số y = x² là | 2. | x. | x²/2. | *2x.", "tf4 | Cho hàm số y = x³ − 3x. | Hàm số có đạo hàm y′ = 3x² − 3. Đ | Hàm số đồng biến trên khoảng (−1; 1). S | Hàm số đạt cực tiểu tại x = −1. S | Đồ thị đi qua gốc toạ độ. Đ",
  "num | Một vật rơi tự do sau 5 giây đi được bao nhiêu mét, lấy g = 9,8 m/s²? | 122,5"], { boQua: 4 });

mau("lựa chọn xuống dòng, dòng trống ở giữa, Đáp án đúng là B. …", `Câu 1. Vì sao cần uống đủ nước

mỗi ngày?

A. Vì nước giúp cơ thể
điều hoà nhiệt độ và thải chất độc.

B. Vì nước giúp cơ thể trao đổi chất,
điều hoà nhiệt độ, thải chất độc.

C. Vì nước có vị ngọt.

D. Vì nước làm da
có màu.

Đáp án đúng là B. Vì nước giúp cơ thể trao đổi chất, điều hoà nhiệt độ, thải chất độc.`,
["mc | Vì sao cần uống đủ nước⏎mỗi ngày? | Vì nước giúp cơ thể điều hoà nhiệt độ và thải chất độc. | *Vì nước giúp cơ thể trao đổi chất, điều hoà nhiệt độ, thải chất độc. | Vì nước có vị ngọt. | Vì nước làm da có màu."]);

mau("đầu đề có tên trường, họ tên, Khoanh vào …", `TRƯỜNG TIỂU HỌC HOA SEN
ĐỀ KIỂM TRA CUỐI HỌC KÌ I
Môn: Toán – Lớp 4
Họ và tên: ………………………… Lớp: ………
I. TRẮC NGHIỆM (3 điểm)
Khoanh vào chữ đặt trước câu trả lời đúng.
Câu 1 (0,5 điểm). Số “ba mươi nghìn không trăm linh hai” viết là:
A. 30 020
B. 30 002
C. 3 002
D. 30 200
Đáp án: B`, ["mc | Số “ba mươi nghìn không trăm linh hai” viết là: | 30 020 | *30 002 | 3 002 | 30 200"], { boQua: ["TRƯỜNG TIỂU HỌC HOA SEN", "ĐỀ KIỂM TRA CUỐI HỌC KÌ I", "Môn: Toán – Lớp 4", "Họ và tên: ………………………… Lớp: ………", "I. TRẮC NGHIỆM (3 điểm)", "Khoanh vào chữ đặt trước câu trả lời đúng."] });

mau("Đọc đoạn văn sau …, hai câu, rồi PHẦN II", `PHẦN I. ĐỌC HIỂU
Đọc đoạn văn sau và trả lời câu hỏi:
Sáng chủ nhật, Na theo ông ra vườn hái ổi. Ông trèo thang, Na đứng dưới giữ rổ.
Rổ đầy, hai ông cháu đem biếu bà Tư hàng xóm.
Câu 1. Na ra vườn với ai?
A. Bố
B. Ông
C. Bà Tư
D. Anh trai
Đáp án: B
Câu 2. Hai ông cháu biếu bà Tư quả gì?
A. Ổi
B. Xoài
C. Cam
D. Bưởi
Đáp án: A
PHẦN II. LUYỆN TỪ VÀ CÂU
Câu 3. Từ nào viết đúng chính tả?
A. xắp xếp
B. sắp sếp
C. sắp xếp
D. xắp sếp
Đáp án: C`, ["mc | Na ra vườn với ai? | Bố | *Ông | Bà Tư | Anh trai ~d1", "mc | Hai ông cháu biếu bà Tư quả gì? | *Ổi | Xoài | Cam | Bưởi ~d1", "mc | Từ nào viết đúng chính tả? | xắp xếp | sắp sếp | *sắp xếp | xắp sếp"],
{ boQua: 2, doan: ["Đọc đoạn văn sau và trả lời câu hỏi:⏎Sáng chủ nhật, Na theo ông ra vườn hái ổi. Ông trèo thang, Na đứng dưới giữ rổ.⏎Rổ đầy, hai ông cháu đem biếu bà Tư hàng xóm."] });

mau("=> Chọn B, Đáp án: C ở cuối dòng", `Câu 1. 6 × 6 bằng bao nhiêu?
A. 12  B. 36  C. 30  D. 66 => Chọn B
Câu 2. 72 : 2 bằng bao nhiêu?
A. 34
B. 38
C. 36
D. 32. Đáp án: C`, ["mc | 6 × 6 bằng bao nhiêu? | 12 | *36 | 30 | 66", "mc | 72 : 2 bằng bao nhiêu? | 34 | 38 | *36 | 32"]);

module.exports = { MAU, gon, Quiz };
if (require.main !== module) return;

/* ---------- chạy các mẫu ---------- */
const chon = (ten) => !LOC.length || LOC.some((x) => ten.includes(x));
MAU.filter(([ten]) => chon(ten)).forEach(([ten, src, cau, them]) => {
  soMau++;
  const res = Quiz.parse(src), ra = gon(res);
  if (CHI_TIET) console.log(`\n=== ${ten}\n` + ra.map((x) => "  " + x).join("\n") + `\n  bỏ qua: ${J(res.skipped)}\n  đoạn: ${J(res.passages)}\n  báo: ${J(res.issues)}\n  hỏi: ${J((res.asks || []).map((a) => [a.n, a.type, a.at]))}`);
  if (ra.length !== cau.length) err(ten, `đọc ra ${ra.length} câu, mong đợi ${cau.length}:\n    ${ra.join("\n    ")}`);
  else cau.forEach((c, i) => { if (ra[i] !== c) err(ten, `câu ${i + 1}\n    ra  ${ra[i]}\n    cần ${c}`); });
  const bo = res.skipped || [], can = them.boQua || 0;
  if (Array.isArray(can) ? J(bo) !== J(can) : bo.length !== can) err(ten, `bỏ qua ${bo.length} dòng ${J(bo)}, mong đợi ${J(can)}`);
  const doan = Object.values(res.passages).map((p) => ((p.title ? p.title + " | " : "") + (p.text || "")).replace(/\n/g, "⏎"));
  if (J(doan) !== J(them.doan || [])) err(ten, `đoạn đọc ${J(doan)}, mong đợi ${J(them.doan || [])}`);
  const bao = res.issues.filter((x) => !x.dropped).map((x) => (x.n ? `câu ${x.n}: ` : `đoạn ${x.p}: `) + x.msg);
  if (J(bao) !== J(them.loi || [])) err(ten, `lời báo ${J(bao)}, mong đợi ${J(them.loi || [])}`);
});

/* ---------- 2. mẫu của app: giống hệt trước Phiên K7 ---------- */
const CU = JSON.parse(fs.readFileSync(path.join(__dirname, "nhap-word-cu.json"), "utf8"));
CU.filter(({ ten }) => chon(ten)).forEach(({ ten, src, ra }) => {
  soMau++;
  const { questions, passages, errors, issues, asks, skipped } = Quiz.parse(src);
  Object.entries({ questions, passages, errors, issues }).forEach(([k, v]) => { if (J(v) !== J(ra[k])) err("mẫu của app · " + ten, `${k} khác bản trước:\n    ra  ${J(v)}\n    cần ${J(ra[k])}`); });
  if ((asks || []).length || (skipped || []).length) err("mẫu của app · " + ten, `không được hỏi đáp án hay bỏ dòng: ${J(asks)} ${J(skipped)}`);
});

if (loi) { console.log(`\n${loi} lỗi`); process.exit(1); }
console.log(`${soMau} mẫu, ${CU.length} mẫu của app giống hệt trước Phiên K7`);
console.log("NHAP OK");
