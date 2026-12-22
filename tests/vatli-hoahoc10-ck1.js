// Kiểm tra ngân hàng Vật lí 10 và Hoá học 10 cuối kì I của Phiên N10-ck1-vatli-hoahoc (data/banks/10-vatli.js, data/banks/10-hoahoc.js:
// mỗi môn hai đề cố định 25 câu và đề ngẫu nhiên lấy câu của hai đề đó cùng câu riêng), theo mẫu tests/vatli-hoahoc10-gk2.js; số đề, số
// câu lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong kho, đúng nguồn ghi ở id); số liệu đọc từ chữ của
// đề, đáp án tính bằng code (so với ans, o[0] hoặc các ý của câu đúng/sai 4 ý; câu tự luận so với thang chấm và đáp số).
// Vật lí (Bài 1–20, trừ hai bài thực hành đo 6, 11): sai số tuyệt đối, sai số tỉ đối của tích, thương, luỹ thừa, cách ghi kết quả đo; độ
// dịch chuyển, quãng đường, tốc độ, vận tốc trung bình, tổng hợp vận tốc; chuyển động biến đổi đều, quãng đường dừng, rơi tự do, ném ngang,
// ném xiên; tổng hợp và phân tích lực, F = m · a, định luật 3 Newton; lực căng dây, ma sát nghỉ, ma sát trượt, mặt phẳng nghiêng. Đọc lại
// hình: đồ thị trên lưới (độ dốc, diện tích), vị trí của vật ném ngang sau mỗi giây, hai lực trên lưới ô vuông, hai vật treo nối tiếp, các
// mũi tên lực trên mặt phẳng nghiêng.
// Hoá học (Mở đầu, Bài 1–13 trừ hai bài ôn tập 4, 9): cấu hình electron, vị trí (ô, chu kì, nhóm), số electron hoá trị, electron độc thân
// suy ra từ số hiệu nguyên tử; nguyên tử khối trung bình; oxide, hydroxide ứng với hoá trị cao nhất; điện tích ion, công thức hợp chất ion;
// loại liên kết theo hiệu độ âm điện (Bảng 6.2 của sách), bán kính nguyên tử (Hình 6.2), năng lượng liên kết (Bảng 12.2); số liên kết σ,
// π, cặp electron dùng chung đếm từ công thức cấu tạo; chất có liên kết hydrogen. Đọc lại hình: ô orbital, phổ khối lượng, phần bảng tuần
// hoàn, biểu đồ bán kính, hai lớp ion, các kiểu xen phủ, công thức Lewis. Mọi cấu hình electron, số Z ghi cạnh tên nguyên tố đều soát lại.
// Rồi: mọi phép tính bằng số viết trong lời giải, thang chấm (“20²/(2 · 5) = 40”) tính lại; chữ (số ngăn hàng nghìn bằng khoảng trắng, dấu
// phẩy thập phân; công thức viết bằng chữ số dưới dòng; tên chất, dấu thanh như sách), lời dặn (phạm vi, trường kiểm tra khác; không ghi “Có
// lời giải từng câu.”), sáu mã gắn vào ck1-l10 và phạm vi Vật lí, Hoá học của kì thi, mức độ và ma trận 10 – 8 – 7 (phần trọng tâm từ một
// nửa số câu trở lên, chủ đề theo tên bài, tên chương), mỗi chủ đề ít nhất 10 câu chấm tự động ngay trong kho này, dạng câu theo khung Công
// văn 7991 (mỗi kho ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S, ít nhất 4 câu trả lời ngắn, câu tự luận chỉ ở ô Vận dụng rút 1 câu), đáp
// án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu
// nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề, rút thử (đúng ma trận; đã làm hết một đề cố định thì không gặp lại câu
// của đề đó), đề bài không trùng, dò lộ đáp án giữa mọi cặp câu rút được cùng lúc (đã xem ghi ở DA_XEM), đề bài không gần trùng câu của các
// kho cùng nội dung ở lớp 6–12 (cặp hai âm tiết chung). Có sách ở ../OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8
// từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 6 từ).
// Chạy: node tests/vatli-hoahoc10-ck1.js → in MATH OK.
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
   BAI: chủ đề và các bài của chủ đề; mỗi phần của chủ đề (ngăn bằng “. ”) là một phần tên bài hay tên chương trong mục lục, chỗ rút gọn ghi
   ở RUT_GON; TRONG_TAM: chủ đề của chương trọng tâm; KHONG: bài trong mục lục nằm giữa phạm vi mà không có chủ đề riêng; NHAC: các ý lời dặn
   của hai đề cố định phải có. */
const MON = [
  { ma: "vatli", ten: "Vật lí", sach: "vat-li-10", ki: "vl", PHAM_VI: "Vật lí: Bài 1–20, trọng tâm Bài 13–20.",
    BAI: [["Làm quen với Vật lí. Quy tắc an toàn. Tính sai số trong phép đo", [1, 2, 3]], ["Độ dịch chuyển và quãng đường đi được. Tốc độ và vận tốc", [4, 5, 7]],
      ["Chuyển động biến đổi. Sự rơi tự do. Chuyển động ném", [8, 9, 10, 12]], ["Tổng hợp và phân tích lực. Cân bằng lực. Ba định luật Newton", [13, 14, 15, 16]],
      ["Trọng lực và lực căng. Lực ma sát. Lực cản và lực nâng", [17, 18, 19, 20]]],
    RUT_GON: { "Ba định luật Newton": /^Định luật [123] Newton$/ }, TRONG_TAM: [3, 4], KHONG: { 6: /^Thực hành/, 11: /^Thực hành/ },
    NHAC: ["Vật lí 10, Bài 1–20 (trừ bài thực hành đo)", "trọng tâm động lực học (Bài 13–20", "Trường kiểm tra khác thì xem đề cương của trường."] },
  { ma: "hoahoc", ten: "Hóa học", sach: "hoa-hoc-10", ki: "hh", PHAM_VI: "Hoá học: Bài 1–13, trọng tâm Bài 10–13.",
    BAI: [["Cấu tạo nguyên tử", [1, 2, 3]], ["Cấu tạo của bảng tuần hoàn các nguyên tố hoá học", [5]], ["Xu hướng biến đổi tính chất. Định luật tuần hoàn", [6, 7, 8]],
      ["Quy tắc octet. Liên kết ion", [10, 11]], ["Liên kết cộng hoá trị", [12]], ["Liên kết hydrogen và tương tác van der Waals", [13]]],
    RUT_GON: { "Xu hướng biến đổi tính chất": /^Xu hướng biến đổi .*một số tính chất / }, TRONG_TAM: [3, 4, 5], KHONG: { 4: /^Ôn tập/, 9: /^Ôn tập/ },
    NHAC: ["Hoá học 10, Mở đầu và Bài 1–13 (trừ bài ôn tập)", "trọng tâm là các loại liên kết hoá học (Bài 10–13)", "Trường kiểm tra khác thì xem đề cương của trường."] }
];
const ten = new Map();
MON.forEach((m) => {
  const pool = BANKS.find((b) => b.pool && b.id === m.ma + "10-ck1-ngau-nhien");
  assert.ok(pool, "thiếu đề ngẫu nhiên " + m.ma + "10-ck1-ngau-nhien");
  m.pool = pool; m.DE = pool.pool.from; m.M = pool.pool.matrix; m.kho = pool.questions; m.file = pool.file; m.rieng = m.kho.filter((q) => q.src === pool.id);
  assert.equal(m.file, "10-" + m.ma + ".js", "file câu hỏi theo mã môn");
  assert.equal(m.DE.length, 2, m.ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(m.ma + "10-ck1-")).map((b) => b.id).sort(), [...m.DE, pool.id].sort(), m.ma + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  assert.ok(m.kho.every((q) => m.DE.includes(q.src) || q.src === pool.id), m.ma + ": kho chỉ có câu của hai đề cố định và câu riêng");
  assert.ok(pool.title === m.ten + " 10 · Cuối kì I · Đề ngẫu nhiên" && pool.grade === 10 && pool.subject === m.ten && pool.minutes === 45, m.ma + ": tên, khối, môn, số phút của đề ngẫu nhiên");
  m.DE.forEach((id, k) => {
    const b = bank(id);
    assert.ok(b.file === m.file && b.subject === m.ten && b.grade === 10 && b.minutes === pool.minutes && b.n === pool.n, id + ": cùng file, môn, khối, số phút, số câu với đề ngẫu nhiên");
    assert.equal(b.title, m.ten + " 10 · Cuối kì I · Đề " + (k + 1), id + ": tên đề");
    assert.equal(b.questions.length, b.n, id + ": số câu bằng n của danh mục");
    m.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, m.ki + (k + 1) + "#" + (i + 1)));
  });
  m.rieng.forEach((q, i) => ten.set(q, m.ki + "r#" + (i + 1)));
  assert.equal(m.kho.length, sum(m.DE.map((id) => bank(id).n)) + m.rieng.length, m.ma + ": kho = câu của hai đề cố định và câu riêng");
});
const [VL, HH] = MON;
// môn đúng chữ của lịch thi (MON_THPT), sáu mã đề gắn vào kì thi cuối kì I lớp 10, phạm vi của kì thi ghi đúng số bài
{
  const lich = fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8");
  const mon = /const MON_THPT = \[([^\]]*)\]/.exec(lich);
  MON.forEach((m) => assert.ok(mon && mon[1].includes('"' + m.ten + '"'), "môn " + m.ten + " có trong MON_THPT"));
  const c = vm.createContext({ window: {} }); vm.runInContext(lich, c);
  const ev = c.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck1-l10");
  assert.ok(ev && ev.grades.includes(10), "có kì thi ck1-l10");
  MON.forEach((m) => {
    [...m.DE, m.pool.id].forEach((id) => assert.ok(ev.banks.includes(id), id + " gắn vào ck1-l10"));
    assert.ok(ev.scope.includes(m.PHAM_VI), "phạm vi của ck1-l10 ghi “" + m.PHAM_VI + "”");
  });
}

/* ---------- số ----------
   Số trong đề: hàng nghìn ngăn bằng khoảng trắng, dấu phẩy thập phân, dấu trừ “−”. */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const NUM = "[−+-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?";
const val = (s) => { const m = /^[−+-]?\d{1,3}(?: \d{3})*(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +m[0].replace(/ /g, "").replace("−", "-").replace("+", "").replace(",", "."); };
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
// mẫu chữ có # ở chỗ số: so(s, "Cho # g") → [số]
const R = (mau) => new RegExp(mau.split("#").map(escRe).join("(" + NUM + ")"), "u");
const so = (s, mau) => { const m = R(mau).exec(s); assert.ok(m, "không thấy “" + mau + "” trong: " + String(s).slice(0, 90)); return m.slice(1).map(val); };
const gan = (a, b, e = 1e-9) => a === b || Math.abs(a - b) <= e * Math.max(Math.abs(a), Math.abs(b));
// số viết kiểu Việt Nam: 7500 → "7 500", 0.15 → "0,15"
const vn = (x, d = 6) => { const r = Math.round(x * 10 ** d) / 10 ** d, [a, b] = String(Math.abs(r)).split("."); return (r < 0 ? "−" : "") + a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
const coX = (q, ...cum) => cum.forEach((c) => assert.ok(q.x.includes(c), "lời giải cần có “" + c + "”"));
const coThang = (q, ...cum) => { const r = q.rubric.map((c) => c.c).join(" | "); cum.forEach((c) => assert.ok(r.includes(c), "thang chấm cần có “" + c + "”")); };
const dapSo = (q) => { const m = /^Đáp số: (.+)$/m.exec(q.x); assert.ok(m, "gợi ý ghi đáp số"); return m[1]; };
const coDapSo = (q, ...cum) => { const d = dapSo(q); cum.forEach((c) => assert.ok(d.includes(c), "đáp số cần có “" + c + "”")); };
const G = (q) => { const [g] = so(q.q, "g = # m/s²"); assert.ok(g === 10 || g === 9.8, "g ghi rõ trong đề"); return g; };
const rad = (d) => (d * Math.PI) / 180;
const coY = (q, i, mau) => assert.ok(mau.test(q.o[i]), "ý " + "abcd"[i] + " viết khác mẫu: " + q.o[i]);

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => { const a = attrs("<t " + m[1] + ">");
  return Object.assign(a, { t: m[2], at: [+a.x, +a.y], b: a["font-weight"] === "700", fs: +(a["font-size"] || 15), anchor: a["text-anchor"] || "start" }); });
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const same = (p, q, e = 0.06) => dist(p, q) < e;
// mọi chữ trong hình cỡ từ 13, nằm trọn trong khung, không đè lên nhau (ước bề rộng chữ như tests/vatli-hoahoc12-gk2.js)
const hopChu = (t) => { const w = (t.b ? 0.62 : 0.55) * t.fs * [...t.t].length, x0 = t.anchor === "middle" ? t.at[0] - w / 2 : t.anchor === "end" ? t.at[0] - w : t.at[0];
  return [x0, t.at[1] - 0.75 * t.fs, x0 + w, t.at[1] + 0.25 * t.fs]; };
const chuHinh = (svg, at) => {
  const v = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number), T = texts(svg);
  T.forEach((t) => { const h = hopChu(t); assert.ok(t.fs >= 13, at + ": chữ “" + t.t + "” nhỏ hơn cỡ 13"); assert.ok(h[0] >= 0 && h[2] <= v[2] && h[1] >= 0 && h[3] <= v[3], at + ": chữ “" + t.t + "” tràn khỏi khung hình"); });
  T.forEach((t, i) => T.slice(i + 1).forEach((u) => { const a = hopChu(t), b = hopChu(u); assert.ok(!(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1), at + ": chữ “" + t.t + "” đè lên chữ “" + u.t + "”"); }));
};
// đầu mũi tên là tam giác: đỉnh đối diện cạnh ngắn nhất; trả về đỉnh và trung điểm cạnh đối diện
const dauMui = (p) => { const q = pts(p.points); assert.equal(q.length, 3); const c = [0, 1, 2].map((i) => dist(q[(i + 1) % 3], q[(i + 2) % 3])), i = c.indexOf(Math.min(...c));
  return { dau: q[i], goc: [(q[(i + 1) % 3][0] + q[(i + 2) % 3][0]) / 2, (q[(i + 1) % 3][1] + q[(i + 2) % 3][1]) / 2] }; };
// các mũi tên acc: thân là đoạn acc nối gốc với chân đầu mũi tên; đầu nào cũng có thân, thân nào cũng có đầu
const muiTen = (svg, at) => {
  const P = tags(svg, "polygon").filter((p) => p.fill === "acc").map(dauMui), L = tags(svg, "line").filter((l) => l.stroke === "acc");
  assert.equal(P.length, L.length, at + ": mỗi mũi tên một thân, một đầu");
  return L.map((l) => { const [a, b] = ends(l), d = P.filter((p) => same(p.goc, b, 0.1)); assert.equal(d.length, 1, at + ": đầu mũi tên nối liền thân");
    const u = [d[0].dau[0] - a[0], d[0].dau[1] - a[1]], v = [b[0] - a[0], b[1] - a[1]]; assert.ok(Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.02 * Math.hypot(...u) * Math.hypot(...v) && u[0] * v[0] + u[1] * v[1] > 0, at + ": đầu mũi tên thẳng với thân");
    return { goc: a, dau: d[0].dau }; });
};
const nhanSo = (svg) => texts(svg).filter((t) => /^\(\d\)$/.test(t.t));

/* Đồ thị trên lưới (như tests/vatli-hoahoc10-gk2.js): hai trục ink nét 1,5 cắt nhau ở gốc O, có mũi tên; đường lưới màu line cách đều, mỗi
   vạch một số, số tỉ lệ với khoảng cách tới gốc; tên trục “t (s)”, “d (m)”, “v (m/s)”; một đường biểu diễn là polyline nét 2,5 nằm trong
   lưới, hoành độ tăng dần. Trả về tên hai trục và các điểm của đường (theo giá trị). */
