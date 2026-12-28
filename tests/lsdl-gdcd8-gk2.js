// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 8 giữa kì II của Phiên N8-gk2-lsdl-gdcd: Lịch sử và Địa lí (data/banks/8-lsdl.js;
// Lịch sử Bài 12–16, Địa lí Bài 9–10) và GDCD (8-gdcd.js; Bài 7–8), theo mẫu tests/lsdl-gdcd8-ck1.js, tests/lsdl-gdcd7-gk2.js. Mỗi ngân
// hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia theo ma trận) + đề ngẫu nhiên không có câu riêng; số câu, số đề lấy từ danh
// mục. Câu có phép tính, có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai kho, đúng đề ghi ở
// id); so đáp án với kết quả tính bằng code: trả lời bằng số ans, trắc nghiệm o[0], đúng/sai 4 ý a, sắp xếp o, nối cột r (theo l).
// Lịch sử và Địa lí: số năm (đọc các năm trong đề; mọi năm ghi trong kho phải có trong bảng năm theo sách NAM_SACH hay là năm của số liệu
// giả định NAM_KHAC), trình tự sự kiện của hai câu sắp xếp (bảng SU_KIEN: 1882, 1907, 1914, 1918; 1872, 1885, 1898, 1920), nhà văn – tác
// phẩm (TAC_PHAM), cuộc khởi nghĩa – nước (KHOI_NGHIA), nhóm đất theo độ cao (DAT_THEO_DO_CAO), thế kỉ của một năm; bốn hình đọc lại bằng
// code: trục thời gian (như tests/lsdl-gdcd8-ck1.js; mốc được hỏi khớp năm của sự kiện theo SU_KIEN), hai biểu đồ tròn cơ cấu nhóm đất của
// tỉnh A, tỉnh B (như tests/lsdl-gdcd7-gk2.js; mỗi lựa chọn xét lại bằng số đọc từ hình), biểu đồ cột số cá thể voọc (docCot: cột khớp
// trục, số ở đỉnh cột; mỗi lựa chọn xét lại bằng số đọc từ hình), lát cắt địa hình (docLatCat: các địa điểm nằm trên đường mặt đất, độ cao
// ghi ở nhãn khớp vị trí; nhóm đất theo độ cao, không địa điểm nào sát ngưỡng 1 600 – 1 700 m); chữ trong hình từ cỡ 13, trong khung, không
// đè nhau. GDCD: thứ tự các bước lập kế hoạch chi tiêu (BUOC, sách tr. 49–50), tính lại số tiền của các câu lập kế hoạch chi tiêu (chia theo
// tỉ lệ, bù khoản chi đột xuất, số tháng để dành, bảng kế hoạch của câu đúng/sai 4 ý, hai kế hoạch cần so sánh), tên luật như sách in năm
// 2026 (LUAT). Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào trong hai kho cũng phải có kiểm tra ở đây. Sáu mã gắn vào kì thi
// gk2-l8, phạm vi Lịch sử và Địa lí, GDCD của kì thi như note.
// Rồi kiểm tra mức độ và ma trận như tests/lsdl-gdcd8-ck1.js (10 – 8 – 7, đề nào cũng chia đúng ma trận; số câu Lịch sử, Địa lí của mỗi đề
// ghi đúng ở note, hai phần gần cân; mỗi kho có ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một phần ba; câu nối có một ô thừa, cặp
// nối không có chữ chung; đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn,
// không lặp chữ của nhãn chủ đề; GDCD từ một nửa kho là câu tình huống; chữ như sách in năm 2026; không gần trùng câu của các kho cùng môn,
// cả 7-lsdl.js, 9-lsdl.js, 7-gdcd.js, 9-gdcd.js và kho lớp 8 cuối kì I; rút thử nhiều lần ra đúng ma trận, gặp đủ câu; đã làm hết một đề cố
// định thì không rút lại câu của đề đó). Chủ đề đủ câu để ôn riêng (Quy định chung của các phiên N): chủ đề nào của hai kho cũng có từ 10 câu
// chấm tự động trong các đề có sẵn của khối, môn. Không lặp kho cuối kì I cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài
// câu nào của kho lớp 8 cuối kì I cùng môn, đáp án không trùng đáp án câu nào của kho đó.
// Cuối cùng: đề bài không trùng câu nào khác trong file; dò lộ đáp án giữa mọi cặp câu của kho (bộ dò của tests/lsdl-gdcd8-ck1.js: số ở vị
// trí kết quả, cặp nối, năm của câu sắp xếp, năm của mốc được hỏi trên trục thời gian, đáp án bằng chữ; DO_LO=1 in ra, danh sách đã xem ở
// DA_XEM); bộ dò tự thử với câu cố ý lộ; có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1
// in chuỗi 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ).
// Chạy: node tests/lsdl-gdcd8-gk2.js → in MATH OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const { choSo } = require("./doc-hinh.js"); // số ghi ngoài biểu đồ có vạch nối (Phiên 9al, L75)
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const L = { pool: "lsdl8-gk2-ngau-nhien", ck1: "lsdl8-ck1-" }, G = { pool: "gdcd8-gk2-ngau-nhien", ck1: "gdcd8-ck1-" };
[L, G].forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1]; s.file = p.file;
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === p.file), s.pool + ": from là hai đề cố định cùng file");
  const dau = s.pool.replace(/ngau-nhien$/, "");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(dau)).map((b) => b.id).sort(), s.from.concat(s.pool).sort(), dau + "…: hai đề cố định và đề ngẫu nhiên");
});
// sáu mã gắn vào kì thi giữa kì II của khối 8; phạm vi của kì thi như note: Lịch sử Bài 12–16, Địa lí Bài 9–10; GDCD Bài 7–8
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk2 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l8");
  assert.ok(gk2 && gk2.grades.includes(8), "có kì thi gk2-l8 của khối 8");
  [L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => assert.ok(gk2.banks.includes(id), "gk2-l8 gắn " + id)));
  assert.ok(/Lịch sử và Địa lí: Lịch sử Bài 12–16, Địa lí Bài 9–10\./.test(gk2.scope), "phạm vi Lịch sử và Địa lí của gk2-l8");
  assert.ok(/GDCD: Bài 7–8\./.test(gk2.scope), "phạm vi GDCD của gk2-l8: Bài 7–8"); }

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // “2 400 000” → 2400000, “2,5” → 2.5
const vn = (x) => { const [n, d] = String(x).split("."); return n.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); }; // 2400000 → “2 400 000”
const nam = (s) => [...s.matchAll(/năm (\d{1,4})(?!\d| \d)/gi)].map((m) => +m[1]); // các năm ghi trong đề, theo thứ tự
const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const theKi = (y) => LA_MA[Math.floor((y - 1) / 100)]; // năm sau Công nguyên: 1–100 thế kỉ I, 101–200 thế kỉ II…
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)); // các tiếng của một ô (như tests/lsdl4-ck2.js)
const lech = (a, b) => Math.abs(((((a - b) % 360) + 540) % 360) - 180); // độ lệch giữa hai góc (độ)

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
// chú giải: ô màu nhỏ, chữ cùng hàng ngay bên phải (chân chữ thấp hơn mép trên ô 13 đơn vị)
const chuGiaiCua = (svg, o) => o.map((r) => {
  const t = texts(svg).filter((x) => close(+x.y, num(r, "y") + 13) && +x.x > num(r, "x") + num(r, "width") && +x.x < num(r, "x") + num(r, "width") + 12);
  assert.equal(t.length, 1, "ô chú giải nào cũng có chữ"); return { fill: r.fill, ten: t[0].t };
});

