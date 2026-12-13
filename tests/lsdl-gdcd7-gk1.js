// Tính lại đáp án và kiểm tra ma trận hai ngân hàng lớp 7 giữa kì I của Phiên N7-gk1-lsdl-gdcd: Lịch sử và Địa lí (data/banks/7-lsdl.js;
// Lịch sử Bài 1–5, Địa lí Bài 1–5) và GDCD (7-gdcd.js; Bài 1–3), theo mẫu tests/lsdl-gdcd7-ck2.js, tests/lsdl-gdcd7-ck1.js,
// tests/lsdl-gdcd9-gk1.js và tests/khtn7-gk1.js (kho có câu riêng). Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia
// theo ma trận) + câu riêng của đề ngẫu nhiên (Lịch sử và Địa lí; GDCD không có câu riêng); số câu, số đề lấy từ danh mục. Kho giữa kì I
// dùng đúng chữ chủ đề của kho cuối kì I cùng môn (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho).
// Câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong hai kho, đúng đề
// ghi ở id); đáp án tính bằng code (trả lời bằng số ans, trắc nghiệm o[0], đúng/sai 4 ý a, nối cột r theo l): số năm (lời giải ghi phép
// trừ; năm theo sách), chênh lệch nhiệt độ ở Véc-khôi-an, độ dài hai con sông, tỉ lệ nam, nữ của châu Âu năm 2020 (số liệu so với bảng theo
// sách CUC_TRI, SONG, GIOI_TINH), tác giả các tiểu thuyết chương hồi (TAC_GIA). Mọi năm ghi trong kho Lịch sử và Địa lí phải có trong bảng
// năm theo sách NAM_SACH (kèm trang) hoặc NAM_KHAC (năm hiện tại, năm của số liệu tự soạn); năm trước Công nguyên ở NAM_TCN; thế kỉ ghi
// cạnh một sự kiện ở THE_KI (đầu, giữa, cuối thế kỉ) tính lại từ năm. Đọc lại hình bằng code: trục thời gian các triều đại phong kiến Trung
// Quốc (vạch đặt theo tỉ lệ năm; mốc được hỏi khớp năm của sự kiện theo SU_KIEN, câu khác của kho không ghi năm đó), sơ đồ vị trí tiếp giáp
// của châu Âu (hướng của từng ô so với ô giữa, mũi tên chỉ hướng bắc, nơi tiếp giáp theo TIEP_GIAP), hai biểu đồ cột (vạch chia đặt đúng tỉ
// lệ, chiều cao cột khớp số ghi trên đỉnh cột; GDP năm 2020 khớp bảng của sách GDP_2020; mỗi ý đúng/sai, mỗi lựa chọn xét lại bằng số đọc từ
// hình); chữ trong hình từ cỡ 13, trong khung, không đè nhau. Câu trả lời bằng số, câu có hình, câu nối nào trong hai kho cũng phải có
// kiểm tra; phạm vi Lịch sử và Địa lí, GDCD của kì thi gk1-l7 như note.
// Rồi kiểm tra mức độ và ma trận: mọi câu có lv; ma trận 40% Biết, 32% Hiểu, 28% Vận dụng (10 – 8 – 7), chữ chủ đề đúng chữ chủ đề của kho
// cuối kì I cùng môn, theo thứ tự bài; hai đề cố định chia đúng ma trận; câu riêng chỉ ở ô có rút; ô nào cũng có từ gấp đôi số câu ô đó
// rút; chủ đề nào cũng có từ 10 câu chấm tự động trong các đề có sẵn của khối, môn; số câu Lịch sử, Địa lí của mỗi đề ghi đúng ở note, số
// câu mỗi bài GDCD ghi đúng ở note; mỗi kho ít nhất 4 câu đúng/sai 4 ý (kiểu Đ/S không lặp quá một phần ba), không có câu tự luận; câu nối
// có một ô thừa, cặp nối không có chữ chung; đáp án đúng không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số
// câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; GDCD từ một nửa kho là câu tình huống; chữ như sách in năm 2026
// (không “huyện”, “63 tỉnh”, tên tỉnh đã nhập năm 2025; dấu thanh kiểu sách; số ngăn hàng nghìn bằng khoảng trắng); không gần trùng câu của
// các kho cùng môn, cả kho lớp 6, lớp 8 (cặp hai âm tiết chung); rút thử nhiều lần ra đúng ma trận, gặp đủ câu; đã làm hết một đề cố định
// thì không rút lại câu của đề đó.
// Cuối cùng: đề bài không trùng câu nào khác trong file; với kho cuối kì I cùng chủ đề: đề bài không chung chuỗi 6 từ, đáp án không trùng;
// không lặp kho cuối kì I, giữa kì II, cuối năm cùng môn (đề bài không chung chuỗi 6 từ với đề bài câu nào của các kho đó, đáp án không
// trùng); dò lộ đáp án giữa mọi cặp câu của kho, giữa câu của kho với câu cùng chủ đề của kho cuối kì I (hai chiều) và với lời dặn (số ở vị
// trí kết quả, cặp nối, năm của mốc được hỏi, đáp án bằng chữ; DO_LO=1 in ra, danh sách đã xem ở DA_XEM), bộ dò tự thử với câu cố ý lộ; có
// OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho
// khác (không chuỗi 8 từ nào trùng; DO_KHO=1 in chuỗi 5 từ). CUM_CHUNG: chuỗi 3 từ chung của hai môn cho bộ dò lộ của tests/soat-nhap.js.
// Chạy: node tests/lsdl-gdcd7-gk1.js → in MATH OK.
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
const L = { pool: "lsdl7-gk1-ngau-nhien", ck1: "lsdl7-ck1-ngau-nhien", cu: ["lsdl7-ck1-", "lsdl7-gk2-", "lsdl7-ck2-"], ten: "lsdl" };
const G = { pool: "gdcd7-gk1-ngau-nhien", ck1: "gdcd7-ck1-ngau-nhien", cu: ["gdcd7-ck1-", "gdcd7-gk2-", "gdcd7-ck2-"], ten: "gdcd" };
[L, G].forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1]; s.file = p.file;
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === p.file), s.pool + ": from là hai đề cố định cùng file");
  const dau = s.pool.replace(/ngau-nhien$/, "");
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(dau)).map((b) => b.id).sort(), s.from.concat(s.pool).sort(), dau + "…: hai đề cố định và đề ngẫu nhiên");
  assert.ok(bank(s.ck1) && bank(s.ck1).pool, "có kho cuối kì I " + s.ck1 + " để so");
});
// sáu mã gắn vào kì thi giữa học kì I của khối 7; phạm vi của kì thi như note: Lịch sử và Địa lí Bài 1–5 mỗi phân môn, GDCD Bài 1–3
{ vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
  const gk1 = ctx.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk1-l7");
  assert.ok(gk1 && gk1.grades.includes(7), "có kì thi gk1-l7 của khối 7");
  [L, G].forEach((s) => s.from.concat(s.pool).forEach((id) => assert.ok(gk1.banks.includes(id), "gk1-l7 gắn " + id)));
  assert.ok(/Lịch sử và Địa lí: Lịch sử Bài 1–5, Địa lí Bài 1–5\./.test(gk1.scope), "phạm vi Lịch sử và Địa lí của gk1-l7");
  assert.ok(/GDCD: Bài 1–3\./.test(gk1.scope), "phạm vi GDCD của gk1-l7: Bài 1–3"); }

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const val = (s) => +String(s).replace(/\s/g, "").replace(/[−–]/g, "-").replace(",", "."); // “2 400 000” → 2400000, “2,5” → 2.5
const vn = (x) => { const [n, d] = String(Math.round(x * 1e6) / 1e6).split("."); return n.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); }; // 2400000 → “2 400 000”, 3.4 → “3,4”
const nam = (s) => [...s.matchAll(/năm (\d{1,4})(?!\d| \d)/gi)].map((m) => +m[1]); // các năm ghi trong đề, theo thứ tự
const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
const theKi = (y) => LA_MA[Math.floor((y - 1) / 100)]; // năm sau Công nguyên: 1–100 thế kỉ I, 101–200 thế kỉ II…
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)); // các tiếng của một ô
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
const rongChu = (t, f) => [...String(t)].reduce((s, c) => s + (/[A-ZĐ0-9ÂÊÔƠƯẤỲ(]/.test(c) ? 0.62 : /[ \-–.,:]/.test(c) ? 0.3 : 0.55) * f, 0);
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

/* Trục thời gian (như tests/lsdl-gdcd7-ck1.js): một đường ngang (nét ink) có mũi tên ở đầu phải; mỗi mốc là một vạch đứng cắt đường ngang,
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

/* Sơ đồ vị trí tiếp giáp (như tests/lsdl-gdcd7-ck1.js): các ô chữ nhật có chữ ở trong, không đè nhau; ô giữa (nền acc-soft) ghi tên châu
   lục (“Châu …”), mỗi ô khác ở một trong tám hướng so với ô giữa (lệch không quá 15°); mũi tên chỉ hướng bắc: đoạn thẳng đứng, đầu mũi tên
   ở trên, chữ B trên đầu mũi tên. Trả về { chau, huong }. */
const docViTri = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "sơ đồ vị trí");
  const tx = texts(svg), o = tags(svg, "rect").map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height");
    const chu = tx.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h).sort((a, b) => +a.y - +b.y).map((t) => t.t).join(" ");
    assert.ok(chu, "ô nào cũng có chữ"); return { chu, fill: r.fill, x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  });
  o.forEach((a, i) => o.slice(i + 1).forEach((b) => assert.ok(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `ô “${a.chu}” đè lên ô “${b.chu}”`)));
  const giua = o.filter((v) => v.fill === "acc-soft"); assert.ok(giua.length === 1 && /^Châu \S+$/.test(giua[0].chu), "một ô giữa (nền acc-soft) ghi tên châu lục");
  const ln = tags(svg, "line"), tg = tags(svg, "polygon"), B = tx.filter((t) => t.t === "B");
  assert.ok(ln.length === 1 && num(ln[0], "x1") === num(ln[0], "x2") && tg.length === 1 && B.length === 1, "một mũi tên chỉ hướng bắc");
  const dinh = pts(tg[0].points).reduce((a, p) => (p[1] < a[1] ? p : a));
  assert.ok(dinh[1] < Math.min(num(ln[0], "y1"), num(ln[0], "y2")) && close(dinh[0], num(ln[0], "x1")) && +B[0].y < dinh[1], "mũi tên chỉ lên trên là hướng bắc");
  const HUONG = ["đông", "đông bắc", "bắc", "tây bắc", "tây", "tây nam", "nam", "đông nam"], huong = {};
  o.filter((v) => v !== giua[0]).forEach((v) => {
    const g = (Math.atan2(giua[0].cy - v.cy, v.cx - giua[0].cx) * 180) / Math.PI, k = (((Math.round(g / 45) % 8) + 8) % 8);
    assert.ok(lech(g, k * 45) <= 15, `ô “${v.chu}” lệch hướng quá 15°`);
    assert.equal(huong[HUONG[k]], undefined, "mỗi hướng một ô"); huong[HUONG[k]] = v.chu;
  });
  return { chau: giua[0].chu, huong };
};

