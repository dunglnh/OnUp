// Kiểm tra ngân hàng Ngữ văn 11 giữa kì II của Phiên N11-gk2-van (data/banks/11-van.js, van11-gk2-*), theo mẫu tests/van10-gk2.js,
// tests/van12-gk2.js (cách dò lộ, so sách, so kho khác như tests/soat-nhap.js). Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu, số
// đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho lớp 11 (đoạn “Chung của các phiên lớp 11” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại bằng code:
// – thơ chữ Hán của Nguyễn Du: phiên âm đối chiếu từng chữ với nguyên văn chữ Hán ghi ở HAN (âm Hán Việt ở AM; nguyên văn theo thivien.net),
//   thể thơ tính từ số câu, số chữ, vần bằng ở cuối các câu vần, dịch nghĩa mỗi cặp câu một câu và có ý của cặp câu ấy (Y);
// – «Truyện Kiều», «Văn tế thập loại chúng sinh»: từng dòng thơ khớp nguồn ghi ở NGUON (bản phiên âm trên Wikisource, đối chiếu bản của
//   thivien.net; chỉ đổi cách đặt dấu thanh kiểu cũ «Thúy», «khóa» thành kiểu sách Kết nối tri thức), số dòng khớp số câu ghi ở tên đoạn,
//   số tiếng mỗi dòng đúng thể thơ (lục bát 6–8; song thất lục bát 7–7–6–8);
// – kí người soạn viết: thể (tuỳ bút, tản văn, truyện kí) ghi ở tên đoạn khớp bảng KI; người viết xưng «tôi»; truyện kí có mốc năm, số liệu,
//   lời nhân vật dẫn trực tiếp và chỗ người viết đoán định («Có lẽ», «Tôi không biết»…); các mốc năm, số năm của câu hỏi tính lại bằng code;
// – tiếng Việt: lặp cấu trúc (LAP: các vế có trong câu, cùng khuôn; câu hỏi khuôn nào lặp lại: lựa chọn sai là phần chỉ có một lần trong
//   câu), đối (DOI: hai vế cùng số tiếng, sóng đôi theo vị trí; vế đối của câu đối lặp chữ ở cùng vị trí như vế ra), câu không có hai biện
//   pháp ấy (THUONG); phá vỡ quy tắc ngôn ngữ (PV: cụm kết hợp bất thường có trong câu;
//   đảo ngữ: từ chỉ đặc điểm đứng đầu câu, trật tự thường tính lại được; nét nghĩa mới: «rất» đứng trước danh từ, từ chỉ hoạt động
//   mang nghĩa mới trong câu (NGHIA_MOI: nghĩa vốn có là một lựa chọn sai); từ thường đi với từ ngữ chỉ gì (THUONG_DI); dấu hai chấm không báo
//   hiệu lời dẫn, liệt kê; tách câu: dấu chấm tách một cụm ngắn ra thành câu riêng, ghép lại vẫn là một câu (TACH_CAU); lỗi kết hợp: hai nhận
//   xét trái nghĩa về cùng một sự vật);
// rồi CHECKS tính lại đáp án từng câu (mỗi câu chấm tự động khớp đúng một mục). Kiểm tra ma trận (hai chủ đề đọc hiểu theo tên Bài 6, 7, mỗi
// chủ đề [2, 2, 2], mỗi đề cố định và phần câu riêng hai đoạn 3 câu mức 1-2-3 mỗi bài; hai chủ đề tiếng Việt theo hai mục Thực hành tiếng
// Việt Bài 6, 7, chủ đề nào cũng từ 10 câu chấm tự động; Viết chỉ có tự luận, đủ hai kiểu bài Viết của Bài 6, 7), ngữ liệu (Bài 6 mỗi đề cố
// định một đoạn «Truyện Kiều» và một bài thơ chữ Hán, phần câu riêng một đoạn «Văn tế thập loại chúng sinh» và một bài thơ chữ Hán; Bài 7
// mỗi phần một tuỳ bút hay tản văn và một truyện kí; không dùng văn bản đọc của sách), note (X86), lịch thi, dạng câu (ít nhất 6 câu đúng/sai
// 4 ý không lặp kiểu Đ/S), lựa chọn (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và cộng lại không
// dưới một phần sáu số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử, đề “Ôn chủ đề”,
// dò lộ đáp án giữa mọi cặp câu của kho và lời dặn (DA_XEM), so với kho Ngữ văn 9, 10, 12 (đề bài không gần trùng, đoạn đọc không dùng lại
// câu văn, câu thơ), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (Ngữ văn 11 hai tập trước tiên; không chuỗi 8 từ nào trùng;
// DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van11-gk2.js → in VAN11 GK2 OK.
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
const S = { de1: "van11-gk2-de1", de2: "van11-gk2-de2", pool: "van11-gk2-ngau-nhien" };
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
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van11-gk2-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, s) => { assert.ok(doan(id).includes(s), `đoạn ${id} phải có «${s}»`); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const trongNgoac = (q) => /«([^»]+)»/.exec(q.q)[1];
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
// phần của bài thơ chữ Hán: “Phiên âm:”, “Dịch nghĩa:”
const phan = (id, ten2) => { const t = doan(id), i = t.indexOf(ten2 + ":\n"); assert.ok(i >= 0, `đoạn ${id} có phần ${ten2}`); const r = t.slice(i + ten2.length + 2); const j = r.search(/\n(Phiên âm|Dịch nghĩa):/); return (j < 0 ? r : r.slice(0, j)).split("\n").filter((l) => l.trim()); };
// dòng thơ của đoạn Nôm: bỏ dòng dẫn và dòng chú thích trong ngoặc đơn
const dongTho = (id) => doan(id).split("\n").filter((l) => l.trim() && !/^\(/.test(l.trim()));

/* ---------- thơ chữ Hán: phiên âm đối chiếu nguyên văn (thivien.net, đối chiếu từng chữ) ---------- */
// nguyên văn theo thivien.net: «Ngẫu hứng» bài 2, bài 5 (tập «Nam trung tạp ngâm»), «Thu dạ» bài 1 (tập «Thanh Hiên thi tập»)
const HAN = {
  "ngau-hung-5": ["有一人焉良可哀", "破衣殘笠色如灰", "避人但覓道傍走", "知是升龍城裏來"],
  "thu-da-1": ["繁星歷歷露如銀", "東壁寒蟲悲更辛", "萬里秋聲催落葉", "一天寒色掃浮雲", "老來白髮可憐汝", "住久青山未厭人", "最是天涯倦遊客", "窮年臥病桂江津"],
  "ngau-hung-2": ["蘆花初白菊初黃", "千里鄉心夜共長", "強起推窗望明月", "綠陰重疊不遺光"],
};
// âm Hán Việt (viết như sách Kết nối tri thức: lí); 更 ở «bi cánh tân» đọc «cánh» (càng), 強 ở «cưỡng khởi» đọc «cưỡng» (gắng gượng)
const AM = {
  有: "hữu", 一: "nhất", 人: "nhân", 焉: "yên", 良: "lương", 可: "khả", 哀: "ai", 破: "phá", 衣: "y", 殘: "tàn", 笠: "lạp", 色: "sắc", 如: "như", 灰: "hôi",
  避: "tị", 但: "đãn", 覓: "mịch", 道: "đạo", 傍: "bàng", 走: "tẩu", 知: "tri", 是: "thị", 升: "thăng", 龍: "long", 城: "thành", 裏: "lí", 來: "lai",
  繁: "phồn", 星: "tinh", 歷: "lịch", 露: "lộ", 銀: "ngân", 東: "đông", 壁: "bích", 寒: "hàn", 蟲: "trùng", 悲: "bi", 更: "cánh", 辛: "tân",
  萬: "vạn", 里: "lí", 秋: "thu", 聲: "thanh", 催: "thôi", 落: "lạc", 葉: "diệp", 天: "thiên", 掃: "tảo", 浮: "phù", 雲: "vân", 老: "lão",
  白: "bạch", 髮: "phát", 憐: "liên", 汝: "nhữ", 住: "trú", 久: "cửu", 青: "thanh", 山: "sơn", 未: "vị", 厭: "yếm", 最: "tối", 涯: "nhai", 倦: "quyện",
  遊: "du", 客: "khách", 窮: "cùng", 年: "niên", 臥: "ngoạ", 病: "bệnh", 桂: "quế", 江: "giang", 津: "tân",
  蘆: "lô", 花: "hoa", 初: "sơ", 菊: "cúc", 黃: "hoàng", 千: "thiên", 鄉: "hương", 心: "tâm", 夜: "dạ", 共: "cộng", 長: "trường", 強: "cưỡng",
  起: "khởi", 推: "thôi", 窗: "song", 望: "vọng", 明: "minh", 月: "nguyệt", 綠: "lục", 陰: "âm", 重: "trùng", 疊: "điệp", 不: "bất", 遺: "di", 光: "quang",
};
// ý của từng cặp câu phải có trong câu dịch nghĩa tương ứng (dịch nghĩa viết mỗi cặp câu một câu)
const Y = {
  "ngau-hung-5": [["đáng thương", "áo rách", "nón", "tro"], ["lảng tránh", "vệ đường", "Thăng Long"]],
  "thu-da-1": [["Sao", "sương", "côn trùng"], ["Tiếng thu", "lá rơi", "mây"], ["tóc bạc", "núi xanh"], ["người khách", "nằm bệnh", "sông Quế"]],
  "ngau-hung-2": [["Hoa lau", "hoa cúc", "nhớ quê", "đêm"], ["cửa sổ", "trăng", "lá xanh", "ánh sáng"]],
};
const TAP = { "ngau-hung-5": "Nam trung tạp ngâm", "thu-da-1": "Thanh Hiên thi tập", "ngau-hung-2": "Nam trung tạp ngâm" };
const theTho = (lines) => { const n = lines.map((l) => tieng(l).length); return lines.length === 8 && n.every((x) => x === 7) ? "Thất ngôn bát cú Đường luật" : lines.length === 4 && n.every((x) => x === 7) ? "Thất ngôn tứ tuyệt Đường luật" : null; };
// câu vần (đếm từ 1): bát cú 1, 2, 4, 6, 8; tứ tuyệt 1, 2, 4
const cauVan = (lines) => (lines.length === 8 ? [1, 2, 4, 6, 8] : [1, 2, 4]);
Object.entries(HAN).forEach(([id, han]) => {
  const pa = phan(id, "Phiên âm");
  assert.equal(pa.length, han.length, id + ": phiên âm đủ số câu của nguyên văn");
  pa.forEach((l, i) => {
    const am = [...han[i]].map((c) => { assert.ok(AM[c], "thiếu âm Hán Việt của chữ " + c); return AM[c]; });
    assert.deepEqual(tieng(l.toLowerCase()), am, `${id}, câu ${i + 1}: phiên âm khớp nguyên văn ${han[i]}`);
  });
  assert.ok(theTho(pa), id + ": thơ Đường luật bảy chữ (tám câu hay bốn câu)");
  pa.forEach((l, i) => assert.equal(thanh(tieng(l).pop()), cauVan(pa).includes(i + 1) ? "B" : "T", `${id}, câu ${i + 1}: ${cauVan(pa).includes(i + 1) ? "vần bằng" : "không vần, chữ cuối thanh trắc"}`));
  const dn = phan(id, "Dịch nghĩa").join(" ").split(/(?<=[.?!])\s+/).filter(Boolean);
  assert.equal(dn.length, han.length / 2, id + ": dịch nghĩa mỗi cặp câu một câu");
  Y[id].forEach((ys, k) => ys.forEach((y) => assert.ok(dn[k].includes(y), `${id}: câu dịch nghĩa ${k + 1} phải có «${y}»`)));
  assert.ok(/thơ chữ Hán/.test(PSG[id].title) && /Nguyễn Du/.test(PSG[id].title) && PSG[id].title.includes("«" + TAP[id] + "»") && /người soạn/.test(PSG[id].title) && /dịch nghĩa/.test(PSG[id].title), id + ": tên đoạn ghi tác giả, thơ chữ Hán, tên tập, dịch nghĩa của người soạn");
});

/* ---------- «Truyện Kiều», «Văn tế thập loại chúng sinh»: từng dòng khớp nguồn ---------- */
// Nguồn: bản phiên âm «Truyện Kiều» (bản Nôm Chiêm Vân Thị) và «Văn tế thập loại chúng sinh» trên vi.wikisource.org, đối chiếu bản của
// thivien.net (Hồi 06, Hồi 21; «Văn tế thập loại chúng sinh»): chữ của các dòng dưới đây hai nguồn như nhau (thivien.net ghi thêm dị bản ở vài
// chữ: «song trăng/mây», «Xập xè/xoè», «Hỏi chàng Vương với cùng là…», «đan dập/giậm», «án ngờ loà/dựng mây»; giữ chữ của Wikisource).
const NGUON = {
  "vuon-thuy": { tu: 2741, tac: "Truyện Kiều", the: "lục bát", dong: ["Từ ngày muôn dặm phù tang,", "Nửa năm ở đất Liêu dương lại nhà.", "Vội sang vườn Thúy dò la,",
    "Nhìn phong cảnh cũ nay đà khác xưa.", "Đầy vườn cỏ mọc lau thưa,", "Song trăng quạnh quẽ vách mưa rã rời.", "Trước sau nào thấy bóng người,",
    "Hoa đào năm ngoái còn cười gió đông.", "Xập xè én liệng lầu không,", "Cỏ lan mặt đất rêu phong dấu giày.", "Cuối tường gai góc mọc đầy,",
    "Đi về này những lối này năm xưa.", "Chung quanh lặng ngắt như tờ,", "Nỗi niềm tâm sự bây giờ hỏi ai?", "Láng giềng có kẻ sang chơi,",
    "Lân la sẽ hỏi một hai sự tình.", "Hỏi ông ông mắc tụng đình,", "Hỏi nàng nàng đã bán mình chuộc cha.", "Hỏi nhà nhà đã dời xa,",
    "Hỏi chàng Vương với cùng là Thúy Vân.", "Đều là sa sút khó khăn,", "May thuê viết mướn kiếm ăn lần hồi.", "Điều đâu sét đánh lưng trời,",
    "Thoắt nghe chàng thoắt rụng rời xiết bao!"] },
  "gia-bien": { tu: 575, tac: "Truyện Kiều", the: "lục bát", dong: ["Hàn huyên chưa kịp giãi dề,", "Sai nha bỗng thấy bốn bề xôn xao.", "Người nách thước, kẻ tay đao;",
    "Đầu trâu mặt ngựa ào ào như sôi.", "Già giang một lão một trai,", "Một dây vô lại buộc hai thâm tình.", "Đầy nhà vang tiếng ruồi xanh,",
    "Rụng rời khung dệt, tan tành gói may.", "Đồ tế nhuyễn, của riêng tây,", "Sạch sành sanh vét cho đầy túi tham.", "Điều đâu bay buộc ai làm?",
    "Này ai đan dậm, giật giàm bỗng dưng?", "Hỏi ra sau mới biết rằng:", "Phải tên xưng xuất là thằng bán tơ.", "Một nhà hoảng hốt ngẩn ngơ,",
    "Tiếng oan dậy đất, án ngờ lòa mây.", "Hạ từ van lạy suốt ngày,", "Điếc tai lân tuất, phũ tay tồi tàn.", "Rường cao rút ngược dây oan,",
    "Dẫu là đá cũng nát gan, lọ người.", "Mặt trông đau đớn rụng rời,", "Oan này còn một kêu trời, nhưng xa.", "Một ngày lạ thói sai nha,",
    "Làm cho khốc hại chẳng qua vì tiền."] },
  "chieu-hon": { tu: 97, tac: "Văn tế thập loại chúng sinh", the: "song thất lục bát", dong: ["Cũng có kẻ đi về buôn bán,", "Đòn gánh tre chín dạn hai vai,",
    "Gặp cơn mưa nắng giữa trời,", "Hồn đường phách sá lạc loài nơi nao?", "Cũng có kẻ mắc vào khóa lính,", "Bỏ cửa nhà đi gánh việc quan,",
    "Nước khe cơm ống gian nan,", "Dãi dầu nghìn dặm lầm than một đời.", "Buổi chiến trận mạng người như rác,", "Phận đã đành đạn lạc tên rơi.",
    "Lập lòe ngọn lửa ma trơi,", "Tiếng oan văng vẳng tối trời càng thương."] },
};
// đổi cách đặt dấu thanh kiểu cũ (thúy, khóa, lòe) sang kiểu sách Kết nối tri thức (thuý, khoá, loè), bỏ dấu câu, chữ hoa
const kieuMoi = (s) => String(s).normalize("NFD").replace(/([oO])([̣̀́̃̉])([aAeE])(?![\p{L}\p{M}])/gu, "$1$3$2").replace(/([uU])([̣̀́̃̉])([yY])(?![\p{L}\p{M}])/gu, "$1$3$2").normalize("NFC");
const chuanTho = (s) => thuong(kieuMoi(s));
const THE_THO = { "lục bát": [6, 8], "song thất lục bát": [7, 7, 6, 8] };
Object.entries(NGUON).forEach(([id, n]) => {
  const dt = dongTho(id);
  assert.deepEqual(dt.map(chuanTho), n.dong.map(chuanTho), id + ": từng dòng thơ khớp nguồn");
  const m = /câu (\d+)–(\d+)/.exec(PSG[id].title);
  assert.ok(m && +m[1] === n.tu && +m[2] === n.tu + n.dong.length - 1, id + ": tên đoạn ghi đúng số câu " + n.tu + "–" + (n.tu + n.dong.length - 1));
  assert.ok(PSG[id].title.includes("«" + n.tac + "»") && /Nguyễn Du/.test(PSG[id].title), id + ": tên đoạn ghi tác phẩm, tác giả");
  const k = THE_THO[n.the];
  dt.forEach((l, i) => assert.equal(tieng(l).length, k[i % k.length], `${id}, dòng ${i + 1}: ${n.the} (${k[i % k.length]} tiếng)`));
  assert.ok(/\)$/.test(doan(id).trim()) && /^\([^)]*:/.test(doan(id).split("\n").filter(Boolean).slice(-1)[0]), id + ": có chú thích từ ngữ của người soạn ở cuối");
});
const theThoNom = (id) => { const n = dongTho(id).map((l) => tieng(l).length); return n.every((x, i) => x === [7, 7, 6, 8][i % 4]) ? "Song thất lục bát" : n.every((x, i) => x === [6, 8][i % 2]) ? "Lục bát" : null; };

/* ---------- kí người soạn viết ---------- */
const KI = { "dong-sau-gat": "tuỳ bút", "cat-toc": "truyện kí", "ganh-xoi": "tản văn", "lop-hoc-chu": "truyện kí", "san-thuong": "tuỳ bút", "bep-com": "truyện kí" };
const DOAN_DINH = /Có lẽ|Tôi không biết|tôi đoán|hình dung|hẳn đã/;
const nam = (id) => (doan(id).match(/\b(19|20)\d\d\b/g) || []).map(Number);
Object.entries(KI).forEach(([id, the]) => {
  assert.ok(PSG[id].title.endsWith("(người soạn viết theo lối " + the + ")"), id + ": tên đoạn ghi thể " + the);
  assert.ok(/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(doan(id)), id + ": người viết xưng «tôi»");
  if (the === "truyện kí") {
    assert.ok(nam(id).length >= 2, id + ": truyện kí có mốc năm");
    assert.ok(/«[^»]+»/.test(doan(id)), id + ": truyện kí dẫn trực tiếp lời nhân vật");
    assert.ok(DOAN_DINH.test(doan(id)), id + ": truyện kí có chỗ người viết đoán định");
  } else assert.equal(nam(id).length, 0, id + ": tuỳ bút, tản văn không cần mốc năm");
});
// câu văn của đoạn kí (cắt theo dấu chấm, chấm hỏi, chấm than)
const cauVan2 = (id) => doan(id).replace(/\n/g, " ").split(/(?<=[.!?»])\s+/).map((c) => c.trim()).filter(Boolean);
const laCauCua = (id, s) => cauVan2(id).some((c) => thuong(c).includes(thuong(s)));

/* ---------- tiếng Việt: lặp cấu trúc, đối ---------- */
// LAP: câu có các vế cùng khuôn (khuôn viết bằng biểu thức; ten: cách gọi khuôn trong lựa chọn)
const LAP = [
  { has: "Mỗi trang sách là một ô cửa", ve: ["Mỗi trang sách là một ô cửa", "mỗi con chữ là một ngọn đèn", "mỗi người thầy là một người dẫn đường"], khuon: /^mỗi \S+ \S+ là một .+$/i, ten: "«Mỗi … là một …»" },
  { has: "Biển cho ta con cá", ve: ["Biển cho ta con cá", "biển cho ta hạt muối", "biển cho ta cả những giấc mơ đi xa"], khuon: /^biển cho ta .+$/i },
  { has: "Nhớ sông quê lững lờ", ve: ["Nhớ sông quê lững lờ", "nhớ đồng quê bát ngát", "nhớ tiếng gà trưa"], khuon: /^nhớ .+$/i },
  { has: "Có những ngày nắng như đổ lửa", ve: ["Có những ngày nắng như đổ lửa", "có những ngày mưa như trút nước", "có những ngày gió quật ngã cả hàng cây"], khuon: /^có những ngày .+$/i },
  { has: "Mẹ thức khi con ốm, mẹ đợi", ve: ["Mẹ thức khi con ốm", "mẹ đợi khi con về muộn", "mẹ cười khi con khôn lớn"], khuon: /^mẹ \S+ khi con .+$/i },
  { has: "Ở đâu có người gặp nạn", ve: ["Ở đâu có người gặp nạn, ở đó có những bàn tay chìa ra", "ở đâu có tiếng kêu cứu, ở đó có những bước chân chạy tới"], khuon: /^ở đâu có .+, ở đó có .+$/i, ten: "«Ở đâu có …, ở đó có …»" },
  { has: "Chúng em hứa sẽ học thật chăm", ve: ["sẽ học thật chăm", "sẽ sống thật tử tế", "sẽ làm thật nhiều việc có ích"], khuon: /^sẽ \S+ thật .+$/i, ten: "«sẽ … thật …»" },
  { has: "Tôi đến trường, tôi gặp bạn", ve: ["Tôi đến trường", "tôi gặp bạn", "tôi vào lớp"], khuon: /^tôi \S+ .+$/i },
  { has: "Cảm ơn thầy vì bài giảng", ve: ["Cảm ơn thầy vì bài giảng", "cảm ơn cô vì lời khuyên", "cảm ơn thầy cô vì những lần nghiêm khắc"], khuon: /^cảm ơn .+ vì .+$/i },
];
// DOI: hai vế sóng đôi; nhom: các nhóm vị trí tiếng sóng đôi với nhau (vế 1 nhóm k đi với vế 2 nhóm k); trai: cặp từ trái nghĩa ở cùng vị trí
// (đối tương phản); loai «hài hoà»: không có cặp trái nghĩa nào làm nên ý của câu
const DOI = [
  { has: "Ngoài ngõ gió reo, trong nhà bếp ấm", ve: ["Ngoài ngõ gió reo", "trong nhà bếp ấm"], nhom: [[0, 1], [2, 3]] },
  { has: "Đầu non mây trắng lững lờ trôi", ve: ["Đầu non mây trắng lững lờ trôi", "Cuối bãi thuyền nâu lặng lẽ về"], nhom: [[0, 1], [2, 3], [4, 5, 6]], haiDong: true },
  { has: "Lời nói nhẹ như gió", ve: ["Lời nói nhẹ như gió", "việc làm nặng như non"], nhom: [[0, 1], [2, 3, 4]], trai: [["nhẹ", "nặng"]] },
  { has: "Người đi mang nỗi nhớ", ve: ["Người đi mang nỗi nhớ", "kẻ ở giữ niềm thương"], nhom: [[0, 1], [2], [3, 4]] },
  { has: "Trên đồng lúa chín, dưới sông cá đầy", ve: ["Trên đồng lúa chín", "dưới sông cá đầy"], nhom: [[0, 1], [2, 3]] },
  { has: "Núi cao mây trắng phủ", ve: ["Núi cao mây trắng phủ", "sông rộng nước xanh trôi"], nhom: [[0, 1], [2, 3, 4]], loai: "hài hoà" },
  { has: "Sáng nghe chim hót, chiều ngắm mây bay", ve: ["Sáng nghe chim hót", "chiều ngắm mây bay"], nhom: [[0], [1], [2, 3]] },
  { has: "Mưa dầm cây thêm tốt", ve: ["Mưa dầm cây thêm tốt", "nắng hạn đất thêm khô"], nhom: [[0, 1], [2], [3], [4]], trai: [["mưa", "nắng"]] },
  { has: "Sân trước cau gầy nghiêng bóng nắng", ve: ["Sân trước cau gầy nghiêng bóng nắng", "Vườn sau chuối mướt ướt hơi sương"], nhom: [[0, 1], [2, 3], [4, 5, 6]], haiDong: true, loai: "hài hoà" },
];
// cặp từ trái nghĩa (câu tự mâu thuẫn ở chủ đề phá vỡ quy tắc)
const TRAI = [["hay", "dở"]];
const traiNghia = (a, b) => TRAI.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
// câu không lặp một kiểu cấu trúc, không có hai vế sóng đôi (lựa chọn sai của các câu nhận ra biện pháp)
const THUONG = ["Chiều nay, mẹ đi chợ về muộn.", "Bạn Minh vừa được cô giáo khen vì làm bài cẩn thận.", "Cơn mưa kéo dài từ sáng đến tận chiều tối.",
  "Con sông quê tôi lững lờ chảy qua ba làng rồi mới đổ ra biển.", "Tôi đã đi qua cánh đồng quê ấy không biết bao nhiêu lần rồi.",
  "Trưa hè, tiếng gà gáy bên ngõ làm tôi bỗng thấy nhớ nhà da diết.", "Trên đồng, bà con đang gặt lúa chín.", "Dưới sông, mấy chiếc thuyền đang thả lưới.",
  "Lúa chín vàng cả cánh đồng ven sông.", "Mẹ thức suốt đêm khi con ốm, lại ngồi đợi con về, rồi cười khi thấy con lớn.", "Mẹ thức khi con ốm và cũng hay ngồi đợi con về.",
  "Mẹ của con là người mẹ tuyệt vời nhất trên đời này.", "Sáng nay, tôi nghe tiếng chim hót ríu rít trên cây bàng.", "Chiều qua, mây bay kín cả bầu trời.",
  "Chim hót líu lo suốt cả buổi sáng.", "Em rất biết ơn thầy cô vì đã tận tình dạy dỗ, dìu dắt em trong suốt những năm học vừa qua ở mái trường.",
  "Thầy cô đã dạy em rất nhiều điều bổ ích, em sẽ cố gắng học tập tốt hơn nữa.", "Em sẽ không bao giờ quên những bài học quý giá mà thầy cô đã dạy cho em."];
const vePhay = (s) => String(s).replace(/[.!?]$/, "").split(/[,;] /).map((v) => v.trim());
// mỗi câu của bảng có đúng một chỗ trong kho (đề bài hay lựa chọn)
const coMotCho = (s) => assert.equal(kho.filter((q) => [q.q].concat(q.o || []).some((x) => x.includes(s))).length, 1, `“${s}”: cần đúng một câu trong kho`);
LAP.forEach((b) => {
  coMotCho(b.has);
  b.ve.forEach((v) => assert.ok(b.khuon.test(v), `${b.has}: vế «${v}» đúng khuôn`));
  assert.equal(new Set(b.ve.map((v) => tieng(v)[0].toLowerCase())).size, 1, b.has + ": các vế mở đầu như nhau");
});
const cauLap = (s) => { const b = LAP.find((x) => s.includes(x.has)); if (!b) return null; b.ve.forEach((v) => assert.ok(s.includes(v), `câu «${s}» phải có vế «${v}»`)); return b; };
// số lần một khuôn có trong câu (các phần cố định ngăn bằng «…», theo đúng thứ tự, không chồng lên nhau); câu hỏi khuôn nào lặp lại: đáp án là khuôn
// ghi ở LAP (có ở mọi vế), mỗi lựa chọn sai là một phần có đúng một lần trong câu (không chọn được chỉ nhờ dò chữ của đề bài)
const demKhuon = (cau, o) => { const ph = boNgoac(o).split("…").map((x) => x.trim()).filter(Boolean); return (cau.match(new RegExp(ph.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".+?"), "giu")) || []).length; };
const khuonLap = (q) => { const c = trongNgoac(q), b = cauLap(c); assert.ok(b && b.ten, "câu có khuôn lặp ghi ở LAP: " + c);
  q.o.forEach((o) => assert.equal(demKhuon(c, o), o === b.ten ? b.ve.length : 1, `${ten.get(q)}: «${o}» có ${o === b.ten ? b.ve.length : 1} lần trong câu`)); return motLuaChonF(q, (o) => o === b.ten); };
