// Kiểm tra ngân hàng Ngữ văn 11 cuối năm của Phiên N11-ck2-van (data/banks/11-van.js, van11-ck2-*), theo mẫu tests/van11-gk2.js,
// tests/van10-ck2.js (cách dò lộ, so sách, so kho khác như tests/soat-nhap.js). Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số
// đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho lớp 11 (đoạn “Chung của các phiên lớp 11” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại bằng code:
// – thơ chữ Hán «Dạ hành» của Nguyễn Du: phiên âm đối chiếu từng chữ với nguyên văn chữ Hán ghi ở HAN (âm Hán Việt ở AM; nguyên văn theo
//   thivien.net), thể thơ tính từ số câu, số chữ, thanh của chữ cuối câu vần và câu không vần, dịch nghĩa mỗi cặp câu một câu và có ý của cặp
//   câu ấy (Y);
// – đoạn «Truyện Kiều» (câu 1515–1522), hai bài hát nói («Chí làm trai» của Nguyễn Công Trứ, «Phong cảnh Hương Sơn» của Chu Mạnh Trinh), đoạn
//   trích «Văn tế Trương Định» của Nguyễn Đình Chiểu: từng dòng khớp nguồn ghi ở NGUON (bản trên Wikisource, đối chiếu thivien.net; chỉ đổi cách
//   đặt dấu thanh kiểu cũ, bỏ gạch nối); lục bát đúng số tiếng 6–8; hát nói số chữ mỗi câu thay đổi, câu cuối sáu chữ, hai câu chữ Hán của
//   «Chí làm trai» đối chiếu từng chữ với nguyên văn (HAN); văn tế mở đầu bằng «Hỡi ơi!», các cặp câu đối có vế cùng số tiếng;
// – kí người soạn viết: thể ghi ở tên đoạn khớp bảng KI; người viết xưng «tôi»; truyện kí có mốc năm, số liệu, lời nhân vật dẫn trực tiếp và chỗ
//   người viết hình dung, đoán định; văn bản thông tin (VBTT): đề mục, mốc năm tăng dần, từ ngữ chỉ thứ tự, so sánh, nhân quả đúng như cách tổ
//   chức thông tin ghi ở bảng; văn bản nghị luận (NL): luận đề sau «Theo tôi», các từ ngữ đánh dấu luận điểm theo thứ tự; phép tính tính lại;
// – mọi hình (10 hình của chủ đề «Sử dụng phương tiện phi ngôn ngữ», 1 hình của đoạn đọc) đọc lại bằng code rồi so với bảng HINH: biểu đồ cột
//   (trục số, chiều cao cột khớp số ở đỉnh cột), biểu đồ tròn (góc từng phần khớp số %), bảng (chữ của từng ô), sơ đồ Venn (chữ ở phần riêng
//   hay phần chung), sơ đồ ô và mũi tên (đường đi theo chiều mũi tên), biểu đồ thời gian (các mốc cách nhau đúng theo số năm), sơ đồ cây;
// – tiếng Việt: câu đối (DOI: hai vế cùng số tiếng, các cặp sóng đôi theo vị trí), câu thường (THUONG), khuôn lặp lại ở đầu các vế, cụm kết
//   hợp bất thường (KET_HOP; «hong» đi với vật bị ướt là cách nói thường: HONG_VAT); cách giải thích nghĩa của từ theo bảng (YEU_TO, DUNG_YT: nghĩa
//   từng yếu tố; DONG, TRAI: từ đồng nghĩa, trái nghĩa; LOAI: loại chung của lời giải thích bằng khái niệm; DE_HIEU, VAN_CANH);
// rồi CHECKS tính lại đáp án từng câu (mỗi câu chấm tự động khớp đúng một mục theo chữ của đề bài; câu đúng/sai 4 ý tính từng ý). Kiểm tra ma
// trận (ôn Bài 6, 7 mỗi bài [1, 1, 1] đúng chữ chủ đề của kho giữa kì II; trọng tâm Bài 8, 9 mỗi bài [2, 2, 2]; mỗi đề cố định một đoạn 3 câu
// mức 1-2-3 mỗi bài ôn, hai đoạn mỗi bài trọng tâm, phần câu riêng hai đoạn mỗi bài trọng tâm; hai chủ đề tiếng Việt ôn đúng chữ của kho giữa
// kì II; «Sử dụng phương tiện phi ngôn ngữ», «Cách giải thích nghĩa của từ» mỗi chủ đề từ 10 câu chấm tự động trong kho này, câu phương tiện
// phi ngôn ngữ nào cũng có hình; Viết chỉ có tự luận, đủ bốn kiểu bài của Bài 6–9), ngữ liệu (không dùng văn bản đọc của sách), note (X86), lịch
// thi, dạng câu (mọi câu đúng/sai 4 ý khác kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một
// phần ba và cộng lại không dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng,
// rút thử, đề “Ôn chủ đề” (rút chung câu cùng chủ đề của kho giữa kì II), dò lộ đáp án giữa mọi cặp câu của kho, lời dặn và giữa câu cùng chủ đề
// của kho này với kho giữa kì II (DA_XEM), so với kho Ngữ văn 9, 10, 12 và kho Ngữ văn 11 giữa kì II (đề bài không gần trùng, đoạn đọc không
// dùng lại câu văn), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (Ngữ văn 11 hai tập trước tiên; không chuỗi 8 từ nào trùng;
// DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van11-ck2.js → in VAN11 CK2 OK.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;
const S = { de1: "van11-ck2-de1", de2: "van11-ck2-de2", pool: "van11-ck2-ngau-nhien" };
const GK2 = { de1: "van11-gk2-de1", de2: "van11-gk2-de2", pool: "van11-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const thuong = (s) => tieng(s).join(" ").toLowerCase();

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 11); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "11-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van11-ck2-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, ...s) => { s.forEach((x) => assert.ok(doan(id).includes(x), `đoạn ${id} phải có «${x}»`)); return true; };
const khongCo = (id, ...s) => { s.forEach((x) => assert.ok(!doan(id).includes(x), `đoạn ${id} không được có «${x}»`)); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
const tf = (q, rules) => q.o.map((o) => { const r = rules.filter(([re]) => re.test(o)); assert.equal(r.length, 1, "ý cần đúng một cách tính: " + o); return r[0][1](); });
const trongNgoac = (q) => /«([^»]+)»/.exec(q.q)[1];
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const dong = (id) => doan(id).split("\n").filter((l) => l.trim());
// phần của bài thơ chữ Hán: “Phiên âm:”, “Dịch nghĩa:”
const phan = (id, ten2) => { const t = doan(id), i = t.indexOf(ten2 + ":\n"); assert.ok(i >= 0, `đoạn ${id} có phần ${ten2}`); const r = t.slice(i + ten2.length + 2); const j = r.search(/\n(Phiên âm|Dịch nghĩa):/); return (j < 0 ? r : r.slice(0, j)).split("\n").filter((l) => l.trim()); };
// dòng thơ, câu văn tế: bỏ lời dẫn, chú thích (trong ngoặc đơn) và dấu lược «[…]»
const dongTho = (id) => dong(id).filter((l) => !/^\(/.test(l.trim()) && l.trim() !== "[…]");
const chuThich = (id) => dong(id).filter((l) => /^\(.*\)$/.test(l.trim())).slice(-1)[0] || "";
const doanVan = (id) => doan(id).split("\n").filter((l) => l.trim());
const cauCuoi = (id) => { const c = doanVan(id).slice(-1)[0].split(/(?<=[.!?])\s+/); return c[c.length - 1]; };

/* ---------- thơ chữ Hán: phiên âm đối chiếu nguyên văn (thivien.net, đối chiếu từng chữ) ---------- */
// «Dạ hành» (tập «Thanh Hiên thi tập»); hai câu chữ Hán trong bài hát nói «Chí làm trai» là thơ của Văn Thiên Tường (nguyên văn theo bản trên Wikisource)
const HAN = {
  "da-hanh": ["老納安眠鴻嶺雲", "浮鷗靜宿煖沙津", "南溟殘月浮千里", "古陌寒風共一人", "黑夜何其迷失曉", "白頭無賴拙藏身", "不愁久露霑衣袂", "且喜鬚眉不染塵"],
};
const HAN_HN = { "chi-lam-trai": { tu: 5, han: ["人生自古誰無死", "留取丹心照汗青"] } };
// âm Hán Việt (viết như sách Kết nối tri thức: lí, kì, mi)
const AM = {
  老: "lão", 納: "nạp", 安: "an", 眠: "miên", 鴻: "hồng", 嶺: "lĩnh", 雲: "vân", 浮: "phù", 鷗: "âu", 靜: "tĩnh", 宿: "túc", 煖: "noãn", 沙: "sa", 津: "tân",
  南: "nam", 溟: "minh", 殘: "tàn", 月: "nguyệt", 千: "thiên", 里: "lí", 古: "cổ", 陌: "mạch", 寒: "hàn", 風: "phong", 共: "cộng", 一: "nhất", 人: "nhân",
  黑: "hắc", 夜: "dạ", 何: "hà", 其: "kì", 迷: "mê", 失: "thất", 曉: "hiểu", 白: "bạch", 頭: "đầu", 無: "vô", 賴: "lại", 拙: "chuyết", 藏: "tàng", 身: "thân",
  不: "bất", 愁: "sầu", 久: "cửu", 露: "lộ", 霑: "triêm", 衣: "y", 袂: "duệ", 且: "thả", 喜: "hỉ", 鬚: "tu", 眉: "mi", 染: "nhiễm", 塵: "trần",
  生: "sinh", 自: "tự", 誰: "thuỳ", 死: "tử", 留: "lưu", 取: "thủ", 丹: "đan", 心: "tâm", 照: "chiếu", 汗: "hãn", 青: "thanh",
};
// ý của từng cặp câu phải có trong câu dịch nghĩa tương ứng (dịch nghĩa viết mỗi cặp câu một câu)
const Y = { "da-hanh": [["Nhà sư già", "Hồng Lĩnh", "chim âu", "bến cát ấm"], ["trăng tàn", "biển phía nam", "con đường cũ", "một người", "gió lạnh"], ["Đêm đen", "chưa thấy sáng", "đầu đã bạc", "nương tựa", "giấu mình"], ["sương", "tay áo", "râu mày", "bụi trần"]] };
const TAP = { "da-hanh": "Thanh Hiên thi tập" };
const theTho = (lines) => { const n = lines.map((l) => tieng(l).length); return lines.length === 8 && n.every((x) => x === 7) ? "Thất ngôn bát cú Đường luật" : lines.length === 4 && n.every((x) => x === 7) ? "Thất ngôn tứ tuyệt Đường luật" : null; };
const cauVan = (lines) => (lines.length === 8 ? [1, 2, 4, 6, 8] : [1, 2, 4]);
const amCua = (han) => [...han].map((c) => { assert.ok(AM[c], "thiếu âm Hán Việt của chữ " + c); return AM[c]; });
Object.entries(HAN).forEach(([id, han]) => {
  const pa = phan(id, "Phiên âm");
  assert.equal(pa.length, han.length, id + ": phiên âm đủ số câu của nguyên văn");
  pa.forEach((l, i) => assert.deepEqual(tieng(l.toLowerCase()), amCua(han[i]), `${id}, câu ${i + 1}: phiên âm khớp nguyên văn ${han[i]}`));
  assert.ok(theTho(pa), id + ": thơ Đường luật bảy chữ");
  pa.forEach((l, i) => assert.equal(thanh(tieng(l).pop()), cauVan(pa).includes(i + 1) ? "B" : "T", `${id}, câu ${i + 1}: ${cauVan(pa).includes(i + 1) ? "vần bằng" : "không vần, chữ cuối thanh trắc"}`));
  const dn = phan(id, "Dịch nghĩa").join(" ").split(/(?<=[.?!])\s+/).filter(Boolean);
  assert.equal(dn.length, han.length / 2, id + ": dịch nghĩa mỗi cặp câu một câu");
  Y[id].forEach((ys, k) => ys.forEach((y) => assert.ok(dn[k].includes(y), `${id}: câu dịch nghĩa ${k + 1} phải có «${y}»`)));
  assert.ok(/thơ chữ Hán/.test(PSG[id].title) && /Nguyễn Du/.test(PSG[id].title) && PSG[id].title.includes("«" + TAP[id] + "»") && /dịch nghĩa: người soạn/.test(PSG[id].title), id + ": tên đoạn ghi tác giả, thơ chữ Hán, tên tập, dịch nghĩa của người soạn");
});
const dichNghia = (id) => phan(id, "Dịch nghĩa").join(" ").split(/(?<=[.?!])\s+/).filter(Boolean);

/* ---------- «Truyện Kiều», hát nói, văn tế: từng dòng khớp nguồn ---------- */
// Nguồn: bản trên vi.wikisource.org («Truyện Kiều» bản Nôm Chiêm Vân Thị; «Chí làm trai»; «Phong cảnh Hương Sơn»; «Văn tế Trương Định»), đối
// chiếu thivien.net (Hồi 14 «Truyện Kiều»; «Chí làm trai»; «Hương Sơn phong cảnh ca»; «Văn tế Trương Định»). Chỗ hai nguồn khác, hoặc nguồn ghi
// dị bản: «Truyện Kiều» câu 1518 «ngày/bữa/đêm này», 1521 «hồng/vương» (thivien.net ghi thêm dị bản; giữ chữ chung của hai nguồn); «Chí làm trai»:
// Wikisource ghi dị bản ở 8 câu, giữ chữ ghi trước của Wikisource, trừ câu 9 «mưa dồn» (Wikisource gõ nhầm «mua dồn»; thivien.net «mưa dồn»);
// thivien.net khác ở «vay giả, giả vay», «ai nhục với ai vinh», «dời núi», «tiếng anh hùng»; «Phong cảnh Hương Sơn»: giữ chữ ghi trước của
// Wikisource, thivien.net thêm hai câu mưỡu ở đầu và khác ở «Chập chờn» (câu 14), «khéo ra tay xếp đặt» (câu 16); «Văn tế Trương Định»: hai nguồn
// như nhau ở các câu trích. Câu hỏi không hỏi vào chỗ có dị bản.
const NGUON = {
  "tien-thuc-sinh": { tac: "Truyện Kiều", the: "lục bát", tu: 1515, dong: ["Thương nhau xin nhớ lời nhau,", "Năm chầy cũng chẳng đi đâu mà chầy.", "Chén đưa nhớ bữa hôm nay,",
    "Chén mừng xin đợi ngày này năm sau!", "Người lên ngựa kẻ chia bào,", "Rừng phong thu đã nhuốm màu quan san.", "Dặm hồng bụi cuốn chinh an,", "Trông người đã khuất mấy ngàn dâu xanh."] },
  "chi-lam-trai": { tac: "Chí làm trai", tacGia: "Nguyễn Công Trứ", the: "hát nói", dong: ["Vòng trời đất dọc ngang, ngang dọc;", "Nợ tang bồng vay trả, trả vay.", "Chí làm trai nam, bắc, đông, tây,",
    "Cho phỉ sức vẫy vùng trong bốn bể.", "Nhân sinh tự cổ thùy vô tử,", "Lưu thủ đan tâm chiếu hãn thanh.", "Đã hẳn rằng ai nhục, ai vinh,", "Mấy kẻ biết anh hùng khi vị ngộ.",
    "Cũng có lúc mưa dồn sóng vỗ", "Quyết ra tay buồm lái với cuồng phong.", "Chí những toan xẻ núi, lấp sông,", "Làm nên tiếng phi thường đâu đấy tỏ,", "Đường mây rộng thênh thênh cử bộ,",
    "Nợ tang bồng trang trắng vỗ tay reo.", "Thảnh thơi thơ túi, rượu bầu."] },
  "huong-son": { tac: "Phong cảnh Hương Sơn", tacGia: "Chu Mạnh Trinh", the: "hát nói", dong: ["Bầu trời, cảnh bụt,", "Thú Hương-sơn ao ước bấy lâu nay!", "Kìa non non, nước nước, mây mây,",
    "« Đệ nhất động », hỏi là đây có phải?", "Thỏ-thẻ rừng mai chim cúng trái;", "Lửng-lơ khe Yến cá nghe kinh.", "Thoảng bên tai một tiếng chày kình,", "Khách tang-hải giật mình trong giấc mộng!",
    "Này suối Giải oan, này chùa Cửa võng,", "Này am Phật-tích, này động Tuyết-quynh.", "Nhác trông lên, ai khéo vẽ hình:", "Đá ngũ sắc long-lanh như gấm dệt.", "Thăm-thẳm một hang lồng bóng nguyệt,",
    "Gập-ghềnh mấy lối uốn thang mây.", "Chừng giang-sơn còn đợi ai đây?", "Hay tạo-hóa sẽ ra tay sắp-đặt?", "Lần tràng-hạt, niệm: Nam-vô Phật!", "Cửa từ-bi công-đức biết là bao.", "Càng trông, phong-cảnh càng yêu."] },
  "te-truong-dinh": { tac: "Văn tế Trương Định", tacGia: "Nguyễn Đình Chiểu", the: "văn tế", dong: ["Hỡi ơi!", "Giặc cỏ bò lan;", "Tướng-quân mắc hại.",
    "Ngọn khói Tây-bang đóng đó, cõi biên còn trống đánh sơn-lâm;", "Bóng sao Võ-khúc về đâu, đêm thu vắng tiếng canh dinh-trại.",
    "Chợt thấy cánh buồm lai sứ, việc giảng-hòa những tưởng rằng xong;", "Đã đành tấm giấy tựu phong, phận thần-tử há đâu dám cãi.",
    "Bởi lòng chúng chẳng nghe thiên-tử chiếu, đón ngăn mấy dặm mã tiền;", "Theo bụng dân phải chịu tướng-quân-phù, gánh-vác một vai khổn ngoại.",
    "Vì nước tấm thân đã nấy, còn mất cũng cam;", "Giúp đời cái nghĩa đáng làm, nên hư nào nại."] },
};
// đổi cách đặt dấu thanh kiểu cũ (thúy, hòa) sang kiểu sách Kết nối tri thức (thuý, hoà), bỏ gạch nối, dấu câu, chữ hoa
const kieuMoi = (s) => String(s).normalize("NFD").replace(/([oO])([̣̀́̃̉])([aAeE])(?![\p{L}\p{M}])/gu, "$1$3$2").replace(/([uU])([̣̀́̃̉])([yY])(?![\p{L}\p{M}])/gu, "$1$3$2").normalize("NFC");
const chuanTho = (s) => thuong(kieuMoi(s).replace(/-/g, " "));
Object.entries(NGUON).forEach(([id, n]) => {
  const dt = dongTho(id);
  assert.deepEqual(dt.map(chuanTho), n.dong.map(chuanTho), id + ": từng dòng khớp nguồn");
  assert.ok(PSG[id].title.includes("«" + n.tac + "»") || PSG[id].title.startsWith(n.tac + " "), id + ": tên đoạn ghi tên tác phẩm");
  assert.ok(PSG[id].title.includes(n.tacGia || "Nguyễn Du"), id + ": tên đoạn ghi tác giả");
  assert.ok(/^\([^)]*:/.test(chuThich(id)) && /\)$/.test(doan(id).trim()), id + ": có chú thích từ ngữ của người soạn ở cuối");
});
// lục bát: số dòng khớp số câu ở tên đoạn, câu sáu tiếng nối câu tám tiếng
{
  const id = "tien-thuc-sinh", n = NGUON[id], m = /câu (\d+)–(\d+)/.exec(PSG[id].title), dt = dongTho(id);
  assert.ok(m && +m[1] === n.tu && +m[2] === n.tu + n.dong.length - 1, id + ": tên đoạn ghi đúng số câu");
  dt.forEach((l, i) => assert.equal(tieng(l).length, i % 2 ? 8 : 6, `${id}, dòng ${i + 1}: lục bát`));
}
const theThoNom = (id) => { const n = dongTho(id).map((l) => tieng(l).length); return n.every((x, i) => x === [6, 8][i % 2]) ? "Lục bát" : null; };
// hát nói: số chữ mỗi câu thay đổi (4–8 chữ), câu cuối sáu chữ; hai câu chữ Hán của «Chí làm trai» khớp nguyên văn
const soChu = (id) => dongTho(id).map((l) => tieng(l).length);
["chi-lam-trai", "huong-son"].forEach((id) => {
  const n = soChu(id);
  assert.ok(n.every((x) => x >= 4 && x <= 8) && new Set(n).size >= 2, id + ": hát nói, số chữ mỗi câu thay đổi trong khoảng 4–8");
  assert.equal(n[n.length - 1], 6, id + ": câu cuối sáu chữ");
  assert.ok(/bài hát nói của/.test(PSG[id].title), id + ": tên đoạn ghi thể hát nói");
});
const cauHan = (id) => { const h = HAN_HN[id]; return dongTho(id).slice(h.tu - 1, h.tu - 1 + h.han.length); };
Object.entries(HAN_HN).forEach(([id, h]) => cauHan(id).forEach((l, i) => assert.deepEqual(tieng(kieuMoi(l).toLowerCase()), amCua(h.han[i]), `${id}: câu chữ Hán ${h.tu + i} khớp nguyên văn ${h.han[i]}`)));
// văn tế: mở đầu bằng tiếng than; câu đối (vế kết thúc bằng dấu chấm phẩy rồi vế đối kết thúc bằng dấu chấm): hai vế cùng số tiếng, từng đoạn ngăn
// bằng dấu phẩy cũng cùng số tiếng
const capDoi = (id) => { const dt = dongTho(id), ra = []; dt.forEach((l, i) => { if (/;$/.test(l.trim()) && dt[i + 1] && /\.$/.test(dt[i + 1].trim())) ra.push([l, dt[i + 1]]); }); return ra; };
{
  const id = "te-truong-dinh", c = capDoi(id);
  assert.equal(dongTho(id)[0], "Hỡi ơi!", id + ": mở đầu bằng tiếng than");
  assert.ok(c.length >= 4, id + ": có các cặp câu đối");
  c.forEach(([a, b]) => { const va = a.split(", ").map((x) => tieng(x).length), vb = b.split(", ").map((x) => tieng(x).length); assert.deepEqual(va, vb, `${id}: hai vế đối cùng số tiếng: ${a} / ${b}`); });
}

/* ---------- kí người soạn viết ---------- */
const KI = { "meo-tam-the": "tản văn", "day-boi": "truyện kí" };
const DOAN_DINH = /Tôi không biết|như thể/;
const nam = (id) => (doan(id).match(/\b(19|20)\d\d\b/g) || []).map(Number);
Object.entries(KI).forEach(([id, the]) => {
  assert.ok(PSG[id].title.endsWith("(người soạn viết theo lối " + the + ")"), id + ": tên đoạn ghi thể " + the);
  assert.ok(/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(doan(id)), id + ": người viết xưng «tôi»");
  if (the === "truyện kí") {
    assert.ok(nam(id).length >= 2, id + ": truyện kí có mốc năm");
    assert.ok(/«[^»]+»/.test(doan(id)), id + ": truyện kí dẫn trực tiếp lời nhân vật");
    assert.ok(DOAN_DINH.test(doan(id)), id + ": truyện kí có chỗ người viết hình dung, đoán định");
  } else assert.equal(nam(id).length, 0, id + ": tản văn không cần mốc năm");
});

/* ---------- văn bản thông tin, văn bản nghị luận người soạn viết ---------- */
// cách tổ chức thông tin (Tri thức ngữ văn Bài 8): từ ngữ đánh dấu phải có trong đoạn
const VBTT = { "cuc-quang": "nhân quả", "xe-dap": "thời gian", "mua-phun-mua-rao": "so sánh", "mua-bao": "tầm quan trọng", "ca-heo": "nhân quả", "ngu-du-giac": "số liệu khảo sát" };
const deMuc = (id) => doanVan(id).filter((l) => /^\d\. /.test(l));
const namDauDoan = (id) => doanVan(id).map((l) => { const m = /^(?:Đến những năm |Những năm |Năm |Ba năm sau, năm )(\d{4})/.exec(l); return m ? +m[1] : null; }).filter((x) => x);
const THU_TU = ["Thứ nhất", "Thứ hai", "Thứ ba", "Cuối cùng"];
const viTri = (id, ds) => ds.map((x) => doan(id).indexOf(x));
Object.entries(VBTT).forEach(([id, c]) => {
  assert.ok(/\(người soạn viết/.test(PSG[id].title), id + ": tên đoạn ghi người soạn viết");
  if (c === "nhân quả") assert.ok(/Vì thế/.test(doan(id)) && /Vì sao/.test(doan(id)), id + ": có từ ngữ chỉ quan hệ nhân quả");
  if (c === "thời gian") { const y = namDauDoan(id); assert.ok(y.length >= 4 && y.every((x, i) => !i || x > y[i - 1]), id + ": các mốc năm ở đầu đoạn tăng dần"); }
  if (c === "so sánh") assert.ok(["Ngược lại", "cũng khác", "song "].every((x) => doan(id).includes(x)), id + ": có từ ngữ so sánh, tương phản");
  if (c === "tầm quan trọng") { const v = viTri(id, THU_TU); assert.ok(v.every((x, i) => x >= 0 && (!i || x > v[i - 1])), id + ": các từ chỉ thứ tự đứng theo thứ tự"); assert.ok(/quan trọng nhất/.test(doan(id))); }
});
// đề mục dạng câu hỏi của văn bản về cực quang
assert.equal(deMuc("cuc-quang").length, 3, "cuc-quang: ba đề mục"); deMuc("cuc-quang").forEach((l) => assert.ok(/\?$/.test(l), "đề mục là câu hỏi: " + l));
// mốc năm của văn bản về xe đạp: «Ba năm sau, năm 1888» tính lại từ năm 1885
{ const y = namDauDoan("xe-dap"); assert.deepEqual(y, [1817, 1860, 1870, 1885, 1888], "xe-dap: các mốc"); assert.equal(1885 + 3, 1888); coTrong("xe-dap", "Ba năm sau, năm 1888"); }
// văn bản nghị luận: luận đề sau «Theo tôi» ở đoạn đầu; các từ ngữ đánh dấu luận điểm theo thứ tự, mỗi từ mở đầu một đoạn
const NL = { "de-mai-tinh": ["Trước hết", "Hơn nữa", "Tuy vậy"], "hanh-dong-nho": ["Trước hết", "Thứ hai", "Thứ ba", "Dĩ nhiên"], "dung-xem": ["Trước hết", "Bên cạnh đó"] };
const luanDe = (id) => { const m = /Theo tôi, ([^.]+\.)/.exec(doanVan(id)[0]); assert.ok(m, id + ": đoạn đầu có «Theo tôi»"); return m[1].charAt(0).toUpperCase() + m[1].slice(1); };
Object.entries(NL).forEach(([id, ds]) => {
  assert.ok(/\(người soạn viết\)$/.test(PSG[id].title), id + ": tên đoạn ghi người soạn viết");
  luanDe(id);
  const dv = doanVan(id); ds.forEach((x) => assert.equal(dv.filter((l) => l.startsWith(x + ",")).length, 1, `${id}: một đoạn mở đầu bằng «${x}»`));
  const v = ds.map((x) => dv.findIndex((l) => l.startsWith(x + ","))); assert.ok(v.every((x, i) => !i || x > v[i - 1]), id + ": các từ đánh dấu theo thứ tự");
});
// phép tính về số chai nhựa: 1 000 học sinh × 1 chai × khoảng 170 ngày = khoảng 170 000 chai
{ coTrong("hanh-dong-nho", "một trường có một nghìn học sinh", "một chai nhựa mỗi ngày", "khoảng một trăm bảy mươi ngày", "chừng một trăm bảy mươi nghìn chai"); assert.equal(1000 * 1 * 170, 170000); }

/* ---------- đọc hình SVG ---------- */
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: m[2] }));
const N = (a, k) => +a[k];
const gan = (x, y, e = 0.051) => Math.abs(x - y) < e;
const val = (s) => { const m = /^\d+(?:,\d+)?$/.exec(String(s).trim()); assert.ok(m, "không đọc được số “" + s + "”"); return +String(s).trim().replace(",", "."); };
const gocDo = (cx, cy, x, y) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
const vong = (a) => ((a % 360) + 360) % 360;
// chú giải: ô vuông 16 × 16 tô màu, chữ ngay bên phải (cách 24, chân chữ thấp hơn đỉnh ô 13)
const chuGiai = (svg) => tags(svg, "rect").filter((r) => N(r, "width") === 16 && N(r, "height") === 16).map((r) => {
  const t = texts(svg).filter((x) => gan(+x.x, N(r, "x") + 24) && gan(+x.y, N(r, "y") + 13));
  assert.equal(t.length, 1, "ô chú giải có đúng một chữ bên phải"); return { fill: r.fill, ten: t[0].t };
});
// biểu đồ tròn: [{ ten, v }] theo chiều kim đồng hồ từ đỉnh
const docTron = (svg) => {
  const cg = chuGiai(svg), tx = texts(svg);
  assert.equal(new Set(cg.map((c) => c.fill)).size, cg.length, "mỗi ô chú giải một màu");
  const phan2 = tags(svg, "path").map((pp) => {
    const m = /^M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+) 0 ([01]) 1 ([\d.]+) ([\d.]+) Z$/.exec(pp.d);
    assert.ok(m, "phần của biểu đồ tròn là một hình quạt: " + pp.d);
    const [cx, cy, x0, y0, r, r2, lon, x1, y1] = m.slice(1).map(Number);
    assert.ok(r === r2 && gan(Math.hypot(x0 - cx, y0 - cy), r, 0.15) && gan(Math.hypot(x1 - cx, y1 - cy), r, 0.15), "hai đầu cung nằm trên đường tròn");
    const a0 = gocDo(cx, cy, x0, y0), d = vong(gocDo(cx, cy, x1, y1) - a0);
    assert.equal(lon, d > 180 ? 1 : 0, "cờ cung lớn khớp số đo của phần");
    const c = cg.find((g) => g.fill === pp.fill); assert.ok(c, "màu của phần có trong chú giải");
    const nhan = tx.filter((t) => /^\d+%$/.test(t.t) && Math.hypot(+t.x - cx, +t.y - 5 - cy) < r && vong(gocDo(cx, cy, +t.x, +t.y - 5) - a0) < d);
    assert.equal(nhan.length, 1, "mỗi phần một số % ở trong");
    const v = +nhan[0].t.slice(0, -1);
    assert.ok(Math.abs(d / 3.6 - v) < 0.3, `phần “${c.ten}”: góc ${d.toFixed(1)}° khớp ${v}%`);
    return { a0, ten: c.ten, v };
  });
  assert.equal(sum(phan2.map((x) => x.v)), 100, "các phần cộng lại 100%");
  assert.deepEqual(phan2.map((x) => x.ten).sort(), cg.map((c) => c.ten).sort(), "đủ các phần của chú giải");
  return phan2.sort((a, b) => vong(a.a0 + 90) - vong(b.a0 + 90)).map(({ ten: t, v }) => ({ ten: t, v }));
};
// biểu đồ cột: { donVi, cot: [{ ten, v }] } theo thứ tự từ trái sang phải
const docCot = (svg) => {
  const tx = texts(svg), truc = tx.filter((t) => t["text-anchor"] === "end" && /^\d+(,\d+)?$/.test(t.t)).map((t) => ({ v: val(t.t), y: +t.y - 5 }));
  assert.ok(truc.length >= 4, "trục số có ít nhất 4 số");
  const s = truc.sort((a, b) => a.v - b.v), k = (s[0].y - s[s.length - 1].y) / (s[s.length - 1].v - s[0].v), day = s[0].y;
  assert.equal(s[0].v, 0, "trục số bắt đầu từ 0");
  s.forEach((n2) => assert.ok(gan(n2.y, day - k * n2.v), "số " + n2.v + " đặt đúng vạch"));
  const dv = tx.filter((t) => !t["text-anchor"]);
  assert.equal(dv.length, 1, "trục số ghi đơn vị"); assert.ok(+dv[0].y < day - k * s[s.length - 1].v, "đơn vị ghi ở đầu trục");
  const cot = tags(svg, "rect").map((r) => {
    assert.ok(gan(N(r, "y") + N(r, "height"), day, 0.11), "cột đứng trên đường đáy");
    const cx = N(r, "x") + N(r, "width") / 2, v = N(r, "height") / k;
    const dinh = tx.filter((t) => t["text-anchor"] === "middle" && gan(+t.x, cx, 0.11) && gan(+t.y, N(r, "y") - 6, 0.11));
    assert.equal(dinh.length, 1, "mỗi cột một số ở đỉnh"); assert.ok(gan(val(dinh[0].t), v, 0.01), `cột cao ${v.toFixed(2)}, ghi ${dinh[0].t}`);
    const duoi = tx.filter((t) => t["text-anchor"] === "middle" && gan(+t.x, cx, 0.11) && gan(+t.y, day + 20, 0.11));
    assert.equal(duoi.length, 1, "mỗi cột một tên ở dưới");
    return { x: cx, ten: duoi[0].t, v: val(dinh[0].t) };
  });
  return { donVi: dv[0].t, cot: cot.sort((a, b) => a.x - b.x).map(({ ten: t, v }) => ({ ten: t, v })) };
};
// sơ đồ Venn: { tenTrai, tenPhai, trai, giua, phai } (chữ đậm ở trên là tên hai hình tròn)
const docVenn = (svg) => {
  const c = tags(svg, "circle").sort((a, b) => N(a, "cx") - N(b, "cx"));
  assert.equal(c.length, 2, "sơ đồ Venn có hai hình tròn");
  const [A, B] = c.map((x) => ({ x: N(x, "cx"), y: N(x, "cy"), r: N(x, "r") }));
  assert.ok(Math.hypot(B.x - A.x, B.y - A.y) < A.r + B.r, "hai hình tròn chồng lên nhau");
  const trong = (o, t) => Math.hypot(+t.x - o.x, +t.y - 5 - o.y) < o.r - 4;
  const tx = texts(svg), ten2 = tx.filter((t) => t["font-weight"] === "700").sort((a, b) => +a.x - +b.x);
  assert.equal(ten2.length, 2, "hai tên ở trên"); ten2.forEach((t) => assert.ok(+t.y < A.y - A.r + 5, "tên ở trên hình tròn"));
  const ra = { tenTrai: ten2[0].t, tenPhai: ten2[1].t, trai: [], giua: [], phai: [] };
  tx.filter((t) => !ten2.includes(t)).forEach((t) => { const a = trong(A, t), b = trong(B, t); assert.ok(a || b, "chữ nằm trong hình tròn: " + t.t); ra[a && b ? "giua" : a ? "trai" : "phai"].push(t.t); });
  return ra;
};
// sơ đồ cây: { nút: nút cha } theo nét dọc từ nút cha xuống và nét ngang tới chữ của nút con
const docCay = (svg) => {
  const tx = texts(svg), ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const cha = {};
  tx.forEach((t) => {
    const ngang = ln.find(([a, b, c, d]) => b === d && gan(b, +t.y - 5) && gan(c, +t.x - 6));
    if (!ngang) { assert.equal(t["font-weight"], "700", "nút gốc viết đậm: " + t.t); return; }
    const doc = ln.find(([a, b, c, d]) => a === c && gan(a, ngang[0]) && gan(d, ngang[1]));
    assert.ok(doc, "có nét dọc tới nút " + t.t);
    const ch = tx.filter((u) => gan(+u.y - 5 + 10, doc[1]) && +u.x < ngang[0]);
    assert.equal(ch.length, 1, "nét dọc bắt đầu ngay dưới đúng một nút cha: " + t.t);
    cha[t.t] = ch[0].t;
  });
  return cha;
};
// biểu đồ thời gian dọc: [[năm, chữ]]; các mốc cách nhau tỉ lệ với số năm
const docThoiGian = (svg) => {
  const tx = texts(svg), moc = tags(svg, "circle").map((c) => {
    const y = N(c, "cy"), nam2 = tx.filter((t) => t["text-anchor"] === "end" && /^\d{4}$/.test(t.t) && gan(+t.y, y + 5)), chu2 = tx.filter((t) => !t["text-anchor"] && gan(+t.y, y + 5));
    assert.equal(nam2.length, 1, "mỗi mốc một năm"); assert.equal(chu2.length, 1, "mỗi mốc một dòng chữ");
    return { y, nam: +nam2[0].t, chu: chu2[0].t };
  }).sort((a, b) => a.y - b.y);
  assert.ok(moc.length >= 3, "ít nhất 3 mốc");
  const k = (moc[1].y - moc[0].y) / (moc[1].nam - moc[0].nam);
  moc.forEach((m) => assert.ok(k > 0 && gan(m.y - moc[0].y, k * (m.nam - moc[0].nam)), "các mốc cách nhau theo đúng số năm"));
  return moc.map((m) => [m.nam, m.chu]);
};
// bảng: mảng các hàng, mỗi ô một chữ (chữ ở giữa ô)
const docBang = (svg) => {
  const ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const ys = [...new Set(ln.filter(([a, b, c, d]) => b === d).map((l) => l[1]))].sort((a, b) => a - b), xs = [...new Set(ln.filter(([a, b, c, d]) => a === c).map((l) => l[0]))].sort((a, b) => a - b);
  const bang2 = ys.slice(1).map(() => xs.slice(1).map(() => []));
  texts(svg).forEach((t) => {
    assert.equal(t["text-anchor"], "middle", "chữ của bảng căn giữa ô");
    const i = ys.findIndex((y, j) => j && +t.y - 5 < y) - 1, j = xs.findIndex((x, m) => m && +t.x < x) - 1;
    assert.ok(i >= 0 && j >= 0, "chữ nằm trong bảng: " + t.t);
    assert.ok(gan(+t.x, (xs[j] + xs[j + 1]) / 2, 0.11), "chữ ở giữa ô theo chiều ngang: " + t.t);
    bang2[i][j].push(t.t);
  });
  return bang2.map((h) => h.map((o) => { assert.equal(o.length, 1, "mỗi ô đúng một chữ"); return o[0]; }));
};
// sơ đồ ô và mũi tên: { o: [chữ], noi: [[ô trước, ô sau]] }
const docO = (svg) => {
  const tx = texts(svg), o = tags(svg, "rect").map((r) => {
    const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => N(r, k)), chu2 = tx.filter((t) => t["text-anchor"] === "middle" && +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.equal(chu2.length, 1, "mỗi ô một dòng chữ"); return { x, y, w, h, ten: chu2[0].t };
  });
  const tren = (b, px, py) => (gan(px, b.x, 0.6) || gan(px, b.x + b.w, 0.6)) && py >= b.y - 0.6 && py <= b.y + b.h + 0.6 || (gan(py, b.y, 0.6) || gan(py, b.y + b.h, 0.6)) && px >= b.x - 0.6 && px <= b.x + b.w + 0.6;
  const ln = tags(svg, "line").map((l) => ["x1", "y1", "x2", "y2"].map((k) => N(l, k)));
  const noi = tags(svg, "polygon").map((pg) => {
    const [dau] = pg.points.trim().split(/\s+/).map((s) => s.split(",").map(Number));
    const l = ln.find(([a, b, c, d]) => gan(Math.hypot(c - dau[0], d - dau[1]), 10, 0.2));
    assert.ok(l, "đầu mũi tên nối với một nét");
    const A = o.filter((b) => tren(b, l[0], l[1])), B = o.filter((b) => tren(b, dau[0], dau[1]));
    assert.equal(A.length, 1, "mũi tên đi ra từ cạnh của đúng một ô"); assert.equal(B.length, 1, "mũi tên chỉ vào cạnh của đúng một ô");
    return [A[0].ten, B[0].ten];
  });
  return { o: o.map((b) => b.ten), noi };
};
// đường đi theo mũi tên: bắt đầu ở ô không có mũi tên chỉ vào, mỗi ô ra đúng một mũi tên (trừ ô cuối)
const duongDi = (noi) => {
  const vao = new Set(noi.map((x) => x[1])), dau = noi.map((x) => x[0]).filter((x) => !vao.has(x));
  assert.equal(new Set(dau).size, 1, "đường đi có một điểm đầu");
  const ra = [dau[0]];
  for (;;) { const tiep = noi.filter((x) => x[0] === ra[ra.length - 1]); if (!tiep.length) break; assert.equal(tiep.length, 1, "mỗi ô một mũi tên đi ra"); ra.push(tiep[0][1]); }
  assert.equal(ra.length, noi.length + 1, "mũi tên nối thành một đường"); return ra;
};

