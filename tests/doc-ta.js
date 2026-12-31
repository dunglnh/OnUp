/* Đọc câu Tiếng Anh: phần dùng chung của các script Tiếng Anh ngắn gọi tests/luat-kho.js (Phiên RS6-2: tests/ta6-gk2.js, tests/ta6-ck2.js; Phiên RS4-2: tests/ta4-ck2.js). Không phải script kiểm
   tra, tests/chay-mon.js không chạy riêng. K: kho mở bằng moKho của tests/luat-kho.js.
   - soatPhatAm(K, IPA): mọi câu chủ đề Pronunciation tính lại từ bảng phiên âm Anh – Anh IPA { từ: "phiên âm có dấu nhấn" }: “Which word has the sound /…/?” đúng một
     lựa chọn có âm đó; “Which word has the letter(s) … pronounced differently…?” đúng một lựa chọn đọc khác; “Choose the word with a different stress pattern.” đúng
     một lựa chọn nhấn khác âm tiết. Từ nào nhắc cùng một âm trong lời giải cũng phải có âm đó; phiên âm ghi trong lời giải khớp bảng; đáp án không có ở câu phát âm khác
     của file (mọi kì), hai câu chung nhau nhiều nhất một từ. laAm: cách nhận ra câu phát âm khi kho để các câu đó trong từng Unit (Tiếng Anh 4, Phiên RS4-2).
   - soatDiem(K, DIEM): mỗi điểm ngữ pháp chỉ hỏi một lần trong một đề cố định. DIEM = { de1: { <số câu>: "điểm" }, de2: … }; câu của Unit không có trong bảng là câu từ
     vựng: đáp án của nó không trùng đáp án câu từ vựng khác của đề, cũng không trùng câu cùng Unit trong kho.
   - soatDang(K, them): câu điền dạng đúng của từ trong ngoặc tính lại: quá khứ đơn (QUA_KHU, quy tắc thêm -ed), sau Did, If … not, so sánh hơn với than; them(câu, khớp) trả về
     đáp án theo luật riêng của kho (động từ thêm -s, trạng từ thêm -ly của Tiếng Anh 4), undefined thì theo các luật trên.
   - soatTrichDoc(K): câu lời giải viết “The text says: …”, “The postcard says: …”, “In the text: …” trích đúng chữ của đoạn đọc. */
"use strict";
const assert = require("assert");

const AM_VI = ["tʃ", "dʒ", "eɪ", "aɪ", "ɔɪ", "əʊ", "aʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː"];
const tachAm = (ipa) => { const s = ipa.replace(/[ˈˌ]/g, ""), r = []; for (let i = 0; i < s.length;) { const m = AM_VI.find((x) => s.startsWith(x, i)); r.push(m || s[i]); i += m ? m.length : 1; } return r; };
const NGUYEN = new Set(AM_VI.slice(2).concat([..."ɪeæʌɒʊəiu"]));
// âm tiết mang dấu nhấn: đếm nguyên âm đứng trước dấu ˈ (từ một âm tiết: 1)
const nhan = (ipa) => (ipa.includes("ˈ") ? tachAm(ipa.split("ˈ")[0]).filter((x) => NGUYEN.has(x)).length + 1 : 1);
const CHU_AM = { th: ["θ", "ð"], ow: ["əʊ", "aʊ"], ou: ["aʊ", "ʌ", "uː"], ea: ["iː", "eə", "ɪə", "eɪ", "e"], oo: ["uː", "ʊ"], ch: ["tʃ", "k", "ʃ"], a: ["æ", "ɑː", "eɪ", "ɒ", "ə"], o: ["əʊ", "ɒ", "ʌ"] }; // chữ → các âm có thể
const mot = (ds, at) => { assert.equal(ds.length, 1, `${at}: đúng một lựa chọn hợp, có ${ds.length} (${ds.join(", ")})`); return ds[0]; };

