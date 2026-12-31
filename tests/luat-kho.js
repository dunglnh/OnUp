/* Luật chung cho kho câu hỏi viết trước khi môn có script kiểm tra riêng (Phiên RS6-2, rà soát đợt 2): phần dùng chung của các script môn. Không phải script
   kiểm tra, tests/chay-mon.js không chạy riêng. Kho của một kì là hai đề cố định và câu riêng của đề ngẫu nhiên (mã "<kho>-de1", "<kho>-de2",
   "<kho>-ngau-nhien"). Script môn gọi:
     const L = require("./luat-kho.js"), K = L.moKho(BANKS, "ta6-gk2");
     L.soatKho(K, { daXem, cumChung, gop, boQua, khongDem, anh, trich, emDaXem, khongRut, deCu, khoRut, tong, sachDaXem, khoDaXem });
   moKho → { ma, d1, d2, p: ba đề; cau: mọi câu của kho; rieng: câu riêng; ten(q): mã ngắn "de1#5"; doan(q): đoạn đọc của câu; PSG; tim(chữ): đúng một câu
   có đoạn chữ đó trong đề bài }.
   soatKho làm các bước dưới đây rồi in một dòng tóm tắt; sai thì dừng với danh sách lỗi:
   1. Ma trận: hai đề cố định đúng ma trận, câu riêng chỉ ở ô có rút, ô nào cũng từ gấp đôi số câu rút; rút thử 200 lần không ghi chú, đúng số câu, gặp đủ câu
      của kho (trừ khongRut: câu có ô luôn được lấp bằng câu có đoạn đọc); đã làm hết một đề cố định thì không rút lại câu của đề đó. deCu: true: hai đề cố định
      viết trước khi có ma trận (Tiếng Việt 4 giữa kì II, Phiên RS4-1), không so với ma trận; câu của chúng ở ô không rút chỉ gặp ở đề cố định và đề “Ôn chủ đề”.
      khoRut: kho mở từ dữ liệu gốc để rút thử, khi K đã đổi cách ghi đoạn đọc trong bộ nhớ (tachDoan của tests/doc-tv4.js).
      tong: số câu Biết, Hiểu, Vận dụng của ma trận, mặc định [10, 8, 7] (Tin học 4 là [5, 4, 4], Công nghệ 4 là [5, 4, 3]; Phiên RS4-2).
   2. Lựa chọn: khác nhau (câu hỏi về viết hoa thì so cả chữ hoa); đáp án đúng không dài hơn hẳn (1,2 lần và 8 kí tự), là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba số câu nhiều lựa
      chọn; không là lựa chọn duy nhất có chữ của nhãn chủ đề; ba lựa chọn sai không cùng mở đầu bằng một chữ mà đáp án đúng không có.
   3. Đúng/sai: câu bốn ý có cả Đ và S, kiểu không lặp trong một đề cố định, không quá một phần ba cả kho, có kiểu mở đầu bằng S; từ ba câu đúng/sai một ý
      trở lên thì có cả Đúng và Sai.
   4. Chữ: tiếng Việt gọi người làm bài là “bạn” (chữ “em” trong lời nhân vật, “em bé”, “trẻ em”, “chị em”… thì được), dấu thanh như sách (khoẻ, thoả, khoá), không
      nhắc vị trí của phương án; tiếng Anh (anh: true) không có chữ cái tiếng Việt.
   5. Đoạn đọc: đoạn nào cũng có câu dùng; chữ trích trong «» của câu có đoạn đọc phải có trong đoạn (trừ trich: các cụm đã xem).
   6. Dò lộ: chuỗi 3 từ của đáp án (đáp án ngắn thì cả đáp án) có ở đề bài, lựa chọn, lời giải, đoạn đọc của câu cùng đề cố định, hay câu cùng chủ đề của kho
      này và của các kì trước cùng file (đề “Ôn chủ đề” rút chung). DO_LO=1 in ra để xem tay; dòng đã xem ghi ở daXem, cụm chung của môn ở cumChung.
   7. Không chép: chuỗi 8 từ (bỏ dấu) trùng chữ OCR của sách, trùng câu của kho khác. DO_SACH=1, DO_KHO=1 in thêm chuỗi 6 từ. gop: tên riêng nhiều chữ gộp thành
      một từ; boQua: cụm chung (lời dặn, tên bài, tên văn bản pháp luật); khongDem: mã câu cũ (“de1#5”) trùng vì cách nói chung, đã xem tay. */
