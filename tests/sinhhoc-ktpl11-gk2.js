// Kiểm tra ngân hàng Sinh học 11 và GDKT&PL 11 giữa kì II của Phiên N11-gk2-sinhhoc-ktpl (data/banks/11-sinhhoc.js, data/banks/11-ktpl.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/sinhhoc-ktpl10-gk2.js (phần
// chung), tests/vatli-hoahoc11-gk2.js (lời dặn theo X86, mục lục của sách lớp 11). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình hay có quy định cần đối chiếu nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang chấm
// và bài gợi ý).
// Sinh học (Bài 14–15, 17–20, 22): thời gian xung thần kinh đi trên sợi có và không có bao myelin, số synapse trên đường đi của xung, khối
// lượng chất điều hoà sinh trưởng cần pha; bảng CUNG_PHAN_XA (năm bộ phận theo thứ tự), BIEN_THAI (có nhộng là biến thái hoàn toàn). Hình đọc
// lại bằng code: hạt nảy mầm đặt nằm ngang (thân, rễ cong lên hay xuống so với mũi tên trọng lực, nhãn ở sát đầu mỗi đường), synapse hoá học
// (đường chỉ của mỗi nhãn trỏ vào túi, màng trước, khe, thụ thể hay màng sau), đồ thị điện thế màng (thang đọc từ các vạch số; mỗi nhãn ở sát
// một giai đoạn khử cực, đảo cực, tái phân cực như Hình 17.6 của sách), vòng gỗ (đếm vòng đậm cùng tâm), sơ đồ một cột (cung phản xạ, ô (?) nét
// đứt), hai vòng đời đặt cạnh nhau.
// GDKT&PL (Bài 9–14): tuổi bầu cử, ứng cử, biểu quyết khi trưng cầu ý dân (TUOI, cả mọi chỗ ghi tuổi trong kho), tỉ lệ phụ nữ tối thiểu trong
// danh sách chính thức những người ứng cử, số phiếu khi bầu ba cơ quan cùng một ngày, các việc cử tri làm khi đi bầu (sơ đồ một cột).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân; dấu thanh kiểu sách “hoá”, “thuỷ”, “uỷ”; Sinh học: thuật ngữ như sách
// in năm 2026: synapse, neuron, myelin, hormone, gibberellin…; GDKT&PL: “Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)”, không số điều luật,
// mức phạt, năm của luật, không cấp huyện, quận, thị xã, tên cơ quan cũ; câu tình huống từ một nửa kho), lời dặn (X86: phạm vi, trường học
// khác phạm vi, một đến ba câu; không ghi số câu, “Có lời giải từng câu.”, câu về đề chung của Sở), môn, lịch thi và phạm vi của gk2-l11, mức
// độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài như mục lục trong README của cuốn, Chương 3 Sinh học theo tên chương, tên rút gọn của GDKT&PL
// có mọi chữ trong tên các bài), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai
// 4 ý không lặp kiểu Đ/S, Sinh học ít nhất 4 câu trả lời ngắn, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa
// chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn
// duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở
// DA_XEM), đề bài không gần trùng câu của 10-sinhhoc.js, 12-sinhhoc.js, 7-khtn.js, 8-khtn.js, 10-ktpl.js, 12-ktpl.js, 8-gdcd.js, 9-gdcd.js (cặp hai âm tiết chung). Có
// sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của
// mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/sinhhoc-ktpl11-gk2.js → in MATH OK.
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
   CHU_DE_SH, CHU_DE_KT: chủ đề theo thứ tự của sách; BAI: chủ đề và các bài của chủ đề (tên các bài nối bằng “. ”, đối chiếu mục lục;
   phần tử thứ ba: chủ đề lấy tên chương của sách); RUT_GON: tên rút gọn cho vừa mã đề “Ôn chủ đề” (tối đa 80 kí tự) và tên các bài đầy đủ
   trong mục lục; KHONG: bài trong phạm vi không có chủ đề riêng (bài thực hành); NHAC: các ý lời dặn phải có (phạm vi, trường học khác phạm vi). */
const CHU_DE_SH = ["Khái quát về cảm ứng ở sinh vật. Cảm ứng ở thực vật", "Cảm ứng ở động vật", "Tập tính ở động vật", "Sinh trưởng và phát triển ở sinh vật"];
const CHU_DE_KT = ["Quyền bình đẳng trước pháp luật. Bình đẳng giới", "Quyền bình đẳng giữa các dân tộc, tôn giáo",
  "Quyền và nghĩa vụ tham gia quản lí nhà nước và xã hội", "Quyền và nghĩa vụ của công dân về bầu cử và ứng cử"];
// tên đầy đủ trong mục lục của các bài có chủ đề mang tên rút gọn
const TEN_BAI_KT = ["Quyền bình đẳng của công dân trước pháp luật", "Bình đẳng giới trong các lĩnh vực", "Quyền bình đẳng giữa các dân tộc",
  "Quyền bình đẳng giữa các tôn giáo", "Quyền và nghĩa vụ của công dân trong tham gia quản lí nhà nước và xã hội"];
const MON = [
  { ma: "sinhhoc", ten: "Sinh học", sach: "sinh-hoc-11", ki: "sh", PHAM_VI: "Sinh học: Bài 14–22.",
    BAI: [[CHU_DE_SH[0], [14, 15]], [CHU_DE_SH[1], [17]], [CHU_DE_SH[2], [18]], [CHU_DE_SH[3], [19, 20, 22], "Chương 3. SINH TRƯỞNG VÀ PHÁT TRIỂN Ở SINH VẬT"]],
    RUT_GON: {}, KHONG: { 16: /^Thực hành/, 21: /^Thực hành/ },
    NHAC: ["Sinh học 11, Bài 14–22", "bài thực hành", "chỉ kiểm tra đến Bài 18", "Chương 4 (sinh sản)"],
    CUOI: "Một số câu cần máy tính cầm tay." },
  { ma: "ktpl", ten: "GDKT&PL", sach: "giao-duc-kinh-te-va-phap-luat-11", ki: "kt", PHAM_VI: "GDKT&PL: Bài 9–14.",
    BAI: [[CHU_DE_KT[0], [9, 10]], [CHU_DE_KT[1], [11, 12]], [CHU_DE_KT[2], [13]], [CHU_DE_KT[3], [14]]],
    RUT_GON: { [CHU_DE_KT[0]]: TEN_BAI_KT[0] + ". " + TEN_BAI_KT[1], [CHU_DE_KT[1]]: TEN_BAI_KT[2] + ". " + TEN_BAI_KT[3], [CHU_DE_KT[2]]: TEN_BAI_KT[4] }, KHONG: {},
    NHAC: ["Giáo dục kinh tế và pháp luật 11, Bài 9–14", "Phần lớn là câu tình huống", "chỉ kiểm tra đến Bài 12", "Bài 15 (khiếu nại, tố cáo)"],
    CUOI: "thì xem đề cương của trường." }
];
const ten = new Map(), monCua = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "11-gk2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "11-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "11-gk2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 11 · Giữa kì II · Đề ngẫu nhiên" && pool.grade === 11 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 11 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 11 · Giữa kì II · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => { ten.set(q, m.ki + (k + 1) + "#" + (i + 1)); monCua.set(q, m); });
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [SH, KT] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì II lớp 11, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi gk2-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk2-l11 ghi “" + m.PHAM_VI + "”");
    const [, tu, den] = /Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở gk2-l11");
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

/* ---------- Sinh học: bảng theo sách ----------
   CUNG_PHAN_XA: năm bộ phận của cung phản xạ theo đường đi của xung thần kinh (Bài 17), mỗi bộ phận kèm các cách gọi dùng trong đề.
   BIEN_THAI: kiểu phát triển theo các giai đoạn của vòng đời (Bài 22): có giai đoạn nhộng là biến thái hoàn toàn; con non (“… non”) lột xác
   nhiều lần, không qua nhộng là biến thái không hoàn toàn. TEN_SYNAPSE: tên ngắn của các bộ phận synapse trong lời giải. */
const CUNG_PHAN_XA = [["Thụ thể cảm giác", "Bộ phận tiếp nhận kích thích từ môi trường"], ["Đường dẫn truyền hướng tâm"], ["Bộ phận trung ương (não bộ, tuỷ sống)"],
  ["Đường dẫn truyền li tâm"], ["Cơ quan đáp ứng (cơ, tuyến)", "Bộ phận đáp ứng (cơ, tuyến)"]];
