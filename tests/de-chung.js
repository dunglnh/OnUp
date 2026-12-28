/* Phần dùng chung của các công cụ làm đề (tests/README.md, mục 1) và của script kiểm tra đề mới:
   - nạp kho: mọi đề có sẵn, mỗi câu một lần, có mã "<mã đề>#<số câu>" (câu riêng của đề ngẫu nhiên đánh số trong phần câu riêng);
   - chữ của câu: chữ học sinh thấy (đề bài, lựa chọn, đáp án, cột nối, thang chấm, lời giải), đoạn đọc của câu, đáp án để dò lộ;
   - chuẩn hoá: bỏ dấu, chữ thường, chỉ giữ chữ và số (boDau, như các script kiểm tra đề), gộp tên riêng nhiều chữ thành một từ
     (gopTen, một lượt từ trái sang phải, chọn tên dài nhất), gộp nguyên âm (chữ OCR hay đọc sai dấu, sai nguyên âm);
   - chuỗi k từ và tra nhanh một tập chuỗi trong nhiều nguồn (lọc theo hai từ đầu);
   - sách ở ../OnUp-Book: danh sách cuốn, mục lục trong README (trang in → bài), trang của chữ OCR; chữ đã bỏ dấu của từng trang
     lưu đệm ở thư mục tạm của máy, nên lần chạy sau đọc lại trong vài giây;
   - soát lời dặn (note) của đề: soatLoiDan; tên, mã của đề soạn theo đề kiểm tra chung của Sở: soatTenSo; đơn vị của câu trả lời bằng số:
     soatDonVi; chữ tả màu tô của hình: soatToDam; dùng ở tests/kiem-tra-de.js và tests/soat-nhap.js.
   Chỉ dùng node, không cần trình duyệt. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { napDe, napQuiz } = require("./nap-de.js");

const ROOT = path.join(__dirname, "..");
const BOOK = path.join(ROOT, "..", "OnUp-Book");
const DEM = path.join(os.tmpdir(), "onup-de-dem");

/* ---------- chữ ---------- */
const boDau = (s) => String(s == null ? "" : s).normalize("NFC").normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const gopNguyenAm = (s) => s.replace(/[aeiouy]+/g, "a");
// nhớ kết quả của hàm một tham số chuỗi (hàm chuẩn hoá gọi lại nhiều lần trên cùng chữ trong các vòng lặp lồng nhau)
function ghiNho(fn) {
  const m = new Map();
  return (s) => { const k = String(s); if (!m.has(k)) m.set(k, fn(k)); return m.get(k); };
}
// cây cụm chữ (đã bỏ dấu), xử lí hai lượt như hàm khongDau của các script môn: lượt đầu cụm bỏ qua (boQua: tên bài, cách hỏi chung) thành
// dấu “|” (chuỗi k từ không đi qua dấu này), lượt sau tên riêng nhiều chữ (gop) nối thành một từ; mỗi lượt đi từ trái sang phải, tại mỗi vị
// trí lấy cụm dài nhất khớp. cayTen(gop, boQua) → { bo, gop }.
function cayCum(ds, la) {
  const goc = new Map();
  (ds || []).forEach((t) => {
    const w = boDau(t).split(" ").filter(Boolean);
    if (!w.length) return;
    let n = goc;
    w.forEach((x) => { if (!n.has(x)) n.set(x, new Map()); n = n.get(x); });
    n.set("", la(w));
  });
  return goc;
}
const cayTen = (gop, boQua) => ({ bo: cayCum(boQua, () => "|"), gop: cayCum((gop || []).filter((t) => boDau(t).includes(" ")), (w) => w.join("")) });
// một lượt qua cây: w mảng từ, vt vị trí của từng từ (hoặc null)
function quaCay(w, vt, cay) {
  if (!cay || !cay.size) return { w, vt };
  const rw = [], rv = vt ? [] : null;
  for (let i = 0; i < w.length;) {
    let n = cay, j = i, het = null, den = i;
    while (j < w.length && n.has(w[j])) { n = n.get(w[j]); j++; if (n.has("")) { het = n.get(""); den = j; } }
    if (het) { rw.push(het); if (rv) rv.push([vt[i][0], vt[den - 1][1]]); i = den; } else { rw.push(w[i]); if (rv) rv.push(vt[i]); i++; }
  }
  return { w: rw, vt: rv };
}
function gopTen(w, cay) {
  if (!cay) return w;
  return quaCay(quaCay(w, null, cay.bo).w, null, cay.gop).w;
}
// chuẩn hoá đủ: bỏ dấu, bỏ cụm chung, gộp tên riêng (opt.cay: kết quả của cayTen), (opt.nguyenAm) gộp nguyên âm → mảng từ.
// tuTuBoDau: như trên với chữ đã bỏ dấu sẵn (chữ của trang sách lấy từ đệm).
function tuTuBoDau(t, opt) {
  opt = opt || {};
  let w = String(t).split(" ").filter(Boolean);
  w = gopTen(w, opt.cay);
  if (opt.nguyenAm) w = w.map(gopNguyenAm);
  return w;
}
const tuChuan = (s, opt) => tuTuBoDau(boDau(s), opt);
// như tuChuan, kèm vị trí của từng từ trong chữ gốc (đã NFC): { goc, w, vt: [[đầu, cuối], …] }, để in lại đúng đoạn chữ gốc của một chuỗi từ
const _kt = new Map(), boDauKiTu = (c) => { if (!_kt.has(c)) _kt.set(c, boDau(c)); return _kt.get(c); };
function tuViTri(s, opt) {
  opt = opt || {};
  const goc = String(s == null ? "" : s).normalize("NFC"), w = [], vt = [];
  let cur = "", dau = -1;
  for (let i = 0; i <= goc.length; i++) {
    const b = i < goc.length ? boDauKiTu(goc[i]) : "";
    if (b) { if (dau < 0) dau = i; cur += b; } else if (dau >= 0) { w.push(cur); vt.push([dau, i]); cur = ""; dau = -1; }
  }
  let r = { w, vt };
  if (opt.cay) { r = quaCay(r.w, r.vt, opt.cay.bo); r = quaCay(r.w, r.vt, opt.cay.gop); }
  return { goc, w: opt.nguyenAm ? r.w.map(gopNguyenAm) : r.w, vt: r.vt };
}
// chuỗi k từ liền nhau; mặc định bỏ chuỗi có ít hơn 5 từ từ hai chữ cái trở lên (chuỗi toàn số, chữ đơn không có nghĩa)
function chuoiTu(w, k, it) {
  const ra = [], du = it == null ? Math.min(5, k) : it;
  for (let i = 0; i + k <= w.length; i++) {
    const c = w.slice(i, i + k);
    if (!c.includes("|") && c.filter((x) => /[a-z]{2}/.test(x)).length >= du) ra.push(c.join(" "));
  }
  return ra;
}
/* Tra nhanh: can là Map chuỗi k từ → dữ liệu kèm; nguon là danh sách { id, w } (w: mảng từ đã chuẩn hoá).
   Trả về Map chuỗi → Set id nguồn có chuỗi đó. Lọc theo hai từ đầu nên đi một lượt qua nguồn lớn (cả sách) trong vài giây. */
