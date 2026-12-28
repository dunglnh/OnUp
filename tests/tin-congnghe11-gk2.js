// Kiểm tra ngân hàng Tin học 11 và Công nghệ 11 giữa kì II của Phiên N11-gk2-tin-congnghe (data/banks/11-tin.js, data/banks/11-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/tin-congnghe10-gk2.js (khung mã, bảng
// kẻ ô, dò lộ, so sách), tests/tin12-tn.js (câu SQL chạy bằng mô-đun sqlite3 của python3) và tests/lichsu-diali11-gk2.js (lời dặn X86, chủ đề rút
// gọn theo mục lục, lịch thi của khối 11, so gần trùng). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có hình, câu trả lời bằng số, câu tự luận, câu có mã SQL và các câu đối chiếu bảng theo sách nhận ra bằng một đoạn chữ của đề bài (đúng
// một câu trong kho, đúng đề ghi ở id); đáp án tính bằng code hay tra bảng ghi trong script (so với ans, o[0], a của câu đúng/sai 4 ý; câu tự luận
// so với thang chấm, bài gợi ý).
// Tin học (phần chung của hai định hướng, Bài 10–16): bảng dữ liệu (bảng kẻ ô có tên bảng ở trên, hàng đầu là tên cột) đọc lại thành bảng rồi chạy
// câu truy vấn của đề trên SQLite (python3, mô-đun sqlite3) để đếm số dòng kết quả, số dòng còn lại sau DELETE, tổng sau UPDATE, kết quả liên kết
// hai bảng; lựa chọn là câu truy vấn thì chạy từng lựa chọn trên dữ liệu mẫu ghi trong script (đúng một lựa chọn cho kết quả đề hỏi); khung mã
// SQL (như khung mã Python của tests/tin-congnghe10-gk2.js; các dòng trong ngoặc của CREATE TABLE lùi một bậc) đọc lại thành câu truy vấn, câu
// CREATE TABLE chạy trên SQLite rồi đọc trường, kiểu, khoá bằng PRAGMA; lược đồ quan hệ (khung bảng, tên bảng chữ đậm, khoá chính chữ đậm có gạch
// chân, đường nối từ khoá ngoài tới khoá chính) đọc lại thành bảng, khoá, liên kết; bảng theo sách in năm 2026: kiểu dữ liệu (KIEU_SQL, Bảng
// 14.2), ba thành phần của SQL (THANH_PHAN_SQL, Bảng 14.1, 14.3–14.5), thuộc tính của cơ sở dữ liệu (THUOC_TINH, Bài 11), nhóm chức năng của hệ
// quản trị cơ sở dữ liệu (CHUC_NANG, Bài 12).
// Công nghệ (Công nghệ cơ khí, Bài 14–20): xem phần “Công nghệ” bên dưới.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân ngoài mã SQL; dấu thanh kiểu sách “hoá”, “khoá”, “thoả”, “huỷ”; không đơn vị
// hành chính cũ), lời dặn (X86: phạm vi, trường học khác phạm vi; một đến ba câu, hai đề cùng một lời dặn), môn, lịch thi và phạm vi của gk2-l11,
// mức độ và ma trận 10 – 8 – 7 (chủ đề là tên bài theo mục lục trong README của cuốn, tên nối bằng “. ” hay tên rút gọn mà mọi chữ có trong tên
// bài, hay tên chương), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu
// Đ/S, ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn
// dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề cố định thì không
// gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 10-tin.js, 12-tin.js, 10-congnghe.js, 12-congnghe.js (cặp hai âm tiết
// chung; đề thi thử tốt nghiệp Tin học, Công nghệ có câu lớp 11). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (số ở vị trí kết quả của câu
// kia; chuỗi 3 từ của đáp án bằng chữ, cả chữ trong hình: DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình, khung mã, bộ chạy SQL
// tự thử với hình, câu cố ý viết sai. Có sách ở ../OnUp-Book thì so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn sau
// khi bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ thành một từ (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho
// khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ). CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/tin-congnghe11-gk2.js → in MATH OK (cần python3 có mô-đun sqlite3; biến môi trường PYTHON đổi lệnh chạy).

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
   CHU_DE_TIN, CHU_DE_CN: chủ đề theo thứ tự của sách; BAI: chủ đề, các bài của chủ đề, tên chương nếu chủ đề là tên chương (không ghi: tên các
   bài nối bằng “. ” theo mục lục, hay tên rút gọn ở RUT_GON mà mọi chữ có trong tên các bài); NHAC: các ý lời dặn phải có; CUOI: câu cuối của lời
   dặn. */
const CHU_DE_TIN = ["Lưu trữ dữ liệu và khai thác thông tin. Cơ sở dữ liệu", "Hệ quản trị cơ sở dữ liệu. Cơ sở dữ liệu quan hệ",
  "SQL – ngôn ngữ truy vấn có cấu trúc", "Bảo mật và an toàn hệ cơ sở dữ liệu. Quản trị cơ sở dữ liệu"];
const CHU_DE_CN = ["An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí", "Giới thiệu chung về cơ khí động lực",
  "Đại cương, nguyên lí làm việc của động cơ đốt trong", "Các cơ cấu, các hệ thống trong động cơ đốt trong"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-11-khoa-hoc-may-tinh", ki: "ti", PHAM_VI: "Tin học: Bài 10–16.",
    BAI: [[CHU_DE_TIN[0], [10, 11]], [CHU_DE_TIN[1], [12, 13]], [CHU_DE_TIN[2], [14]], [CHU_DE_TIN[3], [15, 16]]],
    RUT_GON: { [CHU_DE_TIN[0]]: "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí. Cơ sở dữ liệu",
      [CHU_DE_TIN[1]]: "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu. Cơ sở dữ liệu quan hệ",
      [CHU_DE_TIN[3]]: "Bảo mật và an toàn hệ cơ sở dữ liệu. Công việc quản trị cơ sở dữ liệu" },
    NHAC: ["Tin học 11, phần chung của hai định hướng, Bài 10–16", "Chủ đề 6", "Kĩ thuật lập trình", "Thực hành tạo và khai thác cơ sở dữ liệu"],
    CUOI: "thì xem đề cương của trường." },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-11-cong-nghe-co-khi", ki: "cn", PHAM_VI: "Công nghệ: Công nghệ cơ khí Bài 14–20.",
    BAI: [[CHU_DE_CN[0], [14]], [CHU_DE_CN[1], [15, 16], "GIỚI THIỆU CHUNG VỀ CƠ KHÍ ĐỘNG LỰC"], [CHU_DE_CN[2], [17, 18]], [CHU_DE_CN[3], [19, 20]]],
    RUT_GON: { [CHU_DE_CN[2]]: "Đại cương về động cơ đốt trong. Nguyên lí làm việc của động cơ đốt trong",
      [CHU_DE_CN[3]]: "Các cơ cấu trong động cơ đốt trong. Các hệ thống trong động cơ đốt trong" },
    NHAC: ["Công nghệ 11 – Công nghệ cơ khí, Bài 14–20", "Công nghệ chăn nuôi"],
    CUOI: "Một số câu cần máy tính cầm tay." }
];
const ten = new Map();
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
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [TIN, CN] = MON;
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
    for (let b = +tu; b <= +den; b++) assert.ok(bai.includes(b), m.ma + ": Bài " + b + " trong phạm vi mà không có chủ đề");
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
// câu truy vấn viết trong “…” của đề bài
const cauTrongDe = (q) => { const m = /“((?:SELECT|INSERT|UPDATE|DELETE)[^”]*)”/.exec(q.q); assert.ok(m, "đề bài cần có câu truy vấn trong “…”"); return m[1]; };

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
// khoảng cách từ điểm p tới đoạn thẳng l
const kcDoan = (p, l) => { const [a, b] = dau(l), dx = b[0] - a[0], dy = b[1] - a[1], d2 = dx * dx + dy * dy, t = d2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / d2)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };

/* Bảng dữ liệu (Tin học 11): mỗi bảng là một lưới kẻ ô (đường kẻ mảnh tô ink nằm ngang kẻ hết bề rộng, thẳng đứng kẻ hết chiều cao, các hàng cao
   26), tên bảng chữ đậm đặt ngay trên góc trái của lưới (cách mép trên 7); mỗi ô một chữ cỡ 13 căn trái cách mép trái ô 6, cách mép trên 18, vừa ô;
   hàng đầu là tên các cột (chữ đậm), các hàng sau là dữ liệu (chữ thường; chữ toàn chữ số đọc thành số). Nhiều bảng xếp dọc hay ngang trong cùng
   một hình. docBangDL(svg) → [{ ten, cot, dong }] theo thứ tự trái sang phải, trên xuống dưới. */