"use strict";
const assert = require("assert");
const D = require("./de-chung.js");
const ND = require("./nap-de.js");

const THU_TU = ["gk1", "ck1", "gk2", "ck2"], nfc = (s) => String(s).normalize("NFC"), thuong = (s) => nfc(s).toLowerCase();
const tuCua = (s) => thuong(s).replace(/[«»“”"‘(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); return w.length <= 3 ? (w.length ? [w.join(" ")] : []) : w.slice(2).map((x, i) => `${w[i]} ${w[i + 1]} ${x}`); };
const trongCum = (ds, c) => ds.some((s) => (" " + s + " ").includes(" " + c + " "));

function moKho(BANKS, ma) {
  const de = (x) => { const b = BANKS.find((y) => y.id === `${ma}-${x}`); assert.ok(b, `không có đề ${ma}-${x}`); return b; };
  const d1 = de("de1"), d2 = de("de2"), p = de("ngau-nhien"), cau = p.questions, rieng = cau.filter((q) => q.src === p.id), ma3 = new Map();
  assert.deepEqual(p.pool.from, [d1.id, d2.id], ma + ": đề ngẫu nhiên lấy câu của hai đề cố định");
  [d1.id, d2.id, p.id].forEach((id) => cau.filter((q) => q.src === id).forEach((q, i) => ma3.set(q, id.slice(ma.length + 1).replace("ngau-nhien", "nn") + "#" + (i + 1))));
  assert.equal(cau.length, d1.n + d2.n + rieng.length, ma + ": kho = hai đề cố định + câu riêng");
  const PSG = Object.assign({}, d1.passages, d2.passages, p.passages);
  return { BANKS, ma, d1, d2, p, cau, rieng, PSG, ten: (q) => ma3.get(q), doan: (q) => (q.p ? PSG[q.p] : null),
    tim: (has) => { const c = cau.filter((q) => q.q.includes(has)); assert.equal(c.length, 1, `${ma}: “${has}” cần khớp đúng một câu, khớp ${c.length}`); return c[0]; } };
}

/* 1. ma trận, rút thử */
function soatMaTran(K, Quiz, khongRut, deCu, tong = [10, 8, 7]) {
  const M = K.p.pool.matrix, dem = (ds, t, l) => ds.filter((q) => q.topic === t && q.lv === l).length, loi = [], het = new Set();
  const co = [0, 1, 2].map((k) => Object.values(M).reduce((s, v) => s + v[k], 0));
  assert.deepEqual(co, tong, `${K.ma}: ma trận ${tong[0]} Biết, ${tong[1]} Hiểu, ${tong[2]} Vận dụng`);
  Object.entries(M).forEach(([t, v]) => [1, 2, 3].forEach((l) => {
    if (!deCu) [K.d1, K.d2].forEach((d) => { if (dem(d.questions, t, l) !== v[l - 1]) loi.push(`${d.id}: chủ đề ${t}, mức ${l} có ${dem(d.questions, t, l)} câu, ma trận ghi ${v[l - 1]}`); });
    if (dem(K.cau, t, l) < 2 * v[l - 1]) loi.push(`ô (${t}, mức ${l}) rút ${v[l - 1]} câu mà kho có ${dem(K.cau, t, l)}`);
  }));
  K.rieng.forEach((q) => { if (!(M[q.topic] && M[q.topic][q.lv - 1] > 0)) loi.push(`${K.ten(q)}: câu riêng ở ô không rút`); });
  assert.deepEqual(loi, [], K.ma + ": ma trận");
  if (deCu) khongRut = (khongRut || []).concat(K.cau.filter((q) => q.src !== K.p.id && !(M[q.topic] && M[q.topic][q.lv - 1] > 0)).map(K.ten)); // câu của đề cố định ở ô không rút
  for (let i = 0; i < 200; i++) {
    const r = Quiz.draw(K.p);
    assert.equal(r.notes.length, 0, `${K.ma}: rút thử có ghi chú: ${r.notes.join("; ")}`); assert.equal(r.questions.length, K.p.n);
    r.questions.forEach((q) => het.add(Quiz.key(q)));
  }
  for (let i = 0; i < 1500 && het.size < K.cau.length - (khongRut || []).length; i++) Quiz.draw(K.p).questions.forEach((q) => het.add(Quiz.key(q)));
  // khongRut: câu không bao giờ vào đề ngẫu nhiên vì ô của nó luôn được lấp bằng câu có đoạn đọc (chỉ gặp ở đề cố định, đề “Ôn chủ đề”)
  assert.deepEqual(K.cau.filter((q) => !het.has(Quiz.key(q))).map(K.ten).sort(), (khongRut || []).slice().sort(), `${K.ma}: câu rút thử không gặp (${het.size} trong ${K.cau.length} câu của kho đã gặp)`);
  [K.d1.id, K.d2.id].forEach((lam) => { for (let i = 0; i < 20; i++) assert.ok(Quiz.draw(K.p, (q) => (q.src === lam ? { done: 1, wrong: 0 } : null)).questions.every((q) => q.src !== lam), `${K.ma}: đã làm hết ${lam} thì không rút lại câu của đề đó`); });
}

/* 2. lựa chọn */
function loiLuaChon(K) {
  const mc = K.cau.filter((q) => q.type === "mc"), loi = [], dai = (q) => q.o.map((o) => nfc(o).length), khac = mc.filter((q) => new Set(dai(q)).size > 1);
  mc.forEach((q) => {
    const [d, ...sai] = dai(q), mx = Math.max(...sai), dau = q.o.map((o) => o.split(" ")[0]), c = tuCua(q.topic), at = K.ten(q);
    const so = /viết hoa|viết tên/i.test(`${q.topic} ${q.q}`) ? nfc : thuong; // câu hỏi về viết hoa: hai lựa chọn chỉ khác nhau chữ hoa là đúng ý câu hỏi
    if (q.o.length < 3 || new Set(q.o.map((o) => so(o).trim())).size !== q.o.length) loi.push(`${at}: lựa chọn trùng nhau hay thiếu`);
    if (d > Math.max(1.2 * mx, mx + 8)) loi.push(`${at}: đáp án đúng dài hơn hẳn (${d} so với ${mx})`);
    if (q.o.length >= 4 && dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1) loi.push(`${at}: ba lựa chọn sai cùng mở đầu bằng “${dau[1]}”, đáp án đúng thì không`);
    if (q.o.some((o) => /^(Tất cả (các )?(ý|đáp án|phương án|câu)|Cả (hai|ba|A)( ý| đáp án| phương án| câu|,| và)|All of the above|None of the above|Both A)/.test(o))) loi.push(`${at}: lựa chọn kiểu “Tất cả…” (app xáo lựa chọn)`);
    (c.length === 1 ? c : c.slice(1).map((w, k) => c[k] + " " + w)).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|lên|giữa|từ|đến|unit|the|our|of|in|\d+)( |$)/u.test(w)).forEach((w) => {
      const co = q.o.map((o) => (" " + tuCua(o).join(" ") + " ").includes(" " + w + " "));
      if (co[0] && !co.slice(1).some(Boolean)) loi.push(`${at}: chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề`);
    });
  });
  const nhat = khac.filter((q) => dai(q).slice(1).every((x) => x < dai(q)[0])).length, ngan = khac.filter((q) => dai(q).slice(1).every((x) => x > dai(q)[0])).length;
  if (3 * nhat > mc.length || 3 * ngan > mc.length) loi.push(`${K.ma}: đáp án đúng dài nhất ở ${nhat}, ngắn nhất ở ${ngan} trong ${mc.length} câu nhiều lựa chọn (mỗi loại không quá một phần ba)`);
  return { loi, nhat, ngan, mc: mc.length };
}

