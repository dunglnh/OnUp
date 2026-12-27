// Tính lại đáp án và kiểm tra ma trận bốn ngân hàng lớp 6 cuối kì I của Phiên N6: Lịch sử và Địa lí (data/banks/6-lsdl.js),
// GDCD (6-gdcd.js), Tin học (6-tin.js), Công nghệ (6-congnghe.js). Mỗi ngân hàng = đề 1 có sẵn + Đề 2 + đề ngẫu nhiên. Câu riêng
// của đề ngẫu nhiên: Lịch sử và Địa lí 10 câu (Địa lí Bài 10–15, chủ đề mới: MOI); câu thêm vào các chủ đề ít câu để mỗi chủ đề có
// 10 câu cho đề “Ôn chủ đề” (Phiên BS6-9-hk1-tin-congnghe: Tin học 14 câu, Công nghệ 7 câu; Phiên BS6-hk1-lsdl-a: Lịch sử và Địa lí 32
// câu, năm chủ đề Lịch sử Bài 4–10, GDCD 3 câu; số câu từng ô ở bảng THEM).
// Câu có phép tính được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong kho, đúng đề ghi ở id); kiểm tra đề có đúng số
// liệu rồi so đáp án với kết quả tính bằng code: điền khuyết ans[0], trả lời bằng số ans, trắc nghiệm o[0]. Lịch sử và Địa lí:
// thế kỉ, khoảng cách thời gian, chữ số La Mã, tỉ lệ bản đồ, giờ khu vực, độ cao tương đối, phân loại núi theo độ cao; câu có lược đồ địa hình
// đọc toạ độ trong hình (đường đồng mức là hình elip, số ghi độ cao đặt ở đỉnh elip; điểm nằm trên đường nào; sườn nào các đường
// sát nhau hơn). Tin học: đổi đơn vị dung lượng (1 KB = 1 024 byte…), so sánh dung lượng. Công nghệ: tiền đi chợ, lượng thịt.
// Câu trả lời bằng số và câu điền có đáp án là số nào trong bốn kho cũng phải có kiểm tra ở đây.
// Câu thêm theo THEM nào cũng phải có kiểm tra đáp án: đọc lại bảng trong hình (trang web dự báo thời tiết, bảng bốn thực đơn) rồi lọc
// theo điều kiện của đề; đếm câu có đúng cụm từ trong ngoặc kép; thử từng cách gõ từ khoá có dấu trừ; so tên miền của
// địa chỉ trang web; năng lượng, lượng gạo, lượng muối tính từ số ghi trong đề; năm trước Công nguyên đọc từ ô sắp xếp rồi xếp lại, so với
// năm của sách (NAM_SACH), năm hết hạn 10 năm tính từ năm TCN ghi trong đề; câu nối, sắp xếp, đúng/sai so với bảng viết theo sách; câu trắc nghiệm còn lại so với bảng DAP_AN (đoạn chữ của đề → chữ của đáp án đúng). Cài lỗi vào đề, hình, đáp án để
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
  [L.pool]: { "Thời kì nguyên thủy|1": 3, "Thời kì nguyên thủy|2": 3, "Ai Cập và Lưỡng Hà cổ đại|1": 3, "Ai Cập và Lưỡng Hà cổ đại|2": 3, "Ấn Độ cổ đại|1": 7, "Trung Quốc cổ đại|1": 7, "Hy Lạp và La Mã cổ đại|1": 3, "Hy Lạp và La Mã cổ đại|3": 3 },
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
const theoBang = (B, ten) => (x) => { assert.ok(x in B, `bảng ${ten} có “${x}”`); return B[x]; };
// máy tìm kiếm (điều đề ghi): chữ có dấu trừ sát trước thì bỏ trang có chữ đó; cụm trong ngoặc kép phải có đủ, liền nhau; chữ khác thì trang phải có
const hien = (tuKhoa, trang) => { const m = /^“([^”]+)”$/.exec(tuKhoa); if (m) return coCum(trang, m[1]);
  return tuKhoa.split(/\s+/).every((t) => (/^-/.test(t) ? !coCum(trang, t.slice(1)) : coCum(trang, t))); };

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
const dapAn = (q) => (q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0]);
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
const DA_XEM = ["lsdl-ngau-nhien#42 → lsdl-de2#22: Đồng bằng", "tin-de2#18 → tin-ngau-nhien#12: Chuyển tiếp", "tin-de2#25 → tin-ngau-nhien#12: Chuyển tiếp", "tin-ngau-nhien#9 → tin-de1#1: Thông tin"];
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
  // Lịch sử và Địa lí, GDCD (Phiên BS6-hk1-lsdl-a): cài lỗi vào từng câu thêm: đổi lựa chọn đúng, đảo từng ý, đổi chỗ hai ô, đổi đáp số
  them.filter((q) => q.src === L.pool || q.src === G.pool).forEach((q) => {
    const c = CHECKS.find((k) => q.q.includes(k.has)), d = DAP_AN.find(([k]) => q.q.includes(k)), sua = [];
    const xet = (x) => (c ? assert.equal(JSON.stringify(dapAn(x)), JSON.stringify(c.right(x))) : assert.deepEqual(x.o.filter((o) => d[1].test(o)), [x.o[0]]));
    xet(q);
    if (q.type === "mc") [1, 2, 3].forEach((i) => sua.push({ o: doi(q.o, 0, i) }));
    if (q.type === "tf4") q.a.forEach((_, i) => sua.push({ a: q.a.map((v, k) => (k === i ? !v : v)) }));
    if (q.type === "match") q.l.forEach((_, i) => sua.push({ r: doi(q.r, i, i + 1) }));
    if (q.type === "order") q.o.slice(1).forEach((_, i) => sua.push({ o: doi(q.o, i, i + 1) }));
    if (q.type === "fill") sua.push({ ans: ["Hán"].concat(q.ans) });
    if (q.type === "num") sua.push({ ans: q.ans + 20 }, { q: q.q.replace(/vào năm (\d+) TCN/, (_, y) => `vào năm ${+y + 5} TCN`) });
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