function timChuoi(nguon, k, can) {
  const dau = new Set([...can.keys()].map((c) => c.split(" ", 2).join(" "))), ra = new Map();
  nguon.forEach(({ id, w }) => {
    for (let i = 0; i + k <= w.length; i++) {
      if (!dau.has(w[i] + " " + w[i + 1])) continue;
      const c = w.slice(i, i + k).join(" ");
      if (can.has(c)) { if (!ra.has(c)) ra.set(c, new Set()); ra.get(c).add(id); }
    }
  });
  return ra;
}
// tìm cụm chữ trong một chuỗi, không phân biệt dấu, hoa thường, dấu câu; trả về các đoạn chữ gốc quanh chỗ tìm thấy
function timCum(goc, cum, rong) {
  rong = rong == null ? 70 : rong;
  const s = String(goc).normalize("NFC"), map = [], ch = [];
  for (let i = 0; i < s.length; i++) {
    const c = boDau(s[i]) || " ";
    for (const x of c) { ch.push(x === " " ? " " : x); map.push(i); }
  }
  const t = ch.join(""), w = boDau(cum).split(" ").filter(Boolean);
  if (!w.length) return [];
  const re = new RegExp("(?<![a-z0-9])" + w.join(" +") + "(?![a-z0-9])", "g"), ra = [];
  let m;
  while ((m = re.exec(t))) {
    const a = map[m.index], b = map[m.index + m[0].length - 1] + 1;
    const tu = Math.max(0, a - rong), den = Math.min(s.length, b + rong);
    ra.push((tu > 0 ? "…" : "") + s.slice(tu, a) + "«" + s.slice(a, b) + "»" + s.slice(b, den) + (den < s.length ? "…" : ""));
  }
  return ra;
}

/* ---------- câu ---------- */
// chữ học sinh thấy của một câu, theo từng trường: [[tên trường, chữ], …] (không gồm đoạn đọc, hình)
function truongCau(q) {
  const ra = [["q", q.q]];
  ["o", "l", "r"].forEach((k) => (Array.isArray(q[k]) ? q[k] : []).forEach((x, i) => ra.push([k + "[" + i + "]", x])));
  if (q.type === "fill") [].concat(q.ans || []).forEach((x, i) => ra.push(["ans[" + i + "]", x]));
  if (q.type === "num") ra.push(["ans", String(q.ans) + (q.unit ? " " + q.unit : "")]);
  (q.rubric || []).forEach((r, i) => ra.push(["rubric[" + i + "]", r.c]));
  if (q.x) ra.push(["x", q.x]);
  return ra.filter(([, v]) => v != null && v !== "").map(([k, v]) => [k, String(v)]);
}
const chuCau = (q) => truongCau(q).map(([, v]) => v);
// đáp án dùng để dò lộ: nhiều lựa chọn → lựa chọn đúng; điền → các cách viết; số → số (kèm đơn vị). Câu đúng/sai, nối cột, sắp xếp,
// tự luận không có một đáp án bằng chữ để dò (phiên đọc tay).
function dapAn(q) {
  if (q.type === "mc") return [q.o[0]];
  if (q.type === "fill") return [].concat(q.ans || []).map(String);
  if (q.type === "num") return [String(q.ans)];
  return [];
}
const doanCua = (b, q) => (q.p && b && b.passages && b.passages[q.p]) || null;