/* Trục thời gian: một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang, năm ghi ngay trên vạch,
   nhãn ghi ngay dưới vạch (cùng x với vạch); khoảng cách giữa các vạch tỉ lệ với số năm. Trả về [{ nam, nhan }] theo thứ tự năm
   (như tests/lsdl-gdcd8-ck1.js). */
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

/* Biểu đồ tròn (như tests/lsdl-gdcd7-gk2.js): mỗi phần là một hình quạt (path “M tâm L đầu cung A r r 0 cờ 1 cuối cung Z”), tô màu theo
   chú giải; số phần trăm ghi trong hình quạt; các phần nối tiếp nhau, đủ một vòng; tên ghi dưới mỗi hình (“Tỉnh A”). Trả về
   { tên: { nhóm: phần trăm } }. */
const docTron = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "biểu đồ tròn");
  const tx = texts(svg), cho = choSo(svg), chuGiai = chuGiaiCua(svg, tags(svg, "rect")); // cho: chỗ mỗi số chỉ vào (số ngoài hình có vạch nối)
  assert.equal(new Set(chuGiai.map((c) => c.fill)).size, chuGiai.length, "mỗi ô chú giải một màu");
  const goc = (cx, cy, x, y) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI, hinh = {};
  tags(svg, "path").forEach((p) => {
    const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(p.d);
    assert.ok(m, "phần của biểu đồ tròn là một hình quạt: " + p.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number);
    assert.ok(r === r2 && Math.abs(Math.hypot(x0 - cx, y0 - cy) - r) < 0.15 && Math.abs(Math.hypot(x1 - cx, y1 - cy) - r) < 0.15, "hai đầu cung nằm trên đường tròn");
    const a0 = goc(cx, cy, x0, y0), a1 = goc(cx, cy, x1, y1), d = (((a1 - a0) % 360) + 360) % 360;
    assert.equal(lon, d > 180 ? 1 : 0, "cờ cung lớn khớp số đo của phần");
    const c = chuGiai.find((g) => g.fill === p.fill); assert.ok(c, "màu của phần có trong chú giải");
    const nhan = tx.filter((t) => { const [x, y] = cho(t); return /^\d+%$/.test(t.t) && Math.hypot(x - cx, y - cy) < r && (((goc(cx, cy, x, y) - a0) % 360) + 360) % 360 < d; });
    assert.equal(nhan.length, 1, "mỗi phần một số phần trăm ở trong");
    const k = cx + "," + cy; (hinh[k] = hinh[k] || { cx, cy, r, phan: [] }).phan.push({ a0, a1, d, ten: c.ten, v: parseInt(nhan[0].t, 10) });
  });
  const out = {};
  Object.values(hinh).forEach((h) => {
    assert.ok(Math.abs(sum(h.phan.map((p) => p.d)) - 360) < 0.5, "các phần đủ một vòng tròn");
    h.phan.forEach((p, i) => {
      assert.ok(lech(h.phan[(i + 1) % h.phan.length].a0, p.a1) < 0.5, "các phần nối tiếp nhau");
      assert.ok(Math.abs(p.d / 3.6 - p.v) < 0.3, `phần “${p.ten}”: góc ${p.d.toFixed(1)}° khớp ${p.v}%`);
    });
    assert.equal(sum(h.phan.map((p) => p.v)), 100, "các phần cộng lại 100%");
    assert.deepEqual(h.phan.map((p) => p.ten).sort(), chuGiai.map((c) => c.ten).sort(), "mỗi hình đủ các nhóm của chú giải");
    const n = tx.filter((x) => /^Tỉnh [A-Z]$/.test(x.t) && close(+x.x, h.cx) && +x.y > h.cy + h.r);
    assert.equal(n.length, 1, "mỗi biểu đồ tròn một tên ở dưới");
    out[n[0].t] = Object.fromEntries(h.phan.map((p) => [p.ten, p.v]));
  });
  return out;
};

/* Biểu đồ cột: một trục ngang (chân các cột) và một trục đứng (nét ink); vạch chia ở bên trái trục đứng, số của vạch ghi ngay bên trái
   (vạch cách đều, số cách đều, vạch 0 trùng trục ngang); mỗi cột là một hình chữ nhật đứng trên trục ngang, số ghi ở đỉnh cột (cùng x với
   giữa cột), năm ghi dưới chân cột; chiều cao cột tỉ lệ với số. Trả về { năm: số }. */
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

