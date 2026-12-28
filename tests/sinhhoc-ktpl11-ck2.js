// Kiểm tra ngân hàng Sinh học 11 và GDKT&PL 11 cuối năm của Phiên N11-ck2-sinhhoc-ktpl (data/banks/11-sinhhoc.js, data/banks/11-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng các câu riêng của chủ đề mới), theo mẫu
// tests/sinhhoc-ktpl11-gk2.js (phần chung, bộ đọc sơ đồ một cột, bảng của Bài 14–22 và Bài 9–14) và tests/vatli-hoahoc11-ck2.js (phần ôn
// mang đúng chữ chủ đề của kho giữa kì II, dò lộ với câu cùng chủ đề của kho đó, câu riêng). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm
// và bài gợi ý).
// Sinh học (Bài 14–29, trọng tâm Chương 4, 5): số hạt phấn từ các tế bào mẹ tiểu bào tử, số tinh tử tham gia thụ tinh kép, số tế bào đối cực
// của các túi phôi, số nhiễm sắc thể của con đực sinh ra bằng trinh sinh, số cây con khi nhân giống in vitro; bảng hình thức sinh sản vô
// tính, hữu tính ở động vật (VO_TINH_DV, LOAI_SS, NUOI_PHOI), hormone sinh sản (HORMONE_SS), các cấu trúc của cơ quan sinh sản (CAU_TRUC_SS).
// Hình đọc lại bằng code: sơ đồ một cột các giai đoạn sinh sản hữu tính ở thực vật có hoa, ở người (ô (?) nét đứt), sơ đồ điều hoà sinh tinh
// (vùng dưới đồi, tuyến yên, tinh hoàn; hormone ghi bên mũi tên; nét đứt là ức chế ngược).
// GDKT&PL (Bài 9–21, trọng tâm Bài 15–21): trình tự giải quyết khiếu nại (sơ đồ một cột, KHIEU_NAI), tên luật đúng năm sửa đổi như sách in
// năm 2026 (LUAT, LUAT_NAM), độ tuổi gọi nhập ngũ, tham gia dân quân tự vệ (TUOI_QS; sách không ghi tuổi: câu nào ghi tuổi trong việc bảo vệ
// Tổ quốc thì so với bảng), các quyền tự do (QUYEN_TU_DO), hành vi bị nghiêm cấm của Luật Báo chí (HANH_VI_CAM), tuổi bầu cử, ứng cử (TUOI).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; dấu thanh kiểu sách “hoá”, “thuỷ”, “nhuỵ”; Sinh học: thuật ngữ như sách
// in năm 2026; GDKT&PL: “Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)”, không số điều luật, mức phạt, không cấp huyện, quận, thị xã, tên
// cơ quan cũ; câu tình huống từ một nửa kho), lời dặn (X86: phạm vi, trường học khác phạm vi, một đến ba câu; không ghi số câu, “Có lời
// giải từng câu.”), môn, lịch thi và phạm vi của ck2-l11, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài như mục lục trong README của
// cuốn, tên chương, chủ đề của sách hay tên rút gọn có mọi chữ trong tên các bài; chủ đề ôn mang đúng chữ chủ đề của kho giữa kì II), mỗi
// chủ đề ít nhất 10 câu chấm tự động, câu riêng chỉ ở ô có rút, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không
// lặp kiểu Đ/S, Sinh học ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là
// lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có
// chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề cố
// định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ
// đề của kho giữa kì II (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của 10-sinhhoc.js, 12-sinhhoc.js, 7-khtn.js, 8-khtn.js,
// 10-ktpl.js, 12-ktpl.js, 8-gdcd.js, 9-gdcd.js và hai đề cố định của kho giữa kì II (cặp hai âm tiết chung). Có sách ở ../OnUp-Book thì so
// mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi
// 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/sinhhoc-ktpl11-ck2.js → in MATH OK.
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
   CU_SH, CU_KT: chủ đề ôn (đúng chữ chủ đề của kho giữa kì II); MOI_SH, MOI_KT: chủ đề mới. BAI: chủ đề, các bài của chủ đề, chủ đề ôn
   (true) hay mới, và (nếu có) tên chương, chủ đề của sách mà chủ đề lấy tên (đúng chữ trong mục lục); RUT_GON: tên rút gọn cho vừa mã đề
   “Ôn chủ đề” (tối đa 80 kí tự) và tên các bài đầy đủ trong mục lục; KHONG: bài trong phạm vi không có chủ đề riêng (bài thực hành);
   RIENG: số câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải có (phạm vi, trường học khác phạm vi). */
const CU_SH = ["Khái quát về cảm ứng ở sinh vật. Cảm ứng ở thực vật", "Cảm ứng ở động vật", "Tập tính ở động vật", "Sinh trưởng và phát triển ở sinh vật"];
const MOI_SH = ["Khái quát về sinh sản ở sinh vật. Sinh sản ở thực vật", "Sinh sản ở động vật", "Mối quan hệ giữa các quá trình sinh lí. Ngành nghề liên quan"];
const CU_KT = ["Quyền bình đẳng trước pháp luật. Bình đẳng giới", "Quyền bình đẳng giữa các dân tộc, tôn giáo",
  "Quyền và nghĩa vụ tham gia quản lí nhà nước và xã hội", "Quyền và nghĩa vụ của công dân về bầu cử và ứng cử"];