const docLuoi = (svg, at) => {
  const L = tags(svg, "line"), T = texts(svg), sx = (v) => v.map(Number).sort((a, b) => a - b);
  const doc = sx(L.filter((l) => l.stroke === "line" && l.x1 === l.x2).map((l) => l.x1)), ngang = sx(L.filter((l) => l.stroke === "line" && l.y1 === l.y2).map((l) => l.y1));
  const truc = L.filter((l) => l.stroke === "ink" && l["stroke-width"] === "1.5"), tx = truc.filter((l) => l.y1 === l.y2), ty = truc.filter((l) => l.x1 === l.x2);
  assert.ok(tx.length === 1 && ty.length === 1 && truc.length === 2, at + ": một trục ngang, một trục đứng");
  const O = [+ty[0].x1, +tx[0].y1], X2 = +tx[0].x2, Y2 = +ty[0].y2;
  assert.ok(+tx[0].x1 === O[0] && X2 > O[0] && +ty[0].y1 >= O[1] && Y2 < O[1], at + ": trục ngang đi từ gốc O sang phải, trục đứng đi lên");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.some((p) => p[1] === O[1] && p[0] > X2) && dau.some((p) => p[0] === O[0] && p[1] < Y2), at + ": đầu hai trục có mũi tên");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 26), at + ": chữ O ở gốc");
  const bx = doc[0] - O[0], tren = ngang.filter((y) => y < O[1]).reverse(), by = O[1] - tren[0];
  assert.ok(ngang.every((y) => y < O[1]), at + ": đồ thị không có phần âm");
  doc.forEach((x, i) => assert.ok(Math.abs(x - O[0] - (i + 1) * bx) < 0.06, at + ": lưới đều theo chiều ngang"));
  tren.forEach((y, j) => assert.ok(Math.abs(O[1] - y - (j + 1) * by) < 0.06, at + ": lưới đều theo chiều đứng"));
  const top = tren[tren.length - 1], phai = doc[doc.length - 1];
  L.filter((l) => l.stroke === "line").forEach((l) => assert.ok(l.x1 === l.x2 ? +l.y1 === top && +l.y2 === O[1] : +l.x1 === O[0] && +l.x2 === phai, at + ": vạch lưới đi hết phần đồ thị"));
  const SO = /^\d+(?:,\d+)?$/, soX = T.filter((t) => SO.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => SO.test(t.t) && t.anchor === "end");
  assert.ok(soX.length === doc.length && soY.length === ngang.length && soX.length + soY.length === T.filter((t) => SO.test(t.t)).length, at + ": mỗi vạch lưới có một số");
  soX.forEach((t) => assert.ok(doc.some((x) => Math.abs(x - t.at[0]) < 0.06) && t.at[1] > O[1] + 10, at + ": số " + t.t + " ở trục ngang dưới một vạch dọc"));
  soY.forEach((t) => assert.ok(ngang.some((y) => Math.abs(y - (t.at[1] - 5)) < 0.06) && t.at[0] < O[0], at + ": số " + t.t + " ở trục đứng trái một vạch ngang"));
  const kx = val(soX[0].t) / (soX[0].at[0] - O[0]), ky = val(soY[0].t) / (O[1] - (soY[0].at[1] - 5));
  soX.forEach((t) => assert.ok(gan(val(t.t), kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(val(t.t), ky * (O[1] - (t.at[1] - 5)), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const tenTruc = T.filter((t) => /^(?:t \(s\)|d \(m\)|v \(m\/s\))$/u.test(t.t)); assert.equal(tenTruc.length, 2, at + ": tên hai trục");
  const tenX = tenTruc.filter((t) => dist(t.at, [X2, O[1]]) < 30), tenY = tenTruc.filter((t) => dist(t.at, [O[0], Y2]) < 30);
  assert.ok(tenX.length === 1 && tenY.length === 1 && tenX[0] !== tenY[0], at + ": tên trục ở đầu mỗi trục");
  const pl = tags(svg, "polyline"); assert.ok(pl.length === 1 && pl[0]["stroke-width"] === "2.5", at + ": một đường biểu diễn");
  const d = pts(pl[0].points);
  d.forEach((q, i) => assert.ok(q[0] >= O[0] - 0.06 && q[0] <= phai + 0.06 && q[1] >= top - 0.06 && q[1] <= O[1] + 0.06 && (!i || q[0] > d[i - 1][0]), at + ": đường biểu diễn nằm trong lưới, đi theo trục ngang"));
  chuHinh(svg, at);
  return { x: tenX[0].t, y: tenY[0].t, net: d.map((p) => [(p[0] - O[0]) * kx, (O[1] - p[1]) * ky]) };
};
// giá trị của đường gấp khúc tại hoành độ t; độ dốc trên đoạn [a, b] (đoạn đó phải thẳng); diện tích dưới đường; quãng đường = tổng |Δd|
const tai = (net, t) => { for (let i = 1; i < net.length; i++) { const [a, b] = [net[i - 1], net[i]]; if (t >= a[0] - 1e-9 && t <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return assert.fail("không có giá trị tại " + t); };
const doDoc = (net, a, b) => { const k = (tai(net, b) - tai(net, a)) / (b - a); [0.25, 0.5, 0.75].forEach((f) => assert.ok(Math.abs(tai(net, a + f * (b - a)) - tai(net, a) - k * f * (b - a)) < 1e-6, "đồ thị thẳng từ " + a + " đến " + b)); return k; };
const catDoan = (net, a, b) => [[a, tai(net, a)], ...net.filter((p) => p[0] > a + 1e-9 && p[0] < b - 1e-9), [b, tai(net, b)]];
const dienTich = (net, a, b) => { const c = catDoan(net, a, b); return sum(c.slice(1).map((q, i) => ((q[1] + c[i][1]) / 2) * (q[0] - c[i][0]))); };
const quangDuong = (net, a, b) => { const c = catDoan(net, a, b); return sum(c.slice(1).map((q, i) => Math.abs(q[1] - c[i][1]))); };

/* Vật ném ngang: gốc O ở trên, bên trái; trục ngang “x (m)” sang phải, trục đứng “y (m)” xuống dưới, số tỉ lệ với khoảng cách tới gốc; chấm
   acc bán kính 4 ở vị trí sau mỗi giây, có chữ đậm “1 s”, “2 s”…; đường cong nối các chấm. Trả về vị trí [x, y] (m) theo thời gian (s). */
const docNem = (svg, at) => {
  const T = texts(svg), truc = tags(svg, "line").filter((l) => l.stroke === "ink"), tx = truc.find((l) => l.y1 === l.y2), ty = truc.find((l) => l.x1 === l.x2);
  assert.ok(truc.length === 2 && tx && ty, at + ": một trục ngang, một trục đứng"); const O = [+ty.x1, +tx.y1];
  assert.ok(+tx.x1 === O[0] && +tx.x2 > O[0] && +ty.y1 === O[1] && +ty.y2 > O[1], at + ": trục ngang sang phải, trục đứng xuống dưới");
  const dau = tags(svg, "polygon").filter((p) => p.fill === "ink").map((p) => pts(p.points)[0]);
  assert.ok(dau.length === 2 && dau.some((p) => p[1] === O[1] && p[0] > +tx.x2) && dau.some((p) => p[0] === O[0] && p[1] > +ty.y2), at + ": đầu hai trục có mũi tên");
  assert.ok(T.some((t) => t.t === "O" && dist(t.at, O) < 26) && T.some((t) => t.t === "x (m)" && Math.abs(t.at[0] - +tx.x2) < 30) && T.some((t) => t.t === "y (m)" && Math.abs(t.at[1] - +ty.y2) < 30), at + ": tên gốc, tên hai trục");
  const soX = T.filter((t) => /^\d+$/.test(t.t) && t.anchor === "middle"), soY = T.filter((t) => /^\d+$/.test(t.t) && t.anchor === "end");
  const kx = val(soX[0].t) / (soX[0].at[0] - O[0]), ky = val(soY[0].t) / (soY[0].at[1] - 5 - O[1]);
  soX.forEach((t) => assert.ok(gan(val(t.t), kx * (t.at[0] - O[0]), 1e-6), at + ": số ở trục ngang tỉ lệ với khoảng cách tới gốc"));
  soY.forEach((t) => assert.ok(gan(val(t.t), ky * (t.at[1] - 5 - O[1]), 1e-6), at + ": số ở trục đứng tỉ lệ với khoảng cách tới gốc"));
  const cham = tags(svg, "circle").map((c) => { assert.ok(c.fill === "acc" && c.r === "4", at + ": chấm vị trí"); return [+c.cx, +c.cy]; }), out = {};
  const cong = pts(tags(svg, "polyline")[0].points);
  cham.forEach((c) => {
    assert.ok(cong.some((p) => same(p, c, 0.3)), at + ": đường cong đi qua các chấm");
    const t = same(c, O) ? 0 : (() => { const n = T.filter((u) => u.b && /^\d s$/.test(u.t) && dist([u.at[0] - 10, u.at[1] + 4], c) < 0.3); assert.equal(n.length, 1, at + ": mỗi chấm có thời gian"); return +n[0].t[0]; })();
    out[t] = [(c[0] - O[0]) * kx, (c[1] - O[1]) * ky];
  });
  assert.equal(Object.keys(out).length, cham.length, at + ": thời gian không lặp");
  chuHinh(svg, at);
  return out;
};
/* Hai lực trên lưới ô vuông: hai mũi tên acc cùng gốc ở chấm ink (chữ đậm “O”), tên “F₁”, “F₂” ở gần đầu. Trả về mỗi lực [số ô sang phải,
   số ô lên trên]. */
const docHaiLuc = (svg, at) => {
  const L = tags(svg, "line").filter((l) => l.stroke === "line"), x = [...new Set(L.filter((l) => l.x1 === l.x2).map((l) => +l.x1))].sort((a, b) => a - b), y = [...new Set(L.filter((l) => l.y1 === l.y2).map((l) => +l.y1))].sort((a, b) => a - b);
  const o = x[1] - x[0]; assert.ok(x.every((v, i) => gan(v, x[0] + i * o)) && y.every((v, i) => gan(v, y[0] + i * o)), at + ": lưới ô vuông đều");
  const C = tags(svg, "circle"); assert.equal(C.length, 1, at + ": một điểm đặt lực"); const O = [+C[0].cx, +C[0].cy], T = texts(svg), F = {};
  assert.ok(x.includes(O[0]) && y.includes(O[1]) && T.some((t) => t.t === "O" && dist(t.at, O) < 30), at + ": điểm đặt lực O ở nút lưới");
  const mui = muiTen(svg, at);
  mui.forEach((m) => { assert.ok(same(m.goc, O), at + ": lực vẽ từ O"); const n = T.filter((t) => /^F[₁₂]$/.test(t.t) && dist([t.at[0] + 8, t.at[1] - 6], m.dau) < 30); assert.equal(n.length, 1, at + ": tên lực ở gần đầu mũi tên");
    const v = [(m.dau[0] - O[0]) / o, (O[1] - m.dau[1]) / o]; assert.ok(v.every((k) => Math.abs(k - Math.round(k)) < 1e-6), at + ": đầu mũi tên ở nút lưới"); F[n[0].t] = v.map(Math.round); });
  assert.deepEqual(Object.keys(F).sort(), ["F₁", "F₂"], at + ": đủ hai lực"); chuHinh(svg, at);
  return F;
};
/* Hai vật treo nối tiếp: trần nhà là đoạn ink nét 3; các dây là đoạn ink nét 2 thẳng đứng, cùng hoành độ, có nhãn “(k)” bên phải; vật là hình
   chữ nhật có tên (chữ đậm) giữa thân, khối lượng ghi bên phải. Trả về với mỗi dây: các vật mà dây đó giữ. */
const docTreo = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line").filter((l) => l["stroke-width"] === "2" && l.x1 === l.x2).map(ends).sort((a, b) => a[0][1] - b[0][1]), tran = tags(svg, "line").filter((l) => l["stroke-width"] === "3");
  const V = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })).sort((a, b) => a.y - b.y).map((r) => {
    const n = T.filter((t) => t.b && /^[A-Z]$/.test(t.t) && t.at[0] === r.x + r.w / 2 && t.at[1] > r.y && t.at[1] < r.y + r.h), k = T.filter((t) => / kg$/.test(t.t) && t.at[0] > r.x + r.w && t.at[1] > r.y && t.at[1] < r.y + r.h);
    assert.ok(n.length === 1 && k.length === 1, at + ": mỗi vật có tên, khối lượng"); return Object.assign(r, { ten: n[0].t, m: val(k[0].t.replace(" kg", "")) }); });
  assert.ok(tran.length === 1 && L.length === V.length && L[0][0][1] === +tran[0].y1, at + ": dây trên cùng buộc vào trần nhà");
  const ra = {};
  L.forEach((d, i) => { assert.ok(d[1][1] === V[i].y && (!i || d[0][1] === V[i - 1].y + V[i - 1].h) && gan(d[0][0], V[i].x + V[i].w / 2), at + ": dây nối liền các vật");
    const n = nhanSo(svg).filter((t) => t.at[0] > d[0][0] && t.at[1] > d[0][1] && t.at[1] < d[1][1]); assert.equal(n.length, 1, at + ": mỗi dây một nhãn"); ra[n[0].t] = V.slice(i); });
  chuHinh(svg, at);
  return ra;
};
/* Hộp trên mặt phẳng nghiêng: dốc là tam giác vuông surface viền ink; bốn mũi tên acc vẽ từ tâm hộp (chấm ink), nhãn “(k)” ở gần đầu. Trả về
   mỗi nhãn: “thẳng đứng xuống” (trọng lực), “dọc dốc đi xuống”, “vuông góc ép vào dốc”, “vuông góc ra khỏi dốc”, kèm độ dài; góc của dốc. */
const docNghieng = (svg, at) => {
  const D = tags(svg, "polygon").filter((p) => p.fill === "surface").map((p) => pts(p.points)); assert.equal(D.length, 1, at + ": một mặt phẳng nghiêng");
  const [A, B, C] = D[0]; assert.ok(A[1] === B[1] && B[0] === C[0] && C[1] < B[1] && A[0] < B[0], at + ": dốc là tam giác vuông, cao dần sang phải");
  const l = dist(A, C), doc = [(A[0] - C[0]) / l, (A[1] - C[1]) / l], ep = [-doc[1], doc[0]].map((v) => (doc[0] < 0 ? -v : v)); // ép vào dốc: vuông góc, hướng xuống dưới
  assert.ok(ep[1] > 0 && doc[1] > 0, at + ": hướng dọc dốc, vuông góc với dốc");
  const O = tags(svg, "circle"); assert.equal(O.length, 1); const o = [+O[0].cx, +O[0].cy], ra = {}, HUONG = { "thẳng đứng xuống": [0, 1], "dọc dốc đi xuống": doc, "vuông góc ép vào dốc": ep, "vuông góc ra khỏi dốc": ep.map((v) => -v) };
  muiTen(svg, at).forEach((m) => { assert.ok(same(m.goc, o), at + ": mũi tên vẽ từ tâm hộp"); const d = dist(m.dau, o), u = [(m.dau[0] - o[0]) / d, (m.dau[1] - o[1]) / d];
    const h = Object.keys(HUONG).filter((k) => u[0] * HUONG[k][0] + u[1] * HUONG[k][1] > 0.9999); assert.equal(h.length, 1, at + ": hướng của mũi tên");
    const n = nhanSo(svg).filter((t) => dist([t.at[0] + 10, t.at[1] - 5], m.dau) < 24); assert.equal(n.length, 1, at + ": mỗi mũi tên một nhãn"); ra[n[0].t] = { huong: h[0], dai: d }; });
  assert.equal(new Set(Object.values(ra).map((v) => v.huong)).size, 4, at + ": bốn mũi tên bốn hướng"); chuHinh(svg, at);
  return { mui: ra, goc: Math.atan2(B[1] - C[1], B[0] - A[0]) };
};
/* Ô orbital: mỗi cách vẽ là một dãy ba ô vuông liền nhau, nhãn “(k)” bên trái; mũi tên acc thẳng đứng nằm trong ô. Trả về mỗi nhãn: mảng ba
   ô, mỗi ô là chuỗi “u” (lên), “d” (xuống). */
const docOrbital = (svg, at) => {
  const O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, e: "" })), ra = {};
  assert.ok(O.every((o) => o.w === O[0].w && o.h === o.w), at + ": các ô vuông bằng nhau");
  muiTen(svg, at).forEach((m) => { assert.ok(gan(m.goc[0], m.dau[0]), at + ": mũi tên thẳng đứng"); const o = O.filter((r) => [m.goc, m.dau].every((p) => p[0] > r.x && p[0] < r.x + r.w && p[1] > r.y && p[1] < r.y + r.h)); assert.equal(o.length, 1, at + ": mũi tên nằm trong một ô"); o[0].e += m.dau[1] < m.goc[1] ? "u" : "d"; });
  nhanSo(svg).forEach((n) => { const h = O.filter((o) => n.at[1] > o.y && n.at[1] < o.y + o.h && o.x > n.at[0] && o.x < n.at[0] + 5 * o.w).sort((a, b) => a.x - b.x); assert.ok(h.length === 3 && h.every((o, i) => !i || gan(o.x, h[i - 1].x + o.w)), at + ": mỗi cách vẽ ba ô liền nhau"); ra[n.t] = h.map((o) => o.e); });
  assert.equal(Object.keys(ra).length * 3, O.length, at + ": ô nào cũng thuộc một cách vẽ"); chuHinh(svg, at);
  return ra;
};
// trạng thái cơ bản của k electron trong một phân lớp: mỗi ô nhiều nhất hai mũi tên ngược chiều (Pauli); số electron độc thân nhiều nhất và
// các mũi tên độc thân cùng chiều (Hund)
const coBan = (o, k) => o.join("").length === k && o.every((e) => e.length <= 2 && !["uu", "dd"].includes(e)) && (k <= o.length ? o.every((e) => e.length <= 1) : o.every((e) => e.length >= 1)) && new Set(o.filter((e) => e.length === 1)).size <= 1;
/* Phổ khối lượng: mỗi đồng vị là một vạch (hình chữ nhật acc) đứng trên trục ngang, dưới vạch ghi số khối, trên vạch ghi phần trăm, chiều cao
   tỉ lệ với số trên trục đứng. Trả về [[số khối, phần trăm], …]. */
const docPho = (svg, at) => {
  const T = texts(svg), day = Math.max(...tags(svg, "line").filter((l) => l.y1 === l.y2 && +l.x2 - +l.x1 > 100).map((l) => +l.y1)), so_ = T.filter((t) => t.anchor === "end" && /^\d+$/.test(t.t));
  const k = val(so_[0].t) / (day - (so_[0].at[1] - 5)); so_.forEach((t) => assert.ok(gan(val(t.t), k * (day - (t.at[1] - 5)), 1e-6), at + ": số trên trục đứng chia đều"));
  const V = tags(svg, "rect").map((r) => { const x = +r.x + +r.width / 2, tren = +r.y; assert.ok(Math.abs(+r.y + +r.height - day) < 0.06, at + ": vạch đứng trên trục ngang");
    const A = T.filter((t) => t.at[0] === x && t.at[1] > day), p = T.filter((t) => t.at[0] === x && t.at[1] < tren && / ?%$/.test(t.t)); assert.ok(A.length === 1 && p.length === 1, at + ": mỗi vạch có số khối, phần trăm");
    const v = val(p[0].t.replace("%", "")); assert.ok(Math.abs(v - k * (day - tren)) < 0.05, at + ": chiều cao vạch " + A[0].t + " đúng tỉ lệ"); return [val(A[0].t), v]; });
  assert.ok(Math.abs(sum(V.map((v) => v[1])) - 100) < 1e-6, at + ": tổng các phần trăm bằng 100"); chuHinh(svg, at);
  return V;
};
/* Phần các nhóm A của bảng tuần hoàn: ô là hình chữ nhật, tên nhóm trên đầu cột, số chu kì đầu hàng; chữ cái trong ô thay cho kí hiệu. Trả về
   mỗi chữ cái: [chu kì, tên nhóm]. */
