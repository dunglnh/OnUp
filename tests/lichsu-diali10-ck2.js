// Kiểm tra ngân hàng Lịch sử 10 và Địa lí 10 giữa kì II của Phiên N10-gk2-lichsu-diali (data/banks/10-lichsu.js, data/banks/10-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali12-gk2.js (bộ đọc
// biểu đồ, trình tự sự kiện, gộp tên riêng khi so chữ với sách, dò lộ) và tests/sinhhoc-ktpl10-gk2.js (lời dặn, chủ đề của khối 10, so gần
// trùng với kho cùng nội dung). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id);
// số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp; câu tự luận so với thang chấm và bài
// gợi ý).
// Lịch sử (Bài 8–9): trục thời gian các thời kì của văn minh Đông Nam Á (bảng GIAI_DOAN theo Hình 2 của Bài 8, sách in năm 2026 tr. 52:
// vạch, nhãn thời kì ở giữa hai vạch, mốc ghi dưới vạch), trình tự sự kiện (câu sắp xếp, ý “A diễn ra trước B” nếu có; bảng SU_KIEN theo
// sách in năm 2026, tr. 51–55).
// Địa lí (Bài 17–25): tỉ suất gia tăng dân số tự nhiên, cơ học (‰ rồi %), GDP bình quân đầu người, tỉ trọng của khu vực dịch vụ trong GDP,
// năng suất lúa, tỉ lệ nhóm tuổi đọc từ tháp dân số; năm loại hình đọc lại bằng code: tháp dân số (thanh của nam, nữ mỗi nhóm tuổi, số ghi
// khớp bề dài, nhóm tuổi liền nhau từ dưới lên), cột hai dãy, tròn, đường (trục số, số ghi trên hình khớp vị trí, chú giải, năm); nhận xét
// của câu đọc hình xét lại bằng số đọc được (mỗi lựa chọn đúng một luật, đúng một lựa chọn đúng); dân số trẻ, già theo ngưỡng của sách
// (Bài 19: dưới 15 tuổi trên 35% và từ 65 tuổi dưới 7%; già khi từ 65 tuổi trên 14%).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”; không “huyện”, “63 tỉnh”; tên tỉnh
// theo 34 đơn vị hành chính cấp tỉnh, tỉnh đã nhập năm 2025 chỉ ghi kèm tên mới), lời dặn (sách, phạm vi, trường học khác phạm vi; không có
// câu về đề chung của Sở, không ghi “Có lời giải từng câu.”), môn, lịch thi và phạm vi của gk2-l10, mức độ và ma trận 10 – 8 – 7 (chủ đề
// theo tên Chủ đề 5 và ba mục lớn của Bài 9 Lịch sử, tên Chương 7–10 Địa lí, đối chiếu mục lục trong README của cuốn và đề mục trong chữ
// OCR), mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S,
// Địa lí ít nhất 4 câu trả lời ngắn đáp án là số, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai, là
// lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có
// chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề cố
// định thì không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 12-lichsu.js, 12-diali.js, 6-lsdl.js, 9-lsdl.js
// (cặp hai âm tiết chung; lớp 6 cũng học Văn Lang – Âu Lạc, Chăm-pa, Phù Nam). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (số ở vị trí
// kết quả của câu kia, ngày tháng của các sự kiện trong câu về trình tự thời gian: không được có; chuỗi 3 từ của đáp án bằng chữ in ra với
// DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình tự thử với câu, hình cố ý viết sai. Có sách ở ../OnUp-Book thì so mọi
// trường chữ (cả lời dặn) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ thành một từ (không chuỗi 8 từ
// nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác, cả câu riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1
// in chuỗi 6 từ).
// Chạy: node tests/lichsu-diali10-gk2.js → in MATH OK.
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
   CHU_DE_LS, CHU_DE_DL: chủ đề theo thứ tự của sách; BAI: chủ đề, các bài của chủ đề và nguồn của tên (chuỗi: tên chủ đề, chương trong mục
   lục của README; số k: đề mục “k. …” của bài trong chữ OCR); NHAC: các ý lời dặn phải có (sách, phạm vi, trường học khác); CUOI: câu cuối của
   lời dặn (đề có tự luận thêm “Câu tự luận: tự chấm theo thang.”). */
const CHU_DE_LS = ["Văn minh Đông Nam Á thời cổ – trung đại", "Văn minh Văn Lang – Âu Lạc", "Văn minh Chăm-pa", "Văn minh Phù Nam", "Văn minh Đại Việt",
  "Các dân tộc Việt Nam. Đời sống vật chất và tinh thần", "Khối đại đoàn kết dân tộc trong lịch sử Việt Nam"];
