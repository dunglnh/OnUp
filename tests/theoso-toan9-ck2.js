// Kiểm tra hai đề Toán 9 cuối năm soạn theo khung đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/9-toan.js, toan9-ck2-hn2026,
// toan9-ck2-hcm2026; Phiên N9-dc2-toan). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo khung đề chung cho cuối năm”.
// Mỗi đề có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác (“Theo đề Hà Nội 2027”) thì thêm hai chỗ đó. Bộ đọc số, biểu thức, hình, các bước
// soát khung, thử lại đẳng thức, dò lộ dùng chung với tests/theoso-toan9-ck1.js: tests/doc-toan9.js.
// Kiểm tra từng đề: danh mục (tên, mã, khối, môn, file, 90 phút, pts 10, không pool, chỉ gắn ck2-l9, không ở from của đề ngẫu nhiên nào); số bài, số ý,
// điểm từng ý như đề dc1 cùng nơi; mọi câu tự luận, thang 0,25 hoặc 0,5; chủ đề đúng chữ của ma trận toan9-ck2-ngau-nhien; đề Hà Nội nhiều nhất một câu
// của bài cuối sách (Bài 32, Hình cầu); lời dặn; Quiz.grade.
// Tính lại đáp án từ số liệu trong đề (số hữu tỉ chính xác; căn, π so theo giá trị): tần số, tần số tương đối đọc từ biểu đồ, bảng trong hình; không gian
// mẫu liệt kê rồi đếm; hệ số của parabol đo từ đường cong; hai nghiệm thật thay vào biểu thức của định lí Viète; bài lập phương trình giải lại; diện tích, thể
// tích; bài tối ưu thử mọi phương án. Mọi đẳng thức, bất đẳng thức của thang chấm, lời giải được đọc ra rồi thử lại (dungThuc). Hình đọc từ chuỗi SVG:
// điều cho, điều phải chứng minh kiểm trên toạ độ của hình và trên nhiều hình khác cùng cấu hình; độ dài phải tính đo lại từ hình; vật thật đúng tỉ lệ.
// Rồi: không dùng điều sách Toán 9 không dạy (KHONG_DAY), không lặp bối cảnh của mười đề thi thử vào 10, hai đề dc1 (BOI_CANH); kết quả của ý này không có
// ở đề bài, hình của ý khác, lời giải của ý đứng trước (DO_LO=1 in ra); đề bài không chuỗi 6 từ nào trùng đề bài câu khác của 9-toan.js; không chuỗi 8 từ
// nào trùng câu của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của Toán 6–9 (DO_SACH=1, DO_KHO=1 in chuỗi 6 từ). Tự thử với hình, câu cố ý viết sai.
// Chạy: node tests/theoso-toan9-ck2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, docLich } = require("./de-chung.js");
const { F, isR, toNum, add, neg, sub, mul, div, sqrt, eq, isInt, fr, fmt, fmtF, ev, giaiPt, bac2, haiNghiem, quanHe, dungHe, lines, circles, texts, dist, goc, mid, gan, vuong, giua, giaoDiem, diem, canDoan, docCot, docBang, docParabol, kichThuoc, kiHieuVuong, cungElip, chu, ketQua, doLo, choKi } = require("./doc-toan9.js");
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "toan9-ck2";

/* ---------- khung ----------
   Hai Sở chưa công bố cấu trúc cuối kì II: số bài, số ý, điểm từng ý như đề chung cuối kì I năm 2026 (KHUNG của tests/theoso-toan9-ck1.js), kiến thức đổi
   sang học kì II. */
const KHUNG = {
  "toan9-ck2-hn2026": { noi: "Hà Nội", ma: "ck2-hn26", bai: [
    ["Bài I. Thống kê và xác suất", [["1a) ", 0.5], ["1b) ", 0.5], ["2) ", 1]], true],
    ["Bài II. Hàm số y = ax² và phương trình bậc hai", [["1) ", 1], ["2) ", 1], ["3) ", 1.5]], false],
    ["Bài III. Hình khối trong thực tế", [["1) ", 0.5], ["2) ", 0.5]], true],
    ["Bài IV. Đường tròn", [["1) ", 1], ["2) ", 1], ["3) ", 1]], true],
    ["Bài V. Bài toán tối ưu", [["", 0.5]], false]] },
  "toan9-ck2-hcm2026": { noi: "TP.HCM", ma: "ck2-hcm26", bai: [
    ["Bài 1. Đồ thị của hàm số y = ax²", [["", 1]], false],
    ["Bài 2. Phương trình bậc hai và định lí Viète", [["a) ", 1], ["b) ", 1], ["c) ", 1]], false],
    ["Bài 3. Thống kê và xác suất", [["", 1]], false],
    ["Bài 4. Hình khối trong thực tế", [["a) ", 0.5], ["b) ", 0.5]], true],
    ["Bài 5. Giải bài toán bằng cách lập phương trình", [["", 1]], false],
    ["Bài 6. Đường tròn", [["a) ", 1], ["b) ", 1], ["c) ", 1]], true]] },
};
const { POOL, DE, HINH, ten, soatKhung, soatChu, cau, doc, laDapSo, co, hinh, dungThuc, dem, tinhLai: tinhLaiKi, conThieu, chep } = choKi({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien: "ck2-l9", tenKi: "Cuối năm", nam: 2026, dan: ["Đề soạn mới cho học kì II, ", "Cuối học kì II Sở có thể ra đề khác"] });
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ALL = DE.flatMap((b) => b.questions);
const soatKhungKi = (b) => { soatKhung(b); if (KHUNG[b.id].noi === "Hà Nội") assert.ok(b.questions.filter((q) => q.topic === "Hình cầu").length <= 1, b.id + ": Hà Nội chỉ kiểm tra phần đã học, nhiều nhất một câu của bài cuối sách"); };
DE.forEach(soatKhungKi);

/* ---------- chỉ dùng điều sách Toán 9 có dạy; không lặp bối cảnh đã có ----------
   KHONG_DAY như tests/toan9-vao10.js (có OnUp-Book thì kiểm tra lại: các cụm này không có trong chữ OCR của hai tập). BOI_CANH: vật, tình huống của mười đề
   thi thử vào 10 và hai đề dc1; mỗi mẫu phải thật sự có ở một trong các đề đó. */
