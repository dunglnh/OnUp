// Đọc và soát đề Ngữ văn soạn theo đề kiểm tra chung của Sở: phần dùng chung của các script tests/theoso-van<khối>-<kì>.js (từ Phiên N12-dc1-van,
// gom từ tests/theoso-van9-ck1.js; đang dùng ở script đó, tests/theoso-van9-ck2.js, tests/theoso-van12-ck1.js, tests/theoso-van12-ck2.js). Không phải script kiểm tra,
// tests/chay-mon.js không chạy riêng.
// - Chữ của câu, văn bản: deBai (đề bài bỏ nhãn “Câu N. ”), tenVB (tên văn bản, bỏ tên phần và loại), chu (đề bài, gợi ý, từng ý thang chấm), soChu (số
//   chữ), gon (chữ thường, bỏ dấu câu, thêm khoảng trắng hai đầu để tìm cả từ), trongNgoac (các chữ trong «»), boChuThich (bỏ dòng chú thích cuối văn
//   bản), khoTho (các khổ, mỗi khổ một mảng dòng), cacDoan (các đoạn đánh số), cauDau (câu mở đầu của đoạn), baiMau (bài mẫu đủ số chữ), coDu.
// - Tiếng, thanh, vần: tieng, thanh, van, hiepVan. Luật thơ: songThatLucBat (Tri thức ngữ văn 9, Bài 2) trả về các cặp tiếng hiệp vần; tuTuyet (thất ngôn
//   tứ tuyệt: tiếng 2, 4, 6 theo luật, niêm, thanh cuối dòng) trả về ba tiếng cuối dòng 1, 2, 4; thoDeuTieng (thơ sáu, bảy, tám chữ chia khổ bốn dòng:
//   Tri thức ngữ văn 9, Bài 7) trả về kiểu vần (liền, cách) và các cặp tiếng hiệp vần của từng khổ.
// - choKi({ Quiz, BANKS, EVENTS, KHUNG, POOL, khoi, suKien, tenKi, nam, dot }) → các bước soát của một kì:
//   soatKhung(b): danh mục (tên, mã, khối, 90 phút, pts 10, không pool, chỉ gắn kì suKien, không ở from của đề ngẫu nhiên nào); hai phần, chủ đề, mức,
//     điểm từng câu; thang chấm 0,25 / 0,5 / 1, tổng bằng pt, thang câu viết đi qua đúng mốc từng khối của thang thật; văn bản (mã, tên, loại, độ dài);
//     dàn ý; lời dặn; Quiz.grade. KHUNG["<mã đề>"] = { noi, ma, doc: { p, loai, dong hay chu: [từ, đến], cau: [[chủ đề, mức, điểm], …] },
//     viet: { p, loai, chu, pt, khoi: [điểm từng khối], de: [cụm phải có ở đề bài], y: [đầu mục của dàn ý] }, dan: [cụm phải có ở lời dặn] };
//     văn bản không phải người soạn viết thì ghi cả tên ở ten.
//   soatDeTai(b, ds): văn bản (bỏ chú thích), tên văn bản, đề bài không có cụm nào của đề thật (ds: biểu thức chính quy).
//   soatTrich(b, NGOAI, THEM): mọi chữ trong «» của câu có trong văn bản của câu (câu không có văn bản: trong đề bài của chính nó), hay trong THEM["<mã
//     câu>"] (đoạn trích in ở đề bài); chữ không lấy từ văn bản ghi ở NGOAI["<mã câu>"] → số chữ trích đã đối chiếu.
//   doLo(b, ds): ý chính của câu i (ds[i]: biểu thức chính quy) có ở lời dặn, tên văn bản, đề bài câu khác, gợi ý và thang chấm câu đứng trước → các dòng.
//   xemLo(DE): chuỗi 3 từ của thang chấm có ở lời dặn, đề bài câu khác, để xem tay (DO_LO=1).
"use strict";
const assert = require("assert");
const { soatLoiDan, soatTenSo } = require("./de-chung.js");
const sum = (a) => a.reduce((s, v) => s + v, 0), gan = (a, b) => Math.abs(a - b) < 1e-9;
const P1 = "Phần I. Đọc hiểu", P2 = "Phần II. Viết";