const MOI_KT = ["Quyền và nghĩa vụ của công dân về khiếu nại, tố cáo", "Quyền và nghĩa vụ của công dân về bảo vệ Tổ quốc", "Một số quyền tự do cơ bản của công dân"];
// tên đầy đủ trong mục lục của các bài có chủ đề mang tên rút gọn hay tên chủ đề của sách
const TEN_BAI_SH = ["Mối quan hệ giữa các quá trình sinh lí trong cơ thể sinh vật", "Một số ngành nghề liên quan đến sinh học cơ thể"];
const TEN_BAI_KT = ["Quyền bình đẳng của công dân trước pháp luật", "Bình đẳng giới trong các lĩnh vực", "Quyền bình đẳng giữa các dân tộc",
  "Quyền bình đẳng giữa các tôn giáo", "Quyền và nghĩa vụ của công dân trong tham gia quản lí nhà nước và xã hội",
  "Quyền bất khả xâm phạm về thân thể và quyền được pháp luật bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm của công dân",
  "Quyền bất khả xâm phạm về chỗ ở của công dân", "Quyền được bảo đảm an toàn và bí mật thư tín, điện thoại, điện tín của công dân",
  "Quyền và nghĩa vụ của công dân về tự do ngôn luận, báo chí và tiếp cận thông tin", "Quyền và nghĩa vụ của công dân về tự do tín ngưỡng và tôn giáo"];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-11", ki: "sh", PHAM_VI: "Sinh học: Bài 14–29, trọng tâm Bài 24–29.", RIENG: 4,
    BAI: [[CU_SH[0], [14, 15], true], [CU_SH[1], [17], true], [CU_SH[2], [18], true], [CU_SH[3], [19, 20, 22], true, "**Chương 3. SINH TRƯỞNG VÀ PHÁT TRIỂN Ở SINH VẬT**"],
      [MOI_SH[0], [24, 25], false], [MOI_SH[1], [27], false], [MOI_SH[2], [28, 29], false]],
    RUT_GON: { [MOI_SH[2]]: TEN_BAI_SH.join(". ") }, KHONG: { 16: /^Thực hành/, 21: /^Thực hành/, 23: /^Thực hành/, 26: /^Thực hành/ },
    NHAC: ["Sinh học 11, Bài 14–29", "bài thực hành", "chỉ kiểm tra đến Bài 25 hoặc Bài 27", "không kiểm tra Chương 5"] },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-11", ki: "kt", PHAM_VI: "GDKT&PL: Bài 9–21, trọng tâm Bài 15–21.", RIENG: 5,
    BAI: [[CU_KT[0], [9, 10], true], [CU_KT[1], [11, 12], true], [CU_KT[2], [13], true], [CU_KT[3], [14], true],
      [MOI_KT[0], [15], false], [MOI_KT[1], [16], false], [MOI_KT[2], [17, 18, 19, 20, 21], false, "Chủ đề 9: Một số quyền tự do cơ bản của công dân"]],
    RUT_GON: { [CU_KT[0]]: TEN_BAI_KT[0] + ". " + TEN_BAI_KT[1], [CU_KT[1]]: TEN_BAI_KT[2] + ". " + TEN_BAI_KT[3], [CU_KT[2]]: TEN_BAI_KT[4] }, KHONG: {},
    NHAC: ["Giáo dục kinh tế và pháp luật 11, Bài 9–21", "Phần lớn là câu tình huống", "chỉ kiểm tra đến Bài 18, Bài 19", "bắt đầu từ Bài 13"] }
];
const CUOI = "thì xem đề cương của trường.";
const ten = new Map(), monCua = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-ck2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-ck2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-ck2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  const rieng = m.kho.filter((q) => q.src === pool.id);
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": câu của kho thuộc hai đề cố định hay là câu riêng");
  assert.equal(rieng.length, m.RIENG, m.ma + ": số câu riêng của đề ngẫu nhiên");
  assert.ok(pool.title === m.ten + " 11 · Cuối năm · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Cuối năm · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  rieng.forEach((q, i) => { ten.set(q, m.ki + "r#" + (i + 1)); monCua.set(q, m); });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "11-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix;
  m.cu.forEach((q) => ten.set(q, q.src.replace(m.ma + "11-gk2-de", m.ki + "gk") + "#" + (cu.questions.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 11, phạm vi của kì thi ghi đúng số bài, bài trọng tâm
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck2-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l11 ghi “" + m.PHAM_VI + "”");
    const [, tu, den, tu2, den2] = /Bài (\d+)–(\d+), trọng tâm Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]), moi = m.BAI.filter((b) => !b[2]).flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở ck2-l11");
    assert.deepEqual([Math.min(...moi), Math.max(...moi)], [+tu2, +den2], m.ma + ": chủ đề mới là các bài trọng tâm ghi ở ck2-l11");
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
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const thuong = (s) => String(s).toLowerCase();

/* ---------- Sinh học: bảng theo sách ----------
   HUONG_DONG: các kiểu hướng động theo tác nhân (Bài 15) và dấu hiệu nhận ra tác nhân trong đề; mọc về phía tác nhân là hướng động dương,
   mọc tránh xa là âm. UNG_DONG: các kiểu ứng động. HORMONE: hormone thực vật (Bài 20), hormone ở động vật (Bài 22: động vật có xương sống,
   côn trùng), hormone sinh sản (Bài 27), viết như sách. TAP_TINH: hai loại tập tính, các dạng tập tính, các hình thức học tập (Bài 18). */
const HUONG_DONG = { sáng: /ánh sáng/, "trọng lực": /trọng lực/, nước: /nguồn nước|chỗ ẩm/, hoá: /muối|phân bón|chất khoáng|kim loại nặng|chất hoá học/, "tiếp xúc": /chạm vào|đụng vào/ };
const tacNhan = (s) => { const k = Object.keys(HUONG_DONG).filter((h) => HUONG_DONG[h].test(s)); assert.equal(k.length, 1, "đề cho đúng một tác nhân của hướng động"); return k[0]; };
const UNG_DONG = ["ứng động sinh trưởng", "ứng động không sinh trưởng", "quang ứng động", "nhiệt ứng động"];
const HORMONE = { "kích thích sinh trưởng": ["auxin", "gibberellin", "cytokinin"], "ức chế sinh trưởng": ["abscisic acid", "ethylene"],
  "động vật có xương sống": ["GH", "thyroxine", "testosterone", "estrogen"], "côn trùng": ["ecdysone", "juvenile"],
  "sinh sản": ["GnRH", "FSH", "LH", "testosterone", "estrogen", "progesterone", "oxytocin"] };
const TAP_TINH = { loai: ["bẩm sinh", "học được"], dang: ["kiếm ăn", "bảo vệ lãnh thổ", "di cư", "sinh sản", "xã hội", "thứ bậc", "hợp tác", "vị tha"] };
/* Sinh sản (Bài 24–27). BAO_TU: mỗi tế bào mẹ tiểu bào tử (2n) giảm phân tạo 4 tiểu bào tử, mỗi tiểu bào tử thành một hạt phấn; TINH_TU:
   mỗi noãn thụ tinh kép cần 2 tinh tử; TUI_PHOI: túi phôi 8 tế bào (Bài 25). GIAI_DOAN_TV, GIAI_DOAN_NGUOI: các giai đoạn của sinh sản hữu
   tính ở thực vật có hoa, ở người theo thứ tự. VO_TINH_DV: bốn hình thức sinh sản vô tính ở động vật, loài sách nêu và dấu hiệu nhận ra
   trong đề; LOAI_SS: thụ tinh trong hay ngoài, đẻ trứng hay đẻ con của các loài mà đề dùng; NUOI_PHOI: phôi được nuôi bằng gì ở mỗi hình
   thức đẻ. HORMONE_SS: nơi tiết, nơi tác động, vai trò của hormone sinh sản (Bài 27); CAU_TRUC_SS: cấu trúc của cơ quan sinh sản. */
const BAO_TU = 4, TINH_TU = 2, TUI_PHOI = { "tế bào trứng": 1, "tế bào kèm": 2, "tế bào nhân cực": 2, "tế bào đối cực": 3 };
const GIAI_DOAN_TV = ["Hình thành hạt phấn và túi phôi", "Thụ phấn và thụ tinh", "Hình thành hạt và quả"];
const GIAI_DOAN_NGUOI = ["Hình thành giao tử", "Thụ tinh", "Phát triển phôi thai", "Đẻ con"];
const VO_TINH_DV = { "phân đôi": { loai: ["hải quỳ", "san hô"], dau: /tách đôi|phân đôi/ }, "nảy chồi": { loai: ["bọt biển", "thuỷ tức"], dau: /chồi/ },
  "phân mảnh": { loai: ["giun dẹp", "bọt biển", "sao biển"], dau: /đứt thành|mảnh/ }, "trinh sinh": { loai: ["ong", "kiến", "rệp"], dau: /trứng (?:không|chưa) (?:được )?thụ tinh/ } };
const LOAI_SS = { "chim bồ câu": ["thụ tinh trong", "đẻ trứng"], "cá chép": ["thụ tinh ngoài", "đẻ trứng"], "ếch đồng": ["thụ tinh ngoài", "đẻ trứng"], "chuột nhắt nhà": ["thụ tinh trong", "đẻ con"] };
const NUOI_PHOI = { "đẻ trứng thai": "noãn hoàng", "đẻ con": "nhau thai" };
const HORMONE_SS = { GnRH: { tiet: "vùng dưới đồi", dich: ["tuyến yên"] }, FSH: { tiet: "tuyến yên", dich: ["ống sinh tinh", "nang trứng"] },
  LH: { tiet: "tuyến yên", dich: ["tế bào kẽ", "nang trứng"] }, testosterone: { tiet: "tế bào kẽ", dich: ["ống sinh tinh"] },
  progesterone: { tiet: "thể vàng", dich: ["tử cung"] }, oxytocin: { tiet: "tuyến yên", dich: ["tử cung"], vai: "co bóp" } };
const CAU_TRUC_SS = { "nang trứng": "lớn lên và chín", "thể vàng": "phần còn lại của nang trứng", "ống sinh tinh": "sinh tinh trùng", "nhau thai": "trao đổi chất giữa mẹ và thai" };

/* ---------- GDKT&PL: bảng theo sách in năm 2026 ----------
   TUOI: tuổi để bầu cử, ứng cử (Hiến pháp), Bài 14. TUOI_QS: sách không ghi tuổi thực hiện nghĩa vụ quân sự; câu nào ghi tuổi trong việc gọi
   nhập ngũ, tham gia dân quân tự vệ thì so với độ tuổi của Luật Nghĩa vụ quân sự (gọi nhập ngũ từ đủ 18 đến hết 25 tuổi; đến hết 27 tuổi
   với người được tạm hoãn để học cao đẳng, đại học) và Luật Dân quân tự vệ (nam từ đủ 18 đến hết 45 tuổi, nữ đến hết 40 tuổi).
   KHIEU_NAI: các bước giải quyết một khiếu nại mà sơ đồ vẽ (Luật Khiếu nại: quyền của người khiếu nại, Bài 15); VIEC_KHAC_KN: việc không
   thuộc trình tự đó. HANH_VI_CAM: một số hành vi bị nghiêm cấm của Luật Báo chí (Bài 20), chữ trong đề và chữ của sách. QUYEN_TU_DO: các
   quyền tự do của Chủ đề 9 gọi tên trong đề. */
const TUOI = { bauCu: 18, ungCu: 21 };
const TUOI_QS = { nhapNgu: [18, 25], hoanHoc: 27, danQuan: [18, 45] };
const KHIEU_NAI = ["Gửi đơn tới người có thẩm quyền", "Nhận thông báo đơn được thụ lí", "Nhận quyết định giải quyết khiếu nại", "Chưa đồng ý: khiếu nại lần hai, khởi kiện"];
const VIEC_KHAC_KN = ["Đăng nội dung khiếu nại lên mạng xã hội", "Tố cáo người đã ra quyết định", "Tự ý ngừng chấp hành quyết định"];
const HANH_VI_CAM = [
  { nhan: "Tiết lộ bí mật cá nhân, bí mật gia đình", sach: "Tiết lộ thông tin thuộc danh mục bí mật nhà nước, bí mật cá nhân, bí mật gia đình", dau: /bệnh tình|đời tư|chuyện riêng/ },
  { nhan: "Xuyên tạc lịch sử dân tộc", sach: "Xuyên tạc lịch sử, phủ nhận thành tựu cách mạng", dau: /lịch sử/ },
  { nhan: "Gây chia rẽ giữa các tầng lớp nhân dân", sach: "Gây chia rẽ giữa các giai cấp, tầng lớp nhân dân", dau: /chia rẽ/ },
  { nhan: "Đăng tin chống Nhà nước", sach: "Đăng, phát thông tin chống Nhà nước", dau: /chống phá|chống Nhà nước/ }];
const QUYEN_TU_DO = { "bất khả xâm phạm về": ["thân thể", "chỗ ở"], "tự do": ["ngôn luận", "báo chí", "tín ngưỡng", "kinh doanh", "cơ bản"] };
// LUAT, CO_QUAN: tên luật, cơ quan mà kho dùng, viết như sách in năm 2026 (có OnUp-Book thì đối chiếu với chữ của cuốn); LUAT_NAM: tên có năm
// ban hành, sửa đổi đúng như sách in năm 2026 (đề ghi năm của luật thì phải ghi đủ như vậy)
const LUAT = ["Hiến pháp", "Luật Khiếu nại", "Luật Tố cáo", "Luật Nghĩa vụ quân sự", "Luật Quốc phòng", "Luật An ninh quốc gia", "Luật Báo chí",
  "Luật Tiếp cận thông tin", "Luật Tín ngưỡng, tôn giáo", "Bộ luật Dân sự", "Bộ luật Hình sự", "Bộ luật Tố tụng hình sự", "Luật Bình đẳng giới",
  "Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân"];
const LUAT_NAM = { "Hiến pháp": "năm 2013 (sửa đổi, bổ sung năm 2025)", "Bộ luật Hình sự": "năm 2015 (sửa đổi, bổ sung năm 2017, năm 2025)",
  "Bộ luật Tố tụng hình sự": "năm 2015 (sửa đổi, bổ sung năm 2021, năm 2025)", "Luật Báo chí": "năm 2025" };
const CO_QUAN = ["Quốc hội", "Hội đồng nhân dân", "Uỷ ban nhân dân", "Chính phủ", "Toà án nhân dân", "Viện kiểm sát", "Mặt trận Tổ quốc Việt Nam", "Quân đội nhân dân"];

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "bold" || a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const diem = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/toan12-ck1.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
// khoảng cách từ một điểm tới khung chữ (0 khi điểm nằm trong khung)
const kcChu = (h, p) => Math.hypot(Math.max(h[0] - p[0], 0, p[0] - h[2]), Math.max(h[1] - p[1], 0, p[1] - h[3]));
const khung = (svg) => /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
const chuHinh = (svg, at) => {
  const v = khung(svg), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
const daDoc = new Set();
/* Thang (sơ đồ một cột): các ô (rect) cùng x, cùng bề rộng xếp từ trên xuống, chữ căn giữa trong ô; giữa hai ô liền nhau có mũi tên đi xuống
   (đoạn thẳng đứng ở giữa cột và một đầu mũi tên). Trả các chữ theo thứ tự từ trên xuống. */
const cot1 = (Rr, T, doan, at) => {
  assert.ok(Rr.length >= 3 && Rr.every((r) => r.x === Rr[0].x && r.w === Rr[0].w), at + ": các ô thẳng hàng, cùng bề rộng");
  const giua = Rr[0].x + Rr[0].w / 2;
  const chu_ = Rr.map((r) => { const t = T.filter((u) => u.at[1] > r.y && u.at[1] < r.y + r.h && u.at[0] > r.x && u.at[0] < r.x + r.w); assert.equal(t.length, 1, at + ": mỗi ô một dòng chữ");
    assert.ok(t[0].anchor === "middle" && Math.abs(t[0].at[0] - giua) < 0.5, at + ": chữ căn giữa ô"); return t[0].t; });
  Rr.slice(1).forEach((r, i) => assert.ok(doan.some((l) => Math.abs(+l.x1 - giua) < 0.5 && Math.min(+l.y1, +l.y2) >= Rr[i].y + Rr[i].h - 0.5 && Math.max(+l.y1, +l.y2) <= r.y + 0.5), at + ": có mũi tên giữa hai ô liền nhau"));
  return chu_;
};
const docThangBac = (svg, at) => {
  const Rr = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, net: r["stroke-dasharray"] })).sort((a, b) => a.y - b.y);
  const chu_ = cot1(Rr, texts(svg), tags(svg, "line").filter((l) => l.x1 === l.x2), at);
  assert.equal(tags(svg, "polygon").length, Rr.length - 1, at + ": mỗi mũi tên một đầu mũi tên");
  chu_.forEach((t, i) => assert.equal(Boolean(Rr[i].net), t === "(?)", at + ": chỉ ô (?) có viền nét đứt"));
  chuHinh(svg, at); daDoc.add(svg);
  return chu_;
};
/* Sơ đồ điều hoà (Hình 27.9 của sách, vẽ đơn giản): các cơ quan là ô một cột (như cot1), mũi tên đi xuống nét liền nối hai ô liền nhau, tên
   hormone ghi ngay bên phải mũi tên (giữa hai ô). Ức chế ngược là các đường nét đứt (polyline, line có stroke-dasharray) đi ra từ mép trái
   của ô cuối, mỗi nhánh kết thúc bằng một đầu mũi tên (polygon) có đỉnh nằm trên mép trái của một ô phía trên; chú thích “Nét đứt: … ức
   chế” ở dưới hình. Trả các cơ quan từ trên xuống, hormone trên mỗi mũi tên ({ "A→B": [hormone] }), các cơ quan bị ức chế ngược. */
