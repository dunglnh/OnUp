// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 8 giữa kì I của Phiên N8-gk1-lsdl-gdcd: Lịch sử và Địa lí (data/banks/8-lsdl.js;
// Lịch sử Bài 1–6, Địa lí Bài 1–3) và GDCD (8-gdcd.js; Bài 1–3), theo mẫu tests/lsdl-gdcd7-gk1.js (kho có câu riêng), tests/lsdl-gdcd8-ck1.js
// và tests/lsdl-gdcd8-gk2.js. Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia theo ma trận) + câu riêng của đề ngẫu
// nhiên (Lịch sử và Địa lí; GDCD không có câu riêng); số câu, số đề lấy từ danh mục. Kho giữa kì I dùng đúng chữ chủ đề của kho cuối kì I
// cùng môn (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho).
// Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai kho, đúng đề
// ghi ở id); đáp án tính bằng code (trả lời bằng số ans, trắc nghiệm o[0], đúng/sai 4 ý a, sắp xếp o, nối cột r theo l): số năm, số ki-lô-mét
// đường sắt mỗi năm (năm, số liệu theo sách), trình tự sự kiện của câu sắp xếp (bảng SU_KIEN theo sách: cách mạng ở Anh 1640, 1642, 1649,
// 1660), nhóm khoáng sản theo công dụng (NHOM_KS),
// chủ trương của các nhà tư tưởng Pháp (TU_TUONG), 6 thành phố trực thuộc trung ương năm 2025 (THANH_PHO), câu tục ngữ của GDCD. Mọi năm ghi
// trong kho Lịch sử và Địa lí phải có trong bảng năm theo sách NAM_SACH (kèm trang; có cả 1689, 1776, 1783 của lời giao việc) hoặc NAM_KHAC
// (năm của số liệu giả định); “năm … thuộc thế kỉ …”, “năm … (thế kỉ …)” tính lại từ năm; thế kỉ ghi cạnh một sự kiện ở THE_KI (đầu, giữa,
// cuối thế kỉ) tính lại từ năm của sách, cả ở ý đúng/sai. Đọc lại hình bằng code: hai trục thời gian (chiến tranh giành độc lập ở Bắc Mỹ;
// khai phá vùng đất phía Nam; vạch đặt theo tỉ lệ năm, mốc được hỏi khớp năm của sự kiện theo SU_KIEN, câu khác của kho và câu cùng chủ đề
// của kho cuối kì I không ghi năm đó), lát cắt địa hình (độ cao các địa điểm, hướng tây – đông; mỗi lựa chọn xét lại bằng số đọc từ hình),
// biểu đồ cột trữ lượng than (vạch chia đúng tỉ lệ, chiều cao cột khớp số; năm hết than tính lại); chữ trong hình từ cỡ 13, trong khung,
// không đè nhau. Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào trong hai kho cũng phải có kiểm tra; phạm vi Lịch sử và Địa lí,
// GDCD của kì thi gk1-l8 như note.
// Rồi kiểm tra mức độ và ma trận: mọi câu có lv; ma trận 40% Biết, 32% Hiểu, 28% Vận dụng (10 – 8 – 7), chữ chủ đề đúng chữ chủ đề của kho
// cuối kì I cùng môn, theo thứ tự bài; hai đề cố định chia đúng ma trận; câu riêng chỉ ở ô có rút; ô nào cũng có từ gấp đôi số câu ô đó
// rút; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn; số câu Lịch sử, Địa lí của mỗi đề (và mỗi lần rút) ghi
// đúng ở note, hai phần gần cân; note nhắc trường chỉ kiểm tra Lịch sử đến Bài 4, trường kiểm tra cả Lịch sử Bài 7, Địa lí Bài 4; số câu
// mỗi bài GDCD ghi đúng ở note, note nhắc Bài 4; mỗi kho ít nhất 4 câu đúng/sai 4 ý (kiểu Đ/S không lặp quá một phần ba), không có câu tự
// luận; câu nối có một ô thừa, cặp nối không có chữ chung; đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá
// một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; GDCD từ một nửa kho là câu tình huống; chữ như sách
// in năm 2026 (không “huyện”, “63 tỉnh”, tên tỉnh đã nhập năm 2025 trừ tên phủ thời chúa Nguyễn ghi kèm vùng đất ngày nay; dấu thanh kiểu
// sách; số ngăn hàng nghìn bằng khoảng trắng); không gần trùng câu của các kho cùng môn, cả kho lớp 7, lớp 9 (cặp hai âm tiết chung); rút
// thử nhiều lần ra đúng ma trận, gặp đủ câu; đã làm hết một đề cố định thì không rút lại câu của đề đó.
// Cuối cùng: đề bài không trùng câu nào khác trong file; với kho cuối kì I cùng chủ đề: đề bài không chung chuỗi 6 từ, đáp án không trùng;
// không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn (đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho đó, đáp án không
// trùng); dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho cuối kì I (hai chiều) và với lời dặn (số ở vị
// trí kết quả, cặp nối, năm của câu về thứ tự thời gian, năm của mốc được hỏi, đáp án bằng chữ; DO_LO=1 in ra, danh sách đã xem ở DA_XEM),
// bộ dò tự thử với câu cố ý lộ; có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi
// 6 từ) và với câu của mọi kho khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ). CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò
// lộ của tests/soat-nhap.js.
// Chạy: node tests/lsdl-gdcd8-gk1.js → in MATH OK.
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
const L = { pool: "lsdl8-gk1-ngau-nhien", ck1: "lsdl8-ck1-ngau-nhien", cu: ["lsdl8-ck1-", "lsdl8-gk2-", "lsdl8-ck2-"], ten: "lsdl" };
const G = { pool: "gdcd8-gk1-ngau-nhien", ck1: "gdcd8-ck1-ngau-nhien", cu: ["gdcd8-ck1-", "gdcd8-gk2-", "gdcd8-ck2-"], ten: "gdcd" };
[L, G].forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1]; s.file = p.file;
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === p.file), s.pool + ": from là hai đề cố định cùng file");
  const dau = s.pool.replace(/ngau-nhien$/, "");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(dau)).map((b) => b.id).sort(), s.from.concat(s.pool).sort(), dau + "…: hai đề cố định và đề ngẫu nhiên");
  assert.ok(bank(s.ck1) && bank(s.ck1).pool, "có kho cuối kì I " + s.ck1 + " để so");
});
// sáu mã gắn vào kì thi giữa học kì I của khối 8; phạm vi của kì thi như note: Lịch sử Bài 1–6, Địa lí Bài 1–3; GDCD Bài 1–3
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l8");
  assert.ok(gk1 && gk1.grades.includes(8), "có kì thi gk1-l8 của khối 8");
  [L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l8 gắn " + id)));
  assert.ok(/Lịch sử và Địa lí: Lịch sử Bài 1–6, Địa lí Bài 1–3\./.test(gk1.scope), "phạm vi Lịch sử và Địa lí của gk1-l8");
  assert.ok(/GDCD: Bài 1–3\./.test(gk1.scope), "phạm vi GDCD của gk1-l8: Bài 1–3"); }

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(/[−–]/g, "-").replace(",", "."); // “2 400 000” → 2400000, “2,5” → 2.5
const vn = (x) => { const [n, d] = String(Math.round(x * 1e6) / 1e6).split("."); return n.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); }; // 2400000 → “2 400 000”, 3.4 → “3,4”
const nam = (s) => [...s.matchAll(/năm (\d{1,4})(?!\d| \d)/gi)].map((m) => +m[1]); // các năm ghi sau chữ “năm”, theo thứ tự
const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const theKi = (y) => LA_MA[Math.floor((y - 1) / 100)]; // năm sau Công nguyên: 1–100 thế kỉ I, 101–200 thế kỉ II…
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)); // các tiếng của một ô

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

