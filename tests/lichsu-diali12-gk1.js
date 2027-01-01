// Kiểm tra ngân hàng Lịch sử 12 và Địa lí 12 giữa kì I của Phiên N12-gk1-lichsu-diali (data/banks/12-lichsu.js, data/banks/12-diali.js:
// mỗi môn hai đề cố định và đề ngẫu nhiên lấy câu của hai đề đó, không có câu riêng), theo mẫu tests/lichsu-diali12-ck1.js (biểu đồ, gộp
// tên riêng khi so chữ với sách), tests/lsdl-gdcd8-ck1.js (trục thời gian, biểu đồ nhiệt độ và lượng mưa) và tests/sinhhoc-ktpl12-gk1.js
// (lời dặn của đề giữa kì I, so với kho cuối kì I cùng môn). Số đề, số câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu tự luận nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng đề ghi ở id); số liệu đọc từ
// chữ của đề hay từ hình, đáp án tính bằng code (so với ans, o[0], hoặc các ý tính được của câu đúng/sai 4 ý; câu tự luận so với thang
// chấm và bài gợi ý).
// Lịch sử (Bài 1–5): trục thời gian đọc lại bằng code (vạch đặt theo tỉ lệ năm, năm ở trên, nhãn ở dưới; chữ không đè nhau, không ra
// ngoài khung), mốc đúng năm theo sách (Ngày Liên hợp quốc, các giai đoạn phát triển của ASEAN, năm các nước gia nhập), năm, ngày tháng
// của câu nhiều lựa chọn và câu đúng/sai theo bảng ghi trong script (sách in năm 2026), ngày tháng viết như sách (“22 – 11 – 2015”).
// Địa lí (Bài 1–9; Bài 4, 6 là bài thực hành): mật độ dân số, tỉ lệ dân thành thị, tỉ lệ gia tăng dân số tự nhiên, biên độ nhiệt năm,
// tổng lượng mưa; biểu đồ đọc lại bằng code (nhiệt độ và lượng mưa, cột, đường, miền: trục số, số ghi trên hình khớp vị trí, chú giải,
// năm, tháng); nhận xét của câu đọc biểu đồ, bảng số liệu xét lại bằng số đọc được; tên tỉnh, thành phố theo 34 đơn vị hành chính cấp
// tỉnh, 6 vùng kinh tế – xã hội (sách in năm 2026).
// Rồi: chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân, dấu thanh kiểu sách “hoá”, “thuỷ”; không “huyện”, “63 tỉnh”), lời
// dặn của đề (sách, phạm vi, số câu mỗi phần tính từ ma trận, câu nhắc trường kiểm tra hẹp hơn hay rộng hơn, không có câu về đề chung của
// Sở: Thông tư 89/2026 chỉ áp dụng cuối kì), môn và lịch thi, mức độ và ma trận 10 – 8 – 7 (chủ đề theo tên bài và thứ tự của sách, đối
// chiếu mục lục trong README của cuốn ở OnUp-Book, đúng chữ chủ đề của kho cuối kì I cùng môn; hai đề cố định chia đúng ma trận), dạng câu
// theo khung Công văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, Địa lí ít nhất 4 câu trả lời ngắn đáp án là số, 1–2
// câu tự luận ở ô Vận dụng rút 1 câu), đáp án đúng không dài hơn hẳn lựa chọn sai và là lựa chọn dài nhất hay ngắn nhất ở không quá một
// phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp
// án đúng không có, rút thử nhiều lần (đúng ma trận; đã làm hết một đề cố định thì không rút lại câu của đề đó), mỗi chủ đề có từ 10 câu
// chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút 10 câu), đề bài không trùng. So với các kho khác cùng file (cuối kì I, giữa kì
// II, cuối năm, thi thử tốt nghiệp): đề bài không gần trùng (cặp hai âm tiết chung); với câu cùng chủ đề (kho cuối kì I, thi thử tốt
// nghiệp dùng chung chữ chủ đề): không trùng đề bài, chuỗi 6 từ của đề bài, đáp án. Dò lộ đáp án giữa mọi cặp câu rút được cùng lúc và
// với lời dặn (đã xem ghi ở DA_XEM), giữa câu cùng chủ đề của kho này và các kho khác cùng file (đề “Ôn chủ đề” rút chung; đã xem ghi ở
// DA_XEM_CHU_DE), bộ dò lộ, bộ đọc hình tự thử với câu, hình cố ý viết sai. Có sách ở ../OnUp-Book thì so mọi trường chữ, cả lời dặn, với
// chữ OCR của mọi cuốn sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ thành một từ (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi
// 6 từ) và với câu của mọi kho khác, cả kho khác cùng file và câu riêng của các đề ngẫu nhiên (không chuỗi 8 từ nào trùng; DO_KHO=1 in
// chuỗi 6 từ).
// Chạy: node tests/lichsu-diali12-gk1.js → in MATH OK.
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

/* ---------- hai kho: số đề, số câu lấy từ danh mục ----------
   DAU: phần đầu của lời dặn (môn, phạm vi bài); PHAN: các phần của phạm vi (chia hết số câu của ma trận); SAU: các câu của
   lời dặn sau phần phạm vi (trường kiểm tra hẹp hơn hay rộng hơn, số liệu giả định); CUOI: câu cuối của lời dặn; PHAM_VI: chữ
   của môn trong phạm vi kì thi gk1-l12; BAI: chủ đề theo tên bài của sách (số bài để chia phần, đối chiếu mục lục; bài thực hành không ra
   chủ đề riêng); RUT_GON: tên bài rút gọn cho vừa mã đề "Ôn chủ đề" (tối đa 80 kí tự) → tên trong mục lục. */
const BAI_LS = [["Liên hợp quốc", 1], ["Trật tự thế giới trong Chiến tranh lạnh", 2], ["Trật tự thế giới sau Chiến tranh lạnh", 3],
  ["Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á", 4], ["Cộng đồng ASEAN: Từ ý tưởng đến hiện thực", 5]];
const BAI_DL = [["Vị trí địa lí và phạm vi lãnh thổ", 1], ["Thiên nhiên nhiệt đới ẩm gió mùa", 2], ["Sự phân hoá đa dạng của thiên nhiên", 3],
  ["Sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường", 5], ["Dân số Việt Nam", 7], ["Lao động và việc làm", 8], ["Đô thị hoá", 9]];
const MON = [
  { ma: "lichsu", ten: "Lịch sử", sach: "lich-su-12", ki: "ls", DAU: "Lịch sử 12, Bài 1–5: ",
    PHAN: [["Chủ đề 1 Thế giới trong và sau Chiến tranh lạnh (Bài 1–3)", 1, 3], ["Chủ đề 2 ASEAN: những chặng đường lịch sử (Bài 4–5)", 4, 5]],
    SAU: ["Trường chỉ kiểm tra đến Bài 3 hoặc Bài 4 thì bỏ qua các câu của bài chưa học; trường kiểm tra cả Bài 6 (Cách mạng tháng Tám năm 1945) thì ôn thêm đề cuối kì I."],
    CUOI: "thì ôn thêm đề cuối kì I.", PHAM_VI: "Lịch sử: Bài 1–5 (trường kiểm tra cả Bài 6 thì xem đề cương của trường).",
    BAI: BAI_LS, RUT_GON: { "Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á": "Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)" } },
  { ma: "diali", ten: "Địa lí", sach: "dia-li-12", ki: "dl", DAU: "Địa lí 12 (bản chỉnh sửa năm 2026), Bài 1–9 (trừ bài thực hành): ",
    PHAN: [["Phần 1 Địa lí tự nhiên (Bài 1–6)", 1, 6], ["Phần 2 Địa lí dân cư (Bài 7–9)", 7, 9]],
    SAU: ["Trường chỉ kiểm tra đến Bài 5 hoặc Bài 8 thì bỏ qua các câu của bài chưa học; trường kiểm tra cả Bài 10–11 thì ôn thêm đề cuối kì I.", "Số liệu trong biểu đồ, bảng là số giả định; một số câu cần máy tính cầm tay."],
    CUOI: "một số câu cần máy tính cầm tay.", PHAM_VI: "Địa lí: Bài 1–9.",
    BAI: BAI_DL, RUT_GON: { "Sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường": "Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường" } }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "12-gk1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "12-gk1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file;
  assert.equal(m.file, "12-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.ok(pool.subject === m.ten && pool.grade === 12 && pool.minutes === 45 && pool.title === m.ten + " 12 · Giữa kì I · Đề ngẫu nhiên", pool.id + ": môn, khối, số phút, tên");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "12-gk1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.equal(m.kho.filter((q) => q.src === pool.id).length, 0, m.ma + ": đề ngẫu nhiên không có câu riêng");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 12 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 12 · Giữa kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)), m.ma + ": kho = câu của hai đề cố định");
  // câu của các kho khác cùng file (đề cố định và câu riêng của đề ngẫu nhiên): để so đề bài, đáp án, dò lộ; tên “ck1-de1#3”, “tn-de2#9”
  m.khac = BANKS.filter((b) => b.file === m.file && b !== pool && !m.DE.includes(b.id)).flatMap((b) => {
    const qs = b.pool ? b.questions.filter((q) => q.src === b.id) : b.questions;
    qs.forEach((q, i) => ten.set(q, b.id.replace(m.ma + "12-", "") + "#" + (b.pool ? "r" : "") + (i + 1))); return qs;
  });
  // kho cuối kì I cùng môn: cùng chữ chủ đề (đề “Ôn chủ đề” rút chung câu của các kho)
  const p = BANKS.find((b) => b.pool && b.id === m.ma + "12-ck1-ngau-nhien");
  assert.ok(p && p.file === m.file, m.ma + ": có kho cuối kì I cùng file");
  m.ck1M = p.pool.matrix;
  m.CHU_DE = m.BAI.map((b) => b[0]);
  m.cungChuDe = m.khac.filter((q) => m.CHU_DE.includes(q.topic));
});
const [LS, DL] = MON;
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
    assert.equal(m.PHAN[m.PHAN.length - 1][2], +/Bài \d+–(\d+)/.exec(m.PHAM_VI)[1], m.ma + ": phần cuối của phạm vi (PHAN) đến đúng bài cuối của phạm vi");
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
const lam = (x, d) => Math.round(x * 10 ** d + 1e-9) / 10 ** d; // làm tròn d chữ số thập phân
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const y = (o, re) => { const m = re.exec(o); assert.ok(m, "không đọc được ý “" + o + "”"); return m; };

