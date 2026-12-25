// Kiểm tra ngân hàng Tin học 10 và Công nghệ 10 giữa kì II của Phiên N10-gk2-tin-congnghe (data/banks/10-tin.js, data/banks/10-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/tin-congnghe12-gk2.js (khung mã,
// bộ dò lộ, so sách), tests/tin-congnghe8-ck1.js, tests/tin-congnghe8-gk1.js (bảng kẻ ô, ghi kích thước, mặt bằng), tests/tin12-tn.js (khung mã
// Python, chạy mã bằng python3) và tests/lichsu-diali10-gk2.js (lời dặn, chủ đề, ma trận của khối 10, so gần trùng). Số đề, số câu lấy từ danh
// mục (không ghi cứng).
// Câu có hình, câu trả lời bằng số, câu sắp xếp, câu tự luận và các câu có mã Python nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong
// kho, đúng đề ghi ở id); đáp án tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp; câu tự luận so với thang chấm).
// Tin học (Bài 20–27, Python): mỗi khung mã (hình nền bg viền line, mỗi dòng một chữ cỡ 14 cách đều 20, lùi 16 mỗi bậc khối lệnh, dòng vừa khung)
// đọc lại thành mã Python, kiểm tra cú pháp (ast.parse) rồi chạy bằng python3 để biết chương trình in ra gì; chỗ trống dieu_kien, bieu_thuc thay
// lần lượt bằng từng lựa chọn (đúng một lựa chọn cho kết quả đề hỏi); lựa chọn là một lệnh thì chạy từng lựa chọn (lệnh nào báo lỗi, in ra gì,
// lặp mãi: đếm số bước chạy bằng sys.settrace); ý của câu đúng/sai 4 ý tính bằng cách chạy mã đã sửa theo ý đó. Chỉ dùng lệnh sách dạy: range với
// một hay hai tham số, for, while, break, danh sách (chỉ số, len, del, +, append, insert, remove, clear, in), xâu (chỉ số, len, in, find, split,
// join), hàm (def, return, tham số).
// Công nghệ (Thiết kế và công nghệ, Bài 11–18): đọc lại hình chiếu phối cảnh một điểm tụ (mọi cạnh vuông góc với mặt tranh kéo dài qua một điểm
// F' trên đường tt, mặt trước không biến dạng), hình chiếu trục đo xiên góc cân của khối hộp (mặt trước là hình chữ nhật đúng tỉ lệ dài : cao,
// cạnh theo O'y' nghiêng 45° và dài bằng 0,5 lần chiều rộng theo cùng tỉ lệ vẽ), ba trục đo (góc giữa các trục), quy ước vẽ ren trục (nét của
// đường đỉnh ren, chân ren, giới hạn ren, vòng đỉnh, vòng chân vẽ 3/4 vòng theo TCVN như sách; đường dẫn của số chỉ có chấm ở đầu, chạm đúng một nét, không chồng lên nét khác), khung tên
// (bảng kẻ ô), sơ đồ quy trình thiết kế kĩ thuật như Hình 18.2 (thứ tự bước, ô điều chỉnh thiết kế và các mũi tên quay về), mặt bằng (ghi kích thước, các phòng); hệ số biến
// dạng, góc trục đo, kí hiệu ren, kí hiệu bản vẽ, các bước vẽ hình chiếu trục đo, các bước lập bản vẽ bằng máy tính theo bảng ghi trong script
// (HCTD, NET_REN, KI_HIEU_REN, KI_HIEU_BAN_VE, VE_HCTD, CAD_BUOC, QUY_TRINH; sách in năm 2026).
// Rồi: chữ (dấu thanh kiểu sách “hoá”, “toạ”, “thoả”, “khoá”; số từ 1 000 ngăn hàng nghìn bằng khoảng trắng, trừ mã Python và năm trong xâu;
// dấu phẩy thập phân ngoài mã; không đơn vị hành chính cũ), lời dặn (sách, phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở,
// không ghi “Có lời giải từng câu.”), môn, lịch thi và phạm vi của gk2-l10, mức độ và ma trận 10 – 8 – 7 (chủ đề ghi tên hai bài liền nhau như
// mục lục trong README của cuốn), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý
// không lặp kiểu Đ/S, Tin học ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa
// chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề, không là lựa
// chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết
// một đề cố định thì không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 12-tin.js, 9-tin.js, 12-congnghe.js,
// 8-congnghe.js (cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (số ở vị trí kết quả của câu kia; chuỗi 3 từ của đáp án
// bằng chữ, cả chữ trong hình, in ra với DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình, khung mã tự thử với câu, hình cố ý viết
// sai. Có sách ở ../OnUp-Book thì so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm, gộp tên
// riêng nhiều chữ thành một từ (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng;
// DO_KHO=1 in chuỗi 6 từ). CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/tin-congnghe10-gk2.js → in MATH OK (cần python3; biến môi trường PYTHON đổi lệnh chạy).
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
   BAI: chủ đề và các bài của chủ đề (tên chủ đề là tên các bài nối bằng “. ”, đúng như mục lục trong README của cuốn); NHAC: các ý lời dặn phải
   có (sách, phạm vi, trường học khác phạm vi); CUOI: câu cuối của lời dặn (đề có tự luận thêm “Câu tự luận: tự chấm theo thang.”). */
const CHU_DE_TIN = ["Câu lệnh lặp for. Câu lệnh lặp while", "Kiểu dữ liệu danh sách. Một số lệnh làm việc với dữ liệu danh sách",
  "Xâu kí tự. Một số lệnh làm việc với xâu kí tự", "Hàm trong Python. Tham số của hàm"];
const CHU_DE_CN = ["Hình chiếu trục đo. Hình chiếu phối cảnh", "Biểu diễn quy ước ren. Bản vẽ cơ khí",
  "Bản vẽ xây dựng. Vẽ kĩ thuật với sự trợ giúp của máy tính", "Khái quát về thiết kế kĩ thuật. Quy trình thiết kế kĩ thuật"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-10", ki: "ti", PHAM_VI: "Tin học: Bài 20–27.",
    BAI: [[CHU_DE_TIN[0], [20, 21]], [CHU_DE_TIN[1], [22, 23]], [CHU_DE_TIN[2], [24, 25]], [CHU_DE_TIN[3], [26, 27]]],
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Tin học 10, Chủ đề 5, Bài 20–27)", "Chủ đề ghi theo tên hai bài liền nhau.", "Trường kiểm tra cả Bài 16–19",
      "chỉ kiểm tra đến Bài 25"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-10-thiet-ke-va-cong-nghe", ki: "cn", PHAM_VI: "Công nghệ: Thiết kế và công nghệ Bài 11–18.",
    BAI: [[CHU_DE_CN[0], [11, 12]], [CHU_DE_CN[1], [13, 14]], [CHU_DE_CN[2], [15, 16]], [CHU_DE_CN[3], [17, 18]]],
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Công nghệ 10 – Thiết kế và công nghệ, Bài 11–18)", "Chủ đề ghi theo tên hai bài liền nhau.",
      "Trường học sách Công nghệ 10 – Công nghệ trồng trọt", "chỉ kiểm tra đến Bài 15, Bài 16"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-gk2-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-gk2-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-gk2-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src)), m.ma + ": kho không có câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Giữa kì II · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Giữa kì II · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
});
const [TIN, CN] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì II lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi gk2-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk2-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk2-l10 ghi “" + m.PHAM_VI + "”");
    const [, tu, den] = /Bài (\d+)–(\d+)\.$/.exec(m.PHAM_VI), bai = m.BAI.flatMap((b) => b[1]);
    assert.deepEqual([Math.min(...bai), Math.max(...bai)], [+tu, +den], m.ma + ": chủ đề từ bài đầu đến bài cuối của phạm vi ghi ở gk2-l10");
    for (let b = +tu; b <= +den; b++) assert.ok(bai.includes(b), m.ma + ": Bài " + b + " trong phạm vi mà không có chủ đề");
  });
}

/* ---------- số ----------
   Số trong chữ của đề (ngoài mã Python): hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "dài # mm") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
// ý của câu đúng/sai 4 ý: kiểm tra ý thứ i có chữ khoa[i] (để biết đang tính đúng ý), rồi trả về các giá trị đúng/sai đã tính
const yTheo = (q, khoa, gt) => { khoa.forEach((k, i) => assert.ok(q.o[i].includes(k), "ý " + "abcd"[i] + " cần có “" + k + "”: " + q.o[i])); return gt; };

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const giaiMa = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: giaiMa(m[2]) }));
const num = (a, k) => +a[k];
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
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
const doDai = (l) => Math.hypot(num(l, "x2") - num(l, "x1"), num(l, "y2") - num(l, "y1"));
const dau = (l) => [[num(l, "x1"), num(l, "y1")], [num(l, "x2"), num(l, "y2")]];
const trung = (p, q, e = 0.02) => close(p[0], q[0], e) && close(p[1], q[1], e);
// điểm p nằm trên đoạn thẳng l (sai lệch e đơn vị vẽ)
const tren = (p, l, e = 0.05) => { const [a, b] = dau(l), d = Math.hypot(b[0] - a[0], b[1] - a[1]), t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / d / d;
  return t >= -1e-9 && t <= 1 + 1e-9 && Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / d < e; };
// ba điểm thẳng hàng
const thangHang = (a, b, c, e = 0.05) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / Math.hypot(c[0] - a[0], c[1] - a[1]) < e;
const goc = (u, v) => { const a = Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)); return a * 180 / Math.PI; };
const hcn = (p) => { const d = diem(p), xs = d.map((q) => q[0]), ys = d.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  assert.ok(d.length === 4 && d.every((q) => (close(q[0], x0) || close(q[0], x1)) && (close(q[1], y0) || close(q[1], y1))), "hình chữ nhật có cạnh nằm ngang, thẳng đứng: " + p.points);
  return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0 }; };

/* Hình chiếu phối cảnh một điểm tụ (Công nghệ 10, Bài 12, tr. 72–73): đường chân trời tt là đường nằm ngang nét mảnh màu muted, có chữ “t” ở hai
   đầu; điểm F' (chấm tròn tô ink, có chữ “F'”) nằm trên tt; mặt trước của khối hộp là hình chữ nhật nét liền đậm (polygon, không biến dạng: cạnh
   nằm ngang, thẳng đứng), các cạnh vuông góc với mặt tranh là nét liền đậm từ một đỉnh của mặt trước, kéo dài bằng nét đứt mảnh tới F' (ba điểm
   thẳng hàng); cạnh của mặt sau song song với cạnh của mặt trước. Trả về { diemTu, matTruoc: "không biến dạng" }. */
