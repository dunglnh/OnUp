// Kiểm tra ngân hàng Lịch sử 11 và Địa lí 11 giữa kì II của Phiên N11-gk2-lichsu-diali (data/banks/11-lichsu.js, data/banks/11-diali.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali10-gk2.js (bộ đọc
// biểu đồ, trục thời gian, trình tự sự kiện, gộp tên riêng khi so chữ với sách, dò lộ) và tests/sinhhoc-ktpl11-gk2.js (lời dặn theo X86,
// chủ đề rút gọn theo mục lục, bài thực hành không có chủ đề riêng). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu tự luận và các câu đối chiếu bảng theo sách nhận ra bằng một đoạn chữ của đề (has: đúng một câu
// trong kho, đúng đề ghi ở id); số liệu đọc từ chữ của đề hay từ hình, đáp án tính bằng code hay tra bảng ghi trong script (so với ans, o[0],
// o của câu sắp xếp, a của câu đúng/sai; câu tự luận so với thang chấm, bài gợi ý).
// Lịch sử (Bài 5–8; bảng theo sách in năm 2026): nước thực dân và thuộc địa ở Đông Nam Á (THUOC_DIA), cải cách ở Xiêm (XIEM), khởi nghĩa
// chống thực dân ở Đông Nam Á (KN_DNA), năm giành độc lập (DOC_LAP), ba giai đoạn đấu tranh giành độc lập (GIAI_DOAN, Hình 3 Bài 6; đọc lại
// trục thời gian: vạch, mốc ghi dưới vạch, nhãn giai đoạn ở giữa hai mốc), các cuộc kháng chiến thắng lợi (KHANG_CHIEN, Bảng 1 Bài 7), các
// hiệp ước triều Nguyễn kí với Pháp (HIEP_UOC), trình tự các cuộc khởi nghĩa thời Bắc thuộc (SU_KIEN, Bảng 1 Bài 8), phong trào Tây Sơn
// (TAY_SON, Bảng 2 Bài 8), diễn biến khởi nghĩa Lam Sơn (LAM_SON, Hình 4 Bài 8).
// Địa lí (Bài 15–16, 18–21): mật độ dân số, số dân nông thôn từ tỉ lệ dân thành thị, chi tiêu trung bình mỗi lượt khách, tỉ lệ khách du lịch,
// số lần tăng dân số, giá trị khu vực dịch vụ từ tỉ trọng trong GDP (làm tròn như đề ghi); bốn hình đọc lại bằng code (bộ đọc chép từ script
// lớp 10): cột hai dãy (xuất khẩu dầu khí và hàng hoá khác; ngô và đậu tương), tròn (cơ cấu sản lượng điện), đường (lúa mì, khoai tây); nhận
// xét của câu đọc hình xét lại bằng dungMot (mỗi lựa chọn đúng một luật, đúng một lựa chọn đúng).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”; không “huyện”, tên tỉnh theo 34 đơn
// vị hành chính cấp tỉnh, tỉnh đã nhập năm 2025 chỉ ghi kèm tên mới; Lịch sử: thế kỉ bằng số La Mã), lời dặn (X86: phạm vi, trường học khác
// phạm vi; một đến ba câu, hai đề cùng một lời dặn), môn, lịch thi và phạm vi của gk2-l11, mức độ và ma trận 10 – 8 – 7, chủ đề là tên bài
// (Lịch sử; tên rút gọn thì mọi chữ có trong tên bài), tên khu vực, quốc gia hay tên bài (Địa lí) trong mục lục của README, bài thực hành không
// có chủ đề riêng, mỗi chủ đề ít nhất 10 câu chấm tự động, dạng câu theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp
// kiểu Đ/S; Địa lí ít nhất 4 câu trả lời ngắn đáp án là số; 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn, là lựa
// chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của
// nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử (đúng ma trận; đã làm hết một đề cố định thì
// không gặp lại câu của đề đó), đề bài không trùng, đề bài không gần trùng câu của 10-lichsu.js, 10-diali.js, 12-lichsu.js, 12-diali.js
// (cả các đề thi thử tốt nghiệp có câu lớp 11), 7-lsdl.js, 8-lsdl.js, 9-lsdl.js (cặp hai âm tiết chung; lớp 7, 8 cũng học các cuộc khởi nghĩa,
// kháng chiến). Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (số ở vị trí kết quả của câu kia, ngày tháng của các sự kiện trong câu sắp
// xếp: không được có; chuỗi 3 từ của đáp án bằng chữ: DO_LO=1 để xem tay, đã xem ghi ở DA_XEM), bộ dò lộ, bộ đọc hình tự thử với câu, hình cố
// ý viết sai. Có sách ở ../OnUp-Book thì so mọi trường chữ (cả lời dặn) với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng
// nhiều chữ thành một từ (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác, cả câu riêng của các đề ngẫu
// nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/lichsu-diali11-gk2.js → in MATH OK.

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
   CHU_DE_LS, CHU_DE_DL: chủ đề theo thứ tự của sách; BAI: chủ đề, các bài của chủ đề, nguồn của tên (không ghi: tên các bài nối bằng “. ”
   theo mục lục, hay tên rút gọn ở RUT_GON mà mọi chữ có trong tên bài; chuỗi: tên khu vực, quốc gia in đậm trong mục lục); KHONG: bài trong
   phạm vi không có chủ đề riêng (bài thực hành); NHAC: các ý lời dặn phải có (phạm vi, trường học khác phạm vi); CUOI: câu cuối của lời dặn. */
const CHU_DE_LS = ["Quá trình xâm lược và cai trị của thực dân ở Đông Nam Á", "Hành trình đi đến độc lập dân tộc ở Đông Nam Á",
  "Khái quát về chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam", "Khởi nghĩa và chiến tranh giải phóng trong lịch sử Việt Nam"];
const CHU_DE_DL = ["Khu vực Tây Nam Á", "Vị trí địa lí, điều kiện tự nhiên và dân cư Hoa Kỳ", "Kinh tế Hoa Kỳ", "Liên bang Nga"];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-11", ki: "ls", PHAM_VI: "Lịch sử: Bài 5–8.",
    BAI: [[CHU_DE_LS[0], [5]], [CHU_DE_LS[1], [6]], [CHU_DE_LS[2], [7]], [CHU_DE_LS[3], [8]]],
    RUT_GON: { [CHU_DE_LS[0]]: "Quá trình xâm lược và cai trị của chủ nghĩa thực dân ở Đông Nam Á",
      [CHU_DE_LS[3]]: "Một số cuộc khởi nghĩa và chiến tranh giải phóng trong lịch sử Việt Nam (từ thế kỉ III trước Công nguyên đến cuối thế kỉ XIX)" }, KHONG: {},
    NHAC: ["Lịch sử 11, Bài 5–8", "cải cách ở Xiêm", "chỉ kiểm tra Chủ đề 4 (Bài 7–8)", "Chủ đề 5 (Bài 9–11, các cuộc cải cách)"],
    CUOI: "thì xem đề cương của trường." },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-11", ki: "dl", PHAM_VI: "Địa lí: Bài 15–21.",
    BAI: [[CHU_DE_DL[0], [15, 16], CHU_DE_DL[0]], [CHU_DE_DL[1], [18]], [CHU_DE_DL[2], [19]], [CHU_DE_DL[3], [20, 21], CHU_DE_DL[3]]],
    RUT_GON: {}, KHONG: { 17: /^Thực hành/ },
    NHAC: ["Địa lí 11, Bài 15–16, 18–21", "bài thực hành", "Nhật Bản (Bài 23–24)", "bắt đầu học kì II từ Hoa Kỳ"],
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
const [LS, DL] = MON;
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
    for (let b = +tu; b <= +den; b++) assert.ok(bai.includes(b) || m.KHONG[b], m.ma + ": Bài " + b + " trong phạm vi mà không có chủ đề");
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
// năm (viết liền, không ngăn hàng nghìn): soNam(s, "(# – #)") → [năm]
const soNam = (s, mau) => { const m = new RegExp(mau.split("#").map(escRe).join("(\\d{1,4})"), "u").exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(Number); };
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


