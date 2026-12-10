// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 7 cuối năm của Phiên N7-ck2-lsdl-gdcd: Lịch sử và Địa lí (data/banks/7-lsdl.js;
// Lịch sử Bài 11–18, Địa lí Bài 13–19) và GDCD (7-gdcd.js; Bài 7–10), theo mẫu tests/lsdl-gdcd7-gk2.js, tests/lsdl-gdcd7-ck1.js. Mỗi ngân
// hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia theo ma trận) + đề ngẫu nhiên không có câu riêng; số câu, số đề lấy từ danh
// mục. Câu trả lời bằng số, câu có hình và vài câu trắc nghiệm có số liệu được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai
// kho, đúng đề ghi ở id); đáp án tính bằng code: trả lời bằng số ans, trắc nghiệm o[0], đúng/sai 4 ý a. Lịch sử và Địa lí: số năm (bảng năm
// theo sách NAM_SACH; mọi năm ghi trong kho Lịch sử và Địa lí phải có trong bảng; thế kỉ ở “năm … thuộc thế kỉ …” và cạnh sự kiện của
// THE_KI tính lại từ năm), tầng rừng A-ma-dôn theo độ cao (TANG). Đọc lại hình bằng
// code: trục thời gian khởi nghĩa Lam Sơn (như tests/lsdl-gdcd7-ck1.js; mốc được hỏi khớp năm của sự kiện theo SU_KIEN), lược đồ đơn giản ba
// cuộc tiến quân của nghĩa quân Lam Sơn (docLuocDo: nơi đi, nơi đến, hướng của từng mũi tên so với bảng TIEN_QUAN), sơ đồ ba khu vực địa hình
// của lục địa Ô-xtrây-li-a (docKhuVuc: thứ tự từ tây sang đông, độ cao theo KHU_VUC), lược đồ đơn giản châu Nam Cực (docNamCuc: phần lục địa
// trong vòng cực Nam, điểm cực Nam, khoảng cách tới châu lục khác; mỗi lựa chọn xét lại bằng điều đọc từ hình), biểu đồ nhiệt độ và lượng mưa của một địa điểm ở
// Ô-xtrây-li-a (như tests/lsdl-gdcd8-ck1.js; mỗi ý đúng/sai xét lại bằng số đọc từ hình); chữ trong hình từ cỡ 13, trong khung, không đè
// nhau. GDCD: tiền bán giấy vụn, tiền để dành. Câu trả lời bằng số, câu có hình nào trong hai kho cũng phải có kiểm tra. Sáu mã gắn vào kì thi ck2-l7,
// phạm vi Lịch sử và Địa lí, GDCD của kì thi như note.
// Rồi kiểm tra mức độ và ma trận như tests/lsdl-gdcd7-gk2.js (10 – 8 – 7, đề nào cũng chia đúng ma trận; số câu Lịch sử, Địa lí ghi đúng ở note;
// mỗi kho ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một phần ba; đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở
// không quá một phần ba số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề; GDCD từ một nửa kho là câu tình huống; chữ như sách in năm 2026;
// không gần trùng câu của các kho cùng môn; rút thử nhiều lần ra đúng ma trận, gặp đủ câu; đã làm hết một đề cố định thì không rút lại câu của
// đề đó; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn). Câu ôn (lời giao việc): chủ đề ôn đúng chữ chủ đề của
// kho giữa kì II cùng môn, chủ đề mới không trùng chữ đó; phần trọng tâm (chủ đề mới) nhiều câu hơn phần ôn; câu ôn không trùng đề bài, chuỗi
// 6 từ của đề bài, đáp án câu cùng chủ đề của kho giữa kì II. Không lặp kho cuối kì I, giữa kì II cùng môn: đề bài không chung chuỗi 6 từ với
// đề bài câu nào của hai kho đó, đáp án không trùng.
// Cuối cùng: đề bài không trùng câu nào khác trong file; dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho
// giữa kì II (đề “Ôn chủ đề” rút chung) và với lời dặn (số ở vị trí kết quả, năm của mốc được hỏi trên trục thời gian, đáp án bằng chữ; DO_LO=1
// in ra, danh sách đã xem ở DA_XEM), bộ dò tự thử với câu cố ý lộ; có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi
// 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ).
// Chạy: node tests/lsdl-gdcd7-ck2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const L = { pool: "lsdl7-ck2-ngau-nhien", cu: ["lsdl7-ck1-", "lsdl7-gk2-"], gk2: "lsdl7-gk2-ngau-nhien" };
const G = { pool: "gdcd7-ck2-ngau-nhien", cu: ["gdcd7-ck1-", "gdcd7-gk2-"], gk2: "gdcd7-gk2-ngau-nhien" };
[L, G].forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1]; s.file = p.file;
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === p.file), s.pool + ": from là hai đề cố định cùng file");
  const dau = s.pool.replace(/ngau-nhien$/, "");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(dau)).map((b) => b.id).sort(), s.from.concat(s.pool).sort(), dau + "…: hai đề cố định và đề ngẫu nhiên");
});
// sáu mã gắn vào kì thi cuối năm của khối 7; phạm vi của kì thi như note: Lịch sử Bài 11–18, trọng tâm Bài 14–18; Địa lí Bài 13–19, trọng tâm
// Bài 16–19 (theo nguồn đa số, Phiên N7-ck2-lsdl-gdcd); GDCD Bài 7–10, trọng tâm Bài 10
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l7");
  assert.ok(ck2 && ck2.grades.includes(7), "có kì thi ck2-l7 của khối 7");
  [L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l7 gắn " + id)));
  assert.ok(/Lịch sử và Địa lí: Lịch sử Bài 11–18, trọng tâm Bài 14–18; Địa lí Bài 13–19, trọng tâm Bài 16–19\./.test(ck2.scope), "phạm vi Lịch sử và Địa lí của ck2-l7");
  assert.ok(/GDCD: Bài 7–10, trọng tâm Bài 10\./.test(ck2.scope), "phạm vi GDCD của ck2-l7: Bài 7–10, trọng tâm Bài 10"); }

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // “2 400 000” → 2400000, “2,5” → 2.5
const vn = (x) => { const [n, d] = String(x).split("."); return n.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); }; // 2400000 → “2 400 000”
const nf1 = (x) => String(Math.round(x * 10) / 10).replace(".", ","); // 13.5 → “13,5”
const nam = (s) => [...s.matchAll(/năm (\d{1,4})(?!\d| \d)/gi)].map((m) => +m[1]); // các năm ghi trong đề, theo thứ tự
const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const theKi = (y) => LA_MA[Math.floor((y - 1) / 100)]; // năm sau Công nguyên: 1–100 thế kỉ I, 101–200 thế kỉ II…

/* ---------- hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const num = (a, k) => +a[k];
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const ngang = (l) => num(l, "y1") === num(l, "y2");
const daDoc = new Set(); // hình đã đọc lại bằng code
// bề rộng ước của một dòng chữ cỡ f (chữ thường ~0,55f, chữ hoa, số ~0,62f): để kiểm tra chữ không đè nhau, không ra ngoài khung
const rongChu = (t, f) => [...String(t)].reduce((s, c) => s + (/[A-ZĐ0-9ÂÊÔƠƯ(]/.test(c) ? 0.62 : /[ \-–.,:]/.test(c) ? 0.3 : 0.55) * f, 0);
const khung = (svg) => { const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg); assert.ok(m, "hình có viewBox"); return { w: +m[1], h: +m[2] }; };
// chữ trong hình từ cỡ 13 (chữ ≥ 13px ở 360px), nằm trong khung, hai dòng chữ không đè nhau
const chuTrongHinh = (svg, ten) => {
  const K = khung(svg), hop = texts(svg).map((t) => {
    const f = +(t["font-size"] || 15), w = rongChu(t.t, f), x = +t.x, a = t["text-anchor"];
    assert.ok(f >= 13, `${ten}: chữ “${t.t}” cỡ ${f}, dưới 13`);
    const x0 = a === "middle" ? x - w / 2 : a === "end" ? x - w : x;
    return { t: t.t, x0, x1: x0 + w, y0: +t.y - 0.8 * f, y1: +t.y + 0.2 * f };
  });
  hop.forEach((b) => assert.ok(b.x0 >= -0.5 && b.x1 <= K.w + 0.5 && b.y0 >= -0.5 && b.y1 <= K.h + 0.5, `${ten}: chữ “${b.t}” ra ngoài khung hình`));
  hop.forEach((b, i) => hop.slice(i + 1).forEach((c) => assert.ok(b.x1 <= c.x0 || c.x1 <= b.x0 || b.y1 <= c.y0 || c.y1 <= b.y0, `${ten}: chữ “${b.t}” đè lên “${c.t}”`)));
};
// mũi tên chỉ hướng bắc: một đoạn thẳng đứng màu ink, đầu mũi tên (tam giác ink) ở trên, chữ B ở trên hoặc ngay cạnh đầu mũi tên
const muiTenBac = (svg) => {
  const ln = tags(svg, "line").filter((l) => l.stroke === "ink"), tg = tags(svg, "polygon").filter((p) => p.fill === "ink"), B = texts(svg).filter((t) => t.t === "B");
  assert.ok(ln.length === 1 && num(ln[0], "x1") === num(ln[0], "x2") && tg.length === 1 && B.length === 1, "một mũi tên chỉ hướng bắc");
  const dinh = pts(tg[0].points).reduce((a, p) => (p[1] < a[1] ? p : a));
  assert.ok(dinh[1] < Math.min(num(ln[0], "y1"), num(ln[0], "y2")) && close(dinh[0], num(ln[0], "x1")) && +B[0].y - 5 < dinh[1] + 15 && Math.abs(+B[0].x - dinh[0]) < 20, "mũi tên chỉ lên trên là hướng bắc, chữ B ở đầu mũi tên");
};

/* Trục thời gian: một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang, năm ghi ngay trên vạch,
   nhãn ghi ngay dưới vạch (cùng x với vạch); khoảng cách giữa các vạch tỉ lệ với số năm. Trả về [{ nam, nhan }] theo thứ tự năm
   (như tests/lsdl-gdcd7-ck1.js). */
