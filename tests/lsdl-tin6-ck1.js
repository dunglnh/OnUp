// Tính lại đáp án và kiểm tra ma trận bốn ngân hàng lớp 6 cuối kì I của Phiên N6: Lịch sử và Địa lí (data/banks/6-lsdl.js),
// GDCD (6-gdcd.js), Tin học (6-tin.js), Công nghệ (6-congnghe.js). Mỗi ngân hàng = đề 1 có sẵn + Đề 2 + đề ngẫu nhiên. Câu riêng
// của đề ngẫu nhiên: Lịch sử và Địa lí 10 câu (Địa lí Bài 10–15, chủ đề mới: MOI); câu thêm vào các chủ đề ít câu để mỗi chủ đề có
// 10 câu cho đề “Ôn chủ đề” (Phiên BS6-9-hk1-tin-congnghe: Tin học 14 câu, Công nghệ 7 câu; Phiên BS6-hk1-lsdl-a: Lịch sử và Địa lí 32
// câu, năm chủ đề Lịch sử Bài 4–10, GDCD 3 câu; Phiên BS6-hk1-lsdl-b: Lịch sử và Địa lí 54 câu, tám chủ đề Địa lí Bài 2–4, 8, 10–15, 18 hình;
// số câu từng ô ở bảng THEM).
// Câu có phép tính được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong kho, đúng đề ghi ở id); kiểm tra đề có đúng số
// liệu rồi so đáp án với kết quả tính bằng code: điền khuyết ans[0], trả lời bằng số ans, trắc nghiệm o[0]. Lịch sử và Địa lí:
// thế kỉ, khoảng cách thời gian, chữ số La Mã, tỉ lệ bản đồ, giờ khu vực, độ cao tương đối, phân loại núi theo độ cao; câu có lược đồ địa hình
// đọc toạ độ trong hình (đường đồng mức là hình elip, số ghi độ cao đặt ở đỉnh elip; điểm nằm trên đường nào; sườn nào các đường
// sát nhau hơn). Tin học: đổi đơn vị dung lượng (1 KB = 1 024 byte…), so sánh dung lượng. Công nghệ: tiền đi chợ, lượng thịt.
// Câu trả lời bằng số và câu điền có đáp án là số nào trong bốn kho cũng phải có kiểm tra ở đây.
// Câu thêm theo THEM nào cũng phải có kiểm tra đáp án: đọc lại bảng trong hình (trang web dự báo thời tiết, bảng bốn thực đơn) rồi lọc
// theo điều kiện của đề; đếm câu có đúng cụm từ trong ngoặc kép; thử từng cách gõ từ khoá có dấu trừ; so tên miền của
// địa chỉ trang web; năng lượng, lượng gạo, lượng muối tính từ số ghi trong đề; năm trước Công nguyên đọc từ ô sắp xếp rồi xếp lại, so với
// năm của sách (NAM_SACH), năm hết hạn 10 năm tính từ năm TCN ghi trong đề; câu Địa lí có hình thì đọc lại toạ độ trong hình (tests/doc-hinh.js: hướng, lưới ô vuông, các tuyến đường, đường
// đồng mức, lát cắt, khí áp kế…) rồi tính lại đáp án; câu nối, sắp xếp, đúng/sai so với bảng viết theo sách; câu trắc nghiệm còn lại so với bảng DAP_AN (đoạn chữ của đề → chữ của đáp án đúng). Cài lỗi vào đề, hình, đáp án để
// tự thử; câu thêm của Lịch sử và Địa lí, GDCD thì cài lỗi vào từng câu (đổi lựa chọn đúng, đảo ý, đổi ô, đổi đáp số). Các câu này còn được dò lộ đáp án với mọi câu của kho (đáp án bằng chữ in ra với DO_LO=1, đã xem ghi ở DA_XEM), so chữ với
// sách ở ../OnUp-Book nếu có và với mọi kho khác (không chuỗi 8 từ nào trùng).
// Cuối cùng kiểm tra mức độ và ma trận: mọi câu có lv; ma trận 10 Biết, 8 Hiểu, 7 Vận dụng, đúng chữ chủ đề của kho; Đề 2 chia
// đúng theo ma trận; ô nào cũng đủ câu (6 chủ đề mới của Lịch sử và Địa lí: gấp đôi); câu riêng ở ô có rút câu (câu cũ ở chủ đề mới, câu thêm đúng THEM);
// mỗi kho có ít nhất 3 câu đúng/sai 4 ý, không có câu tự luận; rút thử nhiều lần ra đúng ma trận và gặp đủ các câu riêng; đã làm hết
// hai đề cố định thì ô nào có câu riêng rút câu riêng trước.
// Chạy: node tests/lsdl-tin6-ck1.js → in MATH OK.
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
const H = require("./doc-hinh.js"); // đọc toạ độ, mũi tên, đường đồng mức, lát cắt trong hình của câu thêm (Phiên BS6-hk1-lsdl-b)
const ma = (m) => ({ de1: m + "6-ck1-de1", de2: m + "6-ck1-de2", pool: m + "6-ck1-ngau-nhien" });
const L = ma("lsdl"), G = ma("gdcd"), T = ma("tin"), C = ma("congnghe");
// chủ đề mới của Địa lí Bài 10–15 (đề 1 chưa có): câu ở Đề 2 và câu riêng của đề ngẫu nhiên
const MOI = ["Cấu tạo của Trái Đất", "Nội sinh và ngoại sinh", "Núi lửa và động đất", "Địa hình và khoáng sản", "Lược đồ địa hình, lát cắt", "Lớp vỏ khí, khí áp và gió"];
// câu riêng thêm vào chủ đề ít câu (mã đề ngẫu nhiên → chủ đề|mức → số câu), chỉ ở ô có rút câu
const THEM = {
  // Phiên BS6-9-hk1-tin-congnghe
  [T.pool]: { "Mạng thông tin toàn cầu|1": 3, "Mạng thông tin toàn cầu|3": 2, "Tìm kiếm thông tin trên Internet|3": 6, "Thư điện tử|1": 1, "Thư điện tử|2": 1, "Thư điện tử|3": 1 },
  [C.pool]: { "Thực phẩm và dinh dưỡng|3": 1, "Bữa ăn kết nối yêu thương|2": 2, "Bữa ăn kết nối yêu thương|3": 4 },
  // Phiên BS6-hk1-lsdl-a
  [L.pool]: { "Thời kì nguyên thủy|1": 3, "Thời kì nguyên thủy|2": 3, "Ai Cập và Lưỡng Hà cổ đại|1": 3, "Ai Cập và Lưỡng Hà cổ đại|2": 3, "Ấn Độ cổ đại|1": 7, "Trung Quốc cổ đại|1": 7, "Hy Lạp và La Mã cổ đại|1": 3, "Hy Lạp và La Mã cổ đại|3": 3,
    // Phiên BS6-hk1-lsdl-b (viết sau các câu trên)
    "Bản đồ|3": 7, "Chuyển động của Trái Đất|2": 2, "Chuyển động của Trái Đất|3": 2, "Cấu tạo của Trái Đất|1": 7, "Nội sinh và ngoại sinh|2": 8, "Núi lửa và động đất|3": 8,
    "Địa hình và khoáng sản|1": 3, "Địa hình và khoáng sản|3": 2, "Lược đồ địa hình, lát cắt|3": 8, "Lớp vỏ khí, khí áp và gió|2": 7 },
  [G.pool]: { "Tự lập|3": 2, "Tự nhận thức bản thân|3": 1 }
};

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const laMa = (n) => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, c]) => { while (n >= v) { s += c; n -= v; } return s; }, "");
const tuLaMa = (s) => [...s].reduce((t, c, i) => { const v = { I: 1, V: 5, X: 10 }[c], w = { I: 1, V: 5, X: 10 }[s[i + 1]] || 0; return t + (v < w ? -v : v); }, 0);
const theKi = (nam) => Math.ceil(nam / 100); // năm Công nguyên, hoặc số của năm TCN → thế kỉ (thế kỉ II TCN: năm 200 TCN đến 101 TCN)
// dạng địa hình theo Bài 13 (sách in năm 2026; sách không chia núi thấp, trung bình, cao): bằng phẳng, cao trên 500 m, sườn dốc là
// cao nguyên; bằng phẳng, dưới 200 m là đồng bằng; nhô cao, đỉnh nhọn từ 500 m là núi; đỉnh tròn, sườn thoải là đồi
const dangDiaHinh = ({ cao, bangPhang, suonDoc }) => (bangPhang ? (cao > 500 && suonDoc ? "Cao nguyên" : cao < 200 ? "Đồng bằng" : "?") : cao >= 500 ? "Núi" : "Đồi");
const DON_VI = { bit: 1 / 8, Bit: 1 / 8, byte: 1, Byte: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 }; // theo byte
const dungLuong = (s) => { const m = /(\d+(?:,\d+)?)\s*(byte|KB|MB|GB|TB)\b/.exec(s); assert.ok(m, "không đọc được dung lượng: " + s); return +m[1].replace(",", ".") * DON_VI[m[2]]; };
const lonNhat = (arr, f) => arr.reduce((a, b) => (f(b) > f(a) ? b : a));
const val = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // "2 934" → 2934, "1,6" → 1.6
const tu = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean); // các chữ, giữ dấu
const coCum = (t, c) => (" " + tu(t).join(" ") + " ").includes(" " + tu(c).join(" ") + " "); // các chữ của c đứng liền nhau trong t

/* ---------- hình: lược đồ địa hình ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const trong = (e, x, y) => ((x - e.cx) / e.rx) ** 2 + ((y - e.cy) / e.ry) ** 2; // < 1: bên trong elip, = 1: nằm trên đường
// các đường đồng mức, từ thấp đến cao: số ghi độ cao đặt ở đỉnh elip; đường cao hơn nằm hẳn trong đường thấp hơn, cách đều 100 m
const dongMuc = (svg) => {
  const es = tags(svg, "ellipse").map((e) => ({ cx: +e.cx, cy: +e.cy, rx: +e.rx, ry: +e.ry }));
  texts(svg).filter((t) => /^\d+$/.test(t.t)).forEach((t) => {
    const e = es.filter((e) => Math.hypot(e.cx - t.x, e.cy - e.ry - (t.y - 5)) < 3);
    assert.equal(e.length, 1, "số " + t.t + " cần đặt ở đỉnh đúng một đường đồng mức");
    e[0].h = +t.t;
  });
  assert.ok(es.length >= 3 && es.every((e) => e.h), "đường đồng mức nào cũng cần ghi độ cao");
  es.sort((a, b) => a.h - b.h);
  es.slice(1).forEach((e, i) => {
    assert.equal(e.h - es[i].h, 100, "các đường đồng mức cách đều 100 m");
    for (let k = 0; k < 360; k++) {
      const a = (k * Math.PI) / 180;
      assert.ok(trong(es[i], e.cx + e.rx * Math.cos(a), e.cy + e.ry * Math.sin(a)) < 1, `đường ${e.h} phải nằm trong đường ${es[i].h}`);
    }
  });
  return es;
};
// độ cao của điểm tên chu: chấm tròn màu acc gần chữ đó nhất, nằm trên đúng một đường đồng mức
const doCao = (svg, chu) => {
  const es = dongMuc(svg), t = texts(svg).find((x) => x.t === chu);
  assert.ok(t, "thiếu điểm " + chu);
  const p = tags(svg, "circle").filter((c) => c.fill === "acc").reduce((a, c) => (Math.hypot(c.cx - t.x, c.cy - t.y) < Math.hypot(a.cx - t.x, a.cy - t.y) ? c : a));
  assert.ok(Math.hypot(p.cx - t.x, p.cy - t.y) < 25, "chữ " + chu + " cần đặt sát điểm");
  const on = es.filter((e) => Math.abs(trong(e, +p.cx, +p.cy) - 1) < 0.01);
  assert.equal(on.length, 1, "điểm " + chu + " cần nằm trên đúng một đường đồng mức");
  return on[0].h;
};
// sườn dốc hơn: các elip cùng cy; đo khoảng cách giữa hai đường liền nhau ở mép trái (tây) và mép phải (đông). Mũi tên chỉ hướng
// bắc hướng lên trên nên bên trái là phía tây.
const suonDoc = (svg) => {
  const es = dongMuc(svg), gap = (xs) => xs.slice(1).map((x, i) => Math.abs(x - xs[i]));
  assert.ok(es.every((e) => e.cy === es[0].cy), "các đường đồng mức có tâm cùng độ cao");
  const tay = gap(es.map((e) => e.cx - e.rx)), dong = gap(es.map((e) => e.cx + e.rx));
  const ln = tags(svg, "line")[0], tip = tags(svg, "polygon")[0].points.trim().split(/\s+/).map((p) => p.split(",").map(Number)).reduce((a, p) => (p[1] < a[1] ? p : a));
  assert.ok(+ln.x1 === +ln.x2 && tip[0] === +ln.x1 && tip[1] < Math.min(+ln.y1, +ln.y2) && texts(svg).some((x) => x.t === "Bắc"), "mũi tên chỉ hướng bắc lên trên");
  assert.ok(Math.max(...tay) < Math.min(...dong), "các đường đồng mức ở một sườn phải sát nhau hơn hẳn sườn kia");
  return "phía tây";
};

/* Bảng trong hình của câu thêm theo THEM: đường kẻ ngang cách đều (hàng cao bằng nhau), chữ từ cỡ 13, nằm trong một ô và không tràn
   khỏi ô (ước bề rộng chữ). Trang web (docWeb): không kẻ dọc, chữ sát lề trái cột (cột theo hoành độ chữ của hàng tiêu đề), có địa
   chỉ ở thanh trên và tên trang. Bảng kẻ ô (docBang): có đường dọc, chữ giữa ô. Hàng đầu là tiêu đề chữ đậm. */