const docBang = (svg, at) => {
  const T = texts(svg), O = tags(svg, "rect").map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height })), NH = T.filter((t) => /^[IV]+A$/.test(t.t)), CK = T.filter((t) => /^\d$/.test(t.t)), ra = {};
  assert.deepEqual(NH.slice().sort((a, b) => a.at[0] - b.at[0]).map((t) => t.t), LA_MA.slice(1).map((s) => s + "A"), at + ": tám nhóm A theo thứ tự");
  assert.deepEqual(CK.slice().sort((a, b) => a.at[1] - b.at[1]).map((t) => +t.t), CK.map((_, i) => i + 1), at + ": các chu kì theo thứ tự");
  assert.equal(O.length, 2 + 8 * (CK.length - 1), at + ": chu kì 1 có hai ô, mỗi chu kì sau tám ô");
  T.filter((t) => t.b).forEach((t) => { const o = O.filter((r) => t.at[0] > r.x && t.at[0] < r.x + r.w && t.at[1] > r.y && t.at[1] < r.y + r.h); assert.equal(o.length, 1, at + ": chữ " + t.t + " nằm trong một ô"); const n = NH.filter((u) => gan(u.at[0], o[0].x + o[0].w / 2)), c = CK.filter((u) => u.at[1] > o[0].y && u.at[1] < o[0].y + o[0].h); assert.ok(n.length === 1 && c.length === 1 && !(t.t in ra), at + ": ô của " + t.t); ra[t.t] = [+c[0].t, n[0].t]; });
  chuHinh(svg, at);
  return ra;
};
/* Biểu đồ cột: cột là hình chữ nhật viền ink đứng trên trục ngang, tên dưới cột, giá trị trên đầu cột, cao tỉ lệ với số trên trục đứng. Trả
   về [[tên, giá trị], …] từ trái sang phải. */
const docCot = (svg, at) => {
  const T = texts(svg), C = tags(svg, "rect").map((r) => ({ x: +r.x + +r.width / 2, y: +r.y, h: +r.height })).sort((a, b) => a.x - b.x), day = Math.max(...tags(svg, "line").map((l) => +l.y1)), so_ = T.filter((t) => t.anchor === "end" && /^\d+$/.test(t.t));
  const k = val(so_[0].t) / (day - (so_[0].at[1] - 5)); so_.forEach((t) => assert.ok(gan(val(t.t), k * (day - (t.at[1] - 5)), 1e-6), at + ": số trên trục đứng chia đều"));
  const ra = C.map((c) => { assert.ok(Math.abs(c.y + c.h - day) < 0.06, at + ": cột đứng trên trục ngang"); const n = T.filter((t) => t.at[0] === c.x && t.at[1] > day), v = T.filter((t) => t.at[0] === c.x && t.at[1] < c.y); assert.ok(n.length === 1 && v.length === 1, at + ": mỗi cột có tên, giá trị"); assert.ok(Math.abs(val(v[0].t) - k * c.h) < 0.05, at + ": cột " + n[0].t + " cao đúng tỉ lệ"); return [n[0].t, val(v[0].t)]; });
  chuHinh(svg, at);
  return ra;
};
/* Hai lớp ion trước và sau khi gõ: mỗi ion là vòng tròn có dấu “+” hay “−” ở giữa; nửa trái dưới chữ “Trước khi gõ”, nửa phải dưới chữ “Sau
   khi gõ”. Trả về với mỗi nửa: dấu của từng cặp ion nằm đối diện (cùng hoành độ, hai lớp kề nhau). */
const docHaiLop = (svg, at) => {
  const T = texts(svg), I = tags(svg, "circle").map((c) => { const t = T.filter((u) => u.at[0] === +c.cx && Math.abs(u.at[1] - 6 - +c.cy) < 0.06); assert.ok(t.length === 1 && /^[+−]$/.test(t[0].t), at + ": mỗi ion có một dấu"); return { x: +c.cx, y: +c.cy, d: t[0].t }; });
  const giua = muiTen(svg, at)[0].goc[0], hang = [...new Set(I.map((i) => i.y))].sort((a, b) => a - b); assert.equal(hang.length, 2, at + ": hai lớp ion");
  const nua = (ds) => { hang.forEach((y) => { const h = ds.filter((i) => i.y === y).sort((a, b) => a.x - b.x); assert.ok(h.length === 3 && h.every((i, k) => !k || i.d !== h[k - 1].d), at + ": trong một lớp, ion trái dấu xếp xen kẽ"); }); return ds.filter((i) => i.y === hang[0]).flatMap((i) => ds.filter((j) => j.y === hang[1] && j.x === i.x).map((j) => i.d + j.d)); };
  const ten_ = ["Trước khi gõ", "Sau khi gõ"].map((c) => T.find((t) => t.t === c)); assert.ok(ten_[0].at[0] < giua && ten_[1].at[0] > giua, at + ": trước ở bên trái, sau ở bên phải"); chuHinh(svg, at);
  return { truoc: nua(I.filter((i) => i.x < giua)), sau: nua(I.filter((i) => i.x > giua)) };
};
/* Các kiểu xen phủ: hạt nhân là chấm ink bán kính 3; orbital s là vòng tròn có tâm ở hạt nhân; orbital p là hai hình bầu dục chạm nhau ở hạt
   nhân; nhãn “(k)” bên trái. Trả về mỗi nhãn: hai orbital, kiểu xen phủ (“trục”: đường nối hai hạt nhân đi qua vùng xen phủ; “bên”: hai
   orbital p song song, vuông góc với đường nối hai hạt nhân). */
const docXenPhu = (svg, at) => {
  const C = tags(svg, "circle").map((c) => ({ p: [+c.cx, +c.cy], r: +c.r })), E = tags(svg, "ellipse").map((e) => ({ p: [+e.cx, +e.cy], a: +e.rx, b: +e.ry })), N = nhanSo(svg), ra = {};
  const nhan = C.filter((c) => c.r === 3), orb = nhan.map((n) => { const s = C.filter((c) => c.r > 3 && same(c.p, n.p)), d = E.filter((e) => (e.a > e.b ? e.p[1] === n.p[1] && Math.abs(e.p[0] - n.p[0]) === e.a : e.p[0] === n.p[0] && Math.abs(e.p[1] - n.p[1]) === e.b));
    assert.ok((s.length === 1 && !d.length) || (!s.length && d.length === 2), at + ": mỗi hạt nhân có một orbital"); return s.length ? { p: n.p, kieu: "s", tam: s[0].r } : { p: n.p, kieu: "p", ngang: d[0].a > d[0].b, tam: 2 * Math.max(d[0].a, d[0].b), be: Math.min(d[0].a, d[0].b) }; });
  N.forEach((n) => { const o = orb.filter((x) => x.p[0] > n.at[0] && Math.abs(x.p[1] - n.at[1] + 4) < 1 && !N.some((m) => m !== n && Math.abs(m.at[1] - n.at[1]) < 1 && m.at[0] > n.at[0] && m.at[0] < x.p[0])).sort((a, b) => a.p[0] - b.p[0]); assert.equal(o.length, 2, at + ": mỗi kiểu có hai orbital"); const [a, b] = o, d = b.p[0] - a.p[0], voi = (x) => (x.kieu === "s" || x.ngang ? x.tam : x.be);
    assert.ok(voi(a) + voi(b) > d, at + ": hai orbital " + n.t + " có xen phủ"); assert.ok(a.kieu === "s" || b.kieu === "s" || a.ngang === b.ngang); ra[n.t] = { orb: a.kieu + "–" + b.kieu, kieu: a.kieu === "p" && b.kieu === "p" && !a.ngang ? "bên" : "trục" }; });
  assert.equal(orb.length, 2 * N.length, at + ": orbital nào cũng thuộc một kiểu"); chuHinh(svg, at);
  return ra;
};
/* Công thức H, C, N thẳng hàng: gạch nối ink giữa hai chữ là các cặp electron dùng chung, cặp chấm cạnh một chữ là cặp electron chưa liên kết. Trả về
   mỗi nhãn “(k)”: số gạch H–C, C–N, số electron chưa liên kết của C, N. */
const docLewis = (svg, at) => {
  const T = texts(svg), L = tags(svg, "line").map(ends), D = tags(svg, "circle").map((c) => [+c.cx, +c.cy]), ra = {}; let gach = 0, cham = 0;
  nhanSo(svg).forEach((n) => { const X = Object.fromEntries(["H", "C", "N"].map((k) => { const t = T.filter((u) => u.t === k && Math.abs(u.at[1] - n.at[1]) < 3 && u.at[0] > n.at[0]).sort((a, b) => a.at[0] - b.at[0]); assert.ok(t.length >= 1, at + ": " + n.t + " thiếu " + k); return [k, [t[0].at[0], t[0].at[1] - 6]]; }));
    const noi = (a, b) => L.filter(([p, q]) => p[0] > X[a][0] && q[0] < X[b][0] && p[1] === q[1] && Math.abs(p[1] - X[a][1]) < 9).length, rieng = (k) => D.filter((p) => dist(p, X[k]) < 21).length;
    ra[n.t] = { HC: noi("H", "C"), CN: noi("C", "N"), C: rieng("C"), N: rieng("N") }; gach += ra[n.t].HC + ra[n.t].CN; cham += ra[n.t].C + ra[n.t].N; });
  assert.ok(gach === L.length && cham === D.length, at + ": gạch nối, chấm nào cũng thuộc một công thức"); chuHinh(svg, at);
  return ra;
};

/* ---------- hoá học: nguyên tử, bảng tuần hoàn, liên kết ---------- */
// "Fe₂(SO₄)₃" → { Fe: 2, S: 3, O: 12 }
const congThuc = (f) => {
  let i = 0;
  const doc = () => {
    const out = {};
    while (i < f.length && f[i] !== ")") {
      let part;
      if (f[i] === "(") { i++; part = doc(); assert.equal(f[i], ")", "thiếu ) trong " + f); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); assert.ok(m, "không đọc được công thức " + f); i += m[0].length; part = { [m[0]]: 1 }; }
      let k = ""; while (i < f.length && SUB.includes(f[i])) k += SUB.indexOf(f[i++]);
      Object.entries(part).forEach(([e, c]) => (out[e] = (out[e] || 0) + c * (k ? +k : 1)));
    }
    return out;
  };
  const r = doc(); assert.equal(i, f.length, "thừa chữ trong công thức " + f); return r;
};
const NTK = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Se: 79, Br: 80, Te: 128, I: 127 };
const KL = (f) => sum(Object.entries(congThuc(f)).map(([e, c]) => { assert.ok(e in NTK, "thiếu nguyên tử khối của " + e); return NTK[e] * c; }));
const LA_MA = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const KI_HIEU = " H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba".split(" ");
const Z_CUA = (k) => { const z = KI_HIEU.indexOf(k); assert.ok(z > 0, "không có nguyên tố " + k); return z; };
const TEN_NT = { hydrogen: "H", helium: "He", lithium: "Li", boron: "B", carbon: "C", nitrogen: "N", oxygen: "O", fluorine: "F", neon: "Ne", sodium: "Na", magnesium: "Mg", aluminium: "Al", silicon: "Si",
  phosphorus: "P", sulfur: "S", chlorine: "Cl", argon: "Ar", potassium: "K", calcium: "Ca", gallium: "Ga", selenium: "Se", bromine: "Br", krypton: "Kr", rubidium: "Rb", iodine: "I" };
// cấu hình electron của hạt có n electron: điền theo mức năng lượng (Cr, Cu chuyển một electron 4s sang 3d), viết theo thứ tự lớp
const PHAN_LOP = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s"], SUC = { s: 2, p: 6, d: 10 };
const cauHinh = (n) => { const r = {}; let c = n; PHAN_LOP.forEach((p) => { const k = Math.min(c, SUC[p[1]]); if (k > 0) r[p] = k; c -= k; }); assert.equal(c, 0, "chưa đủ phân lớp cho " + n + " electron"); if (n === 24 || n === 29) { r["4s"]--; r["3d"]++; } return r; };
const vietCH = (r) => Object.keys(r).sort((a, b) => a[0] - b[0] || "spd".indexOf(a[1]) - "spd".indexOf(b[1])).map((p) => p + [...String(r[p])].map((d) => SUP[+d]).join("")).join("");
const docThan = (z) => sum(Object.entries(cauHinh(z)).map(([p, k]) => { const o = SUC[p[1]] / 2; return k <= o ? k : 2 * o - k; }));
const lopNgoai = (z) => { const r = cauHinh(z), n = Math.max(...Object.keys(r).map((p) => +p[0])); return { n, e: sum(Object.keys(r).filter((p) => +p[0] === n).map((p) => r[p])) }; };
// vị trí: chu kì = số lớp electron; phân lớp điền cuối cùng là s, p thì nhóm A theo số electron lớp ngoài cùng (He ở nhóm VIIIA), là d thì
// nhóm B theo số electron ở phân lớp d sát ngoài cùng cộng phân lớp s ngoài cùng (8, 9, 10: VIIIB; 11, 12: IB, IIB)
const viTri = (z) => {
  const r = cauHinh(z), { n, e } = lopNgoai(z), cuoi = PHAN_LOP.filter((p) => r[p] || p === "3d" && (z === 24 || z === 29)).pop();
  if (cuoi[1] !== "d") return { o: z, ck: n, nhom: LA_MA[z === 2 ? 8 : e] + "A", khoi: z === 2 ? "s" : cuoi[1], ht: z === 2 ? 2 : e };
  const h = r[cuoi] + (r[n + "s"] || 0); return { o: z, ck: n, nhom: (h <= 7 ? LA_MA[h] : h <= 10 ? "VIII" : LA_MA[h - 10]) + "B", khoi: "d", ht: h };
};
const soNhom = (z) => LA_MA.indexOf(viTri(z).nhom.replace(/[AB]$/, ""));
const viTriChu = (z) => { const v = viTri(z); return `ô ${v.o}, chu kì ${v.ck}, nhóm ${v.nhom}`; };
// Bảng 6.2 (độ âm điện), Hình 6.2 (bán kính nguyên tử, pm), Bảng 12.2 (năng lượng liên kết, kJ/mol) của sách (đọc từ ảnh trang in 35, 37, 62)
const DO_AM_DIEN = { H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1, Br: 2.96, I: 2.66, Ba: 0.89 };
const BAN_KINH = { Li: 152, Be: 112, B: 85, C: 77, N: 75, O: 73, F: 72, Na: 186, Mg: 160, Al: 143, Si: 118, P: 110, S: 103, Cl: 100, K: 227, Ca: 197, Br: 114, Rb: 248, I: 133 };
const NANG_LUONG = { "H–F": 569, "H–Cl": 432, "H–Br": 366, "H–I": 299, "C–C": 346, "C–H": 418 };
// hiệu độ âm điện: dưới 0,4 cộng hoá trị không phân cực; từ 0,4 đến dưới 1,7 cộng hoá trị phân cực; từ 1,7 ion (cách phân loại của sách, tr. 57)
const hieu = (a, b) => { assert.ok(a in DO_AM_DIEN && b in DO_AM_DIEN, "thiếu độ âm điện của " + a + ", " + b); return Math.abs(DO_AM_DIEN[a] - DO_AM_DIEN[b]); };
const loaiLK = (a, b) => (hieu(a, b) < 0.4 - 1e-9 ? "cộng hoá trị không phân cực" : hieu(a, b) < 1.7 - 1e-9 ? "cộng hoá trị phân cực" : "ion");
// điện tích ion bền của nguyên tố nhóm A: kim loại nhóm IA–IIIA nhường hết electron hoá trị; phi kim nhóm VA–VIIA nhận cho đủ 8
const dienTichIon = (z) => { const n = soNhom(z); assert.ok(/A$/.test(viTri(z).nhom) && n !== 4 && n !== 8, "nguyên tố Z = " + z + " không tạo ion một nguyên tử thường gặp"); return n <= 3 ? n : n - 8; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a), duoi = (k) => (k > 1 ? [...String(k)].map((c) => SUB[+c]).join("") : "");
const ctIon = (kl, pk, x = KI_HIEU[kl], y = KI_HIEU[pk]) => { const a = dienTichIon(kl), b = -dienTichIon(pk), g = gcd(a, b); assert.ok(a > 0 && b > 0); return x + duoi(b / g) + y + duoi(a / g); };
// oxide, hydroxide ứng với hoá trị cao nhất (bằng số thứ tự nhóm A)
const oxideCao = (z) => { const n = soNhom(z), k = KI_HIEU[z]; return n % 2 ? k + "₂O" + duoi(n) : k + "O" + duoi(n / 2); };
const HYDROXIDE = { Na: "NaOH", Mg: "Mg(OH)₂", Al: "Al(OH)₃", Si: "H₂SiO₃", P: "H₃PO₄", S: "H₂SO₄", Cl: "HClO₄" };
/* Công thức cấu tạo viết gọn (“CH₂=CH–C≡N”, “(NH₂)₂C=O”, “CH₃–O–CH₃”, “CH₃–OH”): mỗi nguyên tử nặng kèm số H của nó, nét “–”, “=”, “≡” là
   liên kết đơn, đôi, ba, hai nguyên tử viết liền là liên kết đơn, nhánh trong ngoặc gắn với nguyên tử đứng ngay sau. Kiểm tra hoá trị của từng
   nguyên tử (C 4, N 3, O và S 2, H và halogen 1); trả về số liên kết σ, π, số cặp electron dùng chung, số liên kết từng loại, có H gắn với N,
   O, F hay không. */
const HOA_TRI = { H: 1, C: 4, N: 3, P: 3, O: 2, S: 2, F: 1, Cl: 1, Br: 1, I: 1 }, BAC = { "–": 1, "=": 2, "≡": 3 };
const cauTao = (f) => {
  const A = [], LK = []; let i = 0, truoc = null, bac = 1, cho = [];
  const noi = (a, b, k) => { LK.push([a, b, k]); a.v += k; b.v += k; };
  const nguyenTu = (m) => { const a = { e: m[1], h: m[2] ? (m[3] ? SUB.indexOf(m[3]) : 1) : 0 }; a.v = a.h; A.push(a); return a; };
  while (i < f.length) {
    let m;
    if ((m = /^\(([A-Z][a-z]?)(H)?([₂₃₄])?\)([₂₃])?/.exec(f.slice(i)))) for (let t = 0; t < (m[4] ? SUB.indexOf(m[4]) : 1); t++) cho.push(nguyenTu(m));
    else if (f[i] in BAC) { bac = BAC[f[i]]; i++; continue; }
    else if ((m = /^(H)(?!e|g)|^([A-Z][a-z]?)/.exec(f.slice(i)))) { m = m[1] ? [m[0], "H"] : /^([A-Z][a-z]?)(H)?([₂₃₄])?/.exec(f.slice(i)); const a = nguyenTu(m); cho.forEach((b) => noi(b, a, 1)); cho = []; if (truoc) noi(truoc, a, bac); truoc = a; bac = 1; }
    else assert.fail("không đọc được công thức cấu tạo " + f);
    i += m[0].length;
  }
  A.forEach((a) => assert.equal(a.v, HOA_TRI[a.e], "hoá trị của " + a.e + " trong " + f)); assert.ok(!cho.length);
  const h = sum(A.map((a) => a.h)), loai = {}; A.forEach((a) => a.h && (loai[a.e + "–H"] = (loai[a.e + "–H"] || 0) + a.h));
  LK.forEach(([a, b, k]) => { const t = [a.e, b.e].join(Object.keys(BAC)[k - 1]); loai[t] = (loai[t] || 0) + 1; });
  const dem = {}; A.forEach((a) => { dem[a.e] = (dem[a.e] || 0) + 1; if (a.h) dem.H = (dem.H || 0) + a.h; });
  return { sigma: h + LK.length, pi: sum(LK.map((l) => l[2] - 1)), cap: h + sum(LK.map((l) => l[2])), loai, dem, lkH: A.some((a) => "NOF".includes(a.e) && (a.h > 0 || LK.some(([x, y]) => (x === a && y.e === "H") || (y === a && x.e === "H")))) };
};
// công thức cấu tạo của các chất trong câu chỉ ghi công thức phân tử; số nguyên tử mỗi loại phải khớp
const CAU_TAO = { "CH₃OH": "CH₃–OH", "CH₃F": "CH₃–F", "H₂O₂": "H–O–O–H", "N₂H₄": "NH₂–NH₂", "PH₃": "PH₃", "C₂H₆": "CH₃–CH₃", HF: "H–F", HCl: "H–Cl", HBr: "H–Br", "CH₄": "CH₄", "C₂H₂": "CH≡CH", "C₂H₄": "CH₂=CH₂", "CO₂": "O=C=O", "Cl₂": "Cl–Cl",
  "NH₃": "NH₃", "H₂O": "H–O–H", "H₂S": "H–S–H" };
