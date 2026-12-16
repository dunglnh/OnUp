// Kiểm tra hai ngân hàng lớp 8 giữa kì II của Phiên N8-gk2-tin-congnghe: Tin học (data/banks/8-tin.js, Bài 12–14) và Công nghệ
// (data/banks/8-congnghe.js, Chương III An toàn điện Bài 11–13, Bài 14 Khái quát về mạch điện), theo mẫu tests/tin-congnghe8-ck1.js (ma trận,
// lựa chọn, dò lộ, so sách). Mỗi ngân hàng = hai đề cố định trong from của đề ngẫu nhiên (cùng chia đúng ma trận) + đề ngẫu nhiên không có câu
// riêng; mã đề, số câu, số đề lấy từ danh mục (không ghi cứng).
// Câu có phép tính, có hình, câu sắp xếp, câu nối và các câu đúng/sai 4 ý được nhận ra bằng một đoạn chữ của đề (has: đúng một câu trong hai
// kho, đúng đề ghi ở id); đáp án tính bằng code (so với ans, o[0], a, o của câu sắp xếp, r theo l của câu nối). Tin học: đọc lại chương trình
// Scratch trong hình (tên khối như Hình 12.3, 13.4, 14.7 của sách Tin học 8; màu theo nhóm lệnh; khối lặp, khối nếu có thân chữ C và thanh đóng)
// rồi chạy thử với các số gõ vào: biến, biểu thức (+ − * /, chia lấy dư, làm tròn, kết hợp, so sánh =, <, >, và, hoặc, không phải), nhân vật đi
// và xoay (đường đi khép kín, số cạnh, độ dài cạnh), các lệnh nói, hỏi, đợi; tính lại giá trị của biểu thức trong câu, đọc thuật toán tả bằng lời
// (lặp lại … lần: đi … bước, quay trái … độ; sơ đồ khối có biến đếm) rồi chạy thử; ghép, so sánh ô trong trang tính. Công nghệ: đọc lại sơ đồ
// mạch điện (dây pha A, dây trung tính O, công tắc hai cực, đèn sợi đốt, cầu chì theo kí hiệu của Bảng 14.1; dây nằm ngang hay thẳng đứng, chấm
// nối ở chỗ có từ ba dây, tên phần tử ngay trên kí hiệu) rồi tính đèn nào sáng khi đóng, mở công tắc, đứt cầu chì, tháo bóng (đèn mắc nối tiếp
// cùng sáng, cùng tắt); kí hiệu đèn huỳnh quang; sơ đồ các việc sơ cứu; nhóm nguyên nhân gây tai nạn điện, việc làm khi sửa điện, tỉ lệ xoa bóp
// tim và thổi ngạt, bảng khoảng cách bảo vệ an toàn lưới điện cao áp theo bảng ghi trong script (Công nghệ 8, tr. 61–62, 64–69). Câu trả lời bằng
// số, câu có hình, câu sắp xếp, câu nối nào cũng phải có kiểm tra ở đây.
// Rồi: chữ (dấu thanh kiểu sách: “hoá”, “khoẻ”, “kĩ”, “lí”; số từ 1 000 ngăn hàng nghìn bằng khoảng trắng; dấu phẩy thập phân, trừ “Scratch 3.0”;
// không đơn vị hành chính cũ; không tên nhân vật của sách Tin học 8; không số đo khoảng cách an toàn của Bảng 11.1), lời dặn (các bài theo mục lục,
// nhắc phần trường có thể dạy khác: Tin học Chủ đề 4 phần lựa chọn, trường chỉ kiểm tra đến Bài 12; Công nghệ Bài 8, 9, Bài 15; số câu mỗi bài;
// không nói đề chung của Sở), dạng câu (mỗi kho ít nhất 4 câu đúng/sai 4 ý, kiểu Đ/S không lặp quá một phần ba; mỗi đề cố định có câu đúng/sai
// 4 ý, câu trả lời ngắn, câu có hình; câu nối một ô thừa, cặp nối không có chữ chung), mức độ và ma trận (chủ đề theo thứ tự bài, 10 – 8 – 7, hai đề
// chia đúng), đáp án đúng không dài hơn hẳn lựa chọn sai, là lựa chọn dài nhất hay ngắn nhất ở không quá một phần ba (và cả hai không dưới một phần
// sáu) số câu nhiều lựa chọn của mỗi đề, không là lựa chọn duy nhất có chữ của nhãn chủ đề, ba lựa chọn sai không cùng mở đầu một chữ mà đáp án
// không có; rút thử nhiều lần và với lịch sử đã làm hết từng đề; đề bài không trùng câu nào trong file, không gần trùng câu của các kho cùng môn
// (cả 6-tin.js, 7-tin.js, 9-tin.js, 6-congnghe.js, 7-congnghe.js, 9-congnghe.js và kho lớp 8 cuối kì I); dò lộ đáp án giữa mọi cặp câu của kho
// (số ở vị trí kết quả, cả hai vế một cặp nối, hai ô sắp xếp liền nhau, chữ trong hình; đáp án bằng chữ in ra với DO_LO=1, đã xem ghi ở DA_XEM).
// Có ../OnUp-Book thì so mọi trường chữ, cả chữ trong hình, với chữ OCR của mọi cuốn (không chuỗi 8 từ nào trùng; DO_SACH=1 in chuỗi 6 từ) và với
// câu của mọi kho khác (DO_KHO=1 in chuỗi 5 từ). Bộ đọc hình, bộ chạy chương trình, bộ tính biểu thức và bộ dò lộ tự thử với hình, biểu thức, câu
// cố ý viết sai.
// Chạy: node tests/tin-congnghe8-gk2.js → in MATH OK.

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const BANKS = require("./nap-de.js").napDe();
const bank = (id) => BANKS.find((b) => b.id === id);
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/quiz.js"), "utf8"), ctx);
const Quiz = ctx.window.Quiz;