/* Trục thời gian (như tests/lsdl-gdcd8-ck1.js): một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang,
   năm ghi ngay trên vạch, nhãn ghi ngay dưới vạch (cùng x với vạch); khoảng cách giữa các vạch tỉ lệ với số năm. Trả về [{ nam, nhan }]
   theo thứ tự năm. */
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
  return moc.map(({ nam: n, nhan }) => ({ nam: n, nhan }));
};

/* Biểu đồ cột (như tests/lsdl-gdcd8-gk2.js): một trục ngang (chân các cột) và một trục đứng (nét ink); vạch chia ở bên trái trục đứng, số của
   vạch ghi ngay bên trái (vạch 0 trùng trục ngang, vạch đặt đúng tỉ lệ); mỗi cột là một hình chữ nhật đứng trên trục ngang, số ghi ở đỉnh
   cột (cùng x với giữa cột), năm ghi dưới chân cột; chiều cao cột tỉ lệ với số. Trả về { năm: số }. */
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
    const so_ = tx.filter((t) => close(+t.x, cx) && +t.y < top && top - +t.y < 10), ten_ = tx.filter((t) => close(+t.x, cx) && +t.y > y0);
    assert.ok(so_.length === 1 && /^\d+$/.test(so_[0].t) && ten_.length === 1 && /^\d{4}$/.test(ten_[0].t), "mỗi cột một số ở đỉnh, một năm ở chân");
    assert.ok(Math.abs(h - +so_[0].t * k) < 0.15, `cột năm ${ten_[0].t}: chiều cao khớp số ${so_[0].t}`);
    out[ten_[0].t] = +so_[0].t;
  });
  assert.ok(Object.keys(out).length >= 4, "biểu đồ cột: ít nhất 4 cột");
  return out;
};

/* Lát cắt địa hình (như tests/lsdl-gdcd8-gk2.js): đường mặt đất là một polyline (nét ink, không tô) đi từ trái (tây) sang phải (đông); mỗi
   địa điểm là một chấm tròn nằm trên đường đó, nhãn “A (1 800 m)” ngay cạnh chấm; độ cao tỉ lệ với vị trí đứng của chấm (cùng một tỉ lệ,
   cao hơn thì ở trên); chữ “Tây” ở bên trái, “Đông” ở bên phải. Trả về [{ ten, h, x }] theo thứ tự từ tây sang đông. */
const docLatCat = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "lát cắt địa hình");
  const pl = tags(svg, "polyline"); assert.ok(pl.length === 1 && pl[0].stroke === "ink" && pl[0].fill === "none", "lát cắt: một đường mặt đất");
  const P = pts(pl[0].points);
  assert.ok(P.every((p, i) => i === 0 || p[0] > P[i - 1][0]), "đường mặt đất đi từ trái sang phải");
  const kc = (x, y) => Math.min(...P.slice(1).map(([x1, y1], i) => { const [x0, y0] = P[i], dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - x0 - t * dx, y - y0 - t * dy); }));
  const tx = texts(svg), tay = tx.find((t) => t.t === "Tây"), dong = tx.find((t) => t.t === "Đông");
  assert.ok(tay && dong && +tay.x < +dong.x, "lát cắt: chữ Tây ở bên trái, chữ Đông ở bên phải");
  const diem = tags(svg, "circle").map((c) => {
    const x = num(c, "cx"), y = num(c, "cy");
    assert.ok(kc(x, y) < 0.6, "địa điểm nằm trên đường mặt đất");
    const t = tx.filter((v) => /^[A-Z] \(\d{1,3}(?: \d{3})* m\)$/.test(v.t) && Math.hypot(+v.x - x, +v.y - y) < 40);
    assert.equal(t.length, 1, "mỗi địa điểm một nhãn ở cạnh");
    return { ten: t[0].t[0], h: val(/\(([\d ]+) m\)/.exec(t[0].t)[1]), x, y };
  });
  assert.ok(diem.length >= 3, "lát cắt: ít nhất ba địa điểm");
  const cao = [...diem].sort((a, b) => b.h - a.h), k = (cao[cao.length - 1].y - cao[0].y) / (cao[0].h - cao[cao.length - 1].h);
  assert.ok(k > 0, "điểm cao hơn nằm ở trên");
  diem.forEach((d) => assert.ok(Math.abs(cao[0].y + (cao[0].h - d.h) * k - d.y) < 0.6, `địa điểm ${d.ten}: vị trí khớp độ cao ${d.h} m`));
  return diem.sort((a, b) => a.x - b.x).map(({ ten: t, h, x }) => ({ ten: t, h, x }));
};

