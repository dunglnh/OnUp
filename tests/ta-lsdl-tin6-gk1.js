// Tính lại đáp án và kiểm tra ma trận ba ngân hàng lớp 6 giữa kì I của Phiên N25b: Tiếng Anh (data/banks/6-ta.js), Lịch sử và
// Địa lí (6-lsdl.js), Tin học (6-tin.js). Mỗi ngân hàng = đề 1 có sẵn (Tiếng Anh có lv từ Phiên TA1; hai môn kia chỉ thêm lv ở
// N25b) + Đề 2 + đề ngẫu nhiên. Câu riêng của đề ngẫu nhiên: Tiếng Anh 28 câu, hai đoạn đọc; Lịch sử và Địa lí 56 câu thêm cho chủ đề ít
// câu để mỗi chủ đề có 10 câu cho đề “Ôn chủ đề” (Phiên BS6-hk1-lsdl-a: Lịch sử 26 câu; Phiên BS6-hk1-lsdl-b: Địa lí 30 câu, 7 hình; số câu
// từng ô ở bảng THEM), theo mẫu tests/lsdl-tin6-ck1.js.
// Câu có phép tính được nhận ra bằng một đoạn chữ của đề (has, đúng một câu trong ba kho, đúng đề ghi ở id); kiểm tra đề có đúng
// số liệu rồi so đáp án với kết quả tính bằng code: điền khuyết ans[0], trả lời bằng số ans, trắc nghiệm o[0], đúng/sai a. Lịch sử
// và Địa lí: thế kỉ, số thập kỉ trong một thế kỉ (Phiên DS2), khoảng cách thời gian (cả từ năm TCN đến năm CN), tỉ lệ bản đồ (từ
// bản đồ ra thực tế và ngược lại), giờ khu vực (cả khi sang ngày hôm sau), số khu vực giờ. Tin học: số bit của một dãy, đổi đơn vị
// dung lượng (1 KB = 1 024 byte…), so sánh đơn vị,
// chỗ trống trên điện thoại. Câu trả lời bằng số và câu điền có đáp án là số nào trong ba kho cũng phải có kiểm tra ở đây.
// Câu thêm theo THEM nào cũng phải có kiểm tra đáp án: câu nối, sắp xếp, đúng/sai so với bảng viết theo sách (kèm trang), khoảng cách trên
// trục thời gian, tỉ lệ bản đồ, giờ của hai khu vực giờ (cả ngày hôm trước) tính từ số ghi trong đề, hướng, đường đi, vị trí đọc từ toạ độ trong hình (tests/doc-hinh.js), câu
// trắc nghiệm so với bảng DAP_AN (đoạn chữ của đề → chữ của đáp án đúng); rồi cài lỗi vào từng câu thêm (đổi lựa chọn đúng, đảo ý, đổi ô,
// đổi đáp số, sửa hình ở HONG), lỗi nào cũng phải bị báo. Các câu này còn được dò lộ đáp án với mọi câu của kho
// (đáp án bằng chữ in ra với DO_LO=1, đã xem ghi ở DA_XEM), so chữ với sách ở ../OnUp-Book nếu có và với mọi kho khác (không chuỗi 8 từ
// nào trùng; DO_SACH=1 in chuỗi 6 từ, DO_KHO=1 in chuỗi 5 từ).
// Cuối cùng kiểm tra mức độ và ma trận: mọi câu có lv; đề 1 có mức độ như đã ghi (Tiếng Anh 12 – 10 – 3, Lịch sử và Địa lí
// 14 – 8 – 3, Tin học 14 – 10 – 1); ma trận 10 Biết, 8 Hiểu, 7 Vận dụng, đúng chữ và thứ tự chủ đề của đề 1, số câu từng chủ đề
// như đề 1; Đề 2 chia đúng theo ma trận; ô nào cũng đủ câu (Tiếng Anh: gấp đôi, vì có câu riêng); câu riêng ở ô có rút câu, câu thêm đúng
// THEM, chủ đề có câu thêm thì đủ 10 câu chấm tự động; mỗi đoạn đọc của kho Tiếng Anh có 4 câu Reading mức 1-2-2-3 (đúng ô [1, 2, 1]); mỗi kho có ít nhất 3 câu đúng/sai 4 ý,
// không có câu tự luận; rút thử nhiều lần ra đúng ma trận, Reading lấy trọn một đoạn, gặp đủ các câu riêng và đủ bốn đoạn đọc;
// học sinh đã làm hết đề 1 vẫn rút được 25 câu chưa làm.
// Chạy: node tests/ta-lsdl-tin6-gk1.js → in MATH OK.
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
const H = require("./doc-hinh.js"); // đọc toạ độ, chữ, mũi tên trong hình
const ma = (m, lv1) => ({ de1: m + "6-gk1-de1", de2: m + "6-gk1-de2", pool: m + "6-gk1-ngau-nhien", lv1 });
const A = ma("ta", [12, 10, 3]), L = ma("lsdl", [14, 8, 3]), T = ma("tin", [14, 10, 1]);
// câu riêng thêm vào chủ đề ít câu (mã đề ngẫu nhiên → chủ đề|mức → số câu), chỉ ở ô có rút câu
const THEM = {
  // Phiên BS6-hk1-lsdl-a
  [L.pool]: { "Lịch sử và cuộc sống|1": 3, "Lịch sử và cuộc sống|2": 3, "Nguồn gốc loài người|1": 3, "Nguồn gốc loài người|3": 3, "Xã hội nguyên thủy|1": 3, "Xã hội nguyên thủy|3": 3, "Chuyển biến của xã hội nguyên thủy|2": 8,
    // Phiên BS6-hk1-lsdl-b (viết sau các câu trên)
    "Trái Đất trong hệ Mặt Trời|1": 4, "Kí hiệu và chú giải bản đồ|2": 8, "Phương hướng và tỉ lệ bản đồ|1": 1, "Phương hướng và tỉ lệ bản đồ|2": 1, "Phương hướng và tỉ lệ bản đồ|3": 2,
    "Lược đồ trí nhớ|2": 8, "Chuyển động tự quay của Trái Đất|1": 3, "Chuyển động tự quay của Trái Đất|3": 3 }
};

/* ---------- số ---------- */
const close = (x, y) => Math.abs(x - y) < 1e-9;
const laMa = (n) => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, c]) => { while (n >= v) { s += c; n -= v; } return s; }, "");
const theKi = (nam) => Math.ceil(nam / 100); // năm Công nguyên → thế kỉ (thế kỉ XIII: năm 1201 đến năm 1300)
const DON_VI = { bit: 1 / 8, byte: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 }; // theo byte
const num = (s) => +String(s).replace(/\s/g, "").replace(",", "."); // "1 024" → 1024, "1,5" → 1.5
const lonNhat = (arr, f) => arr.reduce((a, b) => (f(b) > f(a) ? b : a));