const docPhoiCanh = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "phối cảnh");
  const L = tags(svg, "line"), TX = texts(svg), C = tags(svg, "circle"), P = tags(svg, "polygon");
  kiemChu(svg, TX);
  const tt = L.filter((l) => l.stroke === "muted" && close(num(l, "y1"), num(l, "y2")));
  assert.equal(tt.length, 1, "phối cảnh: một đường chân trời nằm ngang"); const yt = num(tt[0], "y1");
  assert.equal(TX.filter((t) => t.t === "t" && Math.abs(+t.y - yt) < 10).length, 2, "phối cảnh: hai đầu đường tt có chữ t");
  const dtu = C.filter((c) => c.fill === "ink"); assert.equal(dtu.length, 1, "phối cảnh: một điểm tụ");
  const F = [num(dtu[0], "cx"), num(dtu[0], "cy")]; assert.ok(tren(F, tt[0]), "phối cảnh: điểm tụ nằm trên đường chân trời");
  assert.ok(TX.some((t) => t.t === "F'" && Math.hypot(+t.x - F[0], +t.y - F[1]) < 16), "phối cảnh: điểm tụ có chữ F'");
  assert.equal(P.length, 1, "phối cảnh: mặt trước là một hình chữ nhật"); const T = hcn(P[0]);
  assert.ok(P[0].stroke === "ink" && P[0]["stroke-width"] === "2" && P[0].fill === "none", "phối cảnh: mặt trước nét liền đậm");
  const dam = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "2" && !l["stroke-dasharray"]), dut = L.filter((l) => l["stroke-dasharray"]);
  const dinh = [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]];
  const lui = dam.filter((l) => dinh.some((p) => trung(p, dau(l)[0])));
  assert.ok(lui.length >= 2 && dut.length === lui.length, "phối cảnh: mỗi cạnh vuông góc với mặt tranh kéo dài bằng một nét đứt");
  lui.forEach((l) => { const [a, b] = dau(l), d = dut.filter((x) => trung(dau(x)[0], b));
    assert.ok(d.length === 1 && trung(dau(d[0])[1], F) && thangHang(a, b, F), "phối cảnh: cạnh và đường kéo dài của nó đi qua điểm tụ F'");
    assert.ok(d[0]["stroke-width"] === "1", "phối cảnh: đường kéo dài nét mảnh"); });
  // mặt sau: các cạnh nối đầu của các cạnh lùi, song song với cạnh của mặt trước
  const sau = dam.filter((l) => !lui.includes(l));
  sau.forEach((l) => { const [a, b] = dau(l); assert.ok(close(a[0], b[0], 0.02) || close(a[1], b[1], 0.02), "phối cảnh: cạnh mặt sau song song với cạnh mặt trước");
    assert.ok([a, b].every((p) => lui.some((x) => trung(dau(x)[1], p))), "phối cảnh: cạnh mặt sau nối đầu các cạnh lùi"); });
  assert.equal(dam.length, lui.length + sau.length);
  const tu = new Set(dut.map((x) => dau(x)[1].map((v) => v.toFixed(1)).join(","))).size;
  return { diemTu: tu, matTruoc: "không biến dạng" };
};

/* Hình chiếu trục đo xiên góc cân của khối hộp (Công nghệ 10, Bài 11, tr. 67–69): mặt trước (song song với xOz) là hình chữ nhật nét liền đậm
   (polygon), ba cạnh theo O'y' là nét liền đậm từ ba đỉnh của mặt trước, cùng nghiêng 45° (dx = −dy), dài bằng nhau; hai cạnh còn thấy của mặt sau
   song song, dài bằng cạnh của mặt trước. Trả về { dai, cao, rong } (đơn vị vẽ: cạnh theo O'x', O'z', O'y'). */
const docHopXien = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "trục đo xiên góc cân");
  const P = tags(svg, "polygon"), L = tags(svg, "line");
  assert.ok(P.length === 1 && P[0].stroke === "ink" && P[0]["stroke-width"] === "2", "hộp: mặt trước là một hình chữ nhật nét liền đậm");
  const T = hcn(P[0]);
  assert.ok(L.length === 5 && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "2" && !l["stroke-dasharray"]), "hộp: năm cạnh thấy còn lại nét liền đậm");
  const dinh = [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1]];
  const xien = L.filter((l) => dinh.some((p) => trung(p, dau(l)[0])));
  assert.equal(xien.length, 3, "hộp: ba cạnh theo O'y' đi từ ba đỉnh thấy của mặt trước");
  xien.forEach((l) => { const dx = num(l, "x2") - num(l, "x1"), dy = num(l, "y2") - num(l, "y1"); assert.ok(dx > 0 && close(dx, -dy, 0.02), "hộp: cạnh theo O'y' nghiêng 45° (góc với O'x', O'z' là 135°)"); });
  const d = doDai(xien[0]); assert.ok(xien.every((l) => close(doDai(l), d, 0.05)), "hộp: các cạnh theo O'y' dài bằng nhau");
  const sau = L.filter((l) => !xien.includes(l)), dauXien = xien.map((l) => dau(l)[1]);
  assert.ok(sau.length === 2 && sau.every((l) => dau(l).every((p) => dauXien.some((q) => trung(p, q)))), "hộp: hai cạnh của mặt sau nối đầu các cạnh theo O'y'");
  assert.ok(sau.some((l) => close(num(l, "y1"), num(l, "y2")) && close(doDai(l), T.w, 0.05)) && sau.some((l) => close(num(l, "x1"), num(l, "x2")) && close(doDai(l), T.h, 0.05)), "hộp: mặt sau bằng mặt trước");
  return { dai: T.w, cao: T.h, rong: d };
};

/* Ba trục đo (Công nghệ 10, Bài 11, Hình 11.5, 11.10): ba đoạn nét liền đậm từ chung một điểm O' (chấm tròn), chữ x', y', z' ở gần đầu kia của
   mỗi đoạn, chữ O' gần O'. Trả về góc (độ) giữa từng cặp trục { xy, yz, zx }. */
const docHeTruc = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "ba trục đo");
  const L = tags(svg, "line"), C = tags(svg, "circle"), TX = texts(svg);
  kiemChu(svg, TX);
  assert.ok(C.length === 1 && L.length === 3, "ba trục đo: một gốc O', ba trục");
  const O = [num(C[0], "cx"), num(C[0], "cy")];
  assert.ok(TX.some((t) => t.t === "O'" && Math.hypot(+t.x - O[0], +t.y - O[1]) < 16), "ba trục đo: gốc có chữ O'");
  const truc = {};
  L.forEach((l) => { assert.ok(trung(dau(l)[0], O) && l["stroke-width"] === "2", "ba trục đo: trục đi từ O', nét liền đậm");
    const E = dau(l)[1], gan_ = [...TX].sort((a, b) => Math.hypot(+a.x - E[0], +a.y - E[1]) - Math.hypot(+b.x - E[0], +b.y - E[1]))[0];
    assert.ok(/^[xyz]'$/.test(gan_.t) && Math.hypot(+gan_.x - E[0], +gan_.y - E[1]) < 20, "ba trục đo: đầu trục có chữ x', y', z'");
    truc[gan_.t[0]] = [E[0] - O[0], E[1] - O[1]]; });
  assert.deepEqual(Object.keys(truc).sort(), ["x", "y", "z"], "ba trục đo: đủ x', y', z'");
  assert.ok(Math.abs(truc.z[0]) < 0.02 && truc.z[1] < 0, "ba trục đo: O'z' thẳng đứng hướng lên");
  return { xy: goc(truc.x, truc.y), yz: goc(truc.y, truc.z), zx: goc(truc.z, truc.x) };
};

/* Ren trục (Công nghệ 10, Bài 13, tr. 76–77; TCVN 5907:1995): hình chiếu đứng của đoạn trục (đường tâm nét gạch chấm màu muted) và hình chiếu
   cạnh (vòng tròn). Đường đỉnh ren: đoạn nằm ngang nét liền đậm cách tâm một bán kính đỉnh R; đường chân ren: đoạn nằm ngang nét liền mảnh cách tâm
   bán kính chân r < R, chỉ dài hết phần có ren; giới hạn ren: đoạn thẳng đứng nét liền đậm ở chỗ đường chân ren kết thúc; vòng đỉnh ren: đường tròn
   bán kính R nét liền đậm; vòng chân ren: cung bán kính r nét liền mảnh hở khoảng 1/4 vòng (vẽ 3/4 vòng). Số chỉ là chữ số trong một vòng tròn nhỏ
   (bán kính 9, nét mảnh); đường dẫn là nét mảnh đi từ mép vòng tròn đó tới đúng một nét của hình, đầu đường dẫn có chấm tròn tô ink (bán kính 2)
   để biết chỉ vào nét nào khi phải cắt qua nét khác; đường dẫn không chồng lên nét nào. Trả về { số: { loai, net, cung } }. */