/* ---------- Lịch sử: bảng theo sách in năm 2026 (Lịch sử 11, Bài 5–8) ----------
   THUOC_DIA: nước thực dân → các nước, vùng đất ở Đông Nam Á bị chiếm (Bài 5, tr. 30–32). XIEM: cải cách ở Xiêm (Bài 5, tr. 34–35).
   KN_DNA: khởi nghĩa chống thực dân ở Đông Nam Á (Bài 6, tr. 38–39): [người lãnh đạo, nước, năm đầu, năm cuối]. DOC_LAP: năm tuyên bố, được trao
   trả độc lập (Bài 6, tr. 39). GIAI_DOAN: ba giai đoạn đấu tranh giành độc lập (Bài 6, tr. 39): [mốc đầu, mốc cuối như chữ trên trục thời
   gian]; giai đoạn (1) bắt đầu từ cuối thế kỉ XIX (CUOI_XIX). SU_DNA: điều nói tới ở lựa chọn của câu “không đúng với giai đoạn (k)” → khoảng
   năm diễn ra (khởi nghĩa ở Phi-líp-pin 1896 – 1898, tr. 39; thực dân đặt ách cai trị từ cuối thế kỉ XIX đến khi các nước giành độc lập; ASEAN
   thành lập ngày 8 – 8 – 1967, Em có biết tr. 41). NOI_DAY: một số người lãnh đạo các cuộc nổi dậy chống Pháp (Bảng 2, Bài 7, tr. 48);
   NGUOI_KHAC: người của thời kì khác có trong Bài 7 và việc của họ (tr. 46, 49, Bảng 1). KHANG_CHIEN: Bảng 1, Bài 7 (tr. 45–46): [quân xâm
   lược, thời gian, người chỉ huy, trận quyết chiến]. HIEP_UOC: các hiệp ước triều Nguyễn kí với Pháp (Bài 7, tr. 48). SU_KIEN: khởi nghĩa
   thời Bắc thuộc (Bảng 1, Bài 8, tr. 51): [chữ nhận ra trong ô sắp xếp, thời điểm để so, cách ghi trong lời giải, trang in]. TAY_SON: Bảng 2, Bài 8 (tr. 56). LAM_SON: Hình 4, Bài 8 (tr. 54). */
const THUOC_DIA = { "Bồ Đào Nha": ["Ma-lắc-ca"], "Tây Ban Nha": ["Phi-líp-pin"], "Mỹ": ["Phi-líp-pin"], "Hà Lan": ["In-đô-nê-xi-a"],
  "Anh": ["Miến Điện", "Ma-lai-xi-a", "Xin-ga-po", "Bru-nây"], "Pháp": ["Việt Nam", "Lào", "Cam-pu-chia"] };
const thucDanCua = (nuoc) => Object.keys(THUOC_DIA).filter((k) => THUOC_DIA[k].includes(nuoc));
const XIEM = [[1851, "Ra-ma IV", "mở cửa buôn bán với nước ngoài"], [1868, "Ra-ma V", "cải cách kinh tế, xã hội, hành chính, giáo dục, ngoại giao"],
  [1874, "Ra-ma V", "miễn, giảm thuế nông nghiệp"], [1892, "Ra-ma V", "cải cách hành chính theo mô hình phương Tây"],
  [1897, "Ra-ma V", "công du châu Âu nhằm xoá bỏ các hiệp ước bất bình đẳng"], [1898, "Ra-ma V", "chương trình giáo dục đầu tiên"],
  [1907, "Ra-ma V", "nhường đất ở Lào, Cam-pu-chia cho Pháp"], [1909, "Ra-ma V", "nhường đất ở Mã Lai cho Anh"]];
const xiem = (nam) => { const r = XIEM.find((x) => x[0] === nam); assert.ok(r, "không có năm " + nam + " trong bảng XIEM"); return r; };
const KN_DNA = [["Đa-ga-hô", "Phi-líp-pin", 1744, 1829], ["Đi-pô-nê-gô-rô", "In-đô-nê-xi-a", 1825, 1830], ["Si-vô-tha", "Cam-pu-chia", 1861, 1892],
  ["A-cha Xoa", "Cam-pu-chia", 1863, 1866], ["Pu-côm-bô", "Cam-pu-chia", 1866, 1867]];
const DOC_LAP = { "In-đô-nê-xi-a": 1945, "Việt Nam": 1945, "Lào": 1945, "Phi-líp-pin": 1946, "Miến Điện": 1948, "Bru-nây": 1984 };
const GIAI_DOAN = [[null, "1920"], ["1920", "1945"], ["1945", "1975"]], CUOI_XIX = 1880;
const SU_DNA = [[/lập ra một tổ chức hợp tác/, 1967, 1967], [/Phi-líp-pin khởi nghĩa chống thực dân Tây Ban Nha \(1896 – 1898\)/, 1896, 1898],
  [/đã bị thực dân phương Tây đặt ách cai trị/, CUOI_XIX, 1945], [/phải đối phó với nhiều cuộc nổi dậy/, CUOI_XIX, 1945]];
const NOI_DAY = ["Trương Định", "Nguyễn Trung Trực", "Võ Duy Dương", "Nguyễn Hữu Huân"];
const NGUOI_KHAC = { "Hồ Nguyên Trừng": "chống quân Minh (1406 – 1407)", "Giang Văn Minh": "đi sứ nhà Minh năm 1637", "Trần Thủ Độ": "chống quân Mông Cổ năm 1258" };
const KHANG_CHIEN = [["Nam Hán", "938", ["Ngô Quyền"], ["Bạch Đằng"]], ["Tống", "981", ["Lê Hoàn"], ["Bạch Đằng"]],
  ["Tống", "1075 – 1077", ["Lý Thường Kiệt"], ["Như Nguyệt"]], ["Mông Cổ", "1258", ["Trần Thái Tông", "Trần Thủ Độ"], ["Bình Lệ Nguyên", "Đông Bộ Đầu"]],
  ["Nguyên", "1285", ["Trần Thánh Tông", "Trần Quốc Tuấn"], ["Tây Kết", "Hàm Tử", "Chương Dương", "Thăng Long"]],
  ["Nguyên", "1287 – 1288", ["Trần Nhân Tông", "Trần Quốc Tuấn"], ["Bạch Đằng"]], ["Xiêm", "1785", ["Nguyễn Huệ"], ["Rạch Gầm – Xoài Mút"]],
  ["Thanh", "1789", ["Quang Trung"], ["Ngọc Hồi – Đống Đa"]]];
const khangChien = (nam) => { const r = KHANG_CHIEN.filter((x) => x[1] === nam); assert.equal(r.length, 1, "bảng KHANG_CHIEN có đúng một cuộc năm " + nam); return r[0]; };
const HIEP_UOC = [["Nhâm Tuất", 1862], ["Giáp Tuất", 1874], ["Hác-măng", 1883], ["Pa-tơ-nốt", 1884]];
const SU_KIEN = [["Hai Bà Trưng", 40, "năm 40", 51], ["Bà Triệu", 248, "năm 248", 51], ["Lý Bí", 542, "năm 542", 51], ["Phùng Hưng", 790, "cuối thế kỉ VIII", 51]];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
const theoThoiGian = (q) => { const sk = q.o.map(suKien); sk.forEach(([, , ghi]) => coX(q, ghi)); assert.equal(new Set(sk.map((s) => s[1])).size, sk.length, "các sự kiện khác thời điểm nhau");
  return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]); };
