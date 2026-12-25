// Kiểm tra ngân hàng Tin học 10 và Công nghệ 10 cuối năm của Phiên N10-ck2-tin-congnghe (data/banks/10-tin.js, data/banks/10-congnghe.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/tin-congnghe10-gk2.js (khung mã,
// chạy mã bằng python3, bảng kẻ ô, dò lộ, so sách) và tests/sinhhoc-ktpl10-ck2.js (phần ôn đúng chữ chủ đề của kho giữa kì II, dò lộ với kho
// đó, bài không có chủ đề riêng). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có hình, câu trả lời bằng số, câu sắp xếp, câu tự luận, câu có mã Python và câu cần đối chiếu bảng nhận ra bằng một đoạn chữ của đề (has:
// đúng một câu trong kho, đúng đề ghi ở id); đáp án tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp; câu tự luận
// so với thang chấm và chạy lại mã của bài gợi ý).
// Tin học (Bài 20–30, 33–34, Python): mỗi khung mã (hình nền bg viền line, mỗi dòng một chữ cỡ 14 cách đều 20, lùi 16 mỗi bậc khối lệnh, dòng
// vừa khung) đọc lại thành mã Python, kiểm tra cú pháp (ast.parse) rồi chạy bằng python3: số, chữ chương trình in ra; mã lỗi Python báo và dòng
// báo lỗi (Bài 29: ZeroDivisionError, IndexError, NameError, TypeError, ValueError, IndentationError, SyntaxError); chỗ trống dieu_kien thay lần
// lượt bằng từng lựa chọn; lựa chọn là một cách sửa chương trình thì sửa rồi chạy lại (đúng một lựa chọn cho kết quả đề cần); ý của câu đúng/sai
// 4 ý tính bằng cách chạy mã đã sửa theo ý đó. Phạm vi của biến (Bài 28): biến gán trong hàm là biến của riêng hàm, hàm đọc được giá trị biến
// của chương trình chính lúc được gọi, global (câu tự luận). Chỉ dùng lệnh sách dạy (range một hay hai tham số, không cắt lát, không sort; thêm
// upper, lower, title của Bài 28 và sum của Bài 29). Bảng kết quả kiểm thử đọc lại bằng code; giả thuyết về lỗi tính lại trên từng dòng của bảng.
// Công nghệ (Thiết kế và công nghệ, Bài 11–21): ôn đúng chữ chủ đề của kho giữa kì II; câu sắp xếp theo các bước của quy trình thiết kế kĩ thuật
// (Bài 18), các bước lập bản vẽ chi tiết (Bài 14); điện năng tiết kiệm tính lại; sơ đồ tư duy (chủ đề chính ở giữa, các nhánh nối với tâm) và
// bảng (phân tích giải pháp, số liệu đo) đọc lại bằng code; màu báo mức an toàn, nguyên tắc 6R, khâu của định hướng thân thiện với môi trường,
// SCAMPER, 5W1H đối chiếu bảng ghi trong script theo sách in năm 2026 (MAU_AN_TOAN, SAU_R, KHAU, SCAMPER, W5H1).
// Rồi: chữ (dấu thanh kiểu sách “hoá”, “khoá”, “thoả”; số từ 1 000 ngăn hàng nghìn bằng khoảng trắng, trừ mã Python và kết quả chương trình in ra;
// dấu phẩy thập phân ngoài mã; không đơn vị hành chính cũ), lời dặn (sách, phạm vi, trọng tâm, trường học khác phạm vi; không có câu về đề chung
// của Sở, không ghi “Có lời giải từng câu.”), sáu mã gắn vào ck2-l10 và phạm vi Tin học, Công nghệ của kì thi, mức độ và ma trận 10 – 8 – 7
// (phần ôn đúng chữ chủ đề của kho giữa kì II; chủ đề mới là tên bài, hai bài liền nhau nối bằng “. ”, như mục lục trong README của cuốn), mỗi
// chủ đề mới ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp
// kiểu Đ/S, Tin học ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai,
// là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn của mỗi đề, không là lựa chọn duy
// nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề
// cố định thì không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 12-tin.js, 9-tin.js, 12-congnghe.js, 8-congnghe.js
// và kho giữa kì II (cặp hai âm tiết chung). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và giữa câu ôn với câu cùng chủ đề của kho giữa kì
// II (đề “Ôn chủ đề” rút chung; số ở vị trí kết quả của câu kia; chuỗi 3 từ của đáp án bằng chữ, cả chữ trong hình, in ra với DO_LO=1 để xem tay,
// đã xem ghi ở DA_XEM). Có sách ở ../OnUp-Book thì so mọi trường chữ, cả chữ trong hình và lời dặn, với chữ OCR của mọi cuốn (không chuỗi 8 từ
// nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ). Bộ dò lộ, khung mã, bộ
// đọc bảng và sơ đồ tư duy tự thử với câu, hình cố ý viết sai. CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/tin-congnghe10-ck2.js → in MATH OK (cần python3; biến môi trường PYTHON đổi lệnh chạy).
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
   BAI: chủ đề, các bài của chủ đề (tên chủ đề là tên các bài nối bằng “. ”, đúng như mục lục trong README của cuốn), chủ đề ôn (true: đúng chữ
   chủ đề của kho giữa kì II cùng môn). KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng. NHAC: các ý lời dặn phải có; CUOI:
   câu cuối của lời dặn (đề có tự luận thêm “Câu tự luận: tự chấm theo thang.”). */
const CHU_DE_TIN = ["Câu lệnh lặp for. Câu lệnh lặp while", "Kiểu dữ liệu danh sách. Một số lệnh làm việc với dữ liệu danh sách",
  "Xâu kí tự. Một số lệnh làm việc với xâu kí tự", "Hàm trong Python. Tham số của hàm", "Phạm vi của biến",
  "Nhận biết lỗi chương trình. Kiểm thử và gỡ lỗi chương trình", "Nghề thiết kế đồ hoạ máy tính. Nghề phát triển phần mềm"];
const CHU_DE_CN = ["Hình chiếu trục đo. Hình chiếu phối cảnh", "Biểu diễn quy ước ren. Bản vẽ cơ khí",
  "Bản vẽ xây dựng. Vẽ kĩ thuật với sự trợ giúp của máy tính", "Khái quát về thiết kế kĩ thuật. Quy trình thiết kế kĩ thuật",
  "Những yếu tố ảnh hưởng đến thiết kế kĩ thuật", "Nguyên tắc thiết kế kĩ thuật", "Phương pháp, phương tiện hỗ trợ thiết kế kĩ thuật"];