const BIEN_THAI = (cot) => { if (cot.includes("Nhộng")) return "biến thái hoàn toàn"; assert.ok(cot.some((t) => / non$/.test(t)), "vòng đời không nhộng phải có giai đoạn con non"); return "biến thái không hoàn toàn"; };
const TEN_SYNAPSE = { "túi chứa chất chuyển giao thần kinh": "các túi", "màng trước synapse": "màng trước", "thụ thể ở màng sau synapse": "thụ thể" };
/* HUONG_DONG: các kiểu hướng động theo tác nhân (Bài 15) và dấu hiệu nhận ra tác nhân trong đề; mọc về phía tác nhân là hướng động dương, mọc
   tránh xa là âm. UNG_DONG: hai kiểu ứng động theo sinh trưởng, hai kiểu theo tác nhân mà sách kể (quang ứng động, nhiệt ứng động). HORMONE: hormone thực vật (Bài 20: nhóm kích thích, nhóm ức chế sinh trưởng), hormone ở động vật
   (Bài 22: động vật có xương sống, côn trùng), viết như sách; VAI_TRO: vai trò theo sách mà đề dùng. TAP_TINH: hai loại tập tính, các dạng tập
   tính (tập tính xã hội gồm thứ bậc, hợp tác, vị tha), các hình thức học tập (Bài 18), mỗi hình thức kèm dấu hiệu nhận ra trong đề. */
const HUONG_DONG = { sáng: /ánh sáng/, "trọng lực": /trọng lực/, nước: /nguồn nước|chỗ ẩm/, hoá: /muối|phân bón|chất khoáng|kim loại nặng/, "tiếp xúc": /chạm vào|đụng vào/ };
const tacNhan = (s) => { const k = Object.keys(HUONG_DONG).filter((h) => HUONG_DONG[h].test(s)); assert.equal(k.length, 1, "đề cho đúng một tác nhân của hướng động"); return k[0]; };
const UNG_DONG = ["ứng động sinh trưởng", "ứng động không sinh trưởng", "quang ứng động", "nhiệt ứng động"];
const HORMONE = { "kích thích sinh trưởng": ["auxin", "gibberellin", "cytokinin"], "ức chế sinh trưởng": ["abscisic acid", "ethylene"],
  "động vật có xương sống": ["GH", "thyroxine", "testosterone", "estrogen"], "côn trùng": ["ecdysone", "juvenile"] };
const VAI_TRO = { auxin: ["ra rễ", "ưu thế ngọn", "ức chế chồi bên"], gibberellin: ["kéo dài thân", "tăng chiều dài lóng", "nảy mầm"], cytokinin: ["tạo chồi", "chồi bên phát triển"],
  "abscisic acid": ["ngủ nghỉ", "đóng khí khổng"], ethylene: ["thể khí", "chín quả"],
  GH: ["phân chia", "tăng kích thước", "xương dài"], thyroxine: ["chuyển hoá", "hệ thần kinh"], testosterone: ["dậy thì ở nam", "cơ bắp"], estrogen: ["dậy thì ở nữ"] };
const TAP_TINH = { loai: ["bẩm sinh", "học được"], dang: ["kiếm ăn", "bảo vệ lãnh thổ", "di cư", "sinh sản", "xã hội", "thứ bậc", "hợp tác", "vị tha"],
  hoc: { "quen nhờn": /thôi phản ứng|vô hại/, "in vết": /ngay sau khi (?:sinh|nở)|đi theo vật đầu tiên/, "học nhận biết không gian": /đường về|vị trí tổ/,
    "điều kiện hoá đáp ứng": /chuông|bật đèn/, "điều kiện hoá hành động": /thưởng|khen/, "học xã hội": /quan sát [^.]*(?:mẹ|con khác|bầy)/, "giải quyết vấn đề": /chồng các thùng|lần đầu gặp/ } };
const hinhThucHoc = (s) => { const k = Object.keys(TAP_TINH.hoc).filter((h) => TAP_TINH.hoc[h].test(s)); assert.equal(k.length, 1, "đề cho dấu hiệu của đúng một hình thức học tập"); return k[0]; };
const hoa = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- GDKT&PL: bảng theo sách in năm 2026 ----------
   TUOI: tuổi để bầu cử, ứng cử (Hiến pháp), biểu quyết khi Nhà nước trưng cầu ý dân (Luật Trưng cầu ý dân), Bài 13–14. TI_LE_NU: phụ nữ ít
   nhất 35% tổng số người trong danh sách chính thức những người ứng cử (Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân, Bài 10).
   CO_QUAN_BAU: bầu cùng một ngày thì mỗi cử tri nhận một phiếu cho mỗi cơ quan (đại biểu Quốc hội, đại biểu Hội đồng nhân dân cấp tỉnh, cấp
   xã: chính quyền địa phương hai cấp). BO_PHIEU: các việc cử tri tự làm khi đi bầu, theo thứ tự (Bài 14); VIEC_KHAC: việc của tổ chức phụ
   trách bầu cử hay của người ứng cử. */
const TUOI = { bauCu: 18, ungCu: 21, trungCau: 18 };
const TI_LE_NU = 35;
const CO_QUAN_BAU = ["đại biểu Quốc hội", "đại biểu Hội đồng nhân dân tỉnh", "đại biểu Hội đồng nhân dân xã"];
const BO_PHIEU = ["Xem tên mình trong danh sách cử tri", "Đến nơi bỏ phiếu, xuất trình thẻ cử tri", "Nhận phiếu bầu, tự viết phiếu", "Bỏ phiếu vào hòm phiếu"];
const VIEC_KHAC = ["Nộp đơn xin tự ứng cử", "Kiểm phiếu, công bố kết quả", "Niêm yết danh sách cử tri"];
// LUAT, CO_QUAN: tên luật, cơ quan mà kho dùng, viết đúng như sách in năm 2026 (có OnUp-Book thì đối chiếu với chữ của cuốn)
const LUAT = ["Hiến pháp", "Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân", "Luật Trưng cầu ý dân", "Luật Bình đẳng giới", "Luật Tín ngưỡng, tôn giáo"];
const CO_QUAN = ["Quốc hội", "Hội đồng nhân dân", "Uỷ ban nhân dân", "Chính phủ", "Toà án nhân dân", "Uỷ ban bầu cử", "Mặt trận Tổ quốc Việt Nam"];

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
/* Hạt nảy mầm đặt nằm ngang: hạt là một circle sun-soft; thân, rễ là hai polyline (stroke ok, sun) mọc ra từ mép hạt, đoạn đầu nằm ngang, về
   hai phía của hạt; nhãn “thân”, “rễ” ở sát đầu cuối của đúng đường đó; mũi tên trọng lực (line ink thẳng đứng, đầu mũi tên polygon) có nhãn
   “trọng lực”. Trả chiều cong ở đầu thân, đầu rễ (“lên”, “xuống”, “ngang” theo hình) và chiều của mũi tên trọng lực. */
