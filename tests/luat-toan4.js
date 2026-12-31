/* Luật chung của hai kho Toán 4 giữa kì II, cuối năm (tests/toan4-gk2.js, tests/toan4-ck2.js): hai kho viết trước khi có các luật dưới đây, Phiên RS4-1 (rà soát
   đợt 2) sửa câu rồi thêm luật để câu sau này không lặp lại lỗi cũ. Không phải script kiểm tra, tests/chay-mon.js không chạy riêng.
   - dangThuc(chữ) → { chuoi, sot }: mọi chuỗi “… = … = …”, “… < …” viết trong một đoạn chữ, kèm đúng hay sai (dung). Đọc được “(3 × 5)/(4 × 5)”, “95 : 26 = 3
     (dư 17)”, “2 tạ 7 kg = 200 kg + 7 kg = 207 kg”, “3/4 thế kỉ = 100 × 3/4 = 75 (năm)”; vế không ghi đơn vị thì theo đơn vị ghi sau cùng. sot: chỗ có dấu “=”,
     “<”, “>” giữa hai số mà không đọc được.
   - doLo(cau, ten, cungLuc) → { lo, chuLo }: đáp án của câu này có ở câu kia, xét các cặp cungLuc(kia, này) (Rút ra N5, N24, N8; chuyển từ tests/toan4-ck2.js).
     Phân số có ở nhiều đề bài, nên đáp án là số (từ hai chữ số), phân số, số kèm đơn vị chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”, “được”);
     cặp nối: câu kia có cả hai vế (lo). Đáp án bằng chữ (“Tuần 3”, “Cạnh DC”…) có ở câu kia thì vào chuLo.
   - soatToan4(K, { saiCoY, khacHinh, emDaXem, loDaXem, chuLoDaXem }) (K là L.moKho của tests/luat-kho.js) → số chuỗi đẳng thức đã tính lại; sai thì dừng với danh sách lỗi:
     1. Tính lại mọi đẳng thức, bất đẳng thức ở đề bài, lời giải, thang chấm, ô nối. Cả mệnh đề của câu đúng/sai, cả lựa chọn là một đẳng thức thì đúng hay sai
        theo đáp án; saiCoY: chuỗi sai mà đề cố ý kể ra (một bạn tính sai); khacHinh: lựa chọn sai là phép so sánh đúng, nhưng không phải phần hình hỏi.
     2. Lựa chọn (cả loHinhThuc, loiViTri), câu đúng/sai, chữ viết theo tests/luat-kho.js; thêm: ý a (và câu đúng/sai một ý) không cùng một đáp án ở quá hai phần ba số câu; lựa chọn không
        đặt tên “Điểm B”, “Cửa hàng A” (lệch nhãn ô chọn); câu bốn ý không có số, đường thẳng tên a, b, c, d (trùng nhãn ý); tên thứ viết “thứ Hai”, “Chủ nhật”;
        đơn vị viết như sách (ki-lô-gam, xăng-ti-mét, số đo viết “45 l”, không “45 lít”).
     3. Tên hình (<title>, trình đọc màn hình đọc) có đủ, không chứa đáp án, không nói sẵn quan hệ mà đề không nói.
     4. Đề bài không trùng câu nào khác của data/banks/4-toan.js; không có chuỗi 8 từ trùng chữ của sách (OnUp-Book), trùng câu của kho khác (trừ CUM_CHUNG).
     5. Dò lộ: hai câu cùng chủ đề (đề “Ôn chủ đề” rút chung cả kì trước), hai câu cùng một đề cố định. Dòng đã xem tay, chỉ là trùng số, ghi ở loDaXem,
        chuLoDaXem. */
"use strict";
const assert = require("assert");
const L = require("./luat-kho.js");
const D = require("./de-chung.js");

