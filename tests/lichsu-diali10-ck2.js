// Kiểm tra ngân hàng Lịch sử 10 và Địa lí 10 cuối năm của Phiên N10-ck2-lichsu-diali (data/banks/10-lichsu.js, data/banks/10-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali10-gk2.js (bộ đọc
// biểu đồ, trục thời gian, trình tự sự kiện, gộp tên riêng khi so chữ với sách) và tests/sinhhoc-ktpl10-ck2.js (phần ôn đúng chữ chủ đề của
// kho giữa kì II, chủ đề ghi gọn, bài không có chủ đề riêng, dò lộ với kho giữa kì II). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp; câu tự luận so với thang chấm và bài
// gợi ý).
// Lịch sử (Bài 8–13, trọng tâm Bài 10–13): trục thời gian năm thời kì của văn minh Đại Việt (vạch, nhãn thời kì ở giữa hai vạch, mốc
// ghi dưới vạch; bảng THOI_KI theo bảng tóm tắt quá trình phát triển của văn minh Đại Việt, sách in năm 2026 tr. 74–75: mỗi lựa chọn nói
// đúng một thời kì), trình tự sự kiện (hai câu sắp xếp, bảng SU_KIEN theo sách in năm 2026 tr. 76–83), số dân tộc của mỗi nhóm ngôn ngữ đọc lại
// từ biểu đồ thanh ngang (bảng NGON_NGU theo Hình 2 của Bài 11, tr. 88: tám nhóm, 54 dân tộc), tỉ lệ dân tộc Kinh (làm tròn đến hàng đơn
// vị).
// Địa lí (Bài 17–40, trọng tâm Bài 23–40): tốc độ tăng trưởng GDP, sản lượng điện, lương thực bình quân đầu người, khối lượng luân
// chuyển hành khách (từ cự li vận chuyển trung bình), tỉ trọng điện từ năng lượng tái tạo, chi tiêu bình quân một lượt khách; ba loại hình đọc lại bằng code: cột một dãy, tròn hai năm,
// đường (trục số, số ghi trên hình khớp vị trí, chú giải, năm); nhận xét của câu đọc hình xét lại bằng số đọc được (mỗi lựa chọn đúng một
// luật, đúng một lựa chọn đúng); câu so cơ cấu GDP của hai nước xét bằng số trong đề.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”; không “huyện”, “63 tỉnh”; tên tỉnh
// theo 34 đơn vị hành chính cấp tỉnh, tỉnh đã nhập năm 2025 chỉ ghi kèm tên mới), lời dặn (sách, phạm vi, trọng tâm, chủ đề ghi gọn, bài
// không có câu, trường học khác phạm vi; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”), môn, sáu mã gắn vào ck2-l10 và
// phạm vi Lịch sử, Địa lí của kì thi (các bài có chủ đề cùng các bài không có chủ đề riêng đúng phạm vi; phần trọng tâm từ hai phần ba số
// câu), mức độ và ma trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới theo tên bài, tên chương trong mục lục hay
// ghi gọn), mỗi chủ đề mới ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai
// 4 ý không lặp kiểu Đ/S, Địa lí ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài
// hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là
// lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận;
// đã làm hết một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 12-lichsu.js, 12-diali.js,
// 7-lsdl.js (lớp 7 cũng học Đại Việt), 9-lsdl.js và hai đề cố định của kho giữa kì II (cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu
// rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì II (số ở vị trí kết quả của câu kia, ngày tháng của các sự kiện trong
// câu sắp xếp: không được có; chuỗi 3 từ của đáp án bằng chữ in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình tự
// thử với câu, hình cố ý viết sai. Có sách ở ../OnUp-Book thì so mọi trường chữ (cả lời dặn) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp
// nguyên âm, gộp tên riêng nhiều chữ thành một từ (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác, cả câu
// riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/lichsu-diali10-ck2.js → in MATH OK.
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
   CHU_DE_LS, CHU_DE_DL: chủ đề theo thứ tự của sách. BAI: chủ đề, các bài của chủ đề, cách đối chiếu tên, chủ đề ôn (true: đúng chữ chủ đề
   của kho giữa kì II cùng môn). Cách đối chiếu: null là tên bài trong mục lục (README của cuốn ở OnUp-Book); một chuỗi là tên chương, chủ đề
   của sách có trong mục lục; số k là đề mục “k. …” của bài trong chữ OCR; { gon } là tên ghi gọn: mọi từ của chủ đề có trong tên các bài,
   theo thứ tự (lời dặn phải nói đã ghi gọn). KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề ở kho này (bài thực hành; bài của
   chủ đề chỉ có ở kho giữa kì II: OCHU, đề “Ôn chủ đề” vẫn rút câu của kho đó); NHAC: các ý lời dặn phải có; CUOI: câu cuối của lời dặn
   (đề có tự luận thêm “Câu tự luận: tự chấm theo thang.”). */
const CHU_DE_LS = ["Văn minh Đông Nam Á thời cổ – trung đại", "Văn minh Văn Lang – Âu Lạc", "Văn minh Chăm-pa", "Văn minh Phù Nam", "Văn minh Đại Việt",
  "Các dân tộc Việt Nam. Đời sống vật chất và tinh thần", "Khối đại đoàn kết dân tộc trong lịch sử Việt Nam"];
const CHU_DE_DL = ["Một số quy luật của vỏ địa lí", "Địa lí dân cư", "Các nguồn lực, một số tiêu chí đánh giá sự phát triển kinh tế",
  "Địa lí ngành nông nghiệp, lâm nghiệp, thuỷ sản", "Địa lí ngành công nghiệp", "Địa lí ngành dịch vụ", "Phát triển bền vững và tăng trưởng xanh"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-10", ki: "ls", PHAM_VI: "Lịch sử: Bài 8–13, trọng tâm Bài 10–13.",
    BAI: [[CHU_DE_LS[0], [8], "Chủ đề 5. VĂN MINH ĐÔNG NAM Á THỜI CỔ – TRUNG ĐẠI", true], [CHU_DE_LS[1], [9], 1, true], [CHU_DE_LS[2], [9], 2, true],
      [CHU_DE_LS[3], [9], 3, true], [CHU_DE_LS[4], [10], null, false], [CHU_DE_LS[5], [11, 12], { gon: true }, false], [CHU_DE_LS[6], [13], null, false]],
    KHONG: {}, OCHU: {},
    NHAC: ["Cuối năm (sách Kết nối tri thức, Lịch sử 10, bản chỉnh sửa năm 2026, Bài 8–13)", "trọng tâm là văn minh Đại Việt (Bài 10) và cộng đồng các dân tộc Việt Nam (Bài 11–13)",
      "Chủ đề ôn như đề giữa kì II", "Bài 11–12 ghi gọn là “" + CHU_DE_LS[5] + "”", "Trường kiểm tra cả Bài 7", "không kiểm tra Bài 13 hay chỉ kiểm tra Bài 10–13"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-10", ki: "dl", PHAM_VI: "Địa lí: Bài 17–40, trọng tâm Bài 23–40.",
    BAI: [[CHU_DE_DL[1], [19, 20], "Chương 8. Địa lí dân cư", true], [CHU_DE_DL[2], [21, 22], "Chương 9. Các nguồn lực, một số tiêu chí đánh giá sự phát triển kinh tế", true],
      [CHU_DE_DL[3], [23, 24, 25, 26], "Chương 10. Địa lí ngành nông nghiệp, lâm nghiệp, thuỷ sản", true], [CHU_DE_DL[4], [28, 29, 30, 31], "Chương 11. Địa lí ngành công nghiệp", false],
      [CHU_DE_DL[5], [33, 34, 35, 36, 37], "Chương 12. Địa lí ngành dịch vụ", false], [CHU_DE_DL[6], [39, 40], "Chương 13. Phát triển bền vững và tăng trưởng xanh", false]],
    // Bài 17–18 (Chương 7) đã có ở kho giữa kì II; Bài 27, 32, 38 là bài thực hành
    KHONG: { 17: /quy luật/, 18: /^Quy luật/, 27: /^Thực hành/, 32: /^Thực hành/, 38: /^Thực hành/ }, OCHU: { 17: CHU_DE_DL[0], 18: CHU_DE_DL[0] },
    NHAC: ["Cuối năm (sách Kết nối tri thức, Địa lí 10, Bài 17–40)", "trọng tâm là Chương 10–13", "Bài 26", "Chủ đề ghi theo tên Chương 8–13, phần ôn như đề giữa kì II",
      "Bài 17–18 (quy luật của vỏ địa lí) đã có ở đề giữa kì II nên không có câu ở đây", "các bài thực hành không có câu riêng", "Trường chỉ kiểm tra từ Bài 28",
      "Số liệu trong các câu có biểu đồ là số liệu tự đặt."],
    CUOI: "Một số câu cần máy tính cầm tay." }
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
  // bài chỉ có ở kho giữa kì II: chủ đề có ở kho đó, đủ 10 câu chấm tự động cho đề “Ôn chủ đề”
  Object.values(m.OCHU).forEach((t) => assert.ok(t in m.cuM && m.cu.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề " + t + " có ở kho giữa kì II, đủ 10 câu"));
});
const [LS, DL] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 10, phạm vi của kì thi ghi đúng các bài của BAI, KHONG;
// phần trọng tâm nằm trong phạm vi, chủ đề nằm trọn trong phần trọng tâm có từ hai phần ba số câu của một đề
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
    assert.deepEqual([...new Set(m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)))].sort((a, b) => a - b), khoang(bai), m.ma + ": các bài của chủ đề cùng các bài không có chủ đề đúng phạm vi của ck2-l10");
    assert.ok(khoang(tam).every((b) => khoang(bai).includes(b)), m.ma + ": phần trọng tâm nằm trong phạm vi");
    const trongTam = m.BAI.filter((b) => b[1].every((k) => khoang(tam).includes(k))).map((b) => b[0]);
    assert.ok(3 * sum(trongTam.map((t) => sum(m.M[t]))) >= 2 * m.pool.n, m.ma + ": chủ đề của phần trọng tâm có từ hai phần ba số câu");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # ha") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };

