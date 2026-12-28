/* Đọc script kiểm tra đề của môn và chạy riêng các bước so trùng của nó (Phiên 9am, L77), để tests/soat-nhap.js báo đúng điều script sẽ báo:
   đáp án, câu ví dụ, câu văn của đoạn đọc dùng lại của kho khác; đề bài có chuỗi 6 từ trùng, gần trùng (cặp hai âm tiết chung) câu của kho
   khác. Mỗi script viết các bước đó một kiểu (câu nào đem so, cụm nào bỏ, chuẩn hoá ra sao), nên không mô phỏng lại mà lấy chính câu lệnh ngoài
   cùng có lời báo đó, kèm mọi câu lệnh nó cần, chạy trên kho đã cài đề nháp trong bộ nhớ. Phần còn lại của script (tính đáp án, đọc hình, rút
   thử, so với sách) không chạy, nên mỗi script chỉ mất dưới một giây.
   - cauLenh(src): các câu lệnh ngoài cùng { a, b, code, khai: tên khai báo, dung: tên dùng tới, sua: tên bị sửa (đặt thuộc tính, thêm phần tử,
     nạp file vào ngữ cảnh vm) }; canCho(ds, dich): số thứ tự các câu lệnh cần để chạy câu lệnh thứ dich, theo thứ tự trong script;
   - layHam(src, ten): hàm hay hằng ngoài cùng tên ten của script, chạy được như trong script (khongDau, chuoi…); không có thì null;
   - buocTrung(src): các câu lệnh có lời báo trùng (BUOC_TRUNG); chayTrung(f, src, kho): chạy các câu lệnh đó với kho (danh sách đề như napDe()
     trả về) → { bao: [{ loi: lời báo, ds: các dòng script liệt kê }], hong: lời báo khi có câu lệnh không chạy riêng được };
   - lienQuan(f, src, b): script f có so với kho của đề b không (nhắc tới file, tiền tố mã đề của b, hay cùng môn, cùng khối).
   tests/thu-cong-cu.js chạy các bước này của mọi script trên kho đang có (không được báo gì) và đối chiếu với script thật khi cài câu trùng. */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");
const A0 = require("assert");

/* ---------- đọc mã JavaScript ----------
   quaMa: đi qua mã từ vị trí i, bỏ qua chuỗi, chú thích, biểu thức chính quy; gọi ham(vị trí, kí tự, độ sâu ngoặc) ở mỗi kí tự còn lại; ham trả
   về true thì dừng. Trả về vị trí dừng. */
