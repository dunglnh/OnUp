// Kiểm tra ngân hàng Ngữ văn 7 giữa kì I của Phiên N7-gk1-van (data/banks/7-van.js, van7-gk1-*), theo mẫu tests/van7-ck1.js,
// tests/van12-gk1.js. Kho = Đề 1 + Đề 2 (đề ngẫu nhiên không có câu riêng). Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận
// 10 – 8 – 7 lớp 7 (đoạn “Chung của các phiên lớp 7” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md), đúng chữ chủ đề của kho cuối kì I
// (đề “Ôn chủ đề” rút chung câu cùng chủ đề của hai kho).
// Thơ bốn chữ, năm chữ người soạn viết (bài thơ trong đoạn đọc, bài «Mưa đầu hạ» của câu Viết; THO): đếm tiếng từng dòng, khổ bốn dòng,
// vần chân ở dòng 2 và dòng 4 mỗi khổ (cùng vần, cùng thanh bằng hay trắc; dòng 1, dòng 3 không hiệp vần liền), ngắt nhịp theo bảng NHIP
// (2/2 với dòng bốn tiếng; 2/3, 3/2 với dòng năm tiếng; bảng phải khớp từng chữ của bài).
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho; câu tiếng Việt nào cũng phải được tính lại): cặp
// vần, nhịp, số tiếng của bài thơ; chi tiết của đoạn đọc (chữ của đáp án có trong đoạn, chữ của lựa chọn sai thì không); từ láy (bảng LAY,
// kiểu láy tính bằng code; mọi cặp tiếng liền nhau có dáng láy mà không phải từ láy ghi ở KHONG_LAY; điều từ láy gợi tả ở GOI_TA,
// NGHIA_LAY); mở rộng thành phần câu (bảng trạng ngữ | chủ ngữ | vị ngữ: nhận ra thành phần, so hai câu, rút gọn vị ngữ, chọn cách viết
// lại, nhận xét từng cách viết lại); nói giảm nói tránh (bảng NOI_GIAM; tác dụng ở TAC_DUNG_NG); nghĩa của từ ngữ (nghĩa gốc, nghĩa chuyển
// theo cụm từ ở GOC_CHUYEN; nghĩa của cụm từ ở NGHIA_CUM; chọn từ ngữ hợp ngữ cảnh theo nghĩa ở TU_CHON); bài tóm tắt mẫu đúng số câu, số
// chữ đề yêu cầu. Chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) phải có trong đoạn đọc.
// Rồi kiểm tra ma trận, đoạn đọc (mỗi chủ đề đọc hiểu hai đoạn mỗi đề, đoạn 3 câu mức 1-2-3; Bài 1 hai truyện, Bài 2 một bài thơ và một
// bài tản văn mỗi đề), bốn chủ đề tiếng Việt (cùng kho cuối kì I đủ 10 câu chấm tự động mỗi chủ đề), câu Viết (chỉ tự luận, không gắn đoạn
// đọc, đủ hai kiểu bài Viết của Bài 1–2: tóm tắt văn bản theo yêu cầu về độ dài, đoạn văn ghi lại cảm xúc về một bài thơ bốn chữ hoặc năm
// chữ), lời dặn (phạm vi, ma trận, nhắc trường kiểm tra cả Bài 3; không có câu về đề chung của Sở), không hỏi văn bản của sách, dạng câu
// (đúng/sai 4 ý không lặp kiểu Đ/S, có câu trả lời ngắn), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở
// không quá một phần ba số câu nhiều lựa chọn, không là lựa chọn duy nhất có chữ của nhãn chủ đề; gọi người làm bài là “bạn”; đề bài không
// trùng câu nào trong file; không gần trùng câu của kho Ngữ văn 6 (6-van.js) và của các kho Ngữ văn 7 khác, đoạn đọc không dùng lại câu văn
// nào của các kho đó; so với kho cuối kì I (đáp án không trùng, chuỗi 6 từ của đề bài câu cùng chủ đề, câu ví dụ trong «»); rút thử nhiều
// lần (đúng ma trận, trọn hai đoạn mỗi bài, gặp đủ kho; đã làm hết một đề cố định thì không rút lại câu của đề đó), đề “Ôn chủ đề” của mọi
// chủ đề (đủ 10 câu); dò lộ đáp án giữa mọi cặp câu của kho (trừ hai câu Viết) và lời dặn, và giữa câu cùng chủ đề của kho này với kho cuối
// kì I: chuỗi 3 từ liền nhau của đáp án có ở câu kia; DO_LO=1 in ra để xem tay, danh sách đã xem ở DA_XEM.
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm, lời dặn) với chữ OCR của mọi cuốn (có Ngữ văn 7
// hai tập) sau khi bỏ dấu, gộp nguyên âm, thay cụm chung (TU_CHUNG) bằng dấu ngăn: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in
// cả chuỗi 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ.
// Chạy: node tests/van7-gk1.js → in VAN7 GK1 OK.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz, EVENTS = ctx.window.ONTAP_SEED_EVENTS;
const S = { de1: "van7-gk1-de1", de2: "van7-gk1-de2", pool: "van7-gk1-ngau-nhien" };
const CK1 = { de1: "van7-ck1-de1", de2: "van7-ck1-de2", pool: "van7-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);

/* ---------- tiếng, thanh, vần ---------- */
const TRAC = /[\u0301\u0309\u0303\u0323]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const khongThanh = (t) => t.normalize("NFD").replace(/[\u0300\u0301\u0309\u0303\u0323]/g, "").normalize("NFC").toLowerCase();
// phụ âm đầu (“gi”, “qu” tính là phụ âm đầu: “gió” → “gi”, “quê” → “qu”) và vần (bỏ dấu thanh, giữ mũ, trăng, móc; bỏ phụ âm đầu)
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0];
const van = (t) => khongThanh(t).replace(PAD, "");
const dongTho = (text) => String(text).split("\n").map((l) => l.trim()).filter(Boolean);
const cuoi = (l) => tieng(l).slice(-1)[0];

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "7-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note || ""), b.id + ": lớp 7 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
});
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages && rieng.length ? p.passages : {});
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van7-gk1-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách, tên kiểu bài Viết): thay bằng
// dấu ngăn trước khi so với sách, với kho khác, với đề bài câu cùng chủ đề của kho cuối kì I, vì không phải câu văn riêng của sách hay của
// câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "từng ý sau đúng hay sai", "mỗi nhận xét sau đúng hay sai", "từng nhận xét sau đúng hay sai",
  "ý nào đúng, ý nào sai", "đúng hay sai", "nào dưới đây", "trong câu", "có tác dụng gì", "nhằm điều gì", "Bầu trời tuổi thơ", "Khúc nhạc tâm hồn",
  "Mở rộng thành phần câu bằng cụm từ", "Từ láy", "Nói giảm nói tránh", "Nghĩa của từ ngữ trong ngữ cảnh",
  "tóm tắt văn bản theo những yêu cầu khác nhau về độ dài", "ghi lại cảm xúc sau khi đọc một bài thơ bốn chữ hoặc năm chữ"];
