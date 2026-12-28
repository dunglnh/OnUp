// Kiểm tra ngân hàng Tin học 11 và Công nghệ 11 cuối năm của Phiên N11-ck2-tin-congnghe (data/banks/11-tin.js, data/banks/11-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó; Công nghệ thêm 2 câu riêng của đề ngẫu nhiên cho chủ đề Bài 23–24),
// theo mẫu tests/tin-congnghe11-gk2.js (bảng dữ liệu, lược đồ, khung mã SQL, sơ đồ khối xếp dọc, câu SQL chạy bằng mô-đun sqlite3 của
// python3) và tests/vatli-hoahoc11-ck2.js (phần ôn mang đúng chữ chủ đề của kho giữa kì II, câu riêng, dò lộ với câu cùng chủ đề của kho đó).
// Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có hình, câu trả lời bằng số, câu tự luận, câu có mã SQL và các câu đối chiếu bảng theo sách nhận ra bằng một đoạn chữ của đề bài (đúng
// một câu trong kho, đúng đề ghi ở id); đáp án tính bằng code hay tra bảng ghi trong script (so với ans, o[0], a của câu đúng/sai 4 ý; câu tự luận
// so với thang chấm, bài gợi ý).
// Tin học (phần chung của hai định hướng, Bài 10–16; cùng bốn chủ đề với kho giữa kì II, không có chủ đề mới): bảng dữ liệu đọc lại thành bảng rồi
// chạy các câu truy vấn của đề (một hay nhiều câu nối tiếp: UPDATE rồi SELECT, INSERT rồi DELETE, câu liên kết hai, ba bảng bằng INNER JOIN) trên
// SQLite để đếm số dòng kết quả, số dòng còn lại, tổng sau cập nhật; lựa chọn là câu truy vấn thì chạy từng lựa chọn trên dữ liệu mẫu ghi trong
// script (đúng một lựa chọn cho kết quả đề hỏi; lựa chọn sai cú pháp phải báo lỗi); khung mã SQL đọc lại thành các câu truy vấn, câu CREATE TABLE
// đọc trường, kiểu, khoá bằng PRAGMA, chạy tiếp câu INSERT trùng khoá chính phải báo lỗi; lược đồ quan hệ đọc lại thành bảng, khoá, liên kết.
// Công nghệ (Công nghệ cơ khí, Bài 14–25, trọng tâm Chương VII Ô tô, Bài 21–25): sơ đồ khối xếp dọc (hệ thống truyền lực, hệ thống phanh thuỷ lực,
// phanh khí nén) đọc lại thành dãy khối, so với bảng thứ tự các bộ phận theo sách (TRUYEN_LUC, PHANH_THUY_LUC, PHANH_KHI_NEN; lựa chọn sai của câu ô
// “(?)” là chi tiết khác của chính hệ thống ghi trên sơ đồ của sách, CT_THUY_LUC, CT_KHI_NEN, không có trên sơ đồ của câu); bảng số răng của
// hộp số đọc lại, tỉ số truyền tính lại (i = n₁ : n₂ = Z₂ : Z₁; tay số thấp tỉ số truyền lớn); dung tích xi lanh (V_s = πD²/4 × S, V_H = V_s × i,
// Bài 18), quãng đường dừng xe, quãng đường phanh tính lại; tên bộ phận, hệ thống tra bảng theo sách in năm 2026 (CAU_TAO_O_TO, NHIEM_VU_TL,
// DAN_HOI, TREO, LAI, PHANH_LOAI, CO_CAU_PHANH, BANH_XE, LOAI_TREO).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân ngoài mã SQL; dấu thanh kiểu sách; không đơn vị hành chính cũ), lời dặn (X86:
// phạm vi, phần riêng của định hướng, trường học sách khác; một đến ba câu, hai đề cùng một lời dặn), môn, lịch thi và phạm vi của ck2-l11 (phạm vi,
// trọng tâm ghi đúng số bài), mức độ và ma trận 10 – 8 – 7 (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới là tên các bài nối bằng “. ” theo
// mục lục trong README của cuốn), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý
// không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn
// sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề, không là lựa chọn
// duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, câu cùng chủ đề không trùng đề bài, đáp án câu của kho giữa kì II, đề bài
// không gần trùng câu của 10-tin.js, 12-tin.js, 10-congnghe.js, 12-congnghe.js và hai đề cố định của kho giữa kì II (cặp hai âm tiết chung). Dò
// lộ đáp án giữa mọi cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung; DO_LO=1 để xem
// tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình, khung mã, bộ chạy SQL tự thử với hình, câu cố ý viết sai. Có sách ở ../OnUp-Book thì so mọi
// trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho
// khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ). CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// (Mô tả đầy đủ: tests/README.md, mục 3, “Lớp 11”.)
// Chạy: node tests/tin-congnghe11-ck2.js → in MATH OK (cần python3 có mô-đun sqlite3; biến môi trường PYTHON đổi lệnh chạy).
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const BANKS = require("./nap-de.js").napDe();
const { timChuoi } = require("./de-chung.js");
const bank = (id) => BANKS.find((b) => b.id === id);
const qctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), qctx);
const Quiz = qctx.window.Quiz;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const BOOK = path.join(__dirname, "../../OnUp-Book");

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   BAI: chủ đề, các bài của chủ đề, chủ đề ôn (có ở kho giữa kì II) hay mới, tên chương nếu chủ đề là tên chương (không ghi: tên các bài nối bằng
   “. ” theo mục lục, hay tên rút gọn ở RUT_GON mà mọi chữ có trong tên các bài); RIENG: số câu riêng của đề ngẫu nhiên; NHAC: các ý lời dặn phải
   có; CUOI: câu cuối của lời dặn. */
const CHU_DE_TIN = ["Lưu trữ dữ liệu và khai thác thông tin. Cơ sở dữ liệu", "Hệ quản trị cơ sở dữ liệu. Cơ sở dữ liệu quan hệ",
  "SQL – ngôn ngữ truy vấn có cấu trúc", "Bảo mật và an toàn hệ cơ sở dữ liệu. Quản trị cơ sở dữ liệu"];
const CU_CN = ["An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí", "Giới thiệu chung về cơ khí động lực",
  "Đại cương, nguyên lí làm việc của động cơ đốt trong", "Các cơ cấu, các hệ thống trong động cơ đốt trong"];
const MOI_CN = ["Khái quát chung về ô tô. Hệ thống truyền lực", "Bánh xe và hệ thống treo. Hệ thống lái", "Hệ thống phanh và an toàn khi tham gia giao thông"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-11-khoa-hoc-may-tinh", ki: "ti", PHAM_VI: "Tin học: phần chung Bài 10–16", RIENG: 0,
    BAI: [[CHU_DE_TIN[0], [10, 11], true], [CHU_DE_TIN[1], [12, 13], true], [CHU_DE_TIN[2], [14], true], [CHU_DE_TIN[3], [15, 16], true]],
    RUT_GON: { [CHU_DE_TIN[0]]: "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí. Cơ sở dữ liệu",
      [CHU_DE_TIN[1]]: "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu. Cơ sở dữ liệu quan hệ",
      [CHU_DE_TIN[3]]: "Bảo mật và an toàn hệ cơ sở dữ liệu. Công việc quản trị cơ sở dữ liệu" },
    NHAC: ["Tin học 11, phần chung của hai định hướng, Bài 10–16", "Chủ đề 6 Kĩ thuật lập trình", "Chủ đề 6 Thực hành tạo và khai thác cơ sở dữ liệu",
      "Chủ đề 7 Phần mềm chỉnh sửa ảnh và làm video"],
    CUOI: "nên xem đề cương của trường." },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-11-cong-nghe-co-khi", ki: "cn", PHAM_VI: "Công nghệ: Công nghệ cơ khí Bài 14–25, trọng tâm Bài 21–25", RIENG: 2,
    BAI: [[CU_CN[0], [14], true], [CU_CN[1], [15, 16], true, "GIỚI THIỆU CHUNG VỀ CƠ KHÍ ĐỘNG LỰC"], [CU_CN[2], [17, 18], true], [CU_CN[3], [19, 20], true],
      [MOI_CN[0], [21, 22], false], [MOI_CN[1], [23, 24], false], [MOI_CN[2], [25], false]],
    RUT_GON: { [CU_CN[2]]: "Đại cương về động cơ đốt trong. Nguyên lí làm việc của động cơ đốt trong",
      [CU_CN[3]]: "Các cơ cấu trong động cơ đốt trong. Các hệ thống trong động cơ đốt trong" },
    NHAC: ["Công nghệ 11 – Công nghệ cơ khí, Bài 14–25", "trọng tâm Chương VII Ô tô", "Công nghệ chăn nuôi"],
    CUOI: "Một số câu cần máy tính cầm tay." }
];
const ten = new Map();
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
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.RIENG, m.ma + ": kho = câu của hai đề cố định và câu riêng");
  // kho giữa kì II cùng môn: phần ôn mang đúng chữ chủ đề của kho đó (đề “Ôn chủ đề” rút chung câu của hai kho)
  const cu = BANKS.find((b) => b.pool && b.id === m.ma + "11-gk2-ngau-nhien");
  assert.ok(cu, "thiếu kho giữa kì II " + m.ma + "11-gk2-ngau-nhien");
  m.cu = cu.questions; m.cuM = cu.pool.matrix; m.cuDE = cu.pool.from;
  m.cu.forEach((q) => ten.set(q, "gk2-" + m.ki + (m.cuDE.indexOf(q.src) + 1) + "#" + (m.cu.filter((x) => x.src === q.src).indexOf(q) + 1)));
  m.BAI.forEach(([t, , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
});
const [TIN, CN] = MON;
// Tin học: cùng bốn chủ đề với kho giữa kì II, không có chủ đề mới (phần chung của sách dừng ở Bài 16)
assert.deepEqual(Object.keys(TIN.M), Object.keys(TIN.cuM), "Tin học: kho cuối năm cùng chủ đề với kho giữa kì II");
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 11, phạm vi và trọng tâm của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l11");
  assert.ok(ev && ev.grades.includes(11), "có kì thi ck2-l11");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l11"));
    assert.ok(ev.scope.includes(m.PHAM_VI + " (") || ev.scope.includes(m.PHAM_VI + "."), "phạm vi của ck2-l11 ghi “" + m.PHAM_VI + "”");
    const [, tu, den] = /Bài (\d+)–(\d+)/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở ck2-l11");
    for (let b = +tu; b <= +den; b++) assert.ok(bai.includes(b), m.ma + ": Bài " + b + " trong phạm vi mà không có chủ đề");
    const tt = /trọng tâm Bài (\d+)–(\d+)/.exec(m.PHAM_VI), moi = m.BAI.filter((b) => !b[2]).flatMap((b) => b[1]);
    if (tt) assert.deepEqual(moi, Array.from({ length: tt[2] - tt[1] + 1 }, (_, k) => +tt[1] + k), m.ma + ": chủ đề mới đúng các bài trọng tâm");
    else assert.equal(moi.length, 0, m.ma + ": phạm vi không ghi trọng tâm thì không có chủ đề mới");
  });
}

