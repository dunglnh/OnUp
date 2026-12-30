/* Đọc câu tiếng Việt của đề Ngữ văn: phần dùng chung của các script Ngữ văn ngắn gọi tests/luat-kho.js (Phiên RS6-2: tests/van6-gk2.js, tests/van6-ck2.js). Không phải
   script kiểm tra, tests/chay-mon.js không chạy riêng. K: kho mở bằng moKho của tests/luat-kho.js. Hàm nào cũng trả về số câu, số ý đã tính lại.
   - soatTu(K, { ghep, khac }): chủ đề “Từ đơn và từ phức”. kieuTu(từ, ghep): một tiếng là từ đơn; hai tiếng cùng âm đầu hay cùng vần là từ láy, trừ từ ghi ở ghep (hai tiếng
     đều có nghĩa: “trống trận”, “học hỏi”); còn lại là từ ghép. Câu chọn từ, chọn dòng, câu bốn ý “X” là từ …, câu “Từ «X» … là:” tính lại từ đó; câu hỏi nghĩa ghi ở khac.
   - soatCum(K, LOAI, khac): chủ đề cụm danh từ, cụm động từ, cụm tính từ. LOAI = { danh, động, tính: [từ trung tâm…] }: bỏ các từ đứng trước (những, đang, rất…) rồi tìm từ
     trung tâm ở đầu phần còn lại.
   - soatMuon(K, GOC): chủ đề Từ mượn. GOC = { từ: "Pháp" | "Anh" | "Hán" | "Việt" }: câu chọn từ, chọn dòng theo nguồn gốc.
   - soatTrangNgu(K, TN): chủ đề Trạng ngữ. TN = [trạng ngữ…]: tìm trạng ngữ trong câu ở «…» hay ở lựa chọn, vị trí đầu, giữa, cuối câu, thông tin nêu theo từ mở đầu.
   - soatTrich(K, daXem): trong lời giải của câu có đoạn đọc, chữ trích “…” từ bốn tiếng trở lên phải có trong đoạn đọc (dấu … nối hai phần trích).
   - soatThuTu(K, MOC): câu sắp xếp có đoạn đọc. MOC = [[ô, chữ của đoạn đọc]…]: chỗ của các chữ ấy trong đoạn đọc tăng dần.
   - soatViet(K, tong): câu tự luận: thang chấm cộng đúng tong điểm; bài tham khảo dài đúng khoảng chữ ghi trong đề (được lệch 15%). */
"use strict";
const assert = require("assert");