/* ---------- kho ---------- */
let _kho = null;
const kho = () => _kho || (_kho = napDe());
// mọi câu, mỗi câu một lần: [{ b, q, ma, so }]; câu của đề ngẫu nhiên chỉ lấy câu riêng (src là mã đề ngẫu nhiên)
function cacCau(ds) {
  const ra = [];
  (ds || kho()).forEach((b) => {
    const qs = b.pool ? (b.questions || []).filter((q) => q.src === b.id) : (b.questions || []);
    qs.forEach((q, i) => ra.push({ b, q, ma: b.id + "#" + (i + 1), so: i + 1 }));
  });
  return ra;
}
// các dòng in một câu { b, q, ma } để đọc (tests/xem-chu-de.js, tests/cau-chua-ra.js): mã, mức, dạng, đề bài, đáp án. chon: day (đủ chữ, cả lựa chọn sai, điểm
// từng ý của thang chấm; không thì cắt ở 200 kí tự), giai (thêm lời giải), doan (Set các đoạn đã in: in đoạn đọc ở câu đầu tiên dùng nó), chuDe (ghi chủ đề)
const MUC = { 1: "B", 2: "H", 3: "V" };
function inCau({ b, q, ma }, chon) {
  const { day, giai, doan, chuDe } = chon || {}, cat = (s) => (day || s.length <= 200 ? s : s.slice(0, 197) + "…"), gon = (s) => cat(String(s).replace(/\s+/g, " ")), ra = [], d = doanCua(b, q), k = b.id + "/" + q.p;
  if (doan && d && !doan.has(k)) { doan.add(k); ra.push(`  [đoạn ${k}] ${d.title || ""}`, "    " + gon(d.text || "")); }
  ra.push(`- ${ma} · ${MUC[q.lv] || "?"} · ${q.type}${chuDe ? " · " + q.topic : ""}${q.p ? " · đoạn " + q.p : ""}${q.svg ? " · có hình" : ""}: ${gon(q.q)}`);
  if (q.type === "mc") ra.push("    → " + q.o[0] + (day ? "   (sai: " + q.o.slice(1).join(" | ") + ")" : ""));
  else if (q.type === "tf4") q.o.forEach((o, i) => ra.push(`    ${q.a[i] ? "Đ" : "S"} ${cat(o)}`));
  else if (q.type === "tf") ra.push("    → " + (q.a ? "Đúng" : "Sai"));
  else if (q.type === "fill") ra.push("    → " + [].concat(q.ans || []).join(" | "));
  else if (q.type === "num") ra.push("    → " + q.ans + (q.unit ? " " + q.unit : "") + (q.tol ? " (±" + q.tol + ")" : ""));
  else if (q.type === "match") ra.push("    → " + q.l.map((l, i) => l + " – " + q.r[i]).join("; ") + (day && q.r.length > q.l.length ? "   (ô thừa: " + q.r.slice(q.l.length).join(" | ") + ")" : ""));
  else if (q.type === "order") ra.push("    → " + q.o.join(" → "));
  else if (q.type === "essay") ra.push("    → (tự luận) " + cat((q.rubric || []).map((r) => r.c + (day ? ` (${String(r.p).replace(".", ",")} điểm)` : "")).join("; ")));
  if (giai && q.x) ra.push("    x: " + gon(q.x));
  return ra;
}
// chọn đề theo tên file câu hỏi ("12-lichsu.js", "12-lichsu") hoặc tiền tố mã đề ("lichsu12-tn"); bỏ trống: mọi đề
function chonDe(chon, ds) {
  ds = ds || kho();
  if (!chon) return ds;
  const f = /\.js$/.test(chon) ? chon : chon + ".js";
  const theoFile = ds.filter((b) => b.file === f);
  return theoFile.length ? theoFile : ds.filter((b) => b.id.startsWith(chon));
}
const fileCauHoi = () => fs.readdirSync(path.join(ROOT, "data/banks")).filter((f) => f !== "index.js" && f.endsWith(".js"));
// tên gõ sai: vài tên gần đúng nhất. ds: [[tên, cách gọi khác của tên đó, …], …]; độ giống là phần chung của các cặp hai kí tự liền nhau (bỏ dấu,
// bỏ ngăn cách, mảnh chữ đứng trước mảnh số), lấy cách gọi giống nhất, nên “su12”, “lich-su-12”, “lichsu12.js” đều gần “12-lichsu.js”
const capKiTu = (s) => {
  const m = boDau(String(s).replace(/\.js$/, "")).match(/[a-z]+|\d+/g) || [], so = (x) => /\d/.test(x), t = m.filter((x) => !so(x)).concat(m.filter(so)).join(""), r = [];
  for (let i = 1; i < t.length; i++) r.push(t[i - 1] + t[i]);
  return r;
};
function tenGan(ten, ds, n) {
  const a = capKiTu(ten), diem = new Map();
  const giong = (t) => { const b = capKiTu(t), con = b.slice(); let chung = 0; a.forEach((c) => { const i = con.indexOf(c); if (i >= 0) { con.splice(i, 1); chung++; } }); return (2 * chung) / Math.max(1, a.length + b.length); };
  const so = (t) => String(t).match(/\d+/g) || [], cungSo = (t) => so(ten).some((x) => so(t).includes(x)); // cùng số khối thì xếp trước
  ds.forEach((cach) => { if (!diem.has(cach[0])) diem.set(cach[0], Math.max(...cach.map(giong)) + (cungSo(cach[0]) ? 0.1 : 0)); });
  const nhat = Math.max(0, ...diem.values());
  return [...diem].filter(([, d]) => d >= 0.5 && d > nhat - 0.25).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).slice(0, n || 5).map(([t]) => t);
}
// lời báo khi tên kho không khớp đề nào, tên cuốn sách không khớp cuốn nào (chonDe, cacCuon trả về rỗng), kèm vài tên gần đúng: công cụ tìm phải
// báo rõ rồi dừng, không in “0 chỗ” như đã tìm mà không thấy (Phiên 9aj, L69)
const ganDung = (ds) => (ds.length ? " Gần đúng: " + ds.join(", ") + "." : "");
const baoKho = (ten) => `Không có kho nào tên “${ten}” (tên file trong data/banks/ hay tiền tố mã đề).` + ganDung(tenGan(ten, kho().flatMap((b) => {
  const mon = b.subject + " " + b.grade, ki = kiCua(b.id);
  return [[b.file, mon], [ki, mon + " " + ki.split("-").pop()]];
})));
const baoCuon = (ten) => `Không có cuốn sách nào tên “${ten}” (một phần đường dẫn trong OnUp-Book).` + ganDung(tenGan(ten, cacCuon().map((c) => [c.id, c.id.split("/")[1]])));