/* ---------- bảng theo sách (OnUp-Book lop-8/lich-su-dia-li-8, page-N là trang in N − 2; lop-8/giao-duc-cong-dan-8) ---------- */
// mọi năm ghi trong kho Lịch sử và Địa lí (đề bài, lựa chọn, lời giải) phải có ở đây, kèm sự kiện và trang sách in năm 2026; năm của số
// liệu giả định (biểu đồ cột) ở NAM_KHAC. Năm trong các sơ đồ của sách (Hình 1.3, 1.4, 2.2, 5.3, 6.2) đã xem ảnh trang (chữ OCR thiếu).
// Bảng có cả 1689, 1776 (lời giao việc) dù kho chưa ghi.
const NAM_SACH = {
  1527: "Mạc Đăng Dung lập ra Triều Mạc (tr. 23)", 1533: "Nguyễn Kim lập Nam triều, chiến tranh Nam – Bắc triều bắt đầu (tr. 24; Hình 5.3, tr. 25)",
  1545: "Nguyễn Kim mất, Trịnh Kiểm nắm binh quyền (tr. 25)", 1558: "Nguyễn Hoàng vào trấn thủ Thuận Hoá (tr. 28; Hình 6.2, tr. 29)",
  1592: "Nam triều chiếm Thăng Long, chiến tranh Nam – Bắc triều kết thúc (Hình 5.3, tr. 25)", 1611: "lập phủ Phú Yên (Hình 6.2, tr. 29)",
  1627: "xung đột Trịnh – Nguyễn bùng nổ (tr. 26)", 1640: "Sác-lơ I triệu tập Quốc hội (tr. 9)", 1642: "cách mạng bùng nổ ở Anh (8 – 1642; Hình 1.3, tr. 9)",
  1649: "Sác-lơ I bị xử tử, nước Anh thành nền cộng hoà (30 – 1 – 1649; Hình 1.3, tr. 9)", 1653: "lập dinh Thái Khang (Hình 6.2, tr. 29)",
  1660: "chế độ quân chủ chuyên chế được phục hồi (Hình 1.3, tr. 9)", 1672: "cuộc chiến Trịnh – Nguyễn kết thúc (1627 – 1672, tr. 26)",
  1689: "chính biến 1688 – 1689, nước Anh theo chế độ quân chủ lập hiến (Hình 1.3, tr. 9); Mông-te-xki-ơ sinh năm 1689 (tr. 12)",
  1693: "lập trấn Thuận Thành, sau đổi là phủ Bình Thuận (Hình 6.2, tr. 29)", 1757: "chúa Nguyễn hoàn thiện bộ máy chính quyền ở Nam Bộ (Hình 6.2, tr. 29)",
  1771: "R. Ác-rai xây xưởng kéo sợi dùng sức nước (tr. 15)", 1773: "sự kiện chè ở Bô-xtơn (12 – 1773; Hình 1.4, tr. 10)",
  1774: "Lu-i XVI lên ngôi (tr. 12)", 1775: "chiến tranh giành độc lập ở Bắc Mỹ bùng nổ (4 – 1775; Hình 1.4, tr. 10)",
  1776: "Tuyên ngôn Độc lập, Hợp chúng quốc Mỹ ra đời (7 – 1776; Hình 1.4, tr. 10)", 1777: "thắng lợi ở Xa-ra-tô-ga (10 – 1777; Hình 1.4, tr. 10)",
  1781: "thắng lợi ở I-oóc-tao (10 – 1781; Hình 1.4, tr. 10)", 1783: "Hoà ước Pa-ri, Anh công nhận nền độc lập của các thuộc địa (9 – 1783; Hình 1.4, tr. 10)",
  1785: "E. Các-rai phát minh máy dệt, tốc độ tăng gần 40 lần (tr. 16)", 1789: "tấn công pháo đài – nhà tù Ba-xti (14 – 7 – 1789; Hình 2.2, tr. 13)",
  1792: "nền cộng hoà đầu tiên ở Pháp (10 – 8 – 1792; Hình 2.2, tr. 13)", 1793: "phái Gia-cô-banh lên nắm quyền (2 – 6 – 1793; Hình 2.2, tr. 13); máy tách hạt bông ở Mỹ (tr. 17)",
  1794: "đảo chính, cách mạng Pháp kết thúc (27 – 7 – 1794; Hình 2.2, tr. 13)", 1824: "Anh xâm lược Miến Điện lần đầu (1824 – 1826, tr. 22)",
  1825: "đường sắt Man-che-xtơ – Li-vơ-pun (tr. 16); Ban-đu-la hi sinh, khởi nghĩa Đi-pô-nê-gô-rô (1825 – 1830, tr. 22)",
  1826: "(1824 – 1826, tr. 22)", 1830: "Pháp bắt đầu cách mạng công nghiệp (tr. 16); khởi nghĩa Đi-pô-nê-gô-rô kết thúc (tr. 22)",
  1850: "Anh có khoảng 10 000 km đường sắt (tr. 16); máy thu hoạch bông ở Mỹ (tr. 17)",
  1945: "Tuyên ngôn Độc lập của nước Việt Nam Dân chủ Cộng hoà (2 – 9 – 1945, câu hỏi ở tr. 11)",
  2024: "diện tích phần đất liền theo Niên giám Thống kê năm 2024 (tr. 96)", 2025: "nước ta có 34 tỉnh, thành phố (tr. 97)"
};
const NAM_KHAC = [2010, 2015, 2020, 2025, 2035]; // năm của số liệu giả định (biểu đồ trữ lượng than của mỏ X) và năm tính ra từ đó
// trình tự thời gian: [chữ nhận ra trong ô, năm theo sách, cách ghi năm trong lời giải]. Cách mạng ở Anh (tr. 9, Hình 1.3); chiến tranh
// giành độc lập ở Bắc Mỹ (Hình 1.4, tr. 10); khai phá vùng đất phía Nam (Hình 6.2, tr. 29)
const SU_KIEN = [
  ["triệu tập Quốc hội", 1640, "1640"], ["tuyên chiến với Quốc hội", 1642, "1642"], ["bị xử tử", 1649, "1649"], ["được khôi phục", 1660, "1660"],
  ["Bô-xtơn", 1773, "1773"], ["chính thức bùng nổ", 1775, "1775"], ["Xa-ra-tô-ga", 1777, "1777"], ["I-oóc-tao", 1781, "1781"],
  ["trấn thủ Thuận Hoá", 1558, "1558"], ["Phú Yên", 1611, "1611"], ["Thái Khang", 1653, "1653"], ["Thuận Thành", 1693, "1693"]
];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
// thế kỉ ghi cạnh một sự kiện: [chữ nhận ra trong câu, năm theo sách]; máy tách hạt bông của Mỹ năm 1793 (tr. 17), Đức bắt đầu cách mạng
// công nghiệp từ những năm 40 của thế kỉ XIX (tr. 17)
const THE_KI = [["Sác-lơ I", 1640], ["cách mạng ở nước Anh", 1642], ["nước Anh sau cách mạng", 1642], ["Bắc Mỹ", 1775], ["ở Pháp như", 1789],
  ["tách hạt bông", 1793], ["Đức bắt đầu", 1840]];