const docBangDL = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "bảng dữ liệu");
  const K = khung(svg); assert.ok(K.w <= 320, "bảng: hình rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg);
  kiemChu(svg, TX);
  assert.ok(L.length && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "1"), "bảng: đường kẻ mảnh tô ink");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "bảng: đường kẻ nằm ngang hoặc thẳng đứng");
  // gom đường ngang theo cặp (x1, x2): mỗi cặp là một lưới
  const nhom = new Map(); ngang.forEach((l) => { const k = num(l, "x1") + "," + num(l, "x2"); nhom.set(k, (nhom.get(k) || []).concat([l])); });
  const dungTX = new Set();
  const bangs = [...nhom.values()].map((hs) => {
    const x0 = num(hs[0], "x1"), x1 = num(hs[0], "x2"), ys = hs.map((l) => num(l, "y1")).sort((a, b) => a - b);
    const ds = doc.filter((l) => num(l, "x1") >= x0 && num(l, "x1") <= x1 && num(l, "y1") === ys[0]);
    const xs = ds.map((l) => num(l, "x1")).sort((a, b) => a - b);
    assert.ok(xs[0] === x0 && xs[xs.length - 1] === x1 && ds.every((l) => num(l, "y2") === ys[ys.length - 1]), "bảng: đường dọc kẻ hết chiều cao của lưới");
    ys.forEach((y, i) => i && assert.equal(y - ys[i - 1], 26, "bảng: các hàng cao 26"));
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
  return bangs.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
};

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
// chạy câu SQL trên cơ sở dữ liệu SQLite trong bộ nhớ: bangs = [{ ten, cot, dong }]; trả về { dong: các dòng kết quả, cot: tên các cột kết quả,
// xem: mọi dòng của bảng xem sau khi chạy } hay { loi }
const chaySql = (bangs, cau, xem) => JSON.parse(inRa("import sqlite3, json, sys\nd = json.loads(sys.stdin.read())\nc = sqlite3.connect(':memory:')\n" +
  "for b in d['bangs']:\n    c.execute('CREATE TABLE ' + b['ten'] + ' (' + ', '.join(b['cot']) + ')')\n    c.executemany('INSERT INTO ' + b['ten'] + ' VALUES (' + ', '.join('?' * len(b['cot'])) + ')', b['dong'])\n" +
  "try:\n    k = c.execute(d['cau'])\n    r = {'dong': k.fetchall(), 'cot': [x[0] for x in (k.description or [])]}\n    if d['xem']:\n        r['xem'] = c.execute('SELECT * FROM ' + d['xem']).fetchall()\n    print(json.dumps(r, ensure_ascii=False))\n" +
  "except Exception as e:\n    print(json.dumps({'loi': str(e)}))", JSON.stringify({ bangs, cau, xem: xem || "" })));
const ketQua = (bangs, cau, xem) => { const r = chaySql(bangs, cau, xem); assert.ok(!r.loi, "câu truy vấn lỗi (" + r.loi + "): " + cau); return r; };
// câu CREATE TABLE: các trường (tên, kiểu, khoá chính) và khoá ngoài, đọc bằng PRAGMA
const taoBang = (cau) => JSON.parse(inRa("import sqlite3, json, sys\nq = sys.stdin.read()\nc = sqlite3.connect(':memory:')\nc.execute(q)\n" +
  "t = q.split('CREATE TABLE ')[1].split()[0]\n" +
  "print(json.dumps({'ten': t, 'truong': [[r[1], r[2], r[5]] for r in c.execute('PRAGMA table_info(' + t + ')')], 'ngoai': [[r[3], r[2], r[4]] for r in c.execute('PRAGMA foreign_key_list(' + t + ')')]}))", cau));
// bề rộng một dòng chữ cỡ 14 của khung mã (Noto Sans, đo trong trình duyệt theo nhóm kí tự; như tests/tin12-tn.js)
const rongChu = (t, c) => { const g = c.normalize("NFD")[0];
  return (/[il|.,:;'!]/.test(g) ? 0.3 : /[tf ]/.test(g) ? 0.35 : /[r/"\-1]/.test(g) ? 0.47 : /[mwMW]/.test(g) ? 0.9 : /[A-ZĐ]/.test(g) ? 0.76 : /[<>=+]/.test(g) ? 0.66 : /[aceksvxyz]/.test(g) ? 0.58 : 0.62) * (+t["font-size"] || 15); };
const rongMa = (t) => sum([...t.t].map((c) => rongChu(t, c)));
// khung mã SQL: nền bg viền line; mỗi dòng một chữ cỡ 14 căn trái, cách đều 20; lùi 16 mỗi bậc: các dòng trong ngoặc của CREATE TABLE lùi một bậc
// (dòng REFERENCES nối tiếp dòng FOREIGN KEY lùi thêm một bậc), dòng đóng ngoặc và các dòng khác không lùi; dòng vừa khung. docKhungSql(svg) →
// câu truy vấn (các dòng nối bằng dấu xuống dòng)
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

/* ---------- bảng theo sách in năm 2026 (OnUp-Book lop-11/tin-hoc-11-khoa-hoc-may-tinh; page-N là trang in N − 2) ---------- */
// kiểu dữ liệu của SQL (Bảng 14.2, tr. 70)
const KIEU_SQL = { "CHAR(n)": "xâu kí tự độ dài cố định n, ít hơn n kí tự thì thêm kí tự trống bên phải", "VARCHAR(n)": "xâu kí tự độ dài thay đổi, không quá n kí tự",
  BOOLEAN: "lôgic Đúng (1) hay Sai (0)", INT: "số nguyên", REAL: "số thực dấu phẩy động", DATE: "ngày tháng 'YYYY-MM-DD'", TIME: "thời gian 'HH:MM:SS'" };
// ba thành phần của SQL (tr. 70–72): câu truy vấn của từng thành phần (Bảng 14.1, 14.3, 14.4, 14.5)
const THANH_PHAN_SQL = { DDL: ["CREATE DATABASE", "CREATE TABLE", "ALTER TABLE", "PRIMARY KEY", "FOREIGN KEY"], DML: ["SELECT", "INSERT", "DELETE", "UPDATE"], DCL: ["GRANT", "REVOKE"] };
// thuộc tính cơ bản của cơ sở dữ liệu (Bài 11, tr. 56–57)
const THUOC_TINH = ["cấu trúc", "không dư thừa", "độc lập", "toàn vẹn", "nhất quán", "bảo mật và an toàn"];
// nhóm chức năng của hệ quản trị cơ sở dữ liệu (Bài 12, tr. 58–59)
const CHUC_NANG = { "Định nghĩa dữ liệu": ["khai báo cơ sở dữ liệu", "tạo lập, sửa đổi cấu trúc", "ràng buộc"], "Cập nhật và truy xuất dữ liệu": ["thêm, xoá, sửa", "truy xuất"],
  "Bảo mật, an toàn cơ sở dữ liệu": ["kiểm soát quyền truy cập", "kiểm soát các giao dịch", "sao lưu dự phòng"] };
const motLuaChon = (q, ok) => { const c = q.o.filter(ok); assert.equal(c.length, 1, "đúng một lựa chọn đáp ứng yêu cầu, có " + c.length + ": " + c.join(" | ")); return c[0]; };
const giongNhau = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- Công nghệ: bộ đọc hình, bảng theo sách ----------
   Công nghệ (Công nghệ cơ khí, Bài 14–20): sơ đồ khối xếp dọc của hệ thống cơ khí động lực đọc lại thành dãy khối, so với HE_CKDL (Bài 15); sơ đồ
   cấu tạo động cơ một xi lanh (nắp máy, thành xi lanh, pít tông, thanh truyền, trục khuỷu nhận ra bằng hình học; số chỉ nhận ra bằng chấm ở đầu
   đường dẫn) đọc lại thành bảng số → chi tiết; hình một kì của động cơ 4 kì (đĩa xu páp nằm ở lỗ của nắp máy là đóng, hạ vào trong xi lanh là mở;
   mũi tên chỉ chiều pít tông) so với bảng KI_4 (Bài 18) để biết kì; hình xi lanh có ĐCT, ĐCD đọc ra D, S và kiểm tra hình vẽ đúng tỉ lệ. Câu có số
   tính lại theo công thức của sách (Bài 18: V_s = πD²/4 × S, V_a = V_c + V_s, ε = V_a : V_c, S = 2R, η_e = N_e : Q_ct, g_e = G_nl : N_e; động cơ
   2 kì một vòng quay một lần sinh công; Bài 19: trục cam quay chậm bằng nửa trục khuỷu); bảng theo sách in năm 2026: cách phân loại động cơ
   (PHAN_LOAI, Bài 17), trạng thái van hằng nhiệt theo nhiệt độ nước (VAN_HANG_NHIET, Bài 20). */
// hệ thống cơ khí động lực: nguồn động lực → hệ thống truyền lực → máy công tác (Bài 15, tr. 74)
const HE_CKDL = ["Nguồn động lực", "Hệ thống truyền lực", "Máy công tác"];
// bộ phận của xe tải chạy động cơ Diesel theo vai trò trong hệ thống cơ khí động lực (Bài 15, tr. 76; li hợp, hộp số, các trục thuộc hệ thống
// truyền lực, Bài 22); thùng nhiên liệu cấp dầu cho động cơ, không nằm giữa động cơ và bánh xe
const XE_TAI = { "Động cơ Diesel": "Nguồn động lực", "Li hợp, hộp số và các trục truyền": "Hệ thống truyền lực", "Bánh xe chủ động": "Máy công tác", "Thùng chứa nhiên liệu của xe": "nơi chứa nhiên liệu của động cơ" };
// động cơ 4 kì: trạng thái xu páp nạp, xu páp thải, chiều pít tông (Bài 18, tr. 89–90); kì nổ là kì duy nhất sinh công
const KI_4 = { "Kì nạp": { nap: "mở", thai: "đóng", di: "xuống" }, "Kì nén": { nap: "đóng", thai: "đóng", di: "lên" },
  "Kì nổ": { nap: "đóng", thai: "đóng", di: "xuống", sinhCong: true }, "Kì thải": { nap: "đóng", thai: "mở", di: "lên" } };
// cách phân loại động cơ đốt trong (Bài 17, tr. 85)
const PHAN_LOAI = { "nhiên liệu": ["xăng", "Diesel", "gas"], "số kì": ["4 kì", "2 kì"], "cách bố trí xi lanh": ["thẳng hàng", "chữ V", "hình sao"] };
// van hằng nhiệt của hệ thống làm mát bằng nước tuần hoàn cưỡng bức (Bài 20, tr. 101–102): [nhiệt độ nước dưới, trạng thái]
const VAN_HANG_NHIET = [[80, "Đóng đường tới két, cho nước chảy thẳng về bơm"], [90, "Mở cả hai đường, một phần nước đi qua két"], [Infinity, "Mở hoàn toàn đường tới két, đóng đường về bơm"]];
// công thức của sách (Bài 18, tr. 87–88, 92; Bài 19, tr. 96): thể tích toàn phần, tỉ số nén, hành trình; động cơ 2 kì mỗi vòng quay một lần sinh
// công, 4 kì hai vòng một lần; trục cam quay chậm bằng nửa trục khuỷu
const VA = (vc, vs) => vc + vs, EPS = (vc, vs) => VA(vc, vs) / vc, HANH_TRINH = (R) => 2 * R, VS = (pi, D, S) => pi * D * D / 4 * S;
// mô men có ích M_e = N_e × 9,55 : n (Bài 18, tr. 92)
const ME = (N, n) => N * 9.55 / n;
const SINH_CONG_MOI_VONG = { "2 kì": 1, "4 kì": 1 / 2 }, CAM_MOI_VONG_KHUYU = 1 / 2;
const chu1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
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
/* Sơ đồ cấu tạo động cơ một xi lanh: nắp máy là hình chữ nhật viền ink 2 nằm ngay trên hai thành xi lanh; hai thành xi lanh là hai đoạn thẳng
   đứng nét 4 cùng đầu trên, cùng đầu dưới; pít tông là hình chữ nhật viền ink 2 nằm giữa hai thành; chốt pít tông chấm tròn r = 4 trong pít tông;
   thanh truyền là đoạn nét 8 tô muted từ chốt pít tông tới chốt khuỷu (chấm r = 5); trục khuỷu là đường tròn không tô quanh tâm quay (chấm r = 4),
   chốt khuỷu nằm trong đường tròn đó. Số chỉ: vòng tròn r = 10 có số ở giữa, đường dẫn từ mép vòng tròn tới chấm r = 2,5 nằm trên chi tiết.
   docDongCo(svg) → { số: tên chi tiết }. */
const docDongCo = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "cấu tạo động cơ");
  const TX = texts(svg); kiemChu(svg, TX);
  const rect = tags(svg, "rect").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height"), r })), L4 = tags(svg, "line").filter((l) => l["stroke-width"] === "4");
  const C = tags(svg, "circle").map((c) => ({ x: num(c, "cx"), y: num(c, "cy"), r: num(c, "r"), c }));
  assert.equal(L4.length, 2, "động cơ: hai thành xi lanh");
  const [xl, xr] = L4.map((l) => num(l, "x1")).sort((a, b) => a - b), [yT, yB] = [num(L4[0], "y1"), num(L4[0], "y2")].sort((a, b) => a - b);
  assert.ok(L4.every((l) => l.x1 === l.x2 && [+l.y1, +l.y2].sort((a, b) => a - b).join() === [yT, yB].join()), "động cơ: hai thành xi lanh thẳng đứng, bằng nhau");
  const nap = rect.find((r) => close(r.y + r.h, yT)), pit = rect.find((r) => r.x > xl && r.x + r.w < xr && r.y > yT && r.y + r.h < yB);
  assert.ok(nap && nap.x <= xl && nap.x + nap.w >= xr && rect.length === 2 && pit, "động cơ: nắp máy trên xi lanh, pít tông trong xi lanh");
  const tt = tags(svg, "line").filter((l) => l.stroke === "muted" && l["stroke-width"] === "8"); assert.equal(tt.length, 1, "động cơ: một thanh truyền");
  const [p1, p2] = dau(tt[0]), cham = (r) => C.filter((c) => c.r === r && c.c.fill === "ink"), trong = (p, r) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h;
  const chotPit = cham(4).find((c) => close(c.x, p1[0]) && close(c.y, p1[1]) && trong(p1, pit)), chotKhuyu = cham(5).find((c) => close(c.x, p2[0]) && close(c.y, p2[1]));
  const vong = C.find((c) => c.c.fill === "none" && c.r > 10), tam = vong && cham(4).find((c) => close(c.x, vong.x) && close(c.y, vong.y));
  assert.ok(chotPit && chotKhuyu && vong && tam && Math.hypot(p2[0] - vong.x, p2[1] - vong.y) < vong.r && vong.y - vong.r > yB - 20, "động cơ: thanh truyền nối chốt pít tông với chốt khuỷu của trục khuỷu dưới xi lanh");
  // chi tiết có chấm chỉ ở điểm p
  const chiTiet = (p) => { const ra = [];
    if (p[0] >= nap.x && p[0] <= nap.x + nap.w && p[1] >= nap.y && p[1] <= nap.y + nap.h) ra.push("nắp máy");
    if ((close(p[0], xl, 2.01) || close(p[0], xr, 2.01)) && p[1] > yT && p[1] < yB && !(p[1] >= pit.y && p[1] <= pit.y + pit.h)) ra.push("xi lanh");
    if (trong(p, pit)) ra.push("pít tông");
    if (kcDoan(p, tt[0]) <= 4 && !trong(p, pit) && Math.hypot(p[0] - vong.x, p[1] - vong.y) > vong.r + 2) ra.push("thanh truyền");
    if (Math.abs(Math.hypot(p[0] - vong.x, p[1] - vong.y) - vong.r) <= 1.01) ra.push("trục khuỷu");
    assert.equal(ra.length, 1, "động cơ: chấm chỉ ở (" + p + ") phải nằm trên đúng một chi tiết: " + ra.join(", ")); return ra[0]; };
  const so = {};
  C.filter((c) => c.r === 10).forEach((v) => {
    const t = TX.filter((t) => close(+t.x, v.x) && +t.y > v.y && +t.y < v.y + 10 && t["text-anchor"] === "middle"); assert.equal(t.length, 1, "động cơ: vòng số có đúng một số");
    const dan = tags(svg, "line").filter((l) => l["stroke-width"] === "1" && dau(l).some((d) => Math.abs(Math.hypot(d[0] - v.x, d[1] - v.y) - 10) < 0.05)); assert.equal(dan.length, 1, "động cơ: vòng số " + t[0].t + " có một đường dẫn");
    const cuoi = dau(dan[0]).find((d) => Math.abs(Math.hypot(d[0] - v.x, d[1] - v.y) - 10) >= 0.05), ch = cham(2.5).find((c) => close(c.x, cuoi[0]) && close(c.y, cuoi[1]));
    assert.ok(ch, "động cơ: đường dẫn của số " + t[0].t + " kết thúc bằng chấm tròn");
    assert.ok(!so[t[0].t], "động cơ: số trùng"); so[t[0].t] = chiTiet(cuoi);
  });
  assert.equal(new Set(Object.values(so)).size, Object.keys(so).length, "động cơ: mỗi chi tiết một số");
  assert.equal(TX.length, Object.keys(so).length, "động cơ: chữ trong hình chỉ là các số chỉ");
  return so;
};
/* Một kì của động cơ 4 kì: hai thành xi lanh nét 4; nắp máy là các đoạn nằm ngang nét 4 cùng y chừa hai lỗ; mỗi xu páp là thân thẳng đứng nét 2 và
   đĩa nằm ngang nét 4 có giữa ở thân, chữ tên xu páp căn giữa ở trên thân; đĩa nằm trong lỗ của nắp máy (cùng y) là đóng, hạ xuống trong xi lanh,
   trên đỉnh pít tông là mở; mũi tên thẳng đứng bên phải xi lanh chỉ chiều pít tông. docKi(svg) → { nap, thai, di }. */
const docKi = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "kì của động cơ");
  const TX = texts(svg); kiemChu(svg, TX);
  const L = tags(svg, "line"), dung = L.filter((l) => l["stroke-width"] === "4" && l.x1 === l.x2), ngang = L.filter((l) => l["stroke-width"] === "4" && l.y1 === l.y2);
  assert.equal(dung.length, 2, "kì: hai thành xi lanh");
  const [xl, xr] = dung.map((l) => num(l, "x1")).sort((a, b) => a - b), yN = Math.min(...dung.map((l) => Math.min(num(l, "y1"), num(l, "y2")))), yDay = Math.max(...dung.map((l) => Math.max(num(l, "y1"), num(l, "y2"))));
  const than = L.filter((l) => l["stroke-width"] === "2" && l.x1 === l.x2 && num(l, "x1") > xl && num(l, "x1") < xr); // thân xu páp (mũi tên ở ngoài xi lanh)
  const diaCua = (t) => ngang.filter((l) => close(num(l, "y1"), Math.max(num(t, "y1"), num(t, "y2"))) && close((num(l, "x1") + num(l, "x2")) / 2, num(t, "x1")));
  const napMay = ngang.filter((l) => close(num(l, "y1"), yN) && !than.some((t) => diaCua(t).includes(l)));
  const doan = napMay.map((l) => [Math.min(num(l, "x1"), num(l, "x2")), Math.max(num(l, "x1"), num(l, "x2"))]).sort((a, b) => a[0] - b[0]);
  assert.ok(doan.length >= 3 && doan[0][0] <= xl && doan[doan.length - 1][1] >= xr, "kì: nắp máy phủ hết miệng xi lanh, chừa lỗ cho xu páp");
  const pit = tags(svg, "rect").map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height") }));
  assert.ok(pit.length === 1 && pit[0].x > xl && pit[0].x + pit[0].w < xr && pit[0].y > yN && pit[0].y + pit[0].h < yDay, "kì: pít tông nằm trong xi lanh");
  const xp = {};
  than.forEach((t) => {
    const x = num(t, "x1"), yD = Math.max(num(t, "y1"), num(t, "y2")), dia = diaCua(t);
    const ten_ = TX.filter((c) => close(+c.x, x) && +c.y < Math.min(num(t, "y1"), num(t, "y2")) && c["text-anchor"] === "middle");
    assert.ok(dia.length === 1 && ten_.length === 1 && ["Nạp", "Thải"].includes(ten_[0].t), "kì: mỗi xu páp có thân, đĩa và tên");
    const [a, b] = [num(dia[0], "x1"), num(dia[0], "x2")].sort((u, v) => u - v);
    assert.ok(doan.some((d, i) => i + 1 < doan.length && d[1] <= a && doan[i + 1][0] >= b), "kì: xu páp " + ten_[0].t + " nằm ở một lỗ của nắp máy");
    const mo = yD > yN; assert.ok(!mo || yD < pit[0].y, "kì: xu páp mở hạ vào trong xi lanh, trên đỉnh pít tông"); assert.ok(mo || close(yD, yN), "kì: xu páp đóng nằm đúng ở nắp máy");
    assert.ok(!xp[ten_[0].t], "kì: tên xu páp trùng"); xp[ten_[0].t] = mo ? "mở" : "đóng";
  });
  assert.equal(Object.keys(xp).length, 2, "kì: hai xu páp nạp, thải");
  const mt = muiTenCua(svg); assert.ok(mt.length === 1 && close(mt[0][0][0], mt[0][1][0]) && mt[0][0][0] > xr, "kì: một mũi tên thẳng đứng bên phải xi lanh");
  assert.equal(TX.length, 2, "kì: chữ trong hình chỉ là tên hai xu páp");
  return { nap: xp["Nạp"], thai: xp["Thải"], di: mt[0][1][1] > mt[0][0][1] ? "xuống" : "lên" };
};
const kiCua = (r) => { const k = Object.keys(KI_4).filter((t) => KI_4[t].nap === r.nap && KI_4[t].thai === r.thai && KI_4[t].di === r.di); assert.equal(k.length, 1, "trạng thái trong hình ứng với đúng một kì"); return k[0]; };
/* Xi lanh có ĐCT, ĐCD: hai thành xi lanh thẳng đứng nét 3 cách nhau D theo tỉ lệ vẽ, nắp máy nét 3 nằm ngang ở đầu trên; hai đường nét đứt nằm
   ngang ở ĐCT, ĐCD, chữ “ĐCT”, “ĐCD” căn phải ngay bên trái đường; pít tông vẽ ở ĐCD; đường ghi kích thước S thẳng đứng (mũi tên hai đầu chạm hai
   đường nét đứt) có chữ “S = … mm”, đường ghi kích thước D nằm ngang dưới xi lanh (mũi tên hai đầu chạm hai đường dóng thẳng hàng với hai thành) có
   chữ “D = … mm”; S và D vẽ cùng một tỉ lệ. docXiLanh(svg) → { D, S } (mm). */