/* ---------- bảng viết theo sách in năm 2026 cho câu nối, sắp xếp, đúng/sai của câu thêm (Lịch sử và Địa lí 6) ---------- */
const theoBang = (B, tenBang) => (x) => { assert.ok(x in B, `bảng ${tenBang} có “${x}”`); return B[x]; };
// tr. 9–10: các hình thức học lịch sử, lịch sử với mọi nghề; thứ tự ra đời của các loại đèn: đèn dầu có từ thời cổ, bóng sợi đốt năm 1879, đèn ống năm 1938, đèn LED chiếu sáng cuối thế kỉ XX
const CACH_HOC = { "Tận mắt ngắm đồ vật thời xưa": "Đi thăm bảo tàng", "Nghe chính người trong cuộc thuật lại chuyện cũ": "Gặp gỡ các bác cựu chiến binh", "Xem hình ảnh sống động về một trận đánh": "Mở một bộ phim tài liệu" };
const DEN = ["Đèn dầu", "Bóng đèn sợi đốt", "Đèn tuýp (ống huỳnh quang)", "Đèn LED"];
const Y_KI_SU = { "Biết ô tô được cải tiến ra sao qua từng thời giúp Khánh nghĩ ra điều mới.": true, "Làm kĩ sư thì giỏi Toán là đủ, chuyện đời trước chẳng giúp được gì.": false, "Hiểu lịch sử nước mình thì Khánh tự tin giới thiệu đất nước với bạn bè quốc tế.": true, "Khánh không định làm ở bảo tàng nên bỏ qua môn Lịch sử cũng được.": false };
// tr. 17: đặc điểm của Người tối cổ; việc nên làm khi gặp hiện vật (hiện vật giao cho nhà chuyên môn, không tự đào bới)
const Y_TOI_CO = { "Đi lại chủ yếu bằng hai chân.": true, "Hai tay được rảnh để cầm nắm, mang vác khi đi lại.": true, "Hộp sọ và não nhỏ hơn.": false, "Trong não đã có phần điều khiển tiếng nói.": true };
const Y_HIEN_VAT = { "Chụp ảnh và ghi lại chỗ nhặt được.": true, "Báo cho thầy cô hoặc bảo tàng để người có chuyên môn xem.": true, "Rủ các bạn đào bới quanh đó tìm thêm.": false, "Đem về mài lại cho đẹp rồi bán.": false };
// tr. 21: công xã thị tộc; tr. 24–26: công cụ kim loại
const Y_THI_TOC = { "Mọi người cùng làm, cùng hưởng.": true, "Mỗi người giữ riêng một khu rừng để đi săn.": false, "Ai khoẻ thì được lấy phần ăn của người yếu.": false, "Các thành viên bình đẳng với nhau.": true };
const Y_KIM_LOAI = { "Nghề nông thu hẹp lại vì ít người cần lúa gạo.": false, "Con người khai phá thêm được nhiều đất trồng.": true, "Luyện kim, dệt vải, làm gốm dần thành những nghề riêng.": true, "Việc chăn nuôi cũng phát triển hơn trước.": true };
const HIEN_VAT = { "Lưỡi hái": "Có những mùa thu hoạch lúa", "Lưỡi câu": "Có người làm nghề đánh cá", "Giáo, mũi tên": "Có lúc phải đi săn, chiến đấu" };

// Địa lí (Phiên BS6-hk1-lsdl-b). tr. 116–117: hành tinh vừa quay quanh Mặt Trời vừa tự quay; khoảng cách tới Mặt Trời; Mộc tinh lớn nhất; thời Cổ đại
const Y_MAT_TROI = { "Các hành tinh đi vòng quanh Mặt Trời nhưng không tự quay.": false, "Nhờ ở cách Mặt Trời vừa phải, Trái Đất không quá nóng, cũng không quá lạnh.": true, "Trái Đất là hành tinh lớn nhất.": false, "Thời Cổ đại, phần lớn mọi người tưởng mặt đất phẳng như cái mâm.": true };
// tr. 108–111: bản đồ nào nói về nội dung nào; các bước tìm đường đi trên bản đồ; kí hiệu là quy ước, bảng chú giải đặt ở chỗ trống
const LOAI_BAN_DO = { "Tỉnh mình giáp với những tỉnh nào": "Bản đồ hành chính", "Dãy núi, con sông lớn của châu Á": "Bản đồ tự nhiên", "Tuyến tàu hoả từ Hà Nội vào Nam": "Bản đồ giao thông", "Nơi nào đông đúc, nơi nào vắng người": "Bản đồ dân cư" };
const TIM_DUONG = ["Tìm khách sạn và bến thuyền, xem phải đi về hướng nào", "Dò các con đường nối hai nơi đó", "Chọn con đường ngắn mà người đi bộ được phép đi", "Đo con đường đã chọn, tính ra số mét phải đi"];
const Y_XEM_BAN_DO = { "Đo kí hiệu máy bay rồi nhân với số lần thu nhỏ thì biết sân bay dài bao nhiêu.": false, "Hai bản đồ khác nhau có thể vẽ nhà máy bằng hai hình khác nhau.": true, "Bảng chú giải hay nằm ở chỗ trống hoặc phía dưới bản đồ.": true, "Chỗ nào không có kí hiệu thì ngoài thực tế ở đó chẳng có gì.": false };
// tr. 113–114: thứ tự vẽ lược đồ trí nhớ đường đi (điểm đầu, điểm cuối → mốc → hướng, khoảng cách giữa các mốc → vẽ); lược đồ về một khu vực
const VE_LUOC_DO = ["Nhớ xem nhà ở đâu, thư viện ở đâu, đi về hướng nào là chính", "Nhớ các mốc dễ nhận ra ở dọc đường", "Ước lượng từ mốc này sang mốc kia đi hướng nào, bao xa", "Vẽ đường đi cùng các mốc ra giấy"];
const LA_KHU_VUC = { "Từ cổng trường ra bến xe buýt, qua một ngã tư.": false, "Từ nhà sang nhà cậu: qua cầu, gặp cây gạo thì rẽ trái.": false, "Chợ quê: dãy hàng rau, dãy hàng cá, bãi gửi xe.": true, "Nhà ông bà: sân phơi, vườn cam, ao cá, chuồng gà.": true };
const daDoc = new Set(); // hình đã đọc lại bằng code
const doc = (svg) => { daDoc.add(svg); return svg; }, tru = (a, b) => [a[0] - b[0], a[1] - b[1]], hoa = (t) => t[0].toUpperCase() + t.slice(1);
const giuaHinh = (r) => [+r.x + r.width / 2, +r.y + r.height / 2], oCua = (svg, chu) => { const n = H.nhan(svg, chu).tam, o = H.the(svg, "rect").filter((r) => n[0] > +r.x && n[0] < +r.x + +r.width && n[1] > +r.y && n[1] < +r.y + +r.height && r.fill !== "surface"); assert.equal(o.length, 1, "nhãn “" + chu + "” nằm trong một ô"); return o[0]; };
// lược đồ các mỏ: hình nào là mỏ nào đọc ở bảng chú giải (hình liền trước chữ), mỗi mỏ thuộc thành phố gần nó hẳn các thành phố khác → { M: ["Mỏ than"], … }
const docMo = (svg) => {
  const hinh = H.the(svg, "rect").filter((r) => +r.width === 14).map((r) => ({ loai: "rect", tam: giuaHinh(r) })).concat(H.the(svg, "polygon").map((p) => { const d = H.phan(p.points); return { loai: "polygon", tam: [d[0][0], d[0][1] + 8] }; }), H.cham(svg).map((c) => ({ loai: "circle", tam: c.tam })));
  const kieu = {}, chuGiai = new Set(); ["Mỏ than", "Mỏ sắt", "Thành phố"].forEach((t) => { const n = H.nhan(svg, t), h = H.gan(hinh, [n.x - 16, n.tam[1]], (v) => v.tam); assert.ok(H.xa(h.tam, [n.x - 16, n.tam[1]]) < 6 && !kieu[h.loai], "hình liền trước chữ “" + t + "”"); kieu[h.loai] = t; chuGiai.add(h); });
  const kq = {}; hinh.filter((h) => !chuGiai.has(h) && kieu[h.loai] === "Thành phố").forEach((h) => { const n = H.gan(H.chu(svg).filter((c) => /^[MNPQ]$/.test(c.t)), h.tam, (c) => c.tam); h.ten = n.t; kq[n.t] = []; });
  hinh.filter((h) => !chuGiai.has(h) && kieu[h.loai] !== "Thành phố").forEach((h) => { const tp = hinh.filter((v) => v.ten).map((v) => [H.xa(v.tam, h.tam), v.ten]).sort((a, b) => a[0] - b[0]); assert.ok(tp[0][0] < 40 && tp[1][0] > 2 * tp[0][0], "mỏ nằm hẳn cạnh một thành phố"); kq[tp[0][1]].push(kieu[h.loai]); });
  return kq;
};
// thước tỉ lệ: các đoạn bằng nhau, số ghi dưới hai đầu mỗi đoạn; chữ “1 cm” đo đúng một đoạn → số ki-lô-mét ứng với 1 cm
const docThuoc = (svg) => {
  const o = H.the(svg, "rect").sort((a, b) => a.x - b.x), w = +o[0].width, moc = o.map((r) => +r.x).concat(+o[o.length - 1].x + w); assert.ok(o.length >= 3 && o.every((r, i) => +r.width === w && (!i || Math.abs(r.x - o[i - 1].x - w) < 0.1)), "các đoạn bằng nhau");
  const so = moc.map((x) => parseInt(H.gan(H.chu(svg).filter((c) => /^\d+( km)?$/.test(c.t)), [x, 76], (c) => [c.x, c.y]).t, 10)); assert.ok(/ km$/.test(H.chu(svg).map((c) => c.t).join("|")) && so.every((v, i) => v === i * so[1]), "số trên thước tăng đều từ 0: " + so);
  const vach = H.the(svg, "line").filter((l) => l.y1 === l.y2)[0]; assert.ok(Math.abs(Math.abs(vach.x2 - vach.x1) - w) < 0.1 && Math.abs(H.nhan(svg, "1 cm").x - (+vach.x1 + +vach.x2) / 2) < 1, "“1 cm” đo đúng một đoạn"); return so[1];
};
/* lược đồ đường đi: đường là nét ngang, nét dọc dày 8; mốc của ngã tư là nhãn trong ô gần ngã tư nhất. Đi thử theo lời chỉ đường
   “Đi thẳng đến X, rẽ a, tới Y thì rẽ b” từ nhà; trả true khi lời đó dẫn tới nơi cần đến */