DOI.forEach((b) => {
  const [a, c] = b.ve.map(tieng);
  assert.equal(a.length, c.length, b.has + ": hai vế cùng số tiếng");
  assert.deepEqual(b.nhom.flat(), a.map((_, i) => i), b.has + ": các nhóm phủ đủ vị trí");
  b.cap = b.nhom.map((g) => [g.map((i) => a[i]).join(" "), g.map((i) => c[i]).join(" ")]);
  assert.ok(b.cap.filter(([x, y]) => x.toLowerCase() !== y.toLowerCase()).length * 2 > b.cap.length, b.has + ": phần lớn các nhóm sóng đôi khác chữ");
  (b.trai || []).forEach(([x, y]) => assert.ok(a.some((w, i) => w.toLowerCase() === x && c[i].toLowerCase() === y), `${b.has}: «${x}» và «${y}» ở cùng vị trí của hai vế`));
  b.tuongPhan = !!b.trai;
  if (b.loai) assert.ok(!b.tuongPhan, b.has + ": loại đối hài hoà");
});
const cauDoi = (s) => { const b = DOI.find((x) => s.includes(x.has)); if (!b) return null; b.ve.forEach((v) => assert.ok(s.includes(v), `câu «${s}» phải có vế «${v}»`)); return b; };
// câu thường: không có vế nào lặp từ mở đầu, không có trong LAP, DOI
THUONG.forEach((s) => {
  assert.ok(!cauLap(s) && !cauDoi(s), "câu thường có trong bảng lặp cấu trúc, đối: " + s);
  const ve = vePhay(s), dau = ve.map((v) => tieng(v)[0].toLowerCase());
  assert.equal(new Set(dau).size, dau.length, "câu thường có hai vế mở đầu như nhau: " + s);
});
const loaiCau = (s) => (cauDoi(s) ? "đối" : cauLap(s) ? "lặp" : THUONG.includes(s) ? "thường" : assert.fail("câu chưa có trong bảng: " + s));
// câu đối: vế đối chỉnh với vế ra thì cùng số tiếng, lặp chữ ở cùng vị trí như vế ra, chữ phủ định ở cùng vị trí
const PHU_DINH = new Set(["không", "chẳng", "chả", "chưa"]);
const doiChinh = (ra, doi) => {
  const a = tieng(ra).map((x) => x.toLowerCase()), b = tieng(doi).map((x) => x.toLowerCase());
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if ((a[i] === a[j]) !== (b[i] === b[j])) return false;
  return a.every((x, i) => PHU_DINH.has(x) === PHU_DINH.has(b[i]) && (PHU_DINH.has(x) || x !== b[i]));
};

