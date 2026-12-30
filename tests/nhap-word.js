/* Kiểm tra bộ đọc đề dán từ Word (Quiz.parse, js/quiz.js; Phiên K7, X101). Không cần trình duyệt.
   node tests/nhap-word.js [--chi-tiet] [<phần tên mẫu>]   → dòng cuối NHAP OK; có tên thì chỉ chạy các mẫu có chữ đó, --chi-tiet in cả kết quả đọc được.
   Script kiểm tra:
   1. MAU: đề mẫu tự soạn theo các cách gõ hay gặp trong Word. Mỗi mẫu ghi đủ câu, dạng, đáp án, lời giải, mức độ mong đợi, số dòng bỏ qua, câu
      app phải hỏi đáp án. Cách ghi câu mong đợi ở hàm gon ngay dưới.
   2. Mẫu nhập đề của app (tests/nhap-word-cu.json: BANK_SAMPLE của js/app.js, chữ nhập đề của tests/e2e.js, tests/supabase/cloud-e2e.js,
      tests/kiem-tra-de.js, cả khi đầu câu có “Câu 1.”): questions, passages, errors, issues giống hệt bản trước Phiên K7 (main 10eedd6).
   3. Câu chưa có đáp án (asks): chèn dòng “Đáp án: …” bằng Quiz.putAnswer như khi chạm ở ô xem trước thì đúng câu đó có đáp án, các câu khác giữ nguyên.
   4. Vòng đi về: lấy câu có sẵn trong data/banks/, viết lại thành đề kiểu Word theo nhiều cách trình bày, đọc lại phải ra đúng câu, đúng đáp án.
   5. Không gán nhầm đáp án: 4 000 đề có nhiễu, câu nào app nhận đáp án thì phải đúng đáp án của câu đó (không chắc thì app phải hỏi).
   6. Đề 200 câu đọc dưới 300 ms. */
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
   Sau đó, nếu có: " # lời giải", " @2" (mức độ), " ~d1" (mã đoạn đọc). Xuống dòng trong chữ ghi là "⏎", khoảng
   rộng (tab, từ ba dấu cách trong đề bài) ghi là " ⇥ ". */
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
  return ra.map((s) => s.replace(/\n/g, "⏎").replace(/\u2003/g, " ⇥ "));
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

mau("đề Toán 4: tiêu đề hai cột, mức M1–M3, điền, Đúng ghi Đ, bảng đáp án trong hướng dẫn chấm", `PHÒNG GD&ĐT QUẬN SƠN TRÀ\tĐỀ KIỂM TRA CUỐI HỌC KÌ I
TRƯỜNG TIỂU HỌC BIỂN XANH\tNĂM HỌC 2026 – 2027
\tMôn: Toán – Lớp 4
\tThời gian: 40 phút (không kể thời gian giao đề)
Họ và tên: ……………………………………… Lớp: 4…
Điểm\tLời nhận xét của thầy cô
\t………………………………………………
\t………………………………………………

I. PHẦN TRẮC NGHIỆM: (4 điểm) Khoanh tròn vào chữ cái đặt trước câu trả lời đúng:
Câu 1. (0,5 điểm – M1) Số “Bảy mươi hai nghìn không trăm linh năm” viết là:
A. 72 005\tB. 72 050\tC. 7 205\tD. 720 005
Câu 2. (0,5 điểm – M1) Chữ số 6 trong số 465 210 có giá trị là:
A. 600\tB. 6 000\tC. 60 000\tD. 600 000
Câu 3. (M2 – 0,5 điểm) Một hình chữ nhật có chiều dài 12 cm, chiều rộng 7 cm. Chu vi của hình đó là:
A. 19 cm
B. 38 cm
C. 84 cm
D. 38 cm2
Câu 4 (1 điểm). Đúng ghi Đ, sai ghi S vào chỗ chấm:
a) 5 tạ 7 kg = 570 kg …
b) 3 giờ 15 phút = 195 phút …
c) 2 m² 5 dm² = 205 dm² …
d) 1 thế kỉ = 1 000 năm …
Câu 5. (0,5 điểm) Điền số thích hợp vào chỗ chấm: 4 tấn 25 kg = ……… kg
Câu 6: Góc nào lớn hơn góc vuông? (0,5 điểm)
A. Góc nhọn          B. Góc tù
C. Góc vuông         D. Góc có số đo 60°
II. PHẦN TỰ LUẬN: (6 điểm)
Câu 7. (2 điểm) Đặt tính rồi tính:
a) 36 278 + 45 519\t\tb) 80 200 – 27 654
c) 2 407 × 6\t\t\td) 9 135 : 5
……………………………………………………………………………………
……………………………………………………………………………………
Câu 8. (2 điểm) Một đội công nhân hai ngày sửa được 1 260 m đường. Ngày thứ nhất sửa được nhiều hơn ngày thứ hai 180 m. Hỏi mỗi ngày đội đó sửa được bao nhiêu mét đường?
Bài giải
……………………………………………………………………………………
……………………………………………………………………………………
Câu 9. (2 điểm) Tính bằng cách thuận tiện nhất:
a) 25 × 37 × 4
b) 128 × 63 + 128 × 37
--------------- Hết ---------------

HƯỚNG DẪN CHẤM MÔN TOÁN LỚP 4
I. TRẮC NGHIỆM (4 điểm)
Câu\t1\t2\t3\t4\t5\t6
Đáp án\tA\tC\tB\tS – Đ – Đ – S\t4025\tB
II. TỰ LUẬN (6 điểm)
Câu 7. Mỗi phép tính đúng được 0,5 điểm.
a) 81 797\tb) 52 546\tc) 14 442\td) 1 827
Câu 8.
Ngày thứ nhất sửa được là: (1 260 + 180) : 2 = 720 (m)
Ngày thứ hai sửa được là: 1 260 – 720 = 540 (m)
Đáp số: 720 m; 540 m
Câu 9. a) 25 × 37 × 4 = (25 × 4) × 37 = 100 × 37 = 3 700
b) 128 × 63 + 128 × 37 = 128 × (63 + 37) = 128 × 100 = 12 800`, [
  "mc | Số “Bảy mươi hai nghìn không trăm linh năm” viết là: | *72 005 | 72 050 | 7 205 | 720 005 @1",
  "mc | Chữ số 6 trong số 465 210 có giá trị là: | 600 | 6 000 | *60 000 | 600 000 @1",
  "mc | Một hình chữ nhật có chiều dài 12 cm, chiều rộng 7 cm. Chu vi của hình đó là: | 19 cm | *38 cm | 84 cm | 38 cm2 @2",
  "tf4 | Đúng ghi Đ, sai ghi S vào chỗ chấm: | 5 tạ 7 kg = 570 kg S | 3 giờ 15 phút = 195 phút Đ | 2 m² 5 dm² = 205 dm² Đ | 1 thế kỉ = 1 000 năm S",
  "fill | Điền số thích hợp vào chỗ chấm: 4 tấn 25 kg = ___ kg | 4025",
  "mc | Góc nào lớn hơn góc vuông? | Góc nhọn | *Góc tù | Góc vuông | Góc có số đo 60°",
  "essay | Đặt tính rồi tính:⏎a) 36 278 + 45 519 ⇥ b) 80 200 – 27 654⏎c) 2 407 × 6 ⇥ d) 9 135 : 5 | 2đ # Mỗi phép tính đúng được 0,5 điểm.⏎a) 81 797 ⇥ b) 52 546 ⇥ c) 14 442 ⇥ d) 1 827",
  "essay | Một đội công nhân hai ngày sửa được 1 260 m đường. Ngày thứ nhất sửa được nhiều hơn ngày thứ hai 180 m. Hỏi mỗi ngày đội đó sửa được bao nhiêu mét đường? | 2đ # Ngày thứ nhất sửa được là: (1 260 + 180) : 2 = 720 (m)⏎Ngày thứ hai sửa được là: 1 260 – 720 = 540 (m)⏎Đáp số: 720 m; 540 m",
  "essay | Tính bằng cách thuận tiện nhất:⏎a) 25 × 37 × 4⏎b) 128 × 63 + 128 × 37 | 2đ # a) 25 × 37 × 4 = (25 × 4) × 37 = 100 × 37 = 3 700⏎b) 128 × 63 + 128 × 37 = 128 × (63 + 37) = 128 × 100 = 12 800"], {
  boQua: ["PHÒNG GD&ĐT QUẬN SƠN TRÀ\tĐỀ KIỂM TRA CUỐI HỌC KÌ I", "TRƯỜNG TIỂU HỌC BIỂN XANH\tNĂM HỌC 2026 – 2027", "Môn: Toán – Lớp 4", "Thời gian: 40 phút (không kể thời gian giao đề)", "Họ và tên: ……………………………………… Lớp: 4…", "Điểm\tLời nhận xét của thầy cô", "I. PHẦN TRẮC NGHIỆM: (4 điểm) Khoanh tròn vào chữ cái đặt trước câu trả lời đúng:", "II. PHẦN TỰ LUẬN: (6 điểm)", "--------------- Hết ---------------"] });

mau("đề Tiếng Việt 4: đọc hiểu có tên bài, câu tự luận có dòng chấm, bài văn không đánh số", `TRƯỜNG TIỂU HỌC SUỐI TIÊN\t\tKIỂM TRA CUỐI HỌC KÌ II
Họ và tên: …………………………\t\tMôn: TIẾNG VIỆT – Lớp 4
A. KIỂM TRA ĐỌC (10 điểm)
I. Đọc thành tiếng (3 điểm)
Giáo viên cho học sinh bốc thăm đọc một đoạn trong các bài đã học.
II. Đọc hiểu (7 điểm)
Đọc thầm bài văn sau và làm bài tập:
CHIẾC XE ĐẠP CŨ
Ông nội có chiếc xe đạp cũ, sơn đã tróc gần hết. Sáng nào ông cũng lau xe rồi đạp ra chợ mua rau.
Hôm Bin sốt, trời mưa to, ông mặc áo mưa đạp xe ba cây số đi mua thuốc. Từ đó, Bin coi chiếc xe như một người bạn.
Theo Minh Tâm
Khoanh vào chữ cái trước ý trả lời đúng hoặc viết câu trả lời:
Câu 1 (M1 – 0,5đ): Chiếc xe đạp của ông nội trông như thế nào?
A. Còn mới tinh
B. Sơn đã tróc gần hết
C. Không có yên
D. Rất cao
Câu 2 (M2 - 1đ): Vì sao Bin coi chiếc xe như một người bạn?
…………………………………………………………………
…………………………………………………………………
Câu 3 (M3 – 1 điểm). Đặt một câu có trạng ngữ chỉ thời gian để nói về ông của em.
…………………………………………………………………
Câu 4 (M1 – 0,5 điểm). Trong câu “Sáng nào ông cũng lau xe.”, chủ ngữ là: ………………
B. KIỂM TRA VIẾT (10 điểm)
Đề bài: Hãy viết bài văn tả một đồ vật gắn bó với em.
ĐÁP ÁN
Câu 1: B
Câu 2: Vì chiếc xe đã giúp ông đi mua thuốc cho Bin khi Bin ốm.
Câu 4: ông`, [
  "mc | Chiếc xe đạp của ông nội trông như thế nào? | Còn mới tinh | *Sơn đã tróc gần hết | Không có yên | Rất cao @1 ~d1",
  "essay | Vì sao Bin coi chiếc xe như một người bạn? | 1đ # Vì chiếc xe đã giúp ông đi mua thuốc cho Bin khi Bin ốm. @2 ~d1",
  "essay | Đặt một câu có trạng ngữ chỉ thời gian để nói về ông của em. | 1đ @3 ~d1",
  "fill | Trong câu “Sáng nào ông cũng lau xe.”, chủ ngữ là: ___ | ông @1 ~d1",
  "essay | Hãy viết bài văn tả một đồ vật gắn bó với em. | 10đ"], {
  boQua: ["TRƯỜNG TIỂU HỌC SUỐI TIÊN\t\tKIỂM TRA CUỐI HỌC KÌ II", "Họ và tên: …………………………\t\tMôn: TIẾNG VIỆT – Lớp 4", "A. KIỂM TRA ĐỌC (10 điểm)", "I. Đọc thành tiếng (3 điểm)", "Giáo viên cho học sinh bốc thăm đọc một đoạn trong các bài đã học.", "II. Đọc hiểu (7 điểm)", "Khoanh vào chữ cái trước ý trả lời đúng hoặc viết câu trả lời:", "B. KIỂM TRA VIẾT (10 điểm)"],
  doan: ["CHIẾC XE ĐẠP CŨ | Đọc thầm bài văn sau và làm bài tập:⏎Ông nội có chiếc xe đạp cũ, sơn đã tróc gần hết. Sáng nào ông cũng lau xe rồi đạp ra chợ mua rau.⏎Hôm Bin sốt, trời mưa to, ông mặc áo mưa đạp xe ba cây số đi mua thuốc. Từ đó, Bin coi chiếc xe như một người bạn.⏎Theo Minh Tâm"] });