const daDoc = new Set(); // hình đã đọc lại bằng code
const rong = (t) => (t["font-weight"] === "700" ? 0.62 : 0.55) * +t["font-size"] * [...t.t].length;
const hangNgang = (svg) => {
  const ys = tags(svg, "line").filter((l) => l.y1 === l.y2).map((l) => +l.y1).sort((a, b) => a - b);
  assert.ok(ys.length >= 3 && ys.every((y, i) => !i || y - ys[i - 1] === ys[1] - ys[0]), "các hàng cao bằng nhau");
  return ys;
};
const xepO = (chu, ys, cotCua, soCot) => {
  const o = Array.from({ length: ys.length - 1 }, () => Array(soCot).fill(""));
  chu.forEach((t) => { const r = ys.findIndex((y, i) => i && +t.y < y && +t.y > ys[i - 1] + 10) - 1, c = cotCua(t); assert.ok(r >= 0 && c >= 0 && o[r][c] === "" && +t["font-size"] >= 13, "mỗi ô một dòng chữ: " + t.t); o[r][c] = t.t; assert.equal(t["font-weight"] === "700", r === 0, "chỉ hàng tiêu đề chữ đậm: " + t.t); });
  assert.ok(o.every((h) => h.every(Boolean)), "bảng không có ô trống");
  return o;
};
const docWeb = (svg) => {
  daDoc.add(svg);
  const ys = hangNgang(svg), TX = texts(svg), trong = TX.filter((t) => +t.y > ys[0]), tren = TX.filter((t) => +t.y <= ys[0]), W = +svg.match(/viewBox="0 0 (\d+)/)[1];
  assert.equal(tren.length, 2, "phía trên bảng là địa chỉ và tên trang");
  const xs = trong.filter((t) => +t.y < ys[1]).map((t) => +t.x).sort((a, b) => a - b), o = xepO(trong, ys, (t) => xs.indexOf(+t.x), xs.length);
  trong.forEach((t) => { const c = xs.indexOf(+t.x), phai = c + 1 < xs.length ? xs[c + 1] : W - 10; assert.ok(+t.x + rong(t) <= phai, "chữ không tràn sang cột bên: " + t.t); });
  const [dc, ten] = tren.sort((a, b) => a.y - b.y); assert.ok(/^[a-z0-9-]+(\.[a-z]+)+$/.test(dc.t) && dc.fill === "muted" && ten["font-weight"] === "700", "địa chỉ trang web ở thanh trên, tên trang chữ đậm");
  return { diaChi: dc.t, ten: ten.t, o };
};
const docBang = (svg) => {
  daDoc.add(svg);
  const ys = hangNgang(svg), xs = tags(svg, "line").filter((l) => l.x1 === l.x2).map((l) => +l.x1).sort((a, b) => a - b), TX = texts(svg);
  TX.forEach((t) => assert.ok(t["text-anchor"] === "middle" && xs.some((x, i) => i && close(+t.x, (x + xs[i - 1]) / 2) && rong(t) <= x - xs[i - 1]), "chữ giữa ô, vừa ô: " + t.t));
  return xepO(TX, ys, (t) => xs.findIndex((x, i) => i && +t.x < x) - 1, xs.length - 1);
};

/* ---------- bảng viết theo sách cho câu nối, sắp xếp, đúng/sai của câu thêm ---------- */
// Tin học 6, tr. 24–27: các nút của trình duyệt; mỗi trang web một địa chỉ, WWW là một dịch vụ trên Internet, một máy cài được nhiều trình duyệt
const NUT_TRINH_DUYET = { "Đang ở trang thứ hai, muốn xem lại trang thứ nhất": "Mũi tên chỉ sang trái", "Vừa lùi về trang thứ nhất, muốn sang lại trang thứ hai": "Mũi tên chỉ sang phải",
  "Muốn tuần sau mở lại trang này mà không phải nhớ địa chỉ": "Ngôi sao" };
const Y_TRANG_WEB = { "Mỗi trang web có một địa chỉ riêng trên Internet.": true, "Internet và World Wide Web là hai tên gọi của cùng một thứ.": false,
  "Muốn dùng trình duyệt khác thì phải gỡ trình duyệt đang có.": false, "Cách dùng các trình duyệt khá giống nhau.": true };
// Tin học 6, tr. 28–31: kết quả là danh sách liên kết kèm tóm tắt; mục Hình ảnh, Video, Tin tức để lọc; trang xếp đầu chưa chắc đúng
const MUC_LOC = { "Học nhảy sạp theo từng động tác": "Video", "Tìm mẫu cánh hoa sen để nhìn và tô màu": "Hình ảnh", "Tìm xem trận bóng tối qua đội nào thắng": "Tin tức" };
const Y_TIM_KIEM = { "Máy tìm kiếm đưa ra các liên kết, muốn đọc cả bài thì phải mở trang.": true, "Trang được xếp đầu danh sách vì ghi đúng năm xây chùa.": false,
  "Hai trang ghi hai năm khác nhau thì nên tìm đọc thêm trang khác.": true, "Đọc dòng tóm tắt dưới mỗi liên kết giúp đoán trang nào nên mở.": true };
// Tin học 6, tr. 33: ưu điểm, nhược điểm của thư điện tử
const UU_NHUOC = { "Thư từ Cà Mau tới Hà Nội chỉ sau vài giây": "Gửi và nhận rất nhanh", "Sáng nào cũng có cả chục quảng cáo không ai cần": "Gây phiền vì có thư rác", "Nháy vào liên kết trong thư lạ, dữ liệu trong máy hỏng hết": "Có thể mang theo virus" };
// Công nghệ 6, tr. 35: chọn món, dự tính lượng, tính tổng năng lượng rồi so với nhu cầu, điều chỉnh, hoàn thiện thực đơn
const LAP_THUC_DON = ["Chọn các món: cơm, cá sốt cà chua, canh bí, dưa hấu", "Dự tính mỗi món cần bao nhiêu gam", "Cộng năng lượng của các món, thấy nhiều hơn mức cả nhà cần", "Bớt lượng cơm và cá cho vừa mức cần", "Chép lại thực đơn đã chỉnh ra giấy"];
// Lịch sử 6 (Phiên BS6-hk1-lsdl-a): năm của sự kiện theo sách, TCN là số âm (tr. 29, 31: trục thời gian Ai Cập, Lưỡng Hà; giữa thế kỉ I TCN lấy năm 50 TCN)
const NAM_SACH = { "Nhà nước Ai Cập ra đời": -3200, "Ha-mu-ra-bi lên ngôi vua": -1792, "Quân Ba Tư đánh chiếm Lưỡng Hà": -539, "Ai Cập bị La Mã thống trị": -50 };
// năm ghi trong ngoặc của một ô: “(khoảng năm 3200 TCN)”, “(năm 539 TCN)”, “(giữa thế kỉ I TCN)” là năm ở giữa thế kỉ
const namGhi = (s) => { let m = /năm (\d+) TCN/.exec(s); if (m) return -m[1]; m = /giữa thế kỉ ([IVX]+) TCN/.exec(s); assert.ok(m, "không đọc được năm: " + s); return -(tuLaMa(m[1]) * 100 - 50); };
// tr. 20: cơ thể Người tinh khôn; tr. 23: dấu tích ở các di chỉ Hoà Bình, Bắc Sơn; tr. 30–33: Ai Cập, Lưỡng Hà
const Y_TINH_KHON = { "Bàn tay nhỏ, các ngón cử động linh hoạt.": true, "Trán cao, mặt phẳng.": true, "Đi lom khom, hai tay gần chạm đất.": false, "Thân hình to lớn, nặng nề hơn chúng ta nhiều.": false };
const DAU_TICH = { "Lưỡi rìu đá nhẵn bóng, sắc cạnh": "Đã biết mài công cụ", "Nhiều xương, răng của gia súc": "Đã nuôi con vật quanh nơi ở", "Hạt của các loại rau, đậu": "Đã bắt đầu biết gieo trồng", "Mảnh nồi bằng đất nung ám khói": "Đã có đồ đựng để đun nấu" };
const Y_AI_CAP = { "Theo lịch của họ, một năm có 12 tháng.": true, "Người Lưỡng Hà nổi tiếng nhất về kĩ thuật ướp xác.": false, "Bánh xe đã xuất hiện từ thời đó.": true, "Tượng Nhân sư được dựng ở Ai Cập.": true,
  "Cả hai đều nằm ở châu Phi.": false, "Thuyền buôn ở cả hai nơi đi lại thuận tiện nhờ có sông.": true, "Ngay từ đầu, mỗi nơi đã là một nước rộng lớn, thống nhất.": false, "Mỗi nơi đều có công trình được xếp vào hàng kì quan thời cổ đại.": true };
// tr. 34–35: tự nhiên Ấn Độ; tr. 41–42: tác phẩm, y học Trung Quốc; tr. 46: đế quốc La Mã; tr. 48: nhân vật Hy Lạp
const VUNG_AN_DO = { "Phía bắc": "Dãy Hi-ma-lay-a cao sừng sững", "Lưu vực sông Ấn": "Khô nóng, rất ít mưa", "Lưu vực sông Hằng": "Mưa nhiều, cây cối xanh tốt", "Miền Trung và miền Nam": "Nhiều núi đá, rừng rậm hiểm trở" };
const TAC_PHAM = { "Kinh Thi": "Những bài thơ, phần nhiều của dân gian", "Hoàng Đế nội kinh": "Kiến thức về chữa bệnh", "Cam thạch tinh kinh": "Ghi chép về bầu trời, các vì sao", "Tả truyện": "Việc lớn của các nước thời trước" };
const Y_THAY_THUOC = { "Bắt mạch để đoán bệnh.": true, "Sắc cây thuốc lấy nước cho người bệnh uống.": true, "Soi kính hiển vi để tìm vi khuẩn.": false, "Châm kim vào cơ thể để chữa bệnh.": true };
const NHAN_VAT = { "Hô-me": "Thơ ca", "Pi-ta-go": "Toán học", "Hê-rô-đốt": "Sử học", "Xô-phốc": "Kịch" };
const Y_LA_MA = { "Mọi người dân trong đế quốc đều nói một thứ tiếng.": false, "Đế quốc có thêm nhiều đồng bằng để trồng trọt.": true, "Lúa mì từ Ai Cập có thể theo thuyền tới kinh đô Rô-ma.": true, "Người La Mã không còn cần đến cảng biển nữa.": false };
// GDCD 6, tr. 25, 28: tập dần từng bước; phát huy điểm mạnh, khắc phục điểm yếu
const NAU_COM = ["Xin bố chỉ cách vo gạo, luộc rau, dùng bếp an toàn", "Làm theo lời bố chỉ, có bố đứng cạnh trông", "Một mình nấu trọn bữa rồi mời cả nhà ăn", "Nghe mọi người nhận xét bữa cơm ấy, ghi lại điều cần sửa"];
const HIEU_MINH = { "Quỳnh biết mình hay quên việc được giao": "Ghi sổ tay, tối nào cũng mở ra xem", "Bách biết mình dễ sao nhãng vì chiếc điện thoại": "Để máy ở phòng khác khi ngồi học bài", "Hà biết mình nói năng lưu loát, thích chỗ đông người": "Nhận dẫn chương trình liên hoan của lớp" };
// Địa lí 6 (Phiên BS6-hk1-lsdl-b). tr. 123–124: mùa theo vĩ độ, ngày – đêm dài ngắn; tr. 129: trạng thái của vật chất ở man-ti, nhân
const Y_MUA = { "Ở Xích đạo, ngày nào ban ngày cũng dài bằng ban đêm.": true, "Vùng gần cực cũng có bốn mùa rõ rệt như ở đới ôn hoà.": false, "Càng về gần hai cực, ban ngày và ban đêm càng gần bằng nhau.": false, "Ở cực Bắc, có nhiều tháng liền Mặt Trời không lặn.": true };
const DAY_LOP = { vỏ: 70, "man-ti": 2900, nhân: 3400 }; // tr. 129: bề dày từng lớp (km; vỏ tính chỗ dày nhất)
const Y_LONG_DAT = { "Man-ti là một biển nước nóng khổng lồ.": false, "Nhân Trái Đất là một khối khí rất nóng.": false, "Nhân Trái Đất chỉ gồm chất lỏng.": false, "Man-ti có phần quánh dẻo, có phần rắn.": true };
// tr. 131–132: hiện tượng do ngoại sinh; dấu vết và nguyên nhân; hai mảng xô vào nhau rồi núi bị bào mòn
const DO_NGOAI_SINH = { "Sau trận động đất, một đoạn bờ biển nhô cao thêm mấy mét.": false, "Dung nham nguội đi, đắp thành ngọn núi hình nón.": false, "Nước mưa hoà tan đá vôi, tạo ra hang động.": true, "Phù sa lắng lại ở cửa sông, lấn dần ra biển.": true };
const DAU_VET = { "Các lớp đá uốn lượn như sóng": "Đá bị nén ép từ hai phía", "Một vết nứt dài, hai bên đất lệch nhau": "Vỏ Trái Đất bị đứt gãy", "Tảng đá giữa sa mạc thót nhỏ ở chân": "Gió cuốn cát mài mòn", "Sườn đồi có rãnh sâu sau mùa mưa": "Nước chảy xói vào đất" };
const NUI_GIA = ["Hai mảng kiến tạo tiến lại gần nhau", "Đất đá ở chỗ giáp nhau bị dồn ép", "Đất đá uốn cong, nhô lên thành núi cao", "Sức nâng yếu đi, mưa gió làm núi thấp dần"];
const TRO_BUI = { "Đeo khẩu trang, kính khi phải ra ngoài.": true, "Đậy kín bể nước và thức ăn.": true, "Đóng cửa sổ, lấy khăn ướt chèn khe cửa.": true, "Hứng nước mưa lúc này để nấu ăn.": false };
// tr. 137: nhóm khoáng sản; tr. 142–145: khối khí theo nơi hình thành, gió Đông cực, tầng bình lưu, trọng lượng của không khí, khí carbonic
const NHOM_KS = { "Than đá": "Năng lượng (nhiên liệu)", "Man-gan": "Kim loại đen", "Chì": "Kim loại màu", "Thạch anh": "Phi kim loại" };
const KHOI_KHI = { "Vùng biển gần Xích đạo": "Nóng và ẩm", "Hoang mạc rộng ở vĩ độ thấp": "Nóng và khô", "Vùng đất liền gần cực": "Lạnh và khô" };
const Y_KHI_QUYEN = { "Gió Tây ôn đới hay đem mưa đến những nơi nó thổi qua.": true, "Ở tầng bình lưu, càng lên cao càng lạnh.": false, "Không khí rất nhẹ nên không có trọng lượng.": false, "Cây xanh chỉ cần oxy, không cần khí carbonic.": false };
const theoBang = (B, ten) => (x) => { assert.ok(x in B, `bảng ${ten} có “${x}”`); return B[x]; };
// máy tìm kiếm (điều đề ghi): chữ có dấu trừ sát trước thì bỏ trang có chữ đó; cụm trong ngoặc kép phải có đủ, liền nhau; chữ khác thì trang phải có
const hien = (tuKhoa, trang) => { const m = /^“([^”]+)”$/.exec(tuKhoa); if (m) return coCum(trang, m[1]);
  return tuKhoa.split(/\s+/).every((t) => (/^-/.test(t) ? !coCum(trang, t.slice(1)) : coCum(trang, t))); };

/* ---------- hình của câu thêm Địa lí (Phiên BS6-hk1-lsdl-b): đọc lại toạ độ (tests/doc-hinh.js) ---------- */
const doc = (svg) => { daDoc.add(svg); return svg; }, tru = (a, b) => [a[0] - b[0], a[1] - b[1]], nghin = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, " ");
const giuaO = (r) => [+r.x + r.width / 2, +r.y + r.height / 2];
// lưới ô vuông cách đều; điểm ở giao điểm của lưới, tên ghi ngay dưới điểm → { tên: [đông, bắc] tính bằng số cạnh ô }
const docLuoi = (svg) => {
  const v = tags(svg, "line").filter((l) => l.stroke === "muted"), deu = (ds) => { const s = [...new Set(ds)].sort((a, b) => a - b); assert.ok(s.length > 4 && s.every((x, i) => !i || close(x - s[i - 1], s[1] - s[0])), "lưới cách đều"); return s; };
  const xs = deu(v.filter((l) => l.x1 === l.x2).map((l) => +l.x1)), ys = deu(v.filter((l) => l.y1 === l.y2).map((l) => +l.y1)), o = xs[1] - xs[0]; assert.ok(close(o, ys[1] - ys[0]) && H.tenHuong(H.huongBac(svg)) === "bắc", "ô vuông, hướng bắc lên trên");
  return Object.fromEntries(H.cham(svg).map((c) => { const p = [(c.tam[0] - xs[0]) / o, (ys[ys.length - 1] - c.tam[1]) / o]; assert.ok(p.every((k) => close(k, Math.round(k))), "điểm ở giao điểm của lưới"); return [H.gan(H.chu(svg), [c.tam[0], c.tam[1] + 21], (t) => t.tam).t, p]; }));
};
// sơ đồ các tuyến đường: ô có tên là nơi, nét dày 5 là đường, số đậm ghi cạnh đường nào là độ dài (km) của đường ấy → danh sách [nơi, nơi, km]
const docTuyen = (svg) => {
  const noi = tags(svg, "rect").filter((r) => r.fill === "acc-soft").map((r) => ({ tam: giuaO(r), ten: H.gan(H.chu(svg).filter((c) => !c.dam), giuaO(r), (c) => c.tam).t })), so = H.chu(svg).filter((c) => c.dam).map((c) => ({ tam: c.tam, km: val(c.t) }));
  const net = tags(svg, "line").filter((l) => l["stroke-width"] === "5").map((l) => ({ tu: [+l.x1, +l.y1], toi: [+l.x2, +l.y2] })).concat(tags(svg, "path").map((p) => { const [a, b, c, d, e, f, g, h] = p.d.match(/-?\d+(?:\.\d+)?/g).map(Number), B = (t) => [[a, c, e, g], [b, d, f, h]].map((q) => (1 - t) ** 3 * q[0] + 3 * t * (1 - t) ** 2 * q[1] + 3 * t * t * (1 - t) * q[2] + t ** 3 * q[3]); return { tu: [a, b], toi: [g, h], diem: Array.from({ length: 41 }, (_, i) => B(i / 40)) }; }));
  const kc = (n, p) => Math.min(...(n.diem || Array.from({ length: 41 }, (_, i) => [n.tu[0] + ((n.toi[0] - n.tu[0]) * i) / 40, n.tu[1] + ((n.toi[1] - n.tu[1]) * i) / 40])).map((v) => H.xa(v, p)));
  assert.equal(so.length, net.length, "mỗi đoạn đường một số"); so.forEach((v) => { const n = net.slice().sort((a, b) => kc(a, v.tam) - kc(b, v.tam)); const [a, b] = [kc(n[0], v.tam), kc(n[1], v.tam)]; assert.ok(a > 8 && a < 21 && b > a + 10 && !n[0].km, `số ${v.km} ghi cạnh đúng một đoạn đường (${a.toFixed(1)}; ${b.toFixed(1)})`); n[0].km = v.km; });
  return net.map((n) => { const [a, b] = [n.tu, n.toi].map((p) => { const t = H.gan(noi, p, (v) => v.tam); assert.ok(H.xa(t.tam, p) < 20, "đường nối tới đúng nơi"); return t.ten; }); return [a, b, n.km]; });
};
const dai = (D, noi) => noi.slice(1).reduce((t, b, i) => { const d = D.filter((v) => v.includes(b) && v.includes(noi[i])); assert.equal(d.length, 1, noi[i] + " – " + b + ": có đường nối thẳng"); return t + d[0][2]; }, 0);
const moiTuyen = (D, a, z, qua = [a]) => (a === z ? [qua] : D.filter((v) => v.includes(a)).map((v) => (v[0] === a ? v[1] : v[0])).filter((b) => !qua.includes(b)).flatMap((b) => moiTuyen(D, b, z, qua.concat(b))));
// lưới kinh tuyến xoè từ cực Bắc: A, B cùng một kinh tuyến chếch, B gần cực hơn → đi theo kinh tuyến về phía cực là hướng bắc
const docQuat = (svg) => {
  const cuc = H.diem(svg, "Cực Bắc"), A = H.diem(svg, "A"), B = H.diem(svg, "B"), kt = tags(svg, "line").map((l) => [+l.x2, +l.y2]), cung = (p, q) => Math.abs((p[0] - cuc[0]) * (q[1] - cuc[1]) - (p[1] - cuc[1]) * (q[0] - cuc[0])) / H.xa(q, cuc) < 1;
  assert.ok(tags(svg, "line").every((l) => +l.x1 === cuc[0] && +l.y1 === cuc[1]) && kt.length >= 4, "kinh tuyến nào cũng xuất phát từ cực"); const k = kt.filter((q) => cung(A, q) && cung(B, q)); assert.ok(k.length === 1 && Math.abs(k[0][0] - cuc[0]) > 40, "A, B cùng ở một kinh tuyến chếch trên hình");
  return H.xa(B, cuc) < H.xa(A, cuc) ? "bắc" : "nam";
};
// Trái Đất và tia sáng: cực Bắc ngả về phía Mặt Trời (tích vô hướng với chiều tia sáng âm) thì bán cầu Bắc là mùa nóng; nửa tối ở phía sau
const docMua = (svg) => {
  const tia = H.muiTen(svg).map(H.vecto), to = tags(svg, "circle").reduce((a, b) => (+b.r > +a.r ? b : a)), tam = [+to.cx, +to.cy], bac = tru(H.diem(svg, "Cực Bắc", 60), tam), nam = tru(H.diem(svg, "Cực Nam", 60), tam), toi = tags(svg, "path")[0].d.match(/-?\d+(?:\.\d+)?/g).map(Number);
  const d = Math.sign(tia[0][0]); assert.ok(tia.length >= 3 && tia.every((t) => t[0] * d > 0 && close(t[1], 0)) && toi[0] === tam[0] && toi[6] === (d > 0 ? 1 : 0), "tia sáng song song từ một phía, nửa bên kia tối"); assert.ok(close(bac[0] + nam[0], 0) && close(bac[1] + nam[1], 0) && Math.abs(Math.atan2(Math.abs(bac[0]), -bac[1]) * 57.2958 - 23.45) < 0.5, "trục đi qua tâm, nghiêng 23,5°");
  return bac[0] * d < 0 ? "nóng" : "lạnh";
};
// mặt cắt hai mảng: mũi tên nằm trên mảng nào thì là chiều đi của mảng ấy
const docMang = (svg) => { const o = tags(svg, "rect").filter((r) => r.fill === "surface").sort((a, b) => a.x - b.x), m = H.muiTen(svg).map((v) => ({ x: (v.tu[0] + v.toi[0]) / 2, d: H.vecto(v)[0] })).sort((a, b) => a.x - b.x), hoi = H.nhan(svg, "?").x;
  assert.ok(o.length === 2 && m.length === 2 && m.every((v, i) => v.x > +o[i].x && v.x < +o[i].x + +o[i].width) && hoi > +o[0].x + +o[0].width && hoi < +o[1].x, "mỗi mảng một mũi tên, dấu hỏi ở giữa hai mảng"); return m[0].d < 0 && m[1].d > 0 ? "tách xa" : m[0].d > 0 && m[1].d < 0 ? "xô vào" : "?"; };