/* ---------- tiếng Việt: phá vỡ quy tắc ngôn ngữ thông thường ---------- */
// cụm kết hợp khác lẽ thường (có chủ ý) trong các câu ví dụ
const KET_HOP = { "Chiều nay, gió thổi xanh cả con đường làng.": "thổi xanh", "Bà ngồi bên hiên, gom cả một buổi chiều vào trong mắt.": "gom cả một buổi chiều",
  "Tiếng chuông chùa ngân xa, mỏng như sương.": "mỏng như sương", "Sáng mùa đông, cái lạnh len vào từng tiếng rao.": "cái lạnh len vào từng tiếng rao",
  "Cả xóm thơm lừng mùi lúa mới, thơm đến tận giấc ngủ của bọn trẻ.": "thơm đến tận giấc ngủ", "Tiếng ve rơi đầy sân trường.": "Tiếng ve rơi",
  "Nắng thắp vàng những mái ngói cũ.": "thắp vàng", "Cánh diều kéo cả bầu trời xuống thấp, sát những mái nhà.": "kéo cả bầu trời xuống thấp",
  "Chiều về, khói bếp vẽ những sợi nhớ lên mái nhà.": "vẽ những sợi nhớ", "Mùa thu đi qua, để lại trên cành một tiếng chim gầy.": "tiếng chim gầy",
  "Nắng giòn tan trên những mái ngói đỏ.": "Nắng giòn tan", "Cánh đồng sau mưa xanh đến nao lòng người đi xa.": "xanh đến nao lòng",
  "Sáng sớm, bé ra vườn hái mấy tiếng chim về cho bà.": "hái mấy tiếng chim" };
