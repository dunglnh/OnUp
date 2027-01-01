// Kiểm tra ngân hàng Tin học 12 và Công nghệ 12 giữa kì I của Phiên N12-gk1-tin-congnghe (data/banks/12-tin.js, data/banks/12-congnghe.js:
// mỗi môn hai đề cố định và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/tin-congnghe12-ck1.js (sơ đồ đọc lại
// bằng code, câu có phép tính, câu sắp xếp, câu nối, câu tự luận) và tests/sinhhoc-ktpl12-gk1.js (so với kho cuối kì I cùng môn). Số đề,
// số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu nối, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở
// id); đáp án tính bằng code (so với ans, o[0], o của câu sắp xếp, cặp nối, hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với
// thang chấm và bài gợi ý).
// Công nghệ: mạch ba pha (tổng trở, dòng điện dây và pha: Ud = √3·Up khi nối sao, Id = √3·Ip khi nối tam giác; công suất tải thuần trở;
// tần số f = 1/T), sai lệch điện áp so với định mức tính lại bằng code; sơ đồ nối đèn vào mạng ba pha đọc lại (đèn nối giữa hai dây pha
// chịu điện áp dây, giữa dây pha và dây trung tính chịu điện áp pha), sơ đồ khối của hệ thống điện quốc gia, của mạng điện hạ áp đọc lại
// (trạm tăng áp, hạ áp; nơi mất điện khi cắt một trạm, một tủ); thứ tự các bước theo bảng ghi trong script (xepTheo).
// Tin học: câu nối đường truyền với tín hiệu theo bảng ghi trong script; câu tự luận so với thang chấm.
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”, “kĩ”, “lí”), lời dặn của đề
// (sách, phạm vi, số câu mỗi phần tính từ ma trận, câu nhắc trường kiểm tra rộng hơn hay học sách khác, không có câu về đề chung của Sở:
// Thông tư 89/2026 chỉ áp dụng cuối kì), môn và lịch thi, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài và thứ tự của sách, đối chiếu
// mục lục trong README của cuốn ở OnUp-Book, đúng chữ chủ đề của kho cuối kì I cùng môn; hai đề cố định chia đúng ma trận), dạng câu theo
// khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, 1–2 câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không
// dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất
// có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có, rút thử nhiều lần (đúng ma trận; đã làm
// hết một đề cố định thì không rút lại câu của đề đó), mỗi chủ đề có từ 10 câu chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút 10
// câu), đề bài không trùng. So với các kho khác cùng file (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp): đề bài không gần trùng
// (cặp hai âm tiết chung); với kho cuối kì I cùng môn: đề bài không có chuỗi 6 từ nào trùng, câu cùng chủ đề không trùng đáp án. Dò lộ
// đáp án giữa mọi cặp câu rút được cùng lúc và với lời dặn (đã xem ghi ở DA_XEM), giữa câu cùng chủ đề của kho này và kho cuối kì I (đề
// “Ôn chủ đề” rút chung; đã xem ghi ở DA_XEM_CHU_DE). Bộ dò lộ, bộ đọc hình tự thử với câu, hình cố ý viết sai. Có sách ở ../OnUp-Book thì
// so mọi trường chữ với chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với
// câu của mọi kho khác, cả kho khác cùng file và câu riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/tin-congnghe12-gk1.js → in MATH OK.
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
   DAU: phần đầu của lời dặn (môn, phạm vi bài); PHAN: các phần của phạm vi (chia hết số câu của ma trận; tên chủ đề, chương
   theo mục lục); BAI: chủ đề theo tên bài của sách (số bài để chia phần, đối chiếu mục lục của mọi cuốn ở sachCo); sau: câu của lời dặn nhắc
   trường kiểm tra rộng hơn hay học sách khác; PHAM_VI: chữ của môn trong phạm vi kì thi gk1-l12. */
const BAI_TH = [["Làm quen với Trí tuệ nhân tạo", 1], ["Trí tuệ nhân tạo trong khoa học và đời sống", 2], ["Một số thiết bị mạng thông dụng", 3],
  ["Giao thức mạng", 4], ["Thực hành chia sẻ tài nguyên trên mạng", 5], ["Giao tiếp và ứng xử trong không gian mạng", 6]];
const BAI_CN = [["Giới thiệu tổng quan về kĩ thuật điện", 1], ["Ngành nghề trong lĩnh vực kĩ thuật điện", 2], ["Mạch điện xoay chiều ba pha", 3],
  ["Hệ thống điện quốc gia", 4], ["Sản xuất điện năng", 5], ["Mạng điện sản xuất quy mô nhỏ", 6], ["Mạng điện hạ áp dùng trong sinh hoạt", 7]];
const MON = [
  { ma: "tin", ten: "Tin học", sachCo: ["tin-hoc-12-tin-hoc-ung-dung", "tin-hoc-12-khoa-hoc-may-tinh"], ki: "th",
    DAU: "Tin học 12, phần chung của hai định hướng, Bài 1–6: ",
    PHAN: [["Chủ đề 1 Máy tính và xã hội tri thức (Bài 1–2)", 1, 2], ["Chủ đề 2 Mạng máy tính và Internet (Bài 3–5)", 3, 5],
      ["Chủ đề 3 Đạo đức, pháp luật và văn hoá trong môi trường số (Bài 6)", 6, 6]],
    sau: "trường kiểm tra cả Bài 7–8 (HTML) thì ôn thêm đề cuối kì I", PHAM_VI: "Tin học: Bài 1–6", BAI: BAI_TH },
  { ma: "congnghe", ten: "Công nghệ", sachCo: ["cong-nghe-12-cong-nghe-dien-dien-tu"], ki: "cn",
    DAU: "Công nghệ 12 – Công nghệ điện – điện tử, Bài 1–7: ",
    PHAN: [["Chương I Giới thiệu chung về kĩ thuật điện (Bài 1–2)", 1, 2], ["Chương II Hệ thống điện quốc gia (Bài 3–7)", 3, 7]],
    sau: "Trường học sách Lâm nghiệp – Thuỷ sản thì ôn theo sách và đề cương của trường", PHAM_VI: "Công nghệ: Công nghệ điện – điện tử Bài 1–7",
    BAI: BAI_CN }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "12-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "12-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "12-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(pool.title, m.ten + " 12 · Giữa kì I · Đề ngẫu nhiên", pool.id + ": tên đề");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "12-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.equal(m.kho.filter((q) => q.src === pool.id).length, 0, m.ma + ": đề ngẫu nhiên không có câu riêng");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 12 && b.minutes === 45 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, 45 phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 12 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // kho cuối kì I cùng môn: cùng chữ chủ đề (đề “Ôn chủ đề” rút chung), để so đề bài, đáp án, dò lộ
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "12-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1 = p.questions; m.ck1M = p.pool.matrix;
  p.questions.forEach((q) => { const i = p.pool.from.indexOf(q.src); ten.set(q, "ck1-" + m.ki + (i + 1) + "#" + (bank(q.src).questions.findIndex((x) => x.q === q.q) + 1)); });
  m.CHU_DE = m.BAI.map((b) => b[0]);
});
const [TH, CN] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi giữa kì I lớp 12, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l12");
  assert.ok(ev && ev.grades.includes(12) && MON.every((m) => ev.subjects.includes(m.ten)), "có kì thi gk1-l12 với hai môn");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào gk1-l12"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của gk1-l12 ghi “" + m.PHAM_VI + "”");
    assert.equal(m.PHAN[m.PHAN.length - 1][2], +/–(\d+)/.exec(m.PHAM_VI)[1], m.ma + ": phần cuối của phạm vi (PHAN) đến đúng bài cuối của phạm vi");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân. */
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(/ /g, "").replace("−", "-").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # Ω") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 80)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const lam = (x, d) => Math.round(x * 10 ** d + 1e-9) / 10 ** d; // làm tròn d chữ số thập phân
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const y = (o, re) => { const m = re.exec(o); assert.ok(m, "không đọc được ý “" + o + "”"); return m; };