const docCayNgang = (svg, at) => {
  const hat = tags(svg, "circle").filter((c) => c.fill === "sun-soft"); assert.equal(hat.length, 1, at + ": một hạt");
  const [cx, cy, r] = ["cx", "cy", "r"].map((k) => +hat[0][k]), PL = tags(svg, "polyline"), T = texts(svg);
  const nhanh = (stroke, ten_) => {
    const p = PL.filter((l) => l.stroke === stroke); assert.equal(p.length, 1, at + ": một đường " + ten_);
    const P = diem(p[0].points), cuoi = P[P.length - 1];
    assert.ok(Math.abs(Math.hypot(P[0][0] - cx, P[0][1] - cy) - r) < 1 && P[1][1] === P[0][1], at + ": " + ten_ + " mọc ra từ mép hạt, đoạn đầu nằm ngang");
    const t = T.filter((u) => u.t === ten_); assert.equal(t.length, 1, at + ": một nhãn “" + ten_ + "”");
    const h = hopChu(t[0]); assert.ok(kcChu(h, cuoi) < 20 && PL.every((l) => diem(l.points).every((q) => (q[0] === cuoi[0] && q[1] === cuoi[1]) || kcChu(h, q) > kcChu(h, cuoi))), at + ": nhãn “" + ten_ + "” ở sát đầu " + ten_);
    return { phia: Math.sign(P[1][0] - P[0][0]), cong: cuoi[1] < P[0][1] - 20 ? "lên" : cuoi[1] > P[0][1] + 20 ? "xuống" : "ngang" };
  };
  const than = nhanh("ok", "thân"), re = nhanh("sun", "rễ");
  assert.equal(than.phia, -re.phia, at + ": thân và rễ mọc ra hai phía của hạt");
  const L = tags(svg, "line").filter((l) => l.stroke === "ink"), dau = tags(svg, "polygon");
  assert.ok(L.length === 1 && dau.length === 1 && L[0].x1 === L[0].x2, at + ": một mũi tên trọng lực thẳng đứng");
  const D = diem(dau[0].points), y1 = Math.min(+L[0].y1, +L[0].y2), y2 = Math.max(+L[0].y1, +L[0].y2);
  const mui = D.find((p) => p[1] > y2) ? "xuống" : D.find((p) => p[1] < y1) ? "lên" : null;
  assert.ok(mui && D.some((p) => Math.abs(p[0] - +L[0].x1) < 0.5 && (p[1] > y2 || p[1] < y1)), at + ": đầu mũi tên ở một đầu của đoạn thẳng");
  assert.ok(T.some((u) => u.t === "trọng lực"), at + ": có nhãn “trọng lực”");
  chuHinh(svg, at); daDoc.add(svg);
  return { than: than.cong, re: re.cong, trongLuc: mui };
};
/* Synapse hoá học: chuỳ synapse, tế bào sau là hai rect surface (trái, phải); màng trước, màng sau là hai đoạn thẳng đứng đậm (stroke-width 4)
   ở mép phải của chuỳ, mép trái của tế bào sau, cách nhau từ 16; các túi (circle sun-soft) nằm trong chuỳ; các thụ thể (rect acc) sát màng
   sau, phía tế bào sau. Mỗi nhãn (n) có đúng một đường chỉ (line muted) đi từ sát nhãn tới một điểm: trong một túi, trên màng trước, trong khe
   (giữa hai màng), trên một thụ thể hay trên màng sau; mỗi nhãn một bộ phận khác nhau. Trả { nhãn: tên bộ phận }. */
const docSynapse = (svg, at) => {
  const mang = tags(svg, "line").filter((l) => +l["stroke-width"] === 4 && l.x1 === l.x2).map((l) => ({ x: +l.x1, y: [+l.y1, +l.y2].sort((a, b) => a - b) })).sort((a, b) => a.x - b.x);
  assert.equal(mang.length, 2, at + ": hai màng"); const [truoc, sau] = mang; assert.ok(sau.x - truoc.x >= 16, at + ": khe synapse đủ rộng để chỉ vào");
  const RR = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill }));
  const tb = RR.filter((r) => r.fill === "surface").sort((a, b) => a.x - b.x); assert.equal(tb.length, 2, at + ": chuỳ synapse và tế bào sau");
  assert.ok(Math.abs(tb[0].x + tb[0].w - truoc.x) < 0.5 && Math.abs(tb[1].x - sau.x) < 0.5, at + ": màng trước ở mép chuỳ, màng sau ở mép tế bào sau");
  const tui = tags(svg, "circle").filter((c) => c.fill === "sun-soft").map((c) => ({ x: +c.cx, y: +c.cy, r: +c.r }));
  assert.ok(tui.length >= 3 && tui.every((c) => c.x + c.r < truoc.x && c.x - c.r > tb[0].x), at + ": các túi nằm trong chuỳ");
  const tt = RR.filter((r) => r.fill === "acc"); assert.ok(tt.length >= 2 && tt.every((r) => r.x >= sau.x && r.x <= sau.x + 4), at + ": thụ thể sát màng sau");
  const boPhan = (p) => {
    const ra = [];
    if (tui.some((c) => Math.hypot(p[0] - c.x, p[1] - c.y) <= c.r + 1)) ra.push("túi chứa chất chuyển giao thần kinh");
    if (Math.abs(p[0] - truoc.x) <= 2 && p[1] >= truoc.y[0] && p[1] <= truoc.y[1]) ra.push("màng trước synapse");
    if (p[0] > truoc.x + 4 && p[0] < sau.x - 4 && p[1] >= sau.y[0] && p[1] <= sau.y[1]) ra.push("khe synapse");
    if (tt.some((r) => p[0] >= r.x - 1 && p[0] <= r.x + r.w + 1 && p[1] >= r.y - 1 && p[1] <= r.y + r.h + 1)) ra.push("thụ thể ở màng sau synapse");
    else if (Math.abs(p[0] - sau.x) <= 2 && p[1] >= sau.y[0] && p[1] <= sau.y[1]) ra.push("màng sau synapse");
    assert.equal(ra.length, 1, at + ": đường chỉ trỏ vào đúng một bộ phận (điểm " + p + ")"); return ra[0];
  };
  const T = texts(svg).filter((t) => /^\(\d\)$/.test(t.t)), chi = tags(svg, "line").filter((l) => l.stroke === "muted").map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  assert.equal(chi.length, T.length, at + ": mỗi nhãn một đường chỉ");
  const ra = {};
  T.forEach((t) => {
    const h = hopChu(t), d = chi.filter((l) => Math.min(kcChu(h, l[0]), kcChu(h, l[1])) < 6); assert.equal(d.length, 1, at + ": nhãn " + t.t + " có đúng một đường chỉ");
    ra[t.t] = boPhan(kcChu(h, d[0][0]) < kcChu(h, d[0][1]) ? d[0][1] : d[0][0]);
  });
  assert.equal(new Set(Object.values(ra)).size, T.length, at + ": mỗi nhãn chỉ một bộ phận khác nhau");
  chuHinh(svg, at); daDoc.add(svg);
  return ra;
};
/* Đồ thị điện thế màng: trục đứng, trục ngang (line ink); vạch số bên trái trục đứng (chữ +45, 0, −65 căn phải, mức của vạch ở y − 5), trục
   ngang ở mức 0, mọi vạch cùng một tỉ lệ; đường đồ thị (polyline acc) đi từ trái sang phải. Mỗi đoạn của đường xếp loại như Hình 17.6 của
   sách: trước đỉnh, đi lên ở mức âm là khử cực, đi lên ở mức dương là đảo cực (đoạn đi lên không vắt qua mức 0); từ đỉnh đi xuống đến khi về
   mức điện thế nghỉ là tái phân cực; còn lại (nằm ngang, sau khi về mức nghỉ) không là giai đoạn nào. Mỗi nhãn (n) cách đoạn gần nhất dưới 16
   (đoạn đó là một giai đoạn), đoạn gần nhất thuộc loại khác cách xa hơn ít nhất 8. Trả điện thế nghỉ (mức của điểm đầu), đỉnh, giai đoạn
   của mỗi nhãn. */
const docDienThe = (svg, at) => {
  const truc = tags(svg, "line").filter((l) => l.stroke === "ink"), T = texts(svg);
  const dung = truc.filter((l) => l.x1 === l.x2), ngang = truc.filter((l) => l.y1 === l.y2); assert.ok(dung.length === 1 && ngang.length === 1, at + ": hai trục");
  const vach = T.filter((t) => /^[+−]?\d+$/.test(t.t)).map((t) => ({ v: +t.t.replace("−", "-"), y: t.at[1] - 5, t }));
  assert.ok(vach.length >= 3 && vach.every((v) => v.t.anchor === "end" && v.t.at[0] <= +dung[0].x1), at + ": vạch số ở bên trái trục đứng");
  const z = vach.find((v) => v.v === 0), d1 = vach.find((v) => v.v > 0); assert.ok(z && d1 && Math.abs(z.y - +ngang[0].y1) < 0.5, at + ": trục ngang ở mức 0");
  const k = (z.y - d1.y) / d1.v; vach.forEach((v) => assert.ok(Math.abs(z.y - k * v.v - v.y) < 0.6, at + ": các vạch số cùng một tỉ lệ"));
  const muc = (y_) => Math.round(((z.y - y_) / k) * 10) / 10;
  const P = diem(tags(svg, "polyline").find((p) => p.stroke === "acc").points);
  assert.ok(P.every((p, i) => i === 0 || p[0] > P[i - 1][0]), at + ": đồ thị đi từ trái sang phải");
  const nghi = muc(P[0][1]), iDinh = P.reduce((a, p, i) => (p[1] < P[a][1] ? i : a), 0);
  let iVe = iDinh + 1; while (iVe < P.length - 1 && muc(P[iVe][1]) > nghi) iVe++;
  const loai = P.slice(1).map((p, i) => {
    const va = muc(P[i][1]), vb = muc(p[1]);
    if (i < iDinh && vb > va) { assert.ok(va >= 0 || vb <= 0, at + ": đoạn đi lên không vắt qua mức 0"); return vb <= 0 ? "khử cực" : "đảo cực"; }
    return i >= iDinh && i < iVe ? "tái phân cực" : "khác";
  });
  const ra = {};
  T.filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => {
    const h = hopChu(t), kc = (i) => { let m = Infinity; for (let s = 0; s <= 40; s++) m = Math.min(m, kcChu(h, [P[i][0] + ((P[i + 1][0] - P[i][0]) * s) / 40, P[i][1] + ((P[i + 1][1] - P[i][1]) * s) / 40])); return m; };
    const d = loai.map((l, i) => ({ l, d: kc(i) })).sort((a, b) => a.d - b.d), khac = d.find((e) => e.l !== d[0].l);
    assert.ok(d[0].d < 16 && d[0].l !== "khác", at + ": nhãn " + t.t + " ở sát một giai đoạn của đồ thị");
    assert.ok(!khac || khac.d >= d[0].d + 8, at + ": nhãn " + t.t + " không lẫn sang đoạn khác loại");
    ra[t.t] = d[0].l;
  });
  chuHinh(svg, at); daDoc.add(svg);
  return { nghi, dinh: muc(P[iDinh][1]), nhan: ra };
};
/* Mặt cắt thân cây gỗ: vỏ là circle stroke ink, lõi là circle fill sun; mỗi lớp gỗ mùa khô là một circle stroke acc cùng tâm, bán kính nằm giữa
   lõi và vỏ, hai lớp liền nhau cách nhau từ 10 (đếm được bằng mắt ở bề rộng 320). Trả số lớp đó. */