/* Lát cắt địa hình: đường mặt đất là một polyline (nét ink, không tô); mỗi địa điểm là một chấm tròn nằm trên đường đó, nhãn “A (2 200 m)”
   ngay cạnh chấm; độ cao tỉ lệ với vị trí đứng của chấm (cùng một tỉ lệ cho mọi điểm, cao hơn thì ở trên). Trả về { tên: độ cao (m) }. */
const docLatCat = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "lát cắt địa hình");
  const pl = tags(svg, "polyline"); assert.ok(pl.length === 1 && pl[0].stroke === "ink" && pl[0].fill === "none", "lát cắt: một đường mặt đất");
  const P = pts(pl[0].points);
  assert.ok(P.every((p, i) => i === 0 || p[0] > P[i - 1][0]), "đường mặt đất đi từ trái sang phải");
  const kc = (x, y) => Math.min(...P.slice(1).map(([x1, y1], i) => { const [x0, y0] = P[i], dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - x0 - t * dx, y - y0 - t * dy); }));
  const tx = texts(svg), diem = tags(svg, "circle").map((c) => {
    const x = num(c, "cx"), y = num(c, "cy");
    assert.ok(kc(x, y) < 0.6, "địa điểm nằm trên đường mặt đất");
    const t = tx.filter((v) => /^[A-Z] \(\d{1,3}(?: \d{3})* m\)$/.test(v.t) && Math.hypot(+v.x - x, +v.y - y) < 40);
    assert.equal(t.length, 1, "mỗi địa điểm một nhãn ở cạnh");
    return { ten: t[0].t[0], h: val(/\(([\d ]+) m\)/.exec(t[0].t)[1]), y };
  }).sort((a, b) => b.h - a.h);
  assert.ok(diem.length >= 3, "lát cắt: ít nhất ba địa điểm");
  const k = (diem[diem.length - 1].y - diem[0].y) / (diem[0].h - diem[diem.length - 1].h);
  assert.ok(k > 0, "điểm cao hơn nằm ở trên");
  diem.forEach((d) => assert.ok(Math.abs(diem[0].y + (diem[0].h - d.h) * k - d.y) < 0.6, `địa điểm ${d.ten}: vị trí khớp độ cao ${d.h} m`));
  return Object.fromEntries(diem.map((d) => [d.ten, d.h]));
};