const NET = (e) => (e["stroke-dasharray"] ? "đứt" : "liền") + " " + (e["stroke-width"] === "2" ? "đậm" : e["stroke-width"] === "1" ? "mảnh" : "?");
const docRen = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "ren");
  const L = tags(svg, "line"), C = tags(svg, "circle"), PA = tags(svg, "path"), TX = texts(svg);
  kiemChu(svg, TX);
  const tam = L.filter((l) => l.stroke === "muted" && l["stroke-dasharray"] === "12 3 2 3");
  const truc = tam.filter((l) => close(num(l, "y1"), num(l, "y2"))); assert.ok(truc.length >= 1, "ren: có đường tâm nằm ngang");
  const yc = num(truc[0], "y1"); assert.ok(truc.every((l) => close(num(l, "y1"), yc)), "ren: các đường tâm ngang cùng một trục");
  const so = C.filter((c) => close(num(c, "r"), 9)), cham = C.filter((c) => close(num(c, "r"), 2)), vong = C.filter((c) => !so.includes(c) && !cham.includes(c));
  assert.ok(cham.every((c) => c.fill === "ink"), "ren: chấm ở đầu đường dẫn tô ink");
  assert.equal(vong.length, 1, "ren: hình chiếu cạnh có một vòng đỉnh ren"); assert.ok(close(num(vong[0], "cy"), yc), "ren: hình chiếu cạnh cùng trục");
  const O = [num(vong[0], "cx"), num(vong[0], "cy")], Rr = num(vong[0], "r");
  assert.ok(tam.some((l) => close(num(l, "x1"), O[0]) && close(num(l, "x2"), O[0])), "ren: hình chiếu cạnh có đường tâm thẳng đứng");
  assert.equal(PA.length, 1, "ren: một cung vòng chân ren");
  const m = /^M ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) ([01]) ([\d.]+) ([\d.]+)$/.exec(PA[0].d); assert.ok(m, "ren: vòng chân ren là một cung tròn: " + PA[0].d);
  const [x0, y0, ra, rb, lon, chieu, x1, y1] = m.slice(1).map(Number), r = ra;
  assert.ok(ra === rb && close(Math.hypot(x0 - O[0], y0 - O[1]), r, 0.02) && close(Math.hypot(x1 - O[0], y1 - O[1]), r, 0.02), "ren: cung có tâm ở tâm hình chiếu cạnh");
  const g0 = Math.atan2(y0 - O[1], x0 - O[0]) * 180 / Math.PI, g1 = Math.atan2(y1 - O[1], x1 - O[0]) * 180 / Math.PI;
  const cung = ((((chieu ? g1 - g0 : g0 - g1) % 360) + 360) % 360);
  assert.equal(lon, cung > 180 ? 1 : 0, "ren: cờ cung lớn khớp số đo cung");
  const trenCung = (p) => { if (!close(Math.hypot(p[0] - O[0], p[1] - O[1]), r, 0.05)) return false; const g = Math.atan2(p[1] - O[1], p[0] - O[0]) * 180 / Math.PI;
    const d = ((((chieu ? g - g0 : g0 - g) % 360) + 360) % 360); return d <= cung + 1e-6; };
  const ve = L.filter((l) => l.stroke === "ink"), so_ = so.map((c) => { const t = TX.filter((x) => x["text-anchor"] === "middle" && close(+x.x, num(c, "cx")) && Math.abs(+x.y - num(c, "cy") - 4.5) < 0.05 && /^\d$/.test(x.t));
    assert.equal(t.length, 1, "ren: mỗi vòng tròn nhỏ có một chữ số"); return { n: +t[0].t, c: [num(c, "cx"), num(c, "cy")] }; });
  const dan = so_.map((s) => { const d = ve.filter((l) => l["stroke-width"] === "1" && close(Math.hypot(num(l, "x1") - s.c[0], num(l, "y1") - s.c[1]), 9, 0.05));
    assert.equal(d.length, 1, "ren: số " + s.n + " có một đường dẫn đi từ mép vòng tròn"); return { n: s.n, l: d[0] }; });
  const net = ve.filter((l) => !dan.some((d) => d.l === l));
  const ngang = net.filter((l) => close(num(l, "y1"), num(l, "y2"))), dung = net.filter((l) => close(num(l, "x1"), num(l, "x2")));
  assert.equal(ngang.length + dung.length, net.length, "ren: các nét nằm ngang hay thẳng đứng");
  const dinh = ngang.filter((l) => close(Math.abs(num(l, "y1") - yc), Rr, 0.02)), chan = ngang.filter((l) => close(Math.abs(num(l, "y1") - yc), r, 0.02));
  assert.ok(dinh.length === 2 && chan.length === 2 && dinh.length + chan.length === ngang.length && r < Rr, "ren: hai đường đỉnh ren (bán kính R), hai đường chân ren (bán kính r < R)");
  const cuoi = Math.max(...chan.map((l) => Math.max(num(l, "x1"), num(l, "x2"))));
  const gioiHan = dung.filter((l) => close(num(l, "x1"), cuoi));
  assert.equal(gioiHan.length, 1, "ren: một đường giới hạn ren ở chỗ đường chân ren kết thúc");
  const LOAI = [["đỉnh ren", dinh], ["chân ren", chan], ["giới hạn ren", gioiHan]];
  LOAI.forEach(([k, ds]) => ds.forEach((l) => assert.equal(NET(l), NET_REN[k], "ren: " + k + " vẽ nét " + NET_REN[k])));
  assert.equal(NET(vong[0]), NET_REN["vòng đỉnh ren"], "ren: vòng đỉnh ren vẽ nét " + NET_REN["vòng đỉnh ren"]);
  assert.equal(NET(PA[0]), NET_REN["vòng chân ren"], "ren: vòng chân ren vẽ nét " + NET_REN["vòng chân ren"]);
  assert.ok(Math.abs(cung - 270) < 1, "ren: vòng chân ren vẽ khoảng 3/4 vòng");
  const out = {};
  assert.equal(cham.length, dan.length, "ren: mỗi đường dẫn một chấm ở đầu");
  const giua = (l, t) => { const [a, b] = dau(l); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  dan.forEach(({ n, l }) => { const P = dau(l)[1], k = [];
    assert.ok(cham.some((c) => trung([num(c, "cx"), num(c, "cy")], P)), "ren: đầu đường dẫn của số " + n + " có chấm");
    assert.ok(!L.some((x) => x !== l && [0.2, 0.4, 0.6, 0.8].filter((t) => tren(giua(l, t), x, 0.5)).length >= 2), "ren: đường dẫn của số " + n + " chồng lên một nét khác");
    LOAI.forEach(([t, ds]) => ds.forEach((x) => tren(P, x) && k.push({ loai: t, net: NET_REN[t] })));
    if (close(Math.hypot(P[0] - O[0], P[1] - O[1]), Rr, 0.05)) k.push({ loai: "vòng đỉnh ren", net: NET_REN["vòng đỉnh ren"] });
    if (trenCung(P)) k.push({ loai: "vòng chân ren", net: NET_REN["vòng chân ren"], cung });
    assert.equal(k.length, 1, "ren: đường dẫn của số " + n + " chạm đúng một nét"); out[n] = k[0]; });
  return out;
};

/* Bảng kẻ ô (khung tên; như tests/tin-congnghe8-gk1.js): đường kẻ mảnh tô ink nằm ngang (kẻ hết bề rộng) hay thẳng đứng (kẻ hết chiều cao), các
   hàng cao bằng nhau; mỗi ô một chữ căn trái cách mép trái ô 6, cách mép trên 18, vừa ô; nhiều nhất một hàng chữ đậm. Trả về { o, hang, cot }. */
const docBang = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "bảng");
  assert.ok(khung(svg).w <= 320, "bảng rộng không quá 320");
  const L = tags(svg, "line"), TX = texts(svg);
  assert.ok(L.length && L.every((l) => l.stroke === "ink" && l["stroke-width"] === "1"), "bảng: đường kẻ mảnh tô ink");
  const ngang = L.filter((l) => num(l, "y1") === num(l, "y2")), doc = L.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.equal(ngang.length + doc.length, L.length, "bảng: đường kẻ nằm ngang hoặc thẳng đứng");
  const ys = ngang.map((l) => num(l, "y1")).sort((a, b) => a - b), xs = doc.map((l) => num(l, "x1")).sort((a, b) => a - b);
  ngang.forEach((l) => assert.ok(num(l, "x1") === xs[0] && num(l, "x2") === xs[xs.length - 1], "bảng: đường ngang kẻ hết bề rộng"));
  doc.forEach((l) => assert.ok(num(l, "y1") === ys[0] && num(l, "y2") === ys[ys.length - 1], "bảng: đường dọc kẻ hết chiều cao"));
  ys.forEach((y, i) => i > 1 && assert.equal(y - ys[i - 1], ys[1] - ys[0], "bảng: các hàng cao bằng nhau"));
  const o = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1).fill("")), dam = new Set();
  TX.forEach((t) => {
    coChu(t);
    const c = xs.findIndex((x) => close(+t.x, x + 6)), r = ys.findIndex((y) => close(+t.y, y + 18));
    assert.ok(c >= 0 && c < xs.length - 1 && r >= 0 && r < ys.length - 1 && !t["text-anchor"], "chữ căn trái trong một ô: " + t.t);
    assert.ok(o[r][c] === "" && rong(t) <= xs[c + 1] - xs[c] - 10, "mỗi ô một chữ, chữ vừa ô: " + t.t);
    o[r][c] = t.t; if (t["font-weight"] === "700") dam.add(r);
  });
  assert.ok(dam.size <= 1, "bảng: nhiều nhất một hàng chữ đậm");
  return { o, hang: ys.length - 1, cot: xs.length - 1 };
};

/* Sơ đồ quy trình thiết kế kĩ thuật như Hình 18.2 (Công nghệ 10, Bài 18, tr. 105): các bước xếp một cột từ trên xuống (hình chữ nhật nét ink,
   không tô; bước kiểm chứng là hình thoi), chữ của bước căn giữa bên trong (một hay hai dòng); mũi tên liền (đoạn thẳng đứng và tam giác tô ink,
   đỉnh đầu tiên của tam giác là mũi) nối đáy bước trước với đỉnh bước sau. Ô điều chỉnh thiết kế (hình chữ nhật) ở bên phải cột; mỗi đường nét đứt
   (line, polyline có stroke-dasharray) kết thúc ở đáy một tam giác: đường đi từ đỉnh phải của hình thoi vào đáy ô bên phải; các đường đi từ cạnh
   của ô bên phải (hay rẽ nhánh từ một đường đi từ ô đó) quay về cạnh phải của một bước hay về đoạn mũi tên đi vào hình thoi.
   Trả về { buoc: [chữ của từng bước], phai: chữ ô bên phải, vao: bước có đường đi vào ô bên phải, quayVe: [nơi các đường từ ô bên phải quay về,
   từ trên xuống] }. */