mau("đề Tiếng Anh 6: phần A–D, lời dặn thay cho đề bài trống, viết lại câu, đoạn văn ghi ở tên phần", `SCHOOL: ____________________
FULL NAME: ____________________ CLASS: 6___
THE FIRST TERM TEST – ENGLISH 6
Time allowance: 45 minutes
A. PHONETICS (1 pt)
I. Choose the word whose underlined part is pronounced differently from the others.
1. A. books\tB. pens\tC. maps\tD. cats
2. A. watched\tB. needed\tC. stopped\tD. washed
B. VOCABULARY AND GRAMMAR (3 pts)
II. Choose the best answer A, B, C or D to complete the sentences.
3. My brother ______ football every Sunday afternoon.
A. play\tB. plays\tC. playing\tD. to play
4. There ______ a bookshelf and two chairs in my room.
A. am\tB. are\tC. is\tD. be
5. A: Would you like to come to my party on Friday?
B: ____________. What time does it start?
A. Yes, I'd love to\tB. No, I wouldn't\tC. You're welcome\tD. Never mind
III. Give the correct form of the verbs in brackets.
6. Listen! Someone (sing) __________ in the next room.
7. We usually (not go) __________ to school by bus.
C. READING (3 pts)
IV. Read the passage and choose the best answer for each question.
Nam lives in a small village near Hue. Every morning he gets up at six and helps his mother feed the chickens. After breakfast, he rides his bike to school with his friend Mai. Classes start at 7.15.
8. Where does Nam live?
A. In Ha Noi\tB. In a village near Hue\tC. By the sea\tD. In a big city
9. How does he go to school?
A. By bus\tB. On foot\tC. By bike\tD. By car
10. What time do classes start?
A. 6.00\tB. 6.15\tC. 7.00\tD. 7.15
D. WRITING (3 pts)
V. Rewrite the sentences without changing the meaning.
11. My house has four rooms.
→ There _________________________________________.
12. Mai is taller than Lan.
→ Lan is ________________________________________.
VI. Write a short paragraph (50–60 words) about your best friend. (1.5 pts)
THE END
ANSWER KEY
1. B\t2. B\t3. B\t4. C\t5. A
6. is singing
7. don't go
8. B\t9. C\t10. D
11. There are four rooms in my house.
12. Lan is shorter than Mai.`, [
  "mc | Choose the word whose underlined part is pronounced differently from the others. | books | *pens | maps | cats",
  "mc | Choose the word whose underlined part is pronounced differently from the others. | watched | *needed | stopped | washed",
  "mc | My brother ______ football every Sunday afternoon. | play | *plays | playing | to play",
  "mc | There ______ a bookshelf and two chairs in my room. | am | are | *is | be",
  "mc | A: Would you like to come to my party on Friday?⏎B: ____________. What time does it start? | *Yes, I'd love to | No, I wouldn't | You're welcome | Never mind",
  "fill | Listen! Someone (sing) ___ in the next room. | is singing",
  "fill | We usually (not go) ___ to school by bus. | don't go",
  "mc | Where does Nam live? | In Ha Noi | *In a village near Hue | By the sea | In a big city ~d1",
  "mc | How does he go to school? | By bus | On foot | *By bike | By car ~d1",
  "mc | What time do classes start? | 6.00 | 6.15 | 7.00 | *7.15 ~d1",
  "fill | My house has four rooms.⏎→ There ___. | are four rooms in my house.",
  "fill | Mai is taller than Lan.⏎→ Lan is ___. | shorter than Mai.",
  "essay | Write a short paragraph (50–60 words) about your best friend. | 1,5đ"], {
  boQua: ["SCHOOL: ____________________", "FULL NAME: ____________________ CLASS: 6___", "THE FIRST TERM TEST – ENGLISH 6", "Time allowance: 45 minutes", "A. PHONETICS (1 pt)", "B. VOCABULARY AND GRAMMAR (3 pts)", "II. Choose the best answer A, B, C or D to complete the sentences.", "III. Give the correct form of the verbs in brackets.", "C. READING (3 pts)", "D. WRITING (3 pts)", "V. Rewrite the sentences without changing the meaning.", "THE END"],
  doan: ["Read the passage and choose the best answer for each question.⏎Nam lives in a small village near Hue. Every morning he gets up at six and helps his mother feed the chickens. After breakfast, he rides his bike to school with his friend Mai. Classes start at 7.15."] });

mau("Question 2 – 4: đoạn đọc cho một khoảng câu, Answer: 1. B 2. B", `Question 1: Mark the letter A, B, C, or D on your answer sheet to indicate the correct answer.
She has lived here ______ 2015.
A. for\t\tB. since\t\tC. in\t\tD. at
Question 2 – 4: Read the notice and choose the correct answer.
SCHOOL LIBRARY
Open from 8 a.m. to 4 p.m. No food or drinks.
Question 2. What time does the library close?
A. 8 a.m.\tB. 4 p.m.\tC. noon\tD. 6 p.m.
Question 3. What must you NOT bring?
A. books\tB. food\tC. pens\tD. bags
Question 4. A. since\tB. for\tC. at\tD. on
Answer: 1. B 2. B 3. B`, [
  "mc | Mark the letter A, B, C, or D on your answer sheet to indicate the correct answer.⏎She has lived here ______ 2015. | for | *since | in | at",
  "mc | What time does the library close? | 8 a.m. | *4 p.m. | noon | 6 p.m. ~d1",
  "mc | What must you NOT bring? | books | *food | pens | bags ~d1",
  "?mc | Question 4 | since | for | at | on ~d1"], {
  doan: ["SCHOOL LIBRARY | Read the notice and choose the correct answer.⏎Open from 8 a.m. to 4 p.m. No food or drinks."] });

mau("đề Ngữ văn: đọc hiểu và viết, hướng dẫn chấm thành gợi ý", `I. ĐỌC HIỂU (4,0 điểm)
Đọc đoạn trích sau:
MÙA GẶT
Tháng Năm, đồng làng vàng như một tấm thảm lớn. Bố dậy từ lúc trời còn sương, mài lại chiếc liềm cũ rồi gánh đôi quang ra bờ mương.
Mẹ bảo mùa này được, năm sau sẽ sửa lại mái bếp cho đỡ dột.
(Theo một tạp chí thiếu nhi)
Thực hiện các yêu cầu:
Câu 1 (0,5 điểm). Xác định phương thức biểu đạt chính của đoạn trích.
Câu 2 (0,5 điểm). Chỉ ra một hình ảnh so sánh trong đoạn trích.
Câu 3 (1,0 điểm). Chi tiết “sửa lại mái bếp cho đỡ dột” cho em hiểu gì về gia đình này?
Câu 4 (2,0 điểm). Em rút ra được điều gì cho bản thân từ đoạn trích? Trình bày trong 3 đến 5 dòng.
II. VIẾT (6,0 điểm)
Câu 1 (2,0 điểm). Viết đoạn văn (khoảng 150 chữ) nêu cảm nhận của em về nhân vật người bố trong đoạn trích trên.
Câu 2 (4,0 điểm). Viết bài văn kể lại một trải nghiệm đáng nhớ của em khi giúp đỡ gia đình.
------------------ HẾT ------------------
HƯỚNG DẪN CHẤM
I. ĐỌC HIỂU
Câu 1. Phương thức biểu đạt chính: tự sự.
Câu 2. Hình ảnh so sánh: đồng làng vàng như một tấm thảm lớn.
Câu 3. Gia đình còn khó khăn nhưng lạc quan, biết lo toan.
Câu 4. Học sinh nêu bài học hợp lí: chăm chỉ, biết ơn cha mẹ, …
II. VIẾT
Câu 1. a. Đảm bảo hình thức đoạn văn.
b. Nêu được nét chính: chịu khó, thương con.
c. Diễn đạt rõ ràng, đúng chính tả.
Câu 2. Bài viết đủ ba phần, có cảm xúc.`, [
  "essay | Xác định phương thức biểu đạt chính của đoạn trích. | 0,5đ # Phương thức biểu đạt chính: tự sự. ~d1",
  "essay | Chỉ ra một hình ảnh so sánh trong đoạn trích. | 0,5đ # Hình ảnh so sánh: đồng làng vàng như một tấm thảm lớn. ~d1",
  "essay | Chi tiết “sửa lại mái bếp cho đỡ dột” cho em hiểu gì về gia đình này? | 1đ # Gia đình còn khó khăn nhưng lạc quan, biết lo toan. ~d1",
  "essay | Em rút ra được điều gì cho bản thân từ đoạn trích? Trình bày trong 3 đến 5 dòng. | 2đ # Học sinh nêu bài học hợp lí: chăm chỉ, biết ơn cha mẹ, … ~d1",
  "essay | Viết đoạn văn (khoảng 150 chữ) nêu cảm nhận của em về nhân vật người bố trong đoạn trích trên. | 2đ # a. Đảm bảo hình thức đoạn văn.⏎b. Nêu được nét chính: chịu khó, thương con.⏎c. Diễn đạt rõ ràng, đúng chính tả.",
  "essay | Viết bài văn kể lại một trải nghiệm đáng nhớ của em khi giúp đỡ gia đình. | 4đ # Bài viết đủ ba phần, có cảm xúc."], {
  boQua: ["I. ĐỌC HIỂU (4,0 điểm)", "Thực hiện các yêu cầu:", "II. VIẾT (6,0 điểm)", "------------------ HẾT ------------------"],
  doan: ["MÙA GẶT | Đọc đoạn trích sau:⏎Tháng Năm, đồng làng vàng như một tấm thảm lớn. Bố dậy từ lúc trời còn sương, mài lại chiếc liềm cũ rồi gánh đôi quang ra bờ mương.⏎Mẹ bảo mùa này được, năm sau sẽ sửa lại mái bếp cho đỡ dột.⏎(Theo một tạp chí thiếu nhi)"] });

mau("phát biểu I, II, III, phương trình có mũi tên, ngoặc vuông của công thức", `Câu 1. Cho các phát biểu sau về quá trình phiên mã:
I. Mạch khuôn được dùng là mạch 3′→5′.
II. ARN pôlimeraza trượt theo chiều 5′→3′ trên mạch khuôn.
III. Uraxin của môi trường liên kết với ađênin của mạch khuôn.
IV. Sản phẩm là một phân tử ARN mạch đơn.
Có bao nhiêu phát biểu đúng?
A. 1.\tB. 2.\tC. 3.\tD. 4.
Đáp án C. Các phát biểu đúng: I, III, IV.
Câu 2. Hoà tan 5,6 gam sắt trong dung dịch HCl dư. Thể tích khí thu được ở đkc là
A. 2,479 lít.
B. 24,79 lít.
C. 4,958 lít.
D. 1,2395 lít.
Hướng dẫn giải:
Fe + 2HCl → FeCl2 + H2
n(Fe) = 5,6 : 56 = 0,1 (mol) → V = 0,1 × 24,79 = 2,479 (lít).
→ Đáp án A.
Câu 3. Cho dãy các chất:
(1) NaCl
(2) HCl
(3) C2H5OH
Số chất điện li là
A. 1
B. 2
C. 3
D. 0
Lời giải
Chọn B
NaCl, HCl điện li; C2H5OH không điện li. Loại đáp án A.
Câu 4. Trong phức chất [Ag(NH3)2]OH, số phối trí của bạc là bao nhiêu?
Đáp án: 2
Câu 5. Tìm giá trị lớn nhất của hàm số y = x³ − 3x + 1 trên đoạn [0; 2].
Đáp án: 3
Câu 6. Tìm giá trị nhỏ nhất của hàm số y = x² − 2x trên đoạn [0; 3].`, [
  "mc | Cho các phát biểu sau về quá trình phiên mã:⏎I. Mạch khuôn được dùng là mạch 3′→5′.⏎II. ARN pôlimeraza trượt theo chiều 5′→3′ trên mạch khuôn.⏎III. Uraxin của môi trường liên kết với ađênin của mạch khuôn.⏎IV. Sản phẩm là một phân tử ARN mạch đơn.⏎Có bao nhiêu phát biểu đúng? | 1. | 2. | *3. | 4. # Các phát biểu đúng: I, III, IV.",
  "mc | Hoà tan 5,6 gam sắt trong dung dịch HCl dư. Thể tích khí thu được ở đkc là | *2,479 lít. | 24,79 lít. | 4,958 lít. | 1,2395 lít. # Fe + 2HCl → FeCl2 + H2⏎n(Fe) = 5,6 : 56 = 0,1 (mol) → V = 0,1 × 24,79 = 2,479 (lít).",
  "mc | Cho dãy các chất:⏎(1) NaCl⏎(2) HCl⏎(3) C2H5OH⏎Số chất điện li là | 1 | *2 | 3 | 0 # NaCl, HCl điện li; C2H5OH không điện li. Loại đáp án A.⏎(Thứ tự trong đề gốc: A. 1; B. 2; C. 3; D. 0)",
  "num | Trong phức chất [Ag(NH3)2]OH, số phối trí của bạc là bao nhiêu? | 2",
  "num | Tìm giá trị lớn nhất của hàm số y = x³ − 3x + 1 trên đoạn [0; 2]. | 3",
  "?text | Tìm giá trị nhỏ nhất của hàm số y = x² − 2x trên đoạn [0; 3]."]);