// nhóm khoáng sản theo công dụng (Bài 3 tr. 111)
const NHOM_KS = {
  "Than": "Năng lượng", "Dầu mỏ": "Năng lượng", "Khí tự nhiên": "Năng lượng", "Sắt": "Kim loại đen", "Man-gan": "Kim loại đen", "Crôm": "Kim loại đen",
  "Đồng": "Kim loại màu", "Chì": "Kim loại màu", "Kẽm": "Kim loại màu", "Ni-ken": "Kim loại màu", "Bô-xít": "Kim loại màu", "Thiếc": "Kim loại màu",
  "Ti-tan": "Kim loại màu", "Vàng": "Kim loại màu", "Đá quý": "Phi kim loại", "A-pa-tít": "Phi kim loại", "Sét": "Phi kim loại", "Cao lanh": "Phi kim loại",
  "Đá vôi": "Phi kim loại"
};
// chủ trương của các nhà tư tưởng (Bài 2 tr. 12): Mông-te-xki-ơ hạn chế quyền của vua, đảm bảo quyền tự do của công dân; Vôn-te xây dựng
// chính quyền quân chủ sáng suốt, bảo vệ tự do tín ngưỡng; Rút-xô xoá bỏ nền quân chủ, thành lập chế độ cộng hoà
const TU_TUONG = { "Mông-te-xki-ơ": /hạn chế.*quyền.*vua/i, "Vôn-te": /quân chủ sáng suốt/i, "Rút-xô": /cộng hoà/i };
// 6 thành phố trực thuộc trung ương năm 2025 (Bài 1 tr. 97)
const THANH_PHO = ["Hà Nội", "Huế", "Hải Phòng", "Đà Nẵng", "Thành phố Hồ Chí Minh", "Cần Thơ"];
// số liệu theo sách: đường sắt ở Anh (tr. 16)
const DUONG_SAT = { dau: 1825, sau: 1850, km: 10000 };

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a, o hoặc r theo l). */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const so = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const hieuNam = (q, a, b) => { const y = [...new Set(nam(q.q))]; assert.deepEqual(y, [a, b], "các năm trong đề"); assert.ok(q.unit === "năm" && q.x.includes(`${b} − ${a} = ${b - a}`), "lời giải ghi phép trừ"); return b - a; };
// câu sắp xếp theo thứ tự thời gian: mỗi ô là một sự kiện của SU_KIEN, khác năm; lời giải ghi năm từng sự kiện
const theoNam = (q) => {
  const sk = q.o.map(suKien); sk.forEach(([, , ghi]) => assert.ok(q.x.includes(ghi), "lời giải ghi năm " + ghi));
  assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
  return [...q.o].sort((a, b) => suKien(a)[1] - suKien(b)[1]);
};
// mỗi ý (lựa chọn) khớp đúng một luật [biểu thức, hàm xét]
const xetLuat = (o, LUAT) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "ý nào cũng có luật: " + o); return l[0][1](l[0][0]); };
// câu trục thời gian: bốn mốc (1) – (4) theo thứ tự năm, lời giải ghi “(k) năm …” cho mọi mốc; các lựa chọn là sự kiện khác năm của SU_KIEN;
// đáp án là sự kiện có năm của mốc được hỏi
const namHoi = []; // [{ q, nam }]: năm của mốc được hỏi trên trục thời gian (câu khác trong kho không ghi năm này)
const trucHoi = (q) => {
  const moc = docTruc(q.svg), sk = q.o.map(suKien), hoi = /mốc (\(\d\))/.exec(q.q)[1];
  assert.deepEqual(moc.map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"], "bốn mốc (1) – (4) theo thứ tự năm");
  moc.forEach((m) => assert.ok(q.x.includes(`${m.nhan} năm ${m.nam}`), "lời giải ghi năm của mốc " + m.nhan));
  assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
  const y = moc.find((m) => m.nhan === hoi).nam; namHoi.push({ q, nam: y });
  const dung = q.o.filter((o) => suKien(o)[1] === y); assert.equal(dung.length, 1, "đúng một lựa chọn có năm của mốc " + hoi); return dung[0];
};
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Tuyến đường sắt đầu tiên của nước Anh được khánh thành năm", right: (q) => {
    const [a, b, km] = so(/khánh thành năm (\d{4})\. Năm (\d{4}), tổng chiều dài đường sắt ở Anh vào khoảng ([\d ]+) km/, q.q), v = km / (b - a);
    assert.ok(a === DUONG_SAT.dau && b === DUONG_SAT.sau && km === DUONG_SAT.km && q.unit === "km", "năm, chiều dài đường sắt như sách (tr. 16)");
    assert.ok(q.x.includes(`${b} − ${a} = ${b - a}`) && q.x.includes(`${vn(km)} : ${b - a} = ${vn(v)}`), "lời giải ghi phép tính"); return v; } },
  { id: L.de1, has: "Nơi nào dưới đây là một trong 6 thành phố ấy", right: (q) => {
    assert.ok(/34 tỉnh, thành phố/.test(q.q) && q.o.slice(1).every((o) => !THANH_PHO.includes(o)), "các lựa chọn sai không phải thành phố trực thuộc trung ương (tr. 97)");
    const dung = q.o.filter((o) => THANH_PHO.includes(o)); assert.equal(dung.length, 1, "đúng một lựa chọn là thành phố"); return dung[0]; } },
  { id: L.de1, has: "Quan sát lát cắt địa hình (giả định) theo hướng tây – đông", right: (q) => {
    const d = docLatCat(q.svg), h = Object.fromEntries(d.map((p) => [p.ten, p.h])), giam = d.every((p, i) => i === 0 || p.h < d[i - 1].h);
    assert.deepEqual(d.map((p) => p.ten), ["A", "B", "C"], "ba địa điểm A, B, C từ tây sang đông");
    d.forEach((p) => assert.ok(q.x.includes(`${p.ten} ở `) && q.x.includes(`${vn(p.h)} m`), "lời giải ghi độ cao đọc từ hình của " + p.ten));
    assert.ok(q.x.includes(`${vn(h.A)} − ${vn(h.B)} = ${vn(h.A - h.B)}`), "lời giải ghi phép trừ A − B");
    const LUAT = [
      [/^Địa hình hạ thấp dần từ tây sang đông: núi, đồi, đồng bằng$/, () => giam && h.A >= 1000 && h.B >= 100 && h.B <= 500 && h.C <= 50],
      [/^Địa hình cao dần từ tây sang đông, cao nhất ở sát biển$/, () => d.every((p, i) => i === 0 || p.h > d[i - 1].h)],
      [/^Địa điểm C ở đồng bằng ven biển nằm cao hơn địa điểm B ở vùng đồi$/, () => h.C > h.B],
      [/^Địa điểm A thấp hơn địa điểm B khoảng ([\d ]+) m$/, (m) => h.A < h.B && Math.abs(h.B - h.A - val(m[1])) < 1]
    ];
    const dung = q.o.filter((o) => xetLuat(o, LUAT)); assert.equal(dung.length, 1, "đúng một lựa chọn đúng theo hình"); return dung[0]; } },
  { id: L.de1, has: "Nối mỗi khoáng sản với nhóm khoáng sản", right: (q) => {
    const thua = q.r[q.l.length]; assert.ok(!q.l.some((l) => NHOM_KS[l] === thua), "ô thừa không phải nhóm của khoáng sản nào bên trái");
    return q.l.map((l) => { assert.ok(NHOM_KS[l] && q.x.toLowerCase().includes(NHOM_KS[l].toLowerCase()), "bảng nhóm khoáng sản có " + l + ", lời giải ghi nhóm"); return NHOM_KS[l]; }); } },
  { id: L.de1, has: "trữ lượng than còn lại của mỏ X", right: (q) => {
    const c = docCot(q.svg), y = Object.keys(c).map(Number).sort((a, b) => a - b), v = y.map((k) => c[k]);
    const buoc = v[0] - v[1]; assert.ok(buoc > 0 && v.every((t, i) => i === 0 || close(v[i - 1] - t, buoc)) && y.every((t, i) => i === 0 || t - y[i - 1] === y[1] - y[0]), "trữ lượng giảm đều qua các năm cách đều");
    const dau = y[0], cuoi = y[y.length - 1], giam = v[0] - v[v.length - 1], tb = giam / (cuoi - dau), con = (v[v.length - 1] * (cuoi - dau)) / giam;
    assert.ok(q.x.includes(`${vn(v[0])} − ${vn(v[v.length - 1])} = ${vn(giam)}`) && q.x.includes(`${vn(giam)} : ${cuoi - dau} = ${vn(tb)}`) && q.x.includes(`${vn(v[v.length - 1])} : ${vn(tb)} = ${vn(con)}`) && q.x.includes(`${cuoi} + ${vn(con)} = ${cuoi + con}`), "lời giải ghi phép tính bằng số đọc từ hình");
    assert.ok(new RegExp(`năm ${dau}\\b`).test(q.q) || q.q.includes(`${dau} – ${cuoi}`), "đề bài nói giai đoạn tính tốc độ"); return cuoi + con; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "bốn sự kiện của cuộc chiến tranh giành độc lập ở Bắc Mỹ", right: trucHoi },
  { id: L.de2, has: "Cuộc chiến giữa Nam triều và Bắc triều bắt đầu năm", right: (q) => hieuNam(q, 1533, 1592) },
  { id: L.de2, has: "người Việt mở mang vùng đất phía Nam", right: trucHoi },
  // Lịch sử và Địa lí: câu riêng của đề ngẫu nhiên
  { id: L.pool, has: "Đặt các mốc của cách mạng ở nước Anh thế kỉ XVII", right: theoNam },
  { id: L.pool, has: "Ghép mỗi nhà tư tưởng Pháp thời Triết học Ánh sáng", right: (q) => {
    const ai = (l) => { const k = Object.keys(TU_TUONG).filter((t) => l.includes(t)); assert.equal(k.length, 1, "nhận ra nhà tư tưởng: " + l); return k[0]; };
    const thua = q.r[q.l.length]; assert.ok(Object.values(TU_TUONG).every((re) => !re.test(thua)), "ô thừa không là chủ trương của ai trong bảng");
    return q.l.map((l) => { const re = TU_TUONG[ai(l)], dung = q.r.filter((r) => re.test(r)); assert.equal(dung.length, 1, "đúng một ô là chủ trương của " + l); return dung[0]; }); } },
  // GDCD: câu tục ngữ
  { id: G.de1, has: "Tục ngữ nào khuyên con người chịu khó, bền bỉ làm việc", right: () => "Kiến tha lâu cũng đầy tổ" }
];