/* ---------- hai kho: mã đề, số câu lấy từ danh mục ---------- */
const T = { m: "tin", ten: "Tin học", pool: "tin8-gk2-ngau-nhien", file: "8-tin.js", cu: ["6-tin.js", "7-tin.js", "9-tin.js"] };
const C = { m: "congnghe", ten: "Công nghệ", pool: "congnghe8-gk2-ngau-nhien", file: "8-congnghe.js", cu: ["6-congnghe.js", "7-congnghe.js", "9-congnghe.js"] };
const MON = [T, C];
MON.forEach((s) => {
  const p = bank(s.pool); assert.ok(p && p.pool, "thiếu đề ngẫu nhiên " + s.pool);
  s.from = p.pool.from; s.de1 = s.from[0]; s.de2 = s.from[1];
  assert.ok(s.from.length === 2 && s.from.every((id) => bank(id) && bank(id).file === s.file) && p.file === s.file, s.pool + ": from là hai đề cố định cùng file " + s.file);
  assert.deepEqual(BANKS.filter((b) => b.id.startsWith(s.m + "8-gk2-")).map((b) => b.id).sort(), [s.de1, s.de2, s.pool].sort(), s.m + ": kho gồm hai đề cố định và đề ngẫu nhiên");
  [s.de1, s.de2, s.pool].forEach((id) => { const b = bank(id); assert.ok(b.grade === 8 && b.subject === s.ten && b.minutes === 35, id + ": khối 8, môn " + s.ten + ", 35 phút"); });
  s.from.forEach((id) => assert.equal(bank(id).questions.length, bank(id).n, id + ": số câu bằng n của danh mục"));
  assert.equal(p.questions.length, bank(s.de1).n + bank(s.de2).n, s.pool + ": kho là câu của hai đề cố định, không có câu riêng");
  assert.ok(p.questions.every((q) => s.from.includes(q.src)), s.pool + ": câu nào cũng thuộc một đề cố định");
  assert.ok(p.n === bank(s.de1).n && p.n === bank(s.de2).n, s.pool + ": mỗi lần rút bằng số câu một đề cố định");
  s.kho = p.questions;
});
const kho = MON.flatMap((s) => s.kho);
{ // kì thi giữa học kì II lớp 8 gắn đủ sáu mã; phạm vi ghi Tin học, Công nghệ
  const ctxL = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../data/calendar-2026-2027.js"), "utf8"), ctxL);
  const ev = ctxL.window.ONTAP_SEED_EVENTS.find((e) => e.id === "gk2-l8");
  MON.forEach((s) => [s.de1, s.de2, s.pool].forEach((id) => assert.ok(ev.banks.includes(id), "gk2-l8 chưa gắn " + id)));
  assert.ok(/Tin học: Bài 12–14 \(/.test(ev.scope) && /Công nghệ: Bài 11–14 \(/.test(ev.scope), "phạm vi của gk2-l8 ghi Tin học: Bài 12–14, Công nghệ: Bài 11–14");
}

/* ---------- số, chữ, hình ---------- */
const val = (s) => +String(s).replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); // "1 450" → 1450, "0,8" → 0.8
// t có cụm s đứng thành từ riêng (“Na” không khớp “Nam”)
const coCum = (t, s) => { for (let i = t.indexOf(s); i >= 0; i = t.indexOf(s, i + 1)) if (!/[\p{L}\p{N}]/u.test(t[i - 1] || " ") && !/[\p{L}\p{N}]/u.test(t[i + s.length] || " ")) return true; return false; };
const close = (x, y, e = 1e-9) => Math.abs(x - y) < e;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (svg, name) => [...svg.matchAll(new RegExp(`<${name} [^>]*>`, "g"))].map((m) => attrs(m[0]));
const unEsc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const texts = (svg) => [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => Object.assign(attrs("<t " + m[1] + ">"), { t: unEsc(m[2]) }));
const num = (a, k) => +a[k];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const svgRong = (svg) => +attrs(svg.slice(0, svg.indexOf(">") + 1)).viewBox.split(" ")[2];
const daDoc = new Set(); // hình đã đọc lại bằng code
const coChu = (t) => assert.ok(+t["font-size"] >= 13, "chữ trong hình từ 13 trở lên: " + t.t);
const chuHinh = (svg) => (svg ? texts(svg).map((t) => t.t).join(" ") : ""); // chữ trong hình (dò lộ, so sách)
const rongChu = (t) => [...t].length * 7.7; // ước bề rộng dòng chữ cỡ 14

/* ---------- chương trình Scratch (tên khối như Hình 12.3, 13.4, 14.7 của sách Tin học 8) → danh sách khối { t, body?, els? } ----------
   Mỗi khối một hình chữ nhật bo góc cao 28 tô theo nhóm lệnh, một dòng chữ cỡ 14 cách lề trái 10; khối trong khối lặp, khối nếu lùi vào 18;
   cuối khối lặp, khối nếu có thanh đóng cao 10 không chữ; “nếu không thì” cùng cột với “nếu”; thân chữ C (hình chữ nhật không viền, rộng 17)
   nối từ ngay dưới khối lặp, khối nếu (hay “nếu không thì”) tới thanh dưới cùng cột (như tests/tin-congnghe9-ck2.js). */
const TEN = "[\\p{L}_][\\p{L}\\p{N}_]*";
const NHOM = [[/^khi bấm vào lá cờ xanh$/, "sun-soft"], [/^(di chuyển -?\d+ bước|xoay [↺↻] \d+ độ)$/, "acc-soft"], [/^hỏi “[^”]*” và đợi$/, "ioe-soft"],
  [new RegExp("^(đặt " + TEN + " thành .+|thay đổi " + TEN + " một lượng .+)$", "u"), "ok-soft"], [/^nói .+ trong \d+ giây$/, "moc-soft"],
  [/^(lặp lại \d+|lặp lại cho đến khi .+|nếu .+ thì|nếu không thì|đợi \d+ giây)$/, "bad-soft"]];
const KHOI_C = /^(lặp lại|nếu (?!không thì))/;
const docScratch = (svg) => {
  daDoc.add(svg);
  assert.ok(svgRong(svg) <= 320, "chương trình rộng không quá 320");
  const TX = texts(svg), R = tags(svg, "rect"), than = R.filter((r) => r.stroke === "none");
  TX.forEach(coChu);
  const hang = R.filter((r) => r.stroke !== "none").map((r) => {
    const x = num(r, "x"), y = num(r, "y"), w = num(r, "width"), h = num(r, "height"), chu = TX.filter((t) => +t.x > x && +t.x < x + w && +t.y > y && +t.y < y + h);
    assert.ok(chu.length <= 1, "mỗi khối một dòng chữ");
    const t = chu.length ? chu[0].t : null;
    if (t) {
      const g = NHOM.find(([re]) => re.test(t)); assert.ok(g, "khối lạ: " + t); assert.equal(r.fill, g[1], "màu của khối “" + t + "”");
      assert.ok(h === 28 && +chu[0].x === x + 10 && +chu[0].y === y + 19 && chu[0]["font-size"] === "14", "khối cao 28, chữ cỡ 14 cách lề 10: " + t);
      assert.ok(rongChu(t) + 10 <= w, `chữ “${t}” rộng quá khối`); assert.ok(x + w <= 316, "khối nằm trong khung: " + t);
    } else assert.ok(h === 10 && r.fill === "bad-soft", "khối không chữ là thanh đóng");
    return { x, y, h, t };
  }).sort((a, b) => a.y - b.y);
  hang.slice(1).forEach((h, i) => assert.ok(h.y >= hang[i].y + hang[i].h, "các khối không chồng lên nhau"));
  const coThan = hang.filter((h) => h.t && (KHOI_C.test(h.t) || h.t === "nếu không thì"));
  assert.equal(than.length, coThan.length, "mỗi khối lặp, khối nếu, “nếu không thì” có một thân chữ C");
  than.forEach((r) => {
    const x = num(r, "x") - 1, y1 = num(r, "y") + 3, y2 = y1 + num(r, "height") - 6;
    assert.ok(r.fill === "bad-soft" && num(r, "width") === 17, "thân chữ C cùng màu khối điều khiển, rộng 17");
    assert.ok(coThan.some((h) => h.x === x && h.y + h.h === y1), "thân chữ C bắt đầu ngay dưới khối lặp, khối nếu");
    assert.ok(hang.some((h) => h.x === x && h.y === y2 && (!h.t || h.t === "nếu không thì")), "thân chữ C kết thúc ở thanh dưới cùng cột");
  });
  assert.equal(TX.length, hang.filter((h) => h.t).length, "chữ nào cũng nằm trong một khối");
  const x0 = Math.min(...hang.map((h) => h.x));
  hang.forEach((h) => { h.d = (h.x - x0) / 18; assert.ok(Number.isInteger(h.d), "khối lùi vào bội của 18"); });
  let i = 0;
  const doc = (d) => {
    const list = [];
    while (i < hang.length && hang[i].d >= d) {
      const h = hang[i];
      assert.equal(h.d, d, "khối lùi vào sai chỗ: " + h.t);
      if (!h.t || h.t === "nếu không thì") break;
      i++;
      const b = { t: h.t };
      if (KHOI_C.test(h.t)) {
        b.body = doc(d + 1); assert.ok(b.body.length, "khối " + h.t + " có khối bên trong");
        if (hang[i] && hang[i].t === "nếu không thì") { assert.ok(/^nếu/.test(h.t), "“nếu không thì” đi sau khối nếu"); i++; b.els = doc(d + 1); assert.ok(b.els.length); }
        assert.ok(hang[i] && !hang[i].t && hang[i].d === d, "khối " + h.t + " có thanh đóng"); i++;
      }
      list.push(b);
    }
    return list;
  };
  const prog = doc(0);
  assert.equal(i, hang.length, "đọc hết các khối");
  assert.equal(prog[0].t, "khi bấm vào lá cờ xanh", "chương trình bắt đầu bằng khối khi bấm vào lá cờ xanh");
  return prog;
};

/* ---------- biểu thức Scratch viết bằng chữ: số, xâu “…”, tên biến (cả “trả lời”), ngoặc, + − * /, chia lấy dư, làm tròn, kết hợp, =, <, >,
   và, hoặc, không phải (thứ tự ưu tiên: không phải, làm tròn, kết hợp → nhân, chia, chia lấy dư → cộng, trừ → so sánh → không phải → và → hoặc) ---------- */
const TU_KHOA = ["chia lấy dư", "làm tròn", "kết hợp", "không phải", "trả lời", "hoặc", "và"];
const tachTu = (s) => {
  const ra = []; let i = 0;
  while (i < s.length) {
    const c = s[i], sau = s.slice(i);
    if (c === " ") { i++; continue; }
    if ("()+*/=<>".includes(c)) { ra.push({ k: "op", v: c }); i++; continue; }
    if (c === "“") { const j = s.indexOf("”", i); assert.ok(j > i, "xâu chưa đóng: " + s); ra.push({ k: "str", v: s.slice(i + 1, j) }); i = j + 1; continue; }
    if (c === "-" || c === "−") {
      const prev = ra[ra.length - 1], m = /^[-−](\d+(?:\.\d+)?)/.exec(sau);
      if (m && (!prev || prev.k === "kw" || (prev.k === "op" && prev.v !== ")"))) { ra.push({ k: "num", v: -m[1] }); i += m[0].length; continue; }
      ra.push({ k: "op", v: "-" }); i++; continue;
    }
    const so = /^\d+(?:\.\d+)?/.exec(sau); if (so) { ra.push({ k: "num", v: +so[0] }); i += so[0].length; continue; }
    const kw = TU_KHOA.find((w) => sau.startsWith(w) && !/[\p{L}\p{N}_]/u.test(s[i + w.length] || ""));
    if (kw) { ra.push(kw === "trả lời" ? { k: "id", v: kw } : { k: "kw", v: kw }); i += kw.length; continue; }
    const t = new RegExp("^" + TEN, "u").exec(sau); assert.ok(t, "không đọc được biểu thức: " + s);
    ra.push({ k: "id", v: t[0] }); i += t[0].length;
  }
  return ra;
};
const docBT = (s) => {
  const tk = tachTu(s); let p = 0;
  const an = (k, v) => { const t = tk[p]; if (t && t.k === k && (v === undefined || t.v === v)) { p++; return t; } return null; };
  const atom = () => {
    let t;
    if ((t = an("num"))) return { k: "num", v: t.v };
    if ((t = an("str"))) return { k: "str", v: t.v };
    if ((t = an("id"))) return { k: "id", v: t.v };
    if (an("op", "(")) { const e = hoac(); assert.ok(an("op", ")"), `biểu thức “${s}”: thiếu ngoặc đóng`); return e; }
    return assert.fail(`biểu thức “${s}”: thiếu toán hạng`);
  };
  const mot = () => (an("kw", "làm tròn") ? { k: "round", a: mot() } : an("kw", "kết hợp") ? { k: "join", a: atom(), b: atom() } : atom());
  const nhan = () => { let e = mot(); for (;;) { const t = tk[p]; if (t && ((t.k === "op" && "*/".includes(t.v)) || (t.k === "kw" && t.v === "chia lấy dư"))) { p++; e = { k: "bin", o: t.v, a: e, b: mot() }; } else return e; } };
  const cong = () => { let e = nhan(); for (;;) { const t = tk[p]; if (t && t.k === "op" && "+-".includes(t.v)) { p++; e = { k: "bin", o: t.v, a: e, b: nhan() }; } else return e; } };
  const soSanh = () => { const e = cong(), t = tk[p]; if (t && t.k === "op" && "=<>".includes(t.v)) { p++; return { k: "bin", o: t.v, a: e, b: cong() }; } return e; };
  const khong = () => (an("kw", "không phải") ? { k: "not", a: khong() } : soSanh());
  const va = () => { let e = khong(); while (an("kw", "và")) e = { k: "and", a: e, b: khong() }; return e; };
  const hoac = () => { let e = va(); while (an("kw", "hoặc")) e = { k: "or", a: e, b: va() }; return e; };
  const e = hoac();
  assert.equal(p, tk.length, `biểu thức “${s}”: thừa “${tk.slice(p).map((t) => t.v).join(" ")}”`);
  return e;
};
const laSo = (v) => (typeof v === "boolean" ? NaN : typeof v === "number" ? v : String(v).trim() === "" ? 0 : Number(v));
const laDung = (v) => { assert.equal(typeof v, "boolean", "điều kiện phải là một giá trị lôgic"); return v; };
const tinhBT = (e, env) => {
  switch (e.k) {
    case "num": case "str": return e.v;
    case "id": assert.ok(e.v in env, "biến chưa có giá trị: " + e.v); return env[e.v];
    case "round": return Math.round(laSo(tinhBT(e.a, env)));
    case "join": return String(tinhBT(e.a, env)) + String(tinhBT(e.b, env));
    case "not": return !laDung(tinhBT(e.a, env));
    case "and": return laDung(tinhBT(e.a, env)) && laDung(tinhBT(e.b, env));
    case "or": return laDung(tinhBT(e.a, env)) || laDung(tinhBT(e.b, env));
    default: {
      const a = tinhBT(e.a, env), b = tinhBT(e.b, env), x = laSo(a), y = laSo(b);
      if ("=<>".includes(e.o)) {
        const so = !isNaN(x) && !isNaN(y), u = so ? x : String(a).toLowerCase(), w = so ? y : String(b).toLowerCase();
        return e.o === "=" ? u === w : e.o === "<" ? u < w : u > w;
      }
      assert.ok(!isNaN(x) && !isNaN(y), "phép tính trên dữ liệu không phải số");
      return e.o === "+" ? x + y : e.o === "-" ? x - y : e.o === "*" ? x * y : e.o === "/" ? x / y : ((x % y) + y) % y;
    }
  }
};
const tinh = (s, env = {}) => tinhBT(docBT(s), env);
const kieu = (v) => (typeof v === "boolean" ? "lôgic" : typeof v === "number" ? "số" : "xâu kí tự");

/* chạy chương trình: vao là các giá trị gõ vào lần lượt (lưu ở trả lời như xâu kí tự; số gõ vào phải dùng hết); trả { noi: các giá trị nói (xâu),
   vet: các việc nói, đi, đợi theo thứ tự, hoi: số lần hỏi (cả lần hỏi khi đã hết số gõ vào), env, duong: các điểm nhân vật đi qua, huong, lapMai
   (quá 20 000 bước), thieuVao (chương trình còn hỏi khi đã hết số gõ vào thì dừng ở đó) }. chay: chạy hết, không lặp mãi, không thiếu số gõ vào. */
const chayScratch = (prog, vao = []) => {
  const env = {}, noi = [], vet = [], q = vao.map(String), duong = [[0, 0]], DUNG = {}, HET = {};
  let tra = "", buoc = 0, hoi = 0, x = 0, y = 0, huong = 90;
  const gt = (s) => tinh(s, Object.assign({ "trả lời": tra }, env));
  const run = (list) => list.forEach((b) => {
    if (++buoc > 20000) throw DUNG;
    let m;
    if (/^khi bấm vào lá cờ xanh$/.test(b.t)) return;
    if (/^hỏi “[^”]*” và đợi$/.test(b.t)) { hoi++; if (!q.length) throw HET; tra = q.shift(); return; }
    if ((m = new RegExp("^đặt (" + TEN + ") thành (.+)$", "u").exec(b.t))) { env[m[1]] = gt(m[2]); return; }
    if ((m = new RegExp("^thay đổi (" + TEN + ") một lượng (.+)$", "u").exec(b.t))) { assert.ok(m[1] in env, "biến chưa có giá trị: " + m[1]); env[m[1]] = laSo(env[m[1]]) + laSo(gt(m[2])); return; }
    if ((m = /^nói (.+) trong (\d+) giây$/.exec(b.t))) { const v = String(gt(m[1])); noi.push(v); vet.push("nói " + v); return; }
    if ((m = /^đợi (\d+) giây$/.exec(b.t))) { vet.push("đợi " + m[1]); return; }
    if ((m = /^di chuyển (-?\d+) bước$/.exec(b.t))) { const r = (huong * Math.PI) / 180; x += +m[1] * Math.sin(r); y += +m[1] * Math.cos(r); duong.push([x, y]); vet.push("đi " + m[1]); return; }
    if ((m = /^xoay ([↺↻]) (\d+) độ$/.exec(b.t))) { huong += (m[1] === "↻" ? 1 : -1) * +m[2]; vet.push("xoay " + m[1] + " " + m[2]); return; }
    if ((m = /^lặp lại (\d+)$/.exec(b.t))) { for (let k = 0; k < +m[1]; k++) run(b.body); return; }
    if ((m = /^lặp lại cho đến khi (.+)$/.exec(b.t))) { while (!laDung(gt(m[1]))) { if (++buoc > 20000) throw DUNG; run(b.body); } return; }
    if ((m = /^nếu (.+) thì$/.exec(b.t))) { if (laDung(gt(m[1]))) run(b.body); else if (b.els) run(b.els); return; }
    assert.fail("khối chưa chạy được: " + b.t);
  });
  let lapMai = false, thieuVao = false;
  try { run(prog); } catch (e) { if (e === DUNG) lapMai = true; else if (e === HET) thieuVao = true; else throw e; }
  assert.equal(q.length, 0, "còn số gõ vào chưa dùng: " + q.join(", "));
  return { noi, vet, hoi, env, duong, huong, lapMai, thieuVao };
};
const chay = (prog, vao) => { const r = chayScratch(prog, vao); assert.ok(!r.lapMai && !r.thieuVao, "chương trình chạy hết với các số gõ vào"); return r; };
// chương trình viết bằng mảng như nháp: chữ của một khối, hoặc [khối lặp/khối nếu, [bên trong], [phần nếu không thì]?]
const khoiTu = (list) => list.map((it) => (typeof it === "string" ? { t: it } : Object.assign({ t: it[0], body: khoiTu(it[1]) }, it[2] ? { els: khoiTu(it[2]) } : {})));
const CO = "khi bấm vào lá cờ xanh";
// đường đi của nhân vật: gộp các đoạn liền nhau cùng hướng; trả { kin (về chỗ xuất phát), canh: [độ dài], goc: [góc quay giữa hai cạnh] }
const daGiac = (duong) => {
  const doan = duong.slice(1).map((p, i) => [p[0] - duong[i][0], p[1] - duong[i][1]]).filter(([a, b]) => Math.hypot(a, b) > 1e-9);
  const gop = [];
  doan.forEach((v) => { const t = gop[gop.length - 1]; if (t && Math.abs(t[0] * v[1] - t[1] * v[0]) < 1e-6 && t[0] * v[0] + t[1] * v[1] > 0) { t[0] += v[0]; t[1] += v[1]; } else gop.push(v.slice()); });
  const cuoi = duong[duong.length - 1], kin = close(cuoi[0], 0, 1e-6) && close(cuoi[1], 0, 1e-6);
  const goc = gop.map((v, i) => { const w = gop[(i + 1) % gop.length]; return Math.round((Math.acos(Math.max(-1, Math.min(1, (v[0] * w[0] + v[1] * w[1]) / Math.hypot(...v) / Math.hypot(...w)))) * 180) / Math.PI); });
  return { kin, canh: gop.map((v) => Math.round(Math.hypot(...v) * 1e6) / 1e6), goc };
};

/* ---------- sơ đồ mạch điện (kí hiệu của Bảng 14.1, Công nghệ 8; quy ước vẽ như tests/tin-congnghe9-gk2.js): nguồn là dây pha A và dây trung tính
   O (chữ đậm ngay trên đầu dây, có nét gạch chéo ở đầu dây); công tắc hai cực, đèn sợi đốt là vòng tròn bán kính 12 tô surface viền ink nét 2,
   công tắc có hai chấm và lưỡi gạt vẽ ở trạng thái ngắt, đèn có dấu nhân; cầu chì là hình chữ nhật 24 × 10 (hay 10 × 24) có nét mảnh xuyên dọc;
   dây dẫn nét 2 tô ink, chỉ nằm ngang hay thẳng đứng, không xuyên qua kí hiệu, không có hai dây chéo nhau; chấm tròn đậm đúng ở chỗ nối của từ ba
   dây; tên phần tử (K, K1…, Đ1…, CC, CC1…) là chữ gần tâm kí hiệu nhất. Trả về { tb: [{ loai, ten, nut: [nút, nút] }], A, O }. ---------- */
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const keyP = (p) => p[0] + "," + p[1];
const same = (p, q) => close(p[0], q[0], 1e-6) && close(p[1], q[1], 1e-6);
const trongDoan = (p, [a, b]) => (a[0] === b[0] ? close(p[0], a[0], 1e-6) && p[1] > Math.min(a[1], b[1]) + 1e-6 && p[1] < Math.max(a[1], b[1]) - 1e-6
  : close(p[1], a[1], 1e-6) && p[0] > Math.min(a[0], b[0]) + 1e-6 && p[0] < Math.max(a[0], b[0]) - 1e-6);
const TEN_TB = { K: "congTac", "Đ": "den", CC: "cauChi" };
const docMach = (svg) => {
  daDoc.add(svg);
  assert.ok(svgRong(svg) <= 320, "sơ đồ rộng không quá 320");
  const LN = tags(svg, "line"), CI = tags(svg, "circle"), RE = tags(svg, "rect"), TX = texts(svg);
  TX.forEach(coChu);
  const tb = [], trongTron = (p, c) => dist(p, c) <= 12 + 0.05;
  CI.filter((c) => c.r === "12").forEach((c) => {
    assert.ok(c.fill === "surface" && c.stroke === "ink" && c["stroke-width"] === "2", "vòng tròn kí hiệu tô surface, viền ink nét 2");
    const tam = [+c.cx, +c.cy], nho = CI.filter((d) => d !== c && dist([+d.cx, +d.cy], tam) < 10);
    const net = LN.filter((l) => l["stroke-width"] === "1.5" && trongTron([+l.x1, +l.y1], tam) && trongTron([+l.x2, +l.y2], tam));
    const cham = nho.filter((d) => d.r === "2" && d.fill === "ink");
    let loai;
    if (cham.length === 2 && net.length === 1 && nho.length === 2) {
      const l = net[0], a = [+l.x1, +l.y1], b = [+l.x2, +l.y2], ch = cham.map((d) => [+d.cx, +d.cy]);
      assert.ok(close(ch[0][1], ch[1][1]) && Math.abs(ch[0][0] - ch[1][0]) >= 8, "hai chấm của công tắc nằm ngang");
      assert.ok(ch.some((p) => same(p, a)) && !ch.some((p) => dist(p, b) < 3), "công tắc vẽ ở trạng thái ngắt: lưỡi gạt đi từ một chấm, không chạm chấm kia");
      loai = "congTac";
    } else if (!nho.length && net.length === 2) {
      net.forEach((l) => assert.ok(close(dist([+l.x1, +l.y1], tam), 12, 0.05) && close(dist([+l.x2, +l.y2], tam), 12, 0.05) && close((+l.x1 + +l.x2) / 2, tam[0], 1e-6) && close((+l.y1 + +l.y2) / 2, tam[1], 1e-6), "dấu nhân của đèn: hai nét chéo qua tâm"));
      loai = "den";
    } else assert.fail("vòng tròn không rõ là kí hiệu nào");
    tb.push({ loai, tam, hop: [tam[0] - 12, tam[1] - 12, tam[0] + 12, tam[1] + 12] });
  });
  RE.forEach((r) => {
    const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => num(r, k)), doc = h > w, tam = [x + w / 2, y + h / 2];
    assert.ok(r.fill === "surface" && r.stroke === "ink" && ((w === 10 && h === 24) || (w === 24 && h === 10)), "hình chữ nhật là cầu chì 10 × 24");
    const giua = LN.filter((l) => l["stroke-width"] === "1" && (doc ? +l.x1 === tam[0] && +l.x2 === tam[0] && +l.y1 === y && +l.y2 === y + h : +l.y1 === tam[1] && +l.y2 === tam[1] && +l.x1 === x && +l.x2 === x + w));
    assert.equal(giua.length, 1, "cầu chì có nét mảnh xuyên qua theo chiều dài");
    tb.push({ loai: "cauChi", tam, hop: [x, y, x + w, y + h], dau: doc ? [[tam[0], y], [tam[0], y + h]] : [[x, tam[1]], [x + w, tam[1]]] });
  });
  const trongHop = (p, h, e = 1e-6) => p[0] >= h[0] - e && p[0] <= h[2] + e && p[1] >= h[1] - e && p[1] <= h[3] + e;
  const day = [], gach = [];
  LN.forEach((l) => {
    const a = [+l.x1, +l.y1], b = [+l.x2, +l.y2];
    if (l["stroke-width"] !== "2") { assert.ok(tb.some((t) => trongHop(a, t.hop) && trongHop(b, t.hop)), "nét mảnh chỉ nằm trong kí hiệu"); return; }
    assert.equal(l.stroke, "ink", "dây tô ink");
    if (a[0] === b[0] || a[1] === b[1]) { assert.ok(!same(a, b), "dây có độ dài"); day.push([a, b]); } else gach.push([a, b]);
  });
  day.forEach(([a, b]) => tb.forEach((t) => { for (let k = 1; k < 40; k++) { const p = [a[0] + ((b[0] - a[0]) * k) / 40, a[1] + ((b[1] - a[1]) * k) / 40]; assert.ok(!trongHop(p, [t.hop[0] + 0.5, t.hop[1] + 0.5, t.hop[2] - 0.5, t.hop[3] - 0.5], 0), "dây xuyên qua kí hiệu"); } }));
  day.forEach((d) => day.forEach((e) => { if (d[0][1] === d[1][1] && e[0][0] === e[1][0]) { const p = [e[0][0], d[0][1]]; assert.ok(!(trongDoan(p, d) && trongDoan(p, e)), "hai dây chéo nhau: " + keyP(p)); } }));
  const dauDay = day.flat();
  tb.forEach((t) => {
    t.dau = t.loai === "cauChi" ? t.dau : dauDay.filter((p) => close(dist(p, t.tam), 12, 1e-6));
    if (t.loai !== "cauChi") assert.ok(t.dau.length === 2 && t.dau.every((p) => close(p[1], t.tam[1])), "kí hiệu có đúng hai đầu nối ở hai bên");
    t.dau.forEach((p) => assert.equal(dauDay.filter((q) => same(p, q)).length, 1, "mỗi đầu nối của kí hiệu có đúng một dây"));
  });
  const nguon = {};
  TX.filter((t) => t["font-weight"] === "700" && /^[AO]$/.test(t.t)).forEach((t) => {
    const p = [+t.x, +t.y + 10];
    assert.equal(dauDay.filter((q) => same(p, q)).length, 1, "đầu dây nguồn " + t.t + " ngay dưới chữ");
    assert.equal(gach.filter(([a, b]) => dist([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p) < 2.5).length, 1, "đầu dây nguồn " + t.t + " có nét gạch chéo");
    assert.ok(!(t.t in nguon), "mỗi nguồn một chữ"); nguon[t.t] = p;
  });
  assert.deepEqual(Object.keys(nguon).sort(), ["A", "O"], "sơ đồ có nguồn A và O");
  assert.equal(gach.length, 2, "chỉ hai nét gạch chéo ở đầu dây nguồn");
  const cha = new Map(), f = (k) => { while (cha.has(k) && cha.get(k) !== k) k = cha.get(k); return k; }, u = (a, b) => { a = f(a); b = f(b); if (a !== b) cha.set(a, b); };
  day.forEach(([a, b]) => u(keyP(a), keyP(b)));
  dauDay.forEach((p) => day.forEach((d) => { if (trongDoan(p, d)) u(keyP(p), keyP(d[0])); }));
  const dauTB = tb.flatMap((t) => t.dau).concat(Object.values(nguon));
  const bac = (p) => dauDay.filter((q) => same(p, q)).length + dauTB.filter((q) => same(p, q)).length + 2 * day.filter((d) => trongDoan(p, d)).length;
  const cham = CI.filter((c) => c.r === "3" && c.fill === "ink").map((c) => [+c.cx, +c.cy]);
  [...new Set(dauDay.map(keyP))].map((k) => k.split(",").map(Number)).forEach((p) => {
    assert.ok(bac(p) >= 2, "dây bỏ lửng ở " + keyP(p));
    assert.equal(cham.some((c) => same(c, p)), bac(p) >= 3, "chấm tròn đậm đúng ở chỗ nối của từ ba dây: " + keyP(p));
  });
  cham.forEach((c) => assert.ok(dauDay.some((p) => same(p, c)), "chấm tròn đậm ở đầu dây"));
  // tên phần tử: chữ cỡ 13 gần tâm kí hiệu nhất (không quá 24, kí hiệu gần thứ hai xa hơn ít nhất 6), đúng loại theo chữ đầu
  TX.filter((t) => t["font-weight"] !== "700").forEach((t) => {
    const m = /^(K|Đ|CC)(\d?)$/.exec(t.t); assert.ok(m, "chữ lạ trong sơ đồ: " + t.t);
    const g = tb.map((x) => [dist([+t.x, +t.y - 5], x.tam), x]).sort((a, b) => a[0] - b[0]);
    assert.ok(g[0][0] < 24 && (!g[1] || g[1][0] > g[0][0] + 6), "tên " + t.t + " ở ngay cạnh một kí hiệu");
    assert.equal(g[0][1].loai, TEN_TB[m[1]], "tên " + t.t + " đúng loại kí hiệu");
    assert.ok(!g[0][1].ten, "mỗi kí hiệu một tên"); g[0][1].ten = t.t;
  });
  tb.forEach((t) => assert.ok(t.ten, "kí hiệu chưa có tên"));
  assert.equal(new Set(tb.map((t) => t.ten)).size, tb.length, "tên phần tử không trùng");
  tb.forEach((t) => { t.nut = t.dau.map((p) => f(keyP(p))); assert.notEqual(t.nut[0], t.nut[1], "phần tử " + t.ten + " bị nối tắt"); });
  return { tb, A: f(keyP(nguon.A)), O: f(keyP(nguon.O)) };
};
const tbCua = (sd, ten) => { const t = sd.tb.find((x) => x.ten === ten); assert.ok(t, "sơ đồ không có " + ten); return t; };
const congTac = (sd) => sd.tb.filter((t) => t.loai === "congTac").map((t) => t.ten);
const denCua = (sd) => sd.tb.filter((t) => t.loai === "den").map((t) => t.ten);
/* đèn nào sáng khi đóng các công tắc dong, cầu chì dut bị đứt, bóng đèn thao bị tháo (đèn mắc nối tiếp: dòng điện đi qua đèn này mới tới đèn kia).
   Dây, công tắc đóng, cầu chì còn tốt nối thẳng hai đầu; đèn còn bóng cũng dẫn điện. Một đèn sáng khi có đường đi từ A tới một đầu, từ đầu kia tới O
   mà không đi qua chính đèn đó, và hai đầu đèn không bị nối thẳng với nhau. Báo lỗi nếu A nối thẳng với O (chập mạch). */
const sang = (sd, { dong = [], dut = [], thao = [] } = {}) => {
  const thang = sd.tb.filter((t) => (t.loai === "congTac" && dong.includes(t.ten)) || (t.loai === "cauChi" && !dut.includes(t.ten)));
  const den = sd.tb.filter((t) => t.loai === "den" && !thao.includes(t.ten));
  const noi = (canh, bo) => { const cha = new Map(), f = (k) => { while (cha.has(k) && cha.get(k) !== k) k = cha.get(k); return k; };
    canh.filter((t) => t !== bo).forEach((t) => { const a = f(t.nut[0]), b = f(t.nut[1]); if (a !== b) cha.set(a, b); }); return f; };
  const z = noi(thang);
  assert.notEqual(z(sd.A), z(sd.O), "chập mạch giữa A và O");
  return new Set(den.filter((d) => { const g = noi(thang.concat(den), d), [a, b] = d.nut;
    return z(a) !== z(b) && ((g(sd.A) === g(a) && g(b) === g(sd.O)) || (g(sd.A) === g(b) && g(a) === g(sd.O))); }).map((d) => d.ten));
};
const moiCach = (ds) => ds.reduce((a, x) => a.concat(a.map((s) => s.concat([x]))), [[]]); // mọi tập con
const cungTap = (a, b) => a.size === b.length && b.every((x) => a.has(x));

/* ---------- kí hiệu đèn huỳnh quang (Bảng 14.1): hình chữ nhật có hai đường chéo nối các góc đối nhau, hai dây nối vào giữa hai cạnh ngắn ---------- */
const docHuynhQuang = (svg) => {
  daDoc.add(svg);
  const RE = tags(svg, "rect"), LN = tags(svg, "line");
  assert.equal(RE.length, 1, "kí hiệu có một hình chữ nhật");
  const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => num(RE[0], k));
  assert.ok(w > 2 * h, "hình chữ nhật nằm dài");
  const cheo = LN.filter((l) => l["stroke-width"] === "1.5"), day = LN.filter((l) => l["stroke-width"] === "2");
  const goc = [[x, y], [x + w, y + h], [x, y + h], [x + w, y]];
  assert.ok(cheo.length === 2 && cheo.every((l) => goc.some((g) => same(g, [+l.x1, +l.y1])) && goc.some((g) => same(g, [+l.x2, +l.y2])) && close((+l.x1 + +l.x2) / 2, x + w / 2) && close((+l.y1 + +l.y2) / 2, y + h / 2)), "hai đường chéo nối các góc đối nhau");
  assert.ok(day.length === 2 && day.every((l) => +l.y1 === y + h / 2 && +l.y2 === y + h / 2) && day.some((l) => +l.x2 === x) && day.some((l) => +l.x1 === x + w), "hai dây nối vào giữa hai cạnh ngắn");
  return "Đèn huỳnh quang";
};
/* ---------- các việc theo thứ tự từ trên xuống: mỗi việc một khung bo góc có một dòng chữ ở giữa, mũi tên (đoạn thẳng và đầu tam giác) chỉ xuống
   từ giữa cạnh dưới khung trên tới giữa cạnh trên khung dưới ---------- */