mau("đề Tin học: dấu ngoặc trong mã lệnh, a[1], đoạn chương trình", `Câu 1: Trong Python, câu lệnh nào in ra màn hình chữ Xin chao?
A. print("Xin chao")
B. input("Xin chao")
C. echo Xin chao
D. printf("Xin chao")
Đáp án: A
Câu 2: Cho a = [3, 5, 7]. Giá trị của a[1] là bao nhiêu?
Đáp án: 5
Câu 3: Sau khi chạy đoạn chương trình sau, s bằng bao nhiêu?
s = 0
for i in range(1, 4):
    s = s + i
print(s)
A. 3\t\tB. 6\t\tC. 10\t\tD. 4
Đáp án: B
Câu 4: Thiết bị nào sau đây là thiết bị vào?
A. Màn hình   B. Loa   C. Bàn phím   D. Máy in`, [
  "mc | Trong Python, câu lệnh nào in ra màn hình chữ Xin chao? | *print(\"Xin chao\") | input(\"Xin chao\") | echo Xin chao | printf(\"Xin chao\")",
  "num | Cho a = [3, 5, 7]. Giá trị của a[1] là bao nhiêu? | 5",
  "mc | Sau khi chạy đoạn chương trình sau, s bằng bao nhiêu?⏎s = 0⏎for i in range(1, 4):⏎    s = s + i⏎print(s) | 3 | *6 | 10 | 4",
  "?mc | Thiết bị nào sau đây là thiết bị vào? | Màn hình | Loa | Bàn phím | Máy in"]);

mau("đề có lời giải sau từng câu: Đáp án đúng là: B, Đáp án A, Vậy chọn đáp án B", `ĐỀ ÔN TẬP HOÁ HỌC 12 – CÓ LỜI GIẢI CHI TIẾT
Câu 1: Chất nào sau đây là ester?
A. CH3COOH.
B. CH3COOCH3.
C. C2H5OH.
D. CH3CHO.
Lời giải:
Đáp án đúng là: B
CH3COOCH3 (methyl acetate) là ester.
Câu 2: Công thức cấu tạo của ethyl formate là
A. HCOOC2H5.
B. CH3COOCH3.
C. HCOOCH3.
D. C2H5COOH.
Hướng dẫn giải
Đáp án A
Ethyl formate tạo từ formic acid và ethanol.
Câu 3: Phản ứng thuỷ phân ester trong môi trường kiềm gọi là phản ứng
A. trùng hợp.
B. xà phòng hoá.
C. ester hoá.
D. cộng.
Giải thích: Thuỷ phân ester trong kiềm là phản ứng xà phòng hoá.
Vậy chọn đáp án B.
Câu 4: Phát biểu nào sai?
A. Chất béo là triester của glycerol.
B. Dầu thực vật thường ở thể lỏng.
C. Mỡ động vật chủ yếu chứa gốc acid béo không no.
D. Chất béo nhẹ hơn nước.
Đáp án: C
- A đúng, chất béo là triglyceride.
- C sai vì mỡ động vật chủ yếu chứa gốc acid béo no.`, [
  "mc | Chất nào sau đây là ester? | CH3COOH. | *CH3COOCH3. | C2H5OH. | CH3CHO. # CH3COOCH3 (methyl acetate) là ester.",
  "mc | Công thức cấu tạo của ethyl formate là | *HCOOC2H5. | CH3COOCH3. | HCOOCH3. | C2H5COOH. # Ethyl formate tạo từ formic acid và ethanol.",
  "mc | Phản ứng thuỷ phân ester trong môi trường kiềm gọi là phản ứng | trùng hợp. | *xà phòng hoá. | ester hoá. | cộng. # Thuỷ phân ester trong kiềm là phản ứng xà phòng hoá.",
  "mc | Phát biểu nào sai? | Chất béo là triester của glycerol. | Dầu thực vật thường ở thể lỏng. | *Mỡ động vật chủ yếu chứa gốc acid béo không no. | Chất béo nhẹ hơn nước. # - A đúng, chất béo là triglyceride.⏎- C sai vì mỡ động vật chủ yếu chứa gốc acid béo no.⏎(Thứ tự trong đề gốc: A. Chất béo là triester của glycerol; B. Dầu thực vật thường ở thể lỏng; C. Mỡ động vật chủ yếu chứa gốc acid béo không no; D. Chất béo nhẹ hơn nước)"], {
  boQua: ["ĐỀ ÔN TẬP HOÁ HỌC 12 – CÓ LỜI GIẢI CHI TIẾT"] });

mau("chép lại cả câu ở phần lời giải chi tiết", `ĐỀ KIỂM TRA 15 PHÚT
Câu 1. Số nguyên tố nhỏ nhất là
A. 0.\tB. 1.\tC. 2.\tD. 3.
Câu 2. Kết quả của 2³ là
A. 6.\tB. 8.\tC. 9.\tD. 5.
Câu 3. Số đối của 5 là số nào?
LỜI GIẢI CHI TIẾT
Câu 1. Số nguyên tố nhỏ nhất là
A. 0.\tB. 1.\tC. 2.\tD. 3.
Lời giải
Chọn C
Số 2 chỉ có hai ước là 1 và 2.
Câu 2. Kết quả của 2³ là
A. 6.\tB. 8.\tC. 9.\tD. 5.
Lời giải
Ta có 2³ = 2 × 2 × 2 = 8. Chọn B.
Câu 3. Số đối của 5 là số nào?
Đáp án: −5
Số đối của a là −a.`, [
  "mc | Số nguyên tố nhỏ nhất là | 0. | 1. | *2. | 3. # Số 2 chỉ có hai ước là 1 và 2.",
  "mc | Kết quả của 2³ là | 6. | *8. | 9. | 5. # Ta có 2³ = 2 × 2 × 2 = 8.",
  "num | Số đối của 5 là số nào? | −5 # Số đối của a là −a."], {
  boQua: ["ĐỀ KIỂM TRA 15 PHÚT"] });

mau("hai đề liền nhau, mỗi đề một bảng đáp án", `ĐỀ SỐ 1
Câu 1. 2 + 3 = ?
A. 4\tB. 5\tC. 6\tD. 7
Câu 2. 7 − 4 = ?
A. 3\tB. 2\tC. 1\tD. 4
ĐÁP ÁN
1. B\t2. A
ĐỀ SỐ 2
Câu 1. 4 + 4 = ?
A. 6\tB. 7\tC. 8\tD. 9
Câu 2. 9 − 3 = ?
A. 5\tB. 6\tC. 7\tD. 4
ĐÁP ÁN
1. C\t2. B`, [
  "mc | 2 + 3 = ? | 4 | *5 | 6 | 7",
  "mc | 7 − 4 = ? | *3 | 2 | 1 | 4",
  "mc | 4 + 4 = ? | 6 | 7 | *8 | 9",
  "mc | 9 − 3 = ? | 5 | *6 | 7 | 4"], {
  boQua: ["ĐỀ SỐ 1", "ĐỀ SỐ 2"] });

mau("câu xếp theo bài học, đáp án theo bài học", `BÀI 5: TỪ VÀ CẤU TẠO TỪ
Câu 1. Từ nào là từ ghép?
A. xinh xắn
B. xe đạp
C. long lanh
D. rì rào
Câu 2. Từ nào là từ láy?
A. bàn ghế
B. sách vở
C. lung linh
D. nhà cửa
BÀI 6: DẤU GẠCH NGANG
Câu 1. Dấu gạch ngang dùng để làm gì?
A. Kết thúc câu kể
B. Đánh dấu lời nói của nhân vật
C. Ngăn cách trạng ngữ
D. Kết thúc câu hỏi
ĐÁP ÁN
BÀI 5
1B 2C
BÀI 6
1B`, [
  "mc | Từ nào là từ ghép? | xinh xắn | *xe đạp | long lanh | rì rào",
  "mc | Từ nào là từ láy? | bàn ghế | sách vở | *lung linh | nhà cửa",
  "mc | Dấu gạch ngang dùng để làm gì? | Kết thúc câu kể | *Đánh dấu lời nói của nhân vật | Ngăn cách trạng ngữ | Kết thúc câu hỏi"], {
  boQua: ["BÀI 5: TỪ VÀ CẤU TẠO TỪ", "BÀI 6: DẤU GẠCH NGANG"] });

mau("Bài 1 gồm các câu 1., 2.; Bài 3 gồm các câu con a), b) có lựa chọn riêng", `Bài 1: (3 điểm) Khoanh vào chữ cái đặt trước câu trả lời đúng:
1. Số liền trước của 1 000 là:
A. 999\tB. 1 001\tC. 990\tD. 900
2. Trong các số 235; 532; 253; 352 số bé nhất là:
A. 235\tB. 532\tC. 253\tD. 352
Bài 2: (2 điểm) Tính nhẩm:
40 × 5 = ……\t\t600 : 3 = ……
Bài 3: Cho hình vuông ABCD có cạnh 6 cm.
a) Chu vi hình vuông là:
A. 12 cm\tB. 24 cm\tC. 36 cm\tD. 18 cm
b) Diện tích hình vuông là:
A. 12 cm²\tB. 24 cm²\tC. 36 cm²\tD. 18 cm²
Đáp án: a) B; b) C`, [
  "?mc | Số liền trước của 1 000 là: | 999 | 1 001 | 990 | 900",
  "?mc | Trong các số 235; 532; 253; 352 số bé nhất là: | 235 | 532 | 253 | 352",
  "essay | Tính nhẩm:⏎40 × 5 = …… ⇥ 600 : 3 = …… | 2đ",
  "mc | Cho hình vuông ABCD có cạnh 6 cm.⏎Chu vi hình vuông là: | 12 cm | *24 cm | 36 cm | 18 cm",
  "mc | Cho hình vuông ABCD có cạnh 6 cm.⏎Diện tích hình vuông là: | 12 cm² | 24 cm² | *36 cm² | 18 cm²"], {
  boQua: ["Bài 1: (3 điểm) Khoanh vào chữ cái đặt trước câu trả lời đúng:"] });

mau("tự luận không đánh số, đánh số 1., 2.", `B. TẬP LÀM VĂN (8 điểm)
Đề bài: Tả một loài cây mà em yêu thích.
II. TỰ LUẬN
1. (1 điểm) Tính giá trị biểu thức 25 × 4 + 130.
2. (2 điểm) Tìm x, biết x + 125 = 300.
3. Một hình vuông có chu vi 36 cm. Tính diện tích hình vuông đó.`, [
  "essay | Tả một loài cây mà em yêu thích. | 8đ",
  "essay | Tính giá trị biểu thức 25 × 4 + 130. | 1đ",
  "essay | Tìm x, biết x + 125 = 300. | 2đ",
  "essay | Một hình vuông có chu vi 36 cm. Tính diện tích hình vuông đó. | 1đ"], {
  boQua: ["B. TẬP LÀM VĂN (8 điểm)", "II. TỰ LUẬN"] });

mau("bảng đáp án đúng/sai, mỗi ô bốn ý", `PHẦN II
Câu 1. Cho tam giác đều cạnh 6 cm.
a) Chu vi là 18 cm.
b) Diện tích là 36 cm².
c) Mỗi góc bằng 60°.
d) Có đúng hai trục đối xứng.
Câu 2. Cho số 2 540.
a) Là số chẵn.
b) Chia hết cho 3.
c) Chia hết cho 5.
d) Là số nguyên tố.
ĐÁP ÁN
Câu\t1\t2
Đáp án\ta) Đ\ta) Đ
\tb) S\tb) S
\tc) Đ\tc) Đ
\td) S\td) S`, [
  "tf4 | Cho tam giác đều cạnh 6 cm. | Chu vi là 18 cm. Đ | Diện tích là 36 cm². S | Mỗi góc bằng 60°. Đ | Có đúng hai trục đối xứng. S",
  "tf4 | Cho số 2 540. | Là số chẵn. Đ | Chia hết cho 3. S | Chia hết cho 5. Đ | Là số nguyên tố. S"], {
  boQua: ["PHẦN II"] });

