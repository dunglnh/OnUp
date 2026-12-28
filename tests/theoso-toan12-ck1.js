// Kiểm tra hai đề Toán 12 cuối kì I soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/12-toan.js, toan12-ck1-hn2026,
// toan12-ck1-hcm2026; Phiên N12-dc1-toan). Quy tắc chung: docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo đề chung của Sở”.
// Mỗi đề của kì này theo đề của Sở có một mục ở KHUNG và một hàm ở RIENG; thêm đề của năm khác thì thêm hai chỗ đó.
// Khung: danh mục (tên, mã đọc bằng Quiz.deptOf, khối, môn, file, 90 phút, pts 10, không pool, chỉ gắn ck1-l12, không ở from của đề ngẫu nhiên
// nào); Phần I 12 câu nhiều lựa chọn (0,25 điểm), Phần II 4 câu đúng/sai 4 ý (1 điểm), Phần III 6 câu trả lời ngắn (0,5 điểm, đáp án không quá 4
// kí tự); bài (chủ đề) của từng câu theo thứ tự đề thật, điểm từng chương, mức độ của 34 lệnh hỏi ở đề TP.HCM; lời dặn; Quiz.grade.
// Tính lại mọi đáp án từ số liệu trong đề bằng bộ đọc ở tests/doc-toan12.js (hữu tỉ chính xác): từng lựa chọn, từng ý đúng/sai, đáp số; đọc lại
// mọi hình (bảng biến thiên, đồ thị trên lưới, bảng tần số, hình lăng trụ, hình hộp, hình chóp lục giác, hệ trục Oxyz); đẳng thức bằng số, đẳng thức
// của hàm số một biến và các kết quả giữa trong lời giải.
// Rồi: lựa chọn đúng không nổi bật (độ dài, chữ của nhãn chủ đề), kiểu Đ/S không lặp ở cả hai đề; không dùng điều tập một chưa dạy (KHONG_DAY), không
// lặp bối cảnh của đề thật (BOI_CANH); đáp án không trùng câu cùng chủ đề của kho, không lộ ở câu khác của đề (DO_LO=1 in ra); đề bài không chuỗi 6
// từ nào trùng đề bài câu khác của 12-toan.js; không chuỗi 8 từ nào trùng câu của mọi kho khác, trùng giữa hai đề, trùng chữ OCR của mọi cuốn sách;
// hàm số không là hàm của sách Toán 12 (có ../OnUp-Book; DO_SACH=1, DO_KHO=1 in chuỗi 6 từ). Bộ kiểm tra tự thử với câu, hình cố ý viết sai.
// Chạy: node tests/theoso-toan12-ck1.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { kho, timChuoi, soatLoiDan, soatTenSo, docLich } = require("./de-chung.js");
const T = require("./doc-toan12.js");
const { F, toNum, add, sub, mul, div, neg, pw, sqrt, eq, cmp, fr, fmtSo, fmtDec, lamTron, ev, dangThucSo, dungSo, hs, rfEq, rfDer, rfEval, rfSub, RF, lo, diemTH, cucTri, motCucTri, donDieuTren, gtTrenDoan, tiemCan, nghiem, demNghiem,
  vSub, vAdd, vScale, vDot, vEq, vLen, ten2, docBBT, khopBBT, donDieuBang, docDoThi, khopDoThi, khopTiemCan, diem, kiemKhoi, kiemTruc, docChopLucGiac, docBang, nhomAB, mauBang, coMau, khoangBT, tuPhanVi, trungBinh, phuongSai } = T;
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich(), KI = "toan12-ck1", POOL = BANKS.find((b) => b.id === KI + "-ngau-nhien");
const CD = Object.keys(POOL.pool.matrix); // mười chủ đề, theo thứ tự Bài 1–10
assert.equal(CD.length, 10, "mười chủ đề, mỗi bài một chủ đề");

/* ---------- khung của đề thật ----------
   Hà Nội (18/12/2026) và TP.HCM (22/12/2026) cùng khung đề tốt nghiệp THPT: 12 + 4 + 6 câu, 3 + 4 + 3 điểm. bai: bài (1–10) của từng câu theo thứ tự
   đề thật; chuong: điểm của Chương I, II, III; muc: số lệnh hỏi Biết, Hiểu, Vận dụng (mỗi ý đúng/sai một lệnh, mỗi câu Phần II một ý Biết, hai ý
   Hiểu, một ý Vận dụng), chỉ TP.HCM công bố: khoảng 35%, 40%, 25% của 34 lệnh. */