const docVongGo = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ x: +c.cx, y: +c.cy, r: +c.r, c }));
  const vo = C.filter((c) => c.c.stroke === "ink"), loi = C.filter((c) => c.c.fill === "sun"), vong = C.filter((c) => c.c.stroke === "acc").sort((a, b) => a.r - b.r);
  assert.ok(vo.length === 1 && loi.length === 1 && loi[0].x === vo[0].x && loi[0].y === vo[0].y, at + ": một vỏ, một lõi cùng tâm");
  assert.ok(vong.length >= 2 && vong.every((c) => c.x === vo[0].x && c.y === vo[0].y && c.r > loi[0].r + 6 && c.r < vo[0].r - 4), at + ": các vòng cùng tâm, nằm giữa lõi và vỏ");
  vong.slice(1).forEach((c, i) => assert.ok(c.r - vong[i].r >= 10, at + ": hai vòng liền nhau cách nhau từ 10"));
  chuHinh(svg, at); daDoc.add(svg);
  return vong.length;
};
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
/* Hai sơ đồ một cột đặt cạnh nhau (như docThangBac), nhãn của cột (“(1)”, “(2)”) căn giữa ở trên ô đầu. Trả { nhãn: [chữ các ô] }. */
const docHaiCot = (svg, at) => {
  const Rr = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })), T = texts(svg), doan = tags(svg, "line").filter((l) => l.x1 === l.x2);
  const xs = [...new Set(Rr.map((r) => r.x))].sort((a, b) => a - b); assert.equal(xs.length, 2, at + ": hai cột");
  const ra = {};
  xs.forEach((x) => {
    const cot = Rr.filter((r) => r.x === x).sort((a, b) => a.y - b.y), giua = x + cot[0].w / 2;
    const nhan = T.filter((u) => /^\(\d\)$/.test(u.t) && u.anchor === "middle" && Math.abs(u.at[0] - giua) < 0.5 && u.at[1] < cot[0].y); assert.equal(nhan.length, 1, at + ": một nhãn trên mỗi cột");
    ra[nhan[0].t] = cot1(cot, T, doan, at);
  });
  assert.equal(tags(svg, "polygon").length, Object.values(ra).reduce((s, c) => s + c.length - 1, 0), at + ": mỗi mũi tên một đầu mũi tên");
  chuHinh(svg, at); daDoc.add(svg);
  return ra;
};

/* ---------- các câu cần tính, cần đối chiếu ----------
   id: sh1, sh2 (Sinh học Đề 1, 2), kt1, kt2 (GDKT&PL Đề 1, 2); has: đoạn chữ có trong đúng một câu. right(q) trả đáp án tính được (số, lựa
   chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận. */
