// Kiểm tra ngân hàng Ngữ văn 10 giữa kì II của Phiên N10-gk2-van (data/banks/10-van.js, van10-gk2-*), theo mẫu tests/van12-gk2.js
// (cách dò lộ, so sách, so kho khác như tests/van8-gk2.js, tests/soat-nhap.js). Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên; số câu,
// số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7 của kho lớp 10 (đoạn “Chung của các phiên lớp 10” của docs/KE-HOACH-NOI-DUNG.md).
// Đọc lại bằng code:
// – thơ chữ Hán: phiên âm đối chiếu từng chữ với nguyên văn chữ Hán ghi ở HAN (âm Hán Việt ở AM), thể thơ tính từ số câu, số chữ, vần bằng
//   ở cuối các câu chẵn, dịch nghĩa đủ ý từng cặp câu (Y); thơ Nôm: số tiếng từng câu (câu sáu chữ xen câu bảy chữ của «Quốc âm thi tập»);
// – hai bài chiếu năm 1429: mỗi cụm của nguyên văn chữ Hán (chép từ Đại Việt sử ký toàn thư, HAN_CHIEU) có lời dịch tương ứng trong đoạn đọc;
// – đoạn truyện: ngôi kể tính từ đại từ của người kể trong lời kể (bỏ lời nhân vật sau dấu gạch đầu dòng và chữ trong «»), câu hỏi người kể
//   khớp ngôi kể ấy; lời nhân vật, ý nghĩ của nhân vật, lời bình luận tách theo dòng của đoạn đọc;
// – tiếng Việt: từ Hán Việt và từ thuần Việt (HV_TU, THUAN), nghĩa yếu tố «hữu» (HUU), nghĩa từ (NGHIA), cách dùng đúng, sai (DUNG_SAI);
//   bộ phận chêm xen tìm bằng code (giữa hai dấu gạch ngang, trong ngoặc đơn, sau dấu gạch ngang ở cuối câu; dấu phẩy: bảng); chuỗi liệt kê
//   (LK_BANG: các vế có trong câu, đúng thứ tự, ngăn bằng dấu phẩy hoặc «và»), vị trí của chuỗi, dấu ba chấm, vế không cùng loại;
// rồi CHECKS tính lại đáp án từng câu (mỗi câu chấm tự động khớp đúng một mục). Kiểm tra ma trận (hai chủ đề đọc hiểu theo tên Bài 6, 7, mỗi
// chủ đề [2, 2, 2], mỗi đề cố định và phần câu riêng hai đoạn 3 câu mức 1-2-3 mỗi bài; ba chủ đề tiếng Việt theo Thực hành tiếng Việt Bài 6, 7,
// chủ đề nào cũng từ 10 câu chấm tự động; Viết chỉ có tự luận, đủ hai kiểu bài Viết của Bài 6, 7), ngữ liệu (không dùng văn bản của sách;
// thơ chữ Hán, thơ Nôm, văn chính luận trung đại đều có), note, lịch thi, dạng câu (ít nhất 6 câu đúng/sai 4 ý không lặp kiểu Đ/S), lựa chọn
// (đáp án không dài hơn hẳn, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba và cộng lại không dưới một phần sáu số câu nhiều lựa
// chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề), đề bài không trùng, rút thử (đúng ma trận, trọn hai đoạn mỗi bài, gặp đủ câu, đã làm
// hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề”, dò lộ đáp án giữa mọi cặp câu của kho và lời dặn (DA_XEM), so với kho
// Ngữ văn 9, 12 (đề bài không gần trùng, đoạn đọc không dùng lại câu văn), có OnUp-Book thì so mọi trường chữ với chữ OCR của mọi cuốn (không
// chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). DO_LO=1 in dòng dò lộ.
// Chạy: node tests/van10-gk2.js → in VAN10 GK2 OK.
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
const S = { de1: "van10-gk2-de1", de2: "van10-gk2-de2", pool: "van10-gk2-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => { assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 10); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "10-van.js"); });
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van10-gk2-", "") + "#" + (i + 1))));
const doan = (id) => { assert.ok(PSG[id], "không có đoạn " + id); return PSG[id].text; };
const coTrong = (id, s) => { assert.ok(doan(id).includes(s), `đoạn ${id} phải có «${s}»`); return true; };
const motCau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const trongNgoac = (q) => /«([^»]+)»/.exec(q.q)[1];
const boNgoac = (o) => o.replace(/^«|»$/g, "");
const motLuaChon = (q, re, at) => { const ok = q.o.filter((o) => re.test(o)); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: đúng một lựa chọn có ${re}, có ${ok.length}`); return ok[0]; };
const motLuaChonF = (q, f, at) => { const ok = q.o.filter(f); assert.equal(ok.length, 1, `${at || q.q.slice(0, 50)}: cần đúng một lựa chọn thoả điều kiện, có ${ok.length}`); return ok[0]; };
// phần của đoạn thơ: “Phiên âm:”, “Dịch nghĩa:”; thơ Nôm: các dòng trước “Chú thích”
const phan = (id, ten2) => { const t = doan(id), i = t.indexOf(ten2 + ":\n"); assert.ok(i >= 0, `đoạn ${id} có phần ${ten2}`); const r = t.slice(i + ten2.length + 2); const j = r.search(/\n(Phiên âm|Dịch nghĩa|Chú thích[^:]*):/); return (j < 0 ? r : r.slice(0, j)).split("\n").filter((l) => l.trim()); };
const thoNom = (id) => doan(id).split("\n").filter((l) => l.trim() && !/^Chú thích/.test(l));
const chuThich = (id) => (doan(id).split("\n").find((l) => /^Chú thích/.test(l)) || "");

/* ---------- thơ chữ Hán: phiên âm đối chiếu nguyên văn (thivien.net, đối chiếu từng chữ) ---------- */
// nguyên văn hai bài thơ chữ Hán của «Ức Trai thi tập» (bản 壼 của trang nguồn là chữ 壺 «hồ»: bầu rượu)
const HAN = {
  "thinh-vu": ["寂寞幽齋裏", "終宵聽雨聲", "蕭騷驚客枕", "點滴數殘更", "隔竹敲窗密", "和鐘入夢清", "吟餘渾不寐", "斷續到天明"],
  "ha-nhat": ["傳家舊業只青氈", "離亂如今命苟全", "浮世百年真似夢", "人生萬事總關天", "一壺白酒消塵慮", "半榻清風足午眠", "惟有故山心未斷", "何時結屋向梅邊"],
};
// âm Hán Việt (viết như sách Kết nối tri thức: lí, li, hoà)
const AM = {
  寂: "tịch", 寞: "mịch", 幽: "u", 齋: "trai", 裏: "lí", 終: "chung", 宵: "tiêu", 聽: "thính", 雨: "vũ", 聲: "thanh", 蕭: "tiêu", 騷: "tao", 驚: "kinh",
  客: "khách", 枕: "chẩm", 點: "điểm", 滴: "trích", 數: "sổ", 殘: "tàn", 更: "canh", 隔: "cách", 竹: "trúc", 敲: "xao", 窗: "song", 密: "mật", 和: "hoà",
  鐘: "chung", 入: "nhập", 夢: "mộng", 清: "thanh", 吟: "ngâm", 餘: "dư", 渾: "hồn", 不: "bất", 寐: "mị", 斷: "đoạn", 續: "tục", 到: "đáo", 天: "thiên",
  明: "minh", 傳: "truyền", 家: "gia", 舊: "cựu", 業: "nghiệp", 只: "chỉ", 青: "thanh", 氈: "chiên", 離: "li", 亂: "loạn", 如: "như", 今: "kim",
  命: "mệnh", 苟: "cẩu", 全: "toàn", 浮: "phù", 世: "thế", 百: "bách", 年: "niên", 真: "chân", 似: "tự", 人: "nhân", 生: "sinh", 萬: "vạn", 事: "sự",
  總: "tổng", 關: "quan", 一: "nhất", 壺: "hồ", 白: "bạch", 酒: "tửu", 消: "tiêu", 塵: "trần", 慮: "lự", 半: "bán", 榻: "tháp", 風: "phong", 足: "túc",
  午: "ngọ", 眠: "miên", 惟: "duy", 有: "hữu", 故: "cố", 山: "sơn", 心: "tâm", 未: "vị", 何: "hà", 時: "thì", 結: "kết", 屋: "ốc", 向: "hướng",
  梅: "mai", 邊: "biên",
};
// ý của từng cặp câu phải có trong câu dịch nghĩa tương ứng (dịch nghĩa viết mỗi cặp câu một câu)
const Y = {
  "thinh-vu": [["vắng lặng", "suốt đêm", "mưa"], ["giật mình", "gối", "canh"], ["trúc", "cửa sổ", "chuông", "giấc mộng"], ["ngủ", "trời sáng"]],
  "ha-nhat": [["chiên xanh", "loạn li"], ["giấc mộng", "trời"], ["rượu", "ngủ trưa"], ["núi cũ", "gốc mai"]],
};
const theTho = (lines) => { const n = lines.map((l) => tieng(l).length); return lines.length === 8 && n.every((x) => x === 5) ? "Ngũ ngôn bát cú Đường luật" : lines.length === 8 && n.every((x) => x === 7) ? "Thất ngôn bát cú Đường luật" : lines.length === 4 && n.every((x) => x === 7) ? "Thất ngôn tứ tuyệt Đường luật" : null; };
Object.entries(HAN).forEach(([id, han]) => {
  const pa = phan(id, "Phiên âm");
  assert.equal(pa.length, han.length, id + ": phiên âm đủ số câu của nguyên văn");
  pa.forEach((l, i) => {
    const am = [...han[i]].map((c) => { assert.ok(AM[c], "thiếu âm Hán Việt của chữ " + c); return AM[c]; });
    assert.deepEqual(tieng(l.toLowerCase()), am, `${id}, câu ${i + 1}: phiên âm khớp nguyên văn ${han[i]}`);
  });
  assert.ok(theTho(pa), id + ": bài thơ Đường luật (tám câu năm chữ hay bảy chữ)");
  [1, 3, 5, 7].forEach((k) => assert.equal(thanh(tieng(pa[k]).pop()), "B", `${id}, câu ${k + 1}: vần bằng`));
  const dn = phan(id, "Dịch nghĩa").join(" ").split(/(?<=[.?!])\s+/).filter(Boolean);
  assert.equal(dn.length, han.length / 2, id + ": dịch nghĩa mỗi cặp câu một câu");
  Y[id].forEach((ys, k) => ys.forEach((y) => assert.ok(dn[k].includes(y), `${id}: câu dịch nghĩa ${k + 1} phải có «${y}»`)));
  assert.ok(/dịch nghĩa/.test(PSG[id].title) && /người soạn/.test(PSG[id].title) && /Nguyễn Trãi/.test(PSG[id].title) && /chữ Hán|Ức Trai thi tập/.test(PSG[id].title), id + ": tên đoạn ghi tác giả, thơ chữ Hán, dịch nghĩa của người soạn");
});
assert.ok(PSG["thinh-vu"].text.includes("Hoà chung") && phan("thinh-vu", "Phiên âm").every((l) => tieng(l).length === 5), "«Thính vũ»: ngũ ngôn");
// thơ Nôm: số tiếng từng câu (câu sáu chữ xen câu bảy chữ)
const NOM = { "ba-tieu": [7, 6, 7, 6], "man-thuat": [6, 6, 6, 6, 6, 6, 7, 7] };
Object.entries(NOM).forEach(([id, n]) => {
  assert.deepEqual(thoNom(id).map((l) => tieng(l).length), n, id + ": số tiếng từng câu");
  assert.ok(/thơ Nôm/.test(PSG[id].title) && /Quốc âm thi tập/.test(PSG[id].title) && /Nguyễn Trãi/.test(PSG[id].title), id + ": tên đoạn ghi thơ Nôm, «Quốc âm thi tập»");
  assert.ok(/^Chú thích \(người soạn\):/.test(chuThich(id)), id + ": chú thích của người soạn");
});

/* ---------- hai bài chiếu năm 1429: dịch nghĩa đối chiếu nguyên văn chữ Hán ---------- */
// nguyên văn chép trong Đại Việt sử ký toàn thư, Bản kỉ quyển X (zh.wikisource, 大越史記全書/本紀卷之十), năm Kỷ Dậu (1429)
const HAN_CHIEU = {
  "cau-hien": "朕惟致治必在於得賢，得賢必由於薦舉。是以有天下者，必以是爲先務也。古昔盛時，群贒在朝，濟濟相讓。故下無遺才，上無廢事，以成雍熙之治。至如漢唐之臣，莫不推賢讓能，更相汲引，萧何之薦曹參，魏無知之薦陳平，狄仁傑之薦張九齡，蕭嵩之薦韓休，雖其才品有高下之不同，然亦莫不各得其人以當其任也。今朕膺茲重責，夙夜祗懼，若臨深淵，正以蒐贒弼治之未得人也。其令文武大臣、公侯大夫，自三品以上，各舉一人，或在朝，或在野，或已仕未仕，苟有文武知識之才，堪臨民馭眾者，朕将隨而授用焉。且進賢受上賞，古道然也。若舉得中才，則陞爵二等，或舉得才德俱優超絶倫等，必蒙重賞。雖然才之生世，固為不少，而求才之道，亦非一方。其或藴經濟之畧，而屈在下僚，無人薦舉，與夫豪傑之士，伏於草莽，混為卒伍，若不自達，朕何由識之。今後君子有欲從我逰者，各聽自薦，昔毛遂脱頴而徔平原君，寗戚扣角而感悟桓公，何曾以小節自拘哉。詔出之日，凣其具僚，各盡乃誠，孰請薦援，至於籚閻側陋之士，亦勿以衒玉求售爲耻，而使朕有乏才之嘆焉。",
  "phep-tien": "夫钱乃生民之血脉，不可無也。我國家本産銅穴，且舊銅钱已被胡人銷毀，百僅一存。至今軍國之務，屡為匱乏。求其流通使用，以順民情，豈不難哉。昨有上書，陳言使以鈔代钱。朕夙夜思，惟未得其道。盖鈔者乃無用之物，行於有用之民，甚非愛民用才之意。然古昔有以金銀、皮幣、钱鈔之物，無可相權，何者爲最。其令大臣百官及中外達時務之士，各議錢例，以順民情。庶乎不以一人之所願，而強千萬人之所不欲，以爲一代之良法。不可不早定其議以奏，朕將親擇而施行焉。",
};
// [cụm nguyên văn, lời dịch trong đoạn đọc]
const DOI_CHIEU = {
  "cau-hien": [["致治必在於得賢", "muốn đất nước yên trị, tất phải có người hiền"], ["得賢必由於薦舉", "muốn có người hiền, tất phải nhờ người tiến cử"],
    ["下無遺才，上無廢事", "dưới không sót người tài, trên không bỏ dở việc nước"], ["萧何之薦曹參", "Tiêu Hà tiến cử Tào Tham"], ["魏無知之薦陳平", "Nguỵ Vô Tri tiến cử Trần Bình"],
    ["狄仁傑之薦張九齡", "Địch Nhân Kiệt tiến cử Trương Cửu Linh"], ["蕭嵩之薦韓休", "Tiêu Tung tiến cử Hàn Hưu"], ["夙夜祗懼，若臨深淵", "sớm khuya kính sợ như đứng bên bờ vực sâu"],
    ["文武大臣、公侯大夫，自三品以上，各舉一人", "các đại thần văn võ, công hầu, đại phu từ hàng tam phẩm trở lên, mỗi người cử lấy một người"],
    ["或已仕未仕", "đã làm quan hay chưa làm quan"], ["陞爵二等", "thăng hai bậc tước"], ["必蒙重賞", "ắt được trọng thưởng"],
    ["伏於草莽，混為卒伍", "ẩn mình nơi đồng nội, lẫn trong hàng quân lính"], ["各聽自薦", "đều cho tự tiến cử"], ["毛遂", "Mao Toại"], ["寗戚扣角", "Ninh Thích gõ sừng trâu"],
    ["勿以衒玉求售爲耻", "đừng coi việc tự giới thiệu tài năng của mình là điều đáng thẹn"], ["使朕有乏才之嘆", "khỏi phải than thở vì thiếu người tài"]],
  "phep-tien": [["钱乃生民之血脉", "Tiền là mạch máu của đời sống nhân dân"], ["本産銅穴", "vốn có mỏ đồng"], ["胡人銷毀", "người nhà Hồ thu về nấu huỷ"], ["百僅一存", "trăm phần chỉ còn một"],
    ["以鈔代钱", "dùng tiền giấy thay cho tiền đồng"], ["夙夜思，惟未得其道", "sớm khuya suy nghĩ mà chưa tìm được cách"], ["甚非愛民", "chẳng hợp với ý thương dân"],
    ["金銀、皮幣", "vàng bạc, có lúc dùng da thú và lụa"], ["達時務之士", "những người am hiểu thời thế"],
    ["不以一人之所願，而強千萬人之所不欲", "không vì điều một người mong muốn mà ép hàng nghìn, hàng vạn người làm điều họ không muốn"], ["朕將親擇而施行焉", "trẫm sẽ tự mình chọn lựa mà thi hành"]],
};
Object.entries(DOI_CHIEU).forEach(([id, ds]) => {
  ds.forEach(([han, viet]) => { assert.ok(HAN_CHIEU[id].includes(han), `${id}: nguyên văn có «${han}»`); coTrong(id, viet); });
  assert.ok(/^Chiếu /.test(PSG[id].title) && /1429/.test(PSG[id].title) && /Lê Thái Tổ/.test(PSG[id].title) && /Đại Việt sử ký toàn thư/.test(PSG[id].title) && /người soạn dịch/.test(PSG[id].title), id + ": tên đoạn ghi thể chiếu, năm, nguồn nguyên văn, dịch nghĩa của người soạn");
});

/* ---------- đoạn truyện: ngôi kể theo đại từ của người kể ---------- */
const dongTruyen = (id) => doan(id).split("\n").filter((l) => l.trim());
const loiNhanVat = (id) => dongTruyen(id).filter((l) => /^–/.test(l.trim()));
const loiKe = (id) => dongTruyen(id).filter((l) => !/^–/.test(l.trim())).join(" ").replace(/«[^»]*»/g, " ");
const ngoiCua = (id) => (/(^|[^\p{L}])[Tt]ôi([^\p{L}]|$)/u.test(loiKe(id)) ? 1 : 3);
const NGOI = { "xe-dap": 1, "cho-hoa": 3, "ong-tu": 1, "tram-khi-tuong": 3, "cay-cau-tre": 1, "hai-ban": 3 };
Object.entries(NGOI).forEach(([id, n]) => { assert.equal(ngoiCua(id), n, `${id}: người kể ngôi thứ ${n}`); assert.ok(/\(đoạn truyện người soạn viết\)$/.test(PSG[id].title), id + ": đoạn truyện người soạn viết"); });

/* ---------- tiếng Việt: bảng ---------- */
const HV_TU = new Set(["tận tuỵ", "sứ giả", "phụ mẫu", "huynh đệ", "phu thê", "điền trang", "sơn lâm", "hải đảo", "tuấn kiệt", "tiểu nhân", "thứ dân",
  "nghịch tặc", "giang sơn", "giang hồ", "sơn cước", "hải ngoại", "liêm chính", "tri ân", "cao niên", "kính cẩn", "tưởng niệm", "tuân thủ", "hoài bão", "phụ thân"]);
const THUAN = new Set(["lũ trẻ", "biết đọc", "trong xóm", "lên đường", "năm ấy", "láng giềng", "cha mẹ", "anh em", "vợ chồng", "trời đất", "sông núi", "cỏ cây",
  "nhà cửa", "ruộng vườn", "làng xóm", "ruộng đồng"]);
// yếu tố «hữu»: bạn; có; bên phải (RS10: thay câu yếu tố «nhân», vì Bài tập 4 trang 26 của sách hỏi từ có «nhân» nghĩa như trong «nhân nghĩa»)
const HUU = { "bằng hữu": "bạn", "hữu tình": "có", "hữu hạn": "có", "hữu ngạn": "bên phải" };
// nghĩa của từ Hán Việt (yếu tố: giang sông, sơn núi, hải biển, liêm trong sạch, chính ngay thẳng)
const NGHIA = { "tuấn kiệt": "người tài giỏi xuất chúng", "tiểu nhân": "kẻ có nhân cách thấp hèn", "thứ dân": "dân thường", "nghịch tặc": "kẻ phản nghịch",
  "giang sơn": "sông núi: đất nước, non sông", "giang hồ": "sông hồ: cuộc sống phiêu bạt", "sơn cước": "chân núi: miền núi", "hải ngoại": "ngoài biển: nước ngoài" };
// cách dùng từ Hán Việt: [dấu hiệu, dùng đúng?, lí do]
const DUNG_SAI = [[/tuân thủ mẹ/, false, "tuân thủ đi với quy định, luật lệ"], [/bậc cao niên/, true, "cao niên: tuổi cao"],
  [/hoài bão lớn nhất của cậu bé/, false, "hoài bão là điều ấp ủ lớn lao, không phải mong muốn ăn kem"], [/kính cẩn dâng hương tưởng niệm/, true, "trang trọng, đúng nghĩa"]];
const THAN_MAT = /(^|\s)(nha|nho nhỏ|quá trời|luôn|nhiều nhiều|mấy lời|ơi)([\s,.!?]|$)/;
// bộ phận chêm xen: giữa hai dấu gạch ngang, trong ngoặc đơn, hoặc sau dấu gạch ngang ở cuối câu
const chemXen = (s) => {
  const r = []; let m;
  const re1 = / – ([^–]+?) – /g; while ((m = re1.exec(s))) r.push({ t: m[1], o: m.index, kieu: "gạch" });
  const re2 = /\(([^)]+)\)/g; while ((m = re2.exec(s))) r.push({ t: m[1], o: m.index, kieu: s.slice(m.index + m[0].length).trim() === "." ? "cuối" : "ngoặc" });
  const m3 = / – ([^–]+)\.$/.exec(s); if (m3 && !r.some((x) => x.kieu === "gạch")) r.push({ t: m3[1], o: m3.index, kieu: "cuối" });
  return r;
};
const dungSau = (s, tu) => chemXen(s).some((c) => { const truoc = s.slice(0, c.o).trim(); return truoc.endsWith(tu); });
// chuỗi liệt kê: các vế có trong câu, đúng thứ tự, liền nhau, ngăn bằng dấu phẩy (vế cuối có thể nối bằng «và»)
const LK_BANG = [
  { has: "Sân trường hôm khai giảng", ve: ["tiếng trống", "tiếng nhạc", "tiếng cười nói"] },
  { has: "Ông nội dạy tôi cách đan rổ", ve: ["cách đan rổ", "cách buộc nút dây", "cách nhìn mây đoán mưa"] },
  { has: "Vườn nhà bà trồng đủ loại cây", ve: ["cam", "bưởi", "nhãn", "ổi"], chuaHet: true },
  { has: "Người lính ấy đã đi qua bao nhiêu nơi", ve: ["những cánh rừng ướt sũng mưa", "những con suối lũ cuồn cuộn", "những đỉnh đèo mù sương"] },
  { has: "Bạn ấy học giỏi Toán", ve: ["Toán", "Ngữ văn", "Tiếng Anh", "đá bóng"], loai: ["môn học", "môn học", "môn học", "thể thao"] },
  { has: "Góc học tập của Lan", ve: ["giá sách", "chậu xương rồng", "đèn bàn", "tấm bản đồ"] },
  { has: "Chiếc ba lô của anh", ve: ["vài bộ quần áo cũ", "một cuốn sổ", "một chiếc đèn pin", "lá thư của mẹ"] },
];
const chuoiLK = (s, ve) => { const noi = ve.slice(0, -1).join(", ") + (s.includes(ve.slice(0, -1).join(", ") + " và " + ve[ve.length - 1]) ? " và " : ", ") + ve[ve.length - 1]; assert.ok(s.includes(noi), `câu «${s}» phải có chuỗi «${noi}»`); return noi; };
LK_BANG.forEach((b) => { const q = motCau(b.has); b.cau = trongNgoac(q); b.noi = chuoiLK(b.cau, b.ve); b.cuoi = new RegExp(b.noi.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[,.…]*$").test(b.cau.replace(/\.\.\.$|…$/, "").replace(/\.$/, "")); });
// câu có chuỗi liệt kê (ít nhất ba vế ngăn bằng dấu phẩy) trong các lựa chọn
const coLK = (o) => (o.match(/, /g) || []).length >= 2;
// vị trí chuỗi liệt kê của các câu ở câu hỏi “đặt ở giữa câu”
const VI_TRI = [["Chiều hè, tiếng ve, tiếng sáo diều, tiếng gọi nhau của lũ trẻ", ["tiếng ve", "tiếng sáo diều", "tiếng gọi nhau của lũ trẻ"]], ["vui hẳn lên với tiếng ve", ["tiếng ve", "tiếng sáo diều", "tiếng gọi nhau"]]];

/* ---------- đáp án tính lại bằng code ---------- */
const CHECKS = [
  // Bài 6: thơ chữ Hán, thơ Nôm, văn chính luận
  { has: "Bài thơ «Thính vũ» được viết theo thể thơ nào", right: () => theTho(phan("thinh-vu", "Phiên âm")) },
  { has: "Tiêu tao kinh khách chẩm", right: (q) => coTrong("thinh-vu", "Tiêu tao kinh khách chẩm") && motLuaChon(q, /thao thức/) },
  { has: "các ý kiến dưới đây về «Thính vũ»", right: (q) => { const pa = phan("thinh-vu", "Phiên âm").join(" "), dn = phan("thinh-vu", "Dịch nghĩa").join(" ");
    return q.o.map((o) => (/âm thanh/.test(o) ? (dn.match(/tiếng mưa/g) || []).length >= 2 && /giọt mưa/.test(dn) : /từ buổi chiều tới trưa/.test(o) ? !(/Chung tiêu/.test(pa) && /thiên minh/.test(pa))
      : /Tiếng chuông hoà cùng tiếng mưa/.test(o) ? /Hoà chung/.test(pa) : /ngủ ngon suốt đêm/.test(o) ? !/bất mị/.test(pa) : null)); } },
  { has: "nhà vua giao cho những ai việc tiến cử", right: (q) => coTrong("cau-hien", "các đại thần văn võ, công hầu, đại phu từ hàng tam phẩm trở lên") && motLuaChon(q, /^Đại thần văn võ, công hầu, đại phu từ tam phẩm trở lên$/) },
  { has: "Tiêu Hà tiến cử Tào Tham, Nguỵ Vô Tri tiến cử Trần Bình", right: (q) => coTrong("cau-hien", "Tiêu Hà tiến cử Tào Tham") && motLuaChon(q, /bằng chứng/) },
  { has: "Nhìn bài chiếu như một áng văn nghị luận", right: (q) => q.o.map((o) => (/cách thưởng cụ thể/.test(o) ? doan("cau-hien").includes("thăng hai bậc tước") && doan("cau-hien").includes("ắt được trọng thưởng")
    : /không cho người tài tự đứng ra/.test(o) ? !doan("cau-hien").includes("đều cho tự tiến cử") : /bờ vực sâu/.test(o) ? doan("cau-hien").includes("sớm khuya kính sợ như đứng bên bờ vực sâu")
      : /coi trọng nhân tài/.test(o) ? /cầu người hiền tài/.test(PSG["cau-hien"].title) : null)) },
  { has: "cây chuối «tốt lại thêm» từ khi nào", right: (q) => { assert.ok(/^Tự bén hơi xuân tốt lại thêm/.test(thoNom("ba-tieu")[0]) && /tự: từ khi/.test(chuThich("ba-tieu"))); return motLuaChon(q, /^Từ khi bén hơi xuân$/); } },
  { has: "Tình thư một bức phong còn kín", right: (q) => coTrong("ba-tieu", "Tình thư một bức phong còn kín") && motLuaChon(q, /lá chuối non cuộn/) },
  { has: "Từ bài «Ba tiêu»", right: (q) => q.o.map((o) => (/hai câu sáu chữ/.test(o) ? thoNom("ba-tieu").filter((l) => tieng(l).length === 6).length === 2 : /loài cây quen thuộc/.test(o) ? /Cây chuối/.test(PSG["ba-tieu"].title)
    : /điển tích/.test(o) ? false : /vô tri/.test(o) ? !/tốt lại thêm/.test(doan("ba-tieu")) : null)) },
  { has: "có người dâng thư đề nghị điều gì", right: (q) => coTrong("phep-tien", "đề nghị dùng tiền giấy thay cho tiền đồng") && motLuaChon(q, /^Dùng tiền giấy thay cho tiền đồng$/) },
  { has: "nhà vua còn băn khoăn vì lẽ gì", right: (q) => coTrong("phep-tien", "chẳng hợp với ý thương dân") && motLuaChon(q, /thương dân/) },
  { has: "không vì điều một người mong muốn", right: (q) => coTrong("phep-tien", "sao cho thuận lòng dân") && motLuaChon(q, /thuận lòng dân/) },
  { has: "nghiệp cũ nhà truyền lại cho nhà thơ", right: (q) => { assert.ok(/chỉ thanh chiên/.test(phan("ha-nhat", "Phiên âm")[0])); return coTrong("ha-nhat", "chỉ có tấm chiên xanh") && motLuaChon(q, /tấm chiên xanh/); } },
  { has: "Phù thế bách niên chân tự mộng", right: (q) => coTrong("ha-nhat", "giống một giấc mộng") && motLuaChon(q, /giấc mộng/) },
  { has: "có thể đánh giá thế nào về tâm hồn nhà thơ", right: (q) => coTrong("ha-nhat", "bên gốc mai") && motLuaChon(q, /gốc mai/) },
  { has: "điều gì «cực hiểm»", right: (q) => { const m = /Bui một (.+?) cực hiểm thay/.exec(doan("man-thuat")); return motLuaChonF(q, (o) => o.toLowerCase() === m[1].toLowerCase()); } },
  { has: "Non cao non thấp mây thuộc", right: (q) => coTrong("man-thuat", "Bui một lòng người cực hiểm thay") && motLuaChon(q, /khó lường ở con người/) },
  { has: "của «Mạn thuật», bài 4", right: (q) => q.o.map((o) => (/chữ Hán/.test(o) ? !/thơ Nôm/.test(PSG["man-thuat"].title) : /Phần lớn các câu/.test(o) ? 2 * thoNom("man-thuat").filter((l) => tieng(l).length === 6).length > thoNom("man-thuat").length
    : /«bui», «nhẫn»/.test(o) ? /Bui /.test(doan("man-thuat")) && /nhẫn nay/.test(doan("man-thuat")) && /bui: /.test(chuThich("man-thuat")) && /nhẫn: /.test(chuThich("man-thuat")) : /ngay thẳng, dễ hiểu/.test(o) ? !/cực hiểm/.test(doan("man-thuat")) : null)) },
  // Bài 7: người kể chuyện, điểm nhìn, lời người kể và lời nhân vật
  { has: "Ai là người kể chuyện trong đoạn truyện", right: (q) => { assert.equal(ngoiCua("xe-dap"), 1); coTrong("xe-dap", "tôi giận bố"); return motLuaChon(q, /^Người con – nhân vật xưng «tôi»/); } },
  { has: "Đến bây giờ, tôi vẫn không biết bố", right: (q) => coTrong("xe-dap", "Đến bây giờ, tôi vẫn không biết bố đã ngồi ngoài hiên như thế bao nhiêu tối") && motLuaChon(q, /không thể biết hết/) },
  { has: "Bàn về cách kể trong đoạn truyện về chiếc xe đạp", right: (q) => { const t = doan("xe-dap"), lyDo = t.indexOf("bố lo lắm");
    return q.o.map((o) => (/Ngay từ câu đầu tiên/.test(o) ? lyDo < t.length * 0.2 : /điểm nhìn của người con/.test(o) ? ngoiCua("xe-dap") === 1 && lyDo > t.length * 0.6
      : /dẫn trực tiếp/.test(o) ? loiNhanVat("xe-dap").some((l) => /bố nói, không ngẩng lên/.test(l)) : /ân hận, thấm thía/.test(o) ? /Đến bây giờ/.test(t) : null)); } },
  { has: "Câu chuyện được kể qua lời của ai", right: (q) => { assert.equal(ngoiCua("cho-hoa"), 3); return motLuaChon(q, /giấu mặt/); } },
  { has: "Cô không biết rằng ông cụ đang nhớ người vợ đã mất", right: (q) => coTrong("cho-hoa", "Cô không biết rằng ông cụ đang nhớ người vợ đã mất") && coTrong("cho-hoa", "Cô bé tính thầm") && motLuaChon(q, /thấu cả nỗi lòng ông cụ/) },
  { has: "Nếu đoạn truyện do Hạnh kể", right: (q) => coTrong("cho-hoa", "Còn ông cụ, trên đường về") && motLuaChon(q, /khó hiện ra/) },
  { has: "Nhân vật được tập trung khắc hoạ", right: (q) => { assert.equal(ngoiCua("ong-tu"), 1); assert.ok(/^Ông Tư/.test(PSG["ong-tu"].title)); return motLuaChon(q, /^Ông Tư/); } },
  { has: "không hiểu sao ông lại từ chối món tiền", right: (q) => coTrong("ong-tu", "Tôi không hiểu sao ông lại từ chối món tiền người ta tự nguyện đưa") && coTrong("ong-tu", "Mãi sau này") && motLuaChon(q, /chỉ đứng xem/) },
  { has: "Xét vai trò của «tôi» trong đoạn truyện về ông Tư", right: (q) => q.o.map((o) => (/tận mắt chứng kiến/.test(o) ? /tôi hay ngồi xem ông làm/.test(doan("ong-tu")) && /nghe mẹ kể/.test(doan("ong-tu"))
    : /biết rõ mọi suy nghĩ/.test(o) ? !/Tôi không hiểu sao/.test(doan("ong-tu")) : /lời tự kể của chính ông/.test(o) ? !/Ông chưa bao giờ kể chuyện ấy với tôi/.test(doan("ong-tu"))
      : /mái hiên/.test(o) ? /mái hiên nhà ông cũng dột/.test(doan("ong-tu")) : null)) },
  { has: "Câu nào dưới đây là lời nhân vật", right: (q) => { const nv = loiNhanVat("tram-khi-tuong").join(" "), ke = loiKe("tram-khi-tuong");
    q.o.forEach((o) => assert.ok(nv.includes(o) || ke.includes(o), "lựa chọn phải là câu của đoạn đọc: " + o)); return motLuaChonF(q, (o) => nv.includes(o) && !ke.includes(o)); } },
  { has: "Liệu anh có bị kẹt ở con dốc", right: (q) => { assert.ok(loiKe("tram-khi-tuong").includes(trongNgoac(q)), "câu hỏi nằm trong lời kể, không sau dấu gạch đầu dòng"); return motLuaChon(q, /^Ý nghĩ của Huyền/); } },
  { has: "Việc kể theo điểm nhìn của Huyền", right: (q) => { assert.equal(ngoiCua("tram-khi-tuong"), 3); coTrong("tram-khi-tuong", "Cô nhìn ra cửa sổ"); return motLuaChon(q, /nỗi lo/); } },
  { has: "Câu chuyện về ông Cả Mộc đến với người kể", right: (q) => coTrong("cay-cau-tre", "Ông nội tôi kể chuyện này") && coTrong("cay-cau-tre", "Tôi chép lại") && motLuaChon(q, /nghe ông nội kể lại rồi chép/) },
  { has: "Tôi chép lại gần đúng như lời ông", right: (q) => motLuaChon(q, /nguồn rõ ràng/) },
  { has: "cách kể của đoạn «Cây cầu tre»", right: (q) => q.o.map((o) => (/hai lớp kể/.test(o) ? /Ông nội tôi kể/.test(doan("cay-cau-tre")) && loiNhanVat("cay-cau-tre").some((l) => /Ông ấy bảo/.test(l))
    : /dẫn lại qua lời ông nội/.test(o) ? loiNhanVat("cay-cau-tre").some((l) => /^– Ông ấy bảo: người ta cười/.test(l.trim())) : /ôm cọc tre/.test(o) ? /tay ôm cây cọc tre\.$/.test(doan("cay-cau-tre"))
      : /biết rõ ông Cả nghĩ gì/.test(o) ? /ông Cả nghĩ|Ông Cả nghĩ/.test(doan("cay-cau-tre")) : null)) },
  { has: "Người lớn hay bảo trẻ con giận nhau rồi chóng quên", right: (q) => { assert.ok(loiKe("hai-ban").includes("Người lớn hay bảo trẻ con giận nhau rồi chóng quên")); return motLuaChon(q, /bình luận/); } },
  { has: "lần lượt cho biết Tùng nghĩ gì, Quân nghĩ gì", right: (q) => coTrong("hai-ban", "Tùng nghĩ Quân khinh mình") && coTrong("hai-ban", "Quân thì nghĩ khác") && motLuaChon(q, /hiểu lầm/) },
  { has: "Chi tiết Quân vẽ «một chiếc mũ bơi»", right: (q) => coTrong("hai-ban", "vẽ bên cạnh một chiếc mũ bơi") && coTrong("hai-ban", "Quân ném chiếc mũ bơi") && motLuaChon(q, /nhận lỗi/) },
  // Từ Hán Việt
  { has: "Nhờ những thầy cô tận tuỵ", right: (q) => { q.o.forEach((o) => assert.ok(HV_TU.has(boNgoac(o)) || THUAN.has(boNgoac(o)), "từ chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => HV_TU.has(boNgoac(o))); } },
  { has: "Nhóm nào dưới đây chỉ có những từ Hán Việt", right: (q) => { const nhom = (o) => o.split(", "); q.o.forEach((o) => assert.ok(nhom(o).every((w) => HV_TU.has(w)) || nhom(o).every((w) => THUAN.has(w)), "nhóm chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => nhom(o).every((w) => HV_TU.has(w))); } },
  { has: "yếu tố «hữu» mang nghĩa «bạn»", right: (q) => { q.o.forEach((o) => assert.ok(HUU[boNgoac(o)], "từ chưa có trong bảng HUU: " + o)); return motLuaChonF(q, (o) => HUU[boNgoac(o)] === "bạn"); } },
  { has: "lời dẫn cho buổi lễ mừng ngày 20 tháng 11", right: (q) => { const ok = motLuaChonF(q, (o) => !THAN_MAT.test(o)); assert.ok(HV_TU.has("tri ân") && /tri ân/.test(ok)); return ok; } },
  { has: "đoàn sứ giả lên đường", right: (q) => { q.o.forEach((o) => assert.ok(HV_TU.has(boNgoac(o)) || THUAN.has(boNgoac(o)), "từ chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => HV_TU.has(boNgoac(o))); } },
  { has: "chỉ người tài giỏi, hơn hẳn người thường", right: (q) => { q.o.forEach((o) => assert.ok(NGHIA[boNgoac(o)], "từ chưa có trong bảng NGHIA: " + o)); return motLuaChonF(q, (o) => /tài giỏi/.test(NGHIA[boNgoac(o)])); } },
  { has: "chiếu, cáo, hịch dùng nhiều từ Hán Việt", right: (q) => motLuaChon(q, /trang trọng/) },
  { has: "từ Hán Việt được dùng đúng hay chưa đúng", right: (q) => q.o.map((o) => { const m = DUNG_SAI.filter(([re]) => re.test(o)); assert.equal(m.length, 1, "câu chưa có trong bảng DUNG_SAI: " + o); return m[0][1]; }) },
  { has: "Từ nào dưới đây KHÔNG phải là từ Hán Việt", right: (q) => { q.o.forEach((o) => assert.ok(HV_TU.has(boNgoac(o)) || THUAN.has(boNgoac(o)), "từ chưa có trong bảng: " + o)); return motLuaChonF(q, (o) => THUAN.has(boNgoac(o))); } },
  { has: "«Đất nước, non sông» là nghĩa của từ Hán Việt nào", right: (q) => { q.o.forEach((o) => assert.ok(NGHIA[boNgoac(o)], "từ chưa có trong bảng NGHIA: " + o)); return motLuaChonF(q, (o) => /^sông núi: đất nước, non sông$/.test(NGHIA[boNgoac(o)])); } },
  { has: "từ «liêm chính» có nghĩa là gì", right: (q) => motLuaChon(q, /^Trong sạch, ngay thẳng/) },
  { has: "lời nào dùng từ Hán Việt lạc với hoàn cảnh giao tiếp", right: (q) => motLuaChonF(q, (o) => THAN_MAT.test(o) && [...HV_TU].some((w) => o.includes(w))) },
  // Biện pháp chêm xen
  { has: "câu nào có biện pháp chêm xen", right: (q) => motLuaChonF(q, (o) => chemXen(o).length > 0) },
  { has: "Cuốn từ điển cũ – món quà", right: (q) => { const c = chemXen(trongNgoac(q)); assert.equal(c.length, 1); return "«" + c[0].t + "»"; } },
  { has: "Bà ngoại tôi – năm nay đã ngoài tám mươi tuổi", right: (q) => { const c = chemXen(trongNgoac(q)); assert.ok(c.length === 1 && /tám mươi tuổi/.test(c[0].t)); return motLuaChon(q, /tuổi của bà/); } },
  { has: "Đội em đã giành giải nhất hội thi", right: (q) => motLuaChonF(q, (o) => chemXen(o).some((c) => /!$/.test(c.t))) },
  { has: "dùng dấu ngoặc đơn để đánh dấu thành phần chêm xen", right: (q) => motLuaChonF(q, (o) => chemXen(o).some((c) => c.kieu === "ngoặc")) },
  { has: "Bác Tâm, người bán sách cũ", right: (q) => "«" + /^Bác Tâm, (.+?), đã cho tôi mượn /.exec(trongNgoac(q))[1] + "»" },
  { has: "con đường đất lầy lội (cả xóm", right: (q) => { const c = chemXen(trongNgoac(q)); assert.ok(c.length === 1 && /mong/.test(c[0].t)); return motLuaChon(q, /mong mỏi/); } },
  { has: "«Ban Mai» là tên một nhóm nhạc", right: (q) => motLuaChonF(q, (o) => dungSau(o, "Ban Mai")) },
  { has: "bộ phận chêm xen đứng cuối câu", right: (q) => motLuaChonF(q, (o) => chemXen(o).some((c) => c.kieu === "cuối")) },
  { has: "Hằng năm, vào rằm tháng Bảy", right: (q) => { const c = chemXen(trongNgoac(q)); assert.equal(c.length, 1); return "«" + c[0].t + "»"; } },
  { has: "Mảnh đất này – nơi ông bà tôi", right: (q) => { const c = chemXen(trongNgoac(q)); assert.ok(c.length === 1 && /sinh ra và nằm lại/.test(c[0].t)); return motLuaChon(q, /vì sao mảnh đất thiêng liêng/); } },
  { has: "giải thích món «bánh tẻ»", right: (q) => motLuaChonF(q, (o) => dungSau(o, "bánh tẻ") && chemXen(o).some((c) => /bột gạo tẻ/.test(c.t))) },
  // Biện pháp liệt kê
  { has: "Câu văn nào dưới đây có phép liệt kê", right: (q) => motLuaChonF(q, coLK) },
  { has: "Sân trường hôm khai giảng", right: () => LK_BANG[0].ve.join(", ") },
  { has: "Ông nội dạy tôi cách đan rổ", right: (q) => motLuaChon(q, /nhiều điều ông dạy/) },
  { has: "Vườn nhà bà trồng đủ loại cây", right: (q) => { assert.ok(LK_BANG[2].chuaHet && /,\.\.\.$/.test(LK_BANG[2].cau)); return motLuaChon(q, /chưa kể hết/); } },
  { has: "câu nào không kể ra một chuỗi yếu tố cùng loại", right: (q) => motLuaChonF(q, (o) => !coLK(o)) },
  { has: "Hộp dụng cụ của bố có bốn món ___", right: (q) => {
    // chỗ trống đứng ngay trước chuỗi liệt kê (từ ba vế) ở cuối câu; các câu của kho có chuỗi liệt kê ở cuối câu, đứng sau một dấu câu: dấu ấy là dấu hai chấm
    const m = /___ ([^.]+)\.$/.exec(trongNgoac(q)); assert.ok(m && m[1].split(", ").length >= 3, "chỗ trống đứng ngay trước chuỗi liệt kê ở cuối câu");
    const cuoi = kho.filter((x) => x.topic === "Biện pháp liệt kê").flatMap((x) => (x.o || []).concat([x.q])).filter((s) => /: [^:]+, [^:]+, [^:]+$/.test(s.replace(/»$|\.$|,\.\.\.»?$/g, "")));
    assert.ok(cuoi.length >= 3, "kho có ít nhất ba câu ví dụ chuỗi liệt kê cuối câu sau dấu hai chấm"); return motLuaChon(q, /^Dấu hai chấm$/); } },
  { has: "Người lính ấy đã đi qua bao nhiêu nơi", right: (q) => motLuaChon(q, /gian khổ/) },
  { has: "Bạn ấy học giỏi Toán", right: (q) => { assert.ok(new Set(LK_BANG[4].loai).size > 1); return motLuaChon(q, /không cùng loại/); } },
  { has: "Góc học tập của Lan", right: () => LK_BANG[5].ve.join(", ") },
  { has: "liệt kê đặt ở giữa câu", right: (q) => motLuaChonF(q, (o) => { const v = VI_TRI.find(([k]) => o.includes(k)); if (!v) { assert.ok(!coLK(o), "câu có chuỗi liệt kê chưa có trong VI_TRI: " + o); return false; } chuoiLK(o, v[1]); return !o.replace(/\.$/, "").endsWith(v[1][v[1].length - 1]); }) },
  { has: "Chiếc ba lô của anh", right: (q) => { assert.equal(LK_BANG[6].ve[LK_BANG[6].ve.length - 1], "lá thư của mẹ"); return motLuaChon(q, /tình cảm gia đình/); } },
  { has: "bộc lộ cảm xúc của người viết", right: (q) => motLuaChon(q, /đẹp lắm/) },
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
// chữ trích trong «» ở đề bài, lựa chọn của câu có đoạn đọc phải có trong đoạn đọc (tên đoạn hay chữ); câu thơ ngăn bằng « / »
kho.filter((q) => q.p).forEach((q) => {
  const t = (PSG[q.p].title + "\n" + PSG[q.p].text).replace(/\s+/g, " ");
  [q.q].concat(q.o || []).forEach((s) => (s.match(/«[^»]+»/g) || []).map((x) => x.slice(1, -1).replace(/…$/, "")).filter((x) => tieng(x).length > 1)
    .forEach((x) => x.split(" / ").forEach((y) => assert.ok(t.includes(y.trim()), `${ten.get(q)}: chữ trích «${y}» không có trong đoạn ${q.p}`))));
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
const BAI = ["Nguyễn Trãi – “Dành còn để trợ dân này”", "Quyền năng của người kể chuyện"];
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
// ngữ liệu Bài 6: mỗi đề cố định một bài thơ của Nguyễn Trãi và một bài chiếu; kho đủ thơ chữ Hán, thơ Nôm, văn chính luận trung đại. Bài 7: mỗi
// phần (Đề 1, Đề 2, câu riêng) một đoạn người kể ngôi thứ nhất và một đoạn ngôi thứ ba
const loai = (id) => (HAN[id] ? "thơ chữ Hán" : NOM[id] ? "thơ Nôm" : DOI_CHIEU[id] ? "chiếu" : NGOI[id] ? "truyện ngôi " + NGOI[id] : null);
Object.keys(PSG).forEach((id) => assert.ok(loai(id), "đoạn chưa xếp loại: " + id));
const loaiDe = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))].map(loai).sort().join(", ");
[S.de1, S.de2].forEach((id) => assert.ok(/^chiếu, thơ (chữ Hán|Nôm)$/.test(loaiDe(id, BAI[0])), id + ": Bài 6 có một bài thơ và một bài chiếu, có " + loaiDe(id, BAI[0])));
assert.ok(["thơ chữ Hán", "thơ Nôm", "chiếu"].every((l) => Object.keys(PSG).some((id) => loai(id) === l)), "kho có thơ chữ Hán, thơ Nôm, văn chính luận trung đại");
[S.de1, S.de2, S.pool].forEach((id) => assert.equal(loaiDe(id, BAI[1]), "truyện ngôi 1, truyện ngôi 3", id + ": Bài 7 có một đoạn ngôi thứ nhất, một đoạn ngôi thứ ba"));
// không dùng văn bản đọc của sách (Bài 6, 7 Ngữ văn 10 tập hai, cả Thực hành đọc)
const VB_SACH = ["Bình Ngô đại cáo", "Bảo kính cảnh giới", "Dục Thuý sơn", "Ngôn chí", "Bạch Đằng hải khẩu", "Người cầm quyền khôi phục uy quyền", "Dưới bóng hoàng lan",
  "Một chuyện đùa nho nhỏ", "Con khướu sổ lồng", "Tác gia Nguyễn Trãi"];
Object.entries(PSG).forEach(([id, x]) => VB_SACH.forEach((v) => assert.ok(!(x.title + x.text).includes(v), `đoạn ${id} dùng văn bản của sách: ${v}`)));
// tiếng Việt theo hai mục Thực hành tiếng Việt của Bài 6 (từ Hán Việt), Bài 7 (chêm xen, liệt kê); mỗi chủ đề từ 10 câu chấm tự động
const TV = { "Từ Hán Việt": 6, "Biện pháp chêm xen": 7, "Biện pháp liệt kê": 7 };
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), Object.keys(TV), "chủ đề tiếng Việt theo hai mục Thực hành tiếng Việt Bài 6, 7");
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
// hai kiểu bài Viết: Bài 6 văn bản nghị luận về một vấn đề xã hội (có ý kiến khác nhau), Bài 7 bài văn nghị luận phân tích, đánh giá chủ đề và nhân vật
// trong tác phẩm truyện
const KIEU = [[6, /^Có ý kiến cho rằng .*Ý kiến khác .*bài nghị luận \(khoảng 600 chữ\).*hoạt động vì cộng đồng/], [7, /^Chọn một truyện ngắn .*phân tích, đánh giá chủ đề cùng nhân vật chính/]];
KIEU.forEach(([b, re]) => assert.equal(viet.filter((q) => re.test(q.q)).length, 1, `kiểu bài Viết của Bài ${b}: ${re}`));
assert.deepEqual([S.de1, S.de2].map((id) => KIEU.find(([, re]) => re.test(viet.find((q) => q.src === id).q))[0]), [6, 7], "câu Viết của hai đề cố định: Bài 6, Bài 7");
// không trùng vấn đề nghị luận xã hội của các đề thi thử vào 10 và gợi ý đề tài của sách (Bài 6, mục Viết)
["so sánh bản thân", "nghệ thuật truyền thống", "nhận lỗi", "khuyết tật", "giữ lời hứa", "thức khuya", "thần tượng", "thời gian rảnh", "biến đổi khí hậu", "đại dịch"].forEach((k) => viet.forEach((q) => assert.ok(!q.q.toLowerCase().includes(k), "đề Viết trùng vấn đề đã dùng: " + k)));
// note: phạm vi, nhắc Bài 8; lớp 10 không thuộc Thông tư 89/2026 nên không có câu về đề chung của Sở
assert.ok(/^Giữa học kì II \(Bài 6–7\)/.test(p.note) && /đã học sang Bài 8/.test(p.note) && !/Sở GD&ĐT/.test(p.note), p.id + ": note ghi phạm vi, nhắc Bài 8");
[d1, d2].forEach((b) => {
  assert.ok(/Trường kiểm tra cả Bài 8 thì đối chiếu đề cương của trường/.test(b.note), b.id + ": note nhắc trường kiểm tra cả Bài 8");
  assert.ok(/10 câu mức Biết, 8 câu mức Hiểu, 7 câu mức Vận dụng/.test(b.note) && /Giữa học kì II \(Bài 6–7\)/.test(b.note), b.id + ": note ghi phạm vi, ma trận");
  assert.ok(!/Sở GD&ĐT/.test(b.note) && !/Có lời giải từng câu/.test(b.note), b.id + ": không có câu về đề chung của Sở, không ghi «Có lời giải từng câu» (UX24)");
});
{
  const ctx2 = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx2);
  const k = (ctx2.window.ONTAP_SEED_EVENTS || []).find((e) => e.id === "gk2-l10");
  assert.ok(k, "có kì thi gk2-l10");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(k.banks.includes(id), "gk2-l10 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–7\./.test(k.scope), "phạm vi của gk2-l10 ghi Ngữ văn Bài 6–7");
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
});
// đáp án đúng là lựa chọn dài nhất, ngắn nhất ở không quá một phần ba số câu nhiều lựa chọn mỗi loại, cả hai loại cộng lại không ít hơn một phần sáu
const hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
const dai = mc.filter((q) => hon(q, (a, b) => a > b)).length, ngan = mc.filter((q) => hon(q, (a, b) => a < b)).length;
assert.ok(dai <= mc.length / 3 && ngan <= mc.length / 3, `đáp án là lựa chọn dài nhất ở ${dai}, ngắn nhất ở ${ngan}/${mc.length} câu nhiều lựa chọn`);
assert.ok(dai + ngan >= mc.length / 6, `đáp án là lựa chọn dài nhất hay ngắn nhất ở dưới một phần sáu (${dai + ngan}/${mc.length}) số câu nhiều lựa chọn`);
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
  const deBai = BANKS.filter((b) => b.file === "10-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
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
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van10-gk2-", "") + " lời dặn", loi: b.note }));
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
  const a = motCau("điều gì «cực hiểm»"), b = motCau("Câu chuyện được kể qua lời của ai");
  const gia = Object.assign({}, b, { x: b.x + " Như Nguyễn Trãi nói, lòng người khó lường." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: lòng người"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- so với kho Ngữ văn 9, 12: đề bài không gần trùng, đoạn đọc không dùng lại câu văn ---------- */
{
  const khac = BANKS.filter((b) => /^(9|12)-van\.js$/.test(b.file)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ id: b.id, q, psg: b.passages || {} })));
  assert.ok(khac.some((x) => /^van9-/.test(x.id)) && khac.some((x) => /^van12-/.test(x.id)), "có kho Ngữ văn 9, 12");
  // gần trùng (Rút ra N25; như tests/van12-gk2.js): đề bài cùng lựa chọn có từ 4 cặp hai âm tiết liền nhau chung với một câu của kho kia và số cặp
  // chung từ một nửa số cặp của câu ít cặp hơn thì báo; không tính cụm chung của đề Ngữ văn (CUM), cặp có số, cặp của nhãn chủ đề, cặp có ở từ 3% số câu
  const CUM = ["đúng hay sai", "người soạn viết", "dưới đây", "đoạn trích", "đoạn truyện", "người viết", "người kể chuyện", "từ hán việt", "chêm xen", "liệt kê",
    "ngũ ngôn bát cú đường luật", "thất ngôn bát cú đường luật", "thất ngôn tứ tuyệt đường luật", "song thất lục bát", "lục bát", "thể thơ"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => c.split(" ").every((x) => /\p{L}{2}/u.test(x))); };
  const tatCa = kho.concat(khac.map((x) => x.q)), df = {};
  tatCa.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && df[c] < 0.03 * tatCa.length)); };
  const gan = kho.flatMap((q) => { const c = capAm(q); return khac.map((o) => { const d = capAm(o.q), chung = [...c].filter((x) => d.has(x)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${o.id}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  assert.deepEqual(gan, [], "đề bài gần trùng câu của kho Ngữ văn 9, 12");
  const cau = (t) => t.split(/\n|(?<=[.!?…»])\s+/).map(goc).filter((s) => s.length >= 12);
  const cu = new Set(khac.flatMap((x) => Object.values(x.psg).flatMap((v) => cau(v.text || ""))));
  Object.entries(PSG).forEach(([id, x]) => cau(x.text).forEach((s) => assert.ok(!cu.has(s), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 9, 12: ${s}`)));
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ: gộp thành một từ trước khi so
const GOP = ["Nguyễn Trãi", "Lê Thái Tổ", "Ức Trai thi tập", "Quốc âm thi tập", "Đại Việt sử ký toàn thư"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt, tên thể thơ, khái niệm của Tri thức ngữ văn
// Bài 6–7): thay bằng dấu ngăn trước khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "đoạn truyện người soạn viết", "dịch nghĩa: người soạn", "Dàn ý gợi ý", "đúng hay sai", "nào dưới đây", "có tác dụng gì",
  "Dành còn để trợ dân này", "Quyền năng của người kể chuyện", "Từ Hán Việt", "Biện pháp chêm xen", "Biện pháp liệt kê", "người kể chuyện ngôi thứ nhất",
  "người kể chuyện ngôi thứ ba", "lời người kể chuyện", "lời nhân vật", "điểm nhìn", "Ngũ ngôn bát cú Đường luật", "Thất ngôn bát cú Đường luật", "Thất ngôn tứ tuyệt"];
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
  assert.ok(SACH.some((f) => /ngu-van-10-tap-1/.test(f)) && SACH.some((f) => /ngu-van-10-tap-2/.test(f)), "OnUp-Book có Ngữ văn 10 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  // các bài thơ, bài chiếu không có trong sách nào ở OnUp-Book (tìm câu thơ, câu văn đặc trưng sau khi bỏ dấu)
  const tho = " " + SACH.map((f) => boDau(fs.readFileSync(f, "utf8"))).join(" | ") + " ";
  ["Tịch mịch u trai lí", "Tình thư một bức phong còn kín", "Bui một lòng người cực hiểm thay", "Truyền gia cựu nghiệp chỉ thanh chiên", "muốn có người hiền, tất phải nhờ người tiến cử",
    "Tiền là mạch máu của đời sống nhân dân"].forEach((c) => assert.ok(!tho.includes(" " + boDau(c) + " "), "ngữ liệu có trong sách ở OnUp-Book: " + c));
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van10-gk2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, ma trận 10 – 8 – 7 trên "
  + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở " + dai + ", ngắn nhất ở " + ngan + "/" + mc.length + " câu nhiều lựa chọn.");
console.log("VAN10 GK2 OK");