/* ---------- hình ----------
   Các hình tự vẽ (số liệu tự đặt), đọc lại bằng code: toạ độ làm tròn 0,1 đơn vị vẽ, nên số ghi trên hình khớp vị trí khi lệch không quá nửa
   đơn vị làm tròn. Cột: số ở đỉnh cột; tròn: góc của từng phần; đường: chấm tròn và số ở mỗi năm; tháp dân số: bề dài thanh của nam (bên
   trái), nữ (bên phải); trục thời gian: vạch, nhãn thời kì, mốc. Chữ cỡ 15, chú giải là ô màu hoặc đoạn thẳng ngắn có chữ bên phải. */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const lech = (a, b) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ngang = (l) => num(l, "y1") === num(l, "y2");
const daDoc = new Set(), LOAI_HINH = new Map(); // hình đã đọc lại bằng code, loại hình của mỗi hình
// trục số: số đặt ngay cạnh vạch (chân chữ thấp hơn vạch 5), cách đều theo giá trị; trả về hàm đổi y ra giá trị và số đơn vị mỗi đơn vị vẽ
const trucSo = (nhan, vach, tenTruc) => {
  assert.ok(nhan.length >= 3, tenTruc + ": cần ít nhất 3 số trên trục");
  nhan.forEach((n) => assert.ok(vach.some((yy) => Math.abs(yy - (n.y - 5)) < 0.051), `${tenTruc}: số ${n.v} phải đặt ngay cạnh một vạch`));
  const s = [...nhan].sort((a, b) => a.v - b.v), k = (s[0].y - s[s.length - 1].y) / (s[s.length - 1].v - s[0].v);
  assert.ok(k > 0, tenTruc + ": số lớn ở trên");
  s.forEach((n) => assert.ok(Math.abs(n.y - (s[0].y - k * (n.v - s[0].v))) < 0.051, `${tenTruc}: số ${n.v} không đặt đúng vạch`));
  const f = (yy) => s[0].v + (s[0].y - 5 - yy) / k; f.moi = 1 / k; return f;
};
// giá trị đọc từ toạ độ khớp số ghi (toạ độ làm tròn 0,1 đơn vị vẽ)
const khop = (f, yy, v, tenHinh) => assert.ok(Math.abs(f(yy) - v) <= 0.051 * f.moi + 1e-9, `${tenHinh}: số ghi ${v} không khớp vị trí (đọc được ${f(yy).toFixed(2)})`);
const chuGiaiCua = (svg, o) => o.map((r) => {
  const t = texts(svg).filter((x) => close(+x.y, num(r, "y") + 13) && +x.x > num(r, "x") + num(r, "width") && +x.x < num(r, "x") + num(r, "width") + 12);
  assert.equal(t.length, 1, "ô chú giải nào cũng có chữ"); return { fill: r.fill, ten: t[0].t };
});
const luoi = (svg) => { const lu = tags(svg, "line").filter((l) => l.stroke === "line"); assert.ok(lu.length >= 4 && lu.every(ngang), "đường lưới nằm ngang"); return lu; };
const namDuoi = (svg, day) => texts(svg).filter((t) => +t.y > day && /^\d{4}$/.test(t.t));

/* Biểu đồ cột (một hay hai dãy) */
const docCot = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "cột");
  const lu = luoi(svg), x0 = Math.min(...lu.map((l) => num(l, "x1"))), ys = lu.map((l) => num(l, "y1")), day = Math.max(...ys), tx = texts(svg);
  const gt = trucSo(tx.filter((t) => /^\d[\d ]*(,\d+)?$/.test(t.t) && t["text-anchor"] === "end" && +t.x < x0).map((t) => ({ v: val(t.t), y: +t.y })), ys, "trục số");
  assert.ok(Math.abs(gt(day)) < 1e-6, "số 0 ở đường đáy");
  assert.ok(tx.some((t) => t.t === donVi && !t["text-anchor"] && +t.y < Math.min(...ys)), "trục ghi đơn vị " + donVi);
  const hcn = tags(svg, "rect"), chuGiai = chuGiaiCua(svg, hcn.filter((r) => num(r, "y") > day)), nd = namDuoi(svg, day);
  const cot = hcn.filter((r) => num(r, "y") <= day).map((r) => {
    assert.ok(close(num(r, "y") + num(r, "height"), day), "cột đứng trên đường đáy");
    const cx = num(r, "x") + num(r, "width") / 2, dinh = tx.filter((t) => t["text-anchor"] === "middle" && Math.abs(+t.x - cx) < 0.051 && +t.y < day);
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.ok(Math.abs(+dinh[0].y - (num(r, "y") - 6)) < 0.051, "số ghi ngay trên đỉnh cột");
    const v = val(dinh[0].t); khop(gt, num(r, "y"), v, "cột");
    const n = [...nd].sort((a, b) => Math.abs(+a.x - cx) - Math.abs(+b.x - cx))[0];
    assert.ok(n && Math.abs(+n.x - cx) < 30, "cột nào cũng có năm ở dưới");
    const d = chuGiai.find((c) => c.fill === r.fill); if (chuGiai.length) assert.ok(d, "màu cột có trong chú giải");
    return { nam: +n.t, v, day: d && d.ten };
  });
  if (!chuGiai.length) {
    assert.ok(cot.length >= 4 && new Set(cot.map((c) => c.nam)).size === cot.length, "biểu đồ một dãy: ít nhất 4 cột, mỗi năm một cột");
    return cot.sort((a, b) => a.nam - b.nam).map(({ nam, v }) => ({ nam, v }));
  }
  const out = {};
  cot.forEach((c) => { out[c.nam] = out[c.nam] || {}; assert.equal(out[c.nam][c.day], undefined, "mỗi năm một cột của mỗi dãy"); out[c.nam][c.day] = c.v; });
  Object.values(out).forEach((g) => assert.deepEqual(Object.keys(g).sort(), chuGiai.map((c) => c.ten).sort(), "năm nào cũng đủ các dãy cột"));
  return out;
};

/* Biểu đồ tròn: { năm: { nhóm: % } } */
const docTron = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "tròn");
  const tx = texts(svg), chuGiai = chuGiaiCua(svg, tags(svg, "rect"));
  assert.equal(new Set(chuGiai.map((c) => c.fill)).size, chuGiai.length, "mỗi ô chú giải một màu");
  const goc = (cx, cy, x, yy) => (Math.atan2(yy - cy, x - cx) * 180) / Math.PI, hinh = {};
  tags(svg, "path").forEach((p) => {
    const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(p.d);
    assert.ok(m, "phần của biểu đồ tròn là một hình quạt: " + p.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number);
    assert.ok(r === r2 && Math.abs(Math.hypot(x0 - cx, y0 - cy) - r) < 0.15 && Math.abs(Math.hypot(x1 - cx, y1 - cy) - r) < 0.15, "hai đầu cung nằm trên đường tròn");
    const a0 = goc(cx, cy, x0, y0), a1 = goc(cx, cy, x1, y1), d = (((a1 - a0) % 360) + 360) % 360;
    assert.equal(lon, d > 180 ? 1 : 0, "cờ cung lớn khớp số đo của phần");
    const c = chuGiai.find((g) => g.fill === p.fill); assert.ok(c, "màu của phần có trong chú giải");
    const nhan = tx.filter((t) => /^\d+(,\d+)?%$/.test(t.t) && Math.hypot(+t.x - cx, +t.y - 5 - cy) < r && (((goc(cx, cy, +t.x, +t.y - 5) - a0) % 360) + 360) % 360 < d);
    assert.equal(nhan.length, 1, "mỗi phần một số phần trăm ở trong");
    const k = cx + "," + cy; (hinh[k] = hinh[k] || { cx, cy, r, phan: [] }).phan.push({ a0, a1, d, ten: c.ten, v: val(nhan[0].t.slice(0, -1)) });
  });
  const out = {};
  Object.values(hinh).forEach((h) => {
    assert.ok(Math.abs(sum(h.phan.map((p) => p.d)) - 360) < 0.5, "các phần đủ một vòng tròn");
    h.phan.forEach((p, i) => {
      assert.ok(lech(h.phan[(i + 1) % h.phan.length].a0, p.a1) < 0.5, "các phần nối tiếp nhau");
      assert.ok(Math.abs(p.d / 3.6 - p.v) < 0.3, `phần “${p.ten}”: góc ${p.d.toFixed(1)}° khớp ${p.v}%`);
    });
    assert.ok(Math.abs(sum(h.phan.map((p) => p.v)) - 100) < 1e-9, "các phần cộng lại 100%");
    assert.deepEqual(h.phan.map((p) => p.ten).sort(), chuGiai.map((c) => c.ten).sort(), "mỗi hình đủ các nhóm của chú giải");
    const n = tx.filter((x) => /^Năm \d{4}$/.test(x.t) && close(+x.x, h.cx) && +x.y > h.cy + h.r);
    assert.equal(n.length, 1, "mỗi biểu đồ tròn một năm ở dưới");
    out[n[0].t.slice(4)] = Object.fromEntries(h.phan.map((p) => [p.ten, p.v]));
  });
  return out;
};