const SO_CHU = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5 };
const CHECKS = [
  // ---- Sinh học, Đề 1 ----
  { id: "sh1", has: "đặt nằm ngang trên bông ẩm trong hộp kín, tối", right: (q) => {
    const h = docCayNgang(q.svg, "hạt nảy mầm nằm ngang"); assert.ok(h.than === "lên" && h.re === "xuống" && h.trongLuc === "xuống", "hình: thân cong lên, rễ cong xuống, trọng lực hướng xuống");
    assert.ok(/^Rễ thể hiện hướng trọng lực dương\.$/.test(q.o[0]) && /ánh sáng/.test(q.o[1]) && /ứng động sinh trưởng/.test(q.o[3]), "bốn ý như đã kiểm");
    // a) rễ cong cùng chiều trọng lực: hướng trọng lực dương; b) hộp tối, không có ánh sáng; d) tác nhân có hướng xác định: hướng động
    coX(q, "hướng trọng lực âm", "hướng động"); return [h.re === h.trongLuc, /hộp kín, tối/.test(q.q) ? false : null, null, false]; } },
  { id: "sh1", has: "Hình bên là sơ đồ một synapse hoá học", right: (q) => {
    const nh = docSynapse(q.svg, "synapse"), so_ = /số (\(\d\))/.exec(q.q)[1];
    q.o.slice(1).forEach((o) => assert.ok(Object.values(nh).includes(o) && o !== nh[so_], "lựa chọn sai là tên một bộ phận khác có trong hình: " + o));
    Object.keys(nh).filter((k) => k !== so_).forEach((k) => coX(q, TEN_SYNAPSE[nh[k]] + " " + k)); coX(q, "Số " + so_ + " chỉ khoảng hẹp giữa màng trước");
    return nh[so_]; } },
  { id: "sh1", has: "Hình bên là đồ thị điện thế màng của một neuron", right: (q) => {
    const d = docDienThe(q.svg, "điện thế màng"), [nghi] = so(q.o[0], "Điện thế nghỉ của neuron này là # mV.");
    assert.ok(/^Ở đoạn \(2\), mặt trong màng mang điện dương so với mặt ngoài\.$/.test(q.o[1]) && /^Đoạn \(3\) là giai đoạn khử cực\.$/.test(q.o[2]) && /chưa bị kích thích, mặt trong màng mang điện dương/.test(q.o[3]), "bốn ý như đã kiểm");
    assert.ok(d.dinh > 0 && d.nghi < 0, "đỉnh dương, điện thế nghỉ âm");
    coX(q, "mức " + vn(d.nghi) + " mV", "đoạn (2) là giai đoạn " + d.nhan["(2)"], "(1) là " + d.nhan["(1)"], "(3) là " + d.nhan["(3)"]);
    // ở giai đoạn đảo cực điện thế màng dương: mặt trong dương hơn mặt ngoài; khi nghỉ điện thế âm: mặt trong âm
    return [gan(nghi, d.nghi), d.nhan["(2)"] === "đảo cực", d.nhan["(3)"] === "khử cực", d.nghi > 0]; } },
  { id: "sh1", has: "Trên cùng quãng đường 0,9 m", right: (q) => {
    const [v1] = so(q.q, "trên một sợi có bao myelin với tốc độ # m/s"), [v2] = so(q.q, "không có bao myelin với tốc độ # m/s"), [s] = so(q.q, "quãng đường # m");
    assert.ok(v1 > v2, "sợi có bao myelin dẫn truyền nhanh hơn (sách)"); assert.equal(q.unit, "ms");
    const t1 = (s / v1) * 1000, t2 = (s / v2) * 1000;
    coX(q, vn(s) + " : " + vn(v1) + " = " + vn(s / v1) + " s = " + vn(t1) + " ms", vn(s) + " : " + vn(v2) + " = " + vn(s / v2) + " s = " + vn(t2) + " ms", vn(t2) + " − " + vn(t1) + " = " + vn(t2 - t1) + " ms");
    return t2 - t1; } },
  { id: "sh1", has: "Một trại nuôi cá muốn mỗi lần bật đèn xanh", essay: (q) => {
    assert.ok(/^Bài gợi ý: a\) .+ b\) .+$/s.test(q.x), "bài gợi ý có hai ý a), b)");
    coThang(q, "kích thích có điều kiện", "kích thích không điều kiện", "Lặp lại", "phản xạ có điều kiện", "không được củng cố");
    coX(q, "nhiều lần", "phản xạ có điều kiện", "không di truyền", "củng cố"); } },
  { id: "sh1", has: "mặt cắt ngang thân một cây gỗ", right: (q) => {
    const k = docVongGo(q.svg, "vòng gỗ"); assert.ok(q.q.includes("mỗi vòng tròn bên trong lớp vỏ là lớp gỗ được tạo ra vào mùa khô của một năm")); assert.equal(q.unit, "năm");
    coX(q, "Đếm được " + k + " vòng tròn", k + " năm tuổi"); return k; } },
  { id: "sh1", has: "ruồi đục quả (1) và rầy nâu hại lúa (2)", right: (q) => {
    const c = docHaiCot(q.svg, "hai vòng đời"), bt = (k) => BIEN_THAI(c[k]);
    assert.ok(/^Ở ruồi đục quả, giòi khác hẳn ruồi trưởng thành/.test(q.o[0]) && /^Rầy nâu phát triển qua biến thái hoàn toàn\.$/.test(q.o[1]) && /^Rầy nâu non lột xác nhiều lần/.test(q.o[2]), "bốn ý như đã kiểm");
    assert.ok(c["(1)"].includes("Giòi") && c["(2)"].includes("Rầy non"), "hình có giòi, rầy non");
    coX(q, "đó là " + bt("(2)"));
    // biến thái hoàn toàn: ấu trùng khác hẳn con trưởng thành, phải qua nhộng; không hoàn toàn: con non lột xác nhiều lần, dần giống con trưởng thành
    return [bt("(1)") === "biến thái hoàn toàn", bt("(2)") === "biến thái hoàn toàn", bt("(2)") === "biến thái không hoàn toàn", null]; } },
  { id: "sh1", has: "Tua cuốn của cây chanh leo", right: (q) => {
    q.o.forEach((o) => assert.ok(Object.keys(HUONG_DONG).some((h) => o === "Hướng " + h) || UNG_DONG.includes(o.toLowerCase()), "lựa chọn là tên một kiểu hướng động, ứng động: " + o));
    return "Hướng " + tacNhan(q.q); } },
  { id: "sh1", has: "Ở người, hormone nào kích thích tế bào phân chia", right: (q) => {
    assert.deepEqual(q.o.map((o) => o.toLowerCase()).sort(), HORMONE["động vật có xương sống"].map((h) => h.toLowerCase()).sort(), "lựa chọn là bốn hormone của Bài 22");
    const hop = HORMONE["động vật có xương sống"].filter((h) => VAI_TRO[h].every((v) => q.q.includes(v)));
    assert.equal(hop.length, 1, "đúng một hormone có mọi vai trò mà đề nêu"); return hoa(hop[0]); } },
  { id: "sh1", has: "Bạn Ngân ghi vào sổ tay vài điều về hormone thực vật", right: (q) => {
    const co = (h, v) => VAI_TRO[h].includes(v);
    assert.ok(/^Abscisic acid tích luỹ nhiều ở hạt, chồi đang ngủ nghỉ\.$/.test(q.o[0]) && /^Ethylene là hormone thực vật tồn tại ở thể khí\.$/.test(q.o[1]) && /^Auxin kích thích chồi bên phát triển/.test(q.o[2]) && /^Cytokinin phối hợp với auxin/.test(q.o[3]), "bốn ý như đã kiểm");
    return [co("abscisic acid", "ngủ nghỉ"), co("ethylene", "thể khí"), co("auxin", "chồi bên phát triển"), co("cytokinin", "tạo chồi")]; } },
  { id: "sh1", has: "cành giâm hoa hồng nhanh ra rễ", right: (q) => {
    const tv = [...HORMONE["kích thích sinh trưởng"], ...HORMONE["ức chế sinh trưởng"]], dung = tv.filter((h) => VAI_TRO[h].includes("ra rễ")); assert.equal(dung.length, 1);
    q.o.forEach((o) => assert.equal(tv.filter((h) => o.includes(h)).length, 1, "mỗi lựa chọn dùng đúng một hormone thực vật: " + o));
    return q.o.find((o) => o.includes(dung[0])); } },
  { id: "sh1", has: "Khỉ con trong vườn thú quan sát khỉ mẹ", right: (q) => { q.o.forEach((o) => assert.ok(TAP_TINH.hoc[o.toLowerCase()], "lựa chọn là một hình thức học tập: " + o)); return hoa(hinhThucHoc(q.q)); } },
  { id: "sh1", has: "con đực đầu đàn được ăn trước", right: (q) => {
    q.o.forEach((o) => { const m = y(o, /^Tập tính (.+?)(?: \((.+)\))?$/); assert.ok(TAP_TINH.dang.some((d) => m[1].startsWith(d)) && (!m[2] || TAP_TINH.dang.includes(m[2])), "lựa chọn là một dạng tập tính: " + o); });
    assert.ok(/đầu đàn/.test(q.q) && /nhường/.test(q.q), "tình huống có con đầu đàn, các con khác nhường"); return "Tập tính xã hội (thứ bậc)"; } },
  // ---- Sinh học, Đề 2 ----
  { id: "sh2", has: "Rễ cây mọc tránh xa vùng đất có nồng độ muối", right: (q) => {
    q.o.forEach((o) => assert.ok(/^hướng (?:sáng|trọng lực|nước|hoá|tiếp xúc) (?:dương|âm)$/.test(o) || UNG_DONG.includes(o), "lựa chọn là tên một kiểu hướng động, ứng động: " + o));
    return "hướng " + tacNhan(q.q) + (/tránh xa/.test(q.q) ? " âm" : " dương"); } },
  { id: "sh2", has: "giúp con vật thôi phản ứng với một kích thích vô hại", right: (q) => { q.o.forEach((o) => assert.ok(TAP_TINH.hoc[o.toLowerCase()], "lựa chọn là một hình thức học tập: " + o)); return hoa(hinhThucHoc(q.q)); } },
  { id: "sh2", has: "thưởng cho chú ngựa một miếng cà rốt", right: (q) => { q.o.forEach((o) => assert.ok(TAP_TINH.hoc[o.toLowerCase()], "lựa chọn là một hình thức học tập: " + o)); return hoa(hinhThucHoc(q.q)); } },
  { id: "sh2", has: "sơ đồ các bộ phận của một cung phản xạ", right: (q) => {
    const c = docThangBac(q.svg, "cung phản xạ"), k = c.indexOf("(?)"); assert.equal(c.length, CUNG_PHAN_XA.length, "đủ năm bộ phận");
    c.forEach((t, i) => i === k || assert.ok(CUNG_PHAN_XA[i].includes(t), "ô " + (i + 1) + " đúng thứ tự của cung phản xạ: " + t));
    const dung = q.o.filter((o) => CUNG_PHAN_XA[k].includes(o)); assert.equal(dung.length, 1, "đúng một lựa chọn hợp ô (?)");
    return dung[0]; } },
  { id: "sh2", has: "ba neuron trung gian nối tiếp nhau", right: (q) => {
    const dem = (ten_) => { const m = new RegExp("(" + Object.keys(SO_CHU).join("|") + ") neuron " + ten_).exec(q.q); assert.ok(m, "đọc số neuron " + ten_); return SO_CHU[m[1]]; };
    const a = dem("cảm giác"), b = dem("trung gian"), c = dem("vận động"), nc = /qua một synapse thần kinh – cơ/.test(q.q) ? 1 : 0, N = a + b + c;
    coX(q, a + " + " + b + " + " + c + " = " + N + " neuron", N + " − 1 = " + (N - 1) + " synapse", (N - 1) + " + " + nc + " = " + (N - 1 + nc) + " synapse");
    return N - 1 + nc; } },
  { id: "sh2", has: "dung dịch gibberellin có nồng độ 40 mg/L", right: (q) => {
    const [V] = so(q.q, "pha # L"), [c] = so(q.q, "nồng độ # mg/L"); assert.equal(q.unit, "mg");
    coX(q, vn(c) + " · " + vn(V) + " = " + vn(c * V) + " (mg)"); return c * V; } },
  // ---- GDKT&PL, Đề 1 ----
  { id: "kt1", has: "danh sách chính thức những người ứng cử đại biểu Quốc hội có 870 người", right: (q) => {
    const [n_] = so(q.q, "có # người"), k = Math.ceil((n_ * TI_LE_NU) / 100); assert.ok(q.q.includes("tỉ lệ tối thiểu") && q.q.includes("phụ nữ"));
    coX(q, "ít nhất " + TI_LE_NU + "%", vn(n_) + " · " + TI_LE_NU + "% = " + vn((n_ * TI_LE_NU) / 100), "ít nhất là " + k + " người"); return k; } },
  { id: "kt1", has: "Khi Nhà nước tổ chức trưng cầu ý dân, công dân phải đủ bao nhiêu tuổi", right: (q) => {
    q.o.forEach((o) => y(o, /^Đủ \d+ tuổi$/)); coX(q, "đủ mười tám tuổi"); return "Đủ " + TUOI.trungCau + " tuổi"; } },
  { id: "kt1", has: "Khu vực bỏ phiếu số 2 có 1 240 cử tri", right: (q) => {
    const [n_] = so(q.q, "có # cử tri"), cq = CO_QUAN_BAU.filter((c) => q.q.includes(c)); assert.equal(cq.length, 3, "bầu ba cơ quan");
    assert.ok(q.q.includes("trong cùng một ngày") && q.q.includes("mọi cử tri đều đi bầu"), "cùng một ngày, mọi cử tri đi bầu");
    coX(q, vn(n_) + " · " + cq.length + " = " + vn(n_ * cq.length)); return n_ * cq.length; } },
  { id: "kt1", has: "chú Toản biết một người trong danh sách đã khai sai năm sinh", essay: (q) => {
    assert.ok(/^Bài gợi ý: a\) .+ b\) .+$/s.test(q.x), "bài gợi ý có hai ý a), b)");
    coThang(q, "tố cáo", "trung thực, có căn cứ", "không bịa đặt", "kết quả bầu cử bị sai lệch", "kỉ luật, xử phạt hành chính hoặc truy cứu trách nhiệm hình sự");
    coX(q, "tố cáo", "trung thực, có căn cứ", "kết quả bầu cử bị sai lệch", "truy cứu trách nhiệm hình sự"); } },
  // ---- GDKT&PL, Đề 2 ----
  { id: "kt2", has: "công dân từ bao nhiêu tuổi trở lên có quyền ứng cử", right: (q) => {
    q.o.forEach((o) => y(o, /^Đủ \d+ tuổi$/)); coX(q, "đủ hai mươi mốt tuổi"); return "Đủ " + TUOI.ungCu + " tuổi"; } },
  { id: "kt2", has: "sơ đồ các việc một cử tri làm khi đi bầu cử", right: (q) => {
    const c = docThangBac(q.svg, "các việc của cử tri"), k = c.indexOf("(?)"); assert.ok(k > 0 && k < c.length - 1, "ô (?) ở giữa");
    c.forEach((t, i) => i === k || assert.equal(t, BO_PHIEU[i], "ô " + (i + 1) + " đúng thứ tự các việc"));
    q.o.slice(1).forEach((o) => assert.ok(VIEC_KHAC.includes(o), "lựa chọn sai là việc của tổ chức phụ trách bầu cử hay người ứng cử: " + o));
    return BO_PHIEU[k]; } },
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
  const cay = hinh("đặt nằm ngang trên bông ẩm"), syn = hinh("sơ đồ một synapse hoá học"), dt = hinh("đồ thị điện thế màng"), go = hinh("mặt cắt ngang thân một cây gỗ");
  const hai = hinh("ruồi đục quả (1)"), cung = hinh("các bộ phận của một cung phản xạ"), bau = hinh("các việc một cử tri làm khi đi bầu cử");
  assert.throws(() => docCayNgang(doi(cay, "88,108 72,120 64,138 62,160", "88,100 72,88 64,70 62,48"), "thử"), /nhãn “rễ”/);
  assert.equal(docCayNgang(doi(doi(cay, "88,108 72,120 64,138 62,160", "88,100 72,88 64,70 62,48"), '<text x="70" y="176"', '<text x="70" y="40"'), "thử").re, "lên");
  assert.equal(docCayNgang(doi(cay, "280,166 292,166 286,178", "280,122 292,122 286,110"), "thử").trongLuc, "lên");
  assert.throws(() => docSynapse(doi(syn, 'x2="183" y2="140"', 'x2="170" y2="120"'), "thử"), /bộ phận khác nhau/);
  assert.throws(() => docSynapse(doi(syn, 'x2="206" y2="102"', 'x2="250" y2="102"'), "thử"), /đúng một bộ phận/);
  assert.equal(docSynapse(doi(syn, 'x2="183" y2="140"', 'x2="196" y2="140"'), "thử")["(3)"], "màng sau synapse");
  assert.throws(() => docDienThe(doi(dt, '<text x="140" y="76" font-size="14" text-anchor="end">(2)</text>', '<text x="190" y="76" font-size="14">(2)</text>'), "thử"), /nhãn \(2\)/);
  assert.throws(() => docDienThe(doi(dt, ">+45<", ">+50<"), "thử"), /tỉ lệ/);
  assert.equal(docDienThe(doi(dt, '<text x="194" y="154" font-size="14">(3)</text>', '<text x="122" y="154" font-size="14" text-anchor="end">(3)</text>').replace('<text x="122" y="154" font-size="14" text-anchor="end">(1)</text>', ""), "thử").nhan["(3)"], "khử cực");
  assert.equal(docVongGo(doi(go, '<circle cx="160" cy="150" r="49" fill="none" stroke="acc" stroke-width="4"/>', ""), "thử"), 8);
  assert.throws(() => docVongGo(doi(go, "</svg>", '<circle cx="160" cy="150" r="54" fill="none" stroke="acc" stroke-width="4"/></svg>'), "thử"), /cách nhau/);
  assert.throws(() => docHaiCot(doi(hai, '<line x1="240" y1="64" x2="240" y2="77" stroke="muted" stroke-width="1.5"/>', ""), "thử"), /mũi tên/);
  assert.equal(BIEN_THAI(docHaiCot(hai, "thử")["(2)"]), "biến thái không hoàn toàn");
  assert.throws(() => docThangBac(doi(cung, ' stroke-dasharray="5 4"', ""), "thử"), /nét đứt/);
  assert.throws(() => docThangBac(bau.replace(/<polygon [^>]*>/, ""), "thử"), /mũi tên/);
  assert.equal(docThangBac(bau, "thử").join("|"), BO_PHIEU.map((v, i) => (i === 2 ? "(?)" : v)).join("|"));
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
// Sinh học: thuật ngữ như sách in năm 2026 (synapse, neuron, myelin, hormone, gibberellin, abscisic acid, thyroxine…; không dùng cách viết cũ)
SH.kho.forEach((q) => chu(q).forEach((s) => {
  assert.ok(!/(?<![\p{L}])(?:xináp|xi náp|nơron|nơ-ron|miêlin|hoocmôn|hoóc-môn|gibêrelin|xitôkinin|êtilen|axit abxixic|tirôxin|testostêrôn|ơstrôgen|ecđixơn|juvenin|gen|ADN|axit amin|prôtêin|hóa)(?![\p{L}])/iu.test(s), ten.get(q) + ": thuật ngữ khác sách: " + s);
}));
// GDKT&PL: tên Hiến pháp, tên luật như sách in năm 2026; không số điều, khoản, mức phạt; không cấp huyện, quận, tên cơ quan cũ
KT.kho.forEach((q) => chu(q).forEach((s) => {
  const at = ten.get(q) + ": ";
  assert.ok(!/Hiến pháp năm/.test(s) || /Hiến pháp năm 2013 \(sửa đổi, bổ sung năm 2025\)/.test(s), at + "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025): " + s);
  assert.ok(!/(?<![\p{L}])(?:Điều|khoản) \d|phạt (?:tiền )?(?:từ )?\d|(?<![\p{L}])Luật [^,.;]*năm \d{4}/u.test(s), at + "không ghi số điều luật, mức phạt, năm của luật: " + s);
  assert.ok(!/(?<![\p{L}])(?:huyện|quận|thị xã)(?![\p{L}])|Lao động – Thương binh|Tổng cục|Chi cục|Sở Kế hoạch/iu.test(s), at + "đơn vị hành chính, tên cơ quan cũ: " + s);
}));
// GDKT&PL: câu tình huống từ một nửa kho: đề bài kể việc của một người (anh Khôi, chị Mai, ông Bảo, Vân 17 tuổi…), một gia đình, lớp,
// công ty, trường, cơ sở, xã, phường, thôn có tên hay không tên
const TINH_HUONG = [/(?:^|[\s(])(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Bb]ạn|[Cc]ụ|[Cc]hú|[Cc]ô) \p{Lu}/u, /(?:[Cc]ông ty(?: may)?|[Dd]oanh nghiệp|[Tt]ỉnh|[Xx]ã|[Pp]hường|[Tt]hôn) \p{Lu}/u,
  /^(?:Gia đình|Nhóm bạn) (?:của )?(?:chị |anh )?\p{Lu}/u, /^Lớp \d+[A-Z]/, /^\p{Lu}\p{Ll}+ \d+ tuổi/u, /^(?:Một (?:trang|trường|cơ sở|nhóm người)|Trưởng thôn|Ở một khu vực)/u,
  /^Bạn hãy đọc tình huống/];