/* ---------- sách ---------- */
const coSach = () => fs.existsSync(BOOK);
// [{ id: "lop-12/lich-su-12", chu, readme }] các cuốn đã có chữ OCR; loc: chuỗi có trong id (ví dụ "lich-su-12", "lop-9/")
function cacCuon(loc) {
  if (!coSach()) return [];
  const ra = [];
  fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4))).forEach((l) =>
    fs.readdirSync(path.join(BOOK, l)).sort().forEach((c) => {
      const chu = path.join(BOOK, l, c, "chu.txt");
      if (fs.existsSync(chu)) ra.push({ id: l + "/" + c, chu, readme: path.join(BOOK, l, c, "README.md") });
    }));
  const ls = [].concat(loc || []).filter(Boolean);
  return ls.length ? ra.filter((x) => ls.some((s) => x.id.includes(s))) : ra;
}
// trang của chữ OCR: [{ anh: "page-003", trang: "1" | null, nhan: "trang in 1", chu }]
function trangCua(cuon) {
  const t = fs.readFileSync(cuon.chu, "utf8"), ra = [], re = /^=== (page-\d+) · ([^=\n]*?) ===$/gm;
  let m, truoc = null;
  while ((m = re.exec(t))) {
    if (truoc) truoc.chu = t.slice(truoc._tu, m.index);
    const so = /trang in (\d+)/.exec(m[2]);
    truoc = { anh: m[1], trang: so ? so[1] : null, nhan: m[2], _tu: re.lastIndex };
    ra.push(truoc);
  }
  if (truoc) truoc.chu = t.slice(truoc._tu);
  ra.forEach((p) => delete p._tu);
  return ra;
}
// trang đã bỏ dấu: [{ anh, trang, nhan, t }] (t: chữ của trang sau boDau), cùng thứ tự với trangCua; đệm theo đường dẫn, cỡ,
// ngày sửa của file ở thư mục tạm của máy (lần đầu đọc hết các cuốn mất vài giây, các lần sau dưới một giây)
function trangBoDau(cuon) {
  const st = fs.statSync(cuon.chu), khoa = "2|" + cuon.chu + "|" + st.size + "|" + st.mtimeMs;
  const f = path.join(DEM, crypto.createHash("sha1").update(khoa).digest("hex") + ".json");
  try { const d = JSON.parse(fs.readFileSync(f, "utf8")); if (d.khoa === khoa) return d.trang; } catch (e) { /* chưa có đệm */ }
  const trang = trangCua(cuon).map((p) => ({ anh: p.anh, trang: p.trang, nhan: p.nhan, t: boDau(p.chu) }));
  try { fs.mkdirSync(DEM, { recursive: true }); fs.writeFileSync(f, JSON.stringify({ khoa, trang })); } catch (e) { /* không ghi được đệm thì thôi */ }
  return trang;
}
// mục lục trong README của cuốn: [{ trang: số trang in, ten: "Bài 1. Liên hợp quốc" }] theo thứ tự trang (bỏ dòng không có số trang)
function mucLuc(cuon) {
  if (!fs.existsSync(cuon.readme)) return [];
  const ra = [];
  fs.readFileSync(cuon.readme, "utf8").split("\n").forEach((l) => {
    const m = /^\|\s*(\d+)\s*\|\s*page-\d+\s*\|\s*(.+?)\s*\|\s*$/.exec(l);
    if (!m) return;
    const ten = m[2].replace(/\*\*/g, "").split(" · ").pop().trim();
    ra.push({ trang: parseInt(m[1], 10), ten });
  });
  return ra.sort((a, b) => a.trang - b.trang);
}
// bài chứa một trang in (mục cuối cùng của mục lục có trang ≤ trang đó)
function baiCua(ml, trang) {
  let ra = null;
  if (trang == null) return null;
  ml.forEach((m) => { if (m.trang <= trang) ra = m.ten; });
  return ra;
}
// đọc các chuỗi ghi thẳng trong định nghĩa `const <ten> = …;` của script kiểm tra của môn (GOP: tên riêng nhiều chữ; TU_CHUNG: cụm chữ
// chung; CUM_CHUNG: chuỗi 3 từ chung khi dò lộ; DA_XEM: dòng dò lộ đã xem; TRICH: câu trích nguyên văn; boLoiDan: lời dặn chuẩn): mọi chuỗi trong câu lệnh đó, kể
// cả trong .concat([…]), bỏ chú thích. Kết quả có thêm coDinhNghia (script có định nghĩa đó) và coBieuThuc (câu lệnh có phần dựng bằng
// biểu thức, như [...BAI, …], Object.values(…): phần đó không đọc được). Không có file, không có định nghĩa: [].
function docMang(file, ten) {
  const ra = []; ra.coBieuThuc = false; ra.coDinhNghia = false; ra.thamChieu = [];
  if (!file || !fs.existsSync(file)) return ra;
  // `const TEN = …` ở đầu dòng; không có thì `const A = …, TEN = …` (hằng khai báo sau dấu phẩy trong cùng câu lệnh, như LD_READ của
  // tests/ta12-ck1.js)
  const t = fs.readFileSync(file, "utf8"), m = new RegExp("(?:^|\\n)\\s*const " + ten + "\\s*=\\s*(?:new Set\\(\\s*)?").exec(t)
    || new RegExp("(?:^|\\n)\\s*const [^;\\n]*?,\\s*" + ten + "\\s*=\\s*").exec(t);
  if (!m) return ra;
  ra.coDinhNghia = true;
  let i = m.index + m[0].length, sau = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < t.length && t[j] !== c) j += t[j] === "\\" ? 2 : 1;
      if (c === "`") ra.coBieuThuc = true;
      else try { ra.push(JSON.parse(c === '"' ? t.slice(i, j + 1) : '"' + t.slice(i + 1, j).replace(/\\'/g, "'").replace(/"/g, '\\"') + '"')); } catch (e) { ra.coBieuThuc = true; }
      i = j + 1; continue;
    }
    if (c === "/" && t[i + 1] === "/") { while (i < t.length && t[i] !== "\n") i++; continue; }
    if (c === "/" && t[i + 1] === "*") { const j = t.indexOf("*/", i + 2); i = j < 0 ? t.length : j + 2; continue; }
    if ("[({".includes(c)) sau++;
    else if ("])}".includes(c)) sau--;
    else if ((c === ";" || c === ",") && sau <= 0) break;
    else if (/[A-Za-z_$.]/.test(c)) {
      ra.coBieuThuc = true;
      const w = /^[A-Za-z_$][\w$]*/.exec(t.slice(i));
      const truoc = t[i - 1] !== "." || t.slice(i - 3, i) === "..."; // bỏ thuộc tính (x.TEN), giữ ...TEN
      if (w && truoc && /^[A-Z][A-Z0-9_]+$/.test(w[0]) && !ra.thamChieu.includes(w[0])) ra.thamChieu.push(w[0]);
      if (w) { i += w[0].length; continue; }
    }
    if (sau < 0) break;
    i++;
  }
  return ra;
}
// như docMang, thêm chuỗi của các hằng viết hoa mà định nghĩa đó dùng tới (…BAI, Object.values(TEN)…), đọc tiếp đến sâu 3 lớp
function docMangSau(file, ten, sau) {
  const da = new Set(), ra = [];
  const doc = (n, d) => {
    if (da.has(n) || d > (sau == null ? 3 : sau)) return;
    da.add(n);
    const m = docMang(file, n);
    if (n === ten) ra.coDinhNghia = m.coDinhNghia;
    m.forEach((x) => ra.push(x));
    m.thamChieu.forEach((x) => doc(x, d + 1));
  };
  doc(ten, 0);
  return ra;
}
const docGop = (file) => docMang(file, "GOP");