mau("bảng đáp án đúng/sai, mỗi hàng một ý", `Câu 1. Cho tam giác đều cạnh 6 cm.
a) Chu vi là 18 cm.
b) Diện tích là 36 cm².
c) Mỗi góc bằng 60°.
d) Có đúng hai trục đối xứng.
Câu 2. Cho số 2 540.
a) Là số chẵn.
b) Chia hết cho 3.
c) Chia hết cho 5.
d) Là số nguyên tố.
BẢNG ĐÁP ÁN
Câu\t1\t2
a)\tĐ\tĐ
b)\tS\tS
c)\tĐ\tĐ
d)\tS\tS`, [
  "tf4 | Cho tam giác đều cạnh 6 cm. | Chu vi là 18 cm. Đ | Diện tích là 36 cm². S | Mỗi góc bằng 60°. Đ | Có đúng hai trục đối xứng. S",
  "tf4 | Cho số 2 540. | Là số chẵn. Đ | Chia hết cho 3. S | Chia hết cho 5. Đ | Là số nguyên tố. S"]);

mau("đáp án đúng/sai viết 1a Đ, 1b S", `Câu 1. Cho tam giác đều cạnh 6 cm.
a) Chu vi là 18 cm.
b) Diện tích là 36 cm².
c) Mỗi góc bằng 60°.
d) Có đúng hai trục đối xứng.
Câu 2. Cho số 2 540.
a) Là số chẵn.
b) Chia hết cho 3.
c) Chia hết cho 5.
d) Là số nguyên tố.
ĐÁP ÁN: 1a Đ, 1b S, 1c Đ, 1d S
2a-Đ 2b-S 2c-Đ 2d-S`, [
  "tf4 | Cho tam giác đều cạnh 6 cm. | Chu vi là 18 cm. Đ | Diện tích là 36 cm². S | Mỗi góc bằng 60°. Đ | Có đúng hai trục đối xứng. S",
  "tf4 | Cho số 2 540. | Là số chẵn. Đ | Chia hết cho 3. S | Chia hết cho 5. Đ | Là số nguyên tố. S"]);

mau("nhãn a/ b/, bảng đáp án dán ra mỗi ô một dòng", `1/ Từ nào là động từ?
a/ xanh
b/ chạy
c/ nhà
d/ đẹp
2/ Từ nào là tính từ?
a/ ăn
b/ học
c/ cao
d/ bàn
Câu
1
2
Đáp án
B
C`, [
  "mc | Từ nào là động từ? | xanh | *chạy | nhà | đẹp",
  "mc | Từ nào là tính từ? | ăn | học | *cao | bàn"]);

mau("nhãn a. b. c. d., Đáp án: b", `1) Từ nào là động từ?
a. xanh
b. chạy
c. nhà
d. đẹp
Đáp án: b
2) Từ nào là tính từ?
a. ăn    b. học    c. cao    d. bàn
Đáp án: c
3) Câu "Bé ngủ." có mấy từ?
a. 1
b. 2
c. 3
Đáp án: b`, [
  "mc | Từ nào là động từ? | xanh | *chạy | nhà | đẹp",
  "mc | Từ nào là tính từ? | ăn | học | *cao | bàn",
  "mc | Câu \"Bé ngủ.\" có mấy từ? | 1 | *2 | 3"]);

mau("câu không đánh số có lựa chọn, dòng 1B 2C 3B không có tên mục", `TRƯỜNG TIỂU HỌC HOA MAI
PHIẾU BÀI TẬP TUẦN 12
Khoanh vào đáp án đúng.
Con vật nào biết bay?
A. Cá
B. Chim
C. Mèo
D. Chó
Con vật nào sống dưới nước? A. Gà B. Vịt C. Cá D. Thỏ
Quả nào có vị chua?

A. Chuối
B. Chanh

C. Mít
D. Na
1B 2C 3B`, [
  "mc | Con vật nào biết bay? | Cá | *Chim | Mèo | Chó",
  "mc | Con vật nào sống dưới nước? | Gà | Vịt | *Cá | Thỏ",
  "mc | Quả nào có vị chua? | Chuối | *Chanh | Mít | Na"], {
  boQua: ["TRƯỜNG TIỂU HỌC HOA MAI", "PHIẾU BÀI TẬP TUẦN 12", "Khoanh vào đáp án đúng."] });

mau("câu không đánh số, có đáp án, cách nhau dòng trống", `Thủ đô của Pháp là gì?
Đáp án: Pa-ri

Số liền sau của 99 là số nào?
Đáp án: 100

Từ nào là động từ?
A. xanh
B. chạy
C. nhà

Một tuần có mấy ngày?
Đáp án: 7 ngày`, [
  "fill | Thủ đô của Pháp là gì? ___ | Pa-ri",
  "num | Số liền sau của 99 là số nào? | 100",
  "?mc | Từ nào là động từ? | xanh | chạy | nhà",
  "num | Một tuần có mấy ngày? | 7 ngày"]);

mau("một câu không đánh số, chưa có đáp án", `Thủ đô của Việt Nam là gì?
A. Huế
B. Hà Nội
C. Đà Nẵng
D. Cần Thơ`, [
  "?mc | Thủ đô của Việt Nam là gì? | Huế | Hà Nội | Đà Nẵng | Cần Thơ"]);

mau("đề Word xen câu viết theo mẫu của app", `# Phép cộng
345 678 + 254 322 = ?
* 600 000
- 590 000
- 599 990

Câu 2. 25 × 4 = ?
A. 90
B. 100
C. 110
D. 120
Đáp án: B

Câu 3. 1 000 000 − 456 789 = [543211|543 211]

Câu 4. Sợi dây dài 2 m, cắt đi 0,75 m. Còn lại bao nhiêu mét?
Đáp số: 1,25 m

# Viết
Tự luận: Viết 3 đến 5 câu kể về một việc tốt bạn đã làm.
+ Viết đủ 3 đến 5 câu, đúng chủ đề (1)
> Gợi ý: Nói bạn đã làm việc gì.

Dòng này của mẫu app nhưng thiếu đáp án`, [
  "mc | 345 678 + 254 322 = ? | *600 000 | 590 000 | 599 990",
  "mc | 25 × 4 = ? | 90 | *100 | 110 | 120",
  "fill | 1 000 000 − 456 789 = ___ | 543211 / 543 211",
  "num | Sợi dây dài 2 m, cắt đi 0,75 m. Còn lại bao nhiêu mét? | 1,25 m",
  "essay | Viết 3 đến 5 câu kể về một việc tốt bạn đã làm. | 1đ # Gợi ý: Nói bạn đã làm việc gì."], {
  boQua: ["Dòng này của mẫu app nhưng thiếu đáp án"] });

mau("mẫu của app, câu nọ liền câu kia không có dòng trống", `Câu 1. 5 + 3 = ?
* 8
- 7
- 9
Câu 2. 4 tấn = [4000] kg
Câu 3. Số nào chẵn?
- 5
* 6
- 7
Câu 4. Đúng: Hình vuông có 4 góc vuông.
Câu 5. Hình tam giác có bốn cạnh. Đúng hay sai?
Đáp án: Sai`, [
  "mc | 5 + 3 = ? | *8 | 7 | 9",
  "fill | 4 tấn = ___ kg | 4000",
  "mc | Số nào chẵn? | 5 | *6 | 7",
  "tf | Hình vuông có 4 góc vuông. | Đ",
  "tf | Hình tam giác có bốn cạnh. Đúng hay sai? | S"]);

mau("lựa chọn trống, nhiều đáp án đúng, ba ý đúng/sai, đáp án không khớp, đáp án là chữ của lựa chọn", `Câu 1. Hình nào là hình thoi?
A.
B.
C.
D.
Đáp án: A
Câu 2. Số nào chia hết cho 2?
*A. 12
B. 15
*C. 18
D. 7
Câu 3. Số nào chia hết cho 3?
A. 12
B. 15
C. 10
D. 7
Đáp án: A, B
Câu 4. Đúng ghi Đ, sai ghi S:
a) 5 > 3
b) 2 > 9
c) 7 = 7
Đáp án: Đ, S, Đ
Câu 5. Tỉnh nào giáp biển?
A. Hà Nội
B. Quảng Ninh
C. Lào Cai
D. Cả A và B đều đúng
Đáp án: E
Câu 6. Số nào lớn nhất?
A. 12
B. 15
C. 9
D. 7
Đáp án: 15
Câu 7. Số nào bé nhất?
A. 12
*B. 15
C. 9
D. 7
Đáp án: D`, [
  "! lựa chọn A, B, C, D đang trống (hình, công thức trong Word không dán theo được): gõ thêm chữ cho lựa chọn",
  "! câu ghi nhiều đáp án đúng; app chỉ chấm câu có một đáp án đúng",
  "! câu ghi nhiều đáp án đúng; app chỉ chấm câu có một đáp án đúng",
  "! câu đúng/sai nhiều ý cần đúng 4 ý (đang có 3)",
  "?mc | Tỉnh nào giáp biển? | Hà Nội | Quảng Ninh | Lào Cai | Cả “Hà Nội” và “Quảng Ninh” đều đúng",
  "mc | Số nào lớn nhất? | 12 | *15 | 9 | 7",
  "mc | Số nào bé nhất? | 12 | 15 | 9 | *7"], {
  loi: ["câu 7: đáp án ghi ở hai chỗ khác nhau (B, D): app lấy D"] });

mau("chép từ trang ôn thi: mã câu, dòng trống giữa các dòng, Phương pháp:, Cách giải:, x = 25, HD:", `Câu 1 [654321]: Số 12 345 đọc là:

A. Mười hai nghìn ba trăm bốn mươi lăm

B. Một nghìn hai trăm ba mươi tư

C. Mười hai nghìn ba trăm năm mươi tư

D. Một trăm hai mươi ba nghìn

Phương pháp:

Đọc các chữ số từ hàng cao đến hàng thấp.

Cách giải:

Số 12 345 đọc là: Mười hai nghìn ba trăm bốn mươi lăm.

Chọn A.

Câu 2: [2D1Y1-1] Hàm số y = x² đồng biến trên khoảng nào?

A. (−∞; 0)

B. (0; +∞)

C. (−∞; +∞)

D. (−1; 1)

Phương pháp giải:

Xét dấu đạo hàm.

Lời giải chi tiết:

y′ = 2x > 0 khi x > 0.

Đáp án cần chọn là: B

Câu 3: Tìm x, biết x + 15 = 40.

Đáp án: x = 25

Câu 4: Từ nào viết đúng?

A. xắp xếp   B. sắp xếp   C. sắp sếp   D. xắp sếp

HD: tiếng đầu viết s, tiếng sau viết x.

Chọn đáp án đúng là B`, [
  "mc | Số 12 345 đọc là: | *Mười hai nghìn ba trăm bốn mươi lăm | Một nghìn hai trăm ba mươi tư | Mười hai nghìn ba trăm năm mươi tư | Một trăm hai mươi ba nghìn # Đọc các chữ số từ hàng cao đến hàng thấp.⏎Số 12 345 đọc là: Mười hai nghìn ba trăm bốn mươi lăm.",
  "mc | Hàm số y = x² đồng biến trên khoảng nào? | (−∞; 0) | *(0; +∞) | (−∞; +∞) | (−1; 1) # Xét dấu đạo hàm.⏎y′ = 2x > 0 khi x > 0.",
  "num | Tìm x, biết x + 15 = 40. | 25",
  "mc | Từ nào viết đúng? | xắp xếp | *sắp xếp | sắp sếp | xắp sếp # tiếng đầu viết s, tiếng sau viết x."]);

mau("danh sách tự đánh số của Word (1., A. rồi tab), Câu trả lời đúng: C, Phương án đúng là B", `1.\tCon vật nào biết bay?
A.\tCá
B.\tChim
C.\tMèo
D.\tChó
2.\tCon vật nào sống dưới nước?
a.\tGà
b.\tVịt
c.\tCá
d.\tThỏ
Câu trả lời đúng: C
3.\tQuả nào có vị chua?
A.
Chuối
B.
Chanh
C.
Mít
D.
Na
Phương án đúng là B`, [
  "?mc | Con vật nào biết bay? | Cá | Chim | Mèo | Chó",
  "mc | Con vật nào sống dưới nước? | Gà | Vịt | *Cá | Thỏ",
  "mc | Quả nào có vị chua? | Chuối | *Chanh | Mít | Na"]);

