// Kiểm tra ngân hàng Ngữ văn 7 cuối năm của Phiên N7-ck2-van (data/banks/7-van.js, van7-ck2-*), theo mẫu tests/van7-gk2.js,
// tests/van7-ck1.js. Kho = Đề 1 + Đề 2 + câu riêng của đề ngẫu nhiên. Số câu, số đề lấy từ danh mục (không ghi cứng); ma trận 10 – 8 – 7
// như mọi kho lớp 7 (đoạn “Chung của các phiên lớp 7” ở mục 7 của docs/KE-HOACH-NOI-DUNG.md).
// Đọc hiểu: ôn Bài 6, Bài 7 (chữ chủ đề như kho giữa kì II), trọng tâm Bài 8 (văn bản nghị luận), Bài 9 (văn bản thông tin). Chùm câu
// viết theo lối tục ngữ (Bài 6, người soạn viết): mỗi câu hai vế cùng số tiếng, tiếng cuối vế đầu hiệp vần với một tiếng ở vế sau.
// Tính lại đáp án (CHECKS: nhận ra câu bằng một đoạn chữ của đề, đúng một câu trong kho): cặp vần, câu chọn trong chùm câu; số chậu cây
// đổi được ở văn bản “Giấy vụn đổi cây xanh” (cộng số ki-lô-gam, cứ 5 ki-lô-gam một chậu); mọi câu tiếng Việt theo bảng ghi trong script:
// phép liên kết (từ ngữ nối NOI, đại từ DAI_TU_THE, cụm từ lặp lại tính bằng code; câu chuyển ý nối hai đoạn), thuật ngữ (THUAT_NGU:
// lĩnh vực; DUNG: ngữ cảnh dùng như thuật ngữ; NGHIA_TN), cước chú và tài liệu tham khảo (kí hiệu, cước chú giải nghĩa hay ghi nguồn
// đọc từ chữ của câu; các phần của một mục tài liệu tham khảo; CC_DUNG), yếu tố Hán Việt (yếu tố chung của các từ tính bằng code;
// HAN_VIET, NGHIA_HV, THIEN, DA). Câu tiếng Việt nào chưa được tính lại thì báo. Chữ trích trong «» của câu có đoạn đọc có trong đoạn đọc.
// Rồi kiểm tra ma trận, đoạn đọc (Bài 6, 7 mỗi đề cố định và phần câu riêng một đoạn, Bài 8, 9 hai đoạn; đoạn 3 câu mức 1-2-3), câu Viết
// (chỉ tự luận, 4–6 ý chấm, đủ hai kiểu bài Viết của Bài 8–9), dạng câu, lựa chọn (như tests/van7-gk2.js), đề bài không trùng câu nào
// trong file; không gần trùng câu của kho Ngữ văn 6, kho Ngữ văn 7 cuối kì I, giữa kì II; đoạn đọc không dùng lại câu văn nào của ba kho
// đó; không lặp kho cuối kì I, giữa kì II (đáp án, chuỗi 6 từ của đề bài); rút thử; dò lộ đáp án giữa mọi cặp câu của kho và lời dặn,
// giữa câu cùng chủ đề của kho này và kho giữa kì II, cuối kì I (đề “Ôn chủ đề” rút chung; DO_LO=1 in ra để xem tay, đã xem ở DA_XEM).
// Có sách ở ../OnUp-Book (repo riêng tư) thì so mọi trường chữ (cả đoạn đọc, thang chấm) với chữ OCR của mọi cuốn (có Ngữ văn 7 hai
// tập) sau khi bỏ dấu, gộp nguyên âm, gộp tên riêng ở GOP thành một từ: không có chuỗi 8 từ liền nhau trùng sách; DO_SACH=1 in cả chuỗi
// 6 từ. So thêm với mọi câu của các kho khác: không có chuỗi 8 từ trùng; DO_KHO=1 in chuỗi 5 từ và câu gần trùng.
// Chạy: node tests/van7-ck2.js → in VAN7 CK2 OK.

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
const S = { de1: "van7-ck2-de1", de2: "van7-ck2-de2", pool: "van7-ck2-ngau-nhien" };
const GK2 = { de1: "van7-gk2-de1", de2: "van7-gk2-de2", pool: "van7-gk2-ngau-nhien" };
const CK1 = { de1: "van7-ck1-de1", de2: "van7-ck1-de2", pool: "van7-ck1-ngau-nhien" };
const sum = (a) => a.reduce((s, v) => s + v, 0);
const B6 = "Bài học cuộc sống", B7 = "Thế giới viễn tưởng", B8 = "Trải nghiệm để trưởng thành", B9 = "Hoà điệu với tự nhiên";
const LK = "Mạch lạc và liên kết", TN = "Thuật ngữ", CC = "Cước chú và tài liệu tham khảo", HV = "Yếu tố Hán Việt";

/* ---------- tiếng, vần ---------- */
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const khongThanh = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase();
// phụ âm đầu (“gi”, “qu” tính là phụ âm đầu) và vần (bỏ dấu thanh, giữ mũ, trăng, móc; bỏ phụ âm đầu), như tests/van7-ck1.js
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0];
const van = (t) => khongThanh(t).replace(PAD, "");

