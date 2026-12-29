// Kiểm tra hai đề Toán 12 cuối năm soạn theo khung đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/12-toan.js, toan12-ck2-hn2026,
// toan12-ck2-hcm2026; Phiên N12-dc2-toan). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo khung đề chung cho cuối năm”.
// Mỗi đề có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác (“Theo đề Hà Nội 2027”) thì thêm hai chỗ đó. Bộ đọc số, hàm số, hình, các bước soát khung,
// thử lại đẳng thức, dò lộ dùng chung với tests/theoso-toan12-ck1.js: tests/doc-toan12.js.
// Khung: danh mục (tên, mã, khối, môn, file, 90 phút, pts 10, không pool, chỉ gắn ck2-l12, không ở from của đề ngẫu nhiên nào); Phần I 12 câu nhiều lựa chọn
// (0,25 điểm), Phần II 4 câu đúng/sai 4 ý (1 điểm), Phần III 6 câu trả lời ngắn (0,5 điểm, đáp án không quá 4 kí tự); chủ đề từng câu đúng chữ của ma trận
// toan12-ck2-ngau-nhien; điểm của Chương IV, V, VI (3 – 4,25 – 2,75); 34 lệnh hỏi chia 12 – 14 – 8; đề Hà Nội nhiều nhất một câu của bài cuối sách (Bài 19); lời
// dặn; Quiz.grade.
// Tính lại mọi đáp án từ số liệu trong đề: nguyên hàm thử bằng đạo hàm số; tích phân của đa thức bằng số hữu tỉ, còn lại bằng số; mặt phẳng, đường thẳng, khoảng
// cách, mặt cầu bằng số hữu tỉ; góc theo định nghĩa; xác suất bằng phân số trên bốn biến cố sơ cấp hoặc đếm trên không gian mẫu liệt kê; từng lựa chọn, từng ý
// đúng/sai, đáp số. Đọc lại mọi hình (đồ thị và phần tô trên lưới, đường gấp khúc, cầu dây văng, khung đèn hình hộp, mặt bàn, giọt nước, lăng trụ, khối gỗ, cây nến, mái
// vòm, sơ đồ hình cây, bảng); đẳng thức bằng số, đẳng thức của hàm số trong lời giải.
// Rồi: lựa chọn đúng không nổi bật, kiểu Đ/S không lặp ở cả hai đề; không dùng điều Toán 12 không dạy (KHONG_DAY), không lặp bối cảnh của đề thật và của hai đề
// cuối kì I (BOI_CANH); đáp án không trùng câu cùng chủ đề của kho, không lộ ở câu khác (DO_LO=1 in ra); đề bài không chuỗi 6 từ nào trùng đề bài câu khác của
// 12-toan.js; không chuỗi 8 từ nào trùng câu của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của mọi cuốn sách; hàm số không là hàm của sách Toán 12 (có
// ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ). Bộ kiểm tra tự thử với câu, hình cố ý viết sai.
// Chạy: node tests/theoso-toan12-ck2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, docLich } = require("./de-chung.js");
const T = require("./doc-toan12.js");
const { F, toNum, add, sub, mul, div, neg, sqrt, eq, cmp, isInt, fr, fmtSo, fmtDec, dangThucSo, dungSo, hs, rfDer, rfEval, rfSub, nghiem, ganBang, vSub, vAdd, vScale, vDot, vEq, vLen, lines, circles, polylines, texts, dist, toMau, docDoThi, khopDoThi, diem, phepChieu,
  kiemKhoi, kiemTruc, docBang, ham, hang, laNH, DUONG, GIUA, tp, tpDT, canTP, mienTo, docKhoiTX, vCross, cungPhuong, O3, I3, J3, K3, matPhang, nMP, thuocMP, kcMP, trungMP, ssMP, mpQua3, duongThang, taiDT, thuocDT, trungDT, quaHai, giaoDTMP, chieuDT, kcHaiDT, gocDT, gocDTMP, gocMP, matCau, viTriCau, dayCung,
  moHinh, moHinhDem, xacSuat, docP, docCay, td, tdE, boBa, matLangTru, choKi } = T;
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "toan12-ck2";

/* ---------- khung ----------
   Hai Sở chưa công bố cấu trúc cuối kì II: số câu, dạng câu, điểm như đề chung cuối kì I năm 2026 (KHUNG của tests/theoso-toan12-ck1.js), kiến thức đổi sang học kì
   II. bai: bài (11–19) của từng câu; chuong: điểm của Chương IV, V, VI (mặc định PO chọn, số câu ở Phần I – II – III: 4 – 1 – 2, 5 – 2 – 2, 3 – 1 – 2); muc: số lệnh
   hỏi Biết, Hiểu, Vận dụng (mỗi câu Phần II một ý Biết, hai ý Hiểu, một ý Vận dụng). */
const KHUNG = {
  "toan12-ck2-hn2026": { noi: "Hà Nội", ma: "hn26", bai: [11, 14, 12, 17, 18, 13, 15, 18, 12, 14, 16, 18, /**/ 12, 14, 17, 19, /**/ 13, 13, 16, 15, 18, 18], chuong: [3, 4.25, 2.75], muc: [12, 14, 8] },
  "toan12-ck2-hcm2026": { noi: "TP.HCM", ma: "hcm26", bai: [11, 12, 14, 18, 13, 15, 17, 11, 16, 18, 14, 19, /**/ 13, 14, 15, 18, /**/ 12, 13, 17, 16, 19, 19], chuong: [3, 4.25, 2.75], muc: [12, 14, 8] },
};
const { POOL, CD, DE, ALL, ten, soatKhung, soatLuaChon, soatKieu, soatChu, chu, cau, doc, so, hinh, chon, bonY, dapSo, co, diemDe, vecDe, mpDe, tinhLai: tinhLaiKi, conThieu, dem, TOAN12, trungDapAn, doLo, chep } =
  choKi({ Quiz, BANKS, EVENTS, KI, KHUNG, suKien: "ck2-l12", tenKi: "Cuối năm", nam: 2026, baiDau: 11, chuong: (bai) => (bai <= 13 ? 0 : bai <= 17 ? 1 : 2), dan: ["Đề soạn mới cho học kì II, ", "Cuối học kì II Sở có thể ra đề khác"] });
assert.equal(CD.length, 9, "chín chủ đề, mỗi bài một chủ đề");
const soatKhungKi = (b) => { soatKhung(b); if (KHUNG[b.id].noi === "Hà Nội") assert.ok(b.questions.filter((q) => q.topic === CD[8]).length <= 1, b.id + ": Hà Nội chỉ kiểm tra phần đã học, nhiều nhất một câu của bài cuối sách"); };
DE.forEach(soatKhungKi);

/* ---------- lựa chọn đúng không nổi bật, kiểu Đ/S không lặp ---------- */
DE.forEach(soatLuaChon);
soatKieu(ALL);

/* ---------- chỉ dùng điều Toán 12 có dạy; không lặp bối cảnh ----------
   KHONG_DAY: có OnUp-Book thì kiểm tra lại, các cụm này không có trong chữ OCR của hai tập. BOI_CANH: bối cảnh của đề thật (như tests/theoso-toan12-ck1.js), rồi
   vật, tình huống của hai đề cuối kì I theo đề của Sở (CANH_DC1: mỗi mẫu phải thật sự có ở một trong hai đề đó). */
const KHONG_DAY = [[/từng phần/i, "tích phân từng phần"], [/đổi biến/i, "đổi biến số"], [/số phức/i, "số phức"], [/Bernoulli|kì vọng/i, "công thức Bernoulli, kì vọng"], [/tích hỗn tạp/i, "tích hỗn tạp"], [/khối đa diện đều|bát diện/i, "khối đa diện đều"]];
const CANH_DC1 = [/xe đạp điện/, /tai nghe/, /tàu lặn/, /chụp đèn/, /gõ bàn phím/, /tấm kính/, /con bò|lượng sữa/, /thang máy/, /mứt Tết/, /bóng thám không/, /nước sạch/, /xe máy điện/, /dưỡng sinh/, /máy tiện/];
const BOI_CANH = [/lợi nhuận|doanh thu/i, /cà phê/i, /máy bay|không lưu/i, /chóp cụt/i, /internet|mạng xã hội/i, /12A|12B|điểm (?:kiểm tra|thi)/, /bể (?:chứa )?nước/i, /drone|flycam|thiết bị bay/i, /cây giống/i, /quả cam/i, /đến trường|tự học/i, /parabol/i].concat(CANH_DC1);
const soatChuKi = (b) => soatChu(b, KHONG_DAY, BOI_CANH, "sách Toán 12 không dạy");
DE.forEach(soatChuKi);
{ const cu = BANKS.filter((b) => /^toan12-ck1-(?:hn|hcm)2026$/.test(b.id)).flatMap((b) => b.questions.map((q) => q.q)); assert.ok(cu.length === 44 && CANH_DC1.every((re) => cu.some((t) => re.test(t))), "CANH_DC1: mẫu không có ở đề nào: " + CANH_DC1.filter((re) => !cu.some((t) => re.test(t)))); }

/* ---------- tính lại đáp án ---------- */
const DUOI = "([₋₀-₉]+)", TREN = "([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)", can = (m, i) => canTP(m[i], m[i + 1]); // cận của tích phân viết trên một dòng
const cham = (g) => g.dots.map((p) => p.map((v) => Math.round(v * 100) / 100)), tron2 = (v) => Math.round(v * 100) / 100;
// biểu thức “± ∫ₐᵇ [f(x) − g(x)]dx ± …” với f, g là hàm số thực; k∫ₐᵇ [f(x)]²dx
const tongTP = (s, fg) => {
  const re = new RegExp(`(?:^| ([+−]) )(−)?(π)?∫${DUOI}${TREN} (?:\\[([fg])\\(x\\) − ([fg])\\(x\\)\\]|\\[(f)\\(x\\)\\]²|(f)\\(x\\))dx`, "g"); let v = 0, het = 0;
  for (const m of s.matchAll(re)) { assert.equal(m.index, het, "không đọc được: " + s); het = m.index + m[0].length; const [a, b] = can(m, 4).map(toNum), h = m[6] ? (x) => fg[m[6]](x) - fg[m[7]](x) : m[8] ? (x) => fg.f(x) ** 2 : fg.f; v += (m[1] === "−" ? -1 : 1) * (m[2] ? -1 : 1) * (m[3] ? Math.PI : 1) * tp(h, a, b); }
  assert.equal(het, s.length, "không đọc hết: " + s); return v;
};
// số đo góc (độ) ghi ở lời giải “cos φ = p/q” khớp góc tính theo định nghĩa
const cosGhi = (q, goc) => { const m = [...q.x.matchAll(/ = (\d+\/\d+), suy ra φ ≈ /g)]; assert.ok(m.length === 1 && Math.abs(toNum(fr(m[0][1])) - Math.cos(goc * Math.PI / 180)) < 1e-9, ten.get(q) + ": côsin ghi trong lời giải"); };
const dem1 = (tu, den, f) => { let k = 0; for (let i = tu; i <= den; i++) if (f(i)) k++; return k; };
// làm tròn: kết quả như nhau khi lấy π của máy tính hay 3,14
const nhuNhauPi = (q, k, chuSo) => assert.equal(T.lamTron(k * 3.14, chuSo), T.lamTron(k * Math.PI, chuSo), ten.get(q) + ": làm tròn phải như nhau khi dùng π của máy tính hay 3,14");