/* ---------- đọc và tính lại đẳng thức ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
// số hữu tỉ { n, d }, có đơn vị thì kèm loại k và đổi ra đơn vị bé nhất của loại đó
const Q = (n, d, k) => { d = d === undefined ? 1 : d; assert.ok(Number.isSafeInteger(n) && Number.isSafeInteger(d) && d !== 0, `số lạ ${n}/${d}`); const g = gcd(n, d); return { n: n / g, d: d / g, k: k || "" }; };
const DON_VI = { "tấn": ["nặng", 1e6], "tạ": ["nặng", 1e5], "yến": ["nặng", 1e4], kg: ["nặng", 1e3], g: ["nặng", 1], km: ["dài", 1e6], m: ["dài", 1e3], dm: ["dài", 100], cm: ["dài", 10], mm: ["dài", 1],
  "m²": ["rộng", 1e6], "dm²": ["rộng", 1e4], "cm²": ["rộng", 100], "mm²": ["rộng", 1], "giờ": ["lâu", 3600], "phút": ["lâu", 60], "giây": ["lâu", 1], "thế kỉ": ["năm", 100], "năm": ["năm", 1], l: ["đầy", 1e3], ml: ["đầy", 1] };
const SO = /\d{1,3}(?: \d{3})+(?!\d)|\d+/uy, DV = new RegExp(` ?(${Object.keys(DON_VI).sort((a, b) => b.length - a.length).join("|")})(?![\\p{L}²³/])`, "uy");
const CACH = / /uy, MO = /\(/uy, DONG = /\)/uy, GACH = /\//uy, NHAN = / ?× ?| : /uy, CONG = / ?[+−] ?/uy, DAU = / ?([=<>]) ?/uy, CHU_THICH = / \(([^()\d]+)\)/uy;
const DANG_DO = /^(?: ?[+−×_…/]| :)/u, SAU_DAU = /(?:[+−×/_…]| :) ?$/u; // biểu thức còn nối với chữ, chỗ trống ở sau, ở trước
// một biểu thức bắt đầu ở vị trí i của s → { v, f: hệ số của đơn vị đọc sau cùng, het: vị trí sau biểu thức } hay null
const bieuThuc = (s, i) => {
  let f = 0;
  const an = (re) => { re.lastIndex = i; const m = re.exec(s); if (m) i = re.lastIndex; return m; };
  const nguyen = () => { const m = an(SO); return m && Q(+m[0].replace(/ /g, "")); };
  const ngoac = () => { const a = i, v = an(MO) && tong(); if (v && an(DONG)) return v; i = a; return null; };
  const donVi = (v) => { const u = an(DV); if (!u) return v; const [k, h] = DON_VI[u[1]]; f = h; return v.k ? null : Q(v.n * h, v.d, k); };
  const phan = () => {
    let a = ngoac() || nguyen(); if (!a) return null;
    if (an(GACH)) { const b = ngoac() || nguyen(); if (!b || !b.n) return null; a = Q(a.n * b.d, a.d * b.n); }
    a = donVi(a); if (!a || !a.k) return a;
    const h = f, cu = i, b = an(CACH) && nguyen(), c = b && donVi(b); // “2 tạ 7 kg”: đơn vị sau bé hơn đơn vị trước
    if (c && c.k === a.k && f < h) return Q(a.n * c.d + c.n * a.d, a.d * c.d, a.k);
    i = cu; f = h; return a;
  };
  const day = (con, dau, tinh) => () => { let a = con(); while (a) { const cu = i, m = an(dau); if (!m) break; const b = con(); if (!b) { i = cu; break; } a = tinh(a, b, m[0].trim()); } return a; };
  const tich = day(phan, NHAN, (a, b, x) => (x === "×" ? (a.k && b.k ? null : Q(a.n * b.n, a.d * b.d, a.k || b.k)) : (b.k && b.k !== a.k) || !b.n ? null : Q(a.n * b.d, a.d * b.n, b.k ? "" : a.k)));
  const tong = day(tich, CONG, (a, b, x) => (a.k !== b.k ? null : Q(a.n * b.d + (x === "+" ? 1 : -1) * b.n * a.d, a.d * b.d, a.k)));
  let v = tong(); if (!v) return null;
  const cu = i, c = an(CHU_THICH); // “= 207 (kg)”
  if (c && !v.k && DON_VI[c[1]]) { f = DON_VI[c[1]][1]; v = Q(v.n * f, v.d, DON_VI[c[1]][0]); } else i = cu;
  return { v, f: v.k ? f : 0, het: i };
};
const dangThuc = (chu) => {
  const chuoi = [], doc = [], thuong = (y) => +y.replace(/ /g, "");
  const s = String(chu).normalize("NFC").replace(/\u00a0/g, " ").replace(/(\d[\d ]*) : (\d[\d ]*) = (\d[\d ]*) \(dư (\d+)\)/g, (m, a, b, q, r) => { chuoi.push({ chu: m, dung: thuong(a) === thuong(b) * thuong(q) + +r && +r < thuong(b) }); return "·".repeat(m.length); });
  for (let i = 0; i < s.length;) {
    if (!/[\d(]/.test(s[i]) || (i && /[\p{L}\d,/]/u.test(s[i - 1]))) { i++; continue; }
    const e = bieuThuc(s, i); if (!e) { i += s[i] === "(" ? 1 : /^\d+/.exec(s.slice(i))[0].length; continue; }
    if (SAU_DAU.test(s.slice(0, i)) || DANG_DO.test(s.slice(e.het))) { i = e.het; continue; }
    const ve = [e], dau = []; let j = e.het;
    for (;;) { DAU.lastIndex = j; const m = DAU.exec(s), k = m && bieuThuc(s, DAU.lastIndex); if (!k || DANG_DO.test(s.slice(k.het))) break; dau.push(m[1]); ve.push(k); j = k.het; }
    if (dau.length) {
      const co = ve.filter((x) => x.v.k), f = co.length ? co[co.length - 1].f : 1, loai = co.length ? co[0].v.k : "", V = ve.map((x) => (loai && !x.v.k ? Q(x.v.n * f, x.v.d, loai) : x.v));
      chuoi.push({ chu: s.slice(i, j), dung: V.every((x) => x.k === loai) && dau.every((x, t) => Math.sign(V[t].n * V[t + 1].d - V[t + 1].n * V[t].d) === { "=": 0, "<": -1, ">": 1 }[x]) });
      doc.push([i, j]);
    }
    i = j;
  }
  const sot = [...s.matchAll(/[=<>]/g)].map((m) => m.index).filter((x) => !doc.some(([a, b]) => x >= a && x < b) && /[\d)] ?$/.test(s.slice(0, x)) && /^. ?[\d(]/.test(s.slice(x))).map((x) => s.slice(Math.max(0, x - 30), x + 30));
  return { chuoi, sot };
};
// các chuỗi của một câu: đúng hay sai phải khớp đáp án khi cả mệnh đề, cả lựa chọn là một chuỗi; ở chỗ khác thì phải đúng
const loiTinh = (q, at, saiCoY, khacHinh) => {
  const loi = []; let n = 0;
  const xet = (chu, cho, dapAn) => {
    if (/___/.test(chu)) return; // chỗ trống: script của kho tính
    const r = dangThuc(chu), ca = r.chuoi.length === 1 && r.chuoi[0].chu === String(chu).normalize("NFC").replace(/\.$/, ""); n += r.chuoi.length;
    r.chuoi.forEach((c) => { const can = ca && dapAn !== undefined && !(khacHinh || []).includes(c.chu) ? dapAn : !(saiCoY || []).includes(c.chu); if (c.dung !== can) loi.push(`${at} ${cho}: “${c.chu}” ${c.dung ? "đúng mà đáp án ghi sai" : "sai"}`); });
    r.sot.forEach((c) => loi.push(`${at} ${cho}: không đọc được “${c}”`));
  };
  xet(q.q, "đề", q.type === "tf" ? q.a : undefined); xet(q.x, "lời giải");
  (q.o || []).forEach((o, i) => xet(o, `ô ${i + 1}`, q.type === "tf4" ? q.a[i] : q.type === "mc" ? i === 0 : undefined));
  (q.l || []).concat(q.r || []).forEach((o) => xet(o, "ô nối")); (q.rubric || []).forEach((c) => xet(c.c, "thang chấm"));
  return { loi, n };
};

/* ---------- dò lộ ---------- */
const val = (s) => +String(s).replace(/\s/g, "");
const chuDo = (q) => [q.q, q.x].concat(q.o || [], q.ans == null ? [] : [].concat(q.ans), q.l || [], q.r || [], (q.rubric || []).map((c) => c.c)).map(String);
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*)(?!\d|,\d|\/|°|%|[⁰¹²³⁴⁵⁶⁷⁸⁹]| \d|\s*[·+−×:](?:\s|\d|\())/gu)].map((m) => val(m[1]));
const kqLa = (s, a) => new RegExp("(?:=|(?:^|[\\s(])(?:là|bằng|được))\\s+" + a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![\\d/,]|\\s*[·+−×:](?:\\s|\\d|\\())", "u").test(s);
const doLo = (cau, ten, cungLuc) => {
  const lo = [], chuLo = [], chu = new Map(cau.map((q) => { const C = chuDo(q); return [q, { C, T: C.map((s) => s.toLowerCase()), so: C.flatMap(soKQ) }]; }));
  cau.forEach((q) => {
    const so = [], kq = [], cum = [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const them = (a) => (/^\d{1,3}(?: \d{3})*(?: [^\d\s]+)?$/.test(a) ? so.push(val(a.split(/ (?=[^\d\s])/)[0])) : /^\d+\/\d+(?: [^\d\s]+)?$/.test(a) ? kq.push(a.replace(/ .*$/, "")) : cum.push(a));
    if (q.type === "essay") (/Đáp số: (.+)$/m.exec(q.x)[1].match(/\d{1,3}(?: \d{3})*/g) || []).forEach((x) => so.push(val(x)));
    else if (q.type === "num") them(String(q.ans)); else if (q.type === "fill") them(String(q.ans[0])); else if (q.type === "mc" && !/^[<>=]$/.test(q.o[0])) them(q.o[0]);
    // câu chọn dấu “a/b … c/d”: lộ khi câu kia ghi mệnh đề so sánh đó (theo một trong hai chiều)
    const so2 = q.type === "mc" && /^[<>=]$/.test(q.o[0]) ? (([, a, b]) => [`${a} ${q.o[0]} ${b}`, `${b} ${{ ">": "<", "<": ">", "=": "=" }[q.o[0]]} ${a}`])(/(\S+) … (\S+)$/.exec(q.q)) : [];
    cau.forEach((p) => {
      if (p === q || !cungLuc(p, q)) return;
      const { C, T, so: K } = chu.get(p), at = `${ten(p)} lộ đáp án ${ten(q)}: `;
      so.filter((x) => x >= 10 && K.includes(x)).forEach((x) => lo.push(at + x));
      kq.filter((a) => C.some((s) => kqLa(s, a))).forEach((a) => lo.push(at + a));
      cap.filter(([l, r]) => T.some((t) => t.includes(l.toLowerCase()) && t.includes(r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      cum.filter((s) => T.some((t) => t.includes(s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
      so2.filter((s) => C.some((t) => t.includes(s))).forEach((s) => lo.push(at + s));
    });
  });
  return { lo, chuLo };
};

/* ---------- chữ, tên hình ---------- */
const QUAN_HE = /song song|vuông góc|(?<!phần )bằng nhau|nhiều nhất|ít nhất|cao nhất|thấp nhất|lớn hơn|bé hơn|góc (?:nhọn|vuông|tù|bẹt)/gu;
const tenHinh = (q) => (/<title>([^<]*)<\/title>/.exec(q.svg) || [])[1] || "";
const loiTenHinh = (q) => { // những chỗ tên hình nói sẵn điều câu hỏi hỏi
  const t = tenHinh(q).toLowerCase(), de = q.q.toLowerCase(), da = (q.type === "mc" ? [q.o[0]] : q.type === "tf4" ? q.o : [].concat(q.ans == null ? [] : q.ans)).map((x) => String(x).toLowerCase().replace(/\.$/, ""));
  const co = (x) => (/^[\d /]+$/.test(x) ? new RegExp(`(?<![\\d/])${x}(?![\\d/])`).test(t) : t.includes(x));
  return (t ? [] : ["thiếu tên hình"]).concat((t.match(QUAN_HE) || []).filter((w) => !de.includes(w)), da.filter(co));
};
const LOI_CHU = [
  [/(?<!\p{L})(?:Thứ (?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|Chủ Nhật)(?!\p{L})/u, "tên thứ viết “thứ Hai”, “Chủ nhật” như sách"],
  [/(?<!\p{L})(?:ki ?lô ?gam|ki ?lô ?mét|xen-?ti-?mét|xăng ti mét|mi ?li ?mét)(?!\p{L})/iu, "đơn vị viết như sách (ki-lô-gam, ki-lô-mét, xăng-ti-mét, mi-li-mét)"],
  [/\d (?:lít|kí|cân)(?!\p{L})/u, "số đo viết “45 l”, “2 kg”"]
];
const loiChuToan = (q, at) => {
  const loi = [], ds = D.chuCau(q).concat(q.svg ? [...q.svg.matchAll(/<(?:text|title)[^>]*>([^<]*)</g)].map((m) => m[1]) : [], q.unit ? ["1 " + q.unit] : []).map((s) => String(s).normalize("NFC"));
  LOI_CHU.forEach(([re, m]) => ds.filter((s) => re.test(s)).forEach((s) => loi.push(`${at}: ${m}: ${s.slice(0, 80)}`)));
  if (q.type === "mc") q.o.filter((o) => /^(?:\p{L}+ )+[A-D](?![\p{L}\d])/u.test(o)).forEach((o) => loi.push(`${at}: lựa chọn “${o}” lệch nhãn ô A, B, C, D`));
  if (q.type === "tf4") { q.o.filter((o) => /(?<![\p{L}\d])[abcd](?![\p{L}\d)])/u.test(o)).forEach((o) => loi.push(`${at}: tên trùng nhãn ý: ${o}`)); if (/\((?:đúng|sai)\)/.test(q.x)) loi.push(`${at}: lời giải ghi (đúng), (sai) sau câu`); }
  if (q.svg) loiTenHinh(q).forEach((x) => loi.push(`${at}: tên hình nói sẵn hay thiếu: ${x}`));
  return loi;
};
// không quá hai phần ba cùng một đáp án
const lech = (ds, ten) => { const d = ds.filter(Boolean).length; return ds.length >= 3 && 3 * Math.max(d, ds.length - d) > 2 * ds.length ? [`${ten}: ${d} Đúng, ${ds.length - d} Sai trong ${ds.length} câu`] : []; };

/* ---------- không chép: cụm chung được trùng ---------- */
const CUM_CHUNG = [
  // lời dặn của dạng câu, dùng chung cho mọi kho
  "Nối mỗi phép tính ở cột trái với kết quả", "Nối mỗi phân số ở cột trái với phân số", "Nối mỗi biểu thức ở cột trái với biểu thức", "Mỗi ý sau đúng hay sai", "Viết kết quả dưới dạng phân số", "Trình bày lời giải",
  "theo thứ tự từ bé đến lớn", "theo thứ tự từ lớn đến bé", "Biểu thức nào dưới đây có giá trị", "nào ở cột phải? Hãy nối cho đúng", "Có câu lời giải cho mỗi phép tính", "Ghi đáp số đúng, có đơn vị",
  // tên phép làm, tên tính chất, quy tắc nói theo một cách
  "tính chất phân phối của phép nhân đối với phép cộng", "viết lùi sang trái một cột", "Cộng hai tích riêng", "Quy đồng mẫu số hai phân số", "Nhân từ phải sang trái", "Đổi chỗ rồi nhóm 25 với 4", "Mẫu số của phân số phải khác 0",
  "Hình thoi có bốn cạnh bằng nhau", "Hình bình hành có các cạnh đối diện bằng nhau", "Diện tích hình chữ nhật", "phép chia có dư", "viết chữ số 0 ở thương", "cùng chia hết cho", "tối giản vì",
  // cách hỏi thường gặp, câu kia nói việc khác
  "Biểu đồ cột cho biết số học sinh", "đi được bao nhiêu ki-lô-mét", "còn lại bao nhiêu ki-lô-gam", "hình chữ nhật có chiều dài", "tô màu như hình", "không bằng số đo nào ở cột trái", "Không bằng phân số nào ở cột trái", "chữ số 5 ở hàng trăm nghìn", "có bảy chữ số"
];

const KI = ["gk1", "ck1", "gk2", "ck2"], kiCua = (id) => KI.indexOf((/-(gk1|ck1|gk2|ck2)-/.exec(id) || [])[1]);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
function soatToan4(K, o = {}) {
  let n = 0; const loi = [];
  K.cau.forEach((q) => { const r = loiTinh(q, K.ten(q), o.saiCoY, o.khacHinh); n += r.n; loi.push(...r.loi, ...loiChuToan(q, K.ten(q))); });
  loi.push(...L.loiLuaChon(K).loi, ...L.loHinhThuc(K), ...L.loiViTri(K), ...L.loiDungSai(K), ...L.loiChu(K, false, o.emDaXem));
  loi.push(...lech(K.cau.filter((q) => q.type === "tf4").map((q) => q.a[0]), "ý a của các câu bốn ý"), ...lech(K.cau.filter((q) => q.type === "tf").map((q) => q.a), "câu đúng/sai một ý"));
  // mọi câu của các kì đến kì này trong cùng file, mỗi câu một lần
  const cau = [], ten = new Map(), de = new Map();
  K.BANKS.filter((b) => b.file === K.p.file && kiCua(b.id) >= 0 && kiCua(b.id) <= kiCua(K.p.id)).forEach((b) => b.questions.filter((q) => !b.pool || q.src === b.id).forEach((q, i) => { cau.push(q); de.set(q, b); ten.set(q, b.id.replace("toan4-", "").replace("ngau-nhien", "nn") + "#" + (i + 1)); }));
  const cua = (q) => de.get(q).id.startsWith(K.ma + "-");
  cau.filter(cua).forEach((q) => { const cung = cau.filter((p) => goc(p.q) === goc(q.q) && goc((p.l || p.o || []).join()) === goc((q.l || q.o || []).join())); if (cung.length > 1) loi.push("đề bài trùng: " + cung.map((p) => ten.get(p)).join(", ")); });
  const xem = (ds, da, cho) => { const x = da || []; ds.filter((s) => !x.includes(s)).forEach((s) => loi.push(s + ` (xem tay: lộ thật thì sửa câu, chỉ là trùng số thì ghi vào ${cho})`)); x.filter((s) => !ds.includes(s)).forEach((s) => loi.push(`${cho} ghi dòng không còn nữa: ${s}`)); };
  const { lo, chuLo } = doLo(cau, (q) => ten.get(q), (p, q) => (cua(p) || cua(q)) && (p.topic === q.topic || (de.get(p) === de.get(q) && !de.get(p).pool)));
  xem(lo, o.loDaXem, "loDaXem"); xem(chuLo, o.chuLoDaXem, "chuLoDaXem");
  L.trungChuoi(K, 8, { boQua: CUM_CHUNG }).forEach((s) => loi.push("chuỗi 8 từ có ở kho khác: " + s));
  if (D.coSach()) L.trungChuoi(K, 8, { boQua: CUM_CHUNG, sach: true }).forEach((s) => loi.push("chuỗi 8 từ có ở sách: " + s));
  assert.deepEqual(loi, [], `${K.ma}: luật của Phiên RS4-1`);
  return n;
}

// tự thử bộ đọc với vài chỗ biết trước
const thu = (s) => dangThuc(s).chuoi.map((c) => `${c.chu} | ${c.dung ? "đúng" : "sai"}`);
assert.deepEqual(thu("Có 3/5 = (3 × 3)/(5 × 3) = 9/15; 95 : 26 = 3 (dư 17). Đổi 2 tạ 7 kg = 200 kg + 7 kg = 207 kg (4/4 = 1, mà 3/4 thế kỉ = 100 × 3/4 = 75 (năm))"),
  ["95 : 26 = 3 (dư 17) | đúng", "3/5 = (3 × 3)/(5 × 3) = 9/15 | đúng", "2 tạ 7 kg = 200 kg + 7 kg = 207 kg | đúng", "4/4 = 1 | đúng", "3/4 thế kỉ = 100 × 3/4 = 75 (năm) | đúng"]);
assert.deepEqual(thu("3/5 = (3 × 3)/(5 × 2) = 9/10; 95 : 26 = 3 (dư 18); 2 tạ 7 kg = 270 kg; 4/9 > 4/5; 12 + 5 < 17"), ["95 : 26 = 3 (dư 18) | sai", "3/5 = (3 × 3)/(5 × 2) = 9/10 | sai", "2 tạ 7 kg = 270 kg | sai", "4/9 > 4/5 | sai", "12 + 5 < 17 | sai"]);
assert.deepEqual([dangThuc("a × 4 = 20").sot.length, dangThuc("(tổng − hiệu) : 2 = 38").sot.length, dangThuc("5 + 6 = 11").sot.length], [1, 1, 0]);

module.exports = { dangThuc, doLo, soatToan4, loiTenHinh, CUM_CHUNG };