const docTruc = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "trục thời gian");
  const ln = tags(svg, "line"), duong = ln.filter(ngang);
  assert.equal(duong.length, 1, "trục thời gian: một đường ngang");
  const y = num(duong[0], "y1"), xMax = Math.max(num(duong[0], "x1"), num(duong[0], "x2")), tx = texts(svg);
  const tg = tags(svg, "polygon"); assert.equal(tg.length, 1, "trục thời gian: một mũi tên");
  const dinh = pts(tg[0].points).reduce((a, p) => (p[0] > a[0] ? p : a));
  assert.ok(close(dinh[1], y) && dinh[0] > xMax, "trục thời gian: mũi tên ở đầu phải, chỉ sang phải");
  const vach = ln.filter((l) => !ngang(l));
  assert.ok(vach.length >= 3 && vach.every((l) => num(l, "x1") === num(l, "x2") && Math.min(num(l, "y1"), num(l, "y2")) < y && Math.max(num(l, "y1"), num(l, "y2")) > y), "trục thời gian: ít nhất 3 vạch đứng cắt đường ngang");
  const moc = vach.map((l) => {
    const x = num(l, "x1"), tren = tx.filter((t) => close(+t.x, x) && +t.y < y), duoi = tx.filter((t) => close(+t.x, x) && +t.y > y);
    assert.ok(tren.length === 1 && /^\d{3,4}$/.test(tren[0].t) && duoi.length === 1, "trục thời gian: mỗi vạch một năm ở trên, một nhãn ở dưới");
    return { x, nam: +tren[0].t, nhan: duoi[0].t };
  }).sort((a, b) => a.nam - b.nam);
  assert.equal(tx.length, 2 * moc.length, "trục thời gian: không có chữ nào khác ngoài năm và nhãn của các mốc");
  const k = (moc[1].x - moc[0].x) / (moc[1].nam - moc[0].nam);
  assert.ok(k > 0, "trục thời gian: năm tăng từ trái sang phải");
  moc.forEach((m) => assert.ok(Math.abs(m.x - (moc[0].x + k * (m.nam - moc[0].nam))) < 0.15, `trục thời gian: vạch năm ${m.nam} không đặt đúng tỉ lệ`));
  return moc.map(({ nam, nhan }) => ({ nam, nhan }));
};

/* Lược đồ đơn giản các cuộc tiến quân: mỗi địa danh là một chấm tròn màu ink (r = 6) có tên ngay cạnh (chữ gần chấm nhất, cách tâm chấm không
   quá 70 theo chiều ngang và 30 theo chiều dọc); mỗi mũi tên là một đoạn thẳng màu ok nối với một tam giác màu ok ở đầu (đỉnh tam giác là
   điểm xa nơi xuất phát nhất), đuôi mũi tên cách một chấm không quá 20, đỉnh cách một chấm khác không quá 20; nhãn “(k)” đặt gần thân mũi
   tên (cách không quá 30) hơn mọi mũi tên khác; mũi tên chỉ hướng bắc ở góc hình. Trả về { "(k)": { tu, den, huong } } (huong: bắc khi
   đỉnh ở trên nơi xuất phát). */
const docLuocDo = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "lược đồ tiến quân"); muiTenBac(svg);
  const tx = texts(svg), cham = tags(svg, "circle").filter((c) => c.fill === "ink").map((c) => ({ x: num(c, "cx"), y: num(c, "cy") }));
  assert.ok(cham.length >= 3, "lược đồ: ít nhất ba địa danh");
  const ten = new Set(), diaDanh = cham.map((c) => {
    const gan = tx.filter((t) => !/^\(\d\)$|^B$/.test(t.t) && Math.abs(+t.y - 5 - c.y) <= 30 && Math.abs(+t.x - c.x) <= 70)
      .sort((a, b) => Math.hypot(+a.x - c.x, +a.y - 5 - c.y) - Math.hypot(+b.x - c.x, +b.y - 5 - c.y));
    assert.ok(gan.length >= 1, "lược đồ: chấm nào cũng có tên ngay cạnh"); assert.ok(!ten.has(gan[0].t), "lược đồ: mỗi chấm một tên"); ten.add(gan[0].t);
    return Object.assign({ ten: gan[0].t }, c);
  });
  const ganNhat = (p) => diaDanh.map((d) => [d, Math.hypot(d.x - p[0], d.y - p[1])]).sort((a, b) => a[1] - b[1])[0];
  const ln = tags(svg, "line").filter((l) => l.stroke === "ok"), tg = tags(svg, "polygon").filter((p) => p.fill === "ok");
  assert.ok(ln.length >= 2 && ln.length === tg.length, "lược đồ: mỗi mũi tên một đầu");
  const than = ln.map((l) => {
    const a = [num(l, "x1"), num(l, "y1")], b = [num(l, "x2"), num(l, "y2")];
    const dau = tg.filter((p) => { const P = pts(p.points), g = [sum(P.map((q) => q[0])) / 3, sum(P.map((q) => q[1])) / 3]; return Math.hypot(g[0] - b[0], g[1] - b[1]) < 12; });
    assert.equal(dau.length, 1, "lược đồ: đầu mũi tên nối tiếp thân");
    const dinh = pts(dau[0].points).reduce((m, q) => (Math.hypot(q[0] - a[0], q[1] - a[1]) > Math.hypot(m[0] - a[0], m[1] - a[1]) ? q : m));
    const [tu, dTu] = ganNhat(a), [den, dDen] = ganNhat(dinh);
    assert.ok(dTu <= 20 && dDen <= 20 && tu !== den, "lược đồ: mũi tên đi từ một chấm đến một chấm khác");
    return { a, b: dinh, tu: tu.ten, den: den.ten, huong: dinh[1] < a[1] ? "bắc" : "nam" };
  });
  // khoảng cách từ điểm p tới đoạn thẳng ab
  const kc = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]); };
  const out = {};
  tx.filter((t) => /^\(\d\)$/.test(t.t)).forEach((t) => {
    const p = [+t.x + rongChu(t.t, 15) / 2, +t.y - 5], d = than.map((m) => [m, kc(p, m.a, m.b)]).sort((x, y) => x[1] - y[1]);
    assert.ok(d[0][1] <= 30 && (d.length < 2 || d[1][1] - d[0][1] > 10), `lược đồ: nhãn ${t.t} ở ngay cạnh một mũi tên`);
    assert.equal(out[t.t], undefined, "lược đồ: mỗi nhãn một mũi tên"); out[t.t] = { tu: d[0][0].tu, den: d[0][0].den, huong: d[0][0].huong };
  });
  assert.equal(Object.keys(out).length, than.length, "lược đồ: mũi tên nào cũng có nhãn");
  return out;
};

/* Sơ đồ các khu vực địa hình xếp theo chiều tây – đông: các ô chữ nhật cùng hàng (cùng y, cùng chiều cao), nối tiếp nhau (mép phải ô này là mép
   trái ô kia), mỗi ô một nhãn “(k)” ở giữa; chữ “Tây” dưới đầu trái, “Đông” dưới đầu phải; mũi tên chỉ hướng bắc lên trên. Trả về các nhãn
   theo thứ tự từ tây sang đông. */
