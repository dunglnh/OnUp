// Kiểm tra ngân hàng Sinh học 10 và GDKT&PL 10 cuối năm của Phiên N10-ck2-sinhhoc-ktpl (data/banks/10-sinhhoc.js, data/banks/10-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl10-gk2.js (phần
// chung, bảng Sinh học, bảng văn bản) và tests/vatli-hoahoc10-ck2.js (phần ôn đúng chữ chủ đề của kho giữa kì II, dò lộ với kho đó). Số
// đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm
// và đáp số).
// Sinh học (Bài 16–17, 19–22, 24–25): ôn số NST trong các tế bào con sau nguyên phân, trong các tinh trùng (cả khi tế bào sinh dục sơ khai
// nguyên phân trước), kì của tế bào đang phân bào đọc lại từ hình theo bảng KI, số tế bào vi khuẩn khi có pha tiềm phát, kiểu dinh dưỡng
// (bảng DINH_DUONG), nhóm vi sinh vật theo pH (bảng PH); virus: số thể thực khuẩn sau các lượt nhân lên (câu tự luận), số tổ hợp gai H, N
// của virus cúm (bảng CUM), thứ tự các giai đoạn nhân lên (bảng GIAI_DOAN, hình năm ô nối bằng mũi tên đọc lại bằng code), cấu tạo virus có
// vỏ ngoài (hình: lõi, vỏ capsid, vỏ ngoài, gai; mỗi nhãn số có đường dẫn tới đúng bộ phận), các ý đúng/sai đối chiếu số liệu của sách
// (bảng VIRUS).
// GDKT&PL (Bài 11–21): ôn thứ bậc, cơ quan ban hành văn bản (bảng VAN_BAN như kho giữa kì II); Hiến pháp (Bài 16–17: tuổi bầu cử, ứng cử,
// quyền, nghĩa vụ, chế độ kinh tế); hệ thống chính trị (Bài 18: các bộ phận, đặc điểm, nguyên tắc, các tổ chức chính trị – xã hội), bộ máy
// nhà nước (Bài 19–21: vị trí, chức năng, cơ quan bầu, cơ quan chịu trách nhiệm trước ai, nhiệm kì, các cấp toà án, viện kiểm sát, chính
// quyền địa phương hai cấp) theo bảng CO_QUAN, HE_THONG ghi đúng chữ sách in năm 2026; hình sơ đồ đọc lại bằng code (ô, mũi tên, chữ).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; dấu thanh kiểu sách “hoá”, “thuỷ”, “uỷ”; Sinh học: thuật ngữ như sách
// in năm 2026: DNA, gene, protein, chromatid, NST; GDKT&PL: “Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)”, không số điều luật, mức phạt,
// không cấp huyện, tên cơ quan cũ; câu tình huống từ một nửa kho), lời dặn (phạm vi, chủ đề ghi gọn, trường học khác phạm vi; không có câu
// về đề chung của Sở, không ghi “Có lời giải từng câu.”), sáu mã gắn vào ck2-l10 và phạm vi Sinh học, GDKT&PL của kì thi, mức độ và ma
// trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới theo tên bài trong mục lục, bỏ phần “nước Cộng hoà xã hội chủ
// nghĩa Việt Nam” hay ghi gọn khi tên dài quá), mỗi chủ đề mới ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công văn
// 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, Sinh học ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1
// câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu
// số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng
// không có, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi
// cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung; đã xem ghi ở DA_XEM), đề bài
// không gần trùng câu của 12-sinhhoc.js, 9-khtn.js, 12-ktpl.js, 9-gdcd.js và kho giữa kì II (cặp hai âm tiết chung). Có sách ở ../OnUp-Book
// thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không
// chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/sinhhoc-ktpl10-ck2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề, các bài của chủ đề, cách đối chiếu tên với mục lục, chủ đề ôn (true: đúng chữ chủ đề của kho giữa kì II cùng môn). Cách
   đối chiếu: null là tên bài; một chuỗi là tên chương, chủ đề của sách có trong mục lục (chủ đề ôn của kho giữa kì II); { bo } là tên bài
   bỏ phần đuôi “bo”; { gon } là tên ghi gọn: mọi từ của chủ đề có trong tên các bài, theo thứ tự (lời dặn phải nói đã ghi gọn). KHONG: bài
   trong mục lục nằm giữa phạm vi mà không có chủ đề riêng; NHAC: các ý lời dặn phải có; CUOI: câu cuối của lời dặn. */
const CHU_DE_SH = ["Chu kì tế bào và nguyên phân", "Giảm phân", "Công nghệ tế bào", "Sinh học vi sinh vật", "Khái quát về virus",
  "Một số bệnh do virus và thành tựu ứng dụng virus"];
const CHU_DE_KT = ["Khái niệm, đặc điểm và vai trò của pháp luật", "Hệ thống pháp luật và văn bản pháp luật Việt Nam", "Thực hiện pháp luật",
  "Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam", "Đặc điểm, cấu trúc và nguyên tắc hoạt động của hệ thống chính trị", "Quốc hội, Chủ tịch nước và Chính phủ",
  "Toà án, Viện kiểm sát, Hội đồng nhân dân, Uỷ ban nhân dân"];