/* ---------- hình ----------
   Trục thời gian, biểu đồ tự vẽ (số liệu tự đặt), đọc lại bằng code: toạ độ làm tròn 0,1 đơn vị vẽ, nên số ghi trên hình khớp vị trí khi
   lệch không quá nửa đơn vị làm tròn. Cột: số ở đỉnh cột; đường: chấm tròn và số ở mỗi năm; miền: bề dày của miền ở mỗi năm; nhiệt độ và
   lượng mưa: cột lượng mưa theo trục trái, chấm nhiệt độ theo trục phải, 12 tháng. Chữ cỡ 15 (từ 13), chú giải là ô màu hoặc đoạn thẳng
   ngắn có chữ bên phải. */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ngang = (l) => num(l, "y1") === num(l, "y2");
const daDoc = new Set(), LOAI_HINH = new Map(); // hình đã đọc lại bằng code, loại hình của mỗi hình
// bề rộng ước của một dòng chữ cỡ f (chữ thường ~0,55f, chữ hoa, số ~0,62f): để kiểm tra chữ không đè nhau, không ra ngoài khung
const rongChu = (t, f) => [...String(t)].reduce((s, c) => s + (/[A-ZĐ0-9ÂÊÔƠƯ(]/.test(c) ? 0.62 : /[ \-–.,:]/.test(c) ? 0.3 : 0.55) * f, 0);
const khung = (svg) => { const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg); assert.ok(m, "hình có viewBox"); return { w: +m[1], h: +m[2] }; };
// chữ trong hình từ cỡ 13 (chữ ≥ 13px ở 360px), nằm trong khung, hai dòng chữ không đè nhau (như tests/lsdl-gdcd8-ck1.js)
const chuTrongHinh = (svg, tenHinh) => {
  const K = khung(svg), hop = texts(svg).map((t) => {
    const f = +(t["font-size"] || 15), w = rongChu(t.t, f), x = +t.x, a = t["text-anchor"];
    assert.ok(f >= 13, `${tenHinh}: chữ “${t.t}” cỡ ${f}, dưới 13`);
    const x0 = a === "middle" ? x - w / 2 : a === "end" ? x - w : x;
    return { t: t.t, x0, x1: x0 + w, y0: +t.y - 0.8 * f, y1: +t.y + 0.2 * f };
  });
  hop.forEach((b) => assert.ok(b.x0 >= -0.5 && b.x1 <= K.w + 0.5 && b.y0 >= -0.5 && b.y1 <= K.h + 0.5, `${tenHinh}: chữ “${b.t}” ra ngoài khung hình`));
  hop.forEach((b, i) => hop.slice(i + 1).forEach((c) => assert.ok(b.x1 <= c.x0 || c.x1 <= b.x0 || b.y1 <= c.y0 || c.y1 <= b.y0, `${tenHinh}: chữ “${b.t}” đè lên “${c.t}”`)));
};

/* Trục thời gian (như tests/lsdl-gdcd8-ck1.js): một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang,
   năm ghi ngay trên vạch, nhãn ghi ngay dưới vạch (cùng x với vạch); khoảng cách giữa các vạch tỉ lệ với số năm. Trả về [{ nam, nhan }]
   theo thứ tự năm. */
const docTruc = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "trục thời gian"); chuTrongHinh(svg, "trục thời gian");
  const ln = tags(svg, "line"), duong = ln.filter(ngang);
  assert.equal(duong.length, 1, "trục thời gian: một đường ngang");
  const yy = num(duong[0], "y1"), xMax = Math.max(num(duong[0], "x1"), num(duong[0], "x2")), tx = texts(svg);
  const tg = tags(svg, "polygon"); assert.equal(tg.length, 1, "trục thời gian: một mũi tên");
  const dinh = pts(tg[0].points).reduce((a, p) => (p[0] > a[0] ? p : a));
  assert.ok(close(dinh[1], yy) && dinh[0] > xMax, "trục thời gian: mũi tên ở đầu phải, chỉ sang phải");
  const vach = ln.filter((l) => !ngang(l));
  assert.ok(vach.length >= 3 && vach.every((l) => num(l, "x1") === num(l, "x2") && Math.min(num(l, "y1"), num(l, "y2")) < yy && Math.max(num(l, "y1"), num(l, "y2")) > yy), "trục thời gian: ít nhất 3 vạch đứng cắt đường ngang");
  const moc = vach.map((l) => {
    const x = num(l, "x1"), tren = tx.filter((t) => close(+t.x, x) && +t.y < yy), duoi = tx.filter((t) => close(+t.x, x) && +t.y > yy);
    assert.ok(tren.length === 1 && /^\d{3,4}$/.test(tren[0].t) && duoi.length === 1, "trục thời gian: mỗi vạch một năm ở trên, một nhãn ở dưới");
    return { x, nam: +tren[0].t, nhan: duoi[0].t };
  }).sort((a, b) => a.nam - b.nam);
  assert.equal(tx.length, 2 * moc.length, "trục thời gian: không có chữ nào khác ngoài năm và nhãn của các mốc");
  const k = (moc[1].x - moc[0].x) / (moc[1].nam - moc[0].nam);
  assert.ok(k > 0, "trục thời gian: năm tăng từ trái sang phải");
  moc.forEach((m) => assert.ok(Math.abs(m.x - (moc[0].x + k * (m.nam - moc[0].nam))) < 0.15, `trục thời gian: vạch năm ${m.nam} không đặt đúng tỉ lệ`));
  return moc.map(({ nam, nhan }) => ({ nam, nhan }));
};

// trục số: số đặt ngay cạnh vạch (chân chữ thấp hơn vạch 5), cách đều theo giá trị; trả về hàm đổi y ra giá trị và số đơn vị mỗi đơn vị vẽ
const trucSo = (nhan, vach, tenTruc) => {
  assert.ok(nhan.length >= 3, tenTruc + ": cần ít nhất 3 số trên trục");
  nhan.forEach((n) => assert.ok(vach.some((v) => Math.abs(v - (n.y - 5)) < 0.051), `${tenTruc}: số ${n.v} phải đặt ngay cạnh một vạch`));
  const s = [...nhan].sort((a, b) => a.v - b.v), k = (s[0].y - s[s.length - 1].y) / (s[s.length - 1].v - s[0].v);
  assert.ok(k > 0, tenTruc + ": số lớn ở trên");
  s.forEach((n) => assert.ok(Math.abs(n.y - (s[0].y - k * (n.v - s[0].v))) < 0.051, `${tenTruc}: số ${n.v} không đặt đúng vạch`));
  const f = (yy) => s[0].v + (s[0].y - 5 - yy) / k; f.moi = 1 / k; return f;
};
// giá trị đọc từ toạ độ khớp số ghi (toạ độ làm tròn 0,1 đơn vị vẽ)
const khop = (f, yy, v, tenSo) => assert.ok(Math.abs(f(yy) - v) <= 0.051 * f.moi + 1e-9, `${tenSo}: số ghi ${v} không khớp vị trí (đọc được ${f(yy).toFixed(2)})`);
const chuGiaiCua = (svg, o) => o.map((r) => {
  const t = texts(svg).filter((x) => close(+x.y, num(r, "y") + 13) && +x.x > num(r, "x") + num(r, "width") && +x.x < num(r, "x") + num(r, "width") + 12);
  assert.equal(t.length, 1, "ô chú giải nào cũng có chữ"); return { fill: r.fill, ten: t[0].t };
});
const luoi = (svg) => { const lu = tags(svg, "line").filter((l) => l.stroke === "line"); assert.ok(lu.length >= 4 && lu.every(ngang), "đường lưới nằm ngang"); return lu; };
const namDuoi = (svg, day) => texts(svg).filter((t) => +t.y > day && /^\d{4}$/.test(t.t));

/* Biểu đồ cột (một hay hai dãy) */
const docCot = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "cột"); chuTrongHinh(svg, "biểu đồ cột");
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

/* Biểu đồ đường: { dãy: [{ nam, v }] } */
// biểu đồ đường, biểu đồ miền: khoảng cách giữa các năm trên trục đúng tỉ lệ (2020–2024 là 4 năm thì hẹp hơn 2015–2020)
const dungTiLeNam = (m, at) => { const a = m.slice().sort((p, q) => p.nam - q.nam), d = a[0], c = a[a.length - 1];
  a.forEach((o) => assert.ok(Math.abs(o.x - (d.x + ((c.x - d.x) * (o.nam - d.nam)) / (c.nam - d.nam))) < 0.1, at + ": năm " + o.nam + " không đặt đúng tỉ lệ")); };
const docDuong = (svg, donVi) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "đường"); chuTrongHinh(svg, "biểu đồ đường");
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
      assert.ok(nh.length >= 1 && nh.every((t) => t.t === nh[0].t), "mỗi chấm một số ngay trên hoặc dưới (điểm trùng của hai đường ghi chung một số)");
      if (nh.length > 1) assert.ok(ci.filter((c) => Math.abs(+c.cx - x) < 0.051 && Math.abs(+c.cy - yy) < 0.051).length === nh.length, "chỉ điểm trùng mới có hai số");
      const v = val(nh[0].t); khop(gt, yy, v, "điểm của đường " + tn[0].t);
      const n = nd.filter((t) => Math.abs(+t.x - x) < 0.051); assert.equal(n.length, 1, "điểm nào cũng có năm ở dưới");
      return { nam: +n[0].t, v };
    });
  });
  assert.ok(Object.keys(out).length >= 1, "có ít nhất một đường");
  dungTiLeNam(nd.map((t) => ({ x: +t.x, nam: +t.t })), "biểu đồ đường");
  return out;
};