const docBuoc = (svg) => {
  daDoc.add(svg);
  const RE = tags(svg, "rect").map((r) => ["x", "y", "width", "height"].map((k) => num(r, k))).sort((a, b) => a[1] - b[1]), TX = texts(svg);
  TX.forEach(coChu);
  const chu = RE.map(([x, y, w, h]) => { const t = TX.filter((t) => +t.x === x + w / 2 && +t.y > y && +t.y < y + h); assert.equal(t.length, 1, "mỗi khung một dòng chữ ở giữa");
    assert.ok(rongChu(t[0].t) <= w - 10, "chữ vừa khung: " + t[0].t); return t[0].t; });
  assert.equal(TX.length, RE.length, "chữ nào cũng nằm trong một khung");
  const LN = tags(svg, "line"), PO = tags(svg, "polygon");
  RE.slice(1).forEach((b, i) => {
    const a = RE[i], cx = a[0] + a[2] / 2;
    assert.ok(LN.some((l) => +l.x1 === cx && +l.x2 === cx && +l.y1 === a[1] + a[3]) && PO.some((p) => pts(p.points).some((q) => same(q, [cx, b[1]]))), "mũi tên từ khung " + (i + 1) + " xuống khung " + (i + 2));
  });
  assert.equal(PO.length, RE.length - 1, "mỗi hai khung liền nhau một mũi tên");
  return chu;
};