/* ---------- chữ của câu, của văn bản ---------- */
const deBai = (q) => q.q.replace(/^Câu \d+\. /, ""), tenVB = (p) => p.title.replace(/^Phần [IVX]+\. [^:]+: /, "").replace(/ \([^()]*\)$/, "").replace(/[«»]/g, "");
const chu = (q) => [q.q, q.x].concat(q.rubric.map((r) => r.c)), soChu = (s) => String(s).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const gon = (s) => " " + String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
const trongNgoac = (s) => [...String(s).matchAll(/«([^«»]+)»/g)].map((m) => m[1]);
const boChuThich = (s) => s.replace(/\n\n\([^\n]*\)$/, ""); // chú thích từ ngữ cuối văn bản (“thầy u: bố mẹ”) không phải lời văn, lời thơ
const khoTho = (p) => p.text.split(/\n\s*\n/).map((k) => k.split("\n").map((l) => l.trim()).filter((l) => l && !/^\(/.test(l))).filter((k) => k.length); // bỏ dòng ghi lời của ai, chú thích
const cacDoan = (t) => t.split("\n").filter((l) => /^\(\d\) /.test(l)), cauDau = (doan) => /^\(\d\) (.+?[.!?])(?= |$)/.exec(doan)[1];
const coDu = (o, s, ds) => ds.forEach((x) => assert.ok(s.includes(x), `${o}: thiếu “${x}”`));
// bài mẫu của câu trả lời: đoạn «…» đứng riêng một dòng sau dòng mở bằng một trong các chữ này
const baiMau = (o, x, a, z) => { const m = /(?:Một cách trả lời|Một bài làm mẫu)[^\n]*:\n«([^»]+)»/.exec(x); assert.ok(m, o + ": gợi ý cần một bài mẫu"); const n = soChu(m[1]); assert.ok(n >= a && n <= z, `${o}: bài mẫu ${n} chữ, cần ${a}–${z}`); };

/* ---------- tiếng, thanh, vần; luật thơ ---------- */
const TRAC = /[̣́̉̃]/; // sắc, hỏi, ngã, nặng
const tieng = (s) => String(s).normalize("NFC").replace(/[«»“”"(),.;:!?…–—]/g, " ").split(/\s+/).filter(Boolean);
const thanh = (t) => (TRAC.test(t.normalize("NFD")) ? "T" : "B");
const van = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase()
  .replace(/^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/, "");
const LUAT = [{ B: [5], T: [7] }, { B: [3, 7], T: [5] }, { B: [2, 6], T: [4] }, { B: [2, 6, 8], T: [4] }];
// kiểm luật song thất lục bát từng khổ bốn dòng → các cặp tiếng hiệp vần [[a, b], …]
const songThatLucBat = (K, o) => {
  const cap = [], cung = (a, b, s) => { assert.equal(van(a), van(b), `${o}: ${s} («${a}» – «${b}»)`); assert.equal(thanh(a), thanh(b), `${o}: ${s}, thanh («${a}» – «${b}»)`); cap.push([a, b]); };
  let truoc = null;
  K.forEach((k, g) => {
    assert.equal(k.length, 4, `${o}, khổ ${g + 1}: bốn dòng`);
    const w = k.map(tieng);
    w.forEach((x, i) => {
      assert.equal(x.length, [7, 7, 6, 8][i], `${o}, khổ ${g + 1}, dòng ${i + 1}: số tiếng`);
      LUAT[i].B.forEach((v) => assert.equal(thanh(x[v - 1]), "B", `${o}, khổ ${g + 1}, dòng ${i + 1}: tiếng ${v} («${x[v - 1]}») phải thanh bằng`));
      LUAT[i].T.forEach((v) => assert.equal(thanh(x[v - 1]), "T", `${o}, khổ ${g + 1}, dòng ${i + 1}: tiếng ${v} («${x[v - 1]}») phải thanh trắc`));
    });
    if (truoc) cung(truoc, w[0][4], `khổ ${g + 1}, vần với khổ trước`);
    cung(w[0][6], w[1][4], `khổ ${g + 1}, vần lưng thất 1 – thất 2`); cung(w[1][6], w[2][5], `khổ ${g + 1}, vần chân thất 2 – lục`); cung(w[2][5], w[3][5], `khổ ${g + 1}, vần lưng lục – bát`);
    truoc = w[3][7];
  });
  return cap;
};
// kiểm luật thất ngôn tứ tuyệt của bốn dòng → [tiếng cuối dòng 1, dòng 2, dòng 4]
const tuTuyet = (D, o) => {
  assert.equal(D.length, 4, o + ": bốn dòng");
  const w = D.map(tieng); w.forEach((x, i) => assert.equal(x.length, 7, `${o}, dòng ${i + 1}: bảy tiếng`));
  const dau = thanh(w[0][1]), nguoc = dau === "B" ? "T" : "B"; // luật theo tiếng 2 của dòng 1; dòng 2 đối, dòng 3 niêm với dòng 2, dòng 4 niêm với dòng 1
  [dau, nguoc, nguoc, dau].forEach((x, i) => { const y = x === "B" ? "T" : "B"; assert.deepEqual([1, 3, 5].map((v) => thanh(w[i][v])), [x, y, x], `${o}, dòng ${i + 1}: tiếng 2, 4, 6 theo luật bằng trắc`); });
  const c = w.map((x) => x[6]); assert.deepEqual(c.map(thanh), ["B", "B", "T", "B"], o + ": dòng 1, 2, 4 kết bằng thanh bằng, dòng 3 kết bằng thanh trắc");
  return [c[0], c[1], c[3]];
};

// hiệp vần: cùng vần, cùng thanh bằng hoặc cùng thanh trắc
const hiepVan = (a, b) => van(a) === van(b) && thanh(a) === thanh(b);
// kiểm thơ sáu, bảy, tám chữ chia khổ bốn dòng (n tiếng mỗi dòng, vần chân) → từng khổ { kieu: "liền" | "cách", cap: [[tiếng, tiếng, dòng, dòng], …] }
const thoDeuTieng = (K, n, o) => K.map((k, g) => {
  assert.equal(k.length, 4, `${o}, khổ ${g + 1}: bốn dòng`);
  const c = k.map((l, i) => { const x = tieng(l); assert.equal(x.length, n, `${o}, khổ ${g + 1}, dòng ${i + 1}: số tiếng`); return x[n - 1]; });
  const cap = (ds) => ds.filter(([i, j]) => hiepVan(c[i], c[j])).map(([i, j]) => [c[i], c[j], i + 1, j + 1]), lien = cap([[0, 1], [2, 3]]), cach = cap([[0, 2], [1, 3]]);
  assert.ok(lien.length + cach.length > 0, `${o}, khổ ${g + 1}: không cặp tiếng cuối dòng nào hiệp vần (${c.join(", ")})`);
  return lien.length > cach.length ? { kieu: "liền", cap: lien } : { kieu: "cách", cap: cach };
});

/* ---------- các bước soát của một kì ---------- */
const choKi = ({ Quiz, BANKS, EVENTS, KHUNG, POOL, khoi, suKien, tenKi, nam, dot }) => {
  const M = POOL.pool.matrix, maCau = (b, i) => KHUNG[b.id].ma + "#" + (i + 1);
  const soatKhung = (b) => {
    const K = KHUNG[b.id], o = b.id, d = Quiz.deptOf(b), qs = b.questions;
    assert.ok(soatTenSo(b) === "" && d.subject === "Ngữ văn" && d.grade === khoi && d.term === tenKi && d.place === K.noi && d.year === nam, o + ": tên, mã của đề theo đề của Sở");
    assert.ok(b.grade === khoi && b.subject === "Ngữ văn" && b.minutes === 90 && b.pts === 10 && b.auto === undefined && !b.pool, `${o}: khối ${khoi}, môn Ngữ văn, 90 phút, pts 10, không auto, không pool`);
    assert.deepEqual(EVENTS.filter((e) => (e.banks || []).includes(b.id)).map((e) => e.id), [suKien], `${o}: chỉ gắn vào ${suKien}`);
    assert.ok(!BANKS.some((x) => x.pool && x.pool.from.includes(b.id)), o + ": không ở from của đề ngẫu nhiên");
    const y = K.doc.cau.map(([topic, lv, pt]) => ({ part: P1, topic, lv, pt, p: K.doc.p })).concat({ part: P2, topic: "Viết", lv: 3, pt: K.viet.pt, p: K.viet.p });
    assert.equal(qs.length, y.length, `${o}: ${y.length} câu như đề thật`); assert.equal(b.n, y.length, o + ": n");
    qs.forEach((q, i) => {
      const t = o + "#" + (i + 1), k = y[i];
      assert.ok(q.type === "essay" && M[q.topic], t + ": câu tự luận, chủ đề của ma trận " + POOL.id);
      ["part", "topic", "lv", "pt"].forEach((f) => assert.equal(q[f], k[f], `${t}: ${{ part: "tên phần", topic: "chủ đề", lv: "mức", pt: "điểm của câu" }[f]} như đề thật`));
      assert.equal(q.p || "", k.p, t + ": văn bản của câu");
      assert.ok(k.part === P1 ? q.q.startsWith(`Câu ${i + 1}. `) && /^\p{Lu}/u.test(deBai(q)) : !/^Câu \d/.test(q.q), `${t}: đề bài phần đọc hiểu mở đầu bằng nhãn “Câu ${i + 1}. ”, câu viết không có nhãn`);
      assert.ok(q.rubric.length >= 2 && q.rubric.every((r) => [0.25, 0.5, 1].includes(r.p) && /^\p{Lu}/u.test(r.c) && !/[.;]$/.test(r.c)) && gan(sum(q.rubric.map((r) => r.p)), q.pt), t + ": thang chấm từ hai ý, mỗi ý 0,25, 0,5 hoặc 1, tổng bằng điểm của câu");
      assert.equal(new Set(q.rubric.map((r) => r.c)).size, q.rubric.length, t + ": hai ý chấm giống nhau");
    });
    // câu viết: tổng dồn của thang chấm đi qua đúng mốc của từng khối ở thang thật; đề bài, dàn ý đủ các phần
    const v = qs[qs.length - 1], don = v.rubric.reduce((a, r) => a.concat((a[a.length - 1] || 0) + r.p), []);
    K.viet.khoi.reduce((s, x) => { assert.ok(don.some((z) => gan(z, s + x)), `${o}: thang câu viết không có mốc ${s + x} điểm (các khối ${K.viet.khoi.join(" – ")})`); return s + x; }, 0);
    K.viet.de.forEach((s) => assert.ok(v.q.includes(s), `${o}: đề bài câu viết thiếu “${s}”`));
    assert.ok(v.x.startsWith("Dàn ý gợi ý:\n") && K.viet.y.every((s) => new RegExp("\\n– " + s, "u").test(v.x)), `${o}: dàn ý có các phần ${K.viet.y.join(", ")}`);
    // văn bản: đúng các mã, loại ghi ở tên, độ dài
    assert.deepEqual(Object.keys(b.passages).sort(), [K.doc.p, K.viet.p].filter(Boolean).sort(), o + ": passages chỉ gồm văn bản của đề");
    [K.doc, K.viet].filter((x) => x.p).forEach((x) => {
      const p = b.passages[x.p]; assert.equal(p.title, `${x === K.doc ? P1 : P2}: ` + (x.ten || `«${tenVB(p)}» (${x.loai} người soạn viết)`), `${o}, ${x.p}: tên văn bản ghi tên phần, tên bài, ${x.ten ? "tác giả" : "loại và người soạn viết"}`);
      if (x.dong) { const n = khoTho(p).flat().length; assert.ok(n >= x.dong[0] && n <= x.dong[1], `${o}, ${x.p}: ${n} dòng thơ, cần ${x.dong.join("–")}`); }
      if (x.chu) { const n = soChu(p.text); assert.ok(n >= x.chu[0] && n <= x.chu[1], `${o}, ${x.p}: ${n} chữ, cần ${x.chu.join("–")}`); }
    });
    // lời dặn: soạn mới, không phải đề thật; năm sau có thể khác; các phần, cách làm
    assert.deepEqual(soatLoiDan(b.note), [], o + ": lời dặn");
    [`như đề kiểm tra chung ${dot} của Sở GD&ĐT ${K.noi}; không phải đề thật.`, "xem thông báo của Sở.", "tự chấm từng ý theo thang", ...K.dan].forEach((s) => assert.ok(b.note.includes(s), `${o}: lời dặn thiếu “${s}”`));
    const G = Quiz.grade(qs, qs.map(() => null));
    assert.ok(G.max === 10 && G.auto === 0 && G.got === 0, o + ": Quiz.grade: tối đa 10, không có phần chấm tự động");
    assert.deepEqual(G.parts.map((p) => [p.part, p.max]), [[P1, sum(K.doc.cau.map((c) => c[2]))], [P2, K.viet.pt]], o + ": Quiz.grade: điểm từng phần");
  };
  const soatDeTai = (b, ds) => {
    const T = Object.values(b.passages).flatMap((p) => [p.title, boChuThich(p.text)]).concat(b.questions.map((q) => q.q));
    ds.forEach((re) => T.forEach((t) => assert.ok(!re.test(t), `${b.id}: lặp đề tài của đề thật (${re}): ${(re.exec(t) || [])[0]}`)));
  };
  const soatTrich = (b, NGOAI, THEM) => sum(b.questions.map((q, i) => {
    const ma = maCau(b, i), p = q.p ? b.passages[q.p] : null, T = (p ? gon(tenVB(p) + " | " + p.text) : gon(deBai(q))) + gon((THEM || {})[ma] || ""), bo = NGOAI[ma] || [];
    const ds = chu(q).flatMap(trongNgoac).filter((s) => !bo.some((re) => re.test(s)));
    ds.forEach((s) => assert.ok(T.includes(gon(s)), `${ma}: «${s}» không có trong văn bản`));
    return ds.length;
  }));
  const doLo = (b, ds) => ds.flatMap((KH, i) => KH.flatMap((re) => [["lời dặn", b.note]].concat(Object.values(b.passages).map((p) => ["tên văn bản", p.title]), b.questions.flatMap((q, j) => (j === i ? [] : (j < i ? chu(q) : [q.q]).map((s) => ["#" + (j + 1), s]))))
    .filter(([, s]) => re.test(s)).map(([o, s]) => `${o} → #${i + 1}: ${re.exec(s)[0]}`)));
  const xemLo = (DE) => {
    const cum = (s) => { const w = gon(s).trim().split(" "), r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
    return [...new Set(DE.flatMap((b) => b.questions.flatMap((q, i) => q.rubric.flatMap((r) => cum(r.c)).flatMap((c) => [["lời dặn", b.note]].concat(b.questions.map((k, j) => ["#" + (j + 1), k.q]).filter((x, j) => j !== i)).filter(([, s]) => gon(s).includes(" " + c + " ")).map(([o]) => `${KHUNG[b.id].ma} ${o} → #${i + 1}: ${c}`)))))];
  };
  return { soatKhung, soatDeTai, soatTrich, doLo, xemLo, maCau };
};

module.exports = { P1, P2, sum, gan, deBai, tenVB, chu, soChu, gon, trongNgoac, boChuThich, khoTho, cacDoan, cauDau, coDu, baiMau, tieng, thanh, van, hiepVan, songThatLucBat, tuTuyet, thoDeuTieng, choKi };
