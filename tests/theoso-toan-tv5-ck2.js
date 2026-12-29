// Kiểm tra bốn đề lớp 5 cuối năm soạn theo đề kiểm tra chung năm 2026 của Hà Nội, TP.HCM (data/banks/5-toan.js: toan5-ck2-hn2026, toan5-ck2-hcm2026;
// data/banks/5-tv.js: tv5-ck2-hn2026, tv5-ck2-hcm2026; Phiên N5-dc2-toan-tv). Khung (số câu, dạng câu, điểm, thời gian) lấy của đề cuối kì I, kiến thức là học kì II:
// docs/KE-HOACH-NOI-DUNG.md, mục 7, “Chung của các phiên đề theo đề chung của Sở”. Các bước soát dùng chung với tests/theoso-toan-tv5-ck1.js: tests/doc-lop5.js (danh mục,
// khung từng câu ở KHUNG, thang chấm, lời dặn, đề tài, dò lộ, so trùng, so sách); số, phép tính, số đo thời gian, hình: tests/doc-toan5.js; thơ: tests/doc-van.js.
// Riêng của kì này:
// - Toán: tính lại mọi đáp án bằng số hữu tỉ chính xác từ số liệu đọc ở đề bài, ở hình (hình hộp chữ nhật, biểu đồ hình quạt tròn, bảng, hình tròn): tỉ số phần trăm,
//   đổi đơn vị thể tích, thời gian, vận tốc, quãng đường, giờ đến nơi; thử lại mọi đẳng thức của lời giải, thang chấm, cả đẳng thức có giờ, phút, giây.
// - Tiếng Việt: chủ ngữ, vị ngữ của từng câu đem hỏi câu đơn hay câu ghép (CUM), cặp từ nối (CAP_NOI), cách liên kết hai câu, tên nước ngoài một bộ phận đọc lại bằng quy
//   tắc; chữ trích có trong bài; bài thơ năm chữ đúng thanh, vần.
// - Không lặp bối cảnh của đề thật (DE_TAI_THAT), của hai đề cuối kì I cùng nơi soạn (BOI_CANH), không câu Toán nào chung từ ba số liệu với đề cuối kì I; đề Hà Nội có nhiều
//   nhất một câu về bài cuối sách.
// Chạy: node tests/theoso-toan-tv5-ck2.js → in TOAN TV5 DC2 OK (DO_LO=1, DO_KHO=1, DO_SACH=1 in các dòng để xem tay).
"use strict";
const assert = require("assert");
const { kho, docLich } = require("./de-chung.js");
const D5 = require("./doc-toan5.js"), { F, add, sub, mul, div, cmp, eq, toNum, PI, fr, vn, ev, quyDoi, giay, evTG, vnTG, dangThucTG, dungTG, hop, quat, gan } = D5;
const { soChu, gon, tieng } = require("./doc-van.js");
const { dung, trich, soO, soRieng, DE_TAI_THAT, bai, dong, thoNamChu, choKi } = require("./doc-lop5.js");
const Quiz = require("./nap-de.js").napQuiz();
const BANKS = kho(), EVENTS = docLich();

/* ---------- khung ----------
   Như KHUNG của tests/theoso-toan-tv5-ck1.js: số câu, dạng, mức, điểm của đề thật cuối kì I năm 2026; chủ đề đổi sang học kì II theo lời giao việc của Phiên N5-dc2-toan-tv. */
const P1 = "Phần I. Trắc nghiệm", DH = "Đọc hiểu", KT = "Kiến thức tiếng Việt", VI = "Viết";
const TS = "Tỉ số, tỉ số phần trăm", MK = "Mét khối", VT = "Vận tốc", BD = "Biểu đồ hình quạt tròn", TR = "Hình tròn", PT = "Tìm giá trị phần trăm của một số", DVT = "Các đơn vị đo thời gian", XQ = "Diện tích xung quanh, toàn phần của hình hộp chữ nhật",
  CT = "Cộng, trừ số đo thời gian", NC = "Nhân, chia số đo thời gian với một số", CH = "Chia số thập phân", QD = "Quãng đường, thời gian của một chuyển động đều", TT = "Thể tích của hình hộp chữ nhật", SK = "Tỉ số của số lần lặp lại một sự kiện";
const DN = "Từ đồng nghĩa", CG = "Câu ghép", CN = "Cách nối các vế câu ghép", VH = "Viết hoa danh từ chung", NN = "Viết tên người, tên địa lí nước ngoài", LK = "Liên kết câu trong đoạn văn";
const B1 = "Bài 1. Bốn phép tính", B2 = "Bài 2. Xe thư viện lưu động", B4 = "Bài 4. Một ngày ở đảo", XE = "ck2-hn26-xe", HE = "ck2-hn26-he", MU = "ck2-hcm26-muoi";
const DAN_TV = ["đọc hiểu và kiến thức tiếng Việt 5 điểm, viết 5 điểm", "không có đọc thành tiếng, nói và nghe", "cùng bố mẹ chấm từng ý theo thang"], DAN_TOAN = ["cùng bố mẹ chấm từng ý theo thang", "làm cách khác mà đúng vẫn được đủ điểm"];
const KHUNG = {
  "toan5-ck2-hn2026": { noi: "Hà Nội", ma: "toán ck2-hn26", mon: "Toán", phut: 40, dan: ["Phần I trắc nghiệm 4 điểm", "bốn bài 6 điểm", ...DAN_TOAN],
    cau: [["1", P1, "mc", TS, 1, 0.5], ["2", P1, "mc", MK, 1, 0.5], ["3", P1, "mc", VT, 1, 0.5], ["4", P1, "mc", BD, 2, 0.5], ["5", P1, "mc", TR, 1, 0.5], ["6", P1, "mc", PT, 2, 0.5], ["7", P1, "tf", DVT, 2, 0.25], ["7", P1, "tf", DVT, 2, 0.25],
      ["8", P1, "num", XQ, 3, 0.5], ["Bài 1", B1, "num", CT, 1, 0.5], ["Bài 1", B1, "num", CT, 1, 0.5], ["Bài 1", B1, "num", NC, 2, 0.5], ["Bài 1", B1, "num", CH, 2, 0.5], ["Bài 2", B2, "essay", QD, 2, 1, XE], ["Bài 2", B2, "essay", QD, 3, 1, XE],
      ["Bài 3", "Bài 3. Con đường bê tông", "essay", TT, 2, 1], ["Bài 4", "Bài 4. Tính giá trị biểu thức", "num", NC, 3, 1]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 0.5, 6: 0.5, 7: 0.5, 8: 0.5, "Bài 1": 2, "Bài 2": 2, "Bài 3": 1, "Bài 4": 1 } },
  "toan5-ck2-hcm2026": { noi: "TP.HCM", ma: "toán ck2-hcm26", mon: "Toán", phut: 35, dan: ["Phần I trắc nghiệm 3 điểm", "năm bài 7 điểm", "không dùng máy tính cầm tay", ...DAN_TOAN],
    cau: [["1", P1, "mc", TS, 1, 0.5], ["2", P1, "mc", SK, 1, 0.5], ["3", P1, "mc", DVT, 1, 0.5], ["4", P1, "mc", MK, 2, 0.5], ["5", P1, "tf", XQ, 1, 0.5], ["5", P1, "tf", VT, 1, 0.5], ["6", "Bài 1. Chia số đo thời gian", "num", NC, 2, 1],
      ["7", "Bài 2. Thể tích khối gỗ", "num", TT, 1, 1], ["8", "Bài 3. Viết và tính biểu thức", "essay", PT, 2, 2], ["9", B4, "essay", VT, 2, 1], ["9", B4, "essay", QD, 3, 1], ["10", "Bài 5. So sánh hai biểu đồ", "essay", BD, 3, 1]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 1, 6: 1, 7: 1, 8: 2, 9: 2, 10: 1 } },
  "tv5-ck2-hn2026": { noi: "Hà Nội", ma: "tv ck2-hn26", mon: "Tiếng Việt", phut: 60, dan: DAN_TV,
    cau: [["1", DH, "mc", DH, 1, 0.25, HE], ["2", DH, "mc", DH, 2, 0.25, HE], ["3", DH, "mc", DH, 1, 0.25, HE], ["4", DH, "tf", DH, 1, 0.25, HE], ["4", DH, "tf", DH, 2, 0.25, HE], ["4", DH, "tf", DH, 1, 0.25, HE], ["5", DH, "essay", DH, 3, 1, HE],
      ["6", KT, "mc", CG, 1, 0.25], ["7", KT, "match", CN, 2, 1], ["8", KT, "mc", VH, 1, 0.25], ["9", KT, "tf", LK, 1, 0.25], ["9", KT, "tf", LK, 1, 0.25], ["10", KT, "essay", DN, 3, 0.5], [VI, VI, "essay", VI, 3, 5]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 1, 5: 1.5, 6: 0.5, 7: 1, 8: 0.5, 9: 0.5, 10: 0.5 }, khoi: [0.5, 0.5, 2, 0.5, 0.5, 0.5, 0.5] },
  "tv5-ck2-hcm2026": { noi: "TP.HCM", ma: "tv ck2-hcm26", mon: "Tiếng Việt", phut: 70, dan: DAN_TV,
    cau: [["1", DH, "mc", DH, 1, 0.25, MU], ["2", DH, "match", DH, 1, 0.5, MU], ["3", DH, "fill", DH, 1, 0.25, MU], ["4", DH, "mc", DH, 1, 0.25, MU], ["5", DH, "essay", DH, 2, 0.5, MU], ["6", DH, "essay", DH, 3, 0.75, MU], ["7", DH, "essay", DH, 3, 0.5, MU],
      ["8", KT, "mc", NN, 1, 0.25], ["9", KT, "fill", CG, 1, 0.25], ["9", KT, "fill", CG, 1, 0.25], ["10", KT, "essay", CN, 2, 0.75], ["11", KT, "essay", LK, 3, 0.5], [VI, VI, "essay", VI, 3, 5]],
    that: { 1: 0.5, 2: 0.5, 3: 0.5, 4: 0.5, 5: 1, 6: 1, 7: 1, 8: 0.5, 9: 0.5, 10: 1, 11: 1 }, khoi: [1, 1.5, 1.5, 0.75, 0.25] }
};
const { DE, ALL, TOAN, TV, HINH, ten, chep, soatKhung: khung, soatDeTai, lay, la, mot, mc, hinh, dapSo, co, coCau, docTV, tinhLai: tinhLaiKi, conThieu, dapAn, doLo: doLoKi, soTrung, tuThu } = choKi({ Quiz, BANKS, EVENTS, KHUNG, ki: "ck2", suKien: "ck2-l5", tenKi: "Cuối năm", nam: 2026,
  dan: ["Đề soạn mới cho học kì II, có số câu, dạng câu", "Cuối học kì II Sở có thể ra đề khác"] });