/* Tháp dân số: mỗi nhóm tuổi một hàng gồm thanh nam bên trái (các thanh cùng kết thúc ở một x), tên nhóm tuổi ở giữa, thanh nữ bên phải
   (các thanh cùng bắt đầu ở một x); hai thanh của một hàng cùng y, cùng chiều cao; số ghi ngay cạnh đầu ngoài của thanh, độ dài thanh khớp
   số theo cùng một tỉ lệ; chữ “Nam”, “Nữ” trên đầu hai bên; tổng các số là 100. Trả về [{ ten, nam, nu }] từ trên xuống. */
const docThap = (svg) => {
  daDoc.add(svg); chuTrongHinh(svg, "tháp dân số");
  const tx = texts(svg), r = tags(svg, "rect").map((a) => ({ x: num(a, "x"), y: num(a, "y"), w: num(a, "width"), h: num(a, "height") }));
  const xL = Math.max(...r.map((v) => v.x + v.w).filter((x) => x < 160)), xR = Math.min(...r.map((v) => v.x).filter((x) => x > 160));
  const trai = r.filter((v) => close(v.x + v.w, xL)), phai = r.filter((v) => close(v.x, xR));
  assert.ok(trai.length >= 3 && trai.length === phai.length && trai.length + phai.length === r.length, "tháp dân số: thanh nam cùng kết thúc, thanh nữ cùng bắt đầu, số thanh hai bên bằng nhau");
  const soCanh = (x, y, neo) => { const t = tx.filter((v) => v["text-anchor"] === neo && Math.abs(+v.x - x) < 0.15 && Math.abs(+v.y - y) < 0.15); assert.ok(t.length === 1 && /^\d{1,2}(,\d)?$/.test(t[0].t), "tháp dân số: mỗi thanh một số ở đầu ngoài"); return val(t[0].t); };
  const hang = trai.sort((a, b) => a.y - b.y).map((v) => {
    const u = phai.find((p) => close(p.y, v.y) && close(p.h, v.h)); assert.ok(u, "tháp dân số: thanh nữ cùng hàng với thanh nam");
    const ty = v.y + v.h / 2 + 5, ten = tx.filter((t) => t["text-anchor"] === "middle" && close(+t.x, (xL + xR) / 2) && Math.abs(+t.y - ty) < 0.15);
    assert.equal(ten.length, 1, "tháp dân số: mỗi hàng một tên nhóm tuổi ở giữa");
    return { ten: ten[0].t, nam: soCanh(v.x - 4, ty, "end"), nu: soCanh(u.x + u.w + 4, ty, "start"), wl: v.w, wr: u.w, y: v.y };
  });
  const k = hang[0].wl / hang[0].nam;
  hang.forEach((h) => assert.ok(Math.abs(h.wl - h.nam * k) < 0.15 && Math.abs(h.wr - h.nu * k) < 0.15, `tháp dân số: độ dài thanh của nhóm ${h.ten} khớp số`));
  const dau = tx.filter((t) => +t.y < hang[0].y);
  assert.ok(dau.length === 2 && dau.some((t) => t.t === "Nam" && +t.x < xL) && dau.some((t) => t.t === "Nữ" && +t.x > xR), "tháp dân số: chữ Nam bên trái, Nữ bên phải ở trên");
  assert.equal(tx.length, 2 + 3 * hang.length, "tháp dân số: không có chữ nào khác");
  assert.ok(close(sum(hang.map((h) => h.nam + h.nu)), 100), "tháp dân số: tổng các nhóm là 100%");
  return hang.map(({ ten, nam: a, nu }) => ({ ten, nam: a, nu }));
};