const cauTaoCua = (f) => { const c = cauTao(CAU_TAO[f] || assert.fail("chưa có công thức cấu tạo của " + f)); assert.deepEqual(Object.entries(c.dem).sort(), Object.entries(congThuc(f)).sort(), "công thức cấu tạo của " + f); return c; };
// nguyên tử khối đề cho: “(Cho O = 16.)” phải đúng bảng
const ntDe = (q) => { const m = /\(Cho ([^)]*?)\.\)/.exec(q.q); assert.ok(m, "đề cho nguyên tử khối"); const nt = {}; [...m[1].matchAll(/([A-Z][a-z]?) = (\d+(?:,\d+)?)/g)].forEach((k) => { nt[k[1]] = val(k[2]); assert.equal(nt[k[1]], NTK[k[1]], "nguyên tử khối của " + k[1]); }); return nt; };
const soTren = (s) => +[...s].map((c) => SUP.indexOf(c)).join("");

/* ---------- các câu cần tính ----------
   id: nguồn của câu (vl1, vl2, hh1, hh2: đề 1, đề 2 của môn; vlr, hhr: câu riêng của đề ngẫu nhiên); has: đoạn chữ của đề; right(q): đáp án
   tính bằng code (câu đúng/sai 4 ý: mảng 4 ý); essay(q): câu tự luận so với thang chấm và đáp số. */