const NUOC = " nước Cộng hoà xã hội chủ nghĩa Việt Nam";
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-10", ki: "sh", PHAM_VI: "Sinh học: Bài 16–17, 19–22, 24–25, trọng tâm Bài 24–25.",
    BAI: [[CHU_DE_SH[0], [16], null, true], [CHU_DE_SH[1], [17], null, true], [CHU_DE_SH[2], [19], null, true],
      [CHU_DE_SH[3], [20, 21, 22], "Chương 6. Sinh học vi sinh vật", true], [CHU_DE_SH[4], [24], null, false], [CHU_DE_SH[5], [25], { gon: true }, false]],
    KHONG: { 18: /^Thực hành/, 23: /^Thực hành/ },
    NHAC: ["Cuối năm (sách Kết nối tri thức, Sinh học 10, Bài 16–17, 19–22, 24–25)", "trọng tâm là virus", "khoảng một nửa số câu",
      "Bài 25 ghi gọn là “" + CHU_DE_SH[5] + "”", "Bài 18, 23, 26 là bài thực hành", "Bài 12, Bài 14"],
    CUOI: "Một số câu cần máy tính cầm tay." },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-10", ki: "kt", PHAM_VI: "GDKT&PL: Bài 11–21, trọng tâm Bài 16–21.",
    BAI: [[CHU_DE_KT[0], [11], null, true], [CHU_DE_KT[1], [12], null, true], [CHU_DE_KT[2], [13], null, true],
      [CHU_DE_KT[3], [14, 15, 16, 17], "Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam", true], [CHU_DE_KT[4], [18], { bo: NUOC }, false],
      [CHU_DE_KT[5], [19], { bo: NUOC }, false], [CHU_DE_KT[6], [20, 21], { gon: true }, false]],
    KHONG: {},
    NHAC: ["Cuối năm (sách Kết nối tri thức, Giáo dục kinh tế và pháp luật 10, Bài 11–21)", "trọng tâm là Bài 16–21", "Bài 16–17 nằm ở chủ đề “" + CHU_DE_KT[3] + "”",
      "Bài 20–21 ghi gọn là “" + CHU_DE_KT[6] + "”", "Phần lớn là câu tình huống"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-ck2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-ck2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Cuối năm · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Cuối năm · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "10-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix;
  m.cu.forEach((q) => ten.set(q, q.src.replace(m.ma + "10-gk2-de", m.ki + "gk") + "#" + (cu.questions.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 10, phạm vi của kì thi ghi đúng các bài của BAI
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck2-l10");
  const khoang = (s) => s.split(", ").flatMap((p) => { const [a, b] = p.split("–").map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); });
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l10 ghi “" + m.PHAM_VI + "”");
    const [, bai, tam] = /Bài ([\d–, ]+), trọng tâm Bài ([\d–, ]+)\.$/.exec(m.PHAM_VI);
    assert.deepEqual([...new Set(m.BAI.flatMap((b) => b[1]))].sort((a, b) => a - b), khoang(bai), m.ma + ": các bài của chủ đề đúng phạm vi của ck2-l10");
    assert.ok(khoang(tam).every((b) => khoang(bai).includes(b)), m.ma + ": phần trọng tâm nằm trong phạm vi");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)\.$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số, kết thúc bằng dấu chấm"); return m[1]; };
const y = (o, re) => { const m = re.exec(o); assert.ok(m, "không đọc được ý “" + o + "”"); return m; };
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const mu = (k) => String(k).split("").map((c) => SUP[+c]).join("");


/* ---------- Sinh học: bảng theo sách in năm 2026 ----------
   KI: các kì của nguyên phân, giảm phân I, II với trạng thái NST (kép, đơn), số NST trong một tế bào theo 2n, cách xếp (1 hàng, 2 hàng; 0 là
   NST đi về hai cực). DINH_DUONG: kiểu dinh dưỡng theo nguồn năng lượng (ánh sáng → quang, chất hoá học → hoá) và nguồn carbon (CO₂ → tự
   dưỡng, chất hữu cơ → dị dưỡng); SINH_VAT: kiểu dinh dưỡng của các vi sinh vật nhắc trong kho; PH, NHIET: nhóm vi sinh vật theo độ pH,
   theo nhiệt độ (Bảng 21.1). GIAI_DOAN: năm giai đoạn nhân lên của virus theo thứ tự (Bài 24); VIRUS: kích thước của đa số virus (nm), số
   gene của hệ gene nhỏ nhất, lớn nhất, số loại virus đã xác định (trên 2 000), virus kí sinh ở mọi nhóm sinh vật (Bài 24); CUM: virus cúm
   (Bài 25: ba loại, loại gây đại dịch, số phân nhóm theo gai H, gai N, gai bám vào thụ thể của tế bào, gai làm nhiệm vụ giải phóng virus);
   HIV: đã có vaccine chưa, người bệnh tử vong vì đâu, các đường lây, thuốc hiện nay làm được gì (Bài 25). */
const KI = {
  "kì giữa của nguyên phân": { kep: true, so: (n2) => n2, hang: 1 },
  "kì sau của nguyên phân": { kep: false, so: (n2) => 2 * n2, hang: 0 },
  "kì giữa của giảm phân I": { kep: true, so: (n2) => n2, hang: 2 },
  "kì sau của giảm phân I": { kep: true, so: (n2) => n2, hang: 0 },
  "kì giữa của giảm phân II": { kep: true, so: (n2) => n2 / 2, hang: 1 },
  "kì sau của giảm phân II": { kep: false, so: (n2) => n2, hang: 0 },
};
const DINH_DUONG = (nangLuong, carbon) => (nangLuong === "ánh sáng" ? "quang " : "hoá ") + (carbon === "CO₂" ? "tự dưỡng" : "dị dưỡng");
const SINH_VAT = { "vi khuẩn lam": DINH_DUONG("ánh sáng", "CO₂"), "nấm mốc": DINH_DUONG("chất hữu cơ", "chất hữu cơ"), "vi khuẩn lactic": DINH_DUONG("chất hữu cơ", "chất hữu cơ") };
const PH = ["ưa acid", "ưa pH trung tính", "ưa kiềm"], NHIET = ["ưa lạnh", "ưa ấm", "ưa nhiệt", "siêu ưa nhiệt"];
const GIAI_DOAN = ["Hấp phụ", "Xâm nhập", "Tổng hợp", "Lắp ráp", "Giải phóng"];
const VIRUS = { kichThuoc: [20, 300], geneIt: 3, geneNhieu: 2000, soLoai: 2000, kiSinhMoiNhom: true };
const CUM = { loai: ["A", "B", "C"], daiDich: "A", H: 16, N: 9, gaiBam: "H", gaiGiaiPhong: "N" };
const HIV = { coVaccine: false, tuVong: "bệnh cơ hội", lay: ["máu", "tình dục", "mẹ sang con"], thuoc: "ngăn virus nhân lên" };

/* ---------- GDKT&PL: bảng theo sách in năm 2026 ----------
   VAN_BAN: như kho giữa kì II (các loại văn bản quy phạm pháp luật và cơ quan, người ban hành, xếp theo hiệu lực pháp lí giảm dần; chính
   quyền địa phương chỉ ở cấp tỉnh, cấp xã). HIEN_PHAP: tuổi bầu cử, ứng cử (Bài 16); QUYEN_CD, NGHIA_VU_CD: một số quyền, nghĩa vụ cơ bản
   của công dân (Bài 16). HE_THONG: ba bộ phận của hệ thống chính trị, năm tổ chức chính trị – xã hội trực thuộc Mặt trận Tổ quốc Việt Nam
   theo thứ tự của sách, ba đặc điểm (tính nhân dân: phục vụ lợi ích, chịu sự giám sát của nhân dân), bốn nguyên tắc, vai trò của Mặt trận,
   cơ chế vận hành (Bài 18). CO_QUAN: cơ quan, chức danh của bộ máy nhà nước (Bài 19–21): định nghĩa, chức năng như sách (la), quyền thực
   hiện, bên bầu (bau), cơ quan mà nó chịu trách nhiệm trước (trach), nhiệm kì của khoá đang bầu (NHIEM_KI). NHIEM_VU: một số nhiệm vụ của
   Quốc hội, Chủ tịch nước, Chính phủ (Bài 19). TOA_AN: việc xét xử của mỗi cấp toà án (Bài 20: khu vực sơ thẩm; cấp tỉnh sơ thẩm, phúc
   thẩm; tối cao giám đốc thẩm, tái thẩm). CHINH_QUYEN: chính quyền địa phương hai cấp, các đơn vị cấp xã, đặc khu ít dân (Bài 21). */
const VAN_BAN = [["Hiến pháp", "Quốc hội"], ["Luật, bộ luật", "Quốc hội"], ["Pháp lệnh", "Uỷ ban thường vụ Quốc hội"], ["Lệnh, quyết định", "Chủ tịch nước"],
  ["Nghị định", "Chính phủ"], ["Quyết định của Thủ tướng Chính phủ", "Thủ tướng Chính phủ"], ["Nghị quyết của Hội đồng Thẩm phán Toà án nhân dân tối cao", "Hội đồng Thẩm phán Toà án nhân dân tối cao"],
  ["Thông tư", "Bộ trưởng"], ["Nghị quyết của Hội đồng nhân dân cấp tỉnh", "Hội đồng nhân dân cấp tỉnh"], ["Quyết định của Uỷ ban nhân dân cấp tỉnh", "Uỷ ban nhân dân cấp tỉnh"],
  ["Nghị quyết của Hội đồng nhân dân cấp xã", "Hội đồng nhân dân cấp xã"], ["Quyết định của Uỷ ban nhân dân cấp xã", "Uỷ ban nhân dân cấp xã"]];
const bac = (t) => { const k = VAN_BAN.findIndex((v) => v[0] === t); assert.ok(k >= 0, "văn bản “" + t + "” không có trong VAN_BAN"); return k; };
const HIEN_PHAP = { bauCu: 18, ungCu: 21 };
const QUYEN_CD = ["bình đẳng nam, nữ", "kiến nghị với cơ quan nhà nước", "tự do kinh doanh trong những ngành nghề mà pháp luật không cấm", "bất khả xâm phạm về chỗ ở",
  "bí mật thư tín, điện thoại, điện tín", "ra nước ngoài"];
const NGHIA_VU_CD = ["nộp thuế", "trung thành với Tổ quốc", "tuân theo Hiến pháp và pháp luật", "học tập", "bảo vệ môi trường"];
const HE_THONG = {
  boPhan: ["Đảng Cộng sản Việt Nam", "Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam", "Mặt trận Tổ quốc Việt Nam"],
  toChuc: ["Công đoàn Việt Nam", "Hội Nông dân Việt Nam", "Đoàn Thanh niên Cộng sản Hồ Chí Minh", "Hội Liên hiệp Phụ nữ Việt Nam", "Hội Cựu chiến binh Việt Nam"],
  dacDiem: ["tính nhất nguyên chính trị", "tính thống nhất", "tính nhân dân"], nhanDan: ["phục vụ lợi ích của nhân dân", "chịu sự giám sát của nhân dân"],
  nguyenTac: ["bảo đảm sự lãnh đạo của Đảng", "quyền lực thuộc về nhân dân", "tập trung dân chủ", "pháp quyền"],
  matTran: "cơ sở chính trị của chính quyền nhân dân", coChe: ["Đảng lãnh đạo", "Nhà nước quản lí", "Nhân dân làm chủ"] };
const NHIEM_KI = "2026 – 2031";
const CO_QUAN = {
  "Quốc hội": { la: "cơ quan đại biểu cao nhất của Nhân dân", quyen: ["quyền lập hiến", "quyền lập pháp"], bau: "cử tri cả nước", nhiemKi: NHIEM_KI },
  "Chủ tịch nước": { la: "người đứng đầu Nhà nước, thay mặt Nhà nước về đối nội và đối ngoại", bau: "Quốc hội" },
  "Thủ tướng Chính phủ": { bau: "Quốc hội" },
  "Chính phủ": { la: "cơ quan hành chính nhà nước cao nhất", quyen: ["quyền hành pháp"], trach: "Quốc hội" },
  "Toà án nhân dân": { la: "cơ quan xét xử, thực hiện quyền tư pháp", quyen: ["quyền tư pháp"] },
  "Viện kiểm sát nhân dân": { la: "thực hành quyền công tố, kiểm sát hoạt động tư pháp" },
  "Hội đồng nhân dân": { la: "cơ quan quyền lực nhà nước ở địa phương", bau: "nhân dân địa phương", trach: "nhân dân địa phương và cơ quan nhà nước cấp trên", nhiemKi: NHIEM_KI,
    chucNang: ["đại diện", "quyết định các vấn đề quan trọng của địa phương", "giám sát"] },
  "Uỷ ban nhân dân": { la: "cơ quan chấp hành của Hội đồng nhân dân", bau: "Hội đồng nhân dân cùng cấp", trach: "Hội đồng nhân dân cùng cấp và cơ quan hành chính nhà nước cấp trên" },
};
const NHIEM_VU = {
  "Quốc hội": ["làm, sửa đổi Hiến pháp, luật", "ngân sách nhà nước", "thành lập bộ", "bầu Chủ tịch nước, Thủ tướng", "bỏ phiếu tín nhiệm", "bãi bỏ văn bản trái Hiến pháp, luật"],
  "Chủ tịch nước": ["công bố Hiến pháp, luật, pháp lệnh", "phong hàm cấp tướng", "tặng thưởng huân chương, huy chương", "nhập, thôi, tước quốc tịch", "tiếp nhận đại sứ",
    "Chủ tịch Hội đồng Quốc phòng và An ninh"],
  "Chính phủ": ["tổ chức thực hiện Hiến pháp, luật, nghị quyết của Quốc hội", "quản lí thống nhất nền hành chính quốc gia"] };
const TOA_AN = { "Toà án nhân dân khu vực": ["sơ thẩm"], "Toà án nhân dân cấp tỉnh": ["sơ thẩm", "phúc thẩm"], "Toà án nhân dân tối cao": ["giám đốc thẩm", "tái thẩm"] };
const CHINH_QUYEN = { cap: ["cấp tỉnh", "cấp xã"], capTinh: ["tỉnh", "thành phố trực thuộc Trung ương"], capXa: { "xã": "nông thôn", "phường": "đô thị", "đặc khu": "khu vực có vị trí quan trọng" }, dacKhuItDan: 1000 };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
const kcDoan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]); };
/* Tế bào đang phân bào: một ellipse (tế bào), một đường nét đứt thẳng đứng (mặt phẳng xích đạo); mỗi NST có một tâm động (circle fill ink)
   và một (NST đơn) hay hai (NST kép, hai đoạn song song) đoạn acc gắn với tâm động đó (khoảng cách từ tâm động tới đoạn dưới 4), mọi đoạn
   acc thuộc đúng một tâm động; mọi tâm động nằm trong tế bào. Cách xếp: “một hàng” (mọi tâm động trên mặt phẳng), “hai hàng” (hai bên mặt
   phẳng, cách 6–30, mỗi tâm động bên trái có một tâm động bên phải cùng độ cao), “hai cực” (cách mặt phẳng trên 40, hai bên bằng nhau, đầu
   tự do của đoạn hướng về mặt phẳng). */