/* ---------- hình: số liệu đọc lại bằng code phải bằng bảng ghi ở đây ---------- */
const HINH = [ // [chữ của đề bài, hay "đoạn <mã>"; hàm đọc; số liệu]
  ["Một làng nghề làm gốm ghi lại số lượt khách", docCot, { donVi: "nghìn lượt", cot: [{ ten: "2023", v: 35 }, { ten: "2024", v: 50 }, { ten: "2025", v: 65 }, { ten: "2026", v: 45 }] }],
  ["so sánh việc học trực tiếp ở lớp với học trực tuyến", docVenn, { tenTrai: "Học trực tiếp", tenPhai: "Học trực tuyến", trai: ["Gặp bạn bè", "Dùng bảng lớp"], giua: ["Có thầy cô", "Có bài tập"], phai: ["Cần mạng", "Học ở nhà"] }],
  ["Đội văn nghệ lớp 11A3 lập bảng lịch tập", docBang, [["Ngày", "Giờ tập", "Tiết mục"], ["Thứ Hai", "16–17 giờ", "Hát tốp ca"], ["Thứ Tư", "16–17 giờ", "Múa quạt"], ["Thứ Sáu", "17–18 giờ", "Kịch ngắn"]]],
  ["số tiền tiết kiệm trong tháng của mình", docTron, [{ ten: "Mua sách", v: 40 }, { ten: "Ăn sáng", v: 25 }, { ten: "Để dành", v: 20 }, { ten: "Quà tặng", v: 15 }]],
  ["các bước làm giấy dó thủ công", docO, { o: ["Ngâm vỏ dó", "Nấu vỏ dó", "Giã thành bột", "Seo giấy", "Ép và phơi giấy"],
    noi: [["Ngâm vỏ dó", "Nấu vỏ dó"], ["Nấu vỏ dó", "Giã thành bột"], ["Giã thành bột", "Seo giấy"], ["Seo giấy", "Ép và phơi giấy"]] }],
  ["dự án lắp đèn đường dùng năng lượng mặt trời", docThoiGian, [[2019, "Khảo sát, lập kế hoạch"], [2021, "Lắp 50 cột đèn đầu tiên"], [2024, "Đèn sáng khắp đường làng"], [2026, "Thay bóng tiết kiệm hơn"]]],
  ["chọn từng câu lạc bộ ngoại khoá", docTron, [{ ten: "Bóng rổ", v: 35 }, { ten: "Nhiếp ảnh", v: 25 }, { ten: "Tiếng Anh", v: 22 }, { ten: "Cờ vua", v: 18 }]],
  ["nhiệt độ trung bình của một thành phố trong sáu tháng đầu năm", docBang, [["Tháng", "1", "2", "3", "4", "5", "6"], ["Nhiệt độ (°C)", "17", "18", "21", "25", "28", "30"]]],
  ["trình bày các trò chơi bằng sơ đồ cây", docCay, { "Trò chơi vận động": "Trò chơi dân gian", "Kéo co": "Trò chơi vận động", "Nhảy bao bố": "Trò chơi vận động",
    "Trò chơi trí tuệ": "Trò chơi dân gian", "Ô ăn quan": "Trò chơi trí tuệ", "Cờ gánh": "Trò chơi trí tuệ" }],
  ["số hộ gia đình mang túi vải khi đi chợ", docCot, { donVi: "hộ", cot: [{ ten: "2023", v: 15 }, { ten: "2024", v: 30 }, { ten: "2025", v: 45 }, { ten: "2026", v: 60 }] }],
  ["đoạn ngu-du-giac", docCot, { donVi: "học sinh", cot: [{ ten: "Dưới 6", v: 30 }, { ten: "6 – 7", v: 70 }, { ten: "7 – 8", v: 50 }, { ten: "Từ 8", v: 50 }] }],
];
const HINH_DOC = new Map();
HINH.forEach(([has, doc2, mong]) => {
  const svg = /^đoạn /.test(has) ? (PSG[has.slice(5)] || {}).svg : motCau(has).svg;
  assert.ok(svg, has + ": có hình");
  assert.deepEqual(doc2(svg), mong, has + ": hình khớp bảng số liệu");
  HINH_DOC.set(has, mong);
});
const so = (has) => HINH_DOC.get(has);
// mọi hình của kho đã đọc lại; câu chủ đề phương tiện phi ngôn ngữ nào cũng có hình
const coHinh = kho.filter((q) => q.svg).map((q) => q.q), hinhDoan = Object.keys(PSG).filter((id) => PSG[id].svg);
assert.equal(coHinh.length + hinhDoan.length, HINH.length, "mỗi hình của kho có một dòng trong HINH");
// lời của văn bản về giấc ngủ khớp biểu đồ: tổng số bạn, nhóm từ 8 giờ, nhóm đông nhất, tỉ lệ ngủ ít hơn mức khuyên
{
  const c = so("đoạn ngu-du-giac").cot, tong = sum(c.map((x) => x.v)), du = c.find((x) => x.ten === "Từ 8").v, m = c.reduce((a, b) => (b.v > a.v ? b : a));
  assert.equal(tong, 200); coTrong("ngu-du-giac", "hỏi 200 học sinh lớp 11", "chỉ " + du + " bạn ngủ từ 8 giờ trở lên", "Nhóm đông nhất, " + m.v + " bạn, ngủ từ 6 đến dưới 7 giờ");
  assert.equal(m.ten, "6 – 7"); assert.equal((tong - du) / tong, 3 / 4); coTrong("ngu-du-giac", "cứ bốn bạn thì có ba bạn ngủ ít hơn mức các chuyên gia khuyên");
  assert.ok(/số liệu khảo sát tự đặt/.test(PSG["ngu-du-giac"].title), "ngu-du-giac: tên trường, số liệu tự đặt ghi ở tên đoạn");
}