/* ---------- kho ---------- */
const d1 = bank(S.de1), d2 = bank(S.de2), p = bank(S.pool);
assert.ok(d1 && d2 && p && p.pool, "có đủ hai đề cố định và đề ngẫu nhiên");
assert.deepEqual(p.pool.from, [S.de1, S.de2], "đề ngẫu nhiên lấy câu của hai đề cố định");
[d1, d2, p].forEach((b) => {
  assert.equal(b.minutes, 45, b.id + ": 45 phút"); assert.equal(b.grade, 7); assert.equal(b.subject, "Ngữ văn"); assert.equal(b.file, "7-van.js");
  assert.ok(!/Sở|đề chung/.test(b.note), b.id + ": lớp 7 không thuộc Thông tư 89/2026, lời dặn không nói đề chung của Sở");
  assert.ok(/Bài 6–9/.test(b.note) && /Bài 10.*ôn thêm/.test(b.note), b.id + ": lời dặn ghi Bài 6–9, nhắc trường kiểm tra cả kiểu bài Viết của Bài 10 thì ôn thêm");
});
[d1, d2].forEach((b) => assert.ok(/trọng tâm Bài 8–9/.test(b.note) && /Bài 6–7 hay của Bài 10/.test(b.note), b.id + ": lời dặn ghi trọng tâm Bài 8–9, nhắc kiểu bài Viết của Bài 6–7, Bài 10"));
assert.equal(d1.questions.length, d1.n); assert.equal(d2.questions.length, d2.n);
const kho = p.questions, rieng = kho.filter((q) => q.src === S.pool);
assert.equal(kho.length, d1.n + d2.n + rieng.length, "kho = hai đề cố định + câu riêng");
assert.ok(rieng.length >= d1.n + d2.n - 10, "đề ngẫu nhiên có khoảng 50 câu riêng");
const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
const ten = new Map();
[S.de1, S.de2, S.pool].forEach((id) => kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace("van7-ck2-", "") + "#" + (i + 1))));
const cau = (has) => { const m = kho.filter((q) => q.q.includes(has)); assert.equal(m.length, 1, `“${has}”: cần đúng một câu trong kho, có ${m.length}`); return m[0]; };
// lịch thi: ba mã gắn vào kì cuối năm lớp 7, phạm vi Ngữ văn Bài 6–9, trọng tâm Bài 8–9 (mặc định PO chọn, Phiên N7-ck2-toan ghi)
{
  const e = EVENTS.find((x) => x.id === "ck2-l7");
  assert.ok(e && e.grades.includes(7), "có kì thi ck2-l7 của khối 7");
  [S.de1, S.de2, S.pool].forEach((id) => assert.ok(e.banks.includes(id), "ck2-l7 gắn " + id));
  assert.ok(/Ngữ văn: Bài 6–9, trọng tâm Bài 8–9\./.test(e.scope), "phạm vi Ngữ văn của ck2-l7: Bài 6–9, trọng tâm Bài 8–9");
}
// không hỏi văn bản, ví dụ cũ đã thay ở sách in năm 2026 (Bài 7, Bài 10 của tập hai)
const chu = (q) => [q.q, q.x].concat(q.o || [], q.ans || [], (q.rubric || []).map((r) => r.c)).map(String);
kho.forEach((q) => assert.ok(!chu(q).concat(q.p ? [PSG[q.p].title, PSG[q.p].text] : []).some((s) => /trung tâm vũ trụ|Mon và Mên|chìa vôi|Bức tranh của em gái tôi/i.test(s)),
  "không hỏi văn bản cũ của sách: " + ten.get(q)));

/* ---------- chữ, câu ---------- */
const chuThuong = (s) => String(s).replace(/_/g, " ").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const coCum = (s, c) => (" " + chuThuong(s) + " ").includes(" " + chuThuong(c) + " ");
const trich = (q) => /«([^»]+)»/.exec(q.q)[1];
const trichHet = (s) => [...String(s).matchAll(/«([^»]+)»/g)].map((m) => m[1]);
const tachCau = (s) => String(s).split(/(?<=[.!?])\s+/).filter(Boolean);
const cauSo = (s) => [...String(s).replace(/\n/g, " ").matchAll(/\((\d)\) ([^(]+?)(?= \(\d\)|$)/g)].map((m) => m[2].trim()); // “(1) … (2) …”
const SO_SANH = /(^|[\s,])(như|tựa|giống)(?=[\s,.]|$)/i;
const motCai = (ds, at) => { assert.equal(ds.length, 1, at + ": đúng một lựa chọn đạt, có " + ds.length); return ds[0]; };

/* ---------- chùm câu theo lối tục ngữ: hai vế cùng số tiếng, vần lưng ---------- */
const CHUM = Object.keys(PSG).filter((id) => /theo lối tục ngữ/.test(PSG[id].title));
const cauChum = (id) => cauSo(PSG[id].text);
const veCua = (c) => c.replace(/[.!?]$/, "").split(", ");
const vanLung = (c) => { const [a, b] = veCua(c).map(tieng), x = a[a.length - 1].toLowerCase(), y = b.find((t) => van(t) === van(x)); return y ? x + " – " + y.toLowerCase() : null; };
CHUM.forEach((id) => {
  const cs = cauChum(id);
  assert.ok(cs.length >= 3 && cs.join(" ").length + cs.length * 4 >= PSG[id].text.replace(/\n/g, " ").length - 2, id + ": chùm câu chỉ gồm các câu đánh số (1), (2)…");
  cs.forEach((c) => {
    const v = veCua(c);
    assert.equal(v.length, 2, `${id}: «${c}» có hai vế`);
    const [a, b] = v.map(tieng);
    assert.ok(a.length === b.length && a.length >= 3, `${id}: «${c}» hai vế cùng số tiếng (${a.length} – ${b.length})`);
    assert.ok(vanLung(c), `${id}: «${c}» tiếng cuối vế đầu hiệp vần với một tiếng ở vế sau`);
  });
});
// câu hỏi chọn một câu trong chùm: bốn phương án là bốn câu của chùm
const chonCau = (q, re) => { assert.deepEqual([...q.o].sort(), [...cauChum(q.p)].sort(), ten.get(q) + ": phương án là các câu của chùm"); return motCai(q.o.filter((o) => re.test(o)), ten.get(q)); };

/* ---------- bảng tiếng Việt ---------- */
// liên kết câu: từ ngữ nối đứng đầu câu, đại từ thay thế, cụm từ lặp lại (bỏ cụm chỉ gồm hư từ)
const NOI = ["Thế nhưng", "Thế mà", "Nhờ vậy", "Tuy nhiên", "Vì vậy", "Vì thế", "Ngoài ra", "Nhưng"];
const TU_NOI = ["nhưng", "vì vậy", "ngoài ra", "tuy nhiên", "thế mà", "vì thế", "nhờ vậy", "do đó"];
const DAI_TU_THE = ["nó", "chúng", "họ"];
const KHONG_TINH = ["một", "những", "các", "của", "và", "là", "có", "cũng", "đã", "rất", "lại", "thì", "mà", "ở", "trong", "với", "cho", "được", "không", "ấy", "này", "đó", "nào", "sẽ", "vào", "về", "ra"];
const noiDau = (c) => NOI.find((n) => new RegExp("^" + n + "[ ,]").test(c));
const lapLai = (a, b) => { // cụm từ dài nhất của câu a có lại ở câu b (bỏ cụm chỉ gồm hư từ)
  const w = chuThuong(a).split(" "), B = " " + chuThuong(b) + " ";
  for (let k = w.length; k >= 1; k--) for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k); if (!c.every((x) => KHONG_TINH.includes(x)) && B.includes(" " + c.join(" ") + " ")) return c.join(" "); }
  return "";
};
const coThe = (c) => tieng(c.toLowerCase()).some((t) => DAI_TU_THE.includes(t));
const phepLK = (s) => { const c = tachCau(s), r = new Set(); c.slice(1).forEach((x, k) => { if (lapLai(c[k], x)) r.add("lặp"); if (noiDau(x)) r.add("nối"); if (coThe(x)) r.add("thế"); }); return r; };
const cungTap = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
// thuật ngữ: lĩnh vực; DUNG: dấu hiệu trong câu cho thấy từ được dùng như thuật ngữ; NGHIA_TN: chữ có trong lời giải nghĩa đúng
const THUAT_NGU = { "quang hợp": "sinh học", "tế bào": "sinh học", "diệp lục": "sinh học", "hệ sinh thái": "sinh học", "điện tích": "vật lí",
  "quỹ đạo": "vật lí", "chu vi": "toán học", "đỉnh": "toán học", "trọng tâm": "toán học", "góc": "toán học", "thư mục": "tin học" };