const docKhuVuc = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "sơ đồ khu vực địa hình"); muiTenBac(svg);
  const tx = texts(svg), o = tags(svg, "rect").map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    const nhan = tx.filter((t) => /^\(\d\)$/.test(t.t) && Math.abs(+t.x - (x + w / 2)) < 1 && +t.y > y && +t.y < y + h);
    assert.equal(nhan.length, 1, "sơ đồ: mỗi ô một nhãn ở giữa"); return { x, y, w, h, nhan: nhan[0].t };
  }).sort((a, b) => a.x - b.x);
  assert.ok(o.length >= 3 && o.every((v, i) => v.y === o[0].y && v.h === o[0].h && (i === 0 || close(o[i - 1].x + o[i - 1].w, v.x))), "sơ đồ: các ô cùng hàng, nối tiếp nhau");
  const tay = tx.filter((t) => t.t === "Tây"), dong = tx.filter((t) => t.t === "Đông");
  assert.ok(tay.length === 1 && dong.length === 1 && close(+tay[0].x, o[0].x) && close(+dong[0].x, o[o.length - 1].x + o[o.length - 1].w) && +tay[0].y > o[0].y + o[0].h, "sơ đồ: chữ Tây ở đầu trái, Đông ở đầu phải, dưới các ô");
  return o.map((v) => v.nhan);
};

/* Lược đồ đơn giản châu Nam Cực (nhìn từ cực Nam): vòng cực Nam là đường tròn nét đứt màu ink, không tô, có chữ “Vòng cực Nam” ngay cạnh
   đường tròn; lục địa là đa giác tô surface; điểm cực Nam là chấm ink (r ≤ 5) có chữ “Cực Nam” ngay cạnh; châu lục khác là đa giác tô line
   có tên ngay cạnh. Trả về { trong: phần diện tích lục địa nằm trong vòng cực Nam (đếm điểm lưới cách 1), cuc: chấm cực Nam nằm trong lục địa,
   cách tâm vòng cực Nam không quá 5, xa: { tên châu lục: khoảng cách nhỏ nhất tới lục địa } }. */
const trongDaGiac = (q, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > q[1]) !== (yj > q[1]) && q[0] < ((xj - xi) * (q[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const kcDoan = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]); };
const kcDaGiac = (A, B) => { const canh = (P) => P.map((p, i) => [p, P[(i + 1) % P.length]]); return Math.min(...A.flatMap((p) => canh(B).map(([a, b]) => kcDoan(p, a, b))), ...B.flatMap((p) => canh(A).map(([a, b]) => kcDoan(p, a, b)))); };
const tamChu = (t) => { const f = +(t["font-size"] || 15), w = rongChu(t.t, f), a = t["text-anchor"]; return [a === "middle" ? +t.x : a === "end" ? +t.x - w / 2 : +t.x + w / 2, +t.y - 0.3 * f]; };
const docNamCuc = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "lược đồ châu Nam Cực");
  const tx = texts(svg), C = tags(svg, "circle"), K = khung(svg);
  const chu1 = (ten) => { const t = tx.filter((x) => x.t === ten); assert.equal(t.length, 1, "lược đồ châu Nam Cực: một chữ “" + ten + "”"); return tamChu(t[0]); };
  const vong = C.filter((c) => c.stroke === "ink" && c["stroke-dasharray"] && c.fill === "none");
  assert.equal(vong.length, 1, "lược đồ châu Nam Cực: một đường tròn nét đứt");
  const O = [num(vong[0], "cx"), num(vong[0], "cy")], R = num(vong[0], "r"), v = chu1("Vòng cực Nam");
  assert.ok(Math.abs(Math.hypot(v[0] - O[0], v[1] - O[1]) - R) <= 20, "lược đồ châu Nam Cực: chữ Vòng cực Nam ở ngay cạnh đường tròn nét đứt");
  const ld = tags(svg, "polygon").filter((p) => p.fill === "surface");
  assert.equal(ld.length, 1, "lược đồ châu Nam Cực: một lục địa");
  const P = pts(ld[0].points);
  let tong = 0, trong = 0;
  for (let x = 0.5; x < K.w; x++) for (let y = 0.5; y < K.h; y++) if (trongDaGiac([x, y], P)) { tong++; if (Math.hypot(x - O[0], y - O[1]) <= R) trong++; }
  const cham = C.filter((c) => c.fill === "ink" && num(c, "r") <= 5);
  assert.equal(cham.length, 1, "lược đồ châu Nam Cực: một chấm cực Nam");
  const Q = [num(cham[0], "cx"), num(cham[0], "cy")], c = chu1("Cực Nam");
  assert.ok(Math.hypot(c[0] - Q[0], c[1] - Q[1]) <= 40, "lược đồ châu Nam Cực: chữ Cực Nam ở ngay cạnh chấm");
  const xa = {};
  tags(svg, "polygon").filter((p) => p.fill === "line").forEach((p) => {
    const B = pts(p.points), ten = tx.filter((t) => !["Vòng cực Nam", "Cực Nam"].includes(t.t)).map((t) => [t.t, Math.min(...B.map((b) => Math.hypot(tamChu(t)[0] - b[0], tamChu(t)[1] - b[1])))]).sort((a, b) => a[1] - b[1])[0];
    assert.ok(ten && ten[1] <= 45 && !(ten[0] in xa), "lược đồ châu Nam Cực: châu lục nào cũng có tên ngay cạnh");
    xa[ten[0]] = kcDaGiac(P, B);
  });
  assert.ok(Object.keys(xa).length >= 2, "lược đồ châu Nam Cực: có các châu lục khác");
  return { trong: trong / tong, cuc: trongDaGiac(Q, P) && Math.hypot(Q[0] - O[0], Q[1] - O[1]) <= 5, xa };
};

/* Biểu đồ nhiệt độ và lượng mưa (như tests/lsdl-gdcd8-ck1.js): đường lưới ngang (nét line) chung cho hai trục, số của trục lượng mưa (bên
   trái, mm) và trục nhiệt độ (bên phải, °C) đặt ngay cạnh đầu một đường lưới; cột lượng mưa tô acc-soft đứng trên đường đáy, chấm nhiệt độ tô
   bad nối bằng một đường gấp khúc; chữ số tháng 1–12 dưới đáy, cột và chấm đứng thẳng trên chữ số tháng. Trả về { mua, nhiet } (12 tháng).
   Để đọc được bằng mắt: tháng nóng nhất, tháng mưa nhiều nhất cao hơn hẳn tháng khác (từ 1 °C, 30 mm); không cột nào cách vạch 100 mm dưới
   20 mm, không chấm nào cách vạch 20 °C dưới 1 °C. */