/* ---------- số ----------
   Số trong chữ của đề viết kiểu Việt Nam: nhóm ba chữ số ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/−/g, "-").replace(/ /g, "").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "có # đơn") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
// ý của câu đúng/sai 4 ý: kiểm tra ý thứ i có chữ khoa[i] (để biết đang tính đúng ý), rồi trả về các giá trị đúng/sai đã tính
const yTheo = (q, khoa, gt) => { khoa.forEach((k, i) => assert.ok(q.o[i].includes(k), "ý " + "abcd"[i] + " cần có “" + k + "”: " + q.o[i])); return gt; };
// các câu truy vấn viết trong “…” của đề bài, theo thứ tự
const cacCau = (s) => { const r = [...String(s).matchAll(/“((?:SELECT|INSERT|UPDATE|DELETE)[^”]*)”/g)].map((m) => m[1]); assert.ok(r.length, "cần có câu truy vấn trong “…”: " + String(s).slice(0, 60)); return r; };
const chu1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const giaiMa = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: giaiMa(m[2]) }));
const num = (a, k) => +a[k];
const close = (x, y, e = 1e-6) => Math.abs(x - y) < e;
const diem = (p) => p.points.trim().split(/\s+/).map((s) => s.split(",").map(Number)); // các đỉnh của một polygon, polyline
const khung = (svg) => { const v = attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ").map(Number); return { w: v[2], h: v[3] }; };
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)
const daDoc = new Set(), LOAI_HINH = new Map(); // hình đã đọc lại bằng code, loại hình
// ước bề rộng một dòng chữ của hình (Noto Sans; như tests/tin-congnghe8-gk1.js) và hộp chữ [trái, phải, trên, dưới]
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length;
const hop = (t) => { const w = rong(t), x = +t.x, a = t["text-anchor"], l = a === "middle" ? x - w / 2 : a === "end" ? x - w : x; return [l, l + w, +t.y - 0.75 * +t["font-size"], +t.y + 0.25 * +t["font-size"]]; };
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const kiemChu = (svg, TX) => {
  const K = khung(svg);
  TX.forEach((t) => { coChu(t); const h = hop(t); assert.ok(h[0] >= 0 && h[1] <= K.w && h[2] >= 0 && h[3] <= K.h, "chữ nằm trong khung hình: " + t.t); });
  TX.forEach((a, i) => TX.slice(i + 1).forEach((b) => { const p = hop(a), q = hop(b); assert.ok(p[1] <= q[0] || q[1] <= p[0] || p[3] <= q[2] || q[3] <= p[2], `chữ “${a.t}” chạm chữ “${b.t}”`); }));
};
const dau = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];

/* Bảng dữ liệu (Tin học 11; cả bảng số răng của hộp số ở Công nghệ): mỗi bảng là một lưới kẻ ô (đường kẻ mảnh tô ink nằm ngang kẻ hết bề rộng,
   thẳng đứng kẻ hết chiều cao, các hàng cao 26), tên bảng chữ đậm đặt ngay trên góc trái của lưới (cách mép trên 7); mỗi ô một chữ cỡ 13 căn trái
   cách mép trái ô 6, cách mép trên 18, vừa ô; hàng đầu là tên các cột (chữ đậm), các hàng sau là dữ liệu (chữ thường; chữ toàn chữ số đọc thành
   số). Nhiều bảng xếp dọc hay ngang trong cùng một hình. docBangDL(svg) → [{ ten, cot, dong }] theo thứ tự trên xuống dưới, trái sang phải. */
const docBangDL = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "bảng dữ liệu");
  const K = khung(svg); assert.ok(K.w <= 320, "bảng: hình rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg);
  kiemChu(svg, TX);
  assert.ok(L.length && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "1"), "bảng: đường kẻ mảnh tô ink");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "bảng: đường kẻ nằm ngang hoặc thẳng đứng");
  // gom đường ngang theo cặp (x1, x2) và khoảng y liền nhau: mỗi nhóm là một lưới
  const nhom = []; ngang.slice().sort((a, b) => num(a, "y1") - num(b, "y1")).forEach((l) => {
    const g = nhom.find((h) => num(h[0], "x1") === num(l, "x1") && num(h[0], "x2") === num(l, "x2") && num(l, "y1") - num(h[h.length - 1], "y1") === 26);
    if (g) g.push(l); else nhom.push([l]); });
  const dungTX = new Set(), dungL = new Set();
  const bangs = nhom.map((hs) => {
    const x0 = num(hs[0], "x1"), x1 = num(hs[0], "x2"), ys = hs.map((l) => num(l, "y1"));
    assert.ok(ys.length >= 3, "bảng: có hàng tên cột và ít nhất một hàng dữ liệu");
    const ds = doc.filter((l) => num(l, "x1") >= x0 && num(l, "x1") <= x1 && num(l, "y1") === ys[0]);
    const xs = ds.map((l) => num(l, "x1")).sort((a, b) => a - b);
    assert.ok(xs[0] === x0 && xs[xs.length - 1] === x1 && ds.every((l) => num(l, "y2") === ys[ys.length - 1]), "bảng: đường dọc kẻ hết chiều cao của lưới");
    hs.concat(ds).forEach((l) => dungL.add(l));
    const o = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1).fill(null));
    TX.forEach((t) => {
      const c = xs.findIndex((x) => close(+t.x, x + 6)), r = ys.findIndex((y) => close(+t.y, y + 18));
      if (c < 0 || r < 0 || c >= xs.length - 1 || r >= ys.length - 1) return;
      assert.ok(!t["text-anchor"] && o[r][c] === null && rong(t) <= xs[c + 1] - xs[c] - 10, "bảng: mỗi ô một chữ căn trái, vừa ô: " + t.t);
      assert.equal(t["font-weight"] === "700", r === 0, "bảng: hàng đầu chữ đậm, hàng dữ liệu chữ thường: " + t.t);
      o[r][c] = t.t; dungTX.add(t);
    });
    assert.ok(o.every((h) => h.every((v) => v !== null)), "bảng: ô nào cũng có chữ");
    const tenB = TX.filter((t) => t["font-weight"] === "700" && close(+t.x, x0) && close(+t.y, ys[0] - 7) && !t["text-anchor"]);
    assert.equal(tenB.length, 1, "bảng: tên bảng chữ đậm ngay trên góc trái của lưới"); dungTX.add(tenB[0]);
    const doi = (v) => (/^\d+$/.test(v) ? +v : v);
    return { ten: tenB[0].t, cot: o[0], dong: o.slice(1).map((h) => h.map(doi)), x0, y0: ys[0] };
  });
  assert.equal(dungTX.size, TX.length, "bảng: mọi chữ trong hình thuộc một bảng");
  assert.equal(dungL.size, L.length, "bảng: mọi đường kẻ thuộc một lưới");
  return bangs.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
};
const bangTen = (bs, t) => { const b = bs.find((x) => x.ten === t); assert.ok(b, "hình có bảng " + t); return b; };

/* Lược đồ quan hệ (Tin học 11, Bài 13): mỗi bảng một khung chữ nhật (nền surface, viền ink 1,5); tên bảng chữ đậm ở hàng đầu (cách mép trái 8,
   mép trên 17), kẻ ngang ở dưới tên (cách mép trên 24); mỗi trường một hàng cao 22, chữ cách mép trái 8; trường khoá chính chữ đậm và có gạch chân
   (đường kẻ ngay dưới chữ, dài bằng chữ), trường khác chữ thường, không gạch chân; khung cao vừa các trường. Đường nối (nét ink 1,5, không tô, chấm
   tròn ở hai đầu) gắn ở cạnh bên của hai khung, đúng giữa hàng của trường. docLuocDo(svg) → { bang: { tên: { cot, khoa } }, noi: [[bảng khoá
   ngoài, trường, bảng khoá chính, trường]] }. */
const docLuocDo = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "lược đồ");
  const K = khung(svg); assert.ok(K.w <= 320, "lược đồ rộng không quá 320");
  const RC = tags(svg, "rect"), TX = texts(svg), L = tags(svg, "line"), PL = tags(svg, "polyline"), C = tags(svg, "circle");
  kiemChu(svg, TX);
  assert.ok(RC.length >= 2 && RC.every((r) => r.fill === "surface" && r.stroke === "ink" && r["stroke-width"] === "1.5"), "lược đồ: khung bảng nền surface, viền ink 1,5");
  const bang = {}, hop_ = [], dungTX = new Set(), dungL = new Set();
  RC.forEach((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    assert.ok(x >= 0 && y >= 0 && x + w <= K.w && y + h <= K.h, "lược đồ: khung bảng nằm trong hình");
    const trong = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h).sort((a, b) => +a.y - +b.y);
    const tenB = trong[0]; assert.ok(tenB && tenB["font-weight"] === "700" && close(+tenB.x, x + 8) && close(+tenB.y, y + 17), "lược đồ: tên bảng chữ đậm ở hàng đầu");
    const ke = L.filter((l) => num(l, "y1") === y + 24 && num(l, "y2") === y + 24 && num(l, "x1") === x && num(l, "x2") === x + w);
    assert.equal(ke.length, 1, "lược đồ: kẻ ngang dưới tên bảng " + tenB.t); dungL.add(ke[0]);
    const tr = trong.slice(1); assert.equal(h, 24 + 22 * tr.length, "lược đồ: khung " + tenB.t + " cao vừa các trường");
    const cot = [], khoa = [];
    tr.forEach((t, i) => {
      assert.ok(close(+t.x, x + 8) && close(+t.y, y + 24 + 22 * i + 16) && rong(t) <= w - 16, "lược đồ: trường " + t.t + " ở đúng hàng, vừa khung");
      const gach = L.filter((l) => close(num(l, "y1"), +t.y + 3) && close(num(l, "y2"), +t.y + 3) && close(num(l, "x1"), +t.x));
      if (t["font-weight"] === "700") { assert.ok(gach.length === 1 && Math.abs(num(gach[0], "x2") - num(gach[0], "x1") - rong(t)) < 1, "lược đồ: khoá chính " + t.t + " có gạch chân dài bằng chữ"); khoa.push(t.t); dungL.add(gach[0]); }
      else assert.equal(gach.length, 0, "lược đồ: trường thường không gạch chân: " + t.t);
      cot.push(t.t); dungTX.add(t);
    });
    assert.ok(khoa.length >= 1, "lược đồ: bảng " + tenB.t + " có khoá chính");
    dungTX.add(tenB); bang[tenB.t] = { cot, khoa }; hop_.push({ ten: tenB.t, x, y, w, cot });
  });
  assert.equal(dungTX.size, TX.length, "lược đồ: chữ nào cũng thuộc một khung");
  assert.equal(dungL.size, L.length, "lược đồ: đường kẻ nào cũng là kẻ dưới tên bảng hay gạch chân khoá chính");
  // đầu đường nối: cạnh bên của khung nào, trường nào
  const dauNoi = (p) => { const b = hop_.find((h) => (close(p[0], h.x) || close(p[0], h.x + h.w)) && p[1] > h.y + 24 && p[1] < h.y + 24 + 22 * h.cot.length);
    assert.ok(b, "lược đồ: đầu đường nối nằm ở cạnh bên của một khung, ngang một trường"); const i = (p[1] - b.y - 24 - 11) / 22;
    assert.ok(Number.isInteger(i), "lược đồ: đầu đường nối ở đúng giữa hàng của trường"); return [b.ten, b.cot[i]]; };
  assert.equal(C.length, 2 * PL.length, "lược đồ: mỗi đường nối có chấm tròn ở hai đầu");
  const noi = PL.map((pl) => {
    assert.ok(pl.stroke === "ink" && pl["stroke-width"] === "1.5" && pl.fill === "none", "lược đồ: đường nối nét ink 1,5, không tô");
    const P = diem(pl), a = P[0], b = P[P.length - 1];
    P.forEach((p, i) => i && assert.ok(p[0] === P[i - 1][0] || p[1] === P[i - 1][1], "lược đồ: đường nối gồm các đoạn ngang, dọc"));
    [a, b].forEach((p) => assert.ok(C.some((c) => close(num(c, "cx"), p[0]) && close(num(c, "cy"), p[1]) && c.r === "3"), "lược đồ: chấm tròn ở đầu đường nối"));
    const A = dauNoi(a), B = dauNoi(b), kA = bang[A[0]].khoa.includes(A[1]), kB = bang[B[0]].khoa.includes(B[1]);
    assert.ok(kA !== kB, "lược đồ: đường nối đi từ một trường thường (khoá ngoài) tới một khoá chính");
    const [fk, pk] = kA ? [B, A] : [A, B]; assert.equal(fk[1], pk[1], "lược đồ: khoá ngoài cùng tên với khoá chính nó tham chiếu");
    return [fk[0], fk[1], pk[0], pk[1]];
  });
  return { bang, noi };
};