const KHO = {}; // mã pool → câu trong kho (câu của hai đề cố định và câu riêng, mỗi câu ghi src)
[L, G].forEach((s) => {
  const p = bank(s.pool), de = s.from.map(bank), rieng = p.questions.filter((q) => q.src === s.pool);
  assert.ok(de.every((d) => d.minutes === p.minutes && d.n === p.n && d.questions.length === d.n), s.pool + ": hai đề cùng số phút, số câu như danh mục");
  assert.equal(p.questions.length, sum(de.map((d) => d.n)) + rieng.length, s.pool + ": kho là câu của hai đề cố định và câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src) || q.src === s.pool), s.pool + ": câu nào cũng thuộc một đề cố định hay là câu riêng");
  s.rieng = rieng.length;
  KHO[s.pool] = p.questions;
});
assert.ok(L.rieng >= 20 && G.rieng === 0, "Lịch sử và Địa lí có câu riêng bù cho các chủ đề; GDCD không có câu riêng");
const kho = Object.values(KHO).flat();
// tên ngắn của câu để in: “lsdl-de1#3”, “gdcd-de2#14”, “lsdl-rieng#5”
const ten = new Map();
[L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, s.ten + "-" + (id === s.pool ? "rieng" : id.slice(-3)) + "#" + (i + 1)))));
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
assert.ok(L.from.every((id) => KHO[L.pool].filter((q) => q.src === id && q.svg).length >= 2), "Lịch sử và Địa lí: đề nào cũng có từ hai câu có hình");
assert.ok(L.from.every((id) => KHO[L.pool].some((q) => q.src === id && q.type === "num")), "Lịch sử và Địa lí: đề nào cũng có câu trả lời bằng số");
// đủ các loại hình của lời giao việc: trục thời gian, lát cắt địa hình, biểu đồ tự soạn số liệu
assert.ok(["Trục thời gian", "Lát cắt địa hình", "Biểu đồ cột"].every((t) => KHO[L.pool].some((q) => q.svg && q.svg.includes("<title>" + t))), "Lịch sử và Địa lí: có trục thời gian, lát cắt địa hình, biểu đồ cột");
// câu nối: một ô thừa, cặp nối không có chữ chung (không đoán được bằng chữ giống nhau)
kho.filter((q) => q.type === "match").forEach((q) => {
  assert.equal(q.r.length, q.l.length + 1, "câu nối có một ô thừa: " + q.q.slice(0, 50));
  q.l.forEach((l, i) => { const b = tuDon(q.r[i]); assert.ok(![...tuDon(l)].some((w) => b.has(w)), `cặp nối “${l}” – “${q.r[i]}” có chữ chung`); });
});