/* ---------- dữ liệu khác của app ---------- */
const chayFile = (f, ctx) => require("vm").runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
// danh sách khối (data/grades.js) và lịch mặc định (data/calendar-2026-2027.js)
function docKhoi() { const ctx = require("vm").createContext({ window: {} }); chayFile("data/grades.js", ctx); return ctx.window.ONTAP_GRADES || []; }
function docLich() { const ctx = require("vm").createContext({ window: {} }); chayFile("data/calendar-2026-2027.js", ctx); return ctx.window.ONTAP_SEED_EVENTS || []; }
// tiền tố chung của các đề cùng kì: "lichsu12-tn-de8" → "lichsu12-tn", "toan4-ck1-ngau-nhien" → "toan4-ck1"
const kiCua = (id) => String(id).replace(/-(de\d+|ngau-nhien)$/, "");
/* Bước “đoạn đọc dùng lại câu văn” của script Ngữ văn 7–12, Tiếng Anh 9 giữa kì I: ngoài chuỗi 8 từ, script cắt đoạn đọc của kho mình thành từng
   dòng, từng câu văn rồi báo khi dòng đó có nguyên ở kho khác, dù dòng ngắn hơn 8 từ (như dòng ghi tên, năm sinh, năm mất của tác giả: PR #524,
   L69). Cách cắt, chuẩn hoá, độ dài tối thiểu của dòng và kho nào đem so đọc ngay trong chữ của script, có hai cách viết:
   - const cau = (t) => t.split(…).map(goc).filter((s) => s.length >= 12): so với từng dòng của đoạn đọc kho kia;
   - String(ps.text).split(…).map(chuThuong).filter((c) => c.split(" ").length >= 5): tìm trong tên, chữ của đoạn đọc và chữ các câu của kho kia.
   Kho kia là hàm lọc ở BANKS.filter(…) của bước đó; script lấy kho kia bằng mã đề (PSG1, PSG2) thì là các kì khác mà script ghi mã đề.
   docSoDoan(src, giu) → null (script không có bước này), { loi } (có mà không đọc được: tests/thu-cong-cu.js báo) hoặc
   { dong(chữ) → [dòng đã chuẩn hoá], chuan(chữ), caCau: tìm cả trong câu, khac(đề) → kho đó có đem so không }. */
