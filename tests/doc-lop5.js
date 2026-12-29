// Các bước soát chung của đề lớp 5 (Toán, Tiếng Việt) soạn theo đề kiểm tra chung của Sở: phần dùng chung của các script tests/theoso-toan-tv5-<kì>.js (từ Phiên
// N5-dc2-toan-tv, gom từ tests/theoso-toan-tv5-ck1.js). Số, phép tính, hình đọc bằng tests/doc-toan5.js, thơ, tiếng, vần bằng tests/doc-van.js. Không phải script
// kiểm tra, tests/chay-mon.js không chạy riêng.
// - Chữ của câu: chu (mọi trường chữ), deBai (đề bài, lựa chọn, ô nối), trich (các chữ trong “”), boTrich, soO (số trong một lựa chọn, bỏ đơn vị).
// - DE_TAI_THAT["Toán" | "Tiếng Việt"][nơi]: bối cảnh, đề tài của đề thật cuối kì I năm 2026; đề soạn theo khung đó không được lặp.
// - thoNamChu(đoạn, tên, số khổ): thơ năm chữ, khổ bốn dòng; tiếng 2 và tiếng 4 khác thanh bằng trắc, dòng lẻ kết thanh trắc, dòng chẵn kết thanh bằng, dòng 2 và dòng 4
//   hiệp vần → các khổ. bai(b), dong(b): văn bản của đề (bỏ chú thích cuối bài), các dòng thơ.
// - SACH: file chữ OCR của Toán, Tiếng Việt, Ngữ văn lớp 4–7 ở ../OnUp-Book (không có thì rỗng), chuSach(file); trungSo(các câu, ten, file, quaNua): trang của cuốn sách Toán có
//   từ ba số liệu chung với một câu (quaNua: và quá nửa số liệu của câu) → ["<mã câu> ~ trang <trang in>: a; b; c"].
// - choKi({ Quiz, BANKS, EVENTS, KHUNG, ki, suKien, tenKi, nam, dan }) → các bước soát của một kì. KHUNG["<mã đề>"] = { noi, ma, mon, phut, dan: [cụm phải có ở lời dặn],
//     cau: [[câu của đề thật, phần trong app, dạng, chủ đề, mức, điểm, mã đoạn chung], …], that: { câu của đề thật: điểm }, khoi: [điểm từng khối của câu Viết],
//     hinhHoc: [điểm, [chủ đề]] }; dan của choKi là cụm phải có ở lời dặn mọi đề. Trả về:
//   DE, TOAN, TV, ALL, POOL, ten (câu → mã), datTen, chep (bản sửa hỏng để tự thử);
//   soatKhung(b): danh mục, khung từng câu, thang chấm, gộp lại so với điểm của đề thật, lời dặn, cách xưng hô, Quiz.grade;
//   lay, la, mot, mc, hinh, dapSo, co: đọc đề bài bằng biểu thức chính quy, so đáp án, đúng một lựa chọn, đọc hình, đáp số, ý chấm thứ i có cụm;
//   coCau (chữ có trong bài), soatTrich (mọi chữ trong “” có trong bài hay trong câu), docTV (chỗ dựa của câu đọc hiểu, lựa chọn sai không có trong bài);
//   tinhLai(b, RIENG, NGOAI): hàm riêng của đề rồi thử lại mọi đẳng thức (Toán), mọi chữ trích (Tiếng Việt; NGOAI: chữ không lấy từ bài) → số chỗ đã thử; conThieu(): câu, hình chưa kiểm tra;
//   doLo(b, KHOA): đáp án, ý chính của câu này có ở lời dặn, đề bài, hình của câu khác, lời giải câu đứng trước → các dòng; dapAn(q): đáp án Toán đem dò;
//   soTrung({ khongDau, chuoi, tap, quaNua }) → { nguyen, deBai, haiDe, kho, cauVan, sach, tenBai, soLieu }: các dòng trùng, script tự báo lỗi (nghĩa từng mục ở hàm). TU_CHUNG,
//   khongDau, chuoi và lời báo “chuỗi 8 từ trùng câu của kho khác” phải viết trong script: tests/soat-nhap.js, tests/doc-script.js đọc chúng từ chữ của script;
//   tuThu() → { thay, hong(hàm, đề, lời báo cần có, cách sửa hỏng), truot (lỗi không bắt được), so() }.
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { soatLoiDan, soatTenSo, timChuoi } = require("./de-chung.js");
const D5 = require("./doc-toan5.js"), { F, eq, fr, vn, dangThuc, dungChuoi, dangThucTG, dungTG, gan } = D5;
const { gon, khoTho, tieng, thanh, van, boChuThich, sum } = require("./doc-van.js");
const VI = "Viết";