const CHECKS = [
  /* ----- Vật lí, Đề 1 ----- */
  { id: "vl1", has: "khối lượng riêng của một vật nhỏ bằng kim loại", right: (q) => {
    const [m, dm] = so(q.q, "m = # ± # (g)"), [V, dV] = so(q.q, "V = # ± # (cm³)"), [D] = so(q.q, "D = # g/cm³"); assert.ok(gan(D, m / V), "giá trị D ghi trong đề"); return D * (dm / m + dV / V); } },
  { id: "vl1", has: "chạy đúng một vòng sân", right: (q) => { const [s] = so(q.q, "mỗi vòng dài # m"); return "0 và " + vn(s) + " m"; } },
  { id: "vl1", has: "Một robot chuyển hàng chạy trên lối đi thẳng", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị d–t"); assert.ok(g.x === "t (s)" && g.y === "d (m)", "trục t (s), d (m)");
    const [t1, v1] = so(q.o[0], "Trong # s đầu, vận tốc của robot bằng # m/s"), [t2, t3, t1b] = so(q.o[1], "Từ giây # đến giây #, robot chạy chậm hơn so với # s đầu");
    const [t4, t5, v3] = so(q.o[2], "Từ giây # đến giây #, robot chạy ngược lại với tốc độ # m/s"), [t6, s] = so(q.o[3], "Sau # s, robot về chỗ xuất phát và đã đi quãng đường # m");
    return [gan(doDoc(g.net, 0, t1), v1), Math.abs(doDoc(g.net, t2, t3)) < Math.abs(doDoc(g.net, 0, t1b)), gan(-doDoc(g.net, t4, t5), v3), Math.abs(tai(g.net, t6)) < 1e-6 && gan(quangDuong(g.net, 0, t6), s)]; } },
  { id: "vl1", has: "Một máy bay không người lái đang chụp ảnh", right: (q) => {
    const [u] = so(q.q, "luôn hướng về phía đông với vận tốc # m/s so với không khí"), [w] = so(q.q, "về hướng bắc với vận tốc # m/s so với mặt đất"), [t] = so(q.q, "Sau # s"); return Math.hypot(u, w) * t; } },
  { id: "vl1", has: "một thang máy đang chở khách đi lên", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị v–t của thang máy"); assert.ok(g.x === "t (s)" && g.y === "v (m/s)", "trục t (s), v (m/s)"); const cuoi = g.net[g.net.length - 1][0];
    const [t1, a1] = so(q.o[0], "Trong # s đầu, gia tốc của thang máy bằng # m/s²"), [t2, t3] = so(q.o[1], "Từ giây thứ # đến giây thứ #, thang máy đứng yên"), [t4, s] = so(q.o[2], "Trong # s đầu, thang máy đi lên được # m"), [t5, a2] = so(q.o[3], "Trong # s cuối, gia tốc của thang máy có độ lớn # m/s²");
    assert.ok(tai(g.net, cuoi) === 0 && g.net.every((p) => p[1] >= 0), "thang máy chỉ đi lên rồi dừng");
    return [gan(doDoc(g.net, 0, t1), a1), doDoc(g.net, t2, t3) === 0 && tai(g.net, t2) === 0, gan(dienTich(g.net, 0, t4), s), gan(-doDoc(g.net, cuoi - t5, cuoi), a2)]; } },
  { id: "vl1", has: "cây đổ chắn đường", right: (q) => { const [v] = so(q.q, "tốc độ # km/h"), [t] = so(q.q, "mất # s để phản xạ"), [a] = so(q.q, "gia tốc có độ lớn # m/s²"), v0 = v / 3.6; return v0 * t + v0 ** 2 / (2 * a); } },
  { id: "vl1", has: "ra khỏi mép một chiếc bàn", right: (q) => { const [h] = so(q.q, "chiếc bàn cao # m"), [L] = so(q.q, "từ mép bàn đến điểm viên bi chạm sàn là # m"); return L / Math.sqrt((2 * h) / G(q)); } },
  { id: "vl1", has: "cùng đẩy một chiếc tủ về một phía", right: (q) => { const [a, b] = so(q.q, "với các lực # N và # N"); assert.deepEqual(q.o.slice(1, 3), [vn(a - b) + " N", vn((a + b) / 2) + " N"]); return vn(a + b) + " N"; } },
  { id: "vl1", has: "mái chèo đẩy nước về phía sau", right: (q) => { const [F] = so(q.q, "bằng một lực # N"); return vn(F) + " N, hướng về phía trước"; } },
  { id: "vl1", has: "Hai xe đang đứng yên trên mặt đường nằm ngang", right: (q) => {
    const [mA, mB] = so(q.q, "xe A khối lượng # kg, xe B khối lượng # kg"), [F] = so(q.q, "bằng một lực nằm ngang # N"), [aA] = so(q.o[1], "Gia tốc của xe A bằng # m/s²"), [t, v] = so(q.o[3], "Sau # s kể từ lúc bắt đầu kéo, xe B đạt tốc độ # m/s");
    coY(q, 0, /^Hai xe có gia tốc bằng nhau/); coY(q, 2, /^Xe B có mức quán tính lớn hơn xe A\.$/); return [F / mA === F / mB, gan(F / mA, aA), mB > mA, gan((F / mB) * t, v)]; } },
  { id: "vl1", has: "kéo một chiếc vòng nhỏ O bằng hai lực", right: (q) => {
    const F = docHaiLuc(q.svg, "hai lực trên lưới"), [k] = so(q.q, "cạnh mỗi ô vuông ứng với # N"), tong = [0, 1].map((i) => k * (F["F₁"][i] + F["F₂"][i])), [a, b] = [F["F₁"], F["F₂"]].map((v) => k * Math.hypot(...v));
    assert.deepEqual(q.o.slice(1, 3), [vn(a + b) + " N", vn(a - b) + " N"]); return vn(Math.hypot(...tong)) + " N"; } },
  { id: "vl1", has: "tài xế hãm phanh; xe chuyển động chậm dần đều", essay: (q) => {
    const [m] = so(q.q, "khối lượng # kg"), [v] = so(q.q, "tốc độ # km/h"), [t] = so(q.q, "dừng lại sau # s"), [them] = so(q.q, "chở thêm # kg hàng"), v0 = v / 3.6, a = -v0 / t, s = v0 * t + 0.5 * a * t * t, F = m * -a, t2 = v0 / (F / (m + them));
    coThang(q, vn(v) + " km/h = " + vn(v0) + " m/s", "= " + vn(a) + " m/s²", "= " + vn(s) + " m", "= " + vn(F) + " N", vn(m + them) + " kg", "= " + vn(t2) + " s"); coDapSo(q, "a) " + vn(a) + " m/s²", "b) " + vn(s) + " m", "c) " + vn(F) + " N", "d) " + vn(t2) + " s"); } },
  { id: "vl1", has: "một người nhảy dù trong lúc chưa mở dù", right: (q) => {
    const g = docLuoi(q.svg, "đồ thị v–t của người nhảy dù"), [t] = so(q.q, "Kể từ giây thứ #"), cuoi = g.net[g.net.length - 1][0]; assert.ok(/chiều dương hướng xuống/.test(q.q) && g.y === "v (m/s)");
    const truoc = g.net.filter((p) => p[0] <= t); assert.ok(truoc.slice(1).every((p, i) => p[1] > truoc[i][1]) && truoc.slice(2).every((p, i) => (p[1] - truoc[i + 1][1]) / (p[0] - truoc[i + 1][0]) < (truoc[i + 1][1] - truoc[i][1]) / (truoc[i + 1][0] - truoc[i][0])), "trước đó vận tốc tăng, gia tốc giảm dần");
    assert.ok(Math.abs(truoc[1][1] / truoc[1][0] - 9.8) < 1e-6, "giây đầu gần như rơi tự do"); coX(q, vn(tai(g.net, t)) + " m/s"); return doDoc(g.net, t, cuoi) === 0 ? "bằng trọng lượng của người đó" : null; } },
  { id: "vl1", has: "Hai vật A và B được treo nối tiếp", right: (q) => { const d = docTreo(q.svg, "hai vật treo"), k = /Lực căng của dây (\(\d\))/.exec(q.q)[1]; assert.deepEqual(d["(1)"].map((v) => v.ten), ["A", "B"]); return sum(d[k].map((v) => v.m)) * G(q); } },
  { id: "vl1", has: "Một chiếc máy giặt có trọng lượng", right: (q) => {
    const [P] = so(q.q, "có trọng lượng # N đặt trên sàn nằm ngang"), [Fm] = so(q.q, "độ lớn cực đại # N"), [mu] = so(q.q, "hệ số ma sát trượt là #"), [F1] = so(q.o[0], "Đẩy bằng lực nằm ngang # N thì máy giặt vẫn đứng yên"), [F2, f2] = so(q.o[1], "Đẩy bằng lực nằm ngang # N thì lực ma sát nghỉ có độ lớn # N"), [f3] = so(q.o[2], "Khi không ai đẩy, lực ma sát nghỉ tác dụng lên máy vẫn là # N"), [f4] = so(q.o[3], "Khi máy giặt trượt dưới lực đẩy nằm ngang, lực ma sát trượt có độ lớn # N");
    return [F1 <= Fm, F2 <= Fm && f2 === F2, f3 === 0, gan(mu * P, f4)]; } },
  { id: "vl1", has: "Một kiện hàng 40 kg đang nằm yên", right: (q) => { const [m] = so(q.q, "kiện hàng # kg"), [F] = so(q.q, "không đổi # N"), [t, s] = so(q.q, "sau # s kiện hàng trượt được # m"); return (F - (m * 2 * s) / t ** 2) / (m * G(q)); } },
  { id: "vl1", has: "tấm ván đặt nghiêng", right: (q) => { const [a] = so(q.q, "đặt nghiêng #° so với phương ngang"); assert.ok(/trượt thẳng đều xuống/.test(q.q)); return Math.tan(rad(a)); } },

  /* ----- Vật lí, Đề 2 ----- */
  { id: "vl2", has: "lắp mạch điện với bộ nguồn trong phòng thực hành", right: (q) => { const [U1, U2] = so(q.o[0], "ghi # V vào ổ điện # V"); // quy tắc an toàn điện của Bài 2: đúng điện áp ghi trên thiết bị; ngắt nguồn rồi mới tháo; giáo viên kiểm tra rồi mới bật; không dội nước vào thiết bị điện
    return [U1 === U2, /^Tắt công tắc của bộ nguồn rồi mới tháo/.test(q.o[1]), /^Nhờ giáo viên kiểm tra mạch đã lắp trước khi bật/.test(q.o[2]), !/dội/.test(q.o[3])]; } },
  { id: "vl2", has: "đo chiều dài một chiếc bút chì bốn lần", right: (q) => {
    const [dc] = so(q.q, "độ chia nhỏ nhất # mm"), L = [...q.q.matchAll(/(\d+,\d) cm/g)].map((m) => val(m[1])), tb = sum(L) / L.length, ng = sum(L.map((x) => Math.abs(x - tb))) / L.length; assert.ok(L.length === 4 && /nửa độ chia nhỏ nhất/.test(q.q));
    coX(q, "trung bình: " + vn(tb) + " cm", "trung bình " + vn(ng) + " cm", "sai số tuyệt đối " + vn(ng + dc / 20) + " cm"); return ((ng + dc / 20) / tb) * 100; } },
  { id: "vl2", has: "từ nhà tới hiệu sách", right: (q) => { const [a] = so(q.q, "đi bộ # m từ nhà"), [b] = so(q.q, "quay lại # m trên chính con đường thẳng"), [t] = so(q.q, "hết # s"); return (a - b) / t; } },
  { id: "vl2", has: "Lối đi bộ tự động", right: (q) => { const [L, v] = so(q.q, "dài # m, chạy đều với tốc độ # m/s so với sàn"), [u] = so(q.q, "cùng chiều băng với tốc độ # m/s so với băng"); return L / v - L / (v + u); } },
  { id: "vl2", has: "một chiếc xe đua chạy trên đường thẳng lại tăng thêm", right: (q) => { const [a] = so(q.q, "tăng thêm # m/s"); assert.ok(/^Cứ sau mỗi giây/.test(q.q)); return "gia tốc của xe là " + vn(a) + " m/s²"; } },
  { id: "vl2", has: "thả một viên bi thép cho rơi tự do", right: (q) => {
    const [h] = so(q.q, "Từ độ cao # m"), g = G(q), [t] = so(q.o[0], "chạm đất sau # s"), [v] = so(q.o[1], "tốc độ # m/s"), [s1] = so(q.o[2], "Trong giây đầu tiên, viên bi rơi được # m"), [t2, con] = so(q.o[3], "Sau # s, viên bi còn cách mặt đất # m");
    return [gan(Math.sqrt((2 * h) / g), t), gan(Math.sqrt(2 * g * h), v), gan(g / 2, s1), gan(h - 0.5 * g * t2 ** 2, con)]; } },
  { id: "vl2", has: "Một tàu điện rời ga", right: (q) => { const [s, v] = so(q.q, "khi đi được # m thì đạt tốc độ # km/h"); return (2 * s) / (v / 3.6); } },
  { id: "vl2", has: "Một vòi chữa cháy", right: (q) => { const [v, a] = so(q.q, "tốc độ ban đầu # m/s, hướng lên và hợp với phương ngang góc #°"); return (v * Math.sin(rad(a))) ** 2 / (2 * G(q)); } },
  { id: "vl2", has: "đi giày trượt, đang đứng yên đối diện nhau", right: (q) => {
    const [m1, m2] = so(q.q, "An (# kg) và Bình (# kg)"), [F] = so(q.q, "An đẩy Bình bằng một lực # N"), [f] = so(q.o[0], "Bình cũng đẩy An bằng một lực có độ lớn # N"), [a] = so(q.o[2], "gia tốc của Bình có độ lớn # m/s²");
    coY(q, 1, /^Hai lực này cân bằng nhau/); coY(q, 3, /hai bạn có gia tốc cùng độ lớn\.$/); return [f === F, false, gan(F / m2, a), m1 === m2]; } }, // hai lực đặt lên hai người khác nhau: không cân bằng nhau
  { id: "vl2", has: "kéo một chiếc xe trượt bằng lực", right: (q) => { const [F, a] = so(q.q, "bằng lực # N chếch lên trên, hợp với phương ngang góc #°"); return F * Math.sin(rad(a)); } },
  { id: "vl2", has: "Một chiếc đèn trang trí", essay: (q) => {
    const [m] = so(q.q, "khối lượng # kg"), [goc] = so(q.q, "hợp với nhau góc #°"), P = m * G(q), T = P / (2 * Math.cos(rad(goc / 2))), T2 = P / (2 * Math.cos(rad(goc / 2 + 10))); assert.ok(T2 > T, "góc lớn hơn thì lực căng lớn hơn");
    coThang(q, "= " + vn(P) + " N, hướng thẳng đứng lên", "T = " + vn(T) + " N", "Lực căng tăng", "hợp lực của ba lực bằng 0"); coDapSo(q, "b) " + vn(P) + " N", "c) " + vn(T) + " N", "d) tăng"); } },
  { id: "vl2", has: "Một cần cẩu dùng dây cáp", right: (q) => {
    const [m] = so(q.q, "khối bê tông # kg"), P = m * G(q), [T1] = so(q.o[0], "được kéo lên đều, lực căng dây lớn hơn # N"), [a, T2] = so(q.o[1], "đi lên nhanh dần với gia tốc # m/s², lực căng dây là # N"), [T3] = so(q.o[2], "treo đứng yên trên không, lực căng dây bằng #"), [T4] = so(q.o[3], "đi xuống nhanh dần, lực căng dây nhỏ hơn # N");
    return [P > T1, gan(P + m * a, T2), T3 === P, T4 === P]; } }, // đi xuống nhanh dần: gia tốc hướng xuống nên lực căng nhỏ hơn trọng lượng P
  { id: "vl2", has: "mũi tên nào biểu diễn thành phần của trọng lực", right: (q) => {
    const h = docNghieng(q.svg, "mặt phẳng nghiêng"), tim = (k) => Object.keys(h.mui).find((n) => h.mui[n].huong === k), P = h.mui[tim("thẳng đứng xuống")].dai;
    assert.ok(Math.abs(h.mui[tim("dọc dốc đi xuống")].dai - P * Math.sin(h.goc)) < 0.1 && Math.abs(h.mui[tim("vuông góc ép vào dốc")].dai - P * Math.cos(h.goc)) < 0.1, "hai thành phần của trọng lực đúng độ dài"); assert.ok(Math.abs(h.mui[tim("vuông góc ra khỏi dốc")].dai - P * Math.cos(h.goc)) < 0.1, "phản lực cân bằng với thành phần ép vào dốc");
    coX(q, "Mũi tên " + tim("thẳng đứng xuống") + " là trọng lực", tim("dọc dốc đi xuống") + " song song với mặt dốc", tim("vuông góc ép vào dốc") + " vuông góc với mặt dốc", "Mũi tên " + tim("vuông góc ra khỏi dốc") + " là phản lực"); return "Mũi tên " + tim("dọc dốc đi xuống"); } },
  { id: "vl2", has: "kéo đều một chiếc xe trượt chở hàng", right: (q) => { const [F] = so(q.q, "dùng lực # N theo phương ngang"), [m] = so(q.q, "khối lượng tổng cộng # kg"); return F / (m * G(q)); } },
  { id: "vl2", has: "bánh ô tô bị khoá", right: (q) => { const [k, u] = so(q.q, "là # khi đường khô và # khi đường ướt"), [v] = so(q.q, "tốc độ # km/h"), s = (mu) => (v / 3.6) ** 2 / (2 * mu * G(q)); return s(u) - s(k); } },
  { id: "vl2", has: "chỉ chịu được lực căng tối đa", right: (q) => { const [T] = so(q.q, "tối đa # N"), [m] = so(q.q, "một xô cát # kg"); return T / m - G(q); } },

  /* ----- Vật lí, câu riêng ----- */
  { id: "vlr", has: "Đo nhiều lần chiều dài một tấm ván", right: (q) => { const [x, d] = so(q.q, "giá trị trung bình # cm và sai số tuyệt đối # cm"), k = (vn(d).split(",")[1] || "").length; return `(${vn(x, k)} ± ${vn(d)}) cm`; } },
  { id: "vlr", has: "cạnh của một khối gỗ hình lập phương", right: (q) => { const [a, d] = so(q.q, "a = # ± # (cm)"); assert.ok(/V = a³/.test(q.q)); return ((3 * d) / a) * 100; } },
  { id: "vlr", has: "Bạn Nam đạp xe thẳng về phía đông", right: (q) => {
    const [a, t1] = so(q.q, "phía đông # km hết # phút"), [b, t2] = so(q.q, "phía bắc # km hết # phút"), [s] = so(q.o[0], "Quãng đường Nam đi được là # km"), [d] = so(q.o[1], "có độ lớn # km"), [g] = so(q.o[3], "lệch đúng #° so với hướng đông"); coY(q, 2, /^Tốc độ trung bình của Nam lớn hơn độ lớn vận tốc trung bình\.$/);
    coX(q, "khoảng " + Math.round((Math.atan2(b, a) * 180) / Math.PI) + "°"); return [gan(a + b, s), gan(Math.hypot(a, b), d), (a + b) / (t1 + t2) > Math.hypot(a, b) / (t1 + t2), gan((Math.atan2(b, a) * 180) / Math.PI, g)]; } },
  { id: "vlr", has: "Một quả cầu nhỏ được ném ngang từ O", right: (q) => {
    const P = docNem(q.svg, "ném ngang"), v0 = P[1][0], g = 2 * P[1][1]; Object.entries(P).forEach(([t, [x, y]]) => assert.ok(Math.abs(x - v0 * t) < 0.05 && Math.abs(y - 0.5 * g * t * t) < 0.05, "các chấm theo đúng công thức ném ngang")); assert.ok(gan(g, 10, 1e-3), "hình vẽ với g = 10 m/s²");
    const [v] = so(q.o[0], "vận tốc ban đầu # m/s"), [y3] = so(q.o[1], "Trong giây thứ ba, quả cầu rơi xuống thêm # m"), [a] = so(q.o[2], "nhanh dần đều với gia tốc # m/s²"), [t, y] = so(q.o[3], "vận tốc lớn gấp đôi thì sau # s, quả cầu vẫn thấp hơn O # m");
    return [gan(v0, v, 1e-3), gan(P[3][1] - P[2][1], y3, 1e-3), gan(g, a, 1e-3), gan(P[t][1], y, 1e-3)]; } },
  { id: "vlr", has: "Một viên gạch rơi tự do từ mái", right: (q) => { const g = G(q), [s] = so(q.q, "rơi được # m"), t = s / g + 0.5; assert.ok(t > 1); return 0.5 * g * t * t; } },
  { id: "vlr", has: "Đầu máy kéo một đoàn tàu", right: (q) => { const [m] = so(q.q, "tổng khối lượng # tấn"), [F, Fc] = so(q.q, "lực kéo # N; các lực cản tổng cộng # N"), [t] = so(q.q, "Sau # s"); return ((F - Fc) / (m * 1000)) * t * 3.6; } },
  { id: "vlr", has: "một xe đẩy khi chưa có hàng", right: (q) => { const [a1] = so(q.q, "thu được gia tốc # m/s²"), [m, a2] = so(q.q, "chở thêm # kg hàng, gia tốc chỉ còn # m/s²"); return (m * a2) / (a1 - a2); } },

  /* ----- Hoá học, Đề 1 ----- */
  { id: "hh1", has: "lớp electron đầu tiên có phân lớp d", right: (q) => { const n = [1, 2, 3, 4].find((k) => k > 2), LOP = "KLMN"; q.o.forEach((o) => { const m = /^lớp ([KLMN]) \(n = (\d)\)$/.exec(o); assert.equal(LOP[+m[2] - 1], m[1]); }); return `lớp ${LOP[n - 1]} (n = ${n})`; } }, // lớp n có các phân lớp l = 0 … n − 1, d là l = 2
  { id: "hh1", has: "có hai electron ở phân lớp 2p", right: (q) => { const [z] = so(q.q, "(Z = #)"), h = docOrbital(q.svg, "ô orbital"), k = cauHinh(z)["2p"], d = Object.keys(h).filter((n) => coBan(h[n], k)); assert.ok(k === 2 && d.length === 1, "đúng một cách vẽ ở trạng thái cơ bản"); return "Cách " + d[0]; } },
  { id: "hh1", has: "Boron trong tự nhiên là hỗn hợp", right: (q) => { const A = [...q.q.matchAll(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)B/g)].map((m) => soTren(m[1])), [M] = so(q.q, "trung bình #. Lấy"), [N] = so(q.q, "Cứ # nguyên tử boron"); assert.deepEqual([A[0], A[1], A[2]], [10, 11, 10]); return ((A[1] - M) / (A[1] - A[0])) * N; } },
  { id: "hh1", has: "phần các nhóm A thuộc bốn chu kì đầu", right: (q) => {
    const h = docBang(q.svg, "phần bảng tuần hoàn"), Z = Object.fromEntries(Object.entries(h).map(([k, [ck, nhom]]) => [k, KI_HIEU.findIndex((s, z) => z > 0 && viTri(z).ck === ck && viTri(z).nhom === nhom)])), [e] = so(q.o[0], "Nguyên tử Y có # electron"), [l] = so(q.o[1], "Nguyên tử T chỉ có # lớp electron");
    assert.deepEqual(Object.keys(h).sort(), ["R", "T", "X", "Y"]); coY(q, 2, /^Nguyên tử X và nguyên tử R có cùng số lớp electron\.$/); coY(q, 3, /^R là nguyên tố s\.$/); coX(q, vietCH(cauHinh(Z.Y))); return [Z.Y === e, viTri(Z.T).ck === l, viTri(Z.X).ck === viTri(Z.R).ck, viTri(Z.R).khoi === "s"]; } },
  { id: "hh1", has: "Tổng số hiệu nguyên tử của hai nguyên tố", right: (q) => { const [S] = so(q.q, "Tổng số hiệu nguyên tử của hai nguyên tố là #"), r = []; for (let x = 3; x <= 10; x++) for (let y = 11; y <= 18; y++) if (x + y === S && viTri(x).nhom === viTri(y).nhom) r.push(y); assert.equal(r.length, 1, "đúng một cặp nguyên tố"); assert.ok(/X ở chu kì 2 còn Y ở chu kì 3/.test(q.q)); return r[0]; } },
  { id: "hh1", has: "bán kính nguyên tử của bốn kim loại nhóm IA", right: (q) => {
    const h = docCot(q.svg, "biểu đồ bán kính"); h.forEach(([k, r]) => assert.equal(r, BAN_KINH[k], "bán kính của " + k)); const Z = h.map(([k]) => Z_CUA(k)), tang = (f) => Z.slice(1).every((z, i) => f(z) > f(Z[i])); assert.ok(Z.every((z) => viTri(z).nhom === "IA") && h.slice(1).every((v, i) => v[1] > h[i][1]), "cùng nhóm IA, bán kính tăng dần");
    return tang((z) => viTri(z).ck) && new Set(Z.map((z) => viTri(z).ht)).size === 1 && tang((z) => z) ? "Số lớp electron tăng dần" : null; } },
  { id: "hh1", has: "chiều tính acid mạnh dần", right: () => ["Si", "P", "S"].sort((a, b) => Z_CUA(a) - Z_CUA(b)).map((k) => { assert.equal(viTri(Z_CUA(k)).ck, 3); return HYDROXIDE[k]; }).join(", ") },
  { id: "hh1", has: "có trong chất diệp lục của lá cây", essay: (q) => {
    const [x, y] = so(q.q, "Nguyên tố X (Z = #) có trong chất diệp lục của lá cây, nguyên tố Y (Z = #)"), kx = KI_HIEU[x], ky = KI_HIEU[y];
    coThang(q, `X: ${vietCH(cauHinh(x))}, ${viTriChu(x)}`, `Y: ${vietCH(cauHinh(y))}, ${viTriChu(y)}`, `Oxide cao nhất của X là ${oxideCao(x)} (basic oxide), của Y là ${oxideCao(y)} (acidic oxide)`, `${HYDROXIDE[kx]} và ${HYDROXIDE[ky]}`);
    assert.ok(DO_AM_DIEN[kx] < DO_AM_DIEN[ky] && BAN_KINH[kx] > BAN_KINH[ky], "X có độ âm điện nhỏ hơn, bán kính lớn hơn Y"); coThang(q, "X có độ âm điện nhỏ hơn Y, còn bán kính thì lớn hơn", `dung dịch ${HYDROXIDE[ky]} là acid nên làm quỳ tím hoá đỏ`);
    coDapSo(q, `${oxideCao(x)}, ${oxideCao(y)}`, `${HYDROXIDE[kx]}, ${HYDROXIDE[ky]}`, `${HYDROXIDE[ky]} làm quỳ tím hoá đỏ`); } },
  { id: "hh1", has: "Cation nào sau đây có cấu hình electron giống nguyên tử neon", right: (q) => {
    const [ne] = so(q.q, "neon (Z = #)"), d = q.o.filter((o) => { const m = /^([A-Z][a-z]?)([²³]?)⁺ \(Z = (\d+)\)$/.exec(o), k = m[2] ? soTren(m[2]) : 1; assert.ok(Z_CUA(m[1]) === +m[3] && dienTichIon(+m[3]) === k, "điện tích, số hiệu của " + o); return +m[3] - k === ne; }); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Potassium chloride (KCl) là hợp chất ion", right: (q) => { assert.equal(loaiLK("K", "Cl"), "ion"); // hợp chất ion (Bài 11): chất rắn, khó nóng chảy; tinh thể khô không dẫn điện; nóng chảy hay tan trong nước thì dẫn điện nhờ các ion
    coY(q, 0, /^KCl là chất rắn ở nhiệt độ phòng và khó nóng chảy\.$/); coY(q, 1, /^Tinh thể KCl khô dẫn điện tốt/); coY(q, 2, /nóng chảy dẫn điện nhờ các electron/); coY(q, 3, /^Dung dịch KCl trong nước dẫn được điện\.$/); return [true, false, false, true]; } },
  { id: "hh1", has: "Nguyên tố X có Z = 19, nguyên tố Y có Z = 16", right: (q) => { const [x, y] = so(q.q, "X có Z = #, nguyên tố Y có Z = #"); assert.equal(loaiLK(KI_HIEU[x], KI_HIEU[y]), "ion"); coX(q, ctIon(x, y)); return ctIon(x, y, "X", "Y"); } },
  { id: "hh1", has: "Trong phân tử nước, các electron dùng chung", right: () => loaiLK("O", "H") },
  { id: "hh1", has: "bốn kiểu xen phủ của các orbital", right: (q) => { const h = docXenPhu(q.svg, "xen phủ"), d = Object.keys(h).filter((k) => h[k].kieu === "bên"); assert.ok(d.length === 1 && new Set(Object.values(h).map((v) => v.orb + v.kieu)).size === 4, "bốn kiểu khác nhau, một kiểu xen phủ bên"); return "Kiểu " + d[0]; } },
  { id: "hh1", has: "Carbon disulfide là một dung môi", right: (q) => {
    const f = /công thức cấu tạo ([A-Z=]+)\./.exec(q.q)[1], c = cauTao(f), [cC, cS] = so(q.q, "của C là #, của S là #"), [pi] = so(q.o[0], "tất cả # liên kết π"), [sg] = so(q.o[1], "có # liên kết σ"), [r] = so(q.o[2], "Mỗi nguyên tử S còn # cặp electron hoá trị chưa liên kết");
    assert.ok(cC === DO_AM_DIEN.C && cS === DO_AM_DIEN.S, "độ âm điện theo Bảng 6.2"); coY(q, 3, /^Các electron dùng chung giữa C và S hầu như không lệch về bên nào\.$/); return [c.pi === pi, c.sigma === sg, (viTri(16).ht - 2) / 2 === r, loaiLK("C", "S") === "cộng hoá trị không phân cực"]; } },
  { id: "hh1", has: "Acrylonitrile, chất dùng để sản xuất", right: (q) => { const c = cauTao(/công thức cấu tạo (\S+)\. /.exec(q.q)[1]); coX(q, c.pi + " liên kết π"); return c.sigma; } },
  { id: "hh1", has: "phá vỡ hết các liên kết trong 1 mol ethane", right: (q) => { const c = cauTao(/ethane \(([^)]+)\)/.exec(q.q)[1]), [E] = so(q.q, "cần # kJ"), [ch] = so(q.q, "năng lượng liên kết C–H là # kJ/mol"); assert.equal(ch, NANG_LUONG["C–H"]); const r = (E - c.loai["C–H"] * ch) / c.loai["C–C"]; assert.equal(r, NANG_LUONG["C–C"], "khớp Bảng 12.2"); return r; } },
  { id: "hh1", has: "hút nhau bằng liên kết hydrogen", right: (q) => { const d = q.o.filter((o) => cauTaoCua(o).lkH); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh1", has: "Bốn hợp chất H₂O, H₂S, H₂Se, H₂Te", right: (q) => {
    const C = /Bốn hợp chất ([^ ]+), ([^ ]+), ([^ ]+), ([^ ]+) của/.exec(q.q).slice(1), t = so(q.q, "lần lượt là # °C; # °C; # °C; # °C"), M = C.map(KL), [moc] = so(q.o[3], "thấp hơn # °C"); assert.ok(C.slice(1).every((c, i) => M[i + 1] > M[i]) && moc === t[1], "phân tử khối tăng dần từ H₂O đến H₂Te");
    coY(q, 0, /sôi ở nhiệt độ cao nhất vì phân tử H₂O nặng nhất\.$/); coY(q, 1, /^Liên kết hydrogen giữa các phân tử H₂S mạnh hơn/); coY(q, 2, /^Từ H₂S đến H₂Te, nhiệt độ sôi tăng vì tương tác van der Waals mạnh dần\.$/);
    return [t[0] === Math.max(...t) && M[0] === Math.max(...M), cauTaoCua("H₂S").lkH, t[1] < t[2] && t[2] < t[3], t[1] - (t[2] - t[1]) < moc]; } }, // không có liên kết hydrogen thì H₂O theo xu hướng của ba chất kia
  { id: "hh1", has: "các phân tử cùng loại tạo được liên kết hydrogen", right: (q) => { const ds = /Cho các chất: ([^.]+)\./.exec(q.q)[1].split(", "), d = ds.filter((f) => cauTaoCua(f).lkH); assert.equal(ds.length, 6); d.forEach((f) => coX(q, f)); return d.length; } },

  /* ----- Hoá học, Đề 2 ----- */
  { id: "hh2", has: "Iodine (Z = 53) là nguyên tố cần cho tuyến giáp", right: (q) => {
    const [z] = so(q.q, "Iodine (Z = #)"), [a, b] = [...new Set([...q.q.matchAll(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)I/g)].map((m) => soTren(m[1])))], [n] = so(q.o[0], "có # neutron"), them = /^So với ¹²⁷I, nguyên tử ¹³¹I có thêm (\d+) electron\.$/.exec(q.o[1]); assert.ok(a === 127 && b === 131 && them && +them[1] === b - a, "ý b nhầm electron với neutron");
    coY(q, 2, /^Hai hạt nhân ¹²⁷I và ¹³¹I mang điện tích như nhau\.$/); coY(q, 3, /^Nguyên tử ¹³¹I nặng hơn nguyên tử ¹²⁷I\.$/); return [a - z === n, false, true, b > a]; } }, // hai đồng vị cùng số proton nên cùng số electron, cùng điện tích hạt nhân
  { id: "hh2", has: "phổ khối lượng của silicon", right: (q) => { const V = docPho(q.svg, "phổ khối lượng"); assert.ok(V.every(([a]) => a >= Z_CUA("Si")) && V.length === 3); return sum(V.map(([a, p]) => a * p)) / 100; } },
  { id: "hh2", has: "Nguyên tố nào sau đây là nguyên tố s?", right: (q) => { const d = q.o.filter((o) => { const m = /^([A-Z][a-z]+) \(Z = (\d+)\)$/.exec(o); assert.equal(Z_CUA(TEN_NT[m[1].toLowerCase()]), +m[2]); return viTri(+m[2]).khoi === "s"; }); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh2", has: "hạt mang điện nhiều hơn hạt không mang điện", right: (q) => { const [S] = so(q.q, "gồm # hạt proton, neutron, electron"), [d] = so(q.q, "hạt mang điện nhiều hơn hạt không mang điện # hạt"), z = (S + d) / 4, n = S - 2 * z; assert.ok(Number.isInteger(z) && n >= z && n <= 1.5 * z, "số neutron hợp lí"); coX(q, "Z = " + z, "N = " + n, viTriChu(z)); return viTri(z).ht; } },
  { id: "hh2", has: "nguyên tố có tính kim loại mạnh nhất", right: (q) => { const [ck] = so(q.q, "Trong chu kì #"); assert.ok(q.o.every((o) => viTri(Z_CUA(TEN_NT[o])).ck === ck)); return q.o.slice().sort((a, b) => DO_AM_DIEN[TEN_NT[a]] - DO_AM_DIEN[TEN_NT[b]])[0]; } },
  { id: "hh2", has: "có oxide cao nhất lần lượt là", right: (q) => {
    const m = /Bốn nguyên tố ([A-Za-z, ]+) ở chu kì (\d) có oxide cao nhất lần lượt là ([^.]+)\./.exec(q.q), E = m[1].split(", "), O = m[3].split(", "); E.forEach((k, i) => { assert.equal(oxideCao(Z_CUA(k)), O[i]); assert.equal(viTri(Z_CUA(k)).ck, +m[2]); }); assert.ok(E.slice(1).every((k, i) => Z_CUA(k) > Z_CUA(E[i])));
    coY(q, 0, /^Hoà tan Na₂O vào nước thu được dung dịch làm quỳ tím hoá đỏ\.$/); coY(q, 1, /^Al₂O₃ phản ứng được cả với HCl lẫn với NaOH\.$/); coY(q, 2, /tính base của các oxide mạnh dần\.$/); coY(q, 3, /^P₂O₅ tác dụng với nước tạo thành H₃PO₄\.$/); coX(q, HYDROXIDE.Na); return [false, true, false, q.o[3].includes(HYDROXIDE.P)]; } }, // Bảng 7.2: Na₂O basic oxide, Al₂O₃ lưỡng tính, P₂O₅ acidic oxide; tính base giảm dần trong chu kì
  { id: "hh2", has: "R là một nguyên tố nhóm VIA", right: (q) => { const [p] = so(q.q, "chiếm #% khối lượng"), O = ntDe(q).O, n = LA_MA.indexOf(/nhóm ([IV]+)A/.exec(q.q)[1]) / 2; coX(q, "RO₃"); assert.equal(n, 3); const r = (p * n * O) / (100 - p); assert.ok(Object.entries(NTK).some(([k, v]) => v === r && viTri(Z_CUA(k)).nhom === "VIA")); return r; } },
  { id: "hh2", has: "hai lớp ion trong tinh thể muối", right: (q) => { const h = docHaiLop(q.svg, "hai lớp ion"); assert.ok(h.truoc.length === 3 && h.truoc.every((c) => c[0] !== c[1]), "trước khi gõ: ion trái dấu nằm đối diện"); return h.sau.length >= 2 && h.sau.every((c) => c[0] === c[1]) ? "Các ion cùng dấu nằm đối diện nhau nên đẩy nhau" : null; } },
  { id: "hh2", has: "Khoáng vật fluorite", right: (q) => {
    const [ca, f] = so(q.q, "Calcium có Z = #, fluorine có Z = #"), [n1] = so(q.o[0], "mỗi nguyên tử Ca nhường # electron"), ch = /cấu hình electron (\S+)\.$/.exec(q.o[1])[1], [n2] = so(q.o[2], "mỗi nguyên tử F nhận # electron"); assert.ok(q.q.includes("(" + ctIon(ca, f) + ")"), "công thức của muối");
    coY(q, 3, /số ion Ca²⁺ bằng số ion F⁻\.$/); const c = congThuc(ctIon(ca, f)); return [dienTichIon(ca) === n1, vietCH(cauHinh(f - dienTichIon(f))) === ch, -dienTichIon(f) === n2, c.Ca === c.F]; } },
  { id: "hh2", has: "Lithium (Z = 3) cháy trong oxygen", essay: (q) => {
    const [a, b] = so(q.q, "Lithium (Z = #) cháy trong oxygen (Z = #)"), KH = { 2: "helium", 10: "neon" }; assert.equal(loaiLK("Li", "O"), "ion");
    coThang(q, `Li: ${vietCH(cauHinh(a))}; O: ${vietCH(cauHinh(b))}`, `Li nhường ${dienTichIon(a)} electron`, `O nhận ${-dienTichIon(b)} electron`, ctIon(a, b), `Li⁺ (${a - dienTichIon(a)} electron) giống ${KH[a - dienTichIon(a)]}; O²⁻ (${b - dienTichIon(b)} electron) giống ${KH[b - dienTichIon(b)]}`, "khi nóng chảy thì dẫn điện"); coDapSo(q, ctIon(a, b), "helium, neon", "chất rắn, có dẫn điện khi nóng chảy"); } },
  { id: "hh2", has: "chứa một liên kết ba", right: (q) => { const d = q.o.filter((o) => Object.keys(cauTaoCua(o).loai).some((l) => l.includes("≡"))); assert.equal(d.length, 1); return d[0]; } },
  { id: "hh2", has: "Năng lượng liên kết H–F, H–Cl, H–Br, H–I", right: (q) => { const L = /liên kết ([^ ]+), ([^ ]+), ([^ ]+), ([^ ]+) lần lượt/.exec(q.q).slice(1), E = so(q.q, "lần lượt là #; #; #; # (kJ/mol)"); L.forEach((l, i) => assert.equal(E[i], NANG_LUONG[l], "năng lượng liên kết " + l)); return L[E.indexOf(Math.min(...E))].replace("–", ""); } },
  { id: "hh2", has: "Iodine (I₂) rất ít tan trong nước", right: () => loaiLK("I", "I").replace(/^c/, "C") },
  { id: "hh2", has: "Hydrogen cyanide (HCN)", right: (q) => {
    const h = docLewis(q.svg, "công thức Lewis"), e = viTri(1).ht + viTri(6).ht + viTri(7).ht, dung = Object.keys(h).filter((k) => { const c = h[k]; return 2 * (c.HC + c.CN) + c.C + c.N === e && 2 * c.HC === 2 && 2 * (c.HC + c.CN) + c.C === 8 && 2 * c.CN + c.N === 8; }); assert.equal(dung.length, 1, "đúng một công thức thoả mãn"); coX(q, "= " + e + " electron hoá trị"); return "Công thức " + dung[0]; } },
  { id: "hh2", has: "Dựa vào hiệu độ âm điện, mỗi ý sau", right: (q) => {
    const X = Object.fromEntries([...q.q.matchAll(/([A-Z][a-z]?) (\d,\d\d)/g)].map((m) => [m[1], val(m[2])])); Object.entries(X).forEach(([k, v]) => assert.equal(v, DO_AM_DIEN[k], "độ âm điện của " + k));
    coY(q, 0, /^Liên kết giữa K và F trong KF là liên kết ion\.$/); coY(q, 1, /^Liên kết P–H trong phân tử PH₃ không phân cực\.$/); coY(q, 2, /^Liên kết giữa S và O trong SO₂ là liên kết ion\.$/); coY(q, 3, /^Liên kết O–H phân cực, còn liên kết S–H được coi là không phân cực\.$/);
    return [loaiLK("K", "F") === "ion", loaiLK("P", "H") === "cộng hoá trị không phân cực", loaiLK("S", "O") === "ion", loaiLK("O", "H") === "cộng hoá trị phân cực" && loaiLK("S", "H") === "cộng hoá trị không phân cực"]; } },
  { id: "hh2", has: "Urea, chất có trong phân bón", right: (q) => cauTao(/công thức cấu tạo (\S+)\. /.exec(q.q)[1]).cap },
  { id: "hh2", has: "Phân tử ethanol (C₂H₅OH) và phân tử dimethyl ether", right: (q) => { const a = cauTao("CH₃–CH₂–OH"), b = cauTao(/ether \(([^)]+)\)/.exec(q.q)[1]); assert.ok(KL("C₂H₅OH") === KL("CH₃OCH₃") && a.dem.H === b.dem.H, "hai phân tử nặng như nhau"); return a.lkH && !b.lkH ? "các phân tử ethanol có liên kết hydrogen với nhau, dimethyl ether thì không" : null; } },

  /* ----- Hoá học, câu riêng ----- */
  { id: "hhr", has: "viết gọn là [Ne]3s²3p³", right: (q) => { const m = /\[Ne\]3s([⁰¹²³⁴⁵⁶⁷⁸⁹]+)3p([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(q.q); assert.equal(lopNgoai(10 + soTren(m[1]) + soTren(m[2])).e, soTren(m[1]) + soTren(m[2])); return vn(soTren(m[1]) + soTren(m[2])); } },
  { id: "hhr", has: "có nhiều electron độc thân nhất", right: (q) => { const D = q.o.map((o) => { const m = /^([A-Z][a-z]+) \(Z = (\d+)\)$/.exec(o); assert.equal(Z_CUA(TEN_NT[m[1].toLowerCase()]), +m[2]); return docThan(+m[2]); }), k = Math.max(...D); assert.equal(D.filter((d) => d === k).length, 1); return q.o[D.indexOf(k)]; } },
  { id: "hhr", has: "Trên các phân lớp p của nguyên tử X", right: (q) => { const [k] = so(q.q, "có tất cả # electron"), r = []; for (let z = 1; z <= 54; z++) if (sum(Object.entries(cauHinh(z)).filter(([p]) => p[1] === "p").map((p) => p[1])) === k) r.push(z); assert.equal(r.length, 1, "chỉ một nguyên tố"); coX(q, vietCH(cauHinh(r[0]))); return r[0]; } },
  { id: "hhr", has: "Nhóm VIIIB khác các nhóm B còn lại", right: (q) => { const c = ["Fe", "Co", "Ni"].map((k) => viTri(Z_CUA(k))); assert.ok(c.every((v) => v.nhom === "VIIIB" && v.ck === 4) && viTri(Z_CUA("Cu")).nhom === "IB" && viTri(Z_CUA("Mn")).nhom === "VIIB"); return "Gồm tới ba cột"; } },
  { id: "hhr", has: "Selenium, nguyên tố vi lượng", right: (q) => { const z = Z_CUA("Se"); assert.ok(q.q.includes("nhóm " + viTri(z).nhom)); return vn(viTri(z).ht); } },
  { id: "hhr", has: "gấp ba lần số lớp electron", right: (q) => { const [n] = so(q.q, "Nguyên tử X có # lớp electron"), r = []; for (let z = 1; z <= 54; z++) if (viTri(z).nhom.endsWith("A") && lopNgoai(z).n === n && lopNgoai(z).e === 3 * n) r.push(z); assert.equal(r.length, 1); coX(q, viTriChu(r[0]).replace(/^ô /, "ô số ")); return r[0]; } },
  { id: "hhr", has: "xếp theo thứ tự bán kính nguyên tử tăng dần", right: (q) => /Bốn nguyên tố ([A-Za-z, ]+) xếp/.exec(q.q)[1].split(", ").sort((a, b) => BAN_KINH[a] - BAN_KINH[b]).join(", ") },
  { id: "hhr", has: "Cho ba nguyên tố X (Z = 11), Y (Z = 19) và T (Z = 13)", right: (q) => {
    const [x, y, t] = so(q.q, "X (Z = #), Y (Z = #) và T (Z = #)"), chi = (z) => DO_AM_DIEN[KI_HIEU[z]], r = (z) => BAN_KINH[KI_HIEU[z]]; coY(q, 0, /^X và Y thuộc cùng một nhóm\.$/); coY(q, 1, /^Tính kim loại mạnh dần theo thứ tự T, X, Y\.$/); coY(q, 2, /nguyên tử Y có bán kính lớn nhất\.$/); coY(q, 3, /^Hydroxide của T có tính base mạnh hơn hydroxide của X\.$/);
    [x, y, t].forEach((z) => coX(q, `chu kì ${viTri(z).ck}, nhóm ${viTri(z).nhom}`)); coX(q, HYDROXIDE[KI_HIEU[x]], HYDROXIDE[KI_HIEU[t]]); return [viTri(x).nhom === viTri(y).nhom, chi(t) > chi(x) && chi(x) > chi(y), r(y) > r(x) && r(y) > r(t), soNhom(t) < soNhom(x)]; } }, // trong một chu kì, tính base của hydroxide giảm dần từ trái sang phải
  { id: "hhr", has: "Có bao nhiêu chất là hợp chất ion", right: (q) => { const ds = /Cho các chất: ([^.]+)\./.exec(q.q)[1].split(", "), d = ds.filter((f) => { const e = Object.keys(congThuc(f)); assert.equal(e.length, 2); return loaiLK(...e) === "ion"; }); assert.equal(ds.length, 7); d.forEach((f) => coX(q, f)); return d.length; } },
  { id: "hhr", has: "magnesium cháy hết trong oxygen", right: (q) => { const [m] = so(q.q, "Cho # g magnesium"); return (m / ntDe(q).Mg) * dienTichIon(Z_CUA("Mg")); } },
  { id: "hhr", has: "Bàn chân tắc kè", right: (q) => { // tương tác van der Waals (Bài 13): lực hút tĩnh điện yếu giữa các phân tử, không có electron dùng chung, không phá vỡ liên kết cộng hoá trị
    coY(q, 0, /góp chung electron/); coY(q, 1, /^Mỗi cặp phân tử chỉ hút nhau rất nhẹ, nhưng vô số cặp cùng hút/); coY(q, 2, /diện tích càng rộng thì tắc kè bám càng chắc\.$/); coY(q, 3, /phá vỡ các liên kết cộng hoá trị trong kính\.$/); return [false, true, true, false]; } },
];
/* ---------- chạy kiểm tra ---------- */
let n = 0;
const daKiem = new Set(), lamTron = (x, k) => Math.round(x * 10 ** k + 1e-9 * Math.sign(x)) / 10 ** k;
CHECKS.forEach((c) => {
  const m = MON.find((x) => c.id.startsWith(x.ki)), nguon = c.id.endsWith("r") ? m.pool.id : m.DE[+c.id.slice(2) - 1], cau = m.kho.filter((q) => q.q.includes(c.has));
  assert.equal(cau.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${cau.length}`);
  const q = cau[0], at = ten.get(q) + ": " + c.has;
  try {
    assert.equal(q.src, nguon, "câu nằm ở " + q.src);
    if (q.type === "essay") {
      assert.ok(c.essay, "tự luận cần kiểm tra thang chấm"); c.essay(q);
      assert.ok(q.rubric.every((r) => r.p > 0 && Number.isInteger(r.p * 4)) && sum(q.rubric.map((r) => r.p)) === 2, "thang chấm 2 điểm, mỗi ý chia hết cho 0,25");
    } else {
      assert.ok(c.right, "câu chấm tự động cần right"); const want = c.right(q);
      if (q.type === "num") {
        // câu dặn làm tròn: ans là số đã làm tròn, tol bằng nửa đơn vị làm tròn; câu khác: đáp án chính xác, không tol
        const lt = /Làm tròn kết quả đến (chữ số thập phân thứ nhất|chữ số thập phân thứ hai|hàng đơn vị)\./.exec(q.q);
        if (lt) { const k = { "chữ số thập phân thứ nhất": 1, "chữ số thập phân thứ hai": 2, "hàng đơn vị": 0 }[lt[1]]; assert.ok(gan(q.ans, lamTron(want, k)) && gan(q.tol, 10 ** -k / 2) && !gan(want, lamTron(want, k), 1e-6), "đáp án " + q.ans + " (tol " + q.tol + "), tính được " + want); }
        else { assert.ok(gan(q.ans, want, 1e-9), "đáp án " + q.ans + ", tính được " + want); assert.ok(q.tol === undefined, "đáp án chính xác, không cần sai số"); }
        assert.ok(Math.abs(q.ans * 100 - Math.round(q.ans * 100)) < 1e-9, "đáp án quá hai chữ số thập phân");
      } else if (q.type === "tf4") {
        assert.ok(Array.isArray(want) && want.length === 4, "câu đúng/sai 4 ý: right trả mảng 4 ý");
        want.forEach((w, i) => assert.strictEqual(q.a[i], w, "ý " + "abcd"[i] + ": đáp án " + q.a[i] + ", tính được " + w));
        // lời giải từng ý: “a) Đúng”, “b) Sai”… khớp đáp án
        "abcd".split("").forEach((k, i) => assert.ok(new RegExp(`(?:^|[\\s])${k}\\) ${q.a[i] ? "Đúng" : "Sai"}[:.]`, "u").test(q.x), "lời giải ý " + k + " khớp đáp án"));
      } else {
        assert.strictEqual(q.o[0], want, "đáp án " + q.o[0] + ", tính được " + want); assert.ok(!q.o.slice(1).includes(want), "nhiễu trùng đáp án đúng");
      }
    }
  } catch (e) { throw new Error(at + ": " + e.message + "\n" + e.stack.split("\n").slice(1, 3).join("\n")); }
  daKiem.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu tự luận, câu đúng/sai 4 ý nào cũng phải được tính lại, đọc lại ở trên
MON.forEach((m) => m.kho.filter((q) => q.svg || q.type === "num" || q.type === "essay" || q.type === "tf4").forEach((q) => assert.ok(daKiem.has(q), "chưa có kiểm tra cho câu " + ten.get(q) + ": " + q.q.slice(0, 60))));
// bộ đọc hình, hàm hoá học bắt được chỗ cố ý viết sai
{
  const hinh = (has) => MON.flatMap((m) => m.kho).find((q) => q.svg && q.q.includes(has)).svg;
  const dt = hinh("Một robot chuyển hàng"), nem = hinh("được ném ngang từ O"), hl = hinh("chiếc vòng nhỏ O"), treo = hinh("treo nối tiếp"), ng = hinh("mũi tên nào biểu diễn");
  assert.throws(() => docLuoi(dt.replace(">30</text>", ">35</text>"), "thử"), /tỉ lệ/); assert.throws(() => docLuoi(dt.replace(">d (m)<", ">F (N)<"), "thử"), /tên hai trục/);
  assert.ok(gan(dienTich([[0, 0], [2, 3], [7, 3]], 0, 4), 9) && gan(quangDuong([[0, 0], [2, 3], [5, 0]], 1, 4), 3.5)); assert.throws(() => doDoc([[0, 0], [2, 3], [7, 3]], 0, 4), /đồ thị thẳng/);
  assert.throws(() => docNem(nem.replace(">2 s<", ">4 s<").replace(">3 s<", ">4 s<"), "thử"), /không lặp/); assert.throws(() => docNem(nem.replace(">20</text>", ">25</text>"), "thử"), /tỉ lệ/);
  assert.deepEqual(docHaiLuc(hl, "thử"), { "F₁": [4, 0], "F₂": [0, 3] }); assert.throws(() => docHaiLuc(hl.replace(">F₂<", ">F₁<"), "thử"), /đủ hai lực/);
  assert.deepEqual(Object.values(docTreo(treo, "thử")).map((v) => v.map((x) => x.m)), [[2.5, 4], [4]]); assert.throws(() => docTreo(treo.replace(">(2)<", ">(3)<").replace(">(1)<", "><"), "thử"), /một nhãn/);
  const ng2 = ng.replace(">(2)<", ">(t)<").replace(">(3)<", ">(2)<").replace(">(t)<", ">(3)<"); assert.ok(docNghieng(ng, "thử").mui["(2)"].huong === "dọc dốc đi xuống" && docNghieng(ng2, "thử").mui["(2)"].huong === "vuông góc ép vào dốc");
  const orb = hinh("có hai electron ở phân lớp 2p"), pho = hinh("phổ khối lượng"), bang = hinh("bốn chu kì đầu"), cot = hinh("bốn kim loại nhóm IA"), lop = hinh("hai lớp ion"), xen = hinh("bốn kiểu xen phủ"), lew = hinh("Hydrogen cyanide");
  assert.deepEqual(docOrbital(orb, "thử"), { "(1)": ["ud", "", ""], "(2)": ["u", "u", ""], "(3)": ["u", "d", ""], "(4)": ["uu", "", ""] }); assert.ok(coBan(["ud", "u", "u"], 4) && !coBan(["ud", "ud", ""], 4) && !coBan(["u", "u", "d"], 3));
  assert.throws(() => docPho(pho.replace(">4,7%<", ">6,7%<"), "thử"), /đúng tỉ lệ/); assert.deepEqual(docBang(bang, "thử").T, [4, "IA"]); assert.throws(() => docBang(bang.replace(">IIA<", ">IIIA<"), "thử"), /theo thứ tự/);
  assert.throws(() => docCot(cot.replace(">227<", ">217<"), "thử"), /đúng tỉ lệ/); assert.deepEqual(docHaiLop(lop, "thử").sau, ["++", "−−"]); assert.throws(() => docHaiLop(lop.replace(">+<", ">−<"), "thử"), /xếp xen kẽ/);
  assert.deepEqual(Object.values(docXenPhu(xen, "thử")).map((v) => v.orb + " " + v.kieu), ["s–s trục", "s–p trục", "p–p trục", "p–p bên"]); assert.ok(docLewis(lew, "thử")["(2)"].HC === 2 && docLewis(lew, "thử")["(4)"].N === 4);
  // cấu hình electron, vị trí (đối chiếu với bảng tuần hoàn), công thức, liên kết
  assert.ok(vietCH(cauHinh(26)) === "1s²2s²2p⁶3s²3p⁶3d⁶4s²" && vietCH(cauHinh(24)) === "1s²2s²2p⁶3s²3p⁶3d⁵4s¹" && viTriChu(35) === "ô 35, chu kì 4, nhóm VIIA" && viTri(30).nhom === "IIB" && viTri(2).nhom === "VIIIA" && viTri(53).nhom === "VIIA" && viTri(29).nhom === "IB");
  assert.ok(Z_CUA("Kr") === 36 && Z_CUA("I") === 53 && Z_CUA("Ba") === 56 && docThan(7) === 3 && docThan(26) === 4 && ctIon(20, 9) === "CaF₂" && ctIon(13, 8) === "Al₂O₃" && ctIon(12, 7) === "Mg₃N₂" && oxideCao(15) === "P₂O₅" && oxideCao(6) === "CO₂");
  assert.ok(loaiLK("C", "H") === "cộng hoá trị không phân cực" && loaiLK("H", "Cl") === "cộng hoá trị phân cực" && loaiLK("Na", "Cl") === "ion"); assert.throws(() => cauTao("CH₃=CH₃"), /hoá trị của C/);
  const e = cauTao("CH₂=CH–CH₃"); assert.ok(e.sigma === 8 && e.pi === 1 && e.cap === 9 && !e.lkH && cauTao("CH₃–NH₂").lkH && cauTao("(CH₃)₂C=O").sigma === 9 && KL("Ca(OH)₂") === 74);
}

/* ---------- phép tính viết trong lời giải, thang chấm ----------
   Chỗ “biểu thức số = số” (hay “= biểu thức”, “≈ số”) mà vế trái chỉ gồm số, + − · : / ( ) √ ½ ² ³ % thì tính lại: “=” phải đúng, “≈” đúng
   đến chữ số cuối đã viết. Vế có chữ (tên đại lượng, sin 30°) không tính ở đây, các câu đó đã tính lại ở CHECKS. */
const tinhBT = (s) => {
  const t = s.match(/\d{1,3}(?: \d{3})+(?:,\d+)?(?!\d)|\d+(?:,\d+)?|[½√()²³%+−·÷/]/g) || []; let i = 0, phep = 0;
  if (t.join("").replace(/ /g, "").length !== s.replace(/\s/g, "").length) return null;
  const nhan = () => { let v; const k = t[i++];
    if (k === "−") { v = nhan(); return v === null ? null : -v; }
    if (k === "√") { v = nhan(); return v === null || v < 0 ? null : (phep++, Math.sqrt(v)); }
    if (k === "(") { v = tong(); if (t[i++] !== ")") return null; } else if (k === "½") v = 0.5; else if (/^\d/.test(k || "")) v = +k.replace(/ /g, "").replace(",", "."); else return null;
    while (["²", "³", "%"].includes(t[i])) { const m = t[i++]; if (m !== "%") phep++; v = m === "%" ? v / 100 : v ** (m === "²" ? 2 : 3); }
    return v; };
  const tich = () => { let v = nhan(); while (v !== null && ["·", "÷", "/"].includes(t[i])) { const k = t[i++], u = nhan(); if (u === null) return null; v = k === "·" ? v * u : v / u; phep++; } return v; };
  const tong = () => { let v = tich(); while (v !== null && ["+", "−"].includes(t[i])) { const k = t[i++], u = tich(); if (u === null) return null; v = k === "+" ? v + u : v - u; phep++; } return v; };
  const v = tong(); return v === null || i !== t.length ? null : { v, phep };
};
const kiemPhepTinh = (s, at) => {
  let dem = 0; const m = String(s).replace(/ : /g, " ÷ ").split(/([=≈])/);
  for (let k = 0; k + 2 < m.length; k += 2) {
    const L = /(?:^|[^\d\s½√()²³%+−·÷/,])([\d ,½√()²³%+−·÷/]*)$/.exec(m[k])[1].replace(/^[\s,)%]+/, "").trim(), l = L && /^[\d(√½]/.test(L) ? tinhBT(L) : null;
    if (!l) continue;
    const ca = m[k + 3] ? tinhBT(m[k + 2].trim()) : null, so_ = /^\s*(−?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?)(%?)(?!\s*[·+−÷/²³]|\d)/.exec(m[k + 2]); if (!ca && !so_) continue;
    if (!l.phep && (!ca || !ca.phep) && m[k + 1] === "=") continue;
    const phay = so_ ? (so_[1].split(",")[1] || "").length : 0, r = ca ? ca.v : val(so_[1]) / (so_[2] ? 100 : 1), sai = m[k + 1] === "≈" ? (0.5 * 10 ** -phay) / (so_ && so_[2] ? 100 : 1) + 1e-9 : 1e-9 * Math.max(1, Math.abs(r));
    assert.ok(Math.abs(l.v - r) <= sai, at + ": phép tính sai: " + L + " " + m[k + 1] + m[k + 2].slice(0, 24) + " (tính được " + l.v + ")"); dem++;
  }
  return dem;
};
let soPhep = 0;
MON.forEach((m) => m.kho.forEach((q) => [q.x].concat((q.rubric || []).map((c) => c.c)).forEach((s) => { soPhep += kiemPhepTinh(s, ten.get(q)); })));
assert.ok(soPhep >= 60, "có nhiều phép tính viết bằng số trong lời giải: " + soPhep);
assert.equal(kiemPhepTinh("Khi phanh: d = v₀²/(2a) = 20²/(2 · 5) = 40 (m). Cả hai: 16 + 40 = 56 (m), v = √(12² + 5²) = 13; 0,1/11,3 ≈ 0,9%; 28,109 ≈ 28,1.", "thử"), 5);
["x = 2 · 3 = 7 (m)", "2 854 − 2 508 = 356 (kJ)", "0,1/11,3 ≈ 0,8%", "3 : 2 = 1,6 (m/s²)", "2,5% · 8,0 = 0,3", "½ · 10 · 2² = 40 (m)", "28,16 ≈ 28,1"].forEach((s) => assert.throws(() => kiemPhepTinh(s, "thử"), /phép tính sai/, s));

/* ---------- chữ ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.unit || [], (q.rubric || []).map((c) => c.c)).map(String);
MON.forEach((m) => m.kho.forEach((q) => {
  const at = ten.get(q) + ": " + q.q.slice(0, 50);
  chu(q).forEach((s) => {
    // số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
    assert.ok(!/(?<![,\d])\d{4,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách: " + s);
    // công thức, kí hiệu viết bằng chữ số dưới dòng (H₂SO₄, F₁), không viết H2SO4
    assert.ok(!/(?:^|[^\p{L}])(?:[A-Z][a-z]?)+\d/u.test(s), at + ": công thức cần chữ số dưới dòng: " + s);
    // dấu thanh kiểu sách (hoá, thuỷ, toả, hoà, tuỳ); tên chất, thuật ngữ như sách
    assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu mới: " + s);
    assert.ok(!/(?<![\p{L}])(?:axit|bazơ|clo|clorua|natri|kali|magie|nhôm oxit|brom|iot|hiđro|hidro|cacbon|nitơ|oxi(?! hoá)|sunfat|sunfua|nitrat|amoniac|photpho|liti|canxi|oxy|ắc quy|mômen|obitan|cộng hóa trị)(?![\p{L}])/iu.test(s), at + ": tên chất, thuật ngữ khác sách: " + s);
    assert.ok(!/\d°C|\d ?oC\b/.test(s) && !/→|⟶|⇌/.test(s), at + ": đơn vị viết khác sách, mũi tên ngoài phương trình: " + s);
  });
  if (q.type === "num" && q.unit) assert.ok(q.unit.length <= 5, at + ": đơn vị ngắn");
}));
// Hoá học: mọi cấu hình electron viết đủ (hay viết gọn sau [Ne], [Ar]) là cấu hình của một hạt có bấy nhiêu electron; số Z ghi cạnh tên, kí
// hiệu nguyên tố đúng với nguyên tố đó
let soCH = 0, soZ = 0;
const CH_DU = new RegExp(`(?:\\[(Ne|Ar)\\])?(?:\\d[spd][${SUP}]+)+`, "gu"), KHI = { Ne: 10, Ar: 18 };
const kiemHoa = (s, at) => {
  [...s.matchAll(CH_DU)].filter((m) => m[1] || m[0].startsWith("1s")).forEach((m) => { const e = [...m[0].matchAll(new RegExp(`\\d[spd]([${SUP}]+)`, "gu"))].map((x) => soTren(x[1])), k = sum(e) + (m[1] ? KHI[m[1]] : 0), du = vietCH(cauHinh(k));
    assert.equal(m[1] ? vietCH(cauHinh(KHI[m[1]])) + m[0].slice(m[1].length + 2) : m[0], du, at + ": cấu hình electron của hạt có " + k + " electron"); soCH++; });
  [...s.matchAll(/(?<![\p{L}])([\p{L}]+)(?:[²³]?[⁺⁻])? (?:\(Z = (\d+)\)|có Z = (\d+))/gu)].forEach((m) => { const t = TEN_NT[m[1].toLowerCase()] || (KI_HIEU.includes(m[1]) && !/^[XYRTM]$/.test(m[1]) ? m[1] : null); if (t) { assert.equal(Z_CUA(t), +(m[2] || m[3]), at + ": số hiệu nguyên tử của " + m[1]); soZ++; } });
};
HH.kho.forEach((q) => chu(q).forEach((s) => kiemHoa(s, ten.get(q))));
assert.ok(soCH >= 10 && soZ >= 10, "có cấu hình electron, số Z để soát: " + soCH + ", " + soZ);
assert.throws(() => kiemHoa("1s²2s²2p⁶3s²3p⁷", "thử"), /cấu hình electron/); assert.throws(() => kiemHoa("[Ne]3s¹3p³", "thử"), /cấu hình electron/); assert.throws(() => kiemHoa("Calcium có Z = 21", "thử"), /số hiệu nguyên tử/);
/* ---------- lời dặn, mức độ, ma trận ---------- */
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
const khongDau = nhoChuoi((s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim());
MON.forEach((m) => {
  const M = m.M, cells = Object.values(M), CHU_DE = m.BAI.map((b) => b[0]);
  assert.ok(m.kho.every((q) => [1, 2, 3].includes(q.lv)), m.ma + ": câu nào cũng cần lv");
  assert.ok(cells.every(Array.isArray), m.ma + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], m.ma + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.equal(sum(cells.map(sum)), m.pool.n, m.ma + ": tổng ma trận bằng n");
  assert.ok(sum(m.TRONG_TAM.map((k) => sum(cells[k]))) * 2 >= m.pool.n, m.ma + ": chương trọng tâm từ một nửa số câu trở lên");
  assert.deepEqual(Object.keys(M), CHU_DE, m.ma + ": chủ đề theo thứ tự của sách");
  CHU_DE.forEach((t) => assert.ok(("chu-de:10:" + m.ma + ":" + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t));
  // mỗi chủ đề có ít nhất 10 câu chấm tự động ngay trong kho này (đề “Ôn chủ đề” rút 10 câu); không chủ đề nào trùng chữ của kho kì khác
  const file = BANKS.filter((b) => b.file === m.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), cuaKho = new Set(m.kho.map(Quiz.key));
  CHU_DE.forEach((t) => assert.ok(m.kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, m.ma + ": chủ đề dưới 10 câu chấm tự động: " + t));
  assert.ok(m.kho.every((q) => CHU_DE.includes(q.topic)), m.ma + ": câu nào cũng thuộc một chủ đề của ma trận");
  m.DE.forEach((id) => {
    const qs = m.kho.filter((q) => q.src === id);
    assert.deepEqual([...new Set(qs.map((q) => q.topic))], CHU_DE, id + ": đủ chủ đề, đúng thứ tự");
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => qs.filter((q) => q.topic === t && q.lv === l).length), v, id + " đúng ma trận ở chủ đề " + t));
    // lời dặn: phạm vi, trọng tâm, trường kiểm tra khác; không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.” (UX24)
    const note = bank(id).note; m.NHAC.forEach((s) => assert.ok(note.includes(s), id + ": lời dặn có “" + s + "”"));
  });
  [...m.DE, m.pool.id].forEach((id) => { const note = bank(id).note;
    assert.ok(!/Sở GD&ĐT|đề chung|Có lời giải từng câu|\d+ câu/.test(note) && note.length <= 400, id + ": lời dặn ngắn, không có câu về đề chung của Sở, không ghi “Có lời giải từng câu.”");
    assert.ok(note.endsWith(" Một số câu cần máy tính cầm tay. Câu tự luận: tự chấm theo thang."), id + ": lời dặn kết thúc như kho Toán 10"); });
  // chủ đề theo mục lục (README của cuốn ở OnUp-Book): mỗi phần của chủ đề là một phần tên bài của chủ đề đó, tên chương, hay chỗ rút gọn
  // ghi ở RUT_GON; các bài nằm giữa phạm vi mà không có chủ đề riêng là bài thực hành, ôn tập
  const readme = path.join(BOOK, "lop-10", m.sach, "README.md");
  if (fs.existsSync(readme)) {
    const md = fs.readFileSync(readme, "utf8"), ml = Object.fromEntries([...md.matchAll(/\| (\d+) \| page-\d+ \| Bài (\d+)\. ([^|]+?) \|/g)].map((x) => [+x[2], x[3].trim()])), chuong = [...md.matchAll(/\*\*Chương [\dIVX]+\. ([^*]+)\*\*/g)].map((x) => x[1].trim().toLowerCase());
    m.BAI.forEach(([t, b]) => t.split(". ").forEach((p) => assert.ok(m.RUT_GON[p] ? b.some((k) => m.RUT_GON[p].test(ml[k])) : b.some((k) => ml[k].toLowerCase().includes(p.toLowerCase())) || chuong.includes(p.toLowerCase()), m.ma + ": “" + p + "” là tên bài, tên chương trong mục lục")));
    const bai = m.BAI.flatMap((b) => b[1]); assert.deepEqual(bai, bai.slice().sort((a, b) => a - b), m.ma + ": các bài theo thứ tự");
    for (let b = bai[0]; b <= bai[bai.length - 1]; b++) if (!bai.includes(b)) assert.ok(m.KHONG[b] && m.KHONG[b].test(ml[b]), m.ma + ": Bài " + b + " (" + ml[b] + ") không có chủ đề riêng");
  }
  // dạng câu theo khung Công văn 7991: nhiều lựa chọn, đúng/sai 4 ý, trả lời ngắn (số), tự luận tự chấm
  assert.ok(m.kho.every((q) => ["mc", "tf4", "num", "essay"].includes(q.type)), m.ma + ": dạng câu");
  m.DE.forEach((id) => { const qs = m.kho.filter((q) => q.src === id); assert.ok(qs.filter((q) => q.type === "tf4").length >= 3 && qs.filter((q) => q.type === "num").length >= 4 && qs.filter((q) => q.type === "essay").length === 1, id + ": đủ đúng/sai 4 ý, trả lời ngắn, một câu tự luận"); });
  const tf4 = m.kho.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 6, m.ma + ": ít nhất 6 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(q.o.length === 4 && /Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.equal(Math.max(...Object.values(kieu)), 1, m.ma + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
  // câu tự luận chỉ ở ô Vận dụng rút 1 câu, ô đó còn câu khác dạng: mỗi lần rút nhiều nhất 1 câu tự luận ở mỗi ô đó
  const oTL = [...new Set(m.kho.filter((q) => q.type === "essay").map((q) => q.topic + "|" + q.lv))];
  assert.ok(oTL.length <= 2 && oTL.every((k) => { const [t, lv] = k.split("|"); return +lv === 3 && M[t][2] === 1 && m.kho.some((q) => q.topic === t && q.lv === 3 && q.type !== "essay"); }), m.ma + ": câu tự luận ở ô " + oTL);
  m.kho.filter((q) => q.type === "essay").forEach((q) => assert.ok(/^Trình bày lời giải\./.test(q.q), "câu tự luận mở đầu bằng lời dặn"));
  // lời giải không nói “ý thứ hai”, “phương án A”: app xáo phương án
  m.kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của phương án: " + q.q.slice(0, 50)));
  // câu nhiều lựa chọn: đáp án đúng không dài hơn hẳn lựa chọn sai, các lựa chọn không trùng nhau, đáp án đúng không là lựa chọn duy nhất có
  // chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có
  const chuThuong = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), mc = m.kho.filter((q) => q.type === "mc");
  mc.forEach((q) => {
    const L = Math.max(...q.o.slice(1).map((o) => o.length));
    assert.ok(q.o.length === 4 && q.o[0].length <= Math.max(1.2 * L, L + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 50));
    assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + q.q.slice(0, 50));
    const c = chuThuong(q.topic), tu = c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số)( |$)/u.test(w));
    tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o).join(" ") + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề: ${q.q.slice(0, 60)}`); });
    const dau = q.o.map((o) => o.split(" ")[0]);
    assert.ok(!(dau.slice(1).every((d) => d === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu bằng “" + dau[1] + "”: " + q.q.slice(0, 50));
  });
  // đáp án đúng là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và không dưới một phần sáu số câu nhiều lựa chọn
  const dai = mc.filter((q) => q.o[0].length > Math.max(...q.o.slice(1).map((o) => o.length))), nganNhat = mc.filter((q) => q.o[0].length < Math.min(...q.o.slice(1).map((o) => o.length))), le = dai.length + nganNhat.length;
  assert.ok(le * 3 <= mc.length && le * 6 >= mc.length, `${m.ma}: đáp án đúng dài nhất ở ${dai.map((q) => ten.get(q)).join(", ")}, ngắn nhất ở ${nganNhat.map((q) => ten.get(q)).join(", ")} trong ${mc.length} câu`);
  m.le = le + "/" + mc.length;

  /* ---------- rút thử ---------- */
  const thu = (hist) => {
    const d = Quiz.draw(m.pool, hist);
    assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, m.pool.n);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => d.questions.filter((q) => q.topic === t && q.lv === l).length), v, "rút đúng ma trận ở chủ đề " + t));
    assert.ok(d.questions.filter((q) => q.type === "essay").length <= oTL.length);
    return d;
  };
  const seen = new Set();
  for (let k = 0; k < 300; k++) thu().questions.forEach((q) => seen.add(Quiz.key(q)));
  assert.equal(seen.size, m.kho.length, m.ma + ": 300 lần rút thử phải gặp đủ các câu của kho");
  assert.equal(cuaKho.size, m.kho.length, m.ma + ": câu trong kho không trùng nhau");
  m.DE.forEach((id) => { const done = new Set(m.kho.filter((q) => q.src === id).map(Quiz.key)); for (let k = 0; k < 20; k++) thu((q) => ({ done: done.has(Quiz.key(q)) ? 1 : 0, wrong: 0 })).questions.forEach((q) => assert.ok(!done.has(Quiz.key(q)), "đã làm hết " + id + " mà vẫn gặp lại câu của đề đó")); });
  // đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), deBai = file.map((q) => ({ q, k: goc(q.q) }));
  m.kho.forEach((q) => { const cung = deBai.filter((e) => e.k === goc(q.q)); assert.equal(cung.length, 1, "đề bài trùng câu khác trong " + m.file + ": " + ten.get(q)); });
});