/* Biểu đồ đường: { dãy: [{ nam, v }] } */
const docDuong = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "đường");
  const lu = luoi(svg), x0 = Math.min(...lu.map((l) => num(l, "x1"))), ys = lu.map((l) => num(l, "y1")), day = Math.max(...ys), tx = texts(svg);
  const gt = trucSo(tx.filter((t) => /^\d[\d ]*(,\d+)?$/.test(t.t) && t["text-anchor"] === "end" && +t.x < x0).map((t) => ({ v: val(t.t), y: +t.y })), ys, "trục số");
  assert.ok(tx.some((t) => t.t === donVi && !t["text-anchor"] && +t.y < Math.min(...ys)), "trục ghi đơn vị " + donVi);
  const nd = namDuoi(svg, day), ci = tags(svg, "circle"), chu = tags(svg, "line").filter((l) => l.stroke !== "line");
  const out = {};
  tags(svg, "polyline").forEach((pl) => {
    const lg = chu.filter((l) => l.stroke === pl.stroke && (l["stroke-dasharray"] || "") === (pl["stroke-dasharray"] || "") && ngang(l) && num(l, "y1") > day);
    assert.equal(lg.length, 1, "đường nào cũng có chú giải cùng nét");
    const tn = tx.filter((t) => close(+t.y, num(lg[0], "y1") + 5) && Math.abs(+t.x - (num(lg[0], "x2") + 6)) < 0.051);
    assert.equal(tn.length, 1, "chú giải có chữ ngay bên phải");
    const p = pts(pl.points);
    assert.ok(p.every((q, i) => !i || q[0] > p[i - 1][0]), "đường đi từ trái sang phải");
    out[tn[0].t] = p.map(([x, yy]) => {
      assert.equal(ci.filter((c) => Math.abs(+c.cx - x) < 0.051 && Math.abs(+c.cy - yy) < 0.051 && c.fill === pl.stroke).length, 1, "mỗi năm một chấm tròn cùng màu đường");
      const nh = tx.filter((t) => t["text-anchor"] === "middle" && Math.abs(+t.x - x) < 0.051 && (Math.abs(+t.y - (yy - 8)) < 0.051 || Math.abs(+t.y - (yy + 20)) < 0.051) && +t.y < day && /^\d[\d ]*(,\d+)?$/.test(t.t));
      assert.equal(nh.length, 1, "mỗi chấm một số ngay trên hoặc dưới");
      const v = val(nh[0].t); khop(gt, yy, v, "điểm của đường " + tn[0].t);
      const n = nd.filter((t) => Math.abs(+t.x - x) < 0.051); assert.equal(n.length, 1, "điểm nào cũng có năm ở dưới");
      return { nam: +n[0].t, v };
    });
  });
  assert.ok(Object.keys(out).length >= 1, "có ít nhất một đường");
  return out;
};

/* Trục thời gian: [{ nhan: "(k)", tu, den }] theo thứ tự trên trục. Trục là đoạn ngang có mũi tên, mỗi mốc một vạch dọc cắt trục và chữ
   của mốc ngay dưới vạch (giữa vạch, hoặc vạch cuối thì chữ kết thúc ở vạch); nhãn thời kì “(k)” ở trên trục, giữa hai mốc liền nhau (thời
   kì đầu: giữa đầu trục và mốc đầu). */
const docTruc = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "trục thời gian");
  const tx = texts(svg), ln = tags(svg, "line"), truc = ln.filter(ngang);
  assert.equal(truc.length, 1, "một trục ngang"); const ty = num(truc[0], "y1"), t0 = num(truc[0], "x1"), t1 = num(truc[0], "x2");
  const mui = tags(svg, "polygon"); assert.ok(mui.length === 1 && pts(mui[0].points).some(([x, yy]) => x > t1 && close(yy, ty)), "mũi tên ở cuối trục");
  const vach = ln.filter((l) => !ngang(l)).map((l) => { assert.ok(close(num(l, "x1"), num(l, "x2")) && num(l, "y1") < ty && num(l, "y2") > ty && num(l, "x1") > t0 && num(l, "x1") <= t1, "vạch dọc cắt trục"); return num(l, "x1"); }).sort((a, b) => a - b);
  assert.ok(vach.length >= 2, "ít nhất hai mốc");
  const moc = vach.map((x, i) => { const c = tx.filter((t) => +t.y > ty && ((t["text-anchor"] === "middle" && close(+t.x, x)) || (i === vach.length - 1 && t["text-anchor"] === "end" && close(+t.x, x))));
    assert.equal(c.length, 1, "mỗi vạch một mốc ghi ngay dưới"); return c[0].t; });
  const ki = tx.filter((t) => /^\(\d\)$/.test(t.t));
  assert.equal(ki.length, vach.length, "mỗi thời kì một nhãn (k)");
  return ki.map((t) => { assert.ok(+t.y < ty && t["text-anchor"] === "middle", "nhãn thời kì ở trên trục");
    const i = [t0, ...vach].findIndex((x, j, a) => j < a.length - 1 && close(+t.x, (x + a[j + 1]) / 2)); assert.ok(i >= 0, "nhãn " + t.t + " ở giữa hai mốc liền nhau");
    return { nhan: t.t, tu: i ? moc[i - 1] : null, den: moc[i] }; }).sort((a, b) => (a.nhan < b.nhan ? -1 : 1));
};
/* Biểu đồ thanh ngang: [{ nhom, v }] từ trên xuống. Một đường gốc dọc; mỗi hàng một thanh bắt đầu ở đường gốc, tên nhóm kết thúc cách đường
   gốc 6, số ghi ngay sau đầu thanh (cách 5), chân chữ thấp hơn giữa thanh 5; bề dài thanh tỉ lệ với số ghi (cùng một tỉ lệ cho cả hình); các
   hàng cách đều, không chồng nhau, nằm trong đường gốc. */
const docNgang = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "thanh ngang");
  const tx = texts(svg), goc = tags(svg, "line").filter((l) => !ngang(l));
  assert.ok(goc.length === 1 && close(num(goc[0], "x1"), num(goc[0], "x2")), "một đường gốc dọc");
  const x0 = num(goc[0], "x1"), g0 = Math.min(num(goc[0], "y1"), num(goc[0], "y2")), g1 = Math.max(num(goc[0], "y1"), num(goc[0], "y2")), k = {};
  const hang = tags(svg, "rect").map((r) => {
    const yy = num(r, "y"), h = num(r, "height"), w = num(r, "width"), giua = yy + h / 2;
    assert.ok(close(num(r, "x"), x0) && yy >= g0 && yy + h <= g1, "thanh bắt đầu ở đường gốc, nằm trong đường gốc");
    const ten_ = tx.filter((t) => t["text-anchor"] === "end" && close(+t.x, x0 - 6) && close(+t.y - 5, giua));
    const so_ = tx.filter((t) => !t["text-anchor"] && close(+t.x, x0 + w + 5) && close(+t.y - 5, giua) && /^\d+$/.test(t.t));
    assert.ok(ten_.length === 1 && so_.length === 1, "mỗi thanh: tên nhóm bên trái đường gốc, số ngay sau đầu thanh");
    const v = +so_[0].t; k.v = k.v || w / v;
    assert.ok(Math.abs(w / k.v - v) < 1e-9, `thanh dài ${w} không khớp số ${v} (tỉ lệ ${k.v})`);
    return { y: yy, h, nhom: ten_[0].t, v };
  }).sort((a, b) => a.y - b.y);
  assert.ok(hang.length >= 4 && new Set(hang.map((r) => r.nhom)).size === hang.length, "ít nhất 4 thanh, mỗi nhóm một thanh");
  hang.forEach((r, i) => i && assert.ok(close(r.y - hang[i - 1].y, hang[1].y - hang[0].y) && r.y - hang[i - 1].y >= r.h, "các hàng cách đều, không chồng nhau"));
  assert.equal(tx.length, 2 * hang.length, "chữ trên hình chỉ là tên nhóm và số");
  return hang.map(({ nhom, v }) => ({ nhom, v }));
};
// câu nhiều lựa chọn xét từng lựa chọn bằng luật (biểu thức chữ → hàm tính trên số liệu): lựa chọn nào cũng khớp đúng một luật, đúng một
// lựa chọn đúng; trả về lựa chọn đúng (so với o[0])
const dungMot = (q, LUAT) => {
  const dung = q.o.filter((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "lựa chọn nào cũng có đúng một luật: " + o); return l[0][1](l[0][0]); });
  assert.equal(dung.length, 1, "đúng một lựa chọn đúng: " + JSON.stringify(dung)); return dung[0];
};


/* ---------- Lịch sử: bảng theo sách in năm 2026 ----------
   THOI_KI: năm thời kì của văn minh Đại Việt như bảng tóm tắt quá trình phát triển (Bài 10, tr. 74–75) [mốc đầu, mốc cuối như chữ trên trục
   thời gian, các triều đại, các nét nổi bật]: Ngô – Đinh – Tiền Lê; Lý – Trần – Hồ (năm 1010 dời đô ra Thăng Long; những năm nhà Minh đô hộ
   1407 – 1427 nằm trong dòng này); Lê sơ (năm 1428); Mạc – Lê trung hưng (năm 1527); Tây Sơn – Nguyễn trước năm 1858 (sách ghi “cuối thế kỉ
   XVIII, phong trào Tây Sơn bùng nổ”: mốc 1771 là năm khởi nghĩa Tây Sơn, sách Lịch sử và Địa lí 8, Lịch sử 11). SU_KIEN: [chữ nhận ra trong ô sắp xếp, năm (số âm là trước Công nguyên), cách ghi trong lời giải, trang in]; bốn dòng cuối là sự
   kiện của câu sắp xếp ở kho giữa kì II (như tests/lichsu-diali10-gk2.js), để dò năm với câu ôn cùng chủ đề. NGON_NGU: số dân tộc của tám nhóm
   ngôn ngữ (Hình 2 của Bài 11, tr. 88; cộng lại 54 dân tộc). */
const THOI_KI = [[null, "1010", "Ngô – Đinh – Tiền Lê", ["độc lập dân tộc được khôi phục"]],
  ["1010", "1428", "Lý – Trần – Hồ", ["tam giáo đồng nguyên", "huỷ diệt văn hoá của nhà Minh"]], ["1428", "1527", "Lê sơ", ["độc tôn Nho giáo"]],
  ["1527", "1771", "Mạc – Lê trung hưng", ["kinh tế hướng ngoại", "dân gian hoá", "tiếp xúc với phương Tây"]],
  ["1771", "1858", "Tây Sơn – Nguyễn", ["tính thống nhất, khác biệt vùng miền giảm bớt"]]];
