/* Soát đề chỉ góp câu cho “Ôn chủ đề” (mục danh mục topicOnly, Phiên K8; câu viết từ Phiên BS12-tn): phần dùng chung của các script môn. Không
   phải script kiểm tra, tests/chay-mon.js không chạy riêng. Tự thử ở tests/thu-cong-cu.js.
   soatThem({ BANKS, ma, muc, daXem, cumChung, tho, ngoai }) → { so: số câu, dong: dòng tóm tắt để script in }:
     BANKS: napDe() của tests/nap-de.js; ma: mã đề (“tin12-tn-them”);
     muc: [{ has, right }] như RIENG, CHECKS của script môn: has là đoạn chữ của đề bài, khớp đúng một câu; right(q, H) trả về lựa chọn đúng (nhiều lựa
       chọn), mảng bốn ý (đúng/sai 4 ý), chữ điền (câu điền), số (trả lời bằng số); H: { doan: chữ của đoạn đọc, chon, traY } (xem dưới). Câu nào cũng có
       đúng một mục;
     daXem: các dòng dò lộ “câu kia → câu này: chuỗi” đã xem tay (DO_LO=1 in ra); cumChung: chuỗi 3 từ chung của môn (CUM_CHUNG của script);
     tho: { "<mã đoạn>": "tu-do" | "luc-bat" } (luật thơ của bài thơ người soạn viết); ngoai: chữ trong «» không lấy từ đoạn đọc.
   Các bước:
   1. Dòng danh mục, tên, mã (soatCauThem của tests/de-chung.js), số câu; câu không tự luận, không pt, part; có lv, lời giải; chủ đề là chủ đề của các đề
      cùng kì, cùng file, tên một nhóm chủ đề (ONTAP_TOPIC_GROUPS) hay một chủ đề trong nhóm.
   2. Mọi chủ đề, nhóm chủ đề của kì đó có từ Quiz.TOPIC_N (10) câu ở đề “Ôn chủ đề”, đếm bằng Quiz.topicBank như app.
   3. Đáp án tính lại theo muc.
   4. Lựa chọn: bốn ô khác nhau, đáp án đúng không dài hơn hẳn, là ô dài nhất hay ngắn nhất ở không quá một phần ba số câu (ít nhất một câu), không phải ô
      duy nhất có chữ của nhãn chủ đề, ba ô sai không cùng mở đầu bằng một chữ mà ô đúng không có; đúng/sai 4 ý có cả Đ và S, không lặp kiểu;
      chủ đề có từ bốn câu mới thì có từ hai dạng câu.
   5. Chữ: số, dấu thanh theo sách, không đơn vị hành chính cũ, không nhắc vị trí của phương án, gọi người làm bài là “bạn”.
   6. Đoạn đọc: tên ghi “người soạn viết”, đoạn nào cũng có câu dùng, câu nào cũng trích đúng chữ (từ ba tiếng trong «») của đoạn; thơ theo luật.
   7. Dò lộ trong từng lượt “Ôn chủ đề” (câu cùng chủ đề, cùng nhóm): chuỗi 3 từ của đáp án (đáp án ngắn thì cả đáp án), số của đáp án ở vị trí kết quả,
      có ở đề bài, lựa chọn, lời giải, đoạn đọc của câu kia. Cặp nào cũng có ít nhất một câu của đề này; cặp của hai câu cũ là việc của script môn.
   Script môn tự so chữ của các câu này với sách, với kho khác (thêm câu vào bước so chuỗi 8 từ đang có). */
"use strict";
const assert = require("assert");
const D = require("./de-chung.js");
const ND = require("./nap-de.js");
const { tieng, thanh, van } = require("./doc-van.js");