/* ---------- đề bài không gần trùng câu của các kho cùng nội dung ----------
   Cặp hai âm tiết liền nhau (Rút ra N25; như tests/vatli-hoahoc12-gk2.js): đề bài cùng các lựa chọn có từ 4 cặp chung với một câu của các
   file KHTN 6–9 (lực, an toàn điện, tốc độ, nguyên tử, bảng tuần hoàn, liên kết), Vật lí, Hoá học 11, 12 (cả câu “Lớp 10 · …” của đề thi thử)
   hay kho khác của Vật lí, Hoá học 10 và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì báo. Không tính cặp có số hay chữ đơn, cặp
   của nhãn chủ đề, cụm chung của đề (CUM) và cặp có ở từ 3% số câu của các file đem so. */
{
  const CUM = ["mỗi ý sau đúng hay sai", "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến chữ số thập phân thứ hai", "trình bày lời giải", "bỏ qua sức cản của không khí", "bao nhiêu", "sau đây",
    "hệ số ma sát trượt", "đồ thị vận tốc – thời gian", "đồ thị độ dịch chuyển – thời gian", "cấu hình electron", "nguyên tử khối trung bình", "số hiệu nguyên tử", "năng lượng liên kết", "liên kết hydrogen", "công thức cấu tạo", "chuyển động thẳng"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const FILE = ["6-khtn.js", "7-khtn.js", "8-khtn.js", "9-khtn.js", "10-vatli.js", "10-hoahoc.js", "11-vatli.js", "11-hoahoc.js", "12-vatli.js", "12-hoahoc.js"], cuaPhien = new Set(MON.flatMap((m) => [...m.DE, m.pool.id]));
  const ca = BANKS.filter((b) => FILE.includes(b.file) && !cuaPhien.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, id: b.id }))), df = {};
  const tat = ca.map((x) => x.q).concat(MON.flatMap((m) => m.kho));
  tat.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tat.length)); };
  const gan_ = [], cu = ca.map((x) => ({ id: x.id, c: capAm(x.q), q: x.q }));
  MON.forEach((m) => m.kho.forEach((q) => { const c = capAm(q); cu.forEach((p) => { const chung = [...c].filter((x) => p.c.has(x)); if (chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, p.c.size)) gan_.push(`${ten.get(q)} ~ ${p.id}: ${chung.join(", ")} | ${p.q.q.slice(0, 160)}`); }); }));
  // đã xem (Phiên N10-ck1-vatli-hoahoc): xem ghi chú ở từng dòng.
  const GAN_DA_XEM = [];
  const conLai = gan_.filter((g) => !GAN_DA_XEM.includes(g.replace(/: .*$/, "")));
  assert.deepEqual(conLai, [], "đề bài gần trùng câu của kho cùng nội dung:\n" + conLai.join("\n"));
  GAN_DA_XEM.forEach((g) => assert.ok(gan_.some((x) => x.startsWith(g + ":")), "cặp đã xem không còn gần trùng, bỏ khỏi GAN_DA_XEM: " + g));
}

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Đề ngẫu nhiên rút một số câu mỗi ô, đề “Ôn chủ đề” rút chung mọi câu của một chủ đề (trừ tự luận), nên xét mọi cặp câu cùng môn, trừ
   cặp có câu tự luận nằm cùng một ô rút 1 câu. Đáp án là số (trả lời ngắn, lựa chọn đúng dạng “50 N”; từ hai chữ số, hoặc số thập phân)
   tìm ở vị trí kết quả của câu kia (ngay sau “=”, “≈”, “là”, “bằng”, “được”; không tính số đứng trước một phép tính hay trước “±”) cùng đơn vị: không
   được có. Đáp án bằng chữ tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án); chuỗi có trong đề bài, lựa
   chọn đúng, lời giải của câu kia (chỉ có ở lựa chọn sai của câu kia thì không tính, Rút ra N25) thì in ra với DO_LO=1 để xem tay, danh
   sách đã xem ở DA_XEM. */