/* ---------- bảng ghi trong script (theo sách Công nghệ 8, viết bằng lời khác) ---------- */
// tr. 61: ba nhóm nguyên nhân chính gây tai nạn điện; tình huống của câu nối → nhóm
const BA_NHOM = ["Tiếp xúc với vật mang điện", "Đến quá gần lưới điện cao áp", "Đến gần dây dẫn có điện rơi xuống đất"];
const TINH_HUONG = { "Dùng que sắt chọc vào lỗ ổ cắm": BA_NHOM[0], "Câu cá ngay dưới đường dây 110 kV": BA_NHOM[1], "Chạy tới nhặt quả bóng nằm cạnh một sợi cáp đứt trên bãi cỏ": BA_NHOM[2] };
// tr. 64: việc khi sửa chữa điện (cắt nguồn điện và treo biển trước khi sửa; dùng đúng trang bị bảo hộ; không đóng điện khi đang sửa)
const VIEC_SUA = { "Ngắt cầu dao của mạch có ổ cắm đó rồi mới tháo ổ cắm ra.": true, "Đi chân trần cho khỏi trơn trượt khi đứng sửa.": false,
  "Sửa xong, lắp lại mặt ổ cắm cẩn thận rồi mới đóng cầu dao.": true, "Nhờ người nhà bật, tắt cầu dao liên tục để thử trong lúc đang sửa.": false };
// tr. 69: một người cứu: 15 lần xoa bóp tim rồi 2 lần thổi ngạt; hai người cứu: tỉ lệ 5 : 1
const MOT_NGUOI = [15, 2], HAI_NGUOI = [5, 1];
// tr. 68–69: nạn nhân ngất, không thở thì xoa bóp tim ngoài lồng ngực kết hợp hô hấp nhân tạo cho tới khi thở được, tỉnh lại; rồi đưa đến cơ sở y tế
const BUOC_NGAT = ["Kiểm tra: nạn nhân ngất, không thở", "Xoa bóp tim ngoài lồng ngực kết hợp hà hơi thổi ngạt", "Nạn nhân thở được, tỉnh lại", "Đưa nạn nhân đến cơ sở y tế gần nhất"];
// tr. 62, Bảng 11.1: khoảng cách bảo vệ an toàn theo chiều rộng (m) — chỉ dùng để xét các ý so sánh, không ghi số đo vào câu hỏi
const KHOANG_CACH = [[22, "bọc", 1], [22, "trần", 2], [35, "bọc", 1.5], [35, "trần", 3], [110, "trần", 4], [220, "trần", 6], [500, "trần", 7]];
const kc = (kv, loai) => Math.max(...KHOANG_CACH.filter((r) => r[0] === kv && (!loai || r[1] === loai)).map((r) => r[2]));
const yBang = (s) => {
  let m;
  if ((m = /^Đường dây (\d+) kV cần khoảng cách an toàn lớn hơn đường dây (\d+) kV\.$/.exec(s))) return kc(+m[1]) > kc(+m[2]);
  if ((m = /^Cùng điện áp (\d+) kV, dây bọc cần khoảng cách an toàn lớn hơn dây trần\.$/.exec(s))) return kc(+m[1], "bọc") > kc(+m[1], "trần");
  if ((m = /^Đường dây (bọc|trần) đến (\d+) kV có khoảng cách an toàn nhỏ nhất trong bảng\.$/.exec(s))) return kc(+m[2], m[1]) === Math.min(...KHOANG_CACH.map((r) => r[2]));
  if (/^Điện áp càng cao thì người được phép đứng càng gần đường dây\.$/.test(s)) { const kv = [...new Set(KHOANG_CACH.map((r) => r[0]))]; return kv.slice(1).every((v, i) => kc(v) < kc(kv[i])); }
  return assert.fail("ý lạ về bảng khoảng cách: " + s);
};

/* ---------- thuật toán tả bằng lời → khối Scratch (để chạy thử) ---------- */
// “Lặp lại 2 lần: đi 120 bước, quay trái 90 độ, …”
const thuatToanDi = (s) => {
  const m = /^Lặp lại (\d+) lần: (.+)$/.exec(s); assert.ok(m, "thuật toán lạ: " + s);
  return [CO, ["lặp lại " + m[1], m[2].split(", ").map((v) => { let k; if ((k = /^đi (\d+) bước$/.exec(v))) return "di chuyển " + k[1] + " bước"; if ((k = /^quay trái (\d+) độ$/.exec(v))) return "xoay ↺ " + k[1] + " độ"; return assert.fail("bước lạ: " + v); })]];
};
// “Nói «…»; lặp lại 4 lần các việc: đi 50 bước rồi dừng 1 giây; …” → các việc nói, đi, đợi theo thứ tự
const vetLoi = (s) => s.split("; ").flatMap((p) => {
  const m = /^[Ll]ặp lại (\d+) lần (?:các việc: |việc )(.+)$/.exec(p);
  const viec = (v) => { let k; if ((k = /^[Nn]ói «(.+)»$/.exec(v))) return "nói " + k[1]; if ((k = /^đi (\d+) bước(?: một mạch)?$/.exec(v))) return "đi " + k[1]; if ((k = /^dừng (\d+) giây$/.exec(v))) return "đợi " + k[1]; return assert.fail("việc lạ: " + v); };
  const ds = (m ? m[2] : p).split(/, | rồi /).map(viec);
  return m ? [].concat(...Array(+m[1]).fill(ds)) : ds;
});
// “đặt k thành 2; lặp lại 10 lần: nói k, thay đổi k một lượng 2”
const cachGhep = (s) => {
  const m = /^(.+); lặp lại (\d+) lần: (.+)$/.exec(s); assert.ok(m, "cách ghép lạ: " + s);
  const khoi = (v) => (/^nói /.test(v) ? v + " trong 1 giây" : v);
  return [CO, ...m[1].split("; ").map(khoi), ["lặp lại " + m[2], m[3].split(", ").map(khoi)]];
};

/* ---------- các câu cần tính ----------
   id: đề chứa câu; has: đoạn chữ của đề; right(q): đáp án tính bằng code (so với ans, o[0], a của câu đúng/sai 4 ý, o của câu sắp xếp, r theo l). */