const docXiLanh = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "xi lanh");
  const TX = texts(svg); kiemChu(svg, TX);
  const L = tags(svg, "line"), thanh = L.filter((l) => l["stroke-width"] === "3" && l.x1 === l.x2), dut = L.filter((l) => l["stroke-dasharray"]).sort((a, b) => num(a, "y1") - num(b, "y1"));
  assert.ok(thanh.length === 2 && dut.length === 2 && dut.every((l) => l.y1 === l.y2), "xi lanh: hai thành xi lanh, hai đường nét đứt nằm ngang");
  const [xl, xr] = thanh.map((l) => num(l, "x1")).sort((a, b) => a - b), [yT, yD] = dut.map((l) => num(l, "y1"));
  const nhan = (s) => { const t = TX.filter((c) => c.t === s); assert.equal(t.length, 1, "xi lanh: có chữ " + s); return t[0]; };
  [["ĐCT", yT], ["ĐCD", yD]].forEach(([s, y]) => { const t = nhan(s); assert.ok(t["text-anchor"] === "end" && +t.x < xl && Math.abs(+t.y - 4.5 - y) < 0.01, "xi lanh: chữ " + s + " ngay bên trái đường nét đứt của nó"); });
  const pit = tags(svg, "rect"); assert.ok(pit.length === 1 && close(num(pit[0], "y"), yD) && num(pit[0], "x") > xl && num(pit[0], "x") + num(pit[0], "width") < xr, "xi lanh: pít tông ở ĐCD, trong xi lanh");
  const dinh = tags(svg, "polygon").map(diem).map((p) => p[0]), coDinh = (x, y) => dinh.some((d) => close(d[0], x) && close(d[1], y));
  const cS = TX.filter((c) => /^S = /.test(c.t)), cD = TX.filter((c) => /^D = /.test(c.t)); assert.ok(cS.length === 1 && cD.length === 1, "xi lanh: có chữ S = …, D = …");
  const [S] = so(cS[0].t, "S = # mm"), [D] = so(cD[0].t, "D = # mm");
  const dS = L.find((l) => l.x1 === l.x2 && l["stroke-width"] === "1" && +l.x1 > xr), xs = num(dS, "x1");
  assert.ok(coDinh(xs, yT) && coDinh(xs, yD) && +cS[0].x > xs, "xi lanh: mũi tên của S chạm ĐCT và ĐCD, chữ S bên phải");
  const yk = L.filter((l) => l.y1 === l.y2 && l["stroke-width"] === "1" && !l["stroke-dasharray"]).map((l) => num(l, "y1")).find((y) => coDinh(xl, y) && coDinh(xr, y));
  assert.ok(yk > yD && +cD[0].y > yk && close(+cD[0].x, (xl + xr) / 2), "xi lanh: mũi tên của D chạm hai đường dóng của thành xi lanh, chữ D ở dưới");
  assert.ok(L.some((l) => close(num(l, "x1"), xl) && close(num(l, "x2"), xl) && Math.max(num(l, "y1"), num(l, "y2")) > yk) && L.some((l) => close(num(l, "x1"), xr) && close(num(l, "x2"), xr) && Math.max(num(l, "y1"), num(l, "y2")) > yk), "xi lanh: hai đường dóng");
  assert.ok(close((yD - yT) / S, (xr - xl) / D, 1e-6), "xi lanh: S và D vẽ cùng tỉ lệ");
  return { D, S };
};