mau("phiếu ôn tập lớp 4: Bài 1 là lời dặn, 4 giờ = … phút, hai phép tính cách nhau bằng tab, dòng chấm", `Họ và tên:……………………………..Lớp 4….
PHIẾU ÔN TẬP CUỐI TUẦN 15
PHẦN I: TRẮC NGHIỆM
Bài 1. Khoanh vào chữ đặt trước câu trả lời đúng
Câu 1: Kết quả của phép tính 12 × 11 là:
A. 122          B. 132          C. 112         D. 123
Câu 2: 4 giờ = … phút
A. 240          B. 400          C. 24          D. 120
PHẦN II: TỰ LUẬN
Bài 1. Đặt tính rồi tính
123 × 45\t\t\t2 480 : 24
………………\t\t\t………………
………………\t\t\t………………
Bài 2. Tìm x:
a. x : 11 = 25\t\t\t\tb. x × 15 = 3 045
……………………………………………………………………………………….
Bài 3. Một ô tô chở 27 thùng hàng, mỗi thùng nặng 35 kg. Hỏi ô tô đó chở tất cả bao nhiêu ki-lô-gam hàng?
Bài giải
……………………………………………………………………………………….
……………………………………………………………………………………….`, [
  "?mc | Kết quả của phép tính 12 × 11 là: | 122 | 132 | 112 | 123",
  "?mc | 4 giờ = … phút | 240 | 400 | 24 | 120",
  "essay | Đặt tính rồi tính⏎123 × 45 ⇥ 2 480 : 24 | 1đ",
  "essay | Tìm x:⏎a. x : 11 = 25 ⇥ b. x × 15 = 3 045 | 1đ",
  "essay | Một ô tô chở 27 thùng hàng, mỗi thùng nặng 35 kg. Hỏi ô tô đó chở tất cả bao nhiêu ki-lô-gam hàng? | 1đ"], {
  boQua: ["Họ và tên:……………………………..Lớp 4….", "PHIẾU ÔN TẬP CUỐI TUẦN 15", "PHẦN I: TRẮC NGHIỆM", "Bài 1. Khoanh vào chữ đặt trước câu trả lời đúng", "PHẦN II: TỰ LUẬN"] });

mau("câu con a), b) có lựa chọn, bảng đáp án ghi Câu 1: a) A, b) B", `Câu 1. Khoanh vào chữ đặt trước câu trả lời đúng:
a) Số 45 278 có chữ số 5 ở hàng nào?
A. Hàng nghìn\tB. Hàng trăm\tC. Hàng chục\tD. Hàng đơn vị
b) Số liền sau của 999 là:
A. 998\tB. 1 000\tC. 1 001\tD. 990
Câu 2. 3 + 4 = ?
A. 6\tB. 7\tC. 8\tD. 9
ĐÁP ÁN
Câu 1: a) A, b) B
Câu 2: B`, [
  "mc | Số 45 278 có chữ số 5 ở hàng nào? | *Hàng nghìn | Hàng trăm | Hàng chục | Hàng đơn vị",
  "mc | Số liền sau của 999 là: | 998 | *1 000 | 1 001 | 990",
  "mc | 3 + 4 = ? | 6 | *7 | 8 | 9"], {
  boQua: ["Khoanh vào chữ đặt trước câu trả lời đúng:"] });

mau("bảng nối hai cột, ô vuông Đ S, phương trình có mũi tên, câu hỏi đánh số trong một câu, nối theo mẫu của app", `Câu 1. Nối mỗi phép tính ở cột A với kết quả ở cột B:
Cột A\tCột B
1. 12 × 3\ta. 45
2. 9 × 5\tb. 36
3. 8 × 7\tc. 56
Câu 2. Đúng ghi Đ, sai ghi S vào ô trống:
☐ 5 tạ = 500 kg
☐ 2 giờ = 100 phút
☐ 3 m² = 300 dm²
☐ 1 thế kỉ = 10 năm
Câu 3. Hoàn thành các phương trình hoá học sau:
Fe + HCl → FeCl2 + ……
Na + H2O → NaOH + ……

Câu 4. Trả lời các câu hỏi:
1. Bài văn tả con vật nào?
2. Con vật ấy có gì đáng yêu?
3. Vì sao bạn nhỏ quý nó?

Câu 5. Nối phép tính với kết quả.
12 × 3 -> 36
9 × 5 -> 45

Câu 6. Viết tiếp vào chỗ chấm: 5; 10; 15; ……; ……
Câu 7. Tính nhẩm: 40 × 5 = ……
Đáp án: 200`, [
  "?text | Nối mỗi phép tính ở cột A với kết quả ở cột B:⏎Cột A ⇥ Cột B⏎1. 12 × 3 ⇥ a. 45⏎2. 9 × 5 ⇥ b. 36⏎3. 8 × 7 ⇥ c. 56",
  "?tf4 | Đúng ghi Đ, sai ghi S vào ô trống: | 5 tạ = 500 kg | 2 giờ = 100 phút | 3 m² = 300 dm² | 1 thế kỉ = 10 năm",
  "?text | Hoàn thành các phương trình hoá học sau:⏎Fe + HCl → FeCl2 + ……⏎Na + H2O → NaOH + ……",
  "?text | Trả lời các câu hỏi:⏎1. Bài văn tả con vật nào?⏎2. Con vật ấy có gì đáng yêu?⏎3. Vì sao bạn nhỏ quý nó?",
  "match | Nối phép tính với kết quả. | 12 × 3 → 36, 9 × 5 → 45",
  "?text | Viết tiếp vào chỗ chấm: 5; 10; 15; ……; ……",
  "fill | Tính nhẩm: 40 × 5 = ___ | 200"]);

mau("đáp án bằng lời: Năm 1954, câu hỏi mở (Kể tên …) thành tự luận, đáp án trong ngoặc cuối đề bài", `Câu 1: Ai là người đọc bản Tuyên ngôn Độc lập ngày 2/9/1945?
A. Võ Nguyên Giáp
B. Hồ Chí Minh
C. Trường Chinh
D. Phạm Văn Đồng
Đáp án: B. Hồ Chí Minh
Giải thích: Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập.
Câu 2: Chiến thắng Điện Biên Phủ diễn ra vào năm nào?
Đáp án: Năm 1954.
Câu 3: Kể tên hai anh hùng nhỏ tuổi mà em biết.
Trả lời: Kim Đồng, Lê Văn Tám.
Câu 4: Thủ đô nước ta là thành phố nào? (Đáp án: Hà Nội)
Câu 5: 15% của 200 là bao nhiêu?
Đáp án: 30
Câu 6: Tỉ số phần trăm của 12 và 48 là bao nhiêu?
Đáp án: 25%`, [
  "mc | Ai là người đọc bản Tuyên ngôn Độc lập ngày 2/9/1945? | Võ Nguyên Giáp | *Hồ Chí Minh | Trường Chinh | Phạm Văn Đồng # Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập.",
  "fill | Chiến thắng Điện Biên Phủ diễn ra vào năm nào? ___ | Năm 1954. / 1954",
  "essay | Kể tên hai anh hùng nhỏ tuổi mà em biết. | 1đ # Kim Đồng, Lê Văn Tám.",
  "fill | Thủ đô nước ta là thành phố nào? ___ | Hà Nội",
  "num | 15% của 200 là bao nhiêu? | 30",
  "num | Tỉ số phần trăm của 12 và 48 là bao nhiêu? | 25 %"]);

mau("đáp án là chữ cái mà câu không có lựa chọn (hình, nhãn không dán theo): báo ở thẻ; Đáp án: B. 56, C. Mác; một phát biểu có Đáp án: Đ", `Câu 1. Hình nào dưới đây là hình vuông?
Đáp án: C
Câu 2. Những số nào chia hết cho 9?
54
56
63
Đáp án: A, C
Câu 3. 7 × 8 bằng bao nhiêu?
Đáp án: B. 56
Câu 4. Chu vi hình vuông cạnh 14 cm là bao nhiêu?
Đáp án: D) 56 cm
Câu 5. Ai viết bộ “Tư bản”?
Đáp án: C. Mác
Câu 6. Hình vuông có 4 góc vuông.
Đáp án: Đ
Câu 7. Số 1 là số chẵn.
Đáp án: S
Câu 8. Kí hiệu của diện tích là chữ nào?
Đáp án: S
Câu 9. Chữ cái đứng sau A là chữ ……
Đáp án: B
Câu 10. Người có nhóm máu nào nhận được mọi nhóm máu?
Đáp án: AB`, [
  "fill | Hình nào dưới đây là hình vuông? ___ | C",
  "fill | Những số nào chia hết cho 9?⏎54⏎56⏎63 ___ | A, C",
  "num | 7 × 8 bằng bao nhiêu? | 56",
  "num | Chu vi hình vuông cạnh 14 cm là bao nhiêu? | 56 cm",
  "fill | Ai viết bộ “Tư bản”? ___ | C. Mác / Mác",
  "tf | Hình vuông có 4 góc vuông. | Đ",
  "tf | Số 1 là số chẵn. | S",
  "fill | Kí hiệu của diện tích là chữ nào? ___ | S",
  "fill | Chữ cái đứng sau A là chữ ___ | B",
  "fill | Người có nhóm máu nào nhận được mọi nhóm máu? ___ | AB"],
{ loi: ["câu 1: đáp án là chữ C mà không thấy lựa chọn nào: ghi các lựa chọn thành dòng A., B., C. trong ô chữ (hình trong Word không dán theo được)",
  "câu 2: đáp án là chữ A, C mà không thấy lựa chọn nào: ghi các lựa chọn thành dòng A., B., C. trong ô chữ (hình trong Word không dán theo được)"] });

mau("đề Tiếng Anh: lời dặn là đề bài của câu chỉ có lựa chọn, bài điền từ, KEYS: 1B – 2B", `Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation in each of the following questions.
Question 1. A. books\tB. pens\tC. maps\tD. cats
Question 2. A. watched\tB. needed\tC. stopped\tD. washed
Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct word that best fits each of the numbered blanks from 3 to 5.
Tet is the most important festival (3) ______ Viet Nam. Families often (4) ______ their houses before Tet. Children are happy (5) ______ they get lucky money.
Question 3. A. at\tB. in\tC. on\tD. of
Question 4. A. clean\tB. cook\tC. sell\tD. leave
Question 5. A. but\tB. because\tC. so\tD. although
Question 6. The correct word for “thư viện” is ______.
A. library\tB. museum\tC. station\tD. market
The correct answer is A
KEYS: 1B – 2B – 3B – 4A – 5B`, [
  "mc | Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation in each of the following questions. | books | *pens | maps | cats",
  "mc | Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation in each of the following questions. | watched | *needed | stopped | washed",
  "mc | Question 3 | at | *in | on | of ~d1",
  "mc | Question 4 | *clean | cook | sell | leave ~d1",
  "mc | Question 5 | but | *because | so | although ~d1",
  "mc | The correct word for “thư viện” is ______. | *library | museum | station | market"], {
  doan: ["Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct word that best fits each of the numbered blanks from 3 to 5.⏎Tet is the most important festival (3) ______ Viet Nam. Families often (4) ______ their houses before Tet. Children are happy (5) ______ they get lucky money."] });

mau("câu True/False theo đoạn đọc, KEY 1. T 2. F, câu đánh số không có chữ Câu", `I. Read the passage and decide whether the statements are true (T) or false (F).
My name is Linh. I live in Da Nang with my parents. Every morning I walk to school with my sister. We like swimming at the weekend.
1. Linh lives in Da Nang.
2. Linh goes to school by bus.
3. Linh and her sister like swimming.
II. Choose the best answer.
4. My father ______ a doctor.
A. am\tB. is\tC. are
5. She ______ up at six every day.
A. gets\tB. get\tC. getting
KEY
1. T\t2. F\t3. T
4. B\t5. A`, [
  "tf | Linh lives in Da Nang. | Đ ~d1",
  "tf | Linh goes to school by bus. | S ~d1",
  "tf | Linh and her sister like swimming. | Đ ~d1",
  "mc | My father ______ a doctor. | am | *is | are",
  "mc | She ______ up at six every day. | *gets | get | getting"], {
  boQua: ["II. Choose the best answer."],
  doan: ["Read the passage and decide whether the statements are true (T) or false (F).⏎My name is Linh. I live in Da Nang with my parents. Every morning I walk to school with my sister. We like swimming at the weekend."] });

mau("bảng đáp án có ô Câu 1, Câu 2; tên người C. Mác trong lựa chọn; A.1905 viết liền", `Câu 1: Ai là tác giả của “Tuyên ngôn của Đảng Cộng sản”?
A. V. I. Lê-nin B. C. Mác C. Ph. Ăng-ghen D. C. Mác và Ph. Ăng-ghen
Câu 2: Cách mạng tháng Mười Nga thắng lợi năm nào?
A.1905 B.1914 C.1917 D.1918
Câu 3: Ngày 19 tháng 8 năm 1945 diễn ra sự kiện nào?
A. Tổng khởi nghĩa thắng lợi ở Hà Nội
B. Bác Hồ đọc Tuyên ngôn Độc lập
C. Ký Hiệp định Giơ-ne-vơ
D. Chiến thắng Điện Biên Phủ
BẢNG ĐÁP ÁN
Câu 1\tCâu 2\tCâu 3
D\tC\tA
Điểm\t0,5\t0,5`, [
  "mc | Ai là tác giả của “Tuyên ngôn của Đảng Cộng sản”? | V. I. Lê-nin | C. Mác | Ph. Ăng-ghen | *C. Mác và Ph. Ăng-ghen",
  "mc | Cách mạng tháng Mười Nga thắng lợi năm nào? | 1905 | 1914 | *1917 | 1918",
  "mc | Ngày 19 tháng 8 năm 1945 diễn ra sự kiện nào? | *Tổng khởi nghĩa thắng lợi ở Hà Nội | Bác Hồ đọc Tuyên ngôn Độc lập | Ký Hiệp định Giơ-ne-vơ | Chiến thắng Điện Biên Phủ"], {
  boQua: ["Điểm\t0,5\t0,5"] });