const MON = [
  { ma: "tin", ten: "Tin học", sach: "tin-hoc-10", ki: "ti", PHAM_VI: "Tin học: Bài 20–30, 33–34, trọng tâm Bài 28–30, 33–34.",
    BAI: [[CHU_DE_TIN[0], [20, 21], true], [CHU_DE_TIN[1], [22, 23], true], [CHU_DE_TIN[2], [24, 25], true], [CHU_DE_TIN[3], [26, 27], true],
      [CHU_DE_TIN[4], [28], false], [CHU_DE_TIN[5], [29, 30], false], [CHU_DE_TIN[6], [33, 34], false]],
    KHONG: { 31: /^Thực hành/, 32: /^Ôn tập/ },
    NHAC: ["Cuối năm (sách Kết nối tri thức, Tin học 10, Bài 20–30, 33–34)", "trọng tâm là phạm vi của biến (Bài 28)", "Phần ôn giữ tên chủ đề của đề giữa kì II",
      "Bài 31, 32 là thực hành, ôn tập", "Trường chỉ kiểm tra từ Bài 21"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." },
  { ma: "congnghe", ten: "Công nghệ", sach: "cong-nghe-10-thiet-ke-va-cong-nghe", ki: "cn", PHAM_VI: "Công nghệ: Thiết kế và công nghệ Bài 11–21, trọng tâm Bài 19–21.",
    BAI: [[CHU_DE_CN[0], [11, 12], true], [CHU_DE_CN[1], [13, 14], true], [CHU_DE_CN[2], [15, 16], true], [CHU_DE_CN[3], [17, 18], true],
      [CHU_DE_CN[4], [19], false], [CHU_DE_CN[5], [20], false], [CHU_DE_CN[6], [21], false]],
    KHONG: {},
    NHAC: ["Cuối năm (sách Kết nối tri thức, Công nghệ 10 – Thiết kế và công nghệ, Bài 11–21)", "trọng tâm là những yếu tố ảnh hưởng đến thiết kế kĩ thuật (Bài 19)",
      "Phần ôn giữ tên chủ đề của đề giữa kì II", "Trường học sách Công nghệ 10 – Công nghệ trồng trọt", "chỉ kiểm tra Chương III"],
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
  m.BAI.forEach(([t, , on]) => assert.equal(t in m.cuM, on, m.ma + ": chủ đề " + t + (on ? " là chủ đề ôn, phải có ở kho giữa kì II" : " là chủ đề mới, không có ở kho giữa kì II")));
  assert.deepEqual(Object.keys(m.cuM), m.BAI.filter((b) => b[2]).map((b) => b[0]), m.ma + ": phần ôn gồm đủ các chủ đề của kho giữa kì II");
});
const [TIN, CN] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối năm lớp 10, phạm vi của kì thi ghi đúng các bài của BAI
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck2-l10");
  const baiCua = (s) => s.split(", ").flatMap((r) => { const [a, b] = r.split("–").map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); });
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck2-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck2-l10 ghi “" + m.PHAM_VI + "”");
    const [, ca, tam] = /Bài ([\d–, ]+), trọng tâm Bài ([\d–, ]+)\.$/.exec(m.PHAM_VI);
    assert.deepEqual(m.BAI.flatMap((b) => b[1]).sort((a, b) => a - b), baiCua(ca), m.ma + ": các chủ đề phủ đúng các bài của phạm vi");
    assert.deepEqual(m.BAI.filter((b) => !b[2]).flatMap((b) => b[1]).sort((a, b) => a - b), baiCua(tam), m.ma + ": các chủ đề mới là các bài trọng tâm");
  });
}

/* ---------- số ---------- */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "dài # mm") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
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
/* Bảng kẻ ô (như tests/tin-congnghe10-gk2.js): đường kẻ mảnh tô ink nằm ngang (kẻ hết bề rộng) hay thẳng đứng (kẻ hết chiều cao), các hàng cao
   bằng nhau; mỗi ô nhiều nhất một chữ, căn trái cách mép trái ô 6, cách mép trên 18, vừa ô; nhiều nhất một hàng chữ đậm. Trả về { o, hang, cot }. */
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
/* Sơ đồ tư duy (Công nghệ 10, Bài 21, tr. 120; như sơ đồ của tests/tin-congnghe6-gk2.js): chủ đề chính là một hình bầu dục tô sun-soft ở giữa
   hình, có đúng một dòng chữ; mỗi nhánh là một hình chữ nhật tô acc-soft có một dòng chữ, nối với tâm chủ đề chính bằng một đường thẳng tới tâm
   của nhánh; chi tiết là chữ màu muted đặt ngay dưới một nhánh; chữ không chạm nhau, nằm trong khung; đường nối không cắt qua nhánh khác. Trả về
   { chinh, nhanh: [chữ của nhánh], chiTiet }. */
const docSoDoTuDuy = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "sơ đồ tư duy");
  const K = khung(svg), TX = texts(svg), E = tags(svg, "ellipse"), Rc = tags(svg, "rect"), L = tags(svg, "line");
  kiemChu(svg, TX);
  assert.ok(E.length === 1 && E[0].fill === "sun-soft", "sơ đồ tư duy: đúng một hình bầu dục tô sun-soft");
  const el = E[0], cx = num(el, "cx"), cy = num(el, "cy");
  assert.ok(close(cx, K.w / 2) && close(cy, K.h / 2), "sơ đồ tư duy: chủ đề chính ở giữa hình");
  const trongEl = TX.filter((t) => ((+t.x - cx) / num(el, "rx")) ** 2 + ((+t.y - 5 - cy) / num(el, "ry")) ** 2 <= 1);
  assert.equal(trongEl.length, 1, "sơ đồ tư duy: một dòng chữ trong chủ đề chính");
  assert.ok(Rc.length >= 3 && Rc.every((r) => r.fill === "acc-soft"), "sơ đồ tư duy: ít nhất ba nhánh, nhánh là hình chữ nhật tô acc-soft");
  assert.equal(L.length, Rc.length, "sơ đồ tư duy: mỗi nhánh một đường nối");
  const trongR = (p, r) => p[0] >= num(r, "x") && p[0] <= num(r, "x") + num(r, "width") && p[1] >= num(r, "y") && p[1] <= num(r, "y") + num(r, "height");
  const nhanh = Rc.map((r) => {
    const tam = [num(r, "x") + num(r, "width") / 2, num(r, "y") + num(r, "height") / 2];
    assert.equal(L.filter((l) => close(num(l, "x1"), cx) && close(num(l, "y1"), cy) && close(num(l, "x2"), tam[0]) && close(num(l, "y2"), tam[1])).length, 1, "sơ đồ tư duy: đường nối đi từ tâm chủ đề chính tới tâm nhánh");
    const chu = TX.filter((t) => trongR([+t.x, +t.y - 5], r));
    assert.equal(chu.length, 1, "sơ đồ tư duy: một dòng chữ trong mỗi nhánh");
    assert.ok(rong(chu[0]) <= num(r, "width") - 8, "sơ đồ tư duy: chữ vừa nhánh: " + chu[0].t);
    Rc.filter((x) => x !== r).forEach((x) => assert.ok(![0.25, 0.5, 0.75].some((k) => trongR([cx + k * (tam[0] - cx), cy + k * (tam[1] - cy)], x)), "sơ đồ tư duy: đường nối không cắt qua nhánh khác"));
    return chu[0].t;
  });
  const chiTiet = TX.filter((t) => t.fill === "muted");
  chiTiet.forEach((t) => assert.ok(Rc.some((r) => Math.abs(+t.x - (num(r, "x") + num(r, "width") / 2)) < 1 && +t.y > num(r, "y") + num(r, "height") && +t.y < num(r, "y") + num(r, "height") + 24), "sơ đồ tư duy: chi tiết đặt ngay dưới một nhánh: " + t.t));
  assert.equal(TX.length, 1 + nhanh.length + chiTiet.length, "sơ đồ tư duy: mọi chữ là chủ đề chính, nhánh hoặc chi tiết");
  return { chinh: trongEl[0].t, nhanh, chiTiet: chiTiet.length };
};