// lựa chọn nói về đúng một thời kì: [thời kì của lựa chọn]
const thoiKiCua = (o) => { const r = THOI_KI.filter((t) => t[3].some((d) => o.includes(d))); assert.equal(r.length, 1, "lựa chọn nói đúng một thời kì: " + o); return r[0]; };
const SU_KIEN = [
  ["cày ruộng tịch điền", 987, "năm 987", 76], ["lập Quốc Tử Giám", 1076, "năm 1076", 80], ["trang Vân Đồn", 1149, "năm 1149", 78],
  ["soạn nhã nhạc", 1437, "năm 1437", 83], ["lễ xướng danh", 1442, "năm 1442", 80], ["giáo sĩ phương Tây", 1533, "năm 1533", 80],
  ["Quốc vương Nhật Bản", 1591, "năm 1591", 78], ["châu ấn trạng", 1614, "năm 1614", 78],
  ["Phật giáo bắt đầu xuất hiện", 1, "khoảng những thế kỉ đầu Công nguyên", 53], ["Hồi giáo bắt đầu xuất hiện", 1250, "khoảng thế kỉ XIII", 53],
  ["phát hiện khu đền Bô-rô-bu-đua", 1814, "năm 1814", 51], ["trùng tu khu đền Bô-rô-bu-đua", 1983, "đầu năm 1983", 51]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const theoThoiGian = (q) => { const sk = q.o.map(suKien); sk.forEach(([, , ghi]) => coX(q, ghi)); assert.equal(new Set(sk.map((s) => s[1])).size, sk.length, "các sự kiện khác thời điểm nhau");
  return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]); };
const NGON_NGU = { "Việt – Mường": 4, "Môn – Khơ-me": 21, "Tày – Thái": 8, "Ka-đai": 4, "Mông – Dao": 3, "Ma-lay-ô – Pô-li-nê-di": 5, "Hán": 3, "Tạng – Miến": 6 };
assert.equal(sum(Object.values(NGON_NGU)), 54, "NGON_NGU: 54 dân tộc");

/* ---------- các câu cần tính ----------
   id: ls1, ls2 (Lịch sử Đề 1, 2), dl1, dl2 (Địa lí Đề 1, 2); has: đoạn chữ có trong đúng một câu của môn. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng của câu sắp xếp, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu
   tự luận (thang chấm, bài gợi ý). */