const DANG = ["mc", "tf4", "fill", "num"];
const thuong = (s) => String(s).normalize("NFC").toLowerCase();
const tuCua = (s) => thuong(s).replace(/[«»“”"(),.;:!?…–—\-/[\]{}]/g, " ").split(/\s+/).filter(Boolean);
const cum3 = (s) => { const w = tuCua(s); if (w.length <= 3) return w.length ? [w.join(" ")] : []; const r = []; for (let i = 0; i + 3 <= w.length; i++) r.push(w.slice(i, i + 3).join(" ")); return r; };
const NUM = "[−-]?\\d{1,3}(?: \\d{3})*(?:,\\d+)?", LA_SO = new RegExp("^" + NUM + "$", "u");
const KQ = new RegExp("(?:=|(?:^|[\\s(])(?:là|bằng|được|vào năm|năm))\\s+(" + NUM + ")(?![\\d,])", "gu");
const giaTri = (s) => parseFloat(String(s).replace(/\s/g, "").replace("−", "-").replace(",", "."));
// lựa chọn duy nhất có mọi đoạn chữ cho trước; bảng chữ của ý → đúng/sai
const chon = (q, ...has) => { const c = q.o.filter((o) => has.every((h) => o.includes(h))); assert.equal(c.length, 1, `đúng một lựa chọn có “${has.join("”, “")}”, có ${c.length}`); return c[0]; };
const traY = (q, bang) => {
  const r = q.o.map(() => undefined);
  Object.entries(bang).forEach(([has, v]) => { const k = q.o.map((o, i) => (o.includes(has) ? i : -1)).filter((i) => i >= 0); assert.equal(k.length, 1, `đúng một ý có “${has}”, có ${k.length}`);
    assert.equal(r[k[0]], undefined, `hai mục cùng khớp ý “${has}”`); r[k[0]] = typeof v === "function" ? v(q.o[k[0]]) : v; });
  assert.ok(r.every((v) => typeof v === "boolean"), "mọi ý đều có trong bảng");
  return r;
};

/* ---------- luật thơ ---------- */
const VAN_THONG = [["ong", "ông"]]; // vần thông dùng trong các bài thơ người soạn viết của những đề này
const hopVan = (a, b) => thanh(a) === thanh(b) && (van(a) === van(b) || VAN_THONG.some((c) => c.includes(van(a)) && c.includes(van(b))));
const cacDong = (t) => String(t).split("\n").map((l) => l.trim()).filter(Boolean);
// lục bát: dòng 6, dòng 8 nối nhau; tiếng 2, 4, 6 bằng – trắc – bằng, tiếng 8 bằng; tiếng 6 của dòng bát vần với tiếng 6 của dòng lục, tiếng 6 của dòng lục
// vần với tiếng 8 của dòng bát trước → lời báo đầu tiên, đúng luật thì ""
function loiLucBat(t) {
  const w = cacDong(t).map(tieng);
  for (let i = 0; i < w.length; i++) {
    const x = w[i], o = `dòng ${i + 1}`;
    if (x.length !== (i % 2 ? 8 : 6)) return `${o} có ${x.length} tiếng`;
    if (thanh(x[1]) !== "B" || thanh(x[3]) !== "T" || thanh(x[5]) !== "B" || (i % 2 && thanh(x[7]) !== "B")) return `${o} sai luật bằng trắc`;
    if (i % 2 ? !hopVan(w[i - 1][5], x[5]) : i > 0 && !hopVan(w[i - 1][7], x[5])) return `${o} không vần với dòng trước`;
  }
  return w.length % 2 ? "thiếu dòng bát" : "";
}
// thơ tự do: dòng 2–12 tiếng, số tiếng các dòng và số dòng các khổ không đều
function loiTuDo(t) {
  const K = String(t).split(/\n\s*\n/).map(cacDong), dd = K.flat().map((l) => tieng(l).length);
  return K.length >= 3 && Math.min(...dd) >= 2 && Math.max(...dd) <= 12 && new Set(dd).size >= 4 && new Set(K.map((k) => k.length)).size >= 2 ? "" : `thơ tự do: ${K.length} khổ, dòng ${Math.min(...dd)}–${Math.max(...dd)} tiếng`;
}

function soatThem({ BANKS, ma, muc, daXem = [], cumChung = [], tho = {}, ngoai = [] }) {
  const b = BANKS.find((x) => x.id === ma);
  assert.ok(b, `không có đề ${ma} trong danh mục`);
  const cau = b.questions, at = (i) => `${ma}#${i + 1}`, Quiz = ND.napQuiz(), nhom = ND.napNhom(), ki = ND.kiCuaDe(ma);

  /* 1. danh mục, trường của câu, chủ đề */
  assert.equal(D.soatCauThem(b), "", ma + ": dòng danh mục");
  assert.equal(cau.length, b.n, ma + ": n bằng số câu trong file");
  assert.ok(!b.note, ma + ": đề chỉ góp câu không có lời dặn");
  const cungKi = BANKS.filter((x) => x.file === b.file && ND.kiCuaDe(x.id) === ki && !x.pool), cd = (q) => ND.gopChuDe(q.topic);
  const coCD = new Set(cungKi.filter((x) => x !== b).flatMap((x) => x.questions.map(cd)));
  (nhom[b.file] || []).forEach((g) => { coCD.add(g.t); g.from.forEach((y) => { if (y[0] === b.file) coCD.add(ND.gopChuDe(y[1])); }); });
  cau.forEach((q, i) => {
    assert.ok(DANG.includes(q.type), `${at(i)}: dạng câu ${q.type}`);
    ["pt", "part"].forEach((k) => assert.ok(!(k in q), `${at(i)}: câu ôn thêm không có ${k}`));
    assert.ok([1, 2, 3].includes(q.lv) && String(q.x || "").length >= 40, `${at(i)}: có lv 1–3 và lời giải`);
    assert.ok(coCD.has(cd(q)), `${at(i)}: chủ đề “${q.topic}” không có ở đề nào cùng kì, cũng không thuộc nhóm chủ đề nào`);
    if (q.type === "num") assert.ok(typeof q.ans === "number" && q.unit, `${at(i)}: câu trả lời bằng số có đơn vị`);
    if (q.type === "fill") assert.ok((q.q.match(/_{3,}/g) || []).length === 1 && q.ans.length >= 1, `${at(i)}: câu điền một chỗ trống`);
  });

  /* 2. số câu của mọi chủ đề, nhóm chủ đề của kì (đếm như app) */
  const kho = new Map();
  [...new Set(cungKi.flatMap((x) => x.questions.filter((q) => q.type !== "essay").map(cd)))].forEach((t) => {
    const k = ND.khoChuDe(BANKS, Quiz, nhom, b.file, t), ten = k.nhom ? k.nhom.t : t;
    if (!kho.has(ten)) kho.set(ten, k.bank);
  });
  const it = [...kho].filter(([, k]) => k.questions.length < Quiz.TOPIC_N).map(([t, k]) => `“${t}” ${k.questions.length} câu`);
  assert.deepEqual(it, [], `${b.file}, kì ${ki}: chủ đề dưới ${Quiz.TOPIC_N} câu ở “Ôn chủ đề”`);
  const cuaDe = [...kho].filter(([, k]) => k.questions.some((q) => q.src === ma));

  /* 3. đáp án tính lại */
  muc.forEach((m) => { const c = cau.filter((q) => q.q.includes(m.has)).length; assert.equal(c, 1, `${ma}: mục “${m.has}” cần khớp đúng một câu, khớp ${c}`); });
  cau.forEach((q, i) => {
    const m = muc.filter((x) => q.q.includes(x.has));
    assert.equal(m.length, 1, `${at(i)}: cần đúng một mục kiểm tra đáp án, có ${m.length}: ${q.q.slice(0, 60)}`);
    const got = q.type === "mc" ? q.o[0] : q.type === "tf4" ? q.a : q.type === "fill" ? q.ans[0] : q.ans;
    let want;
    try { want = m[0].right(q, { doan: q.p != null ? b.passages[q.p].text : "", chon, traY }); } catch (e) { e.message = `${at(i)}: ${e.message}`; throw e; }
    if (q.type === "num") assert.ok(typeof want === "number" && Math.abs(want - got) <= 1e-9 * Math.max(1, Math.abs(got)), `${at(i)}: đáp án ${got}, tính được ${want}`);
    else assert.equal(JSON.stringify(got), JSON.stringify(want), `${at(i)}: đáp án khác kết quả tính lại`);
  });

  /* 4. lựa chọn, kiểu Đ/S, dạng câu của từng chủ đề */
  const mc = cau.filter((q) => q.type === "mc"), dai = (q) => q.o.map((o) => o.length), loi = [];
  cau.forEach((q, i) => {
    if (q.type !== "mc") return;
    const [d, ...sai] = dai(q), mx = Math.max(...sai);
    if (q.o.length !== 4 || new Set(q.o.map((o) => thuong(o).trim())).size !== 4) loi.push(`${at(i)}: cần bốn lựa chọn khác nhau`);
    if (d > Math.max(1.2 * mx, mx + 8)) loi.push(`${at(i)}: đáp án đúng dài hơn hẳn`);
    if (q.o.some((o) => /^(Tất cả|Cả hai|Cả ba|Cả A)/.test(o))) loi.push(`${at(i)}: lựa chọn kiểu “Tất cả…” (app xáo lựa chọn)`);
    const dau = q.o.map((o) => o.split(" ")[0]);
    if (dau.slice(1).every((x) => x === dau[1]) && dau[0] !== dau[1] && dau[1].length > 1) loi.push(`${at(i)}: ba lựa chọn sai cùng mở đầu bằng “${dau[1]}”`);
    const nhan = tuCua(q.topic.replace(/^Lớp 1[01] · /, "")), cap = nhan.slice(1).map((w, k) => nhan[k] + " " + w).filter((w) => !/(^| )(trong|của|các|và|ở|về|với|số|một|giữa|từ|đến|năm|nay|sau|người)( |$)/u.test(w));
    cap.forEach((w) => { const co = q.o.map((o) => (" " + tuCua(o).join(" ") + " ").includes(" " + w + " ")); if (co[0] && !co.slice(1).some(Boolean)) loi.push(`${at(i)}: chỉ đáp án đúng có chữ “${w}” của nhãn chủ đề`); });
  });
  const khac = mc.filter((q) => new Set(dai(q)).size > 1), han = Math.max(1, Math.floor(mc.length / 3));
  const nhat = khac.filter((q) => dai(q).slice(1).every((x) => x < dai(q)[0])).length, ngan = khac.filter((q) => dai(q).slice(1).every((x) => x > dai(q)[0])).length;
  if (nhat > han || ngan > han) loi.push(`đáp án đúng dài nhất ở ${nhat}, ngắn nhất ở ${ngan} trong ${mc.length} câu nhiều lựa chọn: mỗi loại không quá ${han}`);
  const kieu = cau.filter((q) => q.type === "tf4").map((q) => q.a.map((x) => (x ? "Đ" : "S")).join(""));
  kieu.forEach((k) => { if (!/Đ/.test(k) || !/S/.test(k)) loi.push("câu đúng/sai 4 ý toàn " + k[0]); });
  if (new Set(kieu).size !== kieu.length) loi.push("kiểu Đ/S lặp: " + kieu.join(", "));
  cuaDe.forEach(([t, k]) => { const moi = k.questions.filter((q) => q.src === ma); if (moi.length >= 4 && new Set(moi.map((q) => q.type)).size < 2) loi.push(`“${t}”: ${moi.length} câu mới cùng một dạng`); });
  assert.deepEqual(loi, [], ma + ": lựa chọn, dạng câu:\n" + loi.join("\n"));

  /* 5. chữ */
  const chu = [], kt = (ok, i, m, s) => ok || chu.push(`${at(i)}: ${m}: ${String(s).slice(0, 100)}`);
  cau.forEach((q, i) => [q.q, q.x].concat(q.o || [], q.ans || [], q.p != null && cau.findIndex((c) => c.p === q.p) === i ? [b.passages[q.p].title, b.passages[q.p].text] : []).map(String).forEach((s) => {
    kt(!/(?<![,\d])\d{5,}/.test(s) && [...s.matchAll(/(?<![\d,])(năm )?(\d{4})(?![\d,])/g)].every((x) => x[1] || /^(18|19|20)\d\d$/.test(x[2])) && !/\d\.\d/.test(s), i, "số viết sai cách", s);
    kt(!/[òóỏõọ][ae](?![\p{L}])|[ùúủũụ]y(?![\p{L}])|(?<![\p{L}])(?:kỹ|lý)(?![\p{L}])/iu.test(s), i, "dấu thanh kiểu mới", s);
    kt(!/(?<![\p{L}])(?:huyện|thị xã|thị trấn|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), i, "đơn vị hành chính cũ", s);
    kt(!/(phương án|lựa chọn|ý) (thứ|số) (nhất|hai|ba|tư|\d)|(phương án|lựa chọn) [A-Da-d](?![\p{L}])/u.test(s), i, "nhắc vị trí của phương án", s);
    kt(!/anh\/chị|(?<![\p{L}])em (hãy|có|nêu|cho)(?![\p{L}])|của em(?![\p{L}])/u.test(q.q), i, "gọi người làm bài là “bạn”", q.q);
  }));
  assert.deepEqual(chu, [], ma + ": chữ viết khác quy ước:\n" + chu.join("\n"));

  /* 6. đoạn đọc, thơ, chữ trích */
  const ps = b.passages || {}, gon = (s) => thuong(s).replace(/\s*\/\s*/g, " ").replace(/\s+/g, " ").trim();
  let trich = 0;
  Object.entries(ps).forEach(([k, p]) => {
    assert.ok(cau.some((q) => q.p === k), `${ma}: đoạn ${k} không câu nào dùng`);
    const m = /\((truyện|thơ|kí|văn bản) người soạn viết\)$/.exec(p.title);
    assert.ok(m, `${ma}: tên đoạn ${k} ghi thể loại và “người soạn viết”: ${p.title}`);
    assert.equal(m[1] === "thơ", k in tho, `${ma}: bài thơ ghi luật ở tho: ${k}`);
    if (k in tho) assert.equal((tho[k] === "luc-bat" ? loiLucBat : loiTuDo)(p.text), "", `${ma}: «${p.title}» (${tho[k]})`);
  });
  Object.keys(tho).forEach((k) => assert.ok(ps[k], `${ma}: tho ghi đoạn không có: ${k}`));
  cau.forEach((q, i) => {
    if (q.p == null) return;
    assert.ok(ps[q.p], `${at(i)}: không có đoạn ${q.p}`);
    const text = gon(ps[q.p].text), ten = gon(ps[q.p].title.replace(/ \([^()]*\)$/, ""));
    [q.q, q.x].concat(q.o || []).forEach((s) => [...s.matchAll(/«([^«»]+)»/g)].forEach((m) => {
      if (tieng(m[1]).length < 3 || gon(m[1]) === ten || ngoai.includes(m[1])) return;
      assert.ok(text.includes(gon(m[1]).replace(/[.!?,]$/, "")), `${at(i)}: câu trích «${m[1]}» không có trong đoạn đọc`);
      trich++;
    }));
  });

  /* 7. dò lộ trong từng lượt “Ôn chủ đề” */
  const chung = new Set(cumChung), tenCau = new Map();
  BANKS.filter((x) => cuaDe.some(([, k]) => k.questions.some((q) => q.src === x.id))).forEach((x) => { let i = 0; x.questions.forEach((q) => { if (x.pool && q.src !== x.id) return; i++; tenCau.set(x.id + "|" + Quiz.key(q), `${x.id}#${i}`); }); });
  const dap = (q) => {
    if (q.type === "mc") {
      const a = String(q.o[0]).trim();
      if (LA_SO.test(a)) return { chu: [], so: [giaTri(a)] };
      const c3 = cum3(a), sai = q.o.slice(1).map((o) => " " + tuCua(o).join(" ") + " ");
      return { chu: [...new Set(c3.length > 1 ? c3.filter((c) => !chung.has(c)) : c3)].filter((c) => sai.filter((o) => o.includes(" " + c + " ")).length < 2), so: [] };
    }
    if (q.type === "fill") return { chu: q.ans.filter((a) => !LA_SO.test(String(a).trim())).map((a) => tuCua(a).join(" ")), so: q.ans.filter((a) => LA_SO.test(String(a).trim())).map(giaTri) };
    return { chu: [], so: q.type === "num" && typeof q.ans === "number" ? [q.ans] : [] };
  };
  const lo = new Set();
  cuaDe.forEach(([, k]) => {
    const ten = (q) => tenCau.get(q.src + "|" + Quiz.key(q)), D3 = k.questions.map(dap);
    const C = k.questions.map((q) => D.chuCau(q)), P = k.questions.map((q) => (q.p != null ? k.passages[q.p].title + " " + k.passages[q.p].text : ""));
    k.questions.forEach((A, i) => { if (!D3[i].chu.length && !D3[i].so.length) return;
      k.questions.forEach((B, j) => {
        if (i === j || (A.src !== ma && B.src !== ma)) return;
        const T = C[j].concat(P[j] && B.p !== A.p ? [P[j]] : []), TT = " " + T.map((s) => tuCua(s).join(" ")).join(" | ") + " ";
        D3[i].chu.filter((c) => TT.includes(" " + c + " ")).forEach((c) => lo.add(`${ten(B)} → ${ten(A)}: ${c}`));
        if (D3[i].so.length) { const kq = T.flatMap((s) => [...String(s).matchAll(KQ)].map((x) => giaTri(x[1]))); D3[i].so.filter((v) => kq.includes(v)).forEach((v) => lo.add(`${ten(B)} → ${ten(A)}: ${String(v).replace(".", ",")}`)); }
      }); });
  });
  if (process.env.DO_LO) console.log(`Đáp án của câu ôn thêm có ở câu cùng lượt (xem tay):\n${[...lo].map((s) => "  " + JSON.stringify(s) + ",").join("\n")}`);
  assert.deepEqual([...lo].sort(), [...daXem].sort(), `${ma}: đáp án có ở câu cùng lượt “Ôn chủ đề” đã đổi: chạy DO_LO=1, xem tay rồi sửa daXem`);

  const dem = (t) => cau.filter((q) => q.type === t).length, TEN = { mc: "nhiều lựa chọn", tf4: "đúng/sai 4 ý", fill: "điền", num: "trả lời bằng số" };
  return { so: cau.length, dong: `${ma}: ${cau.length} câu ôn thêm (${DANG.filter(dem).map((t) => dem(t) + " " + TEN[t]).join(", ")}) cho ${cuaDe.length} chủ đề, nhóm; mọi chủ đề, nhóm của kì có từ ${Quiz.TOPIC_N} câu (${kho.size} mục, ít nhất ${Math.min(...[...kho.values()].map((k) => k.questions.length))})${trich ? `; ${trich} câu trích đối chiếu đoạn đọc` : ""}.` };
}
module.exports = { soatThem, chon, traY, loiLucBat, loiTuDo };