/* ---------- Python (Tin học 10, Bài 20–30): đọc khung mã, chạy bằng python3 ---------- */
const PY = process.env.PYTHON || "python3";
try { execFileSync(PY, ["-I", "-c", "import ast, sys"], { stdio: "pipe" }); }
catch (e) { assert.fail("cần python3 để chạy mã Python của đề: " + e.message); }
let soLanChay = 0;
// chạy một đoạn mã: { out } (bỏ dấu xuống dòng cuối) hay { err, dong } (dòng cuối của thông báo lỗi, dòng của mã báo lỗi); quá BUOC_MAX bước
// (đếm bằng sys.settrace) là lặp mãi: { err: "LẶP MÃI" }
const BUOC_MAX = 200000;
const chayPy = (ma) => { soLanChay++;
  const boc = "import sys, traceback\nma = sys.stdin.read()\nn = [0]\ndef dem(f, s, a):\n    n[0] += 1\n    if n[0] > " + BUOC_MAX + ":\n        raise SystemExit('LẶP MÃI')\n    return dem\n" +
    "try:\n    code = compile(ma, '<ma>', 'exec')\nexcept SyntaxError as e:\n    sys.stdout.flush()\n    sys.stderr.write('DONG ' + str(e.lineno) + '\\n' + type(e).__name__ + ': ' + str(e.msg) + '\\n')\n    sys.exit(1)\n" +
    "sys.settrace(dem)\ntry:\n    exec(code, {'__name__': '__main__'})\nexcept Exception as e:\n    sys.settrace(None)\n    tb = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == '<ma>']\n" +
    "    sys.stdout.flush()\n    sys.stderr.write('DONG ' + str(tb[-1].lineno if tb else 0) + '\\n' + type(e).__name__ + ': ' + str(e) + '\\n')\n    sys.exit(1)\n";
  try { return { out: execFileSync(PY, ["-I", "-c", boc], { input: ma, encoding: "utf8", timeout: 30000, stdio: ["pipe", "pipe", "pipe"] }).replace(/\n$/, "") }; }
  catch (e) { const s = String(e.stderr || e.message).trim(), d = /DONG (\d+)/.exec(s);
    return { err: /LẶP MÃI/.test(s) ? "LẶP MÃI" : s.split("\n").pop(), dong: d ? +d[1] : 0, out: String(e.stdout || "").replace(/\n$/, "") }; } };
const inRa = (ma) => { const r = chayPy(ma); assert.ok(r.err === undefined, "mã Python lỗi (" + r.err + "):\n" + ma); return r.out; };
const loiCua = (ma) => { const r = chayPy(ma); assert.ok(r.err !== undefined, "mã Python cần báo lỗi:\n" + ma); return r; };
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
// chỉ dùng lệnh sách dạy (Bài 16–30): range một hay hai tham số; phương thức của danh sách, xâu như Bài 23, 25; hàm có sẵn của Bảng 26.1; upper,
// lower, title (Bài 28, tr. 139); sum (Bài 29, tr. 144)
const LENH_SACH = new Set(["print", "range", "len", "int", "str", "float", "input", "abs", "round", "chr", "ord", "type", "list", "bool", "divmod",
  "append", "insert", "remove", "clear", "find", "split", "join", "upper", "lower", "title", "sum"]);