// cách kết hợp quen thuộc của từ đứng đầu cụm khác lẽ thường (câu hỏi «… thường đi với từ ngữ chỉ gì?»)
const THUONG_DI = { "hái": "Hoa, quả, lá cây" };
Object.entries(KET_HOP).forEach(([c, k]) => assert.ok(c.includes(k), `câu «${c}» có cụm «${k}»`));
// câu nói theo lối thường (lựa chọn sai của các câu nhận ra cách nói khác lẽ thường, sáo mòn)
const NOI_THUONG = ["Chiều nay, gió thổi mạnh trên con đường làng.", "Chiều nay, gió thổi bay mấy chiếc lá khô.", "Chiều nay, gió thổi từ cánh đồng vào làng.",
  "Sáng mùa đông, sương giăng trắng xoá khắp nơi.", "Sáng mùa đông, trời rất lạnh và có nhiều sương.", "Sáng mùa đông, mọi người mặc áo ấm ra đường.",
  "Cánh đồng sau mưa có một màu xanh lá cây rất đậm và rất tươi.", "Sau cơn mưa, cánh đồng rất xanh và rất rộng.", "Cánh đồng sau mưa xanh hơn so với trước mưa."];
// đảo ngữ: từ chỉ đặc điểm đứng đầu câu, ngay sau là cụm danh từ mở đầu bằng «một», «những»; trật tự thường: cụm danh từ đứng trước
const DAC_DIEM = ["mênh mông", "xanh ngắt", "lặng lẽ"];
const daoNgu = (s) => { const t = thuong(s); const d = DAC_DIEM.find((x) => t.startsWith(x + " ")); return d && /^(một|những) /.test(t.slice(d.length + 1)) ? d : null; };
const tratTuThuong = (s) => { const d = daoNgu(s); const t = tieng(s), n = d.split(" ").length; return t.slice(n).join(" ").replace(/^./, (c) => c.toUpperCase()) + " " + t.slice(0, n).join(" ").toLowerCase(); };
// nét nghĩa mới: «rất» đứng trước một danh từ thay vì từ chỉ đặc điểm
const DANH_TU = ["Tết"];
const nghiaMoi = (s) => DANH_TU.find((d) => new RegExp("rất " + d + "([^\\p{L}]|$)", "u").test(s)) || null;
// nét nghĩa mới của một từ chỉ hoạt động dùng cho sự vật khác lẽ thường: nghĩa vốn có (một lựa chọn sai) và nghĩa trong câu (đáp án)
const NGHIA_MOI = { "Gió bấc mài mỏng những chiếc lá cuối mùa.": { tu: "mài", von: "Cọ xát vào đá cho sắc, cho nhẵn", moi: "Làm cho mỏng dần, khô dần đi theo ngày tháng" } };
// dấu hai chấm: thường báo hiệu lời dẫn trực tiếp (sau từ nói năng), phần liệt kê (từ hai dấu phẩy), phần giải thích; dùng theo cách mới khi
// không thuộc các trường hợp ấy
const NOI_NANG = /(dặn|nói|hỏi|bảo|kể|rằng)$/;
const haiChamMoi = (s) => { const i = s.indexOf(":"); if (i < 0) return false; const truoc = s.slice(0, i).trim(), sau = s.slice(i + 1); return !NOI_NANG.test(truoc) && !/«/.test(sau) && (sau.match(/,/g) || []).length < 2; };
// tách câu: dấu chấm tách một cụm ngắn (không có chủ ngữ – vị ngữ) ra thành câu riêng để nhấn mạnh; TACH_CAU: câu đã tách → câu ghép lại (vẫn là
// một câu đúng); CAU_TRON: phần sau dấu chấm là một câu trọn vẹn (có chủ ngữ, vị ngữ), hai câu nối tiếp nhau thì không phải tách câu
const TACH_CAU = { "Ông vẫn ngồi chờ trước ngõ. Một mình.": "Ông vẫn ngồi chờ trước ngõ một mình." }, CAU_TRON = ["Trời đã tối"];
const tachCau = (s) => { const m = /^([^.]+)\. ([^.]+)\.$/.exec(s); if (!m || CAU_TRON.includes(m[2])) return false; assert.ok(TACH_CAU[s], "câu tách chưa có trong bảng: " + s);
  assert.equal(TACH_CAU[s], m[1] + " " + m[2].charAt(0).toLowerCase() + m[2].slice(1) + ".", "ghép lại thành một câu: " + s); return tieng(m[2]).length <= 3; };
// lỗi kết hợp: hai nhận xét trái nghĩa cùng nói về một sự vật («vừa rất X vừa rất Y»)
const tuMauThuan = (s) => { const m = /vừa rất (\S+) vừa rất (\S+?)[.,]/.exec(s); return !!m && traiNghia(m[1], m[2]); };