/* Biểu đồ cột (như tests/lsdl-gdcd8-gk2.js, thêm số có khoảng trắng ngăn hàng nghìn và nhãn chân cột là chữ): một trục ngang, một trục
   đứng gặp nhau ở gốc; vạch chia ở bên trái trục đứng, số của vạch ngay bên trái, đặt đúng tỉ lệ (vạch 0 trùng trục ngang); mỗi cột đứng
   trên trục ngang, số ghi ngay trên đỉnh cột, nhãn ghi dưới chân cột (cùng tâm), chiều cao cột khớp số theo tỉ lệ của các vạch. Trả về
   { nhãn: số } theo thứ tự từ trái sang phải. */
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
    assert.ok(t.length === 1 && /^\d{1,3}(?: \d{3})*$/.test(t[0].t), "mỗi vạch chia một số"); return { y, v: val(t[0].t) };
  }).sort((a, b) => a.v - b.v);
  assert.ok(vach.length >= 3 && vach[0].v === 0 && close(vach[0].y, y0), "vạch 0 trùng trục ngang, ít nhất 3 vạch");
  const k = (y0 - vach[1].y) / vach[1].v;
  vach.forEach((m) => assert.ok(Math.abs(y0 - m.v * k - m.y) < 0.15, `vạch ${m.v} đặt đúng tỉ lệ`));
  const cot = tags(svg, "rect").map((r) => {
    const x = num(r, "x"), w = num(r, "width"), top = num(r, "y"), h = num(r, "height"), cx = x + w / 2;
    assert.ok(Math.abs(top + h - y0) < 0.15, "cột đứng trên trục ngang");
    const so = tx.filter((t) => Math.abs(+t.x - cx) < 0.15 && +t.y < top && top - +t.y < 10), ten = tx.filter((t) => Math.abs(+t.x - cx) < 0.15 && +t.y > y0);
    assert.ok(so.length === 1 && /^\d{1,3}(?: \d{3})*$/.test(so[0].t) && ten.length === 1, "mỗi cột một số ở đỉnh, một nhãn ở chân");
    assert.ok(Math.abs(h - val(so[0].t) * k) < 0.15, `cột “${ten[0].t}”: chiều cao khớp số ${so[0].t}`);
    return { cx, ten: ten[0].t, v: val(so[0].t) };
  }).sort((a, b) => a.cx - b.cx);
  assert.ok(cot.length >= 4 && new Set(cot.map((c) => c.ten)).size === cot.length, "biểu đồ cột: ít nhất 4 cột, nhãn khác nhau");
  return Object.fromEntries(cot.map((c) => [c.ten, c.v]));
};