/* Biểu đồ miền (cơ cấu %): { dãy: { năm: % } } */
const docMien = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "miền"); chuTrongHinh(svg, "biểu đồ miền");
  const tx = texts(svg), pg = tags(svg, "polygon"), chuGiai = chuGiaiCua(svg, tags(svg, "rect"));
  assert.ok(tx.some((t) => t.t === "%" && !t["text-anchor"]), "trục ghi đơn vị %");
  const x0 = Math.min(...pg.flatMap((p) => pts(p.points).map((q) => q[0]))), nhanTruc = tx.filter((t) => t["text-anchor"] === "end" && +t.x < x0 && /^\d+$/.test(t.t)).map((t) => ({ v: +t.t, y: +t.y }));
  assert.deepEqual(nhanTruc.map((n) => n.v).sort((a, b) => a - b), [0, 20, 40, 60, 80, 100], "trục 0–100%");
  const y0 = nhanTruc.find((n) => n.v === 0).y - 5, y100 = nhanTruc.find((n) => n.v === 100).y - 5, phanTram = (a, b) => ((a - b) / (y0 - y100)) * 100;
  nhanTruc.forEach((n) => assert.ok(Math.abs(n.y - 5 - (y0 - ((y0 - y100) * n.v) / 100)) < 0.051, "số trên trục cách đều"));
  const mien = pg.map((p) => {
    const q = pts(p.points), k = q.length / 2; assert.ok(Number.isInteger(k) && k >= 3, "miền có cạnh trên, cạnh dưới qua các năm");
    const tren = q.slice(0, k), duoi = q.slice(k).reverse();
    assert.ok(tren.every((t, i) => close(t[0], duoi[i][0]) && t[1] <= duoi[i][1] && (!i || t[0] > tren[i - 1][0])), "miền đi từ trái sang phải, cạnh trên ở trên");
    const c = chuGiai.find((g) => g.fill === p.fill); assert.ok(c, "màu miền có trong chú giải");
    return { ten: c.ten, tren, duoi };
  }).sort((a, b) => b.duoi[0][1] - a.duoi[0][1]);
  assert.ok(mien[0].duoi.every((d) => Math.abs(d[1] - y0) < 0.051) && mien[mien.length - 1].tren.every((t) => Math.abs(t[1] - y100) < 0.051), "các miền phủ từ 0 đến 100%");
  mien.forEach((m, j) => j && assert.ok(m.duoi.every((d, i) => close(d[1], mien[j - 1].tren[i][1])), "miền xếp chồng liền nhau"));
  const xs = mien[0].tren.map((t) => t[0]), nam = xs.map((x) => { const n = tx.filter((t) => /^\d{4}$/.test(t.t) && +t.y > y0 && Math.abs(+t.x - x) < 0.051); assert.equal(n.length, 1, "năm ở dưới mỗi mốc"); return n[0].t; });
  dungTiLeNam(xs.map((x, i) => ({ x, nam: +nam[i] })), "biểu đồ miền");
  const out = {};
  mien.forEach((m) => {
    out[m.ten] = {};
    xs.forEach((x, i) => {
      const lo = m.duoi[i][1], hi = m.tren[i][1];
      const nh = tx.filter((t) => t["text-anchor"] === "middle" && Math.abs(+t.x - x) <= 18.05 && +t.y - 5 > hi && +t.y - 5 < lo && /^\d+(,\d+)?$/.test(t.t));
      assert.equal(nh.length, 1, `miền ${m.ten}, năm ${nam[i]}: một số ở giữa miền`);
      const v = val(nh[0].t); assert.ok(Math.abs(phanTram(lo, hi) - v) <= 0.1, `miền ${m.ten}, năm ${nam[i]}: bề dày ${phanTram(lo, hi).toFixed(2)}% khớp số ${v}`);
      out[m.ten][nam[i]] = v;
    });
  });
  nam.forEach((n) => assert.ok(Math.abs(sum(Object.values(out).map((o) => o[n])) - 100) < 1e-9, "năm " + n + ": các miền cộng lại 100%"));
  return out;
};

/* Biểu đồ nhiệt độ và lượng mưa (như tests/lsdl-gdcd8-ck1.js): đường lưới ngang (nét line) chung cho hai trục, số của trục lượng mưa
   (bên trái, mm) và trục nhiệt độ (bên phải, °C) đặt ngay cạnh đầu một đường lưới; cột lượng mưa tô acc-soft đứng trên đường đáy, chấm
   nhiệt độ tô bad nối bằng một đường gấp khúc; chữ số tháng 1–12 dưới đáy, cột và chấm đứng thẳng trên chữ số tháng. Số liệu ghi bằng
   bảng trong đề bài (tháng: nhiệt độ, lượng mưa) nên hình phải khớp bảng (lệch không quá 0,15 °C, 1,5 mm). Trả về { mua, nhiet } (12 tháng).
   Để đọc được bằng mắt: tháng nóng nhất, tháng mưa nhiều nhất cao hơn hẳn tháng khác (từ 0,5 °C, 20 mm). */