const lc = (q, f) => { const m = q.o.filter(f); assert.equal(m.length, 1, "đúng một lựa chọn khớp: " + q.q.slice(0, 50)); return m[0]; };
const soCua = (re, s) => { const m = re.exec(s); assert.ok(m, "không đọc được số liệu: " + re); return m.slice(1).map(val); };
const yTraLai = (s) => { const m = /^(.+) trả lại (.+)\.$/.exec(s); assert.ok(m, "ý lạ: " + s); const v = tinh(m[1]), w = m[2]; return String(v) === w; };
const CHECKS = [
  /* Tin học, Đề 1 */
  { id: T.de1, has: "Bạn Duy muốn nhân vật đi theo đường là một hình chữ nhật", right: (q) => {
    const [d, r] = soCua(/hình chữ nhật dài (\d+) bước, rộng (\d+) bước/, q.q);
    return lc(q, (o) => { const g = daGiac(chay(khoiTu(thuatToanDi(o))).duong); return g.kin && g.canh.length === 4 && g.goc.every((x) => x === 90) && g.canh.every((c, i) => c === (i % 2 ? r : d)); }); } },
  { id: T.de1, has: "đi theo một hình bát giác đều", right: (q) => {
    const P = docScratch(q.svg), r = chay(P), g = daGiac(r.duong), [tong] = soCua(/tổng quãng đường đi là (\d+) bước/, q.q);
    assert.ok(g.kin && g.canh.length === 8 && g.canh.every((c) => c === g.canh[0]), "chương trình đi theo hình 8 cạnh đều");
    const moi = tong / 8, r2 = chay(khoiTu([CO, ["lặp lại 8", ["di chuyển " + moi + " bước", "xoay ↺ 45 độ"]]]));
    assert.ok(daGiac(r2.duong).kin && close(sum(daGiac(r2.duong).canh), tong), "sửa xong vẫn khép kín, đủ quãng đường"); return moi; } },
  { id: T.de1, has: "đi theo đường là một hình 9 cạnh đều", right: (q) => {
    const [n, b] = soCua(/lặp lại (\d+) lần việc di chuyển (\d+) bước rồi xoay ↺ một góc/, q.q), goc = 360 / n;
    assert.ok(daGiac(chay(khoiTu([CO, ["lặp lại " + n, ["di chuyển " + b + " bước", "xoay ↺ " + goc + " độ"]]])).duong).kin, "về chỗ xuất phát"); return goc; } },
  { id: T.de1, has: "giá trị trả lại của biểu thức trong Scratch", right: (q) => q.o.map(yTraLai) },
  { id: T.de1, has: "Ô C2 có công thức =A2&B2", right: (q) => { const a = /ô A2 ghi (\S+)/.exec(q.q)[1], [b] = soCua(/ô B2 ghi số (\d+)/, q.q); return a + b + ", " + kieu(a + b); } },
  { id: T.de1, has: "Mỗi hộp xếp đủ 12 chiếc bút chì", right: (q) => { const [g] = soCua(/Bạn gõ (\d+)\./, q.q), r = chay(docScratch(q.svg), [g]); assert.ok(!r.lapMai && r.noi.length === 1); return +r.noi[0]; } },
  { id: T.de1, has: "n là biến lưu số bạn gõ", right: (q) => {
    const P = docScratch(q.svg), y = (s) => { let m;
      if ((m = /^Gõ (\d+) thì chương trình nhận số đó ngay, không hỏi lại\.$/.exec(s)) || (m = /^Gõ (\d+) thì chương trình không hỏi lại lần nào\.$/.exec(s))) { const r = chayScratch(P, [m[1]]); return r.hoi === 1 && !r.thieuVao; }
      if ((m = /^Gõ lần lượt ([\d, ]+) thì cuối cùng nhân vật nói (\d+)\.$/.exec(s))) { const r = chay(P, m[1].split(", ")); return r.noi[r.noi.length - 1] === m[2]; }
      if ((m = /^Gõ lần lượt ([\d, ]+) thì chương trình hỏi tất cả (\d+) lần\.$/.exec(s))) return chay(P, m[1].split(", ")).hoi === +m[2];
      return assert.fail("ý lạ: " + s); };
    return q.o.map(y); } },
  { id: T.de1, has: "bạn lần lượt gõ 54, 63, 56", right: (q) => { const r = chay(docScratch(q.svg), q.q.match(/gõ ([\d, ]+)\./)[1].split(", ")); assert.ok(!r.lapMai && r.noi[r.noi.length - 1] === "Đúng rồi!"); return r.noi.filter((v) => v === "Thử lại nhé!").length; } },
  { id: T.de1, has: "Một bể chứa 500 lít nước", right: (q) => { const [v, c, m] = soCua(/chứa (\d+) lít nước, mỗi phút chảy ra (\d+) lít.*ít hơn (\d+) lít/, q.q), r = chay(docScratch(q.svg));
    assert.ok(!r.lapMai); assert.equal(+r.noi[0], Math.floor((v - m) / c) + 1, "chương trình đúng như đề kể"); return +r.noi[0]; } },
  { id: T.de1, has: "trong đó đếm và k là hai biến", right: (q) => { const r = chay(docScratch(q.svg)); assert.ok(!r.lapMai && r.noi.length === 1); return +r.noi[0]; } },
  { id: T.de1, has: "Chạy chương trình ở hình, bạn gõ 30", right: (q) => { const r = chay(docScratch(q.svg), [30]); assert.equal(r.noi.length, 1); return lc(q, (o) => o === r.noi[0]); } },
  { id: T.de1, has: "Một bảo tàng miễn vé", right: (q) => lc(q, (o) => Array.from({ length: 101 }, (_, t) => t).every((t) => tinh(o, { tuổi: t }) === (t < 6 || t >= 60))) },
  /* Tin học, Đề 2 */
  { id: T.de2, has: "Cách mô tả thuật toán nào dưới đây đúng với chương trình Scratch ở hình", right: (q) => { const r = chay(docScratch(q.svg)); return lc(q, (o) => JSON.stringify(vetLoi(o)) === JSON.stringify(r.vet)); } },
  { id: T.de2, has: "nhân vật lặp lại việc đi rồi xoay", right: (q) => {
    const P = docScratch(q.svg), g = daGiac(chay(P).duong), lap = P[1], y = (s) => { let m;
      if ((m = /^Nhân vật đi theo một hình (\d+) cạnh đều\.$/.exec(s))) return g.kin && g.canh.length === +m[1] && g.canh.every((c) => c === g.canh[0]);
      if ((m = /^Mỗi cạnh của hình dài (\d+) bước\.$/.exec(s))) return g.canh.every((c) => c === +m[1]);
      if ((m = /^Nhân vật đi tất cả (\d+) bước\.$/.exec(s))) return close(sum(g.canh), +m[1]);
      if ((m = /^Đổi số (\d+) ở khối lặp thành (\d+) \(giữ nguyên các số khác\) thì nhân vật vẫn về đúng chỗ xuất phát\.$/.exec(s))) {
        assert.equal(lap.t, "lặp lại " + m[1]); return daGiac(chay([P[0], Object.assign({}, lap, { t: "lặp lại " + m[2] })]).duong).kin; }
      return assert.fail("ý lạ: " + s); };
    return q.o.map(y); } },
  { id: T.de2, has: "Đếm ← 1; kiểm tra «Đếm ≤ 6?»", right: (q) => {
    const [dau, max, buoc, tang] = soCua(/Đếm ← (\d+); kiểm tra «Đếm ≤ (\d+)\?»: nếu đúng thì nhân vật di chuyển (\d+) bước, tăng Đếm thêm (\d+)/, q.q);
    let lan = dau, di = 0; while (lan <= max) { di += buoc; lan += tang; } return di; } },
  { id: T.de2, has: "kết quả của phép toán trong Scratch", right: (q) => q.o.map(yTraLai) },
  { id: T.de2, has: "chữ số hàng đơn vị của n", right: (q) => lc(q, (o) => [7, 30, 347, 1234, 5061].every((n) => tinh(o, { n }) === n % 10)) },
  { id: T.de2, has: "Ô D2 có công thức =C2>B2", right: (q) => { const [b, c] = soCua(/ô B2 \(tuần 1\) là (\d+) quyển, ô C2 \(tuần 2\) là (\d+) quyển/, q.q); return c > b ? "TRUE" : "FALSE"; } },
  { id: T.de2, has: "điểm cuối kì tính hệ số 2", right: (q) => { const v = q.q.match(/gõ lần lượt (\d+) rồi (\d+)/).slice(1), r = chay(docScratch(q.svg), v); assert.equal(r.noi.length, 1); return +r.noi[0]; } },
  { id: T.de2, has: "ô điều kiện của khối «lặp lại cho đến khi …»", right: (q) => lc(q, (o) => kieu(tinh(o, { "điểm": 7 })) === "lôgic") },
  { id: T.de2, has: "hỏi số lần bạn ném trúng", right: (q) => {
    const P = docScratch(q.svg), y = (s) => { let m;
      if ((m = /^Gõ (\d+) thì nhân vật nói «([^»]+)»\.$/.exec(s))) return chay(P, [m[1]]).noi.includes(m[2]);
      if ((m = /^Gõ số nào thì nhân vật cũng nói «([^»]+)»\.$/.exec(s))) return [0, 3, 7, 8, 10, 25].every((g) => chay(P, [g]).noi.includes(m[1]));
      if ((m = /^Gõ (\d+) thì nhân vật nói cả «([^»]+)» lẫn «([^»]+)»\.$/.exec(s))) { const r = chay(P, [m[1]]); return r.noi.includes(m[2]) && r.noi.includes(m[3]); }
      return assert.fail("ý lạ: " + s); };
    return q.o.map(y); } },
  { id: T.de2, has: "Nhân vật nói «Hai» tất cả mấy lần", right: (q) => chay(docScratch(q.svg)).noi.filter((v) => v === "Hai").length },
  { id: T.de2, has: "rồi nói diện tích của hình vuông đó", right: (q) => {
    const thuChay = (o) => { try { const r = chayScratch(khoiTu(o), [7]); if (r.lapMai || r.thieuVao) return false; return r.noi.length === 1 && +r.noi[0] === 49; } catch (e) { return false; } };
    assert.ok(thuChay(q.o), "các khối theo đúng thứ tự cho diện tích");
    q.o.slice(1).forEach((x, i) => { const o = q.o.slice(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; assert.ok(o[0] !== CO || !thuChay(o), "đổi chỗ hai khối liền nhau thì chương trình sai: " + x); });
    return q.o; } },
  { id: T.de2, has: "bỏ 1 hạt đậu vào lọ", right: (q) => { const r = chay(docScratch(q.svg)); assert.ok(!r.lapMai && r.noi.length === 1); return +r.noi[0]; } },
  { id: T.de2, has: "đếm ngược 10, 9, …, 1", right: (q) => {
    const P = docScratch(q.svg), lap = P.find((b) => /^lặp lại cho đến khi/.test(b.t)), cu = chay(P).noi, muon = ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1", "Hết giờ!"];
    assert.ok(cu.includes("0"), "chương trình ở hình nói cả số 0");
    return lc(q, (o) => { const r = chayScratch(P.map((b) => (b === lap ? Object.assign({}, b, { t: "lặp lại cho đến khi " + o }) : b))); return !r.lapMai && JSON.stringify(r.noi) === JSON.stringify(muon); }); } },
  { id: T.de2, has: "cân nặng của 5 bạn", right: (q) => { const r = chay(docScratch(q.svg), q.q.match(/bạn: ([\d, ]+)\./)[1].split(", ")); assert.equal(r.noi.length, 1); return +r.noi[0]; } },
  { id: T.de2, has: "các số chẵn 2, 4, 6, …, 20", right: (q) => { const muon = Array.from({ length: 10 }, (_, i) => String(2 * i + 2)); return lc(q, (o) => JSON.stringify(chay(khoiTu(cachGhep(o))).noi) === JSON.stringify(muon)); } },
  /* Công nghệ, Đề 1 */
  { id: C.de1, has: "Nối mỗi tình huống với nhóm nguyên nhân gây tai nạn điện", right: (q) => {
    assert.equal(q.r.filter((r) => BA_NHOM.includes(r)).length, 3, "cột phải có đủ ba nhóm nguyên nhân chính và một ô thừa không phải nhóm nào");
    return q.l.map((l) => { assert.ok(l in TINH_HUONG, "tình huống chưa có trong bảng: " + l); return TINH_HUONG[l]; }); } },
  { id: C.de1, has: "Bố bạn Hưng sửa một ổ cắm bị lỏng", right: (q) => q.o.map((o) => { assert.ok(o in VIEC_SUA, "việc chưa có trong bảng: " + o); return VIEC_SUA[o]; }) },
  { id: C.de1, has: "sơ cứu một mình cho nạn nhân đã ngừng thở", right: (q) => { const [n] = soCua(/Sau (\d+) lượt/, q.q); return n * sum(MOT_NGUOI); } },
  { id: C.de1, has: "Hình là kí hiệu quy ước của một phần tử", right: (q) => docHuynhQuang(q.svg) },
  { id: C.de1, has: "chỉ đóng công tắc K2, để K1 mở", right: (q) => {
    const sd = docMach(q.svg), s = sang(sd, { dong: ["K2"] });
    assert.deepEqual(congTac(sd).sort(), ["K1", "K2"]); assert.deepEqual(denCua(sd).sort(), ["Đ1", "Đ2", "Đ3"]);
    return lc(q, (o) => { const ds = o === "Cả ba đèn" ? denCua(sd) : o.replace(/^Chỉ /, "").split(" và "); return cungTap(s, ds); }); } },
  { id: C.de1, has: "sơ đồ mạch điện có công tắc K, cầu chì CC1", right: (q) => {
    const sd = docMach(q.svg), y = (s) => { let m;
      if ((m = /^Mở K thì đèn (Đ\d) vẫn sáng\.$/.exec(s))) return sang(sd).has(m[1]);
      if (/^Đóng K thì cả ba đèn đều sáng\.$/.test(s)) return sang(sd, { dong: ["K"] }).size === 3;
      if ((m = /^Đóng K, nếu cầu chì (CC\d) bị đứt thì đèn (Đ\d) cũng tắt\.$/.exec(s))) return !sang(sd, { dong: ["K"], dut: [m[1]] }).has(m[2]);
      if ((m = /^Đóng K, nếu tháo bóng đèn (Đ\d) ra thì đèn (Đ\d) cũng tắt\.$/.exec(s))) return !sang(sd, { dong: ["K"], thao: [m[1]] }).has(m[2]);
      return assert.fail("ý lạ: " + s); };
    return q.o.map(y); } },
  { id: C.de1, has: "Đóng K1, K2, K4 và để K3 mở", right: (q) => { const sd = docMach(q.svg); assert.deepEqual(congTac(sd).sort(), ["K1", "K2", "K3", "K4"]); return sang(sd, { dong: ["K1", "K2", "K4"] }).size; } },
  /* Công nghệ, Đề 2 */
  { id: C.de2, has: "Đọc bảng khoảng cách bảo vệ an toàn lưới điện cao áp", right: (q) => q.o.map(yBang) },
  { id: C.de2, has: "Hình là các việc sơ cứu một người bị điện giật đã ngất", right: (q) => { const b = docBuoc(q.svg), i = b.indexOf("?");
    assert.ok(i > 0); b.forEach((t, k) => k !== i && assert.equal(t, BUOC_NGAT[k], "các việc theo đúng thứ tự")); return BUOC_NGAT[i]; } },
  { id: C.de2, has: "Hai người cùng sơ cứu một nạn nhân ngừng thở", right: (q) => { const [n] = soCua(/đã ấn được (\d+) lần/, q.q); return (n / HAI_NGUOI[0]) * HAI_NGUOI[1]; } },
  { id: C.de2, has: "đóng K, mở K1 và K2. Những đèn nào sáng", right: (q) => { const sd = docMach(q.svg), s = sang(sd, { dong: ["K"] });
    return lc(q, (o) => (o === "Không đèn nào sáng" ? s.size === 0 : cungTap(s, o.replace(/^Chỉ /, "").split(" và ")))); } },
  { id: C.de2, has: "Sơ đồ ở hình có ba đèn và ba công tắc K, K1, K2", right: (q) => {
    const sd = docMach(q.svg), ds = (s) => s.split(/, | và /), y = (s) => { let m;
      if ((m = /^Đóng (.+) thì (.+) cùng sáng\.$/.exec(s))) { const r = sang(sd, { dong: ds(m[1]) }); return ds(m[2]).every((d) => r.has(d)); }
      if ((m = /^Đóng (.+), mở (K\d?) thì (Đ\d) cũng sáng\.$/.exec(s))) return sang(sd, { dong: ds(m[1]) }).has(m[3]);
      if ((m = /^Đóng cả ba công tắc thì có (hai|ba) đèn sáng\.$/.exec(s))) return sang(sd, { dong: congTac(sd) }).size === { hai: 2, ba: 3 }[m[1]];
      if ((m = /^Muốn chỉ (Đ\d) sáng thì đóng (.+), mở (K\d?)\.$/.exec(s))) return cungTap(sang(sd, { dong: ds(m[2]) }), [m[1]]);
      return assert.fail("ý lạ: " + s); };
    return q.o.map(y); } },
  { id: C.de2, has: "để đèn Đ1 sáng?", right: (q) => { const sd = docMach(q.svg); assert.deepEqual(congTac(sd).sort(), ["K1", "K2", "K3"]);
    return moiCach(["K1", "K2"]).filter((s) => [[], ["K3"]].every((k) => sang(sd, { dong: s.concat(k) }).has("Đ1"))).length; } },
  { id: C.de2, has: "để đèn Đ2 sáng còn đèn Đ1 tắt không", right: (q) => {
    const sd = docMach(q.svg), dung = moiCach(congTac(sd)).filter((s) => { const r = sang(sd, { dong: s }); return r.has("Đ2") && !r.has("Đ1"); });
    const ds = (s) => s.split(/, | và /);
    const dongCua = (o) => { let m; if (/^Đóng cả ba công tắc$/.test(o)) return congTac(sd); if ((m = /^Đóng (.+), mở (.+)$/.exec(o))) return ds(m[1]); if ((m = /^Mở (.+), đóng (.+)$/.exec(o))) return ds(m[2]); return assert.fail("lựa chọn lạ: " + o); };
    q.o.slice(1).forEach((o) => { const r = sang(sd, { dong: dongCua(o) });
      assert.ok(!(r.has("Đ2") && !r.has("Đ1")), "lựa chọn sai thật sự sai: " + o); });
    assert.equal(dung.length, 0, "không có cách nào"); return "Không có cách nào"; } },
];
let n = 0;
const checked = new Set();
CHECKS.forEach((c) => {
  const m = kho.filter((q) => q.q.includes(c.has));
  assert.equal(m.length, 1, `“${c.has}”: cần đúng một câu trong hai kho, có ${m.length}`);
  const q = m[0], at = c.id + ": " + c.has;
  assert.equal(q.src, c.id, at + ": câu nằm ở đề " + q.src);
  const want = c.right(q), got = q.type === "fill" ? q.ans[0] : q.type === "num" ? q.ans : q.type === "tf4" ? q.a : q.type === "order" ? q.o : q.type === "match" ? q.r.slice(0, q.l.length) : q.o[0];
  if (typeof want === "number") assert.ok(typeof got === "number" && close(got, want, 1e-6), at + ": đáp án " + got + ", tính được " + want);
  else assert.deepEqual(got, want, at + ": đáp án " + JSON.stringify(got) + ", tính được " + JSON.stringify(want));
  if (q.type === "mc") assert.ok(!q.o.slice(1).includes(want), at + ": nhiễu trùng đáp án đúng");
  if (q.type === "num") { const w = String(Math.round(want * 1e6) / 1e6).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " "); assert.ok(coCum(q.x, w), at + ": lời giải ghi kết quả " + w); }
  checked.add(q); n++;
});
// câu trả lời bằng số, câu có hình, câu sắp xếp, câu nối nào cũng phải được tính lại ở trên; hình nào cũng được đọc lại
kho.filter((q) => q.type === "num" || q.svg || q.type === "order" || q.type === "match").forEach((q) => assert.ok(checked.has(q), "chưa có kiểm tra cho câu: " + q.q.slice(0, 60)));
kho.filter((q) => q.svg).forEach((q) => assert.ok(daDoc.has(q.svg), "hình chưa được đọc lại: " + q.q.slice(0, 60)));
assert.ok(MON.every((s) => s.from.every((id) => s.kho.some((q) => q.src === id && q.svg))), "đề cố định nào cũng có câu có hình");
// câu nối: một ô thừa, cặp nối không có chữ chung (không đoán được bằng chữ giống nhau)
const tuDon = (s) => new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1));
kho.filter((q) => q.type === "match").forEach((q) => {
  assert.equal(q.r.length, q.l.length + 1, "câu nối có một ô thừa: " + q.q.slice(0, 50));
  q.l.forEach((l, i) => { const b = tuDon(q.r[i]); assert.ok(![...tuDon(l)].some((w) => b.has(w)), `cặp nối “${l}” – “${q.r[i]}” có chữ chung`); });
});
// mọi biểu thức trong câu Tin học (ngoặc tròn có phép toán của Scratch) đọc được
{
  let dem = 0;
  // ngoặc có lời (có “là”, dấu phẩy) hay chỉ có một dấu phép tính là chú thích, không phải biểu thức
  const laBT = (e) => { const t = e.slice(1, -1); return !/(?<![\p{L}])là(?![\p{L}])|,/u.test(t) && !/^[-+*/<>=]$/.test(t.trim()) && /chia lấy dư|làm tròn|kết hợp|không phải| và | hoặc |[-+<>=*/]/.test(t); };
  T.kho.forEach((q) => [q.q].concat(q.o || []).forEach((s) => (s.match(/\((?:[^()]|\([^()]*\))*\)/g) || []).filter(laBT).forEach((e) => { dem++; docBT(e); })));
  assert.ok(dem >= 15, "kho Tin học có các biểu thức để đọc lại: " + dem);
}