const CHU_DE_DL = ["Một số quy luật của vỏ địa lí", "Địa lí dân cư", "Các nguồn lực, một số tiêu chí đánh giá sự phát triển kinh tế",
  "Địa lí ngành nông nghiệp, lâm nghiệp, thuỷ sản", "Địa lí ngành công nghiệp", "Địa lí ngành dịch vụ", "Phát triển bền vững và tăng trưởng xanh"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-10", ki: "ls", PHAM_VI: "Lịch sử: Bài 8–9.",
    BAI: [[CHU_DE_LS[0], [8], "Chủ đề 5. VĂN MINH ĐÔNG NAM Á THỜI CỔ – TRUNG ĐẠI"], [CHU_DE_LS[1], [9], 1], [CHU_DE_LS[2], [9], 2], [CHU_DE_LS[3], [9], 3]],
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Lịch sử 10, bản chỉnh sửa năm 2026, Bài 8–9)", "Bài 7 (cách mạng công nghiệp thời hiện đại)", "Bài 10 (văn minh Đại Việt)"],
    CUOI: "phụ huynh đối chiếu với đề cương của trường." },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-10", ki: "dl", PHAM_VI: "Địa lí: Bài 17–25.",
    BAI: [[CHU_DE_DL[0], [17, 18], "Chương 7. Một số quy luật của vỏ địa lí"], [CHU_DE_DL[1], [19, 20], "Chương 8. Địa lí dân cư"],
      [CHU_DE_DL[2], [21, 22], "Chương 9. Các nguồn lực, một số tiêu chí đánh giá sự phát triển kinh tế"],
      [CHU_DE_DL[3], [23, 24, 25], "Chương 10. Địa lí ngành nông nghiệp, lâm nghiệp, thuỷ sản"]],
    NHAC: ["Giữa học kì II (sách Kết nối tri thức, Địa lí 10, Bài 17–25)", "Trường bắt đầu học kì II từ Bài 19", "Bài 26–29", "Số liệu trong các câu có biểu đồ là số liệu tự đặt."],
    CUOI: "Một số câu cần máy tính cầm tay." }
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
const [LS, DL] = MON;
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

/* Tháp dân số: [{ nhom, tu, den, nam, nu }] theo nhóm tuổi từ dưới lên. Thanh của nam kết thúc ở cùng một đường dọc bên trái, thanh của nữ
   bắt đầu ở cùng một đường dọc bên phải, mỗi hàng một nhóm tuổi (chữ ở giữa hai thanh), hàng sát nhau đều; số % ghi ngay ngoài đầu thanh, bề
   dài thanh tỉ lệ với số ghi (cùng một tỉ lệ cho cả tháp); chữ “Nam” ở trên phía trái, “Nữ” ở trên phía phải. */