// đề Hà Nội: nhiều nhất một câu về bài cuối sách (Toán 5 tập hai: tỉ số của số lần lặp lại một sự kiện; Tiếng Việt: hai bài viết hoa), đề viết không hỏi “phản đối”
const CUOI_SACH = { "Toán": [SK], "Tiếng Việt": [VH, NN] };
const cuoiSach = (b) => { if (KHUNG[b.id].noi !== "Hà Nội") return; dung(b.questions.filter((q) => CUOI_SACH[b.subject].includes(q.topic)).length <= 1, b.id, "đề Hà Nội có nhiều nhất một câu về bài cuối sách"); dung(!/phản đối/i.test(b.questions[b.questions.length - 1].q), b.id, "đề viết Hà Nội không hỏi phản đối"); };
const soatKhung = (b) => { khung(b); cuoiSach(b); };
DE.forEach(soatKhung);
// bối cảnh, đề tài của hai đề cuối kì I (mẫu nào cũng phải khớp đề đó, để mẫu không bị ghi sai)
const BOI_CANH = {
  "Toán": [/mặt mái|viên ngói/i, /chiếc quạt|ruy băng/i, /hạc giấy/i, /cây cầu treo|dây nhảy/i, /may rèm|bộ rèm/i, /đất sạch|vườn xanh/i, /tiệm bánh|bánh tròn/i, /chú chó/i, /vườn ươm/i, /từ nhà đến trường/i, /thẻ dưới đây/i],
  "Tiếng Việt": [/thuyền thúng|chiếc thúng/i, /bác Tư|xóm Cồn|Khánh/, /xe buýt|bác tài/i, /lao công|thợ điện/i, /phố lên đèn/i, /đêm trăng/i, /cuốn sách|câu chuyện/i]
};
const CU1 = BANKS.filter((b) => /^(toan|tv)5-ck1-(hn|hcm)2026$/.test(b.id)), chuDe = (b) => Object.values(b.passages || {}).flatMap((p) => [p.title, p.text]).concat(b.questions.flatMap((q) => [q.q].concat(q.o || [], q.l || [], q.r || [])));
assert.equal(CU1.length, 4, "bốn đề cuối kì I theo đề của Sở"); Object.entries(BOI_CANH).forEach(([m, ds]) => ds.forEach((re) => assert.ok(CU1.some((b) => b.subject === m && chuDe(b).some((s) => re.test(s))), `mẫu ${re} không có ở đề cuối kì I`)));
const deTai = (b) => { soatDeTai(b, DE_TAI_THAT[b.subject][KHUNG[b.id].noi]); soatDeTai(b, BOI_CANH[b.subject]); };
DE.forEach(deTai);
// đã xem: 14 giờ 15 phút, 54 phút chỉ trùng vài số đo của bài mặt mái hình thang
const SO_XEM_CK1 = ["toán ck2-hcm26#11 ~ toan5-ck1-hn2026#15: 14; 15; 54"];
const soCu = CU1.filter((b) => b.subject === "Toán").flatMap((b) => b.questions.map((q, i) => [b.id + "#" + (i + 1), soRieng(q)]));
assert.deepEqual(TOAN.flatMap((b) => b.questions).flatMap((q) => { const s = soRieng(q); return soCu.map(([o, c]) => [o, s.filter((x) => c.includes(x))]).filter(([, c]) => c.length >= 3).map(([o, c]) => `${ten.get(q)} ~ ${o}: ${c.join("; ")}`); }), SO_XEM_CK1, "câu có từ ba số liệu chung với một câu của đề cuối kì I, khác danh sách đã xem");

/* ---------- Toán: tính lại đáp án ----------
   Mỗi hàm nhận đề, đọc số liệu bằng biểu thức chính quy trên đề bài hay từ hình. la(q, v): đáp án của câu trả lời bằng số; mot(q, f): đúng một lựa chọn thoả f, là o[0]. */