// năm: mọi năm ghi trong kho Lịch sử và Địa lí có trong bảng năm theo sách (hay ở NAM_KHAC); “năm … thuộc thế kỉ …”, “năm … (thế kỉ …)” tính
// lại từ năm; câu nhắc một sự kiện ở THE_KI kèm “(đầu, giữa, cuối) thế kỉ …” (câu chỉ có một chỗ ghi thế kỉ) thì thế kỉ tính lại từ năm của
// sách, cả ở ý đúng/sai (đáp án khớp). Số đi kèm đơn vị (km, m, %, triệu, tấn, …), số có khoảng trắng ngăn hàng nghìn, số thập phân, kết quả
// của phép tính (“= 2035”) không tính là năm.
{
  const KHUC = { "đầu": [1, 30], "giữa": [31, 70], "cuối": [71, 100] }, dung = (y, khuc, r) => theKi(y) === r && (!khuc || ((y - 1) % 100) + 1 >= KHUC[khuc][0] && ((y - 1) % 100) + 1 <= KHUC[khuc][1]);
  const cau = (s) => String(s).split(/(?<=[.;?!])\s+/), suKienKi = (s) => THE_KI.filter(([k]) => s.includes(k));
  const DON_VI = /^\s*(?:km|m\b|mm|%|°|triệu|nghìn|tấn|tỉ|lần|người|loại|\(năm\)|\(km\)|năm\b)/u;
  let soKi = 0, soNam = 0;
  const ki = (s) => { const m = [...s.matchAll(/(?:(đầu|giữa|cuối) )?thế kỉ ([IVX]+)\b/g)], e = suKienKi(s); return m.length === 1 && e.length === 1 ? { ok: dung(e[0][1], m[0][1], m[0][2]), e: e[0] } : null; };
  KHO[L.pool].forEach((q) => {
    chu(q).forEach((t) => [...t.matchAll(/(?<![\d,]|\d |= )(\d{3,4})(?!\d|,\d| \d{3})/g)].forEach((m) => {
      const y = +m[1], sau = t.slice(m.index + m[0].length);
      if (y < 1000 || y > 2100 || DON_VI.test(sau)) return;
      assert.ok(NAM_SACH[y] || NAM_KHAC.includes(y), `năm ${y} không có trong bảng năm theo sách: “${t.slice(0, 60)}”`); soNam++;
    }));
    chu(q).forEach((t) => [...t.matchAll(/[Nn]ăm (\d{3,4})(?: thuộc | \()(?:(đầu|giữa|cuối) )?thế kỉ ([IVX]+)\b/g)].forEach((m) => { assert.ok(dung(+m[1], m[2], m[3]), `“${m[0]}”: năm ${m[1]} thuộc thế kỉ ${theKi(+m[1])}`); soKi++; }));
    [q.x].concat(q.type === "mc" ? [q.q, q.o[0]] : [q.q]).forEach((t) => cau(t).forEach((s) => { const k = ki(s); if (k) { assert.ok(k.ok, `“${s}”: ${k.e[0]} năm ${k.e[1]}, thế kỉ ${theKi(k.e[1])}`); soKi++; } }));
    if (q.type === "tf4") q.o.forEach((o, i) => { const k = ki(o); if (k) { assert.equal(q.a[i], k.ok, `“${o}”: ${k.e[0]} năm ${k.e[1]}, thế kỉ ${theKi(k.e[1])}`); soKi++; } });
  });
  assert.ok(soKi >= 4 && soNam >= 40, "Lịch sử và Địa lí: có câu, lời giải ghi năm, thế kỉ để tính lại (" + soKi + " thế kỉ, " + soNam + " năm)"); n += soKi;
}
// tên phủ, dinh thời chúa Nguyễn (Hình 6.2, tr. 29) là tên tỉnh đã nhập năm 2025: câu nào nhắc thì lời giải ghi vùng đất đó nay thuộc đâu
const PHU_CU = { "Phú Yên": "nay thuộc Đắk Lắk", "Bình Thuận": "ngày nay thuộc Khánh Hoà và Lâm Đồng" };
KHO[L.pool].forEach((q) => Object.entries(PHU_CU).forEach(([p, nay]) => { if (chu(q).some((t) => new RegExp(`[Pp]hủ ${p}`).test(t))) assert.ok(q.x.includes(nay), `${ten.get(q)}: lời giải ghi phủ ${p} ${nay}`); }));

/* ---------- mức độ và ma trận ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
// chữ của nhãn chủ đề (bỏ phần trong ngoặc), tách theo “ và ”, “, ”, “. ”
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, |\. /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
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
  // chữ chủ đề đúng chữ chủ đề của kho cuối kì I cùng môn, theo thứ tự của kho đó
  const T1 = Object.keys(bank(s.ck1).pool.matrix), T = Object.keys(M);
  assert.ok(T.every((t) => T1.includes(t)), s.pool + ": chủ đề phải đúng chữ chủ đề của kho cuối kì I: " + T.filter((t) => !T1.includes(t)).join("; "));
  assert.deepEqual(T, T1.filter((t) => T.includes(t)), s.pool + ": chủ đề theo thứ tự bài như kho cuối kì I");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], T, `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
  });
  // câu riêng chỉ ở ô có rút; ô nào cũng có từ gấp đôi số câu ô đó rút
  K.filter((q) => q.src === s.pool).forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${ten.get(q)}: câu riêng ở ô không rút (${q.topic}, mức ${q.lv})`));
  Object.entries(M).forEach(([t, v]) => v.forEach((c, k) => assert.ok(dem(K, t, k + 1) >= 2 * c, `${s.pool}: ô (${t}, mức ${k + 1}) chưa có gấp đôi số câu rút`)));
  // chủ đề đủ câu để ôn riêng: từ 10 câu chấm tự động trong các đề có sẵn của khối, môn (câu trùng tính một lần); mã đề “Ôn chủ đề” không quá 80 kí tự
  Object.keys(M).forEach((t) => {
    const ca = new Set(BANKS.filter((b2) => b2.grade === p.grade && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))));
    assert.ok(ca.size >= 10, `${s.pool}: chủ đề “${t}” mới có ${ca.size} câu chấm tự động`);
    assert.ok((`chu-de:8:${s.file.replace(/^8-|\.js$/g, "")}:` + t).length <= 80, "chữ chủ đề dài quá cho mã đề Ôn chủ đề: " + t);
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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 7 và lớp 9 (Rút ra N25, như tests/lsdl-gdcd7-gk1.js): đề bài cùng các lựa
  // chọn, ô nối, ô sắp xếp có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ
  // đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool)), lop = { "8-lsdl.js": ["7-lsdl.js", "9-lsdl.js"], "8-gdcd.js": ["7-gdcd.js", "9-gdcd.js"] }[s.file];
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(lop.every((f) => cu.some((e) => e.f === f)) && s.cu.every((d) => cu.some((e) => e.at.startsWith(d))), s.pool + ": có kho lớp 7, lớp 9 và các kho lớp 8 khác cùng môn để so");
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
// Lịch sử và Địa lí: số câu Lịch sử, Địa lí của mỗi đề ghi đúng ở note (chủ đề Lịch sử đứng trước chủ đề Địa lí đầu tiên), hai phần gần cân,
// mỗi lần rút của đề ngẫu nhiên cũng vậy; note nhắc trường chỉ kiểm tra Lịch sử đến Bài 4 (bỏ qua các câu về Việt Nam), trường kiểm tra cả
// Lịch sử Bài 7, Địa lí Bài 4; GDCD: số câu mỗi bài ghi đúng ở note, note nhắc Bài 4
{
  const M = bank(L.pool).pool.matrix, T = Object.keys(M), dau = T.indexOf("Vị trí địa lí và phạm vi lãnh thổ Việt Nam"); assert.ok(dau > 0);
  L.from.forEach((id) => {
    const d = bank(id), ls = d.questions.filter((q) => T.indexOf(q.topic) < dau).length;
    assert.ok(d.note.includes(`${ls} câu Lịch sử, ${d.n - ls} câu Địa lí`), id + ": note ghi số câu Lịch sử, Địa lí");
    assert.ok(Math.abs(2 * ls - d.n) <= 1, id + ": phần Lịch sử, phần Địa lí gần cân");
    assert.ok(/Lịch sử đến Bài 4/.test(d.note) && /Lịch sử Bài 7/.test(d.note) && /Địa lí Bài 4/.test(d.note), id + ": note nhắc phạm vi hẹp hơn (Lịch sử đến Bài 4), rộng hơn (Lịch sử Bài 7, Địa lí Bài 4)");
  });
  const lsP = sum(T.slice(0, dau).map((t) => sum(M[t])));
  assert.ok(bank(L.pool).note.includes(`mỗi lần rút ${lsP} câu Lịch sử, ${bank(L.pool).n - lsP} câu Địa lí`) && /Lịch sử đến Bài 4/.test(bank(L.pool).note), L.pool + ": note ghi số câu mỗi lần rút, nhắc trường chỉ kiểm tra Lịch sử đến Bài 4");
  assert.ok(Math.abs(2 * lsP - bank(L.pool).n) <= 1, L.pool + ": mỗi lần rút, phần Lịch sử, phần Địa lí gần cân");
  const MG = bank(G.pool).pool.matrix;
  G.from.forEach((id) => { const d = bank(id); Object.keys(MG).forEach((t, i) => { const c = d.questions.filter((q) => q.topic === t).length; assert.ok(new RegExp(`Bài ${i + 1}(?: \\([^)]*\\))? ${c} câu`).test(d.note), id + ": note ghi số câu Bài " + (i + 1)); }); assert.ok(/Bài 4 \(Bảo vệ lẽ phải\)/.test(d.note), id + ": note nhắc Bài 4"); });
}
// GDCD: câu tình huống là chính (Rút ra N9-ck1-lsdl-gdcd): đề bài (câu đúng/sai 4 ý: cả các ý) kể việc làm, lời nói của một người cụ thể
// (tên riêng, “Anh”, “Chú”, “Ông”…) hay của một nơi, một nhóm cụ thể (“Lớp”, “Xóm”, “Gia đình”, “Nhà”); từ một nửa kho
{
  const AI = "Anh|Chị|Chú|Cô|Bố|Mẹ|Ông|Bà|Bác|Nhóm|Xã|Xóm|Lớp|Gia đình|Nhà|Một số người|Một người|Một bạn|Em";
  const TEN = "Diệp|Ngọc|Bình|Vy|Bảo|Minh|Thư|Hà|My|Hạnh|Tùng|Huy|Nhật|Tâm|Yến|Khôi|Khang|Đạt|Kiệt|Nhung|Long|Khoa|Trâm|Phương";
  const RE = new RegExp(`(?<!\\p{L})(?:${AI}|${TEN})(?!\\p{L})`, "u");
  const tinhHuong = (q) => RE.test(q.q + (q.type === "tf4" ? " " + q.o.join(" ") : ""));
  assert.ok(tinhHuong({ q: "Chú Bình giúp hàng xóm." }) && tinhHuong({ q: "Mỗi ý sau đúng hay sai?", type: "tf4", o: ["Minh tự học."] }) && !tinhHuong({ q: "Truyền thống dân tộc được hiểu là gì?" }) && !tinhHuong({ q: "Lao động sáng tạo hướng tới mục đích nào?" }), "tự thử câu tình huống");
  const K = KHO[G.pool], th = K.filter(tinhHuong).length;
  assert.ok(th * 2 >= K.length, `GDCD: câu tình huống mới có ${th}/${K.length}`);
  console.log(`GDCD: ${th}/${K.length} câu tình huống.`);
}
// chữ như sách in năm 2026: không “huyện”, “63 tỉnh”, tên tỉnh đã nhập năm 2025 (trừ tên phủ thời chúa Nguyễn, đã xét ở PHU_CU); dấu thanh
// kiểu sách (hoá, thuỷ, khoẻ); số ngăn hàng nghìn bằng khoảng trắng, dấu phẩy thập phân
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
kho.forEach((q) => chu(q).concat(q.type === "fill" ? q.ans : []).forEach((s) => {
  const at = q.src + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  const s2 = s.replace(/Thái Bình Dương/g, "").replace(new RegExp(`[Pp]hủ (?:${Object.keys(PHU_CU).join("|")})`, "g"), "");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s2), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|thụy|tỏa|hủy|tùy|khỏe|lũy)(?![\p{L}])/iu.test(s), at + ": dấu thanh kiểu sách (hoá, thuỷ, khoẻ)");
  assert.ok(!/(?<![,\d])\d{5,}/.test(s) && !/\d\.\d/.test(s), at + ": số viết sai cách");
}));

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
[L, G].forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

/* ---------- với kho cuối kì I cùng môn, câu cùng chủ đề (đề “Ôn chủ đề” rút chung): đề bài khác, không chung chuỗi 6 từ; đáp án khác ---------- */
const CK1 = {}; // mã pool → câu của kho cuối kì I cùng môn ở các chủ đề của kho này
[L, G].forEach((s) => { const T = Object.keys(bank(s.pool).pool.matrix); CK1[s.pool] = bank(s.ck1).questions.filter((p) => T.includes(p.topic)); });
{
  const tuThuong = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/]/g, " ").split(/\s+/).filter(Boolean);
  const chuoiTu = (s, k) => { const w = tuThuong(s), r = []; for (let i = 0; i + k <= w.length; i++) r.push(w.slice(i, i + k).join(" ")); return r; };
  [L, G].forEach((s) => KHO[s.pool].forEach((q) => CK1[s.pool].filter((p) => p.topic === q.topic).forEach((p) => {
    const at = ten.get(q) + " ~ " + p.src + " (" + p.q.slice(0, 40) + "): ";
    assert.notEqual(goc(q.q), goc(p.q), at + "đề bài trùng câu của kho cuối kì I");
    const c6 = chuoiTu(q.q, 6).filter((c) => (" " + tuThuong(p.q).join(" ") + " ").includes(" " + c + " "));
    assert.deepEqual(c6, [], at + "đề bài có chuỗi 6 từ trùng câu của kho cuối kì I: " + c6.join(" | "));
    if (q.type === "mc" && p.type === "mc") assert.notEqual(goc(q.o[0]), goc(p.o[0]), at + "đáp án trùng câu của kho cuối kì I");
    if (q.type === "num" && p.type === "num") assert.ok(!(close(q.ans, p.ans) && q.unit === p.unit), at + "đáp án số trùng câu của kho cuối kì I");
  })));
}

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/lsdl-gdcd7-gk1.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung các chủ đề, đề
   “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung, hai chiều) và với lời
   dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối:
   câu kia có cả hai vế; câu về thứ tự thời gian: câu kia không ghi năm nào của các sự kiện đó; câu trục thời gian: câu khác không ghi năm
   của mốc được hỏi. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để
   người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ chung của hai môn mà tests/soat-nhap.js không coi là lộ đáp án (cụm
   của tên bài, cách nói chung có ở nhiều câu). ---------- */
