// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 8 cuối năm của Phiên N8-ck2-lsdl-gdcd: Lịch sử và Địa lí (data/banks/8-lsdl.js;
// Lịch sử Bài 12–19, trọng tâm Bài 17–19; Địa lí Bài 9–12, trọng tâm Bài 11–12; hai Chủ đề chung) và GDCD (8-gdcd.js; Bài 7–10, trọng tâm
// Bài 9–10), theo mẫu tests/lsdl-gdcd8-gk2.js, tests/khtn8-ck2.js. Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia
// theo ma trận); kho Lịch sử và Địa lí có thêm câu riêng của đề ngẫu nhiên (bù cho các chủ đề mới đủ 10 câu chấm tự động), kho GDCD không có
// câu riêng; số câu, số đề lấy từ danh mục. Câu có phép tính, có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has, đúng
// một câu trong hai kho, đúng đề ghi ở id); so đáp án với kết quả tính bằng code: trả lời bằng số ans, trắc nghiệm o[0], đúng/sai 4 ý a,
// sắp xếp o, nối cột r (theo l).
// Lịch sử và Địa lí: số năm (mọi năm ghi trong kho phải có trong bảng năm theo sách NAM_SACH hay là năm của số liệu giả định NAM_KHAC),
// trình tự sự kiện của hai câu sắp xếp và của trục thời gian (bảng SU_KIEN), số năm từ 1858 đến 1884, thế kỉ ghi cạnh một sự kiện (THE_KI),
// cuộc khởi nghĩa – người lãnh đạo (KN_CAN_VUONG), địa điểm du lịch biển – tỉnh (DU_LICH_BIEN), tỉ lệ loài cá có giá trị kinh tế cao, lượng
// nước sông Cửu Long so với sông Hồng (số theo sách); bốn hình đọc lại bằng code: trục thời gian (như tests/lsdl-gdcd8-gk2.js; mốc được hỏi
// khớp năm của sự kiện), sơ đồ các vùng biển (docTau: các tàu nằm giữa hai vạch hải lí liền nhau, vùng biển theo VUNG_BIEN), lược đồ các
// cuộc hành quân của Pháp (docLuocDo như tests/lsdl-gdcd7-ck2.js: mũi tên nối hai địa danh, nhãn ngay cạnh), biểu đồ cột rác thải nhựa
// (docCot: cột khớp trục, số ở đỉnh cột); chữ trong hình từ cỡ 13, trong khung, không đè nhau. GDCD: luật – hành vi bị cấm (LUAT_CAM), việc
// làm – tai nạn (TAI_NAN), giờ làm việc của người chưa thành niên (GIO_LAM, Bộ luật Lao động năm 2019), số tiền còn lại sau các khoản thiết
// yếu, tuổi tối thiểu nhận vào làm việc; tên luật như sách in năm 2026 (LUAT), Hiến pháp ghi “Hiến pháp năm 2013 (sửa đổi, bổ sung năm
// 2025)”, Bộ luật Lao động ghi kèm năm 2019. Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào trong hai kho cũng phải có kiểm tra
// ở đây. Sáu mã gắn vào kì thi ck2-l8, phạm vi Lịch sử và Địa lí, GDCD của kì thi như lời giao việc.
// Rồi kiểm tra mức độ và ma trận (10 – 8 – 7, đề cố định nào cũng chia đúng ma trận; ô (chủ đề, mức) nào của kho cũng có từ gấp đôi số câu
// ô đó rút, câu riêng chỉ ở ô có rút; chủ đề phần ôn đúng chữ chủ đề của kho giữa kì II cùng môn; số câu Lịch sử, Địa lí, Chủ đề chung của
// mỗi đề ghi đúng ở note, phần Lịch sử, phần Địa lí gần cân; mỗi kho có ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một phần ba; câu
// nối có một ô thừa, cặp nối không có chữ chung; đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba
// số câu nhiều lựa chọn, không lặp chữ của nhãn chủ đề; GDCD từ một nửa kho là câu tình huống; chữ như sách in năm 2026; không gần trùng
// câu của các kho cùng môn, cả 7-lsdl.js, 9-lsdl.js, 7-gdcd.js, 9-gdcd.js, kho lớp 8 cuối kì I, giữa kì II; rút thử nhiều lần ra đúng ma
// trận, gặp đủ câu; đã làm hết một đề cố định thì không rút lại câu của đề đó). Chủ đề đủ câu để ôn riêng (Quy định chung của các phiên
// N): chủ đề nào của hai kho cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn. Không lặp kho cuối kì I, giữa kì II cùng môn
// (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của hai kho đó, đáp án không trùng đáp án câu nào của hai kho đó.
// Cuối cùng: đề bài không trùng câu nào khác trong file; dò lộ đáp án giữa mọi cặp câu của kho và giữa câu của kho với câu cùng chủ đề của
// kho giữa kì II (bộ dò của tests/lsdl-gdcd8-gk2.js: số ở vị trí kết quả, cặp nối, năm của câu sắp xếp, năm của mốc được hỏi trên trục thời
// gian, đáp án bằng chữ; DO_LO=1 in ra, danh sách đã xem ở DA_XEM); bộ dò tự thử với câu cố ý lộ; có OnUp-Book thì so mọi trường chữ với
// chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng;
// DO_KHO=1 in chuỗi 5 từ).
// Chạy: node tests/lsdl-gdcd8-ck2.js → in MATH OK.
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
const L = { pool: "lsdl8-ck2-ngau-nhien", ck1: "lsdl8-ck1-", gk2: "lsdl8-gk2-", rieng: true }, G = { pool: "gdcd8-ck2-ngau-nhien", ck1: "gdcd8-ck1-", gk2: "gdcd8-gk2-", rieng: false };
[L, G].forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1]; s.file = p.file;
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === p.file), s.pool + ": from là hai đề cố định cùng file");
  const dau = s.pool.replace(/ngau-nhien$/, "");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(dau)).map((b) => b.id).sort(), s.from.concat(s.pool).sort(), dau + "…: hai đề cố định và đề ngẫu nhiên");
  s.gk2Pool = bank(s.gk2 + "ngau-nhien"); assert.ok(s.gk2Pool && s.gk2Pool.pool, "có kho giữa kì II " + s.gk2 + "ngau-nhien");
});
// sáu mã gắn vào kì thi cuối năm của khối 8; phạm vi của kì thi như lời giao việc
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const ck2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "ck2-l8");
  assert.ok(ck2 && ck2.grades.includes(8), "có kì thi ck2-l8 của khối 8");
  [L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => assert.ok(ck2.banks.includes(id), "ck2-l8 gắn " + id)));
  assert.ok(ck2.scope.includes("Lịch sử và Địa lí: Lịch sử Bài 12–19, trọng tâm Bài 17–19; Địa lí Bài 9–12, trọng tâm Bài 11–12; hai Chủ đề chung."), "phạm vi Lịch sử và Địa lí của ck2-l8");
  assert.ok(ck2.scope.includes("GDCD: Bài 7–10, trọng tâm Bài 9–10."), "phạm vi GDCD của ck2-l8: Bài 7–10"); }

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // “2 400 000” → 2400000, “2,5” → 2.5
const vn = (x) => { const [n, d] = String(x).split("."); return n.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); }; // 2400000 → “2 400 000”
const nam = (s) => [...s.matchAll(/năm (\d{1,4})(?!\d| \d)/gi)].map((m) => +m[1]); // các năm ghi trong đề, theo thứ tự
const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const theKi = (y) => LA_MA[Math.floor((y - 1) / 100)]; // năm sau Công nguyên: 1–100 thế kỉ I, 101–200 thế kỉ II…
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)); // các tiếng của một ô (như tests/lsdl4-ck2.js)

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
// mũi tên chỉ hướng bắc (như tests/lsdl-gdcd7-ck2.js): một đoạn thẳng đứng màu ink, đầu mũi tên (tam giác ink) ở trên, chữ B ở đầu mũi tên
const muiTenBac = (svg) => {
  const ln = tags(svg, "line").filter((l) => l.stroke === "ink"), tg = tags(svg, "polygon").filter((p) => p.fill === "ink"), B = texts(svg).filter((t) => t.t === "B");
  assert.ok(ln.length === 1 && num(ln[0], "x1") === num(ln[0], "x2") && tg.length === 1 && B.length === 1, "một mũi tên chỉ hướng bắc");
  const dinh = pts(tg[0].points).reduce((a, p) => (p[1] < a[1] ? p : a));
  assert.ok(dinh[1] < Math.min(num(ln[0], "y1"), num(ln[0], "y2")) && close(dinh[0], num(ln[0], "x1")) && +B[0].y - 5 < dinh[1] + 15 && Math.abs(+B[0].x - dinh[0]) < 20, "mũi tên chỉ lên trên là hướng bắc, chữ B ở đầu mũi tên");
};