/* ---------- SQL (Tin học 11, Bài 14): chạy bằng mô-đun sqlite3 của python3 ---------- */
const PY = process.env.PYTHON || "python3";
try { execFileSync(PY, ["-I", "-c", "import sqlite3, json"], { stdio: "pipe" }); }
catch (e) { assert.fail("cần python3 (có mô-đun sqlite3) để chạy các câu truy vấn SQL của đề: " + e.message); }
let soLanChay = 0;
const chayPy = (ma, vao = "") => { soLanChay++;
  try { return { out: execFileSync(PY, ["-I", "-c", ma], { input: vao, encoding: "utf8", timeout: 20000, stdio: ["pipe", "pipe", "pipe"] }).replace(/\n$/, "") }; }
  catch (e) { return { err: String(e.stderr || e.message).trim().split("\n").pop() }; } };
const inRa = (ma, vao) => { const r = chayPy(ma, vao); assert.ok(r.err === undefined, "mã Python lỗi (" + r.err + "):\n" + ma); return r.out; };
// chạy một câu SQL hay nhiều câu nối tiếp trên cơ sở dữ liệu SQLite trong bộ nhớ: bangs = [{ ten, cot, dong }]; trả về { dong: các dòng kết quả của
// câu cuối, cot: tên các cột kết quả, xem: mọi dòng của bảng xem sau khi chạy } hay { loi } (câu nào lỗi thì dừng ở câu đó)
const chaySql = (bangs, cau, xem) => JSON.parse(inRa("import sqlite3, json, sys\nd = json.loads(sys.stdin.read())\nc = sqlite3.connect(':memory:')\n" +
  "for b in d['bangs']:\n    c.execute('CREATE TABLE ' + b['ten'] + ' (' + ', '.join(b['cot']) + ')')\n    c.executemany('INSERT INTO ' + b['ten'] + ' VALUES (' + ', '.join('?' * len(b['cot'])) + ')', b['dong'])\n" +
  "try:\n    for q in d['cau'][:-1]:\n        c.execute(q)\n    k = c.execute(d['cau'][-1])\n    r = {'dong': k.fetchall(), 'cot': [x[0] for x in (k.description or [])]}\n" +
  "    if d['xem']:\n        r['xem'] = c.execute('SELECT * FROM ' + d['xem']).fetchall()\n    print(json.dumps(r, ensure_ascii=False))\n" +
  "except Exception as e:\n    print(json.dumps({'loi': str(e)}))", JSON.stringify({ bangs, cau: [].concat(cau), xem: xem || "" })));
const ketQua = (bangs, cau, xem) => { const r = chaySql(bangs, cau, xem); assert.ok(!r.loi, "câu truy vấn lỗi (" + r.loi + "): " + [].concat(cau).join(" ")); return r; };
// câu CREATE TABLE: các trường (tên, kiểu, khoá chính) và khoá ngoài, đọc bằng PRAGMA
const taoBang = (cau) => JSON.parse(inRa("import sqlite3, json, sys\nq = sys.stdin.read()\nc = sqlite3.connect(':memory:')\nc.execute(q)\n" +
  "t = q.split('CREATE TABLE ')[1].split()[0]\n" +
  "print(json.dumps({'ten': t, 'truong': [[r[1], r[2], r[5]] for r in c.execute('PRAGMA table_info(' + t + ')')], 'ngoai': [[r[3], r[2], r[4]] for r in c.execute('PRAGMA foreign_key_list(' + t + ')')]}))", cau));