// khoảng cách từ mỗi thành phố tới chỗ hai mảng giáp nhau
const xaRanh = (svg) => { const g = H.phan(tags(svg, "polyline")[0].points), kc = (p) => Math.min(...g.slice(1).map((b, i) => { const a = g[i], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / H.xa(a, b) ** 2)); return H.xa(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); })); return Object.fromEntries(H.chu(svg).filter((c) => /^[A-Z]$/.test(c.t)).map((c) => [c.t, kc(H.diem(svg, c.t))])); };
// khoảng cách từ mỗi thành phố tới sông (đường cong đầu tiên của hình, gồm các đoạn Bê-di-ê bậc ba; đường thứ hai ở chú giải)
const xaSong = (svg) => { const v = tags(svg, "path")[0].d.replace(/S/g, "S ").match(/[MCS]|-?\d+(?:\.\d+)?/g), p = []; let i = 1, a = [+v[i++], +v[i++]], c2 = null; while (i < v.length) { const l = v[i++], so = (k) => v.slice(i, (i += k)).map(Number), n = so(l === "C" ? 6 : 4), b1 = l === "C" ? n.slice(0, 2) : [2 * a[0] - c2[0], 2 * a[1] - c2[1]], [b2, b] = [n.slice(-4, -2), n.slice(-2)]; for (let k = 0; k <= 20; k++) { const t = k / 20, u = 1 - t; p.push([0, 1].map((j) => u ** 3 * a[j] + 3 * t * u * u * b1[j] + 3 * t * t * u * b2[j] + t ** 3 * b[j])); } a = b; c2 = b2; }
  return Object.fromEntries(H.chu(svg).filter((c) => /^[A-Z]$/.test(c.t)).map((c) => [c.t, Math.min(...p.map((q) => H.xa(q, H.diem(svg, c.t))))])); };
// suối: đường đồng mức là polyline, số ghi ở đầu trên; P, Q nằm trên đường nào
const docSuoi = (svg) => { const d = tags(svg, "polyline").map((p) => H.phan(p.points)).map((g) => ({ g, h: +H.gan(H.chu(svg).filter((c) => /^\d+$/.test(c.t)), g[0], (c) => c.tam).t })).sort((a, b) => a.g[0][0] - b.g[0][0]); assert.ok(d.length >= 3 && d.every((v, i) => !i || v.h - d[i - 1].h === d[1].h - d[0].h), "các đường cách đều một mức");
  const suoi = tags(svg, "line").filter((l) => l.stroke === "acc")[0], cao = (t) => { const p = H.diem(svg, t), o = d.filter((v) => Math.min(...v.g.slice(1).map((b, i) => { const a = v.g[i], k = (p[1] - a[1]) / (b[1] - a[1]); return k < -0.1 || k > 1.1 ? 99 : Math.abs(a[0] + k * (b[0] - a[0]) - p[0]); })) < 1.5); assert.ok(o.length === 1 && p[1] === +suoi.y1, `điểm ${t} ở trên suối và trên một đường đồng mức`); return { p, h: o[0].h }; };
  return { P: cao("P"), Q: cao("Q"), bac: H.huongBac(svg) }; };