const DUNG = { "đỉnh": /tam giác|góc|cạnh/i, "trọng tâm": /trung tuyến|tam giác/i, "góc": /góc (nhọn|vuông|tù|bẹt)/i, "điện tích": /electron|hạt nhân/i,
  "diệp lục": /lá cây|chất diệp lục/i };
const NGHIA_TN = { "quỹ đạo": /[Đđ]ường đi của một vật quanh/ };
const tnTrong = (s, linhVuc) => Object.keys(THUAT_NGU).filter((k) => coCum(s, k) && (!linhVuc || THUAT_NGU[k] === linhVuc) && (!DUNG[k] || DUNG[k].test(s)));
// yếu tố Hán Việt: nghĩa của yếu tố; từ Hán Việt, từ thuần Việt dùng làm phương án; các nghĩa của yếu tố đồng âm
const NGHIA_HV = { "lâm": /[Cc]hỉ rừng/, "mộc": "cây", "thảo": "cỏ", "nguyệt": "mặt trăng", "điểu": "chim", "nhật": "ngày", "kí": "ghi" };
const TU_HAN_VIET = ["thiếu nhi", "hoả hoạn"], TU_THUAN_VIET = ["trẻ con", "con nít", "bé con", "cháy nhà", "đám cháy", "khói lửa"];
const THIEN = { "thiên tai": "trời", "thiên niên kỉ": "nghìn", "thiên vị": "lệch", "thiên hướng": "lệch" };
const DA = { "đa số": "nhiều", "cây đa": "tên cây", "gốc đa": "tên cây", "chim đa đa": "tên chim" };
const YEU_TO = ["hải", "ngư", "sinh", "lâm", "thiên", "đa"]; // yếu tố Hán Việt các câu dùng (yếu tố chung tính bằng code phải có ở đây)
const chungTieng = (ds) => { const t = ds.map((x) => tieng(x.toLowerCase())); return t[0].filter((x, i) => t[0].indexOf(x) === i && t.every((y) => y.includes(x))); };
// cước chú, tài liệu tham khảo: ý đúng/sai về kiến thức chung (đọc tay), theo bảng
const CC_DUNG = [[/lộn xộn|không theo quy ước/, false], [/giải nghĩa .*nguồn/, true], [/chuẩn xác hơn/, true], [/đánh số thứ tự/, true]];