/* ---------- tiếng Việt: đối, lặp cấu trúc, phá vỡ quy tắc ---------- */
// DOI: câu có hai vế đối (cùng số tiếng, các cặp sóng đôi theo vị trí); THUONG: câu kể thông thường, không có hai vế đối
const DOI = [{ has: "Đường xa chân không mỏi", ve: ["Đường xa chân không mỏi", "việc khó dạ chẳng sờn"], cap: [["Đường xa", "việc khó"], ["chân", "dạ"], ["không mỏi", "chẳng sờn"]] }];
const THUONG = ["Con đường dẫn ra bến sông vừa được rải đá cho xe đi lại.", "Hôm qua, cả lớp em đi thăm một ngôi chùa cổ.", "Bạn Hùng chạy rất nhanh và về đích đầu tiên."];
const cauDoi = (s) => {
  const b = DOI.find((x) => s.includes(x.has)); if (!b) return null;
  assert.equal(tieng(b.ve[0]).length, tieng(b.ve[1]).length, "hai vế đối cùng số tiếng");
  b.cap.forEach(([a, c]) => { assert.ok(b.ve[0].startsWith(a) || b.ve[0].includes(" " + a), "vế 1 có " + a); assert.ok(b.ve[1].startsWith(c) || b.ve[1].includes(" " + c), "vế 2 có " + c);
    assert.equal(tieng(b.ve[0]).indexOf(tieng(a)[0]), tieng(b.ve[1]).indexOf(tieng(c)[0]), `«${a}» – «${c}» ở cùng vị trí`); });
  assert.equal(s, b.ve[0] + ", " + b.ve[1] + ".", "câu gồm đúng hai vế");
  return b;
};
const loaiCau = (s) => (cauDoi(s) ? "đối" : THUONG.includes(s) ? "thường" : assert.fail("câu chưa có trong bảng: " + s));
// khuôn lặp lại ở đầu các vế (vế ngăn bằng dấu phẩy): phần chung dài nhất ở đầu mọi vế
const khuonDau = (s) => { const ve = s.replace(/[.!?]$/, "").split(", ").map((v) => tieng(v.toLowerCase())); assert.ok(ve.length >= 3, "câu lặp cấu trúc có từ ba vế"); let k = 0; while (ve.every((v) => v[k] && v[k] === ve[0][k])) k++; assert.ok(k >= 2, "các vế lặp chung một khuôn"); return ve[0].slice(0, k).join(" "); };
// KET_HOP: cụm kết hợp bất thường trong câu (từ vốn nói về chất lỏng, chất bột dùng cho âm thanh)
const KET_HOP = { "Tiếng ve đặc quánh cả buổi trưa hè.": { chu: "Tiếng ve", la: "đặc quánh" } };
// «hong» (hơ cho khô bằng hơi nóng) đi với vật bị ướt là cách nói thường (HONG_VAT); đi với điều không cầm nắm được là kết hợp khác lẽ thường
const HONG_VAT = ["đôi dép ướt"];
const hongLa = (s) => { const m = /hong (?:lại|khô) (.+)\.$/.exec(s); return !!m && !HONG_VAT.includes(m[1]); };

