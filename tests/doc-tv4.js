/* Đọc câu của đề Tiếng Việt 4: phần dùng chung của các script Tiếng Việt 4 gọi tests/luat-kho.js (Phiên RS4-1: tests/tv4-gk2.js, tests/tv4-ck2.js). Không phải script
   kiểm tra, tests/chay-mon.js không chạy riêng. K: kho mở bằng moKho của tests/luat-kho.js, sau khi đã gọi tachDoan.
   - tachDoan(BANKS, file): câu viết “Đọc đoạn văn: “…” <câu hỏi>” (đoạn chép trong từng câu) thành câu có đoạn đọc p, chỉ trong bộ nhớ của script, để các luật về đoạn đọc,
     dò lộ, chép sách tính đoạn văn một lần và không so các câu cùng đoạn với nhau.
   - soatTV(K, BANG) → { loi, n }: tính lại đáp án từng câu, câu nào cũng phải khớp đúng một cách đọc; câu không cách nào đọc được, đáp án khác kết quả tính lại thì vào loi.
     BANG.cau: mọi câu văn dùng trong câu hỏi về thành phần câu, viết kèm phân tích: “[T Sáng sớm], bà em / ra vườn tưới rau.” ([T thời gian], [N nơi chốn], [V nguyên nhân],
       [D mục đích], [B phương tiện]; trước dấu / là chủ ngữ, sau là vị ngữ). Loại trạng ngữ ghi trong bảng phải khớp loại đọc từ chữ mở đầu (loaiTN).
     BANG.thieu: dòng chữ chưa thành câu (thiếu chủ ngữ hay vị ngữ); BANG.khongHop: trạng ngữ đúng loại nhưng trái nghĩa với câu.
     BANG.chu: chủ ngữ chỉ gì ({ người: […], "con vật": […], … }); BANG.the: vị ngữ nêu đặc điểm (vị ngữ mở đầu bằng “là”: giới thiệu; còn lại: hoạt động).
     BANG.tu: từ loại ({ danh: […], "động": […], "tính": […] }); BANG.chinhTa: từ viết đúng; BANG.ten: tên cơ quan, tổ chức, chia bộ phận bằng dấu gạch đứng.
     BANG.doc: câu đọc hiểu, [đoạn chữ của đề bài, đáp án, chữ của đoạn đọc có đáp án (câu mức 3: bỏ trống)]; BANG.khac: câu còn lại, [đoạn chữ của đề bài, đáp án, …các chữ
       phải có trong lời giải]. Đáp án ghi lại sau khi tự làm câu hỏi, không chép từ dữ liệu.
   - congDung(câu): công dụng của từng cặp dấu ngoặc kép (“lời” nói của nhân vật, “tên” tác phẩm, “trích” dẫn, “” dùng sai), đọc từ chữ đứng trước dấu.
   - vietTen(bộ phận): tên cơ quan viết hoa đúng: chữ cái đầu của từng bộ phận, tên người, tên nước viết hoa từng tiếng.
   - soatVi(K): câu Viết: thang chấm cộng đúng 5 điểm, mỗi ý chia hết cho 0,25; số câu của bài ví dụ đúng khoảng số câu ghi trong đề; điều kể ở CUNG_CO (“tên bài”, “lí do”,
     “so sánh”…) có ở đề thì thang chấm phải có, và ngược lại, để con không mất điểm vì điều đề không dặn. */
"use strict";
const assert = require("assert");

const nfc = (s) => String(s).normalize("NFC");
const gon = (s) => nfc(s).toLowerCase().replace(/[.,!?…;:]/g, " ").replace(/\s+/g, " ").trim(); // so chữ: không kể hoa thường, dấu câu
const hoaDau = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- đoạn văn chép trong đề bài ---------- */
const RE_DOAN = /^Đọc đoạn văn: “([^”]*(?:“[^”]*”[^”]*)*)” (?=\S)/;
function tachDoan(BANKS, file) {
  const so = new Map(), cua = BANKS.filter((b) => b.file === file);
  cua.forEach((b) => b.questions.forEach((q) => {
    const m = q.p ? null : RE_DOAN.exec(nfc(q.q));
    if (!m) return;
    if (!so.has(m[1])) so.set(m[1], "chep-" + (so.size + 1));
    q.p = so.get(m[1]); q.q = nfc(q.q).slice(m[0].length);
    b.passages = Object.assign({}, b.passages, { [q.p]: { title: "Đoạn văn", text: m[1] } });
  }));
  cua.filter((b) => b.pool).forEach((b) => b.pool.from.forEach((id) => { b.passages = Object.assign({}, BANKS.find((x) => x.id === id).passages, b.passages); }));
  return BANKS;
}