const DON_VI = "(?:°C|°|kJ\\/mol|g\\/cm³|km\\/h|m\\/s²|m\\/s|kJ|mol|kg|km|cm³|cm|tấn|phút|pm|N|g|m|s|%|V)";
const soDV = new RegExp("^(" + NUM + ")(?: ?\\(?(" + DON_VI + ")\\)?)?$", "u");
const KQ = new RegExp("(?:=|≈|(?:^|[\\s(])(?:là|bằng|được))\\s+(" + NUM + ")(?![\\d,⁰¹²³⁴⁵⁶⁷⁸⁹])(?!\\s*[·+−±:×/](?:\\s|\\d|\\())(?: ?\\(?(" + DON_VI + ")(?![\\p{L}]))?", "gu");
const kqSo = (s) => [...String(s).matchAll(KQ)].map((x) => ({ v: val(x[1]), u: x[2] || "" }));
const tuCua = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
// chuỗi 3 từ chung của môn (thuật ngữ, cách nói của bài học) không làm lộ đáp án nào: bỏ qua khi là một phần của đáp án dài hơn
const CUM_CHUNG = new Set([
  "độ dịch chuyển", "có vận tốc", "tốc lớn hơn", "gia tốc của", "theo phương ngang", "chuyển động thẳng", "lực cản của", "cản của không", "của không khí", "bằng trọng lượng", "trọng lượng của", "thời gian và", "vận tốc theo",
  "với vận tốc", "hướng về phía", "vận tốc lớn", "tốc của xe", "của người đó",
  "bán kính nguyên", "kính nguyên tử", "số lớp electron", "nguyên tử o", "cộng hoá trị", "không phân cực", "cấu hình electron", "lớp ngoài cùng", "electron lớp ngoài", "lực hút giữa", "hút giữa các", "trong hạt nhân",
  "các phân tử", "có liên kết", "liên kết hydrogen", "tạo được liên", "được liên kết", "kết hydrogen với", "hydrogen với nhau", "nguyên tử có", "có nhiều electron", "hai phân tử", "giữa hai phân"]);