const docKhiHau = (svg) => {
  daDoc.add(svg); LOAI_HINH.set(svg, "nhiệt độ và lượng mưa"); chuTrongHinh(svg, "biểu đồ nhiệt độ và lượng mưa");
  const lu = tags(svg, "line").filter((l) => l.stroke === "line");
  assert.ok(lu.length >= 5 && lu.every((l) => num(l, "y1") === num(l, "y2")), "đường lưới nằm ngang");
  const x0 = Math.min(...lu.map((l) => num(l, "x1"))), x1 = Math.max(...lu.map((l) => num(l, "x2"))), ys = lu.map((l) => num(l, "y1")).sort((a, b) => a - b);
  const day = ys[ys.length - 1], dinh = ys[0], tx = texts(svg);
  const truc = (ben) => tx.filter((t) => /^\d+$/.test(t.t) && (ben === "trái" ? t["text-anchor"] === "end" && +t.x < x0 : t["text-anchor"] === "start" && +t.x > x1)).map((t) => {
    const g = ys.find((v) => close(v, +t.y - 5));
    assert.ok(g !== undefined, `số ${t.t} ở trục ${ben} phải đặt ngay cạnh một đường lưới`);
    return { v: +t.t, y: g };
  });
  const thang = (lb) => {
    assert.equal(lb.length, ys.length, "đường lưới nào cũng có số ở hai trục");
    lb.sort((a, b) => b.y - a.y);
    assert.ok(lb[0].v === 0 && lb[0].y === day, "số 0 ở đường đáy");
    const k = (lb[0].y - lb[1].y) / (lb[1].v - lb[0].v);
    lb.forEach((l) => assert.ok(Math.abs(l.y - (day - k * l.v)) < 0.051, `số ${l.v} không đặt đúng vạch`));
    return (yy) => (day - yy) / k;
  };
  const muaTheoY = thang(truc("trái")), nhietTheoY = thang(truc("phải"));
  const thangX = tx.filter((t) => /^\d+$/.test(t.t) && t["text-anchor"] === "middle" && +t.y > day).map((t) => ({ m: +t.t, x: +t.x }));
  assert.deepEqual(thangX.map((t) => t.m), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "chữ số tháng 1–12 dưới đáy");
  const thangCua = (x) => { const g = thangX.filter((t) => Math.abs(t.x - x) < 1); assert.equal(g.length, 1, "cột, chấm phải đứng thẳng trên chữ số tháng"); return g[0].m; };
  const mua = Array(12).fill(null), nhiet = Array(12).fill(null);
  tags(svg, "rect").filter((r) => r.fill === "acc-soft" && close(num(r, "y") + num(r, "height"), day)).forEach((r) => {
    const m = thangCua(num(r, "x") + num(r, "width") / 2);
    assert.equal(mua[m - 1], null, "mỗi tháng một cột"); mua[m - 1] = muaTheoY(num(r, "y"));
  });
  const cham = tags(svg, "circle").filter((c) => c.fill === "bad" && num(c, "cy") >= dinh && num(c, "cy") <= day);
  cham.forEach((c) => { const m = thangCua(num(c, "cx")); assert.equal(nhiet[m - 1], null, "mỗi tháng một chấm"); nhiet[m - 1] = nhietTheoY(num(c, "cy")); });
  assert.ok(mua.every((v) => v !== null) && nhiet.every((v) => v !== null), "đủ 12 cột và 12 chấm");
  const duong = tags(svg, "polyline").filter((p) => p.stroke === "bad");
  assert.equal(duong.length, 1, "một đường nhiệt độ");
  assert.deepEqual(pts(duong[0].points), cham.map((c) => [num(c, "cx"), num(c, "cy")]), "đường nhiệt độ nối đúng các chấm");
  assert.ok(tx.some((t) => t.t === "Lượng mưa (mm)") && tx.some((t) => t.t === "Nhiệt độ (°C)"), "chú giải ghi đơn vị");
  const hon = (a, i, d) => a.every((v, j) => j === i || a[i] - v >= d - 1e-9);
  assert.ok(hon(nhiet, nhiet.indexOf(Math.max(...nhiet)), 0.5) && hon(mua, mua.indexOf(Math.max(...mua)), 20), "tháng nóng nhất, mưa nhiều nhất cao hơn hẳn các tháng khác");
  return { mua, nhiet };
};
// giá trị đọc từ hình, làm tròn như số liệu tự đặt (nhiệt độ 0,1 °C, lượng mưa 1 mm)
const khiHau = (svg) => { const h = docKhiHau(svg); return { nhiet: h.nhiet.map((v) => lam(v, 1)), mua: h.mua.map((v) => Math.round(v)) }; };
// bảng nhiệt độ 12 tháng ghi trong đề bài: “tháng 1: 17,0; tháng 2: 18,1; …”
const bangNhiet = (s) => {
  const r = [...s.matchAll(/tháng (\d+): (\d+,\d)/g)].map((m) => ({ t: +m[1], v: val(m[2]) }));
  assert.deepEqual(r.map((x) => x.t), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "bảng đủ 12 tháng"); return r.map((x) => x.v);
};
const f1 = (x) => x.toFixed(1).replace(".", ","); // số một chữ số thập phân như đề ghi (29,0)
const viTriLon = (a) => { const m = Math.max(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị lớn nhất chỉ ở một tháng"); return i + 1; };
const viTriNho = (a) => { const m = Math.min(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị nhỏ nhất chỉ ở một tháng"); return i + 1; };
// câu nhiều lựa chọn xét từng lựa chọn bằng luật (biểu thức chữ → hàm tính trên số liệu): lựa chọn nào cũng khớp đúng một luật, đúng một
// lựa chọn đúng; trả về lựa chọn đúng (so với o[0])
const dungMot = (q, LUAT) => {
  const dung = q.o.filter((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "lựa chọn nào cũng có đúng một luật: " + o); return l[0][1](l[0][0]); });
  assert.equal(dung.length, 1, "đúng một lựa chọn đúng: " + JSON.stringify(dung)); return dung[0];
};

/* ---------- năm, ngày tháng theo Lịch sử 12 in năm 2026 (OnUp-Book lop-12/lich-su-12; page-N là trang in N − 2) ----------
   Ngày Liên hợp quốc (Bài 1, tr. 8): ngày 31 – 10 – 1947, Đại hội đồng lấy ngày 24 – 10 hằng năm làm Ngày Liên hợp quốc. Các giai đoạn
   phát triển của ASEAN (Bài 4, tr. 24): 1967 – 1976, 1976 – 1999, 1999 – 2015, 2015 đến nay. Năm các nước gia nhập (Bài 4, tr. 23: từ
   ASEAN 5 đến ASEAN 10). Chiến tranh Nga – Nhật 1904 – 1905, I-an-ta (Bài 2, tr. 14); chiến tranh ở Trung Đông từ năm 1948 (Bài 2, tr. 15);
   Tuyên bố thành lập Cộng đồng ASEAN kí ngày 22 – 11 – 2015, Cộng đồng ASEAN thành lập từ ngày 31 – 12 – 2015 (Bài 5, tr. 27). */
const GIAI_DOAN_ASEAN = [1967, 1976, 1999, 2015];
const GIA_NHAP = { "Bru-nây": 1984, "Việt Nam": 1995, "Lào": 1997, "Mi-an-ma": 1997, "Cam-pu-chia": 1999 };

/* ---------- các câu cần tính ----------
   id: ls1, ls2 (Lịch sử Đề 1, 2), dl1, dl2 (Địa lí Đề 1, 2); has: đoạn chữ có trong đúng một câu của môn. right(q) trả đáp án tính được
   (số, lựa chọn đúng, hoặc mảng 4 ý của câu đúng/sai, null ở ý không tính bằng code); essay(q) kiểm tra câu tự luận (thang chấm, bài gợi
   ý). */
const CHECKS = [
  // ---- Lịch sử ----
  { id: "ls1", has: "Ngày Liên hợp quốc theo quyết định của Đại hội đồng", right: (q) => {
    const moc = docTruc(q.svg), m = moc.find((x) => x.nam === 1947); assert.ok(m, "trục có năm 1947");
    coX(q, "31 – 10 – 1947", "24 – 10 – 1945"); return "Mốc " + m.nhan; } },
  { id: "ls2", has: "bốn năm mở đầu bốn giai đoạn mà ASEAN đã và đang trải qua", right: (q) => {
    const moc = docTruc(q.svg), nam = Object.fromEntries(moc.map((m) => [m.nhan, m.nam]));
    assert.deepEqual(moc.map((m) => m.nam), GIAI_DOAN_ASEAN, "bốn mốc mở đầu bốn giai đoạn theo sách");
    const dai = [0, 1, 2].map((i) => GIAI_DOAN_ASEAN[i + 1] - GIAI_DOAN_ASEAN[i]), cua = (v) => GIAI_DOAN_ASEAN.filter((m) => m <= v).length - 1; // số năm ba giai đoạn đầu; giai đoạn có năm v
    // năm nước vào thêm (GIA_NHAP), AFTA (1992), diễn đàn ARF với nước ngoài khu vực (1994), Cộng đồng ASEAN (2015): Bài 4, tr. 23–24
    const VIEC = { "ASEAN mở rộng từ 5 lên 10 thành viên": Object.values(GIA_NHAP), "ASEAN thoả thuận lập khu vực mậu dịch tự do": [1992] };
    coX(q, dai[1] + " năm");
    return q.o.map((o) => {
      let m = /^Trong ba giai đoạn đầu, giai đoạn (dài|ngắn) nhất là lúc (.+)\.$/.exec(o);
      if (m) { assert.ok(VIEC[m[2]], "việc của giai đoạn: " + m[2]); const k = dai.indexOf(m[1] === "dài" ? Math.max(...dai) : Math.min(...dai)); return VIEC[m[2]].every((v) => cua(v) === k || (k === 1 && v === GIAI_DOAN_ASEAN[2])); }
      // mốc (3) là năm 1999, năm kết nạp thành viên thứ mười: từ đó đến mốc (4) không có nước nào vào thêm
      m = /^Từ sau mốc (\(\d\)) đến mốc (\(\d\)), số thành viên của ASEAN tiếp tục tăng\.$/.exec(o); if (m) return Object.values(GIA_NHAP).some((v) => v > nam[m[1]] && v <= nam[m[2]]);
      m = /^Đến mốc (\(\d\)), ASEAN mới bắt đầu đối thoại với các nước ngoài khu vực\.$/.exec(o); if (m) return 1994 >= nam[m[1]];
      m = /^Ở mốc (\(\d\)), Cộng đồng ASEAN chính thức được thành lập\.$/.exec(o); if (m) return nam[m[1]] === 2015;
      assert.fail("không đọc được ý “" + o + "”");
    }); } },
  { id: "ls2", has: "bối cảnh dẫn tới sự ra đời của ASEAN", essay: (q) => {
    coThang(q, "Chiến tranh lạnh", "khu vực hoá", "bất đồng song phương", "năm 1967"); coX(q, "Tuyên bố Băng Cốc", "8 – 8 – 1967"); } },
  { id: "ls1", has: "sự ra đời của Cộng đồng ASEAN?", right: (q) => {
    const [a, b] = q.o;
    assert.ok(/^Tuyên bố thành lập Cộng đồng ASEAN được kí vào tháng (\d+) – 2015\.$/.test(a) && /^Cộng đồng ASEAN chính thức được thành lập kể từ ngày (\d+) – (\d+) – 2015\.$/.test(b));
    const [thangKi] = y(a, /tháng (\d+) – 2015/).slice(1).map(Number), [ngay, thang] = y(b, /ngày (\d+) – (\d+) – 2015/).slice(1).map(Number);
    coX(q, "22 – 11 – 2015", "31 – 12 – 2015"); return [thangKi === 11, ngay === 31 && thang === 12, null, null]; } },
  { id: "ls2", has: "Cuộc chiến nào nổ ra sớm nhất", right: (q) => { // Bài 2, tr. 15, ô “Em có biết?”
    const BAT_DAU = { "thực dân Pháp": 1945, "I-xra-en": 1948, "Triều Tiên": 1950, "đế quốc Mỹ": 1954 }, nam = q.o.map((o) => { const k = Object.keys(BAT_DAU).filter((x) => o.includes(x)); assert.equal(k.length, 1, "cuộc chiến trong bảng: " + o); return BAT_DAU[k[0]]; });
    Object.values(BAT_DAU).forEach((n) => assert.ok(q.x.includes(String(n)), "lời giải có năm " + n)); return q.o[nam.indexOf(Math.min(...nam))]; } },
  { id: "ls1", has: "đòi được giao phía nam đảo Xa-kha-lin", right: (q) => { coX(q, "Nga – Nhật (1904 – 1905)"); return q.o.find((o) => o.includes("cho Nhật Bản")); } },
  // ---- Địa lí, Đề 1 ----
  { id: "dl1", has: "trung bình từng tháng ở địa điểm X", right: (q) => {
    // gió mùa hạ tháng 5–10, gió mùa đông tháng 11–4 năm sau (Địa lí 12, tr. 11, 12)
    const t = bangNhiet(q.q), ha = [5, 6, 7, 8, 9, 10], H = sum(ha.map((i) => t[i - 1])), D = sum(t) - H;
    assert.ok(q.unit === "°C" && /mỗi loại hoạt động sáu tháng/.test(q.q)); coX(q, `${vn(lam(H, 1))} : 6 ≈ ${vn(lam(H / 6, 1))}`, `${vn(lam(D, 1))} : 6 ≈ ${f1(lam(D / 6, 1))}`, `(${vn(lam(H, 1))} − ${vn(lam(D, 1))}) : 6 = ${vn(lam((H - D) / 6, 4))}`); return lam((H - D) / 6, 4); } },
  { id: "dl1", has: "nhiệt độ và lượng mưa của địa điểm A", right: (q) => {
    // ý a: có tháng dưới 18°C, biên độ nhiệt năm trên 10°C thì không thuộc phần lãnh thổ phía Nam; ý b: đai cận nhiệt đới không tháng nào tới 25°C; ý c, d đọc hình
    const h = khiHau(q.svg), lanh = Math.min(...h.nhiet), nong = Math.max(...h.nhiet), tong = sum(h.mua), giua = sum(h.mua.slice(4, 10));
    assert.ok(/phần lãnh thổ phía Nam/.test(q.o[0]) && /đai cận nhiệt đới gió mùa trên núi/.test(q.o[1]) && /từ tháng 5 đến tháng 10/.test(q.o[2]) && /^Lượng mưa lên cao nhất sớm hơn nhiệt độ lên cao nhất\.$/.test(q.o[3]));
    assert.ok(Math.abs(lanh - 18) >= 1 && Math.abs(nong - 25) >= 2 && h.nhiet.slice(4, 9).every((v) => v > 27), "số liệu xa các mốc của câu hỏi");
    coX(q, "khoảng " + Math.round(lanh) + "°C", "trên " + Math.floor(nong) + "°C", "khoảng " + vn(Math.round(giua / 100) * 100) + " mm", "khoảng " + Math.round((tong - giua) / 10) * 10 + " mm", "tháng " + viTriLon(h.nhiet), "tháng " + viTriLon(h.mua));
    return [lanh > 20 && nong - lanh <= 5, nong < 25, giua > tong / 2, viTriLon(h.mua) < viTriLon(h.nhiet)]; } },
  { id: "dl1", has: "cứ 100 bé gái thì có 115 bé trai", right: (q) => {
    const [t] = so(q.q, "có # nghìn trẻ được sinh ra"), [g, b] = so(q.q, "cứ # bé gái thì có # bé trai"), v = (t * (b - g)) / (b + g);
    assert.equal(q.unit, "nghìn bé"); coX(q, `${vn(t)} : ${g + b} × ${b - g} = ${vn(lam(v, 4))}`, `${vn(lam((t * b) / (b + g), 4))} nghìn bé trai`, `${vn(lam((t * g) / (b + g), 4))} nghìn bé gái`); return lam(v, 6); } },
  { id: "dl1", has: "cơ cấu lao động đang làm việc theo ba khu vực kinh tế", right: (q) => {
    const c = docMien(q.svg), N = "Nông nghiệp, lâm nghiệp, thuỷ sản", C = "Công nghiệp, xây dựng", D = "Dịch vụ", nam = Object.keys(c[D]).sort(), a = nam[0], b = nam[nam.length - 1];
    const t = (k, x, z) => c[k][z] - c[k][x], ca = Object.keys(c);
    const LUAT = [
      [/^Năm (\d{4}), công nghiệp, xây dựng đông lao động hơn nông, lâm, thuỷ sản$/, (m) => c[C][m[1]] > c[N][m[1]]],
      [/^Năm (\d{4}), hơn một nửa số lao động vẫn làm nông, lâm, thuỷ sản$/, (m) => c[N][m[1]] > 50],
      [/^Từ năm (\d{4}) đến năm (\d{4}), dịch vụ là khu vực tăng nhiều điểm phần trăm nhất$/, (m) => ca.every((k) => t(D, m[1], m[2]) >= t(k, m[1], m[2]))],
      [/^Năm (\d{4}), dịch vụ đã đứng đầu về tỉ lệ lao động trong ba khu vực$/, (m) => ca.every((k) => c[D][m[1]] >= c[k][m[1]])]
    ];
    coX(q, `chiếm ${c[C][b]}%`, `chỉ còn ${c[N][b]}%`, `xuống ${c[N]["2015"]}% vào năm 2015`, `(${c[N]["2020"]}%, dịch vụ ${c[D]["2020"]}%)`, `thêm ${t(C, a, b)} điểm phần trăm`, `thêm ${t(D, a, b)} điểm phần trăm`);
    return dungMot(q, LUAT); } },
  { id: "dl1", has: "tỉnh K có 800 nghìn lao động", right: (q) => {
    const [t0, p0] = so(q.q, "tỉnh K có # nghìn lao động, trong đó #% đã qua đào tạo"), [t1, p1] = so(q.q, "tỉnh có # nghìn lao động, #% đã qua đào tạo"), n1 = 2030, a = (t0 * p0) / 100, b = (t1 * p1) / 100, k = n1 - 2024, v = (b - a) / k;
    coX(q, `${vn(t0)} × ${vn(p0)} : 100 = ${vn(a)}`, `${vn(t1)} × ${vn(p1)} : 100 = ${vn(b)}`, `${vn(b)} − ${vn(a)} = ${vn(b - a)}`, `${vn(b - a)} : ${k} = ${vn(v)}`); return v; } },
  { id: "dl1", has: "số dân thành thị, nông thôn của tỉnh P", right: (q) => {
    const c = docCot(q.svg, "Nghìn người"), nam = Object.keys(c).sort(), T = (n) => c[n]["Thành thị"], N = (n) => c[n]["Nông thôn"], S = (n) => T(n) + N(n), n0 = nam[0], n1 = nam[nam.length - 1];
    const [na] = y(q.o[0], /^Năm (\d{4}), cứ mười người dân của tỉnh P thì có ba người sống ở thành thị\.$/).slice(1).map(Number), [u, w, x] = y(q.o[3], /^Cứ theo nhịp của giai đoạn (\d{4}) – (\d{4}) thì đến năm (\d{4}) dân thành thị đông hơn dân nông thôn\.$/).slice(1).map(Number);
    assert.ok(/^Tính bình quân mỗi năm, dân thành thị tăng thêm nhiều nhất ở giai đoạn 2020 – 2024\.$/.test(q.o[1]) && /^Dân thành thị tăng thêm bao nhiêu thì dân nông thôn giảm đi bấy nhiêu\.$/.test(q.o[2]));
    const nhip = (f) => (f(w) - f(u)) / (w - u), toi = (f) => f(w) + nhip(f) * (x - w);
    coX(q, `${T(na)} : (${T(na)} + ${N(na)}) × 100 = ${vn(lam((T(na) / S(na)) * 100, 1))}`, ...nam.slice(1).map((n, i) => `(${T(n)} − ${T(nam[i])}) : ${n - nam[i]} = ${vn(lam((T(n) - T(nam[i])) / (n - nam[i]), 2))}`), `${N(n0)} − ${N(n1)} = ${N(n0) - N(n1)}`, `${T(n1)} − ${T(n0)} = ${T(n1) - T(n0)}`, `thêm khoảng ${Math.round(nhip(T))}`, `bớt khoảng ${Math.round(-nhip(N))}`, `thành thị khoảng ${Math.round(toi(T) / 10) * 10}`, `khoảng ${Math.round(toi(N) / 10) * 10}`);
    return [Math.abs(T(na) / S(na) - 0.3) < 1e-9, nam.slice(1).map((n, i) => (T(n) - T(nam[i])) / (n - nam[i])).every((v, i, a) => i === a.length - 1 || v < a[a.length - 1]), N(n0) - N(n1) === T(n1) - T(n0), toi(T) > toi(N)]; } },
  // chỉ số nào vượt giới hạn (Địa lí 12, tr. 31: có từ một thông số vượt giới hạn là ô nhiễm)
  { id: "dl1", has: "Không khí ở trạm nào bị coi là ô nhiễm", right: (q) => {
    const gh = so(q.q, "bụi lơ lửng #; NO₂ #; O₃ #."), o = ["A", "B", "C"].filter((k) => so(q.q, `trạm ${k}: bụi #, NO₂ #, O₃ #`).some((v, i) => v > gh[i]));
    return o.length === 1 ? "Chỉ trạm " + o[0] : o.length ? "Trạm " + o.join(" và trạm ") : "Không trạm nào"; } },
  { id: "dl1", has: "nhóm 15 – 64 tuổi chiếm 67,4%", right: (q) => {
    const [p] = so(q.q, "chiếm #% số dân"), k = 100 - p; assert.equal(p, 67.4, "Bảng 7, tr. 35"); coX(q, `100 − ${vn(p)} = ${vn(lam(k, 1))}%`, `${vn(p)} : ${vn(lam(k, 1))} ≈ ${vn(lam(p / k, 1))}`);
    return p / k > 2 ? "Cứ một người phụ thuộc thì có hơn hai người trong tuổi lao động" : ""; } },
  // ---- Địa lí, Đề 2 ----
  { id: "dl2", has: "bắt đầu ở độ cao bao nhiêu mét", right: (q) => {
    // đai cận nhiệt đới gió mùa trên núi: nhiệt độ trung bình tháng dưới 25°C (Địa lí 12, tr. 20)
    const [h0, t] = so(q.q, "tại độ cao # m là #°C"), [b, g] = so(q.q, "lên cao thêm mỗi # m, nhiệt độ giảm #°C"), len = ((t - 25) / g) * b;
    assert.equal(q.unit, "m"); coX(q, `${vn(t)} − 25 = ${vn(lam(t - 25, 1))}`, `${vn(lam(t - 25, 1))} : ${vn(g)} × ${b} = ${vn(lam(len, 4))}`, `${h0} + ${vn(lam(len, 4))} = ${vn(lam(h0 + len, 4))}`); return lam(h0 + len, 4); } },
  { id: "dl2", has: "Ba trạm khí tượng ở đồng bằng ven biển", right: (q) => {
    const d = { X: so(q.q, "tháng 1 là #°C, biên độ nhiệt năm #°C"), Y: so(q.q, "Trạm Y: #°C và #°C"), Z: so(q.q, "Trạm Z: #°C và #°C") }, xep = (i, s) => Object.keys(d).sort((a, b) => s * (d[a][i] - d[b][i])).join(", ");
    assert.equal(xep(0, 1), xep(1, -1), "tháng 1 ấm dần thì biên độ nhiệt giảm dần"); return xep(0, 1); } },
  { id: "dl2", has: "Xã T ở ven biển Đồng bằng sông Cửu Long", essay: (q) => {
    coThang(q, "nước ngầm quá mức", "nước thải chưa xử lí", "tác dụng"); coX(q, "Một là", "Hai là", "Bạn có thể nêu việc khác"); } },
  { id: "dl2", has: "tỉ suất sinh thô và tỉ suất tử thô của tỉnh H", right: (q) => {
    const c = docDuong(q.svg, "‰"), S = c["Tỉ suất sinh thô"], T = c["Tỉ suất tử thô"], o = (n) => S.findIndex((p) => p.nam === n);
    const m = y(q.o[0], /^Năm (\d{4}), tỉ lệ tăng dân số tự nhiên ở tỉnh H là (\d,\d+)%\.$/), n = +m[1], v = lam(S[o(n)].v - T[o(n)].v, 1), [n1, n0] = y(q.o[3], /^Năm (\d{4}), tỉ suất sinh thô chỉ còn bằng khoảng một nửa năm (\d{4})\.$/).slice(1).map(Number), tl = S[o(n1)].v / S[o(n0)].v;
    assert.ok(/số dân tỉnh H giảm dần\.$/.test(q.o[1]) && /^Tỉ suất tử thô tăng nhẹ có thể do tỉ lệ người cao tuổi tăng\.$/.test(q.o[2]) && T.every((p, i) => !i || p.v > T[i - 1].v), "tỉ suất tử thô tăng qua các năm");
    coX(q, `${vn(S[o(n)].v)} − ${vn(T[o(n)].v)} = ${vn(v)}`, `${vn(lam(v / 10, 2))}%`, `${vn(S[o(n1)].v)} : ${vn(S[o(n0)].v)} ≈ ${vn(lam(tl, 1))}`, `khoảng ${Math.round(tl * 100)}%`);
    return [Math.abs(val(m[2]) - v / 10) < 1e-9, S.every((p, i) => p.v < T[i].v), true, Math.abs(tl - 0.5) < 0.1]; } },
  { id: "dl2", has: "tỉnh M có 1 600 nghìn dân", right: (q) => {
    const [dan] = so(q.q, "có # nghìn dân"), [sinh, den, chet, di] = so(q.q, "thêm # nghìn trẻ mới sinh và # nghìn người từ nơi khác đến; bớt # nghìn người qua đời và # nghìn người chuyển đi"), a = lam(sinh - chet, 1), b = lam(den - di, 1), v = ((a + b) / dan) * 100;
    assert.equal(q.unit, "%"); coX(q, `${vn(sinh)} − ${vn(chet)} = ${vn(a)}`, `${vn(den)} − ${vn(di)} = ${vn(b)}`, `(${vn(a)} + ${vn(b)}) : ${vn(dan)} × 100 = ${vn(v)}`); return lam(v, 6); } },
  { id: "dl2", has: "số lao động đang làm việc và số lao động đã qua đào tạo của tỉnh N", right: (q) => {
    const c = docCot(q.svg, "Nghìn người"), nam = Object.keys(c).sort(), L = (n) => c[n]["Đang làm việc"], D = (n) => c[n]["Đã qua đào tạo"], a = nam[0], b = nam[nam.length - 1], tl = (n) => (D(n) / L(n)) * 100;
    assert.ok(/^Tỉ lệ lao động đã qua đào tạo tăng là do tổng số lao động của tỉnh giảm\.$/.test(q.o[0]) && /cứ mười lao động thì có khoảng ba người đã qua đào tạo\.$/.test(q.o[1]) && /^Số lao động chưa qua đào tạo năm 2024 ít hơn năm 2010\.$/.test(q.o[2]) && /số lao động đã qua đào tạo tăng gấp hơn hai lần\.$/.test(q.o[3]));
    coX(q, `từ ${L(a)} lên ${L(b)} nghìn người`, `${vn(D(b))} : ${vn(L(b))} × 100 ≈ ${f1(lam(tl(b), 1))}`, `${vn(L(a))} − ${vn(D(a))} = ${vn(L(a) - D(a))}`, `${vn(L(b))} − ${vn(D(b))} = ${vn(L(b) - D(b))}`, `${vn(D(b))} : ${vn(D(a))} ≈ ${vn(lam(D(b) / D(a), 1))}`);
    return [L(b) < L(a), Math.round(tl(b) / 10) === 3, L(b) - D(b) < L(a) - D(a), D(b) > 2 * D(a)]; } },
  { id: "dl2", has: "714 nghìn người sống ở thành thị", right: (q) => {
    const [d, p] = so(q.q, "có # nghìn người sống ở thành thị, chiếm #% số dân"), [m] = so(q.q, "tỉ lệ dân thành thị đạt #%"), t = (d / p) * 100, c = (t * m) / 100;
    coX(q, `${vn(d)} : ${vn(p)} × 100 = ${vn(lam(t, 4))}`, `${vn(lam(t, 4))} × ${vn(m)} : 100 = ${vn(lam(c, 4))}`, `${vn(lam(c, 4))} − ${vn(d)} = ${vn(lam(c - d, 4))}`); return lam(c - d, 4); } },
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
        assert.ok(gan(q.ans, want), "đáp án " + q.ans + ", tính được " + want);
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
        assert.ok(q.tol === undefined, "đáp án chính xác (đề dặn cách làm tròn), không cần sai số");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        assert.ok(want.filter((w) => w !== null).length >= 2, "câu đúng/sai 4 ý: tính lại ít nhất hai ý");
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
{
  const loai = (m, kind) => m.kho.filter((q) => q.svg && LOAI_HINH.get(q.svg) === kind).length;
  assert.ok(loai(LS, "trục thời gian") >= 1, "Lịch sử: có trục thời gian");
  ["nhiệt độ và lượng mưa", "cột", "đường", "miền"].forEach((k) => assert.ok(loai(DL, k) >= 1, "Địa lí: có biểu đồ " + k));
  DL.DE.forEach((id) => assert.ok(DL.kho.filter((q) => q.src === id && q.svg).length >= 2, id + ": ít nhất hai câu có biểu đồ"));
}

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
// 34 đơn vị hành chính cấp tỉnh (Nghị quyết 202/2025/QH15; Địa lí 12 in năm 2026, Bài 1) và 6 vùng kinh tế – xã hội (Nghị quyết 252/2025/QH15)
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
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân (năm viết liền: 2025)
    assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/(?<![,\d])\d{4}(?![\d ])/.test(s.replace(/\b(?:1[89]|20)\d{2}\b/g, "")) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, hoà, khoẻ, tuỳ)
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    // địa danh theo đơn vị hành chính hiện nay: không “huyện”, “cấp huyện”, “63 tỉnh”; tỉnh đã nhập chỉ ghi kèm “nay thuộc …”
    assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ: " + s);
    TINH_CU.forEach((t) => { if (s.includes(t)) assert.ok(new RegExp(escRe(t) + " \\(nay (?:thuộc|là) ").test(s), at + ": tên tỉnh cũ “" + t + "” không ghi tên mới"); });
    [...s.matchAll(/(?:tỉnh|thành phố) (\p{Lu}[\p{L}]*(?: \p{Lu}[\p{L}]*)*)/gu)].forEach((x) => assert.ok(TINH.includes(x[1]) || TINH.includes("Thành phố " + x[1]) || /^\p{Lu}$/u.test(x[1]) || /^Hồ Chí Minh$/.test(x[1]), at + ": tên tỉnh, thành phố không có trong 34 đơn vị: " + x[0]));
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 11, at + ": đơn vị ngắn");
}));
// Lịch sử: ngày tháng viết như sách (“22 – 11 – 2015”, “tháng 3 – 1945”), không “22/11/2015”, “22-11-2015”
LS.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/\d{1,2}\/\d{1,2}(?:\/\d{4})?|\b\d{1,2}-\d{1,2}-\d{4}\b|\d – \d{1,2}\/|tháng \d{1,2}\/\d{4}/.test(s), ten.get(q) + ": ngày tháng viết như sách (“22 – 11 – 2015”): " + s)));
// Địa lí: vùng kinh tế – xã hội gọi đúng tên của sách in năm 2026 (không còn “vùng Tây Nguyên”, “vùng Duyên hải Nam Trung Bộ” riêng)
DL.kho.forEach((q) => chu(q).forEach((s) => assert.ok(!/vùng (?:kinh tế – xã hội )?(?:Tây Nguyên|Duyên hải Nam Trung Bộ(?! và Tây Nguyên))/.test(s) && !/(?:7|bảy) vùng kinh tế/.test(s), ten.get(q) + ": tên vùng theo 6 vùng kinh tế – xã hội: " + s)));