const docBieuDo = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "biểu đồ khí hậu");
  const lu = tags(svg, "line").filter((l) => l.stroke === "line");
  assert.ok(lu.length >= 5 && lu.every((l) => num(l, "y1") === num(l, "y2")), "đường lưới nằm ngang");
  const x0 = Math.min(...lu.map((l) => num(l, "x1"))), x1 = Math.max(...lu.map((l) => num(l, "x2"))), ys = lu.map((l) => num(l, "y1")).sort((a, b) => a - b);
  const day = ys[ys.length - 1], dinh = ys[0], tx = texts(svg);
  const truc = (side) => tx.filter((t) => /^\d+$/.test(t.t) && (side === "trai" ? t["text-anchor"] === "end" && +t.x < x0 : +t.x > x1)).map((t) => {
    const y = ys.find((g) => close(g, +t.y - 5));
    assert.ok(y !== undefined, `số ${t.t} ở trục ${side} phải đặt ngay cạnh một đường lưới`);
    return { v: +t.t, y };
  });
  const thang = (lb) => {
    assert.equal(lb.length, ys.length, "đường lưới nào cũng có số ở hai trục");
    lb.sort((a, b) => b.y - a.y);
    assert.ok(lb[0].v === 0 && lb[0].y === day, "số 0 ở đường đáy");
    const k = (lb[0].y - lb[1].y) / (lb[1].v - lb[0].v);
    lb.forEach((l) => assert.ok(close(l.y, day - k * l.v), `số ${l.v} không đặt đúng vạch`));
    return (y) => (day - y) / k;
  };
  const muaTheoY = thang(truc("trai")), nhietTheoY = thang(truc("phai"));
  const thangX = tx.filter((t) => /^\d+$/.test(t.t) && t["text-anchor"] === "middle" && +t.y > day).map((t) => ({ m: +t.t, x: +t.x }));
  assert.deepEqual(thangX.map((t) => t.m), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "chữ số tháng 1–12 dưới đáy");
  const thangCua = (x) => { const g = thangX.filter((t) => Math.abs(t.x - x) < 1); assert.equal(g.length, 1, "cột, chấm phải đứng thẳng trên chữ số tháng"); return g[0].m; };
  const mua = Array(12).fill(null), nhiet = Array(12).fill(null);
  tags(svg, "rect").filter((r) => r.fill === "acc-soft" && close(num(r, "y") + num(r, "height"), day)).forEach((r) => {
    const m = thangCua(num(r, "x") + num(r, "width") / 2);
    assert.equal(mua[m - 1], null, "mỗi tháng một cột"); mua[m - 1] = Math.round(muaTheoY(num(r, "y")) * 1000) / 1000;
  });
  const cham = tags(svg, "circle").filter((c) => c.fill === "bad" && num(c, "cy") >= dinh && num(c, "cy") <= day);
  cham.forEach((c) => { const m = thangCua(num(c, "cx")); assert.equal(nhiet[m - 1], null, "mỗi tháng một chấm"); nhiet[m - 1] = Math.round(nhietTheoY(num(c, "cy")) * 1000) / 1000; });
  assert.ok(mua.every((v) => v !== null) && nhiet.every((v) => v !== null), "đủ 12 cột và 12 chấm");
  const duong = tags(svg, "polyline").filter((p) => p.stroke === "bad");
  assert.equal(duong.length, 1, "một đường nhiệt độ");
  assert.deepEqual(pts(duong[0].points), cham.map((c) => [num(c, "cx"), num(c, "cy")]), "đường nhiệt độ nối đúng các chấm");
  assert.ok(tx.some((t) => t.t === "Lượng mưa (mm)") && tx.some((t) => t.t === "Nhiệt độ (°C)"), "chú giải ghi đơn vị");
  // đọc được bằng mắt
  const hon = (a, i) => a.every((v, j) => j === i || a[i] - v >= (a === mua ? 30 : 1) - 1e-9);
  assert.ok(hon(nhiet, nhiet.indexOf(Math.max(...nhiet))) && hon(mua, mua.indexOf(Math.max(...mua))), "tháng nóng nhất, mưa nhiều nhất cao hơn hẳn các tháng khác");
  assert.ok(mua.every((v) => Math.abs(v - 100) >= 20) && nhiet.every((v) => Math.abs(v - 20) >= 1), "không cột nào sát vạch 100 mm, không chấm nào sát vạch 20 °C");
  return { mua, nhiet };
};
const viTriNho = (a) => { const m = Math.min(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị nhỏ nhất chỉ ở một tháng"); return i + 1; };
const viTriLon = (a) => { const m = Math.max(...a), i = a.indexOf(m); assert.equal(a.lastIndexOf(m), i, "giá trị lớn nhất chỉ ở một tháng"); return i + 1; };

/* ---------- bảng theo sách (OnUp-Book lop-7/lich-su-dia-li-7, page-N là trang in N − 2; lop-7/giao-duc-cong-dan-7) ---------- */
// mọi năm ghi trong kho Lịch sử và Địa lí (đề bài, lựa chọn, lời giải) phải có ở đây, kèm sự kiện và trang sách in năm 2026; năm hiện tại ghi
// riêng ở NAM_KHAC. Đã xem ảnh trang: năm văn bia Tiến sĩ đầu tiên (1484) và khoa thi được ghi danh (1442) ở tr. 87; bảng tình hình chính trị
// của Chăm-pa (988 – 1220, 1220 – 1353, cuối thế kỉ XIV – 1471, 1471 – đầu thế kỉ XVI) ở tr. 91 (chữ OCR không đọc được cột giai đoạn); năm đo
// nhiệt độ thấp nhất ở châu Nam Cực là 1967 (tr. 164, chữ OCR đọc nhầm 1987; kho không dùng năm này).
const NAM_SACH = {
  1009: "nhà Lý thành lập (Đại Việt thời Lý 1009 – 1225, tr. 51)", 1010: "dời đô ra Thăng Long (tr. 53)", 1042: "bộ Hình thư (tr. 54)",
  1054: "đổi tên nước là Đại Việt (tr. 53)", 1070: "dựng Văn Miếu (tr. 57)", 1075: "khoa thi đầu tiên (tr. 57); kháng chiến chống Tống 1075 – 1077 (tr. 58)",
  1077: "phòng tuyến sông Như Nguyệt (tr. 60)", 1225: "nhà Lý kết thúc (tr. 51)", 1226: "nhà Trần thành lập (Đại Việt thời Trần 1226 – 1400, tr. 62)",
  1232: "kì thi Thái học sinh (tr. 66)", 1400: "Hồ Quý Ly lập ra nhà Hồ (tr. 75)", 1527: "Đại Việt thời Lê sơ (1428 – 1527, tr. 77)",
  1069: "vua Chăm-pa cắt ba châu cho Đại Việt (tr. 91)", 1220: "Chăm-pa thịnh đạt từ năm 1220 (tr. 91)", 1353: "đến năm 1353 (tr. 91)",
  1258: "kháng chiến chống quân Mông Cổ (tr. 68 – 69)", 1285: "kháng chiến chống quân Nguyên lần thứ hai (tr. 69 – 71)",
  1287: "quân Nguyên xâm lược lần thứ ba (tr. 71)", 1288: "trận Bạch Đằng (tr. 72)", 1397: "Hồ Quý Ly ép vua Trần dời đô (tr. 74)",
  1406: "quân Minh sang xâm lược (tr. 76)", 1407: "kháng chiến của nhà Hồ thất bại (tr. 76)", 1416: "hội thề Lũng Nhai (tr. 79)",
  1418: "Lê Lợi xưng Bình Định Vương (tr. 79)", 1423: "những năm đầu của cuộc khởi nghĩa (1418 – 1423, tr. 79)",
  1424: "nghĩa quân giải phóng Nghệ An (tr. 80)", 1425: "mở rộng hoạt động (1424 – 1425, tr. 80)",
  1426: "tiến quân ra Bắc (tr. 80)", 1427: "Chi Lăng – Xương Giang (tr. 81)", 1428: "Lê Lợi lên ngôi (tr. 83)",
  1442: "khoa thi được ghi danh ở văn bia Tiến sĩ đầu tiên (tr. 87); Ngô Sỹ Liên đỗ Tiến sĩ (tr. 88)", 1471: "biên giới Đại Việt đến đèo Cù Mông (tr. 84)",
  1484: "soạn văn bia Tiến sĩ đầu tiên (tr. 87)", 1492: "C. Cô-lôm-bô đến châu Mỹ (tr. 141)", 1497: "A-mê-ri-gô Ve-xpu-xi (tr. 141)",
  1503: "A-mê-ri-gô Ve-xpu-xi (tr. 141)", 1820: "phát hiện lục địa Nam Cực (tr. 162)", 1911: "A-mun-sen tới cực Nam (tr. 162)",
  1959: "Hiệp ước châu Nam Cực (tr. 162)", 2011: "UNESCO ghi danh thành Tây Đô (tr. 75)", 2020: "tỉ lệ dân đô thị Trung và Nam Mỹ (tr. 152)"
};
const NAM_KHAC = [2026];
// trục thời gian khởi nghĩa Lam Sơn: [chữ nhận ra trong ô, năm theo sách, cách ghi năm trong lời giải]
const SU_KIEN = [["hội thề ở Lũng Nhai", 1416, "1416"], ["Bình Định Vương", 1418, "1418"], ["giải phóng Nghệ An", 1424, "1424"], ["đánh tan ở Chi Lăng", 1427, "1427"]];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
// các cuộc tiến quân của nghĩa quân Lam Sơn (tr. 80): nơi đi, nơi đến, năm
const TIEN_QUAN = [["Lam Sơn", "Nghệ An", 1424], ["Nghệ An", "Đèo Hải Vân", 1425], ["Lam Sơn", "Đông Quan", 1426]];
// ba khu vực địa hình của lục địa Ô-xtrây-li-a từ tây sang đông (tr. 157 – 158): tên, độ cao trung bình
const KHU_VUC = [["sơn nguyên tây Ô-xtrây-li-a", "dưới 500 m"], ["đồng bằng Trung tâm", "dưới 200 m"], ["dãy Trường Sơn Ô-xtrây-li-a", "800 – 1 000 m"]];
// các tầng của rừng A-ma-dôn (tr. 154): tầng, độ cao thấp nhất, cao nhất (m)
const TANG = [["Tầng vượt tán", 50, 60], ["Tầng tán", 30, 45]];
// thế kỉ ghi cạnh một sự kiện: [chữ nhận ra trong câu, năm theo sách] (câu “năm … thuộc thế kỉ …” tính lại từ năm)
const THE_KI = [["biên giới Đại Việt được mở rộng", 1471], ["tiến vào nước ta lần thứ ba", 1287]];

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0] hoặc a). */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const so = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const hieuNam = (q, a, b) => { const y = [...new Set(nam(q.q))]; assert.deepEqual(y, [a, b], "các năm trong đề"); assert.ok(q.x.includes(`${b} − ${a} = ${b - a}`), "lời giải ghi phép trừ"); return b - a; };
let namHoi = null; // năm của mốc được hỏi trên trục thời gian (câu khác trong kho không ghi năm này)
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Quan sát trục thời gian về cuộc khởi nghĩa", right: (q) => {
    const moc = docTruc(q.svg), sk = q.o.map(suKien), x = q.x.toLowerCase(), hoi = /[Mm]ốc (\(\d\))/.exec(q.q)[1];
    assert.deepEqual(moc.map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"], "bốn mốc (1) – (4) theo thứ tự năm");
    moc.forEach((m) => { assert.ok(x.includes(`mốc ${m.nhan} là năm ${m.nam}`), "lời giải ghi năm của mốc " + m.nhan); assert.ok(sk.some(([, y]) => y === m.nam), `mốc ${m.nhan} (năm ${m.nam}) là năm của một sự kiện trong các lựa chọn`); });
    sk.forEach(([, , ghi]) => assert.ok(q.x.includes("năm " + ghi), "lời giải ghi năm " + ghi));
    assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
    namHoi = moc.find((m) => m.nhan === hoi).nam; return q.o.find((o) => suKien(o)[1] === namHoi); } },
  { id: L.de1, has: "Văn bia Tiến sĩ đầu tiên", right: (q) => { assert.equal(q.unit, "năm"); return hieuNam(q, 1442, 1484); } },
  { id: L.de1, has: "của địa điểm A ở ven biển phía đông", right: (q) => {
    const { mua, nhiet } = docBieuDo(q.svg), nong = viTriLon(nhiet), lanh = viTriNho(nhiet), tong = sum(mua);
    assert.ok(/Ô-xtrây-li-a/.test(q.q) && nong === 1 && lanh === 7, "địa điểm ở bán cầu Nam: nóng nhất tháng 1, lạnh nhất tháng 7");
    const LUAT = [
      [/^Nhiệt độ các tháng (\d+), (\d+), (\d+) thấp hơn các tháng (\d+), (\d+), (\d+)\.$/, (m) => Math.max(...[1, 2, 3].map((k) => nhiet[m[k] - 1])) < Math.min(...[4, 5, 6].map((k) => nhiet[m[k] - 1]))],
      [/^Tổng lượng mưa cả năm lớn hơn ([\d ]+) mm\.$/, (m) => tong > val(m[1])],
      [/^Tháng (\d+) là tháng lạnh nhất trong năm\.$/, (m) => +m[1] === lanh],
      [/^Có (\d+) tháng lượng mưa dưới (\d+) mm\.$/, (m) => mua.filter((v) => v < +m[2]).length === +m[1]]
    ];
    assert.ok(q.x.includes(`khoảng ${vn(tong)} mm`) && q.x.includes(`khoảng ${nf1(Math.max(...nhiet))} °C`) && q.x.includes(`khoảng ${nf1(Math.min(...nhiet))} °C`) && q.x.includes(`từ ${Math.min(...mua)} mm`), "lời giải ghi đúng số đọc từ hình");
    return q.o.map((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "ý nào cũng có luật: " + o); return l[0][1](l[0][0]); }); } },
  { id: L.de1, has: "kí Hiệp ước châu Nam Cực", right: (q) => { assert.equal(q.unit, "năm"); return hieuNam(q, 1959, 2026); } },
  { id: L.de1, has: "lược đồ đơn giản châu Nam Cực", right: (q) => {
    const h = docNamCuc(q.svg);
    assert.ok(h.trong >= 0.9 && h.trong < 1 && h.cuc && Object.values(h.xa).every((d) => d >= 40), "lược đồ: đại bộ phận lục địa (không phải toàn bộ) trong vòng cực Nam, cực Nam ở giữa lục địa, châu lục khác ở xa");
    const LUAT = [[/^Đại bộ phận lục địa nằm phía nam vòng cực Nam$/, () => h.trong > 0.5], [/^Đại bộ phận lục địa nằm phía bắc vòng cực Nam$/, () => h.trong < 0.5],
      [/^Điểm cực Nam nằm ngoài lục địa$/, () => !h.cuc], [/^Lục địa nằm sát, nối liền với lục địa (.+)$/, (m) => { assert.ok(m[1] in h.xa, "châu lục có trên lược đồ: " + m[1]); return h.xa[m[1]] < 5; }]];
    const dung = q.o.filter((o) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "lựa chọn nào cũng có luật: " + o); return l[0][1](l[0][0]); });
    assert.equal(dung.length, 1, "đúng một lựa chọn đúng theo lược đồ");
    assert.ok(q.x.includes("bên trong đường tròn nét đứt là vòng cực Nam") && q.x.includes("điểm cực Nam ở giữa lục địa"), "lời giải nói điều đọc từ lược đồ");
    return dung[0]; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "từ năm 1397 đến năm 2011", right: (q) => { assert.equal(q.unit, "năm"); return hieuNam(q, 1397, 2011); } },
  { id: L.de2, has: "ba cuộc tiến quân của nghĩa quân Lam Sơn", right: (q) => {
    const m = docLuocDo(q.svg), [nam1] = nam(q.q), x = q.x;
    Object.entries(m).forEach(([k, v]) => {
      const t = TIEN_QUAN.filter(([a, b]) => a === v.tu && b === v.den); assert.equal(t.length, 1, `mũi tên ${k}: từ ${v.tu} đến ${v.den} không có trong bảng`);
      assert.ok(x.includes(`Mũi tên ${k} đi `) && x.includes(v.tu) && x.includes(v.den.replace(/^Đèo/, "đèo")), "lời giải nói mũi tên " + k);
      assert.equal(v.huong, v.den === "Đông Quan" ? "bắc" : "nam", `mũi tên ${k}: hướng ${v.huong}`);
    });
    const dung = Object.entries(m).filter(([, v]) => TIEN_QUAN.find(([a, b, y]) => a === v.tu && b === v.den && y === nam1));
    assert.ok(dung.length === 1 && /tiến quân ra Bắc/.test(q.q) && dung[0][1].den === "Đông Quan", "đúng một mũi tên là cuộc tiến quân ra Bắc năm " + nam1);
    assert.deepEqual(q.o.map((o) => /^Mũi tên \(\d\)$/.test(o) ? o.replace(/^Mũi tên /, "") : null).filter(Boolean).sort(), Object.keys(m).sort(), "các lựa chọn là các mũi tên trên lược đồ");
    return "Mũi tên " + dung[0][0]; } },
  { id: L.de2, has: "chia lục địa Ô-xtrây-li-a thành ba khu vực", right: (q) => {
    const kv = docKhuVuc(q.svg), cao = /độ cao trung bình (dưới \d+ m)/.exec(q.q)[1], i = KHU_VUC.findIndex(([, c]) => c === cao);
    assert.ok(i >= 0 && kv.length === KHU_VUC.length, "khu vực có độ cao ghi trong đề");
    KHU_VUC.forEach(([ten, c], k) => assert.ok(q.x.includes(`Khu vực ${kv[k]}`) && q.x.includes(ten) && q.x.includes(c), "lời giải ghi khu vực " + kv[k]));
    return "Khu vực " + kv[i]; } },
  { id: L.de2, has: "Một cây gỗ cao", right: (q) => {
    const [h] = so(/Một cây gỗ cao (\d+) m/, q.q), t = TANG.filter(([, a, b]) => h >= a && h <= b);
    TANG.forEach(([ten, a, b]) => assert.ok(q.q.includes(`${a} – ${b} m`) && q.q.toLowerCase().includes(ten.toLowerCase()), "đề ghi độ cao của " + ten));
    assert.equal(t.length, 1, "độ cao thuộc đúng một tầng"); assert.ok(q.x.includes(`${h} m nằm trong khoảng ${t[0][1]} – ${t[0][2]} m`), "lời giải so độ cao");
    return t[0][0]; } },
  // GDCD: tiền bán giấy vụn, tiền để dành
  { id: G.de1, has: "kg giấy vụn và bán với giá", right: (q) => {
    const [kg, gia] = so(/được (\d+) kg giấy vụn và bán với giá ([\d ]+) đồng một ki-lô-gam/, q.q), tong = kg * gia, v = tong / 2;
    assert.ok(/một nửa số tiền/.test(q.q) && Number.isInteger(v) && q.unit === "đồng" && q.x.includes(`${kg} × ${vn(gia)} = ${vn(tong)}`) && q.x.includes(`${vn(tong)} : 2 = ${vn(v)}`), "lời giải ghi phép tính"); return v; } },
  { id: G.de2, has: "Mai đặt mục tiêu để dành", right: (q) => {
    const [tien, pt, thang] = so(/cho ([\d ]+) đồng tiêu vặt\. Mai đặt mục tiêu để dành (\d+)% số tiền đó\. Sau (\d+) tháng/, q.q), mot = (tien * pt) / 100, v = mot * thang;
    assert.ok(Number.isInteger(mot) && q.unit === "đồng" && q.x.includes(`${vn(tien)} × ${pt} : 100 = ${vn(mot)}`) && q.x.includes(`${vn(mot)} × ${thang} = ${vn(v)}`), "lời giải ghi phép tính"); return v; } }
];