const docTeBao = (svg, at) => {
  const E = tags(svg, "ellipse"); assert.equal(E.length, 1, at + ": một tế bào");
  const [cx, cy, rx, ry] = ["cx", "cy", "rx", "ry"].map((k) => +E[0][k]);
  const mp = tags(svg, "line").filter((l) => l["stroke-dasharray"] && l.x1 === l.x2); assert.equal(mp.length, 1, at + ": một mặt phẳng xích đạo");
  const xMP = +mp[0].x1;
  const tam = tags(svg, "circle").filter((c) => c.fill === "ink").map((c) => [+c.cx, +c.cy]);
  const doan = tags(svg, "line").filter((l) => l.stroke === "acc").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  assert.ok(tam.length >= 2, at + ": có NST");
  const cua = doan.map((d) => { const g = tam.map((t, i) => [i, kcDoan(t, d[0], d[1])]).filter(([, k]) => k < 4); assert.equal(g.length, 1, at + ": mỗi chromatid gắn với đúng một tâm động"); return g[0][0]; });
  const NST = tam.map((t, i) => ({ t, d: doan.filter((_, k) => cua[k] === i) }));
  NST.forEach((n) => { assert.ok(n.d.length === 1 || n.d.length === 2, at + ": NST có một hay hai chromatid"); assert.ok(((n.t[0] - cx) / rx) ** 2 + ((n.t[1] - cy) / ry) ** 2 < 0.8, at + ": NST nằm trong tế bào"); });
  const kep = NST.every((n) => n.d.length === 2), don = NST.every((n) => n.d.length === 1);
  assert.ok(kep || don, at + ": các NST cùng trạng thái");
  if (kep) NST.forEach((n) => { const [a, b] = n.d; assert.ok(a[0][0] === a[1][0] && b[0][0] === b[1][0] && a[0][1] === b[0][1] && a[1][1] === b[1][1], at + ": hai chromatid song song, bằng nhau"); });
  const lech = NST.map((n) => n.t[0] - xMP);
  let hang;
  if (lech.every((d) => Math.abs(d) < 1)) hang = 1;
  else if (lech.every((d) => Math.abs(d) >= 6 && Math.abs(d) <= 30)) {
    const T_ = NST.filter((n) => n.t[0] < xMP), P_ = NST.filter((n) => n.t[0] > xMP);
    assert.ok(T_.length === P_.length && T_.every((a) => P_.some((b) => b.t[1] === a.t[1])), at + ": hai hàng theo từng cặp cùng độ cao"); hang = 2;
  } else {
    assert.ok(lech.every((d) => Math.abs(d) > 40), at + ": NST ở gần mặt phẳng hoặc ở hai cực, không lẫn");
    assert.equal(lech.filter((d) => d < 0).length, lech.filter((d) => d > 0).length, at + ": hai cực có số NST bằng nhau");
    NST.forEach((n) => n.d.forEach((d) => { const tu = Math.hypot(d[0][0] - n.t[0], d[0][1] - n.t[1]) > Math.hypot(d[1][0] - n.t[0], d[1][1] - n.t[1]) ? d[0] : d[1];
      assert.ok(Math.abs(tu[0] - xMP) < Math.abs(n.t[0] - xMP), at + ": đầu tự do của NST hướng về mặt phẳng xích đạo"); }));
    hang = 0;
  }
  chuHinh(svg, at); daDoc.add(svg);
  return { so: NST.length, kep, hang };
};
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const same = (p, q, e = 0.6) => dist(p, q) < e;
/* Cấu tạo virus có vỏ ngoài: vỏ ngoài là một đường tròn ink không tô; mỗi gai là một đoạn muted (nét 2) đi từ vỏ ngoài ra, đầu ngoài có chấm
   acc; vỏ capsid là một đa giác (polygon) nằm trong vỏ ngoài; lõi là một đường gấp khúc acc nằm trong vỏ capsid. Mỗi nhãn (k) có một đường
   dẫn muted (nét 1) đi từ cạnh trái của nhãn tới đúng một bộ phận (chấm đầu gai, đường tròn, cạnh của đa giác, một điểm của lõi). Trả
   { "(k)": bộ phận }. */
const docVirus = (svg, at) => {
  const ngoai = tags(svg, "circle").filter((c) => c.stroke === "ink" && c.fill === "none"); assert.equal(ngoai.length, 1, at + ": một vỏ ngoài");
  const C = [+ngoai[0].cx, +ngoai[0].cy], R = +ngoai[0].r;
  const dauGai = tags(svg, "circle").filter((c) => c.fill === "acc").map((c) => [+c.cx, +c.cy]);
  const gai = tags(svg, "line").filter((l) => l.stroke === "muted" && +l["stroke-width"] >= 2).map(ends);
  assert.ok(gai.length >= 6 && gai.length === dauGai.length, at + ": các gai đều có đầu tròn");
  gai.forEach((g) => { const [trong, ngoai_] = dist(g[0], C) < dist(g[1], C) ? g : [g[1], g[0]];
    assert.ok(Math.abs(dist(trong, C) - R) < 0.6 && dist(ngoai_, C) > R + 6 && dauGai.some((p) => same(p, ngoai_)), at + ": gai mọc từ vỏ ngoài ra, đầu ngoài có chấm"); });
  const da = tags(svg, "polygon"); assert.equal(da.length, 1, at + ": một vỏ capsid");
  const P = diem(da[0].points); assert.ok(P.length >= 5 && P.every((p) => dist(p, C) < R - 6), at + ": vỏ capsid nằm trong vỏ ngoài");
  const loi = tags(svg, "polyline").filter((p) => p.stroke === "acc"); assert.equal(loi.length, 1, at + ": một lõi");
  const L = diem(loi[0].points), phia = (p) => P.map((a, i) => { const b = P[(i + 1) % P.length]; return Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])); });
  assert.ok(L.every((p) => { const s = phia(p); return s.every((v) => v === s[0]); }), at + ": lõi nằm trong vỏ capsid");
  const nhan = texts(svg).filter((t) => /^\(\d\)$/.test(t.t)), dan = tags(svg, "line").filter((l) => l.stroke === "muted" && +l["stroke-width"] < 2).map(ends);
  assert.equal(dan.length, nhan.length, at + ": mỗi nhãn một đường dẫn");
  const bo = {};
  nhan.forEach((t) => {
    const d = dan.filter(([a]) => same(a, [t.at[0] - 4, t.at[1] - 5], 1)); assert.equal(d.length, 1, at + ": nhãn " + t.t + " có một đường dẫn bắt đầu ở cạnh trái nhãn");
    const p = d[0][1], cua = [];
    if (dauGai.some((g) => same(g, p))) cua.push("gai");
    if (Math.abs(dist(p, C) - R) < 0.6) cua.push("vỏ ngoài");
    if (P.some((a, i) => kcDoan(p, a, P[(i + 1) % P.length]) < 0.6)) cua.push("vỏ capsid");
    if (L.some((a) => same(a, p))) cua.push("lõi");
    assert.equal(cua.length, 1, at + ": đường dẫn của nhãn " + t.t + " chỉ vào đúng một bộ phận"); bo[t.t] = cua[0];
  });
  assert.deepEqual(Object.values(bo).sort(), ["gai", "lõi", "vỏ capsid", "vỏ ngoài"], at + ": bốn nhãn chỉ bốn bộ phận khác nhau");
  chuHinh(svg, at); daDoc.add(svg);
  return bo;
};
/* Các ô (rect) có đúng một dòng chữ nằm trong ô; ô viền nét đứt là ô (?). Mũi tên: đoạn muted và đầu mũi tên (tam giác) có trọng tâm gần
   cuối đoạn; đầu đoạn nằm trên cạnh của một ô, đỉnh mũi tên (điểm của tam giác xa đầu đoạn nhất) nằm trên cạnh của một ô khác. Trả các ô
   (có chữ) và các mũi tên [ô đi, ô đến, đoạn]. */
const docO = (svg, at, chuNgoai = () => false) => {
  const O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, che: !!r["stroke-dasharray"] })), T = texts(svg);
  O.forEach((o) => { const t = T.filter((u) => u.at[0] > o.x && u.at[0] < o.x + o.w && u.at[1] > o.y && u.at[1] < o.y + o.h); assert.equal(t.length, 1, at + ": mỗi ô một dòng chữ"); o.t = t[0].t;
    assert.equal(o.che, o.t === "(?)", at + ": ô (?) và chỉ ô (?) viền nét đứt"); });
  assert.ok(T.every((t) => O.some((o) => o.t === t.t) || chuNgoai(t)), at + ": không có chữ lạ ngoài ô");
  return O;
};
const docMuiTen = (svg, O, at) => {
  const trenCanh = (p, o) => p[0] >= o.x - 0.6 && p[0] <= o.x + o.w + 0.6 && p[1] >= o.y - 0.6 && p[1] <= o.y + o.h + 0.6
    && (Math.abs(p[0] - o.x) < 0.6 || Math.abs(p[0] - o.x - o.w) < 0.6 || Math.abs(p[1] - o.y) < 0.6 || Math.abs(p[1] - o.y - o.h) < 0.6);
  const L = tags(svg, "line").filter((l) => l.stroke === "muted").map(ends), D = tags(svg, "polygon").map((p) => diem(p.points));
  assert.equal(L.length, D.length, at + ": mỗi mũi tên một đầu mũi tên");
  return L.map(([a, b]) => {
    const dau = D.filter((d) => dist([sum(d.map((p) => p[0])) / d.length, sum(d.map((p) => p[1])) / d.length], b) < 6); assert.equal(dau.length, 1, at + ": đầu mũi tên ở cuối đoạn");
    const tip = dau[0].reduce((x, p) => (dist(p, a) > dist(x, a) ? p : x));
    const tu = O.filter((o) => trenCanh(a, o)), den = O.filter((o) => trenCanh(tip, o));
    assert.ok(tu.length === 1 && den.length === 1 && tu[0] !== den[0], at + ": mũi tên đi từ cạnh một ô tới cạnh ô khác"); return [tu[0], den[0], [a, b]];
  });
};
/* Chuỗi các giai đoạn: các ô nối bằng mũi tên thành một chuỗi (đúng một ô không có mũi tên đi vào). Trả chữ của các ô theo chiều mũi tên. */
const docChuoi = (svg, at) => {
  const O = docO(svg, at), canh = docMuiTen(svg, O, at);
  const dau = O.filter((o) => !canh.some(([, d]) => d === o)); assert.equal(dau.length, 1, at + ": một ô đầu chuỗi");
  const c = [dau[0]]; while (c.length < O.length) { const k = canh.filter(([t]) => t === c[c.length - 1]); assert.equal(k.length, 1, at + ": các ô nối thành một chuỗi"); c.push(k[0][1]); }
  assert.equal(new Set(c).size, O.length, at + ": chuỗi đi qua mọi ô");
  chuHinh(svg, at); daDoc.add(svg);
  return c.map((o) => o.t);
};
/* Sơ đồ cây: ô gốc ở trên cùng; một đường dọc (thân) đi từ cạnh dưới ô gốc xuống; mỗi ô con nối với thân bằng một đoạn ngang tới giữa cạnh
   trái của ô con. Trả { goc, con } (chữ của các ô con từ trên xuống). */