const sqlChu = (v) => (typeof v === "number" ? String(v) : "'" + String(v).replace(/'/g, "''") + "'");
// bề rộng một dòng chữ cỡ 14 của khung mã (Noto Sans, đo trong trình duyệt theo nhóm kí tự; như tests/tin12-tn.js)
const rongChu = (t, c) => { const g = c.normalize("NFD")[0];
  return (/[il|.,:;'!]/.test(g) ? 0.3 : /[tf ]/.test(g) ? 0.35 : /[r/"\-1]/.test(g) ? 0.47 : /[mwMW]/.test(g) ? 0.9 : /[A-ZĐ]/.test(g) ? 0.76 : /[<>=+]/.test(g) ? 0.66 : /[aceksvxyz]/.test(g) ? 0.58 : 0.62) * (+t["font-size"] || 15); };
const rongMa = (t) => sum([...t.t].map((c) => rongChu(t, c)));
// khung mã SQL: nền bg viền line; mỗi dòng một chữ cỡ 14 căn trái, cách đều 20; lùi 16 mỗi bậc: các dòng trong ngoặc của CREATE TABLE lùi một bậc
// (dòng REFERENCES nối tiếp dòng FOREIGN KEY lùi thêm một bậc), dòng đóng ngoặc và các dòng khác không lùi; dòng vừa khung. docKhungSql(svg) →
// các câu truy vấn (các dòng nối bằng dấu xuống dòng)
const docKhungSql = (svg) => {
  const K = khung(svg), T = texts(svg), N = tags(svg, "rect");
  assert.ok(K.w === 320 && N.length === 1 && N[0].fill === "bg" && N[0].stroke === "line" && num(N[0], "x") === 1 && num(N[0], "y") === 1 && num(N[0], "width") === K.w - 2 && num(N[0], "height") === K.h - 2, "khung mã: một hình chữ nhật nền bg, viền line");
  assert.ok(T.length >= 2 && T.every((t, k) => t["font-size"] === "14" && !t["text-anchor"] && num(t, "y") === 26 + 20 * k), "khung mã: mỗi dòng một chữ cỡ 14, cách đều 20");
  assert.equal(K.h, 26 + 20 * (T.length - 1) + 16, "khung mã: cao vừa các dòng");
  let trongNgoac = false;
  T.forEach((t, k) => {
    const b = (num(t, "x") - 12) / 16, truoc = k ? T[k - 1].t : "";
    assert.ok(num(t, "x") + rongMa(t) <= K.w - 8, "khung mã: dòng vừa khung: " + t.t);
    const can = /^\)/.test(t.t) ? 0 : trongNgoac ? (/^FOREIGN KEY/.test(truoc) && /^REFERENCES/.test(t.t) ? 2 : 1) : 0;
    assert.equal(b, can, "khung mã: lùi đầu dòng đúng bậc: " + t.t);
    if (/\($/.test(t.t) && /^CREATE TABLE/.test(t.t)) trongNgoac = true;
    if (/^\)/.test(t.t)) trongNgoac = false;
  });
  daDoc.add(svg); LOAI_HINH.set(svg, "khung mã");
  return T.map((t) => t.t).join("\n");
};
// các câu của khung mã (mỗi câu kết thúc bằng “;” ở cuối dòng)
const tachCau = (ma) => ma.split(/(?<=;)\n/).map((s) => s.trim()).filter(Boolean);

/* ---------- bảng theo sách in năm 2026 (OnUp-Book lop-11/tin-hoc-11-khoa-hoc-may-tinh; page-N là trang in N − 2) ---------- */
// kiểu dữ liệu của SQL (Bảng 14.2, tr. 70)
const KIEU_SQL = { "CHAR(n)": "xâu kí tự độ dài cố định n, ít hơn n kí tự thì thêm kí tự trống bên phải", "VARCHAR(n)": "xâu kí tự độ dài thay đổi, không quá n kí tự",
  BOOLEAN: "lôgic Đúng (1) hay Sai (0)", INT: "số nguyên", REAL: "số thực dấu phẩy động", DATE: "ngày tháng 'YYYY-MM-DD'", TIME: "thời gian 'HH:MM:SS'" };
// ba thành phần của SQL (tr. 70–72): câu truy vấn của từng thành phần (Bảng 14.1, 14.3–14.5)
const THANH_PHAN_SQL = { DDL: ["CREATE DATABASE", "CREATE TABLE", "ALTER TABLE", "PRIMARY KEY", "FOREIGN KEY"], DML: ["SELECT", "INSERT", "DELETE", "UPDATE"], DCL: ["GRANT", "REVOKE"] };
const motLuaChon = (q, ok) => { const c = q.o.filter(ok); assert.equal(c.length, 1, "đúng một lựa chọn đáp ứng yêu cầu, có " + c.length + ": " + c.join(" | ")); return c[0]; };
const giongNhau = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const khongTrung = (b, cot) => { const j = cot.map((c) => b.cot.indexOf(c)); assert.ok(j.every((x) => x >= 0), "bảng có các cột " + cot); return new Set(b.dong.map((d) => j.map((x) => d[x]).join("|"))).size === b.dong.length; };

/* ---------- Công nghệ: bộ đọc hình, bảng theo sách (OnUp-Book lop-11/cong-nghe-11-cong-nghe-co-khi; page-N là trang in N − 2) ---------- */
// cấu tạo chung của ô tô và chức năng từng bộ phận (Bài 21, tr. 112–113)
const CAU_TAO_O_TO = { "Động cơ": "tạo ra nguồn mô men chủ động giúp ô tô chuyển động",
  "Hệ thống truyền lực": "truyền và biến đổi mô men chủ động đến các bánh xe chủ động", "Bánh xe": "cùng hệ thống treo đỡ trọng lượng của xe, tiếp nhận lực từ mặt đường",
  "Hệ thống treo": "cùng bánh xe đỡ trọng lượng của xe, giúp ô tô chuyển động êm dịu", "Hệ thống lái": "điều khiển hướng chuyển động của ô tô",
  "Hệ thống phanh": "giảm tốc độ chuyển động của xe hoặc dừng xe lâu dài", "Khung vỏ": "giá đỡ chính để lắp đặt các bộ phận, tạo các khoang chức năng" };
// các bộ phận chính của hệ thống truyền lực theo thứ tự truyền mô men từ động cơ tới bánh xe chủ động (Bài 21 Hình 21.4, Bài 22 tr. 115)
const TRUYEN_LUC = ["li hợp", "hộp số", "trục các đăng", "truyền lực chính và bộ vi sai", "bán trục"];
// nhiệm vụ của li hợp, hộp số, truyền lực chính, bộ vi sai (Bài 22, tr. 116–119); li hợp: đạp bàn đạp thì mở (ngắt), nhả bàn đạp thì đóng (nối)
const NHIEM_VU_TL = { "Li hợp": "nối, ngắt dòng mô men từ động cơ tới hộp số", "Hộp số": "thay đổi mô men, tốc độ; đổi chiều quay để lùi xe; ngắt dòng mô men lâu dài",
  "Truyền lực chính": "biến đổi độ lớn, đổi phương quay của mô men", "Bộ vi sai": "phân chia mô men tới các bánh xe chủ động, cho các bánh quay với vận tốc khác nhau" };
const LI_HOP = { "đạp bàn đạp": "ngắt", "nhả bàn đạp": "nối" };
// bộ phận đàn hồi của hệ thống treo theo loại xe (Bài 23, tr. 123); ba bộ phận của hệ thống treo
const DAN_HOI = { "ô tô con": "Lò xo xoắn", "ô tô tải": "Nhíp lá", "ô tô khách": "Bóng khí nén" };
const TREO = { "Bộ phận đàn hồi": "nối đàn hồi bánh xe với thân xe", "Bộ phận giảm chấn": "tạo lực cản, dập tắt nhanh dao động của bánh xe và thân xe",
  "Bộ phận liên kết": "các thanh đòn và khớp nối, truyền phản lực của mặt đường theo phương dọc, phương ngang lên thân xe" };
// cấu tạo bánh xe (Bài 23, tr. 121–122)
const BANH_XE = { "Vành": "liền đĩa, giữ lốp", "Lốp": "cao su nhiều lớp: lớp sợi mành, tanh lốp, lớp hoa lốp", "Van khí": "bơm khí nén vào không gian giữa lốp và vành" };
// hai loại hệ thống treo (Bài 23, tr. 123, Hình 23.5)
const LOAI_TREO = { "độc lập": "mỗi bánh xe treo riêng vào thân xe, thường gặp trên ô tô con", "phụ thuộc": "hai bánh cùng gắn trên một dầm cầu, thường gặp trên ô tô tải" };
// hệ thống lái: các bộ phận và vai trò (Bài 24, tr. 125–126)
const LAI = { "Cơ cấu lái": "tạo ra tỉ số truyền chính của hệ thống lái", "Dẫn động lái": "vành lái, các trục nối bằng khớp các đăng, các thanh đòn",
  "Trợ lực lái": "giảm nhẹ lực người lái tác dụng lên vành lái" };
// hệ thống phanh (Bài 25, tr. 130–134): loại hệ thống phanh chính và loại xe thường dùng, cơ cấu phanh thông dụng, thứ tự các bộ phận khi đạp
// phanh ở phanh thuỷ lực (Hình 21.6, 25.2, 25.3) và phanh khí nén (Hình 25.4, mục 2 Nguyên lí hoạt động)
const PHANH_LOAI = { "Phanh thuỷ lực": "ô tô con", "Phanh khí nén": "ô tô tải lớn", "Phanh thuỷ lực – khí nén kết hợp": "ô tô tải lớn" };
const CO_CAU_PHANH = ["phanh đĩa", "phanh tang trống"];
const PHANH_THUY_LUC = ["Bàn đạp phanh", "Xi lanh chính", "Đường ống thuỷ lực", "Xi lanh công tác", "Má phanh"];
const PHANH_KHI_NEN = ["Máy nén khí", "Bình chứa khí nén", "Van phân phối", "Bầu phanh", "Cơ cấu phanh"];
// các bộ phận, chi tiết ghi trên sơ đồ của sách: phanh thuỷ lực dùng cơ cấu phanh đĩa (Hình 25.3), phanh khí nén (Hình 25.4)
const CT_THUY_LUC = ["Bàn đạp phanh", "Xi lanh chính", "Pít tông sơ cấp", "Pít tông thứ cấp", "Đường ống thuỷ lực", "Xi lanh công tác", "Pít tông xi lanh công tác", "Má phanh", "Đĩa phanh"];
const CT_KHI_NEN = ["Máy nén khí", "Đường ống dẫn khí nén", "Bình chứa khí nén", "Van phân phối", "Bàn đạp phanh", "Cơ cấu phanh", "Bầu phanh", "Cam ép", "Guốc phanh", "Má phanh",
  "Trống phanh", "Chốt quay"];
// công thức của sách (Bài 18, tr. 87–88): thể tích công tác một xi lanh, dung tích (thể tích công tác) của động cơ có i xi lanh; tỉ số truyền của
// một cặp bánh răng i = n₁ : n₂ = Z₂ : Z₁ (Bài 22: tay số thấp có tỉ số truyền lớn)
const VS = (pi, D, S) => pi * D * D / 4 * S, VH = (vs, i) => vs * i, TI_SO = (z1, z2) => z2 / z1;
const muiTenCua = (svg) => { // mũi tên: đoạn thẳng + tam giác đặc có đỉnh cách đầu đoạn 8; trả về [[gốc], [ngọn]]
  const tg = tags(svg, "polygon").map(diem);
  return tags(svg, "line").flatMap((l) => { const [a, b] = dau(l), t = tg.find((p) => p.length === 3 && Math.hypot(p[0][0] - b[0], p[0][1] - b[1]) <= 8.01 && Math.hypot(p[0][0] - b[0], p[0][1] - b[1]) >= 7.99);
    return t ? [[a, t[0]]] : []; });
};
/* Sơ đồ khối xếp dọc: các khối là hình chữ nhật cùng x, cùng bề rộng, viền ink 1,5; mỗi khối một dòng chữ căn giữa nằm trong khối; mũi tên đi từ
   giữa cạnh dưới khối trên tới giữa cạnh trên khối dưới. docSoDoDoc(svg) → chữ các khối từ trên xuống. */
const docSoDoDoc = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "sơ đồ khối");
  const K = tags(svg, "rect").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height"), r })).sort((a, b) => a.y - b.y), TX = texts(svg);
  assert.ok(K.length >= 3 && K.every((k) => k.x === K[0].x && k.w === K[0].w && k.h === K[0].h && k.r.stroke === "ink" && k.r["stroke-width"] === "1.5"), "sơ đồ khối: các khối cùng cỡ, thẳng hàng");
  kiemChu(svg, TX);
  const chuKhoi = K.map((k) => { const t = TX.filter((t) => { const h = hop(t); return t["text-anchor"] === "middle" && close(+t.x, k.x + k.w / 2) && h[0] >= k.x + 4 && h[1] <= k.x + k.w - 4 && h[2] >= k.y && h[3] <= k.y + k.h; });
    assert.equal(t.length, 1, "sơ đồ khối: mỗi khối đúng một dòng chữ ở giữa"); return t[0].t; });
  assert.equal(TX.length, K.length, "sơ đồ khối: không có chữ ngoài khối");
  const mt = muiTenCua(svg);
  assert.equal(mt.length, K.length - 1, "sơ đồ khối: mỗi cặp khối liền nhau một mũi tên");
  K.slice(1).forEach((k, i) => { const tren = K[i], cx = tren.x + tren.w / 2;
    assert.ok(k.y > tren.y + tren.h && mt.some(([a, b]) => close(a[0], cx) && close(a[1], tren.y + tren.h) && close(b[0], cx) && close(b[1], k.y)), "sơ đồ khối: mũi tên từ khối “" + chuKhoi[i] + "” xuống khối “" + chuKhoi[i + 1] + "”"); });
  return chuKhoi;
};
// dãy khối của sơ đồ so với dãy bộ phận theo sách: khối thứ k là bộ phận thứ k (hay mở đầu bằng tên đó, khối cuối có thể ghi thêm việc bộ phận
// làm); ô “(?)” là bộ phận cần tìm. Trả về tên bộ phận ở ô “(?)”.
const oHoi = (khoi, day) => {
  assert.equal(khoi.length, day.length, "sơ đồ có đủ các bộ phận theo sách: " + khoi.join(" → "));
  const i = khoi.indexOf("(?)"); assert.ok(i >= 0 && khoi.lastIndexOf("(?)") === i, "sơ đồ có đúng một ô (?)");
  khoi.forEach((k, j) => j !== i && assert.ok(k === day[j] || k.startsWith(day[j] + " "), "khối thứ " + (j + 1) + " là “" + day[j] + "” theo sách, sơ đồ ghi “" + k + "”"));
  return day[i];
};

/* ---------- các câu cần tính ----------
   Mỗi mục: id (ti1, ti2, tir, cn1, cn2, cnr: môn, đề hay câu riêng), has (đoạn chữ của đề bài), right (tính lại đáp án) hay essay (kiểm tra thang
   chấm). */
// dữ liệu mẫu cho các câu mà lựa chọn là câu truy vấn hay câu truy vấn đặt trong khung mã (không có bảng trong hình)
const GIO_HANG = [{ ten: "giohang", cot: ["MaKH", "MaSP", "SoLuong"], dong: [["K1", "S3", 2], ["K1", "S5", 1], ["K2", "S3", 4]] }];
const THU_VIEN = [{ ten: "hocsinh", cot: ["MaHS", "HoTen"], dong: [["H1", "Lê An"], ["H2", "Trần Bình"], ["H3", "Phạm Cúc"]] },
  { ten: "sach", cot: ["MaSach", "TenSach"], dong: [["S1", "Dế Mèn phiêu lưu kí"], ["S2", "Tắt đèn"], ["S3", "Đất rừng phương Nam"]] },
  { ten: "muon", cot: ["MaMuon", "MaHS", "MaSach"], dong: [["M1", "H1", "S2"], ["M2", "H3", "S2"], ["M3", "H1", "S1"]] }];
const MON_AN = [{ ten: "mon", cot: ["MaMon", "TenMon", "Gia"], dong: [["M1", "Phở bò", 45], ["M2", "Bún chả", 40], ["M3", "Cơm tấm", 35]] }];
const DO_UONG = [{ ten: "douong", cot: ["MaDU", "TenDU", "Gia"], dong: [["U1", "Trà đá", 5], ["U2", "Nước cam", 20]] }];
const THANH_VIEN = [{ ten: "thanhvien", cot: ["MaTV", "HoTen", "Lop"], dong: [["T1", "Vũ Hà", "11A2"], ["T2", "Đỗ Minh", "11A1"], ["T3", "Lê Anh", "11A2"], ["T4", "Ngô Bảo", "11A2"]] }];
const BAO_DUONG = [{ ten: "baoduong", cot: ["MaPhieu", "BienSo", "Ngay"], dong: [["P1", "30A-123.45", "2027-04-20"], ["P2", "29B-678.90", "2027-05-01"], ["P3", "51C-246.80", "2027-03-15"], ["P4", "43D-135.79", "2027-05-12"]] }];
const HOMESTAY = [{ ten: "khach", cot: ["MaKhach", "HoTen"], dong: [["K1", "Trần Bình"], ["K2", "Lê An"], ["K3", "Phạm Cúc"]] },
  { ten: "luutru", cot: ["MaLT", "MaKhach", "SoDem"], dong: [["L1", "K1", 3], ["L2", "K2", 1], ["L3", "K3", 4], ["L4", "K2", 5], ["L5", "K1", 2]] }];
const CHECKS = [
  // Tin học, Đề 1
  { id: "ti1", has: "cửa hàng trực tuyến lưu 6 000 đơn hàng", right: (q) => { const [d, k] = so(q.q, "lưu # đơn hàng của # khách"), [c] = so(q.q, "địa chỉ dài # kí tự");
    coX(q, vn(d * c) + " kí tự", vn(k * c) + " kí tự"); return (d - k) * c; } },
  { id: "ti1", has: "trung tâm năng khiếu", right: (q) => { const l = docLuocDo(q.svg), fk = l.noi.filter((n) => n[0] === "dangki");
    assert.equal(fk.length, 2, "bảng dangki có hai khoá ngoài"); const theo = (c) => { const n = fk.filter((x) => l.bang[x[2]].cot.includes(c)); assert.equal(n.length, 1, "đúng một bảng có " + c); return n[0]; };
    return [theo("HoTen"), theo("TenLop")].map((n) => n[1] + " với bảng " + n[2]).join(", "); } },
  { id: "ti1", has: "lớp 32 học sinh", right: (q) => { const [hs] = so(q.q, "một lớp # học sinh"), [k] = so(q.q, "tham gia đúng # trong"); coX(q, vn(hs) + " × " + vn(k)); return hs * k; } },
  { id: "ti1", has: "có tên giaichay", right: (q) => { const [, t] = /có tên (\w+)\?/.exec(q.q); assert.ok(THANH_PHAN_SQL.DDL.includes("CREATE DATABASE")); return "CREATE DATABASE " + t + ";"; } },
  { id: "ti2", has: "Sau khi chạy câu truy vấn “DELETE FROM giohang;”", right: (q) => { const [cau] = cacCau(q.q), r = ketQua(GIO_HANG, cau, "giohang");
    assert.equal(r.xem.length, 0, "không có WHERE thì xoá mọi dòng");
    assert.equal(ketQua(GIO_HANG, [cau, "INSERT INTO giohang VALUES ('K3', 'S1', 1);"], "giohang").xem.length, 1, "bảng vẫn còn, thêm dòng được");
    return motLuaChon(q, (o) => /^Xoá hết các dòng, bảng giohang vẫn còn$/.test(o)); } },
  { id: "ti1", has: "ba bảng của thư viện trường", right: (q) => { const cau = docKhungSql(q.svg), r = ketQua(THU_VIEN, cau), [hs, sach, muon] = THU_VIEN;
    const can = muon.dong.map((m) => [hs.dong.find((h) => h[0] === m[1])[1], sach.dong.find((s) => s[0] === m[2])[1]]);
    assert.deepEqual(r.cot, ["HoTen", "TenSach"], "kết quả gồm họ tên và tên sách");
    assert.deepEqual(r.dong.map((d) => d.join("|")).sort(), can.map((d) => d.join("|")).sort(), "mỗi dòng kết quả là một lần mượn");
    assert.ok(hs.dong.some((h) => !muon.dong.some((m) => m[1] === h[0])) && sach.dong.some((s) => !muon.dong.some((m) => m[2] === s[0])), "dữ liệu mẫu có học sinh chưa mượn, sách chưa ai mượn");
    return motLuaChon(q, (o) => /^Họ tên người mượn và tên cuốn sách/.test(o)); } },
  { id: "ti1", has: "Bảng gianhang trong hình", right: (q) => { const bs = docBangDL(q.svg), cs = cacCau(q.q), r = ketQua(bs, cs);
    coX(q, r.dong.length + " dòng"); return r.dong.length; } },
  { id: "ti1", has: "cửa hàng đồ chơi", right: (q) => { const bs = docBangDL(q.svg), cs = cacCau(q.q), [, ma] = /SET MaDC = '(\w+)'/.exec(cs[0]);
    assert.ok(bangTen(bs, "dochoi").dong.some((d) => d[0] === ma), "mã mới của khoá ngoài có ở khoá chính của bảng dochoi");
    return ketQua(bs, cs).dong.length; } },
  { id: "ti1", has: "Bảng kho trong hình", right: (q) => { const bs = docBangDL(q.svg), cs = cacCau(q.q), r = ketQua(bs, cs, "kho"), sau1 = ketQua(bs, cs[0], "kho").xem;
    const [, ma] = /WHERE MaHang = '(\w+)'/.exec(cs[0]), [n] = so(q.o[0], "có # dòng"), [sl] = so(q.o[1], "số lượng #"), [m10] = so(q.o[2], "đúng # chiếc"), [tong] = so(q.o[3], "là #");
    const coMuoi = sau1.filter((d) => d[2] === m10).map((d) => d[0]); assert.ok(coMuoi.length, "sau câu UPDATE có mặt hàng đúng " + m10 + " chiếc");
    return yTheo(q, ["bảng kho có", "Mặt hàng " + ma, "đúng " + m10 + " chiếc", "Tổng số lượng"], [
      r.xem.length === n, r.xem.some((d) => d[0] === ma && d[2] === sl), coMuoi.every((x) => !r.xem.some((d) => d[0] === x)), sum(r.xem.map((d) => d[2])) === tong]); } },
  // Tin học, Đề 2
  { id: "ti2", has: "Bảng lichtruc trong hình", right: (q) => { const [b] = docBangDL(q.svg);
    const loi = chaySql([], ["CREATE TABLE lt (" + b.cot.join(", ") + ", PRIMARY KEY (Thu, Ca, Phong))"].concat(b.dong.concat([b.dong[0]]).map((d) => "INSERT INTO lt VALUES (" + d.map(sqlChu).join(", ") + ")"))).loi;
    return yTheo(q, ["Trường GiaoVien", "Nhóm hai trường Thu, Ca", "Nhóm ba trường Thu, Ca, Phong", "Chọn nhóm Thu, Ca, Phong làm khoá chính"], [
      khongTrung(b, ["GiaoVien"]), khongTrung(b, ["Thu", "Ca"]), khongTrung(b, ["Thu", "Ca", "Phong"]), /UNIQUE/.test(loi || "")]); } },
  { id: "ti2", has: "giải bóng rổ học sinh", right: (q) => { const bs = docBangDL(q.svg), [, doi] = /đội (\S+) ghi từ/.exec(q.q), [d] = so(q.q, "ghi từ # điểm");
    return ketQua(bs, `SELECT diem.MaTran FROM diem INNER JOIN cauthu ON diem.MaCT = cauthu.MaCT INNER JOIN doi ON cauthu.MaDoi = doi.MaDoi WHERE doi.TenDoi = '${doi}' AND diem.Diem >= ${d};`).dong.length; } },
  { id: "ti2", has: "Bảng mon(MaMon, TenMon, Gia)", right: (q) => { const can = MON_AN[0].dong.map((d) => [d[1], d[2]]);
    return motLuaChon(q, (o) => { const r = chaySql(MON_AN, o); return !r.loi && giongNhau(r.dong, can); }); } },
  { id: "ti2", has: "Bảng douong(MaDU, TenDU, Gia)", right: (q) => { const [, ma] = /có mã (\w+) thêm/.exec(q.q), [them] = so(q.q, "thêm # (nghìn đồng)");
    const can = DO_UONG[0].dong.map((d) => (d[0] === ma ? [d[0], d[1], d[2] + them] : d));
    assert.ok(DO_UONG[0].dong.some((d) => d[0] === ma) && DO_UONG[0].dong.length >= 2, "dữ liệu mẫu có mã " + ma + " và dòng khác");
    return motLuaChon(q, (o) => { const r = chaySql(DO_UONG, o, "douong"); return !r.loi && giongNhau(r.xem, can); }); } },
  { id: "ti1", has: "câu lạc bộ nhảy", right: (q) => { const [cau] = cacCau(q.q), sua = cau.replace(/ (ORDER BY \w+) (WHERE [^;]+);$/, " $2 $1;");
    assert.ok(chaySql(THANH_VIEN, cau).loi, "câu của đề phải báo lỗi"); assert.notEqual(sua, cau);
    const r = ketQua(THANH_VIEN, sua), can = THANH_VIEN[0].dong.filter((d) => d[2] === "11A2").map((d) => [d[1]]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    assert.deepEqual(r.dong, can, "đặt WHERE trước ORDER BY thì chạy đúng");
    return motLuaChon(q, (o) => o === "WHERE phải viết trước ORDER BY"); } },
  { id: "ti2", has: "công ti du lịch chạy để tạo bảng tour", right: (q) => { const [tao, them] = tachCau(docKhungSql(q.svg)), t = taoBang(tao), tr = Object.fromEntries(t.truong.map((x) => [x[0], x]));
    const [ngay] = so(q.o[1], "số ngày #"), [extra] = cacCau(q.o[3]), [, ma] = /VALUES \('(\w+)'/.exec(extra), [, thuTu] = /thứ tự các trường ([\w, ]+)\./.exec(q.o[0]);
    assert.ok(tr.MaTour[2] > 0, "MaTour là khoá chính"); assert.equal(KIEU_SQL[tr.SoNgay[1]], "số nguyên", "SoNgay kiểu số nguyên");
    // ý a: thứ tự trường ghi ở ý a là thứ tự khai báo trong CREATE TABLE, mỗi bộ giá trị của câu INSERT có mã (xâu), tên (xâu), số ngày (số nguyên)
    const bo = [...them.matchAll(/\('([^']*)', '([^']*)', (\d+)\)/g)], dungThuTu = thuTu.split(", ").join() === t.truong.map((x) => x[0]).join() && bo.length === 2;
    const r = ketQua([], [tao, them, "SELECT * FROM tour;"]), loi = chaySql([], [tao, them, extra]).loi;
    assert.ok(r.dong.some((d) => d[0] === ma), "mã " + ma + " đã có trong bảng");
    return yTheo(q, ["theo đúng thứ tự các trường", "SoNgay lưu được số ngày", "bảng tour có hai dòng", "trùng khoá chính"], [
      dungThuTu, Number.isInteger(ngay), r.dong.length === 2, /UNIQUE/.test(loi || "")]); } },
  { id: "ti2", has: "Bảng thamquan trong hình", right: (q) => { const bs = docBangDL(q.svg), cs = cacCau(q.q), r = ketQua(bs, cs, "thamquan");
    return r.xem.length; } },
  { id: "ti2", has: "Bảng baoduong(MaPhieu, BienSo, Ngay)", right: (q) => { const [, ngay] = /trước ngày (\d+)\/(\d+)\/(\d+)/.exec(q.q) && /trước ngày ([\d/]+)/.exec(q.q), [d, th, n] = ngay.split("/").map(Number);
    const moc = `${n}-${String(th).padStart(2, "0")}-${String(d).padStart(2, "0")}`, can = BAO_DUONG[0].dong.filter((x) => x[2] >= moc);
    assert.ok(can.length && can.length < BAO_DUONG[0].dong.length, "dữ liệu mẫu có ngày trước và sau mốc");
    return motLuaChon(q, (o) => { const r = chaySql(BAO_DUONG, o, "baoduong"); return !r.loi && giongNhau(r.xem, can); }); } },
  { id: "ti2", has: "Một homestay có bảng khach(MaKhach, HoTen)", right: (q) => { const [k, l] = HOMESTAY, [d] = so(q.q, "từ # đêm");
    const can = l.dong.filter((x) => x[2] >= d).map((x) => [k.dong.find((y) => y[0] === x[1])[1]]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    return motLuaChon(q, (o) => { const r = chaySql(HOMESTAY, o); return !r.loi && giongNhau(r.dong, can); }); } },
  { id: "ti2", has: "Thư viện của một trường dùng cơ sở dữ liệu", essay: (q) => { assert.ok(THANH_PHAN_SQL.DCL.every((c) => q.rubric.some((r) => r.c.includes(c))), "thang chấm có GRANT, REVOKE");
    coThang(q, "chỉ có quyền SELECT", "SELECT, INSERT, UPDATE, DELETE", "toàn quyền", "bộ lưu điện", "sao lưu định kì"); coX(q, "Bài gợi ý", "GRANT SELECT"); } },
  // Công nghệ, Đề 1
  { id: "cn1", has: "dung tích (thể tích công tác của động cơ)", right: (q) => { const [i] = so(q.q, "xăng # xi lanh"), [V] = so(q.q, "động cơ) # cm³"), [D] = so(q.q, "D = # mm"), [pi] = so(q.q, "Lấy π = #");
    const vs = V / i, S = vs / VS(pi, D / 10, 1); assert.ok(gan(VH(vs, i), V)); coX(q, vn(vs) + " (cm³)", vn(S, 2) + " (cm)"); return Math.round(S * 10); } },
  { id: "cn1", has: "giá đỡ chính để lắp các bộ phận khác", right: (q) => { q.o.forEach((o) => assert.ok(o in CAU_TAO_O_TO, "lựa chọn là bộ phận chính của ô tô: " + o));
    return motLuaChon(q, (o) => /giá đỡ chính/.test(CAU_TAO_O_TO[o])); } },
  { id: "cn1", has: "hai bánh xe chủ động quay được với tốc độ khác nhau", right: (q) => { q.o.forEach((o) => assert.ok(o in NHIEM_VU_TL, "lựa chọn là bộ phận của hệ thống truyền lực: " + o));
    return motLuaChon(q, (o) => /vận tốc khác nhau/.test(NHIEM_VU_TL[o])); } },
  { id: "cn1", has: "bộ truyền lực chính có nhiệm vụ gì", right: (q) => motLuaChon(q, (o) => o.toLowerCase() === NHIEM_VU_TL["Truyền lực chính"]) },
  { id: "cn1", has: "ghi số răng Z₁ của bánh răng chủ động", right: (q) => { const [b] = docBangDL(q.svg), j = (c) => b.cot.indexOf(c), [k] = so(q.q, "Ở tay số #"), [n1] = so(q.q, "sơ cấp quay # vòng/phút");
    const i = b.dong.map((d) => TI_SO(d[j("Z chủ động")], d[j("Z bị động")]));
    assert.deepEqual(b.dong.map((d) => d[j("Tay số")]), b.dong.map((_, r) => r + 1), "bảng ghi các tay số theo thứ tự");
    i.forEach((x, r) => r && assert.ok(x < i[r - 1], "tay số thấp có tỉ số truyền lớn hơn tay số cao (Bài 22)"));
    const ik = i[b.dong.findIndex((d) => d[j("Tay số")] === k)]; coX(q, "= " + vn(ik) + ","); return n1 / ik; } },
  { id: "cn1", has: "Trên ô tô con, bộ phận đàn hồi", right: (q) => { Object.values(DAN_HOI).filter((v) => v !== DAN_HOI["ô tô con"]).forEach((v) => assert.ok(q.o.includes(v), "lựa chọn có " + v));
    return DAN_HOI["ô tô con"]; } },
  { id: "cn1", has: "tạo ra tỉ số truyền chính", right: (q) => { assert.ok(/tỉ số truyền chính/.test(LAI["Cơ cấu lái"])); return motLuaChon(q, (o) => o in LAI && /tỉ số truyền chính/.test(LAI[o])); } },
  { id: "cn1", has: "Hệ thống phanh chính trên ô tô con", right: (q) => motLuaChon(q, (o) => PHANH_LOAI[o] === "ô tô con") },
  { id: "cn1", has: "đường đi của khí nén", right: (q) => { const k = docSoDoDoc(q.svg), r = oHoi(k, PHANH_KHI_NEN);
    // lựa chọn sai là chi tiết khác của chính hệ thống phanh khí nén, không ghi trên sơ đồ (chỉ biết tên hệ thống thì không loại được)
    assert.ok(q.o.every((o) => CT_KHI_NEN.includes(o)) && q.o.slice(1).every((o) => !k.some((x) => x === o || x.startsWith(o + " "))), "lựa chọn là chi tiết của phanh khí nén, lựa chọn sai không có trên sơ đồ"); return r; } },
  { id: "cn1", has: "thấy vật cản phía trước", right: (q) => { const [kmh, v] = so(q.q, "tốc độ # km/h (# m/s)"), [t] = so(q.q, "mất # giây"), [s] = so(q.q, "xe đi thêm # m");
    assert.ok(gan(kmh / 3.6, v), "đổi km/h ra m/s"); coX(q, vn(v * t) + " (m)"); return v * t + s; } },
  // Công nghệ, Đề 2
  { id: "cn2", has: "gồm các xi lanh giống nhau", right: (q) => { const [D] = so(q.q, "D = # mm"), [S] = so(q.q, "S = # mm"), [V] = so(q.q, "(dung tích) # cm³"), [pi] = so(q.q, "Lấy π = #");
    const vs = VS(pi, D / 10, S / 10), i = Math.round(V / vs); assert.ok(Math.abs(V / vs - i) < 0.01, "dung tích chia hết cho thể tích một xi lanh"); coX(q, vn(vs, 1) + " (cm³)"); return i; } },
  { id: "cn2", has: "sơ đồ hệ thống truyền lực của một ô tô tải nhẹ", right: (q) => { const k = docSoDoDoc(q.svg), day = ["Động cơ", ...TRUYEN_LUC.map(chu1), "Bánh xe chủ động"];
    assert.deepEqual(k, day, "sơ đồ đúng thứ tự các bộ phận theo sách"); const vt = (s) => k.findIndex((x) => x.toLowerCase().startsWith(s));
    const [, chuSo] = /chỉ phải đi qua (\S+) bộ phận/.exec(q.o[3]), soKhoi = ["hai", "ba", "bốn", "năm", "sáu"].indexOf(chuSo) + 2; // số khối nằm giữa động cơ và bánh xe chủ động trên sơ đồ
    assert.ok(soKhoi >= 2, "đọc được số bộ phận ở ý d");
    return yTheo(q, ["phải qua hộp số rồi mới tới trục các đăng", "Các bán trục đưa mô men từ bộ vi sai", "Truyền lực chính và bộ vi sai nằm giữa li hợp và hộp số", "chỉ phải đi qua"], [
      vt("hộp số") < vt("trục các đăng"), vt("bán trục") === vt("truyền lực chính") + 1 && vt("bánh xe chủ động") === vt("bán trục") + 1,
      vt("li hợp") < vt("truyền lực chính") && vt("truyền lực chính") < vt("hộp số"), k.length - 2 === soKhoi]); } },
  { id: "cn2", has: "tỉ số truyền của hộp số là 1,5", right: (q) => { const [i] = so(q.q, "tỉ số truyền của hộp số là #"), [z1] = so(q.q, "truyền lực chính có # răng"), [z2] = so(q.q, "bị động có # răng"), [n] = so(q.q, "Động cơ quay # vòng/phút");
    coX(q, "= " + vn(TI_SO(z1, z2)) + ".", vn(i * TI_SO(z1, z2))); return n / (i * TI_SO(z1, z2)); } },
  { id: "cn2", has: "theo phương dọc thân xe", right: (q) => motLuaChon(q, (o) => o in TREO && /phương dọc/.test(TREO[o])) },
  { id: "cn2", has: "Gần đây ô tô của chú Tâm", essay: (q) => { coThang(q, "hệ thống lái", "trợ lực lái", "góc đặt bánh xe", "áp suất lốp", "đảo lốp", "độ rơ lỏng"); coX(q, "Bài gợi ý", "góc đặt bánh xe"); } },
  { id: "cn2", has: "tấm kim loại tròn, phẳng quay cùng bánh xe", right: (q) => { // má phanh kẹp hai mặt một đĩa quay cùng bánh xe: cơ cấu phanh đĩa
    q.o.filter((o) => CO_CAU_PHANH.includes(o.toLowerCase())).length === 2 || assert.fail("lựa chọn có cả hai cơ cấu phanh thông dụng");
    return chu1(CO_CAU_PHANH.find((c) => /đĩa/.test(c))); } },
  { id: "cn2", has: "từ bàn đạp tới cơ cấu phanh đĩa", right: (q) => { const k = docSoDoDoc(q.svg), r = oHoi(k, PHANH_THUY_LUC);
    // lựa chọn sai là chi tiết khác của chính hệ thống phanh thuỷ lực, đứng ở chỗ khác (không phải bộ phận của phanh khí nén ở câu kia)
    assert.ok(q.o.every((o) => CT_THUY_LUC.includes(o)) && q.o.slice(1).every((o) => !k.some((x) => x === o || x.startsWith(o + " ")) && !CT_KHI_NEN.includes(o)), "lựa chọn là chi tiết của phanh thuỷ lực, lựa chọn sai không có trên sơ đồ"); return r; } },
  { id: "cn2", has: "tỉ lệ với bình phương tốc độ", right: (q) => { const [v1] = so(q.q, "Ở tốc độ # km/h"), [s1] = so(q.q, "phanh hết # m"), [v2] = so(q.q, "xe chạy # km/h");
    coX(q, vn((v2 / v1) ** 2)); return s1 * (v2 / v1) ** 2; } },
  // Công nghệ, câu riêng của đề ngẫu nhiên
  { id: "cnr", has: "khoảng trống giữa lốp và vành", right: (q) => { q.o.filter((o) => o in BANH_XE).length >= 2 || assert.fail("lựa chọn có bộ phận của bánh xe");
    return motLuaChon(q, (o) => /bơm khí nén/.test(BANH_XE[o] || "")); } },
  { id: "cnr", has: "sập xuống ổ gà", right: (q) => { // bánh này lên xuống không kéo theo bánh kia: mỗi bánh treo riêng
    coX(q, "treo riêng"); return motLuaChon(q, (o) => o === "Hệ thống treo " + Object.keys(LOAI_TREO).find((k) => /treo riêng/.test(LOAI_TREO[k]))); } },
];

/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set();
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, c.id[2] === "r" ? m.pool.id : m.DE[+c.id.slice(2) - 1], "câu nằm ở đề " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
      assert.ok(/^Bài gợi ý: /.test(q.x), "bài gợi ý mở đầu bằng “Bài gợi ý:”");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want);
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else {
        assert.strictEqual(q.o[0], String(want), "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(String(want)), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận, câu có câu truy vấn SQL nào cũng phải được tính lại, đọc lại ở trên
const coSql = (q) => /\b(SELECT|INSERT|UPDATE|DELETE|CREATE TABLE|ALTER TABLE|CREATE DATABASE)\b/.test([q.q].concat(q.o || []).join(" "));
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || (m === TIN && coSql(q)))
  .forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
{
  const loai = (m, kind) => m.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["bảng dữ liệu", "lược đồ", "khung mã"].forEach((k) => assert.ok(loai(TIN, k) >= 1, "Tin học: có hình " + k));
  ["sơ đồ khối", "bảng dữ liệu"].forEach((k) => assert.ok(loai(CN, k) >= 1, "Công nghệ: có hình " + k));
  // hình theo lời giao việc: sơ đồ hệ thống truyền lực, sơ đồ hệ thống phanh; câu liên kết nhiều bảng
  const soDo = CN.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === "sơ đồ khối").map((q) => docSoDoDoc(q.svg));
  assert.ok(soDo.some((k) => k.includes("Hộp số")) && soDo.some((k) => k.some((x) => /phanh/i.test(x))), "Công nghệ: có sơ đồ hệ thống truyền lực và sơ đồ hệ thống phanh");
  assert.ok(TIN.kho.filter((q) => /INNER JOIN|liên kết/.test(q.q + " " + chuHinh(q.svg) + " " + (q.o || []).join(" "))).length >= 4, "Tin học: có các câu liên kết nhiều bảng");
  MON.forEach((m) => m.DE.forEach((id) => assert.ok(m.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình")));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, trừ mã SQL (câu truy vấn trong “…”, lựa chọn là câu truy vấn, giá trị trong '…'),
    // giờ viết 08:30 và năm
    if (m === TIN && /^(SELECT|INSERT|UPDATE|DELETE|ALTER|CREATE)\b/.test(s)) return;
    const ngoaiMa = s.replace(/“[^”]*”|'[^']*'|\b\d{1,2}:\d{2}\b/g, " ");
    assert.ok(!/(?<![,\d])\d{5,}/.test(ngoaiMa) && !/(?<![,\d])\d{4}(?![\d ])/.test(ngoaiMa.replace(/\b20\d{2}\b/g, "")) && !/\d\.\d/.test(ngoaiMa), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, toạ, thoả, khoá, thuỷ, hoà, tuỳ, huỷ, khoẻ, luỹ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|tọa|thỏa|khóa|họa|hủy|tùy|khỏe|lũy|hủy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “63 tỉnh”
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 9, at + ": đơn vị ngắn");
}));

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
  // câu riêng của đề ngẫu nhiên chỉ ở chủ đề mới, đúng ô có trong ma trận
  m.kho.filter((q) => q.src === m.pool.id).forEach((q) => assert.ok(m.BAI.some((b) => b[0] === q.topic && !b[2]) && M[q.topic][q.lv - 1] >= 1, "câu riêng ở ô của chủ đề mới: " + ten.get(q)));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn (X86): phạm vi, phần riêng, trường học sách khác; không ghi số câu từng mức, chữ dặn người làm đề, “Có lời giải từng câu.”, câu về đề
    // chung của Sở; một đến ba câu, cùng một lời dặn cho hai đề
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu|Chủ đề ghi theo|ma trận|cấu trúc đề|Câu tự luận: tự chấm/.test(note), id + ": lời dặn theo X86");
    assert.ok(note.endsWith(m.CUOI) && note.split(/(?<=\.) /).length <= 3, id + ": lời dặn một đến ba câu, kết thúc bằng “" + m.CUOI + "”");
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng một lời dặn");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ”, tên rút gọn (RUT_GON) mà mọi chữ có trong tên
  // các bài, hay tên chương mà các bài của chủ đề thuộc về
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    const chuan = (s) => String(s).replace(/\s+[-–—]\s+/g, " – ").toLowerCase();
    m.BAI.forEach(([t, b, , chuong]) => {
      if (chuong) { assert.equal(chuan(t), chuan(chuong), m.ma + ": chủ đề “" + t + "” là tên chương"); const i = md.indexOf("**Chương"), j = md.indexOf(chuong + "**");
        assert.ok(i >= 0 && j >= 0, m.ma + ": “" + chuong + "” có trong mục lục"); b.forEach((k) => { const v = md.indexOf("Bài " + k + ". "); assert.ok(v > j && !/\*\*Chương/.test(md.slice(j, v)), m.ma + ": Bài " + k + " thuộc " + chuong); }); }
      else assert.equal(chuan(m.RUT_GON[t] || t), chuan(b.map((k) => ml[k]).join(". ")), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn đáp án là số");
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận có lời dặn “Bạn hãy…”: " + ten.get(q)));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D](?![\p{L}])/u.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q) + " " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|sau|từ|đến|năm)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${ten.get(q)} ${q.q.slice(0, 60)}`); });
    const dau_ = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau_.slice(1).every((d) => d === dau_[1]) && dau_[0] !== dau_[1] && dau_[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau_[1] + "”: " + ten.get(q));
  });
  // đáp án đúng là lựa chọn dài nhất, ngắn nhất: mỗi loại không quá một phần ba, cả hai không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề
  m.le = m.DE.map((id) => {
    const md = mc.filter((q) => q.src === id && new Set(q.o.map((o) => o.length)).size > 1), dai = md.filter((q) => q.o.slice(1).every((o) => q.o[0].length > o.length)), ngan = md.filter((q) => q.o.slice(1).every((o) => q.o[0].length < o.length));
    assert.ok(dai.length * 3 <= md.length && ngan.length * 3 <= md.length && (dai.length + ngan.length) * 6 >= md.length, `${id}: đáp án đúng dài nhất ở ${dai.length}, ngắn nhất ở ${ngan.length} trong ${md.length} câu nhiều lựa chọn`);
    return dai.length + "+" + ngan.length + "/" + md.length; }).join(", ");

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
  // đề bài không trùng câu nào khác trong file (so sau khi bỏ dấu câu, khoảng trắng)
  const goc_ = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const caFile = file.map((q) => goc_(q.q));
  m.kho.forEach((q) => assert.equal(caFile.filter((k) => k === goc_(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/tin-congnghe11-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 10-tin.js,
   12-tin.js (đề thi thử tốt nghiệp có câu lớp 11 về cơ sở dữ liệu, SQL, quản trị cơ sở dữ liệu), 10-congnghe.js, 12-congnghe.js (đề thi thử có câu
   lớp 11 về cơ khí động lực, động cơ đốt trong, ô tô) và hai đề cố định của kho giữa kì II cùng môn, và số cặp chung từ một nửa số cặp của câu ít
   cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "trong hình", "sau đây", "dưới đây", "bao nhiêu", "câu truy vấn", "cơ sở dữ liệu", "hệ quản trị", "khoá chính", "khoá ngoài",
    "động cơ đốt trong", "pít tông", "xi lanh", "trục khuỷu", "thanh truyền", "cơ khí động lực", "an toàn lao động", "thể tích công tác", "hệ thống truyền lực", "hệ thống phanh",
    "hệ thống lái", "hệ thống treo", "bánh xe", "li hợp", "hộp số", "tỉ số truyền", "vòng/phút"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["10-tin.js", "12-tin.js", "10-congnghe.js", "12-congnghe.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:tin|congnghe)11-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  assert.equal(ca.filter((x) => /11-gk2-de/.test(x.id)).length, sum(MON.map((m) => m.cu.length)), "so với mọi câu của hai đề cố định giữa kì II");
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["cơ sở dữ", "sở dữ liệu", "hệ cơ sở", "hệ quản trị", "quản trị cơ", "trị cơ sở", "dữ liệu của", "của tài khoản", "trên máy tính",
  "một cửa hàng", "của một cửa", "động cơ đốt", "cơ đốt trong", "của động cơ", "trục khuỷu", "pít tông", "cơ khí động", "khí động lực", "sản xuất cơ", "xuất cơ khí",
  "hệ thống truyền", "thống truyền lực", "hệ thống phanh", "hệ thống lái", "hệ thống treo", "bánh xe chủ", "xe chủ động", "của hệ thống", "của li hợp"]);
// đã xem (Phiên N11-ck2-tin-congnghe): chữ chung, câu kia không nói tới điều câu này hỏi. “cho cơ sở”: cách nói “chính sách bảo mật cho cơ sở dữ
// liệu học bạ” (ti1#23), “… cho cơ sở dữ liệu” ở câu giữa kì II, không nói công việc nào của nhà quản trị là bảo đảm tài nguyên; “bộ điều khiển”:
// bộ điều khiển phun của hệ thống phun xăng và bộ điều khiển điện tử của hộp số tự động là hai bộ phận khác nhau ở hai câu khác chủ đề; “bộ vi
// sai”: tên một khối của sơ đồ truyền lực (cn2#10), không nói bộ phận nào cho hai bánh quay khác tốc độ, cả bốn lựa chọn của cn1#9 đều có trên sơ
// đồ.
const DA_XEM = ["ti1#23 → ti1#21: cho cơ sở",
  // tên thuộc tính “tính bảo mật và an toàn”: gk2-ti2#7 nói về chặn xem trái phép, ti2#2 về lấy lại dữ liệu khi có sự cố; câu này không nói ý của câu kia
  "gk2-ti2#7 → ti2#2: tính bảo mật", "gk2-ti2#7 → ti2#2: bảo mật và", "gk2-ti2#7 → ti2#2: mật và an", "gk2-ti2#7 → ti2#2: và an toàn",
  "ti2#2 → gk2-ti2#7: tính bảo mật", "ti2#2 → gk2-ti2#7: bảo mật và", "ti2#2 → gk2-ti2#7: mật và an", "ti2#2 → gk2-ti2#7: và an toàn",
  "cn2#8 → cn1#7: bộ điều khiển", "cn2#10 → cn1#9: bộ vi sai",
  // tên một khối của sơ đồ xe tải dẫn động bánh sau; sơ đồ không nói xe dẫn động cầu trước có hay không có trục các đăng (cn1#13, lượt rà RS11)
  "cn2#10 → cn1#13: trục các đăng",
  "cn1#7 → cn2#8: bộ điều khiển",
  // tên cơ cấu phanh đĩa ở đề bài hai câu kia; cn2#20 hỏi nhận ra cơ cấu qua hình dạng (lượt rà RS11)
  "cn1#22 → cn2#20: phanh đĩa", "cn2#22 → cn2#20: phanh đĩa",
  // bugi nêu theo việc bật tia lửa, không nói chỗ lắp trên nắp máy (gk2-cn2#13)
  "cn1#3 → gk2-cn2#13: bugi", "cn1#4 → gk2-cn2#13: bugi"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Kết nối tri thức", "Khoa học máy tính", "Tin học ứng dụng", "Công nghệ cơ khí", "Công nghệ chăn nuôi", "Hệ thống thông tin", "Công nghệ phần mềm",
  "Sao Mai", "Hải Âu", "Phượng Đỏ", "Bạch Đằng", "Tài chính ngân hàng", "Hạ Long", "Sa Pa", "Kim Đồng", "Lê Lợi", "Lê Quý Đôn", "Chu Văn An", "Nguyễn Du",
  "Lý Tự Trọng", "Phan Bội Châu", "Trần Hưng Đạo"];
// cụm từ chung của môn: tên sách, tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_TIN, ...CU_CN, ...MOI_CN, "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu",
  "Bảo mật và an toàn hệ cơ sở dữ liệu", "Công việc quản trị cơ sở dữ liệu", "Thực hành tạo và khai thác cơ sở dữ liệu", "Kĩ thuật lập trình", "Giới thiệu các hệ cơ sở dữ liệu",
  "Phần mềm chỉnh sửa ảnh và làm video", "phần chung của hai định hướng", "xem đề cương của trường", "mỗi ý sau đúng hay sai", "Một số câu cần máy tính cầm tay",
  "hệ quản trị cơ sở dữ liệu", "nhà quản trị cơ sở dữ liệu", "quản trị cơ sở dữ liệu", "hệ cơ sở dữ liệu", "cơ sở dữ liệu quan hệ", "cơ sở dữ liệu", "khoá chính", "khoá ngoài",
  "câu truy vấn", "ngôn ngữ truy vấn có cấu trúc", "giao diện lập trình ứng dụng", "ứng dụng toàn cục", "ứng dụng cục bộ", "phần mềm ứng dụng",
  "tính cấu trúc", "tính không dư thừa", "tính độc lập", "tính toàn vẹn", "tính nhất quán", "tính bảo mật và an toàn",
  "Đại cương về động cơ đốt trong", "Nguyên lí làm việc của động cơ đốt trong", "Các cơ cấu trong động cơ đốt trong", "Các hệ thống trong động cơ đốt trong",
  "Khái quát về cơ khí động lực", "Ngành nghề trong lĩnh vực cơ khí động lực", "Khái quát chung về ô tô", "Bánh xe và hệ thống treo",
  "động cơ đốt trong", "hệ thống cơ khí động lực", "nguồn động lực", "hệ thống truyền lực", "máy công tác", "điểm chết trên", "điểm chết dưới",
  "thể tích công tác", "thể tích buồng cháy", "thể tích toàn phần", "tỉ số nén", "trục khuỷu", "pít tông", "xi lanh", "thanh truyền", "xu páp", "xéc măng",
  "an toàn lao động", "tai nạn lao động", "bệnh nghề nghiệp", "bảo vệ môi trường", "sản xuất cơ khí",
  "mô men chủ động", "bánh xe chủ động", "bánh xe dẫn hướng", "li hợp", "hộp số", "trục các đăng", "truyền lực chính và bộ vi sai", "truyền lực chính", "bộ vi sai",
  "bán trục", "trục sơ cấp", "trục thứ cấp", "trục trung gian", "tỉ số truyền", "đĩa ma sát", "đĩa ép", "bánh đà", "hệ thống treo", "bộ phận đàn hồi", "bộ phận giảm chấn",
  "bộ phận liên kết", "lò xo xoắn", "nhíp lá", "bóng khí nén", "hệ thống lái", "cơ cấu lái", "dẫn động lái", "trợ lực lái", "vành lái", "khớp các đăng",
  "góc đặt bánh xe", "độ rơ lỏng", "hệ thống phanh", "cơ cấu phanh", "phanh thuỷ lực", "phanh khí nén", "phanh đĩa", "phanh tang trống", "phanh đỗ", "bàn đạp phanh",
  "xi lanh chính", "xi lanh công tác", "đường ống thuỷ lực", "máy nén khí", "bình chứa khí nén", "van phân phối", "bầu phanh", "cam ép", "guốc phanh", "trống phanh",
  "má phanh", "mô men phanh", "an toàn giao thông", "cơ sở dịch vụ kĩ thuật"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = [];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), cả câu cùng chủ đề của kho giữa kì II, nên
   xét mọi cặp câu cùng môn của kho này (trừ cặp có câu tự luận nằm cùng một ô rút 1 câu) và mọi cặp câu ôn với câu cùng chủ đề của kho giữa kì II
   (không rút tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”,
   “bằng”, “được”, “đạt”, “còn”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền
   nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn CUM_CHUNG); chuỗi có trong
   đề bài, lựa chọn đúng, lời giải, thang chấm, chữ trong hình của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra
   với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
const DON_VI = "(?:dòng|bản ghi|kí tự|giờ|cm³|cm|mm|m|lần|vòng\\/phút|vòng|xi lanh|%)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt|còn))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×*/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/\[\]]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const macDinh = (M) => (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
const doLo = (qs, M, tenCau, cungLuc = macDinh(M)) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /^-?\d+(?:\.\d+)?$/.test(q.o[0])) soDa = [{ v: +q.o[0], u: "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (p === q || !cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x, chuHinh(p.svg)].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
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
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[2] && b[0] === q.topic)), md = macDinh(m.M);
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q) && md(p, q)) ||
    (moi.has(p) !== moi.has(q) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
// lời dặn của đề có đáp án của câu nào thì lộ (lời dặn hiện ở màn mở đề)
MON.forEach((m) => m.DE.forEach((id) => { const T = " " + tuCua(bank(id).note).join(" ") + " ";
  m.kho.filter((q) => q.type === "mc").forEach((q) => { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
    [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2 && T.includes(" " + c + " ")).forEach((c) => chuLo.push(`${id} lời dặn → ${ten.get(q)}: ${c}`)); }); }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.map((s) => JSON.stringify(s)).join(",\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn; câu trích nguyên văn (TRICH) không tính.
   Chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length);
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" | "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
// chữ của câu, chữ trong hình và lời dặn của đề chứa câu (mỗi lời dặn so một lần, ở câu đầu của đề; đề ngẫu nhiên có câu riêng thì cả lời dặn của nó)
const chuMoi = (q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : [], tatCa.find((x) => x.src === q.src) === q && bank(q.src).note ? [bank(q.src).note] : []);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-11", m.sach))), "OnUp-Book có " + m.sach));
  // tra mọi chuỗi k từ của hai kho trong từng cuốn, mỗi cuốn đi một lượt (timChuoi; Phiên 9aj, L69: trước đó gom mọi chuỗi 8 từ của 108 cuốn)
  const sach = new Map((process.env.DO_SACH ? [8, 6] : [8]).map((k) => [k, { can: new Map(tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k))).map((c) => [c, true])), co: new Set() }]));
  SACH.forEach((f) => { const w = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")).split(" "); sach.forEach(({ can, co }, k) => timChuoi([{ id: f, w }], k, can).forEach((_, c) => co.add(c))); });
  const bao = (k) => tatCa.flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => sach.get(k).co.has(c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- câu cùng chủ đề không trùng câu của kho giữa kì II (đề “Ôn chủ đề” rút chung): đề bài trùng, chuỗi 6 từ của đề bài trùng, đáp án câu
   nhiều lựa chọn trùng, đáp án số trùng (cùng đơn vị) ---------- */
{
  const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const trungOn = [];
  MON.forEach((m) => m.kho.filter((q) => m.BAI.some((b) => b[2] && b[0] === q.topic)).forEach((q) => m.cu.filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
    if (gocChu(q.q) === gocChu(p.q)) trungOn.push(at + "đề bài trùng");
    const c6 = chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " "));
    if (c6.length) trungOn.push(at + "chuỗi 6 từ của đề bài: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trungOn.push(at + "đáp án trùng");
    if (q.type === "num" && p.type === "num" && gan(q.ans, p.ans) && (q.unit || "") === (p.unit || "")) trungOn.push(at + "đáp án số trùng");
  })));
  assert.deepEqual(trungOn, [], "câu cùng chủ đề trùng câu của kho giữa kì II");
}
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho giữa kì II cùng file và câu riêng của các
   đề ngẫu nhiên ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.svg ? [chuHinh(q.svg)] : [], q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  // tra mọi chuỗi của hai kho trong mọi câu của kho khác, đi một lượt (timChuoi; Phiên 9aj, L69: trước đó mỗi chuỗi quét lại mọi câu); id là số thứ tự ở khac
  const nguon = khac.map((o, i) => ({ id: i, w: o.s.split(" ") }));
  const bao = (k) => {
    const cs = tatCa.map((q) => [...new Set(chu(q).concat(q.svg ? [chuHinh(q.svg)] : []).flatMap((s) => chuoi(s, k)))]), co = timChuoi(nguon, k, new Map(cs.flat().map((c) => [c, true])));
    return tatCa.flatMap((q, j) => cs[j].flatMap((c) => [...(co.get(c) || [])].map((i) => `${ten.get(q)} ~ ${khac[i].id}: ${c}`)));
  };
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}

/* ---------- tự thử: bộ dò lộ, bộ đọc hình, khung mã, bộ chạy SQL bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => { const r = tatCa.filter((q) => q.q.includes(has)); assert.equal(r.length, 1, "tự thử: cần đúng một câu có “" + has + "”"); return r[0]; };
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, TIN.M, CN.M), (q) => q.q.slice(0, 40)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả hay khác đơn vị: không lộ; đáp án bằng chữ có ở câu kia: in ra
  const dung = tim("thấy vật cản phía trước"), phanh = tim("tỉ lệ với bình phương tốc độ");
  assert.deepEqual(thuLo([dung, phanh]), [], "tự thử: hai câu gốc không lộ");
  assert.deepEqual(thuLo([dung, gia(phanh, "Xe đi được 62 m.")]), ["62 m"]);
  assert.deepEqual(thuLo([dung, gia(phanh, "Xe đi được 62 mm.")]), []);
  assert.deepEqual(thuLo([dung, gia(phanh, "Có 62 m đường thẳng.")]), []);
  const viSai = tim("hai bánh xe chủ động quay được với tốc độ khác nhau"), dan = tim("Trên ô tô con, bộ phận đàn hồi");
  assert.deepEqual(thuLo([viSai, gia(dan, "Bộ vi sai nằm ở cầu chủ động.")]), ["bộ vi sai"]);
  const db = tim("có tên giaichay"), dh = tim("trạm quan trắc");
  assert.deepEqual(thuLo([db, gia(dh, "Dùng CREATE DATABASE giaichay; trước.")]), ["create database giaichay"]);
  // SQL: câu sai cú pháp báo lỗi; chạy nhiều câu nối tiếp thì thay đổi bảng theo thứ tự
  assert.ok(chaySql([{ ten: "t", cot: ["a"], dong: [[1]] }], "REMOVE t;").loi, "tự thử: SQL báo lỗi");
  assert.deepEqual(chaySql([{ ten: "t", cot: ["a"], dong: [[1], [2]] }], ["DELETE FROM t WHERE a = 1;", "INSERT INTO t VALUES (5);", "UPDATE t SET a = a + 1;"], "t").xem, [[3], [6]], "tự thử: chạy nhiều câu nối tiếp");
  assert.ok(chaySql([{ ten: "t", cot: ["a"], dong: [[1]] }], ["DELETE t WHERE a = 1;", "SELECT * FROM t;"]).loi, "tự thử: câu đầu lỗi thì dừng");
  // khung mã: dòng lùi sai, dòng quá rộng
  const sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const km = tim("công ti du lịch chạy để tạo bảng tour").svg;
  sai(docKhungSql, km.replace('<text x="28" y="46"', '<text x="12" y="46"'), "khung mã: trường của CREATE TABLE không lùi vào");
  sai(docKhungSql, km.replace(">SoNgay INT,<", ">SoNgay INT, GhiChu VARCHAR(200), HuongDan VARCHAR(80),<"), "khung mã: dòng quá rộng");
  assert.deepEqual(tachCau(docKhungSql(km)).map((c) => c.split(" ")[0]), ["CREATE", "INSERT"], "khung mã: tách được hai câu");
  // bảng: chữ lệch khỏi ô, thiếu tên bảng, đổi chữ trong ô thì đọc ra khác
  const bg = tim("Bảng kho trong hình").svg;
  sai(docBangDL, bg.replace('x="7" y="66"', 'x="9" y="66"'), "bảng: chữ không căn trái trong ô");
  sai(docBangDL, bg.replace(/<text x="1" y="15" font-size="13" font-weight="700">kho<\/text>/, ""), "bảng: thiếu tên bảng");
  assert.notDeepEqual(docBangDL(bg.replace(">Thước</text>", ">Bút chì</text>"))[0].dong, docBangDL(bg)[0].dong, "bảng: đổi chữ trong ô thì đọc ra dữ liệu khác");
  // lược đồ: khoá chính không gạch chân, đường nối không chạm khung
  const ld = tim("trung tâm năng khiếu").svg;
  sai(docLuocDo, ld.replace(/<line x1="12" y1="47" x2="[\d.]+" y2="47" stroke="ink" stroke-width="1"\/>/, ""), "lược đồ: khoá chính MaHV không gạch chân");
  sai(docLuocDo, ld.replace('points="116,61', 'points="118,61'), "lược đồ: đầu đường nối không nằm ở cạnh khung");
  // sơ đồ khối: thiếu mũi tên; đổi chỗ hai khối thì không còn đúng thứ tự theo sách; ô (?) đặt ở khối khác thì ra bộ phận khác
  const tl = tim("sơ đồ hệ thống truyền lực của một ô tô tải nhẹ").svg;
  sai(docSoDoDoc, tl.replace(/<polygon points="150,151 [^"]*" fill="ink"\/>/, ""), "sơ đồ khối: thiếu mũi tên");
  assert.notDeepEqual(docSoDoDoc(tl.replace(">Hộp số<", ">Tạm<").replace(">Trục các đăng<", ">Hộp số<").replace(">Tạm<", ">Trục các đăng<")), ["Động cơ", ...TRUYEN_LUC.map(chu1), "Bánh xe chủ động"], "sơ đồ khối: đổi chỗ hai khối thì sai thứ tự");
  const kn = tim("đường đi của khí nén").svg;
  assert.equal(oHoi(docSoDoDoc(kn.replace(">(?)<", ">Van phân phối<").replace(">Bầu phanh<", ">(?)<")), PHANH_KHI_NEN), "Bầu phanh", "sơ đồ khối: ô (?) ở khối khác");
  assert.throws(() => oHoi(docSoDoDoc(kn.replace(">Máy nén khí<", ">Bơm dầu<")), PHANH_KHI_NEN), undefined, "sơ đồ khối: khối ghi sai tên theo sách");
}

MON.forEach((m) => console.log(`${m.ten} 11 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề, ${m.RIENG} câu riêng), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề ` +
  `(${m.BAI.filter((b) => !b[2]).length} chủ đề mới); ${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất + ngắn nhất ở ${m.le} câu nhiều lựa chọn (Đề 1, Đề 2); ` +
  "câu chấm tự động mỗi chủ đề (cả kho giữa kì II): " + Object.keys(m.M).map((t) => m.kho.concat(m.cu).filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soLanChay + " lần chạy python3.");
console.log("MATH OK");