const KHO = {}; // mã pool → câu trong kho (câu của hai đề cố định, mỗi câu ghi src)
[L, G].forEach((s) => {
  const p = bank(s.pool), de = s.from.map(bank);
  assert.ok(de.every((d) => d.minutes === p.minutes && d.n === p.n && d.questions.length === d.n), s.pool + ": hai đề cùng số phút, số câu như danh mục");
  assert.equal(p.questions.length, sum(de.map((d) => d.n)), s.pool + ": kho là câu của hai đề cố định, không có câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src)), s.pool + ": câu nào cũng thuộc một đề cố định");
  KHO[s.pool] = p.questions;
});
const kho = Object.values(KHO).flat();
// tên ngắn của câu để in: “lsdl-de1#3”, “gdcd-de2#14”
const ten = new Map();
[L, G].forEach((s) => s.from.forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/7-ck2-/, "-") + "#" + (i + 1)))));
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0];
  if (typeof want === "number") assert.ok(typeof got === "number" && close(got, want), at + ": đáp án " + got + ", tính được " + want);
  else assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  checked.add(q); n++;
});
// câu trả lời bằng số, câu điền có đáp án là số, câu có hình, câu sắp xếp, câu nối nào cũng phải được tính lại ở trên
kho.filter((q) => q.type === "num" || q.svg || q.type === "order" || q.type === "match" || (q.type === "fill" && /^[\d\s,.−-]+$/.test(q.ans[0]))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.ok(KHO[L.pool].filter((q) => q.svg).length >= 5 && L.from.every((id) => KHO[L.pool].filter((q) => q.src === id && q.svg).length >= 2), "Lịch sử và Địa lí: năm câu có hình, đề nào cũng có từ hai câu");
assert.ok(L.from.concat(G.from).every((id) => KHO[id.startsWith("lsdl") ? L.pool : G.pool].some((q) => q.src === id && q.type === "num")), "đề nào cũng có câu trả lời bằng số");

// năm: mọi năm ghi trong kho Lịch sử và Địa lí có trong bảng năm theo sách (hay là năm hiện tại); “năm … thuộc thế kỉ …” tính lại từ năm;
// câu nhắc một sự kiện ở THE_KI kèm “(đầu, giữa, cuối) thế kỉ …” thì thế kỉ tính lại từ năm của sách
{
  const KHUC = { "đầu": [1, 30], "giữa": [31, 70], "cuối": [71, 100] }, dung = (y, khuc, r) => theKi(y) === r && (!khuc || ((y - 1) % 100) + 1 >= KHUC[khuc][0] && ((y - 1) % 100) + 1 <= KHUC[khuc][1]);
  const cau = (s) => String(s).split(/(?<=[.;?!])\s+/), suKienKi = (s) => THE_KI.filter(([k]) => s.includes(k));
  let soKi = 0, soNam = 0;
  KHO[L.pool].forEach((q) => {
    chu(q).forEach((t) => [...t.matchAll(/(?<!\d)(\d{3,4})(?![\d,]| \d{3})/g)].map((m) => +m[1]).filter((y) => y >= 900 && y <= 2100).forEach((y) => { assert.ok(NAM_SACH[y] || NAM_KHAC.includes(y), `năm ${y} không có trong bảng năm theo sách: “${t.slice(0, 60)}”`); soNam++; }));
    chu(q).forEach((t) => [...t.matchAll(/[Nn]ăm (\d{1,4}) thuộc thế kỉ ([IVX]+)\b/g)].forEach((m) => { assert.equal(m[2], theKi(+m[1]), `“${m[0]}”: năm ${m[1]} thuộc thế kỉ ${theKi(+m[1])}`); soKi++; }));
    const ki = (s, ngu) => { const m = /(?:(đầu|giữa|cuối) )?thế kỉ ([IVX]+)\b/.exec(s), e = suKienKi(ngu + " " + s); return m && e.length === 1 ? { ok: dung(e[0][1], m[1], m[2]), m, e: e[0] } : null; };
    [q.x].concat(q.type === "mc" ? [q.q, q.o[0]] : [q.q]).forEach((t) => cau(t).forEach((s) => { const k = ki(s, ""); if (k) { assert.ok(k.ok, `“${s}”: ${k.e[0]} năm ${k.e[1]}, thế kỉ ${theKi(k.e[1])}`); soKi++; } }));
  });
  assert.ok(soKi >= 2 && soNam >= 30, "Lịch sử và Địa lí: có câu, lời giải ghi năm, thế kỉ để tính lại"); n += soKi;
}

/* ---------- mức độ và ma trận ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”, “. ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, |\. /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ý nào", "nào đúng", "nào sai", "nào sau", "sau đây"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
// chủ đề ôn (đúng chữ chủ đề của kho giữa kì II cùng môn) và chủ đề mới của mỗi kho
const ON = { [L.pool]: ["Đại Việt thời Lý (1009 – 1225)", "Đại Việt thời Trần (1226 – 1400)", "Vị trí, phạm vi châu Mỹ. Tự nhiên Bắc Mỹ"],
  [G.pool]: ["Phòng, chống bạo lực học đường", "Quản lí tiền", "Phòng, chống tệ nạn xã hội"] };
[L, G].forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = KHO[s.pool], N = p.n, de = s.from.map((id) => bank(id).questions);
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  const b = Math.round(0.4 * N), h = Math.round(0.32 * N);
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [b, h, N - b - h], s.pool + ": ma trận 40% Biết, 32% Hiểu, 28% Vận dụng");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
  });
  // chủ đề ôn có ở kho giữa kì II cùng môn, chủ đề mới thì không; phần trọng tâm (chủ đề mới) nhiều câu hơn phần ôn
  const g2 = bank(s.gk2).pool.matrix, on = ON[s.pool];
  Object.keys(M).forEach((t) => assert.equal(t in g2, on.includes(t), (on.includes(t) ? "chủ đề ôn phải có ở kho giữa kì II: " : "chủ đề mới không trùng chữ chủ đề của kho giữa kì II: ") + t));
  const soOn = sum(Object.entries(M).filter(([t]) => on.includes(t)).map(([, v]) => sum(v))), soMoi = N - soOn;
  assert.ok(soOn >= 1 && soMoi > soOn, `${s.pool}: phần trọng tâm (${soMoi} câu) nhiều câu hơn phần ôn (${soOn} câu)`);
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
    assert.ok((`chu-de:7:${s.file.replace(/^7-|\.js$/g, "")}:` + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t);
  });
  const tf4 = K.filter((q) => q.type === "tf4"), kieu = {};
  assert.ok(tf4.length >= 4 && !K.some((q) => q.type === "essay"), s.pool + ": ít nhất 4 câu đúng/sai 4 ý, không có câu tự luận");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Math.max(...Object.values(kieu)) <= Math.ceil(tf4.length / 3), s.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp nhiều quá: " + JSON.stringify(kieu));
  // đáp án đúng không dài hơn hẳn các lựa chọn sai (Rút ra N2, N22)
  K.filter((q) => q.type === "mc").forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
  // đáp án đúng không hay là lựa chọn dài nhất hay ngắn nhất (Rút ra N9-ck1-tin-congnghe): mỗi kiểu không quá một phần ba số câu nhiều lựa chọn
  {
    const mc = K.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
    assert.ok(mc.filter((q) => hon(q, (a, b2) => a > b2)).length <= mc.length / 3, s.pool + ": đáp án đúng là lựa chọn dài nhất ở quá một phần ba số câu nhiều lựa chọn");
    assert.ok(mc.filter((q) => hon(q, (a, b2) => a < b2)).length <= mc.length / 3, s.pool + ": đáp án đúng là lựa chọn ngắn nhất ở quá một phần ba số câu nhiều lựa chọn");
  }
  // đáp án không lặp chữ của nhãn chủ đề trên câu (Rút ra N6, N16b), trừ khi mọi lựa chọn cùng có chữ đó
  K.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => { if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); });
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 6 (Rút ra N25, như tests/lsdl-gdcd7-gk2.js): đề bài cùng các lựa chọn, ô nối,
  // ô sắp xếp có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với
  // một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool)), lop6 = { "7-lsdl.js": "6-lsdl.js", "7-gdcd.js": "6-gdcd.js" }[s.file];
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(cu.some((e) => e.f === lop6) && s.cu.every((d) => cu.some((e) => e.at.startsWith(d))), s.pool + ": có kho lớp 6 và kho cuối kì I, giữa kì II cùng môn để so");
    const gan = [];
    K.forEach((q) => { const c = capAm(q); cu.forEach((e) => {
      const chung = [...c].filter((x) => e.c.has(x)).length;
      if (chung / Math.min(c.size, e.c.size) >= 0.5) gan.push(`${e.at} ~ ${ten.get(q)} “${q.q.slice(0, 50)}”: ${[...c].filter((x) => e.c.has(x)).join(", ")}`);
    }); });
    assert.deepEqual(gan, [], s.pool + ": gần trùng câu của kho cũ:\n" + gan.join("\n"));
  }
  const seen = new Set();
  for (let k = 0; k < 12 * K.length; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, N);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, K.length, s.pool + ": rút thử nhiều lần phải gặp đủ câu của kho");
  // học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó
  s.from.forEach((lam) => {
    const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null); // lịch sử câu như PoolHist
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, N);
      assert.ok(d.questions.every((q) => q.src !== lam), `${s.pool}: đã làm hết ${lam} thì không rút lại câu của đề đó`);
    }
  });
});
// Lịch sử và Địa lí: số câu Lịch sử, Địa lí của mỗi đề ghi đúng ở note (chủ đề Lịch sử đứng trước chủ đề Địa lí đầu tiên); GDCD: số câu ôn,
// số câu trọng tâm ghi đúng ở note
{
  const T = Object.keys(bank(L.pool).pool.matrix), dau = T.indexOf("Vị trí, phạm vi châu Mỹ. Tự nhiên Bắc Mỹ"); assert.ok(dau > 0);
  L.from.forEach((id) => { const d = bank(id), ls = d.questions.filter((q) => T.indexOf(q.topic) < dau).length; assert.ok(d.note.includes(`${ls} câu Lịch sử, ${d.n - ls} câu Địa lí`), id + ": note ghi số câu Lịch sử, Địa lí"); });
  G.from.forEach((id) => { const d = bank(id), on = d.questions.filter((q) => ON[G.pool].includes(q.topic)).length; assert.ok(d.note.includes(`ôn Bài 7–9 (bạo lực học đường, quản lí tiền, tệ nạn xã hội) ${on} câu; trọng tâm Bài 10`) && d.note.includes(`gia đình) ${d.n - on} câu`), id + ": note ghi số câu ôn, số câu trọng tâm"); });
}
// GDCD: câu tình huống là chính (Rút ra N9-ck1-lsdl-gdcd): đề bài (câu đúng/sai 4 ý: cả các ý) kể việc làm, lời nói của một người cụ thể
// (tên riêng, “Anh”, “Chú”, “Ông”…) hay của một nơi, một nhóm cụ thể (“Lớp”, “Xóm”, “Gia đình”, “Nhà”); từ một nửa kho
{
  const AI = "Anh|Chị|Chú|Cô|Bố|Mẹ|Ông|Bà|Bác|Nhóm|Xã|Xóm|Lớp|Trường|Gia đình|Nhà|Một số người|Một người|Một bạn";
  const TEN = "Tú|Pả|Linh|Hoa|Nga|Tuấn|Thảo|Hằng|Duy|Toàn|Phong|Khoa|Minh|Hùng|Mai|Khang|Bình|Lan|Vy|Hạnh|Long|Thu|Tâm|Trung|Hoà";
  const RE = new RegExp(`(?<!\\p{L})(?:${AI}|${TEN})(?!\\p{L})`, "u");
  const tinhHuong = (q) => RE.test(q.q + (q.type === "tf4" ? " " + q.o.join(" ") : ""));
  assert.ok(tinhHuong({ q: "Chú Bình uống rượu say." }) && tinhHuong({ q: "Mỗi ý sau đúng hay sai?", type: "tf4", o: ["Minh nói dối bố mẹ."] }) && !tinhHuong({ q: "Quản lí tiền là gì?" }) && !tinhHuong({ q: "Tệ nạn xã hội gây ra hậu quả nào?" }), "tự thử câu tình huống");
  const K = KHO[G.pool], th = K.filter(tinhHuong).length;
  assert.ok(th * 2 >= K.length, `GDCD: câu tình huống mới có ${th}/${K.length}`);
  console.log(`GDCD: ${th}/${K.length} câu tình huống.`);
}
// chữ như sách in năm 2026: không “huyện”, “63 tỉnh”, tên tỉnh đã nhập năm 2025 (trừ tên phường như sách: phường Nam Định); dấu thanh kiểu sách
// (hoá, thuỷ, khoẻ); số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
kho.forEach((q) => chu(q).concat(q.type === "fill" ? q.ans : []).forEach((s) => {
  const at = q.src + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  const s2 = s.replace(/Thái Bình Dương|phường Nam Định|Bình Định Vương/g, "");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s2), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|thụy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu sách (hoá, thuỷ, khoẻ)");
  assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách");
}));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
[L, G].forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

/* ---------- câu ôn không trùng câu cùng chủ đề của kho giữa kì II (lời giao việc, như tests/khtn7-ck2.js): đề bài, chuỗi 6 từ của đề bài,
   đáp án ---------- */
const GK2 = {}; // mã pool → câu của kho giữa kì II cùng môn ở các chủ đề ôn
[L, G].forEach((s) => { GK2[s.pool] = bank(s.gk2).questions.filter((p) => ON[s.pool].includes(p.topic)); });
{
  const tuThuong = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
  const chuoiTu = (s, k) => { const w = tuThuong(s), r = []; for (let i = 0; i + k <= w.length; i++) r.push(w.slice(i, i + k).join(" ")); return r; };
  [L, G].forEach((s) => KHO[s.pool].filter((q) => ON[s.pool].includes(q.topic)).forEach((q) => GK2[s.pool].filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + p.src + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(goc(q.q), goc(p.q), at + "đề bài trùng câu của kho giữa kì II");
    const c6 = chuoiTu(q.q, 6).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho giữa kì II: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(goc(q.o[0]), goc(p.o[0]), at + "đáp án trùng câu của kho giữa kì II");
    if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), at + "đáp án số trùng câu của kho giữa kì II");
  })));
}

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/lsdl-gdcd7-gk2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung các chủ đề, đề
   “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung, hai chiều) và với lời
   dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); câu trục
   thời gian: câu khác không ghi năm của mốc được hỏi. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì
   chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của môn mà tests/soat-nhap.js
   không coi là lộ đáp án (cụm của tên bài, lời khuyên chung có ở nhiều câu tình huống). ---------- */