// khí áp ở hai nơi (số ghi dưới điểm): gió thổi từ nơi khí áp cao sang nơi khí áp thấp, tên gió là hướng của nơi gió thổi tới
const docGio = (svg) => { const n = ["M", "N"].map((t) => { const p = H.diem(svg, t), so = H.gan(H.chu(svg).filter((c) => / mb$/.test(c.t)), p, (c) => c.tam); assert.ok(H.xa(so.tam, p) < 30, "số khí áp ghi ngay dưới điểm " + t); return { t, p, mb: val(so.t.replace(" mb", "")) }; }).sort((a, b) => b.mb - a.mb), h = H.tenHuong(tru(n[0].p, n[1].p), H.huongBac(svg)); assert.ok(n[0].mb - n[1].mb >= 5, "khí áp hai nơi chênh nhau rõ"); return `Gió ${h}, thổi từ ${n[0].t} sang ${n[1].t}`; };
// khí áp kế: vạch chia đều trên cung, số ghi ở vạch cách một; kim chỉ đúng vào một vạch
const docKimKA = (svg) => { const to = tags(svg, "circle").reduce((a, b) => (+b.r > +a.r ? b : a)), tam = [+to.cx, +to.cy], g = (p) => (Math.atan2(p[0] - tam[0], tam[1] - p[1]) * 180) / Math.PI, kim = H.muiTen(svg)[0], v = tags(svg, "line").filter((l) => l.stroke === "ink").map((l) => g([+l.x1, +l.y1])).sort((a, b) => a - b);
  const so = H.chu(svg).filter((c) => /^[\d ]+$/.test(c.t)).map((c) => ({ i: v.reduce((a, b, i) => (Math.abs(b - g(c.tam)) < Math.abs(v[a] - g(c.tam)) ? i : a), 0), h: val(c.t), lech: Math.min(...v.map((b) => Math.abs(b - g(c.tam)))) })).sort((a, b) => a.i - b.i), buoc = (so[1].h - so[0].h) / (so[1].i - so[0].i);
  assert.ok(v.every((x, i) => !i || Math.abs(x - v[i - 1] - (v[1] - v[0])) < 0.5) && so.every((c) => c.lech < 4 && c.h === so[0].h + (c.i - so[0].i) * buoc), "vạch chia đều, số ghi đúng vạch"); const k = v.findIndex((x) => Math.abs(x - g(kim.toi)) < 0.6); assert.ok(k >= 0 && H.xa(kim.tu, tam) < 1, "kim từ tâm chỉ đúng một vạch"); return { mb: so[0].h + (k - so[0].i) * buoc, buoc }; };

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans[0], ans hoặc o[0]); more(q): kiểm tra thêm. */
const CHECKS = [
  // Lịch sử và Địa lí
  { id: L.de1, has: "Năm 2026 thuộc thế kỉ nào", right: () => "Thế kỉ " + laMa(theKi(2026)) },
  { id: L.de1, has: "Từ năm 1010 đến năm 2026", right: () => String(2026 - 1010) },
  { id: L.de1, has: "tỉ lệ 1 : 100 000, đoạn thẳng dài 5 cm", right: () => String((5 * 100000) / 100000) }, // cm → km: chia 100 000
  { id: L.de1, has: "Trái Đất tự quay một vòng quanh trục hết khoảng", right: () => "24" },
  { id: L.de2, has: "Năm 179 TCN thuộc thế kỉ nào", right: () => "Thế kỉ " + laMa(theKi(179)) + " TCN", more: (q) => assert.ok(q.x.includes("từ năm 200 TCN đến năm 101 TCN")) },
  { id: L.de2, has: "Từ năm 500 TCN đến năm 100 TCN", right: () => 500 - 100 },
  { id: L.de2, has: "kim giờ chỉ đúng số IX, kim phút chỉ số XII", right: () => tuLaMa("IX") },
  { id: L.de2, has: "tỉ lệ 1 : 500 000, quãng đường", right: (q) => { assert.ok(q.q.includes("dài 6 cm") && q.unit === "km"); return (6 * 500000) / 100000; } },
  { id: L.de2, has: "Hệ Mặt Trời gồm Mặt Trời và ___ hành tinh", right: () => "8" },
  { id: L.de2, has: "Hà Nội ở khu vực giờ số 7, Tô-ky-ô (Nhật Bản) ở khu vực giờ số 9", right: (q) => { assert.ok(q.q.includes("là 8 giờ sáng")); return 8 + (9 - 7); } },
  { id: L.de2, has: "Đỉnh núi X cao 1 500 m", right: (q) => { assert.ok(q.q.includes("độ cao 400 m")); return 1500 - 400; } },
  { id: L.de2, has: "Điểm A cao hơn điểm B bao nhiêu mét", right: (q) => { const [a, b] = [doCao(q.svg, "A"), doCao(q.svg, "B")]; assert.ok(q.x.includes(`đồng mức ${a} m`) && q.x.includes(`đồng mức ${b} m`)); return a - b; } },
  { id: L.pool, has: "Bạn Hà đi tham quan một vùng đất rộng", right: (q) => { const m = /cao khoảng ([\d ]+) m so với mực nước biển/.exec(q.q); assert.ok(m, "đề ghi độ cao");
    return dangDiaHinh({ cao: +m[1].replace(/ /g, ""), bangPhang: q.q.includes("tương đối bằng phẳng"), suonDoc: q.q.includes("sườn dốc dựng đứng") }); } },
  { id: L.pool, has: "sườn nào của ngọn núi dốc hơn", right: (q) => { assert.ok(q.o[0].startsWith("Sườn " + suonDoc(q.svg) + ", vì các đường đồng mức ở đó gần nhau hơn")); return q.o[0]; } },
  // Tin học
  { id: T.de1, has: "1 byte = ___ bit", right: () => String(DON_VI.byte / DON_VI.bit) },
  { id: T.de1, has: "đơn vị nào lớn nhất", right: (q) => lonNhat(q.o, (o) => DON_VI[/\((\w+)\)/.exec(o)[1]]) },
  { id: T.de1, has: "máy ghi âm có bộ nhớ còn trống 8 GB", right: (q) => { const n = (8 * DON_VI.GB) / (4 * DON_VI.MB); assert.equal(n, 2048); return lonNhat(q.o, (o) => -Math.abs(+o.replace(/\D/g, "") - n)); } },
  { id: T.de2, has: "Đơn vị nhỏ nhất dùng để đo dung lượng", right: (q) => lonNhat(q.o, (o) => -DON_VI[(/\((\w+)\)/.exec(o) || [0, o])[1]]) },
  { id: T.de2, has: "Thiết bị lưu trữ nào sau đây có dung lượng lớn nhất", right: (q) => lonNhat(q.o, dungLuong) },
  { id: T.de2, has: "Một tệp bài hát có dung lượng 1,5 MB", right: (q) => { assert.equal(q.unit, "KB"); return (1.5 * DON_VI.MB) / DON_VI.KB; } },
  { id: T.de2, has: "Ổ đĩa của máy tính còn trống 4 GB", right: (q) => { assert.ok(q.q.includes("512 MB")); return Math.floor((4 * DON_VI.GB) / (512 * DON_VI.MB)); } },
  // Công nghệ
  { id: C.de1, has: "0,5 kg thịt giá 130 000 đồng/kg", right: () => String(0.5 * 130000 + 10000 + 4 * 4000) },
  { id: C.de2, has: "Mẹ đưa An 100 000 đồng đi chợ", right: () => 100000 - (0.2 * 250000 + 2 * 6000 + 1 * 20000) },
  { id: C.de2, has: "nấu món thịt kho cho 6 người", right: () => 0.15 * 6 },
  // Lịch sử và Địa lí: câu thêm theo THEM (Phiên BS6-hk1-lsdl-a)
  { id: L.pool, has: "Người tinh khôn có những đặc điểm cơ thể nào", right: (q) => q.o.map(theoBang(Y_TINH_KHON, "Y_TINH_KHON")) },
  { id: L.pool, has: "Ở nơi Người tinh khôn từng sinh sống", right: (q) => q.l.map(theoBang(DAU_TICH, "DAU_TICH")) },
  { id: L.pool, has: "Mỗi ý sau về thành tựu của người Ai Cập", right: (q) => q.o.map(theoBang(Y_AI_CAP, "Y_AI_CAP")) },
  { id: L.pool, has: "bắt đầu từ sự kiện xưa nhất", right: (q) => { q.o.forEach((o) => assert.equal(namGhi(o), theoBang(NAM_SACH, "NAM_SACH")(o.replace(/ \(.*\)$/, "")), "năm ghi trong ô đúng sách: " + o));
    assert.ok(q.x.includes(q.o.slice().sort((a, b) => namGhi(a) - namGhi(b)).slice(0, 3).map((o) => -namGhi(o)).join(", ").replace(/, (\d+)$/, " rồi $1")) && q.x.includes("Thế kỉ I TCN ở sát đầu Công nguyên"), "lời giải ghi các năm theo đúng thứ tự");
    return q.o.slice().sort((a, b) => namGhi(a) - namGhi(b)); } },
  { id: L.pool, has: "Thu so sánh Ai Cập với Lưỡng Hà", right: (q) => q.o.map(theoBang(Y_AI_CAP, "Y_AI_CAP")) },
  { id: L.pool, has: "Nối mỗi vùng của Ấn Độ với đặc điểm tự nhiên", right: (q) => q.l.map(theoBang(VUNG_AN_DO, "VUNG_AN_DO")) },
  { id: L.pool, has: "Khoảng thế kỉ VII TCN, ở Ấn Độ xuất hiện chữ", right: () => "Phạn" }, // tr. 36
  { id: L.pool, has: "Nối mỗi tác phẩm của Trung Quốc thời cổ đại", right: (q) => q.l.map(theoBang(TAC_PHAM, "TAC_PHAM")) },
  { id: L.pool, has: "Thầy thuốc Trung Quốc thời cổ đại", right: (q) => q.o.map(theoBang(Y_THAY_THUOC, "Y_THAY_THUOC")) },
  { id: L.pool, has: "Nối mỗi nhân vật của Hy Lạp cổ đại", right: (q) => q.l.map(theoBang(NHAN_VAT, "NHAN_VAT")) },
  { id: L.pool, has: "Các chữ cái A, B, C mà bạn viết hằng ngày", right: () => "La-tinh" }, // tr. 48
  { id: L.pool, has: "tục bỏ phiếu bằng vỏ sò", right: (q) => { const han = +/trong (\d+) năm\b/.exec(q.q)[1], di = +/vào năm (\d+) TCN/.exec(q.q)[1]; assert.ok(q.unit === "TCN" && han === 10, "hạn 10 năm như sách (tr. 47)");
    assert.ok(q.x.includes(`${di} − ${han} = ${di - han}`) && q.x.includes(`năm ${di + han} TCN`), "lời giải tính đúng, nêu lỗi hay gặp là cộng"); return di - han; } }, // trước Công nguyên: năm sau có số nhỏ hơn
  { id: L.pool, has: "đế quốc La Mã trải trên ba châu lục", right: (q) => q.o.map(theoBang(Y_LA_MA, "Y_LA_MA")) },
  // Lịch sử và Địa lí: câu thêm theo THEM (Phiên BS6-hk1-lsdl-b, Địa lí Bài 2–4, 8, 10–15)
  { id: L.pool, has: "Sơn đặt một sợi chỉ men theo con đường", right: (q) => { const tl = val(/tỉ lệ 1 : ([\d ]+)\./.exec(q.q)[1]), cm = +/được (\d+) cm/.exec(q.q)[1], km = (cm * tl) / 100000; assert.ok(q.unit === "km" && q.x.includes(`${cm} × ${String(tl / 100000).replace(".", ",")} = ${String(km).replace(".", ",")} (km)`), "lời giải tính đúng"); return km; } },
  { id: L.pool, has: "Hoa muốn vẽ cả khu rừng lên tờ giấy", right: (q) => { const [a, b] = /dài (\d+) km, rộng (\d+) km/.exec(q.q).slice(1).map(Number), [c, d] = /dài (\d+) cm, rộng (\d+) cm/.exec(q.q).slice(1).map(Number), can = Math.max((a * 100000) / c, (b * 100000) / d), duoc = q.o.filter((o) => val(o.split(":")[1]) >= can); assert.ok(duoc.length >= 2 && q.o.some((o) => val(o.split(":")[1]) < can) && q.x.includes(`${nghin(a * 100000)} : ${c} = ${nghin((a * 100000) / c)} lần`), "có tỉ lệ làm tràn giấy, có tỉ lệ vẽ nhỏ hơn"); return duoc.reduce((x, y) => (val(y.split(":")[1]) < val(x.split(":")[1]) ? y : x)); } }, // vừa giấy mà hình to nhất
  { id: L.pool, has: "hình con kênh ấy dài bao nhiêu xăng-ti-mét", right: (q) => { const [m, n] = [...q.q.matchAll(/tỉ lệ 1 : ([\d ]+)\)/g)].map((v) => val(v[1])), cm = +/dài (\d+) cm/.exec(q.q)[1], kq = (cm * m) / n; assert.ok(q.unit === "cm" && q.x.includes(`${nghin(n)} : ${nghin(m)} = ${n / m}`) && q.x.includes(`${cm} : ${n / m} = ${kq} (cm)`), "lời giải tính đúng"); return kq; } },
  { id: L.pool, has: "mỗi cạnh ô ứng với 1 km ngoài thực tế", right: (q) => { const D = docLuoi(doc(q.svg)), h = (a, b) => H.tenHuong([D[a][0] - D[b][0], D[b][1] - D[a][1]]), kc = (a, b) => H.xa(D[a], D[b]); // a ở phía nào của b (trục bắc của lưới hướng lên)
    return q.o.map(theoBang({ "Chợ ở phía đông bắc của trường học.": h("Chợ", "Trường học") === "đông bắc", "Công viên ở phía bắc của trường học.": h("Công viên", "Trường học") === "bắc", "Theo đường chim bay, nhà ga cách trường học 3 km.": kc("Nhà ga", "Trường học") === 3, "Đi thẳng từ nhà ga tới trường học rồi tới công viên thì dài 6 km.": kc("Nhà ga", "Trường học") + kc("Trường học", "Công viên") === 6 }, "lưới ô vuông")); } },
  { id: L.pool, has: "dọc đường phải ghé hiệu sách mua bút", right: (q) => { const D = docTuyen(doc(q.svg)), ten = (o) => o.split(" – ").map((t) => t[0].toUpperCase() + t.slice(1)), xep = (ds) => ds.slice().sort((a, b) => dai(D, a) - dai(D, b)), moi = moiTuyen(D, "Nhà Lan", "Thư viện"), ghe = xep(moi.filter((t) => t.includes("Hiệu sách"))), km = (t) => String(Math.round(dai(D, t) * 10) / 10).replace(".", ",");
    assert.ok(!xep(moi)[0].includes("Hiệu sách") && dai(D, ghe[1]) - dai(D, ghe[0]) > 0.05, "tuyến ngắn nhất không có hiệu sách; trong các tuyến có hiệu sách chỉ một tuyến ngắn nhất"); q.o.forEach((o) => dai(D, ten(o))); assert.ok(q.x.includes(`= ${km(ten(q.o[1]))} (km)`) && q.x.includes(`= ${km(ghe[0])} (km)`), "lời giải tính đúng"); return q.o.find((o) => JSON.stringify(ten(o)) === JSON.stringify(ghe[0])); } },
  { id: L.pool, has: "các kinh tuyến xoè ra từ cực Bắc", right: (q) => `Đúng hướng ${docQuat(doc(q.svg))}` },
  { id: L.pool, has: "Mỗi ý sau về mùa và độ dài ngày, đêm", right: (q) => q.o.map(theoBang(Y_MUA, "Y_MUA")) },
  { id: L.pool, has: "Cứ bốn năm, tháng 2 lại có một lần dài 29 ngày", right: (q) => { const [, ng, g] = /hết (\d+) ngày (\d+) giờ/.exec(q.x).map(Number); assert.ok(ng === 365 && g * 4 === 24, "bốn lần 6 giờ là một ngày"); return `Mỗi năm dư ra ${g} giờ, bốn năm dồn lại được một ngày`; } }, // tr. 122
  { id: L.pool, has: "Hình vẽ Trái Đất vào một ngày trong năm", right: (q) => { const m = docMua(doc(q.svg)); return m === "lạnh" ? "Mùa lạnh, vì cực Bắc ngả ra xa Mặt Trời" : "Mùa nóng, vì cực Bắc ngả về phía Mặt Trời"; } },
  { id: L.pool, has: "An sinh ngày 29 tháng 2 năm 2016", right: (q) => { const den = +/đến hết năm (\d+)/.exec(q.q)[1], ds = []; for (let y = 2017; y <= den; y++) if (new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1) ds.push(y); assert.ok(q.unit === "lần" && q.x.includes(ds.join(", ")) && q.x.includes(String(ds[ds.length - 1] + 4)), "lời giải ghi đúng các năm nhuận"); return ds.length; } },
  { id: L.pool, has: "Mỗi ý sau về vật chất trong lòng Trái Đất", right: (q) => q.o.map(theoBang(Y_LONG_DAT, "Y_LONG_DAT")) },
  { id: L.pool, has: "Lớp man-ti của Trái Đất dày khoảng", right: () => `${nghin(DAY_LOP["man-ti"])} km`, more: (q) => assert.ok(q.x.includes("hai ngày hai đêm") && Math.round(DAY_LOP["man-ti"] / +/ô tô (\d+) km một giờ/.exec(q.x)[1] / 24) === 2, "lời giải tính đúng") },
  { id: L.pool, has: "nhân là lớp dày nhất", right: (q) => { const d = DAY_LOP, tong = d.vỏ + d["man-ti"] + d.nhân; assert.ok(q.x.includes("hơn nửa quãng đường") && d.nhân / tong > 0.5 && d.nhân / tong < 0.6, "lời giải tính đúng"); return Object.values(d).every((v) => v <= d.nhân); } },
  { id: L.pool, has: "Mỗi hiện tượng sau là do ngoại sinh", right: (q) => q.o.map(theoBang(DO_NGOAI_SINH, "DO_NGOAI_SINH")) },
  { id: L.pool, has: "mỗi năm đỉnh núi P được nâng lên", right: (q) => { const [n, m] = [/nâng lên khoảng (\d+) mm/, /bào mòn khoảng (\d+) mm/].map((r) => +r.exec(q.q)[1]); assert.ok(q.x.includes(`cao thêm ${n - m} mm`), "lời giải tính đúng"); return n > m ? "P vẫn cao dần lên vì nội sinh đang mạnh hơn" : n < m ? "P thấp dần đi vì ngoại sinh đang mạnh hơn" : "P giữ nguyên độ cao vì nội sinh, ngoại sinh bù nhau"; } },
  { id: L.pool, has: "Nối mỗi dấu vết với nguyên nhân", right: (q) => q.l.map(theoBang(DAU_VET, "DAU_VET")) },
  { id: L.pool, has: "Một dãy núi mọc lên rồi thay đổi", right: () => NUI_GIA },
  { id: L.pool, has: "hai mảng kiến tạo nhìn từ bên cạnh", right: (q) => ({ "tách xa": "Mặt đất nứt ra, mac-ma từ dưới sâu trào lên", "xô vào": "Đất đá bị dồn ép, uốn lên thành núi cao" })[docMang(doc(q.svg))] },
  { id: L.pool, has: "động đất mạnh 5,3 độ Rich-te", right: (q) => { const [td, ...h] = docBang(doc(q.svg)), d = val(/mạnh ([\d,]+) độ/.exec(q.q)[1]), muc = (t) => { const r = h.filter((v) => new RegExp(t).test(v[1])); assert.equal(r.length, 1); return val(r[0][0].split(" – ")[0]); }, o = h.filter((v) => { const [a, b] = v[0].split(" – ").map(val); return d >= a && d <= b; }); assert.ok(td[0] === "Độ Rich-te" && o.length === 1 && h.every((v, i) => !i || close(val(v[0].split(" – ")[0]) - val(h[i - 1][0].split(" – ")[1]), 0.1)), "các mức liền nhau, số độ của bản tin ở đúng một mức");
    return [d >= muc("ngôi nhà bị đổ"), d >= muc("Tường nứt"), d < muc("Đèn, quạt treo"), d >= muc("Đường sá")]; } }, // ý c: đèn, quạt “vẫn đứng yên”
  { id: L.pool, has: "Cần cảnh báo cho người dân sống quanh núi nào", right: (q) => { const [td, ...h] = docBang(doc(q.svg)), that = (v) => [v[1], v[3]].filter((x) => x === "Có").length, du = h.filter((v) => that(v) === 2); assert.deepEqual(td, ["Núi", "Rung nhẹ", "Mây mù", "Khí bốc lên"]); assert.ok(du.length === 1 && du[0][2] === "Không" && h.filter((v) => v !== du[0]).every((v) => v[2] === "Có" && that(v) < 2), "một núi đủ hai dấu hiệu (tr. 133); các núi khác thiếu dấu hiệu, có mây mù để gây nhiễu"); return "Núi " + du[0][0]; } },
  { id: L.pool, has: "xây nhà chịu được động đất", right: (q) => { const d = Object.entries(xaRanh(doc(q.svg))).sort((a, b) => a[1] - b[1]); assert.ok(d.length === 4 && d[0][1] < 30 && d[1][1] > 70, "một thành phố sát chỗ giáp nhau, ba thành phố ở xa"); const song = xaSong(q.svg); assert.ok(song.P < 24 && Object.keys(song).every((t) => t === "P" || song[t] > 60), "chỉ P ở sát sông"); return "Thành phố " + d[0][0]; } },
  { id: L.pool, has: "Tro bụi tới thành phố lúc mấy giờ", right: (q) => { const g = +/phun lúc (\d+) giờ/.exec(q.q)[1], km = +/cách đó (\d+) km/.exec(q.q)[1], v = +/mỗi giờ đi được (\d+) km/.exec(q.q)[1]; assert.ok(q.unit === "giờ" && q.x.includes(`${km} : ${v} = ${km / v} (giờ)`) && q.x.includes(`${g} + ${km / v} = ${g + km / v} (giờ)`), "lời giải tính đúng"); return g + km / v; } },
  { id: L.pool, has: "Tro bụi từ một núi lửa ở xa đang rơi xuống", right: (q) => q.o.map(theoBang(TRO_BUI, "TRO_BUI")) },
  { id: L.pool, has: "Nối mỗi khoáng sản với nhóm của nó", right: (q) => q.l.map(theoBang(NHOM_KS, "NHOM_KS")) },
  { id: L.pool, has: "Đó là đồi hay núi", right: (q) => { const [a, b] = [...q.q.matchAll(/ở độ cao (\d+) m/g)].map((m) => +m[1]), hon = a - b; assert.ok(a >= 500 && hon <= 200 && q.q.includes("đỉnh tròn, sườn thoải") && q.x.includes(`${a} − ${b} = ${hon} (m)`), "đồi theo sách (tr. 135): đỉnh tròn, sườn thoải, cao hơn xung quanh không quá 200 m, dù đỉnh cao trên 500 m"); return `Đồi, vì chỉ cao hơn xung quanh ${hon} m`; } },
  { id: L.pool, has: "Một mỏ than còn", right: (q) => { const t = +/còn (\d+) triệu tấn/.exec(q.q)[1], a = +/lấy lên (\d+) triệu tấn/.exec(q.q)[1], b = +/chỉ lấy (\d+) triệu tấn/.exec(q.q)[1]; assert.ok(q.unit === "năm" && q.x.includes(`${t} : ${a} = ${t / a} (năm)`) && q.x.includes(`${t} : ${b} = ${t / b} (năm)`) && q.x.includes(`${t / b} − ${t / a} = ${t / b - t / a} (năm)`), "lời giải tính đúng"); return t / b - t / a; } },
  { id: L.pool, has: "chỉ hai đường đồng mức có ghi độ cao", right: (q) => { const e = H.dongMuc(doc(q.svg)), n = e.length - 1; assert.ok(e.every((v, i) => !i || v.cha === e[i - 1]) && e.every((v, i) => (v.h !== null) === (i === 0 || i === n)) && q.x.includes(`có ${n} khoảng: (${e[n].h} − ${e[0].h}) : ${n} = `), "các đường lồng nhau, chỉ đường ngoài cùng và trong cùng ghi số"); return (e[n].h - e[0].h) / n; } },
  { id: L.pool, has: "tam giác là đỉnh núi", right: (q) => { const s = doc(q.svg), d = H.phan(tags(s, "polygon")[0].points), [a, b] = H.khoangCao(H.dongMuc(s, 100), [d[0][0], (d[0][1] + d[1][1]) / 2], 100); return `Trên ${nghin(a)} m, dưới ${nghin(b)} m`; } },
  { id: L.pool, has: "Cần dựng một trạm quan sát", right: (q) => { const C = H.latCat(doc(q.svg)), cao = +/cao trên (\d+) m/.exec(q.q)[1], km = +/không quá (\d+) km/.exec(q.q)[1], d = q.o.map((o) => o.slice(-1)).map((t) => [t, ...C.diem(t)]), duoc = d.filter((v) => v[1] <= km && v[2] > cao), n = duoc[0];
    assert.ok(duoc.length === 1 && d.some((v) => v[1] <= km && v[2] <= cao) && d.some((v) => v[1] > km && v[2] > cao) && d.every((v) => Math.abs(v[1] - km) > 2 && Math.abs(v[2] - cao) > 100) && q.x.includes(`${n[0]} cao ${n[2]} m, cách bờ biển ${n[1]} km`), "một điểm đạt cả hai yêu cầu, có điểm chỉ đạt một"); return "Điểm " + n[0]; } },
  { id: L.pool, has: "đỉnh núi cao hơn mặt hồ bao nhiêu mét", right: (q) => { const s = doc(q.svg), C = H.latCat(s), dinh = C.mat.reduce((a, b) => (b[1] < a[1] ? b : a)), ho = tags(s, "line").filter((l) => l.stroke === "acc")[0], [a, b] = [C.lam(C.m(dinh[1]), 10), C.lam(C.m(+ho.y1), 10)];
    assert.ok(ho.y1 === ho.y2 && [+ho.x1, +ho.x2].every((x) => Math.abs(C.caoTai(x) - b) < 12) && C.caoTai((+ho.x1 + +ho.x2) / 2) < b && H.xa(H.nhan(s, "Đỉnh núi").tam, dinh) < 60 && H.nhan(s, "Mặt hồ").x > +ho.x1 && H.nhan(s, "Mặt hồ").x < +ho.x2 && [a, b].every((v) => v % 300 === 0) && q.x.includes(`${nghin(a)} − ${nghin(b)} = ${nghin(a - b)} (m)`), "mặt hồ nằm ngang giữa hai bờ, đọc được ngay ở vạch của trục"); return a - b; } },
  { id: L.pool, has: "Đoạn nào dốc nhất", right: (q) => { const C = H.latCat(doc(q.svg)), T = ["M", "N", "P", "Q", "R"].map((t) => [t, ...C.diem(t)]), d = T.slice(1).map((b, i) => ({ t: T[i][0] + b[0], len: b[2] - T[i][2], km: b[1] - T[i][1] })), x = d.slice().sort((a, b) => b.len / b.km - a.len / a.km); assert.deepEqual(q.o.map((o) => o.slice(-2)).sort(), d.map((v) => v.t).sort());
    assert.ok(x[0].len / x[0].km > 2 * (x[1].len / x[1].km) && d[0].len === d[1].len && q.x.includes(`đều lên cao thêm ${d[0].len} m, nhưng MN trải dài ${d[0].km} km còn NP chỉ dài ${d[1].km} km`) && d[2].len === 0 && q.x.includes(`QR lên ${d[3].len} m trong ${d[3].km} km`), "lời giải ghi đúng số đọc trên hình"); return "Đoạn " + x[0].t; } },
  { id: L.pool, has: "Trên lược đồ này có hai đỉnh X và Y", right: (q) => { const s = doc(q.svg), e = H.dongMuc(s, 100), X = H.nhan(s, "X").tam, Y = H.nhan(s, "Y").tam, C = H.diem(s, "C"), k = (p) => H.khoangCao(e, p, 100); assert.ok(k(X)[0] >= k(Y)[1], "hai đỉnh so được với nhau");
    return q.o.map(theoBang({ "Đỉnh Y cao hơn đỉnh X.": k(Y)[0] >= k(X)[1], "Điểm C cao trên 200 m.": k(C)[0] >= 200, "Từ C leo lên đỉnh X phải cắt qua hai đường đồng mức.": H.soLanCat(e, C, X) === 2, "Đỉnh X cao chưa tới 300 m.": k(X)[1] <= 300 }, "hai đỉnh")); } },
  { id: L.pool, has: "Dự báo nước lũ sẽ dâng tới độ cao", right: (q) => { const s = doc(q.svg), e = H.dongMuc(s, 100), lu = +/độ cao (\d+) m/.exec(q.q)[1], kho = q.o.filter((o) => H.khoangCao(e, H.diem(s, o.slice(-1)), 100)[0] >= lu); assert.equal(kho.length, 1, "chỉ một điểm không ngập"); return kho[0]; } },
  { id: L.pool, has: "Nước suối chảy theo chiều nào", right: (q) => { const { P, Q, bac } = docSuoi(doc(q.svg)), [a, b] = P.h > Q.h ? ["P", "Q"] : ["Q", "P"], v = { P, Q }; assert.ok(q.x.includes(`Q ở độ cao ${Q.h} m, P chỉ ở ${P.h} m`)); return `Từ ${a} sang ${b}, về hướng ${H.tenHuong(tru(v[b].p, v[a].p), bac)}`; } },
  { id: L.pool, has: "Nối nơi hình thành với tính chất của khối khí", right: (q) => q.l.map(theoBang(KHOI_KHI, "KHOI_KHI")) },
  { id: L.pool, has: "Bản tin thời tiết báo hôm nay có gió", right: (q) => { const doi = { "đông bắc": "tây nam", "tây nam": "đông bắc", "đông nam": "tây bắc", "tây bắc": "đông nam" }; return "Bay về hướng " + doi[/có gió (\S+ \S+)\./.exec(q.q)[1]]; } }, // tr. 145: hướng gió là hướng nơi gió xuất phát
  { id: L.pool, has: "Giữa hai thị trấn khi ấy có gió gì", right: (q) => docGio(doc(q.svg)) }, // tr. 145
  { id: L.pool, has: "Khí áp kế ở một trạm ven biển", right: (q) => { const { mb, buoc } = docKimKA(doc(q.svg)), tb = val(/khoảng ([\d ]+) mb/.exec(q.q)[1]); assert.ok(tb === 1013 && q.x.includes(`cách nhau ${buoc} mb`) && q.x.includes(`tức là ${nghin(mb)} mb`)); return `${nghin(mb)} mb, ${mb > tb ? "cao" : "thấp"} hơn bình thường`; } }, // tr. 144
  { id: L.pool, has: "Mỗi ý sau về lớp vỏ khí của Trái Đất", right: (q) => q.o.map(theoBang(Y_KHI_QUYEN, "Y_KHI_QUYEN")) },
  // GDCD: câu thêm theo THEM (Phiên BS6-hk1-lsdl-a)
  { id: G.pool, has: "Ngân muốn tự nấu được bữa cơm", right: () => NAU_COM },
  { id: G.pool, has: "Ba bạn dưới đây đều hiểu rõ mình", right: (q) => q.l.map(theoBang(HIEU_MINH, "HIEU_MINH")) },
  // Tin học: câu thêm theo THEM
  { id: T.pool, has: "với nút cần nháy trên trình duyệt", right: (q) => q.l.map(theoBang(NUT_TRINH_DUYET, "NUT_TRINH_DUYET")) },
  { id: T.pool, has: "Mỗi ý sau về trang web và trình duyệt", right: (q) => q.o.map(theoBang(Y_TRANG_WEB, "Y_TRANG_WEB")) },
  { id: T.pool, has: "Trang nào KHÔNG thuộc website của nhà hát", right: (q) => { const nha = /có địa chỉ ([a-z.]+)\. /.exec(q.q)[1], khac = q.o.filter((o) => o.split("/")[0] !== nha);
    assert.ok(khac.length === 1 && khac[0].includes(nha.split(".")[0]), "đúng một trang ở website khác, phía sau vẫn có tên của nhà hát"); return khac[0]; } },
  { id: T.pool, has: "chọn một ngày đi cắm trại", right: (q) => { const w = docWeb(q.svg), tran = +/không nóng quá (\d+) °C/.exec(q.q)[1]; assert.deepEqual(w.o[0], ["Ngày", "Trời", "Nhiệt độ (°C)"]);
    const ngay = w.o.slice(1).map(([n, troi, nd]) => { const [a, b] = nd.split(" – ").map(Number); assert.ok(a < b, "nhiệt độ thấp nhất – cao nhất"); return { n, mua: /mưa/i.test(troi), cao: b }; });
    assert.deepEqual(ngay.map((d) => d.n).sort(), q.o.slice().sort(), "lựa chọn là các ngày trong hình"); const duoc = ngay.filter((d) => !d.mua && d.cao <= tran);
    assert.ok(duoc.length === 1 && ngay.some((d) => !d.mua && d.cao > tran) && ngay.some((d) => d.mua && d.cao <= tran), "một ngày đạt cả hai điều kiện, có ngày chỉ đạt một điều kiện"); assert.ok(q.x.includes(`cao nhất ${duoc[0].cao} °C`)); return duoc[0].n; } },
  { id: T.pool, has: "có cả dấu ngoặc kép, thì bao nhiêu trang", right: (q) => { const cau = [...q.q.matchAll(/^\((\d)\) (.+)$/gm)].map((m) => m[2]), k = /Gõ từ khoá “([^”]+)”/.exec(q.q)[1];
    assert.ok(cau.length === 4 && cau.every((c) => k.split(" ").every((t) => coCum(c, t))), "bốn trang đều có đủ các chữ của từ khoá"); return cau.filter((c) => hien(`“${k}”`, c)).length; } },
  { id: T.pool, has: "Trang tìm kiếm có các mục để lọc kết quả", right: (q) => q.l.map(theoBang(MUC_LOC, "MUC_LOC")) },
  { id: T.pool, has: "năm xây ngôi chùa cổ", right: (q) => q.o.map(theoBang(Y_TIM_KIEM, "Y_TIM_KIEM")) },
  { id: T.pool, has: "Gõ dấu trừ sát trước một chữ", right: (q) => { const can = "Cách vẽ một quả táo chín đỏ", bo = "Mâm cúng Táo quân có quả bưởi, quả cam", duoc = q.o.filter((o) => hien(o, can) && !hien(o, bo));
    assert.equal(duoc.length, 1, "chỉ một cách gõ giữ trang về quả táo và bỏ trang về Táo quân"); return duoc[0]; } },
  { id: T.pool, has: "ưu điểm hoặc nhược điểm của thư điện tử", right: (q) => q.l.map(theoBang(UU_NHUOC, "UU_NHUOC")) },
  // Công nghệ: câu thêm theo THEM
  { id: C.pool, has: "lên thực đơn bữa tối cho cả nhà", right: () => LAP_THUC_DON },
  { id: C.pool, has: "Coi mỗi bữa chính cho 1/3 năng lượng", right: (q) => { const so = [...q.q.matchAll(/cần (\d \d{3}) kcal/g)].map((m) => val(m[1])), tong = so.reduce((a, v) => a + v, 0); assert.ok(so.length === 3 && q.unit === "kcal");
    assert.deepEqual([...q.x.matchAll(/\d \d{3}/g)].map((m) => val(m[0])), [...so, tong, tong, tong / 3], "lời giải ghi đúng các số"); return tong / 3; } },
  { id: C.pool, has: "đang thừa 172 kcal", right: (q) => { const thua = +/thừa (\d+) kcal/.exec(q.q)[1], [, g, nl] = /từ (\d+) g gạo cho (\d+) kcal/.exec(q.q).map(Number); assert.equal(q.unit, "g"); return (thua / nl) * g; } },
  { id: C.pool, has: "dưới 300 g muối một tháng", right: (q) => { const muc = +/dưới (\d+) g muối/.exec(q.q)[1], kg = val(/dùng hết ([\d,]+) kg/.exec(q.q)[1]), nguoi = { ba: 3, bốn: 4, năm: 5 }[/có (\S+) người/.exec(q.q)[1]], an = (kg * 1000) / nguoi, lech = an - muc;
    assert.ok(q.x.includes(`1 600 : ${nguoi} = ${an} (g)`) && q.x.includes(`vượt mức ${muc} g là ${lech} g`), "lời giải tính đúng"); return lech > 0 ? `Mỗi người ăn thừa ${lech} g muối, nên nêm nhạt hơn` : lech < 0 ? `Mỗi người còn thiếu ${-lech} g muối, nên nêm đậm hơn` : "Cả nhà ăn muối vừa đúng mức được khuyên"; } },
  { id: C.pool, has: "nên chọn thực đơn nào", right: (q) => { const [td, ...h] = docBang(q.svg); assert.deepEqual(td, ["Thực đơn", "Số kcal", "Chi phí (đồng)"]);
    const can = val(/khoảng ([\d ]+) kcal/.exec(q.q)[1]), lech = val(/không quá ([\d ]+) kcal/.exec(q.q)[1]), tien = val(/chi không quá ([\d ]+) đồng/.exec(q.q)[1]);
    const nl = (r) => Math.abs(val(r[1]) - can) <= lech, re = (r) => val(r[2]) <= tien, duoc = h.filter((r) => nl(r) && re(r));
    assert.ok(duoc.length === 1 && h.some((r) => nl(r) && !re(r)) && h.some((r) => !nl(r) && re(r)), "một thực đơn đạt cả hai điều kiện, có thực đơn chỉ đạt một điều kiện"); assert.deepEqual(q.o.slice().sort(), h.map((r) => "Thực đơn " + r[0]).sort());
    assert.ok(q.x.includes(`(${duoc[0][1]} kcal, ${duoc[0][2]} đồng)`)); return "Thực đơn " + duoc[0][0]; } }
];
// câu trắc nghiệm còn lại của câu thêm: [đoạn chữ của đề, chữ của đáp án đúng]; đúng một lựa chọn khớp và phải là lựa chọn đầu
const DAP_AN = [
  ["giống một mạng nhện ở điểm nào", /^Trang này có đường nối sang trang kia$/], ["chọn “Sao chép địa chỉ hình ảnh” rồi dán vào bài", /^Chọn “Sao chép hình ảnh”/], // Tin học 6, tr. 23, 31
  ["gõ “vườn thú mở cửa Tết”", /^Thêm “2027” vào từ khoá/], ["gửi nguyên bức thư đó cho Tú", /^Chuyển tiếp$/], ["Linh nên đặt tiêu đề thư thế nào", /^Xin nghỉ buổi tập/], // tr. 28–30, 33–35
  ["ăn thêm thực phẩm giàu vitamin A", /^Cà rốt xào trứng$/], ["Thực đơn của nhà nào cần nhiều năng lượng hơn", /^Nhà Phúc, vì con đã lớn cần nhiều hơn trẻ nhỏ$/], // Công nghệ 6, tr. 21–23, 35
  // Lịch sử 6 (Phiên BS6-hk1-lsdl-a), tr. 18, 21, 23
  ["hoá thạch Người tối cổ có niên đại xa xưa nhất", /^Đảo Gia-va$/], ["người nguyên thuỷ tự làm ra lửa bằng cách nào", /^Cọ xát hai vật vào nhau/], ["khác hẳn những đàn thú hoang", /phân công việc cho nhau$/], ["dần biết trồng trọt, chăn nuôi", /^Họ chủ động lo cái ăn/],
  ["vị vua nào lập nên Nhà nước Ai Cập", /^Mê-nét$/], ["làm tính theo hệ đếm nào", /^Hệ đếm 60$/], ["dùng chữ tượng hình", /^Vẽ mấy đường gợn sóng$/], // tr. 31–32
  ["thành thị đầu tiên bên bờ sông Ấn", /^Người Đra-vi-đa$/], ["kí tự cổ nhất của người Ấn Độ", /^Con dấu$/], ["dài tới 110 000 câu thơ đôi", /^Ma-ha-bha-ra-ta$/], ["Năm 1922, Nguyễn Ái Quốc", /^Pa-ri-a$/], ["Quốc huy Ấn Độ ngày nay", /cột đá A-sô-ca$/], // tr. 36–38
  ["sáng lập Nho gia", /^Khổng Tử$/], ["thời Xuân Thu – Chiến Quốc như thế nào", /^Các nước chư hầu/], ["làm lịch âm – dương", /^Mặt Trăng và Mặt Trời$/], ["Tập thơ Sở Từ", /^Khuất Nguyên$/], ["bộ chuông đồng lớn", /^Cúng tế, tấu nhạc/], // tr. 41–42
  ["được tôn làm Đấng tối cao", /^Ốc-ta-vi-út$/], ["Quyền bầu cử ở nước ta ngày nay", /^Phụ nữ đủ tuổi cũng/], // tr. 47; Hiến pháp năm 2013, Điều 27
  // Địa lí 6 (Phiên BS6-hk1-lsdl-b)
  ["đảo Grơn-len ở gần cực Bắc", /có chỗ bị kéo giãn$/], // tr. 104
  ["Các mảng kiến tạo nặng vô cùng", /^Vật chất nóng chảy trong man-ti/], ["Dãy núi cao nào đã mọc lên", /^An-đét$/], ["Chưa ai xuống được tới tâm Trái Đất", /^Sóng địa chấn truyền qua lòng đất$/], ["tên một mảng kiến tạo lớn", /^Mảng Phi$/], // tr. 129–130
  ["Ngoại sinh không chỉ phá huỷ", /^Gió dồn cát/], ["Dãy nào có lẽ đã hình thành trước", /^Dãy N, vì đã bị bào mòn/], ["mỗi năm hòn đảo lại nhỏ đi", /^Sóng, mưa bào mòn/], // tr. 131–132
  ["Làng của Hoà nằm ở vùng hay có động đất", /^Nước giếng bỗng sủi bọt/], ["quanh núi là đất đỏ dày và tơi", /^Trồng cây, vì đất từ dung nham/], ["ngửi thấy mùi gas trong bếp", /^Khoá van gas/], // tr. 133–134
  ["Đường chân núi rõ nhất khi nào", /^Khi sườn núi rất dốc$/], ["Loại nào dưới đây là chất lỏng", /^Dầu mỏ$/], // tr. 135, 137
  ["đi qua một vùng biển ấm", /^Đỡ lạnh, nhiều hơi nước hơn$/], ["tuyến đường có gió Mậu dịch", /^Gió này thổi đều/], // tr. 143, 145
  ["tự đi xe buýt sang nhà ông bà", /^Hỏi kĩ tuyến xe, đi thử/], // GDCD 6, tr. 25
];