/* ---------- hình ---------- */
const close = (x, yy, e = 1e-9) => Math.abs(x - yy) < e;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const giaiMa = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: giaiMa(m[2]) }));
const num = (a, k) => +a[k];
const svgRong = (svg) => +attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ")[2];
const daDoc = new Set(); // hình đã đọc lại bằng code
// ước bề rộng một dòng chữ (Noto Sans, đo trong trình duyệt; mỗi nhóm lấy bề rộng của kí tự rộng nhất nhóm, nên ước lượng không nhỏ hơn bề
// rộng thật): xếp nhóm theo chữ gốc (bỏ dấu): chữ rất hẹp; t, f, dấu cách; r, /, ", -, 1; chữ rộng; chữ hoa; dấu so sánh; a c e k s v x y z;
// chữ thường, chữ số còn lại
const rongChu = (t, c) => { const g = c.normalize("NFD")[0];
  return (/[il|.,:;'!]/.test(g) ? 0.3 : /[tf ]/.test(g) ? 0.35 : /[r/"\-1]/.test(g) ? 0.47 : /[mwMW]/.test(g) ? 0.9 : /[A-ZĐ]/.test(g) ? 0.76 : /[<>=+]/.test(g) ? 0.66 : /[aceksvxyz]/.test(g) ? 0.58 : 0.62) *
    (+t["font-size"] || 15) * (t["font-weight"] === "700" ? 1.06 : 1); };
const rong = (t) => sum([...t.t].map((c) => rongChu(t, c)));
// chữ không chạm nét vẽ: hộp chữ (rộng theo rong, cao bằng cỡ chữ) cách hộp bao của mọi nét ít nhất 3
const xaNet = (T, L) => T.forEach((t) => {
  const w = rong(t), c = +t["font-size"] || 15, a = t["text-anchor"], x0 = a === "middle" ? num(t, "x") - w / 2 : a === "end" ? num(t, "x") - w : num(t, "x"), y0 = num(t, "y") - 0.75 * c, y1 = num(t, "y") + 0.25 * c;
  L.forEach((l) => { const [p, q, r, u] = ["x1", "y1", "x2", "y2"].map((k) => num(l, k));
    assert.ok(Math.max(p, r) + 3 <= x0 || Math.min(p, r) - 3 >= x0 + w || Math.max(q, u) + 3 <= y0 || Math.min(q, u) - 3 >= y1, "chữ “" + t.t + "” chạm nét vẽ"); }); });

/* ---------- Công nghệ: sơ đồ nối đèn vào mạng điện ba pha (Bài 3; như kho cuối kì I) ----------
   Dây A, B, C (và dây trung tính O) là các nét ngang nét 2 tô ink, có tên đậm bên trái; mỗi bóng đèn là vòng tròn bán kính 12 có dấu ×
   (hai nét mảnh nối hai cặp điểm đối nhau trên vòng tròn), nằm ở hàng dưới các dây, hai đầu nối (trái, phải) đi lên hai dây bằng dây
   nối gấp khúc; chỗ dây nối gặp một dây pha hay dây trung tính có chấm tròn tô ink thì nối vào dây đó, đi qua dây khác không có chấm thì
   không nối. docBaPha(svg) → { day: ["A", …], tai: [["A", "O"], …] } (tải theo thứ tự từ trái sang phải, tên Đ1, Đ2… ở dưới). */
const docBaPha = (svg) => {
  assert.ok(svgRong(svg) <= 320, "sơ đồ rộng không quá 320");
  const L = tags(svg, "line"), C = tags(svg, "circle"), T = texts(svg);
  T.forEach((t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ cỡ 13: " + t.t));
  const day = L.filter((l) => l["stroke-width"] === "2" && num(l, "y1") === num(l, "y2") && num(l, "x2") - num(l, "x1") >= 200);
  const tenDay = day.map((l) => { const t = T.filter((t) => t["font-weight"] === "700" && t["text-anchor"] === "end" && close(num(t, "y"), num(l, "y1") + 5) && num(t, "x") < num(l, "x1"));
    assert.equal(t.length, 1, "mỗi dây có đúng một tên đậm bên trái"); return t[0].t; });
  assert.ok(["A,B,C", "A,B,C,O"].includes(tenDay.join()), "dây A, B, C (và O) theo thứ tự từ trên xuống: " + tenDay);
  const Y = Object.fromEntries(tenDay.map((t, k) => [t, num(day[k], "y1")]));
  const den = C.filter((c) => c.r === "12");
  den.forEach((c) => { assert.ok(c.fill === "surface" && c.stroke === "ink", "bóng đèn tô surface, viền ink");
    const x = L.filter((l) => l["stroke-width"] === "1.5" && Math.abs(num(l, "x1") + num(l, "x2") - 2 * num(c, "cx")) < 0.02 && Math.abs(num(l, "y1") + num(l, "y2") - 2 * num(c, "cy")) < 0.02);
    assert.ok(x.length === 2 && x.every((l) => close(Math.hypot(num(l, "x1") - num(c, "cx"), num(l, "y1") - num(c, "cy")), 12, 0.02)), "bóng đèn có dấu × trong vòng tròn"); });
  const cham = C.filter((c) => c.r === "3.5" && c.fill === "ink").map((c) => [num(c, "cx"), num(c, "cy")]);
  const noi = L.filter((l) => l["stroke-width"] === "2" && !day.includes(l));
  xaNet(T, L.filter((l) => l["stroke-width"] === "2"));
  noi.forEach((l) => assert.ok(num(l, "x1") === num(l, "x2") || num(l, "y1") === num(l, "y2"), "dây nối nằm ngang hoặc thẳng đứng"));
  // mỗi bóng đèn: đi từ đầu trái, đầu phải theo dây nối tới chỗ gặp dây có chấm
  const theo = (p) => { // p: điểm đầu; đi theo các nét nối liền nhau, trả các dây có chấm ở đầu nét
    const seen = new Set(), st = [p], ra = new Set();
    while (st.length) { const [x, yy] = st.pop(), k = x + "," + yy; if (seen.has(k)) continue; seen.add(k);
      noi.forEach((l) => { const a = [num(l, "x1"), num(l, "y1")], b = [num(l, "x2"), num(l, "y2")];
        [[a, b], [b, a]].forEach(([u, v]) => { if (close(u[0], x, 1e-6) && close(u[1], yy, 1e-6)) st.push(v); }); });
      tenDay.forEach((t) => { if (close(yy, Y[t], 1e-6) && cham.some((c) => close(c[0], x, 1e-6) && close(c[1], yy, 1e-6))) ra.add(t); }); }
    return [...ra];
  };
  // chấm chỉ ở chỗ dây nối gặp dây, mỗi chấm thuộc đúng một dây
  cham.forEach((c) => assert.equal(tenDay.filter((t) => close(c[1], Y[t], 1e-6)).length, 1, "chấm nối nằm trên một dây"));
  const tai = den.sort((a, b) => num(a, "cx") - num(b, "cx")).map((c, k) => {
    const [x, yy] = [num(c, "cx"), num(c, "cy")], a = theo([x - 12, yy]), b = theo([x + 12, yy]);
    assert.ok(a.length === 1 && b.length === 1 && a[0] !== b[0], "mỗi bóng đèn nối vào đúng hai dây khác nhau");
    assert.ok(yy > Math.max(...Object.values(Y)), "bóng đèn ở hàng dưới các dây");
    const nhan = T.filter((t) => t.t === "Đ" + (k + 1)); assert.ok(nhan.length === 1 && close(num(nhan[0], "x"), x, 1e-6), "tên Đ" + (k + 1) + " dưới bóng đèn");
    return [a[0], b[0]];
  });
  assert.equal(cham.length, 2 * tai.length, "mỗi bóng đèn hai chấm nối, không có chấm thừa");
  daDoc.add(svg); return { day: tenDay, tai };
};
// cách nối của ba tải: "sao" (mỗi tải nối một dây pha với dây trung tính, ba dây pha khác nhau) hoặc "tam giác" (mỗi tải nối hai dây pha,
// đủ ba cặp AB, BC, CA)
const cachNoi = (sd) => {
  const k = sd.tai.map((t) => [...t].sort().join(""));
  if (sd.tai.every((t) => t.includes("O")) && new Set(sd.tai.map((t) => t.find((x) => x !== "O"))).size === 3) return "sao";
  if (sd.tai.every((t) => !t.includes("O")) && new Set(k).size === 3 && k.every((x) => ["AB", "BC", "AC"].includes(x))) return "tam giác";
  return "khác";
};
// điện áp đặt vào từng đèn: hai đầu ở hai dây pha thì chịu điện áp dây, một đầu ở dây trung tính thì chịu điện áp pha
const apDen = (sd, Ud, Up) => sd.tai.map((t) => (t.includes("O") ? Up : Ud));
const BA = Math.sqrt(3);

/* ---------- Công nghệ: sơ đồ khối dạng cây (Bài 4 hệ thống điện quốc gia, Bài 7 mạng điện hạ áp) ----------
   Mỗi khối là hình chữ nhật bo góc (rx 5) tô surface, viền ink nét 1.5; chữ cỡ 13 căn giữa nằm trong khối (bề rộng ước theo rong, cách
   hai mép ít nhất 4); khối có hai cấp điện áp “a/b kV” là trạm biến áp (điện vào a, ra b). Điện đi từ trên xuống: dây (nét 2, ngang hoặc
   dọc) đi từ giữa cạnh dưới của khối trên xuống giữa cạnh trên của khối dưới, hoặc xuống một thanh ngang chung rồi rẽ xuống từng khối dưới;
   các khối cùng hàng không chồng nhau, không có dây thừa, mỗi khối nhận điện từ một khối, chỉ một khối đầu nguồn.
   docCay(svg) → { goc, nut, la(n): các khối cuối nhận điện qua n, tim(tên), duong(n): các khối từ đầu nguồn tới n }. */
const docCay = (svg) => {
  assert.ok(svgRong(svg) <= 320, "sơ đồ rộng không quá 320");
  const Rr = tags(svg, "rect"), L = tags(svg, "line"), T = texts(svg);
  T.forEach((t) => assert.ok(+t["font-size"] >= 13 && t["text-anchor"] === "middle", "chữ cỡ từ 13, căn giữa: " + t.t));
  const nut = Rr.map((r) => { assert.ok(r.rx === "5" && r.fill === "surface" && r.stroke === "ink" && r["stroke-width"] === "1.5", "khối tô surface, viền ink, nét 1.5");
    const x = num(r, "x"), yy = num(r, "y"), w = num(r, "width"), h = num(r, "height"); assert.ok(x >= 2 && x + w <= svgRong(svg) - 2, "khối nằm trong hình");
    return { x, y: yy, w, h, cx: x + w / 2, chu: [], con: [], cha: null }; });
  T.forEach((t) => { const tx = num(t, "x"), ty = num(t, "y"), o = nut.filter((n) => close(tx, n.cx, 0.01) && ty - 0.75 * num(t, "font-size") >= n.y + 2 && ty + 0.25 * num(t, "font-size") <= n.y + n.h - 2);
    assert.equal(o.length, 1, "chữ nằm trong đúng một khối: " + t.t);
    assert.ok(rong(t) + 8 <= o[0].w, "chữ vừa khối: " + t.t); o[0].chu.push(t); });
  nut.forEach((n) => { assert.ok(n.chu.length >= 1, "khối nào cũng có chữ"); n.ten = n.chu.sort((a, b) => num(a, "y") - num(b, "y")).map((t) => t.t).join(" "); });
  nut.forEach((a) => nut.forEach((b) => { if (a !== b && a.y < b.y + b.h && b.y < a.y + a.h) assert.ok(a.x + a.w + 4 <= b.x || b.x + b.w + 4 <= a.x, "khối chồng nhau: " + a.ten + " / " + b.ten); }));
  L.forEach((l) => assert.ok(l.stroke === "ink" && l["stroke-width"] === "2" && (num(l, "x1") === num(l, "x2") || num(l, "y1") === num(l, "y2")), "dây nét 2 tô ink, ngang hoặc dọc"));
  const doc = L.filter((l) => num(l, "x1") === num(l, "x2")), ngang = L.filter((l) => num(l, "y1") === num(l, "y2") && num(l, "x1") !== num(l, "x2"));
  const tren = (l) => Math.min(num(l, "y1"), num(l, "y2")), duoi = (l) => Math.max(num(l, "y1"), num(l, "y2")), dung = new Set();
  const toi = (x, yy) => nut.filter((c) => close(c.cx, x, 0.01) && close(c.y, yy, 0.01));
  nut.forEach((n) => {
    const ra = doc.filter((l) => close(num(l, "x1"), n.cx, 0.01) && close(tren(l), n.y + n.h, 0.01));
    if (!ra.length) return;
    assert.equal(ra.length, 1, "một dây ra từ cạnh dưới của " + n.ten);
    const d = ra[0], yd = duoi(d); dung.add(d);
    let con = toi(n.cx, yd);
    if (!con.length) {
      const thanh = ngang.filter((l) => close(num(l, "y1"), yd, 0.01) && Math.min(num(l, "x1"), num(l, "x2")) <= n.cx + 0.01 && Math.max(num(l, "x1"), num(l, "x2")) >= n.cx - 0.01);
      assert.equal(thanh.length, 1, "dây từ " + n.ten + " xuống gặp đúng một thanh ngang"); dung.add(thanh[0]);
      const a = Math.min(num(thanh[0], "x1"), num(thanh[0], "x2")), b = Math.max(num(thanh[0], "x1"), num(thanh[0], "x2"));
      const xuong = doc.filter((l) => l !== d && close(tren(l), yd, 0.01) && num(l, "x1") >= a - 0.01 && num(l, "x1") <= b + 0.01);
      assert.ok(xuong.length >= 2, "thanh ngang dưới " + n.ten + " rẽ ít nhất hai nhánh");
      assert.ok(close(a, Math.min(...xuong.map((l) => num(l, "x1")), n.cx), 0.01) && close(b, Math.max(...xuong.map((l) => num(l, "x1")), n.cx), 0.01), "thanh ngang dưới " + n.ten + " vừa đủ dài");
      con = xuong.map((l) => { dung.add(l); const c = toi(num(l, "x1"), duoi(l)); assert.equal(c.length, 1, "nhánh rẽ từ " + n.ten + " tới đúng một khối"); return c[0]; });
    }
    con.sort((p, q) => p.cx - q.cx).forEach((c) => { assert.ok(!c.cha, "khối " + c.ten + " chỉ nhận điện từ một khối"); c.cha = n; n.con.push(c); });
  });
  assert.equal(dung.size, L.length, "sơ đồ không có dây thừa");
  const goc = nut.filter((n) => !n.cha);
  assert.equal(goc.length, 1, "sơ đồ có đúng một khối đầu nguồn");
  assert.equal(new Set(nut.map((n) => n.ten)).size, nut.length, "tên khối không trùng");
  daDoc.add(svg);
  const la = (n) => (n.con.length ? n.con.flatMap(la) : [n]);
  const tim = (t) => { const r = nut.filter((n) => n.ten === t); assert.equal(r.length, 1, "sơ đồ có khối “" + t + "”"); return r[0]; };
  const duong = (n) => (n.cha ? duong(n.cha).concat([n]) : [n]);
  return { goc: goc[0], nut, la, tim, duong };
};
// trạm biến áp ghi “a/b kV”: điện áp vào a, ra b (null khi khối không phải trạm biến áp)
const tram = (t) => { const m = /^(\d+(?:,\d+)?)\/(\d+(?:,\d+)?) kV$/.exec(t); return m && { vao: val(m[1]), ra: val(m[2]) }; };
// lưới theo sách (Bài 4): lưới truyền tải có điện áp trên 110 kV, lưới phân phối từ 110 kV trở xuống
const luoi = (U) => (U > 110 ? "truyền tải" : "phân phối");
// thứ tự theo sách: mỗi ô khớp đúng một mốc của THU_TU (các mốc ghi theo thứ tự diễn ra), các ô khớp các mốc khác nhau
const xepTheo = (o, THU_TU) => { const r = o.map((s) => { const i = THU_TU.map((t, k) => (s.toLowerCase().includes(t) ? k : -1)).filter((k) => k >= 0);
  assert.equal(i.length, 1, "ô “" + s + "” khớp đúng một mốc"); return [i[0], s]; });
  assert.equal(new Set(r.map((x) => x[0])).size, o.length, "các ô khớp các mốc khác nhau"); return r.sort((p, q) => p[0] - q[0]).map((x) => x[1]); };
const vaVoi = (ds) => (ds.length > 1 ? ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1] : ds[0]);

/* ---------- câu có phép tính, có hình, câu sắp xếp, câu nối, câu tự luận ----------
   id: th1, th2 (Tin học Đề 1, 2), cn1, cn2 (Công nghệ Đề 1, 2); has: đoạn chữ của đề, đúng một câu trong kho. */
// Tin học Bài 3: đường truyền và loại tín hiệu vật lí mang dữ liệu (cáp xoắn đôi: tín hiệu điện; Wi-Fi: sóng vô tuyến; cáp quang: ánh sáng)
const TIN_HIEU = [["Cáp UTP", "Dao động điện"], ["không dây", "Sóng vô tuyến điện"], ["Sợi thuỷ tinh", "Tín hiệu ánh sáng"]];
const CHECKS = [
  /* Tin học */
  // Bài 3: tự luận, nối các thiết bị vào mạng gia đình (thiết bị không có Wi-Fi cắm cáp vào cổng LAN; đủ cổng LAN cho các thiết bị cắm cáp)
  { id: "th1", has: "Nhà Minh dùng Internet cáp quang", essay: (q) => { coThang(q, "cáp mạng", "cổng LAN", "sóng Wi-Fi", "mở rộng phạm vi"); coX(q, "Bài gợi ý:", "hai cổng LAN");
    const [lan] = so(q.q, "# cổng LAN"), cam = q.rubric.filter((r) => /cổng LAN/.test(r.c)).length;
    assert.ok(cam >= 2 && cam <= lan, "số thiết bị cắm cáp vào cổng LAN không quá số cổng LAN của router"); } },
  // Bài 2: tự luận, hai lợi ích và hai nguy cơ (kèm cách hạn chế) của ứng dụng trí tuệ nhân tạo chấm bài nói
  { id: "th2", has: "chấm bài nói tiếng Anh", essay: (q) => { coThang(q, "Lợi ích 1", "Lợi ích 2", "quyền riêng tư", "cách hạn chế"); coX(q, "Bài gợi ý:");
    assert.equal(q.rubric.filter((r) => /^Nguy cơ/.test(r.c) && /cách hạn chế/.test(r.c)).length, 2, "hai nguy cơ, mỗi nguy cơ có cách hạn chế"); } },
  // Bài 3: nối đường truyền với tín hiệu (bảng TIN_HIEU), ô thừa là tín hiệu không dùng trong mạng máy tính
  { id: "th2", has: "Nối mỗi đường truyền với loại tín hiệu", right: (q) => q.l.map((l) => { const c = TIN_HIEU.filter(([k]) => l.includes(k)); assert.equal(c.length, 1, "đường truyền có trong bảng: " + l); return [l, c[0][1]]; }) },
  /* Công nghệ */
  // Bài 2: các công đoạn làm một máy biến áp nhỏ (có cuộn dây rồi mới lồng lá thép, ráp xong mới đo, đạt mới dán nhãn)
  { id: "cn1", has: "làm máy biến áp cho đèn trang trí", right: (q) => xepTheo(q.o, ["quấn dây đồng", "lồng lá thép", "đo điện áp ra", "dán nhãn"]) },
  // Bài 3: động cơ nối tam giác, tổng trở Z = √(R² + X²), Up = Ud, Id = √3·Ip
  { id: "cn1", has: "Một máy nén khí chạy bằng động cơ ba pha", right: (q) => { assert.ok(q.q.includes("nối tam giác")); const [Rt, X] = so(q.q, "R = # Ω, X = # Ω"), [Ud] = so(q.q, "Ud = # V");
    coX(q, "Z = √(" + vn(Rt) + "² + " + vn(X) + "²) = " + vn(Math.hypot(Rt, X)) + " (Ω)"); return lam(BA * Ud / Math.hypot(Rt, X), 1); } },
  // Bài 3: ba đèn 220 V nối tam giác vào mạng 380/220 V (đọc sơ đồ)
  { id: "cn1", has: "Ba bóng đèn sợi đốt loại 220 V – 100 W được mắc", right: (q) => { const sd = docBaPha(q.svg), [Ud, Up] = so(q.q, "#/# V"), [Uden] = so(q.q, "loại # V"), U = apDen(sd, Ud, Up);
    return q.o.map((o) => {
      if (o === "Ba bóng đèn được nối hình tam giác.") return cachNoi(sd) === "tam giác";
      if (o === "Dòng điện trong mỗi dây pha bằng dòng điện qua mỗi đèn.") return cachNoi(sd) !== "tam giác";
      if (o === "Nếu dây pha C bị đứt thì điện áp đặt vào Đ1 vẫn không đổi.") return !sd.tai[0].includes("C");
      if (/^Khi ba đèn còn sáng, mỗi đèn tiêu thụ công suất lớn hơn \d+ W\.$/.test(o)) { const [P] = so(q.q, "– # W"), [moc] = so(o, "lớn hơn # W"); return U.every((u) => P * (u / Uden) ** 2 > moc); }
      return null; }); } },
  // Bài 4: cắt một trạm biến áp thì mất điện ở mọi nơi tiêu thụ nhận điện qua trạm đó (đọc sơ đồ)
  { id: "cn1", has: "phải cắt điện để sửa chữa", right: (q) => { const c = docCay(q.svg), t = c.tim(y(q.q, /Trạm ([\d,]+\/[\d,]+ kV) phải cắt điện/)[1]);
    const ca = c.la(c.goc), mat = c.la(t);
    assert.ok(ca.every((n) => !tram(n.ten)) && mat.length >= 2 && mat.length < ca.length, "sơ đồ có nơi mất điện, nơi vẫn có điện");
    const tang = tram(c.duong(t)[1].ten); assert.ok(tang && tang.vao < tang.ra, "trạm sau nhà máy là trạm tăng áp");
    return vaVoi(mat.map((x, i) => (i ? x.ten.charAt(0).toLowerCase() + x.ten.slice(1) : x.ten))); } },
  // Bài 6: các việc khi lắp thêm một máy tiện (đọc nhãn máy trước, đóng điện sau cùng)
  { id: "cn1", has: "mua thêm một máy tiện.", right: (q) => xepTheo(q.o, ["đọc nhãn máy", "chọn aptomat", "ngắt điện ở tủ điện", "soát lại mối nối", "đóng điện cho máy"]) },
  // Bài 6: tự luận, bố trí lại tủ điện của xưởng có hai phân xưởng, việc cần làm khi sửa một máy
  { id: "cn1", has: "Hễ một máy may bị chập", essay: (q) => {
    coThang(q, "tủ điện phân phối tổng", "tủ điện phân phối nhánh", "tủ điện động lực", "tủ điện chiếu sáng", "thử hết điện"); coX(q, "Bài gợi ý:"); } },
  // Bài 7: điện áp thấp hơn định mức bao nhiêu phần trăm
  { id: "cn1", has: "chỉ điện áp 207 V", right: (q) => { const [U] = so(q.q, "chỉ điện áp # V"), [U0] = so(q.q, "định mức # V");
    return lam((U0 - U) / U0 * 100, 1); } },
  // Bài 3: tần số f = 1/T
  { id: "cn2", has: "có chu kì T = ", right: (q) => { const [T] = so(q.q, "T = # s"); return lam(1 / T, 6); } },
  // Bài 3: ba đèn 220 V nối sao có dây trung tính (đọc sơ đồ)
  { id: "cn2", has: "Ba bóng đèn giống nhau, loại 220 V – 60 W", right: (q) => { const sd = docBaPha(q.svg), [Ud, Up] = so(q.q, "#/# V"), [Uden] = so(q.q, "loại # V"), U = apDen(sd, Ud, Up);
    return q.o.map((o) => {
      if (o === "Mỗi bóng đèn có một đầu nối dây pha, đầu kia nối dây O.") return sd.tai.every((t) => t.includes("O") && t.some((x) => x !== "O"));
      if (/^Mỗi bóng đèn chịu điện áp \d+ V\.$/.test(o)) { const [u] = so(o, "điện áp # V"); return U.every((x) => x === u); }
      if (o === "Nếu một bóng đèn bị cháy, hai bóng còn lại vẫn sáng bình thường.") return sd.tai.every((t) => t.includes("O")) && U.every((x) => x === Uden);
      if (o === "Dòng điện trong mỗi dây pha bằng √3 lần dòng điện qua mỗi đèn.") return cachNoi(sd) === "tam giác";
      return null; }); } },
  // Bài 3: đèn nào chịu điện áp lớn hơn định mức (đọc sơ đồ)
  { id: "cn2", has: "Bốn bóng đèn loại 220 V – 75 W", right: (q) => { const sd = docBaPha(q.svg), [Ud, Up] = so(q.q, "#/# V"), [Uden] = so(q.q, "loại # V"), U = apDen(sd, Ud, Up);
    const qua = sd.tai.map((t, k) => (U[k] > Uden ? "Đ" + (k + 1) : null)).filter(Boolean);
    assert.ok(qua.length >= 2 && qua.length < sd.tai.length, "có đèn chịu quá điện áp, có đèn đúng định mức");
    return vaVoi(qua); } },
  // Bài 3: bếp ba thanh đốt nối sao, công suất cho trước: Ip = P : (3·Up·cosφ), Id = Ip
  { id: "cn2", has: "ba thanh đốt giống nhau", right: (q) => { assert.ok(q.q.includes("hình sao")); const [, Up] = so(q.q, "#/# V"), [P] = so(q.q, "công suất # kW"), [cos] = so(q.q, "cosφ = #");
    return lam(P * 1000 / 3 / (Up * cos), 6); } },
  // Bài 4: số trạm hạ áp trên đường từ nhà máy tới khu dân cư (đọc sơ đồ)
  { id: "cn2", has: "qua bao nhiêu trạm biến áp hạ áp", right: (q) => { const c = docCay(q.svg), d = c.duong(c.tim("Khu dân cư")).map((x) => tram(x.ten));
    assert.ok(d[1] && d[1].vao < d[1].ra, "trạm đầu tiên sau nhà máy là trạm tăng áp");
    d.slice(1, -1).forEach((t, k) => assert.ok(t && (k === 0 || t.vao === d[k].ra), "điện áp ra của trạm trước là điện áp vào của trạm sau"));
    return d.filter((t) => t && t.vao > t.ra).length; } },
  // Bài 4: tự luận, đường đi của điện năng: trạm tăng áp, hạ áp; đường dây thuộc lưới truyền tải hay phân phối
  { id: "cn2", has: "Bạn hãy mô tả điện năng đi như thế nào từ nhà máy thuỷ điện", essay: (q) => {
    coThang(q, "Trạm tăng áp 15/220 kV", "Trạm hạ áp 220/35 kV", "Trạm hạ áp 35/0,4 kV"); coX(q, "Bài gợi ý:");
    const r = q.rubric.map((c) => c.c).join(" | "), dd = [...r.matchAll(/[Đđ]ường dây (\d+(?:,\d+)?) kV[^|]*?thuộc lưới (truyền tải|phân phối)/g)];
    assert.equal(dd.length, 3, "thang chấm nói lưới của cả ba đường dây");
    dd.forEach((x) => assert.equal(x[2], luoi(val(x[1])), "đường dây " + x[1] + " kV thuộc lưới " + luoi(val(x[1])))); } },
  // Bài 5: nhà máy thuỷ điện tích năng: bơm nước lên hồ trên lúc thừa điện, xả xuống phát điện lúc cao điểm; so sản lượng bốn loại nhà máy
  { id: "cn2", has: "Nhà máy thuỷ điện tích năng", right: (q) => xepTheo(q.o, ["máy bơm lấy điện từ lưới", "từ hồ dưới lên hồ trên", "được xả xuống", "máy phát điện quay", "được đưa lên lưới"]) },
  { id: "cn2", has: "ít nhất 700 triệu kWh", right: (q) => { const [can] = so(q.q, "ít nhất # triệu kWh"), [P] = so(q.q, "nhà máy # MW"), h = { "Thuỷ điện": so(q.q, "thuỷ điện # giờ")[0], "Nhiệt điện than": so(q.q, "nhiệt điện than # giờ")[0], "Điện gió": so(q.q, "điện gió # giờ")[0], "Điện mặt trời": so(q.q, "điện mặt trời # giờ")[0] };
    const dat = Object.keys(h).filter((k) => k !== "Nhiệt điện than" && P * h[k] / 1000 >= can); assert.equal(dat.length, 1, "một loại đủ điện, không thải khí nhà kính"); coX(q, vn(P * h[dat[0]] / 1000) + " triệu kWh");
    const c = q.o.filter((o) => o.startsWith(dat[0] + ",")); assert.equal(c.length, 1); assert.ok(c[0].includes("khoảng " + vn(P * h[dat[0]] / 1000) + " triệu kWh")); return c[0]; } },
  // Bài 6: phân xưởng mới có tủ phân phối nhánh, tủ động lực, tủ chiếu sáng; tủ phân phối tổng dùng chung cho cả xưởng
  { id: "cn2", has: "Xưởng xây thêm phân xưởng 3", right: (q) => { assert.ok(/máy dệt .*và hệ thống đèn/.test(q.q)); const TU = ["tủ phân phối nhánh", "tủ động lực", "tủ chiếu sáng"]; assert.ok(q.q.includes("dùng chung một tủ động lực")); TU.forEach((t) => coX(q, t)); return lam(TU.length, 1) + " tủ"; } },
  // Bài 7: ngắt tủ nào để chỉ một khu mất điện (đọc sơ đồ)
  { id: "cn2", has: "Cần sửa đường dây tới khu C", right: (q) => { const c = docCay(q.svg), C = c.tim("Khu C");
    const giu = c.la(c.goc).filter((x) => x !== C).map((x) => x.ten);
    assert.deepEqual(giu.slice().sort(), ["Đèn đường", "Khu A", "Khu B"].sort(), "các nơi khác vẫn phải có điện đúng như đề");
    const tu = c.duong(C).filter((x) => /^Tủ /.test(x.ten) && c.la(x).every((l) => l === C));
    assert.equal(tu.length, 1, "đúng một tủ chỉ cấp điện cho khu C"); return tu[0].ten; } },
];
// tên nhân vật của sách Tin học 12 (Bài 5, Bài 9); sách Công nghệ 12 không đặt tên nhân vật
const TEN_SACH = /Hoàng Mỹ|(?:Thầy|Cô) (?:Khải|Lan|Vũ|Hoàng|Đức|Thắng|Bích)(?![\p{L}])/u;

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
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want);
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác (đề dặn cách làm tròn), không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        assert.ok(want.filter((w) => w !== null).length >= 2, "câu đúng/sai 4 ý: tính lại ít nhất hai ý");
        want.forEach((w, i) => w === null || assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
      } else if (q.type === "order") {
        assert.deepEqual(q.o, want, "thứ tự " + JSON.stringify(q.o) + ", tính được " + JSON.stringify(want));
      } else if (q.type === "match") {
        assert.deepEqual(q.l.map((l, k) => [l, q.r[k]]), want, "cặp nối " + JSON.stringify(q.l.map((l, k) => [l, q.r[k]])) + ", tính được " + JSON.stringify(want));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối, câu tự luận nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || ["num", "essay", "order", "match"].includes(q.type)).forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
MON.forEach((m) => m.kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + ten.get(q))));
// ô thừa của câu nối không là tín hiệu trong bảng
TH.kho.filter((q) => q.type === "match").forEach((q) => assert.ok(q.r.slice(q.l.length).every((r) => !TIN_HIEU.some(([, v]) => v === r)), "ô thừa của câu nối không là tín hiệu trong bảng"));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
const chuHinh = (q) => (q.svg ? texts(q.svg).map((t) => t.t) : []);
MON.forEach((m) => m.kho.forEach((q) => chu(q).concat(chuHinh(q)).forEach((s) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50) + " → ";
  // dấu thanh kiểu sách (hoá, hoà, khoẻ, tuỳ, thuỷ, kĩ, lí)
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|khỏe|tùy|thỏa|thủy|tỏa|hủy|họa|lũy|xóa|kỹ|lý)(?![\p{L}])/iu.test(s), at + "viết như sách (hoá, hoà, khoẻ, tuỳ, thoả, thuỷ, kĩ, lí): " + s);
  // số ngăn hàng nghìn bằng khoảng trắng (năm viết liền), dấu phẩy thập phân; địa chỉ IP giữ nguyên
  const ngoai = s.replace(/\b\d{1,3}(?:\.\d{1,3}){2,3}\b/g, " ");
  assert.ok(!/\d{5,}|\d\.\d/.test(ngoai) && [...ngoai.matchAll(/(?<![\d,])\d{4}(?![\d,])/g)].every((x) => /^(19|20)\d\d$/.test(x[0])), at + "số viết sai cách: " + s);
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(s), at + "nhắc vị trí của phương án: " + s);
  // tên nhân vật của sách không dùng làm tên trong đề
  assert.ok(!TEN_SACH.test(s), at + "tên nhân vật của sách: " + s);
})));
MON.forEach((m) => m.kho.filter((q) => q.type === "num" && q.unit).forEach((q) => assert.ok(q.unit.length <= 5, ten.get(q) + ": đơn vị ngắn")));