const doLo = (qs, M, tenCau) => {
  const lo = [], chuLo = [], cungLuc = (p, q) => p !== q && (p.topic !== q.topic || (p.type !== "essay" && q.type !== "essay") || p.lv !== q.lv || M[p.topic][p.lv - 1] >= 2);
  qs.forEach((q) => {
    let soDa = [], C = [];
    if (q.type === "num") soDa = [{ v: q.ans, u: q.unit || "" }];
    else if (q.type === "mc") { const x = soDV.exec(q.o[0]); if (x) soDa = [{ v: val(x[1]), u: x[2] || "" }]; else { const c3 = cum3(q.o[0]); C = [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)]; } }
    soDa = soDa.filter((d) => Math.abs(d.v) >= 10 || !Number.isInteger(d.v));
    qs.forEach((p) => {
      if (!cungLuc(p, q)) return;
      const at = `${tenCau(p)} → ${tenCau(q)}: `, T = " " + [p.q, p.x].concat(p.type === "mc" ? [p.o[0]] : p.o || [], (p.rubric || []).map((c) => c.c), p.unit || []).map((s) => tuCua(s).join(" ")).join(" | ") + " ";
      soDa.filter((d) => chu(p).flatMap(kqSo).some((y) => gan(y.v, d.v) && (!y.u || !d.u || y.u === d.u))).forEach((d) => lo.push(at + vn(d.v) + " " + d.u));
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => chuLo.push(at + c));
    });
  });
  return { lo, chuLo: [...new Set(chuLo)] };
};
const lo = [], chuLo = [];
MON.forEach((m) => { const r = doLo(m.kho, m.M, (q) => ten.get(q)); lo.push(...r.lo); chuLo.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuLo.join("\n"));
// đã xem (Phiên N10-ck1-vatli-hoahoc): vl1#10 (thang máy đi lên đều) không nói về quãng đường và độ dịch chuyển mà vlr#6 hỏi; vlr#10 có
// “0,6 m/s²”, không phải 6 m/s² của vl2#8; hướng “bắc” của vl2#15 là hướng gia tốc, ở vlr#7, vl1#5, vl1#7 là hướng đi, hướng gió; hh2#9 (kim
// loại nhóm IA phản ứng với nước) không nhắc độ âm điện mà hhr#8 hỏi, hhr#8 không nói kim loại nào phản ứng mạnh nhất; hh1#11 “lớn hơn nên hút electron mạnh hơn” nói về điện tích hạt nhân,
// hhr#15 nói về số electron của khí hiếm; hh2#7 đếm hạt không mang điện, không nói đó là neutron; “Z = 13”, “Z = 12”, “sodium” ở hhr#11,
// hh1#11, hh2#9 là nguyên tố đề cho, không nói ion giống neon, nguyên tố s hay kim loại mạnh nhất chu kì 3; hhr#16 (H của NH₃ bị O của nước
// hút) không nói về ion H₃O⁺ của hh1#19.
const DA_XEM = ["vl1#10 → vlr#6: thang máy đi", "vlr#10 → vl2#8: 6 m s²", "vlr#7 → vl2#15: bắc", "vl1#5 → vl2#15: bắc", "vl1#7 → vl2#15: bắc", "hh2#9 → hhr#8: dễ nhường electron", "hh1#11 → hhr#15: hơn nên hút", "hh2#7 → hh1#1: không mang điện",
  "hhr#11 → hh1#14: z = 13", "hhr#16 → hh1#19: o của nước", "hh1#11 → hh2#6: z = 12", "hhr#11 → hh2#8: sodium", "hh2#9 → hh2#8: sodium", "hhr#8 → hh2#9: dễ nhường electron"];
assert.deepEqual(chuLo, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(lo, [], "lộ đáp án:\n" + lo.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 260 m”, “là 65 N”, cụm của đáp án bằng chữ; khác đơn vị thì không tính
{
  const tim = (has) => MON.flatMap((m) => m.kho).find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thuLo = (qs) => { const r = doLo(qs, Object.assign({}, VL.M, HH.M), (q) => q.q.slice(0, 12)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("So với tốc độ, vận tốc cho biết thêm"), khacH = tim("Potassium nằm ở ô số 19");
  assert.deepEqual(thuLo([tim("Một máy bay không người lái"), gia(khac, "Ví dụ d = 260 m.")]), ["260 m"]);
  assert.deepEqual(thuLo([tim("Một máy bay không người lái"), gia(khac, "Ví dụ F = 260 N.")]), []);
  assert.deepEqual(thuLo([tim("Hai vật A và B được treo nối tiếp"), gia(khac, "Lực căng là 65 N.")]), ["65 N"]);
  assert.deepEqual(thuLo([tim("phá vỡ hết các liên kết trong 1 mol ethane"), gia(khacH, "Liên kết này có năng lượng bằng 346 kJ/mol.")]), ["346 "]);
  assert.ok(thuLo([tim("Ion Br⁻ có tên gọi"), gia(khacH, "Ion Br⁻ là anion bromide.")]).includes("anion bromide"));
}

/* ---------- không chép sách: so với chữ OCR của mọi cuốn (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ----------
   Cụm từ chung của môn (tên chủ đề, tên bài, cách nói chuẩn khi cho số liệu) thay bằng dấu ngăn trước khi so; chuỗi so phải có ít nhất 5
   từ có chữ. */
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TU_CHUNG = [...VL.BAI, ...HH.BAI].flatMap((b) => [b[0], ...b[0].split(". ")]).concat(["mỗi ý sau đúng hay sai", "trình bày lời giải", "bỏ qua sức cản của không khí", "lấy g = 10 m/s²", "lấy g = 9,8 m/s²", "hệ số ma sát trượt",
  "làm tròn kết quả đến chữ số thập phân thứ nhất", "làm tròn kết quả đến chữ số thập phân thứ hai", "đồ thị độ dịch chuyển – thời gian", "đồ thị vận tốc – thời gian", "một số câu cần máy tính cầm tay",
  "trường kiểm tra khác thì xem đề cương của trường", "câu tự luận tự chấm theo thang"])
  .map((p) => " " + khongDau(p) + " ").sort((a, b) => b.length - a.length);
const chuoi = (s, k) => { let t = " " + khongDau(s) + " "; TU_CHUNG.forEach((p) => { while (t.includes(p)) t = t.replace(p, " | "); });
  const w = t.split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const tatCa = MON.flatMap((m) => m.kho);
if (SACH.length) {
  MON.forEach((m) => assert.ok(SACH.some((f) => f.includes(m.sach)), "OnUp-Book có " + m.sach));
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const muc = tatCa.map((q) => [ten.get(q), chu(q)]).concat(MON.flatMap((m) => [...m.DE, m.pool.id].map((id) => ["lời dặn " + id, [bank(id).note]])));
  const bao = (k) => muc.flatMap(([t, ds]) => ds.flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${t}: ${c}`)));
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
MON.forEach((m) => console.log(`${m.ten} 10 cuối kì I: kho ${m.kho.length} câu (${m.DE.length} đề cố định, ${m.pool.n} câu mỗi đề, ${m.rieng.length} câu riêng), ma trận 10 – 8 – 7 trên ${Object.keys(m.M).length} chủ đề; ` +
  `${m.kho.filter((q) => q.type === "tf4").length} câu đúng/sai 4 ý, ${m.kho.filter((q) => q.type === "num").length} câu trả lời ngắn, ${m.kho.filter((q) => q.type === "essay").length} câu tự luận, ${m.kho.filter((q) => q.svg).length} hình; đáp án đúng dài nhất hoặc ngắn nhất ở ${m.le} câu nhiều lựa chọn; ` +
  `câu chấm tự động mỗi chủ đề: ${m.BAI.map(([t]) => m.kho.filter((q) => q.topic === t && q.type !== "essay").length).join(", ")}.`));
console.log(n + " câu đã tính lại hoặc đọc lại hình; " + soPhep + " phép tính trong lời giải, " + soCH + " cấu hình electron, " + soZ + " số hiệu nguyên tử ghi cạnh tên đã soát lại.");
console.log("MATH OK");