const GIO = F(3600), PHUT = F(60), gio = (g) => div(g, GIO), phut = (g) => div(g, PHUT), tron = (a, o) => { assert.equal(a.d, 1, o + " là số tự nhiên"); return a.n; };
const loi = (q, ds) => ds.forEach((s) => dung(q.x.includes(s), ten.get(q), `lời giải thiếu “${s}”`)), donVi = (q, u) => dung(q.o.every((o) => o.endsWith(" " + u)), ten.get(q), "mọi lựa chọn theo " + u);
// phép tính với số đo thời gian, đáp án ghi theo một đơn vị; lời giải có cả kết quả viết theo giờ, phút, giây → biểu thức
const tinhTG = (q, re) => { const [u, bt] = lay(q, re), g = evTG(bt); la(q, u === "giờ" ? gio(g) : phut(g)); assert.equal(q.unit, u, ten.get(q) + ": đơn vị"); loi(q, [vnTG(g, u)]); return bt; };
const soHop = (h) => { const day = mul(h.dai, h.rong), xq = mul(mul(add(h.dai, h.rong), F(2)), h.cao); return { xq, tp: add(xq, mul(day, F(2))), v: mul(day, h.cao) }; };
const RIENG = {
  "toan5-ck2-hn2026": (b) => {
    const Q = b.questions, xe = b.passages[XE].text;
    { const v = fr(lay(Q[0], /bằng số thập phân ([\d,]+)\?$/)[0]); mot(Q[0], (o) => /%$/.test(o) && eq(ev(o), v)); }
    mc(Q[1], quyDoi(fr(lay(Q[1], /có thể tích ([\d,]+) m³\./)[0]), "m³", "dm³")); donVi(Q[1], "dm³");
    { const [s, t] = lay(Q[2], /đi lên (\d+) m trong (\d+) giây\. Vận tốc của thang máy là:$/), v = div(fr(s), fr(t)), nguoc = div(fr(t), fr(s)); mot(Q[2], (o) => { assert.match(o, / (m\/s|km\/h)$/); return eq(/km/.test(o) ? div(mul(soO(o), F(1000)), GIO) : soO(o), v); }); loi(Q[2], [`Ra ${vn(nguoc)} là do chia ngược ${t} : ${s}.`]); }
    { const [B] = quat(hinh(Q[3])), n = B.phan.filter((p) => cmp(p.p, F(100, 4)) > 0).map((p) => p.ten.toLowerCase()); lay(Q[3], /gồm bốn nhóm .*bao nhiêu nhóm chiếm hơn một phần tư số khách/); assert.equal(B.phan.length, 4); mot(Q[3], (o) => +o.split(" ")[0] === n.length); dung(Q[3].x.endsWith(`Vậy có ${n.length} nhóm: ${n.join(" và ")}.`), ten.get(Q[3]), "lời giải kể đủ " + n.join(", ")); }
    { const s = hinh(Q[4]), T = D5.hinhTron(s).sort((x, y) => y.r - x.r), [l] = D5.doan(s), c = D5.chu(s), so = c.find((t) => / cm$/.test(t.t)), r = fr(so.t.replace(" cm", "")); lay(Q[4], /cho ta chu vi của hình tròn \(tính bằng xăng-ti-mét\)\?$/);
      dung(T.length === 2 && T[1].r < 5 && D5.trung(T[0].c, T[1].c) && D5.doan(s).length === 1 && D5.trung(l.a, T[0].c) && gan(D5.dai(l.a, l.b), T[0].r) && c.length === 2 && c.some((t) => t.t === "O" && D5.dai(D5.tam(t), T[0].c) < 24), ten.get(Q[4]), "số đo ghi ở bán kính, vẽ từ tâm O");
      const cv = mul(mul(PI, r), F(2)), dt = mul(mul(PI, r), r); mot(Q[4], (o) => eq(ev(o), cv)); dung(Q[4].o.some((o) => eq(ev(o), dt) && Q[4].x.includes(`Phép tính ${o} cho ta diện tích`)), ten.get(Q[4]), "lời giải chỉ đúng phép tính diện tích"); loi(Q[4], [`bán kính, dài ${so.t}`]); }
    { const [s, p] = lay(Q[5], /sơn lại (\d+) m lan can cầu\. Ngày đầu, họ sơn được (\d+)% chiều dài đó\. .*còn phải sơn bao nhiêu mét/), v = div(mul(fr(s), F(100 - p)), F(100)); mc(Q[5], v); donVi(Q[5], "m"); loi(Q[5], [`Số ${vn(sub(fr(s), v))} m là phần đã sơn`]); }
    [6, 7].forEach((i) => { const [l, r] = lay(Q[i], /^Đúng hay sai\? (.+) = (.+)$/); assert.equal(dungTG([l, "=", r]), Q[i].a, ten.get(Q[i]) + ": đáp án"); dung(dangThucTG(Q[i].x).some((c) => c[0] === l && c.length === 3), ten.get(Q[i]), "lời giải đổi đúng " + l); });
    { const h = hop(hinh(Q[8])), { xq, tp } = soHop(h), n = fr(lay(Q[8], /dùng (\d+) chiếc bục gỗ giống hệt nhau, .*dán kín bốn mặt xung quanh của từng bục, còn mặt trên và mặt dưới để trống\. .*của cả \1 bục/)[0]); la(Q[8], mul(xq, n)); assert.equal(Q[8].unit, h.u + "²"); dung(Q[8].x.endsWith(`Ra ${vn(mul(tp, n))} là do tính cả mặt trên và mặt dưới.`), ten.get(Q[8]), "lời giải chỉ đúng lỗi tính cả hai mặt"); }
    const bt = [9, 10, 11].map((i) => tinhTG(Q[i], /^[a-d]\) Đặt tính rồi tính, ghi kết quả theo đơn vị (giờ|phút):\n(.+)$/)).concat(lay(Q[12], /^d\) Đặt tính rồi tính: (.+)$/)); la(Q[12], ev(bt[3]));
    assert.deepEqual(bt.map((s) => /[+−×:]/.exec(s)[0]), ["+", "−", "×", ":"], "Bài 1: đủ bốn phép tính"); assert.deepEqual([9, 10, 11, 12].map((i) => Q[i].q.slice(0, 3)), ["a) ", "b) ", "c) ", "d) "]);
    const [d1, d2, v1] = lay(Q[13], /rời trụ sở lúc (\d+ giờ \d+ phút) và đến .+ lúc (\d+ giờ \d+ phút)\. .*vận tốc (\d+) km\/h, không dừng/, xe), t1 = sub(giay(d2), giay(d1)), s = mul(fr(v1), gio(t1)), p1 = vnTG(t1, "phút"); lay(Q[13], /độ dài quãng đường từ trụ sở đến trường\.$/);
    co(Q[13], 0, [`${d2} − ${d1} = ${p1}`]); co(Q[13], 1, [`${p1} = ${vn(gio(t1))} giờ`, `${vn(phut(t1))}/60 giờ`]); co(Q[13], 2, [`${v1} × ${vn(gio(t1))} = ${vn(s)} (km)`]); co(Q[13], 3, [`đáp số ${vn(s)} km`]); dapSo(Q[13], vn(s) + " km.");
    const [d3, v2] = lay(Q[14], /rời trường lúc (\d+ giờ \d+ phút), quay về theo đường cũ với vận tốc (\d+) km\/h\. .*lúc mấy giờ\?$/), g2 = div(s, fr(v2)), p2 = vnTG(mul(g2, GIO), "phút"), den = vnTG(add(giay(d3), mul(g2, GIO)), "giờ");
    co(Q[14], 0, [`${vn(s)} : ${v2} = ${vn(g2)} (giờ)`, `${vn(s)} × 60 : ${v2} = ${p2.replace(" ", " (")})`]); co(Q[14], 1, [`${vn(g2)} giờ = ${p2}`]); co(Q[14], 2, [`${d3} + ${p2} = ${den}`]); co(Q[14], 3, ["đáp số " + den]); dapSo(Q[14], den + "."); loi(Q[14], [`quãng đường về cũng dài ${vn(s)} km`]);
    { const [d, r, day, xeB] = lay(Q[15], /dài (\d+) m, rộng ([\d,]+) m\. Lớp bê tông dày (\d+) cm, có dạng một hình hộp chữ nhật\. Mỗi chuyến xe chở được (\d+) m³ bê tông\./), c = quyDoi(fr(day), "cm", "m"), v = mul(mul(fr(d), fr(r)), c), n = tron(div(v, fr(xeB)), "số chuyến xe");
      co(Q[15], 0, [`${day} cm = ${vn(c)} m`]); co(Q[15], 1, [`${d} × ${r} × ${vn(c)} = ${vn(v)} (m³)`, `${vn(quyDoi(v, "m³", "dm³"))} dm³`]); co(Q[15], 2, [`${vn(v)} : ${xeB} = ${n} (chuyến)`]); co(Q[15], 3, [`đáp số ${n} chuyến xe`]); dapSo(Q[15], n + " chuyến xe."); }
    { const p = tinhTG(Q[16], /^Tính bằng cách thuận tiện, ghi kết quả theo đơn vị (giờ):\n(.+)$/).split(" + ").map((x) => x.split(" × ")), so = p.map(([x]) => vn(gio(evTG(x)))); assert.ok(p.length === 3 && new Set(so).size === 1 && new Set(p.map((x) => x[0])).size === 3, "ba phần cùng một số đo, viết ba cách"); loi(Q[16], [`${so[0]} giờ × (${p.map((x) => x[1] || "1").join(" + ")})`]); }
  },
  "toan5-ck2-hcm2026": (b) => {
    const Q = b.questions;
    { const v = fr(lay(Q[0], /^Phân số (\d+\/\d+) viết thành tỉ số phần trăm là:$/)[0]); mot(Q[0], (o) => /%$/.test(o) && eq(ev(o), v)); }
    { const C = D5.bang(hinh(Q[1])).map(([t, s]) => [t, +s]), n = +lay(Q[1], /^Hà và Tú chơi oẳn tù tì (\d+) ván, .*Tỉ số của số ván hoà so với tổng số ván đã chơi là:$/)[0], [, h] = C.find(([t]) => t === "Hoà nhau"); assert.equal(C.reduce((x, [, y]) => x + y, 0), n, ten.get(Q[1]) + ": bảng cộng lại đủ số ván"); mot(Q[1], (o) => eq(fr(o), F(h, n))); loi(Q[1], [`có ${h} ván hoà`, `${h}/${n - h} so số ván hoà với số ván có người thắng`]); }
    { const nam = +lay(Q[2], /dựng xong năm (\d{4})\. Năm đó thuộc thế kỉ nào\?$/)[0], k = Math.ceil(nam / 100); mot(Q[2], (o) => o === "Thế kỉ " + ["XVII", "XVIII", "XIX", "XX"][k - 17]); loi(Q[2], [`từ năm ${100 * k - 99} đến năm ${100 * k}`]); }
    { const [v, l] = lay(Q[3], /chở ([\d,]+) m³ nước .* bao nhiêu can loại (\d+) l\? \(1 dm³ = 1 l\)$/), n = div(quyDoi(fr(v), "m³", "l"), fr(l)); tron(n, "số can"); mc(Q[3], n); donVi(Q[3], "can"); }
    { const h = hop(hinh(Q[4])), [t] = lay(Q[4], /Phép tính (.+) cho biết diện tích xung quanh \(tính bằng cm²\) của hình hộp chữ nhật trong hình vẽ\.$/); assert.equal(h.u, "cm"); assert.equal(eq(ev(t), soHop(h).xq), Q[4].a, ten.get(Q[4]) + ": đáp án"); assert.equal(t, `(${vn(h.dai)} + ${vn(h.rong)}) × 2 × ${vn(h.cao)}`, "phép tính theo quy tắc của sách"); }
    { const [s, t, v] = lay(Q[5], /đi bộ (\d+) m hết (\d+) giây, vậy vận tốc đi bộ của bạn ấy là ([\d,]+) m\/s\.$/); assert.equal(eq(div(fr(s), fr(t)), fr(v)), Q[5].a, ten.get(Q[5]) + ": đáp án"); dung(eq(div(fr(t), fr(s)), fr(v)), ten.get(Q[5]), "số sai là chia ngược"); loi(Q[5], [`vận tốc ${vn(div(fr(s), fr(t)))} m/s`, `Số ${v} là do chia ngược ${t} : ${s}.`]); }
    tinhTG(Q[6], /^Đặt tính rồi tính, ghi kết quả theo đơn vị (phút):\n(\d+ phút \d+ giây : \d)$/);
    { const h = hop(hinh(Q[7])); lay(Q[7], /Tính thể tích của khối gỗ theo đề-xi-mét khối/); la(Q[7], soHop(h).v); assert.equal(Q[7].unit, h.u + "³"); }
    { const [kg, a, c] = lay(Q[8], /gom được (\d+) kg rác tái chế, trong đó giấy vụn chiếm (\d+)%, chai nhựa chiếm (\d+)%, còn lại là vỏ lon\./).map(Number), p = 100 - a - c, v = vn(F(kg * p, 100)); lay(Q[8], new RegExp(`\\n${kg} × \\(100 − … − …\\) : 100\\n.*bao nhiêu ki-lô-gam vỏ lon\\?$`));
      co(Q[8], 0, [`${kg} × (100 − ${a} − ${c}) : 100`, `viết ${c} trước, ${a} sau cũng đúng`]); co(Q[8], 1, [`100 − ${a} − ${c} = ${p}`, `chiếm ${p}%`, `ra đúng ${v}`]); co(Q[8], 2, [`${kg} × ${p} : 100 = ${v}`]); co(Q[8], 3, [`${v} kg vỏ lon`]); dapSo(Q[8], v + " kg vỏ lon."); }
    { const [s, t] = lay(Q[9], /Ca nô đi (\d+) km hết (\d+ giờ \d+ phút)\. .*theo đơn vị km\/h\.$/), g = gio(giay(t)), v = div(fr(s), g); co(Q[9], 0, [`${t} = ${vn(g)} giờ`, vnTG(giay(t), "phút")]); co(Q[9], 1, [`${s} : ${vn(g)} = ${vn(v)} (km/h)`]); dapSo(Q[9], vn(v) + " km/h."); }
    { const LAN = { hai: 2, ba: 3 }, [s, di, v, n, d, hen] = lay(Q[10], /dài ([\d,]+) km\. .* lúc (\d+ giờ \d+ phút) với vận tốc (\d+) km\/h, .* (hai|ba) lần, mỗi lần (\d+) phút\. .* lúc (\d+ giờ \d+ phút)\. .*có đến kịp giờ hẹn không\? Vì sao\?$/), g = div(fr(s), fr(v)), dap = tron(phut(mul(g, GIO)), "số phút đạp xe"), ca = dap + LAN[n] * d, toi = (p) => add(giay(di), F(60 * p)), con = vn(phut(sub(giay(hen), giay(di)))), den = vnTG(toi(ca), "giờ");
      dung(cmp(toi(ca), giay(hen)) > 0 && cmp(toi(dap + (LAN[n] - 1) * d), giay(hen)) < 0, ten.get(Q[10]), "đến muộn giờ hẹn; quên một lần dừng thì ra đến kịp");
      co(Q[10], 0, [`${s} : ${v} = ${vn(g)} (giờ)`]); co(Q[10], 1, [`${vn(g)} giờ = ${dap} phút`, `${dap} + ${d} × ${LAN[n]} = ${ca} (phút)`]); co(Q[10], 2, [`${di} + ${ca} phút = ${den}`, `đến ${hen} chỉ có ${con} phút`]); co(Q[10], 3, ["không kịp", `${den} muộn hơn giờ hẹn`, `cần ${ca} phút mà chỉ có ${con} phút`]);
      dung(Q[10].x.endsWith(`${den} muộn hơn ${hen}, vậy hai bố con không đến kịp, muộn ${ca - con} phút.`), ten.get(Q[10]), "kết luận"); }
    { const s = hinh(Q[11]), H = quat(s), n = lay(Q[11], /Trường Hoa Sen có (\d+) bạn đăng kí, Trường Kim Đồng có (\d+) bạn đăng kí\./).map(Number), p = H.map((h) => h.phan.find((x) => x.ten === "Vẽ").p), so = p.map((x, i) => tron(div(mul(x, F(n[i])), F(100)), "số bạn"));
      dung(H.length === 2 && ["Hoa Sen", "Kim Đồng"].every((t, i) => D5.chu(s).some((x) => x.t === t && gan(x.at[0], H[i].c[0]))) && Q[11].q.includes(`ba câu lạc bộ: ${H[0].phan.map((x) => x.ten).join(", ")};`) && H.every((h, i) => h.phan.every((x) => Number.isInteger((toNum(x.p) * n[i]) / 100))), ten.get(Q[11]), "tên hai trường, ba câu lạc bộ, số bạn là số tự nhiên");
      lay(Q[11], new RegExp(`“Trường Hoa Sen có nhiều bạn chọn câu lạc bộ Vẽ hơn Trường Kim Đồng, vì ${vn(p[0])}% lớn hơn ${vn(p[1])}%\\.” Bạn có đồng ý với Khang không\\? Vì sao\\?$`)); dung(cmp(p[0], p[1]) > 0 && so[0] < so[1], ten.get(Q[11]), "phần trăm lớn hơn mà số bạn ít hơn");
      co(Q[11], 0, so.map((x, i) => `${n[i]} × ${vn(p[i])} : 100 = ${x} (bạn)`)); co(Q[11], 1, ["không đồng ý với Khang", so.join(" < ")]); loi(Q[11], [`Vì ${so.join(" < ")} nên Trường Kim Đồng có nhiều bạn chọn câu lạc bộ Vẽ hơn.`]); }
  }
};