/* ---------- lời dặn, mức độ, ma trận ---------- */
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE, soBai = Object.fromEntries(m.BAI);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.ok(cells.every((v) => sum(v) >= 1), m.ma + ": chủ đề nào cũng có câu");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo tên bài, thứ tự bài của sách");
  // đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của hai kho)
  CHU_DE.forEach((t) => assert.ok(m.ck1M[t], m.ma + ": chủ đề “" + t + "” phải đúng chữ chủ đề của kho cuối kì I"));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, số câu mỗi phần (tính từ ma trận), câu nhắc trường kiểm tra rộng hơn hay học sách khác; không có câu về đề chung của Sở
    const note = bank(id).note;
    assert.equal(note, bank(m.DE[0]).note, id + ": hai đề cùng lời dặn");
    assert.ok(note.startsWith(m.DAU), id + ": lời dặn mở đầu bằng phạm vi");
    assert.equal(sum(m.PHAN.map(([, tu, den]) => sum(CHU_DE.filter((t) => soBai[t] >= tu && soBai[t] <= den).map((t) => sum(M[t]))))), m.pool.n, m.ma + ": các phần của phạm vi phủ hết ma trận");
    assert.ok(note.includes(m.sau) && !/Sở GD&ĐT/.test(note), id + ": lời dặn nhắc trường kiểm tra rộng hơn, học sách khác, không nói đề chung của Sở");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book); tên chủ đề, chương của lời dặn đúng mục lục
  m.sachCo.forEach((sach) => {
    const readme = path.join(BOOK, "lop-12", sach, "README.md");
    if (!fs.existsSync(readme)) return;
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b]) => assert.equal(t, ml[b], m.ma + ": tên Bài " + b + " theo mục lục của " + sach));
    m.PHAN.forEach(([p]) => { const c = /^(Chủ đề|Chương) (\d+|[IVX]+) ([^(]+?) \(/.exec(p); assert.ok(c, "phần của lời dặn: " + p);
      assert.ok(md.includes("**" + c[1] + " " + c[2] + ". " + c[3] + "**") || md.includes("**" + c[1] + " " + c[2] + ". " + c[3].toUpperCase() + "**"), m.ma + ": tên " + c[1] + " " + c[2] + " theo mục lục của " + sach); });
  });
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm; nối, sắp xếp như các kho Tin học, Công nghệ
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay", "match", "order"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  assert.ok(dem((q) => q.type === "essay") >= 1 && dem((q) => q.type === "essay") <= 2, m.ma + ": 1–2 câu tự luận");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "essay").length <= 1, id + ": đủ đúng/sai 4 ý, nhiều nhất một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  tf4.forEach((q) => { const vt = q.a.map((a, i) => q.x.indexOf("abcd"[i] + ") " + (a ? "Đúng" : "Sai")));
    assert.ok(vt.every((v, i) => v >= 0 && (i === 0 || v > vt[i - 1])) && !/[a-d]\) (Đúng|Sai)[^.:;]/.test(q.x.replace(/[a-d]\) (Đúng|Sai)$/, "")), "lời giải câu đúng/sai ghi đúng từng ý, theo thứ tự: " + ten.get(q)); });
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 2 câu tự luận
  const oTL = m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv);
  assert.equal(new Set(oTL).size, oTL.length, m.ma + ": hai câu tự luận ở hai ô khác nhau");
  assert.ok(oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận có lời dặn “Bạn hãy…”: " + ten.get(q)));
  // câu nối có ô thừa; câu sắp xếp 4–5 ô
  m.kho.filter((q) => q.type === "match").forEach((q) => assert.ok(q.r.length > q.l.length && q.l.length >= 3, "câu nối có ít nhất 3 cặp và ô thừa: " + ten.get(q)));
  m.kho.filter((q) => q.type === "order").forEach((q) => assert.ok(q.o.length >= 4 && q.o.length <= 5, "câu sắp xếp 4–5 ô: " + ten.get(q)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q) + " " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|sau|từ|đến|năm|một|vào)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${ten.get(q)} ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + ten.get(q));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn
  const le = mc.filter((q) => { const L = q.o.map((o) => o.length); return L[0] > Math.max(...L.slice(1)) || L[0] < Math.min(...L.slice(1)); });
  assert.ok(le.length * 3 <= mc.length, `${m.ma}: đáp án đúng dài nhất hoặc ngắn nhất ở ${le.length}/${mc.length} câu: ` + le.map((q) => ten.get(q)).join(", "));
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
  // mỗi chủ đề có từ 10 câu chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút Quiz.TOPIC_N câu, bỏ tự luận, câu trùng tính một lần)
  const caMon = BANKS.filter((b) => b.file === m.file && b.grade === 12).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  m.soCau = CHU_DE.map((t) => [t, new Set(caMon.filter((q) => q.topic === t && q.type !== "essay").map(Quiz.key)).size]);
  m.soCau.forEach(([t, k]) => assert.ok(k >= Quiz.TOPIC_N, m.ma + ": chủ đề “" + t + "” có " + k + " câu chấm tự động, cần từ " + Quiz.TOPIC_N));
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = caMon.map((q) => goc(q.q));
  m.kho.forEach((q) => assert.equal(deBai.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- so với các kho khác cùng file ----------
   Đề bài không gần trùng: cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl12-gk1.js): đề bài cùng các lựa chọn có từ 4 cặp
   chung với một câu của kho khác cùng file (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp) và số cặp chung từ một nửa số cặp của câu
   ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM_DE) và cặp có ở từ 3% số câu của file.
   Với kho cuối kì I cùng môn (cùng chữ chủ đề): câu cùng chủ đề không trùng đề bài, không có chuỗi 6 từ của đề bài trùng, không trùng đáp
   án. */