// lịch thi: ba mã gắn vào kì giữa kì I lớp 7; phạm vi Ngữ văn Bài 1–2
{
  const e = EVENTS.find((x) => x.id === "gk1-l7");
  assert.ok(e && e.grades.includes(7), "có kì thi gk1-l7 của khối 7");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "gk1-l7 gắn " + id));
  assert.ok(/Ngữ văn: Bài 1–2\./.test(e.scope), "phạm vi của gk1-l7 ghi Ngữ văn Bài 1–2");
}
// lời dặn: phạm vi, ma trận, nhắc trường kiểm tra cả Bài 3
[d1, d2].forEach((b) => {
  assert.ok(/^Giữa học kì I \(Bài 1–2\), sách Kết nối tri thức, Ngữ văn 7 tập một\./.test(b.note), b.id + ": lời dặn ghi phạm vi");
  assert.ok(/10 câu mức Biết, 8 câu mức Hiểu, 7 câu mức Vận dụng/.test(b.note), b.id + ": lời dặn ghi ma trận");
  assert.ok(/Trường kiểm tra cả Bài 3 .* thì ôn thêm đề cuối kì I\./.test(b.note), b.id + ": lời dặn nhắc trường kiểm tra cả Bài 3");
  assert.ok(!/Có lời giải từng câu/.test(b.note), b.id + ": lời dặn ngắn không ghi “Có lời giải từng câu.” (UX24)");
});
// không hỏi văn bản của sách (Ngữ văn 7 tập một, Bài 1–2: văn bản đọc, Thực hành đọc; văn bản cũ đã thay ở sách in năm 2026); so tên có phân
// biệt hoa thường (Rút ra N8-gk2-van)
{
  const VB_SACH = ["Bồng chanh đỏ", "Bầy chim chìa vôi", "Đi lấy mật", "Đất rừng phương Nam", "Ngàn sao làm việc", "Ngôi nhà trên cây", "Tốt-tô-chan",
    "Đồng dao mùa xuân", "Gặp lá cơm nếp", "Trở gió", "Chiều sông Thương"];
  const tat = kho.flatMap(chu).concat(Object.values(PSG).flatMap((x) => [x.title, x.text]), [d1.note, d2.note]).join(" | ");
  VB_SACH.forEach((v) => assert.ok(!tat.includes(v), "không dùng văn bản của sách: «" + v + "»"));
  assert.ok(!/chìa vôi/i.test(tat), "không hỏi «Bầy chim chìa vôi» (sách in năm 2026 đã thay bằng «Bồng chanh đỏ»)");
}

/* ---------- thơ bốn chữ, năm chữ: số tiếng, khổ, vần, nhịp ---------- */
const THO = { // mã: chữ của bài, số tiếng mỗi dòng, số khổ; lien: các dòng viết liền (ngăn bằng “ / ”), chia khổ bốn dòng
  "thuyen-bo": { nguon: () => PSG["thuyen-bo"].text, so: 4, kho: 4 },
  "mua-sen": { nguon: () => PSG["mua-sen"].text, so: 5, kho: 4 },
  "mua-dau-ha": { nguon: () => /«Mưa đầu hạ»: «([^»]+)»/.exec(cau("Đọc bài thơ năm chữ (người soạn viết) «Mưa đầu hạ»").q)[1].split(" / ").join("\n"), so: 5, kho: 3, lien: true }
};
// ngắt nhịp từng dòng (dấu “ | ” giữa hai nhịp)
const NHIP = {
  "thuyen-bo": ["Đêm qua | gió lớn", "Sóng vỗ | ầm ầm", "Bố đi | biển xa", "Mẹ ngồi | lặng thầm.", "Em nằm | thao thức", "Nghe gió | ngoài hiên", "Thương thuyền | của bố",
    "Giữa sóng | triền miên.", "Sáng ra | biển lặng", "Nắng hồng | bãi xa", "Cánh buồm | nâu thẫm", "Thuyền bố | về nhà.", "Em chạy | ra đón", "Ôm bố | thật lâu",
    "Mùi biển | mằn mặn", "Bám trên | mái đầu."],
  "mua-sen": ["Tháng năm | về quê ngoại", "Sen nở | kín mặt đầm", "Lá xanh | như chiếc nón", "Hương bay | toả âm thầm.", "Ngoại chèo thuyền | ra sớm",
    "Mặt nước | còn mù sương", "Bàn tay ngoại | nhẹ hái", "Từng bông sen | ngát hương.", "Chiều về, | ngoại ướp trà", "Nhặt nhị vàng | từng chút",
    "Cháu ngồi | xem ngoại làm", "Thơm cả | từng giây phút.", "Xa quê rồi | mới hiểu", "Chén trà ngoại | năm nào", "Có cả | một mùa sen", "Có cả | lòng ngoại trao."],
  "mua-dau-ha": ["Cơn mưa | đầu mùa hạ", "Gõ nhẹ | lên mái trường", "Sân gạch | thơm mùi đất", "Mát dịu | từng con đường.", "Chúng tôi | ùa ra hiên",
    "Ngửa tay | hứng hạt mưa", "Tiếng cười | trong veo quá", "Vang cả | một buổi trưa.", "Mưa tạnh, | nắng lại về", "Lá bàng | xanh non mới",
    "Lòng tôi | như được tắm", "Trong cơn mưa | vừa tới."]
};
const khoCua = (id) => { const t = THO[id], l = dongTho(t.nguon()); if (t.lien) { const r = []; for (let i = 0; i < l.length; i += 4) r.push(l.slice(i, i + 4)); return r; } return t.nguon().split(/\n\s*\n/).map(dongTho).filter((k) => k.length); };
const dongCua = (id) => khoCua(id).flat();
const nhipCua = (id) => NHIP[id].map((x) => x.split(" | ").map((s) => tieng(s).length).join("/"));
const phanLon = (id, ks) => 2 * nhipCua(id).filter((k) => ks.includes(k)).length > NHIP[id].length; // phần lớn các dòng
const capVan = (id) => khoCua(id).map((k) => cuoi(k[1]) + " – " + cuoi(k[3]));
Object.entries(THO).forEach(([id, t]) => {
  const ks = khoCua(id), lines = ks.flat();
  assert.equal(ks.length, t.kho, `${id}: ${t.kho} khổ`);
  ks.forEach((k, j) => assert.equal(k.length, 4, `${id}, khổ ${j + 1}: bốn dòng`));
  lines.forEach((l, i) => assert.equal(tieng(l).length, t.so, `${id}, dòng ${i + 1} («${l}»): ${t.so} tiếng`));
  ks.forEach((k, j) => {
    const c = k.map(cuoi), at = `${id}, khổ ${j + 1}`;
    assert.equal(van(c[1]), van(c[3]), `${at}: dòng 2, dòng 4 hiệp vần («${c[1]}» – «${c[3]}»)`);
    assert.equal(thanh(c[1]), thanh(c[3]), `${at}: hai tiếng hiệp vần cùng thanh bằng hay cùng thanh trắc («${c[1]}» – «${c[3]}»)`);
    assert.ok(van(c[0]) !== van(c[1]) && van(c[2]) !== van(c[3]), `${at}: vần cách (dòng 1, dòng 3 không hiệp vần liền với dòng sau)`);
  });
  assert.ok(NHIP[id], id + ": chưa ghi nhịp ở NHIP");
  assert.deepEqual(NHIP[id].map((x) => x.replace(" | ", " ")), lines, id + ": bảng NHIP khớp từng dòng của bài");
  nhipCua(id).forEach((k, i) => assert.ok(t.so === 4 ? k === "2/2" : k === "2/3" || k === "3/2", `${id}, dòng ${i + 1}: nhịp ${k}`));
});
// đoạn đọc nào cũng toàn dòng ngắn (bài thơ) thì phải có trong THO
const laTho = (ps) => { const l = dongTho(ps.text); return l.length >= 4 && l.every((x) => tieng(x).length <= 6); };
Object.entries(PSG).filter(([, ps]) => laTho(ps)).forEach(([id]) => assert.ok(THO[id], "bài thơ " + id + " chưa có ở THO"));