const tangLT = (a) => a.every((v, i) => !i || v > a[i - 1]);
const tl = (x) => vn(Math.round(x * 10) / 10); // một chữ số thập phân như lời giải ghi (2,8 lần)
// trục thời gian của văn minh Đại Việt: các mốc đúng bảng THOI_KI; trả về thời kì (k) → dòng của bảng
const trucDaiViet = (q) => {
  const tk = docTruc(q.svg);
  assert.deepEqual(tk.map((t) => [t.tu, t.den]), THOI_KI.map((g) => [g[0], g[1]]), "các mốc trên trục đúng bảng THOI_KI");
  return Object.fromEntries(tk.map((t, i) => [t.nhan, THOI_KI[i]]));
};
const CHECKS = [
  // ---- Lịch sử ----
  { id: "ls1", has: "Các mốc trên trục thời gian dưới đây chia văn minh Đại Việt thành năm thời kì", right: (q) => {
    const tk = trucDaiViet(q), [k] = /Ở thời kì (\(\d\)), văn minh Đại Việt\s*$/.exec(q.q).slice(1), g = tk[k];
    coX(q, `từ năm ${g[0]} đến năm ${g[1]}`); return dungMot(q, [[/^.+$/, (m) => thoiKiCua(m[0]) === g]]); } },
  { id: "ls2", has: "là đặc trưng nổi bật của văn minh Đại Việt ở thời kì nào", right: (q) => {
    const tk = trucDaiViet(q), [net] = /“([^”]+)” là đặc trưng nổi bật/.exec(q.q).slice(1), g = thoiKiCua(net.toLowerCase());
    const k = Object.keys(tk).find((x) => tk[x] === g); coX(q, `từ năm ${g[0]} đến năm ${g[1]}`, "nhà Mạc"); return dungMot(q, [[/^Thời kì (\(\d\))$/, (m) => m[1] === k]]); } },
  { id: "ls1", has: "Sắp xếp các sự kiện sau trong lịch sử Đại Việt theo trình tự thời gian", right: theoThoiGian },
  { id: "ls2", has: "Sắp xếp các sự kiện sau theo trình tự thời gian", right: theoThoiGian },
  { id: "ls1", has: "số dân tộc thuộc mỗi nhóm ngôn ngữ ở Việt Nam", right: (q) => {
    const c = docNgang(q.svg), v = Object.fromEntries(c.map((r) => [r.nhom, r.v])), co = (n_) => { assert.ok(n_ in v, "nhóm có trên hình: " + n_); return v[n_]; };
    assert.deepEqual(v, NGON_NGU, "số dân tộc của mỗi nhóm đúng bảng NGON_NGU");
    const LUAT = [
      [/^Nhóm (?!nào)(.+) có số dân tộc nhiều nhất$/, (m) => co(m[1]) === Math.max(...c.map((r) => r.v))],
      [/^Nhóm (?!nào)(.+) có ít dân tộc hơn nhóm (.+)$/, (m) => co(m[1]) < co(m[2])],
      [/^Nhóm nào cũng gồm từ năm dân tộc trở lên$/, () => c.every((r) => r.v >= 5)]
    ];
    const lon = c.find((r) => r.v === Math.max(...c.map((x) => x.v)));
    coX(q, `nhóm ${lon.nhom} có ${lon.v} dân tộc, nhiều nhất`); return dungMot(q, LUAT); } },
  { id: "ls1", has: "Đời sống vật chất của người Kinh và của đồng bào các dân tộc thiểu số", essay: (q) => {
    coThang(q, "không đồng ý", "lúa gạo", "nương rẫy", "nhà sàn"); coX(q, "Không đồng ý", "Giống nhau", "Khác nhau", "nương rẫy"); } },
  { id: "ls2", has: "Dân tộc Kinh chiếm khoảng bao nhiêu phần trăm", right: (q) => {
    const [k, t] = so(q.q, "dân tộc Kinh có khoảng # triệu người, 53 dân tộc thiểu số có khoảng # triệu người"), v = (k / (k + t)) * 100;
    assert.ok(/Làm tròn kết quả đến hàng đơn vị/.test(q.q) && q.unit === "%", "làm tròn đến hàng đơn vị, đơn vị %");
    coX(q, `${vn(k)} + ${vn(t)} = ${vn(k + t)}`, `≈ ${tl(v)} (%), làm tròn được ${Math.round(v)}%`); return Math.round(v); } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "Tốc độ tăng trưởng GDP năm 2024", right: (q) => {
    const [a, b] = so(q.q, "là # tỉ USD; năm 2024 là # tỉ USD"), v = ((b - a) / a) * 100;
    assert.equal(q.unit, "%"); coX(q, `${vn(b)} − ${vn(a)} = ${vn(b - a)}`, `${vn(b - a)} : ${vn(a)} × 100 = ${vn(v)}`); return v; } },
  { id: "dl1", has: "nước mặn xâm nhập ngày càng sâu", essay: (q) => {
    coThang(q, "chịu mặn", "cống ngăn mặn", "đo độ mặn", "xã ven biển"); coX(q, "lúa – tôm", "trữ nước ngọt", "tưới tiết kiệm"); } },
  { id: "dl1", has: "một mỏ than", right: (q) => {
    const [c, t] = so(q.q, "có # công nhân, khai thác được # triệu tấn than"), v = (t * 1e6) / c;
    assert.equal(q.unit, "tấn/người"); coX(q, `${vn(t * 1e6)} : ${vn(c)} = ${vn(v)}`); return v; } },
  { id: "dl1", has: "khách du lịch quốc tế đến quốc gia A", right: (q) => {
    const c = docCot(q.svg, "Triệu lượt"), v = Object.fromEntries(c.map((p) => [p.nam, p.v])), ns = c.map((p) => p.nam), truoc = (n_) => v[ns[ns.indexOf(n_) - 1]];
    const LUAT = [
      [/^Giảm mạnh năm (\d{4}), tăng trở lại năm (\d{4})$/, (m) => ns.indexOf(+m[1]) > 0 && v[m[1]] < truoc(+m[1]) / 2 && ns.indexOf(+m[2]) === ns.indexOf(+m[1]) + 1 && v[m[2]] > v[m[1]]],
      [/^Mỗi năm đều đông khách hơn năm trước$/, () => tangLT(ns.map((n_) => v[n_]))],
      [/^Năm (\d{4}) có nhiều lượt khách nhất$/, (m) => v[m[1]] === Math.max(...c.map((p) => p.v))],
      [/^Năm (\d{4}) có số lượt khách gấp đôi năm (\d{4})$/, (m) => Math.abs(v[m[1]] / v[m[2]] - 2) < 0.05]
    ];
    coX(q, c.map((p, i) => `${vn(p.v)}${i ? "" : " triệu lượt"} (${p.nam})`).join(", ")); return dungMot(q, LUAT); } },
  { id: "dl1", has: "triệu lượt khách, cự li vận chuyển trung bình là", right: (q) => {
    const [k, d] = so(q.q, "chở được # triệu lượt khách, cự li vận chuyển trung bình là # km"), v = k * d;
    assert.ok(!q.unit && q.q.includes("theo đơn vị triệu lượt khách.km"), "đơn vị ghi trong đề"); coX(q, `${vn(k)} × ${vn(d)} = ${vn(v)}`); return v; } },
  { id: "dl1", has: "cơ cấu sản lượng điện theo nguồn của quốc gia B", right: (q) => {
    const c = docTron(q.svg), ns = Object.keys(c).sort(), [a, b] = ns, N = "Nhiệt điện", T = "Thuỷ điện", G = "Điện gió và điện mặt trời", doi = (k) => c[b][k] - c[a][k];
    const LUAT = [
      [/^Giảm tỉ trọng nhiệt điện, tăng điện gió và điện mặt trời$/, () => doi(N) < 0 && doi(G) > 0],
      [/^Tăng tỉ trọng nhiệt điện để có thêm nhiều điện$/, () => doi(N) > 0],
      [/^Tỉ trọng thuỷ điện năm (\d{4}) tăng gấp đôi năm (\d{4})$/, (m) => c[m[1]][T] >= 2 * c[m[2]][T]],
      [/^Điện gió và điện mặt trời chiếm hơn một nửa sản lượng điện$/, () => ns.some((n_) => c[n_][G] > 50)]
    ];
    coX(q, `nhiệt điện giảm từ ${vn(c[a][N])}% xuống ${vn(c[b][N])}%`, `thuỷ điện từ ${vn(c[a][T])}% xuống ${vn(c[b][T])}%`, `tăng từ ${vn(c[a][G])}% lên ${vn(c[b][G])}%`); return dungMot(q, LUAT); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "dịch vụ trong GDP của nước A", right: (q) => {
    const [a1, a2, a3, b1, b2, b3] = so(q.q, "của nước A lần lượt là #%, #%, #%; của nước B là #%, #%, #%"), N = { A: [a1, a2, a3], B: [b1, b2, b3] };
    assert.ok(sum(N.A) === 100 && sum(N.B) === 100, "cơ cấu GDP mỗi nước cộng lại 100%");
    // nông nghiệp chiếm ít hơn, dịch vụ chiếm nhiều hơn: trình độ phát triển cao hơn (Bài 22)
    const cao = (x, y_) => N[x][0] < N[y_][0] && N[x][2] > N[y_][2];
    const LUAT = [
      [/^Nền kinh tế của (A|B) có trình độ phát triển cao hơn (A|B)$/, (m) => cao(m[1], m[2])],
      [/^Hai nước có trình độ phát triển kinh tế như nhau$/, () => !cao("A", "B") && !cao("B", "A")],
      [/^Nền kinh tế của (A|B) chủ yếu dựa vào nông nghiệp$/, (m) => N[m[1]][0] === Math.max(...N[m[1]])]
    ];
    coX(q, `chỉ chiếm ${vn(b1)}% GDP, dịch vụ tới ${vn(b3)}%`, `còn chiếm tới ${vn(a1)}% GDP`); return dungMot(q, LUAT); } },
  { id: "dl2", has: "triệu tấn lương thực", right: (q) => {
    const [l, n_] = so(q.q, "thu hoạch # triệu tấn lương thực; dân số của P là # triệu"), v = (l * 1e9) / (n_ * 1e6);
    assert.equal(q.unit, "kg/người"); coX(q, `${vn(l)} triệu tấn = ${vn(l * 1e9)} kg`, `${vn(l * 1e9)} : ${vn(n_ * 1e6)} = ${vn(v)}`); return v; } },
  { id: "dl2", has: "lượng điện mà quốc gia C sản xuất được", right: (q) => {
    const c = docDuong(q.svg, "Tỉ kWh")["Sản lượng điện"], v = Object.fromEntries(c.map((p) => [p.nam, p.v])), ns = c.map((p) => p.nam), tang = ns.slice(1).map((n_, i) => v[n_] - v[ns[i]]);
    const dau = ns[0], cuoi = ns[ns.length - 1];
    const LUAT = [
      [/^Năm (\d{4}), lượng điện gấp khoảng (\d+,\d) lần năm (\d{4})$/, (m) => tl(v[m[1]] / v[m[3]]) === m[2]],
      [/^Lượng điện có lúc giảm xuống$/, () => tang.some((d) => d < 0)],
      [/^Năm (\d{4}), lượng điện gấp hơn (\d+) lần năm (\d{4})$/, (m) => v[m[1]] > +m[2] * v[m[3]]],
      [/^Bốn năm cuối \((\d{4}) – (\d{4})\) tăng nhiều nhất$/, (m) => +m[2] === cuoi && +m[2] - +m[1] === 4 && ns.indexOf(+m[2]) === ns.indexOf(+m[1]) + 1 && v[m[2]] - v[m[1]] === Math.max(...tang)]
    ];
    const lon = tang.indexOf(Math.max(...tang));
    coX(q, `${vn(v[dau])} tỉ kWh (${dau}), ` + ns.slice(1).map((n_) => `${vn(v[n_])} (${n_})`).join(", "), `${vn(v[cuoi])} : ${vn(v[dau])} ≈ ${tl(v[cuoi] / v[dau])} lần`,
      tang.map((d) => vn(d)).join(", ") + " tỉ kWh", `giai đoạn ${ns[lon]} – ${ns[lon + 1]}`); return dungMot(q, LUAT); } },
  { id: "dl2", has: "trong đó thuỷ điện 75 tỉ kWh", right: (q) => {
    const [t, a, b] = so(q.q, "sản xuất # tỉ kWh điện, trong đó thuỷ điện # tỉ kWh, điện gió và điện mặt trời # tỉ kWh"), v = ((a + b) / t) * 100;
    assert.ok(/kể cả thuỷ điện/.test(q.q) && q.unit === "%", "đề nói tính cả thuỷ điện, đơn vị %"); coX(q, `${vn(a)} + ${vn(b)} = ${vn(a + b)}`, `${vn(a + b)} : ${vn(t)} × 100 = ${vn(v)}`); return v; } },
  { id: "dl2", has: "lượt khách nước ngoài, thu được", right: (q) => {
    const [k, d] = so(q.q, "đón # triệu lượt khách nước ngoài, thu được # tỉ USD"), v = (d * 1e9) / (k * 1e6);
    assert.equal(q.unit, "USD"); coX(q, `${vn(d * 1e9)} : ${vn(k * 1e6)} = ${vn(v)}`); return v; } }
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
      assert.ok(/^Gợi ý: /.test(q.x), "bài gợi ý mở đầu bằng “Gợi ý:”");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want);
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        // đáp án chính xác thì không có sai số; đề bắt làm tròn đến hàng đơn vị thì sai số 0,5 (nhận cả số chưa làm tròn)
        if (/Làm tròn kết quả đến hàng đơn vị/.test(q.q)) assert.ok(q.tol === 0.5 && Number.isInteger(q.ans), "làm tròn đến hàng đơn vị: đáp án số nguyên, sai số 0,5");
        else assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// ý đúng/sai “A diễn ra trước B” của câu Lịch sử (nếu có): so thời điểm của hai sự kiện theo bảng; lời giải ghi thời điểm của cả hai
LS.kho.filter((q) => q.type === "tf4").forEach((q) => q.o.forEach((o, i) => {
  const m = /^(.+) diễn ra trước (.+)\.$/.exec(o); if (!m) return;
  const a = suKien(m[1]), b = suKien(m[2]);
  assert.equal(q.a[i], a[1] < b[1], `“${o}”: ${a[2]} và ${b[2]}`); coX(q, a[2], b[2]); n++; daKiem.add(q);
}));
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
assert.ok(LS.kho.filter((q) => q.svg).every((q) => ["trục thời gian", "thanh ngang"].includes(LOAI_HINH.get(q.svg))), "Lịch sử: hình là trục thời gian hay biểu đồ thanh ngang");
{
  const loai = (kind) => DL.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["cột", "tròn", "đường"].forEach((k) => assert.ok(loai(k) >= 1, "Địa lí: có hình " + k));
  MON.forEach((m) => m.DE.forEach((id) => assert.ok(m.kho.some((q) => q.src === id && q.svg), id + ": có câu có hình")));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// 34 đơn vị hành chính cấp tỉnh (Nghị quyết 202/2025/QH15)
const TINH = ["Hà Nội", "Huế", "Hải Phòng", "Đà Nẵng", "Cần Thơ", "Thành phố Hồ Chí Minh", "Lai Châu", "Điện Biên", "Sơn La", "Lạng Sơn", "Quảng Ninh",
  "Thanh Hoá", "Nghệ An", "Hà Tĩnh", "Cao Bằng", "Tuyên Quang", "Lào Cai", "Thái Nguyên", "Phú Thọ", "Bắc Ninh", "Hưng Yên", "Ninh Bình", "Quảng Trị",
  "Quảng Ngãi", "Gia Lai", "Khánh Hoà", "Lâm Đồng", "Đắk Lắk", "Đồng Nai", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Cà Mau", "An Giang"];
assert.equal(TINH.length, 34);
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa – Vũng Tàu", "Bà Rịa - Vũng Tàu", "Bình Dương", "Bình Phước",
  "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên Huế"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1858, 2024; Lịch sử: năm từ 1000, như 1010, 1428)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(m === LS ? /\b(?:1\d|20)\d{2}\b/g : /\b(?:1[89]|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, hoà, khoẻ, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “cấp huyện”, “63 tỉnh”; tỉnh đã nhập chỉ ghi kèm “nay thuộc …”
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    // Thái Bình Dương, sông Thái Bình không phải tên tỉnh
    const s2 = s.replace(/Thái Bình Dương|sông (?:Hồng, )?Thái Bình/g, "");
    TINH_CU.forEach((t) => { if (s2.includes(t)) assert.ok(new RegExp(escRe(t) + " \\(nay (?:thuộc|là) ").test(s2), at + ": tên tỉnh cũ “" + t + "” không ghi tên mới"); });
    [...s.matchAll(/(?:tỉnh|thành phố) (\p{Lu}[\p{L}]*(?: \p{Lu}[\p{L}]*)*)/gu)].forEach((x) => assert.ok(TINH.includes(x[1]) || TINH.includes("Thành phố " + x[1]) || /^\p{Lu}$/u.test(x[1]) || /^Hồ Chí Minh$/.test(x[1]), at + ": tên tỉnh, thành phố không có trong 34 đơn vị: " + x[0]));
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 9, at + ": đơn vị ngắn");
}));
// Lịch sử: thế kỉ viết bằng số La Mã, “TCN” như sách; không “6/3/1946”, “6-3-1946”
LS.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/thế kỉ \d|(?<!\d)\d{1,2}\/\d{1,2}(?!\d)|\b\d{1,2}-\d{1,2}-\d{4}\b|trước Công nguyên/.test(s), ten.get(q) + ": thế kỉ, năm viết như sách (thế kỉ VII, TCN): " + s)));