const TAY_SON = [[1773, "chiếm phủ thành Quy Nhơn"], [1774, "kiểm soát vùng từ Quảng Nam đến Bình Thuận"], [1777, "lật đổ chính quyền chúa Nguyễn"],
  [1778, "Nguyễn Nhạc lên ngôi hoàng đế, đóng đô ở thành Đồ Bàn"], [1785, "đánh tan 5 vạn quân Xiêm ở Rạch Gầm – Xoài Mút"],
  [1786, "hạ thành Phú Xuân, lật đổ chính quyền họ Trịnh"], [1788, "Nguyễn Huệ lên ngôi hoàng đế, lấy niên hiệu là Quang Trung"],
  [1789, "đánh tan 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa"]];
const tayson = (nam) => { const r = TAY_SON.find((x) => x[0] === nam); assert.ok(r, "không có năm " + nam + " trong bảng TAY_SON"); return r[1]; };
const LAM_SON = [["1418 – 1423", "căn cứ ở miền núi Thanh Hoá nhiều lần bị vây, ba lần rút lên vùng núi Chí Linh"], ["1423", "tạm hoà hoãn với quân Minh"],
  ["1424", "theo kế của Nguyễn Chích, chuyển hướng vào Nghệ An"], ["1424 – 1425", "giải phóng vùng từ Thanh Hoá đến đèo Hải Vân"],
  ["11 – 1426", "thắng lớn ở Tốt Động – Chúc Động"], ["10 – 1427", "thắng ở Chi Lăng, Cần Trạm, Phố Cát, Xương Giang"], ["12 – 1427", "Hội thề Đông Quan, quân Minh rút về nước"]];
const lamSon = (chu) => { const i = LAM_SON.findIndex((x) => x[1].includes(chu)); assert.ok(i >= 0, "không có “" + chu + "” trong bảng LAM_SON"); return i; };

/* ---------- các câu cần tính ----------
   id: ls1, ls2 (Lịch sử Đề 1, 2), dl1, dl2 (Địa lí Đề 1, 2); has: đoạn chữ có trong đúng một câu của môn. right(q) trả đáp án tính được
   (số, lựa chọn đúng, thứ tự đúng của câu sắp xếp, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu
   tự luận (thang chấm, bài gợi ý). */