/* ---------- bảng tiếng Việt ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const trichHet = (q) => [...q.q.matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };
// từ láy: kiểu láy tính bằng code (toàn bộ: hai tiếng chỉ khác thanh; bộ phận: cùng phụ âm đầu hay cùng vần)
const LAY = ["rón rén", "lộp độp", "mênh mông", "khấp khểnh", "hớn hở", "lúi húi", "xào xạc", "thì thầm", "long lanh", "đung đưa", "thong thả", "vi vút",
  "mằn mặn"];
const GOI_TA = { "rón rén": "dáng đi", "lộp độp": "âm thanh", "mênh mông": "khoảng rộng", "khấp khểnh": "hình dáng", "hớn hở": "tâm trạng", "đung đưa": "chuyển động",
  "thong thả": "dáng vẻ", "vi vút": "âm thanh" };
const NGHIA_LAY = { "lúi húi": /cúi|chăm chú/, "thong thả": /chậm rãi|ung dung/, "vi vút": /tiếng sáo/ }; // chữ có trong ý nêu đúng điều từ láy gợi tả
const GHEP = ["bàn ghế", "sông núi", "quần áo", "chao lượn"]; // từ ghép đặt cạnh từ láy trong lựa chọn, ý đúng/sai
const KHONG_LAY = []; // cặp tiếng liền nhau cùng phụ âm đầu hay cùng vần mà không phải từ láy
const kieuLay = (w) => {
  const [a, b] = w.split(" ");
  if (khongThanh(a) === khongThanh(b)) return "toàn bộ";
  if (amDau(a) && amDau(a) === amDau(b)) return "âm đầu";
  return van(a) === van(b) ? "vần" : null;
};
LAY.forEach((w) => assert.ok(kieuLay(w), "từ láy ở LAY phải có tiếng lặp: " + w));
GHEP.forEach((w) => assert.ok(!kieuLay(w), "từ ghép ở GHEP không có dáng láy: " + w));
const layTrong = (s) => {
  const r = [];
  String(s).normalize("NFC").split(/[,.;:!?«»“”()–]/).forEach((v) => {
    const w = tieng(v.toLowerCase());
    for (let i = 0; i + 1 < w.length; i++) {
      const c = w[i] + " " + w[i + 1];
      if (LAY.includes(c)) r.push(c);
      else assert.ok(!kieuLay(c) || KHONG_LAY.includes(c), `cặp «${c}» có dáng láy: ghi vào LAY hay KHONG_LAY`);
    }
  });
  return r;
};
// mở rộng thành phần câu: “trạng ngữ | chủ ngữ | vị ngữ” (thứ tự như trong câu); “_” nối các tiếng của một từ
const phanCau = (s) => { const [tn, cn, vn] = s.split(" | ").map((x) => x.trim()); return { tn, cn, vn }; };
const khop = (s, cauThat) => { const o = phanCau(s); assert.equal(chuThuong([o.tn, o.cn, o.vn].join(" ")), chuThuong(cauThat), "bảng thành phần khớp câu: " + cauThat); return o; };
const soTu = (s) => s.replace(/[.,!?;:]/g, " ").split(/\s+/).filter(Boolean).length; // “_” nối tiếng của một từ
const dauCuoi = (s) => (/[.?!]$/.exec(s.trim()) || [""])[0];
const TP = { tn: "trạng ngữ", cn: "chủ ngữ", vn: "vị ngữ" };
// điều mỗi thành phần cho người đọc biết (ý của lựa chọn ở câu so hai câu, câu rút gọn): trạng ngữ: lúc nào, dịp nào, ở đâu; chủ ngữ: ai,
// cái gì; vị ngữ: làm gì, làm cái gì, cho ai, ra sao
const Y_TP = { tn: /dịp nào|lúc nào|khi nào|chỗ nào|ở đâu/, cn: /nào đã|là ai/, vn: /cái gì|cây gì|cho ai|ra sao|bao nhiêu/ };
const yTP = (o) => { const k = Object.keys(Y_TP).filter((x) => Y_TP[x].test(o)); return k.length ? k : ["không"]; };
// nói giảm nói tránh: cụm từ nói giảm nói tránh có trong các câu của kho; tác dụng (ý của lựa chọn ở câu hỏi “nhằm điều gì”)
const NOI_GIAM = ["đã có tuổi", "chưa thành công", "hơi đầy đặn", "còn khó khăn", "yên nghỉ", "chưa thật mạch lạc"];
const TAC_DUNG_NG = /nhẹ nhàng|tế nhị|lịch sự|đỡ đau buồn/;
// nghĩa của từ ngữ: cụm từ cho thấy từ được dùng theo nghĩa gốc, nghĩa chuyển; nghĩa của cụm từ; nghĩa của các từ ngữ để chọn
const GOC_CHUYEN = {
  "chân": { goc: ["trẹo chân"], chuyen: ["chân núi", "chân trời", "một chân"] },
  "mắt": { goc: ["dụi mắt", "mỏi mắt", "đôi mắt"], chuyen: ["nhiều mắt"] }
};
const nghiaDung = (s, tu) => {
  const g = GOC_CHUYEN[tu], k = ["goc", "chuyen"].filter((x) => g[x].some((c) => coCum(s, c)));
  assert.equal(k.length, 1, `câu «${s}»: từ «${tu}» cần đúng một nghĩa ở GOC_CHUYEN`);
  return k[0];
};
const NGHIA_CUM = { "chạm vào trái tim": /xúc động/, "nảy lửa": /gay gắt/ };
const TU_CHON = { "chung tay": "cùng góp sức", "khoanh tay": "đứng nhìn, không làm", "bó tay": "chịu, hết cách", "trắng tay": "mất hết",
  "đầu tàu": "đi đầu, dẫn dắt", "đầu bếp": "nấu ăn", "đầu têu": "bày trò nghịch", "đầu nguồn": "nơi dòng sông bắt đầu" };

/* ---------- đáp án tính lại bằng code ---------- */
const noiDung = (q, i) => q.a[i]; // ý về nội dung, cảm xúc: đọc tay
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const doan = (q) => " " + chuThuong(PSG[q.p].text) + " ";
// câu hỏi chi tiết của đoạn đọc: mọi chữ ở co có trong đoạn; mỗi lựa chọn sai có một chữ ở khong mà đoạn không có
const chiTiet = (co, khong) => (q) => {
  co.forEach((c) => assert.ok(doan(q).includes(" " + chuThuong(c) + " "), ten.get(q) + ": đoạn đọc có «" + c + "»"));
  q.o.slice(1).forEach((o, i) => assert.ok(coCum(o, khong[i]) && !doan(q).includes(" " + chuThuong(khong[i]) + " "), ten.get(q) + ": lựa chọn sai «" + o + "» nói điều đoạn không có (" + khong[i] + ")"));
  return null;
};
const CHECKS = [
  // thơ: cặp vần, nhịp, số tiếng, tiếng hiệp vần
  { id: S.de1, has: "Ở khổ thơ đầu, hai tiếng nào được gieo vần", right: (q) => motCai(q.o.filter((o) => { const [a, b] = o.split(" – "); return van(a) === van(b) && khoCua("thuyen-bo")[0].map(cuoi).includes(a) && khoCua("thuyen-bo")[0].map(cuoi).includes(b); }), "cặp vần khổ đầu") },
  { id: S.de1, has: "Với bài thơ «Thuyền bố về»", right: (q) => yTf(q, [
    [/^Từ «mằn mặn» là từ ghép/, () => !kieuLay("mằn mặn") && dongCua("thuyen-bo").some((l) => coCum(l, "mằn mặn"))],
    [/ngắt nhịp 2\/2/, () => phanLon("thuyen-bo", ["2/2"])],
    [/^Hai khổ đầu tả đêm giông gió, hai khổ cuối tả buổi sáng biển lặng/, (q2, i) => /gió lớn/.test(khoCua("thuyen-bo")[0][0]) && /biển lặng/.test(khoCua("thuyen-bo")[2][0]) && noiDung(q2, i)],
    [/^Hình ảnh «Mùi biển mằn mặn \/ Bám trên mái đầu»/, (q2, i) => dongCua("thuyen-bo").slice(-2).join(" / ") === "Mùi biển mằn mặn / Bám trên mái đầu." && noiDung(q2, i)]]) },
  { id: S.de2, has: "Theo khổ thơ thứ hai, ngoại đi hái sen vào lúc nào", right: (q) => {
    const k = khoCua("mua-sen")[1].join(" ");
    assert.ok(/ra sớm/.test(k) && /mù sương/.test(k), "khổ hai: ngoại ra từ sớm, mặt nước còn mù sương");
    return motCai(q.o.filter((o) => /^Sáng sớm/.test(o) && coCum(o, "mù sương")), "sáng sớm"); } },
  { id: S.de2, has: "Bàn về cách gieo vần, ngắt nhịp và cảm xúc của bài thơ «Mùa sen quê ngoại»", right: (q) => yTf(q, [
    [/^Mỗi dòng có năm tiếng, phần lớn các dòng ngắt nhịp 2\/3 hoặc 3\/2/, () => dongCua("mua-sen").every((l) => tieng(l).length === 5) && phanLon("mua-sen", ["2/3", "3/2"])],
    [/^Hai tiếng «nón» và «thầm» ở khổ đầu hiệp vần/, () => { const c = khoCua("mua-sen")[0].map(cuoi); assert.ok(c.includes("nón") && c.includes("thầm"), "«nón», «thầm» cuối dòng khổ đầu"); return van("nón") === van("thầm"); }],
    [/^Khổ cuối là lời người cháu kể lại cách ướp trà/, noiDung],
    [/^Hai dòng «Cháu ngồi xem ngoại làm \/ Thơm cả từng giây phút»/, (q2, i) => khoCua("mua-sen")[2].slice(2).join(" / ") === "Cháu ngồi xem ngoại làm / Thơm cả từng giây phút." && noiDung(q2, i)]]) },
  // chi tiết của đoạn đọc
  { id: S.de1, has: "những loài chim nào tìm đến cây gạo", right: chiTiet(["chim sáo", "chim chào mào"], ["chim sẻ", "cò trắng", "chim én"]) },
  { id: S.de2, has: "Khi đàn vịt chạy toán loạn, Sơn đã làm gì", right: (q) => { assert.ok(doan(q).includes(" sơn đứng lại lấy hơi "), "Sơn đứng lại gọi"); assert.ok(/Thằng Hải .* cầm cành tre/.test(PSG["dan-vit"].text), "người cầm cành tre là Hải"); return null; } },
  { id: S.de2, has: "Khuê đã làm những việc gì để chăm luống cải", right: chiTiet(["xách bình nước", "xới nhẹ quanh luống", "lá khô", "tấm bìa cũ"], ["bón", "lao công", "ngày thu hoạch"]) },
  { id: S.de2, has: "người trong làng sang bờ bên kia bằng cách nào", right: chiTiet(["cây cầu bê tông đã nối hai bờ"], ["vẫn ngồi đò", "phà", "lội"]) },
  // Viết: bài tóm tắt mẫu đúng số câu, số chữ đề yêu cầu; bài thơ «Mưa đầu hạ»: thang chấm nêu đúng nhịp, cặp vần
  { id: S.de1, has: "Hãy tóm tắt câu chuyện theo hai yêu cầu khác nhau về độ dài", right: (q) => {
    const a = /a\) bằng một câu \(khoảng (\d+)–(\d+) chữ\)/.exec(q.q), b = /b\) bằng một đoạn văn khoảng (\d+)–(\d+) câu \(chừng (\d+)–(\d+) chữ\)/.exec(q.q);
    const xa = /^a\) Một câu \(khoảng (\d+) chữ\): (.+)$/m.exec(q.x), xb = /^b\) Đoạn văn \((\d+) câu, khoảng (\d+) chữ\): (.+)$/m.exec(q.x);
    assert.ok(a && b && xa && xb && q.x.startsWith("Bài tóm tắt gợi ý:"), "đề, lời giải ghi đủ hai yêu cầu về độ dài");
    const caua = xa[2].split(/(?<=[.!?])\s+/).filter(Boolean), chua = tieng(xa[2]).length;
    assert.ok(caua.length === 1 && chua >= +a[1] && chua <= +a[2] && Math.abs(chua - +xa[1]) <= 3, `bản một câu: ${caua.length} câu, ${chua} chữ`);
    const caub = xb[3].split(/(?<=[.!?])\s+/).filter(Boolean), chub = tieng(xb[3]).length;
    assert.ok(caub.length >= +b[1] && caub.length <= +b[2] && chub >= +b[3] && chub <= +b[4], `đoạn văn tóm tắt: ${caub.length} câu, ${chub} chữ`);
    assert.ok(caub.length === +xb[1] && Math.abs(chub - +xb[2]) <= 5, `lời giải ghi ${xb[1]} câu, ${xb[2]} chữ; đếm được ${caub.length} câu, ${chub} chữ`);
    const truyen = /«([^»]+)»$/.exec(q.q)[1];
    assert.ok(tieng(truyen).length > 1.8 * chub, "câu chuyện dài hơn hẳn bài tóm tắt");
    return null; } },
  { id: S.de2, has: "Đọc bài thơ năm chữ (người soạn viết) «Mưa đầu hạ»", right: (q) => {
    const cap = capVan("mua-dau-ha").join(", "), r = q.rubric.map((x) => x.c).join(" ");
    assert.ok(r.includes("nhịp 2/3, 3/2") && r.includes("vần " + cap), "thang chấm nêu đúng nhịp 2/3, 3/2 và các cặp vần " + cap);
    assert.ok(/mỗi dòng năm tiếng/.test(r), "bài «Mưa đầu hạ» mỗi dòng năm tiếng");
    return null; } },
  // mở rộng thành phần câu
  { id: S.de1, has: "Trạng ngữ của câu (người soạn viết) «Trên triền đồi sau bản", right: (q) => { const o = khop("Trên triền đồi sau bản | hoa mận | nở trắng xoá như tuyết.", trich(q)); return motCai(q.o.filter((x) => chuThuong(x) === chuThuong(o.tn)), "trạng ngữ"); } },
  { id: S.de2, has: "Chủ ngữ của câu (người soạn viết) «Chiếc cặp sách màu xanh", right: (q) => { const o = khop(" | Chiếc cặp sách màu xanh mẹ mua từ đầu năm | vẫn còn mới tinh.", trich(q)); return motCai(q.o.filter((x) => chuThuong(x) === chuThuong(o.cn)), "chủ ngữ"); } },
  { id: S.de1, has: "So sánh hai câu (người soạn viết): (1) «Hôm qua, lớp tôi trồng cây.»", right: (q) => {
    const [c1, c2] = trichHet(q), a = khop("Hôm qua | lớp tôi | trồng cây.", c1), b = khop("Hôm qua, trong buổi lao động đầu năm học | lớp tôi | trồng cây.", c2);
    const doi = Object.keys(TP).filter((k) => chuThuong(a[k]) !== chuThuong(b[k]));
    assert.deepEqual(doi, ["tn"], "hai câu chỉ khác trạng ngữ"); assert.ok(soTu(b.tn) > soTu(a.tn), "trạng ngữ câu (2) dài hơn");
    return motCai(q.o.filter((o) => yTP(o).join() === doi.join()), "điều trạng ngữ mở rộng cho biết"); } },
  { id: S.de2, has: "Rút gọn vị ngữ của câu (người soạn viết)", right: (q) => {
    const [c1, c2] = trichHet(q), a = khop(" | Bà tôi | tỉ_mẩn khâu lại từng chiếc cúc_áo cho cả nhà.", c1), b = khop(" | Bà tôi | khâu.", c2);
    const mat = Object.keys(TP).filter((k) => chuThuong(a[k]) !== chuThuong(b[k]));
    assert.deepEqual(mat, ["vn"], "chỉ vị ngữ bị rút gọn"); assert.equal(soTu(b.vn), 1, "vị ngữ rút gọn còn một từ");
    return motCai(q.o.filter((o) => yTP(o).join() === mat.join()), "điều câu rút gọn mất đi"); } },
  { id: S.de2, has: "Bạn Hà viết lại câu (người soạn viết) «Lá rơi.»", right: (q) => {
    const g = khop(" | Lá | rơi.", trich(q));
    const BANG = { "Những chiếc lá bàng đỏ thắm rơi.": " | Những chiếc lá_bàng đỏ_thắm | rơi.", "Cuối thu, lá rơi.": "Cuối thu | lá | rơi.",
      "Lá rơi lả tả xuống mặt hồ.": " | Lá | rơi lả_tả xuống mặt hồ.", "Lá rơi, lá rơi.": " | Lá | rơi, lá rơi." };
    return q.o.map((y) => {
      const m = /^«([^»]+)»: (.+)$/.exec(y), o = khop(BANG[m[1]], m[1]);
      const mr = Object.keys(TP).filter((k) => chuThuong(o[k]) !== chuThuong(g[k]) && soTu(o[k]) >= 2 && soTu(o[k]) > soTu(g[k]) && chuThuong(o[k]).includes(chuThuong(g[k]) || "@"));
      const moi = chuThuong(m[1]).split(" ").filter((t) => !chuThuong(g.cn + " " + g.vn).split(" ").includes(t));
      const k = Object.keys(TP).find((x) => m[2].startsWith(TP[x][0].toUpperCase() + TP[x].slice(1)) || m[2].startsWith(TP[x]));
      if (k) return mr.length === 1 && mr[0] === k;
      assert.ok(/cho biết thêm nhiều điều/.test(m[2]), "ý nói câu có thêm thông tin"); return moi.length > 0; }); } },
  { id: S.de1, has: "Câu (người soạn viết) «Mặt trời mọc.»", right: (q) => {
    const g = khop(" | Mặt_trời | mọc.", trich(q));
    const B = [" | Mặt_trời | mọc đỏ_rực sau rặng phi_lao ngoài bãi_biển.", "Sáng sớm nay, khi cả xóm còn đang ngủ | mặt_trời | mọc.",
      " | Mặt_trời của những ngày hè oi_ả nơi quê tôi | mọc.", "A | mặt_trời | mọc rồi kìa, các bạn ơi, ra mà xem!"];
    const dat = q.o.map((s, i) => { const o = khop(B[i], s); return dauCuoi(s) === dauCuoi(trich(q)) && soTu(o.vn) >= 2 && soTu(o.vn) > soTu(g.vn) && ["tn", "cn"].every((k) => chuThuong(o[k]) === chuThuong(g[k])); });
    assert.deepEqual(dat, q.o.map((_, i) => i === 0), "chỉ đáp án mở rộng vị ngữ, giữ chủ ngữ, không thêm trạng ngữ, giữ kiểu câu");
    assert.ok(coCum(q.o[0], "đỏ rực") && /sau .* ngoài /.test(q.o[0]), "vị ngữ mở rộng có màu sắc, nơi chốn");
    return null; } },
  // từ láy
  { id: S.de1, has: "từ láy gợi tả dáng đi. Từ láy ấy là", right: (q) => { const l = motCai(layTrong(trich(q)), "từ láy trong câu"); assert.equal(GOI_TA[l], "dáng đi"); return l; } },
  { id: S.de1, has: "từ nào mô phỏng tiếng mưa rơi", right: (q) => { q.o.forEach((o) => assert.ok(LAY.includes(o) && GOI_TA[o], "phương án ở LAY, GOI_TA: " + o)); return motCai(q.o.filter((o) => GOI_TA[o] === "âm thanh"), "mô phỏng âm thanh"); } },
  { id: S.de1, has: "Từ láy «lúi húi»", right: (q) => { assert.deepEqual(layTrong(trichHet(q)[1]), ["lúi húi"]); return motCai(q.o.filter((o) => NGHIA_LAY["lúi húi"].test(o)), "điều «lúi húi» gợi tả"); } },
  { id: S.de2, has: "Dòng nào dưới đây gồm toàn từ láy", right: (q) => motCai(q.o.filter((o) => o.split(", ").every((w) => { assert.ok(LAY.includes(w) || GHEP.includes(w), "từ ở LAY hay GHEP: " + w); return LAY.includes(w); })), "dòng toàn từ láy") },
  { id: S.de2, has: "có một từ láy gợi tả chuyển động", right: (q) => { const l = motCai(layTrong(trich(q)), "từ láy trong câu"); assert.equal(GOI_TA[l], "chuyển động"); return l; } },
  { id: S.de2, has: "Đọc câu (người soạn viết): «Ngoài bãi sông", right: (q) => { const s = trich(q), co = layTrong(s); return yTf(q, [
    [/^«chao lượn» là từ láy/, () => co.includes("chao lượn")],
    [/^«thong thả» gợi/, (q2, i) => co.includes("thong thả") && NGHIA_LAY["thong thả"].test(q2.o[i])],
    [/^«vi vút» mô phỏng/, (q2, i) => co.includes("vi vút") && GOI_TA["vi vút"] === "âm thanh" && NGHIA_LAY["vi vút"].test(q2.o[i])],
    [/^Các từ láy trong câu làm cảnh chiều trở nên ồn ào/, () => co.some((w) => /ồn|ầm/.test(w))]]); } },
  // nói giảm nói tránh
  { id: S.de1, has: "nói về tuổi tác theo cách nói giảm nói tránh", right: (q) => motCai(q.o.filter((o) => NOI_GIAM.some((c) => coCum(o, c))), "câu nói giảm nói tránh") },
  { id: S.de2, has: "nói về hoàn cảnh một gia đình bằng cách nói giảm nói tránh", right: (q) => motCai(q.o.filter((o) => NOI_GIAM.some((c) => coCum(o, c))), "câu nói giảm nói tránh") },
  { id: S.de1, has: "Cụm từ nói giảm nói tránh trong câu là", right: (q) => motCai(NOI_GIAM.filter((c) => coCum(trich(q), c)), "cụm nói giảm nói tránh trong câu") },
  { id: S.de2, has: "dùng một cụm từ để nói tránh cái chết", right: (q) => motCai(NOI_GIAM.filter((c) => coCum(trich(q), c)), "cụm nói giảm nói tránh trong câu") },
  { id: S.de1, has: "thay cho «Bạn Tùng béo.»", right: (q) => { assert.ok(coCum(trich(q), "hơi đầy đặn")); return motCai(q.o.filter((o) => TAC_DUNG_NG.test(o)), "tác dụng của cách nói giảm nói tránh"); } },
  { id: S.de2, has: "Cô giáo nói như vậy nhằm điều gì", right: (q) => { assert.ok(NOI_GIAM.some((c) => coCum(trich(q), c))); return motCai(q.o.filter((o) => TAC_DUNG_NG.test(o)), "tác dụng của cách nói giảm nói tránh"); } },
  // nghĩa của từ ngữ trong ngữ cảnh
  { id: S.de1, has: "từ «chân» được dùng theo nghĩa gốc", right: (q) => motCai(q.o.filter((o) => nghiaDung(o, "chân") === "goc"), "nghĩa gốc của «chân»") },
  { id: S.de2, has: "Từ «mắt» được dùng theo nghĩa chuyển", right: (q) => motCai(q.o.filter((o) => nghiaDung(o, "mắt") === "chuyen"), "nghĩa chuyển của «mắt»") },
  { id: S.de1, has: "Cụm từ «chạm vào trái tim»", right: (q) => { assert.ok(coCum(trichHet(q)[1], "chạm vào trái tim")); return motCai(q.o.filter((o) => NGHIA_CUM["chạm vào trái tim"].test(o)), "nghĩa của cụm từ"); } },
  { id: S.de2, has: "Cụm từ «nảy lửa»", right: (q) => { assert.ok(coCum(trichHet(q)[1], "nảy lửa")); return motCai(q.o.filter((o) => NGHIA_CUM["nảy lửa"].test(o)), "nghĩa của cụm từ"); } },
  { id: S.de1, has: "dựng lại mái nhà cho cụ Tư", right: (q) => { q.o.forEach((o) => assert.ok(TU_CHON[o], "phương án ở TU_CHON: " + o)); assert.ok(/dựng lại/.test(trich(q))); return motCai(q.o.filter((o) => TU_CHON[o] === "cùng góp sức"), "cùng góp sức dựng lại nhà"); } },
  { id: S.de2, has: "Quân luôn là ___", right: (q) => { q.o.forEach((o) => assert.ok(TU_CHON[o], "phương án ở TU_CHON: " + o)); assert.ok(/xung phong làm trước/.test(trich(q))); return motCai(q.o.filter((o) => TU_CHON[o] === "đi đầu, dẫn dắt"), "người đi đầu"); } }
];
let n = 0;
const daTinh = new Set();
const soDapAn = (q, want, at) => {
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
};
CHECKS.forEach((c) => {
  const q = cau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  n++; daTinh.add(q);
  if (want !== null) soDapAn(q, want, at);
});
// nói giảm nói tránh: câu hỏi chọn câu thì chỉ đáp án có cụm ở NOI_GIAM
kho.filter((q) => q.topic === "Nói giảm nói tránh" && q.type === "mc" && /^Câu \(người soạn viết\) nào/.test(q.q)).forEach((q) => {
  assert.deepEqual(q.o.map((o) => NOI_GIAM.some((c) => coCum(o, c))), q.o.map((_, i) => i === 0), ten.get(q) + ": chỉ đáp án nói giảm nói tránh");
});
const TV = ["Mở rộng thành phần câu bằng cụm từ", "Từ láy", "Nói giảm nói tránh", "Nghĩa của từ ngữ trong ngữ cảnh"];
assert.deepEqual(kho.filter((q) => TV.includes(q.topic) && !daTinh.has(q)).map((q) => ten.get(q)), [], "câu tiếng Việt chưa tính lại đáp án");
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) có trong đoạn đọc (hay tên đoạn đọc)
const NGOAI_DOAN = [];
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.type === "tf4" ? q.o : []).forEach((s) => [...String(s).matchAll(/«([^»]+)»/g)].forEach((m) => {
      // «ầm – thầm»: cặp tiếng (vần), mỗi tiếng có trong đoạn; « / » ngăn hai dòng thơ; «âm»: vần của một tiếng trong đoạn
      const phan = /^\S+ – \S+$/.test(m[1]) ? m[1].split(" – ") : [m[1].replace(/ \/ /g, " ")];
      const laVan = (c) => /^\S+$/.test(c) && tieng(PSG[q.p].text).some((t) => van(t) === khongThanh(c) && amDau(t));
      phan.filter((c) => !T.includes(" " + chuThuong(c) + " ") && !laVan(c) && !NGOAI_DOAN.includes(`${ten.get(q)}: «${c}»`)).forEach((c) => thieu.push(`${ten.get(q)}: «${c}»`));
    }));
  });
  assert.deepEqual(thieu, [], "chữ trích không có trong đoạn đọc");
}