/* Trục thời gian (như tests/lsdl-gdcd8-gk2.js): một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang,
   năm ghi ngay trên vạch, nhãn ghi ngay dưới vạch (cùng x với vạch); khoảng cách giữa các vạch tỉ lệ với số năm. Trả về [{ nam, nhan }] theo
   thứ tự năm. */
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

/* Sơ đồ các vùng biển (không theo tỉ lệ): ô đất liền (hình chữ nhật, chữ “Đất liền”) ở bên trái; mặt biển là một đường ngang (nét ink) bắt
   đầu từ mép phải ô đất liền; đường cơ sở là một đoạn thẳng đứng nét đứt, chữ “Đường cơ sở” ngay cạnh; mỗi vạch đứng cắt mặt biển có số hải
   lí ngay dưới (vạch đầu trùng đường cơ sở, ghi 0; số tăng từ trái sang phải); mỗi tàu là một hình thuyền (đa giác tô acc) nằm trên mặt
   biển, giữa hai vạch liền nhau, chữ cái ngay trên. Trả về { chữ của tàu: [số hải lí của vạch bên trái, của vạch bên phải] }. */
const docTau = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "sơ đồ các vùng biển");
  const ln = tags(svg, "line"), tx = texts(svg), mat = ln.filter(ngang);
  assert.equal(mat.length, 1, "sơ đồ các vùng biển: một mặt biển");
  const y = num(mat[0], "y1"), x0 = Math.min(num(mat[0], "x1"), num(mat[0], "x2"));
  const dat = tags(svg, "rect");
  assert.ok(dat.length === 1 && close(num(dat[0], "x") + num(dat[0], "width"), x0) && tx.filter((t) => t.t === "Đất liền").length === 1, "sơ đồ các vùng biển: đất liền ở bên trái, mặt biển bắt đầu từ mép đất liền");
  const coSo = ln.filter((l) => l["stroke-dasharray"]);
  assert.ok(coSo.length === 1 && num(coSo[0], "x1") === num(coSo[0], "x2"), "sơ đồ các vùng biển: một đường cơ sở nét đứt, thẳng đứng");
  const xCoSo = num(coSo[0], "x1"), chuCoSo = tx.filter((t) => t.t === "Đường cơ sở");
  assert.ok(chuCoSo.length === 1 && Math.abs(+chuCoSo[0].x - xCoSo) < 10 && +chuCoSo[0].y <= Math.min(num(coSo[0], "y1"), num(coSo[0], "y2")), "sơ đồ các vùng biển: chữ “Đường cơ sở” ở đầu đường cơ sở");
  const vach = ln.filter((l) => !ngang(l) && !l["stroke-dasharray"]).map((l) => {
    const x = num(l, "x1");
    assert.ok(x === num(l, "x2") && Math.min(num(l, "y1"), num(l, "y2")) < y && Math.max(num(l, "y1"), num(l, "y2")) > y, "sơ đồ các vùng biển: vạch đứng cắt mặt biển");
    const so = tx.filter((t) => close(+t.x, x) && +t.y > y); assert.ok(so.length === 1 && /^\d+$/.test(so[0].t), "sơ đồ các vùng biển: mỗi vạch một số ở dưới");
    return { x, v: +so[0].t };
  }).sort((a, b) => a.x - b.x);
  assert.ok(vach.length >= 3 && vach[0].v === 0 && close(vach[0].x, xCoSo) && vach.every((m, i) => i === 0 || m.v > vach[i - 1].v), "sơ đồ các vùng biển: vạch đầu là đường cơ sở (0 hải lí), số tăng từ trái sang phải");
  const out = {};
  tags(svg, "polygon").forEach((p) => {
    assert.equal(p.fill, "acc", "sơ đồ các vùng biển: tàu tô acc");
    const P = pts(p.points), cx = sum(P.map((q) => q[0])) / P.length, tren = Math.min(...P.map((q) => q[1])), day = Math.max(...P.map((q) => q[1]));
    assert.ok(day <= y && y - day < 8, "sơ đồ các vùng biển: tàu nằm trên mặt biển");
    const chu = tx.filter((t) => close(+t.x, cx) && +t.y < tren && /^[A-Z]$/.test(t.t)); assert.equal(chu.length, 1, "sơ đồ các vùng biển: mỗi tàu một chữ cái ngay trên");
    const i = vach.findIndex((m) => m.x > cx);
    assert.ok(i > 0 && Math.min(...P.map((q) => q[0])) > vach[i - 1].x && Math.max(...P.map((q) => q[0])) < vach[i].x, "sơ đồ các vùng biển: tàu nằm hẳn giữa hai vạch liền nhau");
    assert.equal(out[chu[0].t], undefined, "sơ đồ các vùng biển: mỗi chữ một tàu"); out[chu[0].t] = [vach[i - 1].v, vach[i].v];
  });
  assert.ok(Object.keys(out).length >= 3, "sơ đồ các vùng biển: ít nhất ba tàu");
  return out;
};

/* Lược đồ đơn giản các cuộc hành quân (như tests/lsdl-gdcd7-ck2.js): mỗi địa danh là một chấm tròn màu ink (r = 6) có tên ngay cạnh (chữ gần
   chấm nhất, cách tâm chấm không quá 70 theo chiều ngang và 30 theo chiều dọc); mỗi mũi tên là một đoạn thẳng màu ok nối với một tam giác
   màu ok ở đầu (đỉnh tam giác là điểm xa nơi xuất phát nhất), đuôi mũi tên cách một chấm không quá 20, đỉnh cách một chấm khác không quá 20;
   nhãn “(k)” đặt gần thân mũi tên (cách không quá 30) hơn mọi mũi tên khác; mũi tên chỉ hướng bắc ở góc hình. Trả về
   { "(k)": { tu, den, huong } } (huong: bắc khi đỉnh ở trên nơi xuất phát). */
const docLuocDo = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "lược đồ hành quân"); muiTenBac(svg);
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

/* Biểu đồ cột (như tests/lsdl-gdcd8-gk2.js): một trục ngang (chân các cột) và một trục đứng (nét ink); vạch chia ở bên trái trục đứng, số
   của vạch ghi ngay bên trái (vạch cách đều, số cách đều, vạch 0 trùng trục ngang); mỗi cột là một hình chữ nhật đứng trên trục ngang, số ghi
   ở đỉnh cột (cùng x với giữa cột), năm ghi dưới chân cột; chiều cao cột tỉ lệ với số. Trả về { năm: số }. */