const KHO = {}; // mã pool → câu trong kho (câu riêng + hai đề, mỗi câu ghi src)
[L, G, T, C].forEach((s) => {
  const p = bank(s.pool), d1 = bank(s.de1), d2 = bank(s.de2);
  assert.ok(p && d1 && d2, "thiếu đề của " + s.pool);
  assert.deepEqual(p.pool.from, [s.de1, s.de2], s.pool + ": from là đề 1 và Đề 2");
  assert.ok(d1.minutes === d2.minutes && d2.minutes === p.minutes, s.pool + ": cùng số phút với đề 1");
  assert.equal(d1.questions.length, 25); assert.equal(d2.questions.length, 25);
  KHO[s.pool] = p.questions;
});
const kho = Object.values(KHO).flat();
const soThem = (s) => Object.values(THEM[s.pool] || {}).reduce((a, v) => a + v, 0);
assert.equal(KHO[L.pool].length, 60 + soThem(L), "kho Lịch sử và Địa lí 60 câu (10 câu riêng) và câu thêm theo THEM");
[G, T, C].forEach((s) => assert.equal(KHO[s.pool].length, 50 + soThem(s), s.pool + ": 50 câu của hai đề và câu thêm theo THEM"));
const CO_THEM = [L, G, T, C].filter((s) => THEM[s.pool]), them = CO_THEM.flatMap((s) => KHO[s.pool].filter((q) => q.src === s.pool).slice(-soThem(s))); // câu thêm theo THEM: viết sau câu riêng cũ
// kho script so chuỗi 8 từ với kho khác (chỉ câu thêm): tests/soat-nhap.js, mục “Kho khác”, đọc hằng này thay cho suy từ tên script
const SO_KHO = ["lsdl6-ck1", "gdcd6-ck1", "tin6-ck1", "congnghe6-ck1"];
assert.deepEqual(CO_THEM.map((s) => s.pool.replace(/-ngau-nhien$/, "")).sort(), SO_KHO.slice().sort(), "SO_KHO ghi đúng các kho có câu thêm");
const dapAn = (q) => (q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf" || q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0]);
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = dapAn(q);
  assert.ok(typeof want === "number" ? typeof got === "number" && close(got, want) : Array.isArray(want) ? JSON.stringify(got) === JSON.stringify(want) : got === want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  if (c.more) c.more(q);
  checked.add(q); n++;
});
// câu trả lời bằng số và câu điền có đáp án là số nào cũng phải được tính lại ở trên
kho.filter((q) => q.type === "num" || (q.type === "fill" && /^[\d\s,.−-]+$/.test(q.ans[0]))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));