/* ---------- Tiếng Việt ----------
   CU: chỗ dựa trong bài của từng câu đọc hiểu; KHAC_BAI: chữ của lựa chọn sai không có trong bài; CUM: các cụm chủ ngữ – vị ngữ của từng câu đem hỏi, trạng ngữ ghi trong
   ngoặc vuông. */
const CU = {
  "tv5-ck2-hn2026": ["Chiều thứ Sáu nào, hành lang khoa Nhi", "mang tiếng cười trở lại nơi mình từng khóc", "thổi chiếc găng tay cao su thành chú gà trống", "Em trùm chăn kín đầu vì sợ tiêm", "giả vờ trượt chân", "nắm lấy tay con rối", "Cháu giúp các em quên đau một lúc thôi"],
  "tv5-ck2-hcm2026": ["Nước mặn theo mương nhỏ", "Gió reo trên cánh đồng", "Cả xóm chạy ùa ra", "Nước vơi, hoa muối nở", "Như che chính mái nhà", "Có bao ngày nắng sương", "Mồ hôi thấm lối về"]
};
const KHAC_BAI = { "tv5-ck2-hn2026": [["Chủ nhật", "thứ Bảy", "thứ Hai"], ["bác sĩ", "cháu họ", "trả tiền công"], ["màu xanh", "của bệnh nhân"]], "tv5-ck2-hcm2026": [["dòng sông", "mưa rào"], [], [], ["bất ngờ", "vừa mới chảy", "gió lạnh"]] };
const CUM = {
  "Chiếc mũ rơi xuống, mấy quả bóng bay nhỏ xíu vụt ra.": ["Chiếc mũ / rơi xuống", "mấy quả bóng bay nhỏ xíu / vụt ra"], "Na phì cười, chìa bàn tay bé xíu ra nắm lấy tay con rối.": ["Na / phì cười, chìa bàn tay bé xíu ra nắm lấy tay con rối"],
  "Chú rón rén đi ngang qua rồi giả vờ trượt chân.": ["Chú / rón rén đi ngang qua rồi giả vờ trượt chân"], "Bên kia giường, chị y tá nhẹ nhàng làm việc của mình.": ["[Bên kia giường]", "chị y tá / nhẹ nhàng làm việc của mình"],
  "Nắng to, muối kết hạt rất nhanh.": ["Nắng / to", "muối / kết hạt rất nhanh"], "Đang trưa, mây đen kéo tới, bầu trời tối sầm.": ["[Đang trưa]", "mây đen / kéo tới", "bầu trời / tối sầm"]
};
const CAP_NOI = [["tuy", "nhưng"], ["vì", "nên"], ["nếu", "thì"], ["vừa", "đã"]], DONG_NGHIA = ["tươi tắn", "tươi rói", "rạng ngời", "tươi vui", "hớn hở"], thuong = (s) => s.toLowerCase(), coTu = (s, w) => gon(s).includes(" " + w + " ");
const cum = (q, s) => { const c = CUM[s]; assert.ok(c && c.join(", ").replace(/ \/ /g, " ").replace(/[[\]]/g, "") + "." === s, `${ten.get(q)}: chưa tách chủ ngữ, vị ngữ của “${s}”`); return c.filter((v) => v[0] !== "["); };
const viDu = (q) => q.x.split("\n").filter((l) => l.startsWith("– ")).map((l) => l.slice(2)); // các ví dụ gạch đầu dòng ở lời giải
// cách liên kết hai câu đứng liền nhau: câu sau mở đầu bằng từ ngữ nối, bằng đại từ thay cho từ ngữ của câu trước, hay lặp lại từ ngữ của câu trước
const TU_NOI = ["nhưng", "vì vậy", "vì thế", "tuy nhiên", "ngoài ra", "sau đó", "thế là", "bên cạnh đó", "rồi"], TU_THAY = ["em", "chú", "anh", "họ", "nó", "ở đó", "nơi đó"];
const lienKet = (a, z) => (TU_NOI.some((w) => gon(z).startsWith(` ${w} `)) ? "từ ngữ nối" : TU_THAY.some((w) => gon(z).startsWith(` ${w} `) && !coTu(a, w)) ? "từ ngữ thay thế" : coTu(a, thuong(tieng(z).slice(0, 2).join(" "))) ? "cách lặp từ ngữ" : "không rõ"), haiCau = (s) => { const c = s.split(/(?<=[.!?])\s+/); assert.equal(c.length, 2, "hai câu: " + s); return c; };
RIENG["tv5-ck2-hn2026"] = (b) => {
  const Q = b.questions, t = bai(b), n = soChu(t), caCau = t.split(/\n|(?<=[.!?])\s+/); docTV(b, CU[b.id], KHAC_BAI[b.id]); dung(n >= 250 && n <= 350, b.id, `bài đọc ${n} chữ, cần 250–350 như văn bản của Sở`);
  assert.deepEqual([3, 4, 5].map((i) => Q[i].a), [true, false, true], "ba ý đúng/sai"); mot(Q[1], (o) => /tiếng cười từng giúp anh/.test(o)); mot(Q[2], (o) => coTu(t, `thổi ${thuong(o)} thành chú gà trống`)); dung(/dẫn ra hai chi tiết/.test(Q[6].q) && /hai chi tiết/.test(Q[6].rubric[1].c), ten.get(Q[6]), "hai chi tiết");
  Q[7].o.forEach((o) => dung(caCau.includes(o), ten.get(Q[7]), `“${o}” là một câu trọn vẹn của bài`)); mot(Q[7], (o) => cum(Q[7], o).length > 1); loi(Q[7], [thuong(cum(Q[7], Q[7].o[0]).join("; "))].concat(Q[7].o.slice(1).flatMap((o) => CUM[o].filter((v) => v[0] === "[").map((v) => "trạng ngữ (" + thuong(v.slice(1, -1)) + ")"))));
  Q[8].l.forEach((l, i) => { const c = CAP_NOI.filter(([a]) => coTu(l, a)); assert.equal(c.length, 1, `${ten.get(Q[8])}: một từ nối ở “${l}”`); assert.deepEqual(Q[8].r.filter((r) => coTu(r, c[0][1])), [Q[8].r[i]], `${ten.get(Q[8])}: vế đi với “${l}”`); loi(Q[8], [`“${c[0][0]}” đi với “${c[0][1]}”`]); });
  { const [c, w] = trich(Q[9].q); dung(/^\p{Lu}\p{Ll}+ \p{Ll}+$/u.test(w) && c.split(w).length === 2 && !c.startsWith(w), ten.get(Q[9]), "danh từ chung viết hoa ở giữa câu"); mot(Q[9], (o) => /biết ơn, tôn kính/.test(o)); }
  [10, 11].forEach((i) => { const [c, k] = lay(Q[i], /^Đúng hay sai\? Hai câu “(.+)” liên kết với nhau bằng (từ ngữ thay thế|từ ngữ nối|cách lặp từ ngữ)\.$/); coCau(b, c, ten.get(Q[i])); assert.equal(lienKet(...haiCau(c)) === k, Q[i].a, ten.get(Q[i]) + ": cách liên kết"); });
  { const [, cumTu, w] = trich(Q[12].q); coCau(b, cumTu, ten.get(Q[12])); dung(cumTu.endsWith(w), ten.get(Q[12]), "từ được hỏi"); const ds = /\(([^()]+)…\)$/.exec(Q[12].rubric[0].c)[1].split(", "), vd = viDu(Q[12]); dung(ds.every((x) => DONG_NGHIA.includes(x)) && Q[12].x.startsWith(`Từ đồng nghĩa: ${ds.join(", ")}…`) && vd.length === 3 && vd.every((s) => ds.some((x) => coTu(s, x)) && !coTu(s, w)), ten.get(Q[12]), "ví dụ dùng từ đồng nghĩa với “" + w + "”"); }
  dung(/chừng 10 – 12 câu/.test(Q[13].q) && Q[13].rubric[0].c.includes("chừng 10 – 12 câu") && /tả một người/.test(Q[13].q) && /bạn tán thành việc làm đó, nêu hai lí do, mỗi lí do kèm một dẫn chứng\.$/.test(Q[13].q), ten.get(Q[13]), "độ dài đoạn văn, hai đề viết");
};
RIENG["tv5-ck2-hcm2026"] = (b) => {
  const Q = b.questions, K = thoNamChu(b.passages[MU], b.id, 5), t = thuong(dong(b).join(" ").replace(/\. /g, " ")), dau = (s) => s.replace(/\.$/, ""); docTV(b, CU[b.id], KHAC_BAI[b.id]);
  Q[1].l.forEach((l, i) => { const a = t.indexOf(thuong(l)), z = t.indexOf(Q[1].r[i]); dung(a >= 0 && z > a && z - a < 26 && t.split(thuong(l)).length === 2, ten.get(Q[1]), `“${l}” làm việc “${Q[1].r[i]}”`); });
  { const [c] = lay(Q[2], /^Điền hai tiếng có trong bài thơ: (.+) che muối\.$/); assert.equal(Q[2].ans.length, 1); assert.equal(tieng(Q[2].ans[0]).length, 2); coCau(b, c.replace("___", Q[2].ans[0]), ten.get(Q[2])); }
  mot(Q[3], (o) => /cạn dần/.test(o)); loi(Q[3], [`“${dau(K[1][2])}”`, "Nước vơi là nước cạn dần"]); assert.deepEqual([4, 5].map((i) => trich(Q[i].q)[0]), [dau(K[3][3]), dau(K[4][3])], "dòng thơ được hỏi");
  mot(Q[7], (o) => /^\p{Lu}\p{Ll}*(?:-\p{Ll}+)+$/u.test(o)); assert.equal(new Set(Q[7].o.map((o) => thuong(o).replace(/[- ]/g, ""))).size, 1, ten.get(Q[7]) + ": bốn cách viết của một tên");
  [8, 9].forEach((i) => { const [c, k] = lay(Q[i], /^Câu ghép “(.+)” gồm hai vế\. Vế thứ (nhất|hai) là: ___$/), v = cum(Q[i], c); assert.equal(v.length, 2); assert.deepEqual(Q[i].ans, [thuong(v[k === "nhất" ? 0 : 1].replace(" / ", " "))], ten.get(Q[i]) + ": vế thứ " + k); loi(Q[i], [thuong(v.join("; "))]); });
  { const ve = haiCau(trich(Q[10].q)[0]).map((s) => thuong(dau(s))), vd = viDu(Q[10]).map((s) => thuong(s.replace(/ \([^()]*\)$/, ""))), noi = vd.map((s) => { const [a, z] = ve.map((v) => s.indexOf(v)); dung(a >= 0 && z > a && s.endsWith(ve[1] + "."), ten.get(Q[10]), "câu ghép đủ hai vế: " + s); return s.slice(0, a) + "…" + s.slice(a + ve[0].length, z); }); dung(vd.length === 3 && new Set(noi).size === 3, ten.get(Q[10]), "ba cách nối khác nhau: " + noi.join(" | ")); }
  { const [c] = trich(Q[11].q), vd = viDu(Q[11]).map((s) => { const m = /^(Lặp từ ngữ|Thay thế): (.+) \(gạch chân “([^“”]+)”(?: hoặc “[^“”]+”)?\)$/.exec(s); assert.ok(m, "ví dụ của câu 12: " + s); const [a, z] = haiCau(m[2]); return [a, /^Lặp/.test(m[1]) ? "lặp" : lienKet(a, z), coTu(z, m[3]) && coTu(a, m[3])]; }); assert.deepEqual(vd, [[c, "lặp", true], [c, "từ ngữ thay thế", false]], ten.get(Q[11]) + ": hai ví dụ, lặp từ ngữ rồi thay thế"); }
  dung(/viết đoạn văn bày tỏ cảm xúc/.test(Q[12].q) && /tả một người hàng xóm .* \(viết thành bài văn\)\.$/.test(Q[12].q), ten.get(Q[12]), "hai đề viết");
};
// chữ trong ngoặc kép ở lời giải, thang chấm không lấy từ bài đọc hay từ câu hỏi: từ dùng để nối, từ thay thế, từ không nên dùng, câu trả lời chưa đủ
const NGOAI = { "tv ck2-hn26#13": ["Rực rỡ"], "tv ck2-hcm26#5": ["rất quý"], "tv ck2-hcm26#11": ["mà", "tuy", "nhưng", "Khi trời còn tối"], "tv ck2-hcm26#12": ["đó", "Ở đó"] };
const tinhLai = (b) => tinhLaiKi(b, RIENG, NGOAI);
assert.deepEqual(Object.keys(RIENG), DE.map((b) => b.id), "mỗi đề một hàm ở RIENG");
const dem = DE.map(tinhLai); assert.ok(dem.every((n) => n > 10), "số chỗ đã thử: " + dem); assert.deepEqual(conThieu(), [], "câu, hình chưa kiểm tra");