const docThap = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "tháp");
  const tx = texts(svg), hcn = tags(svg, "rect");
  const nam_ = hcn.filter((r) => close(num(r, "x") + num(r, "width"), Math.min(...hcn.map((q) => num(q, "x") + num(q, "width"))))), nu_ = hcn.filter((r) => close(num(r, "x"), Math.max(...hcn.map((q) => num(q, "x")))));
  assert.ok(nam_.length >= 4 && nam_.length === nu_.length && nam_.length + nu_.length === hcn.length, "mỗi nhóm tuổi một thanh của nam, một thanh của nữ");
  const giua = (num(nam_[0], "x") + num(nam_[0], "width") + num(nu_[0], "x")) / 2;
  assert.ok(num(nam_[0], "x") + num(nam_[0], "width") < num(nu_[0], "x"), "thanh của nam bên trái, của nữ bên phải");
  const tieuDe = (s) => tx.filter((t) => t.t === s);
  assert.ok(tieuDe("Nam").length === 1 && +tieuDe("Nam")[0].x < giua && tieuDe("Nữ").length === 1 && +tieuDe("Nữ")[0].x > giua, "chữ Nam ở trái, Nữ ở phải");
  const k = {}, hang = nam_.map((a) => {
    const b = nu_.filter((r) => close(num(r, "y"), num(a, "y")) && close(num(r, "height"), num(a, "height")));
    assert.equal(b.length, 1, "hàng nào cũng có thanh của nam và của nữ");
    const yy = num(a, "y") + num(a, "height") / 2, hangChu = tx.filter((t) => Math.abs(+t.y - 5 - yy) <= 2);
    const soNam = hangChu.filter((t) => t["text-anchor"] === "end" && close(+t.x, num(a, "x") - 4)), soNu = hangChu.filter((t) => t["text-anchor"] === "start" && close(+t.x, num(b[0], "x") + num(b[0], "width") + 4));
    const nhom = hangChu.filter((t) => t["text-anchor"] === "middle" && close(+t.x, giua));
    assert.ok(soNam.length === 1 && soNu.length === 1 && nhom.length === 1, "mỗi hàng: số của nam ngoài đầu thanh trái, nhóm tuổi ở giữa, số của nữ ngoài đầu thanh phải");
    const v = [val(soNam[0].t), val(soNu[0].t)];
    k.nam = k.nam || num(a, "width") / v[0];
    [[num(a, "width"), v[0]], [num(b[0], "width"), v[1]]].forEach(([w, s]) => assert.ok(Math.abs(w / k.nam - s) <= 0.051 / k.nam + 1e-9, `thanh dài ${w} không khớp số ${s}% (tỉ lệ ${k.nam.toFixed(2)})`));
    const m = /^(\d+) – (\d+)$|^(\d+)\+$/.exec(nhom[0].t); assert.ok(m, "nhóm tuổi ghi “15 – 29” hay “65+”: " + nhom[0].t);
    return { y: num(a, "y"), h: num(a, "height"), nhom: nhom[0].t, tu: +(m[1] || m[3]), den: m[2] ? +m[2] : Infinity, nam: v[0], nu: v[1] };
  }).sort((a, b) => b.y - a.y);
  hang.forEach((r, i) => i && assert.ok(r.tu === hang[i - 1].den + 1 && close(hang[i - 1].y - r.y, hang[0].y - hang[1].y) && hang[i - 1].y - r.y >= r.h, "nhóm tuổi liền nhau từ dưới lên, các hàng cách đều, không chồng nhau"));
  assert.ok(hang[0].tu === 0 && hang[hang.length - 1].den === Infinity, "tháp từ 0 tuổi đến nhóm cao nhất");
  assert.ok(Math.abs(sum(hang.map((r) => r.nam + r.nu)) - 100) < 1e-9, "các nhóm của cả nam và nữ cộng lại 100%");
  return hang;
};
const nhomTuoi = (h, tu, den) => sum(h.filter((r) => r.tu >= tu && r.den <= den).map((r) => r.nam + r.nu));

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
// câu nhiều lựa chọn xét từng lựa chọn bằng luật (biểu thức chữ → hàm tính trên số liệu): lựa chọn nào cũng khớp đúng một luật, đúng một
// lựa chọn đúng; trả về lựa chọn đúng (so với o[0])
const dungMot = (q, LUAT) => {
  const dung = q.o.filter((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "lựa chọn nào cũng có đúng một luật: " + o); return l[0][1](l[0][0]); });
  assert.equal(dung.length, 1, "đúng một lựa chọn đúng: " + JSON.stringify(dung)); return dung[0];
};


/* ---------- Lịch sử: bảng theo sách in năm 2026 ----------
   GIAI_DOAN: ba thời kì của văn minh Đông Nam Á thời cổ – trung đại (Hình 2, Bài 8, tr. 52): [mốc đầu, mốc cuối như chữ trên trục thời gian,
   lựa chọn mô tả thời kì]. SU_KIEN: [chữ nhận ra trong ô sắp xếp hay trong ý đúng/sai, thời điểm để so, cách ghi trong lời giải, trang in]. */
const GIAI_DOAN = [[null, "Thế kỉ VII", "mới hình thành, bước đầu phát triển"], ["Thế kỉ VII", "Cuối thế kỉ XV", "phát triển rực rỡ"],
  ["Cuối thế kỉ XV", "Thế kỉ XIX", "có chuyển biến lớn do tác động của phương Tây"]];