const RIENG = {
  "toan12-ck2-hn2026": (b) => {
    // 1. nguyên hàm của 6√x: √x là luỹ thừa với số mũ 1/2
    { const q = cau(b, 1), f = ham(doc(q, /^Xét trên khoảng \(0; \+∞\), ∫\((.+)\)dx bằng$/)[1]); chon(q, /^(.+) \+ C$/, (m) => laNH(ham(m[1]), f, DUONG)); assert.ok(laNH(ham("2/3 · x√x"), ham("√x"), DUONG) && laNH(f, ham("3/√x"), DUONG), "hn26#1: hai điều ghi ở lời giải"); }
    // 2. giao điểm của mặt phẳng và trục Oy
    { const q = cau(b, 2), P = mpDe(q, "P"); doc(q, /^Trong không gian Oxyz, trục Oy cắt mặt phẳng \(P\)/); chon(q, /^(\(.+\))$/, (m) => { const M = tdE(m[1]); return eq(M[0], F(0)) && eq(M[2], F(0)) && thuocMP(P, M); }); }
    // 3. tích phân của 1/cos² x
    { const q = cau(b, 3), m0 = doc(q, /^Tích phân từ (.+) đến (.+) của hàm số f\(x\) = (.+) bằng$/), f = ham(m0[3]), v = tp(f, hang(m0[1]), hang(m0[2])); assert.ok(laNH(ham("tan x"), f, GIUA)); chon(q, /^(.+)$/, (m) => ganBang(hang(m[1]), v)); }
    // 4. đường kính mặt cầu
    { const q = cau(b, 4), c = matCau(doc(q, /đường kính của mặt cầu \(S\): (.+) có độ dài bằng$/)[1]), R = sqrt(c.R2); chon(q, /^(\d+)$/, (m) => eq(fr(m[1]), mul(F(2), R))); co(q, `R² = ${fmtSo(c.R2)} nên R = ${fmtSo(R)}`); assert.ok(q.o.includes(fmtSo(R)) && q.o.includes(fmtSo(c.R2)), "hn26#4: lựa chọn sai là bán kính, là vế phải"); }
    // 5. nghĩa của kí hiệu P(B | A)
    { const q = cau(b, 5), [, A, B] = doc(q, /A: “Người được gặp ([^”]+)” và B: “Người được gặp ([^”]+)”\. Kí hiệu P\(B \| A\) chỉ xác suất để người đó$/); chon(q, /^(.+)$/, (m) => m[1] === `${B}, nếu đã biết người đó ${A}`); assert.ok(q.o.includes(`${A}, nếu đã biết người đó ${B}`), "hn26#5: có lựa chọn đổi vai trò"); }
    // 6. diện tích giữa hai đồ thị cắt nhau
    { const q = cau(b, 6), g = hinh(q, docDoThi), fr_ = hs("x³/2 − 3x²/2 + 3"), gr = hs("(x + 3)/2"), fg = { f: (x) => T.rfEvalF(fr_, x), g: (x) => T.rfEvalF(gr, x) }, mien = mienTo(g, [fg.f, fg.g], "hn26#6"), S = mien.reduce((s, m) => s + m.S, 0);
      assert.deepEqual(nghiem(rfSub(fr_, gr).P).map(toNum), [-1, 1, 3], "hn26#6: ba giao điểm"); assert.deepEqual(mien.map((m) => [m.a, m.b]), [[-1, 1], [1, 3]], "hn26#6: hai phần tô màu");
      // mỗi đường cong của hình là đúng một trong hai đồ thị; nhãn “y = f(x)”, “y = g(x)” gần đồ thị của nó hơn
      const la = (c, h) => khopDoThi(Object.assign({}, g, { curves: [c] }), h), cf = g.curves.filter((c) => la(c, fr_)), cg = g.curves.filter((c) => la(c, gr)); assert.ok(g.curves.length === 2 && cf.length === 1 && cg.length === 1, "hn26#6: hai đường cong là đồ thị của f, g");
      ["f", "g"].forEach((t) => { const n = texts(q.svg).filter((x) => x.t === `y = ${t}(x)`); assert.equal(n.length, 1); const at = g.toM([n[0].at[0], n[0].at[1] - 5]), kc = (c) => Math.min(...c.map((p) => dist(p, at))), [gan, xa] = t === "f" ? [cf[0], cg[0]] : [cg[0], cf[0]]; assert.ok(kc(gan) < 1 && kc(gan) < kc(xa), "hn26#6: nhãn y = " + t + "(x) cạnh đúng đồ thị"); });
      doc(q, /^Hình phẳng được tô màu trong hình vẽ giới hạn bởi hai đường y = f\(x\), y = g\(x\) và có diện tích bằng$/); chon(q, /^(.+)$/, (m) => Math.abs(tongTP(m[1], fg) - S) < 0.02); }
    // 7. đường thẳng OM
    { const q = cau(b, 7), M = diemDe(q, "M"); doc(q, /Phương trình chính tắc của đường thẳng OM \(O là gốc toạ độ\) là$/); chon(q, /^(.+)$/, (m) => { const d = duongThang(m[1]); return thuocDT(d, O3) && thuocDT(d, M); }); co(q, q.o[0]); }
    // 8. xác suất có điều kiện của biến cố đối
    { const q = cau(b, 8), p = docP(q.q)["A | B"]; doc(q, /Xác suất P\(Ā \| B\) bằng$/); [F(1, 5), F(2, 3), F(9, 10)].forEach((pB) => { const mo = { "11": mul(pB, p), "01": mul(pB, sub(F(1), p)), "10": F(1, 50), "00": sub(sub(F(1), pB), F(1, 50)) }; assert.ok(eq(xacSuat(mo, "A | B"), p)); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), xacSuat(mo, "Ā | B"))); }); }
    // 9. tích phân đọc từ đường gấp khúc
    { const q = cau(b, 9), g = hinh(q, docDoThi), [, a, c, ...cc] = doc(q, new RegExp(`trên đoạn \\[(\\d+); (\\d+)\\] gồm hai đoạn thẳng \\(hình vẽ\\)\\. Giá trị của ∫${DUOI}${TREN} f\\(x\\)dx bằng$`)), V = g.curves[0].map((p) => p.map((v) => F(Math.round(v)))); assert.ok(g.curves.length === 1 && V.length === 3 && g.curves[0].every((p) => p.every((v) => Math.abs(v - Math.round(v)) < 0.01)), "hn26#9: ba đỉnh ở nút lưới");
      assert.ok(eq(V[0][0], F(+a)) && eq(V[2][0], F(+c)) && canTP(...cc).every((v, i) => eq(v, F(+[a, c][i]))), "hn26#9: cận là hai đầu mút"); assert.deepEqual(cham(g), [V[0], V[2]].map((p) => p.map(toNum)), "hn26#9: hai đầu mút được đánh dấu");
      const tpDoan = (p, r) => mul(sub(r[0], p[0]), div(add(p[1], r[1]), F(2))), I = add(tpDoan(V[0], V[1]), tpDoan(V[1], V[2])), x0 = sub(V[1][0], div(mul(V[1][1], sub(V[2][0], V[1][0])), sub(V[2][1], V[1][1]))), duoi = div(mul(sub(V[2][0], x0), neg(V[2][1])), F(2)), tren = add(I, duoi);
      chon(q, /^(\d+)$/, (m) => eq(fr(m[1]), I)); co(q, `f(x)dx = (${fmtSo(x0)} + ${fmtSo(V[1][0])}) · ${fmtSo(V[1][1])}/2 − 2 · 2/2 = ${fmtSo(I)}`, `Số ${fmtSo(add(tren, duoi))} là tổng diện tích`); assert.ok(eq(duoi, F(2)), "hn26#9: tam giác ở dưới trục hoành"); }
    // 10. mặt phẳng cách đều hai mặt phẳng song song
    { const q = cau(b, 10), P = mpDe(q, "P"), Q = mpDe(q, "Q"); assert.ok(ssMP(P, Q)); doc(q, /Các điểm cách đều \(P\) và \(Q\) tạo thành mặt phẳng có phương trình$/); const G = nMP(P).concat(div(add(P[3], Q[3]), F(2))), M = vScale(nMP(P), div(neg(G[3]), vDot(nMP(P), nMP(P)))); assert.ok(eq(nMP(P)[0], nMP(Q)[0]) && thuocMP(G, M) && eq(kcMP(M, P), kcMP(M, Q)), "hn26#10: mặt phẳng cách đều");
      chon(q, /^(.+ = 0)$/, (m) => trungMP(matPhang(m[1]), G)); const [A, B, I] = ["A", "B", "I"].map((k) => diemDe({ q: q.x }, k)); assert.ok(thuocMP(P, A) && thuocMP(Q, B) && vEq(I, vScale(vAdd(A, B), F(1, 2))) && thuocMP(G, I), "hn26#10: các điểm ở lời giải"); }
    // 11. côsin của góc giữa hai mặt phẳng
    { const q = cau(b, 11), n = nMP(mpDe(q, "P")); doc(q, /gọi φ là góc giữa mặt phẳng \(P\): .+ và mặt phẳng toạ độ \(Oxz\)\. Khi đó cos φ bằng$/); chon(q, /^(.+)$/, (m) => ganBang(fr(m[1]), Math.cos(gocMP(n, J3) * Math.PI / 180))); co(q, "n = " + td(n), "= " + fmtSo(vLen(n))); }
    // 12. vòng quay: đếm trên không gian mẫu
    { const q = cau(b, 12), [, n1, n2] = doc(q, /có (\d+) ô bằng nhau, đánh số 1; 2; …; (\d+)\. .*biết rằng kim dừng ở ô ghi số lẻ\. Xác suất để số ở ô đó chia hết cho 3 bằng$/).map(Number), le = (i) => i % 2 === 1, ba = (i) => i % 3 === 0; assert.equal(n1, n2);
      const nLe = dem1(1, n1, le), ca = dem1(1, n1, (i) => le(i) && ba(i)), nBa = dem1(1, n1, ba); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), F(ca, nLe))); assert.deepEqual(q.o.slice(1).map((s) => fmtSo(fr(s))).sort(), [F(ca, n1), F(ca, nBa), F(nBa, n1)].map(fmtSo).sort(), "hn26#12: ba lựa chọn sai là P(AB), P(B | A), P(A)"); co(q, `còn ${nLe} khả năng`, `kết quả là ${fmtSo(F(ca, nBa))}`); }
    // 13. xe buýt: tăng tốc, chạy đều, giảm tốc đều
    { const q = cau(b, 13), v = hs(doc(q, /v\(t\) = (.+?)\. Trong/)[1], "t"), [t1] = so(q, /Trong (\d+) giây đầu/), [t2] = so(q, /Trong (\d+) giây tiếp theo/), [a] = so(q, /mỗi giây vận tốc giảm (.+?) m\/s/), v1 = rfEval(v, t1), s1 = tpDT(v, F(0), t1), ts = div(v1, a), s3 = tpDT(hs("v − at", "t", { v: v1, a }), F(0), ts), S = add(add(s1, mul(v1, t2)), s3);
      assert.ok(eq(rfEval(v, F(0)), F(0)) && toNum(rfEval(rfDer(v), t1)) > 0 && nghiem(rfDer(v).P).every((x) => toNum(x) <= 0 || cmp(x, t1) >= 0) && isInt(ts), "hn26#13: vận tốc tăng suốt giai đoạn đầu, giảm tốc hết số nguyên giây"); doc(q, new RegExp(`vận tốc đã đạt được tại thời điểm t = ${fmtSo(t1)}\\.`));
      assert.ok(!eq(s1, div(mul(v1, t1), F(2))) && laNH(ham("0,8t² − 0,02t³"), (x) => T.rfEvalF(v, x)), "hn26#13: ý b sai nếu coi xe tăng tốc đều; nguyên hàm ở lời giải");
      bonY(q, [[/^Tại thời điểm t = (\d+), vận tốc của xe là (.+) m\/s$/, (m) => eq(rfEval(v, fr(m[1])), fr(m[2]))], [/^Trong (\d+) giây đầu, xe đi được (.+) m$/, (m) => eq(fr(m[1]), t1) && eq(fr(m[2]), s1)], [/^Từ lúc bắt đầu giảm tốc đến lúc dừng hẳn, xe đi thêm (.+) m$/, (m) => eq(fr(m[1]), s3)], [/^Hai trạm A và B cách nhau (.+) m$/, (m) => eq(fr(m[1]), S)]]);
      co(q, `bằng 0 khi x = ${fmtSo(ts)}`, `= ${fmtSo(s3)} (m)`, `= ${fmtSo(S)} (m)`); }
    // 14. cầu dây văng
    { const q = cau(b, 14), S = diemDe(q, "S"), A = diemDe(q, "A"), B = diemDe(q, "B"), P = mpQua3(S, A, B), d = quaHai(S, A), D = hinh(q, diem), pc = phepChieu({ O: O3, S, A, B }, D, "hn26#14"); assert.ok([A, B].every((p) => eq(p[2], F(0))) && vEq(vAdd(A, B), [F(0), mul(F(2), A[1]), F(0)]) && S[0].n === 0 && S[1].n === 0, "hn26#14: hai điểm neo ở hai mép đường, tháp thẳng đứng");
      kiemTruc(q.svg, pc, "hn26#14"); const L = lines(q.svg), noi = (p, r) => L.filter((l) => l.w >= 2 && ((dist(l.a, D[p]) < 0.3 && dist(l.b, D[r]) < 0.3) || (dist(l.b, D[p]) < 0.3 && dist(l.a, D[r]) < 0.3))).length; assert.ok(noi("S", "A") === 1 && noi("S", "B") === 1 && noi("O", "S") === 1 && Math.abs(D.S[0] - D.O[0]) < 0.3 && D.S[1] < D.O[1], "hn26#14: tháp OS thẳng đứng, hai dây SA, SB");
      const den = (z) => taiDT(d, div(sub(z, S[2]), d.u[2]));
      bonY(q, [[/^Vectơ u = (\(.+\)) là một vectơ chỉ phương của đường thẳng SA$/, (m) => cungPhuong(tdE(m[1]), d.u)], [/^Mặt phẳng \(SAB\) có phương trình (.+ = 0)$/, (m) => trungMP(matPhang(m[1]), P)], [/^Khoảng cách từ chân tháp O đến mặt phẳng \(SAB\) bằng (.+) m$/, (m) => eq(kcMP(O3, P), fr(m[1]))], [/^Một chiếc đèn gắn trên dây SA ở độ cao (\d+) m so với mặt đường thì cách A (.+) m$/, (m) => eq(vLen(vSub(den(fr(m[1])), A)), fr(m[2]))]]);
      assert.ok(q.o[1].includes("4y + 3z") && !trungMP(matPhang("4y + 3z − 108 = 0"), P)); co(q, "3y + 4z − 144 = 0", `= ${fmtSo(vLen(d.u))} (m)`, "{x = 11t; y = 48t; z = 36 − 36t}"); assert.ok(trungMP(matPhang("3y + 4z − 144 = 0"), P) && trungDT(duongThang("{x = 11t; y = 48t; z = 36 − 36t}"), d) && vEq(vCross(I3, d.u), tdE("(0; 36; 48)")), "hn26#14: các bước ở lời giải"); }
    // 15. mặt cầu, điểm, đường thẳng
    { const q = cau(b, 15), c = matCau(doc(q, /cho mặt cầu \(S\): (.+? = 0) và đường thẳng/)[1]), d = duongThang(doc(q, /đường thẳng d: (\{.+?\})/)[1]), H = taiDT(d, chieuDT(c.I, d));
      bonY(q, [[/^Tâm của \(S\) là I(\(.+\))$/, (m) => vEq(tdE(m[1]), c.I)], [/^Điểm M(\(.+\)) thuộc \(S\)$/, (m) => viTriCau(c, tdE(m[1])) === 0], [/^Gốc toạ độ O nằm ngoài \(S\)$/, () => viTriCau(c, O3) > 0], [/^Đường thẳng d cắt \(S\) tại hai điểm cách nhau (.+) đơn vị$/, (m) => eq(dayCung(c, d), fr(m[1]))]]);
      co(q, "tâm là I" + td(c.I), "bán kính R = " + fmtSo(sqrt(c.R2)), `OI² = 9 + 4 + 1 = ${fmtSo(vDot(c.I, c.I))}`, "vectơ IH = " + td(vSub(H, c.I)), "IH = " + fmtSo(vLen(vSub(H, c.I)))); const c2 = matCau(doc({ q: q.x }, /của \(S\): (.+?), nên tâm/)[1]); assert.ok(vEq(c2.I, c.I) && eq(c2.R2, c.R2), "hn26#15: phương trình ở lời giải"); }
    // 16. hai lò ấp trứng
    { const q = cau(b, 16), [p1, p2] = so(q, /lò I ấp (\d+)% số trứng, lò II ấp (\d+)% còn lại/), [n1, n2] = so(q, /của lò I là (\d+)%, của lò II là (\d+)%\./), pc = (v) => div(v, F(100)); assert.ok(eq(add(p1, p2), F(100))); const mo = moHinh(pc(p1), pc(n1), pc(n2)); doc(q, /xét hai biến cố A: “Quả trứng ấp ở lò I” và B: “Quả trứng nở”\./);
      const y = [/^P\((.+)\) = (.+)$/, (m) => eq(xacSuat(mo, m[1]), fr(m[2]))]; bonY(q, [y, y, y, [/^Nếu biết quả trứng đã nở thì xác suất để quả đó ấp ở lò I lớn hơn (.+)$/, (m) => cmp(xacSuat(mo, "A | B"), fr(m[1])) > 0]]);
      co(q, `= ${fmtDec(xacSuat(mo, "B"))}.`, `= ${fmtSo(xacSuat(mo, "A | B"))} ≈ 0,571`); assert.ok(eq(div(add(pc(n1), pc(n2)), F(2)), fr(/^P\(B\) = (.+)$/.exec(q.o[1])[1])) && !eq(xacSuat(mo, "B"), xacSuat(mo, "A | B̄")), "hn26#16: ý b là trung bình cộng của hai tỉ lệ; ý c không trùng giá trị của P(B)"); }
    // 17. mặt bàn khoét: diện tích hình chữ nhật trừ phần dưới đường cong
    { const q = cau(b, 17), [dai, rong] = so(q, /hình chữ nhật dài (\d+) dm, rộng (\d+) dm/), f = hs(doc(q, /đồ thị hàm số y = (.+?)\. Tính diện tích mặt bàn \(đơn vị: dm²\)\.$/)[1]), [x1, x2] = nghiem(f.P), kh = tpDT(f, x1, x2), S = sub(mul(dai, rong), kh); dapSo(q, S); assert.ok(laNH(ham("3x − x³/9"), (x) => T.rfEvalF(f, x)), "hn26#17: nguyên hàm ở lời giải"); co(q, `x = ${fmtSo(x1)} hoặc x = ${fmtSo(x2)}`, `= ${fmtSo(kh)} (dm²)`, `= ${fmtSo(mul(dai, rong))} (dm²)`);
      hinh(q, (svg) => { // một miền tô màu là mặt bàn; đơn vị lấy từ bề rộng của tấm gỗ
        const t = toMau(svg); assert.ok(t.length === 1 && t[0].mau === "acc 0.6", "hn26#17: phần tô màu là mặt bàn"); const xs = t[0].p.map((p) => p[0]), ys = t[0].p.map((p) => p[1]), u = (Math.max(...xs) - Math.min(...xs)) / toNum(dai), X0 = (Math.max(...xs) + Math.min(...xs)) / 2, Y0 = Math.max(...ys), toM = (p) => [(p[0] - X0) / u, (Y0 - p[1]) / u];
        const dt = Math.abs(t[0].p.reduce((s, p, i) => { const r = t[0].p[(i + 1) % t[0].p.length]; return s + p[0] * r[1] - p[1] * r[0]; }, 0)) / 2 / (u * u); assert.ok(Math.abs(dt - toNum(S)) < 0.1 && Math.abs((Y0 - Math.min(...ys)) / u - toNum(rong)) < 0.02, "hn26#17: hình đúng tỉ lệ, diện tích phần tô màu"); const cg = polylines(svg).filter((p) => p.stroke === "acc"); assert.ok(cg.length === 1 && cg[0].p.map(toM).every(([x, y]) => Math.abs(T.rfEvalF(f, x) - y) < 0.02), "hn26#17: mép khoét");
        const T_ = texts(svg); assert.ok([`${fmtSo(dai)} dm`, `${fmtSo(rong)} dm`].every((s) => T_.some((x) => x.t === s)) && T_.filter((x) => /^−?\d+$/.test(x.t)).every((x) => Math.abs(X0 + +x.t.replace("−", "-") * u - x.at[0]) < 0.6), "hn26#17: kích thước, số trên trục Ox"); const tr = lines(svg).filter((l) => l.w === 1.5); assert.ok(tr.some((l) => l.a[1] === l.b[1] && Math.abs(l.a[1] - Y0) < 0.2) && tr.some((l) => l.a[0] === l.b[0] && Math.abs(l.a[0] - X0) < 0.2), "hn26#17: hai trục"); }); }
    // 18. viên pha lê hình giọt nước
    { const q = cau(b, 18), [, e, a, c] = doc(q, /đồ thị hàm số y = (.+), với (\d+) ≤ x ≤ (\d+), quay quanh trục Ox/), f = ham(e), y2 = hs("(3x² − x³)/4"); [0.3, 1.1, 2.4, 2.9].forEach((x) => assert.ok(ganBang(f(x) ** 2, T.rfEvalF(y2, x)), "hn26#18: y² ở lời giải")); const k = tpDT(y2, F(+a), F(+c)), V = tp((x) => Math.PI * f(x) ** 2, +a, +c); assert.ok(ganBang(V, toNum(k) * Math.PI)); dapSo(q, V); nhuNhauPi(q, toNum(k), 1); co(q, `= ${k.n}π/${k.d} ≈ `); hinh(q, docKhoiTX, f, +a, +c); }
    // 19. hai dây đèn là hai đường chéo của hình hộp chữ nhật, nằm trong hộp nên vẽ nét đứt
    { const q = cau(b, 19), [dx, dy, dz] = so(q, /AB = (\d+) cm, AD = (\d+) cm, AA′ = (\d+) cm\./), z = F(0), P = { A: [z, z, z], B: [dx, z, z], C: [dx, dy, z], D: [z, dy, z], "A′": [z, z, dz], "B′": [dx, z, dz], "C′": [dx, dy, dz], "D′": [z, dy, dz] }, [, u, v] = doc(q, /hai đường chéo (\S+) và (\S+) \(hình vẽ\)\. Hai dây đèn đó tạo với nhau/), [a, c] = [u, v].map((s) => boBa(P, "vectơ " + s)), g = gocDT(a, c); dapSo(q, g); cosGhi(q, g);
      kiemKhoi(q.svg, hinh(q, diem), P, matLangTru(["A", "B", "C", "D"]), "hn26#19", ["A′-C", "B′-D"]); const D = diem(q.svg, "hn26#19"); [u, v].forEach((s) => { const [p, r] = T.ten2(s); assert.ok(lines(q.svg).some((l) => l.stroke === "acc" && l.dash && [[l.a, l.b], [l.b, l.a]].some(([m, n]) => dist(m, D[p]) < 0.3 && dist(n, D[r]) < 0.3)), "hn26#19: hình có dây " + s); });
      co(q, `vectơ ${u} = ${td(a)}`, `vectơ ${v} = ${td(c)}`, "= " + fmtSo(vLen(a))); assert.ok(eq(vLen(a), vLen(c))); }
    // 20. quãng đường ngắn nhất từ A tới mặt hồ rồi tới B: lấy điểm đối xứng, thử lại bằng cách dò mọi điểm trên lưới
    { const q = cau(b, 20), A = diemDe(q, "A"), B = diemDe(q, "B"), A2 = [A[0], A[1], neg(A[2])], d = quaHai(A2, B), t = giaoDTMP(d, matPhang("(Oxy)")), M = taiDT(d, t), S = vLen(d.u); assert.ok(toNum(t) > 0 && toNum(t) < 1 && toNum(A[2]) > 0 && toNum(B[2]) > 0); dapSo(q, S); assert.ok(eq(add(vLen(vSub(M, A)), vLen(vSub(B, M))), S));
      for (let x = -10; x <= 25; x += 0.5) for (let y = -10; y <= 30; y += 0.5) assert.ok(Math.hypot(x - toNum(A[0]), y - toNum(A[1]), toNum(A[2])) + Math.hypot(x - toNum(B[0]), y - toNum(B[1]), toNum(B[2])) >= toNum(S) - 1e-9, "hn26#20: không có điểm nào cho quãng đường ngắn hơn");
      co(q, "A′" + td(A2), "Vectơ A′B = " + td(d.u), "tại điểm " + td(M)); const dx = duongThang(doc({ q: q.x }, /đường thẳng A′B: (\{.+?\})/)[1]); assert.ok(trungDT(dx, d) && eq(giaoDTMP(dx, matPhang("(Oxy)")), F(1)), "hn26#20: phương trình đường thẳng A′B"); }
    // 21. lốp xe: dùng được trên 30 000 km thì dùng được trên 20 000 km
    { const q = cau(b, 21), [k1, p1, k2, p2, k3] = so(q, /dùng được trên ([\d ]+) km là (0,\d+) và xác suất để dùng được trên ([\d ]+) km là (0,\d+)\. Một chiếc lốp của hãng đã chạy ([\d ]+) km mà vẫn dùng tốt\. Xác suất để chiếc lốp đó dùng được trên 30 000 km bằng bao nhiêu\?$/); assert.ok(eq(k1, k3) && cmp(k1, k2) < 0 && cmp(p2, p1) < 0 && eq(k2, F(30000))); dapSo(q, div(p2, p1)); co(q, `${fmtDec(p2)}/${fmtDec(p1)} = `); }
    // 22. chùm chìa khoá: đếm trên các cách xếp thứ tự thử
    { const q = cau(b, 22), [n, k] = so(q, /có (\d+) chiếc trông giống nhau, chỉ có (\d+) chiếc trong đó mở được/).map(toNum); assert.equal(k, 2); doc(q, /Biết rằng chiếc đầu tiên không mở được cửa, tính xác suất để bác mở được cửa khi thử thêm không quá hai chiếc nữa/);
      let mau = 0, tot = 0; for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (i > 1) { mau++; if (i <= 3) tot++; } dapSo(q, F(tot, mau)); co(q, `= ${fmtSo(F(tot, mau))} ≈ `, `còn ${n - 1} chiếc`); }
  },
  "toan12-ck2-hcm2026": (b) => {
    // 1. nguyên hàm của tổng hai luỹ thừa
    { const q = cau(b, 1), f = ham(doc(q, /^Với x > 0, ∫\((.+)\)dx bằng$/)[1]); chon(q, /^(.+) \+ C$/, (m) => laNH(ham(m[1]), f, DUONG)); assert.ok(laNH(f, ham("24x² − 6/x³"), DUONG), "hcm26#1: đạo hàm ở lời giải"); }
    // 2. tính chất cộng của tích phân
    { const q = cau(b, 2), m0 = doc(q, new RegExp(`^Biết ∫${DUOI}${TREN} f\\(x\\)dx = (.+) và ∫${DUOI}${TREN} f\\(x\\)dx = (.+)\\. Khi đó ∫${DUOI}${TREN} f\\(x\\)dx bằng$`)), [a, c] = can(m0, 1), [d, e] = can(m0, 4), [g, h] = can(m0, 7); assert.ok(eq(a, g) && eq(h, d) && eq(c, e) && cmp(a, d) < 0 && cmp(d, c) < 0); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), sub(fr(m0[3]), fr(m0[6])))); }
    // 3. hai mặt phẳng không có điểm chung
    { const q = cau(b, 3), P = mpDe(q, "P"); doc(q, /mặt phẳng không có điểm chung với \(P\) là$/); chon(q, /^(.+ = 0)$/, (m) => ssMP(P, matPhang(m[1]))); assert.ok(q.o.slice(1).filter((s) => trungMP(P, matPhang(s))).length === 1, "hcm26#3: một lựa chọn sai là phương trình khác của chính (P)"); }
    // 4. đọc sơ đồ hình cây
    { const q = cau(b, 4), mo = hinh(q, docCay); doc(q, /xác suất của biến cố ĀB bằng$/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), xacSuat(mo, "ĀB"))); co(q, `P(ĀB) = P(Ā) · P(B | Ā) = ${fmtDec(xacSuat(mo, "Ā"))} · ${fmtDec(xacSuat(mo, "B | Ā"))} = ${fmtDec(xacSuat(mo, "ĀB"))}`); }
    // 5. diện tích phần nằm phía dưới trục hoành
    { const q = cau(b, 5), g = hinh(q, docDoThi), h = hs("x²/2 − 2x − 1"), f = (x) => T.rfEvalF(h, x), mien = mienTo(g, [f], "hcm26#5"); assert.ok(khopDoThi(g, h) && mien.length === 1 && mien[0].a === 0 && mien[0].b === 4 && f(0) < 0 && f(4) < 0, "hcm26#5: đồ thị, phần tô màu từ x = 0 đến x = 4, phía dưới trục hoành"); chon(q, /^S = (.+)$/, (m) => Math.abs(tongTP(m[1], { f }) - mien[0].S) < 0.02); }
    // 6. đường thẳng song song với trục Oz
    { const q = cau(b, 6), M = diemDe(q, "M"); doc(q, /đường thẳng song song với trục Oz và đi qua điểm M/); chon(q, /^(\{.+\})$/, (m) => { const d = duongThang(m[1]); return cungPhuong(d.u, K3) && thuocDT(d, M); }); }
    // 7. mặt cầu tiếp xúc với (Oxy)
    { const q = cau(b, 7), I = diemDe(q, "I"), R = kcMP(I, matPhang("(Oxy)")); doc(q, /có tâm I\(.+\) và tiếp xúc với mặt phẳng \(Oxy\) có phương trình là$/); chon(q, /^(.+)$/, (m) => { const c = matCau(m[1]); return vEq(c.I, I) && eq(c.R2, mul(R, R)); }); co(q, `Số ${fmtSo(vDot(I, I))} là OI²`); }
    // 8. F(π) từ F′ và F(π/2)
    { const q = cau(b, 8), [, e, c] = doc(q, /F′\(x\) = (.+?) với mọi x ∈ ℝ và F\(π\/2\) = (.+?)\. Giá trị F\(π\) bằng$/), v = toNum(fr(c)) + tp(ham(e), Math.PI / 2, Math.PI); chon(q, /^(.+)$/, (m) => ganBang(fr(m[1]), v)); assert.ok(laNH(ham("2sin x − 3"), ham(e)) && ganBang(ham("2sin x − 3")(Math.PI / 2), fr(c)), "hcm26#8: F(x) = 2sin x − 3"); }
    // 9. sin của góc giữa đường thẳng và mặt phẳng
    { const q = cau(b, 9), d = duongThang(doc(q, /đường thẳng d: (.+) và mặt phẳng \(Oxy\) bằng$/)[1]), g = gocDTMP(d.u, K3) * Math.PI / 180; doc(q, /, sin của góc giữa đường thẳng d/); chon(q, /^(.+)$/, (m) => ganBang(hang(m[1]), Math.sin(g))); assert.ok(ganBang(hang("√17/9"), Math.cos(g)), "hcm26#9: côsin ở lời giải"); co(q, "u = " + td(d.u), "= " + fmtSo(vLen(d.u))); }
    // 10. hộp bánh: đếm
    { const q = cau(b, 10), [dx, dxm, tc, tcm] = so(q, /có (\d+) chiếc nhân đậu xanh, trong đó (\d+) chiếc có trứng muối, và (\d+) chiếc nhân thập cẩm, trong đó (\d+) chiếc có trứng muối\./), mo = moHinhDem({ "11": dxm, "10": sub(dx, dxm), "01": tcm, "00": sub(tc, tcm) }); doc(q, /thì được bánh nhân đậu xanh\. Xác suất để chiếc bánh đó có trứng muối bằng$/); // A: nhân đậu xanh, B: có trứng muối
      chon(q, /^(.+)$/, (m) => eq(fr(m[1]), xacSuat(mo, "B | A"))); assert.deepEqual(q.o.slice(1).map((s) => fmtSo(fr(s))), ["AB", "A | B", "A"].map((e) => fmtSo(xacSuat(mo, e))), "hcm26#10: ba lựa chọn sai là P(AB), P(A | B), P(A)"); }
    // 11. mặt phẳng chứa trục Ox
    { const q = cau(b, 11), M = diemDe(q, "M"), P = mpQua3(O3, I3, M); doc(q, /mặt phẳng chứa trục Ox và điểm M/); chon(q, /^(.+ = 0)$/, (m) => trungMP(matPhang(m[1]), P)); co(q, "= " + td(vCross(I3, M))); assert.ok(thuocMP(matPhang("x + 4z = 0"), M) && thuocMP(matPhang("3x − 4y = 0"), M) && thuocMP(matPhang("x + 4z = 0"), J3) && thuocMP(matPhang("3x − 4y = 0"), K3), "hcm26#11: hai mặt phẳng ở lời giải"); }
    // 12. xác suất toàn phần
    { const q = cau(b, 12), p = docP(q.q), mo = moHinh(p.A, p["B | A"], p["B | Ā"]); doc(q, /Khi đó P\(B\) bằng$/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), xacSuat(mo, "B"))); co(q, `= ${fmtDec(xacSuat(mo, "AB"))} + ${fmtDec(xacSuat(mo, "ĀB"))} = ${fmtDec(xacSuat(mo, "B"))}`); }
    // 13. hình phẳng và khối tròn xoay của y = 6/x
    { const q = cau(b, 13), e = doc(q, /^Cho hàm số f\(x\) = (\S+) với x > 0\./)[1], h = hs(e), f = (x) => T.rfEvalF(h, x), [a, c] = so(q, /ứng với (\d+) ≤ x ≤ (\d+); \(K\)/).map(toNum), g = hinh(q, docDoThi), mien = mienTo(g, [f], "hcm26#13"); assert.ok(khopDoThi(g, h) && mien.length === 1 && mien[0].a === a && mien[0].b === c, "hcm26#13: đồ thị, phần tô màu"); const S = tp(f, a, c), V = (x, y) => Math.PI * tp((t) => f(t) ** 2, x, y); assert.ok(Math.abs(mien[0].S - S) < 0.03);
      bonY(q, [[new RegExp(`^Diện tích của \\(H\\) bằng ∫${DUOI}${TREN} \\((.+)\\)dx$`), (m) => ganBang(tp(ham(m[3]), ...can(m, 1).map(toNum)), S)], [/^Diện tích của \(H\) bằng (.+)$/, (m) => ganBang(hang(m[1]), S)], [/^Thể tích của \(K\) bằng (.+)$/, (m) => ganBang(hang(m[1]), V(a, c))], [/^Cắt \(K\) bằng mặt phẳng vuông góc với Ox tại điểm có hoành độ (.+) thì được hai phần có thể tích bằng nhau$/, (m) => { const x = toNum(fr(m[1])); return x > a && x < c && ganBang(V(a, x), V(x, c)); }]]);
      assert.ok(ganBang(V(a, c), hang("12π")) && ganBang(S, hang("6ln 3")) && laNH(ham("6ln x"), f, DUONG) && laNH(ham("−36/x"), (x) => f(x) ** 2, DUONG)); co(q, "= 6ln 3", "= 12π", "= 6π"); }
    // 14. lăng trụ đứng có đáy vuông tại A
    { const q = cau(b, 14), [p, r, h] = so(q, /tam giác vuông tại A với AB = (\d+), AC = (\d+); cạnh bên AA′ = (\d+)\./), z = F(0), P = { A: [z, z, z], B: [p, z, z], C: [z, r, z], "A′": [z, z, h], "B′": [p, z, h], "C′": [z, r, h] }, dg = (s) => { const [x, y] = T.ten2(s); return quaHai(P[x], P[y]); }; doc(q, /A là gốc toạ độ, B nằm trên tia Ox, C nằm trên tia Oy và A′ nằm trên tia Oz/); kiemTruc(q.svg, kiemKhoi(q.svg, hinh(q, diem), P, matLangTru(["A", "B", "C"]), "hcm26#14"), "hcm26#14");
      const kc = kcHaiDT(dg("AB′"), dg("BC′")); bonY(q, [[/^Điểm C′ có toạ độ (\(.+\))$/, (m) => vEq(tdE(m[1]), P["C′"])], [/^Mặt phẳng \(A′BC\) có phương trình (.+ = 0)$/, (m) => trungMP(matPhang(m[1]), mpQua3(P["A′"], P.B, P.C))], [/^Đường thẳng BC′ có phương trình tham số (\{.+\})$/, (m) => trungDT(duongThang(m[1]), dg("BC′"))], [/^Hai đường thẳng AB′ và BC′ cách nhau một khoảng nhỏ hơn (.+)$/, (m) => toNum(kc) < toNum(fr(m[1]))]]);
      assert.ok(ganBang(kc, Math.sqrt(3)) && eq(vDot([F(1), F(1), F(-1)], dg("AB′").u), z) && eq(vDot([F(1), F(1), F(-1)], dg("BC′").u), z), "hcm26#14: mặt phẳng (Q) ở lời giải"); Object.entries(P).forEach(([k, v]) => co(q, k + td(v))); co(q, "vectơ BC′ = ".replace("v", "V") + td(dg("BC′").u), "Vectơ AB′ = " + td(dg("AB′").u), "= √3 ≈ 1,73"); }
    // 15. mũi khoan xuyên qua lớp đá
    { const q = cau(b, 15), A = diemDe(q, "A"), u = vecDe(q, "u"), P = mpDe(q, "P"), Q = mpDe(q, "Q"), [v] = so(q, /mỗi phút tiến thêm (.+?) m\./), d = { P: A, u }, [t1, t2] = [P, Q].map((m) => giaoDTMP(d, m)), M = taiDT(d, t1), N = taiDT(d, t2), day = kcMP(M, Q), MN = vLen(vSub(N, M)), phut = div(MN, v); assert.ok(ssMP(P, Q) && toNum(u[2]) < 0 && toNum(t1) > 0 && cmp(t1, t2) < 0 && eq(A[2], F(0)), "hcm26#15: khoan từ mặt đất xuống, gặp (P) trước (Q)");
      bonY(q, [[/^Mũi khoan đi theo đường thẳng (\{.+\})$/, (m) => trungDT(duongThang(m[1]), d)], [/^Mũi khoan bắt đầu chạm vào lớp đá ở độ sâu (\d+) m so với mặt đất$/, (m) => eq(neg(M[2]), fr(m[1]))], [/^Bề dày của lớp đá, tức là khoảng cách giữa \(P\) và \(Q\), bằng (\d+) m$/, (m) => eq(day, fr(m[1]))], [/^Mũi khoan đi trong lớp đá chưa đến (\d+) phút$/, (m) => cmp(phut, fr(m[1])) < 0]]);
      co(q, "M" + td(M), "N" + td(N), `= ${fmtSo(day)} (m)`, "Vectơ MN = " + td(vSub(N, M)), `hết ${fmtSo(MN)} : ${fmtDec(v)} = ${fmtSo(phut)} (phút)`, `t = ${fmtSo(t1)}`, `t = ${fmtSo(t2)}`); }
    // 16. bảng hai dòng, hai cột
    { const q = cau(b, 16), B = hinh(q, docBang), so_ = (i, k) => F(+B[i][k]); assert.deepEqual([B[0].slice(1), B.slice(1).map((r) => r[0])], [["Có phân loại", "Không phân loại"], ["Chung cư", "Nhà riêng"]], "hcm26#16: tên dòng, cột"); doc(q, /Chọn ngẫu nhiên một trong 250 người đó\. Gọi A là biến cố “Người đó có phân loại rác”, B là biến cố “Người đó sống ở chung cư”\./); // khoá: A là phân loại rác, B là chung cư
      const n = { "11": so_(1, 1), "01": so_(1, 2), "10": so_(2, 1), "00": so_(2, 2) }, mo = moHinhDem(n), y = [/^P\((.+)\) = (.+)$/, (m) => eq(xacSuat(mo, m[1]), fr(m[2]))]; assert.ok(eq(Object.values(n).reduce(add), so(q, /^Hỏi (\d+) người dân/)[0]), "hcm26#16: tổng số người");
      const lan = div(xacSuat(mo, "A | B"), xacSuat(mo, "A | B̄")); bonY(q, [y, y, y, [/^Tính riêng từng nhóm, tỉ lệ người có phân loại rác ở nhóm sống tại chung cư gấp (\d+) lần tỉ lệ đó ở nhóm sống tại nhà riêng$/, (m) => eq(lan, fr(m[1]))]]); co(q, `nhóm chung cư gấp ${fmtSo(lan)} lần`, `P(B | A) = 105/140 = ${fmtDec(xacSuat(mo, "B | A"))}`); }
    // 17. phòng triển lãm: số khách lớn nhất
    { const q = cau(b, 17), [, vao, ra] = doc(q, /khách vào phòng với tốc độ (.+?) \(người\/giờ\) và ra về với tốc độ (.+?) \(người\/giờ\)/), [mo, dong] = so(q, /mở cửa lúc (\d+) giờ và đóng cửa lúc (\d+) giờ\./), E = sub(dong, mo), N1 = rfSub(hs(vao, "t"), hs(ra, "t")), N = (t) => tpDT(N1, F(0), t); assert.ok(eq(so(q, /\(0 ≤ t ≤ (\d+)\)/)[0], E)); const t0 = nghiem(N1.P).filter((t) => toNum(t) > 0 && cmp(t, E) < 0); assert.equal(t0.length, 1);
      for (let k = 0; k <= 90; k++) { const t = F(k, 10); assert.ok(toNum(rfEval(hs(vao, "t"), t)) >= 0 && toNum(rfEval(hs(ra, "t"), t)) >= 0 && toNum(N(t)) >= 0 && cmp(N(t), N(t0[0])) <= 0, "hcm26#17: tốc độ, số khách không âm; đông nhất tại t0"); } dapSo(q, N(t0[0])); assert.ok(eq(N(E), F(0)), "hcm26#17: lúc đóng cửa không còn khách"); co(q, `lúc ${fmtSo(add(mo, t0[0]))} giờ`); }
    // 18. cây nến: mặt cắt vuông góc với AB là hình vuông
    { const q = cau(b, 18), [dk] = so(q, /đường kính AB dài (\d+) cm/), R = div(dk, F(2)), S = hs("4(R² − x²)", "x", { R }); doc(q, /mặt cắt là hình vuông có một cạnh là dây cung của hình tròn đáy \(hình vẽ\)/); [0, 1, 2.5].forEach((x) => assert.ok(ganBang((2 * Math.sqrt(toNum(R) ** 2 - x * x)) ** 2, T.rfEvalF(S, x)))); dapSo(q, tpDT(S, neg(R), R)); co(q, "= 4(9 − x²) = 36 − 4x²");
      hinh(q, (svg) => { // đáy: đường khép kín là ảnh của hình tròn bán kính 3 qua một phép chiếu song song; mặt cắt: hình bình hành là ảnh của hình vuông dựng trên một dây cung
        const D = diem(svg, "hcm26#18"), day = polylines(svg).filter((p) => !p.stroke && p.p.length > 60)[0].p, n = day.length - 1, O = [0, 1].map((i) => (D.A[i] + D.B[i]) / 2), r = toNum(R), ex = [0, 1].map((i) => (D.B[i] - D.A[i]) / 2 / r), ey = [0, 1].map((i) => (day[n / 4][i] - O[i]) / r); assert.ok(dist(day[0], D.B) < 0.3 && dist(day[n / 2], D.A) < 0.3, "hcm26#18: AB là đường kính");
        day.forEach((p, i) => { const t = 2 * Math.PI * i / n; assert.ok(dist(p, [0, 1].map((k) => O[k] + r * (Math.cos(t) * ex[k] + Math.sin(t) * ey[k]))) < 0.3, "hcm26#18: đáy là hình tròn"); });
        const V = toMau(svg)[0].p, dt = ex[0] * ey[1] - ex[1] * ey[0], xy = (p) => { const w = [p[0] - O[0], p[1] - O[1]]; return [(w[0] * ey[1] - w[1] * ey[0]) / dt, (ex[0] * w[1] - ex[1] * w[0]) / dt]; }, [p, s] = [xy(V[0]), xy(V[1])]; assert.ok(V.length === 4 && Math.abs(p[0] - s[0]) < 0.02 && Math.abs(p[1] + s[1]) < 0.03 && Math.abs(Math.hypot(...p) - r) < 0.03, "hcm26#18: cạnh dưới của mặt cắt là dây cung vuông góc với AB");
        const c1 = [V[2][0] - V[1][0], V[2][1] - V[1][1]], c2 = [V[3][0] - V[0][0], V[3][1] - V[0][1]]; assert.ok(Math.abs(c1[0]) < 0.3 && Math.abs(c2[0]) < 0.3 && c1[1] < 0 && Math.abs(c1[1] - c2[1]) < 0.3, "hcm26#18: hai cạnh bên thẳng đứng, bằng nhau"); const ez = -c1[1] / Math.abs(p[1] - s[1]); assert.ok(ez > 0.6 * Math.hypot(...ex) && ez < 1.1 * Math.hypot(...ex), "hcm26#18: chiều cao vẽ cùng cỡ với cạnh đáy"); }); }
    // 19. mái vòm: mặt cầu qua điểm cao nhất và mép mái
    { const q = cau(b, 19), [r] = so(q, /là đường tròn tâm O, bán kính (\d+) m/), [h] = so(q, /ở ngay phía trên O và cách mặt sàn (\d+) m/), [e] = so(q, /của mặt sàn cách O (\d+) m \(hình vẽ\)/), cc = div(sub(mul(h, h), mul(r, r)), mul(F(2), h)), R = sub(h, cc), z = add(cc, sqrt(sub(mul(R, R), mul(e, e)))), c = { I: [F(0), F(0), cc], R2: mul(R, R) }; assert.ok([[F(0), F(0), h], [r, F(0), F(0)], [e, F(0), z]].every((M) => viTriCau(c, M) === 0) && toNum(z) > 0, "hcm26#19: ba điểm thuộc mặt cầu"); dapSo(q, z);
      const c2 = matCau(doc({ q: q.x }, /Mặt cầu có phương trình (.+?)\. Tại/)[1]); assert.ok(vEq(c2.I, c.I) && eq(c2.R2, c.R2), "hcm26#19: phương trình ở lời giải"); co(q, `c = ${fmtSo(cc)} và R = ${fmtSo(R)}`);
      hinh(q, (svg) => { const L = lines(svg), san = L.find((l) => l.w === 2), tO = texts(svg).find((t) => t.t === "O"), O = circles(svg).map((x) => x.c).find((p) => dist(p, tO.at) < 24), cung = polylines(svg).find((p) => p.stroke === "acc").p, u = (cung[cung.length - 1][0] - cung[0][0]) / 2 / toNum(r), toM = (p) => [(p[0] - O[0]) / u, (O[1] - p[1]) / u]; assert.ok(san && Math.abs(san.a[1] - O[1]) < 0.2, "hcm26#19: mặt sàn");
        cung.map(toM).forEach(([x, y]) => assert.ok(y > -0.1 && Math.abs(Math.hypot(x, y - toNum(cc)) - toNum(R)) < 0.12, "hcm26#19: cung là một phần đường tròn lớn")); const den = circles(svg).map((x) => toM(x.c)).filter((p) => p[1] > 1); assert.ok(den.length === 1 && Math.abs(den[0][0] - toNum(e)) < 0.1 && Math.abs(den[0][1] - toNum(z)) < 0.1, "hcm26#19: chỗ gắn đèn");
        [[h, (t) => Math.abs(toM(t.at)[0]) < 3], [r, (t) => toM(t.at)[1] < 0 && toM(t.at)[0] < 0], [e, (t) => toM(t.at)[1] < 0 && toM(t.at)[0] > 0]].forEach(([v, f]) => assert.ok(texts(svg).filter((t) => t.t === fmtSo(v) + " m" && f(t)).length === 1, "hcm26#19: số đo " + fmtSo(v) + " m")); }); }
    // 20. góc giữa mặt cắt và mặt đáy của hình lập phương
    { const q = cau(b, 20), z = F(0), n = F(2), P = { A: [z, z, z], B: [n, z, z], C: [n, n, z], D: [z, n, z], "A′": [z, z, n], "B′": [n, z, n], "C′": [n, n, n], "D′": [z, n, n], M: [F(1), z, z], N: [z, F(1), z] }; doc(q, /hình lập phương ABCD\.A′B′C′D′, .*mặt phẳng đi qua A′ và trung điểm M, N của hai cạnh AB, AD \(hình vẽ\)\. Mặt cắt \(A′MN\) tạo với mặt đáy \(ABCD\)/); const C = mpQua3(P["A′"], P.M, P.N), g = gocMP(nMP(C), K3); dapSo(q, g); cosGhi(q, g);
      kiemKhoi(q.svg, hinh(q, diem), P, matLangTru(["A", "B", "C", "D"]), "hcm26#20", ["A′-M", "A′-N", "M-N"]); const D = diem(q.svg, "hcm26#20"), L = lines(q.svg), noi = (p, r) => L.find((l) => [[l.a, l.b], [l.b, l.a]].some(([m, k]) => dist(m, D[p]) < 0.3 && dist(k, D[r]) < 0.3)); assert.ok(!noi("A′", "M").dash && !noi("A′", "N").dash && noi("M", "N").dash, "hcm26#20: hai cạnh của mặt cắt nằm trên hai mặt nhìn thấy, cạnh MN ở mặt đáy khuất"); co(q, "2x + 2y + z − 2 = 0"); assert.ok(trungMP(matPhang("2x + 2y + z − 2 = 0"), C)); }
    // 21. tìm P(B | A) từ xác suất toàn phần
    { const q = cau(b, 21), [m] = so(q, /bán (\d+)% số sách qua mạng, số còn lại bán tại quầy/), [t] = so(q, /có (\d+)% bị khách trả lại/), [k] = so(q, /bán tại quầy thì tỉ lệ này là (\d+)%\./), pc = (v) => div(v, F(100)), A = pc(m), x = div(sub(pc(t), mul(sub(F(1), A), pc(k))), A); doc(q, /một cuốn trong số sách đã bán qua mạng, xác suất để cuốn sách đó bị khách trả lại bằng bao nhiêu\?$/); assert.ok(eq(xacSuat(moHinh(A, x, pc(k)), "B"), pc(t))); dapSo(q, x); }
    // 22. phần mềm nhận diện ảnh AI
    { const q = cau(b, 22), [d, n] = so(q, /với (\d+)% số ảnh do AI tạo ra, nhưng cũng báo nhầm như vậy với (\d+)% số ảnh chụp thật\./), [ai] = so(q, /có (\d+)% là ảnh do AI tạo ra, còn lại là ảnh chụp thật\./), pc = (v) => div(v, F(100)), mo = moHinh(sub(F(1), pc(ai)), pc(n), pc(d)); doc(q, /Chọn ngẫu nhiên một bức ảnh dự thi, phần mềm báo bức đó là “ảnh AI”\. Tính xác suất để bức ảnh được chọn là ảnh chụp thật/); dapSo(q, xacSuat(mo, "A | B")); co(q, `= ${fmtDec(xacSuat(mo, "AB"))}/${fmtDec(xacSuat(mo, "B"))} ≈ `); assert.ok(Math.round(toNum(div(F(1), xacSuat(mo, "A | B")))) === 7 && q.x.includes("khoảng bảy bức") && !eq(pc(n), sub(F(1), pc(d))), "hcm26#22: “khoảng bảy bức”; hai tỉ lệ báo không cộng lại bằng 1"); }
  },
};
const tinhLai = tinhLaiKi(RIENG);
DE.forEach(tinhLai);
assert.deepEqual(conThieu(), [], "câu, hình chưa được kiểm tra");
const soDem = { cau: ALL.length, hinh: ALL.filter((q) => q.svg).length, so: dem.so, ham: dem.ham };
assert.ok(soDem.so >= 60 && soDem.ham >= 2, `đọc được ít đẳng thức quá: ${soDem.so}, ${soDem.ham}`);