/* ---------- dò lộ trong một đề (mọi câu cùng hiện; doLo của tests/doc-lop5.js) ----------
   KHOA: ý chính của từng câu Tiếng Việt, không được có ở lời dặn, đề bài câu khác, lời giải và thang chấm câu đứng trước. */
const KHOA = {
  "tv5-ck2-hn2026": [[/thứ Sáu/i], [/bớt khổ|từng khóc|bớt đắng/i], [/găng tay/i], [/trùm chăn/i], [/giả vờ/i], [/tay con rối/i], [/quên đau|bớt sợ|niềm vui/i], [/mũ rơi xuống/i], [/“tuy” đi với|nói thật khẽ|sợ phát khóc|bớt dài|vỗ tay rào rào/i], [/biết ơn|tôn kính|tôn trọng đặc biệt/i], [/thay cho “bé Na”/i], [/nhắc lại cụm từ/i], [/tươi tắn|tươi rói|rạng ngời|tươi vui|hớn hở/i]],
  "tv5-ck2-hcm2026": [[/mương/i], [/ngủ nhờ|reo trên|gợn trắng|lên bờ đê/i], [/cả xóm/i], [/cạn dần|nước vơi/i], [/như chính ngôi nhà|sống nhờ/i], [/dãi dầu|dầm sương/i], [], [/Bô-li-vi-a/], [/^nắng to$/i], [/^bầu trời tối sầm$/i], [/còn tối(,| mà) cha mẹ|tuy trời/i], [/tấm gương khổng lồ|ở đó/i]]
};
const doLo = (b) => doLoKi(b, KHOA);
const lo = DE.flatMap((b) => doLo(b).map((s) => KHUNG[b.id].ma + " " + s));
if (process.env.DO_LO) console.log("Đáp án, ý chính có ở câu khác (xem tay):\n" + lo.join("\n") + "\nĐáp án Toán đem dò: " + TOAN.flatMap((b) => b.questions.map((q) => ten.get(q) + " " + dapAn(q).join(" | "))).join("; "));
assert.deepEqual(lo, [], "lộ đáp án trong một đề:\n" + lo.join("\n"));
// dòng dò lộ của tests/soat-nhap.js đã xem, không lộ thật: tên kiến thức (“lặp từ ngữ”, “từ ngữ thay thế”, “từ ngữ nối”, “một kết từ”, “một cặp từ”) câu hỏi nào về bài đó cũng
// phải gọi; “nhưng”, “mà”, “còn”, “hoặc” là từ thường gặp. Công cụ còn in các dòng “chiếc mũ rơi…” (hn2026#1–#7 → #8): câu văn đem hỏi lấy từ chính bài đọc nên câu đọc hiểu nào cũng có
const DA_XEM = [
  "tv5-ck2-hn2026#9 → tv5-gk2-de1#11: nhưng", "tv5-ck2-hn2026#11 → tv5-gk2-de2#23: bằng từ ngữ", "tv5-ck2-hn2026#11 → tv5-gk2-ngau-nhien#45: bằng từ ngữ", "tv5-ck2-hn2026#11 → tv5-gk2-ngau-nhien#45: từ ngữ thay", "tv5-ck2-hn2026#11 → tv5-gk2-ngau-nhien#45: ngữ thay thế",
  "tv5-ck2-hn2026#12 → tv5-gk2-de1#23: bằng cách lặp", "tv5-ck2-hn2026#12 → tv5-gk2-de1#23: cách lặp từ", "tv5-ck2-hn2026#12 → tv5-gk2-de1#23: lặp từ ngữ", "tv5-ck2-hn2026#12 → tv5-gk2-de2#23: bằng từ ngữ", "tv5-ck2-hn2026#12 → tv5-gk2-de2#23: từ ngữ nối",
  "tv5-ck2-hn2026#12 → tv5-gk2-de2#24: từ ngữ nối", "tv5-ck2-hn2026#12 → tv5-gk2-de2#24: lặp từ ngữ", "tv5-ck2-hn2026#12 → tv5-gk2-ngau-nhien#45: bằng từ ngữ", "tv5-ck2-hcm2026#11 → tv5-gk2-de1#11: nhưng", "tv5-ck2-hcm2026#11 → tv5-gk2-de2#11: còn",
  "tv5-ck2-hcm2026#11 → tv5-gk2-de2#13: nối trực tiếp", "tv5-ck2-hcm2026#11 → tv5-gk2-de2#14: mà", "tv5-ck2-hcm2026#11 → tv5-gk2-ngau-nhien#24: hoặc", "tv5-ck2-hcm2026#11 → tv5-gk2-ngau-nhien#26: bằng một kết", "tv5-ck2-hcm2026#11 → tv5-gk2-ngau-nhien#26: một kết từ",
  "tv5-ck2-hcm2026#11 → tv5-ck2-de1#16: cặp kết từ", "tv5-ck2-hcm2026#11 → tv5-ck2-de2#16: bằng một cặp", "tv5-ck2-hcm2026#11 → tv5-ck2-de2#16: một cặp từ", "tv5-ck2-hcm2026#12 → tv5-gk2-de1#23: bằng cách lặp", "tv5-ck2-hcm2026#12 → tv5-gk2-de1#23: cách lặp từ",
  "tv5-ck2-hcm2026#12 → tv5-gk2-de1#23: lặp từ ngữ", "tv5-ck2-hcm2026#12 → tv5-gk2-de2#24: lặp từ ngữ", "tv5-ck2-hcm2026#12 → tv5-gk2-ngau-nhien#45: từ ngữ thay", "tv5-ck2-hcm2026#12 → tv5-gk2-ngau-nhien#45: ngữ thay thế"
];
assert.ok(DA_XEM.every((s) => DE.some((b) => s.includes(b.id + "#"))), "dòng đã xem thuộc đề của script này");