const soTH = KT.kho.filter((q) => TINH_HUONG.some((r) => r.test(q.q))).length;
assert.ok(soTH * 2 >= KT.kho.length, "GDKT&PL: câu tình huống từ một nửa kho (" + soTH + "/" + KT.kho.length + ")");
// GDKT&PL: tuổi bầu cử, ứng cử, trưng cầu ý dân ghi ở mọi câu đúng như TUOI
KT.kho.forEach((q) => chu(q).forEach((s) => {
  [...s.matchAll(/(?:đủ|từ đủ) (\d+|mười tám|hai mươi mốt) tuổi(?: trở lên)?(?: (?:có quyền|thì có quyền|được)) ([^,.;]+)/g)].forEach((m) => {
    const tuoi = { "mười tám": 18, "hai mươi mốt": 21 }[m[1]] || +m[1], viec = m[2];
    if (/ứng cử/.test(viec) && !/bầu cử/.test(viec)) assert.equal(tuoi, TUOI.ungCu, ten.get(q) + ": tuổi ứng cử: " + m[0]);
    else if (/bầu cử|bỏ phiếu|biểu quyết/.test(viec)) assert.equal(tuoi, /trưng cầu/.test(s) ? TUOI.trungCau : TUOI.bauCu, ten.get(q) + ": tuổi bầu cử, biểu quyết: " + m[0]);
  });
}));