function docSoDoan(src, giu) {
  const m = /assert[^\n]*đoạn[^\n"`]*dùng lại câu/.exec(src);
  if (!m) return null;
  const truoc = src.slice(0, src.indexOf("\n", m.index)), cuoi = (re) => [...truoc.matchAll(re)].pop(), tinh = (bieuThuc) => new Function("return " + bieuThuc)();
  const loc = (i) => { let j = i, sau = 1; for (; j < src.length && sau; j++) sau += src[j] === "(" ? 1 : src[j] === ")" ? -1 : 0; return tinh(src.slice(i, j - 1)); }; // hàm trong BANKS.filter(…), bắt đầu ở vị trí i
  const locCua = (ten) => { const x = cuoi(new RegExp("\\n\\s*const " + ten + " = BANKS\\.filter\\(", "g")); return loc(x.index + x[0].length); };
  try {
    const cau = cuoi(/\n\s*const cau = (\(t\) => [^\n]+);\n/g);
    if (cau) {
      const goc = tinh(cuoi(/\nconst goc = (\(s\) => [^\n]+);\n/g)[1]), cu = cuoi(/\n\s*const cu = new Set\(([^\n]*)/g), i = cu[0].indexOf("BANKS.filter("), ten = /^(\w+)\.flatMap/.exec(cu[1]);
      const ki = [...src.matchAll(/"([a-z]+\d+-(?:gk1|ck1|gk2|ck2|vao10|tn))-(?:de\d+|ngau-nhien)"/g)].map((x) => x[1]).filter((k) => !giu.includes(k));
      return { dong: new Function("goc", "return " + cau[1])(goc), chuan: goc, caCau: false,
        khac: i >= 0 ? loc(cu.index + i + "BANKS.filter(".length) : ten ? locCua(ten[1]) : (b) => ki.includes(kiCua(b.id)) };
    }
    const cat = cuoi(/String\(ps\.text\)(\.split\([^\n]*?\.length >= \d+\))/g)[1], chuan = tinh(cuoi(/\nconst chuThuong = (\(s\) => [^\n]+);\n/g)[1]);
    return { dong: new Function("chuThuong", "return (t) => String(t)" + cat)(chuan), chuan, caCau: true,
      khac: locCua(cuoi(/\n\s*const \w+ = " " \+ (\w+)\.flatMap\(\(b\) => Object\.values\(b\.passages/g)[1]) };
  } catch (e) { return { loi: String(e.message || e) }; }
}
// dòng của các đoạn đọc cac [{ text, … }] có nguyên trong các trường chữ truong [{ s, doan: trường này là chữ của một đoạn đọc, … }], so như
// script (sd: kết quả của docSoDoan) → [{ dong: dòng đã chuẩn hoá, cua: đoạn đọc, o: trường có dòng đó }]
function dongTrung(sd, cac, truong) {
  if (!cac.length || !truong.length) return [];
  const co = new Map(), T = sd.caCau ? truong.map((x) => " " + sd.chuan(x.s) + " ") : [];
  if (!sd.caCau) truong.filter((x) => x.doan).forEach((x) => new Set(sd.dong(x.s)).forEach((l) => { if (!co.has(l)) co.set(l, []); co.get(l).push(x); }));
  return cac.flatMap((d) => [...new Set(sd.dong(d.text))].flatMap((l) => (sd.caCau ? truong.filter((x, i) => T[i].includes(" " + l + " ")) : co.get(l) || []).map((x) => ({ dong: l, cua: d, o: x }))));
}
// các script môn có bước so chuỗi 8 từ của kho mình với câu của mọi kho khác: [{ f: tên file, src, giu: [tiền tố mã đề của các kho script giữ],
// doan: bước so từng dòng của đoạn đọc (docSoDoan) }]; kho script giữ suy từ tên file: "lsdl-gdcd9-ck1.js" → "lsdl9-ck1", "gdcd9-ck1" (công cụ
// tests/soat-nhap.js không có đuôi khối, kì nên không tính). Script chỉ so kho có câu thêm, hay so cả kho không có trong tên, thì khai hằng
// SO_KHO (vd: const SO_KHO = ["lsdl6-gk1"]; script tự kiểm tra hằng này khớp bảng THEM). Script của đề soạn theo đề kiểm tra chung của Sở
// (Phiên N9-dc1-toan) tên "theoso-<mã môn>[-<mã môn>]<khối>-<kì>.js" giữ đúng các đề loại đó của môn, kì: "theoso-toan9-ck1.js" → các mã
// "toan9-ck1-hn2026", "toan9-ck1-hcm2026"… có trong danh mục (kiCua giữ nguyên các mã này), không giữ kho toan9-ck1
function scriptSoKho() {
  const theoSo = (tienTo) => kho().filter((b) => b.id.startsWith(tienTo + "-") && soatTenSo(b) !== null).map((b) => b.id);
  const khai = (src) => { const m = /\nconst SO_KHO = \[([^\]]*)\];/.exec(src); return m && [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]); };
  return fs.readdirSync(__dirname).map((f) => ({ f, m: /^([a-z]+(?:-[a-z]+)*)(\d+)-([a-z0-9]+)\.js$/.exec(f) })).filter((s) => s.m)
    .map(({ f, m }) => { const src = fs.readFileSync(path.join(__dirname, f), "utf8"), mon = m[1].split("-");
      return { f, src, giu: khai(src) || (mon[0] === "theoso" ? mon.slice(1).flatMap((x) => theoSo(x + m[2] + "-" + m[3])) : mon.map((x) => x + m[2] + "-" + m[3])) }; })
    .filter((s) => /chuỗi 8 từ trùng (câu của kho|đề) khác/.test(s.src)).map((s) => Object.assign(s, { doan: docSoDoan(s.src, s.giu) }));
}

/* ---------- đề nháp (tests/soat-nhap.js, tests/ghep-de.js; cách viết ở tests/README.md, mục 2) ----------
   File nháp ghi module.exports = một đề hoặc mảng đề:
     { id, title, grade, subject, minutes, file, pts?, pool?, ki?: [mã kì thi], sau?: mã đề đứng trước,
       (đề tính điểm có cả câu chấm tự động và câu tự luận: dòng danh mục tự có auto, tính từ pt của câu; nháp không ghi auto)
       note | noteTu: mã đề có sẵn để chép lời dặn, passages?, questions,
       theoDang?: { <dạng câu>: { trường mặc định } }, chuThich?, chuThichMuc?, gop?, boQua?, daXem? }
   docNhap → [{ nhap: đường dẫn, muc: dòng danh mục, ki, sau, de: { note, passages, questions }, chuThich, chuThichMuc, gop, boQua, daXem }] */
const tongMaTran = (m) => Object.values(m || {}).reduce((a, v) => a + (Array.isArray(v) ? v.reduce((x, y) => x + y, 0) : +v || 0), 0);
function docNhap(file) {
  const f = path.resolve(file);
  delete require.cache[f];
  const v = require(f);
  return [].concat(v).map((d, i) => {
    if (!d || typeof d !== "object" || !Array.isArray(d.questions)) throw new Error(file + (Array.isArray(v) ? " (đề thứ " + (i + 1) + ")" : "") + ": cần một đề { id, title, …, questions: [ … ] }");
    const macDinh = d.theoDang || {};
    const qs = d.questions.map((q) => Object.assign({}, macDinh[q && q.type] || {}, q));
    let note = d.note;
    if (note == null && d.noteTu) {
      const b = kho().find((x) => x.id === d.noteTu);
      if (!b) throw new Error(file + ": noteTu “" + d.noteTu + "” không có trong danh mục");
      note = b.note;
    }
    const muc = { id: d.id, title: d.title, grade: d.grade, subject: d.subject, minutes: d.minutes, n: d.pool ? tongMaTran(d.pool.matrix) : qs.length, file: d.file };
    if (d.pool) muc.pool = d.pool;
    if (d.pts != null) muc.pts = d.pts;
    // đề tính điểm có cả câu chấm tự động và câu tự luận (Phiên 9u, L47): auto = tổng pt của các câu không phải tự luận (phần app chấm)
    const auto = Math.round(qs.reduce((a, q) => a + (q && q.type !== "essay" && typeof q.pt === "number" ? q.pt : 0), 0) * 100) / 100;
    if (d.pts != null && auto > 0 && auto < d.pts) muc.auto = auto;
    const de = {};
    if (note != null) de.note = note;
    if (d.passages && Object.keys(d.passages).length) de.passages = d.passages;
    de.questions = qs;
    return { nhap: f, muc, ki: [].concat(d.ki || []), sau: d.sau || null, de, chuThich: d.chuThich || null, chuThichMuc: d.chuThichMuc || null,
      gop: d.gop || [], boQua: d.boQua || [], daXem: d.daXem || [] };
  });
}

/* ---------- lời dặn (note) ----------
   Lời dặn viết cho con và bố mẹ (Phiên 9ac, L56; ý “Lời dặn” ở Quy định chung, mục 7 của docs/KE-HOACH-NOI-DUNG.md): một đến ba câu về phạm
   vi và điều cần biết. soatLoiDan(note) → danh sách lời báo lỗi: thuật ngữ, chữ dặn người làm đề, câu app đã hiện ở dòng tóm tắt của màn mở
   đề, câu đếm số câu từng mức (số viết bằng chữ số hay bằng chữ; “10 câu mức Biết”, “hai câu Hiểu”, “10 Biết, 8 Hiểu”, “10 easy”), hơn ba
   câu. Chữ trong ngoặc “…” không tính khi đếm câu (tên chủ đề có thể có dấu chấm). Lời dặn trống thì không báo. */
const LOI_DAN_CAM = [
  [/ma trận/iu, "thuật ngữ"],
  [/cấu trúc đề/iu, "thuật ngữ (viết “Đề gồm …”)"],
  [/ghi gọn|ghi theo tên (?:bài|chương|chủ đề)/iu, "chữ dặn người làm đề"],
  [/có lời giải từng câu|every question has an explanation/iu, "câu app đã hiện ở dòng tóm tắt"],
  [/(?:\d+|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười) câu (?:Nhận biết|Biết|Thông hiểu|Hiểu|Vận dụng)(?!\p{L})/u, "số câu từng mức"],
  [/câu (?:ở )?mức (?:độ )?(?:nhận biết|biết|thông hiểu|hiểu|vận dụng)/iu, "số câu từng mức"],
  [/\d+ Biết, \d+ Hiểu/u, "số câu từng mức"],
  [/\d+ (?:easy|medium|hard|know|understand|apply)\b/iu, "số câu từng mức"],
];
function soatLoiDan(note) {
  const s = String(note == null ? "" : note).normalize("NFC").replace(/\s+/g, " ").trim();
  if (!s) return [];
  const ra = LOI_DAN_CAM.map(([re, ten]) => [re.exec(s), ten]).filter(([m]) => m).map(([m, ten]) => `lời dặn có “${m[0]}”: ${ten}`);
  const cau = s.replace(/“[^”]*”/g, "“”").split(/(?<=[.!?]) /).length;
  if (cau > 3) ra.push(`lời dặn có ${cau} câu, cần một đến ba câu`);
  return ra;
}

/* ---------- đơn vị của câu trả lời bằng số (Phiên 9al, L73) ----------
   Ô nhập nhận số gõ kèm đúng chữ của unit (numVals trong js/quiz.js), nên unit chỉ ghi bậc đếm (“triệu”) thì con gõ đủ “1,3 triệu đồng” bị
   chấm sai. soatDonVi(unit) → lời báo khi unit chỉ gồm “chục”, “trăm”, “nghìn”, “vạn”, “triệu”, “tỉ” (tiếng Anh: hundred, thousand, million,
   billion), "" khi đúng hay câu không có đơn vị. */
const BAC_DEM = /^(?:(?:mươi|chục|trăm|nghìn|ngàn|vạn|triệu|tỉ|tỷ|hundreds?|thousands?|millions?|billions?)(?:\s+|$))+$/iu;
const soatDonVi = (unit) => (unit != null && BAC_DEM.test(String(unit).normalize("NFC").trim())
  ? `đơn vị “${String(unit).trim()}” còn thiếu tên đại lượng: ghi đủ theo câu hỏi, như “triệu đồng”, “nghìn người”, “tỉ kWh” (L73)` : "");

/* ---------- chữ tả màu tô của hình (Phiên 9al, L74) ----------
   Giao diện tối đảo màu: hình tô ink (màu chữ) thành màu sáng, nền thành màu tối, nên “hình tô đậm”, “chấm tròn đậm”, “kim màu đậm” đọc
   ngược. soatToDam(chu, svg) (chu: mảng chữ của câu, đoạn đọc; svg: hình đi cùng, chữ và title trong hình cũng được xét) → lời báo khi có
   “tô đậm”, “tô màu đậm”, “tô đen”, “chấm (tròn) đậm”, “chấm đen”; “màu đậm” thì chỉ khi hình có chỗ tô ink. Câu không có hình: "".
   Viết thay: “tô kín” với “để trống”, “tô màu”, “chấm tròn”, “nét dày”. Chữ đậm của phông chữ (“in đậm”, “chữ đậm”), “nét đậm”, “nét liền
   đậm” của bản vẽ thì không báo. */
const TO_DAM = /(?<!\p{L})(?<!ô )tô (?:màu )?(?:đậm|đen|sẫm)(?!\p{L})|(?<!\p{L})chấm (?:tròn )?(?:đậm|đen)(?!\p{L})/iu;
const MAU_DAM = /(?<!\p{L})màu (?:đậm|sẫm)(?!\p{L})/iu;
const TO_INK = /<(?:g|rect|circle|ellipse|polygon|polyline|path)\b[^>]*\sfill\s*=\s*["']?(?:ink|currentColor)\b/i;
function soatToDam(chu, svg) {
  if (!svg) return "";
  const t = [].concat(chu, String(svg).replace(/<[^>]*>/g, "\n")).filter(Boolean).join("\n").normalize("NFC").replace(/[^\S\n]+/g, " ");
  const m = TO_DAM.exec(t) || (TO_INK.test(svg) && MAU_DAM.exec(t));
  return m ? `chữ “${m[0]}” tả hình đọc ngược ở giao diện tối (màu ink thành màu sáng): viết “tô kín”, “tô màu”, “chấm tròn”, “nét dày” (L74)` : "";
}

/* ---------- đề soạn theo đề kiểm tra chung của Sở (Phiên K6) ----------
   Tên "<môn> <khối> · <kì> · Theo đề <nơi> <năm>" (kì: bốn kì kiểm tra định kì; nơi: Quiz.PLACES của js/quiz.js, chỗ duy nhất khai báo), mã
   "<mã môn><khối>-<gk1|ck1|gk2|ck2>-<mã nơi><năm>" ("toan9-ck1-hn2026"), luôn là đề tính điểm (pts), không có pool. soatTenSo(b) (b: dòng danh
   mục) → null khi tên và mã không phải dạng này (soát như đề thường), "" khi đúng, còn lại là lời báo lỗi. */
const KI_SO = { "Giữa kì I": "gk1", "Cuối kì I": "ck1", "Giữa kì II": "gk2", "Cuối năm": "ck2" };
let quiz = null;
function soatTenSo(b) {
  quiz = quiz || napQuiz();
  const ten = String(b.title || "").normalize("NFC"), dang = new RegExp(`-(?:${quiz.PLACES.map((x) => x.code).join("|")})\\d{4}$`);
  if (!/theo đề/iu.test(ten) && !dang.test(b.id || "")) return null;
  const want = `"${b.subject} ${b.grade} · <kì> · Theo đề <nơi> <năm>"`, d = quiz.deptOf({ title: ten });
  // deptOf gộp khoảng trắng; tên trong danh mục phải đúng từng chữ
  if (!d || ten !== `${d.subject} ${d.grade} · ${d.term} · Theo đề ${d.place} ${d.year}`) return `tên "${b.title}" phải đúng dạng ${want} (kì: ${Object.keys(KI_SO).join(", ")}; nơi: ${quiz.PLACES.map((x) => x.name).join(", ")}; đề có mã dạng "…-hn2026" cũng vậy)`;
  if (d.subject !== String(b.subject).normalize("NFC") || d.grade !== b.grade) return `tên "${b.title}" phải bắt đầu bằng môn và khối: ${want}`;
  if (!(b.pts > 0) || b.pool) return `đề "${b.title}" luôn là đề tính điểm: cần pts, không có pool`;
  const mon = (/^\d+-([a-z]+)\.js$/.exec(b.file || "") || [])[1], duoi = `${b.grade}-${KI_SO[d.term]}-${quiz.PLACES[d.at].code}${d.year}`;
  if (mon ? b.id !== mon + duoi : !new RegExp(`^[a-z]+${duoi}$`).test(b.id || "")) return `mã đề "${b.id}" không khớp tên "${b.title}": cần "${mon || "<mã môn>"}${duoi}"`;
  return "";
}

module.exports = {
  ROOT, BOOK, DEM, soatLoiDan, soatDonVi, soatToDam, soatTenSo, boDau, gopNguyenAm, ghiNho, cayTen, quaCay, gopTen, tuTuBoDau, tuChuan, tuViTri, chuoiTu, timChuoi, timCum,
  truongCau, chuCau, dapAn, doanCua, kho, cacCau, inCau, chonDe, fileCauHoi, tenGan, baoKho, baoCuon,
  coSach, cacCuon, trangCua, trangBoDau, mucLuc, baiCua, docMang, docMangSau, docGop, docKhoi, docLich, kiCua, scriptSoKho, dongTrung, tongMaTran, docNhap,
};