const SU_KIEN = [
  ["Phật giáo bắt đầu xuất hiện", "0001", "khoảng những thế kỉ đầu Công nguyên", 53], ["Hồi giáo bắt đầu xuất hiện", "1250", "khoảng thế kỉ XIII", 53],
  ["phát hiện khu đền Bô-rô-bu-đua", "1814", "năm 1814", 51], ["trùng tu khu đền Bô-rô-bu-đua", "1983", "đầu năm 1983", 51]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const theoThoiGian = (q) => { const sk = q.o.map(suKien); sk.forEach(([, , ghi]) => coX(q, ghi)); assert.equal(new Set(sk.map((s) => s[1])).size, sk.length, "các sự kiện khác thời điểm nhau");
  return [...q.o].sort((a, b) => (suKien(a)[1] < suKien(b)[1] ? -1 : 1)); };

/* ---------- các câu cần tính ----------
   id: ls1, ls2 (Lịch sử Đề 1, 2), dl1, dl2 (Địa lí Đề 1, 2); has: đoạn chữ có trong đúng một câu của môn. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng của câu sắp xếp, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu
   tự luận (thang chấm, bài gợi ý). */
const tangLT = (a) => a.every((v, i) => !i || v > a[i - 1]), giamLT = (a) => a.every((v, i) => !i || v < a[i - 1]);
const tl = (x) => vn(Math.round(x * 10) / 10); // một chữ số thập phân như lời giải ghi (1,6 lần)
const CHECKS = [
  // ---- Lịch sử ----
  { id: "ls1", has: "chia hành trình phát triển của văn minh Đông Nam Á thời cổ – trung đại thành ba thời kì", right: (q) => {
    const tk = docTruc(q.svg), [k] = /thời kì (\(\d\)), văn minh Đông Nam Á$/.exec(q.q).slice(1), p = tk.find((t) => t.nhan === k);
    assert.deepEqual(tk.map((t) => [t.tu, t.den]), GIAI_DOAN.map((g) => [g[0], g[1]]), "các mốc trên trục đúng bảng GIAI_DOAN");
    const g = GIAI_DOAN.find((x) => x[0] === p.tu && x[1] === p.den);
    const thuong = (t) => t[0].toLowerCase() + t.slice(1);
    assert.ok(g, "thời kì " + k + " có trong bảng GIAI_DOAN"); coX(q, thuong(g[1])); if (g[0]) coX(q, thuong(g[0]));
    return g[2]; } },
  { id: "ls2", has: "Sắp xếp các sự kiện sau trong lịch sử văn hoá Đông Nam Á theo trình tự thời gian", right: theoThoiGian },
  { id: "ls1", has: "được du nhập từ bên ngoài vào nước ta", essay: (q) => {
    coThang(q, "không đồng ý", "Phùng Nguyên", "khuôn đúc, nồi nấu đồng", "trống đồng"); coX(q, "Không đồng ý", "Phùng Nguyên", "Làng Cả", "trống đồng"); } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "Cho tháp dân số của quốc gia M", right: (q) => {
    const h = docThap(q.svg), tre = nhomTuoi(h, 0, 14), gia = nhomTuoi(h, 65, Infinity);
    const LUAT = [
      [/^Đáy tháp rộng, đỉnh hẹp: M có cơ cấu dân số trẻ$/, () => tre > 35 && gia < 7],
      [/^Tháp hình chum: M có cơ cấu dân số già$/, () => gia > 14],
      [/^Người từ 65 tuổi trở lên chiếm hơn 7% số dân$/, () => gia > 7],
      [/^Người dưới 15 tuổi chiếm chưa tới một phần ba số dân$/, () => tre < 100 / 3]
    ];
    coX(q, `${vn(h[0].nam)} + ${vn(h[0].nu)} = ${vn(tre)} (%)`, `= ${vn(gia)} (%)`); return dungMot(q, LUAT); } },
  { id: "dl1", has: "744 nghìn trẻ em sinh ra còn sống", right: (q) => {
    const [d] = so(q.q, "số dân trung bình # triệu người"), [s, t] = so(q.q, "có # nghìn trẻ em sinh ra còn sống và # nghìn người chết"), ds = d * 1e6;
    const sinh = (s * 1000) / ds * 1000, tu = (t * 1000) / ds * 1000, v = (sinh - tu) / 10;
    assert.equal(q.unit, "%"); coX(q, `= ${vn(sinh)} (‰)`, `= ${vn(tu)} (‰)`, `${vn(sinh)} − ${vn(tu)} = ${vn(sinh - tu)} (‰), tức ${vn(v)} (%)`); return v; } },
  { id: "dl1", has: "tạo ra 520 tỉ USD giá trị GDP", right: (q) => {
    const [g, d] = so(q.q, "tạo ra # tỉ USD giá trị GDP; dân số nước này là # triệu người"), v = (g * 1e9) / (d * 1e6);
    assert.equal(q.unit, "USD/người"); coX(q, `${vn(g * 1e9)} : ${vn(d * 1e6)} = ${vn(v)}`); return v; } },
  { id: "dl1", has: "tỉ trọng các khu vực trong GDP của quốc gia T", right: (q) => {
    const c = docTron(q.svg), ns = Object.keys(c).sort(), [a, b] = ns, N = "Nông nghiệp, lâm nghiệp và thuỷ sản", C = "Công nghiệp và xây dựng", D = "Dịch vụ";
    const doi = (k) => c[b][k] - c[a][k], nhoNhat = (n, k) => Object.values(c[n]).every((v) => v >= c[n][k]), lonNhat = (n, k) => Object.values(c[n]).every((v) => v <= c[n][k]);
    const LUAT = [
      [/^Tỉ trọng nông nghiệp, lâm nghiệp và thuỷ sản giảm, dịch vụ tăng$/, () => doi(N) < 0 && doi(D) > 0],
      [/^Tỉ trọng công nghiệp và xây dựng giảm mạnh nhất$/, () => doi(C) < 0 && [N, D].every((k) => doi(k) > doi(C))],
      [/^Dịch vụ luôn chiếm tỉ trọng nhỏ nhất trong GDP$/, () => ns.every((n) => nhoNhat(n, D))],
      [/^Năm (\d{4}), nông nghiệp, lâm nghiệp và thuỷ sản chiếm tỉ trọng lớn nhất$/, (m) => lonNhat(m[1], N)]
    ];
    coX(q, `từ ${vn(c[a][N])}% giảm còn ${vn(c[b][N])}%`, `từ ${vn(c[a][C])}% lên ${vn(c[b][C])}%`, `từ ${vn(c[a][D])}% lên ${vn(c[b][D])}%`); return dungMot(q, LUAT); } },
  { id: "dl1", has: "thu hoạch được 3 960 tấn thóc", right: (q) => {
    const [t, s] = so(q.q, "thu hoạch được # tấn thóc trên # ha lúa"), v = (t * 10) / s;
    assert.equal(q.unit, "tạ/ha"); coX(q, `${vn(t)} tấn = ${vn(t * 10)} tạ`, `${vn(t * 10)} : ${vn(s)} = ${vn(v)}`); return v; } },
  { id: "dl1", has: "sản lượng thuỷ sản của quốc gia V chia theo khai thác và nuôi trồng", right: (q) => {
    const c = docCot(q.svg, "Triệu tấn"), ns = Object.keys(c).map(Number).sort((a, b) => a - b), dau = ns[0], cuoi = ns[ns.length - 1];
    const K = (n) => c[n]["Khai thác"], N = (n) => c[n]["Nuôi trồng"], T = (n) => K(n) + N(n);
    const LUAT = [
      [/^Sản lượng nuôi trồng tăng nhanh hơn so với khai thác$/, () => N(cuoi) / N(dau) > K(cuoi) / K(dau)],
      [/^Sản lượng khai thác luôn lớn hơn sản lượng nuôi trồng$/, () => ns.every((n) => K(n) > N(n))],
      [/^Tổng sản lượng năm (\d{4}) gấp hơn hai lần năm (\d{4})$/, (m) => T(+m[1]) > 2 * T(+m[2])],
      [/^Sản lượng nuôi trồng giảm trong giai đoạn (\d{4}) – (\d{4})$/, (m) => N(+m[2]) < N(+m[1])]
    ];
    coX(q, `từ ${vn(K(dau))} lên ${vn(K(cuoi))} triệu tấn (gấp khoảng ${tl(K(cuoi) / K(dau))} lần)`, `từ ${vn(N(dau))} lên ${vn(N(cuoi))} triệu tấn (gấp khoảng ${tl(N(cuoi) / N(dau))} lần)`,
      `từ ${vn(T(dau))} lên ${vn(T(cuoi))} triệu tấn`); return dungMot(q, LUAT); } },
  { id: "dl1", has: "người dân đốt rừng để trồng sắn", essay: (q) => {
    coThang(q, "tác động, phụ thuộc nhau", "Đất:", "Nước:", "Sinh vật:", "Đề xuất"); coX(q, "xói mòn", "lũ quét", "trồng lại rừng"); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "tỉ lệ dân thành thị của quốc gia H", right: (q) => {
    const c = docDuong(q.svg, "%")["Tỉ lệ dân thành thị"], v = Object.fromEntries(c.map((p) => [p.nam, p.v])), ns = c.map((p) => p.nam), tang = ns.slice(1).map((n, i) => v[n] - v[ns[i]]);
    const LUAT = [
      [/^Tỉ lệ dân thành thị tăng liên tục, năm (\d{4}) đã vượt một nửa số dân$/, (m) => tangLT(ns.map((n) => v[n])) && v[m[1]] > 50],
      [/^Tỉ lệ dân thành thị của năm sau luôn thấp hơn của năm trước$/, () => giamLT(ns.map((n) => v[n]))],
      [/^Từ năm (\d{4}) đến năm (\d{4}), tỉ lệ dân thành thị tăng chậm nhất$/, (m) => v[m[2]] - v[m[1]] === Math.min(...tang)],
      [/^Năm (\d{4}), số người sống ở nông thôn vẫn đông hơn số người ở đô thị$/, (m) => 100 - v[m[1]] > v[m[1]]]
    ];
    coX(q, c.map((p) => `${vn(p.v)}% (${p.nam})`).join(", "), tang.map((d) => vn(Math.round(d * 10) / 10)).join("; ")); return dungMot(q, LUAT); } },
  { id: "dl2", has: "Cho tháp dân số của quốc gia N", right: (q) => {
    const h = docThap(q.svg), v = nhomTuoi(h, 15, 64), giua = h.filter((r) => r.tu >= 15 && r.den <= 64);
    assert.ok(/từ 15 đến 64 tuổi/.test(q.q) && q.unit === "%"); coX(q, giua.flatMap((r) => [vn(r.nam), vn(r.nu)]).join(" + ") + " = " + vn(v) + " (%)"); return v; } },
  { id: "dl2", has: "60 nghìn người nhập cư", right: (q) => {
    const [d] = so(q.q, "số dân trung bình # triệu người"), [nh, xu] = so(q.q, "có # nghìn người nhập cư và # nghìn người xuất cư"), ds = d * 1e6;
    const a = (nh * 1000) / ds * 1000, b = (xu * 1000) / ds * 1000, v = (a - b) / 10;
    assert.equal(q.unit, "%"); coX(q, `${vn(nh * 1000)} : ${vn(ds)} × 1 000 = ${vn(a)} (‰)`, `${vn(xu * 1000)} : ${vn(ds)} × 1 000 = ${vn(b)} (‰)`, `${vn(a)} − ${vn(b)} = ${vn(a - b)} (‰), tức ${vn(v)} (%)`); return v; } },
  { id: "dl2", has: "mang lại 153 tỉ USD", right: (q) => {
    const [g] = so(q.q, "có GDP là # tỉ USD"), [d] = so(q.q, "mang lại # tỉ USD"), v = (d / g) * 100;
    assert.equal(q.unit, "%"); coX(q, `${vn(d)} : ${vn(g)} × 100 = ${vn(v)}`); return v; } }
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
        assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số");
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
assert.ok(LS.kho.filter((q) => q.svg).every((q) => LOAI_HINH.get(q.svg) === "trục thời gian"), "Lịch sử: hình chỉ là trục thời gian");
{
  const loai = (kind) => DL.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  ["cột", "tròn", "đường", "tháp"].forEach((k) => assert.ok(loai(k) >= 1, "Địa lí: có hình " + k));
  DL.DE.forEach((id) => assert.ok(DL.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình"));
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
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1814, 2024)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1[89]|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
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
const chuanDau = (s) => String(s).replace(/\s+[-–—]\s+/g, " – ").replace(/^(\d)\.\s*/, "$1. ").trim();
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
    // lời dặn: sách, phạm vi, trường học khác phạm vi; không có câu về đề chung của Sở (chỉ cuối kì), không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu/.test(note), id + ": lời dặn không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(qs.some((q) => q.type === "essay") ? m.CUOI + " Câu tự luận: tự chấm theo thang." : m.CUOI), id + ": lời dặn kết thúc bằng “" + m.CUOI + "” (đề có tự luận thêm câu tự chấm)");
  });
  // chủ đề đúng tên trong mục lục (README của cuốn ở OnUp-Book) hay đúng đề mục của bài trong chữ OCR
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md"), ocr = path.join(BOOK, "lop-10", m.sach, "chu.txt");
  if (fs.existsSync(readme) && fs.existsSync(ocr)) {
    const md = fs.readFileSync(readme, "utf8"), dong = fs.readFileSync(ocr, "utf8").split("\n").map(chuanDau);
    m.BAI.forEach(([t, b, nguon]) => {
      if (typeof nguon === "string") { assert.ok(md.includes(nguon), m.ma + ": “" + nguon + "” có trong mục lục"); assert.ok(nguon.toLowerCase().endsWith(t.toLowerCase()), m.ma + ": chủ đề “" + t + "” là tên chương, chủ đề của sách"); }
      else assert.ok(dong.includes(nguon + ". " + t), m.ma + ": chủ đề “" + t + "” là đề mục " + nguon + " của Bài " + b.join(", "));
      b.forEach((k) => assert.ok(new RegExp("Bài " + k + "\\. ").test(md), m.ma + ": Bài " + k + " có trong mục lục"));
    });
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; Lịch sử có thêm câu sắp xếp sự kiện
  assert.ok(m.kho.every((q) => (m === LS ? ["mc", "tf4", "order", "essay"] : ["mc", "tf4", "num", "essay"]).includes(q.type)), m.ma + ": dạng câu");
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   12-lichsu.js, 12-diali.js (dân số, đô thị hoá, các ngành kinh tế của Việt Nam), 6-lsdl.js (Văn Lang – Âu Lạc, Chăm-pa, Phù Nam, dân số thế
   giới, lớp vỏ địa lí), 9-lsdl.js (dân cư, nông nghiệp Việt Nam) và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp
   có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "ý nào đúng, ý nào sai", "nhận xét nào sau đây đúng", "số liệu tự đặt", "theo trình tự thời gian", "sự kiện sớm nhất đứng đầu",
    "sau đây", "bao nhiêu", "đông nam á", "văn lang – âu lạc", "chăm-pa", "phù nam", "cho biểu đồ về", "gia tăng dân số", "tỉ suất tăng tự nhiên",
    "tỉ suất", "tỉ lệ dân thành thị", "gdp bình quân đầu người", "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng", "sản lượng thuỷ sản",
    "khai thác và nuôi trồng", "sản lượng nuôi trồng", "sản lượng khai thác", "tỉ trọng", "cây công nghiệp"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["12-lichsu.js", "12-diali.js", "6-lsdl.js", "9-lsdl.js"];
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
const CUM_CHUNG = new Set(["đông nam á", "trong khu vực", "của cư dân", "đầu công nguyên", "văn lang âu", "lang âu lạc", "văn minh văn", "minh văn lang",
  "văn minh đông", "minh đông nam", "của văn minh", "người việt cổ", "nông nghiệp lâm", "nghiệp lâm nghiệp", "lâm nghiệp và", "nghiệp và thuỷ", "và thuỷ sản",
  "công nghiệp và", "nghiệp và xây", "và xây dựng", "số dân của", "tổng số dân", "của quốc gia", "của dân tộc", "khoa học công", "học công nghệ",
  "các thành phần", "quy luật địa", "phát triển của", "cơ cấu dân", "cấu dân số",
  "sự phát triển", "chăm pa có", "đại dương và", "các yếu tố",
  // Bài 10–13 và phần ôn của kho cuối năm
  "văn hoá của", "có số dân", "các dân tộc", "giữa các dân", "cư dân chăm", "dân chăm pa", "văn minh phù", "minh phù nam", "phù nam có", "ở nam bộ",
  "thuộc văn hoá", "khoảng thế kỉ", "đầu thế kỉ", "thế kỉ xix", "số dân tộc", "lê sơ có", "dân tộc thiểu", "tộc thiểu số", "cộng đồng các", "đồng các dân"]);
// đã xem (Phiên N10-gk2-lichsu-diali): chữ chung, câu kia không nói tới điều câu này hỏi. “nhiệt độ thấp” ở câu lúa mì (cây cần nhiệt độ thấp lúc
// mới mọc) không cho biết vì sao Đà Lạt mát; “thường lớn hơn” ở ý tỉ suất nhập cư, xuất cư không nói gì về GDP, GNI.
const DA_XEM = [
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
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp
   có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”, “đạt”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách
   thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung
   của môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở
   câu sắp xếp kia thì in ra để xem tay. */
const DON_VI = "(?:triệu người|nghìn người|tỉ USD|USD\\/người|USD|triệu tấn|tấn|tạ\\/ha|ha|‰|%|năm|lần)";
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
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
// Lịch sử: thời điểm của các sự kiện trong câu về trình tự thời gian (câu sắp xếp, ý “A diễn ra trước B”), ghi như lời giải, có ở câu kia thì
// lộ thứ tự (đã xem: NGAY_DA_XEM)
const ngayCua = (q) => [...new Set((q.type === "order" ? q.o : q.type === "tf4" ? q.o.flatMap((o) => { const m = /^(.+) diễn ra trước (.+)\.$/.exec(o); return m ? [m[1], m[2]] : []; }) : []).map((d) => suKien(d)[2]))];
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g.replace(/^khoảng /, "")) + "(?![\\dIVXL])").test(s);
const loNgay = (qs, M, tenCau) => {
  const cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2), ra = [];
  qs.forEach((q) => ngayCua(q).forEach((g) => qs.forEach((p) => { if (cungLuc(p, q) && chu(p).some((s) => coNgay(s, g))) ra.push(`${tenCau(p)} → ${tenCau(q)}: ngày ${g}`); })));
  return ra;
};
// thời điểm đã xem tay: trùng mà không nói thời điểm của sự kiện trong câu sắp xếp
const NGAY_DA_XEM = [];
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
const ngay = loNgay(LS.kho, LS.M, (q) => ten.get(q));
NGAY_DA_XEM.forEach((g) => assert.ok(ngay.includes(g), "dòng đã xem không còn, bỏ khỏi NGAY_DA_XEM: " + g));
lo.push(...ngay.filter((g) => !NGAY_DA_XEM.includes(g)));
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ; cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn; câu trích nguyên văn (TRICH) không tính.
   Chuỗi so phải có ít nhất 5 từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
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
  const gdp = tim("tạo ra 520 tỉ USD giá trị GDP"), xinGaPo = tim("Xin-ga-po có diện tích nhỏ");
  assert.deepEqual(thuLo([gdp, gia(xinGaPo, "GDP bình quân đầu người của nước này đạt 8 000 USD/người.")]), ["8 000 USD/người"]);
  assert.deepEqual(thuLo([gdp, gia(xinGaPo, "Năm đó có 8 000 doanh nghiệp mới.")]), []);
  const riemKe = tim("Riêm-kê");
  assert.deepEqual(thuLo([riemKe, gia(xinGaPo, "Ở " + riemKe.o[0] + " cũng vậy.")]).filter((s) => !/USD/.test(s)), [tuCua(riemKe.o[0]).join(" ")]);
  // hai ô liền nhau đúng thứ tự có ở câu sắp xếp kia: báo ở cả hai chiều
  const xep = LS.kho.filter((q) => q.type === "order"), [x1] = xep;
  assert.equal(xep.length, 1, "tự thử: một câu sắp xếp");
  assert.deepEqual(thuLo([x1, Object.assign({}, x1, { q: "Bản thử. " + x1.q, o: [x1.o[1], x1.o[2], x1.o[0], x1.o[3]] })]), [x1.o[1] + " → " + x1.o[2], x1.o[1] + " → " + x1.o[2]]);
  // thời điểm của sự kiện trong câu sắp xếp có ở câu kia; “thế kỉ VIII” không phải “thế kỉ VII”
  const thuNgay = (qs) => loNgay(qs, LS.M, (q) => q.q.slice(0, 40)).map((s) => s.replace(/^.*: /, ""));
  const congGiao = tim("Công giáo");
  assert.deepEqual(thuNgay([x1, gia(congGiao, "Sau năm 1814, người châu Âu có mặt ở nhiều nơi.")]), ["ngày năm 1814"]);
  assert.deepEqual(thuNgay([x1, gia(congGiao, "Đến thế kỉ XII, nhiều đền tháp được dựng.")]), []);
  assert.deepEqual(thuNgay([x1, gia(congGiao, "Đến thế kỉ XIII, thương nhân đã qua lại nhiều.")]), ["ngày khoảng thế kỉ XIII"]);
  // bộ đọc hình bắt được số ghi lệch, thanh lệch, mốc lệch
  const hinh = (has) => tim(has).svg, sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const cot = hinh("sản lượng thuỷ sản của quốc gia V"), tron = hinh("tỉ trọng các khu vực trong GDP"), duong = hinh("tỉ lệ dân thành thị của quốc gia H");
  const thapM = hinh("Cho tháp dân số của quốc gia M"), truc = hinh("chia hành trình phát triển của văn minh Đông Nam Á");
  sai((s) => docCot(s, "Triệu tấn"), cot.replace(">5,1<", ">5,3<"), "cột: số ghi lệch bề cao");
  sai(docTron, tron.replace(">14%<", ">16%<"), "tròn: số ghi lệch góc");
  sai((s) => docDuong(s, "%"), duong.replace(">52,4<", ">54,4<"), "đường: số ghi lệch vị trí");
  sai(docThap, thapM.replace(">19,6<", ">17,6<"), "tháp: số ghi lệch bề dài thanh");
  sai(docThap, thapM.replace(">15 – 29<", ">20 – 29<"), "tháp: nhóm tuổi không liền nhau");
  sai(docTruc, truc.replace('x="156" y="40"', 'x="170" y="40"'), "trục thời gian: nhãn thời kì không ở giữa hai mốc");
  sai(docTruc, truc.replace('<text x="208" y="84"', '<text x="200" y="84"'), "trục thời gian: mốc không ngay dưới vạch");
}

MON.forEach((m) => console.log(`${m.ten} 10 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  "câu chấm tự động mỗi chủ đề: " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