DAP_AN.forEach(([has, re]) => { const m = them.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu thêm, có ${m.length}`);
  assert.ok(m[0].type === "mc" && !checked.has(m[0]), "câu trắc nghiệm chưa có ở CHECKS: " + has); assert.deepEqual(m[0].o.filter((o) => re.test(o)), [m[0].o[0]], "đáp án đúng theo bảng DAP_AN: " + has); checked.add(m[0]); });
assert.deepEqual(them.filter((q) => !checked.has(q)).map((q) => q.q.slice(0, 60)), [], "câu thêm nào cũng có kiểm tra đáp án (CHECKS, DAP_AN)");
them.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
// câu đúng/sai: lời giải nói từng ý đúng hay sai; câu nối: có ô thừa, các ô khác nhau
them.filter((q) => q.type === "tf4").forEach((q) => q.a.forEach((a, i) => assert.ok(new RegExp(`${"abcd"[i]}\\)(?:, [a-d]\\))* ${a ? "Đúng" : "Sai"}`).test(q.x), `lời giải ý ${"abcd"[i]} ghi “${a ? "Đúng" : "Sai"}”: ${q.q.slice(0, 40)}`)));
them.filter((q) => q.type === "match").forEach((q) => assert.ok(q.r.length === q.l.length + 1 && new Set(q.r).size === q.r.length, "câu nối có một ô thừa: " + q.q.slice(0, 40)));

/* ---------- mức độ và ma trận ---------- */
const sum = (a) => a.reduce((s, v) => s + v, 0), dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
[L, G, T, C].forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = KHO[s.pool], d2 = bank(s.de2).questions, mine = K.filter((q) => q.src === s.pool);
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], s.pool + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.deepEqual(Object.keys(M).sort(), [...new Set(K.map((q) => q.topic))].sort(), s.pool + ": ma trận đủ các chủ đề của kho, đúng chữ");
  assert.ok(K.filter((q) => q.type === "tf4").length >= 3 && !K.some((q) => q.type === "essay"), s.pool + ": ít nhất 3 câu đúng/sai 4 ý, không có câu tự luận");
  // Đề 2 chia đúng theo ma trận (10 – 8 – 7, đủ chủ đề); ô nào cũng đủ câu
  Object.entries(M).forEach(([t, v]) => {
    assert.deepEqual([1, 2, 3].map((l) => dem(d2, t, l)), v, `${s.de2} đúng ma trận ở chủ đề ${t}`);
    v.forEach((k, i) => assert.ok(dem(K, t, i + 1) >= (MOI.includes(t) ? 2 * k : k), `${s.pool}: ô (${t}, mức ${i + 1}) rút ${k} câu mà kho có ${dem(K, t, i + 1)}`));
  });
  // câu riêng: ở ô có rút câu; câu thêm đúng số câu từng ô ở THEM, bỏ phần đó đi thì còn câu riêng cũ (10 câu Lịch sử và Địa lí, ở chủ
  // đề mới); đề 1 không có chủ đề mới
  mine.forEach((q) => assert.ok(M[q.topic][q.lv - 1] > 0, `${s.pool}: câu riêng ở ô (${q.topic}, mức ${q.lv}): ${q.q.slice(0, 50)}`));
  const o = {}; mine.forEach((q) => { const k = q.topic + "|" + q.lv; o[k] = (o[k] || 0) + 1; });
  Object.entries(THEM[s.pool] || {}).forEach(([k, v]) => { assert.ok(o[k] >= v, `${s.pool}: ô ${k} cần ${v} câu thêm, có ${o[k] || 0}`); o[k] -= v; });
  const cu = Object.entries(o).filter(([, v]) => v);
  assert.ok(cu.every(([k]) => MOI.includes(k.split("|")[0])) && sum(cu.map(([, v]) => v)) === (s === L ? 10 : 0), s.pool + ": câu riêng ngoài THEM: " + JSON.stringify(cu));
  // chủ đề có câu thêm: từ 10 câu chấm tự động cho đề “Ôn chủ đề”; thêm từ 4 câu thì có ít nhất hai dạng
  [...new Set(Object.keys(THEM[s.pool] || {}).map((k) => k.split("|")[0]))].forEach((t) => {
    const k = new Set(BANKS.filter((b) => b.file === p.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size, r = mine.filter((q) => q.topic === t);
    assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần từ 10 câu cho đề “Ôn chủ đề”`); assert.ok(r.length < 4 || new Set(r.map((q) => q.type)).size >= 2, `câu thêm của chủ đề “${t}” có ít nhất hai dạng`);
  });
  assert.ok(!bank(s.de1).questions.some((q) => MOI.includes(q.topic)), s.de1 + " không có chủ đề mới");
  const seen = new Set();
  for (let k = 0; k < 300; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, 25);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.ok(mine.every((q) => seen.has(Quiz.key(q))), s.pool + ": 300 lần rút thử phải gặp đủ các câu riêng");
  // đã làm hết cả hai đề: ô nào có câu riêng thì rút câu riêng trước
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, (q) => (q.src !== s.pool ? { done: 1, wrong: 0 } : null));
    Object.entries(M).forEach(([t, v]) => v.forEach((c, i) => assert.equal(d.questions.filter((q) => q.topic === t && q.lv === i + 1 && q.src === s.pool).length, Math.min(c, dem(mine, t, i + 1)), `${s.pool}: đã làm hết hai đề thì ô (${t}, mức ${i + 1}) rút câu riêng trước`)));
  }
});