const CUM_CHUNG = ["chủ yếu là", "phong tục của", "của dân tộc", "dân tộc việt", "tộc việt nam", "vì đó là", "tôn trọng sự", "thế kỉ xviii", "thế kỉ xvi",
  "phần đất liền", "chủ nghĩa tư", "nghĩa tư bản", "cách mạng tư", "mạng tư sản", "cách mạng công", "mạng công nghiệp", "thực dân phương", "dân phương tây",
  "đông nam á", "cần cù sáng", "cù sáng tạo", "lao động cần", "động cần cù"];
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
// năm của câu về thứ tự thời gian: cách ghi trong lời giải của mọi sự kiện có trong câu sắp xếp
const ngayCua = (q) => (q.type === "order" && q.o.every((o) => SU_KIEN.some(([k]) => o.toLowerCase().includes(k.toLowerCase()))) ? [...new Set(q.o.map((d) => suKien(d)[2]))] : []);
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    if (q.note) return;
    const so_ = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const ngay = ngayCua(q);
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const C = p.note ? [p.q] : chu(p), T = C.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so_.filter((x) => C.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => T.some((t) => coCum(t, l.toLowerCase()) && coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      ngay.filter((g) => C.some((t) => coCum(t, g))).forEach((g) => lo.push(at + "năm " + g));
      cum.filter((s) => T.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const loAll = [], chuAll = [];
[L, G].forEach((s) => {
  const ck = CK1[s.pool], laKho = new Set(KHO[s.pool]);
  ck.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/8-ck1-/, "-ck1-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
  const notes = [...new Set(s.from.concat(s.pool).map((id) => bank(id).note).filter(Boolean))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.ten + "-note" + (i + 1) }));
  const cungLuc = (p, q) => p.note || (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
  const r = doLo(KHO[s.pool].concat(ck, notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
// câu trục thời gian: năm của mốc được hỏi không có ở câu khác của kho, câu cùng chủ đề của kho cuối kì I
{
  assert.equal(namHoi.length, 2, "đã đọc hai trục thời gian");
  namHoi.forEach(({ q: truc, nam: y }) => KHO[L.pool].concat(CK1[L.pool].filter((p) => p.topic === truc.topic)).filter((q) => q !== truc && chu(q).some((t) => coCum(t, String(y)))).forEach((q) => loAll.push(`${ten.get(q)} → ${ten.get(truc)}: năm ${y}`)));
}
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-gk1-lsdl-gdcd): dòng của bước dò lộ trên (DO_LO=1) đã xem tay, không lộ thật
const DA_XEM = [];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 400”, cặp nối, năm của câu về thứ tự, lựa chọn đúng
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("Ti-tan là khoáng sản phân bố rải rác"), khac2 = tim("Thành quả lao động được trân trọng khi");
  assert.ok(khac && khac2, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("Tuyến đường sắt đầu tiên của nước Anh"), gia(khac, "Ví dụ: 10 000 : 25 = 400 (km).")]), ["400"]);
  assert.deepEqual(thu([tim("Nối mỗi khoáng sản với nhóm khoáng sản"), gia(khac, "Man-gan thuộc nhóm kim loại đen.")]), ["Man-gan → Kim loại đen"]);
  assert.deepEqual(thu([tim("Đặt các mốc của cách mạng ở nước Anh thế kỉ XVII"), gia(khac, "Sự kiện ấy xảy ra năm 1649.")]), ["năm 1649"]);
  assert.deepEqual(thu([tim("Trong cuộc xâm lược đầu tiên của thực dân Anh vào Miến Điện"), gia(khac, "Vị tướng ấy là Ban-đu-la.")]), ["Ban-đu-la"]);
  assert.deepEqual(thu([tim("Tục ngữ nào khuyên con người chịu khó"), gia(khac2, "Kiến tha lâu cũng đầy tổ.")]), ["Kiến tha lâu cũng đầy tổ"]);
}

/* ---------- không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn (lời giao việc): đề bài không chung chuỗi 6 từ với đề bài câu nào của
   các kho đó; đáp án (lựa chọn đúng, đáp án câu điền) không trùng đáp án câu nào của các kho đó. Chuỗi tính trên chữ đã chuẩn hoá (khongDau). ---------- */
const soKhoCu = () => [L, G].forEach((s) => {
  const cu = BANKS.filter((b) => s.cu.some((d) => b.id.startsWith(d))).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  assert.ok(cu.length >= 150, "có kho cuối kì I, giữa kì II, cuối năm để so: " + s.cu.join(", "));
  const daCu = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []).map(khongDau).filter(Boolean); // đáp án là câu trích (TRICH) thì bỏ
  const deCu = cu.map((q) => " " + khongDau(q.q) + " "), dapCu = new Set(cu.flatMap(daCu));
  const trung = KHO[s.pool].flatMap((q) => chuoi(q.q, 6).filter((c) => deCu.some((t) => t.includes(" " + c + " "))).map((c) => `${ten.get(q)}: ${c}`));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cũ " + s.cu.join(", ") + ":\n" + [...new Set(trung)].join("\n"));
  KHO[s.pool].forEach((q) => daCu(q).forEach((d) => assert.ok(!dapCu.has(d), "đáp án trùng đáp án của kho cũ: " + d)));
});

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ (người, nước, địa danh, triều đại, tổ chức, văn bản) như sách: mỗi tên tính là một từ (danh sách của
// tests/lsdl-gdcd8-ck1.js và tên của hai kho này)
const GOP = ["s m a r t", "sac lo", "crom oen", "bo xton", "xa ra to ga", "looc tao", "oa sinh ton", "lu i", "gien ni", "ac rai", "giem oat", "e cac rai",
  "xti phen xon", "ma lac ca", "phi lip pin", "in do ne xi a", "ma lai xi a", "bo dao nha", "tay ban nha", "ha lan", "mac dang dung", "nguyen kim",
  "trinh kiem", "nguyen hoang", "song gianh", "luy thay", "nguyen huu canh", "gia dinh", "tran bien", "phien tran", "hoang sa", "truong sa",
  "bac hai", "hoang cong chat", "nguyen danh phuong", "nguyen huu cau", "muong thanh", "tam dao", "do son", "tay son", "nguyen nhac", "nguyen hue",
  "nguyen lu", "rach gam", "xoai mut", "phu xuan", "thang long", "ton si nghi", "tam diep", "bien son", "quang trung", "ngoc hoi", "dong da",
  "tho ha", "bat trang", "la khe", "nho lam", "chau khe", "doc so", "ke cho", "pho hien", "hoi an", "dang trong", "dang ngoai", "nam trieu",
  "bac trieu", "le trung hung", "dai viet", "cong giao", "thien chua giao", "quoc ngu", "cac mac", "ang ghen", "pa ri", "cong xa pa ri", "si ca go",
  "roc phe lo", "mooc gan", "quoc te thu nhat", "quoc te thu hai", "trung quoc", "an do", "dong nam a", "bac my", "chau au", "cam pu chia",
  "viet nam", "ha noi", "bien dong", "hoang lien son", "phan xi pang", "truong son bac", "truong son nam", "song gam", "ngan son", "bac son",
  "dong trieu", "dong bang song hong", "dong bang song cuu long", "bach ma", "song hong", "song da", "thu bon", "me cong", "ton le sap", "son la",
  "sa pa", "ba na", "sam son", "cua lo", "lang co", "xich dao", "chi tuyen bac", "thai binh duong", "quang ninh", "lao cai", "tay nguyen",
  "an giang", "nghe an", "bac ninh", "ninh binh", "thanh hoa", "dong thap", "dien bien", "phu tho", "hai phong", "quang tri", "gia lai",
  "dong ho", "quan ho", "hien phap", "thao vy", "quang vinh", "khanh linh", "gia bao", "kieu anh", "minh khoi", "tuong vi", "kim ngan", "ngoc han",
  "hoang long", "bao ngoc", "kim thoa", "mai anh", "thanh truc", "nhat huy", "bao han", "tuan kiet", "my tien", "hoai an", "minh duc", "thao my",
  "van hieu", "trong nhan", "van anh", "tan phat", "ngoc anh", "bao tram", "quoc viet", "duy khanh", "chau anh",
  // tên của hai kho này
  "xcot len", "i ooc tao", "hen ri", "na po le ong", "ba xti", "gia co banh", "mong te xki o", "von te", "rut xo", "man che xto", "li vo pun",
  "ban du la", "la pu la pu", "kho rut xo", "di po ne go ro", "to ru no gie gio", "su ra pa tit", "mien dien", "mi an ma", "ma lai", "nguyen binh khiem",
  "mac dinh chi", "dao duy tu", "trinh tung", "nong nai dai pho", "ben nghe", "ha tien", "thuan hoa", "phu yen", "thai khang", "thuan thanh",
  "binh thuan", "quang ngai", "thang hoa", "dien khanh", "dak lak", "khanh hoa", "lam dong", "hoanh son", "deo ngang", "nha trang", "ha long",
  "da lat", "ho chi minh", "ha tinh", "thai nguyen", "can tho", "da nang", "ngoc diep", "binh an", "ba trieu", "tran quoc toan", "tuong vy",
  "hung vuong", "bich ngoc", "ka te", "bao tran", "minh thu", "ha my", "bai dau", "duc tung", "gia huy", "minh nhat", "thanh tam", "hai yen",
  "quang huy", "khoi nguyen", "minh khang", "hoang yen", "thuy duong", "nen xon", "man de la", "a pac thai", "nam phi", "thanh dat", "gia kiet",
  "hong nhung", "tuan anh", "duc trung", "dang khoa", "bich tram", "mai phuong", "bao long"
].sort((a, b) => b.length - a.length);
// câu tục ngữ, khẩu hiệu, tên văn bản trích nguyên văn không tính là chép sách
const TRICH = ["Kiến tha lâu cũng đầy tổ", "Ăn cây nào rào cây ấy", "Đói cho sạch, rách cho thơm", "Uống nước nhớ nguồn", "Công ước quốc tế về đa dạng văn hoá năm 2001",
  "Công ước quốc tế về xoá bỏ mọi hình thức phân biệt chủng tộc", "Tuyên ngôn Nhân quyền và Dân quyền", "Tự do, Bình đẳng, Bác ái",
  "công xưởng của thế giới", "Vua Lê – chúa Trịnh"];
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
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + [L, G].map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu, " + s.rieng + " câu riêng").join(" và ") + ".");
console.log("MATH OK");