const PHAN = [["Phần I. Trắc nghiệm nhiều lựa chọn", "mc", 12, 0.25], ["Phần II. Trắc nghiệm đúng sai", "tf4", 4, 1], ["Phần III. Trả lời ngắn", "num", 6, 0.5]];
const KHUNG = {
  "toan12-ck1-hn2026": { noi: "Hà Nội", ma: "hn26", bai: [1, 9, 2, 1, 6, 10, 9, 7, 8, 3, 8, 3, /**/ 5, 10, 7, 4, /**/ 8, 1, 4, 6, 5, 8], chuong: [4.75, 3.5, 1.75] },
  "toan12-ck1-hcm2026": { noi: "TP.HCM", ma: "hcm26", bai: [1, 1, 1, 3, 2, 8, 4, 6, 8, 9, 9, 10, /**/ 4, 10, 8, 5, /**/ 1, 5, 1, 8, 8, 9], chuong: [5, 2.75, 2.25], muc: [12, 14, 8] },
};
const DE = BANKS.filter((b) => b.file === "12-toan.js" && b.id.startsWith(KI + "-") && soatTenSo(b) !== null);
assert.deepEqual(DE.map((b) => b.id), Object.keys(KHUNG), "các đề theo đề của Sở trong danh mục phải có khung ở KHUNG, đúng thứ tự");
const ten = new Map(), ALL = DE.flatMap((b) => b.questions);
DE.forEach((b) => b.questions.forEach((q, i) => ten.set(q, KHUNG[b.id].ma + "#" + (i + 1))));
const chuong = (bai) => (bai <= 5 ? 0 : bai <= 8 ? 1 : 2), soVN = (x) => fmtDec(F(Math.round(x * 1000), 1000)); // −3,5 → "−3,5" như học sinh ghi vào phiếu
const LAM_TRON = /\(.*làm tròn kết quả đến hàng (đơn vị|phần mười|phần trăm)\)/;
const soatKhung = (b) => {
  const K = KHUNG[b.id], at = b.id, d = Quiz.deptOf(b);
  assert.ok(soatTenSo(b) === "" && d.subject === "Toán" && d.grade === 12 && d.term === "Cuối kì I" && d.place === K.noi && d.year === 2026, at + ": tên, mã của đề theo đề của Sở");
  assert.ok(b.grade === 12 && b.subject === "Toán" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, at + ": khối 12, môn Toán, 90 phút, pts 10, không auto, không pool");
  assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), ["ck1-l12"], at + ": chỉ gắn vào ck1-l12");
  assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), at + ": không ở from của đề ngẫu nhiên");
  const y = PHAN.flatMap(([part, type, n, pt]) => Array(n).fill({ part, type, pt }));
  assert.equal(b.questions.length, y.length, `${at}: ${y.length} câu như đề thật`); assert.equal(b.n, y.length, at + ": n"); assert.ok(!Object.keys(b.passages || {}).length, at + ": không có đoạn dùng chung");
  b.questions.forEach((q, i) => {
    const t = ten.get(q) || at + "#" + (i + 1), k = y[i];
    assert.ok(q.part === k.part && q.type === k.type && q.pt === k.pt, `${t}: phải là câu ${k.type} của ${k.part}, ${k.pt} điểm`);
    assert.equal(q.topic, CD[K.bai[i] - 1], t + ": chủ đề theo đề thật (đúng chữ của " + POOL.id + ")"); assert.ok([1, 2, 3].includes(q.lv) && q.x, t + ": có mức độ, lời giải");
    if (q.type === "mc") assert.ok(q.o.length === 4 && new Set(q.o).size === 4, t + ": bốn lựa chọn khác nhau");
    if (q.type === "tf4") assert.ok(/ Mỗi ý sau đúng hay sai\?$/.test(q.q) && q.a.includes(true) && q.a.includes(false), t + ": bốn ý, có cả ý đúng và ý sai");
    if (q.type === "num") {
      assert.ok(typeof q.ans === "number" && soVN(q.ans).replace(" ", "").length <= 4, t + ": đáp án là số, không quá 4 kí tự");
      const lt = LAM_TRON.exec(q.q); assert.equal(q.tol, lt ? { "đơn vị": 0.5, "phần mười": 0.05, "phần trăm": 0.005 }[lt[1]] : undefined, t + ": tol bằng nửa đơn vị làm tròn, câu không dặn làm tròn thì không có tol");
      if (lt) assert.ok(q.x.includes("≈ " + soVN(q.ans)), t + ": lời giải ghi “≈ …”");
    }
  });
  assert.deepEqual([0, 1, 2].map((c) => b.questions.reduce((s, q, i) => s + (chuong(K.bai[i]) === c ? q.pt : 0), 0)), K.chuong, at + ": điểm của ba chương");
  if (K.muc) assert.deepEqual([1, 2, 3].map((l) => b.questions.filter((q) => q.type !== "tf4" && q.lv === l).length + PHAN[1][2] * [1, 2, 1][l - 1]), K.muc, at + ": mức độ của 34 lệnh hỏi");
  // lời dặn: soạn mới, không phải đề thật; năm sau có thể khác; các phần của đề
  assert.deepEqual(soatLoiDan(b.note), [], at + ": lời dặn");
  [`như đề kiểm tra chung cuối học kì I năm 2026 của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", "Phần I 12 câu nhiều lựa chọn (3 điểm)", "Phần II 4 câu đúng/sai (4 điểm; đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm)", "Phần III 6 câu trả lời ngắn (3 điểm; đáp số không quá 4 kí tự)"]
    .forEach((s) => assert.ok(b.note.includes(s), `${at}: lời dặn thiếu “${s}”`));
  const G = Quiz.grade(b.questions, b.questions.map(() => null));
  assert.ok(G.max === 10 && G.auto === 10, at + ": Quiz.grade: 10 điểm, app chấm cả đề"); assert.deepEqual(G.parts.map((p) => [p.part, p.max]), PHAN.map(([part, , n, pt]) => [part, n * pt]), at + ": Quiz.grade: điểm từng phần");
};
DE.forEach(soatKhung);

/* ---------- lựa chọn đúng không nổi bật, kiểu Đ/S không lặp ---------- */
const soatLuaChon = (b) => {
  const mc = b.questions.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  mc.forEach((q) => { const d = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * d, d + 8), ten.get(q) + ": đáp án đúng dài hơn hẳn lựa chọn sai"); });
  const dai = mc.filter((q) => hon(q, (a, x) => a > x)).length, ngan = mc.filter((q) => hon(q, (a, x) => a < x)).length;
  assert.ok(dai * 3 <= mc.length && ngan * 3 <= mc.length, `${b.id}: đáp án đúng dài nhất ở ${dai} câu, ngắn nhất ở ${ngan} câu, mỗi loại không quá một phần ba`);
  b.questions.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), ten.get(q) + ": lời giải nhắc vị trí của phương án"));
};
DE.forEach(soatLuaChon);
const kieu = ALL.filter((q) => q.type === "tf4").map((q) => q.a.map((a) => (a ? "Đ" : "S")).join(""));
assert.equal(new Set(kieu).size, kieu.length, "kiểu Đ/S lặp trong hai đề: " + kieu.join(", "));

/* ---------- chỉ dùng điều Toán 12 tập một (Bài 1–10) và lớp dưới đã dạy; không lặp bối cảnh của đề thật ---------- */
const KHONG_DAY = [[/nguyên hàm|tích phân|∫/i, "nguyên hàm, tích phân"], [/phương trình (?:tham số|chính tắc)|vectơ chỉ phương/i, "phương trình đường thẳng trong không gian"], [/vectơ pháp tuyến|phương trình (?:tổng quát của )?mặt phẳng/i, "phương trình mặt phẳng"],
  [/mặt cầu/i, "phương trình mặt cầu"], [/tích có hướng/i, "tích có hướng"], [/xác suất/i, "xác suất"]];
const BOI_CANH = [/lợi nhuận|doanh thu/i, /cà phê/i, /máy bay|không lưu/i, /chóp cụt/i, /internet|mạng xã hội/i, /12A|12B|điểm (?:kiểm tra|thi)/, /bể (?:chứa )?nước/i, /drone|flycam|thiết bị bay/i, /cây giống/i, /quả cam/i, /đến trường|tự học/i, /parabol/i];
const chu = (q) => [q.q, q.x].concat(q.o || []);
const soatChu = (b) => b.questions.forEach((q) => chu(q).forEach((t) => {
  KHONG_DAY.forEach(([re, s]) => assert.ok(!re.test(t), `${ten.get(q)}: dùng ${s} (Bài 1–10 chưa dạy)`)); BOI_CANH.forEach((re) => assert.ok(!re.test(t), `${ten.get(q)}: lặp bối cảnh của đề thật (${re})`));
}));
DE.forEach(soatChu);

/* ---------- tính lại đáp án ---------- */
const daKiem = new Set(), hinhDaDoc = new Set(), soDem = { cau: 0, hinh: 0, so: 0, ham: 0 };
const cau = (b, k) => { const q = b.questions[k - 1]; daKiem.add(q); return q; };
const doc = (q, re) => { const m = re.exec(q.q); assert.ok(m, `${ten.get(q)}: đề bài thiếu ${re}`); return m; };
const so = (q, re) => doc(q, re).slice(1).map(fr);
const hinh = (q, ham, ...a) => { const at = ten.get(q); assert.ok(q.svg, at + ": cần hình"); assert.ok(/^<svg [^>]*><title>[^<]{20,}<\/title>/.test(q.svg), at + ": hình cần <title> tả hình"); T.chuHinh(q.svg, at); hinhDaDoc.add(q.svg); return ham(q.svg, ...a, at); };
// đúng một lựa chọn thoả f, là lựa chọn đứng đầu; mọi lựa chọn đọc được bằng re
const chon = (q, re, f) => { const m = q.o.filter((o) => { const k = re.exec(o); assert.ok(k, `${ten.get(q)}: lựa chọn lạ “${o}”`); return f(k); }); assert.equal(m.length, 1, `${ten.get(q)}: cần đúng một lựa chọn đúng, có ${m.length}: ${m.join(" | ")}`); assert.equal(q.o[0], m[0], `${ten.get(q)}: đáp án tính được là “${m[0]}”`); };
// bốn ý đúng/sai: mỗi ý một [biểu thức đọc chữ, hàm tính lại]
const bonY = (q, ds) => q.o.forEach((s, i) => { const m = ds[i][0].exec(s); assert.ok(m, `${ten.get(q)}: ý ${"abcd"[i]} không đọc được: “${s}”`); assert.equal(q.a[i], !!ds[i][1](m), `${ten.get(q)}: ý ${"abcd"[i]} “${s}” tính lại ra ${q.a[i] ? "sai" : "đúng"}`); });
const dapSo = (q, v) => { const lt = LAM_TRON.exec(q.q), a = toNum(v), w = lt ? lamTron(v, { "đơn vị": 0, "phần mười": 1, "phần trăm": 2 }[lt[1]]) : a; assert.ok(Math.abs(q.ans - w) < 1e-9 * Math.max(1, Math.abs(w)), `${ten.get(q)}: đáp số ${q.ans}, tính được ${a}`); };
const co = (q, ...ss) => ss.forEach((s) => assert.ok(q.x.includes(s), `${ten.get(q)}: lời giải thiếu «${s}»`));
const td = (v) => "(" + v.map(fmtSo).join("; ") + ")";           // toạ độ viết như trong đề
const tdE = (s) => { const m = /\((.+); (.+); (.+)\)$/.exec(s.trim()); assert.ok(m, "không phải toạ độ: " + s); return m.slice(1).map((x) => ev(x)); }; // toạ độ có căn: "(2√3/3; 0; 1)"
const diemDe = (q, n) => tdE(doc(q, new RegExp("(?:^|[^\\p{L}′])" + n + "(\\([^()]+\\))", "u"))[1]), vecDe = (q, n) => tdE(doc(q, new RegExp("vectơ " + n + " = (\\([^()]+\\))"))[1]);
const khoang = (s) => { const m = /^\((.+); (.+)\)$/.exec(s); return m && m.slice(1).map((x) => T.frVC(x)); };
const dt = (P, a, b, c) => { const u = vSub(P[b], P[a]).map(toNum), v = vSub(P[c], P[a]).map(toNum); return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; };
const ganBang = (a, b) => Math.abs(toNum(a) - toNum(b)) < 1e-9 * Math.max(1, Math.abs(toNum(b)));
// hàm số hữu tỉ (hệ số có √3 đã đưa ra ngoài) có đúng một điểm tới hạn trong khoảng (a; b), đổi dấu từ s sang −s
const motDinh = (g, a, b, s, at) => { const xs = diemTH(g).filter((x) => toNum(x) > a && toNum(x) < b); assert.equal(xs.length, 1, at + ": cần đúng một điểm tới hạn trong khoảng"); const x = toNum(xs[0]), d = rfDer(g), h = 1e-3; assert.ok(Math.sign(T.rfEvalF(d, x - h)) === s && Math.sign(T.rfEvalF(d, x + h)) === -s, at + ": đạo hàm phải đổi dấu đúng chiều"); return xs[0]; };
// các mặt của hình lăng trụ, hình hộp có đáy dưới là các đỉnh ds
const matLangTru = (ds) => [ds, ds.map((d) => d + "′")].concat(ds.map((d, i) => { const e = ds[(i + 1) % ds.length]; return [d, e, e + "′", d + "′"]; }));
const boBa = (P, s) => s.split(" + ").map((v) => { const m = /^vectơ (\S+)$/.exec(v); assert.ok(m, "không phải vectơ: " + v); const [a, b] = ten2(m[1]); assert.ok(P[a] && P[b], "điểm lạ: " + v); return vSub(P[b], P[a]); }).reduce(vAdd);
const thamSo = { a: F(7), b: F(-5), c: F(11), d: F(13), k: F(3), m: F(-4), n: F(9) };

const RIENG = {
  "toan12-ck1-hn2026": (b) => {
    // 1. khoảng đồng biến đọc từ đồ thị hàm bậc bốn
    { const q = cau(b, 1), f = hs("−(x − 3)⁴/27 + 2(x − 3)²/3 − 1"); doc(q, /đồng biến trên khoảng$/); assert.ok(khopDoThi(hinh(q, docDoThi), f), "hn26#1: đồ thị"); chon(q, /^(\(.+\))$/, (m) => { const [a, c] = khoang(m[1]); return donDieuTren(f, a, c, 1); }); }
    // 2. khoảng biến thiên
    { const q = cau(b, 2), M = mauBang(hinh(q, docBang), 1); assert.equal(coMau(M), toNum(so(q, /của (\d+) học viên/)[0]), "hn26#2: cỡ mẫu"); chon(q, /^(.+) từ\/phút$/, (m) => eq(fr(m[1]), khoangBT(M))); }
    // 3. giá trị nhỏ nhất trên đoạn đọc từ đồ thị
    { const q = cau(b, 3), f = hs("(24 − x³ − 6x²)/8"), [a, c] = so(q, /trên đoạn \[(.+?); (.+?)\]/), g = hinh(q, docDoThi), m0 = gtTrenDoan(f, a, c).min; assert.ok(khopDoThi(g, f, [a, c]), "hn26#3: đồ thị");
      assert.deepEqual(g.dots.map((p) => Math.round(p[0] * 100) / 100), [toNum(a), toNum(c)], "hn26#3: hai đầu mút được đánh dấu"); doc(q, /nhận giá trị nhỏ nhất tại$/); chon(q, /^x = (.+)$/, (m) => eq(rfEval(f, fr(m[1])), m0)); co(q, "(−4; " + fmtSo(m0) + ")", `Số ${fmtSo(m0)} là tung độ của điểm thấp nhất`); assert.ok([a, c].every((x) => toNum(sub(rfEval(f, x), m0)) > 0.5), "hn26#3: hai đầu mút cao hơn hẳn điểm thấp nhất"); }
    // 4. giá trị cực đại đọc từ bảng biến thiên có ‖
    { const q = cau(b, 4), f = hs("−x − 1 − 9/(x − 2)"); khopBBT(hinh(q, docBBT), f, "hn26#4"); doc(q, /giá trị cực đại của hàm số\.$/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), motCucTri(f, "CĐ").y)); co(q, `f(${fmtSo(motCucTri(f, "CĐ").x)}) = ${fmtSo(motCucTri(f, "CĐ").y)}`, `Số ${fmtSo(motCucTri(f, "CT").y)} là giá trị cực tiểu`); }
    // 5. vectơ đối trong hình lăng trụ
    { const q = cau(b, 5), P = { M: [-1, 0, 0], N: [0, -1, 0], P: [1, 0, 0], "M′": [-1, 0, 1], "N′": [0, -1, 1], "P′": [1, 0, 1] }, R = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, v.map((x) => F(x))])), D = hinh(q, diem);
      kiemKhoi(q.svg, D, P, matLangTru(["M", "N", "P"]), "hn26#5"); const [u] = doc(q, /vectơ đối của vectơ (\S+) là$/).slice(1).map((s) => boBa(R, "vectơ " + s)); chon(q, /^(vectơ \S+)$/, (m) => vEq(boBa(R, m[1]), vScale(u, F(-1)))); }
    // 6, 7. phương sai từ độ lệch chuẩn, khoảng tứ phân vị từ ba tứ phân vị
    { const q = cau(b, 6), [s] = so(q, /độ lệch chuẩn là (.+?) mm\./); chon(q, /^(.+) mm²$/, (m) => eq(fr(m[1]), mul(s, s))); }
    { const q = cau(b, 7), [a, , c] = so(q, /Q₁ = (\d+), Q₂ = (\d+) và Q₃ = (\d+)\./); chon(q, /^(\d+)$/, (m) => eq(fr(m[1]), sub(c, a))); }
    // 8. vectơ OA qua i, j, k
    { const q = cau(b, 8), A = diemDe(q, "A"); doc(q, /i, j, k là ba vectơ đơn vị của các trục Ox, Oy, Oz \(theo thứ tự đó\)/); chon(q, /^vectơ OA = (.+)$/, (m) => { const c = { i: F(0), j: F(0), k: F(0) }; [...m[1].matchAll(/([+−]?) ?(\d*)([ijk])/g)].forEach((t) => { c[t[3]] = mul(t[2] ? fr(t[2]) : F(1), F(t[1] === "−" ? -1 : 1)); }); return vEq([c.i, c.j, c.k], A); }); }
    // 9, 11. hiệu hai vectơ, trung điểm
    { const q = cau(b, 9), u = vecDe(q, "u"), v = vecDe(q, "v"); chon(q, /^(\(.+\))$/, (m) => vEq(tdE(m[1]), vSub(u, v))); co(q, td(vAdd(u, v)) + " là toạ độ của tổng", td(vSub(v, u)) + " là toạ độ của v − u"); }
    { const q = cau(b, 11), P = diemDe(q, "P"), Q = diemDe(q, "Q"); chon(q, /^(\(.+\))$/, (m) => vEq(tdE(m[1]), vScale(vAdd(P, Q), F(1, 2)))); co(q, td(vSub(Q, P)) + " là toạ độ của vectơ PQ"); }
    // 10. tiệm cận xiên
    { const q = cau(b, 10), f = hs(doc(q, /hàm số y = (.+) có phương trình$/)[1]), t = tiemCan(f); chon(q, /^([xy]) = (.+)$/, (m) => m[1] === "y" && rfEq(hs(m[2]), RF([t.xien.c, t.xien.m]))); co(q, "x = " + fmtSo(t.dung[0]) + " là của tiệm cận đứng"); }
    // 12. tiệm cận đứng đọc từ đồ thị
    { const q = cau(b, 12), g = hinh(q, docDoThi), f = hs("(2x − 9)/(x − 6)"); assert.ok(khopDoThi(g, f), "hn26#12: đồ thị"); khopTiemCan(g, f, "hn26#12"); doc(q, /Tiệm cận đứng có phương trình$/); chon(q, /^([xy]) = (.+)$/, (m) => m[1] === "x" && ganBang(fr(m[2]), g.tcd[0])); co(q, "y = " + fmtSo(tiemCan(f).ngang)); }
    // 13. chia đợt nhập hàng: tổng chi phí trong năm
    { const q = cau(b, 13), [N] = so(q, /nhập về ([\d ]+) chiếc/), [K] = so(q, /nhiều nhất (\d+) chiếc/), [c] = so(q, /tốn (\d+) triệu đồng/), [bq] = so(q, /cả năm là (\d+)x \(triệu đồng\)/), X = hs("CN/x + Bx", "x", { C: c, N, B: bq }); assert.equal(toNum(so(q, /0 < x ≤ (\d+)\./)[0]), toNum(K));
      const min = () => { assert.ok(diemTH(X).every((x) => toNum(x) <= 0 || cmp(x, K) > 0) && toNum(rfEval(rfDer(X), K)) < 0, "hn26#13: T nghịch biến trên (0; K]"); return rfEval(X, K); };
      bonY(q, [[/^Nếu mỗi đợt nhập (\d+) chiếc thì mỗi năm đại lí nhập (\d+) đợt$/, (m) => eq(div(N, fr(m[1])), fr(m[2]))], [/^T\(x\) = (.+)$/, (m) => rfEq(hs(m[1]), X)], [/^T′\(x\) = (.+)$/, (m) => rfEq(hs(m[1]), rfDer(X))], [/^Trên nửa khoảng \(0; (\d+)\], giá trị nhỏ nhất của T\(x\) bằng (\d+)$/, (m) => eq(fr(m[1]), K) && eq(fr(m[2]), min())]]);
      const x0 = diemTH(X).find((x) => toNum(x) > 0); assert.ok(T.isInt(div(N, K)) && eq(rfEval(X, x0), F(240)), "hn26#13: số đợt nguyên; ý d lấy giá trị tại điểm tới hạn nằm ngoài miền"); co(q, `T(${fmtSo(K)}) = ${fmtSo(div(mul(c, N), K))} + ${fmtSo(mul(bq, K))} = ${fmtSo(min())}`, `x = ${fmtSo(x0)}`); }
    // 14. mẫu số liệu ghép nhóm về sản phẩm
    { const q = cau(b, 14), M = mauBang(hinh(q, docBang), 1), n = coMau(M); assert.equal(n, toNum(so(q, /của (\d+) chiếc/)[0]), "hn26#14: cỡ mẫu");
      bonY(q, [[/^Số tai nghe có thời lượng pin từ (\d+) giờ trở lên chiếm (\d+)%$/, (m) => eq(F(100 * M.filter((g) => cmp(g.a, fr(m[1])) >= 0).reduce((s, g) => s + g.m, 0), n), fr(m[2]))], [/^Giá trị đại diện của nhóm (\[.+\)) là (.+)$/, (m) => { const [a, c] = nhomAB(m[1]); assert.ok(M.some((g) => eq(g.a, a) && eq(g.b, c))); return eq(div(add(a, c), F(2)), fr(m[2])); }],
        [/^Số trung bình của mẫu số liệu ghép nhóm bằng (.+) giờ$/, (m) => eq(trungBinh(M), fr(m[1]))], [/^Độ lệch chuẩn của mẫu số liệu ghép nhóm nhỏ hơn (.+) giờ$/, (m) => cmp(phuongSai(M), pw(fr(m[1]), 2)) < 0]]); co(q, "= " + fmtDec(phuongSai(M))); }
    // 15. hình lăng trụ tam giác đều gắn hệ trục Oxyz
    { const q = cau(b, 15), [a, h] = so(q, /cạnh đáy dài (\d+), cạnh bên dài (\d+)/), z = F(0), r = div(mul(a, sqrt(F(3))), F(2)), n = div(a, F(2)), P = { O: [z, z, z], A: [r, z, z], B: [z, neg(n), z], C: [z, n, z], "A′": [r, z, h], "B′": [z, neg(n), h], "C′": [z, n, h] };
      doc(q, /gốc O ở trung điểm cạnh BC, điểm A thuộc tia Ox, điểm C thuộc tia Oy, còn tia Oz đi qua trung điểm cạnh B′C′/); ["AB", "BC", "CA"].forEach((s) => assert.ok(ganBang(vLen(boBa(P, "vectơ " + s)), a), "hn26#15: đáy là tam giác đều"));
      kiemTruc(q.svg, kiemKhoi(q.svg, hinh(q, diem), P, matLangTru(["A", "B", "C"]), "hn26#15", ["A-O"]), "hn26#15"); const la = (u, v) => u.every((x, i) => ganBang(x, v[i]) || Math.abs(toNum(x) - toNum(v[i])) < 1e-9);
      bonY(q, [[/^Điểm A có toạ độ (\(.+\))$/, (m) => la(tdE(m[1]), P.A)], [/^Vectơ BA′ có toạ độ (\(.+\))$/, (m) => la(tdE(m[1]), boBa(P, "vectơ BA′"))], [/^Trọng tâm của tam giác A′BC có toạ độ (\(.+\))$/, (m) => la(tdE(m[1]), vScale(vAdd(vAdd(P["A′"], P.B), P.C), F(1, 3)))],
        [/^Côsin của góc giữa hai vectơ AB′ và BC′ bằng (.+)$/, (m) => { const u = boBa(P, "vectơ AB′"), v = boBa(P, "vectơ BC′"); return ganBang(toNum(vDot(u, v)) / (toNum(vLen(u)) * toNum(vLen(v))), fr(m[1])); }]]);
      [["A", "A"], ["B", "B"], ["C", "C"], ["A′", "A′"], ["B′", "B′"], ["C′", "C′"]].forEach(([k]) => { const m = new RegExp("(?:^|[^\\p{L}])" + k + "(\\([^()]+\\))", "u").exec(q.x); assert.ok(m && la(tdE(m[1]), P[k]), "hn26#15: toạ độ " + k + " ở lời giải"); });
      ["BA′", "AB′", "BC′"].forEach((v) => { const m = [...q.x.matchAll(new RegExp("[Vv]ectơ " + v + " = (?:\\([^=]+\\) = )?(\\([^()]+\\))", "g"))][0]; assert.ok(m && la(tdE(m[1]), boBa(P, "vectơ " + v)), "hn26#15: vectơ " + v + " ở lời giải"); }); }
    // 16. hàm phân thức bậc nhất trên bậc nhất
    { const q = cau(b, 16), f = hs(doc(q, /f\(x\) = (.+)\. Mỗi/)[1]), p = lo(f)[0]; assert.equal(lo(f).length, 1);
      const sau = (d) => { let r = true; for (let i = 1; i <= 60; i++) for (let j = 1; j <= 60; j++) { const c = cmp(rfEval(f, sub(p, F(i, 7))), rfEval(f, add(p, F(j, 5)))); if (d === ">" ? c <= 0 : c >= 0) r = false; } return r; };
      bonY(q, [[/^Tập xác định của hàm số là ℝ \\ \{(.+)\}$/, (m) => eq(fr(m[1]), p)], [/^f′\(x\) = (.+) với mọi x thuộc tập xác định$/, (m) => rfEq(hs(m[1]), rfDer(f))], [/^Nếu x₁ < (.+) < x₂ thì f\(x₁\) (<|>) f\(x₂\)$/, (m) => eq(fr(m[1]), p) && sau(m[2])], [/^Đường thẳng y = (.+) và đồ thị hàm số không có điểm chung$/, (m) => demNghiem(rfSub(f, RF([fr(m[1])])).P) === 0]]);
      assert.ok(sau("<") && rfEq(hs("2 + 3/(x + 3)"), f), "hn26#16: f(x₁) < f(x₂); f(x) = 2 + 3/(x + 3)"); co(q, "ℝ \\ {" + fmtSo(p) + "}", "f(x) = 2 + 3/(x + 3)"); }
    // 17. tàu lặn: C = B + (t₂/t₁)·AB, khoảng cách OC
    { const q = cau(b, 17), A = diemDe(q, "A"), B = diemDe(q, "B"), [t1] = so(q, /hết (\d+) phút/), [t2] = so(q, /(\d+) phút sau khi qua B/), v = vSub(B, A), w = vScale(v, div(t2, t1)), C = vAdd(B, w); assert.ok([A, B, C].every((p) => toNum(p[2]) < 0), "hn26#17: tàu lặn ở dưới mặt biển"); doc(q, /tàu mẹ neo ở gốc toạ độ O/); dapSo(q, vLen(C)); co(q, "vectơ AB = " + td(v), "= " + td(w), "C" + td(C)); }
    // 18. số điểm cực trị từ đạo hàm
    { const q = cau(b, 18), d = hs(doc(q, /f′\(x\) = (.+), x ∈ ℝ/)[1]), z = nghiem(d.P), dau = (x) => Math.sign(toNum(rfEval(d, x))), moc = [sub(z[0], F(1)), ...z.slice(1).map((x, i) => div(add(x, z[i]), F(2))), add(z[z.length - 1], F(1))]; dapSo(q, F(moc.slice(1).filter((x, i) => dau(x) !== dau(moc[i])).length));
      co(q, z.map(fmtSo).join("; ")); assert.ok(rfEq(d, hs(doc({ q: q.x }, /f′\(x\) = (.+?)\. /)[1])), "hn26#18: phân tích đạo hàm"); }
    // 19. ba hệ số của hàm phân thức đọc từ đồ thị
    { const q = cau(b, 19), g = hinh(q, docDoThi), tron = (v) => { assert.ok(Math.abs(v - Math.round(v)) < 1e-6, "hn26#19: đọc ở nút lưới"); return F(Math.round(v)); }; assert.ok(g.tcd.length === 1 && g.tcx.length === 1 && g.dots.length === 1 && Math.abs(g.dots[0][0]) < 1e-6, "hn26#19: hai tiệm cận và giao điểm với trục tung");
      const [m, n] = g.tcx[0].map(tron), c = neg(tron(g.tcd[0])), y0 = tron(g.dots[0][1]), a = add(n, c), h = mul(y0, c), bien = { a, b: h, c }, f = hs(doc(q, /đồ thị hàm số y = (.+) có dạng như hình vẽ \(chấm tròn: chỗ đồ thị cắt trục tung; hai đường nét đứt: tiệm cận\)/)[1], "x", bien); assert.ok(eq(m, F(1)) && khopDoThi(g, f), "hn26#19: đồ thị khớp hàm số đọc được"); khopTiemCan(g, f, "hn26#19");
      dapSo(q, rfEval(hs(doc(q, /biểu thức (.+)\.$/)[1], "x", bien), F(0))); co(q, "c = " + fmtSo(c), "a = " + fmtSo(a), "b = " + fmtSo(h)); for (const t of [[2, -2], [5, 3]]) { const v = { a: F(t[0]), b: F(t[1]) }; assert.ok(rfEq(hs("(x² + ax + b)/(x + 1)", "x", v), hs(doc({ q: q.x }, /Chia tử số cho x \+ 1: y = (.+?), nên/)[1], "x", v)), "hn26#19: phép chia"); } }
    // 20. tích vô hướng trong tứ diện đều
    { const q = cau(b, 20), a = toNum(so(q, /tứ diện đều ABCD cạnh (\d+)/)[0]), P = { A: [0, 0, 0], B: [a, 0, 0], C: [a / 2, a * Math.sqrt(3) / 2, 0], D: [a / 2, a * Math.sqrt(3) / 6, a * Math.sqrt(2 / 3)] }, ks = Object.keys(P); ks.forEach((u, i) => ks.slice(i + 1).forEach((v) => assert.ok(ganBang(vLen(vSub(P[u], P[v])), a), "hn26#20: tứ diện đều")));
      doc(q, /G là trọng tâm tam giác BCD/); P.G = [0, 1, 2].map((i) => (P.B[i] + P.C[i] + P.D[i]) / 3); const [u, v] = doc(q, /Hỏi (vectơ \S+) · (vectơ \S+) bằng bao nhiêu\?$/).slice(1).map((s) => boBa(P, s)), kq = toNum(vDot(u, v)); assert.ok(Math.abs(kq - Math.round(kq)) < 1e-9); dapSo(q, F(Math.round(kq))); }
    // 21. khung hình chóp lục giác đều: 6x + 6y = L, V² tỉ lệ với x⁴(y² − x²)
    { const q = cau(b, 21); hinh(q, docChopLucGiac); const [L] = so(q, /dây thép dài (\S+) m /), [n1, n2] = so(q, /gồm (\d+) cạnh đáy bằng nhau và (\d+) cạnh bên bằng nhau/); assert.ok(toNum(n1) === 6 && toNum(n2) === 6); const k = div(mul(L, F(100)), F(6)), g = hs("x⁴((k − x)² − x²)", "x", { k }), x = motDinh(g, 0, toNum(k) / 2, 1, "hn26#21"); dapSo(q, x);
      assert.ok(rfEq(g, hs("3 025x⁴ − 110x²x³")), "hn26#21: hàm g(x) ở lời giải");
      [3, 10, 22, 27].forEach((t) => { const s = 3 * t * t * Math.sqrt(3) / 2, h2 = 3025 - 110 * t; assert.ok(ganBang((55 - t) ** 2 - t * t, h2) && ganBang(6 * dt({ O: [0, 0, 0], P: [t, 0, 0], Q: [t / 2, t * Math.sqrt(3) / 2, 0] }, "O", "P", "Q"), s) && ganBang((s / 3) ** 2 * h2, 3 / 4 * t ** 4 * h2), "hn26#21: diện tích đáy, V²"); });
      co(q, "Dây dài " + fmtSo(mul(L, F(100))) + " cm", "diện tích là 3x²√3/2", "V = 1/3 · 3x²√3/2 · h = x²h√3/2 nên V² = 3/4 · x⁴(3 025 − 110x)"); co(q, "y = " + fmtSo(k) + " − x", "0 < x < " + fmtDec(div(k, F(2))), `cạnh bên dài ${fmtSo(sub(k, x))} cm`, "g(x) = 3 025x⁴ − 110x⁵"); }
    // 22. hai vectơ cùng phương
    { const q = cau(b, 22), [m, u] = doc(q, /a = \((m; .+)\) cùng phương với vectơ b = \((3; n; .+)\)\./).slice(1).map((s) => s.split("; ")), k = div(fr(m[2]), fr(u[2])), M = mul(k, fr(u[0])), N = div(fr(m[1]), k); doc(q, /Tính n − m\.$/); dapSo(q, sub(N, M)); co(q, "k = " + fmtSo(k), "m = " + fmtSo(M), "n = " + fmtSo(N)); }
  },
  "toan12-ck1-hcm2026": (b) => {
    // 1, 2. đọc bảng biến thiên
    { const q = cau(b, 1), B = hinh(q, docBBT); khopBBT(B, hs("(x − 2)⁴/32 − (x − 2)² + 1"), "hcm26#1"); doc(q, /hàm số nghịch biến trên khoảng nào\?$/); chon(q, /^(\(.+\))$/, (m) => { const [a, c] = khoang(m[1]); return donDieuBang(B, a, c, -1); }); }
    { const q = cau(b, 2), f = hs("−x³/6 + x² + 5x/2 − 47/3"); khopBBT(hinh(q, docBBT), f, "hcm26#2"); doc(q, /giá trị cực tiểu của hàm số y = f\(x\) là$/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), motCucTri(f, "CT").y)); co(q, `f(${fmtSo(motCucTri(f, "CT").x)}) = ${fmtSo(motCucTri(f, "CT").y)}`, `Số ${fmtSo(motCucTri(f, "CĐ").y)} là giá trị cực đại, đạt tại x = ${fmtSo(motCucTri(f, "CĐ").x)}`); }
    // 3. điểm cực tiểu của hàm bậc ba
    { const q = cau(b, 3), f = hs(doc(q, /^Điểm cực tiểu của hàm số y = (.+) là$/)[1]); chon(q, /^x = (.+)$/, (m) => eq(fr(m[1]), motCucTri(f, "CT").x)); co(q, "nên x = " + fmtSo(motCucTri(f, "CĐ").x) + " là điểm cực đại"); }
    // 4. tiệm cận đứng
    { const q = cau(b, 4), f = hs(doc(q, /hàm số y = (.+) nhận đường thẳng nào/)[1]), t = tiemCan(f); assert.equal(t.dung.length, 1); chon(q, /^([xy]) = (.+)$/, (m) => m[1] === "x" && eq(fr(m[2]), t.dung[0])); co(q, "y = " + fmtSo(t.ngang) + " là tiệm cận ngang", "tử số tại đó bằng 68"); assert.ok(eq(rfEval(hs("7x + 5"), t.dung[0]), F(68)) && T.gioiHanLo(f, t.dung[0], 1) === Infinity && T.gioiHanLo(f, t.dung[0], -1) === -Infinity, "hcm26#4: giới hạn hai bên"); }
    // 5. giá trị lớn nhất, nhỏ nhất trên đoạn đọc từ đồ thị
    { const q = cau(b, 5), f = hs("(3(x + 1)⁴ + 4(x + 1)³ − 12(x + 1)²)/8 + 2"), [a, c] = so(q, /liên tục trên đoạn \[(.+?); (.+?)\]/), g = hinh(q, docDoThi), t = gtTrenDoan(f, a, c); assert.ok(khopDoThi(g, f, [a, c]), "hcm26#5: đồ thị"); assert.deepEqual(g.dots.map((p) => p.map((v) => Math.round(v * 100) / 100)), [a, c].map((x) => [toNum(x), toNum(rfEval(f, x))]), "hcm26#5: hai đầu mút được đánh dấu");
      doc(q, /Tích M · m bằng$/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), mul(t.max, t.min))); co(q, `M = ${fmtSo(t.max)} và m = ${fmtSo(t.min)}`, `Số ${fmtSo(add(t.max, t.min))} là tổng, số ${fmtSo(sub(t.max, t.min))} là hiệu`); }
    // 6, 9. phép toán vectơ, tích vô hướng
    { const q = cau(b, 6), u = vecDe(q, "p"), v = vecDe(q, "q"), [k] = so(q, /Vectơ (\d+)p \+ q có toạ độ là$/); chon(q, /^(\(.+\))$/, (m) => vEq(tdE(m[1]), vAdd(vScale(u, k), v))); co(q, "3p = " + td(vScale(u, k)), td(vAdd(u, v)) + " là toạ độ của p + q", td(vAdd(u, vScale(v, F(3)))) + " là toạ độ của p + 3q"); }
    { const q = cau(b, 9), u = vecDe(q, "a"), v = vecDe(q, "b"); doc(q, /tích vô hướng của vectơ a/); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), vDot(u, v))); }
    // 7. nhận ra đồ thị hàm phân thức
    { const q = cau(b, 7), g = hinh(q, docDoThi); chon(q, /^y = (.+)$/, (m) => khopDoThi(g, hs(m[1]))); const f = hs(q.o[0].slice(4)); khopTiemCan(g, f, "hcm26#7"); assert.ok(g.dots.length === 1 && ganBang(g.dots[0][1], rfEval(f, F(0))) && Math.abs(g.dots[0][0]) < 1e-6, "hcm26#7: chấm ở giao điểm với trục tung"); co(q, "(0; " + fmtSo(rfEval(f, F(0))) + ")"); }
    // 8. đẳng thức vectơ trong hình hộp
    { const q = cau(b, 8), z = F(0), n = F(1), P = { M: [z, z, z], N: [n, z, z], P: [n, n, z], Q: [z, n, z], "M′": [z, z, n], "N′": [n, z, n], "P′": [n, n, n], "Q′": [z, n, n] }; kiemKhoi(q.svg, hinh(q, diem), P, matLangTru(["M", "N", "P", "Q"]), "hcm26#8"); chon(q, /^(.+) = (vectơ \S+)$/, (m) => vEq(boBa(P, m[1]), boBa(P, m[2])));
      assert.ok(vEq(boBa(P, "vectơ NM + vectơ NP + vectơ NN′"), boBa(P, "vectơ NQ′")) && vEq(boBa(P, "vectơ PN + vectơ PQ + vectơ PP′"), boBa(P, "vectơ PM′")), "hcm26#8: hai tổng ở lời giải"); }
    // 10, 11, 12. khoảng biến thiên, khoảng tứ phân vị, độ lệch chuẩn
    { const q = cau(b, 10), M = mauBang(hinh(q, docBang), 1); assert.equal(coMau(M), toNum(so(q, /mỗi chiếc trong (\d+) xe máy điện/)[0]), "hcm26#10: cỡ mẫu"); chon(q, /^(\d+) km$/, (m) => eq(fr(m[1]), khoangBT(M))); }
    { const q = cau(b, 11), [d, c] = so(q, /khoảng tứ phân vị bằng (.+?) và tứ phân vị thứ ba Q₃ = (.+?)\. /); chon(q, /^(.+)$/, (m) => eq(fr(m[1]), sub(c, d))); }
    { const q = cau(b, 12), [v] = so(q, /phương sai của mẫu số liệu ghép nhóm bằng (.+?) mm²\. /); chon(q, /^(.+) mm$/, (m) => eq(fr(m[1]), sqrt(v))); }
    // 13. khảo sát hàm bậc ba
    { const q = cau(b, 13), f = hs(doc(q, /f\(x\) = (.+)\. Mỗi/)[1]), t = motCucTri(f, "CT"), c = motCucTri(f, "CĐ");
      bonY(q, [[/^f′\(x\) = (.+)$/, (m) => rfEq(hs(m[1]), rfDer(f))], [/^Hàm số đồng biến trên khoảng (\(.+\))$/, (m) => donDieuTren(f, ...khoang(m[1]), 1)], [/^Giá trị cực đại của hàm số bằng (.+)$/, (m) => eq(c.y, fr(m[1]))], [/^Đường thẳng y = m cắt đồ thị hàm số tại ba điểm khi và chỉ khi (.+) < m < (.+)$/, (m) => eq(fr(m[1]), t.y) && eq(fr(m[2]), c.y)]]);
      [[t.y, 2], [div(add(t.y, c.y), F(2)), 3], [c.y, 2], [add(c.y, F(1)), 1]].forEach(([m, n]) => assert.equal(demNghiem(rfSub(f, RF([m])).P), n, "hcm26#13: số nghiệm của f(x) = m")); co(q, `f(${fmtSo(c.x)}) = ${fmtSo(c.y)}`, `f(${fmtSo(t.x)}) = ${fmtSo(t.y)}`); }
    // 14. so sánh hai mẫu số liệu ghép nhóm (nhóm có tần số 0 ở hai đầu)
    { const q = cau(b, 14), B = hinh(q, docBang), bo0 = (M) => { while (!M[0].m) M = M.slice(1); while (!M[M.length - 1].m) M = M.slice(0, -1); return M; }; assert.deepEqual(B[0].slice(1), ["Trại A", "Trại B"]); const A = bo0(mauBang(B, 1)), C = bo0(mauBang(B, 2)), [n] = so(q, /mỗi nơi (\d+) con/); assert.ok(coMau(A) === toNum(n) && coMau(C) === toNum(n), "hcm26#14: cỡ mẫu"); const M = { A, B: C };
      bonY(q, [[/^Hai mẫu số liệu ghép nhóm có khoảng biến thiên bằng nhau$/, () => eq(khoangBT(A), khoangBT(C))], [/^Số trung bình của mẫu số liệu trại ([AB]) bằng (.+) lít$/, (m) => eq(trungBinh(M[m[1]]), fr(m[2]))], [/^Số trung bình của mẫu số liệu trại ([AB]) lớn hơn số trung bình của mẫu số liệu trại ([AB])$/, (m) => m[1] !== m[2] && cmp(trungBinh(M[m[1]]), trungBinh(M[m[2]])) > 0], [/^Độ lệch chuẩn của mẫu số liệu trại ([AB]) lớn hơn (.+) lít$/, (m) => cmp(phuongSai(M[m[1]]), pw(fr(m[2]), 2)) > 0]]);
      co(q, "= " + fmtDec(khoangBT(C)) + " (lít)", "= " + fmtDec(khoangBT(A)) + " (lít)", "= " + fmtDec(trungBinh(C)) + " (lít)", "= " + fmtDec(phuongSai(C))); }
    // 15. toạ độ điểm, trọng tâm, hình bình hành, tam giác vuông
    { const q = cau(b, 15), P = Object.fromEntries(["A", "B", "C"].map((k) => [k, diemDe(q, k)])), v = (s) => boBa(P, "vectơ " + s); assert.ok(dt(P, "A", "B", "C") > 0);
      bonY(q, [[/^Đoạn thẳng AB có độ dài bằng (.+)$/, (m) => ganBang(vLen(v("AB")), fr(m[1]))], [/^Trọng tâm của tam giác ABC có toạ độ (\(.+\))$/, (m) => vEq(tdE(m[1]), vScale(vAdd(vAdd(P.A, P.B), P.C), F(1, 3)))], [/^Nếu ABCD là hình bình hành thì D có toạ độ (\(.+\))$/, (m) => vEq(tdE(m[1]), vAdd(P.A, v("BC")))],
        [/^Điểm K thuộc trục Oy để tam giác KAB vuông tại A có toạ độ (\(.+\))$/, (m) => { const K = tdE(m[1]); return eq(K[0], F(0)) && eq(K[2], F(0)) && eq(vDot(vSub(K, P.A), v("AB")), F(0)); }]]);
      const ABDC = vSub(vAdd(P.B, P.C), P.A); assert.ok(q.o[2].endsWith(td(ABDC)), "hcm26#15: ý c lấy đỉnh của ABDC"); co(q, "Vectơ AB = " + td(v("AB")), "vectơ BC = " + td(v("BC")), "D" + td(vAdd(P.A, v("BC"))), td(ABDC) + " là toạ độ của D khi ABDC là hình bình hành"); }
    // 16. vận tốc, gia tốc
    { const q = cau(b, 16), m0 = doc(q, /h\(t\) = (.+) \(mét\), với 0 ≤ t ≤ (\d+)\./), h = hs(m0[1], "t"), E = fr(m0[2]), v = rfDer(h), a = rfDer(v);
      bonY(q, [[/^Vận tốc của thang máy tại thời điểm t là v\(t\) = (.+) \(m\/s\)$/, (m) => rfEq(hs(m[1], "t"), v)], [/^Sau (\d+) giây, thang máy lên cao được (\d+) m$/, (m) => eq(rfEval(h, fr(m[1])), fr(m[2]))], [/^Tại thời điểm t = (\d+), gia tốc của thang máy bằng (.+) m\/s²$/, (m) => eq(rfEval(a, fr(m[1])), fr(m[2]))], [/^Trong (\d+) giây đó, vận tốc lớn nhất của thang máy là (.+) m\/s$/, (m) => eq(fr(m[1]), E) && eq(gtTrenDoan(v, F(0), E).max, fr(m[2]))]]);
      assert.ok(eq(rfEval(v, F(0)), F(0)) && eq(rfEval(v, E), F(0)) && gtTrenDoan(v, F(0), E).min.n === 0, "hcm26#16: thang máy đứng yên ở hai đầu, luôn đi lên"); }
    // 17. hàm bậc ba biết hai điểm cực trị, hai giá trị
    { const q = cau(b, 17), [x1, x2] = so(q, /cực đại tại x = (.+?) và đạt cực tiểu tại x = (.+?)\. /), [x0, y0, y1] = so(q, /Biết f\((.+?)\) = (.+?) và giá trị cực đại của hàm số bằng (.+?),/), p = hs("x³ − Ax²/2 + Bx", "x", { A: mul(F(3), add(x1, x2)), B: mul(F(3), mul(x1, x2)) }); assert.deepEqual(diemTH(p).map(toNum), [x1, x2].map(toNum));
      const k = div(sub(y1, y0), sub(rfEval(p, x1), rfEval(p, x0))), d = sub(y1, mul(k, rfEval(p, x1))), f = hs("k(x³ − Ax²/2 + Bx) + d", "x", { k, d, A: mul(F(3), add(x1, x2)), B: mul(F(3), mul(x1, x2)) }); assert.ok(eq(motCucTri(f, "CĐ").x, x1) && eq(motCucTri(f, "CĐ").y, y1) && eq(rfEval(f, x0), y0)); dapSo(q, motCucTri(f, "CT").y); co(q, "a = " + fmtSo(k) + " và d = " + fmtSo(d), "b = −3a và c = −9a"); }
    // 18. hộp lăng trụ tam giác đều thể tích V: S = √3(x²/2 + 4V/x)
    { const q = cau(b, 18), [V] = so(q, /thể tích (\d+) cm³/), g = hs("x²/2 + 4V/x", "x", { V }), x = motDinh(g, 0, 1e3, -1, "hcm26#18"); dapSo(q, x); const h = 4 * toNum(V) / (Math.sqrt(3) * toNum(x) ** 2); assert.ok(ganBang((Math.sqrt(3) / 4) * toNum(x) ** 2 * h, V));
      const v4 = 4 * toNum(V), S = (t) => t * t * Math.sqrt(3) / 2 + v4 * Math.sqrt(3) / t, S1 = (t) => t * Math.sqrt(3) - v4 * Math.sqrt(3) / (t * t), n4 = fmtDec(F(v4)); [2, 9, 14, 31].forEach((t) => assert.ok(ganBang(2 * t * t * Math.sqrt(3) / 4 + 3 * t * v4 / (t * t * Math.sqrt(3)), S(t)) && Math.abs((S(t + 1e-5) - S(t - 1e-5)) / 2e-5 - S1(t)) < 1e-4 && Math.abs(S1(t) - Math.sqrt(3) * (t ** 3 - v4) / (t * t)) < 1e-9 * v4, "hcm26#18: S(x), S′(x) ở lời giải"));
      co(q, `h = ${n4}/(x²√3)`, `S(x) = 2 · x²√3/4 + 3x · h = x²√3/2 + ${n4}√3/x`, `S′(x) = x√3 − ${n4}√3/x² = √3 · (x³ − ${n4})/x²`, `x³ = ${n4}`); }
    // 19. tam giác tạo bởi hai điểm cực trị và gốc toạ độ
    { const q = cau(b, 19), f = hs(doc(q, /^Đồ thị hàm số y = (.+) có hai điểm cực trị A và B\. Diện tích tam giác OAB bằng bao nhiêu, trong đó O là gốc toạ độ\?$/)[1]), [A, B] = cucTri(f).map((c) => [c.x, c.y]), S = div(sub(mul(A[0], B[1]), mul(A[1], B[0])), F(2)); dapSo(q, S.n < 0 ? neg(S) : S); const td2 = (p) => `(${p.map(fmtSo).join("; ")})`; co(q, td2(A) + " và " + td2(B)); const d = hs(doc({ q: q.x }, /là (?:đường thẳng )?y = (.+?), cắt trục tung/)[1]); assert.ok([A, B].every((p) => eq(rfEval(d, p[0]), p[1])), "hcm26#19: đường thẳng qua hai điểm cực trị"); co(q, "I(0; " + fmtSo(rfEval(d, F(0))) + ")"); }
    // 20. bóng thám không: C trên tia AB, biết độ cao
    { const q = cau(b, 20), A = diemDe(q, "A"), B = diemDe(q, "B"), [z] = so(q, /ở độ cao (.+?) km/), v = vSub(B, A), k = div(sub(z, A[2]), v[2]), w = vScale(v, k); assert.ok(cmp(k, F(1)) > 0 && eq(A[2], F(0)), "hcm26#20: C ở quá B, trạm ở mặt đất"); dapSo(q, vLen([w[0], w[1], F(0)])); const tdD = (u) => "(" + u.map((x) => fmtDec(x)).join("; ") + ")"; co(q, "vectơ AB = " + tdD(v), "k = " + fmtDec(k), "vectơ AC = " + tdD(w), "vectơ AH = " + tdD([w[0], w[1], F(0)])); }
    // 21. hình thang: diện tích gấp n lần tam giác ABC nên DC = (n − 1)·AB
    { const q = cau(b, 21), P = Object.fromEntries(["A", "B", "C"].map((k) => [k, diemDe(q, k)])), [n] = so(q, /gấp (\d+) lần diện tích tam giác ABC/), w = vScale(vSub(P.B, P.A), sub(n, F(1))); P.D = vSub(P.C, w); doc(q, /hai đáy là AB và CD/); doc(q, /điểm D là \(a; b; c\), tính a \+ b \+ c\.$/); assert.ok(ganBang(dt(P, "A", "B", "C") + dt(P, "A", "C", "D"), toNum(n) * dt(P, "A", "B", "C")) && dt(P, "A", "B", "C") > 0, "hcm26#21: diện tích hình thang"); dapSo(q, P.D.reduce(add)); co(q, "= " + td(w), "D" + td(P.D)); }
    // 22. khoảng tứ phân vị
    { const q = cau(b, 22), M = mauBang(hinh(q, docBang), 1); assert.equal(coMau(M), toNum(so(q, /mà (\d+) hộ gia đình/)[0]), "hcm26#22: cỡ mẫu"); const [a, c] = [1, 3].map((r) => tuPhanVi(M, r)); dapSo(q, sub(c.Q, a.Q)); let n = 0; co(q, M.map((g) => (n += g.m)).join("; "), "Q₁ thuộc nhóm " + `[${fmtSo(M[a.p].a)}; ${fmtSo(M[a.p].b)})`, "Q₃ thuộc nhóm " + `[${fmtSo(M[c.p].a)}; ${fmtSo(M[c.p].b)})`); }
  },
};
// đẳng thức trong lời giải: bằng số (dangThucSo), và của hàm số một biến ("f′(x) = 3x² + 12x + 9 = 3(x + 1)(x + 3)": hai vế liền nhau bằng nhau)
const dangThucHam = (s) => [...String(s).replace(/\[/g, "(").replace(/\](?!\))/g, ")").matchAll(/(?<![\p{L}√])(?:[A-Za-z]′?\(([xt])\)|y′?) = (.+?)(?=, (?!\d)|;|\.(?: |$)|:| [<>≤]| nên| với| và| tại| khi| suy| trên| ta | \(m| dương| âm|$)/gu)]
  .map((m) => m[2].split(" = ").map((v) => { try { return { v, f: hs(v, m[1] || "x", thamSo) }; } catch (e) { return null; } })).map((ds) => ds.filter(Boolean)).filter((ds) => ds.length > 1);
const tinhLai = (b) => {
  RIENG[b.id](b);
  b.questions.forEach((q) => {
    dangThucSo(q.x).forEach((h) => { let r; try { r = dungSo(h); } catch (e) { throw new Error(`${ten.get(q)}: không đọc được «${h.join(" ")}» (${e.message})`); } assert.ok(r, `${ten.get(q)}: sai «${h.join(" ")}»`); soDem.so++; });
    dangThucHam(q.x).forEach((ds) => ds.slice(1).forEach((d, i) => { assert.ok(rfEq(ds[i].f, d.f), `${ten.get(q)}: sai «${ds[i].v} = ${d.v}»`); soDem.ham++; }));
  });
};
DE.forEach(tinhLai);
assert.ok(ALL.every((q) => daKiem.has(q)), "câu chưa tính lại: " + ALL.filter((q) => !daKiem.has(q)).map((q) => ten.get(q)).join(", "));
assert.ok(ALL.filter((q) => q.svg).every((q) => hinhDaDoc.has(q.svg)), "hình nào cũng được đọc lại"); assert.ok(ALL.every((q) => !q.svg === !/hình vẽ/i.test(q.q)), "câu có hình thì đề bài nhắc “hình vẽ”, câu không có hình thì không");
soDem.cau = ALL.length; soDem.hinh = ALL.filter((q) => q.svg).length; const daDem = Object.assign({}, soDem);
assert.ok(soDem.so >= 40 && soDem.ham >= 8, `đọc được ít đẳng thức quá: ${soDem.so}, ${soDem.ham}`);

/* ---------- đáp án: không trùng câu cùng chủ đề của kho; không lộ ở câu khác ----------
   Trong một đề (trang cả đề hiện mọi đề bài; ôn luyện hiện lời giải ngay sau mỗi câu): đáp án câu này không có ở đề bài, lựa chọn, chữ trong hình của câu
   khác, ở lời giải của câu đứng trước. Đề “Ôn chủ đề” rút chung các câu chấm tự động cùng chủ đề của 12-toan.js: xét cả hai chiều với các câu đó. Đáp án là
   số thì chỉ tìm ở vị trí kết quả (sau “=”, “≈”, “là”, “bằng”, “được”), từ hai chữ số. Chỗ trùng tình cờ đã xem ghi ở DA_XEM. */
const TOAN12 = BANKS.filter((b) => b.file === "12-toan.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ q, id: b.id + "#" + (i + 1), b })));
const dapAn = (q) => (q.type === "mc" ? q.o[0] : q.type === "num" ? (typeof q.ans === "number" ? soVN(q.ans) : q.ans.replace("-", "−")) : null), gon = (s) => String(s).normalize("NFC").toLowerCase().replace(/\s+/g, "");
const soCua = (s) => { try { return toNum(fr(String(s).replace(/ (?:km|cm|mm|m|kg|giờ|phút|lít)$/, ""))); } catch (e) { return null; } };
const trungDapAn = (ds) => ds.flatMap(({ q, id }) => TOAN12.filter((x) => x.q !== q && x.q.topic === q.topic && dapAn(x.q) !== null && dapAn(q) !== null && (gon(dapAn(x.q)) === gon(dapAn(q)) || (soCua(dapAn(q)) !== null && soCua(dapAn(x.q)) === soCua(dapAn(q))))).map((x) => `${id} ~ ${x.id}: ${dapAn(q)}`));
const MOI = TOAN12.filter((x) => DE.includes(x.b));
assert.deepEqual(trungDapAn(MOI), [], "đáp án trùng câu cùng chủ đề của 12-toan.js");
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"), KQ = "(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|còn))\\s+", chuHinhCua = (q) => T.texts(q.svg || "").map((t) => t.t);
const coDapAn = (s, a) => (/^−?[\d ]+(?:,\d+)?(?: \S+)?$/.test(a) ? new RegExp(KQ + thoat(a.replace(/ [^\d\s]+$/, "")) + "(?!\\d|,\\d|/|°|%|√|\\p{L}|[²³⁴]|\\s*[·+−](?:\\s|\\d))", "u").test(s) : new RegExp("(?<![\\p{L}\\p{N}])" + thoat(a.toLowerCase()) + "(?![\\p{L}\\p{N}/]|,\\d|\\s*[·+−]\\s*[\\d\\p{L}(])", "u").test(s.toLowerCase()));
const doLo = (qs, ngoai) => {
  const lo_ = [], soNho = (a) => /^−?\d$/.test(a);
  qs.forEach((q, i) => { const a = dapAn(q); if (a === null || soNho(a)) return;
    qs.forEach((p, j) => { if (p !== q && [p.q].concat(p.o || [], chuHinhCua(p), j < i ? [p.x] : []).some((s) => coDapAn(s, a))) lo_.push(`${ten.get(p)} → ${ten.get(q)}: ${a}`); }); });
  (ngoai || []).forEach(({ q: p, id }) => qs.forEach((q) => { if (p === q || p.topic !== q.topic || p.type === "essay") return;
    [[p, id, q, ten.get(q)], [q, ten.get(q), p, id]].forEach(([tu, tenTu, den, tenDen]) => { const a = dapAn(den); if (a !== null && !soNho(a) && [tu.q, tu.x].concat(tu.o || []).some((s) => coDapAn(s, a))) lo_.push(`${tenTu} → ${tenDen}: ${a}`); }); }));
  return lo_;
};
const lo_ = DE.flatMap((b) => doLo(b.questions, TOAN12.filter((x) => x.b !== b)));
if (process.env.DO_LO) console.log("Đáp án có ở câu khác (xem tay):\n" + [...new Set(lo_)].map((s) => JSON.stringify(s)).join(",\n"));
// đã xem, không lộ: “vectơ AD” là một số hạng ở lời giải câu tích vô hướng, câu kia hỏi tổng ba vectơ
const DA_XEM_LO = ["hn26#20 → toan12-ck1-ngau-nhien#14: vectơ AD"];
assert.deepEqual([...new Set(lo_)].sort(), DA_XEM_LO.slice().sort(), "lộ đáp án, hoặc danh sách đã xem đổi: chạy DO_LO=1, xem tay rồi sửa câu hay DA_XEM_LO");
// dòng dò lộ của tests/soat-nhap.js đã xem (công cụ đó xét cả số một chữ số, mọi vị trí): số, vế của phương trình, tên vectơ, tên tiệm cận trùng
// nhau tình cờ, không dòng nào gợi ý đáp án
const DA_XEM = [
  "toan12-ck1-hn2026#4 → toan12-ck1-hn2026#18: 5", "toan12-ck1-hcm2026#4 → toan12-ck1-hcm2026#3: x = −5", "toan12-ck1-hcm2026#4 → toan12-ck1-hcm2026#19: 9",
  "toan12-ck1-hn2026#3 → toan12-ck1-de2#5: -4", "toan12-ck1-hn2026#3 → toan12-gk1-de2#8: 0", "toan12-ck1-hcm2026#17 → toan12-ck1-hn2026#4: -9",
  "toan12-ck1-hn2026#10 → toan12-ck1-de2#8: y = 4", "toan12-ck1-hn2026#10 → toan12-ck1-de2#9: 3", "toan12-ck1-hn2026#10 → toan12-gk1-de2#15: 2",
  "toan12-ck1-hn2026#10 → toan12-gk1-de2#16: 2", "toan12-ck1-hn2026#10 → toan12-gk1-ngau-nhien#13: tiệm cận đứng", "toan12-ck1-hn2026#10 → toan12-tn-de10#2: 3",
  "toan12-ck1-hn2026#12 → toan12-gk1-de2#15: 2", "toan12-ck1-hn2026#12 → toan12-gk1-de2#16: 2", "toan12-ck1-hn2026#12 → toan12-gk1-ngau-nhien#13: tiệm cận đứng",
  "toan12-ck1-hn2026#16 → toan12-ck1-ngau-nhien#10: − 2x +", "toan12-ck1-hn2026#16 → toan12-gk1-de2#18: 2", "toan12-ck1-ngau-nhien#4 → toan12-ck1-hn2026#18: 5",
  "toan12-ck1-hn2026#18 → toan12-gk1-ngau-nhien#2: 0", "toan12-tn-de1#13 → toan12-ck1-hn2026#18: 5", "toan12-tn-de9#13 → toan12-ck1-hn2026#18: 5",
  "toan12-ck1-hn2026#18 → toan12-tn-de10#1: = x −", "toan12-ck1-hn2026#18 → toan12-tn-de10#1: x − 1", "toan12-ck1-hn2026#18 → toan12-tn-de10#1: − 1 x",
  "toan12-ck1-hn2026#18 → toan12-tn-de10#1: 1 x +", "toan12-ck1-hcm2026#2 → toan12-ck1-hn2026#18: 5", "toan12-ck1-hcm2026#3 → toan12-ck1-hn2026#18: 5",
  "toan12-ck1-hcm2026#17 → toan12-ck1-hn2026#18: 5", "toan12-ck1-hn2026#19 → toan12-gk1-de2#18: 2", "toan12-ck1-hn2026#20 → toan12-ck1-ngau-nhien#14: vectơ ad",
  "toan12-ck1-hcm2026#3 → toan12-tn-de10#1: x − 1", "toan12-ck1-hcm2026#4 → toan12-gk1-ngau-nhien#13: tiệm cận đứng", "toan12-ck1-hcm2026#5 → toan12-ck1-de2#6: 6",
  "toan12-ck1-hcm2026#5 → toan12-gk1-de1#12: 6", "toan12-ck1-hcm2026#5 → toan12-gk1-de2#11: 1 6", "toan12-ck1-hcm2026#7 → toan12-gk1-de2#18: 2",
  "toan12-ck1-hcm2026#13 → toan12-ck1-de1#10: = x³ +", "toan12-ck1-hcm2026#13 → toan12-tn-de5#1: 3", "toan12-ck1-hcm2026#16 → toan12-gk1-ngau-nhien#22: tại thời điểm",
  "toan12-ck1-hcm2026#17 → toan12-ck1-de1#2: 4", "toan12-ck1-hcm2026#17 → toan12-ck1-ngau-nhien#1: 2", "toan12-ck1-hcm2026#17 → toan12-gk1-de2#5: 16",
  "toan12-ck1-hcm2026#17 → toan12-gk1-ngau-nhien#7: 3", "toan12-ck1-hcm2026#17 → toan12-tn-de6#2: 3", "toan12-ck1-hcm2026#19 → toan12-ck1-ngau-nhien#1: 2",
  "toan12-ck1-hcm2026#19 → toan12-gk1-ngau-nhien#2: 0", "toan12-ck1-hcm2026#19 → toan12-tn-de10#1: y = x", "toan12-ck1-hcm2026#19 → toan12-tn-de10#1: = x −",
  "toan12-ck1-hcm2026#19 → toan12-tn-de10#1: x − 1",
];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.includes(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm) ----------
   TU_CHUNG: thuật ngữ, tên bài, cách hỏi chung của môn, thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["mỗi ý sau đúng hay sai", "trong không gian oxyz", "mẫu số liệu ghép nhóm", "khoảng biến thiên", "khoảng tứ phân vị", "tứ phân vị thứ nhất", "tứ phân vị thứ ba", "độ lệch chuẩn", "số trung bình của", "giá trị đại diện của",
  "giá trị lớn nhất", "giá trị nhỏ nhất", "giá trị cực đại", "giá trị cực tiểu", "đạt cực đại tại", "đạt cực tiểu tại", "hai điểm cực trị của", "đồ thị của hàm số", "đồ thị hàm số", "bảng biến thiên của hàm số", "liên tục trên đoạn", "tiệm cận đứng", "tiệm cận ngang", "tiệm cận xiên", "hai đường tiệm cận",
  "làm tròn kết quả đến hàng phần trăm", "đổi dấu từ dương sang âm", "đổi dấu từ âm sang dương", "hình lăng trụ tam giác đều abc a b c", "hình lăng trụ tam giác đều", "hệ trục toạ độ oxyz", "trọng tâm của tam giác", "là gốc toạ độ", "là hình bình hành", "được cho trong bảng (hình vẽ)", "trong bảng (hình vẽ)", "tập xác định của hàm số",
  "cho ba điểm a", "cho hàm số y f x", "có đồ thị như hình vẽ", "hàm số nghịch biến trên", "hàm số đồng biến trên"];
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
  assert.ok(khac.length > 20000 && khac.some((x) => x.id.startsWith(POOL.id)) && khac.some((x) => /^toan12-tn-de1#/.test(x.id)), "so với mọi kho, cả kho cuối kì I và đề thi thử");
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(), khac, 6).join("\n"));
  assert.deepEqual(tim(truong(), khac, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  DE.forEach((b, i) => DE.slice(i + 1).forEach((c) => assert.deepEqual(tim(truong(false, b.questions), truong(false, c.questions).map(([at, s]) => ({ id: at, w: tu([s]) })), 8), [], `chuỗi 8 từ chung của ${b.id} và ${c.id}`)));
}
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// hàm số trong đề (đa thức, phân thức viết một dòng) không là hàm của ví dụ, bài tập trong sách Toán 12: dò trong chữ OCR đã bỏ khoảng trắng, số mũ khớp
// một kí tự bất kì hoặc không có (chữ OCR đọc x³ thành x°); phân thức sách in hai dòng nên chữ OCR không đọc lại được
const mauHam = (e) => new RegExp([...e.replace(/\s+/g, "").replace(/[−–]/g, "-")].map((c) => ("²³⁴".includes(c) ? ".?" : c.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&"))).join(""));
const hamDe = (q) => [q.q].concat(q.o || []).flatMap((s) => [...s.matchAll(/(?:y|[fTh]\([xt]\)) = ([^.,;:|]+?)(?=[.,;:|]| như| nhận| có| và| là| \(|$)/g)].map((m) => m[1].trim())).filter((e) => /\d/.test(e) && /[−+]/.test(e) && /[xt]/.test(e) && e.replace(/\s+/g, "").length >= 6);
if (SACH.length) {
  const doc_ = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "), nguon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([doc_(f)]) })), dan = DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(truong().concat(dan), nguon, 6).join("\n"));
  assert.deepEqual(tim(truong().concat(dan), nguon, 8), [], "chuỗi 8 từ trùng chữ của sách");
  const toan = SACH.filter((f) => /toan-12/.test(f)).map((f) => fs.readFileSync(f, "utf8").replace(/\s+/g, "").replace(/[—–−]/g, "-")).join("|"); assert.ok(mauHam("x³ − 3x² + 2").test(toan), "bộ dò phải thấy y = x³ − 3x² + 2 (Luyện tập 1, Bài 4)");
  assert.deepEqual(ALL.flatMap((q) => hamDe(q).filter((e) => mauHam(e).test(toan)).map((e) => ten.get(q) + ": " + e)), [], "hàm số trùng hàm của ví dụ, bài tập trong sách");
  assert.ok(ALL.flatMap(hamDe).length >= 12, "bộ dò phải đọc được các hàm số của hai đề");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
{
  const [hn, hcm] = DE, chep = (b, f) => { const c = Object.assign({}, b, { questions: b.questions.map((q) => Object.assign({}, q, { o: q.o && q.o.slice(), a: q.a && q.a.slice() })) }); f(c.questions, c); c.questions.forEach((q, i) => ten.set(q, "thử#" + (i + 1))); return c; };
  const thay = (o, k, a, c) => { assert.ok(o[k].includes(a), "tự thử: không có «" + a + "»"); o[k] = o[k].split(a).join(c); };
  const hong = (b, re, f) => assert.throws(() => tinhLai(chep(b, f)), re), hongK = (b, re, f) => assert.throws(() => soatKhung(chep(b, f)), re);
  // khung: điểm, thứ tự câu, chủ đề, số phút, đáp án quá 4 kí tự, lời dặn nói là đề thật
  hongK(hn, /phải là câu mc/, (q) => { q[4].pt = 0.5; }); hongK(hcm, /chủ đề theo đề thật/, (q) => { [q[3], q[4]] = [q[4], q[3]]; }); hongK(hn, /90 phút/, (q, c) => { c.minutes = 45; }); hongK(hcm, /không quá 4 kí tự/, (q) => { q[20].ans = 12345; }); hongK(hcm, /mức độ của 34 lệnh/, (q) => { q[2].lv = 1; }); hongK(hn, /lời dặn thiếu/, (q, c) => { thay(c, "note", "; không phải đề thật", ""); });
  assert.throws(() => soatChu(chep(hn, (q) => { q[20].x += " Lấy nguyên hàm hai vế."; })), /nguyên hàm/); assert.throws(() => soatChu(chep(hcm, (q) => { q[19].q += " Một chiếc drone bay qua."; })), /bối cảnh/); assert.throws(() => soatLuaChon(chep(hn, (q) => { q[1].o[0] = "đúng bằng 40 từ trong một phút"; })), /dài hơn hẳn/);
  // đáp án, số liệu của đề, ý đúng/sai, bước giải sai
  hong(hn, /đáp án tính được/, (q) => { q[8].o = [q[8].o[1], q[8].o[0], ...q[8].o.slice(2)]; }); hong(hn, /cần đúng một lựa chọn đúng, có 0/, (q) => thay(q[9], "q", "4 − 3x", "4 − 5x")); hong(hn, /ý d/, (q) => { q[12].a[3] = true; }); hong(hn, /ý a/, (q) => { thay(q[12].o, 0, "30 đợt", "50 đợt"); }); hong(hn, /ý c/, (q) => { q[15].a[2] = true; }); hong(hn, /đáp số/, (q) => { q[16].ans = 270; });
  hong(hn, /đáp số/, (q) => thay(q[17], "q", "(x² − 9)", "(x² + 9)")); hong(hn, /đáp số/, (q) => { q[19].ans = 18; }); hong(hn, /đáp số/, (q) => thay(q[20], "q", "dài 3,3 m", "dài 6 m")); hong(hn, /sai «335\/50 = 6,8»|sai «.*335\/50 = 6,8»/, (q) => thay(q[13], "x", "335/50 = 6,7", "335/50 = 6,8")); hong(hn, /sai «2 − 7 200\/x² = /, (q) => thay(q[12], "x", "2(x² − 3 600)/x²", "2(x² − 3 000)/x²"));
  hong(hcm, /ý b/, (q) => { q[15].a[1] = true; }); hong(hcm, /ý d/, (q) => { thay(q[12].o, 3, "< −2", "< −1"); }); hong(hcm, /ý c/, (q) => { thay(q[14].o, 2, "(7; 2; 8)", "(3; −2; 10)"); }); hong(hcm, /đáp số/, (q) => { q[16].ans = 28; }); hong(hcm, /đáp số/, (q) => thay(q[20], "q", "gấp 4 lần", "gấp 5 lần")); hong(hcm, /đáp số/, (q) => { q[21].ans = 6.8; }); hong(hcm, /sai «3x² \+ 12x \+ 9 = /, (q) => thay(q[12], "x", "3(x + 1)(x + 3)", "3(x + 1)(x + 2)"));
  // hình vẽ sai: bảng biến thiên, đồ thị, đầu mút, tần số, đỉnh, cạnh khuất, trục, lục giác
  const doi = (q, a, c) => thay(q, "svg", a, c), P = (q) => diem(q.svg, "tự thử"), px = (p) => `cx="${p[0]}" cy="${p[1]}"`;
  hong(hn, /giá trị tại x = 5/, (q) => doi(q[3], ">−9<", ">−8<")); hong(hcm, /hàng x không khớp/, (q) => doi(q[0], ">6<", ">5<")); hong(hn, /hn26#1: đồ thị/, (q) => { const m = /<polyline points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+) /.exec(q[0].svg); doi(q[0], `${m[3]},${m[4]} `, `${+m[3] + 6},${m[4]} `); });
  hong(hn, /cỡ mẫu/, (q) => doi(q[13], ">19<", ">18<")); hong(hcm, /cỡ mẫu/, (q) => doi(q[13], ">20<", ">19<")); hong(hn, /không khớp toạ độ/, (q) => { const p = P(q[4])["P′"]; doi(q[4], px(p), `cx="${p[0] + 4}" cy="${p[1]}"`); }); hong(hn, /cạnh khuất/, (q) => { q[14].svg = q[14].svg.replace(' stroke-dasharray="5 4"', ""); });
  hong(hcm, /đủ các cạnh/, (q) => { q[7].svg = q[7].svg.replace(/<line [^>]*stroke-width="2"\/>/, ""); }); hong(hn, /đúng 12 cạnh/, (q) => { q[20].svg = q[20].svg.replace(/<line [^>]*stroke-width="2"\/>/, ""); });
  // dò lộ, trùng đáp án: lời giải câu trước, đề bài câu khác, câu cùng chủ đề của kho
  const lo2 = (b, f) => { const c = chep(b, f), cu = new Set(doLo(chep(b, () => {}).questions)); return doLo(c.questions).filter((s) => !cu.has(s)); };
  assert.deepEqual(lo2(hn, (q) => { q[2].x += " Khoảng cách là 275 m."; }), ["thử#3 → thử#17: 275"]); assert.deepEqual(lo2(hcm, (q) => { q[20].q += " Biết khoảng tứ phân vị bằng 6,63."; }), ["thử#21 → thử#22: 6,63"]); assert.deepEqual(lo2(hn, (q) => { q[20].x += " Vậy n = 275."; }), []);
  { const c = chep(hn, (q) => { q[17].ans = 14; }); assert.equal(trungDapAn([{ q: c.questions[17], id: "thử" }]).length > 0, true, "bộ dò trùng đáp án phải thấy 14 (toan12-ck1-de2#4)"); }
  // bộ đọc đẳng thức: chữ, đơn vị, vế bị cắt không lẫn vào; đẳng thức sai bị bắt
  assert.deepEqual(dangThucSo("OC = √(3² + 4²) = √25 = 5 (m), 2k − 7 = 0, f(3) = −27a + d = −11 và 1 200 : 25 = 48.").map((h) => h.join(" ")), ["√(3² + 4²) = √25 = 5", "1 200 / 25 = 48"]); assert.ok(dungSo(["103/15", "≈", "6,87"]) && !dungSo(["103/15", "≈", "6,86"]) && dungSo(["6 · 6 · cos 60°", "=", "18"]) && !dungSo(["√(4² − 2²)", "=", "3√2"]));
  assert.ok(dangThucHam("f′(x) = 3x² − 6x = 3x(x − 2), dương").length === 1 && !dangThucHam("Phương trình y′ = 0 có hai nghiệm.").length && mauHam("x³ − 3x² + 4").test("y=x°-3x?+4"));
}
console.log(`${daDem.cau} câu của ${DE.length} đề đã tính lại đáp án (${ALL.filter((q) => q.type === "tf4").length * 4} ý đúng/sai); đọc lại ${daDem.hinh} hình, thử lại ${daDem.so} đẳng thức bằng số, ${daDem.ham} đẳng thức của hàm số trong lời giải.`);
console.log("MATH OK");