/* ---------- tiếng Việt: cách giải thích nghĩa của từ (Tri thức ngữ văn Bài 9) ---------- */
// nghĩa các yếu tố Hán Việt (chỉ nghĩa có thật); nghĩa đúng của yếu tố trong từ đang xét
const YEU_TO = { thiên: ["trời"], tai: ["tai hoạ"], thuỷ: ["nước"], sản: ["sản vật"], hải: ["biển"], cảng: ["bến lớn cho tàu thuyền"], sơn: ["núi"], hà: ["sông"],
  hậu: ["sau", "dày", "vợ vua"], duệ: ["dòng dõi", "sáng suốt"], bất: ["không"], tử: ["chết", "con", "màu tím"] };
const DUNG_YT = { "hậu duệ": { hậu: "sau", duệ: "dòng dõi", nghia: "con cháu nối dõi về sau" }, "bất tử": { bất: "không", tử: "chết", nghia: "không bao giờ chết, sống mãi" } };
const DONG = { "Nhanh nhẹn": ["nhanh", "hoạt bát"], "Ân cần": ["chu đáo", "tận tình"], "Lãnh đạm": ["thờ ơ", "lạnh nhạt"], "Kiên trì": ["bền bỉ", "nhẫn nại"] };
const TRAI = { "Ồn ào": "yên tĩnh", "Hèn nhát": "dũng cảm", "Thành thật": "giả dối", "Lạc quan": "bi quan" };
const LOAI = { "Đèn lồng": "đồ thắp sáng", "Áo dài": "trang phục", "Cối xay": "dụng cụ", "Ống nhòm": "dụng cụ quang học", "Đàn bầu": "một loại nhạc cụ" };
const DE_HIEU = { "thính giả": "người nghe" };
const VAN_CANH = { "mạch lạc": /^Có trình tự rõ ràng, các ý nối tiếp nhau hợp lí$/ };
// cách giải thích của một lời «Từ: …»: tách từng yếu tố («“x” là …; X là …»), từ trái nghĩa («trái với …»), từ đồng nghĩa (chỉ gồm các từ cùng
// nghĩa), khái niệm (loại chung rồi nét riêng), hay chỉ nêu loại chung
const cachGT = (o) => {
  const m = /^«([^:]+): (.+)»$/.exec(o); assert.ok(m, "lời giải thích viết «Từ: …»: " + o);
  const [, tu, g] = m, yt = [...g.matchAll(/“(\S+)” là ([^,;]+)/g)];
  if (yt.length) {
    yt.forEach(([, x, ng]) => assert.ok((YEU_TO[x] || []).includes(ng.trim()), `nghĩa của yếu tố «${x}»: ${ng}`));
    assert.equal(yt.map((x) => x[1]).join(" "), tu.toLowerCase(), "tách đủ các yếu tố của từ «" + tu + "»");
    assert.ok(new RegExp("; " + tu.toLowerCase() + " là ").test(g), "nêu nghĩa chung sau khi tách: " + tu); return "yếu tố";
  }
  const tr = /^trái với (.+)\.$/.exec(g); if (tr) { assert.equal(TRAI[tu], tr[1], "từ trái nghĩa của «" + tu + "»"); return "trái nghĩa"; }
  if (DONG[tu]) { assert.deepEqual(g.replace(/\.$/, "").split(", "), DONG[tu], "từ đồng nghĩa của «" + tu + "»"); return "đồng nghĩa"; }
  assert.ok(LOAI[tu] && g.startsWith(LOAI[tu]), "loại chung của «" + tu + "»");
  return g.replace(/\.$/, "") === LOAI[tu] ? "chỉ loại chung" : "khái niệm";
};
// cách hiểu một từ theo nghĩa từng yếu tố: «x»: nghĩa (hay «x» là nghĩa), rồi nghĩa chung («… <từ> là …» hay sau dấu hai chấm cuối); lựa chọn sai cũng
// chỉ dùng nghĩa có thật của yếu tố (YEU_TO); đúng khi nghĩa từng yếu tố và nghĩa chung đều đúng
const dungYeuTo = (tu, o) => {
  const yt = [...o.matchAll(/«(\S+)»(?::| là) ([^;,:]+)/g)].map((x) => [x[1], x[2].trim()]);
  assert.equal(yt.length, 2, "hai yếu tố: " + o);
  yt.forEach(([x, ng]) => assert.ok((YEU_TO[x] || []).includes(ng), `nghĩa của yếu tố «${x}» không có thật: ${ng}`));
  const chung = o.includes(tu + " là ") ? o.split(tu + " là ").pop() : o.split(": ").pop();
  return yt.every(([x, ng]) => DUNG_YT[tu][x] === ng) && chung === DUNG_YT[tu].nghia;
};