/* ---------- chữ, lời dặn ---------- */
const chu = (q) => [q.q, q.x].concat(q.o || [], q.l || [], q.r || []).map(String);
const TINH_CU = ["Hà Giang", "Yên Bái", "Bắc Kạn", "Vĩnh Phúc", "Hoà Bình", "Bắc Giang", "Thái Bình", "Hải Dương", "Hà Nam", "Nam Định", "Quảng Bình",
  "Quảng Nam", "Kon Tum", "Bình Định", "Phú Yên", "Ninh Thuận", "Bình Thuận", "Đắk Nông", "Bà Rịa", "Bình Dương", "Bình Phước", "Long An", "Tiền Giang",
  "Bến Tre", "Trà Vinh", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Kiên Giang", "Thừa Thiên"];
// tên nhân vật của sách Tin học 8 (An, Minh, Khoa): không dùng làm tên người trong câu
const TEN_SACH = ["An", "Minh", "Khoa"];
kho.forEach((q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []).forEach((s) => {
  const at = q.src + ": “" + s.slice(0, 60) + "”";
  assert.ok(!/(?<![\p{L}])(?:huyện|63 tỉnh|64 tỉnh)(?![\p{L}])/iu.test(s), at + ": đơn vị hành chính cũ");
  TINH_CU.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên tỉnh đã nhập “" + t + "”"));
  assert.ok(!/(?<![\p{L}])(?:hóa|hòa|thủy|tỏa|hủy|tùy|khỏe|lũy|thỏa|kỹ|lý)(?![\p{L}])/iu.test(s), at + ": dấu thanh, chữ kiểu sách (hoá, khoẻ, kĩ, lí)");
  TEN_SACH.forEach((t) => assert.ok(!new RegExp(`(?<![\\p{L}])${t}(?![\\p{L}])`, "u").test(s), at + ": tên nhân vật của sách “" + t + "”"));
  assert.ok(!/(?<![\d,])\d{4,}(?![\d,])/.test(s), at + ": số từ 1 000 ngăn hàng nghìn bằng khoảng trắng");
  assert.ok(!/\d\.\d/.test(s.replace(/Scratch 3\.0/g, "")), at + ": dấu phẩy thập phân");
  assert.ok(!/(?:phương án|lựa chọn) [A-D]\b|câu [A-D]\b/.test(s), at + ": không nhắc vị trí của phương án");
  if (C.kho.includes(q)) assert.ok(!/(?<![\p{L}\d,])\d+(?:,\d+)? m(?![\p{L}])/u.test(s), at + ": không hỏi số đo khoảng cách an toàn của Bảng 11.1 (quy định có thể đã đổi)");
}));
// lời dặn: các bài theo mục lục sách in năm 2026, nhắc phần trường có thể dạy khác; không có câu về đề chung của Sở (lớp 8 không thuộc Thông tư 89/2026)
const BAI = {
  [T.m]: ["Chủ đề 5 Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 12 Từ thuật toán đến chương trình", "Bài 13 Biểu diễn dữ liệu", "Bài 14 Cấu trúc điều khiển",
    "7 câu Bài 12, 8 câu Bài 13, 10 câu Bài 14", "Chủ đề 4 (Bài 8a–11a hoặc Bài 8b–11b)", "chỉ kiểm tra đến Bài 12"],
  [C.m]: ["Chương III An toàn điện", "Bài 11 Tai nạn điện", "Bài 12 Biện pháp an toàn điện", "Bài 13 Sơ cứu người bị tai nạn điện", "Bài 14 Khái quát về mạch điện",
    "18 câu Chương III, 7 câu Bài 14", "Bài 8, Bài 9", "Bài 15"]
};
MON.forEach((s) => s.from.forEach((id) => {
  const note = bank(id).note;
  BAI[s.m].forEach((b) => assert.ok(note.includes(b), id + ": lời dặn ghi " + b));
  assert.ok(/10 câu Biết, 8 câu Hiểu, 7 câu Vận dụng/.test(note) && !/đề chung/.test(note) && !/Có lời giải từng câu/.test(note), id + ": lời dặn ghi ma trận, không nói đề chung của Sở");
}));

/* ---------- dạng câu, mức độ, ma trận, rút thử ---------- */
const dem = (qs, t, lv) => qs.filter((q) => q.topic === t && q.lv === lv).length;
const phanNhan = (t) => t.replace(/\s*\([^)]*\)$/, "").split(/ và |, /).map((s) => s.trim().toLowerCase()).filter((s) => s.includes(" ") || s.length >= 6);
const goc = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const CHUNG = new Set(["nào dưới", "dưới đây", "đây là", "là một", "mỗi ý", "ý sau", "sau đúng", "đúng hay", "hay sai", "ở hình", "nào sau", "sau đây", "ý nào", "hình là",
  "chạy chương", "chương trình", "trình ở", "nhân vật", "vật nói", "nói số", "số nào", "sơ đồ", "đồ mạch", "mạch điện", "điện ở", "khi bấm", "bấm vào", "vào lá", "lá cờ", "cờ xanh"]);