const docCot = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "biểu đồ cột");
  const ln = tags(svg, "line"), tx = texts(svg);
  const truc = ln.filter((l) => ngang(l) && num(l, "x2") - num(l, "x1") > 200), dung = ln.filter((l) => num(l, "x1") === num(l, "x2"));
  assert.ok(truc.length === 1 && dung.length === 1, "biểu đồ cột: một trục ngang, một trục đứng");
  const y0 = num(truc[0], "y1"), xL = num(dung[0], "x1");
  assert.ok(close(num(truc[0], "x1"), xL) && Math.max(num(dung[0], "y1"), num(dung[0], "y2")) === y0, "hai trục gặp nhau ở gốc");
  const vach = ln.filter((l) => ngang(l) && l !== truc[0]).map((l) => {
    assert.ok(num(l, "x2") === xL && num(l, "x1") < xL, "vạch chia ở bên trái trục đứng");
    const y = num(l, "y1"), t = tx.filter((v) => v["text-anchor"] === "end" && Math.abs(+v.y - 5 - y) < 0.2 && +v.x < xL);
    assert.equal(t.length, 1, "mỗi vạch chia một số"); return { y, v: +t[0].t };
  }).sort((a, b) => a.v - b.v);
  assert.ok(vach.length >= 3 && vach[0].v === 0 && close(vach[0].y, y0), "vạch 0 trùng trục ngang, ít nhất 3 vạch");
  const k = (y0 - vach[1].y) / vach[1].v;
  vach.forEach((m) => assert.ok(Math.abs(y0 - m.v * k - m.y) < 0.15, `vạch ${m.v} đặt đúng tỉ lệ`));
  const out = {};
  tags(svg, "rect").forEach((r) => {
    const x = num(r, "x"), w = num(r, "width"), top = num(r, "y"), h = num(r, "height"), cx = x + w / 2;
    assert.ok(Math.abs(top + h - y0) < 0.15, "cột đứng trên trục ngang");
    const so = tx.filter((t) => close(+t.x, cx) && +t.y < top && top - +t.y < 10), ten = tx.filter((t) => close(+t.x, cx) && +t.y > y0);
    assert.ok(so.length === 1 && /^\d+$/.test(so[0].t) && ten.length === 1 && /^\d{4}$/.test(ten[0].t), "mỗi cột một số ở đỉnh, một năm ở chân");
    assert.ok(Math.abs(h - +so[0].t * k) < 0.15, `cột năm ${ten[0].t}: chiều cao khớp số ${so[0].t}`);
    out[ten[0].t] = +so[0].t;
  });
  assert.ok(Object.keys(out).length >= 4, "biểu đồ cột: ít nhất 4 cột");
  return out;
};