/* ---------- câu thêm theo THEM: dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe7-ck1.js) với mọi câu của kho, cả hai chiều ----------
   Đáp án là số (từ hai chữ số) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế;
   câu sắp xếp: câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính. Đáp án bằng chữ có ở câu kia thì in ra với DO_LO=1
   để xem tay, danh sách đã xem ghi ở DA_XEM. */
const truong = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.svg ? [texts(q.svg).map((t) => t.t).join(" ")] : []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const ten = new Map(); [L, G, T, C].forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("6-ck1-", "-") + "#" + (i + 1)))));
const TU_THUONG = new Set(["năm"]); // “năm” là cách viết bằng chữ của đáp số 5 (câu tỉ lệ bản đồ), trùng chữ “năm” chỉ thời gian ở mọi câu Lịch sử
const doLo = (qs, xet, tenCau = (q) => ten.get(q)) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => qs.forEach((p) => {
    if (p === q || !(xet(p) || xet(q))) return;
    const Tp = truong(p), at = `${tenCau(p)} → ${tenCau(q)}: `, co = (c) => Tp.some((t) => coCum(t, c));
    if (q.type === "num" && q.ans >= 10 && Tp.flatMap(soKQ).some((y) => close(y, q.ans))) lo.push(at + q.ans);
    if (q.type === "match") q.l.forEach((l, k) => { if (co(l) && co(q.r[k])) lo.push(at + l + " → " + q.r[k]); });
    if (q.type === "order") q.o.slice(1).forEach((b, k) => { if (co(q.o[k]) && co(b)) lo.push(at + q.o[k] + " | " + b); });
    (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans.filter((a) => !/^[\d\s,.]+$/.test(a) && !TU_THUONG.has(a)) : []).filter(co).forEach((c) => chuLo.push(at + c));
  }));
  return { lo, chuLo };
};
const laThem = new Set(them), loAll = [], chuAll = [];
CO_THEM.forEach((s) => { const r = doLo(KHO[s.pool], (q) => laThem.has(q)); loAll.push(...r.lo); chuAll.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem: “chuyển tiếp” ở hai câu của Đề 2 nói về tin nhắn (nguồn không rõ, tin nhắn lừa đảo), không nói chức năng của thư điện tử;
// “thông tin” ở lời giải câu ngôi chùa cổ là từ thường, không phân biệt thông tin với dữ liệu
// “đồng bằng” ở câu đế quốc La Mã là đất trồng trọt, không nói dạng địa hình thấp dưới 200 m
// Phiên BS6-hk1-lsdl-b: “chân núi” ở câu độ cao tương đối chỉ là mốc đo, không nói chân núi là chỗ nào; “dầu mỏ” ở lời giải câu khoáng sản là ví dụ, không nói thể lỏng;
// “Xích đạo” ở bốn câu là nơi có ngày dài bằng đêm, tên đường trong hình, bán kính Xích đạo, vùng nóng, không nói vĩ tuyến nào dài nhất; “đồng bằng phẳng” là lựa chọn sai của câu hai mảng tách xa nhau
const DA_XEM = ["lsdl-ngau-nhien#5 → lsdl-ngau-nhien#79: Dầu mỏ"].concat([50, 52, 55, 90].map((k) => `lsdl-ngau-nhien#${k} → lsdl-de1#17: Xích đạo`), ["lsdl-ngau-nhien#42 → lsdl-de2#22: Đồng bằng", "lsdl-ngau-nhien#66 → lsdl-de2#22: Đồng bằng", "tin-de2#18 → tin-ngau-nhien#12: Chuyển tiếp", "tin-de2#25 → tin-ngau-nhien#12: Chuyển tiếp", "tin-ngau-nhien#9 → tin-de1#1: Thông tin"]);
assert.deepEqual(chuAll, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));

/* ---------- cài lỗi vào đề, hình, đáp án: phép tính lại, bộ dò phải báo ---------- */
let caiLoi = 0; // số lỗi cài vào câu thêm của Lịch sử và Địa lí, GDCD
{
  const tim = (has) => { const m = them.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, has); return m[0]; }, doi = (a, i, j) => { const b = a.slice(); [b[i], b[j]] = [b[j], b[i]]; return b; };
  const thu = (has, sua) => { const c = CHECKS.find((k) => k.has === has), q = tim(has), m = Object.assign({}, q, sua(q)), so = (x) => assert.equal(JSON.stringify(dapAn(x)), JSON.stringify(c.right(x)));
    so(q); assert.throws(() => so(m), undefined, "tự thử không báo: " + has); }; // câu chưa sửa thì khớp, sửa rồi thì phải báo
  thu("với nút cần nháy trên trình duyệt", (q) => ({ r: doi(q.r, 0, 1) }));
  thu("Mỗi ý sau về trang web và trình duyệt", (q) => ({ a: q.a.map((a) => !a) }));
  thu("Trang nào KHÔNG thuộc website của nhà hát", (q) => ({ o: doi(q.o, 0, 2) }));
  thu("chọn một ngày đi cắm trại", (q) => ({ svg: q.svg.replace(">28 – 37<", ">28 – 32<") })); // hai ngày cùng đạt
  thu("chọn một ngày đi cắm trại", (q) => ({ svg: q.svg.replace(">Nắng nhẹ<", ">Có mưa<") }));
  thu("có cả dấu ngoặc kép, thì bao nhiêu trang", () => ({ ans: 4 })); // đếm mọi trang có hai chữ
  thu("Trang tìm kiếm có các mục để lọc kết quả", (q) => ({ r: doi(q.r, 1, 2) }));
  thu("năm xây ngôi chùa cổ", (q) => ({ a: [true, true, true, true] }));
  thu("Gõ dấu trừ sát trước một chữ", (q) => ({ o: doi(q.o, 0, 2) }));
  thu("ưu điểm hoặc nhược điểm của thư điện tử", (q) => ({ r: doi(q.r, 0, 3) }));
  thu("lên thực đơn bữa tối cho cả nhà", (q) => ({ o: doi(q.o, 2, 3) }));
  thu("Coi mỗi bữa chính cho 1/3 năng lượng", () => ({ ans: 6558 })); // quên chia 3
  thu("đang thừa 172 kcal", (q) => ({ q: q.q.replace("cho 344 kcal", "cho 430 kcal") }));
  thu("dưới 300 g muối một tháng", (q) => ({ q: q.q.replace("1,6 kg", "1,2 kg") }));
  thu("nên chọn thực đơn nào", (q) => ({ svg: q.svg.replace(">185 000<", ">135 000<") }));
  const web = tim("chọn một ngày đi cắm trại").svg; assert.throws(() => docWeb(web.replace(">Mưa rào<", ">Mưa rào và có dông vào buổi chiều<")), /tràn/, "bộ đọc trang web bắt chữ tràn sang cột bên");
  // hình sửa hỏng ở từng câu có hình (Phiên BS6-hk1-lsdl-b): dời một điểm, đổi số, đảo chiều mũi tên thì đáp án tính lại phải khác
  const HONG = [["mỗi cạnh ô ứng với 1 km", (s) => s.replace('cx="54" cy="52"', 'cx="254" cy="52"').replace('x="54" y="78"', 'x="254" y="78"')], ["dọc đường phải ghé hiệu sách", (s) => s.replace(">2<", ">1,2<")], ["các kinh tuyến xoè ra từ cực Bắc", (s) => s.replace(">A<", ">X<").replace(">B<", ">A<").replace(">X<", ">B<")],
    ["Hình vẽ Trái Đất vào một ngày trong năm", (s) => s.replace(">Cực Bắc<", ">X<").replace(">Cực Nam<", ">Cực Bắc<").replace(">X<", ">Cực Nam<")], ["hai mảng kiến tạo nhìn từ bên cạnh", (s) => s.replace(">Mảng 1<", ">Mảng 1 <").replace(/<line x1="104"[^>]*><polygon[^>]*>/, '<line x1="34" y1="36" x2="94" y2="36" stroke="acc" stroke-width="3"/><polygon points="104,36 92,42 92,30" fill="acc" stroke="none"/>')],
    ["động đất mạnh 5,3 độ Rich-te", (s) => s.replace(">Tường nứt, mặt đất nứt<", ">X<").replace(">Nhiều ngôi nhà bị đổ<", ">Tường nứt, mặt đất nứt<").replace(">X<", ">Nhiều ngôi nhà bị đổ<")], ["Cần cảnh báo cho người dân", (s) => s.replace(/>C</, ">E<").replace(/>D</, ">C<").replace(/>E</, ">D<")], ["xây nhà chịu được động đất", (s) => s.replace(">N<", ">X<").replace(">M<", ">N<").replace(">X<", ">M<")],
    ["chỉ hai đường đồng mức có ghi", (s) => s.replace(">400<", ">600<")], ["tam giác là đỉnh núi", (s) => s.replace(">700<", ">600<").replace(">800<", ">700<").replace(">900<", ">800<")], ["Cần dựng một trạm quan sát", (s) => s.replace(">N<", ">X<").replace(">Q<", ">N<").replace(">X<", ">Q<")], ["đỉnh núi cao hơn mặt hồ", (s) => s.replace(/(<line [^>]*stroke="acc"[^>]*>)/, (m) => m.replace(/y1="[\d.]+"/, 'y1="124"').replace(/y2="[\d.]+"/, 'y2="124"'))],
    ["Đoạn nào dốc nhất", (s) => s.replace(">N<", ">X<").replace(">P<", ">N<").replace(">X<", ">P<")], ["có hai đỉnh X và Y", (s) => s.replace(">X<", ">Z<").replace(">Y<", ">X<").replace(">Z<", ">Y<")], ["Dự báo nước lũ", (s) => s.replace(">G<", ">X<").replace(">F<", ">G<").replace(">X<", ">F<")], ["Nước suối chảy theo chiều nào", (s) => s.replace(">150<", ">1<").replace(">200<", ">2<").replace(">250<", ">200<").replace(">300<", ">150<").replace(">1<", ">300<").replace(">2<", ">250<")],
    ["Giữa hai thị trấn khi ấy có gió gì", (s) => s.replace(">1 009 mb<", ">1 035 mb<")], ["Khí áp kế ở một trạm", (s) => s.replace(">970<", ">950<").replace(">990<", ">970<").replace(">1 010<", ">990<").replace(">1 030<", ">1 010<").replace(">1 050<", ">1 030<")]];
  // Lịch sử và Địa lí, GDCD (Phiên BS6-hk1-lsdl-a, -b): cài lỗi vào từng câu thêm: đổi lựa chọn đúng, đảo từng ý, đổi chỗ hai ô, đổi đáp số, sửa hình
  them.filter((q) => q.src === L.pool || q.src === G.pool).forEach((q) => {
    const c = CHECKS.find((k) => q.q.includes(k.has)), d = DAP_AN.find(([k]) => q.q.includes(k)), sua = [];
    const xet = (x) => (c ? assert.equal(JSON.stringify(dapAn(x)), JSON.stringify(c.right(x))) : assert.deepEqual(x.o.filter((o) => d[1].test(o)), [x.o[0]]));
    xet(q);
    if (q.type === "mc") [1, 2, 3].forEach((i) => sua.push({ o: doi(q.o, 0, i) }));
    if (q.type === "tf4") q.a.forEach((_, i) => sua.push({ a: q.a.map((v, k) => (k === i ? !v : v)) }));
    if (q.type === "match") q.l.forEach((_, i) => sua.push({ r: doi(q.r, i, i + 1) }));
    if (q.type === "order") q.o.slice(1).forEach((_, i) => sua.push({ o: doi(q.o, i, i + 1) }));
    if (q.type === "fill") sua.push({ ans: ["Hán"].concat(q.ans) });
    if (q.type === "tf") sua.push({ a: !q.a });
    if (q.type === "num") { sua.push({ ans: q.ans + 20 }); if (/vào năm (\d+) TCN/.test(q.q)) sua.push({ q: q.q.replace(/vào năm (\d+) TCN/, (_, y) => `vào năm ${+y + 5} TCN`) }); }
    if (q.svg) { const h = HONG.filter(([k]) => q.q.includes(k)); assert.equal(h.length, 1, "câu có hình cần một cách sửa hỏng ở HONG: " + q.q.slice(0, 60)); const s = h[0][1](q.svg); assert.notEqual(s, q.svg, "HONG không đổi được hình: " + h[0][0]); sua.push({ svg: s }); }
    assert.ok(sua.length, "câu nào cũng cài được lỗi"); sua.forEach((s) => { caiLoi++; assert.throws(() => xet(Object.assign({}, q, s)), undefined, "cài lỗi không báo: " + q.q.slice(0, 60)); });
  });
  // bộ dò lộ: lời giải câu khác có “= 2 186”, cả hai vế một cặp nối, hai bước liền nhau, lựa chọn đúng
  const khac = tim("Thực đơn của nhà nào cần nhiều năng lượng hơn"), gia = (x) => Object.assign({}, khac, { x: khac.x + " " + x }), lo = (q, x) => { const r = doLo([q, gia(x)], () => true, (p) => p.q.slice(0, 8)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(lo(tim("đang thừa 172 kcal"), "Không có số nào."), [], "câu không sửa thì không báo");
  assert.deepEqual(lo(tim("Coi mỗi bữa chính cho 1/3 năng lượng"), "Bữa tối: 6 558 : 3 = 2 186 (kcal)."), ["2186"]);
  assert.deepEqual(lo(tim("Trang tìm kiếm có các mục để lọc kết quả"), "Tìm xem trận bóng tối qua đội nào thắng thì chọn Tin tức."), ["Tìm xem trận bóng tối qua đội nào thắng → Tin tức"]);
  assert.deepEqual(lo(tim("lên thực đơn bữa tối cho cả nhà"), LAP_THUC_DON[1] + ". " + LAP_THUC_DON[2] + "."), [LAP_THUC_DON[1] + " | " + LAP_THUC_DON[2]]);
  assert.deepEqual(lo(tim("ăn thêm thực phẩm giàu vitamin A"), "Nên ăn cà rốt xào trứng."), ["Cà rốt xào trứng"]);
}

/* ---------- câu thêm theo THEM: không chép sách (so với chữ OCR ở ../OnUp-Book nếu có), không trùng câu của kho khác ----------
   Bỏ dấu, gộp nguyên âm như các script khác; không chuỗi 8 từ nào trùng (DO_SACH=1 in chuỗi 6 từ, DO_KHO=1 in chuỗi 5 từ). */
const khongDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/[aeiouy]+/g, "a").trim();
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); return ra; };
const soVoi = (ds, k) => {
  const cua = new Map(), bao = new Set();
  them.forEach((q) => truong(q).concat(q.ans != null ? [String(q.ans)] : []).forEach((s) => chuoi(s, k).filter((c) => /[a-z]/.test(c)).forEach((c) => { if (!cua.has(c)) cua.set(c, new Set()); cua.get(c).add(ten.get(q)); })));
  ds.forEach(([id, s]) => chuoi(s, k).forEach((c) => { if (cua.has(c)) cua.get(c).forEach((q) => bao.add(`${q} ~ ${id}: ${c}`)); }));
  return [...bao];
};
{
  const BOOK = path.join(__dirname, "../../OnUp-Book");
  const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
  if (SACH.length) {
    assert.ok(["tin-hoc-6", "cong-nghe-6", "lich-su-dia-li-6", "giao-duc-cong-dan-6"].every((c) => SACH.some((f) => f.includes(path.join("lop-6", c)))), "OnUp-Book có Tin học, Công nghệ, Lịch sử và Địa lí, Giáo dục công dân 6");
    const ds = SACH.map((f) => [path.basename(path.dirname(f)), fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")]);
    if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + soVoi(ds, 6).join("\n"));
    assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng chữ của sách");
    console.log("Đã so câu thêm với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
  } else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
  const cuaMinh = new Set(CO_THEM.flatMap((s) => [s.de1, s.de2, s.pool]));
  const ds = BANKS.filter((b) => !cuaMinh.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => [b.id, truong(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).join(" | ")]));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + soVoi(ds, 5).join("\n"));
  assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng câu của kho khác");
  // đề bài không trùng câu nào khác trong file
  const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  CO_THEM.forEach((s) => { const file = BANKS.filter((b) => b.file === bank(s.pool).file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => goc(q.q)));
    KHO[s.pool].filter((q) => laThem.has(q)).forEach((q) => assert.equal(file.filter((k) => k === goc(q.q)).length, 1, "đề bài trùng câu khác trong file: " + q.q.slice(0, 50))); });
}
console.log(n, "câu đã tính lại (câu có phép tính, có hình của bốn ngân hàng), " + DAP_AN.length + " câu trắc nghiệm so với bảng đáp án, " + caiLoi + " lỗi cài vào câu thêm của Lịch sử và Địa lí, GDCD đều bị báo; kho " + kho.length + " câu (" + them.length + " câu thêm cho chủ đề ít câu), 4 ma trận 10 – 8 – 7.");
console.log("MATH OK");