const cap2 = (s) => { const w = String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean); return w.slice(1).map((x, k) => w[k] + " " + x); };
const capAm = (q) => { const nhan = new Set(cap2(q.topic)); return new Set(cap2([q.q].concat(q.o || [], q.l || [], q.r || []).join(" | ")).filter((c) => !CHUNG.has(c) && !nhan.has(c))); };
// chủ đề theo thứ tự bài của sách (mục lục trong README của cuốn ở OnUp-Book)
const CHU_DE = {
  [T.m]: ["Từ thuật toán đến chương trình", "Biểu diễn dữ liệu", "Cấu trúc điều khiển"],
  [C.m]: ["Tai nạn điện", "Biện pháp an toàn điện", "Sơ cứu người bị tai nạn điện", "Khái quát về mạch điện"]
};
const SO_CAU = { [T.m]: [7, 8, 10], [C.m]: [6, 7, 5, 7] };
MON.forEach((s) => {
  const p = bank(s.pool), M = p.pool.matrix, cells = Object.values(M), K = s.kho, N = p.n, de = s.from.map((id) => bank(id).questions);
  assert.deepEqual(Object.keys(M), CHU_DE[s.m], s.pool + ": chủ đề của ma trận theo thứ tự bài");
  assert.deepEqual(cells.map(sum), SO_CAU[s.m], s.pool + ": số câu mỗi bài như lời dặn");
  assert.ok(K.every((q) => [1, 2, 3].includes(q.lv)), s.pool + ": câu nào trong kho cũng cần lv");
  assert.ok(cells.every(Array.isArray), s.pool + ": ma trận ghi theo [Biết, Hiểu, Vận dụng]");
  const b = Math.round(0.4 * N), h = Math.round(0.32 * N);
  assert.deepEqual([0, 1, 2].map((k) => sum(cells.map((v) => v[k]))), [b, h, N - b - h], s.pool + ": ma trận 40% Biết, 32% Hiểu, 28% Vận dụng");
  de.forEach((d, i) => {
    assert.deepEqual([...new Set(d.map((q) => q.topic))], Object.keys(M), `${s.pool}: Đề ${i + 1} đủ chủ đề, theo thứ tự của ma trận`);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d, t, l)), v, `Đề ${i + 1} của ${s.pool} đúng ma trận ở chủ đề ${t}`));
    assert.ok(d.some((q) => q.type === "tf4") && d.some((q) => q.type === "num" || q.type === "fill"), `${s.pool}: Đề ${i + 1} có câu đúng/sai 4 ý và câu trả lời ngắn`);
    assert.ok(d.every((q) => ["mc", "tf4", "num", "fill", "match", "order"].includes(q.type)), `${s.pool}: Đề ${i + 1} chỉ có dạng câu của khung Công văn 7991 (không tự luận)`);
    const mcs = d.filter((q) => q.type === "mc"), hon = (q, f) => q.o.slice(1).every((o) => f([...q.o[0]].length, [...o].length));
    const dai = mcs.filter((q) => hon(q, (a, x) => a > x)).length, ngan = mcs.filter((q) => hon(q, (a, x) => a < x)).length;
    assert.ok(dai * 3 <= mcs.length && ngan * 3 <= mcs.length, `${s.from[i]}: đáp án đúng dài nhất ở ${dai}, ngắn nhất ở ${ngan} trên ${mcs.length} câu nhiều lựa chọn`);
    assert.ok((dai + ngan) * 6 >= mcs.length, `${s.from[i]}: đáp án đúng dài nhất hay ngắn nhất ở ${dai + ngan}/${mcs.length} câu nhiều lựa chọn, cần từ một phần sáu`);
  });
  const tf4 = K.filter((q) => q.type === "tf4"), kieuDS = {};
  assert.ok(tf4.length >= 4, s.pool + ": ít nhất 4 câu đúng/sai 4 ý");
  tf4.forEach((q) => { const k = q.a.map((a) => (a ? "Đ" : "S")).join(""); kieuDS[k] = (kieuDS[k] || 0) + 1; assert.ok(/Đ/.test(k) && /S/.test(k), "câu đúng/sai 4 ý có cả ý đúng và ý sai"); });
  assert.ok(Math.max(...Object.values(kieuDS)) <= Math.ceil(tf4.length / 3), s.pool + ": kiểu Đ/S của các câu đúng/sai 4 ý lặp nhiều quá: " + JSON.stringify(kieuDS));
  const mc = K.filter((q) => q.type === "mc");
  mc.forEach((q) => { const m = Math.max(...q.o.slice(1).map((o) => o.length)); assert.ok(q.o[0].length <= Math.max(1.2 * m, m + 8), "đáp án đúng dài hơn hẳn các lựa chọn sai: " + q.q.slice(0, 60)); });
  mc.forEach((q) => { const dau = (o) => o.split(" ")[0].toLowerCase(), d = q.o.slice(1).map(dau); assert.ok(!(d.every((x) => x === d[0]) && dau(q.o[0]) !== d[0]), "ba lựa chọn sai cùng mở đầu “" + d[0] + "”: " + q.q.slice(0, 50)); });
  K.forEach((q) => { const da = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : []; phanNhan(q.topic).forEach((c) => da.forEach((d) => { if (d.toLowerCase().includes(c)) assert.ok(q.type === "mc" && q.o.every((o) => o.toLowerCase().includes(c)), `đáp án “${d}” lặp chữ “${c}” của nhãn chủ đề`); })); });
  // không gần trùng câu của các kho cùng môn đã có (Rút ra N25): đề bài cùng các lựa chọn, ô nối có từ một nửa số cặp hai âm tiết liền nhau (tính trên câu
  // ít cặp hơn, bỏ các cặp có ở mọi câu và cặp của nhãn chủ đề) chung với một câu cũ thì báo
  {
    const cua = new Set(s.from.concat(s.pool));
    const cu = BANKS.filter((b2) => !cua.has(b2.id) && b2.subject === p.subject).flatMap((b2) => b2.questions.filter((q) => !b2.pool || q.src === b2.id).map((q, i) => ({ at: b2.id + "#" + (i + 1), f: b2.file, c: capAm(q) })));
    s.cu.concat([s.file]).forEach((f) => assert.ok(cu.some((e) => e.f === f), s.pool + ": có kho " + f + " để so"));
    // đã xem (Phiên 9ad: từ khi đề Tin học lớp 4, 5 là môn “Tin học”, kho đó cũng được so): hai câu ngắn chỉ chung cách hỏi “… ở hình … tất
    // cả mấy lần?”, nội dung khác (tin5: mèo hỏi, đổi trang phục theo câu trả lời gõ vào; tin8: đếm lời nói của nhân vật)
    const DA_XEM_CU = ["tin5-ck2-ngau-nhien#26 ~ tin8-gk2-de2: Chạy chương trình ở hình. Nhân vật nói «Hai» tất cả mấy lần?"];
    K.forEach((q) => { const c = capAm(q); cu.forEach((e) => {
      const chung = [...c].filter((x) => e.c.has(x)).length;
      assert.ok(chung / Math.min(c.size, e.c.size) < 0.5 || DA_XEM_CU.includes(`${e.at} ~ ${q.src}: ${q.q}`), `gần trùng câu của kho cũ ${e.at}: ${q.src} “${q.q.slice(0, 50)}”`);
    }); });
  }
  const seen = new Set();
  for (let k = 0; k < 12 * K.length; k++) {
    const d = Quiz.draw(p);
    assert.equal(d.notes.length, 0, s.pool + ": rút thử có ghi chú: " + d.notes.join("; "));
    assert.equal(d.questions.length, N);
    Object.entries(M).forEach(([t, v]) => assert.deepEqual([1, 2, 3].map((l) => dem(d.questions, t, l)), v, `${s.pool}: rút đúng ma trận ở chủ đề ${t}`));
    d.questions.forEach((q) => seen.add(Quiz.key(q)));
  }
  assert.equal(seen.size, K.length, s.pool + ": rút thử nhiều lần phải gặp đủ câu của kho");
  s.from.forEach((lam) => {
    const hist = (q) => (q.src === lam ? { done: 1, wrong: 0 } : null);
    for (let k = 0; k < 30; k++) {
      const d = Quiz.draw(p, hist);
      assert.equal(d.notes.length, 0); assert.equal(d.questions.length, N);
      assert.ok(d.questions.every((q) => q.src !== lam), `${s.pool}: đã làm hết ${lam} thì không rút lại câu của đề đó`);
    }
  });
});

/* ---------- đề bài không trùng câu nào khác trong file (Rút ra N8), so sau khi bỏ dấu câu, khoảng trắng ---------- */
MON.forEach((s) => {
  const deBai = BANKS.filter((b) => b.file === s.file).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q, i) => ({ at: b.id + "#" + (i + 1), k: goc(q.q) })));
  deBai.forEach((d) => { const cung = deBai.filter((e) => e.k === d.k).map((e) => e.at); assert.deepEqual(cung, [d.at], "đề bài trùng: " + cung.join(", ")); });
});

/* ---------- dò lộ đáp án (Rút ra N5; bộ dò của tests/tin-congnghe8-ck1.js) giữa mọi cặp câu của kho: đề “Ôn chủ đề” rút chung cả chủ đề, đề
   ngẫu nhiên rút chung hai đề. Đáp án là số (từ hai chữ số, hoặc số thập phân) chỉ tìm ở vị trí kết quả của câu kia (ngay sau “=”, “là”, “bằng”,
   “được”); cặp nối: câu kia có cả hai vế; câu sắp xếp: câu kia có hai bước liền nhau; chữ trong hình của câu kia cũng tính. Đáp án bằng chữ (lựa chọn
   đúng của câu trắc nghiệm, đáp án câu điền) có ở câu kia thì chỉ in ra khi chạy với DO_LO=1 để người làm xem, danh sách đã xem ghi ở DA_XEM. ---------- */