/* ---------- các câu cần tính ----------
   Mỗi mục: id (ti1, ti2, cn1, cn2: môn, đề), has (đoạn chữ của đề bài), right (tính lại đáp án) hay essay (kiểm tra thang chấm). */
// dữ liệu mẫu cho các câu mà lựa chọn là câu truy vấn hay câu truy vấn đặt trong khung mã (không có bảng trong hình)
const HOA = [{ ten: "hoa", cot: ["MaHoa", "TenHoa", "Gia"], dong: [["H1", "Hồng", 20], ["H2", "Cúc", 15], ["H3", "Lan", 50]] },
  { ten: "donhang", cot: ["MaDon", "MaHoa", "SoLuong"], dong: [["D1", "H2", 3], ["D2", "H1", 2], ["D3", "H3", 15], ["D4", "H2", 20]] }];
const RAP = [{ ten: "phim", cot: ["MaPhim", "TenPhim", "Gio"], dong: [["F1", "Mắt biếc", "19:30"], ["F2", "Đất rừng", "21:00"], ["F3", "Bố già", "19:30"]] },
  { ten: "ve", cot: ["MaVe", "MaPhim", "Ghe"], dong: [["V1", "F1", "C5"], ["V2", "F2", "A1"], ["V3", "F3", "B2"], ["V4", "F1", "A3"], ["V5", "F2", "D4"]] }];