/* ---------- lời dặn, mức độ, ma trận ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.CHU_DE, soBai = Object.fromEntries(m.BAI);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.ok(cells.every((v) => sum(v) >= 1), m.ma + ": chủ đề nào cũng có câu");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo tên bài, thứ tự bài của sách");
  // đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu của các kho)
  CHU_DE.forEach((t) => assert.ok(m.ck1M[t], m.ma + ": chủ đề “" + t + "” phải đúng chữ chủ đề của kho cuối kì I"));
  CHU_DE.forEach((t) => assert.ok(("chu-de:12:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: sách, phạm vi, số câu mỗi phần (tính từ ma trận), các câu sau phạm vi; không có câu về đề chung của Sở
    const note = bank(id).note;
    assert.ok(note.startsWith(m.DAU) && note === bank(m.DE[0]).note, id + ": lời dặn mở đầu bằng phạm vi, hai đề cùng một lời dặn");
    assert.equal(sum(m.PHAN.map(([, tu, den]) => sum(CHU_DE.filter((t) => soBai[t] >= tu && soBai[t] <= den).map((t) => sum(M[t]))))), m.pool.n, m.ma + ": các phần của phạm vi phủ hết ma trận");
    assert.ok(m.SAU.every((s) => note.includes(s)) && note.endsWith(m.CUOI), id + ": lời dặn nhắc trường kiểm tra hẹp hơn, rộng hơn");
    assert.ok(!/Sở GD&ĐT/.test(note), id + ": lời dặn không nói đề chung của Sở");
  });
  // chủ đề đúng tên bài trong mục lục (README của cuốn ở OnUp-Book); tên chủ đề, phần của lời dặn đúng mục lục
  const readme = path.join(BOOK, "lop-12", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/Bài (\d+)[.:] ([^|*·]+?) \|/g)].map((x) => [+x[1], x[2].trim()]));
    m.BAI.forEach(([t, b]) => assert.equal(m.RUT_GON[t] || t, ml[b], m.ma + ": tên Bài " + b + " theo mục lục"));
    m.PHAN.forEach(([p]) => { const c = /^(Chủ đề|Phần) (\d+) ([^(,]+?)(?: \(|,)/.exec(p); if (c) assert.ok(md.includes((c[1] === "Phần" ? "PHẦN" : c[1]) + " " + c[2] + ". " + c[3].toUpperCase()), m.ma + ": tên " + c[1] + " " + c[2] + " theo mục lục"); });
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  const dem = (f) => m.kho.filter(f).length;
  if (m === DL) assert.ok(dem((q) => q.type === "num") >= 4, m.ma + ": ít nhất 4 câu trả lời ngắn đáp án là số");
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
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/Bạn hãy/.test(q.q), "câu tự luận có lời dặn “Bạn hãy…”: " + ten.get(q))); // gọi người làm bài là “bạn” (Phiên RS12)
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q) + " " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic.replace(/\s*\([^)]*\)$/, "")), tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|sau|từ|đến|năm)( |$)/u.test(w));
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
  // mỗi chủ đề có từ 10 câu chấm tự động trong mọi kho của môn (đề “Ôn chủ đề” rút Quiz.TOPIC_N câu, bỏ tự luận, câu trùng tính một lần)
  const caMon = m.kho.concat(m.khac);
  m.soCau = CHU_DE.map((t) => [t, new Set(caMon.filter((q) => q.topic === t && q.type !== "essay").map(Quiz.key)).size]);
  m.soCau.forEach(([t, k]) => assert.ok(k >= Quiz.TOPIC_N, m.ma + ": chủ đề “" + t + "” có " + k + " câu chấm tự động, cần từ " + Quiz.TOPIC_N));
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = caMon.map((q) => goc(q.q));
  m.kho.forEach((q) => assert.equal(deBai.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)));
});

/* ---------- danh sách dùng khi dò lộ đáp án và so chữ với sách ---------- */
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set(["các nước lớn", "các quốc gia", "các nước thành", "nước thành viên", "giữa các nước", "trong khu vực", "các nước trong",
  "nước trong khu", "của các nước", "các nước asean", "hợp tác với", "quan hệ với", "với bên ngoài", "liên hợp quốc", "hội đồng bảo", "đồng bảo an",
  "đại hội đồng", "các nguyên tắc", "khoa học công", "học công nghệ", "cộng đồng asean", "đông nam á", "chính trị an", "trị an ninh", "hiến chương liên", "chương liên hợp", "các thành viên", "văn hoá xã", "hoá xã hội", "tỉ lệ lao", "lệ lao động",
  "trật tự hai", "tự hai cực", "chiến tranh lạnh", "của liên xô", "liên xô và", "và liên xô", "mỹ và liên", "của người dân", "đời sống người",
  "sống người dân", "phát triển kinh", "triển kinh tế", "kinh tế xã", "tế xã hội", "dân số thành", "số thành thị", "ở thành thị", "ở nông thôn",
  "tỉ lệ dân", "lệ dân thành", "dân thành thị", "lực lượng lao", "lượng lao động", "người lao động", "lao động có", "đô thị hoá", "mật độ dân",
  "độ dân số", "gia tăng dân", "tăng dân số", "nhiệt đới ẩm", "đới ẩm gió", "ẩm gió mùa", "gió mùa đông", "mùa đông bắc", "nhiệt độ trung",
  "độ trung bình", "lượng mưa trung", "đồng bằng sông", "và tây nguyên", "trung bộ và", "bộ và tây", "duyên hải nam", "hải nam trung", "nam trung bộ",
  "tài nguyên thiên", "nguyên thiên nhiên", "bảo vệ môi", "vệ môi trường", "qua các năm", "liên tục qua", "tục qua các", "tăng liên tục",
  "biến đổi khí", "đổi khí hậu", "công nghiệp xây", "nghiệp xây dựng", "đầu tư nước", "tư nước ngoài", "vốn đầu tư", "biên độ nhiệt", "độ nhiệt năm"]);