/* ---------- bảng theo sách (OnUp-Book lop-8/lich-su-dia-li-8, lop-8/giao-duc-cong-dan-8; page-N là trang in N − 2) ---------- */
// mọi năm ghi trong kho Lịch sử và Địa lí (đề bài, lựa chọn, lời giải) phải có ở đây, kèm sự kiện và trang sách in năm 2026; năm của số liệu
// giả định (biểu đồ cột) ghi riêng ở NAM_KHAC. Bảng năm gồm cả 1885, 1896, 1911, 1917 (lời giao việc).
const NAM_SACH = {
  1108: "vua Lý Nhân Tông cho đắp tuyến đê đầu tiên ở châu thổ sông Hồng (Chủ đề chung 1, tr. 156)", 1702: "người Anh chiếm đảo Côn Lôn (Chủ đề chung 2, tr. 170)",
  1858: "liên quân Pháp – Tây Ban Nha nổ súng đánh Đà Nẵng (tr. 77)", 1859: "Pháp đánh chiếm thành Gia Định (Hình 17.2, tr. 78)",
  1861: "nghĩa quân Nguyễn Trung Trực đốt tàu Ét-pê-răng (12 – 1861, tr. 78)", 1862: "Hiệp ước Nhâm Tuất; Pháp chiếm tỉnh Vĩnh Long (tr. 78)",
  1867: "Pháp chiếm ba tỉnh miền Tây Nam Kì (tr. 79)", 1873: "Ph. Gác-ni-ê đưa quân ra Bắc, trận Cầu Giấy lần thứ nhất (tr. 80)",
  1874: "Hiệp ước Giáp Tuất (tr. 80)", 1882: "H. Ri-vi-e đánh thành Hà Nội, Hoàng Diệu tuẫn tiết (tr. 81)",
  1883: "trận Cầu Giấy lần thứ hai, Hiệp ước Hác-măng (Hình 17.9, tr. 81); khởi nghĩa Bãi Sậy bùng nổ (tr. 85)",
  1884: "Hiệp ước Pa-tơ-nốt (tr. 81); khởi nghĩa Yên Thế bùng nổ (tr. 86)", 1885: "cuộc phản công ở kinh thành Huế, phong trào Cần vương (tr. 84); khởi nghĩa Hương Khê (tr. 85)",
  1888: "khởi nghĩa Hương Khê hết giai đoạn xây dựng lực lượng (tr. 86)", 1892: "khởi nghĩa Bãi Sậy thất bại (tr. 85)",
  1896: "khởi nghĩa Hương Khê kết thúc (tr. 85 – 86)", 1897: "Pháp bắt đầu khai thác thuộc địa lần thứ nhất (tr. 88)",
  1902: "cầu Long Biên khánh thành (tr. 89)", 1904: "Hội Duy tân thành lập (tr. 90)", 1905: "Phan Bội Châu sang Nhật Bản (tr. 90)",
  1906: "Phan Châu Trinh mở cuộc vận động Duy tân ở Trung Kì (tr. 91)", 1908: "phong trào chống sưu thuế ở Trung Kì (tr. 91)",
  1909: "Phan Bội Châu bị trục xuất khỏi Nhật Bản (tr. 90)", 1911: "Nguyễn Tất Thành ra đi tìm đường cứu nước (tr. 91)",
  1912: "Việt Nam Quang phục hội thành lập (tr. 90)", 1913: "khởi nghĩa Yên Thế kết thúc (tr. 86 – 87)",
  1917: "Nguyễn Tất Thành trở lại Pháp; Cách mạng tháng Mười Nga (tr. 56, 92)", 1982: "Công ước của Liên hợp quốc về Luật Biển (tr. 148, 167)",
  2003: "UNESCO ghi danh Nhã nhạc cung đình (tr. 74); Luật Biên giới Quốc gia (tr. 167)", 2012: "Luật Biển Việt Nam (tr. 148, 167)",
  2025: "sắp xếp đơn vị hành chính (tên tỉnh, thành phố trong sách in năm 2026)"
};
const NAM_KHAC = [2015, 2017, 2019, 2021, 2023];
// trình tự thời gian: [chữ nhận ra trong ô, năm theo sách, cách ghi năm trong lời giải]
const SU_KIEN = [
  ["Ét-pê-răng", 1861, "1861"], ["miền Tây Nam Kì", 1867, "1867"], ["Giáp Tuất", 1874, "1874"], ["Ri-vi-e bị quân ta", 1883, "1883"],
  ["khai thác thuộc địa lần thứ nhất", 1897, "1897"], ["Long Biên", 1902, "1902"], ["chống sưu thuế", 1908, "1908"], ["sang phương Tây", 1911, "1911"],
  ["Hội Duy tân", 1904, "1904"], ["đến Nhật Bản", 1905, "1905"], ["trục xuất", 1909, "1909"], ["Quang phục hội", 1912, "1912"]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
// thế kỉ ghi cạnh một sự kiện: [chữ nhận ra trong câu, năm theo sách] (Nguyễn Lộ Trạch gửi điều trần năm 1877, tr. 82; Phan Châu Trinh,
// các sĩ phu duy tân mở cuộc vận động năm 1906, tr. 91)
const THE_KI = [["Nguyễn Lộ Trạch", 1877], ["Phan Châu Trinh", 1906], ["sĩ phu duy tân", 1906]];
// cuộc khởi nghĩa trong phong trào Cần vương – người lãnh đạo (tr. 85); Hoàng Hoa Thám lãnh đạo khởi nghĩa Yên Thế (tr. 86)
const KN_CAN_VUONG = { "Bãi Sậy": "Nguyễn Thiện Thuật", "Hương Khê": "Phan Đình Phùng", "Ba Đình": "Phạm Bành, Đinh Công Tráng" };
// địa điểm du lịch biển – tỉnh, thành phố (tr. 154, tên sau khi sắp xếp năm 2025)
const DU_LICH_BIEN = { "Mũi Né": "Lâm Đồng", "Quy Nhơn": "Gia Lai", "Mỹ Khê": "Đà Nẵng" };
// các vùng biển tính từ đường cơ sở (tr. 148): [từ, đến (hải lí), tên vùng]
const VUNG_BIEN = [[0, 12, "Lãnh hải"], [12, 24, "Vùng tiếp giáp lãnh hải"], [24, 200, "Vùng đặc quyền kinh tế"]];
// số liệu của sách: số loài cá, loài có giá trị kinh tế cao (tr. 153); tổng lượng dòng chảy (tỉ m³/năm) của hệ thống sông Hồng (tr. 155),
// sông Cửu Long (tr. 157)
const CA = { tong: 2000, kinhTe: 110 }, DONG_CHAY = { hong: 112, cuuLong: 507 };
// GDCD: tên luật như sách in năm 2026 (Bài 7 tr. 42 – 46, Bài 9 tr. 54 – 55)
const LUAT = ["Luật Phòng, chống bạo lực gia đình năm 2022", "Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ năm 2024", "Luật Hoá chất năm 2025",
  "Luật Quản lí, sử dụng vũ khí, vật liệu nổ và công cụ hỗ trợ năm 2024"];
// luật – một hành vi luật đó nghiêm cấm (Bài 9 tr. 54 – 55: báo cháy giả; dùng hoá chất không rõ nguồn gốc để bảo quản thực phẩm; chế tạo,
// sử dụng trái phép vũ khí)
const LUAT_CAM = { "Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ năm 2024": "Bấm chuông báo hoả hoạn ở trường để trêu các bạn",
  "Luật Hoá chất năm 2025": "Ngâm thực phẩm bằng thứ thuốc tẩy không rõ nguồn gốc", "Luật Quản lí, sử dụng vũ khí, vật liệu nổ và công cụ hỗ trợ năm 2024": "Mua bán dao găm, kiếm trái phép qua mạng" };
// việc làm – tai nạn dễ gây ra (Bài 9 tr. 52 – 53)
const TAI_NAN = { "củi khô": "Hoả hoạn", "thuốc trừ sâu": "Ngộ độc", "quả đạn cũ": "Nổ" };
// thời giờ làm việc của người chưa thành niên (Bộ luật Lao động năm 2019, Điều 146, Bài 10 tr. 62): chưa đủ 15 tuổi không quá 4 giờ một
// ngày, 20 giờ một tuần, không làm ban đêm; từ đủ 15 đến chưa đủ 18 tuổi không quá 8 giờ một ngày, 40 giờ một tuần. Cấm nhận trẻ em chưa
// đủ 13 tuổi vào làm việc (trừ một số việc nghệ thuật, thể dục, thể thao; tr. 68).
const TUOI_TOI_THIEU = 13;
const GIO_LAM = (tuoi) => { assert.ok(tuoi >= TUOI_TOI_THIEU && tuoi < 18, "tuổi lao động chưa thành niên: " + tuoi); return tuoi < 15 ? { ngay: 4, tuan: 20, dem: false } : { ngay: 8, tuan: 40, dem: true }; };

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a, o hoặc r theo l). */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const so = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const hieuNam = (q, a, b) => { const y = [...new Set(nam(q.q))]; assert.deepEqual(y, [a, b], "các năm trong đề"); assert.ok(q.x.includes(`${b} − ${a} = ${b - a}`), "lời giải ghi phép trừ"); return b - a; };
// câu sắp xếp theo thứ tự thời gian: mỗi ô là một sự kiện của SU_KIEN, khác năm; lời giải ghi năm từng sự kiện
const theoNam = (q) => {
  const sk = q.o.map(suKien), x = q.x.toLowerCase(); sk.forEach(([, , ghi]) => assert.ok(x.includes("năm " + ghi), "lời giải ghi năm " + ghi));
  assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
  return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]);
};
// câu nối theo bảng: mỗi ô bên trái có đúng một khoá của bảng, ô bên phải là giá trị của khoá đó; ô thừa không là giá trị nào của bảng
const noiTheo = (q, bang) => {
  assert.ok(!Object.values(bang).includes(q.r[q.l.length]), "ô thừa không ứng với ô nào bên trái");
  return q.l.map((l) => { const k = Object.keys(bang).filter((t) => l.includes(t)); assert.equal(k.length, 1, "nhận ra ô: " + l); assert.ok(q.r.includes(bang[k[0]]), "có ô " + bang[k[0]]); return bang[k[0]]; });
};
let namHoi = null, trucQ = null; // năm của mốc được hỏi trên trục thời gian (câu khác trong kho không ghi năm này)
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Sắp xếp các sự kiện của cuộc kháng chiến chống Pháp", right: theoNam },
  { id: L.de1, has: "Đọc trục thời gian. Ở Việt Nam, sự kiện nào diễn ra", right: (q) => {
    const moc = docTruc(q.svg), sk = q.o.map(suKien), x = q.x.toLowerCase(), hoi = /mốc (\(\d\))/.exec(q.q)[1];
    assert.deepEqual(moc.map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"], "bốn mốc (1) – (4) theo thứ tự năm");
    moc.forEach((m) => { assert.ok(x.includes(`mốc ${m.nhan} là năm ${m.nam}`), "lời giải ghi năm của mốc " + m.nhan); assert.ok(sk.some(([, y]) => y === m.nam), `mốc ${m.nhan} (năm ${m.nam}) là năm của một sự kiện trong các lựa chọn`); });
    sk.forEach(([, , ghi]) => assert.ok(x.includes("năm " + ghi), "lời giải ghi năm " + ghi));
    assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
    namHoi = moc.find((m) => m.nhan === hoi).nam; trucQ = q; return q.o.find((o) => suKien(o)[1] === namHoi); } },
  { id: L.de1, has: "ba tàu A, B, C đang ở trên vùng biển nước ta", right: (q) => {
    const t = docTau(q.svg), x = q.x;
    assert.ok(!VUNG_BIEN.some(([, , v]) => v === q.r[q.l.length]), "ô thừa không phải vùng của tàu nào");
    return q.l.map((l) => {
      const m = /^Tàu ([A-Z])$/.exec(l); assert.ok(m && t[m[1]], "đọc được tàu: " + l);
      const [a, b] = t[m[1]], v = VUNG_BIEN.filter(([d, c]) => a >= d && b <= c); assert.equal(v.length, 1, `tàu ${m[1]} nằm trọn trong một vùng`);
      assert.ok(x.includes(`Tàu ${m[1]} nằm giữa số ${a} và số ${b}`) && x.toLowerCase().includes(v[0][2].toLowerCase()), "lời giải ghi vị trí và vùng của tàu " + m[1]);
      return v[0][2];
    }); } },
  { id: L.de1, has: "110 loài cá cho giá trị kinh tế cao", right: (q) => {
    const [tong, kt, tron] = so(/hơn ([\d ]+) loài cá .*?khoảng (\d+) loài cá cho giá trị kinh tế cao.*?lấy tròn là ([\d ]+) loài/, q.q), v = (kt * 100) / tron;
    assert.ok(tong === CA.tong && tron === CA.tong && kt === CA.kinhTe, "số loài cá như sách");
    assert.ok(q.unit === "%" && q.x.includes(`${kt} : ${vn(tron)} × 100 = ${vn(v)}`), "lời giải ghi phép tính"); return v; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "ba mũi tên chỉ ba cuộc hành quân của thực dân Pháp", right: (q) => {
    const ld = docLuocDo(q.svg), x = q.x;
    assert.ok(/Gác-ni-ê kéo quân ra Bắc, chiếm thành Hà Nội/.test(q.q), "đề hỏi cuộc hành quân của Gác-ni-ê ra Hà Nội (1873, tr. 80)");
    Object.entries(ld).forEach(([k, m]) => { const i = x.indexOf(`Mũi tên ${k} đi từ ${m.tu}`); assert.ok(i >= 0 && x.slice(i).split(".")[0].includes(m.den), `lời giải ghi mũi tên ${k}: ${m.tu} → ${m.den}`); });
    const dung = Object.keys(ld).filter((k) => ld[k].tu === "Gia Định" && ld[k].den === "Hà Nội"); assert.equal(dung.length, 1, "một mũi tên từ Gia Định ra Hà Nội");
    assert.deepEqual(q.o.slice().sort(), Object.keys(ld).map((k) => "Mũi tên " + k).concat("Không có mũi tên nào").sort(), "lựa chọn là các mũi tên và “Không có mũi tên nào”");
    return "Mũi tên " + dung[0]; } },
  { id: L.de2, has: "Nối tên mỗi cuộc khởi nghĩa trong phong trào Cần vương", right: (q) => noiTheo(q, KN_CAN_VUONG) },
  { id: L.de2, has: "Xếp các hoạt động cứu nước của Phan Bội Châu", right: theoNam },
  { id: L.de2, has: "Nối mỗi địa điểm du lịch biển", right: (q) => noiTheo(q, DU_LICH_BIEN) },
  { id: L.de2, has: "khối lượng rác thải nhựa nhặt được mỗi năm trên bãi biển X", right: (q) => {
    const c = docCot(q.svg), [a, b] = so(/So với năm (\d{4}), lượng rác nhặt được năm (\d{4})/, q.q), mo = +/Năm (\d{4}), xã ven biển này bắt đầu/.exec(q.q)[1];
    const y = Object.keys(c).map(Number).sort((u, v) => u - v), i = y.indexOf(mo);
    assert.ok(a === mo && i > 0 && i < y.length - 1 && c[b] !== undefined, "năm bắt đầu giữ gìn là một cột ở giữa, năm so sánh là một cột");
    assert.ok(y.every((k, j) => j === 0 || (j <= i ? c[k] > c[y[j - 1]] : c[k] < c[y[j - 1]])), "số liệu tăng đến năm bắt đầu giữ gìn, rồi giảm");
    assert.ok(q.unit === "tấn" && q.x.includes(`năm ${a} có ${c[a]} tấn, năm ${b} còn ${c[b]} tấn`) && q.x.includes(`${c[a]} − ${c[b]} = ${c[a] - c[b]}`), "lời giải ghi số đọc từ hình, phép trừ");
    return c[a] - c[b]; } },
  { id: L.de2, has: "hệ thống sông Cửu Long đưa khoảng 507 tỉ m³ nước ra biển", right: (q) => {
    const [cl, h] = so(/sông Cửu Long đưa khoảng (\d+) tỉ m³ nước ra biển, hệ thống sông Hồng khoảng (\d+) tỉ m³/, q.q), v = Math.round((cl / h) * 10) / 10;
    assert.ok(cl === DONG_CHAY.cuuLong && h === DONG_CHAY.hong, "lượng nước như sách");
    assert.ok(q.unit === "lần" && q.tol === 0.05 && q.x.includes(`${cl} : ${h} ≈ ${vn(Math.round((cl / h) * 100) / 100)}`) && q.x.includes(vn(v)), "lời giải ghi phép chia, làm tròn"); return v; } },
  // Lịch sử và Địa lí: câu riêng của đề ngẫu nhiên
  { id: L.pool, has: "Từ năm 1858 đến năm 1884 là bao nhiêu năm", right: (q) => { assert.equal(q.unit, "năm"); return hieuNam(q, 1858, 1884); } },
  // GDCD: Đề 1
  { id: G.de1, has: "Nối mỗi văn bản luật với một hành vi", right: (q) => noiTheo(q, LUAT_CAM) },
  { id: G.de1, has: "Tháng này Lan Anh có 250 000 đồng", right: (q) => {
    const [co, ty, sach] = so(/có ([\d ]+) đồng, các khoản thiết yếu đã cần ([\d ]+) đồng\. .*?giá ([\d ]+) đồng/, q.q), con = co - ty;
    assert.ok(con < sach && q.x.includes(`${vn(co)} − ${vn(ty)} = ${vn(con)}`), "còn lại chưa đủ tiền mua sách; lời giải ghi phép trừ");
    assert.ok(/^Để dành/.test(q.o[0]), "đáp án: để dành, đủ tiền mới mua (không vượt số tiền đang có)"); return q.o[0]; } },
  { id: G.de1, has: "Bảo Anh (14 tuổi)", right: (q) => {
    const [tuoi, gio] = so(/\((\d+) tuổi\).*?mỗi ngày làm (\d+) giờ/, q.q), g = GIO_LAM(tuoi), v = Math.min(7, Math.floor(g.tuan / gio));
    assert.ok(gio <= g.ngay && q.unit === "ngày" && q.x.includes(`${g.tuan} : ${gio} = ${v}`), "lời giải ghi phép chia"); return v; } },
  // GDCD: Đề 2
  { id: G.de2, has: "Nối mỗi việc làm với tai nạn", right: (q) => noiTheo(q, TAI_NAN) },
  { id: G.de2, has: "Ông Thịnh muốn nhận một em", right: (q) => {
    const [tuoi] = so(/một em (\d+) tuổi/, q.q); assert.ok(tuoi < TUOI_TOI_THIEU && q.o[0].includes(`chưa đủ ${TUOI_TOI_THIEU} tuổi`), "em chưa đủ 13 tuổi: bị cấm"); return q.o[0]; } },
  { id: G.de2, has: "Chị Quỳnh (16 tuổi)", right: (q) => {
    const [tuoi, gio] = so(/\((\d+) tuổi\).*?từ thứ Hai đến thứ Sáu mỗi ngày (\d+) giờ/, q.q), ngay = 5, g = GIO_LAM(tuoi), da = ngay * gio, v = Math.min(g.ngay, g.tuan - da);
    assert.ok(q.unit === "giờ" && q.x.includes(`${ngay} × ${gio} = ${da}`) && q.x.includes(`${g.tuan} − ${da} = ${g.tuan - da}`) && q.x.includes(`không quá ${g.ngay} giờ`), "lời giải ghi phép tính, giới hạn mỗi ngày"); return v; } },
  { id: G.de2, has: "Dương 14 tuổi được người quen rủ", right: (q) => {
    const [tuoi, bd] = so(/Dương (\d+) tuổi .*?từ (\d+) giờ đến nửa đêm/, q.q), g = GIO_LAM(tuoi), gio = 24 - bd;
    assert.ok((gio > g.ngay || !g.dem) && q.x.includes(`đến nửa đêm là ${gio} giờ`) && /^Từ chối/.test(q.o[0]), "làm quá giờ, vào ban đêm: từ chối"); return q.o[0]; } }
];

const KHO = {}; // mã pool → câu trong kho (câu của hai đề cố định và câu riêng, mỗi câu ghi src)
[L, G].forEach((s) => {
  const p = bank(s.pool), de = s.from.map(bank), rieng = p.questions.filter((q) => q.src === s.pool);
  assert.ok(de.every((d) => d.minutes === p.minutes && d.n === p.n && d.questions.length === d.n), s.pool + ": hai đề cùng số phút, số câu như danh mục");
  assert.equal(p.questions.length, sum(de.map((d) => d.n)) + rieng.length, s.pool + ": kho là câu của hai đề cố định và câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src) || q.src === s.pool), s.pool + ": câu nào cũng thuộc một đề cố định hay là câu riêng");
  assert.ok(s.rieng ? rieng.length > 0 : rieng.length === 0, s.pool + (s.rieng ? ": có câu riêng" : ": không có câu riêng"));
  KHO[s.pool] = p.questions;
});
const kho = Object.values(KHO).flat();
// tên ngắn của câu để in: “lsdl-de1#3”, “gdcd-de2#14”, “lsdl-ngau-nhien#5”
const ten = new Map();
[L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/8-ck2-/, "-") + "#" + (i + 1)))));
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
assert.ok(L.from.every((id) => KHO[L.pool].filter((q) => q.src === id && q.svg).length >= 2), "Lịch sử và Địa lí: đề nào cũng có hai câu có hình");
// câu nối: một ô thừa, cặp nối không có chữ chung (không đoán được bằng chữ giống nhau)
kho.filter((q) => q.type === "match").forEach((q) => {
  assert.equal(q.r.length, q.l.length + 1, "câu nối có một ô thừa: " + q.q.slice(0, 50));
  q.l.forEach((l, i) => { const b = tuDon(q.r[i]); assert.ok(![...tuDon(l)].some((w) => b.has(w)), `cặp nối “${l}” – “${q.r[i]}” có chữ chung`); });
});