const TRUOC_RE = /[(,=:[!&|?{};+\-*%<>~^]$|(?:^|[^\w$.])(?:return|typeof|case|in|of|delete|void)$/; // chữ đứng trước dấu / mở một biểu thức chính quy
function quaMa(t, i, ham) {
  let sau = 0;
  for (; i < t.length; i++) {
    const c = t[i];
    if (c === '"' || c === "'") { for (i++; i < t.length && t[i] !== c; i++) if (t[i] === "\\") i++; continue; }
    if (c === "`") {
      for (i++; i < t.length && t[i] !== "`"; i++) {
        if (t[i] === "\\") i++;
        else if (t[i] === "$" && t[i + 1] === "{") i = quaMa(t, i + 2, (j, k, s) => (k === "}" && !s) || void ham(j, k, sau + s + 1));
      }
      continue;
    }
    if (c === "/" && t[i + 1] === "/") { while (i < t.length && t[i] !== "\n") i++; continue; }
    if (c === "/" && t[i + 1] === "*") { i = t.indexOf("*/", i + 2) + 1; continue; }
    if (c === "/") {
      const truoc = t.slice(Math.max(0, i - 40), i).trimEnd();
      if (!truoc || TRUOC_RE.test(truoc)) {
        let lop = false; // trong [ ] của biểu thức chính quy
        for (i++; i < t.length && (lop || t[i] !== "/"); i++) { if (t[i] === "\\") i++; else if (t[i] === "[") lop = true; else if (t[i] === "]") lop = false; }
        while (/[a-z]/.test(t[i + 1] || "")) i++;
        continue;
      }
    }
    if (ham(i, c, sau)) return i;
    if ("([{".includes(c)) sau++; else if (")]}".includes(c)) sau--;
  }
  return i;
}
// mã đã bỏ chuỗi, chú thích, biểu thức chính quy (mỗi chỗ thành một khoảng trắng)
function maTron(code) { let o = "", truoc = -1; quaMa(code, 0, (i, c) => { if (truoc >= 0 && i > truoc + 1) o += " "; o += c; truoc = i; }); return o; }

const TEN = "[A-Za-z_$][\\w$]*";
// tên khai báo của câu lệnh const, let, var (cả phá cấu trúc, nhiều tên ngăn bằng dấu phẩy), function
function tenKhai(code, t) {
  const khai = new Set(), f = new RegExp(`^(?:async\\s+)?function\\s+(${TEN})`).exec(t);
  if (f) khai.add(f[1]);
  if (!/^(?:const|let|var)\s/.test(t)) return khai;
  for (let k = /^\w+\s+/.exec(code)[0].length; ;) {
    while (/\s/.test(code[k])) k++;
    if (code[k] === "{" || code[k] === "[") {
      const j = quaMa(code, k + 1, (x, c, s) => !s && (c === "}" || c === "]"));
      for (const x of code.slice(k, j + 1).matchAll(new RegExp(`(?:\\w+\\s*:\\s*)?(${TEN})\\s*(?=[,}\\]=])`, "g"))) khai.add(x[1]);
      k = j + 1;
    } else {
      const x = new RegExp(`^${TEN}`).exec(code.slice(k, k + 80));
      if (!x) return khai;
      khai.add(x[0]); k += x[0].length;
    }
    k = quaMa(code, k, (x, c, s) => !s && (c === "," || c === ";"));
    if (code[k] !== ",") return khai;
    k++;
  }
}
// tên biến mà câu lệnh sửa: thêm phần tử, đặt thuộc tính, Object.assign, chạy file vào ngữ cảnh vm; sửa m trong X.forEach((m) => …) là sửa X
function tenSua(t) {
  const sua = new Set(), lap = new Map(), them = (re) => { for (const m of t.matchAll(re)) sua.add(m[1]); };
  them(/([A-Za-z_$][\w$]*)(?:\[[^\]]*\]|\.\w+)*\.(?:set|push|add|unshift|splice|delete|sort|reverse)\(/g);
  them(/([A-Za-z_$][\w$]*)(?:\[[^\]]*\]|\.\w+)+\s*(?:[-+*|&]|\|\||&&|\?\?)?=(?![=>])/g);
  them(/Object\.assign\(\s*([A-Za-z_$][\w$]*)/g);
  them(/runInContext\([\s\S]*?,\s*([A-Za-z_$][\w$]*)\s*[,)]\s*(?:,|\)|;|$|\{)/g);
  for (const m of t.matchAll(/([^\s;{}(]*(?:\([^()]*\))?|\[[^\]]*\])\s*\.(?:forEach|map|flatMap)\(\s*\(?\s*(?:\[[^\]]*,\s*)?([A-Za-z_$][\w$]*)/g)) lap.set(m[2], (lap.get(m[2]) || "") + " " + m[1]);
  for (let v = 0; v < 3; v++) [...sua].forEach((x) => { if (lap.has(x)) for (const y of lap.get(x).matchAll(/(?<![\w$.])[A-Za-z_$][\w$]*/g)) sua.add(y[0]); });
  return sua;
}
function cauLenh(src) {
  const ra = [];
  let bd = null, khoi = false; // khoi: câu lệnh hết ở dấu } (khối, if, for, hàm…), không cần dấu chấm phẩy
  quaMa(src, 0, (i, c, s) => {
    if (bd == null) { if (/\s|;/.test(c)) return; bd = i; khoi = c === "{" || /^(?:if|for|while|function|async function|try|do|switch)\b/.test(src.slice(i, i + 20)); }
    if (s === 0 && c === ";") { ra.push([bd, i + 1]); bd = null; }
    else if (s === 1 && c === "}" && khoi && !/^\s*(?:else|catch|finally|while)\b/.test(src.slice(i + 1, i + 40))) { ra.push([bd, i + 1]); bd = null; }
  });
  if (bd != null) ra.push([bd, src.length]);
  return ra.map(([a, b]) => {
    const code = src.slice(a, b), t = maTron(code), khai = tenKhai(code, t), dung = new Set();
    for (const m of t.matchAll(/(\.\.\.|\.)?\s*([A-Za-z_$][\w$]*)/g)) if (m[1] !== "." && !khai.has(m[2])) dung.add(m[2]);
    return { a, b, code, khai, dung, sua: tenSua(t) };
  });
}
function canCho(ds, dich) {
  const noi = new Map(), can = new Set([dich]), ten = new Set(ds[dich].dung);
  ds.forEach((d, i) => d.khai.forEach((n) => { if (!noi.has(n)) noi.set(n, i); }));
  const lay = (i) => { can.add(i); ds[i].dung.forEach((x) => ten.add(x)); }; // Set lớn thêm trong lúc duyệt thì forEach duyệt cả phần thêm
  for (let truoc = -1; truoc !== can.size;) {
    truoc = can.size;
    ten.forEach((n) => { const i = noi.get(n); if (i != null && !can.has(i)) lay(i); });
    ds.forEach((d, i) => { if (i < dich && !can.has(i) && !d.khai.size && [...d.sua].some((n) => ten.has(n) && noi.has(n))) lay(i); });
  }
  return [...can].sort((x, y) => x - y);
}

/* ---------- chạy các câu lệnh lấy ra ----------
   assert không dừng mà ghi lời báo vào bao; không in gì, không đọc sách; ./nap-de.js trả về kho truyền vào (chép mỗi đề, mỗi câu một bản, vì vài script gắn thêm
   thuộc tính vào câu). Để chạy nhanh: hàm cap2, capAm của bước “gần trùng” được nhớ kết quả theo tham số (script gọi lại chúng ở từng cặp câu);
   Quiz.draw rút mỗi đề ngẫu nhiên một lần rồi trả lại đúng lần đó (bước “rút thử” viết chung câu lệnh với bước so trùng không cần rút hàng trăm lần). */
const THU = __dirname;
const chep = (kho) => kho.map((b) => Object.assign({}, b, b.questions ? { questions: b.questions.map((q) => Object.assign({}, q)) } : {}));
function nhoTheo(fn) { const m = new Map(); return (x) => { if (!m.has(x)) m.set(x, fn(x)); return m.get(x); }; }
function themNho(code) {
  let ra = "", tu = 0;
  for (const m of code.matchAll(/(?<=[\s,;{])(?:cap2|capAm) = (?=\((?:\w+)\) => )/g)) {
    const a = m.index + m[0].length, b = quaMa(code, a, (i, c, s) => !s && (c === ";" || c === ","));
    if (m.index < tu) continue;
    ra += code.slice(tu, a) + "__nho(" + code.slice(a, b) + ")"; tu = b;
  }
  return ra + code.slice(tu);
}
const fsKhongSach = Object.assign({}, fs, { existsSync: (p) => !/OnUp-Book/.test(String(p)) && fs.existsSync(p) }); // như máy không có sách: bỏ bước so với sách
const maVm = new Map(); // mã js/quiz.js, data/calendar-… biên dịch một lần
const vmNhanh = Object.assign({}, vm, { runInContext(code, ctx, opt) {
  if (!maVm.has(code)) maVm.set(code, new vm.Script(code, opt));
  const r = maVm.get(code).runInContext(ctx), Q = ctx.window && ctx.window.Quiz;
  if (Q && !Q.__nho) { const rut = Q.draw, m = new Map(); Q.__nho = true; Q.draw = (b, ...x) => { if (!m.has(b)) m.set(b, rut.call(Q, b, ...x)); return m.get(b); }; }
  return r;
} });
function chayMa(code, kho, bao, tra) {
  const ghi = (e) => bao.push({ loi: String(e.message).split("\n")[0].trim(), ds: Array.isArray(e.actual) ? e.actual.map(String) : [] });
  const boc = (g) => function (...a) { try { return g.apply(this, a); } catch (e) { if (e && e.code === "ERR_ASSERTION") { ghi(e); return undefined; } throw e; } };
  const assert = boc(A0), nap = require("./nap-de.js"), k = kho && chep(kho);
  Object.keys(A0).forEach((x) => { assert[x] = typeof A0[x] === "function" && !/^[A-Z]/.test(x) ? boc(A0[x]) : A0[x]; });
  const req = (x) => (x === "assert" ? assert : x === "vm" ? vmNhanh : x === "fs" ? fsKhongSach : /^\.\/nap-de(\.js)?$/.test(x) ? Object.assign({}, nap, { napDe: () => k || nap.napDe() }) : require(x.startsWith("./") ? path.join(THU, x) : x));
  return new Function("require", "__dirname", "console", "process", "__nho", code + (tra ? `\nreturn ${tra};` : ""))(req, THU, { log() {}, error() {}, warn() {} }, { env: {}, argv: [], exit() {}, on() {} }, nhoTheo);
}
function layHam(src, ten, kho) {
  const ds = cauLenh(src), i = ds.findIndex((d) => d.khai.has(ten));
  return i < 0 ? null : chayMa(canCho(ds, i).map((k) => ds[k].code).join("\n"), kho || null, [], ten);
}
/* Lời báo của các bước so trùng với kho khác. Không gồm “chuỗi 8 từ” (mục Kho khác của tests/soat-nhap.js so bằng bảng tra, nhanh hơn chạy từng script)
   và “trùng” trong nội bộ một câu (hai lựa chọn trùng nhau, mã đoạn trùng…). */
const BUOC_TRUNG = /đáp án (?:số )?trùng|trùng đáp án|câu(?: ôn| cùng chủ đề)? trùng câu|câu ví dụ dùng lại|dùng lại (?:câu|chữ)|chuỗi 6 từ|gần trùng|đề (?:bài|Viết) trùng|đã có ở (?:đề bài )?câu/;
const coBao = (code) => code.split("\n").some((l) => !/^\s*\/\//.test(l) && BUOC_TRUNG.test(l) && /assert|\.push\(/.test(l));
// các câu lệnh cần chạy: câu lệnh có lời báo; lời báo nằm trong một hàm (const soKhoCu = () => { … assert … }) thì là các câu lệnh gọi hàm đó
function buocTrung(src) {
  const ds = cauLenh(src), ra = new Set(), xet = new Set();
  const them = (i) => {
    if (xet.has(i)) return;
    xet.add(i);
    if (!ds[i].khai.size) { ra.add(i); return; }
    const goi = ds.map((d, j) => j).filter((j) => j !== i && [...ds[i].khai].some((n) => ds[j].dung.has(n)));
    if (/^(?:const|let|var)\s+[\w$]+\s*=\s*(?:async\s*)?(?:\([^()]*\)|[\w$]+)\s*=>|^(?:async\s+)?function\b/.test(ds[i].code) && goi.length) goi.forEach(them); else ra.add(i);
  };
  ds.forEach((d, i) => { if (coBao(d.code)) them(i); });
  return [...ra].sort((a, b) => a - b).map((i) => ({ ds, i }));
}
// f: tên file của script. Câu lệnh có cả bước “chuỗi 8 từ” (so với mọi kho, chậm) chỉ nhận các kho cùng môn hay được script nhắc tới
function chayTrung(f, src, kho) {
  const bao = [], hong = [];
  let gan = null;
  buocTrung(src).forEach(({ ds, i }) => {
    const b = [], k8 = /chuỗi 8 từ/.test(ds[i].code);
    if (k8 && !gan) gan = kho.filter((x) => cungMon(f, x) || nhacToi(src, x));
    try { chayMa(canCho(ds, i).map((k) => themNho(ds[k].code)).join("\n"), k8 ? gan : kho, b); } catch (e) { hong.push(`dòng ${src.slice(0, ds[i].a).split("\n").length}: ${String(e.message).split("\n")[0]}`); }
    b.filter((x) => [x.loi].concat(x.ds).some((l) => BUOC_TRUNG.test(l)) && !/chuỗi 8 từ/.test(x.loi)).forEach((x) => { if (!bao.some((y) => y.loi === x.loi && y.ds.join() === x.ds.join())) bao.push(x); });
  });
  return { bao, hong };
}
const monCua = (b) => String(b.file).replace(/^\d+-|\.js$/g, ""), khoiCua = (b) => String(b.file).split("-")[0];
const cungMon = (f, b) => { const m = /^([a-z]+(?:-[a-z]+)*)\d+-/.exec(f); return !!m && m[1].split("-").includes(monCua(b)); };
// script nhắc tới kho của đề b: tên file, tiền tố mã đề ghi thẳng hay khớp một biểu thức chính quy mở đầu bằng ^ có ghi môn
const reCua = nhoTheo((src) => [...src.matchAll(/\/\^((?:\\.|\[[^\]\n]*\]|[^/\n\\])+)\//g)].map((x) => x[1]).filter((x) => /[a-z]{2}/.test(x) && !/^(?:\[a-z|\\)/.test(x))
  .map((x) => { try { return new RegExp("^" + x); } catch (e) { return null; } }).filter(Boolean));
function nhacToi(src, b) {
  const tienTo = String(b.id).replace(/-(?:de\d+|ngau-nhien)$/, "");
  return src.includes(`"${b.file}"`) || src.includes(`"${tienTo}`) || src.includes("`" + tienTo) || reCua(src).some((re) => re.test(b.file) || re.test(b.id));
}
// script f có bước nào đụng tới kho của đề b không: nhắc tới kho đó, hay tên script có môn đó và khối đó (cả khi ghép chữ kiểu mã môn + "10-…")
function lienQuan(f, src, b) {
  const m = /^[a-z-]+?(\d+)-/.exec(f);
  return nhacToi(src, b) || (cungMon(f, b) && (m[1] === khoiCua(b) || new RegExp("[\"`}]" + khoiCua(b) + "-").test(src)));
}

module.exports = { quaMa, maTron, cauLenh, canCho, layHam, buocTrung, chayTrung, lienQuan, BUOC_TRUNG };