const docSoDo = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "sơ đồ");
  const RC = tags(svg, "rect"), TX = texts(svg), L = tags(svg, "line"), PG = tags(svg, "polygon"), PL = tags(svg, "polyline");
  kiemChu(svg, TX);
  assert.ok(RC.concat(PL).every((r) => r.stroke === "ink" && r.fill === "none"), "sơ đồ: ô, đường gấp khúc nét ink, không tô");
  assert.ok(PL.every((p) => p["stroke-dasharray"]), "sơ đồ: đường gấp khúc là đường quay lại, nét đứt");
  const tg = PG.filter((p) => diem(p).length === 3), thoi = PG.filter((p) => diem(p).length === 4);
  assert.ok(tg.every((p) => p.fill === "ink"), "sơ đồ: đầu mũi tên tô ink");
  assert.equal(thoi.length, 1, "sơ đồ: bước kiểm chứng là một hình thoi");
  const d4 = diem(thoi[0]), xs = d4.map((p) => p[0]), ys = d4.map((p) => p[1]);
  const th = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), thoi: true };
  const xm = th.x + th.w / 2, cy = th.y + th.h / 2;
  assert.ok(thoi[0].stroke === "ink" && thoi[0].fill === "none" && [[xm, th.y], [th.x + th.w, cy], [xm, th.y + th.h], [th.x, cy]].every((p, k) => trung(p, d4[k])),
    "sơ đồ: hình thoi nét ink, bốn đỉnh ở giữa bốn cạnh của hình bao");
  const o = RC.map((r) => ({ x: num(r, "x"), y: num(r, "y"), w: num(r, "width"), h: num(r, "height") })), cungCot = (b) => close(b.x, th.x) && close(b.w, th.w);
  const cot = o.filter(cungCot).concat([th]).sort((a, b) => a.y - b.y), phai = o.filter((b) => !cungCot(b));
  assert.equal(phai.length, 1, "sơ đồ: một ô bên phải cột các bước"); const P = phai[0];
  assert.ok(P.x > th.x + th.w + 10, "sơ đồ: ô bên phải tách khỏi cột các bước");
  const trongO = (t, b) => +t.x > b.x && +t.x < b.x + b.w && +t.y > b.y && +t.y < b.y + b.h;
  const chuO = (b) => { const t = TX.filter((x) => trongO(x, b)).sort((p, q) => +p.y - +q.y);
    assert.ok(t.length >= 1 && t.every((x) => x["text-anchor"] === "middle" && close(+x.x, b.x + b.w / 2)), "sơ đồ: chữ của ô căn giữa");
    t.forEach((x) => { const h = hop(x);
      assert.ok(b.thoi ? [[h[0], h[2]], [h[1], h[2]], [h[0], h[3]], [h[1], h[3]]].every(([px, py]) => Math.abs(px - xm) / (th.w / 2) + Math.abs(py - cy) / (th.h / 2) < 1)
        : h[0] > b.x + 3 && h[1] < b.x + b.w - 3 && h[2] > b.y && h[3] < b.y + b.h, "sơ đồ: chữ nằm trong ô: " + x.t); });
    return t.map((x) => x.t).join(" "); };
  const buoc = cot.map(chuO);
  assert.ok(TX.every((t) => cot.some((b) => trongO(t, b)) || trongO(t, P)), "sơ đồ: mọi chữ nằm trong một ô");
  const tip = (p) => diem(p)[0], day = (p) => { const d = diem(p); return [(d[1][0] + d[2][0]) / 2, (d[1][1] + d[2][1]) / 2]; };
  const lien = L.filter((l) => !l["stroke-dasharray"]), kt = cot.indexOf(th);
  assert.ok(lien.every((l) => close(num(l, "x1"), xm) && close(num(l, "x2"), xm)), "sơ đồ: mũi tên liền chỉ đi xuống giữa cột");
  for (let i = 0; i + 1 < cot.length; i++) {
    const mui = lien.filter((l) => close(num(l, "y1"), cot[i].y + cot[i].h));
    assert.equal(mui.length, 1, "sơ đồ: mũi tên đi xuống từ bước " + (i + 1));
    const ye = num(mui[0], "y2"); // đoạn thẳng dừng trong đầu mũi tên (giữa đáy và mũi)
    assert.ok(tg.some((p) => trung(tip(p), [xm, cot[i + 1].y]) && close(day(p)[0], xm) && ye >= day(p)[1] - 0.05 && ye < tip(p)[1]), "sơ đồ: mũi tên từ bước " + (i + 1) + " chạm đỉnh bước " + (i + 2));
  }
  // đường nét đứt: dãy điểm, điểm cuối là đáy một tam giác; nơi mũi của tam giác chạm vào
  const net = L.filter((l) => l["stroke-dasharray"]).map(dau).concat(PL.map(diem));
  const tren_ = (p, a, b) => tren(p, { x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
  const trenDuong = (p, ds) => ds.some((q, k) => k + 1 < ds.length && tren_(p, q, ds[k + 1]));
  const vienP = [[P.x, P.y], [P.x + P.w, P.y], [P.x + P.w, P.y + P.h], [P.x, P.y + P.h], [P.x, P.y]];
  const noi = (p) => {
    const i = cot.findIndex((b) => !b.thoi && close(p[0], b.x + b.w) && close(p[1], b.y + b.h / 2));
    if (i >= 0) return buoc[i];
    if (close(p[0], xm) && p[1] > cot[kt - 1].y + cot[kt - 1].h && p[1] < th.y) return "kiểm chứng lại";
    if (close(p[0], P.x + P.w / 2) && close(p[1], P.y + P.h)) return "ô bên phải";
    return null; };
  const duong = net.map((ds) => { const m = tg.find((p) => trung(day(p), ds[ds.length - 1]));
    assert.ok(m, "sơ đồ: đường nét đứt kết thúc ở đáy một đầu mũi tên");
    const den = noi(tip(m)); assert.ok(den, "sơ đồ: mũi tên nét đứt chạm cạnh phải một bước, đáy ô bên phải hay mũi tên vào bước kiểm chứng");
    return { ds, den, y: tip(m)[1], tuPhai: trenDuong(ds[0], vienP), tuThoi: trung(ds[0], [th.x + th.w, cy]) }; });
  let vao = null; const quayVe = [];
  duong.forEach((d) => {
    if (d.den === "ô bên phải") { assert.ok(d.tuThoi && vao === null, "sơ đồ: một đường vào ô bên phải, đi từ đỉnh phải của hình thoi"); vao = buoc[kt]; return; }
    assert.ok(d.tuPhai || duong.some((k) => k !== d && k.tuPhai && trenDuong(d.ds[0], k.ds)), "sơ đồ: đường quay về đi từ ô bên phải hay rẽ nhánh từ đường đó");
    quayVe.push(d); });
  return { buoc, phai: chuO(P), vao, quayVe: quayVe.sort((a, b) => a.y - b.y).map((d) => d.den) };
};

/* Ghi kích thước, mặt bằng (Công nghệ 8, tr. 8–9, 29; chép từ tests/tin-congnghe8-gk1.js): nét kích thước mảnh tô ink, mũi tên tam giác tô ink;
   đường kích thước nằm ngang hay thẳng đứng, đường gióng vượt quá 3; giá trị ở giữa phía trên hay bên trái; cùng một tỉ lệ. Các phòng là hình chữ
   nhật nét đậm (rect, stroke-width 3) xếp kín theo lưới, tên phòng ở giữa phòng; dãy kích thước phía trên ghi bề rộng từng cột, bên trái chiều sâu
   từng hàng. Trả về { phong: [{ ten, dai, rong }] } (milimét). */
const docKichThuoc = (svg) => {
  const L = tags(svg, "line"), P = tags(svg, "polygon"), TX = texts(svg);
  const mui = P.filter((p) => p.fill === "ink" && p.points.trim().split(/\s+/).length === 3).map((p) => {
    const d = diem(p);
    const i = d.findIndex((q, k) => { const [u, v] = d.filter((_, j) => j !== k); return close(Math.hypot(u[0] - q[0], u[1] - q[1]), Math.hypot(v[0] - q[0], v[1] - q[1]), 0.05) && Math.hypot(u[0] - v[0], u[1] - v[1]) < 6; });
    assert.ok(i >= 0, "mũi tên là tam giác cân nhọn: " + p.points); return d[i];
  });
  const la = (p, x, y) => close(p[0], x, 0.02) && close(p[1], y, 0.02);
  const mong = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1");
  const dk = mong.filter((l) => mui.some((p) => la(p, num(l, "x1"), num(l, "y1"))) && mui.some((p) => la(p, num(l, "x2"), num(l, "y2"))));
  const dung = new Set(dk);
  const kt = dk.map((l) => {
    const x1 = num(l, "x1"), y1 = num(l, "y1"), x2 = num(l, "x2"), y2 = num(l, "y2"), ngang = y1 === y2;
    assert.ok(ngang || x1 === x2, "đường kích thước nằm ngang hay thẳng đứng");
    const len = Math.hypot(x2 - x1, y2 - y1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const t = TX.filter((t) => (ngang ? t["text-anchor"] === "middle" && close(+t.x, mx, 0.02) && close(+t.y, y1 - 4, 0.02)
      : close(+t.y, my + 4.5, 0.02) && t["text-anchor"] === "end" && close(+t.x, x1 - 5, 0.02)));
    assert.equal(t.length, 1, "mỗi đường kích thước một giá trị đặt đúng chỗ");
    const m = t[0].t.match(/^(\d{1,3}(?: \d{3})*)$/); assert.ok(m, "giá trị kích thước là số, từ 1 000 ngăn hàng nghìn: " + t[0].t);
    [[x1, y1], [x2, y2]].forEach(([x, y]) => {
      const g = mong.filter((k) => !dk.includes(k) && (ngang ? num(k, "x1") === x && num(k, "x2") === x && Math.min(num(k, "y1"), num(k, "y2")) <= y && Math.max(num(k, "y1"), num(k, "y2")) >= y
        : num(k, "y1") === y && num(k, "y2") === y && Math.min(num(k, "x1"), num(k, "x2")) <= x && Math.max(num(k, "x1"), num(k, "x2")) >= x));
      assert.equal(g.length, 1, "mỗi đầu đường kích thước có một đường gióng: " + t[0].t);
      const vuot = ngang ? Math.min(Math.abs(num(g[0], "y1") - y), Math.abs(num(g[0], "y2") - y)) : Math.min(Math.abs(num(g[0], "x1") - x), Math.abs(num(g[0], "x2") - x));
      assert.ok(close(vuot, 3, 0.02), "đường gióng vượt quá đường kích thước 3 đơn vị vẽ: " + t[0].t);
      dung.add(g[0]);
    });
    return { v: +m[1].replace(/ /g, ""), huong: ngang ? "ngang" : "đứng", a: [x1, y1], b: [x2, y2], len, chu: t[0].t };
  });
  assert.ok(kt.length >= 1, "hình có kích thước");
  const mm = kt[0].v / kt[0].len;
  kt.forEach((k) => assert.ok(close(k.v / k.len, mm, 1e-6), "mọi giá trị kích thước cùng một tỉ lệ vẽ: " + k.chu));
  assert.equal(mui.length, 2 * kt.length, "không có mũi tên thừa");
  assert.equal(mong.filter((l) => !dung.has(l)).length, 0, "không có nét mảnh tô ink thừa");
  return { kt, mm };
};
const docMatBang = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "mặt bằng");
  assert.ok(khung(svg).w <= 320, "mặt bằng rộng không quá 320");
  const RC = tags(svg, "rect"), TX = texts(svg), K = docKichThuoc(svg);
  kiemChu(svg, TX);
  assert.ok(RC.length >= 2 && RC.every((r) => r.stroke === "ink" && r["stroke-width"] === "3" && r.fill === "none"), "các phòng là hình chữ nhật nét đậm");
  const xs = [...new Set(RC.flatMap((r) => [num(r, "x"), num(r, "x") + num(r, "width")].map((v) => Math.round(v * 100) / 100)))].sort((a, b) => a - b);
  const ys = [...new Set(RC.flatMap((r) => [num(r, "y"), num(r, "y") + num(r, "height")].map((v) => Math.round(v * 100) / 100)))].sort((a, b) => a - b);
  assert.equal(RC.length, (xs.length - 1) * (ys.length - 1), "các phòng xếp kín theo lưới");
  const tr = K.kt.filter((k) => k.huong === "ngang").sort((a, b) => a.a[0] - b.a[0]), tg = K.kt.filter((k) => k.huong === "đứng").sort((a, b) => a.a[1] - b.a[1]);
  assert.ok(tr.length === xs.length - 1 && tr.every((k, i) => close(k.a[0], xs[i], 0.02) && close(k.b[0], xs[i + 1], 0.02) && k.a[1] < ys[0]), "dãy kích thước phía trên ghi bề rộng từng cột");
  assert.ok(tg.length === ys.length - 1 && tg.every((k, i) => close(k.a[1], ys[i], 0.02) && close(k.b[1], ys[i + 1], 0.02) && k.a[0] < xs[0]), "dãy kích thước bên trái ghi chiều sâu từng hàng");
  const phong = RC.map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    const t = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.ok(t.length >= 1 && t.every((u) => u["text-anchor"] === "middle" && close(+u.x, x + w / 2, 0.02) && hop(u)[0] > x + 3 && hop(u)[1] < x + w - 3), "tên phòng ở giữa phòng, vừa phòng");
    return { ten: t.sort((a, b) => +a.y - +b.y).map((u) => u.t).join(" "), dai: Math.round(w * K.mm), rong: Math.round(h * K.mm) };
  });
  assert.equal(new Set(phong.map((x) => x.ten)).size, phong.length, "mỗi phòng một tên");
  return { phong };
};

/* ---------- Python (Tin học 10, Bài 20–27): đọc khung mã, chạy bằng python3 ---------- */
const PY = process.env.PYTHON || "python3";
try { execFileSync(PY, ["-I", "-c", "import ast, sys"], { stdio: "pipe" }); }
catch (e) { assert.fail("cần python3 để chạy mã Python của đề: " + e.message); }
let soLanChay = 0;
// chạy một đoạn mã: { out } (bỏ dấu xuống dòng cuối) hay { err } (dòng cuối của thông báo lỗi); quá BUOC_MAX bước (đếm bằng sys.settrace) là
// lặp mãi: { err: "LẶP MÃI" }
const BUOC_MAX = 200000;
const chayPy = (ma) => { soLanChay++;
  const boc = "import sys\nma = sys.stdin.read()\nn = [0]\ndef dem(f, s, a):\n    n[0] += 1\n    if n[0] > " + BUOC_MAX + ":\n        raise SystemExit('LẶP MÃI')\n    return dem\n" +
    "sys.settrace(dem)\nexec(compile(ma, '<ma>', 'exec'), {'__name__': '__main__'})\n";
  try { return { out: execFileSync(PY, ["-I", "-c", boc], { input: ma, encoding: "utf8", timeout: 30000, stdio: ["pipe", "pipe", "pipe"] }).replace(/\n$/, "") }; }
  catch (e) { const s = String(e.stderr || e.message).trim(); return { err: /LẶP MÃI/.test(s) ? "LẶP MÃI" : s.split("\n").pop() }; } };