const kiemLenh = (ma, at, them = []) => {
  const goi = [...ma.replace(/"[^"]*"/g, '""').matchAll(/(?:\.|\b)([A-Za-z_]\w*)\(/g)].map((x) => x[1]);
  const tuDinh = new Set([...ma.matchAll(/def (\w+)\(/g)].map((x) => x[1]).concat(them));
  goi.forEach((g) => assert.ok(LENH_SACH.has(g) || tuDinh.has(g), at + ": lệnh “" + g + "” sách chưa dạy"));
  [...ma.matchAll(/range\(([^()]*(?:\([^()]*\))?[^()]*)\)/g)].forEach((x) => assert.ok(x[1].split(",").length <= 2, at + ": range chỉ một hay hai tham số như sách: " + x[0]));
  assert.ok(!/\[[^\]]*:[^\]]*\]/.test(ma.replace(/"[^"]*"/g, '""')), at + ": sách chưa dạy cắt lát xâu, danh sách");
};
// các mã lỗi ngoại lệ của Bảng trong Bài 29 (tr. 143): câu hỏi mã lỗi chỉ lấy đáp án, lựa chọn trong bảng này
const MA_LOI = ["ZeroDivisionError", "IndexError", "NameError", "TypeError", "ValueError", "IndentationError", "SyntaxError"];
const tenLoi = (r) => r.err.split(":")[0];

/* ---------- bảng theo sách in năm 2026 (OnUp-Book; page-N là trang in N − 1) ---------- */
// quy trình thiết kế kĩ thuật (Công nghệ 10, Bài 18, Hình 18.2, tr. 105): việc của tình huống ứng với từng bước (mỗi việc khớp đúng một bước)
const QUY_TRINH = ["Xác định vấn đề", "Tìm hiểu tổng quan", "Xác định yêu cầu", "Đề xuất, đánh giá, lựa chọn giải pháp", "Xây dựng nguyên mẫu cho giải pháp",
  "Kiểm chứng giải pháp", "Lập hồ sơ kĩ thuật"];
const VIEC_QUY_TRINH = [/^Hỏi .*bất tiện/, /^Tìm hiểu .*đang bán/, /^Ghi yêu cầu/, /phương án.*chọn/, /mẫu để dùng thử/];
// các bước lập bản vẽ chi tiết (Công nghệ 10, Bài 14, tr. 81–82; việc của tình huống ứng với từng bước): tìm hiểu công dụng, yêu cầu; chọn phương án biểu diễn; vẽ các hình biểu diễn; ghi
// kích thước, yêu cầu kĩ thuật, khung tên
const LAP_BVCT = [/dùng để làm gì/, /^Chọn hướng chiếu/, /^Vẽ mờ .*tô đậm/, /^Ghi kích thước/];
// màu báo mức an toàn (Bài 19, tr. 111)
const MAU_AN_TOAN = { "đỏ": /nguy hiểm/i, "hổ phách": /thận trọng/i, "xanh": /an toàn/i };
// nguyên tắc 6R (Bài 20, tr. 117, Thông tin bổ sung): nghĩa của từng chữ (lựa chọn viết lại bằng lời khác sách)
const SAU_R = { Recycle: /tái chế/, Reduce: /^Giảm bớt/, Rethink: /^Cân nhắc kĩ|^Nghĩ kĩ/, Repair: /sửa chữa/, Reuse: /^Dùng lại|^Tận dụng lại/, Refuse: /^Không chấp nhận/ };
// định hướng thiết kế thân thiện với môi trường theo khâu (Bài 20, bảng ở tr. 117)
const KHAU = ["Vật liệu", "Sản xuất", "Sử dụng", "Tái chế"];
// SCAMPER (Bài 21, tr. 121): bảy phương diện (phương diện cuối gồm sắp xếp lại, đảo ngược)
const SCAMPER = { Substitute: "Thay thế", Combine: "Kết hợp", Adapt: "Thích nghi", Modify: "Thay đổi", "Put to other uses": "Đổi cách dùng", Eliminate: "Loại ra",
  Rearrange: "Sắp xếp lại", Reverse: "Đảo ngược" };
// kĩ thuật đặt câu hỏi 5W1H (Bài 21, tr. 120)
const W5H1 = ["Cái gì", "ở đâu", "khi nào", "tại sao", "ai", "như thế nào"];
// lựa chọn đứng theo thứ tự của bảng các bước (mỗi lựa chọn khớp đúng một bước)
const theoBuoc = (q, BUOC) => { const k = q.o.map((o) => { const i = BUOC.findIndex((re) => re.test(o)); assert.ok(i >= 0 && BUOC.filter((re) => re.test(o)).length === 1, "ô khớp đúng một bước: " + o); return i; });
  assert.equal(new Set(k).size, BUOC.length, "đủ các bước"); return [...q.o].sort((a, b) => k[q.o.indexOf(a)] - k[q.o.indexOf(b)]); };

/* ---------- các câu cần tính ----------
   Mỗi mục: id (ti1, ti2, cn1, cn2: môn, đề), has (đoạn chữ của đề bài), right (tính lại đáp án) hay essay (kiểm tra thang chấm). */
const motLuaChon = (q, ok) => { const c = q.o.filter(ok); assert.equal(c.length, 1, "đúng một lựa chọn đáp ứng yêu cầu, có " + c.length + ": " + c.join(" | ")); return c[0]; };
const thayDong = (ma, cu, moi) => { assert.ok(ma.split("\n").includes(cu), "mã có dòng “" + cu + "”"); return ma.split("\n").map((d) => (d === cu ? moi : d)).join("\n"); };
const CHECKS = [
  // Tin học, Đề 1
  { id: "ti1", has: "Bạn Nam muốn in các số từ 9 lùi về 5", right: (q) => { const ma = maCua(q); assert.ok(ma.includes("range(9, 4)"));
    assert.equal(inRa(ma), "", "vùng rỗng, không in ra gì"); return "Không hiện số nào"; } },
  { id: "ti1", has: "tính dần các số của dãy này", right: (q) => { const ma = maCua(q); let a = 1, b = 1; while (b <= 100) [a, b] = [b, a + b];
    assert.equal(+inRa(ma), b, "tính lại bằng JS"); return b; } },
  { id: "ti1", has: "Cho danh sách A = [5, 8, 2]", right: (q) => motLuaChon(q, (o) => chayPy("A = [5, 8, 2]\n" + o + "\nprint(A)").out === "[5, 9, 2]") },
  { id: "ti1", has: "rồi in ra độ dài của A", right: (q) => { const ma = maCua(q); let d = 0; for (let k = 1; k < 30; k++) if (k % 5 === 3) d++;
    assert.ok(ma.includes("range(1, 30)") && ma.includes("k % 5 == 3"), "mã khớp lời giải"); assert.equal(+inRa(ma), d, "đếm lại bằng JS"); return d; } },
  { id: "ti1", has: "duyệt từng kí tự của xâu s để tạo xâu t", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "Với câu tục ngữ ghi ở xâu s", right: (q) => { const ma = maCua(q), s = /^s = "([^"]*)"/.exec(ma)[1];
    const d = s.split(" ").filter((w) => [...w.normalize("NFC")].length >= 4).length; assert.equal(+inRa(ma), d, "đếm lại bằng JS (chữ có dấu là một kí tự)"); return d; } },
  { id: "ti1", has: "Hàm có sẵn type() của Python", right: (q) => { assert.equal(inRa('print(type(2.5) == float, type("2.5") == str)'), "True True"); assert.ok(/kiểu/.test(q.o[0])); return q.o[0]; } },
  { id: "ti1", has: "Biến so được gán giá trị cả ở chương trình chính", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "gọi hàm tien trong vòng lặp", right: (q) => { const ma = maCua(q), gia = so(ma, "gia = #")[0]; assert.ok(!/^    gia =/m.test(ma), "hàm không gán gia");
    assert.equal(+inRa(ma), gia * (1 + 2 + 3), "tính lại bằng JS"); return gia * 6; } },
  { id: "ti1", has: "Xét chương trình có hàm chu_vi trong hình", right: (q) => { const ma = maCua(q), r = chayPy(ma);
    assert.ok(/^print\(p\)$/.test(ma.split("\n").pop()), "dòng cuối là print(p)");
    return yTheo(q, ["print(c) in ra 14", "dùng được biến p", "print(p) làm chương trình dừng", "p = 0 trước dòng def"], [
      r.out === "14", r.err === undefined, r.err !== undefined && tenLoi(r) === "NameError", inRa(ma.replace(/^def /m, "p = 0\ndef ")).split("\n").pop() === "14"]); } },
  { id: "ti1", has: "gọi hàm dem_chan hai lần", right: (q) => inRa(maCua(q)) },
  { id: "ti1", has: "cần đếm số lần gọi hàm bam()", essay: (q) => {
    const ma = maCua(q), r = loiCua(ma);
    assert.ok(r.err.startsWith("UnboundLocalError") && r.dong === 3, "mã gốc báo lỗi ở dòng thứ ba: " + r.err);
    assert.equal(inRa(thayDong(ma, "def bam():", "def bam():\n    global luot")), "3", "thêm global luot thì in ra 3");
    assert.equal(inRa("luot = 0\ndef bam(n):\n    return n + 1\nfor i in range(3):\n    luot = bam(luot)\nprint(luot)"), "3", "cách viết khác (tham số, giá trị trả lại) in ra 3");
    coThang(q, "dòng thứ ba", "global luot", "in ra 3", "def bam(n): return n + 1", "luot = bam(luot)"); } },
  { id: "ti1", has: "Khi so_ban bằng 0", right: (q) => { const lenh = /bằng lệnh (\w+ = \w+ \/\/ \w+)\./.exec(q.q)[1], r = loiCua("so_keo = 30\nso_ban = 0\n" + lenh);
    assert.equal(r.dong, 3, "lệnh chia của đề bài báo lỗi");
    ["print(5 / 0)", "print(5 // 0)", "print(5 % 0)"].forEach((m) => assert.equal(tenLoi(loiCua(m)), "ZeroDivisionError")); return tenLoi(r); } },
  { id: "ti1", has: "dừng lại và báo lỗi ở dòng thứ mấy", right: (q) => { const r = loiCua(maCua(q)); assert.equal(tenLoi(r), "TypeError"); assert.equal(r.out, "", "chưa in gì trước khi báo lỗi"); return r.dong; } },
  { id: "ti1", has: "kiểm thử dữ liệu ở vùng biên", right: (q) => { const [a, b] = so(q.q, "số nguyên từ # đến #"), [nguong] = so(q.q, "điểm từ # trở lên");
    const can = [a, nguong - 1, nguong, b].join(", "); return motLuaChon(q, (o) => o === can); } },
  { id: "ti1", has: "Danh sách diem ghi ba điểm số của bạn Lan", right: (q) => { const ma = maCua(q), r = chayPy(ma), sua = ma.replace("i <= len(diem)", "i < len(diem)");
    assert.ok(sua !== ma);
    return yTheo(q, ["Khi i bằng 3", "tổng điểm là 22", "không phải lỗi cú pháp", "thành dấu <"], [
      /gây ra lỗi/.test(q.o[0]) && r.err !== undefined && tenLoi(r) === "IndexError" && r.dong === 5 && chayPy(ma.replace("    tong = tong + diem[i]", "    if i == 3:\n        print(\"DEN 3\")\n        break\n    tong = tong + diem[i]")).out === "DEN 3\n22",
      r.out === "22", r.err !== undefined && tenLoi(r) !== "SyntaxError", inRa(sua) === "22"]); } },
  // Tin học, Đề 2
  { id: "ti2", has: "lập phương của các số 1, 2, 3", right: (q) => { const ma = maCua(q), can = so(q.q, "nhỏ hơn #: ")[0];
    const day = []; for (let k = 1; k * k * k < can; k++) day.push(k * k * k); assert.ok(q.q.includes(day.join(" ")), "đề bài ghi đúng dãy số");
    return motLuaChon(q, (o) => { const r = chayPy(ma.replace("dieu_kien", o)); return r.err === undefined && r.out.trim() === day.join(" "); }); } },
  { id: "ti2", has: "nhân đôi một vài phần tử của danh sách A", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: 'Với s = "Python"', right: () => inRa('s = "Python"\nprint(s[0] + s[len(s) - 1])') },
  { id: "ti2", has: "chỉ nhận mật khẩu dài từ 8 kí tự", right: (q) => { const ma = maCua(q), doi = (mk) => ma.replace(/^mk = "[^"]*"/, 'mk = "' + mk + '"');
    return yTheo(q, ["co_so có giá trị True", 'mk = "hoa20277"', "Chương trình in ra True.", 'mk = "hoatrang"'], [
      inRa(ma + "\nprint(co_so)").split("\n").pop() === "True", inRa(doi("hoa20277")) === "True", inRa(ma) === "True", inRa(doi("hoatrang")) === "True"]); } },
  { id: "ti2", has: "Biểu thức nào cho số nguyên 305", right: (q) => { assert.ok(q.q.includes('s = "305"'));
    return motLuaChon(q, (o) => chayPy('s = "305"\nx = ' + o + "\nprint(x, type(x) == int)").out === "305 True"); } },
  { id: "ti2", has: "Hai hàm a và b trong hình", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "tham số của hàm dien_tich", right: (q) => { const ma = maCua(q); assert.equal(+inRa(ma), 5 * 5 * 3 + 2, "tính lại bằng JS"); return +inRa(ma); } },
  { id: "ti2", has: "Xét chương trình có hàm f trong hình", right: (q) => { const ma = maCua(q), r = chayPy(ma + "\nprint(m)");
    return yTheo(q, ["k của chương trình chính bằng 5", "in ra 10 4", "print(m)", "print(f(1), k)"], [
      inRa(ma + "\nprint(k)").split("\n").pop() === "5", inRa(ma) === "10 4", r.err !== undefined && tenLoi(r) === "NameError",
      inRa(thayDong(ma, "print(f(k), k)", "print(f(1), k)")) === "4 4"]); } },
  { id: "ti2", has: "Hàm tien_lai trong hình", right: (q) => inRa(maCua(q)) },
  { id: "ti2", has: "cần cộng 7 rồi 8 vào biến tong", right: (q) => { const ma = maCua(q);
    assert.equal(inRa(ma), "0", "mã gốc in ra 0");
    const D = ma.split("\n"); assert.ok(D[2] === "    moi = tong + d" && D[4] === "cong_diem(7)" && D[5] === "cong_diem(8)", "số dòng trong các lựa chọn khớp khung mã");
    const sua = [
      [/^Thay dòng 5, 6 bằng tong = cong_diem\(7\) và tong = cong_diem\(8\)$/, () => thayDong(thayDong(ma, "cong_diem(7)", "tong = cong_diem(7)"), "cong_diem(8)", "tong = cong_diem(8)")],
      [/^Thêm dòng global tong vào đầu thân hàm cong_diem$/, () => thayDong(ma, "def cong_diem(d):", "def cong_diem(d):\n    global tong")],
      [/^Đổi dòng 3 thành tong = tong \+ d, giữ nguyên các dòng khác$/, () => thayDong(ma, "    moi = tong + d", "    tong = tong + d")],
      [/^Đổi dòng cuối thành print\(moi\)$/, () => thayDong(ma, "print(tong)", "print(moi)")]];
    return motLuaChon(q, (o) => { const s = sua.find(([re]) => re.test(o)); assert.ok(s, "lựa chọn là một cách sửa đã biết: " + o); return chayPy(s[1]()).out === "15"; }); } },
  { id: "ti2", has: "lệnh sau lùi vào 6 dấu cách", right: () => { const r = loiCua("s = 0\nfor k in range(3):\n    s = s + k\n      print(k)"); assert.equal(r.dong, 4); return tenLoi(r); } },
  { id: "ti2", has: "gõ nhầm thành dòng lệnh if diem = 10:", right: () => { const r = loiCua("diem = 9\nif diem = 10:\n    print(diem)"); assert.equal(r.dong, 2); return tenLoi(r); } },
  { id: "ti2", has: "cộng các số ghi trong xâu s", right: (q) => { const r = loiCua(maCua(q)); assert.equal(r.dong, 4); return tenLoi(r); } },
  { id: "ti2", has: "Bạn Hoa viết hàm tb(a, b, c)", right: (q) => { const B = docBang(q.svg);
    assert.deepEqual(B.o[0], ["Bộ test", "Kết quả đúng", "Hàm trả lại"]);
    const dong_ = B.o.slice(1).map((r) => ({ v: r[0].split(", ").map(Number), dung: +r[1], tra: +r[2], chu: r[2] }));
    dong_.forEach((d) => { assert.equal(d.dung, sum(d.v) / 3, "cột kết quả đúng là trung bình cộng");
      assert.equal(inRa("def tb(a, b, c):\n    return a + b + c / 3\nprint(tb(" + d.v.join(", ") + "))"), d.chu, "hàm viết thiếu ngoặc trả lại đúng như bảng"); });
    assert.ok(dong_.some((d) => d.tra === d.dung) && dong_.some((d) => d.tra !== d.dung), "bảng có bộ test cho kết quả đúng và bộ cho kết quả sai");
    const GT = [[/chỉ c được chia cho 3/, (a, b, c) => a + b + c / 3], [/cho 2 thay vì/, (a, b, c) => (a + b + c) / 2], [/Quên cộng số a/, (a, b, c) => (b + c) / 3], [/chưa chia/, (a, b, c) => a + b + c]];
    return motLuaChon(q, (o) => { const g = GT.find(([re]) => re.test(o)); assert.ok(g, "lựa chọn là một giả thuyết đã biết: " + o); return dong_.every((d) => close(g[1](...d.v), d.tra)); }); } },
  { id: "ti2", has: "tính tích 1 × 2 × 3 × 4 × 5", right: (q) => { const ma = maCua(q), r = chayPy(ma), sua = ma.replace("range(1, 5)", "range(1, 6)");
    assert.ok(sua !== ma, "khung mã có range(1, 5)");
    const p0 = ma.replace(/^p = 1$/m, "p = 0"); assert.ok(p0 !== ma, "dòng đầu là p = 1");
    return yTheo(q, ["dừng giữa chừng", "Chương trình in ra ", "Nếu đổi dòng đầu thành p = 0 thì chương trình vẫn in ra", "range(1, 6)"], [
      r.err !== undefined, r.out === String(so(q.o[1], "in ra #")[0]), inRa(p0) === String(so(q.o[2], "vẫn in ra #")[0]),
      inRa(sua) === String(1 * 2 * 3 * 4 * 5)]); } },
  // Công nghệ, Đề 1
  { id: "cn1", has: "hộp đựng cơm giữ ấm", right: (q) => { assert.equal(QUY_TRINH.length, 7); return theoBuoc(q, VIEC_QUY_TRINH); } },
  { id: "cn1", has: "màu hổ phách", right: (q) => motLuaChon(q, (o) => MAU_AN_TOAN["hổ phách"].test(o)) },
  { id: "cn1", has: "bóng đèn sợi đốt 40 W", right: (q) => { const [p1] = so(q.q, "sợi đốt # W"), [p2] = so(q.q, "LED # W"), [h] = so(q.q, "bật đèn # giờ"), [ngay] = so(q.q, "sau # ngày");
    assert.ok(q.x.includes(vn((p1 - p2) * h * ngay)) && q.x.includes(vn((p1 - p2) * h * ngay / 1000)), "lời giải ghi đúng các bước"); return (p1 - p2) * h * ngay / 1000; } },
  { id: "cn1", has: "Reuse có nghĩa là gì", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(["Recycle", "Reduce", "Rethink"].some((k) => SAU_R[k].test(o)), "lựa chọn sai là nghĩa của chữ R khác: " + o));
    return motLuaChon(q, (o) => SAU_R.Reuse.test(o)); } },
  { id: "cn1", has: "hộp đựng bút cho học sinh", essay: (q) => coThang(q, "nhựa mới", "lớp sơn", "dán chết", "nhựa tái chế", "tháo rời", "tách riêng") },
  { id: "cn1", has: "Nhóm bạn Hiếu lập hình bên", right: (q) => { const S = docSoDoTuDuy(q.svg); assert.ok(q.q.includes(S.chinh.toLowerCase()), "chủ đề chính đúng sản phẩm của đề");
    assert.ok(S.nhanh.length >= 4, "ít nhất bốn nhánh"); return "Sơ đồ tư duy (Mindmap)"; } },
  { id: "cn1", has: "Kĩ thuật đặt câu hỏi 5W1H", right: (q) => motLuaChon(q, (o) => { const c = o.split(", "); return c.length === W5H1.length && c.every((x, i) => x.toLowerCase() === W5H1[i].toLowerCase()); }) },
  { id: "cn1", has: "nhớ tắt quạt, tắt đèn khi ra về", right: (q) => { const B = docBang(q.svg), ten_ = B.o[0].slice(1), yeu = B.o.find((r) => r[0] === "Điểm yếu"), manh = B.o.find((r) => r[0] === "Điểm mạnh");
    assert.deepEqual(B.o.map((r) => r[0]), ["", "Điểm mạnh", "Điểm yếu", "Thú vị"], "bảng phân tích điểm mạnh, điểm yếu, tính thú vị");
    assert.ok(/không ai nhớ/.test(q.q) && /đồng ý cho lắp điện/.test(q.q));
    // loại giải pháp có điểm yếu là hay bị quên; giải pháp còn lại có điểm yếu là phải lắp điện, điều nhà trường đã đồng ý
    const bi = ten_.filter((t, i) => !/quên/.test(yeu[i + 1])); assert.equal(bi.length, 1, "chỉ một giải pháp không phụ thuộc trí nhớ");
    assert.ok(/lắp điện/.test(yeu[ten_.indexOf(bi[0]) + 1]), "điểm yếu của giải pháp được chọn là điều nhà trường đã đồng ý");
    const i = ten_.indexOf(bi[0]); return motLuaChon(q, (o) => o.startsWith(bi[0] + ",") && o.toLowerCase().includes(manh[i + 1].toLowerCase())); } },
  // Công nghệ, Đề 2
  { id: "cn2", has: "tay nắm cửa tủ", right: (q) => theoBuoc(q, LAP_BVCT) },
  { id: "cn2", has: "giữ nước trên 60 °C của ba loại bình", right: (q) => { const B = docBang(q.svg), gio = B.o[1].slice(1).map((s) => so(s, "# giờ")[0]), max = Math.max(...gio);
    return motLuaChon(q, (o) => { const m = /ít nhất (\d+) giờ/.exec(o); return !!m && +m[1] === max + 1; }); } },
  { id: "cn2", has: "Refuse có nghĩa là gì", right: (q) => motLuaChon(q, (o) => SAU_R.Refuse.test(o)) },
  { id: "cn2", has: "đèn báo mức tiêu thụ điện", right: (q) => { assert.deepEqual([...q.o].sort(), [...KHAU].sort(), "lựa chọn là bốn khâu của bảng định hướng"); return KHAU[2]; } },
  { id: "cn2", has: "thay riêng lưỡi dao hay dây điện khi hỏng", right: (q) => { assert.ok(q.o.every((o) => o in SAU_R)); assert.ok(SAU_R.Repair.test("dễ sửa chữa")); return "Repair"; } },
  { id: "cn2", has: "gắn thêm đèn pin vào cán ô", right: (q) => { q.o.forEach((o) => { const m = /^(.+) \((.+)\)$/.exec(o); assert.ok(m && SCAMPER[m[2]] === m[1], "phương diện SCAMPER ghi đúng tên: " + o); });
    return motLuaChon(q, (o) => o.endsWith("(Combine)")); } },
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
        if (MA_LOI.includes(q.o[0])) assert.ok(q.o.every((o) => MA_LOI.includes(o)), "lựa chọn là mã lỗi ngoại lệ của bài học");
      }
    }
    if (q.svg && LOAI_HINH.get(q.svg) === "khung mã") kiemLenh(docKhungPy(q.svg), at);
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu tự luận, câu có mã Python nào cũng phải được tính lại, đọc lại ở trên
const coMa = (q) => /[a-z_]\w*\(.*\)|\bin \[|=\s*\[/.test([q.q].concat(q.o || []).join(" "));
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "order" || (m === TIN && q.type === "mc" && (coMa(q) || q.o.some((o) => MA_LOI.includes(o)))))
  .forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// lựa chọn là một đoạn mã thì cũng chỉ dùng lệnh sách dạy
TIN.kho.filter((q) => q.type === "mc" && coMa(q)).forEach((q) => q.o.forEach((o) => /\(/.test(o) && !/^[A-ZĐ]/.test(o) && kiemLenh(o.replace(/^def /, ""), ten.get(q), [...q.q.matchAll(/def (\w+)\(/g)].map((x) => x[1]))));
{
  const loai = (m, kind) => m.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  assert.ok(TIN.kho.filter((q) => q.svg).every((q) => ["khung mã", "bảng"].includes(LOAI_HINH.get(q.svg))), "Tin học: hình là khung mã Python hay bảng kết quả kiểm thử");
  assert.ok(loai(TIN, "bảng") >= 1, "Tin học: có bảng kết quả kiểm thử");
  TIN.DE.forEach((id) => assert.ok(TIN.kho.filter((q) => q.src === id && q.svg && LOAI_HINH.get(q.svg) === "khung mã").length >= 8, id + ": ít nhất tám câu có khung mã"));
  ["sơ đồ tư duy", "bảng"].forEach((k) => assert.ok(loai(CN, k) >= 1, "Công nghệ: có hình " + k));
  CN.DE.forEach((id) => assert.ok(CN.kho.some((q) => q.src === id && q.svg), id + ": có câu có hình"));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, trừ mã Python (đoạn mã trong “…”, lựa chọn là mã hay là kết quả chương trình in ra,
    // số trong xâu "…") và năm
    if (m === TIN && (q.svg || /[a-z_]\w*\(/.test(q.q)) && (q.o || []).includes(s)) return;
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
  // mỗi chủ đề có ít nhất 10 câu chấm tự động trong các đề có sẵn của khối, môn (đề “Ôn chủ đề”); chủ đề mới có đủ ngay trong kho này
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  CHU_DE.forEach((t) => assert.ok(file.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  m.BAI.filter((b) => !b[2]).forEach(([t]) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề mới dưới 10 câu chấm tự động trong kho: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề là tên các bài liền nhau, đúng như mục lục trong README của cuốn ở OnUp-Book; bài nằm giữa phạm vi mà không có chủ đề: KHONG
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)\. ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b]) => assert.equal(t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục"));
    const bai = m.BAI.flatMap((b) => b[1]), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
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
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/tin-congnghe10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của 12-tin.js
   (câu Python, hướng nghiệp lớp 10 của đề thi thử tốt nghiệp), 9-tin.js, 12-congnghe.js (câu Thiết kế kĩ thuật lớp 10 của đề thi thử),
   8-congnghe.js và của kho giữa kì II cùng môn, số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp
   của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "chương trình trong hình", "trong hình", "ở hình bên", "in ra gì", "sau đây", "dưới đây", "bao nhiêu", "danh sách", "xâu kí tự",
    "thiết kế kĩ thuật", "phần mềm", "mã lỗi", "đúng hay sai"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-tin.js", "9-tin.js", "12-congnghe.js", "8-congnghe.js"];
  FILE.forEach((f) => assert.ok(BANKS.some((b) => b.file === f), "có kho " + f + " để so"));
  const ca = BANKS.filter((b) => FILE.includes(b.file) || /^(?:tin|congnghe)10-gk2-de\d$/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q) }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")}`); }); }));
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  if (process.env.DO_GAN) console.log("Gần trùng (xem tay):\n" + gan_.join("\n"));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (cách nói chung, không phải nội dung riêng của đáp án nào): bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["của vật thể", "phần tử của", "các phần tử", "giá trị trong", "kiểu dữ liệu", "của sản phẩm", "của người dùng"]);
// đã xem (Phiên N10-ck2-tin-congnghe): chữ chung, câu kia không nói tới điều câu này hỏi. Câu phương chiếu l của kho giữa kì II (cngk1#1) và câu
// mặt tranh của hình chiếu phối cảnh hai điểm tụ (cn1#1) cùng có “không song song” nhưng nói về hai việc khác nhau (phương chiếu của trục đo, mặt
// tranh của phối cảnh), lời giải câu này không cho biết đáp án câu kia. Câu nghề thiết kế thời trang của kho giữa kì II (cngk1#24) có “Kiến trúc
// sư cảnh quan” là một lựa chọn sai, không nói kiến trúc sư cảnh quan làm gì.
const DA_XEM = [];
// tên riêng nhiều chữ: mỗi tên tính là một từ khi so với chữ của sách và của kho khác
const GOP = ["Kết nối tri thức", "Thiết kế và công nghệ", "Công nghệ trồng trọt"];
// cụm từ chung của môn: tên sách, tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_TIN, ...CHU_DE_CN, ...QUY_TRINH, "Công nghệ 10 – Thiết kế và công nghệ", "Công nghệ 10 – Công nghệ trồng trọt", "sách Kết nối tri thức",
  "mỗi ý sau đúng hay sai", "phụ huynh đối chiếu với đề cương của trường", "Câu tự luận: tự chấm theo thang", "Phần ôn giữ tên chủ đề của đề giữa kì II",
  "Câu lệnh lặp for", "Câu lệnh lặp while", "Kiểu dữ liệu danh sách", "Một số lệnh làm việc với dữ liệu danh sách", "Xâu kí tự", "Một số lệnh làm việc với xâu kí tự",
  "Hàm trong Python", "Tham số của hàm", "Nhận biết lỗi chương trình", "Kiểm thử và gỡ lỗi chương trình", "Nghề thiết kế đồ hoạ máy tính", "Nghề phát triển phần mềm",
  "Hình chiếu trục đo", "Hình chiếu phối cảnh", "Biểu diễn quy ước ren", "Bản vẽ cơ khí", "Bản vẽ xây dựng", "Vẽ kĩ thuật với sự trợ giúp của máy tính",
  "Khái quát về thiết kế kĩ thuật", "Quy trình thiết kế kĩ thuật", "phương tiện hỗ trợ thiết kế kĩ thuật", "hình chiếu phối cảnh một điểm tụ",
  "hình chiếu phối cảnh hai điểm tụ", "phép chiếu xuyên tâm", "phép chiếu song song", "đường đỉnh ren", "đường chân ren", "nét liền đậm", "nét liền mảnh",
  "bản vẽ chi tiết", "bản vẽ lắp", "yêu cầu kĩ thuật", "nguyên tắc lặp đi lặp lại", "nguyên tắc đơn giản hoá", "nguyên tắc tối thiểu tài chính",
  "nguyên tắc tiết kiệm tài nguyên", "nguyên tắc bảo vệ môi trường", "phát triển bền vững", "năng lượng tái tạo", "vòng đời sản phẩm", "phương pháp động não",
  "sơ đồ tư duy", "kĩ thuật đặt câu hỏi"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = [];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), cả câu của kho giữa kì II cùng chủ đề, nên
   xét mọi cặp câu cùng môn của kho này (trừ cặp có câu tự luận nằm cùng một ô rút 1 câu) và cặp câu ôn với câu cùng chủ đề của kho giữa kì II
   (không tính tự luận). Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”,
   “bằng”, “được”, “đạt”, “in ra”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách thành các chuỗi 3 từ
   liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung của môn CUM_CHUNG); chuỗi có
   trong đề bài, lựa chọn đúng, lời giải, thang chấm, chữ trong hình của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì
   in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở câu sắp xếp kia thì in ra. */
const DON_VI = "(?:mm|kWh|Wh|giờ|ngày|lần|nghìn đồng)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt|in ra))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×*/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/\[\]]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, M, tenCau, chap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && chap(p, q) && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
// cặp câu của kho này với nhau; cặp câu ôn với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, không rút tự luận)
MON.forEach((m) => {
  const moi = new Set(m.kho), cu = m.cu.filter((q) => m.BAI.some((b) => b[2] && b[0] === q.topic));
  const r = doLo(m.kho.concat(cu), m.M, (q) => ten.get(q), (p, q) => (moi.has(p) && moi.has(q)) || ((moi.has(p) || moi.has(q)) && p.topic === q.topic && p.type !== "essay" && q.type !== "essay"));
  lo.push(...r.lo); chuLo.push(...r.chuLo);
});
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

/* ---------- tự thử: bộ dò lộ, khung mã, bộ đọc bảng và sơ đồ tư duy bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => { const r = tatCa.filter((q) => q.q.includes(has)); assert.equal(r.length, 1, "tự thử: cần đúng một câu có “" + has + "”"); return r[0]; };
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, TIN.M, CN.M), (q) => q.q.slice(0, 40)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  // số ở vị trí kết quả của câu kia: lộ; số không ở vị trí kết quả: không lộ; đáp án bằng chữ có ở câu kia: in ra để xem
  const fibo = tim("tính dần các số của dãy này"), dem = tim("rồi in ra độ dài của A");
  assert.deepEqual(thuLo([fibo, gia(dem, "Số đó bằng " + fibo.ans + ".")]), [vn(fibo.ans) + " "]);
  assert.deepEqual(thuLo([fibo, gia(dem, "Có " + fibo.ans + " số.")]), []);
  const led = tim("bóng đèn sợi đốt 40 W"), mau = tim("màu hổ phách");
  assert.deepEqual(thuLo([led, gia(mau, "Tiết kiệm được " + vn(led.ans) + " kWh.")]), [vn(led.ans) + " kWh"]);
  const dt = tim("Kĩ thuật đặt câu hỏi 5W1H");
  assert.ok(thuLo([dt, gia(mau, "Hỏi: cái gì, ở đâu, khi nào?")]).includes("cái gì ở"));
  // khung mã: dòng lùi sai, dòng quá rộng, mã sai cú pháp; lệnh sách chưa dạy
  const sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const km = fibo.svg;
  sai(docKhungPy, km.replace('<text x="28" y="86"', '<text x="12" y="86"'), "khung mã: khối lệnh của while không lùi vào");
  sai(docKhungPy, km.replace(">c = a + b<", ">c = a + b + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1<"), "khung mã: dòng quá rộng");
  sai(docKhungPy, km.replace(">while b &lt;= 100:<", ">while b &lt;= 100<"), "khung mã: thiếu dấu “:” sau while");
  assert.throws(() => kiemLenh("A = [3, 1]\nA.sort()\nprint(A)", "tự thử"), undefined, "lệnh sort sách chưa dạy");
  assert.throws(() => kiemLenh("for k in range(1, 9, 2):\n    print(k)", "tự thử"), undefined, "range ba tham số sách chưa dạy");
  // chạy mã: dòng báo lỗi, mã lỗi
  const r1 = chayPy("x = 1\ny = [1]\nprint(y[x])"); assert.ok(r1.dong === 3 && tenLoi(r1) === "IndexError", "đọc đúng dòng, mã lỗi");
  const r2 = chayPy("print(1)\nif True\n    print(2)"); assert.ok(r2.dong === 2 && tenLoi(r2) === "SyntaxError", "lỗi cú pháp: đọc đúng dòng");
  // bảng: chữ lệch khỏi ô; sơ đồ tư duy: nhánh không nối với tâm, chữ ra ngoài nhánh, hai hình bầu dục
  const bg = tim("Bạn Hoa viết hàm tb(a, b, c)").svg, sd = tim("Nhóm bạn Hiếu lập hình bên").svg;
  sai(docBang, bg.replace('x="7" y="45"', 'x="9" y="45"'), "bảng: chữ không căn trái trong ô");
  sai(docSoDoTuDuy, sd.replace(/x2="(\d+)" y2="26"/, (m, x) => `x2="${+x + 4}" y2="26"`), "sơ đồ tư duy: đường nối không tới tâm nhánh");
  sai(docSoDoTuDuy, sd.replace('<ellipse ', '<ellipse cx="10" cy="10" rx="4" ry="4" fill="sun-soft"/><ellipse '), "sơ đồ tư duy: hai hình bầu dục");
  sai(docSoDoTuDuy, sd.replace(/(<rect x="8" y="12" width=")96(")/, "$170$2"), "sơ đồ tư duy: chữ không vừa nhánh, đường nối lệch tâm");
}

MON.forEach((m) => console.log(`${m.ten} 10 cuối năm: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất + ngắn nhất ở ${m.le} câu nhiều lựa chọn (Đề 1, Đề 2); ` +
  "câu chấm tự động mỗi chủ đề (kho này / cả các kì của khối): " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length + "/" +
    BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)).filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng; " + soLanChay + " lần chạy python3.");
console.log("MATH OK");