const docDieuHoa = (svg, at) => {
  const Rr = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, net: r["stroke-dasharray"] })).sort((a, b) => a.y - b.y), T = texts(svg);
  assert.ok(Rr.every((r) => !r.net), at + ": ô cơ quan viền liền");
  const lien = tags(svg, "line").filter((l) => !l["stroke-dasharray"] && l.x1 === l.x2), coQuan = cot1(Rr, T, lien, at), giua = Rr[0].x + Rr[0].w / 2;
  const muiTen = {};
  Rr.slice(1).forEach((r, i) => {
    const nhan = T.filter((t) => t.at[0] > giua && t.at[0] < giua + 16 && t.at[1] > Rr[i].y + Rr[i].h && t.at[1] < r.y && t.anchor === "start");
    assert.equal(nhan.length, 1, at + ": một nhãn hormone bên mỗi mũi tên"); muiTen[coQuan[i] + "→" + coQuan[i + 1]] = nhan[0].t.split(/, /);
  });
  const dut = tags(svg, "polyline").filter((p) => p["stroke-dasharray"]).map((p) => diem(p.points)).concat(tags(svg, "line").filter((l) => l["stroke-dasharray"]).map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]));
  const cuoi = Rr[Rr.length - 1], trenMep = (p, r) => Math.abs(p[0] - r.x) < 0.5 && p[1] >= r.y && p[1] <= r.y + r.h;
  assert.ok(dut.length >= 1 && trenMep(dut[0][0], cuoi), at + ": đường nét đứt đi ra từ mép trái của ô cuối");
  const trenDuong = (p, P) => P.slice(1).some((q, i) => { const a = P[i]; return Math.abs((q[0] - a[0]) * (p[1] - a[1]) - (q[1] - a[1]) * (p[0] - a[0])) < 0.5 && p[0] >= Math.min(a[0], q[0]) - 0.5 && p[0] <= Math.max(a[0], q[0]) + 0.5 && p[1] >= Math.min(a[1], q[1]) - 0.5 && p[1] <= Math.max(a[1], q[1]) + 0.5; });
  dut.slice(1).forEach((P) => assert.ok(trenDuong(P[0], dut[0]), at + ": nhánh nét đứt rẽ ra từ đường nét đứt chính"));
  const dau = tags(svg, "polygon").map((p) => diem(p.points)), bi = [];
  dut.forEach((P) => {
    const e = P[P.length - 1], d = dau.find((D) => D.some((q) => Math.hypot(q[0] - e[0], q[1] - e[1]) < 8) && D.some((q) => Rr.some((r) => trenMep(q, r))));
    assert.ok(d, at + ": nhánh nét đứt có đầu mũi tên chạm mép một ô");
    const r = Rr.find((x) => d.some((q) => trenMep(q, x))); assert.ok(r !== cuoi, at + ": ức chế ngược trỏ lên ô phía trên"); bi.push(coQuan[Rr.indexOf(r)]);
  });
  assert.equal(dau.length, Rr.length - 1 + dut.length, at + ": mỗi mũi tên một đầu mũi tên");
  assert.ok(T.some((t) => /^Nét đứt: .*ức chế$/.test(t.t)), at + ": có chú thích nét đứt là ức chế");
  chuHinh(svg, at); daDoc.add(svg);
  return { coQuan, muiTen, biUcChe: [...new Set(bi)] };
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2 (Sinh học Đề 1, 2), kt1, kt2 (GDKT&PL Đề 1, 2); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa
   chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "Trong một bao phấn có 150 tế bào mẹ tiểu bào tử", right: (q) => {
    const [k] = so(q.q, "có # tế bào mẹ tiểu bào tử"); assert.ok(/giảm phân bình thường/.test(q.q)); assert.equal(q.unit, "hạt");
    coX(q, "cho " + BAO_TU + " tiểu bào tử (n)", vn(k) + " · " + BAO_TU + " = " + vn(k * BAO_TU)); return k * BAO_TU; } },
  { id: "sh1", has: "Một quả dưa hấu có 360 hạt", right: (q) => {
    // mỗi hạt từ một noãn; mỗi noãn nhận TINH_TU tinh tử của đúng một hạt phấn; mỗi tế bào mẹ tiểu bào tử cho BAO_TU hạt phấn
    const [h] = so(q.q, "có # hạt"); assert.ok(/thụ tinh kép/.test(q.q) && /hai tinh tử/.test(q.q) && TINH_TU === 2 && /đúng một hạt phấn/.test(q.q) && /tế bào mẹ tiểu bào tử/.test(q.q));
    coX(q, "cần " + vn(h) + " hạt phấn", vn(h) + " : " + BAO_TU + " = " + vn(h / BAO_TU)); return h / BAO_TU; } },
  { id: "sh1", has: "con đực sinh ra từ những trứng chưa được thụ tinh", right: (q) => {
    // con đực sinh ra từ trứng chưa được thụ tinh (dấu hiệu của trinh sinh trong VO_TINH_DV; đề không gọi tên hình thức để không lộ ý c) của
    // câu rận nước ở Đề 2); trứng tạo ra qua giảm phân là đơn bội nên mỗi tế bào con đực có n = 2n : 2
    const [n2] = so(q.q, "2n = #"); assert.ok(VO_TINH_DV["trinh sinh"].dau.test(q.q) && !/trinh sinh/.test(q.q + " " + q.x), "đề cho dấu hiệu trinh sinh, đề và lời giải không gọi tên");
    assert.equal(q.unit || "", "", "đáp án không có đơn vị");
    coX(q, "trứng chưa được thụ tinh", "đơn bội (n)", vn(n2) + " : 2 = " + vn(n2 / 2)); return n2 / 2; } },
  { id: "sh1", has: "tóm tắt các giai đoạn kế tiếp nhau của sinh sản hữu tính ở thực vật có hoa", right: (q) => {
    const c = docThangBac(q.svg, "sinh sản hữu tính ở thực vật"), k = c.indexOf("(?)"); assert.equal(c.length, GIAI_DOAN_TV.length);
    c.forEach((t, i) => i === k || assert.equal(t, GIAI_DOAN_TV[i], "ô " + (i + 1) + " đúng thứ tự các giai đoạn"));
    q.o.slice(1).forEach((o) => assert.ok(!GIAI_DOAN_TV.includes(o), "lựa chọn sai không là một giai đoạn: " + o));
    coX(q, thuong(GIAI_DOAN_TV[k])); return GIAI_DOAN_TV[k]; } },
  { id: "sh1", has: "sơ đồ điều hoà sinh tinh ở người", right: (q) => {
    const d = docDieuHoa(q.svg, "điều hoà sinh tinh"); assert.deepEqual(d.coQuan, ["Vùng dưới đồi", "Tuyến yên", "Tinh hoàn"]);
    Object.entries(d.muiTen).forEach(([k, hs]) => hs.forEach((h) => assert.ok(HORMONE_SS[h] && thuong(HORMONE_SS[h].tiet) === thuong(k.split("→")[0]), "hormone " + h + " do " + k.split("→")[0] + " tiết (HORMONE_SS)")));
    assert.ok(/^Theo sơ đồ, tuyến yên vừa chịu tác động của GnRH từ vùng dưới đồi, vừa chịu tác động ngược của testosterone\.$/.test(q.o[0]) && /^Theo sơ đồ, FSH và LH do vùng dưới đồi tiết ra\.$/.test(q.o[1]) &&
      /^Khi nồng độ testosterone trong máu giảm xuống, tác dụng ức chế yếu đi nên tuyến yên tiết FSH, LH tăng lên\.$/.test(q.o[2]) && /^Theo sơ đồ, GnRH đi thẳng tới tinh hoàn và trực tiếp làm tinh hoàn tạo ra tinh trùng\.$/.test(q.o[3]), "bốn ý như đã kiểm");
    const duong = (h) => Object.keys(d.muiTen).filter((k) => d.muiTen[k].includes(h)).map((k) => k.split("→"));
    // a) mũi tên GnRH đi vào tuyến yên và một nhánh nét đứt (ức chế ngược) trỏ vào tuyến yên; b) FSH, LH đi ra từ tuyến yên, không từ vùng dưới đồi
    // (hình và HORMONE_SS); c) có liên hệ ngược lên tuyến yên: testosterone giảm thì sự ức chế yếu đi, tuyến yên tiết FSH, LH nhiều hơn; d) GnRH chỉ
    // đi tới tuyến yên (hình và đích của GnRH trong HORMONE_SS), không tới tinh hoàn
    coX(q, "ức chế ngược", "liên hệ ngược", "GnRH kích thích tuyến yên");
    return [duong("GnRH").some(([, b]) => b === "Tuyến yên") && d.biUcChe.includes("Tuyến yên"),
      ["FSH", "LH"].every((h) => duong(h).some(([a]) => a === "Vùng dưới đồi") || HORMONE_SS[h].tiet === "vùng dưới đồi"),
      d.biUcChe.includes("Tuyến yên"),
      duong("GnRH").some(([, b]) => b === "Tinh hoàn") || HORMONE_SS.GnRH.dich.includes("tinh hoàn")]; } },
  { id: "sh1", has: "cơ thể có thể đứt thành nhiều đoạn", right: (q) => {
    q.o.forEach((o) => assert.ok(VO_TINH_DV[thuong(o)], "lựa chọn là một hình thức sinh sản vô tính ở động vật: " + o));
    const k = Object.keys(VO_TINH_DV).filter((h) => VO_TINH_DV[h].dau.test(q.q)); assert.equal(k.length, 1, "đề cho dấu hiệu của đúng một hình thức");
    coX(q, ...VO_TINH_DV[k[0]].loai); return hoa(k[0]); } },
  { id: "sh1", has: "Ở động vật đẻ trứng thai", right: (q) => {
    const dung = q.o.filter((o) => o.includes(NUOI_PHOI["đẻ trứng thai"])); assert.equal(dung.length, 1);
    assert.ok(q.o.some((o) => o.includes(NUOI_PHOI["đẻ con"])), "có lựa chọn của hình thức đẻ con để so"); return dung[0]; } },
  { id: "sh1", has: "tử cung của sản phụ co bóp quá yếu", right: (q) => {
    const tat = Object.values(HORMONE).flat().map(thuong); q.o.forEach((o) => assert.ok(tat.includes(thuong(o)), "lựa chọn là một hormone có trong HORMONE: " + o));
    const dung = Object.keys(HORMONE_SS).filter((h) => HORMONE_SS[h].vai && q.q.includes(HORMONE_SS[h].vai) && q.q.includes(HORMONE_SS[h].tiet)); assert.equal(dung.length, 1);
    return hoa(dung[0]); } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "Một hoa có 25 noãn", right: (q) => {
    const [k] = so(q.q, "Một hoa có # noãn"), dc = TUI_PHOI["tế bào đối cực"]; assert.equal(sum(Object.values(TUI_PHOI)), 8);
    coX(q, "8 tế bào", "ba tế bào đối cực", vn(k) + " · " + dc + " = " + vn(k * dc)); return k * dc; } },
  { id: "sh2", has: "nhân giống in vitro một giống hoa đồng tiền", right: (q) => {
    const [g] = so(q.q, "tăng gấp # lần"), [c0] = so(q.q, "Từ # chồi ban đầu"), [d] = so(q.q, "sau # đợt"), [p] = so(q.q, "và #% số chồi"); assert.equal(q.unit, "cây");
    const soChoi = c0 * g ** d; coX(q, [c0, ...Array(d).fill(g)].map((x) => vn(x)).join(" · ") + " = " + vn(soChoi), vn(soChoi) + " · " + vn(p / 100) + " = " + vn(soChoi * p / 100));
    return (soChoi * p) / 100; } },
  { id: "sh2", has: "thứ tự các giai đoạn sinh sản hữu tính ở người", right: (q) => {
    const c = docThangBac(q.svg, "sinh sản hữu tính ở người"), k = c.indexOf("(?)"); assert.equal(c.length, GIAI_DOAN_NGUOI.length);
    c.forEach((t, i) => i === k || assert.equal(t, GIAI_DOAN_NGUOI[i], "ô " + (i + 1) + " đúng thứ tự các giai đoạn"));
    q.o.slice(1).forEach((o) => assert.ok(!GIAI_DOAN_NGUOI.some((g) => thuong(g) === thuong(o)), "lựa chọn sai không là một giai đoạn: " + o));
    return thuong(GIAI_DOAN_NGUOI[k]); } },
  { id: "sh2", has: "Rận nước là một loài giáp xác nhỏ", right: (q) => {
    assert.ok(/^Rận nước con nở ra từ trứng không thụ tinh mang vật chất di truyền tổ hợp từ cả bố và mẹ\.$/.test(q.o[0]) && /^Khi điều kiện sống thuận lợi, cách sinh sản không cần con đực /.test(q.o[1]) &&
      /^Rận nước con nở ra từ trứng không thụ tinh là kết quả của hình thức nảy chồi\.$/.test(q.o[2]) && /^Khi môi trường bất lợi, sinh sản hữu tính tạo ra /.test(q.o[3]), "bốn ý như đã kiểm");
    // đề kể con non nở từ trứng không thụ tinh: dấu hiệu của đúng một hình thức trong VO_TINH_DV là trinh sinh
    const k = Object.keys(VO_TINH_DV).filter((h) => VO_TINH_DV[h].dau.test(q.q)); assert.deepEqual(k, ["trinh sinh"], "đề cho dấu hiệu của đúng một hình thức: trinh sinh");
    // a) trinh sinh không có tinh trùng của bố: con non chỉ mang vật chất di truyền của mẹ; c) hình thức đó là trinh sinh, không phải nảy chồi;
    // b), d) vai trò của sinh sản vô tính khi môi trường ổn định, của sinh sản hữu tính khi môi trường thay đổi (Bài 24), đối chiếu tay
    coX(q, "trinh sinh", "chỉ mang vật chất di truyền của mẹ");
    return [k[0] !== "trinh sinh", null, k[0] === "nảy chồi", null]; } },
  { id: "sh2", has: "trứng được thụ tinh trong cơ thể con cái, sau đó con cái đẻ trứng", right: (q) => {
    q.o.forEach((o) => assert.ok(LOAI_SS[thuong(o)], "loài có trong LOAI_SS: " + o));
    const dung = q.o.filter((o) => LOAI_SS[thuong(o)].join() === "thụ tinh trong,đẻ trứng"); assert.equal(dung.length, 1); return dung[0]; } },
  { id: "sh2", has: "tế bào trứng lớn lên và chín trong cấu trúc nào", right: (q) => {
    q.o.forEach((o) => assert.ok(CAU_TRUC_SS[thuong(o)], "lựa chọn là một cấu trúc của cơ quan sinh sản: " + o));
    const dung = Object.keys(CAU_TRUC_SS).filter((k) => q.q.includes(CAU_TRUC_SS[k])); assert.equal(dung.length, 1); return hoa(dung[0]); } },
  { id: "sh2", has: "Một trang trại có một con bò cái giống", essay: (q) => {
    assert.ok(/^Bài gợi ý: a\) .+ b\) .+$/s.test(q.x), "bài gợi ý có hai ý a), b)");
    coThang(q, "tinh trùng mang nhiễm sắc thể X", "XX", "thụ tinh nhân tạo", "mang thai hộ");
    coX(q, "mang nhiễm sắc thể X", "hợp tử là XX", "nuôi cấy phôi", "mang thai hộ"); } },
  { id: "sh2", has: "ống phấn mọc dài ra trong vòi nhuỵ", right: (q) => {
    q.o.forEach((o) => assert.ok(/^Hướng (?:sáng|trọng lực|nước|hoá|tiếp xúc) (?:dương|âm)$/.test(o) || UNG_DONG.includes(thuong(o)), "lựa chọn là tên một kiểu hướng động, ứng động: " + o));
    return "Hướng " + tacNhan(q.q) + (/tránh xa/.test(q.q) ? " âm" : " dương"); } },
  { id: "sh2", has: "Ở sâu bướm, quá trình lột xác", right: (q) => {
    const tat = Object.values(HORMONE).flat().map(thuong);
    q.o.forEach((o) => assert.ok(o.split(" và ").length === 2 && o.split(" và ").every((h) => tat.includes(thuong(h))), "lựa chọn là hai hormone có trong HORMONE: " + o));
    return HORMONE["côn trùng"].map((h, i) => (i ? h : hoa(h))).join(" và "); } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "Chị Hà nộp đủ hồ sơ xin cấp bản sao giấy khai sinh", essay: (q) => {
    // công chức chậm giải quyết hồ sơ là hành vi hành chính; khiếu nại lần đầu gửi người quản lí trực tiếp công chức đó (Luật Khiếu nại)
    assert.ok(/^Bài gợi ý: a\) .+ b\) .+ c\) .+$/s.test(q.x), "bài gợi ý có ba ý a), b), c)");
    coThang(q, "quyền khiếu nại hành vi hành chính", "người quản lí trực tiếp", "giấy hẹn", "khiếu nại lần hai hoặc khởi kiện vụ án hành chính");
    coX(q, "khiếu nại", "Chủ tịch Uỷ ban nhân dân xã", "khiếu nại lần hai hoặc khởi kiện vụ án hành chính tại Toà án"); } },
  { id: "kt1", has: "Một tờ báo điện tử đăng bài kèm ảnh", right: (q) => {
    q.o.forEach((o) => assert.ok(HANH_VI_CAM.some((h) => h.nhan === o), "lựa chọn là một hành vi bị nghiêm cấm trong HANH_VI_CAM: " + o));
    const dung = HANH_VI_CAM.filter((h) => h.dau.test(q.q)); assert.equal(dung.length, 1, "tình huống ứng với đúng một hành vi"); return dung[0].nhan; } },
  { id: "kt1", has: "muốn bắt một người thì phải có quyết định", right: (q) => { coX(q, "phạm tội quả tang"); return q.o.find((o) => /phạm tội quả tang/.test(o)); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "các bước của người khiếu nại", right: (q) => {
    const c = docThangBac(q.svg, "giải quyết khiếu nại"), k = c.indexOf("(?)"); assert.ok(k > 0 && k < c.length - 1, "ô (?) ở giữa");
    c.forEach((t, i) => i === k || assert.equal(t, KHIEU_NAI[i], "ô " + (i + 1) + " đúng thứ tự các bước"));
    q.o.slice(1).forEach((o) => assert.ok(VIEC_KHAC_KN.includes(o), "lựa chọn sai là việc không thuộc trình tự giải quyết khiếu nại: " + o));
    return KHIEU_NAI[k]; } },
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
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)).svg, doi = (s, a, b) => { assert.ok(s.includes(a), "hình thử không có “" + a + "”"); return s.replace(a, b); };
  const tv = hinh("sinh sản hữu tính ở thực vật có hoa"), dh = hinh("sơ đồ điều hoà sinh tinh"), kn = hinh("các bước của người khiếu nại");
  assert.throws(() => docThangBac(doi(tv, ' stroke-dasharray="5 4"', ""), "thử"), /nét đứt/);
  assert.throws(() => docThangBac(kn.replace(/<polygon [^>]*>/, ""), "thử"), /mũi tên/);
  assert.equal(docThangBac(kn, "thử").join("|"), KHIEU_NAI.map((v, i) => (i === 2 ? "(?)" : v)).join("|"));
  assert.deepEqual(docDieuHoa(dh, "thử").biUcChe, ["Vùng dưới đồi", "Tuyến yên"]);
  assert.deepEqual(docDieuHoa(doi(doi(dh, '<line x1="40" y1="113" x2="93" y2="113" stroke="ink" stroke-width="1.5" stroke-dasharray="5 4"/>', ""), '<polygon points="93,108 93,118 100,113" fill="ink"/>', ""), "thử").biUcChe, ["Vùng dưới đồi"]);
  assert.throws(() => docDieuHoa(doi(dh, '<polygon points="93,108 93,118 100,113" fill="ink"/>', ""), "thử"), /đầu mũi tên/);
  assert.throws(() => docDieuHoa(doi(dh, '<text x="193" y="75" font-size="13">GnRH</text>', ""), "thử"), /nhãn hormone/);
  assert.throws(() => docDieuHoa(doi(dh, "Nét đứt: testosterone cao gây ức chế", "Nét đứt: testosterone"), "thử"), /chú thích/);
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 2025)
    assert.ok(!/(?<![,\d])\d{4,}/.test(s.replace(/\b(?:19|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách: oa, oe, uy không có phụ âm cuối đặt dấu ở nguyên âm sau (hoá, khoẻ, thuỷ, thoả, tuỳ, uỷ, nhuỵ)
    assert.ok(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Sinh học: thuật ngữ như sách in năm 2026 (hormone, gibberellin, nhiễm sắc thể, gene…; không dùng cách viết cũ)
SH.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/(?<![\p{L}])(?:xináp|xi náp|nơron|nơ-ron|miêlin|hoocmôn|hoóc-môn|gibêrelin|xitôkinin|êtilen|axit abxixic|tirôxin|testostêrôn|ơstrôgen|prôgestêrôn|ôxitôxin|ecđixơn|juvenin|gen|ADN|axit amin|prôtêin|hóa|noãn thai sinh|giao tử đơn bội|tinh hoàn đơn bội)(?![\p{L}])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s);
}));
// GDKT&PL: tên Hiến pháp, tên luật như sách in năm 2026; không số điều, khoản, mức phạt; không cấp huyện, quận, tên cơ quan cũ
KT.kho.forEach((q) => chu(q).forEach((s) => {
  const at = ten.get(q) + ": ";
  assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|tù (?:từ )?\d|tử hình/u.test(s), at + "không ghi số điều luật, mức phạt, hình phạt: " + s);
  assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã|thị trấn)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
  // tên luật có trong LUAT; ghi năm thì ghi đủ như sách in năm 2026 (LUAT_NAM)
  [...s.matchAll(/(?<![\p{L}])(?:Hiến pháp|Bộ luật \p{Lu}|Luật \p{Lu})/gu)].forEach((m) => {
    const l = LUAT.filter((x) => s.startsWith(x, m.index)).sort((a, b) => b.length - a.length)[0];
    assert.ok(l, at + "tên luật không có trong LUAT: " + s.slice(m.index, m.index + 40));
    if (s.startsWith(l + " năm", m.index)) assert.ok(LUAT_NAM[l] && s.startsWith(l + " " + LUAT_NAM[l], m.index), at + "tên luật ghi năm khác sách in năm 2026: " + s.slice(m.index, m.index + 70));
  });
}));
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người (anh Khôi, chị Mai, ông Bảo, Vân 17 tuổi…), một gia đình, lớp,
// công ty, trường, cơ sở, xã, phường, thôn có tên hay không tên
const TINH_HUONG = [/(?:^|[\s(])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ụ|[Cc]hú|[Cc]ô) \p{Lu}/u, /(?:[Cc]ông ty(?: may)?|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Pp]hường|[Tt]hôn) \p{Lu}/u,
  /^(?:Gia đình|Nhóm bạn) (?:của )?(?:chị |anh )?\p{Lu}/u, /^Lớp \d+[A-Z]/, /^\p{Lu}\p{Ll}+ \d+ tuổi/u, /^(?:Một (?:trang|trường|cơ sở|nhóm người|tài khoản)|Trưởng thôn|Ở một khu vực)/u,
  /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");