/* ---------- đáp án tính lại bằng code ---------- */
const CHECKS = [
  // Bài 6: «Truyện Kiều», «Văn tế thập loại chúng sinh», thơ chữ Hán
  { has: "Theo lời người láng giềng, Thuý Kiều đã gặp chuyện gì", right: (q) => coTrong("vuon-thuy", "Hỏi nàng nàng đã bán mình chuộc cha") && motLuaChon(q, /bán mình/) },
  { has: "Hoa đào năm ngoái còn cười gió đông» gợi điều gì", right: (q) => coTrong("vuon-thuy", "Hoa đào năm ngoái còn cười gió đông") && coTrong("vuon-thuy", "Trước sau nào thấy bóng người") && motLuaChon(q, /người xưa vắng bóng/) },
  { has: "Xét cách Nguyễn Du miêu tả cảnh và người", right: (q) => { const dt = dongTho("vuon-thuy");
    return q.o.map((o) => (/qua cái nhìn và tâm trạng/.test(o) ? /quạnh quẽ/.test(doan("vuon-thuy")) && /lặng ngắt như tờ/.test(doan("vuon-thuy")) && /Nhìn phong cảnh cũ/.test(doan("vuon-thuy"))
      : /Bốn câu cùng mở đầu bằng «Hỏi…»/.test(o) ? dt.filter((l) => /^Hỏi /.test(l)).length === 4 : /lời đối thoại trực tiếp/.test(o) ? dt.some((l) => /^–/.test(l))
        : /vẫn bình thản/.test(o) ? !/rụng rời/.test(dt[dt.length - 1]) : null)); } },
  { has: "người được nhà thơ trông thấy từ đâu tới", right: (q) => { assert.ok(phan("ngau-hung-5", "Phiên âm")[3].includes("Thăng Long thành lí lai")); return motLuaChon(q, /^Từ thành Thăng Long$/); } },
  { has: "Tị nhân đãn mịch đạo bàng tẩu", right: (q) => coTrong("ngau-hung-5", "Tị nhân đãn mịch đạo bàng tẩu") && coTrong("ngau-hung-5", "lảng tránh") && motLuaChon(q, /tủi hổ/) },
  { has: "cái nhìn của Nguyễn Du đối với con người", right: (q) => { const t = doan("ngau-hung-5");
    return q.o.map((o) => (/vô danh bên đường/.test(o) ? /Hữu nhất nhân/.test(t) && /vệ đường/.test(t) : /lương khả ai/.test(o) ? /lương khả ai/.test(t) && /thật đáng thương/.test(t)
      : /phồn hoa, giàu có/.test(o) ? /phồn hoa|giàu có/.test(t) : /áo rách, nón tả tơi, sắc mặt xám như tro/.test(o) ? /áo rách, nón tả tơi, sắc mặt xám như tro/.test(t) : null)); } },
  { has: "gia đình Thuý Kiều bị bắt bớ là do đâu", right: (q) => coTrong("gia-bien", "Phải tên xưng xuất là thằng bán tơ") && coTrong("gia-bien", "xưng xuất: khai ra") && motLuaChon(q, /bán tơ/) },
  { has: "Một ngày lạ thói sai nha, / Làm cho khốc hại chẳng qua vì tiền", right: (q) => coTrong("gia-bien", "Làm cho khốc hại chẳng qua vì tiền") && motLuaChon(q, /tố cáo/) },
  { has: "Bàn về bút pháp miêu tả bọn sai nha", right: (q) => { const t = doan("gia-bien");
    return q.o.map((o) => (/tả tỉ mỉ từng người/.test(o) ? !/Người nách thước, kẻ tay đao/.test(t) : /«Đầu trâu mặt ngựa», «ruồi xanh»/.test(o) ? /Đầu trâu mặt ngựa/.test(t) && /ruồi xanh/.test(t)
      : /«ào ào»/.test(o) ? /ào ào như sôi/.test(t) : /chỉ được khắc hoạ qua lời nói/.test(o) ? dongTho("gia-bien").some((l) => /«|“/.test(l)) : null)); } },
  { has: "nghe thấy những âm thanh nào của đêm thu", right: (q) => { assert.ok(/hàn trùng/.test(phan("thu-da-1", "Phiên âm")[1]) && /thu thanh/.test(phan("thu-da-1", "Phiên âm")[2]));
    return coTrong("thu-da-1", "tiếng côn trùng") && coTrong("thu-da-1", "Tiếng thu muôn dặm giục lá rơi") && motLuaChon(q, /côn trùng/); } },
  { has: "Hai câu cuối cho thấy nhà thơ thương xót ai nhất", right: (q) => { assert.ok(/quyện du khách/.test(phan("thu-da-1", "Phiên âm")[6]) && /ngoạ bệnh/.test(phan("thu-da-1", "Phiên âm")[7]));
    return coTrong("thu-da-1", "Đáng thương nhất là người khách mỏi mệt") && motLuaChon(q, /^Chính mình/); } },
  { has: "mỗi nhận xét sau về bài «Thu dạ» đúng hay sai", right: (q) => { const pa = phan("thu-da-1", "Phiên âm"), w = pa.map((l) => tieng(l).map((x) => x.toLowerCase()));
    return q.o.map((o) => (/thất ngôn bát cú/.test(o) ? theTho(pa) === "Thất ngôn bát cú Đường luật" && [1, 2, 4, 6, 8].every((k) => thanh(w[k - 1][6]) === "B")
      : /tươi vui, rộn rã/.test(o) ? !/buồn/.test(phan("thu-da-1", "Dịch nghĩa").join(" "))
        : /Hai câu 3, 4 sóng đôi/.test(o) ? w[2].slice(0, 4).join(" ") === "vạn lí thu thanh" && w[3].slice(0, 4).join(" ") === "nhất thiên hàn sắc" && w[2].slice(4).join(" ") === "thôi lạc diệp" && w[3].slice(4).join(" ") === "tảo phù vân"
          : /«bạch phát» \(tóc bạc\) đối với «thanh sơn»/.test(o) ? w[4].slice(2, 4).join(" ") === "bạch phát" && w[5].slice(2, 4).join(" ") === "thanh sơn" : null)); } },
  { has: "Đoạn trích được viết theo thể thơ nào", right: () => theThoNom("chieu-hon") },
  { has: "Hình ảnh «mạng người như rác» nói lên điều gì", right: (q) => coTrong("chieu-hon", "Buổi chiến trận mạng người như rác") && motLuaChon(q, /coi rẻ/) },
  { has: "như một biểu hiện của tấm lòng Nguyễn Du", right: (q) => { const dt = dongTho("chieu-hon");
    return q.o.map((o) => (/giàu sang, quyền quý/.test(o) ? /giàu sang|quyền quý/.test(doan("chieu-hon")) : /«Cũng có kẻ…»/.test(o) ? dt.filter((l) => /^Cũng có kẻ /.test(l)).length >= 2
      : /«Nước khe cơm ống», «Dãi dầu nghìn dặm»/.test(o) ? dt.some((l) => /^Nước khe cơm ống/.test(l)) && dt.some((l) => /^Dãi dầu nghìn dặm/.test(l)) && dt.some((l) => /khoá lính/.test(l))
        : /Tiếng oan văng vẳng tối trời càng thương/.test(o) ? dt.some((l) => /càng thương\.$/.test(l)) : null)); } },
  { has: "những loài hoa nào báo hiệu mùa thu", right: (q) => { assert.ok(/^Lô hoa sơ bạch, cúc sơ hoàng/.test(phan("ngau-hung-2", "Phiên âm")[0])); return coTrong("ngau-hung-2", "Hoa lau vừa trắng, hoa cúc vừa vàng") && motLuaChon(q, /^Hoa lau và hoa cúc$/); } },
  { has: "Thiên lí hương tâm dạ cộng trường» cho biết", right: (q) => coTrong("ngau-hung-2", "lòng nhớ quê") && motLuaChon(q, /^Nhớ quê nhà/) },
  { has: "Lục âm trùng điệp bất di quang»?", right: (q) => coTrong("ngau-hung-2", "chẳng để lọt chút ánh sáng nào") && coTrong("ngau-hung-2", "trông vầng trăng sáng") && motLuaChon(q, /che kín/) },
  // Bài 7: kí
  { has: "Người viết về quê vào lúc nào", right: (q) => coTrong("dong-sau-gat", "Tôi về quê đúng hôm làng gặt xong thửa ruộng cuối cùng") && motLuaChon(q, /gặt xong/) },
  { has: "quê không chỉ là một nơi, quê còn là một mùa", right: (q) => coTrong("dong-sau-gat", "quê không chỉ là một nơi, quê còn là một mùa") && motLuaChon(q, /suy ngẫm/i) },
  { has: "Xét những nét của tuỳ bút trong đoạn văn", right: (q) => { assert.equal(KI["dong-sau-gat"], "tuỳ bút"); const t = doan("dong-sau-gat");
    return q.o.map((o) => (/điểm tựa/.test(o) ? /Rơm phơi/.test(t) && /đá bóng/.test(t) && /Đi xa rồi tôi mới hiểu/.test(t) : /cốt truyện li kì/.test(o) ? false
      : /Cái tôi của người viết/.test(o) ? /Tôi không nghĩ thế/.test(t) : /theo giờ giấc của một ngày/.test(o) ? /sáng sớm|buổi sáng|buổi trưa|buổi chiều|chiều tối|ban đêm/.test(t) : null)); } },
  { has: "ông Toàn đã cắt tóc dưới gốc sấu bao nhiêu năm", right: (q) => { const [sinh, batDau, gap] = nam("cat-toc"); assert.deepEqual([sinh, batDau, gap], [1950, 1979, 2023]);
    assert.equal(gap - batDau, 44); coTrong("cat-toc", "bốn mươi tư năm"); return motLuaChon(q, /^Bốn mươi tư năm$/); } },
  { has: "điều người viết đoán định, không phải điều tận mắt thấy hay được ông Toàn kể lại", right: (q) => { q.o.forEach((o) => assert.ok(laCauCua("cat-toc", o), "lựa chọn phải là câu của đoạn văn: " + o)); return motLuaChonF(q, (o) => DOAN_DINH.test(o)); } },
  { has: "Xét sự kết hợp giữa ghi chép và tưởng tượng trong đoạn truyện kí", right: (q) => { const t = doan("cat-toc");
    return q.o.map((o) => (/^Năm sinh, năm bắt đầu làm nghề/.test(o) ? nam("cat-toc").length >= 2 && /hòm gỗ/.test(t) : /trở thành truyện hư cấu/.test(o) ? false
      : /Phần người viết đoán ý ông Toàn được đặt ngay đầu/.test(o) ? (() => { const cv = cauVan2("cat-toc"), i = cv.findIndex((c) => DOAN_DINH.test(c)), j = cv.findIndex((c) => /\b(19|20)\d\d\b/.test(c)); assert.ok(i >= 0 && j >= 0); return i < j; })() : /đoán định giúp người đọc/.test(o) ? /tôi đoán/.test(t) : null)); } },
  { has: "Bà Ba bán những loại xôi nào", right: (q) => motLuaChonF(q, (o) => o.split(", ").every((x) => doan("ganh-xoi").toLowerCase().includes(x.toLowerCase()))) },
  { has: "bà Ba gói sẵn xôi cho những đứa chạy tới khi trống sắp điểm", right: (q) => coTrong("ganh-xoi", "Bà thuộc giờ vào học của lũ học trò") && coTrong("ganh-xoi", "bà đã gói sẵn") && motLuaChon(q, /chu đáo/) },
  { has: "Nhận xét về đoạn tản văn «Gánh xôi góc ngã tư»", right: (q) => { assert.equal(KI["ganh-xoi"], "tản văn"); const t = doan("ganh-xoi");
    return q.o.map((o) => (/không hề bộc lộ tình cảm/.test(o) ? !/tôi tin/.test(t) : /quên tiền/.test(o) ? /quên tiền/.test(t) && /Mai trả cũng được/.test(t)
      : /lấn át hẳn/.test(o) ? cauVan2("ganh-xoi").filter((c) => /[Tt]hành phố|toà nhà|cửa hàng/.test(c)).length > cauVan2("ganh-xoi").length / 2 : /nốt lặng/.test(o) ? /nốt lặng giữa bản nhạc vội vàng/.test(t) : null)); } },
  { has: "Cô Thu mở lớp học chữ miễn phí vào năm nào", right: (q) => { coTrong("lop-hoc-chu", "nghỉ hưu năm 2015"); coTrong("lop-hoc-chu", "Mùa thu năm sau"); return motLuaChon(q, new RegExp("^Năm " + (2015 + 1) + "$")); } },
  { has: "soi đèn pin đi bộ hơn hai cây số đến lớp", right: (q) => coTrong("lop-hoc-chu", "tối nào cũng soi đèn pin đi bộ hơn hai cây số đến lớp") && coTrong("lop-hoc-chu", "suốt hai năm chưa vắng buổi nào") && motLuaChon(q, /kiên trì/) },
  { has: "Bàn về tính chất truyện kí của đoạn văn", right: (q) => { const t = doan("lop-hoc-chu");
    return q.o.map((o) => (/là điều bà cụ đã kể lại/.test(o) ? !/Tôi không biết bà đã chờ/.test(t) : /tuỳ ý thay đổi số liệu/.test(o) ? false
      : /Các mốc năm 2015, 2025/.test(o) ? nam("lop-hoc-chu").includes(2015) && nam("lop-hoc-chu").includes(2025) : /Lời cô Thu được dẫn trực tiếp/.test(o) ? /Cô Thu bảo: «/.test(t) : null)); } },
  { has: "người viết thấy gì ở phía xa", right: (q) => coTrong("san-thuong", "Phía xa, mấy chiếc cần cẩu đứng im") && motLuaChon(q, /cần cẩu/) },
  { has: "như có ai đang lần một tràng hạt dài", right: (q) => coTrong("san-thuong", "đèn đường bật lên từng chuỗi, như có ai đang lần một tràng hạt dài") && motLuaChon(q, /lần lượt sáng lên/) },
  { has: "Xét đoạn tuỳ bút «Chiều trên sân thượng»", right: (q) => { assert.equal(KI["san-thuong"], "tuỳ bút"); const t = doan("san-thuong");
    return q.o.map((o) => (/mở đường cho những suy ngẫm/.test(o) ? /Tôi hay tự hỏi/.test(t) : /của nhiều người/.test(o) ? /Ta sống sát vách nhau/.test(t) : /giàu liên tưởng/.test(o) ? /như một tấm bản đồ đang thở/.test(t) && /giống những con cò khổng lồ/.test(t)
      : /cao trào/.test(o) ? false : null)); } },
  { has: "Bếp cơm của bà Mến ra đời vào năm nào", right: (q) => { const n = nam("bep-com"); assert.deepEqual(n, [1958, 2010]); coTrong("bep-com", "Con khỏi bệnh, bà cùng mấy người hàng xóm dựng một bếp cơm"); return motLuaChon(q, /^Năm 2010$/); } },
  { has: "Vì sao bà Mến dựng bếp cơm", right: (q) => coTrong("bep-com", "chỉ ăn bánh mì cầm hơi") && motLuaChon(q, /bánh mì/) },
  { has: "Tôi không biết anh đã nhịn đói… mình không đơn độc", right: (q) => { assert.ok(DOAN_DINH.test(doan("bep-com"))); return motLuaChon(q, /đoán định/); } },
  // Biện pháp tu từ lặp cấu trúc, biện pháp tu từ đối
  { has: "Câu nào dưới đây có biện pháp tu từ đối", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "đối") },
  { has: "Mỗi trang sách là một ô cửa", right: khuonLap },
  { has: "từ ngữ nào đối với «mây trắng»", right: (q) => { const b = cauDoi(q.q); const c = b.cap.find(([x]) => x === "mây trắng"); return "«" + c[1] + "»"; } },
  { has: "Biển cho ta con cá", right: (q) => { assert.ok(cauLap(trongNgoac(q))); return motLuaChon(q, /^Ngợi ca/); } },
  { has: "Lời nói nhẹ như gió", right: (q) => { assert.ok(cauDoi(trongNgoac(q)).tuongPhan); return motLuaChon(q, /trái ngược/); } },
  { has: "Nhà nghèo, lòng không nghèo", right: (q) => motLuaChonF(q, (o) => doiChinh("Nhà nghèo, lòng không nghèo", o)) },
  { has: "câu nào lặp lại một kiểu cấu trúc", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "lặp") },
  { has: "«người đi» đối với từ ngữ nào", right: (q) => { const b = cauDoi(q.q); return "«" + b.cap.find(([x]) => x.toLowerCase() === "người đi")[1] + "»"; } },
  { has: "Câu nào dưới đây có hai vế sóng đôi, đối nhau", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "đối") },
  { has: "Núi cao mây trắng phủ", right: (q) => { assert.ok(!cauDoi(trongNgoac(q)).tuongPhan); return motLuaChon(q, /cân xứng, hài hoà/); } },
  { has: "Có những ngày nắng như đổ lửa", right: (q) => { assert.ok(cauLap(trongNgoac(q))); return motLuaChon(q, /khắc nghiệt nối nhau/); } },
  { has: "Để nhấn mạnh tấm lòng của mẹ", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "lặp") },
  { has: "Ở đâu có người gặp nạn", right: khuonLap },
  { has: "Câu nào dưới đây có phép đối giữa hai vế", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "đối") },
  { has: "Chúng em hứa sẽ học thật chăm", right: khuonLap },
  { has: "Mỗi nhận xét sau về lặp cấu trúc và đối", right: (q) => q.o.map((o) => {
    const c = (/«([^»]+)»/.exec(o) || [])[1];
    if (/có hai vế sóng đôi, đối nhau/.test(o)) return loaiCau(c) === "đối";
    if (/có hai vế đối nhau, gợi sự tương phản/.test(o)) return loaiCau(c) === "đối" && cauDoi(c).tuongPhan;
    // điều sách nói (Tri thức ngữ văn Bài 6, Thực hành tiếng Việt): đối có trong câu thơ, câu văn; lặp cấu trúc nhấn mạnh nội dung, tạo nhịp điệu
    if (/chỉ dùng được trong thơ/.test(o)) return false;
    if (/chỉ làm câu văn dài thêm/.test(o)) return false;
    return null; }) },
  { has: "Sân trước cau gầy nghiêng bóng nắng", right: (q) => { const b = cauDoi(q.q); assert.ok(b.haiDong && !b.tuongPhan); return motLuaChon(q, /cân đối, hài hoà/); } },
  { has: "Muốn viết câu kết cho bài văn về thầy cô", right: (q) => motLuaChonF(q, (o) => loaiCau(o) === "lặp") },
  // Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường
  { has: "Câu văn nào dưới đây có cách kết hợp từ khác hẳn", right: (q) => { q.o.forEach((o) => assert.ok(KET_HOP[o] || NOI_THUONG.includes(o), "câu chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => !!KET_HOP[o]); } },
  { has: "Bà ngồi bên hiên, gom cả một buổi chiều", right: (q) => "«" + KET_HOP[trongNgoac(q)] + "»" },
  { has: "Câu thơ nào dưới đây dùng hình thức đảo ngữ", right: (q) => motLuaChonF(q, (o) => !!daoNgu(o)) },
  { has: "Tiếng chuông chùa ngân xa, mỏng như sương", right: (q) => { assert.equal(KET_HOP["Tiếng chuông chùa ngân xa, mỏng như sương."], "mỏng như sương"); return motLuaChon(q, /^Âm thanh nhẹ/); } },
  { has: "Gió bấc mài mỏng những chiếc lá cuối mùa", right: (q) => { const c = trongNgoac(q), n = NGHIA_MOI[c]; assert.ok(n && c.includes(" " + n.tu + " ") && q.q.includes("«" + n.tu + "»"));
    assert.ok(q.o.includes(n.von), "nghĩa vốn có của «" + n.tu + "» là một lựa chọn sai"); return n.moi; } },
  { has: "Bạn Lan muốn tả buổi sáng mùa đông", right: (q) => { q.o.forEach((o) => assert.ok(KET_HOP[o] || NOI_THUONG.includes(o), "câu chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => !!KET_HOP[o]); } },
  { has: "dùng với nét nghĩa mới, khác nghĩa vốn có", right: (q) => motLuaChonF(q, (o) => !!nghiaMoi(o)) },
  { has: "dùng dấu câu với một chức năng mới", right: (q) => motLuaChonF(q, (o) => haiChamMoi(o)) },
  { has: "Xanh ngắt những rặng tre đầu làng", right: (q) => { const c = trongNgoac(q), d = daoNgu(c); assert.equal(tratTuThuong(c), "Những rặng tre đầu làng xanh ngắt"); return "«" + tieng(c).slice(0, d.split(" ").length).join(" ") + "»"; } },
  { has: "thơm đến tận giấc ngủ", right: (q) => { assert.ok(KET_HOP[trongNgoac(q)]); return motLuaChon(q, /giấc mơ/); } },
  { has: "Việc đưa «Lặng lẽ» lên đầu câu", right: (q) => { const c = /câu «([^»]+)»/.exec(q.q)[1]; assert.equal(daoNgu(c), "lặng lẽ"); assert.ok(q.x.includes("«Một con đò lặng lẽ trôi giữa dòng»")); return motLuaChon(q, /im lìm, cô quạnh/); } },
  { has: "lỗi kết hợp từ, không tạo ra giá trị biểu đạt", right: (q) => { q.o.forEach((o) => assert.ok(KET_HOP[o] || tuMauThuan(o), "câu chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => tuMauThuan(o)); } },
  { has: "Chiều về, khói bếp vẽ những sợi nhớ", right: (q) => "«" + KET_HOP[trongNgoac(q)] + "»" },
  { has: "cố ý dùng dấu chấm tách một bộ phận ra thành câu riêng", right: (q) => motLuaChonF(q, (o) => tachCau(o)) },
  { has: "Theo cách nói quen thuộc, «hái» thường đi với", right: (q) => { const k = KET_HOP[trongNgoac(q)]; assert.ok(k && k.startsWith("hái "), "câu có cụm kết hợp khác lẽ thường với «hái»"); return THUONG_DI["hái"]; } },
  { has: "để lại trên cành một tiếng chim gầy", right: (q) => { const c = trongNgoac(q);
    return q.o.map((o) => (/«tiếng chim gầy» ghép từ chỉ âm thanh/.test(o) ? KET_HOP[c] === "tiếng chim gầy" : /mắc lỗi dùng từ/.test(o) ? tuMauThuan(c)
      : /hình thức đảo ngữ/.test(o) ? !!daoNgu(c) : /Mọi từ ngữ trong câu đều được dùng đúng/.test(o) ? !KET_HOP[c] : null)); } },
  { has: "Cách nói «nắng giòn tan»", right: (q) => { assert.equal(KET_HOP[/câu «([^»]+)»/.exec(q.q)[1]], "Nắng giòn tan"); return motLuaChon(q, /hanh, khô và sáng/); } },
  { has: "Cánh đồng sau mưa rất xanh", right: (q) => { q.o.forEach((o) => assert.ok(KET_HOP[o] || NOI_THUONG.includes(o), "câu chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => !!KET_HOP[o]); } },
];
let n = 0;
kho.filter((q) => q.type !== "essay").forEach((q) => {
  const cs = CHECKS.filter((c) => q.q.includes(c.has));
  assert.equal(cs.length, 1, `${ten.get(q)}: cần khớp đúng một mục kiểm tra, có ${cs.length}`);
  const c = cs[0], at = ten.get(q) + ": " + c.has, want = c.right(q);
  assert.equal(motCau(c.has), q);
  const got = q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) { assert.ok(want.every((w) => typeof w === "boolean"), at + ": chưa tính được ý nào " + JSON.stringify(want)); assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want)); }
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  n++;
});
assert.equal(n, CHECKS.length, "mỗi mục kiểm tra khớp một câu");
// chữ trích trong «» ở đề bài, lựa chọn của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ); câu thơ ngăn bằng « / », chỗ lược bằng «…»
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ");
  [q.q].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1)).filter((x) => tieng(x).length > 1)
    .forEach((x) => x.split(/ \/ |…/).map((y) => y.trim()).filter((y) => tieng(y).length > 1).forEach((y) => assert.ok(t.includes(y), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
});

/* ---------- ma trận, đoạn đọc, câu Viết, note ---------- */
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
// câu riêng của đề ngẫu nhiên chia theo ma trận (không có câu Viết riêng)
Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(rieng, t, l)), t === "Viết" ? [0, 0, 0] : v, `câu riêng đúng ma trận ở chủ đề ${t}`));
// hai chủ đề đọc hiểu theo tên Bài 6, 7 (mục lục của sách in năm 2026), đứng đầu ma trận; mỗi đề cố định và phần câu riêng hai đoạn mỗi chủ đề, đoạn 3 câu mức 1-2-3
const BAI = ["Nguyễn Du – “Những điều trông thấy mà đau đớn lòng”", "Ghi chép và tưởng tượng trong kí"];
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, BAI, "hai chủ đề đọc hiểu theo tên Bài 6, 7, đứng đầu ma trận");
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [2, 2, 2], t + ": ma trận [2, 2, 2]");
  [S.de1, S.de2, S.pool].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, `${id}, ${t}: hai đoạn`);
    ps.forEach((pp) => assert.deepEqual(qs.filter((q) => q.p === pp).map((q) => q.lv), [1, 2, 3], `${id}, ${t}, đoạn ${pp}: 3 câu mức 1-2-3`));
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở tiếng Việt, Viết");
// ngữ liệu Bài 6: mỗi đề cố định một đoạn «Truyện Kiều» và một bài thơ chữ Hán, phần câu riêng một đoạn «Văn tế thập loại chúng sinh» và một bài
// thơ chữ Hán; Bài 7: mỗi phần một tuỳ bút hay tản văn và một truyện kí
const loai = (id) => (HAN[id] ? "thơ chữ Hán" : NGUON[id] ? NGUON[id].tac : KI[id] ? (KI[id] === "truyện kí" ? "truyện kí" : "tuỳ bút, tản văn") : null);
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiDe = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))].map(loai).sort().join(" + ");
[S.de1, S.de2].forEach((id) => assert.equal(loaiDe(id, BAI[0]), "Truyện Kiều + thơ chữ Hán", id + ": Bài 6 có một đoạn «Truyện Kiều», một bài thơ chữ Hán"));
assert.equal(loaiDe(S.pool, BAI[0]), "Văn tế thập loại chúng sinh + thơ chữ Hán", "câu riêng: Bài 6 có một đoạn «Văn tế thập loại chúng sinh», một bài thơ chữ Hán");
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(loaiDe(id, BAI[1]), "truyện kí + tuỳ bút, tản văn", id + ": Bài 7 có một truyện kí, một tuỳ bút hay tản văn"));
assert.ok(Object.values(KI).includes("tuỳ bút") && Object.values(KI).includes("tản văn"), "kho có cả tuỳ bút và tản văn");
// không dùng văn bản đọc của sách (Bài 6, 7 Ngữ văn 11 tập hai, cả Thực hành đọc) và các bài thơ chữ Hán sách nhắc tên (Tác gia Nguyễn Du)
const VB_SACH = ["Trao duyên", "Độc Tiểu Thanh", "Chí khí anh hùng", "Mộng đắc thái liên", "Ai đã đặt tên cho dòng sông", "Và tôi vẫn muốn mẹ", "Cà Mau quê xứ", "Cây diêm cuối cùng",
  "Tạp thi", "Bát muộn", "My trung mạn hứng", "Độ Linh giang", "Ngẫu đắc", "Ninh Minh giang", "Thái Bình mại ca giả", "Quế Lâm Cù các", "Sở kiến hành", "Long Thành cầm giả ca"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
// tiếng Việt theo hai mục Thực hành tiếng Việt của Bài 6 (lặp cấu trúc, đối), Bài 7 (phá vỡ quy tắc ngôn ngữ thông thường); mỗi chủ đề từ 10 câu
const TV = ["Biện pháp tu từ lặp cấu trúc, biện pháp tu từ đối", "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường"];
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), TV, "chủ đề tiếng Việt theo hai mục Thực hành tiếng Việt Bài 6, 7");
TOPICS.filter((t) => t !== "Viết").forEach((t) => assert.ok(kho.filter((q) => q.topic === t && q.type !== "essay").length >= 10, t + ": từ 10 câu chấm tự động"));
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay") && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + q.q.slice(0, 50));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm: " + q.q.slice(0, 50));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25");
  assert.ok(/khoảng 600 chữ/.test(q.q), "câu Viết khoảng 600 chữ: " + q.q.slice(0, 50));
  assert.ok(/^Dàn ý gợi ý:/.test(q.x) && q.x.length > 400, "câu Viết có dàn ý gợi ý: " + q.q.slice(0, 50));
});
// hai kiểu bài Viết: Bài 6 văn bản thuyết minh về một tác phẩm văn học, Bài 7 văn bản thuyết minh về một sự vật, hiện tượng trong đời sống xã hội
const KIEU = [[6, /thuyết minh .*về một tác phẩm văn học/], [7, /thuyết minh .*giới thiệu hiện tượng/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.deepEqual([S.de1, S.de2].map((id) => KIEU.find(([, re]) => re.test(viet.find((q) => q.src === id).q))[0]), [6, 7], "câu Viết của hai đề cố định: Bài 6, Bài 7");
// không trùng đề tài gợi ý, bài tham khảo của sách (Bài 7, mục Viết) và vấn đề nghị luận các kho khác đã dùng
["miệt thị", "thần tượng", "phượt", "lễ hội", "video ngắn", "tình nguyện", "Truyện Kiều"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.includes(k), "đề Viết trùng đề tài đã dùng: " + k)));
// note (X86): một đến ba câu, phạm vi, nhắc Bài 8 và kiểu bài viết khác; không ghi số câu từng mức, chữ «ma trận», «cấu trúc đề», câu về đề chung
// của Sở (lớp 11 không thuộc Thông tư 89/2026), «Có lời giải từng câu» (UX24)
[d1, d2, p].forEach((b) => {
  assert.ok(/^Ngữ văn 11 tập hai, Bài 6–7/.test(b.note) && /Bài 8/.test(b.note) && /kiểu bài viết khác/.test(b.note) && /xem đề cương của trường/.test(b.note), b.id + ": note ghi phạm vi, nhắc Bài 8, kiểu bài viết khác");
  assert.ok(b.note.split(/(?<=[.!?])\s+/).length <= 3, b.id + ": note một đến ba câu");
  assert.ok(!/mức Biết|ma trận|cấu trúc đề|Sở GD&ĐT|Có lời giải từng câu|người soạn/.test(b.note), b.id + ": note không có chữ dặn người làm đề (X86)");
});
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "gk2-l11");
  assert.ok(k, "có kì thi gk2-l11");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "gk2-l11 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–7\./.test(k.scope), "phạm vi của gk2-l11 ghi Ngữ văn Bài 6–7");
}
// không viết theo đơn vị hành chính cũ
kho.forEach((q) => assert.ok(!/(^|[^\p{L}])huyện([^\p{L}]|$)|63 tỉnh/u.test([q.q, q.x].concat(q.o || [], q.p ? [PSG[q.p].text] : []).join(" ")), "đơn vị hành chính cũ: " + ten.get(q)));

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 6, "mỗi kho ít nhất 6 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.equal(Math.max(...Object.values(kieu)), 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|câu) (thứ|số) (nhất|hai|ba|tư|\d)|phương án [A-D]\b/.test(q.x), "lời giải nhắc vị trí của ý: " + ten.get(q)));
const mc = kho.filter((q) => q.type === "mc");
mc.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length));
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  const dau = q.o.map((o) => tieng(o)[0]);
  assert.ok(!(dau[1] === dau[2] && dau[2] === dau[3] && dau[0] !== dau[1]), "ba lựa chọn sai cùng mở đầu bằng một chữ mà đáp án không có: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại, cả hai loại cộng lại không ít hơn một phần sáu
const hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const daiNgan = (qs) => [qs.filter((q) => hon(q, (a, b) => a > b)).length, qs.filter((q) => hon(q, (a, b) => a < b)).length];
const [dai, ngan] = daiNgan(mc);
assert.ok(dai <= mc.length / 3 && ngan <= mc.length / 3, `đáp án là lựa chọn dài nhất ở ${dai}, ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn`);
assert.ok(dai + ngan >= mc.length / 6, `đáp án là lựa chọn dài nhất hay ngắn nhất ở dưới một phần sáu (${dai + ngan}/${mc.length}) số câu nhiều lựa chọn`);
[S.de1, S.de2, S.pool].forEach((id) => { const qs = mc.filter((q) => q.src === id), [a, b] = daiNgan(qs); assert.ok(a <= qs.length / 3 && b <= qs.length / 3 && a + b >= qs.length / 6, `${id}: đáp án dài nhất ${a}, ngắn nhất ${b}/${qs.length}`); });
// nhãn chủ đề hiện trên câu: đáp án không là lựa chọn duy nhất có chữ của nhãn (Rút ra N6)
const khongDau0 = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
mc.forEach((q) => {
  const w = khongDau0(q.topic).split(/[^a-z0-9]+/).filter((x) => x.length > 1), cap = [];
  for (let i = 0; i + 1 < w.length; i++) cap.push(w[i] + " " + w[i + 1]);
  cap.forEach((c) => { const co = q.o.map((o) => " " + khongDau0(o).replace(/[^a-z0-9]+/g, " ") + " ").map((o) => o.includes(" " + c + " ")); assert.ok(!(co[0] && co.filter(Boolean).length === 1), `chỉ đáp án có chữ «${c}» của nhãn chủ đề: ${ten.get(q)}`); });
});

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8) ---------- */
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "11-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => demLv(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, t + ": rút hai đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "400 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó (Rút ra N12)
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});
// đề “Ôn chủ đề” (Phiên UX14): chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc đi trọn (nhiều nhất một đoạn lấy một phần)
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank([d1, d2, p], t, { id: "chu-de", title: t });
  const co = kho.filter((q) => q.topic === t && q.type !== "essay").length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: kho có ${co} câu`);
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
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề. Đáp án
   tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai, bỏ chuỗi 3 từ chung
   ở CUM_CHUNG khi đáp án dài hơn 3 từ), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc
   (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const CUM_CHUNG = new Set([]);
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "), c3 = cum(q.o[0]);
    return [...new Set(c3.length > 1 ? c3.filter((c) => !CUM_CHUNG.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van11-gk2-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a) return;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(b.p && b.p !== a.p ? [PSG[b.p].title + " " + PSG[b.p].text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const lo = doLo(kho, (q) => ten.get(q), LOI_DAN);
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + lo.map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
// đã xem tay: chuỗi chung, câu kia không cho biết đáp án (lựa chọn sai, đoạn đọc khác nói chuyện khác)
const DA_XEM = [];
assert.deepEqual(lo, DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = motCau("Theo lời người láng giềng, Thuý Kiều đã gặp chuyện gì"), b = motCau("người viết thấy gì ở phía xa");
  const gia = Object.assign({}, b, { x: b.x + " Như Thuý Kiều đã bán mình để chuộc cha." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: bán mình để"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 10, 12: đề bài không gần trùng, đoạn đọc không dùng lại câu văn, câu thơ ---------- */
{
  const khac = BANKS.filter((b) => /^(9|10|12)-van\.js$/.test(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  assert.ok(khac.some((x) => /^van9-/.test(x.id)) && khac.some((x) => /^van10-/.test(x.id)) && khac.some((x) => /^van12-/.test(x.id)), "có kho Ngữ văn 9, 10, 12");
  // gần trùng (Rút ra N25; như tests/van10-gk2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "dưới đây", "đoạn trích", "đoạn văn", "người viết", "thất ngôn bát cú đường luật", "thất ngôn tứ tuyệt đường luật",
    "song thất lục bát", "lục bát", "thơ tự do", "được viết theo", "thể thơ", "phiên âm", "dịch nghĩa", "biện pháp tu từ", "lặp cấu trúc", "đảo ngữ", "truyện kí", "tuỳ bút", "tản văn"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * tatCa.length)); };
  const gan = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Ngữ văn 9, 10, 12");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn, câu thơ của kho Ngữ văn 9, 10, 12: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Nguyễn Du", "Thuý Kiều", "Thuý Vân", "Kim Trọng", "Vương Quan", "Liêu Dương", "Thăng Long", "Hà Nội", "Đặng Văn Toàn", "Lê Thị Thu", "Trần Thị Mến",
  "Truyện Kiều", "Văn tế thập loại chúng sinh", "Văn chiêu hồn", "Nam trung tạp ngâm", "Thanh Hiên thi tập", "Quế Giang"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, thể kí, khái niệm của Tri thức
// ngữ văn Bài 6–7, các yếu tố có thể lồng ghép trong văn bản thuyết minh): thay bằng dấu ngăn trước khi so
const TU_CHUNG = ["người soạn viết theo lối", "dịch nghĩa: người soạn", "người soạn dịch nghĩa", "thơ chữ Hán của Nguyễn Du", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây",
  "có tác dụng gì", "Những điều trông thấy mà đau đớn lòng", "Ghi chép và tưởng tượng trong kí", "Biện pháp tu từ lặp cấu trúc, biện pháp tu từ đối",
  "Một số hiện tượng phá vỡ những quy tắc ngôn ngữ thông thường", "phá vỡ quy tắc ngôn ngữ thông thường", "biện pháp tu từ", "lặp cấu trúc", "phép đối",
  "đảo ngữ", "Thất ngôn bát cú Đường luật", "Thất ngôn tứ tuyệt Đường luật", "song thất lục bát", "tuỳ bút", "tản văn", "truyện kí",
  "miêu tả, tự sự, biểu cảm", "văn bản thuyết minh", "bài văn thuyết minh"];
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
// tra nhanh chuỗi k từ: băm mọi chuỗi k từ của chữ đã chuẩn hoá (một lần cho mỗi chữ, mỗi k), chỉ so thật (includes) khi băm có
const traChu = (() => {
  const bam = (w, k) => {
    const A = new Uint32Array(w.length), B = new Uint32Array(w.length), m = Math.max(0, w.length - k + 1), H = new Float64Array(m);
    for (let i = 0; i < w.length; i++) { let a = 0x811c9dc5, b = 0x1b873593; const t = w[i]; for (let j = 0; j < t.length; j++) { const x = t.charCodeAt(j); a = Math.imul(a ^ x, 0x01000193); b = Math.imul(b ^ x, 0x5bd1e995); } A[i] = a; B[i] = b; }
    for (let i = 0; i < m; i++) { let a = 0x9e3779b9, b = 0x85ebca6b; for (let j = i; j < i + k; j++) { a = Math.imul(a ^ A[j], 0x01000193); b = Math.imul(b ^ B[j], 0x5bd1e995); } H[i] = (a >>> 0) * 2097152 + (b >>> 11); }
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
  // các đoạn thơ, bài thơ không có trong sách nào ở OnUp-Book (tìm câu thơ đặc trưng sau khi bỏ dấu)
  const tho = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Hữu nhất nhân yên lương khả ai", "Phồn tinh lịch lịch lộ như ngân", "Lô hoa sơ bạch, cúc sơ hoàng", "Đầy vườn cỏ mọc lau thưa", "Song trăng quạnh quẽ vách mưa rã rời",
    "Hỏi nàng nàng đã bán mình chuộc cha", "Người nách thước, kẻ tay đao", "Một ngày lạ thói sai nha", "Cũng có kẻ mắc vào khoá lính", "Buổi chiến trận mạng người như rác"]
    .forEach((c) => assert.ok(!tho.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van11-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN11 GK2 OK");