// đã xem (Phiên RS12-3, Lịch sử): ck1-de2#5 hỏi nghĩa của chữ “toàn cầu hoá”, ls2#14 kể một câu chuyện rồi hỏi đó là xu thế nào; ls1#4 chỉ gọi
// tên hoạt động gìn giữ hoà bình của Liên hợp quốc, không hỏi mục tiêu ghi trong Hiến chương
const DA_XEM_CHU_DE_SU = ["ck1-de2#5 → ls2#14: toàn cầu hoá", "ls1#4 → ck1-de1#1: gìn giữ hoà", "ls1#4 → ck1-de1#1: giữ hoà bình"];
// đã xem (Phiên N12-gk1-lichsu-diali): chữ chung, câu kia không nói tới điều câu này hỏi. “Mốc (3)” là nhãn trên hai trục thời gian khác
// nhau (Ngày Liên hợp quốc; các giai đoạn của ASEAN); “dịch vụ tăng” ở câu kia nói về cơ cấu lao động cả nước, không cho biết biểu đồ của
// tỉnh M (số liệu tự đặt).
const DA_XEM = ["ls2#16 → ls1#2: mốc 3"];
// đã xem (Phiên RS12-3): tn-de3#2 gọi tên Tín phong bán cầu Bắc ở phía nam vĩ tuyến 16°B, không nói tới ngày nắng ấm giữa mùa đông ở Hà Nội;
// dl1#1 chỉ có “Lãnh hải” ở lựa chọn sai; ck1-de1#6 và dl2#20 chỉ dùng chung tên chỉ tiêu “thiếu việc làm”, không câu nào giải nghĩa hộ câu kia
const DA_XEM_CHU_DE = ["ck1-de1#6 → dl2#20: thiếu việc làm",
  "dl1#1 → ck1-de1#1: lãnh hải", "dl2#20 → ck1-de1#6: thiếu việc làm"];