const KHONG_DAY = [
  [/góc tạo bởi (?:tia )?tiếp tuyến|tiếp tuyến và dây/i, "góc tạo bởi tia tiếp tuyến và dây cung"], [/vuông góc với (?:một )?dây|đường kính đi qua trung điểm/i, "đường kính và dây"],
  [/đỉnh ở (?:bên )?(?:trong|ngoài) (?:một )?đường tròn/i, "góc có đỉnh ở bên trong, bên ngoài đường tròn"], [/phương tích/i, "phương tích"], [/cùng nhìn|cung chứa góc/i, "cung chứa góc"],
  [/180°[^.\n]*nên (?:tứ giác \S+ )?nội tiếp|nội tiếp được/i, "định lí đảo của tứ giác nội tiếp"],
];
const BOI_CANH = [/quyển sách|cuốn tiểu thuyết/, /giao hàng/, /ống cống/, /thiệp/, /bó hoa|trồng một hàng hoa/, /lá thăm/, /sạc|lượng pin/, /vòi tưới/, /dãy ghế|hội trường/, /bật xa/, /nhịp tim/, /đống cát/, /áo khoác|đồng phục/, /thanh toán/, /bình xăng/,
  /địa cầu/, /tiền điện/, /cỡ giày/, /thợ lặn/, /đài phun nước/, /nước muối/, /từ nhà (?:tới|đến) trường/, /khí CO₂/, /tháp nước/, /gửi tiết kiệm/, /quả trứng/, /thóc/, /cá cảnh/, /mạng xã hội/, /kéo, búa, bao/, /chân (?:một ngọn )?núi/, /lều/, /nước mía/, /tự học/,
  /lưới để rào/, /thanh ray/, /xe đạp/, /thể lực/, /bóng đèn/, /băng chuyền/, /hạt giống/, /mầm non/, /nhãn tươi/, /thư viện/, /cửa sổ/, /bàn họp/, /đồng xu/, /xúc xắc/];
const soatChuKi = (b) => soatChu(b, KHONG_DAY, BOI_CANH, "sách Toán 9");
DE.forEach(soatChuKi);
{
  const cu = BANKS.filter((b) => /^toan9-(?:vao10-de\d+|ck1-(?:hn|hcm)2026)$/.test(b.id)), T = cu.flatMap((b) => Object.values(b.passages).map((p) => p.text).concat(b.questions.map((q) => q.q)));
  assert.ok(cu.length === 12 && BOI_CANH.every((re) => T.some((t) => re.test(t))), "BOI_CANH: mẫu không có ở đề nào: " + BOI_CANH.filter((re) => !T.some((t) => re.test(t))));
}