mau("câu không đánh số, bảng đáp án đủ từng câu", `Con vật nào biết bay?
A. Cá
B. Chim
C. Mèo
D. Chó

Con vật nào sống dưới nước?
A. Gà\tB. Vịt\tC. Cá\tD. Thỏ

Quả nào có vị chua?
A. Chuối
B. Chanh
C. Mít
D. Na

Câu\t1\t2\t3
Đáp án\tB\tC\tB`, [
  "mc | Con vật nào biết bay? | Cá | *Chim | Mèo | Chó",
  "mc | Con vật nào sống dưới nước? | Gà | Vịt | *Cá | Thỏ",
  "mc | Quả nào có vị chua? | Chuối | *Chanh | Mít | Na"]);

mau("câu không đánh số, bảng đáp án nhiều hơn số câu đọc được: hỏi lại, không ghép lệch", `Một giờ có bao nhiêu phút?

Con vật nào biết bay?
A. Cá
B. Chim
C. Mèo
D. Chó

Con vật nào sống dưới nước?
A. Gà\tB. Vịt\tC. Cá\tD. Thỏ

Câu\t1\t2\t3
Đáp án\t60\tB\tC`, [
  "?mc | Con vật nào biết bay? | Cá | Chim | Mèo | Chó",
  "?mc | Con vật nào sống dưới nước? | Gà | Vịt | Cá | Thỏ"], {
  boQua: ["Một giờ có bao nhiêu phút?", "Đáp án câu 1: 60", "Đáp án câu 2: B", "Đáp án câu 3: C"] });

mau("mục đáp án bằng chữ: 1-loss, nhiều đáp án trên một dòng, explanation", `I. Give the correct form of the words in brackets.
1. The …… (lose) of forests is a serious problem for wild animals.
2. We need a clear …… (explain) of the new rule.
3. She sings …… (beautiful).
II. Complete the second sentence.
4. Mai is taller than Lan.
→ Lan is ……
5. My house has four rooms.
→ There ……
III. Choose the best answer.
6. He ______ TV now.
A. watches\tB. is watching\tC. watch
ANSWER KEY
1-loss
2. explanation
3. beautifully\t4. shorter than Mai\t5. are four rooms in my house
6. B`, [
  "fill | The ___ (lose) of forests is a serious problem for wild animals. | loss",
  "fill | We need a clear ___ (explain) of the new rule. | explanation",
  "fill | She sings ___ (beautiful). | beautifully",
  "fill | Mai is taller than Lan.⏎→ Lan is ___ | shorter than Mai",
  "fill | My house has four rooms.⏎→ There ___ | are four rooms in my house",
  "mc | He ______ TV now. | watches | *is watching | watch"], {
  boQua: ["I. Give the correct form of the words in brackets.", "II. Complete the second sentence.", "III. Choose the best answer."] });

mau("lựa chọn nhắc tới lựa chọn khác: Cả A, B, C đều đúng, Cả A và C, Cả ba ý trên; A và B là tên điểm; lời giải nhắc chữ A, B, C", `Câu 1. Tỉnh nào của nước ta giáp biển?
A. Quảng Ninh
B. Thanh Hoá
C. Bến Tre
D. Cả A, B, C đều đúng
Đáp án: D
Câu 2. Số nào chia hết cho 2?
A. 12\tB. 15\tC. 18\tD. Cả A và C
Đáp án: D
Câu 3. Việc làm nào bảo vệ môi trường nước?
A. Không vứt rác xuống sông
B. Trồng cây ven hồ
C. Dùng nước tiết kiệm
D. Cả ba ý trên
Đáp án: D
Câu 4. Hai điểm nào nằm trên đường tròn?
A. A và B
B. B và C
C. A và C
D. A, B và C
Đáp án: A
Câu 5. Phát biểu nào đúng?
A. Chất béo là triester của glycerol với acid béo, có trong dầu thực vật và mỡ động vật mà ta ăn hằng ngày.
B. Dầu thực vật thường ở thể lỏng.
C. Mỡ động vật chủ yếu chứa gốc acid béo không no.
D. A và B đúng
Đáp án: D
Lời giải: C sai vì mỡ động vật chủ yếu chứa gốc acid béo no.
Câu 6. Phát biểu nào sai?
A. Số 0 là số tự nhiên.
B. Số 1 là số nguyên tố.
C. Số 2 là số chẵn.
D. Không có đáp án nào đúng
Đáp án: B
Giải thích: A đúng, C đúng. B sai vì số nguyên tố lớn hơn 1.
Câu 7. Which animal can fly?
A. a bird
B. a bat
C. a fish
D. Both A and B
Key: D
Câu 8. Từ nào là từ láy?
A. lung linh
B. xinh xắn
C. Tất cả các đáp án trên đều đúng
Đáp án: C`, [
  "mc | Tỉnh nào của nước ta giáp biển? | Quảng Ninh | Thanh Hoá | Bến Tre | *Tất cả các đáp án còn lại đều đúng",
  "mc | Số nào chia hết cho 2? | 12 | 15 | 18 | *Cả “12” và “18”",
  "mc | Việc làm nào bảo vệ môi trường nước? | Không vứt rác xuống sông | Trồng cây ven hồ | Dùng nước tiết kiệm | *Cả ba ý còn lại",
  "mc | Hai điểm nào nằm trên đường tròn? | *A và B | B và C | A và C | A, B và C",
  "mc | Phát biểu nào đúng? | Chất béo là triester của glycerol với acid béo, có trong dầu thực vật và mỡ động vật mà ta ăn hằng ngày. | Dầu thực vật thường ở thể lỏng. | Mỡ động vật chủ yếu chứa gốc acid béo không no. | *A và B đúng # C sai vì mỡ động vật chủ yếu chứa gốc acid béo no.⏎(Thứ tự trong đề gốc: A. Chất béo là triester của glycerol với acid béo, có trong dầu thực vật và mỡ động vật mà ta ăn hằng ngày; B. Dầu thực vật thường ở thể lỏng; C. Mỡ động vật chủ yếu chứa gốc acid béo không no; D. A và B đúng)",
  "mc | Phát biểu nào sai? | Số 0 là số tự nhiên. | *Số 1 là số nguyên tố. | Số 2 là số chẵn. | Không có đáp án nào đúng # A đúng, C đúng. B sai vì số nguyên tố lớn hơn 1.⏎(Thứ tự trong đề gốc: A. Số 0 là số tự nhiên; B. Số 1 là số nguyên tố; C. Số 2 là số chẵn; D. Không có đáp án nào đúng)",
  "mc | Which animal can fly? | a bird | a bat | a fish | *Both “a bird” and “a bat”",
  "mc | Từ nào là từ láy? | lung linh | xinh xắn | *Tất cả các đáp án còn lại đều đúng"], {
  loi: ["câu 5: lựa chọn D nhắc tới chữ của lựa chọn khác. Khi làm bài app xáo các lựa chọn, nên thay các chữ A, B… đó bằng nội dung của lựa chọn"] });

mau("All of the above, None of the above", `Question 1. Which of these is a fruit?
A. an apple
B. a banana
C. a mango
D. All of the above
Key: D
Question 2. Which word is a verb?
A. table
B. chair
C. window
D. None of the above
Key: D`, [
  "mc | Which of these is a fruit? | an apple | a banana | a mango | *All of the other answers",
  "mc | Which word is a verb? | table | chair | window | *None of the other answers"]);

mau("số: ngăn hàng nghìn bằng dấu chấm, số thập phân, phân số, số âm, sai số, cm2, hai cách viết", `Câu 1. Ba quyển vở giá bao nhiêu tiền?
Đáp án: 1.200 đồng
Câu 2. 10 : 4 bằng bao nhiêu?
Đáp án: 2.5
Câu 3. Phân số chỉ ba phần tư là phân số nào?
Đáp án: 3/4
Câu 4. Lúc 5 giờ sáng, nhiệt độ ở Sa Pa là bao nhiêu?
Đáp án: −2 °C
Câu 5. Bàn học dài bao nhiêu mét?
Đáp án: 1,2 ± 0,05 m
Câu 6. (−25) + 17 = ……
Đáp án: −8
Câu 7. Diện tích hình vuông cạnh 5 cm là bao nhiêu?
Đáp án 25 cm2
Câu 8. 12 500 + 1 500 = ……
Đáp án: 14 000|14000`, [
  "num | Ba quyển vở giá bao nhiêu tiền? | 1200 đồng",
  "num | 10 : 4 bằng bao nhiêu? | 2,5",
  "num | Phân số chỉ ba phần tư là phân số nào? | 3/4",
  "num | Lúc 5 giờ sáng, nhiệt độ ở Sa Pa là bao nhiêu? | −2 °C",
  "num | Bàn học dài bao nhiêu mét? | 1,2 ± 0,05 m",
  "num | (−25) + 17 = …… | −8",
  "num | Diện tích hình vuông cạnh 5 cm là bao nhiêu? | 25 cm²",
  "fill | 12 500 + 1 500 = ___ | 14 000 / 14000"]);

mau("bảng đáp án thiếu một ô: không đoán ô nào của câu nào", `Câu 1. 2 + 2 = ?
A. 3\tB. 4\tC. 5\tD. 6
Câu 2. 3 + 3 = ?
A. 6\tB. 7\tC. 8\tD. 9
Câu 3. 4 + 4 = ?
A. 6\tB. 7\tC. 8\tD. 9
Câu\t1\t2\t3
Đáp án\tB\tC`, [
  "?mc | 2 + 2 = ? | 3 | 4 | 5 | 6",
  "?mc | 3 + 3 = ? | 6 | 7 | 8 | 9",
  "?mc | 4 + 4 = ? | 6 | 7 | 8 | 9"], { boQua: ["Đáp án\tB\tC"] });

mau("lựa chọn mở đầu bằng Đúng:, Chưa đúng: không phải câu đúng/sai của mẫu app", `Câu 1. Bạn Nam nói: “Số 0 là số tự nhiên nhỏ nhất.” Nam nói đúng hay chưa đúng? Vì sao?
a) Đúng: không có số tự nhiên nào bé hơn 0

b) Chưa đúng: số tự nhiên nhỏ nhất là 1

c) Đúng: 0 là số chẵn nhỏ nhất có hai chữ số

d) Chưa đúng: không có số tự nhiên nhỏ nhất
Đáp án: a`, ["mc | Bạn Nam nói: “Số 0 là số tự nhiên nhỏ nhất.” Nam nói đúng hay chưa đúng? Vì sao? | *Đúng: không có số tự nhiên nào bé hơn 0 | Chưa đúng: số tự nhiên nhỏ nhất là 1 | Đúng: 0 là số chẵn nhỏ nhất có hai chữ số | Chưa đúng: không có số tự nhiên nhỏ nhất"]);

mau("chữ A. trong đề bài hình học, dãy số có dấu ba chấm: không phải lựa chọn, chỗ trống", `Câu 1. Cho tam giác ABC vuông tại A. Gọi M là trung điểm của BC. Góc A bằng bao nhiêu độ?
Đáp án: 90°
Câu 2. Số tiếp theo của dãy 2; 4; 6; … là số nào?
A. 7
B. 8
C. 9
Đáp án: B
Câu 3. Câu “Trời ơi… mưa rồi!” là kiểu câu gì?
Đáp án: câu cảm`, [
  "num | Cho tam giác ABC vuông tại A. Gọi M là trung điểm của BC. Góc A bằng bao nhiêu độ? | 90 °",
  "mc | Số tiếp theo của dãy 2; 4; 6; … là số nào? | 7 | *8 | 9",
  "fill | Câu “Trời ơi… mưa rồi!” là kiểu câu gì? ___ | câu cảm"]);

/* chữ dán lạ: cùng một đề, mỗi cách biến đổi chữ đều phải đọc ra như nhau */
const DE_LA = `Câu 1. Đỉnh núi nào cao nhất nước ta?
A. Bạch Mã
B. Phan-xi-păng
C. Tam Đảo
D. Ba Vì
Đáp án: B
Câu 2. Cho hình vuông cạnh 4 cm.
a) Chu vi là 16 cm.
b) Diện tích là 8 cm².
c) Hình có 4 góc vuông.
d) Hai đường chéo dài 4 cm.
Đáp án: Đ S Đ S
Câu 3. 5 tấn 30 kg = …… kg
Đáp án: 5030
Bài 4 (2 điểm). Lớp 4A có 32 học sinh, một nửa là nữ. Hỏi lớp 4A có bao nhiêu học sinh nam?
Lời giải: Số học sinh nam là 32 : 2 = 16 (học sinh).`, DE_LA_RA = [
  "mc | Đỉnh núi nào cao nhất nước ta? | Bạch Mã | *Phan-xi-păng | Tam Đảo | Ba Vì",
  "tf4 | Cho hình vuông cạnh 4 cm. | Chu vi là 16 cm. Đ | Diện tích là 8 cm². S | Hình có 4 góc vuông. Đ | Hai đường chéo dài 4 cm. S",
  "fill | 5 tấn 30 kg = ___ kg | 5030",
  "essay | Lớp 4A có 32 học sinh, một nửa là nữ. Hỏi lớp 4A có bao nhiêu học sinh nam? | 2đ # Số học sinh nam là 32 : 2 = 16 (học sinh)."];