// tên riêng nhiều chữ (tổ chức, văn kiện, sự kiện, địa danh, vùng, gió, khu vực kinh tế): mỗi tên tính là một từ khi so với chữ của sách và
// của kho khác (như tests/lichsu-diali12-ck1.js)
const GOP = [
  // Lịch sử, Chủ đề 1–2
  "Trật tự thế giới hai cực I-an-ta", "Hiến chương Liên hợp quốc", "Tuyên bố Liên hợp quốc", "Liên hợp quốc", "Hội đồng Bảo an", "Đại hội đồng", "Hội Quốc liên",
  "Hội nghị I-an-ta", "trật tự hai cực I-an-ta", "I-an-ta", "Xan Phran-xi-xcô", "Chiến tranh lạnh", "Chiến tranh thế giới thứ hai", "Chiến tranh thế giới thứ nhất",
  "Liên Xô", "Liên bang Nga", "Liên minh châu Âu", "Diễn đàn Hợp tác Á – Âu", "Trung Hoa Dân quốc", "Đảng Cộng sản", "Trung Quốc", "Nhật Bản", "Ấn Độ",
  "Tây Âu", "Đông Âu", "Đông Nam Á", "Đông Bắc Á", "Tây Á", "Nam Á", "Mỹ La-tinh", "Trung Đông", "I-xra-en", "A-rập", "Béc-lin", "Đông Béc-lin", "Tây Béc-lin",
  "Xa-kha-lin", "Lữ Thuận", "Mãn Châu", "Đài Loan", "Bành Hồ", "Mông Cổ", "Cu-rin", "Nam Xu-đăng", "Mô-dăm-bích", "En Xan-va-đo", "Goa-tê-ma-la",
  "Hiệp hội các quốc gia Đông Nam Á", "Cộng đồng Chính trị – An ninh ASEAN", "Cộng đồng Kinh tế ASEAN", "Cộng đồng Văn hoá – Xã hội ASEAN", "Cộng đồng ASEAN",
  "Hiến chương ASEAN", "Tuyên bố ASEAN", "Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á", "Khu vực Mậu dịch tự do ASEAN", "Tuyên bố Băng Cốc", "Băng Cốc",
  "Hiệp định khung về tăng cường hợp tác kinh tế ASEAN", "Hiệp định khung về tăng cường hợp tác kinh tế", "Lộ trình xây dựng Cộng đồng ASEAN", "Kế hoạch tổng thể", "Tầm nhìn ASEAN 2025", "Hiệp hội Đông Nam Á", "MAPHILINDO", "Biển Đông",
  "Bru-nây", "Xin-ga-po", "Thái Lan", "In-đô-nê-xi-a", "Ma-lai-xi-a", "Phi-líp-pin", "Mi-an-ma", "Cam-pu-chia", "Việt Nam", "Hà Nội",
  // Địa lí: vùng, địa danh, gió, khối khí, đai cao, khu vực kinh tế
  "Trung du và miền núi phía Bắc", "Đồng bằng sông Hồng", "Bắc Trung Bộ", "Duyên hải Nam Trung Bộ và Tây Nguyên", "Đông Nam Bộ", "Đồng bằng sông Cửu Long",
  "Tây Nguyên", "Nam Trung Bộ", "Cửu Long", "sông Hồng", "Lũng Cú", "Đất Mũi", "Sín Thầu", "Hoàng Liên Sơn", "Trường Sơn Bắc", "Trường Sơn Nam", "Bạch Mã",
  "Đại Lãnh", "quần đảo Hoàng Sa", "quần đảo Trường Sa", "Hoàng Sa", "Trường Sa", "Ấn Độ Dương", "Thái Bình Dương", "Phan-xi-păng", "Thành phố Hồ Chí Minh",
  "Hải Phòng", "Quảng Ninh", "Khánh Hoà", "Cà Mau", "An Giang", "Lâm Đồng", "Hà Tĩnh", "Lạng Sơn", "Bắc Ninh", "Tuyên Quang", "Sơn La", "Lào Cai", "Cao Bằng",
  "Thái Nguyên", "Đồng Nai", "Cần Thơ", "Quảng Ngãi", "Lai Châu", "Điện Biên", "Gia Lai", "Đắk Lắk", "Thanh Hoá", "Nghệ An", "Phú Thọ", "Hưng Yên", "Ninh Bình",
  "Quảng Trị", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Đà Nẵng", "Huế", "gió mùa Đông Bắc", "gió mùa Tây Nam", "Tín phong bán cầu Bắc", "áp cao Xi-bia",
  "áp cao cận chí tuyến bán cầu Nam", "dải hội tụ nhiệt đới", "Bắc Ấn Độ Dương", "đai nhiệt đới gió mùa", "đai cận nhiệt đới gió mùa trên núi",
  "đai ôn đới gió mùa trên núi", "khu vực có vốn đầu tư nước ngoài", "kinh tế Nhà nước", "kinh tế ngoài Nhà nước", "nông nghiệp, lâm nghiệp và thuỷ sản",
  "công nghiệp và xây dựng", "tổng sản phẩm trong nước"
];
// cụm từ chung của môn: tên bài, tên chủ đề, cách nói chuẩn của đề (thay bằng dấu ngăn trước khi so)
const TU_CHUNG = [...BAI_LS, ...BAI_DL].map((b) => b[0]).concat(["Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
  "Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường", "mỗi ý sau đúng hay sai", "Nhận xét nào sau đây đúng", "Cho bảng số liệu",
  "Cho biểu đồ", "Theo biểu đồ", "Theo bảng số liệu", "làm tròn kết quả đến hàng đơn vị", "làm tròn kết quả đến một chữ số thập phân", "số liệu tự đặt",
  "Thế giới trong và sau Chiến tranh lạnh", "ASEAN: những chặng đường lịch sử",
  // thuật ngữ, tên chỉ tiêu thống kê như sách Địa lí 12
  "tỉ lệ gia tăng dân số tự nhiên", "tỉ lệ dân thành thị", "mật độ dân số", "cơ cấu dân số theo tuổi", "lực lượng lao động", "tỉ lệ thất nghiệp",
  "tỉ lệ thiếu việc làm", "lao động từ 15 tuổi trở lên", "lao động từ 15 tuổi trở lên đã qua đào tạo", "nhiệt độ trung bình năm", "biên độ nhiệt năm",
  "tổng lượng mưa", "vùng kinh tế – xã hội", "biên giới quốc gia trên biển", "vùng đặc quyền kinh tế", "vùng tiếp giáp lãnh hải", "thềm lục địa",
  "nội thuỷ", "lãnh hải", "cận nhiệt đới gió mùa trên núi", "cận xích đạo gió mùa", "nhiệt đới gió mùa",
  "rừng rậm nhiệt đới ẩm lá rộng thường xanh", "nhiệt đới ẩm gió mùa", "biểu đồ nhiệt độ và lượng mưa", "sử dụng hợp lí tài nguyên", "tỉ lệ lao động đã qua đào tạo",
  "lao động đã qua đào tạo", "lao động đang làm việc", "cơ cấu lao động", "khu vực kinh tế", "tỉ suất sinh thô", "tỉ suất tử thô", "cơ cấu dân số vàng",
  "là bao nhiêu phần trăm", "số năm đi học trung bình", "số dân thành thị"]);
// khẩu hiệu, tên văn kiện trong ngoặc kép như sách: không tính là chép sách
const TRICH = ["ngôi nhà chung"];