/* ---------- đáp án: không trùng câu cùng chủ đề của kho; không lộ ở câu khác (cách dò: choKi của tests/doc-toan12.js); chỗ trùng tình cờ đã xem ghi ở
   DA_XEM_LO, DA_XEM ---------- */
assert.deepEqual(trungDapAn(TOAN12.filter((x) => DE.includes(x.b))), [], "đáp án trùng câu cùng chủ đề của 12-toan.js");
const lo_ = DE.flatMap((b) => doLo(b.questions, TOAN12.filter((x) => x.b !== b)));
if (process.env.DO_LO) console.log("Đáp án có ở câu khác (xem tay):\n" + [...new Set(lo_)].map((s) => JSON.stringify(s)).join(",\n"));
// đã xem, không lộ: “Song song” là vị trí tương đối của hai đường thẳng, câu kia nói tới trục Oz; các số 10, 30, 18 trùng nhau tình cờ (vận tốc, độ dài một cạnh,
// thời điểm trong ngày)
const DA_XEM_LO = ["hcm26#6 → toan12-gk2-ngau-nhien#24: Song song", "hn26#13 → toan12-gk2-de1#6: 10", "hn26#19 → toan12-ck2-ngau-nhien#9: 30", "toan12-gk2-ngau-nhien#10 → hn26#9: 18"];
assert.deepEqual([...new Set(lo_)].sort(), DA_XEM_LO.slice().sort(), "lộ đáp án, hoặc danh sách đã xem đổi: chạy DO_LO=1, xem tay rồi sửa câu hay DA_XEM_LO");
// tests/soat-nhap.js dò lộ cả số một chữ số và mọi chuỗi ba kí hiệu của đáp án. CUM_CHUNG: mảnh ba kí hiệu mà phương trình mặt phẳng, đường thẳng, mặt cầu, kí
// hiệu xác suất nào cũng có, công cụ bỏ qua; DA_XEM: các dòng còn lại, đã xem, trùng nhau tình cờ, không dòng nào gợi ý đáp án
const CUM_CHUNG = ["1 = 0", "3 = 0", "6 = 0", "7 = 0", "2 = 1", "+ 1 =", "+ 3 =", "− 7 =", "= 1 +", "= 2 +", "− 2y +", "+ 2z +", "+ 2z −", "+ 4z +", "+ z 2", "z 2 =", "+ t y", "t y =", "+ t z", "t z =", "+ 2t y", "2t y =", "+ y +", "+ y² +", "y² + z²", "+ 2 ²", "− 1 ²", "= −1 z", "−1 z =",
  "2 2 =", "− 2 2", "x + c", "b | ā", "· p b"];