/* dấu hiệu hình thức (Phiên RS4-1): trong câu nhiều lựa chọn, chỉ đáp án đúng có dấu phẩy (đáp án gộp hai ý, lựa chọn sai chỉ một ý), hay chỉ đáp án đúng viết hoa chữ đầu
   (ba lựa chọn kia cắt từ giữa câu). Script của kho đã sửa hết thì gọi (Toán 4, Tiếng Việt 4 kì II); soatKho không gọi vì các kho khác chưa sửa. */
function loHinhThuc(K) {
  const DAU = [[(o) => /[,;]/.test(o), "có dấu phẩy"], [(o) => /^[“"]?\p{Lu}/u.test(nfc(o)), "viết hoa chữ đầu"]];
  return K.cau.filter((q) => q.type === "mc").flatMap((q) => DAU.filter(([f]) => f(q.o[0]) && !q.o.slice(1).some(f)).map(([, m]) => `${K.ten(q)}: chỉ đáp án đúng ${m}`));
}

/* lời giải trỏ theo vị trí của lựa chọn (“hai dòng cuối nói về…”, “phần cuối chưa cho biết…”) trong khi app xáo lựa chọn (Phiên RS4-1). Câu có đoạn đọc không xét: “hai dòng cuối” là của
   bài thơ, đoạn văn. Gọi cùng chỗ với loHinhThuc. */
const RE_VI_TRI = /(?:hai|ba) (?:dòng|câu|cách|từ|từ ngữ|nhóm|lựa chọn)(?: còn lại)? (?:cuối|đầu)|(?:dòng|cách|phần|lựa chọn) (?:cuối|đầu)(?: tiên| cùng)?/iu;
function loiViTri(K) {
  return K.cau.filter((q) => q.type === "mc" && !q.p && RE_VI_TRI.test(nfc(q.x))).map((q) => `${K.ten(q)}: lời giải trỏ vị trí của lựa chọn: “${RE_VI_TRI.exec(nfc(q.x))[0]}”`);
}

/* 3. đúng/sai */
function loiDungSai(K) {
  const loi = [], kieu = (q) => q.a.map((x) => (x ? "Đ" : "S")).join(""), tf4 = K.cau.filter((q) => q.type === "tf4"), ds = tf4.map(kieu), tf = K.cau.filter((q) => q.type === "tf");
  ds.forEach((k, i) => { if (!/Đ/.test(k) || !/S/.test(k)) loi.push(`${K.ten(tf4[i])}: bốn ý toàn ${k[0]}`); });
  [K.d1, K.d2].forEach((d) => { const x = d.questions.filter((q) => q.type === "tf4").map(kieu); if (new Set(x).size !== x.length) loi.push(`${d.id}: kiểu Đ/S lặp: ${x.join(", ")}`); });
  const nhieu = Math.max(0, ...ds.map((k) => ds.filter((x) => x === k).length));
  if (nhieu > Math.ceil(ds.length / 3)) loi.push(`${K.ma}: một kiểu Đ/S dùng ${nhieu} lần: ${ds.join(", ")}`);
  if (ds.length >= 3 && !ds.some((k) => k[0] === "S")) loi.push(`${K.ma}: ý a của mọi câu bốn ý đều đúng: ${ds.join(", ")}`);
  if (tf.length >= 3 && new Set(tf.map((q) => q.a)).size < 2) loi.push(`${K.ma}: ${tf.length} câu đúng/sai một ý đều là ${tf[0].a ? "Đúng" : "Sai"}`);
  return loi;
}

/* 4. chữ. “em” được phép: trước hay sau các chữ dưới đây, và trong lời nhân vật (chữ trong “ ” hay « ») */
const EM_SAU = "bé|nhỏ|gái|trai|út|họ|ấy|ruột|sơ sinh|vợ|chồng", EM_TRUOC = "trẻ|chị|anh|các|hai|cho|bà|mẹ|người|một|cô|cậu|những";
const RE_EM = new RegExp(`(?<![\\p{L}])(?<!(?:${EM_TRUOC}) )em(?![\\p{L}])(?! (?:${EM_SAU})(?![\\p{L}]))`, "iu");
const boLoiNoi = (s) => nfc(s).replace(/“[^”]*”|«[^»]*»/g, " ");
function loiChu(K, anh, emDaXem) {
  const loi = [], thay = new Set();
  K.cau.forEach((q) => {
    const ds = D.chuCau(q).concat(K.doan(q) && !thay.has(q.p) ? [K.doan(q).title, K.doan(q).text] : []), at = K.ten(q);
    thay.add(q.p);
    ds.map(nfc).forEach((s) => {
      const bao = (m) => loi.push(`${at}: ${m}: ${s.slice(0, 90)}`);
      if (anh) { if (/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/iu.test(s)) bao("chữ tiếng Việt trong đề Tiếng Anh"); return; }
      if (/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])|(?<![\p{L}])(?:kỹ|lý)(?![\p{L}])/iu.test(s.replace(/(?<![\p{L}])Lý(?! (?:do|lẽ|thuyết|tưởng|trí)(?![\p{L}]))/gu, ""))) bao("dấu thanh, chữ y viết kiểu cũ (sách: khoẻ, thoả, khoá, kĩ, lí)");
      if (/(phương án|lựa chọn|đáp án|ý) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|lựa chọn|đáp án) [A-D](?![\p{L}])/iu.test(s)) bao("nhắc vị trí của phương án (app xáo lựa chọn)");
    });
    if (!anh && !(emDaXem || []).includes(at) && [q.q, q.x].concat(q.o || []).some((s) => RE_EM.test(boLoiNoi(s)))) loi.push(`${at}: gọi người làm bài là “bạn” (đã xem, là nhân vật em bé thì ghi ở emDaXem): ${q.q.slice(0, 60)}`);
  });
  return loi;
}