// Sinh học: tên hướng động, ứng động, hormone, dạng tập tính, hình thức học tập theo bảng (không dùng tên của sách cũ: hướng đất, hướng quang,
// ứng động sức trương, học ngầm, học khôn…; không nhắc hormone ngoài phạm vi)
{
  const HM = Object.values(HORMONE).flat().map((h) => h.toLowerCase()), CU = /(?<![\p{L}])(?:hướng đất|hướng địa|hướng quang|hướng thuỷ|hướng nhiệt|ứng động sức trương|ứng động tổn thương|học ngầm|học khôn|học liên hệ|florigen|kinetin|AIA|IAA|insulin|adrenaline|progesterone|FSH|LH|prolactin)(?![\p{L}])/iu;
  SH.kho.forEach((q) => chu(q).forEach((s) => {
    const at = ten.get(q) + ": ";
    assert.ok(!CU.test(s), at + "tên khác sách in năm 2026 hoặc ngoài phạm vi: " + s);
    [...s.matchAll(/(?<![\p{L}])hướng (\p{L}+(?: \p{L}+)?) (dương|âm)(?![\p{L}])/giu)].forEach((m) => assert.ok(Object.keys(HUONG_DONG).includes(m[1].toLowerCase()), at + "kiểu hướng động không có trong HUONG_DONG: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])ứng động (không sinh trưởng|sinh trưởng|\p{L}+ \p{L}+)/giu)].forEach((m) => assert.ok(/^(?:không sinh trưởng|sinh trưởng)$/.test(m[1]) || !/^(?:sức|tổn|nở|cụp|quấn)/.test(m[1]), at + "kiểu ứng động không có trong UNG_DONG: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])hormone ([A-Za-z]+(?: acid)?)(?![\p{L}])/gu)].forEach((m) => assert.ok(HM.includes(m[1].toLowerCase()) || /^(?:nào|này|đó|thực|sinh|ở|của|có|được|là|và|trong|ngoại|tổng|tác|ảnh|gây|kích|ức|giúp|làm|tăng)$/.test(m[1]), at + "hormone không có trong HORMONE: " + m[0]));
    [...s.matchAll(/(?<![\p{L}])[Tt]ập tính (\p{L}+(?: \p{L}+){0,3})/gu)].forEach((m) => assert.ok([...TAP_TINH.loai, ...TAP_TINH.dang].some((d) => m[1].startsWith(d)) || /^(?:nào|này|đó|ở|của|là|giúp|có|được|động vật|thường|khác|mới|của)(?: |$)/.test(m[1]), at + "dạng tập tính không có trong TAP_TINH: " + m[0]));
  }));
}
// GDKT&PL: tên luật, cơ quan theo bảng; có OnUp-Book thì mọi tên trong bảng có trong chữ của sách GDKT&PL 11
{
  const BK = path.join(BOOK, "lop-11", KT.sach, "chu.txt"), sach = fs.existsSync(BK) ? " " + fs.readFileSync(BK, "utf8").replace(/\s+/g, " ") + " " : null;
  if (sach) [...LUAT, ...CO_QUAN].forEach((t) => assert.ok(sach.includes(t), "“" + t + "” không có trong chữ của sách GDKT&PL 11"));
  KT.kho.forEach((q) => chu(q).forEach((s) => {
    const at = ten.get(q) + ": ";
    [...s.matchAll(/(?<![\p{L}])(?:Bộ luật|Luật) \p{Lu}[^,.;:?]*/gu)].forEach((m) => assert.ok(LUAT.some((l) => m[0].startsWith(l)), at + "tên luật không có trong LUAT: " + m[0]));
    assert.ok(!/(?<![\p{L}])(?:UBND|HĐND|MTTQ|Ủy ban|Tòa án|Hội đồng bầu cử quốc gia|[Tt]ổ bầu cử|[Bb]an bầu cử)(?![\p{L}])/u.test(s), at + "tên cơ quan viết tắt hoặc sách không có: " + s);
    [...s.matchAll(/(?<![\p{L}])(Uỷ ban|Hội đồng|Toà án|Ban|Tổ|Mặt trận) (\p{Lu}?\p{L}+(?: \p{L}+){0,3})/gu)].forEach((m) => {
      if (/^(?:Uỷ ban|Hội đồng|Toà án)$/.test(m[1]) || /^(?:bầu cử)/.test(m[2])) assert.ok(CO_QUAN.some((c) => m[0].startsWith(c)) || /^Hội đồng Thẩm phán/.test(m[0]), at + "tên cơ quan không có trong CO_QUAN: " + m[0]);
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
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”)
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
    assert.ok(note.endsWith(m.CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + m.CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ”, tên chương (Sinh học, Chương 3), hay tên rút
  // gọn (RUT_GON) mà mọi chữ đều có trong tên các bài
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên các bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, chuong]) => {
      if (chuong) { assert.ok(md.includes("**" + chuong + "**"), m.ma + ": “" + chuong + "” có trong mục lục"); assert.ok(chuong.toLowerCase().endsWith(". " + t.toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương của sách");
        b.forEach((k) => assert.ok(md.indexOf("Bài " + k + ". ") > md.indexOf(chuong) && !/\*\*Chương \d+\./.test(md.slice(md.indexOf(chuong) + chuong.length, md.indexOf("Bài " + k + ". "))), m.ma + ": Bài " + k + " thuộc " + chuong)); }
      else assert.equal(m.RUT_GON[t] || t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   10-sinhhoc.js, 12-sinhhoc.js (cả câu “Lớp 11 · …” của đề thi thử), 7-khtn.js (cảm ứng, tập tính, sinh trưởng và phát triển ở sinh vật),
   8-khtn.js (hệ thần kinh, hormone), 10-ktpl.js (pháp luật, Hiến pháp), 12-ktpl.js (cả câu “Lớp 11 · …”), 8-gdcd.js (các dân tộc), 9-gdcd.js
   (vi phạm pháp luật) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm
   chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải", "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
    "nước cộng hoà xã hội chủ nghĩa việt nam", "hình thức thực hiện pháp luật", "văn bản quy phạm pháp luật", "bao nhiêu", "sau đây",
    "hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "hệ thần kinh", "xung thần kinh", "cảm ứng ở", "sinh trưởng và phát triển", "đại biểu quốc hội",
    "hội đồng nhân dân", "danh sách cử tri", "bình đẳng giới", "dân tộc thiểu số"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["10-sinhhoc.js", "12-sinhhoc.js", "7-khtn.js", "8-khtn.js", "10-ktpl.js", "12-ktpl.js", "8-gdcd.js", "9-gdcd.js"];
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên 9am): câu này hỏi bộ phận trung ương của hệ thần kinh, câu KHTN 8 hỏi bộ phận ngoại biên; đáp án khác nhau
  const GAN_DA_XEM = ["sh1#6 ~ khtn8-ck2-de2"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp
   có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành
   các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của
   môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính,
   Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:ms|s|m/s|m|mV|mg|mg/L|L|năm|người|phiếu|cử tri|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["của động vật", "ở động vật", "của thực vật", "ở thực vật", "của cơ thể", "các tế bào", "tế bào thần kinh", "hệ thần kinh",
  "thần kinh trung", "kinh trung ương", "xung thần kinh", "của cây", "sinh trưởng của", "phát triển của", "trưởng và phát", "và phát triển", "sinh trưởng và",
  "của pháp luật", "quy định của", "theo quy định", "cơ quan có", "quan có thẩm", "có thẩm quyền", "cơ quan nhà", "quan nhà nước", "của nhà nước",
  "hội đồng nhân", "đồng nhân dân", "uỷ ban nhân", "ban nhân dân", "đại biểu quốc", "biểu quốc hội", "đại biểu hội", "biểu hội đồng", "nhân dân xã",
  "nhân dân tỉnh", "danh sách cử", "sách cử tri", "những người ứng", "người ứng cử", "vi phạm pháp", "phạm pháp luật", "trái pháp luật", "đúng pháp luật",
  "bình đẳng giới", "các dân tộc", "dân tộc thiểu", "tộc thiểu số", "tín ngưỡng tôn", "ngưỡng tôn giáo", "cộng hoà xã", "hoà xã hội", "xã hội chủ",
  "hội chủ nghĩa", "chủ nghĩa việt", "nghĩa việt nam", "một tôn giáo", "pháp luật vì", "ý kiến của", "quốc hội hội", "hội hội đồng", "bình đẳng trong",
  "đẳng trong việc", "quyền bầu cử", "có quyền bầu", "chịu trách nhiệm", "của mỗi người", "xử lí theo", "quy định về", "có cơ hội", "là nghĩa vụ",
  "thực hiện quyền", "của dân tộc", "bị xử lí", "của tế bào", "một thời gian"]);
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// Đã xem tay (17/12/2026): thuật ngữ của bài (khe synapse, tập tính bẩm sinh) ở lời giải, ý đúng/sai hay đề bài của câu khác chỉ gọi tên khái niệm,
// không cho biết số nào trong hình hay tình huống của câu kia thuộc loại nào; còn lại là cụm chung (nhờ tế bào, các cơ quan như, là kích thích,
// nơi công cộng, được tự do, bị sai lệch) không gợi đáp án.
const DA_XEM = [
  "sh2#9 → sh1#8: khe synapse", "sh2#4 → sh1#18: nhờ tế bào", "sh1#18 → sh2#1: các cơ quan", "sh1#18 → sh2#1: cơ quan như",
  "sh1#12 → sh2#15: là kích thích", "sh1#13 → sh2#15: tập tính bẩm", "sh1#13 → sh2#15: tính bẩm sinh",
  "kt2#11 → kt1#17: nơi công cộng", "kt1#9 → kt2#3: được tự do", "kt1#25 → kt2#19: bị sai lệch"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 440 ms”, “là 200 mg”, “được 305 người”, cụm của đáp án bằng chữ
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, SH.M, KT.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Ở người, hormone nào kích thích tế bào phân chia"), khacK = tim("Bình đẳng giới là việc nam, nữ");
  assert.deepEqual(thuLo([tim("Trên cùng quãng đường 0,9 m"), gia(khac, "Ví dụ: Δt = 440 ms.")]), ["440 ms"]);
  assert.deepEqual(thuLo([tim("dung dịch gibberellin có nồng độ 40 mg/L"), gia(khac, "Khối lượng là 200 mg.")]), ["200 mg"]);
  assert.deepEqual(thuLo([tim("dung dịch gibberellin có nồng độ 40 mg/L"), gia(khac, "Có 200 cây.")]), []);
  assert.deepEqual(thuLo([tim("có 870 người"), gia(khacK, "Danh sách được 305 người.")]), ["305 người"]);
  assert.deepEqual(thuLo([tim("Tua cuốn của cây chanh leo"), gia(khac, "Đây là hướng tiếp xúc.")]), ["hướng tiếp xúc"]);
  assert.deepEqual(thuLo([tim("công dân từ bao nhiêu tuổi trở lên có quyền ứng cử"), gia(khacK, "Người ứng cử phải đủ 21 tuổi.")]), ["đủ 21 tuổi"]);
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
const TU_CHUNG = [...CHU_DE_SH, ...CHU_DE_KT, ...TEN_BAI_KT, "mỗi ý sau đúng hay sai", "nhận xét nào sau đây đúng", "trình bày lời giải",
  "bạn hãy đọc tình huống và trả lời câu hỏi", "theo quy định của pháp luật",
  // Sinh học: tên bài, thuật ngữ như sách in năm 2026
  "Sinh học 11", "Cảm ứng ở thực vật", "Sinh trưởng và phát triển ở thực vật", "Sinh trưởng và phát triển ở động vật", "Khái quát về sinh trưởng và phát triển",
  "hướng động dương", "hướng động âm", "ứng động sinh trưởng", "ứng động không sinh trưởng", "hướng trọng lực", "hướng tiếp xúc", "hệ thần kinh dạng lưới",
  "hệ thần kinh dạng chuỗi hạch", "hệ thần kinh dạng ống", "thần kinh trung ương", "thần kinh ngoại biên", "điện thế nghỉ", "điện thế hoạt động",
  "khử cực, đảo cực, tái phân cực", "bao myelin", "eo Ranvier", "chuỳ synapse", "khe synapse", "chất chuyển giao thần kinh", "cung phản xạ",
  "đường dẫn truyền hướng tâm", "đường dẫn truyền li tâm", "neuron trung gian", "phản xạ không điều kiện", "phản xạ có điều kiện", "tập tính bẩm sinh",
  "tập tính học được", "quen nhờn", "in vết", "điều kiện hoá đáp ứng", "điều kiện hoá hành động", "học xã hội", "bản đồ nhận thức", "mô phân sinh đỉnh",
  "mô phân sinh bên", "mô phân sinh lóng", "sinh trưởng sơ cấp", "sinh trưởng thứ cấp", "tầng sinh mạch", "tầng sinh bần", "vòng gỗ", "hormone thực vật",
  "abscisic acid", "ưu thế ngọn", "quang chu kì", "thực vật đêm dài", "thực vật đêm ngắn", "thực vật trung tính", "xuân hoá", "biến thái hoàn toàn",
  "biến thái không hoàn toàn", "không qua biến thái", "hormone sinh trưởng", "ecdysone và juvenile", "Chương 4 (sinh sản)", "bài thực hành",
  // GDKT&PL: tên bài, tên luật, cơ quan, thuật ngữ như sách in năm 2026
  "Giáo dục kinh tế và pháp luật 11", "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "trách nhiệm pháp lí", "biện pháp thúc đẩy bình đẳng giới",
  "giáo dục và đào tạo", "dân tộc thiểu số", "tín ngưỡng, tôn giáo", "hiến chương, điều lệ", "trưng cầu ý dân", "Luật Trưng cầu ý dân", "danh sách cử tri",
  "thẻ cử tri", "danh sách chính thức những người ứng cử", "đại biểu Quốc hội", "đại biểu Hội đồng nhân dân", "Hội đồng nhân dân", "Uỷ ban nhân dân",
  "Luật Bầu cử đại biểu Quốc hội và đại biểu Hội đồng nhân dân", "quyền bầu cử", "quyền ứng cử", "kỉ luật, xử phạt hành chính hoặc truy cứu trách nhiệm hình sự",
  "cơ quan có thẩm quyền", "Bài 15 (khiếu nại, tố cáo)", "danh sách những người ứng cử"]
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
MON.forEach((m) => console.log(`${m.ten} 11 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.`));
console.log("GDKT&PL 11: " + soTH + "/" + KT.kho.length + " câu tình huống.");
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