/* ---------- thành phần câu ---------- */
const TEN_TN = { "thời gian": "T", "nơi chốn": "N", "nguyên nhân": "V", "mục đích": "D", "phương tiện": "B" };
const HOI_TN = { T: /khi nào|lúc nào|bao giờ/i, N: /ở đâu/i, V: /vì sao|nhờ đâu|do đâu/i, D: /để làm gì/i, B: /bằng gì|với cái gì/i };
const GIO = new Set("sáng trưa chiều tối đêm hôm ngày tháng năm mùa tuần giờ lúc khi mưa bữa rằm hè nay mai".split(" "));
function loaiTN(t) {
  if (/^(Để|Nhằm) /i.test(t)) return "D";
  if (/^(Vì|Do|Nhờ) /i.test(t)) return "V";
  if (/^(Bằng|Với) /i.test(t)) return "B";
  return gon(t).split(" ").some((w) => GIO.has(w)) ? "T" : "N";
}
function tachCau(s) {
  const tn = [...s.matchAll(/\[([TNVDB]) ([^\]]+)\]/g)].map((m) => ({ loai: m[1], chu: m[2] }));
  const goc = s.replace(/\[[TNVDB] ([^\]]+)\]/g, "$1").replace(" / ", " "), con = s.replace(/\[[^\]]+\],? ?/g, "").replace(/[.!?]$/, "").split(/(?:^| )\/ /);
  assert.equal(con.length, 2, `bảng câu: “${s}” cần một dấu /`);
  tn.forEach((t) => assert.equal(loaiTN(t.chu), t.loai, `bảng câu: “${t.chu}” đọc theo chữ mở đầu là loại ${loaiTN(t.chu)}, bảng ghi ${t.loai}`));
  return { goc, tn, cn: con[0], vn: con[1] };
}
const kieuCau = (s) => (/(không|chưa|gì|nào|đâu|nhỉ|sao|à|hả( [\p{L}]+)?|ông|ạ)\?$/u.test(s) || /\?$/.test(s) || (!/[.!]$/.test(s) && /(^| )(gì|đâu|nào|sao)$/.test(s)) ? "hỏi" : /(^| )(hãy|đừng|chớ|nhé|đi)( |!|$)/i.test(s) ? "khiến" : /!$/.test(s) ? "cảm" : "kể");
const demCau = (s) => (nfc(s).match(/[.!?](?=\s|$|”)/g) || []).length;
const SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu"];

/* ---------- dấu ngoặc kép, tên cơ quan ---------- */
function congDung(cau) {
  const ra = [];
  [...nfc(cau).matchAll(/“([^”]*)”/g)].forEach((m) => {
    const t = nfc(cau).slice(0, m.index).trim();
    ra.push(/(ca dao|tục ngữ|câu thơ)( có câu)?:?$/i.test(t) ? "trích" : /:$/.test(t) ? "lời" : /(^| )(truyện|cổ tích|chuyện|bài thơ|bài hát|bài|báo|phim|cuốn|đọc|xem)$/i.test(t) ? "tên" : "");
  });
  return ra;
}
const RIENG = /^(Việt Nam|Hồ Chí Minh|Hà Nội|Thăng Long)$/i;
const vietTen = (bo) => bo.split("|").map((p) => (RIENG.test(p) ? p.split(" ").map((w) => hoaDau(w.toLowerCase())).join(" ") : hoaDau(p.toLowerCase()))).join(" ");