const tangLT = (a) => a.every((v, i) => !i || v > a[i - 1]), giamLT = (a) => a.every((v, i) => !i || v < a[i - 1]);
const tl = (x) => vn(Math.round(x * 10) / 10); // một chữ số thập phân như lời giải ghi (1,6 lần)
const motTrong = (q, f) => { const d = q.o.filter(f); assert.equal(d.length, 1, "đúng một lựa chọn khớp bảng: " + JSON.stringify(d)); return d[0]; };
const CHECKS = [
  // ---- Lịch sử, Đề 1 ----
  { id: "ls1", has: "Trục thời gian dưới đây chia quá trình nhân dân các nước Đông Nam Á", right: (q) => {
    // lựa chọn đúng với giai đoạn (k) khi điều nó nói diễn ra (ít nhất một phần) trong giai đoạn; đáp án là lựa chọn duy nhất nằm ngoài giai đoạn
    const gd = docTruc(q.svg), k = /không đúng với giai đoạn (\(\d\))\?$/.exec(q.q)[1], p = gd.find((t) => t.nhan === k);
    assert.deepEqual(gd.map((t) => [t.tu, t.den]), GIAI_DOAN, "các mốc trên trục đúng bảng GIAI_DOAN");
    const tu = p.tu === null ? CUOI_XIX : +p.tu, den = +p.den;
    coX(q, "năm " + p.den, "1896 – 1898", "năm 1967");
    return dungMot(q, SU_DNA.map(([re, a, b]) => [re, () => b < tu || a > den])); } },
  { id: "ls1", has: "cuộc khởi nghĩa nào kéo dài lâu nhất", right: (q) => {
    const [a, b] = soNam(q.q, "(# – #)"), nuoc = /chống thực dân (.+?) ở (.+?), cuộc/.exec(q.q), cung = KN_DNA.filter((k) => k[1] === nuoc[2]);
    assert.ok(thucDanCua(nuoc[2]).includes(nuoc[1]), nuoc[1] + " là thực dân ở " + nuoc[2]);
    const dai = cung.reduce((x, y) => (y[3] - y[2] > x[3] - x[2] ? y : x)); assert.deepEqual([dai[2], dai[3]], [a, b], "năm của cuộc khởi nghĩa");
    coX(q, String(b - a) + " năm"); q.o.slice(1).forEach((o) => assert.ok(KN_DNA.some((k) => o.endsWith(k[0]) && k[1] !== nuoc[2]), "lựa chọn sai là khởi nghĩa ở nước khác: " + o));
    return "Khởi nghĩa của " + dai[0]; } },
  { id: "ls1", has: "Năm 1984, quốc gia nào ở Đông Nam Á", right: (q) => { const r = Object.keys(DOC_LAP).filter((k) => DOC_LAP[k] === soNam(q.q, "Năm #,")[0]); assert.equal(r.length, 1); return r[0]; } },
  { id: "ls1", has: "Người nào sau đây là thủ lĩnh của một trong những cuộc nổi dậy đó", right: (q) => {
    assert.ok(/^Nửa sau thế kỉ XIX, khi thực dân Pháp đánh chiếm nước ta/.test(q.q) && !/18\d\d/.test(q.q), "kháng chiến chống thực dân Pháp, đề bài không ghi năm (câu hiệp ước Pa-tơ-nốt cùng đề)");
    q.o.slice(1).forEach((o) => { assert.ok(!NOI_DAY.includes(o) && NGUOI_KHAC[o], "lựa chọn sai là người của thời kì khác: " + o); coX(q, o + " ", NGUOI_KHAC[o]); });
    const d = q.o.filter((o) => NOI_DAY.includes(o)); assert.equal(d.length, 1, "đúng một thủ lĩnh nổi dậy chống Pháp");
    coX(q, ...NOI_DAY); return d[0]; } },
  { id: "ls1", has: "Bản hiệp ước nào sau đây đánh dấu việc triều Nguyễn đầu hàng hoàn toàn", right: (q) => {
    q.o.forEach((o) => assert.ok(HIEP_UOC.some(([t, y]) => o === "Hiệp ước " + t + " (" + y + ")"), "hiệp ước, năm như bảng: " + o));
    coX(q, "năm " + HIEP_UOC[0][1]); const c = HIEP_UOC[HIEP_UOC.length - 1]; coX(q, "năm " + c[1]); return "Hiệp ước " + c[0] + " (" + c[1] + ")"; } },
  { id: "ls1", has: "Bạn hãy chọn một cuộc kháng chiến không thành công", essay: (q) => {
    coThang(q, "cuộc kháng chiến đã chọn", "nguyên nhân chủ yếu", "bài học", "bảo vệ Tổ quốc hiện nay"); coX(q, "Gợi ý:", "(1858 – 1884)", "Bài học:", "Ngày nay");
    assert.ok(/chống quân Triệu, chống quân Minh của nhà Hồ, hoặc chống thực dân Pháp của triều Nguyễn/.test(q.q), "ba cuộc kháng chiến không thành công như Bài 7"); } },
  { id: "ls1", has: "lập trục thời gian về khởi nghĩa Lam Sơn", right: (q) => {
    // bốn ghi chú về thứ tự: vào Nghệ An sau thời kì ở miền núi Thanh Hoá; Tốt Động – Chúc Động sau khi giải phóng đến đèo Hải Vân; Chi Lăng,
    // Xương Giang trước Tốt Động – Chúc Động (sai); những năm đầu chưa phải rút lui (sai: ba lần rút lên Chí Linh)
    const [a, b, c, d] = q.o;
    assert.ok(/Nghệ An/.test(a) && /miền núi Thanh Hoá/.test(a) && /Tốt Động – Chúc Động/.test(b) && /đèo Hải Vân/.test(b) && /Chi Lăng, Xương Giang/.test(c) &&
      /Tốt Động – Chúc Động/.test(c) && /những năm đầu/.test(d) && /chưa phải rút lui/.test(d), "bốn ý theo bảng LAM_SON");
    coX(q, "tháng 11 – 1426", "tháng 10 – 1427", "ba lần rút lên núi Chí Linh");
    return [lamSon("Nghệ An") > lamSon("miền núi Thanh Hoá"), lamSon("đèo Hải Vân") < lamSon("Tốt Động"), lamSon("Xương Giang") < lamSon("Tốt Động"),
      !/rút lên/.test(LAM_SON[0][1])]; } },
  // ---- Lịch sử, Đề 2 ----
  { id: "ls2", has: "những vùng đất nay là Ma-lai-xi-a, Xin-ga-po", right: (q) => {
    const tdc = thucDanCua("Ma-lai-xi-a").filter((t) => thucDanCua("Xin-ga-po").includes(t)); assert.equal(tdc.length, 1);
    q.o.forEach((o) => assert.ok(Object.keys(THUOC_DIA).some((t) => o === "thực dân " + t), "lựa chọn là một nước thực dân: " + o)); return "thực dân " + tdc[0]; } },
  { id: "ls2", has: "vua Ra-ma IV của Xiêm chủ trương", right: (q) => { const r = xiem(soNam(q.q, "Từ năm #,")[0]); assert.ok(q.q.includes(r[1])); return r[2]; } },
  { id: "ls2", has: "Năm 1897, vua Ra-ma V sang thăm nhiều nước châu Âu", right: (q) => {
    const r = xiem(1897); assert.ok(q.q.includes(r[1])); return motTrong(q, (o) => o.includes(r[2].replace(/^.* các /, ""))); } },
  { id: "ls2", has: "Từ năm 1868, dưới thời Ra-ma V", right: (q) => {
    [[1868, "Ra-ma V"], [1874, "thuế nông nghiệp"], [1892, "hành chính theo mô hình phương Tây"], [1898, "chương trình giáo dục đầu tiên"]].forEach(([nam, chu]) => {
      assert.ok(xiem(nam)[1 + (nam === 1868 ? 0 : 1)].includes(chu) && q.q.includes(chu), "năm " + nam + ": " + chu); });
    assert.ok(/chỉ diễn ra trong lĩnh vực quân sự/.test(q.o[0]));
    return [/quân sự/.test(xiem(1868)[2]), null, null, null]; } },
  { id: "ls2", has: "cuộc khởi nghĩa của ai đã mở đầu cho phong trào chống Pháp", right: (q) => {
    const nuoc = /^Ở (.+?), cuộc/.exec(q.q)[1], cung = KN_DNA.filter((k) => k[1] === nuoc).sort((a, b) => a[2] - b[2]);
    assert.ok(thucDanCua(nuoc).includes("Pháp")); return motTrong(q, (o) => o.endsWith(cung[0][0])); } },
  { id: "ls2", has: "khởi nghĩa của Đi-pô-nê-gô-rô (1825 – 1830)", right: (q) => {
    const k = KN_DNA.find((x) => x[0] === "Đi-pô-nê-gô-rô"); assert.deepEqual(soNam(q.q, "Đi-pô-nê-gô-rô (# – #)"), [k[2], k[3]]);
    assert.ok(thucDanCua(k[1]).every((t) => q.q.includes("thực dân " + t)) && thucDanCua("Miến Điện").every((t) => q.q.includes("Miến Điện, " + t)), "thực dân như bảng THUOC_DIA");
    const [tu, den] = soNam(q.q, "từ năm # đến năm # Pháp"); assert.equal(den - tu, 26); return [false, null, null, null]; } },
  { id: "ls2", has: "Năm 981, quân Tống kéo sang", right: (q) => { const k = khangChien("981"); assert.ok(q.q.includes("quân " + k[0]) && q.q.includes(k[3][0])); return k[2][0]; } },
  { id: "ls2", has: "Trong kháng chiến chống quân Nguyên năm 1285", right: (q) => {
    const k = khangChien("1285"); coX(q, ...k[2]); q.o.slice(1).forEach((o) => assert.ok(!o.split(", ").some((t) => k[3].includes(t)), "lựa chọn sai không có trận năm 1285: " + o));
    return k[3].join(", "); } },
  { id: "ls2", has: "sứ thần Giang Văn Minh đáp lại", right: (q) => {
    const bd = KHANG_CHIEN.filter((k) => k[3].includes("Bạch Đằng")); assert.equal(bd.length, 3, "ba lần thắng trên sông Bạch Đằng");
    coX(q, "ba lần", ...bd.map((k) => "năm " + k[1].replace(/^\d+ – /, ""))); return q.o[0]; } },
  { id: "ls2", has: "Các cuộc khởi nghĩa dưới đây đều nổ ra trong thời kì Bắc thuộc", right: theoThoiGian },
  { id: "ls2", has: "Năm 1778, Nguyễn Nhạc lên ngôi hoàng đế", right: (q) => { const s = tayson(1778).toLowerCase(); return motTrong(q, (o) => s.includes(o.toLowerCase())); } },
  { id: "ls2", has: "Cho một số sự kiện của phong trào Tây Sơn", right: (q) => {
    [[1773, "Quy Nhơn"], [1777, "chúa Nguyễn"], [1785, "5 vạn quân Xiêm"], [1789, "29 vạn quân Thanh"]].forEach(([nam, chu]) => assert.ok(tayson(nam).includes(chu) && q.q.includes("năm " + nam) && q.q.includes(chu), "năm " + nam));
    const nam = (chu) => TAY_SON.find((x) => x[1].includes(chu))[0], van = (chu) => so(tayson(nam(chu)), "đánh tan # vạn")[0];
    return [nam("chúa Nguyễn") < Math.min(nam("quân Xiêm"), nam("quân Thanh")), null, van("quân Thanh") < van("quân Xiêm"), null]; } },
  // ---- Địa lí, Đề 1, Đề 2 ----
  { id: "dl1", has: "rộng 11 600 km², năm 2020 có 2,9 triệu dân", right: (q) => {
    const [s] = so(q.q, "rộng # km²"), [d] = so(q.q, "có # triệu dân"), v = (d * 1e6) / s;
    assert.equal(q.unit, "người/km²"); coX(q, `${vn(d * 1e6)} : ${vn(s)} = ${vn(v)} (người/km²)`); return v; } },
  { id: "dl1", has: "xuất khẩu dầu khí và xuất khẩu các hàng hoá khác của quốc gia Q", right: (q) => {
    const c = docCot(q.svg, "Tỉ USD"), ns = Object.keys(c).map(Number).sort((a, b) => a - b);
    const D = (n) => c[n]["Dầu khí"], K = (n) => c[n]["Hàng hoá khác"], T = (n) => D(n) + K(n), cuoi = ns[ns.length - 1];
    const LUAT = [
      [/^Năm (\d{4}), hàng hoá khác vượt dầu khí về trị giá$/, (m) => K(+m[1]) > D(+m[1])],
      [/^Trị giá xuất khẩu dầu khí tăng liên tục qua các năm$/, () => tangLT(ns.map(D))],
      [/^Tổng trị giá xuất khẩu năm (\d{4}) cao nhất$/, (m) => ns.every((n) => T(n) <= T(+m[1]))],
      [/^Hàng hoá khác luôn chiếm hơn nửa tổng trị giá$/, () => ns.every((n) => K(n) > T(n) / 2)]
    ];
    assert.equal(ns.filter((n) => K(n) > D(n)).join(), String(cuoi), "chỉ năm cuối hàng hoá khác vượt dầu khí");
    coX(q, "dầu khí " + ns.map((n) => vn(D(n))).join(", "), "hàng hoá khác " + ns.map((n) => vn(K(n))).join(", "), `(${vn(K(cuoi))}) lớn hơn dầu khí (${vn(D(cuoi))})`,
      `năm ${cuoi} là ${vn(T(cuoi))} tỉ USD, cao hơn năm ${ns[ns.length - 2]} (${vn(T(ns[ns.length - 2]))} tỉ USD)`);
    return dungMot(q, LUAT); } },
  { id: "dl1", has: "người dân Hoa Kỳ thì có 827 người sống ở đô thị", right: (q) => {
    const [d] = so(q.q, "cả nước có # triệu người"), [n1, n2] = so(q.q, "cứ # người dân Hoa Kỳ thì có # người sống ở đô thị"), tt = (n2 / n1) * 100, nt = 100 - tt, v = Math.round((d * nt) / 10) / 10;
    assert.equal(q.unit, "triệu người"); assert.ok(/hàng phần mười/.test(q.q), "đề ghi làm tròn đến hàng phần mười");
    coX(q, `${vn(n2)} : ${vn(n1)} = ${vn(tt)}%`, `100 − ${vn(tt)} = ${vn(nt)} (%)`, `${vn(d)} × ${vn(nt)} : 100 ≈ ${vn(v)}`); return v; } },
  { id: "dl1", has: "79,4 triệu lượt du khách quốc tế", right: (q) => {
    const [k] = so(q.q, "có # triệu lượt du khách"), [t] = so(q.q, "doanh thu # tỉ USD"), v = Math.round((t * 1e9) / (k * 1e6));
    assert.equal(q.unit, "USD"); assert.ok(/hàng đơn vị/.test(q.q), "đề ghi làm tròn đến hàng đơn vị");
    coX(q, `${vn(t * 1e9)} : ${vn(k * 1e6)} ≈ ${vn(v)}`); return v; } },
  { id: "dl1", has: "cơ cấu sản lượng điện của Hoa Kỳ phân theo nguồn", right: (q) => {
    const c = docTron(q.svg), [a, b] = Object.keys(c).sort(), N = "Nhiệt điện", H = "Điện nguyên tử", T = "Thuỷ điện và năng lượng tái tạo";
    const LUAT = [
      [/^Tỉ trọng thuỷ điện, năng lượng tái tạo tăng hơn gấp đôi$/, () => c[b][T] > 2 * c[a][T]],
      [/^Nhiệt điện chiếm tỉ trọng nhỏ nhất ở cả hai năm$/, () => [a, b].every((n) => Object.values(c[n]).every((v) => v >= c[n][N]))],
      [/^Tỉ trọng điện nguyên tử tăng nhanh hơn các nguồn khác$/, () => [N, T].every((k) => c[b][H] - c[a][H] > c[b][k] - c[a][k])],
      [/^Năm (\d{4}), nhiệt điện chiếm chưa tới một nửa sản lượng$/, (m) => c[m[1]][N] < 50]
    ];
    coX(q, `nhiệt điện từ ${vn(c[a][N])}% giảm còn ${vn(c[b][N])}%`, `điện nguyên tử từ ${vn(c[a][H])}% còn ${vn(c[b][H])}%`, `thuỷ điện và năng lượng tái tạo từ ${vn(c[a][T])}% lên ${vn(c[b][T])}%`);
    return dungMot(q, LUAT); } },
  { id: "dl1", has: "chỉ cần dựa vào xuất khẩu dầu khí", essay: (q) => {
    coThang(q, "chưa đúng", "xuất khẩu chủ lực", "giá dầu", "cạn dần", "chế biến sâu"); coX(q, "chưa đúng", "xuất khẩu chủ lực", "giá dầu", "cạn dần", "chế biến sâu"); } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "riêng Thổ Nhĩ Kỳ đón 45 triệu lượt", right: (q) => {
    const [tong] = so(q.q, "đón tổng cộng # triệu lượt khách"), [r] = so(q.q, "riêng Thổ Nhĩ Kỳ đón # triệu lượt"), v = Math.round((r / tong) * 1000) / 10;
    assert.equal(q.unit, "%"); assert.ok(/hàng phần mười/.test(q.q), "đề ghi làm tròn đến hàng phần mười");
    coX(q, `${vn(r)} : ${vn(tong)} × 100 ≈ ${vn(v)} (%)`); return v; } },
  { id: "dl2", has: "con số này là 331,5 triệu", right: (q) => {
    const [a] = so(q.q, "Hoa Kỳ có # triệu dân"), [b] = so(q.q, "con số này là # triệu"), v = Math.round((b / a) * 100) / 100;
    assert.equal(q.unit, "lần"); assert.ok(/hàng phần trăm/.test(q.q), "đề ghi làm tròn đến hàng phần trăm");
    coX(q, `${vn(b)} : ${vn(a)} ≈ ${vn(v)} (lần)`); return v; } },
  { id: "dl2", has: "các ngành dịch vụ chiếm 80,1%", right: (q) => {
    const [g] = so(q.q, "có GDP khoảng # tỉ USD"), [p] = so(q.q, "dịch vụ chiếm #%"), v = Math.round((g * p) / 100);
    assert.equal(q.unit, "tỉ USD"); assert.ok(/hàng đơn vị/.test(q.q), "đề ghi làm tròn đến hàng đơn vị");
    coX(q, `${vn(g)} × ${vn(p)} : 100 ≈ ${vn(v)} (tỉ USD)`); return v; } },
  { id: "dl2", has: "sản lượng ngô và đậu tương của Hoa Kỳ", right: (q) => {
    const c = docCot(q.svg, "Triệu tấn"), ns = Object.keys(c).map(Number).sort((a, b) => a - b), G = (n) => c[n]["Ngô"], T = (n) => c[n]["Đậu tương"], cuoi = ns[ns.length - 1];
    const LUAT = [
      [/^Năm (\d{4}), ngô và đậu tương đều đạt sản lượng cao nhất$/, (m) => ns.every((n) => G(n) <= G(+m[1]) && T(n) <= T(+m[1]))],
      [/^Sản lượng ngô tăng liên tục qua các năm$/, () => tangLT(ns.map(G))],
      [/^Sản lượng đậu tương luôn lớn hơn sản lượng ngô$/, () => ns.every((n) => T(n) > G(n))],
      [/^Năm (\d{4}), sản lượng ngô gấp hơn bốn lần đậu tương$/, (m) => G(+m[1]) > 4 * T(+m[1])]
    ];
    coX(q, "ngô " + ns.map((n) => vn(G(n))).join(", "), "đậu tương " + ns.map((n) => vn(T(n))).join(", "), `${vn(G(cuoi))} : ${vn(T(cuoi))} ≈ ${tl(G(cuoi) / T(cuoi))} lần`);
    return dungMot(q, LUAT); } },
  { id: "dl2", has: "sản lượng lúa mì và khoai tây của Liên bang Nga", right: (q) => {
    const d = docDuong(q.svg, "Triệu tấn"), ns = d["Lúa mì"].map((p) => p.nam), L = Object.fromEntries(d["Lúa mì"].map((p) => [p.nam, p.v])), K = Object.fromEntries(d["Khoai tây"].map((p) => [p.nam, p.v]));
    assert.deepEqual(d["Khoai tây"].map((p) => p.nam), ns, "hai đường cùng các năm");
    const dau = ns[0], cuoi = ns[ns.length - 1];
    const LUAT = [
      [/^Sản lượng lúa mì năm (\d{4}) gấp hơn hai lần năm (\d{4})$/, (m) => L[m[1]] > 2 * L[m[2]]],
      [/^Sản lượng khoai tây tăng liên tục qua các năm$/, () => tangLT(ns.map((n) => K[n]))],
      [/^Năm (\d{4}), sản lượng khoai tây lớn hơn lúa mì$/, (m) => K[m[1]] > L[m[1]]],
      [/^Sản lượng lúa mì giảm trong giai đoạn (\d{4}) – (\d{4})$/, (m) => L[m[2]] < L[m[1]]]
    ];
    coX(q, "lúa mì " + ns.map((n) => vn(L[n])).join(", "), "khoai tây " + ns.map((n) => vn(K[n])).join(", "), `${vn(L[cuoi])} : ${vn(L[dau])} ≈ ${tl(L[cuoi] / L[dau])} lần`);
    return dungMot(q, LUAT); } }
];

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
  ["cột", "tròn", "đường"].forEach((k) => assert.ok(loai(k) >= 1, "Địa lí: có hình " + k));
  DL.DE.forEach((id) => assert.ok(DL.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có hình"));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// 34 đơn vị hành chính cấp tỉnh (Nghị quyết 202/2025/QH15)
const TINH = ["Hà Nội", "Huế", "Hải Phòng", "Đà Nẵng", "Cần Thơ", "Thành phố Hồ Chí Minh", "Lai Châu", "Điện Biên", "Sơn La", "Lạng Sơn", "Quảng Ninh",
  "Thanh Hoá", "Nghệ An", "Hà Tĩnh", "Cao Bằng", "Tuyên Quang", "Lào Cai", "Thái Nguyên", "Phú Thọ", "Bắc Ninh", "Hưng Yên", "Ninh Bình", "Quảng Trị",
  "Quảng Ngãi", "Gia Lai", "Khánh Hoà", "Lâm Đồng", "Đắk Lắk", "Đồng Nai", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Cà Mau", "An Giang"];
assert.equal(TINH.length, 34);
// thành phố của nước ngoài (Địa lí 11: khu vực, quốc gia trên thế giới) gọi là “thành phố …”
const THANH_PHO_NGOAI = ["Niu Oóc", "Mát-xcơ-va", "Xanh Pê-téc-bua", "Tê-hê-ran", "Bát-đa", "Ri-át", "I-xtan-bun"];
// tên tỉnh đã nhập năm 2025 (không viết như tỉnh hiện nay)
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa – Vũng Tàu", "Bà Rịa - Vũng Tàu", "Bình Dương", "Bình Phước",
  "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên Huế"];
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 1814, 2024)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1\d|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, hoà, khoẻ, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “cấp huyện”, “63 tỉnh”; tỉnh đã nhập chỉ ghi kèm “nay thuộc …”
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    // Thái Bình Dương, sông Thái Bình không phải tên tỉnh
    const s2 = s.replace(/Thái Bình Dương|sông (?:Hồng, )?Thái Bình/g, "");
    TINH_CU.forEach((t) => { if (s2.includes(t)) assert.ok(new RegExp(escRe(t) + " \\(nay (?:thuộc|là) ").test(s2), at + ": tên tỉnh cũ “" + t + "” không ghi tên mới"); });
    [...s.matchAll(/(?:tỉnh|thành phố) (\p{Lu}[\p{L}]*(?: \p{Lu}[\p{L}]*)*)/gu)].forEach((x) => assert.ok(TINH.includes(x[1]) || TINH.includes("Thành phố " + x[1]) || THANH_PHO_NGOAI.includes(x[1]) || /^\p{Lu}$/u.test(x[1]) || /^Hồ Chí Minh$/.test(x[1]), at + ": tên tỉnh, thành phố không có trong 34 đơn vị: " + x[0]));
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn"); // “triệu người”: ghi đủ (L73)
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
  // bài, hay tên khu vực, quốc gia in đậm trong mục lục mà các bài của chủ đề thuộc về
  const tuOf = (x) => new Set(String(x).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  Object.entries(m.RUT_GON).forEach(([t, day]) => assert.ok([...tuOf(t)].every((w) => tuOf(day).has(w)), m.ma + ": mọi chữ của tên rút gọn “" + t + "” có trong tên bài"));
  const readme = path.join(BOOK, "lop-11", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| \d+ \| page-\d+ \| (?:[^|]*? · )?Bài (\d+)[.:] ([^|]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b, vung]) => {
      if (vung) { assert.equal(vung, t, m.ma + ": chủ đề “" + t + "” là tên khu vực, quốc gia"); const i = md.indexOf("**" + vung + "**"); assert.ok(i >= 0, m.ma + ": “" + vung + "” có trong mục lục");
        b.forEach((k) => { const j = md.indexOf("Bài " + k + ". "); assert.ok(j > i && !/\*\*/.test(md.slice(i + vung.length + 4, j)), m.ma + ": Bài " + k + " thuộc " + vung); }); }
      else assert.equal(m.RUT_GON[t] || t, b.map((k) => ml[k]).join(". "), m.ma + ": chủ đề là tên Bài " + b.join(", ") + " theo mục lục");
    });
    const bai = m.BAI.flatMap((b) => b[1]), lo = Math.min(...bai), hi = Math.max(...bai);
    for (let b = lo; b <= hi; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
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
  m.kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length === 4 && /theo (?:trình tự|thứ tự) thời gian/.test(q.q), "câu sắp xếp 4 sự kiện theo trình tự thời gian: " + ten.get(q)));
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
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/lichsu-diali10-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của
   10-lichsu.js, 10-diali.js, 12-lichsu.js, 12-diali.js (cả đề thi thử tốt nghiệp có câu lớp 11 về Đông Nam Á, chiến tranh bảo vệ Tổ quốc,
   Tây Nam Á, Hoa Kỳ, Liên bang Nga), 7-lsdl.js, 8-lsdl.js (các cuộc kháng chiến, khởi nghĩa Lam Sơn, phong trào Tây Sơn, thực dân xâm lược
   Đông Nam Á), 9-lsdl.js và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề,
   cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "ý nào đúng, ý nào sai", "mỗi nhận định sau đúng hay sai", "từng nhận định dưới đây đúng hay sai", "các ý dưới đây đúng hay sai",
    "nhận xét nào sau đây", "số liệu tự đặt", "người soạn viết", "theo thứ tự thời gian", "sau đây", "bao nhiêu", "đông nam á", "tây nam á", "hoa kỳ", "liên bang nga",
    "thực dân phương tây", "cho biểu đồ về", "làm tròn kết quả đến hàng phần mười", "làm tròn kết quả đến hàng phần trăm", "làm tròn kết quả đến hàng đơn vị",
    "khởi nghĩa lam sơn", "phong trào tây sơn", "tỉ trọng", "dầu mỏ", "khí tự nhiên", "sản lượng", "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng",
    "mật độ dân số", "khí hậu", "nhiệt đới", "cận nhiệt", "ôn đới", "cận cực", "hồi giáo", "phật giáo", "ấn độ giáo", "nho giáo", "ki-tô giáo", "do thái giáo"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase().replace(/(\p{L})-(?=\p{L})/gu, "$1"); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["10-lichsu.js", "10-diali.js", "12-lichsu.js", "12-diali.js", "7-lsdl.js", "8-lsdl.js", "9-lsdl.js"];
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
const CUM_CHUNG = new Set(["đông nam á", "tây nam á", "liên bang nga", "của hoa kỳ", "thực dân phương", "dân phương tây", "các nước đông", "nước đông nam",
  "trong khu vực", "của khu vực", "khu vực tây", "vực tây nam", "khởi nghĩa lam", "nghĩa lam sơn", "phong trào tây", "trào tây sơn", "chiến tranh bảo",
  "tranh bảo vệ", "bảo vệ tổ", "vệ tổ quốc", "nông nghiệp lâm", "nghiệp lâm nghiệp", "lâm nghiệp và", "nghiệp và thuỷ", "và thuỷ sản", "công nghiệp và",
  "nghiệp và xây", "và xây dựng", "của quốc gia", "của dân tộc", "khoa học công", "học công nghệ", "sự phát triển", "phát triển của"]);