/* ---------- không trùng câu của kho, không chép sách (bỏ dấu, gộp nguyên âm; soTrung của tests/doc-lop5.js) ----------
   TU_CHUNG: cụm chung của khung đề, tên bài, cách hỏi chuẩn, thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. */
const TU_CHUNG = ["đặt tính rồi tính", "ghi kết quả theo đơn vị giờ", "ghi kết quả theo đơn vị phút", "tính bằng cách thuận tiện", "có dạng hình hộp chữ nhật", "liên kết với nhau bằng từ ngữ thay thế", "liên kết với nhau bằng từ ngữ nối"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const CUM_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length), nho = new Map();
const khongDau = (s) => {
  if (!nho.has(s)) { let t = " " + boDau(s) + " "; CUM_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); }); nho.set(s, t.replace(/[aeiouy]+/g, "a").split(" ").filter(Boolean)); }
  return nho.get(s);
};
const chuoi = (s, k) => { const w = khongDau(s), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
// trang của Toán 5 tập hai có từ ba số liệu và quá nửa số liệu của một câu, đã xem: chỉ trùng số nhỏ (giờ, phút, số ván, số phần trăm), bài khác hẳn
const SO_XEM = [
  "toán ck2-hn26#4 ~ trang 67: 14; 16; 25", "toán ck2-hn26#12 ~ trang 20: 12; 14; 20", "toán ck2-hn26#14 ~ trang 16: 25; 40; 42", "toán ck2-hcm26#2 ~ trang 11: 11; 15; 40", "toán ck2-hcm26#2 ~ trang 19: 14; 15; 40",
  "toán ck2-hcm26#2 ~ trang 69: 14; 15; 40", "toán ck2-hcm26#2 ~ trang 81: 14; 15; 40", "toán ck2-hcm26#2 ~ trang 109: 11; 14; 15", "toán ck2-hcm26#11 ~ trang 69: 14; 15; 20; 25; 70"
];
const TRUNG = soTrung({ khongDau, chuoi, tap: 2, quaNua: true });
assert.deepEqual(TRUNG.nguyen, [], "đề bài trùng câu có sẵn");
assert.deepEqual(TRUNG.deBai, [], "đề bài có chuỗi 6 từ trùng đề bài câu khác của 5-toan.js, 5-tv.js");
assert.deepEqual(TRUNG.haiDe, [], "chuỗi 8 từ chung của hai đề cùng môn");
assert.deepEqual(TRUNG.kho, [], "chuỗi 8 từ trùng câu của kho khác");
assert.deepEqual(TRUNG.cauVan, [], "dùng lại câu văn, dòng thơ của kho khác");
if (TRUNG.sach) {
  assert.deepEqual(TRUNG.sach, [], "chuỗi 8 từ trùng chữ của sách"); assert.deepEqual(TRUNG.tenBai, [], "tên bài đọc, bài thơ có trong sách Tiếng Việt");
  assert.deepEqual(TRUNG.soLieu, SO_XEM, "trang sách có từ ba số liệu chung với một câu, khác danh sách đã xem");
}

/* ---------- tự thử: khung, bộ đọc, bộ dò bắt được chỗ cố ý viết sai ---------- */
const { thay, hong, truot, so: soHong } = tuThu();
let soLo = 0;
{
  const [tHN, tHCM, vHN, vHCM] = DE, doi = (c, k, a, z) => thay(c.passages[k], "text", a, z);
  // khung, điểm, lời dặn, xưng hô, đề tài
  hong(soatKhung, tHN, /điểm của câu/, (c, q) => { q[8].pt = 0.25; }); hong(soatKhung, tHCM, /tên phần/, (c, q) => { [q[6], q[7]] = [q[7], q[6]]; }); hong(soatKhung, tHN, /chủ đề/, (c, q) => { q[2].topic = QD; }); hong(soatKhung, tHN, /40 phút/, (c) => { c.minutes = 35; });
  hong(soatKhung, vHN, /lời dặn thiếu/, (c) => { thay(c, "note", "; không phải đề thật", ""); }); hong(soatKhung, vHCM, /lời dặn thiếu/, (c) => { thay(c, "note", "Cuối học kì II Sở", "Năm sau Sở"); }); hong(soatKhung, tHCM, /thang chấm/, (c, q) => { q[11].rubric[0].p = 0.25; }); hong(soatKhung, vHCM, /không có mốc/, (c, q) => { const r = q[12].rubric; [r[1].p, r[8].p] = [0.25, 0.5]; });
  hong(soatKhung, vHN, /dàn ý của cả hai/, (c, q) => { thay(q[13], "x", "\n– Đề 2 ", "\n"); }); hong(soatKhung, vHCM, /“bạn”/, (c, q) => { thay(q[6], "q", "bạn sẽ nói", "em sẽ nói"); }); hong(soatKhung, tHN, /có lời hỏi/, (c, q) => { thay(q[6], "q", "Đúng hay sai? ", ""); });
  hong(cuoiSach, tHN, /bài cuối sách/, (c, q) => { q[0].topic = SK; q[1].topic = SK; }); hong(cuoiSach, vHN, /bài cuối sách/, (c, q) => { q[7].topic = NN; }); hong(cuoiSach, vHN, /phản đối/, (c, q) => { thay(q[13], "q", "bạn tán thành", "bạn phản đối"); });
  hong(deTai, tHCM, /lặp bối cảnh/, (c, q) => { thay(q[8], "q", "rác tái chế", "đất sạch"); }); hong(deTai, tHN, /lặp bối cảnh/, (c, q) => { thay(q[15], "q", "một đoạn đường", "một sân vườn"); }); hong(deTai, vHCM, /lặp bối cảnh/, (c) => { doi(c, MU, "trên cánh đồng", "ngoài rừng thông"); });
  // Toán: số liệu, lựa chọn, lời giải, thang chấm, hình
  hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[0], "q", "0,075", "0,0075"); }); hong(tinhLai, tHN, /hai lựa chọn bằng nhau/, (c, q) => { q[1].o[2] = "0,90 dm³"; }); hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[2], "q", "36 giây", "45 giây"); }); hong(tinhLai, tHN, /cộng lại 100%|có góc/, (c, q) => { q[3].svg = q[3].svg.replace(">26%<", ">24%<"); });
  hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { q[4].svg = q[4].svg.replace(">8 cm<", ">4 cm<"); }); hong(tinhLai, tHN, /đúng một lựa chọn/, (c, q) => { thay(q[5], "q", "35%", "36%"); }); hong(tinhLai, tHN, /đáp án/, (c, q) => { q[6].a = true; }); hong(tinhLai, tHN, /đáp án/, (c, q) => { thay(q[7], "q", "378", "387"); });
  hong(tinhLai, tHN, /tính cả hai mặt/, (c, q) => { thay(q[8], "x", "Ra 22,32", "Ra 23,32"); }); hong(tinhLai, tHN, /đúng tỉ lệ|tên hình/, (c, q) => { q[8].svg = q[8].svg.replace(">1,5 m<", ">1,4 m<"); }); hong(tinhLai, tHN, /đáp án/, (c, q) => { q[9].ans = 6.3; }); hong(tinhLai, tHN, /lời giải thiếu/, (c, q) => { thay(q[10], "x", "= 5 phút 30 giây", "= 5 phút 20 giây"); });
  hong(tinhLai, tHN, /sai “43,68/, (c, q) => { thay(q[12], "x", ": 52 = 8,4", ": 52 = 8,5"); }); hong(tinhLai, tHN, /ý chấm 1/, (c) => { doi(c, XE, "8 giờ 7 phút", "8 giờ 1 phút"); }); hong(tinhLai, tHN, /sai “8 giờ 7 phút/, (c, q) => { thay(q[13], "x", "= 42 phút", "= 43 phút"); }); hong(tinhLai, tHN, /ý chấm 3/, (c, q) => { thay(q[14].rubric[2], "c", "16 giờ 33 phút", "16 giờ 23 phút"); });
  hong(tinhLai, tHN, /ý chấm 1/, (c, q) => { thay(q[15], "q", "15 cm", "20 cm"); }); hong(tinhLai, tHN, /đáp án/, (c, q) => { thay(q[16], "q", "192 phút", "198 phút"); }); hong(tinhLai, tHN, /như sách/, (c, q) => { q[12].x += " Viết 8.4 là sai."; });
  hong(tinhLai, tHCM, /đúng một lựa chọn/, (c, q) => { thay(q[0], "q", "17/50", "17/25"); }); hong(tinhLai, tHCM, /đủ số ván/, (c, q) => { q[1].svg = q[1].svg.replace(">11<", ">12<"); }); hong(tinhLai, tHCM, /đúng một lựa chọn/, (c, q) => { thay(q[2], "q", "1801", "1800"); }); hong(tinhLai, tHCM, /đúng một lựa chọn/, (c, q) => { thay(q[3], "q", "20 l", "18 l"); });
  hong(tinhLai, tHCM, /đáp án/, (c, q) => { q[4].a = false; }); hong(tinhLai, tHCM, /đáp án/, (c, q) => { thay(q[5], "q", "0,8 m/s", "1,25 m/s"); }); hong(tinhLai, tHCM, /hình hộp có 9 cạnh/, (c, q) => { q[7].svg = q[7].svg.replace(' stroke-dasharray="5 4"', ""); }); hong(tinhLai, tHCM, /ý chấm 1/, (c, q) => { thay(q[8], "q", "30%", "34%"); });
  hong(tinhLai, tHCM, /ý chấm 1/, (c, q) => { thay(q[9], "q", "1 giờ 12 phút", "1 giờ 30 phút"); }); hong(tinhLai, tHCM, /đến muộn giờ hẹn/, (c, q) => { thay(q[10], "q", "15 giờ 20 phút", "15 giờ 30 phút"); }); hong(tinhLai, tHCM, /đề bài không khớp/, (c, q) => { thay(q[11], "q", "38% lớn hơn", "43% lớn hơn"); }); hong(tinhLai, tHCM, /ý chấm 2/, (c, q) => { thay(q[11].rubric[1], "c", "114 < 130", "114 < 135"); });
  // Tiếng Việt: chữ của bài, câu ghép, cặp từ nối, liên kết câu, luật thơ
  hong(tinhLai, vHN, /chỗ dựa/, (c) => { doi(c, HE, "giả vờ trượt chân", "lỡ trượt chân"); }); hong(tinhLai, vHN, /không có trong bài/, (c, q) => { thay(q[0], "x", "rộn ràng hẳn lên", "đông vui hẳn lên"); }); hong(tinhLai, vHN, /lựa chọn sai/, (c) => { doi(c, HE, "mẹ bé Na hiểu rằng", "bác sĩ hiểu rằng"); }); hong(tinhLai, vHN, /đúng một lựa chọn/, (c, q) => { [q[7].o[0], q[7].o[1]] = [q[7].o[1], q[7].o[0]]; });
  hong(tinhLai, vHN, /vế đi với/, (c, q) => { [q[8].r[0], q[8].r[1]] = [q[8].r[1], q[8].r[0]]; }); hong(tinhLai, vHN, /danh từ chung viết hoa/, (c, q) => { thay(q[9], "q", "ở từ “Liệt sĩ”", "ở từ “liệt sĩ”"); }); hong(tinhLai, vHN, /cách liên kết/, (c, q) => { q[10].a = false; }); hong(tinhLai, vHN, /cách liên kết/, (c, q) => { thay(q[11], "q", "bằng từ ngữ nối", "bằng cách lặp từ ngữ"); });
  hong(tinhLai, vHN, /ví dụ dùng từ đồng nghĩa/, (c, q) => { thay(q[12], "x", "cười tươi rói", "cười rạng rỡ"); }); hong(tinhLai, vHN, /bài đọc \d+ chữ/, (c) => { c.passages[HE].text += " " + bai(vHN).slice(0, 500); });
  hong(tinhLai, vHCM, /năm tiếng/, (c) => { doi(c, MU, "vào ngủ nhờ", "ngủ nhờ"); }); hong(tinhLai, vHCM, /vần của dòng 2/, (c) => { doi(c, MU, "thấm lối về", "thấm lối đi"); }); hong(tinhLai, vHCM, /thanh bằng trắc/, (c) => { doi(c, MU, "Nước vơi", "Nước cạn"); }); hong(tinhLai, vHCM, /làm việc/, (c, q) => { [q[1].r[0], q[1].r[1]] = [q[1].r[1], q[1].r[0]]; });
  hong(tinhLai, vHCM, /đúng một lựa chọn/, (c, q) => { q[7].o[1] = "Bô-li-via"; }); hong(tinhLai, vHCM, /vế thứ hai/, (c, q) => { q[9].ans = ["mây đen kéo tới"]; }); hong(tinhLai, vHCM, /ba cách nối khác nhau/, (c, q) => { thay(q[10], "x", "tối mà cha mẹ", "tối, cha mẹ"); }); hong(tinhLai, vHCM, /hai ví dụ/, (c, q) => { thay(q[11], "x", "Ở đó, các cô bác", "Cánh đồng muối có các cô bác"); });
  assert.deepEqual(truot, [], "lỗi cố ý mà script không bắt đúng");
  // dò lộ
  const lo2 = (b, f) => { soLo++; return doLo(chep(b, f)); };
  assert.deepEqual(lo2(tHN, (c, q) => { q[0].x += " Chẳng hạn xe đi được 28 km."; }), ["#1 → #14: 28 km"]); assert.deepEqual(lo2(tHCM, (c, q) => { q[9].q += " Đừng nhầm với 132 dm³."; }), ["#10 → #8: 132 dm³"]); assert.deepEqual(lo2(vHCM, (c, q) => { thay(q[6], "q", "trên ruộng muối", "bên con mương"); }), ["#7 → #1: mương"]); assert.deepEqual(lo2(vHN, (c) => { c.note += " Tiếng cười làm ta quên đau."; }), ["lời dặn → #7: quên đau"]);
  // bộ đọc số đo thời gian, phần trăm, thể tích, cách liên kết
  const doc = (s) => dangThucTG(s).map((c) => c.join(" ") + (dungTG(c) ? " đúng" : " sai")).join("; ");
  assert.equal(doc("Ra đúng 48 phút (0,8 giờ = 48 phút)"), "0,8 giờ = 48 phút đúng"); assert.equal(doc("Đổi: 1 giờ 12 phút = 1,2 giờ\n70 phút = 1 giờ 15 phút"), "1 giờ 12 phút = 1,2 giờ đúng; 70 phút = 1 giờ 15 phút sai"); assert.equal(doc("3,2 giờ × (4 + 5 + 1) = 32 giờ. Đổi 192 phút = 192/60 giờ = 3,2 giờ."), "3,2 giờ × (4 + 5 + 1) = 32 giờ đúng; 192 phút = 192/60 giờ = 3,2 giờ đúng");
  assert.ok(vnTG(evTG("8 phút 12 giây − 2 phút 42 giây"), "phút") === "5 phút 30 giây" && vn(ev("100% − 35%")) === "0,65" && vn(quyDoi(fr("1,8"), "m³", "l")) === "1 800" && eq(fr("7,5/100"), fr("0,075")));
  assert.deepEqual([["Trời mưa to.", "Vì vậy, sân trường ngập nước."], ["Bà ngồi bên bếp lửa.", "Ở đó, mùi ngô nướng thơm lừng."], ["Tôi có một con diều.", "Con diều ấy do ông làm."]].map((c) => lienKet(...c)), ["từ ngữ nối", "từ ngữ thay thế", "cách lặp từ ngữ"]);
}
console.log(`${DE.length} đề, ${ALL.length} câu: Toán ${TOAN.map((b) => b.questions.length).join(" + ")} câu tính lại đáp án, ${dem[0] + dem[1]} đẳng thức của lời giải, thang chấm thử lại, ${HINH.length} hình đọc lại; Tiếng Việt ${TV.map((b) => b.questions.length).join(" + ")} câu, ${dem[2] + dem[3]} chữ trích đối chiếu, bài đọc ${soChu(bai(TV[0]))} chữ, bài thơ ${dong(TV[1]).length} dòng; ${soHong() + soLo} lỗi tự thử đều bị bắt.`);
console.log("TOAN TV5 DC2 OK");