/* ---------- tính lại đáp án ---------- */
const so = (m) => m.slice(1).map(Number), uv = (s) => s.replace(/x₁/g, "u").replace(/x₂/g, "v");
const dungMoi = (q, re, ds) => { const h = q.rubric.map((r) => r.c).concat(q.x).flatMap((t) => quanHe(t, "x")).filter((x) => re.test(x[0])); assert.ok(h.length && h.every((x) => ds.every((v) => dungHe(x, { x: F(v) }))), `${ten.get(q)}: biến đổi phải đúng với mọi x: ${h.map((x) => x.join(" "))}`); };
const RIENG = {
  "toan9-ck2-hn2026": (b) => {
    /* Bài I, câu 1: biểu đồ cột của đề bài chung */
    const q1 = cau(b, 1), q2 = cau(b, 2), p1 = b.passages["ck2-hn26-bai1"], [soChau, soHat] = so(doc(q1, /gieo hạt cải vào (\d+) chậu, mỗi chậu (\d+) hạt\./, p1.text)), s1 = hinh(p1.svg, "Bài I");
    const cot = docCot(s1, "biểu đồ Bài I").map(([t, v]) => [+t, v]), n = cot.reduce((s, c) => s + c[1], 0), chu1 = texts(s1).map((t) => t.t);
    assert.ok(n === soChau && cot.length >= 4 && cot.every(([t], i) => t >= 0 && t <= soHat && (!i || t === cot[i - 1][0] + 1)), "biểu đồ Bài I: các cột cộng lại bằng số chậu, số hạt nảy mầm liên tiếp, không quá số hạt của một chậu");
    assert.ok(chu1.includes("(Số chậu)") && chu1.includes("(Số hạt nảy mầm)"), "biểu đồ Bài I: tên hai trục");
    const tl = cot.map(([, v]) => F(100 * v, n)); assert.ok(tl.every(isInt), "tần số tương đối là số phần trăm nguyên");
    laDapSo(q1, tl.map((v) => fmt(v) + "%").join("; ")); co(q1, cot.map((c) => c[1]).join("; "), cot.map((c) => c[0]).join("; "), `= ${soChau} (chậu)`); dungThuc(q1, [{}], 9);
    const [them, them2, tu] = so(doc(q2, /gieo thêm (\d+) chậu theo đúng cách trên\. Dựa vào mẫu dữ liệu này, hãy dự đoán trong (\d+) chậu đó có khoảng bao nhiêu chậu có từ (\d+) hạt nảy mầm trở lên\.$/)), pt2 = cot.reduce((s, [t], i) => (t >= tu ? add(s, tl[i]) : s), F(0)), kq2 = div(mul(F(them), pt2), F(100));
    assert.ok(isInt(kq2) && them === them2, "số chậu dự đoán là số nguyên"); laDapSo(q2, `khoảng ${fmt(kq2)} chậu`); co(q2, fmt(pt2) + "%"); dungThuc(q2, [{}], 5);
    /* Bài I, câu 2: mỗi kết quả là một cặp ngày, thứ Hai viết 2 */
    const q3 = cau(b, 3), THU = ["", "", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy"], [, soNgay, tu3, den3] = doc(q3, /mỗi bạn nhận tưới cây một ngày, chọn ngẫu nhiên trong (\p{L}+) ngày từ thứ (\p{L}+) đến thứ (\p{L}+) \(hai bạn có thể chọn trùng ngày\)\. Xét biến cố E: “Hai bạn chọn hai ngày liền nhau”\. Tính xác suất của E\.$/u);
    const ngay = THU.map((t, i) => i).slice(THU.indexOf(tu3), THU.indexOf(den3) + 1); assert.ok(ngay.length === 4 && soNgay === "bốn" && ngay[0] === 2, ten.get(q3) + ": bốn ngày liên tiếp");
    const OM = ngay.flatMap((x) => ngay.map((y) => [x, y])), E = OM.filter(([x, y]) => Math.abs(x - y) === 1); laDapSo(q3, fmtF(F(E.length, OM.length)));
    [q3.rubric[2].c, q3.x].forEach((s) => assert.deepEqual([...s.matchAll(/\((\d), (\d)\)/g)].map((m) => m[1] + m[2]).sort(), E.map((e) => e.join("")).sort(), ten.get(q3) + ": các kết quả thuận lợi"));
    co(q3, `một trong các số ${ngay.join("; ")}`, `${ngay.length} · ${ngay.length} = ${OM.length}`, `${E.length}/${OM.length}`, `${E.length} kết quả thuận lợi`); dungThuc(q3, [{}], 4);
    /* Bài II, câu 1: parabol, điểm M đọc từ hình; tung độ hỏi ở ngoài phần vẽ */
    const q4 = cau(b, 4), s4 = hinh(q4.svg, "Bài II câu 1"), P4 = docParabol(s4, "parabol"), M = P4.xy(diem(s4).M), Mn = M.map(Math.round), tung = so(doc(q4, /^1\) Cho parabol \(P\): y = ax² \(a ≠ 0\) và điểm M thuộc \(P\) \(hình vẽ\)\. Xác định a\. Gọi A, B là hai điểm của \(P\) có cùng tung độ (\d+), tính độ dài đoạn thẳng AB\.$/))[0];
    assert.ok(P4.ten === "(P)" && M.every((v, i) => gan(v, Mn[i], 0.02)) && gan(P4.a * Mn[0] ** 2, Mn[1], 0.02), "hình: M là điểm nguyên của (P)");
    const a4 = F(Mn[1], Mn[0] ** 2), x4 = sqrt(div(F(tung), a4)); assert.ok(isInt(x4) && tung > 9, "tung độ ngoài phần vẽ, hoành độ nguyên");
    laDapSo(q4, `a = ${fmtF(a4)}; AB = ${fmt(mul(F(2), x4))}`); co(q4, `M(${Mn.join("; ")})`, `(${fmt(neg(x4))}; ${tung})`, `(${fmt(x4)}; ${tung})`);
    dungThuc(q4, [[x4, F(tung)], [neg(x4), F(tung)], [F(Mn[0]), F(Mn[1])]].map(([x, y]) => ({ x, y, a: a4 })), 22, "xya");
    /* Bài II, câu 2: thay hai nghiệm thật vào D, theo cả hai thứ tự */
    const q5 = cau(b, 5), m5 = doc(q5, /^2\) Cho phương trình (.+ = 0)\. Giải thích vì sao phương trình có hai nghiệm phân biệt x₁, x₂, rồi tính D = (.+) mà không tìm hai nghiệm đó\.$/), n5 = haiNghiem(bac2(m5[1])), D5 = [n5, n5.slice().reverse()].map(([u, v]) => toNum(ev(uv(m5[2]), { u, v })));
    assert.ok(!isR(n5[0]) && gan(D5[0], D5[1], 1e-9) && gan(D5[0], Math.round(D5[0]), 1e-9), ten.get(q5) + ": nghiệm không hữu tỉ, D là số nguyên, không phụ thuộc thứ tự hai nghiệm");
    laDapSo(q5, "D = " + Math.round(D5[0])); dungThuc(q5, [n5, n5.slice().reverse()].map(([u, v]) => ({ u, v, D: Math.round(D5[0]) })), 19, "uvD");
    /* Bài II, câu 3: vận tốc xe buýt */
    const q6 = cau(b, 6), [dai, giam, tre] = so(doc(q6, /dài (\d+) km\. Vào giờ cao điểm, vận tốc trung bình của xe thấp hơn lúc bình thường (\d+) km\/h, vì thế xe chạy hết tuyến lâu hơn lúc bình thường (\d+) phút\. Tính vận tốc trung bình của xe lúc bình thường\.$/));
    const n6 = giaiPt(`${dai}/(x − ${giam}) − ${dai}/x = ${fmtF(F(tre, 60))}`).nghiem.map(fr), nhan6 = n6.filter((v) => toNum(v) > giam); assert.ok(n6.length === 2 && nhan6.length === 1, ten.get(q6) + ": đúng một nghiệm nhận được");
    laDapSo(q6, fmt(nhan6[0]) + " km/h"); co(q6, `x² − ${giam}x − ${(dai * giam * 60) / tre} = 0`, `x > ${giam}`); dungThuc(q6, n6.map((x) => ({ x, y: sub(x, F(giam)) })), 24); // y: vận tốc giờ cao điểm, ẩn của cách khác
    /* Bài III: chụp đèn hình nón, π ≈ 3,14 */
    const q7 = cau(b, 7), q8 = cau(b, 8), p3 = b.passages["ck2-hn26-bai3"], [dk, cao] = so(doc(q7, /mặt xung quanh của một hình nón với đường kính đáy (\d+) cm, chiều cao (\d+) cm \(hình vẽ\)\. Lấy π ≈ 3,14/, p3.text)), r = F(dk, 2), l = sqrt(add(mul(r, r), F(cao * cao))), S = mul(F(157, 50), mul(r, l));
    assert.ok(isInt(l), "độ dài đường sinh là số nguyên"); laDapSo(q7, `khoảng ${fmt(S)} cm²`); dungThuc(q7, [{ r, l }], 6, "rl");
    const gia = fr(doc(q8, /Mỗi mét vuông vải giá (\d{1,3}(?: \d{3})+) đồng\./)[1]), soDen = so(doc(q8, /để may (\d+) chụp đèn như thế\?$/))[0], dt = div(mul(S, F(soDen)), F(10000)), tien = mul(dt, gia); assert.ok(isInt(tien), "số tiền là số nguyên");
    laDapSo(q8, `khoảng ${fmt(tien)} đồng`); co(q8, fmt(dt) + " m²", fmt(mul(S, F(soDen))) + " (cm²)"); dungThuc(q8, [{}], 5);
    const s3 = hinh(p3.svg, "Bài III"), P3 = diem(s3), e3 = cungElip(s3), k3 = kichThuoc(s3, "hình nón"), h3 = texts(s3).filter((t) => t.t === cao + " cm"), sOA = dist(P3.S, P3.O);
    assert.ok(gan(P3.S[0], P3.O[0], 0.01) && P3.S[1] < P3.O[1] && e3.length === 2 && e3.every((c) => c.y === P3.O[1] && gan((c.x0 + c.x1) / 2, P3.O[0], 0.01) && c.dash === c.tren) && e3[0].r === e3[1].r && e3[0].tren !== e3[1].tren, "hình nón: đỉnh S ngay trên tâm O, nửa sau của đáy nét đứt");
    assert.ok([e3[0].x0, e3[0].x1].every((x) => lines(s3).some((d) => d.w === 2 && !d.dash && dist(d.a, P3.S) < 0.05 && dist(d.b, [x, P3.O[1]]) < 0.05)), "hình nón: hai đường sinh");
    assert.ok(k3.length === 1 && k3[0].ngang && k3[0].t === dk + " cm" && gan(k3[0].dai, 2 * e3[0].r, 0.05) && gan(k3[0].dai / sOA, dk / cao, 0.003) && h3.length === 1 && h3[0].at[1] > P3.S[1] && h3[0].at[1] < P3.O[1] && P3.O[0] - h3[0].at[0] < 10, "hình nón: số đo ghi đúng chỗ, đúng tỉ lệ");
    assert.equal(kiHieuVuong(s3, "hình nón"), "O");
    /* Bài IV: hình của đề bài chung, hình của câu 3 */
    const q9 = cau(b, 9), q10 = cau(b, 10), q11 = cau(b, 11), p4 = b.passages["ck2-hn26-bai4"];
    doc(q9, /^Cho tam giác nhọn ABC nội tiếp đường tròn \(O\), biết AB = AC\. Đường kính AF cắt BC tại H\. Lấy điểm D trên cung nhỏ AC \(D khác A và C\), tia AD cắt tia BC tại E \(hình vẽ\)\.$/, p4.text);
    doc(q9, /^1\) Chứng minh AF ⊥ BC và tứ giác HDEF nội tiếp đường tròn\.$/); doc(q10, /^2\) Chứng minh góc ADB = góc ABC và AB² = AD · AE\.$/); doc(q11, /^3\) DF cắt BC tại K, tia AK cắt đường tròn \(O\) tại điểm thứ hai N \(hình vẽ\)\. Chứng minh ba điểm E, N, F thẳng hàng\.$/);
    const coSo = (P, R) => {
      assert.ok([..."ABCDF"].every((k) => gan(dist(P.O, P[k]), R)) && gan(dist(P.A, P.B), dist(P.A, P.C)) && dist(mid(P.A, P.F), P.O) < 0.3 && [["A", "B", "C"], ["B", "A", "C"], ["C", "A", "B"]].every(([o, x, y]) => goc(P[o], P[x], P[y]) < 89), "hình: tam giác nhọn cân nội tiếp (O), AF là đường kính");
      assert.ok(giua(P.H, P.B, P.C) && giua(P.H, P.A, P.F) && gan(goc(P.O, P.A, P.D) + goc(P.O, P.D, P.C), goc(P.O, P.A, P.C), 0.2) && dist(P.D, P.C) > 5 && giua(P.D, P.A, P.E) && giua(P.C, P.B, P.E), "hình: H thuộc BC, D thuộc cung nhỏ AC, E là giao điểm của tia AD và tia BC");
      const I = mid(P.E, P.F); assert.ok(vuong(P.H, P.A, P.B) && [P.H, P.D].every((X) => gan(dist(I, X), dist(I, P.E))) && giua(giaoDiem(P.H, P.E, P.D, P.F), P.H, P.E), "AF ⊥ BC, tứ giác HDEF nội tiếp đường tròn đường kính EF");
      assert.ok(gan(goc(P.D, P.A, P.B), goc(P.B, P.A, P.C), 0.2) && gan(dist(P.A, P.D) * dist(P.A, P.E), dist(P.A, P.B) ** 2, 1e-2 * dist(P.A, P.B) ** 2), "góc ADB = góc ABC, AB² = AD · AE");
    };
    const cau3 = (P, R) => assert.ok(giua(P.K, P.D, P.F) && giua(P.K, P.H, P.C) && gan(dist(P.O, P.N), R) && giua(P.K, P.A, P.N) && giua(P.N, P.E, P.F) && vuong(P.N, P.A, P.F), "K là giao điểm của DF và BC, AK cắt (O) tại N, ba điểm E, N, F thẳng hàng");
    const h1 = hinh(p4.svg, "Bài IV"), h2 = hinh(q11.svg, "Bài IV câu 3"), P1 = diem(h1), P2 = diem(h2), c1 = circles(h1).filter((c) => c.r > 8), c2 = circles(h2).filter((c) => c.r > 8);
    assert.deepEqual([Object.keys(P1).sort().join(""), Object.keys(P2).sort().join("")], ["ABCDEFHO", "ABCDEFHKNO"]); assert.ok(c1.length === 1 && c2.length === 1 && [[c1, P1], [c2, P2]].every(([c, P]) => dist(c[0].c, P.O) < 0.1), "đường tròn (O)");
    coSo(P1, c1[0].r); coSo(P2, c2[0].r); cau3(P2, c2[0].r); canDoan(h1, P1, "AB", "AC", "BE", "AE", "AF", "BD", "HD", "DF", "EF"); canDoan(h2, P2, "AB", "AC", "BE", "AE", "AF", "DF", "EF", "AN"); assert.equal(kiHieuVuong(h1, "Bài IV") + kiHieuVuong(h2, "Bài IV câu 3"), "", "hình không đánh dấu góc vuông phải chứng minh");
    // đúng với mọi tam giác nhọn cân tại A (góc A từ 20° đến 80°) và mọi D trên cung nhỏ AC
    for (const gA of [20, 45, 66, 80]) for (const f of [0.2, 0.5, 0.85]) {
      const R = 200, o = (g) => [R * Math.cos((g * Math.PI) / 180), -R * Math.sin((g * Math.PI) / 180)], P = { O: [0, 0], A: o(90), F: o(-90), C: o(90 - (180 - gA)), B: o(90 + (180 - gA)), D: o(90 - f * (180 - gA)) };
      P.H = giaoDiem(P.A, P.F, P.B, P.C); P.E = giaoDiem(P.A, P.D, P.B, P.C); P.K = giaoDiem(P.D, P.F, P.B, P.C); const u = [P.K[0] - P.A[0], P.K[1] - P.A[1]], t = (-2 * (u[0] * P.A[0] + u[1] * P.A[1])) / (u[0] ** 2 + u[1] ** 2); P.N = [P.A[0] + t * u[0], P.A[1] + t * u[1]];
      coSo(P, R); cau3(P, R);
    }
    co(q9, "góc ADF = 90°", "góc FHE = 90°", "đường tròn đường kính EF"); co(q10, "góc ADB = góc ACB", "góc ACB = góc ABC", "AB/AE = AD/AB"); co(q11, "K là trực tâm của tam giác AEF", "AK ⊥ EF", "góc ANF = 90°", "FN ⊥ AK");
    /* Bài V: thử mọi số cây trồng thêm */
    const q12 = cau(b, 12), [cay, qua, bot] = so(doc(q12, /có (\d+) cây bưởi, trung bình mỗi cây cho (\d+) quả một năm\. Bác tính rằng cứ trồng thêm một cây trong vườn thì số quả trung bình của mỗi cây giảm đi (\d+) quả\./)), tong = (x) => (cay + x) * (qua - bot * x), pa = [...Array(Math.ceil(qua / bot)).keys()], nhat = Math.max(...pa.map(tong)), tot = pa.filter((x) => tong(x) === nhat);
    assert.ok(tot.length === 1 && tot[0] > 0, ten.get(q12) + ": đúng một phương án tốt nhất"); laDapSo(q12, `trồng thêm ${tot[0]} cây`); co(q12, `x < ${qua / bot}`, `nhiều nhất là ${fmt(F(nhat))}`); dungThuc(q12, [{ x: F(tot[0]) }], 7); dungMoi(q12, /^\(50 \+ x\)/, [0, 3, 8, 41]);
  },
  "toan9-ck2-hcm2026": (b) => {
    /* Bài 1: bảng giá trị, các điểm đánh dấu */
    const q1 = cau(b, 1), m1 = doc(q1, /^Vẽ parabol \(P\): y = (−?\d+,\d+)x² trên mặt phẳng toạ độ và cho biết điểm M\((−?\d+); (−?\d+)\) có nằm trên \(P\) không\.$/).slice(1).map(fr), y1 = (x) => mul(m1[0], mul(x, x)), dsSo = (s) => s.split("; ").map(fr);
    [doc(q1, /x: ([−\d; ]+) thì y: ([−\d; ]+) \(hoặc ba giá trị của x không âm/, q1.rubric[0].c), doc(q1, /^Bảng giá trị: x lần lượt là ([−\d; ]+) thì y lần lượt là ([−\d; ]+)\./, q1.x)].forEach((m) => {
      const X = dsSo(m[1]), Y = dsSo(m[2]); assert.ok(X.length >= 5 && X.length === Y.length && X.every((x, i) => eq(y1(x), Y[i]) && eq(x, neg(X[X.length - 1 - i]))) && X.some((x) => toNum(x) === 0), ten.get(q1) + ": bảng giá trị");
      const D = [...q1.x.matchAll(/\((−?\d+); (−?\d+)\)/g)].map((d) => [fr(d[1]), fr(d[2])]); assert.ok(D.length === X.length && D.every(([x, y], i) => eq(x, X[i]) && eq(y, Y[i])), ten.get(q1) + ": các điểm đánh dấu");
    });
    assert.ok(eq(y1(m1[1]), m1[2]) && toNum(m1[0]) < 0, "M thuộc (P), parabol quay xuống"); laDapSo(q1, "điểm M thuộc (P)"); co(q1, "phía dưới trục hoành", "đỉnh O"); dungThuc(q1, [{ x: m1[1], y: m1[2] }], 4);
    /* Bài 2 */
    const q2 = cau(b, 2), n2 = haiNghiem(bac2(doc(q2, /^a\) Giải phương trình:\n(.+)\.$/)[1])); assert.ok(n2.every(isR), "hai nghiệm hữu tỉ"); laDapSo(q2, n2.slice().reverse().map((x) => "x = " + fmtF(x)).join(" và ")); dungThuc(q2, n2.map((x) => ({ x })), 9);
    const q3 = cau(b, 3), m3 = doc(q3, /^b\) Phương trình (.+ = 0) có hai nghiệm x₁ và x₂\. Không giải phương trình này, hãy tính E = (.+)\.$/), n3 = haiNghiem(bac2(m3[1])), c3 = [n3, n3.slice().reverse()], E3 = c3.map(([u, v]) => toNum(ev(uv(m3[2]), { u, v }))), e3 = Math.round(E3[0]);
    assert.ok(!isR(n3[0]) && E3.every((v) => gan(v, e3, 1e-9)), ten.get(q3) + ": E là số nguyên, không phụ thuộc thứ tự hai nghiệm"); laDapSo(q3, "E = " + fmt(F(e3))); dungThuc(q3, c3.map(([u, v]) => ({ u, v, E: e3 })), 12, "uvE");
    const q4 = cau(b, 4), n4 = haiNghiem(bac2(doc(q4, /^c\) Phương trình (.+ = 0) có hai nghiệm dương x₁, x₂\. Tam giác DEG vuông tại D có hai cạnh DE, DG dài lần lượt x₁ \(cm\), x₂ \(cm\)\. Không giải phương trình, tính độ dài cạnh EG và diện tích của tam giác này\.$/)[1])), huyen = Math.hypot(toNum(n4[0]), toNum(n4[1])), dt4 = (toNum(n4[0]) * toNum(n4[1])) / 2;
    assert.ok(n4.every((x) => toNum(x) > 0) && gan(huyen, Math.round(huyen), 1e-9) && gan(dt4, Math.round(dt4), 1e-9), ten.get(q4) + ": hai nghiệm dương, cạnh huyền, diện tích là số nguyên"); laDapSo(q4, `EG = ${Math.round(huyen)} cm; diện tích ${Math.round(dt4)} cm²`); dungThuc(q4, [n4, n4.slice().reverse()].map(([u, v]) => ({ u, v })), 10, "uv");
    /* Bài 3: bảng tần số tương đối trong hình, một ô chưa có số */
    const q5 = cau(b, 5), n = so(doc(q5, /^Người ta hỏi (\d+) hành khách/))[0], T5 = docBang(hinh(q5.svg, "Bài 3"), "bảng Bài 3"), tl = T5.slice(1).map(([t, v]) => [t, v === "?" ? null : +doc(q5, /^(\d+)%$/, v)[1]]), biet = tl.reduce((s, [, v]) => s + (v || 0), 0), thieu = tl.filter(([, v]) => v === null);
    assert.ok(T5[0].join() === "Mục đích,Tần số tương đối" && thieu.length === 1 && thieu[0][0] === "Tham quan" && biet < 100, "bảng Bài 3: đúng ô Tham quan chưa có số"); assert.equal(+doc(q5, /, số còn thiếu ghi bằng dấu “\?”\. Tính số hành khách đi tham quan\. Chọn ngẫu nhiên một người trong (\d+) hành khách này và xét biến cố E: “Người ấy đi học hoặc đi làm”\. Tính xác suất của E\.$/)[1], n, "Bài 3: số hành khách nhắc lại");
    const dem5 = (t) => (n * tl.find((x) => x[0] === t)[1]) / 100, thuan = dem5("Đi học") + dem5("Đi làm"), tq = (n * (100 - biet)) / 100; assert.ok([dem5("Đi học"), dem5("Đi làm"), dem5("Việc khác"), tq].every(Number.isInteger), "số người của mỗi mục đích là số nguyên");
    laDapSo(q5, `${tq} hành khách; xác suất ${fmtF(F(thuan, n))}`); co(q5, `${100 - biet}%`, `${thuan}/${n}`); dungThuc(q5, [{}], 11);
    /* Bài 4: bánh hai tầng; làm tròn đến hàng chục ra cùng kết quả khi dùng phím π hay 3,14 */
    const q6 = cau(b, 6), q7 = cau(b, 7), p4 = b.passages["ck2-hcm26-bai4"], [d2, c2, d1, c1] = so(doc(q6, /Tầng dưới có đường kính đáy (\d+) cm, cao (\d+) cm; tầng trên có đường kính đáy (\d+) cm, cao (\d+) cm\.$/, p4.text)), V = (d2 / 2) ** 2 * c2 + (d1 / 2) ** 2 * c1, S = d2 * c2 + d1 * c1 + (d2 / 2) ** 2;
    const chuc = (k) => { const v = [Math.PI, 3.14].map((p) => Math.round((k * p) / 10) * 10); assert.equal(v[0], v[1], "làm tròn đến hàng chục phải như nhau khi dùng π của máy tính hay 3,14"); return fmt(F(v[0])); };
    doc(q6, /làm tròn đến hàng chục của cm³/); doc(q7, /^b\) Người thợ phủ kem kín toàn bộ mặt ngoài của bánh, trừ mặt đáy đặt trên đĩa\..*làm tròn đến hàng chục của cm²/); laDapSo(q6, `khoảng ${chuc(V)} cm³`); laDapSo(q7, `khoảng ${chuc(S)} cm²`); co(q6, fmt(F(V)) + "π"); co(q7, S + "π"); dungThuc(q6, [{}], 8); dungThuc(q7, [{}], 5);
    const s4 = hinh(p4.svg, "Bài 4"), k4 = kichThuoc(s4, "bánh"), dung = lines(s4).filter((x) => x.w === 2 && x.a[0] === x.b[0]).sort((x, y) => x.a[0] - y.a[0]), e4 = cungElip(s4); assert.deepEqual(k4.map((k) => [k.t, k.ngang]).sort(), [[d1 + " cm", true], [d2 + " cm", true], [c1 + " cm", false], [c2 + " cm", false]].sort(), "bánh: bốn số đo");
    const tiLe = k4.map((k) => k.dai / parseInt(k.t, 10)); assert.ok(tiLe.every((v) => gan(v, tiLe[0], 0.02)), "bánh: các số đo đúng tỉ lệ");
    assert.ok(dung.length === 4 && gan(dung[3].a[0] - dung[0].a[0], d2 * tiLe[0], 0.1) && gan(dung[2].a[0] - dung[1].a[0], d1 * tiLe[0], 0.1) && gan(dung[0].a[0] + dung[3].a[0], dung[1].a[0] + dung[2].a[0], 0.1) && [0, 3].every((i) => gan(dung[i].b[1] - dung[i].a[1], c2 * tiLe[0], 0.1)) && [1, 2].every((i) => gan(dung[i].b[1] - dung[i].a[1], c1 * tiLe[0], 0.1) && gan(dung[i].b[1], dung[0].a[1], 0.1)), "bánh: hai tầng đúng kích thước, cùng trục, tầng trên đặt trên tầng dưới");
    assert.ok(e4.filter((c) => c.dash).length === 2 && e4.every((c) => !c.dash || c.tren), "bánh: nửa sau của hai đáy dưới nét đứt");
    /* Bài 5: số ca mắc giảm cùng tỉ lệ hai lần liên tiếp */
    const q8 = cau(b, 8), [t7, t9] = so(doc(q8, /giảm từ (\d+) ca trong tháng 7 xuống còn (\d+) ca trong tháng 9\. Biết tháng 8 so với tháng 7 và tháng 9 so với tháng 8, số ca mắc đều giảm cùng một tỉ lệ phần trăm\./)), k = sqrt(F(t9, t7)); assert.ok(isR(k) && isInt(mul(k, F(t7))), "tỉ lệ hữu tỉ, số ca tháng 8 là số nguyên");
    laDapSo(q8, fmt(mul(sub(F(1), k), F(100))) + "%"); co(q8, `= ${fmt(mul(k, F(t7)))} (ca)`, `${t7}(1 − x)² = ${t9}`); dungThuc(q8, [{ x: sub(F(1), k) }, { x: add(F(1), k) }], 17);
    /* Bài 6 */
    const q9 = cau(b, 9), q10 = cau(b, 10), q11 = cau(b, 11), p6 = b.passages["ck2-hcm26-bai6"];
    doc(q9, /^Trên đường tròn \(O\) lấy bốn điểm A, B, C, D theo thứ tự đó sao cho hai dây AC, BD vuông góc tại điểm I\. Kẻ IH ⊥ AB tại H, IK ⊥ AD tại K\. Đường thẳng HI cắt CD tại M \(hình vẽ\)\.$/, p6.text);
    doc(q9, /^a\) Chứng minh tứ giác AHIK nội tiếp đường tròn, từ đó suy ra góc AKH = góc AIH\.$/); doc(q10, /^b\) Chứng minh góc CIM = góc ICM và M là trung điểm của CD\.$/);
    const h6 = hinh(p6.svg, "Bài 6"), P = diem(h6), C6 = circles(h6).filter((c) => c.r > 8); assert.ok(Object.keys(P).sort().join("") === "ABCDHIKMO" && C6.length === 1 && dist(C6[0].c, P.O) < 0.1, "hình Bài 6: các điểm, đường tròn (O)"); canDoan(h6, P, "AB", "BC", "CD", "AD", "AC", "BD", "HM", "IK", "HK"); assert.equal(kiHieuVuong(h6, "Bài 6"), "HIK");
    const ch = (P, R) => {
      assert.ok([..."ABCD"].every((x) => gan(dist(P.O, P[x]), R)) && giua(P.I, P.A, P.C) && giua(P.I, P.B, P.D) && vuong(P.I, P.A, P.B) && giua(P.H, P.A, P.B) && vuong(P.H, P.I, P.A) && giua(P.K, P.A, P.D) && vuong(P.K, P.I, P.A) && giua(P.M, P.C, P.D) && giua(P.I, P.H, P.M), "hình: AC ⊥ BD tại I, IH ⊥ AB, IK ⊥ AD, HI cắt CD tại M");
      const E = mid(P.A, P.I); assert.ok([P.H, P.K].every((x) => gan(dist(E, x), dist(E, P.A))) && giua(giaoDiem(P.A, P.I, P.H, P.K), P.A, P.I) && gan(goc(P.K, P.A, P.H), goc(P.I, P.A, P.H), 0.2), "tứ giác AHIK nội tiếp đường tròn đường kính AI, góc AKH = góc AIH");
      assert.ok(gan(goc(P.I, P.C, P.M), goc(P.C, P.I, P.M), 0.2) && dist(P.M, mid(P.C, P.D)) < 0.3, "góc CIM = góc ICM, M là trung điểm của CD");
    };
    ch(P, C6[0].r);
    // đúng với mọi hai dây vuông góc: I gốc toạ độ, IA = a, IB = b, ID = d thì IC = bd/a
    const dungHinh = (a, bb, d) => { const Q = { I: [0, 0], A: [-a, 0], B: [0, bb], C: [(bb * d) / a, 0], D: [0, -d] }; Q.O = [((bb * d) / a - a) / 2, (bb - d) / 2]; const chan = (p, q) => { const v = [q[0] - p[0], q[1] - p[1]], t = -(p[0] * v[0] + p[1] * v[1]) / (v[0] ** 2 + v[1] ** 2); return [p[0] + t * v[0], p[1] + t * v[1]]; }; Q.H = chan(Q.A, Q.B); Q.K = chan(Q.A, Q.D); Q.M = giaoDiem(Q.H, Q.I, Q.C, Q.D); return Q; };
    [[120, 160, 60], [90, 200, 110], [150, 80, 130], [100, 100, 170]].forEach(([a, bb, d]) => { const Q = dungHinh(a, bb, d); ch(Q, dist(Q.O, Q.A)); });
    const [ia, ib, id] = so(doc(q11, /^c\) Cho biết IA = (\d+) cm, IB = (\d+) cm, ID = (\d+) cm\. Tính độ dài các đoạn thẳng IC và HM\.$/)), ic = F(ib * id, ia), cd = sqrt(add(mul(ic, ic), F(id * id))), ab = sqrt(F(ia * ia + ib * ib)), hm = add(div(F(ia * ib), ab), div(cd, F(2))), Q = dungHinh(ia, ib, id), px = dist(P.I, P.A) / ia;
    assert.ok([ic, cd, ab, hm].every(isR) && gan(dist(Q.I, Q.C), toNum(ic), 1e-9) && gan(dist(Q.H, Q.M), toNum(hm), 1e-9), ten.get(q11) + ": độ dài tính bằng toạ độ"); laDapSo(q11, `IC = ${fmt(ic)} cm; HM = ${fmt(hm)} cm`);
    [["I", "B", ib], ["I", "D", id], ["I", "C", toNum(ic)], ["H", "M", toNum(hm)]].forEach(([x, y, v]) => assert.ok(gan(dist(P[x], P[y]) / px, v, 0.02), `hình Bài 6: ${x}${y} đúng tỉ lệ`)); dungThuc(q11, [{}], 10);
    co(q9, "góc AHI = 90°", "góc AKI = 90°", "đường kính AI"); co(q10, "góc ABD = góc ACD", "góc AIH = góc ABI", "góc CIM = góc AIH", "MI = MC", "MI = MD"); co(q11, "IA/ID = IB/IC");
  },
};
const tinhLai = tinhLaiKi(RIENG);
DE.forEach(tinhLai);
assert.deepEqual(conThieu(), [], "ý, hình chưa được kiểm tra");
const soDem = { cau: ALL.length, hinh: HINH.length, he: dem.he };