function soatPhatAm(K, IPA, laAm = (q) => q.topic === "Pronunciation") {
  const cau = K.cau.filter(laAm), file = K.BANKS.filter((b) => b.file === K.p.file).flatMap((b) => b.questions.filter((q) => laAm(q) && (!b.pool || q.src === b.id)));
  cau.forEach((q) => {
    const at = K.ten(q), am = (w) => { assert.ok(IPA[w], `${at}: chưa có phiên âm của “${w}”`); return tachAm(IPA[w]); };
    let m, dung;
    if ((m = /^Which word has the sound \/([^/]+)\/(?:, like [^?]+)?\?$/.exec(q.q))) dung = mot(q.o.filter((o) => am(o).includes(m[1])), at);
    else if ((m = /^Which word has the letters? (\w+) pronounced differently from the others\?$/.exec(q.q))) {
      const doc = q.o.map((o) => { assert.ok(o.includes(m[1]) && CHU_AM[m[1]], `${at}: “${o}” có chữ ${m[1]}`); return CHU_AM[m[1]].find((x) => am(o).includes(x)); });
      dung = mot(q.o.filter((o, i) => doc.filter((x) => x === doc[i]).length === 1), at);
      assert.equal(new Set(doc).size, 2, `${at}: ba lựa chọn sai đọc giống nhau (${doc.join(", ")})`);
    } else {
      assert.equal(q.q, "Choose the word with a different stress pattern.", at + ": cách hỏi lạ");
      const n = q.o.map((o) => nhan(IPA[o] || assert.fail(`${at}: chưa có phiên âm của “${o}”`)));
      dung = mot(q.o.filter((o, i) => n.filter((x) => x === n[i]).length === 1), at);
    }
    assert.equal(dung, q.o[0], at + ": đáp án khác kết quả tính lại");
    // lời giải: từng câu nhắc một âm thì mọi từ có trong bảng ở câu đó có âm ấy; phiên âm cả từ thì khớp bảng
    q.x.replace(/they are pronounced/gi, "").split(/(?<=\.) /).forEach((c) => {
      const ky = [...c.matchAll(/([A-Za-z]+) \/([^/]+)\//g)].filter((x) => IPA[x[1].toLowerCase()] === x[2]).map((x) => x[2]), le = [...c.matchAll(/\/([^/]+)\//g)].map((x) => x[1]).filter((x) => !ky.includes(x));
      le.filter((x) => x.length > 3).forEach((x) => assert.fail(`${at}: phiên âm /${x}/ trong lời giải khác bảng`));
      if (le.length === 1) c.toLowerCase().match(/[a-z]+/g).filter((w) => IPA[w]).forEach((w) => assert.ok(tachAm(IPA[w]).includes(le[0]), `${at}: lời giải nói “${w}” có âm /${le[0]}/, bảng ghi /${IPA[w]}/`));
    });
    file.filter((k) => k.q !== q.q || k.o.join() !== q.o.join()).forEach((k) => { const chung = k.o.filter((o) => q.o.includes(o)); assert.ok(chung.length < 2 && !k.o.includes(q.o[0]), `${at}: dùng lại từ ${chung.join(", ")} của câu phát âm khác`); });
  });
  return cau.length;
}

function soatDiem(K, DIEM) {
  const dap = (q) => String(q.type === "mc" ? q.o[0] : q.type === "fill" ? q.ans[0] : "").toLowerCase(), la = (q) => /^Unit \d+ · /.test(q.topic), loi = [];
  const bang = new Map(); let n = 0;
  [["de1", K.d1], ["de2", K.d2]].forEach(([d, b]) => {
    const co = new Map();
    Object.keys(DIEM[d]).forEach((i) => { if (!b.questions[i - 1] || !la(b.questions[i - 1])) loi.push(`${d}#${i}: DIEM ghi câu không thuộc Unit`); });
    b.questions.forEach((q, i) => {
      if (!la(q)) return;
      const k = DIEM[d][i + 1] ? "điểm " + DIEM[d][i + 1] : dap(q) ? "từ " + dap(q) : null;
      if (!k) { loi.push(`${d}#${i + 1}: câu ${q.type} chưa ghi điểm ngữ pháp ở DIEM`); return; }
      if (co.has(k)) loi.push(`${d}#${i + 1}: hỏi lại ${k} của ${d}#${co.get(k)}`); co.set(k, i + 1);
      if (DIEM[d][i + 1]) n++;
      bang.set(q.q + "|" + dap(q), !!DIEM[d][i + 1]);
    });
  });
  const tv = K.cau.filter((q) => la(q) && dap(q) && !bang.get(q.q + "|" + dap(q)));
  tv.forEach((q, i) => { const c = tv.find((x, j) => j < i && x.topic === q.topic && dap(x) === dap(q)); if (c) loi.push(`${K.ten(q)}: đáp án “${dap(q)}” trùng ${K.ten(c)} cùng Unit`); });
  assert.deepEqual(loi, [], K.ma + ": điểm ngữ pháp, từ vựng");
  return n;
}

const QUA_KHU = { win: "won", buy: "bought", go: "went", swim: "swam", take: "took", see: "saw", have: "had", do: "did", make: "made", run: "ran", eat: "ate", get: "got", come: "came" };
const quaKhu = (v) => QUA_KHU[v] || (/e$/.test(v) ? v + "d" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ied" : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v) ? v + v.slice(-1) + "ed" : v + "ed");
const soSanh = (a, duoi) => (/e$/.test(a) ? a + duoi.slice(1) : /[^aeiou]y$/.test(a) ? a.slice(0, -1) + "i" + duoi : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(a) ? a + a.slice(-1) + duoi : a + duoi);
function soatDang(K, them) {
  const cau = K.cau.filter((q) => q.type === "fill" && /^Write the correct form of the (verb|word) in brackets\./.test(q.q));
  cau.forEach((q) => {
    const at = K.ten(q), c = q.q.replace(/^.*?brackets\. /, ""), m = /___ \((not )?(\w+)\)/.exec(c);
    assert.ok(m, at + ": có từ trong ngoặc sau chỗ trống");
    let want = them ? them(c, m) : undefined;
    if (want !== undefined) { /* luật riêng của kho */ }
    else if (/^Did /.test(c)) want = m[2];
    else if (/^If /.test(c) && m[1]) want = "doesn't " + m[2]; // chủ ngữ ngôi thứ ba số ít
    else if (/___ \(\w+\) than /.test(c)) want = soSanh(m[2], "er");
    else { assert.ok(/(^| )([Ll]ast|[Yy]esterday)( |,)/.test(c), at + ": câu có từ chỉ quá khứ"); want = quaKhu(m[2]); }
    assert.equal(q.ans[0], want, at + ": đáp án khác kết quả tính lại");
    assert.ok(q.x.includes(q.ans[0]), at + ": lời giải ghi đáp án");
  });
  return cau.length;
}

function soatTrichDoc(K) {
  const gon = (s) => s.toLowerCase().replace(/[^a-z0-9']+/g, " ").trim(); let n = 0;
  K.cau.filter((q) => q.p).forEach((q) => [...q.x.matchAll(/(?:The (?:text|postcard) says|In the text): ([^.!?]+)/g)].forEach((m) => { n++; assert.ok((" " + gon(K.doan(q).text) + " ").includes(" " + gon(m[1]) + " "), `${K.ten(q)}: “${m[1]}” không có trong đoạn đọc`); }));
  return n;
}
module.exports = { tachAm, nhan, soatPhatAm, soatDiem, soatDang, soatTrichDoc, soSanh, quaKhu };