// GDKT&PL: tuổi bầu cử, ứng cử ghi đúng như TUOI; tuổi trong việc gọi nhập ngũ, tham gia dân quân tự vệ nằm trong độ tuổi của TUOI_QS
KT.kho.forEach((q) => chu(q).forEach((s) => {
  [...s.matchAll(/(?:đủ|từ đủ) (\d+|mười tám|hai mươi mốt) tuổi(?: trở lên)?(?: (?:có quyền|thì có quyền|được)) ([^,.;]+)/g)].forEach((m) => {
    const tuoi = { "mười tám": 18, "hai mươi mốt": 21 }[m[1]] || +m[1], viec = m[2];
    if (/ứng cử/.test(viec) && !/bầu cử/.test(viec)) assert.equal(tuoi, TUOI.ungCu, ten.get(q) + ": tuổi ứng cử: " + m[0]);
    else if (/bầu cử|bỏ phiếu|biểu quyết/.test(viec)) assert.equal(tuoi, TUOI.bauCu, ten.get(q) + ": tuổi bầu cử, biểu quyết: " + m[0]);
  });
}));
KT.kho.filter((q) => /nhập ngũ|nghĩa vụ quân sự|dân quân/.test(chu(q).join(" "))).forEach((q) => {
  const s = chu(q).join(" "), dq = /dân quân/.test(s), [lo, hi] = dq ? TUOI_QS.danQuan : [TUOI_QS.nhapNgu[0], TUOI_QS.hoanHoc];
  [...s.matchAll(/(\d+) tuổi/g)].forEach((m) => assert.ok(+m[1] >= lo && +m[1] <= hi, ten.get(q) + ": tuổi " + m[1] + " ngoài độ tuổi " + (dq ? "tham gia dân quân tự vệ" : "gọi nhập ngũ") + " (TUOI_QS)"));
});
// GDKT&PL: tên các quyền tự do theo QUYEN_TU_DO; hành vi bị nghiêm cấm, tên luật, cơ quan có trong chữ của sách GDKT&PL 11 (có OnUp-Book)
// (đề bài, lời giải, đáp án đúng, thang chấm; lựa chọn sai, ý sai có thể nói tới một quyền không có thật)
KT.kho.forEach((q) => [q.q, q.x].concat(q.type === "mc" ? [q.o[0]] : [], q.type === "tf4" ? q.o.filter((o, i) => q.a[i]) : [], (q.rubric || []).map((c) => c.c)).forEach((s) => Object.entries(QUYEN_TU_DO).forEach(([dau, sau]) => [...s.matchAll(new RegExp("quyền " + dau + " (\\p{L}+(?: \\p{L}+)?)", "gu"))].forEach((m) =>
  assert.ok(sau.some((x) => m[1].startsWith(x)), ten.get(q) + ": quyền không có trong QUYEN_TU_DO: " + m[0])))));