/* 5. đoạn đọc, chữ trích */
function loiDoan(K, trich) {
  const loi = Object.keys(K.PSG).filter((k) => !K.cau.some((q) => q.p === k)).map((k) => `đoạn ${k} không câu nào dùng`), gon = (s) => tuCua(s).join(" ");
  let n = 0;
  K.cau.filter((q) => q.p).forEach((q) => {
    const d = K.doan(q);
    if (!d) { loi.push(`${K.ten(q)}: không có đoạn ${q.p}`); return; }
    const T = " " + gon(d.title + " | " + d.text) + " ";
    [q.q, q.x].concat(q.o || []).forEach((s) => [...nfc(s).matchAll(/«([^«»]+)»/g)].forEach((m) => { n++;
      if (!m[1].split("…").every((x) => !gon(x) || T.includes(" " + gon(x) + " ")) && !(trich || []).includes(m[1])) loi.push(`${K.ten(q)}: chữ trích «${m[1]}» không có trong đoạn ${q.p}`); }));
  });
  return { loi, n };
}

/* 6. dò lộ */
function doLo(K, cumChung) {
  const chung = new Set((cumChung || []).map((c) => tuCua(c).join(" "))), ki = THU_TU.indexOf(ND.kiCuaDe(K.p.id)), file = K.p.file, ra = new Set();
  const truoc = K.BANKS.filter((b) => b.file === file && THU_TU.indexOf(ND.kiCuaDe(b.id)) >= 0 && THU_TU.indexOf(ND.kiCuaDe(b.id)) < ki && !b.pts)
    .flatMap((b) => { let i = 0; return b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => ({ q, ten: `${b.id.replace("ngau-nhien", "nn")}#${++i}`, d: q.p ? (b.passages || {})[q.p] : null, de: b.id })); });
  const nay = K.cau.map((q) => ({ q, ten: K.ten(q), d: K.doan(q), de: q.src, nay: true }));
  const khoa = (e) => {
    const q = e.q;
    if (q.type === "fill") return [...new Set([].concat(q.ans || []).map((a) => tuCua(a).join(" ")).filter((a) => a && !chung.has(a)))];
    if (q.type !== "mc") return [];
    const sai = q.o.slice(1).map((o) => tuCua(o).join(" "));
    return [...new Set(cum3(q.o[0]))].filter((c) => !chung.has(c) && sai.filter((s) => trongCum([s], c)).length < 2);
  };
  const E = nay.concat(truoc.filter((e) => nay.some((x) => x.q.topic === e.q.topic))).map((e) => Object.assign(e, { k: khoa(e), chu: D.chuCau(e.q).map((s) => tuCua(s).join(" ")), doan: e.d ? [e.d.title, e.d.text].map((s) => tuCua(s).join(" ")) : [] }));
  E.forEach((A) => A.k.length && E.forEach((B) => {
    if (A === B || (!A.nay && !B.nay)) return;
    if (!(A.q.topic === B.q.topic || (A.nay && B.nay && A.de === B.de && A.de !== K.p.id))) return;
    const T = B.chu.concat(B.d && B.q.p !== A.q.p ? B.doan : []);
    A.k.filter((c) => trongCum(T, c)).forEach((c) => ra.add(`${B.ten} → ${A.ten}: ${c}`));
  }));
  return [...ra].sort();
}