[["dấu rời của máy Mac", (s) => s.normalize("NFD")], ["chữ Ð của bộ gõ cũ", (s) => s.replace(/Đ/g, "Ð")], ["khoảng trắng không ngắt", (s) => s.replace(/ /g, "\u00a0")],
  ["kí tự không có bề rộng", (s) => "\ufeff" + s.replace(/ /g, "\u200b ")], ["xuống dòng mềm (Shift+Enter)", (s) => s.replace(/\n(?!Câu|Bài)/g, "\v")], ["xuống dòng kiểu Windows", (s) => s.replace(/\n/g, "\r\n")],
  ["cách một dòng trống sau mỗi dòng", (s) => s.replace(/\n/g, "\n\n")], ["thụt đầu dòng, thừa khoảng trắng cuối dòng", (s) => s.replace(/\n/g, "  \n\t")], ["nhãn A) B) (C) D/", (s) => s.replace("A.", "A)").replace("B.", "B)").replace("C.", "(C)").replace("D.", "D/")]]
  .forEach(([ten, f]) => mau("chữ dán lạ: " + ten, f(DE_LA), DE_LA_RA));

// đề kiểu Word và câu theo mẫu của app trong cùng một ô chữ: câu theo mẫu của app đọc như khi đứng riêng
const CU = JSON.parse(fs.readFileSync(path.join(__dirname, "nhap-word-cu.json"), "utf8")), APP = CU[0], APP_RA = gon(Object.assign({ orders: Quiz.parse(APP.src).orders }, APP.ra));
const doanCua = (ps) => Object.values(ps).map((p) => ((p.title ? p.title + " | " : "") + (p.text || "")).replace(/\n/g, "⏎"));
mau("BANK_SAMPLE của app đứng sau đề Word", DE_LA + "\n\n" + APP.src, DE_LA_RA.concat(APP_RA), { doan: doanCua(APP.ra.passages) });
mau("BANK_SAMPLE của app đứng trước đề Word", APP.src + "\n\n# Đề Word\n" + DE_LA, APP_RA.concat(DE_LA_RA), { doan: doanCua(APP.ra.passages) });

module.exports = { MAU, gon, Quiz };
if (require.main !== module) return;

/* ---------- chạy các mẫu ---------- */
const chon = (ten) => !LOC.length || LOC.some((x) => ten.includes(x));
const baoCua = (res) => res.issues.filter((x) => !x.dropped).map((x) => (x.n ? `câu ${x.n}: ` : `đoạn ${x.p}: `) + x.msg);
MAU.filter(([ten]) => chon(ten)).forEach(([ten, src, cau, them]) => {
  soMau++;
  const res = Quiz.parse(src), ra = gon(res), bo = res.skipped, can = them.boQua || 0;
  if (CHI_TIET) console.log(`\n=== ${ten}\n` + ra.map((x) => "  " + x).join("\n") + `\n  bỏ qua: ${J(bo)}\n  đoạn: ${J(res.passages)}\n  báo: ${J(res.issues)}\n  hỏi: ${J(res.asks.map((a) => [a.n, a.type, a.at]))}`);
  if (ra.length !== cau.length) err(ten, `đọc ra ${ra.length} câu, mong đợi ${cau.length}:\n    ${ra.join("\n    ")}`);
  else cau.forEach((c, i) => { if (ra[i] !== c) err(ten, `câu ${i + 1}\n    ra  ${ra[i]}\n    cần ${c}`); });
  if (Array.isArray(can) ? J(bo) !== J(can) : bo.length !== can) err(ten, `bỏ qua ${bo.length} dòng ${J(bo)}, mong đợi ${J(can)}`);
  if (J(doanCua(res.passages)) !== J(them.doan || [])) err(ten, `đoạn đọc ${J(doanCua(res.passages))}, mong đợi ${J(them.doan || [])}`);
  if (J(baoCua(res)) !== J(them.loi || [])) err(ten, `lời báo ${J(baoCua(res))}, mong đợi ${J(them.loi || [])}`);
});

/* ---------- 2. mẫu của app ---------- */
CU.filter(({ ten }) => chon(ten)).forEach(({ ten, src, ra }) => {
  soMau++;
  const { questions, passages, errors, issues, asks, skipped } = Quiz.parse(src);
  Object.entries({ questions, passages, errors, issues }).forEach(([k, v]) => { if (J(v) !== J(ra[k])) err("mẫu của app · " + ten, `${k} khác bản trước:\n    ra  ${J(v)}\n    cần ${J(ra[k])}`); });
  if (asks.length || skipped.length) err("mẫu của app · " + ten, `không được hỏi đáp án hay bỏ dòng: ${J(asks)} ${J(skipped)}`);
});
// WORD_SAMPLE của js/app.js ("Xem ví dụ"): đọc ra đủ, không câu nào phải hỏi, không bỏ dòng nào
{
  const m = /const WORD_SAMPLE = `([^`]+)`;/.exec(fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8")), r = m && Quiz.parse(m[1]);
  if (!r || r.questions.map((q) => q.type).join() !== "mc,tf4,fill,essay" || r.issues.length || r.skipped.length) err("WORD_SAMPLE của js/app.js", r ? J([gon(r), r.issues, r.skipped]) : "không thấy trong js/app.js");
}

/* ---------- 3. chạm để chọn đáp án ----------
   traLoi(ten, src, tra): trả lời mọi câu chưa có đáp án như chạm ở ô xem trước, câu cuối và câu đầu xen nhau. tra(ask) → [chữ sau “Đáp án: ”, câu mong đợi (chuỗi gon) hoặc
   null khi không so]. Mỗi lần: thêm đúng một dòng ở chỗ ask.at, bớt đúng một câu phải hỏi, các câu khác, các dòng bỏ qua giữ nguyên. Trả về chữ sau khi chèn */
let soCham = 0;
function traLoi(ten, src, tra, bao = err) {
  let r = Quiz.parse(src), t = src.replace(/\r\n?|[\v\f]/g, "\n");
  for (let k = 0; r.asks.length; k++) {
    const a = r.asks[k % 2 ? 0 : r.asks.length - 1], [v, can] = tra(a), cu = gon(r), t2 = Quiz.putAnswer(t, a, v), r2 = Quiz.parse(t2), moi = gon(r2), d = t2.split("\n");
    soCham++;
    if (d.splice(a.at + 1, 1)[0] !== "Đáp án: " + v || d.join("\n") !== t) { bao(ten, `câu ${a.n}: chèn “Đáp án: ${v}” sai chỗ`); break; }
    if (r2.asks.length !== r.asks.length - 1 || r2.asks.some((x) => x.n === a.n)) { bao(ten, `câu ${a.n}: chèn “Đáp án: ${v}” xong còn hỏi ${r2.asks.length} câu, trước đó ${r.asks.length}: ${moi[a.n - 1]}`); break; }
    const khac = moi.map((x, i) => (i !== a.n - 1 && x !== cu[i] ? i + 1 : 0)).filter(Boolean);
    if (khac.length || J(r2.skipped) !== J(r.skipped)) { bao(ten, `trả lời câu ${a.n} làm đổi câu ${khac.join(", ")} hay các dòng bỏ qua`); break; }
    if (can && moi[a.n - 1] !== can) bao(ten, `câu ${a.n} sau khi chọn “${v}”\n    ra  ${moi[a.n - 1]}\n    cần ${can}`);
    r = r2; t = t2;
  }
  return t;
}
MAU.filter(([ten]) => chon(ten)).forEach(([ten, src, cau]) => {
  if (!cau.some((c) => c[0] === "?")) return;
  // trắc nghiệm chạm B; đúng/sai 4 ý chọn Đ S S Đ; câu khác gõ 205: đề bài có một chỗ chấm thì thành câu điền, nhiều chỗ chấm thì là tự luận, 205 là gợi ý
  const sau = (c, type) => { const p = c.slice(1).split(" | "); if (type === "mc") p[3] = "*" + p[3]; else if (type === "tf4") [2, 3, 4, 5].forEach((i) => (p[i] += " " + "ĐSSĐ"[i - 2])); else { const cho = (c.match(/…+/g) || []).length; return cho > 1 ? `essay | ${p[1]} | 1đ # 205` : cho ? `fill | ${p[1].replace(/…+/, "___")} | 205` : `num | ${p[1]} | 205`; } return p.join(" | "); };
  traLoi("chạm chọn đáp án · " + ten, src, (a) => [{ mc: "B", tf4: "Đ S S Đ", text: "205" }[a.type], sau(cau[a.n - 1], a.type)]);
});
if (chon("Đây là câu tự luận")) traLoi("chạm chọn đáp án · Đây là câu tự luận", "Câu 1. Vì sao nước biển mặn?\nCâu 2. Nêu hai việc làm để tiết kiệm nước.", (a) => ["Tự luận", ["essay | Vì sao nước biển mặn? | 1đ", "essay | Nêu hai việc làm để tiết kiệm nước. | 1đ"][a.n - 1]]);

/* ---------- 4. vòng đi về ----------
   Mỗi đề cố định trong data/banks/ viết lại thành một đề kiểu Word (bỏ câu có hình, nối cột, sắp xếp: Word không dán được hay phải theo mẫu của app). Cách đánh số, cách xếp lựa
   chọn, chỗ của đáp án đúng, cách ghi đáp án (dòng ở từng câu, bảng một dòng, bảng hai hàng, “Câu 1: B”, không ghi) lần lượt theo số thứ tự của đề, của câu nên lần nào chạy
   cũng như nhau. Đề không ghi đáp án thì trả lời từng câu như ở phần 3. Đọc lại phải ra đúng dạng câu, đề bài, thứ tự lựa chọn, đáp án, đơn vị.
   Đề đổi theo kho, nên phiên làm đề có thể gặp vài câu đọc lại khác (đề bài giống dòng đáp án, tên phần…): chỉ in “Nhắc”; quá 10 chỗ mới là bộ đọc hỏng. */