const PHIEU = [{ ten: "phieumuon", cot: ["MaPhieu", "MaHS", "SoNgay"], dong: [["M1", 12, 9], ["M2", 3, 7], ["M3", 8, 4], ["M4", 5, 14], ["M5", 10, 7.5], ["M6", 1, 6]] }];
const KETQUA = [{ ten: "ketqua", cot: ["MaHS", "Mon", "Diem"], dong: [[1, "Hoá học", 8], [2, "Hoá học", 6.5], [3, "Toán", 9], [4, "Hoá học", 7]] }];
const CHECKS = [
  // Tin học, Đề 1
  { id: "ti1", has: "cân nặng của bệnh nhi phải là số dương", right: (q) => { assert.ok(THUOC_TINH.includes("toàn vẹn")); coX(q, "ràng buộc"); return "Tính toàn vẹn"; } },
  { id: "ti1", has: "Chị Mai đã có 14 đơn", right: (q) => { const [n] = so(q.q, "đã có # đơn"); coX(q, vn(n) + " ô", "mâu thuẫn"); return n; } },
  { id: "ti1", has: "thêm trường ghi số tháng bảo hành", right: (q) => { // thêm trường: sửa đổi cấu trúc bảng; tự từ chối giá bán không lớn hơn 0: ràng buộc
    const k = Object.keys(CHUC_NANG).filter((t) => CHUC_NANG[t].includes("tạo lập, sửa đổi cấu trúc") && CHUC_NANG[t].includes("ràng buộc"));
    assert.equal(k.length, 1, "một nhóm chức năng gồm cả sửa cấu trúc và đặt ràng buộc"); coX(q, "sửa cấu trúc", "ràng buộc"); return k[0]; } },
  { id: "ti1", has: "lược đồ cơ sở dữ liệu của một phòng khám thú y", right: (q) => {
    const l = docLuocDo(q.svg), fk = (t) => l.noi.filter((n) => n[0] === t).map((n) => n[1]);
    // bảng nào giữ họ tên chủ; đường liên kết ngắn nhất từ LuotKham tới bảng đó (số bảng phải liên kết)
    const coTen = Object.keys(l.bang).filter((t) => l.bang[t].cot.includes("HoTen")); assert.equal(coTen.length, 1);
    const ke = (t) => l.noi.filter((n) => n[0] === t).map((n) => n[2]).concat(l.noi.filter((n) => n[2] === t).map((n) => n[0]));
    let tang = ["LuotKham"], da = new Set(tang), soBang = 1; while (!tang.includes(coTen[0])) { tang = [...new Set(tang.flatMap(ke))].filter((t) => !da.has(t)); tang.forEach((t) => da.add(t)); soBang++; }
    return yTheo(q, ["MaChu của bảng ThuCung", "LuotKham có hai khoá ngoài", "liên kết cả ba bảng", "cùng giá trị MaTC"], [
      fk("ThuCung").includes("MaChu"), fk("LuotKham").length === 2, soBang === 3, !l.bang.LuotKham.khoa.includes("MaTC")]); } },
  { id: "ti1", has: "Câu lạc bộ cầu lông", essay: (q) => { coThang(q, "mã thành viên", "mã lượt tập", "khoá ngoài", "dư thừa", "mâu thuẫn"); coX(q, "Bài gợi ý", "MaTV", "khoá ngoài"); } },
  { id: "ti1", has: "câu truy vấn nào dùng để cấp quyền cho người dùng", right: () => THANH_PHAN_SQL.DCL[0] },
  { id: "ti1", has: "SELECT, INSERT, DELETE, UPDATE thuộc thành phần nào", right: (q) => { const k = Object.keys(THANH_PHAN_SQL).find((t) => ["SELECT", "INSERT", "DELETE", "UPDATE"].every((c) => THANH_PHAN_SQL[t].includes(c)));
    return q.o.find((o) => o.startsWith(k + " ")); } },
  { id: "ti1", has: "INSERT INTO caythuoc", right: (q) => { const b = [{ ten: "caythuoc", cot: ["Ma", "Ten", "SoLuong"], dong: [["C01", "Bạc hà", 15], ["C02", "Ngải cứu", 8]] }];
    const r = ketQua(b, cauTrongDe(q), "caythuoc"); assert.equal(r.xem.length, 3, "thêm đúng một dòng"); assert.deepEqual(r.xem[2], ["C07", "Sả", 20]);
    return motLuaChon(q, (o) => /^Có thêm một bản ghi/.test(o)); } },
  { id: "ti1", has: "tạo bảng donthuoc", right: (q) => { const cau = docKhungSql(q.svg), t = taoBang(cau), tr = Object.fromEntries(t.truong.map((x) => [x[0], x]));
    assert.equal(t.ten, "donthuoc"); assert.deepEqual(t.ngoai, [["MaBN", "benhnhan", "MaBN"]], "khoá ngoài MaBN tham chiếu bảng benhnhan");
    const [, n] = /^CHAR\((\d+)\)$/.exec(tr.MaDon[1]), [, m] = /^VARCHAR\((\d+)\)$/.exec(tr.TenThuoc[1]);
    assert.ok(/thêm kí tự trống bên phải/.test(KIEU_SQL["CHAR(n)"]) && /không quá n/.test(KIEU_SQL["VARCHAR(n)"]));
    return yTheo(q, ["có bốn trường", "lưu đủ " + n + " kí tự", "dài đúng " + m + " kí tự", "MaBN là khoá chính"], [
      t.truong.length === 4, true, false, tr.MaBN[2] > 0]); } },
  { id: "ti1", has: "Bảng sach trong hình", right: (q) => ketQua(docBangDL(q.svg), cauTrongDe(q)).dong.length },
  { id: "ti1", has: "cửa hàng hoa có bảng hoa(MaHoa, TenHoa, Gia)", right: (q) => { const can = [["D1", "Cúc"], ["D2", "Hồng"], ["D3", "Lan"], ["D4", "Cúc"]];
    return motLuaChon(q, (o) => { const r = chaySql(HOA, o); return !r.loi && giongNhau(r.dong.map((d) => d.join("|")).sort(), can.map((d) => d.join("|")).sort()); }); } },
  { id: "ti1", has: "Bảng lichhen trong hình", right: (q) => ketQua(docBangDL(q.svg), cauTrongDe(q), "lichhen").xem.length },
  { id: "ti1", has: "nhà sách trực tuyến có hai bảng sach và donhang", right: (q) => {
    // quyền của từng tài khoản trên từng bảng (đề bài ghi đúng các câu trong DE); toàn quyền gồm cả DELETE
    const TQ = ["SELECT", "INSERT", "UPDATE", "DELETE"], Q = { khach: { sach: ["SELECT"], donhang: [] }, banhang: { sach: ["SELECT"], donhang: ["SELECT", "INSERT", "UPDATE"] }, quantri: { sach: TQ, donhang: TQ } };
    ["khach có quyền SELECT trên bảng sach", "banhang có quyền SELECT trên cả hai bảng, INSERT và UPDATE trên bảng donhang", "quantri có toàn quyền với mọi bảng"].forEach((s) => assert.ok(q.q.includes(s), "đề bài ghi “" + s + "”"));
    const co = (tk, bang, quyen) => Q[tk][bang].includes(quyen);
    return yTheo(q, ["banhang sửa được giá của một cuốn sách", "dùng tài khoản khach", "xoá một đơn hàng", "tài khoản banhang bị lộ"], [
      co("banhang", "sach", "UPDATE"), !co("khach", "donhang", "SELECT"), Object.keys(Q).filter((t) => co(t, "donhang", "DELETE")).join() === "quantri", co("banhang", "donhang", "UPDATE")]); } },
  // Tin học, Đề 2
  { id: "ti2", has: "Một ngày có 2 400 lượt xe qua trạm", right: (q) => { const [a] = so(q.q, "mỗi xe mất # giây"), [b] = so(q.q, "chỉ mất # giây"), [n] = so(q.q, "có # lượt xe");
    coX(q, vn((a - b) * n) + " giây"); return (a - b) * n / 3600; } },
  { id: "ti2", has: "Bảng xedap trong hình", right: (q) => { const [b] = docBangDL(q.svg), j = (c) => b.cot.indexOf(c);
    q.o.forEach((o) => assert.ok(j(o) >= 0, "lựa chọn là tên một cột của bảng: " + o));
    return motLuaChon(q, (o) => new Set(b.dong.map((d) => d[j(o)])).size === b.dong.length); } },
  { id: "ti2", has: "khách sạn nhỏ", right: (q) => { const bs = docBangDL(q.svg), [, t] = /mang họ tên (\S+?)\?/.exec(q.q);
    return ketQua(bs, `SELECT datphong.MaDP FROM datphong INNER JOIN khach ON datphong.MaKhach = khach.MaKhach WHERE khach.HoTen = '${t}';`).dong.length; } },
  { id: "ti2", has: "trường NgayVaoLam ghi ngày", right: () => Object.keys(KIEU_SQL).find((k) => /^ngày tháng/.test(KIEU_SQL[k])) },
  { id: "ti2", has: "chưa khai báo khoá chính", right: (q) => { const [, b, k] = /Bảng (\w+) đã được tạo.*khoá chính (\w+)/.exec(q.q);
    assert.ok(THANH_PHAN_SQL.DDL.includes("ALTER TABLE")); return motLuaChon(q, (o) => o === `ALTER TABLE ${b} ADD PRIMARY KEY (${k});`); } },
  { id: "ti2", has: "SELECT AVG(Diem) FROM ketqua", right: (q) => { const r = ketQua(KETQUA, cauTrongDe(q)).dong[0][0], d = KETQUA[0].dong.filter((x) => x[1] === "Hoá học").map((x) => x[2]);
    assert.ok(gan(r, sum(d) / d.length), "AVG tính trung bình cộng"); return motLuaChon(q, (o) => /^Trung bình cộng/.test(o)); } },
  { id: "ti2", has: "Cơ sở dữ liệu của một rạp chiếu phim", right: (q) => {
    const cau = docKhungSql(q.svg), r = ketQua(RAP, cau, "ve"), boWhere = ketQua(RAP, cau.split("\n").filter((d) => !/^WHERE/.test(d)).join("\n"));
    const theoTen = [...r.dong].sort((a, b) => a[1].localeCompare(b[1], "vi")), theoGhe = [...r.dong].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    assert.ok(!giongNhau(theoTen, theoGhe), "dữ liệu mẫu: xếp theo tên phim khác xếp theo ghế");
    return yTheo(q, ["số ghế và tên phim", "xoá khỏi bảng ve", "xếp theo tên phim", "Bỏ dòng WHERE"], [
      giongNhau(r.cot, ["Ghe", "TenPhim"]), !giongNhau(r.xem, RAP[1].dong), giongNhau(r.dong, theoTen), boWhere.dong.length === RAP[1].dong.length]); } },
  { id: "ti2", has: "Bảng datsan trong hình", right: (q) => ketQua(docBangDL(q.svg), cauTrongDe(q)).dong.length },
  { id: "ti2", has: "Bảng sanpham trong hình", right: (q) => { const r = ketQua(docBangDL(q.svg), cauTrongDe(q), "sanpham"); return sum(r.xem.map((d) => d[2])); } },
  { id: "ti2", has: "Bảng phieumuon(MaPhieu, MaHS, SoNgay)", right: (q) => { const can = PHIEU[0].dong.filter((d) => d[2] >= 7).sort((a, b) => a[2] - b[2]).map((d) => [d[1]]);
    return motLuaChon(q, (o) => { const r = chaySql(PHIEU, o); return !r.loi && giongNhau(r.dong, can); }); } },
  // Công nghệ, Đề 1
  { id: "cn1", has: "hệ thống cơ khí động lực của xe tải chạy động cơ Diesel", right: (q) => { const k = docSoDoDoc(q.svg), i = k.indexOf("(?)");
    assert.ok(i >= 0 && k.length === HE_CKDL.length, "sơ đồ ba khối có một ô (?)");
    k.forEach((t, j) => assert.ok(j === i || XE_TAI[t] === HE_CKDL[j], "khối “" + t + "” đứng đúng chỗ " + HE_CKDL[j]));
    const dung = q.o.filter((o) => XE_TAI[o] === HE_CKDL[i]); assert.equal(dung.length, 1, "đúng một lựa chọn có vai trò của ô (?)");
    coX(q, HE_CKDL[i].toLowerCase()); return dung[0]; } },
  { id: "cn1", has: "Chi tiết được đánh số (2)", right: (q) => { const so_ = docDongCo(q.svg), [, k] = /đánh số \((\d)\)/.exec(q.q);
    Object.entries(so_).filter(([s]) => s !== k).forEach(([s, t]) => coX(q, "(" + s + ") là " + t)); return chu1(so_[k]); } },
  { id: "cn1", has: "Theo cách bố trí xi lanh", right: (q) => motLuaChon(q, (o) => PHAN_LOAI["cách bố trí xi lanh"].every((t) => o.toLowerCase().includes(t.toLowerCase()))) },
  { id: "cn1", has: "Một chiếc xe máy chạy bằng động cơ xăng 4 kì", right: (q) => { const di = (h) => Object.values(KI_4).filter((k) => k.di === h).length;
    // a: chỉ kì nổ sinh công, hoà khí cháy nhờ tia lửa của bugi (động cơ xăng); b: kì nén; c: số lần pít tông đi lên, đi xuống trong một chu trình; d: kì thải
    return yTheo(q, ["bugi không bật được tia lửa", "Ở kì nén, xu páp thải mở", "pít tông đi lên hai lần và đi xuống hai lần", "Xu páp thải bị kẹt"], [
      Object.values(KI_4).filter((k) => k.sinhCong).length === 1 && KI_4["Kì nổ"].sinhCong === true, KI_4["Kì nén"].thai === "mở", di("lên") === 2 && di("xuống") === 2, KI_4["Kì thải"].thai === "mở"]); } },
  { id: "cn1", has: "cùng công suất có ích 60 kW", right: (q) => { const [N] = so(q.q, "công suất có ích # kW"), [nA] = so(q.q, "A làm việc ở # vòng/phút"), [nB] = so(q.q, "B ở # vòng/phút");
    const k = ME(N, nA) / ME(N, nB); assert.ok(gan(k, 2), "mô men của A gấp đôi của B"); coX(q, "tỉ lệ nghịch"); return "Mô men có ích của A gấp đôi của B"; } },
  { id: "cn1", has: "sơ đồ một xi lanh", right: (q) => { const { D, S } = docXiLanh(q.svg), [pi] = so(q.q, "Lấy π = #"), v = VS(pi, D / 10, S / 10); coX(q, vn(v, 2)); return Math.round(v); } },
  { id: "cn1", has: "thể tích đó chỉ còn 40 cm³", right: (q) => { const [va] = so(q.q, "trên đỉnh pít tông là # cm³"), [vc] = so(q.q, "chỉ còn # cm³"); // ở ĐCD là V_a, ở ĐCT là V_c
    coX(q, "V_a = " + vn(va) + " cm³", "V_c = " + vn(vc) + " cm³"); return EPS(vc, va - vc); } },
  { id: "cn1", has: "5 400 vòng/phút", right: (q) => { const [v] = so(q.q, "chạy ở # vòng/phút"), [t] = so(q.q, "Trong # giây"), [, k] = /xăng (\d kì)/.exec(q.q); coX(q, vn(v / 60 * t) + " vòng"); return v / 60 * t * SINH_CONG_MOI_VONG[k]; } },
  { id: "cn1", has: "quay được 2 400 vòng", right: (q) => so(q.q, "quay được # vòng")[0] * CAM_MOI_VONG_KHUYU },
  { id: "cn1", has: "nước làm mát mới ở khoảng 60 °C", right: (q) => { const [t] = so(q.q, "khoảng # °C"); VAN_HANG_NHIET.forEach(([, s]) => assert.ok(q.o.includes(s), "lựa chọn có trạng thái “" + s + "”"));
    return VAN_HANG_NHIET.find(([d]) => t < d)[1]; } },
  { id: "cn1", has: "xưởng làm khung xe đạp", essay: (q) => { coThang(q, "yếu tố nguy hiểm", "biện pháp", "nguồn gây ô nhiễm"); coX(q, "Bài gợi ý", "buồng kín có lọc khí"); } },
  // Công nghệ, Đề 2
  { id: "cn2", has: "Theo nhiên liệu dùng", right: (q) => motLuaChon(q, (o) => PHAN_LOAI["nhiên liệu"].every((t) => o.toLowerCase().includes(t.toLowerCase()))) },
  { id: "cn2", has: "nó quét qua 385 cm³", right: (q) => { // ở ĐCT khoảng trống trên đỉnh pít tông là V_c; phần pít tông quét qua là V_s
    const [R_] = so(q.q, "trục khuỷu R = # mm"), [vc] = so(q.q, "đỉnh pít tông là # cm³"), [vs] = so(q.q, "nó quét qua # cm³");
    const [a] = so(q.o[0], "buồng cháy của xi lanh là # cm³"), [b] = so(q.o[1], "công tác của xi lanh là # cm³"), [c] = so(q.o[2], "đỉnh pít tông là # cm³"), [d] = so(q.o[3], "pít tông là # mm");
    coX(q, vn(vs) + " + " + vn(vc) + " = " + vn(VA(vc, vs)), "S = 2R = 2 × " + vn(R_) + " = " + vn(HANH_TRINH(R_)));
    return yTheo(q, ["buồng cháy", "công tác", "điểm chết dưới", "Hành trình"], [a === vc, b === vs, c === VA(vc, vs), d === HANH_TRINH(R_)]); } },
  { id: "cn2", has: "Động cơ xăng 4 kì này đang ở kì nào", right: (q) => kiCua(docKi(q.svg)) },
  { id: "cn2", has: "Xi lanh trong hình có tỉ số nén bằng 9", right: (q) => { const { D, S } = docXiLanh(q.svg), [pi] = so(q.q, "Với π = #"), [e] = so(q.q, "tỉ số nén bằng #"), vs = VS(pi, D / 10, S / 10), vc = vs / (e - 1);
    assert.ok(gan(EPS(vc, vs), e)); coX(q, vn(vs, 2), vn(vc, 2)); return Math.round(vc); } },
  { id: "cn2", has: "2 000 g nhiên liệu", right: (q) => { const [N] = so(q.q, "công suất có ích # kW"), [G] = so(q.q, "tiêu thụ # g nhiên liệu mỗi giờ"); return G / N; } },
  { id: "cn2", has: "150 kJ mỗi giây", right: (q) => { const [Q] = so(q.q, "nhiệt lượng # kJ mỗi giây"), [N] = so(q.q, "đo được là # kW"), h = N / Q * 100;
    assert.ok(h >= 15 && h <= 50, "hiệu suất có ích trong khoảng 15 – 50% (Bài 18)"); coX(q, vn(N / Q)); return h; } },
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
const coSql = (q) => /\b(SELECT|INSERT|UPDATE|DELETE|CREATE TABLE|ALTER TABLE)\b/.test([q.q].concat(q.o || []).join(" "));
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || (m === TIN && coSql(q)))
  .forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
{
  const loai = (m, kind) => m.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["bảng dữ liệu", "lược đồ", "khung mã"].forEach((k) => assert.ok(loai(TIN, k) >= 1, "Tin học: có hình " + k));
  ["sơ đồ khối", "cấu tạo động cơ", "kì của động cơ", "xi lanh"].forEach((k) => assert.ok(loai(CN, k) >= 1, "Công nghệ: có hình " + k));
  MON.forEach((m) => m.DE.forEach((id) => assert.ok(m.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình")));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, trừ mã SQL (câu truy vấn trong “…”, lựa chọn là câu truy vấn, giá trị trong '…'),
    // giờ viết 08:30, kiểu dữ liệu 'YYYY-MM-DD' và năm
    if (m === TIN && /^(SELECT|INSERT|UPDATE|DELETE|ALTER|CREATE)\b/.test(s)) return;
    const ngoaiMa = s.replace(/“[^”]*”|'[^']*'|\b\d{1,2}:\d{2}\b/g, " ");
    assert.ok(!/(?<![,\d])\d{5,}/.test(ngoaiMa) && !/(?<![,\d])\d{4}(?![\d ])/.test(ngoaiMa.replace(/\b20\d{2}\b/g, "")) && !/\d\.\d/.test(ngoaiMa), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, toạ, thoả, khoá, thuỷ, hoà, tuỳ, huỷ, khoẻ, luỹ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|tọa|thỏa|khóa|họa|hủy|tùy|khỏe|lũy|hủy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “63 tỉnh”
    assert.ok(!/(?<![\p{L}])(?:huyện|quận|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 10, at + ": đơn vị ngắn"); // “nghìn đồng”: ghi đủ (L73)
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
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book): tên các bài nối bằng “. ”, tên rút gọn (RUT_GON) mà mọi chữ có trong tên
  // các bài, hay tên chương mà các bài của chủ đề thuộc về
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    const chuan = (s) => String(s).replace(/\s+[-–—]\s+/g, " – ").toLowerCase();
    m.BAI.forEach(([t, b, chuong]) => {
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/tin-congnghe10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 10-tin.js,
   12-tin.js (đề thi thử tốt nghiệp có câu lớp 11 về cơ sở dữ liệu, SQL, quản trị cơ sở dữ liệu), 10-congnghe.js, 12-congnghe.js (đề thi thử có câu
   lớp 11 về an toàn lao động, cơ khí động lực, động cơ đốt trong) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số
   hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "trong hình", "sau đây", "dưới đây", "bao nhiêu", "câu truy vấn", "cơ sở dữ liệu", "hệ quản trị", "khoá chính", "khoá ngoài",
    "động cơ đốt trong", "pít tông", "xi lanh", "trục khuỷu", "thanh truyền", "cơ khí động lực", "an toàn lao động"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["10-tin.js", "12-tin.js", "10-congnghe.js", "12-congnghe.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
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
  "một cửa hàng", "của một cửa", "động cơ đốt", "cơ đốt trong", "của động cơ", "trục khuỷu", "pít tông", "cơ khí động", "khí động lực", "sản xuất cơ", "xuất cơ khí"]);
// đã xem (Phiên N11-gk2-tin-congnghe): chữ chung, câu kia không nói tới điều câu này hỏi.
// bugi nêu theo việc bật tia lửa, không nói chỗ lắp trên nắp máy (cn2#13; lượt rà RS11)
const DA_XEM = ["cn1#15 → cn2#13: bugi"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Kết nối tri thức", "Khoa học máy tính", "Tin học ứng dụng", "Công nghệ cơ khí", "Công nghệ chăn nuôi", "Hệ thống thông tin", "Công nghệ phần mềm",
  "Sao Mai", "Hải Âu", "Phượng Đỏ", "Bạch Đằng", "Tài chính ngân hàng"];
// cụm từ chung của môn: tên sách, tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_TIN, ...CHU_DE_CN, "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu",
  "Bảo mật và an toàn hệ cơ sở dữ liệu", "Công việc quản trị cơ sở dữ liệu", "Thực hành tạo và khai thác cơ sở dữ liệu", "Kĩ thuật lập trình", "Giới thiệu các hệ cơ sở dữ liệu",
  "phần chung của hai định hướng", "xem đề cương của trường", "mỗi ý sau đúng hay sai", "Một số câu cần máy tính cầm tay",
  "hệ quản trị cơ sở dữ liệu", "nhà quản trị cơ sở dữ liệu", "quản trị cơ sở dữ liệu", "hệ cơ sở dữ liệu", "cơ sở dữ liệu quan hệ", "cơ sở dữ liệu", "khoá chính", "khoá ngoài",
  "câu truy vấn", "ngôn ngữ truy vấn có cấu trúc", "giao diện lập trình ứng dụng", "ứng dụng toàn cục", "ứng dụng cục bộ", "phần mềm ứng dụng",
  "tính cấu trúc", "tính không dư thừa", "tính độc lập", "tính toàn vẹn", "tính nhất quán", "tính bảo mật và an toàn",
  "Đại cương về động cơ đốt trong", "Nguyên lí làm việc của động cơ đốt trong", "Các cơ cấu trong động cơ đốt trong", "Các hệ thống trong động cơ đốt trong",
  "Khái quát về cơ khí động lực", "Ngành nghề trong lĩnh vực cơ khí động lực", "An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí",
  "động cơ đốt trong", "hệ thống cơ khí động lực", "nguồn động lực", "hệ thống truyền lực", "máy công tác", "điểm chết trên", "điểm chết dưới",
  "thể tích công tác", "thể tích buồng cháy", "thể tích toàn phần", "tỉ số nén", "trục khuỷu", "pít tông", "xi lanh", "thanh truyền", "xu páp", "xéc măng",
  "an toàn lao động", "tai nạn lao động", "bệnh nghề nghiệp", "bảo vệ môi trường", "sản xuất cơ khí"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = [];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có câu
   tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau
   “=”, “≈”, “là”, “bằng”, “được”, “đạt”, “còn”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành
   các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm, chữ trong hình của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. */
// unit ghi đủ “triệu đồng” (L73), chữ của câu kia bắt được “triệu”: coi là cùng đơn vị
const DON_VI = "(?:dòng|ô|giờ|nghìn|cm³|mm|lần|vòng|%|g\\/kW\\.h|kW)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt|còn))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×*/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/\[\]]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc" && /^-?\d+(?:\.\d+)?$/.test(q.o[0])) soDa = [{ v: +q.o[0], u: "" }];
    else if (q.type === "mc") { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x, chuHinh(p.svg)].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u || d.u.startsWith(yy.u + " ")))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
// lời dặn của đề có đáp án của câu nào thì lộ (lời dặn hiện ở màn mở đề)
MON.forEach((m) => m.DE.forEach((id) => { const T = " " + tuCua(bank(id).note).join(" ") + " ";
  m.kho.filter((q) => q.type === "mc").forEach((q) => { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
    [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2 && T.includes(" " + c + " ")).forEach((c) => chuLo.push(`${id} lời dặn → ${ten.get(q)}: ${c}`)); }); }));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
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
// chữ của câu, chữ trong hình và lời dặn của đề chứa câu (mỗi lời dặn so một lần, ở câu đầu của đề)
const chuMoi = (q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : [], tatCa.find((x) => x.src === q.src) === q ? [bank(q.src).note] : []);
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
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả câu riêng của các đề ngẫu nhiên ---------- */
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
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả: không lộ; đáp án bằng chữ có ở câu kia: in ra để xem
  const mai = tim("Chị Mai đã có 14 đơn"), thuVien = tim("Thư viện của một trường lắp cổng đọc thẻ");
  assert.deepEqual(thuLo([mai, gia(thuVien, "Phải sửa được 14 ô.")]), ["14 ô"]);
  assert.deepEqual(thuLo([mai, gia(thuVien, "Có 14 ô trong bảng.")]), []);
  const grant = tim("câu truy vấn nào dùng để cấp quyền cho người dùng"), luu = tim("vẫn chạy khi điện lưới bị cắt đột ngột");
  assert.deepEqual(thuLo([grant, gia(luu, "Dùng GRANT để cấp quyền.")]), ["grant"]);
  // SQL: câu sai cú pháp báo lỗi; chạy đúng thì thay đổi bảng
  assert.ok(chaySql([{ ten: "t", cot: ["a"], dong: [[1]] }], "REMOVE t;").loi, "tự thử: SQL báo lỗi");
  assert.deepEqual(chaySql([{ ten: "t", cot: ["a"], dong: [[1], [2]] }], "DELETE FROM t WHERE a = 1;", "t").xem, [[2]], "tự thử: chạy SQL");
  // khung mã: dòng lùi sai, dòng quá rộng
  const sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const km = tim("tạo bảng donthuoc").svg;
  sai(docKhungSql, km.replace('<text x="28" y="46"', '<text x="12" y="46"'), "khung mã: trường của CREATE TABLE không lùi vào");
  sai(docKhungSql, km.replace(">SoNgay INT,<", ">SoNgay INT, GhiChu VARCHAR(200), NguoiKe VARCHAR(80),<"), "khung mã: dòng quá rộng");
  // bảng: chữ lệch khỏi ô, hàng cao lệch, thiếu tên bảng
  const bg = tim("Bảng sach trong hình").svg;
  sai(docBangDL, bg.replace('x="7" y="66"', 'x="9" y="66"'), "bảng: chữ không căn trái trong ô");
  sai(docBangDL, bg.replace(/<text x="1" y="15" font-size="13" font-weight="700">sach<\/text>/, ""), "bảng: thiếu tên bảng");
  assert.notDeepEqual(docBangDL(bg.replace(">Truyện</text>", ">Khoa học</text>"))[0].dong, docBangDL(bg)[0].dong, "bảng: đổi chữ trong ô thì đọc ra dữ liệu khác");
  // lược đồ: khoá chính không gạch chân, đường nối không chạm khung
  const ld = tim("lược đồ cơ sở dữ liệu của một phòng khám thú y").svg;
  sai(docLuocDo, ld.replace(/<line x1="124" y1="47" x2="[\d.]+" y2="47" stroke="ink" stroke-width="1"\/>/, ""), "lược đồ: khoá chính MaTC không gạch chân");
  sai(docLuocDo, ld.replace('points="116,', 'points="118,'), "lược đồ: đầu đường nối không nằm ở cạnh khung");
  // Công nghệ: số ở vị trí kết quả cùng đơn vị lộ; đáp án bằng chữ có ở câu kia; hình cố ý vẽ sai
  const cam = tim("quay được 2 400 vòng"), nen = tim("thể tích đó chỉ còn 40 cm³"), kiNap = tim("Động cơ xăng 4 kì này đang ở kì nào"), banhDa = tim("giúp động cơ quay đều hơn");
  assert.deepEqual(thuLo([cam, nen]), [], "tự thử: hai câu gốc không lộ");
  assert.deepEqual(thuLo([cam, gia(nen, "Khi đó trục cam quay được 1 200 vòng.")]), ["1 200 vòng"]);
  assert.deepEqual(thuLo([kiNap, gia(banhDa, "Lúc pít tông ở kì nạp.")]), ["kì nạp"]);
  const sd = tim("Ô (?) là bộ phận nào").svg;
  sai(docSoDoDoc, sd.replace('<polygon points="120,67 116,59 124,59" fill="ink"/>', ""), "sơ đồ khối: thiếu mũi tên");
  const dc = tim("Chi tiết được đánh số (2)").svg;
  sai(docDongCo, dc.replace('x2="110" y2="226"', 'x2="118" y2="226"').replace('cx="110" cy="226" r="2.5"', 'cx="118" cy="226" r="2.5"'), "động cơ: chấm chỉ không nằm trên chi tiết nào");
  assert.notDeepEqual(docDongCo(dc.replace(">1</text>", ">5</text>")), docDongCo(dc), "động cơ: đổi số thì đọc ra khác");
  const kn = kiNap.svg;
  assert.equal(kiCua(docKi(kn.replace('x1="94" y1="26" x2="94" y2="74"', 'x1="94" y1="26" x2="94" y2="60"').replace('x1="82" y1="74" x2="106" y2="74"', 'x1="82" y1="60" x2="106" y2="60"'))), "Kì nổ", "kì: đóng xu páp nạp thì thành kì nổ");
  sai(docKi, kn.replace('x1="94" y1="26" x2="94"', 'x1="70" y1="26" x2="70"').replace('x1="82" y1="74" x2="106" y2="74"', 'x1="58" y1="74" x2="82" y2="74"').replace('x="94" y="18"', 'x="70" y="18"'), "kì: xu páp không nằm ở lỗ của nắp máy");
  const xl_ = tim("sơ đồ một xi lanh").svg;
  sai(docXiLanh, xl_.replace(">S = 80 mm<", ">S = 90 mm<"), "xi lanh: đổi số đo mà không vẽ lại");
}

MON.forEach((m) => console.log(`${m.ten} 11 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất + ngắn nhất ở ${m.le} câu nhiều lựa chọn (Đề 1, Đề 2); ` +
  "câu chấm tự động mỗi chủ đề: " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soLanChay + " lần chạy python3.");
console.log("MATH OK");