/* ---------- chữ của câu ---------- */
const laToan = (b) => b.subject === "Toán", dung = (dk, o, s) => assert.ok(dk, o + ": " + s);
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], q.type === "fill" ? q.ans : [], (q.rubric || []).map((r) => r.c)); // mọi trường chữ
const deBai = (q) => [q.q].concat(q.o || [], q.l || [], q.r || []), NGOAC = /“([^“”]*)”/g, trich = (s) => [...String(s).matchAll(NGOAC)].map((m) => m[1]), boTrich = (s) => String(s).replace(NGOAC, "“”");
const soO = (o) => fr(o.replace(/ ?[^\d\s]+$/u, "")), vnF = (a) => a.n + "/" + a.d; // “2,08 m” → 2,08; “7,5%” → 7,5
const MAU = /(?:Một cách (?:viết|trả lời)|Ví dụ|Hoặc): “[^“”]*(?:“[^“”]*”[^“”]*)*”/g; // bài mẫu của học sinh, xưng “em”

/* ---------- bối cảnh, đề tài của đề thật cuối kì I năm 2026 ---------- */
const DE_TAI_THAT = {
  "Toán": { "Hà Nội": [/vườn hoa|khu nhà|sân vườn|trồng cỏ|bể nước|vòi nước|Rô-bốt|chiều cao của bốn/i, /diện tích của Thủ đô|bác Hoà|Nam chạy/i], "TP.HCM": [/bật xa|thể thao|túi gạo|đóng gạo|Sách trao tay|quyển sách|thùng|bồn hoa/i, /Lan viết|Mai cho rằng/i] },
  "Tiếng Việt": { "Hà Nội": [/nghề mộc|thợ mộc|dùi đục|chạm khắc|pho tượng|ngôi chùa|bảo vật|Chàng Sơn|Tây Phương/i], "TP.HCM": [/khu rừng|rừng xanh|rừng thông|tiếng suối|chim chóc|ngựa|con nai|khúc (ca|hát|nhạc)/i] }
};

/* ---------- bài đọc, bài thơ ---------- */
const vanGoc = (t) => van(t).replace(/^o(?=a)/, "").replace(/^y(?=ê)/, "i"); // “nhà – hoa”, “hiền – yên” hiệp vần
const bai = (b) => boChuThich(Object.values(b.passages)[0].text), dong = (b) => khoTho(Object.values(b.passages)[0]).flat();
const thoNamChu = (p, o, soKho) => {
  const K = khoTho(p); dung(K.length === soKho && K.every((k) => k.length === 4), o, `bài thơ ${soKho} khổ, mỗi khổ bốn dòng`);
  K.forEach((k, g) => { const w = k.map(tieng), t = `${o}, khổ ${g + 1}`; w.forEach((x, i) => { assert.equal(x.length, 5, `${t}, dòng ${i + 1}: năm tiếng`); dung(thanh(x[1]) !== thanh(x[3]), `${t}, dòng ${i + 1}`, "tiếng 2, tiếng 4 khác thanh bằng trắc"); assert.equal(thanh(x[4]), i % 2 ? "B" : "T", `${t}, dòng ${i + 1}: thanh của tiếng cuối`); }); assert.equal(vanGoc(w[1][4]), vanGoc(w[3][4]), `${t}: vần của dòng 2 và dòng 4 («${w[1][4]}» – «${w[3][4]}»)`); });
  return K;
};