const docCay = (svg, at) => {
  const O = docO(svg, at).sort((a, b) => a.y - b.y), [goc, ...con] = O, L = tags(svg, "line").map(ends);
  const than = L.filter(([a, b]) => a[0] === b[0]); assert.equal(than.length, 1, at + ": một thân dọc");
  const xt = than[0][0][0], [t1, t2] = than[0].map((p) => p[1]).sort((a, b) => a - b);
  assert.ok(t1 === goc.y + goc.h && xt > goc.x && xt < goc.x + goc.w, at + ": thân đi từ cạnh dưới ô gốc");
  con.forEach((o) => { const cy = o.y + o.h / 2;
    assert.ok(L.some(([a, b]) => a[1] === cy && b[1] === cy && Math.min(a[0], b[0]) === xt && Math.max(a[0], b[0]) === o.x), at + ": ô “" + o.t + "” nối với thân");
    assert.ok(cy >= t1 && cy <= t2, at + ": thân đi tới ô “" + o.t + "”"); });
  assert.equal(L.length, 1 + con.length, at + ": không có đoạn thừa");
  chuHinh(svg, at); daDoc.add(svg);
  return { goc: goc.t, con: con.map((o) => o.t) };
};
/* Sơ đồ bầu: mũi tên đi từ ô bên bầu tới ô bên được bầu; mỗi mũi tên có đúng một chữ “bầu” gần nhất (cách trung điểm của đoạn dưới 30), mỗi
   chữ “bầu” thuộc một mũi tên. Trả các cặp [bên bầu, bên được bầu]. */