const nfc = (s) => String(s).normalize("NFC"), tieng = (s) => nfc(s).toLowerCase().replace(/[«»“”"(),.;:!?…]/g, " ").replace(/[–—]/g, " ").split(/\s+/).filter(Boolean);
const khongThanh = (t) => t.normalize("NFD").replace(/[̣̀́̉̃]/g, "").normalize("NFC").toLowerCase();
const PAD = /^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x)(?=[aăâeêioôơuưy])/;
const amDau = (t) => (PAD.exec(khongThanh(t)) || [""])[0], van = (t) => khongThanh(t).replace(PAD, "");
const trong = (s) => [...s.matchAll(/«([^»]+)»/g)].map((m) => m[1]), kep = (s) => [...s.matchAll(/“([^”]+)”/g)].map((m) => m[1]);
const cauCua = (K, re) => K.cau.filter((q) => re.test(q.topic));
const motDap = (K, q, hop) => { const d = q.o.filter(hop); assert.deepEqual(d, [q.o[0]], `${K.ten(q)}: đúng một lựa chọn hợp, là đáp án (tính lại được: ${d.join(" | ") || "không câu nào"})`); return 1; };
const dungY = (K, q, tinh) => q.o.reduce((n, o, i) => { const t = tinh(o); assert.ok(t !== null, `${K.ten(q)}: ý “${o}” chưa đọc được`); assert.equal(q.a[i], t, `${K.ten(q)}: ý “${o}” tính lại được ${t ? "Đúng" : "Sai"}`); return n + 1; }, 0);

/* ---------- từ đơn, từ phức ---------- */
function kieuTu(tu, ghep) {
  const t = tieng(tu); if (t.length === 1) return "đơn"; if (ghep.includes(nfc(tu).toLowerCase()) || t.length > 2) return "ghép";
  return (amDau(t[0]) && amDau(t[0]) === amDau(t[1])) || van(t[0]) === van(t[1]) ? "láy" : "ghép";
}
function soatTu(K, { ghep, khac }) {
  let n = 0; const la = (tu, l) => (l === "phức" ? kieuTu(tu, ghep) !== "đơn" : kieuTu(tu, ghep) === l);
  cauCua(K, /^Từ đơn và từ phức$/).forEach((q) => {
    const at = K.ten(q), k = khac && Object.keys(khac).find((x) => q.q.includes(x)); let m;
    if (k) { assert.equal(q.o[0], khac[k], at + ": đáp án"); const l = /^Từ (láy|ghép)/.exec(q.q); if (l) q.o.forEach((o) => assert.ok(la(o, l[1]), `${at}: “${o}” phải là từ ${l[1]}`)); n++; }
    else if (q.type === "tf4") n += dungY(K, q, (o) => ((m = /^“(.+)” là từ (láy|ghép|phức|đơn)\.$/.exec(o)) ? (assert.ok(tieng(trong(q.q)[0]).join(" ").includes(tieng(m[1]).join(" ")), `${at}: “${m[1]}” có trong câu`), la(m[1], m[2])) : null));
    else if (q.type === "tf") { m = /^Từ «(.+?)» là từ (láy|ghép)/.exec(q.q); assert.ok(m, at + ": cách hỏi lạ"); assert.equal(q.a, la(m[1], m[2]), at); n++; }
    else if ((m = /^Từ «(.+?)» trong câu .+ là:$/.exec(q.q))) { assert.equal(q.o[0], "Từ " + kieuTu(m[1], ghep), at); n++; }
    else if ((m = /gồm toàn từ (láy|ghép)\?$/.exec(q.q))) n += motDap(K, q, (o) => o.split(", ").every((t) => la(t, m[1])));
    else { m = /[Tt]ừ nào (?:dưới đây )?là từ (láy|ghép)\?$/.exec(q.q); assert.ok(m, at + ": cách hỏi lạ"); n += motDap(K, q, (o) => la(o, m[1])); }
  });
  return n;
}

/* ---------- cụm từ ---------- */
const TRUOC = ["những", "các", "mấy", "một", "hai", "ba", "vài", "đang", "đã", "sẽ", "vừa", "vẫn", "còn", "rất", "từng", "hơi", "khá"];
function trungTam(cum, LOAI) {
  let t = nfc(cum).toLowerCase(); for (let w = t.split(" ")[0]; TRUOC.includes(w); w = t.split(" ")[0]) t = t.slice(w.length + 1);
  const r = Object.entries(LOAI).flatMap(([l, ds]) => ds.map((x) => [l, x])).filter(([, x]) => t === x || t.startsWith(x + " ")).sort((a, b) => b[1].length - a[1].length)[0];
  assert.ok(r, `cụm “${cum}”: chưa có từ trung tâm trong bảng`); return { loai: r[0], tu: r[1] };
}
function soatCum(K, LOAI, khac) {
  let n = 0;
  cauCua(K, /^Cụm danh từ/).forEach((q) => {
    const at = K.ten(q); let m; const k = khac && Object.keys(khac).find((x) => q.q.includes(x));
    if (k) { assert.equal(q.o[0], khac[k], at + ": đáp án"); n++; }
    else if (q.type === "tf4") n += dungY(K, q, (o) => ((m = /^“(.+)” là cụm (danh|động|tính) từ\.$/.exec(o)) ? trungTam(m[1], LOAI).loai === m[2] : (m = /^Trong cụm “(.+)”, (?:danh|động|tính) từ trung tâm là “(.+)”\.$/.exec(o)) ? trungTam(m[1], LOAI).tu === m[2] : null));
    else if (q.type === "tf") { m = /^«(.+?)» là một cụm (danh|động|tính) từ/.exec(q.q); assert.ok(m, at + ": cách hỏi lạ"); assert.equal(q.a, trungTam(m[1], LOAI).loai === m[2], at); n++; }
    else if ((m = /^Trong cụm (danh|động|tính) từ «(.+)», từ nào là (?:danh|động|tính) từ trung tâm\?$/.exec(q.q))) { const t = trungTam(m[2], LOAI); assert.deepEqual([t.loai, t.tu], [m[1], q.o[0]], at); n++; }
    else { m = /là cụm (danh|động|tính) từ\?$|có (danh|động|tính) từ làm trung tâm\?$/.exec(q.q); assert.ok(m, at + ": cách hỏi lạ"); n += motDap(K, q, (o) => trungTam(o, LOAI).loai === (m[1] || m[2])); }
  });
  return n;
}

/* ---------- từ mượn, trạng ngữ ---------- */
function soatMuon(K, GOC) {
  let n = 0; const goc = (o) => { const t = nfc(o).replace(/ \(.*\)$/, "").toLowerCase(); assert.ok(GOC[t], `từ “${t}” chưa ghi nguồn gốc`); return GOC[t]; };
  cauCua(K, /^Từ mượn$/).forEach((q) => { let m; if ((m = /là từ mượn tiếng (Pháp|Anh|Hán)/.exec(q.q))) n += motDap(K, q, (o) => goc(o) === m[1]); else if ((m = /đều mượn từ tiếng (Pháp|Anh|Hán)\?$/.exec(q.q))) n += motDap(K, q, (o) => o.split(", ").every((t) => goc(t) === m[1])); });
  return n;
}
const NEU = [[/^để /i, "Mục đích"], [/^bằng /i, "Cách thức"], [/^(vì|do|nhờ|tại) /i, "Nguyên nhân"]];
function soatTrangNgu(K, TN) {
  let n = 0; const ds = TN.slice().sort((a, b) => b.length - a.length), co = (c) => ds.filter((t) => (" " + tieng(c).join(" ") + " ").includes(" " + tieng(t).join(" ") + " "));
  const cho = (c) => { const t = co(c)[0]; if (!t) return "không"; const a = tieng(c).join(" "), b = tieng(t).join(" "); return a.startsWith(b + " ") ? "Đầu câu" : a.endsWith(" " + b) ? "Cuối câu" : "Giữa câu"; };
  cauCua(K, /^Trạng ngữ$/).forEach((q) => {
    const at = K.ten(q), c = trong(q.q).slice(-1)[0]; let m;
    if (/^Câu nào dưới đây có trạng ngữ\?$/.test(q.q)) n += motDap(K, q, (o) => cho(o) !== "không");
    else if (/có trạng ngữ đứng ở cuối câu\?$/.test(q.q)) n += motDap(K, q, (o) => cho(o) === "Cuối câu");
    else if (/đứng ở vị trí nào\?$/.test(q.q)) { assert.equal(q.o[0], cho(c), at); n++; }
    else if (/có những trạng ngữ nào\?$/.test(q.q)) { assert.deepEqual(q.o[0].split("; ").map((x) => x.toLowerCase()).sort(), co(c).map((x) => x.toLowerCase()).sort(), at); n++; }
    else if (/^Trạng ngữ trong câu «.+» là:$|bộ phận nào là trạng ngữ\?$/.test(q.q)) n += motDap(K, q, (o) => co(c).some((t) => t.toLowerCase() === o.toLowerCase()));
    else if ((m = /^Trạng ngữ «(.+?)» trong câu .+ nêu thông tin/.exec(q.q))) { const l = NEU.find(([re]) => re.test(m[1])); assert.ok(l, at + ": chưa đọc được từ mở đầu trạng ngữ"); assert.equal(q.o[0], l[1] + " của sự việc", at); n++; }
  });
  return n;
}

/* ---------- chữ trích, thứ tự sự việc, câu tự luận ---------- */
function soatTrich(K, daXem) {
  let n = 0; const loi = [], gon = (s) => " " + tieng(s).join(" ") + " ";
  K.cau.filter((q) => q.p && q.type !== "essay").forEach((q) => { const doan = gon(K.doan(q).text + " " + K.doan(q).title); kep(q.x).forEach((t) => t.split(/…|\.\.\./).filter((s) => tieng(s).length >= 4).forEach((s) => { n++; if (!doan.includes(gon(s)) && !(daXem || []).includes(t)) loi.push(`${K.ten(q)}: “${t}”`); })); });
  assert.deepEqual(loi, [], K.ma + ": chữ trích trong lời giải không có trong đoạn đọc"); return n;
}
function soatThuTu(K, MOC) {
  let n = 0; const bang = new Map(MOC);
  K.cau.filter((q) => q.type === "order" && q.p).forEach((q) => { const doan = K.doan(q).text, cho = q.o.map((o) => { assert.ok(bang.has(o), `${K.ten(q)}: ô “${o}” chưa có chữ mốc`); const i = doan.indexOf(bang.get(o)); assert.ok(i >= 0, `${K.ten(q)}: chữ mốc “${bang.get(o)}” không có trong đoạn đọc`); return i; }); assert.ok(cho.every((x, i) => !i || x > cho[i - 1]), `${K.ten(q)}: thứ tự các ô khác thứ tự trong đoạn đọc (${cho.join(", ")})`); n++; });
  return n;
}
function soatViet(K, tong) {
  const loi = [];
  const cau = K.cau.filter((q) => q.type === "essay");
  cau.forEach((q) => { const d = q.rubric.map((y) => y.p), t = d.reduce((a, b) => a + b, 0), m = /khoảng (?:\d+–\d+ câu, )?(\d+)–(\d+) chữ/.exec(q.q), x = q.x.split(/(?:Đoạn văn|Mở bài|Bài) tham khảo[^:]*:\s+/)[1];
    if (t !== tong || d.some((v) => v * 4 % 1)) loi.push(`${K.ten(q)}: thang chấm cộng được ${t}`);
    if (!m) loi.push(K.ten(q) + ": đề chưa ghi số chữ"); else if (!x) loi.push(K.ten(q) + ": chưa có bài tham khảo"); else { const s = tieng(x).length; if (s < m[1] * 0.85 || s > m[2] * 1.15) loi.push(`${K.ten(q)}: bài tham khảo ${s} chữ, đề ghi ${m[1]}–${m[2]}`); } });
  assert.deepEqual(loi, [], K.ma + ": câu tự luận"); return cau.length;
}
/* lời dặn làm bài, thang chấm, tên loại văn bản dùng chung của các đề Ngữ văn (boQua của soatKho) */
const BO_QUA = ["Dựa vào đặc điểm của truyền thuyết, mỗi nhận xét sau về văn bản", "Dựa vào đặc điểm của truyện cổ tích, mỗi nhận xét sau về văn bản", "mỗi nhận xét sau về văn bản", "mỗi nhận xét sau về bài viết", "mỗi nhận xét sau về bài",
  "mỗi nhận xét sau về truyện", "mỗi nhận xét sau về truyền thuyết", "mỗi nhận xét sau về các từ trong câu", "mỗi nhận xét sau đúng hay sai", "Dựa vào các từ ngữ xung quanh", "Sắp xếp các sự việc theo đúng trình tự",
  "theo đúng trình tự trong văn bản", "Chọn từ phù hợp nhất điền vào chỗ trống", "dùng biện pháp tu từ nào", "Cụm từ nào dưới đây là cụm", "Từ nào dưới đây là từ mượn tiếng",
  "Viết phần mở bài và lập dàn ý phần thân bài (tổng cộng khoảng 150–200 chữ) cho bài văn", "cho bài văn thuyết minh thuật lại", "một đoạn văn (khoảng 150–200 chữ) kể lại", "Viết đoạn văn (khoảng 150–200 chữ)", "trình bày ý kiến của bạn về hiện tượng",
  "Đúng hình thức đoạn văn (khoảng 150–200 chữ)", "các câu liên kết", "Đúng độ dài (khoảng 150–200 chữ)", "dùng từ đúng, viết đúng chính tả", "Các ý sắp xếp hợp lí, mỗi ý một dòng; viết đúng chính tả", "Kể theo ngôi thứ nhất, người kể xưng “tôi”",
  "Kể đúng các sự việc chính của truyện gốc", "Mỗi lí lẽ có một bằng chứng cụ thể ghi vắn tắt", "Có ý nêu nguyên nhân hoặc giải pháp", "Nêu rõ hiện tượng và ý kiến của mình ở câu mở đoạn", "Mỗi phần có ít nhất một chi tiết cụ thể",
  "văn bản nghị luận, văn bản thông tin", "gồm hai tiếng đều có nghĩa, ghép lại", "có hai tiếng giống nhau ở"];
module.exports = { BO_QUA, tieng, amDau, van, kieuTu, trungTam, soatTu, soatCum, soatMuon, soatTrangNgu, soatTrich, soatThuTu, soatViet };