/* ---------- lời dặn, mức độ, ma trận ---------- */
// bỏ dấu, chữ thường (so tên chủ đề ghi gọn; so chữ với sách)
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const chuanDau = (s) => String(s).replace(/\s+[-–—]\s+/g, " – ").replace(/^(\d)\.\s*/, "$1. ").trim();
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
    // lời dặn: sách, phạm vi, trọng tâm, chủ đề ghi gọn, bài không có câu, trường học khác phạm vi; không có câu về đề chung của Sở, không ghi
    // “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề đúng tên bài, tên chương, chủ đề của sách trong mục lục (README của cuốn ở OnUp-Book), đúng đề mục của bài trong chữ OCR, hay
  // ghi gọn (mọi từ của chủ đề có trong tên các bài, theo thứ tự); bài nằm giữa phạm vi mà không có chủ đề: đúng KHONG
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), ocr = path.join(BOOK, "lop-10", m.sach, "chu.txt");
  if (fs.existsSync(readme) && fs.existsSync(ocr)) {
    const md = fs.readFileSync(readme, "utf8"), dong = fs.readFileSync(ocr, "utf8").split("\n").map(chuanDau);
    const ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, c]) => {
      const tenBai = b.map((k) => ml[k]).join(". ");
      b.forEach((k) => assert.ok(ml[k], m.ma + ": Bài " + k + " có trong mục lục"));
      if (typeof c === "string") { assert.ok(md.includes(c), m.ma + ": “" + c + "” có trong mục lục"); assert.ok(c.toLowerCase().endsWith(t.toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách"); }
      else if (typeof c === "number") assert.ok(dong.includes(c + ". " + t), m.ma + ": chủ đề “" + t + "” là đề mục " + c + " của Bài " + b.join(", "));
      else if (c && c.gon) {
        const nguon = " " + boDau(tenBai) + " "; let i = 0;
        boDau(t).split(" ").forEach((w) => { const j = nguon.indexOf(" " + w + " ", i); assert.ok(j >= 0, m.ma + ": từ “" + w + "” của chủ đề ghi gọn “" + t + "” có trong tên Bài " + b.join(", ")); i = j + w.length + 1; });
      } else assert.equal(t, tenBai, m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]).concat(Object.keys(m.KHONG).map(Number)), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!m.BAI.some((x) => x[1].includes(b))) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Lịch sử có thêm câu sắp xếp sự kiện
  assert.ok(m.kho.every((q) => (m === LS ? ["mc", "tf4", "order", "num", "essay"] : ["mc", "tf4", "num", "essay"]).includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === DL) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn đáp án là số");
  if (m === LS) assert.ok(dem((q) => q.type === "order") <= 2, m.ma + ": nhiều nhất 2 câu sắp xếp");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận có lời dặn “Bạn hãy…”: " + ten.get(q))); // gọi người làm bài là “bạn” (Phiên RS12)
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu sắp xếp: 4 ô, mỗi ô là một sự kiện trong bảng
  m.kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length === 4 && /theo trình tự thời gian/.test(q.q), "câu sắp xếp 4 sự kiện theo trình tự thời gian: " + ten.get(q)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q) + " " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|sau|từ|đến|năm)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${ten.get(q)} ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + ten.get(q));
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
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= 2);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (so sau khi bỏ dấu câu, khoảng trắng)
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const caFile = file.map((q) => goc(q.q));
  m.kho.forEach((q) => assert.equal(caFile.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-ck2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   12-lichsu.js, 12-diali.js (các ngành kinh tế, phát triển bền vững của Việt Nam), 7-lsdl.js (Đại Việt thời Lý, Trần, Lê sơ), 9-lsdl.js
   (dân tộc, dân cư, công nghiệp, dịch vụ của Việt Nam) và hai đề cố định của kho giữa kì II cùng môn và số cặp chung từ một nửa số cặp của câu
   ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem
   so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "ý nào đúng, ý nào sai", "nhận xét nào sau đây đúng", "số liệu tự đặt", "theo trình tự thời gian", "sự kiện sớm nhất đứng đầu",
    "sau đây", "bao nhiêu", "đông nam á", "văn lang – âu lạc", "chăm-pa", "phù nam", "cho biểu đồ về", "gia tăng dân số", "tỉ suất tăng tự nhiên",
    "tỉ suất", "tỉ lệ dân thành thị", "gdp bình quân đầu người", "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng", "sản lượng thuỷ sản",
    "khai thác và nuôi trồng", "sản lượng nuôi trồng", "sản lượng khai thác", "tỉ trọng", "cây công nghiệp",
    // thêm ở Phiên N10-ck2-lichsu-diali: tên nền văn minh, cộng đồng, thuật ngữ của các bài cuối năm
    "văn minh đại việt", "đại việt", "các dân tộc thiểu số", "dân tộc thiểu số", "cộng đồng các dân tộc việt nam", "khối đại đoàn kết dân tộc",
    "trục thời gian", "sản lượng điện", "năng lượng tái tạo", "tăng trưởng xanh", "phát triển bền vững", "tài nguyên thiên nhiên", "dịch vụ",
    "khách du lịch quốc tế", "bình quân đầu người", "tổ chức lãnh thổ", "nhiệt điện", "thuỷ điện", "điện gió", "điện mặt trời"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-lichsu.js", "12-diali.js", "7-lsdl.js", "9-lsdl.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:lichsu|diali)10-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  // đã xem (Phiên N10-ck2-lichsu-diali): dl1#3 tính tốc độ tăng trưởng GDP của một nước tự đặt; câu kia là câu đúng/sai đọc đoạn tư liệu về
  // tăng trưởng kinh tế Việt Nam thời Đổi mới, chỉ chung chữ “GDP”, “tỉ USD”, “tốc độ tăng trưởng”.
  const GAN_DA_XEM = ["dl1#3 ~ lichsu12-tn-de4"];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}


/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["đông nam á", "trong khu vực", "của cư dân", "đầu công nguyên", "văn lang âu", "lang âu lạc", "văn minh văn", "minh văn lang",
  "văn minh đông", "minh đông nam", "của văn minh", "người việt cổ", "nông nghiệp lâm", "nghiệp lâm nghiệp", "lâm nghiệp và", "nghiệp và thuỷ", "và thuỷ sản",
  "công nghiệp và", "nghiệp và xây", "và xây dựng", "số dân của", "tổng số dân", "của quốc gia", "của dân tộc", "khoa học công", "học công nghệ",
  "các thành phần", "quy luật địa", "phát triển của", "cơ cấu dân", "cấu dân số",
  "sự phát triển", "chăm pa có", "đại dương và", "các yếu tố",
  // Bài 10–13 và phần ôn của kho cuối năm
  "văn hoá của", "có số dân", "các dân tộc", "giữa các dân", "cư dân chăm", "dân chăm pa", "văn minh phù", "minh phù nam", "phù nam có", "ở nam bộ",
  "thuộc văn hoá", "khoảng thế kỉ", "đầu thế kỉ", "thế kỉ xix", "số dân tộc", "lê sơ có", "dân tộc thiểu", "tộc thiểu số", "cộng đồng các", "đồng các dân",
  // Địa lí, Bài 26–40: tên nhóm nguồn điện, cách nói chung
  "điện gió và", "gió và điện", "và điện mặt", "điện mặt trời", "đáp ứng nhu", "ứng nhu cầu"]);