const docBau = (svg, at) => {
  const O = docO(svg, at, (t) => t.t === "bầu"), canh = docMuiTen(svg, O, at), nhan = texts(svg).filter((t) => t.t === "bầu");
  assert.equal(nhan.length, canh.length, at + ": mỗi mũi tên một chữ “bầu”");
  const giua = (t) => { const h = hopChu(t); return [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; };
  const cua = canh.map(([, , [a, b]]) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = nhan.map((t) => dist(giua(t), m)), i = k.indexOf(Math.min(...k)); assert.ok(k[i] < 30, at + ": chữ “bầu” gần mũi tên"); return i; });
  assert.equal(new Set(cua).size, canh.length, at + ": mỗi mũi tên một chữ “bầu” riêng");
  chuHinh(svg, at); daDoc.add(svg);
  return canh.map(([u, v]) => [u.t, v.t]);
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2 (Sinh học Đề 1, 2), kt1, kt2 (GDKT&PL Đề 1, 2); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa
   chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "2n = 14. Một tinh bào sơ cấp", right: (q) => {
    const [n2] = so(q.q, "2n = #."), n = n2 / 2; coX(q, "4 tinh trùng", "n = " + n2 + " : 2 = " + n, "4 · " + n + " = " + 4 * n); return 4 * n; } },
  { id: "sh1", has: "một tế bào sinh dục đang phân chia như hình bên", right: (q) => {
    const h = docTeBao(q.svg, "kì sau II"), [n2] = so(q.q, "2n = #,");
    const hop = Object.keys(KI).filter((k) => KI[k].kep === h.kep && KI[k].hang === h.hang && KI[k].so(n2) === h.so); assert.equal(hop.length, 1, "đúng một kì hợp với hình");
    q.o.forEach((o) => assert.ok(Object.keys(KI).some((k) => k.toLowerCase() === o.toLowerCase()), "lựa chọn là một kì trong KI: " + o));
    coX(q, "Mỗi cực nhận " + h.so / 2 + " NST đơn, tổng cộng " + h.so, "kì sau của nguyên phân có " + KI["kì sau của nguyên phân"].so(n2) + " NST đơn");
    return q.o.find((o) => o.toLowerCase() === hop[0].toLowerCase()); } },
  { id: "sh1", has: "Pha tiềm phát kéo dài 40 phút", right: (q) => {
    const [n0] = so(q.q, "Cấy # tế bào"), [tre] = so(q.q, "kéo dài # phút"), [g] = so(q.q, "thời gian thế hệ # phút"), [gio, phut] = so(q.q, "Sau # giờ # phút");
    const t = gio * 60 + phut - tre, k = t / g; assert.ok(Number.isInteger(k), "số thế hệ nguyên"); const N = n0 * 2 ** k;
    coX(q, "còn " + t + " phút", "n = " + t + " : " + g + " = " + k, vn(n0) + " · 2" + mu(k) + " = " + vn(n0) + " · " + 2 ** k + " = " + vn(N)); return N; } },
  { id: "sh1", has: "Bạn Ngân ghi lại bốn nhận xét", right: (q) => {
    const [a, b, c, d] = q.o;
    assert.ok(/^Vi khuẩn lam dùng năng lượng ánh sáng và CO₂ nên thuộc kiểu quang tự dưỡng\.$/.test(a) && /^Nấm mốc .* tự tạo chất hữu cơ từ CO₂/.test(b)
      && /^Vi khuẩn lactic dùng đường .* làm cả nguồn năng lượng lẫn nguồn carbon\.$/.test(c) && /^Vi sinh vật quang dị dưỡng lấy CO₂ làm nguồn carbon duy nhất\.$/.test(d), "các ý");
    coX(q, "(" + SINH_VAT["vi khuẩn lactic"] + ")");
    return [SINH_VAT["vi khuẩn lam"] === "quang tự dưỡng", SINH_VAT["nấm mốc"].endsWith("tự dưỡng"), SINH_VAT["vi khuẩn lactic"] === DINH_DUONG("chất hữu cơ", "chất hữu cơ"),
      DINH_DUONG("ánh sáng", "CO₂") === "quang dị dưỡng"]; } },
  { id: "sh1", has: "các số (1)–(4) chỉ bộ phận của một virus", right: (q) => {
    const bo = docVirus(q.svg, "cấu tạo virus"), k = Object.keys(bo).find((t) => bo[t] === "gai");
    assert.deepEqual(q.o.map((o) => o.replace("Bộ phận ", "")).sort(), Object.keys(bo).sort(), "bốn lựa chọn là bốn nhãn của hình");
    coX(q, "Bộ phận " + k + " là các gai glycoprotein"); return "Bộ phận " + k; } },
  { id: "sh1", has: "bạn Thư ghi lại bốn ý sau", right: (q) => {
    // ý a: khoảng kích thước của sách đổi ra µm (1 µm = 1 000 nm)
    const [a, b, c, d] = q.o, [u, v] = so(a, "có kích thước từ # nm đến # nm"), [um] = so(a, "nhỏ hơn # µm");
    assert.ok(/^Mọi nhóm sinh vật, kể cả vi khuẩn, đều có thể bị virus kí sinh\.$/.test(b) && /lớn nhất cũng chỉ gồm khoảng vài gene\.$/.test(c) && /mới biết khoảng vài chục loại virus\.$/.test(d), "các ý");
    coX(q, "đa số dài từ " + VIRUS.kichThuoc[0] + " nm đến " + VIRUS.kichThuoc[1] + " nm, tức là từ " + vn(VIRUS.kichThuoc[0] / 1000) + " µm đến " + vn(VIRUS.kichThuoc[1] / 1000) + " µm",
      "chỉ có " + VIRUS.geneIt + " gene", vn(VIRUS.geneNhieu) + " gene", vn(VIRUS.soLoai) + " loại");
    return [u === VIRUS.kichThuoc[0] && v === VIRUS.kichThuoc[1] && VIRUS.kichThuoc[1] / 1000 < um, VIRUS.kiSinhMoiNhom, VIRUS.geneNhieu < 10, VIRUS.soLoai < 100]; } },
  { id: "sh1", has: "một thể thực khuẩn xâm nhập vào một tế bào vi khuẩn", essay: (q) => {
    const [k] = so(q.q, "giải phóng # thể thực khuẩn mới"), [pc] = so(q.q, "chỉ #% số thể thực khuẩn"), l2 = k * k, vo = 1 + k, vao = (k * pc) / 100, l2c = vao * k;
    assert.ok(Number.isInteger(vao), "số thể thực khuẩn xâm nhập được là số nguyên");
    coThang(q, "1 · " + k + " = " + k, k + " · " + k + " = " + vn(l2), "1 + " + k + " = " + vo, k + " · " + pc + "% = " + vao, vao + " · " + k + " = " + vn(l2c));
    coX(q, k + " · " + k + " = " + vn(l2), "1 + " + k + " = " + vo, vao + " · " + k + " = " + vn(l2c));
    assert.equal(dapSo(q), "a) " + vn(l2) + "; b) " + vo + " tế bào; c) " + vn(l2c)); } },
  { id: "sh1", has: "Trong ba loại virus cúm A, B và C", right: (q) => { assert.deepEqual(CUM.loai, ["A", "B", "C"]); return "Virus cúm " + CUM.daiDich; } },
  { id: "sh1", has: "phòng tránh HIV/AIDS", right: (q) => {
    const [a, b, c, d] = q.o;
    assert.ok(/bơm kim tiêm dùng chung/.test(a) && /đã có vaccine phòng HIV/.test(b) && /tử vong do chính HIV/.test(c) && /thuốc kháng virus .* vẫn phải điều trị lâu dài, vì thuốc mới chỉ ngăn HIV nhân lên\.$/.test(d), "các ý");
    coX(q, HIV.tuVong, "chỉ " + HIV.thuoc); return [HIV.lay.includes("máu"), HIV.coVaccine, HIV.tuVong === "HIV", HIV.thuoc === "ngăn virus nhân lên"]; } },
  { id: "sh1", has: "gai H của virus cúm có 16 phân nhóm", right: (q) => {
    const [h] = so(q.q, "có # phân nhóm (H1"), [nn] = so(q.q, "gai N có # phân nhóm"); assert.ok(h === CUM.H && nn === CUM.N, "số phân nhóm theo sách");
    coX(q, h + " · " + nn + " = " + h * nn); return h * nn; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "cây lúa (2n = 24) nguyên phân liên tiếp 3 lần", right: (q) => {
    const [n2] = so(q.q, "(2n = #)"), [k] = so(q.q, "liên tiếp # lần"); coX(q, "2" + mu(k) + " · " + n2 + " = " + 2 ** k * n2); return 2 ** k * n2; } },
  { id: "sh2", has: "gà trống (2n = 78) nguyên phân liên tiếp 4 lần", right: (q) => {
    const [k] = so(q.q, "liên tiếp # lần"), tb = 2 ** k; coX(q, "2" + mu(k) + " = " + tb, tb + " · 4 = " + 4 * tb); return 4 * tb; } },
  { id: "sh2", has: "Ở kì giữa II của giảm phân, các NST sắp xếp", right: (q) => {
    assert.ok(KI["kì giữa của giảm phân II"].kep); return q.o.find((o) => o.startsWith(KI["kì giữa của giảm phân II"].hang === 1 ? "Thành một hàng" : "Thành hai hàng")); } },
  { id: "sh2", has: "Kết thúc giảm phân I, mỗi tế bào con", right: (q) => {
    // giảm phân I chia đôi bộ NST kép của kì sau I cho hai tế bào con
    const kep = KI["kì sau của giảm phân I"].kep; return q.o.find((o) => /giảm một nửa/.test(o) && (kep ? /trạng thái kép/ : /trạng thái đơn/).test(o)); } },
  { id: "sh2", has: "Dựa vào độ pH của môi trường", right: (q) => {
    assert.ok(q.o.includes(hoa(NHIET[0]) + ", " + NHIET[1] + " và " + NHIET[2]), "có lựa chọn là các nhóm theo nhiệt độ"); return hoa(PH[0]) + ", " + PH[1] + " và " + PH[2]; } },
  { id: "sh2", has: "Sơ đồ bên cho thấy năm giai đoạn", right: (q) => {
    const c = docChuoi(q.svg, "giai đoạn nhân lên"), k = c.indexOf("(?)"); assert.ok(k >= 0, "có ô (?)");
    c.forEach((t, i) => i === k || assert.equal(t, GIAI_DOAN[i], "ô thứ " + (i + 1) + " theo GIAI_DOAN"));
    q.o.slice(1).forEach((o) => assert.ok(!GIAI_DOAN.includes(o), "lựa chọn sai không là giai đoạn nhân lên: " + o));
    coX(q, GIAI_DOAN.map((t) => t.toLowerCase()).join(" → ")); return GIAI_DOAN[k]; } },
  { id: "sh2", has: "làm enzyme ở gai N của virus cúm mất tác dụng", right: (q) => {
    // thuốc nhắm vào gai N: ý a đúng khi gai N là gai bám vào tế bào, ý b đúng khi gai N là gai giải phóng virus mới
    const [a, b, c, d] = q.o;
    assert.ok(/^Thuốc này ngăn không cho virus cúm bám vào các tế bào/.test(a) && /^Thuốc này làm các virus cúm mới khó được giải phóng ra khỏi tế bào bị nhiễm/.test(b)
      && /không bao giờ mắc cúm nữa\.$/.test(c) && /^Dùng thuốc sớm/.test(d), "các ý");
    coX(q, "nhờ các gai nhóm " + CUM.gaiBam, "gai " + CUM.gaiGiaiPhong + " là enzyme giúp giải phóng virus mới");
    return [CUM.gaiBam === "N", CUM.gaiGiaiPhong === "N", null, null]; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "một quyết định của Thủ tướng Chính phủ và một thông tư", right: (q) => {
    const cao = VAN_BAN[Math.min(bac("Quyết định của Thủ tướng Chính phủ"), bac("Thông tư"))][0]; return q.o.find((o) => o.startsWith(cao + ", vì có hiệu lực pháp lí cao hơn")); } },
  { id: "kt1", has: "anh Thành (23 tuổi) nói mình muốn ứng cử", right: (q) => {
    // ý kiến kia nêu một tuổi ứng cử khác Hiến pháp; đáp án theo tuổi của anh Thành so với tuổi bầu cử, ứng cử của Hiến pháp
    const [tuoi] = so(q.q, "anh Thành (# tuổi)"), [sai] = so(q.q, "phải đủ # tuổi mới được ứng cử"), bau = tuoi >= HIEN_PHAP.bauCu, ung = tuoi >= HIEN_PHAP.ungCu;
    assert.ok(sai !== HIEN_PHAP.ungCu && tuoi < sai, "ý kiến kia nêu tuổi ứng cử khác Hiến pháp, anh Thành chưa tới tuổi đó");
    coX(q, "đủ " + HIEN_PHAP.bauCu + " tuổi trở lên có quyền bầu cử, đủ " + HIEN_PHAP.ungCu + " tuổi trở lên có quyền ứng cử", "Anh Thành " + tuoi + " tuổi");
    const loai = (o) => (/đã đủ tuổi ứng cử/.test(o) ? "ung" : /^Ý kiến kia đúng/.test(o) ? "theoYKien" : /chỉ có quyền bầu cử, chưa có quyền ứng cử/.test(o) ? "bau" : "khong");
    assert.equal(new Set(q.o.map(loai)).size, 4, "bốn lựa chọn là bốn trường hợp");
    return q.o.find((o) => loai(o) === (ung ? "ung" : bau ? "bau" : "khong")); } },
  { id: "kt1", has: "Chị gái của Minh thường tự ý mở điện thoại", essay: (q) => {
    assert.ok(/^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q) && /^Bài gợi ý: a\) .+ b\) .+$/s.test(q.x), "lời dặn, bài gợi ý có hai ý a), b)");
    coThang(q, QUYEN_CD[4], "đời sống riêng tư, bí mật cá nhân", "nhờ bố mẹ"); coX(q, QUYEN_CD[4], "đời sống riêng tư, bí mật cá nhân", "nhờ bố mẹ"); } },
  { id: "kt1", has: "trực thuộc Mặt trận Tổ quốc Việt Nam theo sách", right: (q) => {
    const c = docCay(q.svg, "Mặt trận Tổ quốc"), k = c.con.indexOf("(?)"); assert.equal(c.goc, HE_THONG.boPhan[2], "ô gốc là Mặt trận Tổ quốc Việt Nam");
    assert.equal(c.con.length, HE_THONG.toChuc.length, "năm ô con"); c.con.forEach((t, i) => i === k || assert.equal(t, HE_THONG.toChuc[i], "ô theo thứ tự của sách"));
    q.o.slice(1).forEach((o) => assert.ok(!HE_THONG.toChuc.includes(o), "lựa chọn sai không là tổ chức chính trị – xã hội trực thuộc Mặt trận: " + o));
    return HE_THONG.toChuc[k]; } },
  { id: "kt1", has: "Bạn Khuê nhận xét về việc này", right: (q) => {
    // ý a: chính quyền xã thuộc Nhà nước, Mặt trận Tổ quốc xã thuộc Mặt trận (hai bộ phận khác nhau); ý c: hai hội là tổ chức chính trị – xã hội
    const [a, b, c, d] = q.o;
    assert.ok(/^Uỷ ban nhân dân xã và Mặt trận Tổ quốc xã đều là tổ chức trong hệ thống chính trị, nhưng thuộc hai bộ phận khác nhau\.$/.test(a)
      && /biểu hiện của tính thống nhất\.$/.test(b) && /^Hội Cựu chiến binh, Hội Nông dân xã không thuộc hệ thống chính trị/.test(c)
      && /Mặt trận Tổ quốc xã không cần tham gia vận động người dân\.$/.test(d), "các ý");
    coX(q, "Hội Cựu chiến binh, Hội Nông dân là tổ chức chính trị – xã hội trực thuộc " + HE_THONG.boPhan[2]);
    return [HE_THONG.boPhan.includes("Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam") && HE_THONG.boPhan.includes("Mặt trận Tổ quốc Việt Nam"), HE_THONG.dacDiem.includes("tính thống nhất"),
      !["Hội Cựu chiến binh Việt Nam", "Hội Nông dân Việt Nam"].every((t) => HE_THONG.toChuc.includes(t)), null]; } },
  { id: "kt1", has: "Theo Hiến pháp, Quốc hội là", right: () => CO_QUAN["Quốc hội"].la },
  { id: "kt1", has: "nhiệm vụ nào sau đây là của Chủ tịch nước", right: (q) => {
    const v = hoa(NHIEM_VU["Chủ tịch nước"][0]); q.o.slice(1).forEach((o) => assert.ok(!NHIEM_VU["Chủ tịch nước"].some((t) => o.toLowerCase().includes(t.toLowerCase())), "lựa chọn sai không là nhiệm vụ của Chủ tịch nước: " + o)); return v; } },
  { id: "kt1", has: "Bạn Vy lập bảng ôn tập", right: (q) => {
    const [a, b, c, d] = q.o, co = (cq, viec) => NHIEM_VU[cq].some((v) => v.includes(viec));
    assert.ok(/^Quốc hội quyết định việc thành lập các bộ của Chính phủ\.$/.test(a) && /^Quốc hội có thể bãi bỏ một văn bản của Chính phủ trái với Hiến pháp, luật\.$/.test(b)
      && /^Chủ tịch nước quyết định .* nhập quốc tịch/.test(c) && /^Quốc hội phong hàm cấp tướng/.test(d), "các ý");
    return [co("Quốc hội", "thành lập bộ"), co("Quốc hội", "bãi bỏ văn bản"), co("Chủ tịch nước", "quốc tịch"), co("Quốc hội", "phong hàm")]; } },
  { id: "kt1", has: "Theo Hiến pháp, Toà án nhân dân là", right: () => CO_QUAN["Toà án nhân dân"].la },
  { id: "kt1", has: "Hội đồng nhân dân chịu trách nhiệm trước những ai", right: (q) => {
    q.o.slice(1).forEach((o) => assert.ok(o !== hoa(CO_QUAN["Hội đồng nhân dân"].trach) && !o.includes(CO_QUAN["Hội đồng nhân dân"].bau), "lựa chọn sai"));
    return hoa(CO_QUAN["Hội đồng nhân dân"].trach); } },
  { id: "kt1", has: "vụ án được Toà án nhân dân khu vực xét xử sơ thẩm", right: (q) => {
    assert.ok(TOA_AN["Toà án nhân dân khu vực"].includes("sơ thẩm")); const cap = Object.keys(TOA_AN).find((t) => TOA_AN[t].includes("phúc thẩm"));
    return q.o.find((o) => o === "Kháng cáo để " + cap + " xét xử phúc thẩm"); } },
  { id: "kt1", has: "Bạn Hưng tìm hiểu về chính quyền địa phương ở tỉnh Q", right: (q) => {
    // ý b: đặc khu C có số người thường trú ghi ở đề bài, so với ngưỡng đặc khu ít dân của sách
    const [a, b, c, d] = q.o, [dan] = so(q.q, "khoảng # người thường trú");
    assert.ok(/^Phường A, xã B và đặc khu C là các đơn vị hành chính cùng một cấp\.$/.test(a) && /^Đặc khu C có Hội đồng nhân dân và Uỷ ban nhân dân giống như phường A\.$/.test(b)
      && /^Uỷ ban nhân dân xã B do người dân trong xã trực tiếp bầu ra\.$/.test(c) && /^Tỉnh Q là đơn vị hành chính cấp tỉnh, cùng cấp với các thành phố trực thuộc Trung ương\.$/.test(d), "các ý");
    coX(q, "dưới " + vn(CHINH_QUYEN.dacKhuItDan) + " người");
    return [["phường", "xã", "đặc khu"].every((t) => t in CHINH_QUYEN.capXa), dan >= CHINH_QUYEN.dacKhuItDan, CO_QUAN["Uỷ ban nhân dân"].bau === "người dân",
      CHINH_QUYEN.capTinh.includes("tỉnh") && CHINH_QUYEN.capTinh.includes("thành phố trực thuộc Trung ương")]; } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "bạn Linh tìm được bốn văn bản", right: (q) => {
    const vb = [...q.q.matchAll(/\((\d)\) (Hội đồng nhân dân|Uỷ ban nhân dân) (tỉnh|xã) [A-Z] ra một (nghị quyết|quyết định)/g)].map((m) => ({ so: m[1], k: bac(hoa(m[4]) + " của " + m[2] + " cấp " + m[3]) }));
    assert.equal(vb.length, 4, "bốn văn bản của chính quyền địa phương");
    const dung = vb.sort((u, v) => u.k - v.k).map((v) => "(" + v.so + ")").join(" → ");
    q.o.slice(1).forEach((o) => assert.ok(o.split(" → ").length === 4 && new Set(o.split(" → ")).size === 4, "lựa chọn là một cách xếp bốn văn bản: " + o));
    coX(q, dung); return dung; } },
  { id: "kt2", has: "Gia đình anh Tiến ở xã B", right: (q) => {
    const [a, b, c, d] = q.o;
    assert.ok(/^Anh Tiến có quyền kiến nghị với chính quyền xã/.test(a) && /không được góp ý .* vì là phụ nữ\.$/.test(b) && /phải nộp thuế/.test(c) && /kể cả hàng pháp luật cấm\.$/.test(d), "các ý");
    return [QUYEN_CD.includes("kiến nghị với cơ quan nhà nước"), !QUYEN_CD.includes("bình đẳng nam, nữ"), NGHIA_VU_CD.includes("nộp thuế"),
      !QUYEN_CD.some((t) => /tự do kinh doanh/.test(t) && /pháp luật không cấm/.test(t))]; } },
  { id: "kt2", has: "gắn bó với nhau theo cơ chế nào", right: (q) => {
    q.o.slice(1).forEach((o) => assert.notEqual(o, HE_THONG.coChe.join(", "))); return HE_THONG.coChe.join(", "); } },
  { id: "kt2", has: "Theo Hiến pháp, Chủ tịch nước là", right: () => CO_QUAN["Chủ tịch nước"].la },
  { id: "kt2", has: "Chính phủ là cơ quan hành chính nhà nước cao nhất và thực hiện", right: (q) => {
    const cua = (o) => Object.keys(CO_QUAN).filter((k) => (CO_QUAN[k].quyen || []).includes(o)); q.o.forEach((o) => assert.equal(cua(o).length, 1, "lựa chọn là quyền của đúng một cơ quan: " + o));
    return q.o.find((o) => cua(o)[0] === "Chính phủ"); } },
  { id: "kt2", has: "Bạn Nhi vẽ sơ đồ bên", right: (q) => {
    const e = docBau(q.svg, "sơ đồ bầu"), co = (u, v) => e.some(([a, b]) => a.toLowerCase() === u.toLowerCase() && b === v);
    e.forEach(([u, v]) => assert.ok(CO_QUAN[v] && CO_QUAN[v].bau.toLowerCase() === u.toLowerCase(), "mũi tên “" + u + " bầu " + v + "” đúng bảng CO_QUAN"));
    const [a, b, c, d] = q.o;
    assert.ok(/^Theo sơ đồ, Quốc hội do cử tri cả nước bầu ra\.$/.test(a) && /^Chủ tịch nước và Thủ tướng Chính phủ đều do Quốc hội bầu\.$/.test(b)
      && /^Chính phủ chịu trách nhiệm trước Chủ tịch nước, không chịu trách nhiệm trước Quốc hội\.$/.test(c) && /bỏ phiếu tín nhiệm đối với Thủ tướng Chính phủ\.$/.test(d), "các ý");
    return [co("cử tri cả nước", "Quốc hội"), co("Quốc hội", "Chủ tịch nước") && co("Quốc hội", "Thủ tướng Chính phủ"), CO_QUAN["Chính phủ"].trach === "Chủ tịch nước",
      NHIEM_VU["Quốc hội"].includes("bỏ phiếu tín nhiệm") && co("Quốc hội", "Thủ tướng Chính phủ")]; } },
  { id: "kt2", has: "Viện kiểm sát nhân dân có chức năng", right: () => CO_QUAN["Viện kiểm sát nhân dân"].la },
  { id: "kt2", has: "Theo sách, Uỷ ban nhân dân là", right: () => CO_QUAN["Uỷ ban nhân dân"].la },
  { id: "kt2", has: "Ông Thắng thua kiện ở Toà án nhân dân cấp tỉnh", right: (q) => {
    const cap = Object.keys(TOA_AN).find((t) => TOA_AN[t].includes("giám đốc thẩm") && TOA_AN[t].includes("tái thẩm")); return q.o.find((o) => o === cap + ", theo thủ tục giám đốc thẩm hoặc tái thẩm"); } },
  { id: "kt2", has: "Hội đồng nhân dân xã V biểu quyết thông qua nghị quyết", right: () => hoa(CO_QUAN["Hội đồng nhân dân"].chucNang[1]) },
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want); assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// bộ đọc hình bắt được hình cố ý vẽ sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg;
  const tb = hinh("một tế bào sinh dục đang phân chia như hình bên"), vr = hinh("các số (1)–(4) chỉ bộ phận"), gd = hinh("Sơ đồ bên cho thấy năm giai đoạn");
  const mt = hinh("trực thuộc Mặt trận Tổ quốc Việt Nam theo sách"), bc = hinh("Bạn Nhi vẽ sơ đồ bên");
  assert.throws(() => docTeBao(tb.replace('<circle cx="236" cy="66"', '<circle cx="250" cy="66"'), "thử"), /tâm động|chromatid/);
  assert.throws(() => docTeBao(tb.replace('<line x1="84" y1="66" x2="108" y2="66"', '<line x1="84" y1="66" x2="60" y2="66"'), "thử"), /mặt phẳng xích đạo/);
  // đường dẫn của nhãn (2) không chạm bộ phận nào; nhãn (4) chỉ cùng bộ phận với nhãn (3)
  const dan = (y) => new RegExp('<line x1="254" y1="' + y + '" x2="([\\d.]+)" y2="([\\d.]+)"'), d3 = dan(79).exec(vr);
  assert.ok(d3 && dan(35).test(vr) && dan(155).test(vr), "thử: có đường dẫn của các nhãn");
  assert.throws(() => docVirus(vr.replace(dan(35), '<line x1="254" y1="35" x2="200" y2="100"'), "thử"), /đúng một bộ phận/);
  assert.throws(() => docVirus(vr.replace(dan(155), '<line x1="254" y1="155" x2="' + d3[1] + '" y2="' + d3[2] + '"'), "thử"), /bốn bộ phận khác nhau/);
  assert.deepEqual(docChuoi(gd, "thử"), ["(?)", ...GIAI_DOAN.slice(1)]);
  assert.throws(() => docChuoi(gd.replace(/<polygon [^>]*>/, ""), "thử"), /đầu mũi tên/);
  assert.deepEqual(docChuoi(gd.replace(">Tổng hợp<", ">@<").replace(">Lắp ráp<", ">Tổng hợp<").replace(">@<", ">Lắp ráp<"), "thử").slice(2, 4), ["Lắp ráp", "Tổng hợp"]);
  assert.throws(() => docCay(mt.replace('<line x1="52" y1="102" x2="72" y2="102" stroke="muted" stroke-width="1.5"/>', ""), "thử"), /nối với thân|đoạn thừa/);
  assert.throws(() => docBau(bc.replace('<text x="228" y="118" font-size="13">bầu</text>', ""), "thử"), /chữ “bầu”/);
  const sai = docBau(bc.replace(">Thủ tướng Chính phủ<", ">Chính phủ<"), "thử");
  assert.ok(sai.some(([u, v]) => u === "Quốc hội" && v === "Chính phủ") && CO_QUAN["Chính phủ"].bau === undefined, "thử: mũi tên “Quốc hội bầu Chính phủ” không có trong bảng CO_QUAN");
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 2025)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/\b(?:19|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: oa, oe, uy không có phụ âm cuối đặt dấu ở nguyên âm sau (hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ)
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (DNA, gene, protein, amino acid, chromatid; “oxy hoá” như sách Sinh học)
SH.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/(?<![\p{L}])(?:gen|alen|ADN|ARN|axit amin|prôtêin|nuclêôtit|crômatit|cromatit|nhiễm sắc tử|vi khuẩn E\. coli|Dolly|hóa)(?![\p{L}])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách hoặc bối cảnh của sách: " + s);
  assert.ok(!/oxi hoá/.test(s), ten.get(q) + ": sách Sinh học 10 viết “oxy hoá”: " + s);
}));
// GDKT&PL: tên Hiến pháp như sách in năm 2026; không số điều, khoản, mức phạt; không cấp huyện, tên cơ quan cũ
KT.kho.forEach((q) => chu(q).forEach((s) => {
  const at = ten.get(q) + ": ";
  assert.ok(!/Hiến pháp năm/.test(s) || /Hiến pháp năm 2013 \(sửa đổi, bổ sung năm 2025\)/.test(s), at + "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025): " + s);
  assert.ok(!/\b(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d/.test(s), at + "không ghi số điều luật, mức phạt: " + s);
  assert.ok(!/(?<![\p{L}])(?:huyện|quận)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
}));
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người (anh K, chị Lan, bạn Tú…), một cơ quan, cơ sở, xã có tên
const TINH_HUONG = [/(?:^|[\s(])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ụ) \p{Lu}/u, /(?:[Cc]ông ty|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Pp]hường|Luật) [A-Z](?![\p{L}])/u, /^(?:Gia đình|Nhóm bạn) (?:của )?(?:chị |anh )?\p{Lu}/u,
  /^Trước một trận bóng đá/, /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");
// GDKT&PL: mọi chỗ ghi “<văn bản> của <cơ quan>” đúng cặp trong VAN_BAN
KT.kho.forEach((q) => chu(q).forEach((s) => [...s.matchAll(/(Pháp lệnh|Nghị định|Thông tư|Nghị quyết|Quyết định|Lệnh) của (Uỷ ban thường vụ Quốc hội|Chính phủ|Chủ tịch nước|Thủ tướng Chính phủ|Bộ trưởng|Hội đồng nhân dân cấp (?:tỉnh|xã)|Uỷ ban nhân dân cấp (?:tỉnh|xã))/g)].forEach((m) => {
  assert.ok(VAN_BAN.some(([v, c]) => c === m[2] && (v === m[1] || v.startsWith(m[1] + " ") || v.split(", ").map((x) => x.toLowerCase()).includes(m[1].toLowerCase()))), ten.get(q) + ": cặp văn bản – cơ quan ban hành không có trong VAN_BAN: " + m[0]);
})));
// GDKT&PL: nhiệm kì ghi như sách (khoá bầu năm 2026); câu “<cơ quan> do (được) <bên bầu> bầu” trong lời giải, lựa chọn đúng đúng bảng CO_QUAN
// (cử tri địa phương, cử tri ở địa phương là nhân dân địa phương)
const TEN_CQ = Object.keys(CO_QUAN).sort((a, b) => b.length - a.length);
let soBau = 0;
KT.kho.forEach((q) => {
  chu(q).forEach((s) => [...s.matchAll(/nhiệm kì (\d{4} – \d{4})/g)].forEach((m) => assert.equal(m[1], NHIEM_KI, ten.get(q) + ": nhiệm kì ghi như sách")));
  [q.x].concat(q.type === "mc" ? [q.o[0]] : []).forEach((s) => [...s.matchAll(new RegExp("(" + TEN_CQ.join("|") + ")[^.;:]*? (?:do|được) ([^.;:,]+?) bầu", "g"))].forEach((m) => {
    assert.equal(m[2].replace(/^cử tri (?:ở )?(?=địa phương)/, "nhân dân "), CO_QUAN[m[1]].bau, ten.get(q) + ": bên bầu " + m[1] + " khác bảng CO_QUAN: " + m[0]); soBau++; }));
});

/* ---------- lời dặn, mức độ, ma trận ---------- */
const boDau = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”); chủ đề mới đủ 10 câu ngay trong kho này
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.BAI.filter((b) => !b[3]).forEach(([t]) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề mới dưới 10 câu chấm tự động trong kho: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, chủ đề ghi gọn, trường học khác phạm vi; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề đúng tên bài, tên chương, chủ đề của sách trong mục lục (README của cuốn ở OnUp-Book); chủ đề ghi gọn: mọi từ của chủ đề có
  // trong tên các bài, theo thứ tự
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, c]) => {
      const tenBai = b.map((k) => ml[k]).join(". ");
      if (typeof c === "string") { assert.ok(md.includes(c), m.ma + ": “" + c + "” có trong mục lục"); assert.ok(c.endsWith(t), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách"); }
      else if (c && c.bo) assert.equal(t + c.bo, tenBai, m.ma + ": chủ đề là tên Bài " + b.join(", ") + " bỏ phần “" + c.bo.trim() + "”");
      else if (c && c.gon) {
        const nguon = " " + boDau(tenBai) + " "; let i = 0;
        boDau(t).split(" ").forEach((w) => { const j = nguon.indexOf(" " + w + " ", i); assert.ok(j >= 0, m.ma + ": từ “" + w + "” của chủ đề ghi gọn “" + t + "” có trong tên Bài " + b.join(", ")); i = j + w.length + 1; });
      } else assert.equal(t, tenBai, m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === SH) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(m === SH ? /^Trình bày lời giải\./.test(q.q) : /^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length && le.length * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
  m.le = le.length + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 1);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = file.map((q) => ({ q, k: goc(q.q) }));
  m.kho.forEach((q) => { const cung = deBai.filter((e) => e.k === goc(q.q)); assert.equal(cung.length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)); });
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   12-sinhhoc.js, 9-khtn.js (nguyên phân, giảm phân, vi sinh vật, virus), 12-ktpl.js (cả câu “Lớp 10 · …” của đề thi thử), 9-gdcd.js và hai đề
   cố định của kho giữa kì II cùng môn và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp
   của nhãn chủ đề, cụm chung của đề (CUM: cách hỏi, tên cơ quan, tổ chức, thuật ngữ) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
    "nước cộng hoà xã hội chủ nghĩa việt nam", "hình thức thực hiện pháp luật", "văn bản quy phạm pháp luật", "bao nhiêu", "sau đây",
    "hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "kì giữa của nguyên phân", "tế bào sinh dục", "tế bào sinh dưỡng",
    // thêm ở Phiên N10-ck2-sinhhoc-ktpl: tên cơ quan, tổ chức, thuật ngữ của các bài cuối năm
    "toà án nhân dân", "viện kiểm sát nhân dân", "hội đồng nhân dân", "uỷ ban nhân dân", "mặt trận tổ quốc việt nam", "đảng cộng sản việt nam",
    "chủ tịch nước", "thủ tướng chính phủ", "thể thực khuẩn", "tế bào chủ", "vật chất di truyền", "hệ miễn dịch", "theo sách"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-sinhhoc.js", "9-khtn.js", "12-ktpl.js", "9-gdcd.js"];
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:sinhhoc|ktpl)10-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận) ở mọi đề có sẵn của khối, môn, nên
   xét mọi cặp câu cùng môn của kho này (trừ cặp có câu tự luận nằm cùng một ô rút 1 câu) và cặp câu ôn với câu cùng chủ đề của kho giữa kì II
   (không có câu tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”,
   “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền
   nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn CUM_CHUNG); chuỗi có
   trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với
   DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:phút|giờ|NST|chromatid|tế bào|chủng|m|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["tế bào của", "của nguyên phân", "giảm phân i", "của cơ thể", "loại tế bào", "các tế bào", "tế bào mẹ", "tế bào con", "hai tế bào",
  "một tế bào", "nhiều tế bào", "tế bào phân", "bào phân chia", "nuôi tế bào", "trong môi trường", "tế bào sinh", "thành tế bào", "cơ thể người",
  "thể người bệnh", "có thể tạo", "mặt phẳng xích", "phẳng xích đạo", "ở mặt phẳng", "thoi phân bào", "tế bào gốc", "nst nhân đôi", "và sinh sản",
  "tạo giao tử", "kì đầu của", "giữa của nguyên", "vi khuẩn lactic", "của giảm phân", "nst tương đồng", "cặp nst tương", "vi khuẩn sống",
  "của pháp luật", "quy định của", "theo quy định", "cơ quan có", "quan có thẩm", "có thẩm quyền", "cơ quan nhà", "quan nhà nước", "văn bản quy",
  "bản quy phạm", "quy phạm pháp", "phạm pháp luật", "thực hiện pháp", "hiện pháp luật", "việc pháp luật", "những việc pháp", "làm những việc",
  "nhà nước có", "của nhà nước", "pháp luật quy", "luật quy định", "của hiến pháp", "theo hiến pháp", "hiến pháp năm", "pháp năm 2013",
  "năm 2013 sửa", "2013 sửa đổi", "sửa đổi bổ", "đổi bổ sung", "bổ sung năm", "sung năm 2025", "uỷ ban nhân", "ban nhân dân", "hội đồng nhân",
  "đồng nhân dân", "nhân dân cấp", "của nhân dân", "nhân dân do", "nước cộng hoà", "cộng hoà xã", "hoà xã hội", "xã hội chủ", "hội chủ nghĩa",
  "chủ nghĩa việt", "nghĩa việt nam", "các văn bản", "cá nhân tổ", "nhân tổ chức", "mọi cá nhân", "quy định trong", "của quốc hội", "mà pháp luật",
  "hiến pháp quy", "pháp quy định", "hiến pháp có", "của đất nước", "phải thực hiện", "vì quy định", "được pháp luật", "ban hành loại", "hành loại văn",
  "loại văn bản", "văn bản nào", "được ban hành", "ban hành văn", "hành văn bản", "thẩm quyền ban", "quyền ban hành", "áp dụng pháp", "dụng pháp luật",
  "trong xã hội", "có hiệu lực", "điều pháp luật", "của môi trường", "tế bào được", "nhân dân xã", "tế bào nào", "mỗi tế bào", "tế bào tạo",
  // thêm ở Phiên N10-ck2-sinhhoc-ktpl: tên chủ đề, thuật ngữ chung của các bài virus, vi sinh vật
  "giảm phân ii", "công nghệ tế", "nghệ tế bào", "vi sinh vật", "tế bào chủ", "gây bệnh cho", "tế bào cơ", "hệ miễn dịch", "của hệ miễn",
  "virus nhân lên", "vật chất di", "chất di truyền", "di truyền của", "truyền của virus", "vật chủ của", "chủ của virus",
  // GDKT&PL: chữ của tên cơ quan, tên văn bản, tổ chức và cách nói chung của các bài Hiến pháp, bộ máy nhà nước
  "toà án nhân", "án nhân dân", "nhân dân tối", "dân tối cao", "dân cấp tỉnh", "viện kiểm sát", "kiểm sát nhân", "sát nhân dân", "của hội đồng",
  "thủ tướng chính", "tướng chính phủ", "quyết định của", "định của thủ", "của thủ tướng", "đảng cộng sản", "cộng sản việt", "sản việt nam",
  "hiến pháp luật", "do quốc hội", "theo pháp luật", "các cơ quan", "cơ quan chức", "quan chức năng", "quan trọng của", "của địa phương",
  "nhà nước ở", "nước ở địa", "dân địa phương", "lợi ích của", "thuộc về nhân", "về nhân dân", "đến cơ quan", "ở địa phương",
  // cách nói chung (không phải nội dung riêng của đáp án nào): đã xem ở Phiên N10-ck2-sinhhoc-ktpl
  "của vi khuẩn", "vi khuẩn gây", "khuẩn gây bệnh", "vi khuẩn có", "khuẩn có lợi", "cả vi khuẩn", "vi khuẩn đã", "ngoài tế bào", "số tế bào", "gần như không",
  "và có thể", "có thể có", "cho công dân", "xử lí theo", "bị xử lí", "thực hiện các", "thực hiện quyền", "địa phương và", "đúng pháp luật", "thuộc chức năng", "định của pháp"]);
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[3] && b[0] === q.topic));
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// Đã xem tay (Phiên N10-ck2-sinhhoc-ktpl): sh1#6 (nuôi tế bào cơ của bò thành mô thịt là ứng dụng của công nghệ tế bào động vật) chung cụm
// “tế bào động vật” với đề bài hai câu của kho giữa kì II (nguyên lí, thành tựu của công nghệ tế bào động vật): hai câu đó chỉ gọi tên công nghệ,
// không nói gì về nuôi tế bào để tạo thịt, còn đề bài sh1#6 đã nói đó là tế bào của bò. Thang chấm câu tự luận kt1#10 (đọc trộm tin nhắn) nêu
// quyền bất khả xâm phạm về đời sống riêng tư; kt2#8 hỏi quyền bị xâm phạm khi tự ý vào nhà người khác, có hai lựa chọn mở đầu bằng “Quyền bất
// khả xâm phạm” (về chỗ ở, về thân thể), thang chấm không cho biết là quyền nào.
const DA_XEM = [
  "shgk2#13 → sh1#6: tế bào động",
  "shgk2#13 → sh1#6: bào động vật",
  "shgk2#14 → sh1#6: tế bào động",
  "shgk2#14 → sh1#6: bào động vật",
  "kt1#10 → kt2#8: quyền bất khả",
  "kt1#10 → kt2#8: bất khả xâm",
  "kt1#10 → kt2#8: khả xâm phạm",
  "kt1#10 → kt2#8: xâm phạm về"
];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 24 000”, “là 144”, cụm của đáp án bằng chữ; số không ở vị trí kết quả thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Thành phần nào sau đây có ở mọi loại virus?"), khacK = tim("Theo Hiến pháp, Chủ tịch nước là");
  assert.deepEqual(thuLo([tim("Cấy 1 500 tế bào vi khuẩn"), gia(khac, "Ví dụ: N = 24 000.")]), ["24 000 "]);
  assert.deepEqual(thuLo([tim("gai H của virus cúm có 16 phân nhóm"), gia(khac, "Số chủng là 144.")]), ["144 "]);
  assert.deepEqual(thuLo([tim("gai H của virus cúm có 16 phân nhóm"), gia(khac, "Có 144 chủng.")]), []);
  assert.ok(thuLo([tim("Enzyme này có chức năng gì?"), gia(khac, "Enzyme đó dùng RNA làm khuôn để tạo ra DNA.")]).includes("rna làm khuôn"));
  assert.ok(thuLo([tim("Theo Hiến pháp, Toà án nhân dân là"), gia(khacK, "Toà án là cơ quan xét xử của nước ta.")]).includes("quan xét xử"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, tên văn bản, thuật ngữ, cách nói chuẩn của đề) thay bằng dấu ngăn trước khi so; chuỗi so phải
   có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/sinhhoc-ktpl12-gk2.js): băm mọi chuỗi k từ một lần, chỉ so thật khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), Hh = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } Hh[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return Hh;
  };
  const co = (Hh, h) => { let l = 0, r = Hh.length - 1; while (l <= r) { const m = (l + r) >> 1; if (Hh[m] === h) return true; if (Hh[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const Hh = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(Hh, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
const TU_CHUNG = [...CHU_DE_SH, ...CHU_DE_KT, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "bạn hãy đọc tình huống và trả lời câu hỏi",
  // Sinh học: tên bài, thuật ngữ như sách
  "Sinh học 10", "chu kì tế bào", "kì trung gian", "điểm kiểm soát", "thoi phân bào", "mặt phẳng xích đạo", "cặp NST tương đồng", "tế bào sinh dục sơ khai",
  "tế bào mầm sinh dục", "tinh bào sơ cấp", "noãn sơ cấp", "chromatid không chị em", "công nghệ tế bào thực vật", "công nghệ tế bào động vật", "tế bào gốc phôi",
  "nhân bản vô tính vật nuôi", "nuôi cấy mô", "lai tế bào sinh dưỡng", "nuôi cấy hạt phấn", "vi sinh vật nhân sơ", "vi sinh vật nhân thực", "nuôi cấy không liên tục",
  "pha tiềm phát", "pha luỹ thừa", "thời gian thế hệ", "vi sinh vật khuyết dưỡng", "nhân tố sinh trưởng", "ưa pH trung tính",
  "Một số bệnh do virus và các thành tựu nghiên cứu ứng dụng virus", "các giai đoạn nhân lên của virus", "lõi nucleic acid", "vỏ capsid", "gai glycoprotein",
  "enzyme phiên mã ngược", "phổ vật chủ", "thể thực khuẩn", "chu kì sinh tan", "chu kì tiềm tan", "truyền theo hàng dọc", "truyền theo hàng ngang", "côn trùng chích hút",
  "thuốc kháng virus", "bệnh cơ hội", "vỏ ngoài phospholipid kép", "dụng cụ cắt tỉa",
  // GDKT&PL: tên bài, tên văn bản, cơ quan, thuật ngữ, quy định như sách
  "Giáo dục kinh tế và pháp luật 10", "nước Cộng hoà xã hội chủ nghĩa Việt Nam", "Cộng hoà xã hội chủ nghĩa Việt Nam", "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)",
  "Toà án nhân dân và Viện kiểm sát nhân dân", "Hội đồng nhân dân và Uỷ ban nhân dân", "Quốc hội, Chủ tịch nước và Chính phủ",
  "văn bản quy phạm pháp luật", "Uỷ ban thường vụ Quốc hội", "thực hiện pháp luật", "cơ quan nhà nước có thẩm quyền", "Mặt trận Tổ quốc Việt Nam",
  "Đảng Cộng sản Việt Nam", "Công đoàn Việt Nam", "Hội Nông dân Việt Nam", "Đoàn Thanh niên Cộng sản Hồ Chí Minh", "Hội Liên hiệp Phụ nữ Việt Nam",
  "Hội Cựu chiến binh Việt Nam", "tổ chức chính trị – xã hội", "Đảng lãnh đạo, Nhà nước quản lí, Nhân dân làm chủ", "Toà án nhân dân tối cao",
  "Viện kiểm sát nhân dân tối cao", "Hội đồng Quốc phòng và An ninh", "Luật Tổ chức chính quyền địa phương",
  // GDKT&PL: chữ của Hiến pháp, tên bài (Bài 16–21) mà câu hỏi phải dùng đúng
  "quyền con người, quyền và nghĩa vụ cơ bản của công dân", "kinh tế, văn hoá, xã hội, giáo dục, khoa học, công nghệ, môi trường",
  "quyền bí mật thư tín, điện thoại, điện tín và các hình thức trao đổi thông tin riêng tư khác", "bất khả xâm phạm về đời sống riêng tư, bí mật cá nhân",
  "nền kinh tế thị trường định hướng xã hội chủ nghĩa", "kinh tế nhà nước giữ vai trò chủ đạo", "quyền ứng cử vào Quốc hội, Hội đồng nhân dân",
  "sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí", "sở hữu toàn dân do Nhà nước đại diện chủ sở hữu", "phát triển giáo dục là quốc sách hàng đầu",
  "tiên tiến, đậm đà bản sắc dân tộc, tiếp thu tinh hoa văn hoá nhân loại", "cơ quan đại biểu cao nhất của Nhân dân, cơ quan quyền lực nhà nước cao nhất",
  "cơ quan quyền lực nhà nước ở địa phương", "cơ quan hành chính nhà nước ở địa phương", "cơ quan chấp hành của Hội đồng nhân dân",
  "thực hành quyền công tố, kiểm sát hoạt động tư pháp", "giám đốc thẩm", "quyền lực nhà nước thuộc về nhân dân", "quyền ra nước ngoài",
  "Toà án nhân dân", "Viện kiểm sát nhân dân", "Hội đồng nhân dân", "Uỷ ban nhân dân", "hệ thống chính trị", "theo quy định của pháp luật",
  "đời sống riêng tư, bí mật cá nhân", "cơ sở chính trị của chính quyền nhân dân", "cơ quan chấp hành của Quốc hội", "cơ quan đại biểu cao nhất của Nhân dân",
  "cơ quan hành chính nhà nước cao nhất", "quyền bất khả xâm phạm về chỗ ở", "quyền bất khả xâm phạm về thân thể", "chịu sự giám sát của nhân dân", "nhân dân địa phương và cơ quan nhà nước cấp trên", "quyết định các vấn đề quan trọng của địa phương", "kiểm sát hoạt động tư pháp",
  // GDKT&PL: như kho giữa kì II (tests/sinhhoc-ktpl10-gk2.js)
  "Phần hai Giáo dục pháp luật", "khái niệm, đặc điểm, vai trò của pháp luật", "khái niệm, đặc điểm, vị trí của Hiến pháp",
  "nội dung cơ bản của Hiến pháp về chế độ chính trị", "tính quy phạm phổ biến", "tính quyền lực, bắt buộc chung", "tính xác định chặt chẽ về mặt hình thức",
  "hệ thống pháp luật Việt Nam", "văn bản áp dụng pháp luật", "Nghị quyết của Hội đồng nhân dân cấp", "Quyết định của Uỷ ban nhân dân cấp", "chế định pháp luật",
  "quy phạm pháp luật", "Luật Ban hành văn bản quy phạm pháp luật", "Bộ Giáo dục và Đào tạo", "tuân thủ pháp luật", "thi hành pháp luật", "sử dụng pháp luật",
  "áp dụng pháp luật", "Nhà nước pháp quyền xã hội chủ nghĩa của Nhân dân, do Nhân dân, vì Nhân dân", "giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức",
  "dân chủ trực tiếp và dân chủ đại diện", "Uỷ ban dự thảo Hiến pháp", "Ngày Tuyên ngôn độc lập 2 tháng 9 năm 1945", "đa phương hoá, đa dạng hoá"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
const chuMoi = (q) => chu(q).concat(MON.find((m) => m.kho.includes(q)).DE.map((id) => bank(id).note).filter((nt, i, a) => a.indexOf(nt) === i && bank(q.src).note === nt));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
MON.forEach((m) => console.log(`${m.ten} 10 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 10: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