const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n = Math.max(0, w.length - k + 1), H = new Float64Array(n);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return H;
  };
  const co = (H, h) => { let l = 0, r = H.length - 1; while (l <= r) { const m = (l + r) >> 1; if (H[m] === h) return true; if (H[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const H = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(H, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
/* ---------- danh sách xem tay ----------
   TU_CHUNG: tên bài, tên chương, thuật ngữ, cách nói chuẩn của đề, bỏ qua khi so với chữ của sách và của kho khác; CUM_CHUNG: chuỗi 3 từ
   chung của môn (tên thiết bị, tên vị trí việc làm, thuật ngữ) không coi là lộ đáp án; DA_XEM: chuỗi 3 từ của đáp án có ở câu rút được cùng
   lúc, đã xem tay, không lộ (in lại bằng DO_LO=1); DA_XEM_CHU_DE: như DA_XEM, với câu cùng chủ đề của kho cuối kì I. */
const TU_CHUNG = [...BAI_TH, ...BAI_CN].map((b) => b[0]).concat([
  // Tin học: thuật ngữ, tên gọi như sách, cách nói chuẩn của đề
  "trí tuệ nhân tạo", "giao tiếp trong không gian mạng", "không gian mạng", "ứng xử nhân văn", "mạng cục bộ", "thư điện tử", "xử lí ngôn ngữ tự nhiên",
  "nhận dạng khuôn mặt", "giao thức kiểm soát việc truyền dữ liệu", "giao thức truyền tải siêu văn bản", "mỗi ý sau đúng hay sai",
  // tên chủ đề, chương của lời dặn như mục lục
  "Máy tính và xã hội tri thức", "Mạng máy tính và Internet", "Đạo đức, pháp luật và văn hoá trong môi trường số", "Giới thiệu chung về kĩ thuật điện",
  // Công nghệ: tên sách, thuật ngữ, tên thiết bị, nhóm công việc như sách, cách nói chuẩn của đề và của sơ đồ
  "Công nghệ 12 – Công nghệ điện – điện tử", "máy phát điện xoay chiều ba pha", "dòng điện xoay chiều một pha", "sản xuất, chế tạo thiết bị điện",
  "bảo dưỡng và sửa chữa điện", "tủ điện phân phối khu vực", "tủ điện phân phối tổng", "tủ điện phân phối nhánh", "tủ điện động lực", "tủ điện chiếu sáng",
  "A, B, C là ba dây pha, O là dây trung tính", "dây pha và dây trung tính", "làm tròn kết quả đến hàng phần mười"]);
const CUM_CHUNG = new Set(["truyền dữ liệu", "một máy tính",
  "kĩ thuật viên", "lắp đặt điện", "trên dây chuyền", "thiết bị điện", "phân phối điện", "điện phân phối", "điện năng từ", "trạm biến áp", "380 220 v",
  "dây trung tính", "tải ba pha", "ba dây pha", "điện áp định", "áp định mức", "lưới truyền tải", "khu dân cư", "điện mặt trời", "pin tích năng",
  "tủ điện động", "điện động lực", "tủ động lực", "tủ chiếu sáng", "tủ khu vực", "các thiết bị"]);
const DA_XEM = [];
// câu cuối kì I hỏi đường dây đồng vào nhà được thay bằng cáp quang thì phải thay thiết bị nào; hai câu này nói về loại modem, về tấm ảnh gửi qua modem
const DA_XEM_CHU_DE = ["th1#10 → ck1-th1#6: modem", "th2#10 → ck1-th1#6: modem"];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const TU_CHUNG_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length);
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(String(s).normalize("NFC")) + " ";
  TU_CHUNG_.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
{
  const CUM_DE = ["mỗi ý sau đúng hay sai", "(làm tròn kết quả đến hàng phần mười.)", "(a, b, c là ba dây pha, o là dây trung tính)"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM_DE.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const gan_ = [], trung = [];
  MON.forEach((m) => {
    const ca = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), df = {};
    ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
    const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
    const khac = BANKS.filter((b) => b.file === m.file && ngoai(b)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, at: b.id + "#" + (b.questions.indexOf(q) + 1) })));
    m.kho.forEach((q) => { const c = capAm(q); khac.forEach(({ q: p, at }) => { const d = capAm(p), chung = [...c].filter((x) => d.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size)) gan_.push(`${ten.get(q)} ~ ${at}: ${chung.join(", ")}`); }); });
    m.kho.forEach((q) => m.ck1.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung.push(at + "đề bài trùng");
      const c6 = chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " "));
      if (c6.length) trung.push(at + "chuỗi 6 từ của đề bài: " + c6.join(" | "));
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && String(q.ans) === String(p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    }));
  });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho khác cùng file");
  assert.deepEqual(trung, [], "câu trùng câu cùng chủ đề của kho cuối kì I");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút câu ở mọi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có
   câu tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề” rút chung câu cùng chủ
   đề của kho này và kho cuối kì I, nên xét thêm mọi cặp câu cùng chủ đề của hai kho (trừ tự luận). Đáp án là số (trả lời ngắn, lựa chọn
   đúng dạng “17,3 A”; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”, “đạt”;
   không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ (lựa chọn đúng của câu nhiều lựa chọn) tách thành
   các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi chung của môn CUM_CHUNG khi đáp án dài hơn, bỏ chuỗi có ở
   từ hai lựa chọn sai của chính câu đó, như tests/soat-nhap.js); chuỗi có trong đề bài, lựa chọn, lời giải, chữ trong hình của câu kia thì
   in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. Cặp nối: cả hai vế có ở câu kia thì lộ. Ô của câu sắp xếp: hai ô
   liền nhau theo đúng thứ tự có ở câu sắp xếp kia thì in ra để xem tay. */