/* ---------- đáp án tính lại bằng code ---------- */
const yTf = (q, y) => q.o.map((o, i) => { const f = y.filter(([re]) => re.test(o)); assert.equal(f.length, 1, "ý cần đúng một cách tính: " + o); return !!f[0][1](q, i); });
const SO_CHU = ["không", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín"];
const CHECKS = [
  // chùm câu theo lối tục ngữ
  { id: S.de2, has: "Câu (1) của chùm câu bắt vần ở hai tiếng nào", right: (q) => vanLung(cauChum(q.p)[0]) },
  { id: S.de2, has: "Câu «Muốn biết đường xa, phải ra khỏi nhà.» khuyên điều gì", right: (q) => { assert.ok(cauChum(q.p).includes(trich(q))); return motCai(q.o.filter((o) => /trải nghiệm/.test(o)), "đi để trải nghiệm"); } },
  { id: S.de2, has: "nên chọn câu nào của chùm câu", right: (q) => chonCau(q, /^Nhìn kĩ/) },
  // văn bản giới thiệu quy tắc: cứ đủ 5 ki-lô-gam một chậu cây cảnh, đủ 20 ki-lô-gam thì được chọn cây bóng mát
  { id: S.de1, has: "Theo quy định, lớp 7A nhận được gì?", right: (q) => {
    const t = PSG[q.p].text, kg = [...q.q.matchAll(/nặng (\d+) ki-lô-gam/g)].map((m) => +m[1]), tong = sum(kg);
    assert.ok(/Cứ đủ 5 ki-lô-gam giấy, lớp được nhận một chậu cây cảnh nhỏ/.test(t) && /đủ 20 ki-lô-gam trở lên/.test(t) && kg.length === 2, "quy định đổi giấy");
    assert.ok(tong < 20, "chưa đủ 20 ki-lô-gam");
    return SO_CHU[Math.floor(tong / 5)] + " chậu cây cảnh nhỏ"; } },
  // mạch lạc và liên kết
  { id: S.de1, has: "Câu nào có vai trò chuyển ý, nối đoạn thứ hai với đoạn thứ nhất", right: (q) => {
    const [dau, sau] = trichHet(q.q), cs = tachCau(sau);
    q.o.forEach((o) => assert.ok(cs.includes(o) || tachCau(dau).includes(o), "phương án là câu của hai đoạn: " + o));
    return motCai(cs.filter((c) => noiDau(c) && lapLai(dau, c)), "câu mở đầu đoạn sau có từ nối và nhắc lại từ ngữ của đoạn trước"); } },
  { id: S.de2, has: "liên kết với nhau bằng phép thế", right: (q) => motCai(q.o.filter((o) => cungTap(phepLK(o), new Set(["thế"]))), "cặp câu chỉ dùng phép thế") },
  { id: S.pool, has: "thường đứng đầu câu để nối với câu đứng trước", right: (q) => motCai(q.o.filter((o) => o.split(", ").every((x) => TU_NOI.includes(x))), "nhóm từ ngữ nối") },
  { id: S.pool, has: "câu thứ hai nối với câu đứng trước nó bằng cách nào", right: (q) => {
    const c = tachCau(trich(q)), lap = lapLai(c[0], c[1]);
    assert.ok(lap && !noiDau(c[1]) && !coThe(c[1]) && noiDau(c[2]) === "Nhờ vậy", "câu thứ hai chỉ lặp cụm từ, từ nối ở câu thứ ba");
    return motCai(q.o.filter((o) => /^Lặp lại/.test(o) && o.includes("«" + lap + "»")), "phép lặp «" + lap + "»"); } },
  { id: S.pool, has: "Với hai đoạn văn trên, xác định đúng, sai", right: (q) => {
    const [dau, sau] = trichHet(q.q), c1 = tachCau(dau), c2 = tachCau(sau);
    return yTf(q, [
      [/nối với nhau bằng từ ngữ «([^»]+)»/, (q2, i) => noiDau(c2[0]) === /«([^»]+)»/.exec(q2.o[i])[1]],
      [/^Câu mở đầu đoạn 2 nhắc lại/, (q2, i) => [...q2.o[i].matchAll(/«([^»]+)»/g)].every((m) => coCum(c2[0], m[1]) && coCum(dau, m[1]))],
      [/^Từ «Họ» ở câu cuối thay cho «([^»]+)»/, (q2, i) => /^Họ /.test(c2[c2.length - 1]) && coCum(c2[c2.length - 2], /thay cho «([^»]+)»/.exec(q2.o[i])[1])],
      [/^Câu thứ hai của đoạn 1 không có từ ngữ nào liên kết/, () => !(lapLai(c1[0], c1[1]) || noiDau(c1[1]) || coThe(c1[1]))]]); } },
  // thuật ngữ
  { id: S.de1, has: "nào dưới đây có dùng một thuật ngữ khoa học", right: (q) => motCai(q.o.filter((o) => tnTrong(o).length), "câu có thuật ngữ") },
  { id: S.de1, has: "từ «đỉnh» được dùng như một thuật ngữ toán học", right: (q) => motCai(q.o.filter((o) => tnTrong(o, "toán học").includes("đỉnh")), "«đỉnh» dùng như thuật ngữ") },
  { id: S.pool, has: "dùng «trọng tâm» với nghĩa của một thuật ngữ toán học", right: (q) => motCai(q.o.filter((o) => tnTrong(o, "toán học").includes("trọng tâm")), "«trọng tâm» dùng như thuật ngữ") },
  { id: S.de2, has: "Thuật ngữ toán học có trong câu", right: (q) => motCai(tnTrong(trich(q), "toán học"), "thuật ngữ toán học") },
  { id: S.pool, has: "Thuật ngữ tin học có trong câu", right: (q) => motCai(tnTrong(trich(q), "tin học"), "thuật ngữ tin học") },
  { id: S.pool, has: "từ ngữ nào là thuật ngữ sinh học", right: (q) => motCai(q.o.filter((o) => THUAT_NGU[o] === "sinh học"), "thuật ngữ sinh học") },
  { id: S.de2, has: "phần ghi trong ngoặc đơn là gì", right: (q) => {
    const m = /([^\s«]+(?: [^\s(]+)*) \(([A-Za-z]+)\)/.exec(trich(q)), tn = tnTrong(trich(q).replace(/\s*\([^)]*\)/, ""));
    assert.ok(m && tn.length === 1 && m[1].endsWith(tn[0]), "chữ nước ngoài trong ngoặc đơn đứng ngay sau một thuật ngữ");
    return motCai(q.o.filter((o) => /gốc tiếng Anh/.test(o) && o.includes("«" + tn[0] + "»")), "thuật ngữ gốc"); } },
  { id: S.pool, has: "Muốn hiểu đúng nghĩa của một thuật ngữ", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(/^(Đoán|Hỏi)/.test(o))); return motCai(q.o.filter((o) => /từ điển chuyên ngành/.test(o)), "tra từ điển chuyên ngành"); } },
  { id: S.pool, has: "Từ «quỹ đạo» trong câu", right: (q) => { assert.equal(tnTrong(trich(q))[0], "quỹ đạo"); return motCai(q.o.filter((o) => NGHIA_TN["quỹ đạo"].test(o)), "nghĩa của «quỹ đạo»"); } },
  { id: S.pool, has: "Xét từ ngữ in trong «» ở từng câu", right: (q) => q.o.map((o) => {
    const m = /^Trong câu «([^»]+)», «([^»]+)» là thuật ngữ (.+)\.$/.exec(o);
    assert.ok(m, "ý: " + o);
    return tnTrong(m[1], m[3]).includes(m[2]); }) },
  // cước chú và tài liệu tham khảo
  { id: S.de1, has: "Cước chú (1) giúp người đọc điều gì", right: (q) => {
    const m = /([^\s«(][^(«]*?)\(1\)[^«»]*?\(1\) ([^:]+):/.exec(trich(q)), doiTuong = m && m[2];
    assert.ok(m && m[1].toLowerCase().trim().endsWith(doiTuong.toLowerCase()), "kí hiệu (1) đặt ngay sau từ ngữ được giải thích");
    return motCai(q.o.filter((o) => coCum(o, doiTuong)), "cước chú giải nghĩa «" + doiTuong + "»"); } },
  { id: S.de2, has: "mục «Tài liệu tham khảo» thường được đặt ở đâu", right: (q) => motCai(q.o.filter((o) => /cuối|kết thúc/.test(o)), "đặt sau phần kết thúc") },
  { id: S.pool, has: "Một cước chú hoàn chỉnh thường gồm", right: (q) => motCai(q.o.filter((o) => /^Kí hiệu/.test(o) && /hai chấm/.test(o)), "các thành phần của cước chú") },
  { id: S.pool, has: "Cước chú trong văn bản thông tin giúp gì", right: (q) => motCai(q.o.filter((o) => /chỗ khó|còn lạ/.test(o)), "hiểu chỗ khó") },
  { id: S.pool, has: "Cước chú dưới đây (người soạn viết) cho người đọc biết điều gì", right: (q) => {
    assert.ok(/^\(\d\) Số liệu dẫn theo /.test(trich(q)), "cước chú ghi nguồn của số liệu");
    return motCai(q.o.filter((o) => /lấy từ đâu/.test(o)), "nguồn của số liệu"); } },
  { id: S.pool, has: "Thông tin nào dưới đây không có trong mục ấy", right: (q) => {
    const m = /^\d+\. ([^(]+) \((\d{4})\), ([^,]+), (Nhà xuất bản [^,]+), ([^.]+)\.$/.exec(trich(q));
    assert.ok(m, "mục tài liệu tham khảo ghi tác giả (năm), tên tài liệu, nhà xuất bản, nơi xuất bản");
    const co = { "tác giả": /[Tt]ên tác giả/, "năm": /[Nn]ăm/, "nơi": /[Nn]ơi/ };
    return motCai(q.o.filter((o) => !Object.values(co).some((re) => re.test(o))), "thông tin không có trong mục"); } },
  { id: S.pool, has: "Phần ghi tài liệu tham khảo ở sau cùng văn bản có ích gì", right: (q) => motCai(q.o.filter((o) => /đáng tin/.test(o)), "độ tin cậy") },
  { id: S.pool, has: "Khi dẫn nguyên văn ý kiến của một nhà khoa học", right: (q) => motCai(q.o.filter((o) => /ngoặc kép/.test(o) && /ghi rõ tên/.test(o)), "ngoặc kép, ghi tên") },
  { id: S.pool, has: "Chữ số (3) đặt sau cụm từ", right: (q) => { assert.ok(/[^\s]\(3\)/.test(trich(q))); return motCai(q.o.filter((o) => /chú thích riêng/.test(o)), "kí hiệu đánh dấu"); } },
  { id: S.pool, has: "Mỗi ý sau nói về cước chú và tài liệu tham khảo", right: (q) => yTf(q, CC_DUNG.map(([re, v]) => [re, () => v])) },
  // yếu tố Hán Việt
  { id: S.de1, has: "Ba từ «hải sản»", right: (q) => motCai(chungTieng(trichHet(q.q)).filter((t) => YEU_TO.includes(t)), "yếu tố chung") },
  { id: S.pool, has: "Ba từ «ngư dân»", right: (q) => motCai(chungTieng(trichHet(q.q)).filter((t) => YEU_TO.includes(t)), "yếu tố chung") },
  { id: S.pool, has: "Ba từ trong nhóm nào dưới đây cùng chứa một yếu tố Hán Việt", right: (q) => motCai(q.o.filter((o) => chungTieng(o.split(", ")).some((t) => YEU_TO.includes(t))), "nhóm có yếu tố chung") },
  { id: S.de1, has: "yếu tố «lâm» có nghĩa là gì", right: (q) => motCai(q.o.filter((o) => NGHIA_HV["lâm"].test(o)), "«lâm»: rừng") },
  { id: S.de2, has: "Từ nào dưới đây là từ Hán Việt", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(TU_THUAN_VIET.includes(o), "từ thuần Việt: " + o)); return motCai(q.o.filter((o) => TU_HAN_VIET.includes(o)), "từ Hán Việt"); } },
  { id: S.pool, has: "từ nào có nguồn gốc Hán Việt", right: (q) => { q.o.slice(1).forEach((o) => assert.ok(TU_THUAN_VIET.includes(o), "từ thuần Việt: " + o)); return motCai(q.o.filter((o) => TU_HAN_VIET.includes(o)), "từ Hán Việt"); } },
  { id: S.de2, has: "Yếu tố «thiên» trong từ nào", right: (q) => { q.o.forEach((o) => assert.ok(THIEN[o], "THIEN: " + o)); return motCai(q.o.filter((o) => THIEN[o] === "trời"), "«thiên»: trời"); } },
  { id: S.pool, has: "Yếu tố «đa» trong «đa dạng»", right: (q) => { q.o.forEach((o) => assert.ok(DA[o], "DA: " + o)); return motCai(q.o.filter((o) => DA[o] === "nhiều"), "«đa»: nhiều"); } },
  { id: S.pool, has: "từ «nhật kí» được hiểu là gì", right: (q) => {
    assert.ok(q.q.includes("«nhật»: " + NGHIA_HV["nhật"]) && q.q.includes("«kí»: " + NGHIA_HV["kí"]), "nghĩa hai yếu tố");
    return motCai(q.o.filter((o) => /ghi/.test(o) && /từng ngày/.test(o)), "ghi việc từng ngày"); } },
  { id: S.pool, has: "Mỗi ý sau giải thích nghĩa của một yếu tố Hán Việt", right: (q) => q.o.map((o) => {
    const m = /^«([^»]+)» trong «([^»]+)» nghĩa là (.+)\.$/.exec(o), yt = m && m[1].toLowerCase();
    assert.ok(m && NGHIA_HV[yt] && coCum(m[2], yt), "ý: " + o);
    return NGHIA_HV[yt] === m[3]; }) }
];
let n = 0;
const daTinh = new Set();
const soDapAn = (q, want, at) => {
  const got = q.type === "fill" ? q.ans[0] : q.type === "tf4" ? q.a : q.o[0];
  if (Array.isArray(want)) assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  else assert.equal(String(got).toLowerCase(), String(want).toLowerCase(), at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
};
CHECKS.forEach((c) => {
  const q = cau(c.has), at = c.id + ": " + c.has, want = c.right(q);
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  n++; daTinh.add(q);
  if (want !== null) soDapAn(q, want, at);
});
const TV = [LK, TN, CC, HV];
assert.deepEqual(kho.filter((q) => TV.includes(q.topic) && !daTinh.has(q)).map((q) => ten.get(q)), [], "câu tiếng Việt chưa tính lại đáp án");
// chữ trích trong «» của câu có đoạn đọc (đề bài, lời giải, ý của câu đúng/sai) có trong đoạn đọc (hay tên đoạn đọc)
const NGOAI_DOAN = [];
{
  const thieu = [];
  kho.filter((q) => q.p).forEach((q) => {
    const T = " " + chuThuong(PSG[q.p].title + " " + PSG[q.p].text) + " ";
    [q.q, q.x].concat(q.type === "tf4" ? q.o : []).forEach((s) => trichHet(s).forEach((c0) => {
      // «ong – đong»: cặp tiếng (vần), mỗi tiếng có trong đoạn; «ong»: vần của một tiếng trong đoạn
      const phan = /^\S+ – \S+$/.test(c0) ? c0.split(" – ") : [c0];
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
assert.deepEqual(TOPICS, [B6, B7, B8, B9].concat(TV, ["Viết"]), "chủ đề: đọc hiểu Bài 6–9, tiếng Việt theo các mục Thực hành tiếng Việt, Viết cuối cùng");
[d1.questions, d2.questions].forEach((d, i) => {
  assert.deepEqual([...new Set(d.map((q) => q.topic))], TOPICS, `Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} đúng ma trận ở chủ đề ${t}`));
});
Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
  const o = dem(kho, t, l);
  assert.ok(v[l - 1] ? o >= 2 * v[l - 1] : o === 0, `ô (${t}, mức ${l}) rút ${v[l - 1]} câu, kho có ${o}`);
}));
// đề “Ôn chủ đề”: mỗi chủ đề từ 10 câu chấm tự động trong các đề có sẵn của khối 7, môn Ngữ văn (đếm cả kho cuối kì I, giữa kì II)
{
  const moi = BANKS.filter((b) => b.file === "7-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id));
  TOPICS.filter((t) => t !== "Viết").forEach((t) => { const c = moi.filter((q) => q.topic === t && q.type !== "essay").length; assert.ok(c >= 10, t + ": từ 10 câu chấm tự động (đề “Ôn chủ đề”), có " + c); });
}
// đọc hiểu theo tên bài: ôn Bài 6, 7 mỗi đề cố định và phần câu riêng một đoạn, trọng tâm Bài 8, 9 hai đoạn; đoạn 3 câu mức 1-2-3
const docHieu = TOPICS.filter((t) => kho.some((q) => q.topic === t && q.p));
assert.deepEqual(docHieu, [B6, B7, B8, B9], "bốn chủ đề đọc hiểu theo tên Bài 6–9");
const doanCua = (id, t) => [...new Set(kho.filter((q) => q.topic === t && q.src === id).map((q) => q.p))];
docHieu.forEach((t) => {
  const k = [B8, B9].includes(t) ? 2 : 1;
  assert.ok(kho.filter((q) => q.topic === t).every((q) => q.p), t + ": mọi câu có đoạn đọc");
  assert.deepEqual(M[t], [k, k, k], `${t}: ma trận [${k}, ${k}, ${k}]`);
  [S.de1, S.de2, S.pool].forEach((id) => {
    const ps = doanCua(id, t);
    assert.equal(ps.length, k, `${id}, ${t}: ${k} đoạn`);
    ps.forEach((x) => assert.deepEqual(kho.filter((q) => q.p === x).map((q) => q.lv), [1, 2, 3], `${id}, ${x}: đoạn 3 câu mức 1-2-3`));
  });
});
// Bài 6: một chùm câu theo lối tục ngữ (Đề 2), hai truyện ngụ ngôn (Đề 1, câu riêng); không dùng câu tục ngữ của sách
assert.deepEqual(CHUM.map((x) => kho.find((q) => q.p === x).topic), [B6], "một chùm câu theo lối tục ngữ, ở Bài 6");
Object.keys(PSG).forEach((id) => assert.equal(kho.filter((q) => q.p === id).length, 3, "đoạn " + id + " có 3 câu"));
Object.values(PSG).forEach((x) => assert.ok(/\(người soạn viết/.test(x.title), "đoạn đọc do người soạn viết: " + x.title));
assert.ok(kho.filter((q) => !q.p).every((q) => !docHieu.includes(q.topic)), "câu không có đoạn đọc chỉ ở Tiếng Việt, Viết");
const viet = kho.filter((q) => q.topic === "Viết");
assert.ok(viet.every((q) => q.type === "essay" && !q.p) && kho.filter((q) => q.type === "essay").every((q) => q.topic === "Viết"), "chủ đề Viết chỉ gồm câu tự luận không gắn đoạn đọc, tự luận chỉ ở Viết");
viet.forEach((q) => {
  assert.ok(q.rubric.length >= 4 && q.rubric.length <= 6, "câu Viết có 4–6 ý chấm: " + ten.get(q));
  assert.equal(sum(q.rubric.map((r) => r.p)), sum(viet[0].rubric.map((r) => r.p)), "các câu Viết cùng tổng điểm: " + ten.get(q));
  assert.ok(/^Dàn ý gợi ý/.test(q.x) && q.x.length > 300, "câu Viết có dàn ý gợi ý: " + ten.get(q));
});
// hai kiểu bài Viết của Bài 8–9: nghị luận về một vấn đề trong đời sống (trình bày ý kiến phản đối); thuyết minh về quy tắc hoặc luật lệ
// trong trò chơi hay hoạt động
const kieuViet = (q) => (/quan niệm/.test(q.q) && /phản đối|không đồng tình/.test(q.q) ? "nghị luận phản đối" : /[Tt]huyết minh/.test(q.q) && /luật chơi|quy tắc|luật lệ/.test(q.q) ? "thuyết minh" : null);
viet.forEach((q) => assert.ok(kieuViet(q), "câu Viết thuộc một trong hai kiểu bài: " + ten.get(q)));
assert.deepEqual([...new Set(viet.map(kieuViet))].sort(), ["nghị luận phản đối", "thuyết minh"], "đủ hai kiểu bài Viết");
assert.notEqual(kieuViet(d1.questions.find((q) => q.topic === "Viết")), kieuViet(d2.questions.find((q) => q.topic === "Viết")), "hai đề cố định khác kiểu bài Viết");

/* ---------- dạng câu, lựa chọn ---------- */
const tf4 = kho.filter((q) => q.type === "tf4"), kieu = {};
assert.ok(tf4.length >= 4, "mỗi kho ít nhất 4 câu đúng/sai 4 ý");
tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieu[k] = (kieu[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
assert.ok(Math.max(...Object.values(kieu)) === 1, "kiểu Đ/S của các câu đúng/sai 4 ý lặp: " + JSON.stringify(kieu));
assert.ok(kho.some((q) => q.type === "fill"), "có câu trả lời ngắn (điền)");
kho.filter((q) => q.type === "fill").forEach((q) => assert.equal((q.q.match(/___/g) || []).length, 1, "câu điền có một chỗ trống ___: " + ten.get(q)));
assert.ok(kho.every((q) => ["mc", "tf4", "fill", "essay"].includes(q.type)), "chỉ dùng dạng câu của khung Công văn 7991 và tự luận");
// gọi người làm bài là «bạn» (trừ lời dẫn trong ngoặc kép), lời giải không nói “ý thứ hai”, “phương án A” (app xáo ý, phương án)
kho.forEach((q) => assert.ok(!/(của em|(?<![Cc]ác )em hãy|Em hãy|theo em|Theo em|em chọn)\b/.test([q.q, q.x].concat(q.o || [], (q.rubric || []).map((r) => r.c)).join(" ").replace(/«[^»]*»|“[^”]*”/g, "")), "gọi người làm bài là «bạn»: " + ten.get(q)));
kho.forEach((q) => assert.ok(!/(ý|phương án|lựa chọn|đáp án) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|đáp án) [A-D]\b|phương án (còn lại|khác)/i.test([q.x].concat(q.o || []).join(" ")), "nhắc vị trí của ý, phương án: " + ten.get(q)));
// đáp án đúng không dài hơn hẳn các lựa chọn sai; các lựa chọn không trùng nhau; ba lựa chọn sai không cùng mở đầu một chữ mà đáp án thì không
const mcs = kho.filter((q) => q.type === "mc");
mcs.forEach((q) => {
  const m = Math.max(...q.o.slice(1).map((o) => o.length)), dau = q.o.map((o) => o.split(" ")[0]);
  assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + ten.get(q));
  assert.equal(new Set(q.o).size, q.o.length, "lựa chọn trùng nhau: " + ten.get(q));
  assert.ok(!(q.o.length >= 4 && dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1), "ba lựa chọn sai cùng mở đầu một chữ: " + ten.get(q));
});
// đáp án đúng là lựa chọn dài nhất hay ngắn nhất: mỗi kiểu không quá một phần ba, cả hai kiểu cộng lại từ một phần sáu số câu nhiều lựa chọn
{
  const khac = mcs.filter((q) => new Set(q.o.map((o) => o.length)).size > 1), hon = (q, f) => q.o.slice(1).every((o) => f(q.o[0].length, o.length));
  const dai = khac.filter((q) => hon(q, (a, b) => a > b)).length, ngan = khac.filter((q) => hon(q, (a, b) => a < b)).length;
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

/* ---------- đề bài không trùng câu nào khác trong file (cả kho cuối kì I, giữa kì II) ---------- */
const gocChu = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
{
  const deBai = BANKS.filter((b) => b.file === "7-van.js").flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: gocChu(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
}

/* ---------- không gần trùng kho Ngữ văn 6 (data/banks/6-van.js), kho Ngữ văn 7 cuối kì I, giữa kì II ----------
   Đề bài cùng lựa chọn có từ 4 cặp từ liền nhau chung với một câu của ba kho đó và số cặp chung từ một nửa số cặp của câu ít cặp hơn
   thì báo; bỏ cách hỏi chung (CUM), cặp của nhãn chủ đề và cặp có ở từ 3% số câu đem so. Đoạn đọc không có câu văn (từ 5 từ) nào có
   trong đoạn đọc, câu hỏi của ba kho đó. */
{
  const CUM = ["người soạn viết", "mỗi ý sau đúng hay sai", "đúng hay sai", "câu nào dưới đây", "dưới đây", "có tác dụng gì", "trong câu", "theo lối tục ngữ",
    "theo văn bản", "dựa vào văn bản", "theo bạn", "văn bản", "người viết", "nhân vật", "liên kết", "mạch lạc", "thuật ngữ", "cước chú", "tài liệu tham khảo",
    "yếu tố hán việt", "hán việt", "chùm câu"];
  const cap2 = (s) => { let t = String(s).normalize("NFC").toLowerCase(); CUM.forEach((c) => { t = t.split(c).join(" | "); });
    const w = t.replace(/[^\p{L}\p{N}\s|]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x).filter((c) => !c.includes("|")); };
  const banKhac = BANKS.filter((b) => b.file === "6-van.js" || /^van7-(ck1|gk2)-/.test(b.id));
  assert.ok(banKhac.some((b) => b.file === "6-van.js") && banKhac.some((b) => b.id === CK1.pool) && banKhac.some((b) => b.id === GK2.pool), "có kho Ngữ văn 6, kho Ngữ văn 7 cuối kì I, giữa kì II");
  const khac = banKhac.flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)), ca = khac.concat(kho), df = {};
  ca.forEach((q) => new Set(cap2(q.q)).forEach((c) => (df[c] = (df[c] || 0) + 1)));
  const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || []).join(" | ")).filter((c) => !nhan.has(c) && (df[c] || 0) < 0.03 * ca.length)); };
  const PK = khac.map((x) => [x, capAm(x)]);
  const ganTrung = kho.flatMap((q) => { const c = capAm(q); return PK.map(([x, d]) => { const chung = [...c].filter((y) => d.has(y)); return chung.length >= 4 && chung.length >= 0.5 * Math.min(c.size, d.size) ? `${ten.get(q)} ~ ${x.src || ""} ${x.q.slice(0, 60)}: ${chung.join(", ")}` : null; }).filter(Boolean); });
  if (process.env.DO_KHO) console.log("Câu gần trùng kho Ngữ văn 6, kho Ngữ văn 7 cuối kì I, giữa kì II:\n" + ganTrung.join("\n"));
  assert.deepEqual(ganTrung, [], "đề bài gần trùng câu của kho Ngữ văn 6 hay kho Ngữ văn 7 cuối kì I, giữa kì II");
  const chuKhac = " " + banKhac.flatMap((b) => Object.values(b.passages || {}).map((x) => (x.title || "") + " | " + (x.text || "")).concat(b.questions.flatMap(chu))).map(chuThuong).join(" | ") + " ";
  Object.entries(PSG).forEach(([id, ps]) => String(ps.text).split(/(?<=[.!?…])\s+|\n+/).map(chuThuong).filter((c) => c.split(" ").length >= 5)
    .forEach((c) => assert.ok(!chuKhac.includes(" " + c + " "), `đoạn ${id} dùng lại câu văn của kho Ngữ văn 6 hay kho Ngữ văn 7 cuối kì I, giữa kì II: ${c}`)));
}

/* ---------- rút thử ---------- */
const seen = new Set();
for (let k = 0; k < 400; k++) {
  const d = Quiz.draw(p);
  assert.equal(d.notes.length, 0, "rút thử có ghi chú: " + d.notes.join("; "));
  assert.equal(d.questions.length, p.n);
  Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `rút đúng ma trận ở chủ đề ${t}`));
  docHieu.forEach((t) => { const ps = new Set(d.questions.filter((q) => q.topic === t).map((q) => q.p)); assert.equal(ps.size, M[t][0], t + ": rút trọn " + M[t][0] + " đoạn");
    ps.forEach((x) => assert.equal(d.questions.filter((q) => q.p === x).length, 3, x + ": rút trọn đoạn")); });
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