// năm: mọi năm ghi trong kho Lịch sử và Địa lí có trong bảng năm theo sách (hay là năm của số liệu giả định); “năm … thuộc thế kỉ …” tính lại
// từ năm; câu nhắc một sự kiện ở THE_KI kèm “(đầu, giữa, cuối) thế kỉ …” thì thế kỉ tính lại từ năm của sách
{
  const KHUC = { "đầu": [1, 30], "giữa": [31, 70], "cuối": [71, 100] }, dung = (y, khuc, r) => theKi(y) === r && (!khuc || ((y - 1) % 100) + 1 >= KHUC[khuc][0] && ((y - 1) % 100) + 1 <= KHUC[khuc][1]);
  const cau = (s) => String(s).split(/(?<=[.;?!])\s+/), suKienKi = (s) => THE_KI.filter(([k]) => s.includes(k));
  let soKi = 0, soNam = 0;
  KHO[L.pool].forEach((q) => {
    chu(q).forEach((t) => nam(t).forEach((y) => { assert.ok(NAM_SACH[y] || NAM_KHAC.includes(y), `năm ${y} không có trong bảng năm theo sách: “${t.slice(0, 60)}”`); soNam++; }));
    chu(q).forEach((t) => [...t.matchAll(/[Nn]ăm (\d{1,4}) thuộc thế kỉ ([IVX]+)\b/g)].forEach((m) => { assert.equal(m[2], theKi(+m[1]), `“${m[0]}”: năm ${m[1]} thuộc thế kỉ ${theKi(+m[1])}`); soKi++; }));
    const ki = (s, ngu) => { const m = /(?:(đầu|giữa|cuối) )?thế kỉ ([IVX]+)\b/.exec(s), e = suKienKi(ngu + " " + s); return m && e.length === 1 ? { ok: dung(e[0][1], m[1], m[2]), m, e: e[0] } : null; };
    [q.x].concat(q.type === "mc" ? [q.q, q.o[0]] : [q.q]).forEach((t) => cau(t).forEach((s) => { const k = ki(s, ""); if (k) { assert.ok(k.ok, `“${s}”: ${k.e[0]} năm ${k.e[1]}, thế kỉ ${theKi(k.e[1])}`); soKi++; } }));
  });
  assert.ok(soKi >= 2 && soNam >= 20, `Lịch sử và Địa lí: có câu, lời giải ghi năm, thế kỉ để tính lại (thế kỉ ${soKi}, năm ${soNam})`); n += soKi;
}