/* ---------- bảng theo sách (OnUp-Book lop-8/lich-su-dia-li-8, lop-8/giao-duc-cong-dan-8; page-N là trang in N − 2) ---------- */
// mọi năm ghi trong kho Lịch sử và Địa lí (đề bài, lựa chọn, lời giải) phải có ở đây, kèm sự kiện và trang sách in năm 2026; năm của số liệu
// giả định (biểu đồ cột) ghi riêng ở NAM_KHAC. Bảng năm gồm cả 1802, 1858 (lời giao việc) dù kho chưa dùng.
const NAM_SACH = {
  1802: "Nguyễn Ánh lập ra Triều Nguyễn (tr. 71)", 1807: "Phơn-tơn chế tạo tàu thuỷ chạy bằng động cơ hơi nước (tr. 59)",
  1816: "vua Gia Long cho treo cờ ở Hoàng Sa (tr. 75)", 1836: "hơn 500 tàu thuỷ ở các hải cảng nước Anh (tr. 59); thuỷ quân dựng bài gỗ ở Hoàng Sa (tr. 75)",
  1840: "Anh gây Chiến tranh thuốc phiện với Trung Quốc (tr. 62)", 1858: "thực dân Pháp xâm lược Việt Nam (tên Bài 17, tr. 77)",
  1862: "«Những người khốn khổ» xuất bản (tr. 60)", 1868: "Thiên hoàng Minh Trị tiến hành cải cách (tr. 62, 64)", 1872: "nhân dân Ca-vi-tô khởi nghĩa (tr. 69)",
  1882: "khối Liên minh ra đời (tr. 55)", 1885: "Anh hoàn thành xâm chiếm Miến Điện (tr. 68)", 1889: "Nhật Bản ban hành Hiến pháp (tr. 64)",
  1890: "khởi nghĩa do Sa-min lãnh đạo (tr. 69)", 1894: "Chiến tranh Trung – Nhật bùng nổ (tr. 65)", 1898: "Mỹ biến Phi-líp-pin thành thuộc địa (tr. 68)",
  1901: "Hiệp ước Tân Sửu (tr. 63)", 1907: "khối Hiệp ước ra đời (tr. 55)", 1911: "Cách mạng Tân Hợi (tr. 63)",
  1914: "Áo – Hung tuyên chiến với Xéc-bi, chiến tranh bùng nổ (tr. 55)", 1917: "Cách mạng tháng Hai, Cách mạng tháng Mười ở Nga (tr. 56)",
  1918: "Đức đầu hàng (11 – 1918, tr. 55); Cách mạng tháng Mười thắng lợi hoàn toàn (đầu năm 1918, tr. 56)", 1920: "Đảng Cộng sản In-đô-nê-xi-a ra đời (tr. 69)"
};
const NAM_KHAC = [2009, 2013, 2017, 2021, 2022, 2025];
// trình tự thời gian: [chữ nhận ra trong ô, năm theo sách, cách ghi năm trong lời giải]
const SU_KIEN = [
  ["Khối Liên minh", 1882, "1882"], ["Khối Hiệp ước", 1907, "1907"], ["tuyên chiến với Xéc-bi", 1914, "1914"], ["Cách mạng tháng Mười giành thắng lợi hoàn toàn", 1918, "1918"],
  ["gây chiến tranh với Trung Quốc", 1840, "1840"], ["Minh Trị bắt đầu", 1868, "1868"], ["Chiến tranh Trung – Nhật", 1894, "1894"], ["Vũ Xương", 1911, "1911"],
  ["Ca-vi-tô", 1872, "1872"], ["Miến Điện", 1885, "1885"], ["Phi-líp-pin thành thuộc địa", 1898, "1898"], ["Đảng Cộng sản In-đô-nê-xi-a", 1920, "1920"]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
// nhà văn – tác phẩm (Bài 13 tr. 60); bức tranh «Mùa thu vàng» của I. Lê-vi-tan (tr. 61) không phải tác phẩm của nhà văn nào trong bảng
const TAC_PHAM = { "Vích-to Huy-gô": "Những người khốn khổ", "Lép Tôn-xtôi": "Chiến tranh và hoà bình", "H. Ban-dắc": "Tấn trò đời" };
// cuộc khởi nghĩa – nước (Bài 15 tr. 69–70)
const KHOI_NGHIA = { "A-cha Xoa": "Cam-pu-chia", "Ong Kẹo": "Lào", "Sa-min": "In-đô-nê-xi-a" };
// nhóm đất theo độ cao (Bài 9 tr. 137, 140): đất mùn trên núi từ khoảng 1 600 – 1 700 m trở lên, đất feralit ở trung du, miền núi thấp
// hơn, đất phù sa ở đồng bằng; địa điểm của câu không được sát ngưỡng (cao từ 1 900 m, hay thấp hơn 1 400 m)
const DAT_THEO_DO_CAO = (h, dongBang) => (h >= 1900 ? "Đất mùn trên núi" : h <= 50 && dongBang ? "Đất phù sa" : h >= 200 && h <= 1400 ? "Đất feralit" : assert.fail("độ cao sát ngưỡng: " + h));
// các bước lập kế hoạch chi tiêu (GDCD 8 Bài 8 tr. 49–50): [chữ nhận ra trong ô, số thứ tự của bước]
const BUOC = [["Đặt mục tiêu", 1], ["Liệt kê các khoản cần chi", 2], ["Định ra tỉ lệ", 3], ["Tiêu tiền theo các mức", 4], ["Cuối tháng đối chiếu", 5]];
// tên luật như sách in năm 2026 (GDCD 8 Bài 7 tr. 42–46; ba luật của Bài 5 làm lựa chọn sai)
const LUAT = ["Luật Phòng, chống bạo lực gia đình năm 2022", "Luật Hôn nhân và Gia đình", "Luật Trẻ em", "Luật Thuỷ sản năm 2017", "Luật Lâm nghiệp năm 2017", "Luật Bảo vệ môi trường năm 2020"];
// thế kỉ ghi cạnh một sự kiện: [chữ nhận ra trong câu, năm theo sách] (câu “năm … thuộc thế kỉ …” tính lại từ năm)
const THE_KI = [["Cách mạng Tân Hợi", 1911], ["Phơn-tơn", 1807]];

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
// một nhận xét đúng/sai hay một lựa chọn: tìm đúng một luật khớp chữ rồi xét bằng số liệu
const xet = (luat, s) => { const l = luat.map(([re, f]) => [re.exec(s), f]).filter(([m]) => m); assert.equal(l.length, 1, "có đúng một luật cho: " + s); return !!l[0][1](l[0][0]); };
let namHoi = null; // năm của mốc được hỏi trên trục thời gian (câu khác trong kho không ghi năm này)
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Phúc làm bảng niên biểu về các sự kiện trước và trong Chiến tranh thế giới thứ nhất", right: theoNam },
  { id: L.de1, has: "Mốc (2) trên trục ứng với sự kiện nào", right: (q) => {
    const moc = docTruc(q.svg), sk = q.o.map(suKien), x = q.x.toLowerCase(), hoi = /Mốc (\(\d\)) trên trục/.exec(q.q)[1];
    assert.deepEqual(moc.map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"], "bốn mốc (1) – (4) theo thứ tự năm");
    moc.forEach((m) => { assert.ok(x.includes(`mốc ${m.nhan} là năm ${m.nam}`), "lời giải ghi năm của mốc " + m.nhan); assert.ok(sk.some(([, y]) => y === m.nam), `mốc ${m.nhan} (năm ${m.nam}) là năm của một sự kiện trong các lựa chọn`); });
    sk.forEach(([, , ghi]) => assert.ok(x.includes("năm " + ghi), "lời giải ghi năm " + ghi));
    assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
    namHoi = moc.find((m) => m.nhan === hoi).nam; return q.o.find((o) => suKien(o)[1] === namHoi); } },
  { id: L.de1, has: "Dựa vào hai biểu đồ (số liệu giả định), tỉnh nào", right: (q) => {
    const c = docTron(q.svg), PS = "Đất phù sa", FE = "Đất feralit";
    assert.deepEqual(Object.keys(c).sort(), ["Tỉnh A", "Tỉnh B"], "hai biểu đồ của tỉnh A, tỉnh B");
    const dongBang = Object.keys(c).reduce((a, t) => (c[t][PS] > c[a][PS] ? t : a));
    assert.ok(c[dongBang][PS] > 50 && Object.keys(c).every((t) => t === dongBang || c[t][FE] > 50), "một tỉnh nhiều đất phù sa, tỉnh kia nhiều đất feralit");
    Object.entries(c).forEach(([t, v]) => Object.values(v).forEach((p) => assert.ok(q.x.includes(p + "%"), `lời giải ghi số đọc từ hình (${t}: ${p}%)`)));
    const dung = q.o.filter((o) => { const m = /^(Tỉnh [AB]), vì đất (feralit|phù sa) chiếm (\d+)% diện tích$/.exec(o); assert.ok(m, "đọc được lựa chọn: " + o); const d = "Đất " + m[2]; return c[m[1]][d] === +m[3] && d === PS && m[1] === dongBang; });
    assert.equal(dung.length, 1, "đúng một lựa chọn đúng"); return dung[0]; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "Nối mỗi nhà văn", right: (q) => noiTheo(q, TAC_PHAM) },
  { id: L.de2, has: "do Phơn-tơn (Mỹ) chế tạo", right: (q) => { assert.equal(q.unit, "năm"); return hieuNam(q, 1807, 1836); } },
  { id: L.de2, has: "Nối mỗi cuộc khởi nghĩa", right: (q) => noiTheo(q, KHOI_NGHIA) },
  { id: L.de2, has: "Những sự kiện dưới đây diễn ra ở Đông Nam Á", right: theoNam },
  { id: L.de2, has: "lát cắt địa hình (giả định)", right: (q) => {
    const h = docLatCat(q.svg), x = q.x;
    assert.ok(!q.r.slice(0, q.l.length).includes(q.r[q.l.length]), "ô thừa không ứng với địa điểm nào");
    return q.l.map((l) => {
      const m = /^Địa điểm ([A-Z]) \((\d{1,3}(?: \d{3})*) m(?:, (.+))?\)$/.exec(l); assert.ok(m, "đọc được địa điểm: " + l);
      assert.equal(val(m[2]), h[m[1]], `độ cao của ${m[1]} ghi ở ô nối khớp hình`);
      const d = DAT_THEO_DO_CAO(val(m[2]), /đồng bằng/.test(m[3] || "")); assert.ok(x.toLowerCase().includes(d.toLowerCase()), "lời giải ghi " + d); return d;
    }); } },
  { id: L.de2, has: "số cá thể voọc ở khu bảo tồn X", right: (q) => {
    const c = docCot(q.svg), y = Object.keys(c).map(Number).sort((a, b) => a - b), v = y.map((k) => c[k]), mo = /Từ năm (\d{4})/.exec(q.q)[1], i = y.indexOf(+mo);
    assert.ok(i > 0 && i < y.length - 1, "năm bắt đầu bảo vệ là một cột ở giữa");
    y.forEach((k) => assert.ok(q.x.includes(`${c[k]} con (năm ${k})`), "lời giải ghi số của năm " + k));
    const giam = (a) => a.every((t, j) => j === 0 || t < a[j - 1]), tang = (a) => a.every((t, j) => j === 0 || t > a[j - 1]);
    const LUAT_COT = [
      [/^Giảm đến năm (\d{4}), rồi tăng trở lại khi được bảo vệ tốt hơn$/, (m) => +m[1] === +mo && giam(v.slice(0, i + 1)) && tang(v.slice(i))],
      [/^Tăng đều đặn qua từng năm trong suốt giai đoạn (\d{4}) – (\d{4})$/, (m) => +m[1] === y[0] && +m[2] === y[y.length - 1] && tang(v)],
      [/^Tăng đều đến năm (\d{4}), rồi giảm dần dù được bảo vệ tốt hơn$/, (m) => +m[1] === +mo && tang(v.slice(0, i + 1)) && giam(v.slice(i))],
      [/^Giảm dần qua từng năm trong suốt giai đoạn (\d{4}) – (\d{4})$/, (m) => +m[1] === y[0] && +m[2] === y[y.length - 1] && giam(v)],
      [/^Năm (\d{4}), số voọc vẫn còn ít hơn so với năm (\d{4})$/, (m) => c[m[1]] < c[m[2]]]
    ];
    const dung = q.o.filter((o) => xet(LUAT_COT, o)); assert.equal(dung.length, 1, "đúng một lựa chọn đúng"); return dung[0]; } },
  // GDCD: các bước, số tiền
  { id: G.de1, has: "Sắp xếp các việc Hân làm", right: (q) => {
    const b = (o) => { const k = BUOC.filter(([t]) => o.includes(t)); assert.equal(k.length, 1, "nhận ra bước: " + o); return k[0][1]; };
    assert.deepEqual(q.o.map(b).sort(), [1, 2, 3, 4, 5], "đủ năm bước"); return [...q.o].sort((a, c) => b(a) - b(c)); } },
  { id: G.de1, has: "Gia Linh được bố mẹ cho", right: (q) => {
    const [tien, a, b, c] = so(/cho ([\d ]+) đồng\. .*?thiết yếu (\d+)%, .*?linh hoạt (\d+)%, khoản phát sinh (\d+)%/, q.q), v = (tien * c) / 100;
    assert.ok(a + b + c === 100 && q.unit === "đồng" && q.x.includes(`${vn(tien)} × ${c} : 100 = ${vn(v)}`) && q.x.includes(`${a}% + ${b}% + ${c}% = 100%`), "lời giải ghi phép tính, ba tỉ lệ cộng lại 100%"); return v; } },
  { id: G.de1, has: "Kế hoạch tuần này của Minh Quân", right: (q) => {
    const [truyen, sua] = so(/có ([\d ]+) đồng uống trà sữa với bạn\. .*?phải chi ([\d ]+) đồng sửa xe/, q.q);
    assert.ok(sua < truyen && q.x.includes(`${vn(truyen)} − ${vn(sua)} = ${vn(truyen - sua)}`), "tiền trà sữa đủ bù tiền sửa xe; lời giải ghi phép trừ");
    assert.ok(/^Giảm khoản trà sữa/.test(q.o[0]), "đáp án: giảm khoản không thiết yếu (trà sữa) để bù"); return q.o[0]; } },
  { id: G.de2, has: "Thiện có 300 000 đồng", right: (q) => {
    const [co, ty, lh, can] = so(/có ([\d ]+) đồng: chi thiết yếu ([\d ]+) đồng, chi có thể linh hoạt ([\d ]+) đồng, còn lại để dành\. Muốn có ít nhất ([\d ]+) đồng/, q.q);
    const thang = co - ty - lh, v = Math.ceil(can / thang);
    assert.ok(thang > 0 && q.unit === "tháng" && q.x.includes(`${vn(co)} − ${vn(ty)} − ${vn(lh)} = ${vn(thang)}`) && q.x.includes(`${v - 1} tháng được ${vn(thang * (v - 1))} đồng, chưa đủ`) && q.x.includes(`${v} tháng được ${vn(thang * v)} đồng, đủ`), "lời giải ghi phép tính"); return v; } },
  { id: G.de2, has: "Tường Vy có 400 000 đồng", right: (q) => {
    const [co, an, hoc, truyen, qua, de] = so(/có ([\d ]+) đồng và lập kế hoạch: ăn sáng ([\d ]+) đồng, đồ dùng học tập ([\d ]+) đồng, mua truyện ([\d ]+) đồng, quà tặng bà ngoại ([\d ]+) đồng, để dành ([\d ]+) đồng/, q.q);
    const LUAT_VY = [
      [/^Tổng các khoản chi và để dành đúng bằng số tiền Vy có\.$/, () => an + hoc + truyen + qua + de === co],
      [/^Tiền ăn sáng chiếm một nửa số tiền của Vy\.$/, () => an * 2 === co],
      [/^Nếu bớt tiền mua truyện còn ([\d ]+) đồng thì Vy để dành được ([\d ]+) đồng\.$/, (m) => de + truyen - val(m[1]) === val(m[2])],
      [/^Khoản để dành chiếm (\d+)% số tiền Vy có\.$/, (m) => de * 100 === +m[1] * co]
    ];
    assert.ok(q.x.includes(`${[an, hoc, truyen, qua, de].map(vn).join(" + ")} = ${vn(co)}`) && q.x.includes(`${vn(de)} : ${vn(co)} = ${String((de * 100) / co).replace(".", ",")}%`), "lời giải ghi phép tính");
    return q.o.map((o) => xet(LUAT_VY, o)); } },
  { id: G.de2, has: "Mỗi tháng, Quang và Vĩnh đều có", right: (q) => {
    const [co, quaVat, hocQ, vChi, vDe] = so(/có ([\d ]+) đồng\. Quang định chi ([\d ]+) đồng cho quà vặt, trò chơi, còn ([\d ]+) đồng mua đồ dùng học tập\. Vĩnh định chi ([\d ]+) đồng cho ăn sáng, đồ dùng học tập, để dành ([\d ]+) đồng/, q.q);
    assert.ok(quaVat + hocQ === co && vChi + vDe < co, "Quang tiêu hết, Vĩnh có để dành");
    assert.ok(q.x.includes(`${vn(vChi)} + ${vn(vDe)} + ${vn(co - vChi - vDe)} = ${vn(co)}`), "lời giải ghi phép cộng");
    assert.ok(/^Kế hoạch của Vĩnh hợp lí hơn/.test(q.o[0]), "đáp án: kế hoạch có để dành, ưu tiên việc cần"); return q.o[0]; } }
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
[L, G].forEach((s) => s.from.forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/8-gk2-/, "-") + "#" + (i + 1)))));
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
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần)
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 7, lớp 9 và kho lớp 8 cuối kì I (Rút ra N25, như tests/lsdl-gdcd8-ck1.js):
  // đề bài cùng các lựa chọn, ô nối, ô sắp xếp có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu
  // như “nào dưới đây” và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool)), can = { "8-lsdl.js": ["7-lsdl.js", "9-lsdl.js"], "8-gdcd.js": ["7-gdcd.js", "9-gdcd.js"] }[s.file];
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(can && can.every((f) => cu.some((e) => e.f === f)) && cu.some((e) => e.at.startsWith(s.ck1)), s.pool + ": có kho lớp 7, lớp 9 và kho cuối kì I cùng môn để so");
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
// Lịch sử và Địa lí: số câu Lịch sử, Địa lí của mỗi đề ghi đúng ở note (chủ đề Lịch sử đứng trước “Thổ nhưỡng Việt Nam”), hai phần gần cân
// (hơn kém nhau không quá một câu); note nhắc trường chỉ kiểm tra đến Bài 15, trường kiểm tra cả Địa lí Bài 4–8
{
  const T = Object.keys(bank(L.pool).pool.matrix), dau = T.indexOf("Thổ nhưỡng Việt Nam"); assert.ok(dau > 0);
  L.from.forEach((id) => {
    const d = bank(id), ls = d.questions.filter((q) => T.indexOf(q.topic) < dau).length;
    assert.ok(d.note.includes(`${ls} câu Lịch sử, ${d.n - ls} câu Địa lí`), id + ": note ghi số câu Lịch sử, Địa lí");
    assert.ok(Math.abs(2 * ls - d.n) <= 1, id + ": phần Lịch sử, phần Địa lí gần cân");
    assert.ok(/Bài 15/.test(d.note) && /Bài 4–8/.test(d.note), id + ": note nhắc trường chỉ kiểm tra đến Bài 15, trường kiểm tra cả Địa lí Bài 4–8");
  });
}
// GDCD: note nhắc trường kiểm tra cả Bài 9; tên luật như sách in năm 2026 (LUAT); Hiến pháp không ghi năm
{
  G.from.forEach((id) => assert.ok(/Bài 9/.test(bank(id).note), id + ": note nhắc Bài 9"));
  KHO[G.pool].forEach((q) => chu(q).forEach((t) => {
    [...t.matchAll(/(?:Bộ )?[Ll]uật [A-ZĐ][^.;:()“”]*/g)].forEach((m) => { if (/^Luật/.test(m[0])) assert.ok(LUAT.some((l) => m[0].startsWith(l)), q.src + ": tên luật không có trong sách GDCD 8: " + m[0].slice(0, 60)); });
    assert.ok(!/Hiến pháp năm/.test(t), q.src + ": Hiến pháp ghi như sách Bài 7 (không kèm năm)");
  }));
}
// GDCD: câu tình huống là chính (Rút ra N9-ck1-lsdl-gdcd): đề bài (câu đúng/sai 4 ý: cả các ý) kể việc làm, lời nói của một người cụ thể
// (tên riêng, “Bà”, “Bác”, “Ông”…) hay của một nơi, một nhóm cụ thể; từ một nửa kho
{
  const AI = "Anh|Chị|Bố|Mẹ|Ông|Bà|Bác|Cô|Chú|Nhóm|Xã|Phường|Lớp|Trường|Gia đình|Cửa hàng|Công ty|Một số người|Một người|Một bạn";
  const TEN = "Tùng|Vân|Quý|Lợi|Hạnh|Sáng|Minh Thư|Gia Huy|Lành|Tuệ Lâm|Thoa|Bảo Châu|Khánh Vy|Bảo Long|Tâm Như|Ngân Hà|Ngọc Trâm|Hải Đăng|Tuấn Anh|Mỹ Duyên|Bảo Hân|Gia Linh|Minh Quân|Đức Khôi|Bảy|Mai Hương|Thu Hà|Lụa|Thơm|Phát|Bảo Ngọc|Thành Đạt|Đức|Hoàng Yến|Mai Chi|Liên|Ngọc Lan|Quang|Vĩnh|Khánh Ngọc|Thiện|Tường Vy|Thu Hiền|Hoàng Phúc";
  const RE = new RegExp(`(?<!\\p{L})(?:${AI}|${TEN})(?!\\p{L})`, "u");
  const tinhHuong = (q) => RE.test(q.q + (q.type === "tf4" ? " " + q.o.join(" ") : ""));
  assert.ok(tinhHuong({ q: "Bà của Khang kể về làng." }) && tinhHuong({ q: "Mỗi ý sau đúng hay sai?", type: "tf4", o: ["Hải Đăng: nên để dành tiền."] }) && !tinhHuong({ q: "Kế hoạch chi tiêu là gì?" }) && !tinhHuong({ q: "Hành vi nào dưới đây là bạo lực về kinh tế trong gia đình?" }), "tự thử câu tình huống");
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
  const s2 = s.replace(/Thái Bình Dương/g, "");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s2), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|thụy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu sách (hoá, thuỷ, khoẻ)");
  assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách");
}));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
[L, G].forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/lsdl-gdcd8-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung cả chủ đề
   (cả câu cùng ô), đề ngẫu nhiên rút chung các chủ đề. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu
   kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế; câu về thứ tự thời gian (câu sắp xếp): câu kia không ghi năm
   nào của các sự kiện đó (cách ghi trong lời giải); câu trục thời gian: câu khác không ghi năm của mốc được hỏi. Đáp án bằng chữ (lựa chọn
   đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở
   DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của môn mà tests/soat-nhap.js không coi là lộ đáp án (tên nhóm đất, hệ sinh thái, cách nói chung của
   câu tình huống). ---------- */
const CUM_CHUNG = ["đất phù sa", "đất feralit", "hệ sinh thái", "chưa đúng vì", "chưa hợp lí", "hợp lí vì", "bạo lực gia", "lực gia đình", "kế hoạch chi tiêu",
  "số tiền đang", "tiền đang có", "các khoản chi", "để dành tiền", "thực dân pháp", "cuộc khởi nghĩa", "với người thân", "là việc làm", "pháp luật cấm",
  "người bị hại", "vi phạm pháp", "phạm pháp luật", "tâm sự với"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
// năm của câu về thứ tự thời gian: cách ghi trong lời giải của mọi sự kiện có trong câu sắp xếp
const ngayCua = (q) => (q.type === "order" && q.o.every((o) => SU_KIEN.some(([k]) => o.toLowerCase().includes(k.toLowerCase()))) ? [...new Set(q.o.map((d) => suKien(d)[2]))] : []);
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const ngay = ngayCua(q);
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const C = chu(p), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      ngay.filter((g) => C.some((t) => coCum(t, g))).forEach((g) => lo.push(at + "năm " + g));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const loAll = [], chuAll = [];
[L, G].forEach((s) => { const r = doLo(KHO[s.pool], (q) => ten.get(q), () => true); loAll.push(...r.lo); chuAll.push(...r.chuLo); });
// câu trục thời gian: năm của mốc được hỏi không có ở câu khác của kho
{
  assert.ok(namHoi, "đã đọc trục thời gian");
  const truc = kho.find((q) => q.q.includes("Mốc (2) trên trục ứng với sự kiện nào"));
  KHO[L.pool].filter((q) => q !== truc && chu(q).some((t) => coCum(t, String(namHoi)))).forEach((q) => loAll.push(`${ten.get(q)} → ${ten.get(truc)}: năm ${namHoi}`));
}
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-gk2-lsdl-gdcd)
const DA_XEM = [];
assert.deepEqual(chuAll, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 29”, năm của câu về thứ tự, cặp nối, lựa chọn đúng
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Hệ sinh thái nào dưới đây là hệ sinh thái nhân tạo"), khac2 = tim("Ý nào dưới đây nói đúng về kế hoạch chi tiêu");
  assert.ok(khac && khac2, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("do Phơn-tơn (Mỹ) chế tạo"), gia(khac, "Ví dụ: 1836 − 1807 = 29 (năm).")]), ["29"]);
  assert.deepEqual(thu([tim("Phúc làm bảng niên biểu"), gia(khac, "Khối Hiệp ước ra đời năm 1907.")]), ["năm 1907"]);
  assert.deepEqual(thu([tim("Nối mỗi nhà văn"), gia(khac, "Lép Tôn-xtôi là tác giả của Chiến tranh và hoà bình.")]), ["Lép Tôn-xtôi → Chiến tranh và hoà bình"]);
  assert.deepEqual(thu([tim("Theo Hiệp ước Nam Kinh"), gia(khac, "Anh chiếm Hồng Công.")]), ["Hồng Công"]);
  assert.deepEqual(thu([tim("Gia Linh được bố mẹ cho"), gia(khac2, "Khoản phát sinh là 54 000 đồng.")]), ["54000"]);
  assert.deepEqual(thu([tim("Thiện có 300 000 đồng"), gia(khac2, "Cần để dành 5 tháng.")]), []); // số dưới 10 không dò
}