/* ---------- tính lại đáp án ---------- */
function soatTV(K, BANG) {
  const loi = [], CAU = new Map(), dungDoc = new Set(), dungKhac = new Set(), dungCau = new Set();
  let n = 0;
  (BANG.cau || []).forEach((s) => { const c = tachCau(nfc(s)); assert.ok(!CAU.has(gon(c.goc)), `bảng câu ghi hai lần: ${c.goc}`); CAU.set(gon(c.goc), c); });
  const cau = (s) => { const c = CAU.get(gon(s)); assert.ok(c, `câu “${s}” chưa có trong bảng`); dungCau.add(gon(s)); return c; };
  const THIEU = new Set((BANG.thieu || []).map(gon)), KHONG_HOP = new Set((BANG.khongHop || []).map(gon)), DUNG = new Set((BANG.chinhTa || []).map(gon));
  const nguoc = (o) => new Map(Object.entries(o || {}).flatMap(([k, ds]) => ds.map((x) => [gon(x), k]))), CHU = nguoc(BANG.chu), TU = nguoc(BANG.tu), THE = new Set((BANG.the || []).map(gon));
  const chuChi = (c) => { assert.ok(CHU.has(gon(c.cn)), `chủ ngữ “${c.cn}” chưa ghi chỉ gì`); return CHU.get(gon(c.cn)); };
  const loaiVN = (vn) => (/^là /i.test(vn) ? "là" : THE.has(gon(vn)) ? "thế nào" : "làm gì");
  const tuLoai = (t) => { assert.ok(TU.has(gon(t)), `từ “${t}” chưa ghi từ loại`); return TU.get(gon(t)); };
  const bang = (q, v) => {
    if (typeof v === "boolean") return assert.equal(q.a, v, `tính lại được ${v ? "Đúng" : "Sai"}`);
    if (q.type === "fill") return assert.ok([].concat(q.ans).some((a) => gon(a) === gon(v)), `đáp án ${JSON.stringify(q.ans)}, tính lại được “${v}”`);
    assert.equal(gon(q.o[0]), gon(v), "đáp án khác kết quả tính lại");
    assert.equal(q.o.filter((o) => gon(o) === gon(v)).length, 1, "hai lựa chọn cùng là đáp án");
  };
  const chon = (q, hop) => { const d = q.o.filter(hop); assert.deepEqual(d, [q.o[0]], `đúng một lựa chọn hợp, là đáp án (tính lại được: ${d.join(" | ") || "không câu nào"})`); };
  const phan = (c, ten) => (/chủ ngữ/i.test(ten) ? c.cn : /vị ngữ/i.test(ten) ? c.vn : (assert.equal(c.tn.length, 1, "câu có một trạng ngữ"), c.tn[0].chu));
  const loaiCua = (ten) => { assert.ok(TEN_TN[ten], `loại trạng ngữ lạ: ${ten}`); return TEN_TN[ten]; };
  const tn1 = (s) => cau(s).tn[0] || {};
  const hoiVN = { "là": /là (gì|ai)\?$/i, "thế nào": /thế nào\?$/i, "làm gì": /làm gì\?$/i };
  // từng cách hỏi: [mẫu của đề bài, cách tính]; m là kết quả so mẫu
  const CACH = [
    // hỏi thẳng một thành phần của câu
    [/^(Chủ ngữ|Vị ngữ|Trạng ngữ)(?: chỉ ([^“]+?))? (?:của|trong) câu “(.+?)” là:$/, (q, m) => { const c = cau(m[3]); if (m[2]) assert.equal(c.tn[0].loai, loaiCua(m[2])); bang(q, phan(c, m[1])); }],
    [/^Trong câu “(.+?)”, (?:bộ phận nào là trạng ngữ\?|trạng ngữ chỉ (.+?) là:)$/, (q, m) => { const c = cau(m[1]); if (m[2]) assert.equal(c.tn[0].loai, loaiCua(m[2])); bang(q, phan(c, "trạng ngữ")); }],
    [/^Câu “(.+?)” có (chủ ngữ|vị ngữ|trạng ngữ)(?: chỉ (.+?))? là ___$/, (q, m) => { const c = cau(m[1]); if (m[3]) assert.equal(c.tn[0].loai, loaiCua(m[3])); bang(q, phan(c, m[2])); }],
    [/^(?:Đúng hay sai: )?(?:Trong câu|Câu) “(.+?)”,? (?:có )?(chủ ngữ|vị ngữ) là “(.+?)”\.$/, (q, m) => bang(q, gon(phan(cau(m[1]), m[2])) === gon(m[3]))],
    [/^Đúng hay sai: Trong câu “(.+?)”, bỏ trạng ngữ đi thì phần còn lại vẫn đủ chủ ngữ và vị ngữ\.$/, (q, m) => { const c = cau(m[1]); assert.ok(c.tn.length, "câu có trạng ngữ"); bang(q, !!(c.cn && c.vn)); }],
    // đặt câu hỏi để tìm thành phần
    [/Muốn tìm (chủ ngữ|vị ngữ|trạng ngữ)(?: chỉ .+?)? (?:của|trong) câu “(.+?)”, ta đặt câu hỏi “(.+?)”\.$/, (q, m) => {
      const c = cau(m[2]), h = gon(m[3]), cn = /^(ai|cái gì|con gì) /.test(h) && h.replace(/^(ai|cái gì|con gì) /, "") === gon(c.vn), vn = h.startsWith(gon(c.cn) + " ") && hoiVN[loaiVN(c.vn)].test(m[3].replace(/đang làm gì/, "làm gì"));
      bang(q, m[1] === "chủ ngữ" ? cn : m[1] === "vị ngữ" ? vn : h.startsWith(gon(c.cn) + " ") && HOI_TN[c.tn[0].loai].test(m[3]));
    }],
    [/^(Trạng ngữ|Vị ngữ) (?:trong|của) câu “(.+?)” trả lời cho câu hỏi nào\?$/, (q, m) => { const c = cau(m[2]); chon(q, (o) => (m[1] === "Vị ngữ" ? gon(o).startsWith(gon(c.cn) + " ") && hoiVN[loaiVN(c.vn)].test(o) : HOI_TN[c.tn[0].loai].test(o))); }],
    [/^Câu nào(?: dưới đây)? trả lời(?: cho)? câu hỏi:? “(.+?)”\??$/, (q, m) => { const l = Object.keys(HOI_TN).filter((k) => HOI_TN[k].test(m[1])); assert.equal(l.length, 1); chon(q, (o) => tn1(o).loai === l[0]); }],
    // chọn câu theo loại trạng ngữ, chủ ngữ, vị ngữ
    [/^Câu nào có trạng ngữ chỉ (thời gian|nơi chốn|nguyên nhân|mục đích|phương tiện)\?$|(?:mở đầu bằng|và có) trạng ngữ chỉ (nguyên nhân|mục đích|phương tiện)(?: đứng đầu câu\?|\?|\. Cách nối nào đúng\?)$/, (q, m) => chon(q, (o) => cau(o).tn.some((t) => t.loai === loaiCua(m[1] || m[2])) && !KHONG_HOP.has(gon(o)))],
    [/^Câu nào có trạng ngữ cùng loại với trạng ngữ của câu “(.+?)”\?$/, (q, m) => chon(q, (o) => tn1(o).loai === tn1(m[1]).loai)],
    [/^Câu nào có trạng ngữ chỉ (.+?) được dùng phù hợp\?$|^Câu nào dùng trạng ngữ chỉ (.+?) hợp với nghĩa của câu\?$/, (q, m) => chon(q, (o) => tn1(o).loai === loaiCua(m[1] || m[2]) && !KHONG_HOP.has(gon(o)))],
    [/trạng ngữ(?: chỉ (.+?))? (?:phù hợp|thích hợp) để hoàn thành câu: “…, .+”$|^Câu “.+” cần thêm một trạng ngữ chỉ (.+?)\. Chọn dòng nào thì hợp\?$/, (q, m) => { const l = m[1] || m[2]; chon(q, (o) => (!l || loaiTN(o) === loaiCua(l)) && !KHONG_HOP.has(gon(o))); }],
    [/^Câu “(.+?)” có mấy trạng ngữ\?$/, (q, m) => bang(q, hoaDau(SO[cau(m[1]).tn.length]) + " trạng ngữ")],
    [/^Đọc hai câu: “(.+?)” và “(.+?)” Trạng ngữ của (?:hai câu khác nhau thế nào|mỗi câu nêu điều gì)\?$/, (q, m) => { const t = (s) => Object.keys(TEN_TN).find((k) => TEN_TN[k] === tn1(s).loai); assert.notEqual(t(m[1]), t(m[2])); bang(q, `Câu đầu nêu ${t(m[1])}, câu sau nêu ${t(m[2])}`); }],
    [/^Bạn .+ viết: “(.+?)” Cần thêm dấu phẩy vào chỗ nào\?$/, (q, m) => bang(q, `Sau chữ “${tn1(m[1]).chu.split(" ").pop()}”`)],
    [/^Câu nào có chủ ngữ chỉ (.+?)\?$/, (q, m) => chon(q, (o) => chuChi(cau(o)) === m[1])],
    [/^Câu nào có chủ ngữ là “(.+?)”\?$/, (q, m) => chon(q, (o) => gon(cau(o).cn) === gon(m[1]))],
    [/^Câu nào có vị ngữ (dùng để giới thiệu|nêu hoạt động|nêu đặc điểm)/, (q, m) => chon(q, (o) => loaiVN(cau(o).vn) === { "dùng để giới thiệu": "là", "nêu hoạt động": "làm gì", "nêu đặc điểm": "thế nào" }[m[1]])],
    [/^Chọn phần viết tiếp để câu có vị ngữ nêu đặc điểm: “(.+?) …”$/, (q) => chon(q, (o) => !THIEU.has(gon(o)) && loaiVN(o) === "thế nào")],
    [/^Nối mỗi câu với điều mà chủ ngữ của câu đó chỉ\.$/, (q) => q.l.forEach((s, i) => assert.equal(q.r[i], "Chủ ngữ chỉ " + chuChi(cau(s)), s))],
    [/^Vị ngữ của mỗi câu trả lời câu hỏi nào\? Hãy nối cho đúng\.$/, (q) => q.l.forEach((s, i) => assert.equal(q.r[i], { "là": "Là gì?", "thế nào": "Thế nào?", "làm gì": "Làm gì?" }[loaiVN(cau(s).vn)], s))],
    // đủ ý hay chưa, sắp xếp thành câu
    [/^Thêm dấu chấm vào cuối, dòng nào dưới đây thành một câu\?$|Cách viết lại nào đúng\?$/, (q) => { chon(q, (o) => CAU.has(gon(o)) && !!cau(o).cn); q.o.slice(1).forEach((o) => assert.ok(THIEU.has(gon(o)), `“${o}” chưa ghi ở bảng thieu`)); }],
    [/^Bạn .+ viết liền: “.+”\. Dòng nào tách đúng thành hai câu\?$/, (q) => chon(q, (o) => { const c = nfc(o).match(/[^.!?]+[.!?]/g).map((x) => x.trim()); return c.length === 2 && c.every((x) => /^\p{Lu}/u.test(x) && CAU.has(gon(x)) && !!cau(x).cn); })],
    [/^Sắp xếp các từ ngữ sau thành một câu\.$/, (q) => { const s = q.o.join(" "); cau(s); assert.ok(/^\p{Lu}.*\.$/u.test(s), "câu viết hoa chữ đầu, có dấu chấm"); }],
    [/^Đoạn văn “(.+)” có mấy câu\?$/, (q, m) => bang(q, `${demCau(m[1])} câu`)],
    // kiểu câu
    [/^Câu “(.+?)” là kiểu câu gì\?$/, (q, m) => bang(q, "Câu " + kieuCau(m[1]))],
    [/^Câu nào dưới đây là câu (kể|hỏi|cảm|khiến)\?$/, (q, m) => chon(q, (o) => kieuCau(o) === m[1])],
    [/^Đúng hay sai: Cần đặt dấu (chấm than|chấm hỏi|chấm) vào cuối câu “(.+?)”\.$/, (q, m) => bang(q, { "kể": "chấm", "hỏi": "chấm hỏi", "cảm": "chấm than", "khiến": "chấm than" }[kieuCau(m[2])] === m[1])],
    // từ loại
    [/^Câu “(.+?)” có mấy (danh|động|tính) từ\?$/, (q, m) => bang(q, hoaDau(SO[gon(m[1]).split(" ").filter((w) => tuLoai(w) === m[2]).length]) + ` ${m[2]} từ`)],
    [/^Đúng hay sai: Trong câu “(.+?)”, từ “(.+?)” là (danh|động|tính) từ\.$/, (q, m) => { assert.ok(` ${gon(m[1])} `.includes(` ${gon(m[2])} `)); bang(q, tuLoai(m[2]) === m[3]); }],
    [/^Câu “(.+?)” có (danh|động|tính) từ chỉ .+ là ___$/, (q, m) => { const d = [...TU.keys()].filter((t) => TU.get(t) === m[2] && ` ${gon(m[1])} `.includes(` ${t} `)); assert.equal(d.length, 1, `câu có một ${m[2]} từ: ${d.join(", ")}`); bang(q, d[0]); }],
    [/^Dòng nào ghi đúng và đủ các (danh|động|tính) từ của câu “(.+?)”\?$/, (q, m) => { const s = ` ${gon(m[2])} `, d = [...TU.keys()].filter((t) => TU.get(t) === m[1] && s.includes(` ${t} `)).sort(); chon(q, (o) => JSON.stringify(o.split(", ").map(gon).sort()) === JSON.stringify(d)); }],
    [/nhóm từ nào gồm toàn (danh|động|tính) từ\?$/, (q, m) => chon(q, (o) => o.split(", ").every((t) => tuLoai(t) === m[1]))],
    // chính tả
    [/từ(?: ngữ)? (?:nào )?viết (đúng|sai) chính tả/i, (q, m) => chon(q, (o) => DUNG.has(gon(o)) === (m[1] === "đúng"))],
    [/^Điền (\p{L}+) hoặc (\p{L}+) vào chỗ trống: .*___(\p{L}+)/u, (q, m) => { const d = [m[1], m[2]].filter((c) => DUNG.has(gon(c + m[3]))); assert.equal(d.length, 1, "đúng một chữ thành từ viết đúng"); bang(q, d[0]); bang(q, d[0] + m[3]); }],
    // dấu ngoặc kép
    [/^Dấu ngoặc kép trong câu sau đánh dấu điều gì\? (.+)$/, (q, m) => { const d = congDung(m[1])[0], noi = (o) => /^Lời nói của (.+)$/.exec(o); chon(q, (o) => (d === "lời" ? !!noi(o) && gon(m[1]).startsWith(gon(noi(o)[1])) : d === "tên" && /^Tên một (tờ báo|cuốn truyện|bộ phim)$/.test(o))); }],
    [/^Dấu ngoặc kép trong mỗi câu dùng để làm gì\? Nối cho đúng\.$/, (q) => q.l.forEach((s, i) => assert.equal(q.r[i], "Đánh dấu " + { "lời": "lời đối thoại", "tên": "tên tác phẩm", "trích": "phần trích dẫn trực tiếp" }[congDung(s)[0]], s))],
    [/^Đọc câu sau: (.+)\nĐúng hay sai: Dấu ngoặc kép trong câu trên đánh dấu (lời nói|tên tác phẩm|phần trích dẫn|phần chú thích)\.$/, (q, m) => bang(q, { "lời": "lời nói", "tên": "tên tác phẩm", "trích": "phần trích dẫn" }[congDung(m[1])[0]] === m[2])],
    [/có mấy tên tác phẩm .+ được đặt trong dấu ngoặc kép\? (.+)$/, (q, m) => bang(q, String(congDung(m[1]).filter((x) => x === "tên").length))],
    [/dấu ngoặc kép được dùng với mấy công dụng khác nhau\? (.+)$/, (q, m) => bang(q, hoaDau(SO[new Set(congDung(m[1])).size]) + " công dụng")],
    [/^Câu nào dưới đây có dấu ngoặc kép đánh dấu tên một bài hát\?$/, (q) => chon(q, (o) => congDung(o)[0] === "tên" && /hát bài “/.test(o))],
    [/^Phần nào của câu sau cần đặt trong dấu ngoặc kép\? (.+)$/, (q, m) => chon(q, (o) => m[1].includes(o) && congDung(m[1].replace(o, `“${o}”`))[0] === "trích")],
    [/dùng dấu câu đúng khi dẫn lời nói của nhân vật\?$/, (q) => chon(q, (o) => congDung(o)[0] === "lời" && /^[^“”]+: “[^“”]+[?.!]”$/.test(o))],
    // tên cơ quan, tổ chức
    [/Tên (?:viện|trường) viết thế nào cho đúng\?$/, (q) => chon(q, (o) => (BANG.ten || []).some((t) => vietTen(t) === nfc(o)))],
    [/^Tên cơ quan, tổ chức nào dưới đây viết hoa chưa đúng\?$/, (q) => { q.o.forEach((o) => assert.ok((BANG.ten || []).some((t) => gon(vietTen(t)) === gon(o)), `“${o}” chưa ghi ở bảng ten`)); chon(q, (o) => !(BANG.ten || []).some((t) => vietTen(t) === nfc(o))); }]
  ];
  // câu bốn ý: mỗi ý một mẫu
  const Y = [
    [/^Câu “(.+?)” có trạng ngữ\.$/, (m) => cau(m[1]).tn.length > 0],
    [/^Trong câu “(.+?)”, “(.+?)” là trạng ngữ chỉ (.+?)\.$/, (m) => cau(m[1]).tn.some((t) => gon(t.chu) === gon(m[2]) && t.loai === loaiCua(m[3]))],
    [/^Câu “(.+?)” có trạng ngữ chỉ (.+?)\.$/, (m) => tn1(m[1]).loai === loaiCua(m[2])],
    [/^Trong câu “(.+?)”, “(.+?)” là (danh|động|tính) từ\.$/, (m) => { assert.ok(` ${gon(m[1])} `.includes(` ${gon(m[2])} `)); return tuLoai(m[2]) === m[3]; }]
  ];
  const kho = K.cau.filter((q) => q.type !== "essay"), doc = BANG.doc || [], khac = BANG.khac || [];
  kho.forEach((q) => {
    const at = K.ten(q), s = nfc(q.q);
    try {
      const D = doc.filter((d) => q.p && s.includes(nfc(d[0]))), H = khac.filter((d) => !q.p && s.includes(nfc(d[0]))), C = q.p ? [] : CACH.filter(([re]) => re.test(s));
      const Y4 = !q.p && q.type === "tf4" && q.o.every((o) => Y.some(([re]) => re.test(nfc(o)))), cachTen = q.type === "tf4" && /^Tên|Tên cơ quan, tổ chức nào viết hoa đúng/.test(s), ngoac = q.type === "tf4" && /dùng dấu ngoặc kép đúng hay sai\?$/.test(s);
      const so = D.length + (H.length || C.length || Y4 || cachTen || ngoac ? 1 : 0);
      assert.equal(so, 1, so ? "khớp nhiều dòng của bảng" : "chưa có cách đọc câu này (thêm vào bảng doc hay khac)");
      n++;
      if (D.length || H.length) {
        assert.ok(H.length < 2 && !(H.length && (C.length || Y4)), "khớp nhiều dòng của bảng");
        const d = D[0] || H[0]; (D.length ? dungDoc : dungKhac).add(d);
        if (Array.isArray(d[1])) assert.deepEqual(q.a || q.r || q.o, d[1], "đáp án khác bảng"); else bang(q, d[1]);
        if (D.length && d[2]) d.slice(2).forEach((t) => assert.ok(nfc(K.doan(q).text).includes(nfc(t)), `đoạn đọc không có chữ “${t}”`));
        if (H.length) d.slice(2).forEach((t) => assert.ok(nfc(q.x).includes(nfc(t)), `lời giải không có chữ “${t}”`));
        if (D.length && q.type === "fill") { const t = gon(s.replace("___", [].concat(q.ans)[0])).split(" "), a = gon([].concat(q.ans)[0]).split(" "), i = gon(s.slice(0, s.indexOf("___"))).split(" ").length; assert.ok(gon(K.doan(q).text).includes(t.slice(i - 2, i + a.length + 1).join(" ")), "điền đáp án vào thì được chữ của đoạn đọc"); }
      } else if (Y4) q.o.forEach((o, i) => { const [re, tinh] = Y.find(([r]) => r.test(nfc(o))); assert.equal(q.a[i], tinh(re.exec(nfc(o))), `ý “${o}”`); });
      else if (cachTen) q.o.forEach((o, i) => { const t = (BANG.ten || []).find((x) => gon(vietTen(x)) === gon(o)); assert.ok(t, `“${o}” chưa ghi ở bảng ten`); assert.equal(q.a[i], vietTen(t) === nfc(o), `ý “${o}”`); });
      else if (ngoac) q.o.forEach((o, i) => assert.equal(q.a[i], congDung(o).every(Boolean), `ý “${o}”`));
      else { assert.equal(C.length, 1, "khớp nhiều cách đọc"); C[0][1](q, C[0][0].exec(s)); }
    } catch (e) { loi.push(`${at}: ${String(e.message).split("\n")[0]} — ${s.slice(0, 80)}`); }
  });
  doc.filter((d) => !dungDoc.has(d)).forEach((d) => loi.push(`bảng doc ghi câu không còn nữa: ${d[0]}`));
  khac.filter((d) => !dungKhac.has(d)).forEach((d) => loi.push(`bảng khac ghi câu không còn nữa: ${d[0]}`));
  [...CAU.keys()].filter((c) => !dungCau.has(c)).forEach((c) => loi.push(`bảng câu ghi câu không dùng: ${c}`));
  return { loi, n };
}