// đã xem (Phiên N11-gk2-lichsu-diali): chữ chung, câu kia không nói tới điều câu này hỏi. “Thái Bình Dương” là tên đại dương ở câu Ha-oai, câu
// vị trí giáp hai đại dương, câu trang trại cây ăn quả: không cho biết Vành đai Mặt Trời ở đâu, và ngược lại câu Vành đai Mặt Trời (công nghiệp)
// không cho biết nơi hợp trồng cây ăn quả; “địa trung hải” ở câu khí hậu A-la-xca là tên kiểu khí hậu, không nói kênh Xuy-ê nối biển nào.
const DA_XEM = [
  "dl1#8 → dl1#14: thái bình dương", "dl1#10 → dl1#14: thái bình dương", "dl2#13 → dl1#14: ven thái bình", "dl2#13 → dl1#14: thái bình dương",
  "dl1#9 → dl2#3: địa trung hải", "dl1#8 → dl2#13: thái bình dương",
  "dl1#10 → dl2#13: thái bình dương", "dl1#14 → dl2#13: ven thái bình", "dl1#14 → dl2#13: thái bình dương"
];
// tên riêng nhiều chữ (quốc gia, vùng đất, nhân vật, địa danh, trận đánh, hiệp ước, tôn giáo): mỗi tên tính là một từ khi so với chữ của sách
// và của kho khác
const GOP = [
  // Lịch sử, Bài 5–8
  "Đông Nam Á", "Ma-lai-xi-a", "Xin-ga-po", "Phi-líp-pin", "In-đô-nê-xi-a", "Mi-an-ma", "Miến Điện", "Cam-pu-chia", "Bru-nây", "Tây Ban Nha",
  "Bồ Đào Nha", "Hà Lan", "Ra-ma IV", "Ra-ma V", "Đi-pô-nê-gô-rô", "Đa-ga-hô", "Bô-hô", "Pu-côm-bô", "A-cha Xoa", "Si-vô-tha", "Trương Quyền",
  "Mã Lai", "Trần Thái Tông", "Trần Thủ Độ", "Trần Nhân Tông", "Trần Quốc Tuấn", "Trần Thánh Tông", "Lý Thường Kiệt", "Lý Công Uẩn", "Ngô Quyền",
  "Lê Hoàn", "Bạch Đằng", "Như Nguyệt", "Bình Lệ Nguyên", "Đông Bộ Đầu", "Tây Kết", "Hàm Tử", "Chương Dương", "Thăng Long", "Rạch Gầm – Xoài Mút",
  "Ngọc Hồi – Đống Đa", "Hà Hồi", "Ngọc Hồi", "Đống Đa", "Giang Văn Minh", "Pa-tơ-nốt", "Nhâm Tuất", "Giáp Tuất", "Hác-măng", "Trương Phụ",
  "Mộc Thạnh", "Đại Ngu", "Đại Việt", "Đại Cồ Việt", "Đa Bang", "Đông Đô", "Tây Đô", "Lê Lợi", "Lam Sơn", "Chí Linh", "Nguyễn Chích",
  "Tốt Động – Chúc Động", "Chi Lăng", "Cần Trạm", "Phố Cát", "Xương Giang", "Đông Quan", "Vương Thông", "Nguyễn Trãi", "Trần Nguyên Hãn", "Lê Lai",
  "Tây Sơn", "Nguyễn Nhạc", "Nguyễn Huệ", "Quang Trung", "Trương Phúc Loan", "Nguyễn Phúc Thuần", "Nguyễn Phúc Khoát", "Đồ Bàn", "An Nhơn",
  "Gia Lai", "Quy Nhơn", "Phú Xuân", "Gia Định", "Hai Bà Trưng", "Bà Triệu", "Lý Bí", "Triệu Quang Phục", "Phùng Hưng", "Vạn Xuân", "Cổ Loa",
  "Giao Chỉ", "Diên Hồng", "Đàng Trong", "Đàng Ngoài", "Tô Định", "Thanh Hoá", "Nghệ An", "Hải Vân", "Hưng Yên", "Hà Nội", "Phú Thọ", "Quảng Ninh",
  "Hải Phòng", "Mông Cổ", "Nam Hán", "Mã Viện", "Tây Sơn thượng đạo",
  // Địa lí, Bài 15–16, 18–21
  "Tây Nam Á", "Ti-grơ", "Ơ-phrát", "Lưỡng Hà", "Péc-xích", "Xuy-ê", "A-ráp", "Ca-xpi", "Địa Trung Hải", "Biển Đỏ", "Biển Đen", "Ả-rập",
  "A-rập Xê-út", "Các Tiểu vương quốc A-rập Thống nhất", "Thổ Nhĩ Kỳ", "I-xra-en", "I-ran", "I-rắc", "Xi-ri", "Nê-phút", "Rúp-en Kha-li", "Hoa Kỳ",
  "Ha-oai", "A-la-xca", "Ngũ Hồ", "A-pa-lát", "Coóc-đi-e", "Rốc-ki", "Nê-va-đa", "Đồng bằng Trung tâm", "Đồng bằng Lớn", "Vành đai Mặt Trời",
  "Niu Oóc", "Phố Uôn", "Át-lan-ta", "Si-ca-gô", "Lốt An-giơ-lét", "Đa-lát", "Phi-la-đen-phi-a", "Bô-xtơn", "Ca-na-đa", "Mê-hi-cô", "Liên bang Nga",
  "Tây Xi-bia", "Đông Âu", "Bai-can", "Ca-li-nin-grát", "I-ê-nít-xây", "Von-ga", "Ô-bi", "Lê-na", "U-ran", "Viễn Đông", "Trung tâm đất đen",
  "Mát-xcơ-va", "Lít-va", "Ba Lan", "Bắc Băng Dương", "Đại Tây Dương", "Thái Bình Dương", "Ấn Độ Dương"
];
// cụm từ chung của môn: tên chủ đề, tên bài, cách nói chuẩn của đề, thuật ngữ như sách (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...CHU_DE_LS, ...CHU_DE_DL, "mỗi ý sau đúng hay sai", "Ý nào đúng, ý nào sai", "Mỗi nhận định sau đúng hay sai", "Từng nhận định dưới đây đúng hay sai",
  "Các ý dưới đây đúng hay sai", "Nhận xét nào sau đây đúng", "Nhận xét nào sau đây hợp lí", "Cho biểu đồ về", "số liệu tự đặt", "người soạn viết", "theo thứ tự thời gian",
  "Một số câu cần máy tính cầm tay", "thì xem đề cương của trường", "Làm tròn kết quả đến hàng phần mười", "Làm tròn kết quả đến hàng phần trăm",
  "Làm tròn kết quả đến hàng đơn vị", "hàng không – vũ trụ", "điện tử – tin học",
  // Lịch sử: tên bài, chủ đề, thuật ngữ
  "Quá trình xâm lược và cai trị của chủ nghĩa thực dân ở Đông Nam Á", "Quá trình giành độc lập dân tộc của các quốc gia Đông Nam Á",
  "Chiến tranh bảo vệ Tổ quốc và chiến tranh giải phóng dân tộc trong lịch sử Việt Nam", "Một số cuộc khởi nghĩa và chiến tranh giải phóng trong lịch sử Việt Nam",
  "từ thế kỉ III trước Công nguyên đến cuối thế kỉ XIX", "trước Cách mạng tháng Tám năm 1945", "chiến tranh bảo vệ Tổ quốc", "chiến tranh giải phóng",
  "thực dân phương Tây", "Đông Nam Á hải đảo", "Đông Nam Á lục địa", "chia để trị", "công nghiệp hoá thay thế nhập khẩu", "công nghiệp hoá hướng về xuất khẩu",
  "khủng hoảng tài chính châu Á", "xu hướng vô sản", "xu hướng tư sản", "ý thức hệ phong kiến", "kháng chiến chống quân Nguyên", "kháng chiến chống quân Mông Cổ",
  "kháng chiến chống quân Tống", "kháng chiến chống quân Minh", "kháng chiến chống thực dân Pháp", "khởi nghĩa Lam Sơn", "phong trào Tây Sơn", "thời kì Bắc thuộc",
  "hiệp ước bất bình đẳng", "đánh nhanh, thắng nhanh", "tiên phát chế nhân", "Hội thề Đông Quan", "Hội thề Lũng Nhai", "Tây Sơn thượng đạo",
  // Địa lí: tên bài, thuật ngữ như sách
  "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Tây Nam Á", "Kinh tế khu vực Tây Nam Á", "Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga",
  "Kinh tế Liên bang Nga", "Hợp chúng quốc Hoa Kỳ", "vị trí địa lí", "điều kiện tự nhiên", "tài nguyên thiên nhiên", "kinh tế – xã hội", "khoa học – công nghệ",
  "nông nghiệp, lâm nghiệp và thuỷ sản", "công nghiệp và xây dựng", "cơ cấu dân số vàng", "cơ cấu dân số già", "cơ cấu dân số trẻ", "tỉ lệ dân thành thị",
  "mật độ dân số", "GDP bình quân đầu người", "năng lượng tái tạo", "khai thác dầu khí", "dầu mỏ và khí tự nhiên", "dầu mỏ, khí tự nhiên", "rừng lá kim",
  "đô thị vệ tinh", "trung tâm tài chính", "xuất siêu", "đường ống"];