const CUM_CHUNG = ["có thể bị", "và gia đình", "dùng ma tuý", "chất ma tuý", "với bố mẹ", "bố mẹ và", "bị bắt nạt", "nhất thế giới", "ông bà nội",
  "và em trai", "vì đó là", "gia đình được"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so_ = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const C = p.note ? [p.q] : chu(p), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so_.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const loAll = [], chuAll = [];
[L, G].forEach((s) => {
  const gk2 = GK2[s.pool], laKho = new Set(KHO[s.pool]);
  gk2.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/7-gk2-/, "-gk2-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
  const notes = [...new Set(s.from.map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.pool.slice(0, 4) + "-note" + (i + 1) }));
  const cungLuc = (p, q) => p.note || (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
  const r = doLo(KHO[s.pool].concat(gk2, notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
// câu trục thời gian: năm của mốc được hỏi không có ở câu khác của kho
{
  assert.ok(namHoi, "đã đọc trục thời gian");
  const truc = kho.find((q) => q.q.includes("Quan sát trục thời gian về cuộc khởi nghĩa"));
  KHO[L.pool].filter((q) => q !== truc && chu(q).some((t) => coCum(t, String(namHoi)))).forEach((q) => loAll.push(`${ten.get(q)} → ${ten.get(truc)}: năm ${namHoi}`));
}
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N7-ck2-lsdl-gdcd): dòng của bước dò lộ trên (DO_LO=1) và dòng của tests/soat-nhap.js (dò lộ chặt hơn: chuỗi 3 từ) đã xem tay,
// không lộ thật
const DA_XEM = [];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 42”, lựa chọn đúng
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Lục địa Ô-xtrây-li-a nằm ở phía nào"), khac2 = tim("Ai có trách nhiệm ngăn chặn bạo lực học đường");
  assert.ok(khac && khac2, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("Văn bia Tiến sĩ đầu tiên"), gia(khac, "Ví dụ: 1484 − 1442 = 42 (năm).")]), ["42"]);
  assert.deepEqual(thu([tim("Tháng 1 năm 1258, quân Mông Cổ"), gia(khac, "Vua Trần Thái Tông chỉ huy.")]), ["Trần Thái Tông"]);
  assert.deepEqual(thu([tim("Chị Hoa nhận được cuộc gọi báo trúng thưởng"), gia(khac2, "Đó là lừa đảo chiếm đoạt tài sản.")]), ["Lừa đảo chiếm đoạt tài sản"]);
  assert.deepEqual(thu([tim("Mai đặt mục tiêu để dành"), gia(khac2, "Số tháng là 6.")]), []); // số dưới 10 không dò
}

/* ---------- không lặp kho cuối kì I, giữa kì II cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của hai kho đó;
   đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của hai kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
const soKhoCu = () => [L, G].forEach((s) => {
  const cu = BANKS.filter((b) => s.cu.some((d) => b.id.startsWith(d))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(cu.length >= 100, "có kho cuối kì I, giữa kì II để so: " + s.cu.join(", "));
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau).filter(Boolean); // đáp án là câu trích (TRICH) thì bỏ
  const deCu = cu.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(cu.flatMap(daCu));
  const trung = KHO[s.pool].flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I, giữa kì II " + s.cu.join(", ") + ":\n" + [...new Set(trung)].join("\n"));
  KHO[s.pool].forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cuối kì I, giữa kì II: " + d)));
});

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ (người, nước, địa danh, triều đại, tác phẩm, chức quan, tổ chức) và tên văn bản luật như sách: mỗi tên tính là một từ
const GOP = ["ly cong uan", "ly thuong kiet", "ly thai to", "ly thai tong", "ly thanh tong", "ly chieu hoang", "tran canh", "tran thu do",
  "tran quoc tuan", "tran quoc toan", "tran nhan tong", "tran thai tong", "tran thanh tong", "tran anh tong", "tran khanh du", "tran binh trong",
  "tran quang khai", "le van huu", "chu van an", "tue tinh", "ho quy ly", "ho han thuong", "ho nguyen trung", "le loi", "le lai", "nguyen trai",
  "nguyen chich", "nguyen xi", "le thai to", "le thanh tong", "ngo sy lien", "luong the vinh", "than nhan trung", "do nhuan", "phan huy chu",
  "ngot luong hop thai", "hot tat liet", "thoat hoan", "toa do", "o ma nhi", "vuong thong", "lieu thang", "moc thanh", "truong phu",
  "binh dinh vuong", "lung nhai", "lam son", "chi lang", "xuong giang", "tot dong", "chuc dong", "dong quan", "dong do", "tay do", "da bang",
  "lam kinh", "hai van", "cu mong", "binh le nguyen", "dong bo dau", "bach dang", "van don", "cua luc", "tay ket", "ham tu", "chuong duong",
  "van kiep", "thien truong", "bo chinh", "dia ly", "ma linh", "do ban", "cha ban", "vi giay a", "phu nam", "chan lap", "mo xoai", "dong nai",
  "ang co", "hin du giao", "si va", "dai ngu", "dai viet", "dai co viet", "thang long", "hoa lu", "dai la", "quoc tu giam", "van mieu",
  "thai y vien", "quoc su vien", "quoc trieu hinh luat", "dai viet su ky toan thu", "dai viet su ky", "hoi tao dan", "thai hoc sinh",
  "sung than co", "no lien chau", "thong bao hoi sao", "hich tuong si", "sat that", "cham pa", "ai lao", "an duong vuong", "phu tho",
  "quang ninh", "quang tri", "thanh hoa", "nghe an", "gia lai", "dak lak", "khanh hoa", "ninh binh", "ha tinh", "ha noi", "hai phong",
  "bac ninh", "hung yen", "lang son", "lao cai", "da nang", "chau my", "bac my", "nam my", "trung my", "chau a", "chau au", "chau phi",
  "chau dai duong", "chau nam cuc", "nam cuc", "nam dai duong", "thai binh duong", "dai tay duong", "bac bang duong", "an do duong",
  "o xtray li a", "niu di len", "me la ne di", "mi cro ne di", "po li ne di", "ta xma ni a", "truong son o xtray li a", "truong son",
  "a ma don", "an det", "a ta ca ma", "chi le", "bra xin", "co lom bi a", "guy a na", "la not", "la pla ta", "pam pa",
  "pe ru", "ca ri be", "my la tinh", "anh dieng", "mon go lo it", "o ro pe o it", "ne gro it", "tay ban nha", "bo dao nha", "ca na van",
  "a me ri go ve xpu xi", "co lom bo", "ma gien lang", "ga ma", "di a xo", "ngu ho", "ho thuong", "mi si gan", "hu ron", "e ri e", "on ta ri o",
  "be linh hao den", "la da rep", "a mun sen", "can gu ru", "hoa ky", "ca na da", "unesco", "cuoc chien tranh mot tram nam",
  "luat hon nhan va gia dinh", "bo luat hinh su", "bo luat dan su", "luat phong chong ma tuy", "nghi dinh", "nd cp", "ngu binh u nong",
  "tich tieu thanh dai", "thai son"
].sort((a, b) => b.length - a.length);
// tên văn bản luật, tên bài, câu tục ngữ, ca dao, câu nói trích nguyên văn không tính là chép sách
const TRICH = ["Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017, 2025)", "Luật Phòng, chống ma tuý năm 2025", "Nghị định số 80/2017/NĐ-CP",
  "Bộ luật Dân sự năm 2015", "Luật Hôn nhân và Gia đình năm 2014", "ngụ binh ư nông", "vườn không nhà trống", "Hiền tài là nguyên khí của quốc gia",
  "Thần không sợ đánh, chỉ sợ lòng dân không theo thôi", "Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra",
  "Anh em như thể tay chân / Rách lành đùm bọc, dở hay đỡ đần", "Tích tiểu thành đại", "Có công mài sắt, có ngày nên kim", "Uống nước nhớ nguồn",
  "Lá lành đùm lá rách", "tránh chỗ mạnh, đánh chỗ yếu", "lá phổi xanh", "Ba lần kháng chiến chống quân xâm lược Mông – Nguyên",
  "ba lần kháng chiến chống quân xâm lược Mông – Nguyên", "Vương quốc Chăm-pa và vùng đất Nam Bộ từ đầu thế kỉ X đến đầu thế kỉ XVI",
  "từ đầu thế kỉ X đến đầu thế kỉ XVI", "từ thế kỉ X đến đầu thế kỉ XVI", "khai thác, sử dụng và bảo vệ rừng A-ma-dôn",
  "Quyền và nghĩa vụ của công dân trong gia đình", "quyền và nghĩa vụ của công dân trong gia đình", "Di sản Văn hoá thế giới",
  "Các cuộc đại phát kiến địa lí", "Đô thị: Lịch sử và hiện tại"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => { let t = " " + TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); }); return t.replace(/[aeiouy]+/g, "a").trim(); });
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const w = tuCua(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || []);
const boChuoi = (ds, k) => { const out = new Map(); ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (!out.has(c)) out.set(c, new Set()); out.get(c).add(id); } }); return out; };
const bao = (bo, k) => [...new Set(kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].filter((c) => bo.has(c)).map((c) => `${ten.get(q)} ~ ${[...bo.get(c)].join(", ")}: ${c}`)))];
soKhoCu();
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  assert.ok(["lich-su-dia-li-7", "giao-duc-cong-dan-7"].every((c) => SACH.some((f) => f.includes(path.join("lop-7", c)))), "OnUp-Book có Lịch sử và Địa lí 7, Giáo dục công dân 7");
  const ds = SACH.map((f) => [path.basename(path.dirname(f)), fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + bao(boChuoi(ds, 6), 6).join("\n"));
  assert.deepEqual(bao(boChuoi(ds, 8), 8), [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
{
  const cua = new Set(L.from.concat(G.from, [L.pool, G.pool]));
  const ds = BANKS.filter((b) => !cua.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => [b.id, truong(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).join(" | ")]));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + bao(boChuoi(ds, 5), 5).join("\n"));
  assert.deepEqual(bao(boChuoi(ds, 8), 8), [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + [L, G].map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