/* ---------- bảng theo sách (OnUp-Book lop-7/lich-su-dia-li-7, page-N là trang in N − 2; lop-7/giao-duc-cong-dan-7) ---------- */
// mọi năm ghi trong kho Lịch sử và Địa lí (đề bài, lựa chọn, lời giải) phải có ở đây, kèm sự kiện và trang sách in năm 2026; năm của số
// liệu tự soạn, năm hiện tại ở NAM_KHAC. Đã xem ảnh trang: năm 476 (tr. 9; chữ OCR đọc nhầm 478), các năm của nhà Đường, Ngũ đại, Tống,
// Nguyên, Minh, Thanh (tr. 25; chữ OCR đọc nhầm 980, 1388), năm Cộng đồng Kinh tế châu Âu ra đời 1957 (tr. 108; chữ OCR đọc nhầm 1967).
const NAM_SACH = {
  476: "đế quốc La Mã bị diệt vong (tr. 9)", 742: "Sác-lơ-ma-nhơ sinh năm 742 (chú thích hình, tr. 9)",
  814: "Sác-lơ-ma-nhơ mất năm 814 (chú thích hình, tr. 9)", 868: "Kinh Kim Cương được in (tr. 27)", 618: "nhà Đường được thành lập (tr. 25)", 907: "nhà Đường kết thúc (tr. 25)",
  960: "nhà Tống được thành lập (tr. 25)", 1271: "nhà Nguyên được thành lập (tr. 25)", 1644: "nhà Thanh được thành lập (tr. 25)",
  1088: "Trường Đại học Bô-lô-na ra đời (tr. 13)", 1517: "M. Lu-thơ công bố luận văn chỉ trích Giáo hội (tr. 21)",
  1983: "chùa hang A-gian-ta được UNESCO ghi danh (tr. 33)", 1957: "Cộng đồng Kinh tế châu Âu ra đời (tr. 108)",
  1993: "Liên minh châu Âu thành lập chính thức (tr. 108)", 1990: "năm đầu của Bảng 1, Bảng 2 về dân cư châu Âu (tr. 101)",
  2019: "châu Âu tiếp nhận khoảng 82 triệu người di cư quốc tế (tr. 103)", 2020: "số liệu dân cư, đô thị hoá, EU (tr. 101 – 108)",
  2021: "cháy rừng ở Tây Ban Nha (tr. 106)"
};
const NAM_KHAC = [2026, 2000, 2010]; // năm hiện tại; năm của số liệu tự soạn (biểu đồ tỉ lệ dân đô thị của quốc gia M)
const NAM_TCN = { 221: "Tần Thuỷ Hoàng thống nhất Trung Quốc (tr. 25)", 206: "Lưu Bang lật đổ nhà Tần (tr. 25)" };
// trục thời gian các triều đại Trung Quốc (tr. 25): [chữ nhận ra trong lựa chọn, năm theo sách, cách ghi năm trong lời giải]
const SU_KIEN = [["Nhà Đường", 618, "618"], ["Nhà Tống", 960, "960"], ["Nhà Nguyên", 1271, "1271"], ["Nhà Thanh", 1644, "1644"]];
const suKien = (s) => { const m = SU_KIEN.filter(([k]) => s.toLowerCase().includes(k.toLowerCase())); assert.equal(m.length, 1, "không nhận ra đúng một sự kiện: " + s); return m[0]; };
// nơi tiếp giáp của châu Âu theo hướng (tr. 96, bản đồ tự nhiên châu Âu): Bắc Băng Dương ở phía bắc, Đại Tây Dương ở phía tây, Địa Trung
// Hải ở phía nam; phía đông là châu Á (ranh giới là dãy U-ran)
const TIEP_GIAP = { "Châu Âu": { "bắc": "Bắc Băng Dương", "tây": "Đại Tây Dương", "nam": "Địa Trung Hải", "đông": "Châu Á" } };
// thế kỉ ghi cạnh một sự kiện: [chữ nhận ra trong câu, năm theo sách]
const THE_KI = [["Bô-lô-na", 1088], ["Lu-thơ", 1517]];
// số liệu theo sách: GDP năm 2020 (tỉ USD, tr. 108), độ dài sông (km, tr. 99), cơ cấu dân số theo giới tính năm 2020 (%, Bảng 2 tr. 101),
// nhiệt độ cao nhất, thấp nhất ghi nhận được ở Véc-khôi-an (°C, tr. 111), tác giả bốn tiểu thuyết chương hồi (tr. 27)
const GDP_2020 = { "EU": 15276, "Hoa Kỳ": 20937, "Nhật Bản": 4975, "Trung Quốc": 14723 };
const SONG = { "Von-ga": 3690, "Đa-nuýp": 2850, "Rai-nơ": 1320 };
const GIOI_TINH = { nam: 48.3, nu: 51.7 };
const CUC_TRI = { cao: 38, thap: -67.8 };
const TAC_GIA = { "Thuỷ hử": "Thi Nại Am", "Tam quốc diễn nghĩa": "La Quán Trung", "Tây du kí": "Ngô Thừa Ân", "Hồng lâu mộng": "Tào Tuyết Cần" };

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a hoặc r theo l). */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const so = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const hieuNam = (q, a, b) => { const y = [...new Set(nam(q.q))]; assert.deepEqual(y, [a, b], "các năm trong đề"); assert.ok(q.unit === "năm" && q.x.includes(`${b} − ${a} = ${b - a}`), "lời giải ghi phép trừ"); return b - a; };
// sơ đồ vị trí tiếp giáp: ô ghi chữ khớp bảng TIEP_GIAP, hai ô đánh số; đáp án “(1) …, (2) …”; lời giải ghi đủ nơi tiếp giáp, hướng của ô đánh số
const viTri = (q, chau) => {
  const { chau: c, huong } = docViTri(q.svg), T = TIEP_GIAP[c], o = {}, x = q.x.toLowerCase();
  assert.equal(c, chau, "ô giữa của sơ đồ"); assert.ok(T, "có bảng nơi tiếp giáp của " + c);
  Object.entries(huong).forEach(([h, ch]) => { assert.ok(T[h], `phía ${h} của ${c} không có trong bảng`); if (/^\(\d\)$/.test(ch)) { o[ch] = T[h]; assert.ok(x.includes("phía " + h), "lời giải ghi hướng " + h); } else assert.equal(ch, T[h], `ô phía ${h}`); });
  assert.deepEqual(Object.keys(o).sort(), ["(1)", "(2)"], "hai ô đánh số (1), (2)");
  Object.values(T).forEach((t) => assert.ok(x.includes(t.toLowerCase()), "lời giải ghi " + t));
  return Object.keys(o).sort().map((k) => `${k} ${o[k]}`).join(", ");
};
// mỗi ý (lựa chọn) khớp đúng một luật [biểu thức, hàm xét]
const xetLuat = (o, LUAT) => { const l = LUAT.map(([re, f]) => [re.exec(o), f]).filter(([m]) => m); assert.equal(l.length, 1, "ý nào cũng có luật: " + o); return l[0][1](l[0][0]); };
let namHoi = null; // năm của mốc được hỏi trên trục thời gian (câu khác trong kho không ghi năm này)
const CHECKS = [
  // Lịch sử và Địa lí: Đề 1
  { id: L.de1, has: "Nhà Đường cai trị Trung Quốc từ năm 618", right: (q) => hieuNam(q, 618, 907) },
  { id: L.de1, has: "Véc-khôi-an", right: (q) => {
    const [cao, thap] = so(/cao nhất từng ghi nhận được là (\d+) °C, thấp nhất là (−[\d,]+) °C/, q.q), v = cao - thap;
    assert.ok(cao === CUC_TRI.cao && close(thap, CUC_TRI.thap) && q.unit === "°C", "nhiệt độ như sách (tr. 111)");
    assert.ok(q.x.includes(`${cao} − (${vn(thap).replace("-", "−")}) = ${cao} + ${vn(-thap)} = ${vn(v)}`), "lời giải ghi phép tính"); return v; } },
  { id: L.de1, has: "của quốc gia M", right: (q) => {
    const c = docCot(q.svg), nam_ = Object.keys(c), v = nam_.map((k) => c[k]);
    assert.deepEqual(nam_, ["1990", "2000", "2010", "2020"], "bốn cột theo năm");
    const LUAT = [
      [/^Tỉ lệ dân đô thị của M tăng liên tục từ năm (\d{4}) đến năm (\d{4})\.$/, () => v.every((x, i) => !i || x > v[i - 1])],
      [/^Năm (\d{4}), người sống ở nông thôn chiếm (\d+)% dân số của M\.$/, (m) => 100 - c[m[1]] === +m[2]],
      [/^Từ năm (\d{4}) đến năm (\d{4}), tỉ lệ dân đô thị của M tăng thêm (\d+) điểm phần trăm\.$/, (m) => c[m[2]] - c[m[1]] === +m[3]],
      [/^Giai đoạn (\d{4}) – (\d{4}), tỉ lệ dân đô thị của M tăng nhanh hơn giai đoạn (\d{4}) – (\d{4})\.$/, (m) => c[m[2]] - c[m[1]] > c[m[4]] - c[m[3]]]
    ];
    assert.ok(q.x.includes(`${c["2020"]} − ${c["1990"]} = ${c["2020"] - c["1990"]}`) && q.x.includes(`100% − ${c["2020"]}% = ${100 - c["2020"]}%`), "lời giải ghi đúng số đọc từ hình");
    return q.o.map((o) => xetLuat(o, LUAT)); } },
  { id: L.de1, has: "GDP năm 2020 của bốn trung tâm kinh tế", right: (q) => {
    const c = docCot(q.svg), xep = Object.keys(c).sort((a, b) => c[b] - c[a]);
    assert.deepEqual(c, GDP_2020, "GDP năm 2020 như bảng của sách (tr. 108)");
    Object.entries(c).forEach(([k, v]) => assert.ok(q.x.includes(`${k} ${vn(v)} tỉ USD`), "lời giải ghi GDP của " + k));
    const LUAT = [[/^GDP của EU đứng thứ hai, chỉ sau (.+)$/, (m) => xep[1] === "EU" && xep[0] === m[1]], [/^GDP của EU cao nhất trong bốn trung tâm$/, () => xep[0] === "EU"],
      [/^GDP của EU thấp hơn GDP của (.+)$/, (m) => { assert.ok(m[1] in c, "trung tâm có trên biểu đồ: " + m[1]); return c.EU < c[m[1]]; }]];
    const dung = q.o.filter((o) => xetLuat(o, LUAT)); assert.equal(dung.length, 1, "đúng một lựa chọn đúng theo biểu đồ"); return dung[0]; } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "Trường Đại học Bô-lô-na ra đời năm 1088", right: (q) => hieuNam(q, 1088, 2026) },
  { id: L.de2, has: "năm quan trọng trong lịch sử các triều đại", right: (q) => {
    const moc = docTruc(q.svg), sk = q.o.map(suKien), x = q.x.toLowerCase(), hoi = /ứng với mốc (\(\d\))/.exec(q.q)[1];
    assert.deepEqual(moc.map((m) => m.nhan), ["(1)", "(2)", "(3)", "(4)"], "bốn mốc (1) – (4) theo thứ tự năm");
    moc.forEach((m) => { assert.ok(x.includes(`mốc ${m.nhan} là năm ${m.nam}`), "lời giải ghi năm của mốc " + m.nhan); assert.ok(sk.some(([, y]) => y === m.nam), `mốc ${m.nhan} (năm ${m.nam}) là năm của một sự kiện trong các lựa chọn`); });
    sk.forEach(([, , ghi]) => assert.ok(q.x.includes("năm " + ghi), "lời giải ghi năm " + ghi));
    assert.equal(new Set(sk.map(([, y]) => y)).size, sk.length, "các sự kiện khác năm");
    namHoi = moc.find((m) => m.nhan === hoi).nam; return q.o.find((o) => suKien(o)[1] === namHoi); } },
  { id: L.de2, has: "Châu Âu và những nơi giáp với nó", right: (q) => viTri(q, "Châu Âu") },
  // Lịch sử và Địa lí: câu riêng của đề ngẫu nhiên
  { id: L.pool, has: "Sác-lơ-ma-nhơ, người đưa", right: (q) => hieuNam(q, 742, 814) },
  { id: L.pool, has: "chùa hang A-gian-ta ở Ấn Độ được UNESCO", right: (q) => hieuNam(q, 1983, 2026) },
  { id: L.pool, has: "Sông Von-ga dài", right: (q) => {
    const [a, b] = so(/Sông Von-ga dài ([\d ]+) km, sông Rai-nơ dài ([\d ]+) km/, q.q);
    assert.ok(a === SONG["Von-ga"] && b === SONG["Rai-nơ"] && q.unit === "km", "độ dài sông như sách (tr. 99)");
    assert.ok(q.x.includes(`${vn(a)} − ${vn(b)} = ${vn(a - b)}`), "lời giải ghi phép trừ"); return a - b; } },
  { id: L.pool, has: "nữ chiếm 51,7% dân số châu Âu", right: (q) => {
    const [nu, nm] = so(/nữ chiếm ([\d,]+)% dân số châu Âu, nam chiếm ([\d,]+)%/, q.q), v = Math.round((nu - nm) * 10) / 10;
    assert.ok(close(nu, GIOI_TINH.nu) && close(nm, GIOI_TINH.nam), "tỉ lệ nam, nữ năm 2020 như Bảng 2 của sách (tr. 101)");
    assert.ok(q.x.includes(`${vn(nu)} − ${vn(nm)} = ${vn(v)}`), "lời giải ghi phép trừ"); return v; } },
  { id: L.pool, has: "tháp dân số của quốc gia K", right: (q) => {
    const T = docThap(q.svg), tong = T.map((h) => h.nam + h.nu), gia = T.find((h) => h.ten === "60 trở lên"), tre = T.find((h) => h.ten === "0 – 14");
    assert.ok(q.q.includes("Coi nhóm 0 – 14 là trẻ em, nhóm 60 trở lên là người già"), "đề bài nói rõ trẻ em, người già là nhóm nào");
    assert.ok(gia && tre && T.indexOf(gia) === 0 && T.indexOf(tre) === T.length - 1, "tháp dân số: nhóm già nhất ở trên cùng, trẻ nhất ở dưới cùng");
    const a = gia.nam + gia.nu, b = tre.nam + tre.nu;
    assert.ok(q.x.includes(`${tre.nam} + ${tre.nu} = ${b}`) && q.x.includes(`${gia.nam} + ${gia.nu} = ${a}`), "lời giải ghi tổng hai nhóm đọc từ hình");
    const LUAT = [
      [/^Đáy tháp hẹp, số người già đông hơn số trẻ em$/, () => b === Math.min(...tong) && a > b],
      [/^Đáy tháp rộng nhất, cho thấy tỉ lệ trẻ em rất cao$/, () => b === Math.max(...tong)],
      [/^Trong số người già, nam nhiều hơn hẳn nữ$/, () => gia.nam > gia.nu],
      [/^Trẻ em chiếm hơn một nửa tổng số dân của K$/, () => b > 50]];
    const dung = q.o.filter((o) => xetLuat(o, LUAT)); assert.equal(dung.length, 1, "đúng một lựa chọn đúng theo tháp"); return dung[0]; } },
  { id: L.pool, has: "Nối mỗi tiểu thuyết chương hồi", right: (q) => {
    const thua = q.r[q.l.length]; assert.ok(Object.values(TAC_GIA).includes(thua) && !q.l.some((t) => TAC_GIA[t] === thua), "ô thừa là tác giả của một tiểu thuyết khác");
    return q.l.map((t) => { assert.ok(TAC_GIA[t] && q.x.includes(`${t} của ${TAC_GIA[t]}`), "bảng có " + t + ", lời giải ghi tác giả"); return TAC_GIA[t]; }); } }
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
assert.ok(L.rieng >= 25 && G.rieng === 0, "Lịch sử và Địa lí có câu riêng bù cho các chủ đề; GDCD không có câu riêng");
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
// câu nối: một ô thừa, cặp nối không có chữ chung (không đoán được bằng chữ giống nhau)
kho.filter((q) => q.type === "match").forEach((q) => {
  assert.equal(q.r.length, q.l.length + 1, "câu nối có một ô thừa: " + q.q.slice(0, 50));
  q.l.forEach((l, i) => { const b = tuDon(q.r[i]); assert.ok(![...tuDon(l)].some((w) => b.has(w)), `cặp nối “${l}” – “${q.r[i]}” có chữ chung`); });
});

// năm: mọi năm ghi trong kho Lịch sử và Địa lí có trong bảng năm theo sách (hay ở NAM_KHAC); năm trước Công nguyên ở NAM_TCN; câu nhắc một sự
// kiện ở THE_KI kèm “(đầu, giữa, cuối) thế kỉ …” thì thế kỉ tính lại từ năm của sách. Số đi kèm đơn vị (km, mm, %, triệu, …), số có khoảng
// trắng ngăn hàng nghìn, số thập phân, kết quả của phép trừ (“= 938 (năm)”) không phải năm.
{
  const KHUC = { "đầu": [1, 30], "giữa": [31, 70], "cuối": [71, 100] }, dung = (y, khuc, r) => theKi(y) === r && (!khuc || ((y - 1) % 100) + 1 >= KHUC[khuc][0] && ((y - 1) % 100) + 1 <= KHUC[khuc][1]);
  const cau = (s) => String(s).split(/(?<=[.;?!])\s+/), suKienKi = (s) => THE_KI.filter(([k]) => s.includes(k));
  const DON_VI = /^\s*(?:km|m\b|mm|%|°C|triệu|nghìn|tỉ|USD|người|nước|quốc gia|hang|\(năm\)|\(km\)|năm\b)/u;
  let soKi = 0, soNam = 0;
  KHO[L.pool].forEach((q) => {
    chu(q).forEach((t) => [...t.matchAll(/(?<![\d,]|\d |= )(\d{3,4})(?![\d,]| \d{3})/g)].forEach((m) => {
      const y = +m[1], sau = t.slice(m.index + m[0].length);
      if (y < 400 || y > 2100 || DON_VI.test(sau)) return;
      if (/^\s*TCN/.test(sau)) return;
      assert.ok(NAM_SACH[y] || NAM_KHAC.includes(y), `năm ${y} không có trong bảng năm theo sách: “${t.slice(0, 60)}”`); soNam++;
    }));
    chu(q).forEach((t) => [...t.matchAll(/(\d{1,4}) TCN/g)].forEach((m) => { assert.ok(NAM_TCN[+m[1]], `năm ${m[1]} TCN không có trong bảng: “${t.slice(0, 60)}”`); soNam++; }));
    const ki = (s) => { const m = /(?:(đầu|giữa|cuối) )?thế kỉ ([IVX]+)\b/.exec(s), e = suKienKi(s); return m && e.length === 1 ? { ok: dung(e[0][1], m[1], m[2]), m, e: e[0] } : null; };
    [q.x].concat(q.type === "mc" ? [q.q, q.o[0]] : [q.q]).forEach((t) => cau(t).forEach((s) => { const k = ki(s); if (k) { assert.ok(k.ok, `“${s}”: ${k.e[0]} năm ${k.e[1]}, thế kỉ ${theKi(k.e[1])}`); soKi++; } }));
  });
  assert.ok(soKi >= 1 && soNam >= 20, "Lịch sử và Địa lí: có câu, lời giải ghi năm, thế kỉ để tính lại (" + soKi + " thế kỉ, " + soNam + " năm)"); n += soKi;
}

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
  // không gần trùng câu của các kho cùng môn đã có, cả kho lớp 6, lớp 8 (Rút ra N25, như tests/lsdl-gdcd7-ck2.js): đề bài cùng các lựa chọn,
  // ô nối có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với
  // một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool)), lop = { "7-lsdl.js": ["6-lsdl.js", "8-lsdl.js"], "7-gdcd.js": ["6-gdcd.js", "8-gdcd.js"] }[s.file];
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    assert.ok(lop.every((f) => cu.some((e) => e.f === f)) && s.cu.every((d) => cu.some((e) => e.at.startsWith(d))), s.pool + ": có kho lớp 6, lớp 8 và các kho lớp 7 khác cùng môn để so");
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
// Lịch sử và Địa lí: số câu Lịch sử, Địa lí của mỗi đề ghi đúng ở note (chủ đề Lịch sử đứng trước chủ đề Địa lí đầu tiên), mỗi lần rút của
// đề ngẫu nhiên cũng vậy; GDCD: số câu mỗi bài ghi đúng ở note
{
  const M = bank(L.pool).pool.matrix, T = Object.keys(M), dau = T.indexOf("Vị trí địa lí, tự nhiên châu Âu"); assert.ok(dau > 0);
  L.from.forEach((id) => { const d = bank(id), ls = d.questions.filter((q) => T.indexOf(q.topic) < dau).length; assert.ok(d.note.includes(`${ls} câu Lịch sử, ${d.n - ls} câu Địa lí`), id + ": note ghi số câu Lịch sử, Địa lí"); });
  const lsP = sum(T.slice(0, dau).map((t) => sum(M[t]))); assert.ok(bank(L.pool).note.includes(`mỗi lần rút ${lsP} câu Lịch sử, ${bank(L.pool).n - lsP} câu Địa lí`), L.pool + ": note ghi số câu mỗi lần rút");
  const MG = bank(G.pool).pool.matrix;
  G.from.forEach((id) => { const d = bank(id); Object.keys(MG).forEach((t, i) => { const c = d.questions.filter((q) => q.topic === t).length; assert.ok(new RegExp(`Bài ${i + 1}(?: \\([^)]*\\))? ${c} câu`).test(d.note), id + ": note ghi số câu Bài " + (i + 1)); }); });
}
// GDCD: câu tình huống là chính (Rút ra N9-ck1-lsdl-gdcd): đề bài (câu đúng/sai 4 ý: cả các ý) kể việc làm, lời nói của một người cụ thể
// (tên riêng, “Anh”, “Chú”, “Ông”…) hay của một nơi, một nhóm cụ thể (“Lớp”, “Xóm”, “Gia đình”, “Nhà”); từ một nửa kho
{
  const AI = "Anh|Chị|Chú|Cô|Bố|Mẹ|Ông|Bà|Bác|Nhóm|Xã|Xóm|Lớp|Trường|Gia đình|Nhà|Một số người|Một người|Một bạn|Em";
  const TEN = "Tú|Pả|Linh|Hoa|Nga|Tuấn|Thảo|Hằng|Duy|Toàn|Phong|Khoa|Minh|Hùng|Mai|Khang|Bình|Lan|Vy|Hạnh|Long|Thu|Tâm|Trung|Hoà|Nam|An|Quân|Hiếu|Ngọc|Thư|Đạt|Huy|Trang|Phúc|Vân|Kiên|Hà|Sơn|Yến|Nhung|Thắng|Quỳnh|Hải|Tùng|Lộc|Diệp|Uyên|Khánh|Sáng|Tài|Bảo|Giang|My|Lâm|Hưng|Dũng|Tiến|Nhật|Chi|Thanh|Phương|Ly|Oanh|Na|Hậu|Thịnh|Vinh|Tín|Nhi|Khôi|Hân|Đức|Gia Bảo";
  const RE = new RegExp(`(?<!\\p{L})(?:${AI}|${TEN})(?!\\p{L})`, "u");
  const tinhHuong = (q) => RE.test(q.q + (q.type === "tf4" ? " " + q.o.join(" ") : ""));
  assert.ok(tinhHuong({ q: "Chú Bình giúp hàng xóm." }) && tinhHuong({ q: "Mỗi ý sau đúng hay sai?", type: "tf4", o: ["Minh tự học."] }) && !tinhHuong({ q: "Học tập tự giác là gì?" }) && !tinhHuong({ q: "Truyền thống quê hương gồm những gì?" }), "tự thử câu tình huống");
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

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/lsdl-gdcd7-ck2.js) giữa mọi cặp câu của kho (đề ngẫu nhiên rút chung các chủ đề, đề
   “Ôn chủ đề” rút chung cả chủ đề), giữa câu của kho với câu cùng chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung, hai chiều) và với lời
   dặn. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối:
   câu kia có cả hai vế; câu trục thời gian: câu khác không ghi năm của mốc được hỏi. Đáp án bằng chữ (lựa chọn đúng của câu trắc nghiệm,
   đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. CUM_CHUNG: chuỗi 3 từ
   chung của hai môn mà tests/soat-nhap.js không coi là lộ đáp án (cụm của tên bài, cách nói chung có ở nhiều câu). ---------- */
const CUM_CHUNG = ["biến đổi khí", "đổi khí hậu", "chủ nghĩa tư", "nghĩa tư bản", "tư bản chủ", "bản chủ nghĩa", "trên thế giới", "của thế giới",
  "truyền thống quê", "thống quê hương", "học tập tự", "tập tự giác", "tự giác tích", "giác tích cực", "cảm thông và", "thông và chia",
  "và chia sẻ", "quan tâm cảm", "tâm cảm thông"];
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
  const ck = CK1[s.pool], laKho = new Set(KHO[s.pool]);
  ck.forEach((p) => { const b = bank(p.src), cung = b.questions.filter((x) => !b.pool || x.src === b.id); ten.set(p, p.src.replace(/7-ck1-/, "-ck1-") + "#" + (cung.findIndex((x) => x.q === p.q) + 1)); });
  const notes = [...new Set(s.from.concat(s.pool).map((id) => bank(id).note))].map((note, i) => ({ q: note, x: "", note: true, topic: "", ten: s.ten + "-note" + (i + 1) }));
  const cungLuc = (p, q) => p.note || (laKho.has(p) && laKho.has(q)) || (p.topic === q.topic && (laKho.has(p) || laKho.has(q)));
  const r = doLo(KHO[s.pool].concat(ck, notes), (q) => (q.note ? q.ten : ten.get(q)), cungLuc); loAll.push(...r.lo); chuAll.push(...r.chuLo);
});
// câu trục thời gian: năm của mốc được hỏi không có ở câu khác của kho
{
  assert.ok(namHoi, "đã đọc trục thời gian");
  const truc = kho.find((q) => q.q.includes("năm quan trọng trong lịch sử các triều đại"));
  KHO[L.pool].filter((q) => q !== truc && chu(q).some((t) => coCum(t, String(namHoi)))).forEach((q) => loAll.push(`${ten.get(q)} → ${ten.get(truc)}: năm ${namHoi}`));
}
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N7-gk1-lsdl-gdcd): dòng của bước dò lộ trên (DO_LO=1) và dòng của tests/soat-nhap.js (dò lộ chặt hơn: chuỗi 3 từ) đã xem tay,
// không lộ thật
const DA_XEM = [];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 938”, cặp nối, lựa chọn đúng
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x });
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*: /, "")); };
  const khac = tim("tiền thân của EU"), khac2 = tim(G.thu || "tiền thân của EU");
  assert.ok(khac && khac2, "câu dùng để tự thử bộ dò");
  assert.deepEqual(thu([tim("Trường Đại học Bô-lô-na ra đời năm 1088"), gia(khac, "Ví dụ: 2026 − 1088 = 938 (năm).")]), ["938"]);
  assert.deepEqual(thu([tim("Nối mỗi tiểu thuyết chương hồi"), gia(khac, "Hồng lâu mộng do Tào Tuyết Cần viết.")]), ["Hồng lâu mộng → Tào Tuyết Cần"]);
  assert.deepEqual(thu([tim("nửa sau thế kỉ V"), gia(khac, "Đó là người Giéc-man.")]), ["Người Giéc-man"]);
  assert.deepEqual(thu([tim("nữ chiếm 51,7% dân số châu Âu"), gia(khac2, "Hiệu là 3,4.")]), ["3.4"]);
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
// tên riêng nhiều chữ (người, nước, địa danh, triều đại, tác phẩm, tôn giáo, tổ chức) như sách và tên phong trào, khái niệm của bài: mỗi tên
// tính là một từ
const GOP = ["sac lo ma nho", "giec man", "pho rang", "ang glo xac xong", "tay got", "dong got", "gie ru sa lem", "pa le xtin", "phi ren xe",
  "bo lo na", "thien chua giao", "lanh chua", "nong no", "tay au", "phuc hung", "van hoa phuc hung", "cai cach ton giao", "chu nghia tu ban",
  "tu ban chu nghia", "cong truong thu cong", "to mat mo ro", "di a xo", "co lom bo", "ga ma", "ma gien lang", "li xbon", "ca li cut", "hao vong",
  "bo dao nha", "tay ban nha", "mi ken lang gio", "xich xtin", "va ti can", "dan te", "xec van tet", "don ki ho te", "sech xpia", "ro me o",
  "giu li et", "ham let", "o ten lo", "le o na do vanh xi", "la gio cong do", "co pec nich", "bru no", "ga li le", "ma ki a ve li", "mac tin lu tho",
  "lu tho", "vit ten bec", "giang can vanh", "tin lanh", "anh giao", "i ta li a", "trung quoc", "tan thuy hoang", "luu bang", "duong thai tong",
  "khong tu", "nho giao", "phat giao", "dao giao", "con duong to lua", "kinh kim cuong", "mac cao", "thuy hu", "tam quoc dien nghia",
  "hong lau mong", "tay du ki", "thi nai am", "la quan trung", "tao tuyet can", "ngo thua an", "tu cam thanh", "van ly truong thanh",
  "vien minh vien", "nguyen an", "truong an", "lac duong", "to chau", "tung giang", "canh duc", "quang chau", "phuc kien", "bac kinh", "nam kinh",
  "an do", "gup ta", "san dra gup ta", "de li", "mo gon", "a co ba", "hin du", "hin du giao", "hoi giao", "tho nhi ky", "ba la mon", "phap hien",
  "phat quoc ki", "ka li da sa", "so kun to la", "a gian ta", "kha giu ra ho", "ta gio ma han", "an hang", "de can", "luong ha", "hin di",
  "chau au", "chau a", "chau phi", "chau my", "chau dai duong", "chau nam cuc", "u ran", "an po", "cac pat", "ban cang", "xcan di na vi",
  "von ga", "da nuyp", "rai no", "ca xpi", "van dai", "rung den", "bien den", "bien bac", "bac bang duong", "dai tay duong", "dia trung hai",
  "thai binh duong", "an do duong", "o ro pe o it", "mon go lo it", "ne gro it", "o xtra lo it", "trung dong", "li vo pun", "co pen ha ghen",
  "lien minh chau au", "cong dong kinh te chau au", "lien hop quoc", "hoa ky", "nhat ban", "bruc xen", "e bot", "vec khoi an", "xi bia",
  "thien son", "con luan", "hi ma lay a", "bai can", "a ran", "hoang ha", "truong giang", "me cong", "ca li man tan", "nam a", "dong nam a",
  "tay a", "bac a", "dong a", "trung a", "viet nam", "unesco", "di san van hoa the gioi", "ta xma ni a"
].sort((a, b) => b.length - a.length);
// câu nói, đoạn trích nguyên văn, tên văn bản và cách gọi chung của đề không tính là chép sách
const TRICH = ["Dòng dõi thì chẳng qua là lưu truyền, còn việc làm tốt đẹp thì do tự mình mà có", "Dù sao thì Trái Đất vẫn quay", "cừu ăn thịt người",
  "Thuyền ví như vua, nước ví như dân, nước có thể chở thuyền, cũng có thể lật thuyền", "Các cuộc phát kiến địa lí", "các cuộc phát kiến địa lí",
  "đúng hay sai", "Ăn quả nhớ kẻ trồng cây", "Học ăn, học nói, học gói, học mở", "Ăn chọn nơi, chơi chọn bạn", "Tốt gỗ hơn tốt nước sơn",
  "Lá lành đùm lá rách", "Ăn cháo đá bát", "Đèn nhà ai nấy rạng", "Học thầy không tày học bạn"];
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
console.log(n, "câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + [L, G].map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu, " + s.rieng + " câu riêng").join(" và ") + ".");
console.log("MATH OK");