const DON_VI = "(?:kWh|Wh|kW|W|kV|V|A|Ω|Hz|đồng|giờ|phút|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?(" + DON_VI + "))?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const NOTES = MON.flatMap((m) => [...new Set(m.DE.map((id) => bank(id).note))].map((s, i) => { const o = { q: m.ki + "-note" + (i + 1), x: s, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; }));
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  const chuP = (p) => (p.type === "note" ? [p.x] : chu(p).concat(chuHinh(p)));
  qs.forEach((q) => {
    let soDa = [], C = [], capN = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); } }
    else if (q.type === "order") C = q.o.slice(1).map((o, i) => [q.o[i], o]);
    else if (q.type === "match") capN = q.l.map((l, k) => [l, q.r[k]]);
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, cp = chuP(p), T = " " + cp.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => cp.flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      capN.filter(([a, b]) => [a, b].every((v) => T.includes(" " + tuCua(v).join(" ") + " "))).forEach(([a, b]) => lo.push(at + a + " – " + b));
      if (q.type === "order") { if (p.type === "order") C.forEach(([a, b]) => { const i = p.o.indexOf(a); if (i >= 0 && p.o[i + 1] === b) chuLo.push(at + a + " → " + b); }); return; }
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = (q) => m.kho.includes(q), on = m.kho.concat(m.ck1.filter((q) => m.CHU_DE.includes(q.topic))).filter((q) => q.type !== "essay");
  const r2 = doLo(on, Object.assign({}, m.ck1M, m.M), (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I (xem tay):\n" + chuLoCD.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(chuLoCD, DA_XEM_CHU_DE, "đáp án bằng chữ có ở câu cùng chủ đề của kho cuối kì I đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));