/* ---------- mức độ và ma trận ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ý nào", "nào đúng", "nào sai", "nào sau", "sau đây"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
// chủ đề phần ôn: đúng chữ chủ đề của kho giữa kì II cùng môn (lời giao việc); chủ đề mới không trùng chủ đề của kho cuối kì I, giữa kì II
const ON = { [L.pool]: ["Chiến tranh thế giới thứ nhất. Khoa học, kĩ thuật, văn học", "Châu Á nửa sau thế kỉ XIX – đầu thế kỉ XX. Việt Nam thời Nguyễn", "Thổ nhưỡng Việt Nam", "Sinh vật Việt Nam"],
  [G.pool]: ["Phòng, chống bạo lực gia đình", "Lập kế hoạch chi tiêu"] };
[L, G].forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = KHO[s.pool], N = p.n, de = s.from.map((id) => bank(id).questions);
  const cu = Object.keys(s.gk2Pool.pool.matrix).concat(Object.keys(bank(s.ck1 + "ngau-nhien").pool.matrix));
  ON[s.pool].forEach((t) => assert.ok(M[t] && s.gk2Pool.pool.matrix[t], `${s.pool}: chủ đề ôn “${t}” đúng chữ chủ đề của kho giữa kì II`));
  Object.keys(M).filter((t) => !ON[s.pool].includes(t)).forEach((t) => assert.ok(!cu.includes(t), `${s.pool}: chủ đề mới “${t}” không trùng chủ đề của kho cũ`));
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  const b = Math.round(0.4 * N), h = Math.round(0.32 * N);
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [b, h, N - b - h], s.pool + ": ma trận 40% Biết, 32% Hiểu, 28% Vận dụng");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
  });
  // câu riêng chỉ ở ô có rút; ô nào cũng có từ gấp đôi số câu ô đó rút
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
    const r = K.filter((q) => q.src === s.pool && q.topic === t && q.lv === l).length;
    assert.ok(r === 0 || v[l - 1] > 0, `${s.pool}: câu riêng ở ô (${t}, mức ${l}) không có rút`);
    assert.ok(dem(K, t, l) >= 2 * v[l - 1], `${s.pool}: ô (${t}, mức ${l}) có ${dem(K, t, l)} câu, cần từ ${2 * v[l - 1]}`);
  }));
  assert.ok(K.filter((q) => q.src === s.pool).every((q) => M[q.topic]), s.pool + ": câu riêng thuộc chủ đề của ma trận");
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần)
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => (!b2.pool || q.src === b2.id) && q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 7, lớp 9 và kho lớp 8 cuối kì I, giữa kì II (Rút ra N25, như
  // tests/lsdl-gdcd8-gk2.js): đề bài cùng các lựa chọn, ô nối, ô sắp xếp có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn,
  // bỏ các cặp có ở mọi câu như “nào dưới đây” và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool)), can = { "8-lsdl.js": ["7-lsdl.js", "9-lsdl.js"], "8-gdcd.js": ["7-gdcd.js", "9-gdcd.js"] }[s.file];
    const cu2 = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(can && can.every((f) => cu2.some((e) => e.f === f)) && cu2.some((e) => e.at.startsWith(s.ck1)) && cu2.some((e) => e.at.startsWith(s.gk2)), s.pool + ": có kho lớp 7, lớp 9, kho cuối kì I, giữa kì II cùng môn để so");
    const gan = [];
    K.forEach((q) => { const c = capAm(q); cu2.forEach((e) => {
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
// Lịch sử và Địa lí: số câu Lịch sử, Địa lí, Chủ đề chung của mỗi đề ghi đúng ở note (chủ đề Lịch sử đứng trước “Thổ nhưỡng Việt Nam”, Chủ
// đề chung là chủ đề cuối), phần Lịch sử, phần Địa lí gần cân (hơn kém nhau không quá một câu); note nhắc trường không kiểm tra hai Chủ đề
// chung, trường kiểm tra cả Địa lí Bài 4–8
{
  const T = Object.keys(bank(L.pool).pool.matrix), dau = T.indexOf("Thổ nhưỡng Việt Nam"), cdc = T[T.length - 1]; assert.ok(dau > 0 && /Chủ quyền ở Biển Đông/.test(cdc));
  L.from.forEach((id) => {
    const d = bank(id), ls = d.questions.filter((q) => T.indexOf(q.topic) < dau).length, cd = d.questions.filter((q) => q.topic === cdc).length, dl = d.n - ls - cd;
    assert.ok(d.note.includes(`${ls} câu Lịch sử, ${dl} câu Địa lí, ${cd} câu Chủ đề chung`), id + ": note ghi số câu Lịch sử, Địa lí, Chủ đề chung");
    assert.ok(Math.abs(ls - dl) <= 1 && cd >= 1 && cd <= 2, id + ": phần Lịch sử, phần Địa lí gần cân; Chủ đề chung 1 – 2 câu");
    assert.ok(/không kiểm tra hai Chủ đề chung/.test(d.note) && /Bài 4–8/.test(d.note), id + ": note nhắc trường không kiểm tra Chủ đề chung, trường kiểm tra cả Địa lí Bài 4–8");
  });
}
// GDCD: note nhắc tên luật như sách in năm 2026; tên luật như sách (LUAT); Hiến pháp ghi đủ năm sửa đổi, bổ sung; Bộ luật Lao động ghi kèm năm
{
  G.from.forEach((id) => assert.ok(/Bài 9/.test(bank(id).note) && /Bài 10/.test(bank(id).note) && /Bộ luật Lao động năm 2019/.test(bank(id).note) && /2024, 2025/.test(bank(id).note), id + ": note nhắc Bài 9, Bài 10 và tên luật"));
  KHO[G.pool].forEach((q) => chu(q).forEach((t) => {
    [...t.matchAll(/(?:Bộ )?[Ll]uật [A-ZĐ][^.;:()“”]*/g)].forEach((m) => { if (/^Luật/.test(m[0])) assert.ok(LUAT.some((l) => m[0].startsWith(l)), q.src + ": tên luật không có trong sách GDCD 8: " + m[0].slice(0, 60)); });
    [...t.matchAll(/Hiến pháp năm/g)].forEach((m) => assert.ok(t.startsWith("Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", m.index), q.src + ": Hiến pháp ghi như sách Bài 10 (năm 2013, sửa đổi, bổ sung năm 2025)"));
    [...t.matchAll(/Bộ luật Lao động/g)].forEach((m) => assert.ok(t.startsWith("Bộ luật Lao động năm 2019", m.index), q.src + ": Bộ luật Lao động ghi kèm năm 2019"));
  }));
}
// GDCD: câu tình huống là chính (Rút ra N9-ck1-lsdl-gdcd): đề bài (câu đúng/sai 4 ý: cả các ý) kể việc làm, lời nói của một người cụ thể
// (tên riêng, “Bà”, “Bác”, “Ông”…) hay của một nơi, một nhóm cụ thể; từ một nửa kho
{
  const AI = "Anh|Chị|Bố|Mẹ|Ông|Bà|Bác|Cô|Chú|Nhóm|Xã|Phường|Lớp|Trường|Gia đình|Cửa hàng|Công ty|Một số người|Một người|Một bạn";
  const TEN = "Thắng|Thanh|Đức Anh|Thảo My|Phúc An|Lan Anh|Huệ|Phong|Bình|Quân|Vy|Hoa|Khải|Tuấn|Bảo Anh|Hưng|Cường|Tư|Hải Yến|Kim Ngân|Trúc Linh|Lực|Gia Bảo|Thanh Tâm|Minh Khang|Thịnh|Mai Phương|Lộc|Quỳnh|Dương";
  const RE = new RegExp(`(?<!\\p{L})(?:${AI}|${TEN})(?!\\p{L})`, "u");
  const tinhHuong = (q) => RE.test(q.q + (q.type === "tf4" ? " " + q.o.join(" ") : ""));
  assert.ok(tinhHuong({ q: "Bà của Khang kể về làng." }) && tinhHuong({ q: "Mỗi ý sau đúng hay sai?", type: "tf4", o: ["Quỳnh: nên nghỉ ngơi."] }) && !tinhHuong({ q: "Hợp đồng lao động là gì?" }) && !tinhHuong({ q: "Việc làm nào dưới đây có nguy cơ gây cháy, nổ?" }), "tự thử câu tình huống");
  const K = KHO[G.pool], th = K.filter(tinhHuong).length;
  assert.ok(th * 2 >= K.length, `GDCD: câu tình huống mới có ${th}/${K.length}`);
  console.log(`GDCD: ${th}/${K.length} câu tình huống.`);
}
// chữ như sách in năm 2026: không “huyện”, “63 tỉnh”, tên tỉnh đã nhập năm 2025; dấu thanh kiểu sách (hoá, thuỷ, khoẻ); số ngăn hàng nghìn
// bằng khoảng trắng, dấu phẩy thập phân
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
kho.forEach((q) => chu(q).concat(q.type === "fill" ? q.ans : []).forEach((s) => {
  const at = q.src + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  const s2 = s.replace(/Thái Bình Dương|Lưu Vĩnh Phúc/g, ""); // tên đại dương, tên người (thủ lĩnh quân Cờ đen, tr. 80) không phải tên tỉnh
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s2), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|thụy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu sách (hoá, thuỷ, khoẻ)");
  assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách");
}));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
[L, G].forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/lsdl-gdcd8-gk2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung các chủ đề) và
   giữa câu của kho với câu cùng chủ đề của kho giữa kì II (đề “Ôn chủ đề” rút chung cả chủ đề, như tests/khtn8-ck2.js). Đáp án là số (từ hai
   chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế; câu
   về thứ tự thời gian (câu sắp xếp): câu kia không ghi năm nào của các sự kiện đó (cách ghi trong lời giải); câu trục thời gian: câu khác
   không ghi năm của mốc được hỏi. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy
   với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của môn mà tests/soat-nhap.js không coi là lộ
   đáp án (tên nhóm đất, hệ sinh thái, cách nói chung của câu tình huống, của luật lao động). ---------- */
const CUM_CHUNG = ["thực dân pháp", "cuộc khởi nghĩa", "chưa đúng vì", "phong trào cần", "trào cần vương", "đa dạng sinh", "dạng sinh học",
  "môi trường biển", "vùng biển nước", "biển nước ta", "đất phù sa", "đất feralit", "hệ sinh thái", "chưa hợp lí", "hợp lí vì", "bạo lực gia",
  "lực gia đình", "kế hoạch chi tiêu", "số tiền đang", "tiền đang có", "các khoản chi", "để dành tiền", "với người thân", "là việc làm",
  "pháp luật cấm", "người bị hại", "vi phạm pháp", "phạm pháp luật", "tâm sự với", "người lao động", "sử dụng lao", "dụng lao động",
  "hợp đồng lao", "đồng lao động", "bộ luật lao", "luật lao động", "chưa đủ 15", "đủ 15 tuổi"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
// năm của câu về thứ tự thời gian: cách ghi trong lời giải của mọi sự kiện có trong câu sắp xếp
const ngayCua = (q) => (q.type === "order" && q.o.every((o) => SU_KIEN.some(([k]) => o.toLowerCase().includes(k.toLowerCase()))) ? [...new Set(q.o.map((d) => suKien(d)[2]))] : []);
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so2 = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const ngay = ngayCua(q);
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so2.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      ngay.filter((g) => C.some((t) => coCum(t, g))).forEach((g) => lo.push(at + "năm " + g));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const loAll = [], chuAll = [];
[L, G].forEach((s) => {
  const K = KHO[s.pool], laKho = new Set(K), M = bank(s.pool).pool.matrix;
  const gk2 = s.gk2Pool.questions.filter((q) => M[q.topic]);
  s.gk2Pool.pool.from.forEach((id) => { const cau = bank(id).questions; gk2.filter((q) => q.src === id).forEach((q) => ten.set(q, id.replace(/8-gk2-/, "-gk2-") + "#" + (cau.findIndex((x) => x.q === q.q) + 1))); });
  const r = doLo(K.concat(gk2), (q) => ten.get(q), (p, q) => (laKho.has(p) && laKho.has(q)) || ((laKho.has(p) || laKho.has(q)) && p.topic === q.topic));
  loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
// câu trục thời gian: năm của mốc được hỏi không có ở câu khác của kho
{
  assert.ok(namHoi && trucQ, "đã đọc trục thời gian");
  KHO[L.pool].filter((q) => q !== trucQ && chu(q).some((t) => coCum(t, String(namHoi)))).forEach((q) => loAll.push(`${ten.get(q)} → ${ten.get(trucQ)}: năm ${namHoi}`));
}
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-ck2-lsdl-gdcd)
const DA_XEM = [];
assert.deepEqual(chuAll, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 26”, năm của câu về thứ tự, cặp nối, lựa chọn đúng
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Đảo ven bờ nào dưới đây có diện tích lớn nhất nước ta"), khac2 = tim("Hợp đồng lao động là gì");
  assert.ok(khac && khac2, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("Từ năm 1858 đến năm 1884 là bao nhiêu năm"), gia(khac, "Ví dụ: 1884 − 1858 = 26 (năm).")]), ["26"]);
  assert.deepEqual(thu([tim("Sắp xếp các sự kiện của cuộc kháng chiến chống Pháp"), gia(khac, "Hiệp ước Giáp Tuất được kí năm 1874.")]), ["năm 1874"]);
  assert.deepEqual(thu([tim("Nối tên mỗi cuộc khởi nghĩa trong phong trào Cần vương"), gia(khac, "Khởi nghĩa Bãi Sậy do Nguyễn Thiện Thuật chỉ huy.")]), ["Khởi nghĩa Bãi Sậy → Nguyễn Thiện Thuật"]);
  assert.deepEqual(thu([tim("Trong các biển của Thái Bình Dương, Biển Đông lớn thứ mấy"), gia(khac, "Biển Đông đứng thứ hai ở Thái Bình Dương.")]), ["Thứ hai"]);
  assert.deepEqual(thu([tim("Chị Quỳnh (16 tuổi)"), gia(khac2, "Mỗi ngày chị làm được 8 giờ.")]), []); // số dưới 10 không dò
}

/* ---------- không lặp kho cuối kì I, giữa kì II cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của kho lớp 8
   cuối kì I, giữa kì II cùng môn; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của hai kho đó. Chuỗi tính trên chữ đã
   chuẩn hoá (khongDau). ---------- */
const soCu = () => [L, G].forEach((s) => {
  const cu = BANKS.filter((b) => b.id.startsWith(s.ck1) || b.id.startsWith(s.gk2)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(cu.length >= 100, "có kho cuối kì I, giữa kì II để so: " + s.ck1 + ", " + s.gk2);
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau).filter(Boolean);
  const deCu = cu.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(cu.flatMap(daCu));
  const trung = KHO[s.pool].flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I, giữa kì II " + s.ck1 + ", " + s.gk2 + ":\n" + [...new Set(trung)].join("\n"));
  KHO[s.pool].forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cuối kì I, giữa kì II: " + d)));
});

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ (người, nước, địa danh, tổ chức, văn bản, tác phẩm) như sách: mỗi tên tính là một từ
const GOP = ["chien tranh the gioi thu nhat", "cach mang thang muoi nga", "cach mang thang muoi", "khai thac thuoc dia lan thu nhat",
  "lien quan phap tay ban nha", "tay ban nha", "nguyen tri phuong", "nguyen dinh chieu", "nguyen huu huan", "pham van nghi", "nguyen mau kien",
  "luu vinh phuc", "truong quyen", "truong dinh", "nguyen trung truc", "phan van tri", "hoang dieu", "nguyen truong to", "nguyen lo trach",
  "ri vi e", "gac ni e", "et pe rang", "nhat tao", "cau giay", "chi hoa", "gia dinh", "vinh long", "go cong", "tan phuoc", "tay ninh", "con lon",
  "nham tuat", "giap tuat", "hac mang", "pa to not", "vo mieu", "binh tay dai nguyen soai", "ton that thuyet", "ham nghi", "tan so", "quang tri",
  "ngan truoi", "ha tinh", "bai say", "hung yen", "ba dinh", "thanh hoa", "huong khe", "phan dinh phung", "cao thang", "nguyen thien thuat",
  "pham banh", "dinh cong trang", "hoang hoa tham", "de tham", "de nam", "yen the", "bac ninh", "phu lang thuong", "cao thuong", "ho chuoi",
  "mau thinh", "thuong tho", "mi khe", "du can vuong", "can vuong", "phan boi chau", "phan chau trinh", "nguyen tat thanh", "hoi duy tan",
  "dong du", "viet nam quang phuc hoi", "quang phuc hoi", "hoi nhung nguoi viet nam yeu nuoc", "trung ki", "nam ki", "bac ki", "long bien",
  "nong van van", "cao bang", "cao ba quat", "le duy luong", "phan ba vanh", "nha nhac", "hoang thanh thang long", "thang long",
  "bien dong", "thai binh duong", "an do duong", "dai tay duong", "bac bang duong", "quang ninh", "hai phong", "mi an ma", "bru nay",
  "xin ga po", "ma lai xi a", "phi lip pin", "in do ne xi a", "thai lan", "cam pu chia", "trung quoc", "vinh bac bo", "vinh thai lan",
  "nam trung bo", "nam bo", "mui ne", "quy nhon", "my khe", "lam dong", "gia lai", "khanh hoa", "quang ngai", "da nang", "ly son", "phu quoc",
  "cat ba", "bach long vi", "con dao", "con son", "hoang sa", "truong sa", "bac hai", "con co", "thanh mieu", "phu tho", "song day", "ninh binh",
  "chau tho song hong", "song hong", "song cuu long", "cuu long", "dong thap muoi", "tu giac long xuyen", "dong thap", "ly nhan tong",
  "ly thai to", "tran nhan tong", "le thanh tong", "co xa", "nguyen phuc chu", "gia long", "minh mang", "quang trung", "tay son",
  "mai an tiem", "thanh giong", "son tinh", "thuy tinh", "lang lieu", "lac long quan", "au co", "an duong vuong", "rua vang", "nguyen cong tru",
  "tien hai", "kim son", "viet nam", "ha noi", "nghe an", "dong nam a", "nhat ban", "chau au"
].sort((a, b) => b.length - a.length);
// tên văn bản luật, tác phẩm, câu trích nguyên văn không tính là chép sách (chuỗi dài đứng trước chuỗi ngắn)
const TRICH = ["Hoàng Việt luật lệ", "Quốc triều hình luật", "Đại Việt sử kí toàn thư", "Khai dân trí, chấn dân khí, hậu dân sinh", "khai dân trí, chấn dân khí, hậu dân sinh",
  "Đánh đuổi giặc Pháp, khôi phục Việt Nam, thành lập Cộng hoà Dân quốc Việt Nam", "Công ước của Liên hợp quốc về Luật Biển năm 1982",
  "Công ước của Liên hợp quốc về Luật Biển", "Luật Biển Việt Nam năm 2012", "Luật Biên giới Quốc gia năm 2003", "Đội Hoàng Sa kiêm quản Bắc Hải",
  "Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ năm 2024", "Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ", "Luật Hoá chất năm 2025",
  "Luật Quản lí, sử dụng vũ khí, vật liệu nổ và công cụ hỗ trợ năm 2024", "Luật Quản lí, sử dụng vũ khí, vật liệu nổ và công cụ hỗ trợ",
  "Bộ luật Lao động năm 2019", "Bộ luật Lao động", "Hiến pháp năm 2013 (sửa đổi, bổ sung năm 2025)", "Luật Phòng, chống bạo lực gia đình năm 2022",
  "Luật Phòng, chống bạo lực gia đình"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => { let t = " " + TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); }); return t.replace(/[aeiouy]+/g, "a").trim(); });
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const w = tuCua(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || []);
const boChuoi = (ds, k) => { const out = new Map(); ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (!out.has(c)) out.set(c, new Set()); out.get(c).add(id); } }); return out; };
const bao = (bo, k) => [...new Set(kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].filter((c) => bo.has(c)).map((c) => `${ten.get(q)} ~ ${[...bo.get(c)].join(", ")}: ${c}`)))];
soCu();
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  assert.ok(["lich-su-dia-li-8", "giao-duc-cong-dan-8"].every((c) => SACH.some((f) => f.includes(path.join("lop-8", c)))), "OnUp-Book có Lịch sử và Địa lí 8, Giáo dục công dân 8");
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
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + [L, G].map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu" + (s.rieng ? " + " + KHO[s.pool].filter((q) => q.src === s.pool).length + " câu riêng" : "")).join(" và ") + ".");
console.log("MATH OK");