/* 7. chuỗi k từ trùng sách, trùng kho khác */
function trungChuoi(K, k, { gop, boQua, sach, khongDem }) {
  const opt = { cay: D.cayTen(gop || [], boQua || []) }, can = new Map(), thay = new Set();
  K.cau.forEach((q) => {
    if ((khongDem || []).includes(K.ten(q))) return;
    const ds = D.chuCau(q).concat(K.doan(q) && !thay.has(q.p) ? [K.doan(q).title, K.doan(q).text] : []);
    thay.add(q.p);
    ds.forEach((s) => D.chuoiTu(D.tuChuan(s, opt), k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(K.ten(q)); }));
  });
  const nguon = sach ? D.cacCuon().flatMap((c) => D.trangBoDau(c).map((t) => ({ id: `${c.id} ${t.nhan}`, w: D.tuTuBoDau(t.t, opt) })))
    : D.cacCau(K.BANKS).filter((e) => !e.b.id.startsWith(K.ma + "-")).flatMap((e) => D.chuCau(e.q).concat(e.q.p && D.doanCua(e.b, e.q) ? [D.doanCua(e.b, e.q).text] : []).map((s) => ({ id: e.ma, w: D.tuChuan(s, opt) })));
  return [...D.timChuoi(nguon, k, can)].map(([c, id]) => `${[...can.get(c)].join(", ")} ~ ${[...id].slice(0, 2).join(", ")}: ${c}`).sort();
}