/* ---------- tự thử: bộ đọc hình, bộ dò lộ với hình, câu cố ý viết sai ---------- */
{
  const hong = (f, msg) => assert.throws(f, Error, "tự thử không bắt được: " + msg);
  // sơ đồ ba pha: bỏ một chấm nối thì đèn không còn nối vào dây; dời tên Đ1
  const bp = CN.kho.find((q) => q.svg && q.svg.includes(">Đ4<")).svg;
  hong(() => docBaPha(bp.replace(/<circle [^>]*r="3\.5" fill="ink"\/>/, "")), "sơ đồ ba pha thiếu chấm nối");
  hong(() => docBaPha(bp.replace(/(<text x=")([\d.]+)(" y="[\d.]+" text-anchor="middle" font-size="14">Đ1<)/, (s, a, x, b) => a + (+x + 9) + b)), "tên Đ1 lệch khỏi bóng đèn");
  assert.equal(cachNoi({ day: ["A", "B", "C"], tai: [["A", "B"], ["B", "C"], ["C", "A"]] }), "tam giác", "tự thử: nối tam giác");
  assert.equal(cachNoi({ day: ["A", "B", "C", "O"], tai: [["A", "O"], ["A", "O"], ["C", "O"]] }), "khác", "tự thử: hai tải cùng một pha");
  // sơ đồ khối: bỏ một dây, thêm dây thừa, chữ dài quá khối, dời một khối lệch khỏi dây
  const cay = CN.kho.find((q) => q.svg && q.svg.includes(">Khu C<")).svg;
  hong(() => docCay(cay.replace(/<line [^>]*\/>/, "")), "sơ đồ khối thiếu dây");
  hong(() => docCay(cay.replace("</svg>", '<line x1="10" y1="200" x2="10" y2="208" stroke="ink" stroke-width="2"/></svg>')), "sơ đồ khối có dây thừa");
  hong(() => docCay(cay.replace(">Khu C<", ">Khu C và khu D<")), "chữ dài quá khối");
  hong(() => docCay(cay.replace(/(<rect x=")([\d.]+)("[^>]*\/><text x="[\d.]+" y="[\d.]+" text-anchor="middle" font-size="13">Khu B<)/, (s, a, x, b) => a + (+x - 40) + b)), "khối lệch khỏi dây, chồng khối bên cạnh");
  assert.deepEqual([tram("22/0,4 kV"), tram("Khu dân cư")], [{ vao: 22, ra: 0.4 }, null], "tự thử: đọc trạm biến áp");
  // dò lộ: số ở vị trí kết quả của câu kia; số đứng trước phép tính không tính; cụm của đáp án bằng chữ
  const a = { topic: "A", type: "num", q: "Tính dòng điện dây.", ans: 16.5, unit: "A", lv: 3, x: "" }, b = { topic: "B", type: "mc", q: "Ta có Id = √3 × Ip ≈ 16,5 A. Chọn ý đúng.", o: ["m", "n", "p", "r"], lv: 1, x: "" };
  const c = { topic: "B", type: "mc", q: "Với 16,5 × 2 = 33 thì sao?", o: ["m", "n", "p", "r"], lv: 2, x: "" };
  const d = { topic: "B", type: "mc", q: "Ai làm việc này?", o: ["Thợ bảo trì điện ở một trường học", "x", "y", "z"], lv: 1, x: "" }, e = { topic: "A", type: "mc", q: "Một thợ bảo trì điện cần gì?", o: ["m", "n", "p", "r"], lv: 2, x: "" };
  assert.equal(doLo([a, b], { A: [0, 0, 1], B: [1, 0, 0] }, (q) => q.topic).lo.length, 1, "tự thử: bộ dò lộ số");
  assert.equal(doLo([a, c], { A: [0, 0, 1], B: [0, 1, 0] }, (q) => q.topic).lo.length, 0, "tự thử: số đứng trước phép tính không tính");
  assert.ok(doLo([d, e], { A: [0, 1, 0], B: [1, 0, 0] }, (q) => q.topic).chuLo.length > 0, "tự thử: bộ dò lộ chữ");
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (TU_CHUNG) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5 từ có chữ. Lời dặn cũng so. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const tatCa = MON.flatMap((m) => m.kho);
const chuSo = (q) => (q.type === "note" ? [q.x] : chu(q).concat(chuHinh(q)));
if (SACH.length) {
  MON.forEach((m) => m.sachCo.forEach((sach) => assert.ok(SACH.some((f) => f.includes(path.join("lop-12", sach))), "OnUp-Book có " + sach)));
  const sach = new Set(), them = (t, k) => { const w = t.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) sach.add(k + ":" + w.slice(i, i + k).join(" ")); };
  SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); them(t, 8); if (process.env.DO_SACH) them(t, 6); });
  const bao = (k) => tatCa.concat(NOTES).flatMap((q) => chuSo(q).flatMap((s) => chuoi(s, k).filter((c) => sach.has(k + ":" + c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const trung = [...new Set(bao(8))];
  assert.deepEqual(trung, [], "chuỗi 8 từ trùng chữ của sách:\n" + trung.join("\n"));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho khác cùng file và câu riêng của các
   đề ngẫu nhiên; với kho cuối kì I cùng môn: đề bài không có chuỗi 6 từ nào trùng (Rút ra N9-gk1-toan) ---------- */
{
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(chuHinh(q), q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chuSo(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  const trung = [...new Set(bao(8))];
  assert.deepEqual(trung, [], "chuỗi 8 từ trùng câu của kho khác:\n" + trung.join("\n"));
  const gan6 = MON.flatMap((m) => { const ck1 = m.ck1.map((q) => " " + khongDau(q.q) + " "); return m.kho.flatMap((q) => chuoi(q.q, 6).filter((c) => ck1.some((s) => s.includes(" " + c + " "))).map((c) => ten.get(q) + ": " + c)); });
  assert.deepEqual([...new Set(gan6)], [], "đề bài có chuỗi 6 từ trùng câu của kho cuối kì I");
}
MON.forEach((m) => console.log(`${m.ten} 12 giữa kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "match").length} câu nối, ${m.kho.filter((q) => q.type === "order").length} câu sắp xếp, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} câu có hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.\n` +
  `  Câu chấm tự động mỗi chủ đề (mọi kho của môn): ${m.soCau.map(([t, k]) => t + " " + k).join("; ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại.");
console.log("MATH OK");