/* ---------- so với các kho khác cùng file ----------
   Đề bài không gần trùng: cặp hai âm tiết liền nhau (Rút ra N25; như tests/sinhhoc-ktpl12-gk1.js): đề bài cùng các lựa chọn có từ 4 cặp
   chung với một câu của kho khác cùng file (cuối kì I, giữa kì II, cuối năm, thi thử tốt nghiệp) và số cặp chung từ một nửa số cặp của câu
   ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của file.
   Với câu cùng chủ đề của các kho khác cùng file (kho cuối kì I, thi thử tốt nghiệp): không trùng đề bài, không có chuỗi 6 từ của đề bài
   trùng, không trùng đáp án. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((p) => " " + boDau(p) + " ").sort((a, b) => b.length - a.length);
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có;
// kết quả như sach.includes(" " + c + " "), ds.filter((o) => o.s.includes(" " + c + " ")) mà không quét lại cả chữ cho mỗi chuỗi
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), n = Math.max(0, w.length - k + 1), H = new Float64Array(n);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < n; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const CUM = ["mỗi ý sau đúng hay sai", "nhận định nào sau đây đúng", "nhận xét nào sau đây đúng", "phát biểu nào sau đây đúng", "theo sách", "cho thông tin"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const gan_ = [], trung = [];
  MON.forEach((m) => {
    const ca = m.kho.concat(m.khac), df = {};
    ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
    const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
    m.kho.forEach((q) => { const c = capAm(q); m.khac.forEach((p) => { const d = capAm(p), chung = [...c].filter((x) => d.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size)) gan_.push(`${ten.get(q)} ~ ${ten.get(p)}: ${chung.join(", ")}`); }); });
    m.kho.forEach((q) => m.cungChuDe.filter((p) => p.topic === q.topic).forEach((p) => {
      const at = ten.get(q) + " ~ " + ten.get(p) + ": ";
      if (gocChu(q.q) === gocChu(p.q)) trung.push(at + "đề bài trùng");
      const c6 = chuoi(q.q, 6).filter((c) => (" " + khongDau(p.q) + " ").includes(" " + c + " "));
      if (c6.length) trung.push(at + "chuỗi 6 từ của đề bài: " + c6.join(" | "));
      if (q.type === "mc" && p.type === "mc" && gocChu(q.o[0]) === gocChu(p.o[0])) trung.push(at + "đáp án trùng");
      if (q.type === "num" && p.type === "num" && String(q.ans) === String(p.ans) && (q.unit || "") === (p.unit || "")) trung.push(at + "đáp án số trùng");
    }));
  });
  assert.deepEqual(gan_, [], "đề bài gần trùng câu của kho khác cùng file");
  assert.deepEqual(trung, [], "câu trùng câu cùng chủ đề của các kho khác cùng file");
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút câu ở mọi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ cặp có
   câu tự luận nằm cùng một ô rút 1 câu; lời dặn (note) hiện ở màn mở đề nên cũng xét (Rút ra RS9). Đề “Ôn chủ đề” rút chung câu cùng chủ
   đề của kho này và các kho khác cùng file (cuối kì I, thi thử tốt nghiệp), nên xét thêm mọi cặp câu cùng chủ đề của kho này với kho kia
   (trừ tự luận). Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “25%”; từ hai chữ số, hoặc số thập phân) tìm ở vị trí kết quả của câu kia
   (ngay sau “=”, “≈”, “là”, “bằng”, “được”, “đạt”; không tính số đứng trước một phép tính) cùng đơn vị: không được có. Đáp án bằng chữ
   (lựa chọn đúng của câu nhiều lựa chọn) tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong
   đề bài, lựa chọn, lời giải của câu kia thì in ra với DO_LO=1 để xem tay, danh sách đã xem ở DA_XEM, DA_XEM_CHU_DE. */
const DON_VI = "(?:triệu người|nghìn người|người\\/km²|°C|mm|năm|lần|%)";
const soDV = new RegExp("^(" + NUM + ")(?: ?(" + DON_VI + "))?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được|đạt))\\s+(" + NUM + ")(?![\\d,])(?!\\s*[·+−:×](?:\\s|\\d|\\())(?: ?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const NOTES = MON.flatMap((m) => [...new Set(m.DE.map((id) => bank(id).note))].map((s, i) => { const o = { q: m.ki + "-note" + (i + 1), x: s, topic: "note", type: "note", lv: 0 }; ten.set(o, o.q); return o; }));
const doLo = (qs, M, tenCau, them = [], cap = () => true) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.type === "note" || p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  const chuP = (p) => (p.type === "note" ? [p.x] : chu(p));
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.concat(them).forEach((p) => {
      if (!cungLuc(p, q) || !cap(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + chuP(p).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chuP(p).flatMap(kqSo).some((yy) => gan(yy.v, d.v) && (!yy.u || !d.u || yy.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [], loCD = [], chuLoCD = [];
MON.forEach((m) => {
  const r = doLo(m.kho, m.M, (q) => ten.get(q), NOTES.filter((o) => o.q.startsWith(m.ki))); lo.push(...r.lo); chuLo.push(...r.chuLo);
  // cùng chủ đề với các kho khác cùng file (đề “Ôn chủ đề”, không có câu tự luận): chỉ xét cặp một câu của kho này, một câu của kho kia
  const cuaKhoNay = (q) => m.kho.includes(q), on = m.kho.concat(m.cungChuDe).filter((q) => q.type !== "essay"), M2 = Object.fromEntries(m.CHU_DE.map((t) => [t, [9, 9, 9]]));
  const r2 = doLo(on, M2, (q) => ten.get(q), [], (p, q) => p.topic === q.topic && cuaKhoNay(p) !== cuaKhoNay(q)); loCD.push(...r2.lo); chuLoCD.push(...r2.chuLo);
});
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n") + "\nĐáp án bằng chữ có ở câu cùng chủ đề của kho khác cùng file (xem tay):\n" + chuLoCD.join("\n"));
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
assert.deepEqual(chuLoCD, [...DA_XEM_CHU_DE_SU, ...DA_XEM_CHU_DE], "đáp án bằng chữ có ở câu cùng chủ đề của kho khác cùng file đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM_CHU_DE");
assert.deepEqual(loCD, [], "lộ đáp án giữa câu cùng chủ đề của hai kho:\n" + loCD.join("\n"));

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm, gộp tên riêng nhiều chữ), nếu có OnUp-Book ----------
   Tên riêng nhiều chữ (GOP) tính là một từ như tests/lichsu-diali12-ck1.js; cụm từ chung của môn (TU_CHUNG: tên bài, cách nói chuẩn của
   đề) thay bằng dấu ngăn; câu trích nguyên văn (TRICH) không tính. Chuỗi so phải có ít nhất 5 từ có chữ. */
const tatCa = MON.flatMap((m) => m.kho), chuMoi = (q) => (q.type === "note" ? [q.x] : chu(q));
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(path.join("lop-12", m.sach))), "OnUp-Book có " + m.sach));
  const sach = new Set(), them = (t, k) => { const w = t.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) sach.add(k + ":" + w.slice(i, i + k).join(" ")); };
  SACH.forEach((f) => { const t = khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")); them(t, 8); if (process.env.DO_SACH) them(t, 6); });
  const bao = (k) => tatCa.concat(NOTES).flatMap((q) => chuMoi(q).flatMap((s) => chuoi(s, k).filter((c) => sach.has(k + ":" + c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách và mục lục.");
/* ---------- trùng ý với các kho khác (Rút ra N21): chuỗi 8 từ liền nhau trùng câu của kho khác, cả kho khác cùng file và câu riêng của các
   đề ngẫu nhiên; với câu cùng chủ đề của kho khác cùng file đã so chuỗi 6 từ của đề bài ở trên ---------- */
{
  const ngoai = (b) => !MON.some((m) => m.DE.includes(b.id) || m.pool === b);
  const cua = (b, q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " });
  const khac = BANKS.filter((b) => !b.pool && ngoai(b)).flatMap((b) => b.questions.map((q) => cua(b, q)))
    .concat(BANKS.filter((b) => b.pool && ngoai(b)).flatMap((b) => b.questions.filter((q) => q.src === b.id).map((q) => cua(b, q))));
  const bao = (k) => tatCa.flatMap((q) => [...new Set(chu(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
/* ---------- tự thử: bộ dò lộ đáp án, bộ đọc hình bắt được chỗ cố ý viết sai ---------- */
{
  const tim = (has) => tatCa.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, LS.M, DL.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const yalta = tim("những vùng được trả lại cho Trung Quốc"), mong = tim("nước châu Á nào sau đây được công nhận là nước độc lập");
  assert.deepEqual(thuLo([yalta, gia(mong, "Liên Xô nhận quần đảo Cu-rin.")]), ["quần đảo cu", "đảo cu rin"]);
  assert.deepEqual(thuLo([mong, gia(yalta, "Hội nghị bàn về Mông Cổ.")]), ["mông cổ"]);
  assert.deepEqual(thuLo([mong, gia(yalta, "Hội nghị bàn về châu Á.")]), []);
  // đổi năm, đổi chỗ một vạch của trục thời gian thì bộ đọc báo lỗi
  const truc = tim("Ngày Liên hợp quốc theo quyết định").svg;
  assert.throws(() => docTruc(truc.replace(">1949<", ">1951<")));
  assert.throws(() => docTruc(truc.replace(/x1="110\.7" y1="43" x2="110\.7"/, 'x1="120" y1="43" x2="120"')));
  assert.equal(docTruc(truc).find((m) => m.nam === 1947).nhan, "(3)");
  // đổi một số ghi trên hình, bỏ một chấm nhiệt độ thì bộ đọc báo lỗi; số ở vị trí kết quả của câu khác thì bộ dò lộ báo
  const hinh = (has) => tim(has).svg, doi = (svg, lab, moi) => { assert.ok(svg.includes(">" + lab + "<"), "hình có số " + lab); return svg.replace(">" + lab + "<", ">" + moi + "<"); };
  const kh = hinh("nhiệt độ và lượng mưa của địa điểm A");
  assert.throws(() => docKhiHau(kh.replace(/<circle cx="56" cy="[\d.]+" r="3.5" fill="bad" stroke="none"\/>/, "")));
  assert.throws(() => docKhiHau(kh.replace('<text x="290" y="51" text-anchor="start" font-size="15">40</text>', '<text x="290" y="51" text-anchor="start" font-size="15">45</text>')));
  assert.throws(() => docMien(doi(hinh("cơ cấu lao động đang làm việc theo ba khu vực kinh tế"), "52", "57")));
  assert.throws(() => docCot(doi(hinh("số dân thành thị, nông thôn của tỉnh P"), "520", "560"), "Nghìn người"));
  assert.throws(() => docCot(doi(hinh("số lao động đang làm việc và số lao động đã qua đào tạo của tỉnh N"), "710", "750"), "Nghìn người"));
  assert.throws(() => docDuong(doi(hinh("tỉ suất sinh thô và tỉ suất tử thô của tỉnh H"), "17,2", "19,2"), "‰"));
  const be = tim("cứ 100 bé gái thì có 115 bé trai"), cao = tim("bắt đầu ở độ cao bao nhiêu mét");
  assert.deepEqual(thuLo([cao, gia(be, "Độ cao cần tìm là 680 m.")]), ["680 m"]);
  assert.deepEqual(thuLo([cao, gia(be, "Tỉnh có 680 xã.")]), []);
  assert.deepEqual(thuLo([be, gia(cao, "Số này bằng 2,7.")]), ["2,7 nghìn bé"]);
}
MON.forEach((m) => console.log(`${m.ten} 12 giữa kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn.\n` +
  `  Câu chấm tự động mỗi chủ đề (mọi kho của môn): ${m.soCau.map(([t, k]) => t + " " + k).join("; ")}.`));
console.log("Lịch sử 12: " + LS.kho.filter((q) => q.svg).length + " câu có trục thời gian; Địa lí 12: " + DL.kho.filter((q) => q.svg).length + " câu có biểu đồ (" + [...new Set(DL.kho.filter((q) => q.svg).map((q) => LOAI_HINH.get(q.svg)))].join(", ") + ").");
console.log(n + " câu, ý đã tính lại hoặc đọc lại hình.");
console.log("MATH OK");