/* ---------- sách (chữ OCR ở OnUp-Book) ---------- */
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = [4, 5, 6, 7].flatMap((l) => { const d = path.join(BOOK, "lop-" + l); return fs.existsSync(d) ? fs.readdirSync(d).filter((c) => /^(toan|tieng-viet|ngu-van)-/.test(c)).map((c) => path.join(d, c, "chu.txt")) : []; }).filter((f) => fs.existsSync(f));
const chuSach = (f) => fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ");
// số liệu riêng của một câu Toán, kể cả chữ trong hình: số thập phân, số trên 10; bỏ 3,14, 100, 1 000, 10 000, bỏ hỗn số, phân số
const soRieng = (q) => [...new Set((chu(q).concat(D5.chu(q.svg || "").map((t) => t.t)).join(" ").replace(/\d+ \d+\/\d+|\d+\/\d+/g, " ").match(/\d{1,3}(?: \d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || []).map((x) => x.replace(/ /g, "")).filter((x) => (/,/.test(x) ? x !== "3,14" : +x > 10 && ![100, 1000, 10000].includes(+x))))].sort((x, y) => parseFloat(x.replace(",", ".")) - parseFloat(y.replace(",", ".")));
const trungSo = (ds, ten, f, quaNua) => {
  const trang = fs.readFileSync(f, "utf8").split(/(?==== page-\d+ · )/).map((p) => ({ ten: (/trang in (\d+)/.exec(p) || [])[1], so: new Set((p.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/g) || []).map((x) => x.replace(/[ .](?=\d{3})/g, ""))) }));
  return ds.flatMap((q) => { const s = soRieng(q); return trang.slice(4).map((p) => [p.ten, s.filter((x) => p.so.has(x))]).filter(([, c]) => c.length >= 3 && (!quaNua || 2 * c.length > s.length)).map(([t, c]) => `${ten.get(q)} ~ trang ${t}: ${c.join("; ")}`); });
};

/* ---------- các bước soát của một kì ---------- */
const choKi = ({ Quiz, BANKS, EVENTS, KHUNG, ki, suKien, tenKi, nam, dan }) => {
  const POOL = { "Toán": BANKS.find((b) => b.id === `toan5-${ki}-ngau-nhien`), "Tiếng Việt": BANKS.find((b) => b.id === `tv5-${ki}-ngau-nhien`) }, MA = Object.keys(KHUNG);
  const DE = BANKS.filter((b) => new RegExp(`^(toan|tv)5-${ki}-`).test(b.id) && soatTenSo(b) !== null).sort((a, b) => MA.indexOf(a.id) - MA.indexOf(b.id));
  assert.deepEqual(DE.map((b) => b.id), MA, "các đề Toán 5, Tiếng Việt 5 theo đề của Sở trong danh mục phải có khung ở KHUNG");
  const ten = new Map(), datTen = (b, ma) => b.questions.forEach((q, i) => ten.set(q, (ma || KHUNG[b.id].ma) + "#" + (i + 1))); DE.forEach((b) => datTen(b));
  const ALL = DE.flatMap((b) => b.questions), TOAN = DE.filter(laToan), TV = DE.filter((b) => !laToan(b));

  const soatKhung = (b) => {
    const K = KHUNG[b.id], o = b.id, d = Quiz.deptOf(b), qs = b.questions, M = POOL[K.mon].pool.matrix;
    dung(soatTenSo(b) === "" && d.subject === K.mon && d.grade === 5 && d.term === tenKi && d.place === K.noi && d.year === nam, o, "tên, mã của đề theo đề của Sở");
    dung(b.grade === 5 && b.subject === K.mon && b.minutes === K.phut && b.pts === 10 && !b.pool && b.file === POOL[K.mon].file, o, `khối 5, ${K.phut} phút, pts 10, không pool`);
    assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), [suKien], `${o}: chỉ gắn vào ${suKien}`); dung(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), o, "không ở from của đề ngẫu nhiên");
    assert.equal(qs.length, K.cau.length, o + ": số câu"); assert.equal(b.n, qs.length, o + ": n");
    qs.forEach((q, i) => {
      const [, part, type, topic, lv, pt, p] = K.cau[i], t = o + "#" + (i + 1);
      Object.entries({ part: ["tên phần", part], type: ["dạng câu", type], topic: ["chủ đề", topic], lv: ["mức", lv], pt: ["điểm của câu", pt], p: ["đoạn chung", p] }).forEach(([f, [n, v]]) => assert.equal(q[f], v, `${t}: ${n} như khung`));
      dung(M[q.topic], t, "chủ đề có trong ma trận " + POOL[K.mon].id);
      if (type === "essay") dung(q.rubric.length >= 2 && q.rubric.every((r) => [0.25, 0.5].includes(r.p) && /^\p{Lu}/u.test(r.c) && !/[.;]$/.test(r.c)) && gan(sum(q.rubric.map((r) => r.p)), pt) && new Set(q.rubric.map((r) => r.c)).size === q.rubric.length, t, "thang chấm từ hai ý, mỗi ý 0,25 hoặc 0,5, tổng bằng điểm của câu");
      dung(type !== "tf" || /^Đúng hay sai\? /.test(q.q), t, "câu đúng/sai có lời hỏi, vì trang cả đề không hiện hai nút");
      chu(q).forEach((s) => { dung(!/[«»]/.test(s), t, "lớp 5 dùng ngoặc kép “”"); dung(!/(^|[^\p{L}])em(?![\p{L}])/iu.test(boTrich(s)), t, "gọi người làm bài là “bạn”: " + s); });
    });
    dung(b.auto === sum(qs.map((q) => (q.type === "essay" ? 0 : q.pt))) && b.auto < 10, o, "auto là điểm phần app chấm");
    // gộp các câu trong app thành câu của đề thật
    const T = Object.values(K.that), quy = laToan(b) ? 1 : 5 / sum(T), gop = {}; qs.forEach((q, i) => { gop[K.cau[i][0]] = (gop[K.cau[i][0]] || 0) + q.pt; });
    assert.deepEqual(Object.keys(gop), Object.keys(K.that).concat(K.khoi ? [VI] : []), o + ": đủ các câu của đề thật, đúng thứ tự"); assert.equal(sum(T), laToan(b) ? 10 : K.noi === "Hà Nội" ? 7 : 8, o + ": tổng điểm của đề thật");
    Object.entries(K.that).forEach(([c, v]) => dung(Math.abs(gop[c] - v * quy) <= (laToan(b) ? 1e-9 : 0.3), o, `câu ${c} của đề thật ${v} điểm, trong app ${gop[c]}`));
    if (K.hinhHoc) assert.equal(sum(qs.filter((q) => K.hinhHoc[1].includes(q.topic)).map((q) => q.pt)), K.hinhHoc[0], o + ": điểm phần hình học và đo lường");
    if (K.khoi) {
      const v = qs[qs.length - 1], don = v.rubric.reduce((a, r) => a.concat((a[a.length - 1] || 0) + r.p), []); assert.equal(sum(K.khoi), 5, o + ": các khối của câu Viết");
      K.khoi.reduce((s, x) => { dung(don.some((z) => gan(z, s + x)), o, `thang câu Viết không có mốc ${s + x} điểm`); return s + x; }, 0);
      dung(/\nĐề 1: .+\nĐề 2: /.test(v.q) && v.x.startsWith("Dàn ý gợi ý:\n– Đề 1 ") && /\n– Đề 2 /.test(v.x) && [["Mở đầu", "Triển khai", "Kết thúc"], K.noi === "Hà Nội" ? ["Mở đầu", "Triển khai", "Kết thúc"] : ["Mở bài", "Thân bài", "Kết bài"]].every((ds, k) => { const x = v.x.split(/\n– Đề 2 /)[k]; return ds.every((s) => x.includes("\n+ " + s + ": ")); }), o, "câu Viết ghi cả hai đề, gợi ý có dàn ý của cả hai");
      assert.equal(sum(qs.filter((q) => q.topic !== VI).map((q) => q.pt)), 5, o + ": phần đọc 5 điểm");
    }
    assert.deepEqual(Object.keys(b.passages || {}), [...new Set(qs.map((q) => q.p).filter(Boolean))], o + ": passages chỉ gồm đoạn của đề");
    assert.deepEqual(soatLoiDan(b.note), [], o + ": lời dặn");
    if (laToan(b)) { const phan = [...new Set(qs.map((q) => q.part))].filter((p) => !qs.some((q) => q.part === p && q.type === "essay")).map((p) => p.split(".")[0]); dung(b.note.includes(`; app chấm ${phan.join(", ")}, còn `), o, "lời dặn kể đúng các phần app chấm: " + phan.join(", ")); }
    [`như đề kiểm tra chung cuối học kì I năm 2026 của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", ...dan, ...K.dan].forEach((s) => dung(b.note.includes(s), o, `lời dặn thiếu “${s}”`));
    const G = Quiz.grade(qs, qs.map((q) => (q.type === "mc" ? 0 : q.type === "tf" ? q.a : q.type === "num" ? String(q.ans).replace(".", ",") : q.type === "fill" ? q.ans[0] : q.type === "match" ? q.l.map((_, k) => k) : null)));
    dung(G.max === 10 && gan(G.got, b.auto) && G.auto === b.auto, o, "Quiz.grade: làm đúng hết phần app chấm được đủ điểm phần đó");
  };
  const soatDeTai = (b, ds) => Object.values(b.passages || {}).flatMap((p) => [p.title, p.text]).concat(b.questions.flatMap(deBai)).forEach((s) => ds.forEach((re) => dung(!re.test(s), b.id, `lặp bối cảnh (${re}): ${(re.exec(s) || [])[0]}`)));

  /* ---------- Toán ---------- */
  const daKiem = new Set(), hinhDaDoc = new Set();
  const lay = (q, re, s) => { const m = re.exec(s || q.q); assert.ok(m, `${ten.get(q)}: đề bài không khớp ${re}`); return m.slice(1); };
  const la = (q, v) => { assert.equal(vn(F(Math.round(q.ans * 100), 100)), vn(v), ten.get(q) + ": đáp án"); };
  const mot = (q, f) => assert.deepEqual(q.o.filter(f), [q.o[0]], ten.get(q) + ": đúng một lựa chọn thoả, đứng đầu mảng");
  const mc = (q, v) => { mot(q, (o) => eq(soO(o), v)); assert.equal(new Set(q.o.map((o) => vnF(soO(o)))).size, q.o.length, ten.get(q) + ": hai lựa chọn bằng nhau"); };
  const hinh = (q, s) => { const svg = s || q.svg; assert.ok(svg, ten.get(q) + ": cần hình"); D5.soatChuHinh(svg, ten.get(q)); hinhDaDoc.add(svg); return svg; };
  const dapSo = (q, s) => dung(q.x.includes("\nĐáp số: " + s), ten.get(q), "đáp số " + s);
  const co = (q, i, ds) => ds.forEach((s) => dung(q.rubric[i].c.includes(s), ten.get(q), `ý chấm ${i + 1} thiếu “${s}”`));
  const coChuoi = (q) => { let n = 0; const thu = (c, f) => { n++; dung(f(c), ten.get(q), "sai “" + c.join(" ") + "”"); }; [q.x].concat((q.rubric || []).map((r) => r.c), q.type === "tf" ? [] : [q.q]).forEach((s) => { dangThuc(s).forEach((c) => thu(c, dungChuoi)); dangThucTG(s).forEach((c) => thu(c, dungTG)); }); return n; };

  /* ---------- Tiếng Việt ---------- */
  const coCau = (b, s, o) => dung(gon(bai(b)).includes(gon(s)), o, `“${s}” không đúng chữ của bài`); // không kể dấu câu, chữ hoa đầu câu trích
  // mọi chữ trong ngoặc kép của câu, trừ bài mẫu và ví dụ gạch đầu dòng, có trong bài (cả câu bỏ phần chú thích giữa hai dấu gạch ngang) hay trong chính câu đó; NGOAI[mã câu]: chữ khác được trích
  const soatTrich = (b, NGOAI) => sum(b.questions.map((q) => {
    const T = gon(Object.values(b.passages)[0].title + " | " + bai(b)) + gon(bai(b).replace(/ – [^–\n]+ – /g, " ")) + gon(deBai(q).join(" | ")), bo = ["Một phần"].concat((NGOAI || {})[ten.get(q)] || []), ds = chu(q).flatMap((s, i) => trich(i === 0 ? s : s.replace(MAU, "").replace(/\n– [^\n]*/g, ""))).filter((s) => !bo.includes(s));
    ds.forEach((s) => dung(T.includes(gon(s)), ten.get(q), `“${s}” không có trong bài`)); return ds.length;
  }));
  // cu: chỗ dựa trong bài của từng câu đọc hiểu; khacBai: chữ của lựa chọn sai không có trong bài (lựa chọn sai có trong bài thì phải là chi tiết của việc khác)
  const docTV = (b, cu, khacBai) => {
    const Q = b.questions; Q.filter((q) => q.p).forEach((q, i) => coCau(b, cu[i], ten.get(q) + ", chỗ dựa")); assert.equal(Q.filter((q) => q.p).length, cu.length, b.id + ": mỗi câu đọc hiểu một chỗ dựa ở CU");
    khacBai.forEach((ds, i) => ds.forEach((s) => { dung(Q[i].o.slice(1).some((o) => o.includes(s)) && !gon(bai(b)).includes(gon(s)), ten.get(Q[i]), `lựa chọn sai “${s}” không được có trong bài`); }));
  };

  /* ---------- chạy hàm riêng của đề ---------- */
  const tinhLai = (b, RIENG, NGOAI) => { RIENG[b.id](b); if (laToan(b)) { const n = sum(b.questions.map(coChuoi)); b.questions.forEach((q) => { daKiem.add(q); dung(!/\d\.\d|(^|[\s(])[−-]\d|dam²|hm²|\b\d{4,}\b/.test(chu(q).join("\n").replace(/\d+\/\d+/g, "").replace(/năm \d{4}(?!\d)/gi, "")), ten.get(q), "cách viết số như sách, không số âm"); }); return n; } b.questions.forEach((q) => daKiem.add(q)); return soatTrich(b, NGOAI); };
  const HINH = DE.flatMap((b) => Object.values(b.passages || {}).map((p) => p.svg).concat(b.questions.map((q) => q.svg))).filter(Boolean);
  const conThieu = () => ALL.filter((q) => !daKiem.has(q)).map((q) => ten.get(q)).concat(HINH.filter((s) => !hinhDaDoc.has(s)).map((s) => "hình " + /<title>([^<]*)/.exec(s)[1]));
  const chep = (b, f) => { const c = Object.assign({}, b, { passages: b.passages && JSON.parse(JSON.stringify(b.passages)), questions: b.questions.map((q) => JSON.parse(JSON.stringify(q))) }); f(c, c.questions); datTen(c, "thử"); return c; };

  /* ---------- dò lộ trong một đề (mọi câu cùng hiện) ----------
     Toán: đáp án của câu (lựa chọn đúng, đáp số) ở vị trí kết quả, hay số có đơn vị, số thập phân; Tiếng Việt: ý chính ở KHOA. Không được có ở lời dặn, đề bài chung, đề bài và hình
     của câu khác, lời giải và thang chấm của câu đứng trước. Bài đọc, bài thơ, câu của bài trích lại ở đề bài không tính: tìm ra ý trong bài chính là việc của câu hỏi. */
  const KQ = "(?:=|(?:^|[\\s(])(?:là|bằng|được|Ra))\\s+", thoat = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  const dapAn = (q) => (q.type === "mc" ? [q.o[0]] : q.type === "num" ? [vn(F(Math.round(q.ans * 100), 100)) + (q.unit ? " " + q.unit : "")] : q.type === "essay" ? [...q.x.matchAll(/Đáp số: (\d+ giờ \d+ phút|[\d ,]+ [^\s.]+)/g)].map((m) => m[1]) : []);
  const coDA = (t, a) => { const s = a.replace(/ [^\d\s/]+$/u, ""); return new RegExp(`(?<![\\d,\\p{L}/])${thoat(a)}(?![\\d/\\p{L}]|,\\d| \\d{3})`, "u").test(t) || (/\d/.test(s) && new RegExp(KQ + thoat(s) + "(?![\\d/]|,\\d| \\d{3})", "u").test(t)); };
  const doLo = (b, KHOA) => {
    const Q = b.questions, T = (q) => D5.chu(q.svg || "").map((t) => t.t), dau = [["lời dặn", b.note]].concat(laToan(b) ? Object.values(b.passages || {}).flatMap((p) => [p.text].concat(D5.chu(p.svg || "").map((t) => t.t)).map((s) => ["đề bài chung", s])) : []);
    const caCau = laToan(b) ? [] : bai(b).split(/\n|(?<=[.!?])\s+/); // lựa chọn là nguyên một câu của bài cũng là chữ của bài
    const de = (q) => (laToan(b) ? deBai(q) : deBai(q).filter((s) => !caCau.includes(s)).map((s) => s.replace(NGOAC, (m, c) => (gon(bai(b)).includes(gon(c)) ? "“”" : m)))), kia = (i) => dau.concat(Q.flatMap((p, j) => (j === i ? [] : de(p).concat(j < i ? chu(p).filter((s) => !deBai(p).includes(s)) : [], T(p)).map((s) => ["#" + (j + 1), s]))));
    return Q.flatMap((q, i) => (laToan(b) ? dapAn(q).flatMap((a) => kia(i).filter(([o, s]) => coDA(s, a) && !(b.questions[i].p && o === "đề bài chung")).map(([o]) => `${o} → #${i + 1}: ${a}`)) : (KHOA[b.id][i] || []).flatMap((re) => kia(i).filter(([, s]) => re.test(s)).map(([o, s]) => `${o} → #${i + 1}: ${re.exec(s)[0]}`))));
  };

  /* ---------- so trùng với kho khác, với sách; chuoi(chữ, k): các chuỗi k từ của script, khongDau(chữ): các từ đã chuẩn hoá ----------
     nguyen: đề bài trùng nguyên câu; deBai: chuỗi 6 từ chung với đề bài câu khác cùng file; haiDe: chuỗi 8 từ chung của hai đề cùng môn; kho: chuỗi 8 từ chung với câu, đoạn
     đọc của mọi kho khác; cauVan: câu văn, dòng thơ (cả câu ngắn dưới 8 từ) có ở đoạn đọc kho khác; sach: chuỗi 8 từ có trong chữ OCR của sách; tenBai: tên bài đọc có trong sách
     Tiếng Việt; soLieu: trang của Toán 5 tập đó có từ ba số liệu của một câu. Không có sách thì ba mục cuối là null. DO_KHO=1, DO_SACH=1 in chuỗi 6 từ để xem tay. */
  const soTrung = ({ khongDau, chuoi, tap, quaNua }) => {
    const truong = (ds, chiDe) => ds.flatMap((b) => Object.entries(b.passages || {}).filter(() => !chiDe || laToan(b)).map(([k, p]) => [`${KHUNG[b.id].ma} đoạn ${k}`, p.text]).concat(b.questions.flatMap((q) => (chiDe ? [q.q] : chu(q)).map((s) => [ten.get(q), s])))); // [mã câu, chữ]
    const tim = (ds, nguon, k) => { const can = new Map(); ds.forEach(([o, s]) => chuoi(s, k).forEach((c) => { if (!can.has(c)) can.set(c, new Set()); can.get(c).add(o); })); return [...timChuoi(nguon, k, can)].flatMap(([c, ids]) => [...can.get(c)].flatMap((o) => [...ids].map((id) => `${o} ~ ${id}: ${c}`))); };
    const cuaDe = (b) => b.questions.filter((q) => !b.pool || q.src === b.id), tu = (ss) => ss.flatMap((s) => khongDau(String(s)).concat("|")), chuKhac = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || [], (q.rubric || []).map((r) => r.c)).filter(Boolean);
    const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), KHAC = BANKS.filter((b) => !DE.includes(b)), theoMon = (f) => [TOAN, TV].flatMap((ds) => f(ds, KHAC.filter((b) => b.file === ds[0].file)));
    const nguon = KHAC.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu(chuKhac(q)) })).concat(Object.entries(b.passages || {}).map(([k, p]) => ({ id: b.id + " " + k, w: tu([p.text || ""]) }))));
    assert.ok(nguon.length > 20000 && [`toan5-${ki}-ngau-nhien#1`, `tv5-${ki}-de1#1`].every((id) => nguon.some((x) => x.id === id)), "so với mọi kho, cả kho cùng kì");
    const cau = (t) => t.split(/\n|(?<=[.!?…”])\s+/).map(goc).filter((s) => s.length >= 12), cu = new Set(KHAC.flatMap((b) => Object.values(b.passages || {}).flatMap((p) => cau(p.text || ""))));
    const T = {
      nguyen: theoMon((ds, cung) => { const c = new Set(cung.flatMap((b) => b.questions.map((q) => goc(q.q)))); return ds.flatMap((b) => b.questions).filter((q) => c.has(goc(q.q))).map((q) => ten.get(q)); }),
      deBai: theoMon((ds, cung) => tim(truong(ds, true), cung.flatMap((b) => cuaDe(b).map((q, i) => ({ id: b.id + "#" + (i + 1), w: tu([q.q]) }))), 6)),
      haiDe: theoMon((ds) => tim(truong([ds[0]]), truong([ds[1]]).map(([o, s]) => ({ id: o, w: tu([s]) })), 8)),
      kho: tim(truong(DE), nguon, 8), cauVan: TV.flatMap((b) => cau(bai(b)).filter((s) => cu.has(s)).map((s) => b.id + ": " + s)), sach: null, tenBai: null, soLieu: null
    };
    if (process.env.DO_KHO) console.log("Chuỗi 6 từ trùng câu của kho khác (xem tay):\n" + tim(truong(DE), nguon, 6).join("\n"));
    if (!SACH.length) { console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách."); return T; }
    const cuon = SACH.map((f) => ({ id: path.basename(path.dirname(f)), w: tu([chuSach(f)]) })), het = truong(DE).concat(DE.map((b) => [KHUNG[b.id].ma + " lời dặn", b.note])), sachTV = SACH.map((f, i) => [cuon[i].id, " " + cuon[i].w.join(" ") + " ", gon(chuSach(f))]).filter(([id]) => /tieng-viet/.test(id));
    assert.ok([`toan-5-tap-${tap}`, `tieng-viet-5-tap-${tap}`].every((c) => cuon.some((x) => x.id === c)), "OnUp-Book có Toán 5, Tiếng Việt 5 tập " + tap);
    if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + tim(het, cuon, 6).join("\n"));
    T.sach = tim(het, cuon, 8); T.tenBai = TV.flatMap((b) => { const t = trich(Object.values(b.passages)[0].title)[0], s = " " + khongDau(t).join(" ") + " ", ngan = tieng(t).length < 4; return sachTV.filter(([, w, g]) => g.includes(gon(t)) || (!ngan && w.includes(s))).map(([id]) => `${b.id} ~ ${id}`); }); // tên dưới bốn tiếng bỏ dấu thì trùng nhầm, chỉ so chữ đủ dấu
    T.soLieu = trungSo(TOAN.flatMap((b) => b.questions), ten, SACH.find((f) => f.includes(`toan-5-tap-${tap}`)), quaNua);
    console.log("Đã so với chữ OCR của " + SACH.length + " cuốn Toán, Tiếng Việt, Ngữ văn lớp 4–7 (OnUp-Book)."); return T;
  };

  /* ---------- tự thử: chép đề, sửa hỏng một chỗ, hàm soát phải báo đúng lỗi ---------- */
  const tuThu = () => {
    const truot = []; let n = 0;
    const thay = (o, k, a, c) => { assert.ok(String(o[k]).includes(a), "tự thử: không có “" + a + "”"); o[k] = o[k].replace(a, c); };
    const hong = (ham, b, re, f) => { const c = chep(b, f); let bao = "không báo lỗi"; try { ham(c); } catch (e) { bao = e.message; } n++; if (!re.test(bao)) truot.push(`${b.id}, lỗi ${n}: cần ${re}, được: ${bao.slice(0, 160)}`); };
    return { thay, hong, truot, so: () => n };
  };
  return { POOL, DE, ALL, TOAN, TV, HINH, ten, datTen, chep, soatKhung, soatDeTai, lay, la, mot, mc, hinh, dapSo, co, coCau, soatTrich, docTV, tinhLai, conThieu, dapAn, doLo, soTrung, tuThu };
};

module.exports = { dung, trich, soO, soRieng, DE_TAI_THAT, bai, dong, thoNamChu, choKi };