/* ---------- dò lộ đáp án trong một đề (mọi ý cùng hiện) ----------
   Kết quả của một ý (sau “Đáp số:”): phần trăm, phân số, số thập phân, số từ hàng nghìn, và số nguyên từ 10 ở vị trí kết quả. Không được có ở: đề bài
   chung, chữ trong hình, đề bài của ý khác, thang chấm và lời giải của ý đứng trước. */
const lo = DE.flatMap((b) => doLo(b, b.questions).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Kết quả có ở câu khác (xem tay):\n" + lo.join("\n") + "\nKết quả đem dò: " + ALL.map((q) => ten.get(q) + " " + ketQua(q).join(" | ")).join("; "));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem: hai đề toàn tự luận, đề “Ôn chủ đề” chỉ rút câu chấm tự động nên không câu nào của kho hiện cùng hai đề này;
// các số nhỏ, cụm “x² − 14x”, “+ 2 =”, “phía dưới trục hoành” trùng nhau tình cờ
const DA_XEM = ["toan9-ck2-hn2026#4 → toan9-gk2-ngau-nhien#7: 9", "toan9-ck2-hn2026#9 → toan9-gk2-ngau-nhien#41: ob = oc",
  "toan9-ck2-hn2026#12 → toan9-ck2-de2#2: 5", "toan9-ck2-hcm2026#1 → toan9-gk2-de1#1: y = −0", "toan9-ck2-hcm2026#1 → toan9-gk2-de2#1: nằm phía dưới", "toan9-ck2-hcm2026#1 → toan9-gk2-de2#1: phía dưới trục",
  "toan9-ck2-hcm2026#1 → toan9-gk2-de2#1: dưới trục hoành", "toan9-ck2-hcm2026#1 → toan9-gk2-ngau-nhien#1: 0 0", "toan9-ck2-hcm2026#2 → toan9-gk2-de1#5: + 2 =", "toan9-ck2-hcm2026#4 → toan9-gk2-de2#10: x² − 14x", "toan9-ck2-hcm2026#4 → toan9-gk2-de2#10: − 14x +"];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.startsWith(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ----------
   TU_CHUNG: thuật ngữ của Bài 19, thay bằng dấu ngăn trước khi so (như CUM_CHUNG của tests/toan9-vao10.js); chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["có hai nghiệm phân biệt"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const CUM_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length), nho = new Map();
const khongDau = (s) => {
  if (!nho.has(s)) { let t = " " + boDau(s) + " "; CUM_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); nho.set(s, t.replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); }
  return nho.get(s);
};
TU_CHUNG.forEach((p) => assert.deepEqual(khongDau(p), ["|"], "cụm chung thay bằng dấu ngăn"));
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
// trường chữ của hai đề: [mã ý, chữ]; đề bài chung tính vào ý đầu của bài
const truong = (deBai) => DE.flatMap((b) => Object.values(b.passages).map((p) => [`${KHUNG[b.id].ma} ${p.title}`, p.text]).concat(b.questions.flatMap((q) => (deBai ? [q.q] : chu(q)).map((s) => [ten.get(q), s]))));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([at, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(at); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((at) => [...ids].map((id) => `${at} ~ ${id}: ${c}`))); };
const rieng = (b) => b.questions.filter((q) => !b.pool || q.src === b.id), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter(Boolean);
const KHAC = BANKS.filter((b) => !DE.includes(b)), tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|"));
{
  // đề bài: không trùng nguyên câu, không chuỗi 6 từ nào chung với đề bài câu khác của 9-toan.js
  const goc9 = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}−]+/gu, ""), cu = new Set(KHAC.filter((b) => b.file === "9-toan.js").flatMap((b) => b.questions.map((q) => goc9(q.q))));
  ALL.forEach((q) => assert.ok(!cu.has(goc9(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  const toan9 = KHAC.filter((b) => b.file === "9-toan.js").flatMap((b) => rieng(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) })).concat(b.pool ? [] : Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.deepEqual(tim(truong(true), toan9, 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 9-toan.js");
  // câu của mọi kho khác, cả kho cuối năm, đề thi thử vào 10, hai đề dc1
  const khac = KHAC.flatMap((b) => rieng(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(b.pool ? [] : Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
  assert.ok(khac.length > 20000 && [POOL.id, "toan9-ck2-de1", "toan9-vao10-de1", "toan9-ck1-hn2026", "toan9-ck1-hcm2026"].every((k) => khac.some((x) => x.id.startsWith(k + "#"))), "so với mọi kho, cả kho cuối năm, đề thi thử vào 10, hai đề dc1");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), khac, 6).join("\n"));
  assert.deepEqual(tim(truong(), khac, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  // giữa hai đề với nhau
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => {
    const cua = (d) => truong().filter(([at]) => at.startsWith(KHUNG[d.id].ma)), nguon = cua(c).map(([at, s]) => ({ id: at, w: tu([s]) }));
    assert.deepEqual(tim(cua(b), nguon, 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`);
  }));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = ["lop-6/toan-6-tap-1", "lop-6/toan-6-tap-2", "lop-7/toan-7-tap-1", "lop-7/toan-7-tap-2", "lop-8/toan-8-tap-1", "lop-8/toan-8-tap-2", "lop-9/toan-9-tap-1", "lop-9/toan-9-tap-2"].map((c) => path.join(BOOK, c, "chu.txt")).filter((f) => fs.existsSync(f));
if (SACH.length) {
  const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), toan9 = SACH.filter((f) => /toan-9-tap-/.test(f)); assert.equal(toan9.length, 2, "OnUp-Book có hai tập Toán 9");
  KHONG_DAY.forEach(([re, s]) => toan9.forEach((f) => assert.ok(!re.test(chuSach(f).normalize("NFC")), `KHONG_DAY: “${s}” có trong chữ OCR của Toán 9, xem lại danh sách`)));
  const nguon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), nguon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách Toán 6–9 (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
{
  const [hn, hcm] = DE, thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].replace(a, c); }, doi = (s, a, c) => { assert.ok(s.includes(a), "tự thử: hình không có «" + a + "»"); return s.split(a).join(c); };
  const hong = (b, re, f) => assert.throws(() => tinhLai(chep(b, f)), re), hongK = (b, re, f) => assert.throws(() => soatKhungKi(chep(b, f)), re), dich = (s, k, dx, dy) => { const p = diem(s)[k]; return doi(s, `cx="${p[0]}" cy="${p[1]}"`, `cx="${p[0] + dx}" cy="${p[1] + dy}"`); };
  // khung: điểm của ý, đổi chỗ hai ý, chủ đề của kì khác, số phút, lời dặn, tên đề bài chung, hai câu của bài cuối sách trong đề Hà Nội
  hongK(hn, /điểm của ý/, (c) => { c.questions[5].pt = 1; }); hongK(hcm, /đề bài mở đầu/, (c) => { const q = c.questions; [q[1], q[2]] = [q[2], q[1]]; }); hongK(hn, /chủ đề/, (c) => { c.questions[0].topic = "Biến đổi, rút gọn biểu thức chứa căn"; });
  hongK(hcm, /90 phút/, (c) => { c.minutes = 120; }); hongK(hn, /lời dặn thiếu/, (c) => { thay(c, "note", "Cuối học kì II Sở có thể ra đề khác", "Năm sau Sở có thể ra đề khác"); }); hongK(hn, /tên đề bài chung/, (c) => { thay(c.passages["ck2-hn26-bai1"], "title", "(2 điểm)", "(1 điểm)"); });
  hongK(hn, /bài cuối sách/, (c) => { c.questions[6].topic = c.questions[7].topic = "Hình cầu"; });
  assert.throws(() => soatChuKi(chep(hn, (c) => { c.questions[9].x += " Theo tính chất góc tạo bởi tia tiếp tuyến và dây cung thì hai góc bằng nhau."; })), /sách Toán 9 không dạy/); assert.throws(() => soatChuKi(chep(hcm, (c) => { c.questions[7].q += " Một thợ lặn đo áp suất."; })), /bối cảnh/);
  // đáp số, số trong lời giải, thang chấm, danh sách kết quả, bảng giá trị sai; biến đổi chỉ đúng tại nghiệm
  hong(hn, /đáp số/, (c) => thay(c.questions[1], "x", "Đáp số: khoảng 210", "Đáp số: khoảng 120")); hong(hn, /kết quả thuận lợi/, (c) => thay(c.questions[2].rubric[2], "c", "(5, 4)", "(5, 3)")); hong(hn, /sai «x² − 7x − 578 = 0»/, (c) => thay(c.questions[5].rubric[3], "c", "588", "578"));
  hong(hn, /sai «D = 8\(u \+ v\) − 6»/, (c) => thay(c.questions[4].rubric[2], "c", "8(x₁ + x₂) − 5", "8(x₁ + x₂) − 6")); hong(hn, /đúng với mọi x/, (c) => thay(c.questions[11], "x", "6 050 − 2(x² − 10x + 25)", "6 050 − 3(x² − 10x + 25)"));
  hong(hcm, /đáp số/, (c) => thay(c.questions[2], "x", "Đáp số: E = −18", "Đáp số: E = 18")); hong(hcm, /bảng giá trị/, (c) => thay(c.questions[0].rubric[0], "c", "−3; −12", "−3; −9")); hong(hcm, /đáp số/, (c) => thay(c.questions[7], "x", "Đáp số: 20%", "Đáp số: 18%")); hong(hcm, /đáp số/, (c) => thay(c.questions[10], "q", "ID = 3 cm", "ID = 6 cm"));
  // hình vẽ sai: chiều cao cột, vị trí điểm M, số đo, một điểm lệch chỗ, ô của bảng, kí hiệu góc vuông
  hong(hn, /khác chiều cao cột/, (c) => { const p = c.passages["ck2-hn26-bai1"]; p.svg = doi(p.svg, ">16<", ">17<"); }); hong(hn, /M là điểm nguyên/, (c) => { c.questions[3].svg = dich(c.questions[3].svg, "M", 11, 0); }); hong(hn, /đúng tỉ lệ|số đo/, (c) => { const p = c.passages["ck2-hn26-bai3"]; p.svg = doi(p.svg, ">30 cm<", ">40 cm<"); });
  hong(hn, /thẳng hàng/, (c) => { c.questions[10].svg = dich(c.questions[10].svg, "N", 4, 0); }); hong(hn, /H thuộc BC/, (c) => { const p = c.passages["ck2-hn26-bai4"]; p.svg = dich(p.svg, "H", 0, 5); });
  hong(hcm, /số nguyên/, (c) => { c.questions[4].svg = doi(c.questions[4].svg, ">24%<", ">25%<"); }); hong(hcm, /bốn số đo/, (c) => { const p = c.passages["ck2-hcm26-bai4"]; p.svg = doi(p.svg, ">9 cm<", ">8 cm<"); }); hong(hcm, /IK ⊥ AD|đoạn thẳng/, (c) => { const p = c.passages["ck2-hcm26-bai6"]; p.svg = dich(p.svg, "K", -6, 3); });
  assert.throws(() => kiHieuVuong(hcm.passages["ck2-hcm26-bai6"].svg.replace(/<polyline points="([\d.]+),/, (m, x) => `<polyline points="${+x + 4},`), "thử"), /kí hiệu góc vuông/);
  // dò lộ: kết quả ý sau có ở lời giải ý trước, ở đề bài chung, ở đề bài ý khác
  const lo2 = (b, f) => { const c = chep(b, f); return doLo(c, c.questions); };
  assert.deepEqual(lo2(hn, (c) => { c.questions[0].x += " Chẳng hạn D = 59."; }), ["#1 → #5: #59"]); assert.deepEqual(lo2(hcm, (c) => { c.passages["ck2-hcm26-bai4"].text += " Diện tích phủ kem là 1 480 cm²."; }), ["đề bài chung → #7: 1 480"]);
  assert.deepEqual(lo2(hcm, (c) => { c.questions[0].q += " Số ca mắc giảm 20% mỗi tháng."; }), ["#1 → #8: 20%"]);
  // bộ đọc đẳng thức: bỏ tên đoạn thẳng, đơn vị kèm số mũ; hai nghiệm x₁, x₂; hai nghiệm thực của phương trình bậc hai
  assert.deepEqual(quanHe("AB² = 6² + 8² = 100, AB = 10 cm; 1 m² = 10 000 cm²; S = πrl", "x"), [["6² + 8²", "=", "100"]]); assert.deepEqual(haiNghiem(bac2("x² − 7x − 588 = 0")).map(fmtF), ["−21", "28"]);
}
console.log(`${soDem.cau} ý của ${DE.length} đề đã tính lại đáp án; đọc lại ${soDem.hinh} hình, thử lại ${soDem.he} đẳng thức, bất đẳng thức của thang chấm, lời giải.`);
console.log("MATH OK");