const DA_XEM = [
  "toan12-ck2-hn2026#10 → toan12-ck2-hn2026#12: 2 5", "toan12-ck2-hn2026#2 → toan12-gk2-ngau-nhien#20: -5", "toan12-gk2-de2#24 → toan12-ck2-hn2026#7: −3 = z",
  "toan12-ck2-hn2026#7 → toan12-gk2-de2#24: x − 2", "toan12-ck2-hn2026#7 → toan12-gk2-de2#24: −3 = z", "toan12-ck2-hn2026#9 → toan12-gk2-ngau-nhien#7: 9",
  "toan12-gk2-ngau-nhien#10 → toan12-ck2-hn2026#9: 18", "toan12-ck2-hcm2026#17 → toan12-ck2-hn2026#9: 18", "toan12-gk2-ngau-nhien#20 → toan12-ck2-hn2026#10: 3z − 7",
  "toan12-ck2-hn2026#10 → toan12-ck2-hcm2026#11: y + 3z", "toan12-ck2-hn2026#13 → toan12-gk2-de1#6: 10", "toan12-ck2-hn2026#13 → toan12-gk2-de2#8: 8",
  "toan12-ck2-hn2026#13 → toan12-ck2-ngau-nhien#2: 8", "toan12-ck2-hn2026#14 → toan12-ck2-de2#6: 3", "toan12-ck2-hn2026#15 → toan12-ck2-de1#16: 6",
  "toan12-ck2-hn2026#15 → toan12-tn-de8#5: 5", "toan12-ck2-hn2026#17 → toan12-gk2-de2#15: 3", "toan12-ck2-hn2026#19 → toan12-ck2-ngau-nhien#9: 30",
  "toan12-ck2-hn2026#20 → toan12-gk2-de2#22: x = 1", "toan12-ck2-hn2026#20 → toan12-gk2-de2#22: 1 + 3t", "toan12-ck2-hn2026#20 → toan12-ck2-de2#8: x = 1",
  "toan12-ck2-hn2026#20 → toan12-ck2-de2#8: y = 2", "toan12-ck2-hcm2026#13 → toan12-ck2-hcm2026#7: ² = 36", "toan12-ck2-hcm2026#17 → toan12-ck2-hcm2026#19: 18",
  "toan12-ck2-hcm2026#2 → toan12-gk2-ngau-nhien#7: 9", "toan12-ck2-hcm2026#6 → toan12-gk2-ngau-nhien#24: song song", "toan12-ck2-de2#8 → toan12-ck2-hcm2026#6: 2 + t",
  "toan12-ck2-hcm2026#6 → toan12-ck2-de2#8: 1 + 2t", "toan12-tn-de9#20 → toan12-ck2-hcm2026#6: 2 + t", "toan12-ck2-hcm2026#7 → toan12-ck2-de1#16: 6",
  "toan12-ck2-hcm2026#7 → toan12-ck2-de2#13: y + 2", "toan12-gk2-de1#21 → toan12-ck2-hcm2026#11: y + 3z", "toan12-gk2-ngau-nhien#20 → toan12-ck2-hcm2026#11: y + 3z",
  "toan12-tn-de5#6 → toan12-ck2-hcm2026#11: y + 3z", "toan12-ck2-hcm2026#14 → toan12-gk2-de2#17: 1 0 1", "toan12-ck2-hcm2026#14 → toan12-ck2-de2#6: 3",
  "toan12-ck2-hcm2026#15 → toan12-gk2-ngau-nhien#22: u = 2", "toan12-ck2-hcm2026#18 → toan12-gk2-de2#15: 3",
];
assert.ok(CUM_CHUNG.every((c) => c.split(" ").length === 3) && new Set(CUM_CHUNG).size === CUM_CHUNG.length, "CUM_CHUNG: mỗi mảnh ba kí hiệu, không trùng");
assert.ok(DA_XEM.every((s) => DE.some((b) => s.includes(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ----------
   TU_CHUNG: thuật ngữ, tên bài, cách hỏi chung của môn, thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["mỗi ý sau đúng hay sai", "trong không gian oxyz", "hình hộp chữ nhật abcd a b c d", "hình lập phương abcd a b c d", "hình lăng trụ đứng abc a b c", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng phần mười", "vectơ chỉ phương", "vectơ pháp tuyến", "phương trình tham số",
  "phương trình chính tắc", "công thức xác suất toàn phần", "theo công thức bayes", "công thức nhân xác suất", "sơ đồ hình cây", "khối tròn xoay", "đồ thị của hàm số", "đồ thị hàm số", "góc giữa đường thẳng và mặt phẳng", "là một nguyên hàm của", "mặt phẳng toạ độ", "tam giác vuông tại"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const CUM = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length), nho = new Map();
const khongDau = (s) => {
  if (!nho.has(s)) { let t = " " + boDau(s) + " "; CUM.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); nho.set(s, t.replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); }
  return nho.get(s);
};
TU_CHUNG.forEach((p) => assert.ok(khongDau(p).includes("|"), "cụm chung thay bằng dấu ngăn: " + p));
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (deBai, ds) => (ds || ALL).flatMap((q) => (deBai ? [q.q] : chu(q)).map((s) => [ten.get(q), s]));
const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([at, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(at); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((at) => [...ids].map((id) => `${at} ~ ${id}: ${c}`))); };
const tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter(Boolean);
{
  const KHAC = BANKS.filter((b) => !DE.includes(b)), rieng = (b) => b.questions.filter((q) => !b.pool || q.src === b.id), doan = (b) => (b.pool ? [] : Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) })));
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}−]+/gu, ""), cu = new Set(TOAN12.filter((x) => !DE.includes(x.b)).map((x) => goc(x.q.q))); ALL.forEach((q) => assert.ok(!cu.has(goc(q.q)), ten.get(q) + ": đề bài trùng câu có sẵn"));
  assert.deepEqual(tim(truong(true), TOAN12.filter((x) => !DE.includes(x.b)).map((x) => ({ id: x.id, w: tu([x.q.q]) })), 6), [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 12-toan.js");
  const khac = KHAC.flatMap((b) => rieng(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(doan(b)));
  assert.ok(khac.length > 20000 && [POOL.id, "toan12-ck2-de1", "toan12-gk2-de1", "toan12-tn-de1", "toan12-ck1-hn2026", "toan12-ck1-hcm2026"].every((k) => khac.some((x) => x.id.startsWith(k + "#"))), "so với mọi kho, cả kho giữa kì II, cuối năm, đề thi thử, hai đề cuối kì I theo đề của Sở");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), khac, 6).join("\n"));
  assert.deepEqual(tim(truong(), khac, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => assert.deepEqual(tim(truong(false, b.questions), truong(false, c.questions).map(([at, s]) => ({ id: at, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// hàm số trong đề (đa thức, phân thức viết một dòng) không là hàm của ví dụ, bài tập trong sách Toán 12: dò trong chữ OCR đã bỏ khoảng trắng, số mũ khớp
// một kí tự bất kì hoặc không có (chữ OCR đọc x³ thành x°); bỏ phương trình tham số “{x = …; y = …; z = …}”
const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => ("²³⁴".includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
const hamDe = (q) => [q.q].concat(q.o || []).map((s) => s.replace(/\{[^{}]*\}/g, " ")).flatMap((s) => [...s.matchAll(/(?:(?:y|[fvF]′?\([xt]\)) = |tốc độ )((?:[^.,;:|]|,(?=\d))+?)(?=[.;:|]|,(?!\d)| như| với| và| bằng| \(|$)/g), ...s.matchAll(/∫[₋₀-₉]*[⁻⁰-⁹¹²³]* ?\((.+?)\)dx/g)].map((m) => m[1].trim())).filter((e) => /\d/.test(e) && /[−+√/]/.test(e) && /[xt]/.test(e) && e.replace(/\s+/g, "").length >= 3);
if (SACH.length) {
  const doc_ = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), nguon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([doc_(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), nguon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  const haiTap = SACH.filter((f) => /toan-12/.test(f)), toan = haiTap.map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|"); assert.ok(haiTap.length === 2 && mauHam("x³ − 3x² + 2").test(toan), "bộ dò phải thấy y = x³ − 3x² + 2 (Luyện tập 1, Bài 4)");
  KHONG_DAY.forEach(([re, s]) => haiTap.forEach((f) => assert.ok(!re.test(doc_(f).normalize("NFC")), `KHONG_DAY: “${s}” có trong chữ OCR của Toán 12, xem lại danh sách`)));
  assert.deepEqual(ALL.flatMap((q) => hamDe(q).filter((e) => mauHam(e).test(toan)).map((e) => ten.get(q) + ": " + e)), [], "hàm số trùng hàm của ví dụ, bài tập trong sách");
  if (process.env.DO_SACH) console.log("Hàm số đem dò: " + ALL.flatMap(hamDe).join(" | "));
  assert.ok(ALL.flatMap(hamDe).length >= 9, "bộ dò phải đọc được các hàm số của hai đề");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
{
  const [hn, hcm] = DE;
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].split(a).join(c); };
  const hong = (b, re, f) => assert.throws(() => tinhLai(chep(b, f)), re), hongK = (b, re, f) => assert.throws(() => soatKhungKi(chep(b, f)), re), dao = (q) => { q.o = [q.o[1], q.o[0], ...q.o.slice(2)]; };
  // khung: điểm, thứ tự câu, chủ đề, số phút, đáp án quá 4 kí tự, mức độ, lời dặn nói là đề thật hoặc bỏ câu “cuối học kì II Sở có thể ra đề khác”
  hongK(hn, /phải là câu mc/, (q) => { q[4].pt = 0.5; }); hongK(hcm, /chủ đề theo đề thật/, (q) => { [q[3], q[4]] = [q[4], q[3]]; }); hongK(hn, /90 phút/, (q, c) => { c.minutes = 45; }); hongK(hcm, /không quá 4 kí tự/, (q) => { q[16].ans = 21600; }); hongK(hcm, /mức độ của 34 lệnh/, (q) => { q[2].lv = 2; });
  hongK(hn, /lời dặn thiếu/, (q, c) => { thay(c, "note", "; không phải đề thật", ""); }); hongK(hcm, /lời dặn thiếu/, (q, c) => { thay(c, "note", "Cuối học kì II Sở có thể ra đề khác", "Sở sẽ ra đề như vậy"); }); hongK(hn, /tol bằng nửa đơn vị làm tròn/, (q) => { q[21].tol = 0.05; });
  assert.throws(() => soatChuKi(chep(hn, (q) => { q[2].x += " Cách khác: đổi biến số."; })), /dùng đổi biến số/); assert.throws(() => soatChuKi(chep(hcm, (q) => { q[19].q += " Trên bàn có một chiếc tai nghe."; })), /bối cảnh/); assert.throws(() => soatLuaChon(chep(hn, (q) => { q[1].o[0] = "điểm có toạ độ là (0; −5; 0)"; })), /dài hơn hẳn/);
  // Phần I: đáp án, số liệu của đề
  [0, 3, 4, 5, 6, 8, 11].forEach((i) => hong(hn, /đáp án tính được/, (q) => dao(q[i]))); [2, 3, 4, 5, 9].forEach((i) => hong(hcm, /đáp án tính được/, (q) => dao(q[i])));
  hong(hn, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[1], "q", "y/5", "y/4")); hong(hn, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[9], "q", "3z − 15", "3z − 19")); hong(hn, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[10], "q", "6x − 3y", "6x − 6y")); hong(hcm, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[6], "q", "−2; 6)", "−2; 5)"));
  hong(hcm, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[7], "q", "= −1", "= 2")); hong(hcm, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[8], "q", "z/8", "z/7")); hong(hcm, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[10], "q", "(4; 3; −1)", "(4; 2; −1)")); hong(hcm, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[11], "q", "0,7;", "0,8;"));
  // Phần II: khoá sai, số trong ý, số liệu của đề
  hong(hn, /ý c/, (q) => { q[12].a[2] = true; }); hong(hn, /ý b/, (q) => { thay(q[12].o, 1, "60 m", "50 m"); }); hong(hn, /ý c/, (q) => { thay(q[13].o, 2, "28,8", "28,6"); }); hong(hn, /ý d/, (q) => { thay(q[13].o, 3, "cao 9 m", "cao 12 m"); }); hong(hn, /ý c/, (q) => { q[14].a[2] = true; }); hong(hn, /ý d/, (q) => { thay(q[14].o, 3, "8 đơn vị", "6 đơn vị"); }); hong(hn, /ý c/, (q) => { thay(q[15].o, 2, "0,75", "0,84"); }); hong(hn, /ý d/, (q) => { q[15].a[3] = true; });
  hong(hcm, /ý c/, (q) => { q[12].a[2] = true; }); hong(hcm, /ý d/, (q) => { thay(q[12].o, 3, "hoành độ 3", "hoành độ 4"); }); hong(hcm, /ý b/, (q) => { thay(q[13].o, 1, "2x + y", "x + 2y"); }); hong(hcm, /ý d/, (q) => { thay(q[13].o, 3, "1,5", "1,8"); }); hong(hcm, /ý b/, (q) => { thay(q[14].o, 1, "10 m", "12 m"); }); hong(hcm, /ý d/, (q) => { thay(q[14].o, 3, "14 phút", "16 phút"); }); hong(hcm, /ý c/, (q) => { thay(q[15].o, 2, "0,7", "0,75"); }); hong(hcm, /ý d/, (q) => { q[15].a[3] = true; });
  // Phần III: đáp số, số liệu của đề
  [[hn, [16, 17, 18, 19, 20, 21]], [hcm, [16, 17, 18, 19, 20, 21]]].forEach(([b, ds]) => ds.forEach((i) => hong(b, /đáp số/, (q) => { q[i].ans = Math.round(q[i].ans * 1.1 * 100) / 100; })));
  hong(hn, /đáp số/, (q) => thay(q[16], "q", "rộng 8 dm", "rộng 9 dm")); hong(hn, /đáp số/, (q) => thay(q[18], "q", "AA′ = 12 cm", "AA′ = 16 cm")); hong(hn, /đáp số/, (q) => thay(q[20], "q", "là 0,48", "là 0,45")); hong(hn, /đáp số/, (q) => thay(q[21], "q", "có 8 chiếc", "có 9 chiếc")); hong(hcm, /đáp số/, (q) => thay(q[17], "q", "dài 6 cm", "dài 8 cm")); hong(hcm, /đáp số/, (q) => thay(q[18], "q", "cách O 14 m", "cách O 30 m")); hong(hcm, /đáp số/, (q) => thay(q[20], "q", "là 3%", "là 4%")); hong(hcm, /đáp số/, (q) => thay(q[21], "q", "có 20%", "có 30%"));
  // lời giải: đẳng thức bằng số, đẳng thức của hàm số, côsin
  hong(hn, /sai «.*= 60»/, (q) => thay(q[12], "x", "80 − 20 = 60", "80 − 25 = 60")); hong(hn, /sai «/, (q) => thay(q[17], "x", "≈ 5,3", "≈ 5,4")); hong(hn, /côsin/, (q) => thay(q[18], "x", "161/361", "163/361")); hong(hn, /sai «/, (q) => thay(q[15], "x", "0,48 + 0,36", "0,48 + 0,38")); hong(hcm, /sai «/, (q) => thay(q[12], "x", "6ln 6 − 6ln 2 = 6ln 3", "6ln 6 − 6ln 3 = 6ln 3")); hong(hcm, /sai «36t − 6t² = /, (q) => thay(q[16], "x", "6t(6 − t)", "6t(6 + t)")); hong(hcm, /sai «/, (q) => thay(q[18], "x", "2 500 − 196 = 2 304", "2 500 − 196 = 2 314"));
  // hình vẽ sai: đồ thị, phần tô, nhãn, đường gấp khúc, cầu, mặt bàn, giọt nước, cạnh khuất, sơ đồ hình cây, bảng, cây nến, mái vòm
  const doi = (q, a, c) => thay(q, "svg", a, c), P = (q, k) => diem(q.svg, "tự thử")[k], cham1 = (p) => `cx="${p[0]}" cy="${p[1]}"`;
  hong(hn, /nhãn y = f\(x\) cạnh đúng đồ thị/, (q) => { q[5].svg = q[5].svg.replace("f(x)</text>", "#").replace("g(x)</text>", "f(x)</text>").replace("#", "g(x)</text>"); }); hong(hn, /L51/, (q) => { q[5].svg = q[5].svg.replace('fill="acc" fill-opacity="0.6"', 'fill="acc-soft"'); }); hong(hn, /nút lưới|đáp án tính được|đánh dấu/, (q) => { const m = /<polyline points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+) /.exec(q[8].svg); doi(q[8], ` ${m[3]},${m[4]} `, ` ${+m[3] + 5},${m[4]} `); });
  hong(hn, /hn26#14/, (q) => { const p = P(q[13], "A"); doi(q[13], cham1(p), `cx="${p[0] + 6}" cy="${p[1]}"`); }); hong(hn, /phần tô màu là mặt bàn/, (q) => { q[16].svg = q[16].svg.replace(' fill-opacity="0.6"', ""); }); hong(hn, /kích thước/, (q) => doi(q[16], ">16 dm<", ">14 dm<")); hong(hn, /elip không khớp/, (q) => { q[17].svg = q[17].svg.replace(/ry="([\d.]+)"/, (m, v) => `ry="${+v - 9}"`); }); hong(hn, /cạnh khuất/, (q) => { q[18].svg = q[18].svg.replace(' stroke-dasharray="5 4"', ""); }); hong(hn, /hình có dây/, (q) => { q[18].svg = q[18].svg.replace(/(stroke="acc" stroke-width="2") stroke-dasharray="5 4"/, "$1"); });
  hong(hcm, /cùng gốc/, (q) => doi(q[3], ">0,85<", ">0,8<")); hong(hcm, /hcm26#5/, (q) => { const m = /<polygon points="([\d.]+),([\d.]+) /.exec(q[4].svg); doi(q[4], `<polygon points="${m[1]},${m[2]} `, `<polygon points="${+m[1] - 12},${m[2]} `); }); hong(hcm, /số 4 không đứng đúng chỗ/, (q) => { q[12].svg = q[12].svg.replace(">2</text>", ">4</text>"); }); hong(hcm, /cạnh khuất/, (q) => { q[13].svg = q[13].svg.replace(' stroke-dasharray="5 4"', ""); }); hong(hcm, /tổng số người/, (q) => doi(q[15], ">65<", ">75<")); hong(hcm, /ý a/, (q) => { doi(q[15], ">105<", ">95<"); doi(q[15], ">45<", ">55<"); });
  hong(hcm, /hcm26#18/, (q) => { const p = P(q[17], "A"); doi(q[17], cham1(p), `cx="${p[0] + 5}" cy="${p[1]}"`); }); hong(hcm, /số đo 14 m/, (q) => doi(q[18], ">14 m<", ">15 m<")); hong(hcm, /hình cần đủ các cạnh|cạnh khuất/, (q) => { q[19].svg = q[19].svg.replace(/<line [^>]*stroke-width="2"\/>/, ""); });
  // dò lộ, trùng đáp án: lời giải câu trước, đề bài câu khác, câu cùng chủ đề của kho; lời giải của câu đứng sau thì không
  const lo2 = (b, f) => { const c = chep(b, f), cu = new Set(doLo(chep(b, () => {}).questions)); return doLo(c.questions).filter((s) => !cu.has(s)); };
  assert.deepEqual(lo2(hn, (q) => { q[2].x += " Diện tích bằng 116 dm²."; }), ["thử#3 → thử#17: 116"]); assert.deepEqual(lo2(hcm, (q) => { q[20].q += " Góc đó bằng 70,5°."; }), []); assert.deepEqual(lo2(hcm, (q) => { q[20].q += " Biết số đo bằng 70,5."; }), ["thử#21 → thử#20: 70,5"]); assert.deepEqual(lo2(hn, (q) => { q[20].x += " Vậy S = 116."; }), []);
  { const tr = TOAN12.find((x) => !DE.includes(x.b) && x.q.topic === hn.questions[16].topic && x.q.type === "num"), c = chep(hn, (q) => { q[16].ans = tr.q.ans; }); assert.ok(trungDapAn([{ q: c.questions[16], id: "thử" }]).some((s) => s.includes(tr.id)), "bộ dò trùng đáp án phải thấy " + tr.id); }
  // bộ đọc của Bài 11–19 (tests/doc-toan12.js): ví dụ tính tay, chữ không đọc được thì báo lỗi
  const H = (s) => duongThang(s), M3 = matPhang;
  assert.ok(ganBang(tp(ham("x√(9 − x²)"), 0, 3), 9) && ganBang(tp(ham("|x − 1|"), 0, 3, [1]), 2.5) && ganBang(hang("6ln 3 − 2π/3"), 6 * Math.log(3) - 2 * Math.PI / 3) && laNH(ham("sin³ x/3"), ham("sin² x · cos x")) && !laNH(ham("tan 2x"), ham("1/cos² 2x"), [0.1, 0.3]) && eq(tpDT(hs("3x² − 2x"), F(-1), F(2)), F(6)));
  assert.ok(eq(kcHaiDT(H("{x = 1 + t; y = 2; z = −t}"), H("{x = t; y = t; z = 5 − t}")), kcHaiDT(H("{x = t; y = t; z = 5 − t}"), H("{x = 1 + t; y = 2; z = −t}"))) && eq(kcHaiDT(H("x/1 = y/2 = z/2"), H("(x − 3)/2 = y/4 = z/4")), sqrt(F(8))) && trungDT(H("x/2 = (y − 1)/(−4) = z/6"), H("{x = −1 + t; y = 3 − 2t; z = −3 + 3t}")) && !trungDT(H("x/2 = y/(−4) = z/6"), H("x/2 = (y − 1)/(−4) = z/6")));
  assert.ok(trungMP(M3("x/2 + y/3 − z/6 = 1"), M3("3x + 2y − z − 6 = 0")) && ssMP(M3("x − 2y = 3"), M3("2x − 4y + 1 = 0")) && eq(kcMP(tdE("(1; 2; 3)"), M3("2x − y + 2z − 9 = 0")), F(1)) && ganBang(gocMP(nMP(M3("x + y = 0")), nMP(M3("(Oxz)"))), 45) && ganBang(gocDTMP(H("x/1 = y/1 = z/1").u, K3), Math.atan(1 / Math.SQRT2) * 180 / Math.PI));
  assert.ok(matCau("x² + y² + z² − 2x + 4y + 30 = 0") === null && eq(matCau("x² + y² + z² − 2x + 4y − 4 = 0").R2, F(9)) && viTriCau(matCau("x² + (y − 1)² + (z + 2)² = 9"), tdE("(2; 3; −3)")) === 0 && eq(dayCung(matCau("x² + y² + z² = 25"), H("{x = 3; y = t; z = 0}")), F(8)) && eq(dayCung(matCau("x² + y² + z² = 9"), H("{x = 3; y = t; z = 0}")), F(0)));
  { const mo = moHinh(F(1, 5), F(3, 4), F(1, 8)); assert.ok(eq(xacSuat(mo, "B"), F(1, 4)) && eq(xacSuat(mo, "A | B"), F(3, 5)) && eq(xacSuat(mo, "Ā | B̄"), F(14, 15)) && eq(xacSuat(mo, "AB̄"), F(1, 20)) && eq(docP("Biết P(A) = 0,2 và P(B | Ā) = 0,125.")["B | Ā"], F(1, 8))); }
  ["2x + 3y − z", "x + t = 0", "3 = 5"].forEach((s) => assert.throws(() => M3(s))); ["{x = 1; y = 2; z = 3}", "x/2 = y/3", "(x − 1)/a = y/2 = z/3"].forEach((s) => assert.throws(() => H(s))); ["2x +", "(x + 1", "x ? 2", "|x − 1"].forEach((s) => assert.throws(() => ham(s))); assert.throws(() => hang("2x")); assert.throws(() => xacSuat(moHinh(F(1, 2), F(1, 2), F(1, 2)), "C"));
  assert.deepEqual(dangThucSo("V = 27π/16 ≈ 5,3 (cm³), S = 6ln 3 − 6ln 1 = 6ln 3 và cos φ = |−100 + 225 + 36|/(19 · 19) = 161/361.").map((h) => h.join(" ")), ["27π/16 ≈ 5,3", "6ln 3 − 6ln 1 = 6ln 3", "|−100 + 225 + 36|/(19 · 19) = 161/361"]); assert.ok(dungSo(["tan(π/6)", "=", "√3/3"]) && !dungSo(["27π/16", "≈", "5,4"]) && !dungSo(["6ln 3", "=", "6ln 2"]));
  // bộ dò hàm số của sách, bộ đọc hàm số trong đề
  assert.ok(mauHam("x³ − 3x² + 4").test("y=x°-3x?+4") && hamDe({ q: "Cho hàm số y = 3 − x²/3 và ∫₀² (x² − 1)dx; {x = 1 + t; y = 2 − t; z = 3}, v(t) = 0,5t − 0,1t²." }).join(" | ") === "3 − x²/3 | 0,5t − 0,1t² | x² − 1");
}
console.log(`${soDem.cau} câu của ${DE.length} đề đã tính lại đáp án (${ALL.filter((q) => q.type === "tf4").length * 4} ý đúng/sai); đọc lại ${soDem.hinh} hình, thử lại ${soDem.so} đẳng thức bằng số, ${soDem.ham} đẳng thức của hàm số trong lời giải.`);
console.log("MATH OK");