/* ---------- đáp án tính lại bằng code ---------- */
const CHECKS = [
  // Bài 6: đoạn «Truyện Kiều», thơ chữ Hán «Dạ hành»
  { has: "Thuý Kiều hẹn được gặp lại Thúc Sinh vào lúc nào", right: (q) => coTrong("tien-thuc-sinh", "Chén mừng xin đợi ngày này năm sau!") && motLuaChon(q, /^Ngày này năm sau$/) },
  { has: "Câu «Trông người đã khuất mấy ngàn dâu xanh»", right: (q) => coTrong("tien-thuc-sinh", "Trông người đã khuất mấy ngàn dâu xanh.") && /ngàn dâu: những rặng dâu/.test(chuThich("tien-thuc-sinh")) && motLuaChon(q, /trông theo mãi .*lưu luyến/) },
  { has: "Đánh giá nghệ thuật của đoạn thơ tiễn biệt", right: (q) => tf(q, [[/nhuốm màu quan san/, () => coTrong("tien-thuc-sinh", "Rừng phong thu đã nhuốm màu quan san") && /quan san: .*xa cách/.test(chuThich("tien-thuc-sinh"))],
    [/tả con đường lầy lội sau cơn mưa/, () => !(coTrong("tien-thuc-sinh", "Dặm hồng bụi cuốn chinh an") && /dặm hồng: con đường bụi đỏ/.test(chuThich("tien-thuc-sinh")))],
    [/không theo thể thơ nào/, () => theThoNom("tien-thuc-sinh") === null], [/từ láy tượng thanh để tả tiếng vó ngựa/, () => /(^|[^\p{L}])vó([^\p{L}]|$)/u.test(dongTho("tien-thuc-sinh").join(" "))]]) },
  { has: "trong đêm ấy những ai đang yên giấc", right: (q) => { const dn = dichNghia("da-hanh")[0]; assert.ok(/Nhà sư già ngủ yên/.test(dn) && /chim âu cũng lặng lẽ ngủ/.test(dn)); return motLuaChon(q, /^Nhà sư già và đàn chim âu$/); } },
  { has: "Câu «Cổ mạch hàn phong cộng nhất nhân»", right: (q) => { assert.equal(phan("da-hanh", "Phiên âm")[3], "Cổ mạch hàn phong cộng nhất nhân."); assert.ok(/chỉ có một người cùng gió lạnh/.test(dichNghia("da-hanh")[1])); return motLuaChon(q, /^Nỗi cô đơn, giá lạnh/); } },
  { has: "Xét tâm sự Nguyễn Du gửi trong bài «Dạ hành»", right: (q) => { const pa = phan("da-hanh", "Phiên âm"), dn = dichNghia("da-hanh");
    return tf(q, [[/Sự yên bình của nhà sư, của chim âu/, () => /ngủ yên/.test(dn[0]) && /chỉ có một người/.test(dn[1])], [/«Hắc dạ hà kì mê thất hiểu» có thể gợi/, () => pa[4] === "Hắc dạ hà kì mê thất hiểu," && /mãi chưa thấy sáng/.test(dn[2])],
      [/buồn rầu vì quần áo bị sương làm ướt/, () => !/Chẳng lo sương/.test(dn[3])], [/thất ngôn tứ tuyệt/, () => theTho(pa) === "Thất ngôn tứ tuyệt Đường luật"]]); } },
  // Bài 7: kí
  { has: "buổi chiều con mèo thường ở đâu", right: (q) => coTrong("meo-tam-the", "Sáng, nó nằm trên bậu cửa sổ", "Trưa, nó chui xuống gầm bàn", "Chiều, nó ngồi trên nóc tủ, nhìn xuống cả nhà",
    "Nó chẳng bao giờ chạy ra cổng mừng người") && motLuaChon(q, /^Ngồi trên nóc tủ, nhìn xuống cả nhà$/) },
  { has: "Ý nghĩ «Tôi đoán trong mắt nó, tôi chỉ là một con mèo to xác", right: (q) => coTrong("meo-tam-the", "Tôi đoán trong mắt nó, tôi chỉ là một con mèo to xác, vụng về", "mang về cho người nó quý")
    && motLuaChon(q, /^Người viết hóm hỉnh đặt mình vào chỗ con mèo/) },
  { has: "Xét những nét riêng của tản văn trong «Con mèo tam thể»", right: (q) => tf(q, [[/^Chuyện con thạch sùng/, () => coTrong("meo-tam-the", "thấy ngay đầu giường một con thạch sùng nằm im")],
    [/con số như cân nặng/, () => /\d/.test(doan("meo-tam-the"))], [/Câu kết «Sống với một con vật/, () => cauCuoi("meo-tam-the") === "Sống với một con vật, hoá ra, cũng là học cách đứng ở chỗ của kẻ khác mà nhìn." && KI["meo-tam-the"] === "tản văn"],
    [/truyện hư cấu/, () => !KI["meo-tam-the"]]]) },
  { has: "khoảng bao nhiêu đứa trẻ biết bơi qua tay ông", right: (q) => coTrong("day-boi", "hơn tám trăm đứa trẻ đã biết bơi qua tay ông") && motLuaChon(q, /^Hơn tám trăm đứa trẻ$/) },
  { has: "Câu nói bỏ lửng «Hồi đó, giá có ai dạy nó bơi…»", right: (q) => coTrong("day-boi", "«Hồi đó, giá có ai dạy nó bơi…»", "đuối nước ngay ở khúc sông này") && motLuaChon(q, /^Nỗi đau mất em là lí do/) },
  { has: "Về cách viết đoạn truyện kí «Người dạy bơi ở bến sông»", right: (q) => { const dv = doanVan("day-boi");
    return tf(q, [[/chủ yếu là lời đối thoại/, () => (doan("day-boi").match(/«/g) || []).length > 1], [/bắt trẻ sợ nước ra ngay chỗ sâu/, () => !coTrong("day-boi", "Đứa nào sợ nước, ông cho ngồi trên bậc đá, khoả chân cho quen")],
      [/dửng dưng/, () => !coTrong("day-boi", "ông vỗ tay to nhất bờ sông")], [/kể việc hiện tại, lần về chuyện năm xưa/, () => /năm nay/.test(dv[0]) && /năm 1979/.test(dv[2]) && /^Tôi không biết/.test(dv[3])]]); } },
  // Bài 8: văn bản thông tin
  { has: "cực quang thường thấy ở đâu", right: (q) => coTrong("cuc-quang", "Ở những vùng gần hai cực của Trái Đất", "dẫn một phần về phía hai cực") && motLuaChon(q, /^Ở những vùng gần hai cực của Trái Đất$/) },
  { has: "Ba đề mục của văn bản đều được viết dưới dạng câu hỏi", right: (q) => { assert.ok(deMuc("cuc-quang").every((l) => /\?$/.test(l))); assert.ok(q.q.includes("«" + deMuc("cuc-quang")[0].replace(/^\d\. /, "") + "»")); return motLuaChon(q, /^Báo trước nội dung từng phần/); } },
  { has: "Nhận xét về văn bản giới thiệu cực quang", right: (q) => tf(q, [[/kể một chuyến đi ngắm cực quang/, () => /(^|[^\p{L}])tôi([^\p{L}]|$)/iu.test(doan("cuc-quang"))], [/«Vì thế», «Do đó»/, () => coTrong("cuc-quang", "Vì thế,", "Do đó,")],
    [/số lần cực quang xuất hiện trong từng năm/, () => /\d{4}/.test(doan("cuc-quang"))], [/Câu cuối bài cho thấy hiểu nguồn gốc cực quang/, () => /^Hiểu nguồn gốc của cực quang, con người vừa biết thưởng thức .*vừa biết đề phòng/.test(cauCuoi("cuc-quang"))]]) },
  { has: "chiếc xe được gọi là «xe đạp an toàn» ra đời năm nào", right: (q) => { const l = doanVan("xe-dap").find((x) => x.includes("xe đạp an toàn")), y = /^Năm (\d{4})/.exec(l)[1]; return motLuaChonF(q, (o) => o === "Năm " + y); } },
  { has: "Các mốc «Năm 1817», «những năm 1860», «Những năm 1870»", right: (q) => { const y = namDauDoan("xe-dap"); assert.ok(y.every((x, i) => !i || x > y[i - 1])); return motLuaChon(q, /đúng trình tự trước sau/); } },
  { has: "Nhận xét về cách triển khai thông tin của văn bản", right: (q) => tf(q, [[/Mỗi đoạn ở thân bài nói về một bước cải tiến/, () => namDauDoan("xe-dap").length === doanVan("xe-dap").length - 2],
    [/Hạn chế của loại xe trước thường được lần cải tiến sau khắc phục/, () => coTrong("xe-dap", "không còn phải chạm chân xuống đất", "rung lắc dữ dội", "Xe vững hơn, ít gây ngã hơn", "chạy êm trên đường gồ ghề")],
    [/kèm hình vẽ từng loại xe/, () => !!PSG["xe-dap"].svg], [/Câu cuối bài rút ra một nhận xét chung/, () => /^Lịch sử chiếc xe đạp cho thấy/.test(cauCuoi("xe-dap"))]]) },
  { has: "mưa phùn thường có ở miền Bắc nước ta vào thời gian nào", right: (q) => coTrong("mua-phun-mua-rao", "mưa phùn thường có vào cuối đông, đầu xuân") && motLuaChon(q, /^Cuối đông, đầu xuân$/) },
  { has: "Những từ ngữ «Ngược lại», «cũng khác», «song»", right: (q) => coTrong("mua-phun-mua-rao", "Ngược lại,", "cũng khác", "song nếu") && VBTT["mua-phun-mua-rao"] === "so sánh" && motLuaChon(q, /chỉ ra chỗ giống, chỗ khác/) },
  { has: "Nhận xét về văn bản so sánh hai loại mưa", right: (q) => { const dv = doanVan("mua-phun-mua-rao");
    return tf(q, [[/Nhan đề dùng cụm từ «hai tính nết»/, () => /hai tính nết của cơn mưa/.test(PSG["mua-phun-mua-rao"].title)], [/Câu cuối nói về lợi ích/, () => /^Hiểu tính nết của từng loại mưa/.test(cauCuoi("mua-phun-mua-rao"))],
      [/Mỗi đoạn ở thân bài đối chiếu hai loại mưa trên một phương diện riêng/, () => dv.slice(1, -1).every((l) => /mưa phùn/i.test(l) && /mưa rào/i.test(l)) && dv.length === 6],
      [/mưa rào chỉ có hại/, () => !coTrong("mua-phun-mua-rao", "Mưa rào làm dịu cái nóng ngày hè")]]); } },
  { has: "đồ dùng thiết yếu cần chuẩn bị sẵn cho vài ngày", right: (q) => { const l = doanVan("mua-bao").find((x) => x.startsWith("Thứ ba")), ds = /gồm (.+)\./.exec(l)[1].split(/, | và /);
    return motLuaChonF(q, (o) => { const a = o.split(", "); return a.length === ds.length && a.every((x, i) => ds[i].toLowerCase().startsWith(x.toLowerCase())); }); } },
  { has: "Vì sao người viết xếp việc bảo đảm an toàn cho người lên đầu tiên", right: (q) => coTrong("mua-bao", "Thứ nhất, cũng là quan trọng nhất: bảo đảm an toàn cho người", "Của cải mất đi còn có thể làm lại; tính mạng con người thì không.") && motLuaChon(q, /^Vì của cải mất còn làm lại được, tính mạng thì không$/) },
  { has: "Đánh giá cách trình bày của văn bản về việc chuẩn bị trước mùa mưa bão", right: (q) => tf(q, [[/số liệu thiệt hại của từng cơn bão/, () => /\d/.test(doanVan("mua-bao")[0])],
    [/«Thứ nhất», «Thứ hai», «Thứ ba», «Cuối cùng» giúp/, () => viTri("mua-bao", THU_TU).every((x, i, a) => x >= 0 && (!i || x > a[i - 1]))], [/kể lại diễn biến của một cơn bão cụ thể/, () => /\d+ giờ/.test(doan("mua-bao"))],
    [/hình ảnh so sánh, nhân hoá/, () => /(^|[^\p{L}])như([^\p{L}]|$)/u.test(doan("mua-bao"))]]) },
  { has: "vì sao cá heo không thể ngủ say như con người", right: (q) => coTrong("ca-heo", "mỗi lần hít vào, thở ra đều do chúng chủ động điều khiển") && motLuaChon(q, /^Vì chúng phải chủ động điều khiển/) },
  { has: "Ý chính của đoạn bắt đầu bằng «Vì thế, cá heo có một cách ngủ đặc biệt»", right: (q) => { const l = doanVan("ca-heo").find((x) => x.startsWith("Vì thế, cá heo có một cách ngủ đặc biệt")); assert.ok(/chỉ một nửa bộ não được nghỉ, nửa kia vẫn thức/.test(l) && /đổi phiên/.test(l)); return motLuaChon(q, /^Cá heo ngủ bằng cách cho từng nửa bộ não nghỉ luân phiên$/); } },
  { has: "Nhận xét nào đúng về cách tổ chức thông tin của văn bản viết về giấc ngủ", right: (q) => coTrong("ca-heo", "Vì sao?", "Vì thế,") && VBTT["ca-heo"] === "nhân quả" && motLuaChon(q, /^Nêu lí do trước/) },
  { has: "ai đã thực hiện cuộc khảo sát về giờ ngủ", right: (q) => coTrong("ngu-du-giac", "câu lạc bộ Sức khoẻ học đường của Trường THPT Sông Mây hỏi 200 học sinh lớp 11") && motLuaChon(q, /^Câu lạc bộ Sức khoẻ học đường của trường$/) },
  { has: "Biểu đồ cột kèm theo văn bản có tác dụng gì", right: (q) => { assert.ok(PSG["ngu-du-giac"].svg && so("đoạn ngu-du-giac")); return motLuaChon(q, /^Giúp thấy ngay có bao nhiêu bạn ngủ chưa đủ giấc$/); } },
  { has: "Xét mục đích và quan điểm của người viết văn bản về giấc ngủ", right: (q) => tf(q, [[/nhằm thuyết phục học sinh ngủ đủ giấc/, () => coTrong("ngu-du-giac", "Câu lạc bộ đề nghị")], [/không hề bày tỏ quan điểm/, () => !coTrong("ngu-du-giac", "Ngủ đủ chẳng phải là lười")],
    [/Câu «Ngủ đủ chẳng phải là lười/, () => cauCuoi("ngu-du-giac") === "Ngủ đủ chẳng phải là lười; ngủ đủ là để học tốt hơn."], [/nêu cả nguyên nhân thiếu ngủ và cách khắc phục/, () => coTrong("ngu-du-giac", "Nguyên nhân thường gặp", "lập thời gian biểu")]]) },
  // Bài 9: hát nói, văn tế, nghị luận
  { has: "khi gặp lúc «mưa dồn sóng vỗ»", right: (q) => coTrong("chi-lam-trai", "Cũng có lúc mưa dồn sóng vỗ,\nQuyết ra tay buồm lái với cuồng phong.") && motLuaChon(q, /^Ra tay cầm buồm lái giữa cuồng phong$/) },
  { has: "Câu kết «Thảnh thơi thơ túi, rượu bầu.»", right: (q) => { const dt = dongTho("chi-lam-trai"); assert.equal(dt[dt.length - 1], "Thảnh thơi thơ túi, rượu bầu."); coTrong("chi-lam-trai", "Nợ tang bồng trang trắng vỗ tay reo."); return motLuaChon(q, /^Trả xong nợ với đời thì mới thảnh thơi/); } },
  { has: "Nhận xét về thể hát nói và chủ đề của bài «Chí làm trai»", right: (q) => { const n = soChu("chi-lam-trai");
    return tf(q, [[/Mọi câu trong bài đều có bảy chữ/, () => n.every((x) => x === 7)], [/xen hai câu thơ chữ Hán/, () => cauHan("chi-lam-trai").length === 2], [/kết thúc bằng một câu sáu chữ/, () => n[n.length - 1] === 6],
      [/ai cũng nhận ra ngay cả lúc chưa gặp thời/, () => !(coTrong("chi-lam-trai", "Mấy kẻ biết anh hùng khi vị ngộ.") && /vị ngộ: chưa gặp thời/.test(chuThich("chi-lam-trai")))]]); } },
  { has: "nêu luận đề (vấn đề chính) của văn bản", right: (q) => motLuaChonF(q, (o) => o === luanDe("de-mai-tinh")) },
  { has: "Chi tiết thầy giáo «tiếc vì đề tài vốn rất hay»", right: (q) => { const l = doanVan("de-mai-tinh").find((x) => x.includes("tiếc vì đề tài vốn rất hay")); assert.ok(l.startsWith("Trước hết, trì hoãn không làm việc biến mất mà chỉ dồn nó lại.") && /trong hai tuần/.test(l) && /đêm trước buổi học/.test(l) && /sơ sài/.test(l)); return motLuaChon(q, /^Cái giá của trì hoãn: một việc đáng làm tốt lại thành sơ sài$/); } },
  { has: "Đánh giá cách lập luận của văn bản, các ý sau", right: (q) => tf(q, [[/chỉ đưa ra bằng chứng mà không nêu một lí lẽ nào/, () => !coTrong("de-mai-tinh", "Việc chưa làm cứ lởn vởn trong đầu, nên ta chơi mà không thật sự vui")],
    [/đánh dấu những sự việc của một câu chuyện theo thứ tự thời gian/, () => !NL["de-mai-tinh"].includes("Trước hết")], [/«Tuy vậy» phân biệt trì hoãn với sự cân nhắc cần thiết/, () => coTrong("de-mai-tinh", "Tuy vậy, không làm ngay không phải lúc nào cũng là trì hoãn.", "Chỗ khác nhau là người cân nhắc")],
    [/tảng đá ở cuối bài khuyên ta nên đứng chờ cho việc khó tự nhỏ đi/, () => !coTrong("de-mai-tinh", "đứng nhìn mãi, nó chẳng nhỏ đi")]]) },
  { has: "vì sao Trương Định không theo giấy phong chức", right: (q) => coTrong("te-truong-dinh", "Bởi lòng chúng chẳng nghe thiên tử chiếu, đón ngăn mấy dặm mã tiền;", "Theo bụng dân phải chịu tướng quân phù") && /tựu phong: nhận chức/.test(chuThich("te-truong-dinh")) && motLuaChon(q, /^Vì dân chúng đón ngăn/) },
  { has: "Hai câu cuối đoạn trích («Vì nước tấm thân đã nấy…»", right: (q) => { const dt = dongTho("te-truong-dinh"); assert.deepEqual(dt.slice(-2), ["Vì nước tấm thân đã nấy, còn mất cũng cam;", "Giúp đời cái nghĩa đáng làm, nên hư nào nại."]); assert.ok(/nên hư nào nại: thành hay bại cũng chẳng ngại/.test(chuThich("te-truong-dinh"))); return motLuaChon(q, /^Sẵn sàng hi sinh vì nước/); } },
  { has: "Xét những nét của thể văn tế trong đoạn trích", right: (q) => tf(q, [[/Tiếng than «Hỡi ơi!» mở đầu/, () => dongTho("te-truong-dinh")[0] === "Hỡi ơi!"], [/giọng điệu hài hước, giễu cợt/, () => !coTrong("te-truong-dinh", "Hỡi ơi!", "Tướng quân mắc hại.", "còn mất cũng cam")],
    [/chỉ dùng để chúc mừng người còn sống/, () => !coTrong("te-truong-dinh", "Tướng quân mắc hại.")], [/hai vế đối nhau, ngăn bằng dấu chấm phẩy/, () => capDoi("te-truong-dinh").length >= 4]]) },
  { has: "Người viết nêu những việc nào làm ví dụ cho ý «việc nhỏ là điều ai cũng làm được»", right: (q) => { const l = doanVan("hanh-dong-nho").find((x) => x.startsWith("Trước hết")); assert.ok(/Mang theo bình nước riêng/.test(l) && /tắt đèn khi ra khỏi phòng/.test(l) && /nhặt một vỏ hộp sữa/.test(l)); return motLuaChon(q, /^Mang bình nước riêng, tắt đèn khi ra khỏi phòng, nhặt vỏ hộp sữa$/); } },
  { has: "Phép tính về số chai nhựa trong đoạn «Thứ hai»", right: (q) => coTrong("hanh-dong-nho", "Thứ hai, việc nhỏ của nhiều người cộng lại thành sức mạnh lớn.") && motLuaChon(q, /thành con số cụ thể/) },
  { has: "Nhận xét về luận điểm, lí lẽ của bài «Việc nhỏ hôm nay»", right: (q) => tf(q, [[/«Dĩ nhiên» cho thấy người viết phủ nhận hoàn toàn/, () => !coTrong("hanh-dong-nho", "Nhưng chính những người làm việc nhỏ hằng ngày")],
    [/xuất hiện từ đoạn đầu, sau chữ «Theo tôi»/, () => !!luanDe("hanh-dong-nho")], [/ba luận điểm, được đánh dấu/, () => ["Trước hết", "Thứ hai", "Thứ ba"].every((x) => NL["hanh-dong-nho"].includes(x))],
    [/Câu kết là lời kêu gọi/, () => /^Hãy /.test(cauCuoi("hanh-dong-nho"))]]) },
  { has: "âm thanh nào khiến «khách tang hải giật mình trong giấc mộng»", right: (q) => coTrong("huong-son", "Thoảng bên tai một tiếng chày kình,\nKhách tang hải giật mình trong giấc mộng!") && /chày kình: chày đánh chuông chùa/.test(chuThich("huong-son")) && motLuaChon(q, /^Một tiếng chày kình$/) },
  { has: "Cách liệt kê «Này suối Giải Oan, này chùa Cửa Võng", right: (q) => coTrong("huong-son", "Này suối Giải Oan, này chùa Cửa Võng,\nNày am Phật Tích, này động Tuyết Quynh.") && motLuaChon(q, /^Cảnh đẹp hiện ra dồn dập/) },
  { has: "Về chủ đề và hình thức của bài «Phong cảnh Hương Sơn»", right: (q) => { const n = soChu("huong-son");
    return tf(q, [[/Mọi câu trong bài đều dài bằng nhau, mỗi câu tám chữ/, () => n.every((x) => x === 8)], [/kể lại một trận chiến đấu/, () => /giặc|trận/.test(doan("huong-son"))],
      [/Chủ đề chính của bài là ca ngợi vẻ đẹp kì thú/, () => coTrong("huong-son", "Càng trông, phong cảnh càng yêu.")], [/Bên cạnh chủ đề chính, bài thơ còn gợi/, () => coTrong("huong-son", "Chừng giang sơn còn đợi ai đây?", "Nam vô Phật")]]); } },
  { has: "Bằng chứng nào được dùng cho ý «đứng xem còn khiến người gặp nạn thêm tủi hổ»", right: (q) => coTrong("dung-xem", "Bên cạnh đó, đứng xem còn khiến người gặp nạn thêm tủi hổ.",
    "Bạn nhỏ hôm ấy về sau kể lại", "những ánh mắt nhìn mình như nhìn một trò lạ") && motLuaChon(q, /^Bạn nhỏ kể điều làm mình muốn khóc là bị nhìn như nhìn một trò lạ$/) },
  { has: "nó nói rằng chuyện của người khác chẳng liên quan đến mình.» có vai trò gì", right: (q) => cauCuoi("dung-xem") === "Im lặng đứng xem cũng là một cách lên tiếng: nó nói rằng chuyện của người khác chẳng liên quan đến mình."
    && /chỉ đứng xem/.test(luanDe("dung-xem")) && motLuaChon(q, /^Khép lại bài bằng một nghịch lí sắc gọn, khắc sâu luận đề$/) },
  { has: "Đánh giá nào phù hợp nhất với cách lập luận của bài «Đừng chỉ đứng xem»", right: (q) => coTrong("dung-xem", "Giờ tan học, một bạn nhỏ ngã xe", "«hiệu ứng người ngoài cuộc»", "Cũng có người ngại: mình còn nhỏ, lỡ giúp sai thì sao?",
    "giúp không nhất thiết là lao vào") && !/\d/.test(doan("dung-xem")) && motLuaChon(q, /^Mở bằng cảnh quen thuộc, có lí lẽ, bằng chứng/) },
  // tiếng Việt ôn: đối, lặp cấu trúc, phá vỡ quy tắc ngôn ngữ thông thường
  { has: "câu nào có hai vế đặt cân xứng, đối nhau từng cặp từ ngữ", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "đối") },
  { has: "bộ phận nào được nhắc lại ở đầu mỗi vế", right: (q) => { const k = khuonDau(trongNgoac(q)); return motLuaChonF(q, (o) => boNgoac(o) === k); } },
  { has: "Trong câu «Tiếng ve đặc quánh cả buổi trưa hè.»", right: (q) => { const kh = KET_HOP[trongNgoac(q)]; assert.ok(trongNgoac(q).startsWith(kh.chu + " " + kh.la)); return motLuaChonF(q, (o) => boNgoac(o) === kh.la); } },
  { has: "cố ý ghép những từ ngữ vốn không đi với nhau", right: (q) => motLuaChonF(q, hongLa) },
  // phương tiện phi ngôn ngữ
  { has: "Một làng nghề làm gốm ghi lại số lượt khách", right: (q) => { const c = so("Một làng nghề làm gốm ghi lại số lượt khách").cot, m = c.reduce((a, b) => (b.v > a.v ? b : a)); q.o.forEach((o) => assert.ok(c.some((x) => "Năm " + x.ten === o))); return motLuaChonF(q, (o) => o === "Năm " + m.ten); } },
  { has: "so sánh việc học trực tiếp ở lớp với học trực tuyến", right: (q) => { const h = so("so sánh việc học trực tiếp ở lớp với học trực tuyến");
    assert.ok(h.giua.includes("Có thầy cô") && h.giua.includes("Có bài tập") && h.phai.includes("Cần mạng") && h.trai.includes("Gặp bạn bè"));
    return motLuaChon(q, /^Cả hai cách học đều có thầy cô và có bài tập$/); } },
  { has: "Theo bảng, tiết mục múa quạt được tập vào ngày nào", right: (q) => { const b = so("Đội văn nghệ lớp 11A3 lập bảng lịch tập"), j = b[0].indexOf("Tiết mục"), h = b.slice(1).filter((r) => r[j] === "Múa quạt"); assert.equal(h.length, 1); return motLuaChonF(q, (o) => o === h[0][b[0].indexOf("Ngày")]); } },
  { has: "Lan chọn biểu đồ tròn vì loại biểu đồ này", right: (q) => { const t = so("số tiền tiết kiệm trong tháng của mình"); assert.equal(sum(t.map((x) => x.v)), 100); return motLuaChon(q, /^Mỗi khoản chiếm bao nhiêu phần trong toàn bộ số tiền$/); } },
  { has: "các bước làm giấy dó thủ công", right: (q) => { const d = duongDi(so("các bước làm giấy dó thủ công").noi), i = d.indexOf("Nấu vỏ dó"); assert.ok(i >= 0 && i + 1 < d.length); return motLuaChonF(q, (o) => o === d[i + 1]); } },
  { has: "dự án lắp đèn đường dùng năng lượng mặt trời", right: (q) => { const m = so("dự án lắp đèn đường dùng năng lượng mặt trời").filter((x) => /đầu tiên/.test(x[1])); assert.equal(m.length, 1); return motLuaChonF(q, (o) => o === "Năm " + m[0][0]); } },
  { has: "chọn từng câu lạc bộ ngoại khoá", right: (q) => { const t = so("chọn từng câu lạc bộ ngoại khoá"), m = t.reduce((a, b) => (b.v > a.v ? b : a)); return motLuaChonF(q, (o) => o === "Câu lạc bộ " + m.ten); } },
  { has: "Muốn người xem thấy rõ nhiệt độ tăng dần qua các tháng", right: (q) => { const b = so("nhiệt độ trung bình của một thành phố trong sáu tháng đầu năm"), v = b[1].slice(1).map(Number), th = b[0].slice(1).map(Number);
    assert.ok(th.every((x, i) => x === i + 1) && v.every((x, i) => !i || x > v[i - 1]), "các tháng nối tiếp, nhiệt độ tăng dần"); return motLuaChon(q, /^Biểu đồ đoạn thẳng/); } },
  { has: "Vì sao sơ đồ cây hợp với nội dung này", right: (q) => { const cha = so("trình bày các trò chơi bằng sơ đồ cây"), nhom = [...new Set(Object.values(cha))].filter((x) => cha[x]);
    assert.ok(nhom.length >= 2 && nhom.every((x) => Object.values(cha).filter((y) => y === x).length >= 2), "các nhóm, mỗi nhóm nhiều trò chơi"); return motLuaChon(q, /^Xếp các trò chơi vào từng nhóm lớn, nhóm nhỏ$/); } },
  { has: "số hộ gia đình mang túi vải khi đi chợ", right: (q) => { const c = so("số hộ gia đình mang túi vải khi đi chợ").cot.map((x) => x.v), d = c.slice(1).map((x, i) => x - c[i]);
    assert.ok(d.every((x) => x === d[0] && x > 0), "tăng đều"); return motLuaChon(q, /^Số hộ mang túi vải tăng đều qua các năm$/); } },
  // cách giải thích nghĩa của từ
  { has: "lời nào tách nghĩa từng yếu tố của từ rồi mới nêu nghĩa chung", right: (q) => motLuaChonF(q, (o) => cachGT(o) === "yếu tố") },
  { has: "Từ «hậu duệ» được giải thích theo cách làm rõ nghĩa từng yếu tố", right: (q) => motLuaChonF(q, (o) => dungYeuTo("hậu duệ", o)) },
  { has: "Lời giải thích nào sau đây dùng cách nêu từ trái nghĩa", right: (q) => motLuaChonF(q, (o) => cachGT(o) === "trái nghĩa") },
  { has: "Vì sao lời giải thích «Đàn bầu: một loại nhạc cụ.» chưa đạt yêu cầu", right: (q) => { assert.equal(cachGT("«" + trongNgoac(q) + "»"), "chỉ loại chung"); return motLuaChon(q, /^Mới nêu loại chung, chưa nêu nét riêng/); } },
  { has: "giải thích từ «quả bòng» bằng cách đưa cho các em xem một quả bòng thật", right: (q) => motLuaChon(q, /^Chỉ vào sự vật thật mà từ ấy gọi tên$/) },
  { has: "người viết chỉ đưa ra những từ cùng nghĩa với từ cần giải thích", right: (q) => motLuaChonF(q, (o) => cachGT(o) === "đồng nghĩa") },
  { has: "Lời giải thích nào dưới đây trình bày khái niệm mà từ biểu thị", right: (q) => motLuaChonF(q, (o) => cachGT(o) === "khái niệm") },
  { has: "Muốn giải thích từ «thính giả» cho một em học lớp Bốn", right: (q) => motLuaChonF(q, (o) => o === DE_HIEU["thính giả"]) },
  { has: "từ «mạch lạc» nên được giải thích thế nào", right: (q) => motLuaChon(q, VAN_CANH["mạch lạc"]) },
  { has: "ta hiểu từ «bất tử» thế nào cho đúng", right: (q) => motLuaChonF(q, (o) => dungYeuTo("bất tử", o)) },
];
let n = 0;
kho.filter((q) => q.type !== "essay").forEach((q) => {
  const cs = CHECKS.filter((c) => q.q.includes(c.has));
  assert.equal(cs.length, 1, `${ten.get(q)}: cần khớp đúng một mục kiểm tra, có ${cs.length}`);
  const c = cs[0], at = ten.get(q) + ": " + c.has, want = c.right(q);
  assert.equal(motCau(c.has), q);
  const got = q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) { assert.ok(want.every((w) => typeof w === "boolean"), at + ": chưa tính được ý nào"); assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want)); }
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});
assert.equal(n, CHECKS.length, "mỗi mục kiểm tra khớp một câu");
// lời giải thích trong các lựa chọn: mỗi lời một cách, đúng bảng (cả lựa chọn sai)
{
  const bon = kho.filter((q) => q.topic === "Cách giải thích nghĩa của từ" && q.o.every((o) => /^«[^:]+: .+»$/.test(o)));
  assert.ok(bon.length >= 4, "có các câu chọn giữa bốn lời giải thích");
  bon.forEach((q) => assert.equal(new Set(q.o.map(cachGT)).size, 4, "bốn lời giải thích bốn cách: " + ten.get(q)));
}
// chữ trích trong «» ở đề bài, lựa chọn của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ; chữ đầu dòng thơ trích giữa câu viết thường được);
// câu thơ ngăn bằng « / »
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ");
  [q.q].concat(q.o || []).forEach((s) => (s.match(/«[^«»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1)
    .forEach((x) => x.split(" / ").forEach((y) => { y = y.trim(); assert.ok(t.includes(y) || t.includes(y.charAt(0).toUpperCase() + y.slice(1)), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`); })));
});

/* ---------- ma trận, đoạn đọc, chủ đề, câu Viết, note ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const demLv = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = demLv(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// câu riêng chỉ ở ô có rút (không ô nào chỉ để lấy bù)
rieng.forEach((q) => assert.ok(M[q.topic] && M[q.topic][q.lv - 1] > 0, "câu riêng ở ô không rút: " + ten.get(q)));
// bốn chủ đề đọc hiểu theo tên Bài 6–9 (mục lục của sách in năm 2026); hai bài ôn đúng chữ chủ đề của kho giữa kì II
const gk2 = [bank(GK2.de1), bank(GK2.de2), bank(GK2.pool)], MG = gk2[2].pool.matrix, TG = Object.keys(MG);
const BAI = ["Nguyễn Du – “Những điều trông thấy mà đau đớn lòng”", "Ghi chép và tưởng tượng trong kí", "Cấu trúc của văn bản thông tin", "Lựa chọn và hành động"];
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, BAI, "bốn chủ đề đọc hiểu theo tên Bài 6–9, đứng đầu ma trận");
assert.deepEqual(BAI.slice(0, 2), TG.slice(0, 2), "hai bài ôn đúng chữ chủ đề của kho giữa kì II");
const MUC = { [BAI[0]]: [1, 1, 1], [BAI[1]]: [1, 1, 1], [BAI[2]]: [2, 2, 2], [BAI[3]]: [2, 2, 2] };
const SO_DOAN = { [S.de1]: [1, 1, 2, 2], [S.de2]: [1, 1, 2, 2], [S.pool]: [0, 0, 2, 2] };
docHieu.forEach((t, k) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], MUC[t], t + ": ma trận");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, SO_DOAN[id][k], `${id}, ${t}: ${SO_DOAN[id][k]} đoạn`);
    ps.forEach((pp) => assert.deepEqual(qs.filter((q) => q.p === pp).map((q) => q.lv), [1, 2, 3], `${id}, ${t}, đoạn ${pp}: 3 câu mức 1-2-3`));
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở tiếng Việt, Viết");
// ngữ liệu: Bài 6 một đoạn «Truyện Kiều», một bài thơ chữ Hán; Bài 7 một tản văn, một truyện kí; Bài 8 văn bản thông tin đủ bốn cách tổ chức
// thông tin của Tri thức ngữ văn, có văn bản kèm biểu đồ; Bài 9 có hát nói, văn tế, văn bản nghị luận
const loai = (id) => (HAN[id] ? "thơ chữ Hán" : NGUON[id] ? NGUON[id].the : KI[id] ? KI[id] : VBTT[id] ? "văn bản thông tin" : NL[id] ? "nghị luận" : null);
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiCua = (t) => [...new Set(kho.filter((q) => q.topic === t).map((q) => loai(q.p)))].sort();
assert.deepEqual(loaiCua(BAI[0]), ["lục bát", "thơ chữ Hán"], "Bài 6: đoạn «Truyện Kiều» và thơ chữ Hán");
assert.deepEqual(loaiCua(BAI[1]), ["truyện kí", "tản văn"], "Bài 7: tản văn, truyện kí");
assert.deepEqual(loaiCua(BAI[2]), ["văn bản thông tin"], "Bài 8: văn bản thông tin");
assert.ok(["thời gian", "nhân quả", "so sánh", "tầm quan trọng"].every((c) => Object.values(VBTT).includes(c)), "Bài 8: đủ bốn cách tổ chức thông tin");
assert.ok(kho.some((q) => q.topic === BAI[2] && PSG[q.p].svg), "Bài 8: có văn bản kèm biểu đồ");
assert.deepEqual(loaiCua(BAI[3]), ["hát nói", "nghị luận", "văn tế"], "Bài 9: hát nói, văn tế, văn bản nghị luận");
// không dùng văn bản đọc của sách (Ngữ văn 11 tập hai Bài 6–9, cả Thực hành đọc, bài viết tham khảo)
const VB_SACH = ["Trao duyên", "Độc Tiểu Thanh kí", "Chí khí anh hùng", "Mộng đắc thái liên", "Ai đã đặt tên cho dòng sông", "Và tôi vẫn muốn mẹ", "Cà Mau quê xứ", "Cây diêm cuối cùng",
  "Nữ phóng viên đầu tiên", "Trí thông minh nhân tạo", "Pa-ra-lim-pích", "Ca nhạc ở Miệt Vườn", "Bài ca ngất ngưởng", "Văn tế nghĩa sĩ Cần Giuộc", "Cộng đồng và cá thể",
  "“Làm việc” cũng là “làm người”", "Mùa thu. Pu-skin", "Hiện tượng miệt thị ngoại hình"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
kho.forEach((q) => VB_SACH.forEach((v) => assert.ok(![q.q, q.x].concat(q.o || []).join(" ").includes(v), `${ten.get(q)} nhắc văn bản của sách: ${v}`)));
// tiếng Việt: hai chủ đề ôn đúng chữ của kho giữa kì II (mỗi đề một câu), «Sử dụng phương tiện phi ngôn ngữ» (câu nào cũng có hình), «Cách giải
// thích nghĩa của từ»
const PN = "Sử dụng phương tiện phi ngôn ngữ", GT = "Cách giải thích nghĩa của từ", ON = ["Biện pháp tu từ lặp cấu trúc, biện pháp tu từ đối", "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường"];
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), ON.concat([PN, GT]), "chủ đề tiếng Việt: hai chủ đề ôn, rồi phương tiện phi ngôn ngữ, cách giải thích nghĩa của từ");
ON.forEach((t) => { assert.ok(TG.includes(t), t + ": đúng chữ chủ đề của kho giữa kì II"); assert.equal(sum(M[t]), 1, t + ": mỗi đề một câu"); });
assert.ok(kho.filter((q) => q.topic === PN).every((q) => q.type === "mc" && q.svg), PN + ": câu nào cũng có hình");
assert.ok(kho.filter((q) => q.svg).every((q) => q.topic === PN), "chỉ câu phương tiện phi ngôn ngữ có hình riêng");
[PN, GT].forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": kho này có từ 10 câu chấm tự động"));
// chủ đề đủ câu để ôn riêng: mỗi chủ đề của ma trận (trừ Viết) từ 10 câu chấm tự động trong các kho Ngữ văn 11 (cả kho giữa kì II)
const VAN11 = BANKS.filter((b) => b.file === "11-van.js");
const cauVan11 = VAN11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(cauVan11.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động trong các kho Ngữ văn 11"));
// câu Viết: chỉ tự luận, tự chấm 4 điểm, đủ bốn kiểu bài Viết của Bài 6–9 (Đề 1 Bài 8, Đề 2 Bài 9, hai câu riêng Bài 6, 7)
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25");
  assert.ok(/khoảng 600 chữ/.test(q.q), "câu Viết ghi độ dài: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
  assert.ok(!q.p, "câu Viết không gắn đoạn đọc");
});
const KIEU = [[6, /thuyết minh \(khoảng 600 chữ\) giới thiệu một tác phẩm văn học/], [7, /thuyết minh \(khoảng 600 chữ\) giới thiệu phong trào hiến máu tình nguyện/],
  [8, /thuyết minh \(khoảng 600 chữ\) về hiện tượng mưa sao băng/], [9, /bài nghị luận dài khoảng 600 chữ về một bức tranh hoặc một bức ảnh nghệ thuật/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.equal(viet.length, 4, "bốn câu Viết");
const kieuCua = (q) => KIEU.find(([, re]) => re.test(q.q))[0];
assert.deepEqual([S.de1, S.de2].map((id) => kieuCua(viet.find((q) => q.src === id))), [8, 9], "câu Viết của hai đề cố định: Bài 8, Bài 9");
assert.deepEqual(viet.filter((q) => q.src === S.pool).map(kieuCua).sort(), [6, 7], "hai câu Viết riêng: Bài 6, Bài 7");
// đề tài Viết không trùng đề Viết của kho giữa kì II, gợi ý trong sách, đề Viết các kho khác đã dùng (cầu vồng: kho Ngữ văn 8)
["Tác phẩm tôi muốn giới thiệu", "phát trực tiếp", "núi lửa", "thuỷ triều", "cầu vồng", "hang động", "miệt thị ngoại hình", "Pu-skin"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.includes(k), "đề Viết trùng đề tài: " + k)));
// note (X86): phạm vi, nhắc trường chỉ kiểm tra Bài 8–9; không ghi số câu từng mức, chữ «ma trận», «Có lời giải từng câu»; lớp 11 không thuộc
// Thông tư 89/2026 nên không có câu về đề chung của Sở
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 11 tập hai, Bài 6–9, trọng tâm Bài 8–9/.test(b.note) && /Trường chỉ kiểm tra Bài 8–9 thì xem đề cương của trường\.$/.test(b.note), b.id + ": note ghi phạm vi, nhắc trường chỉ kiểm tra Bài 8–9");
  assert.ok(!/Sở GD&ĐT|ma trận|mức Biết|Có lời giải/.test(b.note), b.id + ": note theo X86");
});
[d1, d2].forEach((b) => assert.ok(/hát nói, văn tế/.test(b.note) && /phương tiện phi ngôn ngữ, cách giải thích nghĩa của từ/.test(b.note), b.id + ": note nêu nội dung chính"));
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "ck2-l11");
  assert.ok(k, "có kì thi ck2-l11");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "ck2-l11 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–9, trọng tâm Bài 8–9\./.test(k.scope), "phạm vi của ck2-l11 ghi Ngữ văn Bài 6–9, trọng tâm Bài 8–9");
}
// không viết theo đơn vị hành chính cũ
kho.forEach((q) => assert.ok(!/(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh|Thừa Thiên|Long An|Kiên Giang|Bà Rịa/u.test([q.q, q.x].concat(q.o || [], q.p ? [PSG[q.p].text] : []).join(" ")), "đơn vị hành chính cũ: " + ten.get(q)));

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.every((q) => ["mc", "tf4", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại (mỗi đề và cả kho), hai loại cộng lại không ít hơn một phần sáu
const hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNgan = (qs) => [qs.filter((q) => hon(q, (a, b) => a > b)).length, qs.filter((q) => hon(q, (a, b) => a < b)).length];
const [dai, ngan] = daiNgan(mc);
[[mc, "kho"], ...[S.de1, S.de2, S.pool].map((id) => [mc.filter((q) => q.src === id), id])].forEach(([qs, at]) => {
  const [a, b] = daiNgan(qs);
  assert.ok(a <= qs.length / 3 && b <= qs.length / 3, `${at}: đáp án là lựa chọn dài nhất ở ${a}, ngắn nhất ở ${b}/${qs.length} câu nhiều lựa chọn`);
  assert.ok(a + b >= qs.length / 6, `${at}: đáp án là lựa chọn dài nhất hay ngắn nhất ở dưới một phần sáu (${a + b}/${qs.length}) số câu nhiều lựa chọn`);
});
// nhãn chủ đề hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6)
const khongDau0 = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
mc.forEach((q) => {
  const w = khongDau0(q.topic).split(/[^a-z0-9]+/).filter((x) => x.length > 1), cap = [];
  for (let i = 0; i + 1 < w.length; i++) cap.push(w[i] + " " + w[i + 1]);
  cap.forEach((c) => { const co = q.o.map((o) => " " + khongDau0(o).replace(/[^a-z0-9]+/g, " ") + " ").map((o) => o.includes(" " + c + " ")); assert.ok(!(co[0] && co.filter(Boolean).length === 1), `chỉ đáp án có chữ «${c}» của nhãn chủ đề: ${ten.get(q)}`); });
});
// ba lựa chọn sai cùng mở đầu bằng một chữ mà đáp án đúng không có
mc.forEach((q) => { const dau = (o) => tieng(o.toLowerCase())[0], sai = q.o.slice(1).map(dau); assert.ok(!(new Set(sai).size === 1 && dau(q.o[0]) !== sai[0]), "ba lựa chọn sai cùng mở đầu: " + ten.get(q)); });

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = VAN11.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 500; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, M[t][0], t + ": số đoạn rút");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "500 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó (Rút ra N12)
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 11; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc đi trọn
// (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN11, t, { id: "chu-de", title: t });
  const co = cauVan11.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho Ngữ văn 11 có ${co} câu`);
  assert.equal(tb.n, Math.min(co, Quiz.TOPIC_N), `Ôn chủ đề «${t}»: rút ${Math.min(co, Quiz.TOPIC_N)} câu`);
  for (let k = 0; k < 40; k++) {
    const d = Quiz.draw(tb);
    assert.equal(d.notes.length, 0, `Ôn chủ đề «${t}»: rút có ghi chú`);
    assert.equal(d.questions.length, tb.n);
    const ps = [...new Set(d.questions.filter((q) => q.p).map((q) => q.p))];
    const motPhan = ps.filter((pp) => d.questions.filter((q) => q.p === pp).length < tb.questions.filter((q) => q.p === pp).length);
    assert.ok(motPhan.length <= 1 && ps.length <= Math.ceil(Quiz.TOPIC_N / 3), `Ôn chủ đề «${t}»: ${ps.length} đoạn, ${motPhan.length} đoạn lấy một phần`);
  }
});

/* ---------- dò lộ đáp án giữa hai câu hiện cùng lúc ----------
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề; đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề, và mọi cặp câu cùng
   chủ đề của kho này với kho giữa kì II (đề “Ôn chủ đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả
   đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc
   (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type !== "mc") return [];
  const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " ");
  return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2);
};
const PSG2 = Object.assign({}, gk2[0].passages, gk2[1].passages, gk2[2].passages);
const psgCua = (q) => (/^van11-gk2-/.test(q.src) ? PSG2[q.p] : PSG[q.p]);
const khoGK2 = gk2[2].questions;
const ten2 = new Map(khoGK2.map((q) => [q, "gk2:" + q.src.replace("van11-gk2-", "") + "#" + (khoGK2.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tenAll = (q) => ten.get(q) || ten2.get(q);
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van11-ck2-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const pb = b.p ? psgCua(b) : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(pb && b.p !== a.p ? [pb.title + " " + pb.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, tenAll, LOI_DAN).concat(TOPICS.filter((t) => TG.includes(t) && t !== "Viết")
  .flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(khoGK2.filter((q) => q.topic === t)), tenAll).filter((s) => /gk2:/.test(s))));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("cực quang thường thấy ở đâu"), b = motCau("Biểu đồ cột kèm theo văn bản có tác dụng gì");
  const gia = Object.assign({}, b, { x: b.x + " Như cực quang ở những vùng gần hai cực." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: những vùng gần"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 10, 12 và kho Ngữ văn 11 giữa kì II: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|10|12)-van\.js$/.test(b.file) || /^van11-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  assert.ok(["van9-", "van10-", "van12-", "van11-gk2-"].every((t) => khac.some((x) => x.id.startsWith(t))), "có kho Ngữ văn 9, 10, 12 và kho Ngữ văn 11 giữa kì II");
  // gần trùng (Rút ra N25; như tests/van10-ck2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "dưới đây", "đoạn trích", "đoạn văn", "người viết", "văn bản thông tin", "văn bản nghị luận", "hát nói", "văn tế", "luận điểm",
    "luận đề", "lí lẽ", "bằng chứng", "biểu đồ", "sơ đồ", "lục bát", "thể thơ", "phiên âm", "dịch nghĩa", "lặp cấu trúc", "đảo ngữ", "truyện kí", "tản văn", "khoảng 600 chữ", "số liệu tự đặt",
    "giải thích", "từ đồng nghĩa", "từ trái nghĩa", "yếu tố"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 9, 10, 12, kho Ngữ văn 11 giữa kì II");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 10, 12, kho giữa kì II: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Nguyễn Du", "Thuý Kiều", "Thúc Sinh", "Hoạn Thư", "Truyện Kiều", "Thanh Hiên thi tập", "Hồng Lĩnh", "Nguyễn Công Trứ", "Văn Thiên Tường",
  "Nguyễn Đình Chiểu", "Trương Định", "Võ Khúc", "Chu Mạnh Trinh", "Hương Sơn", "Hương Tích", "Giải Oan", "Cửa Võng", "Phật Tích", "Tuyết Quynh",
  "Lê Văn Sáu", "Sông Mây", "Mặt Trời", "Trái Đất"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể loại, khái niệm của Tri thức ngữ văn
// Bài 6–9, tên các cách giải thích nghĩa của từ, tên các kiểu bài Viết): thay bằng dấu ngăn trước khi so
const TU_CHUNG = ["người soạn viết theo lối", "người soạn viết", "dịch nghĩa: người soạn", "chú thích từ ngữ: người soạn", "thơ chữ Hán của Nguyễn Du", "Dàn ý gợi ý",
  "đúng hay sai", "nào dưới đây", "có tác dụng gì", "số liệu tự đặt", "Những điều trông thấy mà đau đớn lòng", "Ghi chép và tưởng tượng trong kí",
  "Cấu trúc của văn bản thông tin", "Lựa chọn và hành động", "Biện pháp tu từ lặp cấu trúc, biện pháp tu từ đối",
  "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường", "Sử dụng phương tiện phi ngôn ngữ", "Cách giải thích nghĩa của từ",
  "phá vỡ quy tắc ngôn ngữ thông thường", "biện pháp tu từ", "lặp cấu trúc", "phép đối", "đảo ngữ", "Thất ngôn bát cú Đường luật", "Thất ngôn tứ tuyệt Đường luật",
  "lục bát", "tuỳ bút", "tản văn", "truyện kí", "hát nói", "văn tế", "văn bản thông tin", "văn bản nghị luận", "luận đề", "luận điểm", "lí lẽ và bằng chứng",
  "chủ đề chính", "chủ đề phụ", "phương tiện phi ngôn ngữ", "biểu đồ cột", "biểu đồ tròn", "biểu đồ thời gian", "biểu đồ đoạn thẳng", "sơ đồ Venn", "sơ đồ cây",
  "làm rõ nghĩa từng yếu tố trong từ", "nghĩa từng yếu tố", "trình bày khái niệm mà từ biểu thị", "hình thức trực quan", "từ đồng nghĩa", "từ trái nghĩa",
  "nghị luận về một tác phẩm nghệ thuật", "thuyết minh về một sự vật, hiện tượng", "văn bản thuyết minh", "bài văn thuyết minh", "khoảng 600 chữ",
  "miêu tả, tự sự, biểu cảm", "không mắc lỗi chính tả, ngữ pháp", "bài viết đủ ba phần"];
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), m = Math.max(0, w.length - k + 1), Hh = new Float64Array(m);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < m; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } Hh[i] = (a >>> 0) * 2097152 + (b >>> 11); }
    return Hh;
  };
  const co = (Hh, h) => { let l = 0, r = Hh.length - 1; while (l <= r) { const m = (l + r) >> 1; if (Hh[m] === h) return true; if (Hh[m] < h) l = m + 1; else r = m - 1; } return false; };
  const chuMot = new Map(), chuDs = new WeakMap();
  const bang = (m, k, tao) => { if (!m.has(k)) m.set(k, tao().sort()); return m.get(k); };
  return {
    co: (s, c) => { const w = c.split(" "); if (!chuMot.has(s)) chuMot.set(s, new Map()); return co(bang(chuMot.get(s), w.length, () => bam(s.split(" "), w.length)), bam(w, w.length)[0]) && s.includes(" " + c + " "); },
    loc: (ds, c) => {
      const w = c.split(" "), k = w.length;
      if (!chuDs.has(ds)) chuDs.set(ds, new Map());
      const Hh = bang(chuDs.get(ds), k, () => { const hs = ds.map((o) => bam(o.s.split(" "), k)), ra = new Float64Array(hs.reduce((a, h) => a + h.length, 0)); let i = 0; hs.forEach((h) => { ra.set(h, i); i += h.length; }); return ra; });
      return co(Hh, bam(w, k)[0]) ? ds.filter((o) => o.s.includes(" " + c + " ")) : [];
    },
  };
})();
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((c) => " " + boDau(c) + " ").sort((a, b) => b.length - a.length);
// bỏ dấu, bỏ câu trích, thay cụm chung bằng dấu ngăn, gộp tên riêng nhiều chữ thành một từ, gộp nguyên âm (chữ OCR hay đọc sai dấu, nguyên âm)
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((c) => { while (t.includes(c)) t = t.replace(c, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
// chuỗi k từ (không qua dấu ngăn), ít nhất 5 từ có chữ cái
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-11-tap-1/.test(f)) && SACH.some((f) => /ngu-van-11-tap-2/.test(f)), "OnUp-Book có Ngữ văn 11 hai tập");
  // Ngữ văn 11 hai tập trước tiên, rồi mọi cuốn
  const thuTu = SACH.filter((f) => /ngu-van-11-tap-/.test(f)).concat(SACH.filter((f) => !/ngu-van-11-tap-/.test(f)));
  const doc = (fs2) => " " + fs2.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const sach11 = doc(thuTu.slice(0, 2)), sach = doc(thuTu);
  const bao = (k, s) => kho.flatMap((q) => truong(q).flatMap((x) => chuoi(x, k).filter((c) => traChu.co(s, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6, sach))].join("\n"));
  assert.deepEqual([...new Set(bao(8, sach11))], [], "chuỗi 8 từ trùng chữ của Ngữ văn 11");
  assert.deepEqual([...new Set(bao(8, sach))], [], "chuỗi 8 từ trùng chữ của sách");
  // các đoạn thơ, bài thơ, đoạn văn tế không có trong sách nào ở OnUp-Book (tìm câu đặc trưng sau khi bỏ dấu)
  const tho = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Chén đưa nhớ bữa hôm nay", "Người lên ngựa kẻ chia bào", "Dặm hồng bụi cuốn chinh an", "Lão nạp an miên Hồng Lĩnh vân", "Cổ mạch hàn phong cộng nhất nhân",
    "Vòng trời đất dọc ngang, ngang dọc", "Quyết ra tay buồm lái với cuồng phong", "Thú Hương Sơn ao ước bấy lâu nay", "Thoảng bên tai một tiếng chày kình",
    "Giặc cỏ bò lan", "Bởi lòng chúng chẳng nghe thiên tử chiếu", "Vì nước tấm thân đã nấy"]
    .forEach((c) => assert.ok(!tho.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van11-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code (" + HINH.length + " hình đọc lại); kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN11 CK2 OK");