const soKQ = (s) => [...String(s).matchAll(/(?:=|(?:^|[\s(])(?:là|bằng|được))\s+(\d{1,3}(?: \d{3})*(?:,\d+)?)(?![\d,])/gu)].map((m) => val(m[1]));
const chuDo = (q) => chu(q).concat(q.svg ? [chuHinh(q.svg)] : []);
const doLo = (qs, tenCau, cungLuc) => {
  const lo = [], chuLo = [];
  qs.forEach((q, i) => {
    const so = (q.type === "num" && (q.ans >= 10 || !Number.isInteger(q.ans))) || (q.type === "fill" && /^\d{2,}$/.test(q.ans[0])) ? [val(q.type === "num" ? q.ans : q.ans[0])] : [];
    const cum = q.type === "mc" ? [q.o[0]] : q.type === "fill" ? q.ans : [], cap = q.type === "match" ? q.l.map((l, k) => [l, q.r[k]]) : [];
    const lien = q.type === "order" ? q.o.slice(1).map((o, k) => [q.o[k], o]) : [];
    qs.forEach((p, j) => {
      if (j === i || !cungLuc(p, q)) return;
      const Cp = chuDo(p), Tp = Cp.map((s) => s.toLowerCase()), at = `${tenCau(p)} → ${tenCau(q)}: `;
      so.filter((x) => Cp.flatMap(soKQ).some((y) => close(x, y))).forEach((x) => lo.push(at + x));
      cap.filter(([l, r]) => Tp.some((t) => coCum(t, l.toLowerCase())) && Tp.some((t) => coCum(t, r.toLowerCase()))).forEach(([l, r]) => lo.push(at + l + " → " + r));
      lien.filter(([a, b]) => Tp.some((t) => coCum(t, a.toLowerCase())) && Tp.some((t) => coCum(t, b.toLowerCase()))).forEach(([a, b]) => lo.push(at + a + " | " + b));
      cum.filter((s) => Tp.some((t) => coCum(t, s.toLowerCase()))).forEach((s) => chuLo.push(at + s));
    });
  });
  return { lo, chuLo };
};
const ten = new Map();
MON.forEach((s) => s.from.forEach((id) => s.kho.filter((q) => q.src === id).forEach((q, i) => ten.set(q, id.replace(/8-gk2-/, "-") + "#" + (i + 1)))));
const loAll = [], chuAll = [];
MON.forEach((s) => { const r = doLo(s.kho, (q) => ten.get(q), () => true); loAll.push(...r.lo); chuAll.push(...r.chuLo); });
if (process.env.DO_LO) console.log("Đáp án bằng chữ có ở câu rút được cùng lúc (xem tay):\n" + chuAll.join("\n"));
// đã xem (Phiên N8-gk2-tin-congnghe): chữ chung hay lựa chọn sai của câu kia, câu kia không cho biết điều câu này hỏi
const DA_XEM = [
  // TRUE, true ở câu kia là giá trị lôgic hay lựa chọn sai; câu tin-de2#14 phải so 41 với 34 mới biết ô D2 hiện TRUE
  "tin-de1#12 → tin-de2#14: TRUE", "tin-de1#13 → tin-de2#14: TRUE", "tin-de2#18 → tin-de2#14: TRUE",
  // “Cảm biến” là lựa chọn sai của câu chiếc chuông (đối tượng điều khiển), không cho biết bộ phận nào nhận biết trời sáng, tối
  "congnghe-de2#20 → congnghe-de1#22: Cảm biến",
];
assert.deepEqual(chuAll.filter((s) => !DA_XEM.includes(s)), [], "đáp án bằng chữ có ở câu rút được cùng lúc đã đổi: chạy DO_LO=1, xem tay rồi sửa DA_XEM");
assert.deepEqual(loAll, [], "lộ đáp án:\n" + loAll.join("\n"));

/* ---------- bộ đọc hình, bộ chạy chương trình, bộ tính biểu thức, bộ dò lộ tự thử với hình, biểu thức, câu cố ý viết sai ---------- */
{
  const tim = (has) => kho.find((q) => q.q.includes(has)), doi = (s, a, b) => { assert.ok(a instanceof RegExp ? a.test(s) : s.includes(a), "chỗ cần đổi có trong hình"); return s.replace(a, b); };
  const sc = tim("trong đó đếm và k là hai biến").svg, bat = tim("đi theo một hình bát giác đều").svg;
  assert.throws(() => docScratch(doi(sc, 'fill="ok-soft"', 'fill="moc-soft"')), /màu của khối/, "bộ đọc chương trình bắt khối tô sai màu nhóm lệnh");
  assert.throws(() => docScratch(doi(sc, /<rect x="(\d+)"([^>]*\/><text x=")(\d+)("[^>]*>thay đổi k một lượng 1<\/text>)/, (m, a, b, c, d) => `<rect x="${+a + 18}"${b}${+c + 18}${d}`)), /lùi vào sai chỗ|thân chữ C/, "bộ đọc chương trình bắt khối lùi vào sai chỗ");
  assert.throws(() => docScratch(doi(sc, /<rect [^>]*stroke="none"\/>/, "")), /thân chữ C/, "bộ đọc chương trình bắt thiếu thân chữ C");
  assert.ok(chayScratch(khoiTu([CO, "đặt x thành 1", ["lặp lại cho đến khi x < 0", ["thay đổi x một lượng 1"]]])).lapMai, "bộ chạy nhận ra chương trình lặp mãi");
  assert.equal(chayScratch(khoiTu([CO, "đặt x thành 10", ["lặp lại cho đến khi x > 5", ["nói x trong 1 giây"]]])).noi.length, 0, "điều kiện đúng ngay từ đầu thì khối lặp không chạy");
  assert.ok(!daGiac(chayScratch(khoiTu([CO, ["lặp lại 8", ["di chuyển 30 bước", "xoay ↺ 40 độ"]]])).duong).kin, "xoay 40 độ tám lần thì không khép kín");
  assert.ok(daGiac(chayScratch(docScratch(bat)).duong).kin, "hình bát giác khép kín");
  assert.throws(() => docBT("(3 + 4"), /ngoặc/, "bộ tính bắt thiếu ngoặc đóng");
  assert.throws(() => tinh("(5 + 2) và (3 > 1)"), /lôgic/, "bộ tính bắt phép và trên số");
  assert.deepEqual([tinh("17 chia lấy dư 5"), tinh("làm tròn (9 / 2)"), tinh("kết hợp “ab” 12"), tinh("3 + 4 * 5"), tinh("không phải (2 > 1) hoặc 4 = 4")], [2, 5, "ab12", 23, true], "bộ tính đúng thứ tự ưu tiên");
  const mA = tim("chỉ đóng công tắc K2, để K1 mở").svg, mB = tim("sơ đồ mạch điện có công tắc K, cầu chì CC1").svg;
  assert.throws(() => docMach(doi(mA, /<circle cx="160" cy="148" r="3"[^>]*\/>/, "")), /chấm tròn đậm/, "bộ đọc sơ đồ bắt thiếu chấm nối");
  assert.throws(() => docMach(doi(mA, />Đ3</, ">K3<")), /đúng loại/, "bộ đọc sơ đồ bắt tên phần tử sai loại kí hiệu");
  assert.throws(() => docMach(doi(mB, /<line x1="(\d+)" y1="148" x2="118" y2="148"/, '<line x1="$1" y1="148" x2="130" y2="148"')), /xuyên|đầu nối/, "bộ đọc sơ đồ bắt dây xuyên qua kí hiệu");
  assert.deepEqual([...sang(docMach(mB), { dong: ["K"], thao: ["Đ2"] })].sort(), ["Đ1"], "đèn nối tiếp: tháo Đ2 thì Đ3 cũng tắt");
  assert.throws(() => docHuynhQuang(doi(tim("Hình là kí hiệu quy ước của một phần tử").svg, /<line x1="120" y1="45"[^>]*\/>/, "")), /đường chéo/, "bộ đọc kí hiệu bắt thiếu một đường chéo");
  assert.throws(() => docBuoc(doi(tim("Hình là các việc sơ cứu").svg, /<polygon [^>]*\/>/, "")), /mũi tên/, "bộ đọc các việc bắt thiếu mũi tên");
  const gia = (q, x) => Object.assign({}, q, { x: q.x + " " + x }), khac = tim("Trong Scratch, cấu trúc tuần tự được thể hiện thế nào");
  const thu = (qs) => { const r = doLo(qs, (q) => q.q.slice(0, 12), () => true); return r.lo.concat(r.chuLo).map((s) => s.replace(/^.*?: /, "")); };
  assert.deepEqual(thu([tim("Một bể chứa 500 lít nước"), gia(khac, "Ví dụ: số phút là 11.")]), ["11"]);
  assert.deepEqual(thu([tim("Nối mỗi tình huống với nhóm nguyên nhân"), gia(khac, "Câu cá ngay dưới đường dây 110 kV là đến quá gần lưới điện cao áp.")]), ["Câu cá ngay dưới đường dây 110 kV → Đến quá gần lưới điện cao áp"]);
  assert.deepEqual(thu([tim("rồi nói diện tích của hình vuông đó"), gia(khac, "Sau đặt c thành trả lời là đặt s thành c * c.")]), ["đặt c thành trả lời | đặt s thành c * c"]);
  assert.deepEqual(thu([tim("khi hà hơi thổi ngạt cho nạn nhân, người cứu thổi khoảng"), gia(khac, "Khi hà hơi thổi ngạt: từ 16 đến 20 lần mỗi phút.")]), ["Từ 16 đến 20 lần"]);
  daDoc.clear();
}

/* ---------- không chép sách: so với chữ OCR (bỏ dấu, gộp nguyên âm), nếu có OnUp-Book; và với câu của các kho khác ---------- */
// tên riêng nhiều chữ như sách: mỗi tên tính là một từ
const GOP = ["scratch 3 0", "lop 8b", "lop 8c"].sort((a, b) => b.length - a.length);
// cụm chung của môn (tên bài, tên khối lệnh, tên biển báo, tên các phần của mạch điện như sách; cách hỏi chung): không tính khi so chuỗi
const TU_CHUNG = ["Mỗi ý sau đúng hay sai", "Giải quyết vấn đề với sự trợ giúp của máy tính", "Từ thuật toán đến chương trình", "Biểu diễn dữ liệu",
  "Cấu trúc điều khiển", "Chương III An toàn điện", "Tai nạn điện", "Biện pháp an toàn điện", "Sơ cứu người bị tai nạn điện", "Khái quát về mạch điện",
  "Cảm biến và mô đun cảm biến", "Gia công cơ khí bằng tay", "Ngành nghề trong lĩnh vực cơ khí", "khi bấm vào lá cờ xanh", "lặp lại cho đến khi",
  "nếu không thì", "CẤM ĐÓNG ĐIỆN", "CÓ NGƯỜI ĐANG LÀM VIỆC", "CẤM TRÈO", "ĐIỆN CAO ÁP NGUY HIỂM CHẾT NGƯỜI", "CHÚ Ý! PHÍA TRÊN CÓ ĐIỆN",
  "truyền dẫn, đóng cắt, điều khiển và bảo vệ", "Bộ phận xử lí và điều khiển", "khoảng cách bảo vệ an toàn lưới điện cao áp",
  "xoa bóp tim ngoài lồng ngực", "hà hơi thổi ngạt", "Đưa nạn nhân đến cơ sở y tế gần nhất"].sort((a, b) => b.length - a.length);
// cụm 3 từ chung của hai môn (cho bộ dò lộ của tests/soat-nhap.js)
const CUM_CHUNG = ["xâu kí tự", "các khối lệnh", "giá trị của", "khi chương trình", "chương trình chạy", "một biểu thức", "chia lấy dư", "lấy dư 10",
  "khối lặp lại", "lặp lại cho", "lại cho đến", "cho đến khi", "khi bấm vào", "bấm vào lá", "vào lá cờ", "lá cờ xanh", "đi một cạnh", "của dòng điện",
  "dòng điện đi", "điện đi qua", "nguồn điện cho", "vật mang điện", "khỏi nguồn điện", "ra khỏi nguồn", "tách nạn nhân", "nạn nhân ra", "bút thử điện",
  "đồ dùng điện", "an toàn điện", "tai nạn điện", "bị điện giật", "lưới điện cao", "điện cao áp", "xoa bóp tim", "bóp tim ngoài",
  "tim ngoài lồng", "ngoài lồng ngực", "hà hơi thổi", "hơi thổi ngạt"];
// nhớ kết quả của khongDau: mỗi chuỗi chỉ chuẩn hoá một lần
const nhoChuoi = (f) => { const m = new Map(); return (s) => { const k = String(s); let v = m.get(k); if (v === undefined) { v = f(k); if (typeof v === "string") m.set(k, v); } return v; }; };
const khongDau = nhoChuoi((s) => {
  let t = String(s).normalize("NFC").toLowerCase(); // cụm chung bỏ không phân biệt hoa thường, như tests/soat-nhap.js
  TU_CHUNG.forEach((c) => { t = t.split(c.toLowerCase()).join(" | "); });
  t = " " + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9|]+/g, " ").trim() + " ";
  GOP.forEach((g) => { t = t.split(" " + g + " ").join(" " + g.replace(/ /g, "") + " "); });
  return t.replace(/[aeiouy]+/g, "a").trim();
});
const tuCua = (s) => khongDau(s).split(" ").filter(Boolean);
const chuoi = (s, k) => { const ra = []; khongDau(s).split("|").forEach((p) => { const w = p.split(" ").filter(Boolean); for (let i = 0; i + k <= w.length; i++) ra.push(w.slice(i, i + k).join(" ")); }); return ra; };
const truong = (q) => [q.q, q.x].concat(q.o || [], q.ans != null ? [].concat(q.ans).map(String) : [], q.l || [], q.r || [], q.svg ? [chuHinh(q.svg)] : []);
const soVoi = (ds, k) => {
  const cua = new Map();
  kho.forEach((q) => truong(q).forEach((s) => chuoi(s, k).forEach((c) => { if (!cua.has(c)) cua.set(c, new Set()); cua.get(c).add(ten.get(q)); })));
  const bao = new Map();
  ds.forEach(([id, s]) => { const w = tuCua(s); for (let i = 0; i + k <= w.length; i++) { const c = w.slice(i, i + k).join(" "); if (cua.has(c)) { if (!bao.has(c)) bao.set(c, new Set()); bao.get(c).add(id); } } });
  return [...bao].flatMap(([c, ids]) => [...cua.get(c)].map((q) => `${q} ~ ${[...ids].join(", ")}: ${c}`));
};
const BOOK = path.join(__dirname, "../../OnUp-Book");
const SACH = fs.existsSync(BOOK) ? fs.readdirSync(BOOK).filter((l) => /^lop-\d+$/.test(l)).flatMap((l) => fs.readdirSync(path.join(BOOK, l)).map((c) => path.join(BOOK, l, c, "chu.txt"))).filter((f) => fs.existsSync(f)) : [];
if (SACH.length) {
  assert.ok(["tin-hoc-8", "cong-nghe-8"].every((c) => SACH.some((f) => f.includes(path.join("lop-8", c)))), "OnUp-Book có Tin học 8, Công nghệ 8");
  const ds = SACH.map((f) => [path.basename(path.dirname(f)), fs.readFileSync(f, "utf8").replace(/=== page-\d+ · [^=]+ ===/g, " ")]);
  if (process.env.DO_SACH) console.log("Chuỗi 6 từ trùng chữ OCR của sách (xem tay):\n" + soVoi(ds, 6).join("\n"));
  assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng chữ của sách");
  console.log("Đã so với chữ OCR của " + SACH.length + " cuốn sách (OnUp-Book).");
} else console.log("Không có ../OnUp-Book: bỏ qua bước so với chữ của sách.");
{
  const cua = new Set(MON.flatMap((s) => s.from.concat(s.pool)));
  const ds = BANKS.filter((b) => !cua.has(b.id)).flatMap((b) => b.questions.filter((q) => !b.pool || q.src === b.id).map((q) => [b.id, [q.q, q.x].concat(q.o || [], q.ans != null ? [].concat(q.ans).map(String) : [], q.l || [], q.r || []).concat(q.p && b.passages && b.passages[q.p] ? [b.passages[q.p].text || ""] : []).join(" | ")]));
  if (process.env.DO_KHO) console.log("Chuỗi 5 từ trùng câu của kho khác (xem tay):\n" + soVoi(ds, 5).join("\n"));
  assert.deepEqual(soVoi(ds, 8), [], "chuỗi 8 từ trùng câu của kho khác");
}
console.log(n + " câu đã tính lại hoặc đọc lại hình (hai ngân hàng); kho " + kho.length + " câu, " + MON.map((s) => s.from.length + " đề cố định " + bank(s.pool).n + " câu").join(" và ") + ".");
console.log("MATH OK");