// đã xem (Phiên N10-ck2-lichsu-diali): chữ chung, câu kia không nói tới điều câu này hỏi. “dân tộc cùng” ở lời giải ls1#23 (nhiều dân tộc cùng
// sinh sống), ls1#24 (nhiều dân tộc cùng chung tay) không cho biết việc nên làm trong lớp học của ls1#25; “Cam-pu-chia” ở lời giải ls2#23 (biên
// giới), ở câu Riêm-kê của kho giữa kì II không nói gì về Phật giáo, và đáp án ls2#1 (nước có Phật giáo giữ vai trò lớn) không nói gì về tác
// phẩm Riêm-kê; “Tày” ở tên ngữ hệ, nhóm ngôn ngữ (ls1#15, ls1#16) không cho biết dân tộc nào đông dân thứ hai (ls2#15).
const DA_XEM = [
  "ls1#23 → ls1#25: dân tộc cùng",
  "ls1#24 → ls1#25: dân tộc cùng",
  "ls2#23 → ls2#1: cam pu chia",
  "lsgk1#3 → ls2#1: cam pu chia",
  "ls1#15 → ls2#15: tày",
  "ls1#16 → ls2#15: tày",
  "ls2#1 → lsgk1#3: cam pu chia"
];
// tên riêng nhiều chữ (quốc gia, vương quốc, văn hoá khảo cổ, di tích, công trình, địa danh, tôn giáo, tác phẩm): mỗi tên tính là một từ khi
// so với chữ của sách và của kho khác
const GOP = [
  // Lịch sử, Bài 8–9
  "Đông Nam Á", "Văn Lang – Âu Lạc", "Văn Lang", "Âu Lạc", "Chăm-pa", "Phù Nam", "Lâm Ấp", "Tượng Lâm", "Nhật Nam", "Khu Liên", "Ăng-co Vát", "Ăng-co Thom",
  "Ăng-co", "Bô-rô-bu-đua", "Thạt Luổng", "Mỹ Sơn", "Óc Eo", "Đông Sơn", "Sa Huỳnh", "Phùng Nguyên", "Hùng Vương", "An Dương Vương", "Thục Phán", "Cổ Loa",
  "Phong Châu", "Lạc hầu", "Lạc tướng", "Bồ chính", "Đại Chiêm", "Thị Nại", "Pan-đu-ran-ga", "Pô Na-ga", "Phan Rang", "Ấn Độ Dương", "Thái Bình Dương",
  "Ấn Độ", "Trung Quốc", "Trung Hoa", "Cam-pu-chia", "In-đô-nê-xi-a", "Mi-an-ma", "Thái Lan", "Ma-lai-xi-a", "Phi-líp-pin", "Gia-va", "Khơ-me", "Ba Thê",
  "Vi-snu", "Hin-đu giáo", "Phật giáo", "Hồi giáo", "Công giáo", "sông Hồng", "sông Mã", "sông Cả", "sông Thái Bình", "Thu Bồn", "Làng Cả", "Làng Vạc",
  "Luy Lâu", "Phú Thọ", "Nghệ An", "Bắc Ninh", "Khánh Hoà", "An Giang", "Lâm Đồng", "Ma-lay-ô – Pô-li-nê-di", "Nam Đảo", "Riêm-kê", "Ra-ma-ya-na",
  "Ma-ha-bha-ra-ta", "Văn minh Đại Việt", "Việt Nam", "Đông Ti-mo", "Bru-nây",
  // Lịch sử, Bài 10–13
  "Đại Việt", "Ngô Quyền", "Lê Hoàn", "Lý Thái Tổ", "Lý Thánh Tông", "Lý Nhân Tông", "Lê Thái Tông", "Lê Thánh Tông", "Nguyễn Trãi", "Lương Đăng",
  "Trần Quốc Tuấn", "Hưng Đạo Vương", "Trần Nhân Tông", "Hồ Quý Ly", "Minh Mạng", "Lương Thế Vinh", "Lê Hữu Trác", "Tuệ Tĩnh", "Lê Văn Hưu", "Ngô Sỹ Liên",
  "Mạc Đĩnh Chi", "Chu Văn An", "Lê Quý Đôn", "Hàn Thuyên", "Đào Duy Từ", "Khổng Tử", "Thăng Long", "Hoa Lư", "Tây Đô", "Văn Miếu – Quốc Tử Giám", "Văn Miếu",
  "Quốc Tử Giám", "Cục Bách tác", "Vân Đồn", "Núi Đọi", "Đàng Trong", "Đàng Ngoài", "Kẻ Chợ", "Bát Tràng", "Chu Đậu", "Thổ Hà", "Phù Lãng", "Kim Lan",
  "Đông Hồ", "Hàng Trống", "Làng Sình", "Hoàng thành Thăng Long", "Ngự sử đài", "Lục Bộ", "Lục Tự", "Lục Khoa", "Quốc sử viện", "Quốc sử quán", "Hàn lâm viện",
  "Mạc phủ", "Nhật Bản", "Tây Sơn", "Lê sơ", "Lê trung hưng", "Lý – Trần", "Quốc triều hình luật", "Hoàng Việt luật lệ", "Hình thư", "Hình luật",
  "Đại Việt sử ký toàn thư", "Đại Việt sử ký", "Hải Thượng y tông tâm lĩnh", "Nam dược thần hiệu", "Binh thư yếu lược", "Dư địa chí", "Đại thành toán pháp",
  "Hồng Đức bản đồ", "Đại Nam nhất thống chí", "Hiền tài là nguyên khí quốc gia", "Cù lao Chàm", "Trà Kiệu", "Sin-ha-pu-ra", "Đào Xá", "Bản Chiềng",
  "Kinh", "Mường", "Tày", "Hmông", "Hà Nhì", "Gia Rai", "Ê Đê", "Chu Ru", "Raglai", "Việt – Mường", "Môn – Khơ-me", "Tày – Thái", "Thái – Ka-đai", "Ka-đai",
  "Mông – Dao", "Hán – Tạng", "Tạng – Miến", "Trường Sơn – Tây Nguyên", "Lễ Thổi tai", "Thổi tai", "Thành hoàng làng", "Hội Phản đế Đồng minh",
  "Mặt trận Dân tộc thống nhất Việt Nam", "Mặt trận Tổ quốc Việt Nam", "Mặt trận Việt Minh", "Mặt trận Liên Việt", "Hội Liên hiệp quốc dân Việt Nam",
  "Đảng Cộng sản Việt Nam", "Con Rồng cháu Tiên", "Lạc Long Quân", "Âu Cơ", "Thánh Gióng", "Sơn Tinh, Thuỷ Tinh", "Mai An Tiêm", "Dương Tự Minh",
  "Thiều Dung", "Nghị định số 05/2011/NĐ-CP", "Hiến pháp năm 2013", "Tổng điều tra dân số và nhà ở năm 2019",
  // Địa lí, Bài 17–25
  "Bắc Mỹ", "Đại Tây Dương", "Nam Á", "Bắc Á", "Đông Á", "Tây Âu", "Trung Âu", "Châu Đại Dương", "Xa-ha-ra", "Xin-ga-po", "Đà Lạt", "Xích đạo",
  "Ê-ti-ô-pi-a", "Ca-na-đa",
  // Địa lí, Bài 26–40
  "Niu Oóc", "Luân Đôn", "Thượng Hải", "Tô-ky-ô", "Viêng Chăn", "Phnôm Pênh", "Y-an-gun", "Thim-phu", "Ca-i-rô", "La-gốt", "Na-i-rô-bi", "Ác-ra",
  "Ha-va-na", "Ki-tô", "La Pa-xơ", "A-xun-xi-ôn", "Hoa Kỳ", "châu Âu", "châu Phi", "châu Mỹ"
];
// cụm từ chung của môn: tên chủ đề, tên bài, tên chương, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_LS, ...CHU_DE_DL, "Đông Nam Á thời cổ – trung đại", "mỗi ý sau đúng hay sai", "Ý nào đúng, ý nào sai", "Nhận xét nào sau đây đúng", "Cho biểu đồ", "Cho tháp dân số",
  "số liệu tự đặt", "Sắp xếp các sự kiện sau", "theo trình tự thời gian", "sự kiện sớm nhất đứng đầu", "Một số câu cần máy tính cầm tay",
  "phụ huynh đối chiếu với đề cương của trường", "Câu tự luận: tự chấm theo thang", "sách Kết nối tri thức", "bản chỉnh sửa năm 2026",
  // Lịch sử: tên bài, chủ đề
  "Hành trình phát triển và thành tựu của văn minh Đông Nam Á thời cổ – trung đại", "Hành trình phát triển của văn minh Đông Nam Á thời cổ – trung đại",
  "Một số nền văn minh cổ trên đất nước Việt Nam", "Một số nền văn minh trên đất nước Việt Nam (trước năm 1858)", "Các cuộc cách mạng công nghiệp thời hiện đại",
  "cách mạng công nghiệp thời hiện đại", "văn minh Đại Việt", "Một số thành tựu tiêu biểu", "cơ sở hình thành",
  "Các dân tộc trên đất nước Việt Nam", "Khái quát về đời sống vật chất và tinh thần của cộng đồng các dân tộc Việt Nam", "đời sống vật chất và tinh thần",
  "cộng đồng các dân tộc Việt Nam", "khối đại đoàn kết dân tộc", "đồng bào các dân tộc thiểu số", "các dân tộc thiểu số", "dân tộc thiểu số", "dân tộc đa số",
  "chính sách dân tộc của Đảng và Nhà nước", "chính sách dân tộc", "Đảng và Nhà nước", "các nền văn minh cổ trên đất nước Việt Nam", "tam giáo đồng nguyên",
  "kinh tế hướng ngoại", "dân gian hoá", "quân chủ trung ương tập quyền", "kỉ nguyên độc lập", "nền văn hoá Việt Nam tiên tiến, đậm đà bản sắc dân tộc",
  "kinh tế, văn hoá, xã hội, quốc phòng – an ninh", "sự nghiệp xây dựng và bảo vệ Tổ quốc", "xây dựng và bảo vệ Tổ quốc", "trung du, miền núi phía Bắc",
  "dân tộc – tộc người", "dân tộc – quốc gia", "ngữ hệ", "nhóm ngôn ngữ", "Ngày hội Đại đoàn kết toàn dân tộc", "Làm tròn kết quả đến hàng đơn vị",
  "Trục thời gian dưới đây", "Biểu đồ dưới đây cho biết",
  // Địa lí: tên bài, thuật ngữ như sách
  "Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí", "Quy luật địa đới và quy luật phi địa đới", "Quy mô dân số, gia tăng dân số và cơ cấu dân số thế giới",
  "Phân bố dân cư và đô thị hoá trên thế giới", "Các nguồn lực phát triển kinh tế", "Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia",
  "Vai trò, đặc điểm, các nhân tố ảnh hưởng tới sự phát triển và phân bố nông nghiệp, lâm nghiệp, thuỷ sản", "Địa lí ngành nông nghiệp", "Địa lí ngành lâm nghiệp và ngành thuỷ sản",
  "khí quyển, thạch quyển, thuỷ quyển và sinh quyển", "quy luật thống nhất và hoàn chỉnh của vỏ địa lí", "quy luật thống nhất và hoàn chỉnh", "quy luật địa đới", "quy luật phi địa đới", "quy luật đai cao", "quy luật địa ô",
  "vòng đai nhiệt", "đai khí áp", "đới khí hậu", "tỉ suất sinh thô", "tỉ suất tử thô", "tỉ suất tăng tự nhiên", "gia tăng dân số tự nhiên", "gia tăng dân số cơ học",
  "gia tăng dân số thực tế", "tỉ suất nhập cư", "tỉ suất xuất cư", "cơ cấu dân số theo tuổi", "cơ cấu dân số theo giới tính", "cơ cấu dân số theo trình độ văn hoá",
  "cơ cấu dân số trẻ", "cơ cấu dân số già", "dân số già", "dân số trẻ", "tỉ lệ dân thành thị", "tỉ số giới tính", "tỉ lệ giới tính", "đô thị hoá", "lực lượng sản xuất",
  "nguồn lực bên trong", "nguồn lực bên ngoài", "vị trí địa lí", "tự nhiên, kinh tế – xã hội", "kinh tế – xã hội", "khoa học – công nghệ", "tổng sản phẩm trong nước",
  "tổng thu nhập quốc gia", "GDP bình quân đầu người", "GNI bình quân đầu người", "cơ cấu theo ngành", "cơ cấu theo thành phần kinh tế", "cơ cấu theo lãnh thổ",
  "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng", "vốn đầu tư nước ngoài", "cây lương thực", "cây công nghiệp", "gia súc lớn", "gia súc nhỏ", "gia cầm",
  "nuôi trồng thuỷ sản", "khai thác thuỷ sản", "đất trồng và mặt nước", "tư liệu sản xuất chủ yếu", "cây trồng, vật nuôi", "chu kì sinh trưởng dài", "thị trường tiêu thụ",
  // Địa lí, Bài 26–40
  "Tổ chức lãnh thổ nông nghiệp, một số vấn đề phát triển nông nghiệp hiện đại trên thế giới và định hướng phát triển nông nghiệp trong tương lai",
  "Vai trò, đặc điểm, cơ cấu ngành công nghiệp, các nhân tố ảnh hưởng tới sự phát triển và phân bố công nghiệp", "Địa lí một số ngành công nghiệp",
  "Tác động của công nghiệp đối với môi trường, phát triển năng lượng tái tạo, định hướng phát triển công nghiệp trong tương lai",
  "Cơ cấu, vai trò, đặc điểm, các nhân tố ảnh hưởng đến sự phát triển và phân bố dịch vụ", "Địa lí ngành giao thông vận tải", "Địa lí ngành bưu chính viễn thông",
  "Địa lí ngành du lịch", "Địa lí ngành thương mại và ngành tài chính ngân hàng", "Môi trường và tài nguyên thiên nhiên",
  "tổ chức lãnh thổ nông nghiệp", "tổ chức lãnh thổ công nghiệp", "thể tổng hợp nông nghiệp", "vùng nông nghiệp", "nông nghiệp hiện đại", "cánh đồng lớn",
  "khu công nghiệp", "điểm công nghiệp", "trung tâm công nghiệp", "công nghiệp khai thác", "công nghiệp chế biến", "công nghiệp điện lực", "điện tử, tin học",
  "sản xuất hàng tiêu dùng", "công nghiệp thực phẩm", "năng lượng tái tạo", "nhiên liệu hoá thạch", "sản lượng điện bình quân đầu người",
  "sản lượng lương thực bình quân đầu người", "dịch vụ kinh doanh", "dịch vụ tiêu dùng", "dịch vụ công", "giao thông vận tải", "khối lượng vận chuyển",
  "khối lượng luân chuyển", "cự li vận chuyển trung bình", "bưu chính viễn thông", "chuyển phát nhanh", "khách du lịch quốc tế", "tài chính ngân hàng",
  "nội thương", "ngoại thương", "xuất siêu", "nhập siêu", "cung – cầu", "môi trường tự nhiên", "môi trường xã hội", "môi trường nhân tạo",
  "tài nguyên thiên nhiên", "phương thức sản xuất", "phát triển bền vững", "tăng trưởng xanh", "phát thải khí nhà kính", "tiêu dùng bền vững"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = [];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận) ở mọi đề có sẵn của khối, môn, nên
   xét mọi cặp câu cùng môn của kho này (trừ cặp có câu tự luận nằm cùng một ô rút 1 câu) và cặp câu ôn với câu cùng chủ đề của kho giữa kì II
   (không có câu tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”,
   “là”, “bằng”, “được”, “đạt”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ
   liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn CUM_CHUNG);
   chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in
   ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở câu sắp xếp kia thì in ra để
   xem tay. */