const diThu = (svg, tu, den, loi) => {
  const D = H.the(svg, "line").filter((l) => l["stroke-width"] === "8"), ngang = D.filter((l) => l.y1 === l.y2).map((l) => +l.y1), doc1 = D.filter((l) => l.x1 === l.x2).map((l) => +l.x1); assert.ok(ngang.length === 2 && doc1.length === 1, "hai đường ngang, một đường dọc");
  const nut = (t) => { const c = giuaHinh(oCua(svg, t)); return H.gan(H.cham(svg), c, (v) => v.tam).tam; }, nga = (t) => { const c = giuaHinh(oCua(svg, t)), ds = ngang.map((y) => [doc1[0], y]).sort((a, b) => H.xa(a, c) - H.xa(b, c)); assert.ok(H.xa(ds[0], c) < 65 && H.xa(ds[1], c) > 2 * H.xa(ds[0], c) - 30, "mốc “" + t + "” ở sát một ngã tư"); return ds[0]; };
  const [, X, a, Y, b] = /^Đi thẳng đến (.+), rẽ (trái|phải), tới (.+) thì rẽ (trái|phải)$/.exec(loi), quay = ([x, y], h) => (h === "trái" ? [y, -x] : [-y, x]), cung = (p, d, q) => { const v = tru(q, p); return Math.abs(v[0] * d[1] - v[1] * d[0]) < 1 && v[0] * d[0] + v[1] * d[1] > 1; }; // q ở phía trước, trên cùng đường thẳng
  let p = nut(tu), q = nga(hoa(X)), d = [Math.sign(q[0] - p[0]), 0]; if (p[1] !== q[1]) return false; // chỗ rẽ đầu không nằm trên đường trước nhà
  p = q; d = quay(d, a); q = nga(hoa(Y)); if (!cung(p, d, q)) return false; d = quay(d, b); return cung(q, d, nut(den));
};
// khu nhà văn hoá: từng ý của đề, xét bằng toạ độ các ô và chữ “Cổng”
const xetKhu = (svg) => {
  const bac = H.huongBac(svg), t = (c) => giuaHinh(oCua(svg, c)), nha = oCua(svg, "Nhà văn hoá"), cong = H.nhan(svg, "Cổng").tam, noi = { "Nhà văn hoá": t("Nhà văn hoá"), "Sân cầu lông": t("cầu lông"), "Nhà để xe": t("để xe"), "Bể bơi": t("Bể bơi") };
  return { "Cổng ở phía nam của nhà văn hoá.": H.tenHuong(tru(cong, noi["Nhà văn hoá"]), bac) === "nam", "Sân cầu lông và nhà để xe ở hai bên nhà văn hoá.": noi["Sân cầu lông"][0] < +nha.x && noi["Nhà để xe"][0] > +nha.x + +nha.width && noi["Sân cầu lông"][1] === noi["Nhà để xe"][1],
    "Đứng ở nhà để xe nhìn về hướng tây thì thấy nhà văn hoá.": H.tenHuong(tru(noi["Nhà văn hoá"], noi["Nhà để xe"]), bac) === "tây", "Bể bơi là nơi gần cổng nhất.": Object.entries(noi).sort((a, b) => H.xa(a[1], cong) - H.xa(b[1], cong))[0][0] === "Bể bơi" };
};

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans[0], ans hoặc o[0]); more(q): kiểm tra thêm. */
const CHECKS = [
  // Lịch sử và Địa lí: đề 1 (N25b chỉ thêm lv; Phiên DS2 dò với sách in năm 2026, thay câu đúng/sai về Công lịch)
  { id: L.de1, has: "Năm 938 thuộc thế kỉ nào", right: () => "Thế kỉ " + laMa(theKi(938)) },
  { id: L.de1, has: "Khởi nghĩa Hai Bà Trưng nổ ra năm 40. Tính đến năm 2026", right: () => String(2026 - 40) },
  { id: L.de1, has: "Một thế kỉ gồm", right: (q) => { const [, n] = /^Một thế kỉ gồm (\d+) thập kỉ\.$/.exec(q.q); return 100 / 10 === +n; } }, // thế kỉ 100 năm, thập kỉ 10 năm
  { id: L.de1, has: "tỉ lệ 1 : 200 000, khoảng cách giữa hai điểm đo được 3 cm", right: () => String((3 * 200000) / 100000) }, // cm → km: chia 100 000
  { id: L.de1, has: "Khi ở khu vực giờ số 0 là 8 giờ sáng thì ở Việt Nam", right: (q) => { assert.ok(q.q.includes("khu vực giờ số 7")); return String(8 + 7); } },
  // Lịch sử và Địa lí: Đề 2
  { id: L.de2, has: "Năm 1288 thuộc thế kỉ nào", right: () => "Thế kỉ " + laMa(theKi(1288)), more: (q) => assert.ok(q.x.includes("từ năm 1201 đến năm 1300")) },
  { id: L.de2, has: "chế tạo vào khoảng năm 500 TCN. Tính đến năm 2026", right: (q) => { assert.equal(q.unit, "năm"); return 500 + 2026; } }, // từ năm TCN đến năm CN: cộng hai số năm
  { id: L.de2, has: "Hai thành phố cách nhau 120 km. Trên bản đồ tỉ lệ 1 : 2 000 000", right: (q) => { assert.equal(q.unit, "cm"); return (120 * 100000) / 2000000; } },
  { id: L.de2, has: "được chia thành bao nhiêu khu vực giờ", right: () => "24 khu vực" },
  { id: L.de2, has: "bắt đầu lúc 20 giờ (giờ Luân Đôn)", right: (q) => { assert.ok(q.q.includes("khu vực giờ số 7") && q.q.includes("khu vực giờ số 0") && q.unit === "giờ" && q.x.includes("sáng hôm sau")); return (20 + 7) % 24; } },
  // Lịch sử và Địa lí: câu thêm theo THEM (Phiên BS6-hk1-lsdl-a)
  { id: L.pool, has: "Có nhiều cách học lịch sử", right: (q) => q.l.map(theoBang(CACH_HOC, "CACH_HOC")) },
  { id: L.pool, has: "Xếp các loại đèn dưới đây theo thứ tự ra đời", right: () => DEN },
  { id: L.pool, has: "Khánh muốn làm kĩ sư ô tô", right: (q) => q.o.map(theoBang(Y_KI_SU, "Y_KI_SU")) },
  { id: L.pool, has: "Người tối cổ khác loài khỉ, loài vượn", right: (q) => q.o.map(theoBang(Y_TOI_CO, "Y_TOI_CO")) },
  { id: L.pool, has: "Duy vẽ trục thời gian", right: (q) => { const [, cm, trieu] = /cứ (\d+) cm ứng với (\d+) triệu năm/.exec(q.q).map(Number), van = +/khoảng (\d+) vạn năm trước/.exec(q.q)[1]; assert.ok(van === 15 && q.unit === "cm", "15 vạn năm như sách (tr. 17)");
    const nam = van * 10000, mot = (trieu * 1000000) / cm, kc = nam / mot, k = (x) => String(x).replace(/000$/, " 000"); assert.ok(q.x.includes(`1 000 000 : ${cm} = ${k(mot)} năm`) && q.x.includes(`${k(nam)} : ${k(mot)} = ${String(kc).replace(".", ",")} (cm)`), "lời giải tính đúng"); return kc; } }, // 1 vạn là 10 000
  { id: L.pool, has: "Hoà nhặt được một hòn đá có nhiều vết ghè", right: (q) => q.o.map(theoBang(Y_HIEN_VAT, "Y_HIEN_VAT")) },
  { id: L.pool, has: "Mỗi ý sau về cách sống trong công xã thị tộc", right: (q) => q.o.map(theoBang(Y_THI_TOC, "Y_THI_TOC")) },
  { id: L.pool, has: "Có công cụ bằng kim loại rồi", right: (q) => q.o.map(theoBang(Y_KIM_LOAI, "Y_KIM_LOAI")) },
  { id: L.pool, has: "Nối mỗi hiện vật bằng kim loại", right: (q) => q.l.map(theoBang(HIEN_VAT, "HIEN_VAT")) },
  // Lịch sử và Địa lí: câu thêm theo THEM (Phiên BS6-hk1-lsdl-b, Địa lí Bài 2–7)
  { id: L.pool, has: "Mỗi ý sau về Trái Đất và hệ Mặt Trời", right: (q) => q.o.map(theoBang(Y_MAT_TROI, "Y_MAT_TROI")) },
  { id: L.pool, has: "Nối điều cần tìm với bản đồ nên mở", right: (q) => q.l.map(theoBang(LOAI_BAN_DO, "LOAI_BAN_DO")) },
  { id: L.pool, has: "đi bộ từ khách sạn ra bến thuyền", right: () => TIM_DUONG },
  { id: L.pool, has: "Nhà máy luyện thép cần cả than và quặng sắt", right: (q) => { const m = docMo(doc(q.svg)), du = Object.keys(m).filter((k) => m[k].includes("Mỏ than") && m[k].includes("Mỏ sắt")); assert.ok(du.length === 1 && Object.keys(m).some((k) => m[k].join() === "Mỏ than") && Object.keys(m).some((k) => m[k].join() === "Mỏ sắt"), "một thành phố có cả hai mỏ, có thành phố chỉ có một loại"); assert.deepEqual(q.o.map((o) => o.slice(-1)).sort(), Object.keys(m).sort()); return "Thành phố " + du[0]; } },
  { id: L.pool, has: "Mai đang xem một tấm bản đồ", right: (q) => q.o.map(theoBang(Y_XEM_BAN_DO, "Y_XEM_BAN_DO")) },
  { id: L.pool, has: "Mũi tên có dấu “?” chỉ hướng nào", right: (q) => { const s = doc(q.svg); assert.equal(H.muiTen(s).length, 8, "tám mũi tên"); return hoa(H.tenHuong(H.vecto(H.muiGan(s, "?")), H.huongBac(s))); } },
  { id: L.pool, has: "thước tỉ lệ của một bản đồ, mỗi đoạn dài 1 cm", right: (q) => { const km = docThuoc(doc(q.svg)); assert.ok(q.x.includes(`${km} km, tức ${km}00 000 cm`)); return `1 : ${km}00 000`; } }, // 1 km = 100 000 cm
  { id: L.pool, has: "hướng bắc không quay lên trên như thường gặp", right: (q) => { const s = doc(q.svg), bac = H.huongBac(s); assert.notEqual(H.tenHuong(bac), "bắc", "mũi tên chỉ hướng bắc không quay lên trên"); return "Phía " + H.tenHuong(tru(H.diem(s, "B"), H.diem(s, "A")), bac); } },
  { id: L.pool, has: "từ bến xe đến khu cắm trại", right: (q) => { const km = +/dài (\d+) km/.exec(q.q)[1], cm = +/dài (\d+) cm/.exec(q.q)[1]; assert.ok(q.x.includes(`${km / 10} 000 000 : ${cm} = 250 000`) || q.x.includes(`${(km * 100000) / 1e6} 000 000 : ${cm} = `), "lời giải tính đúng"); return (km * 100000) / cm; } },
  { id: L.pool, has: "vẽ lược đồ trí nhớ đường từ nhà đến thư viện", right: () => VE_LUOC_DO },
  { id: L.pool, has: "Lời chỉ đường nào từ nhà Hùng đến bể bơi", right: (q) => { const d = q.o.filter((o) => diThu(doc(q.svg), "Nhà Hùng", "Bể bơi", o)); assert.equal(d.length, 1, "đúng một lời chỉ đường dẫn tới bể bơi"); return d[0]; } },
  { id: L.pool, has: "Mỗi lược đồ sau vẽ cả một khu", right: (q) => q.o.map(theoBang(LA_KHU_VUC, "LA_KHU_VUC")) },
  { id: L.pool, has: "Nhìn lược đồ trí nhớ khu nhà văn hoá", right: (q) => q.o.map(theoBang(xetKhu(doc(q.svg)), "xetKhu")) },
  { id: L.pool, has: "sẽ thấy đầu trục của Trái Đất nhô lên", right: () => false }, // tr. 118: trục tưởng tượng
  { id: L.pool, has: "Đêm giao thừa Tết Dương lịch, đồng hồ ở Hà Nội", right: (q) => { const [a, b] = [...q.q.matchAll(/khu vực giờ số (\d+)/g)].map((m) => +m[1]), h = 0 - (a - b); assert.ok(q.q.includes("0 giờ ngày 1 tháng 1") && a === 7 && h < 0 && q.x.includes(`số ${a} và khu vực số ${b} hơn kém nhau ${a - b} giờ`) && q.x.includes(`24 − ${a - b} = ${24 + h}`)); return `${24 + h} giờ ngày 31 tháng 12`; } }, // lùi qua nửa đêm: ngày hôm trước
  { id: L.pool, has: "thì hạ cánh xuống Thành phố Hồ Chí Minh", right: (q) => { const [a, b] = [...q.q.matchAll(/khu vực giờ số (\d+)/g)].map((m) => +m[1]), di = +/lúc (\d+) giờ sáng/.exec(q.q)[1], bay = +/bay mất (\d+) giờ/.exec(q.q)[1], den = di + bay - (a - b); assert.ok(b === 7 && di + bay < 24 && den > 12 && q.q.includes("theo kiểu 24 giờ") && q.unit === "giờ" && q.x.includes(`${di} + ${bay} = ${di + bay}`) && q.x.includes(`số ${b} và khu vực số ${a} hơn kém nhau ${a - b} giờ`) && q.x.includes(`${di + bay} − ${a - b} = ${den} (giờ), tức ${den - 12} giờ chiều`), "lời giải tính đúng"); return den; } },
  { id: L.pool, has: "Một luồng gió thổi từ Xích đạo về phía cực Nam", right: (q) => { const s = doc(q.svg), thang = H.muiTen(s).filter((m) => m.dut)[0], cong = H.muiTen(s).filter((m) => m.cong); assert.ok(cong.length === 2 && H.nhan(s, "Xích đạo").y < H.nhan(s, "Cực Nam").y && H.tenHuong(H.vecto(thang)) === "nam", "gió đi từ Xích đạo xuống cực Nam là đi về hướng nam");
    const v = H.vecto(thang), trai = cong.filter((m) => { const r = tru(m.toi, thang.tu); return v[0] * r[1] - v[1] * r[0] < 0; }); assert.equal(trai.length, 1); // bên trái khi nhìn theo chiều gió (trục y của hình quay xuống)
    const so = ["(1)", "(2)"].reduce((a, b) => (H.xa(H.nhan(s, b).tam, trai[0].toi) < H.xa(H.nhan(s, a).tam, trai[0].toi) ? b : a)); return `Mũi tên ${so}, về phía ${H.tenHuong([trai[0].toi[0] - thang.tu[0], 0])}`; } }, // bán cầu Nam: lệch về bên trái
  // Tin học: đề 1 (giữ nguyên, chỉ thêm lv)
  { id: T.de1, has: "Mỗi bit chỉ nhận một trong hai giá trị: 0 hoặc", right: () => "1" },
  { id: T.de1, has: "1 GB = ___ MB", right: () => String(DON_VI.GB / DON_VI.MB) },
  { id: T.de1, has: "USB của Hà còn trống 2 GB", right: (q) => { const n = (2 * DON_VI.GB) / (4 * DON_VI.MB); assert.equal(n, 512); return lonNhat(q.o, (o) => -Math.abs(num(o.replace(/[^\d ]/g, "")) - n)); } },
  // Tin học: Đề 2
  { id: T.de2, has: "Dãy bit 11001010 gồm bao nhiêu bit", right: (q) => { assert.equal(q.unit, "bit"); return /Dãy bit ([01]+) /.exec(q.q)[1].length; } },
  { id: T.de2, has: "Phát biểu nào sau đây đúng?", right: (q) => { const ok = q.o.filter((o) => { const m = /^1 (\w+) lớn hơn 1 (\w+)$/.exec(o); return m && DON_VI[m[1]] > DON_VI[m[2]]; }); assert.equal(ok.length, 1, "đúng một phát biểu đúng"); return ok[0]; } },
  { id: T.de2, has: "dung lượng 4 096 byte", right: (q) => { assert.equal(q.unit, "KB"); return 4096 / DON_VI.KB; } },
  { id: T.de2, has: "còn trống 1 GB. Mai muốn chép 6 đoạn phim, mỗi đoạn 200 MB", right: (q) => { const need = 6 * 200, free = DON_VI.GB / DON_VI.MB; assert.ok(need > free && q.o[0].includes("1 200 MB") && q.o[0].includes("1 024 MB") && q.x.includes("6 × 200 = 1 200")); return q.o[0]; } }
];
// câu trắc nghiệm còn lại của câu thêm: [đoạn chữ của đề, chữ của đáp án đúng theo sách]; đúng một lựa chọn khớp và phải là lựa chọn đầu
const DAP_AN = [
  ["Ngày 19 – 9 – 1954", /^Đền Hùng \(Phú Thọ\)$/], ["cụ tổ của dòng họ mình tên gì", /^Gia phả$/], ["một đầu máy hơi nước cũ", /hiểu cách đi lại thời xưa$/], // tr. 10
  ["có từ khoảng 80 vạn năm trước", /^An Khê \(Gia Lai\)$/], ["một “cái nôi” của loài người", /^Đông Phi$/], ["Xem khỉ trong vườn thú", /^Không, vì người hình thành từ loài Vượn người/], // tr. 17, 19
  ["Mỗi bầy người nguyên thuỷ thường có", /^Vài ba chục người$/], ["Rìu đá mài lưỡi, đồ gốm", /^Di chỉ văn hoá Bắc Sơn$/], ["chỉ hợp với tủ thứ hai", /^Chiếc nồi bằng đất nung$/], ["nhờ lao động, con người thay đổi", /đôi bàn tay khéo léo dần$/],
  ["Khai quật một ngôi mộ thời công xã thị tộc", /^Họ tin rằng người chết vẫn có cuộc sống khác$/], // tr. 20–23
  ["những cục đồng nóng chảy vón lại", /^Vì có vật liệu mới bền hơn/], ["Sắt được tìm ra muộn hơn đồng", /^Sắt cứng hơn/], ["người đàn ông dần trở thành người làm chủ", /^Họ gánh những việc nặng/], ["nhiều tập tục của thị tộc xưa vẫn được giữ lại", /làm thuỷ lợi, chống ngoại xâm$/],
  ["rời vùng trung du xuống sống ven các con sông", /^Đất phù sa màu mỡ/], ["hình thành những khu dân cư đông đúc", /quốc gia cổ đầu tiên ra đời$/], // tr. 24–27
  // Địa lí (Phiên BS6-hk1-lsdl-b)
  ["một vệt sáng mờ vắt ngang bầu trời", /^Ngân Hà$/], ["không bay mất vào Vũ Trụ", /^Vì Trái Đất hút chúng/], ["nhà triết học Hy Lạp nào", /^A-ri-xtốt$/], // tr. 116–117
  ["chấm tròn ở thành phố M", /^M đông người hơn N$/], ["xếp các màu chỉ độ cao lên trên cùng", /^Vì địa hình là nội dung chính/], ["vùng biển P tô xanh đậm", /^P sâu hơn Q$/], ["Hà Nội chỉ là một ngôi sao nhỏ", /^Mức thu nhỏ của hai tờ/], // tr. 108–109
  ["Thứ nào nên dùng làm mốc", /^Cây đa/], ["lược đồ trí nhớ KHÔNG giúp được", /chưa từng đến$/], ["lược đồ trí nhớ khu vườn trường", /^Trong vườn có gì/], ["Tú vẽ quán chè đầu ngõ to nhất", /thân thuộc nhất$/], // tr. 113–114
  ["luôn hợp với mặt phẳng quỹ đạo một góc", /^66°33′$/], ["lấy làm giờ Quốc tế", /^Khu vực số 0$/] // tr. 118–119
];