// Sinh học: tên hướng động, ứng động, hormone, dạng tập tính, hình thức sinh sản theo bảng (không dùng tên của sách cũ: hướng đất, hướng quang,
// ứng động sức trương, học ngầm, học khôn…; không nhắc hormone ngoài bảng)
{
  const HM = Object.values(HORMONE).flat().map((h) => h.toLowerCase()), CU = /(?<![\p{L}])(?:hướng đất|hướng địa|hướng quang|hướng thuỷ|hướng nhiệt|ứng động sức trương|ứng động tổn thương|học ngầm|học khôn|học liên hệ|florigen|kinetin|AIA|IAA|insulin|adrenaline|prolactin|HCG)(?![\p{L}])/iu;
  SH.kho.forEach((q) => chu(q).forEach((s) => {
    const at = ten.get(q) + ": ";
    assert.ok(!CU.test(s), at + "tên khác sách in năm 2026 hoặc ngoài phạm vi: " + s);
    [...s.matchAll(/(?<![\p{L}])hướng (\p{L}+(?: \p{L}+)?) (dương|âm)(?![\p{L}])/giu)].forEach((m) => assert.ok(Object.keys(HUONG_DONG).includes(m[1].toLowerCase()), at + "kiểu hướng động không có trong HUONG_DONG: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])ứng động (không sinh trưởng|sinh trưởng|\p{L}+ \p{L}+)/giu)].forEach((m) => assert.ok(/^(?:không sinh trưởng|sinh trưởng)$/.test(m[1]) || !/^(?:sức|tổn|nở|cụp|quấn)/.test(m[1]), at + "kiểu ứng động không có trong UNG_DONG: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])hormone ([A-Za-z]+(?: acid)?)(?![\p{L}])/gu)].forEach((m) => assert.ok(HM.includes(m[1].toLowerCase()) || /^(?:nào|này|đó|thực|sinh|ở|của|có|được|là|và|trong|ngoại|tổng|tác|ảnh|gây|kích|ức|giúp|làm|tăng|cho)$/.test(m[1]), at + "hormone không có trong HORMONE: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])[Tt]ập tính (\p{L}+(?: \p{L}+){0,3})/gu)].forEach((m) => assert.ok([...TAP_TINH.loai, ...TAP_TINH.dang].some((d) => m[1].startsWith(d)) || /^(?:nào|này|đó|ở|của|là|giúp|có|được|động vật|thường|khác|mới|của)(?: |$)/.test(m[1]), at + "dạng tập tính không có trong TAP_TINH: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])sinh sản bằng (?:cách |hình thức )?(\p{L}+ \p{L}+)/gu)].forEach((m) => assert.ok(VO_TINH_DV[m[1]] || /^(?:bào tử|hạt và|thân|lá|rễ)/.test(m[1]), at + "hình thức sinh sản không có trong VO_TINH_DV: " + m[0]));
  }));
}
{
  const BK = path.join(BOOK, "lop-11", KT.sach, "chu.txt"), sach = fs.existsSync(BK) ? " " + fs.readFileSync(BK, "utf8").replace(/\s+/g, " ") + " " : null;
  const boDau = (x) => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (sach) {
    const sachBo = " " + boDau(sach) + " ";
    [...CO_QUAN].forEach((t) => assert.ok(sach.includes(t), "“" + t + "” không có trong chữ của sách GDKT&PL 11"));
    // tên luật, tên có năm, hành vi bị nghiêm cấm: so sau khi bỏ dấu (chữ OCR có lỗi dấu: “tằng lớp”, “Tó tụng”)
    LUAT.concat(Object.entries(LUAT_NAM).map(([l, y]) => l + " " + y), HANH_VI_CAM.map((h) => h.sach)).forEach((t) => assert.ok(sachBo.includes(" " + boDau(t) + " "), "“" + t + "” không có trong chữ của sách GDKT&PL 11"));
  }
  KT.kho.forEach((q) => chu(q).forEach((s) => {
    const at = ten.get(q) + ": ";
    assert.ok(!/(?<![\p{L}])(?:UBND|HĐND|MTTQ|Ủy ban|Tòa án|Hội đồng bầu cử quốc gia|[Tt]ổ bầu cử|[Bb]an bầu cử)(?![\p{L}])/u.test(s), at + "tên cơ quan viết tắt hoặc sách không có: " + s);
    [...s.matchAll(/(?<![\p{L}])(Uỷ ban|Hội đồng|Toà án|Viện|Ban|Tổ|Mặt trận) (\p{Lu}?\p{L}+(?: \p{L}+){0,3})/gu)].forEach((m) => {
      if (/^(?:Uỷ ban|Hội đồng|Toà án|Viện)$/.test(m[1]) || /^(?:bầu cử)/.test(m[2])) assert.ok(CO_QUAN.some((c) => m[0].startsWith(c)), at + "tên cơ quan không có trong CO_QUAN: " + m[0]);
    });
  }));
}

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:11:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”: câu của các đề cố định, câu riêng của đề ngẫu nhiên)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, trường học khác phạm vi; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề chung
    // của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // đề ngẫu nhiên có câu riêng thì có lời dặn riêng trong file câu hỏi (như của hai đề cố định); câu riêng chỉ ở ô có rút, không là tự luận
  assert.equal(bank(m.pool.id).note, bank(m.DE[0]).note, m.pool.id + ": lời dặn của đề ngẫu nhiên");
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] >= 1 && q.type !== "essay", ten.get(q) + ": câu riêng ở ô có rút, không là tự luận"));
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ”, tên chương (Sinh học, Chương 3) hay chủ đề
  // của sách (GDKT&PL, Chủ đề 9), hay tên rút gọn (RUT_GON) mà mọi chữ đều có trong tên các bài
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên các bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, , chuong]) => {
      if (chuong) {
        const v = md.indexOf(chuong); assert.ok(v >= 0, m.ma + ": “" + chuong + "” có trong mục lục");
        assert.ok(chuong.replace(/\*/g, "").toLowerCase().endsWith(t.toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách");
        // tìm tên bài từ chỗ tên chương, chủ đề trở đi (bảng cập nhật đầu README cũng nhắc số bài)
        b.forEach((k) => { const i = v + md.slice(v).search(new RegExp("Bài " + k + "[.:] ")); assert.ok(i > v && !/\*\*Chương \d+\.|Chủ đề \d+:/.test(md.slice(v + chuong.length, i)), m.ma + ": Bài " + k + " thuộc " + chuong); });
      } else assert.equal(m.RUT_GON[t] || t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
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
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(m === SH ? /^(?:Trình bày lời giải|Trả lời ngắn gọn)\./.test(q.q) : /^Bạn hãy đọc tình huống và trả lời câu hỏi\./.test(q.q), "câu tự luận mở đầu bằng lời dặn: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl11-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   10-sinhhoc.js, 12-sinhhoc.js (cả câu “Lớp 11 · …” của đề thi thử), 7-khtn.js (sinh sản ở sinh vật, cảm ứng, sinh trưởng), 8-khtn.js (sinh
   sản ở người), 10-ktpl.js (pháp luật, Hiến pháp), 12-ktpl.js (cả câu “Lớp 11 · …”), 8-gdcd.js, 9-gdcd.js (quyền và nghĩa vụ của công dân)
   và hai đề cố định của kho giữa kì II cùng môn, và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ
   đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
    "nước cộng hoà xã hội chủ nghĩa việt nam", "văn bản quy phạm pháp luật", "bao nhiêu", "sau đây", "hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "hệ thần kinh",
    "cảm ứng ở", "sinh trưởng và phát triển", "sinh sản vô tính", "sinh sản hữu tính", "đại biểu quốc hội", "hội đồng nhân dân", "uỷ ban nhân dân", "bình đẳng giới",
    "dân tộc thiểu số", "có thẩm quyền", "người tố cáo", "khiếu nại", "tố cáo", "nghĩa vụ quân sự", "bảo vệ tổ quốc"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["10-sinhhoc.js", "12-sinhhoc.js", "7-khtn.js", "8-khtn.js", "10-ktpl.js", "12-ktpl.js", "8-gdcd.js", "9-gdcd.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:sinhhoc|ktpl)11-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên 9am): cùng hỏi tên kiểu cảm ứng nhưng hai hiện tượng, hai đáp án khác nhau (ống phấn: hướng hoá; rễ cây: hướng nước)
  const GAN_DA_XEM = ["sh2#1 ~ sinhhoc12-tn-de4"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn của kho
   này, trừ cặp có câu tự luận nằm cùng một ô rút 1 câu, và mọi cặp câu ôn với câu cùng chủ đề của kho giữa kì II. Đáp án là số (trả lời
   ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng
   trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy
   cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời
   giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách
   đã xem ở DA_XEM. */
const DON_VI = "(?:hạt|cây|tinh tử|nhiễm sắc thể|tế bào|năm|người|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["của động vật", "ở động vật", "của thực vật", "ở thực vật", "của cơ thể", "các tế bào", "tế bào thần kinh", "hệ thần kinh",
  "thần kinh trung", "kinh trung ương", "xung thần kinh", "của cây", "sinh trưởng của", "phát triển của", "trưởng và phát", "và phát triển", "sinh trưởng và",
  "với môi trường", "trong cơ thể", "chất hữu cơ", "chất dinh dưỡng", "bị ảnh hưởng", "bị tổn thương", "có thể gây", "ảnh hưởng đến", "hoạt động của",
  "hạt phấn của", "lên núm nhuỵ", "núm nhuỵ của", "vật chất di", "chất di truyền", "thụ tinh trong", "sinh sản vô", "sản vô tính", "sinh sản hữu", "sản hữu tính",
  "của pháp luật", "quy định của", "theo quy định", "cơ quan có", "quan có thẩm", "có thẩm quyền", "cơ quan nhà", "quan nhà nước", "của nhà nước",
  "hội đồng nhân", "đồng nhân dân", "uỷ ban nhân", "ban nhân dân", "đại biểu quốc", "biểu quốc hội", "nhân dân xã", "vi phạm pháp", "phạm pháp luật",
  "trái pháp luật", "đúng pháp luật", "bình đẳng giới", "các dân tộc", "dân tộc thiểu", "tộc thiểu số", "tín ngưỡng tôn", "ngưỡng tôn giáo",
  "chịu trách nhiệm", "của mỗi người", "xử lí theo", "thực hiện quyền", "bị xử lí", "của người khác", "người có thẩm", "bảo vệ tổ", "vệ tổ quốc",
  "nghĩa vụ quân", "vụ quân sự", "của công dân", "quyền bất khả", "bất khả xâm", "khả xâm phạm", "xâm phạm quyền", "phải chịu trách", "như mọi người",
  "người vi phạm", "ở địa phương", "mọi công dân", "giữa các dân", "phục vụ trong", "thực hiện nghĩa", "hiện nghĩa vụ", "đủ điều kiện", "cũng có quyền",
  "một cơ sở", "quyền của công", "tôn giáo của", "cung cấp thông", "cấp thông tin", "được cung cấp", "không được làm", "quyền tự do", "là nghĩa vụ",
  "nhận quyết định", "người dân tộc", "bí mật thư", "mật thư tín", "ý kiến của", "có nghĩa vụ", "lấy ý kiến", "làm sai vì", "vì đó là", "cũng không được", "đều có quyền"]);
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
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[2] && b[0] === q.topic));
  const M = Object.assign({}, m.cuM, m.M);
  const r = doLo(m.kho.concat(cu), M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// Đã xem tay (Phiên N11-ck2-sinhhoc-ktpl): cụm chung ở lời giải, ý đúng/sai hay đáp án của câu khác chỉ dùng cùng chữ, không cho biết đáp án:
// “hữu cơ để” (trầu bà tạo chất hữu cơ để sinh trưởng; lợn phân giải chất hữu cơ để bù nhiệt), “dự trữ trong” (chất dự trữ trong lá mầm;
// noãn hoàng của đẻ trứng thai), “chính trị” (mất ổn định chính trị khi chống phá Nhà nước; lĩnh vực của quyền bình đẳng giữa các dân tộc ở
// Quốc hội).
const DA_XEM = ["sh2#25 → sh1#9: hữu cơ để", "sh2#14 → sh1#18: dự trữ trong", "kt2#14 → kt1#3: chính trị"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 600 hạt”, “là 450 cây”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Ở sâu bướm, quá trình lột xác"), khacK = tim("Theo Luật Tố cáo, người tố cáo có quyền nào");
  assert.deepEqual(thuLo([tim("150 tế bào mẹ tiểu bào tử"), gia(khac, "Ví dụ: tổng = 600 hạt.")]), ["600 hạt"]);
  assert.deepEqual(thuLo([tim("hoa đồng tiền"), gia(khac, "Số cây con là 450 cây.")]), ["450 cây"]);
  assert.deepEqual(thuLo([tim("hoa đồng tiền"), gia(khac, "Có 450 hạt.")]), []);
  assert.deepEqual(thuLo([tim("Một quả dưa hấu có 360 hạt"), gia(khac, "Số tế bào là 90.")]), ["90 "]);
  assert.deepEqual(thuLo([tim("Theo Hiến pháp, tội nặng nhất là"), gia(khacK, "Phản bội Tổ quốc là tội nặng nhất.")]), ["phản bội tổ", "bội tổ quốc"]);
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
const TU_CHUNG = [...CU_SH, ...MOI_SH, ...CU_KT, ...MOI_KT, ...TEN_BAI_SH, ...TEN_BAI_KT, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải",
  "trả lời ngắn gọn", "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
  // Sinh học: tên bài, thuật ngữ như sách in năm 2026
  "Sinh học 11", "mối quan hệ giữa các quá trình sinh lí", "Cảm ứng ở thực vật", "Sinh trưởng và phát triển ở thực vật", "Sinh trưởng và phát triển ở động vật", "Khái quát về sinh sản ở sinh vật",
  "Sinh sản ở thực vật", "Sinh sản ở động vật", "hướng động dương", "hướng động âm", "ứng động sinh trưởng", "hệ thần kinh", "thần kinh trung ương", "chuỳ synapse",
  "tập tính bẩm sinh", "tập tính học được", "học cách nhận biết không gian", "điều kiện hoá đáp ứng", "quang chu kì", "thực vật trung tính", "thực vật đêm dài",
  "thực vật đêm ngắn", "xuân hoá", "ecdysone và juvenile", "sinh sản vô tính", "sinh sản hữu tính", "sinh sản sinh dưỡng", "sinh sản bằng bào tử",
  "tế bào mẹ tiểu bào tử", "tế bào mẹ đại bào tử", "tiểu bào tử", "đại bào tử", "thụ tinh kép", "nhân tam bội", "nhân cực", "tế bào đối cực", "tế bào kèm",
  "túi phôi", "hạt phấn", "ống phấn", "núm nhuỵ", "vòi nhuỵ", "bầu nhuỵ", "thụ phấn chéo", "tự thụ phấn", "phân đôi, nảy chồi, phân mảnh và trinh sinh",
  "đẻ trứng thai", "đẻ trứng", "đẻ con", "thụ tinh trong", "thụ tinh ngoài", "noãn hoàng", "nhau thai", "nhân giống in vitro", "nuôi cấy mô",
  "thụ tinh trong ống nghiệm", "nuôi cấy phôi", "thụ tinh nhân tạo", "vùng dưới đồi", "tuyến yên", "tế bào kẽ", "ống sinh tinh", "nang trứng", "thể vàng",
  "ống dẫn trứng", "tử cung", "hệ thống mở", "Y học – Dược học", "Y học thể dục, thể thao", "Pháp y", "Lâm nghiệp", "Chăn nuôi", "Trồng trọt",
  "Nuôi trồng thuỷ sản", "Chương 4", "Chương 5", "bài thực hành",
  // GDKT&PL: tên bài, tên luật, cơ quan, thuật ngữ như sách in năm 2026
  "Giáo dục kinh tế và pháp luật 11", "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "trách nhiệm pháp lí", "dân tộc thiểu số", "tín ngưỡng, tôn giáo",
  "đại biểu Quốc hội", "đại biểu Hội đồng nhân dân", "Hội đồng nhân dân", "Uỷ ban nhân dân", "Chủ tịch Uỷ ban nhân dân xã", "quyền bầu cử", "quyền ứng cử",
  "cơ quan có thẩm quyền", "người có thẩm quyền", "Luật Khiếu nại", "Luật Tố cáo", "Luật Nghĩa vụ quân sự", "Luật Quốc phòng", "Luật Báo chí",
  "Luật Tiếp cận thông tin", "Luật Tín ngưỡng, tôn giáo", "Bộ luật Dân sự", "người đại diện theo pháp luật", "quyết định hành chính",
  "khiếu nại lần hai hoặc khởi kiện vụ án hành chính", "biện pháp bảo vệ người tố cáo", "nghĩa vụ thiêng liêng và quyền cao quý", "phục vụ tại ngũ",
  "ngạch dự bị", "nghĩa vụ quân sự", "dân quân tự vệ", "giáo dục quốc phòng và an ninh", "Phản bội Tổ quốc là tội nặng nhất", "phạm tội quả tang",
  "Toà án nhân dân", "Viện kiểm sát nhân dân", "bất khả xâm phạm về thân thể", "bất khả xâm phạm về chỗ ở", "bí mật thư tín, điện thoại, điện tín",
  "bí mật đời tư", "tự do ngôn luận, báo chí và tiếp cận thông tin", "tự do tín ngưỡng, tôn giáo", "theo hoặc không theo một tôn giáo nào",
  "danh dự, nhân phẩm", "bí mật cá nhân, bí mật gia đình", "chấp hành hình phạt tù", "cha mẹ hoặc người giám hộ", "Bài 15–21", "Bài 18, Bài 19", "Bài 13",
  "tham gia quản lí nhà nước và xã hội", "nghĩa vụ của công dân về bầu cử và ứng cử", "bảo đảm an toàn và bí mật", "được pháp luật bảo hộ về tính mạng, sức khoẻ, danh dự, nhân phẩm",
  "quyền và lợi ích hợp pháp", "an ninh quốc gia"]
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
const chuMoi = (q) => chu(q).concat([bank(q.src).note].filter((nt) => nt));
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
MON.forEach((m) => console.log(`${m.ten} 11 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.RIENG} câu riêng, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 11: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