const DON_VI = "(?:triệu người|nghìn người|tỉ USD|USD\\/người|USD|triệu tấn|tấn\\/người|tấn|tạ\\/ha|ha|kWh\\/người|kg\\/người|tỉ kWh|km|‰|%|năm|lần)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    else if (q.type === "order") C = q.o.slice(1).map((o, i) => [q.o[i], o]);
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") { if (p.type === "order") C.forEach(([a, b]) => { const i = p.o.indexOf(a); if (i >= 0 && p.o[i + 1] === b) chuLo.push(at + a + " → " + b); }); return; }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
// Lịch sử: năm của các sự kiện trong câu sắp xếp, ghi như lời giải, có ở câu kia thì lộ thứ tự (đã xem: NGAY_DA_XEM)
const ngayCua = (q) => [...new Set((q.type === "order" ? q.o : q.type === "tf4" ? q.o.flatMap((o) => { const m = /^(.+) diễn ra trước (.+)\.$/.exec(o); return m ? [m[1], m[2]] : []; }) : []).map((d) => suKien(d)[2]))];
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g.replace(/^khoảng /, "")) + "(?![\\dIVXL])").test(s);
const loNgay = (qs, M, tenCau, chap = () => true) => {
  const cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2), ra = [];
  qs.forEach((q) => ngayCua(q).forEach((g) => qs.forEach((p) => { if (cungLuc(p, q) && chu(p).some((s) => coNgay(s, g))) ra.push(`${tenCau(p)} → ${tenCau(q)}: ngày ${g}`); })));
  return ra;
};
// năm đã xem tay: trùng mà không nói năm của sự kiện trong câu sắp xếp
const NGAY_DA_XEM = [];
const lo = [], chuLo = [], ngay = [];
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[3] && b[0] === q.topic));
  const chap = (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay");
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), chap); lo.push(...r.lo); chuLo.push(...r.chuLo);
  if (m === LS) ngay.push(...loNgay(m.kho.concat(cu), m.M, (q) => ten.get(q), chap));
});
NGAY_DA_XEM.forEach((g) => assert.ok(ngay.includes(g), "dòng đã xem không còn, bỏ khỏi NGAY_DA_XEM: " + g));
lo.push(...ngay.filter((g) => !NGAY_DA_XEM.includes(g)));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn; câu trích nguyên văn (TRICH) không tính.
   Chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ (như tests/lichsu-diali12-gk2.js): băm mọi chuỗi k từ của chữ đã chuẩn hoá, chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n_ = Math.max(0, w.length - k + 1), H = new Float64Array(n_);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n_; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H;
  };
  const co = (H, h) => { let l = 0, r = H.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H[m] === h) return true; if (H[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" | "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
// chữ của câu và lời dặn của đề chứa câu (mỗi lời dặn so một lần)
const chuMoi = (q) => chu(q).concat(MON.find((m) => m.kho.includes(q)).DE.map((id) => bank(id).note).filter((nt, i, a) => a.indexOf(nt) === i && bank(q.src).note === nt));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-10", m.sach))), "OnUp-Book có " + m.sach));
  const sach = new Set(), them = (t, k) => { const w = t.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) sach.add(k + ":" + w.slice(i, i + k).join(" ")); };
  SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); them(t, 8); if (process.env.DO_SACH) them(t, 6); });
  const bao = (k) => tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => sach.has(k + ":" + c)).map((c) => `${ten.get(q)}: ${c}`)));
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

/* ---------- tự thử: bộ dò lộ đáp án, bộ đọc hình bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => { const r = tatCa.filter((q) => q.q.includes(has)); assert.equal(r.length, 1, "tự thử: cần đúng một câu có “" + has + "”"); return r[0]; };
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 40)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả: không lộ; đáp án bằng chữ có ở câu kia: in ra để xem
  const dien = tim("một mỏ than"), khu = tim("Một khu vực có ranh giới rõ ràng");
  assert.deepEqual(thuLo([dien, gia(khu, "Mỗi công nhân ở đó bình quân làm được 750 tấn/người.")]), ["750 tấn/người"]);
  assert.deepEqual(thuLo([dien, gia(khu, "Khu này có 750 công nhân.")]), []);
  const roi = tatCa.find((q) => q.type === "mc" && q.o[0] === "Múa rối nước"), khac = tim("Dân tộc Kinh chiếm khoảng bao nhiêu phần trăm");
  assert.ok(roi, "tự thử: có câu đáp án “Múa rối nước”");
  assert.deepEqual(thuLo([roi, gia(dien, "Ở đó còn có " + roi.o[0] + ".")]), [tuCua(roi.o[0]).join(" ")]);
  // hai ô liền nhau đúng thứ tự có ở câu sắp xếp kia: báo ở cả hai chiều
  const xep = LS.kho.filter((q) => q.type === "order"), [x1] = xep;
  assert.equal(xep.length, 2, "tự thử: hai câu sắp xếp");
  assert.deepEqual(thuLo([x1, Object.assign({}, x1, { q: "Bản thử. " + x1.q, o: [x1.o[1], x1.o[2], x1.o[0], x1.o[3]] })]), [x1.o[1] + " → " + x1.o[2], x1.o[1] + " → " + x1.o[2]]);
  // năm của sự kiện trong câu sắp xếp có ở câu kia; “năm 11490” hay “thế kỉ XII” không phải “năm 1149”
  const thuNgay = (qs) => loNgay(qs, LS.M, (q) => q.q.slice(0, 40)).map((s) => s.replace(/^.*: /, ""));
  const nam1 = suKien(x1.o[0])[2];
  assert.deepEqual(thuNgay([x1, gia(khac, "Sau " + nam1 + ", buôn bán càng phát triển.")]), ["ngày " + nam1]);
  assert.deepEqual(thuNgay([x1, gia(khac, "Đến thế kỉ XII, buôn bán đã phát triển; có " + nam1.replace(/\d+$/, (d) => d + "0") + " thuyền.")]), []);
  // bộ đọc hình bắt được số ghi lệch, mốc lệch, nhãn lệch
  const hinh = (has) => tim(has).svg, sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const cot = hinh("khách du lịch quốc tế đến quốc gia A"), tron = hinh("cơ cấu sản lượng điện theo nguồn của quốc gia B"), duong = hinh("lượng điện mà quốc gia C sản xuất được");
  const truc = hinh("Các mốc trên trục thời gian dưới đây chia văn minh Đại Việt"), thanh = hinh("số dân tộc thuộc mỗi nhóm ngôn ngữ");
  assert.ok(truc.includes('<text x="150" y="28"') && truc.includes('<text x="120" y="72"'), "tự thử: hình trục thời gian có nhãn (3), mốc 1428 ở chỗ cũ");
  [[(s) => docCot(s, "Triệu lượt"), cot], [docTron, tron], [(s) => docDuong(s, "Tỉ kWh"), duong], [docTruc, truc], [docNgang, thanh]].forEach(([f, s]) => f(s)); // hình đúng đọc được
  sai((s) => docCot(s, "Triệu lượt"), cot.replace(">12,6<", ">13,6<"), "cột: số ghi lệch bề cao");
  sai(docTron, tron.replace(">44%<", ">46%<"), "tròn: số ghi lệch góc");
  sai((s) => docDuong(s, "Tỉ kWh"), duong.replace(">141<", ">151<"), "đường: số ghi lệch vị trí");
  sai(docTruc, truc.replace('<text x="150" y="28"', '<text x="156" y="28"'), "trục thời gian: nhãn thời kì không ở giữa hai mốc");
  sai(docTruc, truc.replace('<text x="120" y="72"', '<text x="112" y="72"'), "trục thời gian: mốc không ngay dưới vạch");
  sai(docNgang, thanh.replace(">21</text>", ">22</text>"), "thanh ngang: số ghi lệch bề dài thanh");
  sai(docNgang, thanh.replace('<text x="286" y="55"', '<text x="290" y="55"'), "thanh ngang: số không ngay sau đầu thanh");
  // trục có mốc khác bảng THOI_KI thì câu không qua
  assert.throws(() => trucDaiViet({ svg: truc.replace(">1527<", ">1533<") }), /THOI_KI/, "trục thời gian: mốc khác bảng THOI_KI");
}

MON.forEach((m) => console.log(`${m.ten} 10 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề ` +
  `(${m.BAI.filter((b) => b[3]).length} chủ đề ôn); ${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ` +
  `${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; ` +
  `đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; câu chấm tự động mỗi chủ đề: ` + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