const KHO = {}; // mã pool → câu trong kho (câu riêng + hai đề, mỗi câu ghi src)
[A, L, T].forEach((s) => {
  const p = bank(s.pool), d1 = bank(s.de1), d2 = bank(s.de2);
  assert.ok(p && d1 && d2, "thiếu đề của " + s.pool);
  assert.deepEqual(p.pool.from, [s.de1, s.de2], s.pool + ": from là đề 1 và Đề 2");
  assert.ok(d1.minutes === d2.minutes && d2.minutes === p.minutes, s.pool + ": cùng số phút với đề 1");
  assert.equal(d1.questions.length, 25); assert.equal(d2.questions.length, 25);
  KHO[s.pool] = p.questions;
});
const kho = Object.values(KHO).flat();
assert.equal(KHO[A.pool].length, 78, "kho Tiếng Anh 78 câu (28 câu riêng)");
const soThem = (s) => Object.values(THEM[s.pool] || {}).reduce((a, v) => a + v, 0);
[L, T].forEach((s) => assert.equal(KHO[s.pool].length, 50 + soThem(s), s.pool + ": 50 câu của hai đề và câu thêm theo THEM"));
const CO_THEM = [L, T].filter((s) => THEM[s.pool]), them = CO_THEM.flatMap((s) => KHO[s.pool].filter((q) => q.src === s.pool).slice(-soThem(s)));
// kho script so chuỗi 8 từ với kho khác (chỉ câu thêm): tests/soat-nhap.js, mục “Kho khác”, đọc hằng này thay cho suy từ tên script
const SO_KHO = ["lsdl6-gk1"];
assert.deepEqual(CO_THEM.map((s) => s.pool.replace(/-ngau-nhien$/, "")).sort(), SO_KHO.slice().sort(), "SO_KHO ghi đúng các kho có câu thêm");
const dapAn = (q) => (q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf" || q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0]);
const khop = (got, want) => (typeof want === "number" ? typeof got === "number" && close(got, want) : JSON.stringify(got) === JSON.stringify(want));
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = dapAn(q);
  assert.ok(khop(got, want), at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  if (c.more) c.more(q);
  checked.add(q); n++;
});
// câu trả lời bằng số và câu điền có đáp án là số nào cũng phải được tính lại ở trên
kho.filter((q) => q.type === "num" || (q.type === "fill" && /^[\d\s,.−-]+$/.test(q.ans[0]))).forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
// câu trắc nghiệm còn lại của câu thêm theo bảng DAP_AN: đúng một lựa chọn khớp và phải là lựa chọn đầu
const theoDapAn = (q, re) => assert.deepEqual(q.o.filter((o) => re.test(o)), [q.o[0]], "đáp án đúng theo bảng DAP_AN: " + q.q.slice(0, 60));
DAP_AN.forEach(([has, re]) => { const m = them.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu thêm, có ${m.length}`);
  assert.ok(m[0].type === "mc" && !checked.has(m[0]), "câu trắc nghiệm chưa có ở CHECKS: " + has); theoDapAn(m[0], re); checked.add(m[0]); });
assert.deepEqual(them.filter((q) => !checked.has(q)).map((q) => q.q.slice(0, 60)), [], "câu thêm nào cũng có kiểm tra đáp án (CHECKS, DAP_AN)");
them.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
// câu đúng/sai: lời giải nói từng ý đúng hay sai; câu nối: có một ô thừa, các ô khác nhau
them.filter((q) => q.type === "tf4").forEach((q) => q.a.forEach((a, i) => assert.ok(new RegExp(`${"abcd"[i]}\\)(?:, [a-d]\\))* ${a ? "Đúng" : "Sai"}`).test(q.x), `lời giải ý ${"abcd"[i]} ghi “${a ? "Đúng" : "Sai"}”: ${q.q.slice(0, 40)}`)));
them.filter((q) => q.type === "match").forEach((q) => assert.ok(q.r.length === q.l.length + 1 && new Set(q.r).size === q.r.length, "câu nối có một ô thừa: " + q.q.slice(0, 40)));
// hình sửa hỏng ở từng câu có hình: đổi chỗ kí hiệu, xoay mũi tên, đổi số trên thước, dời nơi đến, đổi chỗ hai ô thì đáp án tính lại phải khác
const HONG = [["Nhà máy luyện thép cần cả than", (s) => s.replace('x="35" y="131"', 'x="243" y="141"')], ["Mũi tên có dấu “?”", (s) => s.replace('x="102" y="168"', 'x="218" y="168"')], ["thước tỉ lệ của một bản đồ", (s) => s.replace(">4<", ">2<").replace(">8<", ">4<").replace(">12<", ">6<").replace(">16 km<", ">8 km<")],
  ["hướng bắc không quay lên trên", (s) => s.replace('points="48,32 62,25 62,39"', 'points="90,32 76,39 76,25"').replace('x1="90" y1="32" x2="58" y2="32"', 'x1="48" y1="32" x2="80" y2="32"').replace('x="42" y="37"', 'x="124" y="37"')], ["Lời chỉ đường nào từ nhà Hùng", (s) => s.replace('cx="272" cy="84"', 'cx="40" cy="84"').replace('x="241" y="98"', 'x="9" y="98"').replace('x="272" y="115"', 'x="40" y="115"')],
  ["Nhìn lược đồ trí nhớ khu nhà văn hoá", (s) => s.replace('x="96" y="26" width="128" height="44"', 'x="96" y="172" width="128" height="30"').replace('x="160" y="53"', 'x="160" y="192"')], ["Một luồng gió thổi từ Xích đạo", (s) => s.replace(">(1)<", ">(0)<").replace(">(2)<", ">(1)<").replace(">(0)<", ">(2)<")]];
// cài lỗi vào từng câu thêm: đổi lựa chọn đúng, đảo từng ý, đổi chỗ hai ô nối, hai ô sắp xếp, đổi đáp số, sửa hình thì phép kiểm ở trên phải báo
let caiLoi = 0;
them.forEach((q) => {
  const c = CHECKS.find((k) => q.q.includes(k.has)), d = DAP_AN.find(([k]) => q.q.includes(k));
  const xet = (x) => (c ? assert.ok(khop(dapAn(x), c.right(x))) : theoDapAn(x, d[1]));
  const doi = (a, i, j) => { const b = a.slice(); [b[i], b[j]] = [b[j], b[i]]; return b; }, bao = (sua, loi) => { caiLoi++; assert.throws(() => xet(Object.assign({}, q, sua)), undefined, `cài lỗi không báo (${loi}): ${q.q.slice(0, 60)}`); };
  xet(q);
  if (q.type === "mc") [1, 2, 3].forEach((i) => bao({ o: doi(q.o, 0, i) }, "đổi lựa chọn đúng"));
  if (q.type === "tf4") q.a.forEach((_, i) => bao({ a: q.a.map((v, k) => (k === i ? !v : v)) }, "đảo ý " + "abcd"[i]));
  if (q.type === "match") q.l.forEach((_, i) => bao({ r: doi(q.r, i, i + 1) }, "đổi ô nối"));
  if (q.type === "order") q.o.slice(1).forEach((_, i) => bao({ o: doi(q.o, i, i + 1) }, "đổi ô sắp xếp"));
  if (q.type === "tf") bao({ a: !q.a }, "đảo câu đúng/sai");
  if (q.type === "num") [q.ans + 1, q.ans * 10].forEach((v) => bao({ ans: v }, "đổi đáp số"));
  if (q.svg) { const h = HONG.filter(([k]) => q.q.includes(k)); assert.equal(h.length, 1, "câu có hình cần một cách sửa hỏng ở HONG: " + q.q.slice(0, 60)); const s = h[0][1](q.svg); assert.notEqual(s, q.svg, "HONG không đổi được hình: " + h[0][0]); bao({ svg: s }, "sửa hình"); }
});

/* ---------- mức độ và ma trận ---------- */
const sum = (a) => a.reduce((s, v) => s + v, 0), dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
[A, L, T].forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = KHO[s.pool], d1 = bank(s.de1).questions, d2 = bank(s.de2).questions, mine = K.filter((q) => q.src === s.pool);
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.deepEqual([1, 2, 3].map((l) => d1.filter((q) => q.lv === l).length), s.lv1, s.de1 + ": mức độ của đề 1 như đã ghi ở data/banks/index.js");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], s.pool + ": ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
  assert.deepEqual(Object.keys(M), [...new Set(d1.map((q) => q.topic))], s.pool + ": ma trận đủ các chủ đề của đề 1, đúng chữ và thứ tự");
  assert.deepEqual(Object.keys(M), [...new Set(d2.map((q) => q.topic))], s.de2 + ": đủ chủ đề của đề 1, đúng thứ tự");
  Object.entries(M).forEach(([t, v]) => {
    assert.equal(d1.filter((q) => q.topic === t).length, sum(v), `${s.pool}: số câu của chủ đề ${t} như đề 1`);
    assert.deepEqual([1, 2, 3].map((l) => dem(d2, t, l)), v, `${s.de2} đúng ma trận ở chủ đề ${t}`);
    v.forEach((k, i) => assert.ok(dem(K, t, i + 1) >= (s === A ? 2 : 1) * k, `${s.pool}: ô (${t}, mức ${i + 1}) rút ${k} câu mà kho có ${dem(K, t, i + 1)}`));
  });
  mine.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, `${s.pool}: câu riêng ở ô (${q.topic}, mức ${q.lv}) không rút câu: ${q.q.slice(0, 50)}`));
  if (THEM[s.pool]) { // câu thêm đúng số câu từng ô ở THEM; chủ đề có câu thêm: từ 10 câu chấm tự động, thêm từ 4 câu thì có ít nhất hai dạng
    const o = {}; mine.forEach((q) => { const k = q.topic + "|" + q.lv; o[k] = (o[k] || 0) + 1; });
    assert.deepEqual(o, THEM[s.pool], s.pool + ": câu riêng đúng số câu từng ô ghi ở THEM");
    [...new Set(mine.map((q) => q.topic))].forEach((t) => {
      const k = new Set(BANKS.filter((b) => b.file === p.file).flatMap((b) => b.questions).filter((q) => q.topic === t && q.type !== "essay").map((q) => Quiz.key(q))).size, r = mine.filter((q) => q.topic === t);
      assert.ok(k >= 10, `chủ đề “${t}” có ${k} câu chấm tự động, cần từ 10 câu cho đề “Ôn chủ đề”`); assert.ok(r.length < 4 || new Set(r.map((q) => q.type)).size >= 2, `câu thêm của chủ đề “${t}” có ít nhất hai dạng`);
    });
    // đã làm hết cả hai đề: ô nào có câu riêng thì rút câu riêng trước
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(p, (q) => (q.src !== s.pool ? { done: 1, wrong: 0 } : null));
      Object.entries(M).forEach(([t, v]) => v.forEach((c, i) => assert.equal(d.questions.filter((q) => q.topic === t && q.lv === i + 1 && q.src === s.pool).length, Math.min(c, dem(mine, t, i + 1)), `${s.pool}: đã làm hết hai đề thì ô (${t}, mức ${i + 1}) rút câu riêng trước`)));
    }
  }
  assert.ok(K.filter((q) => q.type === "tf4").length >= 3 && !K.some((q) => q.type === "essay"), s.pool + ": ít nhất 3 câu đúng/sai 4 ý, không có câu tự luận");
  // đoạn đọc (chỉ Tiếng Anh): mỗi đoạn 4 câu Reading mức 1-2-2-3, câu Reading nào cũng thuộc một đoạn của kho
  const P = p.passages || {}, byP = {};
  K.filter((q) => q.p).forEach((q) => { assert.ok(P[q.p], `${s.pool}: đoạn ${q.p} không có trong kho`); assert.equal(q.topic, "Reading"); (byP[q.p] = byP[q.p] || []).push(q); });
  if (s === A) {
    assert.deepEqual(Object.keys(byP).sort(), ["duc", "hoa", "linh", "quang"], "kho Tiếng Anh có bốn đoạn đọc");
    Object.entries(byP).forEach(([k, qs]) => assert.deepEqual(qs.map((q) => q.lv).sort(), [1, 2, 2, 3], "đoạn " + k + " 4 câu mức 1-2-2-3"));
    assert.ok(K.filter((q) => q.topic === "Reading").every((q) => q.p), "câu Reading nào cũng có đoạn đọc");
  }
  const seen = new Set(), seenP = new Set();
  for (let k = 0; k < 300; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, 25);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    if (s === A) { const ps = new Set(d.questions.filter((q) => q.topic === "Reading").map((q) => q.p)); assert.equal(ps.size, 1, "Reading lấy trọn một đoạn"); ps.forEach((x) => seenP.add(x)); }
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.ok(mine.every((q) => seen.has(Quiz.key(q))), s.pool + ": 300 lần rút thử phải gặp đủ các câu riêng");
  if (s === A) assert.equal(seenP.size, 4, "300 lần rút thử phải gặp đủ bốn đoạn đọc");
  // học sinh đã làm hết đề 1 (đúng cả) vẫn rút được 25 câu chưa làm
  const hist = (q) => (q.src === s.de1 ? { done: 1, wrong: 0 } : null); // lịch sử câu như PoolHist
  for (let k = 0; k < 50; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, 25);
    assert.ok(d.questions.every((q) => q.src !== s.de1), s.pool + ": đã làm hết đề 1 thì không rút lại câu của đề 1");
  }
});
/* ---------- câu thêm theo THEM: dò lộ đáp án với mọi câu của kho, cả hai chiều (bộ dò của tests/lsdl-tin6-ck1.js) ----------
   Đáp án là số tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”); cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có
   hai bước liền nhau. Đáp án bằng chữ có ở câu kia thì in ra với DO_LO=1 để xem tay, danh sách đã xem ghi ở DA_XEM. */
const tu = (s) => String(s).normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean); // các chữ, giữ dấu
const coCum = (t, c) => (" " + tu(t).join(" ") + " ").includes(" " + tu(c).join(" ") + " "); // các chữ của c đứng liền nhau trong t
const truong = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.svg ? [H.chu(q.svg).map((c) => c.t).join(" | ")] : []).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => num(m[1]));
const ten = new Map(); CO_THEM.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => KHO[s.pool].filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("6-gk1-", "-") + "#" + (i + 1)))));
const TU_THUONG = new Set(["ta"]); // đáp án câu điền “Dân ta phải biết sử ta” là một tiếng thường gặp ở mọi câu
const doLo = (qs, xet, tenCau = (q) => ten.get(q)) => {
  const lo = [], chuLo = [];
  qs.forEach((q) => qs.forEach((p) => {
    if (p === q || !(xet(p) || xet(q))) return;
    const Tp = truong(p), at = `${tenCau(p)} → ${tenCau(q)}: `, co = (c) => Tp.some((t) => coCum(t, c));
    if (q.type === "num" && Tp.flatMap(soKQ).some((y) => close(y, q.ans))) lo.push(at + q.ans);
    if (q.type === "match") q.l.forEach((l, k) => { if (co(l) && co(q.r[k])) lo.push(at + l + " → " + q.r[k]); });
    if (q.type === "order") q.o.slice(1).forEach((b, k) => { if (co(q.o[k]) && co(b)) lo.push(at + q.o[k] + " | " + b); });
    (q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans.filter((a) => !/^[\d\s,.]+$/.test(a) && !TU_THUONG.has(a)) : []).filter(co).forEach((c) => chuLo.push(at + c));
  }));
  return { lo, chuLo };
};
const laThem = new Set(them), loAll = [], chuAll = [];
CO_THEM.forEach((s) => { const r = doLo(KHO[s.pool], (q) => laThem.has(q)); loAll.push(...r.lo); chuAll.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem: “phía nam” ở ý “Cổng ở phía nam của nhà văn hoá” và ở lời giải “Phía nam Xích đạo là vĩ độ Nam” là vị trí khác, không nói hướng đi từ A đến B ở lược đồ có mũi tên bắc quay sang trái
const DA_XEM = ["lsdl-ngau-nhien#50 → lsdl-ngau-nhien#41: Phía nam", "lsdl-de2#16 → lsdl-ngau-nhien#41: Phía nam"];
assert.deepEqual(chuAll, DA_XEM, "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));
// bộ dò bắt được chỗ lộ cố ý viết sai: lời giải câu khác có “= 1,5”, cả hai vế một cặp nối, hai loại đèn liền nhau, lựa chọn đúng
{
  const tim = (has) => { const m = them.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, has); return m[0]; }, khac = tim("Mỗi bầy người nguyên thuỷ thường có");
  const lo = (q, x) => { const r = doLo([q, Object.assign({}, khac, { x: khac.x + " " + x })], () => true, (p) => p.q.slice(0, 8)); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(lo(tim("Duy vẽ trục thời gian"), "Không có số nào."), [], "câu không sửa thì không báo");
  assert.deepEqual(lo(tim("Duy vẽ trục thời gian"), "Trên trục: 150 000 : 100 000 = 1,5 (cm)."), ["1.5"]);
  assert.deepEqual(lo(tim("Có nhiều cách học lịch sử"), "Tận mắt ngắm đồ vật thời xưa thì đi thăm bảo tàng."), ["Tận mắt ngắm đồ vật thời xưa → Đi thăm bảo tàng"]);
  assert.deepEqual(lo(tim("Xếp các loại đèn"), DEN[2] + " rồi đến " + DEN[3] + "."), [DEN[2] + " | " + DEN[3]]);
  assert.deepEqual(lo(tim("cụ tổ của dòng họ mình tên gì"), "Con cháu ghi vào gia phả."), ["Gia phả"]);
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
    assert.ok(SACH.some((f) => f.includes(path.join("lop-6", "lich-su-dia-li-6"))), "OnUp-Book có Lịch sử và Địa lí 6");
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
console.log(n, "câu đã tính lại (câu có phép tính của ba ngân hàng, câu thêm theo THEM), " + DAP_AN.length + " câu trắc nghiệm so với bảng đáp án, " + caiLoi + " lỗi cài vào câu thêm đều bị báo; kho " + kho.length + " câu (" + them.length + " câu thêm cho chủ đề ít câu), 3 ma trận 10 – 8 – 7.");
console.log("MATH OK");