let soCau = 0;
const nhac = [], lech = (ten, m) => nhac.push(`${ten}: ${m}`);
const gop = (x) => String(x).normalize("NFC").replace(/\s+/g, " ").trim(), CHU = "ABCDEFGH";
const soVn = (x) => String(x).replace(".", ",").replace(/^-/, "−");
if (chon("vòng đi về")) napDe().filter((b) => !b.pool).forEach((b, d) => {
  const en = b.subject === "Tiếng Anh", dau = (en ? ["Question #. ", "#. ", "Question #: ", "Câu #. "] : ["Câu #. ", "Câu #: ", "#. ", "CÂU #. ", "Câu hỏi #: "])[d % (en ? 4 : 5)], kieu = d % 7 === 6 ? "khong" : ["dong", "bang", "hang", "cau"][d % 4];
  // đoạn đọc có dòng “Phần 1”, “1. …”: chữ của đoạn giống đầu câu của đề, bỏ các câu của đoạn đó
  const doan = (q) => (b.passages && q.p && b.passages[q.p]) || null, la = (p) => p && (!p.text || /(?:^|\n)\s*(?:(?:Bài|Phần|Câu|Part|Question)\s+[\dIVX]|\d{1,2}\s*[.)])/i.test((p.title || "") + "\n" + p.text));
  const qs = b.questions.filter((q) => ["mc", "tf4", "num", "fill", "essay"].includes(q.type) && !q.svg && !la(doan(q)));
  const out = [], key = [], can = [];
  let psg = null;
  qs.forEach((q, i) => {
    const p = doan(q), st = (q.type === "fill" ? q.q.replace("___", "……") : q.q).split("\n");
    if (p !== psg) { psg = p; if (p) { const ls = ((p.title ? p.title + "\n" : "") + p.text).split("\n").filter(Boolean); if (!/^(?:Đọc (?:đoạn|bài|văn bản|thầm)|Read the) /.test(ls[0])) out.push(en ? "Read the following passage and answer the questions:" : "Đọc đoạn văn sau và trả lời câu hỏi:"); out.push(...ls); } else out.push(en ? "PART B" : "PHẦN II"); }
    out.push(dau.replace("#", i + 1).replace(/\s$/, q.type === "essay" ? " (1 điểm) " : " ") + st[0], ...st.slice(1));
    let v = "";
    const m = { type: q.type, q: gop(q.q) };
    if (q.type === "mc") {
      const n = q.o.length, r = (i * 7 + d) % n, o = q.o.slice(1); o.splice(r, 0, q.o[0]);
      const dai = Math.max(...o.map((x) => x.length)), it = o.map((x, k) => `${CHU[k]}. ${x}`), xep = dai < 30 ? (i + d) % (dai < 12 ? 5 : 3) : 0;
      if (xep === 1) out.push(it.join("\t")); else if (xep === 2) for (let k = 0; k < n; k += 2) out.push(it.slice(k, k + 2).join("\t\t")); else if (xep > 2) out.push(it.join(xep === 3 ? "     " : " ")); else out.push(...it);
      v = CHU[r]; Object.assign(m, { o: o.map(gop), v: r });
    } else if (q.type === "tf4") { out.push(...q.o.map((x, k) => `${"abcd"[k]}) ${x}`)); v = q.a.map((x) => (x ? "Đ" : "S")).join(["", " ", ", "][i % 3]); Object.assign(m, { o: q.o.map(gop), v: q.a.map(Boolean) }); }
    else if (q.type === "essay") { if (q.x && i % 2) out.push("Lời giải: " + q.x.split("\n")[0]); }
    else { v = q.type === "num" ? soVn(q.ans) + (q.unit ? " " + q.unit : "") : q.ans[0]; m.v = q.type === "num" ? [q.ans, q.unit || ""] : q.ans[0]; }
    if (v && kieu === "dong") out.push(["Đáp án: ", "Đáp án đúng là: ", "ĐA: "][i % 3] + v); else if (v) key.push([i + 1, v]);
    can.push(m);
  });
  if (!can.length) return;
  const o1 = (v) => (/^[A-H]$|^[ĐS ,]+$/.test(v) ? v.replace(/[ ,]/g, "") : v), ngan = key.every(([, v]) => !/\s\S*\s|\t/.test(v) || /^[ĐS ,]+$/.test(v));
  if (kieu === "hang" && ngan) out.push("Câu\t" + key.map((x) => x[0]).join("\t"), "Đáp án\t" + key.map((x) => o1(x[1])).join("\t"));
  else if (kieu === "bang" && key.length) { out.push("BẢNG ĐÁP ÁN"); const chu = key.filter((x) => /^[A-HĐS]+$/.test(o1(x[1]))); out.push(chu.map(([n, v]) => n + [".", "", "-"][n % 3] + o1(v)).join(" "), ...key.filter((x) => !chu.includes(x)).map(([n, v]) => `Câu ${n}: ${v}`)); }
  else if (key.length && kieu !== "khong" && kieu !== "dong") out.push("ĐÁP ÁN", ...key.map(([n, v]) => `Câu ${n}: ${v}`));
  const ten = `vòng đi về · ${b.id} (${dau.trim()}, ${kieu})`, dap = new Map(key);
  let src = out.join("\n");
  if (kieu === "khong") {
    const r = Quiz.parse(src);
    if (r.asks.length !== key.length) { lech(ten, `hỏi đáp án ${r.asks.length} câu, mong đợi ${key.length}: ${r.asks.map((a) => a.n).join()}`); return; }
    src = traLoi(ten, src, (a) => [dap.get(a.n), null], lech);
  }
  const r = Quiz.parse(src);
  soCau += can.length;
  if (r.questions.length !== can.length || r.issues.length) { lech(ten, `đọc ra ${r.questions.length} câu, mong đợi ${can.length}; ${J(r.issues.slice(0, 3).map((x) => [x.n, x.msg]))}`); return; }
  const boLa = r.skipped.filter((x) => !/^(PHẦN II|PART B)$/.test(x)); if (boLa.length) lech(ten, `bỏ qua dòng ${J(boLa.slice(0, 3))}`);
  can.forEach((m, i) => {
    const q = r.questions[i], od = r.orders[i], cham = (x) => gop(x).replace(/___ ?/, "").replace(/[\s.”"»]+$/, "");
    const khac = q.type !== m.type ? "dạng " + q.type : m.type !== "fill" && gop(q.q) !== m.q ? "đề bài" : m.type === "fill" && cham(q.q) !== cham(m.q) ? "đề bài"
      : m.type === "mc" && (J(od.map((k) => gop(q.o[k]))) !== J(m.o) || od.indexOf(0) !== m.v) ? "lựa chọn, đáp án" : m.type === "tf4" && (J(q.o.map(gop)) !== J(m.o) || J(q.a) !== J(m.v)) ? "các ý, đáp án"
      : m.type === "num" && J([q.ans, q.unit || ""]) !== J(m.v) ? "đáp án số" : m.type === "fill" && !Quiz.isRight(q, m.v) ? "đáp án điền" : "";
    if (khac) lech(ten, `câu ${i + 1}: sai ${khac}\n    ra  ${J(q).slice(0, 400)}\n    cần ${J(m).slice(0, 400)}`);
  });
});
nhac.slice(0, 12).forEach((x) => console.log("Nhắc: " + x));
if (nhac.length > 10) err("vòng đi về", `${nhac.length} chỗ đọc lại khác câu gốc`);

/* ---------- 5. không gán nhầm đáp án ----------
   Đề có nhiễu: lấy ngẫu nhiên vài câu liền nhau của một đề, trộn nhiều cách viết trong cùng một đề (nhãn A. A) a), dòng trống chen giữa, tên phần, đánh số lại, câu có đáp án ở
   dòng, câu có đáp án ở bảng, câu thiếu đáp án, lời giải có “Chọn B”…). App có thể đọc thiếu câu hay phải hỏi, nhưng câu nào nhận đáp án mà không kèm lời báo thì đáp án phải
   đúng của câu đó. Đề đổi theo kho nên cho tới 3 câu (khi viết: 0–1 câu trong 27 000 câu). */
let soNhieu = 0;
if (chon("không gán nhầm")) {
  let hat = 7;
  const rnd = () => { hat = (hat + 0x6d2b79f5) | 0; let x = Math.imul(hat ^ (hat >>> 15), 1 | hat); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const co = (x) => rnd() < x, chonMot = (l) => l[Math.floor(rnd() * l.length)], kho = napDe().filter((b) => !b.pool && b.questions.length > 4), nham = [];
  for (let d = 0; d < 4000; d++) {
    const b = chonMot(kho), en = b.subject === "Tiếng Anh", n = 2 + Math.floor(rnd() * 9), tu = Math.floor(rnd() * Math.max(1, b.questions.length - n)), out = [], that = new Map(), khoa = [[]];
    const dau = chonMot(en ? ["Question #.", "#.", "Question #:", "#)"] : ["Câu #.", "Câu #:", "#.", "#)", "Bài #.", "Câu hỏi #:", ""]), kieu = chonMot(["dong", "bang", "hang", "cau", "tron"]);
    if (co(0.3)) out.push("TRƯỜNG TIỂU HỌC HOA SEN", "Họ và tên: …………");
    if (co(0.5)) out.push(chonMot(["PHẦN I. TRẮC NGHIỆM (3 điểm)", "I. TRẮC NGHIỆM", "Khoanh vào chữ đặt trước câu trả lời đúng:"]));
    let so = 0;
    b.questions.slice(tu, tu + n).forEach((q) => {
      if (co(0.08)) { out.push(chonMot(["PHẦN II", "II. TỰ LUẬN (4 điểm)", "Phần 2: Đúng sai"])); if (so && co(0.5)) { so = 0; khoa.push([]); } }
      so++;
      const st = q.q.replace("___", q.type === "fill" ? "……" : "___").split("\n"), trong = () => (co(0.12) ? [""] : []);
      out.push(dau.replace("#", so) + (co(0.15) ? chonMot([" (0,5 điểm)", " (NB)", " (M2 – 1đ)"]) : "") + " " + st[0], ...st.slice(1), ...trong());
      let v = "";
      if (q.type === "mc" || q.type === "tf4") {
        const o = q.o.slice(), r = q.type === "mc" ? Math.floor(rnd() * o.length) : 0, thuong = q.type === "tf4" || co(0.15);
        if (q.type === "mc") o.splice(r, 0, o.shift());
        const it = o.map((x, i) => (thuong ? "abcdefgh" : CHU)[i] + chonMot([".", ".", ")"]) + " " + x), xep = chonMot(["dong", "dong", "\t", "    ", "hai"]);
        if (xep === "dong") it.forEach((x) => out.push(x, ...trong())); else if (xep === "hai") for (let i = 0; i < it.length; i += 2) out.push(it.slice(i, i + 2).join("\t")); else out.push(it.join(xep));
        v = q.type === "mc" ? CHU[r] : q.a.map((x) => (x ? "Đ" : "S")).join(chonMot([" ", "", ", "]));
      } else if (q.type === "num") v = soVn(q.ans) + (q.unit ? " " + q.unit : ""); else if (q.type === "fill") v = q.ans[0]; else if (q.type === "tf") v = q.a ? "Đúng" : "Sai";
      if (v && (kieu === "dong" || (kieu === "tron" && co(0.5)))) out.push(chonMot(["Đáp án: ", "Đáp án đúng là ", "ĐA: ", "Đáp án "]) + v); else if (v && !co(0.03)) khoa[khoa.length - 1].push([so, v]);
      if (q.x && co(0.25)) out.push(chonMot(["Lời giải: ", "Hướng dẫn giải\n"]) + q.x + (q.type === "mc" && co(0.3) ? " Chọn " + v : ""));
      if (co(0.3)) out.push("");
      that.set(gop(q.q), q);
    });
    if (khoa.some((k) => k.length)) out.push(chonMot(["BẢNG ĐÁP ÁN", "ĐÁP ÁN", "HƯỚNG DẪN CHẤM"]));
    khoa.filter((k) => k.length).forEach((k) => {
      if (kieu === "bang") out.push(k.map(([a, v]) => a + (/^[A-HĐS ,]+$/.test(v) ? chonMot([".", "", "-"]) : ". ") + v).join(chonMot([" ", "\t", ", "])));
      else if (kieu === "hang") out.push("Câu\t" + k.map((x) => x[0]).join("\t"), "Đáp án\t" + k.map((x) => x[1]).join("\t"));
      else out.push(...k.map(([a, v]) => `Câu ${a}: ${v}`));
    });
    const r = Quiz.parse(out.join("\n")), bo = new Set(r.issues.filter((x) => x.dropped).map((x) => x.n)), bao = new Set(r.issues.filter((x) => !x.dropped).map((x) => x.n));
    let stt = 0;
    r.questions.forEach((q) => {
      do stt++; while (bo.has(stt));
      const g = that.get(gop(q.q));
      if (!g || g.type !== q.type || bao.has(stt)) return;
      soNhieu++;
      const sai = q.type === "mc" ? gop(q.o[0]) !== gop(g.o[0]) && q.o.some((x) => gop(x) === gop(g.o[0])) : q.type === "tf4" ? J(q.o.map(gop)) === J(g.o.map(gop)) && J(q.a) !== J(g.a)
        : q.type === "num" ? q.ans !== g.ans : q.type === "tf" ? q.a !== g.a : q.type === "fill" ? !Quiz.isRight(q, g.ans[0]) : false;
      if (sai) nham.push(`${b.id}, đề ${d} (${dau || "không số"}, ${kieu}): ${gop(q.q).slice(0, 90)} → ${q.type === "mc" ? q.o[0] : J(q.a != null ? q.a : q.ans)}`);
    });
  }
  nham.slice(0, 8).forEach((x) => console.log("Nhắc: nhầm đáp án · " + x));
  if (nham.length > 3) err("không gán nhầm đáp án", `${nham.length} câu trong ${soNhieu} câu nhận đáp án của câu khác`);
}

/* ---------- 6. đề 200 câu ---------- */
if (chon("đề 200 câu")) {
  const src = Array.from({ length: 200 }, (_, i) => `Câu ${i + 1}. ${i + 2} × 3 bằng bao nhiêu?\nA. ${i * 3}\nB. ${i * 3 + 6}\nC. ${i * 3 + 7}\nD. ${i * 3 + 9}` + (i % 2 ? "\nĐáp án: B\nLời giải: Lấy " + (i + 2) + " nhân 3." : "")).join("\n");
  let ms = Infinity, r;
  for (let k = 0; k < 3; k++) { const t = process.hrtime.bigint(); r = Quiz.parse(src); ms = Math.min(ms, Number(process.hrtime.bigint() - t) / 1e6); }
  if (r.questions.length !== 100 || r.asks.length !== 100) err("đề 200 câu", `đọc ra ${r.questions.length} câu, hỏi ${r.asks.length} câu`);
  if (ms > 300) err("đề 200 câu", `đọc mất ${Math.round(ms)} ms, cần dưới 300 ms`);
  else console.log(`Đề 200 câu đọc trong ${Math.round(ms)} ms`);
}

if (loi) { console.log(`\n${loi} lỗi`); process.exit(1); }
console.log(`${soMau} mẫu (${CU.length} mẫu của app giống hệt trước Phiên K7), ${soCham} lần chạm chọn đáp án, ${soCau} câu đi về, ${soNhieu} câu của đề có nhiễu`);
console.log("NHAP OK");