const inRa = (ma) => { const r = chayPy(ma); assert.ok(r.err === undefined, "mã Python lỗi (" + r.err + "):\n" + ma); return r.out; };
const baoLoi = (ma) => chayPy(ma).err !== undefined;
// bề rộng một dòng chữ cỡ 14 của khung mã (Noto Sans, đo trong trình duyệt theo nhóm kí tự; như tests/tin12-tn.js)
const rongChu = (t, c) => { const g = c.normalize("NFD")[0];
  return (/[il|.,:;'!]/.test(g) ? 0.3 : /[tf ]/.test(g) ? 0.35 : /[r/"\-1]/.test(g) ? 0.47 : /[mwMW]/.test(g) ? 0.9 : /[A-ZĐ]/.test(g) ? 0.76 : /[<>=+]/.test(g) ? 0.66 : /[aceksvxyz]/.test(g) ? 0.58 : 0.62) * (+t["font-size"] || 15); };
const rongMa = (t) => sum([...t.t].map((c) => rongChu(t, c)));
// khung mã Python: nền bg viền line; mỗi dòng một chữ cỡ 14 căn trái, cách đều 20; lùi 16 mỗi bậc: dòng đầu không lùi, dòng sau dòng kết thúc bằng
// “:” lùi thêm đúng một bậc, dòng khác không lùi thêm; dòng vừa khung. docKhungPy(svg) → mã (mỗi bậc 4 dấu cách), đã kiểm tra cú pháp.
const docKhungPy = (svg) => {
  const K = khung(svg), T = texts(svg), N = tags(svg, "rect");
  assert.ok(K.w === 320 && N.length === 1 && N[0].fill === "bg" && N[0].stroke === "line" && num(N[0], "x") === 1 && num(N[0], "y") === 1 && num(N[0], "width") === K.w - 2 && num(N[0], "height") === K.h - 2, "khung mã: một hình chữ nhật nền bg, viền line");
  assert.ok(T.length >= 2 && T.every((t, k) => t["font-size"] === "14" && !t["text-anchor"] && num(t, "y") === 26 + 20 * k), "khung mã: mỗi dòng một chữ cỡ 14, cách đều 20");
  assert.equal(K.h, 26 + 20 * (T.length - 1) + 16, "khung mã: cao vừa các dòng");
  const bac = T.map((t) => (num(t, "x") - 12) / 16);
  bac.forEach((b, k) => { assert.ok(Number.isInteger(b) && b >= 0, "khung mã: lùi đầu dòng 16 mỗi bậc: " + T[k].t);
    assert.ok(num(T[k], "x") + rongMa(T[k]) <= K.w - 8, "khung mã: dòng vừa khung: " + T[k].t);
    if (k === 0) assert.equal(b, 0, "khung mã: dòng đầu không lùi");
    else if (/:$/.test(T[k - 1].t)) assert.equal(b, bac[k - 1] + 1, "khung mã: sau dòng kết thúc bằng “:” lùi thêm một bậc: " + T[k].t);
    else assert.ok(b <= bac[k - 1], "khung mã: dòng không mở khối lệnh thì dòng sau không lùi thêm: " + T[k].t); });
  const ma = T.map((t, k) => "    ".repeat(bac[k]) + t.t).join("\n");
  const r = chayPy("import ast\nast.parse(" + JSON.stringify(ma) + ")"); assert.ok(r.err === undefined, "khung mã: mã Python viết sai: " + r.err);
  daDoc.add(svg); LOAI_HINH.set(svg, "khung mã");
  return ma;
};
const maCua = (q) => docKhungPy(q.svg);
// chỉ dùng lệnh sách dạy (Bài 16–27): range một hay hai tham số; phương thức của danh sách, xâu như Bài 23, 25; hàm có sẵn của Bảng 26.1
const LENH_SACH = new Set(["print", "range", "len", "int", "str", "float", "input", "abs", "round", "chr", "ord", "type", "list", "bool", "divmod",
  "append", "insert", "remove", "clear", "find", "split", "join"]);
const kiemLenh = (ma, at, them = []) => {
  const goi = [...ma.replace(/"[^"]*"/g, '""').matchAll(/(?:\.|\b)([A-Za-z_]\w*)\(/g)].map((x) => x[1]);
  const tuDinh = new Set([...ma.matchAll(/def (\w+)\(/g)].map((x) => x[1]).concat(them));
  goi.forEach((g) => assert.ok(LENH_SACH.has(g) || tuDinh.has(g), at + ": lệnh “" + g + "” sách chưa dạy"));
  [...ma.matchAll(/range\(([^()]*(?:\([^()]*\))?[^()]*)\)/g)].forEach((x) => assert.ok(x[1].split(",").length <= 2, at + ": range chỉ một hay hai tham số như sách: " + x[0]));
  assert.ok(!/\[[^\]]*:[^\]]*\]/.test(ma.replace(/"[^"]*"/g, '""')), at + ": sách chưa dạy cắt lát xâu, danh sách");
};

/* ---------- bảng theo sách in năm 2026 (OnUp-Book lop-10/cong-nghe-10-thiet-ke-va-cong-nghe; page-N là trang in N − 1) ---------- */
// hình chiếu trục đo (Bài 11, tr. 65–67): góc trục đo X'O'Y', Y'O'Z', Z'O'X'; hệ số biến dạng p, q, r (quy ước); hệ số thật của vuông góc đều
const HCTD = { "vuông góc đều": { goc: { xy: 120, yz: 120, zx: 120 }, heSo: { p: 1, q: 1, r: 1 }, that: 0.82 },
  "xiên góc cân": { goc: { xy: 135, yz: 135, zx: 90 }, heSo: { p: 1, q: 0.5, r: 1 } } };
// nét vẽ ren theo TCVN 5907:1995 (Bài 13, tr. 77): ren nhìn thấy; ren khuất mọi đường nét đứt mảnh
const NET_REN = { "đỉnh ren": "liền đậm", "giới hạn ren": "liền đậm", "chân ren": "liền mảnh", "vòng đỉnh ren": "liền đậm", "vòng chân ren": "liền mảnh" };
const REN_KHUAT = "đứt mảnh";
// kí hiệu loại ren (Bảng 13.1, tr. 78); LH: xoắn trái, không ghi: xoắn phải
const KI_HIEU_REN = { M: "Ren hệ mét", Sq: "Ren vuông", Tr: "Ren thang" };
// kí hiệu bản vẽ theo tính chất (Bài 15, tr. 86)
const KI_HIEU_BAN_VE = { KT: "kiến trúc", KC: "kết cấu", "Đ": "điện", NC: "cấp nước", NT: "thoát nước" };
// các bước vẽ hình chiếu trục đo của vật thể (Bài 11, tr. 69–70), các bước lập bản vẽ bằng máy tính (Bài 16, tr. 93): mỗi bước một mẫu chữ
const VE_HCTD = [/Gắn hệ trục Oxyz/, /hình hộp bao ngoài/, /bên trong hình hộp/, /Tẩy nét phụ/];
const CAD_BUOC = [/Mở phần mềm/, /bản vẽ mới/, /đơn vị đo, khổ giấy/, /Phân tích hình/, /Xuất bản vẽ/];
// quy trình thiết kế kĩ thuật (Bài 18, Hình 18.2, tr. 105)
const QUY_TRINH = ["Xác định vấn đề", "Tìm hiểu tổng quan", "Xác định yêu cầu", "Đề xuất, đánh giá, lựa chọn giải pháp", "Xây dựng nguyên mẫu cho giải pháp",
  "Kiểm chứng giải pháp", "Lập hồ sơ kĩ thuật"];
// ô bên phải của Hình 18.2: chưa đạt thì “điều chỉnh giải pháp, nguyên mẫu và thử nghiệm lại” (tr. 106), rồi quay về bước 4, bước 5 hay kiểm chứng lại
const DIEU_CHINH = "Điều chỉnh thiết kế";
// phím bật, tắt chức năng của AutoCAD (Bài 16, tr. 94–95)
const PHIM_CAD = { F3: "Bắt điểm tự động", F8: "Ortho" };
// lựa chọn đứng theo thứ tự của bảng các bước (mỗi lựa chọn khớp đúng một bước)
const theoBuoc = (q, BUOC) => { const k = q.o.map((o) => { const i = BUOC.findIndex((re) => re.test(o)); assert.ok(i >= 0 && BUOC.filter((re) => re.test(o)).length === 1, "ô khớp đúng một bước: " + o); return i; });
  assert.equal(new Set(k).size, BUOC.length, "đủ các bước"); return [...q.o].sort((a, b) => k[q.o.indexOf(a)] - k[q.o.indexOf(b)]); };

/* ---------- các câu cần tính ----------
   Mỗi mục: id (ti1, ti2, cn1, cn2: môn, đề), has (đoạn chữ của đề bài), right (tính lại đáp án) hay essay (kiểm tra thang chấm). */
const motLuaChon = (q, ok) => { const c = q.o.filter(ok); assert.equal(c.length, 1, "đúng một lựa chọn đáp ứng yêu cầu, có " + c.length + ": " + c.join(" | ")); return c[0]; };
const dong = (ma, k) => ma.split("\n")[k];
const CHECKS = [
  // Tin học, Đề 1
  { id: "ti1", has: "for k in range(2, 9):", right: (q) => { const [a, b] = so(q.q, "range(#, #)"); return inRa(`print(len(range(${a}, ${b})))`) + " lần"; } },
  { id: "ti1", has: "nhân k với 3 nhiều lần", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "là bội của 4 mà không là bội của 6", right: (q) => { const ma = maCua(q), [a, b] = so(q.q, "range(#, #)");
    assert.ok(ma.includes(`range(${a}, ${b})`) && ma.includes("k % 4 == 0 and k % 6 != 0"), "mã khớp lời của đề");
    let d = 0; for (let k = a; k < b; k++) if (k % 4 === 0 && k % 6 !== 0) d++; assert.equal(+inRa(ma), d, "đếm lại bằng JS"); return d; } },
  { id: "ti1", has: "Xét chương trình có vòng lặp while trong hình", right: (q) => { const ma = maCua(q), goc_ = inRa(ma);
    // dừng ngay sau lần lặp thứ ba rồi in n, s lúc đó
    const ba = inRa(ma.replace("    s = s + n\n", "    s = s + n\n    if n == 3:\n        break\n"));
    return yTheo(q, ["Sau lần lặp thứ ba, biến s có giá trị", "in ra 9 45", "s < 55", "bỏ dòng n = n + 1"], [
      ba === "3 " + so(q.o[0], "giá trị #")[0],
      goc_ === "9 45", inRa(ma.replace("s <= 50", "s < 55")) === goc_, chayPy(ma.replace("    n = n + 1\n", "")).out === "0 0"]); } },
  { id: "ti1", has: "Một vườn ươm có 100 cây giống", right: (q) => { const ma = maCua(q), [t0, nguong] = [so(q.q, "có # cây giống")[0], so(q.q, "từ # cây trở lên")[0]];
    let t = t0, nam = 0; while (t < nguong) { t += Math.floor(t / 10); nam++; } assert.equal(+inRa(ma), nam, "tính lại bằng JS"); return nam; } },
  { id: "ti1", has: "Cho danh sách A = [6, 8, 3, 9]", right: () => inRa("A = [6, 8, 3, 9]\nprint(A[2])") },
  { id: "ti1", has: "Muốn danh sách A không còn phần tử nào", right: (q) => motLuaChon(q, (o) => chayPy("A = [1, 2]\n" + o + "\nprint(A)").out === "[]") },
  { id: "ti1", has: "Danh sách A thay đổi qua các lệnh trong hình", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "lớn hơn chỉ số của chính nó", right: (q) => +inRa(maCua(q)) },
  { id: "ti1", has: "Chương trình cần in ra giá thấp nhất", right: (q) => { const ma = maCua(q), nho = inRa(dong(ma, 0) + "\nprint(min(" + /^(\w+) =/.exec(ma)[1] + "))");
    return motLuaChon(q, (o) => chayPy(ma.replace("dieu_kien", o)).out === nho); } },
  { id: "ti1", has: "Xét các lệnh làm việc với danh sách trong hình", right: (q) => { const ma = maCua(q), d = ma.split("\n");
    return yTheo(q, ["Sau dòng thứ hai", "B.insert(3, 4) chèn số 3", "del B[0] xoá", "in ra [8, 6, 4, 8, 1] 5"], [
      inRa(d.slice(0, 2).join("\n") + "\nprint(len(B))") === "5",
      inRa(d.slice(0, 2).join("\n") + "\nC = list(B)\nB.insert(3, 4)\nC.insert(4, 3)\nprint(B == C)") === "True",
      inRa(d.slice(0, 3).join("\n") + "\nprint(0 in B)") === "True",
      inRa(ma) === "[8, 6, 4, 8, 1] 5"]); } },
  { id: "ti1", has: 'Cho s = "Hoa sen"', right: () => inRa('s = "Hoa sen"\nprint(s[5])') },
  { id: "ti1", has: "trả về giá trị nào khi xâu s không chứa xâu t", right: () => inRa('print("abc".find("x"), "Hoa sen".find("ha"))').split(" ")[0] },
  { id: "ti1", has: 'tìm xâu "cam" trong s', right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "đổi cách viết một ngày", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: 'Lệnh nào in ra số lần kí tự "a" xuất hiện trong s?', right: (q) => { const thu = ["banana", "a", "", "xyz", "abracadabra", "aa b a"];
    return motLuaChon(q, (o) => thu.every((s) => chayPy("s = " + JSON.stringify(s) + "\n" + o).out === String(s.split("a").length - 1))); } },
  { id: "ti1", has: "tách một xâu thành danh sách A", right: (q) => { const ma = maCua(q), d = ma.split("\n");
    return yTheo(q, ["gồm 3 xâu", "in ra 3 mùa hạ", "làm thay đổi xâu s", "A[3]"], [
      inRa(d.slice(0, 2).join("\n") + "\nprint(len(A) == 3 and all(type(x) == str for x in A))") === "True",
      inRa(ma) === "3 mùa hạ",
      inRa(d[0] + "\nt = s\n" + d[1] + "\nprint(s == t)") === "False",
      chayPy(ma.replace("A[1]", "A[3]")).out === "3 mùa thu"]); } },
  // giá trị truyền vào khi gọi hàm là đối số, tên trong ngoặc ở dòng def là tham số (Bài 27, tr. 131–132)
  { id: "ti1", has: "Khi gọi hàm f(3, 5)", right: () => { assert.equal(inRa("def f(a, b):\n    return a, b\nprint(f(3, 5))"), "(3, 5)"); return "Đối số"; } },
  { id: "ti1", has: "def dien_tich(dai, rong):", right: (q) => motLuaChon(q, (o) => !baoLoi("def dien_tich(dai, rong):\n    return dai * rong\nprint(" + o + ")")) },
  { id: "ti1", has: "Hàm doi trong hình", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "Hàm ghep trong hình", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "Hàm tien_thue trong hình", essay: (q) => { const ma = maCua(q);
    const g5 = inRa(ma + "\nprint(tien_thue(5))"), tong = inRa(ma + "\nprint(tien_thue(3) + tien_thue(1))"), g3 = inRa(ma + "\nprint(tien_thue(3))"), g1 = inRa(ma + "\nprint(tien_thue(1))");
    coThang(q, "tien_thue", "gio", "= " + g5, "print(tien_thue(3) + tien_thue(1))", tong + " (" + g3 + " + " + g1 + ")"); coX(q, "= " + g5, "in ra " + tong, "trả lại " + g3, "trả lại " + g1); } },
  // Tin học, Đề 2
  { id: "ti2", has: "Vòng lặp while nào dưới đây không bao giờ dừng?", right: (q) => motLuaChon(q, (o) => {
    const m = /^Điều kiện (k [<>] \d+), mỗi lần lặp (tăng k thêm|giảm k đi|nhân k với) (\d+)$/.exec(o); assert.ok(m, "lựa chọn tả một vòng lặp while: " + o);
    const phep = { "tăng k thêm": "+", "giảm k đi": "-", "nhân k với": "*" }[m[2]];
    return chayPy(`k = ${so(q.q, "giá trị #")[0]}\nwhile ${m[1]}:\n    k = k ${phep} ${m[3]}`).err === "LẶP MÃI"; }) },
  { id: "ti2", has: "in các số trên một hàng", right: (q) => inRa(maCua(q)).trim() },
  { id: "ti2", has: "Bạn Mai bỏ ống tiết kiệm", right: (q) => { const [nd, dau_, sau_] = [so(q.q, "trong # ngày")[0], so(q.q, "mỗi ngày # nghìn đồng, các")[0], so(q.q, "ngày sau mỗi ngày # nghìn")[0]], k = so(q.q, "# ngày đầu")[0];
    const t = k * dau_ + (nd - k) * sau_; assert.equal(+inRa(maCua(q)), t, "tính lại bằng JS"); return t; } },
  { id: "ti2", has: "tìm một ước của n", right: (q) => { const ma = maCua(q), n_ = +/n = (\d+)/.exec(ma)[1]; let u = 2; while (n_ % u) u++;
    const [m2, in2] = so(q.o[3], "thành n = # thì chương trình in ra #");
    return yTheo(q, ["Chương trình in ra", "Lệnh break", "lần", "thành n = "], [
      inRa(ma) === String(so(q.o[0], "in ra #")[0]), inRa(ma) === String(u), u - 1 === so(q.o[2], "hiện # lần")[0],
      inRa(ma.replace("n = " + n_, "n = " + m2)) === String(in2)]); } },
  { id: "ti2", has: "Đặt 1 hạt thóc vào ô thứ nhất", right: (q) => { const ng = so(q.q, "từ # trở lên")[0]; let o = 1, h = 1, t = 1; while (t < ng) { o++; h *= 2; t += h; }
    assert.equal(+inRa(maCua(q)), o, "tính lại bằng JS"); return o; } },
  { id: "ti2", has: "Cách khởi tạo danh sách nào sau đây là hợp lệ", right: (q) => motLuaChon(q, (o) => chayPy("x = " + o + "\nprint(type(x).__name__)").out === "list") },
  { id: "ti2", has: "5 in [2, 4, 6, 8]", right: () => inRa("print(5 in [2, 4, 6, 8])") },
  { id: "ti2", has: "thêm lần lượt các số vào danh sách A bằng lệnh insert", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "dùng vòng lặp while thay đổi danh sách A", right: (q) => +inRa(maCua(q)) },
  { id: "ti2", has: "tạo danh sách B và đếm bằng biến d", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "Danh sách diem được thay đổi", right: (q) => { const ma = maCua(q), d = ma.split("\n");
    assert.ok(d[2] === "diem.remove(4)" && d[3] === "diem.insert(1, 7)", "dòng 3, 4 của khung mã là hai lệnh được đổi chỗ");
    return yTheo(q, ["Nếu đổi chỗ hai dòng diem.remove(4) và diem.insert(1, 7)", "remove(5)", "append(10)", "in ra [6, 7, 9, 8, 10]"], [
      inRa([d[0], d[1], d[3], d[2], d[4]].join("\n")) !== inRa(ma),
      chayPy(ma.replace("remove(4)", "remove(5)")).err === undefined,
      inRa(d.slice(0, 2).join("\n") + "\nprint(len(diem))") === "5",
      inRa(ma) === "[6, 7, 9, 8, 10]"]); } },
  { id: "ti2", has: 'bạn Hưng muốn đổi thành "10A2"', right: (q) => { const goc = /đang lưu xâu "([^"]*)"/.exec(q.q)[1];
    return motLuaChon(q, (o) => baoLoi("ma_lop = " + JSON.stringify(goc) + "\n" + o)); } },
  { id: "ti2", has: 'Python coi một kí tự như "A" là dữ liệu gì?', right: () => { assert.equal(inRa('print(type("Anh"[0]).__name__, len("A"))'), "str 1"); return "Xâu có độ dài 1"; } },
  { id: "ti1", has: "tách xâu s rồi cộng hai phần tử của A", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "Lệnh nào dưới đây in ra True?", right: (q) => motLuaChon(q, (o) => chayPy(o).out === "True") },
  { id: "ti2", has: "ghi điểm thi đua của ba tổ", right: (q) => { const ma = maCua(q), tong = inRa(dong(ma, 0) + "\nprint(sum(int(x) for x in s.split()))");
    return motLuaChon(q, (o) => chayPy(ma.replace("bieu_thuc", o)).out === tong); } },
  { id: "ti2", has: "tìm các xâu con trong s", right: (q) => { const ma = maCua(q), d = ma.split("\n");
    // giá trị của i, j, k khi chạy tới dòng gán biến đó, so với số ghi trong ý
    const gt = (dongCuoi, bien) => +inRa(d.slice(0, dongCuoi).join("\n") + "\nprint(" + bien + ")"), ghi = (y) => so(q.o[y], "giá trị #")[0];
    return yTheo(q, ["Biến i nhận giá trị", "Biến j nhận giá trị", "Biến k nhận giá trị", "Chương trình in ra "], [
      gt(2, "i") === ghi(0), gt(3, "j") === ghi(1), gt(4, "k") === ghi(2), inRa(ma) === /in ra (.+)\.$/.exec(q.o[3])[1]]); } },
  { id: "ti2", has: "Hàm có sẵn nào của Python chuyển một số thành xâu", right: (q) => motLuaChon(q, (o) => chayPy("print(type(" + o.replace("()", "(25)") + ").__name__)").out === "str") },
  { id: "ti2", has: "Biến a được truyền vào hàm tang", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "Hàm xep trong hình có hai lệnh return", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "Hàm diem_tb trong hình", right: (q) => { const ma = maCua(q), def = /def diem_tb\(([^)]*)\)/.exec(ma)[1].split(", ");
    const [, goi, inD] = /thành print\((diem_tb\(\d+, \d+\))\) thì chương trình in ra (.+)\.$/.exec(q.o[3]);
    return yTheo(q, ["hai tham số là gk và ck", "ck nhận giá trị 6", "Chương trình in ra ", "thì chương trình in ra"], [
      def.join() === "gk,ck", inRa("def f(" + def.join(", ") + "):\n    return ck\nprint(f(6, 9))") === "6",
      inRa(ma) === /in ra (.+)\.$/.exec(q.o[2])[1], inRa(ma.split("\n").slice(0, 2).join("\n") + "\nprint(" + goi + ")") === inD]); } },
  // Công nghệ, Đề 1
  { id: "cn1", has: "theo phép chiếu phối cảnh", right: (q) => { const h = docPhoiCanh(q.svg); assert.equal(h.matTruoc, "không biến dạng");
    return (h.diemTu === 1 ? "Một" : "Hai") + " điểm tụ; mặt tranh song song với mặt trước của hộp"; } },
  { id: "cn1", has: "hệ số biến dạng thật trên cả ba trục xấp xỉ 0,82", right: (q) => { assert.equal(so(q.q, "xấp xỉ #")[0], HCTD["vuông góc đều"].that, "hệ số thật như sách");
    return Math.round(HCTD["vuông góc đều"].that * so(q.q, "cạnh dài # mm")[0] * 100) / 100; } },
  { id: "cn1", has: "Bạn Nga vẽ chiếc hộp bút", right: (q) => { const h = docHopXien(q.svg), [d, r, c] = so(q.q, "dài # mm, rộng # mm, cao # mm"), X = HCTD["xiên góc cân"];
    assert.ok(close(h.dai / h.cao, (X.heSo.p * d) / (X.heSo.r * c), 1e-6) && close(h.rong / h.dai, (X.heSo.q * r) / (X.heSo.p * d), 1e-3), "hình vẽ đúng hệ số biến dạng của hình chiếu trục đo xiên góc cân");
    return yTheo(q, ["O'x' và O'z' bằng 90°", "dài đúng " + vn(r) + " mm", "giữ nguyên hình dạng", "O'x' và O'y' cũng bằng 90°"], [
      X.goc.zx === 90, X.heSo.q * r === r, X.heSo.p === 1 && X.heSo.r === 1, X.goc.xy === 90]); } },
  { id: "cn1", has: "Sắp xếp các việc Duy làm", right: (q) => theoBuoc(q, VE_HCTD) },
  { id: "cn1", has: "ren bị che khuất", right: () => "Nét " + REN_KHUAT },
  { id: "cn1", has: "đoạn trục có ren", right: (q) => { const R_ = docRen(q.svg), la = (n, loai) => R_[n].loai === loai;
    return yTheo(q, ["Đường số 1 là đường chân ren", "Đường số 2 được vẽ bằng nét liền mảnh", "Đường số 4 là vòng chân ren", "Đường số 3 là giới hạn ren"], [
      la(1, "chân ren"), R_[2].net === "liền mảnh", la(4, "vòng chân ren") && Math.abs(R_[4].cung - 270) < 1, la(3, "giới hạn ren") && R_[3].net === "liền mảnh"]); } },
  { id: "cn1", has: "kí hiệu ren “Sq32 × 6”", right: (q) => { const m = /“(M|Sq|Tr)(\d+) × (\d+(?:,\d+)?)( LH)?”/.exec(q.q);
    return `${KI_HIEU_REN[m[1]]}, đường kính ${m[2]} mm, bước ren ${m[3]} mm, xoắn ${m[4] ? "trái" : "phải"}`; } },
  { id: "cn1", has: "Ø25 ± 0,05", right: (q) => { const [d0, t] = so(q.q, "Ø# ± #"), do_ = /được: ([\d,; ]+) \(mm\)/.exec(q.q)[1].split("; ").map(val);
    assert.ok(do_.every((v) => !gan(v, d0 - t) && !gan(v, d0 + t)), "không số đo nào đúng bằng kích thước giới hạn");
    coX(q, vn(d0 + t), vn(d0 - t)); return do_.filter((v) => v > d0 - t && v < d0 + t).length; } },
  { id: "cn1", has: "có khung tên như hình", right: (q) => { const b = docBang(q.svg), o = b.o.flat(), tl = o.map((s) => /^Tỉ lệ: 1:(\d+)$/.exec(s)).find(Boolean);
    assert.ok(tl && o.includes("TẤM ỐP") && /tấm ốp/.test(q.q), "khung tên ghi tên chi tiết và tỉ lệ thu nhỏ");
    return vn(so(q.q, "được # mm")[0] * +tl[1]) + " mm"; } },
  { id: "cn1", has: "bản vẽ kết cấu của một công trình được kí hiệu", right: () => Object.keys(KI_HIEU_BAN_VE).find((k) => KI_HIEU_BAN_VE[k] === "kết cấu") },
  { id: "cn1", has: "nhiều nét bị lệch nghiêng", right: () => { const k = Object.keys(PHIM_CAD).find((p) => PHIM_CAD[p] === "Ortho"); return `Ortho (phím ${k})`; } },
  { id: "cn1", has: "gõ lệnh rec", right: (q) => { const [x1, y1, x2, y2] = so(q.q, "điểm thứ nhất #,# và điểm thứ hai #,#");
    return 2 * (Math.abs(x2 - x1) + Math.abs(y2 - y1)); } },
  { id: "cn1", has: "Ô (?) là việc gì", right: (q) => { const s = docSoDo(q.svg);
    assert.deepEqual(s.buoc, QUY_TRINH, "sơ đồ đúng các bước của quy trình như Hình 18.2");
    assert.equal(s.vao, "Kiểm chứng giải pháp", "mũi tên vào ô bên phải đi từ bước kiểm chứng");
    assert.deepEqual(s.quayVe, [QUY_TRINH[3], QUY_TRINH[4], "kiểm chứng lại"], "từ ô bên phải quay về bước 4, bước 5 và về lại bước kiểm chứng như Hình 18.2");
    assert.equal(s.phai, "(?)", "ô được hỏi ghi (?)");
    return DIEU_CHINH; } },
  { id: "cn1", has: "bể nước trên mái", essay: (q) => { coThang(q, "a)", "b)", "c)", "chuông, đèn", "an toàn điện", "hạ dần"); coX(q, "a)", "b)", "c)"); } },
  // Công nghệ, Đề 2
  { id: "cn2", has: "Góc giữa hai trục đo O'y' và O'z'", right: (q) => { const g = docHeTruc(q.svg), V = HCTD["vuông góc đều"].goc;
    Object.keys(V).forEach((k) => assert.ok(Math.abs(g[k] - V[k]) < 0.1, "hệ trục vẽ đúng góc của hình chiếu trục đo vuông góc đều: " + k));
    return Math.round(g.yz) + "°"; } },
  { id: "cn2", has: "Bạn Khôi dựng hình chiếu trục đo", right: (q) => { const [d, r, c] = so(q.q, "dài # mm, rộng # mm, cao # mm"), H = HCTD["vuông góc đều"].heSo,
    tl = so(q.q, "tỉ lệ 1 : #")[0];
    return [d * H.p, r * H.q, c * H.r].map((v) => vn(v / tl) + " mm").join(", "); } },
  { id: "cn2", has: "M16 × 1,5", right: (q) => so(q.q, "tiến được # mm")[0] / so(q.q, "M16 × #")[0] },
  { id: "cn2", has: "Phong dùng AutoCAD", right: (q) => theoBuoc(q, CAD_BUOC) },
  { id: "cn2", has: "lát sàn gỗ cho phòng ngủ và phòng làm việc", right: (q) => { const p = docMatBang(q.svg).phong, them = so(q.q, "diện tích cần lát #%")[0];
    const s = sum(["Phòng ngủ", "Phòng làm việc"].map((t) => { const x = p.find((y) => y.ten === t); assert.ok(x, "mặt bằng có " + t); return (x.dai * x.rong) / 1e6; }));
    coX(q, vn(s)); return Math.round(s * (1 + them / 100) * 100) / 100; } },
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
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], String(want), "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(String(want)), "nhiễu trùng đáp án đúng");
      }
    }
    if (q.svg && LOAI_HINH.get(q.svg) === "khung mã") kiemLenh(docKhungPy(q.svg), at);
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận, câu có mã Python nào cũng phải được tính lại, đọc lại ở trên
const coMa = (q) => /[a-z_]\w*\(.*\)|\bin \[|=\s*\[/.test([q.q].concat(q.o || []).join(" "));
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order" || (m === TIN && q.type === "mc" && coMa(q)))
  .forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// lựa chọn là một đoạn mã thì cũng chỉ dùng lệnh sách dạy
TIN.kho.filter((q) => q.type === "mc" && coMa(q)).forEach((q) => q.o.forEach((o) => /\(/.test(o) && kiemLenh(o.replace(/^def /, ""), ten.get(q), [...q.q.matchAll(/def (\w+)\(/g)].map((x) => x[1]))));
assert.ok(TIN.kho.filter((q) => q.svg).every((q) => LOAI_HINH.get(q.svg) === "khung mã"), "Tin học: hình là khung mã Python");
{
  const loai = (kind) => CN.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["phối cảnh", "trục đo xiên góc cân", "ba trục đo", "ren", "bảng", "sơ đồ", "mặt bằng"].forEach((k) => assert.ok(loai(k) >= 1, "Công nghệ: có hình " + k));
  CN.DE.forEach((id) => assert.ok(CN.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình"));
  TIN.DE.forEach((id) => assert.ok(TIN.kho.filter((q) => q.src === id && q.svg).length >= 10, id + ": ít nhất mười câu có khung mã"));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, trừ mã Python (đoạn mã trong “…”, lựa chọn là mã hay là kết quả chương trình in ra,
    // số trong xâu "…") và năm
    if (m === TIN && q.svg && (q.o || []).includes(s)) return;
    const ngoaiMa = m === TIN ? s.replace(/“[^”]*”|"[^"]*"|\b\w+\([^()]*(?:\([^()]*\))?[^()]*\)|\b\d+\.\d+\b(?= \d|$|\.|,)/g, " ") : s;
    assert.ok(!/(?<![,\d])\d{5,}/.test(ngoaiMa) && !/(?<![,\d])\d{4}(?![\d ])/.test(ngoaiMa.replace(/\b20\d{2}\b/g, "")) && (m === TIN || !/\d\.\d/.test(s)), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, toạ, thoả, khoá, thuỷ, hoà, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|tọa|thỏa|khóa|họa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “63 tỉnh”
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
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
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”)
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề là tên các bài liền nhau, đúng như mục lục trong README của cuốn ở OnUp-Book
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8");
    m.BAI.forEach(([t, b]) => { const ph = t.split(". ");
      assert.equal(ph.length, b.length, m.ma + ": chủ đề “" + t + "” ghi tên " + b.length + " bài");
      b.forEach((k, i) => assert.ok(md.includes("Bài " + k + ". " + ph[i] + " |") || md.includes("Bài " + k + ". " + ph[i] + " "), m.ma + ": “Bài " + k + ". " + ph[i] + "” có trong mục lục")); });
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Công nghệ có thêm câu sắp xếp các bước
  assert.ok(m.kho.every((q) => (m === CN ? ["mc", "tf4", "num", "order", "essay"] : ["mc", "tf4", "num", "essay"]).includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === TIN) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn đáp án là số");
  if (m === CN) assert.ok(dem((q) => q.type === "order") <= 2, m.ma + ": nhiều nhất 2 câu sắp xếp");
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
  // câu sắp xếp: 4–5 ô
  m.kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && q.o.length <= 5 && /theo (đúng trình tự|thứ tự trước sau)/.test(q.q), "câu sắp xếp các bước: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/lichsu-diali10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 12-tin.js
   (câu Python lớp 10 của đề thi thử tốt nghiệp), 9-tin.js, 12-congnghe.js (câu Vẽ kĩ thuật, Thiết kế kĩ thuật lớp 10 của đề thi thử), 8-congnghe.js
   (bản vẽ chi tiết, bản vẽ lắp, bản vẽ nhà, thiết kế kĩ thuật lớp 8) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính
   cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "chương trình trong hình", "trong hình", "in ra gì", "sau đây", "dưới đây", "bao nhiêu", "hình chiếu trục đo",
    "vuông góc đều", "xiên góc cân", "hình chiếu phối cảnh", "điểm tụ", "bản vẽ chi tiết", "bản vẽ lắp", "bản vẽ nhà", "mặt bằng", "thiết kế kĩ thuật",
    "danh sách", "xâu kí tự"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-tin.js", "9-tin.js", "12-congnghe.js", "8-congnghe.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const ca = BANKS.filter((b) => FILE.includes(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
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

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([]);
// đã xem (Phiên N10-gk2-tin-congnghe): chữ chung, câu kia không nói tới điều câu này hỏi. “có độ dài” ở lời giải câu hàm ghep (xâu "xxxx" có độ
// dài 4) không nói kí tự là gì; “các bộ phận” ở lời giải câu vẽ giá sách không nói mặt cắt thể hiện gì; “lớn nhất là” ở câu dung sai (kích thước
// giới hạn lớn nhất) không nói câu hỏi rà soát giải pháp.
const DA_XEM = ["ti1#24 → ti2#15: có độ dài", "cn1#7 → cn2#14: các bộ phận", "cn1#12 → cn2#24: lớn nhất là"];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Kết nối tri thức", "Thiết kế và công nghệ", "Công nghệ trồng trọt"];
// cụm từ chung của môn: tên sách, tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_TIN, ...CHU_DE_CN, ...QUY_TRINH, "Xây dựng nguyên mẫu", DIEU_CHINH, "Công nghệ 10 – Thiết kế và công nghệ", "Công nghệ 10 – Công nghệ trồng trọt", "sách Kết nối tri thức",
  "mỗi ý sau đúng hay sai", "phụ huynh đối chiếu với đề cương của trường", "Câu tự luận: tự chấm theo thang", "Chủ đề ghi theo tên hai bài liền nhau",
  "Câu lệnh lặp for", "Câu lệnh lặp while", "Kiểu dữ liệu danh sách", "Một số lệnh làm việc với dữ liệu danh sách", "Xâu kí tự", "Một số lệnh làm việc với xâu kí tự",
  "Hàm trong Python", "Tham số của hàm", "Hình chiếu trục đo", "Hình chiếu phối cảnh", "Biểu diễn quy ước ren", "Bản vẽ cơ khí", "Bản vẽ xây dựng",
  "Vẽ kĩ thuật với sự trợ giúp của máy tính", "Khái quát về thiết kế kĩ thuật", "Quy trình thiết kế kĩ thuật", "Đề xuất, đánh giá và lựa chọn giải pháp",
  "hình chiếu trục đo vuông góc đều", "hình chiếu trục đo xiên góc cân", "hình chiếu phối cảnh một điểm tụ", "hình chiếu phối cảnh hai điểm tụ",
  "hệ số biến dạng", "mặt phẳng hình chiếu", "mặt phẳng toạ độ", "đường chân trời", "phép chiếu xuyên tâm", "đường đỉnh ren", "đường chân ren", "giới hạn ren",
  "vòng đỉnh ren", "vòng chân ren", "nét liền đậm", "nét liền mảnh", "nét đứt mảnh", "nét gạch chấm mảnh", "ren hệ mét", "ren vuông", "ren thang",
  "bản vẽ chi tiết", "bản vẽ lắp", "bản vẽ nhà", "bản vẽ thiết kế phương án", "bản vẽ thiết kế kĩ thuật", "bản vẽ kĩ thuật thi công"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = [];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có câu
   tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau
   “=”, “≈”, “là”, “bằng”, “được”, “đạt”, “in ra”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành
   các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn
   CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm, chữ trong hình của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở câu
   sắp xếp kia thì in ra để xem tay. */
const DON_VI = "(?:mm|m²|vòng|chiếc|lần|năm|ô|nghìn đồng)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt|in ra))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×*/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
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
    else if (q.type === "order") C = q.o.slice(1).map((o, i) => [q.o[i], o]);
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, ngoaiSai = [p.q, p.x, chuHinh(p.svg)].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []);
      const T = " " + ngoaiSai.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") { if (p.type === "order") C.forEach(([a, b]) => { const i = p.o.indexOf(a); if (i >= 0 && p.o[i + 1] === b) chuLo.push(at + a + " → " + b); }); return; }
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
// chữ của câu, chữ trong hình và lời dặn của đề chứa câu (mỗi lời dặn so một lần)
const chuMoi = (q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : [], MON.find((m) => m.kho.includes(q)).DE.map((id) => bank(id).note).filter((nt, i, a) => a.indexOf(nt) === i && bank(q.src).note === nt && q === MON.flatMap((m) => m.kho).find((x) => x.src === q.src)));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-10", m.sach))), "OnUp-Book có " + m.sach));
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

/* ---------- tự thử: bộ dò lộ, bộ đọc hình, khung mã bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => { const r = tatCa.filter((q) => q.q.includes(has)); assert.equal(r.length, 1, "tự thử: cần đúng một câu có “" + has + "”"); return r[0]; };
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, TIN.M, CN.M), (q) => q.q.slice(0, 40)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả: không lộ; đáp án bằng chữ có ở câu kia: in ra để xem
  const rec = tim("gõ lệnh rec"), ortho = tim("nhiều nét bị lệch nghiêng");
  assert.deepEqual(thuLo([rec, gia(ortho, "Chu vi hình đó bằng " + vn(rec.ans) + " mm.")]), [vn(rec.ans) + " mm"]);
  assert.deepEqual(thuLo([rec, gia(ortho, "Bản vẽ có " + vn(rec.ans) + " nét.")]), []);
  assert.deepEqual(thuLo([ortho, gia(rec, "Bật " + ortho.o[0] + " cho nhanh.")]).filter((s) => !/mm/.test(s)), cum3(ortho.o[0]));
  const vuon = tim("Một vườn ươm có 100 cây giống"), mai = tim("Bạn Mai bỏ ống tiết kiệm");
  assert.deepEqual(thuLo([vuon, gia(mai, "Chương trình kia in ra " + vuon.ans + ".")]), [vn(vuon.ans) + " "]);
  // khung mã: dòng lùi sai, dòng quá rộng, mã sai cú pháp
  const sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const km = tim("nhân k với 3 nhiều lần").svg;
  sai(docKhungPy, km.replace('<text x="28" y="66"', '<text x="12" y="66"'), "khung mã: khối lệnh của while không lùi vào");
  sai(docKhungPy, km.replace(">k = k * 3<", ">k = k * 3 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1<"), "khung mã: dòng quá rộng");
  sai(docKhungPy, km.replace(">while k &lt; 40:<", ">while k &lt; 40<"), "khung mã: thiếu dấu “:” sau while");
  assert.throws(() => kiemLenh("A = [3, 1]\nA.sort()\nprint(A)", "tự thử"), undefined, "lệnh sort sách chưa dạy");
  assert.throws(() => kiemLenh("for k in range(1, 9, 2):\n    print(k)", "tự thử"), undefined, "range ba tham số sách chưa dạy");
  // hình: điểm tụ lệch, cạnh không qua F', hộp sai 45°, góc trục đo lệch, nét ren sai, số chỉ chạm hai nét, mũi tên của sơ đồ lệch, sơ đồ đổi chỗ hai bước
  const pc = tim("theo phép chiếu phối cảnh").svg, hx = tim("Bạn Nga vẽ chiếc hộp bút").svg, ht = tim("Góc giữa hai trục đo O'y' và O'z'").svg;
  const rn = tim("đoạn trục có ren").svg, sd = tim("Ô (?) là việc gì").svg, mb = tim("lát sàn gỗ").svg;
  sai(docPhoiCanh, pc.replace('cx="220" cy="50"', 'cx="220" cy="54"'), "phối cảnh: điểm tụ không nằm trên đường chân trời");
  sai(docPhoiCanh, pc.replace('x2="220" y2="50"', 'x2="226" y2="50"'), "phối cảnh: một đường kéo dài không tới F'");
  sai(docHopXien, hx.replace(/x2="(\d+\.?\d*)" y2="14\.64"/, (m, x) => `x2="${+x + 6}" y2="14.64"`), "hộp: cạnh theo O'y' không nghiêng 45°");
  assert.ok(Math.abs(docHeTruc(ht.replace(/x2="(\d+\.?\d*)" y2="128"/, (m, x) => `x2="${+x - 8}" y2="128"`)).xy - 120) > 1, "ba trục đo: góc lệch thì đọc ra góc khác");
  sai(docRen, rn.replace('x1="30" y1="62" x2="150" y2="62" stroke="ink" stroke-width="1"', 'x1="30" y1="62" x2="150" y2="62" stroke="ink" stroke-width="2"'), "ren: chân ren vẽ nét đậm");
  sai(docRen, rn.replace("M 281 62 A 23 23 0 1 1 258 85", "M 281 62 A 23 23 0 1 1 281 108"), "ren: vòng chân ren chỉ vẽ nửa vòng");
  sai(docRen, rn.replace('x2="150" y2="75"', 'x2="150" y2="62"'), "ren: đường dẫn của số 3 chạm hai nét");
  sai(docRen, rn.replace('<circle cx="110" cy="108" r="2" fill="ink"/>', ""), "ren: đường dẫn của số 2 không có chấm ở đầu");
  sai(docRen, rn.replace(/<line x1="[\d.]+" y1="[\d.]+" x2="297.26" y2="101.26"/, '<line x1="281" y1="141" x2="281" y2="108"').replace('cx="297.26" cy="101.26" r="2"', 'cx="281" cy="108" r="2"')
    .replace('cx="306" cy="150" r="9"', 'cx="281" cy="150" r="9"').replace('<text x="306" y="154.5"', '<text x="281" y="154.5"'), "ren: đường dẫn của số 4 chồng lên đường tâm");
  sai(docSoDo, sd.replace('points="108,180 104,173 112,173"', 'points="108,174 104,167 112,167"'), "sơ đồ: mũi tên không chạm bước dưới");
  sai(docSoDo, sd.replace('y1="201" x2="213" y2="201"', 'y1="100" x2="213" y2="100"').replace('points="206,201 213,197 213,205"', 'points="206,100 213,96 213,104"'),
    "sơ đồ: nhánh quay về không đi từ ô bên phải");
  sai(docSoDo, sd.replace('<polyline points="206,292 268,292 268,270" fill="none" stroke="ink" stroke-width="1.5" stroke-dasharray="5 3"/>', '<polyline points="206,292 268,292 268,270" fill="none" stroke="ink" stroke-width="1.5"/>'),
    "sơ đồ: đường vào ô điều chỉnh không phải nét đứt");
  assert.notDeepEqual(docSoDo(sd.replace(">Tìm hiểu tổng quan<", ">TAM<").replace(">Xác định yêu cầu<", ">Tìm hiểu tổng quan<").replace(">TAM<", ">Xác định yêu cầu<")).buoc, QUY_TRINH, "sơ đồ: đổi chỗ hai bước thì sai thứ tự");
  sai(docMatBang, mb.replace(">3 600<", ">3 800<"), "mặt bằng: số ghi không khớp tỉ lệ vẽ");
  // bảng: chữ lệch khỏi ô
  const kt = tim("có khung tên như hình").svg;
  sai(docBang, kt.replace('x="7" y="45"', 'x="9" y="45"'), "bảng: chữ không căn trái trong ô");
}

MON.forEach((m) => console.log(`${m.ten} 10 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất + ngắn nhất ở ${m.le} câu nhiều lựa chọn (Đề 1, Đề 2); ` +
  "câu chấm tự động mỗi chủ đề: " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soLanChay + " lần chạy python3.");
console.log("MATH OK");