/* ---------- ma trận, đoạn đọc, câu Viết ---------- */
const M = p.pool.matrix, cells = Object.values(M), TOPICS = Object.keys(M);
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
assert.ok(kho.every((q) => [1, 2, 3].includes(q.lv)), "câu nào trong kho cũng cần lv");
assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [10, 8, 7], "ma trận 10 Biết, 8 Hiểu, 7 Vận dụng");
assert.equal(sum(cells.map(sum)), p.n, "ma trận đủ số câu của đề");
assert.equal(TOPICS[TOPICS.length - 1], "Viết", "chủ đề Viết đứng cuối ma trận");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// đúng chữ chủ đề của kho cuối kì I (đề “Ôn chủ đề” rút chung)
const k1 = [bank(CK1.de1), bank(CK1.de2), bank(CK1.pool)];
assert.ok(k1.every(Boolean), "có kho Ngữ văn 7 cuối kì I");
const M1 = Object.keys(k1[2].pool.matrix);
TOPICS.forEach((t) => assert.ok(M1.includes(t), "chủ đề có trong ma trận kho cuối kì I: " + t));
const BAI = ["Bầu trời tuổi thơ", "Khúc nhạc tâm hồn"];
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, BAI, "hai chủ đề đọc hiểu theo tên Bài 1, 2, đứng đầu ma trận");
docHieu.forEach((t) => {
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [2, 2, 2], t + ": ma trận [2, 2, 2]");
  [S.de1, S.de2].forEach((id) => {
    const qs = kho.filter((q) => q.topic === t && q.src === id), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, `${id}, ${t}: hai đoạn`);
    ps.forEach((pp) => assert.deepEqual(qs.filter((q) => q.p === pp).map((q) => q.lv), [1, 2, 3], `${id}, ${t}, đoạn ${pp}: 3 câu mức 1-2-3`));
  });
});
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
Object.values(PSG).forEach((ps) => assert.ok(/ \(người soạn viết\)$/.test(ps.title), "đoạn đọc người soạn viết: " + ps.title));
// Bài 1: hai truyện mỗi đề; Bài 2: một bài thơ (Đề 1 bốn chữ, Đề 2 năm chữ) và một bài tản văn mỗi đề
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
[S.de1, S.de2].forEach((id, i) => {
  doanCua(id, BAI[0]).forEach((pp) => assert.ok(!laTho(PSG[pp]) && PSG[pp].text.length > 900, `${id}: Bài 1 là truyện (${pp})`));
  const b2 = doanCua(id, BAI[1]), tho = b2.filter((pp) => THO[pp]);
  assert.equal(tho.length, 1, id + ": Bài 2 có đúng một bài thơ");
  assert.equal(THO[tho[0]].so, [4, 5][i], id + ": bài thơ của Bài 2 " + ["bốn", "năm"][i] + " chữ");
  b2.filter((pp) => !THO[pp]).forEach((pp) => assert.ok(!laTho(PSG[pp]) && / tôi /.test(" " + chuThuong(PSG[pp].text) + " "), `${id}: Bài 2 có bài tản văn xưng «tôi» (${pp})`));
});
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
// tiếng Việt theo các mục Thực hành tiếng Việt Bài 1, 2; mỗi chủ đề 3 câu mỗi đề, cùng câu của kho cuối kì I đủ 10 câu chấm tự động
const MA_TV = { "Mở rộng thành phần câu bằng cụm từ": [1, 1, 1], "Từ láy": [2, 1, 0], "Nói giảm nói tránh": [2, 1, 0], "Nghĩa của từ ngữ trong ngữ cảnh": [1, 1, 1] };
assert.deepEqual(TOPICS.filter((t) => !BAI.includes(t) && t !== "Viết"), Object.keys(MA_TV), "bốn chủ đề tiếng Việt, đúng chữ chủ đề của kho cuối kì I");
Object.entries(MA_TV).forEach(([t, v]) => {
  assert.deepEqual(M[t], v, t + ": ô của ma trận");
  const co = kho.concat(k1[2].questions).filter((q) => q.topic === t && q.type !== "essay").length;
  assert.ok(co >= 10, `${t}: ${co} câu chấm tự động cùng kho cuối kì I (cần từ 10)`);
});
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), 4, "câu Viết 4 điểm như kho cuối kì I: " + ten.get(q));
  assert.ok(q.rubric.every((r) => Math.round(r.p * 4) === r.p * 4 && r.p > 0), "điểm từng ý chia hết cho 0,25: " + ten.get(q));
  assert.ok(/^(Dàn ý gợi ý|Bài tóm tắt gợi ý)/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý, bài mẫu gợi ý: " + ten.get(q));
});
// hai kiểu bài Viết của Bài 1–2 có trong kho: tóm tắt văn bản theo yêu cầu về độ dài (Đề 1), đoạn văn ghi lại cảm xúc về một bài thơ (Đề 2)
const KIEU = [/tóm tắt câu chuyện theo hai yêu cầu khác nhau về độ dài/, /bài thơ (bốn|năm) chữ .*(đoạn văn .*cảm xúc|cảm xúc .*đoạn văn)/];
KIEU.forEach((re) => assert.ok(viet.filter((q) => re.test(q.q)).length >= 1, "kiểu bài Viết: " + re));
assert.deepEqual([S.de1, S.de2].map((id) => KIEU.findIndex((re) => re.test(viet.find((q) => q.src === id).q))), [0, 1], "câu Viết của Đề 1 là tóm tắt, của Đề 2 là đoạn văn cảm xúc");

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(new Set(tf4.map((q) => q.a.filter(Boolean).length)).size >= 2, "câu đúng/sai 4 ý không cùng số ý đúng");
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// gọi người làm bài là «bạn» (trừ lời dẫn trong ngoặc), lời giải không nói “ý thứ hai”, “phương án A” (app xáo ý, phương án)
kho.forEach((q) => assert.ok(!/(của em|(?<![Cc]ác )em hãy|Em hãy|theo em|Theo em|em chọn|(^|[\s(])em (có|nên|cần)\b)/.test([q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").replace(/«[^»]*»|“[^”]*”/g, "")), "gọi người làm bài là «bạn»: " + ten.get(q)));
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|đáp án) [A-D]\b/i.test([q.x].concat(q.o || []).join(" ")), "nhắc vị trí của ý, phương án: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai (ngưỡng như tests/tin-congnghe4-ck2.js); các lựa chọn không trùng nhau; ba lựa chọn sai không
// cùng mở đầu một chữ mà đáp án thì không
const mcs = kho.filter((q) => q.type === "mc");
mcs.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length)), dau = q.o.map((o) => o.split(" ")[0]);
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  assert.ok(!(q.o.length >= 4 && dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu một chữ: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất (hơn hẳn mọi lựa chọn sai): mỗi kiểu không quá một phần ba, cả hai kiểu cộng lại từ một
// phần sáu số câu nhiều lựa chọn (để người làm không đoán theo độ dài)
let dai, ngan;
{
  const khac = mcs.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  dai = khac.filter((q) => hon(q, (a, b) => a > b)).length; ngan = khac.filter((q) => hon(q, (a, b) => a < b)).length;
  assert.ok(3 * dai <= khac.length, `đáp án là lựa chọn dài nhất ở ${dai}/${khac.length} câu nhiều lựa chọn`);
  assert.ok(3 * ngan <= khac.length, `đáp án là lựa chọn ngắn nhất ở ${ngan}/${khac.length} câu nhiều lựa chọn`);
  assert.ok(6 * (dai + ngan) >= khac.length, `đáp án là lựa chọn dài nhất hay ngắn nhất chỉ ở ${dai + ngan}/${khac.length} câu`);
}
// đáp án không là lựa chọn duy nhất có chữ (cặp hai chữ) của nhãn chủ đề, như tests/soat-nhap.js
mcs.forEach((q) => {
  const c = chuThuong(q.topic).split(" ");
  const tu = c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|lên|giữa|từ|đến|năm|nay|sau)( |$)/u.test(w));
  tu.forEach((w) => { const co = q.o.map((o) => (" " + chuThuong(o) + " ").includes(" " + w + " ")); assert.ok(!(co[0] && !co.slice(1).some(Boolean)), `${ten.get(q)}: chỉ đáp án có chữ “${w}” của nhãn chủ đề`); });
});

/* ---------- đề bài không trùng câu nào khác trong file ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "7-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 6 và các kho Ngữ văn 7 khác ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của kho kia và số cặp chung từ một nửa số cặp của câu ít cặp hơn thì
   báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu của hai file. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của các kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "đúng hay sai", "câu nào dưới đây", "dưới đây", "có tác dụng gì", "trong câu",
    "nói giảm nói tránh", "theo văn bản", "theo bạn", "bài thơ", "văn bản", "người viết", "nhân vật", "từ láy", "cụm từ", "nghĩa chuyển", "nghĩa gốc"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const khac = BANKS.filter((b) => b.file === "6-van.js" || (b.file === "7-van.js" && !/^van7-gk1-/.test(b.id)));
  assert.ok(khac.some((b) => b.file === "6-van.js"), "có kho Ngữ văn 6");
  const cu = khac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => Object.assign({}, q, { kho: b.id })));
  const ca = cu.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const P = cu.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return P.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.kho}: ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 6, Ngữ văn 7 khác:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 6 hay kho Ngữ văn 7 khác");
  const chuCu = " " + khac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuCu.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 6, Ngữ văn 7 khác: ${c}`)));
}

/* ---------- so với kho cuối kì I cùng môn (như tests/van12-gk1.js) ---------- */
const kho1 = k1[2].questions;
const ten1 = new Map(kho1.map((q) => [q, "ck1:" + q.src.replace("van7-ck1-", "") + "#" + (kho1.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
{
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const cu = new Set(kho1.map(dap).filter(Boolean));
  kho.forEach((q) => assert.ok(!cu.has(dap(q)), "đáp án trùng một câu của kho cuối kì I: " + ten.get(q)));
  // đề bài câu cùng chủ đề không trùng chuỗi 6 từ (bỏ cách hỏi chung ở TU_CHUNG, như tests/soat-nhap.js)
  const c6 = (s) => { let t = " " + tuDL(s).join(" ") + " "; TU_CHUNG.forEach((c) => { t = t.split(" " + tuDL(c).join(" ") + " ").join(" | "); }); const w = t.split(" ").filter(Boolean), r = new Set(); for (let i = 0; i + 6 <= w.length; i++) { const c = w.slice(i, i + 6); if (!c.includes("|")) r.add(c.join(" ")); } return r; };
  kho.forEach((q) => kho1.filter((o) => o.topic === q.topic).forEach((o) => {
    const chung = [...c6(q.q)].filter((x) => c6(o.q).has(x));
    assert.deepEqual(chung, [], `chuỗi 6 từ của đề bài trùng câu cùng chủ đề của kho cuối kì I: ${ten.get(q)} ~ ${ten1.get(o)}`);
  }));
  // câu ví dụ trong «» của câu tiếng Việt không dùng lại ví dụ của kho cuối kì I
  const vd = (q) => (q.q.match(/«[^»]{12,}»/g) || []).concat(q.o || []).map(gocChu).filter((s) => s.length >= 12);
  const cuVd = new Set(kho1.flatMap(vd));
  kho.filter((q) => !q.p).forEach((q) => vd(q).forEach((s) => assert.ok(!cuVd.has(s), "câu ví dụ dùng lại của kho cuối kì I: " + ten.get(q))));
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => {
    const qs = d.questions.filter((q) => q.topic === t), ps = [...new Set(qs.map((q) => q.p))];
    assert.equal(ps.length, 2, t + ": rút hai đoạn");
    ps.forEach((pp) => assert.equal(qs.filter((q) => q.p === pp).length, 3, t + ": rút trọn đoạn " + pp));
  });
  d.questions.forEach((q) => seen.add(Quiz.key(q)));
}
assert.equal(seen.size, kho.length, "400 lần rút thử phải gặp đủ câu của kho");
// học sinh đã làm hết một đề cố định (đúng cả) thì đề ngẫu nhiên không rút lại câu của đề đó
[S.de1, S.de2].forEach((lam) => {
  const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
  for (let k = 0; k < 30; k++) {
    const d = Quiz.draw(p, hist);
    assert.equal(d.notes.length, 0); assert.equal(d.questions.length, p.n);
    assert.ok(d.questions.every((q) => q.src !== lam), `đã làm hết ${lam} thì không rút lại câu của đề đó`);
  }
});
// đề “Ôn chủ đề” (Phiên UX14): rút chung câu cùng chủ đề của mọi kho Ngữ văn 7; chủ đề có từ 10 câu chấm tự động thì rút 10 câu, đoạn đọc
// đi trọn (nhiều nhất một đoạn lấy một phần, không quá ⌈10/3⌉ đoạn)
const VAN7 = BANKS.filter((b) => b.file === "7-van.js");
TOPICS.filter((t) => t !== "Viết").forEach((t) => {
  const tb = Quiz.topicBank(VAN7, t, { id: "chu-de", title: t });
  const co = VAN7.flatMap((b) => b.questions.filter((q) => (!b.pool || q.src === b.id) && q.topic === t && q.type !== "essay")).length;
  assert.equal(tb.questions.length, co, `Ôn chủ đề «${t}»: các kho có ${co} câu`);
  assert.ok(co >= Quiz.TOPIC_N, `Ôn chủ đề «${t}»: có ${co} câu, cần từ ${Quiz.TOPIC_N}`);
  assert.equal(tb.n, Quiz.TOPIC_N, `Ôn chủ đề «${t}»: rút ${Quiz.TOPIC_N} câu`);
  for (let k = 0; k < 40; k++) {
    const d = Quiz.draw(tb);
    assert.equal(d.notes.length, 0, `Ôn chủ đề «${t}»: rút có ghi chú`);
    assert.equal(d.questions.length, tb.n);
    const ps = [...new Set(d.questions.filter((q) => q.p).map((q) => q.p))];
    const motPhan = ps.filter((pp) => d.questions.filter((q) => q.p === pp).length < tb.questions.filter((q) => q.p === pp).length);
    assert.ok(motPhan.length <= 1 && ps.length <= Math.ceil(Quiz.TOPIC_N / 3), `Ôn chủ đề «${t}»: ${ps.length} đoạn, ${motPhan.length} đoạn lấy một phần`);
  }
});

/* ---------- dò lộ đáp án giữa hai câu rút được cùng lúc ----------
   Rút cùng lúc: đề ngẫu nhiên rút hai đoạn mỗi bài và các câu tiếng Việt của những ô rút từ 2 câu (ô rút 1 câu thì câu của đề kia), đề
   “Ôn chủ đề” rút chung cả chủ đề (cả câu cùng chủ đề của kho cuối kì I), nên mọi cặp câu khác nhau của kho đều có thể ra cùng lúc, trừ
   hai câu Viết (ô rút 1 câu, đề “Ôn chủ đề” bỏ câu tự luận); thêm lời dặn của hai đề (hiện ở màn mở đề). Đáp án (lựa chọn đúng, đáp án
   điền) tách thành các chuỗi 3 từ liền nhau (đáp án từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như
   tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì
   in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "); return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const PSG1 = Object.assign({}, k1[0].passages, k1[1].passages, k1[2].passages);
const psgCua = (q) => (/^van7-ck1-/.test(q.src) ? PSG1[q.p] : PSG[q.p]);
const cungLuc = (a, b) => a !== b && !(a.topic === "Viết" && b.topic === "Viết");
const LOI_DAN = [d1, d2].map((b) => ({ ten: b.id.replace("van7-gk1-", "") + " lời dặn", loi: b.note }));
const doLo = (qs, tenCau, notes) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (!b.loi && !cungLuc(a, b)) return;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(b.p && (b.p !== a.p || b.src !== a.src) && psgCua(b) ? [psgCua(b).title + " " + psgCua(b).text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const tenAll = (q) => ten.get(q) || ten1.get(q);
const lo = doLo(kho, tenAll, LOI_DAN);
// cùng chủ đề với kho cuối kì I (đề “Ôn chủ đề” rút chung): chỉ giữ cặp có một câu của kho này
const loCK1 = TOPICS.filter((t) => t !== "Viết").flatMap((t) => doLo(kho.filter((q) => q.topic === t).concat(kho1.filter((q) => q.topic === t)), tenAll))
  .filter((s) => s.includes("ck1:") && !/^ck1:\S+ → ck1:/.test(s));
if (process.env.DO_LO) console.log("Đáp án có ở câu rút được cùng lúc (xem tay):\n" + lo.concat(loCK1).map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
const DA_XEM = [];
assert.deepEqual(lo.concat(loCK1), DA_XEM, "đáp án có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("từ nào mô phỏng tiếng mưa rơi"), b = cau("Dòng nào dưới đây gồm toàn từ láy");
  const gia = Object.assign({}, b, { x: b.x + " Tiếng mưa rơi trên mái tôn thì nghe lộp độp." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: lộp độp"), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
const GOP = []; // tên riêng nhiều chữ gộp thành một từ trước khi so (không có)
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần (các vòng lặp lồng nhau gọi lại trên cùng chữ; kết quả như cũ)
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
const boDau = (s) => String(s).normalize("NFC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const GOP_ = GOP.map(boDau).sort((a, b) => b.length - a.length), TU_CHUNG_ = TU_CHUNG.map((c) => " " + boDau(c) + " ").sort((a, b) => b.length - a.length);
// bỏ dấu, bỏ câu trích, thay cụm chung bằng dấu ngăn, gộp tên riêng nhiều chữ thành một từ, gộp nguyên âm (chữ OCR hay đọc sai dấu, nguyên âm)
const khongDau = nhoChuoi((s) => {
  let t = " " + boDau(TRICH.reduce((x, c) => x.split(c).join(" "), String(s).normalize("NFC"))) + " ";
  TU_CHUNG_.forEach((c) => { while (t.includes(c)) t = t.replace(c, " | "); });
  GOP_.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").replace(/\s+/g, " ").trim();
});
// chuỗi k từ (không qua dấu ngăn), ít nhất 5 từ có chữ cái (số như “2/3”, “3/2” của nhịp thơ không tính là từ)
const chuoi = (s, k) => { const w = khongDau(s).split(" ").filter(Boolean), ra = []; for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= 5) ra.push(c.join(" ")); } return ra; };
const truong = (q) => chu(q).concat(q.p && q === kho.find((x) => x.p === q.p) ? [PSG[q.p].title, PSG[q.p].text] : []);
const LOI_DAN_CHU = [{ ten: "lời dặn", s: [d1.note, d2.note] }];
if (SACH.length) {
  assert.ok(SACH.some((f) => /ngu-van-7-tap-1/.test(f)) && SACH.some((f) => /ngu-van-7-tap-2/.test(f)), "OnUp-Book có Ngữ văn 7 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN_CHU.flatMap((l) => l.s.flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${l.ten}: ${c}`))));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van7-gk1-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu đã tính lại, đối chiếu bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc, "
  + Object.keys(THO).length + " bài thơ đã đếm tiếng, ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề; " + tf4.length + " câu đúng/sai 4 ý; đáp án là lựa chọn dài nhất ở "
  + dai + ", ngắn nhất ở " + ngan + "/" + mcs.length + " câu nhiều lựa chọn.");
console.log("VAN7 GK1 OK");