function soatKho(K, o = {}) {
  const Quiz = ND.napQuiz(), tru = (ds, xem, ten) => { const x = new Set(xem || []); const thua = [...x].filter((s) => !ds.includes(s)); assert.deepEqual(thua, [], `${K.ma}: ${ten} ghi dòng không còn nữa`); return ds.filter((s) => !x.has(s)); };
  soatMaTran(o.khoRut || K, Quiz, o.khongRut, o.deCu, o.tong);
  const lc = loiLuaChon(K), doan = loiDoan(K, o.trich);
  assert.deepEqual(lc.loi, [], K.ma + ": lựa chọn");
  assert.deepEqual(loiDungSai(K), [], K.ma + ": câu đúng/sai");
  assert.deepEqual(loiChu(K, o.anh, o.emDaXem), [], K.ma + ": chữ viết");
  assert.deepEqual(doan.loi, [], K.ma + ": đoạn đọc, chữ trích");
  const lo = doLo(K, o.cumChung);
  if (process.env.DO_LO) console.log(`${K.ma}: đáp án có ở câu hiện cùng lúc (xem tay):\n${lo.map((s) => "  " + JSON.stringify(s) + ",").join("\n")}`);
  assert.deepEqual(tru(lo, o.daXem, "daXem"), [], `${K.ma}: đáp án có ở câu cùng đề, cùng chủ đề: chạy DO_LO=1, xem tay; lộ thật thì sửa câu, không thì ghi vào daXem`);
  if (process.env.DO_KHO) console.log(`${K.ma}: chuỗi 6 từ có ở câu của kho khác:\n${trungChuoi(K, 6, o).join("\n")}`);
  assert.deepEqual(trungChuoi(K, 8, o), [], `${K.ma}: chuỗi 8 từ có ở câu của kho khác`);
  if (D.coSach()) {
    if (process.env.DO_SACH) console.log(`${K.ma}: chuỗi 6 từ có ở chữ OCR của sách:\n${trungChuoi(K, 6, Object.assign({}, o, { sach: true })).join("\n")}`);
    assert.deepEqual(trungChuoi(K, 8, Object.assign({}, o, { sach: true })), [], `${K.ma}: chuỗi 8 từ có ở chữ của sách`);
  }
  console.log(`${K.ma}: ${K.cau.length} câu (${K.rieng.length} câu riêng), đáp án đúng dài nhất ở ${lc.nhat}/${lc.mc} câu nhiều lựa chọn${doan.n ? `, ${doan.n} chữ trích đối chiếu đoạn đọc` : ""}; dò lộ, so với ${D.coSach() ? D.cacCuon().length + " cuốn sách và " : ""}mọi kho khác.`);
}

module.exports = { moKho, soatKho, soatMaTran, loiLuaChon, loHinhThuc, loiViTri, loiDungSai, loiChu, loiDoan, doLo, trungChuoi, tuCua };