// câu trích nguyên văn: không tính là chép sách
const TRICH = ["Xã tắc hai phen chồn ngựa đá, Non sông nghìn thuở vững âu vàng", "Sông Bạch Đằng xưa máu vẫn còn loang đỏ"];

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp
   có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”, “đạt”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ tách
   thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai của câu đó và chuỗi chung
   của môn CUM_CHUNG); chuỗi có trong đề bài, lựa chọn đúng, lời giải, thang chấm của câu kia (chỉ có ở lựa chọn sai của câu kia thì không
   tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM. Ô của câu sắp xếp: hai ô liền nhau theo đúng thứ tự có ở
   câu sắp xếp kia thì in ra để xem tay. */
const DON_VI = "(?:triệu người|nghìn người|tỉ USD|USD\\/người|USD|triệu tấn|triệu|tấn|người\\/km²|tạ\\/ha|ha|‰|%|năm|lần)";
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
      soDa.filter((d) => chu(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u.startsWith(d.u) || d.u.startsWith(yy.u)))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      if (q.type === "order") { if (p.type === "order") C.forEach(([a, b]) => { const i = p.o.indexOf(a); if (i >= 0 && p.o[i + 1] === b) chuLo.push(at + a + " → " + b); }); return; }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
// Lịch sử: thời điểm của các sự kiện trong câu về trình tự thời gian (câu sắp xếp, ý “A diễn ra trước B”), ghi như lời giải, có ở câu kia thì
// lộ thứ tự (đã xem: NGAY_DA_XEM)
const ngayCua = (q) => [...new Set((q.type === "order" ? q.o : q.type === "tf4" ? q.o.flatMap((o) => { const m = /^(.+) diễn ra trước (.+)\.$/.exec(o); return m ? [m[1], m[2]] : []; }) : []).map((d) => suKien(d)[2]))];
const coNgay = (s, g) => new RegExp("(?<![\\d,]|[\\d,] )" + escRe(g.replace(/^khoảng /, "")) + "(?![\\dIVXL])", "i").test(s);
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
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-11", m.sach))), "OnUp-Book có " + m.sach));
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
  // số ở vị trí kết quả của câu kia, cùng đơn vị: lộ; số không ở vị trí kết quả: không lộ
  const dichVu = tim("các ngành dịch vụ chiếm 80,1%"), baiCan = tim("Hồ Bai-can");
  assert.deepEqual(thuLo([dichVu, gia(baiCan, "Giá trị các ngành dịch vụ năm đó đạt 16 736 tỉ USD.")]), ["16 736 tỉ USD"]);
  assert.deepEqual(thuLo([dichVu, gia(baiCan, "Năm đó có 16 736 doanh nghiệp mới.")]), []);
  // đáp án bằng chữ có ở câu kia: in ra để xem
  const doBan = tim("Năm 1778, Nguyễn Nhạc"), dagaho = tim("kéo dài lâu nhất");
  assert.deepEqual(thuLo([doBan, gia(dagaho, "Về sau, " + doBan.o[0] + " là kinh đô.")]), [tuCua(doBan.o[0]).join(" ")]);
  // hai ô liền nhau đúng thứ tự có ở câu sắp xếp kia: báo ở cả hai chiều
  const xep = LS.kho.filter((q) => q.type === "order"), [x1] = xep;
  assert.equal(xep.length, 1, "tự thử: một câu sắp xếp");
  assert.deepEqual(thuLo([x1, Object.assign({}, x1, { q: "Bản thử. " + x1.q, o: [x1.o[1], x1.o[2], x1.o[0], x1.o[3]] })]), [x1.o[1] + " → " + x1.o[2], x1.o[1] + " → " + x1.o[2]]);
  // thời điểm của sự kiện trong câu sắp xếp có ở câu kia (không phân biệt hoa thường); “năm 400” không phải “năm 40”, “thế kỉ VIII” không phải
  // “cuối thế kỉ VIII”
  const thuNgay = (qs) => loNgay(qs, LS.M, (q) => q.q.slice(0, 40)).map((s) => s.replace(/^.*: /, ""));
  assert.deepEqual(thuNgay([x1, gia(doBan, "Từ năm 248, nhiều nơi nổi dậy.")]), ["ngày năm 248"]);
  assert.deepEqual(thuNgay([x1, gia(doBan, "Năm 40, Hai Bà Trưng phất cờ.")]), ["ngày năm 40"]);
  assert.deepEqual(thuNgay([x1, gia(doBan, "Năm 400, chưa có gì.")]), []);
  assert.deepEqual(thuNgay([x1, gia(doBan, "Đến thế kỉ VIII, nhà Đường cai trị.")]), []);
  assert.deepEqual(thuNgay([x1, gia(doBan, "Đến cuối thế kỉ VIII, có biến động.")]), ["ngày cuối thế kỉ VIII"]);
  // bộ đọc hình bắt được số ghi lệch, mốc lệch
  const hinh = (has) => tim(has).svg, sai = (f, svg, msg) => assert.throws(() => f(svg), undefined, msg);
  const cot = hinh("xuất khẩu dầu khí và xuất khẩu các hàng hoá khác"), tron = hinh("cơ cấu sản lượng điện của Hoa Kỳ"), duong = hinh("sản lượng lúa mì và khoai tây");
  const truc = hinh("Trục thời gian dưới đây chia quá trình");
  sai((s) => docCot(s, "Tỉ USD"), cot.replace(">58<", ">62<"), "cột: số ghi lệch bề cao");
  sai(docTron, tron.replace(">68%<", ">72%<"), "tròn: số ghi lệch góc");
  sai((s) => docDuong(s, "Triệu tấn"), duong.replace(">84<", ">88<"), "đường: số ghi lệch vị trí");
  sai(docTruc, truc.replace('x="156" y="40"', 'x="170" y="40"'), "trục thời gian: nhãn giai đoạn không ở giữa hai mốc");
  sai(docTruc, truc.replace('<text x="208" y="84"', '<text x="200" y="84"'), "trục thời gian: mốc không ngay dưới vạch");
}

MON.forEach((m) => console.log(`${m.ten} 11 giữa kì II: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ` +
  `${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  "câu chấm tự động mỗi chủ đề: " + Object.keys(m.M).map((t) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ") + "."));
console.log(n + " câu đã tính lại, đọc lại hình hoặc đối chiếu bảng.");
console.log("MATH OK");