/* ---------- không lặp kho cuối kì I cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của kho lớp 8 cuối kì I cùng
   môn; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
const soCK1 = () => [L, G].forEach((s) => {
  const ck1 = BANKS.filter((b) => b.id.startsWith(s.ck1)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(ck1.length >= 50, "có kho cuối kì I để so: " + s.ck1);
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau).filter(Boolean);
  const deCu = ck1.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(ck1.flatMap(daCu));
  const trung = KHO[s.pool].flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I " + s.ck1 + ":\n" + [...new Set(trung)].join("\n"));
  KHO[s.pool].forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cuối kì I: " + d)));
});

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ (người, nước, địa danh, tổ chức, văn bản, tác phẩm) như sách: mỗi tên tính là một từ
const GOP = ["chien tranh the gioi thu nhat", "chien tranh the gioi thu hai", "cach mang thang muoi nga", "cach mang thang muoi", "cach mang thang hai",
  "chinh phu tu san lam thoi", "xo viet", "bon se vich", "le nin", "cung dien mua dong", "pe to ro grat", "xanh pe tec bua", "ao hung", "xec bi", "i ta li a",
  "ban cang", "khoi lien minh", "khoi hiep uoc", "niu ton", "lo mo no xop", "dac uyn", "phoi o bach", "he ghen", "ri cac do", "xanh xi mong", "phu ri e",
  "o oen", "phon ton", "vich to huy go", "lep ton xtoi", "ban dac", "pu skin", "si lo", "gio han got", "thac co re", "dich ken", "mo da", "gio han bach",
  "bet to ven", "so panh", "trai cop xki", "vec xai", "da vit", "do la croa", "goi a", "le vi tan", "van gop", "man thanh", "nam kinh", "hong cong",
  "son dong", "duong tu", "van nam", "quang tay", "quang dong", "tan suu", "tan hoi", "vu xuong", "ton trung son", "vien the khai", "trung hoa dan quoc",
  "mut su hi to", "minh tri", "thien hoang", "mit xui", "mit su bi si", "su mi to mo", "lieu dong", "xa kha lin", "dai loan", "lu thuan", "vich to ri a",
  "xi pay", "dang quoc dai", "mien dien", "ma lai", "phi lip pin", "tay ban nha", "in do ne xi a", "a che", "xu ma to ra", "ba tac", "ca li man tan",
  "sa min", "ca vi to", "ho xe ri dan", "bo ni pha xi o", "ma ni la", "a cha xoa", "pu com bo", "si vo tha", "pha ca duoc", "xa van na khet", "ong keo",
  "bo lo ven", "cam pu chia", "dong duong", "gia long", "minh mang", "quang trung", "nguyen anh", "phu xuan", "nguyen cong tru", "tien hai", "kim son",
  "phan ba vanh", "le duy luong", "nong van van", "cao ba quat", "nha nhac", "dong ho", "hang trong", "kim hoang", "lang sinh", "khue van cac",
  "ngoc son", "phan huy chu", "le quang dinh", "quoc su quan", "hoang sa", "truong sa", "bac hai", "ta be", "pham huu nhat", "pho hien", "hoi an",
  "thanh ha", "thang long", "dang trong", "dong thap muoi", "tu giac long xuyen", "ca mau", "song tien", "song hau", "dong bang song hong",
  "dong bang song cuu long", "tay nguyen", "dong nam bo", "duyen hai nam trung bo", "bac trung bo", "hoang lien son", "son tra", "pu mat",
  "cu lao cham", "ngoc linh", "sao la", "bo tot", "huou xa", "viet nam", "ha noi", "da nang", "nghe an", "lao cai", "trung quoc", "an do",
  "dong nam a", "nhat ban", "chau a", "chau au", "thai binh duong", "dong a",
  "minh thu", "gia huy", "tue lam", "bao chau", "khanh vy", "bao long", "tam nhu", "ngan ha", "ngoc tram", "hai dang", "tuan anh", "my duyen", "bao han",
  "gia linh", "minh quan", "duc khoi", "mai huong", "thu ha", "bao ngoc", "thanh dat", "hoang yen", "mai chi", "ngoc lan", "khanh ngoc", "tuong vy",
  "thu hien", "hoang phuc", "thanh binh"
].sort((a, b) => b.length - a.length);
// tên văn bản luật, cương lĩnh, tên tác phẩm, tên sách trích nguyên văn không tính là chép sách (chuỗi dài đứng trước chuỗi ngắn)
const TRICH = ["Luật Phòng, chống bạo lực gia đình năm 2022", "Luật Phòng, chống bạo lực gia đình", "Luật Hôn nhân và Gia đình", "Bộ luật Dân sự", "Bộ luật Hình sự",
  "Luật Trẻ em", "Luật Thuỷ sản năm 2017", "Luật Lâm nghiệp năm 2017", "Luật Bảo vệ môi trường năm 2020", "Bộ luật Lao động", "Bộ luật Hàng hải Việt Nam", "Dân tộc độc lập, dân quyền tự do, dân sinh hạnh phúc",
  "Những người khốn khổ", "Chiến tranh và hoà bình", "Tấn trò đời", "Nhà thờ Đức Bà Pa-ri", "Mùa thu vàng", "Lịch triều hiến chương loại chí",
  "Hoàng Việt nhất thống dư địa chí", "Đại Nam nhất thống chí", "Đại Nam thực lục", "bế quan toả cảng"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => { let t = " " + TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); }); return t.replace(/[aeiouy]+/g, "a").trim(); });
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const w = tuCua(s), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], q.l || [], q.r || []);
const boChuoi = (ds, k) => { const out = new Map(); ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (!out.has(c)) out.set(c, new Set()); out.get(c).add(id); } }); return out; };
const bao = (bo, k) => [...new Set(kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].filter((c) => bo.has(c)).map((c) => `${ten.get(q)} ~ ${[...bo.get(c)].join(", ")}: ${c}`)))];
soCK1();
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
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + [L, G].map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