/* ---------- câu Viết ---------- */
const CUNG_CO = ["tên bài", "bước", "lí do", "chi tiết trong truyện", "chi tiết nổi bật", "do bạn nghĩ ra", "so sánh", "lòng biết ơn", "bằng lời của bạn", "ý kiến", "sự việc chính", "mở bài", "kết bài", "chủ đề", "hỏi thăm", "lời chúc"];
function soatVi(K) {
  const loi = [], ds = K.cau.filter((q) => q.type === "essay");
  ds.forEach((q) => {
    const at = K.ten(q), tong = q.rubric.reduce((s, y) => s + y.p, 0), m = /khoảng (\d+) đến (\d+) câu/.exec(nfc(q.q)), vd = nfc(q.x).split(/\nVí dụ[^:“]*:/);
    if (tong !== 5 || q.rubric.some((y) => (y.p * 4) % 1)) loi.push(`${at}: thang chấm cộng được ${tong}`);
    if (vd.length < 2) loi.push(`${at}: lời giải chưa có ví dụ`);
    else if (m) { const s = demCau(vd[1].trim().replace(/^“|”$/g, "").replace(/‘[^’]*’/g, "")); if (s < +m[1] || s > +m[2]) loi.push(`${at}: bài ví dụ ${s} câu, đề ghi ${m[1]} đến ${m[2]}`); }
    if (m && !q.rubric.some((y) => /Đúng hình thức đoạn văn \(khoảng 5 đến 7 câu\)|[Đđ]ủ ba phần|Mở bài/.test(y.c))) loi.push(`${at}: thang chấm chưa có ý về hình thức`);
    const de = nfc(q.q).toLowerCase(), thang = nfc(q.rubric.map((y) => y.c).join(" ")).toLowerCase(), r = /khoảng (\d+) đến (\d+) câu/.exec(thang);
    CUNG_CO.filter((c) => de.includes(c) !== thang.includes(c)).forEach((c) => loi.push(`${at}: “${c}” chỉ có ở ${de.includes(c) ? "đề" : "thang chấm"}`));
    if (/tên bài hoặc/.test(thang)) loi.push(`${at}: đề bắt có tên bài, thang chấm cho thay bằng điều khác`);
    if (m && r && (m[1] !== r[1] || m[2] !== r[2])) loi.push(`${at}: đề ghi ${m[1]} đến ${m[2]} câu, thang chấm ghi ${r[1]} đến ${r[2]}`);
  });
  return { loi, n: ds.length };
}