/* ---------- dò lộ đáp án giữa hai câu hiện cùng lúc ----------
   Mọi cặp câu của kho (đề ngẫu nhiên rút chung câu khác chủ đề, đề “Ôn chủ đề” rút chung câu cùng chủ đề) và lời dặn của ba đề; cặp câu
   cùng chủ đề của kho này và kho giữa kì II, cuối kì I (đề “Ôn chủ đề” rút chung). Đáp án tách thành các chuỗi 3 từ liền nhau (đáp án
   từ 3 từ trở xuống thì lấy cả đáp án; bỏ chuỗi có ở từ hai lựa chọn sai), như tests/soat-nhap.js; chuỗi có trong đề bài, lựa chọn, lời
   giải, đáp án, thang chấm hay đoạn đọc (khác đoạn của câu này) của câu kia thì in ra với DO_LO=1 để xem tay; đã xem ở DA_XEM. */
const tuDL = (s) => String(s).normalize("NFC").toLowerCase().replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum = (s) => { const w = tuDL(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const dapAn = (q) => {
  if (q.type === "mc") { const sai = q.o.slice(1).map((o) => " " + tuDL(o).join(" ") + " "); return [...new Set(cum(q.o[0]))].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2); }
  if (q.type === "fill") return [...new Set(q.ans.map((a) => tuDL(a).join(" ")).filter(Boolean))];
  return [];
};
const LOI_DAN = [d1, d2, p].map((b) => ({ ten: b.id.replace("van7-ck2-", "") + " lời dặn", loi: b.note }));
// đoạn đọc của một câu: tìm ở đề gốc của câu (câu của đề ngẫu nhiên kho cũ mang src là mã đề cố định)
const doanCuaCau = (q) => { if (!q.p) return null; const b = bank(q.src); return (b && b.passages && b.passages[q.p]) || PSG[q.p] || null; };
const doLo = (qs, tenCau, notes, cap) => {
  const ra = [];
  qs.forEach((a) => {
    const C = dapAn(a);
    if (!C.length) return;
    qs.concat(notes || []).forEach((b) => {
      if (b === a || (cap && !cap(a, b))) return;
      const ps = b.p && b.p !== a.p ? doanCuaCau(b) : null;
      const T = " " + (b.loi ? [b.loi] : chu(b).concat(ps ? [ps.title + " " + ps.text] : [])).map((s) => tuDL(s).join(" ")).join(" | ") + " ";
      C.filter((c) => T.includes(" " + c + " ")).forEach((c) => ra.push(`${b.loi ? b.ten : tenCau(b)} → ${tenCau(a)}: ${c}`));
    });
  });
  return [...new Set(ra)];
};
const khoCuCung = [bank(GK2.pool), bank(CK1.pool)].flatMap((b) => b.questions);
const cuCung = khoCuCung.filter((q) => kho.some((x) => x.topic === q.topic));
const tenCu = new Map(cuCung.map((q) => [q, q.src.replace("van7-", "") + "#" + (khoCuCung.filter((x) => x.src === q.src).indexOf(q) + 1)]));
const tenCa = (q) => ten.get(q) || tenCu.get(q);
const lo = doLo(kho, tenCa, LOI_DAN).concat(doLo(kho.concat(cuCung), tenCa, null, (a, b) => a.topic === b.topic && (kho.includes(a) !== kho.includes(b))));
if (process.env.DO_LO) console.log("Đáp án có ở câu hiện cùng lúc (xem tay):\n" + [...new Set(lo)].map((s) => "  " + JSON.stringify(s) + ",").join("\n"));
const DA_XEM = [];
assert.deepEqual([...new Set(lo)], DA_XEM, "đáp án có ở câu hiện cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
// bộ dò bắt được chỗ lộ cố ý viết sai
{
  const a = cau("Ba từ «ngư dân»"), b = cau("Ba từ trong nhóm nào dưới đây cùng chứa một yếu tố Hán Việt");
  const gia = Object.assign({}, b, { x: b.x + " Người đánh cá còn được gọi bằng một từ có yếu tố «" + a.ans[0] + "»." });
  assert.ok(doLo([a, gia], (q) => (q === a ? "A" : "B")).includes("B → A: " + a.ans[0]), "bộ dò phải bắt được đáp án nằm trong lời giải câu khác");
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
const TRICH = []; // câu trích nguyên văn được phép trùng sách (không có)
// tên riêng nhiều chữ (tên nhân vật, nơi chốn của đoạn đọc người soạn viết, tên trong ví dụ của câu tiếng Việt): gộp thành một từ trước khi so
const GOP = ["Sen Hồng", "Ốc Tiêu", "Lê Thu Hà", "Hoa Phượng", "Bạn của rừng", "Mặt Trăng", "Mặt Trời", "Trái Đất"];
// cụm chữ chung (cách hỏi chung của đề Ngữ văn, tên chủ đề theo tên bài và mục Thực hành tiếng Việt của sách): thay bằng dấu ngăn trước
// khi so, vì không phải câu văn riêng của sách hay của câu khác
const TU_CHUNG = ["người soạn viết", "mỗi ý sau đúng hay sai", "đúng hay sai", "ý nào đúng, ý nào sai", "nào dưới đây", "trong câu", "có tác dụng gì",
  "nhằm điều gì", "theo lối tục ngữ", "Dàn ý gợi ý", "theo văn bản", "dựa vào văn bản",
  "Bài học cuộc sống", "Thế giới viễn tưởng", "Trải nghiệm để trưởng thành", "Hoà điệu với tự nhiên", "Mạch lạc và liên kết", "Thuật ngữ",
  "Cước chú và tài liệu tham khảo", "Yếu tố Hán Việt"];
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
  assert.ok(SACH.some((f) => /ngu-van-7-tap-1/.test(f)) && SACH.some((f) => /ngu-van-7-tap-2/.test(f)), "OnUp-Book có Ngữ văn 7 hai tập");
  const sach = " " + SACH.map((f) => khongDau(fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " "))).join(" | ") + " ";
  const bao = (k) => kho.flatMap((q) => truong(q).flatMap((s) => chuoi(s, k).filter((c) => traChu.co(sach, c)).map((c) => `${ten.get(q)}: ${c}`)))
    .concat(LOI_DAN.flatMap((x) => chuoi(x.loi, k).filter((c) => traChu.co(sach, c)).map((c) => `${x.ten}: ${c}`)));
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + [...new Set(bao(6))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");

/* ---------- không lặp kho Ngữ văn 7 cuối kì I, giữa kì II (như tests/van7-gk2.js): đáp án không trùng đáp án câu nào của hai kho đó,
   đề bài không có chuỗi 6 từ (chuẩn hoá như bước so sách) trùng đề bài câu nào của hai kho đó ---------- */
{
  const cu = [CK1, GK2].map((K) => bank(K.pool));
  assert.ok(cu.every(Boolean), "có kho Ngữ văn 7 cuối kì I, giữa kì II");
  const khoCu = cu.flatMap((b) => b.questions);
  const tenCuoi = new Map(khoCu.map((q) => [q, q.src.replace("van7-", "") + "#" + (khoCu.filter((x) => x.src === q.src).indexOf(q) + 1)]));
  const dap = (q) => (q.type === "mc" ? gocChu(q.o[0]) : q.type === "fill" ? gocChu(q.ans[0]) : null);
  const daCo = new Map(khoCu.map((q) => [dap(q), q]).filter(([k]) => k));
  kho.forEach((q) => assert.ok(!daCo.has(dap(q)), `đáp án trùng câu ${daCo.has(dap(q)) ? tenCuoi.get(daCo.get(dap(q))) : ""} của kho cuối kì I, giữa kì II: ${ten.get(q)}`));
  const deCu = khoCu.map((q) => ({ id: tenCuoi.get(q), s: " " + khongDau(q.q) + " " }));
  const trung = kho.flatMap((q) => [...new Set(chuoi(q.q, 6))].flatMap((c) => traChu.loc(deCu, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  assert.deepEqual([...new Set(trung)], [], "đề bài có chuỗi 6 từ trùng đề bài của kho cuối kì I, giữa kì II");
}
/* ---------- trùng ý với các kho khác: chuỗi từ liền nhau trùng câu, đoạn đọc của kho khác (cả câu riêng của đề ngẫu nhiên) ---------- */
{
  const khac = BANKS.filter((b) => !/^van7-ck2-/.test(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id)
    .map((q) => ({ id: b.id, s: " " + chu(q).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).map(khongDau).join(" | ") + " " })));
  const bao = (k) => kho.flatMap((q) => [...new Set(truong(q).flatMap((s) => chuoi(s, k)))].flatMap((c) => traChu.loc(khac, c).map((o) => `${ten.get(q)} ~ ${o.id}: ${c}`)));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + [...new Set(bao(5))].join("\n"));
  assert.deepEqual([...new Set(bao(8))], [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n, "câu tiếng Việt và câu tính lại bằng code; kho " + kho.length + " câu (" + rieng.length + " câu riêng), " + Object.keys(PSG).length + " đoạn đọc ("
  + CHUM.length + " chùm câu theo lối tục ngữ), ma trận 10 – 8 – 7 trên " + TOPICS.length + " chủ đề.");
console.log("VAN7 CK2 OK");