/* lời dặn, chữ gợi ý và thang chấm dùng chung của các đề Tiếng Việt 4 (boQua của soatKho) */
const BO_QUA = ["Mỗi ý sau đúng hay sai", "Chọn từ thích hợp nhất điền vào chỗ trống", "Viết đoạn văn (khoảng 5 đến 7 câu)", "Viết bài văn ngắn (khoảng 8 đến 10 câu)", "câu chuyện bạn đã đọc hoặc đã nghe", "mà bạn đã đọc hoặc đã nghe",
  "Đúng hình thức đoạn văn (khoảng 5 đến 7 câu); dùng từ đúng, viết đúng chính tả", "Đúng hình thức đoạn văn (khoảng 5 đến 7 câu); viết đúng chính tả", "câu văn rõ ý, viết đúng chính tả",
  "Bài văn đủ ba phần, khoảng 8 đến 10 câu", "có từ ngữ chỉ trình tự; viết đúng chính tả", "hoạt động gì, diễn ra khi nào, ở đâu", "Bài văn có mở bài, thân bài, kết bài", "Đoạn văn cần: câu mở đầu giới thiệu", "Đoạn văn cần: câu mở đầu nêu tên câu chuyện và ý kiến của bạn", "Câu mở đầu nêu tên câu chuyện và ý kiến của bạn",
  "câu kết khẳng định lại ý kiến", "Bài văn cần: mở bài giới thiệu câu chuyện", "Kết bài: nêu suy nghĩ, cảm xúc của bạn về"];

module.exports = { BO_QUA, tachDoan, soatTV, soatVi, tachCau, loaiTN, kieuCau, congDung, vietTen, demCau, gon };
